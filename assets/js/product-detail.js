/* =======================================================
   LOGIC TRANG CHI TIẾT SẢN PHẨM ANCARAT (ÁNH XẠ POPUP 1-1)
======================================================= */
let spHienTai = null;
let sizeDangChon = '';
const popupDaKhoiTao = {};

/* Ánh xạ 1-1 nghiêm ngặt: mỗi loại sản phẩm chỉ đi với đúng 1 popup */
function layCauHinhSizeVaPopup(sp) {
  const loai = (sp.loai || '').toLowerCase();

  if (loai.includes('nhẫn') || loai.includes('cưới')) {
    return {
      guideType: 'ring',
      label: 'Chọn size nhẫn (Ni chuẩn Ancarat) *',
      guideText: 'Cách đo size nhẫn',
      options: ['Size 8', 'Size 9', 'Size 10', 'Size 11', 'Size 12', 'Size 14', 'Size 16', 'Size 17']
    };
  }

  if (loai.includes('vòng tay') || loai.includes('lắc')) {
    return {
      guideType: 'bracelet',
      label: 'Chọn cỡ cổ tay / Ni vòng *',
      guideText: 'Cách đo size vòng tay',
      options: ['15 cm', '16 cm', '17 cm', '18 cm', 'Ni 52', 'Ni 54', 'Ni 56']
    };
  }

  if (loai.includes('mặt dây')) {
    return {
      guideType: 'necklace',
      label: 'Chọn tùy chọn phối dây *',
      guideText: 'Hướng dẫn chọn dây phối kèm',
      options: ['Chỉ mua mặt dây', 'Kèm dây 42 cm', 'Kèm dây 45 cm', 'Kèm dây 50 cm']
    };
  }

  if (loai.includes('dây chuyền') || loai.includes('vòng cổ') || loai.includes('kiềng')) {
    return {
      guideType: 'necklace',
      label: 'Chọn độ dài dây chuyền *',
      guideText: 'Hướng dẫn chọn dây chuyền',
      options: ['40 cm', '42 cm', '45 cm', '50 cm', '55 cm', '60 cm']
    };
  }

  if (loai.includes('charm') || loai.includes('bồ đề')) {
    return {
      guideType: 'charm',
      label: 'Chọn quy cách phối vòng *',
      guideText: 'Hướng dẫn mix vòng & charm',
      options: ['Mua charm rời', 'Dây tết đỏ', 'Dây tết đen', 'Vòng đá 6mm', 'Vòng đá 8mm']
    };
  }

  if (sp.nhom === 'tich-tru') {
    return {
      guideType: null,
      label: 'Quy cách giao nhận tiêu chuẩn',
      guideText: '',
      options: ['Ép vỉ kiểm định Ancarat', 'Kèm hộp trưng bày']
    };
  }

  if (sp.nhom === 'qua-tang') {
    return {
      guideType: null,
      label: 'Quy cách đóng gói quà tặng',
      guideText: '',
      options: ['Hộp quà tiêu chuẩn', 'Hộp nhung đỏ + Thiệp chúc']
    };
  }

  return {
    guideType: null,
    label: '',
    guideText: '',
    options: []
  };
}

function taoMaSku(sp) {
  const prefix = sp.nhom === 'tich-tru' ? 'TT' : (sp.nhom === 'qua-tang' ? 'QT' : 'TS');
  return `ANC-${prefix}-${String(sp.id).padStart(3, '0')}`;
}

/* Chỉ lấy ảnh sản phẩm thật (tuyệt đối không nhồi ảnh túi hồng lạc tông) */
function taoDanhSachAnhGallery(sp) {
  const list = [{ src: sp.anh, full: Boolean(sp.nenFull), alt: sp.ten }];
  if (sp.anhPhu && sp.anhPhu !== sp.anh) {
    list.push({ src: sp.anhPhu, full: !sp.anhPhuContain, alt: `Góc nhìn khác ${sp.ten}` });
  }
  return list;
}

