(function () {
  "use strict";

  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";
  var LANG_KEY = "kn-lang";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currentLang = DEFAULT_LANG;

  /* ---------- safe storage (private mode can block it) ---------- */
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }

  /* ---------- i18n ---------- */
  function t(key) {
    var dict = I18N[currentLang] || I18N[DEFAULT_LANG];
    return dict[key] !== undefined ? dict[key] : (I18N[DEFAULT_LANG][key] || "");
  }

  // Priority: ?lang= in URL -> saved choice -> browser language -> English.
  function pickLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.indexOf(fromUrl) !== -1) return fromUrl;
    var saved = load(LANG_KEY);
    if (SUPPORTED.indexOf(saved) !== -1) return saved;
    var browser = (navigator.language || "").slice(0, 2).toLowerCase();
    return (browser === "kk" || browser === "ru") ? browser : DEFAULT_LANG;
  }

  function applyLanguage(lang) {
    currentLang = SUPPORTED.indexOf(lang) !== -1 ? lang : DEFAULT_LANG;
    document.documentElement.lang = currentLang;
    // textContent only: translations are plain text, never HTML (no XSS risk).
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2) el.setAttribute(p[0], t(p[1]));
      });
    });
    document.title = t("meta.title");
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });
    try { // keep the URL shareable (?lang=kk) without reloading
      var url = new URL(window.location.href);
      url.searchParams.set("lang", currentLang);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* some sandboxed previews forbid this; the page still works */ }
    store(LANG_KEY, currentLang);
    restartTyper();
    resetIkigai();
    if (typeof renderPreview === "function" && document.querySelector(".preview-title")) renderPreview();
  }

  function checkKeys() { // development aid: missing keys are reported in the console
    var base = Object.keys(I18N.en);
    SUPPORTED.forEach(function (l) {
      var missing = base.filter(function (k) { return !(k in I18N[l]); });
      if (missing.length) console.warn("Missing " + l + " keys:", missing);
    });
  }

  /* ---------- typing effect ---------- */
  var typerTimer = null;
  function restartTyper() {
    var el = document.querySelector(".typed");
    if (!el) return;
    clearTimeout(typerTimer);
    var roles = t("hero.roles").split("|");
    if (reduceMotion) { el.textContent = roles[0]; return; }
    var r = 0, i = 0, deleting = false;
    (function step() {
      var word = roles[r];
      i += deleting ? -1 : 1;
      el.textContent = Array.from(word).slice(0, i).join("");
      var delay = deleting ? 35 : 75;
      if (!deleting && i >= Array.from(word).length) { deleting = true; delay = 1600; }
      else if (deleting && i <= 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      typerTimer = setTimeout(step, delay);
    })();
  }

  /* ---------- menu ---------- */
  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var menu = document.getElementById("menu");
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
      }
    });
  }

  /* ---------- reveal on scroll + counters ---------- */
  function countUp(el) {
    var target = parseInt(el.dataset.count, 10), n = 0;
    if (reduceMotion) { el.textContent = target; return; }
    var timer = setInterval(function () {
      n += 1; el.textContent = n;
      if (n >= target) clearInterval(timer);
    }, 180);
  }
  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    function show(el) {
      el.classList.add("visible");
      el.querySelectorAll("[data-count]").forEach(countUp);
    }
    if (!("IntersectionObserver" in window)) { items.forEach(show); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  function setupActiveLink() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll(".menu a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  /* ---------- scroll: progress bar, back-to-top, cloud parallax ---------- */
  function setupScroll() {
    var bar = document.querySelector(".progress");
    var header = document.querySelector(".site-header");
    var ticking = false;
    function update() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      header.classList.toggle("scrolled", y > 60);
      ticking = false;
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", request, { passive: true });
    update();
  }

  /* ---------- petals: falling + following the cursor ---------- */
  function setupPetals() {
    if (reduceMotion) return;
    var box = document.querySelector(".petals");
    var count = window.innerWidth < 700 ? 8 : 18;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      p.style.left = Math.random() * 100 + "vw";
      p.style.animationDuration = 10 + Math.random() * 12 + "s";
      p.style.animationDelay = -Math.random() * 20 + "s";
      p.style.scale = String(0.6 + Math.random() * 0.8);
      box.appendChild(p);
    }
  }

  /* ---------- subject folders (finder preview) ---------- */
  var openFolder = null;
  function renderPreview() {
    var title = document.querySelector(".preview-title");
    var text = document.querySelector(".preview-text");
    if (!openFolder) { title.textContent = ""; text.textContent = t("subj.pick"); return; }
    title.textContent = openFolder.textContent.trim();
    text.textContent = t(openFolder.dataset.detail);
  }
  function setupFolders() {
    document.querySelectorAll(".folder").forEach(function (f) {
      f.addEventListener("click", function () {
        openFolder = f;
        document.querySelectorAll(".folder").forEach(function (o) { o.setAttribute("aria-pressed", String(o === f)); });
        renderPreview();
      });
    });
  }

  /* ---------- interactive ikigai ---------- */
  function resetIkigai() {
    var detail = document.querySelector(".ik-detail");
    if (detail) detail.textContent = t("plans.pick");
    document.querySelectorAll(".circle").forEach(function (c) { c.classList.remove("on"); });
  }
  function setupIkigai() {
    var detail = document.querySelector(".ik-detail");
    document.querySelectorAll(".circle").forEach(function (c) {
      function showDetail() {
        document.querySelectorAll(".circle").forEach(function (o) { o.classList.toggle("on", o === c); });
        detail.textContent = c.textContent.trim() + ": " + t(c.dataset.detail);
      }
      c.addEventListener("click", showDetail);
      c.addEventListener("mouseenter", showDetail);
      c.addEventListener("focus", showDetail);
    });
  }

  /* ---------- photo slideshow in the "about me" polaroid ---------- */
  function setupSlides() {
    var box = document.querySelector(".slides");
    if (!box) return;
    var pics = box.querySelectorAll("img");
    var i = 0, paused = reduceMotion, timer = null;
    function next() {
      pics[i].classList.remove("on");
      i = (i + 1) % pics.length;
      pics[i].classList.add("on");
    }
    function play() { clearInterval(timer); if (!paused) timer = setInterval(next, 300); }
    box.addEventListener("click", function () {
      paused = !paused;
      box.setAttribute("aria-pressed", String(paused));
      play();
    });
    box.addEventListener("mouseenter", function () { clearInterval(timer); });
    box.addEventListener("mouseleave", play);
    play();
  }

  /* ---------- start ---------- */
  checkKeys();
  document.querySelectorAll(".lang-switch button").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLanguage(btn.dataset.lang); });
  });
  setupMenu();
  setupIkigai();
  setupFolders();
  applyLanguage(pickLanguage());
  setupReveal();
  setupActiveLink();
  setupScroll();
  setupPetals();
  setupSlides();
})();
