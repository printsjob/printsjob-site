/* PrintsJob Shared Layout: Header, Footer, Ctrl+K Search, Telegram Theme Toggle & Cursor Glow */
(function () {
  const SEARCH_ITEMS = [
    { title: "Space Heater Electricity Cost Calculator (US & UK)", url: "/calculators/space-heater-electricity-cost", tag: "Energy Calculator" },
    { title: "Dehumidifier vs. Tumble Dryer Running Cost", url: "/calculators/dehumidifier-vs-tumble-dryer-cost", tag: "Energy Calculator" },
    { title: "URL Encoder & Decoder", url: "/url-encode-decode", tag: "Web Tool" },
    { title: "Resume Maker", url: "/resume-maker", tag: "PDF & Docs" },
    { title: "Merge PDF", url: "/merge-pdf", tag: "PDF & Docs" },
    { title: "Split PDF", url: "/split-pdf", tag: "PDF & Docs" },
    { title: "Image to PDF", url: "/image-to-pdf", tag: "PDF & Docs" },
    { title: "Resize Image", url: "/resize-image", tag: "Image Tool" },
    { title: "Compress Image", url: "/compress-image", tag: "Image Tool" },
    { title: "Image Converter", url: "/image-converter", tag: "Image Tool" },
    { title: "Image Editor", url: "/image-editor", tag: "Image Tool" },
    { title: "Word Counter", url: "/word-counter", tag: "Text Tool" },
    { title: "Text Compare", url: "/text-compare", tag: "Text Tool" },
    { title: "QR Code Generator", url: "/qr-code-generator", tag: "Web Tool" },
    { title: "Unit Converter", url: "/unit-converter", tag: "Web Tool" },
    { title: "All Utility Tools Directory", url: "/tools", tag: "Directory" }
  ];

  const LOGO_SVG =
    '<svg class="brand-svg" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<rect width="36" height="36" rx="10" fill="#111317"/>' +
    '<rect x="8" y="8" width="9" height="9" rx="2.5" fill="#A3E635"/>' +
    '<rect x="19" y="8" width="9" height="9" rx="2.5" fill="#FFFFFF" fill-opacity="0.92"/>' +
    '<rect x="8" y="19" width="9" height="9" rx="2.5" fill="#10B981"/>' +
    '<rect x="19" y="19" width="9" height="9" rx="4.5" fill="#FFFFFF" fill-opacity="0.28"/>' +
    '</svg>';

  const path = window.location.pathname || "/";
  const isCalc = path.indexOf("/calculators") === 0;
  const isTools = path.indexOf("/tools") === 0 || path.indexOf("/url-encode-decode") === 0;
  const isAbout = path.indexOf("/about") === 0;

  /* 1. Inject Scroll Progress Bar & Cursor Aura */
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progressBar);

  const aura = document.createElement("div");
  aura.className = "cursor-aura";
  aura.setAttribute("aria-hidden", "true");
  document.body.prepend(aura);

  /* 2. Inject Shared Header */
  const headerSlot = document.getElementById("site-header-slot");
  if (headerSlot) {
    headerSlot.innerHTML =
      '<header class="site-header">' +
        '<div class="nav-inner">' +
          '<a class="brand-link" href="/" aria-label="PrintsJob Home">' +
            LOGO_SVG +
            '<span class="brand-text">PrintsJob</span>' +
          '</a>' +
          '<nav class="nav-links" aria-label="Main navigation">' +
            '<a href="/#calculators" class="' + (isCalc ? "active" : "") + '">Calculators</a>' +
            '<a href="/#tools" class="' + (isTools ? "active" : "") + '">Utility Tools</a>' +
            '<a href="/tools">All Tools</a>' +
            '<a href="/about" class="' + (isAbout ? "active" : "") + '">About</a>' +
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
          '<a href="/#calculators">Energy Calculators</a>' +
          '<a href="/#tools">Utility Tools</a>' +
          '<a href="/tools">All Tools Directory</a>' +
          '<a href="/url-encode-decode">URL Encoder / Decoder</a>' +
          '<a href="/about">About PrintsJob</a>' +
          '<a href="/contact">Contact</a>' +
        '</div>' +
      '</header>';
  }

  /* 3. Inject Shared Footer */
  const footerSlot = document.getElementById("site-footer-slot");
  if (footerSlot) {
    footerSlot.innerHTML =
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
              '<h4>Energy Calculators</h4>' +
              '<ul>' +
                '<li><a href="/calculators/space-heater-electricity-cost">Space Heater Cost (US &amp; UK)</a></li>' +
                '<li><a href="/calculators/dehumidifier-vs-tumble-dryer-cost">Dehumidifier vs. Tumble Dryer</a></li>' +
                '<li><a href="/#calculators">More Power Tools</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Popular Utilities</h4>' +
              '<ul>' +
                '<li><a href="/tools">All Utility Tools</a></li>' +
                '<li><a href="/url-encode-decode">URL Encoder / Decoder</a></li>' +
                '<li><a href="/resume-maker">Resume Maker</a></li>' +
                '<li><a href="/merge-pdf">Merge PDF</a></li>' +
                '<li><a href="/resize-image">Resize Image</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Company &amp; Legal</h4>' +
              '<ul>' +
                '<li><a href="/about">About</a></li>' +
                '<li><a href="/contact">Contact</a></li>' +
                '<li><a href="/privacy-policy">Privacy Policy</a></li>' +
                '<li><a href="/terms-of-use">Terms of Use</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026–2027 PrintsJob. All rights reserved.</span>' +
            '<span>Fast, free &amp; browser-native tools.</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* 4. Inject Command Search Modal (Ctrl + K) */
  const modalWrap = document.createElement("div");
  modalWrap.className = "cmd-backdrop";
  modalWrap.id = "pjCmdBackdrop";
  modalWrap.setAttribute("role", "dialog");
  modalWrap.setAttribute("aria-modal", "true");
  modalWrap.setAttribute("aria-label", "Search PrintsJob tools");
  modalWrap.innerHTML =
    '<div class="cmd-box">' +
      '<div class="cmd-input-wrap">' +
        '<span aria-hidden="true">&#128269;</span>' +
        '<input type="text" class="cmd-input" id="pjCmdInput" placeholder="Search calculators or tools (e.g., heater, dryer, PDF, URL)..." autocomplete="off" />' +
        '<button type="button" class="kbd" id="pjCloseSearch" style="cursor:pointer;">ESC</button>' +
      '</div>' +
      '<div class="cmd-list" id="pjCmdList"></div>' +
    '</div>';
  document.body.appendChild(modalWrap);

  /* 5. Wire Up Search */
  const cmdInput = document.getElementById("pjCmdInput");
  const cmdList = document.getElementById("pjCmdList");
  function renderSearch(q) {
    const query = q.trim().toLowerCase();
    const hits = SEARCH_ITEMS.filter(function (i) {
      return i.title.toLowerCase().indexOf(query) !== -1 || i.tag.toLowerCase().indexOf(query) !== -1;
    });
    if (!hits.length) {
      cmdList.innerHTML = '<div class="cmd-empty">No matching tools found.</div>';
      return;
    }
    cmdList.innerHTML = hits.map(function (i) {
      return '<a class="cmd-item" href="' + i.url + '"><span>' + i.title + '</span><span class="cmd-tag">' + i.tag + '</span></a>';
    }).join("");
  }
  function openSearch() {
    modalWrap.classList.add("open");
    cmdInput.value = "";
    renderSearch("");
    setTimeout(function () { cmdInput.focus(); }, 40);
  }
  function closeSearch() { modalWrap.classList.remove("open"); }

  const openBtn = document.getElementById("pjOpenSearch");
  if (openBtn) openBtn.addEventListener("click", openSearch);
  document.getElementById("pjCloseSearch").addEventListener("click", closeSearch);
  modalWrap.addEventListener("click", function (e) { if (e.target === modalWrap) closeSearch(); });
  cmdInput.addEventListener("input", function (e) { renderSearch(e.target.value); });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  /* 6. Wire Up Mobile Menu */
  const menuBtn = document.getElementById("pjMenuToggle");
  const drawer = document.getElementById("pjMobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 7. Wire Up Telegram Circular Light / Dark Toggle */
  const themeBtn = document.getElementById("pjThemeToggle");
  function applyTheme(next) {
    if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("pj_theme", next); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || reduced) { applyTheme(next); return; }
      const r = themeBtn.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const maxR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = document.startViewTransition(function () { applyTheme(next); });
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
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + "%" : "0%";
  }, { passive: true });

  /* 9. Desktop Smooth Circular Cursor Glow */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let tx = -500, ty = -500, cx = -500, cy = -500, active = false;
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
})();
