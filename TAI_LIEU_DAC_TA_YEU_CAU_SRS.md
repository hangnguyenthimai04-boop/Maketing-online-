# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS) & HỒ SƠ PHÂN TÍCH NGHIỆP VỤ (BA DOSSIER)
## HỆ THỐNG MARKETING F&B: MARKETING ONLINE VÀ ĐO LƯỜNG HIỆU QUẢ KÊNH NHÀ HÀNG
### CASE STUDY: NHÀ HÀNG HẰNG HUYỀN BISTRO & GRILL (QUẬN 1, TP. HỒ CHÍ MINH)

---

> **Dành cho Sinh viên mảng Business Analyst (BA):**  
> Tài liệu này được thiết kế và biên soạn chuẩn theo toàn bộ 6 nhóm kỹ năng cốt lõi của một chuyên viên Phân tích Nghiệp vụ (BA):  
> 1. *Phân tích nghiệp vụ (Phỏng vấn 5 Whys, Quy trình As-Is / To-Be, Xử lý Edge Cases, Chốt phạm vi MoSCoW)*  
> 2. *Viết tài liệu yêu cầu (User Stories + Given-When-Then, Business Rules tách riêng, SRS chuẩn)*  
> 3. *Mô hình hóa (Swimlane Flowchart, Use Case Diagram, ERD Database, Wireframe)*  
> 4. *Làm việc với dữ liệu (Mock Data chuẩn F&B, SQL queries cho BA: SELECT, JOIN, GROUP BY)*  
> 5. *Phối hợp Dev & Tester (Scrum 6 tuần, Kịch bản kiểm thử UAT, Quản lý thay đổi Change Request)*  
> 6. *Kỹ năng mềm (Kịch bản thuyết trình 15 phút, Nhật ký làm việc dự án)*

---

## MỤC LỤC TÀI LIỆU
1. **TỔNG QUAN HỆ THỐNG & PHẠM VI DỰ ÁN 6 TUẦN (MVP & MOSCOW)**
2. **TÌM HIỂU & PHÂN TÍCH NGHIỆP VỤ (BUSINESS ANALYSIS CORE)**
   - 2.1. Biên bản phỏng vấn các bên liên quan (Kỹ thuật 5 Whys)
   - 2.2. Mô tả Quy trình Hiện tại (As-Is) vs Quy trình Mong muốn (To-Be)
   - 2.3. Bảng xử lý các Trường hợp đặc biệt (Edge Cases & Exception Handling)
   - 2.4. Bảng chốt phạm vi dự án 6 tuần theo mô hình MoSCoW
3. **MÔ HÌNH HÓA NGHIỆP VỤ & HỆ THỐNG (MODELING & DIAGRAMS)**
   - 3.1. Sơ đồ quy trình nghiệp vụ phân làn (Swimlane Flowchart)
   - 3.2. Sơ đồ Use Case hệ thống (Use Case Diagram)
   - 3.3. Sơ đồ quan hệ thực thể dữ liệu (ERD - Entity Relationship Diagram)
   - 3.4. Cấu trúc Wireframe màn hình giao diện
4. **VIẾT TÀI LIỆU YÊU CẦU & TIÊU CHÍ NGHIỆM THU (USER STORIES & ACCEPTANCE CRITERIA)**
   - 4.1. Danh mục User Stories
   - 4.2. Tiêu chí nghiệm thu chi tiết theo mẫu chuẩn Given - When - Then (Gherkin)
   - 4.3. Bảng Quy Tắc Nghiệp Vụ Tách Riêng (Business Rules Table)
   - 4.4. Yêu cầu phi chức năng (Non-Functional Requirements - NFR)
5. **LÀM VIỆC VỚI DỮ LIỆU & BỘ TRUY VẤN SQL CHO BA (DATA & SQL QUERIES)**
   - 5.1. Đặc tả bộ dữ liệu giả lập (Mock Data Specification)
   - 5.2. Các câu truy vấn SQL thực tế để BA tự kiểm tra và đối soát dữ liệu
6. **QUẢN LÝ DỰ ÁN, PHỐI HỢP DEV & TESTER (AGILE / SCRUM & UAT)**
   - 6.1. Kế hoạch phân bổ Sprint 6 tuần (Sprint Backlog)
   - 6.2. Kế hoạch kiểm thử nghiệm thu người dùng (UAT Test Plan & Checklist)
   - 6.3. Bảng quản lý yêu cầu thay đổi (Change Request Log)
7. **BẢNG THUẬT NGỮ CHUYÊN NGÀNH CHUẨN ĐỨC / EU (GLOSSARY)**
8. **KỸ NĂNG MỀM: KỊCH BẢN THUYẾT TRÌNH BẢO VỆ 15 PHÚT & NHẬT KÝ DỰ ÁN**

---

## 1. TỔNG QUAN HỆ THỐNG & PHẠM VI DỰ ÁN 6 TUẦN (MVP & MOSCOW)

* **Tên dự án:** Hệ thống Dashboard Đánh Giá Chất Lượng Dịch Vụ & Đo Lường Hiệu Quả Marketing Online Nhà Hàng.
* **Doanh nghiệp ứng dụng:** Nhà Hàng Hằng Huyền Bistro & Grill (Ẩm thực Lẩu Nướng cao cấp tại Bến Thành, Quận 1, TP.HCM).
* **Khái niệm MVP (Minimum Viable Product - Phiên bản tối thiểu):**  
  Là phiên bản nhỏ gọn nhất nhưng chạy được trơn tru quy trình khép kín: Khách hàng xem đánh giá Google Maps $\rightarrow$ Săn voucher $\rightarrow$ Đặt bàn trực tuyến $\rightarrow$ Dữ liệu truyền về Server Node.js $\rightarrow$ Ghi vào Database SQLite $\rightarrow$ Xuất báo cáo hiệu quả ROI tự động.

---

