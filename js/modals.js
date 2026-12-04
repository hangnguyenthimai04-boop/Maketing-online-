/**
 * Shared Modals, Toast, GDPR Compliance & Voucher Admin Panel
 * Dùng chung trên toàn bộ hệ thống thông qua index.html
 */

// THÔNG BÁO TOAST DÙNG CHUNG
function showVoucherToast(msg, title = 'THÔNG BÁO HỆ THỐNG') {
  const toast = document.getElementById('voucher-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastMsg = document.getElementById('toast-message');
  if (toast && toastMsg) {
    if (toastTitle) toastTitle.innerText = title;
    toastMsg.innerText = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3600);
  }
}

// GDPR COOKIE BANNER FUNCTIONS
function checkCookieConsent() {
  const consent = localStorage.getItem('gdpr_consent');
  const banner = document.getElementById('gdpr-cookie-banner');
  if (!consent && banner) {
    banner.classList.remove('hidden');
  } else if (banner) {
    banner.classList.add('hidden');
  }
}

function acceptCookies(type) {
  localStorage.setItem('gdpr_consent', type);
  const banner = document.getElementById('gdpr-cookie-banner');
  if (banner) banner.classList.add('hidden');
  showVoucherToast(
    type === 'all'
      ? 'Đã lưu tùy chọn Cookie: Đồng ý tất cả (Đo lường UTM & Đặt bàn).'
      : 'Đã lưu tùy chọn Cookie: Chỉ dùng Cookie kỹ thuật cần thiết.',
    'TUÂN THỦ DSGVO / GDPR'
  );
}

function openGdprModal() {
  const banner = document.getElementById('gdpr-cookie-banner');
  if (banner) banner.classList.remove('hidden');
}

function openPrivacyModal() {
  const modal = document.getElementById('gdpr-privacy-modal');
  if (modal) modal.classList.remove('hidden');
}

function closePrivacyModal() {
  const modal = document.getElementById('gdpr-privacy-modal');
  if (modal) modal.classList.add('hidden');
}

function openDatenschutzModal() {
  openPrivacyModal();
}

function closeDatenschutzModal() {
  closePrivacyModal();
}

function openImpressumModal() {
  const modal = document.getElementById('modal-impressum');
  if (modal) modal.classList.remove('hidden');
}

function closeImpressumModal() {
  const modal = document.getElementById('modal-impressum');
  if (modal) modal.classList.add('hidden');
}

function openGlossaryModal() {
  const modal = document.getElementById('modal-glossary');
  if (modal) modal.classList.remove('hidden');
}

function closeGlossaryModal() {
  const modal = document.getElementById('modal-glossary');
  if (modal) modal.classList.add('hidden');
}

// ======================================================
// ADMIN AUTHENTICATION & VOUCHER MANAGEMENT CRUD MODAL
// ======================================================
function openVoucherAdminWithAuth() {
  const isAuth = sessionStorage.getItem('admin_authenticated') === 'true';
  if (isAuth) {
    openVoucherAdminModal();
    return;
  }

  const pinModal = document.getElementById('modal-admin-pin');
  const pinInput = document.getElementById('admin-pin-input');
  const pinError = document.getElementById('admin-pin-error');
  if (pinInput) pinInput.value = '';
  if (pinError) pinError.classList.add('hidden');
  if (pinModal) {
    pinModal.classList.remove('hidden');
    setTimeout(() => { pinInput?.focus(); }, 150);
  }
}

function closeAdminPinModal() {
  const pinModal = document.getElementById('modal-admin-pin');
  if (pinModal) pinModal.classList.add('hidden');
}

