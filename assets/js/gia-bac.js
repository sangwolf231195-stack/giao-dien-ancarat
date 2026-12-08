/* =======================================================
   LOGIC TRANG BIỂU ĐỒ GIÁ VÀNG - BẠC HỢP NHẤT (gia-bac.js)
   Sử dụng module dùng chung window.AncaratPriceApi
======================================================= */
const DANH_MUC_BANG_GIA = [
  {
    id: 'bac-ngan-long-1l',
    spId: 201,
    nhom: 'bac',
    ten: 'Bạc Miếng Ngân Long Quảng Tiến 999',
    bienThe: ['Ngân Long', 'Ép vỉ'],
    donViHienThi: '1 lượng',
    gramChuan: 37.5,
    tyLeMua: 1.0,
    tyLeBan: 1.0
  },
  {
    id: 'bac-bach-lan-1l',
    spId: 201,
    nhom: 'bac',
    ten: 'Bạch Lân Thịnh Vượng 2025 999 (20.000 bản)',
    bienThe: ['Bạch Lân', 'Giới hạn'],
    donViHienThi: '1 lượng',
    gramChuan: 37.5,
    tyLeMua: 1.0,
    tyLeBan: 1.0
  },
  {
    id: 'bac-kim-ngan-ma-1l',
    spId: 202,
    nhom: 'bac',
    ten: 'Bạc Miếng Kim Ngân Mã 999 (Silver Bar)',
    bienThe: ['Kim Ngân Mã', 'Quốc tế'],
    donViHienThi: '1 lượng',
    gramChuan: 37.5,
    tyLeMua: 1.003,
    tyLeBan: 1.0106
  },
  {
    id: 'bac-ngan-long-5l',
    spId: 203,
    nhom: 'bac',
    ten: 'Bạc Thỏi Ngân Long Quảng Tiến 999 (5 Lượng)',
    bienThe: ['187,5g', 'Tích trữ'],
    donViHienThi: '5 lượng',
    gramChuan: 187.5,
    tyLeMua: 1.0,
    tyLeBan: 1.0
  },
  {
    id: 'bac-ngan-long-1kg',
    spId: 204,
    nhom: 'bac',
    ten: 'Bạc Thỏi Ngân Long Quảng Tiến 999 (1 Kilo)',
    bienThe: ['1.000g', 'Tối ưu spread'],
    donViHienThi: '1 kg',
    gramChuan: 1000,
    tyLeMua: 1.001,
    tyLeBan: 0.999
  },
  {
    id: 'bac-dong-son-1kg',
    spId: 211,
    nhom: 'bac',
    ten: 'Bạc Trống Đồng Đông Sơn 2026 Ag 999 (1 Kilo)',
    bienThe: ['Đông Sơn Tụ Bảo', 'Giới hạn'],
    donViHienThi: '1 kg',
    gramChuan: 1000,
    tyLeMua: 1.015,
    tyLeBan: 1.087
  },
  {
    id: 'vang-my-nghe-1l',
    spId: 205,
    nhom: 'vang',
    ten: 'Vàng Mỹ Nghệ Bắc Sư Tử & Nam Kim Thành 9999',
    bienThe: ['Bắc Sư Tử', 'Anmint'],
    donViHienThi: '1 lượng',
    gramChuan: 37.5,
    tyLeMua: 1.0,
    tyLeBan: 1.0
  },
  {
    id: 'vang-my-nghe-1c',
    spId: 207,
    nhom: 'vang',
    ten: 'Vàng Mỹ Nghệ Bắc Sư Tử 9999 (1 Chỉ)',
    bienThe: ['3,75g', '9999'],
    donViHienThi: '1 chỉ',
    gramChuan: 3.75,
    tyLeMua: 1.0,
    tyLeBan: 1.0
  },
  {
    id: 'vang-nhan-tron-1c',
    spId: 208,
    nhom: 'vang',
    ten: 'Nhẫn Tích Tài Tròn Trơn Ép Vỉ 9999',
    bienThe: ['9999', 'Ép vỉ'],
    donViHienThi: '1 chỉ',
    gramChuan: 3.75,
    tyLeMua: 0.9985,
    tyLeBan: 0.9985
  },
  {
    id: 'vang-nhu-y-1p',
    spId: 101,
    nhom: 'vang',
    ten: 'Như Ý by An 9999 (Vàng mỹ nghệ 1 phân)',
    bienThe: ['Hương Sắc', 'Kim Ngưu'],
    donViHienThi: '1 phân',
    gramChuan: 0.375,
    tyLeMua: 1.0337,
    tyLeBan: 1.0363
  },
  {
    id: 'vang-trang-suc-24k',
    spId: 1,
    nhom: 'vang',
    ten: 'Vàng Trang Sức 24K (9999 / 999)',
    bienThe: ['9999', 'Theo chỉ'],
    donViHienThi: '1 chỉ',
    gramChuan: 3.75,
    tyLeMua: 0.991,
    tyLeBan: 0.9985
  },
  {
    id: 'vang-trang-suc-18k',
    spId: 5,
    nhom: 'vang',
    ten: 'Vàng Trang Sức 18K (750)',
    bienThe: ['750', '610'],
    donViHienThi: '1 chỉ',
    gramChuan: 3.75,
    tyLeMua: 0.7034,
    tyLeBan: 0.7491
  }
];