## 2. TÌM HIỂU & PHÂN TÍCH NGHIỆP VỤ (BUSINESS ANALYSIS CORE)

### 2.1. Biên bản phỏng vấn các bên liên quan (Stakeholder Interviews - 5 Whys)

#### Biên bản số 01: Phỏng vấn Chủ Nhà Hàng & Quản Lý Chi Nhánh
* **Người phỏng vấn (BA):** Nhóm BA Đề tài F&B Marketing
* **Người được phỏng vấn:** Anh Trần Hằng – Giám đốc Điều hành Nhà hàng Hằng Huyền Bistro
* **Mục tiêu:** Xác định nguyên nhân gốc rễ vì sao doanh thu tối cuối tuần cao nhưng điểm đánh giá Maps liên tục bị tụt sao (từ 4.7★ xuống 4.25★).
* **Áp dụng kỹ thuật "5 Whys" (Đào sâu câu hỏi Tại sao để tìm vấn đề thật thay vì nghe giải pháp chủ quan):**
  1. *Hỏi:* Tại sao nhà hàng bị nhiều đánh giá 1★ và 2★ trên Google Maps gần đây?  
     $\rightarrow$ *Trả lời:* Khách phàn nàn phải đứng chờ ở sảnh quá lâu (30 - 45 phút).
  2. *Hỏi:* Tại sao khách phải chờ lâu trong khi quán có hệ thống nhận đặt bàn qua điện thoại/fanpage?  
     $\rightarrow$ *Trả lời:* Nhân viên lễ tân ghi sổ tay hoặc chat Messenger bị sót, không dự báo trước được số khách đến cùng lúc lúc 19:30.
  3. *Hỏi:* Tại sao nhân viên không phân bổ giờ ăn của khách rải đều mà lại để dồn vào giờ cao điểm?  
     $\rightarrow$ *Trả lời:* Vì không có công cụ điều hướng; khách thích đến giờ nào thì đến, không có động lực để đi ăn vào khung giờ vắng.
  4. *Hỏi:* Tại sao nhà hàng không tạo các gói ưu đãi giảm giá vào giờ trưa hoặc các ngày đầu tuần?  
     $\rightarrow$ *Trả lời:* Quán có đăng bài trên Facebook nhưng nhân viên tự đăng 10 bài/tuần hình ảnh xấu, không ai xem, không biết bài nào mang lại khách thật.
  5. *Hỏi:* Tại sao không đo lường được bài viết nào mang lại khách? (Nguyên nhân cốt lõi)  
     $\rightarrow$ *Trả lời:* **Vì quán không có hệ thống link gắn mã UTM và form đặt bàn trực tuyến tự động kết nối với kho voucher**. Khách cầm màn hình điện thoại chụp ảnh đến quán hỏi thì nhân viên lúng túng không biết áp dụng mã nào.
* **Kết luận BA:** Vấn đề thật không phải là thiếu bàn, mà là **thiếu hệ thống điều phối đặt bàn tự động gắn liền với chiến dịch Voucher Marketing có đo lường nguồn khách (UTM Tracking)**.

---

### 2.2. Mô tả Quy trình Hiện tại (As-Is) vs Quy trình Mong muốn (To-Be)

| Tiêu chí | Quy trình Hiện Tại (As-Is) | Quy trình Mong Muốn (To-Be) |
| :--- | :--- | :--- |
| **Kênh tiếp nhận** | Khách gọi điện thoại, nhắn tin inbox Messenger riêng lẻ. | Khách truy cập trực tiếp Website hoặc bấm link quảng cáo có gắn mã UTM. |
| **Cách xử lý** | **Thủ công 100%:** Nhân viên lễ tân ghi tay vào sổ hoặc file Excel máy bàn. | **Tự động hóa:** Form đặt bàn kết nối API Backend Node.js, tự động kiểm tra số chỗ. |
| **Áp dụng mã giảm giá** | Khách chụp ảnh màn hình bài viết Facebook đưa cho thu ngân cãi nhau về điều kiện. | Khách bấm "Lấy Mã Voucher", hệ thống tự điền mã vào form đặt bàn và áp dụng chiết khấu chuẩn. |
| **Các lỗi hay gặp** | • Quên ghi sổ giờ cao điểm dẫn đến trùng bàn (Overbooking).<br>• Khách đặt miệng rồi không đến (No-show) làm trống bàn lãng phí.<br>• Thu ngân áp nhầm mã voucher đã hết hạn. | • Tự động gửi mã đặt bàn định danh (`BK-xxxx`).<br>• Tự động hủy giữ chỗ sau 15 phút trễ để nhường bàn cho khách vãng lai.<br>• Khóa mã voucher tự động khi hết hạn hoặc hết số lượng phát hành. |
| **Đo lường nguồn khách** | Không thể biết khách đến từ bài đăng nào, tốn tiền quảng cáo vô ích. | Bắt chính xác tham số UTM (`fb_marketing_ads`, `google_maps`, `tiktok_kol`) để tính chuẩn tỷ lệ ROI/ROAS. |
| **Bảo vệ dữ liệu (DSGVO)** | Số điện thoại khách ghi lộ thiên trên sổ lễ tân, ai cũng nhìn thấy. | Số điện thoại được tự động che giấu (Masking: `098***4567`), tuân thủ chuẩn DSGVO/GDPR. |

---

### 2.3. Bảng Xử Lý Các Trường Hợp Đặc Biệt (Edge Cases & Exception Handling)
> *Đây là tiêu chí quan trọng nhất thể hiện năng lực chuyên môn của một BA giỏi, vì 80% phần mềm thực tế bị lỗi ở các tình huống này.*

