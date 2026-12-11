/* =======================================================
   CHỨC NĂNG DÙNG CHUNG TOÀN TRANG (HEADER, MENU, GIỎ HÀNG, MUA NHANH)
======================================================== */
const KHOA_LUU_YEU_THICH = 'ancarat_yeu_thich';
const KHOA_LUU_GIO_HANG = 'ancarat_gio_hang';
const boNhoYeuThichTam = new Set();
let boNhoGioHangTam = [];
let boDemThongBao = null;

function capNhatChieuCaoHeader() {
  const header = document.querySelector('.dau-trang');
  if (!header) return;
  document.documentElement.style.setProperty('--chieu-cao-header', header.offsetHeight + 'px');
}

function boDauTiengViet(chuoi) {
  return String(chuoi || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function layDanhSachYeuThich() {
  try {
    const raw = localStorage.getItem(KHOA_LUU_YEU_THICH);
    if (!raw) return new Set(boNhoYeuThichTam);
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set(boNhoYeuThichTam);
  }
}

function luuDanhSachYeuThich(tapIds) {
  boNhoYeuThichTam.clear();
  tapIds.forEach(id => boNhoYeuThichTam.add(id));
  try {
    localStorage.setItem(KHOA_LUU_YEU_THICH, JSON.stringify(Array.from(tapIds)));
  } catch (e) {
    // Bỏ qua nếu trình duyệt chặn localStorage ở chế độ file://
  }
}

function chuyenYeuThich(id, btn, event) {
  if (event) event.stopPropagation();
  const tapIds = layDanhSachYeuThich();
  const dangThich = !tapIds.has(id);
  if (dangThich) {
    tapIds.add(id);
  } else {
    tapIds.delete(id);
  }
  luuDanhSachYeuThich(tapIds);

  document.querySelectorAll(`.nut-luu-sp[data-sp-id="${id}"]`).forEach(el => {
    el.classList.toggle('da-thich', dangThich);
    el.setAttribute('aria-pressed', dangThich ? 'true' : 'false');
  });
  if (btn && !btn.hasAttribute('data-sp-id')) {
    btn.classList.toggle('da-thich', dangThich);
    btn.setAttribute('aria-pressed', dangThich ? 'true' : 'false');
  }
  hienThongBao(dangThich ? 'Đã lưu sản phẩm vào danh sách yêu thích' : 'Đã bỏ lưu sản phẩm');
}

function dinhDangTien(so) {
  return Number(so || 0).toLocaleString('vi-VN') + ' đ';
}

function taoGiaHtml(sp) {
  if (sp.giaGoc && sp.giaGoc > sp.gia) {
    const phanTram = Math.round((1 - sp.gia / sp.giaGoc) * 100);
    return `
      <div class="hang-gia-sp so-thang-hang">
        <span class="gia-sp">${dinhDangTien(sp.gia)}</span>
        <span class="gia-goc">${dinhDangTien(sp.giaGoc)}</span>
        <span class="nhan-giam-gia">-${phanTram}%</span>
      </div>
    `;
  }
  return `
    <div class="hang-gia-sp so-thang-hang">
      <span class="gia-sp">${dinhDangTien(sp.gia)}</span>
    </div>
  `;
}

function taoHanhDongHtml(sp) {
  const datTruoc = sp.tinhTrang === 'dat-truoc';
  const nhanNutChinh = sp.gomDon ? 'Đặt cọc gom đơn' : (datTruoc ? 'Đặt trước' : 'Mua ngay');
  const lopNutChinh = datTruoc ? 'nut-mua-ngay nut-dat-truoc' : 'nut-mua-ngay';
  return `
    <div class="hanh-dong-sp">
      <button type="button" class="${lopNutChinh}" onclick="muaNgay(${sp.id}, event)">${nhanNutChinh}</button>
      <button type="button" class="nut-them-gio" onclick="themVaoGio(${sp.id}, event)" title="Thêm vào giỏ hàng">+ Giỏ</button>
    </div>
  `;
}

function taoTheSanPham(sp) {
  const tapIds = layDanhSachYeuThich();
  const daThich = tapIds.has(sp.id);
  const lopAnhChinh = sp.nenFull ? 'anh-chinh anh-chinh-full' : 'anh-chinh';
  const coAnhPhu = Boolean(sp.anhPhu);
  const lopThe = coAnhPhu ? 'the-san-pham co-anh-phu' : 'the-san-pham';
  const lopAnhPhu = sp.anhPhuContain ? 'anh-deo-mau anh-phu-contain' : 'anh-deo-mau';
  const anhPhuHtml = coAnhPhu
    ? `<img class="${lopAnhPhu}" src="${sp.anhPhu}" alt="Góc nhìn khác ${sp.ten}" loading="lazy" />`
    : '';
  const nhanHtml = sp.nhan
    ? `<span class="nhan-sp ${sp.loaiNhan || ''}">${sp.nhan}</span>`
    : '';

  let trangThaiHtml = `<div class="thuoc-tinh-sp">Sẵn hàng · Giao nhanh</div>`;
  if (sp.gomDon) {
    const tyLe = Math.min(100, Math.round((sp.gomDon.daDat / sp.gomDon.mucTieu) * 100));
    trangThaiHtml = `
      <div class="tien-do-gom-don">
        <div class="thuoc-tinh-sp dat-truoc">Gom mẻ: ${sp.gomDon.daDat}/${sp.gomDon.mucTieu} suất · Còn ${sp.gomDon.ngayConLai} ngày</div>
        <div class="thanh-tien-do-gom"><span style="width:${tyLe}%"></span></div>
      </div>
    `;
  } else if (sp.tinhTrang === 'dat-truoc') {
    trangThaiHtml = `<div class="thuoc-tinh-sp dat-truoc">Đặt chế tác · 7–10 ngày</div>`;
  }

  return `
    <article class="${lopThe}">
      <div class="khung-anh-sp">
        ${nhanHtml}
        <button type="button" class="nut-luu-sp ${daThich ? 'da-thich' : ''}" data-sp-id="${sp.id}" aria-pressed="${daThich}" onclick="chuyenYeuThich(${sp.id}, this, event)" title="Lưu sản phẩm yêu thích">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <a href="chi-tiet-san-pham.html?id=${sp.id}" class="lien-ket-anh-sp" title="Xem chi tiết ${sp.ten}">
          <img class="${lopAnhChinh}" src="${sp.anh}" alt="${sp.ten}" loading="lazy" />
          ${anhPhuHtml}
        </a>
      </div>
      <div class="thong-tin-sp">
        <h3 class="ten-sp"><a href="chi-tiet-san-pham.html?id=${sp.id}">${sp.ten}</a></h3>
        <div class="thong-so-sp">${sp.thongSo}</div>
        ${trangThaiHtml}
        ${taoGiaHtml(sp)}
        ${taoHanhDongHtml(sp)}
      </div>
    </article>
  `;
}

function taoTheSanPhamGon(sp) {
  const nhanHtml = sp.nhan
    ? `<span class="nhan-sp ${sp.loaiNhan || ''}">${sp.nhan}</span>`
    : '';
  return `
    <article class="the-sp-gon">
      <div class="anh-sp-gon">
        ${nhanHtml}
        <a href="chi-tiet-san-pham.html?id=${sp.id}" class="lien-ket-anh-sp" title="Xem chi tiết ${sp.ten}">
          <img src="${sp.anh}" alt="${sp.ten}" loading="lazy" />
        </a>
      </div>
      <h4 class="ten-sp-gon"><a href="chi-tiet-san-pham.html?id=${sp.id}">${sp.ten}</a></h4>
      <div class="gia-sp-gon so-thang-hang">${dinhDangTien(sp.gia)}</div>
      ${taoHanhDongHtml(sp)}
    </article>
  `;
}

/* =======================================================
   GIỎ HÀNG & MUA NHANH / ĐẶT CỌC GOM ĐƠN DEMO
======================================================== */
function layGioHang() {
  try {
    const raw = localStorage.getItem(KHOA_LUU_GIO_HANG);
    if (!raw) return [...boNhoGioHangTam];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [...boNhoGioHangTam];
  }
}

function luuGioHang(ds) {
  boNhoGioHangTam = [...ds];
  try {
    localStorage.setItem(KHOA_LUU_GIO_HANG, JSON.stringify(ds));
  } catch (e) {
    // Bỏ qua khi bị chặn localStorage ở file://
  }
  capNhatHuyHieuGioHang();
}

function capNhatHuyHieuGioHang() {
  const ds = layGioHang();
  const tongSl = ds.reduce((sum, item) => sum + (item.soLuong || 1), 0);
  document.querySelectorAll('#demGioHang').forEach(el => {
    el.textContent = tongSl;
  });
}

function hienThongBao(noiDung) {
  const el = document.getElementById('thongBaoNhanh');
  if (!el) return;
  el.textContent = noiDung;
  el.classList.add('hien');
  if (boDemThongBao) clearTimeout(boDemThongBao);
  boDemThongBao = setTimeout(() => {
    el.classList.remove('hien');
  }, 2400);
}

function themVaoGio(id, event, soLuong = 1, ghiChu = '') {
  if (event) event.stopPropagation();
  const sp = SAN_PHAM.find(item => item.id === id);
  if (!sp) return;
  const ds = layGioHang();
  const hienCo = ds.find(item => item.id === id && (item.ghiChu || '') === (ghiChu || ''));
  const themSl = Math.max(1, parseInt(soLuong, 10) || 1);
  if (hienCo) {
    hienCo.soLuong += themSl;
  } else {
    ds.push({ id, soLuong: themSl, ghiChu: ghiChu || '' });
  }
  luuGioHang(ds);
  veGioHang();
  const nhanPhu = ghiChu ? ` (${ghiChu})` : '';
  hienThongBao(`Đã thêm "${sp.ten}"${nhanPhu} vào giỏ hàng`);
}

function capNhatSoLuongGio(id, delta, ghiChu = '') {
  const ds = layGioHang();
  const idx = ds.findIndex(item => item.id === id && (item.ghiChu || '') === (ghiChu || ''));
  if (idx === -1) return;
  ds[idx].soLuong += delta;
  if (ds[idx].soLuong <= 0) {
    ds.splice(idx, 1);
  }
  luuGioHang(ds);
  veGioHang();
}

function xoaKhoiGio(id, ghiChu = '') {
  const ds = layGioHang().filter(item => !(item.id === id && (item.ghiChu || '') === (ghiChu || '')));
  luuGioHang(ds);
  veGioHang();
}

function veGioHang() {
  const thanEl = document.getElementById('thanGioHang');
  const tongEl = document.getElementById('tongTienGioHang');
  if (!thanEl || !tongEl) return;

  const ds = layGioHang();
  let tongTien = 0;
  if (ds.length === 0) {
    thanEl.innerHTML = `<div class="gio-hang-trong">Giỏ hàng của bạn đang trống.<br />Hãy chọn sản phẩm trang sức, quà tặng hoặc tích trữ để thêm vào giỏ.</div>`;
    tongEl.textContent = '0 đ';
    return;
  }

  thanEl.innerHTML = ds.map(item => {
    const sp = SAN_PHAM.find(p => p.id === item.id);
    if (!sp) return '';
    tongTien += sp.gia * item.soLuong;
    const ghiChuEsc = String(item.ghiChu || '').replace(/'/g, "\\'");
    const ghiChuHtml = item.ghiChu ? `<div style="font-size:11px;color:#555555;margin-bottom:2px;">Phiên bản: ${item.ghiChu}</div>` : '';
    return `
      <div class="muc-gio-hang">
        <img src="${sp.anh}" alt="${sp.ten}" />
        <div>
          <div class="ten-muc-gio"><a href="chi-tiet-san-pham.html?id=${sp.id}">${sp.ten}</a></div>
          ${ghiChuHtml}
          <div class="gia-muc-gio so-thang-hang">${dinhDangTien(sp.gia)}</div>
          <div class="dieu-khien-sl">
            <div class="nhom-nut-sl">
              <button type="button" onclick="capNhatSoLuongGio(${sp.id}, -1, '${ghiChuEsc}')" aria-label="Giảm">−</button>
              <span>${item.soLuong}</span>
              <button type="button" onclick="capNhatSoLuongGio(${sp.id}, 1, '${ghiChuEsc}')" aria-label="Tăng">+</button>
            </div>
            <button type="button" class="nut-xoa-muc-gio" onclick="xoaKhoiGio(${sp.id}, '${ghiChuEsc}')">Xóa</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  tongEl.textContent = dinhDangTien(tongTien);
}

function moGioHang() {
  dongHopThoaiDatNhanh();
  veGioHang();
  const overlay = document.getElementById('lopPhuChung');
  const drawer = document.getElementById('nganKeoGioHang');
  if (overlay) overlay.classList.add('dang-mo');
  if (drawer) drawer.classList.add('dang-mo');
}

function dongGioHang() {
  const overlay = document.getElementById('lopPhuChung');
  const drawer = document.getElementById('nganKeoGioHang');
  if (overlay) overlay.classList.remove('dang-mo');
  if (drawer) drawer.classList.remove('dang-mo');
}

function muaNgay(id, event) {
  if (event) event.stopPropagation();
  const sp = SAN_PHAM.find(item => item.id === id);
  if (!sp) return;

  const thanEl = document.getElementById('noiDungDatNhanh');
  const tieuDeEl = document.getElementById('tieuDeDatNhanh');
  if (!thanEl || !tieuDeEl) return;

  const laGomDon = Boolean(sp.gomDon);
  tieuDeEl.textContent = laGomDon
    ? 'Đặt Cọc Gom Đơn Mở Xưởng'
    : (sp.tinhTrang === 'dat-truoc' ? 'Đặt Chế Tác Trước' : 'Đặt Mua Nhanh Sản Phẩm');

  const tienCoc = Math.round(sp.gia * 0.3);
  const goiY = laGomDon
    ? `<div class="goi-y-gom-don"><strong>Cơ chế Gom Đơn Mở Mẻ (Chốt giá vàng hôm nay):</strong> Mẫu hiện có <strong>${sp.gomDon.daDat}/${sp.gomDon.mucTieu} suất</strong> đăng ký. Đặt cọc trước 30% (<strong>${dinhDangTien(tienCoc)}</strong>) để khóa giá vàng hiện tại; hoàn cọc 100% nếu hết hạn sau ${sp.gomDon.ngayConLai} ngày chưa đủ mẻ sản xuất.</div>`
    : `<div class="goi-y-gom-don">Sản phẩm <strong>${sp.tinhTrang === 'dat-truoc' ? 'chế tác theo đơn (7–10 ngày)' : 'sẵn hàng tại hệ thống 9 cửa hàng'}</strong>. Hỗ trợ kiểm định quang phổ &amp; thu đổi minh bạch trọn đời.</div>`;

  thanEl.innerHTML = `
    <div class="sp-dat-nhanh">
      <img src="${sp.anh}" alt="${sp.ten}" />
      <div>
        <div style="font-weight:700; margin-bottom:4px;">${sp.ten}</div>
        <div style="color:#555555; font-size:11px; margin-bottom:6px;">${sp.thongSo} · ${sp.chatLieu}</div>
        ${taoGiaHtml(sp)}
      </div>
    </div>
    ${goiY}
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
      <button type="button" class="nut-dat-lai" onclick="themVaoGio(${sp.id}); dongHopThoaiDatNhanh();">Thêm vào giỏ hàng</button>
      <button type="button" class="nut-thanh-toan-demo" onclick="xacNhanDatHangDemo(${sp.id})">${laGomDon ? 'Xác nhận giữ suất' : 'Xác nhận đặt đơn'}</button>
    </div>
  `;

  dongGioHang();
  document.getElementById('lopPhuChung')?.classList.add('dang-mo');
  document.getElementById('hopThoaiDatNhanh')?.classList.add('dang-mo');
}

function dongHopThoaiDatNhanh() {
  document.getElementById('lopPhuChung')?.classList.remove('dang-mo');
  document.getElementById('hopThoaiDatNhanh')?.classList.remove('dang-mo');
}

function dongTatCaOverlayChung() {
  dongGioHang();
  dongHopThoaiDatNhanh();
}

function xacNhanDatHangDemo(id) {
  const sp = SAN_PHAM.find(item => item.id === id);
  dongTatCaOverlayChung();
  if (sp) {
    hienThongBao(`Đã ghi nhận yêu cầu đặt "${sp.ten}" (Giao diện demo)`);
  }
}

function thanhToanGioDemo() {
  const ds = layGioHang();
  if (ds.length === 0) {
    hienThongBao('Giỏ hàng đang trống');
    return;
  }
  luuGioHang([]);
  veGioHang();
  dongGioHang();
  hienThongBao('Đã ghi nhận đơn hàng demo · Nhân viên Ancarat sẽ liên hệ xác nhận');
}

function khoiTaoGioHangVaHopThoai() {
  if (!document.getElementById('lopPhuChung')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="lop-phu-chung" id="lopPhuChung" onclick="dongTatCaOverlayChung()"></div>
      <aside class="ngan-keo-gio" id="nganKeoGioHang" aria-label="Giỏ hàng Ancarat">
        <div class="dau-gio-hang">
          <h3>Giỏ Hàng Của Bạn</h3>
          <button type="button" class="nut-dong-gio" onclick="dongGioHang()" aria-label="Đóng giỏ hàng">×</button>
        </div>
        <div class="than-gio-hang" id="thanGioHang"></div>
        <div class="chan-gio-hang">
          <div class="tong-tam-tinh">
            <span>Tạm tính:</span>
            <strong id="tongTienGioHang" class="so-thang-hang">0 đ</strong>
          </div>
          <button type="button" class="nut-thanh-toan-demo" onclick="thanhToanGioDemo()">Tiến hành đặt hàng</button>
        </div>
      </aside>
      <div class="hop-thoai-dat-nhanh" id="hopThoaiDatNhanh" role="dialog" aria-modal="true" aria-labelledby="tieuDeDatNhanh">
        <div class="dau-hop-thoai">
          <h3 id="tieuDeDatNhanh">Đặt Mua Nhanh</h3>
          <button type="button" onclick="dongHopThoaiDatNhanh()" aria-label="Đóng">×</button>
        </div>
        <div class="than-hop-thoai" id="noiDungDatNhanh"></div>
      </div>
      <div class="thong-bao-nhanh" id="thongBaoNhanh" role="status" aria-live="polite"></div>
    `);
  }
  capNhatHuyHieuGioHang();
}

/* Đổi ảnh minh họa ở mega menu cấp 2 */
function doiAnhMenu(nhom, khoa) {
  const dl = ANH_MENU_CAP_2[nhom] && ANH_MENU_CAP_2[nhom][khoa];
  if (!dl) return;
  const cap = nhom.charAt(0).toUpperCase() + nhom.slice(1);
  const khung = document.getElementById('khungAnh' + cap);
  const img = document.getElementById('anhMenu' + cap);
  const ten = document.getElementById('tenMenu' + cap);
  const moTa = document.getElementById('moTaMenu' + cap);
  if (!khung || !img || !ten || !moTa) return;
  khung.classList.toggle('anh-nen-trang', !!dl.nenTrang);
  img.src = dl.anh;
  ten.textContent = dl.ten;
  moTa.textContent = dl.moTa;
}

/* Điều hướng thông minh giữa Trang Chủ và các Trang Danh Mục */
function dieuHuongDanhMuc(event, thamSo, trangDich = 'san-pham.html') {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) {
    return true;
  }

  const trangHienTai = window.TRANG_DANH_MUC_HIEN_TAI || '';
  if (trangHienTai === trangDich && typeof window.apDungThamSoDanhMuc === 'function') {
    if (event) {
      event.preventDefault();
      const mucMenu = event.currentTarget && event.currentTarget.closest('.muc-menu');
      if (mucMenu) {
        mucMenu.classList.add('tam-an-menu-con');
        mucMenu.addEventListener('mouseleave', () => {
          mucMenu.classList.remove('tam-an-menu-con');
        }, { once: true });
      }
    }
    window.apDungThamSoDanhMuc(thamSo || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return false;
  }

  if (event && event.currentTarget && event.currentTarget.getAttribute('href')) {
    return true;
  }

  const url = new URL(trangDich, window.location.href);
  if (thamSo) {
    Object.keys(thamSo).forEach(k => {
      if (thamSo[k] && thamSo[k] !== 'tat-ca') {
        url.searchParams.set(k, thamSo[k]);
      }
    });
  }
  window.location.href = url.toString();
  return false;
}

function moDanhMucTheoLoai(loai, trangDich = 'san-pham.html') {
  return dieuHuongDanhMuc(null, { loai }, trangDich);
}

function moDanhMucTheoChatLieu(chatLieu, trangDich = 'san-pham.html') {
  return dieuHuongDanhMuc(null, { chatLieu }, trangDich);
}

function diToiBangGia(event) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) {
    return true;
  }
  const khoiBangGia = document.getElementById('khoiBangGia');
  if (khoiBangGia) {
    if (event) event.preventDefault();
    capNhatChieuCaoHeader();
    khoiBangGia.scrollIntoView({ behavior: 'smooth' });
    return false;
  }
  return true;
}

function cuonXuongCuaHang(event) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)) {
    return true;
  }
  const khuVucCuaHang = document.getElementById('khuVucCuaHang');
  if (khuVucCuaHang) {
    if (event) event.preventDefault();
    capNhatChieuCaoHeader();
    khuVucCuaHang.scrollIntoView({ behavior: 'smooth' });
    return false;
  }
  return true;
}

