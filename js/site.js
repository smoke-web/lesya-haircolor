/* Языки: RU / UZ / EN */
window.__lsL = (document.documentElement.lang || "ru").slice(0, 2);
window.__lsT = {
  ru: { home: "Lesya Haircolor — на главную", sections: "Разделы", lang: "Язык", words: ["Диагностика волос", "Бережное окрашивание", "Индивидуальный подход", "Сияние цвета", "Забота о качестве волос", "Lesya Haircolor"] },
  uz: { home: "Lesya Haircolor — bosh sahifaga", sections: "Bo\u02bblimlar", lang: "Til", words: ["Soch diagnostikasi", "Ehtiyotkor bo\u02bbyash", "Individual yondashuv", "Rang jilosi", "Soch sifatiga g\u02bbamxo\u02bbrlik", "Lesya Haircolor"] },
  en: { home: "Lesya Haircolor — home", sections: "Sections", lang: "Language", words: ["Hair diagnosis", "Gentle coloring", "Individual approach", "Radiant color", "Care for hair quality", "Lesya Haircolor"] }
}[window.__lsL] || null;
window.__lsLangSw = function () {
  var L = window.__lsL, page = location.pathname.split("/").pop() || "index.html";
  var box = document.createElement("div"); box.className = "ls-lang"; box.setAttribute("aria-label", window.__lsT.lang);
  ["ru", "uz", "en"].forEach(function (l) {
    var a = document.createElement("a"); a.textContent = l.toUpperCase(); a.lang = l; a.hreflang = l;
    var pre = L === "ru" ? "" : "../";
    a.href = pre + (l === "ru" ? "" : l + "/") + page;
    if (l === L) a.setAttribute("aria-current", "true");
    a.addEventListener("click", function () { if (location.hash) a.href = a.href.split("#")[0] + location.hash; });
    box.appendChild(a);
  });
  return box;
};
/* Верхняя строка-меню: три полоски превращаются в строку при прокрутке */
window.__lsBar = function () {
  "use strict";
  var menu = document.querySelector(".ab3-menu"); if (!menu) return;
  var bar = document.createElement("div"); bar.className = "ls-bar";
  bar.innerHTML = '<a class="ls-bar-logo" href="index.html" aria-label="' + window.__lsT.home + '">Lesya</a><nav aria-label="' + window.__lsT.sections + '"></nav>';
  var nav = bar.querySelector("nav");
  Array.prototype.forEach.call(menu.children, function (a) { if (a.tagName === "A") nav.appendChild(a.cloneNode(true)); });
  bar.appendChild(window.__lsLangSw());
  document.body.appendChild(bar);
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var page = location.pathname.split("/").pop() || "index.html";
  var setActive = function (a) {
    links.forEach(function (l) { l.classList.toggle("is-active", l === a); });
    if (a) nav.scrollTo({ left: a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
  };
  /* активный пункт */
  var ids = links.map(function (l) { var h = l.getAttribute("href") || ""; return h.indexOf("#") > -1 && (h.charAt(0) === "#" || h.split("#")[0] === page) ? h.split("#")[1] : null; });
  if (ids.some(Boolean) && "IntersectionObserver" in window) {
    var vis = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis[e.target.id] = e.isIntersecting ? e.intersectionRect.height : 0; });
      var best = null, bh = 0; Object.keys(vis).forEach(function (k) { if (vis[k] > bh) { bh = vis[k]; best = k; } });
      if (best) setActive(links[ids.indexOf(best)]);
    }, { threshold: [0, .1, .25, .5, .75, 1] });
    ids.forEach(function (id) { var el = id && document.getElementById(id); if (el) io.observe(el); });
  } else if (page === "index.html") setActive(links[0]);
  else setActive(links.filter(function (l) { return /#uslugi$/.test(l.getAttribute("href")); })[0]);
  /* плавный переход к разделу на этой же странице */
  nav.addEventListener("click", function (e) {
    var a = e.target.closest("a"); if (!a) return;
    var h = a.getAttribute("href") || "", id = h.split("#")[1];
    if (id && (h.charAt(0) === "#" || h.split("#")[0] === page)) {
      var el = document.getElementById(id); if (!el) return;
      e.preventDefault(); e.stopPropagation(); setActive(a);
      var go = function (b) { scrollTo({ top: el.getBoundingClientRect().top + scrollY - bar.offsetHeight + 1, behavior: b }); };
      go("smooth");
      /* догоняем, если пока ехали, подгрузились фото и раздел сдвинулся */
      [700, 1300].forEach(function (ms) { setTimeout(function () { if (Math.abs(el.getBoundingClientRect().top - bar.offsetHeight) > 6) go("smooth"); }, ms); });
      history.replaceState(null, "", "#" + id);
    }
  });
  /* показ строки после первого экрана */
  var t = false;
  var upd = function () { t = false; var on = scrollY > innerHeight * .45;
    bar.classList.toggle("is-on", on); document.body.classList.toggle("ls-bar-shown", on); };
  addEventListener("scroll", function () { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
};

/* Анимации, часть 2: заголовки по словам, пылинки, прогресс, бегущая строка, свет на карточках */
window.__lsEnhance2 = function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  /* бегущая строка между разделами длинной страницы */
  var words = window.__lsT.words;
  document.querySelectorAll(".ls-part").forEach(function (sec) {
    var row = words.map(function (w) { return "<span>" + w + " <i>✦</i></span>"; }).join("");
    var m = document.createElement("div"); m.className = "ls-marquee"; m.setAttribute("aria-hidden", "true");
    m.innerHTML = "<div>" + row + row + "</div>"; sec.parentNode.insertBefore(m, sec);
  });
  if (reduce) return;
  /* заголовки по словам */
  var heads = document.querySelectorAll(".svp h1, .svp-sect, .svp-h, .hero-text h1, .zp-thx h2, .zp-body h2, .sv h2, .ab3 h1, .ab3 h2, .page-hero h1");
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("ls-on"); io.unobserve(e.target); } });
  }, { threshold: .2 }) : null;
  heads.forEach(function (h) {
    var i = 0;
    /* оборачиваем содержимое, чтобы не ломать раскладку заголовков-флексов */
    var inner = document.createElement("span"); inner.className = "ls-in";
    while (h.firstChild) inner.appendChild(h.firstChild);
    h.appendChild(inner);
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
            var sp = document.createElement("span"); sp.className = "ls-w"; sp.style.setProperty("--i", i++); sp.textContent = t; frag.appendChild(sp);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== "BR" && c.tagName !== "SVG" && c.tagName !== "svg") walk(c);
      });
    })(h);
    if (io) io.observe(h); else h.classList.add("ls-on");
  });
  /* полоса прогресса */
  var bar = document.createElement("div"); bar.className = "ls-progress"; document.body.appendChild(bar);
  var pt = false;
  var prog = function () { pt = false; var max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, scrollY / max) : 0) + ")"; };
  addEventListener("scroll", function () { if (!pt) { pt = true; requestAnimationFrame(prog); } }, { passive: true }); prog();
  /* золотые пылинки */
  var cv = document.createElement("canvas"); cv.className = "ls-dust"; document.body.appendChild(cv);
  var cx = cv.getContext("2d"), W, H, dpr = Math.min(devicePixelRatio || 1, 2), P = [];
  var size = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener("resize", size);
  var N = W < 700 ? 26 : 44;
  for (var k = 0; k < N; k++) P.push({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.8, vy: -.12 - Math.random() * .35, vx: (Math.random() - .5) * .2, a: Math.random() * 6.28, s: .01 + Math.random() * .02 });
  var lastY = scrollY;
  (function frame() {
    var dy = scrollY - lastY; lastY = scrollY;
    cx.clearRect(0, 0, W, H);
    P.forEach(function (p) {
      p.a += p.s; p.x += p.vx + Math.sin(p.a) * .25; p.y += p.vy - dy * .15 * p.r / 2;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } if (p.y > H + 10) { p.y = -10; }
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      var al = .35 + .45 * (Math.sin(p.a * 2) + 1) / 2;
      var g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
      g.addColorStop(0, "rgba(255,236,200," + al + ")"); g.addColorStop(1, "rgba(227,199,155,0)");
      cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.r * 4, 0, 6.29); cx.fill();
    });
    if (!document.hidden) requestAnimationFrame(frame); else setTimeout(function () { requestAnimationFrame(frame); }, 500);
  })();
  /* свет на карточке за пальцем или мышкой */
  var light = function (e) {
    var c = e.target.closest && e.target.closest(".svp-card, .zp-item"); if (!c) return;
    var r = c.getBoundingClientRect(), t = e.touches ? e.touches[0] : e;
    c.style.setProperty("--mx", (t.clientX - r.left) + "px"); c.style.setProperty("--my", (t.clientY - r.top) + "px");
  };
  addEventListener("pointermove", light, { passive: true });
  addEventListener("touchstart", function (e) { light(e); var c = e.target.closest && e.target.closest(".svp-card, .zp-item"); if (c) { c.classList.add("ls-touch"); setTimeout(function () { c.classList.remove("ls-touch"); }, 700); } }, { passive: true });
  /* кнопки тянутся за курсором */
  if (hover) document.querySelectorAll(".dg-btn, .pill").forEach(function (b) {
    b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect();
      b.style.translate = ((e.clientX - r.left - r.width / 2) * .12).toFixed(1) + "px " + ((e.clientY - r.top - r.height / 2) * .25).toFixed(1) + "px"; });
    b.addEventListener("pointerleave", function () { b.style.translate = ""; });
  });
};

