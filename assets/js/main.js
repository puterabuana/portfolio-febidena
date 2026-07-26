/* Portfolio — Febi Dena Ashari
   Vanilla JS: nav, modal detail pengalaman, lightbox, reveal on scroll, counter. */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- tahun footer ---------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- nav sticky + tombol ke atas ---------------- */
  var nav = $('#nav');
  var toTop = $('#toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('is-stuck', y > 24);
    toTop.classList.toggle('is-visible', y > 700);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------------- menu mobile ---------------- */
  var burger = $('#burger');
  var mobileMenu = $('#mobileMenu');

  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  $$('#mobileMenu a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });

  /* ---------------- highlight nav sesuai section ---------------- */
  var navLinks = $$('.nav__link');
  var sections = navLinks
    .map(function (l) { return document.getElementById(l.getAttribute('href').slice(1)); })
    .filter(Boolean);

  function syncActiveLink() {
    if (!sections.length) return;
    var probe = (window.scrollY || window.pageYOffset) + window.innerHeight * 0.35;
    var current = null;
    sections.forEach(function (s) {
      if (s.offsetTop <= probe) current = s.id;
    });
    navLinks.forEach(function (l) {
      l.classList.toggle('is-active', current !== null && l.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', syncActiveLink, { passive: true });
  window.addEventListener('resize', syncActiveLink);
  syncActiveLink();

  /* ---------------- reveal saat discroll ---------------- */
  var revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        obs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------- animasi angka ---------------- */
  var counters = $$('[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = target.toFixed(decimals); return; }

    var duration = 1200;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        runCounter(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------------- modal detail pengalaman ---------------- */
  var modal = $('#modal');
  var modalBody = $('#modalBody');
  var modalClose = $('#modalClose');
  var modalBackdrop = $('#modalBackdrop');
  var lastFocused = null;

  function openModal(sourceId) {
    var source = document.getElementById(sourceId);
    if (!source) return;

    lastFocused = document.activeElement;
    modalBody.innerHTML = '';
    modalBody.appendChild(source.cloneNode(true));
    modalBody.firstElementChild.removeAttribute('id');

    modal.classList.add('is-open');
    document.body.classList.add('is-locked');
    modal.scrollTop = 0;
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    modalBody.innerHTML = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  $$('[data-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () { openModal(btn.getAttribute('data-detail')); });
  });
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  /* jebak fokus di dalam modal */
  modal.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var focusables = $$('a[href], button:not([disabled])', modal).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------------- lightbox gambar ---------------- */
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxOpener = null;

  function openLightbox(src, alt) {
    lightboxOpener = document.activeElement;
    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', alt || '');
    lightbox.classList.add('is-open');
    document.body.classList.add('is-locked');
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxImg.setAttribute('src', '');
    if (!modal.classList.contains('is-open')) document.body.classList.remove('is-locked');
    if (lightboxOpener && lightboxOpener.focus) lightboxOpener.focus();
  }

  /* delegasi supaya tombol hasil clone di modal ikut berfungsi */
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest ? e.target.closest('[data-zoom]') : null;
    if (!trigger) return;
    e.preventDefault();
    var img = trigger.querySelector('img');
    openLightbox(trigger.getAttribute('data-zoom'), img ? img.alt : '');
  });

  lightbox.addEventListener('click', closeLightbox);

  /* ---------------- Escape ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (lightbox.classList.contains('is-open')) { closeLightbox(); return; }
    if (modal.classList.contains('is-open')) { closeModal(); return; }
    if (burger.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  /* ---------------- fallback gambar rusak ---------------- */
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (el && el.tagName === 'IMG') el.style.visibility = 'hidden';
  }, true);
})();
