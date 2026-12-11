/* Tự động đóng gói từ thư mục popup product detail/ để chạy được cả trên file:// lẫn Vercel HTTPS */
window.AncaratPopupGuides = (function () {
  const HTML_MAP = {};
  const INIT_MAP = {};
  HTML_MAP["ring"] = "<div id=\"anc-ring-guide\" class=\"anc-rg\">\n  <style>\n    #anc-ring-guide {\n      --red: #7A0019;\n      --red-soft: #FAF2F4;\n      --bk: #000000;\n      --txt: #1A1A1A;\n      --muted: #5C5C5C;\n      --bd: #E5DADE;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n      width: 100%;\n      max-width: 440px;\n      margin: 0 auto;\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 12px;\n      overflow: hidden;\n      color: var(--txt);\n      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.07);\n      box-sizing: border-box;\n      line-height: 1.4;\n      -webkit-tap-highlight-color: transparent;\n    }\n    #anc-ring-guide * { box-sizing: border-box; }\n    #anc-ring-guide button { touch-action: manipulation; font-family: inherit; }\n\n    /* Header */\n    #anc-ring-guide .rg-hd {\n      background: var(--red);\n      color: #fff;\n      padding: 11px 14px;\n      text-align: center;\n    }\n    #anc-ring-guide .rg-hd h2 {\n      margin: 0;\n      font-size: 14px;\n      font-weight: 700;\n      letter-spacing: 0.6px;\n      text-transform: uppercase;\n      color: #fff;\n    }\n\n    /* 3 Tabs */\n    #anc-ring-guide .rg-tabs {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n    }\n    #anc-ring-guide .rg-tab {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n      padding: 8px 4px;\n      border: none;\n      border-bottom: 2.5px solid transparent;\n      background: transparent;\n      color: var(--muted);\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-ring-guide .rg-tab.active {\n      background: #fff;\n      color: var(--red);\n      border-bottom-color: var(--red);\n    }\n    #anc-ring-guide .rg-tab-t {\n      font-size: 12px;\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    #anc-ring-guide .rg-tab-s {\n      font-size: 10px;\n      color: #666;\n      background: #EFE9EB;\n      padding: 1px 6px;\n      border-radius: 8px;\n      font-weight: 600;\n    }\n    #anc-ring-guide .rg-tab.active .rg-tab-s {\n      background: var(--red-soft);\n      color: var(--red);\n    }\n\n    /* Body */\n    #anc-ring-guide .rg-body { padding: 12px; }\n    #anc-ring-guide .rg-panel { display: none; }\n    #anc-ring-guide .rg-panel.active { display: block; animation: ancFade .18s ease; }\n    @keyframes ancFade { from { opacity: 0; } to { opacity: 1; } }\n\n    /* Custom Range Slider tối ưu chạm Mobile */\n    #anc-ring-guide input[type=\"range\"] {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 100%;\n      height: 5px;\n      background: #E7DCE0;\n      border-radius: 4px;\n      outline: none;\n      margin: 7px 0 3px;\n      cursor: pointer;\n    }\n    #anc-ring-guide input[type=\"range\"]::-webkit-slider-thumb {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n    #anc-ring-guide input[type=\"range\"]::-moz-range-thumb {\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n\n    /* ===== TAB 1: ƯỚC LƯỢNG NHANH ===== */\n    #anc-ring-guide .est-top {\n      display: grid;\n      grid-template-columns: 112px 1fr;\n      gap: 10px;\n      align-items: center;\n      margin-bottom: 10px;\n    }\n    #anc-ring-guide .hand-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 6px 4px 4px;\n      text-align: center;\n    }\n    #anc-ring-guide .hand-cap {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--muted);\n      margin-bottom: 2px;\n    }\n    #anc-ring-guide .hand-svg {\n      width: 100%;\n      max-width: 102px;\n      height: auto;\n      display: block;\n      margin: 0 auto;\n    }\n    #anc-ring-guide .f-hit { cursor: pointer; }\n\n    #anc-ring-guide .est-right {\n      display: flex;\n      flex-direction: column;\n      gap: 7px;\n    }\n    #anc-ring-guide .lbl {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      font-size: 11px;\n      font-weight: 700;\n      color: var(--bk);\n      margin-bottom: 3px;\n    }\n    #anc-ring-guide .seg { display: flex; gap: 4px; }\n    #anc-ring-guide .seg-2x2 {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 4px;\n    }\n    #anc-ring-guide .btn-opt {\n      flex: 1;\n      height: 29px;\n      padding: 0 4px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11.5px;\n      font-weight: 600;\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-ring-guide .btn-opt.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-ring-guide .btn-cloth {\n      flex: 1;\n      height: 27px;\n      padding: 0;\n      border: 1px solid var(--bd);\n      border-radius: 5px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-ring-guide .btn-cloth.active {\n      background: var(--red-soft);\n      border-color: var(--red);\n      color: var(--red);\n    }\n    #anc-ring-guide .btn-f.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n\n    #anc-ring-guide .est-sliders {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 10px;\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 8px 10px;\n      margin-bottom: 8px;\n    }\n    #anc-ring-guide .chip {\n      background: var(--bk);\n      color: #fff;\n      padding: 1px 6px;\n      border-radius: 10px;\n      font-size: 10.5px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-ring-guide .shape-row {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 10px;\n    }\n    #anc-ring-guide .shape-row > span {\n      font-size: 11px;\n      font-weight: 700;\n      white-space: nowrap;\n      color: var(--bk);\n    }\n\n    /* ===== TAB 2: ĐO BẰNG GIẤY / CHỈ ===== */\n    #anc-ring-guide .step-grid {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 8px;\n      margin-bottom: 10px;\n    }\n    #anc-ring-guide .step-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 8px;\n      text-align: center;\n    }\n    #anc-ring-guide .step-tag {\n      display: inline-block;\n      background: var(--bk);\n      color: #fff;\n      font-size: 10px;\n      font-weight: 700;\n      padding: 1px 7px;\n      border-radius: 10px;\n      margin-bottom: 4px;\n    }\n    #anc-ring-guide .step-card svg {\n      width: 100%;\n      max-width: 165px;\n      height: auto;\n      display: block;\n      margin: 0 auto 5px;\n    }\n    #anc-ring-guide .step-card p {\n      margin: 0;\n      font-size: 11px;\n      color: var(--txt);\n      line-height: 1.35;\n    }\n\n    /* Stage đo tương tác */\n    #anc-ring-guide .stage {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 10px;\n      margin-bottom: 10px;\n    }\n    #anc-ring-guide .ctrl-hd {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 6px;\n    }\n    #anc-ring-guide .ctrl-lbl {\n      font-size: 12px;\n      font-weight: 700;\n      color: var(--bk);\n    }\n    #anc-ring-guide .stepper {\n      display: inline-flex;\n      align-items: center;\n      border: 1px solid var(--bk);\n      border-radius: 6px;\n      overflow: hidden;\n      background: #fff;\n    }\n    #anc-ring-guide .st-btn {\n      width: 28px;\n      height: 26px;\n      border: none;\n      background: var(--bk);\n      color: #fff;\n      font-size: 15px;\n      font-weight: 700;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n    #anc-ring-guide .st-btn:active { background: var(--red); }\n    #anc-ring-guide .st-val {\n      min-width: 62px;\n      text-align: center;\n      font-size: 12.5px;\n      font-weight: 700;\n      color: var(--red);\n      padding: 0 5px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-ring-guide .r-marks {\n      display: flex;\n      justify-content: space-between;\n      font-size: 10px;\n      color: var(--muted);\n      font-variant-numeric: tabular-nums;\n    }\n\n    /* Hộp Kết quả */\n    #anc-ring-guide .res-box {\n      background: var(--red-soft);\n      border: 1.5px solid var(--red);\n      border-radius: 9px;\n      padding: 10px 12px;\n    }\n    #anc-ring-guide .res-top {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 8px;\n    }\n    #anc-ring-guide .res-tag {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--muted);\n      text-transform: uppercase;\n      letter-spacing: 0.3px;\n    }\n    #anc-ring-guide .res-size {\n      font-size: 21px;\n      font-weight: 800;\n      color: var(--red);\n      line-height: 1.15;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-ring-guide .res-metrics { display: flex; gap: 6px; }\n    #anc-ring-guide .metric {\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      padding: 4px 8px;\n      text-align: center;\n      min-width: 68px;\n    }\n    #anc-ring-guide .metric span {\n      display: block;\n      font-size: 9.5px;\n      color: var(--muted);\n    }\n    #anc-ring-guide .metric strong {\n      font-size: 11.5px;\n      color: var(--bk);\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-ring-guide .res-note {\n      margin-top: 7px;\n      padding-top: 6px;\n      border-top: 1px dashed rgba(122, 0, 25, 0.25);\n      font-size: 11px;\n      color: #2B2B2B;\n      line-height: 1.4;\n    }\n\n    /* Footer Drawers */\n    #anc-ring-guide .ft-bar {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-top: 10px;\n    }\n    #anc-ring-guide .ft-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #FBF9FA;\n      color: var(--bk);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-ring-guide .ft-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-ring-guide .ft-drawer {\n      display: none;\n      margin-top: 8px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #FCFAFB;\n      overflow: hidden;\n    }\n    #anc-ring-guide .ft-drawer.open { display: block; animation: ancFade .18s ease; }\n    #anc-ring-guide .tips-list {\n      padding: 9px 11px;\n      font-size: 11.5px;\n      line-height: 1.45;\n      color: var(--txt);\n    }\n    #anc-ring-guide .tips-list div { margin-bottom: 5px; }\n    #anc-ring-guide .tips-list div:last-child { margin-bottom: 0; }\n    #anc-ring-guide .tips-list strong { color: var(--red); }\n\n    #anc-ring-guide .tbl-cap {\n      padding: 6px 8px;\n      font-size: 10.5px;\n      color: var(--muted);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n      text-align: center;\n    }\n    #anc-ring-guide .tbl-wrap { max-height: 195px; overflow-y: auto; }\n    #anc-ring-guide table {\n      width: 100%;\n      border-collapse: collapse;\n      font-size: 11px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-ring-guide th {\n      position: sticky;\n      top: 0;\n      background: var(--bk);\n      color: #fff;\n      padding: 6px 4px;\n      font-weight: 600;\n    }\n    #anc-ring-guide td {\n      padding: 5px 4px;\n      text-align: center;\n      border-bottom: 1px solid #EFE7EA;\n    }\n    #anc-ring-guide tr:nth-child(even) td { background: #fff; }\n\n    @media (max-width: 350px) {\n      #anc-ring-guide .rg-body { padding: 10px 8px; }\n      #anc-ring-guide .est-top { grid-template-columns: 96px 1fr; gap: 8px; }\n      #anc-ring-guide .rg-tab-t { font-size: 11px; }\n      #anc-ring-guide .res-size { font-size: 19px; }\n    }\n  </style>\n\n  \n  <div class=\"rg-hd\">\n    <h2>Hướng dẫn chọn Size Nhẫn</h2>\n  </div>\n\n  \n  <div class=\"rg-tabs\" role=\"tablist\">\n    <button type=\"button\" class=\"rg-tab active\" data-tab=\"estimate\" role=\"tab\">\n      <span class=\"rg-tab-t\">1. Ước lượng</span>\n      <span class=\"rg-tab-s\">Không cần thước</span>\n    </button>\n    <button type=\"button\" class=\"rg-tab\" data-tab=\"paper\" role=\"tab\">\n      <span class=\"rg-tab-t\">2. Giấy / Chỉ</span>\n      <span class=\"rg-tab-s\">Chuẩn thước ni</span>\n    </button>\n    <button type=\"button\" class=\"rg-tab\" data-tab=\"ring\" role=\"tab\">\n      <span class=\"rg-tab-t\">3. Nhẫn có sẵn</span>\n      <span class=\"rg-tab-s\">Đo lòng nhẫn</span>\n    </button>\n  </div>\n\n  <div class=\"rg-body\">\n    \n    <div class=\"rg-panel active\" data-panel=\"estimate\">\n      <div class=\"est-top\">\n        \n        <div class=\"hand-card\">\n          <div class=\"hand-cap\">Chạm chọn ngón</div>\n          <svg class=\"hand-svg\" viewBox=\"0 0 180 202\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M52 198 L47 148 C43 130 37 116 35 102 L28 66 C26 58 37 55 41 64 L50 96 L53 95 L53 35 C53 26 65 26 65 35 L67 90 L72 89 L76 20 C77 11 90 11 90 20 L90 88 L95 90 L102 32 C103 23 116 25 114 34 L109 100 L114 107 C124 98 136 86 145 81 C153 77 159 86 152 95 L133 128 C126 142 122 158 119 198\" fill=\"#FFFDFD\" stroke=\"#000\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n            <ellipse cx=\"34\" cy=\"65\" rx=\"4\" ry=\"5.5\" transform=\"rotate(-12 34 65)\" fill=\"#FAF2F4\" stroke=\"#bbb\" stroke-width=\"0.9\"/>\n            <ellipse cx=\"59\" cy=\"34\" rx=\"4.5\" ry=\"6\" fill=\"#FAF2F4\" stroke=\"#bbb\" stroke-width=\"0.9\"/>\n            <ellipse cx=\"83\" cy=\"19\" rx=\"5\" ry=\"6.5\" fill=\"#FAF2F4\" stroke=\"#bbb\" stroke-width=\"0.9\"/>\n            <ellipse cx=\"108\" cy=\"32\" rx=\"4.5\" ry=\"6\" transform=\"rotate(6 108 32)\" fill=\"#FAF2F4\" stroke=\"#bbb\" stroke-width=\"0.9\"/>\n\n            <g class=\"f-hit\" data-finger=\"pinky\">\n              <rect x=\"20\" y=\"54\" width=\"26\" height=\"54\" fill=\"transparent\"/>\n              <g data-rmark=\"pinky\" opacity=\"0.16\">\n                <rect x=\"35\" y=\"83\" width=\"15\" height=\"6\" rx=\"3\" transform=\"rotate(-14 35 83)\" fill=\"#7A0019\"/>\n              </g>\n            </g>\n            <g class=\"f-hit\" data-finger=\"ring\">\n              <rect x=\"49\" y=\"24\" width=\"21\" height=\"72\" fill=\"transparent\"/>\n              <g data-rmark=\"ring\" opacity=\"1\">\n                <rect x=\"51\" y=\"75\" width=\"18\" height=\"6.5\" rx=\"3.2\" fill=\"#7A0019\"/>\n                <polygon points=\"60,70 63.5,75 60,80 56.5,75\" fill=\"#fff\" stroke=\"#7A0019\" stroke-width=\"1.2\"/>\n              </g>\n            </g>\n            <g class=\"f-hit\" data-finger=\"middle\">\n              <rect x=\"73\" y=\"10\" width=\"20\" height=\"82\" fill=\"transparent\"/>\n              <g data-rmark=\"middle\" opacity=\"0.16\">\n                <rect x=\"74\" y=\"73\" width=\"18\" height=\"6.5\" rx=\"3.2\" fill=\"#7A0019\"/>\n              </g>\n            </g>\n            <g class=\"f-hit\" data-finger=\"index\">\n              <rect x=\"96\" y=\"22\" width=\"24\" height=\"76\" fill=\"transparent\"/>\n              <g data-rmark=\"index\" opacity=\"0.16\">\n                <rect x=\"96\" y=\"77\" width=\"17\" height=\"6.5\" rx=\"3.2\" transform=\"rotate(6 96 77)\" fill=\"#7A0019\"/>\n              </g>\n            </g>\n          </svg>\n        </div>\n\n        \n        <div class=\"est-right\">\n          <div>\n            <div class=\"lbl\"><span>Giới tính</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt active\" data-gender=\"female\">Nữ</button>\n              <button type=\"button\" class=\"btn-opt\" data-gender=\"male\">Nam</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Ngón đeo nhẫn</span></div>\n            <div class=\"seg-2x2\">\n              <button type=\"button\" class=\"btn-opt btn-f active\" data-fbtn=\"ring\">Áp út</button>\n              <button type=\"button\" class=\"btn-opt btn-f\" data-fbtn=\"middle\">Giữa</button>\n              <button type=\"button\" class=\"btn-opt btn-f\" data-fbtn=\"index\">Trỏ</button>\n              <button type=\"button\" class=\"btn-opt btn-f\" data-fbtn=\"pinky\">Út</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Chọn nhanh theo Size đồ</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XS\">XS</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"S\">S</button>\n              <button type=\"button\" class=\"btn-cloth active\" data-cl=\"M\">M</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"L\">L</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XL\">XL</button>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"est-sliders\">\n        <div>\n          <div class=\"lbl\"><span>Chiều cao</span><span class=\"chip\" data-el=\"e-hval\">158 cm</span></div>\n          <input type=\"range\" data-el=\"e-h\" min=\"145\" max=\"188\" step=\"1\" value=\"158\">\n        </div>\n        <div>\n          <div class=\"lbl\"><span>Cân nặng</span><span class=\"chip\" data-el=\"e-wval\">50 kg</span></div>\n          <input type=\"range\" data-el=\"e-w\" min=\"36\" max=\"95\" step=\"1\" value=\"50\">\n        </div>\n      </div>\n\n      \n      <div class=\"shape-row\">\n        <span>Dáng ngón:</span>\n        <div class=\"seg\" style=\"flex:1;\">\n          <button type=\"button\" class=\"btn-opt\" data-shape=\"-1\">Thon</button>\n          <button type=\"button\" class=\"btn-opt active\" data-shape=\"0\">Cân đối</button>\n          <button type=\"button\" class=\"btn-opt\" data-shape=\"1.2\">Khớp to</button>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\" data-el=\"e-flbl\">Ngón áp út • Nữ</div>\n            <div class=\"res-size\" data-el=\"e-size\">Size 8 – 9</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Chu vi (~)</span><strong data-el=\"e-circ\">49 mm</strong></div>\n            <div class=\"metric\"><span>Đường kính</span><strong data-el=\"e-diam\">15.6 mm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\">Ước lượng tham khảo theo form tay người Việt. Để chốt ni chuẩn xác cho nhẫn cưới/nhẫn bản dày, hãy đo bằng <strong>Cách 2</strong> hoặc nhắn nhân viên tư vấn.</div>\n      </div>\n    </div>\n\n    \n    <div class=\"rg-panel\" data-panel=\"paper\">\n      <div class=\"step-grid\">\n        <div class=\"step-card\">\n          <span class=\"step-tag\">Bước 1: Quấn &amp; Đánh dấu</span>\n          <svg viewBox=\"0 0 180 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M56 94 L56 26 C56 12 63 6 74 6 C85 6 92 12 92 26 L92 94\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.6\"/>\n            <path d=\"M65 24 C65 14 69 10 74 10 C79 10 83 14 83 24 C79 27 69 27 65 24 Z\" fill=\"#FAF2F4\" stroke=\"#000\" stroke-width=\"1\"/>\n            <path d=\"M64 43 Q74 46 84 43\" stroke=\"#ccc\" stroke-width=\"1.1\"/>\n            <path d=\"M54 61 C54 65 63 67 74 67 C85 67 94 65 94 61 L94 72 C94 76 85 78 74 78 C63 78 54 76 54 72 Z\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.6\"/>\n            <path d=\"M94 62 L114 60 L114 70 L94 72\" fill=\"#fff\" stroke=\"#7A0019\" stroke-width=\"1.3\"/>\n            <line x1=\"87\" y1=\"62\" x2=\"87\" y2=\"77\" stroke=\"#7A0019\" stroke-width=\"2.4\"/>\n            <circle cx=\"87\" cy=\"69.5\" r=\"3\" fill=\"#7A0019\"/>\n            <g transform=\"translate(92, 34) rotate(28)\">\n              <rect x=\"10\" y=\"0\" width=\"46\" height=\"8\" rx=\"2\" fill=\"#000\"/>\n              <polygon points=\"10,0 10,8 0,4\" fill=\"#FAF2F4\" stroke=\"#000\" stroke-width=\"1.2\"/>\n              <polygon points=\"3.5,2.6 3.5,5.4 0,4\" fill=\"#7A0019\"/>\n              <rect x=\"51\" y=\"0\" width=\"6\" height=\"8\" rx=\"1\" fill=\"#7A0019\"/>\n            </g>\n          </svg>\n          <p>Quấn giấy bản nhỏ (~5mm) sát ngón, <strong>đánh dấu điểm giao</strong>.</p>\n        </div>\n\n        <div class=\"step-card\">\n          <span class=\"step-tag\">Bước 2: Đo thước (cm)</span>\n          <svg viewBox=\"0 0 180 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <line x1=\"20\" y1=\"16\" x2=\"122\" y2=\"16\" stroke=\"#7A0019\" stroke-width=\"1.6\"/>\n            <polygon points=\"18,16 24,13 24,19\" fill=\"#7A0019\"/>\n            <polygon points=\"124,16 118,13 118,19\" fill=\"#7A0019\"/>\n            <rect x=\"46\" y=\"7\" width=\"50\" height=\"16\" rx=\"8\" fill=\"#7A0019\"/>\n            <text x=\"71\" y=\"18\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">Đo (cm)</text>\n            <rect x=\"18\" y=\"30\" width=\"144\" height=\"13\" rx=\"1.5\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <rect x=\"18\" y=\"30\" width=\"106\" height=\"13\" fill=\"#FAF2F4\"/>\n            <line x1=\"124\" y1=\"27\" x2=\"124\" y2=\"85\" stroke=\"#7A0019\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/>\n            <rect x=\"10\" y=\"48\" width=\"160\" height=\"32\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.4\"/>\n            <g stroke=\"#000\" stroke-width=\"1.1\">\n              <line x1=\"18\" y1=\"48\" x2=\"18\" y2=\"61\"/><line x1=\"39\" y1=\"48\" x2=\"39\" y2=\"61\"/>\n              <line x1=\"60\" y1=\"48\" x2=\"60\" y2=\"61\"/><line x1=\"81\" y1=\"48\" x2=\"81\" y2=\"61\"/>\n              <line x1=\"102\" y1=\"48\" x2=\"102\" y2=\"61\"/><line x1=\"123\" y1=\"48\" x2=\"123\" y2=\"61\"/>\n              <line x1=\"144\" y1=\"48\" x2=\"144\" y2=\"61\"/>\n              <line x1=\"28.5\" y1=\"48\" x2=\"28.5\" y2=\"55\"/><line x1=\"49.5\" y1=\"48\" x2=\"49.5\" y2=\"55\"/>\n              <line x1=\"70.5\" y1=\"48\" x2=\"70.5\" y2=\"55\"/><line x1=\"91.5\" y1=\"48\" x2=\"91.5\" y2=\"55\"/>\n              <line x1=\"112.5\" y1=\"48\" x2=\"112.5\" y2=\"55\"/><line x1=\"133.5\" y1=\"48\" x2=\"133.5\" y2=\"55\"/>\n              <line x1=\"154.5\" y1=\"48\" x2=\"154.5\" y2=\"55\"/>\n            </g>\n            <g font-size=\"9\" font-weight=\"700\" fill=\"#000\" text-anchor=\"middle\">\n              <text x=\"18\" y=\"73\">0</text><text x=\"39\" y=\"73\">1</text><text x=\"60\" y=\"73\">2</text>\n              <text x=\"81\" y=\"73\">3</text><text x=\"102\" y=\"73\">4</text><text x=\"123\" y=\"73\">5</text>\n              <text x=\"144\" y=\"73\">6</text>\n            </g>\n            <text x=\"160\" y=\"73\" font-size=\"8\" fill=\"#555\">cm</text>\n          </svg>\n          <p>Trải giấy lên thước từ vạch <strong>0 cm</strong> rồi kéo thanh trượt dưới.</p>\n        </div>\n      </div>\n\n      \n      <div class=\"stage\">\n        <div class=\"ctrl-hd\">\n          <span class=\"ctrl-lbl\">Chiều dài dây đo được:</span>\n          <div class=\"stepper\">\n            <button type=\"button\" class=\"st-btn\" data-act=\"p-dec\">−</button>\n            <span class=\"st-val\" data-el=\"p-val\">4.9 cm</span>\n            <button type=\"button\" class=\"st-btn\" data-act=\"p-inc\">+</button>\n          </div>\n        </div>\n        <svg viewBox=\"0 0 420 52\" style=\"width:100%;height:auto;display:block;margin-bottom:4px;\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"14\" y=\"6\" width=\"392\" height=\"12\" rx=\"2\" fill=\"#EFE8EB\"/>\n          <rect data-el=\"p-bar\" x=\"14\" y=\"6\" width=\"274\" height=\"12\" rx=\"2\" fill=\"#7A0019\"/>\n          <rect x=\"8\" y=\"21\" width=\"404\" height=\"26\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.2\"/>\n          <g data-el=\"p-ticks\"></g>\n          <g data-el=\"p-pin\" transform=\"translate(288,0)\">\n            <polygon points=\"0,22 -4,16 4,16\" fill=\"#000\"/>\n            <line x1=\"0\" y1=\"5\" x2=\"0\" y2=\"47\" stroke=\"#7A0019\" stroke-width=\"1.8\"/>\n          </g>\n        </svg>\n        <input type=\"range\" data-el=\"p-range\" min=\"4.5\" max=\"6.5\" step=\"0.1\" value=\"4.9\">\n        <div class=\"r-marks\">\n          <span>4.5 cm</span><span>4.9 (Nữ TB)</span><span>5.6 (Nam TB)</span><span>6.5 cm</span>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\">Size nhẫn (Chuẩn thước ni)</div>\n            <div class=\"res-size\" data-el=\"p-size\">Size 9</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Chu vi</span><strong data-el=\"p-circ\">49 mm</strong></div>\n            <div class=\"metric\"><span>Đường kính</span><strong data-el=\"p-diam\">15.6 mm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"p-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"rg-panel\" data-panel=\"ring\">\n      <div class=\"stage\">\n        <svg viewBox=\"0 0 400 148\" style=\"width:100%;height:auto;display:block;margin:0 auto 6px;\" xmlns=\"http://www.w3.org/2000/svg\">\n          <defs>\n            <linearGradient id=\"ancGold\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#F6E5B8\"/><stop offset=\"50%\" stop-color=\"#D7B26A\"/><stop offset=\"100%\" stop-color=\"#A8823A\"/>\n            </linearGradient>\n          </defs>\n          <circle data-el=\"d-outer\" cx=\"200\" cy=\"60\" r=\"41\" fill=\"url(#ancGold)\" stroke=\"#000\" stroke-width=\"1.4\"/>\n          <circle data-el=\"d-inner\" cx=\"200\" cy=\"60\" r=\"33\" fill=\"#fff\" stroke=\"#7A0019\" stroke-width=\"1.8\"/>\n          <line data-el=\"d-gl\" x1=\"167\" y1=\"60\" x2=\"167\" y2=\"112\" stroke=\"#7A0019\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n          <line data-el=\"d-gr\" x1=\"233\" y1=\"60\" x2=\"233\" y2=\"112\" stroke=\"#7A0019\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n          <line data-el=\"d-arrow\" x1=\"170\" y1=\"60\" x2=\"230\" y2=\"60\" stroke=\"#7A0019\" stroke-width=\"2\"/>\n          <polygon data-el=\"d-al\" points=\"167,60 174,56 174,64\" fill=\"#7A0019\"/>\n          <polygon data-el=\"d-ar\" points=\"233,60 226,56 226,64\" fill=\"#7A0019\"/>\n          <rect x=\"171\" y=\"50\" width=\"58\" height=\"20\" rx=\"10\" fill=\"#7A0019\"/>\n          <text data-el=\"d-svg-txt\" x=\"200\" y=\"63.5\" font-size=\"10.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">15.6 mm</text>\n\n          <rect x=\"4\" y=\"10\" width=\"124\" height=\"32\" rx=\"5\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1\"/>\n          <text x=\"11\" y=\"24\" font-size=\"9.5\" font-weight=\"700\" fill=\"#7A0019\">✓ ĐO LỌT LÒNG TRONG</text>\n          <text x=\"11\" y=\"36\" font-size=\"8.5\" fill=\"#333\">Tính mép trong lòng nhẫn</text>\n          <path d=\"M128 28 L168 44\" stroke=\"#7A0019\" stroke-width=\"1.1\"/>\n\n          <rect x=\"272\" y=\"10\" width=\"124\" height=\"32\" rx=\"5\" fill=\"#F4F4F4\" stroke=\"#000\" stroke-width=\"1\"/>\n          <text x=\"279\" y=\"24\" font-size=\"9.5\" font-weight=\"700\" fill=\"#000\">✕ KHÔNG TÍNH VIỀN</text>\n          <text x=\"279\" y=\"36\" font-size=\"8.5\" fill=\"#444\">Bỏ qua độ dày vỏ nhẫn</text>\n          <path d=\"M272 28 L239 42\" stroke=\"#000\" stroke-width=\"1.1\"/>\n\n          <rect x=\"40\" y=\"110\" width=\"320\" height=\"30\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n          <g data-el=\"d-rticks\"></g>\n        </svg>\n\n        <div class=\"ctrl-hd\">\n          <span class=\"ctrl-lbl\">Đường kính lọt lòng (mm):</span>\n          <div class=\"stepper\">\n            <button type=\"button\" class=\"st-btn\" data-act=\"d-dec\">−</button>\n            <span class=\"st-val\" data-el=\"d-val\">15.6 mm</span>\n            <button type=\"button\" class=\"st-btn\" data-act=\"d-inc\">+</button>\n          </div>\n        </div>\n        <input type=\"range\" data-el=\"d-range\" min=\"14.3\" max=\"20.7\" step=\"0.1\" value=\"15.6\">\n        <div class=\"r-marks\">\n          <span>14.3 mm</span><span>15.6 (Nữ TB)</span><span>17.8 (Nam TB)</span><span>20.7 mm</span>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\">Size nhẫn (Chuẩn thước ni)</div>\n            <div class=\"res-size\" data-el=\"d-size\">Size 9</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Đường kính</span><strong data-el=\"d-diam\">15.6 mm</strong></div>\n            <div class=\"metric\"><span>Chu vi</span><strong data-el=\"d-circ\">49 mm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"d-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ft-bar\">\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"tips\">✦ 3 Lưu ý đo chuẩn</button>\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"table\">▦ Bảng Size (5 – 25)</button>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"tips\">\n      <div class=\"tips-list\">\n        <div><strong>• Nhẫn bản dày (&gt; 4mm):</strong> Nên tăng thêm +1 size so với nhẫn mảnh để đeo không bị bí da.</div>\n        <div><strong>• Thời điểm đo chuẩn:</strong> Đo vào buổi chiều tối khi nhiệt độ cơ thể ổn định (tay lạnh ngón sẽ co nhỏ hơn).</div>\n        <div><strong>• Khớp ngón tay to:</strong> Đo cả khớp và gốc ngón rồi lấy số đo trung bình để luồn qua khớp dễ dàng.</div>\n      </div>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"table\">\n      <div class=\"tbl-cap\">Quy chuẩn theo thước ni xưởng: <strong>Size = Chu vi lòng (mm) − 40</strong></div>\n      <div class=\"tbl-wrap\">\n        <table>\n          <thead>\n            <tr><th>Size (Ni)</th><th>Chu vi</th><th>Đường kính</th><th>Tham khảo</th></tr>\n          </thead>\n          <tbody data-el=\"full-table\"></tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>";
  INIT_MAP["ring"] = function () {
(function() {
  const root = document.getElementById('anc-ring-guide');
  if (!root) return;

  // Chuẩn 100% theo thước đo ni xưởng: Size = Chu vi (mm) - 40
  const SIZE_TABLE = [
    { s: 5,  mm: 45, d: 14.3, tag: 'Nữ ngón út / siêu nhỏ' },
    { s: 6,  mm: 46, d: 14.6, tag: 'Nữ tay rất mảnh' },
    { s: 7,  mm: 47, d: 15.0, tag: 'Nữ tay thon nhỏ' },
    { s: 8,  mm: 48, d: 15.3, tag: 'Nữ áp út phổ biến' },
    { s: 9,  mm: 49, d: 15.6, tag: 'Nữ áp út phổ biến nhất' },
    { s: 10, mm: 50, d: 15.9, tag: 'Nữ áp út / giữa nhỏ' },
    { s: 11, mm: 51, d: 16.2, tag: 'Nữ tiêu chuẩn / giữa' },
    { s: 12, mm: 52, d: 16.6, tag: 'Nữ ngón giữa / tay đầy' },
    { s: 13, mm: 53, d: 16.9, tag: 'Nữ ngón trỏ / tay đầy' },
    { s: 14, mm: 54, d: 17.2, tag: 'Nữ tay to / Nam nhỏ' },
    { s: 15, mm: 55, d: 17.5, tag: 'Nam áp út thon nhỏ' },
    { s: 16, mm: 56, d: 17.8, tag: 'Nam áp út phổ biến' },
    { s: 17, mm: 57, d: 18.1, tag: 'Nam áp út phổ biến nhất' },
    { s: 18, mm: 58, d: 18.5, tag: 'Nam tiêu chuẩn' },
    { s: 19, mm: 59, d: 18.8, tag: 'Nam ngón giữa / đầy' },
    { s: 20, mm: 60, d: 19.1, tag: 'Nam ngón giữa / trỏ' },
    { s: 21, mm: 61, d: 19.4, tag: 'Nam bàn tay lớn' },
    { s: 22, mm: 62, d: 19.7, tag: 'Nam bàn tay lớn' },
    { s: 23, mm: 63, d: 20.1, tag: 'Nam ngón to / ngoại cỡ' },
    { s: 24, mm: 64, d: 20.4, tag: 'Ngoại cỡ' },
    { s: 25, mm: 65, d: 20.7, tag: 'Ngoại cỡ' }
  ];

  const findByKey = (k, v) => SIZE_TABLE.reduce((a, b) => Math.abs(b[k] - v) < Math.abs(a[k] - v) ? b : a);
  const findBySize = (sz) => SIZE_TABLE.find(x => x.s === Math.max(5, Math.min(25, Math.round(sz)))) || SIZE_TABLE[4];

  // Đổ bảng quy đổi đầy đủ
  root.querySelector('[data-el="full-table"]').innerHTML = SIZE_TABLE.map(x =>
    `<tr><td><strong>Size ${x.s}</strong></td><td>${x.mm} mm</td><td>${x.d.toFixed(1)} mm</td><td>${x.tag}</td></tr>`
  ).join('');

  // Chuyển Tab chính
  const tabs = root.querySelectorAll('.rg-tab');
  const panels = root.querySelectorAll('.rg-panel');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('active', x === t));
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === t.dataset.tab));
  }));

  // Footer Drawers
  const ftBtns = root.querySelectorAll('.ft-btn');
  const ftDrawers = root.querySelectorAll('.ft-drawer');
  ftBtns.forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.drawer;
    const isOn = btn.classList.contains('active');
    ftBtns.forEach(b => b.classList.remove('active'));
    ftDrawers.forEach(d => d.classList.remove('open'));
    if (!isOn) {
      btn.classList.add('active');
      root.querySelector(`[data-dbox="${key}"]`).classList.add('open');
    }
  }));

  // ==================== TAB 1: ƯỚC LƯỢNG NHANH (FORM TAY VIỆT) ====================
  const PRESETS = {
    female: { XS:{h:150,w:41}, S:{h:154,w:45}, M:{h:158,w:50}, L:{h:163,w:56}, XL:{h:167,w:63} },
    male:   { XS:{h:162,w:50}, S:{h:166,w:55}, M:{h:170,w:62}, L:{h:175,w:70}, XL:{h:180,w:80} }
  };
  const FINGERS = {
    pinky:  { name:'Ngón út',   off:-3.0 },
    ring:   { name:'Ngón áp út', off:0 },
    middle: { name:'Ngón giữa',  off:1.8 },
    index:  { name:'Ngón trỏ',   off:2.2 }
  };
  let st = { gender:'female', finger:'ring', shape:0 };
  const eH = root.querySelector('[data-el="e-h"]');
  const eW = root.querySelector('[data-el="e-w"]');

  function updateEst() {
    const h = parseInt(eH.value, 10), w = parseInt(eW.value, 10);
    root.querySelector('[data-el="e-hval"]').textContent = h + ' cm';
    root.querySelector('[data-el="e-wval"]').textContent = w + ' kg';

    // Hiệu chuẩn theo form tay nhỏ người Việt trên hệ thước Size = Chu vi (mm) - 40
    const base = st.gender === 'female'
      ? 6.4 + (w - 40) * 0.21 + (h - 150) * 0.05
      : 13.4 + (w - 50) * 0.17 + (h - 162) * 0.05;
    const raw = base + FINGERS[st.finger].off + st.shape;
    const p = findBySize(raw);
    const alt = raw >= p.s ? Math.min(25, p.s + 1) : Math.max(5, p.s - 1);
    const lo = Math.min(p.s, alt), hi = Math.max(p.s, alt);

    root.querySelector('[data-el="e-flbl"]').textContent = `${FINGERS[st.finger].name} • ${st.gender === 'female' ? 'Nữ' : 'Nam'}`;
    root.querySelector('[data-el="e-size"]').textContent = lo === hi ? `Size ${lo}` : `Size ${lo} – ${hi}`;
    root.querySelector('[data-el="e-circ"]').textContent = p.mm + ' mm';
    root.querySelector('[data-el="e-diam"]').textContent = p.d.toFixed(1) + ' mm';

    root.querySelectorAll('[data-rmark]').forEach(el => {
      el.setAttribute('opacity', el.getAttribute('data-rmark') === st.finger ? '1' : '0.16');
    });
    root.querySelectorAll('[data-fbtn]').forEach(b => b.classList.toggle('active', b.dataset.fbtn === st.finger));
  }

  root.querySelectorAll('.f-hit').forEach(g => g.addEventListener('click', () => { st.finger = g.dataset.finger; updateEst(); }));
  root.querySelectorAll('[data-fbtn]').forEach(b => b.addEventListener('click', () => { st.finger = b.dataset.fbtn; updateEst(); }));
  root.querySelectorAll('[data-gender]').forEach(b => b.addEventListener('click', () => {
    st.gender = b.dataset.gender;
    root.querySelectorAll('[data-gender]').forEach(x => x.classList.toggle('active', x === b));
    const cl = (root.querySelector('.btn-cloth.active') || { dataset:{ cl:'M' } }).dataset.cl;
    eH.value = PRESETS[st.gender][cl].h;
    eW.value = PRESETS[st.gender][cl].w;
    updateEst();
  }));
  root.querySelectorAll('.btn-cloth').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('.btn-cloth').forEach(x => x.classList.toggle('active', x === b));
    eH.value = PRESETS[st.gender][b.dataset.cl].h;
    eW.value = PRESETS[st.gender][b.dataset.cl].w;
    updateEst();
  }));
  [eH, eW].forEach(inp => inp.addEventListener('input', () => {
    root.querySelectorAll('.btn-cloth').forEach(x => x.classList.remove('active'));
    updateEst();
  }));
  root.querySelectorAll('[data-shape]').forEach(b => b.addEventListener('click', () => {
    st.shape = parseFloat(b.dataset.shape);
    root.querySelectorAll('[data-shape]').forEach(x => x.classList.toggle('active', x === b));
    updateEst();
  }));
  updateEst();

  // ==================== TAB 2: ĐO BẰNG GIẤY / CHỈ ====================
  let pTickHtml = '';
  for (let mm = 0; mm <= 70; mm++) {
    const x = 14 + (mm / 70) * 392;
    const isCm = mm % 10 === 0, is5 = mm % 5 === 0 && !isCm;
    const h = isCm ? 11 : (is5 ? 8 : 5);
    pTickHtml += `<line x1="${x.toFixed(1)}" y1="21" x2="${x.toFixed(1)}" y2="${21 + h}" stroke="#000" stroke-width="${isCm ? 1.2 : 0.7}"/>`;
    if (isCm) pTickHtml += `<text x="${x.toFixed(1)}" y="43" font-size="9.5" font-weight="700" fill="#000" text-anchor="middle">${mm / 10}${mm === 70 ? 'cm' : ''}</text>`;
  }
  root.querySelector('[data-el="p-ticks"]').innerHTML = pTickHtml;

  const pRange = root.querySelector('[data-el="p-range"]');
  function updatePaper() {
    const cm = parseFloat(pRange.value);
    const mm = Math.round(cm * 10);
    const w = (cm / 7.0) * 392;
    root.querySelector('[data-el="p-val"]').textContent = cm.toFixed(1) + ' cm';
    root.querySelector('[data-el="p-bar"]').setAttribute('width', w.toFixed(1));
    root.querySelector('[data-el="p-pin"]').setAttribute('transform', `translate(${(14 + w).toFixed(1)},0)`);

    const m = findByKey('mm', mm);
    root.querySelector('[data-el="p-size"]').textContent = 'Size ' + m.s;
    root.querySelector('[data-el="p-circ"]').textContent = m.mm + ' mm';
    root.querySelector('[data-el="p-diam"]').textContent = m.d.toFixed(1) + ' mm';
    root.querySelector('[data-el="p-note"]').innerHTML = `Phân loại: <strong>${m.tag}</strong>. Nếu chọn nhẫn bản dày (&gt; 4mm), cân nhắc tăng lên <strong>Size ${Math.min(25, m.s + 1)}</strong>.`;
  }
  pRange.addEventListener('input', updatePaper);
  root.querySelector('[data-act="p-dec"]').addEventListener('click', () => { pRange.value = Math.max(4.5, +(parseFloat(pRange.value) - 0.1).toFixed(1)); updatePaper(); });
  root.querySelector('[data-act="p-inc"]').addEventListener('click', () => { pRange.value = Math.min(6.5, +(parseFloat(pRange.value) + 0.1).toFixed(1)); updatePaper(); });
  updatePaper();

  // ==================== TAB 3: ĐO NHẪN CÓ SẴN ====================
  let dTickHtml = '';
  for (let i = -34; i <= 34; i++) {
    const x = 200 + i * 4.2;
    if (x < 46 || x > 354) continue;
    const is5 = i % 5 === 0;
    dTickHtml += `<line x1="${x.toFixed(1)}" y1="110" x2="${x.toFixed(1)}" y2="${110 + (i === 0 ? 12 : (is5 ? 9 : 5))}" stroke="#000" stroke-width="${is5 ? 1.1 : 0.7}"/>`;
  }
  dTickHtml += `<text x="200" y="135" font-size="9" font-weight="700" fill="#555" text-anchor="middle">Thước kẻ (mm) — Đặt tâm nhẫn thẳng vạch thước</text>`;
  root.querySelector('[data-el="d-rticks"]').innerHTML = dTickHtml;

  const dRange = root.querySelector('[data-el="d-range"]');
  function updateDiam() {
    const mm = parseFloat(dRange.value);
    const rIn = (mm * 4.2) / 2, rOut = rIn + 8;
    const lx = 200 - rIn, rx = 200 + rIn;

    root.querySelector('[data-el="d-val"]').textContent = mm.toFixed(1) + ' mm';
    root.querySelector('[data-el="d-inner"]').setAttribute('r', rIn.toFixed(1));
    root.querySelector('[data-el="d-outer"]').setAttribute('r', rOut.toFixed(1));
    root.querySelector('[data-el="d-gl"]').setAttribute('x1', lx.toFixed(1));
    root.querySelector('[data-el="d-gl"]').setAttribute('x2', lx.toFixed(1));
    root.querySelector('[data-el="d-gr"]').setAttribute('x1', rx.toFixed(1));
    root.querySelector('[data-el="d-gr"]').setAttribute('x2', rx.toFixed(1));
    root.querySelector('[data-el="d-arrow"]').setAttribute('x1', (lx + 3).toFixed(1));
    root.querySelector('[data-el="d-arrow"]').setAttribute('x2', (rx - 3).toFixed(1));
    root.querySelector('[data-el="d-al"]').setAttribute('points', `${lx.toFixed(1)},60 ${(lx + 7).toFixed(1)},56 ${(lx + 7).toFixed(1)},64`);
    root.querySelector('[data-el="d-ar"]').setAttribute('points', `${rx.toFixed(1)},60 ${(rx - 7).toFixed(1)},56 ${(rx - 7).toFixed(1)},64`);
    root.querySelector('[data-el="d-svg-txt"]').textContent = mm.toFixed(1) + ' mm';

    const m = findByKey('d', mm);
    root.querySelector('[data-el="d-size"]').textContent = 'Size ' + m.s;
    root.querySelector('[data-el="d-diam"]').textContent = mm.toFixed(1) + ' mm';
    root.querySelector('[data-el="d-circ"]').textContent = m.mm + ' mm';
    root.querySelector('[data-el="d-note"]').innerHTML = `Phân loại: <strong>${m.tag}</strong>. Đảm bảo nhẫn mẫu tròn đều, không móp méo khi đo.`;
  }
  dRange.addEventListener('input', updateDiam);
  root.querySelector('[data-act="d-dec"]').addEventListener('click', () => { dRange.value = Math.max(14.3, +(parseFloat(dRange.value) - 0.1).toFixed(1)); updateDiam(); });
  root.querySelector('[data-act="d-inc"]').addEventListener('click', () => { dRange.value = Math.min(20.7, +(parseFloat(dRange.value) + 0.1).toFixed(1)); updateDiam(); });
  updateDiam();
})();
  };
  HTML_MAP["bracelet"] = "<div id=\"anc-bracelet-guide\" class=\"anc-bg\">\n  <style>\n    #anc-bracelet-guide {\n      --red: #7A0019;\n      --red-soft: #FAF2F4;\n      --bk: #000000;\n      --txt: #1A1A1A;\n      --muted: #5C5C5C;\n      --bd: #E5DADE;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n      width: 100%;\n      max-width: 440px;\n      margin: 0 auto;\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 12px;\n      overflow: hidden;\n      color: var(--txt);\n      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.07);\n      box-sizing: border-box;\n      line-height: 1.4;\n      -webkit-tap-highlight-color: transparent;\n    }\n    #anc-bracelet-guide * { box-sizing: border-box; }\n    #anc-bracelet-guide button { touch-action: manipulation; font-family: inherit; }\n\n    /* Header */\n    #anc-bracelet-guide .bg-hd {\n      background: var(--red);\n      color: #fff;\n      padding: 11px 14px;\n      text-align: center;\n    }\n    #anc-bracelet-guide .bg-hd h2 {\n      margin: 0;\n      font-size: 14px;\n      font-weight: 700;\n      letter-spacing: 0.6px;\n      text-transform: uppercase;\n      color: #fff;\n    }\n\n    /* 3 Tabs */\n    #anc-bracelet-guide .bg-tabs {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n    }\n    #anc-bracelet-guide .bg-tab {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n      padding: 8px 4px;\n      border: none;\n      border-bottom: 2.5px solid transparent;\n      background: transparent;\n      color: var(--muted);\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-bracelet-guide .bg-tab.active {\n      background: #fff;\n      color: var(--red);\n      border-bottom-color: var(--red);\n    }\n    #anc-bracelet-guide .bg-tab-t {\n      font-size: 12px;\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    #anc-bracelet-guide .bg-tab-s {\n      font-size: 10px;\n      color: #666;\n      background: #EFE9EB;\n      padding: 1px 6px;\n      border-radius: 8px;\n      font-weight: 600;\n    }\n    #anc-bracelet-guide .bg-tab.active .bg-tab-s {\n      background: var(--red-soft);\n      color: var(--red);\n    }\n\n    /* Body */\n    #anc-bracelet-guide .bg-body { padding: 12px; }\n    #anc-bracelet-guide .bg-panel { display: none; }\n    #anc-bracelet-guide .bg-panel.active { display: block; animation: ancBgFade .18s ease; }\n    @keyframes ancBgFade { from { opacity: 0; } to { opacity: 1; } }\n\n    /* Custom Range Slider tối ưu chạm Mobile */\n    #anc-bracelet-guide input[type=\"range\"] {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 100%;\n      height: 5px;\n      background: #E7DCE0;\n      border-radius: 4px;\n      outline: none;\n      margin: 7px 0 3px;\n      cursor: pointer;\n    }\n    #anc-bracelet-guide input[type=\"range\"]::-webkit-slider-thumb {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n    #anc-bracelet-guide input[type=\"range\"]::-moz-range-thumb {\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n\n    /* ===== TAB 1: ƯỚC LƯỢNG NHANH ===== */\n    #anc-bracelet-guide .est-top {\n      display: grid;\n      grid-template-columns: 112px 1fr;\n      gap: 10px;\n      align-items: stretch;\n      margin-bottom: 10px;\n    }\n    #anc-bracelet-guide .wrist-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 6px 4px;\n      text-align: center;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n    }\n    #anc-bracelet-guide .wrist-cap {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--red);\n    }\n    #anc-bracelet-guide .wrist-svg {\n      width: 100%;\n      max-width: 102px;\n      height: auto;\n      display: block;\n      margin: 2px auto;\n    }\n    #anc-bracelet-guide .wrist-sub {\n      font-size: 9.5px;\n      color: var(--muted);\n    }\n\n    #anc-bracelet-guide .est-right {\n      display: flex;\n      flex-direction: column;\n      gap: 7px;\n      justify-content: space-between;\n    }\n    #anc-bracelet-guide .lbl {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      font-size: 11px;\n      font-weight: 700;\n      color: var(--bk);\n      margin-bottom: 3px;\n    }\n    #anc-bracelet-guide .seg { display: flex; gap: 4px; }\n    #anc-bracelet-guide .btn-opt {\n      flex: 1;\n      height: 29px;\n      padding: 0 4px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 600;\n      cursor: pointer;\n      transition: 0.15s;\n      white-space: nowrap;\n    }\n    #anc-bracelet-guide .btn-opt.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-bracelet-guide .btn-type.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n    #anc-bracelet-guide .btn-cloth {\n      flex: 1;\n      height: 27px;\n      padding: 0;\n      border: 1px solid var(--bd);\n      border-radius: 5px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-bracelet-guide .btn-cloth.active {\n      background: var(--red-soft);\n      border-color: var(--red);\n      color: var(--red);\n    }\n\n    #anc-bracelet-guide .est-sliders {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 10px;\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 8px 10px;\n      margin-bottom: 8px;\n    }\n    #anc-bracelet-guide .chip {\n      background: var(--bk);\n      color: #fff;\n      padding: 1px 6px;\n      border-radius: 10px;\n      font-size: 10.5px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide .inline-row {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 8px;\n    }\n    #anc-bracelet-guide .inline-row > span {\n      font-size: 11px;\n      font-weight: 700;\n      min-width: 64px;\n      color: var(--bk);\n    }\n\n    /* ===== TAB 2: ĐO BẰNG GIẤY / CHỈ ===== */\n    #anc-bracelet-guide .mode-sw {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-bottom: 10px;\n    }\n    #anc-bracelet-guide .mode-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n      line-height: 1.25;\n    }\n    #anc-bracelet-guide .mode-btn small {\n      display: block;\n      font-size: 9.5px;\n      font-weight: 500;\n      color: var(--muted);\n    }\n    #anc-bracelet-guide .mode-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-bracelet-guide .mode-btn.active small { color: #d6d6d6; }\n\n    #anc-bracelet-guide .step-grid {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 8px;\n      margin-bottom: 10px;\n    }\n    #anc-bracelet-guide .step-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 8px;\n      text-align: center;\n    }\n    #anc-bracelet-guide .step-tag {\n      display: inline-block;\n      background: var(--bk);\n      color: #fff;\n      font-size: 10px;\n      font-weight: 700;\n      padding: 1px 7px;\n      border-radius: 10px;\n      margin-bottom: 4px;\n    }\n    #anc-bracelet-guide .step-card svg {\n      width: 100%;\n      max-width: 165px;\n      height: auto;\n      display: block;\n      margin: 0 auto 5px;\n    }\n    #anc-bracelet-guide .step-card p {\n      margin: 0;\n      font-size: 11px;\n      color: var(--txt);\n      line-height: 1.35;\n    }\n\n    /* Stage đo tương tác */\n    #anc-bracelet-guide .stage {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 10px;\n      margin-bottom: 10px;\n    }\n    #anc-bracelet-guide .ctrl-hd {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 6px;\n    }\n    #anc-bracelet-guide .ctrl-lbl {\n      font-size: 12px;\n      font-weight: 700;\n      color: var(--bk);\n    }\n    #anc-bracelet-guide .stepper {\n      display: inline-flex;\n      align-items: center;\n      border: 1px solid var(--bk);\n      border-radius: 6px;\n      overflow: hidden;\n      background: #fff;\n    }\n    #anc-bracelet-guide .st-btn {\n      width: 28px;\n      height: 26px;\n      border: none;\n      background: var(--bk);\n      color: #fff;\n      font-size: 15px;\n      font-weight: 700;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n    #anc-bracelet-guide .st-btn:active { background: var(--red); }\n    #anc-bracelet-guide .st-val {\n      min-width: 64px;\n      text-align: center;\n      font-size: 12.5px;\n      font-weight: 700;\n      color: var(--red);\n      padding: 0 5px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide .r-marks {\n      display: flex;\n      justify-content: space-between;\n      font-size: 10px;\n      color: var(--muted);\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide .fit-pills {\n      display: flex;\n      gap: 6px;\n      margin-top: 8px;\n      padding-top: 8px;\n      border-top: 1px dashed var(--bd);\n    }\n    #anc-bracelet-guide .fit-pill {\n      flex: 1;\n      padding: 5px 4px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n    #anc-bracelet-guide .fit-pill.active {\n      background: var(--red-soft);\n      border-color: var(--red);\n      color: var(--red);\n    }\n\n    /* Hộp Kết quả */\n    #anc-bracelet-guide .res-box {\n      background: var(--red-soft);\n      border: 1.5px solid var(--red);\n      border-radius: 9px;\n      padding: 10px 12px;\n    }\n    #anc-bracelet-guide .res-top {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 8px;\n    }\n    #anc-bracelet-guide .res-tag {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--muted);\n      text-transform: uppercase;\n      letter-spacing: 0.3px;\n    }\n    #anc-bracelet-guide .res-size {\n      font-size: 20px;\n      font-weight: 800;\n      color: var(--red);\n      line-height: 1.15;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide .res-metrics { display: flex; gap: 6px; }\n    #anc-bracelet-guide .metric {\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      padding: 4px 8px;\n      text-align: center;\n      min-width: 70px;\n    }\n    #anc-bracelet-guide .metric span {\n      display: block;\n      font-size: 9.5px;\n      color: var(--muted);\n    }\n    #anc-bracelet-guide .metric strong {\n      font-size: 11.5px;\n      color: var(--bk);\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide .res-note {\n      margin-top: 7px;\n      padding-top: 6px;\n      border-top: 1px dashed rgba(122, 0, 25, 0.25);\n      font-size: 11px;\n      color: #2B2B2B;\n      line-height: 1.4;\n    }\n\n    /* Footer Drawers */\n    #anc-bracelet-guide .ft-bar {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-top: 10px;\n    }\n    #anc-bracelet-guide .ft-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #FBF9FA;\n      color: var(--bk);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-bracelet-guide .ft-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-bracelet-guide .ft-drawer {\n      display: none;\n      margin-top: 8px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #FCFAFB;\n      overflow: hidden;\n    }\n    #anc-bracelet-guide .ft-drawer.open { display: block; animation: ancBgFade .18s ease; }\n    #anc-bracelet-guide .tips-list {\n      padding: 9px 11px;\n      font-size: 11.5px;\n      line-height: 1.45;\n      color: var(--txt);\n    }\n    #anc-bracelet-guide .tips-list div { margin-bottom: 5px; }\n    #anc-bracelet-guide .tips-list div:last-child { margin-bottom: 0; }\n    #anc-bracelet-guide .tips-list strong { color: var(--red); }\n\n    #anc-bracelet-guide .tbl-cap {\n      padding: 6px 8px;\n      font-size: 10.5px;\n      color: var(--muted);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n      text-align: center;\n    }\n    #anc-bracelet-guide .tbl-wrap { max-height: 195px; overflow-y: auto; }\n    #anc-bracelet-guide table {\n      width: 100%;\n      border-collapse: collapse;\n      font-size: 11px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-bracelet-guide th {\n      position: sticky;\n      top: 0;\n      background: var(--bk);\n      color: #fff;\n      padding: 6px 4px;\n      font-weight: 600;\n    }\n    #anc-bracelet-guide td {\n      padding: 5px 4px;\n      text-align: center;\n      border-bottom: 1px solid #EFE7EA;\n    }\n    #anc-bracelet-guide tr:nth-child(even) td { background: #fff; }\n\n    @media (max-width: 350px) {\n      #anc-bracelet-guide .bg-body { padding: 10px 8px; }\n      #anc-bracelet-guide .est-top { grid-template-columns: 96px 1fr; gap: 8px; }\n      #anc-bracelet-guide .bg-tab-t { font-size: 11px; }\n      #anc-bracelet-guide .res-size { font-size: 18px; }\n    }\n  </style>\n\n  \n  <div class=\"bg-hd\">\n    <h2>Hướng dẫn chọn Size Vòng Tay</h2>\n  </div>\n\n  \n  <div class=\"bg-tabs\" role=\"tablist\">\n    <button type=\"button\" class=\"bg-tab active\" data-tab=\"estimate\" role=\"tab\">\n      <span class=\"bg-tab-t\">1. Ước lượng</span>\n      <span class=\"bg-tab-s\">Không cần thước</span>\n    </button>\n    <button type=\"button\" class=\"bg-tab\" data-tab=\"paper\" role=\"tab\">\n      <span class=\"bg-tab-t\">2. Giấy / Chỉ</span>\n      <span class=\"bg-tab-s\">Chuẩn nhất</span>\n    </button>\n    <button type=\"button\" class=\"bg-tab\" data-tab=\"existing\" role=\"tab\">\n      <span class=\"bg-tab-t\">3. Vòng có sẵn</span>\n      <span class=\"bg-tab-s\">Đo lòng vòng</span>\n    </button>\n  </div>\n\n  <div class=\"bg-body\">\n    \n    <div class=\"bg-panel active\" data-panel=\"estimate\">\n      <div class=\"est-top\">\n        \n        <div class=\"wrist-card\">\n          <div class=\"wrist-cap\" data-el=\"vis-cap\">Vòng dây / Lắc</div>\n          <svg class=\"wrist-svg\" viewBox=\"0 0 120 142\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M36 140 L39 86 C39 76 32 66 28 54 L23 36 C21 30 29 27 32 34 L38 52 L42 18 C43 11 52 11 53 18 L55 46 L59 12 C60 5 69 5 70 12 L71 46 L76 18 C77 11 86 12 85 19 L82 54 L88 46 C93 41 99 46 95 53 L83 78 C80 84 79 90 81 140\" fill=\"#FFFDFD\" stroke=\"#000\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n            <path d=\"M42 84 Q45 88 42 92\" stroke=\"#D0C4C8\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n\n            \n            <g data-vis=\"soft\">\n              <path data-el=\"soft-arc\" d=\"M37 92 Q60 103 81 92\" stroke=\"#7A0019\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/>\n              <circle cx=\"48\" cy=\"97\" r=\"2.5\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.4\"/>\n              <circle cx=\"71\" cy=\"97\" r=\"2.5\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.4\"/>\n              <circle data-el=\"soft-charm\" cx=\"60\" cy=\"99\" r=\"4.8\" fill=\"#7A0019\" stroke=\"#fff\" stroke-width=\"1.2\"/>\n              <circle data-el=\"soft-charm2\" cx=\"60\" cy=\"99\" r=\"1.7\" fill=\"#F6E5B8\"/>\n            </g>\n\n            \n            <g data-vis=\"hard\" style=\"display:none;\">\n              <path d=\"M35 89 C32 95 45 103 60 103 C75 103 86 95 83 89\" stroke=\"#000\" stroke-width=\"6.5\" stroke-linecap=\"round\" fill=\"none\"/>\n              <path d=\"M35 89 C32 95 45 103 60 103 C75 103 86 95 83 89\" stroke=\"#D7B26A\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\"/>\n              <line x1=\"36\" y1=\"115\" x2=\"82\" y2=\"115\" stroke=\"#7A0019\" stroke-width=\"1.3\"/>\n              <polygon points=\"35,115 41,112 41,118\" fill=\"#7A0019\"/>\n              <polygon points=\"83,115 77,112 77,118\" fill=\"#7A0019\"/>\n              <rect x=\"44\" y=\"120\" width=\"32\" height=\"14\" rx=\"7\" fill=\"#7A0019\"/>\n              <text data-el=\"vis-ni\" x=\"60\" y=\"130\" font-size=\"8.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">Ni 52</text>\n            </g>\n          </svg>\n          <div class=\"wrist-sub\" data-el=\"vis-sub\">Đeo ôm (+1.0cm)</div>\n        </div>\n\n        \n        <div class=\"est-right\">\n          <div>\n            <div class=\"lbl\"><span>Giới tính</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt active\" data-gender=\"female\">Nữ</button>\n              <button type=\"button\" class=\"btn-opt\" data-gender=\"male\">Nam</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Loại vòng muốn mua</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt btn-type active\" data-btype=\"soft\">Vòng mềm/Lắc</button>\n              <button type=\"button\" class=\"btn-opt btn-type\" data-btype=\"hard\">Vòng cứng</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Chọn nhanh theo Size đồ</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XS\">XS</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"S\">S</button>\n              <button type=\"button\" class=\"btn-cloth active\" data-cl=\"M\">M</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"L\">L</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XL\">XL</button>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"est-sliders\">\n        <div>\n          <div class=\"lbl\"><span>Chiều cao</span><span class=\"chip\" data-el=\"e-hval\">158 cm</span></div>\n          <input type=\"range\" data-el=\"e-h\" min=\"145\" max=\"188\" step=\"1\" value=\"158\">\n        </div>\n        <div>\n          <div class=\"lbl\"><span>Cân nặng</span><span class=\"chip\" data-el=\"e-wval\">50 kg</span></div>\n          <input type=\"range\" data-el=\"e-w\" min=\"36\" max=\"95\" step=\"1\" value=\"50\">\n        </div>\n      </div>\n\n      \n      <div class=\"inline-row\">\n        <span>Cổ tay:</span>\n        <div class=\"seg\" style=\"flex:1;\">\n          <button type=\"button\" class=\"btn-opt\" data-bone=\"-0.5\">Xương nhỏ</button>\n          <button type=\"button\" class=\"btn-opt active\" data-bone=\"0\">Cân đối</button>\n          <button type=\"button\" class=\"btn-opt\" data-bone=\"0.6\">Đầy / To</button>\n        </div>\n      </div>\n\n      \n      <div class=\"inline-row\" data-el=\"fit-row\">\n        <span>Kiểu đeo:</span>\n        <div class=\"seg\" style=\"flex:1;\">\n          <button type=\"button\" class=\"btn-opt active\" data-efit=\"1.0\">Ôm vừa (+1.0cm)</button>\n          <button type=\"button\" class=\"btn-opt\" data-efit=\"2.0\">Rủ / Mix Charm (+2.0cm)</button>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\" data-el=\"e-tag\">Size vòng mềm • Nữ</div>\n            <div class=\"res-size\" data-el=\"e-size\">15 cm</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Cổ tay (~)</span><strong data-el=\"e-wrist\">13.8 cm</strong></div>\n            <div class=\"metric\"><span data-el=\"e-alt-lbl\">Ni vòng cứng</span><strong data-el=\"e-alt-val\">Ni 52 mm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"e-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"bg-panel\" data-panel=\"paper\">\n      <div class=\"mode-sw\">\n        <button type=\"button\" class=\"mode-btn active\" data-pmode=\"wrist\">\n          Đo cổ tay\n          <small>Vòng dây, Lắc, Vòng mở khóa</small>\n        </button>\n        <button type=\"button\" class=\"mode-btn\" data-pmode=\"hand\">\n          Đo khớp bàn tay\n          <small>Vòng cứng nguyên khối (không khóa)</small>\n        </button>\n      </div>\n\n      <div class=\"step-grid\">\n        <div class=\"step-card\">\n          <span class=\"step-tag\">Bước 1: Quấn &amp; Đánh dấu</span>\n          \n          <svg data-el=\"svg-wrist\" viewBox=\"0 0 180 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M6 26 L88 30 C106 31 124 22 142 18 C150 16 154 24 146 29 L126 38 L156 36 C164 36 164 44 156 46 L128 49 L154 54 C161 56 159 64 151 64 L124 61 L142 70 C148 73 144 81 136 78 L104 68 C94 65 86 65 6 70\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n            <path d=\"M62 28 C67 28 70 38 70 48 C70 58 67 68 62 68 L74 68 C79 68 82 58 82 48 C82 38 79 28 74 28 Z\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.6\"/>\n            <line x1=\"65\" y1=\"45\" x2=\"79\" y2=\"45\" stroke=\"#7A0019\" stroke-width=\"2.4\"/>\n            <circle cx=\"72\" cy=\"45\" r=\"2.8\" fill=\"#7A0019\"/>\n            <g transform=\"translate(36, 12) rotate(36)\">\n              <rect x=\"0\" y=\"0\" width=\"36\" height=\"7\" rx=\"1.5\" fill=\"#000\"/>\n              <polygon points=\"36,0 36,7 45,3.5\" fill=\"#FAF2F4\" stroke=\"#000\" stroke-width=\"1.1\"/>\n              <polygon points=\"41.5,2.2 41.5,4.8 45,3.5\" fill=\"#7A0019\"/>\n            </g>\n          </svg>\n          \n          <svg data-el=\"svg-hand\" style=\"display:none;\" viewBox=\"0 0 180 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <path d=\"M10 34 L48 34 C66 34 86 24 108 26 C128 28 152 38 164 46 C168 49 165 56 158 56 C140 58 118 70 98 70 C78 70 64 62 48 62 L10 62\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n            <path d=\"M74 64 C92 54 114 48 134 50\" stroke=\"#000\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n            <path d=\"M112 36 C128 38 144 43 156 47\" stroke=\"#bbb\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n            <path d=\"M88 26 C94 26 98 37 98 48 C98 59 94 70 88 70 L100 70 C106 70 110 59 110 48 C110 37 106 26 100 26 Z\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.6\"/>\n            <line x1=\"91\" y1=\"48\" x2=\"107\" y2=\"48\" stroke=\"#7A0019\" stroke-width=\"2.4\"/>\n            <circle cx=\"99\" cy=\"48\" r=\"2.8\" fill=\"#7A0019\"/>\n            <text x=\"95\" y=\"16\" font-size=\"9\" font-weight=\"700\" fill=\"#7A0019\" text-anchor=\"middle\">Chụm 5 ngón, đo khớp to nhất</text>\n          </svg>\n          <p data-el=\"p-step1-txt\">Quấn giấy <strong>sát xương cổ tay</strong> (không siết chặt) rồi đánh dấu điểm giao.</p>\n        </div>\n\n        <div class=\"step-card\">\n          <span class=\"step-tag\">Bước 2: Đo thước (cm)</span>\n          <svg viewBox=\"0 0 180 96\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <line x1=\"18\" y1=\"16\" x2=\"132\" y2=\"16\" stroke=\"#7A0019\" stroke-width=\"1.6\"/>\n            <polygon points=\"16,16 22,13 22,19\" fill=\"#7A0019\"/>\n            <polygon points=\"134,16 128,13 128,19\" fill=\"#7A0019\"/>\n            <rect x=\"48\" y=\"7\" width=\"54\" height=\"16\" rx=\"8\" fill=\"#7A0019\"/>\n            <text x=\"75\" y=\"18\" font-size=\"9\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">Đo (cm)</text>\n            <rect x=\"16\" y=\"30\" width=\"148\" height=\"13\" rx=\"1.5\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <rect x=\"16\" y=\"30\" width=\"118\" height=\"13\" fill=\"#FAF2F4\"/>\n            <line x1=\"134\" y1=\"27\" x2=\"134\" y2=\"84\" stroke=\"#7A0019\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/>\n            <rect x=\"8\" y=\"48\" width=\"164\" height=\"32\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.4\"/>\n            <g stroke=\"#000\" stroke-width=\"1.1\">\n              <line x1=\"16\" y1=\"48\" x2=\"16\" y2=\"61\"/><line x1=\"48\" y1=\"48\" x2=\"48\" y2=\"61\"/>\n              <line x1=\"80\" y1=\"48\" x2=\"80\" y2=\"61\"/><line x1=\"112\" y1=\"48\" x2=\"112\" y2=\"61\"/>\n              <line x1=\"144\" y1=\"48\" x2=\"144\" y2=\"61\"/>\n              <line x1=\"32\" y1=\"48\" x2=\"32\" y2=\"55\"/><line x1=\"64\" y1=\"48\" x2=\"64\" y2=\"55\"/>\n              <line x1=\"96\" y1=\"48\" x2=\"96\" y2=\"55\"/><line x1=\"128\" y1=\"48\" x2=\"128\" y2=\"55\"/>\n              <line x1=\"160\" y1=\"48\" x2=\"160\" y2=\"55\"/>\n            </g>\n            <g font-size=\"9\" font-weight=\"700\" fill=\"#000\" text-anchor=\"middle\">\n              <text x=\"16\" y=\"73\">0</text><text x=\"48\" y=\"73\">5</text>\n              <text x=\"80\" y=\"73\">10</text><text x=\"112\" y=\"73\">15</text>\n              <text x=\"144\" y=\"73\">20</text>\n            </g>\n            <text x=\"162\" y=\"73\" font-size=\"8\" fill=\"#555\">cm</text>\n          </svg>\n          <p>Trải giấy lên thước từ vạch <strong>0 cm</strong> rồi kéo thanh trượt bên dưới.</p>\n        </div>\n      </div>\n\n      \n      <div class=\"stage\">\n        <div class=\"ctrl-hd\">\n          <span class=\"ctrl-lbl\" data-el=\"p-lbl\">Chu vi cổ tay đo sát:</span>\n          <div class=\"stepper\">\n            <button type=\"button\" class=\"st-btn\" data-act=\"p-dec\">−</button>\n            <span class=\"st-val\" data-el=\"p-val\">14.0 cm</span>\n            <button type=\"button\" class=\"st-btn\" data-act=\"p-inc\">+</button>\n          </div>\n        </div>\n        <svg viewBox=\"0 0 420 52\" style=\"width:100%;height:auto;display:block;margin-bottom:4px;\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"14\" y=\"6\" width=\"392\" height=\"12\" rx=\"2\" fill=\"#EFE8EB\"/>\n          <rect data-el=\"p-bar\" x=\"14\" y=\"6\" width=\"249\" height=\"12\" rx=\"2\" fill=\"#7A0019\"/>\n          <rect x=\"8\" y=\"21\" width=\"404\" height=\"26\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.2\"/>\n          <g data-el=\"p-ticks\"></g>\n          <g data-el=\"p-pin\" transform=\"translate(263,0)\">\n            <polygon points=\"0,22 -4,16 4,16\" fill=\"#000\"/>\n            <line x1=\"0\" y1=\"5\" x2=\"0\" y2=\"47\" stroke=\"#7A0019\" stroke-width=\"1.8\"/>\n          </g>\n        </svg>\n        <input type=\"range\" data-el=\"p-range\" min=\"11.5\" max=\"20.5\" step=\"0.5\" value=\"14.0\">\n        <div class=\"r-marks\" data-el=\"p-marks\">\n          <span>11.5 cm</span><span>13.8 (Nữ TB)</span><span>16.0 (Nam TB)</span><span>20.5 cm</span>\n        </div>\n\n        <div class=\"fit-pills\" data-el=\"p-fit-wrap\">\n          <button type=\"button\" class=\"fit-pill active\" data-pfit=\"1.0\">Đeo ôm vừa (+1.0 cm)</button>\n          <button type=\"button\" class=\"fit-pill\" data-pfit=\"2.0\">Thoải mái / Mix Charm (+2.0 cm)</button>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\" data-el=\"p-tag\">Size vòng mềm gợi ý</div>\n            <div class=\"res-size\" data-el=\"p-size\">15 cm</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span data-el=\"p-m1-lbl\">Cổ tay sát</span><strong data-el=\"p-m1-val\">14.0 cm</strong></div>\n            <div class=\"metric\"><span data-el=\"p-m2-lbl\">Ni vòng cứng</span><strong data-el=\"p-m2-val\">Ni 52 mm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"p-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"bg-panel\" data-panel=\"existing\">\n      <div class=\"stage\">\n        <svg viewBox=\"0 0 400 152\" style=\"width:100%;height:auto;display:block;margin:0 auto 6px;\" xmlns=\"http://www.w3.org/2000/svg\">\n          <defs>\n            <linearGradient id=\"ancBangleGold\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#F6E5B8\"/><stop offset=\"50%\" stop-color=\"#D7B26A\"/><stop offset=\"100%\" stop-color=\"#A8823A\"/>\n            </linearGradient>\n          </defs>\n          <circle data-el=\"d-outer\" cx=\"200\" cy=\"64\" r=\"42\" fill=\"url(#ancBangleGold)\" stroke=\"#000\" stroke-width=\"1.4\"/>\n          <circle data-el=\"d-inner\" cx=\"200\" cy=\"64\" r=\"35\" fill=\"#fff\" stroke=\"#7A0019\" stroke-width=\"1.8\"/>\n          <line data-el=\"d-gl\" x1=\"165\" y1=\"64\" x2=\"165\" y2=\"116\" stroke=\"#7A0019\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n          <line data-el=\"d-gr\" x1=\"235\" y1=\"64\" x2=\"235\" y2=\"116\" stroke=\"#7A0019\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/>\n          <line data-el=\"d-arrow\" x1=\"168\" y1=\"64\" x2=\"232\" y2=\"64\" stroke=\"#7A0019\" stroke-width=\"2\"/>\n          <polygon data-el=\"d-al\" points=\"165,64 172,60 172,68\" fill=\"#7A0019\"/>\n          <polygon data-el=\"d-ar\" points=\"235,64 228,60 228,68\" fill=\"#7A0019\"/>\n          <rect x=\"172\" y=\"54\" width=\"56\" height=\"20\" rx=\"10\" fill=\"#7A0019\"/>\n          <text data-el=\"d-svg-txt\" x=\"200\" y=\"67.5\" font-size=\"10.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">52 mm</text>\n\n          <rect x=\"4\" y=\"10\" width=\"124\" height=\"32\" rx=\"5\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1\"/>\n          <text x=\"11\" y=\"24\" font-size=\"9.5\" font-weight=\"700\" fill=\"#7A0019\">✓ ĐO LỌT LÒNG TRONG</text>\n          <text x=\"11\" y=\"36\" font-size=\"8.5\" fill=\"#333\">Đặt thước ngang tâm vòng</text>\n          <path d=\"M128 28 L165 48\" stroke=\"#7A0019\" stroke-width=\"1.1\"/>\n\n          <rect x=\"272\" y=\"10\" width=\"124\" height=\"32\" rx=\"5\" fill=\"#F4F4F4\" stroke=\"#000\" stroke-width=\"1\"/>\n          <text x=\"279\" y=\"24\" font-size=\"9.5\" font-weight=\"700\" fill=\"#000\">✕ KHÔNG TÍNH VIỀN</text>\n          <text x=\"279\" y=\"36\" font-size=\"8.5\" fill=\"#444\">Trừ độ dày thân vòng</text>\n          <path d=\"M272 28 L242 46\" stroke=\"#000\" stroke-width=\"1.1\"/>\n\n          <rect x=\"40\" y=\"114\" width=\"320\" height=\"30\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n          <g data-el=\"d-rticks\"></g>\n        </svg>\n\n        <div class=\"ctrl-hd\">\n          <span class=\"ctrl-lbl\">Đường kính lọt lòng vòng (mm):</span>\n          <div class=\"stepper\">\n            <button type=\"button\" class=\"st-btn\" data-act=\"d-dec\">−</button>\n            <span class=\"st-val\" data-el=\"d-val\">52 mm</span>\n            <button type=\"button\" class=\"st-btn\" data-act=\"d-inc\">+</button>\n          </div>\n        </div>\n        <input type=\"range\" data-el=\"d-range\" min=\"46\" max=\"64\" step=\"1\" value=\"52\">\n        <div class=\"r-marks\">\n          <span>46 mm</span><span>52 (Nữ TB)</span><span>58 (Nam TB)</span><span>64 mm</span>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\">Ni vòng chuẩn của bạn</div>\n            <div class=\"res-size\" data-el=\"d-size\">Ni 52 mm</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Chu vi lòng</span><strong data-el=\"d-circ\">16.3 cm</strong></div>\n            <div class=\"metric\"><span>Vòng mềm (~)</span><strong data-el=\"d-soft\">15 cm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"d-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ft-bar\">\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"tips\">✦ 3 Lưu ý chọn vòng</button>\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"table\">▦ Bảng Size Vòng</button>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"tips\">\n      <div class=\"tips-list\">\n        <div><strong>• Phối thêm Charm:</strong> Nếu dự định xỏ từ 3 hạt Charm trở lên, hãy cộng thêm <strong>+1.5 đến +2.0 cm</strong> so với số đo sát cổ tay.</div>\n        <div><strong>• Vòng cứng hình Oval:</strong> Vòng bầu dục ôm dáng tay đẹp hơn vòng tròn; hãy đo chiều ngang dài nhất ở lòng trong.</div>\n        <div><strong>• Chọn cỡ hạt (Vòng đá/Bi vàng):</strong> Cổ tay nhỏ (&lt;14cm) hợp hạt <strong>6–8 mm</strong>; trung bình hợp <strong>8–10 mm</strong>; nam hợp <strong>10–12 mm</strong>.</div>\n      </div>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"table\">\n      <div class=\"tbl-cap\">Quy chuẩn form cổ tay Việt Nam (vòng mềm đã cộng +1.0 cm ôm vừa)</div>\n      <div class=\"tbl-wrap\">\n        <table>\n          <thead>\n            <tr><th>Cổ tay sát</th><th>Vòng mềm</th><th>Ni vòng cứng</th><th>Tham khảo</th></tr>\n          </thead>\n          <tbody data-el=\"full-table\"></tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>";
  INIT_MAP["bracelet"] = function () {
(function() {
  const root = document.getElementById('anc-bracelet-guide');
  if (!root) return;

  // Bảng chuẩn form cổ tay Việt Nam (đồng bộ công thức cả 3 tab)
  const BRACELET_TABLE = [
    { w: '12.5 – 12.8 cm', s: '14.0 cm', ni: 'Ni 48', tag: 'Nữ tay rất mảnh' },
    { w: '13.0 – 13.4 cm', s: '14.5 cm', ni: 'Ni 50', tag: 'Nữ cổ tay nhỏ' },
    { w: '13.5 – 14.0 cm', s: '15.0 cm', ni: 'Ni 52', tag: 'Nữ phổ biến nhất' },
    { w: '14.2 – 14.6 cm', s: '15.5 cm', ni: 'Ni 54', tag: 'Nữ tiêu chuẩn' },
    { w: '14.8 – 15.3 cm', s: '16.0 cm', ni: 'Ni 56', tag: 'Nữ đầy / Nam nhỏ' },
    { w: '15.5 – 16.0 cm', s: '17.0 cm', ni: 'Ni 58', tag: 'Nam phổ biến nhất' },
    { w: '16.2 – 16.8 cm', s: '17.5 cm', ni: 'Ni 60', tag: 'Nam tiêu chuẩn' },
    { w: '17.0 – 17.5 cm', s: '18.5 cm', ni: 'Ni 62', tag: 'Nam cổ tay lớn' },
    { w: '17.8+ cm',       s: '19.0 cm', ni: 'Ni 64', tag: 'Nam ngoại cỡ' }
  ];

  root.querySelector('[data-el="full-table"]').innerHTML = BRACELET_TABLE.map(x =>
    `<tr><td>${x.w}</td><td><strong>${x.s}</strong></td><td><strong>${x.ni}</strong></td><td>${x.tag}</td></tr>`
  ).join('');

  // Helpers quy đổi nhất quán giữa cả 3 tab
  const roundHalf = v => Math.round(v * 2) / 2;
  const wristToNi = w => Math.max(46, Math.min(64, Math.round(((w + 2.4) * 10) / Math.PI)));
  const handToNi  = h => Math.max(46, Math.min(64, Math.round((h * 10) / Math.PI)));
  const niToSoft  = mm => roundHalf(((mm * Math.PI) / 10) - 2.4 + 1.0);
  const getNiTag  = ni => {
    if (ni <= 50) return 'Nữ cổ tay mảnh, nhỏ gọn';
    if (ni <= 54) return 'Size Nữ phổ biến nhất';
    if (ni <= 56) return 'Nữ cổ tay đầy hoặc Nam tay nhỏ';
    if (ni <= 60) return 'Size Nam phổ biến nhất';
    return 'Nam dáng cao to / cổ tay lớn';
  };

  // Chuyển Tab chính
  const tabs = root.querySelectorAll('.bg-tab');
  const panels = root.querySelectorAll('.bg-panel');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('active', x === t));
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === t.dataset.tab));
  }));

  // Footer Drawers
  const ftBtns = root.querySelectorAll('.ft-btn');
  const ftDrawers = root.querySelectorAll('.ft-drawer');
  ftBtns.forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.drawer;
    const isOn = btn.classList.contains('active');
    ftBtns.forEach(b => b.classList.remove('active'));
    ftDrawers.forEach(d => d.classList.remove('open'));
    if (!isOn) {
      btn.classList.add('active');
      root.querySelector(`[data-dbox="${key}"]`).classList.add('open');
    }
  }));

  // ==================== TAB 1: ƯỚC LƯỢNG NHANH (FORM TAY VIỆT) ====================
  const PRESETS = {
    female: { XS:{h:150,w:41}, S:{h:154,w:45}, M:{h:158,w:50}, L:{h:163,w:56}, XL:{h:167,w:63} },
    male:   { XS:{h:162,w:50}, S:{h:166,w:55}, M:{h:170,w:62}, L:{h:175,w:70}, XL:{h:180,w:80} }
  };
  let st = { gender:'female', btype:'soft', bone:0, fit:1.0 };
  const eH = root.querySelector('[data-el="e-h"]');
  const eW = root.querySelector('[data-el="e-w"]');

  function updateEst() {
    const h = parseInt(eH.value, 10), w = parseInt(eW.value, 10);
    root.querySelector('[data-el="e-hval"]').textContent = h + ' cm';
    root.querySelector('[data-el="e-wval"]').textContent = w + ' kg';

    let wrist = st.gender === 'female'
      ? 12.6 + (w - 40) * 0.10 + (h - 150) * 0.025 + st.bone
      : 14.5 + (w - 50) * 0.095 + (h - 162) * 0.025 + st.bone;
    wrist = Math.max(11.8, Math.min(20.0, wrist));

    const softLen = roundHalf(wrist + st.fit);
    const ni = wristToNi(wrist);

    const isSoft = st.btype === 'soft';
    root.querySelector('[data-vis="soft"]').style.display = isSoft ? '' : 'none';
    root.querySelector('[data-vis="hard"]').style.display = isSoft ? 'none' : '';
    root.querySelector('[data-el="fit-row"]').style.display = isSoft ? 'flex' : 'none';
    root.querySelector('[data-el="vis-cap"]').textContent = isSoft ? 'Vòng dây / Lắc' : 'Vòng cứng (Ni)';
    root.querySelector('[data-el="vis-ni"]').textContent = 'Ni ' + ni;

    if (isSoft) {
      const droop = st.fit > 1.5 ? 112 : 103;
      const cy = st.fit > 1.5 ? 104 : 99;
      root.querySelector('[data-el="soft-arc"]').setAttribute('d', `M37 92 Q60 ${droop} 81 92`);
      root.querySelector('[data-el="soft-charm"]').setAttribute('cy', cy);
      root.querySelector('[data-el="soft-charm2"]').setAttribute('cy', cy);
      root.querySelector('[data-el="vis-sub"]').textContent = st.fit > 1.5 ? 'Đeo rủ (+2.0cm)' : 'Đeo ôm (+1.0cm)';

      root.querySelector('[data-el="e-tag"]').textContent = `Size vòng mềm • ${st.gender === 'female' ? 'Nữ' : 'Nam'}`;
      root.querySelector('[data-el="e-size"]').textContent = `${softLen} cm`;
      root.querySelector('[data-el="e-wrist"]').textContent = wrist.toFixed(1) + ' cm';
      root.querySelector('[data-el="e-alt-lbl"]').textContent = 'Ni vòng cứng';
      root.querySelector('[data-el="e-alt-val"]').textContent = `Ni ${ni} mm`;
      root.querySelector('[data-el="e-note"]').innerHTML = `Đã cộng <strong>+${st.fit.toFixed(1)} cm</strong> theo form cổ tay Việt. Muốn chốt size chuẩn tuyệt đối, đo thêm ở <strong>Cách 2</strong> hoặc nhắn nhân viên tư vấn.`;
    } else {
      root.querySelector('[data-el="vis-sub"]').textContent = 'Đường kính lòng';
      root.querySelector('[data-el="e-tag"]').textContent = `Ni vòng cứng • ${st.gender === 'female' ? 'Nữ' : 'Nam'}`;
      root.querySelector('[data-el="e-size"]').textContent = `Ni ${ni} – ${Math.min(64, ni + 1)}`;
      root.querySelector('[data-el="e-wrist"]').textContent = wrist.toFixed(1) + ' cm';
      root.querySelector('[data-el="e-alt-lbl"]').textContent = 'Vòng mềm (~)';
      root.querySelector('[data-el="e-alt-val"]').textContent = `${roundHalf(wrist + 1.0)} cm`;
      root.querySelector('[data-el="e-note"]').innerHTML = `Phân loại: <strong>${getNiTag(ni)}</strong>. Với vòng nguyên khối không chốt mở, nên đo khớp bàn tay ở <strong>Cách 2</strong> để luồn tay vừa vặn.`;
    }
  }

  root.querySelectorAll('[data-gender]').forEach(b => b.addEventListener('click', () => {
    st.gender = b.dataset.gender;
    root.querySelectorAll('[data-gender]').forEach(x => x.classList.toggle('active', x === b));
    const cl = (root.querySelector('.btn-cloth.active') || { dataset:{ cl:'M' } }).dataset.cl;
    eH.value = PRESETS[st.gender][cl].h;
    eW.value = PRESETS[st.gender][cl].w;
    updateEst();
  }));
  root.querySelectorAll('[data-btype]').forEach(b => b.addEventListener('click', () => {
    st.btype = b.dataset.btype;
    root.querySelectorAll('[data-btype]').forEach(x => x.classList.toggle('active', x === b));
    updateEst();
  }));
  root.querySelectorAll('.btn-cloth').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('.btn-cloth').forEach(x => x.classList.toggle('active', x === b));
    eH.value = PRESETS[st.gender][b.dataset.cl].h;
    eW.value = PRESETS[st.gender][b.dataset.cl].w;
    updateEst();
  }));
  [eH, eW].forEach(inp => inp.addEventListener('input', () => {
    root.querySelectorAll('.btn-cloth').forEach(x => x.classList.remove('active'));
    updateEst();
  }));
  root.querySelectorAll('[data-bone]').forEach(b => b.addEventListener('click', () => {
    st.bone = parseFloat(b.dataset.bone);
    root.querySelectorAll('[data-bone]').forEach(x => x.classList.toggle('active', x === b));
    updateEst();
  }));
  root.querySelectorAll('[data-efit]').forEach(b => b.addEventListener('click', () => {
    st.fit = parseFloat(b.dataset.efit);
    root.querySelectorAll('[data-efit]').forEach(x => x.classList.toggle('active', x === b));
    updateEst();
  }));
  updateEst();

  // ==================== TAB 2: ĐO BẰNG GIẤY / CHỈ ====================
  let pTickHtml = '';
  for (let cm = 0; cm <= 22; cm += 0.5) {
    const x = 14 + (cm / 22) * 392;
    const isEven = cm % 2 === 0, isInt = cm % 1 === 0;
    const h = isEven ? 11 : (isInt ? 8 : 5);
    pTickHtml += `<line x1="${x.toFixed(1)}" y1="21" x2="${x.toFixed(1)}" y2="${21 + h}" stroke="#000" stroke-width="${isEven ? 1.2 : 0.7}"/>`;
    if (isEven) pTickHtml += `<text x="${x.toFixed(1)}" y="43" font-size="8.5" font-weight="700" fill="#000" text-anchor="middle">${cm}${cm === 22 ? 'cm' : ''}</text>`;
  }
  root.querySelector('[data-el="p-ticks"]').innerHTML = pTickHtml;

  let pMode = 'wrist', pFit = 1.0;
  const pRange = root.querySelector('[data-el="p-range"]');

  function updatePaper() {
    const cm = parseFloat(pRange.value);
    const w = (cm / 22) * 392;
    root.querySelector('[data-el="p-val"]').textContent = cm.toFixed(1) + ' cm';
    root.querySelector('[data-el="p-bar"]').setAttribute('width', w.toFixed(1));
    root.querySelector('[data-el="p-pin"]').setAttribute('transform', `translate(${(14 + w).toFixed(1)},0)`);

    if (pMode === 'wrist') {
      const len = roundHalf(cm + pFit);
      const ni = wristToNi(cm);
      root.querySelector('[data-el="p-tag"]').textContent = 'Size vòng mềm gợi ý';
      root.querySelector('[data-el="p-size"]').textContent = len + ' cm';
      root.querySelector('[data-el="p-m1-lbl"]').textContent = 'Cổ tay sát';
      root.querySelector('[data-el="p-m1-val"]').textContent = cm.toFixed(1) + ' cm';
      root.querySelector('[data-el="p-m2-lbl"]').textContent = 'Ni vòng cứng';
      root.querySelector('[data-el="p-m2-val"]').textContent = 'Ni ' + ni + ' mm';
      root.querySelector('[data-el="p-note"]').innerHTML = `Đã cộng trừ hao <strong>+${pFit.toFixed(1)} cm</strong> giúp đeo êm tay, không hằn da. Với vòng dây tết rút, có thể tăng giảm linh hoạt mọi cỡ tay.`;
    } else {
      const ni = handToNi(cm);
      root.querySelector('[data-el="p-tag"]').textContent = 'Ni vòng nguyên khối gợi ý';
      root.querySelector('[data-el="p-size"]').textContent = 'Ni ' + ni + ' mm';
      root.querySelector('[data-el="p-m1-lbl"]').textContent = 'Khớp bàn tay';
      root.querySelector('[data-el="p-m1-val"]').textContent = cm.toFixed(1) + ' cm';
      root.querySelector('[data-el="p-m2-lbl"]').textContent = 'Vòng mềm (~)';
      root.querySelector('[data-el="p-m2-val"]').textContent = niToSoft(ni) + ' cm';
      root.querySelector('[data-el="p-note"]').innerHTML = `Đường kính lọt lòng <strong>${ni} mm</strong> giúp luồn qua khớp tay vừa vặn. Phân loại: <strong>${getNiTag(ni)}</strong>.`;
    }
  }

  root.querySelectorAll('[data-pmode]').forEach(b => b.addEventListener('click', () => {
    pMode = b.dataset.pmode;
    root.querySelectorAll('[data-pmode]').forEach(x => x.classList.toggle('active', x === b));
    const isWrist = pMode === 'wrist';
    root.querySelector('[data-el="svg-wrist"]').style.display = isWrist ? '' : 'none';
    root.querySelector('[data-el="svg-hand"]').style.display = isWrist ? 'none' : '';
    root.querySelector('[data-el="p-fit-wrap"]').style.display = isWrist ? 'flex' : 'none';
    if (isWrist) {
      pRange.min = 11.5; pRange.max = 20.5; pRange.step = 0.5; pRange.value = 14.0;
      root.querySelector('[data-el="p-lbl"]').textContent = 'Chu vi cổ tay đo sát:';
      root.querySelector('[data-el="p-step1-txt"]').innerHTML = 'Quấn giấy <strong>sát xương cổ tay</strong> (không siết chặt) rồi đánh dấu điểm giao.';
      root.querySelector('[data-el="p-marks"]').innerHTML = '<span>11.5 cm</span><span>13.8 (Nữ TB)</span><span>16.0 (Nam TB)</span><span>20.5 cm</span>';
    } else {
      pRange.min = 14.5; pRange.max = 20.5; pRange.step = 0.2; pRange.value = 16.3;
      root.querySelector('[data-el="p-lbl"]').textContent = 'Chu vi khớp bàn tay chụm:';
      root.querySelector('[data-el="p-step1-txt"]').innerHTML = 'Chụm 5 ngón (ngón cái áp lòng), quấn giấy qua <strong>khớp rộng nhất</strong>.';
      root.querySelector('[data-el="p-marks"]').innerHTML = '<span>14.5 cm</span><span>16.3 (Ni 52)</span><span>18.2 (Ni 58)</span><span>20.5 cm</span>';
    }
    updatePaper();
  }));

  root.querySelectorAll('[data-pfit]').forEach(b => b.addEventListener('click', () => {
    pFit = parseFloat(b.dataset.pfit);
    root.querySelectorAll('[data-pfit]').forEach(x => x.classList.toggle('active', x === b));
    updatePaper();
  }));

  pRange.addEventListener('input', updatePaper);
  root.querySelector('[data-act="p-dec"]').addEventListener('click', () => {
    const step = parseFloat(pRange.step), min = parseFloat(pRange.min);
    pRange.value = Math.max(min, +(parseFloat(pRange.value) - step).toFixed(1));
    updatePaper();
  });
  root.querySelector('[data-act="p-inc"]').addEventListener('click', () => {
    const step = parseFloat(pRange.step), max = parseFloat(pRange.max);
    pRange.value = Math.min(max, +(parseFloat(pRange.value) + step).toFixed(1));
    updatePaper();
  });
  updatePaper();

  // ==================== TAB 3: ĐO VÒNG CÓ SẴN ====================
  let dTickHtml = '';
  for (let i = -34; i <= 34; i++) {
    const x = 200 + i * 4.2;
    if (x < 46 || x > 354) continue;
    const is5 = i % 5 === 0;
    dTickHtml += `<line x1="${x.toFixed(1)}" y1="114" x2="${x.toFixed(1)}" y2="${114 + (i === 0 ? 12 : (is5 ? 9 : 5))}" stroke="#000" stroke-width="${is5 ? 1.1 : 0.7}"/>`;
  }
  dTickHtml += `<text x="200" y="139" font-size="9" font-weight="700" fill="#555" text-anchor="middle">Thước kẻ (mm) — Căn thẳng đường kính lớn nhất</text>`;
  root.querySelector('[data-el="d-rticks"]').innerHTML = dTickHtml;

  const dRange = root.querySelector('[data-el="d-range"]');
  function updateDiam() {
    const mm = parseInt(dRange.value, 10);
    const rIn = 30 + ((mm - 46) / 18) * 14;
    const rOut = rIn + 7;
    const lx = 200 - rIn, rx = 200 + rIn;

    root.querySelector('[data-el="d-val"]').textContent = mm + ' mm';
    root.querySelector('[data-el="d-inner"]').setAttribute('r', rIn.toFixed(1));
    root.querySelector('[data-el="d-outer"]').setAttribute('r', rOut.toFixed(1));
    root.querySelector('[data-el="d-gl"]').setAttribute('x1', lx.toFixed(1));
    root.querySelector('[data-el="d-gl"]').setAttribute('x2', lx.toFixed(1));
    root.querySelector('[data-el="d-gr"]').setAttribute('x1', rx.toFixed(1));
    root.querySelector('[data-el="d-gr"]').setAttribute('x2', rx.toFixed(1));
    root.querySelector('[data-el="d-arrow"]').setAttribute('x1', (lx + 3).toFixed(1));
    root.querySelector('[data-el="d-arrow"]').setAttribute('x2', (rx - 3).toFixed(1));
    root.querySelector('[data-el="d-al"]').setAttribute('points', `${lx.toFixed(1)},64 ${(lx + 7).toFixed(1)},60 ${(lx + 7).toFixed(1)},68`);
    root.querySelector('[data-el="d-ar"]').setAttribute('points', `${rx.toFixed(1)},64 ${(rx - 7).toFixed(1)},60 ${(rx - 7).toFixed(1)},68`);
    root.querySelector('[data-el="d-svg-txt"]').textContent = mm + ' mm';

    const circ = (mm * Math.PI) / 10;
    root.querySelector('[data-el="d-size"]').textContent = `Ni ${mm} mm`;
    root.querySelector('[data-el="d-circ"]').textContent = circ.toFixed(1) + ' cm';
    root.querySelector('[data-el="d-soft"]').textContent = niToSoft(mm) + ' cm';
    root.querySelector('[data-el="d-note"]').innerHTML = `Phân loại: <strong>${getNiTag(mm)}</strong>. Với vòng bầu dục (Oval), hãy đo chiều ngang dài nhất của lòng trong.`;
  }
  dRange.addEventListener('input', updateDiam);
  root.querySelector('[data-act="d-dec"]').addEventListener('click', () => { dRange.value = Math.max(46, parseInt(dRange.value, 10) - 1); updateDiam(); });
  root.querySelector('[data-act="d-inc"]').addEventListener('click', () => { dRange.value = Math.min(64, parseInt(dRange.value, 10) + 1); updateDiam(); });
  updateDiam();
})();
  };
  HTML_MAP["necklace"] = "<div id=\"anc-necklace-guide\" class=\"anc-ng\">\n  <style>\n    #anc-necklace-guide {\n      --red: #7A0019;\n      --red-soft: #FAF2F4;\n      --bk: #000000;\n      --txt: #1A1A1A;\n      --muted: #5C5C5C;\n      --bd: #E5DADE;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n      width: 100%;\n      max-width: 440px;\n      margin: 0 auto;\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 12px;\n      overflow: hidden;\n      color: var(--txt);\n      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.07);\n      box-sizing: border-box;\n      line-height: 1.4;\n      -webkit-tap-highlight-color: transparent;\n    }\n    #anc-necklace-guide * { box-sizing: border-box; }\n    #anc-necklace-guide button { touch-action: manipulation; font-family: inherit; }\n\n    /* Header */\n    #anc-necklace-guide .ng-hd {\n      background: var(--red);\n      color: #fff;\n      padding: 11px 14px;\n      text-align: center;\n    }\n    #anc-necklace-guide .ng-hd h2 {\n      margin: 0;\n      font-size: 14px;\n      font-weight: 700;\n      letter-spacing: 0.6px;\n      text-transform: uppercase;\n      color: #fff;\n    }\n\n    /* 3 Tabs */\n    #anc-necklace-guide .ng-tabs {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n    }\n    #anc-necklace-guide .ng-tab {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n      padding: 8px 4px;\n      border: none;\n      border-bottom: 2.5px solid transparent;\n      background: transparent;\n      color: var(--muted);\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-necklace-guide .ng-tab.active {\n      background: #fff;\n      color: var(--red);\n      border-bottom-color: var(--red);\n    }\n    #anc-necklace-guide .ng-tab-t {\n      font-size: 12px;\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    #anc-necklace-guide .ng-tab-s {\n      font-size: 10px;\n      color: #666;\n      background: #EFE9EB;\n      padding: 1px 6px;\n      border-radius: 8px;\n      font-weight: 600;\n    }\n    #anc-necklace-guide .ng-tab.active .ng-tab-s {\n      background: var(--red-soft);\n      color: var(--red);\n    }\n\n    /* Body */\n    #anc-necklace-guide .ng-body { padding: 12px; }\n    #anc-necklace-guide .ng-panel { display: none; }\n    #anc-necklace-guide .ng-panel.active { display: block; animation: ancNgFade .18s ease; }\n    @keyframes ancNgFade { from { opacity: 0; } to { opacity: 1; } }\n\n    /* Custom Range Slider */\n    #anc-necklace-guide input[type=\"range\"] {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 100%;\n      height: 5px;\n      background: #E7DCE0;\n      border-radius: 4px;\n      outline: none;\n      margin: 7px 0 3px;\n      cursor: pointer;\n    }\n    #anc-necklace-guide input[type=\"range\"]::-webkit-slider-thumb {\n      -webkit-appearance: none;\n      appearance: none;\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n    #anc-necklace-guide input[type=\"range\"]::-moz-range-thumb {\n      width: 18px;\n      height: 18px;\n      border-radius: 50%;\n      background: var(--red);\n      border: 2px solid #fff;\n      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n    }\n\n    /* ===== TAB 1: CHỌN THEO DÁNG ===== */\n    #anc-necklace-guide .est-top {\n      display: grid;\n      grid-template-columns: 124px 1fr;\n      gap: 10px;\n      align-items: stretch;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .bust-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 6px 4px 5px;\n      text-align: center;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n    }\n    #anc-necklace-guide .bust-cap {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--bk);\n    }\n    #anc-necklace-guide .bust-svg {\n      width: 100%;\n      max-width: 114px;\n      height: auto;\n      display: block;\n      margin: 2px auto;\n    }\n    #anc-necklace-guide .bust-badge {\n      display: inline-block;\n      margin: 0 auto;\n      padding: 1px 7px;\n      border-radius: 10px;\n      font-size: 9.5px;\n      font-weight: 700;\n      background: var(--red-soft);\n      color: var(--red);\n    }\n    #anc-necklace-guide .bust-badge.warn {\n      background: var(--bk);\n      color: #fff;\n    }\n\n    #anc-necklace-guide .est-right {\n      display: flex;\n      flex-direction: column;\n      gap: 7px;\n      justify-content: space-between;\n    }\n    #anc-necklace-guide .lbl {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      font-size: 11px;\n      font-weight: 700;\n      color: var(--bk);\n      margin-bottom: 3px;\n    }\n    #anc-necklace-guide .seg { display: flex; gap: 4px; }\n    #anc-necklace-guide .btn-opt {\n      flex: 1;\n      height: 28px;\n      padding: 0 3px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 600;\n      cursor: pointer;\n      transition: 0.15s;\n      white-space: nowrap;\n    }\n    #anc-necklace-guide .btn-opt.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-necklace-guide .btn-wear.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n    #anc-necklace-guide .btn-cloth {\n      flex: 1;\n      height: 26px;\n      padding: 0;\n      border: 1px solid var(--bd);\n      border-radius: 5px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-necklace-guide .btn-cloth.active {\n      background: var(--red-soft);\n      border-color: var(--red);\n      color: var(--red);\n    }\n\n    /* Thanh chọn 6 độ dài chuẩn */\n    #anc-necklace-guide .len-box {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 8px 9px;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .len-hd {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      font-size: 11px;\n      font-weight: 700;\n      color: var(--bk);\n      margin-bottom: 6px;\n    }\n    #anc-necklace-guide .len-hd span:last-child {\n      font-size: 10px;\n      font-weight: 600;\n      color: var(--red);\n    }\n    #anc-necklace-guide .len-grid {\n      display: grid;\n      grid-template-columns: repeat(6, 1fr);\n      gap: 4px;\n    }\n    #anc-necklace-guide .len-btn {\n      position: relative;\n      height: 31px;\n      padding: 0;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n      font-variant-numeric: tabular-nums;\n      transition: 0.15s;\n    }\n    #anc-necklace-guide .len-btn.rec {\n      border-color: var(--red);\n      background: var(--red-soft);\n      color: var(--red);\n    }\n    #anc-necklace-guide .len-btn.rec::after {\n      content: \"★\";\n      position: absolute;\n      top: -5px;\n      right: 2px;\n      font-size: 9px;\n      color: var(--red);\n      background: #fff;\n      line-height: 1;\n      padding: 0 1px;\n      border-radius: 4px;\n    }\n    #anc-necklace-guide .len-btn.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n    #anc-necklace-guide .len-btn.active.rec::after {\n      color: var(--bk);\n      background: #fff;\n    }\n\n    /* ===== TAB 2: PHỐI THEO CỔ ÁO ===== */\n    #anc-necklace-guide .collar-grid {\n      display: grid;\n      grid-template-columns: repeat(2, 1fr);\n      gap: 6px;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .col-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n      text-align: center;\n    }\n    #anc-necklace-guide .col-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-necklace-guide .collar-stage {\n      display: grid;\n      grid-template-columns: 122px 1fr;\n      gap: 10px;\n      align-items: center;\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 10px;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .collar-svg {\n      width: 100%;\n      max-width: 116px;\n      height: auto;\n      display: block;\n      margin: 0 auto;\n    }\n    #anc-necklace-guide .col-rules {\n      font-size: 11.5px;\n      line-height: 1.45;\n    }\n    #anc-necklace-guide .col-rule { margin-bottom: 7px; }\n    #anc-necklace-guide .col-rule:last-child { margin-bottom: 0; }\n    #anc-necklace-guide .tag-ok, #anc-necklace-guide .tag-no {\n      display: inline-block;\n      font-size: 10px;\n      font-weight: 700;\n      padding: 1px 6px;\n      border-radius: 4px;\n      margin-right: 4px;\n    }\n    #anc-necklace-guide .tag-ok { background: var(--red); color: #fff; }\n    #anc-necklace-guide .tag-no { background: var(--bk); color: #fff; }\n\n    /* ===== TAB 3: TỰ ĐO DÂY ===== */\n    #anc-necklace-guide .mode-sw {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .mode-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n      line-height: 1.25;\n    }\n    #anc-necklace-guide .mode-btn small {\n      display: block;\n      font-size: 9.5px;\n      font-weight: 500;\n      color: var(--muted);\n    }\n    #anc-necklace-guide .mode-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-necklace-guide .mode-btn.active small { color: #d6d6d6; }\n\n    #anc-necklace-guide .stage {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 10px;\n      margin-bottom: 10px;\n    }\n    #anc-necklace-guide .m-guide-txt {\n      font-size: 11.5px;\n      color: var(--txt);\n      text-align: center;\n      margin: 4px 0 8px;\n      line-height: 1.4;\n    }\n    #anc-necklace-guide .ctrl-hd {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 5px;\n    }\n    #anc-necklace-guide .ctrl-lbl {\n      font-size: 12px;\n      font-weight: 700;\n      color: var(--bk);\n    }\n    #anc-necklace-guide .stepper {\n      display: inline-flex;\n      align-items: center;\n      border: 1px solid var(--bk);\n      border-radius: 6px;\n      overflow: hidden;\n      background: #fff;\n    }\n    #anc-necklace-guide .st-btn {\n      width: 28px;\n      height: 26px;\n      border: none;\n      background: var(--bk);\n      color: #fff;\n      font-size: 15px;\n      font-weight: 700;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n    #anc-necklace-guide .st-btn:active { background: var(--red); }\n    #anc-necklace-guide .st-val {\n      min-width: 60px;\n      text-align: center;\n      font-size: 12.5px;\n      font-weight: 700;\n      color: var(--red);\n      padding: 0 5px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-necklace-guide .r-marks {\n      display: flex;\n      justify-content: space-between;\n      font-size: 10px;\n      color: var(--muted);\n      font-variant-numeric: tabular-nums;\n    }\n\n    /* Hộp Kết quả chung */\n    #anc-necklace-guide .res-box {\n      background: var(--red-soft);\n      border: 1.5px solid var(--red);\n      border-radius: 9px;\n      padding: 10px 12px;\n    }\n    #anc-necklace-guide .res-box.is-warn {\n      background: #F6F6F6;\n      border-color: var(--bk);\n    }\n    #anc-necklace-guide .res-top {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 8px;\n    }\n    #anc-necklace-guide .res-tag {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--muted);\n      text-transform: uppercase;\n      letter-spacing: 0.3px;\n    }\n    #anc-necklace-guide .res-size {\n      font-size: 19px;\n      font-weight: 800;\n      color: var(--red);\n      line-height: 1.2;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-necklace-guide .res-box.is-warn .res-size { color: var(--bk); }\n    #anc-necklace-guide .res-metrics { display: flex; gap: 6px; }\n    #anc-necklace-guide .metric {\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      padding: 4px 8px;\n      text-align: center;\n      min-width: 74px;\n    }\n    #anc-necklace-guide .metric span {\n      display: block;\n      font-size: 9.5px;\n      color: var(--muted);\n    }\n    #anc-necklace-guide .metric strong {\n      font-size: 11.5px;\n      color: var(--bk);\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-necklace-guide .res-note {\n      margin-top: 7px;\n      padding-top: 6px;\n      border-top: 1px dashed rgba(122, 0, 25, 0.25);\n      font-size: 11px;\n      color: #2B2B2B;\n      line-height: 1.42;\n    }\n\n    /* Footer Drawers */\n    #anc-necklace-guide .ft-bar {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-top: 10px;\n    }\n    #anc-necklace-guide .ft-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #FBF9FA;\n      color: var(--bk);\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-necklace-guide .ft-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-necklace-guide .ft-drawer {\n      display: none;\n      margin-top: 8px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #FCFAFB;\n      overflow: hidden;\n    }\n    #anc-necklace-guide .ft-drawer.open { display: block; animation: ancNgFade .18s ease; }\n    #anc-necklace-guide .tips-list {\n      padding: 9px 11px;\n      font-size: 11.5px;\n      line-height: 1.45;\n      color: var(--txt);\n    }\n    #anc-necklace-guide .tips-list div { margin-bottom: 5px; }\n    #anc-necklace-guide .tips-list div:last-child { margin-bottom: 0; }\n    #anc-necklace-guide .tips-list strong { color: var(--red); }\n\n    #anc-necklace-guide .tbl-cap {\n      padding: 6px 8px;\n      font-size: 10.5px;\n      color: var(--muted);\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n      text-align: center;\n    }\n    #anc-necklace-guide .tbl-wrap { max-height: 195px; overflow-y: auto; }\n    #anc-necklace-guide table {\n      width: 100%;\n      border-collapse: collapse;\n      font-size: 11px;\n      font-variant-numeric: tabular-nums;\n    }\n    #anc-necklace-guide th {\n      position: sticky;\n      top: 0;\n      background: var(--bk);\n      color: #fff;\n      padding: 6px 4px;\n      font-weight: 600;\n    }\n    #anc-necklace-guide td {\n      padding: 5px 4px;\n      text-align: center;\n      border-bottom: 1px solid #EFE7EA;\n    }\n    #anc-necklace-guide tr:nth-child(even) td { background: #fff; }\n\n    @media (max-width: 350px) {\n      #anc-necklace-guide .ng-body { padding: 10px 8px; }\n      #anc-necklace-guide .est-top { grid-template-columns: 106px 1fr; gap: 8px; }\n      #anc-necklace-guide .collar-stage { grid-template-columns: 100px 1fr; gap: 8px; }\n      #anc-necklace-guide .ng-tab-t { font-size: 11px; }\n      #anc-necklace-guide .len-btn { font-size: 10.5px; }\n    }\n  </style>\n\n  \n  <div class=\"ng-hd\">\n    <h2>Hướng dẫn chọn Size &amp; Phối Dây Chuyền</h2>\n  </div>\n\n  \n  <div class=\"ng-tabs\" role=\"tablist\">\n    <button type=\"button\" class=\"ng-tab active\" data-tab=\"fit\" role=\"tab\">\n      <span class=\"ng-tab-t\">1. Theo vóc dáng</span>\n      <span class=\"ng-tab-s\">Xem điểm rơi</span>\n    </button>\n    <button type=\"button\" class=\"ng-tab\" data-tab=\"collar\" role=\"tab\">\n      <span class=\"ng-tab-t\">2. Phối cổ áo</span>\n      <span class=\"ng-tab-s\">Không cấn áo</span>\n    </button>\n    <button type=\"button\" class=\"ng-tab\" data-tab=\"measure\" role=\"tab\">\n      <span class=\"ng-tab-t\">3. Tự đo dây</span>\n      <span class=\"ng-tab-s\">Dây cũ / Chỉ</span>\n    </button>\n  </div>\n\n  <div class=\"ng-body\">\n    \n    <div class=\"ng-panel active\" data-panel=\"fit\">\n      <div class=\"est-top\">\n        \n        <div class=\"bust-card\">\n          <div class=\"bust-cap\" data-el=\"vis-cap\">42 cm • Nữ</div>\n          <svg class=\"bust-svg\" viewBox=\"0 0 130 156\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            \n            <path data-sil=\"female\" d=\"M51 8 C52 24 51 35 47 43 C36 50 18 54 11 66 L7 152 L123 152 L119 66 C112 54 94 50 83 43 C79 35 78 24 79 8\" fill=\"#FFFDFD\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n            \n            <path data-sil=\"male\" style=\"display:none;\" d=\"M46 8 C47 24 46 35 42 42 C28 47 11 52 5 64 L3 152 L127 152 L125 64 C119 52 102 47 88 42 C84 35 83 24 84 8\" fill=\"#FFFDFD\" stroke=\"#000\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n\n            \n            <path d=\"M35 61 Q52 65 61 62 M95 61 Q78 65 69 62\" stroke=\"#BDB2B6\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n            <line x1=\"14\" y1=\"63\" x2=\"116\" y2=\"63\" stroke=\"#E0D2D7\" stroke-width=\"0.9\" stroke-dasharray=\"2 2\"/>\n            <text x=\"65\" y=\"147\" font-size=\"8.5\" fill=\"#777\" text-anchor=\"middle\">Đường nét đứt: Xương quai xanh</text>\n\n            \n            <path data-el=\"chain-path\" d=\"M49 43 Q65 82 81 43\" stroke=\"#7A0019\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/>\n            \n            <g data-el=\"pendant-gem\" style=\"display:none;\" transform=\"translate(65, 68)\">\n              <line x1=\"0\" y1=\"-2\" x2=\"0\" y2=\"3\" stroke=\"#7A0019\" stroke-width=\"1.4\"/>\n              <polygon points=\"0,3 5,9 0,15 -5,9\" fill=\"#7A0019\" stroke=\"#fff\" stroke-width=\"1\"/>\n              <circle cx=\"0\" cy=\"9\" r=\"1.5\" fill=\"#F6E5B8\"/>\n            </g>\n          </svg>\n          <div class=\"bust-badge\" data-el=\"vis-badge\">✓ Chuẩn dáng</div>\n        </div>\n\n        \n        <div class=\"est-right\">\n          <div>\n            <div class=\"lbl\"><span>Giới tính</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt active\" data-gender=\"female\">Nữ</button>\n              <button type=\"button\" class=\"btn-opt\" data-gender=\"male\">Nam</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Kiểu đeo</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt btn-wear active\" data-wear=\"plain\">Đeo trơn (U)</button>\n              <button type=\"button\" class=\"btn-opt btn-wear\" data-wear=\"pendant\">Kèm mặt (V)</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Size đồ thường mặc</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XS\">XS</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"S\">S</button>\n              <button type=\"button\" class=\"btn-cloth active\" data-cl=\"M\">M</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"L\">L</button>\n              <button type=\"button\" class=\"btn-cloth\" data-cl=\"XL\">XL</button>\n            </div>\n          </div>\n\n          <div>\n            <div class=\"lbl\"><span>Dáng cổ</span></div>\n            <div class=\"seg\">\n              <button type=\"button\" class=\"btn-opt\" data-neck=\"-1.2\">Thon</button>\n              <button type=\"button\" class=\"btn-opt active\" data-neck=\"0\">Cân đối</button>\n              <button type=\"button\" class=\"btn-opt\" data-neck=\"1.6\">Đầy / Ngắn</button>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"len-box\">\n        <div class=\"len-hd\">\n          <span>Chọn chiều dài xem thử:</span>\n          <span>★ Đẹp nhất cho dáng bạn</span>\n        </div>\n        <div class=\"len-grid\">\n          <button type=\"button\" class=\"len-btn\" data-len=\"40\">40</button>\n          <button type=\"button\" class=\"len-btn active rec\" data-len=\"42\">42</button>\n          <button type=\"button\" class=\"len-btn\" data-len=\"45\">45</button>\n          <button type=\"button\" class=\"len-btn\" data-len=\"50\">50</button>\n          <button type=\"button\" class=\"len-btn\" data-len=\"55\">55</button>\n          <button type=\"button\" class=\"len-btn\" data-len=\"60\">60</button>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\" data-el=\"f-resbox\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\" data-el=\"f-tag\">Vị trí rơi thực tế (42 cm)</div>\n            <div class=\"res-size\" data-el=\"f-pos\">Ngang xương quai xanh</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Khuyên dùng</span><strong data-el=\"f-rec\">42 cm ★</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"f-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ng-panel\" data-panel=\"collar\">\n      <div class=\"collar-grid\">\n        <button type=\"button\" class=\"col-btn active\" data-col=\"crew\">Cổ tròn / Áo thun</button>\n        <button type=\"button\" class=\"col-btn\" data-col=\"vneck\">Cổ V / Sơ mi</button>\n        <button type=\"button\" class=\"col-btn\" data-col=\"off\">Trễ vai / Cổ vuông</button>\n        <button type=\"button\" class=\"col-btn\" data-col=\"high\">Áo dài / Cổ lọ</button>\n      </div>\n\n      <div class=\"collar-stage\">\n        \n        <svg class=\"collar-svg\" viewBox=\"0 0 120 132\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n          \n          <path d=\"M46 6 C47 20 46 31 42 38 C30 44 14 49 8 60 L5 128 L115 128 L112 60 C106 49 90 44 78 38 C74 31 73 20 74 6\" fill=\"#FFFDFD\" stroke=\"#000\" stroke-width=\"1.4\"/>\n\n          \n          <g data-csvg=\"crew\">\n            <path d=\"M36 41 Q60 66 84 41 L112 60 L115 128 L5 128 L8 60 Z\" fill=\"#F2ECEE\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <path d=\"M36 41 Q60 66 84 41\" stroke=\"#000\" stroke-width=\"2\" fill=\"none\"/>\n            \n            <path d=\"M44 37 Q60 54 76 37\" stroke=\"#7A0019\" stroke-width=\"2.3\" fill=\"none\"/>\n            \n            <path d=\"M42 38 Q60 98 78 38\" stroke=\"#7A0019\" stroke-width=\"1.6\" stroke-dasharray=\"3 2\" fill=\"none\"/>\n            <circle cx=\"60\" cy=\"69\" r=\"3.5\" fill=\"#7A0019\"/>\n          </g>\n\n          \n          <g data-csvg=\"vneck\" style=\"display:none;\">\n            <path d=\"M40 39 L60 92 L80 39 L112 60 L115 128 L5 128 L8 60 Z\" fill=\"#F2ECEE\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <path d=\"M40 39 L60 92 L80 39\" stroke=\"#000\" stroke-width=\"2\" fill=\"none\"/>\n            \n            <path d=\"M45 38 L60 64 L75 38\" stroke=\"#7A0019\" stroke-width=\"2.3\" stroke-linejoin=\"round\" fill=\"none\"/>\n            <polygon points=\"60,64 64,70 60,76 56,70\" fill=\"#7A0019\"/>\n          </g>\n\n          \n          <g data-csvg=\"off\" style=\"display:none;\">\n            <path d=\"M8 76 Q60 80 112 76 L115 128 L5 128 Z\" fill=\"#F2ECEE\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <path d=\"M8 76 Q60 80 112 76\" stroke=\"#000\" stroke-width=\"2\" fill=\"none\"/>\n            \n            <path d=\"M44 38 Q60 64 76 38\" stroke=\"#7A0019\" stroke-width=\"2.4\" fill=\"none\"/>\n            <circle cx=\"60\" cy=\"52\" r=\"4\" fill=\"#7A0019\"/>\n          </g>\n\n          \n          <g data-csvg=\"high\" style=\"display:none;\">\n            <path d=\"M45 24 L75 24 L78 38 L112 60 L115 128 L5 128 L8 60 L42 38 Z\" fill=\"#F2ECEE\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <path d=\"M45 24 Q60 27 75 24 M42 38 Q60 42 78 38\" stroke=\"#000\" stroke-width=\"1.5\" fill=\"none\"/>\n            \n            <path d=\"M43 37 Q60 116 77 37\" stroke=\"#7A0019\" stroke-width=\"2.3\" fill=\"none\"/>\n            <polygon points=\"60,77 65,84 60,91 55,84\" fill=\"#7A0019\"/>\n          </g>\n        </svg>\n\n        <div class=\"col-rules\">\n          <div class=\"col-rule\">\n            <span class=\"tag-ok\">✓ Nên chọn</span>\n            <span data-el=\"c-ok\"></span>\n          </div>\n          <div class=\"col-rule\">\n            <span class=\"tag-no\">✕ Cần tránh</span>\n            <span data-el=\"c-no\"></span>\n          </div>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\" data-el=\"c-tag\">Độ dài đẹp nhất cho Cổ tròn</div>\n            <div class=\"res-size\" data-el=\"c-len\">40 – 42 cm (hoặc 50 cm)</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Kiểu dây</span><strong data-el=\"c-style\">Dây mảnh</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"c-tip\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ng-panel\" data-panel=\"measure\">\n      <div class=\"mode-sw\">\n        <button type=\"button\" class=\"mode-btn active\" data-mmode=\"old\">\n          Đo dây chuyền có sẵn\n          <small>Chính xác &amp; Nhanh nhất</small>\n        </button>\n        <button type=\"button\" class=\"mode-btn\" data-mmode=\"string\">\n          Đo bằng sợi chỉ\n          <small>Ướm trực tiếp lên cổ</small>\n        </button>\n      </div>\n\n      <div class=\"stage\">\n        \n        <svg data-el=\"msvg-old\" viewBox=\"0 0 380 86\" style=\"width:100%;height:auto;display:block;margin:0 auto;\" xmlns=\"http://www.w3.org/2000/svg\">\n          \n          <circle cx=\"24\" cy=\"28\" r=\"5\" fill=\"#fff\" stroke=\"#7A0019\" stroke-width=\"2\"/>\n          <line x1=\"29\" y1=\"28\" x2=\"348\" y2=\"28\" stroke=\"#7A0019\" stroke-width=\"2.6\" stroke-dasharray=\"5 2\"/>\n          <path d=\"M348 24 C355 24 358 28 355 32 C352 34 348 32 348 28\" stroke=\"#7A0019\" stroke-width=\"2\" fill=\"none\"/>\n          \n          <line x1=\"22\" y1=\"12\" x2=\"356\" y2=\"12\" stroke=\"#000\" stroke-width=\"1.3\"/>\n          <polygon points=\"20,12 27,9 27,15\" fill=\"#000\"/>\n          <polygon points=\"358,12 351,9 351,15\" fill=\"#000\"/>\n          <rect x=\"115\" y=\"3\" width=\"150\" height=\"17\" rx=\"8.5\" fill=\"#000\"/>\n          <text x=\"190\" y=\"14.5\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">✓ THÁO KHÓA TRẢI THẲNG (cm)</text>\n          \n          <line x1=\"20\" y1=\"34\" x2=\"20\" y2=\"52\" stroke=\"#7A0019\" stroke-width=\"1.2\" stroke-dasharray=\"2 2\"/>\n          <line x1=\"357\" y1=\"34\" x2=\"357\" y2=\"52\" stroke=\"#7A0019\" stroke-width=\"1.2\" stroke-dasharray=\"2 2\"/>\n          \n          <rect x=\"14\" y=\"48\" width=\"352\" height=\"28\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n          <g stroke=\"#000\" stroke-width=\"1\">\n            <line x1=\"20\" y1=\"48\" x2=\"20\" y2=\"60\"/><line x1=\"88\" y1=\"48\" x2=\"88\" y2=\"60\"/>\n            <line x1=\"156\" y1=\"48\" x2=\"156\" y2=\"60\"/><line x1=\"224\" y1=\"48\" x2=\"224\" y2=\"60\"/>\n            <line x1=\"292\" y1=\"48\" x2=\"292\" y2=\"60\"/><line x1=\"357\" y1=\"48\" x2=\"357\" y2=\"60\"/>\n          </g>\n          <g font-size=\"9\" font-weight=\"700\" fill=\"#000\" text-anchor=\"middle\">\n            <text x=\"20\" y=\"71\">0</text><text x=\"88\" y=\"71\">10</text><text x=\"156\" y=\"71\">20</text>\n            <text x=\"224\" y=\"71\">30</text><text x=\"292\" y=\"71\">40</text><text x=\"352\" y=\"71\">45cm</text>\n          </g>\n        </svg>\n\n        \n        <svg data-el=\"msvg-string\" style=\"display:none;width:100%;height:auto;margin:0 auto;\" viewBox=\"0 0 380 86\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n          \n          <g transform=\"translate(18, 2)\">\n            <path d=\"M36 6 C37 18 36 27 32 33 C20 39 8 44 4 54 L2 80 L94 80 L92 54 C88 44 76 39 64 33 C60 27 59 18 60 6\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <path d=\"M34 32 Q48 64 62 32\" stroke=\"#7A0019\" stroke-width=\"2.4\" fill=\"none\"/>\n            <circle cx=\"48\" cy=\"48\" r=\"3.5\" fill=\"#7A0019\"/>\n            <text x=\"48\" y=\"74\" font-size=\"8.5\" font-weight=\"700\" fill=\"#7A0019\" text-anchor=\"middle\">1. Ướm điểm rơi</text>\n          </g>\n          \n          <path d=\"M128 42 L152 42\" stroke=\"#000\" stroke-width=\"1.5\"/>\n          <polygon points=\"156,42 149,38 149,46\" fill=\"#000\"/>\n          \n          <g transform=\"translate(170, 10)\">\n            <rect x=\"0\" y=\"10\" width=\"194\" height=\"12\" rx=\"2\" fill=\"#FAF2F4\" stroke=\"#7A0019\" stroke-width=\"1.3\"/>\n            <rect x=\"0\" y=\"28\" width=\"194\" height=\"28\" rx=\"3\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.3\"/>\n            <g stroke=\"#000\" stroke-width=\"1\">\n              <line x1=\"10\" y1=\"28\" x2=\"10\" y2=\"40\"/><line x1=\"56\" y1=\"28\" x2=\"56\" y2=\"40\"/>\n              <line x1=\"102\" y1=\"28\" x2=\"102\" y2=\"40\"/><line x1=\"148\" y1=\"28\" x2=\"148\" y2=\"40\"/>\n              <line x1=\"184\" y1=\"28\" x2=\"184\" y2=\"40\"/>\n            </g>\n            <g font-size=\"8.5\" font-weight=\"700\" fill=\"#000\" text-anchor=\"middle\">\n              <text x=\"10\" y=\"51\">0</text><text x=\"56\" y=\"51\">15</text><text x=\"102\" y=\"51\">30</text>\n              <text x=\"148\" y=\"51\">45</text><text x=\"182\" y=\"51\">60cm</text>\n            </g>\n            <text x=\"97\" y=\"70\" font-size=\"8.5\" font-weight=\"700\" fill=\"#000\" text-anchor=\"middle\">2. Trải thẳng đo chiều dài (cm)</text>\n          </g>\n        </svg>\n\n        <p class=\"m-guide-txt\" data-el=\"m-txt\">\n          <strong>Lưu ý:</strong> Tháo chốt khóa trải thẳng dây từ đầu đến cuối để đo (không đo lúc gập đôi).\n        </p>\n\n        <div class=\"ctrl-hd\">\n          <span class=\"ctrl-lbl\">Chiều dài bạn đo được:</span>\n          <div class=\"stepper\">\n            <button type=\"button\" class=\"st-btn\" data-act=\"m-dec\">−</button>\n            <span class=\"st-val\" data-el=\"m-val\">44 cm</span>\n            <button type=\"button\" class=\"st-btn\" data-act=\"m-inc\">+</button>\n          </div>\n        </div>\n        <input type=\"range\" data-el=\"m-range\" min=\"38\" max=\"62\" step=\"1\" value=\"44\">\n        <div class=\"r-marks\">\n          <span>38 cm</span><span>42 (Nữ TB)</span><span>50–55 (Nam TB)</span><span>62 cm</span>\n        </div>\n      </div>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-top\">\n          <div>\n            <div class=\"res-tag\">Size dây tiêu chuẩn gần nhất</div>\n            <div class=\"res-size\" data-el=\"m-size\">Size 45 cm</div>\n          </div>\n          <div class=\"res-metrics\">\n            <div class=\"metric\"><span>Số đo gốc</span><strong data-el=\"m-raw\">44 cm</strong></div>\n          </div>\n        </div>\n        <div class=\"res-note\" data-el=\"m-note\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ft-bar\">\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"tips\">✦ Chọn kiểu dây bền</button>\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"table\">▦ Bảng Size (40–60cm)</button>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"tips\">\n      <div class=\"tips-list\">\n        <div><strong>• Đeo hằng ngày (24/7):</strong> Ưu tiên <strong>dây chữ công, dây xoắn, dây xích</strong> vì chịu kéo tốt, ít rối và không bị gãy khi nằm ngủ.</div>\n        <div><strong>• Dây mì / Dây bản dẹt:</strong> Bắt sáng rất sang nhưng <strong>cần tháo ra khi đi ngủ</strong> để tránh đè gập gãy nếp vĩnh viễn.</div>\n        <div><strong>• Phân vân giữa 2 size?</strong> Hãy chọn cỡ dài hơn 1 bậc hoặc hỏi nhân viên gắn thêm <strong>khoen nối tăng đơ (+2–3 cm)</strong> để đeo linh hoạt theo nhiều kiểu áo.</div>\n      </div>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"table\">\n      <div class=\"tbl-cap\">Mốc độ dài tiêu chuẩn theo vóc dáng người Việt Nam</div>\n      <div class=\"tbl-wrap\">\n        <table>\n          <thead>\n            <tr><th>Độ dài</th><th>Trên dáng Nữ</th><th>Trên dáng Nam</th></tr>\n          </thead>\n          <tbody>\n            <tr><td><strong>40 cm</strong></td><td>Sát chân cổ (Choker nhẹ)</td><td>Quá chật (không khuyên dùng)</td></tr>\n            <tr><td><strong>42 cm</strong></td><td><strong>Ngang xương quai xanh ★</strong></td><td>Quá sát cổ</td></tr>\n            <tr><td><strong>45 cm</strong></td><td><strong>Dưới quai xanh 2–3cm ★</strong></td><td>Ôm sát chân cổ</td></tr>\n            <tr><td><strong>50 cm</strong></td><td>Ngang phần ngực trên</td><td><strong>Ngang xương quai xanh ★</strong></td></tr>\n            <tr><td><strong>55 cm</strong></td><td>Giữa ngực trên (dáng dài)</td><td><strong>Dưới quai xanh 3–4cm ★</strong></td></tr>\n            <tr><td><strong>60 cm</strong></td><td>Phối áo dài / áo cổ lọ</td><td>Ngang ngực trên (dây bản to)</td></tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>";
  INIT_MAP["necklace"] = function () {
(function() {
  const root = document.getElementById('anc-necklace-guide');
  if (!root) return;

  const STD_LENS = [40, 42, 45, 50, 55, 60];

  // Chu vi cổ trung bình người Việt theo Size đồ (cm)
  const NECK_BASE = {
    female: { XS: 29.5, S: 30.5, M: 31.8, L: 33.2, XL: 34.8 },
    male:   { XS: 34.5, S: 36.0, M: 37.5, L: 39.2, XL: 41.0 }
  };

  // Chuyển Tab chính
  const tabs = root.querySelectorAll('.ng-tab');
  const panels = root.querySelectorAll('.ng-panel');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('active', x === t));
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === t.dataset.tab));
  }));

  // Footer Drawers
  const ftBtns = root.querySelectorAll('.ft-btn');
  const ftDrawers = root.querySelectorAll('.ft-drawer');
  ftBtns.forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.drawer;
    const isOn = btn.classList.contains('active');
    ftBtns.forEach(b => b.classList.remove('active'));
    ftDrawers.forEach(d => d.classList.remove('open'));
    if (!isOn) {
      btn.classList.add('active');
      root.querySelector(`[data-dbox="${key}"]`).classList.add('open');
    }
  }));

  // ==================== TAB 1: CHỌN THEO VÓC DÁNG ====================
  let st = { gender: 'female', wear: 'plain', cloth: 'M', neckOff: 0, len: 42 };

  function getRecommendedLen() {
    const neck = NECK_BASE[st.gender][st.cloth] + st.neckOff;
    const targetSlack = (st.gender === 'female' ? 10.5 : 14.5)
      + (st.wear === 'pendant' ? 3.0 : 0)
      + (st.neckOff > 0 ? 1.5 : 0);
    const ideal = neck + targetSlack;
    return STD_LENS.reduce((a, b) => Math.abs(b - ideal) < Math.abs(a - ideal) ? b : a);
  }

  function updateFit(autoJump) {
    const rec = getRecommendedLen();
    if (autoJump) st.len = rec;

    const neck = NECK_BASE[st.gender][st.cloth] + st.neckOff;
    const slack = st.len - neck;
    const isPendant = st.wear === 'pendant';

    // Cập nhật nút độ dài & dấu sao khuyên dùng
    root.querySelectorAll('.len-btn').forEach(b => {
      const l = parseInt(b.dataset.len, 10);
      b.classList.toggle('rec', l === rec);
      b.classList.toggle('active', l === st.len);
    });

    // Đổi silhouette Nam / Nữ
    root.querySelector('[data-sil="female"]').style.display = st.gender === 'female' ? '' : 'none';
    root.querySelector('[data-sil="male"]').style.display   = st.gender === 'male' ? '' : 'none';
    root.querySelector('[data-el="vis-cap"]').textContent = `${st.len} cm • ${st.gender === 'female' ? 'Nữ' : 'Nam'}`;

    // Tính toạ độ rơi dây trên SVG (đường xương quai xanh tại y=63)
    // slack 4cm -> y=49 (rất sát), slack 10.5cm -> y=65 (ngang quai xanh), slack 28cm -> y=126 (ngực)
    const clampedSlack = Math.max(3, Math.min(29, slack));
    const dropY = 46 + (clampedSlack - 3) * 3.0 + (isPendant ? 3.5 : 0);
    const sx1 = st.gender === 'female' ? 49 : 44;
    const sx2 = st.gender === 'female' ? 81 : 86;
    const sy  = 43;

    const chainPath = root.querySelector('[data-el="chain-path"]');
    const gem = root.querySelector('[data-el="pendant-gem"]');

    if (isPendant) {
      const midY = sy + (dropY - sy) * 0.62;
      chainPath.setAttribute('d', `M${sx1} ${sy} Q${sx1 + 6} ${midY.toFixed(1)} 65 ${dropY.toFixed(1)} Q${sx2 - 6} ${midY.toFixed(1)} ${sx2} ${sy}`);
      gem.style.display = '';
      gem.setAttribute('transform', `translate(65, ${dropY.toFixed(1)})`);
    } else {
      const ctrlY = sy + (dropY - sy) * 1.92;
      chainPath.setAttribute('d', `M${sx1} ${sy} Q65 ${ctrlY.toFixed(1)} ${sx2} ${sy}`);
      gem.style.display = 'none';
    }

    // Phân loại vị trí rơi thực tế & cảnh báo
    let posTitle = '', badgeTxt = '✓ Chuẩn dáng', isWarn = false, noteHtml = '';
    if (slack < 5.2) {
      posTitle = 'Quá chật / Bó sát cổ';
      badgeTxt = '⚠ Quá chật';
      isWarn = true;
      noteHtml = `Với cổ khoảng <strong>~${Math.round(neck)} cm</strong>, dây ${st.len} cm sẽ rất khó đeo. Bạn nên chọn tối thiểu từ <strong>${rec} cm</strong> trở lên.`;
    } else if (slack < 8.8) {
      posTitle = 'Sát chân cổ (Choker)';
      badgeTxt = st.len === rec ? '✓ Gọn cổ' : 'Ôm sát cổ';
      isWarn = st.neckOff > 0;
      noteHtml = st.neckOff > 0
        ? `Dáng cổ đầy/ngắn đeo dây sát dễ bị bí cổ. Nên tăng lên <strong>${rec} cm</strong> để tạo độ thoáng thanh mảnh hơn.`
        : `Ôm gọn ngay chân cổ (trên xương quai xanh). Hợp đeo trơn dây mảnh hoặc phối tầng (layer) với dây dài hơn.`;
    } else if (slack < 12.2) {
      posTitle = 'Ngang xương quai xanh';
      badgeTxt = '✓ Tôn dáng';
      noteHtml = isPendant
        ? `Mặt dây sẽ nằm ngay hõm cổ — rất tôn nét thanh mảnh. Nếu muốn mặt thả rủ sâu hơn, cân nhắc lên <strong>${Math.min(60, st.len + 3 <= 45 ? 45 : 50)} cm</strong>.`
        : `Vị trí vàng tôn xương quai xanh cho <strong>${st.gender === 'female' ? 'nữ' : 'nam'}</strong>. Dễ phối nhất với sơ mi mở cúc, áo cổ V và cổ tròn.`;
    } else if (slack < 16.5) {
      posTitle = 'Dưới xương quai xanh 2–3 cm';
      badgeTxt = '✓ Phổ biến nhất';
      noteHtml = isPendant
        ? `Độ dài lý tưởng nhất khi đeo <strong>kèm mặt dây</strong>: mặt nằm êm trên da ngực, không bị cọ vào xương cổ và tạo góc chữ V thon mặt.`
        : `Độ dài thoải mái, không bị bó cổ, phù hợp đeo hằng ngày cả khi mặc áo cổ tròn hoặc sơ mi.`;
    } else if (slack < 22.0) {
      posTitle = 'Ngang phần ngực trên';
      badgeTxt = '✓ Thanh lịch';
      noteHtml = st.gender === 'male'
        ? `Độ dài rất đẹp cho nam giới, dễ giấu gọn trong áo thun hoặc thả nổi mặt dây cá tính bên ngoài.`
        : `Tạo dáng dài thanh lịch, giúp kéo dài phần cổ. Rất hợp mặc áo cổ cao, áo thun trơn hoặc đeo mặt bản vừa/lớn.`;
    } else {
      posTitle = 'Dáng dài (Giữa ngực)';
      badgeTxt = 'Dáng dài';
      noteHtml = `Phù hợp phối <strong>áo dài, áo cổ lọ</strong>, dây bản dày hoặc đeo mặt phong thủy lớn (có thể tròng qua đầu không cần tháo khóa).`;
    }

    const badge = root.querySelector('[data-el="vis-badge"]');
    badge.textContent = badgeTxt;
    badge.classList.toggle('warn', isWarn);

    const resBox = root.querySelector('[data-el="f-resbox"]');
    resBox.classList.toggle('is-warn', isWarn);
    root.querySelector('[data-el="f-tag"]').textContent = `Điểm rơi thực tế (${st.len} cm • Cổ ~${Math.round(neck)} cm)`;
    root.querySelector('[data-el="f-pos"]').textContent = posTitle;
    root.querySelector('[data-el="f-rec"]').textContent = `${rec} cm ★`;
    root.querySelector('[data-el="f-note"]').innerHTML = noteHtml;
  }

  root.querySelectorAll('[data-gender]').forEach(b => b.addEventListener('click', () => {
    st.gender = b.dataset.gender;
    root.querySelectorAll('[data-gender]').forEach(x => x.classList.toggle('active', x === b));
    updateFit(true);
  }));
  root.querySelectorAll('[data-wear]').forEach(b => b.addEventListener('click', () => {
    st.wear = b.dataset.wear;
    root.querySelectorAll('[data-wear]').forEach(x => x.classList.toggle('active', x === b));
    updateFit(true);
  }));
  root.querySelectorAll('.btn-cloth').forEach(b => b.addEventListener('click', () => {
    st.cloth = b.dataset.cl;
    root.querySelectorAll('.btn-cloth').forEach(x => x.classList.toggle('active', x === b));
    updateFit(true);
  }));
  root.querySelectorAll('[data-neck]').forEach(b => b.addEventListener('click', () => {
    st.neckOff = parseFloat(b.dataset.neck);
    root.querySelectorAll('[data-neck]').forEach(x => x.classList.toggle('active', x === b));
    updateFit(true);
  }));
  root.querySelectorAll('.len-btn').forEach(b => b.addEventListener('click', () => {
    st.len = parseInt(b.dataset.len, 10);
    updateFit(false);
  }));
  updateFit(true);

  // ==================== TAB 2: PHỐI THEO CỔ ÁO ====================
  const COLLAR_DATA = {
    crew: {
      tag: 'Độ dài đẹp cho Cổ tròn / Áo thun',
      len: '40–42 cm hoặc 50 cm',
      style: 'Mảnh / Có mặt',
      ok: 'Chọn dây ngắn (40–42 cm) nằm gọn hẳn trên da cổ, hoặc dây dài (50 cm) thả hẳn qua viền áo.',
      no: 'Tránh độ dài lỡ cỡ (44–45 cm) dễ bị vướng, cấn hoặc chui nửa kín nửa hở dưới viền cổ áo.',
      tip: 'Với áo thun trơn một màu, đeo dây dài <strong>50 cm kèm mặt dây</strong> sẽ giúp tạo điểm nhấn chữ V gọn người hơn.'
    },
    vneck: {
      tag: 'Độ dài đẹp cho Cổ V / Sơ mi mở cúc',
      len: '42 – 45 cm',
      style: 'Dáng chữ V',
      ok: 'Dây 42–45 cm kèm mặt nhỏ/giọt nước tạo dáng chữ V đồng điệu, nằm lọt trong khoảng hở của cổ áo.',
      no: 'Tránh dây quá dài (55–60 cm) cắt ngang chữ V của áo hoặc dây bản quá dày gây nặng vùng cổ.',
      tip: '<strong>Nguyên tắc vàng:</strong> Điểm rơi của mặt dây nên nằm cách đáy chữ V cổ áo tối thiểu 2–3 cm.'
    },
    off: {
      tag: 'Độ dài đẹp cho Trễ vai / Cổ vuông',
      len: '40 – 42 cm',
      style: 'Đeo trơn / Đá nhỏ',
      ok: 'Dây ngắn ôm nhẹ xương quai xanh (40–42 cm) giúp khoe trọn phần cổ thanh mảnh và bờ vai thoáng.',
      no: 'Tránh dây quá dài rủ xuống sát mép áo ngang ngực làm mất sự thanh thoát của kiểu áo trễ vai.',
      tip: 'Bạn có thể phối <strong>2 sợi (40 cm + 45 cm)</strong> kiểu layer để tăng vẻ sang trọng khi đi tiệc.'
    },
    high: {
      tag: 'Độ dài đẹp cho Áo dài / Cổ lọ',
      len: '50 – 60 cm',
      style: 'Dáng dài / Mặt lớn',
      ok: 'Dây dài 50–60 cm (hoặc chuỗi ngọc trai) thả nổi bật trên nền vải trơn, giúp dáng người trông cao hơn.',
      no: 'Tránh dây ngắn (40–42 cm) vì sẽ bị cổ áo đứng che khuất hoặc dễ móc xước vào vải áo dài lụa.',
      tip: 'Nếu mặc <strong>áo dài cổ thuyền/cổ tròn rộng</strong>, bạn vẫn có thể đeo dây 42–45 cm rất duyên dáng.'
    }
  };

  function updateCollar(key) {
    const d = COLLAR_DATA[key];
    root.querySelectorAll('[data-csvg]').forEach(g => {
      g.style.display = g.getAttribute('data-csvg') === key ? '' : 'none';
    });
    root.querySelector('[data-el="c-ok"]').textContent = d.ok;
    root.querySelector('[data-el="c-no"]').textContent = d.no;
    root.querySelector('[data-el="c-tag"]').textContent = d.tag;
    root.querySelector('[data-el="c-len"]').textContent = d.len;
    root.querySelector('[data-el="c-style"]').textContent = d.style;
    root.querySelector('[data-el="c-tip"]').innerHTML = d.tip;
  }

  root.querySelectorAll('.col-btn').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('.col-btn').forEach(x => x.classList.toggle('active', x === b));
    updateCollar(b.dataset.col);
  }));
  updateCollar('crew');

  // ==================== TAB 3: TỰ ĐO DÂY CŨ / SỢI CHỈ ====================
  const mRange = root.querySelector('[data-el="m-range"]');
  function updateMeasure() {
    const raw = parseInt(mRange.value, 10);
    const std = STD_LENS.reduce((a, b) => Math.abs(b - raw) < Math.abs(a - raw) ? b : a);
    const diff = std - raw;

    root.querySelector('[data-el="m-val"]').textContent = raw + ' cm';
    root.querySelector('[data-el="m-raw"]').textContent = raw + ' cm';
    root.querySelector('[data-el="m-size"]').textContent = `Size ${std} cm`;

    let note = '';
    if (diff === 0) {
      note = `Khớp đúng mốc tiêu chuẩn <strong>${std} cm</strong> có sẵn tại cửa hàng.`;
    } else if (diff > 0) {
      note = `Số đo của bạn nằm gần mốc <strong>${std} cm</strong> (dài hơn ${diff} cm). Bạn có thể cài lùi vào khoen nối tăng đơ nếu muốn đeo gọn hơn.`;
    } else {
      const nextUp = STD_LENS.find(x => x > raw) || 60;
      note = `Gần nhất là mốc <strong>${std} cm</strong>. Nếu thích đeo rộng rãi hơn một chút (hoặc có thêm mặt dây), hãy chọn lên <strong>${nextUp} cm</strong>.`;
    }
    root.querySelector('[data-el="m-note"]').innerHTML = note;
  }

  root.querySelectorAll('[data-mmode]').forEach(b => b.addEventListener('click', () => {
    const isOld = b.dataset.mmode === 'old';
    root.querySelectorAll('[data-mmode]').forEach(x => x.classList.toggle('active', x === b));
    root.querySelector('[data-el="msvg-old"]').style.display = isOld ? 'block' : 'none';
    root.querySelector('[data-el="msvg-string"]').style.display = isOld ? 'none' : 'block';
    root.querySelector('[data-el="m-txt"]').innerHTML = isOld
      ? '<strong>Lưu ý:</strong> Tháo chốt khóa trải thẳng dây từ đầu đến cuối để đo (không đo lúc gập đôi).'
      : '<strong>Lưu ý:</strong> Quấn sợi chỉ quanh cổ thả đúng vị trí mong muốn (trừ hao +2 cm nếu đeo kèm mặt), sau đó đo chiều dài chỉ.';
  }));

  mRange.addEventListener('input', updateMeasure);
  root.querySelector('[data-act="m-dec"]').addEventListener('click', () => {
    mRange.value = Math.max(38, parseInt(mRange.value, 10) - 1);
    updateMeasure();
  });
  root.querySelector('[data-act="m-inc"]').addEventListener('click', () => {
    mRange.value = Math.min(62, parseInt(mRange.value, 10) + 1);
    updateMeasure();
  });
  updateMeasure();
})();
  };
  HTML_MAP["charm"] = "<div id=\"anc-charm-guide\" class=\"anc-cg\">\n  <style>\n    #anc-charm-guide {\n      --red: #7A0019;\n      --red-soft: #FAF2F4;\n      --bk: #000000;\n      --txt: #1A1A1A;\n      --muted: #5C5C5C;\n      --bd: #E5DADE;\n      font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n      width: 100%;\n      max-width: 440px;\n      margin: 0 auto;\n      background: #fff;\n      border: 1px solid var(--bd);\n      border-radius: 12px;\n      overflow: hidden;\n      color: var(--txt);\n      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.07);\n      box-sizing: border-box;\n      line-height: 1.4;\n      -webkit-tap-highlight-color: transparent;\n    }\n    #anc-charm-guide * { box-sizing: border-box; }\n    #anc-charm-guide button { touch-action: manipulation; font-family: inherit; }\n\n    /* Header */\n    #anc-charm-guide .cg-hd {\n      background: var(--red);\n      color: #fff;\n      padding: 11px 14px;\n      text-align: center;\n    }\n    #anc-charm-guide .cg-hd h2 {\n      margin: 0;\n      font-size: 14px;\n      font-weight: 700;\n      letter-spacing: 0.6px;\n      text-transform: uppercase;\n      color: #fff;\n    }\n\n    /* 2 Tabs */\n    #anc-charm-guide .cg-tabs {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      background: #FBF9FA;\n      border-bottom: 1px solid var(--bd);\n    }\n    #anc-charm-guide .cg-tab {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      gap: 2px;\n      padding: 8px 6px;\n      border: none;\n      border-bottom: 2.5px solid transparent;\n      background: transparent;\n      color: var(--muted);\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-charm-guide .cg-tab.active {\n      background: #fff;\n      color: var(--red);\n      border-bottom-color: var(--red);\n    }\n    #anc-charm-guide .cg-tab-t {\n      font-size: 12px;\n      font-weight: 700;\n      white-space: nowrap;\n    }\n    #anc-charm-guide .cg-tab-s {\n      font-size: 10px;\n      color: #666;\n      background: #EFE9EB;\n      padding: 1px 7px;\n      border-radius: 8px;\n      font-weight: 600;\n    }\n    #anc-charm-guide .cg-tab.active .cg-tab-s {\n      background: var(--red-soft);\n      color: var(--red);\n    }\n\n    /* Body */\n    #anc-charm-guide .cg-body { padding: 12px; }\n    #anc-charm-guide .cg-panel { display: none; }\n    #anc-charm-guide .cg-panel.active { display: block; animation: ancCgFade .18s ease; }\n    @keyframes ancCgFade { from { opacity: 0; } to { opacity: 1; } }\n\n    /* Hàng nhập Năm sinh (1960-2040) + Giới tính */\n    #anc-charm-guide .top-bar {\n      display: grid;\n      grid-template-columns: 1fr 104px;\n      gap: 7px;\n      align-items: center;\n      margin-bottom: 7px;\n    }\n    #anc-charm-guide .yr-wrap {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      padding: 3px 5px 3px 9px;\n    }\n    #anc-charm-guide .yr-lbl {\n      font-size: 11px;\n      font-weight: 700;\n      color: var(--bk);\n      white-space: nowrap;\n    }\n    #anc-charm-guide .yr-ctrl {\n      display: inline-flex;\n      align-items: center;\n      border: 1px solid var(--bk);\n      border-radius: 6px;\n      overflow: hidden;\n      background: #fff;\n    }\n    #anc-charm-guide .yr-btn {\n      width: 25px;\n      height: 25px;\n      border: none;\n      background: var(--bk);\n      color: #fff;\n      font-size: 14px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-charm-guide .yr-btn:active { background: var(--red); }\n    #anc-charm-guide .yr-inp {\n      width: 52px;\n      height: 25px;\n      border: none;\n      text-align: center;\n      font-size: 12.5px;\n      font-weight: 800;\n      color: var(--red);\n      outline: none;\n      font-variant-numeric: tabular-nums;\n      -moz-appearance: textfield;\n    }\n    #anc-charm-guide .yr-inp::-webkit-outer-spin-button,\n    #anc-charm-guide .yr-inp::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }\n\n    #anc-charm-guide .seg { display: flex; gap: 4px; }\n    #anc-charm-guide .btn-opt {\n      flex: 1;\n      height: 29px;\n      padding: 0 4px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 11px;\n      font-weight: 600;\n      cursor: pointer;\n      transition: 0.15s;\n      white-space: nowrap;\n    }\n    #anc-charm-guide .btn-opt.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-charm-guide .btn-red.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n\n    /* Dải thông tin Can Chi + Nạp Âm */\n    #anc-charm-guide .menh-strip {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      background: var(--red-soft);\n      border: 1px solid rgba(122, 0, 25, 0.22);\n      border-radius: 8px;\n      padding: 5px 9px;\n      margin-bottom: 8px;\n      gap: 6px;\n    }\n    #anc-charm-guide .menh-main { min-width: 0; }\n    #anc-charm-guide .menh-name {\n      display: block;\n      font-size: 12px;\n      font-weight: 800;\n      color: var(--red);\n      line-height: 1.25;\n    }\n    #anc-charm-guide .menh-nap {\n      display: block;\n      font-size: 10px;\n      color: #4A383C;\n      font-weight: 600;\n    }\n    #anc-charm-guide .menh-sub {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--bk);\n      background: #fff;\n      padding: 2px 7px;\n      border-radius: 12px;\n      border: 1px solid var(--bd);\n      white-space: nowrap;\n      flex-shrink: 0;\n    }\n\n    /* Khung mô phỏng SVG nhỏ gọn */\n    #anc-charm-guide .stage {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 7px 9px;\n      margin-bottom: 8px;\n    }\n    #anc-charm-guide .stage-top {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 2px;\n    }\n    #anc-charm-guide .stage-title {\n      font-size: 10.5px;\n      font-weight: 700;\n      color: var(--bk);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n    #anc-charm-guide .status-pill {\n      font-size: 9.5px;\n      font-weight: 700;\n      padding: 1px 7px;\n      border-radius: 10px;\n      background: var(--red-soft);\n      color: var(--red);\n      white-space: nowrap;\n      flex-shrink: 0;\n    }\n    #anc-charm-guide .status-pill.warn {\n      background: var(--bk);\n      color: #fff;\n    }\n\n    /* Lưới 6 màu gọn 3 cột x 2 hàng */\n    #anc-charm-guide .sec-lbl {\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n      font-size: 10.5px;\n      font-weight: 700;\n      color: var(--bk);\n      margin: 7px 0 4px;\n    }\n    #anc-charm-guide .sec-lbl span:last-child {\n      font-size: 9.5px;\n      font-weight: 600;\n      color: var(--red);\n    }\n    #anc-charm-guide .swatch-grid {\n      display: grid;\n      grid-template-columns: repeat(3, 1fr);\n      gap: 5px;\n      margin-bottom: 8px;\n    }\n    #anc-charm-guide .sw-card {\n      display: flex;\n      align-items: center;\n      gap: 5px;\n      padding: 5px 5px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #fff;\n      cursor: pointer;\n      text-align: left;\n      transition: 0.15s;\n      min-width: 0;\n    }\n    #anc-charm-guide .sw-card.active {\n      border-color: var(--red);\n      background: var(--red-soft);\n      box-shadow: inset 0 0 0 1px var(--red);\n    }\n    #anc-charm-guide .sw-dot {\n      width: 17px;\n      height: 17px;\n      border-radius: 50%;\n      flex-shrink: 0;\n      border: 1px solid rgba(0, 0, 0, 0.2);\n      box-shadow: inset -1.5px -1.5px 3px rgba(0, 0, 0, 0.22), inset 1.5px 1.5px 3px rgba(255, 255, 255, 0.45);\n    }\n    #anc-charm-guide .sw-info { min-width: 0; flex: 1; }\n    #anc-charm-guide .sw-name {\n      display: block;\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--bk);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      line-height: 1.25;\n    }\n    #anc-charm-guide .sw-tag {\n      display: block;\n      font-size: 8.8px;\n      font-weight: 600;\n      color: var(--red);\n      white-space: nowrap;\n      overflow: hidden;\n      text-overflow: ellipsis;\n    }\n\n    /* Hàng tùy chọn cỡ hạt / kiểu dây + nút đệm gọn 1 dòng */\n    #anc-charm-guide .opt-row {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      margin-bottom: 7px;\n    }\n    #anc-charm-guide .opt-row > span {\n      font-size: 10.5px;\n      font-weight: 700;\n      color: var(--bk);\n      min-width: 52px;\n    }\n    #anc-charm-guide .sz-btn {\n      flex: 1;\n      height: 26px;\n      border: 1px solid var(--bd);\n      border-radius: 6px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 10.5px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-charm-guide .sz-btn.rec { border-color: rgba(122, 0, 25, 0.45); color: var(--red); }\n    #anc-charm-guide .sz-btn.active { background: var(--red); color: #fff; border-color: var(--red); }\n\n    /* Thanh chọn nhanh 13 Chủ đề (cuộn ngang siêu gọn) */\n    #anc-charm-guide .theme-strip {\n      display: flex;\n      gap: 5px;\n      overflow-x: auto;\n      padding: 2px 0 6px;\n      margin-bottom: 6px;\n      scrollbar-width: thin;\n      scrollbar-color: #D7C5CA transparent;\n      -webkit-overflow-scrolling: touch;\n    }\n    #anc-charm-guide .theme-strip::-webkit-scrollbar { height: 4px; }\n    #anc-charm-guide .theme-strip::-webkit-scrollbar-thumb { background: #D7C5CA; border-radius: 4px; }\n    #anc-charm-guide .th-chip {\n      flex: 0 0 auto;\n      padding: 4px 9px;\n      border: 1px solid var(--bd);\n      border-radius: 14px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 10.5px;\n      font-weight: 600;\n      cursor: pointer;\n      white-space: nowrap;\n    }\n    #anc-charm-guide .th-chip.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n\n    /* Nút gạt bảo vệ 1 dòng gọn */\n    #anc-charm-guide .guard-toggle {\n      width: 100%;\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding: 6px 9px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #FCFAFB;\n      cursor: pointer;\n      margin-bottom: 8px;\n      text-align: left;\n    }\n    #anc-charm-guide .guard-toggle.active { border-color: var(--bk); background: #fff; }\n    #anc-charm-guide .guard-txt strong { display: block; font-size: 11px; color: var(--bk); }\n    #anc-charm-guide .guard-txt span { display: block; font-size: 9.5px; color: var(--muted); }\n    #anc-charm-guide .switch-ui {\n      width: 32px;\n      height: 18px;\n      border-radius: 12px;\n      background: #CFC5C9;\n      position: relative;\n      flex-shrink: 0;\n      transition: 0.2s;\n    }\n    #anc-charm-guide .switch-ui::after {\n      content: \"\";\n      position: absolute;\n      top: 2px;\n      left: 2px;\n      width: 14px;\n      height: 14px;\n      border-radius: 50%;\n      background: #fff;\n      transition: 0.2s;\n      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);\n    }\n    #anc-charm-guide .guard-toggle.active .switch-ui { background: var(--red); }\n    #anc-charm-guide .guard-toggle.active .switch-ui::after { transform: translateX(14px); }\n\n    /* Hộp Kết quả & Sao chép */\n    #anc-charm-guide .res-box {\n      background: var(--red-soft);\n      border: 1.5px solid var(--red);\n      border-radius: 9px;\n      padding: 9px 10px;\n    }\n    #anc-charm-guide .res-note {\n      font-size: 11px;\n      color: #242424;\n      line-height: 1.42;\n      margin-bottom: 8px;\n    }\n    #anc-charm-guide .copy-btn {\n      width: 100%;\n      padding: 8px 10px;\n      border: none;\n      border-radius: 7px;\n      background: var(--bk);\n      color: #fff;\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n      transition: 0.15s;\n    }\n    #anc-charm-guide .copy-btn:active,\n    #anc-charm-guide .copy-btn.copied { background: var(--red); }\n\n    /* ===== TAB 2: TRA CỨU 13 CHỦ ĐỀ THEO 5 MỤC ĐÍCH ĐEO ===== */\n    #anc-charm-guide .goal-grid {\n      display: grid;\n      grid-template-columns: repeat(5, 1fr);\n      gap: 4px;\n      margin-bottom: 9px;\n    }\n    #anc-charm-guide .goal-btn {\n      padding: 6px 2px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #fff;\n      color: var(--txt);\n      font-size: 10.5px;\n      font-weight: 700;\n      cursor: pointer;\n      text-align: center;\n      line-height: 1.25;\n    }\n    #anc-charm-guide .goal-btn.active {\n      background: var(--red);\n      color: #fff;\n      border-color: var(--red);\n    }\n    #anc-charm-guide .cat-pills {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 5px;\n      margin-bottom: 9px;\n    }\n    #anc-charm-guide .cat-pill {\n      flex: 1 1 auto;\n      padding: 6px 8px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #FCFAFB;\n      color: var(--bk);\n      font-size: 11px;\n      font-weight: 700;\n      cursor: pointer;\n      text-align: center;\n    }\n    #anc-charm-guide .cat-pill.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n\n    #anc-charm-guide .topic-card {\n      background: #FCFAFB;\n      border: 1px solid var(--bd);\n      border-radius: 9px;\n      padding: 10px;\n      margin-bottom: 10px;\n    }\n    #anc-charm-guide .topic-head {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      padding-bottom: 8px;\n      margin-bottom: 8px;\n      border-bottom: 1px dashed var(--bd);\n    }\n    #anc-charm-guide .topic-ico {\n      width: 48px;\n      height: 48px;\n      border-radius: 10px;\n      background: var(--red-soft);\n      border: 1px solid rgba(122, 0, 25, 0.25);\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      flex-shrink: 0;\n    }\n    #anc-charm-guide .topic-title {\n      font-size: 13.5px;\n      font-weight: 800;\n      color: var(--red);\n      line-height: 1.25;\n    }\n    #anc-charm-guide .topic-sub {\n      font-size: 10.5px;\n      color: var(--muted);\n      margin-top: 2px;\n    }\n    #anc-charm-guide .topic-line {\n      font-size: 11.5px;\n      line-height: 1.45;\n      margin-bottom: 6px;\n      color: var(--txt);\n    }\n    #anc-charm-guide .topic-line:last-child { margin-bottom: 0; }\n    #anc-charm-guide .topic-line strong { color: var(--bk); }\n\n    #anc-charm-guide .apply-btn {\n      width: 100%;\n      padding: 9px 10px;\n      border: none;\n      border-radius: 8px;\n      background: var(--red);\n      color: #fff;\n      font-size: 11.5px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-charm-guide .apply-btn:active { background: var(--bk); }\n\n    #anc-charm-guide .all13-box {\n      margin-top: 9px;\n      padding: 8px 9px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #fff;\n    }\n    #anc-charm-guide .all13-lbl {\n      font-size: 10px;\n      font-weight: 700;\n      color: var(--muted);\n      text-transform: uppercase;\n      margin-bottom: 5px;\n    }\n    #anc-charm-guide .all13-wrap {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 4px;\n    }\n    #anc-charm-guide .mini-tag {\n      padding: 3px 7px;\n      border: 1px solid var(--bd);\n      border-radius: 12px;\n      background: #FCFAFB;\n      color: var(--txt);\n      font-size: 10px;\n      font-weight: 600;\n      cursor: pointer;\n    }\n    #anc-charm-guide .mini-tag.active {\n      background: var(--red-soft);\n      border-color: var(--red);\n      color: var(--red);\n    }\n\n    /* Footer 2 nút mở gọn */\n    #anc-charm-guide .ft-bar {\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 6px;\n      margin-top: 9px;\n    }\n    #anc-charm-guide .ft-btn {\n      padding: 7px 6px;\n      border: 1px solid var(--bd);\n      border-radius: 7px;\n      background: #FBF9FA;\n      color: var(--bk);\n      font-size: 11px;\n      font-weight: 700;\n      cursor: pointer;\n    }\n    #anc-charm-guide .ft-btn.active {\n      background: var(--bk);\n      color: #fff;\n      border-color: var(--bk);\n    }\n    #anc-charm-guide .ft-drawer {\n      display: none;\n      margin-top: 8px;\n      border: 1px solid var(--bd);\n      border-radius: 8px;\n      background: #FCFAFB;\n      overflow: hidden;\n    }\n    #anc-charm-guide .ft-drawer.open { display: block; animation: ancCgFade .18s ease; }\n    #anc-charm-guide .tips-list {\n      padding: 9px 10px;\n      font-size: 11px;\n      line-height: 1.45;\n      color: var(--txt);\n    }\n    #anc-charm-guide .tips-list div { margin-bottom: 5px; }\n    #anc-charm-guide .tips-list div:last-child { margin-bottom: 0; }\n    #anc-charm-guide .tips-list strong { color: var(--red); }\n\n    #anc-charm-guide .tbl-wrap { max-height: 190px; overflow-y: auto; }\n    #anc-charm-guide table { width: 100%; border-collapse: collapse; font-size: 10.5px; }\n    #anc-charm-guide th {\n      position: sticky;\n      top: 0;\n      background: var(--bk);\n      color: #fff;\n      padding: 6px 4px;\n      font-weight: 600;\n    }\n    #anc-charm-guide td {\n      padding: 5px;\n      border-bottom: 1px solid #EFE7EA;\n      vertical-align: top;\n    }\n    #anc-charm-guide tr:nth-child(even) td { background: #fff; }\n\n    @media (max-width: 360px) {\n      #anc-charm-guide .cg-body { padding: 10px 8px; }\n      #anc-charm-guide .top-bar { grid-template-columns: 1fr 90px; gap: 5px; }\n      #anc-charm-guide .swatch-grid { grid-template-columns: repeat(2, 1fr); }\n      #anc-charm-guide .goal-btn { font-size: 9.5px; }\n    }\n  </style>\n\n  \n  <div class=\"cg-hd\">\n    <h2>Phối Vòng Mix &amp; Charm 24K Hợp Mệnh</h2>\n  </div>\n\n  \n  <div class=\"cg-tabs\" role=\"tablist\">\n    <button type=\"button\" class=\"cg-tab active\" data-tab=\"mix\" role=\"tab\">\n      <span class=\"cg-tab-t\">1. Phối vòng hợp Mệnh</span>\n      <span class=\"cg-tab-s\">Tuổi 1960–2040 &amp; Màu sắc</span>\n    </button>\n    <button type=\"button\" class=\"cg-tab\" data-tab=\"topics\" role=\"tab\">\n      <span class=\"cg-tab-t\">2. Chọn theo Chủ đề</span>\n      <span class=\"cg-tab-s\">13 dòng Vòng Mix</span>\n    </button>\n  </div>\n\n  <div class=\"cg-body\">\n    \n    <div class=\"cg-panel active\" data-panel=\"mix\">\n      \n      <div class=\"top-bar\">\n        <div class=\"yr-wrap\">\n          <span class=\"yr-lbl\">Năm sinh:</span>\n          <div class=\"yr-ctrl\">\n            <button type=\"button\" class=\"yr-btn\" data-act=\"yr-dec\">−</button>\n            <input type=\"number\" class=\"yr-inp\" data-el=\"yr-inp\" min=\"1960\" max=\"2040\" value=\"2000\">\n            <button type=\"button\" class=\"yr-btn\" data-act=\"yr-inc\">+</button>\n          </div>\n        </div>\n        <div class=\"seg\">\n          <button type=\"button\" class=\"btn-opt active\" data-gender=\"female\">Nữ</button>\n          <button type=\"button\" class=\"btn-opt\" data-gender=\"male\">Nam</button>\n        </div>\n      </div>\n\n      \n      <div class=\"menh-strip\">\n        <div class=\"menh-main\">\n          <span class=\"menh-name\" data-el=\"menh-title\">Mệnh Kim • Canh Thìn (2000)</span>\n          <span class=\"menh-nap\" data-el=\"menh-nap\">Nạp âm: Bạch Lạp Kim</span>\n        </div>\n        <span class=\"menh-sub\" data-el=\"menh-gold\">Rất hợp Vàng 24K ★</span>\n      </div>\n\n      \n      <div class=\"stage\">\n        <div class=\"stage-top\">\n          <span class=\"stage-title\" data-el=\"vis-lbl\">Mix Xen Kẽ • Thạch anh tóc vàng (6mm)</span>\n          <span class=\"status-pill\" data-el=\"vis-pill\">✓ Cân đối &amp; An toàn</span>\n        </div>\n        <svg viewBox=\"0 0 380 86\" style=\"width:100%;height:auto;display:block;\" xmlns=\"http://www.w3.org/2000/svg\">\n          <defs>\n            <linearGradient id=\"ancV2Gold\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#FFF2B2\"/>\n              <stop offset=\"50%\" stop-color=\"#E5B43B\"/>\n              <stop offset=\"100%\" stop-color=\"#9E6B0C\"/>\n            </linearGradient>\n            <radialGradient id=\"ancV2Bead\" cx=\"35%\" cy=\"30%\" r=\"70%\">\n              <stop data-el=\"bg-hi\" offset=\"0%\" stop-color=\"#FFE999\"/>\n              <stop data-el=\"bg-mid\" offset=\"55%\" stop-color=\"#D4A017\"/>\n              <stop data-el=\"bg-lo\" offset=\"100%\" stop-color=\"#785605\"/>\n            </radialGradient>\n            <radialGradient id=\"ancV2Spacer\" cx=\"35%\" cy=\"30%\" r=\"70%\">\n              <stop offset=\"0%\" stop-color=\"#FFF7D1\"/>\n              <stop offset=\"65%\" stop-color=\"#D9A52D\"/>\n              <stop offset=\"100%\" stop-color=\"#8C5E0B\"/>\n            </radialGradient>\n          </defs>\n          <g data-el=\"bracelet-layer\"></g>\n          <text data-el=\"svg-cap\" x=\"190\" y=\"79\" font-size=\"9\" font-weight=\"700\" fill=\"#7A0019\" text-anchor=\"middle\">Vòng Mix Vàng 24K 999</text>\n        </svg>\n      </div>\n\n      \n      <div class=\"seg\" style=\"margin-bottom:5px;\">\n        <button type=\"button\" class=\"btn-opt btn-red active\" data-bmode=\"mix\">Mix Xen Kẽ</button>\n        <button type=\"button\" class=\"btn-opt btn-red\" data-bmode=\"bead\">Vòng Đá / Ngọc</button>\n        <button type=\"button\" class=\"btn-opt btn-red\" data-bmode=\"cord\">Tết Dây Chỉ</button>\n      </div>\n\n      \n      <div class=\"sec-lbl\">\n        <span data-el=\"sw-lbl\">6 màu Đá / Pháp lam hợp Mệnh Kim:</span>\n        <span>★ Tốt nhất</span>\n      </div>\n      <div class=\"swatch-grid\" data-el=\"sw-grid\"></div>\n\n      \n      <div class=\"opt-row\" data-el=\"bead-sz-row\">\n        <span>Cỡ hạt:</span>\n        <div class=\"seg\" style=\"flex:1;\">\n          <button type=\"button\" class=\"sz-btn\" data-bsz=\"4\">4mm</button>\n          <button type=\"button\" class=\"sz-btn rec active\" data-bsz=\"6\">6mm ★</button>\n          <button type=\"button\" class=\"sz-btn rec\" data-bsz=\"8\">8mm ★</button>\n          <button type=\"button\" class=\"sz-btn\" data-bsz=\"10\">10mm</button>\n        </div>\n      </div>\n\n      \n      <div class=\"opt-row\" data-el=\"cord-st-row\" style=\"display:none;\">\n        <span>Kiểu dây:</span>\n        <div class=\"seg\" style=\"flex:1;\">\n          <button type=\"button\" class=\"btn-opt active\" data-cst=\"braid\">Dây bện (Chống xoay)</button>\n          <button type=\"button\" class=\"btn-opt\" data-cst=\"slim\">Dây trơn mảnh</button>\n        </div>\n      </div>\n\n      \n      <div class=\"sec-lbl\" style=\"margin-top:4px;\">\n        <span>Chủ đề Charm yêu thích (13 dòng):</span>\n        <span data-el=\"active-th-lbl\">Hoa - Thiên nhiên</span>\n      </div>\n      <div class=\"theme-strip\" data-el=\"theme-strip\"></div>\n\n      \n      <button type=\"button\" class=\"guard-toggle active\" data-el=\"guard-btn\">\n        <div class=\"guard-txt\">\n          <strong data-el=\"guard-title\">Chêm Bi vàng / Khâu đệm hai bên Charm</strong>\n          <span data-el=\"guard-sub\">Giữ form đẹp &amp; hạn chế va đập làm móp vàng 24K mềm</span>\n        </div>\n        <span class=\"switch-ui\"></span>\n      </button>\n\n      \n      <div class=\"res-box\">\n        <div class=\"res-note\" data-el=\"res-note\"></div>\n        <button type=\"button\" class=\"copy-btn\" data-el=\"copy-btn\">📋 Sao chép cấu hình gửi nhân viên tết vòng</button>\n      </div>\n    </div>\n\n    \n    <div class=\"cg-panel\" data-panel=\"topics\">\n      \n      <div class=\"sec-lbl\" style=\"margin-top:0;\">\n        <span>Chọn mục đích đeo / tặng quà:</span>\n        <span>13 chủ đề</span>\n      </div>\n      <div class=\"goal-grid\">\n        <button type=\"button\" class=\"goal-btn active\" data-goal=\"wealth\">Tài lộc</button>\n        <button type=\"button\" class=\"goal-btn\" data-goal=\"peace\">Bình an</button>\n        <button type=\"button\" class=\"goal-btn\" data-goal=\"love\">Tình yêu</button>\n        <button type=\"button\" class=\"goal-btn\" data-goal=\"style\">Thời trang</button>\n        <button type=\"button\" class=\"goal-btn\" data-goal=\"fun\">Cá tính</button>\n      </div>\n\n      \n      <div class=\"cat-pills\" data-el=\"cat-pills\"></div>\n\n      \n      <div class=\"topic-card\">\n        <div class=\"topic-head\">\n          <div class=\"topic-ico\" data-el=\"tp-ico\"></div>\n          <div>\n            <div class=\"topic-title\" data-el=\"tp-title\">Tài lộc - Thần Tài</div>\n            <div class=\"topic-sub\" data-el=\"tp-sub\">Kinh doanh • Khai trương • Kích vượng tài khí</div>\n          </div>\n        </div>\n        <div class=\"topic-line\"><strong>Charm tiêu biểu:</strong> <span data-el=\"tp-items\"></span></div>\n        <div class=\"topic-line\"><strong>Kiểu phối đẹp nhất:</strong> <span data-el=\"tp-pair\"></span></div>\n        <div class=\"topic-line\"><strong>Lưu ý chọn vòng:</strong> <span data-el=\"tp-tip\"></span></div>\n      </div>\n\n      <button type=\"button\" class=\"apply-btn\" data-el=\"apply-topic\">→ Áp dụng chủ đề này sang Phối vòng (Tab 1)</button>\n\n      \n      <div class=\"all13-box\">\n        <div class=\"all13-lbl\">Tra nhanh tất cả 13 dòng Vòng Mix:</div>\n        <div class=\"all13-wrap\" data-el=\"all13-wrap\"></div>\n      </div>\n    </div>\n\n    \n    <div class=\"ft-bar\">\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"gold\">✦ Vàng 24K &amp; Ngũ hành</button>\n      <button type=\"button\" class=\"ft-btn\" data-drawer=\"table\">▦ Bảng Màu 5 Mệnh</button>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"gold\">\n      <div class=\"tips-list\">\n        <div><strong>• Mệnh Kim, Thủy, Thổ:</strong> Hợp trực tiếp với Charm Vàng 24K (hành Kim), dễ phối đá/dây tương sinh để kích tài lộc.</div>\n        <div><strong>• Mệnh Mộc (Kim khắc Mộc):</strong> Phối Charm Vàng 24K cùng nền <strong>Đen / Xanh dương / Ngọc Lam (Thủy)</strong> tạo cầu nối <em>Kim → Thủy → Mộc</em> hài hòa.</div>\n        <div><strong>• Mệnh Hỏa (Hỏa khắc Kim):</strong> Phối cùng <strong>Ngọc Xanh lá (Mộc)</strong> hoặc <strong>Đỏ / Hồng / Tím (Hỏa)</strong> giúp vượng mệnh và \"Hỏa luyện thành Kim\" sinh tài.</div>\n      </div>\n    </div>\n\n    <div class=\"ft-drawer\" data-dbox=\"table\">\n      <div class=\"tbl-wrap\">\n        <table>\n          <thead>\n            <tr><th>Mệnh</th><th>Đá / Ngọc / Pháp lam hợp</th><th>Màu dây tết</th></tr>\n          </thead>\n          <tbody>\n            <tr><td><strong>Kim</strong></td><td>Tóc vàng, Mắt hổ, Trầm hương, Ngọc trai trắng, Xám bạc, Citrine</td><td>Vàng đồng, Nâu đất, Trắng kem, Xám, Đen</td></tr>\n            <tr><td><strong>Thủy</strong></td><td>Ngọc trai trắng, Aquamarine, Ngọc Lam, Obsidian đen, Xanh navy, Moonstone</td><td>Đen, Xanh dương, Xanh navy, Xám bạc, Trắng</td></tr>\n            <tr><td><strong>Hỏa</strong></td><td>Ngọc Cẩm thạch, Ngọc Bích xanh, Mã não đỏ, Garnet, Thạch anh hồng, Tím</td><td>Đỏ Bordeaux, Xanh lá, Hồng đất, Tím trầm, Nâu gỗ</td></tr>\n            <tr><td><strong>Thổ</strong></td><td>Mã não đỏ, Thạch anh hồng, Tím, Tóc vàng, Mắt hổ nâu, Trầm hương</td><td>Đỏ Bordeaux, Nâu đất, Vàng đồng, Tím, Cam đất</td></tr>\n            <tr><td><strong>Mộc</strong></td><td>Obsidian đen, Aquamarine, Xanh navy, Cẩm thạch, Ngọc Bích, Tóc xanh</td><td>Đen, Xanh navy, Xanh dương, Xanh lá, Nâu gỗ</td></tr>\n          </tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n</div>";
  INIT_MAP["charm"] = function () {
(function() {
  const root = document.getElementById('anc-charm-guide');
  if (!root) return;

  // ==================== 1. LỤC THẬP HOA GIÁP CHUẨN (1960 - 2040) ====================
  const CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
  const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  // 30 Nạp Âm theo thứ tự chuẩn (mỗi cặp 2 năm liên tiếp 1 Nạp Âm, gốc 1984 = Giáp Tý = index 0)
  // m: 1=Kim, 2=Thủy, 3=Hỏa, 4=Thổ, 5=Mộc
  const NAP_AM = [
    { n:'Hải Trung Kim', m:1 },   { n:'Lư Trung Hỏa', m:3 },    { n:'Đại Lâm Mộc', m:5 },
    { n:'Lộ Bàng Thổ', m:4 },     { n:'Kiếm Phong Kim', m:1 },  { n:'Sơn Đầu Hỏa', m:3 },
    { n:'Giản Hạ Thủy', m:2 },    { n:'Thành Đầu Thổ', m:4 },   { n:'Bạch Lạp Kim', m:1 },
    { n:'Dương Liễu Mộc', m:5 },  { n:'Tuyền Trung Thủy', m:2 },{ n:'Ốc Thượng Thổ', m:4 },
    { n:'Tích Lịch Hỏa', m:3 },   { n:'Tùng Bách Mộc', m:5 },   { n:'Trường Lưu Thủy', m:2 },
    { n:'Sa Trung Kim', m:1 },    { n:'Sơn Hạ Hỏa', m:3 },      { n:'Bình Địa Mộc', m:5 },
    { n:'Bích Thượng Thổ', m:4 }, { n:'Kim Bạch Kim', m:1 },    { n:'Phú Đăng Hỏa', m:3 },
    { n:'Thiên Hà Thủy', m:2 },   { n:'Đại Trạch Thổ', m:4 },   { n:'Thoa Xuyến Kim', m:1 },
    { n:'Tang Đố Mộc', m:5 },     { n:'Đại Khê Thủy', m:2 },    { n:'Sa Trung Thổ', m:4 },
    { n:'Thiên Thượng Hỏa', m:3 },{ n:'Thạch Lựu Mộc', m:5 },   { n:'Đại Hải Thủy', m:2 }
  ];

  function getCanChiNapAm(y) {
    const idx = ((y - 1984) % 60 + 60) % 60;
    const nap = NAP_AM[Math.floor(idx / 2)];
    return {
      canChi: `${CAN[idx % 10]} ${CHI[idx % 12]}`,
      napAm: nap.n,
      menhKey: nap.m,
      data: MENH_DB[nap.m]
    };
  }

  // ==================== 2. DỮ LIỆU 6 MÀU ĐÁ/NGỌC & 6 MÀU DÂY CHO 5 MỆNH ====================
  const MENH_DB = {
    1: {
      name: 'Mệnh Kim',
      goldRel: 'Rất hợp Vàng 24K ★',
      logic: 'Vàng 24K thuộc hành <strong>Kim</strong> — tương hợp trực tiếp bản mệnh. Phối cùng nhóm màu <strong>Thổ (Vàng, Nâu)</strong> hoặc <strong>Kim (Trắng, Bạc)</strong> sẽ kích vượng tài lộc mạnh nhất.',
      beads: [
        { name:'Tóc vàng',     tag:'Tương sinh ★', hi:'#FFF0A8', mid:'#D4A017', lo:'#785605' },
        { name:'Mắt hổ nâu',   tag:'Tương sinh ★', hi:'#D99F60', mid:'#8C5319', lo:'#3D2207' },
        { name:'Citrine vàng', tag:'Tương sinh ★', hi:'#FFE57F', mid:'#E0A800', lo:'#8A6200' },
        { name:'Trầm hương',   tag:'Tương sinh',   hi:'#AD7D56', mid:'#6B4423', lo:'#331E0D' },
        { name:'Ngọc trai trắng', tag:'Tương hợp', hi:'#FFFFFF', mid:'#E5E2DA', lo:'#A6A197' },
        { name:'Thạch anh khói',  tag:'Tương hợp', hi:'#BDBBB8', mid:'#787470', lo:'#3D3A37' }
      ],
      cords: [
        { name:'Vàng đồng',  tag:'Tương sinh ★', hex:'#B88924' },
        { name:'Nâu đất',    tag:'Tương sinh ★', hex:'#7A4B2A' },
        { name:'Nâu cà phê', tag:'Tương sinh',   hex:'#4E3222' },
        { name:'Trắng kem',  tag:'Tương hợp',    hex:'#CFC8BE' },
        { name:'Xám bạc',    tag:'Tương hợp',    hex:'#7A8087' },
        { name:'Đen tuyền',  tag:'Trung hòa',    hex:'#1E1E1E' }
      ]
    },
    2: {
      name: 'Mệnh Thủy',
      goldRel: 'Kim sinh Thủy ★',
      logic: '<strong>Kim sinh Thủy</strong> — Vàng 24K cực kỳ vượng khí cho người mệnh Thủy. Phối đẹp nhất với tông <strong>Trắng/Bạc (Kim)</strong> hoặc <strong>Xanh Lam, Ngọc Biển, Đen (Thủy)</strong>.',
      beads: [
        { name:'Ngọc trai trắng', tag:'Tương sinh ★', hi:'#FFFFFF', mid:'#E5E2DA', lo:'#A6A197' },
        { name:'Đá Mặt trăng',    tag:'Tương sinh ★', hi:'#F5F8FC', mid:'#C5D2E0', lo:'#788799' },
        { name:'Ngọc Lam / Pháp', tag:'Tương hợp ★',  hi:'#9EEAF7', mid:'#349EB8', lo:'#125669' },
        { name:'Aquamarine',      tag:'Tương hợp ★',  hi:'#B8E6FA', mid:'#4DA3C9', lo:'#1D5A78' },
        { name:'Sapphire / Navy', tag:'Tương hợp',    hi:'#5B84C4', mid:'#1E427A', lo:'#0C1D3B' },
        { name:'Obsidian đen',    tag:'Tương hợp',    hi:'#6B7280', mid:'#23272E', lo:'#090A0D' }
      ],
      cords: [
        { name:'Đen tuyền',  tag:'Tương hợp ★',  hex:'#1C1E21' },
        { name:'Xanh dương', tag:'Tương hợp ★',  hex:'#1F5A8A' },
        { name:'Xanh navy',  tag:'Tương hợp',    hex:'#162F52' },
        { name:'Xanh ngọc',  tag:'Tương hợp',    hex:'#2A8296' },
        { name:'Xám bạc',    tag:'Tương sinh ★', hex:'#868D96' },
        { name:'Trắng kem',  tag:'Tương sinh',   hex:'#CFC8BE' }
      ]
    },
    3: {
      name: 'Mệnh Hỏa',
      goldRel: 'Phối Mộc/Hỏa cân bằng',
      logic: 'Mệnh Hỏa đeo Vàng 24K ("Hỏa luyện thành Kim" — sinh tài) hài hòa nhất khi phối cùng <strong>Ngọc Xanh lá (Mộc sinh Hỏa)</strong> hoặc tông <strong>Đỏ, Hồng, Tím</strong>.',
      beads: [
        { name:'Cẩm thạch xanh', tag:'Tương sinh ★', hi:'#7AD4A0', mid:'#2E8B57', lo:'#134228' },
        { name:'Ngọc Bích xanh', tag:'Tương sinh ★', hi:'#52B37D', mid:'#1B6B40', lo:'#0B361F' },
        { name:'Tóc xanh / Peridot', tag:'Tương sinh', hi:'#B4E37D', mid:'#6BA336', lo:'#335415' },
        { name:'Mã não đỏ',      tag:'Tương hợp ★',  hi:'#E3546A', mid:'#9A142B', lo:'#4D0612' },
        { name:'Thạch anh hồng', tag:'Tương hợp',    hi:'#FCD5E1', mid:'#DF8FA8', lo:'#9C4C66' },
        { name:'Thạch anh tím',  tag:'Tương hợp',    hi:'#C29CE0', mid:'#784699', lo:'#3C1E52' }
      ],
      cords: [
        { name:'Đỏ Bordeaux', tag:'Tương hợp ★',  hex:'#7A0019' },
        { name:'Đỏ tươi',     tag:'Tương hợp ★',  hex:'#B81D24' },
        { name:'Xanh lá đậm', tag:'Tương sinh ★', hex:'#1E6B43' },
        { name:'Xanh rêu',    tag:'Tương sinh',   hex:'#4D6B3C' },
        { name:'Tím trầm',    tag:'Tương hợp',    hex:'#613478' },
        { name:'Hồng đất',    tag:'Tương hợp',    hex:'#B5687A' }
      ]
    },
    4: {
      name: 'Mệnh Thổ',
      goldRel: 'Thổ sinh Kim ★',
      logic: '<strong>Thổ sinh Kim</strong> — Charm Vàng 24K kích tài lộc mạnh; kết hợp thêm <strong>Đỏ, Hồng, Tím (Hỏa sinh Thổ)</strong> hoặc <strong>Vàng, Nâu</strong> giúp dưỡng bản mệnh vững chắc.',
      beads: [
        { name:'Mã não đỏ',      tag:'Tương sinh ★', hi:'#E3546A', mid:'#9A142B', lo:'#4D0612' },
        { name:'Thạch anh hồng', tag:'Tương sinh ★', hi:'#FCD5E1', mid:'#DF8FA8', lo:'#9C4C66' },
        { name:'Thạch anh tím',  tag:'Tương sinh ★', hi:'#C29CE0', mid:'#784699', lo:'#3C1E52' },
        { name:'Tóc vàng',       tag:'Tương hợp',    hi:'#FFF0A8', mid:'#D4A017', lo:'#785605' },
        { name:'Mắt hổ nâu',     tag:'Tương hợp',    hi:'#D99F60', mid:'#8C5319', lo:'#3D2207' },
        { name:'Trầm hương',     tag:'Tương hợp',    hi:'#AD7D56', mid:'#6B4423', lo:'#331E0D' }
      ],
      cords: [
        { name:'Đỏ Bordeaux', tag:'Tương sinh ★', hex:'#7A0019' },
        { name:'Tím trầm',    tag:'Tương sinh ★', hex:'#613478' },
        { name:'Hồng đất',    tag:'Tương sinh',   hex:'#B5687A' },
        { name:'Nâu đất',     tag:'Tương hợp ★',  hex:'#7A4B2A' },
        { name:'Vàng đồng',   tag:'Tương hợp',    hex:'#B88924' },
        { name:'Cam đất',     tag:'Tương sinh',   hex:'#B8552E' }
      ]
    },
    5: {
      name: 'Mệnh Mộc',
      goldRel: 'Cầu nối Thủy cân bằng',
      logic: 'Kim khắc Mộc, nhưng khi phối Charm Vàng 24K trên nền <strong>Đen / Xanh Lam / Ngọc Biển (Thủy)</strong> sẽ tạo chuỗi <strong>Kim → Thủy → Mộc</strong> thông quan cực đẹp và vượng mệnh.',
      beads: [
        { name:'Obsidian đen',   tag:'Cầu nối ★', hi:'#6B7280', mid:'#23272E', lo:'#090A0D' },
        { name:'Ngọc Lam / Pháp',tag:'Cầu nối ★', hi:'#9EEAF7', mid:'#349EB8', lo:'#125669' },
        { name:'Aquamarine',     tag:'Cầu nối ★', hi:'#B8E6FA', mid:'#4DA3C9', lo:'#1D5A78' },
        { name:'Sapphire / Navy',tag:'Cầu nối',   hi:'#5B84C4', mid:'#1E427A', lo:'#0C1D3B' },
        { name:'Cẩm thạch xanh', tag:'Tương hợp', hi:'#7AD4A0', mid:'#2E8B57', lo:'#134228' },
        { name:'Ngọc Bích xanh', tag:'Tương hợp', hi:'#52B37D', mid:'#1B6B40', lo:'#0B361F' }
      ],
      cords: [
        { name:'Đen tuyền',  tag:'Cầu nối ★', hex:'#1C1E21' },
        { name:'Xanh navy',  tag:'Cầu nối ★', hex:'#162F52' },
        { name:'Xanh dương', tag:'Cầu nối ★', hex:'#1F5A8A' },
        { name:'Xanh ngọc',  tag:'Cầu nối',   hex:'#2A8296' },
        { name:'Xanh lá đậm',tag:'Tương hợp', hex:'#1E6B43' },
        { name:'Nâu gỗ',     tag:'Tương hợp', hex:'#6E472B' }
      ]
    }
  };

  // ==================== 3. ĐỦ 13 CHỦ ĐỀ VÒNG MIX PHÂN NHÓM THEO 5 MỤC ĐÍCH ====================
  const TOPICS = [
    // Tài lộc (wealth)
    {
      id:'tailoc', goal:'wealth', name:'Tài lộc - Thần Tài',
      sub:'Kinh doanh • Khai trương • Kích vượng tài khí',
      recMode:'cord',
      items:'Túi tiền, Kim nguyên bảo, Thỏi vàng, Đồng xu, Mèo Thần Tài, Bàn tính vàng.',
      pair:'Tết dây chỉ Đỏ/Nâu bản bện hoặc Mix vòng đá Tóc vàng / Mắt hổ 6–8mm kèm 2 bi vàng chặn.',
      tip:'Rất hợp chọn đeo vào dịp vía Thần Tài, đầu năm mới hoặc tặng đối tác làm ăn.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><path d="M4 13c0-3 3.5-5 8-5s8 2 8 5c0 4-3.5 6-8 6s-8-2-8-6z"/><path d="M8 9c0-2 1.8-4 4-4s4 2 4 4"/><line x1="12" y1="11" x2="12" y2="16"/></svg>`
    },
    {
      id:'linhvat', goal:'wealth', name:'Linh vật may mắn',
      sub:'Chiêu tài giữ lộc • Hộ mệnh đi xa',
      recMode:'bead',
      items:'Tỳ Hưu chiêu tài, Hồ Lô hút lộc, Thiềm Thừ, Cá Chép hóa rồng, Rồng phượng.',
      pair:'Mix 1 Linh vật chủ đạo ở tâm cùng vòng đá hợp mệnh (6–8mm) hoặc dây tết nút chặn cố định.',
      tip:'Nên chêm khâu/bi vàng hai bên Tỳ Hưu để linh vật hướng đúng chiều và không bị đá cứng làm móp.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M8 14c1-3 7-3 8 0"/><circle cx="9.5" cy="10" r="1" fill="#7A0019"/><circle cx="14.5" cy="10" r="1" fill="#7A0019"/></svg>`
    },
    {
      id:'nguhanh', goal:'wealth', name:'Ngũ hành - Bản mệnh',
      sub:'Cân bằng năng lượng • Hanh thông công việc',
      recMode:'bead',
      items:'Charm Bát quái, Vòng bi ngũ sắc, Hạt đá tự nhiên phối Charm vàng 24K theo Nạp Âm.',
      pair:'Phối vòng đá tự nhiên 6–8mm chọn chuẩn theo năm sinh ở Tab 1 để tối ưu tương sinh.',
      tip:'Luôn ưu tiên màu Tương sinh hoặc Cầu nối (như màu Thủy cho Mệnh Mộc) khi đeo vàng 24K.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/><circle cx="12" cy="7.5" r="1.2" fill="#7A0019"/><circle cx="12" cy="16.5" r="1.2"/></svg>`
    },
    // Bình an (peace)
    {
      id:'phatgiao', goal:'peace', name:'Phật giáo - Tâm linh',
      sub:'Tĩnh tâm • Bình an • Hộ thân mỗi ngày',
      recMode:'bead',
      items:'Hoa Sen, Lục tự đại minh (Om Mani), Bánh xe Pháp luân, Chày Kim Cang, Phật Bản Mệnh.',
      pair:'Phối cùng vòng Trầm hương, Ngọc Cẩm thạch hoặc đá Obsidian đen 6–8mm tạo vẻ trang nghiêm.',
      tip:'Kiểu dây tết chỉ trầm màu hoặc chuỗi đá trơn giúp đeo êm nhẹ 24/7 và rất dễ giữ form vàng.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><path d="M12 4c2.5 3.5 2.5 8 0 11-2.5-3-2.5-7.5 0-11z"/><path d="M12 15c3.5-1 6-4.5 6-8-3 1-5 3.5-6 8z"/><path d="M12 15c-3.5-1-6-4.5-6-8 3 1 5 3.5 6 8z"/><path d="M5 18h14"/></svg>`
    },
    {
      id:'phuclanh', goal:'peace', name:'Phúc lành - Chữ cái',
      sub:'Chúc bình an • Khắc dấu ấn cá nhân',
      recMode:'mix',
      items:'Chữ Phúc – Lộc – Thọ – Bình An, Thẻ bài câu chúc, Chữ cái tên riêng (A–Z).',
      pair:'Mix xen kẽ thẻ chữ/chữ cái với bi vàng 24K và đá màu bản mệnh, hoặc tết dây chỉ tối giản.',
      tip:'Dòng chữ cái và thẻ chúc cực kỳ dễ phối làm quà tặng ý nghĩa mà không lo kén dáng tay.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 16l3-8 3 8M10 13.5h4"/></svg>`
    },
    {
      id:'congiap', goal:'peace', name:'Con giáp',
      sub:'Hợp tuổi bản mệnh • Tam hợp quý nhân',
      recMode:'cord',
      items:'12 Linh vật Con giáp vàng 24K (Tý, Sửu, Dần, Mão... đến Hợi) dáng 3D sắc nét.',
      pair:'Đeo 1 charm con giáp tuổi mình (hoặc bộ Tam Hợp) trên dây tết màu bản mệnh hoặc vòng đá 6mm.',
      tip:'Phù hợp cả người lớn và trẻ em (làm quà thôi nôi/đầy tháng với dây tết rút điều chỉnh linh hoạt).',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="1.3" fill="#7A0019"/></svg>`
    },
    // Tình yêu (love)
    {
      id:'tinhyeu', goal:'love', name:'Tình yêu - Cưới hỏi',
      sub:'Gắn kết lứa đôi • Cầu duyên lành',
      recMode:'mix',
      items:'Trái tim, Khóa tình yêu, Hỷ chữ Song Hỷ, Vòng đôi cặp Nam – Nữ, Cỏ 4 lá.',
      pair:'Mix xen kẽ Charm tim/hoa cùng Thạch anh hồng, Ngọc trai trắng hoặc cặp dây tết Đỏ – Đen cho đôi.',
      tip:'Với vòng đôi nam nữ, chọn cùng 1 chủ đề charm nhưng tách cỡ hạt (Nữ 6mm – Nam 8mm) sẽ rất đẹp.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><path d="M12 20s-7-4.5-8.5-8.5C2.3 8.2 4.8 5 8 5c1.8 0 3.2 1 4 2.4C12.8 6 14.2 5 16 5c3.2 0 5.7 3.2 4.5 6.5C19 15.5 12 20 12 20z"/></svg>`
    },
    {
      id:'diple', goal:'love', name:'Dịp lễ - Quà tặng',
      sub:'Sinh nhật • 8/3 • 20/10 • Lễ Tết • Kỷ niệm',
      recMode:'mix',
      items:'Hộp quà, Nơ xinh, Hoa hồng, Bao lì xì vàng, Quả cầu may mắn, Charm chúc phúc.',
      pair:'Phối sẵn dạng Vòng Mix Xen Kẽ bi vàng + đá sáng hoặc dây chỉ rút tăng giảm (tặng không sợ lệch size).',
      tip:'Nếu không biết chính xác cỡ cổ tay người nhận, chọn <strong>Tết dây chỉ rút</strong> là an toàn 100%.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><rect x="3" y="9" width="18" height="11" rx="2"/><line x1="12" y1="9" x2="12" y2="20"/><line x1="3" y1="13" x2="21" y2="13"/><path d="M12 9c-2-3-5-3-5-1s3 1 5 1zm0 0c2-3 5-3 5-1s-3 1-5 1z"/></svg>`
    },
    // Thời trang (style)
    {
      id:'hoa', goal:'style', name:'Hoa - Thiên nhiên',
      sub:'Nữ tính • Thanh lịch • Dòng bán chạy nhất',
      recMode:'mix',
      items:'Hoa 5 cánh pháp lam, Cánh bướm, Hoa Mai, Hoa Anh Đào, Lá bốn mùa, Ngọc trai.',
      pair:'Đẹp nổi bật nhất khi làm <strong>Mix Xen Kẽ</strong>: nhiều charm hoa pháp lam + ống/bi vàng 24K + hạt đá 6mm.',
      tip:'Chọn tông màu men pháp lam (Xanh ngọc, Hồng, Đỏ, Trắng) đồng điệu với đá bản mệnh để tôn da tay.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="6.5" r="2.5"/><circle cx="17.2" cy="10.2" r="2.5"/><circle cx="15.2" cy="16.3" r="2.5"/><circle cx="8.8" cy="16.3" r="2.5"/><circle cx="6.8" cy="10.2" r="2.5"/></svg>`
    },
    {
      id:'codien', goal:'style', name:'Hoa văn cổ điển',
      sub:'Sang trọng • Tinh xảo • Áo dài & Dự tiệc',
      recMode:'mix',
      items:'Khóa Trường Mệnh, Chuông cổ, Họa tiết Như Ý, Khâu trụ chạm rồng/mây, Pháp lam cổ.',
      pair:'Mix xen kẽ ống vàng chạm khắc với Ngọc Bích, Cẩm thạch hoặc Mã não đỏ đậm cực kỳ quý phái.',
      tip:'Rất hợp phối cùng trang phục truyền thống, áo dài hoặc đeo kết hợp kiềng vàng.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><polygon points="12,3 20,12 12,21 4,12"/><circle cx="12" cy="12" r="3.5"/></svg>`
    },
    {
      id:'toigian', goal:'style', name:'Tối giản - Hình học',
      sub:'Hiện đại • Công sở • Đeo đẹp mỗi ngày',
      recMode:'bead',
      items:'Bi vàng trơn/phay sáng, Khối lập phương, Vòng tròn vô cực, Thanh trụ, Giọt nước.',
      pair:'Phối cùng hạt đá mảnh 4–6mm hoặc dây chỉ trơn màu trầm (Đen, Xám, Nâu) thanh lịch, dễ phối đồ.',
      tip:'Dáng bo tròn ít góc cạnh nên rất bền form khi đeo làm việc văn phòng hằng ngày.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><polygon points="12,4 20,19 4,19"/><circle cx="12" cy="14" r="2"/></svg>`
    },
    // Cá tính (fun)
    {
      id:'hoathinh', goal:'fun', name:'Hoạt hình - Dễ thương',
      sub:'Trẻ trung • Ngọt ngào • Phong cách Gen Z',
      recMode:'mix',
      items:'Nhân vật hoạt hình bản quyền, Gấu xinh, Mèo con, Vương miện, Nơ, Trái cây mini.',
      pair:'Mix xen kẽ nhiều màu đá pastel (Hồng, Xanh ngọc, Trắng) cùng bi vàng hoặc dây tết nhiều màu.',
      tip:'Phù hợp làm quà tặng bạn gái, học sinh – sinh viên hoặc bé gái với phong cách vui tươi.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><circle cx="12" cy="13" r="6.5"/><circle cx="7" cy="7.5" r="2.3"/><circle cx="17" cy="7.5" r="2.3"/><circle cx="10" cy="12" r="0.8" fill="#7A0019"/><circle cx="14" cy="12" r="0.8" fill="#7A0019"/><path d="M10 15q2 1.8 4 0"/></svg>`
    },
    {
      id:'sothich', goal:'fun', name:'Sở thích',
      sub:'Dấu ấn riêng • Thú cưng • Du lịch & Âm nhạc',
      recMode:'cord',
      items:'Dấu chân thú cưng, Máy bay, Nốt nhạc, Vợt thể thao, Cà phê, Biểu tượng nghề nghiệp.',
      pair:'Mix theo bộ sưu tập nhỏ (2–3 charm yêu thích) trên dây tết màu cá tính hoặc vòng đá 6mm.',
      tip:'Khách có thể bắt đầu từ 1–2 charm rồi tích lũy thêm dần vào các cột mốc đáng nhớ.',
      ico:`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7A0019" stroke-width="1.8"><polygon points="12,3 14.8,8.8 21,9.7 16.5,14 17.6,20.2 12,17.2 6.4,20.2 7.5,14 3,9.7 9.2,8.8"/></svg>`
    }
  ];

  // ==================== 4. ĐIỀU HƯỚNG TAB & DRAWER ====================
  const tabs = root.querySelectorAll('.cg-tab');
  const panels = root.querySelectorAll('.cg-panel');
  function switchTab(name) {
    tabs.forEach(x => x.classList.toggle('active', x.dataset.tab === name));
    panels.forEach(p => p.classList.toggle('active', p.dataset.panel === name));
  }
  tabs.forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));

  const ftBtns = root.querySelectorAll('.ft-btn');
  const ftDrawers = root.querySelectorAll('.ft-drawer');
  ftBtns.forEach(btn => btn.addEventListener('click', () => {
    const key = btn.dataset.drawer;
    const isOn = btn.classList.contains('active');
    ftBtns.forEach(b => b.classList.remove('active'));
    ftDrawers.forEach(d => d.classList.remove('open'));
    if (!isOn) {
      btn.classList.add('active');
      root.querySelector(`[data-dbox="${key}"]`).classList.add('open');
    }
  }));

  // ==================== 5. LOGIC TAB 1: PHỐI VÒNG HỢP MỆNH ====================
  let st = { year: 2000, gender: 'female', bmode: 'mix', itemIdx: 0, bsz: 6, cstyle: 'braid', guard: true, topicId: 'hoa' };
  const yrInp = root.querySelector('[data-el="yr-inp"]');

  // Render dải 13 chủ đề cuộn ngang ở Tab 1
  const themeStrip = root.querySelector('[data-el="theme-strip"]');
  function renderThemeStrip() {
    themeStrip.innerHTML = TOPICS.map(t =>
      `<button type="button" class="th-chip ${t.id === st.topicId ? 'active' : ''}" data-th="${t.id}">${t.name}</button>`
    ).join('');
    themeStrip.querySelectorAll('.th-chip').forEach(b => b.addEventListener('click', () => {
      st.topicId = b.dataset.th;
      renderThemeStrip();
      renderMix(false);
    }));
    const cur = TOPICS.find(t => t.id === st.topicId) || TOPICS[0];
    root.querySelector('[data-el="active-th-lbl"]').textContent = cur.name;
  }

  function renderSwatches(info) {
    const isCord = st.bmode === 'cord';
    const list = isCord ? info.data.cords : info.data.beads;
    if (st.itemIdx >= list.length) st.itemIdx = 0;

    root.querySelector('[data-el="sw-lbl"]').textContent = isCord
      ? `6 màu Dây tết hợp ${info.data.name}:`
      : `6 màu Đá / Pháp lam hợp ${info.data.name}:`;

    root.querySelector('[data-el="sw-grid"]').innerHTML = list.map((it, idx) => {
      const bg = isCord
        ? it.hex
        : `radial-gradient(circle at 35% 30%, ${it.hi}, ${it.mid} 60%, ${it.lo})`;
      return `<button type="button" class="sw-card ${idx === st.itemIdx ? 'active' : ''}" data-sw="${idx}">
        <span class="sw-dot" style="background:${bg};"></span>
        <span class="sw-info">
          <span class="sw-name">${it.name}</span>
          <span class="sw-tag">${it.tag}</span>
        </span>
      </button>`;
    }).join('');

    root.querySelectorAll('.sw-card').forEach(c => c.addEventListener('click', () => {
      st.itemIdx = parseInt(c.dataset.sw, 10);
      renderMix(false);
    }));
  }

  // Helper vẽ bông hoa vàng pháp lam 5 cánh tinh xảo (giống ảnh sản phẩm thật)
  function drawFlower(cx, cy, scale, petalCol) {
    let s = `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale})">`;
    for (let k = 0; k < 5; k++) {
      const a = (k * 72 - 90) * Math.PI / 180;
      const px = Math.cos(a) * 6.2, py = Math.sin(a) * 6.2;
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.6" fill="url(#ancV2Gold)" stroke="#7D5408" stroke-width="0.7"/>`;
      s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.8" fill="${petalCol}" opacity="0.92"/>`;
    }
    s += `<circle cx="0" cy="0" r="3.2" fill="url(#ancV2Gold)" stroke="#7D5408" stroke-width="0.7"/>`;
    s += `</g>`;
    return s;
  }

  function renderMix(rebuildSwatches) {
    const info = getCanChiNapAm(st.year);
    root.querySelector('[data-el="menh-title"]').textContent = `${info.data.name} • ${info.canChi} (${st.year})`;
    root.querySelector('[data-el="menh-nap"]').textContent = `Nạp âm: ${info.napAm}`;
    root.querySelector('[data-el="menh-gold"]').textContent = info.data.goldRel;

    if (rebuildSwatches) renderSwatches(info);
    else root.querySelectorAll('.sw-card').forEach((c, i) => c.classList.toggle('active', i === st.itemIdx));

    const isCord = st.bmode === 'cord';
    const list = isCord ? info.data.cords : info.data.beads;
    const item = list[st.itemIdx] || list[0];
    const layer = root.querySelector('[data-el="bracelet-layer"]');
    const pill = root.querySelector('[data-el="vis-pill"]');
    const curTopic = TOPICS.find(t => t.id === st.topicId) || TOPICS[0];

    root.querySelector('[data-el="bead-sz-row"]').style.display = isCord ? 'none' : 'flex';
    root.querySelector('[data-el="cord-st-row"]').style.display = isCord ? 'flex' : 'none';
    root.querySelector('[data-el="guard-title"]').textContent = isCord
      ? 'Thêm Bi vàng chốt cạnh Charm'
      : 'Chêm Bi vàng / Khâu đệm hai bên Charm';
    root.querySelector('[data-el="guard-sub"]').textContent = isCord
      ? 'Giữ form sang trọng hơn bên cạnh nút thắt dây chỉ'
      : 'Tạo điểm nhấn & hạn chế đá cứng va đập làm móp vàng 24K';

    let svgHtml = '';
    const rMap = { 4: 5.2, 6: 7.4, 8: 9.6, 10: 12.0 };

    if (!isCord) {
      root.querySelector('[data-el="bg-hi"]').setAttribute('stop-color', item.hi);
      root.querySelector('[data-el="bg-mid"]').setAttribute('stop-color', item.mid);
      root.querySelector('[data-el="bg-lo"]').setAttribute('stop-color', item.lo);
      svgHtml += `<path d="M16 48 Q190 36 364 48" stroke="#CFC6C9" stroke-width="2" fill="none"/>`;
    }

    if (st.bmode === 'mix') {
      // CHẾ ĐỘ 1: MIX XEN KẼ (Giống mẫu vòng hoa/pháp lam + bi vàng + đá thực tế)
      const r = rMap[st.bsz];
      const tubeW = st.guard ? 9 : 4;
      // Vẽ đối xứng từ tâm ra 2 phía: [Hoa tâm] - [Khâu vàng] - [Hạt đá] - [Bi vàng] - [Hoa phụ] - [Khâu] - [Hạt đá]...
      const pattern = [
        { type:'tube', w: tubeW },
        { type:'bead', r: r },
        { type:'tube', w: st.guard ? 8 : 4 },
        { type:'flower', sc: 0.78 },
        { type:'tube', w: st.guard ? 8 : 4 },
        { type:'bead', r: r },
        { type:'tube', w: st.guard ? 7 : 4 },
        { type:'bead', r: r },
        { type:'tube', w: 6 },
        { type:'bead', r: r }
      ];
      let dx = 15;
      for (const p of pattern) {
        const half = p.type === 'bead' ? p.r : (p.type === 'flower' ? 9.5 : p.w / 2);
        const cx = dx + half + 1;
        if (cx + half > 176) break;
        const y = 41 + Math.pow(cx / 172, 2) * 8;

        [-1, 1].forEach(dir => {
          const x = 190 + dir * cx;
          if (p.type === 'tube') {
            svgHtml += `<rect x="${(x - p.w/2).toFixed(1)}" y="${(y - 4.2).toFixed(1)}" width="${p.w}" height="8.4" rx="3" fill="url(#ancV2Gold)" stroke="#7D5408" stroke-width="0.6"/>`;
            if (p.w >= 7) {
              svgHtml += `<line x1="${x.toFixed(1)}" y1="${(y - 3.8).toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y + 3.8).toFixed(1)}" stroke="#9E6B0C" stroke-width="0.6"/>`;
            }
          } else if (p.type === 'bead') {
            svgHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.r}" fill="url(#ancV2Bead)" stroke="rgba(0,0,0,0.18)" stroke-width="0.6"/>`;
          } else {
            svgHtml += drawFlower(x, y, p.sc, item.mid);
          }
        });
        dx = cx + half;
      }
      // Charm Hoa/Chủ đề ở chính giữa
      svgHtml += drawFlower(190, 41, 1.15, item.mid);

      root.querySelector('[data-el="vis-lbl"]').textContent = `Mix Xen Kẽ • ${item.name} (${st.bsz}mm)`;
      root.querySelector('[data-el="svg-cap"]').textContent = `Vòng Mix 24K • Chủ đề: ${curTopic.name}`;

      let warn = false, pTxt = '✓ Cân đối & Nổi bật', advice = '';
      if (st.bsz === 10) {
        warn = true; pTxt = '⚠ Hạt 10mm hơi dày';
        advice = `Với kiểu <strong>Mix Xen Kẽ nhiều charm vàng</strong>, hạt <strong>6mm hoặc 8mm</strong> sẽ hài hòa và hạn chế va đập làm móp vàng 24K tốt hơn hạt 10mm.`;
      } else if (!st.guard) {
        warn = true; pTxt = 'ℹ Nên thêm khâu đệm';
        advice = `Nên bật <strong>bi vàng / khâu đệm xen kẽ</strong> để tách các hạt đá cứng khỏi mặt charm vàng 24K.`;
      } else {
        advice = `Kiểu <strong>Mix Xen Kẽ bi/khâu vàng + ${item.name} ${st.bsz}mm</strong> tôn sáng vàng 24K cực tốt và giữ form chắc tay.`;
      }
      pill.textContent = pTxt;
      pill.classList.toggle('warn', warn);
      root.querySelector('[data-el="res-note"]').innerHTML = `${info.data.logic}<br>${advice}`;

    } else if (st.bmode === 'bead') {
      // CHẾ ĐỘ 2: VÒNG ĐÁ / NGỌC + 1 CHARM CHỦ ĐẠO
      const r = rMap[st.bsz];
      const spR = st.guard ? 4.2 : 0;
      if (st.guard) {
        svgHtml += `<circle cx="${190 - 15 - spR}" cy="41" r="${spR}" fill="url(#ancV2Spacer)" stroke="#7D5408" stroke-width="0.7"/>`;
        svgHtml += `<circle cx="${190 + 15 + spR}" cy="41" r="${spR}" fill="url(#ancV2Spacer)" stroke="#7D5408" stroke-width="0.7"/>`;
      }
      const start = 15 + (st.guard ? spR * 2 : 0) + r + 0.8;
      const step = r * 2 + 0.8;
      for (let i = 0; i < 16; i++) {
        const dx = start + i * step;
        if (dx + r > 176) break;
        const y = 41 + Math.pow(dx / 172, 2) * 8;
        svgHtml += `<circle cx="${(190 - dx).toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#ancV2Bead)" stroke="rgba(0,0,0,0.18)" stroke-width="0.6"/>`;
        svgHtml += `<circle cx="${(190 + dx).toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#ancV2Bead)" stroke="rgba(0,0,0,0.18)" stroke-width="0.6"/>`;
      }
      // Charm vàng 24K chủ đạo ở tâm
      svgHtml += `<g transform="translate(190,41)">
        <rect x="-15" y="-11" width="30" height="22" rx="10" fill="url(#ancV2Gold)" stroke="#7D5408" stroke-width="1.1"/>
        <path d="M-8 -3.5 Q0 -8 8 -3.5 M-8 2.5 Q0 7 8 2.5" stroke="#FFF6C9" stroke-width="1.3" stroke-linecap="round" fill="none"/>
        <circle cx="0" cy="-0.5" r="2.8" fill="#FFF2B2" stroke="#9B690C" stroke-width="0.8"/>
      </g>`;

      root.querySelector('[data-el="vis-lbl"]').textContent = `Vòng ${item.name} (${st.bsz}mm) + Charm 24K`;
      root.querySelector('[data-el="svg-cap"]').textContent = `Vòng Đá Phong Thủy • Chủ đề: ${curTopic.name}`;

      let warn = false, pTxt = '✓ Cân đối & An toàn', advice = '';
      if (st.bsz === 10 && st.gender === 'female') {
        warn = true; pTxt = '⚠ Hạt 10mm hơi to với tay nữ';
        advice = `Với tay nữ, hạt <strong>6mm hoặc 8mm</strong> đeo thanh thoát và tránh hạt đá nặng va đập vào charm vàng 24K.`;
      } else if (!st.guard) {
        warn = true; pTxt = 'ℹ Nên thêm khoen đệm';
        advice = `Nên chêm thêm <strong>2 bi vàng hoặc khoen đệm silicon</strong> để bảo vệ cạnh lỗ xỏ charm vàng 24K.`;
      } else {
        advice = `Tỷ lệ hạt <strong>${st.bsz}mm kèm đệm bảo vệ</strong> giúp charm 24K nổi bật rõ nét và bền dáng lâu dài.`;
      }
      pill.textContent = pTxt;
      pill.classList.toggle('warn', warn);
      root.querySelector('[data-el="res-note"]').innerHTML = `${info.data.logic}<br>${advice}`;

    } else {
      // CHẾ ĐỘ 3: TẾT DÂY CHỈ THỦ CÔNG
      const thick = st.cstyle === 'braid' ? 6.4 : 3.2;
      svgHtml += `<path d="M16 48 Q190 36 364 48" stroke="${item.hex}" stroke-width="${thick}" stroke-linecap="round" fill="none"/>`;
      if (st.cstyle === 'braid') {
        svgHtml += `<path d="M16 48 Q190 36 364 48" stroke="rgba(255,255,255,0.28)" stroke-width="4.2" stroke-dasharray="3 4" fill="none"/>`;
      }
      const knotX = st.guard ? 24 : 18;
      if (st.guard) {
        svgHtml += `<circle cx="${190 - 19}" cy="41" r="4" fill="url(#ancV2Spacer)" stroke="#7D5408" stroke-width="0.7"/>`;
        svgHtml += `<circle cx="${190 + 19}" cy="41" r="4" fill="url(#ancV2Spacer)" stroke="#7D5408" stroke-width="0.7"/>`;
      }
      svgHtml += `<rect x="${190 - knotX - 4}" y="36.5" width="5" height="9" rx="2.5" fill="${item.hex}" stroke="rgba(0,0,0,0.35)" stroke-width="0.8"/>`;
      svgHtml += `<rect x="${190 + knotX - 1}" y="36.5" width="5" height="9" rx="2.5" fill="${item.hex}" stroke="rgba(0,0,0,0.35)" stroke-width="0.8"/>`;
      svgHtml += `<g transform="translate(190,41)">
        <rect x="-15" y="-11" width="30" height="22" rx="10" fill="url(#ancV2Gold)" stroke="#7D5408" stroke-width="1.1"/>
        <path d="M-8 -3.5 Q0 -8 8 -3.5 M-8 2.5 Q0 7 8 2.5" stroke="#FFF6C9" stroke-width="1.3" stroke-linecap="round" fill="none"/>
        <circle cx="0" cy="-0.5" r="2.8" fill="#FFF2B2" stroke="#9B690C" stroke-width="0.8"/>
      </g>`;

      root.querySelector('[data-el="vis-lbl"]').textContent = `Dây ${item.name} (${st.cstyle === 'braid' ? 'Tết bện' : 'Trơn'}) + Charm`;
      root.querySelector('[data-el="svg-cap"]').textContent = `Vòng Tết Dây Chỉ • Chủ đề: ${curTopic.name}`;
      pill.textContent = '✓ Siêu nhẹ • Bền form 24K';
      pill.classList.remove('warn');

      const cordTip = st.cstyle === 'braid'
        ? `<strong>Ưu điểm:</strong> Dây bện dày có nút chặn giữ charm đứng mặt không xoay lật và bảo vệ vàng 24K tối đa.`
        : `<strong>Ưu điểm:</strong> Dây trơn mảnh nhẹ tay, rút tăng giảm linh hoạt theo mọi cỡ cổ tay (rất dễ làm quà tặng).`;
      root.querySelector('[data-el="res-note"]').innerHTML = `${info.data.logic}<br>${cordTip}`;
    }

    layer.innerHTML = svgHtml;
  }

  // Điều khiển Năm sinh (1960 - 2040)
  function setYear(v) {
    const y = Math.max(1960, Math.min(2040, v));
    st.year = y;
    yrInp.value = y;
    st.itemIdx = 0;
    renderMix(true);
  }
  root.querySelector('[data-act="yr-dec"]').addEventListener('click', () => setYear(st.year - 1));
  root.querySelector('[data-act="yr-inc"]').addEventListener('click', () => setYear(st.year + 1));
  yrInp.addEventListener('input', () => {
    const v = parseInt(yrInp.value, 10);
    if (v >= 1960 && v <= 2040) { st.year = v; st.itemIdx = 0; renderMix(true); }
  });
  yrInp.addEventListener('blur', () => {
    const v = parseInt(yrInp.value, 10);
    setYear(isNaN(v) ? 2000 : v);
  });

  root.querySelectorAll('[data-gender]').forEach(b => b.addEventListener('click', () => {
    st.gender = b.dataset.gender;
    root.querySelectorAll('[data-gender]').forEach(x => x.classList.toggle('active', x === b));
    if (st.bmode !== 'cord') {
      st.bsz = st.gender === 'male' ? 8 : 6;
      root.querySelectorAll('[data-bsz]').forEach(x => x.classList.toggle('active', parseInt(x.dataset.bsz, 10) === st.bsz));
    }
    renderMix(false);
  }));
  root.querySelectorAll('[data-bmode]').forEach(b => b.addEventListener('click', () => {
    st.bmode = b.dataset.bmode;
    st.itemIdx = 0;
    root.querySelectorAll('[data-bmode]').forEach(x => x.classList.toggle('active', x === b));
    renderMix(true);
  }));
  root.querySelectorAll('[data-bsz]').forEach(b => b.addEventListener('click', () => {
    st.bsz = parseInt(b.dataset.bsz, 10);
    root.querySelectorAll('[data-bsz]').forEach(x => x.classList.toggle('active', x === b));
    renderMix(false);
  }));
  root.querySelectorAll('[data-cst]').forEach(b => b.addEventListener('click', () => {
    st.cstyle = b.dataset.cst;
    root.querySelectorAll('[data-cst]').forEach(x => x.classList.toggle('active', x === b));
    renderMix(false);
  }));
  const guardBtn = root.querySelector('[data-el="guard-btn"]');
  guardBtn.addEventListener('click', () => {
    st.guard = !st.guard;
    guardBtn.classList.toggle('active', st.guard);
    renderMix(false);
  });

  // Sao chép cấu hình gửi nhân viên
  const copyBtn = root.querySelector('[data-el="copy-btn"]');
  copyBtn.addEventListener('click', () => {
    const info = getCanChiNapAm(st.year);
    const list = st.bmode === 'cord' ? info.data.cords : info.data.beads;
    const item = list[st.itemIdx] || list[0];
    const topic = TOPICS.find(t => t.id === st.topicId) || TOPICS[0];
    const gTxt = st.gender === 'female' ? 'Nữ' : 'Nam';
    const modeName = st.bmode === 'mix' ? 'Vòng Mix Xen Kẽ' : (st.bmode === 'bead' ? 'Vòng Đá/Ngọc' : 'Tết Dây Chỉ');
    const detail = st.bmode === 'cord'
      ? `${modeName} màu ${item.name} (${st.cstyle === 'braid' ? 'dây bện' : 'dây trơn'})${st.guard ? ' + bi vàng chốt cạnh' : ''}`
      : `${modeName} • ${item.name} ${st.bsz}mm${st.guard ? ' + chêm bi/khâu đệm bảo vệ' : ''}`;
    const text = `Tư vấn phối Vòng Charm 24K | ${gTxt} ${st.year} (${info.canChi} - ${info.data.name} / ${info.napAm}) | Chủ đề: ${topic.name} | Phối: ${detail}`;

    function done() {
      copyBtn.textContent = '✓ Đã sao chép! Dán vào khung chat gửi nhân viên';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = '📋 Sao chép cấu hình gửi nhân viên tết vòng';
        copyBtn.classList.remove('copied');
      }, 2400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else { fallbackCopy(text, done); }
  });

  function fallbackCopy(str, cb) {
    const ta = document.createElement('textarea');
    ta.value = str; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); cb();
  }

  // ==================== 6. LOGIC TAB 2: 13 CHỦ ĐỀ & 5 MỤC ĐÍCH ĐEO ====================
  let tpState = { goal: 'wealth', id: 'tailoc' };

  function renderTab2() {
    root.querySelectorAll('.goal-btn').forEach(b => b.classList.toggle('active', b.dataset.goal === tpState.goal));
    const inGoal = TOPICS.filter(t => t.goal === tpState.goal);
    if (!inGoal.some(t => t.id === tpState.id)) tpState.id = inGoal[0].id;

    root.querySelector('[data-el="cat-pills"]').innerHTML = inGoal.map(t =>
      `<button type="button" class="cat-pill ${t.id === tpState.id ? 'active' : ''}" data-tpid="${t.id}">${t.name}</button>`
    ).join('');
    root.querySelectorAll('.cat-pill').forEach(b => b.addEventListener('click', () => {
      tpState.id = b.dataset.tpid;
      renderTab2();
    }));

    const cur = TOPICS.find(t => t.id === tpState.id) || TOPICS[0];
    root.querySelector('[data-el="tp-ico"]').innerHTML = cur.ico;
    root.querySelector('[data-el="tp-title"]').textContent = cur.name;
    root.querySelector('[data-el="tp-sub"]').textContent = cur.sub;
    root.querySelector('[data-el="tp-items"]').textContent = cur.items;
    root.querySelector('[data-el="tp-pair"]').innerHTML = cur.pair;
    root.querySelector('[data-el="tp-tip"]').innerHTML = cur.tip;

    root.querySelector('[data-el="all13-wrap"]').innerHTML = TOPICS.map(t =>
      `<button type="button" class="mini-tag ${t.id === tpState.id ? 'active' : ''}" data-allid="${t.id}">${t.name}</button>`
    ).join('');
    root.querySelectorAll('.mini-tag').forEach(b => b.addEventListener('click', () => {
      const found = TOPICS.find(x => x.id === b.dataset.allid);
      if (found) { tpState.goal = found.goal; tpState.id = found.id; renderTab2(); }
    }));
  }

  root.querySelectorAll('.goal-btn').forEach(b => b.addEventListener('click', () => {
    tpState.goal = b.dataset.goal;
    renderTab2();
  }));

  // Áp dụng chủ đề từ Tab 2 sang Tab 1 (tự chuyển kiểu vòng đẹp nhất)
  root.querySelector('[data-el="apply-topic"]').addEventListener('click', () => {
    const cur = TOPICS.find(t => t.id === tpState.id) || TOPICS[0];
    st.topicId = cur.id;
    st.bmode = cur.recMode;
    st.itemIdx = 0;
    root.querySelectorAll('[data-bmode]').forEach(x => x.classList.toggle('active', x.dataset.bmode === st.bmode));
    renderThemeStrip();
    renderMix(true);
    switchTab('mix');
    // Cuộn chip chủ đề đang chọn vào tầm nhìn
    const activeChip = themeStrip.querySelector('.th-chip.active');
    if (activeChip && activeChip.scrollIntoView) {
      activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });

  renderThemeStrip();
  renderMix(true);
  renderTab2();
})();
  };
  return { HTML_MAP, INIT_MAP };
})();