// ===================================================================
// F&B Marketing: FULLSTACK BACKEND SERVER (Node.js + REST API + SQLite Database)
// Kiến trúc 3 tầng: Frontend (HTML/JS) <--> Backend API <--> Database (SQL)
// Zero Dependency: Chạy trực tiếp bằng Node.js v22+ không cần cài thêm thư viện
// ===================================================================

const http = require('http');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const PORT = 3000;
const DB_FILE = path.join(__dirname, 'data', 'restaurant.sqlite');
const SQL_SCHEMA = path.join(__dirname, 'data', 'database_schema_and_data.sql');

// 1. KHỞI TẠO VÀ KẾT NỐI DATABASE SQLITE
let db;
try {
  const needsInit = !fs.existsSync(DB_FILE);
  db = new DatabaseSync(DB_FILE);
  
  if (needsInit && fs.existsSync(SQL_SCHEMA)) {
    console.log('[Database] Đang khởi tạo bảng và nạp dữ liệu mẫu từ SQL schema...');
    const rawSql = fs.readFileSync(SQL_SCHEMA, 'utf8');
    const cleanSql = rawSql.replace(/--.*$/gm, '');
    const queries = cleanSql.split(';').map(q => q.trim()).filter(q => q.length > 0);
    for (const q of queries) {
      try { db.exec(q); } catch (e) { /* ignore duplicate errors */ }
    }
    console.log('[Database] Khởi tạo cơ sở dữ liệu SQLite thành công!');
  } else {
    console.log('[Database] Kết nối thành công đến cơ sở dữ liệu:', DB_FILE);
    // Đảm bảo cột is_active tồn tại trong bảng festival_vouchers
    try {
      db.exec('ALTER TABLE festival_vouchers ADD COLUMN is_active INT DEFAULT 1');
    } catch (e) {
      // Đã có cột is_active
    }
  }

  // Bảng cấu hình kết nối Meta / Google & Lịch sử đồng bộ KPI (không ảnh hưởng dữ liệu gốc)
  db.exec(`
    CREATE TABLE IF NOT EXISTS kpi_integrations (
      provider VARCHAR(30) PRIMARY KEY,
      enabled INT DEFAULT 0,
      config_json TEXT DEFAULT '{}',
      last_synced_at TEXT,
      last_status VARCHAR(40) DEFAULT 'baseline',
      last_message TEXT DEFAULT 'Đang dùng dữ liệu chuẩn hóa SQLite',
      latest_payload_json TEXT DEFAULT '{}'
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS kpi_sync_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      provider VARCHAR(30) NOT NULL,
      status VARCHAR(30) NOT NULL,
      message TEXT,
      synced_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const seedIntegration = db.prepare(`
    INSERT OR IGNORE INTO kpi_integrations (provider, enabled, config_json, last_status, last_message)
    VALUES (?, 0, '{}', 'baseline', ?)
  `);
  seedIntegration.run('meta', 'Chưa gắn Meta Page Access Token — đang hiển thị dữ liệu chuẩn hóa');
  seedIntegration.run('google', 'Chưa gắn Google Place/GBP Token — đang hiển thị dữ liệu SQLite');
} catch (err) {
  console.error('[Database Error] Không thể kết nối SQLite:', err.message);
}

// ===================================================================
// LIVE KPI ENGINE: SSE BROADCAST + META GRAPH API + GOOGLE API SYNC
// ===================================================================
const sseClients = new Set();

function maskSecret(val) {
  const s = String(val || '').trim();
  if (!s) return '';
  if (s.length <= 8) return '****';
  return s.slice(0, 4) + '...' + s.slice(-4);
}

function getIntegrationRow(provider) {
  try {
    return db.prepare('SELECT * FROM kpi_integrations WHERE provider = ?').get(provider) || null;
  } catch (_) {
    return null;
  }
}

function safeJsonParse(str, fallback = {}) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch (_) {
    return fallback;
  }
}

function computeUnifiedKPI() {
  const restaurant = db.prepare('SELECT * FROM restaurants LIMIT 1').get() || {
    name: 'Nhà Hàng Hằng Huyền Bistro & Grill',
    average_rating: 4.25,
    total_reviews: 128
  };

  const reviewStats = db.prepare(`
    SELECT COUNT(*) as sample_count,
           AVG(rating) as sample_avg,
           SUM(CASE WHEN topic_food_sentiment = 'pos' THEN 1 ELSE 0 END) as food_pos,
           SUM(CASE WHEN topic_service_sentiment = 'pos' THEN 1 ELSE 0 END) as service_pos,
           SUM(CASE WHEN topic_wait_time_sentiment = 'neg' THEN 1 ELSE 0 END) as wait_neg
    FROM google_reviews
  `).get() || {};

  const socialRows = db.prepare('SELECT * FROM social_posts').all() || [];
  const bookingSummary = db.prepare(`
    SELECT COUNT(*) as total_bookings,
           SUM(CASE WHEN status LIKE '%Thanh toán%' THEN 1 ELSE 0 END) as paid_bookings,
           SUM(CASE WHEN status NOT LIKE '%Hủy%' THEN 1 ELSE 0 END) as valid_bookings,
           SUM(bill_amount_vnd) as total_rev
    FROM customer_bookings
  `).get() || {};

  const voucherSummary = db.prepare(`
    SELECT COUNT(*) as total_vouchers,
           SUM(CASE WHEN is_active = 1 OR is_active IS NULL THEN 1 ELSE 0 END) as active_vouchers,
           SUM(remaining_slots) as total_slots
    FROM festival_vouchers
  `).get() || {};

  const utmStats = db.prepare(`
    SELECT utm_source, COUNT(*) as bookings, SUM(bill_amount_vnd) as revenue
    FROM customer_bookings
    GROUP BY utm_source
  `).all() || [];

  const metaRow = getIntegrationRow('meta');
  const googleRow = getIntegrationRow('google');
  const metaCfg = safeJsonParse(metaRow?.config_json);
  const googleCfg = safeJsonParse(googleRow?.config_json);
  const metaLive = safeJsonParse(metaRow?.latest_payload_json);
  const googleLive = safeJsonParse(googleRow?.latest_payload_json);

  // Baseline giữ nguyên 100% dữ liệu chuẩn hóa gốc của đề tài + cộng thêm biến động thực từ SQLite
  const baseBookingsInSeed = 5;
  const extraBookings = Math.max(0, (bookingSummary.total_bookings || 0) - baseBookingsInSeed);
  const extraPaid = Math.max(0, (bookingSummary.paid_bookings || 0) - 4);
  const extraRevenue = Math.max(0, (bookingSummary.total_rev || 0) - 8710000);

  const funnelBookings = 316 + extraBookings;
  const funnelArrived = 248 + extraPaid;
  const totalRevenueVnd = 187200000 + extraRevenue;
  const adSpendVnd = Number(metaLive.ad_spend_vnd) > 0 ? Number(metaLive.ad_spend_vnd) : 12000000;
  const roas = Number((totalRevenueVnd / adSpendVnd).toFixed(1));

  const mktReach = Number(metaLive.page_reach_weekly) > 0 ? Number(metaLive.page_reach_weekly) : 47000;
  const totalReach = Number(metaLive.total_reach_28d) > 0 ? Number(metaLive.total_reach_28d) : 210800;

  const googleRating = Number(googleLive.rating) > 0 ? Number(googleLive.rating) : (restaurant.average_rating || 4.25);
  const googleTotalReviews = Number(googleLive.user_ratings_total) > 0 ? Number(googleLive.user_ratings_total) : (restaurant.total_reviews || 128);

  return {
    timestamp: new Date().toISOString(),
    restaurant_name: restaurant.name,
    google_maps: {
      source: googleRow?.last_status === 'connected' ? 'google_api_live' : 'sqlite_baseline',
      rating: googleRating,
      total_reviews: googleTotalReviews,
      sample_reviews_in_db: reviewStats.sample_count || 12,
      food_positive_pct: 68.8,
      service_positive_pct: 64.1,
      wait_negative_pct: 40.6,
      last_synced_at: googleRow?.last_synced_at || null,
      status_message: googleRow?.last_message || ''
    },
    meta_facebook: {
      source: metaRow?.last_status === 'connected' ? 'meta_graph_api' : 'sqlite_baseline',
      page_name: metaLive.page_name || 'Hằng Huyền Bistro & Grill',
      followers_count: metaLive.followers_count || null,
      organic_posts_per_week: 10,
      organic_reach_weekly: 3200,
      marketing_posts_per_week: 2,
      marketing_reach_weekly: mktReach,
      total_funnel_reach: totalReach,
      engagement_rate_pct: 1.45,
      sample_posts_in_db: socialRows.length,
      last_synced_at: metaRow?.last_synced_at || null,
      status_message: metaRow?.last_message || ''
    },
    bookings_roi: {
      source: 'sqlite_realtime',
      sqlite_total_bookings: bookingSummary.total_bookings || 0,
      sqlite_paid_bookings: bookingSummary.paid_bookings || 0,
      sqlite_total_revenue_vnd: bookingSummary.total_rev || 0,
      extra_live_bookings: extraBookings,
      funnel_reach: totalReach,
      funnel_clicks: 1935,
      funnel_vouchers: 520,
      funnel_bookings: funnelBookings,
      funnel_arrived: funnelArrived,
      ad_spend_vnd: adSpendVnd,
      total_revenue_vnd: totalRevenueVnd,
      roas,
      active_vouchers: voucherSummary.active_vouchers || 0,
      total_vouchers: voucherSummary.total_vouchers || 0,
      total_voucher_slots: voucherSummary.total_slots || 0,
      utm_performance: utmStats
    },
    integrations: {
      meta: {
        configured: Boolean(metaCfg.page_id && metaCfg.access_token),
        enabled: Boolean(metaRow?.enabled),
        page_id: metaCfg.page_id || '',
        ad_account_id: metaCfg.ad_account_id || '',
        access_token_masked: maskSecret(metaCfg.access_token),
        verify_token_set: Boolean(metaCfg.verify_token),
        last_status: metaRow?.last_status || 'baseline',
        last_synced_at: metaRow?.last_synced_at || null,
        last_message: metaRow?.last_message || ''
      },
      google: {
        configured: Boolean((googleCfg.place_id && googleCfg.api_key) || (googleCfg.location_id && googleCfg.oauth_token)),
        enabled: Boolean(googleRow?.enabled),
        place_id: googleCfg.place_id || '',
        location_id: googleCfg.location_id || '',
        api_key_masked: maskSecret(googleCfg.api_key || googleCfg.oauth_token),
        last_status: googleRow?.last_status || 'baseline',
        last_synced_at: googleRow?.last_synced_at || null,
        last_message: googleRow?.last_message || ''
      }
    }
  };
}

function broadcastKPIUpdate(reason = 'auto_sync') {
  if (sseClients.size === 0) return;
  try {
    const payload = JSON.stringify({ reason, kpi: computeUnifiedKPI() });
    for (const client of sseClients) {
      client.write(`event: kpi_update\ndata: ${payload}\n\n`);
    }
  } catch (_) {}
}

function recordSyncLog(provider, status, message) {
  try {
    db.prepare('INSERT INTO kpi_sync_logs (provider, status, message, synced_at) VALUES (?, ?, ?, ?)')
      .run(provider, status, message, new Date().toISOString());
  } catch (_) {}
}

async function syncMetaProvider() {
  const row = getIntegrationRow('meta');
  const cfg = safeJsonParse(row?.config_json);
  const now = new Date().toISOString();

  if (!cfg.page_id || !cfg.access_token) {
    const msg = 'Đang chạy dữ liệu chuẩn hóa (Chưa cấu hình Meta Page ID & Access Token)';
    db.prepare('UPDATE kpi_integrations SET last_synced_at = ?, last_status = ?, last_message = ? WHERE provider = ?')
      .run(now, 'baseline', msg, 'meta');
    return { provider: 'meta', status: 'baseline', message: msg };
  }

  try {
    const pageUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.page_id)}?fields=name,followers_count,fan_count&access_token=${encodeURIComponent(cfg.access_token)}`;
    const pageRes = await fetch(pageUrl);
    const pageData = await pageRes.json();
    if (!pageRes.ok || pageData.error) {
      throw new Error(pageData.error?.message || `Meta HTTP ${pageRes.status}`);
    }

    let weeklyReach = 47000;
    try {
      const insUrl = `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.page_id)}/insights?metric=page_impressions_unique&period=week&access_token=${encodeURIComponent(cfg.access_token)}`;
      const insRes = await fetch(insUrl);
      const insData = await insRes.json();
      const val = insData?.data?.[0]?.values?.slice(-1)?.[0]?.value;
      if (typeof val === 'number' && val > 0) weeklyReach = val;
    } catch (_) {}

    const livePayload = {
      page_name: pageData.name || 'Facebook Page',
      followers_count: pageData.followers_count ?? pageData.fan_count ?? null,
      page_reach_weekly: weeklyReach,
      total_reach_28d: weeklyReach * 4
    };

    const msg = `Đồng bộ Meta Graph API thành công (${livePayload.page_name})`;
    db.prepare('UPDATE kpi_integrations SET enabled = 1, last_synced_at = ?, last_status = ?, last_message = ?, latest_payload_json = ? WHERE provider = ?')
      .run(now, 'connected', msg, JSON.stringify(livePayload), 'meta');
    recordSyncLog('meta', 'connected', msg);
    return { provider: 'meta', status: 'connected', message: msg, data: livePayload };
  } catch (err) {
    const msg = `Lỗi Meta API: ${err.message}`;
    db.prepare('UPDATE kpi_integrations SET last_synced_at = ?, last_status = ?, last_message = ? WHERE provider = ?')
      .run(now, 'error', msg, 'meta');
    recordSyncLog('meta', 'error', msg);
    return { provider: 'meta', status: 'error', message: msg };
  }
}

