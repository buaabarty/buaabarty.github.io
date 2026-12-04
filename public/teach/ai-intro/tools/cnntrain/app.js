// 训练一个卷积网络（第4讲）：公开数据集 MNIST / Fashion-MNIST，经典结构 LeNet-5，在浏览器里用 TensorFlow.js 真实训练。
// 页面同时展示：数据样例、结构与各层参数量、各层权重离开起点的距离、训练与测试两条曲线、第一层 6 扇小窗的实时变化、
// 一张图经过每一层的特征图和最终 10 个概率、测试集预测（红框为错）、混淆矩阵、手写输入。
(function () {
  'use strict';
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var $ = function (id) { return document.getElementById(id); };
  var NTR = 12000, NTE = 2000;
  var NAMES = {
    mnist: { zh: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], en: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] },
    fashion: {
      zh: ['T恤', '裤子', '套头衫', '连衣裙', '外套', '凉鞋', '衬衫', '运动鞋', '包', '短靴'],
      en: ['T-shirt', 'Trouser', 'Pullover', 'Dress', 'Coat', 'Sandal', 'Shirt', 'Sneaker', 'Bag', 'Boot']
    }
  };
  var C_TRAIN = '#3d6fb6', C_TEST = '#A67C52';

  var dsName = 'mnist', pix = null, labels = null;          // pix: Float32Array(14000*784)，0—1
  var xTr = null, yTr = null, xTe = null, yTe = null, xTrEval = null, yTrEval = null;
  var model = null, viz = null, opt = null, w0 = null;
  var running = false, evalGap = 700, seen = 0, order = [], pos = 0, hist = [], lastEval = 0, smooth = null;
  var testPred = null, galStart = 0, galFilter = null, sel = { kind: 'test', i: 0 }, drawn = null;

  function names() { return NAMES[dsName][document.documentElement.lang === 'en' ? 'en' : 'zh']; }
  function status(zh, en) { $('status').textContent = T(zh, en); }

  // ---------------- 数据 ----------------
  var cache = {};
  function loadData(name) {
    if (cache[name]) return Promise.resolve(cache[name]);
    status('正在下载数据……', 'Downloading the data…');
    var img = new Image();
    var p1 = new Promise(function (ok, bad) { img.onload = ok; img.onerror = bad; img.src = 'data/' + name + '_images.png'; });
    var p2 = fetch('data/' + name + '_labels.bin').then(function (r) { return r.arrayBuffer(); });
    return Promise.all([p1, p2]).then(function (r) {
      var c = document.createElement('canvas'); c.width = 784; c.height = NTR + NTE;
      var ctx = c.getContext('2d', { willReadFrequently: true }); ctx.drawImage(img, 0, 0);
      var d = ctx.getImageData(0, 0, 784, NTR + NTE).data, n = 784 * (NTR + NTE), px = new Float32Array(n);
      for (var i = 0; i < n; i++) px[i] = d[4 * i] / 255;
      cache[name] = { pix: px, labels: new Uint8Array(r[1]) };
      return cache[name];
    });
  }

  function tensors() {
    [xTr, yTr, xTe, yTe, xTrEval, yTrEval].forEach(function (t) { if (t) t.dispose(); });
    var n = +$('ntrain').value;
    xTr = tf.tensor4d(pix.subarray(0, n * 784), [n, 28, 28, 1]);
    yTr = tf.oneHot(tf.tensor1d(Array.from(labels.subarray(0, n)), 'int32'), 10).toFloat();
    xTe = tf.tensor4d(pix.subarray(NTR * 784, (NTR + NTE) * 784), [NTE, 28, 28, 1]);
    yTe = tf.oneHot(tf.tensor1d(Array.from(labels.subarray(NTR, NTR + NTE)), 'int32'), 10).toFloat();
    var m = Math.min(n, 2000);   // 训练集准确率用前 2000 张（不足 2000 用全部）估计，计算量与测试集相同
    xTrEval = xTr.slice([0, 0, 0, 0], [m, 28, 28, 1]); yTrEval = yTr.slice([0, 0], [m, 10]);
    samples();
  }
  function samples() {
    var n = +$('ntrain').value;
    var cnt = new Array(10).fill(0); for (var i = 0; i < n; i++) cnt[labels[i]]++;
    $('dataNote').textContent = T('训练集 ' + n + ' 张，每类 ' + Math.min.apply(null, cnt) + ' 到 ' + Math.max.apply(null, cnt) + ' 张；另有 2000 张测试图，训练时网络从来看不到。下面是训练集的前 30 张和它们的答案。',
      n + ' training images, ' + Math.min.apply(null, cnt) + ' to ' + Math.max.apply(null, cnt) + ' per class, plus 2000 test images the network never sees while training. Below are the first 30 training images with their answers.');
    var box = $('trainSamples'); box.innerHTML = '';
    for (var j = 0; j < 30; j++) box.appendChild(thumb(j, names()[labels[j]], false, function (k) { return function () { select({ kind: 'train', i: k }); }; }(j)));
  }

  function imgOf(s) {
    if (s.kind === 'draw') return drawn;
    var o = (s.kind === 'test' ? NTR + s.i : s.i) * 784;
    return pix.subarray(o, o + 784);
  }

  // ---------------- 画图小工具 ----------------
  function gray(cv, data, w, h, norm) {
    cv.width = w; cv.height = h;
    var ctx = cv.getContext('2d'), im = ctx.createImageData(w, h), mx = 1e-6;
    if (norm) for (var i = 0; i < w * h; i++) if (data[i] > mx) mx = data[i];
    for (var j = 0; j < w * h; j++) {
      var v = Math.round(255 * Math.min(1, Math.max(0, norm ? data[j] / mx : data[j])));
      im.data[4 * j] = im.data[4 * j + 1] = im.data[4 * j + 2] = v; im.data[4 * j + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
  }
  function thumb(i, cap, test, onclick) {
    var f = document.createElement('figure'), c = document.createElement('canvas'), o = (test ? NTR + i : i) * 784;
    gray(c, pix.subarray(o, o + 784), 28, 28);
    var fc = document.createElement('figcaption'); fc.textContent = cap;
    f.appendChild(c); f.appendChild(fc); if (onclick) f.onclick = onclick;
    return f;
  }
  function mapsInto(id, arr, h, w, ch, scale) {   // arr: Float32Array 按 [h, w, ch] 排列
    var box = $(id);
    while (box.children.length < ch) { var c = document.createElement('canvas'); box.appendChild(c); }
    while (box.children.length > ch) box.removeChild(box.lastChild);
    for (var k = 0; k < ch; k++) {
      var one = new Float32Array(h * w);
      for (var p = 0; p < h * w; p++) one[p] = arr[p * ch + k];
      var cv = box.children[k]; gray(cv, one, w, h, true);
      cv.style.width = w * scale + 'px'; cv.style.height = h * scale + 'px';
    }
  }
  function strip(id, arr, cols, scale) {   // 全连接层：把神经元排成小方格
    var n = arr.length, rows = Math.ceil(n / cols), box = $(id);
    if (!box.firstChild) box.appendChild(document.createElement('canvas'));
    var data = new Float32Array(rows * cols); data.set(arr);
    var cv = box.firstChild; gray(cv, data, cols, rows, true);
    cv.style.width = cols * scale + 'px'; cv.style.height = rows * scale + 'px';
  }

  // ---------------- 网络 ----------------
  var LAYERS = [
    ['c1', '卷积 1', 'Conv 1', '6 扇 5×5 小窗', '6 windows, 5×5'],
    ['c2', '卷积 2', 'Conv 2', '16 扇 5×5 小窗', '16 windows, 5×5'],
    ['d1', '全连接 1', 'Dense 1', '120 个神经元', '120 neurons'],
    ['d2', '全连接 2', 'Dense 2', '84 个神经元', '84 neurons'],
    ['out', '输出', 'Output', '10 个类别', '10 classes']
  ];
  function build() {
    if (model) model.dispose();
    var inp = tf.input({ shape: [28, 28, 1] });
    var c1 = tf.layers.conv2d({ name: 'c1', filters: 6, kernelSize: 5, padding: 'same', activation: 'relu' }).apply(inp);
    var p1 = tf.layers.maxPooling2d({ name: 'p1', poolSize: 2 }).apply(c1);
    var c2 = tf.layers.conv2d({ name: 'c2', filters: 16, kernelSize: 5, activation: 'relu' }).apply(p1);
    var p2 = tf.layers.maxPooling2d({ name: 'p2', poolSize: 2 }).apply(c2);
    var fl = tf.layers.flatten().apply(p2);
    var d1 = tf.layers.dense({ name: 'd1', units: 120, activation: 'relu' }).apply(fl);
    var d2 = tf.layers.dense({ name: 'd2', units: 84, activation: 'relu' }).apply(d1);
    var out = tf.layers.dense({ name: 'out', units: 10, activation: 'softmax' }).apply(d2);
    model = tf.model({ inputs: inp, outputs: out });
    viz = tf.model({ inputs: inp, outputs: [c1, p1, c2, p2, d1, d2, out] });
    setOpt();
    if (w0) w0.forEach(function (t) { t.dispose(); });
    w0 = LAYERS.map(function (L) { return model.getLayer(L[0]).getWeights()[0].clone(); });
    seen = 0; pos = 0; order = []; hist = []; smooth = null; lastEval = 0;
    drawArch();
  }
  function setOpt() {
    opt = tf.train.momentum(+$('lr').value, 0.9);
    model.compile({ optimizer: opt, loss: 'categoricalCrossentropy', metrics: ['accuracy'] });
  }
  function drawArch() {
    var parts = [['输入', 'Input', '28×28 像素', '28×28 pixels', 0]];
    var total = 0, P = {};
    LAYERS.forEach(function (L) { var n = model.getLayer(L[0]).countParams(); P[L[0]] = n; total += n; });
    parts.push([LAYERS[0][1], LAYERS[0][2], LAYERS[0][3], LAYERS[0][4], P.c1]);
    parts.push(['池化', 'Pool', '28→14', '28→14', 0]);
    parts.push([LAYERS[1][1], LAYERS[1][2], LAYERS[1][3], LAYERS[1][4], P.c2]);
    parts.push(['池化', 'Pool', '10→5', '10→5', 0]);
    [2, 3, 4].forEach(function (k) { parts.push([LAYERS[k][1], LAYERS[k][2], LAYERS[k][3], LAYERS[k][4], P[LAYERS[k][0]]]); });
    $('arch').innerHTML = parts.map(function (p) {
      return '<div><b>' + T(p[0], p[1]) + '</b>' + T(p[2], p[3]) + '<i>' + (p[4] ? T(p[4] + ' 个权重', p[4] + ' weights') : T('不用权重', 'no weights')) + '</i></div>';
    }).join('');
    $('archNote').textContent = T('一共 ' + total + ' 个权重，开始时全是随机数。卷积层的权重最少，却要扫遍整张图；全连接 1 一层就占了 ' + Math.round(100 * P.d1 / total) + '%。',
      total + ' weights in all, every one random at the start. The convolution layers have the fewest weights yet scan the whole picture; Dense 1 alone holds ' + Math.round(100 * P.d1 / total) + '%.');
  }

  // ---------------- 训练 ----------------
  function nextBatch() {
    var n = xTr.shape[0], bs = Math.min(+$('bs').value, n);
    if (pos + bs > order.length) {   // 新的一轮：打乱顺序
      order = tf.util.createShuffledIndices(n); pos = 0;
    }
    var idx = Array.from(order.slice(pos, pos + bs)); pos += bs;
    return idx;
  }
  function trainBatch() {
    var idx = nextBatch();
    return tf.tidy(function () {
      var it = tf.tensor1d(idx, 'int32');
      return [tf.gather(xTr, it), tf.gather(yTr, it), idx.length];
    });
  }
  async function oneBatch() {
    var b = trainBatch();
    var r = await model.trainOnBatch(b[0], b[1]);
    b[0].dispose(); b[1].dispose();
    seen += b[2];
    var loss = Array.isArray(r) ? r[0] : r;
    smooth = smooth === null || !isFinite(smooth) ? loss : 0.9 * smooth + 0.1 * loss;
    return loss;
  }
  async function loop() {
    while (running) {
      var t0 = performance.now();
      while (running && performance.now() - t0 < 120) await oneBatch();
      if (performance.now() - lastEval > evalGap) {   // 打分本身要算 4000 张图；慢的机器上打分间隔自动拉长，训练时间不被挤掉
        var e0 = performance.now(); evaluate(); lastEval = performance.now();
        evalGap = Math.max(700, 4 * (lastEval - e0));
      }
      else updateLive();
      await new Promise(function (r) { setTimeout(r, 0); });   // 让出界面；不用 requestAnimationFrame，页面在后台时训练也不停
    }
  }

  function evaluate() {
    var res = tf.tidy(function () {
      var pTe = model.predict(xTe), pTr = model.predict(xTrEval);
      var lTe = tf.losses.softmaxCrossEntropy(yTe, tf.log(pTe.clipByValue(1e-7, 1))).dataSync()[0];
      var lTr = tf.losses.softmaxCrossEntropy(yTrEval, tf.log(pTr.clipByValue(1e-7, 1))).dataSync()[0];
      var aTe = pTe.argMax(1).equal(yTe.argMax(1)).mean().dataSync()[0];
      var aTr = pTr.argMax(1).equal(yTrEval.argMax(1)).mean().dataSync()[0];
      return { lTe: lTe, lTr: lTr, aTe: aTe, aTr: aTr, pred: pTe.argMax(1).dataSync() };
    });
    testPred = res.pred;
    hist.push({ x: seen / xTr.shape[0], lTr: res.lTr, lTe: res.lTe, aTr: res.aTr, aTe: res.aTe });
    $('sTr').textContent = (100 * res.aTr).toFixed(1) + '%';
    $('sTe').textContent = (100 * res.aTe).toFixed(1) + '%';
    charts(); gallery(); confusion(); updateLive();
    if (!isFinite(res.lTr)) { running = false; $('go').textContent = T('开始训练', 'Start training'); status('损失变成了无穷大：学习率太大，一步迈过了头，权重全乱了。换小一点的学习率，再重新随机初始化。', 'The loss blew up: the learning rate is too large and every step overshoots. Pick a smaller one and start over.'); }
  }

  function updateLive() {
    $('sSeen').textContent = seen;
    $('sEp').textContent = (seen / xTr.shape[0]).toFixed(2);
    kernels(); changes(); walk();
  }

  // ---------------- 展示 ----------------
  function kernels() {
    var w = model.getLayer('c1').getWeights()[0].dataSync();   // [5,5,1,6]
    var box = $('kernels');
    for (var k = 0; k < 6; k++) {
      var cv = box.children[k];
      if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = 5; cv.style.width = cv.style.height = '110px'; box.appendChild(cv); }
      var ctx = cv.getContext('2d'), im = ctx.createImageData(5, 5), mx = 1e-6, p;
      for (p = 0; p < 25; p++) mx = Math.max(mx, Math.abs(w[p * 6 + k]));
      for (p = 0; p < 25; p++) {
        var v = w[p * 6 + k] / mx, a = Math.abs(v);   // 蓝正橙负，白为 0
        var rgb = v >= 0 ? [61, 111, 182] : [196, 128, 56];
        im.data[4 * p] = Math.round(255 + (rgb[0] - 255) * a);
        im.data[4 * p + 1] = Math.round(255 + (rgb[1] - 255) * a);
        im.data[4 * p + 2] = Math.round(255 + (rgb[2] - 255) * a);
        im.data[4 * p + 3] = 255;
      }
      ctx.putImageData(im, 0, 0);
    }
  }
  function changes() {
    var rows = LAYERS.map(function (L, i) {
      var r = tf.tidy(function () {
        var w = model.getLayer(L[0]).getWeights()[0];
        return w.sub(w0[i]).norm().div(w0[i].norm()).dataSync()[0];
      });
      return [T(L[1], L[2]), r];
    });
    var mx = Math.max(0.05, Math.max.apply(null, rows.map(function (r) { return r[1]; })));
    $('chg').innerHTML = rows.map(function (r) {
      return '<div class="chg"><span>' + r[0] + '</span><span class="b"><i style="width:' + (100 * r[1] / mx).toFixed(1) + '%"></i></span><span class="num">' + (100 * r[1]).toFixed(0) + '%</span></div>';
    }).join('');
  }
  function walk() {
    var x = imgOf(sel); if (!x) return;
    gray($('inImg'), x, 28, 28);
    var outs = tf.tidy(function () { return viz.predict(tf.tensor4d(x, [1, 28, 28, 1])).map(function (t) { return t.dataSync(); }); });
    mapsInto('m1', outs[0], 28, 28, 6, 2);
    mapsInto('m2', outs[1], 14, 14, 6, 3);
    mapsInto('m3', outs[2], 10, 10, 16, 3);
    mapsInto('m4', outs[3], 5, 5, 16, 6);
    strip('m5', outs[4], 24, 9);
    strip('m6', outs[5], 21, 9);
    var pr = outs[6], nm = names(), best = 0;
    for (var i = 1; i < 10; i++) if (pr[i] > pr[best]) best = i;
    $('out').innerHTML = Array.from(pr).map(function (p, i) {
      return '<div class="bar' + (i === best ? ' top' : '') + '"><span>' + nm[i] + '</span><span class="b"><i style="width:' + (100 * p).toFixed(1) + '%"></i></span><span class="n">' + (100 * p).toFixed(1) + '%</span></div>';
    }).join('');
    var truth = sel.kind === 'draw' ? null : labels[sel.kind === 'test' ? NTR + sel.i : sel.i];
    var src = sel.kind === 'test' ? T('测试集第 ' + (sel.i + 1) + ' 张（训练时没见过）', 'test image ' + (sel.i + 1) + ' (never seen in training)')
      : sel.kind === 'train' ? T('训练集第 ' + (sel.i + 1) + ' 张', 'training image ' + (sel.i + 1)) : T('你写的', 'your drawing');
    $('outNote').textContent = src + T('。网络的回答：' + nm[best] + '，把握 ' + (100 * pr[best]).toFixed(1) + '%', '. Answer: ' + nm[best] + ', ' + (100 * pr[best]).toFixed(1) + '% sure') +
      (truth === null ? T('。', '.') : T('；实际是 ' + nm[truth] + (truth === best ? '，答对了。' : '，答错了。'), '; truth: ' + nm[truth] + (truth === best ? ', correct.' : ', wrong.'))) +
      (seen === 0 ? T(' 还没训练，权重是随机数，10 个概率差不多，猜对全凭运气。', ' Untrained: the weights are random, the ten probabilities are about equal, and a right answer is luck.') : '');
  }
  function select(s) {
    sel = s;
    document.querySelectorAll('.samples figure.sel').forEach(function (f) { f.classList.remove('sel'); });
    walk();
  }

  function gallery() {
    if (!testPred) { $('gallery').innerHTML = ''; $('galNote').textContent = T('先训练一会儿。', 'Train for a while first.'); return; }
    var only = $('onlyBad').checked, nm = names(), list = [];
    for (var i = 0; i < NTE; i++) {
      var t = labels[NTR + i], p = testPred[i];
      if (galFilter && (t !== galFilter[0] || p !== galFilter[1])) continue;
      if (only && t === p) continue;
      list.push(i);
    }
    if (galStart >= list.length) galStart = 0;
    var show = list.slice(galStart, galStart + 40), box = $('gallery'); box.innerHTML = '';
    show.forEach(function (i) {
      var t = labels[NTR + i], p = testPred[i];
      var f = thumb(i, t === p ? nm[p] : nm[p] + ' / ' + nm[t], true, function () { select({ kind: 'test', i: i }); f.classList.add('sel'); });
      if (t !== p) f.classList.add('bad');
      if (sel.kind === 'test' && sel.i === i) f.classList.add('sel');
      box.appendChild(f);
    });
    var wrong = 0; for (var j = 0; j < NTE; j++) if (testPred[j] !== labels[NTR + j]) wrong++;
    $('galNote').textContent = (galFilter ? T('实际 ' + nm[galFilter[0]] + '、回答 ' + nm[galFilter[1]] + '：共 ' + list.length + ' 张。', 'True ' + nm[galFilter[0]] + ', answered ' + nm[galFilter[1]] + ': ' + list.length + '. ') : '') +
      T('2000 张里答错 ' + wrong + ' 张。', wrong + ' of 2000 wrong.');
  }
  function confusion() {
    if (!testPred) { $('cm').innerHTML = ''; return; }
    var M = []; for (var i = 0; i < 10; i++) M.push(new Array(10).fill(0));
    for (var j = 0; j < NTE; j++) M[labels[NTR + j]][testPred[j]]++;
    var nm = names(), mx = 1;
    for (i = 0; i < 10; i++) for (var k = 0; k < 10; k++) if (i !== k) mx = Math.max(mx, M[i][k]);
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var h = '<tr><th></th>' + nm.map(function (n) { return '<th title="' + n + '">' + n.slice(0, 2) + '</th>'; }).join('') + '</tr>';
    for (i = 0; i < 10; i++) {
      h += '<tr><th>' + nm[i].slice(0, 2) + '</th>';
      for (k = 0; k < 10; k++) {
        var v = M[i][k], bg;
        if (i === k) bg = 'rgba(61,111,182,' + (0.15 + 0.6 * v / 200).toFixed(2) + ')';
        else bg = v ? 'rgba(179,38,30,' + (0.12 + 0.7 * v / mx).toFixed(2) + ')' : 'transparent';
        var on = galFilter && galFilter[0] === i && galFilter[1] === k;
        h += '<td data-t="' + i + '" data-p="' + k + '" style="background:' + bg + (on ? ';outline:2px solid ' + (dark ? '#fff' : '#000') : '') + '">' + (v || '') + '</td>';
      }
      h += '</tr>';
    }
    $('cm').innerHTML = h;
  }
  $('cm').onclick = function (e) {
    var td = e.target.closest('td'); if (!td) return;
    var t = +td.dataset.t, p = +td.dataset.p;
    galFilter = galFilter && galFilter[0] === t && galFilter[1] === p ? null : [t, p];
    galStart = 0; $('onlyBad').checked = false; gallery(); confusion();
  };

  function chart(cv, key1, key2, ymax, title, pct) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var ctx = cv.getContext('2d'), W = cv.width, H = cv.height, L = 46, R = 10, Tp = 22, B = 26;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px system-ui, sans-serif'; ctx.fillStyle = dark ? '#ccc' : '#333'; ctx.strokeStyle = dark ? '#555' : '#ccc';
    ctx.fillText(title, L, 14);
    var xmax = Math.max(0.02, hist.length ? hist[hist.length - 1].x : 1);
    ctx.beginPath(); ctx.moveTo(L, Tp); ctx.lineTo(L, H - B); ctx.lineTo(W - R, H - B); ctx.stroke();
    for (var g = 0; g <= 4; g++) {
      var yv = ymax * g / 4, yy = H - B - (H - B - Tp) * g / 4;
      ctx.fillText(pct ? Math.round(100 * yv) + '%' : yv.toFixed(1), 4, yy + 4);
    }
    ctx.fillText(T('轮数 ', 'epochs ') + xmax.toFixed(xmax < 1 ? 2 : xmax < 10 ? 1 : 0), W - R - 80, H - 6);
    [[key1, C_TRAIN], [key2, C_TEST]].forEach(function (s) {
      ctx.beginPath(); ctx.strokeStyle = s[1]; ctx.lineWidth = 2;
      hist.forEach(function (h, i) {
        var v = h[s[0]]; if (!isFinite(v)) v = ymax;
        var x = L + (W - L - R) * h.x / xmax, y = H - B - (H - B - Tp) * Math.min(v, ymax) / ymax;
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      });
      ctx.stroke(); ctx.lineWidth = 1;
    });
  }
  function charts() {
    var lmax = 0.5; hist.forEach(function (h) { [h.lTr, h.lTe].forEach(function (v) { if (isFinite(v)) lmax = Math.max(lmax, Math.min(v, 3)); }); });
    chart($('lossChart'), 'lTr', 'lTe', Math.ceil(lmax * 2) / 2, T('损失（越低越好）', 'Loss (lower is better)'), false);
    chart($('accChart'), 'aTr', 'aTe', 1, T('准确率', 'Accuracy'), true);
  }

  // ---------------- 手写板 ----------------
  var pad = $('pad'), pctx = pad.getContext('2d'), drawing = false;
  function clearPad() { pctx.fillStyle = '#000'; pctx.fillRect(0, 0, 196, 196); }
  clearPad();
  function ptr(e) { var r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * 196 / r.width, (e.clientY - r.top) * 196 / r.height]; }
  pad.addEventListener('pointerdown', function (e) { drawing = true; pad.setPointerCapture(e.pointerId); var p = ptr(e); pctx.beginPath(); pctx.moveTo(p[0], p[1]); });
  pad.addEventListener('pointermove', function (e) {
    if (!drawing) return; var p = ptr(e);
    pctx.strokeStyle = '#fff'; pctx.lineWidth = 15; pctx.lineCap = pctx.lineJoin = 'round'; pctx.lineTo(p[0], p[1]); pctx.stroke();
  });
  pad.addEventListener('pointerup', function () { drawing = false; drawn = padToMnist(); if (drawn) select({ kind: 'draw' }); });
  $('clear').onclick = function () { clearPad(); drawn = null; };
  function padToMnist() {   // 仿 MNIST 的做法：笔迹缩进 20×20 的框，按重心放到 28×28 的中间
    var d = pctx.getImageData(0, 0, 196, 196).data, x0 = 196, y0 = 196, x1 = -1, y1 = -1;
    for (var y = 0; y < 196; y++) for (var x = 0; x < 196; x++) if (d[4 * (y * 196 + x)] > 40) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    if (x1 < 0) return null;
    var w = x1 - x0 + 1, h = y1 - y0 + 1, s = 20 / Math.max(w, h);
    var t = document.createElement('canvas'); t.width = t.height = 28;
    var tc = t.getContext('2d', { willReadFrequently: true }); tc.fillStyle = '#000'; tc.fillRect(0, 0, 28, 28); tc.imageSmoothingQuality = 'high';
    tc.drawImage(pad, x0, y0, w, h, (28 - w * s) / 2, (28 - h * s) / 2, w * s, h * s);
    var im = tc.getImageData(0, 0, 28, 28).data, g = new Float32Array(784), sx = 0, sy = 0, sm = 0;
    for (var i = 0; i < 784; i++) { g[i] = im[4 * i] / 255; sm += g[i]; sx += g[i] * (i % 28); sy += g[i] * Math.floor(i / 28); }
    var dx = Math.round(14 - sx / sm), dy = Math.round(14 - sy / sm), o = new Float32Array(784);
    for (var yy = 0; yy < 28; yy++) for (var xx = 0; xx < 28; xx++) {
      var X = xx - dx, Y = yy - dy;
      if (X >= 0 && X < 28 && Y >= 0 && Y < 28) o[yy * 28 + xx] = g[Y * 28 + X];
    }
    return o;
  }

  // ---------------- 控件 ----------------
  function start() {
    running = true; $('go').textContent = T('暂停', 'Pause');
    status('训练中：每一批先猜、再按错误往回调权重。', 'Training: each batch is guessed, then the weights are nudged against the error.');
    loop();
  }
  function stop() { running = false; evaluate(); $('go').textContent = T('继续训练', 'Resume training'); status('已暂停。', 'Paused.'); }
  $('go').onclick = function () { if (!model) return; if (running) stop(); else start(); };
  $('step').onclick = async function () {
    if (!model || running) return;
    var bs = Math.min(+$('bs').value, xTr.shape[0]);
    var l = await oneBatch(); evaluate();
    status('练了一批（' + bs + ' 张），这一批的损失 ' + l.toFixed(3) + '。', 'Trained one batch of ' + bs + '; its loss was ' + l.toFixed(3) + '.');
  };
  function restart(msg) {
    running = false; $('go').textContent = T('开始训练', 'Start training');
    build(); testPred = null; galFilter = null; galStart = 0;
    $('sTr').textContent = $('sTe').textContent = '–';
    evaluate();
    if (msg) status(msg[0], msg[1]);
  }
  $('reset').onclick = function () { restart(['权重重新换成了随机数。', 'All weights are random again.']); };
  $('lr').onchange = function () { if (model) { setOpt(); status('学习率改成 ' + $('lr').value + '，接着当前的权重训练。', 'Learning rate set to ' + $('lr').value + '; training continues from the current weights.'); } };
  $('ntrain').onchange = function () { tensors(); restart(['训练图片换成 ' + $('ntrain').value + ' 张，网络从头开始。', 'Now ' + $('ntrain').value + ' training images; the network starts over.']); };
  var dataReq = 0;   // 初始化和每次切换共用一个请求序号，只接收最后一次选择的结果，晚到的旧数据丢掉
  $('ds').onchange = function () {
    running = false;
    var my = ++dataReq, name = $('ds').value;
    loadData(name).then(function (d) {
      if (my !== dataReq) return;
      dsName = name; pix = d.pix; labels = d.labels; sel = { kind: 'test', i: 0 };
      $('pad').parentNode.style.display = dsName === 'mnist' ? '' : 'none';
      tensors(); restart(['数据换好了，网络从头开始。', 'Data switched; the network starts over.']);
    }).catch(function (e) { if (my === dataReq) status('数据下载失败：' + e.message, 'Download failed: ' + e.message); });
  };
  $('more').onclick = function () { galStart += 40; gallery(); };
  $('onlyBad').onchange = function () { galStart = 0; galFilter = null; gallery(); confusion(); };
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { if (!model) return; drawArch(); samples(); charts(); gallery(); confusion(); walk(); });

  var BK = { webgl: '显卡 WebGL', webgpu: '显卡 WebGPU', cpu: 'CPU。这台电脑的浏览器没打开显卡加速，训练会很慢，可以把训练图片改成 1200 张' };
  var initReq = ++dataReq;
  Promise.all([tf.ready(), loadData('mnist')]).then(function (r) { var d = r[1];
    if (initReq !== dataReq) return;   // 加载完之前已经切换过数据集，交给切换那次处理
    pix = d.pix; labels = d.labels;
    tensors(); build(); evaluate();
    status('准备好了（运行在' + (BK[tf.getBackend()] || tf.getBackend()) + '）。先看看没训练的网络怎么回答，再点“开始训练”。', 'Ready (running on ' + tf.getBackend() + '). See how the untrained network answers, then press Start training.');
  }).catch(function (e) { if (initReq === dataReq) status('数据下载失败：' + e.message, 'Download failed: ' + e.message); });
})();
