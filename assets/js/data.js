/* =======================================================
   DỮ LIỆU TRUNG TÂM WEBSITE ANCARAT
======================================================== */
const ANH = {
  logo: "assets/images/brand/logo-ancarat.png",

  // Ảnh banner độ phân giải cao từ Ancarat
  bannerTrangSuc: "assets/images/banners/banner-trang-suc-ancarat.webp",
  bannerTichTru: "assets/images/banners/banner-tich-tru-anmint.webp",
  bannerDongSon: "assets/images/banners/banner-dong-son-2026.jpg",
  bannerGiangSinh: "assets/images/banners/banner-merry-christmas.jpg",

  // Ảnh danh mục & người mẫu trang sức chính thức (2048x2048)
  catCharms: "assets/images/products/cat-charms.png",
  catVongTay: "assets/images/products/cat-vong-tay.png",
  catNhan: "assets/images/products/cat-nhan.png",
  catBongTai: "assets/images/products/cat-bong-tai.png",
  catVongCo: "assets/images/products/cat-vong-co.png",
  catMatDay: "assets/images/products/cat-mat-day-chuyen.jpg",
  catBoDeSilver: "assets/images/products/cat-bo-de.webp",
  mauVongDo: "assets/images/products/menu-trang-suc-vang.png",

  // Ảnh charm & nhẫn nền trắng sắc nét
  charm0: "assets/images/products/charm-chu-phuc.jpg",
  charm1: "assets/images/products/charm-ty-huu.jpg",
  charm2: "assets/images/products/charm-vien-phuc.jpg",
  charm3: "assets/images/products/charm-ty-huu-xu.jpg",
  charm4: "assets/images/products/charm-hoa-ho-diep.jpg",
  charm5: "assets/images/products/cat-ban-chay.jpg",
  nhanKhoen: "assets/images/products/nhan-khoen-vang-24k.jpg",
  nhanKhoenV2: "assets/images/products/nhan-khoen-vang-24k-v2.png",

  // Ảnh Quà Tặng & Mỹ Nghệ Ancarat (2048x2048)
  vang1PhanDao: "assets/images/products/vang-1-phan-xuan-hoa-dao.png",
  vang1PhanSen: "assets/images/products/vang-1-phan-ha-lien.png",
  vang1PhanNoel: "assets/images/products/vang-1-phan-merry-christmas.jpg",
  vang1PhanTrungThu: "assets/images/products/vang-1-phan-an-nguyet.jpg",
  vang1PhanSinhNhat: "assets/images/products/vang-1-phan-happy-birthday.jpg",
  vang1PhanUyenUong: "assets/images/products/vang-1-phan-uyen-uong.jpg",
  vang1PhanMauTu: "assets/images/products/vang-1-phan-mau-tu.jpg",
  vang1PhanKimNgu: "assets/images/products/vang-1-phan-kim-ngu.jpg",
  vang1PhanHuongSac: "assets/images/products/vang-1-phan-huong-sac.jpg",
  vang1PhanHuongSacMo: "assets/images/products/bac-extra-1.jpg",
  vang1PhanHuongSacBia: "assets/images/products/bac-extra-2.jpg",
  tuLinhKimLan: "assets/images/products/tu-linh-kim-lan.jpg",
  tuLinhKimLong: "assets/images/products/tu-linh-kim-long.webp",
  hopQuaNhuY: "assets/images/products/bac-phung-cat-tuong.png",
  tuiQuaAncarat: "assets/images/products/cat-extra-1.jpg",
  tuongMaVang: "assets/images/products/tuong-ma-vang-24k.jpg",
  tranhMaVang: "assets/images/products/tranh-ma-vang-24k.jpg",
  boAmChenBac: "assets/images/products/bo-am-chen-bac.jpg",
  conRongChauTien: "assets/images/products/con-rong-chau-tien.jpg",

  // Ảnh Tích Trữ & Vàng Mỹ Nghệ 9999 Ancarat
  vangMyNgheKimThanh: "assets/images/products/cat-vang-my-nghe.jpg",
  vangBacSuTu1Chi: "assets/images/products/vang-bac-su-tu-1-chi.webp",
  vangBacSuTu1Luong: "assets/images/products/vang-bac-su-tu-1-luong.webp",
  vangNamKimThanh1Luong: "assets/images/products/vang-nam-kim-thanh-1-luong.webp",
  bacNganLong1Luong: "assets/images/products/bac-ngan-long-1-luong.jpg",
  bacNganLong5Luong: "assets/images/products/bac-ngan-long-5-luong.jpg",
  bacNganLong1Kilo: "assets/images/products/bac-ngan-long-1-kilo.png",
  bacKimNganMa1Luong: "assets/images/products/bac-kim-ngan-ma-1-luong.webp",
  bacNganLongRongDa: "assets/images/products/bac-vo-nguyen-giap.png",
  bacKimNganMaRongDa: "assets/images/products/bac-thoi-2025-1kg.png"
};

