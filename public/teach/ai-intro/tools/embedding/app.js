/* 词嵌入练习页：数据在 data.js（window.EMB），由课程仓库 工具脚本/gen_embedding_data.py 生成。
   向量是 int8 量化的 1024 维，载入后还原并单位化；近邻和类比都用余弦相似度。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var E = window.EMB, N = E.words.length, D = E.dim;
  var COL = ['#1f5fa8', '#b5651d', '#a83279', '#2e7d32', '#c62828', '#6a1b9a', '#00838f', '#5d4037', '#455a64', '#ad8b00', '#283593'];
  var PRESETS = [['国王', '男', '女'], ['巴黎', '法国', '日本'], ['北京', '中国', '法国'], ['哥哥', '男', '女'], ['父亲', '男人', '女人'], ['皇帝', '男人', '女人'], ['伦敦', '英国', '德国'], ['医生', '男', '女']];

  // 还原向量
  var raw = atob(E.vec), V = new Float32Array(N * D);
  for (var i = 0; i < N; i++) {
    var s = 0;
    for (var j = 0; j < D; j++) { var b = raw.charCodeAt(i * D + j); if (b > 127) b -= 256; var x = b * E.scale[i]; V[i * D + j] = x; s += x * x; }
    s = Math.sqrt(s); for (j = 0; j < D; j++) V[i * D + j] /= s;
  }
  var ix = {}; E.words.forEach(function (w, i) { ix[w] = i; });
  function vec(i) { return V.subarray(i * D, i * D + D); }
  function dot(a, b) { var s = 0; for (var k = 0; k < D; k++) s += a[k] * b[k]; return s; }
  function nearest(q, skip, n) {
    var qn = Math.sqrt(dot(q, q)), out = [];
    for (var i = 0; i < N; i++) if (!skip || skip.indexOf(i) < 0) out.push([i, dot(vec(i), q) / qn]);
    out.sort(function (a, b) { return b[1] - a[1]; });
    return out.slice(0, n);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function bars(el, list) {
    el.innerHTML = list.map(function (p) {
      return '<div><span style="color:' + COL[E.cat[p[0]]] + '">' + esc(E.words[p[0]]) + '</span><span><span class="bar" style="display:block;width:' + Math.max(2, p[1] * 100).toFixed(1) + '%"></span></span><span class="v">' + p[1].toFixed(3) + '</span></div>';
    }).join('');
  }

  // ---------- 地图 ----------
  var on = E.cats.map(function () { return true; }), selected = ix['猫'];
  function drawMap() {
    var svg = $('map'), W = 760, H = 560, pad = 28, html = '';
    E.words.forEach(function (w, i) {
      var x = pad + E.xy[i][0] * (W - 2 * pad), y = pad + (1 - E.xy[i][1]) * (H - 2 * pad);
      var cls = (on[E.cat[i]] ? '' : 'dim') + (i === selected ? ' sel' : '');
      html += '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" fill="' + COL[E.cat[i]] + '" class="' + cls + '" data-i="' + i + '">' + esc(w) + '</text>';
    });
    svg.innerHTML = html;
  }
  $('map').addEventListener('click', function (e) { var i = e.target.getAttribute && e.target.getAttribute('data-i'); if (i !== null && i !== undefined) { selected = +i; drawMap(); showNb(); } });
  function showNb() {
    $('nbHead').textContent = T('离“' + E.words[selected] + '”最近的 10 个词：', 'The 10 words closest to “' + E.words[selected] + '”:');
    bars($('nb'), nearest(vec(selected), [selected], 10));
  }
  function drawLegend() {
    $('legend').innerHTML = '';
    E.cats.forEach(function (c, k) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', on[k]);
      b.innerHTML = '<i style="background:' + COL[k] + '"></i>' + esc(T(c[0], c[1]));
      b.onclick = function () { on[k] = !on[k]; b.setAttribute('aria-pressed', on[k]); drawMap(); };
      $('legend').appendChild(b);
    });
  }

  // ---------- 算术 ----------
  $('wl').innerHTML = E.words.map(function (w) { return '<option value="' + esc(w) + '">'; }).join('');
  function calc() {
    var a = ix[$('a').value.trim()], b = ix[$('b').value.trim()], c = ix[$('c').value.trim()];
    if (a === undefined || b === undefined || c === undefined) { $('anote').textContent = T('三个词都要从本页的词里选。', 'Pick all three words from the list.'); return; }
    var q = new Float32Array(D), va = vec(a), vb = vec(b), vc = vec(c);
    for (var k = 0; k < D; k++) q[k] = va[k] - vb[k] + vc[k];
    var res = nearest(q, [a, b, c], 6);
    $('ans').textContent = E.words[res[0][0]];
    bars($('anb'), res);
    $('anote').textContent = T('“' + E.words[a] + '”－“' + E.words[b] + '”＋“' + E.words[c] + '”算出的点，离这些词最近。', 'The point ' + E.words[a] + ' − ' + E.words[b] + ' + ' + E.words[c] + ' is closest to these words.');
    drawPara([b, a, c, res[0][0]]);
  }
  // 只取 4 个词做主成分分析，画 B→A 和 C→D 两支箭头（A－B＋C≈D，即 B→C 与 A→D 同向）
  function drawPara(ids) {
    var m = new Float32Array(D), P = ids.map(vec), n = ids.length;
    P.forEach(function (p) { for (var k = 0; k < D; k++) m[k] += p[k] / n; });
    var X = P.map(function (p) { var r = new Float32Array(D); for (var k = 0; k < D; k++) r[k] = p[k] - m[k]; return r; });
    var G = X.map(function (a) { return X.map(function (b) { return dot(a, b); }); });
    function power(G, deflate) {
      var v = [1, 0.5, -0.3, 0.2];
      for (var it = 0; it < 200; it++) {
        var w = G.map(function (row) { return row.reduce(function (s, g, j) { return s + g * v[j]; }, 0); });
        if (deflate) { var d = w.reduce(function (s, x, j) { return s + x * deflate[j]; }, 0); w = w.map(function (x, j) { return x - d * deflate[j]; }); }
        var nn = Math.sqrt(w.reduce(function (s, x) { return s + x * x; }, 0)) || 1; v = w.map(function (x) { return x / nn; });
      }
      return v;
    }
    var u1 = power(G), u2 = power(G, u1);
    var pts = ids.map(function (_, i) { return [u1[i], u2[i]]; });
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var sx = function (x) { return 50 + (x - x0) / ((x1 - x0) || 1) * 320; }, sy = function (y) { return 40 + (y - y0) / ((y1 - y0) || 1) * 220; };
    var P2 = pts.map(function (p) { return [sx(p[0]), sy(p[1])]; });
    function arrow(p, q, col) { return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + col + '" stroke-width="2.5" marker-end="url(#ah' + col.slice(1) + ')"/>'; }
    var col = '#A67C52', html = '<defs><marker id="ah' + col.slice(1) + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="' + col + '"/></marker></defs>';
    html += arrow(P2[0], P2[2], col) + arrow(P2[1], P2[3], col);
    ids.forEach(function (id, i) { html += '<circle cx="' + P2[i][0] + '" cy="' + P2[i][1] + '" r="4" fill="' + COL[E.cat[id]] + '"/><text x="' + P2[i][0] + '" y="' + (P2[i][1] - 10) + '" text-anchor="middle" fill="' + COL[E.cat[id]] + '">' + esc(E.words[id]) + '</text>'; });
    $('para').innerHTML = html;
  }
  PRESETS.forEach(function (p) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = p[0] + ' － ' + p[1] + ' ＋ ' + p[2];
    b.onclick = function () { $('a').value = p[0]; $('b').value = p[1]; $('c').value = p[2]; calc(); };
    $('presets').appendChild(b);
  });
  $('calc').onclick = calc;
  ['a', 'b', 'c'].forEach(function (k) { $(k).addEventListener('keydown', function (e) { if (e.key === 'Enter') calc(); }); });

  drawLegend(); drawMap(); showNb();
  $('a').value = '国王'; $('b').value = '男'; $('c').value = '女'; calc();
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { drawLegend(); showNb(); calc(); });
  window.EMB_ANALOGY = function (a, b, c) {
    var q = new Float32Array(D); for (var k = 0; k < D; k++) q[k] = vec(ix[a])[k] - vec(ix[b])[k] + vec(ix[c])[k];
    return nearest(q, [ix[a], ix[b], ix[c]], 3).map(function (p) { return E.words[p[0]] + ' ' + p[1].toFixed(3); });
  };
})();
