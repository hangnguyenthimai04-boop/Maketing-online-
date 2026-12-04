/**
 * Page Controller: Trang 5 - Kế Hoạch Nội Dung 4 Tuần (pages/content-calendar.html)
 */
window.PAGE_MODULES['content-calendar'] = {
  init() {
    this.renderCalendar();
  },

  renderCalendar() {
    const container = document.getElementById('calendar-weeks-container');
    if (!container) return;

    container.innerHTML = APP_DATA.contentCalendar.map(item => `
      <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200/70 dark:border-gray-700/60 p-5 shadow-xs flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-900 dark:bg-gray-700 text-white">Tuần ${item.weekNum}</span>
            <span class="text-[11px] font-semibold text-violet-600 dark:text-violet-400">${escapeHtml(item.phase)}</span>
          </div>
          <h4 class="font-bold text-gray-800 dark:text-gray-100 text-sm mb-3">${escapeHtml(item.theme)}</h4>

          <div class="space-y-2.5 mb-4">
            ${item.posts.map(p => {
              const targetPage = p.targetPage || 'promo-landing';
              const targetParams = p.targetParams || {};
              const url = buildPageUrl(targetPage, targetParams);
              const paramsJson = JSON.stringify(targetParams).replace(/"/g, '&quot;');

              return `
                <div class="p-3 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-200/70 dark:border-gray-700/60 text-xs space-y-1.5 hover:border-violet-300 dark:hover:border-violet-500/50 transition">
                  <div class="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
                    <span class="font-bold text-green-600 dark:text-green-400">${escapeHtml(p.day)}</span>
                    <span class="bg-white dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-700">${escapeHtml(p.channel)}</span>
                  </div>
                  <div class="font-semibold text-gray-800 dark:text-gray-100 leading-snug">${escapeHtml(p.title)}</div>
                  <div class="text-[10px] text-gray-500 dark:text-gray-400 flex items-center justify-between gap-1">
                    <span>Phụ trách: <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(p.by)}</strong></span>
                    <span class="text-violet-600 dark:text-violet-400 font-semibold">${escapeHtml(p.kpi)}</span>
                  </div>
                  <div class="pt-1.5 border-t border-gray-200/70 dark:border-gray-700/60">
                    <a href="${url}"
                       onclick="return navigateFromLink(event, '${escapeHtml(targetPage)}', ${paramsJson})"
                       class="inline-flex items-center gap-1 text-[10px] font-semibold text-violet-600 dark:text-violet-400 hover:underline">
                      <i class="fa-solid fa-link text-[9px]"></i>
                      <span>${escapeHtml(p.targetLabel || 'Mở trang liên kết')}</span>
                      <span>&rarr;</span>
                    </a>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="pt-3 border-t border-gray-100 dark:border-gray-700/60 text-[11px] text-gray-400 font-medium text-center">
          Mục tiêu: Đạt chỉ tiêu phễu tuần ${item.weekNum}
        </div>
      </div>
    `).join('');
  },

  destroy() {}
};