/* Dữ liệu đổi ảnh động khi rê chuột vào danh mục cấp 2 */
const ANH_MENU_CAP_2 = {
  ts: {
    'tat-ca': { anh: ANH.mauVongDo, nenTrang: false, ten: 'Tất Cả Trang Sức Ancarat', moTa: 'Bộ sưu tập đầy đủ trang sức vàng 24K, 18K, bạc 999 và đá quý.' },
    'charm': { anh: ANH.catCharms, nenTrang: false, ten: 'Charm', moTa: 'Chế tác công nghệ 3D sắc nét, dễ phối vòng tay dây tết và lắc tay.' },
    'mat-day': { anh: ANH.catMatDay, nenTrang: true, ten: 'Mặt Dây Chuyền', moTa: 'Điểm nhấn tinh tế cho vùng cổ, phù hợp đeo hằng ngày hoặc dự tiệc.' },
    'day-chuyen': { anh: ANH.catVongCo, nenTrang: false, ten: 'Dây Chuyền', moTa: 'Đa dạng kiểu mắt xích mảnh hiện đại và dây vàng 24K truyền thống.' },
    'vong-tay': { anh: ANH.catVongTay, nenTrang: false, ten: 'Vòng Tay', moTa: 'Vòng tay phối charm và vòng tay thời trang thanh lịch.' },
    'lac-tay': { anh: ANH.mauVongDo, nenTrang: false, ten: 'Lắc Tay', moTa: 'Chế tác uyển chuyển ôm sát cổ tay, bảo hành làm sáng trọn đời.' },
    'nhan': { anh: ANH.catNhan, nenTrang: false, ten: 'Nhẫn', moTa: 'Thiết kế tinh giản, tôn dáng bàn tay, chuẩn hàm lượng vàng.' },
    'bong-tai': { anh: ANH.catBongTai, nenTrang: false, ten: 'Bông Tai', moTa: 'Kiểu dáng nhẹ nhàng bắt sáng, tôn đường nét gương mặt.' },
    'vong-co': { anh: ANH.catVongCo, nenTrang: false, ten: 'Vòng Cổ & Kiềng Cổ', moTa: 'Từ dây cổ mảnh thanh lịch đến kiềng cổ vàng 24K truyền thống.' },
    'bo-de': { anh: ANH.charm2, nenTrang: true, ten: 'Trang Sức Bồ Đề', moTa: 'Dòng trang sức tín ngưỡng mang lại bình an, tâm tịnh và may mắn.' },
    'cuoi': { anh: ANH.catNhan, nenTrang: false, ten: 'Trang Sức Cưới Ancarat', moTa: 'Nhẫn cầu hôn, nhẫn cưới cặp và bộ trang sức ngày trọng đại.' },
    'vang-24k': { anh: ANH.charm5, nenTrang: true, ten: 'Trang Sức Vàng 24K', moTa: 'Chuẩn hàm lượng 9999 / 999, vừa làm đẹp vừa giữ trọn giá trị.' },
    'vang-18k': { anh: ANH.charm4, nenTrang: true, ten: 'Trang Sức Vàng 18K', moTa: 'Độ cứng lý tưởng cho thiết kế mảnh và đính kết đá quý tinh xảo.' },
    'bac': { anh: ANH.catMatDay, nenTrang: true, ten: 'Trang Sức Bạc 999 & 925', moTa: 'Sáng bóng thanh lịch, dễ phối trang phục hằng ngày.' },
    'bach-kim': { anh: ANH.catVongCo, nenTrang: false, ten: 'Trang Sức Bạch Kim', moTa: 'Sắc trắng thuần khiết bền màu theo thời gian.' },
    'da-quy': { anh: ANH.catBongTai, nenTrang: false, ten: 'Đá Quý & Ngọc Trai', moTa: 'Tuyển chọn đá tự nhiên kết hợp vàng 24K và 18K.' },
    'san-hang': { anh: ANH.charm1, nenTrang: true, ten: 'Hàng Sẵn Giao Ngay', moTa: 'Giao nhanh trong ngày tại TP.HCM, Hà Nội và Quảng Ninh.' },
    'ban-chay': { anh: ANH.charm5, nenTrang: true, ten: 'Sản Phẩm Bán Chạy', moTa: 'Những mẫu thiết kế được khách hàng yêu thích nhất tại Ancarat.' },
    'duoi-5': { anh: ANH.catCharms, nenTrang: false, ten: 'Trang Sức Dưới 5 Triệu', moTa: 'Lựa chọn tinh tế, hợp túi tiền cho sử dụng hằng ngày và quà tặng.' }
  },
  qt: {
    'vang-1-phan': { anh: ANH.vang1PhanDao, nenTrang: true, ten: 'Vàng Mỹ Nghệ 1 Phân', moTa: 'Vàng 9999 trọng lượng 1 phân ép vỉ nghệ thuật sang trọng.' },
    'tuong-vang': { anh: ANH.tuongMaVang, nenTrang: true, ten: 'Tượng Mạ Vàng 24K', moTa: 'Vật phẩm trưng bày phòng khách và bàn làm việc sang trọng.' },
    'tranh-vang': { anh: ANH.tranhMaVang, nenTrang: true, ten: 'Tranh Mạ Vàng 24K', moTa: 'Tranh phù điêu chế tác tinh xảo, biểu tượng cát tường phú quý.' },
    'do-dung-bac': { anh: ANH.boAmChenBac, nenTrang: true, ten: 'Đồ Dùng & Tác Phẩm Bạc', moTa: 'Bộ ấm chén, phù điêu và vật phẩm mỹ nghệ chế tác từ bạc 999.' },
    'linh-phu': { anh: ANH.tuLinhKimLong, nenTrang: true, ten: 'Lá Bồ Đề & Linh Phù', moTa: 'Vật phẩm hộ thân mang ý nghĩa bình an, hanh thông.' },
    'bao-li-xi': { anh: ANH.vang1PhanNoel, nenTrang: true, ten: 'Bao Lì Xì Mạ Vàng', moTa: 'Quà chúc Tết & dịp lễ tinh tế cho gia đình và đối tác.' },
    'doanh-nghiep': { anh: ANH.vang1PhanHuongSac, nenTrang: true, ten: 'Quà Tặng Doanh Nghiệp', moTa: 'Thiết kế trang trọng phục vụ sự kiện tri ân khách hàng & đối tác.' },
    'bieu-sep': { anh: ANH.hopQuaNhuY, nenTrang: true, ten: 'Quà Biếu Sếp & Đối Tác', moTa: 'Các tác phẩm mỹ nghệ vàng 24K khẳng định sự trân trọng.' },
    'qua-cuoi': { anh: ANH.vang1PhanUyenUong, nenTrang: true, ten: 'Quà Cưới & Kỷ Niệm', moTa: 'Vàng mừng cưới Uyên Ương Cát Hỷ lưu giữ trọn đời.' },
    'sinh-nhat': { anh: ANH.vang1PhanSinhNhat, nenTrang: true, ten: 'Quà Sinh Nhật & Tốt Nghiệp', moTa: 'Vàng mỹ nghệ 1 phân thiết kế riêng cho cột mốc đáng nhớ.' },
    'mung-tho': { anh: ANH.vang1PhanTrungThu, nenTrang: true, ten: 'Quà Mừng Thọ & Thôi Nôi', moTa: 'Biểu tượng Phúc – Lộc – Thọ thay lời chúc trường thọ bình an.' },
    'nguoi-than': { anh: ANH.vang1PhanMauTu, nenTrang: true, ten: 'Quà Tặng Bố Mẹ & Người Thân', moTa: 'Món quà gắn kết tình thân, lưu giữ giá trị bền lâu.' }
  },
  tt: {
    'vang-my-nghe': { anh: ANH.vangBacSuTu1Luong, nenTrang: true, ten: 'Vàng Mỹ Nghệ 9999', moTa: 'Vàng mỹ nghệ chuẩn hàm lượng 9999, thanh khoản cao tại toàn bộ hệ thống.' },
    'nhan-tron': { anh: ANH.nhanKhoen, nenTrang: true, ten: 'Nhẫn Tròn Trơn Ép Vỉ 24K', moTa: 'Định lượng 0,5 chỉ – 1 chỉ – 5 chỉ, thuận tiện tích lũy định kỳ.' },
    'bac-mieng': { anh: ANH.bacNganLong1Luong, nenTrang: true, ten: 'Bạc Miếng Tích Trữ 999', moTa: 'Bạc nguyên chất 999 đóng vỉ bảo vệ, cập nhật giá mua bán minh bạch.' },
    'bac-nuoc-ngoai': { anh: ANH.bacKimNganMa1Luong, nenTrang: true, ten: 'Bạc Tích Trữ Nước Ngoài', moTa: 'Tuyển chọn các dòng bạc xu và bạc miếng chuẩn quốc tế.' },
    'bac-gioi-han': { anh: ANH.catBoDeSilver, nenTrang: false, ten: 'Bạc Mỹ Nghệ Phiên Bản Giới Hạn', moTa: 'Bộ sưu tập theo chủ đề văn hóa Đông Sơn và con giáp từng năm.' },
    'dl-phan': { anh: ANH.tuLinhKimLan, nenTrang: true, ten: 'Định Lượng 1 Phân – 5 Phân', moTa: 'Khởi đầu tích sản nhẹ nhàng với ngân sách linh hoạt.' },
    'dl-chi': { anh: ANH.vangBacSuTu1Chi, nenTrang: true, ten: 'Định Lượng 1 Chỉ – 5 Chỉ', moTa: 'Phổ biến nhất cho tích lũy vàng hằng tháng.' },
    'dl-luong': { anh: ANH.bacNganLongRongDa, nenTrang: false, ten: 'Định Lượng 1 Lượng', moTa: 'Tiêu chuẩn phổ biến cho vàng mỹ nghệ 9999 và bạc miếng tích trữ.' },
    'dl-kg': { anh: ANH.bacNganLong1Kilo, nenTrang: true, ten: 'Định Lượng 5 Lượng – 1 Kg', moTa: 'Dành cho nhu cầu tích trữ dài hạn với chênh lệch mua bán tối ưu.' }
  }
};

