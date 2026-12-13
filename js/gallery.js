/* ==========================================================================
   gallery.js — lightbox untuk galeri foto dokumentasi
   Cara kerja: tombol dengan atribut data-gallery="nama-grup" akan membuka
   pop-up; foto dalam grup yang sama bisa digeser (tombol, panah keyboard, geser jari).
   ========================================================================== */
(function () {
  'use strict';

  var dialog = document.getElementById('gallery-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var root = document.documentElement;
  var image = dialog.querySelector('img');
  var caption = dialog.querySelector('.gallery-dialog-caption');
  var counter = dialog.querySelector('.gallery-dialog-counter');
  var btnClose = dialog.querySelector('.gallery-dialog-close');
  var btnPrev = dialog.querySelector('.gallery-dialog-prev');
  var btnNext = dialog.querySelector('.gallery-dialog-next');

  var items = [];
  var index = 0;
  var lastTrigger = null;

  function groupItems(name) {
    return Array.prototype.slice.call(
      document.querySelectorAll('.gallery-thumb[data-gallery="' + name + '"]')
    );
  }

  function show(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    var thumb = items[index];
    var text = thumb.getAttribute('data-caption') || '';

    image.src = thumb.getAttribute('data-full');
    image.alt = text;
    caption.textContent = text;

    var single = items.length < 2;
    btnPrev.hidden = single;
    btnNext.hidden = single;
    counter.hidden = single;
    counter.textContent = index + 1 + ' / ' + items.length;
  }

  function open(thumb) {
    items = groupItems(thumb.getAttribute('data-gallery'));
    if (!items.length) return;
    lastTrigger = thumb;
    root.classList.add('lightbox-open');
    show(items.indexOf(thumb));
    dialog.showModal();
  }

  // Klik pada foto mana pun di galeri
  document.addEventListener('click', function (event) {
    var thumb = event.target.closest('.gallery-thumb');
    if (thumb) open(thumb);
  });

  btnClose.addEventListener('click', function () {
    dialog.close();
  });
  btnPrev.addEventListener('click', function () {
    show(index - 1);
  });
  btnNext.addEventListener('click', function () {
    show(index + 1);
  });

  // Klik area gelap di luar kotak untuk menutup
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  // Panah keyboard (Esc sudah ditangani <dialog>)
  dialog.addEventListener('keydown', function (event) {
    if (items.length < 2) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  // Geser jari di layar sentuh
  var touchStartX = null;
  image.addEventListener('touchstart', function (event) {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  image.addEventListener('touchend', function (event) {
    if (touchStartX === null || items.length < 2) return;
    var dx = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  dialog.addEventListener('close', function () {
    root.classList.remove('lightbox-open');
    image.removeAttribute('src');
    if (lastTrigger) lastTrigger.focus();
  });

  // Cadangan untuk browser tanpa :has(): sembunyikan galeri yang semua fotonya gagal dimuat
  window.addEventListener('load', function () {
    document.querySelectorAll('.gallery').forEach(function (gallery) {
      if (!gallery.querySelector('.gallery-item')) gallery.hidden = true;
    });
  });
})();
