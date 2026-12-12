/* ==========================================================================
   animations.js — Lenis (smooth scroll) + GSAP/ScrollTrigger
   1. Smooth scroll
   2. Judul muncul per kata saat di-scroll
   3. Animasi masuk kartu
   (Hover diatur lewat CSS di animations.css)
   Butuh: gsap, ScrollTrigger, Lenis dimuat lebih dulu di index.html
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showAll() {
    root.classList.remove('anim-pending');
  }

  // Jika gerak dikurangi atau library gagal dimuat: tampilkan konten biasa
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) {
    showAll();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------------
     1. Smooth scroll (Lenis) disinkronkan dengan ScrollTrigger
     ------------------------------------------------------------------------ */
  var lenis = null;

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Klik menu (#section) ikut smooth scroll dengan memperhitungkan navbar sticky
    var header = document.getElementById('site-header');
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var hash = link.getAttribute('href');
      if (hash.length < 2 || link.classList.contains('skip-link')) return;

      link.addEventListener('click', function (event) {
        var isTop = hash === '#top';
        var target = isTop ? null : document.querySelector(hash);
        if (!isTop && !target) return;

        event.preventDefault();
        var offset = header ? -(header.offsetHeight + 8) : 0;
        lenis.scrollTo(isTop ? 0 : target, { offset: isTop ? 0 : offset, duration: 1.2 });
        if (window.history && history.pushState) {
          history.pushState(null, '', hash);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Judul muncul per kata
     ------------------------------------------------------------------------ */
  function splitWords(el) {
    var text = el.textContent.trim();
    var words = text.split(/\s+/);
    var inners = [];

    el.setAttribute('aria-label', text); // pembaca layar tetap membaca judul utuh
    el.textContent = '';

    words.forEach(function (word, index) {
      var mask = document.createElement('span');
      mask.className = 'word';
      mask.setAttribute('aria-hidden', 'true');

      var inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;

      mask.appendChild(inner);
      el.appendChild(mask);
      if (index < words.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
      inners.push(inner);
    });

    return inners;
  }

  document.querySelectorAll('.hero-title, .section-title').forEach(function (title) {
    var inners = splitWords(title);
    gsap.set(inners, { yPercent: 115 });

    gsap.to(inners, {
      yPercent: 0,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.09,
      scrollTrigger: {
        trigger: title,
        start: 'top 88%',
        once: true
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Animasi masuk: bagian hero (saat halaman dibuka) dan kartu (saat scroll)
     ------------------------------------------------------------------------ */
  var heroBits = gsap.utils.toArray('.hero-lead, .hero-meta, .hero-actions');
  gsap.set(heroBits, { opacity: 0, y: 20 });
  gsap.to(heroBits, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.12,
    delay: 0.45,
    clearProps: 'opacity,transform' // dibersihkan agar hover CSS tetap berfungsi
  });

  var cards = gsap.utils.toArray(
    '.project-item, .timeline-item, .skill-group, .cert-item, .edu-item, .noc-inspector, .contact-panel'
  );
  var distance = window.innerWidth < 768 ? 24 : 36;

  gsap.set(cards, { opacity: 0, y: distance });

  ScrollTrigger.batch(cards, {
    start: 'top 90%',
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.12,
        overwrite: true,
        clearProps: 'opacity,transform'
      });
    }
  });

  /* ------------------------------------------------------------------------
     Semua keadaan awal sudah dipasang: tampilkan halaman, lalu hitung ulang posisi
     ------------------------------------------------------------------------ */
  showAll();

  window.addEventListener('load', function () {
    ScrollTrigger.refresh();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      ScrollTrigger.refresh();
    });
  }
  // Rincian proyek yang dibuka/tutup mengubah tinggi halaman
  document.querySelectorAll('.project-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      setTimeout(function () {
        ScrollTrigger.refresh();
      }, 50);
    });
  });
})();