/* Danh mục trang sức trượt ngang trên trang chủ (đúng danh mục chính Ancarat) */
const DANH_MUC_SLIDER = [
  { ten: 'Charm', loai: 'Charm', anh: ANH.catCharms, nenTrang: false },
  { ten: 'Vòng Tay', loai: 'Vòng tay', anh: ANH.catVongTay, nenTrang: false },
  { ten: 'Bông Tai', loai: 'Bông tai', anh: ANH.catBongTai, nenTrang: false },
  { ten: 'Vòng Cổ & Kiềng Cổ', loai: 'Vòng cổ & Kiềng cổ', anh: ANH.catVongCo, nenTrang: false },
  { ten: 'Nhẫn', loai: 'Nhẫn', anh: ANH.catNhan, nenTrang: false },
  { ten: 'Mặt Dây Chuyền', loai: 'Mặt dây chuyền', anh: ANH.catMatDay, nenTrang: true },
  { ten: 'Dây Chuyền', loai: 'Dây chuyền', anh: ANH.catVongCo, nenTrang: false },
  { ten: 'Lắc Tay', loai: 'Lắc tay', anh: ANH.mauVongDo, nenTrang: false },
  { ten: 'Bồ Đề', loai: 'Bồ Đề', anh: ANH.charm2, nenTrang: true },
  { ten: 'Trang Sức Cưới', loai: 'Trang sức cưới', anh: ANH.catNhan, nenTrang: false }
];

