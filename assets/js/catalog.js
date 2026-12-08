/* =======================================================
   LOGIC DÙNG CHUNG CHO CÁC TRANG DANH MỤC SẢN PHẨM
   (san-pham.html, qua-tang.html, tich-tru.html)
======================================================== */
const trangThaiLocPhu = {
  menh: null,
  mau: null,
  qua: null,
  tinhTrang: null,
  chatLieu: null,
  boSuuTap: null
};
let tuKhoaHienTai = '';
let phamViHienTai = '';

const NHAN_GIA = {
  'duoi-3': 'Dưới 3 triệu',
  'duoi-5': 'Dưới 5 triệu',
  '3-den-5': '3 – 5 triệu',
  '5-den-10': '5 – 10 triệu',
  '5-den-20': '5 – 20 triệu',
  '10-den-20': '10 – 20 triệu',
  '20-den-50': '20 – 50 triệu',
  'tren-20': 'Trên 20 triệu',
  'tren-50': 'Trên 50 triệu'
};

const NHAN_TINH_TRANG = {
  'san-hang': 'Hàng sẵn giao ngay',
  'dat-truoc': 'Hàng đặt trước'
};

function datGiaTriSelectAnToan(selectEl, giaTri, macDinh = 'tat-ca') {
  if (!selectEl) return;
  const coGiaTri = Array.from(selectEl.options).some(opt => opt.value === giaTri);
  selectEl.value = coGiaTri ? giaTri : macDinh;
}

function chonLocPhu(nhom, giaTri) {
  trangThaiLocPhu[nhom] = trangThaiLocPhu[nhom] === giaTri ? null : giaTri;
  dongBoNutLocPhu();
  apDungBoLoc();
}

function dongBoNutLocPhu() {
  const banDo = {
    menh: '#nhomLocMenh .nut-loc-phu',
    mau: '#nhomLocMau .nut-loc-phu',
    qua: '#nhomLocQua .nut-loc-phu',
    tinhTrang: '#nhomLocTinhTrang .nut-loc-phu',
    chatLieu: '#nhomLocChatLieu .nut-loc-phu',
    boSuuTap: '#nhomLocBoSuuTap .nut-loc-phu'
  };
  let soLocPhuDangChon = 0;
  Object.keys(banDo).forEach(k => {
    if (trangThaiLocPhu[k]) soLocPhuDangChon += 1;
    document.querySelectorAll(banDo[k]).forEach(btn => {
      btn.classList.toggle('dang-chon', btn.dataset.val === trangThaiLocPhu[k]);
    });
  });

  const nutMo = document.getElementById('nutBoLocKhac');
  const nhanNut = document.getElementById('nhanBoLocKhac');
  if (nutMo && nhanNut) {
    nutMo.classList.toggle('co-bo-loc', soLocPhuDangChon > 0);
    nhanNut.textContent = soLocPhuDangChon > 0 ? `Bộ lọc khác (${soLocPhuDangChon})` : 'Bộ lọc khác';
  }
}

function xoaTatCaBoLoc(veLai = true) {
  datGiaTriSelectAnToan(document.getElementById('locLoaiSp'), 'tat-ca');
  datGiaTriSelectAnToan(document.getElementById('locGiaTien'), 'tat-ca');
  datGiaTriSelectAnToan(document.getElementById('locChatLieu'), 'tat-ca');
  datGiaTriSelectAnToan(document.getElementById('locDipTang'), 'tat-ca');
  datGiaTriSelectAnToan(document.getElementById('locDinhLuong'), 'tat-ca');
  datGiaTriSelectAnToan(document.getElementById('sapXepSp'), 'moi-nhat', 'moi-nhat');

  Object.keys(trangThaiLocPhu).forEach(k => {
    trangThaiLocPhu[k] = null;
  });
  tuKhoaHienTai = '';
  phamViHienTai = '';

  const oNhap = document.getElementById('oNhapTimKiem');
  if (oNhap) oNhap.value = '';

  dongBoNutLocPhu();
  if (veLai) apDungBoLoc();
}

