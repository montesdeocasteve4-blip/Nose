  // ===== El túnel de las Raíces (a mission of the guild, rank F): a long earth tunnel held up by old beams. Horned wolves come down the passage and burst out of burrows in the walls; at the end waits a big snake (not so big) =====
  const DN_COLS = 64, DN_END = 48.6; // the tunnel is longer than the other two; the nest is past DN_END
  const DN_AMB = [{ x: 8, s: 't' }, { x: 13, s: 'b' }, { x: 18, s: 't' }, { x: 18, s: 'b' }, { x: 24, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }, { x: 35, s: 't' }, { x: 40, s: 'b' }, { x: 44, s: 't' }, { x: 44, s: 'b' }]; // the burrows (3 wide)
  const DN_EVENTS = [{ x: 5.5, k: 'front', n: 3 }, { x: 7.8, k: 'amb', a: [0] }, { x: 11, k: 'front', n: 2 }, { x: 12.2, k: 'amb', a: [1] }, { x: 16.5, k: 'amb', a: [2, 3] }, { x: 21, k: 'front', n: 3 }, { x: 22.8, k: 'amb', a: [4] }, { x: 27.5, k: 'amb', a: [5, 6] }, { x: 31.5, k: 'front', n: 3 }, { x: 33.6, k: 'amb', a: [7] }, { x: 38, k: 'amb', a: [8] }, { x: 42.4, k: 'amb', a: [9, 10] }, { x: 45.5, k: 'front', n: 4 }, { x: 49.6, k: 'boss' }];
  const DN_CFG = { amb: DN_AMB, events: DN_EVENTS, boss: 'sn', bossName: 'Ofidia · La serpiente de las raíces', title: '🕳️ El túnel de las Raíces · Misión rango F', mission: 'tunel', lvl: 10, k: 0.5, weapon: 'ofidia', reward: 30, xpMul: 1.7, front: 'wf', endX: DN_END, win: 'Ofidia, la serpiente de las raíces, se arrastra de vuelta a su agujero. El túnel queda en calma... y nadie sospecha del detective.' };
  Object.assign(DG_K, { wf: { hp: 5, dmg: .9, sp: 62, r: 8, sc: 1.05 }, sn: { hp: 42, dmg: 1.0, sp: 52, r: 12, sc: 1.4 } });
  const DN_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DN_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 49, 6, '.'); put(50, 1, 62, 7, '.');
    for (const a of DN_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    // the earth walls are lumpy: a few clods bulge into the passage (never in front of a burrow)
    for (const [x, y] of [[4, 2], [5, 2], [10, 6], [11, 6], [15, 2], [16, 2], [21, 6], [22, 6], [26, 2], [27, 2], [32, 6], [33, 6], [37, 2], [38, 2], [42, 6], [47, 2], [47, 6], [8, 4], [14, 3], [20, 5], [27, 4], [34, 4], [41, 3], [45, 5], [55, 3], [58, 5], [53, 6], [60, 2]]) g[y][x] = 'o'; // (clods of earth: seen, not solid)
    return g.map(r => r.join(''));
  })();
  const dnMud = (b, k) => `rgb(${Math.min(255, b + k)},${Math.round((b + k) * .72)},${Math.round((b + k) * .48)})`;
  function dnPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) {
        const b = 62 + Math.floor(h * 16); m.fillStyle = dnMud(b, 0); m.fillRect(px, py, T, T);
        for (let k = 0; k < 6; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? 'rgba(30,16,8,.32)' : 'rgba(150,110,70,.28)'; m.beginPath(); m.ellipse(px + hash(k, y * 5 + x) * T, py + hash(x * 7, y + k) * T, 1.2 + q * 2.6, 1 + q * 1.4, hash(k, x), 0, 6.3); m.fill(); }
        if (h > .82) { m.fillStyle = '#8a8070'; m.strokeStyle = '#2a2018'; m.lineWidth = .8; m.beginPath(); m.ellipse(px + 6 + h * 14, py + 8 + hash(x, y * 4) * 16, 2.8, 2, 0, 0, 6.3); m.fill(); m.stroke(); }
        if (h < .07) { m.strokeStyle = 'rgba(40,24,12,.6)'; m.lineWidth = 1; m.beginPath(); m.moveTo(px + 3, py + 10); m.lineTo(px + 12, py + 14); m.lineTo(px + 18, py + 11); m.lineTo(px + 29, py + 20); m.stroke(); }
      } else {
        m.fillStyle = '#25180e'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 6; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#33200f' : '#1a0f08'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 4 + q * 7, 3 + q * 5, hash(k, y), 0, 6.3); m.fill(); }
        if (hash(x, y * 9) > .86) { m.fillStyle = '#6a6a60'; m.beginPath(); m.ellipse(px + 8 + h * 12, py + 10, 3.4, 2.4, 0, 0, 6.3); m.fill(); }
        if (hash(x * 2, y) > .9) { m.strokeStyle = '#5a3a1c'; m.lineWidth = 1.5; m.lineCap = 'round'; m.beginPath(); m.moveTo(px + 4, py); m.bezierCurveTo(px + 10, py + 12, px + 2, py + 20, px + 12, py + 31); m.stroke(); m.lineWidth = .8; m.beginPath(); m.moveTo(px + 8, py + 14); m.lineTo(px + 18, py + 18); m.stroke(); } // a root
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 25, 13, 4, 0, 0, 6.3); m.fill(); for (const [ox, oy, r, c] of [[10, 19, 8, '#4a3220'], [21, 21, 7, '#3a2616'], [15, 13, 8.5, '#5a3e26']]) { m.fillStyle = c; m.strokeStyle = '#1a0e06'; m.lineWidth = 1.2; m.beginPath(); m.ellipse(px + ox, py + oy, r, r * .78, 0, 0, 6.3); m.fill(); m.stroke(); } m.fillStyle = '#6a6a60'; m.beginPath(); m.ellipse(px + 20, py + 11, 3, 2.2, 0, 0, 6.3); m.fill(); }
    // soft edges where the earth walls meet the floor
    for (let y = 1; y < ROWS - 1; y++) for (let x = 1; x < COLS - 1; x++) { if (grid[y][x] !== 0) continue; for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) if (grid[y + dy][x + dx] !== 0) { const g2 = m.createLinearGradient(x * T + (dx > 0 ? T : 0), y * T + (dy > 0 ? T : 0), x * T + (dx > 0 ? T - 9 : dx < 0 ? 9 : 0), y * T + (dy > 0 ? T - 9 : dy < 0 ? 9 : 0)); g2.addColorStop(0, 'rgba(10,5,2,.5)'); g2.addColorStop(1, 'rgba(10,5,2,0)'); m.fillStyle = g2; m.fillRect(x * T, y * T, T, T); } }
    // wooden props every few tiles: two posts and a beam across
    for (const bx of [3, 9.5, 14, 19.5, 25.5, 30.5, 36.5, 41.5, 46.5]) { const px = bx * T; for (const py of [2 * T - 4, 6 * T + 4]) { m.fillStyle = '#4a2e16'; m.strokeStyle = '#1a0e06'; m.lineWidth = 1.4; m.fillRect(px - 4, py - 6, 8, 18); m.strokeRect(px - 4, py - 6, 8, 18); m.fillStyle = 'rgba(255,220,160,.15)'; m.fillRect(px - 3, py - 5, 2, 16); }
      m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1a0e06'; m.fillRect(px - 8, 1.62 * T, 16, 6); m.strokeRect(px - 8, 1.62 * T, 16, 6); m.fillRect(px - 8, 6.9 * T, 16, 6); m.strokeRect(px - 8, 6.9 * T, 16, 6); }
    // bones and scraps along the floor, and the dark of the burrows
    for (const a of DN_AMB) { m.fillStyle = 'rgba(0,0,0,.5)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); }
    for (let i = 0; i < 30; i++) { const x = (2 + hash(i, 1) * 46) * T, y = (2.3 + hash(i, 2) * 4.4) * T; if (grid[Math.floor(y / T)][Math.floor(x / T)] !== 0) continue; m.strokeStyle = '#d8d0b8'; m.lineWidth = 2; m.lineCap = 'round'; m.beginPath(); m.moveTo(x - 5, y); m.lineTo(x + 5, y - 1.5); m.stroke(); m.fillStyle = '#d8d0b8'; m.beginPath(); m.arc(x - 5, y, 1.8, 0, 6.3); m.arc(x + 5, y - 1.5, 1.8, 0, 6.3); m.fill(); }
    // the cold light of the entrance
    const gr = m.createLinearGradient(0, 0, 4 * T, 0); gr.addColorStop(0, 'rgba(170,200,255,.34)'); gr.addColorStop(1, 'rgba(170,200,255,0)'); m.fillStyle = gr; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // the nest: a bed of straw and old shed skin, and a great round hole in the middle
    m.fillStyle = '#7a6230'; m.beginPath(); m.ellipse(56 * T, 4 * T, 5.2 * T, 3 * T, 0, 0, 6.3); m.fill(); m.strokeStyle = '#b8a060'; m.lineWidth = 1; for (let i = 0; i < 60; i++) { const a = hash(i, 4) * 6.3, r = hash(i, 5) * 4.6 * T, sx = 56 * T + Math.cos(a) * r, sy = 4 * T + Math.sin(a) * r * .55; m.beginPath(); m.moveTo(sx, sy); m.lineTo(sx + (hash(i, 6) - .5) * 14, sy + (hash(i, 7) - .5) * 8); m.stroke(); }
    m.fillStyle = '#0e0804'; m.beginPath(); m.ellipse(58.6 * T, 3.4 * T, 1.6 * T, .9 * T, 0, 0, 6.3); m.fill(); m.strokeStyle = '#3a2410'; m.lineWidth = 3; m.stroke();
    for (const [x, y] of [[54, 3.2], [55.2, 5], [57, 5.6], [53.4, 4.6]]) { m.fillStyle = '#e8e0cc'; m.strokeStyle = '#3a3226'; m.lineWidth = 1; m.beginPath(); m.arc(x * T, y * T, 5, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#1a1210'; m.fillRect(x * T - 3, y * T - 1.5, 2, 2.4); m.fillRect(x * T + 1, y * T - 1.5, 2, 2.4); }
  }
  // ---------- the horned wolf ----------
  function dnWolf(x, y, sc, o) { // a lean grey wolf with a low head, a long tapered snout, fangs, a bushy tail and two curved bone horns
    const fur = o.flash ? '#fff' : '#7c7872', furD = o.flash ? '#fff' : '#46423c', furL = o.flash ? '#fff' : '#aaa496', belly = o.flash ? '#fff' : '#cfc8b6', horn = o.flash ? '#fff' : '#eadfc2', ol = '#1a1410', run = o.walk ? Math.sin(o.t * 12) : 0, bob = o.walk ? Math.abs(Math.sin(o.t * 12)) * 1.1 : 0, lunge = (o.sw || 0) * 2.6, open = o.bite ? 1 : 0;
    ctx.save(); ctx.translate(x, y); ctx.scale((o.face || 1) * sc, sc); if (o.lying) { ctx.translate(0, 5); ctx.rotate(Math.PI / 2); ctx.translate(0, -5); } ctx.translate(0, -bob); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ol; ctx.lineWidth = 1.3;
    // the bushy tail, low and curved
    ctx.fillStyle = furD; ctx.beginPath(); ctx.moveTo(-8, -3.4); ctx.bezierCurveTo(-13, -3 - run, -17, 0 + run, -19, 4.4 + run * 1.4); ctx.bezierCurveTo(-15, 3.4, -11, 1.6, -7, 1); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = furL; ctx.beginPath(); ctx.moveTo(-19, 4.4 + run * 1.4); ctx.lineTo(-17, 1.6 + run); ctx.lineTo(-15.4, 4.6 + run); ctx.closePath(); ctx.fill();
    // legs: thin, with a bent hind knee (far legs darker)
    for (const [lx, ph, far, hind] of [[-5.6, 0, true, true], [4.4, Math.PI, true, false], [-3.6, Math.PI, false, true], [5.8, 0, false, false]]) { const sw = o.walk ? Math.sin(o.t * 12 + ph) * 3 : 0, kx = lx + (hind ? -1.6 : .8) + sw * .5; ctx.fillStyle = far ? furD : fur; ctx.beginPath(); ctx.moveTo(lx - 2, .4); ctx.lineTo(lx + 2, .4); ctx.lineTo(kx + 1.2, 4.6); ctx.lineTo(lx + 1 + sw, 8.4); ctx.lineTo(lx - 1 + sw, 8.4); ctx.lineTo(kx - 1.2, 4.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1e1a14'; ctx.fillRect(lx - 1.8 + sw, 7.8, 3.6, 1.4); }
    // the body: a deep chest tapering to the waist, a dark stripe along the back and a light belly
    ctx.fillStyle = fur; ctx.beginPath(); ctx.moveTo(-9, -3); ctx.bezierCurveTo(-8, -7, -1, -8, 5, -7); ctx.bezierCurveTo(10, -6, 11, -1, 8, 2); ctx.bezierCurveTo(3, 3.4, -5, 3, -8.6, 0.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.moveTo(-6, 1.4); ctx.bezierCurveTo(-2, 3, 4, 3, 8, 1.4); ctx.bezierCurveTo(4, 1.2, -2, 0.8, -6, 1.4); ctx.fill();
    ctx.fillStyle = furD; ctx.beginPath(); ctx.moveTo(-8.4, -3.4); ctx.bezierCurveTo(-5, -7, 2, -8.2, 8, -6.4); ctx.bezierCurveTo(2, -6, -4, -5, -8.4, -3.4); ctx.fill();
    ctx.strokeStyle = furD; ctx.lineWidth = 1; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(4.4 + i * 1.2, -7.4 + i * .3); ctx.lineTo(6 + i * 1.2, -10 + i * .6); ctx.stroke(); } ctx.strokeStyle = ol; ctx.lineWidth = 1.3; // raised hackles on the shoulders
    // the head: low and forward, a wedge with a long snout
    ctx.save(); ctx.translate(9.4 + lunge, -2.4);
    ctx.fillStyle = fur; ctx.beginPath(); ctx.moveTo(-3, -5); ctx.bezierCurveTo(-1, -6.4, 3, -5.6, 5.4, -3.2); ctx.lineTo(10.4, -1.2); ctx.quadraticCurveTo(11.6, -.2, 10.4, .6); ctx.lineTo(5, 1.4); ctx.quadraticCurveTo(1, 3, -3, 2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = furL; ctx.beginPath(); ctx.moveTo(1, 1.8); ctx.lineTo(10, .4); ctx.lineTo(5, 1.4); ctx.closePath(); ctx.fill(); // pale muzzle
    ctx.fillStyle = furD; ctx.beginPath(); ctx.moveTo(-2.8, -4.4); ctx.lineTo(-3.6, -9); ctx.lineTo(.6, -5.6); ctx.closePath(); ctx.fill(); ctx.stroke(); // a pointed ear
    ctx.fillStyle = horn; ctx.strokeStyle = ol; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(.2, -5.4); ctx.bezierCurveTo(3, -10, 0, -13.6, -5.6, -13); ctx.bezierCurveTo(-2, -11.6, -.4, -9, -1.8, -5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(80,60,30,.55)'; ctx.lineWidth = .7; for (const [a, b2] of [[-.4, -8], [-.6, -10.4]]) { ctx.beginPath(); ctx.moveTo(a - 1.4, b2); ctx.lineTo(a + 1.6, b2 - .6); ctx.stroke(); } // the horn: a long curve sweeping back, with growth rings
    ctx.strokeStyle = ol; ctx.lineWidth = 1.3; ctx.fillStyle = '#1a1410'; ctx.beginPath(); ctx.ellipse(11, -.8, 1.5, 1.2, 0, 0, 6.3); ctx.fill(); // the black nose
    ctx.fillStyle = '#ff3a1a'; ctx.beginPath(); ctx.moveTo(3, -3.6); ctx.lineTo(6.4, -2.6); ctx.lineTo(3.4, -1.8); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ol; ctx.lineWidth = .7; ctx.stroke(); // an angry slanted eye
    if (open) { ctx.fillStyle = '#7a1a1a'; ctx.beginPath(); ctx.moveTo(3, .6); ctx.lineTo(10.4, .2); ctx.lineTo(8, 4.6); ctx.lineTo(2.4, 3.2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; for (const fx of [4, 6.4, 8.6]) { ctx.beginPath(); ctx.moveTo(fx, .5); ctx.lineTo(fx + .9, 2.6); ctx.lineTo(fx + 1.8, .4); ctx.fill(); } }
    else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(6.4, .8); ctx.lineTo(7, 2.4); ctx.lineTo(7.8, .7); ctx.closePath(); ctx.moveTo(8.8, .6); ctx.lineTo(9.3, 2); ctx.lineTo(10, .4); ctx.closePath(); ctx.fill(); }
    ctx.restore(); ctx.restore();
  }
  // ---------- the snake ----------
  function dnSnakeInit(h) { h.trail = []; for (let i = 0; i < 90; i++) h.trail.push({ x: h.x + i * 1.5, y: h.y }); h.tpx = h.x; h.tpy = h.y; }
  function dnTrail(h) { const dd = Math.hypot(h.x - h.tpx, h.y - h.tpy), n = Math.floor(dd / 1.5); for (let i = 1; i <= n; i++) h.trail.unshift({ x: h.tpx + (h.x - h.tpx) * i / n, y: h.tpy + (h.y - h.tpy) * i / n }); if (n) { h.tpx = h.x; h.tpy = h.y; } if (h.trail.length > 120) h.trail.length = 120; }
  function dnSnake(h, sc, o) {
    const dead = o.dead, N = 18, g1 = o.flash ? '#fff' : o.rage ? '#8a5a2a' : '#5a8a3a', g2 = o.flash ? '#fff' : o.rage ? '#5a3a1a' : '#3a5e26', belly = o.flash ? '#fff' : '#d8d49a', ol = '#14200c', tr = h.trail || [];
    const seg = i => { const t = tr[Math.min(tr.length - 1, Math.round(i * 3.7))] || { x: h.x, y: h.y }; return t; };
    const sink = o.sink || 0;
    for (let i = N; i >= 1; i--) { const p = seg(i), r = (8.2 - i * .3) * sc * .9, wob = Math.sin(h.t * 5 - i * .7) * (o.walk ? 1.6 : .5); const px = p.x, py = p.y + wob + sink; ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(px, py + r * .8 + 2, r, r * .45, 0, 0, 6.3); ctx.fill();
      ctx.fillStyle = i % 2 ? g1 : g2; ctx.strokeStyle = ol; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(px, py - r * .3, r, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(px, py - r * .3 + r * .45, r * .62, r * .34, 0, 0, 6.3); ctx.fill();
      if (i % 3 === 0 && !o.flash) { ctx.fillStyle = 'rgba(20,32,12,.5)'; ctx.beginPath(); ctx.moveTo(px - r * .5, py - r * .9); ctx.lineTo(px, py - r * 1.3); ctx.lineTo(px + r * .5, py - r * .9); ctx.lineTo(px, py - r * .5); ctx.closePath(); ctx.fill(); } }
    // the tail tip: a little rattle of scales
    { const p = seg(N + 1); ctx.fillStyle = g2; ctx.strokeStyle = ol; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x - 2, p.y - 2 + sink); ctx.lineTo(p.x + 5, p.y + sink); ctx.lineTo(p.x - 2, p.y + 2 + sink); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // the head: wedge shaped, raised when it is about to strike
    const rise = o.rise || 0, hx = h.x, hy = h.y - 5 - rise * 8 + sink, f = h.face || 1, open = o.open || 0;
    ctx.save(); ctx.translate(hx, hy); ctx.scale(f * sc, sc); if (dead) ctx.rotate(.4);
    ctx.fillStyle = g1; ctx.strokeStyle = ol; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, -4.4); ctx.quadraticCurveTo(2, -7.4, 11, -2.4); ctx.lineTo(11.6, 1.2); ctx.quadraticCurveTo(2, 2.6, -6, 4.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = belly; ctx.beginPath(); ctx.moveTo(-3, 3.8); ctx.quadraticCurveTo(4, 2.4, 11, 1); ctx.lineTo(10.6, 2.6 + open * 3); ctx.quadraticCurveTo(3, 4.6 + open * 4, -3, 5); ctx.closePath(); ctx.fill();
    if (open > .1) { ctx.fillStyle = '#7a1a22'; ctx.beginPath(); ctx.moveTo(1, 2.6); ctx.lineTo(10.4, 1.2); ctx.lineTo(9, 3 + open * 4); ctx.lineTo(1, 4 + open * 4); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(8, 1.4); ctx.lineTo(9, 4.4); ctx.lineTo(7, 2); ctx.closePath(); ctx.moveTo(4.4, 2); ctx.lineTo(5.4, 4.4); ctx.lineTo(3.6, 2.4); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#f4d83a'; ctx.beginPath(); ctx.ellipse(3.6, -2.4, 2, 1.7, -.2, 0, 6.3); ctx.fill(); ctx.strokeStyle = ol; ctx.lineWidth = .6; ctx.stroke(); ctx.fillStyle = '#14100c'; ctx.fillRect(3.2, -3.8, 1, 2.9);
    ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(-2, -5.6); ctx.lineTo(0, -8); ctx.lineTo(2.4, -6) ; ctx.closePath(); ctx.fill();
    if (!dead && Math.sin(h.t * 7) > .3) { ctx.strokeStyle = '#d82a3a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(11.4, 0); ctx.lineTo(16, -.4); ctx.lineTo(18, -2); ctx.moveTo(16, -.4); ctx.lineTo(18, 1.2); ctx.stroke(); }
    ctx.restore();
  }
  function dtnDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', boss = h.dgg === 'sn';
    if (h.ws === 'rise') { const k = Math.max(0, Math.min(1, h.wt / .9)); ctx.save(); ctx.fillStyle = '#4a2e18'; ctx.beginPath(); ctx.ellipse(x, y + 8, 12 * (1 - k * .3), 4, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.rect(x - 16, y - 22, 32, 31); ctx.clip(); ctx.globalAlpha = Math.min(1, k * 1.6); dnWolf(x, y + (1 - k) * 12, K.sc, { face: h.face, t: h.t }); ctx.restore(); return; }
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9 * K.sc, (boss ? 11 : 9) * K.sc, 2.8 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && h.ws === 'die' && Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0);
    if (boss) dnSnake(h, K.sc, { walk: !!h.walk, flash: h.hurtFlash > 0, dead: h.ws === 'die', rage: h.hp < h.maxHp * .5, rise: h.ws === 'biteW' || h.ws === 'spitW' ? Math.min(1, h.wt / .4) : h.ws === 'bite' ? .4 : h.ws === 'intro' ? Math.min(1, h.wt / 1.2) : 0, open: h.ws === 'bite' ? 1 : h.ws === 'spitW' ? .7 : h.ws === 'biteW' ? .4 : 0, sink: h.ws === 'intro' ? (1 - Math.min(1, h.wt / 1.4)) * 14 : 0 });
    else dnWolf(x, y, K.sc, { face: h.face, walk: !!h.walk && h.ws === 'walk', t: h.t * 1.6, sw: h.sw || 0, bite: h.ws === 'swing', flash: h.hurtFlash > 0, lying: dead });
    ctx.restore();
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 16; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 17, bw, 2.6); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 17, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 7 * K.sc, 8 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- the boss ----------
  function dnBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('sn', 58 * 32, 4.2 * 32, false); h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; dnSnakeInit(h); cine = { t: 0, x: 54 * 32, y: 4.2 * 32, len: 3 }; dsSnd('crack'); shake = 1;
    setTimeout(() => say('🐍 ¡Ofidia, la serpiente de las raíces!', '#b8ffa0', true), 400);
  }
  function dnBossAI(h, dt) { // slithers around you, rears up and bites, spits venom, sweeps with its tail and, hurt, calls the wolves
    const G = city.gb, t = dgTarget(h), K = DG_K.sn; h.wt += dt; if (!h.trail) dnSnakeInit(h); h.cdB = (h.cdB === undefined ? 2.5 : h.cdB) - dt; h.cdV = (h.cdV === undefined ? 4 : h.cdV) - dt; h.cdW = (h.cdW === undefined ? 7 : h.cdW) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.8) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } dnTrail(h); return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws === 'walk' || h.ws === 'biteW' || h.ws === 'spitW') h.face = dx < 0 ? -1 : 1;
    if (h.hp < h.maxHp * .5 && !h.summoned && h.ws === 'walk') { h.summoned = true; h.ws = 'call'; h.wt = 0; dsSnd('crack'); }
    switch (h.ws) {
      case 'walk': { const wave = Math.sin(h.t * 2.2) * .9, want = dist > 56 ? 1 : dist < 34 ? -.4 : 0, sp = K.sp * rage; dsMove(h, (ux * want * sp - uy * wave * sp * .5) * dt, (uy * want * sp + ux * wave * sp * .5) * dt); h.walk = true;
        if (h.cdB <= 0 && dist > 44 && dist < 150) { h.ws = 'biteW'; h.wt = 0; h.da = Math.atan2(uy, ux); dsSnd('warn'); }
        else if (h.cdV <= 0 && dist > 80 && dist < 260) { h.ws = 'spitW'; h.wt = 0; dsSnd('warn'); }
        else if (h.cdW <= 0 && dist < 90) { h.ws = 'sweepW'; h.wt = 0; dsSnd('warn'); }
        break; }
      case 'biteW': h.walk = false; h.da = Math.atan2(uy, ux); if (h.wt > .55 / rage) { h.ws = 'bite'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'bite': dsMove(h, Math.cos(h.da) * 270 * dt, Math.sin(h.da) * 270 * dt); if (!h.hit && Math.hypot(t.x - h.x, t.y - 4 - h.y) < 26) { h.hit = true; dgHit(t, K.dmg, h); } if (h.wt > .3) { h.ws = 'rec'; h.wt = 0; h.cdB = 2.4 / rage + Math.random() * 1.2; } break;
      case 'rec': h.walk = false; if (h.wt > .5) { h.ws = 'walk'; h.wt = 0; } break;
      case 'spitW': h.walk = false; if (h.wt > .6) { for (const a of [-.28, 0, .28]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 10, y: h.y - 8, vx: Math.cos(ang) * 120, vy: Math.sin(ang) * 120, t: 0, rot: 0, venom: true, dmg: K.dmg * .5 }); } dsSnd('swish'); h.ws = 'rec'; h.wt = 0; h.cdV = 4.5 / rage; } break;
      case 'sweepW': h.walk = false; if (h.wt > .7) { h.ws = 'sweep'; h.wt = 0; shake = Math.max(shake, .6); dsSnd('crack'); (G.rings = G.rings || []).push({ x: h.x, y: h.y + 4, t: 0 }); burst(h.x, h.y + 4, 16, [150, 110, 70]); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 56) dgHit(tt, K.dmg, h); } break;
      case 'sweep': if (h.wt > .4) { h.ws = 'walk'; h.wt = 0; h.cdW = 8 / rage; h.cdB = Math.min(h.cdB, .8); } break;
      case 'call': h.walk = false; if (h.wt > .9) { for (const s of [-1, 1]) { const q = dgSpawn('wf', h.x + s * 46, h.y + (Math.random() - .5) * 40, true); q.ws = 'rise'; q.wt = 0; q.untouchable = true; } burst(h.x, h.y, 14, [150, 110, 70]); h.ws = 'walk'; h.wt = 0; } break;
    }
    dnTrail(h);
  }
  function dtnGround(time) { // the burrows: the earth shakes and then crumbles
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0; ctx.translate(sh, 0); for (const [ox, oy, r, c] of [[-26, 4, 14, '#5a3c22'], [0, 0, 16, '#6a4628'], [26, 4, 14, '#52361e'], [-12, -8, 10, '#614024'], [14, -8, 11, '#583a20']]) { ctx.fillStyle = c; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, r, r * .78, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } }
      else { for (const [ox, oy, r] of [[-30, 6, 5], [-14, 9, 4], [10, 8, 5], [30, 5, 4], [0, 10, 3]]) { ctx.fillStyle = '#4a3220'; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, r, r * .7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } }
      ctx.restore(); }
  }
  registerMap({ id: 'dtunnel', challenge: true, hidden: true, name: 'El túnel de las Raíces', label: 'El túnel de las Raíces', ico: '🐍', boss: 'Ofidia', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DN_MAP, paint: m => dnPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '🕳️ El túnel de las Raíces', bg: '#0a0604',
    torches: () => [[4, 1.9], [10.5, 1.9], [17, 7.1], [24, 1.9], [30, 7.1], [37, 1.9], [43, 7.1], [48.4, 1.9], [48.4, 7.1], [52, 1.5], [60, 1.5], [52, 7.5], [60, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(8,4,2,.72)', onEnter: () => dgEnter(), update: dt => dgUpdate(dt), drawGround: t => dtnGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