const HUB = {
  kimLoai: 'bac',           // 'bac' | 'vang'
  cheDoChart: 'comparison', // 'comparison' | 'candle' | 'tradingview'
  donViChart: 'luong',      // 'luong' | 'chi' | 'kg' | 'oz_usd'
  khungThoiGian: '1mo',     // '1d' | '5d' | '1mo' | '3mo' | 'ytd' | '1y' | '2y'
  cheDoBangTrai: 'all',     // 'all' | 'bac' | 'vang' | 'history'
  nhomQuyDoiQt: 'bac',      // 'bac' | 'vang'
  cheDoLichSu: 'intraday',  // 'intraday' | 'daily'
  chuoiHienTai: [],
  zoomBatDauPct: 0,
  zoomKetThucPct: 100,
  locTuNgay: '',
  locDenNgay: '',
  tvDaTaiSymbol: null
};

function api() {
  return window.AncaratPriceApi;
}

function ngayInputTuUnix(unixSec) {
  const d = new Date(unixSec * 1000);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function capNhatTrangThaiApiUi() {
  const p = api();
  if (!p) return;
  const s = p.state;
  const dot = document.getElementById('chamTrangThaiApi');
  const lbl = document.getElementById('nhanTrangThaiApi');
  const pad = n => String(n).padStart(2, '0');
  const d = s.capNhatLuc;
  const gioStr = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const ngayStr = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;

  if (dot) dot.classList.toggle('offline', !s.liveOk);
  if (lbl) lbl.textContent = s.liveOk ? `Live (${s.nguonSpot}) · ${gioStr}` : `Tham chiếu · ${gioStr}`;

  const tgChinh = document.getElementById('thoiGianCapNhatChinh');
  const gioBang = document.getElementById('gioBangGiaHub');
  const ngayBang = document.getElementById('ngayBangGiaHub');
  if (tgChinh) tgChinh.textContent = `${gioStr} · ${ngayStr}`;
  if (gioBang) gioBang.textContent = gioStr;
  if (ngayBang) ngayBang.textContent = ngayStr;
}

function capNhatTicker() {
  const p = api();
  const s = p.state;
  const bac = p.tinhGiaNoiDia('bac', s.xagUsd, p.GRAM_PER_LUONG);
  const vang = p.tinhGiaNoiDia('vang', s.xauUsd, p.GRAM_PER_LUONG);
  const bacPct = ((s.xagUsd - s.xagPrev) / s.xagPrev) * 100;
  const vangPct = ((s.xauUsd - s.xauPrev) / s.xauPrev) * 100;

  document.getElementById('tkBacMua').textContent = p.formatSo(bac.mua);
  document.getElementById('tkBacBan').textContent = p.formatSo(bac.ban);
  document.getElementById('tkVangMua').textContent = p.formatSo(vang.mua);
  document.getElementById('tkVangBan').textContent = p.formatSo(vang.ban);
  document.getElementById('tkXagUsd').textContent = p.formatUsd(s.xagUsd);
  document.getElementById('tkXauUsd').textContent = p.formatUsd(s.xauUsd);
  document.getElementById('tkUsdVnd').textContent = p.formatSo(s.usdVnd) + ' đ';

  capNhatNhanPhanTram('tkBacPct', bacPct);
  capNhatNhanPhanTram('tkVangPct', vangPct);

  const ratioEl = document.getElementById('chiSoRatio');
  if (ratioEl) ratioEl.textContent = p.formatSo(s.xauUsd / s.xagUsd, 2) + 'x';
}

function capNhatNhanPhanTram(elId, pct) {
  const el = document.getElementById(elId);
  if (!el) return;
  const len = pct >= 0;
  el.classList.toggle('len', len);
  el.classList.toggle('xuong', !len);
  el.textContent = `${len ? '▲ +' : '▼ '}${api().formatSo(pct, 2)}%`;
}

function capNhatBannerTheGioi() {
  const p = api();
  const s = p.state;
  const kl = HUB.kimLoai;
  const usdOz = p.layGiaSpot(kl);
  const luongVnd = p.lamTronTien(p.tinhGiaTheGioiVnd(usdOz, p.GRAM_PER_LUONG), 1000);
  const kgVnd = p.lamTronTien(p.tinhGiaTheGioiVnd(usdOz, p.GRAM_PER_KG), 1000);

  const td = document.getElementById('tieuDeBannerTheGioi');
  const txt = document.getElementById('textBannerTheGioi');
  if (td) {
    td.textContent = kl === 'bac'
      ? `GIÁ BẠC THẾ GIỚI HIỆN TẠI (USD/VND: ${p.formatSo(s.usdVnd)} đ)`
      : `GIÁ VÀNG THẾ GIỚI HIỆN TẠI (USD/VND: ${p.formatSo(s.usdVnd)} đ)`;
  }
  if (txt) {
    txt.textContent = `${p.formatSo(usdOz, 2)} USD/OZ ≈ ${p.formatSo(luongVnd)} Đ/LƯỢNG ≈ ${p.formatSo(kgVnd)} Đ/KG`;
  }
}

function capNhatTatCaSoLieu() {
  capNhatTicker();
  capNhatBannerTheGioi();
  veBangGiaChiTiet();
  veBangQuyDoiQt();
  tinhGiaSanPham();
  if (HUB.chuoiHienTai.length > 0) veBieuDoChinh();
  if (HUB.cheDoBangTrai === 'history') veBangLichSu();
}

/* =======================================================
   BIỂU ĐỒ SO SÁNH ANCARAT VS THẾ GIỚI + ZOOM + FILTER
======================================================= */
async function taiVaVeBieuDo() {
  const p = api();
  const ghiChu = document.getElementById('ghiChuNguonChart');
  if (ghiChu) ghiChu.textContent = 'Đang tải dữ liệu...';

  const res = await p.taiLichSuGia(HUB.kimLoai, HUB.khungThoiGian);
  const raw = (res.points || []).map(pt => ({ ...pt }));

  if (raw.length > 0) {
    const cuoi = raw[raw.length - 1];
    cuoi.c = p.layGiaSpot(HUB.kimLoai);
    cuoi.h = Math.max(cuoi.h, cuoi.c);
    cuoi.l = Math.min(cuoi.l, cuoi.c);
  }
  if (raw.length >= 2) {
    if (HUB.kimLoai === 'bac') p.state.xagPrev = raw[raw.length - 2].c;
    else p.state.xauPrev = raw[raw.length - 2].c;
    capNhatTicker();
  }

  HUB.chuoiHienTai = raw;
  const tuInput = document.getElementById('locTuNgay');
  const denInput = document.getElementById('locDenNgay');
  if (raw.length > 0 && tuInput && denInput && !HUB.locTuNgay && !HUB.locDenNgay) {
    tuInput.value = ngayInputTuUnix(raw[0].t);
    denInput.value = ngayInputTuUnix(raw[raw.length - 1].t);
  }

  if (ghiChu) {
    ghiChu.textContent = res.isLive
      ? `Dữ liệu thực tế (${raw.length} điểm · ${p.KHOANG_MAP[HUB.khungThoiGian].nhan})`
      : `Tham chiếu ngoại tuyến (${raw.length} điểm)`;
  }

  HUB.zoomBatDauPct = 0;
  HUB.zoomKetThucPct = 100;
  const rStart = document.getElementById('rangeBatDau');
  const rEnd = document.getElementById('rangeKetThuc');
  if (rStart) rStart.value = 0;
  if (rEnd) rEnd.value = 100;

  veMiniChart();
  veBieuDoChinh();
  if (HUB.cheDoBangTrai === 'history') veBangLichSu();
}

function layChuoiSauLoc() {
  let ds = HUB.chuoiHienTai;
  if (!ds || ds.length === 0) return [];
  if (HUB.locTuNgay) {
    const tuSec = Math.floor(new Date(HUB.locTuNgay + 'T00:00:00').getTime() / 1000);
    ds = ds.filter(pt => pt.t >= tuSec);
  }
  if (HUB.locDenNgay) {
    const denSec = Math.floor(new Date(HUB.locDenNgay + 'T23:59:59').getTime() / 1000);
    ds = ds.filter(pt => pt.t <= denSec);
  }
  if (ds.length < 2) ds = HUB.chuoiHienTai;

  const n = ds.length;
  const i0 = Math.max(0, Math.min(n - 2, Math.floor((HUB.zoomBatDauPct / 100) * (n - 1))));
  const i1 = Math.max(i0 + 1, Math.min(n - 1, Math.ceil((HUB.zoomKetThucPct / 100) * (n - 1))));
  return ds.slice(i0, i1 + 1);
}

function capNhatKpiBieuDo(ds) {
  const p = api();
  const kl = HUB.kimLoai;
  const dv = HUB.donViChart;
  const tenDv = dv === 'chi' ? '1 Chỉ' : (dv === 'kg' ? '1 Kg' : (dv === 'oz_usd' ? '1 Oz' : '1 Lượng'));
  const gram = dv === 'chi' ? p.GRAM_PER_CHI : (dv === 'kg' ? p.GRAM_PER_KG : p.GRAM_PER_LUONG);
  const spotNow = p.layGiaSpot(kl);
  const nd = p.tinhGiaNoiDia(kl, spotNow, gram);
  const buoc = kl === 'bac' ? 1000 : 10000;
  const worldRounded = p.lamTronTien(nd.worldVnd, buoc);

  document.getElementById('kpiNhanMua').textContent = `Mua Vào Ancarat (${tenDv})`;
  document.getElementById('kpiNhanBan').textContent = `Bán Ra Ancarat (${tenDv})`;

  if (dv === 'oz_usd') {
    const lVnd = p.tinhGiaNoiDia(kl, spotNow, p.GRAM_PER_LUONG);
    document.getElementById('kpiGiaMua').textContent = p.formatVnd(lVnd.mua);
    document.getElementById('kpiGiaBan').textContent = p.formatVnd(lVnd.ban);
    document.getElementById('kpiPhuBan').textContent = 'Niêm yết theo 1 lượng';
    document.getElementById('kpiGiaTheGioi').textContent = p.formatUsd(spotNow) + '/oz';
  } else {
    document.getElementById('kpiGiaMua').textContent = p.formatVnd(nd.mua);
    document.getElementById('kpiGiaBan').textContent = p.formatVnd(nd.ban);
    document.getElementById('kpiPhuBan').textContent = `Chênh mua/bán: ${p.formatVnd(nd.ban - nd.mua)}`;
    document.getElementById('kpiGiaTheGioi').textContent = p.formatVnd(worldRounded);
  }
  document.getElementById('kpiPhuTheGioi').textContent = `Spot: ${p.formatUsd(spotNow)}/oz · Tỷ giá: ${p.formatSo(p.state.usdVnd)} đ`;

  const chenh = nd.ban - nd.worldVnd;
  const chenhPct = nd.worldVnd > 0 ? (chenh / nd.worldVnd) * 100 : 0;
  document.getElementById('kpiGiaChenhLech').textContent =
    `+${p.formatVnd(p.lamTronTien(chenh, buoc))} (+${p.formatSo(chenhPct, 1)}%)`;

  if (ds.length >= 2) {
    const dau = ds[0].c;
    const cuoi = ds[ds.length - 1].c;
    const pctKy = ((cuoi - dau) / dau) * 100;
    const cao = Math.max(...ds.map(pt => pt.h || pt.c));
    const thap = Math.min(...ds.map(pt => pt.l || pt.c));
    document.getElementById('tenKyBieuDo').textContent = (p.KHOANG_MAP[HUB.khungThoiGian] || p.KHOANG_MAP['1mo']).nhan;
    document.getElementById('kpiBienDongKy').textContent =
      `Biến động: ${pctKy >= 0 ? '+' : ''}${p.formatSo(pctKy, 2)}% · ${p.formatUsd(thap)}–${p.formatUsd(cao)}`;
  }
}

function veBieuDoChinh() {
  const p = api();
  const svg = document.getElementById('svgBieuDoChinh');
  if (!svg) return;
  const ds = layChuoiSauLoc();
  capNhatKpiBieuDo(ds);

  const mapped = p.veBieuDoSoSanh({
    svg,
    tooltip: document.getElementById('tooltipBieuDo'),
    points: ds,
    kimLoai: HUB.kimLoai,
    range: HUB.khungThoiGian,
    donVi: HUB.donViChart,
    kieuVe: HUB.cheDoChart === 'candle' ? 'candle' : 'comparison',
    width: 960,
    height: 320,
    showBid: true
  });

  if (mapped.length >= 2) {
    const nTu = document.getElementById('nhanZoomTu');
    const nDen = document.getElementById('nhanZoomDen');
    if (nTu) nTu.textContent = p.dinhDangMocThoiGian(mapped[0].t, HUB.khungThoiGian);
    if (nDen) nDen.textContent = p.dinhDangMocThoiGian(mapped[mapped.length - 1].t, HUB.khungThoiGian);
  }
}

function veMiniChart() {
  const miniSvg = document.getElementById('svgMiniChart');
  const ds = HUB.chuoiHienTai;
  if (!miniSvg || ds.length < 2) return;

  const vals = ds.map(pt => pt.c);
  const minV = Math.min(...vals);
  const maxV = Math.max(...vals) || minV + 1;
  const span = maxV - minV || 1;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * 960;
    const y = 33 - ((v - minV) / span) * 28;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const dLine = 'M ' + pts.join(' L ');
  miniSvg.innerHTML = `
    <path d="${dLine} L 960 38 L 0 38 Z" fill="rgba(231, 194, 125, 0.25)" />
    <path d="${dLine}" fill="none" stroke="#7A0019" stroke-width="1.4" />
  `;
  capNhatKhungChonMini();
}

function capNhatKhungChonMini() {
  const box = document.getElementById('vungChonMini');
  if (!box) return;
  box.style.left = `${HUB.zoomBatDauPct}%`;
  box.style.width = `${Math.max(4, HUB.zoomKetThucPct - HUB.zoomBatDauPct)}%`;
}

function capNhatKhoangZoom() {
  const rStart = document.getElementById('rangeBatDau');
  const rEnd = document.getElementById('rangeKetThuc');
  if (!rStart || !rEnd) return;
  let v1 = Number(rStart.value);
  let v2 = Number(rEnd.value);
  if (v2 - v1 < 8) {
    if (document.activeElement === rStart) v1 = Math.max(0, v2 - 8);
    else v2 = Math.min(100, v1 + 8);
    rStart.value = v1;
    rEnd.value = v2;
  }
  HUB.zoomBatDauPct = v1;
  HUB.zoomKetThucPct = v2;
  capNhatKhungChonMini();
  veBieuDoChinh();
}

/* =======================================================
   CHUYỂN KIM LOẠI, CHẾ ĐỘ BIỂU ĐỒ, TRADINGVIEW
======================================================= */
function chonKimLoaiChinh(kl) {
  HUB.kimLoai = kl;
  document.getElementById('btnMetalBac')?.classList.toggle('dang-chon', kl === 'bac');
  document.getElementById('btnMetalVang')?.classList.toggle('dang-chon', kl === 'vang');

  const tdChart = document.getElementById('tieuDeBieuDoPro');
  if (tdChart) {
    tdChart.textContent = kl === 'bac'
      ? 'Biểu Đồ So Sánh Giá Bạc Ancarat & Thế Giới Quy Đổi'
      : 'Biểu Đồ So Sánh Giá Vàng Ancarat & Thế Giới Quy Đổi';
  }

  const tabQt = document.querySelector(`.tab-qt-nho button[data-qt="${kl}"]`);
  if (tabQt) chonBangQuyDoiQt(kl, tabQt);
  capNhatBannerTheGioi();

  taiVaVeBieuDo();
  if (HUB.cheDoChart === 'tradingview') {
    const sym = kl === 'bac' ? 'OANDA:XAGUSD' : 'OANDA:XAUUSD';
    taiTradingView(sym, document.getElementById(kl === 'bac' ? 'btnTvXag' : 'btnTvXau'));
  }
}

function chuyenCheDoBieuDo(mode, btn) {
  HUB.cheDoChart = mode;
  document.querySelectorAll('.tab-che-do-bieu-do button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');

  const proEl = document.getElementById('khungBieuDoAncaratPro');
  const tvEl = document.getElementById('khungBieuDoTradingView');
  const chuGiai = document.getElementById('chuGiaiDuong');
  if (proEl) proEl.hidden = mode === 'tradingview';
  if (tvEl) tvEl.hidden = mode !== 'tradingview';

  if (chuGiai) {
    chuGiai.innerHTML = mode === 'candle'
      ? `<span class="muc-chu-giai"><i class="cham-mau mau-mua"></i> Nến tăng (Thế giới quy đổi)</span>
         <span class="muc-chu-giai"><i class="cham-mau mau-ban"></i> Nến giảm (Thế giới quy đổi)</span>`
      : `<span class="muc-chu-giai"><i class="cham-mau mau-ban"></i> Bán ra Ancarat (Ask)</span>
         <span class="muc-chu-giai"><i class="cham-mau mau-mua"></i> Mua vào Ancarat (Bid)</span>
         <span class="muc-chu-giai"><i class="cham-mau mau-the-gioi"></i> Thế giới quy đổi (Nét đứt)</span>`;
  }

  if (mode === 'tradingview') {
    const sym = HUB.kimLoai === 'bac' ? 'OANDA:XAGUSD' : 'OANDA:XAUUSD';
    taiTradingView(sym, document.getElementById(HUB.kimLoai === 'bac' ? 'btnTvXag' : 'btnTvXau'));
  } else {
    veBieuDoChinh();
  }
}

function taiTradingView(symbol, btn) {
  document.querySelectorAll('.nhom-nut-tv button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  const container = document.getElementById('tradingviewContainer');
  if (!container) return;
  if (HUB.tvDaTaiSymbol === symbol && container.children.length > 0) return;

  HUB.tvDaTaiSymbol = symbol;
  container.innerHTML = '';
  if (navigator.onLine === false) {
    container.innerHTML = `<div class="tv-thong-bao-loi">Đang ngoại tuyến. Vui lòng chuyển sang tab <strong>So sánh Nội / Ngoại</strong>.</div>`;
    return;
  }

  const wrap = document.createElement('div');
  wrap.className = 'tradingview-widget-container';
  wrap.style.height = '100%';
  wrap.style.width = '100%';
  const inner = document.createElement('div');
  inner.className = 'tradingview-widget-container__widget';
  inner.style.height = '100%';
  inner.style.width = '100%';
  wrap.appendChild(inner);

  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
  script.async = true;
  script.text = JSON.stringify({
    autosize: true,
    symbol,
    interval: '15',
    timezone: 'Asia/Ho_Chi_Minh',
    theme: 'light',
    style: '1',
    locale: 'vi_VN',
    allow_symbol_change: true,
    support_host: 'https://www.tradingview.com'
  });
  wrap.appendChild(script);
  container.appendChild(wrap);
}

function doiDonViBieuDo(dv) {
  HUB.donViChart = dv;
  veBieuDoChinh();
}

function chonKhungThoiGian(range, btn) {
  HUB.khungThoiGian = range;
  document.querySelectorAll('.nhom-khung-thoi-gian button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  HUB.locTuNgay = '';
  HUB.locDenNgay = '';
  const tu = document.getElementById('locTuNgay');
  const den = document.getElementById('locDenNgay');
  if (tu) tu.value = '';
  if (den) den.value = '';
  taiVaVeBieuDo();
}

function apDungLocNgay() {
  HUB.locTuNgay = document.getElementById('locTuNgay')?.value || '';
  HUB.locDenNgay = document.getElementById('locDenNgay')?.value || '';
  veBieuDoChinh();
}

function datLaiLocNgay() {
  HUB.locTuNgay = '';
  HUB.locDenNgay = '';
  HUB.zoomBatDauPct = 0;
  HUB.zoomKetThucPct = 100;
  const rStart = document.getElementById('rangeBatDau');
  const rEnd = document.getElementById('rangeKetThuc');
  if (rStart) rStart.value = 0;
  if (rEnd) rEnd.value = 100;
  if (HUB.chuoiHienTai.length > 0) {
    document.getElementById('locTuNgay').value = ngayInputTuUnix(HUB.chuoiHienTai[0].t);
    document.getElementById('locDenNgay').value = ngayInputTuUnix(HUB.chuoiHienTai[HUB.chuoiHienTai.length - 1].t);
  }
  capNhatKhungChonMini();
  veBieuDoChinh();
}

/* =======================================================
   BẢNG GIÁ ANCARAT & TAB LỊCH SỬ PHIÊN (CỘT TRÁI)
======================================================= */
function tinhGiaMucBangGia(item) {
  const p = api();
  const spot = p.layGiaSpot(item.nhom);
  const coBan = p.tinhGiaNoiDia(item.nhom, spot, item.gramChuan);
  const buoc = item.nhom === 'bac' ? 1000 : 5000;
  return {
    mua: p.lamTronTien(coBan.mua * item.tyLeMua, buoc),
    ban: p.lamTronTien(coBan.ban * item.tyLeBan, buoc)
  };
}

function chonCheDoBangTrai(view, btn) {
  HUB.cheDoBangTrai = view;
  document.querySelectorAll('#nhomTabBangGiaChinh button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');

  const vungGia = document.getElementById('vungBangGiaChinh');
  const vungHist = document.getElementById('vungBangLichSu');
  const boChuyenHist = document.getElementById('boChuyenKyLichSu');
  const hopLoc = document.getElementById('hopLocBangGia');

  const laHist = view === 'history';
  if (vungGia) vungGia.hidden = laHist;
  if (vungHist) vungHist.hidden = !laHist;
  if (boChuyenHist) boChuyenHist.style.display = laHist ? 'inline-flex' : 'none';
  if (hopLoc) hopLoc.style.display = laHist ? 'none' : 'block';

  if (laHist) veBangLichSu();
  else veBangGiaChiTiet();
}

function veBangGiaChiTiet() {
  const p = api();
  const tbody = document.getElementById('thanBangGiaChiTiet');
  if (!tbody || HUB.cheDoBangTrai === 'history') return;
  const tuKhoa = boDauTiengViet(document.getElementById('locTenBangGia')?.value || '');
  const nhom = HUB.cheDoBangTrai;

  const loc = DANH_MUC_BANG_GIA.filter(item => {
    if (nhom !== 'all' && item.nhom !== nhom) return false;
    if (tuKhoa) {
      return boDauTiengViet(item.ten + ' ' + item.bienThe.join(' ')).includes(tuKhoa);
    }
    return true;
  });

  if (loc.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="can-giua" style="padding:24px;color:#5C554F;">Không tìm thấy sản phẩm phù hợp.</td></tr>`;
    return;
  }

  const nhomBac = loc.filter(i => i.nhom === 'bac');
  const nhomVang = loc.filter(i => i.nhom === 'vang');

  const renderHang = item => {
    const gia = tinhGiaMucBangGia(item);
    const delta = item.nhom === 'bac' ? p.state.xagUsd - p.state.xagPrev : p.state.xauUsd - p.state.xauPrev;
    const arrow = delta >= 0
      ? `<span class="mui-ten-gia" style="color:var(--color-up)">▲</span>`
      : `<span class="mui-ten-gia" style="color:var(--color-down)">▼</span>`;
    const tags = item.bienThe.map(t => `<span>${t}</span>`).join('');
    return `
      <tr>
        <td>
          <div class="ten-dong-sp"><strong>${item.ten}</strong></div>
          <div class="the-bien-the">${tags}</div>
        </td>
        <td class="cot-don-vi">${item.donViHienThi}</td>
        <td class="can-phai gia-mua"><span class="gia-inline">${p.formatSo(gia.mua)} ${arrow}</span></td>
        <td class="can-phai gia-ban"><span class="gia-inline">${p.formatSo(gia.ban)} ${arrow}</span></td>
        <td class="can-giua"><button type="button" class="nut-tinh-nhanh" onclick="napVaoCongCuTinh('${item.id}')">Tính giá</button></td>
      </tr>
    `;
  };

  let html = '';
  if (nhomBac.length > 0) {
    html += `<tr class="nhom-hang-bang"><td colspan="5">Nhóm Bạc Tích Trữ &amp; Mỹ Nghệ Ancarat (999)</td></tr>`;
    html += nhomBac.map(renderHang).join('');
  }
  if (nhomVang.length > 0) {
    html += `<tr class="nhom-hang-bang"><td colspan="5">Nhóm Vàng Mỹ Nghệ &amp; Trang Sức Ancarat (9999 / 750)</td></tr>`;
    html += nhomVang.map(renderHang).join('');
  }
  tbody.innerHTML = html;
}

function chonCheDoLichSu(mode, btn) {
  HUB.cheDoLichSu = mode;
  document.querySelectorAll('#boChuyenKyLichSu button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  veBangLichSu();
}

async function veBangLichSu() {
  const p = api();
  const tbody = document.getElementById('thanBangLichSu');
  if (!tbody) return;
  const targetRange = HUB.cheDoLichSu === 'intraday' ? '1d' : '1mo';
  const res = await p.taiLichSuGia(HUB.kimLoai, targetRange);
  const rawDesc = [...(res.points || [])].reverse();

  // Loại bỏ mốc thời gian trùng lặp khi hiển thị
  const seenTime = new Set();
  const pts = [];
  for (const pt of rawDesc) {
    const label = p.dinhDangNgayDayDu(pt.t, targetRange);
    if (!seenTime.has(label)) {
      seenTime.add(label);
      pts.push({ ...pt, label });
    }
    if (pts.length >= 16) break;
  }

  if (pts.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="can-giua" style="padding:20px;">Đang cập nhật lịch sử...</td></tr>`;
    return;
  }

  tbody.innerHTML = pts.map(pt => {
    const luong = p.tinhGiaNoiDia(HUB.kimLoai, pt.c, p.GRAM_PER_LUONG);
    const kg = p.tinhGiaNoiDia(HUB.kimLoai, pt.c, p.GRAM_PER_KG);
    return `
      <tr>
        <td class="cot-don-vi">${pt.label}</td>
        <td class="can-phai gia-mua">${p.formatSo(luong.mua)}</td>
        <td class="can-phai gia-ban">${p.formatSo(luong.ban)}</td>
        <td class="can-phai gia-ban">${p.formatSo(kg.ban)}</td>
        <td class="can-phai">${p.formatUsd(pt.c)}</td>
      </tr>
    `;
  }).join('');
}

/* =======================================================
   BẢNG QUY ĐỔI THẾ GIỚI & CÔNG CỤ TÍNH GIÁ (CỘT PHẢI)
======================================================= */
function chonBangQuyDoiQt(kl, btn) {
  HUB.nhomQuyDoiQt = kl;
  document.querySelectorAll('.tab-qt-nho button').forEach(b => b.classList.remove('dang-chon'));
  if (btn) btn.classList.add('dang-chon');
  veBangQuyDoiQt();
}

function veBangQuyDoiQt() {
  const p = api();
  const tbody = document.getElementById('thanBangQuyDoiQt');
  if (!tbody) return;
  const usdOz = p.layGiaSpot(HUB.nhomQuyDoiQt);
  const donVis = [
    { ten: '1 Troy Ounce', phu: '31,10g', gram: p.GRAM_PER_OZ },
    { ten: '1 Gram', phu: '1,00g', gram: 1 },
    { ten: '1 Chỉ', phu: '3,75g', gram: p.GRAM_PER_CHI },
    { ten: '1 Lượng (Cây)', phu: '37,50g', gram: p.GRAM_PER_LUONG },
    { ten: '1 Kilogram', phu: '1.000g', gram: p.GRAM_PER_KG }
  ];

  tbody.innerHTML = donVis.map(dv => {
    const usd = usdOz * (dv.gram / p.GRAM_PER_OZ);
    const vnd = usd * p.state.usdVnd;
    return `
      <tr>
        <td><strong>${dv.ten}</strong> <small>(${dv.phu})</small></td>
        <td class="can-phai">${p.formatUsd(usd, usd < 10 ? 3 : 2)}</td>
        <td class="can-phai"><strong>${p.formatVnd(p.lamTronTien(vnd, 100))}</strong></td>
      </tr>
    `;
  }).join('');
}

function napDanhSachSanPhamTinhGia(tuKhoa = '') {
  const select = document.getElementById('chonSanPhamTinhGia');
  if (!select) return;
  const cu = select.value;
  const q = boDauTiengViet(tuKhoa);
  const ds = DANH_MUC_BANG_GIA.filter(item => !q || boDauTiengViet(item.ten + ' ' + item.bienThe.join(' ')).includes(q));

  if (ds.length === 0) {
    select.innerHTML = `<option value="">Không tìm thấy sản phẩm phù hợp</option>`;
    return;
  }
  select.innerHTML = ds.map(item => `<option value="${item.id}">${item.ten} (${item.donViHienThi})</option>`).join('');
  if (ds.some(i => i.id === cu)) select.value = cu;
}

function locDanhSachTinhGia() {
  napDanhSachSanPhamTinhGia(document.getElementById('timSanPhamTinhGia')?.value || '');
  tinhGiaSanPham();
}

function napVaoCongCuTinh(itemId) {
  const item = DANH_MUC_BANG_GIA.find(i => i.id === itemId);
  if (!item) return;
  const timEl = document.getElementById('timSanPhamTinhGia');
  if (timEl) timEl.value = '';
  napDanhSachSanPhamTinhGia('');
  const select = document.getElementById('chonSanPhamTinhGia');
  if (select) select.value = item.id;

  const dvSelect = document.getElementById('chonDonViTinh');
  const klInput = document.getElementById('nhapKhoiLuongTinh');
  if (dvSelect && klInput) {
    if (item.gramChuan === 1000) { dvSelect.value = 'kg'; klInput.value = '1'; }
    else if (item.gramChuan === 187.5) { dvSelect.value = 'luong'; klInput.value = '5'; }
    else if (item.gramChuan === 3.75) { dvSelect.value = 'chi'; klInput.value = '1'; }
    else if (item.gramChuan === 0.375) { dvSelect.value = 'phan'; klInput.value = '1'; }
    else { dvSelect.value = 'luong'; klInput.value = '1'; }
  }

  tinhGiaSanPham();
  document.getElementById('congCuTinhGia')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function datKhoiLuongNhanh(so, donVi) {
  const klInput = document.getElementById('nhapKhoiLuongTinh');
  const dvSelect = document.getElementById('chonDonViTinh');
  if (klInput) klInput.value = so;
  if (dvSelect) dvSelect.value = donVi;
  tinhGiaSanPham();
}

function tinhGiaSanPham() {
  const p = api();
  const itemId = document.getElementById('chonSanPhamTinhGia')?.value;
  const item = DANH_MUC_BANG_GIA.find(i => i.id === itemId) || DANH_MUC_BANG_GIA[0];
  if (!item || !p) return;

  const giaChuan = tinhGiaMucBangGia(item);
  document.getElementById('tinhGiaDonViMua').textContent = p.formatVnd(giaChuan.mua);
  document.getElementById('tinhGiaDonViBan').textContent = p.formatVnd(giaChuan.ban);
  document.getElementById('tinhGiaDonViNhanMua').textContent = `/ ${item.donViHienThi}`;
  document.getElementById('tinhGiaDonViNhanBan').textContent = `/ ${item.donViHienThi}`;

  const giaTriNhap = Math.max(0, Number(document.getElementById('nhapKhoiLuongTinh')?.value || 0));
  const dv = document.getElementById('chonDonViTinh')?.value || 'luong';
  const gramMap = {
    luong: p.GRAM_PER_LUONG,
    chi: p.GRAM_PER_CHI,
    phan: p.GRAM_PER_PHAN,
    gram: 1,
    kg: p.GRAM_PER_KG
  };
  const tongGram = giaTriNhap * (gramMap[dv] || p.GRAM_PER_LUONG);
  const heSo = tongGram / item.gramChuan;

  const tongMua = p.lamTronTien(giaChuan.mua * heSo, 1000);
  const tongBan = p.lamTronTien(giaChuan.ban * heSo, 1000);
  const spread = Math.max(0, tongBan - tongMua);
  const spreadPct = tongBan > 0 ? (spread / tongBan) * 100 : 0;

  document.getElementById('kqTongBan').textContent = p.formatVnd(tongBan);
  document.getElementById('kqTongMua').textContent = p.formatVnd(tongMua);
  document.getElementById('kqChenhLech').textContent = `${p.formatVnd(spread)} (${p.formatSo(spreadPct, 2)}%)`;
  document.getElementById('kqQuyDoiGram').textContent =
    `${p.formatSo(tongGram / p.GRAM_PER_LUONG, 2)} lượng = ${p.formatSo(tongGram / p.GRAM_PER_CHI, 2)} chỉ = ${p.formatSo(tongGram, 2)} g`;
}

function themTuCongCuVaoGio() {
  const itemId = document.getElementById('chonSanPhamTinhGia')?.value;
  const item = DANH_MUC_BANG_GIA.find(i => i.id === itemId);
  if (item && typeof themVaoGio === 'function') {
    themVaoGio(item.spId);
    moGioHang();
  }
}

async function lamMoiDuLieuLive(thuCong = false) {
  await api().taiGiaLive();
  capNhatTrangThaiApiUi();
  capNhatTatCaSoLieu();
  await taiVaVeBieuDo();
  if (thuCong && typeof hienThongBao === 'function') {
    hienThongBao(api().state.liveOk
      ? `Đã cập nhật giá trực tiếp (${api().state.nguonSpot})`
      : 'Đang dùng dữ liệu tham chiếu (kiểm tra kết nối mạng)');
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  napDanhSachSanPhamTinhGia();
  capNhatTrangThaiApiUi();
  capNhatTatCaSoLieu();

  await api().taiGiaLive();
  capNhatTrangThaiApiUi();
  capNhatTatCaSoLieu();
  await taiVaVeBieuDo();

  setInterval(async () => {
    await api().taiGiaLive();
    capNhatTrangThaiApiUi();
    capNhatTatCaSoLieu();
  }, 20000);
});
