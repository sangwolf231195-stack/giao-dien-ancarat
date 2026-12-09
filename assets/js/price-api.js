/* =======================================================
   MODULE DÙNG CHUNG: API GIÁ VÀNG/BẠC REAL-TIME & BIỂU ĐỒ SO SÁNH
   Dùng chung cho index.html (home.js) và bieu-do-gia-vang-bac.html (gia-bac.js)
======================================================= */
(function (global) {
  const GRAM_PER_OZ = 31.1034768;
  const GRAM_PER_LUONG = 37.5;
  const GRAM_PER_CHI = 3.75;
  const GRAM_PER_PHAN = 0.375;
  const GRAM_PER_KG = 1000;

  // Hệ số quy chiếu giá nội địa Ancarat so với giá quốc tế quy đổi (VAT, phí nhập khẩu, chế tác)
  const HE_SO_NOI_DIA = {
    bac: { mua: 1.0947, ban: 1.1255, lamTron: 1000 },
    vang: { mua: 1.1282, ban: 1.1620, lamTron: 10000 }
  };

  const KHOANG_MAP = {
    '1d': { interval: '5m', nhan: 'Hôm nay (1D)' },
    '5d': { interval: '15m', nhan: '5 Ngày' },
    '1mo': { interval: '1d', nhan: '1 Tháng' },
    '3mo': { interval: '1d', nhan: '3 Tháng' },
    'ytd': { interval: '1d', nhan: 'Từ Đầu Năm' },
    '1y': { interval: '1d', nhan: '1 Năm' },
    '2y': { interval: '1d', nhan: '2 Năm' }
  };

  const state = {
    xagUsd: 45.46,
    xauUsd: 3774.67,
    usdVnd: 26002.5,
    xagPrev: 45.30,
    xauPrev: 3768.0,
    capNhatLuc: new Date(),
    liveOk: false,
    nguonSpot: 'Đang kết nối...',
    cacheChart: {}
  };

  function lamTronTien(gia, buoc = 1000) {
    return Math.round(gia / buoc) * buoc;
  }

  function formatVnd(so) {
    return Math.round(so || 0).toLocaleString('vi-VN') + ' đ';
  }

  function formatSo(so, le = 0) {
    return Number(so || 0).toLocaleString('vi-VN', {
      minimumFractionDigits: le,
      maximumFractionDigits: le
    });
  }

  function formatUsd(so, le = 2) {
    return '$' + Number(so || 0).toLocaleString('en-US', {
      minimumFractionDigits: le,
      maximumFractionDigits: le
    });
  }

  function tinhGiaTheGioiVnd(usdPerOz, gram = GRAM_PER_LUONG) {
    return usdPerOz * (gram / GRAM_PER_OZ) * state.usdVnd;
  }

  function tinhGiaNoiDia(kimLoai, usdPerOz, gram = GRAM_PER_LUONG) {
    const hs = HE_SO_NOI_DIA[kimLoai];
    const worldVnd = tinhGiaTheGioiVnd(usdPerOz, gram);
    const mua = lamTronTien(worldVnd * hs.mua, hs.lamTron);
    const ban = lamTronTien(worldVnd * hs.ban, hs.lamTron);
    return { mua, ban, worldVnd };
  }

  function layGiaSpot(kimLoai) {
    return kimLoai === 'bac' ? state.xagUsd : state.xauUsd;
  }

  function quyDoiDonVi(usdPerOz, kimLoai, donVi) {
    if (donVi === 'oz_usd') {
      return { mua: usdPerOz, ban: usdPerOz, world: usdPerOz };
    }
    const gram = donVi === 'chi' ? GRAM_PER_CHI : (donVi === 'kg' ? GRAM_PER_KG : GRAM_PER_LUONG);
    const res = tinhGiaNoiDia(kimLoai, usdPerOz, gram);
    return { mua: res.mua, ban: res.ban, world: res.worldVnd };
  }

  function dinhDangGiaTruc(val, donVi) {
    if (donVi === 'oz_usd') {
      return '$' + val.toLocaleString('en-US', {
        minimumFractionDigits: val < 100 ? 2 : 0,
        maximumFractionDigits: val < 100 ? 2 : 0
      });
    }
    if (val >= 1000000) {
      return (val / 1000000).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tr';
    }
    return Math.round(val).toLocaleString('vi-VN');
  }

  function dinhDangMocThoiGian(unixSec, range) {
    const d = new Date(unixSec * 1000);
    const pad = n => String(n).padStart(2, '0');
    if (range === '1d') return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    if (range === '5d') return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).slice(-2)}`;
  }

  function dinhDangNgayDayDu(unixSec, range) {
    const d = new Date(unixSec * 1000);
    const pad = n => String(n).padStart(2, '0');
    const ngay = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    if (range === '1d' || range === '5d') {
      return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${ngay}`;
    }
    return ngay;
  }

  async function fetchJsonCoTimeout(url, ms = 7000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function taiGiaLive() {
    let spotOk = false;
    let nguon = '';

    try {
      const [xag, xau] = await Promise.all([
        fetchJsonCoTimeout('https://api.gold-api.com/price/XAG'),
        fetchJsonCoTimeout('https://api.gold-api.com/price/XAU')
      ]);
      if (xag && Number(xag.price) > 0 && xau && Number(xau.price) > 0) {
        state.xagUsd = Number(xag.price);
        state.xauUsd = Number(xau.price);
        spotOk = true;
        nguon = 'gold-api.com';
      }
    } catch (e) {
      // Thử sang API dự phòng
    }

    if (!spotOk) {
      try {
        const spot = await fetchJsonCoTimeout('https://xaus.com/api/v1/spot');
        if (spot && Number(spot.silver_usd_oz) > 0 && Number(spot.spot_usd_oz) > 0) {
          state.xagUsd = Number(spot.silver_usd_oz);
          state.xauUsd = Number(spot.spot_usd_oz);
          spotOk = true;
          nguon = 'xaus.com';
        }
      } catch (e2) {
        // Giữ giá hiện có
      }
    }

    try {
      const fx = await fetchJsonCoTimeout('https://open.er-api.com/v6/latest/USD');
      if (fx && fx.rates && Number(fx.rates.VND) > 10000) {
        state.usdVnd = Number(fx.rates.VND);
      }
    } catch (e3) {
      // Giữ tỷ giá mặc định
    }

    state.capNhatLuc = new Date();
    state.liveOk = spotOk;
    state.nguonSpot = spotOk ? nguon : 'Tham chiếu ngoại tuyến';
    return state;
  }

  function taoChuoiDuPhong(kimLoai, range) {
    const giaCuoi = layGiaSpot(kimLoai);
    const soDiem = range === '1d' ? 42 : (range === '5d' ? 54 : (range === '1mo' ? 24 : 56));
    const buocSec = range === '1d' ? 1800 : (range === '5d' ? 7200 : 86400);
    const nowSec = Math.floor(Date.now() / 1000);
    const bienDo = range === '1d' ? 0.014 : (range === '5d' ? 0.032 : 0.085);

    const pts = [];
    let cur = giaCuoi * (1 - bienDo * 0.35);
    for (let i = 0; i < soDiem; i++) {
      const t = nowSec - (soDiem - 1 - i) * buocSec;
      const song = Math.sin(i * 0.45) * bienDo * 0.16 + Math.cos(i * 0.21) * bienDo * 0.1;
      const target = i === soDiem - 1 ? giaCuoi : cur * (1 + song * 0.25);
      const open = i === 0 ? target : pts[i - 1].c;
      const close = i === soDiem - 1 ? giaCuoi : target;
      const spread = Math.abs(close - open) + giaCuoi * 0.004;
      pts.push({
        t,
        o: open,
        h: Math.max(open, close) + spread * 0.45,
        l: Math.min(open, close) - spread * 0.45,
        c: close,
        v: 40 + (i % 10) * 12
      });
      cur = close;
    }
    return { points: pts, isLive: false };
  }

  async function taiLichSuGia(kimLoai, range) {
    const cacheKey = `${kimLoai}_${range}`;
    const cached = state.cacheChart[cacheKey];
    if (cached && (Date.now() - cached.fetchedAt < 60000)) {
      return cached;
    }

    const symbol = kimLoai === 'bac' ? 'silver' : 'xau';
    const interval = (KHOANG_MAP[range] || KHOANG_MAP['1mo']).interval;
    const url = `https://xaus.com/api/v1/chart?symbol=${symbol}&range=${range}&interval=${interval}`;

    try {
      const json = await fetchJsonCoTimeout(url, 8000);
      const valid = (json.points || []).filter(p => Number.isFinite(p.c) && p.c > 0 && Number.isFinite(p.t));
      if (valid.length >= 2) {
        const payload = { points: valid, isLive: true, fetchedAt: Date.now() };
        state.cacheChart[cacheKey] = payload;
        return payload;
      }
    } catch (e) {
      // Dùng dữ liệu dự phòng khi ngoại tuyến
    }

    const fallback = taoChuoiDuPhong(kimLoai, range);
    fallback.fetchedAt = Date.now();
    return fallback;
  }

  /* Vẽ biểu đồ so sánh Giá Ancarat (Bán ra / Mua vào) vs Giá Thế giới quy đổi (thể hiện độ lệch) */
  function veBieuDoSoSanh(opts) {
    const {
      svg,
      tooltip,
      points,
      kimLoai,
      range,
      donVi = 'luong',
      kieuVe = 'comparison', // 'comparison' | 'candle'
      width = 960,
      height = 330,
      showBid = true
    } = opts;

    if (!svg) return [];
    if (!points || points.length < 2) {
      svg.innerHTML = `<text x="${width / 2}" y="${height / 2}" text-anchor="middle" fill="#555555" font-size="13">Không đủ dữ liệu để hiển thị biểu đồ</text>`;
      return [];
    }

    const padL = 14;
    const padR = 72;
    const padT = 18;
    const padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const chiXemUsd = donVi === 'oz_usd';
    const laNen = kieuVe === 'candle';

    const mapped = points.map(p => {
      const val = quyDoiDonVi(p.c, kimLoai, donVi);
      const factor = chiXemUsd ? 1 : tinhGiaTheGioiVnd(1, donVi === 'chi' ? GRAM_PER_CHI : (donVi === 'kg' ? GRAM_PER_KG : GRAM_PER_LUONG));
      const chenhVnd = val.ban - val.world;
      const chenhPct = val.world > 0 ? (chenhVnd / val.world) * 100 : 0;
      return {
        t: p.t,
        mua: val.mua,
        ban: val.ban,
        world: val.world,
        usd: p.c,
        chenhVnd,
        chenhPct,
        o: (p.o || p.c) * factor,
        h: (p.h || p.c) * factor,
        l: (p.l || p.c) * factor,
        c: p.c * factor
      };
    });

    let minV = Infinity;
    let maxV = -Infinity;
    mapped.forEach(m => {
      if (laNen) {
        minV = Math.min(minV, m.l);
        maxV = Math.max(maxV, m.h);
      } else if (chiXemUsd) {
        minV = Math.min(minV, m.world);
        maxV = Math.max(maxV, m.world);
      } else {
        minV = Math.min(minV, m.world, showBid ? m.mua : m.ban);
        maxV = Math.max(maxV, m.ban);
      }
    });

    if (maxV <= minV) {
      maxV = minV * 1.02;
      minV = minV * 0.98;
    }
    const bufer = (maxV - minV) * 0.1;
    minV -= bufer;
    maxV += bufer;

    const toX = idx => padL + (idx / (mapped.length - 1)) * plotW;
    const toY = v => padT + ((maxV - v) / (maxV - minV)) * plotH;

    let gridHtml = '';
    for (let i = 0; i <= 4; i++) {
      const ratio = i / 4;
      const y = padT + ratio * plotH;
      const val = maxV - ratio * (maxV - minV);
      const dash = i === 4 ? '' : 'stroke-dasharray="3 3"';
      gridHtml += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}" stroke="${i === 4 ? '#DFD5C7' : '#EDE5D8'}" ${dash} />`;
      gridHtml += `<text x="${padL + plotW + 7}" y="${(y + 4).toFixed(1)}" fill="#555555" font-size="10.5">${dinhDangGiaTruc(val, donVi)}</text>`;
    }

    let xLabelsHtml = '';
    const soMocX = Math.min(width < 600 ? 4 : 6, mapped.length);
    for (let i = 0; i < soMocX; i++) {
      const idx = Math.round((i / (soMocX - 1)) * (mapped.length - 1));
      const x = toX(idx);
      const anchor = i === 0 ? 'start' : (i === soMocX - 1 ? 'end' : 'middle');
      xLabelsHtml += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="${anchor}" fill="#555555" font-size="10.5">${dinhDangMocThoiGian(mapped[idx].t, range)}</text>`;
    }

    let seriesHtml = '';
    const uid = svg.id || 'bd';
    if (laNen) {
      const candleW = Math.max(2.5, Math.min(10, (plotW / mapped.length) * 0.62));
      seriesHtml = mapped.map((m, i) => {
        const cx = toX(i);
        const yH = toY(m.h);
        const yL = toY(m.l);
        const yO = toY(m.o);
        const yC = toY(m.c);
        const color = m.c >= m.o ? '#157347' : '#A00024';
        const top = Math.min(yO, yC);
        const bodyH = Math.max(1.5, Math.abs(yC - yO));
        return `<line x1="${cx.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${color}" stroke-width="1.2" /><rect x="${(cx - candleW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${candleW.toFixed(1)}" height="${bodyH.toFixed(1)}" fill="${color}" />`;
      }).join('');
    } else if (chiXemUsd) {
      const pts = mapped.map((m, i) => `${toX(i).toFixed(1)},${toY(m.world).toFixed(1)}`);
      const dLine = 'M ' + pts.join(' L ');
      const dArea = `${dLine} L ${toX(mapped.length - 1).toFixed(1)} ${padT + plotH} L ${padL} ${padT + plotH} Z`;
      seriesHtml = `
        <defs><linearGradient id="${uid}_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B8860B" stop-opacity="0.22" /><stop offset="100%" stop-color="#B8860B" stop-opacity="0.01" /></linearGradient></defs>
        <path d="${dArea}" fill="url(#${uid}_w)" />
        <path d="${dLine}" fill="none" stroke="#B8860B" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="${toX(mapped.length - 1).toFixed(1)}" cy="${toY(mapped[mapped.length - 1].world).toFixed(1)}" r="4" fill="#B8860B" stroke="#FFFFFF" stroke-width="1.8" />
      `;
    } else {
      const ptsBan = mapped.map((m, i) => `${toX(i).toFixed(1)},${toY(m.ban).toFixed(1)}`);
      const ptsWorld = mapped.map((m, i) => `${toX(i).toFixed(1)},${toY(m.world).toFixed(1)}`);
      const ptsWorldRev = [...mapped].reverse().map((m, idx) => `${toX(mapped.length - 1 - idx).toFixed(1)},${toY(m.world).toFixed(1)}`);
      const dBan = 'M ' + ptsBan.join(' L ');
      const dWorld = 'M ' + ptsWorld.join(' L ');
      // Vùng chênh lệch giữa Bán ra Ancarat và Giá thế giới quy đổi
      const dSpreadBand = `M ${ptsBan.join(' L ')} L ${ptsWorldRev.join(' L ')} Z`;

      let muaLine = '';
      if (showBid) {
        const ptsMua = mapped.map((m, i) => `${toX(i).toFixed(1)},${toY(m.mua).toFixed(1)}`);
        const dMua = 'M ' + ptsMua.join(' L ');
        muaLine = `
          <path d="${dMua}" fill="none" stroke="#157347" stroke-width="1.8" stroke-linejoin="round" />
          <circle cx="${toX(mapped.length - 1).toFixed(1)}" cy="${toY(mapped[mapped.length - 1].mua).toFixed(1)}" r="3.4" fill="#157347" stroke="#FFFFFF" stroke-width="1.4" />
        `;
      }

      seriesHtml = `
        <defs>
          <linearGradient id="${uid}_band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7A0019" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#E7C27D" stop-opacity="0.12" />
          </linearGradient>
        </defs>
        <path d="${dSpreadBand}" fill="url(#${uid}_band)" />
        <path d="${dWorld}" fill="none" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="5 3" stroke-linejoin="round" />
        ${muaLine}
        <path d="${dBan}" fill="none" stroke="#7A0019" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="${toX(mapped.length - 1).toFixed(1)}" cy="${toY(mapped[mapped.length - 1].world).toFixed(1)}" r="3.2" fill="#B8860B" stroke="#FFFFFF" stroke-width="1.4" />
        <circle cx="${toX(mapped.length - 1).toFixed(1)}" cy="${toY(mapped[mapped.length - 1].ban).toFixed(1)}" r="4" fill="#7A0019" stroke="#E7C27D" stroke-width="2" />
      `;
    }

    svg.innerHTML = `
      ${gridHtml}
      ${xLabelsHtml}
      ${seriesHtml}
      <g class="lop-crosshair" visibility="hidden">
        <line class="ch-line" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="#7A0019" stroke-width="1" stroke-dasharray="3 3" />
        <circle class="ch-dot-ban" cx="0" cy="0" r="4.5" fill="#7A0019" stroke="#FFFFFF" stroke-width="1.5" />
        <circle class="ch-dot-mua" cx="0" cy="0" r="3.8" fill="#157347" stroke="#FFFFFF" stroke-width="1.5" />
        <circle class="ch-dot-world" cx="0" cy="0" r="3.8" fill="#B8860B" stroke="#FFFFFF" stroke-width="1.5" />
      </g>
      <rect class="vung-tuong-tac" x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor:crosshair;" />
    `;

    if (tooltip) {
      const vung = svg.querySelector('.vung-tuong-tac');
      const chGroup = svg.querySelector('.lop-crosshair');
      const chLine = svg.querySelector('.ch-line');
      const dotBan = svg.querySelector('.ch-dot-ban');
      const dotMua = svg.querySelector('.ch-dot-mua');
      const dotWorld = svg.querySelector('.ch-dot-world');

      const xuLyHover = clientX => {
        const rect = svg.getBoundingClientRect();
        if (!rect.width) return;
        const relX = ((clientX - rect.left) / rect.width) * width;
        const ratio = Math.max(0, Math.min(1, (relX - padL) / plotW));
        const idx = Math.round(ratio * (mapped.length - 1));
        const item = mapped[idx];
        if (!item) return;

        const x = toX(idx);
        chLine.setAttribute('x1', x);
        chLine.setAttribute('x2', x);

        if (laNen) {
          dotBan.setAttribute('cx', x);
          dotBan.setAttribute('cy', toY(item.c));
          dotMua.setAttribute('visibility', 'hidden');
          dotWorld.setAttribute('visibility', 'hidden');
        } else if (chiXemUsd) {
          dotBan.setAttribute('visibility', 'hidden');
          dotMua.setAttribute('visibility', 'hidden');
          dotWorld.setAttribute('visibility', 'visible');
          dotWorld.setAttribute('cx', x);
          dotWorld.setAttribute('cy', toY(item.world));
        } else {
          dotBan.setAttribute('visibility', 'visible');
          dotBan.setAttribute('cx', x);
          dotBan.setAttribute('cy', toY(item.ban));
          dotMua.setAttribute('visibility', showBid ? 'visible' : 'hidden');
          if (showBid) {
            dotMua.setAttribute('cx', x);
            dotMua.setAttribute('cy', toY(item.mua));
          }
          dotWorld.setAttribute('visibility', 'visible');
          dotWorld.setAttribute('cx', x);
          dotWorld.setAttribute('cy', toY(item.world));
        }
        chGroup.setAttribute('visibility', 'visible');

        const buocTron = kimLoai === 'bac' ? 1000 : 10000;
        let body = '';
        if (laNen) {
          body = `
            <div class="tt-hang"><span>Đóng cửa:</span><strong>${formatVnd(lamTronTien(item.c, buocTron))}</strong></div>
            <div class="tt-hang"><span>Thế giới:</span><strong>${formatUsd(item.usd)}/oz</strong></div>
          `;
        } else if (chiXemUsd) {
          body = `<div class="tt-hang"><span>Thế giới:</span><strong>${formatUsd(item.usd)}/oz</strong></div>`;
        } else {
          body = `
            <div class="tt-hang"><span>Bán ra Ancarat:</span><strong>${formatVnd(item.ban)}</strong></div>
            ${showBid ? `<div class="tt-hang"><span>Mua vào Ancarat:</span><strong>${formatVnd(item.mua)}</strong></div>` : ''}
            <div class="tt-hang"><span>Thế giới quy đổi:</span><strong>${formatVnd(lamTronTien(item.world, buocTron))}</strong></div>
            <div class="tt-hang"><span>Độ lệch nội/ngoại:</span><strong>+${formatVnd(lamTronTien(item.chenhVnd, buocTron))} (+${formatSo(item.chenhPct, 1)}%)</strong></div>
          `;
        }

        tooltip.innerHTML = `<div class="tt-ngay">${dinhDangNgayDayDu(item.t, range)}</div>${body}`;
        tooltip.hidden = false;

        const px = (x / width) * rect.width;
        const boxW = Math.min(240, rect.width - 20);
        const leftPos = px > rect.width * 0.56 ? Math.max(8, px - boxW - 12) : Math.min(rect.width - boxW - 8, px + 12);
        tooltip.style.left = `${leftPos}px`;
      };

      vung.addEventListener('mousemove', e => xuLyHover(e.clientX));
      vung.addEventListener('touchmove', e => {
        if (e.touches && e.touches[0]) xuLyHover(e.touches[0].clientX);
      }, { passive: true });
      vung.addEventListener('mouseleave', () => {
        chGroup.setAttribute('visibility', 'hidden');
        tooltip.hidden = true;
      });
    }

    return mapped;
  }

  global.AncaratPriceApi = {
    GRAM_PER_OZ,
    GRAM_PER_LUONG,
    GRAM_PER_CHI,
    GRAM_PER_PHAN,
    GRAM_PER_KG,
    HE_SO_NOI_DIA,
    KHOANG_MAP,
    state,
    lamTronTien,
    formatVnd,
    formatSo,
    formatUsd,
    tinhGiaTheGioiVnd,
    tinhGiaNoiDia,
    layGiaSpot,
    quyDoiDonVi,
    dinhDangGiaTruc,
    dinhDangMocThoiGian,
    dinhDangNgayDayDu,
    taiGiaLive,
    taiLichSuGia,
    taoChuoiDuPhong,
    veBieuDoSoSanh
  };
})(window);