function dongBoUrl(thamSoChinh) {
  try {
    const url = new URL(window.location.href);
    url.search = '';
    if (thamSoChinh.loai !== 'tat-ca') url.searchParams.set('loai', thamSoChinh.loai);
    if (thamSoChinh.gia !== 'tat-ca') url.searchParams.set('gia', thamSoChinh.gia);
    if (thamSoChinh.chatLieu !== 'tat-ca') url.searchParams.set('chatLieu', thamSoChinh.chatLieu);
    if (thamSoChinh.dipTang !== 'tat-ca') url.searchParams.set('dipTang', thamSoChinh.dipTang);
    if (thamSoChinh.dinhLuong !== 'tat-ca') url.searchParams.set('dinhLuong', thamSoChinh.dinhLuong);
    if (thamSoChinh.sapXep !== 'moi-nhat') url.searchParams.set('sapXep', thamSoChinh.sapXep);
    if (trangThaiLocPhu.menh) url.searchParams.set('menh', trangThaiLocPhu.menh);
    if (trangThaiLocPhu.mau) url.searchParams.set('mau', trangThaiLocPhu.mau);
    if (trangThaiLocPhu.qua) url.searchParams.set('qua', trangThaiLocPhu.qua);
    if (trangThaiLocPhu.tinhTrang) url.searchParams.set('tinhTrang', trangThaiLocPhu.tinhTrang);
    if (trangThaiLocPhu.chatLieu) url.searchParams.set('chatLieu', trangThaiLocPhu.chatLieu);
    if (trangThaiLocPhu.boSuuTap) url.searchParams.set('boSuuTap', trangThaiLocPhu.boSuuTap);
    if (tuKhoaHienTai) url.searchParams.set('tuKhoa', tuKhoaHienTai);
    if (phamViHienTai && tuKhoaHienTai) url.searchParams.set('phamVi', phamViHienTai);
    window.history.replaceState(null, '', url.toString());
  } catch (e) {
    // Bỏ qua nếu môi trường không hỗ trợ replaceState
  }
}

function khopGiaTien(giaSp, maGia) {
  switch (maGia) {
    case 'duoi-3': return giaSp < 3000000;
    case 'duoi-5': return giaSp < 5000000;
    case '3-den-5': return giaSp >= 3000000 && giaSp <= 5000000;
    case '5-den-10': return giaSp > 5000000 && giaSp <= 10000000;
    case '5-den-20': return giaSp >= 5000000 && giaSp <= 20000000;
    case '10-den-20': return giaSp > 10000000 && giaSp <= 20000000;
    case '20-den-50': return giaSp > 20000000 && giaSp <= 50000000;
    case 'tren-20': return giaSp > 20000000;
    case 'tren-50': return giaSp > 50000000;
    default: return true;
  }
}

function khopChatLieu(sp, giaTri) {
  if (!giaTri || giaTri === 'tat-ca') return true;
  if (sp.chatLieu === giaTri || sp.nhomChatLieu === giaTri) return true;
  return boDauTiengViet(sp.chatLieu || '').startsWith(boDauTiengViet(giaTri));
}

function capNhatTieuDeDanhMuc(thamSoChinh) {
  const tieuDeEl = document.getElementById('tieuDeDanhMuc');
  const duongDanEl = document.getElementById('duongDanHienTai');
  if (!tieuDeEl || !duongDanEl) return;

  const tenMacDinh = window.TEN_DANH_MUC_MAC_DINH || 'Trang Sức';
  const chatLieuHieuLuc = thamSoChinh.chatLieu !== 'tat-ca'
    ? thamSoChinh.chatLieu
    : (trangThaiLocPhu.chatLieu || 'tat-ca');

  let tieuDe = tenMacDinh;
  if (tuKhoaHienTai) {
    tieuDe = `Kết quả tìm kiếm: "${tuKhoaHienTai}"`;
  } else if (thamSoChinh.loai !== 'tat-ca' && chatLieuHieuLuc !== 'tat-ca') {
    tieuDe = `${thamSoChinh.loai} · ${chatLieuHieuLuc}`;
  } else if (thamSoChinh.loai !== 'tat-ca') {
    tieuDe = thamSoChinh.loai;
  } else if (thamSoChinh.dipTang !== 'tat-ca') {
    tieuDe = thamSoChinh.dipTang;
  } else if (thamSoChinh.dinhLuong !== 'tat-ca') {
    tieuDe = `Tích trữ định lượng ${thamSoChinh.dinhLuong}`;
  } else if (chatLieuHieuLuc !== 'tat-ca') {
    tieuDe = `${tenMacDinh} ${chatLieuHieuLuc}`;
  } else if (trangThaiLocPhu.boSuuTap) {
    tieuDe = `Bộ Sưu Tập ${trangThaiLocPhu.boSuuTap}`;
  } else if (thamSoChinh.gia === 'duoi-5') {
    tieuDe = `${tenMacDinh} Dưới 5 Triệu`;
  } else if (trangThaiLocPhu.tinhTrang === 'san-hang') {
    tieuDe = 'Hàng Sẵn Giao Ngay';
  } else if (thamSoChinh.sapXep === 'ban-chay') {
    tieuDe = 'Sản Phẩm Bán Chạy';
  }

  tieuDeEl.textContent = tieuDe;
  duongDanEl.textContent = tieuDe;
  document.title = `${tieuDe} — ANCARAT`;
}

