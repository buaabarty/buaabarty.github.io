/* 真图还是 AI 图：图片与出处在 data.js（window.RF），由课程仓库 工具脚本/gen_realfake_data.py 生成，破绽说明手写。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return TOOL.t(zh, en); };
  var order = [], k = 0, right = 0, answered = false, aiLeft = [];

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function start() {
    order = shuffle(RF.pairs.map(function (_, i) { return i; }));
    aiLeft = order.map(function () { return Math.random() < 0.5; });
    k = 0; right = 0; $('endCard').hidden = true; $('round').hidden = false; show();
  }
  function lic(c) { return c.license === 'Public domain' ? T('公有领域', 'public domain') : c.license; }
  function show() {
    var p = RF.pairs[order[k]], left = aiLeft[k] ? 'ai' : 'real', rightS = aiLeft[k] ? 'real' : 'ai';
    answered = false;
    $('round').classList.remove('shown');
    $('no').textContent = T('第 ' + (k + 1) + ' 题 / 共 ' + order.length + ' 题', 'Round ' + (k + 1) + ' of ' + order.length);
    $('topic').textContent = T(p.zh, p.en);
    $('pair').innerHTML = [[left, 'A'], [rightS, 'B']].map(function (s) {
      return '<button type="button" class="pic ' + s[0] + '" data-kind="' + s[0] + '"><img alt="" src="img/' + p.k + '_' + s[0] + '.jpg"><span class="tag">' + s[1] + '</span>' +
        '<span class="verdict">' + (s[0] === 'ai' ? T('AI 生成', 'AI image') : T('真实照片', 'Real photo')) + '</span></button>';
    }).join('');
    $('pair').querySelectorAll('.pic').forEach(function (b) { b.onclick = function () { pick(b); }; });
    $('flaws').innerHTML = (TOOL.lang === 'en' ? p.flaws_en : p.flaws).map(function (f) { return '<li>' + f + '</li>'; }).join('');
    var c = RF.credits[p.k];
    $('src').innerHTML = T('真实照片：', 'Real photo: ') + '<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(c.file) + '">' + c.file.replace(/_/g, ' ').replace(/\.(jpe?g|png)$/i, '') + '</a> · ' + c.author + ' · ' + lic(c) +
      '<br>' + T('AI 图的提示词：', 'Prompt for the AI image: ') + c.prompt;
    $('next').textContent = k + 1 < order.length ? T('下一题', 'Next round') : T('看成绩', 'See my score');
    score();
  }
  function score() { $('score').textContent = T('答对 ', 'Correct ') + right + ' / ' + (k + (answered ? 1 : 0)); }
  function pick(b) {
    if (answered) { var z = $('zoom'); z.querySelector('img').src = b.querySelector('img').src; z.style.display = 'flex'; return; }
    answered = true;
    var ok = b.dataset.kind === 'ai';
    if (ok) right++;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) $('pair').querySelector('.pic.ai').classList.add('right');
    $('round').classList.add('shown');
    score();
  }
  function next() {
    if (!answered) return;
    if (k + 1 < order.length) { k++; show(); return; }
    $('round').hidden = true; $('endCard').hidden = false;
    $('final').textContent = right + ' / ' + order.length;
    var r = right / order.length;
    $('finalNote').textContent = r >= 0.9 ? T('眼力很好。不过同样的题，换一个更新的模型，可能就没这么容易了。', 'Sharp eyes. With a newer model, the same rounds may not be this easy.') :
      r >= 0.6 ? T('比瞎猜强，但已经有好几张骗过了你。', 'Better than guessing, but several pictures fooled you.') :
      T('和抛硬币差不多：只靠眼睛，已经很难分辨了。', 'About as good as tossing a coin: eyes alone are no longer enough.');
  }
  $('next').onclick = next;
  $('restart').onclick = start;
  $('zoom').onclick = function () { this.style.display = 'none'; };
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT') return;
    var bs = $('pair').querySelectorAll('.pic');
    if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') { if (!answered) pick(bs[0]); }
    else if (e.key === 'b' || e.key === 'B' || e.key === 'ArrowRight') { if (!answered) pick(bs[1]); }
    else if (e.key === ' ') { e.preventDefault(); next(); }
    else if (e.key === 'Escape') $('zoom').style.display = 'none';
  });
  TOOL.onLang(function () { if (!$('round').hidden) { var a = answered; show(); if (a) { answered = true; $('round').classList.add('shown'); } } });
  start();
})();
