/**
 * Main Application Entry & Router (js/script.js)
 * Dùng chung index.html để chạy từng trang riêng trong pages/*.html và js/pages/*.js
 */

window.PAGE_MODULES = window.PAGE_MODULES || {};

const PAGES_CONFIG = [
  {
    id: 'overview',
    step: 1,
    shortLabel: 'Tổng Quan',
    title: 'Tổng Quan & Báo Cáo Hiện Trạng',
    subtitle: 'Bức tranh toàn cảnh 3 vấn đề cốt lõi & bản đồ luồng xử lý',
    icon: 'fa-chart-pie',
    iconColor: 'text-emerald-600'
  },
  {
    id: 'google-maps',
    step: 2,
    shortLabel: 'Google Maps',
    title: 'Audit Google Maps & Đánh Giá Chất Lượng',
    subtitle: 'Phân tích 128 review & phát hiện điểm nghẽn thời gian chờ',
    icon: 'fa-location-dot',
    iconColor: 'text-rose-500'
  },
  {
    id: 'facebook-page',
    step: 3,
    shortLabel: 'Kênh Fanpage',
    title: 'Kênh Fanpage Facebook (Organic)',
    subtitle: 'Hiện trạng quán tự đăng 10 bài/tuần & rào cản reach tự nhiên',
    icon: 'fa-brands fa-facebook',
    iconColor: 'text-blue-600'
  },
  {
    id: 'marketing-campaigns',
    step: 4,
    shortLabel: 'Chiến Dịch Marketing',
    title: 'Chiến Dịch Marketing & Đối Chiếu Hiệu Suất',
    subtitle: '2 bài/tuần chuẩn AIDA + link gắn mã UTM kéo 312 bàn đặt',
    icon: 'fa-bullhorn',
    iconColor: 'text-emerald-600'
  },
  {
    id: 'content-calendar',
    step: 5,
    shortLabel: 'Kế Hoạch 4 Tuần',
    title: 'Kế Hoạch Nội Dung 4 Tuần (AIDA)',
    subtitle: 'Lộ trình triển khai liên kết đa kênh cho Thực Đơn Mùa Đông',
    icon: 'fa-regular fa-calendar-days',
    iconColor: 'text-amber-500'
  },
  {
    id: 'promo-landing',
    step: 6,
    shortLabel: 'Khuyến Mãi & Đặt Bàn',
    title: 'Trang Khuyến Mãi, Kho Voucher & Đặt Bàn (UTM + GDPR)',
    subtitle: 'Landing Page săn mã giảm giá, bắt tham số UTM & lưu SQLite',
    icon: 'fa-gift',
    iconColor: 'text-purple-600'
  },
  {
    id: 'roi-dashboard',
    step: 7,
    shortLabel: 'Đo Lường ROI',
    title: 'Đo Lường Hiệu Quả & Doanh Thu Thực Tế (ROI)',
    subtitle: 'Chứng minh khách thật từ phễu 210.8K reach đến 187.2M doanh thu',
    icon: 'fa-arrow-trend-up',
    iconColor: 'text-emerald-700'
  }
];

const ROUTE_ALIASES = {
  'uu-dai-mua-dong': 'promo-landing',
  'landing': 'promo-landing',
  'audit': 'google-maps',
  'fanpage': 'facebook-page',
  'campaigns': 'marketing-campaigns',
  'calendar': 'content-calendar',
  'roi': 'roi-dashboard'
};

const LOADED_PAGE_SCRIPTS = new Set();
let currentMountedPage = null;

function resolvePageId(rawId) {
  if (!rawId) return 'overview';
  const clean = String(rawId).trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  const mapped = ROUTE_ALIASES[clean] || clean;
  return PAGES_CONFIG.some(p => p.id === mapped) ? mapped : 'overview';
}

function buildPageUrl(pageId, params = {}) {
  const search = new URLSearchParams();
  search.set('page', pageId);
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && k !== 'page') {
      search.set(k, String(v));
    }
  });
  return `index.html?${search.toString()}`;
}

