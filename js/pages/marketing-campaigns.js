/**
 * Page Controller: Trang 4 - Chiến Dịch Marketing (pages/marketing-campaigns.html)
 */
window.PAGE_MODULES['marketing-campaigns'] = {
  charts: [],

  init() {
    this.renderMarketingPosts();
    this.initCharts();
  },

  renderMarketingPosts() {
    const container = document.getElementById('marketing-posts-container');
    if (!container) return;

    const mktPosts = APP_DATA.samplePosts.filter(p => p.creatorType === 'marketing');
    container.innerHTML = mktPosts.map((post, idx) => {
      const linkParams = {
        utm_source: post.utmSource || 'fb_marketing_ads',
        utm_campaign: post.utmCampaign || 'winter_launch',
        voucher: post.linkedVoucher || 'GIANGSINH25'
      };
      const targetUrl = buildPageUrl('promo-landing', linkParams);
      const thumbImg = idx === 0 ? 'images/lau-nam-wagyu.jpg' : 'images/khong-gian-bistro.jpg';

      return `
        <div class="p-5 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-gray-50/50 dark:bg-gray-900/30 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-600 text-white">
                <i class="fa-solid fa-bullhorn mr-1"></i> Đội Marketing (${escapeHtml(post.id)})
              </span>
              <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">${escapeHtml(post.date)} &bull; ${escapeHtml(post.postType)}</span>
            </div>

            <div class="flex items-center gap-2">
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-green-500/15 text-green-700 dark:text-green-400">
                Đánh giá điểm: <strong>${escapeHtml(post.grade)}</strong>
              </span>
              <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-green-600 text-white">
                <i class="fa-solid fa-chair mr-1"></i> ${escapeHtml(post.bookings)} bàn đặt
              </span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div class="md:col-span-3 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700/60 aspect-[4/3] bg-gray-100 dark:bg-gray-800">
              <img src="${thumbImg}" alt="${escapeHtml(post.title)}" class="w-full h-full object-cover">
            </div>
            <div class="md:col-span-9">
              <h4 class="font-bold text-gray-800 dark:text-gray-100 text-sm mb-1.5">${escapeHtml(post.title)}</h4>
              <div class="text-xs text-gray-600 dark:text-gray-300 whitespace-pre-line leading-relaxed bg-white dark:bg-gray-800 p-3.5 rounded-lg border border-gray-200/70 dark:border-gray-700/60 space-y-2.5">
                <div>${escapeHtml(post.content)}</div>
                <div class="pt-2.5 border-t border-gray-100 dark:border-gray-700/60 flex flex-wrap items-center justify-between gap-2">
                  <span class="font-mono text-[11px] text-violet-700 dark:text-violet-300 bg-violet-500/10 px-2.5 py-1 rounded-md border border-violet-500/20">
                    Link gắn UTM: ?page=promo-landing&amp;utm_source=${escapeHtml(linkParams.utm_source)}&amp;voucher=${escapeHtml(linkParams.voucher)}
                  </span>
                  <a href="${targetUrl}"
                     onclick="return navigateFromLink(event, 'promo-landing', { utm_source: '${escapeHtml(linkParams.utm_source)}', utm_campaign: '${escapeHtml(linkParams.utm_campaign)}', voucher: '${escapeHtml(linkParams.voucher)}' })"
                     class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs shadow-xs transition">
                    <i class="fa-solid fa-hand-pointer"></i> ${escapeHtml(post.ctaLabel)} &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 text-xs pt-2 border-t border-gray-200/70 dark:border-gray-700/60">
            <div class="flex items-center gap-4 text-gray-500 dark:text-gray-400">
              <span><i class="fa-regular fa-eye mr-1"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.reach)}</strong> reach</span>
              <span><i class="fa-regular fa-thumbs-up mr-1 text-sky-500"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.likes)}</strong></span>
              <span><i class="fa-regular fa-comment mr-1 text-green-600"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.comments)}</strong></span>
              <span><i class="fa-solid fa-share mr-1 text-violet-500"></i> <strong class="text-gray-700 dark:text-gray-200">${escapeHtml(post.shares)}</strong></span>
            </div>

            <div class="text-[11px] text-green-700 dark:text-green-400 font-medium">
              <i class="fa-solid fa-chart-simple mr-1"></i> ${escapeHtml(post.evaluation)}
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  initCharts() {
    this.destroyCharts();
    const theme = getChartThemeColors();

    const ctxReach = document.getElementById('chart-reach-comparison');
    if (ctxReach) {
      this.charts.push(new Chart(ctxReach, {
        type: 'line',
        data: {
          labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
          datasets: [
            {
              label: 'Marketing đăng 2 bài/tuần (Reach)',
              data: [41200, 46500, 52100, 48200],
              borderColor: '#8470ff',
              backgroundColor: 'rgba(132, 112, 255, 0.14)',
              fill: true,
              tension: 0.25,
              borderWidth: 2.5
            },
            {
              label: 'Quán tự đăng 10 bài/tuần (Reach)',
              data: [3150, 3320, 2980, 3350],
              borderColor: '#9ca3af',
              borderDash: [5, 5],
              tension: 0.2,
              borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: { display: true, text: 'Lượt Tiếp Cận (Reach) Theo Tuần', font: { size: 12 }, color: theme.textColor },
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 }, color: theme.textColor } },
            tooltip: {
              backgroundColor: theme.tooltipBg,
              titleColor: theme.tooltipText,
              bodyColor: theme.tooltipText,
              borderColor: theme.tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: theme.gridColor }, ticks: { color: theme.textColor } },
            x: { grid: { display: false }, ticks: { color: theme.textColor } }
          }
        }
      }));
    }

    const ctxBookings = document.getElementById('chart-bookings-comparison');
    if (ctxBookings) {
      this.charts.push(new Chart(ctxBookings, {
        type: 'bar',
        data: {
          labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
          datasets: [
            { label: 'Marketing (2 bài) - Khách Đặt Bàn Thật', data: [64, 78, 92, 78], backgroundColor: '#8470ff', borderRadius: 5 },
            { label: 'Quán (10 bài) - Khách Đặt Bàn Thật', data: [1, 0, 2, 1], backgroundColor: '#bfc4cd', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: { display: true, text: 'Số Bàn Đặt Thành Công (Chứng Minh Khách Thật)', font: { size: 12 }, color: theme.textColor },
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 }, color: theme.textColor } },
            tooltip: {
              backgroundColor: theme.tooltipBg,
              titleColor: theme.tooltipText,
              bodyColor: theme.tooltipText,
              borderColor: theme.tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: theme.gridColor }, ticks: { color: theme.textColor } },
            x: { grid: { display: false }, ticks: { color: theme.textColor } }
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