/* =======================================================
   KHO SẢN PHẨM ĐẦY ĐỦ CHO 3 DANH MỤC:
   - nhom: 'trang-suc' -> san-pham.html
   - nhom: 'qua-tang'  -> qua-tang.html
   - nhom: 'tich-tru'  -> tich-tru.html
======================================================== */
const SAN_PHAM = [
  /* ---------- 1. TRANG SỨC (san-pham.html) ---------- */
  {
    id: 1, nhom: 'trang-suc',
    ten: "Charm Vàng 24K Tỳ Hưu Kim Vân Chiêu Tài",
    loai: "Charm", gia: 4250000, giaGoc: 4550000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~0,34 chỉ", menh: ["Kim", "Hỏa", "Thổ"], mau: "Vàng",
    qua: "Cầu tài lộc", tinhTrang: "san-hang", banChay: 100,
    anh: ANH.charm1, anhPhu: ANH.catCharms
  },
  {
    id: 2, nhom: 'trang-suc',
    ten: "Charm Vàng 24K Dáng Tròn Chữ Phúc Viên Mãn",
    loai: "Charm", gia: 3500000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~0,28 chỉ", menh: ["Kim", "Thổ"], mau: "Vàng",
    qua: "Cầu tài lộc", tinhTrang: "san-hang", banChay: 98,
    anh: ANH.charm0, anhPhu: ANH.mauVongDo
  },
  {
    id: 3, nhom: 'trang-suc',
    ten: "Charm Rơi Vàng 24K Hoa Hồ Điệp Phối Đá Tím",
    loai: "Charm", gia: 2700000, giaGoc: 2950000,
    nhan: "Ưu đãi", loaiNhan: "uu-dai",
    chatLieu: "Vàng 24K (999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 999 · ~0,21 chỉ", menh: ["Mộc", "Hỏa"], mau: "Tím",
    qua: "Quà bạn gái", tinhTrang: "san-hang", banChay: 95,
    anh: ANH.charm4
  },
  {
    id: 4, nhom: 'trang-suc',
    ten: "Vòng Tay Dây Đỏ Charm Tim Vàng 24K Bình An",
    loai: "Vòng tay", gia: 3900000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 24K (999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 999 · ~0,30 chỉ", menh: ["Hỏa", "Thổ"], mau: "Đỏ",
    qua: "Quà sinh nhật", tinhTrang: "san-hang", banChay: 97,
    anh: ANH.catCharms, nenFull: true, anhPhu: ANH.mauVongDo
  },
  {
    id: 5, nhom: 'trang-suc',
    ten: "Nhẫn Vàng 18K Đính Đá Cỏ Bốn Lá Thanh Lịch",
    loai: "Nhẫn", gia: 6850000, giaGoc: 7300000,
    nhan: "Ưu đãi", loaiNhan: "uu-dai",
    chatLieu: "Vàng 18K (750)", nhomChatLieu: "Vàng 18K",
    thongSo: "Vàng 750 · Đính đá tự nhiên", menh: ["Kim", "Thủy"], mau: "Trắng",
    qua: "Quà bạn gái", tinhTrang: "san-hang", banChay: 94,
    anh: ANH.catNhan, nenFull: true
  },
  {
    id: 6, nhom: 'trang-suc',
    ten: "Mặt Dây Chuyền Vàng 24K Hồ Lô Đá Đỏ Viền Đá",
    loai: "Mặt dây chuyền", gia: 8900000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~0,68 chỉ", menh: ["Hỏa", "Thổ"], mau: "Đỏ",
    qua: "Quà biếu sếp", tinhTrang: "san-hang", banChay: 96,
    anh: ANH.catMatDay
  },
  {
    id: 7, nhom: 'trang-suc',
    ten: "Dây Chuyền Vàng 18K Mặt Khảm Xà Cừ Trắng",
    loai: "Dây chuyền", gia: 7400000, giaGoc: 7900000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 18K (750)", nhomChatLieu: "Vàng 18K",
    thongSo: "Vàng 750 · ~0,82 chỉ", menh: ["Kim", "Thủy"], mau: "Trắng",
    qua: "Quà bạn gái", tinhTrang: "san-hang", banChay: 92,
    anh: ANH.catVongCo, nenFull: true
  },
  {
    id: 8, nhom: 'trang-suc',
    ten: "Bông Tai Vàng 18K Cánh Bướm Đính Xà Cừ",
    loai: "Bông tai", gia: 6250000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 18K (750)", nhomChatLieu: "Vàng 18K",
    thongSo: "Vàng 750 · ~0,65 chỉ", menh: ["Mộc", "Thủy"], mau: "Trắng",
    qua: "Quà bạn gái", tinhTrang: "san-hang", banChay: 90,
    anh: ANH.catBongTai, nenFull: true
  },
  {
    id: 9, nhom: 'trang-suc',
    ten: "Vòng Tay Vàng 18K Họa Tiết Hoa Bốn Cánh",
    loai: "Vòng tay", gia: 9200000, giaGoc: 9850000,
    nhan: "Gom đơn mở mẻ", loaiNhan: "gom-don",
    gomDon: { daDat: 8, mucTieu: 10, ngayConLai: 3 },
    chatLieu: "Vàng 18K (750)", nhomChatLieu: "Vàng 18K",
    thongSo: "Vàng 750 · ~0,95 chỉ", menh: ["Kim", "Thổ"], mau: "Trắng",
    qua: "Quà sinh nhật", tinhTrang: "dat-truoc", banChay: 89,
    anh: ANH.catVongTay, nenFull: true
  },
  {
    id: 10, nhom: 'trang-suc',
    ten: "Lắc Tay Vàng 24K Phối Charm Kim Tiền Tài Lộc",
    loai: "Lắc tay", gia: 12400000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~1,00 chỉ", menh: ["Kim", "Thổ"], mau: "Vàng",
    qua: "Cầu tài lộc", tinhTrang: "san-hang", banChay: 91,
    anh: ANH.charm5, anhPhu: ANH.catVongTay
  },
  {
    id: 11, nhom: 'trang-suc',
    ten: "Charm Vàng 24K Tỳ Hưu Đứng Xu Phú Quý",
    loai: "Charm", gia: 4800000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~0,38 chỉ", menh: ["Kim", "Thủy"], mau: "Vàng",
    qua: "Cầu tài lộc", tinhTrang: "san-hang", banChay: 93,
    anh: ANH.charm3
  },
  {
    id: 12, nhom: 'trang-suc',
    ten: "Kiềng Cổ & Vòng Cổ Vàng 24K Chạm Khắc Cát Tường",
    loai: "Vòng cổ & Kiềng cổ", gia: 24800000, giaGoc: 26200000,
    nhan: "Gom đơn mở mẻ", loaiNhan: "gom-don",
    gomDon: { daDat: 7, mucTieu: 10, ngayConLai: 4 },
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~2,00 chỉ", menh: ["Hỏa", "Thổ"], mau: "Vàng",
    qua: "Quà biếu sếp", tinhTrang: "dat-truoc", banChay: 85,
    anh: ANH.catVongCo, nenFull: true
  },
  {
    id: 13, nhom: 'trang-suc',
    ten: "Linh Châu Bồ Đề Vàng 24K Khắc Chú Bình An",
    loai: "Bồ Đề", gia: 4500000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · ~0,36 chỉ", menh: ["Kim", "Mộc", "Thủy"], mau: "Vàng",
    qua: "Cầu tài lộc", tinhTrang: "san-hang", banChay: 88,
    anh: ANH.charm2
  },
  {
    id: 14, nhom: 'trang-suc',
    ten: "Nhẫn Cưới Vàng 24K Viên Mãn Song Hỷ",
    loai: "Trang sức cưới", gia: 13730000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 1,00 chỉ", menh: ["Kim", "Hỏa", "Thổ"], mau: "Vàng",
    qua: "Quà bạn gái", tinhTrang: "san-hang", banChay: 87,
    anh: ANH.nhanKhoen, anhPhu: ANH.nhanKhoenV2, anhPhuContain: true
  },
  {
    id: 15, nhom: 'trang-suc',
    ten: "Lắc Tay Bạc 999 Kiềng Tròn Vân Hoa Viên Mãn",
    loai: "Lắc tay", gia: 1450000, giaGoc: 1650000,
    nhan: "Ưu đãi", loaiNhan: "uu-dai",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    thongSo: "Bạc 999 · Chế tác thủ công", menh: ["Kim", "Thủy"], mau: "Trắng",
    qua: "Quà sinh nhật", tinhTrang: "san-hang", banChay: 84,
    anh: ANH.catVongTay, nenFull: true
  },
  {
    id: 16, nhom: 'trang-suc',
    ten: "Dây Chuyền Bạch Kim Pt950 Đính Đá Thiên Nhiên",
    loai: "Dây chuyền", gia: 16800000,
    nhan: "Gom đơn mở mẻ", loaiNhan: "gom-don",
    gomDon: { daDat: 4, mucTieu: 8, ngayConLai: 5 },
    chatLieu: "Bạch kim (Pt950)", nhomChatLieu: "Bạch kim",
    thongSo: "Bạch kim Pt950 · Đính đá quý", menh: ["Kim", "Thủy"], mau: "Trắng",
    qua: "Quà bạn gái", tinhTrang: "dat-truoc", banChay: 82,
    anh: ANH.catVongCo, nenFull: true
  },
  {
    id: 17, nhom: 'trang-suc',
    ten: "Bông Tai Vàng 18K Ngọc Trai & Đá Quý Thiên Nhiên",
    loai: "Bông tai", gia: 8400000, giaGoc: 9200000,
    nhan: "Ưu đãi", loaiNhan: "uu-dai",
    chatLieu: "Đá quý & Ngọc trai", nhomChatLieu: "Đá quý & Ngọc trai",
    thongSo: "Vàng 18K · Ngọc trai tự nhiên", menh: ["Thủy", "Mộc"], mau: "Xanh lá",
    qua: "Quà sinh nhật", tinhTrang: "san-hang", banChay: 81,
    anh: ANH.catBongTai, nenFull: true
  },

  /* ---------- 2. QUÀ TẶNG & MỸ NGHỆ (qua-tang.html) ---------- */
  {
    id: 101, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Quốc Sắc Tứ Thời — Xuân Hoa Đào",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1375000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Hỏa", "Mộc"], mau: "Vàng",
    dipTang: "Quà sinh nhật & Tốt nghiệp", tinhTrang: "san-hang", banChay: 99,
    anh: ANH.vang1PhanDao
  },
  {
    id: 102, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Quốc Sắc Tứ Thời — Hạ Liên Khiết",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1375000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Thủy", "Mộc"], mau: "Vàng",
    dipTang: "Quà tặng bố mẹ & người thân", tinhTrang: "san-hang", banChay: 95,
    anh: ANH.vang1PhanSen
  },
  {
    id: 103, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Hương Sắc Việt Nam (Hộp Sách)",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 1 phân · Hộp lưu niệm", menh: ["Kim", "Thổ"], mau: "Vàng",
    dipTang: "Quà tặng doanh nghiệp", tinhTrang: "san-hang", banChay: 97,
    anh: ANH.vang1PhanHuongSac, anhPhu: ANH.vang1PhanHuongSacMo, anhPhuContain: true
  },
  {
    id: 104, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Uyên Ương Cát Hỷ",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Hỏa", "Thổ"], mau: "Đỏ",
    dipTang: "Quà cưới & Kỷ niệm", tinhTrang: "san-hang", banChay: 96,
    anh: ANH.vang1PhanUyenUong
  },
  {
    id: 105, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Mẫu Tử Tình Thân",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Mộc", "Thổ"], mau: "Vàng",
    dipTang: "Quà tặng bố mẹ & người thân", tinhTrang: "san-hang", banChay: 94,
    anh: ANH.vang1PhanMauTu
  },
  {
    id: 106, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Kim Ngư Đăng Khoa",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Thủy", "Kim"], mau: "Vàng",
    dipTang: "Quà sinh nhật & Tốt nghiệp", tinhTrang: "san-hang", banChay: 92,
    anh: ANH.vang1PhanKimNgu
  },
  {
    id: 107, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân Happy Birthday",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Kim", "Hỏa"], mau: "Vàng",
    dipTang: "Quà sinh nhật & Tốt nghiệp", tinhTrang: "san-hang", banChay: 91,
    anh: ANH.vang1PhanSinhNhat
  },
  {
    id: 108, nhom: 'qua-tang',
    ten: "Vàng Mỹ Nghệ 9999 1 Phân An Nguyệt Đoàn Viên",
    loai: "Vàng mỹ nghệ 1 phân", gia: 1425000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", menh: ["Thổ", "Kim"], mau: "Vàng",
    dipTang: "Quà mừng thọ & Thôi nôi", tinhTrang: "san-hang", banChay: 90,
    anh: ANH.vang1PhanTrungThu
  },
  {
    id: 109, nhom: 'qua-tang',
    ten: "Tượng Mạ Vàng 24K Kim Long Nhả Ngọc Đế Gỗ",
    loai: "Tượng mạ vàng 24K", gia: 12800000, giaGoc: 13800000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Mạ vàng 24K", nhomChatLieu: "Mạ vàng 24K",
    thongSo: "Phủ vàng 24K · Đế gỗ hương cao cấp", menh: ["Kim", "Hỏa", "Thổ"], mau: "Vàng",
    dipTang: "Quà biếu sếp & đối tác", tinhTrang: "san-hang", banChay: 98,
    anh: ANH.tuongMaVang
  },
  {
    id: 110, nhom: 'qua-tang',
    ten: "Tranh Mạ Vàng 24K Phù Điêu Liên Hoa Khung Gỗ",
    loai: "Tranh mạ vàng 24K", gia: 15000000, giaGoc: 16500000,
    nhan: "Ưu đãi", loaiNhan: "uu-dai",
    chatLieu: "Mạ vàng 24K", nhomChatLieu: "Mạ vàng 24K",
    thongSo: "Phủ vàng 24K · Khung gỗ tự nhiên", menh: ["Mộc", "Thủy", "Thổ"], mau: "Vàng",
    dipTang: "Quà mừng thọ & Thôi nôi", tinhTrang: "san-hang", banChay: 93,
    anh: ANH.tranhMaVang
  },
  {
    id: 111, nhom: 'qua-tang',
    ten: "Phù Điêu Bạc 999 Con Rồng Cháu Tiên 5 Lượng",
    loai: "Đồ dùng & Tác phẩm bạc", gia: 8080000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    thongSo: "Bạc 999 · 5 lượng · Phiên bản văn hóa", menh: ["Kim", "Thủy"], mau: "Trắng",
    dipTang: "Quà tặng doanh nghiệp", tinhTrang: "san-hang", banChay: 94,
    anh: ANH.conRongChauTien
  },
  {
    id: 112, nhom: 'qua-tang',
    ten: "Linh Phù Vàng 9999 Tứ Linh Hội Tụ — Kim Long (1 Phân)",
    loai: "Lá bồ đề & Linh phù", gia: 1375000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 0,375g · Ép vỉ hộ thân", menh: ["Hỏa", "Kim", "Thổ"], mau: "Đỏ",
    dipTang: "Quà tặng bố mẹ & người thân", tinhTrang: "san-hang", banChay: 95,
    anh: ANH.tuLinhKimLong
  },
  {
    id: 113, nhom: 'qua-tang',
    ten: "Bao Lì Xì Vàng 9999 1 Phân Merry Christmas",
    loai: "Bao lì xì mạ vàng", gia: 1425000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · 1 phân · Phiên bản lễ hội", menh: ["Mộc", "Hỏa"], mau: "Xanh lá",
    dipTang: "Quà tặng doanh nghiệp", tinhTrang: "san-hang", banChay: 97,
    anh: ANH.vang1PhanNoel, anhPhu: ANH.hopQuaNhuY, anhPhuContain: true
  },
  {
    id: 114, nhom: 'qua-tang',
    ten: "Bộ Ấm Chén Bạc 999 Chạm Hoa Sen Khay Nhung",
    loai: "Đồ dùng & Tác phẩm bạc", gia: 28500000, giaGoc: 30000000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    thongSo: "Bạc 999 · Chạm khắc thủ công tinh xảo", menh: ["Kim", "Thủy"], mau: "Trắng",
    dipTang: "Quà biếu sếp & đối tác", tinhTrang: "dat-truoc", banChay: 95,
    anh: ANH.boAmChenBac
  },
  {
    id: 115, nhom: 'qua-tang',
    ten: "Hộp Quà Như Ý Vàng 9999 — Combo Bình An 3 Phân",
    loai: "Lá bồ đề & Linh phù", gia: 4125000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    thongSo: "Vàng 9999 · Hộp nhung đỏ Như Ý sang trọng", menh: ["Hỏa", "Thổ", "Kim"], mau: "Đỏ",
    dipTang: "Quà biếu sếp & đối tác", tinhTrang: "san-hang", banChay: 96,
    anh: ANH.hopQuaNhuY, anhPhu: ANH.tuiQuaAncarat
  },

  /* ---------- 3. TÍCH TRỮ (tich-tru.html) ---------- */
  {
    id: 201, nhom: 'tich-tru',
    ten: "Bạc Miếng Ngân Long Quảng Tiến 999 — 1 Lượng",
    loai: "Bạc miếng tích trữ 999", gia: 1616000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "1 lượng", boSuuTap: "Ngân Long Quảng Tiến",
    thongSo: "Bạc 999 · 1 lượng (37,5g)", tinhTrang: "san-hang", banChay: 100,
    anh: ANH.bacNganLong1Luong, anhPhu: ANH.bacNganLongRongDa
  },
  {
    id: 202, nhom: 'tich-tru',
    ten: "Bạc Miếng Kim Ngân Mã 999 — 1 Lượng (Silver Bar)",
    loai: "Bạc tích trữ nước ngoài", gia: 1621000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "1 lượng", boSuuTap: "Kim Ngân Mã",
    thongSo: "Bạc 999 · 1 lượng · Chuẩn quốc tế", tinhTrang: "san-hang", banChay: 98,
    anh: ANH.bacKimNganMa1Luong, anhPhu: ANH.bacKimNganMaRongDa
  },
  {
    id: 203, nhom: 'tich-tru',
    ten: "Bạc Thỏi Ngân Long Quảng Tiến 999 — 5 Lượng",
    loai: "Bạc miếng tích trữ 999", gia: 8080000,
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "5 lượng – 1 kg", boSuuTap: "Ngân Long Quảng Tiến",
    thongSo: "Bạc 999 · 5 lượng (187,5g)", tinhTrang: "san-hang", banChay: 96,
    anh: ANH.bacNganLong5Luong
  },
  {
    id: 204, nhom: 'tich-tru',
    ten: "Bạc Thỏi Ngân Long Quảng Tiến 999 — 1 Kilo",
    loai: "Bạc miếng tích trữ 999", gia: 43093000,
    nhan: "Bạc tích trữ", loaiNhan: "ban-chay",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "5 lượng – 1 kg", boSuuTap: "Ngân Long Quảng Tiến",
    thongSo: "Bạc 999 · 1.000g · Tích trữ dài hạn", tinhTrang: "san-hang", banChay: 95,
    anh: ANH.bacNganLong1Kilo
  },
  {
    id: 205, nhom: 'tich-tru',
    ten: "Vàng Mỹ Nghệ Bắc Sư Tử 9999 — 1 Lượng",
    loai: "Vàng mỹ nghệ 9999", gia: 137500000,
    nhan: "Vàng mỹ nghệ", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 lượng", boSuuTap: "Anmint",
    thongSo: "Vàng 9999 · 1 lượng (37,5g)", tinhTrang: "san-hang", banChay: 94,
    anh: ANH.vangBacSuTu1Luong
  },
  {
    id: 206, nhom: 'tich-tru',
    ten: "Vàng Mỹ Nghệ Nam Kim Thành 9999 — 1 Lượng",
    loai: "Vàng mỹ nghệ 9999", gia: 137500000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 lượng", boSuuTap: "Anmint",
    thongSo: "Vàng 9999 · 1 lượng (37,5g)", tinhTrang: "san-hang", banChay: 91,
    anh: ANH.vangNamKimThanh1Luong
  },
  {
    id: 207, nhom: 'tich-tru',
    ten: "Vàng Mỹ Nghệ Bắc Sư Tử 9999 — 1 Chỉ",
    loai: "Vàng mỹ nghệ 9999", gia: 13750000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 chỉ – 5 chỉ", boSuuTap: "Anmint",
    thongSo: "Vàng 9999 · 1 chỉ (3,75g)", tinhTrang: "san-hang", banChay: 97,
    anh: ANH.vangBacSuTu1Chi
  },
  {
    id: 208, nhom: 'tich-tru',
    ten: "Nhẫn Tròn Trơn Ép Vỉ 24K Ancarat — 1 Chỉ (.9999)",
    loai: "Nhẫn tròn trơn ép vỉ 24K", gia: 13730000,
    nhan: "Bán chạy", loaiNhan: "ban-chay",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 chỉ – 5 chỉ", boSuuTap: "Anmint",
    thongSo: "Vàng 9999 · 1 chỉ · Ép vỉ kiểm định", tinhTrang: "san-hang", banChay: 99,
    anh: ANH.nhanKhoen, anhPhu: ANH.nhanKhoenV2, anhPhuContain: true
  },
  {
    id: 209, nhom: 'tich-tru',
    ten: "Vàng Mỹ Nghệ Kim Thành 9999 — 1 Chỉ",
    loai: "Vàng mỹ nghệ 9999", gia: 13750000,
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 chỉ – 5 chỉ", boSuuTap: "Anmint",
    thongSo: "Vàng 9999 · 3,75g", tinhTrang: "san-hang", banChay: 89,
    anh: ANH.vangMyNgheKimThanh
  },
  {
    id: 210, nhom: 'tich-tru',
    ten: "Vàng Mỹ Nghệ Tứ Linh Hội Tụ — Kim Lân 9999 (1 Phân)",
    loai: "Vàng mỹ nghệ 9999", gia: 1375000,
    nhan: "Mẫu mới", loaiNhan: "moi",
    chatLieu: "Vàng 24K (9999)", nhomChatLieu: "Vàng 24K",
    dinhLuong: "1 phân – 5 phân", boSuuTap: "Tứ Linh Hội Tụ",
    thongSo: "Vàng 9999 · 0,375g (1 phân)", tinhTrang: "san-hang", banChay: 93,
    anh: ANH.tuLinhKimLan
  },
  {
    id: 211, nhom: 'tich-tru',
    ten: "Bạc Trống Đồng Đông Sơn 2026 Ag 999 — 1 Kilo",
    loai: "Bạc mỹ nghệ phiên bản giới hạn", gia: 46500000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "5 lượng – 1 kg", boSuuTap: "Đông Sơn Tụ Bảo",
    thongSo: "Bạc 999 · 1 Kilo · Phiên bản giới hạn 2026", tinhTrang: "dat-truoc", banChay: 96,
    anh: ANH.catBoDeSilver, nenFull: true
  },
  {
    id: 212, nhom: 'tich-tru',
    ten: "Bạc Mỹ Nghệ Con Rồng Cháu Tiên 999 — 5 Lượng",
    loai: "Bạc mỹ nghệ phiên bản giới hạn", gia: 8080000,
    nhan: "Hàng giới hạn", loaiNhan: "gioi-han",
    chatLieu: "Bạc 999", nhomChatLieu: "Bạc",
    dinhLuong: "5 lượng – 1 kg", boSuuTap: "Đông Sơn Tụ Bảo",
    thongSo: "Bạc 999 · 5 lượng · Chế tác giới hạn", tinhTrang: "san-hang", banChay: 92,
    anh: ANH.conRongChauTien
  }
];