function apDungBoLoc() {
  const locLoaiEl = document.getElementById('locLoaiSp');
  const locGiaEl = document.getElementById('locGiaTien');
  const locChatLieuEl = document.getElementById('locChatLieu');
  const locDipTangEl = document.getElementById('locDipTang');
  const locDinhLuongEl = document.getElementById('locDinhLuong');
  const sapXepEl = document.getElementById('sapXepSp');
  if (!locLoaiEl || !locGiaEl || !sapXepEl) return;

  const loai = locLoaiEl.value;
  const gia = locGiaEl.value;
  const chatLieu = locChatLieuEl ? locChatLieuEl.value : 'tat-ca';
  const dipTang = locDipTangEl ? locDipTangEl.value : 'tat-ca';
  const dinhLuong = locDinhLuongEl ? locDinhLuongEl.value : 'tat-ca';
  const sapXep = sapXepEl.value;
  const tuKhoaChuan = boDauTiengViet(tuKhoaHienTai);
  const nhomTrang = window.NHOM_DANH_MUC || 'trang-suc';

  locLoaiEl.classList.toggle('dang-loc', loai !== 'tat-ca');
  locGiaEl.classList.toggle('dang-loc', gia !== 'tat-ca');
  if (locChatLieuEl) locChatLieuEl.classList.toggle('dang-loc', chatLieu !== 'tat-ca');
  if (locDipTangEl) locDipTangEl.classList.toggle('dang-loc', dipTang !== 'tat-ca');
  if (locDinhLuongEl) locDinhLuongEl.classList.toggle('dang-loc', dinhLuong !== 'tat-ca');

  const timToanTrang = phamViHienTai === 'tat-ca' && Boolean(tuKhoaChuan);

  let ketQua = SAN_PHAM.filter(sp => {
    if (!timToanTrang && sp.nhom !== nhomTrang) return false;
    if (loai !== 'tat-ca' && sp.loai !== loai) return false;
    if (gia !== 'tat-ca' && !khopGiaTien(sp.gia, gia)) return false;
    if (chatLieu !== 'tat-ca' && !khopChatLieu(sp, chatLieu)) return false;
    if (trangThaiLocPhu.chatLieu && !khopChatLieu(sp, trangThaiLocPhu.chatLieu)) return false;
    if (dipTang !== 'tat-ca' && sp.dipTang !== dipTang) return false;
    if (dinhLuong !== 'tat-ca' && sp.dinhLuong !== dinhLuong) return false;
    if (trangThaiLocPhu.menh && !(sp.menh || []).includes(trangThaiLocPhu.menh)) return false;
    if (trangThaiLocPhu.mau && sp.mau !== trangThaiLocPhu.mau) return false;
    if (trangThaiLocPhu.qua && sp.qua !== trangThaiLocPhu.qua) return false;
    if (trangThaiLocPhu.tinhTrang && sp.tinhTrang !== trangThaiLocPhu.tinhTrang) return false;
    if (trangThaiLocPhu.boSuuTap && sp.boSuuTap !== trangThaiLocPhu.boSuuTap) return false;
    if (tuKhoaChuan) {
      const chuoiTim = boDauTiengViet(
        `${sp.ten} ${sp.loai} ${sp.chatLieu} ${sp.thongSo} ${sp.qua || ''} ${sp.dipTang || ''} ${sp.dinhLuong || ''} ${sp.boSuuTap || ''}`
      );
      if (!chuoiTim.includes(tuKhoaChuan)) return false;
    }
    return true;
  });

  if (sapXep === 'gia-tang') ketQua.sort((a, b) => a.gia - b.gia);
  else if (sapXep === 'gia-giam') ketQua.sort((a, b) => b.gia - a.gia);
  else if (sapXep === 'ban-chay') ketQua.sort((a, b) => b.banChay - a.banChay);

  const soLuongEl = document.getElementById('soLuongKetQua');
  if (soLuongEl) soLuongEl.textContent = ketQua.length;

  const luoi = document.getElementById('luoiSanPhamDanhMuc');
  if (luoi) {
    if (ketQua.length === 0) {
      luoi.innerHTML = `
        <div class="khong-co-ket-qua">
          <h3>Không tìm thấy sản phẩm phù hợp với tiêu chí đang chọn</h3>
          <p>Vui lòng bỏ bớt một điều kiện lọc để xem thêm các sản phẩm khác.</p>
          <button type="button" class="nut-ap-dung" onclick="xoaTatCaBoLoc()">Xóa tất cả bộ lọc</button>
        </div>
      `;
    } else {
      luoi.innerHTML = ketQua.map(taoTheSanPham).join('');
    }
  }

  const thamSoChinh = { loai, gia, chatLieu, dipTang, dinhLuong, sapXep };
  capNhatTieuDeDanhMuc(thamSoChinh);
  dongBoUrl(thamSoChinh);

  // Hiển thị thẻ tiêu chí đang lọc (dùng createTextNode để an toàn XSS)
  const danhSachThe = [];
  if (tuKhoaHienTai) {
    danhSachThe.push({
      nhan: 'Từ khóa: ' + tuKhoaHienTai,
      xoa: () => {
        tuKhoaHienTai = '';
        phamViHienTai = '';
        const oNhap = document.getElementById('oNhapTimKiem');
        if (oNhap) oNhap.value = '';
        apDungBoLoc();
      }
    });
  }
  if (loai !== 'tat-ca') danhSachThe.push({ nhan: 'Loại: ' + loai, xoa: () => { locLoaiEl.value = 'tat-ca'; apDungBoLoc(); } });
  if (dipTang !== 'tat-ca') danhSachThe.push({ nhan: dipTang, xoa: () => { locDipTangEl.value = 'tat-ca'; apDungBoLoc(); } });
  if (dinhLuong !== 'tat-ca') danhSachThe.push({ nhan: 'Định lượng: ' + dinhLuong, xoa: () => { locDinhLuongEl.value = 'tat-ca'; apDungBoLoc(); } });
  if (gia !== 'tat-ca') danhSachThe.push({ nhan: 'Giá: ' + (NHAN_GIA[gia] || gia), xoa: () => { locGiaEl.value = 'tat-ca'; apDungBoLoc(); } });
  if (chatLieu !== 'tat-ca') danhSachThe.push({ nhan: 'Chất liệu: ' + chatLieu, xoa: () => { locChatLieuEl.value = 'tat-ca'; apDungBoLoc(); } });
  if (trangThaiLocPhu.chatLieu) danhSachThe.push({ nhan: 'Chất liệu: ' + trangThaiLocPhu.chatLieu, xoa: () => chonLocPhu('chatLieu', trangThaiLocPhu.chatLieu) });
  if (trangThaiLocPhu.boSuuTap) danhSachThe.push({ nhan: 'BST: ' + trangThaiLocPhu.boSuuTap, xoa: () => chonLocPhu('boSuuTap', trangThaiLocPhu.boSuuTap) });
  if (trangThaiLocPhu.menh) danhSachThe.push({ nhan: 'Mệnh ' + trangThaiLocPhu.menh, xoa: () => chonLocPhu('menh', trangThaiLocPhu.menh) });
  if (trangThaiLocPhu.mau) danhSachThe.push({ nhan: 'Màu: ' + trangThaiLocPhu.mau, xoa: () => chonLocPhu('mau', trangThaiLocPhu.mau) });
  if (trangThaiLocPhu.qua) danhSachThe.push({ nhan: trangThaiLocPhu.qua, xoa: () => chonLocPhu('qua', trangThaiLocPhu.qua) });
  if (trangThaiLocPhu.tinhTrang) danhSachThe.push({ nhan: NHAN_TINH_TRANG[trangThaiLocPhu.tinhTrang] || trangThaiLocPhu.tinhTrang, xoa: () => chonLocPhu('tinhTrang', trangThaiLocPhu.tinhTrang) });

  const vungThe = document.getElementById('theDangLoc');
  if (vungThe) {
    vungThe.innerHTML = '';
    danhSachThe.forEach(t => {
      const el = document.createElement('span');
      el.className = 'the-loc-nho';
      el.appendChild(document.createTextNode(t.nhan + ' '));
      const btnXoa = document.createElement('button');
      btnXoa.type = 'button';
      btnXoa.setAttribute('aria-label', 'Xóa tiêu chí');
      btnXoa.textContent = '×';
      btnXoa.onclick = t.xoa;
      el.appendChild(btnXoa);
      vungThe.appendChild(el);
    });

    if (danhSachThe.length > 0) {
      const nutXoa = document.createElement('button');
      nutXoa.type = 'button';
      nutXoa.className = 'nut-xoa-tat-ca';
      nutXoa.textContent = 'Xóa tất cả';
      nutXoa.onclick = () => xoaTatCaBoLoc();
      vungThe.appendChild(nutXoa);
    } else {
      const goiY = document.createElement('span');
      goiY.className = 'goi-y-loc-trong';
      goiY.textContent = 'Chọn bộ lọc phía trên hoặc "Bộ lọc khác" để thu hẹp sản phẩm';
      vungThe.appendChild(goiY);
    }
  }
}

