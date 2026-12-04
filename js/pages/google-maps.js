/**
 * Page Controller: Trang 2 - Audit Google Maps (pages/google-maps.html)
 */
window.PAGE_MODULES['google-maps'] = {
  charts: [],

  async init(params = {}) {
    await loadReviewsFromAPI();

    const topicEl = document.getElementById('review-filter-topic');
    const starEl = document.getElementById('review-filter-star');
    if (topicEl && params.topic) topicEl.value = params.topic;
    if (starEl && params.star) starEl.value = params.star;

    this.initCharts();
    this.filterReviews();
  },

  initCharts() {
    this.destroyCharts();
    const theme = getChartThemeColors();

    const ctxRating = document.getElementById('chart-rating-distribution');
    if (ctxRating) {
      this.charts.push(new Chart(ctxRating, {
        type: 'bar',
        data: {
          labels: ['5 Sao', '4 Sao', '3 Sao', '2 Sao', '1 Sao'],
          datasets: [{
            label: 'Số lượt đánh giá',
            data: [68, 36, 11, 8, 5],
            backgroundColor: ['#3ec972', '#67e294', '#f0bb33', '#f97316', '#ff5656'],
            borderRadius: 6
          }]
        },
        options: {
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
            y: { beginAtZero: true, grid: { color: theme.gridColor }, ticks: { color: theme.textColor } },
            x: { grid: { display: false }, ticks: { color: theme.textColor } }
          }
        }
      }));
    }

    const ctxTopic = document.getElementById('chart-topic-sentiment');
    if (ctxTopic) {
      this.charts.push(new Chart(ctxTopic, {
        type: 'bar',
        data: {
          labels: ['Món Ăn (Vị & Độ tươi)', 'Thái Độ Phục Vụ', 'Thời Gian Chờ Đợi'],
          datasets: [
            { label: 'Khen ngợi (Positive)', data: [88, 82, 41], backgroundColor: '#3ec972', borderRadius: 5 },
            { label: 'Bình thường (Neutral)', data: [22, 19, 35], backgroundColor: '#9ca3af', borderRadius: 5 },
            { label: 'Phàn nàn (Negative)', data: [18, 27, 52], backgroundColor: '#ff5656', borderRadius: 5 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 }, color: theme.textColor } },
            tooltip: {
              backgroundColor: theme.tooltipBg,
              titleColor: theme.tooltipText,
              bodyColor: theme.tooltipText,
              borderColor: theme.tooltipBorder,
              borderWidth: 1
            }
          },
          scales: {
            x: { stacked: false, grid: { display: false }, ticks: { color: theme.textColor } },
            y: { beginAtZero: true, grid: { color: theme.gridColor }, ticks: { color: theme.textColor } }
          }
        }
      }));
    }
  },

  renderReviewsList(reviews) {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    if (!reviews.length) {
      container.innerHTML = `
        <div class="col-span-full p-8 text-center text-gray-400 text-xs border border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
          Không có đánh giá nào khớp với bộ lọc hiện tại.
        </div>
      `;
      return;
    }

    container.innerHTML = reviews.map(rev => {
      let starsHtml = '';
      for (let i = 1; i <= 5; i++) {
        starsHtml += i <= rev.rating
          ? '<i class="fa-solid fa-star text-yellow-400"></i>'
          : '<i class="fa-regular fa-star text-gray-300 dark:text-gray-600"></i>';
      }

      const waitActionHtml = rev.topics.wait_time.state === 'neg'
        ? `<a href="index.html?page=promo-landing&utm_source=google_maps&voucher=TRUAVUIVE"
              onclick="return navigateFromLink(event, 'promo-landing', { utm_source: 'google_maps', voucher: 'TRUAVUIVE' })"
              class="text-[10px] font-semibold text-red-600 dark:text-red-400 hover:underline ml-auto">
              Đề xuất đặt trước &rarr;
           </a>`
        : '';

      return `
        <div class="p-4 rounded-xl border border-gray-200/80 dark:border-gray-700/60 bg-gray-50/50 dark:bg-gray-900/30 flex flex-col justify-between hover:border-violet-300 dark:hover:border-violet-500/50 transition">
          <div>
            <div class="flex items-center justify-between mb-2">
              <div class="font-semibold text-gray-800 dark:text-gray-100 text-xs sm:text-sm flex items-center gap-1.5">
                <i class="fa-regular fa-user-circle text-gray-400 text-base"></i>
                ${escapeHtml(rev.author)}
              </div>
              <span class="text-[11px] text-gray-400 font-medium">${escapeHtml(rev.date)}</span>
            </div>

            <div class="flex items-center gap-2 mb-2 text-xs">
              <div class="flex">${starsHtml}</div>
              <span class="font-bold text-gray-700 dark:text-gray-200">${rev.rating}.0 / 5.0</span>
            </div>

            <p class="text-xs text-gray-600 dark:text-gray-300 italic leading-relaxed mb-3">
              "${escapeHtml(rev.review_text)}"
            </p>
          </div>

          <div class="pt-3 border-t border-gray-200/70 dark:border-gray-700/60 flex flex-wrap items-center gap-1.5 text-[10px]">
            <span class="px-2 py-0.5 rounded-full font-semibold ${rev.topics.food.state === 'pos' ? 'bg-green-500/15 text-green-700 dark:text-green-400' : rev.topics.food.state === 'neg' ? 'bg-red-500/15 text-red-700 dark:text-red-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}">
              Món ăn: ${escapeHtml(rev.topics.food.text)}
            </span>
            <span class="px-2 py-0.5 rounded-full font-semibold ${rev.topics.service.state === 'pos' ? 'bg-sky-500/15 text-sky-700 dark:text-sky-400' : rev.topics.service.state === 'neg' ? 'bg-red-500/15 text-red-700 dark:text-red-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}">
              Phục vụ: ${escapeHtml(rev.topics.service.text)}
            </span>
            <span class="px-2 py-0.5 rounded-full font-semibold ${rev.topics.wait_time.state === 'pos' ? 'bg-green-500/15 text-green-700 dark:text-green-400' : rev.topics.wait_time.state === 'neg' ? 'bg-red-500/20 text-red-700 dark:text-red-400 font-bold' : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}">
              Chờ đợi: ${escapeHtml(rev.topics.wait_time.text)}
            </span>
            ${waitActionHtml}
          </div>
        </div>
      `;
    }).join('');
  },

  filterReviews() {
    const topicFilter = document.getElementById('review-filter-topic')?.value || 'all';
    const starFilter = document.getElementById('review-filter-star')?.value || 'all';

    const filtered = APP_DATA.reviews.filter(rev => {
      if (starFilter !== 'all' && rev.rating !== parseInt(starFilter, 10)) return false;
      if (topicFilter === 'food' && rev.topics.food.state === 'neu') return false;
      if (topicFilter === 'service' && rev.topics.service.state === 'neu') return false;
      if (topicFilter === 'wait_time' && rev.topics.wait_time.state === 'neu') return false;
      return true;
    });

    this.renderReviewsList(filtered);
    const badge = document.getElementById('review-count-badge');
    if (badge) {
      badge.innerText = `Hiển thị ${filtered.length} / ${APP_DATA.reviews.length} đánh giá`;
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

window.filterReviews = function () {
  window.PAGE_MODULES['google-maps']?.filterReviews();
};
