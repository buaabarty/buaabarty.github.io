/* 词向量星空：词向量在 ../embedding/data.js（window.EMB，1024 维 int8），三维坐标在 data3d.js（window.EMB3，t-SNE），
   由课程仓库 工具脚本/gen_embedding_data.py 和 gen_embedding_3d.py 生成。用 canvas 自绘透视投影，不依赖外部库。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var E = window.EMB, P = window.EMB3, N = E.words.length, D = E.dim;
  var COL = ['#5b9bff', '#f0a050', '#ff6fb5', '#5fd16a', '#ff6b6b', '#c08cff', '#3fd0d8', '#d9a77a', '#a8b8c8', '#f2d24b', '#8c9eff'];

  // 还原 1024 维向量并单位化
  var raw = atob(E.vec), V = new Float32Array(N * D);
  for (var i = 0; i < N; i++) {
    var s = 0;
    for (var j = 0; j < D; j++) { var b = raw.charCodeAt(i * D + j); if (b > 127) b -= 256; var x = b * E.scale[i]; V[i * D + j] = x; s += x * x; }
    s = Math.sqrt(s); for (j = 0; j < D; j++) V[i * D + j] /= s;
  }
  var ix = {}; E.words.forEach(function (w, i) { ix[w] = i; });
  function cos(a, b) { var s = 0, o1 = a * D, o2 = b * D; for (var k = 0; k < D; k++) s += V[o1 + k] * V[o2 + k]; return s; }
  function nearest(a, n) {
    var out = [];
    for (var i = 0; i < N; i++) if (i !== a) out.push([i, cos(a, i)]);
    out.sort(function (x, y) { return y[1] - x[1]; });
    return out.slice(0, n);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- 视角 ----------
  var cv = $('sky'), g = cv.getContext('2d');
  var yaw = 0.6, pitch = -0.25, zoom = 1, spin = true, on = E.cats.map(function () { return true; });
  var sel = ix['猫'], nbs = [], pair = null, hover = -1, proj = [];
  function resize() {
    var r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function project() {
    var r = cv.getBoundingClientRect(), W = r.width, H = r.height, f = Math.min(W, H) * 0.36 * zoom;
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    proj = P.map(function (p, i) {
      var x = p[0] * cy - p[2] * sy, z = p[0] * sy + p[2] * cy;
      var y = p[1] * cp - z * sp; z = p[1] * sp + z * cp;
      var k = 3 / (3 + z);   // 透视：越远越小
      return { i: i, x: W / 2 + x * f * k, y: H / 2 - y * f * k, z: z, k: k };
    });
    return { W: W, H: H };
  }
  function draw() {
    var s = project(), W = s.W, H = s.H;
    g.clearRect(0, 0, W, H);
    // 连线：选中词与近邻、比较的两个词
    function link(a, b, color, w) {
      g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(proj[a].x, proj[a].y); g.lineTo(proj[b].x, proj[b].y); g.stroke();
    }
    nbs.forEach(function (p) { link(sel, p[0], 'rgba(255,255,255,.45)', 1.2); });
    if (pair) link(pair[0], pair[1], '#f2d24b', 2.5);
    var order = proj.slice().sort(function (a, b) { return b.z - a.z; });   // 远的先画
    var hot = {}; hot[sel] = 1; nbs.forEach(function (p) { hot[p[0]] = 1; }); if (pair) { hot[pair[0]] = 1; hot[pair[1]] = 1; }
    order.forEach(function (q) {
      var i = q.i, c = E.cat[i], vis = on[c], depth = Math.max(0.25, Math.min(1, 1.15 - q.z * 0.55));
      var a = vis ? depth : 0.08;
      if (hot[i]) a = 1;
      g.globalAlpha = a;
      g.fillStyle = COL[c];
      g.beginPath(); g.arc(q.x, q.y, (i === sel ? 5 : 3) * q.k, 0, 6.283); g.fill();
      var fs = (i === sel ? 20 : hot[i] ? 16 : 13) * Math.min(1.25, q.k * (0.8 + zoom * 0.2));
      g.font = (hot[i] ? '700 ' : '') + fs.toFixed(1) + 'px "Microsoft YaHei","PingFang SC",sans-serif';
      if (!hot[i] && i !== hover && q.z > 0.45) return;   // 后面的词只画点，转到前面再显示名字，减少重叠
      g.fillStyle = i === hover ? '#ffffff' : COL[c];
      g.fillText(E.words[i], q.x + 6, q.y + 4);
    });
    g.globalAlpha = 1;
  }
  function loop() { if (spin && !dragging) yaw += 0.0025; draw(); requestAnimationFrame(loop); }

  // ---------- 拖动、缩放、点选 ----------
  var dragging = false, moved = 0, last = null;
  cv.addEventListener('pointerdown', function (e) { dragging = true; moved = 0; last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); cv.classList.add('drag'); });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    if (dragging) {
      var dx = e.clientX - last[0], dy = e.clientY - last[1]; moved += Math.abs(dx) + Math.abs(dy);
      yaw += dx * 0.008; pitch = Math.max(-1.5, Math.min(1.5, pitch + dy * 0.008)); last = [e.clientX, e.clientY];
    } else hover = pick(mx, my);
  });
  cv.addEventListener('pointerup', function (e) {
    dragging = false; cv.classList.remove('drag');
    if (moved < 6) { var r = cv.getBoundingClientRect(), i = pick(e.clientX - r.left, e.clientY - r.top); if (i >= 0) select(i); }
  });
  cv.addEventListener('wheel', function (e) { e.preventDefault(); zoom = Math.max(0.5, Math.min(4, zoom * Math.exp(-e.deltaY * 0.0015))); }, { passive: false });
  function pick(mx, my) {
    var best = -1, bd = 400;
    proj.forEach(function (q) {
      if (!on[E.cat[q.i]]) return;
      var d = (q.x + 14 - mx) * (q.x + 14 - mx) + (q.y - my) * (q.y - my);
      if (d < bd) { bd = d; best = q.i; }
    });
    return best;
  }

  // ---------- 面板 ----------
  function select(i) {
    sel = i; nbs = nearest(i, 6);
    $('nbHead').textContent = T('离“' + E.words[i] + '”最近的 6 个词：', 'The 6 words closest to “' + E.words[i] + '”:');
    $('nb').innerHTML = nbs.map(function (p) {
      return '<div><span style="color:' + COL[E.cat[p[0]]] + ';filter:brightness(.75)">' + esc(E.words[p[0]]) + '</span><span><span class="bar" style="display:block;width:' + Math.max(2, p[1] * 100).toFixed(1) + '%"></span></span><span class="v">' + p[1].toFixed(3) + '</span></div>';
    }).join('');
  }
  function compare() {
    var a = ix[$('wa').value.trim()], b = ix[$('wb').value.trim()];
    if (a === undefined || b === undefined) { $('simNote').textContent = T('只能选这 180 个词里的词。', 'Pick words from the 180 on this page.'); return; }
    pair = [a, b];
    var s = cos(a, b), rank = nearest(a, N - 1).findIndex(function (p) { return p[0] === b; }) + 1;
    $('sim').textContent = s.toFixed(3);
    $('simNote').textContent = T('在 179 个词里，“' + E.words[b] + '”是离“' + E.words[a] + '”第 ' + rank + ' 近的词。星空里用黄线连起来了。',
      '“' + E.words[b] + '” is number ' + rank + ' of 179 words closest to “' + E.words[a] + '”. The yellow line joins them in the sky.');
  }
  function legend() {
    $('legend').innerHTML = '';
    E.cats.forEach(function (c, k) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', on[k]);
      b.innerHTML = '<i style="background:' + COL[k] + '"></i>' + esc(T(c[0], c[1]));
      b.onclick = function () { on[k] = !on[k]; b.setAttribute('aria-pressed', on[k]); };
      $('legend').appendChild(b);
    });
  }
  $('wl').innerHTML = E.words.map(function (w) { return '<option value="' + esc(w) + '">'; }).join('');
  $('find').addEventListener('change', function () { var i = ix[this.value.trim()]; if (i !== undefined) { select(i); on[E.cat[i]] = true; legend(); } });
  $('spin').onclick = function () { spin = !spin; this.textContent = spin ? T('暂停旋转', 'Pause rotation') : T('继续旋转', 'Resume rotation'); };
  $('reset').onclick = function () { yaw = 0.6; pitch = -0.25; zoom = 1; };
  $('cmp').onclick = compare;
  addEventListener('resize', resize);
  if (window.TOOL) TOOL.onLang(function () { legend(); select(sel); if (pair) compare(); });
  resize(); legend(); select(sel); compare(); loop();
})();