function apDungThamSoDanhMuc(thamSo = {}) {
  xoaTatCaBoLoc(false);
  if (thamSo.loai) datGiaTriSelectAnToan(document.getElementById('locLoaiSp'), thamSo.loai);
  if (thamSo.gia) datGiaTriSelectAnToan(document.getElementById('locGiaTien'), thamSo.gia);
  if (thamSo.dipTang) datGiaTriSelectAnToan(document.getElementById('locDipTang'), thamSo.dipTang);
  if (thamSo.dinhLuong) datGiaTriSelectAnToan(document.getElementById('locDinhLuong'), thamSo.dinhLuong);
  if (thamSo.sapXep) datGiaTriSelectAnToan(document.getElementById('sapXepSp'), thamSo.sapXep, 'moi-nhat');

  const locChatLieuEl = document.getElementById('locChatLieu');
  if (thamSo.chatLieu) {
    if (locChatLieuEl) {
      datGiaTriSelectAnToan(locChatLieuEl, thamSo.chatLieu);
    } else {
      trangThaiLocPhu.chatLieu = thamSo.chatLieu;
    }
  }

  if (thamSo.menh) trangThaiLocPhu.menh = thamSo.menh;
  if (thamSo.mau) trangThaiLocPhu.mau = thamSo.mau;
  if (thamSo.qua) trangThaiLocPhu.qua = thamSo.qua;
  if (thamSo.tinhTrang) trangThaiLocPhu.tinhTrang = thamSo.tinhTrang;
  if (thamSo.boSuuTap) trangThaiLocPhu.boSuuTap = thamSo.boSuuTap;

  if (typeof thamSo.tuKhoa === 'string') {
    tuKhoaHienTai = thamSo.tuKhoa.trim();
    const oNhap = document.getElementById('oNhapTimKiem');
    if (oNhap) oNhap.value = tuKhoaHienTai;
  }
  phamViHienTai = thamSo.phamVi || '';

  dongBoNutLocPhu();
  apDungBoLoc();
}
window.apDungThamSoDanhMuc = apDungThamSoDanhMuc;

