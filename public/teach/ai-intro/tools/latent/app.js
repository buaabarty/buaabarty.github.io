/* 隐空间调音台：数据在 data.js（window.LATENT），由课程仓库 工具脚本/gen_latent_data.py 训练两个隐变量的变分自编码器得到。
   浏览器里只跑解码器：2 个数 → 256 → 512 → 784 个像素。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return TOOL.t(zh, en); };
  var R = 3, COLORS = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'];
  var cur = 'mnist', z = [0, 0], A = null, B = null, net = {}, tourT = null;

  function unq(o) {
    var raw = atob(o.b64), a = new Float32Array(raw.length);
    for (var i = 0; i < raw.length; i++) { var v = raw.charCodeAt(i); a[i] = (v > 127 ? v - 256 : v) * o.s; }
    return a;
  }
  Object.keys(LATENT.sets).forEach(function (k) {
    net[k] = LATENT.sets[k].dec.map(function (l) { return { W: unq(l.W), b: unq(l.b), n: l.W.shape[0], m: l.W.shape[1] }; });
  });
  function decode(z0, z1) {
    var h = new Float32Array([z0, z1]), L = net[cur];
    for (var k = 0; k < L.length; k++) {
      var l = L[k], o = new Float32Array(l.m);
      for (var j = 0; j < l.m; j++) o[j] = l.b[j];
      for (var i = 0; i < l.n; i++) { var x = h[i]; if (!x) continue; var off = i * l.m; for (j = 0; j < l.m; j++) o[j] += x * l.W[off + j]; }
      for (j = 0; j < l.m; j++) o[j] = k < L.length - 1 ? Math.max(0, o[j]) : 1 / (1 + Math.exp(-o[j]));
      h = o;
    }
    return h;
  }
  function paint(ctx, px, x, y) {
    var img = ctx.createImageData(28, 28);
    for (var i = 0; i < 784; i++) { var v = Math.round(px[i] * 255); img.data[4 * i] = img.data[4 * i + 1] = img.data[4 * i + 2] = v; img.data[4 * i + 3] = 255; }
    ctx.putImageData(img, x, y);
  }

  var M = 520, mx = function (v) { return (v + R) / (2 * R) * M; }, my = function (v) { return (R - v) / (2 * R) * M; };
  var base = null;
  function drawBase() {
    base = document.createElement('canvas'); base.width = base.height = M;
    var g = base.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, M, M);
    g.strokeStyle = '#e4e4e7';
    for (var v = -R; v <= R; v++) { g.beginPath(); g.moveTo(mx(v), 0); g.lineTo(mx(v), M); g.moveTo(0, my(v)); g.lineTo(M, my(v)); g.stroke(); }
    LATENT.sets[cur].pts.forEach(function (p) { g.fillStyle = COLORS[p[2]]; g.globalAlpha = 0.55; g.beginPath(); g.arc(mx(p[0]), my(p[1]), 2.4, 0, 7); g.fill(); });
    g.globalAlpha = 1;
    var lg = $('legend'), s = LATENT.sets[cur], names = TOOL.lang === 'en' && s.classes_en ? s.classes_en : s.classes;
    lg.innerHTML = names.map(function (n, i) { return '<span><i style="background:' + COLORS[i] + '"></i>' + n + '</span>'; }).join('');
  }
  function drawMap() {
    var g = $('map').getContext('2d');
    g.drawImage(base, 0, 0);
    if (A && B) { g.strokeStyle = '#111'; g.setLineDash([5, 4]); g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx(A[0]), my(A[1])); g.lineTo(mx(B[0]), my(B[1])); g.stroke(); g.setLineDash([]); }
    [[A, 'A'], [B, 'B']].forEach(function (p) {
      if (!p[0]) return;
      g.fillStyle = '#111'; g.font = 'bold 16px sans-serif'; g.textAlign = 'center';
      g.fillText(p[1], mx(p[0][0]), my(p[0][1]) - 9); g.beginPath(); g.arc(mx(p[0][0]), my(p[0][1]), 4, 0, 7); g.fill();
    });
    var x = mx(z[0]), y = my(z[1]);
    g.strokeStyle = '#111'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 10, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x - 6, y); g.moveTo(x + 6, y); g.lineTo(x + 16, y); g.moveTo(x, y - 16); g.lineTo(x, y - 6); g.moveTo(x, y + 6); g.lineTo(x, y + 16); g.stroke();
  }
  function update() {
    paint($('out').getContext('2d'), decode(z[0], z[1]), 0, 0);
    $('z1').value = z[0]; $('z2').value = z[1];
    $('z1v').textContent = z[0].toFixed(2); $('z2v').textContent = z[1].toFixed(2);
    $('coord').textContent = '( ' + z[0].toFixed(2) + ' , ' + z[1].toFixed(2) + ' )';
    drawMap();
  }
  function drawGrid() {
    var n = 15, cv = $('grid'); cv.width = cv.height = n * 28;
    var g = cv.getContext('2d');
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      var a = -R + (j + 0.5) * 2 * R / n, b = R - (i + 0.5) * 2 * R / n;
      paint(g, decode(a, b), j * 28, i * 28);
    }
  }
  function drawStrip() {
    var g = $('strip').getContext('2d');
    if (!A || !B) { g.fillStyle = '#000'; g.fillRect(0, 0, 280, 28); return; }
    for (var k = 0; k < 10; k++) { var t = k / 9; paint(g, decode(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t), k * 28, 0); }
  }

  function setButtons() {
    var box = $('sets'); box.innerHTML = '';
    [['mnist', '手写数字', 'Handwritten digits'], ['fashion', '服装', 'Clothing']].forEach(function (d) {
      var b = document.createElement('button'); b.type = 'button';
      b.className = 'mode-button' + (d[0] === cur ? ' is-active' : '');
      b.textContent = T(d[1], d[2]);
      b.onclick = function () { stopTour(); cur = d[0]; A = B = null; setButtons(); drawBase(); drawGrid(); drawStrip(); update(); };
      box.appendChild(b);
    });
  }

  var dragging = false;
  function fromEvent(e) { var r = $('map').getBoundingClientRect(); var c = function (v) { return Math.max(-R, Math.min(R, v)); }; return [c(((e.clientX - r.left) / r.width) * 2 * R - R), c(R - ((e.clientY - r.top) / r.height) * 2 * R)]; }
  $('map').addEventListener('pointerdown', function (e) { stopTour(); dragging = true; $('map').setPointerCapture(e.pointerId); z = fromEvent(e); update(); });
  $('map').addEventListener('pointermove', function (e) { if (dragging) { z = fromEvent(e); update(); } });
  $('map').addEventListener('pointerup', function () { dragging = false; });
  $('grid').addEventListener('click', function (e) {
    var r = $('grid').getBoundingClientRect(), n = 15, j = Math.floor((e.clientX - r.left) / r.width * n), i = Math.floor((e.clientY - r.top) / r.height * n);
    stopTour(); z = [-R + (j + 0.5) * 2 * R / n, R - (i + 0.5) * 2 * R / n]; update();
  });
  $('z1').oninput = function () { stopTour(); z[0] = +this.value; update(); };
  $('z2').oninput = function () { stopTour(); z[1] = +this.value; update(); };
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  $('rand').onclick = function () { stopTour(); z = [Math.max(-R, Math.min(R, gauss())), Math.max(-R, Math.min(R, gauss()))]; update(); };
  $('setA').onclick = function () { A = z.slice(); drawStrip(); drawMap(); };
  $('setB').onclick = function () { B = z.slice(); drawStrip(); drawMap(); };
  $('ab').oninput = function () {
    if (!A || !B) return;
    stopTour(); var t = +this.value; z = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; update();
  };
  function stopTour() { if (tourT) { clearInterval(tourT); tourT = null; $('tour').textContent = T('自动漫游', 'Take a walk'); } }
  $('tour').onclick = function () {
    if (tourT) { stopTour(); return; }
    var t = 0; $('tour').textContent = T('停下', 'Stop');
    tourT = setInterval(function () { t += 0.012; z = [2.2 * Math.sin(t * 1.3), 2.2 * Math.sin(t * 1.7 + 1)]; update(); }, 40);
  };
  TOOL.onLang(function () { setButtons(); drawBase(); update(); if (!tourT) $('tour').textContent = T('自动漫游', 'Take a walk'); });

  setButtons(); drawBase(); drawGrid(); drawStrip(); update();
})();
