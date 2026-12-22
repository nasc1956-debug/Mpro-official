/* =========================================================
   M PRO 공식 홈페이지 동작 스크립트 (main.js)
   - 상단 메뉴 / 모바일 메뉴
   - 스크롤 진행선 · 현재 섹션 표시
   - 등장 애니메이션
   - config.js 기반 신청서(Google Forms) / 이메일 문의 연결
   - 사업 분야 선택 시 문의 메일에 분야명 자동 반영
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.MPRO_CONFIG || {};
  var EMAIL = cfg.email || "nasc1956@naver.com";
  var FORM_URL = (cfg.googleFormUrl || "").trim();
  var MAIL_SUBJECT = cfg.mailSubjectDefault || "M PRO 제작 의뢰 문의";
  var selectedService = "";

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 이메일 문의 링크 생성 ---------- */
  function buildMailto(service) {
    var subject = MAIL_SUBJECT + (service ? " — " + service : "");
    var lines = [
      "안녕하세요, M PRO에 제작을 문의드립니다.",
      "",
      "· 희망 분야: " + (service || ""),
      "· 프로젝트명: ",
      "· 제작 내용 및 목적: ",
      "· 촬영 장소 / 지역: ",
      "· 희망 일정: ",
      "· 예상 예산: ",
      "· 회사 / 기관명 또는 성명: ",
      "· 회신 받으실 이메일: ",
      "",
      "감사합니다."
    ];
    return "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function updateMailLinks() {
    var href = buildMailto(selectedService);
    var mailLinks = document.querySelectorAll("[data-mail-link]");
    Array.prototype.forEach.call(mailLinks, function (el) {
      el.setAttribute("href", href);
    });
  }

  /* ---------- config.js: Google Form 링크 반영 ---------- */
  function applyFormConfig() {
    var formLinks = document.querySelectorAll("[data-form-link]");
    var formNote = document.getElementById("formNote");
    var formStatus = document.getElementById("formStatus");

    Array.prototype.forEach.call(formLinks, function (el) {
      if (FORM_URL) {
        el.setAttribute("href", FORM_URL);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
        el.removeAttribute("data-fallback");
      } else {
        el.setAttribute("href", buildMailto(selectedService));
        el.setAttribute("data-fallback", "true");
      }
    });

    if (formNote) formNote.hidden = !!FORM_URL;
    if (formStatus) formStatus.hidden = !!FORM_URL;
  }

  /* ---------- 사업 분야에서 '이 분야 문의하기' 클릭 ---------- */
  function bindServiceInquire() {
    var triggers = document.querySelectorAll("[data-inquire]");
    var badge = document.getElementById("selectedService");

    Array.prototype.forEach.call(triggers, function (el) {
      el.addEventListener("click", function () {
        selectedService = el.getAttribute("data-inquire") || "";
        if (badge) {
          badge.innerHTML = "선택한 문의 분야: <strong></strong>";
          badge.querySelector("strong").textContent = selectedService;
          badge.hidden = false;
        }
        updateMailLinks();
        applyFormConfig();
      });
    });
  }

  /* ---------- 헤더 상태 / 스크롤 진행선 ---------- */
  function initScrollUI() {
    var header = document.getElementById("siteHeader");
    var bar = document.getElementById("scrollProgress");
    var ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (header) header.classList.toggle("is-scrolled", y > 12);

        if (bar) {
          var doc = document.documentElement;
          var max = (doc.scrollHeight - window.innerHeight) || 1;
          var ratio = Math.min(1, Math.max(0, y / max));
          bar.style.width = (ratio * 100).toFixed(2) + "%";
        }
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 모바일 메뉴 ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    function closeNav() {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "메뉴 열기");
    }
    function openNav() {
      document.body.classList.add("nav-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "메뉴 닫기");
    }

    toggle.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) closeNav();
      else openNav();
    });

    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      a.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) closeNav();
    });
  }

  /* ---------- 현재 섹션 메뉴 표시 ---------- */
  function initActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = document.querySelectorAll(".main-nav a[href^='#']");
    var map = {};
    Array.prototype.forEach.call(links, function (a) {
      var id = a.getAttribute("href").slice(1);
      map[id] = a;
    });
    var ids = Object.keys(map);
    var sections = ids.map(function (id) { return document.getElementById(id); })
      .filter(function (el) { return !!el; });
    if (!sections.length) return;

    /* 맨 위 Hero 구간에서는 메뉴 강조를 해제한다 */
    var hero = document.getElementById("hero");
    if (hero) sections.unshift(hero);

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Array.prototype.forEach.call(links, function (a) { a.classList.remove("is-active"); });
        var link = map[entry.target.id];
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---------- 등장 애니메이션 ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(items, function (el) { observer.observe(el); });
  }

  /* ---------- 히어로 숫자 카운트업 ---------- */
  function initCountUp() {
    var el = document.querySelector("[data-count]");
    if (!el || prefersReduced || !("IntersectionObserver" in window)) return;

    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    el.textContent = "0";

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        var start = null;
        var duration = 1400;
        function tick(ts) {
          if (!start) start = ts;
          var progress = Math.min(1, (ts - start) / duration);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(tick);
        }
        window.requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });

    observer.observe(el);
  }

  /* ---------- 연도 표시 ---------- */
  function initYear() {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- 현장 사진 갤러리 라이트박스 ---------- */
  function initGallery() {
    var grid = document.getElementById("galleryGrid");
    var lightbox = document.getElementById("lightbox");
    if (!grid || !lightbox) return;

    var buttons = Array.prototype.slice.call(grid.querySelectorAll(".gallery-btn"));
    if (!buttons.length) return;

    var imgEl = document.getElementById("lightboxImg");
    var titleEl = document.getElementById("lightboxTitle");
    var descEl = document.getElementById("lightboxDesc");
    var countEl = document.getElementById("lightboxCount");
    var closeBtn = document.getElementById("lightboxClose");
    var prevBtn = document.getElementById("lightboxPrev");
    var nextBtn = document.getElementById("lightboxNext");
    var current = 0;
    var lastFocus = null;

    function render(index) {
      var btn = buttons[index];
      if (!btn) return;
      var img = btn.querySelector("img");
      current = index;
      if (img && imgEl) {
        imgEl.src = img.getAttribute("src") || "";
        imgEl.alt = img.getAttribute("alt") || "";
      }
      if (titleEl) titleEl.textContent = btn.getAttribute("data-gallery-title") || "";
      if (descEl) descEl.textContent = btn.getAttribute("data-gallery-desc") || "";
      if (countEl) countEl.textContent = (index + 1) + " / " + buttons.length;
    }

    function open(index) {
      lastFocus = document.activeElement;
      render(index);
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    function step(delta) {
      if (lightbox.hidden) return;
      render((current + delta + buttons.length) % buttons.length);
    }

    Array.prototype.forEach.call(buttons, function (btn, i) {
      btn.addEventListener("click", function () { open(i); });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });

    /* 모바일 좌우 스와이프 */
    var touchX = null;
    lightbox.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var t = e.changedTouches && e.changedTouches[0];
      var dx = t ? t.clientX - touchX : 0;
      touchX = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });
  }

  /* ---------- 시작 ---------- */
  function init() {
    applyFormConfig();
    bindServiceInquire();
    updateMailLinks();
    initScrollUI();
    initNav();
    initActiveNav();
    initReveal();
    initCountUp();
    initGallery();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