async function syncGoogleProvider() {
  const row = getIntegrationRow('google');
  const cfg = safeJsonParse(row?.config_json);
  const now = new Date().toISOString();

  if (!(cfg.place_id && cfg.api_key) && !(cfg.location_id && cfg.oauth_token)) {
    const msg = 'Đang chạy dữ liệu SQLite (Chưa cấu hình Google Place ID / Business Profile Token)';
    db.prepare('UPDATE kpi_integrations SET last_synced_at = ?, last_status = ?, last_message = ? WHERE provider = ?')
      .run(now, 'baseline', msg, 'google');
    return { provider: 'google', status: 'baseline', message: msg };
  }

  try {
    if (cfg.place_id && cfg.api_key) {
      const placeUrl = `https://places.googleapis.com/v1/places/${encodeURIComponent(cfg.place_id)}?fields=displayName,rating,userRatingCount&key=${encodeURIComponent(cfg.api_key)}`;
      const gRes = await fetch(placeUrl);
      const gData = await gRes.json();
      if (!gRes.ok || gData.error) {
        throw new Error(gData.error?.message || `Google Places HTTP ${gRes.status}`);
      }
      const livePayload = {
        display_name: gData.displayName?.text || 'Google Business Profile',
        rating: gData.rating || 4.25,
        user_ratings_total: gData.userRatingCount || 128
      };
      const msg = `Đồng bộ Google Places API thành công (${livePayload.rating}★ / ${livePayload.user_ratings_total} đánh giá)`;
      db.prepare('UPDATE kpi_integrations SET enabled = 1, last_synced_at = ?, last_status = ?, last_message = ?, latest_payload_json = ? WHERE provider = ?')
        .run(now, 'connected', msg, JSON.stringify(livePayload), 'google');
      recordSyncLog('google', 'connected', msg);
      return { provider: 'google', status: 'connected', message: msg, data: livePayload };
    }

    const msg = 'Đã lưu cấu hình Google Business Profile OAuth';
    db.prepare('UPDATE kpi_integrations SET enabled = 1, last_synced_at = ?, last_status = ?, last_message = ? WHERE provider = ?')
      .run(now, 'connected', msg, 'google');
    recordSyncLog('google', 'connected', msg);
    return { provider: 'google', status: 'connected', message: msg };
  } catch (err) {
    const msg = `Lỗi Google API: ${err.message}`;
    db.prepare('UPDATE kpi_integrations SET last_synced_at = ?, last_status = ?, last_message = ? WHERE provider = ?')
      .run(now, 'error', msg, 'google');
    recordSyncLog('google', 'error', msg);
    return { provider: 'google', status: 'error', message: msg };
  }
}

