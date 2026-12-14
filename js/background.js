/* ==========================================================================
   background.js — latar futuristik bertema jaringan telekomunikasi
   - Node (titik) yang bergerak pelan
   - Garis koneksi antar node yang berdekatan
   - Paket data yang mengalir menyusuri garis koneksi
   - Partikel digital kecil yang melayang
   Subtle, hemat performa, ikut tema terang/gelap, hormati prefers-reduced-motion.
   ========================================================================== */
(function () {
  'use strict';

  // CSS wallpaper provides the moving background. Disabling canvas loops avoids
  // duplicate background redraws and keeps scrolling stable.
  return;

  var canvas = document.getElementById('network-bg');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var small = false;
  var linkDist = 160;
  var nodes = [];
  var packets = [];
  var particles = [];
  var streaks = [];
  var rafId = 0;
  var lastTime = 0;
  var spawnTimer = 0;
  var pointer = { x: -9999, y: -9999, active: false };
  var palette;

  /* --- Warna mengikuti tema (alpha dijaga rendah agar teks tetap terbaca) --- */
  function readTheme() {
    var dark = root.getAttribute('data-theme') === 'dark';
    palette = dark
      ? { node: '147,197,253', line: '96,165,250', packet: '190,226,255', streak: '125,190,255',
          lineAlpha: 0.26, nodeAlpha: 0.8, packetAlpha: 0.95, particleAlpha: 0.5, streakAlpha: 0.28, glowAlpha: 0.1 }
      : { node: '11,92,173', line: '11,92,173', packet: '8,71,136', streak: '11,92,173',
          lineAlpha: 0.18, nodeAlpha: 0.55, packetAlpha: 0.8, particleAlpha: 0.32, streakAlpha: 0.16, glowAlpha: 0.07 };
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  /* --- Inisialisasi ukuran & elemen ---------------------------------------- */
  function setup() {
    small = window.innerWidth < 720;
    dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    linkDist = small ? 120 : 165;

    var nodeCount = Math.round((width * height) / (small ? 17000 : 21000));
    nodeCount = Math.max(small ? 16 : 26, Math.min(nodeCount, small ? 34 : 68));

    nodes = [];
    for (var i = 0; i < nodeCount; i++) {
      nodes.push({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.3, 0.3),
        vy: rand(-0.3, 0.3),
        r: rand(1.1, 2.1),
        phase: rand(0, Math.PI * 2)
      });
    }

    var particleCount = small ? 16 : 34;
    particles = [];
    for (var j = 0; j < particleCount; j++) {
      particles.push({
        x: rand(0, width),
        y: rand(0, height),
        vy: rand(-0.55, -0.18),
        size: rand(0.8, 1.6),
        phase: rand(0, Math.PI * 2)
      });
    }

    // Aliran data: garis tipis yang melintas pelan, seperti data di serat optik
    streaks = [];
    var streakCount = small ? 3 : 6;
    for (var m = 0; m < streakCount; m++) {
      streaks.push(newStreak(true));
    }

    packets = [];
  }

  function newStreak(anywhere) {
    var len = rand(90, 240);
    return {
      y: rand(0.05, 0.95) * height,
      x: anywhere ? rand(-len, width) : -len,
      len: len,
      speed: rand(1.2, 2.6),
      alpha: rand(0.5, 1)
    };
  }

  function neighbors(index) {
    var list = [];
    var a = nodes[index];
    for (var i = 0; i < nodes.length; i++) {
      if (i === index) continue;
      var dx = nodes[i].x - a.x;
      var dy = nodes[i].y - a.y;
      if (dx * dx + dy * dy < linkDist * linkDist) list.push(i);
    }
    return list;
  }

  /* --- Paket data: bergerak dari node ke node tetangganya ------------------- */
  function spawnPacket() {
    var maxPackets = small ? 5 : 11;
    if (packets.length >= maxPackets || nodes.length < 2) return;

    var from = Math.floor(Math.random() * nodes.length);
    var list = neighbors(from);
    if (!list.length) return;

    packets.push({
      from: from,
      to: list[Math.floor(Math.random() * list.length)],
      t: 0,
      hops: 0,
      maxHops: 2 + Math.floor(Math.random() * 3)
    });
  }

  /* --- Update posisi ---------------------------------------------------------- */
  function update(dt) {
    var i;
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      n.phase += 0.02 * dt;
      if (n.x < -20) n.x = width + 20;
      else if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20;
      else if (n.y > height + 20) n.y = -20;
    }

    for (i = 0; i < streaks.length; i++) {
      var st = streaks[i];
      st.x += st.speed * dt;
      if (st.x > width + 10) streaks[i] = newStreak(false);
    }

    for (i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.y += p.vy * dt;
      p.phase += 0.03 * dt;
      if (p.y < -10) {
        p.y = height + 10;
        p.x = rand(0, width);
      }
    }

    for (i = packets.length - 1; i >= 0; i--) {
      var k = packets[i];
      var a = nodes[k.from];
      var b = nodes[k.to];
      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;

      if (dist > linkDist * 1.25) { // tautan terputus karena node menjauh
        packets.splice(i, 1);
        continue;
      }

      k.t += (1.7 * dt) / dist; // kecepatan tetap dalam piksel, bukan dalam persen jarak

      if (k.t >= 1) {
        k.hops += 1;
        var next = neighbors(k.to).filter(function (idx) { return idx !== k.from; });
        if (k.hops < k.maxHops && next.length) {
          k.from = k.to;
          k.to = next[Math.floor(Math.random() * next.length)];
          k.t = 0;
        } else {
          packets.splice(i, 1);
        }
      }
    }
  }

  /* --- Gambar ------------------------------------------------------------------ */
  function draw() {
    ctx.clearRect(0, 0, width, height);
    var i, j;

    // Aliran data (garis yang melintas)
    for (i = 0; i < streaks.length; i++) {
      var sk = streaks[i];
      var sg = ctx.createLinearGradient(sk.x - sk.len, sk.y, sk.x, sk.y);
      sg.addColorStop(0, 'rgba(' + palette.streak + ',0)');
      sg.addColorStop(1, 'rgba(' + palette.streak + ',' + (palette.streakAlpha * sk.alpha).toFixed(3) + ')');
      ctx.strokeStyle = sg;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sk.x - sk.len, sk.y);
      ctx.lineTo(sk.x, sk.y);
      ctx.stroke();
    }

    // Garis koneksi antar node
    ctx.lineWidth = 1;
    for (i = 0; i < nodes.length; i++) {
      for (j = i + 1; j < nodes.length; j++) {
        var dx = nodes[i].x - nodes[j].x;
        var dy = nodes[i].y - nodes[j].y;
        var d2 = dx * dx + dy * dy;
        if (d2 < linkDist * linkDist) {
          var alpha = (1 - Math.sqrt(d2) / linkDist) * palette.lineAlpha;
          ctx.strokeStyle = 'rgba(' + palette.line + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Garis ke kursor (hanya di perangkat dengan mouse)
    if (pointer.active) {
      for (i = 0; i < nodes.length; i++) {
        var px = nodes[i].x - pointer.x;
        var py = nodes[i].y - pointer.y;
        var pd = Math.sqrt(px * px + py * py);
        if (pd < 150) {
          ctx.strokeStyle =
            'rgba(' + palette.line + ',' + ((1 - pd / 150) * palette.lineAlpha * 1.6).toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    // Node (berdenyut halus)
    for (i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var pulse = 0.75 + 0.25 * Math.sin(n.phase);
      // lingkaran cahaya halus di sekeliling node
      ctx.fillStyle = 'rgba(' + palette.node + ',' + (palette.glowAlpha * pulse).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(' + palette.node + ',' + (palette.nodeAlpha * pulse).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Partikel digital
    for (i = 0; i < particles.length; i++) {
      var p = particles[i];
      var flicker = 0.4 + 0.6 * Math.abs(Math.sin(p.phase));
      ctx.fillStyle = 'rgba(' + palette.node + ',' + (palette.particleAlpha * flicker).toFixed(3) + ')';
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }

    // Paket data yang mengalir di garis koneksi (dengan ekor singkat)
    for (i = 0; i < packets.length; i++) {
      var k = packets[i];
      var a = nodes[k.from];
      var b = nodes[k.to];
      var x = a.x + (b.x - a.x) * k.t;
      var y = a.y + (b.y - a.y) * k.t;
      var tt = Math.max(0, k.t - 0.12);
      var tx = a.x + (b.x - a.x) * tt;
      var ty = a.y + (b.y - a.y) * tt;

      var grad = ctx.createLinearGradient(tx, ty, x, y);
      grad.addColorStop(0, 'rgba(' + palette.packet + ',0)');
      grad.addColorStop(1, 'rgba(' + palette.packet + ',' + palette.packetAlpha + ')');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = 'rgba(' + palette.packet + ',' + palette.packetAlpha + ')';
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* --- Loop animasi ------------------------------------------------------------ */
  function frame(now) {
    var dt = Math.min(50, now - lastTime) / 16.67; // 1 = satu frame pada 60fps
    lastTime = now;

    spawnTimer += dt;
    if (spawnTimer > 28) { // sekitar tiap 0,45 detik
      spawnTimer = 0;
      spawnPacket();
    }

    update(dt);
    draw();
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (rafId || reduceMotion) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  /* --- Inisialisasi dan pendengar kejadian ----------------------------------- */
  readTheme();
  setup();
  draw();
  start();

  // Berhenti saat tab tidak terlihat (hemat baterai)
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  // Ukuran layar berubah
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      setup();
      draw();
    }, 180);
  });

  // Ganti tema terang/gelap
  if (window.MutationObserver) {
    new MutationObserver(function () {
      readTheme();
      if (reduceMotion) draw();
    }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // Interaksi kursor (hanya mouse, bukan layar sentuh)
  window.addEventListener('pointermove', function (event) {
    if (event.pointerType !== 'mouse') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  document.addEventListener('mouseleave', function () {
    pointer.active = false;
  });
})();