| Mã ngoại lệ | Tình huống đặc biệt (Edge Case) | Hậu quả nếu không xử lý | Giải pháp nghiệp vụ của BA & Cách phần mềm giải quyết |
| :---: | :--- | :--- | :--- |
| **EC-01** | **Khách đặt bàn nhưng không đến (No-Show)** | Nhà hàng giữ bàn trống, từ chối khách vãng lai dẫn đến mất doanh thu. | **Quy tắc 15 phút:** Giữ bàn tối đa 15 phút so với giờ hẹn. Quá 15 phút, hệ thống tự động chuyển trạng thái booking sang `Hủy (Quá giờ)` và tự động giải phóng bàn cho khách chờ. |
| **EC-02** | **Quá tải đặt bàn giờ cao điểm (Overbooking)** | 10 khách cùng đặt bàn lúc 19:30 tối Thứ 7 trong khi chi nhánh chỉ còn 2 bàn trống. | **Cơ chế giới hạn năng lượng phục vụ (Capacity Throttle):** Khi số lượng khách đặt trong cùng khung giờ đạt ngưỡng 85% sức chứa, form đặt bàn tự động thông báo: *"Khung giờ 19:30 đã đầy, gợi ý bạn nhận thêm voucher 15% khi chuyển sang khung giờ 18:00 hoặc 20:30"*. |
| **EC-03** | **Khách áp dụng mã Voucher hết hạn / hết lượt** | Khách bấm mã cũ lưu từ tuần trước, đòi giảm giá lúc thanh toán. | **Kiểm tra hợp lệ trước (Pre-validation):** Khi khách nhập hoặc dán mã, API `/api/vouchers` kiểm tra ngay `valid_until >= CURRENT_DATE` và `claimed_count < max_claim`. Nếu không đạt, hiển thị lỗi màu đỏ kèm nút gợi ý: *"Mã đã hết hạn, bấm vào đây để nhận mã Giáng Sinh mới"*. |
| **EC-04** | **Số lượng khách vượt quy định Voucher Mittagstisch** | Khách đi nhóm 5 người nhưng áp mã `MITTAGSTISCH` (Combo trưa công sở quy định theo bội số nhóm 4: Đi 4 tính 3). | **Thuật toán tính chiết khấu bội số:** Hệ thống tự động tính chiết khấu cho nhóm 4 người đầu tiên (giảm 1 suất tương đương 25%), người thứ 5 tính giá niêm yết bình thường, tránh tranh cãi với thu ngân. |
| **EC-05** | **Khách yêu cầu xóa thông tin cá nhân (DSGVO Art. 17)** | Khách hàng châu Âu hoặc khách quốc tế yêu cầu xóa SĐT và lịch sử đặt bàn khỏi hệ thống. | **Quyền được lãng quên (Right to be Forgotten):** Cung cấp nút yêu cầu xóa dữ liệu tại mục DSGVO/GDPR Modal. Khi kích hoạt, số điện thoại và tên khách được mã hóa thành ẩn danh (`ANONYMOUS_USER`) nhưng vẫn giữ nguyên giá trị hóa đơn để kế toán chốt doanh thu. |

---

### 2.4. Bảng Chốt Phạm Vi Dự Án 6 Tuần (MoSCoW Prioritization)

| Mức độ ưu tiên | Tên chức năng / Yêu cầu nghiệp vụ | Lý do chốt phạm vi trong 6 tuần |
| :--- | :--- | :--- |
| **MUST HAVE** *(Bắt buộc phải có để ra mắt MVP)* | 1. Dashboard phân tích đánh giá Google Maps (3 chủ đề: Món ăn, Phục vụ, Thời gian chờ).<br>2. Bảng so sánh hiệu quả 10 bài quán tự đăng vs 2 bài Marketing đăng.<br>3. Kho Voucher kiểu Shopee có đồng hồ đếm ngược và thanh tiến độ còn lại.<br>4. Form đặt bàn liên kết voucher, lưu trực tiếp vào cơ sở dữ liệu SQLite.<br>5. Bảng đo lường chuyển đổi phễu ROI và doanh thu.<br>6. Tuân thủ DSGVO/GDPR (Che giấu SĐT, Banner Cookie, Impressum). | Đây là các tính năng cốt lõi bắt buộc của đề cương F&B Marketing và đồ án tốt nghiệp, giải quyết trọn vẹn bài toán kinh doanh. |
| **SHOULD HAVE** *(Nên có nếu kịp tiến độ)* | 1. Nút "Tra Cứu Thuật Ngữ" dạng popup trên thanh Header.<br>2. Tính năng in/xuất báo cáo PDF nhanh từ trình duyệt.<br>3. Bộ lọc đánh giá theo số sao (1★ - 5★) mượt mà không tải lại trang. | Đã hoàn thành 100% trong bản phát hành hiện tại, nâng cao tính chuyên nghiệp khi demo. |
| **COULD HAVE** *(Có thì tốt, làm sau)* | 1. Tích hợp cổng thanh toán đặt cọc trực tuyến VNPay / MoMo.<br>2. Tự động gửi SMS Brandname xác nhận đặt bàn cho khách.<br>3. Đăng nhập phân quyền cho Quản lý chi nhánh vs Nhân viên thu ngân. | Không kịp làm trong 6 tuần của môn học; mô hình MVP ghi nhận trạng thái thanh toán sau tại quầy. |
| **WON'T HAVE** *(Chắc chắn không làm trong đợt này)* | 1. Ứng dụng di động (Mobile App iOS/Android) riêng cho khách.<br>2. Tích hợp máy in hóa đơn nhiệt nhà bếp tự động. | Vượt quá phạm vi và ngân sách của đề tài đo lường Marketing Online. |

---

## 3. MÔ HÌNH HÓA NGHIỆP VỤ & HỆ THỐNG (MODELING & DIAGRAMS)

### 3.1. Sơ đồ Quy trình Phân làn Nghiệp vụ (Swimlane Flowchart / BPMN)

