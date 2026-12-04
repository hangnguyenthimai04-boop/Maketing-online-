/**
 * Shared Dataset, Global State & Backend API Helpers
 * Nhà Hàng Hằng Huyền Bistro & Grill - F&B Marketing System
 */

const APP_DATA = {
  restaurant: {
    name: "Nhà Hàng Hằng Huyền Bistro & Grill",
    original_reference: "Nguyên mẫu chuỗi ẩm thực lẩu nướng cao cấp (Pizza 4P's & Haidilao / Gogi House)",
    branch: "Chi nhánh Bến Thành, Quận 1, TP.HCM",
    rating: 4.25,
    total_reviews: 128,
    distribution: { 5: 68, 4: 36, 3: 11, 2: 8, 1: 5 },
    topics: {
      food: { pos: 88, neu: 22, neg: 18 },
      service: { pos: 82, neu: 19, neg: 27 },
      wait_time: { pos: 41, neu: 35, neg: 52 }
    }
  },

  reviews: [
    {
      id: "REV-001",
      author: "Trần Minh Anh (Local Guide Cấp 6)",
      date: "05/11/2026",
      rating: 5,
      review_text: "Thịt bò nướng sốt tiêu đen rất mềm và thơm. Nước lẩu nấm thanh ngọt tự nhiên không bị gắt bột ngọt. Nhân viên tên Nam hỗ trợ nướng tại bàn rất chu đáo, đổi vỉ nướng liên tục. Điểm trừ nhẹ là cuối tuần phải đợi bàn khoảng 15 phút dù có đặt trước.",
      topics: {
        food: { state: "pos", text: "Bò mềm thơm, lẩu nấm thanh ngọt" },
        service: { state: "pos", text: "Chu đáo, đổi vỉ liên tục" },
        wait_time: { state: "neg", text: "Đợi bàn 15 phút cuối tuần" }
      }
    },
    {
      id: "REV-002",
      author: "Nguyễn Hoàng Long",
      date: "04/11/2026",
      rating: 2,
      review_text: "Món ăn nêm nếm vừa miệng nhưng dịch vụ hôm nay quá tệ. Khách đông gọi nhân viên 3 lần xin thêm rau và chén nước chấm mà 20 phút không thấy mang ra. Lúc thanh toán máy POS bị lỗi chờ thêm 10 phút.",
      topics: {
        food: { state: "pos", text: "Nêm nếm vừa miệng" },
        service: { state: "neg", text: "Gọi 3 lần không mang, phục vụ chậm" },
        wait_time: { state: "neg", text: "Chờ 20 phút đồ ăn, chờ 10 phút bill" }
      }
    },
    {
      id: "REV-003",
      author: "Jessica Pham (Traveler)",
      date: "02/11/2026",
      rating: 5,
      review_text: "Great dining atmosphere in Saigon downtown! The salmon carpaccio and grilled wagyu beef melted in my mouth. Staff speak decent English and greeted us with warm smiles. Highly recommended for couples.",
      topics: {
        food: { state: "pos", text: "Wagyu bò tan trong miệng, cá hồi tươi" },
        service: { state: "pos", text: "Thân thiện, nói tiếng Anh tốt" },
        wait_time: { state: "neu", text: "Không đề cập" }
      }
    },
    {
      id: "REV-004",
      author: "Đặng Thị Mai Linh",
      date: "30/10/2026",
      rating: 4,
      review_text: "Không gian quán decor ấm cúng, thích hợp đi gia đình. Các món khai vị lên rất nhanh chỉ 5 phút là có. Món nướng ngon, nước chấm chanh ớt đặc trưng. Giá hơi cao so với mặt bằng chung nhưng chất lượng tương xứng.",
      topics: {
        food: { state: "pos", text: "Món nướng ngon, sốt đặc trưng" },
        service: { state: "pos", text: "Nhiệt tình, chu đáo" },
        wait_time: { state: "pos", text: "Khai vị lên nhanh chỉ 5 phút" }
      }
    },
    {
      id: "REV-005",
      author: "Phạm Quốc Hưng",
      date: "27/10/2026",
      rating: 1,
      review_text: "Thất vọng toàn tập. Đặt bàn tiệc sinh nhật lúc 19h, đến nơi nhân viên bảo khách cũ chưa đứng dậy nên bắt đứng đợi ở sảnh 40 phút. Đến khi vào bàn thì đồ ăn lên chậm rì rì, thịt dẻ sườn còn hơi dai và ướp quá mặn.",
      topics: {
        food: { state: "neg", text: "Thịt dai, ướp quá mặn" },
        service: { state: "neg", text: "Không linh hoạt xếp chỗ" },
        wait_time: { state: "neg", text: "Đợi ở sảnh 40 phút, đồ ăn lên chậm" }
      }
    },
    {
      id: "REV-006",
      author: "Bùi Văn Thành",
      date: "25/10/2026",
      rating: 4,
      review_text: "Đồ ăn chất lượng, hải sản tôm hàu tươi roi rói. Nước lẩu Tomyum chua cay chuẩn vị. Bạn nữ phục vụ bàn số 12 rất dễ thương, liên tục hỏi thăm xem khẩu vị có vừa không.",
      topics: {
        food: { state: "pos", text: "Tôm hàu tươi, lẩu chuẩn vị" },
        service: { state: "pos", text: "Dễ thương, quan tâm khách" },
        wait_time: { state: "neu", text: "Bình thường" }
      }
    },
    {
      id: "REV-007",
      author: "Lê Thu Hà",
      date: "22/10/2026",
      rating: 3,
      review_text: "Đồ ăn tạm ổn, không có gì quá nổi bật so với giá tiền. Đi vào trưa thứ Tư vắng khách nên lên món cực nhanh. Tuy nhiên các bạn nhân viên tụ tập một góc nói chuyện riêng hơi ồn ào.",
      topics: {
        food: { state: "neu", text: "Tạm ổn, tương đương giá" },
        service: { state: "neg", text: "Nói chuyện riêng ồn ào" },
        wait_time: { state: "pos", text: "Trưa vắng nên lên món cực nhanh" }
      }
    },
    {
      id: "REV-008",
      author: "Vũ Đình Trọng",
      date: "18/10/2026",
      rating: 5,
      review_text: "Được bạn tặng voucher giảm 20% trên Facebook nên ghé ăn thử. Bất ngờ vì dịch vụ chuyên nghiệp như khách sạn 5 sao. Bò nướng tảng mềm ngọt, kem tráng miệng tặng kèm rất ngon.",
      topics: {
        food: { state: "pos", text: "Bò nướng mềm ngọt, kem tặng ngon" },
        service: { state: "pos", text: "Chuyên nghiệp như 5 sao" },
        wait_time: { state: "pos", text: "Đến đúng giờ có bàn ngay" }
      }
    },
    {
      id: "REV-009",
      author: "Ngô Kim Ngân",
      date: "15/10/2026",
      rating: 3,
      review_text: "Món ăn ngon nhưng vấn đề chờ đợi cần cải thiện nghiêm túc. Đặt bàn lúc 12h trưa mà 12h35 mới có bàn. Quán nên có quy trình kiểm soát thời gian ăn của khách hoặc báo trước cho khách đến sau.",
      topics: {
        food: { state: "pos", text: "Món ăn ngon miệng" },
        service: { state: "neu", text: "Cần chủ động báo trước" },
        wait_time: { state: "neg", text: "Trễ hẹn 35 phút giờ trưa" }
      }
    },
    {
      id: "REV-010",
      author: "Hoàng Khắc Tuấn",
      date: "10/10/2026",
      rating: 5,
      review_text: "Quán tủ của công ty mình mỗi khi liên hoan. Đặt trước phòng VIP thì phục vụ siêu nhanh, món ra liên tục nóng hổi. Rất ưng set lẩu riêu cua bắp bò.",
      topics: {
        food: { state: "pos", text: "Lẩu riêu cua bắp bò xuất sắc" },
        service: { state: "pos", text: "Phục vụ siêu nhanh phòng VIP" },
        wait_time: { state: "pos", text: "Món ra liên tục nóng hổi" }
      }
    },
    {
      id: "REV-011",
      author: "Lý Gia Hân",
      date: "05/10/2026",
      rating: 2,
      review_text: "Món nướng bị khét mặt ngoài mà bên trong chưa chín kỹ. Báo quản lý thì bạn có xin lỗi và đổi dĩa khác, thái độ cầu thị nhưng trải nghiệm ẩm thực hôm nay không hài lòng.",
      topics: {
        food: { state: "neg", text: "Bị cháy ngoài, sống trong" },
        service: { state: "pos", text: "Quản lý cầu thị, đổi dĩa mới" },
        wait_time: { state: "neu", text: "Mất thêm thời gian đổi món" }
      }
    },
    {
      id: "REV-012",
      author: "Đỗ Minh Quang",
      date: "28/09/2026",
      rating: 5,
      review_text: "Một trong những nhà hàng có quy trình phục vụ chuẩn mực nhất. Từ bạn bảo vệ dắt xe đến bạn phục vụ đều tươi cười cúi chào. Món lẩu hải sản cực nhiều tôm mực tươi.",
      topics: {
        food: { state: "pos", text: "Lẩu hải sản nhiều tôm mực tươi" },
        service: { state: "pos", text: "Bảo vệ & phục vụ cúi chào tươi cười" },
        wait_time: { state: "pos", text: "Phục vụ liền mạch" }
      }
    }
  ],

  weeklySocialComparison: [
    { week: "Tuần 1", restReach: 3150, mktReach: 41200, restBookings: 1, mktBookings: 64 },
    { week: "Tuần 2", restReach: 3320, mktReach: 46500, restBookings: 0, mktBookings: 78 },
    { week: "Tuần 3", restReach: 2980, mktReach: 52100, restBookings: 2, mktBookings: 92 },
    { week: "Tuần 4", restReach: 3350, mktReach: 48200, restBookings: 1, mktBookings: 78 }
  ],

  samplePosts: [
    {
      id: "FB-MKT-01",
      creator: "Đội Marketing Chiến Dịch",
      creatorType: "marketing",
      date: "03/11/2026",
      postType: "Video Reel 45s (Food Storytelling)",
      title: "Set Lẩu Nấm & Bò Wagyu Tuyết Hoa - Ấm Lòng Ngày Se Lạnh",
      content: "✨ Khi cơn gió đầu mùa ùa về, không gì tuyệt vời hơn tiếng nước lẩu nấm sôi sùng sục và từng lát bò Wagyu mềm ngọt tan trong miệng...\n🎁 TẶNG NGAY VOUCHER GIẢM 25% + RƯỢU VANG ĐỎ khi đặt bàn trước qua link hôm nay!",
      utmSource: "fb_marketing_ads",
      utmCampaign: "winter_launch_reel",
      linkedVoucher: "GIANGSINH25",
      ctaLabel: "Nhận mã GIANGSINH25 & Đặt bàn (UTM: fb_marketing_ads)",
      reach: "24.800",
      likes: "1.650",
      comments: "230",
      shares: "95",
      bookings: "46",
      grade: "A+",
      evaluation: "Nội dung chuẩn AIDA: Hook bằng hình ảnh điện ảnh khơi gợi thèm ăn, giải pháp lẩu ấm cúng, CTA nhận voucher gắn link UTM chuyển đổi trực tiếp."
    },
    {
      id: "FB-OPS-01",
      creator: "Bộ Phận Vận Hành Quán",
      creatorType: "ops",
      date: "03/11/2026",
      postType: "Ảnh chụp điện thoại ngẫu hứng",
      title: "Hôm nay rau củ về tươi ngon lắm mọi người ơi ghé ăn nhé",
      content: "Rau cải nấm kim châm nhập sáng nay tươi rói, bà con cô bác ghé Hằng Huyền ăn lẩu ủng hộ tụi em nha! #food #restaurant #saigon",
      utmSource: "fb_restaurant_organic",
      utmCampaign: "ops_daily_post",
      linkedVoucher: "",
      ctaLabel: "Mô phỏng khách tự tìm vào web (UTM: fb_restaurant_organic)",
      reach: "340",
      likes: "18",
      comments: "2",
      shares: "0",
      bookings: "0",
      grade: "D",
      evaluation: "Chất lượng sơ sài: Ảnh chụp góc tối, không rõ nhận diện quán, không có khuyến mãi kích thích, không gắn link đặt bàn nên không đo lường được ai tới."
    },
    {
      id: "FB-MKT-02",
      creator: "Đội Marketing Chiến Dịch",
      creatorType: "marketing",
      date: "07/11/2026",
      postType: "Minigame Tương Tác & Tặng Voucher",
      title: "🎯 MINI GAME: Ghép mảnh lẩu ngon - Nhận ngay Voucher 300K",
      content: "Bạn thuộc team 'Lẩu chua cay' hay 'Nướng sốt tiêu'?\n1️⃣ Thả cảm xúc & Tag 2 người bạn muốn rủ đi ăn cùng\n2️⃣ Truy cập link nhận mã giảm giá 300.000đ độc quyền cho bàn tiệc",
      utmSource: "fb_marketing_ads",
      utmCampaign: "minigame_w2",
      linkedVoucher: "COUNTDOWN2027",
      ctaLabel: "Nhận mã COUNTDOWN2027 (UTM: fb_marketing_ads)",
      reach: "28.600",
      likes: "2.100",
      comments: "480",
      shares: "190",
      bookings: "52",
      grade: "A",
      evaluation: "Viral & Lan tỏa cao: Tận dụng cơ chế Tag bạn bè giúp giảm 45% chi phí trên mỗi lượt tương tác, thu hút 52 bàn đặt cho nhóm từ 4 người."
    },
    {
      id: "FB-OPS-02",
      creator: "Bộ Phận Vận Hành Quán",
      creatorType: "ops",
      date: "07/11/2026",
      postType: "Thông báo tuyển dụng nội bộ",
      title: "Quán cần tuyển 3 bạn phục vụ ca tối gấp",
      content: "Quán cần tuyển gấp 3 bạn phục vụ ca từ 17h-23h, lương thưởng thoả thuận. Bạn nào cần việc inbox quán nha.",
      utmSource: "fb_restaurant_organic",
      utmCampaign: "ops_recruitment",
      linkedVoucher: "",
      ctaLabel: "",
      reach: "210",
      likes: "8",
      comments: "1",
      shares: "1",
      bookings: "0",
      grade: "C-",
      evaluation: "Làm loãng Fanpage khách hàng: Đăng tuyển dụng trực tiếp lên kênh truyền thông bán hàng làm giảm sự chú ý của thực khách vào món ăn."
    }
  ],

  contentCalendar: [
    {
      weekNum: 1,
      phase: "AWARENESS (Nhận Thức)",
      theme: "Ra mắt Thực đơn Mùa Đông & Set Lẩu Thảo Mộc",
      color: "emerald",
      posts: [
        {
          day: "Thứ 2",
          channel: "Facebook Reel",
          title: "Video Teaser: Nước dùng lẩu hầm thảo mộc 12 tiếng",
          by: "Marketing (Ads 1.5M)",
          kpi: "25k views, 180 clicks",
          targetPage: "marketing-campaigns",
          targetLabel: "Xem bài chiến dịch"
        },
        {
          day: "Thứ 4",
          channel: "Google Maps",
          title: "Cập nhật hình ảnh món mới chuẩn HD & giờ mở cửa",
          by: "Marketing",
          kpi: "5.000 lượt xem bản đồ",
          targetPage: "google-maps",
          targetLabel: "Mở Audit Google Maps"
        },
        {
          day: "Thứ 6",
          channel: "FB Carousel",
          title: "Top 4 món nướng phải thử khi đến Hằng Huyền",
          by: "Marketing (Ads 1.5M)",
          kpi: "18k reach, 45 booking",
          targetPage: "promo-landing",
          targetParams: { utm_source: "fb_marketing_ads", utm_campaign: "w1_carousel", voucher: "SALE1111" },
          targetLabel: "Mở Landing Page (SALE1111)"
        }
      ]
    },
    {
      weekNum: 2,
      phase: "INTEREST (Thích Thú)",
      theme: "Tương tác cộng đồng & Bằng chứng nguyên liệu sạch",
      color: "blue",
      posts: [
        {
          day: "Thứ 3",
          channel: "FB Fanpage",
          title: "Minigame: Đoán tên sốt ướp - Nhận voucher 300K",
          by: "Marketing",
          kpi: "450 comments, 200 voucher",
          targetPage: "promo-landing",
          targetParams: { utm_source: "fb_marketing_organic", utm_campaign: "w2_minigame", voucher: "COUNTDOWN2027" },
          targetLabel: "Nhận Voucher 300K"
        },
        {
          day: "Thứ 5",
          channel: "TikTok / Reels",
          title: "KOC Food Reviewer trải nghiệm bàn nướng tại quán",
          by: "Marketing KOC",
          kpi: "60k views, 55 booking",
          targetPage: "marketing-campaigns",
          targetLabel: "Xem hiệu quả chiến dịch"
        },
        {
          day: "Chủ nhật",
          channel: "Google Reviews",
          title: "Quy trình chăm sóc phản hồi 100% đánh giá khách",
          by: "Vận hành & Marketing",
          kpi: "Giải quyết 100% review 1-2★",
          targetPage: "google-maps",
          targetParams: { star: "1" },
          targetLabel: "Lọc Review 1★ để xử lý"
        }
      ]
    },
    {
      weekNum: 3,
      phase: "DESIRE (Khao Khát)",
      theme: "Tiệc cuối năm & Đặt bàn Early Bird giảm 20-25%",
      color: "amber",
      posts: [
        {
          day: "Thứ 2",
          channel: "FB Post",
          title: "Album ảnh: Khách hàng check-in tiệc sum vầy",
          by: "Marketing",
          kpi: "15k reach, 300 shares",
          targetPage: "facebook-page",
          targetLabel: "Xem kênh Fanpage"
        },
        {
          day: "Thứ 4",
          channel: "FB & Instagram Ads",
          title: "Ưu đãi Đặt Tiệc Công Ty: Lì xì 500K / Giảm 25%",
          by: "Marketing (Ads 2.5M)",
          kpi: "80 booking bàn lớn",
          targetPage: "promo-landing",
          targetParams: { utm_source: "fb_marketing_ads", utm_campaign: "w3_earlybird", voucher: "TETDOANVIEN" },
          targetLabel: "Đặt tiệc ngay (TETDOANVIEN)"
        },
        {
          day: "Thứ 7",
          channel: "Tại Nhà Hàng",
          title: "Tặng tráng miệng cho khách check-in và gắn thẻ",
          by: "Vận hành tại quán",
          kpi: "120 lượt check-in tự nhiên",
          targetPage: "promo-landing",
          targetParams: { utm_source: "fb_restaurant_organic", utm_campaign: "w3_checkin", voucher: "FREEDESSERT" },
          targetLabel: "Xem mã FREEDESSERT"
        }
      ]
    },
    {
      weekNum: 4,
      phase: "ACTION (Hành Động)",
      theme: "Flash Sale giờ vàng & Giữ chỗ cao điểm",
      color: "purple",
      posts: [
        {
          day: "Thứ 3",
          channel: "Landing Page",
          title: "Flash Voucher Giáng Sinh: Còn lại 14 suất ưu đãi",
          by: "Marketing (Ads 2M)",
          kpi: "Hết suất voucher trong 24h",
          targetPage: "promo-landing",
          targetParams: { utm_source: "fb_marketing_ads", utm_campaign: "w4_flash_xmas", voucher: "GIANGSINH25" },
          targetLabel: "Săn Flash Sale (GIANGSINH25)"
        },
        {
          day: "Thứ 5",
          channel: "SMS / Zalo",
          title: "Nhắc hẹn khách đã đặt bàn & hướng dẫn đỗ xe",
          by: "Hệ thống Booking",
          kpi: "Tỉ lệ đến quán đạt 92%",
          targetPage: "roi-dashboard",
          targetLabel: "Kiểm tra danh sách đặt bàn"
        },
        {
          day: "Chủ nhật",
          channel: "Google QR Code",
          title: "Mời khách quét mã QR tại bàn chấm điểm Google",
          by: "Phục vụ tại bàn",
          kpi: "+45 đánh giá 5★ mới",
          targetPage: "google-maps",
          targetParams: { star: "5" },
          targetLabel: "Xem đánh giá 5★"
        }
      ]
    }
  ],

  sampleBookings: [
    { id: "BK-8021", name: "Trần Thị Mai Phương", phone: "090***4567", guests: 4, datetime: "2026-11-12 18:30:00", voucher: "GIANGSINH25", source: "fb_marketing_ads", billAmount: 1450000, bill: "1.450.000 đ", status: "Đã đến ăn & Thanh toán" },
    { id: "BK-8022", name: "Lê Văn Hùng", phone: "098***1289", guests: 6, datetime: "2026-11-12 19:15:00", voucher: "GIANGSINH25", source: "fb_marketing_ads", billAmount: 2380000, bill: "2.380.000 đ", status: "Đã đến ăn & Thanh toán" },
    { id: "BK-8023", name: "Nguyễn Hoàng Nam", phone: "091***7721", guests: 2, datetime: "2026-11-11 12:00:00", voucher: "TRUAVUIVE", source: "fb_marketing_organic", billAmount: 680000, bill: "680.000 đ", status: "Đã đến ăn & Thanh toán" },
    { id: "BK-8024", name: "Vũ Thu Trang", phone: "093***9910", guests: 8, datetime: "2026-11-10 19:00:00", voucher: "TETDOANVIEN", source: "fb_marketing_ads", billAmount: 4200000, bill: "4.200.000 đ", status: "Đã đến ăn & Thanh toán" },
    { id: "BK-8025", name: "Đặng Quốc Anh", phone: "097***3422", guests: 3, datetime: "2026-11-09 20:00:00", voucher: "SALE1111", source: "fb_restaurant_organic", billAmount: 0, bill: "0 đ", status: "Hủy bàn (Bận việc)" }
  ],

  festivalVouchers: [
    {
      id: "VCH-1111",
      code: "SALE1111",
      category: "sale_days",
      badge: "Siêu Sale 11/11",
      title: "Siêu Tiệc 11/11 - Giảm 50% Món Nướng Bò Wagyu",
      discount: "GIẢM 50%",
      subDiscount: "Món Signature",
      condition: "Áp dụng món Dẻ sườn bò Wagyu nướng tảng sốt tiêu đen",
      expiry: "HSD: 2026-11-15",
      expiry_date: "2026-11-15",
      usedPercent: 92,
      left: 8,
      is_active: 1,
      gradient: "from-amber-500 to-orange-600",
      icon: "fa-bolt"
    },
    {
      id: "VCH-1212",
      code: "FLASH1212",
      category: "sale_days",
      badge: "Đại Tiệc 12/12",
      title: "Đại Tiệc 12/12 - Giảm 120.000đ Hóa Đơn",
      discount: "GIẢM 120K",
      subDiscount: "Đơn từ 600K",
      condition: "Hóa đơn từ 600.000đ khi đặt trước khung giờ vàng",
      expiry: "HSD: 2026-12-15",
      expiry_date: "2026-12-15",
      usedPercent: 78,
      left: 22,
      is_active: 1,
      gradient: "from-orange-600 to-rose-600",
      icon: "fa-fire"
    },
    {
      id: "VCH-XMAS",
      code: "GIANGSINH25",
      category: "christmas",
      badge: "Giáng Sinh & Noel",
      title: "Giáng Sinh Ấm Áp - Giảm 25% + Tặng Rượu Vang Đỏ",
      discount: "GIẢM 25%",
      subDiscount: "+ Tặng Vang",
      condition: "Bàn từ 4 người, tặng thêm 1 bánh khúc cây Giáng Sinh",
      expiry: "HSD: 2026-12-26",
      expiry_date: "2026-12-26",
      usedPercent: 86,
      left: 14,
      is_active: 1,
      gradient: "from-emerald-600 to-teal-700",
      icon: "fa-tree"
    },
    {
      id: "VCH-NEWYEAR",
      code: "COUNTDOWN2027",
      category: "christmas",
      badge: "Đón Năm Mới 2027",
      title: "Gala Tiệc Countdown 2027 - Giảm 300.000đ",
      discount: "GIẢM 300K",
      subDiscount: "Bàn Tiệc Đêm",
      condition: "Bàn đặt tối 31/12 & 01/01, tặng set Welcome Drink Cocktail",
      expiry: "HSD: 2027-01-02",
      expiry_date: "2027-01-02",
      usedPercent: 64,
      left: 36,
      is_active: 1,
      gradient: "from-purple-600 to-indigo-800",
      icon: "fa-champagne-glasses"
    },
    {
      id: "VCH-TET",
      code: "TETDOANVIEN",
      category: "tet",
      badge: "Tết & Tất Niên",
      title: "Tết Đoàn Viên - Lì Xì 500.000đ Bàn Tiệc Công Ty & Gia Đình",
      discount: "LÌ XÌ 500K",
      subDiscount: "Nhóm từ 8 khách",
      condition: "Áp dụng cho tiệc Tất Niên & Khai Xuân công ty / họp mặt gia đình",
      expiry: "HSD: 2027-02-15",
      expiry_date: "2027-02-15",
      usedPercent: 55,
      left: 45,
      is_active: 1,
      gradient: "from-rose-600 to-red-700",
      icon: "fa-envelope-open-text"
    },
    {
      id: "VCH-TRUA",
      code: "TRUAVUIVE",
      category: "daily",
      badge: "Mittagstisch (Thực Đơn Trưa)",
      title: "Trưa Văn Phòng (Mittagstisch) - Đi 4 Tính 3",
      discount: "ĐI 4 TÍNH 3",
      subDiscount: "Mittagstisch",
      condition: "Khung giờ 11:30 - 13:30 (Thứ 2 - Thứ 6), áp dụng set lẩu trưa văn phòng",
      expiry: "HSD: 2026-12-31",
      expiry_date: "2026-12-31",
      usedPercent: 70,
      left: 30,
      is_active: 1,
      gradient: "from-blue-600 to-cyan-700",
      icon: "fa-utensils"
    },
    {
      id: "VCH-SWEET",
      code: "FREEDESSERT",
      category: "daily",
      badge: "Món Quà Tri Ân",
      title: "Tặng Món Tráng Miệng Signature Miễn Phí",
      discount: "TẶNG 100%",
      subDiscount: "Dessert Tươi",
      condition: "Tặng Panna Cotta dâu tươi hoặc Kem matcha cho tất cả bàn đặt trước",
      expiry: "HSD: 2026-12-31",
      expiry_date: "2026-12-31",
      usedPercent: 91,
      left: 9,
      is_active: 1,
      gradient: "from-pink-500 to-rose-500",
      icon: "fa-ice-cream"
    }
  ]
};