function handleVerifyPin(event) {
  event.preventDefault();
  const pinInput = document.getElementById('admin-pin-input');
  const pinError = document.getElementById('admin-pin-error');
  const enteredPin = (pinInput?.value || '').trim();

  if (enteredPin === '1234' || enteredPin === '8888') {
    sessionStorage.setItem('admin_authenticated', 'true');
    closeAdminPinModal();
    openVoucherAdminModal();
    showVoucherToast('Đăng nhập Quản Trị Viên thành công!', 'XÁC THỰC BẢO MẬT');
  } else {
    if (pinError) pinError.classList.remove('hidden');
    if (pinInput) {
      pinInput.value = '';
      pinInput.focus();
    }
  }
}

async function openVoucherAdminModal() {
  await loadVouchersFromAPI();
  renderAdminVoucherTable();
  const modal = document.getElementById('modal-admin-voucher');
  if (modal) modal.classList.remove('hidden');
}

function closeVoucherAdminModal() {
  const modal = document.getElementById('modal-admin-voucher');
  if (modal) modal.classList.add('hidden');
}

function notifyVoucherViewsUpdated() {
  renderAdminVoucherTable();
  if (window.PAGE_MODULES && window.PAGE_MODULES['promo-landing']?.refreshVouchers) {
    window.PAGE_MODULES['promo-landing'].refreshVouchers();
  }
}

async function refreshAdminVouchers() {
  await loadVouchersFromAPI();
  notifyVoucherViewsUpdated();
  showVoucherToast('Đã đồng bộ danh sách voucher mới nhất từ SQLite!');
}