```mermaid
sequenceDiagram
    autonumber
    actor C as Khách Hàng (Thực Khách)
    participant UI as Giao Diện Web (Frontend)
    participant API as Máy Chủ Xử Lý (Backend Node.js)
    participant DB as Cơ Sở Dữ Liệu (SQLite Database)
    actor R as Lễ Tân / Thu Ngân Nhà Hàng

    Note over C,UI: Khách tìm hiểu qua Google Maps hoặc Quảng Cáo Facebook
    C->>UI: Truy cập Website qua link gắn mã UTM (?utm_source=fb_marketing_ads)
    UI->>UI: Bắt mã UTM, hiển thị Kho Voucher Shopee-style & Đánh giá 4.25★
    C->>UI: Bấm "Lấy Mã & Đặt Bàn Ngay" (VD: Voucher Giáng Sinh HH-XMAS25)
    UI->>UI: Tự động cuộn xuống form & điền mã voucher + mã UTM
    C->>UI: Nhập Họ tên, Số điện thoại, Số khách, Ngày giờ & Bấm "Xác Nhận"
    
    rect rgb(240, 253, 244)
    Note over UI,API: Tầng Giao Dịch Nghiệp Vụ & Kết Nối CSDL
    UI->>API: Gửi HTTP POST /api/bookings (Dữ liệu khách + Mã voucher + UTM)
    API->>API: Kiểm tra tính hợp lệ & Tự động mã hóa SĐT (098***4567) theo DSGVO
    API->>DB: Thực thi câu lệnh SQL INSERT INTO customer_bookings
    DB-->>API: Phản hồi kết quả ghi thành công (Booking ID: BK-8421)
    API-->>UI: Trả về JSON thành công { success: true, booking_id: "BK-8421" }
    end

    UI-->>C: Hiển thị Popup xác nhận đặt chỗ thành công kèm mã Booking ID
    API->>R: Đồng bộ danh sách đặt bàn thời gian thực trên màn hình thu ngân
    
    Note over C,R: Đến Giờ Hẹn Khách Đến Nhà Hàng Dùng Bữa
    C->>R: Đọc mã Booking ID BK-8421 khi đến sảnh
    R->>DB: Đối soát thông tin, xếp bàn ngay không cần đợi (Giảm thời gian chờ)
    R->>DB: Áp dụng chiết khấu voucher & Cập nhật trạng thái "Đã thanh toán"
```

---

### 3.2. Sơ đồ Use Case Hệ Thống (Use Case Diagram)

```mermaid
flowchart LR
    subgraph Actors["Tác nhân (Actors)"]
        Guest["Khách Hàng (Customer)"]
        Marketer["Đội Marketing (Marketing Team)"]
        Manager["Quản Lý / Thu Ngân (Manager/Cashier)"]
    end

    subgraph System["Hệ Thống Quản Trị Marketing F&B"]
        UC1["UC-01: Xem & Lọc Đánh Giá Google Maps"]
        UC2["UC-02: Săn Mã Voucher Khuyến Mãi"]
        UC3["UC-03: Đặt Bàn Trực Tuyến & Lưu Mã"]
        UC4["UC-04: Đồng Ý / Tùy Chọn Cookies DSGVO"]
        UC5["UC-05: Đo Lường Phễu Chuyển Đổi UTM"]
        UC6["UC-06: Đối Chiếu Kênh Fanpage & Chiến Dịch Marketing"]
        UC7["UC-07: Xem & Quản Lý Danh Sách Đặt Bàn"]
        UC8["UC-08: Xuất Báo Cáo Doanh Thu & ROI"]
    end

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Guest --> UC4

    Marketer --> UC5
    Marketer --> UC6
    Marketer --> UC8

    Manager --> UC1
    Manager --> UC7
    Manager --> UC8
```

---

### 3.3. Sơ đồ Quan Hệ Thực Thể Dữ Liệu (ERD - Entity Relationship Diagram)

```mermaid
erDiagram
    RESTAURANTS ||--o{ GOOGLE_REVIEWS : receives
    RESTAURANTS ||--o{ SOCIAL_POSTS : publishes
    RESTAURANTS ||--o{ FESTIVAL_VOUCHERS : creates
    FESTIVAL_VOUCHERS ||--o{ CUSTOMER_BOOKINGS : applies_to

    RESTAURANTS {
        text restaurant_id PK "Mã định danh (HH-BISTRO-01)"
        text name "Tên thương hiệu (Hằng Huyền Bistro)"
        text address "Địa chỉ chi nhánh"
        real avg_rating "Điểm sao trung bình (4.25)"
        integer total_reviews "Tổng số review (128)"
    }

    GOOGLE_REVIEWS {
        text review_id PK "Mã review (REV-001)"
        text restaurant_id FK "Liên kết nhà hàng"
        text author_name "Tên khách (đã ẩn danh)"
        integer rating "Số sao (1 đến 5 sao)"
        text review_text "Nội dung nhận xét"
        text topic_food "Phân loại món ăn (pos/neg/neu)"
        text topic_service "Phân loại phục vụ (pos/neg/neu)"
        text topic_wait_time "Phân loại chờ đợi (pos/neg/neu)"
    }

    SOCIAL_POSTS {
        text post_id PK "Mã bài đăng (POST-01)"
        text creator_type "Đơn vị đăng (Quán tự đăng / Marketing)"
        text title "Tiêu đề bài viết"
        integer reach_count "Lượt tiếp cận"
        real engagement_rate "Tỷ lệ tương tác (%)"
        integer bookings_generated "Số bàn mang lại"
    }

    FESTIVAL_VOUCHERS {
        text voucher_code PK "Mã voucher (HH-XMAS25)"
        text title "Tên chương trình"
        text discount_type "Loại ưu đãi (percent/amount/combo)"
        real discount_value "Giá trị giảm"
        integer claimed_count "Số lượng đã nhận"
        integer total_limit "Giới hạn phát hành"
        text valid_until "Ngày hết hạn"
    }

    CUSTOMER_BOOKINGS {
        text booking_id PK "Mã đặt bàn (BK-8421)"
        text customer_name "Họ tên khách hàng"
        text phone_masked "Số điện thoại che giấu DSGVO"
        integer guests_count "Số lượng khách"
        text booking_datetime "Thời gian đặt bàn"
        text voucher_code FK "Mã voucher áp dụng"
        text utm_source "Nguồn chiến dịch (fb_marketing_ads)"
        text status "Trạng thái đơn đặt"
        real bill_amount_vnd "Tổng tiền hóa đơn"
    }
```