// Shared Application Runtime State
const APP_STATE = {
  activePage: 'overview',
  activeVoucherFilter: 'all',
  currentSelectedVoucher: 'GIANGSINH25',
  utmSource: sessionStorage.getItem('hh_utm_source') || 'fb_marketing_ads',
  utmCampaign: sessionStorage.getItem('hh_utm_campaign') || 'winter_launch',
  utmOrigin: sessionStorage.getItem('hh_utm_origin') || 'default',
  lastStats: null,
  liveKPI: null,
  kpiLogs: [],
  autoSyncEnabled: localStorage.getItem('hh_autosync_enabled') !== 'false',
  autoSyncIntervalSec: parseInt(localStorage.getItem('hh_autosync_interval') || '15', 10),
  backendConnected: false
};

function setUtmAttribution(source, campaign = 'winter_launch', origin = 'url') {
  if (!source) return;
  APP_STATE.utmSource = source;
  APP_STATE.utmCampaign = campaign || 'winter_launch';
  APP_STATE.utmOrigin = origin;
  try {
    sessionStorage.setItem('hh_utm_source', APP_STATE.utmSource);
    sessionStorage.setItem('hh_utm_campaign', APP_STATE.utmCampaign);
    sessionStorage.setItem('hh_utm_origin', APP_STATE.utmOrigin);
  } catch (_) {}
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatVnd(amount) {
  const num = Number(amount) || 0;
  if (num === 0) return '0 đ';
  return num.toLocaleString('vi-VN') + ' đ';
}

// Normalize Voucher object from SQLite API or embedded mock data
function normalizeVoucher(v) {
  const code = (v.voucher_code || v.code || '').trim().toUpperCase();
  const category = v.category || 'sale_days';
  const campaign = v.campaign_name || v.title || 'Chiến Dịch Lễ Hội';
  const discount = v.discount_description || v.discount || 'Ưu Đãi Đặc Biệt';
  const condition = v.condition_text || v.condition || 'Áp dụng khi đặt bàn trước';
  const expiryDate = v.expiry_date || (v.expiry ? v.expiry.replace('HSD: ', '') : '2026-12-31');
  const usedPercent = v.used_percentage !== undefined ? parseInt(v.used_percentage, 10) : (v.usedPercent !== undefined ? parseInt(v.usedPercent, 10) : 50);
  const left = v.remaining_slots !== undefined ? parseInt(v.remaining_slots, 10) : (v.left !== undefined ? parseInt(v.left, 10) : 20);
  const isActive = v.is_active !== undefined ? parseInt(v.is_active, 10) : 1;

  let badge = v.badge;
  let gradient = v.gradient;
  let icon = v.icon;
  let subDiscount = v.subDiscount;

  if (!badge) {
    if (category === 'sale_days') badge = '⚡ Siêu Sale 11/11 & 12/12';
    else if (category === 'christmas') badge = '🎄 Noel & Năm Mới';
    else if (category === 'tet') badge = '🧧 Tết Đoàn Viên';
    else badge = '🍱 Trưa & Tri Ân';
  }

  if (!gradient) {
    if (category === 'sale_days') gradient = 'from-amber-500 to-orange-600';
    else if (category === 'christmas') gradient = 'from-emerald-600 to-teal-700';
    else if (category === 'tet') gradient = 'from-red-600 to-rose-700';
    else gradient = 'from-blue-600 to-indigo-700';
  }

  if (!icon) {
    if (category === 'sale_days') icon = 'fa-bolt';
    else if (category === 'christmas') icon = 'fa-tree';
    else if (category === 'tet') icon = 'fa-dragon';
    else icon = 'fa-utensils';
  }

  if (!subDiscount) {
    if (discount.includes('%')) subDiscount = 'Món Signature';
    else if (discount.toLowerCase().includes('lì xì') || discount.toLowerCase().includes('giảm')) subDiscount = 'Áp dụng hóa đơn';
    else subDiscount = 'Tặng kèm miễn phí';
  }

  return {
    id: v.id || ('VCH-' + code),
    code,
    category,
    badge,
    title: campaign,
    discount,
    subDiscount,
    condition,
    expiry: 'HSD: ' + expiryDate,
    expiry_date: expiryDate,
    usedPercent,
    left,
    is_active: isActive,
    gradient,
    icon
  };
}

// Normalize Review row from SQLite API (`google_reviews`) or embedded mock data
function normalizeReview(r) {
  if (r.topics && r.author) return r;
  let formattedDate = r.review_date || '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(formattedDate)) {
    const [y, m, d] = formattedDate.split('-');
    formattedDate = `${d}/${m}/${y}`;
  }
  return {
    id: r.review_id || r.id,
    author: r.author_name || r.author || 'Khách hàng',
    date: formattedDate,
    rating: parseInt(r.rating, 10) || 5,
    review_text: r.review_text || '',
    topics: {
      food: { state: r.topic_food_sentiment || 'neu', text: r.topic_food_comment || 'Không đề cập' },
      service: { state: r.topic_service_sentiment || 'neu', text: r.topic_service_comment || 'Không đề cập' },
      wait_time: { state: r.topic_wait_time_sentiment || 'neu', text: r.topic_wait_time_comment || 'Không đề cập' }
    }
  };
}

