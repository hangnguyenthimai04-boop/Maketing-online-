# Dự Án Hệ Thống Marketing Nhà Hàng: Marketing Online & Đo Lường Hiệu Quả Nhà Hàng

Dự án mẫu hoàn chỉnh đáp ứng 100% yêu cầu của Đề tài **F&B Marketing** thuộc môn học Marketing / Thương mại điện tử:
- **Case study:** **Nhà Hàng Hằng Huyền Bistro & Grill** (Nguyên mẫu khảo sát từ chuỗi ẩm thực lẩu nướng cao cấp tại TP.HCM).
- **Kiến trúc đa trang liên kết khép kín:** Mỗi trang có file HTML và JS riêng (`pages/*.html` & `js/pages/*.js`) chạy chung thông qua shell `index.html` + `js/router.js`, kết nối xuyên suốt theo 7 bước từ Audit Google Maps ➔ Fanpage ➔ Chiến dịch Ads (UTM) ➔ Kế hoạch 4 tuần AIDA ➔ Landing Page săn Voucher & Đặt bàn (GDPR) ➔ Bảng đo lường doanh thu ROI (SQLite).

---

## Cấu Trúc Thư Mục Dự Án

```
dt07-restaurant-marketing/
│
├── index.html                      # Trang chủ / Shell dùng chung (Header, Navbar, Flow Stepper, Modals, Footer)
├── css/
│   └── style.css                   # Định dạng CSS, animation & tối ưu in ấn
├── js/
│   ├── script.js                   # File xử lý chính & bộ điều hướng trung tâm chạy qua index.html
│   ├── data.js                     # Dữ liệu chuẩn hóa, State UTM & kết nối API SQLite
│   ├── modals.js                   # GDPR Cookie Banner, Privacy, Impressum, Glossary & Admin Voucher CRUD
│   └── pages/                      # Logic xử lý riêng cho từng trang
│       ├── overview.js
│       ├── google-maps.js
│       ├── facebook-page.js
│       ├── marketing-campaigns.js
│       ├── content-calendar.js
│       ├── promo-landing.js
│       └── roi-dashboard.js
├── images/                         # Thư mục hình ảnh (Logo thương hiệu, ảnh món ăn & không gian quán)
│   ├── logo-bistro.svg
│   ├── lau-nam-wagyu.jpg
│   └── khong-gian-bistro.jpg
├── pages/                          # Giao diện HTML riêng cho từng trang
│   ├── overview.html               # Trang 1: Tổng quan & sơ đồ luồng liên kết
│   ├── google-maps.html            # Trang 2: Audit Google Maps & Sentiment Analysis
│   ├── facebook-page.html          # Trang 3: Kênh Fanpage Facebook (Organic)
│   ├── marketing-campaigns.html    # Trang 4: Chiến dịch Marketing & Link UTM
│   ├── content-calendar.html       # Trang 5: Kế hoạch nội dung 4 tuần (AIDA)
│   ├── promo-landing.html          # Trang 6: Landing page săn Voucher & Đặt bàn (GDPR)
│   └── roi-dashboard.html          # Trang 7: Đo lường ROI & dữ liệu đặt bàn SQLite
├── data/                           # Cơ sở dữ liệu SQLite & bộ dữ liệu JSON chuẩn hóa
│   ├── restaurant.sqlite
│   ├── database_schema_and_data.sql
│   ├── reviews_google_maps.json
│   ├── social_posts_facebook.json
│   ├── content_calendar_4weeks.json
│   └── bookings_vouchers.json
├── server.js                       # Fullstack Web Server + REST API + SQLite Database
└── start.bat                       # Chạy nhanh server và mở trình duyệt http://localhost:3000
```

---

## Hướng Dẫn Chạy & Trải Nghiệm Website

### Cách 1: Chạy nhanh bằng `start.bat` (Windows)
1. Nhấp đúp vào file `start.bat` trong thư mục dự án.
2. Server Node.js sẽ khởi động và tự mở trình duyệt tại **`http://localhost:3000`**.

### Cách 2: Chạy qua Terminal / VS Code
1. Mở PowerShell hoặc Terminal tại thư mục dự án:
   ```powershell
   node server.js
   ```
2. Truy cập trình duyệt tại địa chỉ: **`http://localhost:3000`**
   (Các trang được điều hướng thống nhất qua `index.html?page=...` như `index.html?page=google-maps`, `index.html?page=promo-landing&utm_source=fb_marketing_ads`, `index.html?page=roi-dashboard`).

---

## Luồng Liên Kết 7 Trang Khép Kín
1. **Tổng Quan (`overview`):** Bức tranh tổng thể & sơ đồ 6 chặng liên kết trực tiếp đến từng màn hình.
2. **Audit Google Maps (`google-maps`):** Phát hiện điểm nghẽn chờ đợi 40.6% ➔ dẫn sang Kênh Fanpage hoặc Giải pháp đặt bàn trước (`promo-landing?utm_source=google_maps`).
3. **Kênh Fanpage (`facebook-page`):** Phân tích 10 bài tự đăng không gắn UTM ➔ đối chiếu với Chiến dịch Marketing (`marketing-campaigns`).
4. **Chiến Dịch Marketing (`marketing-campaigns`):** Mỗi bài viết chiến dịch gắn link UTM thực tế dẫn thẳng sang Trang Khuyến Mãi (`promo-landing?utm_source=fb_marketing_ads&voucher=...`).
5. **Kế Hoạch 4 Tuần (`content-calendar`):** Từng hoạt động Tuần 1–4 theo AIDA gắn link trỏ thẳng tới trang thực thi (`google-maps`, `marketing-campaigns`, `promo-landing`, `roi-dashboard`).
6. **Trang Khuyến Mãi & Đặt Bàn (`promo-landing`):** Tự động nhận diện UTM từ URL, lưu voucher Shopee-style, gửi đơn đặt bàn về SQLite và mở link theo dõi đơn vừa tạo trên Bảng ROI.
7. **Đo Lường ROI (`roi-dashboard`):** Đồng bộ danh sách đơn đặt bàn và thống kê nguồn UTM trực tiếp từ SQLite, highlight đơn mới đặt và liên kết ngược lại Voucher/Landing Page.
