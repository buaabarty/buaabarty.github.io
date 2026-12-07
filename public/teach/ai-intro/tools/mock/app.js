// 期末模拟测验：题目来自课程仓库的期末模拟卷（gen_mock_web.py 生成 data.js），浏览器里计时和判分。交卷时把每题所选和对错由 common/plog.js 匿名上报一次，用于统计。
(function () {
  'use strict';
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var $ = function (id) { return document.getElementById(id); };
  var DATA = window.MOCK, ITEMS = DATA.items, LIMIT = 40 * 60 * 1000, KEY = 'ai-intro-mock-v1';
  var st = null;      // {order:[每题选项顺序], ans:{id:原选项序号}, start:毫秒, done:bool}
  var timer = null, onlyWrong = false;

  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* 存不了也能做题 */ } }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }

  function fresh() {
    st = { order: {}, ans: {}, start: Date.now(), done: false, aid: window.PLOG ? PLOG.newId() : '' };
    ITEMS.forEach(function (q) { st.order[q.id] = q.type === '单选' ? shuffle(q.opts.length) : [0, 1]; });
    save();
  }

  function stemHtml(q) {
    return q.stem.map(function (p) {
      if (p.t !== undefined) return '<p>' + esc(p.t) + '</p>';
      if (p.code !== undefined) return '<pre>' + esc(p.code) + '</pre>';
      if (p.table) return '<table>' + p.table.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      return '';
    }).join('');
  }

  function render() {
    var html = '', n = 0, sec = '';
    ITEMS.forEach(function (q) {
      n++;
      if (q.type !== sec) {
        sec = q.type;
        html += '<h3 class="sec">' + (sec === '单选' ? T('一、单项选择（30 题，每题 2 分）', 'Part 1. Single choice (30 questions, 2 points each)')
          : T('二、判断（20 题，每题 2 分）', 'Part 2. True or false (20 questions, 2 points each)')) + '</h3>';
      }
      var mine = st.ans[q.id], ok = mine === q.ans;
      if (st.done && onlyWrong && ok) return;
      html += '<div class="q' + (st.done ? ' done' : '') + '" data-id="' + q.id + '"><div class="no">' + n + '. ' +
        T('第' + q.lec + '讲 ', 'Lecture ' + q.lec + ' · ') + esc(DATA.lectures[q.lec]) +
        (st.done ? ' · <span class="mark ' + (ok ? 'ok">' + T('答对', 'Correct') : 'no">' + (mine === undefined ? T('未作答', 'Not answered') : T('答错', 'Wrong'))) + '</span>' : '') +
        '</div>' + stemHtml(q);
      st.order[q.id].forEach(function (oi, pos) {
        var cls = '';
        if (st.done) { if (oi === q.ans) cls = ' right'; else if (oi === mine) cls = ' wrong'; }
        var label = q.type === '单选' ? 'ABCD'.charAt(pos) + '. ' : '';
        html += '<label class="opt' + cls + '"><input type="radio" name="' + q.id + '" value="' + oi + '"' +
          (mine === oi ? ' checked' : '') + (st.done ? ' disabled' : '') + '><span>' + label + esc(q.opts[oi]) + '</span></label>';
      });
      if (st.done) html += '<div class="why">' + T('解析：', 'Explanation: ') + esc(q.why) + '</div>';
      html += '</div>';
    });
    $('paper').innerHTML = html;
    count();
  }

  function count() {
    var k = Object.keys(st.ans).length;
    $('count').textContent = T('已答 ' + k + ' / ' + ITEMS.length, 'Answered ' + k + ' / ' + ITEMS.length);
  }

  function tick() {
    var left = Math.max(0, LIMIT - (Date.now() - st.start));
    var m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
    $('clock').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    $('clock').classList.toggle('low', left < 5 * 60000);
    if (left === 0) finish(true);
  }

  function begin() {
    $('start').classList.add('hidden'); $('result').classList.add('hidden');
    $('bar').classList.remove('hidden');
    onlyWrong = false; render(); tick();
    clearInterval(timer); timer = setInterval(tick, 1000);
    window.scrollTo(0, 0);
  }

  function finish(timeUp) {
    var left = ITEMS.length - Object.keys(st.ans).length;
    if (!timeUp && left > 0 && !confirm(T('还有 ' + left + ' 题没答，确定交卷吗？', left + ' questions are not answered. Submit anyway?'))) return;
    clearInterval(timer);
    st.done = true; st.used = Math.min(LIMIT, Date.now() - st.start); save();
    report(timeUp);
    showResult(timeUp);
  }

  function report(timeUp) {
    if (!window.PLOG || !st.aid || st.sent) return;
    st.sent = true; save();
    PLOG.send({ src: 'mock', attempt: st.aid, used_s: Math.round(st.used / 1000), timeup: !!timeUp,
      answers: ITEMS.map(function (q) { var m = st.ans[q.id]; return { item: q.id, pick: m === undefined ? null : m, correct: m === q.ans }; }) });
  }

  function showResult(timeUp) {
    var right = 0, by = {};
    ITEMS.forEach(function (q) {
      by[q.lec] = by[q.lec] || [0, 0]; by[q.lec][1]++;
      if (st.ans[q.id] === q.ans) { right++; by[q.lec][0]++; }
    });
    $('score').textContent = right * 2 + T(' 分', ' / 100');
    var mins = Math.round((st.used || 0) / 60000);
    $('scoreNote').textContent = (timeUp ? T('时间到，已自动交卷。', 'Time is up; submitted automatically. ') : '') +
      T('答对 ' + right + ' 题，用时约 ' + mins + ' 分钟。', right + ' correct, about ' + mins + ' minutes.');
    $('byLec').innerHTML = Object.keys(by).map(function (l) {
      return '<tr><td>' + T('第' + l + '讲 ', 'Lecture ' + l + ' · ') + esc(DATA.lectures[l]) + '</td><td class="n">' + by[l][0] + ' / ' + by[l][1] + '</td></tr>';
    }).join('');
    $('bar').classList.add('hidden'); $('start').classList.add('hidden'); $('result').classList.remove('hidden');
    $('onlyWrong').textContent = onlyWrong ? T('显示全部题目', 'Show all questions') : T('只看错题', 'Show wrong answers only');
    render(); window.scrollTo(0, 0);
  }

  $('paper').addEventListener('change', function (e) {
    if (!st || st.done || e.target.type !== 'radio') return;
    st.ans[e.target.name] = +e.target.value; save(); count();
  });
  $('go').onclick = function () { fresh(); begin(); };
  $('resume').onclick = begin;
  $('submit').onclick = function () { finish(false); };
  $('again').onclick = function () { fresh(); begin(); };
  $('onlyWrong').onclick = function () { onlyWrong = !onlyWrong; showResult(false); };
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { if (st && st.done && !$('result').classList.contains('hidden')) showResult(false); else if (st && !$('bar').classList.contains('hidden')) render(); });

  var old = load();
  if (old && old.order && !old.done && Date.now() - old.start < LIMIT) { st = old; $('resume').classList.remove('hidden'); }
  else if (old && old.done && old.order) { st = old; showResult(false); }
})();