function chonAnhGallery(src, isFull, btn) {
  const mainImg = document.getElementById('anhChinhChiTiet');
  if (!mainImg) return;
  mainImg.src = src;
  mainImg.classList.toggle('anh-full', Boolean(isFull));
  document.querySelectorAll('.nut-thumb-sp').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
}

function moXemAnhLon() {
  const mainImg = document.getElementById('anhChinhChiTiet');
  const modal = document.getElementById('modalXemAnh');
  const bigImg = document.getElementById('anhPhongTo');
  if (!mainImg || !modal || !bigImg) return;
  bigImg.src = mainImg.src;
  modal.hidden = false;
}

function dongXemAnhLon() {
  const modal = document.getElementById('modalXemAnh');
  if (modal) modal.hidden = true;
}

function chonSizeChiTiet(val, btn) {
  sizeDangChon = val;
  document.querySelectorAll('.nut-size-ct').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
}

function doiSoLuongCt(delta) {
  const inp = document.getElementById('soLuongCt');
  if (!inp) return;
  inp.value = Math.max(1, Math.min(50, (parseInt(inp.value, 10) || 1) + delta));
}

function themChiTietVaoGio() {
  if (!spHienTai || typeof themVaoGio !== 'function') return;
  const sl = Math.max(1, parseInt(document.getElementById('soLuongCt')?.value, 10) || 1);
  themVaoGio(spHienTai.id, null, sl, sizeDangChon);
}

function muaNgayChiTiet() {
  if (!spHienTai || typeof muaNgay !== 'function') return;
  muaNgay(spHienTai.id, null);
}

/* =======================================================
   CỬA HÀNG CÒN HÀNG
======================================================= */
function capNhatDanhSachCuaHangCt() {
  const kv = document.getElementById('chonKhuVucCt')?.value || 'hcm';
  const select = document.getElementById('chonCuaHangCt');
  if (!select || typeof CUA_HANG === 'undefined') return;
  const ds = CUA_HANG[kv] || [];
  select.innerHTML = ds.map((ch, idx) => `<option value="${idx}">${ch.ten}</option>`).join('');
  capNhatDiaChiCuaHangCt();
}

function capNhatDiaChiCuaHangCt() {
  const kv = document.getElementById('chonKhuVucCt')?.value || 'hcm';
  const idx = parseInt(document.getElementById('chonCuaHangCt')?.value || '0', 10);
  const ch = (CUA_HANG[kv] || [])[idx];
  const el = document.getElementById('diaChiChCt');
  if (el && ch) el.textContent = ch.diaChi;
}

function datGiuHangTaiCuaHang() {
  const kv = document.getElementById('chonKhuVucCt')?.value || 'hcm';
  const idx = parseInt(document.getElementById('chonCuaHangCt')?.value || '0', 10);
  const ch = (CUA_HANG[kv] || [])[idx];
  if (typeof hienThongBao === 'function') {
    hienThongBao(`Đã giữ mẫu (${sizeDangChon || 'Tiêu chuẩn'}) tại ${ch ? ch.ten : 'cửa hàng Ancarat'}`);
  }
}

/* =======================================================
   TABS & MÔ TẢ CHUẨN NGỮ CẢNH TỪNG DÒNG SẢN PHẨM
======================================================= */
function chonTabChiTiet(panelName, btn) {
  document.querySelectorAll('.thanh-tab-ct button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  document.querySelectorAll('.panel-tab-ct').forEach(p => {
    p.classList.toggle('dang-mo', p.dataset.panel === panelName);
  });
}