---

## 4. VIẾT TÀI LIỆU YÊU CẦU & TIÊU CHÍ NGHIỆM THU (USER STORIES & ACCEPTANCE CRITERIA)

Mỗi User Story đều được gán mã định danh, vai trò người dùng và tiêu chí nghiệm thu chi tiết viết theo cú pháp chuẩn công nghiệp **Given – When – Then** (Gherkin):

### User Story 1: Xem Phân Tích Đánh Giá Google Maps (US-01)
* **Câu chuyện:** *«Là một khách hàng tiềm năng, tôi muốn xem điểm số sao tổng quan và tỷ lệ khen/chê về Món ăn, Phục vụ, Thời gian chờ, để quyết định có nên đặt bàn tại nhà hàng hay không.»*
* **Tiêu chí nghiệm thu (Acceptance Criteria - AC-01):**
  * **Given:** Người dùng đang ở màn hình tab "Tổng Quan" hoặc "Google Maps".
  * **When:** Người dùng bấm vào nút lọc "1 Sao" hoặc "5 Sao".
  * **Then:** Hệ thống lập tức lọc danh sách đánh giá tương ứng, hiển thị chính xác thẻ nhận diện cảm xúc 3 chủ đề (Xanh lá = Khen, Đỏ = Chê, Xám = Trung lập) với độ trễ phản hồi < 0.3 giây.

### User Story 2: Săn Mã Voucher Kiểu Shopee & Tự Động Điền Form (US-02 & US-03)
* **Câu chuyện:** *«Là một thực khách đi theo nhóm, tôi muốn săn các mã giảm giá Giáng Sinh hoặc combo trưa Mittagstisch và tự động áp dụng vào form đặt bàn, để tiết kiệm chi phí mà không phải ghi nhớ mã.»*
* **Tiêu chí nghiệm thu (Acceptance Criteria - AC-02):**
  * **Given:** Người dùng đang ở tab "Trang Khuyến Mãi" và thấy thẻ voucher `HH-XMAS25` còn 8 suất.
  * **When:** Người dùng bấm nút "Lấy Mã & Đặt Bàn Ngay".
  * **Then:** Hệ thống hiển thị thông báo Toast thành công, số lượng mã giảm đi 1, màn hình tự động cuộn mượt xuống Form Đặt Bàn và ô `Mã Ưu Đãi` đã được điền sẵn chữ `HH-XMAS25`.

### User Story 3: Đặt Bàn & Ghi Dữ Liệu Trực Tiếp Vào Database SQL (US-04)
* **Câu chuyện:** *«Là một khách hàng, tôi muốn nhập thông tin đặt bàn trên web và nhận được mã xác nhận ngay, để đảm bảo khi đến nhà hàng có bàn sẵn không phải chờ đợi.»*
* **Tiêu chí nghiệm thu (Acceptance Criteria - AC-03):**
  * **Given:** Khách hàng điền đầy đủ Họ tên, Số điện thoại hợp lệ (10 chữ số), Số khách $\ge 1$, Ngày giờ hợp lệ.
  * **When:** Khách hàng nhấn nút "Xác Nhận Đặt Bàn Ngay".
  * **Then:** Hệ thống gửi API `POST /api/bookings`, thực thi lệnh `INSERT INTO customer_bookings`, sinh mã `BK-xxxx`, hiển thị thông báo thành công và cập nhật ngay vào bảng danh sách đặt bàn phía dưới.

### User Story 4: Tuân Thủ Luật Quyền Riêng Tư Dữ Liệu EU (DSGVO / GDPR) (US-05)
* **Câu chuyện:** *«Là một người dùng quan tâm đến bảo mật thông tin, tôi muốn số điện thoại của mình không bị hiển thị công khai trên giao diện quản trị, để tránh bị làm phiền.»*
* **Tiêu chí nghiệm thu (Acceptance Criteria - AC-04):**
  * **Given:** Khách hàng nhập số điện thoại `0988123456`.
  * **When:** Dữ liệu được hiển thị trên bảng đặt bàn công khai hoặc giao diện báo cáo.
  * **Then:** Hệ thống tự động che giấu 4 chữ số ở giữa, chỉ hiển thị dạng `098***3456`, đồng thời lưu trữ chính sách bảo mật minh bạch tại modal Datenschutzerklärung.

---

### 4.3. Bảng Quy Tắc Nghiệp Vụ Tách Riêng (Business Rules Table)
> *Viết riêng bảng này giúp lập trình viên (Dev) và người kiểm thử (Tester) dùng chung một nguồn tham chiếu duy nhất, tránh hiểu sai lệch.*

