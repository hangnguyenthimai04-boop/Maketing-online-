/**
 * Page Controller: Trang 1 - Tổng Quan (pages/overview.html)
 */
window.PAGE_MODULES['overview'] = {
  async init() {
    const pill = document.getElementById('ov-live-db-pill');
    const stats = await loadStatsFromAPI();

    if (stats && stats.reviews_summary) {
      if (pill) {
        const revCount = stats.reviews_summary.total || 0;
        const bkCount = stats.bookings_summary?.total_bookings || 0;
        pill.innerText = `SQLite Live: ${revCount} mẫu review & ${bkCount} đơn đặt bàn đang lưu`;
        pill.className = 'text-[11px] bg-green-500/15 text-green-700 dark:text-green-400 font-semibold px-3 py-1 rounded-full shrink-0';
      }
    } else if (pill) {
      pill.innerText = 'Chế độ dữ liệu chuẩn hóa (Mock Data)';
    }
  },
  destroy() {}
};
