/**
 * Page Controller: Trang 3 - Kênh Fanpage Facebook (pages/facebook-page.html)
 */
window.PAGE_MODULES['facebook-page'] = {
  init() {
    this.renderFanpagePosts();
  },

  renderFanpagePosts() {
    const container = document.getElementById('fanpage-posts-container');
    if (!container) return;

    const opsPosts = APP_DATA.samplePosts.filter(p => p.creatorType !== 'marketing');
    container.innerHTML = opsPosts.map(post => {
      const hasSimLink = Boolean(post.ctaLabel);
      const simUrl = buildPageUrl('promo-landing', {
        utm_source: post.utmSource || 'fb_restaurant_organic',
        utm_campaign: post.utmCampaign || 'ops_organic'
      });

      return `
        <div class="p-5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-gray-50/50 dark:bg-gray-900/30 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-600 text-white">
                <i class="fa-brands fa-facebook mr-1"></i> Fanpage Quán (${escapeHtml(post.id)})
              </span>
              <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">${escapeHtml(post.date)} &bull; ${escapeHtml(post.postType)}</span>
            </div>

            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-400">
                Điểm nội dung: <strong>${escapeHtml(post.grade)}</strong>
              </span>
              <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                <i class="fa-solid fa-chair mr-1"></i> ${escapeHtml(post.bookings)} bàn
              </span>
            </div>
          </div>

          <div>
            <h4 class="font-bold text-gray-800 dark:text-gray-100 text-sm mb-1.5">${escapeHtml(post.title)}</h4>
            <p class="text-xs text-gray-600 dark:text-gray-300 whitespace-pre-line leading-relaxed bg-white dark:bg-gray-800 p-3.5 rounded-lg border border-gray-200/70 dark:border-gray-700/60">${escapeHtml(post.content)}</p>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 text-xs pt-2 border-t border-gray-200/70 dark:border-gray-700/60">
            <div class="flex items-center gap-4 text-gray-500 dark:text-gray-400">
              <span><i class="fa-regular fa-eye mr-1"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.reach)}</strong> reach</span>
              <span><i class="fa-regular fa-thumbs-up mr-1 text-sky-500"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.likes)}</strong></span>
              <span><i class="fa-regular fa-comment mr-1 text-green-600"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.comments)}</strong></span>
              <span><i class="fa-solid fa-share mr-1 text-violet-500"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.shares)}</strong></span>
            </div>

            ${hasSimLink ? `
              <a href="${simUrl}"
                 onclick="return navigateFromLink(event, 'promo-landing', { utm_source: '${escapeHtml(post.utmSource)}', utm_campaign: '${escapeHtml(post.utmCampaign)}' })"
                 class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-sky-700 dark:text-sky-400 bg-white dark:bg-gray-800 hover:bg-sky-50 dark:hover:bg-gray-700 px-3 py-1.5 rounded-lg border border-sky-200 dark:border-sky-800/60 transition">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> ${escapeHtml(post.ctaLabel)}
              </a>
            ` : ''}
          </div>

          <div class="text-[11px] text-gray-500 dark:text-gray-400 italic">
            <i class="fa-solid fa-chart-simple mr-1"></i> ${escapeHtml(post.evaluation)}
          </div>
        </div>
      `;
    }).join('');
  },

  destroy() {}
};