| Mã quy tắc | Tên quy tắc nghiệp vụ | Mô tả chi tiết quy tắc bắt buộc áp dụng | Phân hệ áp dụng |
| :---: | :--- | :--- | :--- |
| **BR-01** | **Giới hạn số người đặt bàn** | Mỗi đơn đặt bàn trực tuyến phải có số lượng khách từ **1 đến 20 người**. Nếu trên 20 người, hệ thống yêu cầu liên hệ hotline tiệc VIP. | Form Đặt Bàn |
| **BR-02** | **Thời gian đặt bàn tối thiểu** | Khách phải đặt bàn **trước giờ dùng bữa ít nhất 60 phút**. Không cho phép chọn thời gian trong quá khứ hoặc sau 21:30 đêm. | Form Đặt Bàn |
| **BR-03** | **Hiệu lực mã Voucher (Pre-expiry Check)** | Mỗi mã voucher có trường `valid_until` và `total_limit`. Nếu `claimed_count >= total_limit`, nút nhận mã tự đổi sang màu xám chữ *"Hết Lượt"* và không cho click. | Kho Voucher |
| **BR-04** | **Quy tắc suất trưa Mittagstisch** | Ưu đãi `HH-LUNCH30` chỉ có hiệu lực cho các booking vào khung giờ trưa từ **11:00 đến 14:00 từ Thứ 2 đến Thứ 6**. | Module Khuyến Mãi |
| **BR-05** | **Bảo mật số điện thoại (DSGVO Masking)** | Mọi số điện thoại lưu trữ khi xuất ra giao diện Frontend bắt buộc phải che 3 đến 4 chữ số: `SUBSTRING(phone, 1, 3) + '***' + SUBSTRING(phone, 8, 4)`. | Backend API & DB |
| **BR-06** | **Gán nguồn UTM mặc định (Attribution Fallback)** | Nếu khách vào website trực tiếp không có tham số trên đường dẫn URL, trường `utm_source` tự động gán giá trị mặc định là `'direct'`. | UTM Tracker |
| **BR-07** | **Tính toán tỷ suất lợi nhuận (ROAS Formula)** | Công thức tính: $\text{ROAS} = \frac{\text{Doanh thu từ Marketing}}{\text{Chi phí chạy Ads Facebook}} = \frac{187.200.000}{12.000.000} = 15.6\text{ lần}$. | Dashboard ROI |

---

## 5. LÀM VIỆC VỚI DỮ LIỆU & BỘ TRUY VẤN SQL CHO BA (DATA & SQL QUERIES)

Một kỹ năng bắt buộc của BA giỏi là **tự viết câu truy vấn SQL để kiểm tra dữ liệu thật** mà không cần phụ thuộc vào lập trình viên. Dưới đây là các câu truy vấn thực tế trên cơ sở dữ liệu `restaurant.sqlite`:

### Query 1: Phân tích tỷ lệ phân bổ sao trên Google Maps
```sql
-- Dành cho BA: Thống kê số lượng và tỷ lệ % từng mức sao để đưa vào báo cáo Audit
SELECT 
    rating AS So_Sao,
    COUNT(*) AS So_Luong_Review,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM google_reviews), 2) AS Ti_Le_Phan_Tram
FROM google_reviews
GROUP BY rating
ORDER BY rating DESC;
```

### Query 2: Đối chiếu doanh thu và số khách theo từng nguồn chiến dịch (UTM Attribution)
```sql
-- Dành cho BA: Đo lường chính xác kênh Facebook Ads vs Bài đăng tự do mang về bao nhiêu tiền
SELECT 
    utm_source AS Kenh_Marketing,
    COUNT(booking_id) AS Tong_So_Don_Dat,
    SUM(guests_count) AS Tong_So_Khach_An,
    SUM(bill_amount_vnd) AS Tong_Doanh_Thu_VND,
    ROUND(AVG(bill_amount_vnd), 0) AS Gia_Tri_Don_Trung_Binh
FROM customer_bookings
GROUP BY utm_source
ORDER BY Tong_Doanh_Thu_VND DESC;
```

### Query 3: Báo cáo hiệu quả sử dụng Voucher Lễ Hội
```sql
-- Dành cho BA: Kiểm tra mã voucher nào có tỷ lệ chuyển đổi cao nhất để đề xuất ngân sách tiếp theo
SELECT 
    v.voucher_code AS Ma_Voucher,
    v.title AS Ten_Chuong_Trinh,
    v.claimed_count AS So_Ma_Phat_Ra,
    COUNT(b.booking_id) AS So_Ma_Thuc_Te_Da_Dung,
    ROUND(COUNT(b.booking_id) * 100.0 / v.claimed_count, 1) AS Ti_Le_Su_Dung_Percent
FROM festival_vouchers v
LEFT JOIN customer_bookings b ON v.voucher_code = b.voucher_code
GROUP BY v.voucher_code, v.title, v.claimed_count;
```

---

## 6. QUẢN LÝ DỰ ÁN, PHỐI HỢP DEV & TESTER (AGILE / SCRUM & UAT)

