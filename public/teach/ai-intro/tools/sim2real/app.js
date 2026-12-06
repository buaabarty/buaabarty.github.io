/* 从仿真到现实：①小车路径规划与策略设计，在理想仿真、随机化仿真、真实世界三种环境里测试；②最小物理引擎，看时间步长太大时的两种典型错误。
   全部在浏览器里计算，单位：小车部分长度以格为单位、时间以秒为单位；物理引擎部分以米和秒为单位。 */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var T = function (zh, en) { return window.TOOL ? TOOL.t(zh, en) : zh; };
  var css = function (n, d) { var v = window.TOOL ? TOOL.css(n) : ''; return v || d; };

  /* ---------------- 标签页 ---------------- */
  document.querySelectorAll('.tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
      $('tab-car').hidden = b.getAttribute('data-tab') !== 'car';
      $('tab-phys').hidden = b.getAttribute('data-tab') !== 'phys';
      if (!$('tab-phys').hidden) drawPhys();
    });
  });

  /* ================= 小车 ================= */
  var MAPS = [
    { zh: '仓库货架', en: 'Warehouse shelves', rows: [
      '....................',
      '....................',
      '..####....####......',
      '..####....####...G..',
      '....................',
      '....................',
      '......####....####..',
      '......####....####..',
      '....................',
      '..##........##......',
      '..##..####..##......',
      '......####..........',
      '.S..................',
      '....................'] },
    { zh: '窄门', en: 'Narrow door', rows: [
      '....................',
      '.................G..',
      '....................',
      '....................',
      '....................',
      '#########.##########',
      '#########.##########',
      '....................',
      '....................',
      '....................',
      '....................',
      '..S.................',
      '....................',
      '....................'] },
    { zh: '之字走廊', en: 'Zigzag corridor', rows: [
      '....................',
      '.S..................',
      '....................',
      '###############.....',
      '....................',
      '....................',
      '.....###############',
      '....................',
      '....................',
      '###############.....',
      '....................',
      '.................G..',
      '....................',
      '....................'] }
  ];
  var COLS = 20, ROWS = 14, R = 0.3, DT = 0.02, TMAX = 40;
  var map, occ, S, G, path = [], manualPts = [], trails = [], anim = null;

  MAPS.forEach(function (m, i) {
    var o = document.createElement('option'); o.value = i; o.setAttribute('data-zh', m.zh); o.setAttribute('data-en', m.en);
    o.textContent = T(m.zh, m.en); $('map').appendChild(o);
  });

  function loadMap() {
    map = MAPS[+$('map').value];
    occ = [];
    for (var y = 0; y < ROWS; y++) {
      occ.push([]);
      for (var x = 0; x < COLS; x++) {
        var c = map.rows[y][x];
        occ[y].push(c === '#');
        if (c === 'S') S = { x: x + 0.5, y: y + 0.5 };
        if (c === 'G') G = { x: x + 0.5, y: y + 0.5 };
      }
    }
    manualPts = []; trails = []; ['sSim', 'sRand', 'sReal'].forEach(function (id) { $(id).textContent = '-'; });
    plan();
  }
  function blocked(cx, cy) { return cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS || occ[cy][cx]; }
  function nearWall(cx, cy) {
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if ((dx || dy) && blocked(cx + dx, cy + dy)) return true;
    return false;
  }
  // 点到最近障碍（含边界）的距离
  function clearance(px, py) {
    var best = Math.min(px, py, COLS - px, ROWS - py);
    var x0 = Math.floor(px) - 2, y0 = Math.floor(py) - 2;
    for (var y = y0; y <= y0 + 4; y++) for (var x = x0; x <= x0 + 4; x++) {
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS || !occ[y][x]) continue;
      var dx = Math.max(x - px, 0, px - (x + 1)), dy = Math.max(y - py, 0, py - (y + 1));
      best = Math.min(best, Math.hypot(dx, dy));
    }
    return best;
  }
  function astar(safe) {
    var sx = Math.floor(S.x), sy = Math.floor(S.y), gx = Math.floor(G.x), gy = Math.floor(G.y);
    var key = function (x, y) { return y * COLS + x; };
    var gS = {}, came = {}, open = [[0, sx, sy]], closed = {};
    gS[key(sx, sy)] = 0;
    while (open.length) {
      open.sort(function (a, b) { return a[0] - b[0]; });
      var cur = open.shift(), cx = cur[1], cy = cur[2], ck = key(cx, cy);
      if (closed[ck]) continue; closed[ck] = 1;
      if (cx === gx && cy === gy) break;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        var nx = cx + dx, ny = cy + dy;
        if (blocked(nx, ny)) continue;
        if (dx && dy && (blocked(cx + dx, cy) || blocked(cx, cy + dy))) continue;
        var cost = (dx && dy ? Math.SQRT2 : 1) + (safe && nearWall(nx, ny) ? 2.5 : 0);
        var ng = gS[ck] + cost, nk = key(nx, ny);
        if (gS[nk] === undefined || ng < gS[nk]) {
          gS[nk] = ng; came[nk] = ck;
          open.push([ng + Math.hypot(gx - nx, gy - ny), nx, ny]);
        }
      }
    }
    var k = key(gx, gy), cells = [];
    if (gS[k] === undefined) return [S, G];
    while (k !== undefined) { cells.unshift({ x: k % COLS + 0.5, y: Math.floor(k / COLS) + 0.5 }); k = came[k]; }
    return simplify(cells, safe ? 0.62 : R + 0.04);
  }
  function los(a, b, margin) {
    var n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.05);
    for (var i = 0; i <= n; i++) {
      var t = i / n;
      if (clearance(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t) < margin) return false;
    }
    return true;
  }
  function simplify(cells, margin) {
    var out = [cells[0]], i = 0;
    while (i < cells.length - 1) {
      var j = cells.length - 1;
      while (j > i + 1 && !los(cells[i], cells[j], margin)) j--;
      out.push(cells[j]); i = j;
    }
    return out;
  }
  function plan() {
    var mode = $('planner').value;
    if (mode === 'manual') {
      path = [S].concat(manualPts, [G]);
      $('planHint').textContent = T('在地图上点击，依次添加途经点，终点会自动接上。双击地图清空途经点。', 'Click the map to add waypoints in order. The goal is added at the end. Double-click to clear.');
    } else {
      path = astar(mode === 'safe');
      $('planHint').textContent = mode === 'safe'
        ? T('经过货架旁边的格子要多付代价，路线会离货架远一点，也会长一点。', 'Cells next to a shelf cost more, so the route keeps away from shelves and gets a little longer.')
        : T('A* 找到最短的格子路线，再把能直连的拐点拉直。路线会贴着货架拐角走。', 'A* finds the shortest route through the cells, then straightens it where possible. It passes close to shelf corners.');
    }
    drawCar();
  }

  /* ---------- 环境：理想、随机化、真实 ---------- */
  var rng = Math.random;
  var REAL = { vs: 0.8, ws: 0.85, lat: [0.22, 0.28], noise: 0.06, drift: 0.1 };
  function gauss() { var u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function uni(a, b) { return a + (b - a) * rng(); }
  function makeEnv(kind) {
    if (kind === 'sim') return { vs: 1, ws: 1, lat: 0, noise: 0, drift: 0 };
    if (kind === 'rand') {
      var f = +$('rFric').value / 100, nz = +$('rNoise').value;
      return { vs: 1 + uni(-f, f), ws: 1 + uni(-f, f), lat: uni(0, +$('rLat').value / 1000), noise: nz * 0.03, drift: nz * 0.05 };
    }
    // 真实世界：学生看不到的偏差（电机偏弱、转向偏弱、读数晚到约 0.2 秒、传感器噪声、轮子打滑）
    return { vs: REAL.vs * (1 + uni(-0.05, 0.05)), ws: REAL.ws * (1 + uni(-0.05, 0.05)), lat: uni(REAL.lat[0], REAL.lat[1]), noise: REAL.noise, drift: REAL.drift };
  }

  /* ---------- 控制器 ---------- */
  function segInfo(p) {
    var segs = [], acc = 0;
    for (var i = 0; i < p.length - 1; i++) { var L = Math.hypot(p[i + 1].x - p[i].x, p[i + 1].y - p[i].y); segs.push({ a: p[i], b: p[i + 1], s0: acc, L: L }); acc += L; }
    return { segs: segs, total: acc };
  }
  function pointAt(info, s) {
    s = Math.max(0, Math.min(info.total, s));
    for (var i = 0; i < info.segs.length; i++) {
      var g = info.segs[i];
      if (s <= g.s0 + g.L || i === info.segs.length - 1) { var t = g.L ? (s - g.s0) / g.L : 0; return { x: g.a.x + (g.b.x - g.a.x) * t, y: g.a.y + (g.b.y - g.a.y) * t }; }
    }
    return info.segs[info.segs.length - 1].b;
  }
  function project(info, x, y, sMin) {
    var best = { d: 1e9, s: sMin };
    info.segs.forEach(function (g) {
      if (g.s0 + g.L < sMin - 0.5) return;
      var vx = g.b.x - g.a.x, vy = g.b.y - g.a.y, t = g.L ? ((x - g.a.x) * vx + (y - g.a.y) * vy) / (g.L * g.L) : 0;
      t = Math.max(0, Math.min(1, t));
      var px = g.a.x + vx * t, py = g.a.y + vy * t, d = Math.hypot(x - px, y - py);
      if (d < best.d) best = { d: d, s: g.s0 + g.L * t };
    });
    return Math.max(sMin, best.s);
  }
  function wrap(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }

  function simulate(kind) {
    var env = makeEnv(kind), info = segInfo(path);
    var vmax = +$('vmax').value, gain = +$('gain').value, look = +$('look').value, open = $('ctrl').value === 'open';
    var th0 = Math.atan2(path[1].y - path[0].y, path[1].x - path[0].x);
    var st = { x: S.x, y: S.y, th: th0 }, hist = [], traj = [{ x: st.x, y: st.y, th: st.th }], prog = 0, t = 0;
    var W_NOM = 2.5, sched = [];
    if (open) {
      var h = th0;
      info.segs.forEach(function (g) {
        var hd = Math.atan2(g.b.y - g.a.y, g.b.x - g.a.x), turn = wrap(hd - h);
        if (Math.abs(turn) > 1e-3) sched.push({ v: 0, w: Math.sign(turn) * W_NOM, d: Math.abs(turn) / W_NOM });
        sched.push({ v: vmax, w: 0, d: g.L / vmax });
        h = hd;
      });
    }
    var lagN = Math.round(env.lat / DT), result = 'timeout';
    while (t < TMAX) {
      hist.push({ x: st.x, y: st.y, th: st.th });
      var m = hist[Math.max(0, hist.length - 1 - lagN)];
      var mx = m.x + gauss() * env.noise, my = m.y + gauss() * env.noise, mth = m.th + gauss() * env.noise * 0.3;
      var v = 0, w = 0, done = false;
      if (open) {
        var tt = t, k = 0;
        while (k < sched.length && tt > sched[k].d) { tt -= sched[k].d; k++; }
        if (k >= sched.length) done = true;
        else {
          var frac = Math.min(1, (sched[k].d - tt) / DT);  // 一个动作在这一步中途结束时，只执行剩下的那一段，免得转角被时间步截断
          v = sched[k].v * frac; w = sched[k].w * frac;
          if (frac < 1 && k + 1 < sched.length) { v += sched[k + 1].v * (1 - frac); w += sched[k + 1].w * (1 - frac); }
        }
      } else {
        prog = project(info, mx, my, prog);
        var dg = Math.hypot(G.x - mx, G.y - my);
        if (dg < 0.3) done = true;
        else {
          var tg = pointAt(info, prog + look), e = wrap(Math.atan2(tg.y - my, tg.x - mx) - mth);
          w = Math.max(-3.5, Math.min(3.5, gain * e));
          v = vmax * Math.max(0.15, Math.cos(e));
          v = Math.min(v, 0.25 + dg * 1.5);
        }
      }
      if (done) { result = Math.hypot(G.x - st.x, G.y - st.y) < 0.55 ? 'ok' : 'miss'; break; }
      st.th = wrap(st.th + w * env.ws * DT + gauss() * env.drift * Math.sqrt(DT));
      st.x += v * env.vs * Math.cos(st.th) * DT;
      st.y += v * env.vs * Math.sin(st.th) * DT;
      t += DT;
      traj.push({ x: st.x, y: st.y, th: st.th });
      if (clearance(st.x, st.y) < R) { result = 'crash'; break; }
    }
    return { kind: kind, traj: traj, result: result, time: t };
  }

  /* ---------- 绘图 ---------- */
  var cv = $('cv'), cx = cv.getContext('2d');
  function sc() { return cv.width / COLS; }
  function color(kind) { return kind === 'sim' ? css('--accent', '#2f6fdf') : kind === 'rand' ? css('--tone-green', '#3a8f5c') : css('--danger', '#c0392b'); }
  function drawCar(upto) {
    var s = sc();
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.fillStyle = css('--surface', '#fff'); cx.fillRect(0, 0, cv.width, cv.height);
    cx.strokeStyle = css('--border-subtle', '#e5e5e5'); cx.lineWidth = 1;
    for (var x = 0; x <= COLS; x++) { cx.beginPath(); cx.moveTo(x * s, 0); cx.lineTo(x * s, ROWS * s); cx.stroke(); }
    for (var y = 0; y <= ROWS; y++) { cx.beginPath(); cx.moveTo(0, y * s); cx.lineTo(COLS * s, y * s); cx.stroke(); }
    cx.fillStyle = css('--c-wall', '#3a3a3a');
    for (y = 0; y < ROWS; y++) for (x = 0; x < COLS; x++) if (occ[y][x]) cx.fillRect(x * s, y * s, s, s);
    [[S, 'S', css('--c-start', '#3a8f5c')], [G, 'G', css('--c-target', '#d0506e')]].forEach(function (q) {
      cx.fillStyle = q[2]; cx.beginPath(); cx.arc(q[0].x * s, q[0].y * s, s * 0.38, 0, 7); cx.fill();
      cx.fillStyle = '#fff'; cx.font = 'bold ' + Math.round(s * 0.45) + 'px sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.fillText(q[1], q[0].x * s, q[0].y * s + 1);
    });
    cx.strokeStyle = css('--c-path', '#e0a030'); cx.lineWidth = 4; cx.setLineDash([10, 8]);
    cx.beginPath(); path.forEach(function (p, i) { if (i) cx.lineTo(p.x * s, p.y * s); else cx.moveTo(p.x * s, p.y * s); }); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = css('--c-path', '#e0a030');
    path.slice(1, -1).forEach(function (p) { cx.beginPath(); cx.arc(p.x * s, p.y * s, 5, 0, 7); cx.fill(); });
    trails.forEach(function (tr, i) {
      var n = (upto !== undefined && i === trails.length - 1) ? Math.min(upto, tr.traj.length) : tr.traj.length;
      cx.strokeStyle = color(tr.kind); cx.globalAlpha = tr.faint ? 0.35 : 1; cx.lineWidth = tr.faint ? 2 : 3;
      cx.beginPath();
      for (var j = 0; j < n; j++) { var p = tr.traj[j]; if (j) cx.lineTo(p.x * s, p.y * s); else cx.moveTo(p.x * s, p.y * s); }
      cx.stroke(); cx.globalAlpha = 1;
      var last = tr.traj[Math.max(0, n - 1)];
      if (!tr.faint || n === tr.traj.length) {
        if (tr.result === 'crash' && n === tr.traj.length) {
          cx.strokeStyle = color(tr.kind); cx.lineWidth = 3;
          cx.beginPath(); cx.moveTo(last.x * s - 8, last.y * s - 8); cx.lineTo(last.x * s + 8, last.y * s + 8); cx.moveTo(last.x * s + 8, last.y * s - 8); cx.lineTo(last.x * s - 8, last.y * s + 8); cx.stroke();
        }
        if (!tr.faint) {
          cx.fillStyle = color(tr.kind); cx.beginPath(); cx.arc(last.x * s, last.y * s, R * s, 0, 7); cx.fill();
          cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(last.x * s, last.y * s);
          cx.lineTo((last.x + Math.cos(last.th) * R) * s, (last.y + Math.sin(last.th) * R) * s); cx.stroke();
        }
      }
    });
  }
  function resText(r) {
    var m = { ok: T('到达终点', 'reached the goal'), crash: T('撞上了货架', 'hit a shelf'), miss: T('停在了终点外面', 'stopped away from the goal'), timeout: T('超时没到', 'ran out of time') };
    return m[r.result] + (r.result === 'ok' ? T('，用时 ' + r.time.toFixed(1) + ' 秒', ' in ' + r.time.toFixed(1) + ' s') : '');
  }
  function kindName(k) { return k === 'sim' ? T('理想仿真', 'Ideal simulation') : k === 'rand' ? T('随机化仿真', 'Randomised simulation') : T('真实世界', 'Real world'); }
  function runOnce(kind) {
    cancelAnimationFrame(anim);
    var r = simulate(kind);
    trails = trails.filter(function (t) { return !t.faint && t.kind !== kind; });
    trails.push(r);
    var n = 0, step = Math.max(1, Math.round(r.traj.length / 180));
    $('status').textContent = '';
    (function tick() {
      n += step; drawCar(n);
      if (n < r.traj.length) anim = requestAnimationFrame(tick);
      else $('status').textContent = kindName(kind) + T('：', ': ') + resText(r) + '。';
    })();
  }
  function batch() {
    cancelAnimationFrame(anim);
    trails = [];
    var out = {};
    ['sim', 'rand', 'real'].forEach(function (k) {
      var ok = 0, tsum = 0, crash = 0;
      for (var i = 0; i < 20; i++) {
        var r = simulate(k); r.faint = true; trails.push(r);
        if (r.result === 'ok') { ok++; tsum += r.time; } else if (r.result === 'crash') crash++;
      }
      out[k] = { ok: ok, t: ok ? tsum / ok : 0, crash: crash };
    });
    $('sSim').textContent = out.sim.ok + ' / 20'; $('sRand').textContent = out.rand.ok + ' / 20'; $('sReal').textContent = out.real.ok + ' / 20';
    drawCar();
    var msg = T('真实世界 20 次里成功 ' + out.real.ok + ' 次、撞车 ' + out.real.crash + ' 次', 'Real world: ' + out.real.ok + ' of 20 succeeded, ' + out.real.crash + ' crashed');
    if (out.real.ok) msg += T('，成功的平均用时 ' + out.real.t.toFixed(1) + ' 秒', ', average time ' + out.real.t.toFixed(1) + ' s');
    if (out.sim.ok === 20 && out.real.ok < 15) msg += T('。理想仿真里全对，到真实世界却不行，这就是仿真和真实的差距。', '. Perfect in the ideal simulation, poor in the real world: this is the sim-to-real gap.');
    else if (out.real.ok >= 18) msg += T('。这套设置在真实世界里也站得住。', '. These settings hold up in the real world too.');
    else msg += '。';
    $('status').textContent = msg;
  }

  cv.addEventListener('click', function (e) {
    if ($('planner').value !== 'manual') return;
    var r = cv.getBoundingClientRect(), s = sc() * r.width / cv.width;
    manualPts.push({ x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s });
    trails = []; plan();
  });
  cv.addEventListener('dblclick', function () { if ($('planner').value === 'manual') { manualPts = []; trails = []; plan(); } });
  $('map').onchange = loadMap;
  $('planner').onchange = function () { trails = []; plan(); };
  $('runSim').onclick = function () { runOnce('sim'); };
  $('runRand').onclick = function () { runOnce('rand'); };
  $('runReal').onclick = function () { runOnce('real'); };
  $('batch').onclick = batch;
  function labels() {
    $('vmaxV').textContent = (+$('vmax').value).toFixed(1) + T(' 格/秒', ' cells/s');
    $('gainV').textContent = (+$('gain').value).toFixed(1);
    $('lookV').textContent = (+$('look').value).toFixed(1) + T(' 格', ' cells');
    $('rFricV').textContent = '±' + $('rFric').value + '%';
    $('rLatV').textContent = $('rLat').value + T(' 毫秒', ' ms');
    $('rNoiseV').textContent = $('rNoise').value;
    var open = $('ctrl').value === 'open';
    $('gain').disabled = $('look').disabled = open;
  }
  ['vmax', 'gain', 'look', 'rFric', 'rLat', 'rNoise', 'ctrl'].forEach(function (id) { $(id).addEventListener('input', labels); });

  /* ================= 最小物理引擎 ================= */
  var K = 40, M = 1, X0 = 0.25, E0 = 0.5 * K * X0 * X0, GR = 9.8, BR = 0.05, SHELF = 0.8, SH = 0.03, REST = 0.6;
  var P, playing = false, pAnim = null, last = 0, stage = -1, slow = false;
  var STEPS = [
    ['算出受力', 'Compute forces'], ['求加速度', 'Find accelerations'], ['更新速度和位置', 'Update velocity and position'],
    ['检查碰撞', 'Check for collisions'], ['处理碰撞', 'Resolve collisions']
  ];
  function resetPhys() {
    P = { x: X0, v: 0, y: 2.0, vy: 0, t: 0, hist: [100], hit: null, blown: false, info: [] };
    playing = false; $('play').textContent = T('播放', 'Play'); stage = -1;
    $('pStatus').textContent = '';
    drawPhys();
  }
  function physStep() {
    var dt = +$('dt').value / 1000, semi = $('integ').value === 'semi';
    var F = -K * P.x, a = F / M, info = [];
    info.push('F = −k·x = ' + F.toFixed(2) + ' N');
    info.push('a = F / m = ' + a.toFixed(2) + ' m/s²');
    if (semi) { P.v += a * dt; P.x += P.v * dt; } else { P.x += P.v * dt; P.v += a * dt; }
    var y0 = P.y; P.vy -= GR * dt; P.y += P.vy * dt;
    if (!semi) { P.y = y0 + (P.vy + GR * dt) * dt; }
    info.push('v = ' + P.v.toFixed(2) + ' m/s,  x = ' + P.x.toFixed(3) + ' m');
    var top = SHELF + SH / 2, bot = SHELF - SH / 2, over = P.y - BR < top && P.y + BR > bot && P.vy < 0;
    info.push(over ? T('小球和薄板重叠：撞上了', 'ball overlaps the shelf: hit') : T('没有重叠', 'no overlap'));
    if (over) { P.y = top + BR; P.vy = -REST * P.vy; if (P.hit === null) P.hit = true; info.push(T('弹回，速度反向并减小', 'bounce back, slower')); }
    else if (P.y < BR) { P.y = BR; P.vy = -REST * P.vy; if (P.hit === null) P.hit = false; info.push(T('落到地面，弹回', 'hit the floor, bounce')); }
    else info.push(T('不用处理', 'nothing to do'));
    P.t += dt;
    var E = (0.5 * K * P.x * P.x + 0.5 * M * P.v * P.v) / E0 * 100;
    P.hist.push(E); if (P.hist.length > 400) P.hist.shift();
    if (Math.abs(P.x) > 3 || E > 1e5) { P.blown = true; playing = false; $('play').textContent = T('播放', 'Play'); }
    P.info = info;
  }
  var pc = $('pc'), px = pc.getContext('2d');
  function drawPhys() {
    if (!P) return;
    var W = pc.width, H = pc.height;
    px.clearRect(0, 0, W, H); px.fillStyle = css('--surface', '#fff'); px.fillRect(0, 0, W, H);
    var ink = css('--foreground', '#222'), acc = css('--accent', '#2f6fdf'), sub = css('--text-secondary', '#555');
    // 弹簧振子：左半边
    var ax = W * 0.2, ay = 30, restY = 230, ppm = 360;
    var by = restY + Math.max(-3, Math.min(3, P.x)) * ppm;
    px.strokeStyle = ink; px.lineWidth = 3; px.beginPath(); px.moveTo(ax - 60, ay); px.lineTo(ax + 60, ay); px.stroke();
    px.lineWidth = 2; px.beginPath(); px.moveTo(ax, ay);
    var n = 14, len = Math.max(20, Math.min(H - 60, by) - ay - 26);
    for (var i = 1; i <= n; i++) px.lineTo(ax + (i % 2 ? 16 : -16), ay + len * i / (n + 1));
    px.lineTo(ax, ay + len); px.lineTo(ax, Math.min(H - 40, by) - 24); px.stroke();
    px.fillStyle = acc; px.beginPath(); px.arc(ax, Math.min(H - 40, by), 24, 0, 7); px.fill();
    px.setLineDash([6, 6]); px.strokeStyle = sub; px.beginPath(); px.moveTo(ax - 80, restY); px.lineTo(ax + 80, restY); px.stroke(); px.setLineDash([]);
    px.fillStyle = sub; px.font = '20px sans-serif'; px.textAlign = 'left';
    px.fillText(T('平衡位置', 'rest'), ax + 86, restY + 6);
    // 能量曲线
    var cx0 = 40, cy0 = H - 20, cw = W * 0.42, ch = 120;
    px.strokeStyle = css('--border-subtle', '#ddd'); px.lineWidth = 1; px.strokeRect(cx0, cy0 - ch, cw, ch);
    var yOf = function (e) { return cy0 - Math.min(ch, e / 300 * ch); };
    px.setLineDash([4, 4]); px.beginPath(); px.moveTo(cx0, yOf(100)); px.lineTo(cx0 + cw, yOf(100)); px.stroke(); px.setLineDash([]);
    px.strokeStyle = acc; px.lineWidth = 2; px.beginPath();
    P.hist.forEach(function (e, k) { var xx = cx0 + cw * k / 399, yy = yOf(e); if (k) px.lineTo(xx, yy); else px.moveTo(xx, yy); });
    px.stroke();
    px.fillStyle = sub; px.fillText(T('弹簧能量（虚线＝开始时的 100）', 'spring energy (dashed = 100 at start)'), cx0, cy0 - ch - 8);
    // 掉落小球与薄板：右半边
    var gx = W * 0.72, groundY = H - 30, mpp = (groundY - 40) / 2.2, yToPx = function (y) { return groundY - y * mpp; };
    px.strokeStyle = ink; px.lineWidth = 3; px.beginPath(); px.moveTo(W * 0.52, groundY); px.lineTo(W - 20, groundY); px.stroke();
    px.fillStyle = css('--c-wall', '#444'); px.fillRect(gx - 90, yToPx(SHELF + SH / 2), 180, SH * mpp);
    px.fillStyle = sub; px.fillText(T('薄板', 'thin shelf'), gx + 100, yToPx(SHELF) + 6);
    px.fillStyle = css('--danger', '#c0392b'); px.beginPath(); px.arc(gx, yToPx(P.y), Math.max(6, BR * mpp), 0, 7); px.fill();
    // 读数
    $('eNow').textContent = P.blown ? T('炸了', 'blew up') : Math.round(P.hist[P.hist.length - 1]);
    $('tNow').textContent = P.t.toFixed(1) + ' s';
    $('hit').textContent = P.hit === null ? '-' : P.hit ? T('是', 'yes') : T('穿过去了', 'passed through');
    var ul = $('steps'); ul.innerHTML = '';
    STEPS.forEach(function (s, k) {
      var li = document.createElement('li'); li.className = k === stage ? 'on' : '';
      li.textContent = (k + 1) + '. ' + T(s[0], s[1]);
      if (P.info[k] && (slow || !playing)) { var c = document.createElement('code'); c.textContent = P.info[k]; li.appendChild(c); }
      ul.appendChild(li);
    });
    if (P.blown) $('pStatus').textContent = T('能量越积越多，弹簧越弹越远，最后飞出了画面：步子太大，“先更新位置”的算法会把误差一步步放大。', 'Energy keeps growing until the ball flies off: with a large step, the position-first rule amplifies the error at every step.');
    else if (P.hit === false) $('pStatus').textContent = T('一步走得太远，小球上一步还在薄板上方，下一步已经到了薄板下方，“检查碰撞”时两者没有重叠，就穿过去了。仿真里常说的“穿模”就是这样来的。', 'In one step the ball jumps from above the shelf to below it, so no overlap is ever found and it passes through. This is how objects “tunnel” in simulations.');
  }
  function loop(ts) {
    if (!playing) return;
    var dt = +$('dt').value;
    if (ts - last >= dt) { last = ts; physStep(); drawPhys(); }
    pAnim = requestAnimationFrame(loop);
  }
  $('play').onclick = function () {
    if (P.blown) resetPhys();
    playing = !playing; slow = false; stage = -1;
    $('play').textContent = playing ? T('暂停', 'Pause') : T('播放', 'Play');
    if (playing) { last = 0; pAnim = requestAnimationFrame(loop); } else drawPhys();
  };
  $('stepOne').onclick = function () {
    if (P.blown) return;
    playing = false; $('play').textContent = T('播放', 'Play'); slow = true;
    physStep();
    var k = 0;
    (function next() { stage = k; drawPhys(); k++; if (k < STEPS.length) setTimeout(next, 450); })();
  };
  $('resetP').onclick = resetPhys;
  $('dt').oninput = function () { $('dtV').textContent = $('dt').value + T(' 毫秒', ' ms'); };
  $('integ').onchange = resetPhys;

  if (window.TOOL && TOOL.onLang) TOOL.onLang(function () { labels(); plan(); drawPhys(); });
  window.SIM2REAL = { simulate: simulate, path: function () { return path; }, REAL: REAL };  // 供调试
  labels(); loadMap(); $('dt').oninput(); resetPhys();
})();
