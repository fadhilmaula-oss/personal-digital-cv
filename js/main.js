(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Toggle Mode Terang / Gelap (disimpan di localStorage)
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  var root = document.documentElement;

  function applyThemeState(theme) {
    root.setAttribute('data-theme', theme);
    var isDark = theme === 'dark';

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'
      );
    }

    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Terang' : 'Gelap';
    }
  }

  applyThemeState(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyThemeState(nextTheme);
      try {
        localStorage.setItem('cv-theme', nextTheme);
      } catch (err) {
        // Abaikan jika penyimpanan lokal dibatasi
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Menu Navigasi Seluler & Efek Kaca Navbar saat Scroll
     ------------------------------------------------------------------------ */
  var siteHeader = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function updateHeaderScrollState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  updateHeaderScrollState();
  window.addEventListener('scroll', updateHeaderScrollState, { passive: true });

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
    mobileNav.hidden = !isOpen;
    if (siteHeader) {
      siteHeader.classList.toggle('is-menu-open', isOpen);
    }
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Highlight Section Aktif pada Navigasi Sticky
     ------------------------------------------------------------------------ */
  var navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  var sections = document.querySelectorAll('main section[id]');

  function setActiveNav(sectionId) {
    navLinks.forEach(function (link) {
      var target = link.getAttribute('href');
      if (target === '#' + sectionId) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Tombol "Salin email" dengan feedback "Email disalin"
     ------------------------------------------------------------------------ */
  var copyButtons = document.querySelectorAll('.copy-email-btn');
  var feedbackTimers = new WeakMap();

  function fallbackCopy(text) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(temp);
    return ok;
  }

  function showCopyFeedback(button, success) {
    var container = button.closest('.hero-copy, .contact-actions');
    var feedbackEl = container ? container.querySelector('.copy-feedback') : null;
    var labelEl = button.querySelector('.copy-email-text');

    if (labelEl) {
      labelEl.textContent = success ? 'Email disalin' : 'Salin manual';
    }
    if (feedbackEl) {
      feedbackEl.textContent = success
        ? 'Email disalin: ' + button.getAttribute('data-email')
        : 'Tidak dapat menyalin otomatis. Silakan salin alamat email secara manual.';
    }

    var prevTimer = feedbackTimers.get(button);
    if (prevTimer) {
      clearTimeout(prevTimer);
    }

    var timer = setTimeout(function () {
      if (labelEl) labelEl.textContent = 'Salin email';
      if (feedbackEl) feedbackEl.textContent = '';
    }, 3000);

    feedbackTimers.set(button, timer);
  }

  copyButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var email = button.getAttribute('data-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showCopyFeedback(button, true);
          })
          .catch(function () {
            showCopyFeedback(button, fallbackCopy(email));
          });
      } else {
        showCopyFeedback(button, fallbackCopy(email));
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Buka / Tutup Rincian Proyek
     ------------------------------------------------------------------------ */
  var projectToggles = document.querySelectorAll('.project-toggle');

  projectToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var targetId = toggle.getAttribute('aria-controls');
      var detailEl = targetId ? document.getElementById(targetId) : null;
      if (!detailEl) return;

      var isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      var nextExpanded = !isExpanded;

      toggle.setAttribute('aria-expanded', String(nextExpanded));
      detailEl.hidden = !nextExpanded;

      var span = toggle.querySelector('span');
      if (span) {
        span.textContent = nextExpanded ? 'Tutup rincian' : 'Lihat rincian';
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Interaksi Khas NOC: Tab Alur Pemantauan Site 3T (MSS BAKTI)
     ------------------------------------------------------------------------ */
  var nocTabs = document.querySelectorAll('.noc-tab');
  var nocPanels = document.querySelectorAll('.noc-panel');

  function activateNocTab(selectedTab) {
    var targetPanelId = selectedTab.getAttribute('aria-controls');

    nocTabs.forEach(function (tab) {
      var isSelected = tab === selectedTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    nocPanels.forEach(function (panel) {
      var shouldShow = panel.id === targetPanelId;
      panel.hidden = !shouldShow;
      panel.classList.toggle('is-active', shouldShow);
    });
  }

  if (nocTabs.length > 0) {
    nocTabs.forEach(function (tab, index) {
      tab.setAttribute('tabindex', index === 0 ? '0' : '-1');

      tab.addEventListener('click', function () {
        activateNocTab(tab);
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = null;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % nocTabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + nocTabs.length) % nocTabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = nocTabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          nocTabs[nextIndex].focus();
          activateNocTab(nocTabs[nextIndex]);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Pratinjau Sertifikat (lightbox)
     ------------------------------------------------------------------------ */
  var certDialog = document.getElementById('cert-dialog');

  if (certDialog && typeof certDialog.showModal === 'function') {
    var certImg = certDialog.querySelector('img');
    var certCaption = certDialog.querySelector('.cert-dialog-caption');
    var certClose = certDialog.querySelector('.cert-dialog-close');

    document.querySelectorAll('[data-cert-full]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        certImg.src = btn.getAttribute('data-cert-full');
        certImg.alt = 'Sertifikat ' + btn.getAttribute('data-cert-title');
        certCaption.textContent = btn.getAttribute('data-cert-title');
        root.classList.add('cert-open');
        certDialog.showModal();
      });
    });

    certClose.addEventListener('click', function () {
      certDialog.close();
    });

    // Klik area gelap di luar gambar untuk menutup
    certDialog.addEventListener('click', function (event) {
      if (event.target === certDialog) certDialog.close();
    });

    certDialog.addEventListener('close', function () {
      root.classList.remove('cert-open');
    });
  }

  /* ------------------------------------------------------------------------
     8. Custom Cursor & Magnetic Controls
     ------------------------------------------------------------------------ */
  var cursor = document.querySelector('.custom-cursor');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursor && finePointer && !reduceMotion) {
    window.addEventListener('mousemove', function (event) {
      cursor.classList.add('is-visible');
      cursor.style.left = event.clientX + 'px';
      cursor.style.top = event.clientY + 'px';
    }, { passive: true });

    document.addEventListener('mouseover', function (event) {
      if (event.target.closest('a, button, .gallery-thumb, .cert-thumb')) {
        cursor.classList.add('is-active');
      }
    });

    document.addEventListener('mouseout', function (event) {
      if (event.target.closest('a, button, .gallery-thumb, .cert-thumb')) {
        cursor.classList.remove('is-active');
      }
    });

    document.querySelectorAll('.btn, .header-cta, .theme-toggle').forEach(function (control) {
      control.addEventListener('mousemove', function (event) {
        if (typeof control.animate !== 'function') return;
        var rect = control.getBoundingClientRect();
        if (!rect) return;
        var x = (event.clientX - rect.left - rect.width / 2) * 0.12;
        var y = (event.clientY - rect.top - rect.height / 2) * 0.12;
        control.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
      });

      control.addEventListener('mouseleave', function () {
        control.style.transform = '';
      });
    });
  }
})();