function parseRouteFromLocation() {
  const searchParams = new URLSearchParams(window.location.search);
  let rawPage = searchParams.get('page');

  if (!rawPage && window.location.hash) {
    const hashStr = window.location.hash.replace(/^#/, '');
    const [hashPage] = hashStr.split('?');
    if (hashPage) rawPage = hashPage;
  }

  if (!rawPage && window.location.protocol.startsWith('http')) {
    const pathSegment = window.location.pathname.replace(/^\/+|\/+$/g, '');
    if (pathSegment && pathSegment !== 'index.html') {
      rawPage = pathSegment;
    }
  }

  const pageId = resolvePageId(rawPage);
  const params = {};
  searchParams.forEach((value, key) => {
    if (key !== 'page') params[key] = value;
  });

  if (params.utm_source) {
    setUtmAttribution(params.utm_source, params.utm_campaign || 'winter_launch', 'url');
  }

  return { pageId, params };
}

function loadPageScript(pageId) {
  if (window.PAGE_MODULES[pageId] && LOADED_PAGE_SCRIPTS.has(pageId)) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-page-script="${pageId}"]`);
    if (existing) {
      LOADED_PAGE_SCRIPTS.add(pageId);
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = `js/pages/${pageId}.js`;
    script.dataset.pageScript = pageId;
    script.onload = () => {
      LOADED_PAGE_SCRIPTS.add(pageId);
      resolve();
    };
    script.onerror = () => reject(new Error(`Không tải được script js/pages/${pageId}.js`));
    document.body.appendChild(script);
  });
}

function updateNavIndicators(pageId) {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active-tab', btn.dataset.page === pageId);
  });

  document.querySelectorAll('.nav-btn-mobile').forEach(btn => {
    const isActive = btn.dataset.page === pageId;
    btn.classList.toggle('bg-violet-600', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('bg-white', !isActive);
    btn.classList.toggle('text-gray-700', !isActive);
  });
}

function toggleMobileSidebar(forceState) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (!sidebar) return;
  const open = typeof forceState === 'boolean'
    ? forceState
    : sidebar.classList.contains('-translate-x-64');
  sidebar.classList.toggle('translate-x-0', open);
  sidebar.classList.toggle('-translate-x-64', !open);
  if (backdrop) backdrop.classList.toggle('hidden', !open);
}

function toggleDesktopSidebar() {
  const isExpanded = document.body.classList.toggle('sidebar-expanded');
  try {
    localStorage.setItem('sidebar-expanded', String(isExpanded));
  } catch (_) {}
}

function toggleThemeMode() {
  const isDark = document.documentElement.classList.toggle('dark');
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch (_) {}
  if (currentMountedPage && typeof window.PAGE_MODULES[currentMountedPage]?.initCharts === 'function') {
    window.PAGE_MODULES[currentMountedPage].initCharts();
  }
}

function toggleHeaderDropdown(menuId) {
  const target = document.getElementById(menuId);
  if (!target) return;
  const wasHidden = target.classList.contains('hidden');
  document.querySelectorAll('#dropdown-notif-menu, #dropdown-profile-menu').forEach(m => m.classList.add('hidden'));
  if (wasHidden) target.classList.remove('hidden');
}

function renderFunnelStepper(activePageId) {
  const container = document.getElementById('funnel-stepper-bar');
  if (!container) return;

  const currentIdx = PAGES_CONFIG.findIndex(p => p.id === activePageId);
  const currentMeta = PAGES_CONFIG[currentIdx] || PAGES_CONFIG[0];

  container.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200/70 dark:border-gray-700/60 shadow-xs px-4 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
      <div class="flex items-center gap-2.5 shrink-0">
        <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-violet-600 text-white text-xs font-bold">
          ${currentMeta.step}/7
        </span>
        <div>
          <div class="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Luồng Nghiệp Vụ Liên Kết Đa Trang</div>
          <div class="text-xs font-bold text-gray-800 dark:text-gray-100">${escapeHtml(currentMeta.title)}</div>
        </div>
      </div>

      <div class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
        ${PAGES_CONFIG.map((stepPage, idx) => {
          const isCurrent = stepPage.id === activePageId;
          const isPast = idx < currentIdx;
          const url = buildPageUrl(stepPage.id);
          return `
            <a href="${url}"
               onclick="return navigateFromLink(event, '${stepPage.id}')"
               class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition border ${
                 isCurrent
                   ? 'bg-violet-600 text-white border-violet-600 shadow-xs'
                   : isPast
                     ? 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20 hover:bg-green-500/20'
                     : 'bg-gray-50 dark:bg-gray-900/40 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700/60 hover:bg-gray-100 dark:hover:bg-gray-700/40'
               }">
              <span class="w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                isCurrent ? 'bg-white text-violet-700' : isPast ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              }">${stepPage.step}</span>
              <span>${escapeHtml(stepPage.shortLabel)}</span>
            </a>
            ${idx < PAGES_CONFIG.length - 1 ? '<i class="fa-solid fa-chevron-right text-[9px] text-gray-300 dark:text-gray-600 shrink-0 mx-0.5"></i>' : ''}
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderFlowFooter(activePageId) {
  const footer = document.getElementById('page-flow-footer');
  if (!footer) return;

  const idx = PAGES_CONFIG.findIndex(p => p.id === activePageId);
  const prev = idx > 0 ? PAGES_CONFIG[idx - 1] : null;
  const next = idx < PAGES_CONFIG.length - 1 ? PAGES_CONFIG[idx + 1] : null;

  footer.innerHTML = `
    <div class="mt-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200/70 dark:border-gray-700/60 shadow-xs p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      ${prev ? `
        <a href="${buildPageUrl(prev.id)}"
           onclick="return navigateFromLink(event, '${prev.id}')"
           class="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition group">
          <i class="fa-solid fa-arrow-left text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition"></i>
          <div>
            <div class="text-[10px] font-semibold uppercase text-gray-400">Bước Trước (${prev.step}/7)</div>
            <div class="text-xs font-bold text-gray-800 dark:text-gray-100">${escapeHtml(prev.title)}</div>
          </div>
        </a>
      ` : '<div></div>'}

      <div class="text-center hidden md:block">
        <div class="text-[10px] uppercase font-semibold tracking-wider text-gray-400">Đang chạy qua Router trung tâm</div>
        <div class="text-[11px] font-mono text-violet-600 dark:text-violet-400 font-semibold">index.html &rarr; pages/${activePageId}.html</div>
      </div>

      ${next ? `
        <a href="${buildPageUrl(next.id)}"
           onclick="return navigateFromLink(event, '${next.id}')"
           class="flex items-center justify-between sm:justify-end gap-3 px-4 py-2.5 rounded-lg bg-gray-900 hover:bg-gray-800 dark:bg-violet-600 dark:hover:bg-violet-700 text-white transition shadow-xs group">
          <div class="text-left sm:text-right">
            <div class="text-[10px] font-semibold uppercase text-violet-300 dark:text-violet-100">Bước Tiếp Theo (${next.step}/7)</div>
            <div class="text-xs font-bold">${escapeHtml(next.title)}</div>
          </div>
          <i class="fa-solid fa-arrow-right text-violet-400 dark:text-white group-hover:translate-x-0.5 transition"></i>
        </a>
      ` : `
        <a href="${buildPageUrl('overview')}"
           onclick="return navigateFromLink(event, 'overview')"
           class="flex items-center justify-between sm:justify-end gap-3 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white transition shadow-xs">
          <div class="text-left sm:text-right">
            <div class="text-[10px] font-semibold uppercase text-violet-200">Hoàn Tất Quy Trình</div>
            <div class="text-xs font-bold">Quay Lại Trang Tổng Quan (1/7)</div>
          </div>
          <i class="fa-solid fa-rotate-left"></i>
        </a>
      `}
    </div>
  `;
}

async function navigateTo(rawPageId, params = {}, options = {}) {
  const pageId = resolvePageId(rawPageId);
  const pageMeta = PAGES_CONFIG.find(p => p.id === pageId) || PAGES_CONFIG[0];
  const container = document.getElementById('page-container');
  if (!container) return;

  // Capture UTM if passed via navigation params
  if (params && params.utm_source) {
    setUtmAttribution(params.utm_source, params.utm_campaign || 'winter_launch', 'link');
  }

  // Cleanup currently mounted page (charts, timers)
  if (currentMountedPage && window.PAGE_MODULES[currentMountedPage]?.destroy) {
    try {
      window.PAGE_MODULES[currentMountedPage].destroy();
    } catch (e) {
      console.warn('[Router] Cleanup warning:', e);
    }
  }

  APP_STATE.activePage = pageId;
  updateNavIndicators(pageId);
  renderFunnelStepper(pageId);
  document.title = `${pageMeta.title} | Hằng Huyền Bistro`;

  // Update browser URL cleanly so index.html runs every page with shareable URLs
  if (!options.fromPopState) {
    const urlParams = { ...params };
    if (pageId === 'promo-landing' && !urlParams.utm_source && APP_STATE.utmSource) {
      urlParams.utm_source = APP_STATE.utmSource;
    }
    const targetUrl = buildPageUrl(pageId, urlParams);
    try {
      if (options.replace) {
        window.history.replaceState({ pageId, params: urlParams }, '', targetUrl);
      } else {
        window.history.pushState({ pageId, params: urlParams }, '', targetUrl);
      }
    } catch (_) {
      window.location.hash = pageId;
    }
  }

  // Show lightweight loading indicator
  container.innerHTML = `
    <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700/60 p-12 text-center text-gray-400">
      <i class="fa-solid fa-circle-notch fa-spin text-2xl text-violet-500 mb-3"></i>
      <div class="text-xs font-semibold">Đang tải trang <span class="font-mono text-gray-600 dark:text-gray-300">pages/${pageId}.html</span>...</div>
    </div>
  `;

  try {
    const htmlRes = await fetch(`pages/${pageId}.html`);
    if (!htmlRes.ok) {
      throw new Error(`HTTP ${htmlRes.status} khi tải pages/${pageId}.html`);
    }
    const html = await htmlRes.text();

    await loadPageScript(pageId);

    container.innerHTML = `<div class="page-enter space-y-6">${html}</div>`;
    currentMountedPage = pageId;
    toggleMobileSidebar(false);

    if (window.PAGE_MODULES[pageId]?.init) {
      await window.PAGE_MODULES[pageId].init(params || {});
    }

    if (APP_STATE.liveKPI) {
      applyLiveKpiToDOM(APP_STATE.liveKPI, 'page_mount');
    }

    renderFlowFooter(pageId);

    if (options.scrollToId) {
      setTimeout(() => {
        document.getElementById(options.scrollToId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } catch (err) {
    console.error('[Router Load Error]', err);
    const isFileProtocol = window.location.protocol === 'file:';
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-rose-200 p-8 text-center space-y-4 max-w-2xl mx-auto">
        <div class="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl mx-auto">
          <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h3 class="text-lg font-extrabold text-slate-900">Không thể nạp file trang <code>pages/${pageId}.html</code></h3>
        <p class="text-xs text-slate-600 leading-relaxed">
          ${isFileProtocol
            ? 'Bạn đang mở trực tiếp <code>index.html</code> qua giao thức <code>file://</code> nên trình duyệt chặn <code>fetch()</code> tải các file HTML riêng lẻ vì chính sách bảo mật CORS.'
            : escapeHtml(err.message)}
        </p>
        <div class="p-4 bg-slate-900 text-slate-100 rounded-xl text-xs text-left font-mono space-y-1">
          <div class="text-emerald-400 font-bold"># Khởi chạy Server để chạy index.html + các trang riêng & SQLite:</div>
          <div>node server.js</div>
          <div class="text-slate-400"># Sau đó truy cập: http://localhost:3000 (hoặc bấm đúp file start.bat)</div>
        </div>
      </div>
    `;
  }
}

function navigateFromLink(event, pageId, params = {}, options = {}) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1)) {
    return true; // Allow opening in a new tab naturally via index.html?page=...
  }
  if (event) event.preventDefault();
  navigateTo(pageId, params, options);
  return false;
}

// Backward-compatible alias
window.switchTab = function (tabId, params = {}) {
  return navigateTo(tabId, params);
};

window.addEventListener('popstate', () => {
  const { pageId, params } = parseRouteFromLocation();
  navigateTo(pageId, params, { fromPopState: true });
});

// ======================================================
// AUTO-SYNC UNIFIED KPI ENGINE (SSE + POLLING FALLBACK)
// ======================================================
let kpiPollTimer = null;
let kpiEventSource = null;

function formatShortMillions(vnd) {
  const num = Number(vnd) || 0;
  return (num / 1000000).toFixed(1) + 'M';
}

function formatShortK(num) {
  const n = Number(num) || 0;
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return String(n);
}

function setKpiTargets(key, text) {
  document.querySelectorAll(`[data-kpi="${key}"]`).forEach(el => {
    if (el.innerText !== String(text)) {
      el.innerText = text;
    }
  });
}

function pushSyncFeedItem(reason, kpi) {
  const feed = document.getElementById('header-sync-feed');
  if (!feed) return;
  const nowStr = new Date().toLocaleTimeString('vi-VN');
  const reasonMap = {
    connected: 'Kết nối luồng SSE thời gian thực thành công',
    manual_or_scheduled_sync: 'Đồng bộ định kỳ Meta • Google • SQLite',
    booking_created: 'Có đơn đặt bàn mới! Đã tự cộng KPI Đặt Bàn & ROI',
    voucher_created: 'Thêm voucher mới vào kho SQLite',
    voucher_toggled: 'Cập nhật trạng thái voucher',
    meta_webhook: 'Nhận Meta Webhook — đã làm mới số liệu Facebook',
    google_webhook: 'Nhận Google Pub/Sub — đã làm mới điểm Maps',
    integration_saved: 'Đã lưu & kiểm tra kết nối Meta / Google API'
  };
  const label = reasonMap[reason] || 'Cập nhật KPI tự động';

  if (feed.children.length === 1 && feed.firstElementChild?.textContent?.includes('Đang khởi tạo')) {
    feed.innerHTML = '';
  }
  const item = document.createElement('div');
  item.className = 'px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-700/30';
  item.innerHTML = `
    <div class="font-medium text-gray-800 dark:text-gray-100">${escapeHtml(label)}</div>
    <div class="text-[10px] text-gray-400 mt-0.5 flex items-center justify-between">
      <span>${kpi?.bookings_roi?.funnel_bookings || 316} đặt bàn &bull; ${formatShortMillions(kpi?.bookings_roi?.total_revenue_vnd || 187200000)}</span>
      <span>${nowStr}</span>
    </div>
  `;
  feed.prepend(item);
  while (feed.children.length > 6) {
    feed.removeChild(feed.lastElementChild);
  }
}

window.applyLiveKpiToDOM = function (kpi, reason = 'auto_sync') {
  if (!kpi) return;
  APP_STATE.liveKPI = kpi;

  const g = kpi.google_maps || {};
  const m = kpi.meta_facebook || {};
  const b = kpi.bookings_roi || {};

  setKpiTargets('google-rating', Number(g.rating || 4.25).toFixed(2));
  setKpiTargets('google-reviews', `${g.total_reviews || 128} đánh giá`);
  setKpiTargets('meta-reach', formatShortK(m.marketing_reach_weekly || 47000));
  setKpiTargets('funnel-reach', formatShortK(b.funnel_reach || 210800));
  setKpiTargets('funnel-bookings', b.funnel_bookings || 316);
  setKpiTargets('funnel-arrived', b.funnel_arrived || 248);
  setKpiTargets('sqlite-bookings-count', b.sqlite_total_bookings ?? 5);
  setKpiTargets('active-vouchers-count', b.active_vouchers ?? 7);
  setKpiTargets('total-revenue-short', formatShortMillions(b.total_revenue_vnd || 187200000));
  setKpiTargets('total-revenue-full', formatVnd(b.total_revenue_vnd || 187200000));
  setKpiTargets('roas-value', `${b.roas || 15.6}x`);

  const gSrcEl = document.getElementById('kpi-source-google');
  if (gSrcEl) {
    gSrcEl.innerText = g.source === 'google_api_live'
      ? 'Google API Live • Tự động đồng bộ'
      : 'SQLite Baseline • Sẵn sàng gắn Google Key';
  }
  const mSrcEl = document.getElementById('kpi-source-meta');
  if (mSrcEl) {
    mSrcEl.innerText = m.source === 'meta_graph_api'
      ? `Meta Graph API Live • ${m.followers_count ? m.followers_count + ' followers' : 'Connected'}`
      : '2 Ads + 10 Organic • Sẵn sàng gắn Meta Token';
  }

  const lastSyncedEl = document.getElementById('kpi-last-synced');
  if (lastSyncedEl) {
    lastSyncedEl.innerText = new Date().toLocaleTimeString('vi-VN');
  }

  if (reason && reason !== 'page_mount') {
    ['kpi-card-google', 'kpi-card-meta', 'kpi-card-bookings', 'kpi-card-roi'].forEach(id => {
      const card = document.getElementById(id);
      if (card) {
        card.classList.remove('kpi-updated-pulse');
        void card.offsetWidth;
        card.classList.add('kpi-updated-pulse');
      }
    });
    pushSyncFeedItem(reason, kpi);

    if (reason === 'booking_created' && currentMountedPage === 'roi-dashboard') {
      window.PAGE_MODULES['roi-dashboard']?.loadAndRenderAll?.();
    }
  }
};

window.syncAllKPIsNow = async function (showToastMsg = false) {
  const spinner = document.getElementById('sync-kpi-spinner');
  if (spinner) spinner.classList.add('fa-spin');
  const res = await syncKPIsFromBackend();
  if (spinner) setTimeout(() => spinner.classList.remove('fa-spin'), 450);

  if (res?.kpi) {
    applyLiveKpiToDOM(res.kpi, 'manual_or_scheduled_sync');
    if (showToastMsg) {
      showVoucherToast('Đã đồng bộ KPI mới nhất từ Meta, Google & SQLite!', 'ĐỒNG BỘ KPI TỰ ĐỘNG');
    }
  } else {
    const fallbackRes = await loadLiveKPIFromAPI();
    if (fallbackRes?.kpi) {
      applyLiveKpiToDOM(fallbackRes.kpi, 'manual_or_scheduled_sync');
    }
  }
};

function updateAutoSyncBadgeUI() {
  const badge = document.getElementById('hub-autosync-badge');
  const stateText = document.getElementById('autosync-state-text');
  const sec = APP_STATE.autoSyncIntervalSec || 15;
  if (APP_STATE.autoSyncEnabled && sec > 0) {
    if (badge) {
      badge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Tự động cập nhật (${sec}s)`;
      badge.className = 'inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-green-500/15 text-green-700 dark:text-green-400';
    }
    if (stateText) {
      stateText.innerText = 'BẬT';
      stateText.className = 'text-green-600 dark:text-green-400';
    }
  } else {
    if (badge) {
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span> Chỉ cập nhật thủ công / SSE';
      badge.className = 'inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300';
    }
    if (stateText) {
      stateText.innerText = 'TẮT';
      stateText.className = 'text-gray-500';
    }
  }
}

window.toggleAutoSyncKPI = function () {
  APP_STATE.autoSyncEnabled = !APP_STATE.autoSyncEnabled;
  if (APP_STATE.autoSyncEnabled && (!APP_STATE.autoSyncIntervalSec || APP_STATE.autoSyncIntervalSec <= 0)) {
    APP_STATE.autoSyncIntervalSec = 15;
  }
  localStorage.setItem('hh_autosync_enabled', String(APP_STATE.autoSyncEnabled));
  restartKpiAutoSyncTimer();
  updateAutoSyncBadgeUI();
  showVoucherToast(APP_STATE.autoSyncEnabled ? 'Đã bật tự động cập nhật KPI ngay trên giao diện.' : 'Đã tạm dừng đồng bộ tự động theo chu kỳ.');
};

window.restartKpiAutoSyncTimer = function () {
  if (kpiPollTimer) {
    clearInterval(kpiPollTimer);
    kpiPollTimer = null;
  }
  updateAutoSyncBadgeUI();
  const sec = APP_STATE.autoSyncIntervalSec || 15;
  if (APP_STATE.autoSyncEnabled && sec > 0 && window.location.protocol.startsWith('http')) {
    kpiPollTimer = setInterval(() => {
      loadLiveKPIFromAPI().then(res => {
        if (res?.kpi) applyLiveKpiToDOM(res.kpi, 'manual_or_scheduled_sync');
      });
    }, sec * 1000);
  }
};

function initKpiAutoSync() {
  updateAutoSyncBadgeUI();
  if (!window.location.protocol.startsWith('http')) return;

  loadLiveKPIFromAPI().then(res => {
    if (res?.kpi) applyLiveKpiToDOM(res.kpi, 'connected');
  });

  if (typeof EventSource !== 'undefined') {
    try {
      kpiEventSource = new EventSource('/api/kpi/stream');
      kpiEventSource.addEventListener('kpi_update', (evt) => {
        try {
          const data = JSON.parse(evt.data);
          if (data?.kpi) applyLiveKpiToDOM(data.kpi, data.reason || 'sse_update');
        } catch (_) {}
      });
    } catch (_) {}
  }

  restartKpiAutoSyncTimer();
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('#dropdown-notif-wrap')) {
    document.getElementById('dropdown-notif-menu')?.classList.add('hidden');
  }
  if (!e.target.closest('#dropdown-profile-wrap')) {
    document.getElementById('dropdown-profile-menu')?.classList.add('hidden');
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openQuickSearchModal();
  } else if (e.key === 'Escape') {
    closeQuickSearchModal();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  checkCookieConsent();
  loadStatsFromAPI().catch(() => {});
  initKpiAutoSync();
  const { pageId, params } = parseRouteFromLocation();
  navigateTo(pageId, params, { replace: true, preserveScroll: true });
});