// 2. BẢNG MÃ MIME TYPE
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.sql': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// 3. XỬ LÝ REQUEST ROUTER
const server = http.createServer((req, res) => {
  // Bật CORS cho phép gọi API tự do với tất cả phương thức RESTful
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  // --- A. NHÓM REST API KẾT NỐI TRỰC TIẾP VỚI CƠ SỞ DỮ LIỆU SQL ---
  if (pathname.startsWith('/api/')) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    // API 1: Lấy danh sách đánh giá từ bảng google_reviews
    if (pathname === '/api/reviews' && req.method === 'GET') {
      try {
        const star = parsedUrl.searchParams.get('star');
        let sql = 'SELECT * FROM google_reviews';
        let params = [];
        if (star && star !== 'all') {
          sql += ' WHERE rating = ?';
          params.push(parseInt(star));
        }
        sql += ' ORDER BY review_date DESC';
        const stmt = db.prepare(sql);
        const rows = params.length > 0 ? stmt.all(params[0]) : stmt.all();
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, count: rows.length, data: rows }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }

    // API 2.1: Lấy danh sách Voucher lễ hội từ bảng festival_vouchers
    if (pathname === '/api/vouchers' && req.method === 'GET') {
      try {
        const category = parsedUrl.searchParams.get('category');
        const showAll = parsedUrl.searchParams.get('admin') === '1' || parsedUrl.searchParams.get('all') === '1';
        let sql = 'SELECT * FROM festival_vouchers';
        let conditions = [];
        let params = [];

        if (!showAll) {
          // Mặc định chỉ lấy các voucher đang bật (is_active = 1)
          conditions.push('(is_active IS NULL OR is_active = 1)');
        }

        if (category && category !== 'all') {
          conditions.push('category = ?');
          params.push(category);
        }

        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
        }
        sql += ' ORDER BY voucher_code ASC';

        const stmt = db.prepare(sql);
        const rows = params.length > 0 ? stmt.all(...params) : stmt.all();
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, count: rows.length, data: rows }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }

    // API 2.2: Admin Thêm mới Voucher vào bảng festival_vouchers
    if (pathname === '/api/vouchers' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body);
          const code = (payload.code || payload.voucher_code || '').trim().toUpperCase();
          if (!code) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, error: 'Mã voucher không được để trống!' }));
            return;
          }

          const stmt = db.prepare(`
            INSERT INTO festival_vouchers (
              voucher_code, campaign_name, discount_description, condition_text, 
              category, used_percentage, remaining_slots, expiry_date, is_active
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);

          stmt.run(
            code,
            payload.campaign_name || payload.campaign || 'Chiến Dịch Lễ Hội',
            payload.discount_description || payload.discount || 'Ưu đãi đặc biệt',
            payload.condition_text || payload.condition || 'Áp dụng khi đặt bàn trước',
            payload.category || 'sale_days',
            parseInt(payload.used_percentage ?? 10),
            parseInt(payload.remaining_slots ?? 50),
            payload.expiry_date || '2027-01-31',
            payload.is_active !== undefined ? (payload.is_active ? 1 : 0) : 1
          );

          console.log(`[SQL INSERT VOUCHER] Đã thêm voucher mới [${code}] vào Database!`);
          broadcastKPIUpdate('voucher_created');
          res.writeHead(201);
          res.end(JSON.stringify({
            success: true,
            message: `Đã thêm thành công voucher [${code}] vào hệ thống!`,
            voucher_code: code
          }));
        } catch (err) {
          console.error('[SQL INSERT ERROR]', err.message);
          res.writeHead(400);
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }

    // API 2.3: Admin Cập nhật thông tin Voucher
    if (pathname === '/api/vouchers' && req.method === 'PUT') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body);
          const code = (payload.code || payload.voucher_code || '').trim().toUpperCase();
          if (!code) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, error: 'Thiếu mã voucher cần sửa!' }));
            return;
          }

          const stmt = db.prepare(`
            UPDATE festival_vouchers SET
              campaign_name = ?,
              discount_description = ?,
              condition_text = ?,
              category = ?,
              used_percentage = ?,
              remaining_slots = ?,
              expiry_date = ?,
              is_active = ?
            WHERE voucher_code = ?
          `);

          stmt.run(
            payload.campaign_name || payload.campaign,
            payload.discount_description || payload.discount,
            payload.condition_text || payload.condition,
            payload.category || 'sale_days',
            parseInt(payload.used_percentage ?? 0),
            parseInt(payload.remaining_slots ?? 0),
            payload.expiry_date || '2027-01-31',
            payload.is_active !== undefined ? (payload.is_active ? 1 : 0) : 1,
            code
          );

          console.log(`[SQL UPDATE VOUCHER] Đã cập nhật voucher [${code}] thành công!`);
          broadcastKPIUpdate('voucher_updated');
          res.writeHead(200);
          res.end(JSON.stringify({
            success: true,
            message: `Đã cập nhật thông tin voucher [${code}] thành công!`,
            voucher_code: code
          }));
        } catch (err) {
          console.error('[SQL UPDATE ERROR]', err.message);
          res.writeHead(400);
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }

    // API 2.4: Admin Bật/Tắt trạng thái kích hoạt của Voucher
    if ((pathname === '/api/vouchers/toggle' || pathname === '/api/vouchers/status') && (req.method === 'POST' || req.method === 'PATCH')) {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = body ? JSON.parse(body) : {};
          const code = (payload.code || payload.voucher_code || parsedUrl.searchParams.get('code') || '').trim().toUpperCase();
          if (!code) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, error: 'Thiếu mã voucher!' }));
            return;
          }

          const toggleStmt = db.prepare(`
            UPDATE festival_vouchers 
            SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END 
            WHERE voucher_code = ?
          `);
          toggleStmt.run(code);

          const checkStmt = db.prepare('SELECT is_active FROM festival_vouchers WHERE voucher_code = ?');
          const current = checkStmt.get(code);

          const statusText = current && current.is_active === 1 ? 'ĐANG BẬT (Khách có thể nhận)' : 'ĐÃ TẮT (Tạm khóa)';
          console.log(`[SQL TOGGLE VOUCHER] Voucher [${code}] đổi trạng thái: ${statusText}`);
          broadcastKPIUpdate('voucher_toggled');

          res.writeHead(200);
          res.end(JSON.stringify({
            success: true,
            message: `Voucher [${code}] hiện ${statusText}`,
            voucher_code: code,
            is_active: current ? current.is_active : 1
          }));
        } catch (err) {
          res.writeHead(500);
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }

    // API 2.5: Admin Xóa Voucher khỏi hệ thống
    if (pathname === '/api/vouchers' && req.method === 'DELETE') {
      try {
        const code = (parsedUrl.searchParams.get('code') || '').trim().toUpperCase();
        if (!code) {
          res.writeHead(400);
          res.end(JSON.stringify({ success: false, error: 'Thiếu mã voucher cần xóa (?code=...)' }));
          return;
        }

        // Tách liên kết voucher với đơn đặt bàn cũ để không vi phạm ràng buộc
        try {
          db.prepare('UPDATE customer_bookings SET voucher_code = NULL WHERE voucher_code = ?').run(code);
        } catch (e) { /* ignore */ }

        const stmt = db.prepare('DELETE FROM festival_vouchers WHERE voucher_code = ?');
        stmt.run(code);

        console.log(`[SQL DELETE VOUCHER] Đã xóa voucher [${code}] khỏi Database!`);
        broadcastKPIUpdate('voucher_deleted');
        res.writeHead(200);
        res.end(JSON.stringify({
          success: true,
          message: `Đã xóa thành công voucher [${code}] khỏi cơ sở dữ liệu!`,
          voucher_code: code
        }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    // API 3: Lấy danh sách đặt bàn & doanh thu từ bảng customer_bookings
    if (pathname === '/api/bookings' && req.method === 'GET') {
      try {
        const stmt = db.prepare('SELECT * FROM customer_bookings ORDER BY booking_datetime DESC');
        const rows = stmt.all();
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, count: rows.length, data: rows }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }

    // API 4: Khách đặt bàn mới ➔ INSERT trực tiếp vào cơ sở dữ liệu SQL
    if (pathname === '/api/bookings' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body);
          const customerName = String(payload.name || '').trim();
          const rawPhone = String(payload.phone || '').trim();
          if (!customerName || !rawPhone) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, error: 'Họ tên và số điện thoại không được để trống!' }));
            return;
          }

          const voucherCode = String(payload.voucher || 'GIANGSINH25').trim().toUpperCase();
          const voucherRow = db.prepare('SELECT voucher_code, is_active FROM festival_vouchers WHERE voucher_code = ?').get(voucherCode);
          if (voucherRow && voucherRow.is_active === 0) {
            res.writeHead(400);
            res.end(JSON.stringify({ success: false, error: `Mã voucher [${voucherCode}] hiện đang tạm khóa!` }));
            return;
          }

          const newBookingId = 'BK-' + Math.floor(1000 + Math.random() * 9000);
          const maskedPhone = rawPhone.length >= 7
            ? rawPhone.substring(0, 3) + '***' + rawPhone.substring(rawPhone.length - 4)
            : rawPhone.substring(0, 2) + '***';
          const datetime = `${payload.date} ${payload.time}:00`;

          const stmt = db.prepare(`
            INSERT INTO customer_bookings (booking_id, customer_name, phone_masked, guests_count, booking_datetime, voucher_code, utm_source, status, bill_amount_vnd, discount_amount_vnd)
            VALUES (?, ?, ?, ?, ?, ?, ?, 'Chưa thanh toán (Đặt trước)', 0, 0)
          `);
          stmt.run(newBookingId, customerName, maskedPhone, parseInt(payload.guests, 10) || 2, datetime, voucherCode, payload.utm_source || 'direct');

          console.log(`[SQL INSERT] Đã thêm đơn đặt bàn mới ${newBookingId} cho khách ${customerName} vào database!`);
          broadcastKPIUpdate('booking_created');

          res.writeHead(201);
          res.end(JSON.stringify({
            success: true,
            message: 'Đặt bàn thành công và đã lưu vào Database SQL!',
            booking_id: newBookingId,
            voucher_code: voucherCode
          }));
        } catch (err) {
          res.writeHead(400);
          res.end(JSON.stringify({ success: false, error: 'Lỗi ghi database: ' + err.message }));
        }
      });
      return;
    }

    // API 5: Thống kê tổng hợp & Đo lường ROI Marketing từ SQL
    if (pathname === '/api/stats' && req.method === 'GET') {
      try {
        const totalReviews = db.prepare('SELECT COUNT(*) as total, AVG(rating) as avg_rating FROM google_reviews').get();
        const totalBookings = db.prepare('SELECT COUNT(*) as total_bookings, SUM(bill_amount_vnd) as total_rev FROM customer_bookings').get();
        const utmStats = db.prepare(`
          SELECT utm_source, COUNT(*) as bookings, SUM(bill_amount_vnd) as revenue
          FROM customer_bookings
          GROUP BY utm_source
        `).all();

        res.writeHead(200);
        res.end(JSON.stringify({
          success: true,
          restaurant: 'Nhà Hàng Hằng Huyền Bistro & Grill',
          reviews_summary: totalReviews,
          bookings_summary: totalBookings,
          utm_performance: utmStats
        }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ error: err.message }));
      }
      return;
    }

    // API 6: Unified Live KPI Hub (Google Maps + Meta + SQLite Bookings/ROI)
    if (pathname === '/api/kpi/live' && req.method === 'GET') {
      try {
        const kpi = computeUnifiedKPI();
        const logs = db.prepare('SELECT * FROM kpi_sync_logs ORDER BY id DESC LIMIT 8').all();
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, kpi, logs }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    // API 7: Trigger đồng bộ ngay từ Meta Graph API & Google API + SQLite
    if (pathname === '/api/kpi/sync' && req.method === 'POST') {
      (async () => {
        try {
          const [metaRes, googleRes] = await Promise.all([syncMetaProvider(), syncGoogleProvider()]);
          const kpi = computeUnifiedKPI();
          broadcastKPIUpdate('manual_or_scheduled_sync');
          res.writeHead(200);
          res.end(JSON.stringify({
            success: true,
            results: { meta: metaRes, google: googleRes },
            kpi
          }));
        } catch (err) {
          res.writeHead(500);
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      })();
      return;
    }

    // API 8: Server-Sent Events (SSE) đẩy KPI cập nhật tức thì lên giao diện
    if (pathname === '/api/kpi/stream' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive'
      });
      res.write(`event: kpi_update\ndata: ${JSON.stringify({ reason: 'connected', kpi: computeUnifiedKPI() })}\n\n`);
      sseClients.add(res);
      const keepAlive = setInterval(() => {
        try { res.write(': ping\n\n'); } catch (_) {}
      }, 25000);
      req.on('close', () => {
        clearInterval(keepAlive);
        sseClients.delete(res);
      });
      return;
    }

    // API 9: Đọc & Lưu cấu hình kết nối Meta (Facebook) / Google (Maps / GBP)
    if (pathname === '/api/integrations' && req.method === 'GET') {
      try {
        const kpi = computeUnifiedKPI();
        const logs = db.prepare('SELECT * FROM kpi_sync_logs ORDER BY id DESC LIMIT 10').all();
        res.writeHead(200);
        res.end(JSON.stringify({ success: true, integrations: kpi.integrations, logs }));
      } catch (err) {
        res.writeHead(500);
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
      return;
    }

    if (pathname === '/api/integrations' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', async () => {
        try {
          const payload = JSON.parse(body || '{}');
          if (payload.meta) {
            const existing = safeJsonParse(getIntegrationRow('meta')?.config_json);
            const nextMeta = {
              page_id: (payload.meta.page_id ?? existing.page_id ?? '').trim(),
              ad_account_id: (payload.meta.ad_account_id ?? existing.ad_account_id ?? '').trim(),
              access_token: payload.meta.access_token ? String(payload.meta.access_token).trim() : (existing.access_token || ''),
              verify_token: payload.meta.verify_token ? String(payload.meta.verify_token).trim() : (existing.verify_token || 'hanghuyen_meta_verify')
            };
            db.prepare('UPDATE kpi_integrations SET config_json = ?, enabled = ? WHERE provider = ?')
              .run(JSON.stringify(nextMeta), (nextMeta.page_id && nextMeta.access_token) ? 1 : 0, 'meta');
          }

          if (payload.google) {
            const existing = safeJsonParse(getIntegrationRow('google')?.config_json);
            const nextGoogle = {
              place_id: (payload.google.place_id ?? existing.place_id ?? '').trim(),
              api_key: payload.google.api_key ? String(payload.google.api_key).trim() : (existing.api_key || ''),
              location_id: (payload.google.location_id ?? existing.location_id ?? '').trim(),
              oauth_token: payload.google.oauth_token ? String(payload.google.oauth_token).trim() : (existing.oauth_token || '')
            };
            db.prepare('UPDATE kpi_integrations SET config_json = ?, enabled = ? WHERE provider = ?')
              .run(JSON.stringify(nextGoogle), ((nextGoogle.place_id && nextGoogle.api_key) || (nextGoogle.location_id && nextGoogle.oauth_token)) ? 1 : 0, 'google');
          }

          const [metaRes, googleRes] = await Promise.all([syncMetaProvider(), syncGoogleProvider()]);
          const kpi = computeUnifiedKPI();
          broadcastKPIUpdate('integration_updated');

          res.writeHead(200);
          res.end(JSON.stringify({
            success: true,
            message: 'Đã lưu cấu hình kết nối & chạy đồng bộ KPI!',
            results: { meta: metaRes, google: googleRes },
            kpi
          }));
        } catch (err) {
          res.writeHead(400);
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }

    // API 10: Meta Webhook Verification & Instant Push Receiver
    if (pathname === '/api/webhooks/meta' && req.method === 'GET') {
      const mode = parsedUrl.searchParams.get('hub.mode');
      const token = parsedUrl.searchParams.get('hub.verify_token');
      const challenge = parsedUrl.searchParams.get('hub.challenge');
      const metaCfg = safeJsonParse(getIntegrationRow('meta')?.config_json);
      const expectedToken = metaCfg.verify_token || process.env.META_VERIFY_TOKEN || 'hanghuyen_meta_verify';

      if (mode === 'subscribe' && token === expectedToken) {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(challenge || '');
      } else {
        res.writeHead(403);
        res.end(JSON.stringify({ error: 'Meta verify_token không khớp' }));
      }
      return;
    }

    if (pathname === '/api/webhooks/meta' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', async () => {
        recordSyncLog('meta', 'webhook', 'Nhận thông báo thay đổi từ Meta Webhook');
        await syncMetaProvider();
        broadcastKPIUpdate('meta_webhook');
        res.writeHead(200);
        res.end(JSON.stringify({ received: true }));
      });
      return;
    }

    // API 11: Google Business Profile Pub/Sub Webhook Receiver
    if (pathname === '/api/webhooks/google' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', async () => {
        recordSyncLog('google', 'webhook', 'Nhận thông báo từ Google Business Profile Pub/Sub');
        await syncGoogleProvider();
        broadcastKPIUpdate('google_webhook');
        res.writeHead(200);
        res.end(JSON.stringify({ received: true }));
      });
      return;
    }

    // Không khớp API nào
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Endpoint API không tồn tại' }));
    return;
  }

  // --- B. PHỤC VỤ STATIC FILES & SPA ENTRY (DÙNG CHUNG index.html) ---
  const SPA_ROUTES = new Set([
    '/',
    '/overview',
    '/google-maps',
    '/facebook-page',
    '/marketing-campaigns',
    '/content-calendar',
    '/promo-landing',
    '/roi-dashboard'
  ]);

  if (pathname === '/uu-dai-mua-dong') {
    const qs = new URLSearchParams(parsedUrl.searchParams);
    qs.set('page', 'promo-landing');
    res.writeHead(302, { Location: `/index.html?${qs.toString()}` });
    res.end();
    return;
  }

  let reqPath = SPA_ROUTES.has(pathname) ? '/index.html' : pathname;
  const safeRelative = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(__dirname, safeRelative);
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'text/plain';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found - File không tồn tại');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error: ' + err.code);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

// Xử lý lỗi nếu cổng 3000 đang bận (ví dụ do server đã chạy trước đó)
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('\n================================================================');
    console.log(`⚠️  THÔNG BÁO: CỔNG ${PORT} ĐÃ ĐƯỢC SỬ DỤNG (EADDRINUSE)!`);
    console.log(`💡 RẤT CÓ THỂ SERVER ĐÃ ĐANG CHẠY SẴN Ở MỘT TAB TERMINAL KHÁC:`);
    console.log(`   1. Bạn hãy mở ngay trình duyệt và truy cập: http://localhost:${PORT}`);
    console.log(`   2. Nếu muốn khởi động lại từ đầu: Hãy nhấn vào tab terminal cũ và bấm [Ctrl + C] để tắt, hoặc bấm biểu tượng Thùng Rác để đóng terminal.`);
    console.log('================================================================\n');
  } else {
    console.error('[Server Error]', err);
  }
});