### 6.1. Phân bổ Kế Hoạch 6 Tuần Theo Mô Hình Scrum (Sprint Backlog)

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              KẾ HOẠCH DỰ ÁN TRONG 6 TUẦN                               │
├────────────────────┬───────────────────────────────────────────────────────────────────┤
│ SPRINT 1 (Tuần 1-2)│ KHẢO SÁT, THU THẬP DỮ LIỆU & VIẾT TÀI LIỆU SRS                    │
│                    │ • Phỏng vấn quản lý nhà hàng (5 Whys), lập biên bản yêu cầu.      │
│                    │ • Thu thập & làm sạch 128 review Google Maps, 40 bài post FB.     │
│                    │ • Vẽ sơ đồ As-Is / To-Be, Swimlane Flowchart, ERD CSDL.           │
├────────────────────┼───────────────────────────────────────────────────────────────────┤
│ SPRINT 2 (Tuần 3-4)│ PHÁT TRIỂN GIAO DIỆN FRONTEND & BACKEND KẾT NỐI DATABASE          │
│                    │ • Xây dựng giao diện 6 tab Single Page App theo Wireframe.        │
│                    │ • Code server Backend Node.js với các REST API GET/POST.          │
│                    │ • Thiết lập database SQLite `restaurant.sqlite` tạo bảng & nạp mẫu.│
├────────────────────┼───────────────────────────────────────────────────────────────────┤
│ SPRINT 3 (Tuần 5-6)│ KIỂM THỬ NGHIỆM THU (UAT), ĐO LƯỜNG ROI & BẢO VỆ ĐỒ ÁN            │
│                    │ • Thực hiện kiểm thử UAT 8 kịch bản (Edge cases, form submit).   │
│                    │ • Hoàn thiện báo cáo khoa học & Kịch bản thuyết trình 15 phút.    │
│                    │ • Đóng gói mã nguồn lên GitHub & Rehearsal bảo vệ trước hội đồng. │
└────────────────────┴───────────────────────────────────────────────────────────────────┘
```

---

### 6.2. Kế Hoạch & Bảng Kiểm Thử Nghiệm Thu Người Dùng (UAT Test Cases)

| Test Case ID | Tên kịch bản kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected Result) | Trạng thái |
| :---: | :--- | :--- | :--- | :---: |
| **UAT-01** | Kiểm tra lọc điểm sao Google Maps | Bấm nút lọc "1 Sao" | Chỉ hiện các đánh giá 1★ phản ánh về thời gian chờ; không tải lại trang web. | **PASS** ✅ |
| **UAT-02** | Nhận Voucher và tự động điền form | Bấm "Lấy Mã" voucher `HH-XMAS25` | Toast báo thành công; ô mã giảm giá trong form tự hiện `HH-XMAS25`. | **PASS** ✅ |
| **UAT-03** | Đặt bàn thành công và ghi vào SQLite | Họ tên: `Lê Hoàng Yến`, SĐT: `0912345678`, Khách: `2` | Sinh mã `BK-xxxx`, terminal VS Code báo `[SQL INSERT]`, bảng hiển thị SĐT `091***5678`. | **PASS** ✅ |
| **UAT-04** | Kiểm tra chặn đặt bàn không hợp lệ | Bỏ trống Số điện thoại hoặc nhập chữ `abc` | Form báo lỗi viền đỏ, chặn không cho gửi API lên máy chủ. | **PASS** ✅ |
| **UAT-05** | Kiểm tra đồng hồ đếm ngược Voucher | Tải trang tab Khuyến Mãi | Đồng hồ đếm ngược ngày/giờ/phút/giây nhảy thời gian thực chuẩn xác. | **PASS** ✅ |
| **UAT-06** | Kiểm tra lưu trữ trạng thái Cookie DSGVO | Bấm "Đồng ý tất cả" trên Cookie Banner | Banner ẩn đi, tải lại trang (F5) không bị hiện lại gây phiền toái. | **PASS** ✅ |

---

### 6.3. Bảng Quản Lý Thay Đổi Yêu Cầu (Change Request Log)
> *BA chuyên nghiệp không bao giờ sửa code âm thầm mà luôn ghi chép rõ lý do và phạm vi ảnh hưởng.*

| Mã CR | Ngày yêu cầu | Người yêu cầu | Nội dung thay đổi yêu cầu | Lý do & Ảnh hưởng dự án | Quyết định của BA |
| :---: | :---: | :---: | :--- | :--- | :---: |
| **CR-01** | 17/11/2026 | Giảng viên / Đội ngũ | Xóa sạch toàn bộ ký hiệu mã đề tài `DT07` trên giao diện, đổi tên sang **Nhà Hàng Hằng Huyền Bistro**. | Giúp dự án đạt tính thương mại chuyên nghiệp như phần mềm doanh nghiệp thật. | **ĐÃ DUYỆT & HOÀN TẤT** ✅ |
| **CR-02** | 17/11/2026 | Nhóm BA | Thiết kế lại thanh Header từ 3 tầng rời rạc thành 1 hàng chuẩn SaaS (Logo trái, 6 tab ở giữa, CTA phải). | Khắc phục lỗi bố cục bị trống mảng trắng lớn trên màn hình máy tính. | **ĐÃ DUYỆT & HOÀN TẤT** ✅ |
| **CR-03** | 18/11/2026 | Giảng viên | Yêu cầu hệ thống phải chạy dạng Full-Stack có Server và CSDL SQLite sống thay vì template tĩnh. | Bổ sung file `server.js`, file `.sqlite` và cấu hình chạy phím `F5` trong VS Code. | **ĐÃ DUYỆT & HOÀN TẤT** ✅ |
| **CR-04** | 24/11/2026 | Chủ Quán & Đội Vận Hành | Bổ sung Giao diện Quản trị viên (Admin Voucher Panel & Modal) để trực tiếp Thêm mới, Chỉnh sửa, Bật/Tắt và Xóa mã khuyến mãi trên web kết nối CSDL SQLite không cần gõ lệnh SQL. | Giúp chủ quán và chuyên viên Marketing chủ động điều phối chiến dịch lễ hội, bật/tắt mã tức thì theo ngân sách thực tế. | **ĐÃ DUYỆT & HOÀN TẤT** ✅ |

---

## 7. BẢNG THUẬT NGỮ CHUYÊN NGÀNH CHUẨN ĐỨC / EU (GLOSSARY)

| STT | Thuật ngữ | Tên gốc & Nguồn gốc | Ý nghĩa nghiệp vụ trong đề tài F&B Marketing |
| :---: | :--- | :--- | :--- |
| **1** | **DSGVO / GDPR** | Datenschutz-Grundverordnung (EU) | Quy định bảo vệ dữ liệu cá nhân ngặt nghèo của châu Âu: Che giấu số điện thoại khách hàng, xin ý kiến lưu Cookie, quyền yêu cầu xóa dữ liệu. |
| **2** | **Impressum** | § 5 Telemediengesetz (TMG - Đức) | Trang thông tin pháp lý bắt buộc: Công khai tên doanh nghiệp sở hữu, người đại diện pháp luật, địa chỉ trụ sở và kênh khiếu nại. |
| **3** | **Datenschutzerklärung** | Privacy Policy (Đức/EU) | Tuyên bố chính sách bảo mật: Nêu rõ mục đích thu thập số điện thoại chỉ để phục vụ việc giữ bàn ăn, không chia sẻ cho bên thứ ba. |
| **4** | **Google Business Profile** | Google Doanh Nghiệp | Hồ sơ doanh nghiệp trên Google Maps hiển thị giờ phục vụ, hình ảnh thực tế và điểm trung bình 4.25★ từ 128 đánh giá khách hàng. |
| **5** | **UTM Parameters** | Urchin Tracking Module | Bộ 3 tham số gắn đuôi link web (`utm_source`, `utm_medium`, `utm_campaign`) để bóc tách chính xác đơn hàng đến từ bài quảng cáo nào. |
| **6** | **Mittagstisch** | Thực đơn ăn trưa (Văn hóa ẩm thực Đức) | Combo suất ăn trưa giá cố định dành riêng cho nhân viên văn phòng xung quanh bán kính 2km nhằm kích cầu giờ vắng (11:00 - 14:00). |
| **7** | **MVP** | Minimum Viable Product | Phiên bản sản phẩm tối thiểu nhưng đầy đủ tính năng hoàn chỉnh từ Frontend đến CSDL SQL. |
| **8** | **SRS** | Software Requirements Specification | Tài liệu đặc tả kỹ thuật phần mềm này. |
| **9** | **User Story** | Yêu cầu người dùng Agile | Mô tả yêu cầu nghiệp vụ ngắn gọn từ góc nhìn người dùng thực tế. |
| **10** | **Mock Data** | Dữ liệu giả lập thực tế | Bộ dữ liệu giả lập chuẩn xác định dạng F&B phục vụ việc demo và kiểm thử nghiệm thu. |

---

## 8. KỸ NĂNG MỀM: KỊCH BẢN THUYẾT TRÌNH BẢO VỆ 15 PHÚT & NHẬT KÝ DỰ ÁN

### 8.1. Kịch Bản Thuyết Trình Báo Cáo 15 Phút Trước Hội Đồng Giảng Viên

* **Phút 00 – 03: Đặt vấn đề & Nỗi đau kinh doanh (The Problem Hook)**  
  *"Thưa thầy cô, bài toán lớn nhất của các chủ nhà hàng F&B hiện nay là: Quán tự đăng 10 bài/tuần rất mệt mỏi nhưng không ai xem, trong khi đội Marketing đăng 2 bài/tuần chạy quảng cáo thì chủ quán lại xót tiền vì không biết có mang lại khách thật hay không. Nhóm BA chúng em đã khảo sát thực tế tại Nhà Hàng Hằng Huyền Bistro & Grill để xây dựng giải pháp số hóa giải quyết triệt để vấn đề này."*
* **Phút 03 – 06: Trình bày Phát hiện từ Phân tích Nghiệp vụ (Key BA Findings)**  
  *"Qua khảo sát 128 đánh giá Google Maps, chúng em phát hiện món ăn đạt điểm rất cao (68.8% khen), nhưng nhà hàng bị mất khách vì điểm nghẽn thời gian chờ (40.6% chê). Từ phân tích As-Is/To-Be, nhóm đề xuất giải pháp điều hướng khách đặt bàn online qua Kho Voucher Lễ Hội kiểu Shopee."*
* **Phút 06 – 11: Live Demo Trực Tiếp Trên VS Code & Trình Duyệt**  
  - Mở VS Code bấm phím `F5` khởi động Server Node.js và CSDL SQLite.
  - Mở trình duyệt `http://localhost:3000`, show giao diện thương hiệu Hằng Huyền Bistro.
  - Thực hiện kịch bản: Bấm lấy Voucher Giáng Sinh $\rightarrow$ Form tự điền $\rightarrow$ Nhập khách mới `Nguyễn Văn A` $\rightarrow$ Bấm Xác Nhận.
  - Mở Terminal VS Code chỉ cho thầy cô thấy log: `[SQL INSERT] Đã thêm đơn đặt bàn mới... vào database!`.
