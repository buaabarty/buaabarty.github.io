/* 分词练习页：tiktoken 的字节级 BPE 算法（与 OpenAI tiktoken 的 byte_pair_merge 相同），
   词表在 data/*.tiktoken（每行“base64 序号”），由课程仓库 工具脚本/gen_tokenizer_data.py 导出。
   载入后用 data/cases.json 与 Python 端官方分词结果逐条比对，状态栏显示是否一致。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };

  // JS 不支持 (?i:…) 和占有量词，按 js-tiktoken 的做法改写成等价写法
  var CONTR = "(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])";
  var TK = [
    { id: 'o200k_base', name: 'GPT-4o', note: { zh: 'OpenAI，约 20 万个 token', en: 'OpenAI, about 200k tokens' },
      pat: "[^\\r\\n\\p{L}\\p{N}]?[\\p{Lu}\\p{Lt}\\p{Lm}\\p{Lo}\\p{M}]*[\\p{Ll}\\p{Lm}\\p{Lo}\\p{M}]+" + CONTR + "?|[^\\r\\n\\p{L}\\p{N}]?[\\p{Lu}\\p{Lt}\\p{Lm}\\p{Lo}\\p{M}]+[\\p{Ll}\\p{Lm}\\p{Lo}\\p{M}]*" + CONTR + "?|\\p{N}{1,3}| ?[^\\s\\p{L}\\p{N}]+[\\r\\n/]*|\\s*[\\r\\n]+|\\s+(?!\\S)|\\s+" },
    { id: 'cl100k_base', name: 'GPT-4', note: { zh: 'OpenAI，约 10 万个 token', en: 'OpenAI, about 100k tokens' },
      pat: "'(?:[sSdDmMtT]|[lL][lL]|[vV][eE]|[rR][eE])|[^\\r\\n\\p{L}\\p{N}]?\\p{L}+|\\p{N}{1,3}| ?[^\\s\\p{L}\\p{N}]+[\\r\\n]*|\\s+$|\\s*[\\r\\n]|\\s+(?!\\S)|\\s" },
    { id: 'qwen2', name: 'Qwen2.5', note: { zh: '阿里通义千问，约 15 万个 token', en: 'Alibaba Qwen, about 150k tokens' },
      pat: CONTR + "|[^\\r\\n\\p{L}\\p{N}]?\\p{L}+|\\p{N}| ?[^\\s\\p{L}\\p{N}]+[\\r\\n]*|\\s*[\\r\\n]+|\\s+(?!\\S)|\\s+", nfc: true }
  ];
  var PRESETS = [
    ['课件例子', 'Slide examples', '人工智能概论\nInternationalization\n2026年7月'],
    ['常用词与生僻词', 'Common vs rare', '我们一起学习。饕餮、魑魅魍魉、彳亍'],
    ['数字', 'Numbers', '3.1415926535 × 2026 = 6365.04…'],
    ['数字母', 'Counting letters', 'strawberry 里有几个 r？'],
    ['英文', 'English', 'The quick brown fox jumps over the lazy dog.'],
    ['代码', 'Code', 'for i in range(10):\n    total += i * i\nprint(total)'],
    ['表情', 'Emoji', '今天好开心😀👍🎉']
  ];
  var COLORS = ['#dbe8f7', '#f6e3cf', '#dff0dc', '#f3dbe6', '#e6e0f5', '#f7f0c8', '#d6eff0'];

  var enc = new TextEncoder(), dec = new TextDecoder('utf-8', { fatal: true });

  function load(tk) {
    return fetch('data/' + tk.id + '.tiktoken').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (txt) {
      var ranks = new Map(), lines = txt.split('\n');
      for (var i = 0; i < lines.length; i++) {
        var L = lines[i]; if (!L) continue;
        var sp = L.indexOf(' ');
        ranks.set(atob(L.slice(0, sp)), +L.slice(sp + 1));
      }
      tk.ranks = ranks;
      tk.re = new RegExp(tk.pat, 'gu');
    });
  }

  function bin(bytes, a, b) { var s = ''; for (var i = a; i < b; i++) s += String.fromCharCode(bytes[i]); return s; }

  // tiktoken byte_pair_merge：反复合并相邻两段里序号最小的一对
  function bpe(ranks, bytes) {
    var whole = ranks.get(bin(bytes, 0, bytes.length));
    if (whole !== undefined) return [[0, bytes.length, whole]];
    var parts = [];
    for (var i = 0; i <= bytes.length; i++) parts.push(i);
    while (parts.length > 2) {
      var best = Infinity, bi = -1;
      for (var j = 0; j < parts.length - 2; j++) {
        var r = ranks.get(bin(bytes, parts[j], parts[j + 2]));
        if (r !== undefined && r < best) { best = r; bi = j; }
      }
      if (bi < 0) break;
      parts.splice(bi + 1, 1);
    }
    var out = [];
    for (var k = 0; k < parts.length - 1; k++) out.push([parts[k], parts[k + 1], ranks.get(bin(bytes, parts[k], parts[k + 1]))]);
    return out;
  }

  function encode(tk, text) {
    if (tk.nfc) text = text.normalize('NFC');
    var toks = [], m;
    tk.re.lastIndex = 0;
    while ((m = tk.re.exec(text)) !== null) {
      if (m[0] === '') { tk.re.lastIndex++; continue; }
      var bytes = enc.encode(m[0]);
      bpe(tk.ranks, bytes).forEach(function (p) { toks.push({ id: p[2], bytes: bytes.slice(p[0], p[1]) }); });
    }
    return toks;
  }

  function label(bytes) {
    try { return { s: dec.decode(bytes), part: false }; }
    catch (e) { return { s: Array.from(bytes).map(function (b) { return b.toString(16).toUpperCase().padStart(2, '0'); }).join(' '), part: true }; }
  }

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function render() {
    var text = $('text').value, chars = Array.from(text.replace(/\s/g, '')).length, out = $('out');
    out.innerHTML = '';
    TK.forEach(function (tk) {
      var box = document.createElement('div');
      if (!tk.ranks) { box.innerHTML = '<div class="head"><b>' + tk.name + '</b><span class="hint">' + T('载入中……', 'Loading…') + '</span></div>'; out.appendChild(box); return; }
      var toks = encode(tk, text), html = '';
      toks.forEach(function (t, i) {
        var L = label(t.bytes), parts = L.s.split('\n');
        var shown = L.part ? '·' : L.s.replace(/\n/g, '↵').replace(/ /g, '␣');
        html += '<span class="' + (L.part ? 'part' : '') + '" style="background:' + COLORS[i % COLORS.length] + ';color:#222" title="' +
          esc((L.part ? T('部分字节 ', 'partial bytes ') + L.s : JSON.stringify(L.s)) + '  #' + t.id) + '">' + esc(shown) + '</span>';
        if (!L.part && parts.length > 1) html += '<span class="nl"></span>';
      });
      box.innerHTML = '<div class="head"><b>' + tk.name + '</b><span class="hint">' + T(tk.note.zh, tk.note.en) + '</span>' +
        '<span><span class="num">' + toks.length + '</span> ' + T('个 token', 'tokens') + '</span>' +
        (chars ? '<span class="hint">' + T('平均每个 token ' + (chars / Math.max(1, toks.length)).toFixed(2) + ' 个字符（不计空白）', (chars / Math.max(1, toks.length)).toFixed(2) + ' characters per token (spaces excluded)') + '</span>' : '') +
        '</div><div class="toks">' + html + '</div><div class="ids">' + toks.map(function (t) { return t.id; }).join(', ') + '</div>';
      out.appendChild(box);
    });
  }

  function selftest() {
    return fetch('data/cases.json').then(function (r) { return r.json(); }).then(function (c) {
      var ok = 0, all = 0;
      TK.forEach(function (tk) {
        var want = c.ids[tk.id]; if (!want || !tk.ranks) return;
        c.text.forEach(function (t, i) { all++; if (JSON.stringify(encode(tk, t).map(function (x) { return x.id; })) === JSON.stringify(want[i])) ok++; });
      });
      window.TOKENIZER_SELFTEST = { ok: ok, all: all };
      $('status').textContent = ok === all ? T('三个分词器与官方结果逐条核对一致（' + all + ' 例）。', 'All three match the official tokenizers (' + all + ' cases).')
        : T('自检：' + ok + '/' + all + ' 例与官方一致。', 'Self-check: ' + ok + '/' + all + ' cases match.');
    }).catch(function () {});
  }

  var pb = $('presets');
  PRESETS.forEach(function (p) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-zh', p[0]); b.setAttribute('data-en', p[1]); b.textContent = T(p[0], p[1]);
    b.onclick = function () { $('text').value = p[2]; render(); };
    pb.appendChild(b);
  });
  $('text').value = PRESETS[0][2];
  var tm = null;
  $('text').oninput = function () { clearTimeout(tm); tm = setTimeout(render, 120); };
  $('showIds').onchange = function () { $('out').classList.toggle('showids', this.checked); };
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { render(); pb.querySelectorAll('button').forEach(function (b) { b.textContent = T(b.getAttribute('data-zh'), b.getAttribute('data-en')); }); });
  $('status').textContent = T('正在载入词表……', 'Loading vocabularies…');
  render();
  Promise.all(TK.map(function (tk) { return load(tk).then(render).catch(function () { tk.failed = true; }); })).then(function () {
    var failed = TK.filter(function (tk) { return !tk.ranks; }).map(function (tk) { return tk.name; });
    if (failed.length) $('status').textContent = T('词表载入失败：', 'Failed to load: ') + failed.join('、');
    else selftest();
  });
})();
