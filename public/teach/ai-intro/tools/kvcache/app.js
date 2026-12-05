/* KV 缓存演示：逐个写出词元，对比“不用缓存每步重算全部 K、V”和“用缓存只算新词元”。
   次数按一层计：不用缓存时第 t 步要算 t 个词元的 K、V，用缓存时只算 1 个（读提示词那一步两边都算 P 个）。
   显存表按各模型 config 计算：每词元字节数 = 2（K 和 V）× 层数 × KV 头数 × 每头维度 × 2 字节。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };

  var PRESETS = [
    { zh: '人工智能', out: '让机器学会看听说和思考', en: 'Artificial intelligence' },
    { zh: '床前明月光', out: '疑是地上霜', en: 'A classical poem' },
    { zh: '燕山大学', out: '位于河北省秦皇岛市', en: 'Yanshan University' }
  ];
  // 层数、KV 头数 × 每头维度、最大上下文
  var MODELS = [
    { name: 'GPT-2', layers: 12, kv: 768, max: 1024 },
    { name: 'Llama 2 7B', layers: 32, kv: 4096, max: 4096 },
    { name: 'Qwen2.5 7B', layers: 28, kv: 512, max: 131072 },
    { name: 'Llama 3.1 70B', layers: 80, kv: 1024, max: 131072 }
  ];
  var CTX = [1024, 2048, 4096, 8192, 32768, 65536, 100000, 131072];

  var pre, toks, P, done;   // 已写出 done 个新词元
  PRESETS.forEach(function (p, i) {
    var o = document.createElement('option'); o.value = i;
    o.setAttribute('data-zh', p.zh + '……'); o.setAttribute('data-en', p.en);
    o.textContent = T(p.zh + '……', p.en); $('preset').appendChild(o);
  });

  function reset() {
    pre = PRESETS[+$('preset').value || 0];
    toks = Array.from(pre.zh + pre.out); P = Array.from(pre.zh).length; done = 0;
    draw();
  }

  function cell(cls, txt) { return '<span class="c ' + cls + '">' + (txt || '') + '</span>'; }
  function matrix(cache) {
    var L = P + done, html = '<div class="r"><span class="lab"></span>';
    for (var j = 0; j < L; j++) html += cell('hd', toks[j]);
    html += '</div>';
    var rows = [{ len: P, lab: T('读提示词', 'Read prompt'), all: true }];
    for (var s = 1; s <= done; s++) rows.push({ len: P + s, lab: T('第 ' + s + ' 步', 'Step ' + s) });
    rows.forEach(function (r, ri) {
      html += '<div class="r"><span class="lab">' + r.lab + '</span>';
      for (var j = 0; j < r.len; j++) {
        var isNew = r.all || !cache || j === r.len - 1;
        html += cell((isNew ? 'new' : 'hit') + (ri === rows.length - 1 && j === r.len - 1 ? ' cur' : ''));
      }
      html += '</div>';
    });
    return html;
  }
  function counts() {
    var a = P, b = P;
    for (var s = 1; s <= done; s++) { a += P + s; b += 1; }
    return [a, b];
  }
  function draw() {
    var L = P + done;
    $('sent').innerHTML = '<span class="p">' + toks.slice(0, P).join('') + '</span>' + toks.slice(P, L).join('');
    $('m0').innerHTML = matrix(false); $('m1').innerHTML = matrix(true);
    var c = counts(); $('n0').textContent = c[0]; $('n1').textContent = c[1];
    var left = toks.length - L;
    $('step').disabled = $('all').disabled = left <= 0;
    if (done === 0) $('status').textContent = T('灰色的字是提示词。模型先把它一次读完，算出每个字的 K、V。点“写下一个词元”继续。', 'The grey characters are the prompt. The model reads it in one go and computes the K and V of every character. Press “Write the next token” to go on.');
    else if (left > 0) $('status').textContent = T('新写出的“' + toks[L - 1] + '”要回头看前面 ' + (L - 1) + ' 个字。不用缓存时，前面这些字的 K、V 每一步都重算一遍。', 'The new token “' + toks[L - 1] + '” looks back at ' + (L - 1) + ' earlier tokens. Without a cache, their K and V are computed again at every step.');
    else $('status').textContent = T('写完了。不用缓存一共算了 ' + c[0] + ' 次，用缓存只算了 ' + c[1] + ' 次，每个字只算一次。', 'Finished. Without a cache the model computed ' + c[0] + ' times. With the cache it computed ' + c[1] + ' times, once per token.');
  }

  var timer = null;
  $('step').onclick = function () { if (P + done < toks.length) { done++; draw(); } };
  $('all').onclick = function () {
    clearInterval(timer);
    timer = setInterval(function () { if (P + done < toks.length) { done++; draw(); } else clearInterval(timer); }, 350);
  };
  $('reset').onclick = function () { clearInterval(timer); reset(); };
  $('preset').onchange = function () { clearInterval(timer); reset(); };

  function fmt(n) { return n.toLocaleString(T('zh-CN', 'en-US')); }
  function bars() {
    var n = +$('len').value; $('lenv').textContent = n;
    var a = n * (n + 1) / 2, b = n;
    $('bars').innerHTML =
      '<div class="bar"><span>' + T('不用缓存', 'Without a cache') + '</span><div class="t" style="width:100%"></div><span class="v">' + fmt(a) + T(' 次', '') + '</span></div>' +
      '<div class="bar"><span>' + T('用 KV 缓存', 'With a KV cache') + '</span><div class="t" style="width:' + Math.max(0.3, 100 * b / a) + '%"></div><span class="v">' + fmt(b) + T(' 次', '') + '</span></div>';
    $('ratio').textContent = T('写 ' + fmt(n) + ' 个词元，不用缓存的计算次数约是用缓存的 ' + fmt(Math.round(a / b)) + ' 倍。词元数翻一倍，这个差距也翻一倍。', 'For ' + fmt(n) + ' tokens, the model without a cache computes about ' + fmt(Math.round(a / b)) + ' times more. Double the tokens and the gap doubles too.');
  }
  function size(bytes) {
    if (bytes >= 1024 * 1024 * 1024) return (bytes / 1024 / 1024 / 1024).toFixed(1) + ' GB';
    if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(0) + ' MB';
    return (bytes / 1024).toFixed(0) + ' KB';
  }
  function mem() {
    var n = CTX[+$('ctx').value]; $('ctxv').textContent = fmt(n);
    $('mem').innerHTML = MODELS.map(function (m) {
      var per = 2 * m.layers * m.kv * 2;
      return '<tr><td>' + m.name + '</td><td>' + m.layers + '</td><td>' + fmt(m.kv) + '</td><td>' + size(per) + '</td><td>' + (n > m.max ? '—' : size(per * n)) + '</td></tr>';
    }).join('');
  }
  $('len').oninput = bars; $('ctx').oninput = mem;
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { draw(); bars(); mem(); });
  reset(); bars(); mem();
})();
