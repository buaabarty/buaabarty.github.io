// 题库练习与模拟测验的匿名作答记录：只发题号、所选选项和对错，带一个随机生成的浏览器编号，不含姓名、学号。
// 发不出去时先存在本机，下次打开页面再补发。用于统计各题的正确率和常见错选，改进教学。
(function () {
  'use strict';
  var URL = 'https://llm4code.org/ai-intro/api/practice/log';
  var QKEY = 'ai-intro-plog-queue', CKEY = 'ai-intro-cid';
  function rid() {
    var a = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 存不了就不补发 */ } }
  var cid = get(CKEY); if (!cid) { cid = rid(); set(CKEY, cid); }
  function queue() { try { return JSON.parse(get(QKEY)) || []; } catch (e) { return []; } }
  function post(body) {
    return fetch(URL, { method: 'POST', body: JSON.stringify(body), keepalive: true, mode: 'cors', headers: { 'Content-Type': 'text/plain' } })
      .then(function (r) { if (r.status >= 500 || r.status === 429) throw new Error(r.status); });
  }
  function send(body) {
    body.client = cid;
    post(body).catch(function () { var q = queue(); q.push(body); set(QKEY, JSON.stringify(q.slice(-200))); });
  }
  function flush() {
    var q = queue(); if (!q.length) return;
    set(QKEY, '[]');
    q.forEach(function (b) { send(b); });
  }
  window.PLOG = { send: send, newId: rid };
  setTimeout(flush, 2000);
})();
