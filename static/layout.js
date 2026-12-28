/* PrintsJob Shared Layout: GA4 + Events, Auto Tab Logo, Fixed Sticky Header, Footer, Ctrl+K Search, Theme Toggle & Cursor Glow */
(function () {
  /* -1. Google Analytics 4 (Safe Single-Load Guard) */
  var GA4_ID = "G-8R7SHTW8JZ";
  if (!window.gtag && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);

    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    document.head.appendChild(gaScript);
  }

  var SEARCH_ITEMS = [
    { title: "All 12 Home Energy Calculators Hub", url: "/calculators/", tag: "Hub" },
    { title: "Space Heater Electricity Cost Calculator (US & UK)", url: "/calculators/space-heater-electricity-cost/", tag: "Heating" },
    { title: "Solar Panel & Battery Payback Calculator (2027)", url: "/calculators/solar-panel-payback-calculator/", tag: "EV & Solar" },
    { title: "Portable Power Station Size & Runtime Calculator", url: "/calculators/portable-power-station-calculator/", tag: "Backup Power" },
    { title: "EV Home Charging Cost Calculator (US & UK)", url: "/calculators/ev-home-charging-cost/", tag: "EV & Solar" },
    { title: "Heat Pump vs. Gas Boiler & Furnace Cost Calculator", url: "/calculators/heat-pump-vs-gas-boiler-cost/", tag: "Heating" },
    { title: "Dehumidifier vs. Tumble Dryer Running Cost", url: "/calculators/dehumidifier-vs-tumble-dryer-cost/", tag: "Appliances" },
    { title: "CPAP Battery Backup Runtime Calculator", url: "/calculators/cpap-battery-backup-calculator/", tag: "Backup Power" },
    { title: "Starlink Mini Battery & Power Bank Calculator", url: "/calculators/starlink-mini-battery-calculator/", tag: "Backup Power" },
    { title: "Air Fryer vs. Electric Oven Cost Calculator", url: "/calculators/air-fryer-vs-oven-cost/", tag: "Appliances" },
    { title: "Electric Blanket vs. Space Heater Overnight Cost", url: "/calculators/electric-blanket-vs-space-heater-cost/", tag: "Heating" },
    { title: "Hot Tub & Swim Spa Electricity Cost Calculator", url: "/calculators/hot-tub-electricity-cost/", tag: "Heating" },
    { title: "Refrigerator & Freezer Cost + Blackout Calculator", url: "/calculators/refrigerator-electricity-cost/", tag: "Appliances" },
    { title: "Compress PDF (No Upload, Exact Target KB)", url: "/tools/compress-pdf/", tag: "PDF & Docs" },
    { title: "Merge PDF Files Online", url: "/tools/merge-pdf/", tag: "PDF & Docs" },
    { title: "Split PDF (Visual, Ranges & Every N Pages)", url: "/tools/split-pdf/", tag: "PDF & Docs" },
    { title: "Image to PDF Converter", url: "/tools/image-to-pdf/", tag: "PDF & Docs" },
    { title: "Free ATS Resume Maker", url: "/tools/resume-maker/", tag: "PDF & Docs" },
    { title: "Resize Image (Pixels, cm, mm, DPI & KB)", url: "/tools/resize-image/", tag: "Image Tool" },
    { title: "Compress Image (Target KB & PNG Quantizer)", url: "/tools/compress-image/", tag: "Image Tool" },
    { title: "Image Converter (HEIC, AVIF, WebP, PNG, JPG, ICO)", url: "/tools/image-converter/", tag: "Image Tool" },
    { title: "Online Image Editor (Layers, Crop & Redact)", url: "/tools/image-editor/", tag: "Image Tool" },
    { title: "URL Encoder, Decoder & Query Inspector", url: "/tools/url-encode-decode/", tag: "Web Tool" },
    { title: "Word Counter & SEO Keyword Density Analyzer", url: "/tools/word-counter/", tag: "Text Tool" },
    { title: "Static QR Code Generator (SVG, PNG, WiFi & UPI)", url: "/tools/qr-code-generator/", tag: "Web Tool" },
    { title: "Universal Unit Converter (12 NIST Categories)", url: "/tools/unit-converter/", tag: "Web Tool" },
    { title: "All 13 Utility Tools Directory", url: "/tools/", tag: "Directory" }
  ];

  var LOGO_SVG =
    '<svg class="brand-svg" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<rect width="36" height="36" rx="10" fill="#111317"/>' +
    '<rect x="8" y="8" width="9" height="9" rx="2.5" fill="#A3E635"/>' +
    '<rect x="19" y="8" width="9" height="9" rx="2.5" fill="#FFFFFF" fill-opacity="0.92"/>' +
    '<rect x="8" y="19" width="9" height="9" rx="2.5" fill="#10B981"/>' +
    '<rect x="19" y="19" width="9" height="9" rx="4.5" fill="#FFFFFF" fill-opacity="0.28"/>' +
    '</svg>';

  /* 0. Inject Brand Logo into Browser Tabs (unless page declares data-custom-favicon="true") */
  if (!document.querySelector('link[data-custom-favicon="true"]')) {
    var FAVICON_SVG =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36">' +
      '<rect width="36" height="36" rx="10" fill="#111317"/>' +
      '<rect x="8" y="8" width="9" height="9" rx="2.5" fill="#A3E635"/>' +
      '<rect x="19" y="8" width="9" height="9" rx="2.5" fill="#FFFFFF" fill-opacity="0.92"/>' +
      '<rect x="8" y="19" width="9" height="9" rx="2.5" fill="#10B981"/>' +
      '<rect x="19" y="19" width="9" height="9" rx="4.5" fill="#FFFFFF" fill-opacity="0.28"/>' +
      '</svg>';

    document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    var favLink = document.createElement("link");
    favLink.rel = "icon";
    favLink.type = "image/svg+xml";
    favLink.href = "data:image/svg+xml," + encodeURIComponent(FAVICON_SVG);
    document.head.appendChild(favLink);
  }

  var path = window.location.pathname || "/";
  var isHome = path === "/" || path === "/index.html";
  var isCalc = path.indexOf("/calculators") === 0;
  var isTools = path.indexOf("/tools") === 0;
  var isAbout = path.indexOf("/about") === 0;

  /* 1. Scroll Progress Bar & Cursor Aura */
  var progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progressBar);

  var aura = document.createElement("div");
  aura.className = "cursor-aura";
  aura.setAttribute("aria-hidden", "true");
  document.body.prepend(aura);

  /* 2. Replace Header Slot with Direct <header> so Sticky Works on Scroll */
  var headerSlot = document.getElementById("site-header-slot");
  if (headerSlot) {
    headerSlot.outerHTML =
      '<header class="site-header" id="pjSiteHeader" style="position:sticky;top:0;z-index:50;">' +
        '<div class="nav-inner">' +
          '<a class="brand-link" href="/" aria-label="PrintsJob Home">' +
            LOGO_SVG +
            '<span class="brand-text">PrintsJob</span>' +
          '</a>' +
          '<nav class="nav-links" aria-label="Main navigation">' +
            '<a href="/" class="' + (isHome ? "active" : "") + '">Home</a>' +
            '<a href="/calculators/" class="' + (isCalc ? "active" : "") + '">Calculators</a>' +
            '<a href="/tools/" class="' + (isTools ? "active" : "") + '">Utility Tools</a>' +
            '<a href="/about/" class="' + (isAbout ? "active" : "") + '">About</a>' +
          '</nav>' +
          '<div class="nav-actions">' +
            '<button type="button" class="search-trigger" id="pjOpenSearch" aria-label="Search tools and calculators">' +
              '<span>Search...</span>' +
              '<kbd class="kbd">Ctrl K</kbd>' +
            '</button>' +
            '<button type="button" class="theme-toggle" id="pjThemeToggle" aria-label="Switch light or dark theme" title="Switch theme">' +
              '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
              '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' +
            '</button>' +
            '<button type="button" class="menu-btn" id="pjMenuToggle" aria-label="Toggle menu" aria-expanded="false">&#9776;</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-drawer" id="pjMobileDrawer">' +
          '<a href="/calculators/">All 12 Energy Calculators</a>' +
          '<a href="/tools/">All 13 Utility Tools</a>' +
          '<a href="/tools/compress-pdf/">Compress PDF</a>' +
          '<a href="/tools/merge-pdf/">Merge PDF</a>' +
          '<a href="/tools/resume-maker/">ATS Resume Maker</a>' +
          '<a href="/about/">About &amp; Methodology</a>' +
          '<a href="/contact/">Contact</a>' +
        '</div>' +
      '</header>';
  }

  /* 3. Replace Footer Slot with Direct <footer> */
  var footerSlot = document.getElementById("site-footer-slot");
  if (footerSlot) {
    footerSlot.outerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a class="footer-brand" href="/">' +
                LOGO_SVG.replace('fill="#111317"', 'fill="#1C222D"') +
                '<span>PrintsJob</span>' +
              '</a>' +
              '<p class="footer-desc">Independent US &amp; UK home energy calculators and fast, privacy-first browser utilities. Built to work instantly with zero logins.</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Top Energy Calculators</h4>' +
              '<ul>' +
                '<li><a href="/calculators/space-heater-electricity-cost/">Space Heater Cost (US &amp; UK)</a></li>' +
                '<li><a href="/calculators/portable-power-station-calculator/">Portable Power Station Sizer</a></li>' +
                '<li><a href="/calculators/ev-home-charging-cost/">EV Home Charging Cost</a></li>' +
                '<li><a href="/calculators/heat-pump-vs-gas-boiler-cost/">Heat Pump vs. Gas Boiler</a></li>' +
                '<li><a href="/calculators/solar-panel-payback-calculator/">Solar Panel &amp; Battery Payback</a></li>' +
                '<li><a href="/calculators/">View All 12 Calculators &rarr;</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Popular Utilities</h4>' +
              '<ul>' +
                '<li><a href="/tools/compress-pdf/">Compress PDF</a></li>' +
                '<li><a href="/tools/merge-pdf/">Merge PDF</a></li>' +
                '<li><a href="/tools/split-pdf/">Split PDF</a></li>' +
                '<li><a href="/tools/resume-maker/">ATS Resume Maker</a></li>' +
                '<li><a href="/tools/compress-image/">Compress Image</a></li>' +
                '<li><a href="/tools/">View All 13 Tools &rarr;</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Company &amp; Legal</h4>' +
              '<ul>' +
                '<li><a href="/about/">About &amp; Methodology</a></li>' +
                '<li><a href="/contact/">Contact</a></li>' +
                '<li><a href="/privacy-policy/">Privacy Policy</a></li>' +
                '<li><a href="/terms-of-use/">Terms of Use</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026-2027 PrintsJob. All rights reserved.</span>' +
            '<span>Fast, free &amp; browser-native tools.</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* 4. Command Search Modal (Ctrl + K) */
  var modalWrap = document.createElement("div");
  modalWrap.className = "cmd-backdrop";
  modalWrap.id = "pjCmdBackdrop";
  modalWrap.setAttribute("role", "dialog");
  modalWrap.setAttribute("aria-modal", "true");
  modalWrap.setAttribute("aria-label", "Search PrintsJob tools");
  modalWrap.innerHTML =
    '<div class="cmd-box">' +
      '<div class="cmd-input-wrap">' +
        '<span aria-hidden="true">&#128269;</span>' +
        '<input type="text" class="cmd-input" id="pjCmdInput" placeholder="Search 12 calculators or 13 utility tools (e.g., solar, EV, compress PDF, QR)..." autocomplete="off" />' +
        '<button type="button" class="kbd" id="pjCloseSearch" style="cursor:pointer;">ESC</button>' +
      '</div>' +
      '<div class="cmd-list" id="pjCmdList"></div>' +
    '</div>';
  document.body.appendChild(modalWrap);

  /* 5. Wire Up Search + GA4 Search Tracking */
  var cmdInput = document.getElementById("pjCmdInput");
  var cmdList = document.getElementById("pjCmdList");
  function renderSearch(q) {
    var query = q.trim().toLowerCase();
    var hits = SEARCH_ITEMS.filter(function (i) {
      return i.title.toLowerCase().indexOf(query) !== -1 || i.tag.toLowerCase().indexOf(query) !== -1;
    });
    if (!hits.length) {
      cmdList.innerHTML = '<div class="cmd-empty">No matching tools found.</div>';
      return;
    }
    cmdList.innerHTML = hits.map(function (i) {
      return '<a class="cmd-item" href="' + i.url + '" data-tool-title="' + i.title.replace(/"/g, "&quot;") + '"><span>' + i.title + '</span><span class="cmd-tag">' + i.tag + '</span></a>';
    }).join("");
  }
  function openSearch() {
    modalWrap.classList.add("open");
    cmdInput.value = "";
    renderSearch("");
    setTimeout(function () { cmdInput.focus(); }, 40);
  }
  function closeSearch() { modalWrap.classList.remove("open"); }

  var openBtn = document.getElementById("pjOpenSearch");
  if (openBtn) openBtn.addEventListener("click", openSearch);
  document.getElementById("pjCloseSearch").addEventListener("click", closeSearch);
  modalWrap.addEventListener("click", function (e) { if (e.target === modalWrap) closeSearch(); });
  cmdInput.addEventListener("input", function (e) { renderSearch(e.target.value); });
  cmdList.addEventListener("click", function (e) {
    var item = e.target.closest(".cmd-item");
    if (item && typeof window.gtag === "function") {
      window.gtag("event", "tool_search_select", {
        search_term: (cmdInput.value || "").trim().slice(0, 60),
        selected_tool: item.getAttribute("data-tool-title") || item.getAttribute("href")
      });
    }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  /* 6. Wire Up Mobile Menu */
  var menuBtn = document.getElementById("pjMenuToggle");
  var drawer = document.getElementById("pjMobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 7. Telegram-Style Circular Light / Dark Toggle */
  var themeBtn = document.getElementById("pjThemeToggle");
  function applyTheme(next) {
    if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("pj_theme", next); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = isDark ? "light" : "dark";
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduced) { applyTheme(next); return; }
      var r = themeBtn.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var maxR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      var t = document.startViewTransition(function () { applyTheme(next); });
      t.ready.then(function () {
        document.documentElement.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + maxR + "px at " + x + "px " + y + "px)"] },
          { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
    });
  }

  /* 8. Scroll Progress Bar */
  window.addEventListener("scroll", function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + "%" : "0%";
  }, { passive: true });

  /* 9. Desktop Smooth Circular Cursor Glow */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var tx = -500, ty = -500, cx = -500, cy = -500, active = false;
    function loop() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      aura.style.transform = "translate3d(" + (cx - 220) + "px," + (cy - 220) + "px,0)";
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) requestAnimationFrame(loop);
      else active = false;
    }
    document.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      aura.style.opacity = "1";
      if (!active) { active = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { aura.style.opacity = "0"; });
  }

  /* 10. Auto-Load Universal Calculator Growth Engine on All Individual Calculator Pages */
  if (isCalc && path !== "/calculators/" && path !== "/calculators/index.html") {
    var ck = document.createElement("script");
    ck.src = "/static/calc-kit.js";
    ck.defer = true;
    document.body.appendChild(ck);
  }

  /* 11. Lightweight GA4 Engagement Events (1x Calculator Interaction + Print PDF) */
  var mainEl = document.querySelector("main");
  if (mainEl && (isCalc || isHome)) {
    var calcTracked = false;
    function trackFirstCalcUse(e) {
      if (calcTracked || typeof window.gtag !== "function") return;
      var t = e.target;
      if (!t || (!t.matches("input, select, .tab-btn, .mini-chip, .filter-btn, .preset-chip, .st-chip") && !t.closest(".toggle-card"))) return;
      calcTracked = true;
      window.gtag("event", "calculator_interaction", {
        calculator_path: path,
        control_id: t.id || t.tagName.toLowerCase()
      });
    }
    mainEl.addEventListener("change", trackFirstCalcUse, { passive: true });
    mainEl.addEventListener("click", trackFirstCalcUse, { passive: true });
  }

  window.addEventListener("beforeprint", function () {
    if (typeof window.gtag === "function") {
      window.gtag("event", "print_pdf", { page_path: path });
    }
  });
})();
