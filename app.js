(function () {
  "use strict";

  // Site address used by the QR code: the folder this page lives in.
  const SITE_URL = new URL("./", window.location.href).href.replace(/index\.html$/, "");
  const LOGO_SRC = "assets/sfva-logo.png";

  // ---------- Logo fallback (if assets/sfva-logo.png is missing) ----------
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    function swap() {
      const span = document.createElement("span");
      span.className = "logo-fallback";
      span.textContent = img.dataset.fallback;
      span.setAttribute("role", "img");
      span.setAttribute("aria-label", img.alt || "SFVA");
      img.replaceWith(span);
    }
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap);
  });

  // ---------- Mobile menu ----------
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Countdown to Dec 1, 2026 (Pacific) ----------
  const target = new Date("2026-12-01T00:00:00-08:00").getTime();
  const cd = document.getElementById("countdown");
  const msg = document.getElementById("today-msg");
  function tick() {
    if (!cd) return;
    const diff = target - Date.now();
    if (diff <= 0) {
      cd.hidden = true;
      if (msg) msg.hidden = false;
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cd-days").textContent = d;
    document.getElementById("cd-hours").textContent = h;
    document.getElementById("cd-mins").textContent = m;
    document.getElementById("cd-secs").textContent = s;
    setTimeout(tick, 1000);
  }
  tick();

  // ---------- Videos (click to load, keeps the page fast) ----------
  const vg = document.getElementById("video-grid");
  if (vg && typeof VIDEOS !== "undefined") {
    VIDEOS.forEach(function (v) {
      const card = document.createElement("article");
      card.className = "video-card";
      card.innerHTML =
        '<div class="frame">' +
          '<button class="play-cover" aria-label="Play ' + v.title + '">' +
            '<span class="play-icon" aria-hidden="true">&#9658;</span>' +
            "<span>Play " + v.year + " Video</span>" +
          "</button>" +
        "</div>" +
        '<div class="video-body">' +
          '<span class="year-badge">' + v.year + "</span>" +
          "<h3>" + v.title + "</h3>" +
          '<a class="btn btn-outline" href="' + v.link + '" target="_blank" rel="noopener">Watch on ' + v.platform + "</a>" +
        "</div>";
      const frame = card.querySelector(".frame");
      card.querySelector(".play-cover").addEventListener("click", function () {
        const iframe = document.createElement("iframe");
        iframe.src = v.embed + (v.platform === "YouTube" ? "?autoplay=1&rel=0" : "&autoplay=true");
        iframe.title = v.title;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        frame.innerHTML = "";
        frame.appendChild(iframe);
      });
      vg.appendChild(card);
    });
  }

  // ---------- FAQ ----------
  const faq = document.getElementById("faq-list");
  if (faq && typeof FAQ !== "undefined") {
    FAQ.forEach(function (item, i) {
      const d = document.createElement("details");
      if (i === 0) d.open = true;
      d.innerHTML = "<summary>" + item[0] + '</summary><div class="answer">' + item[1] + "</div>";
      faq.appendChild(d);
    });
  }
  const printBtn = document.getElementById("print-faq");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      document.querySelectorAll("#faq details").forEach(function (d) { d.open = true; });
      document.body.classList.add("print-faq");
      window.print();
      setTimeout(function () { document.body.classList.remove("print-faq"); }, 500);
    });
  }

  // ---------- Resources ----------
  function telHref(p) { return "tel:" + p.replace(/[^0-9+]/g, ""); }
  function card(r) {
    const el = document.createElement("article");
    el.className = "res-card";
    el.dataset.tags = (r.tags || []).join("|");
    let html = "<h3>" + r.name + "</h3><p>" + r.desc + "</p>";
    if (r.address) html += '<p class="addr">' + r.address + "</p>";
    if (r.tags && r.tags.length) {
      html += '<div class="tags">' + r.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join("") + "</div>";
    }
    html += '<div class="res-actions">';
    if (r.phone) html += '<a class="btn btn-primary" href="' + telHref(r.phone) + '">Call ' + r.phone + "</a>";
    if (r.url) html += '<a class="btn btn-outline" href="' + r.url + '" target="_blank" rel="noopener">Visit Website</a>';
    html += "</div>";
    el.innerHTML = html;
    return el;
  }
  const laGrid = document.getElementById("la-grid");
  if (laGrid && typeof LA_RESOURCES !== "undefined") LA_RESOURCES.forEach(function (r) { laGrid.appendChild(card(r)); });
  const natGrid = document.getElementById("national-grid");
  if (natGrid && typeof NATIONAL_RESOURCES !== "undefined") NATIONAL_RESOURCES.forEach(function (r) { natGrid.appendChild(card(r)); });

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      const f = chip.dataset.filter;
      laGrid.querySelectorAll(".res-card").forEach(function (c) {
        c.hidden = !(f === "All" || c.dataset.tags.split("|").indexOf(f) !== -1);
      });
    });
  });

  // ---------- HIV.gov locator widget (loads on request) ----------
  const loadBtn = document.getElementById("load-locator");
  if (loadBtn) {
    loadBtn.addEventListener("click", function () {
      const slot = document.getElementById("locator-slot");
      slot.innerHTML = "<locator-widget></locator-widget>";
      const s = document.createElement("script");
      s.type = "module";
      s.src = "https://locator.hiv.gov/build/locator-widget.esm.js";
      s.onerror = function () {
        slot.innerHTML = '<a class="btn btn-primary" href="https://locator.hiv.gov" target="_blank" rel="noopener">Search HIV.gov Locator</a>';
      };
      document.body.appendChild(s);
    });
  }

  // ---------- QR code ----------
  function drawQR(canvas, url, size, logo) {
    if (typeof qrcode === "undefined") return false;
    const qr = qrcode(0, "H");
    qr.addData(url);
    qr.make();
    const count = qr.getModuleCount();
    const margin = 2;
    const cell = size / (count + margin * 2);
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#6E0F22";
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(Math.floor((c + margin) * cell), Math.floor((r + margin) * cell), Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    if (logo) {
      const box = size * 0.22;
      const x = (size - box) / 2;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x - size * 0.015, x - size * 0.015, box + size * 0.03, box + size * 0.03);
      const ratio = Math.min(box / logo.naturalWidth, box / logo.naturalHeight);
      const w = logo.naturalWidth * ratio, h = logo.naturalHeight * ratio;
      ctx.drawImage(logo, (size - w) / 2, (size - h) / 2, w, h);
    }
    return true;
  }
  function renderAllQR(logo) {
    document.querySelectorAll("canvas.qr-canvas").forEach(function (cv) {
      const ok = drawQR(cv, SITE_URL, cv.id === "qr-main" ? 600 : 400, logo);
      if (!ok) {
        // Backup if the QR library could not load: use an image QR service.
        const img = document.createElement("img");
        img.className = "qr-canvas";
        img.alt = "QR code to this page";
        img.src = "https://api.qrserver.com/v1/create-qr-code/?size=600x600&ecc=H&color=6E0F22&data=" + encodeURIComponent(SITE_URL);
        cv.replaceWith(img);
      }
    });
  }
  const logoImg = new Image();
  logoImg.onload = function () { renderAllQR(logoImg); };
  logoImg.onerror = function () { renderAllQR(null); };
  logoImg.src = LOGO_SRC;

  const urlText = document.getElementById("url-text");
  if (urlText) urlText.textContent = SITE_URL;

  // ---------- Share actions ----------
  const toast = document.getElementById("toast");
  function showToast(t) {
    if (!toast) return;
    toast.textContent = t;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  function copyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SITE_URL).then(function () { showToast("Link copied"); });
    } else {
      window.prompt("Copy this link:", SITE_URL);
    }
  }
  const dl = document.getElementById("dl-qr");
  if (dl) {
    dl.addEventListener("click", function () {
      const big = document.createElement("canvas");
      const ok = drawQR(big, SITE_URL, 1024, logoImg.complete && logoImg.naturalWidth ? logoImg : null);
      if (!ok) { showToast("QR not ready yet, try again"); return; }
      const a = document.createElement("a");
      a.download = "SFVA-World-AIDS-Day-2026-QR.png";
      a.href = big.toDataURL("image/png");
      a.click();
    });
  }
  const cp = document.getElementById("copy-link");
  if (cp) cp.addEventListener("click", copyLink);
  const sh = document.getElementById("share-btn");
  if (sh) {
    sh.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({ title: "World AIDS Day 2026 | SFVA", text: "Watch our videos and find free HIV testing and resources.", url: SITE_URL }).catch(function () {});
      } else {
        copyLink();
      }
    });
  }

  // ---------- Back to top ----------
  const top = document.querySelector(".to-top");
  if (top) {
    window.addEventListener("scroll", function () {
      top.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
  }
})();