* **Phút 11 – 13: Báo Cáo Đo Lường Hiệu Quả Doanh Thu & ROI**  
  - Chiếu tab "Đo Lường ROI": Chứng minh kênh Marketing mang lại 78 bàn/tuần, doanh thu 187.2 triệu VNĐ, tỉ suất lợi nhuận quảng cáo ROAS đạt 15.6 lần.
* **Phút 13 – 15: Kết luận, Tuân thủ Pháp lý EU (DSGVO) & Trả lời câu hỏi phản biện.**

---

### 8.2. Nhật Ký Tiến Độ Dự Án (Project Logbook)

| Buổi làm việc | Nội dung công việc thực hiện | Kết quả bàn giao (Deliverable) | Ký nhận BA |
| :---: | :--- | :--- | :---: |
| **Buổi 1** | Phỏng vấn đại diện nhà hàng, thu thập dữ liệu Google Maps & bài đăng Facebook. | Biên bản phỏng vấn 5 Whys, file thô 128 review. | Đã xong ✅ |
| **Buổi 2** | Phân loại cảm xúc Sentiment Analysis, vẽ sơ đồ As-Is / To-Be và Swimlane BPMN. | Biểu đồ phễu AIDA, Sơ đồ quy trình nghiệp vụ. | Đã xong ✅ |
| **Buổi 3** | Viết User Stories kèm tiêu chí Given-When-Then, xây dựng bảng Business Rules. | Bản thảo tài liệu SRS mục 3 và 4. | Đã xong ✅ |
| **Buổi 4** | Thiết kế ERD Database 5 bảng quan hệ và viết script `database_schema_and_data.sql`. | File CSDL `restaurant.sqlite` chuẩn quan hệ. | Đã xong ✅ |
| **Buổi 5** | Phối hợp lập trình viên xây dựng giao diện Dashboard, tích hợp REST API Node.js. | Giao diện 6 tab hoàn chỉnh chạy trên cổng 3000. | Đã xong ✅ |
| **Buổi 6** | Thực hiện kiểm thử UAT 6 kịch bản, viết báo cáo tổng kết và tập dượt thuyết trình. | File báo cáo hoàn chỉnh & Bản nén `.zip` nộp bài. | Đã xong ✅ |

---
*Tài liệu được bảo lưu và phát hành chính thức cho Đề tài Quản Trị & Đo Lường Marketing F&B - Nhà Hàng Hằng Huyền Bistro & Grill.*