// Normalize Booking row from SQLite API (`customer_bookings`) or embedded mock data
function normalizeBooking(b) {
  if (b.id && b.name && b.bill) return b;
  const amount = Number(b.bill_amount_vnd) || 0;
  const status = b.status || 'Chưa thanh toán (Đặt trước)';
  const billDisplay = amount > 0
    ? formatVnd(amount)
    : (status.includes('Hủy') ? '0 đ' : 'Chưa thanh toán (Đặt trước)');

  return {
    id: b.booking_id || b.id,
    name: b.customer_name || b.name,
    phone: b.phone_masked || b.phone || '***',
    guests: parseInt(b.guests_count ?? b.guests, 10) || 2,
    datetime: b.booking_datetime || b.datetime || '',
    voucher: b.voucher_code || b.voucher || 'NONE',
    source: b.utm_source || b.source || 'direct',
    billAmount: amount,
    bill: billDisplay,
    status
  };
}

function updateBackendBadge(isOnline) {
  APP_STATE.backendConnected = isOnline;
  const badge = document.getElementById('backend-status-badge');
  if (!badge) return;
  if (isOnline) {
    badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span><span>SQLite Online</span>';
    badge.className = 'inline-flex items-center gap-1.5 bg-green-500/15 text-green-700 dark:text-green-400 font-semibold px-2.5 py-1 rounded-full text-xs shrink-0';
  } else {
    badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-yellow-500"></span><span>Offline Data</span>';
    badge.className = 'inline-flex items-center gap-1.5 bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 font-semibold px-2.5 py-1 rounded-full text-xs shrink-0';
  }
}

