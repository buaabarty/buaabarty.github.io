/* 造假者与鉴定师：浏览器里训练一个二维生成对抗网络（TensorFlow.js）。
   生成器把 4 个随机数变成画板上的一个点，判别器给画板上每个位置打 0 到 1 分。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return TOOL.t(zh, en); };
  var LRS = [0.0005, 0.001, 0.003, 0.01, 0.03], ZD = 4, BATCH = 128, SHOW = 400, GRID = 56;
  var real = [], G = null, D = null, optG = null, optD = null, zShow = null;
  var it = 0, running = false, hist = [], preset = 'ring', seedN = 1;

  function rnd() { return Math.random(); }
  function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  var PRESETS = {
    ring: { zh: '圆环', en: 'Ring', make: function () { var a = rnd() * 2 * Math.PI, r = 0.6 + gauss() * 0.03; return [r * Math.cos(a), r * Math.sin(a)]; } },
    eight: { zh: '八团', en: '8 clusters', make: function () { var k = Math.floor(rnd() * 8), a = k * Math.PI / 4; return [0.65 * Math.cos(a) + gauss() * 0.04, 0.65 * Math.sin(a) + gauss() * 0.04]; } },
    smile: { zh: '笑脸', en: 'Smiley', make: function () {
      var u = rnd(), a;
      if (u < 0.5) { a = rnd() * 2 * Math.PI; return [0.75 * Math.cos(a) + gauss() * 0.015, 0.75 * Math.sin(a) + gauss() * 0.015]; }
      if (u < 0.65) return [-0.27 + gauss() * 0.04, 0.25 + gauss() * 0.04];
      if (u < 0.8) return [0.27 + gauss() * 0.04, 0.25 + gauss() * 0.04];
      a = Math.PI * (1.15 + 0.7 * rnd()); return [0.42 * Math.cos(a) + gauss() * 0.015, 0.42 * Math.sin(a) + gauss() * 0.015];
    } },
    two: { zh: '两团', en: 'Two blobs', make: function () { var s = rnd() < 0.5 ? -1 : 1; return [0.45 * s + gauss() * 0.08, 0.3 * s + gauss() * 0.08]; } },
    wave: { zh: '波浪线', en: 'Wave', make: function () { var x = rnd() * 1.6 - 0.8; return [x, 0.35 * Math.sin(x * 4) + gauss() * 0.02]; } },
    blank: { zh: '空白画板', en: 'Blank', make: null }
  };

  function makeReal(name) {
    real = [];
    var p = PRESETS[name];
    if (p.make) for (var i = 0; i < 1200; i++) real.push(p.make());
  }

  function mlp(inDim, outDim) {
    var m = tf.sequential();
    m.add(tf.layers.dense({ units: 64, inputShape: [inDim] }));
    m.add(tf.layers.leakyReLU({ alpha: 0.2 }));
    m.add(tf.layers.dense({ units: 64 }));
    m.add(tf.layers.leakyReLU({ alpha: 0.2 }));
    m.add(tf.layers.dense({ units: outDim }));
    return m;
  }
  function init() {
    if (G) { G.dispose(); D.dispose(); }
    if (optG) { optG.dispose(); optD.dispose(); }
    if (zShow) zShow.dispose();
    G = mlp(ZD, 2); D = mlp(2, 1);
    var lr = LRS[+$('lr').value];
    optG = tf.train.adam(lr, 0.5); optD = tf.train.adam(lr, 0.5);
    zShow = tf.randomNormal([SHOW, ZD]);
    it = 0; hist = [];
  }

  function realBatch() {
    var a = new Float32Array(BATCH * 2);
    for (var i = 0; i < BATCH; i++) { var p = real[Math.floor(rnd() * real.length)]; a[2 * i] = p[0] + gauss() * 0.01; a[2 * i + 1] = p[1] + gauss() * 0.01; }
    return tf.tensor2d(a, [BATCH, 2]);
  }
  var bce = function (logits, label) { return tf.losses.sigmoidCrossEntropy(tf.fill(logits.shape, label), logits); };

  function trainStep() {
    var k = +$('dk').value;
    for (var j = 0; j < k; j++) {
      tf.tidy(function () {
        var xr = realBatch(), xf = G.apply(tf.randomNormal([BATCH, ZD]));
        optD.minimize(function () { return bce(D.apply(xr), 1).add(bce(D.apply(xf), 0)); }, false, D.getWeights(true));
      });
    }
    tf.tidy(function () {
      var z = tf.randomNormal([BATCH, ZD]);
      optG.minimize(function () { return bce(D.apply(G.apply(z)), 1); }, false, G.getWeights(true));
    });
    it++;
  }

  // 画板坐标：[-1, 1] × [-1, 1]，y 向上
  var W = 560, px = function (x) { return (x + 1) / 2 * W; }, py = function (y) { return (1 - y) / 2 * W; };
  function draw() {
    var cv = $('board'), g = cv.getContext('2d');
    var fake = tf.tidy(function () { return G.apply(zShow).arraySync(); });
    g.clearRect(0, 0, W, W);
    if ($('heat').checked) {
      var grid = [], i, j;
      for (i = 0; i < GRID; i++) for (j = 0; j < GRID; j++) grid.push([(j + 0.5) / GRID * 2 - 1, 1 - (i + 0.5) / GRID * 2]);
      var s = tf.tidy(function () { return tf.sigmoid(D.apply(tf.tensor2d(grid))).dataSync(); });
      var off = document.createElement('canvas'); off.width = off.height = GRID;
      var oc = off.getContext('2d'), img = oc.createImageData(GRID, GRID);
      for (i = 0; i < GRID * GRID; i++) {
        var v = s[i];
        img.data[4 * i] = 226 - v * 79; img.data[4 * i + 1] = 228 - v * 31; img.data[4 * i + 2] = 233 + v * 20; img.data[4 * i + 3] = 255;
      }
      oc.putImageData(img, 0, 0);
      g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, W, W);
    } else { g.fillStyle = '#f4f4f5'; g.fillRect(0, 0, W, W); }
    g.fillStyle = '#1d4ed8';
    for (var r = 0; r < real.length; r += real.length > 800 ? 2 : 1) { g.beginPath(); g.arc(px(real[r][0]), py(real[r][1]), 2.2, 0, 7); g.fill(); }
    if ($('arrows').checked && it > 0) {
      var sub = fake.slice(0, 90);
      var grads = tf.tidy(function () {
        var x = tf.tensor2d(sub);
        return tf.grad(function (xx) { return D.apply(xx).sum(); })(x).arraySync();
      });
      g.strokeStyle = 'rgba(154,52,18,0.75)'; g.lineWidth = 1.3;
      sub.forEach(function (p, q) {
        var dx = grads[q][0], dy = grads[q][1], n = Math.hypot(dx, dy) || 1, len = Math.min(26, 6 + n * 4);
        var x0 = px(p[0]), y0 = py(p[1]), x1 = x0 + dx / n * len, y1 = y0 - dy / n * len, a = Math.atan2(y1 - y0, x1 - x0);
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1);
        g.lineTo(x1 - 5 * Math.cos(a - 0.5), y1 - 5 * Math.sin(a - 0.5)); g.moveTo(x1, y1); g.lineTo(x1 - 5 * Math.cos(a + 0.5), y1 - 5 * Math.sin(a + 0.5));
        g.stroke();
      });
    }
    g.fillStyle = '#ea580c';
    fake.forEach(function (p) { g.beginPath(); g.arc(px(p[0]), py(p[1]), 2.6, 0, 7); g.fill(); });
    if (!real.length) {
      g.fillStyle = '#52525b'; g.font = '20px sans-serif'; g.textAlign = 'center';
      g.fillText(T('在这里拖动鼠标，画出真数据', 'Drag here to draw the real data'), W / 2, W / 2 - 40);
    }
    // 分数
    var sc = tf.tidy(function () {
      var xr = real.length ? tf.sigmoid(D.apply(realBatch())).mean().dataSync()[0] : NaN;
      var xf = tf.sigmoid(D.apply(G.apply(zShow))).mean().dataSync()[0];
      return [xr, xf];
    });
    if (it > 0) { hist.push(sc); if (hist.length > 600) hist.shift(); }
    $('mIt').textContent = it;
    $('mR').textContent = isNaN(sc[0]) ? '-' : sc[0].toFixed(2);
    $('mF').textContent = sc[1].toFixed(2);
    drawCurve();
  }

  function drawCurve() {
    var cv = $('curve'), g = cv.getContext('2d'), w = cv.width, h = cv.height;
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#a1a1aa'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#71717a'; g.font = '12px sans-serif'; g.fillText('1', 2, 12); g.fillText('0.5', 2, h / 2 - 3); g.fillText('0', 2, h - 3);
    [[0, '#1d4ed8'], [1, '#ea580c']].forEach(function (c) {
      g.strokeStyle = c[1]; g.lineWidth = 2; g.beginPath();
      hist.forEach(function (v, i) { var x = 24 + i / 600 * (w - 28), y = (1 - v[c[0]]) * (h - 6) + 3; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
      g.stroke();
    });
    $('curveNote').textContent = T('蓝线：鉴定师给真点的平均分；橙线：给假点的平均分。两条线都靠近 0.5，说明鉴定师已经分不出来。',
      'Blue: the detective’s average score for real points. Orange: for fake points. When both approach 0.5, the detective can no longer tell them apart.');
  }

  var last = 0;
  function loop(ts) {
    if (!running) return;
    if (!real.length) { setRun(false); return; }
    for (var i = 0; i < 4; i++) trainStep();
    if (ts - last > 50) { draw(); last = ts; }
    requestAnimationFrame(loop);
  }
  function setRun(on) {
    running = on;
    $('play').textContent = on ? T('暂停', 'Pause') : (it ? T('继续训练', 'Continue') : T('开始训练', 'Start training'));
    if (on) requestAnimationFrame(loop);
  }

  function presetButtons() {
    var box = $('presets'); box.innerHTML = '';
    Object.keys(PRESETS).forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button';
      b.className = 'mode-button' + (k === preset ? ' is-active' : '');
      b.textContent = T(PRESETS[k].zh, PRESETS[k].en);
      b.onclick = function () { preset = k; makeReal(k); presetButtons(); init(); setRun(false); draw(); };
      box.appendChild(b);
    });
  }

  // 自己画真数据
  var drawing = 0;
  function toXY(e) { var r = $('board').getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2]; }
  function paint(e) {
    var p = toXY(e);
    if (drawing === 2) real = real.filter(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.08; });
    else for (var i = 0; i < 6; i++) if (real.length < 2500) real.push([p[0] + gauss() * 0.02, p[1] + gauss() * 0.02]);
    if (!running) draw();
  }
  $('board').addEventListener('contextmenu', function (e) { e.preventDefault(); });
  $('board').addEventListener('pointerdown', function (e) { drawing = e.button === 2 ? 2 : 1; $('board').setPointerCapture(e.pointerId); if (preset !== 'mine') { preset = 'mine'; presetButtons(); } paint(e); });
  $('board').addEventListener('pointermove', function (e) { if (drawing) paint(e); });
  $('board').addEventListener('pointerup', function () { drawing = 0; });

  $('play').onclick = function () { setRun(!running); };
  $('reset').onclick = function () { init(); setRun(false); draw(); };
  $('lr').oninput = function () { $('lrv').textContent = LRS[+$('lr').value]; if (optG) { var lr = LRS[+$('lr').value]; optG.dispose(); optD.dispose(); optG = tf.train.adam(lr, 0.5); optD = tf.train.adam(lr, 0.5); } };
  $('dk').oninput = function () { $('dkv').textContent = $('dk').value; };
  $('arrows').onchange = $('heat').onchange = function () { if (!running) draw(); };
  TOOL.onLang(function () { presetButtons(); setRun(running); draw(); });

  $('lrv').textContent = LRS[+$('lr').value]; $('dkv').textContent = $('dk').value;
  makeReal(preset); presetButtons(); init(); setRun(false); draw();
  if (tf.getBackend() !== 'webgl') $('curveNote').insertAdjacentHTML('afterend', '<p class="hint">' + T('这台电脑的浏览器没有用上显卡，训练会比较慢。换用开了硬件加速的 Chrome 或 Edge 会快很多。', 'This browser is not using the graphics card, so training is slow. Chrome or Edge with hardware acceleration is much faster.') + '</p>');
  window.GAN = {
    step: function (n) { for (var i = 0; i < n; i++) trainStep(); draw(); return it; },
    fake: function () { return tf.tidy(function () { return G.apply(zShow).arraySync(); }); },
    pick: function (k) { preset = k; makeReal(k); presetButtons(); init(); draw(); }
  };
})();
