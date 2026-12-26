/* PrintsJob Universal Calculator Growth Engine (Share URLs, Summary Copy, Safe Embed, Central Affiliate Gear & GA4 Events) */
(function () {
  var path = window.location.pathname || "/";
  if (path.indexOf("/calculators/") !== 0 || path === "/calculators/" || path === "/calculators/index.html") {
    return;
  }

  var slug = path.replace(/^\/calculators\//, "").replace(/\/.*$/, "");

  /* =========================================================================
     CENTRAL MONETIZATION & AFFILIATE CONFIG (EDIT ONLY HERE FOR ALL 12 TOOLS)
     Flip SHOW_GEAR_MODULE to true once you paste approved merchant URLs below.
     ========================================================================= */
  var SHOW_GEAR_MODULE = false;

  var GEAR_CONFIG = {
    "portable-power-station-calculator": {
      heading: "Power Stations Matched to Common Backup Loads",
      sub: "All models below use long-life LiFePO4 battery cells. Pick the Wh tier that covers your calculated daily demand plus 20% headroom.",
      items: [
        { tier: "~300Wh Ultra-Portable", name: "EcoFlow RIVER 3 / Jackery 300 Plus", specs: "245-288Wh LiFePO4 | Routers, laptops, phones, 1 night DC CPAP", merchant: "Check Price", url: "" },
        { tier: "~1,000Wh All-Rounder", name: "EcoFlow DELTA 3 / Jackery 1000 v2", specs: "1,024-1,070Wh LiFePO4 | 1,500-1,800W AC | Overnight fridge or weekend camp", merchant: "Check Price", url: "" },
        { tier: "~2,000Wh Home & RV", name: "BLUETTI AC200L / EcoFlow DELTA 2 Max", specs: "2,048Wh LiFePO4 | 2,400W AC | Multi-day fridge, sump pump & heavy loads", merchant: "Check Price", url: "" }
      ]
    },
    "cpap-battery-backup-calculator": {
      heading: "Travel & Outage CPAP Backup Gear",
      sub: "Using a dedicated 12V/24V DC converter cable skips the AC inverter and typically extends CPAP battery runtime by 40% to 100%.",
      items: [
        { tier: "FAA Flight Safe (<100Wh)", name: "99Wh Dedicated CPAP Travel Battery", specs: "Under 100Wh FAA carry-on limit | 1 to 2 nights with humidifier off", merchant: "Check Price", url: "" },
        { tier: "2-3 Nights Outage (~300Wh)", name: "300Wh LiFePO4 Power Station", specs: "Anker SOLIX C300 / Jackery 300 Plus | Quiet bedside blackout backup", merchant: "Check Price", url: "" },
        { tier: "Essential Efficiency Cable", name: "12V/24V DC CPAP Converter Cable", specs: "Match exact model: AirSense 11 (24V), AirSense 10 (24V), or DreamStation", merchant: "Check Price", url: "" }
      ]
    },
    "starlink-mini-battery-calculator": {
      heading: "Starlink Mini Off-Grid Power Essentials",
      sub: "Make sure any USB-C power bank supports a sustained 100W (20V/5A) USB-C PD output port so Starlink Mini boots reliably.",
      items: [
        { tier: "Ultra-Light (2-3 hrs)", name: "100W USB-C PD Power Bank (25,000mAh+)", specs: "90-99Wh flight-legal | Must support 20V/5A PD output", merchant: "Check Price", url: "" },
        { tier: "Full Workday (8-12 hrs)", name: "300Wh LiFePO4 Portable Station", specs: "Built-in 100W-140W USB-C PD port | Zero AC inverter waste", merchant: "Check Price", url: "" },
        { tier: "Direct DC Cable", name: "Waterproof USB-C to Starlink Mini DC Cable", specs: "20V/5A 100W PD rated barrel cable for power banks & 12V/24V vehicles", merchant: "Check Price", url: "" }
      ]
    },
    "space-heater-electricity-cost": {
      heading: "Tools to Cut Winter Space Heating Bills",
      sub: "Measure your heater's real thermostat duty cycle or switch overnight bedroom heat to a 100W electric throw.",
      items: [
        { tier: "Measure Exact kWh", name: "Plug-In Energy Usage Monitor (US / UK)", specs: "Shows live watts, 24h kWh & exact thermostat cycling cost", merchant: "Check Price", url: "" },
        { tier: "95% Lower Sleep Cost", name: "Low-Wattage Heated Throw / Blanket", specs: "50W-100W vs. 1,500W heater | Costs pennies per night", merchant: "Check Price", url: "" }
      ]
    },
    "dehumidifier-vs-tumble-dryer-cost": {
      heading: "Low-Energy Indoor Laundry Drying Gear",
      sub: "Compressor models with a dedicated Laundry Mode and hygrometer shutoff deliver the lowest cost per load inside heated rooms.",
      items: [
        { tier: "Flats & 1-2 Beds (200W)", name: "12L Low-Energy Compressor Dehumidifier", specs: "Low hourly draw | Stops window condensation & damp", merchant: "Check Price", url: "" },
        { tier: "Family Loads (280W)", name: "20L Compressor Dehumidifier (Laundry Mode)", specs: "Handles 1 to 2 airers together | Built-in digital hygrometer", merchant: "Check Price", url: "" }
      ]
    }
  };

  /* 1. Inject Compact Scoped Styles Using Existing Site CSS Variables */
  var style = document.createElement("style");
  style.id = "pjCalcKitStyles";
  style.textContent =
    ".pj-action-row{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-top:10px;}" +
    "@media(max-width:480px){.pj-action-row{grid-template-columns:1fr 1fr;}.pj-embed-btn{grid-column:1/-1;}}" +
    ".pj-act-btn{padding:9px 11px;border-radius:10px;border:1px solid rgba(255,255,255,0.18);background:rgba(255,255,255,0.08);color:#fff;font-size:0.8rem;font-weight:700;cursor:pointer;text-align:center;transition:background 0.16s,border-color 0.16s;}" +
    ".pj-act-btn:hover{background:rgba(255,255,255,0.15);border-color:rgba(163,230,53,0.6);}" +
    ".pj-act-btn.copied{background:rgba(163,230,53,0.22);border-color:#A3E635;color:#A3E635;}" +
    ".pj-gear-wrap{margin-top:24px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:22px;box-shadow:var(--shadow-sm);}" +
    ".pj-gear-head h2{font-size:1.2rem;margin:0 0 4px;}" +
    ".pj-gear-head p{font-size:0.88rem;color:var(--muted);margin:0 0 10px;}" +
    ".pj-ftc-note{font-size:0.78rem;color:var(--muted);background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:8px 11px;margin-bottom:14px;}" +
    ".pj-gear-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;}" +
    "@media(max-width:820px){.pj-gear-grid{grid-template-columns:1fr;}}" +
    ".pj-gear-card{border:1px solid var(--border);border-radius:12px;padding:15px;background:var(--bg);display:flex;flex-direction:column;justify-content:space-between;gap:10px;}" +
    ".pj-gear-tier{font-size:0.72rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);}" +
    ".pj-gear-card h3{font-size:0.96rem;margin:4px 0 5px;line-height:1.3;}" +
    ".pj-gear-card p{font-size:0.82rem;color:var(--muted);margin:0;line-height:1.45;}" +
    ".pj-gear-cta{display:inline-block;text-align:center;padding:8px 12px;border-radius:8px;background:var(--text);color:var(--bg);font-size:0.82rem;font-weight:700;text-decoration:none;}" +
    ".pj-gear-cta:hover{opacity:0.9;}" +
    ".pj-modal-bg{position:fixed;inset:0;background:rgba(11,14,20,0.72);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:18px;z-index:200;}" +
    ".pj-modal-bg.open{display:flex;}" +
    ".pj-modal{background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:16px;max-width:560px;width:100%;padding:22px;box-shadow:0 24px 48px rgba(0,0,0,0.28);}" +
    ".pj-modal-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}" +
    ".pj-modal-top h3{margin:0;font-size:1.1rem;}" +
    ".pj-modal-close{background:var(--surface-soft);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:4px 10px;font-weight:700;cursor:pointer;}" +
    ".pj-modal p{font-size:0.86rem;color:var(--muted);margin:0 0 10px;}" +
    ".pj-embed-code{width:100%;min-height:118px;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--bg);color:var(--text);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:0.78rem;resize:vertical;margin-bottom:12px;}" +
    ".pj-embed-mode #pjSiteHeader,.pj-embed-mode .site-footer,.pj-embed-mode .related-strip,.pj-embed-mode .related-bar,.pj-embed-mode .content-card,.pj-embed-mode .pj-gear-wrap,.pj-embed-mode .pj-embed-btn,.pj-embed-mode .scroll-progress{display:none!important;}" +
    ".pj-embed-mode .calc-page{padding:14px 0 18px!important;}" +
    ".pj-embed-credit{text-align:center;font-size:0.78rem;color:var(--muted);padding:10px 0 4px;}" +
    ".pj-embed-credit a{color:var(--accent);font-weight:700;text-decoration:none;}" +
    "@media print{.pj-action-row,.pj-gear-wrap,.pj-modal-bg{display:none!important;}}";
  document.head.appendChild(style);

  /* Helper: Safe GA4 Event Wrapper */
  function track(eventName, params) {
    if (typeof window.gtag === "function") {
      params = params || {};
      params.calculator_slug = slug;
      window.gtag("event", eventName, params);
    }
  }

  /* 2. Detect Embed Mode (?embed=1) */
  var urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("embed") === "1") {
    document.documentElement.classList.add("pj-embed-mode");
    var mainForEmbed = document.querySelector("main");
    if (mainForEmbed) {
      var credit = document.createElement("div");
      credit.className = "pj-embed-credit";
      credit.innerHTML = 'Interactive calculator by <a href="https://printsjob.com/calculators/' + encodeURIComponent(slug) + '/" target="_blank" rel="noopener">PrintsJob</a>';
      mainForEmbed.appendChild(credit);
    }
  }

  /* 3. Universal URL State Serializer & 3-Pass Restorer */
  function getCleanCanonicalUrl() {
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon && canon.href) return canon.href;
    return window.location.origin + path;
  }

  function buildShareUrl() {
    var params = new URLSearchParams();
    var mainEl = document.querySelector("main");
    if (!mainEl) return getCleanCanonicalUrl();

    /* Capture active region/mode tab if present */
    var activeTab = mainEl.querySelector(".region-tabs .tab-btn.active[id]");
    if (activeTab) params.set("r", activeTab.id);

    /* Capture all form inputs and selects with an ID inside main */
    var fields = mainEl.querySelectorAll("input[id], select[id]");
    fields.forEach(function (el) {
      if (el.type === "search" || el.type === "button" || el.type === "submit") return;
      if (el.type === "checkbox") {
        params.set(el.id, el.checked ? "1" : "0");
      } else if (el.type === "radio") {
        if (el.checked) params.set(el.id, "1");
      } else if (el.value !== "") {
        params.set(el.id, el.value);
      }
    });

    var qs = params.toString();
    return qs ? (getCleanCanonicalUrl() + "?" + qs) : getCleanCanonicalUrl();
  }

  function restoreFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var keys = [];
    params.forEach(function (v, k) {
      if (k !== "embed" && k.indexOf("utm_") !== 0 && k !== "gclid" && k !== "fbclid") keys.push(k);
    });
    if (!keys.length) return;

    /* Pass 1: Activate region tab first so default unit switches happen before field values */
    var regionBtnId = params.get("r");
    if (regionBtnId) {
      var rBtn = document.getElementById(regionBtnId);
      if (rBtn && !rBtn.classList.contains("active")) rBtn.click();
    }

    /* Pass 2: Restore select dropdowns & checkboxes/radios */
    keys.forEach(function (k) {
      if (k === "r") return;
      var el = document.getElementById(k);
      if (!el) return;
      if (el.tagName === "SELECT") {
        el.value = params.get(k);
        el.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (el.type === "checkbox") {
        var shouldCheck = params.get(k) === "1";
        if (el.checked !== shouldCheck) {
          el.checked = shouldCheck;
          el.dispatchEvent(new Event("change", { bubbles: true }));
        }
      } else if (el.type === "radio" && params.get(k) === "1") {
        el.checked = true;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });

    /* Pass 3: Restore numeric/range/text inputs last so custom rates override preset defaults */
    keys.forEach(function (k) {
      if (k === "r") return;
      var el = document.getElementById(k);
      if (!el || el.tagName === "SELECT" || el.type === "checkbox" || el.type === "radio") return;
      el.value = params.get(k);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  function buildTextSummary() {
    var titleEl = document.querySelector("h1");
    var title = titleEl ? titleEl.textContent.trim() : document.title;
    var darkPanel = document.querySelector(".panel-dark");
    var lines = [title];
    if (darkPanel) {
      var kicker = darkPanel.querySelector(".res-kicker, .winner-label, .result-label");
      var big = darkPanel.querySelector(".res-big, .winner-big, .result-big");
      var sub = darkPanel.querySelector(".res-sub, .winner-sub, .result-sub");
      if (kicker && big) lines.push(kicker.textContent.trim() + ": " + big.textContent.trim());
      else if (big) lines.push("Result: " + big.textContent.trim());
      if (sub) lines.push(sub.textContent.trim());
    }
    lines.push("Live breakdown: " + buildShareUrl());
    return lines.join("\n");
  }

  function copyText(text, btn, defaultLabel, successLabel) {
    function done() {
      btn.classList.add("copied");
      btn.textContent = successLabel;
      setTimeout(function () {
        btn.classList.remove("copied");
        btn.textContent = defaultLabel;
      }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* 4. Inject Action Bar (Copy Result Link | Copy Summary | Embed) Inside Bottom of Dark Panel */
  var darkPanel = document.querySelector(".panel-dark");
  if (darkPanel) {
    var row = document.createElement("div");
    row.className = "pj-action-row print-hide";

    var copyLinkBtn = document.createElement("button");
    copyLinkBtn.type = "button";
    copyLinkBtn.className = "pj-act-btn";
    copyLinkBtn.textContent = "Copy Result Link";
    copyLinkBtn.addEventListener("click", function () {
      var url = buildShareUrl();
      copyText(url, copyLinkBtn, "Copy Result Link", "Link Copied!");
      track("share_result_link", { method: "copy_url" });
    });

    var copySumBtn = document.createElement("button");
    copySumBtn.type = "button";
    copySumBtn.className = "pj-act-btn";
    copySumBtn.textContent = "Copy Summary";
    copySumBtn.addEventListener("click", function () {
      copyText(buildTextSummary(), copySumBtn, "Copy Summary", "Summary Copied!");
      track("copy_result_summary", { method: "copy_text" });
    });

    var embedBtn = document.createElement("button");
    embedBtn.type = "button";
    embedBtn.className = "pj-act-btn pj-embed-btn";
    embedBtn.textContent = "Embed";
    embedBtn.addEventListener("click", openEmbedModal);

    row.appendChild(copyLinkBtn);
    row.appendChild(copySumBtn);
    row.appendChild(embedBtn);
    darkPanel.appendChild(row);
  }

  /* 5. Safe Embed Modal (Visible Optional Brand Attribution with rel="nofollow") */
  var embedModalBg = null;
  function openEmbedModal() {
    var cleanUrl = getCleanCanonicalUrl();
    var embedUrl = cleanUrl + "?embed=1";
    var snippet =
      '<iframe src="' + embedUrl + '" width="100%" height="840" style="border:1px solid #e2e8f0;border-radius:14px;" loading="lazy" title="PrintsJob Calculator"></iframe>\n' +
      '<!-- Attribution link is optional -->\n' +
      '<p style="font-size:13px;margin:6px 0 0;">Calculator by <a href="' + cleanUrl + '" rel="nofollow" target="_blank">PrintsJob</a></p>';

    if (!embedModalBg) {
      embedModalBg = document.createElement("div");
      embedModalBg.className = "pj-modal-bg";
      embedModalBg.setAttribute("role", "dialog");
      embedModalBg.setAttribute("aria-modal", "true");
      embedModalBg.setAttribute("aria-label", "Embed this calculator");
      embedModalBg.innerHTML =
        '<div class="pj-modal">' +
          '<div class="pj-modal-top">' +
            '<h3>Embed This Calculator on Your Site</h3>' +
            '<button type="button" class="pj-modal-close" id="pjEmbedClose">Close</button>' +
          '</div>' +
          '<p>Paste this responsive HTML snippet into any blog post or guide. It loads in compact widget mode with zero ads or popups.</p>' +
          '<textarea class="pj-embed-code" id="pjEmbedArea" readonly></textarea>' +
          '<button type="button" class="btn btn-primary" id="pjCopyEmbedBtn" style="width:100%;">Copy Embed Code</button>' +
        '</div>';
      document.body.appendChild(embedModalBg);

      embedModalBg.addEventListener("click", function (e) {
        if (e.target === embedModalBg) embedModalBg.classList.remove("open");
      });
      document.getElementById("pjEmbedClose").addEventListener("click", function () {
        embedModalBg.classList.remove("open");
      });
      document.getElementById("pjCopyEmbedBtn").addEventListener("click", function () {
        var btn = document.getElementById("pjCopyEmbedBtn");
        var code = document.getElementById("pjEmbedArea").value;
        copyText(code, btn, "Copy Embed Code", "Embed Code Copied!");
        track("copy_embed_code", { target_url: cleanUrl });
      });
    }
    document.getElementById("pjEmbedArea").value = snippet;
    embedModalBg.classList.add("open");
  }

  /* 6. Centralized FTC-Compliant Gear Recommendations (Below the Fold, Zero CLS) */
  function renderGearModule() {
    if (!SHOW_GEAR_MODULE || urlParams.get("embed") === "1") return;
    var cfg = GEAR_CONFIG[slug];
    if (!cfg || !cfg.items || !cfg.items.length) return;

    var activeItems = cfg.items.filter(function (item) { return item.url && item.url.trim() !== ""; });
    if (!activeItems.length) return;

    var anchor = document.querySelector(".calc-grid");
    if (!anchor || !anchor.parentNode) return;

    var wrap = document.createElement("section");
    wrap.className = "pj-gear-wrap print-hide";
    wrap.setAttribute("aria-label", "Recommended Hardware");

    var cardsHtml = activeItems.map(function (item) {
      return (
        '<div class="pj-gear-card">' +
          '<div>' +
            '<div class="pj-gear-tier">' + item.tier + '</div>' +
            '<h3>' + item.name + '</h3>' +
            '<p>' + item.specs + '</p>' +
          '</div>' +
          '<a class="pj-gear-cta" href="' + item.url + '" target="_blank" rel="sponsored noopener noreferrer" data-gear-name="' + item.name.replace(/"/g, "&quot;") + '">' +
            (item.merchant || "Check Current Price") + ' &rarr;' +
          '</a>' +
        '</div>'
      );
    }).join("");

    wrap.innerHTML =
      '<div class="pj-gear-head">' +
        '<h2>' + cfg.heading + '</h2>' +
        '<p>' + cfg.sub + '</p>' +
      '</div>' +
      '<div class="pj-ftc-note"><strong>Disclosure:</strong> As an Amazon Associate I earn from qualifying purchases. PrintsJob may also earn a commission from merchant links below at no extra cost to you. Hardware specs never affect our calculator math.</div>' +
      '<div class="pj-gear-grid">' + cardsHtml + '</div>';

    wrap.addEventListener("click", function (e) {
      var link = e.target.closest(".pj-gear-cta");
      if (link) {
        track("affiliate_click", {
          item_name: link.getAttribute("data-gear-name") || "",
          destination_url: link.href
        });
      }
    });

    anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
  }

  /* Run Restore After Calculator's Own Init Finishes */
  setTimeout(function () {
    restoreFromUrl();
    renderGearModule();
  }, 40);
})();
