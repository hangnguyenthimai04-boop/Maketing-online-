-- ===================================================================
-- HỆ THỐNG MARKETING F&B: MARKETING ONLINE VÀ ĐO LƯỜNG HIỆU QUẢ KÊNH NHÀ HÀNG
-- TỆP DỮ LIỆU SQL RELATIONAL DATABASE (SCHEMA & SEED DATA)
-- Tương thích: MySQL, PostgreSQL, MariaDB, SQLite
-- ===================================================================

-- 1. BẢNG THÔNG TIN NHÀ HÀNG (RESTAURANTS)
CREATE TABLE IF NOT EXISTS restaurants (
    restaurant_id VARCHAR(20) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    original_reference VARCHAR(150),
    branch VARCHAR(100),
    address VARCHAR(255),
    average_rating DECIMAL(3, 2),
    total_reviews INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO restaurants (restaurant_id, name, original_reference, branch, address, average_rating, total_reviews)
VALUES (
    'HH-BISTRO-01',
    'Nhà Hàng Hằng Huyền Bistro & Grill',
    'Chuỗi ẩm thực lẩu nướng cao cấp (Mô hình kết hợp Pizza 4Ps, Haidilao & Gogi House)',
    'Chi nhánh Bến Thành, Quận 1',
    '128 Nguyễn Du, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh',
    4.25,
    128
);

-- 2. BẢNG ĐÁNH GIÁ GOOGLE MAPS (GOOGLE REVIEWS & TOPIC SENTIMENT)
CREATE TABLE IF NOT EXISTS google_reviews (
    review_id VARCHAR(20) PRIMARY KEY,
    restaurant_id VARCHAR(20),
    author_name VARCHAR(100),
    review_date DATE,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT,
    topic_food_sentiment VARCHAR(10),     -- pos, neu, neg
    topic_food_comment VARCHAR(255),
    topic_service_sentiment VARCHAR(10),  -- pos, neu, neg
    topic_service_comment VARCHAR(255),
    topic_wait_time_sentiment VARCHAR(10),-- pos, neu, neg
    topic_wait_time_comment VARCHAR(255),
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(restaurant_id)
);

INSERT INTO google_reviews (review_id, restaurant_id, author_name, review_date, rating, review_text, topic_food_sentiment, topic_food_comment, topic_service_sentiment, topic_service_comment, topic_wait_time_sentiment, topic_wait_time_comment)
VALUES
('REV-001', 'HH-BISTRO-01', 'Trần Minh Anh (Local Guide Cấp 6)', '2026-11-05', 5, 'Thịt bò nướng sốt tiêu đen rất mềm và thơm. Nước lẩu nấm thanh ngọt tự nhiên không bị gắt bột ngọt. Nhân viên tên Nam hỗ trợ nướng tại bàn rất chu đáo, đổi vỉ nướng liên tục. Điểm trừ nhẹ là cuối tuần phải đợi bàn khoảng 15 phút dù có đặt trước.', 'pos', 'Bò mềm thơm, lẩu nấm thanh ngọt', 'pos', 'Chu đáo, đổi vỉ liên tục', 'neg', 'Đợi bàn 15 phút cuối tuần'),
('REV-002', 'HH-BISTRO-01', 'Nguyễn Hoàng Long', '2026-11-04', 2, 'Món ăn nêm nếm vừa miệng nhưng dịch vụ hôm nay quá tệ. Khách đông gọi nhân viên 3 lần xin thêm rau và chén nước chấm mà 20 phút không thấy mang ra. Lúc thanh toán máy POS bị lỗi chờ thêm 10 phút.', 'pos', 'Nêm nếm vừa miệng', 'neg', 'Gọi 3 lần không mang, phục vụ chậm', 'neg', 'Chờ 20 phút đồ ăn, chờ 10 phút bill'),
('REV-003', 'HH-BISTRO-01', 'Jessica Pham (Traveler)', '2026-11-02', 5, 'Great dining atmosphere in Saigon downtown! The salmon carpaccio and grilled wagyu beef melted in my mouth. Staff speak decent English and greeted us with warm smiles. Highly recommended for couples.', 'pos', 'Wagyu bò tan trong miệng, cá hồi tươi', 'pos', 'Thân thiện, nói tiếng Anh tốt', 'neu', 'Không đề cập'),
('REV-004', 'HH-BISTRO-01', 'Đặng Thị Mai Linh', '2026-10-30', 4, 'Không gian quán decor ấm cúng, thích hợp đi gia đình. Các món khai vị lên rất nhanh chỉ 5 phút là có. Món nướng ngon, nước chấm chanh ớt đặc trưng. Giá hơi cao so với mặt bằng chung nhưng chất lượng tương xứng.', 'pos', 'Món nướng ngon, sốt đặc trưng', 'pos', 'Nhiệt tình, chu đáo', 'pos', 'Khai vị lên nhanh chỉ 5 phút'),
('REV-005', 'HH-BISTRO-01', 'Phạm Quốc Hưng', '2026-10-27', 1, 'Thất vọng toàn tập. Đặt bàn tiệc sinh nhật lúc 19h, đến nơi nhân viên bảo khách cũ chưa đứng dậy nên bắt đứng đợi ở sảnh 40 phút. Đến khi vào bàn thì đồ ăn lên chậm rì rì, thịt dẻ sườn còn hơi dai và ướp quá mặn.', 'neg', 'Thịt dai, ướp quá mặn', 'neg', 'Không linh hoạt xếp chỗ', 'neg', 'Đợi ở sảnh 40 phút, đồ ăn lên chậm'),
('REV-006', 'HH-BISTRO-01', 'Bùi Văn Thành', '2026-10-25', 4, 'Đồ ăn chất lượng, hải sản tôm hàu tươi roi rói. Nước lẩu Tomyum chua cay chuẩn vị. Bạn nữ phục vụ bàn số 12 rất dễ thương, liên tục hỏi thăm xem khẩu vị có vừa không.', 'pos', 'Tôm hàu tươi, lẩu chuẩn vị', 'pos', 'Dễ thương, quan tâm khách', 'neu', 'Bình thường'),
('REV-007', 'HH-BISTRO-01', 'Lê Thu Hà', '2026-10-22', 3, 'Đồ ăn tạm ổn, không có gì quá nổi bật so với giá tiền. Đi vào trưa thứ Tư vắng khách nên lên món cực nhanh. Tuy nhiên các bạn nhân viên tụ tập một góc nói chuyện riêng hơi ồn ào.', 'neu', 'Tạm ổn', 'neg', 'Nói chuyện riêng ồn ào', 'pos', 'Lên món cực nhanh'),
('REV-008', 'HH-BISTRO-01', 'Vũ Đình Trọng', '2026-10-18', 5, 'Được bạn tặng voucher giảm 20% trên Facebook nên ghé ăn thử. Bất ngờ vì dịch vụ chuyên nghiệp như khách sạn 5 sao. Bò nướng tảng mềm ngọt, kem tráng miệng tặng kèm rất ngon.', 'pos', 'Bò mềm ngọt', 'pos', 'Chuyên nghiệp 5 sao', 'pos', 'Đúng giờ có bàn'),
('REV-009', 'HH-BISTRO-01', 'Ngô Kim Ngân', '2026-10-15', 3, 'Món ăn ngon nhưng vấn đề chờ đợi cần cải thiện nghiêm túc. Đặt bàn lúc 12h trưa mà 12h35 mới có bàn. Quán nên có quy trình kiểm soát thời gian ăn của khách hoặc báo trước cho khách đến sau.', 'pos', 'Món ăn ngon', 'neu', 'Cần báo trước khách', 'neg', 'Chờ 35 phút trưa'),
('REV-010', 'HH-BISTRO-01', 'Hoàng Khắc Tuấn', '2026-10-10', 5, 'Quán tủ của công ty mình mỗi khi liên hoan. Đặt trước phòng VIP thì phục vụ siêu nhanh, món ra liên tục nóng hổi. Rất ưng set lẩu riêu cua bắp bò.', 'pos', 'Lẩu riêu cua xuất sắc', 'pos', 'Phục vụ siêu nhanh phòng VIP', 'pos', 'Món ra liên tục nóng hổi'),
('REV-011', 'HH-BISTRO-01', 'Lý Gia Hân', '2026-10-05', 2, 'Món nướng bị khét mặt ngoài mà bên trong chưa chín kỹ. Báo quản lý thì bạn có xin lỗi và đổi dĩa khác, thái độ cầu thị nhưng trải nghiệm ẩm thực hôm nay không hài lòng.', 'neg', 'Bị khét, chưa chín', 'pos', 'Quản lý cầu thị', 'neu', 'Mất thời gian đổi dĩa'),
('REV-012', 'HH-BISTRO-01', 'Đỗ Minh Quang', '2026-09-28', 5, 'Một trong những nhà hàng có quy trình phục vụ chuẩn mực nhất. Từ bạn bảo vệ dắt xe đến bạn phục vụ đều tươi cười cúi chào. Món lẩu hải sản cực nhiều tôm mực tươi.', 'pos', 'Hải sản tươi', 'pos', 'Chuẩn mực, niềm nở', 'pos', 'Phục vụ liền mạch');

-- 3. BẢNG HIỆU QUẢ BÀI VIẾT FACEBOOK (SOCIAL POSTS PERFORMANCE)
CREATE TABLE IF NOT EXISTS social_posts (
    post_id VARCHAR(20) PRIMARY KEY,
    creator_type VARCHAR(30), -- 'MARKETING_TEAM' hoặc 'RESTAURANT_OPS'
    post_date DATE,
    post_type VARCHAR(50),
    title VARCHAR(150),
    reach INT,
    likes INT,
    comments INT,
    shares INT,
    clicks INT,
    bookings_generated INT,
    ad_spend_vnd INT,
    grade VARCHAR(5)
);

INSERT INTO social_posts (post_id, creator_type, post_date, post_type, title, reach, likes, comments, shares, clicks, bookings_generated, ad_spend_vnd, grade)
VALUES
('FB-MKT-01', 'MARKETING_TEAM', '2026-11-03', 'Video Reel 45s (Storytelling)', 'Set Lẩu Nấm & Bò Wagyu Tuyết Hoa - Ấm Lòng Ngày Se Lạnh', 24800, 1650, 230, 95, 280, 46, 1800000, 'A+'),
('FB-OPS-01', 'RESTAURANT_OPS', '2026-11-03', 'Ảnh chụp điện thoại vội', 'Hôm nay rau củ về tươi ngon lắm mọi người ơi ghé ăn nhé', 340, 18, 2, 0, 3, 0, 0, 'D'),
('FB-MKT-02', 'MARKETING_TEAM', '2026-11-07', 'Minigame Tương Tác', '🎯 MINI GAME: Ghép mảnh lẩu ngon - Nhận ngay Voucher 300K', 28600, 2100, 480, 190, 340, 52, 2000000, 'A'),
('FB-OPS-02', 'RESTAURANT_OPS', '2026-11-07', 'Thông báo tuyển dụng', 'Quán cần tuyển 3 bạn phục vụ ca tối gấp', 210, 8, 1, 1, 0, 0, 0, 'C-');

-- 4. BẢNG KHO VOUCHER MÙA LỄ HỘI (FESTIVAL VOUCHERS)
CREATE TABLE IF NOT EXISTS festival_vouchers (
    voucher_code VARCHAR(30) PRIMARY KEY,
    campaign_name VARCHAR(100),
    discount_description VARCHAR(150),
    condition_text VARCHAR(200),
    category VARCHAR(30), -- 'sale_days', 'christmas', 'tet', 'daily'
    used_percentage INT,
    remaining_slots INT,
    expiry_date DATE,
    is_active INT DEFAULT 1 -- 1: Đang bật, 0: Tạm tắt
);

INSERT INTO festival_vouchers (voucher_code, campaign_name, discount_description, condition_text, category, used_percentage, remaining_slots, expiry_date, is_active)
VALUES
('SALE1111', 'Siêu Sale 11/11', 'Giảm 50% Món Nướng Signature', 'Áp dụng cho Dẻ sườn bò Wagyu nướng tảng sốt tiêu', 'sale_days', 92, 8, '2026-11-15', 1),
('FLASH1212', 'Đại Tiệc 12/12', 'Giảm 120.000đ Hóa Đơn', 'Áp dụng hóa đơn từ 600K khi đặt trước khung giờ vàng', 'sale_days', 78, 22, '2026-12-15', 1),
('GIANGSINH25', 'Giáng Sinh & Năm Mới', 'Giảm 25% + Tặng Rượu Vang', 'Bàn từ 4 người, tặng thêm 1 bánh khúc cây Giáng Sinh', 'christmas', 86, 14, '2026-12-26', 1),
('COUNTDOWN2027', 'Đón Năm Mới 2027', 'Giảm 300.000đ Tiệc Gala', 'Bàn đặt tối 31/12 & 01/01, tặng set Welcome Drink', 'christmas', 64, 36, '2027-01-02', 1),
('TETDOANVIEN', 'Tết & Tất Niên', 'Lì Xì 500.000đ Bàn Tiệc', 'Áp dụng cho tiệc Tất Niên & Khai Xuân công ty / gia đình từ 8 khách', 'tet', 55, 45, '2027-02-15', 1),
('TRUAVUIVE', 'Trưa Văn Phòng', 'Buffet Trưa Đi 4 Tính 3', 'Khung giờ 11:30 - 13:30, áp dụng set lẩu trưa văn phòng', 'daily', 70, 30, '2026-12-31', 1),
('FREEDESSERT', 'Món Quà Tri Ân', 'Tặng 100% Tráng Miệng Signature', 'Tặng Panna Cotta dâu tươi hoặc Kem matcha cho tất cả bàn đặt trước', 'daily', 91, 9, '2026-12-31', 1);

-- 5. BẢNG KHÁCH ĐẶT BÀN & ĐO LƯỜNG CHUYỂN ĐỔI (BOOKINGS & ROI ATTRIBUTION)
CREATE TABLE IF NOT EXISTS customer_bookings (
    booking_id VARCHAR(20) PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    phone_masked VARCHAR(20) NOT NULL,
    guests_count INT NOT NULL,
    booking_datetime TIMESTAMP NOT NULL,
    voucher_code VARCHAR(30),
    utm_source VARCHAR(50), -- fb_marketing_ads, fb_restaurant_organic, google_maps
    status VARCHAR(50),     -- Đã đến ăn & Thanh toán, Hủy bàn
    bill_amount_vnd INT,
    discount_amount_vnd INT,
    FOREIGN KEY (voucher_code) REFERENCES festival_vouchers(voucher_code)
);

INSERT INTO customer_bookings (booking_id, customer_name, phone_masked, guests_count, booking_datetime, voucher_code, utm_source, status, bill_amount_vnd, discount_amount_vnd)
VALUES
('BK-8021', 'Trần Thị Mai Phương', '090***4567', 4, '2026-11-12 18:30:00', 'GIANGSINH25', 'fb_marketing_ads', 'Đã đến ăn & Thanh toán', 1450000, 290000),
('BK-8022', 'Lê Văn Hùng', '098***1289', 6, '2026-11-12 19:15:00', 'GIANGSINH25', 'fb_marketing_ads', 'Đã đến ăn & Thanh toán', 2380000, 476000),
('BK-8023', 'Nguyễn Hoàng Nam', '091***7721', 2, '2026-11-11 12:00:00', 'TRUAVUIVE', 'fb_marketing_organic', 'Đã đến ăn & Thanh toán', 680000, 100000),
('BK-8024', 'Vũ Thu Trang', '093***9910', 8, '2026-11-10 19:00:00', 'TETDOANVIEN', 'fb_marketing_ads', 'Đã đến ăn & Thanh toán', 4200000, 840000),
('BK-8025', 'Đặng Quốc Anh', '097***3422', 3, '2026-11-09 20:00:00', 'SALE1111', 'fb_restaurant_organic', 'Hủy bàn (Bận việc)', 0, 0);

-- 6. CÂU TRUY VẤN ĐO LƯỜNG HIỆU QUẢ MARKETING (ROI QUERY)
-- Câu lệnh SQL tính toán tổng doanh thu và số lượng khách từ Marketing Ads:
SELECT 
    utm_source AS 'Kênh Marketing',
    COUNT(booking_id) AS 'Số lượt đặt bàn',
    SUM(CASE WHEN status LIKE '%Thanh toán%' THEN 1 ELSE 0 END) AS 'Số bàn đến ăn thật',
    SUM(bill_amount_vnd) AS 'Tổng doanh thu (VNĐ)',
    ROUND(AVG(bill_amount_vnd), 0) AS 'Giá trị hóa đơn trung bình'
FROM customer_bookings
GROUP BY utm_source;
