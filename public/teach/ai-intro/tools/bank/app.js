// 期末题库练习：题目来自课程仓库的公开题库（gen_bank_web.py 生成 data.js），选完即判对错、给解析。个人记录只存在本机浏览器，每题的选项和对错另由 common/plog.js 匿名上报，用于统计。
(function () {
  'use strict';
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var $ = function (id) { return document.getElementById(id); };
  var DATA = window.BANK, ITEMS = DATA.items, KEY = 'ai-intro-bank-v1';
  var BY = {}; ITEMS.forEach(function (q) { BY[q.id] = q; });
  var rec = load();   // {id: true（最近一次答对）/ false（最近一次答错）}
  var list = [], pos = 0, order = {}, picked = {}, round = '', mode = '';

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { /* 存不了也能练 */ } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }

  function lecBoxes() {
    $('lecs').innerHTML = Object.keys(DATA.lectures).map(function (l) {
      return '<label><input type="checkbox" value="' + l + '" checked><span>' + T('第' + l + '讲 ', 'Lecture ' + l + ' · ') + esc(DATA.lectures[l]) + '</span></label>';
    }).join('');
  }

  function stats() {
    var by = {}, done = 0, wrong = 0;
    ITEMS.forEach(function (q) {
      var b = by[q.lec] = by[q.lec] || [0, 0, 0]; b[2]++;
      if (q.id in rec) { b[0]++; done++; if (!rec[q.id]) { b[1]++; wrong++; } }
    });
    $('nAll').textContent = ITEMS.length; $('nDone').textContent = done; $('nWrong').textContent = wrong;
    $('byLec').innerHTML = Object.keys(by).map(function (l) {
      return '<tr><td>' + T('第' + l + '讲 ', 'Lecture ' + l + ' · ') + esc(DATA.lectures[l]) + '</td><td class="n">' + by[l][0] + ' / ' + by[l][2] + '</td><td class="n">' + by[l][1] + '</td></tr>';
    }).join('');
  }

  function chosen() {
    var lecs = [].slice.call(document.querySelectorAll('#lecs input:checked')).map(function (x) { return +x.value; });
    var kind = document.querySelector('input[name=kind]:checked').value;
    return ITEMS.filter(function (q) { return lecs.indexOf(q.lec) >= 0 && (kind === 'all' || q.type === kind); });
  }

  function begin(qs, how) {
    if (!qs.length) { alert(T('没有符合条件的题目。', 'No questions match.')); return; }
    list = qs.map(function (q) { return q.id; }); pos = 0; picked = {}; order = {};
    mode = how; round = window.PLOG ? PLOG.newId() : '';
    list.forEach(function (id) { var q = BY[id]; order[id] = q.type === '单选' ? shuffle([0, 1, 2, 3]) : [0, 1]; });
    $('start').classList.add('hidden'); $('run').classList.remove('hidden');
    show();
  }

  function stemHtml(q) {
    return q.stem.map(function (p) {
      if (p.t !== undefined) return '<p>' + esc(p.t) + '</p>';
      if (p.code !== undefined) return '<pre>' + esc(p.code) + '</pre>';
      if (p.table) return '<table>' + p.table.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      return '';
    }).join('');
  }

  function show() {
    var id = list[pos], q = BY[id], mine = picked[id], done = mine !== undefined;
    var right = 0, n = 0; Object.keys(picked).forEach(function (k) { n++; if (picked[k] === BY[k].ans) right++; });
    $('prog').textContent = T('第 ' + (pos + 1) + ' / ' + list.length + ' 题 · 本轮答对 ' + right + ' / ' + n,
      'Question ' + (pos + 1) + ' of ' + list.length + ' · ' + right + ' of ' + n + ' correct this round');
    var html = '<div class="q' + (done ? ' answered' : '') + '"><div class="no">' + T('第' + q.lec + '讲 ', 'Lecture ' + q.lec + ' · ') + esc(DATA.lectures[q.lec]) +
      ' · ' + T(q.type === '单选' ? '单选' : '判断', q.type === '单选' ? 'Single choice' : 'True or false') +
      (done ? ' · <span class="mark ' + (mine === q.ans ? 'ok">' + T('答对', 'Correct') : 'no">' + T('答错', 'Wrong')) + '</span>' : '') + '</div>' + stemHtml(q);
    order[id].forEach(function (oi, k) {
      var cls = done ? (oi === q.ans ? ' right' : (oi === mine ? ' wrong' : '')) : '';
      var label = q.type === '单选' ? 'ABCD'.charAt(k) + '. ' : '';
      html += '<label class="opt' + cls + '"><input type="radio" name="o" value="' + oi + '"' + (mine === oi ? ' checked' : '') + (done ? ' disabled' : '') + '><span>' + label + esc(q.opts[oi]) + '</span></label>';
    });
    if (done) html += '<div class="why">' + T('解析：', 'Explanation: ') + esc(q.why) + '</div>';
    $('paper').innerHTML = html + '</div>';
    $('prev').disabled = pos === 0;
    $('next').textContent = pos === list.length - 1 ? T('练完了，返回', 'Finish') : T('下一题', 'Next');
  }

  $('paper').addEventListener('change', function (e) {
    if (e.target.type !== 'radio') return;
    var id = list[pos]; if (picked[id] !== undefined) return;
    picked[id] = +e.target.value; rec[id] = picked[id] === BY[id].ans; save(); show();
    if (window.PLOG) PLOG.send({ src: 'bank', mode: mode, attempt: round, answers: [{ item: id, pick: picked[id], correct: rec[id] }] });
  });
  $('next').onclick = function () { if (pos < list.length - 1) { pos++; show(); window.scrollTo(0, 0); } else back(); };
  $('prev').onclick = function () { if (pos > 0) { pos--; show(); } };
  function back() { $('run').classList.add('hidden'); $('start').classList.remove('hidden'); stats(); window.scrollTo(0, 0); }
  $('back').onclick = back;
  $('goOrder').onclick = function () { begin(chosen(), 'order'); };
  $('goRand').onclick = function () { begin(shuffle(chosen()).slice(0, 20), 'rand'); };
  $('goWrong').onclick = function () {
    var w = chosen().filter(function (q) { return rec[q.id] === false; });
    if (!w.length) { alert(T('所选范围里还没有错题。', 'No wrong answers in this selection yet.')); return; }
    begin(w, 'wrong');
  };
  $('reset').onclick = function () { if (confirm(T('确定清空本机上的练习记录吗？', 'Clear your practice record on this device?'))) { rec = {}; save(); stats(); } };
  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { lecBoxes(); stats(); if (!$('run').classList.contains('hidden')) show(); });

  lecBoxes(); stats();
})();