/* Анимации: каскадное появление, параллакс, переходы между страницами */
window.__lsEnhance = function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var groups = ".dg-eval-grid, .dg-steps, .dg-three, .dg-online-feats, .svp-steps, .svp-care, .svp-feats, .svp-duo, .svp-checks, .dg-ticks, .zp-list, .zp-ticks, .zp-nums, .mini-grid, .rule-list, .features, .grid, .svp-gallery, .sv-list, .faq";
  document.querySelectorAll(groups).forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (el, i) {
      if (el.tagName === "SCRIPT") return;
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i * 90, 630) + "ms";
    });
  });
  document.querySelectorAll(".svp-card, .svp-sect, .svp-h, .svp-step, .card, section > .wrap > h2, .doc-body section").forEach(function (el) { el.classList.add("reveal"); });
  document.querySelectorAll(".zp-thx svg path, .zp-foot svg path").forEach(function (p) { p.setAttribute("pathLength", "1"); });
  /* сбрасываем задержку после появления, чтобы наведение было мгновенным */
  document.addEventListener("transitionend", function (e) {
    var t = e.target; if (t.classList && t.classList.contains("is-in") && t.style.transitionDelay && e.propertyName === "opacity") t.style.transitionDelay = "";
  });
  /* переход к разделу по ссылке вида pravila.html#zapis — после загрузки фото */
  if (location.hash.length > 1) {
    var jump = function () { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: "instant", block: "start" }); };
    var jj = function () { jump(); setTimeout(jump, 500); setTimeout(jump, 1200); };
    if (document.readyState === "complete") jj(); else window.addEventListener("load", jj);
  }
  if (reduce) return;
  /* параллакс главного фото */
  var heroes = document.querySelectorAll(".svp-hero, .zp-hair, .hero-photo > img");
  if (heroes.length) {
    var tick = false;
    var upd = function () { tick = false;
      heroes.forEach(function (h) {
        var box = h.closest("section, main") || document.body, top = box.getBoundingClientRect().top;
        var y = Math.max(0, Math.min(-top, 900));
        h.style.translate = "0 " + (y * 0.18).toFixed(1) + "px"; }); };
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  }
  /* волна при нажатии на кнопки */
  document.addEventListener("pointerdown", function (e) {
    var b = e.target.closest && e.target.closest(".dg-btn, .pill, .btn, .zp-btn"); if (!b) return;
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement("span");
    s.className = "ls-ripple"; s.style.width = s.style.height = d + "px";
    s.style.left = (e.clientX - r.left - d / 2) + "px"; s.style.top = (e.clientY - r.top - d / 2) + "px";
    if (getComputedStyle(b).position === "static") b.style.position = "relative";
    b.style.overflow = "hidden"; b.appendChild(s); setTimeout(function () { s.remove(); }, 750);
  });
  /* плавный переход между страницами */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute("href"); if (!h || h.charAt(0) === "#" || a.target || a.hasAttribute("data-tg") || a.hasAttribute("data-ig") || /^(https?:|mailto:|tel:)/.test(h)) return;
    if (h.split("#")[0] === location.pathname.split("/").pop()) return;
    e.preventDefault(); document.body.classList.add("ls-leave");
    setTimeout(function () { location.href = a.href; }, 260);
  });
  window.addEventListener("pageshow", function () { document.body.classList.remove("ls-leave"); });
};

