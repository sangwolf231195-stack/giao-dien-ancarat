/* =======================================================
   LOGIC RIÊNG CHO TRANG CHỦ (index.html)
======================================================== */
let chiSoBia = 0;
let boDemBia = null;
let viTriDanhMuc = 0;
let boDemDanhMuc = null;

/* Slide ảnh bìa */
function datLaiBoDemBia() {
  if (boDemBia) clearInterval(boDemBia);
  boDemBia = setInterval(() => chonSlideBia(chiSoBia + 1), 5500);
}

function chonSlideBia(idx, datLaiDem = false) {
  const daySlide = document.getElementById('daySlideBia');
  if (!daySlide) return;
  const tongSlide = daySlide.children.length || 3;
  chiSoBia = (idx + tongSlide) % tongSlide;
  daySlide.style.transform = `translateX(-${chiSoBia * 100}%)`;
  document.querySelectorAll('#chamBia button').forEach((b, i) => {
    b.classList.toggle('dang-chon', i === chiSoBia);
  });
  if (datLaiDem) datLaiBoDemBia();
}

function chuyenSlideBia(buoc) {
  chonSlideBia(chiSoBia + buoc, true);
}

/* Slider danh mục trang sức */
function soTheHienThi() {
  if (window.innerWidth <= 640) return 2;
  if (window.innerWidth <= 1080) return 3;
  return 5;
}

function capNhatViTriSlider() {
  const day = document.getElementById('dayDanhMucTrangSuc');
  if (!day) return;
  const card = day.querySelector('.the-loai-trang-suc');
  if (!card) return;
  const maxIndex = Math.max(0, DANH_MUC_SLIDER.length - soTheHienThi());
  viTriDanhMuc = Math.max(0, Math.min(viTriDanhMuc, maxIndex));
  const buoc = card.offsetWidth + 18;
  day.style.transform = `translateX(-${viTriDanhMuc * buoc}px)`;
}

function truotDanhMuc(huong) {
  const maxIndex = Math.max(0, DANH_MUC_SLIDER.length - soTheHienThi());
  viTriDanhMuc += huong;
  if (viTriDanhMuc > maxIndex) viTriDanhMuc = 0;
  if (viTriDanhMuc < 0) viTriDanhMuc = maxIndex;
  capNhatViTriSlider();
}

function tamDungSliderDanhMuc() {
  if (boDemDanhMuc) {
    clearInterval(boDemDanhMuc);
    boDemDanhMuc = null;
  }
}

function batLaiSliderDanhMuc() {
  tamDungSliderDanhMuc();
  boDemDanhMuc = setInterval(() => truotDanhMuc(1), 3500);
}

function khoiTaoSliderDanhMuc() {
  const container = document.getElementById('dayDanhMucTrangSuc');
  if (!container) return;
  container.innerHTML = DANH_MUC_SLIDER.map(item => {
    const href = item.loai && item.loai !== 'tat-ca'
      ? `san-pham.html?loai=${encodeURIComponent(item.loai)}`
      : 'san-pham.html';
    return `
      <a href="${href}" class="the-loai-trang-suc">
        <div class="anh-loai-trang-suc ${item.nenTrang ? 'nen-trang' : ''}">
          <img src="${item.anh}" alt="${item.ten}" loading="lazy" />
        </div>
        <div class="ten-loai-trang-suc">${item.ten}</div>
      </a>
    `;
  }).join('');
  batLaiSliderDanhMuc();
}

/* Biểu đồ & Bảng giá trang chủ đồng bộ Real-Time Ancarat vs Thế giới */
let homeMetal = 'bac';
let homeRange = '1mo';