function getChartThemeColors() {
  const isDark = document.documentElement.classList.contains('dark');
  return {
    isDark,
    textColor: isDark ? '#9ca3af' : '#6b7280',
    gridColor: isDark ? 'rgba(55, 65, 81, 0.5)' : '#f3f4f6',
    tooltipBg: isDark ? '#1f2937' : '#ffffff',
    tooltipBorder: isDark ? '#374151' : '#e5e7eb',
    tooltipText: isDark ? '#f3f4f6' : '#1f2937'
  };
}

async function apiRequest(url, options = {}) {
  if (!window.location.protocol.startsWith('http')) {
    throw new Error('Offline file:// protocol');
  }
  const response = await fetch(url, options);
  const data = await response.json();
  updateBackendBadge(true);
  return { ok: response.ok, status: response.status, data };
}

async function loadVouchersFromAPI() {
  try {
    const res = await apiRequest('/api/vouchers?admin=1');
    if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
      APP_DATA.festivalVouchers = res.data.data.map(normalizeVoucher);
      return APP_DATA.festivalVouchers;
    }
  } catch (err) {
    console.log('[API Vouchers] Dùng dữ liệu fallback:', err.message);
  }
  return APP_DATA.festivalVouchers;
}

async function loadReviewsFromAPI() {
  try {
    const res = await apiRequest('/api/reviews');
    if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
      APP_DATA.reviews = res.data.data.map(normalizeReview);
      return APP_DATA.reviews;
    }
  } catch (err) {
    console.log('[API Reviews] Dùng dữ liệu fallback:', err.message);
  }
  return APP_DATA.reviews;
}

