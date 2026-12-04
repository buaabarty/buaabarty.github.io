/* 摄像头变名画：任意风格迁移（Ghiasi 等 2017 的方法，Reiichiro Nakano 转成 TensorFlow.js 的蒸馏版模型，Apache-2.0，见 model/LICENSE）。
   风格网络：一幅画 → 100 个数；变换网络：内容图 + 100 个数 → 重画后的图。全部在浏览器里运行。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return TOOL.t(zh, en); };
  var STYLES = [
    { id: 'starry', zh: '梵高《星月夜》', en: 'Van Gogh, The Starry Night', file: 'VanGogh-starry_night_ballance1.jpg' },
    { id: 'wave', zh: '葛饰北斋《神奈川冲浪里》', en: 'Hokusai, The Great Wave', file: 'Tsunami_by_hokusai_19th_century.jpg' },
    { id: 'qianli', zh: '王希孟《千里江山图》', en: 'Wang Ximeng, A Thousand Li of Rivers and Mountains', file: 'A_Thousand_Li_of_Rivers_and_Mountains_part.jpg' },
    { id: 'scream', zh: '蒙克《呐喊》', en: 'Munch, The Scream', file: 'Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg' },
    { id: 'monet', zh: '莫奈《印象·日出》', en: 'Monet, Impression, Sunrise', file: 'Monet_-_Impression,_Sunrise.jpg' },
    { id: 'kandinsky', zh: '康定斯基《构成第七号》', en: 'Kandinsky, Composition VII', file: 'Vassily_Kandinsky,_1913_-_Composition_7.jpg' }
  ];
  var styleNet = null, transNet = null, imgs = {}, vecs = {}, cur = 'starry', second = '', stream = null, live = false, busy = false;

  function status(s) { $('status').textContent = s; }
  function loadImg(src) { return new Promise(function (ok, bad) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = bad; im.src = src; }); }

  async function loadModels() {
    status(T('正在加载两个网络（约 12 MB，只需一次）…', 'Loading the two networks (about 12 MB, once)…'));
    styleNet = await tf.loadGraphModel('model/style/model.json');
    transNet = await tf.loadGraphModel('model/transformer/model.json');
    status(tf.getBackend() === 'webgl' ? T('网络已就绪', 'Networks ready') :
      T('网络已就绪。这台电脑的浏览器没有用上显卡，每重画一幅要几十秒，请换用开了硬件加速的 Chrome 或 Edge。', 'Networks ready. This browser is not using the graphics card, so each painting takes tens of seconds. Use Chrome or Edge with hardware acceleration on.'));
  }
  function styleVec(el) {
    return tf.tidy(function () { return styleNet.predict(tf.browser.fromPixels(el).toFloat().div(255).expandDims()); });
  }
  async function vecOf(id) {
    if (!vecs[id]) { vecs[id] = styleVec(imgs[id]); }
    return vecs[id];
  }

  // 内容画面：摄像头或照片画到 content 画布上
  var srcEl = null;
  function fitContent(el, w, h) {
    var S = +$('size').value, k = S / Math.max(w, h), cv = $('content');
    cv.width = Math.round(w * k); cv.height = Math.round(h * k);
    var g = cv.getContext('2d');
    if (el === $('video')) { g.save(); g.translate(cv.width, 0); g.scale(-1, 1); g.drawImage(el, 0, 0, cv.width, cv.height); g.restore(); }
    else g.drawImage(el, 0, 0, cv.width, cv.height);
  }
  function grab() {
    var v = $('video'), cam = stream && v.videoWidth;
    if (cam && (live || !srcEl)) { fitContent(v, v.videoWidth, v.videoHeight); return true; }
    if (srcEl) { fitContent(srcEl, srcEl.naturalWidth || srcEl.width, srcEl.naturalHeight || srcEl.height); return true; }
    return false;
  }

  async function run() {
    if (busy || !styleNet) return;
    if (!grab()) return;
    busy = true;
    var t0 = performance.now();
    var a = await vecOf(cur), r = +$('ratio').value / 100, m = second ? +$('mix').value / 100 : 0;
    var b = second ? await vecOf(second) : null;
    var v = tf.tidy(function () {
      var s = b ? a.mul(1 - m).add(b.mul(m)) : a.clone();
      if (r < 1) { var own = styleVec($('content')); s = s.mul(r).add(own.mul(1 - r)); }
      return s;
    });
    var out = tf.tidy(function () {
      return transNet.predict([tf.browser.fromPixels($('content')).toFloat().div(255).expandDims(), v]).squeeze().clipByValue(0, 1);
    });
    $('out').width = $('content').width; $('out').height = $('content').height;
    await tf.browser.toPixels(out, $('out'));
    drawVec(v.dataSync());
    out.dispose(); v.dispose();
    $('took').textContent = T('这一幅用了 ', 'This one took ') + Math.round(performance.now() - t0) + T(' 毫秒', ' ms');
    busy = false;
    if (live && stream) requestAnimationFrame(run);
  }

  function drawVec(d) {
    var cv = $('vec'), g = cv.getContext('2d'), w = cv.width, h = cv.height, mx = 0;
    for (var i = 0; i < d.length; i++) mx = Math.max(mx, Math.abs(d[i]));
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#a1a1aa'; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    var bw = w / d.length;
    for (i = 0; i < d.length; i++) {
      var y = d[i] / (mx || 1) * (h / 2 - 2);
      g.fillStyle = d[i] >= 0 ? '#2563eb' : '#ea580c';
      g.fillRect(i * bw + 1, y >= 0 ? h / 2 - y : h / 2, bw - 2, Math.abs(y));
    }
  }

  function buildStyles() {
    var box = $('styles'); box.innerHTML = '';
    var all = STYLES.concat(imgs.mine ? [{ id: 'mine', zh: '我的图', en: 'My picture' }] : []);
    all.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.className = s.id === cur ? 'on' : '';
      b.innerHTML = '<img alt="" src="' + imgs[s.id].src + '"><span>' + T(s.zh, s.en) + '</span>';
      b.onclick = function () { cur = s.id; buildStyles(); run(); };
      box.appendChild(b);
    });
    var sel = $('second'), keep = second;
    sel.innerHTML = '<option value="">' + T('不混合', 'None') + '</option>' + all.map(function (s) { return '<option value="' + s.id + '">' + T(s.zh, s.en) + '</option>'; }).join('');
    sel.value = keep;
    $('credit').innerHTML = T('风格图片均为公有领域，取自 Wikimedia Commons：', 'Style images are in the public domain, from Wikimedia Commons: ') +
      STYLES.map(function (s) { return '<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(s.file) + '">' + T(s.zh, s.en) + '</a>'; }).join('、') +
      T('。模型：Ghiasi 等（2017）提出的任意风格迁移，Reiichiro Nakano 转换的浏览器版（Apache-2.0）。', '. Model: arbitrary style transfer by Ghiasi et al. (2017), browser version converted by Reiichiro Nakano (Apache-2.0).');
  }

  $('cam').onclick = async function () {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      $('video').srcObject = stream; await $('video').play(); srcEl = null;
      status(T('摄像头已打开。点“定格这一帧”重画，或勾选“实时”。', 'Camera on. Freeze a frame to repaint it, or tick Live.'));
      run();
    } catch (e) { status(T('打不开摄像头：', 'Cannot open the camera: ') + e.message); }
  };
  $('snap').onclick = function () { if (!stream) return; live = false; $('live').checked = false; srcEl = null; grab(); srcEl = cloneCanvas($('content')); run(); };
  function cloneCanvas(c) { var d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); return d; }
  $('live').onchange = function () { live = this.checked; if (live) { srcEl = null; run(); } };
  $('file').onchange = async function () {
    var f = this.files[0]; if (!f) return;
    live = false; $('live').checked = false; if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    srcEl = await loadImg(URL.createObjectURL(f)); run();
  };
  $('sfile').onchange = async function () {
    var f = this.files[0]; if (!f) return;
    var im = await loadImg(URL.createObjectURL(f));
    var c = document.createElement('canvas'), k = 400 / Math.max(im.naturalWidth, im.naturalHeight);
    c.width = Math.round(im.naturalWidth * Math.min(1, k)); c.height = Math.round(im.naturalHeight * Math.min(1, k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    imgs.mine = await loadImg(c.toDataURL('image/jpeg', 0.9));
    if (vecs.mine) { vecs.mine.dispose(); delete vecs.mine; }
    cur = 'mine'; buildStyles(); run();
  };
  $('ratio').oninput = function () { $('ratioV').textContent = this.value + '%'; };
  $('ratio').onchange = run;
  $('mix').oninput = function () { $('mixV').textContent = this.value + '%'; };
  $('mix').onchange = run;
  $('second').onchange = function () { second = this.value; run(); };
  $('size').onchange = run;
  $('save').onclick = function () { var a = document.createElement('a'); a.download = 'style.png'; a.href = $('out').toDataURL('image/png'); a.click(); };
  TOOL.onLang(function () { buildStyles(); });

  $('ratioV').textContent = '100%'; $('mixV').textContent = '0%';
  Promise.all(STYLES.map(function (s) { return loadImg('img/' + s.id + '.jpg').then(function (im) { imgs[s.id] = im; }); }))
    .then(function () { buildStyles(); return loadModels(); })
    .then(function () { return loadImg('../denoise/img/panda.jpg'); })
    .then(function (im) { if (!srcEl && !stream) { srcEl = im; run(); } })
    .catch(function (e) { status(T('加载失败：', 'Loading failed: ') + e.message); });
})();