function renderAdminVoucherTable() {
  const tbody = document.getElementById('admin-vch-table-body');
  if (!tbody) return;

  const vouchers = APP_DATA.festivalVouchers || [];
  const total = vouchers.length;
  const activeCount = vouchers.filter(v => v.is_active === 1 || v.is_active === undefined).length;
  const inactiveCount = total - activeCount;

  const statTotal = document.getElementById('admin-stat-total');
  const statActive = document.getElementById('admin-stat-active');
  const statInactive = document.getElementById('admin-stat-inactive');

  if (statTotal) statTotal.innerText = total;
  if (statActive) statActive.innerText = activeCount;
  if (statInactive) statInactive.innerText = inactiveCount;

  if (vouchers.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="p-8 text-center text-gray-400">
          <i class="fa-solid fa-box-open text-3xl mb-2 block"></i>
          Chưa có voucher nào trong hệ thống. Hãy bấm <strong>"Thêm Voucher Mới"</strong>.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = vouchers.map(v => {
    const isActive = (v.is_active === 1 || v.is_active === undefined);

    let catBadge = '';
    if (v.category === 'sale_days') catBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-yellow-500/15 text-yellow-700 dark:text-yellow-400">⚡ Siêu Sale</span>';
    else if (v.category === 'christmas') catBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-500/15 text-green-700 dark:text-green-400">🎄 Noel</span>';
    else if (v.category === 'tet') catBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/15 text-red-700 dark:text-red-400">🧧 Tết</span>';
    else catBadge = '<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-400">🍱 Trưa</span>';

    const codeSafe = escapeHtml(v.code);

    return `
      <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition border-b border-gray-100 dark:border-gray-700/60 ${!isActive ? 'opacity-60' : ''}">
        <td class="p-3.5 whitespace-nowrap">
          <div class="font-mono font-bold text-xs flex items-center gap-1.5">
            <span class="bg-gray-900 dark:bg-gray-700 text-yellow-300 px-2 py-0.5 rounded-md">${codeSafe}</span>
          </div>
          <div class="mt-1">${catBadge}</div>
        </td>
        <td class="p-3.5">
          <div class="font-semibold text-gray-800 dark:text-gray-100 text-xs">${escapeHtml(v.title)}</div>
          <div class="text-violet-600 dark:text-violet-400 font-bold text-[11px] mt-0.5">${escapeHtml(v.discount)}</div>
        </td>
        <td class="p-3.5 max-w-xs text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed">
          ${escapeHtml(v.condition)}
        </td>
        <td class="p-3.5 text-center whitespace-nowrap">
          <div class="font-bold text-gray-800 dark:text-gray-100 text-xs">${v.left} suất</div>
          <div class="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Đã dùng ${v.usedPercent}%</div>
        </td>
        <td class="p-3.5 text-center font-mono text-[11px] text-gray-700 dark:text-gray-300 whitespace-nowrap">
          ${escapeHtml(v.expiry_date || (v.expiry ? v.expiry.replace('HSD: ', '') : ''))}
        </td>
        <td class="p-3.5 text-center whitespace-nowrap">
          <button onclick="toggleVoucherStatus('${codeSafe}')" title="Bấm để Đổi Bật/Tắt"
            class="px-2.5 py-1 rounded-full text-[10px] font-bold transition flex items-center gap-1 mx-auto ${isActive ? 'bg-green-500/15 text-green-700 dark:text-green-400 hover:bg-green-500/25' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}">
            <span class="inline-block w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}"></span>
            ${isActive ? 'ĐANG BẬT' : 'TẠM TẮT'}
          </button>
        </td>
        <td class="p-3.5 text-center whitespace-nowrap">
          <div class="flex items-center justify-center gap-1.5">
            <button onclick="openVoucherFormModal('edit', '${codeSafe}')" title="Chỉnh sửa voucher"
              class="w-7 h-7 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400 hover:bg-sky-500/25 flex items-center justify-center font-bold transition">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button onclick="confirmDeleteVoucher('${codeSafe}')" title="Xóa voucher"
              class="w-7 h-7 rounded-lg bg-red-500/15 text-red-600 dark:text-red-400 hover:bg-red-500/25 flex items-center justify-center font-bold transition">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

async function toggleVoucherStatus(code) {
  const v = APP_DATA.festivalVouchers.find(item => item.code === code);
  if (!v) return;

  const newStatus = (v.is_active === 1 || v.is_active === undefined) ? 0 : 1;
  v.is_active = newStatus;

  try {
    await apiRequest('/api/vouchers/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
  } catch (err) {
    console.log('[Toggle Voucher Offline]', err.message);
  }

  showVoucherToast(`Voucher [${code}] đã được ${newStatus === 1 ? 'BẬT (Khách có thể nhận ngay)' : 'TẠM TẮT (Tạm khóa mã)'}!`);
  notifyVoucherViewsUpdated();
}

function openVoucherFormModal(mode, code = '') {
  const modal = document.getElementById('modal-voucher-form');
  const title = document.getElementById('voucher-form-title');
  const modeInput = document.getElementById('vch-form-mode');
  const codeInput = document.getElementById('vch-form-code');
  const campInput = document.getElementById('vch-form-campaign');
  const discInput = document.getElementById('vch-form-discount');
  const condInput = document.getElementById('vch-form-condition');
  const catInput = document.getElementById('vch-form-category');
  const expInput = document.getElementById('vch-form-expiry');
  const slotsInput = document.getElementById('vch-form-slots');
  const pctInput = document.getElementById('vch-form-percent');
  const statusInput = document.getElementById('vch-form-status');

  if (!modal) return;
  modeInput.value = mode;

  if (mode === 'create') {
    title.innerText = 'Thêm Voucher Mới Vào Database SQL';
    codeInput.value = '';
    codeInput.readOnly = false;
    codeInput.classList.remove('bg-slate-100', 'text-slate-500');
    campInput.value = '';
    discInput.value = '';
    condInput.value = '';
    catInput.value = 'sale_days';

    const d = new Date();
    d.setDate(d.getDate() + 30);
    expInput.value = d.toISOString().split('T')[0];

    slotsInput.value = 50;
    pctInput.value = 15;
    statusInput.value = '1';
  } else {
    title.innerText = `Chỉnh Sửa Voucher [${code}]`;
    const v = APP_DATA.festivalVouchers.find(item => item.code === code);
    if (!v) return;

    codeInput.value = v.code;
    codeInput.readOnly = true;
    codeInput.classList.add('bg-slate-100', 'text-slate-500');
    campInput.value = v.title || '';
    discInput.value = v.discount || '';
    condInput.value = v.condition || '';
    catInput.value = v.category || 'sale_days';
    expInput.value = v.expiry_date || (v.expiry ? v.expiry.replace('HSD: ', '') : '');
    slotsInput.value = v.left !== undefined ? v.left : 50;
    pctInput.value = v.usedPercent !== undefined ? v.usedPercent : 20;
    statusInput.value = (v.is_active === 0 ? '0' : '1');
  }

  modal.classList.remove('hidden');
}

function closeVoucherFormModal() {
  const modal = document.getElementById('modal-voucher-form');
  if (modal) modal.classList.add('hidden');
}

async function handleSaveVoucher(event) {
  event.preventDefault();
  const mode = document.getElementById('vch-form-mode').value;
  const code = document.getElementById('vch-form-code').value.trim().toUpperCase();
  const campaign = document.getElementById('vch-form-campaign').value.trim();
  const discount = document.getElementById('vch-form-discount').value.trim();
  const condition = document.getElementById('vch-form-condition').value.trim();
  const category = document.getElementById('vch-form-category').value;
  const expiry = document.getElementById('vch-form-expiry').value;
  const slots = parseInt(document.getElementById('vch-form-slots').value, 10) || 0;
  const percent = parseInt(document.getElementById('vch-form-percent').value, 10) || 0;
  const isActive = parseInt(document.getElementById('vch-form-status').value, 10);

  if (!code) {
    alert('Vui lòng nhập mã voucher!');
    return;
  }

  const payload = {
    code,
    campaign_name: campaign,
    discount_description: discount,
    condition_text: condition,
    category,
    expiry_date: expiry,
    remaining_slots: slots,
    used_percentage: percent,
    is_active: isActive
  };

  const normalized = normalizeVoucher(payload);

  if (mode === 'create') {
    const exists = APP_DATA.festivalVouchers.some(v => v.code === code);
    if (exists) {
      alert(`Mã voucher [${code}] đã tồn tại trong hệ thống! Vui lòng chọn mã khác.`);
      return;
    }

    APP_DATA.festivalVouchers.push(normalized);

    try {
      await apiRequest('/api/vouchers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.log('[POST Voucher Offline]', err.message);
    }

    showVoucherToast(`Đã thêm mới thành công voucher [${code}] vào Cơ sở Dữ liệu!`);
  } else {
    const idx = APP_DATA.festivalVouchers.findIndex(v => v.code === code);
    if (idx !== -1) {
      APP_DATA.festivalVouchers[idx] = normalized;
    }

    try {
      await apiRequest('/api/vouchers', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.log('[PUT Voucher Offline]', err.message);
    }

    showVoucherToast(`Đã cập nhật thông tin voucher [${code}] thành công!`);
  }

  closeVoucherFormModal();
  notifyVoucherViewsUpdated();
}

async function confirmDeleteVoucher(code) {
  if (!confirm(`Bạn có chắc chắn muốn xóa vĩnh viễn voucher [${code}] khỏi Cơ sở Dữ liệu SQLite?`)) {
    return;
  }

  APP_DATA.festivalVouchers = APP_DATA.festivalVouchers.filter(v => v.code !== code);

  try {
    await apiRequest('/api/vouchers?code=' + encodeURIComponent(code), {
      method: 'DELETE'
    });
  } catch (err) {
    console.log('[DELETE Voucher Offline]', err.message);
  }

  showVoucherToast(`Đã xóa vĩnh viễn voucher [${code}] khỏi Database!`);
  notifyVoucherViewsUpdated();
}

// ======================================================
// MODAL KẾT NỐI META (FACEBOOK) & GOOGLE API + QUICK SEARCH
// ======================================================
async function openIntegrationsModal() {
  const modal = document.getElementById('modal-kpi-integrations');
  if (!modal) return;
  modal.classList.remove('hidden');

  try {
    const res = await apiRequest('/api/integrations');
    if (res.data?.success) {
      renderIntegrationsState(res.data.integrations, res.data.logs || []);
    }
  } catch (err) {
    console.log('[Integrations Modal Offline]', err.message);
  }
}

function closeIntegrationsModal() {
  document.getElementById('modal-kpi-integrations')?.classList.add('hidden');
}

function renderIntegrationsState(integrations = {}, logs = []) {
  const meta = integrations.meta || {};
  const google = integrations.google || {};

  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined && v !== null) el.value = v;
  };
  setVal('cfg-meta-page-id', meta.page_id || '');
  setVal('cfg-meta-ad-id', meta.ad_account_id || '');
  setVal('cfg-google-place-id', google.place_id || '');
  setVal('cfg-google-location-id', google.location_id || '');

  const intervalEl = document.getElementById('cfg-autosync-interval');
  if (intervalEl) intervalEl.value = String(APP_STATE.autoSyncIntervalSec ?? 15);

  const metaBadge = document.getElementById('meta-conn-badge');
  if (metaBadge) {
    if (meta.last_status === 'connected') {
      metaBadge.innerText = 'Đã kết nối Meta API';
      metaBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-500/15 text-green-700 dark:text-green-400';
    } else if (meta.last_status === 'error') {
      metaBadge.innerText = 'Lỗi kết nối';
      metaBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-red-700 dark:text-red-400';
    } else {
      metaBadge.innerText = meta.configured ? 'Đã lưu Token' : 'Dữ liệu chuẩn hóa';
      metaBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  }

  const googleBadge = document.getElementById('google-conn-badge');
  if (googleBadge) {
    if (google.last_status === 'connected') {
      googleBadge.innerText = 'Đã kết nối Google API';
      googleBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-green-500/15 text-green-700 dark:text-green-400';
    } else if (google.last_status === 'error') {
      googleBadge.innerText = 'Lỗi kết nối';
      googleBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/15 text-red-700 dark:text-red-400';
    } else {
      googleBadge.innerText = google.configured ? 'Đã lưu Key' : 'Dữ liệu SQLite';
      googleBadge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  }

  const logsEl = document.getElementById('integrations-sync-logs');
  if (logsEl) {
    if (!logs.length) {
      logsEl.innerHTML = '<div class="px-4 py-2.5 text-gray-400">Chưa có lần đồng bộ nào.</div>';
    } else {
      logsEl.innerHTML = logs.map(l => `
        <div class="px-4 py-2 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <span class="uppercase font-bold text-[10px] px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">${escapeHtml(l.provider)}</span>
            <span class="text-gray-700 dark:text-gray-300 truncate">${escapeHtml(l.message || l.status)}</span>
          </div>
          <span class="text-[10px] font-mono text-gray-400 shrink-0">${escapeHtml((l.synced_at || '').replace('T', ' ').slice(0, 19))}</span>
        </div>
      `).join('');
    }
  }
}

async function handleSaveIntegrations(event) {
  event.preventDefault();
  const payload = {
    meta: {
      page_id: document.getElementById('cfg-meta-page-id')?.value.trim() || '',
      ad_account_id: document.getElementById('cfg-meta-ad-id')?.value.trim() || '',
      access_token: document.getElementById('cfg-meta-token')?.value.trim() || '',
      verify_token: document.getElementById('cfg-meta-verify')?.value.trim() || ''
    },
    google: {
      place_id: document.getElementById('cfg-google-place-id')?.value.trim() || '',
      api_key: document.getElementById('cfg-google-api-key')?.value.trim() || '',
      location_id: document.getElementById('cfg-google-location-id')?.value.trim() || ''
    }
  };

  const intervalSec = parseInt(document.getElementById('cfg-autosync-interval')?.value || '15', 10);
  APP_STATE.autoSyncIntervalSec = isNaN(intervalSec) ? 15 : intervalSec;
  APP_STATE.autoSyncEnabled = APP_STATE.autoSyncIntervalSec > 0;
  localStorage.setItem('hh_autosync_interval', String(APP_STATE.autoSyncIntervalSec));
  localStorage.setItem('hh_autosync_enabled', String(APP_STATE.autoSyncEnabled));
  if (typeof window.restartKpiAutoSyncTimer === 'function') {
    window.restartKpiAutoSyncTimer();
  }

  try {
    const res = await apiRequest('/api/integrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.data?.success) {
      if (res.data.kpi && typeof window.applyLiveKpiToDOM === 'function') {
        window.applyLiveKpiToDOM(res.data.kpi, 'integration_saved');
      }
      renderIntegrationsState(res.data.kpi?.integrations, []);
      showVoucherToast(res.data.message || 'Đã lưu cấu hình Meta & Google!', 'ĐỒNG BỘ API');
    }
  } catch (err) {
    showVoucherToast('Không thể lưu cấu hình khi chạy chế độ offline.', 'CẢNH BÁO');
  }
}

function openQuickSearchModal() {
  const modal = document.getElementById('modal-quick-search');
  const input = document.getElementById('quick-search-input');
  if (!modal) return;
  modal.classList.remove('hidden');
  if (input) {
    input.value = '';
    setTimeout(() => input.focus(), 50);
  }
  filterQuickSearch('');
}

function closeQuickSearchModal() {
  document.getElementById('modal-quick-search')?.classList.add('hidden');
}

function filterQuickSearch(query = '') {
  const container = document.getElementById('quick-search-results');
  if (!container) return;
  const q = String(query).trim().toLowerCase();

  const items = [
    ...(typeof PAGES_CONFIG !== 'undefined' ? PAGES_CONFIG.map(p => ({
      title: `${p.step}. ${p.title}`,
      sub: p.subtitle,
      icon: p.icon,
      action: `closeQuickSearchModal(); navigateTo('${p.id}')`
    })) : []),
    { title: 'Kết Nối Tự Động Meta & Google API', sub: 'Cài Page Token, Place ID, Webhooks & Auto-Sync KPI', icon: 'fa-solid fa-plug', action: 'closeQuickSearchModal(); openIntegrationsModal()' },
    { title: 'Quản Trị Kho Voucher (Cần PIN)', sub: 'Thêm, sửa, bật/tắt mã khuyến mãi SQLite', icon: 'fa-solid fa-sliders', action: 'closeQuickSearchModal(); openVoucherAdminWithAuth()' },
    { title: 'Tra Cứu Thuật Ngữ F&B & GDPR', sub: 'DSGVO, Impressum, UTM, Mittagstisch...', icon: 'fa-solid fa-book-bookmark', action: 'closeQuickSearchModal(); openGlossaryModal()' }
  ].filter(it => !q || it.title.toLowerCase().includes(q) || it.sub.toLowerCase().includes(q));

  if (!items.length) {
    container.innerHTML = '<div class="p-4 text-center text-gray-400">Không tìm thấy mục phù hợp.</div>';
    return;
  }

  container.innerHTML = items.map(it => `
    <button type="button" onclick="${it.action}" class="w-full text-left px-3 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-700/40 rounded-lg flex items-center gap-3 transition">
      <div class="w-7 h-7 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
        <i class="${it.icon.includes('fa-') ? (it.icon.startsWith('fa-solid') || it.icon.startsWith('fa-regular') || it.icon.startsWith('fa-brands') ? it.icon : 'fa-solid ' + it.icon) : 'fa-solid fa-file'}"></i>
      </div>
      <div class="min-w-0">
        <div class="font-semibold text-gray-800 dark:text-gray-100 truncate">${escapeHtml(it.title)}</div>
        <div class="text-[11px] text-gray-500 dark:text-gray-400 truncate">${escapeHtml(it.sub)}</div>
      </div>
    </button>
  `).join('');
}