function taoThongSoVaMoTaTheoLoai(sp, tenNhom) {
  const loai = (sp.loai || '').toLowerCase();
  const baseRows = [
    ['Thương hiệu', 'ANCARAT'],
    ['Dòng hàng', `${tenNhom} · ${sp.loai}`],
    ['Mã sản phẩm (SKU)', taoMaSku(sp)],
    ['Chất liệu & Hàm lượng', sp.chatLieu],
    ['Trọng lượng tham khảo', sp.thongSo]
  ];

  let extraRows = [];
  let narrative = '';
  let bullets = [];
  let faqs = [];

  if (loai.includes('nhẫn') || loai.includes('cưới')) {
    extraRows = [
      ['Độ tuổi chất liệu', sp.chatLieu.includes('9999') ? 'Vàng 24K chuẩn 9999' : 'Vàng 18K chuẩn 750'],
      ['Ngũ hành phù hợp', sp.menh?.join(', ') || 'Phù hợp mọi bản mệnh'],
      ['Hỗ trợ chọn size', 'Đo ni chuẩn xưởng Ancarat (Size 5 – 25)']
    ];
    narrative = `<p><strong>${sp.ten}</strong> được hoàn thiện tỉ mỉ ở từng đường cắt và ổ chấu, ôm êm ngón tay khi đeo hằng ngày lẫn trong những dịp trọng đại.</p>`;
    bullets = [
      'Kiểm định hàm lượng bằng máy quang phổ trực tiếp tại cửa hàng.',
      'Hỗ trợ đo ni nhẫn chuẩn xưởng và chỉnh kích thước nhẹ miễn phí.',
      'Bảo hành làm sáng siêu âm, kiểm tra chấu đá trọn đời.'
    ];
    faqs = [
      ['Làm sao để đo đúng size nhẫn khi đặt online?', 'Nhấn vào nút "Cách đo size nhẫn" ngay cạnh mục chọn size để ước lượng nhanh theo dáng tay hoặc đo chính xác bằng giấy/nhẫn có sẵn.'],
      ['Nhẫn bản dày và nhẫn mảnh chọn size có khác nhau không?', 'Với nhẫn bản dày trên 4mm, bạn nên tăng thêm +1 size so với nhẫn mảnh để đeo thoáng tay cả ngày.']
    ];
  } else if (loai.includes('vòng tay') || loai.includes('lắc')) {
    extraRows = [
      ['Kiểu dáng', loai.includes('lắc') ? 'Lắc tay chế tác khớp nối linh hoạt' : 'Vòng tay phối dáng ôm cổ tay'],
      ['Ngũ hành phù hợp', sp.menh?.join(', ') || 'Phù hợp mọi bản mệnh'],
      ['Cỡ tay khuyến nghị', '14 cm – 19 cm (Ni 50 – 62)']
    ];
    narrative = `<p><strong>${sp.ten}</strong> mang lại cảm giác vừa vặn, uyển chuyển trên cổ tay cùng độ bóng bền đẹp theo thời gian.</p>`;
    bullets = [
      'Khóa gài và mắt nối gia công chắc chắn, an toàn khi vận động hằng ngày.',
      'Tặng kèm hướng dẫn đo chu vi cổ tay / khớp bàn tay chuẩn form người Việt.',
      'Làm sáng và kiểm tra khóa gài miễn phí trọn đời tại 9 cửa hàng.'
    ];
    faqs = [
      ['Đo cổ tay thế nào để vòng tay đeo vừa không bị cấn?', 'Nhấn "Cách đo size vòng tay" ngay phía trên để chọn độ rủ ôm (+1cm) hoặc thoải mái (+2cm) theo đúng chu vi cổ tay hoặc ni vòng cứng.'],
      ['Vòng dây tết có điều chỉnh được kích thước không?', 'Các mẫu vòng dây tết rút tại Ancarat có thể tăng giảm linh hoạt vừa vặn hầu hết cỡ tay.']
    ];
  } else if (loai.includes('mặt dây') || loai.includes('dây chuyền') || loai.includes('vòng cổ') || loai.includes('kiềng')) {
    extraRows = [
      ['Phân loại', loai.includes('mặt dây') ? 'Mặt dây chuyền (có thể phối dây riêng)' : 'Dây chuyền / Vòng cổ hoàn chỉnh'],
      ['Độ dài phối khuyên dùng', '42 cm – 45 cm (ngang xương quai xanh) hoặc 50 cm'],
      ['Ngũ hành phù hợp', sp.menh?.join(', ') || 'Phù hợp mọi bản mệnh']
    ];
    narrative = `<p><strong>${sp.ten}</strong> tôn lên nét thanh thoát vùng cổ với ánh kim sắc nét (${sp.thongSo}), dễ dàng kết hợp nhiều kiểu trang phục từ công sở đến dự tiệc.</p>`;
    bullets = [
      'Móc treo mặt dây và khóa dây chuyền gia công cứng cáp, chịu lực tốt.',
      'Hỗ trợ xem trước điểm rơi thực tế theo vóc dáng và kiểu cổ áo qua công cụ hướng dẫn chọn dây chuyền.',
      'Thu đổi và làm mới bề mặt minh bạch tại hệ thống 9 cửa hàng.'
    ];
    faqs = [
      ['Nên chọn dây chuyền dài bao nhiêu cm khi đeo cùng mặt dây?', 'Độ dài 42 cm – 45 cm là đẹp nhất cho đa số vóc dáng nữ (rơi ngay dưới xương quai xanh 2–3cm). Bạn có thể bấm "Hướng dẫn chọn dây phối kèm" để xem mô phỏng trực quan theo từng kiểu cổ áo.'],
      ['Có thể mua mặt dây rời để phối với dây chuyền có sẵn ở nhà không?', 'Có, bạn chỉ cần chọn tùy chọn "Chỉ mua mặt dây" trước khi thêm vào giỏ hàng.']
    ];
  } else if (loai.includes('charm') || loai.includes('bồ đề')) {
    extraRows = [
      ['Công nghệ chế tác', 'Đúc rỗng / 3D sắc nét chuẩn hàm lượng'],
      ['Quy cách phối', 'Dây tết thủ công hoặc vòng đá phong thủy 6mm – 8mm'],
      ['Ngũ hành hợp mệnh', sp.menh?.join(', ') || 'Phù hợp mọi bản mệnh']
    ];
    narrative = `<p><strong>${sp.ten}</strong> được tạo hình biểu tượng tài lộc – bình an sắc sảo, linh hoạt phối làm charm dây tết hoặc điểm nhấn trung tâm trên vòng đá tự nhiên.</p>`;
    bullets = [
      'Khuyên xỏ charm thiết kế mượt cạnh, bảo vệ dây tết và vòng đá khi đeo lâu.',
      'Hỗ trợ phối màu dây & hạt đá theo năm sinh Âm lịch (Can Chi – Nạp Âm) ngay tại trang.',
      'Miễn phí tét lại dây chỉ phong thủy trọn đời tại tất cả chi nhánh Ancarat.'
    ];
    faqs = [
      ['Nên phối charm với dây tết hay vòng đá kích cỡ nào?', 'Bấm "Hướng dẫn mix vòng & charm" ở trên để nhập năm sinh, xem màu sắc tương sinh và thử phối trực quan giữa hạt 6mm, 8mm hoặc dây tết.'],
      ['Khi mua kèm dây tết có được thắt sẵn theo cỡ tay không?', 'Ancarat thắt sẵn nút rút hoặc đúng chu vi cổ tay bạn yêu cầu hoàn toàn miễn phí.']
    ];
  } else if (sp.nhom === 'tich-tru') {
    extraRows = [
      ['Quy cách đóng gói', 'Ép vỉ bảo vệ kèm tem xác thực nguồn gốc'],
      ['Định lượng', sp.dinhLuong || sp.thongSo],
      ['Tính thanh khoản', 'Thu mua & kiểm định quang phổ trực tiếp']
    ];
    narrative = `<p><strong>${sp.ten}</strong> là dòng kim loại quý tích trữ tiêu chuẩn của Ancarat, minh bạch tuổi vàng/bạc và giá thu mua – bán ra cập nhật liên tục theo thị trường.</p>`;
    bullets = [
      'Cam kết chuẩn hàm lượng, có mã xác thực và hóa đơn đầy đủ.',
      'Giao dịch thu mua – thu đổi nhanh gọn trực tiếp tại hệ thống 9 cửa hàng.',
      'Theo dõi biến động giá từng ngày tại trang Biểu Đồ Giá Vàng - Bạc.'
    ];
    faqs = [
      ['Sản phẩm tích trữ Ancarat thu mua lại như thế nào?', 'Ancarat thu mua lại trực tiếp theo giá niêm yết công khai trên website tại toàn bộ hệ thống cửa hàng sau khi kiểm tra tem vỉ và quét quang phổ.'],
      ['Có nên giữ nguyên lớp vỉ ép khi bảo quản không?', 'Nên giữ nguyên vỉ bảo vệ và tem xác thực để tối ưu giá thu mua và thuận tiện khi giao dịch.']
    ];
  } else {
    extraRows = [
      ['Dịp biếu tặng phù hợp', sp.dipTang || sp.qua || 'Quà tặng & Sử dụng hằng ngày'],
      ['Ngũ hành phù hợp', sp.menh?.join(', ') || 'Phù hợp mọi bản mệnh'],
      ['Tình trạng', sp.tinhTrang === 'dat-truoc' ? 'Đặt chế tác (7–10 ngày)' : 'Sẵn hàng giao nhanh']
    ];
    narrative = `<p><strong>${sp.ten}</strong> kết hợp hài hòa giữa giá trị thẩm mỹ và chất liệu quý giá (${sp.thongSo}), phù hợp làm quà tặng ý nghĩa hoặc sử dụng lâu dài.</p>`;
    bullets = [
      'Đóng gói sang trọng kèm giấy đảm bảo hàm lượng từ Ancarat.',
      'Hỗ trợ ghi thiệp chúc mừng theo yêu cầu khi đặt làm quà tặng.',
      'Chính sách bảo hành làm sáng và hậu mãi minh bạch trọn đời.'
    ];
    faqs = [
      ['Sản phẩm mua làm quà tặng có kèm hộp và túi chính hãng không?', 'Tất cả sản phẩm Ancarat đều được đóng gói kèm hộp đựng trang trọng, túi giấy và giấy đảm bảo đầy đủ.'],
      ['Thời gian giao hàng khu vực nội thành mất bao lâu?', 'Đơn hàng sẵn có tại TP.HCM, Hà Nội và Quảng Ninh được hỗ trợ giao nhanh trong ngày.']
    ];
  }

  return {
    specs: [...baseRows, ...extraRows],
    narrative: `${narrative}<ul>${bullets.map(b => `<li>${b}</li>`).join('')}</ul>`,
    faqs: faqs.map(([q, a], idx) => `<details ${idx === 0 ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')
  };
}

/* =======================================================
   POPUP MODAL — MỞ ĐÚNG 1 MODULE TƯƠNG ỨNG DUY NHẤT
======================================================= */
function moPopupHuongDan(type) {
  if (!type) return;
  const guides = window.AncaratPopupGuides;
  const overlay = document.getElementById('lopPhuPopupHd');
  const modal = document.getElementById('khungModalPopupHd');
  const container = document.getElementById('vungChuaPopupHd');
  if (!guides || !overlay || !modal || !container) return;

  if (container.dataset.currentType !== type) {
    container.innerHTML = guides.HTML_MAP[type] || '';
    container.dataset.currentType = type;
    if (typeof guides.INIT_MAP[type] === 'function') {
      guides.INIT_MAP[type]();
    }
    popupDaKhoiTao[type] = true;
  }

  overlay.hidden = false;
  modal.hidden = false;
  modal.scrollTop = 0;
}

function dongPopupHuongDan() {
  const overlay = document.getElementById('lopPhuPopupHd');
  const modal = document.getElementById('khungModalPopupHd');
  if (overlay) overlay.hidden = true;
  if (modal) modal.hidden = true;
}

/* =======================================================
   KHỞI TẠO TRANG CHI TIẾT THEO ?id=...
======================================================= */
function taiSanPhamChiTiet() {
  if (typeof SAN_PHAM === 'undefined' || SAN_PHAM.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = parseInt(params.get('id'), 10);
  const sp = SAN_PHAM.find(item => item.id === idParam) || SAN_PHAM.find(item => item.loai === 'Nhẫn') || SAN_PHAM[0];
  spHienTai = sp;

  document.title = `${sp.ten} — ANCARAT`;

  const trangNhom = sp.nhom === 'tich-tru' ? 'tich-tru.html' : (sp.nhom === 'qua-tang' ? 'qua-tang.html' : 'san-pham.html');
  const tenNhom = sp.nhom === 'tich-tru' ? 'Tích Trữ' : (sp.nhom === 'qua-tang' ? 'Quà Tặng & Mỹ Nghệ' : 'Trang Sức');

  document.getElementById('duongDanChiTiet').innerHTML = `
    <a href="index.html">Trang chủ</a>
    <span>/</span>
    <a href="${trangNhom}">${tenNhom}</a>
    <span>/</span>
    <a href="${trangNhom}?loai=${encodeURIComponent(sp.loai)}">${sp.loai}</a>
    <span>/</span>
    <strong>${sp.ten}</strong>
  `;

  // Gallery thông minh: chỉ hiển thị cột thumb khi có >= 2 ảnh thật
  const gallery = taoDanhSachAnhGallery(sp);
  const boGallery = document.getElementById('boGallerySp');
  const thumbCol = document.getElementById('cotAnhNho');
  const nhieuAnh = gallery.length > 1;
  boGallery.classList.toggle('mot-anh', !nhieuAnh);
  thumbCol.hidden = !nhieuAnh;

  if (nhieuAnh) {
    thumbCol.innerHTML = gallery.map((g, idx) => `
      <button type="button" class="nut-thumb-sp ${idx === 0 ? 'dang-chon' : ''}"
        onclick="chonAnhGallery('${g.src}', ${g.full}, this)" aria-label="Ảnh ${idx + 1}">
        <img src="${g.src}" alt="${g.alt}" />
      </button>
    `).join('');
  } else {
    thumbCol.innerHTML = '';
  }
  chonAnhGallery(gallery[0].src, gallery[0].full, thumbCol.querySelector('.nut-thumb-sp'));

  // Meta & Yêu thích
  const nhanEl = document.getElementById('nhanChiTietSp');
  if (sp.nhan) {
    nhanEl.textContent = sp.nhan;
    nhanEl.hidden = false;
  } else {
    nhanEl.hidden = true;
  }

  const btnLuu = document.getElementById('nutLuuChiTiet');
  const daThich = typeof layDanhSachYeuThich === 'function' && layDanhSachYeuThich().has(sp.id);
  btnLuu.classList.toggle('da-thich', daThich);
  btnLuu.dataset.spId = sp.id;
  btnLuu.setAttribute('onclick', `chuyenYeuThich(${sp.id}, this, event)`);

  document.getElementById('maSkuSp').textContent = `Mã: ${taoMaSku(sp)} · ${sp.loai}`;
  document.getElementById('trangThaiKhoSp').textContent = sp.tinhTrang === 'dat-truoc' ? 'Đặt chế tác' : 'Sẵn hàng';
  document.getElementById('tenChiTietSp').textContent = sp.ten;
  document.getElementById('thongSoTomTat').textContent = `${sp.thongSo} · ${sp.chatLieu}`;

  // Giá
  let giaHtml = `<span class="gia-chinh-ct">${dinhDangTien(sp.gia)}</span>`;
  if (sp.giaGoc && sp.giaGoc > sp.gia) {
    const pct = Math.round((1 - sp.gia / sp.giaGoc) * 100);
    giaHtml += `<span class="gia-goc-ct">${dinhDangTien(sp.giaGoc)}</span><span class="nhan-giam-gia">-${pct}%</span>`;
  }
  document.getElementById('khungGiaChiTiet').innerHTML = giaHtml;

  const laKimLoaiQuy = sp.nhom === 'tich-tru' || (sp.nhomChatLieu || '').includes('Vàng 24K') || (sp.nhomChatLieu || '').includes('Bạc');
  document.getElementById('dongThamKhaoGia').hidden = !laKimLoaiQuy;

  // Gom đơn
  const gomEl = document.getElementById('hopGomDonCt');
  const nutMuaEl = document.getElementById('nutMuaNgayCt');
  if (sp.gomDon) {
    const coc = Math.round(sp.gia * 0.3);
    gomEl.innerHTML = `<strong>Gom đơn mở xưởng (Khóa giá vàng hôm nay):</strong> Đã có <strong>${sp.gomDon.daDat}/${sp.gomDon.mucTieu} suất</strong> · Còn <strong>${sp.gomDon.ngayConLai} ngày</strong>. Cọc 30% (<strong>${dinhDangTien(coc)}</strong>).`;
    gomEl.hidden = false;
    nutMuaEl.textContent = 'Đặt cọc gom đơn';
  } else {
    gomEl.hidden = true;
    nutMuaEl.textContent = sp.tinhTrang === 'dat-truoc' ? 'Đặt chế tác' : 'Mua ngay';
  }

  // Size & 1 Popup duy nhất tương ứng loại sản phẩm
  const cfg = layCauHinhSizeVaPopup(sp);
  window.HUONG_DAN_CHINH_TYPE = cfg.guideType;

  const khoiSizeEl = document.getElementById('khoiChonSizeCt');
  const nutHdChinh = document.getElementById('nutMoHuongDanChinh');

  if (cfg.options.length > 0) {
    khoiSizeEl.hidden = false;
    document.getElementById('nhanChonSize').textContent = cfg.label;
    sizeDangChon = cfg.options[0];
    document.getElementById('danhSachSizeCt').innerHTML = cfg.options.map((opt, idx) => `
      <button type="button" class="nut-size-ct ${idx === 0 ? 'dang-chon' : ''}"
        onclick="chonSizeChiTiet('${opt}', this)">${opt}</button>
    `).join('');

    if (cfg.guideType) {
      document.getElementById('chuNutHuongDan').textContent = cfg.guideText;
      nutHdChinh.setAttribute('onclick', `moPopupHuongDan('${cfg.guideType}')`);
      nutHdChinh.hidden = false;
    } else {
      nutHdChinh.hidden = true;
    }
  } else {
    khoiSizeEl.hidden = true;
    sizeDangChon = '';
    nutHdChinh.hidden = true;
  }

  // Thông số & Mô tả đúng loại sản phẩm
  const details = taoThongSoVaMoTaTheoLoai(sp, tenNhom);
  document.getElementById('bangThongSoSp').innerHTML = details.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  document.getElementById('doanMoTaSp').innerHTML = details.narrative;
  document.getElementById('danhSachFaqCt').innerHTML = details.faqs;

  // Sản phẩm tương tự
  const tuongTu = SAN_PHAM.filter(item => item.id !== sp.id && (item.loai === sp.loai || item.nhom === sp.nhom)).slice(0, 4);
  document.getElementById('luoiSanPhamTuongTu').innerHTML = tuongTu.map(taoTheSanPham).join('');
  document.getElementById('linkXemThemTuongTu').href = `${trangNhom}?loai=${encodeURIComponent(sp.loai)}`;

  capNhatDanhSachCuaHangCt();
}

document.addEventListener('DOMContentLoaded', () => {
  taiSanPhamChiTiet();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      dongPopupHuongDan();
      dongXemAnhLon();
    }
  });
});