/* Hệ thống 9 cửa hàng tại chân trang */
function chonKhuVuc(ma, btn) {
  document.querySelectorAll('.nut-khu-vuc').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  const ds = CUA_HANG[ma] || [];
  const danhSachEl = document.getElementById('danhSachCuaHang');
  if (!danhSachEl) return;
  danhSachEl.innerHTML = ds.map(ch => `
    <div class="the-cua-hang ${ch.truSo ? 'tru-so' : ''}">
      <div class="ten-cua-hang">${ch.ten}</div>
      <div class="dia-chi-cua-hang">${ch.diaChi}</div>
      <div class="gio-mo-cua">${ch.gio}</div>
    </div>
  `).join('');
}

/* Thanh tìm kiếm ở đầu trang */
function khoiTaoTimKiem() {
  const form = document.getElementById('formTimKiem');
  const input = document.getElementById('oNhapTimKiem');
  if (!form || !input) return;

  const params = new URLSearchParams(window.location.search);
  const tuKhoaUrl = params.get('tuKhoa');
  if (tuKhoaUrl) {
    input.value = tuKhoaUrl;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const tuKhoa = input.value.trim();
    if (typeof window.apDungThamSoDanhMuc === 'function') {
      window.apDungThamSoDanhMuc({ tuKhoa });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const url = new URL('san-pham.html', window.location.href);
    if (tuKhoa) {
      url.searchParams.set('tuKhoa', tuKhoa);
      url.searchParams.set('phamVi', 'tat-ca');
    }
    window.location.href = url.toString();
  });
}

function khoaLienKetNgoaiPhamVi() {
  document.addEventListener('click', event => {
    const link = event.target.closest('a.khoa-lien-ket');
    if (link) {
      event.preventDefault();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  capNhatChieuCaoHeader();
  window.addEventListener('resize', capNhatChieuCaoHeader);
  khoiTaoTimKiem();
  khoaLienKetNgoaiPhamVi();
  khoiTaoGioHangVaHopThoai();
  chonKhuVuc('hcm', document.querySelector('.nut-khu-vuc'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dongTatCaOverlayChung();
    }
  });
});