function docThamSoTuUrl() {
  const params = new URLSearchParams(window.location.search);
  const thamSo = {
    loai: params.get('loai') || undefined,
    gia: params.get('gia') || undefined,
    chatLieu: params.get('chatLieu') || undefined,
    dipTang: params.get('dipTang') || undefined,
    dinhLuong: params.get('dinhLuong') || undefined,
    sapXep: params.get('sapXep') || undefined,
    menh: params.get('menh') || undefined,
    mau: params.get('mau') || undefined,
    qua: params.get('qua') || undefined,
    tinhTrang: params.get('tinhTrang') || undefined,
    boSuuTap: params.get('boSuuTap') || undefined,
    tuKhoa: params.get('tuKhoa') || '',
    phamVi: params.get('phamVi') || ''
  };
  apDungThamSoDanhMuc(thamSo);
}

function moNganKeo() {
  const overlay = document.getElementById('lopPhuDrawer');
  const drawer = document.getElementById('nganKeoLoc');
  const nutMo = document.getElementById('nutBoLocKhac');
  if (overlay) overlay.classList.add('dang-mo');
  if (drawer) {
    drawer.classList.add('dang-mo');
    drawer.setAttribute('aria-hidden', 'false');
  }
  if (nutMo) nutMo.setAttribute('aria-expanded', 'true');
}

function dongNganKeo() {
  const overlay = document.getElementById('lopPhuDrawer');
  const drawer = document.getElementById('nganKeoLoc');
  const nutMo = document.getElementById('nutBoLocKhac');
  if (overlay) overlay.classList.remove('dang-mo');
  if (drawer) {
    drawer.classList.remove('dang-mo');
    drawer.setAttribute('aria-hidden', 'true');
  }
  if (nutMo) nutMo.setAttribute('aria-expanded', 'false');
}

document.addEventListener('DOMContentLoaded', () => {
  docThamSoTuUrl();
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      dongNganKeo();
    }
  });
});
