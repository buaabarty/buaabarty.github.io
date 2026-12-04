/* 注意力练习页：数据在 data.js（window.ATT），由课程仓库 工具脚本/gen_attention_data.py 用 bert-base-chinese 算出。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var A = window.ATT, NL = A.layers, NH = A.heads;
  var st = { s: 0, tok: A.sents[0].pron, L: A.def[0], H: A.def[1] };

  A.sents.forEach(function (s) {
    var raw = atob(s.att), n = s.tokens.length, arr = new Float32Array(NL * NH * n * n);
    for (var i = 0; i < arr.length; i++) arr[i] = raw.charCodeAt(i) / 255;
    s.w = function (L, H, i, j) { return arr[((L * NH + H) * n + i) * n + j]; };
  });
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function weights(s, L, H, i, avg) {
    var n = s.tokens.length, out = [];
    for (var j = 0; j < n; j++) {
      if (avg) { var t = 0; for (var h = 0; h < NH; h++) t += s.w(L, h, i, j); out.push(t / NH); }
      else out.push(s.w(L, H, i, j));
    }
    var sum = out.reduce(function (a, b) { return a + b; }, 0) || 1;
    return out.map(function (x) { return x / sum; });
  }

  function drawSents() {
    $('sents').innerHTML = '';
    A.sents.forEach(function (s, k) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = s.text; b.setAttribute('aria-pressed', k === st.s);
      b.onclick = function () { st.s = k; st.tok = s.pron; drawSents(); draw(); };
      $('sents').appendChild(b);
    });
  }

  function draw() {
    var s = A.sents[st.s], n = s.tokens.length, avg = $('avg').checked;
    var w = weights(s, st.L, st.H, st.tok, avg), W = 760, gap = (W - 40) / n, html = '';
    var X = function (j) { return 20 + gap * (j + 0.5); };
    for (var j = 0; j < n; j++) {
      if (w[j] < 0.01) continue;
      html += '<line x1="' + X(st.tok) + '" y1="62" x2="' + X(j) + '" y2="198" stroke="#A67C52" stroke-opacity="' + Math.min(1, 0.25 + w[j]).toFixed(2) + '" stroke-width="' + (1 + w[j] * 22).toFixed(1) + '" stroke-linecap="round"/>';
    }
    s.tokens.forEach(function (t, j) {
      html += '<text x="' + X(j) + '" y="40" text-anchor="middle" data-j="' + j + '" class="' + (j === st.tok ? 'sel' : '') + '" fill="currentColor">' + esc(t) + '</text>';
      var c = Math.round(255 - w[j] * 200);
      html += '<rect x="' + (X(j) - gap / 2 + 3) + '" y="205" width="' + (gap - 6) + '" height="38" rx="4" fill="rgb(' + c + ',' + Math.round(255 - w[j] * 120) + ',255)"/>';
      html += '<text x="' + X(j) + '" y="232" text-anchor="middle" fill="#111" style="pointer-events:none">' + esc(t) + '</text>';
    });
    $('lines').innerHTML = html;
    $('viewHead').textContent = avg ? T('第 ' + (st.L + 1) + ' 层 12 个头的平均', 'Layer ' + (st.L + 1) + ', average of 12 heads')
      : T('第 ' + (st.L + 1) + ' 层 第 ' + (st.H + 1) + ' 个头', 'Layer ' + (st.L + 1) + ', head ' + (st.H + 1));
    var order = w.map(function (x, j) { return [j, x]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6);
    $('nb').innerHTML = order.map(function (p) { return '<div><span>' + esc(s.tokens[p[0]]) + '</span><span><span class="bar" style="display:block;width:' + Math.max(1, p[1] * 100).toFixed(1) + '%"></span></span><span class="v">' + p[1].toFixed(2) + '</span></div>'; }).join('');
    drawHeads();
  }

  function drawHeads() {
    var s = A.sents[st.s], html = '<div></div>';
    for (var h = 0; h < NH; h++) html += '<div class="lab">' + (h + 1) + '</div>';
    for (var L = 0; L < NL; L++) {
      html += '<div class="lab">L' + (L + 1) + '</div>';
      for (h = 0; h < NH; h++) {
        var w = weights(s, L, h, st.tok, false), best = 0;
        for (var j = 1; j < w.length; j++) if (w[j] > w[best]) best = j;
        var c = Math.round(255 - w[best] * 150);
        html += '<div class="cell' + (L === st.L && h === st.H ? ' on' : '') + '" data-l="' + L + '" data-h="' + h + '" style="background:rgb(' + c + ',' + Math.round(255 - w[best] * 90) + ',255)" title="' +
          T('第' + (L + 1) + '层第' + (h + 1) + '个头：最看重“', 'L' + (L + 1) + ' H' + (h + 1) + ': looks most at “') + esc(s.tokens[best]) + '” ' + w[best].toFixed(2) + '">' + esc(s.tokens[best]) + '</div>';
      }
    }
    $('heads').innerHTML = html;
    $('gridHint').textContent = T('每一格是一个头，格里的字是“' + s.tokens[st.tok] + '”在这个头里最看重的那个字，颜色越深权重越大。点一格切换到那个头。不同的头各看各的关系。',
      'Each cell is one head. It shows the character that “' + s.tokens[st.tok] + '” looks at most in that head; darker means a larger weight. Click a cell to switch. Different heads track different relations.');
  }

  $('lines').addEventListener('click', function (e) { var j = e.target.getAttribute && e.target.getAttribute('data-j'); if (j !== null && j !== undefined) { st.tok = +j; draw(); } });
  $('heads').addEventListener('click', function (e) { var c = e.target.closest('.cell'); if (c) { st.L = +c.getAttribute('data-l'); st.H = +c.getAttribute('data-h'); $('avg').checked = false; draw(); } });
  $('avg').onchange = draw;

  function simTable(M) {
    var S = A.hang.sents, html = '<table class="sim"><tr><th></th>' + S.map(function (_, i) { return '<th>' + (i + 1) + '</th>'; }).join('') + '</tr>';
    M.forEach(function (row, i) {
      html += '<tr><th class="row">' + (i + 1) + '. ' + esc(S[i]) + '</th>' + row.map(function (v) {
        var c = Math.round(255 - Math.max(0, v - 0.4) / 0.6 * 170);
        return '<td style="background:rgb(' + c + ',' + Math.round(255 - Math.max(0, v - 0.4) / 0.6 * 100) + ',255);color:#111">' + v.toFixed(2) + '</td>';
      }).join('') + '</tr>';
    });
    return html + '</table>';
  }
  $('simIn').innerHTML = simTable(A.hang.input);
  $('simOut').innerHTML = simTable(A.hang.output);

  function defNote() {
    $('defNote').textContent = T('一打开显示的是第 ' + (A.def[0] + 1) + ' 层第 ' + (A.def[1] + 1) + ' 个头：在这几句话里，它最常把代词和所指的人或物连起来。换成“它很稳”，看看注意力有没有跟着转向桌子。',
      'The page opens on layer ' + (A.def[0] + 1) + ', head ' + (A.def[1] + 1) + ': across these sentences it most often links the pronoun to what it refers to. Switch to “它很稳” and see whether the attention moves to the table.');
  }
  drawSents(); draw(); defNote();
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { draw(); defNote(); });
})();
