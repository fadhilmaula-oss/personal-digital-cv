/* ==========================================================================
   animations.js — Lenis (smooth scroll) + GSAP
   1. Smooth scroll (Lenis) disinkronkan dengan ScrollTrigger
   2. Judul section muncul per kata
   3. Urutan kemunculan konten per section: judul -> caption -> isi -> elemen pendukung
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
  if (reduceMotion || window.innerWidth < 768 || !window.gsap || !window.ScrollTrigger) {
    showAll();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ------------------------------------------------------------------------
     1. Smooth scroll (Lenis)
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
  var titleStartedAt = new WeakMap(); // section -> waktu judulnya mulai beranimasi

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
    var section = title.closest('section');
    gsap.set(inners, { yPercent: 115 });

    gsap.to(inners, {
      yPercent: 0,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.09,
      scrollTrigger: {
        trigger: title,
        start: 'top 88%',
        once: true,
        onEnter: function () {
          if (section) titleStartedAt.set(section, performance.now());
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Hero: teks pendukung muncul bertahap setelah judul
     ------------------------------------------------------------------------ */
  var heroBits = gsap.utils.toArray('.hero-lead, .hero-meta, .hero-actions, .hero-summary');
  gsap.set(heroBits, { opacity: 0, y: 20 });
  gsap.to(heroBits, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.14,
    delay: 0.55,
    clearProps: 'opacity,transform' // dibersihkan agar hover CSS tetap berfungsi
  });

  /* ------------------------------------------------------------------------
     4. Urutan kemunculan konten tiap section
        Urutan: judul -> caption -> isi utama -> elemen pendukung (kartu, daftar)
        Tiap elemen diberi jeda sendiri, sehingga tidak pernah muncul bersamaan.
     ------------------------------------------------------------------------ */
  var TEXT_SELECTOR = '.section-intro, .body-prose, .subsection-title';
  var ALL_SELECTOR =
    TEXT_SELECTOR + ', .about-photo-wrap, .edu-item, .timeline-item, .noc-inspector, ' +
    '.project-item, .skill-group, .cert-item, .contact-panel';

  var candidates = gsap.utils.toArray(ALL_SELECTOR).filter(function (el) {
    return !el.closest('.project-detail') && !el.closest('.hero');
  });

  // Buang elemen yang berada di dalam elemen lain dalam daftar (hindari animasi ganda)
  var targets = candidates.filter(function (el) {
    return !candidates.some(function (other) {
      return other !== el && other.contains(el);
    });
  });

  var isMobile = window.innerWidth < 768;

  targets.forEach(function (el) {
    var isText = el.matches(TEXT_SELECTOR);
    gsap.set(el, { opacity: 0, y: isText ? 18 : isMobile ? 24 : 34 });
  });

  var queue = [];
  var flushTimer = null;

  function flushQueue() {
    flushTimer = null;
    var items = queue.splice(0, queue.length);

    // Urutkan sesuai urutan di halaman (atas ke bawah)
    items.sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

    // Jeda dasar: konten menunggu judul section memulai animasinya
    var bySection = new Map();

    items.forEach(function (el) {
      var section = el.closest('section');
      var state = bySection.get(section);

      if (!state) {
        var startedAt = titleStartedAt.get(section);
        var sinceTitle = startedAt ? (performance.now() - startedAt) / 1000 : 0;
        state = {
          base: Math.max(0.12, 0.55 - sinceTitle), // judul dulu, lalu isi
          order: 0,
          // "Tentang Saya" diberi irama lebih lambat agar tiap blok terbaca terpisah
          step: section && section.id === 'tentang' ? 0.24 : 0.14
        };
        bySection.set(section, state);
      }

      var delay;
      if (el.classList.contains('about-photo-wrap')) {
        delay = 0.1; // foto mengikuti judul, tanpa menunggu teks
      } else {
        delay = state.base + state.order * state.step;
        state.order += 1;
      }

      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: delay,
        ease: 'power3.out',
        clearProps: 'opacity,transform' // dibersihkan agar hover CSS tetap berfungsi
      });
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          queue.push(entry.target);
        });
        if (queue.length && !flushTimer) {
          flushTimer = setTimeout(flushQueue, 70);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );

    targets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    // Browser lama tanpa IntersectionObserver: tampilkan langsung
    gsap.set(targets, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
  }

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
