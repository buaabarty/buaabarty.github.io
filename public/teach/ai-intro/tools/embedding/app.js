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
  function mapXY(i) { var W = 760, H = 560, pad = 28; return [pad + E.xy[i][0] * (W - 2 * pad), pad + (1 - E.xy[i][1]) * (H - 2 * pad)]; }
  function drawMap() {
    var svg = $('map'), html = '';
    // 选中词到它真正的 5 个最近邻画细线：地图上隔得远的近邻（如 中国—北京）也能看出来
    var s0 = mapXY(selected);
    nearest(vec(selected), [selected], 5).forEach(function (p) {
      var q = mapXY(p[0]);
      html += '<line x1="' + s0[0].toFixed(1) + '" y1="' + s0[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="#A67C52" stroke-width="1.5" stroke-dasharray="4 3" opacity=".8"/>';
    });
    E.words.forEach(function (w, i) {
      var xy = mapXY(i), x = xy[0], y = xy[1];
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

  // ---------- 同一种关系，同一个方向 ----------
  // 横轴＝各对“前→后”差向量的平均方向，纵轴＝去掉横轴后差别最大的方向（主成分），都用完整的 1024 维计算
  var RELS = {
    capital: [['中国', '北京'], ['日本', '东京'], ['韩国', '首尔'], ['法国', '巴黎'], ['英国', '伦敦'], ['德国', '柏林'], ['意大利', '罗马'], ['俄罗斯', '莫斯科'], ['美国', '华盛顿'], ['加拿大', '渥太华'], ['澳大利亚', '堪培拉'], ['印度', '新德里'], ['巴西', '巴西利亚'], ['西班牙', '马德里']],
    gender: [['国王', '女王'], ['王子', '公主'], ['皇帝', '皇后'], ['男人', '女人'], ['男孩', '女孩'], ['父亲', '母亲'], ['儿子', '女儿'], ['哥哥', '姐姐'], ['弟弟', '妹妹'], ['丈夫', '妻子'], ['爷爷', '奶奶'], ['叔叔', '阿姨'], ['先生', '女士']]
  };
  var relKind = 'capital';
  function drawRel() {
    var pairs = RELS[relKind].filter(function (p) { return ix[p[0]] !== undefined && ix[p[1]] !== undefined; });
    var k, i;
    // 每对词的差向量（后一个词－前一个词），把所有箭头的起点挪到同一点
    var dif = pairs.map(function (p) { var a = vec(ix[p[0]]), b = vec(ix[p[1]]), r = new Float32Array(D); for (k = 0; k < D; k++) r[k] = b[k] - a[k]; return r; });
    var ax = new Float32Array(D);
    dif.forEach(function (d) { for (k = 0; k < D; k++) ax[k] += d[k]; });
    var nx = Math.sqrt(dot(ax, ax)); for (k = 0; k < D; k++) ax[k] /= nx;
    // 纵轴：这些词（去掉均值后）在与横轴正交的方向上差别最大的方向，即主成分（幂迭代）
    var ids = []; pairs.forEach(function (p) { ids.push(ix[p[0]], ix[p[1]]); });
    var m = new Float32Array(D);
    ids.forEach(function (id) { var v = vec(id); for (k = 0; k < D; k++) m[k] += v[k] / ids.length; });
    var X = ids.map(function (id) { var v = vec(id), r = new Float32Array(D); for (k = 0; k < D; k++) r[k] = v[k] - m[k]; return r; });
    var ay = new Float32Array(D); for (k = 0; k < D; k++) ay[k] = Math.sin(k + 1);
    for (var it = 0; it < 120; it++) {
      var w = new Float32Array(D);
      X.forEach(function (x) { var s = dot(x, ay); for (k = 0; k < D; k++) w[k] += x[k] * s; });
      var dd = dot(w, ax); for (k = 0; k < D; k++) w[k] -= dd * ax[k];
      var nw = Math.sqrt(dot(w, w)) || 1; for (k = 0; k < D; k++) ay[k] = w[k] / nw;
    }
    var pts = dif.map(function (d) { return [dot(d, ax), dot(d, ay)]; });
    // 横纵同一比例尺，箭头的长短和角度都按真实比例画
    var W = 760, H = 400, ox = 40, oy = H / 2, labW = 190;
    var mx = Math.max.apply(null, pts.map(function (p) { return p[0]; }));
    var my = Math.max.apply(null, pts.map(function (p) { return Math.abs(p[1]); })) || 1;
    var s = Math.min((W - ox - labW - 30) / mx, (H / 2 - 16) / my);
    var tips = pts.map(function (p) { return [ox + p[0] * s, oy - p[1] * s]; });
    var col = '#A67C52';
    var html = '<defs><marker id="ahrel" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="' + col + '"/></marker></defs>';
    html += '<line x1="' + ox + '" y1="' + oy + '" x2="' + (W - labW) + '" y2="' + oy + '" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 4"/>';
    tips.forEach(function (t) { html += '<line x1="' + ox + '" y1="' + oy + '" x2="' + t[0].toFixed(1) + '" y2="' + t[1].toFixed(1) + '" stroke="' + col + '" stroke-width="1.8" opacity=".8" marker-end="url(#ahrel)"/>'; });
    // 标签排成一列放在箭头右侧，用细线连到箭头尖
    var tx = Math.max.apply(null, tips.map(function (t) { return t[0]; })) + 36;
    var labs = tips.map(function (t, j) { return { j: j, y: t[1] }; }).sort(function (a, b) { return a.y - b.y; });
    for (var r = 0; r < 80; r++) {
      for (var j = 1; j < labs.length; j++) { var gap = labs[j].y - labs[j - 1].y; if (gap < 19) { var mv = (19 - gap) / 2; labs[j].y += mv; labs[j - 1].y -= mv; } }
      labs.forEach(function (o) { o.y = Math.max(10, Math.min(H - 10, o.y)); });
    }
    labs.forEach(function (o) {
      var t = tips[o.j], p = pairs[o.j];
      html += '<line x1="' + (t[0] + 4).toFixed(1) + '" y1="' + t[1].toFixed(1) + '" x2="' + (tx - 4).toFixed(1) + '" y2="' + o.y.toFixed(1) + '" stroke="var(--border)" stroke-width="1"/>';
      html += '<text x="' + tx.toFixed(1) + '" y="' + o.y.toFixed(1) + '" dominant-baseline="middle"><tspan fill="' + COL[E.cat[ix[p[0]]]] + '">' + esc(p[0]) + '</tspan><tspan fill="var(--text-muted)"> → </tspan><tspan fill="' + COL[E.cat[ix[p[1]]]] + '">' + esc(p[1]) + '</tspan></text>';
    });
    html += '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="var(--foreground)"/>';
    $('rel').innerHTML = html;
    // 每对的相似度，验证“地图上远”不等于“真的远”
    $('relSim').innerHTML = pairs.map(function (p) {
      return '<span>' + esc(p[0]) + '→' + esc(p[1]) + ' <b>' + dot(vec(ix[p[0]]), vec(ix[p[1]])).toFixed(2) + '</b></span>';
    }).join('');
  }
  Array.prototype.forEach.call(document.querySelectorAll('#relPick button'), function (b) {
    b.onclick = function () {
      relKind = b.getAttribute('data-k');
      Array.prototype.forEach.call(document.querySelectorAll('#relPick button'), function (o) { o.setAttribute('aria-pressed', o === b); });
      drawRel();
    };
  });

  drawLegend(); drawMap(); showNb(); drawRel();
  $('a').value = '国王'; $('b').value = '男'; $('c').value = '女'; calc();
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { drawLegend(); showNb(); calc(); });
  window.EMB_ANALOGY = function (a, b, c) {
    var q = new Float32Array(D); for (var k = 0; k < D; k++) q[k] = vec(ix[a])[k] - vec(ix[b])[k] + vec(ix[c])[k];
    return nearest(q, [ix[a], ix[b], ix[c]], 3).map(function (p) { return E.words[p[0]] + ' ' + p[1].toFixed(3); });
  };
})();