async function loadBookingsFromAPI() {
  try {
    const res = await apiRequest('/api/bookings');
    if (res.data?.success && Array.isArray(res.data.data)) {
      APP_DATA.sampleBookings = res.data.data.map(normalizeBooking);
      return APP_DATA.sampleBookings;
    }
  } catch (err) {
    console.log('[API Bookings] Dùng dữ liệu fallback:', err.message);
  }
  return APP_DATA.sampleBookings;
}

async function loadStatsFromAPI() {
  try {
    const res = await apiRequest('/api/stats');
    if (res.data?.success) {
      APP_STATE.lastStats = res.data;
      return res.data;
    }
  } catch (err) {
    console.log('[API Stats] Chế độ offline:', err.message);
  }
  return null;
}

async function loadLiveKPIFromAPI() {
  try {
    const res = await apiRequest('/api/kpi/live');
    if (res.data?.success && res.data.kpi) {
      APP_STATE.liveKPI = res.data.kpi;
      APP_STATE.kpiLogs = res.data.logs || [];
      return res.data;
    }
  } catch (err) {
    console.log('[API KPI Live] Fallback baseline:', err.message);
  }
  return null;
}

async function syncKPIsFromBackend() {
  try {
    const res = await apiRequest('/api/kpi/sync', { method: 'POST' });
    if (res.data?.success && res.data.kpi) {
      APP_STATE.liveKPI = res.data.kpi;
      return res.data;
    }
  } catch (err) {
    console.log('[API KPI Sync] Fallback:', err.message);
  }
  return null;
}

// Helper: Human-readable label for UTM source
function formatUtmLabel(source) {
  const map = {
    fb_marketing_ads: 'Facebook Ads (Chiến dịch)',
    fb_marketing_organic: 'Facebook Minigame / KOC',
    fb_restaurant_organic: 'Fanpage Quán tự đăng',
    google_maps: 'Google Maps Profile',
    direct: 'Truy cập trực tiếp'
  };
  return map[source] || source || 'direct';
}