/* Lesya.haircolor — логика сайта */
(function () {
  "use strict";
  var S = {};

  function tgLink() { return "https://t.me/" + String(S.telegram_username || "").replace(/^@/, ""); }
  function igLink() { return "https://instagram.com/" + String(S.instagram_username || "").replace(/^@/, ""); }

  function applySettings() {
    document.querySelectorAll("[data-s]").forEach(function (el) {
      var v = S[el.getAttribute("data-s")]; if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-tg]").forEach(function (a) { a.href = tgLink(); a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("[data-ig]").forEach(function (a) { a.href = igLink(); a.target = "_blank"; a.rel = "noopener"; });
  }

  function analytics() {
    if (S.yandex_metrika_id) {
      (function (m, e, t, r, i, k, a) {
        m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
        m[i].l = 1 * new Date(); k = e.createElement(t); a = e.getElementsByTagName(t)[0];
        k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
      })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
      window.ym(S.yandex_metrika_id, "init", { clickmap: true, trackLinks: true });
    }
    if (S.google_analytics_id) {
      var s = document.createElement("script");
      s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(S.google_analytics_id);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date()); window.gtag("config", S.google_analytics_id);
    }
  }

  function reveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -6% 0px", threshold: .05 });
    els.forEach(function (el) { io.observe(el); });
  }

  function tocSpy() {
    var links = document.querySelectorAll(".toc a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("is-active"); });
          if (map[en.target.id]) map[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  function floatButton() {
    var fb = document.querySelector(".float-book");
    if (!fb) return;
    window.addEventListener("scroll", function () { fb.classList.toggle("is-visible", window.scrollY > 500); }, { passive: true });
  }

  document.documentElement.classList.remove("no-js");
  if (window.__lsEnhance) window.__lsEnhance();
  if (window.__lsEnhance2) window.__lsEnhance2();
  if (window.__lsBar) window.__lsBar();
  reveal(); tocSpy(); floatButton();
  document.querySelectorAll(".ab3-menu").forEach(function (m) { m.appendChild(window.__lsLangSw()); });
  fetch((window.__lsL === "ru" ? "" : "../") + "content/settings.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (d) { S = d || {}; })
    .catch(function () {})
    .then(function () { applySettings(); analytics(); });
})();

/* Меню-бургер в блоке «Обо мне» */
(function () {
  var ab = document.querySelector(".ab3"); if (!ab) return;
  var b = ab.querySelector(".ab3-burger");
  b.addEventListener("click", function () { var o = ab.classList.toggle("is-menu"); b.setAttribute("aria-expanded", o ? "true" : "false"); });
  ab.querySelector(".ab3-menu").addEventListener("click", function (e) { if (e.target.closest("a")) ab.classList.remove("is-menu"); });
})();

/* Раскрытие текста по кнопке «Моя философия» */
(function () {
  var ab = document.querySelector(".ab3"); if (!ab) return;
  var btn = ab.querySelector("button.ab3-philo"); if (!btn) return;
  function set(open) { ab.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  btn.addEventListener("click", function () { set(!ab.classList.contains("is-open")); });
  var pill = ab.querySelector(".ab3-pill");
  if (pill) pill.addEventListener("click", function (e) {
    e.preventDefault(); set(true);
    ab.querySelector(".ab3-card").scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();

/* Меню на страницах услуг */
(function () {
  var root = document.querySelector(".svp, .hero-photo"); if (!root) return;
  var b = root.querySelector(".ab3-burger"); if (!b) return;
  b.addEventListener("click", function () {
    var o = !root.hasAttribute("data-open");
    if (o) root.setAttribute("data-open", ""); else root.removeAttribute("data-open");
    b.setAttribute("aria-expanded", o ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    if (!root.hasAttribute("data-open") || e.target.closest(".ab3-burger, .ab3-menu")) return;
    root.removeAttribute("data-open"); b.setAttribute("aria-expanded", "false");
  });
})();

