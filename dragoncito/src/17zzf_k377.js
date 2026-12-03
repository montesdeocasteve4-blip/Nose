  // ===== Planeta K377 (the third incursion): a living town on a far planet. A teenager counts stolen money and is the anomaly: a speedster. He is far too fast for you until you stop holding back: then the whole world slows down and the fight is between two runners =====
  function k3Hit(mul, x, y) { return incAnomHit(mul, x, y); }
  function incSpeedMul() { const I = city && city.inc; return I && I.speedK ? I.speedK : 1; } // (while you run at the speed of the speedster, you move faster)
  // ---------- the town (painted once) ----------
  function incPaintK3(m) {
    const y0 = 80 * 32, W0 = INC_C * 32;
    const sky = m.createLinearGradient(0, y0, 0, y0 + 6 * 32); sky.addColorStop(0, '#ffb86a'); sky.addColorStop(.5, '#e86a9a'); sky.addColorStop(1, '#6a4ab0'); m.fillStyle = sky; m.fillRect(0, y0, W0, 6 * 32);
    m.fillStyle = 'rgba(255,240,200,.85)'; m.beginPath(); m.arc(W0 * .2, y0 + 56, 30, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,200,140,.5)'; m.beginPath(); m.arc(W0 * .75, y0 + 40, 18, 0, 6.3); m.fill();
    for (let i = 0; i < 7; i++) { const bx = 14 + i * 110 + hash(i, 5) * 20, bw = 70 + hash(i, 6) * 30, bh = 46 + hash(i, 7) * 50, by = y0 + 6 * 32 - bh; // mushroom-shaped houses
      m.fillStyle = `rgb(${90 + hash(i, 8) * 60},${50 + hash(i, 9) * 50},${110 + hash(i, 10) * 60})`; m.beginPath(); m.ellipse(bx + bw / 2, by + 14, bw / 2, 22, 0, Math.PI, 0); m.fill(); m.fillRect(bx + bw * .2, by + 12, bw * .6, bh - 12); m.fillStyle = 'rgba(255,230,140,.9)'; for (let k = 0; k < 3; k++) if (hash(i, 20 + k) > .35) m.fillRect(bx + bw * .28 + k * bw * .2, by + 22 + hash(i, 30 + k) * 14, 8, 10); }
    m.fillStyle = '#3a2a58'; m.fillRect(0, y0 + 6 * 32 - 6, W0, 6);
    for (let y = INC_K3Y0 - 2; y < INC_K3Y1; y++) for (let x = 2; x < INC_C - 2; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 61, y + 17); let col;
      const plaza = Math.hypot((x + .5 - 12) / 7.5, (y + .5 - 95) / 8.5) < 1, path = (x >= 11 && x <= 12 && y < 90) || (y >= 92 && y <= 93 && (x < 8 || x > 16)) && false;
      if (y < INC_K3Y0) { m.fillStyle = '#4a3a6a'; m.fillRect(px, py, 32, 32); m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px, py + 30, 32, 2); continue; }
      if (plaza || path) { const b = 168 + r * 22; col = `rgb(${b},${b - 24},${b - 62})`; m.fillStyle = col; m.fillRect(px, py, 32, 32); m.strokeStyle = 'rgba(90,60,30,.35)'; m.lineWidth = 1; m.strokeRect(px + .5 + (y % 2 ? 8 : 0), py + .5, 15, 15); m.strokeRect(px + 16.5 + (y % 2 ? 8 : 0), py + 16.5, 15, 15); }
      else { m.fillStyle = `rgb(${64 + r * 20},${138 + r * 26},${96 + r * 16})`; m.fillRect(px, py, 32, 32); if (r > .7) { m.fillStyle = 'rgba(30,100,50,.5)'; m.fillRect(px + r * 20, py + 6 + r * 12, 2, 5); m.fillRect(px + r * 20 + 3, py + 8 + r * 12, 2, 4); } if (r < .08) { m.fillStyle = r < .04 ? '#ff7ac8' : '#ffe86a'; m.beginPath(); m.arc(px + 10 + r * 100, py + 12, 2.4, 0, 6.3); m.fill(); } }
    }
    for (const [sx, sy, sw] of [[4, 86, 3], [17, 86, 3]]) { const px = sx * 32, py = sy * 32 + 6; m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(px + 4, py + 40, sw * 32, 14); m.fillStyle = '#6a4a2a'; m.fillRect(px, py + 18, sw * 32, 40); m.fillStyle = '#8a6a3a'; m.fillRect(px, py + 18, sw * 32, 8); for (let i = 0; i < sw * 4; i++) { m.fillStyle = i % 2 ? '#e8504a' : '#f4e8d0'; m.beginPath(); m.moveTo(px + i * 8, py - 10); m.lineTo(px + i * 8 + 8, py - 10); m.lineTo(px + i * 8 + 10, py + 18); m.lineTo(px + i * 8 - 2, py + 18); m.fill(); } for (let i = 0; i < sw * 3; i++) { m.fillStyle = ['#ff9a3a', '#7aff9a', '#ff7ac8'][i % 3]; m.beginPath(); m.arc(px + 8 + i * 11, py + 22, 4, 0, 6.3); m.fill(); } }
    { const fx = 9 * 32, fy = 99 * 32; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(fx + 3, fy + 8, 44, 34, 0, 0, 6.3); m.fill(); m.fillStyle = '#c8c4b8'; m.strokeStyle = '#6a6458'; m.lineWidth = 3; m.beginPath(); m.ellipse(fx, fy, 40, 32, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#5ab8e8'; m.beginPath(); m.ellipse(fx, fy, 31, 24, 0, 0, 6.3); m.fill(); m.fillStyle = '#d8d4c8'; m.fillRect(fx - 4, fy - 14, 8, 16); }
    for (const [tx, ty, tw, th] of INC_K3SOLID) if (tx === 2 || tx === 20) { m.fillStyle = 'rgba(0,0,0,.28)'; m.beginPath(); m.ellipse((tx + tw / 2) * 32 + 4, (ty + th) * 32 - 6, 46, 14, 0, 0, 6.3); m.fill(); }
    const eg = (x0, y0, x1, y1, a0, b0, a1, b1) => { const g = m.createLinearGradient(a0, b0, a1, b1); g.addColorStop(0, 'rgba(10,6,24,.7)'); g.addColorStop(1, 'rgba(10,6,24,0)'); m.fillStyle = g; m.fillRect(x0, y0, x1 - x0, y1 - y0); };
    eg(64, INC_K3Y1 * 32 - 70, W0 - 64, INC_K3Y1 * 32, 0, INC_K3Y1 * 32, 0, INC_K3Y1 * 32 - 70);
  }
  // ---------- people: townsfolk of the planet (simple figures: they have their own colours, antennae, ears...) ----------
  function k3Person(x, y, t, o) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1.2, 1.2); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 10, 7, 2.4, 0, 0, 6.3); ctx.fill();
    const f = o.face || 1, mv = !!o.mv, step = mv ? Math.sin(t * 9) * 2 : 0; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(10,6,24,.85)'; ctx.lineWidth = 1;
    ctx.fillStyle = o.pants || '#3a3a5a'; ctx.fillRect(-3 + step, 4, 3, 6); ctx.fillRect(.4 - step, 4, 3, 6);
    ctx.fillStyle = o.col || '#e8704a'; ctx.beginPath(); ctx.roundRect(-5, -5, 10, 11, 3); ctx.fill(); ctx.stroke();
    if (o.arm) { ctx.strokeStyle = o.col || '#e8704a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(3, -3); ctx.lineTo(7, -6 + Math.sin(t * 5) * 3); ctx.stroke(); ctx.strokeStyle = 'rgba(10,6,24,.85)'; ctx.lineWidth = 1; }
    ctx.fillStyle = o.skin || '#e8b890'; ctx.beginPath(); ctx.arc(0, -9, 4.6, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6a3a8a'; ctx.beginPath(); ctx.arc(0, -10, 5, Math.PI, 0); ctx.fill(); ctx.fillRect(-6, -10, 12, 1.6); ctx.fillRect(-5.6, -10, 2.4, 4); // purple hair, and antennae with a little light on each
    ctx.strokeStyle = '#6a3a8a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-1.5, -14); ctx.lineTo(-3.4, -19); ctx.moveTo(1.5, -14); ctx.lineTo(3.4, -19); ctx.stroke(); ctx.fillStyle = '#ffe86a'; ctx.beginPath(); ctx.arc(-3.4, -19, 1.4, 0, 6.3); ctx.arc(3.4, -19, 1.4, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#10101c'; ctx.fillRect(1.4, -9.6, 1.2, 1.4);
    ctx.restore();
  }
  const K3_FOLK = [[8, 90, '#e8704a', '#a8d8a0', 'ant'], [15, 92, '#4a8ae8', '#e8b890', 'hat'], [10, 100, '#e8c84a', '#c8a0e8', 'ear'], [16, 99, '#8a4ae8', '#e0a878', 'ant'], [7, 94, '#4ae8a8', '#f0c8a2', 'hat'], [14, 103, '#e84a8a', '#a0d0e8', 'ear'], [11, 88, '#e8884a', '#e8b890', 'hat']];
  // ---------- the teenager: a hooded boy with a cap on backwards and glowing sneakers ----------
  function k3BoyFig(x, y, t, o) { // o: { face, pose: 'count' | 'sit' | 'stand' | 'run' | 'lie' | 'shock' | 'scared', alpha, run }
    const f = o.face || 1, pose = o.pose || 'stand', run = pose === 'run';
    ctx.save(); ctx.translate(x, y); ctx.scale(1.3, 1.3); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 10, 8, 2.6, 0, 0, 6.3); ctx.fill();
    if (o.alpha !== undefined) ctx.globalAlpha = o.alpha;
    if (pose === 'lie') { ctx.rotate(1.45 * f); ctx.translate(0, 4); } else if (pose === 'shock') ctx.translate(Math.sin(t * 60) * 1.4, 0);
    ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#0a0a18'; ctx.lineWidth = 1;
    if (run) ctx.rotate(.28);
    const sit = pose === 'sit' || pose === 'count', ph = run ? t * 26 : t * 7, st = run ? Math.sin(ph) * 5 : pose === 'stand' || pose === 'scared' ? 0 : 0;
    if (sit) { ctx.fillStyle = '#2a3a6a'; ctx.fillRect(-4, 4, 9, 3); ctx.fillRect(3, 4, 3, 7); ctx.fillStyle = '#f4f4f8'; ctx.fillRect(3, 10, 5, 3); ctx.fillStyle = '#5affea'; ctx.fillRect(3, 12.6, 5, 1.2); }
    else { ctx.fillStyle = '#2a3a6a'; ctx.fillRect(-3.4 + st, 4, 3.2, 6); ctx.fillRect(.4 - st, 4, 3.2, 6); ctx.fillStyle = '#f4f4f8'; ctx.fillRect(-4 + st, 9, 4.4, 2.6); ctx.fillRect(.2 - st, 9, 4.4, 2.6); ctx.fillStyle = '#5affea'; ctx.fillRect(-4 + st, 11, 4.4, 1.2); ctx.fillRect(.2 - st, 11, 4.4, 1.2); }
    ctx.fillStyle = '#e8702a'; ctx.beginPath(); ctx.roundRect(-5.6, -5.4, 11.2, 11, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c85a1a'; ctx.fillRect(-3, 1.4, 6, 3); ctx.fillStyle = '#ffd04a'; ctx.beginPath(); ctx.arc(0, -3.6, 1.1, 0, 6.3); ctx.fill();
    if (!o.nohood) { ctx.fillStyle = '#c85a1a'; ctx.beginPath(); ctx.arc(-3.4, -6, 3, 0, 6.3); ctx.fill(); } /* the hood down (not in the cell) */
    const arm = (ax, ay, bx, by) => { ctx.strokeStyle = '#e8702a'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.fillStyle = '#e0a878'; ctx.beginPath(); ctx.arc(bx, by, 1.6, 0, 6.3); ctx.fill(); };
    if (pose === 'count') { const k = Math.sin(t * 14) * 1.2; arm(3, -3, 6, 1 + k); arm(-3, -3, 3, 1 - k); ctx.fillStyle = '#6ad47a'; ctx.strokeStyle = '#1a5a2a'; ctx.lineWidth = .6; for (let i = 0; i < 3; i++) { ctx.fillRect(3 + i * 1.4, -1 - i * .8 + k, 6, 3); ctx.strokeRect(3 + i * 1.4, -1 - i * .8 + k, 6, 3); } }
    else if (run) { arm(-3, -2, -9, 3 + Math.sin(ph) * 2); arm(3, -2, -7, 0 - Math.sin(ph) * 2); }
    else if (pose === 'scared') { arm(3, -3, 8, -9); arm(-3, -3, -8, -9); }
    else if (pose === 'stand') { arm(3, -3, 6, 2); arm(-3, -3, -6, 2); ctx.fillStyle = '#6ad47a'; ctx.fillRect(5, 1, 6, 3); }
    else { arm(3, -3, 5, 3); arm(-3, -3, -5, 3); }
    ctx.fillStyle = '#e0a878'; ctx.beginPath(); ctx.arc(0, -9.6, 4.6, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#0a0a18'; ctx.stroke();
    ctx.fillStyle = '#1a2a5a'; ctx.beginPath(); ctx.arc(-.6, -10.6, 4.9, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.fillRect(-5, -10.6, 3.6, 1.8); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(-4.6, -11.2, 2, 1); // the cap on backwards
    ctx.fillStyle = '#1b1b1b'; if (pose === 'scared') { ctx.beginPath(); ctx.arc(2, -9.6, 1.3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(2, -9.6, .6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.6, -6.6, 1.6, 1.8); } else { ctx.fillRect(1.6, -10, 1.2, 1.6); if (pose !== 'lie' && pose !== 'shock') { ctx.fillStyle = '#a0522a'; ctx.fillRect(2.4, -6.8, 2, .8); } }
    ctx.restore();
  }
  function k3BoySpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(60, Math.round(bossPool(100, 34)));
    Object.assign(h, { dmgK: 1.25, k3boy: true, mini: true, title: ' ', r: 10, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, ws: 'count', cd: 1, A: null, last: '', ai: k3BoyAI, drawFn: k3BoyDraw, onKill: k3BoyKill, dyT: 0, hist: [], spd: 0, go: null, phB: false, aT: 0, ang: 0, dir: 1, untouchable: true, watcher: true, tired: 0, hx: x, hy: y });
    city.inc.an = h; return h;
  }
  function k3Step(h, tx, ty, sp, dt) { const ex = tx - h.x, ey = ty - h.y, ed = Math.hypot(ex, ey); if (ed < 1) return 0; const m = Math.min(ed, sp * dt), nx = h.x + ex / ed * m, ny = h.y + ey / ed * m; let moved = false; for (const [qx, qy] of [[nx, ny], [nx, h.y], [h.x, ny]]) { const c = incClamp(qx, qy); if (!solidAt(c[0], c[1])) { h.x = c[0]; h.y = c[1]; moved = true; break; } } h.stuck = moved ? 0 : (h.stuck || 0) + dt; if (Math.abs(ex) > 3) h.face = ex < 0 ? -1 : 1; return ed - m; } // (it slides along obstacles; if it cannot move at all, h.stuck counts)
  function k3BoyAI(h, dt) {
    const I = city && city.inc; if (!I || !I.k3) return; const d = dragon, px = h.x, py = h.y; h.t += dt; h.vx = h.vy = 0;
    if (h.dying) { h.hp = 1; h.dyT += dt; return; }
    if (h.ws === 'count' || h.ws === 'stand' || h.ws === 'scared') { if (h.ws !== 'count') h.face = d.x < h.x ? -1 : 1; }
    else if (h.ws === 'alert') h.face = d.x < h.x ? -1 : 1;
    else if (h.ws === 'go') { const g = h.go, left = k3Step(h, g.x, g.y, g.sp, dt); if (h.stuck > .4) { h.x = g.x; h.y = g.y; h.stuck = 0; } if (left < 3 || (h.x === g.x && h.y === g.y)) { h.ws = g.ws || 'stand'; h.go = null; if (g.cb) g.cb(); } }
    else if (h.ws === 'fight') {
      if (h.phB) { h.bT = (h.bT || 0) + dt; if (h.bT > 4.5 && !h.said) { h.said = true; incLine(h, '¡Está igualando mi velocidad!', false); } }
      const B = h.phB, A = h.A, hit = (m, x, y) => k3Hit(m * (B ? 1 : .55), x, y); h.untouchable = h.watcher = !B; if (!B) h.aT += dt;
      if (h.stuck > .3) { h.stuck = 0; h.A = null; h.cd = .25; h.dir *= -1; h.ang += 1.6; } /* (blocked by the fountain or a tree: it gives up that move) */
      if (h.tired > 0) { h.tired -= dt; h.face = d.x < h.x ? -1 : 1; }
      else if (!A) {
        h.ang += (B ? 4.2 : 8.5) * dt * h.dir; const r = B ? 150 : 135; k3Step(h, d.x + Math.cos(h.ang) * r, d.y + Math.sin(h.ang) * r * .8, B ? 430 : 900, dt); h.face = d.x < h.x ? -1 : 1;
        if (!B && h.aT > 10 && !d.dead) { h.ws = 'wait'; k3Taunt2(); }
        else { h.cd -= dt; if (h.cd <= 0 && !d.dead) { const o = ['dash', 'combo', 'dive'].filter(k => k !== h.last), k = o[Math.floor(Math.random() * o.length)]; h.last = k; h.A = { k, s: 0, t: 0, n: 0, dir: [d.x - h.x, d.y - h.y], hit: false }; if (B) incSnd('warn'); } }
      } else {
        A.t += dt; const t = A.t, done = (rest) => { h.A = null; h.cd = B ? 1.1 + Math.random() * .7 : .7 + Math.random() * .5; h.tired = rest || 0; h.dir = Math.random() < .5 ? 1 : -1; };
        if (A.k === 'dash') {
          if (A.s === 0) { if (t < (B ? .35 : .2)) A.dir = [d.x - h.x, d.y - h.y]; const L = Math.hypot(A.dir[0], A.dir[1]) || 1; A.u = [A.dir[0] / L, A.dir[1] / L]; A.rem = L + 150; h.face = A.u[0] < 0 ? -1 : 1; if (t >= (B ? .5 : .28)) { A.s = 1; A.t = 0; if (I.k3) I.k3.rings.push({ x: h.x, y: h.y, t: 0, c: '255,200,120' }); incSnd('stop'); } }
          else if (A.s === 1) { const sp = B ? 820 : 1250, m = Math.min(A.rem, sp * dt), c = incClamp(h.x + A.u[0] * m, h.y + A.u[1] * m); if (solidAt(c[0], c[1]) || m <= 0) A.rem = 0; else { h.x = c[0]; h.y = c[1]; A.rem -= m; } if (!A.hit && Math.hypot(d.x - h.x, d.y - h.y) < 26) { A.hit = hit(1.0, h.x, h.y); } if (A.rem <= 0) done(B ? .6 : .05); }
        } else if (A.k === 'combo') {
          if (A.s === 0) { const side = d.x < h.x ? 1 : -1, left = k3Step(h, d.x + side * 44, d.y, B ? 520 : 1100, dt); if (left < 6) { A.s = 1; A.t = 0; A.n = 0; } }
          else if (A.s === 1) { h.face = d.x < h.x ? -1 : 1; if (t >= (B ? .24 : .16)) { A.t = 0; A.n++; h.swing = .12; incSnd('stop'); if (Math.hypot(d.x - h.x, d.y - h.y) < 54) hit(.5, h.x, h.y); if (A.n >= 3) done(B ? .35 : 0); } }
        } else if (A.k === 'dive') {
          if (A.s === 0) { A.m = A.m || { x: d.x, y: d.y }; h.ang += (B ? 5 : 9) * dt * h.dir; k3Step(h, A.m.x + Math.cos(h.ang) * 130, A.m.y + Math.sin(h.ang) * 100, B ? 430 : 900, dt); if (t >= (B ? .65 : .4)) { A.s = 1; A.t = 0; } }
          else if (A.s === 1) { const left = k3Step(h, A.m.x, A.m.y, B ? 880 : 1300, dt); if (left < 8 || t > 1) { A.s = 2; A.t = 0; shake = Math.max(shake, .3); incSnd('stop'); if (Math.hypot(d.x - A.m.x, d.y - A.m.y) < 46) hit(1.1, A.m.x, A.m.y); } }
          else if (A.s === 2 && t >= .15) done(B ? .6 : .05);
        }
      }
    }
    if (h.swing > 0) h.swing -= dt;
    h.spd = Math.hypot(h.x - px, h.y - py) / Math.max(dt, .001); h.hist.push([h.x, h.y, h.spd]); if (h.hist.length > 8) h.hist.shift();
  }
  function k3BoyKill(h) { const I = city.inc; if (h.dying) return true; h.dying = true; h.dyT = 0; h.hp = 1; h.A = null; I.fight3 = false; I.k3.wsT = 1; I.speedK = 1; incSnd('glitch'); shake = Math.max(shake, .8); k3Win(); return true; }
  function k3BoyDraw(h) {
    const I = city && city.inc, K = I && I.k3; if (!K) return; const t = h.t || 0, fast = h.spd > 300;
    if (fast) { // very fast, but never a teleport: a smear of the path and afterimages behind him
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = h.hist.length - 2; i >= 0; i--) { const a = h.hist[i], b = h.hist[i + 1]; ctx.strokeStyle = `rgba(255,170,60,${.08 + i / h.hist.length * .35})`; ctx.lineWidth = 8 + i; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1] - 4); ctx.lineTo(b[0], b[1] - 4); ctx.stroke(); } ctx.restore();
      for (let i = 0; i < h.hist.length - 1; i += 2) { const a = h.hist[i]; ctx.save(); ctx.globalAlpha = .12 + i / h.hist.length * .22; k3BoyFig(a[0], a[1], t, { face: h.face, pose: 'run' }); ctx.restore(); }
    }
    if (h.ws === 'count') { ctx.fillStyle = '#7a5230'; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(h.x - 17, h.y + 2, 34, 16, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#16161e'; ctx.beginPath(); ctx.roundRect(h.x + 18, h.y + 4, 22, 14, 5); ctx.fill(); ctx.fillStyle = '#6ad47a'; for (let i = 0; i < 4; i++) ctx.fillRect(h.x + 21 + i * 4, h.y + 1 - (i % 2) * 2, 3, 5); ctx.fillStyle = '#e8ffe8'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.fillText('$', h.x + 29, h.y + 14); }
    const pose = h.dying ? 'lie' : h.ws === 'count' ? 'count' : (h.ws === 'scared' || (h.phB && h.tired > 0 && (h.bT || 0) < 1.2)) ? 'scared' : fast || (h.ws === 'go') ? 'run' : h.ws === 'fight' && h.spd > 120 ? 'run' : 'stand';
    ctx.save(); const cap = h.capK === undefined ? 1 : h.capK; if (cap < .03) { ctx.restore(); return; } if (h.capK !== undefined) { ctx.translate(h.x, h.y); ctx.rotate(h.capA || 0); ctx.scale(cap, cap); ctx.translate(-h.x, -h.y); }
    k3BoyFig(h.x, h.y + (h.ws === 'count' ? -2 : 0), t, { face: h.face, pose, alpha: h.dying ? .9 : undefined }); ctx.restore();
    if (h.ws === 'alert' || (h.ws === 'fight' && h.A && h.A.s === 0)) { ctx.fillStyle = '#ff5a4a'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 26); }
    if (h.swing > 0) { ctx.save(); ctx.strokeStyle = 'rgba(255,240,200,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(h.x + h.face * 16, h.y - 4, 12, -1, 1); ctx.stroke(); ctx.restore(); }
    if (I.fight3 && !h.dying) {
      const k = Math.max(0, h.hp / h.maxHp), A = h.A; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 22, h.y - 36, 44, 5); ctx.fillStyle = h.phB ? '#ffb04a' : '#8a8a9a'; ctx.fillRect(h.x - 21, h.y - 35, 42 * k, 3); ctx.restore();
      if (A && A.s === 0) { ctx.save(); ctx.fillStyle = 'rgba(255,60,60,.25)'; ctx.strokeStyle = 'rgba(255,90,90,.85)'; ctx.lineWidth = 1.4; if (A.k === 'dash' && A.u) { ctx.translate(h.x, h.y); ctx.rotate(Math.atan2(A.u[1], A.u[0])); ctx.fillRect(0, -16, Math.min(A.rem || 0, 460), 32); ctx.strokeRect(0, -16, Math.min(A.rem || 0, 460), 32); } else if (A.k === 'dive' && A.m) { ctx.beginPath(); ctx.ellipse(A.m.x, A.m.y + 8, 46, 21, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    }
  }
  // ---------- scenes ----------
  function incStartK3() {
    const I = city.inc, K = INC_K3; I.ph = 'k3a'; I.mode = 'k377'; I.titleTxt = 'PLANETA K377'; I.speedK = 1;
    I.k3 = { wt: 0, ws: 1, wsT: 1, un: null, flash: 0, rings: [], dust: [], tr: [], dh: [], motes: Array.from({ length: 70 }, (_, i) => [70 + hash(i, 1) * 620, 87 * 32 + hash(i, 2) * 18 * 32, hash(i, 3) * 6.3]), tick: 0, lx: null, ppl: K3_FOLK.map(([tx, ty, col, skin, kind], i) => ({ x: tx * 32, y: ty * 32, tx: tx * 32, ty: ty * 32, col, skin, kind, face: 1, w: Math.random() * 3, mv: false, t: i * 2 })), ring: 0 };
    dragon.hidden = true; dragon.x = K.x; dragon.y = K.y + 170; I.fade = 1; I.fadeTo = 0; I.flash = 0; cine = { t: 0, x: K.x, y: K.y - 50, len: 99999 };
    const boy = k3BoySpawn(K.x + 56, K.y - 150), Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.4, () => { incPort([K.x, K.y + 190], 0); incSnd('open'); shake = Math.max(shake, .3); });
    W(.5, () => { dragon.hidden = false; dragon.fadeIn = 0; dragon.x = K.x; dragon.y = K.y + 190; incWalkDragon(K.x - 28, K.y + 70, 70); });
    W(.5, () => { const h = incSpawn(K.x, K.y + 190, false, K.x + 32, K.y + 74, 'ready', 12); h.inEm = 0; I.esc = h; });
    ln(() => boy, 'Cien... doscientos... ¡Esto sí que es un buen botín!', false, .8);
    W(1.2, () => { boy.ws = 'alert'; incSnd('warn'); });
    W(1.6, () => { const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = boy; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(3.2, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.esc.dev = false; });
    W(.15, () => { boy.ws = 'go'; boy.go = { x: I.esc.x + 38, y: I.esc.y + 6, sp: 1700, ws: 'stand', cb: incResume }; incSnd('stop'); });
    W(1e9, () => {});
    ln(() => boy, '¿Ustedes otra vez? Su grupo lleva años siguiéndome y nunca se rinden. ¡Qué patéticos!', false, .7);
    W(.15, () => { boy.ws = 'go'; boy.go = { x: dragon.x + 70, y: dragon.y - 8, sp: 1700, ws: 'stand', cb: incResume }; incSnd('stop'); });
    W(1e9, () => {});
    ln(() => boy, '¿Y esto qué es? ¿Un dragón panzón? Jamás imaginé que usarían algo así.', false, .8);
    W(.3, () => { I.bub = null; cine = null; I.fight3 = true; I.ph = 'k3fightA'; boy.ws = 'fight'; boy.phB = false; boy.aT = 0; boy.cd = .8; incGo(boy); });
    incQueue(Q);
  }
  function k3Taunt2() { // second taunt, then you stop holding back
    const I = city.inc, d = dragon, boy = I.an, K = I.k3; cine = { t: 0, x: d.x, y: d.y - 30, len: 99999 }; I.ph = 'k3taunt'; I.fight3 = false; I.bub = null;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    W(.1, () => { boy.ws = 'go'; boy.A = null; boy.go = { x: d.x + 74, y: d.y - 6, sp: 1700, ws: 'stand', cb: incResume }; });
    W(1e9, () => {});
    ln(() => boy, 'Oye, deberías bajarle a los bocadillos... estás gordo.', false, .9);
    W(.2, () => { K.un = { t: 0 }; incSnd('stop'); }); // (the dragon stops holding back: aura, a shock wave, and the world slows down)
    W(1.3, () => { boy.ws = 'scared'; });
    W(1.9, () => { I.bub = null; cine = null; I.fight3 = true; I.ph = 'k3fightB'; boy.ws = 'fight'; boy.phB = true; boy.bT = 0; boy.said = false; boy.cd = 1.3; boy.A = null; boy.tired = 1.0; boy.untouchable = boy.watcher = false; incGo(boy); }); /* (he stands frozen with fear for a moment; the fight resumes and he says it a few seconds later) */
    incQueue(Q);
  }
  function k3Win() {
    const I = city.inc, d = dragon; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.ph = 'k3win'; I.bul.length = 0; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(1.0, () => { incCapStart(I.an, I.esc, 'k377', incResume); });
    W(1e9, () => {});
    W(.3, () => { incLine(I.esc, 'Capturado. Buen trabajo, dragón. Volvamos a la base.', false); });
    W(3.4, () => { I.bub = null; const q = incClamp(d.x, d.y + 110); INC_AGENT[0] = q[0]; INC_AGENT[1] = q[1]; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { I.esc.pi = 12; I.esc.ws = 'leave'; I.leaving = true; I.dgo = true; });
    incQueue(Q);
  }
  // ---------- the living world (slowed down when you stop holding back) ----------
  function k3Update(dt) {
    const I = city.inc, K = I.k3, d = dragon; K.ws += (K.wsT - K.ws) * Math.min(1, dt * 3); const dw = dt * K.ws; K.wt += dw;
    if (K.flash > 0) K.flash -= dt * 1.5;
    for (const p of K.ppl) { p.t += dw; p.mv = false; p.w -= dw; if (p.w <= 0) { p.tx = (6 + Math.random() * 11) * 32; p.ty = (88 + Math.random() * 16) * 32; p.w = 3 + Math.random() * 4; } const ex = p.tx - p.x, ey = p.ty - p.y, ed = Math.hypot(ex, ey); if (ed > 4 && !solidAt(p.x + ex / ed * 6, p.y + ey / ed * 6)) { p.x += ex / ed * 24 * dw; p.y += ey / ed * 24 * dw; p.face = ex < 0 ? -1 : 1; p.mv = true; } else p.w = Math.min(p.w, .1); }
    if (K.un) { const U = K.un; U.t += dt; d.vx = d.vy = 0; shake = Math.max(shake, Math.min(.6, U.t * .3)); if (U.t >= 1.2 && !U.go) { U.go = true; K.wsT = .1; I.speedK = 1.7; K.flash = 1; K.ring = 0; shake = 1; incSnd('glitch'); } if (U.go) K.ring += dt; if (U.t > 3.1) K.un = null; }
    const fast = I.speedK > 1 && !I.an.dying;
    if (fast) { // the runners: dust at their feet, a trail on the ground, afterimages of you and ripples through the slowed world
      K.tick += dt; const sp = Math.hypot(d.vx, d.vy), b = I.an;
      if (sp > 50) { if (K.tick > .03) { K.dust.push({ x: d.x - d.vx * .02 + (Math.random() - .5) * 8, y: d.y + 9, vx: -d.vx * .1 + (Math.random() - .5) * 20, vy: -10 - Math.random() * 14, t: 0, max: .5 + Math.random() * .3, r: 3 + Math.random() * 3 }); } K.dh.push([d.x, d.y]); if (K.dh.length > 9) K.dh.shift(); if (K.lx) K.tr.push({ x0: K.lx[0], y0: K.lx[1], x1: d.x, y1: d.y, t: 0, c: '120,230,255' }); K.lx = [d.x, d.y]; } else { if (K.dh.length) K.dh.shift(); K.lx = null; }
      if (b && b.spd > 150 && K.tick > .03) { K.dust.push({ x: b.x + (Math.random() - .5) * 8, y: b.y + 9, vx: (Math.random() - .5) * 30, vy: -8 - Math.random() * 14, t: 0, max: .5, r: 3 + Math.random() * 3 }); const h = b.hist; if (h.length > 1) K.tr.push({ x0: h[h.length - 2][0], y0: h[h.length - 2][1], x1: b.x, y1: b.y, t: 0, c: '255,170,70' }); }
      if (K.tick > .03) K.tick = 0; if (K.tr.length > 90) K.tr.splice(0, K.tr.length - 90);
      K.rt = (K.rt || 0) - dt; if (K.rt <= 0 && K.ws < .5) { K.rt = .9; K.rings.push({ x: d.x, y: d.y + 6, t: 0, c: '150,220,255', big: 1 }); }
      shake = Math.max(shake, .05);
    } else { K.dh.length = 0; K.lx = null; }
    for (let i = K.dust.length - 1; i >= 0; i--) { const q = K.dust[i]; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.t > q.max) K.dust.splice(i, 1); }
    for (let i = K.tr.length - 1; i >= 0; i--) { K.tr[i].t += dt; if (K.tr[i].t > .7) K.tr.splice(i, 1); }
    for (let i = K.rings.length - 1; i >= 0; i--) { K.rings[i].t += dt; if (K.rings[i].t > (K.rings[i].big ? 1.6 : .6)) K.rings.splice(i, 1); }
  }
  function k3Ground(time) {
    const I = city && city.inc, K = I && I.k3; if (!K) return; const wt = K.wt;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (const q of K.tr) { ctx.strokeStyle = `rgba(${q.c},${Math.max(0, .5 - q.t / .7 * .5)})`; ctx.lineWidth = 7 * (1 - q.t / .9); ctx.beginPath(); ctx.moveTo(q.x0, q.y0 + 8); ctx.lineTo(q.x1, q.y1 + 8); ctx.stroke(); } ctx.restore();
    for (const [tx, ty, tw, th] of INC_K3SOLID) if (tx === 2 || tx === 20) { const cx = (tx + tw / 2) * 32, cy = (ty + th) * 32 - 8, sw = Math.sin(wt * 1.2 + tx + ty) * 3; ctx.fillStyle = '#5a3a24'; ctx.fillRect(cx - 5, cy - 34, 10, 36); for (const [ox, oy, r, c] of [[0, -58, 40, '#2a8a6a'], [-22, -44, 28, '#3aa07a'], [22, -42, 30, '#2a9a7a'], [4, -72, 26, '#4ab88a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + ox + sw * (-oy / 70), cy + oy, r, 0, 6.3); ctx.fill(); } for (let i = 0; i < 5; i++) { const bx = cx + Math.cos(i * 1.7) * 30 + sw, by = cy - 52 + Math.sin(i * 2.3) * 22, p = .6 + .4 * Math.sin(wt * 2 + i); ctx.fillStyle = `rgba(150,240,255,${p})`; ctx.beginPath(); ctx.arc(bx, by, 3, 0, 6.3); ctx.fill(); } }
    { const fx = 9 * 32, fy = 99 * 32; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const ph = (wt * 1.4 + i / 9) % 1, ang = i * 0.7 + Math.sin(i) * .3, r = 22 * ph; ctx.fillStyle = `rgba(200,240,255,${1 - ph})`; ctx.beginPath(); ctx.arc(fx + Math.cos(ang) * r, fy - 16 - Math.sin(ph * Math.PI) * 26 + Math.sin(ang) * r * .3, 2, 0, 6.3); ctx.fill(); } ctx.strokeStyle = 'rgba(200,240,255,.55)'; ctx.lineWidth = 1.2; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.ellipse(fx, fy + 2, 8 + ((wt * 14 + i * 9) % 18), 5 + ((wt * 9 + i * 6) % 11), 0, 0, 6.3); ctx.stroke(); } ctx.restore(); }
    for (let i = 0; i < 8; i++) { const lx = 80 + i * 86, ly = 86 * 32 + 20 + Math.sin(wt * 1.5 + i) * 4, g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26); g.addColorStop(0, 'rgba(255,220,120,.7)'); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, ly, 26, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ffd86a'; ctx.beginPath(); ctx.arc(lx, ly, 5, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(40,20,10,.6)'; ctx.beginPath(); ctx.moveTo(lx, ly - 5); ctx.lineTo(lx, ly - 24); ctx.stroke(); }
    for (const [sx, sw] of [[4, 3], [17, 3]]) { const vx = (sx + sw / 2) * 32, vy = 87.2 * 32; k3Person(vx, vy, wt + sx, { col: sx < 10 ? '#7ae8a0' : '#e8a04a', skin: sx < 10 ? '#e8b890' : '#a0d0e8', kind: sx < 10 ? 'hat' : 'ant', arm: 1, face: sx < 10 ? 1 : -1 }); }
  }
  function k3World(time) {
    const I = city.inc, K = I.k3, d = dragon, wt = K.wt;
    for (const p of K.ppl) { k3Person(p.x, p.y, p.t, p); if (K.ws < .5) { ctx.save(); ctx.globalAlpha = .75 * (1 - K.ws); ctx.fillStyle = '#ffe08a'; ctx.strokeStyle = '#8a6a20'; ctx.lineWidth = .8; const hx = p.x, hy = p.y - 34; ctx.beginPath(); ctx.moveTo(hx - 3.4, hy - 4); ctx.lineTo(hx + 3.4, hy - 4); ctx.lineTo(hx, hy); ctx.lineTo(hx + 3.4, hy + 4); ctx.lineTo(hx - 3.4, hy + 4); ctx.lineTo(hx, hy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } } // (a little hourglass over everyone who is moving in slow motion)
    if (K.ws < .5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const m of K.motes) { const x = m[0] + Math.sin(K.wt * .8 + m[2]) * 10, y = m[1] + Math.cos(K.wt * .6 + m[2] * 2) * 8, a = (.35 + .35 * Math.sin(K.wt * 3 + m[2] * 5)) * (1 - K.ws); ctx.fillStyle = `rgba(200,235,255,${a})`; ctx.fillRect(x, y, 2.2, 2.2); } ctx.restore(); } // (motes of light hanging in the air: time almost stopped)
    for (const q of K.dust) { ctx.globalAlpha = Math.max(0, .5 * (1 - q.t / q.max)); ctx.fillStyle = '#d8c8a0'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1 + q.t * 2), 0, 6.3); ctx.fill(); } ctx.globalAlpha = 1;
    for (const r of K.rings) { const k = r.t / (r.big ? 1.6 : .6), rad = (r.big ? 360 : 150) * k; ctx.save(); ctx.strokeStyle = `rgba(${r.c},${Math.max(0, .8 * (1 - k))})`; ctx.lineWidth = r.big ? 3 : 4; ctx.beginPath(); ctx.ellipse(r.x, r.y, rad, rad * .55, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    if (K.dh.length > 2 && I.speedK > 1) { const ox = d.x, oy = d.y; for (let i = 0; i < K.dh.length - 1; i += 2) { d.x = K.dh[i][0]; d.y = K.dh[i][1]; ctx.save(); ctx.globalAlpha = .1 + i / K.dh.length * .2; drawDragon(); ctx.restore(); } d.x = ox; d.y = oy; } // (afterimages of you)
    for (let i = 0; i < 6; i++) { const bx = 12 * 32 + Math.cos(wt * .5 + i * 1.1) * (150 + i * 14), by = 92 * 32 + Math.sin(wt * .7 + i * 1.9) * 120 - 30, fl = Math.sin(wt * 14 + i * 3) * 4, vx = -Math.sin(wt * .5 + i * 1.1); ctx.save(); ctx.translate(bx, by); ctx.scale(vx < 0 ? -1 : 1, 1); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(0, 40, 4, 1.6, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ffe86a'; ctx.beginPath(); ctx.ellipse(0, -10, 4, 2.4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#ffb04a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-1, -10); ctx.lineTo(-8, -10 - fl); ctx.moveTo(1, -10); ctx.lineTo(8, -10 - fl); ctx.stroke(); ctx.restore(); }
    if (I.speedK > 1 && !I.an.dying) { // you and the speedster are running: smears behind you
      const sp = Math.hypot(d.vx, d.vy); if (sp > 40) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(120,230,255,.55)'; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.lineWidth = 3 - i * .5; ctx.beginPath(); ctx.moveTo(d.x - d.vx * .03 * i, d.y - 6 + i * 3 - 4); ctx.lineTo(d.x - d.vx * .16, d.y - 6 + i * 3 - 4 - d.vy * .16); ctx.stroke(); } ctx.restore(); }
    }
    if (K.un) { const U = K.un, k = Math.min(1, U.t / 1.2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(d.x, d.y - 4, 4, d.x, d.y - 4, 34 + k * 70); g.addColorStop(0, `rgba(255,255,255,${.5 * k})`); g.addColorStop(.4, `rgba(255,170,60,${.5 * k})`); g.addColorStop(1, 'rgba(255,100,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y - 4, 110, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,220,140,${.7 * k})`; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(d.x, d.y + 6, 24 + i * 12 + Math.sin(time * 8 + i) * 3, 8 + i * 4, 0, 0, 6.3); ctx.stroke(); } for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + time * 3, r = 20 + (time * 60 + i * 13) % 50; ctx.fillStyle = 'rgba(255,230,160,.8)'; ctx.fillRect(d.x + Math.cos(a) * r, d.y - 4 + Math.sin(a) * r * .6 - ((time * 50 + i * 20) % 40), 2, 5); } if (U.go) { const r = K.ring * 520; ctx.strokeStyle = `rgba(255,240,200,${Math.max(0, .9 - K.ring * 1.6)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(d.x, d.y + 6, r, r * .6, 0, 0, 6.3); ctx.stroke(); } ctx.restore(); }
  }
  function k3Hud() {
    const I = city.inc, K = I.k3; if (!K) return;
    if (K.ws < .6) { ctx.save(); ctx.fillStyle = `rgba(90,110,170,${.2 * (1 - K.ws)})`; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = `rgba(128,128,128,${.55 * (1 - K.ws)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (I.speedK > 1) { // the lines of speed over the whole screen: you and the speedster are the only ones moving
      const t = performance.now() / 1000, dx = dragon.vx >= 0 ? -1 : 1; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 44; i++) { const ln = 80 + hash(i, 3) * 190, y = hash(i, 5) * H, sp = 900 + hash(i, 7) * 900, x = ((hash(i, 9) * (W + 300) + dx * t * sp) % (W + 300) + (W + 300)) % (W + 300) - 150; ctx.strokeStyle = `rgba(200,235,255,${.16 + hash(i, 11) * .22})`; ctx.lineWidth = 1 + hash(i, 13) * 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx * ln, y); ctx.stroke(); } const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,30,60,.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (K.flash > 0) { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${K.flash * .85})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }
