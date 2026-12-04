/**
 * Page Controller: Trang 6 - Trang Khuyến Mãi & Đặt Bàn (pages/promo-landing.html)
 */
window.PAGE_MODULES['promo-landing'] = {
  countdownTimer: null,

  async init(params = {}) {
    if (params.utm_source) {
      setUtmAttribution(params.utm_source, params.utm_campaign || APP_STATE.utmCampaign, 'url');
    }

    const dateInput = document.getElementById('cust-date');
    if (dateInput && !dateInput.value) {
      const today = new Date();
      dateInput.value = today.toISOString().split('T')[0];
    }

    this.syncUtmDisplay();
    await loadVouchersFromAPI();

    if (params.voucher) {
      const requestedCode = String(params.voucher).trim().toUpperCase();
      const matched = APP_DATA.festivalVouchers.find(v => v.code === requestedCode)
        || (requestedCode === 'MITTAGSTISCH' ? APP_DATA.festivalVouchers.find(v => v.code === 'TRUAVUIVE') : null);
      if (matched) {
        this.selectVoucher(matched.code, matched.title, false);
      } else {
        this.selectVoucher(requestedCode, 'Mã ưu đãi từ chiến dịch', false);
      }
    } else {
      const activeFirst = APP_DATA.festivalVouchers.find(v => v.code === APP_STATE.currentSelectedVoucher)
        || APP_DATA.festivalVouchers.find(v => v.is_active !== 0)
        || APP_DATA.festivalVouchers[0];
      if (activeFirst) {
        this.selectVoucher(activeFirst.code, activeFirst.title, false);
      }
    }

    this.renderVouchers();
    this.initCountdownTimer();
  },

  syncUtmDisplay() {
    const source = APP_STATE.utmSource || 'direct';
    const campaign = APP_STATE.utmCampaign || 'winter_launch';

    const badge = document.getElementById('detected-utm-badge');
    const pill = document.getElementById('active-utm-pill');
    const formDisplay = document.getElementById('form-utm-display');

    if (badge) badge.innerText = `utm_source=${source}&utm_campaign=${campaign}`;
    if (pill) pill.innerText = `UTM: ${source}`;
    if (formDisplay) formDisplay.innerText = `${source} (${formatUtmLabel(source)})`;
  },

  refreshVouchers() {
    this.renderVouchers();
  },

  renderVouchers() {
    const container = document.getElementById('festival-vouchers-container');
    if (!container) return;

    const category = APP_STATE.activeVoucherFilter || 'all';
    const vouchers = APP_DATA.festivalVouchers || [];
    const filtered = category === 'all' ? vouchers : vouchers.filter(v => v.category === category);

    container.innerHTML = filtered.map(v => {
      const isApplied = (APP_STATE.currentSelectedVoucher === v.code);
      const isActive = (v.is_active !== undefined ? v.is_active === 1 : true);
      const codeSafe = escapeHtml(v.code);
      const titleSafe = escapeHtml(v.title);
      const titleJsSafe = String(v.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");

      return `
        <div class="shopee-ticket bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700/60 shadow-xs flex flex-col justify-between ${isApplied ? 'ring-2 ring-violet-500 border-violet-500' : ''} ${!isActive ? 'opacity-60' : ''}">
          <div class="ticket-notch-top left-[32%] -ml-2"></div>
          <div class="ticket-notch-bottom left-[32%] -ml-2"></div>

          <div class="flex h-full">
            <div class="w-[32%] bg-gradient-to-br ${isActive ? (v.gradient || 'from-amber-500 to-orange-600') : 'from-gray-500 to-gray-700'} text-white p-3 flex flex-col items-center justify-between text-center relative shrink-0">
              <div class="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-xs">
                <i class="fa-solid ${v.icon || 'fa-tag'} mr-1"></i> ${isActive ? 'DEAL HOT' : 'TẠM DỪNG'}
              </div>
              <div class="my-auto py-2">
                <div class="text-base sm:text-lg font-extrabold leading-tight drop-shadow-xs">${escapeHtml(v.discount)}</div>
                <div class="text-[10px] font-semibold text-white/90">${escapeHtml(v.subDiscount || '')}</div>
              </div>
              <div class="font-mono text-[9px] font-bold bg-white/20 px-1.5 py-0.5 rounded">
                ${codeSafe}
              </div>
            </div>

            <div class="flex-1 p-3.5 flex flex-col justify-between bg-white dark:bg-gray-800">
              <div>
                <div class="flex items-center justify-between gap-1 mb-1">
                  <span class="text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-orange-600 dark:text-orange-400 bg-orange-500/10' : 'text-gray-500 bg-gray-100 dark:bg-gray-700'} px-2 py-0.5 rounded">
                    ${escapeHtml(v.badge || 'Khuyến Mãi')}
                  </span>
                  <span class="text-[10px] text-gray-400 font-medium">${escapeHtml(v.expiry || ('HSD: ' + (v.expiry_date || '')))}</span>
                </div>
                <h4 class="font-bold text-gray-800 dark:text-gray-100 text-xs sm:text-sm leading-snug line-clamp-2 mb-1">
                  ${titleSafe}
                </h4>
                <p class="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed mb-2">
                  ${escapeHtml(v.condition)}
                </p>
              </div>

              <div class="pt-2 border-t border-gray-100 dark:border-gray-700/60">
                <div class="flex items-center justify-between text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-semibold">
                  <span class="${isActive ? 'text-red-600 dark:text-red-400' : 'text-gray-400'} font-bold">Đã dùng ${v.usedPercent}%</span>
                  <span>Còn ${v.left} suất</span>
                </div>
                <div class="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-1.5 overflow-hidden mb-3">
                  <div class="${isActive ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gray-400'} h-1.5 rounded-full" style="width: ${v.usedPercent}%"></div>
                </div>

                ${isActive ? `
                  <button onclick="claimVoucher('${codeSafe}', '${titleJsSafe}')"
                    class="w-full py-2 px-3 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${isApplied ? 'bg-green-600 text-white shadow-xs' : 'bg-violet-600 hover:bg-violet-700 text-white shadow-xs'}">
                    ${isApplied ? '<i class="fa-solid fa-check"></i> Đang Áp Dụng' : '<i class="fa-solid fa-gift"></i> Lưu Mã & Dùng Ngay'}
                  </button>
                ` : `
                  <button disabled class="w-full py-2 px-3 rounded-lg text-xs font-semibold bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed flex items-center justify-center gap-1.5">
                    <i class="fa-solid fa-lock"></i> Đã Tạm Khóa Mã
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  selectVoucher(code, title, scrollToForm = true) {
    APP_STATE.currentSelectedVoucher = code;
    const input = document.getElementById('cust-voucher');
    const codeDisplay = document.getElementById('display-applied-code');
    const descDisplay = document.getElementById('display-applied-desc');

    if (input) input.value = code;
    if (codeDisplay) codeDisplay.innerText = code;
    if (descDisplay) descDisplay.innerText = title;

    this.renderVouchers();

    if (scrollToForm) {
      showVoucherToast(`Mã [${code}] đã được tự động áp dụng vào form đặt bàn bên dưới!`, 'ĐÃ LƯU MÃ THÀNH CÔNG!');
      document.getElementById('booking-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  },

  initCountdownTimer() {
    if (this.countdownTimer) clearInterval(this.countdownTimer);
    let totalSeconds = 8 * 3600 + 45 * 60 + 30;

    this.countdownTimer = setInterval(() => {
      if (totalSeconds > 0) totalSeconds--;
      const hrs = Math.floor(totalSeconds / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;

      const elH = document.getElementById('countdown-hours');
      const elM = document.getElementById('countdown-mins');
      const elS = document.getElementById('countdown-secs');

      if (elH) elH.innerText = String(hrs).padStart(2, '0');
      if (elM) elM.innerText = String(mins).padStart(2, '0');
      if (elS) elS.innerText = String(secs).padStart(2, '0');
    }, 1000);
  },

  destroy() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
  }
};

window.filterVouchers = function (category) {
  APP_STATE.activeVoucherFilter = category;
  document.querySelectorAll('.vch-filter-btn').forEach(btn => {
    btn.classList.remove('bg-violet-600', 'text-white', 'shadow-xs');
    btn.classList.add('text-gray-600', 'dark:text-gray-300');
  });

  const activeBtn = document.getElementById(`vbtn-${category}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-violet-600', 'text-white', 'shadow-xs');
    activeBtn.classList.remove('text-gray-600', 'dark:text-gray-300');
  }

  window.PAGE_MODULES['promo-landing']?.renderVouchers();
};

window.claimVoucher = function (code, title) {
  window.PAGE_MODULES['promo-landing']?.selectVoucher(code, title, true);
};

window.applyCustomVoucher = function () {
  const input = document.getElementById('cust-voucher');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (!code) return;

  const found = APP_DATA.festivalVouchers.find(v => v.code === code);
  if (found) {
    if (found.is_active === 0) {
      showVoucherToast(`Mã [${code}] hiện đang tạm khóa bởi Quản trị viên. Vui lòng chọn mã khác!`, 'MÃ KHÔNG KHẢ DỤNG');
      return;
    }
    window.PAGE_MODULES['promo-landing']?.selectVoucher(found.code, found.title, false);
    showVoucherToast(`Mã [${found.code}] hợp lệ và đang được áp dụng!`, 'KIỂM TRA MÃ THÀNH CÔNG');
  } else {
    window.PAGE_MODULES['promo-landing']?.selectVoucher(code, 'Mã ưu đãi tùy chỉnh được nhập', false);
    showVoucherToast(`Đã áp dụng mã ưu đãi: [${code}]!`, 'ĐÃ ÁP DỤNG MÃ');
  }
};

window.toggleUtmBar = function () {
  const panel = document.getElementById('utm-demo-panel');
  const btnText = document.getElementById('text-toggle-utm-bar');
  if (!panel) return;

  const isHidden = panel.classList.contains('hidden');
  if (isHidden) {
    panel.classList.remove('hidden');
    if (btnText) btnText.innerText = 'Ẩn Chế Độ Giám Khảo (Khách Hàng Thật)';
  } else {
    panel.classList.add('hidden');
    if (btnText) btnText.innerText = 'Bật Chế Độ Giám Khảo Demo (UTM)';
  }
};

window.simulateUtm = function (source) {
  setUtmAttribution(source, 'winter_launch', 'simulator');
  window.PAGE_MODULES['promo-landing']?.syncUtmDisplay();

  const newUrl = buildPageUrl('promo-landing', {
    utm_source: source,
    utm_campaign: APP_STATE.utmCampaign,
    voucher: APP_STATE.currentSelectedVoucher
  });
  try {
    window.history.replaceState({ pageId: 'promo-landing' }, '', newUrl);
  } catch (_) {}

  showVoucherToast(`Đã chuyển nguồn theo dõi sang: ${source}`, 'GIẢ LẬP UTM');
};

window.resetBookingSuccess = function () {
  document.getElementById('booking-success-msg')?.classList.add('hidden');
  document.getElementById('booking-form')?.reset();
  const dateInput = document.getElementById('cust-date');
  if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
  const vchInput = document.getElementById('cust-voucher');
  if (vchInput) vchInput.value = APP_STATE.currentSelectedVoucher || 'GIANGSINH25';
  const consent = document.getElementById('cust-consent');
  if (consent) consent.checked = true;
};

window.handleBookingSubmit = async function (event) {
  event.preventDefault();
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const guests = document.getElementById('cust-guests').value;
  const date = document.getElementById('cust-date').value;
  const time = document.getElementById('cust-time').value;
  const appliedVoucher = document.getElementById('cust-voucher')?.value.trim().toUpperCase() || APP_STATE.currentSelectedVoucher || 'GIANGSINH25';
  const currentUtm = APP_STATE.utmSource || 'direct';

  const matchedVoucher = APP_DATA.festivalVouchers.find(v => v.code === appliedVoucher);
  if (matchedVoucher && matchedVoucher.is_active === 0) {
    showVoucherToast(`Voucher [${appliedVoucher}] đang tạm khóa! Vui lòng chọn một voucher đang bật.`, 'LỖI MÃ VOUCHER');
    return;
  }

  let bookingId = 'BK-' + Math.floor(1000 + Math.random() * 9000);
  const maskedPhone = phone.length >= 7
    ? phone.substring(0, 3) + '***' + phone.substring(phone.length - 4)
    : phone.substring(0, 2) + '***';

  try {
    const res = await apiRequest('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        guests,
        date,
        time,
        voucher: appliedVoucher,
        utm_source: currentUtm
      })
    });
    if (res.ok && res.data?.booking_id) {
      bookingId = res.data.booking_id;
    } else if (!res.ok && res.data?.error) {
      showVoucherToast(res.data.error, 'LỖI ĐẶT BÀN');
      return;
    }
  } catch (err) {
    console.log('[Offline Booking]', err.message);
  }

  APP_DATA.sampleBookings.unshift({
    id: bookingId,
    name,
    phone: maskedPhone,
    guests: parseInt(guests, 10),
    datetime: `${date} ${time}:00`,
    voucher: appliedVoucher,
    source: currentUtm,
    billAmount: 0,
    bill: 'Chưa thanh toán (Đặt trước)',
    status: `Đã xác nhận (${date} ${time})`
  });

  window.__lastCreatedBookingId = bookingId;

  const successBox = document.getElementById('booking-success-msg');
  const idBox = document.getElementById('generated-booking-id');
  const codeBox = document.getElementById('generated-voucher-code');
  const utmBox = document.getElementById('generated-utm-source');
  const roiLink = document.getElementById('link-goto-roi-highlight');

  if (idBox) idBox.innerText = bookingId;
  if (codeBox) codeBox.innerText = appliedVoucher;
  if (utmBox) utmBox.innerText = currentUtm;
  if (roiLink) roiLink.href = buildPageUrl('roi-dashboard', { highlight: bookingId });

  if (successBox) {
    successBox.classList.remove('hidden');
    successBox.scrollIntoView({ behavior: 'smooth' });
  }

  showVoucherToast(`Đơn [${bookingId}] đã lưu kèm UTM [${currentUtm}] & tự động cập nhật KPI!`, 'ĐẶT BÀN THÀNH CÔNG');
};