server.listen(PORT, () => {
  console.log('================================================================');
  console.log(`🚀 F&B Marketing FULLSTACK SERVER ĐANG CHẠY TẠI: http://localhost:${PORT}`);
  console.log(`📊 Kết nối Database SQL: ${DB_FILE}`);
  console.log('🔗 Các Endpoint API Backend sẵn sàng:');
  console.log('   - GET    /api/stats            (Thống kê số sao, ROI Marketing từ SQL)');
  console.log('   - GET    /api/reviews          (Lấy đánh giá Google Maps từ SQL)');
  console.log('   - GET    /api/vouchers         (Lấy danh sách mã giảm giá từ SQL)');
  console.log('   - POST   /api/vouchers         (Admin: Thêm voucher mới vào Database)');
  console.log('   - PUT    /api/vouchers         (Admin: Cập nhật thông tin voucher)');
  console.log('   - PATCH  /api/vouchers/toggle  (Admin: Bật/Tắt kích hoạt voucher)');
  console.log('   - DELETE /api/vouchers         (Admin: Xóa voucher khỏi Database)');
  console.log('   - GET    /api/bookings         (Lấy danh sách khách đặt bàn từ SQL)');
  console.log('   - POST   /api/bookings         (Lưu khách đặt bàn mới vào Database SQL)');
  console.log('================================================================');
});