function capNhatBangGiaTrangChu() {
  const api = window.AncaratPriceApi;
  if (!api) return;
  const s = api.state;

  const vangQt = api.tinhGiaTheGioiVnd(s.xauUsd, api.GRAM_PER_LUONG);
  const bacQt = api.tinhGiaTheGioiVnd(s.xagUsd, api.GRAM_PER_LUONG);
  const vangPct = ((s.xauUsd - s.xauPrev) / s.xauPrev) * 100;
  const bacPct = ((s.xagUsd - s.xagPrev) / s.xagPrev) * 100;

  const elVangVnd = document.getElementById('homeVangQtVnd');
  const elVangUsd = document.getElementById('homeVangQtUsd');
  const elVangPct = document.getElementById('homeVangQtPct');
  const elBacVnd = document.getElementById('homeBacQtVnd');
  const elBacUsd = document.getElementById('homeBacQtUsd');
  const elBacPct = document.getElementById('homeBacQtPct');

  if (elVangVnd) elVangVnd.textContent = `${api.formatSo(vangQt / 1000000, 2)} triệu đ / lượng`;
  if (elVangUsd) elVangUsd.textContent = `${api.formatUsd(s.xauUsd)} / oz`;
  if (elVangPct) {
    elVangPct.textContent = `${vangPct >= 0 ? '▲ +' : '▼ '}${api.formatSo(vangPct, 2)}% so với phiên trước`;
    elVangPct.style.color = vangPct >= 0 ? 'var(--color-up)' : 'var(--color-down)';
  }
  if (elBacVnd) elBacVnd.textContent = `${api.formatSo(bacQt / 1000000, 3)} triệu đ / lượng`;
  if (elBacUsd) elBacUsd.textContent = `${api.formatUsd(s.xagUsd)} / oz`;
  if (elBacPct) {
    elBacPct.textContent = `${bacPct >= 0 ? '▲ +' : '▼ '}${api.formatSo(bacPct, 2)}% so với phiên trước`;
    elBacPct.style.color = bacPct >= 0 ? 'var(--color-up)' : 'var(--color-down)';
  }

  const tbody = document.getElementById('thanBangGiaTrangChu');
  if (tbody) {
    const bac1L = api.tinhGiaNoiDia('bac', s.xagUsd, api.GRAM_PER_LUONG);
    const bac5L = {
      mua: api.lamTronTien(bac1L.mua * 1.001, 1000),
      ban: api.lamTronTien(bac1L.ban * 0.999, 1000)
    };
    const bacKnm = {
      mua: api.lamTronTien(bac1L.mua * 1.003, 1000),
      ban: api.lamTronTien(bac1L.ban * 1.0106, 1000)
    };
    const vang1L = api.tinhGiaNoiDia('vang', s.xauUsd, api.GRAM_PER_LUONG);
    const nhan1C = {
      mua: api.lamTronTien(vang1L.mua * 0.09985, 10000),
      ban: api.lamTronTien(vang1L.ban * 0.09985, 10000)
    };
    const ts24k = {
      mua: api.lamTronTien(vang1L.mua * 0.0991, 10000),
      ban: api.lamTronTien(vang1L.ban * 0.09985, 10000)
    };
    const icBac = bacPct >= 0 ? '<span style="color:var(--color-up)">▲</span>' : '<span style="color:var(--color-down)">▼</span>';
    const icVang = vangPct >= 0 ? '<span style="color:var(--color-up)">▲</span>' : '<span style="color:var(--color-down)">▼</span>';

    tbody.innerHTML = `
      <tr class="nhom-hang-bang"><td colspan="4">Nhóm Bạc Tích Trữ Tiêu Chuẩn Ancarat (999)</td></tr>
      <tr>
        <td><strong>Bạc miếng Ngân Long Quảng Tiến 999 (1 lượng)</strong></td>
        <td>Nghìn/lượng</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(bac1L.mua / 1000)} ${icBac}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(bac1L.ban / 1000)} ${icBac}</span></td>
      </tr>
      <tr>
        <td><strong>Bạc thỏi tích trữ 999 Ancarat (5 lượng – 1 kg)</strong></td>
        <td>Nghìn/lượng</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(bac5L.mua / 1000)} ${icBac}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(bac5L.ban / 1000)} ${icBac}</span></td>
      </tr>
      <tr>
        <td><strong>Bạc tích trữ Kim Ngân Mã 999</strong></td>
        <td>Nghìn/lượng</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(bacKnm.mua / 1000)} ${icBac}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(bacKnm.ban / 1000)} ${icBac}</span></td>
      </tr>
      <tr class="nhom-hang-bang"><td colspan="4">Nhóm Vàng Tiêu Chuẩn Ancarat (9999)</td></tr>
      <tr>
        <td><strong>Vàng mỹ nghệ 9999 Ancarat (1 lượng)</strong></td>
        <td>Triệu/lượng</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(vang1L.mua / 1000000, 2)} ${icVang}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(vang1L.ban / 1000000, 2)} ${icVang}</span></td>
      </tr>
      <tr>
        <td><strong>Vàng nhẫn tròn trơn 9999 ép vỉ (1 chỉ)</strong></td>
        <td>Triệu/chỉ</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(nhan1C.mua / 1000000, 2)} ${icVang}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(nhan1C.ban / 1000000, 2)} ${icVang}</span></td>
      </tr>
      <tr>
        <td><strong>Vàng trang sức 24K (999)</strong></td>
        <td>Triệu/chỉ</td>
        <td class="can-phai gia-mua"><span class="gia-noi-line">${api.formatSo(ts24k.mua / 1000000, 2)} ${icVang}</span></td>
        <td class="can-phai gia-ban"><span class="gia-noi-line">${api.formatSo(ts24k.ban / 1000000, 2)} ${icVang}</span></td>
      </tr>
    `;
  }

  const stEl = document.getElementById('trangThaiApiHome');
  if (stEl) {
    stEl.textContent = s.liveOk
      ? `Dữ liệu thực tế (${s.nguonSpot}) · 1 USD = ${api.formatSo(s.usdVnd)} đ`
      : 'Dữ liệu tham chiếu ngoại tuyến';
  }
}

