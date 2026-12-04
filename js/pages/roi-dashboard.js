window.PAGE_MODULES['roi-dashboard'] = {
  charts: [],
  highlightId: '',

  async init(params = {}) {
    this.highlightId = params.highlight || '';
    this.initCharts();
    await this.loadAndRenderAll();

    if (this.highlightId) {
      setTimeout(() => {
        const row = document.getElementById(`booking-row-${this.highlightId}`);
        if (row) {
          row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
    }
  },

  async loadAndRenderAll() {
    await Promise.all([loadBookingsFromAPI(), loadStatsFromAPI()]);
    this.renderLiveUtmStats();
    this.renderBookingsTable();
  },

  renderLiveUtmStats() {
    const grid = document.getElementById('live-utm-stats-grid');
    if (!grid) return;

    let utmRows = APP_STATE.lastStats?.utm_performance;
    if (!Array.isArray(utmRows) || utmRows.length === 0) {
      const grouped = {};
      APP_DATA.sampleBookings.forEach(b => {
        const src = b.source || 'direct';
        if (!grouped[src]) grouped[src] = { utm_source: src, bookings: 0, revenue: 0 };
        grouped[src].bookings += 1;
        grouped[src].revenue += Number(b.billAmount) || 0;
      });
      utmRows = Object.values(grouped);
    }

    grid.innerHTML = utmRows.map(row => {
      const src = row.utm_source || 'direct';
      const isAds = src === 'fb_marketing_ads';
      const isOrganic = src === 'fb_restaurant_organic';
      const badgeClass = isAds
        ? 'border-green-500/30 bg-green-500/10'
        : isOrganic
          ? 'border-gray-200 dark:border-gray-700/60 bg-gray-50 dark:bg-gray-900/40'
          : 'border-sky-500/30 bg-sky-500/10';

      return `
        <div class="p-3.5 rounded-xl border ${badgeClass} flex flex-col justify-between gap-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono font-semibold text-[11px] text-gray-800 dark:text-gray-100 truncate">${escapeHtml(src)}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200">
              ${row.bookings} đơn
            </span>
          </div>
          <div class="text-[11px] text-gray-500 dark:text-gray-400">${escapeHtml(formatUtmLabel(src))}</div>
          <div class="font-bold text-sm ${Number(row.revenue) > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}">
            ${formatVnd(row.revenue || 0)}
          </div>
        </div>
      `;
    }).join('');
  },

  renderBookingsTable() {
    const tbody = document.getElementById('bookings-table-body');
    if (!tbody) return;

    const filterUtm = document.getElementById('roi-utm-filter')?.value || 'all';
    const bookings = (APP_DATA.sampleBookings || []).filter(b => filterUtm === 'all' || b.source === filterUtm);

    if (bookings.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="px-4 py-8 text-center text-gray-400">
            Chưa có đơn đặt bàn nào thuộc nguồn UTM này.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = bookings.map(b => {
      const isHighlighted = this.highlightId && b.id === this.highlightId;
      const isPaid = String(b.status || '').includes('Thanh toán');
      const isCancelled = String(b.status || '').includes('Hủy');
      const statusBadge = isPaid
        ? 'bg-green-500/15 text-green-700 dark:text-green-400'
        : isCancelled
          ? 'bg-red-500/15 text-red-700 dark:text-red-400'
          : 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400';

      const voucherCode = escapeHtml(b.voucher || 'GIANGSINH25');
      const utmSource = escapeHtml(b.source || 'direct');

      return `
        <tr id="booking-row-${escapeHtml(b.id)}" class="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition ${isHighlighted ? 'booking-row-highlight ring-2 ring-green-400' : ''}">
          <td class="px-4 py-3 font-mono font-bold text-gray-800 dark:text-gray-100 whitespace-nowrap">
            ${escapeHtml(b.id)}
            ${isHighlighted ? '<span class="ml-1.5 text-[10px] bg-green-600 text-white px-1.5 py-0.5 rounded font-sans font-bold">MỚI ĐẶT!</span>' : ''}
          </td>
          <td class="px-4 py-3 font-medium text-gray-800 dark:text-gray-100">
            ${escapeHtml(b.name)}
            <br><span class="text-[10px] text-gray-400 font-mono">${escapeHtml(b.phone)}</span>
          </td>
          <td class="px-4 py-3"><span class="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded font-semibold">${b.guests} khách</span></td>
          <td class="px-4 py-3">
            <a href="index.html?page=promo-landing&voucher=${voucherCode}&utm_source=${utmSource}"
               onclick="return navigateFromLink(event, 'promo-landing', { voucher: '${voucherCode}', utm_source: '${utmSource}' })"
               title="Bấm để xem voucher này trên Trang Khuyến Mãi"
               class="inline-block bg-yellow-500/15 hover:bg-yellow-500/25 text-yellow-800 dark:text-yellow-300 font-mono font-bold px-2 py-0.5 rounded transition">
              ${voucherCode}
            </a>
          </td>
          <td class="px-4 py-3 font-mono text-violet-600 dark:text-violet-400 font-semibold">${utmSource}</td>
          <td class="px-4 py-3 font-bold text-gray-800 dark:text-gray-100 whitespace-nowrap">${escapeHtml(b.bill)}</td>
          <td class="px-4 py-3">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ${statusBadge}">
              ${escapeHtml(b.status)}
            </span>
          </td>
        </tr>
      `;
    }).join('');
  },

  initCharts() {
    this.destroyCharts();
    const theme = getChartThemeColors();
    const funnelBookings = APP_STATE.liveKPI?.bookings_roi?.funnel_bookings || 316;
    const funnelArrived = APP_STATE.liveKPI?.bookings_roi?.funnel_arrived || 248;

    const ctxFunnel = document.getElementById('chart-funnel');
    if (ctxFunnel) {
      this.charts.push(new Chart(ctxFunnel, {
        type: 'bar',
        data: {
          labels: [
            '1. Lượt Xem (210.8k)',
            '2. Lượt Nhấp (1.93k)',
            '3. Nhận Voucher (520)',
            `4. Đặt Bàn (${funnelBookings})`,
            `5. Khách Đến Ăn (${funnelArrived})`
          ],
          datasets: [{
            label: 'Quy mô phễu',
            data: [210800, 1935, 520, funnelBookings, funnelArrived],
            backgroundColor: ['#9ca3af', '#67bfff', '#8470ff', '#f0bb33', '#3ec972'],
            borderRadius: 6
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: theme.tooltipBg,
              titleColor: theme.tooltipText,
              bodyColor: theme.tooltipText,
              borderColor: theme.tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            x: { type: 'logarithmic', grid: { color: theme.gridColor }, ticks: { color: theme.textColor } },
            y: { grid: { display: false }, ticks: { color: theme.textColor } }
          }
        }
      }));
    }
  },

  destroyCharts() {
    this.charts.forEach(c => c.destroy());
    this.charts = [];
  },

  destroy() {
    this.destroyCharts();
  }
};

window.filterRoiBookings = function () {
  window.PAGE_MODULES['roi-dashboard']?.renderBookingsTable();
};

window.refreshRoiData = async function () {
  await window.PAGE_MODULES['roi-dashboard']?.loadAndRenderAll();
  showVoucherToast('Đã cập nhật dữ liệu Đặt bàn & UTM mới nhất từ SQLite!');
};
