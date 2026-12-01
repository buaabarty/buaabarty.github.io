// 摄像头看图流水线（第4讲）：灰度 → 高斯模糊 → 3×3 卷积 → 负数归零 → 最大池化，全部手写在 160×120 的画面上实时计算；
// 另有一个小网络 MobileNet V2（宽度 0.5，ImageNet 1000 类，TensorFlow.js 图模型，模型文件放在本目录 model/）给出前五个猜测。
(function () {
  'use strict';
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var $ = function (id) { return document.getElementById(id); };
  var W = 160, H = 120;
  var video = $('video'), src = document.createElement('canvas'); src.width = W; src.height = H;
  var sctx = src.getContext('2d', { willReadFrequently: true });
  var live = false, frozen = false, still = null, model = null, busy = false, lastPred = 0;

  var KERNELS = [
    ['竖边', 'Vertical edges', [-1, 0, 1, -2, 0, 2, -1, 0, 1]],
    ['横边', 'Horizontal edges', [-1, -2, -1, 0, 0, 0, 1, 2, 1]],
    ['所有边缘', 'All edges', [-1, -1, -1, -1, 8, -1, -1, -1, -1]],
    ['锐化', 'Sharpen', [0, -1, 0, -1, 5, -1, 0, -1, 0]],
    ['浮雕', 'Emboss', [-2, -1, 0, -1, 1, 1, 0, 1, 2]]
  ];
  function kernOpts() {
    var v = $('kern').value || '0';
    $('kern').innerHTML = KERNELS.map(function (k, i) { return '<option value="' + i + '">' + T(k[0], k[1]) + '</option>'; }).join('');
    $('kern').value = v;
    $('kv').innerHTML = KERNELS[+v][2].map(function (x) { return '<span>' + String(x).replace('-', '−') + '</span>'; }).join('');
  }

  // ---------- 计算 ----------
  function gray(rgba) {
    var g = new Float32Array(W * H);
    for (var i = 0; i < W * H; i++) g[i] = 0.299 * rgba[4 * i] + 0.587 * rgba[4 * i + 1] + 0.114 * rgba[4 * i + 2];
    return g;
  }
  function gaussKernel(sigma) {
    if (sigma <= 0) return [1];
    var r = Math.ceil(3 * sigma), k = [], s = 0;
    for (var i = -r; i <= r; i++) { var v = Math.exp(-i * i / (2 * sigma * sigma)); k.push(v); s += v; }
    return k.map(function (v) { return v / s; });
  }
  function blur(g, k) {  // 高斯核可以拆成先横后竖两遍一维卷积，边缘处取最近的像素
    var r = (k.length - 1) / 2, t = new Float32Array(W * H), o = new Float32Array(W * H), x, y, j, s;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      for (s = 0, j = -r; j <= r; j++) s += k[j + r] * g[y * W + Math.min(W - 1, Math.max(0, x + j))];
      t[y * W + x] = s;
    }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      for (s = 0, j = -r; j <= r; j++) s += k[j + r] * t[Math.min(H - 1, Math.max(0, y + j)) * W + x];
      o[y * W + x] = s;
    }
    return o;
  }
  function conv3(g, k) {
    var o = new Float32Array(W * H);
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var s = 0;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++)
        s += k[(dy + 1) * 3 + dx + 1] * g[Math.min(H - 1, Math.max(0, y + dy)) * W + Math.min(W - 1, Math.max(0, x + dx))];
      o[y * W + x] = s;
    }
    return o;
  }
  function pool(g, w, h) {
    var w2 = w >> 1, h2 = h >> 1, o = new Float32Array(w2 * h2);
    for (var y = 0; y < h2; y++) for (var x = 0; x < w2; x++)
      o[y * w2 + x] = Math.max(g[2 * y * w + 2 * x], g[2 * y * w + 2 * x + 1], g[(2 * y + 1) * w + 2 * x], g[(2 * y + 1) * w + 2 * x + 1]);
    return { d: o, w: w2, h: h2 };
  }

  // ---------- 画 ----------
  function put(id, data, w, h, map) {
    var c = $(id); c.width = w; c.height = h;
    var ctx = c.getContext('2d'), im = ctx.createImageData(w, h);
    for (var i = 0; i < w * h; i++) {
      var v = map ? map(data[i]) : data[i];
      v = v < 0 ? 0 : v > 255 ? 255 : v;
      im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
  }

  function process() {
    var img = sctx.getImageData(0, 0, W, H);
    var c0 = $('c0').getContext('2d'); c0.putImageData(img, 0, 0);
    var g = gray(img.data); put('c1', g, W, H);
    var sigma = +$('sigma').value, gk = gaussKernel(sigma);
    $('sv').textContent = sigma;
    $('gnote').textContent = sigma > 0
      ? T('小窗宽 ' + gk.length + ' 格，中心权重 ' + gk[(gk.length - 1) / 2].toFixed(2) + '，越往外越小。σ 越大，越模糊，也越能盖住噪点。',
        'The window is ' + gk.length + ' pixels wide; the centre weight is ' + gk[(gk.length - 1) / 2].toFixed(2) + ' and the weights shrink outwards. A larger σ blurs more and hides more noise.')
      : T('σ ＝ 0：不模糊。', 'σ = 0: no blur.');
    var b = blur(g, gk); put('c2', b, W, H);
    var k = KERNELS[+$('kern').value][2], sum = k.reduce(function (a, v) { return a + v; }, 0);
    var c = conv3(b, k);
    put('c3', c, W, H, sum === 0 ? function (v) { return 128 + v / 2; } : null);
    var r = new Float32Array(W * H); for (var i = 0; i < W * H; i++) r[i] = c[i] > 0 ? c[i] : 0;
    put('c4', r, W, H, sum === 0 ? function (v) { return v * 1.5; } : null);
    var n = +$('pool').value, p = { d: r, w: W, h: H };
    for (var t = 0; t < n; t++) p = pool(p.d, p.w, p.h);
    put('c5', p.d, p.w, p.h, sum === 0 ? function (v) { return v * 1.5; } : null);
    $('pv').textContent = n;
    $('pnote').textContent = T('160 × 120 缩到 ' + p.w + ' × ' + p.h + '，数少了 ' + Math.pow(4, n) + ' 倍，边缘的大致位置还在。',
      '160 × 120 becomes ' + p.w + ' × ' + p.h + ', ' + Math.pow(4, n) + ' times fewer numbers, and the rough position of the edges remains.');
  }

  var big = document.createElement('canvas'); big.width = 224; big.height = 224;
  var bctx = big.getContext('2d', { willReadFrequently: true });
  function cover(ctx, im, iw, ih, w, h) { var s = Math.max(w / iw, h / ih); ctx.drawImage(im, (w - iw * s) / 2, (h - ih * s) / 2, iw * s, ih * s); }
  function grab() {  // 定格时两张画布都不再更新
    if (frozen) return;
    if (live && video.readyState >= 2) {
      cover(sctx, video, video.videoWidth, video.videoHeight, W, H);
      cover(bctx, video, video.videoWidth, video.videoHeight, 224, 224);
    } else if (still) {
      cover(sctx, still, still.width, still.height, W, H);
      cover(bctx, still, still.width, still.height, 224, 224);
    }
  }

  function loop(ts) {
    grab();
    if (live || still) process();
    if (model && !busy && ts - lastPred > 400) { lastPred = ts; predict(); }
    requestAnimationFrame(loop);
  }

  // ---------- 小网络 ----------
  function predict() {
    if (!live && !still) return;
    busy = true;
    var probs = tf.tidy(function () {
      var x = tf.browser.fromPixels(big).toFloat().div(255).expandDims(0);
      return tf.softmax(model.predict(x)).dataSync();
    });
    busy = false;
    var idx = []; for (var i = 1; i < probs.length; i++) idx.push(i);
    idx.sort(function (a, b) { return probs[b] - probs[a]; });
    $('top5').innerHTML = idx.slice(0, 5).map(function (i) {
      var p = probs[i];
      return '<div class="bar"><span>' + LABELS.zh[i - 1] + '<span class="en">' + LABELS.en[i - 1] + '</span></span><span class="b"><i style="width:' + (p * 100).toFixed(1) + '%"></i></span><span class="n">' + (p * 100).toFixed(1) + '%</span></div>';
    }).join('');
  }

  $('load').onclick = function () {
    if (model) return;
    $('load').disabled = true; $('mstat').textContent = T('加载中……', 'Loading…');
    tf.loadGraphModel('model/model.json').then(function (m) {
      model = m; $('mstat').textContent = T('已加载，每 0.4 秒认一次。', 'Loaded; it guesses every 0.4 s.');
      $('mnote').textContent = T('它只认识这 1000 类，没见过的东西也会硬猜一个最像的；把握不高时，别把它的话当真。中文名为机器翻译，以英文为准。',
        'It knows only these 1000 categories and will force a guess for anything else. Do not trust low-confidence guesses.');
    }).catch(function (e) { $('mstat').textContent = T('加载失败：', 'Failed: ') + e.message; $('load').disabled = false; });
  };
  $('cam').onclick = function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { $('status').textContent = T('这个浏览器不能用摄像头，请用“用一张照片”。', 'No camera in this browser; use a photo.'); return; }
    navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false }).then(function (s) {
      video.srcObject = s; video.play(); live = true; frozen = false; still = null;
      $('status').textContent = T('摄像头已打开。', 'Camera on.'); $('freeze').textContent = T('定格这一帧', 'Freeze the frame');
    }).catch(function (e) { $('status').textContent = T('打不开摄像头：', 'Camera unavailable: ') + e.message; });
  };
  $('freeze').onclick = function () {
    frozen = !frozen;
    $('freeze').textContent = frozen ? T('继续实时画面', 'Resume live view') : T('定格这一帧', 'Freeze the frame');
  };
  $('file').onchange = function () {
    var f = this.files[0]; if (!f) return;
    var im = new Image(); im.onload = function () { still = im; frozen = false; $('status').textContent = T('已载入照片。', 'Photo loaded.'); };
    im.src = URL.createObjectURL(f);
  };
  ['sigma', 'pool', 'kern'].forEach(function (id) { $(id).addEventListener('input', function () { if (id === 'kern') kernOpts(); if (frozen) process(); }); });
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { kernOpts(); });
  kernOpts();
  requestAnimationFrame(loop);
})();