async function taiVaVeBieuDoHome() {
  const api = window.AncaratPriceApi;
  if (!api) return;
  const svg = document.getElementById('svgBieuDoHome');
  if (!svg) return;

  const res = await api.taiLichSuGia(homeMetal, homeRange);
  const pts = (res.points || []).map(p => ({ ...p }));
  if (pts.length > 0) {
    pts[pts.length - 1].c = api.layGiaSpot(homeMetal);
  }
  if (pts.length >= 2) {
    if (homeMetal === 'bac') api.state.xagPrev = pts[pts.length - 2].c;
    else api.state.xauPrev = pts[pts.length - 2].c;
  }

  capNhatBangGiaTrangChu();

  const spot = api.layGiaSpot(homeMetal);
  const buoc = homeMetal === 'bac' ? 1000 : 10000;
  const nowNd = api.tinhGiaNoiDia(homeMetal, spot, api.GRAM_PER_LUONG);
  const chenh = nowNd.ban - nowNd.worldVnd;
  const chenhPct = nowNd.worldVnd > 0 ? (chenh / nowNd.worldVnd) * 100 : 0;

  document.getElementById('giaBieuDo').textContent = `${api.formatVnd(nowNd.ban)} / lượng`;
  document.getElementById('moTaBieuDo').textContent =
    `Thế giới quy đổi: ${api.formatVnd(api.lamTronTien(nowNd.worldVnd, buoc))} · Lệch: +${api.formatVnd(api.lamTronTien(chenh, buoc))} (+${api.formatSo(chenhPct, 1)}%)`;

  if (pts.length >= 2) {
    const pctKy = ((pts[pts.length - 1].c - pts[0].c) / pts[0].c) * 100;
    const pctEl = document.getElementById('phanTramBieuDo');
    if (pctEl) {
      pctEl.textContent = `${pctKy >= 0 ? '▲ +' : '▼ '}${api.formatSo(pctKy, 2)}%`;
      pctEl.style.color = pctKy >= 0 ? 'var(--color-up)' : 'var(--color-down)';
    }
  }

  api.veBieuDoSoSanh({
    svg,
    tooltip: document.getElementById('tooltipHomeChart'),
    points: pts,
    kimLoai: homeMetal,
    range: homeRange,
    donVi: 'luong',
    kieuVe: 'comparison',
    width: 540,
    height: 220,
    showBid: true
  });
}

function doiBieuDo(loai, btn) {
  homeMetal = loai;
  document.querySelectorAll('.tab-bieu-do button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  taiVaVeBieuDoHome();
}

function doiKyBieuDoHome(range, btn) {
  homeRange = range;
  document.querySelectorAll('.tab-ky-home button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  taiVaVeBieuDoHome();
}

/* Đồng hồ & ngày cập nhật bảng giá */
function capNhatDongHo() {
  const gioEl = document.getElementById('gioCapNhat');
  const ngayEl = document.getElementById('ngayCapNhat');
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  if (gioEl) {
    gioEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }
  if (ngayEl) {
    ngayEl.textContent = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  khoiTaoSliderDanhMuc();

  const luoiTrangChu = document.getElementById('luoiSanPhamTrangChu');
  if (luoiTrangChu) {
    const spTrangSuc = SAN_PHAM.filter(sp => sp.nhom === 'trang-suc').slice(0, 8);
    luoiTrangChu.innerHTML = spTrangSuc.map(taoTheSanPham).join('');
  }

  const luoiQuaTang = document.getElementById('luoiQuaTangTrangChu');
  if (luoiQuaTang) {
    const spQuaTang = [
      SAN_PHAM.find(sp => sp.id === 101),
      SAN_PHAM.find(sp => sp.id === 109)
    ].filter(Boolean);
    luoiQuaTang.innerHTML = spQuaTang.map(taoTheSanPhamGon).join('');
  }

  const luoiTichTru = document.getElementById('luoiTichTruTrangChu');
  if (luoiTichTru) {
    const spTichTru = [
      SAN_PHAM.find(sp => sp.id === 201),
      SAN_PHAM.find(sp => sp.id === 208)
    ].filter(Boolean);
    luoiTichTru.innerHTML = spTichTru.map(taoTheSanPhamGon).join('');
  }

  capNhatBangGiaTrangChu();
  taiVaVeBieuDoHome();
  if (window.AncaratPriceApi) {
    window.AncaratPriceApi.taiGiaLive().then(() => {
      taiVaVeBieuDoHome();
    });
    setInterval(() => {
      window.AncaratPriceApi.taiGiaLive().then(() => {
        taiVaVeBieuDoHome();
      });
    }, 30000);
  }
  capNhatDongHo();
  setInterval(capNhatDongHo, 1000);
  datLaiBoDemBia();
  window.addEventListener('resize', capNhatViTriSlider);
});