/* Dữ liệu biểu đồ giá vàng & bạc quốc tế */
const DU_LIEU_BIEU_DO = {
  vang: {
    gia: '3.796,35 Đô la Mỹ',
    moTa: 'Giá vàng quốc tế giao ngay · Biến động 4 tháng gần nhất',
    phanTram: '▲ +0,65%',
    trucY: ['4.000', '3.850', '3.700', '3.550'],
    diem: [[5,145],[45,132],[85,138],[125,112],[165,120],[205,94],[245,104],[285,78],[325,86],[365,64],[400,70],[430,50]]
  },
  bac: {
    gia: '46,19 Đô la Mỹ',
    moTa: 'Giá bạc quốc tế giao ngay · Biến động 4 tháng gần nhất',
    phanTram: '▲ +0,37%',
    trucY: ['50,0', '47,5', '45,0', '42,5'],
    diem: [[5,155],[45,146],[85,136],[125,142],[165,122],[205,128],[245,106],[285,100],[325,112],[365,86],[400,76],[430,62]]
  }
};

/* Hệ thống 9 cửa hàng Ancarat toàn quốc */
const CUA_HANG = {
  hcm: [
    { ten: 'Trụ sở chính & Cửa hàng Nguyễn Trãi', diaChi: '250 Bis – 261 Nguyễn Trãi, P. Cầu Ông Lãnh, TP. Hồ Chí Minh', gio: '08:30 – 21:00 · Thu đổi & Kiểm định quang phổ', truSo: true },
    { ten: 'Cửa hàng TP. Hồ Chí Minh — Cơ sở 2', diaChi: 'Khu vực trung tâm TP. Hồ Chí Minh (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' },
    { ten: 'Cửa hàng TP. Hồ Chí Minh — Cơ sở 3', diaChi: 'Khu vực TP. Hồ Chí Minh (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' },
    { ten: 'Cửa hàng TP. Hồ Chí Minh — Cơ sở 4', diaChi: 'Khu vực TP. Hồ Chí Minh (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' },
    { ten: 'Cửa hàng TP. Hồ Chí Minh — Cơ sở 5', diaChi: 'Khu vực TP. Hồ Chí Minh (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' }
  ],
  hn: [
    { ten: 'Cửa hàng Hà Nội — Cơ sở 1', diaChi: 'Khu vực trung tâm Hà Nội (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Thu đổi & Kiểm định quang phổ', truSo: true },
    { ten: 'Cửa hàng Hà Nội — Cơ sở 2', diaChi: 'Khu vực Hà Nội (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' },
    { ten: 'Cửa hàng Hà Nội — Cơ sở 3', diaChi: 'Khu vực Hà Nội (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Đường dây nóng: 0902 972 972' }
  ],
  qn: [
    { ten: 'Cửa hàng Quảng Ninh', diaChi: 'Khu vực Quảng Ninh (Điền số nhà chính thức khi triển khai)', gio: '08:30 – 21:00 · Thu đổi & Kiểm định quang phổ', truSo: true }
  ]
};
