  // ===== Viajes 2.0 · El Abismo del Leviatán: el fondo del mar bajo el barco del Kraken. Nadas (inercia), tu fuego se vuelve vapor hirviente y las fumarolas lo recargan.
  // Tiburones, sirenas y medusas eléctricas; al llegar a la fosa, una de las siete cabezas del Leviatán sube del abismo (prefijo lw) =====
  const LW_C = 126, LW_R = 22, LW_TX = 118 * 32, LW_TY = 11 * 32, LW_HX = 104.5 * 32, LW_HY = 9.4 * 32, LW_AX = 100 * 32, LW_AY = 11 * 32; // trench, the head's resting place, the arena's centre
  const LW_XH = [[108.8, 3.6], [106.6, 14.6], [110.2, 6.6], [109.4, 17.6], [107.4, 20], [110.6, 12]]; // where the other six heads rest once they are out
  const LW_VENTS = [[20, 19.3], [44, 2.5], [66, 19.3], [86, 2.6], [94, 19.3], [95, 2.6], [30, 11], [76, 9]];
  function lwBuild() {
    const g = []; for (let y = 0; y < LW_R; y++) { const row = []; for (let x = 0; x < LW_C; x++) row.push(y === 0 || y === LW_R - 1 || x === 0 || x >= 112 ? '#' : '.'); g.push(row); }
    for (let x = 7; x < 86; x += 3) { if (hash(x, 11) < .42 || (x > 36 && x < 56)) continue; const y = 2 + Math.floor(hash(x, 5) * 17), ch = hash(x, 7) < .55 ? 'T' : 'C', w = hash(x, 3) < .55 ? 1 : 2; for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) if (y + b < LW_R - 1) g[y + b][x + a] = ch; }
    for (const [x, y] of [[40, 7], [41, 7], [42, 7], [43, 8], [48, 14], [49, 14], [50, 13], [53, 6]]) g[y][x] = 'W'; // the wreck of the pirate ship
    for (const [x, y] of [[91, 1], [91, 2], [92, 1], [91, 20], [92, 20], [91, 19]]) g[y][x] = 'T';
    return g.map(r => r.join(''));
  }
  const LW_GRID = lwBuild();
  const lwOpen = (x, y) => !solidAt(x, y) && !solidAt(x - 10, y) && !solidAt(x + 10, y);
  const lwDepth = x => Math.max(0, Math.min(1, x / (112 * 32)));
  const lwEase = k => k * k * (3 - 2 * k);
  const lwRgb = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

  // ---------- the sea floor, painted once ----------
  function lwPaint(m) {
    const T = TILE;
    for (let y = 0; y < LW_R; y++) for (let x = 0; x < LW_C; x++) {
      const px = x * T, py = y * T, r = hash(x + 3, y + 17), k = lwDepth(px);
      m.fillStyle = lwRgb([156, 160, 126], [34, 52, 60], Math.pow(k, .8) * .9 + r * .05); m.fillRect(px, py, T, T);
      m.strokeStyle = `rgba(${k < .6 ? '230,230,200' : '120,160,170'},${.12 - k * .06})`; m.lineWidth = 1.4; // ripples in the sand
      for (let j = 0; j < 2; j++) { const yy = py + 8 + j * 14 + r * 4; m.beginPath(); m.moveTo(px, yy); m.quadraticCurveTo(px + 8, yy - 3, px + 16, yy); m.quadraticCurveTo(px + 24, yy + 3, px + 32, yy); m.stroke(); }
      if (r > .9) { m.fillStyle = 'rgba(0,0,0,.12)'; m.beginPath(); m.ellipse(px + 16, py + 16, 7, 4, 0, 0, Math.PI * 2); m.fill(); }
      if (r < .05 && x < 110) { m.fillStyle = '#e8d8c8'; m.beginPath(); m.arc(px + 10, py + 12, 2.6, Math.PI, 0); m.fill(); m.strokeStyle = '#b8a090'; m.lineWidth = .8; for (let s = 0; s < 4; s++) { m.beginPath(); m.moveTo(px + 10, py + 12); m.lineTo(px + 7.6 + s * 1.6, py + 9.6); m.stroke(); } } // shells
      else if (r < .08 && x < 100) { m.fillStyle = '#d8643a'; m.save(); m.translate(px + 20, py + 20); for (let s = 0; s < 5; s++) { m.rotate(Math.PI * 2 / 5); m.beginPath(); m.ellipse(0, -4, 1.8, 4.4, 0, 0, Math.PI * 2); m.fill(); } m.restore(); } // starfish
      else if (r > .965 && x < 100) { m.strokeStyle = k < .5 ? '#4a7a3a' : '#2a4a3a'; m.lineWidth = 1.6; for (let s = 0; s < 5; s++) { m.beginPath(); m.moveTo(px + 16, py + 26); m.quadraticCurveTo(px + 10 + s * 3, py + 14, px + 8 + s * 4, py + 4 + hash(s, x) * 6); m.stroke(); } } // sea grass
    }
    for (let y = 0; y < LW_R; y++) for (let x = 0; x < LW_C; x++) { const ch = LW_GRID[y][x], px = x * T, py = y * T; if (ch === 'T') lwRock(m, px, py, x, y); else if (ch === 'C') lwCoral(m, px, py, x, y); }
    lwWreck(m);
    // the bones of something huge that came too close to the trench
    m.strokeStyle = '#c8c4b0'; m.lineCap = 'round'; for (let k = 0; k < 7; k++) { const x = 96 + k * 1.1, y = 18.4; m.lineWidth = 4; m.beginPath(); m.moveTo(x * T, y * T); m.quadraticCurveTo(x * T + 18, (y - 1.6) * T, x * T + 6 + k, (y - 2.6) * T); m.stroke(); } m.lineWidth = 7; m.beginPath(); m.moveTo(95.6 * T, 18.5 * T); m.lineTo(104.4 * T, 18.4 * T); m.stroke();
    m.fillStyle = '#c8c4b0'; m.beginPath(); m.ellipse(105.6 * T, 18.2 * T, 26, 14, -.2, 0, Math.PI * 2); m.fill(); m.fillStyle = '#2a3a40'; m.beginPath(); m.ellipse(106 * T, 18 * T, 6, 4, 0, 0, Math.PI * 2); m.fill(); m.lineCap = 'butt';
    // the lip of the trench and the abyss beyond
    const g = m.createLinearGradient(110 * T, 0, 118 * T, 0); g.addColorStop(0, 'rgba(4,10,16,0)'); g.addColorStop(.25, 'rgba(4,10,16,.85)'); g.addColorStop(1, '#010306'); m.fillStyle = g; m.fillRect(110 * T, 0, 16 * T, LW_R * T);
    m.fillStyle = '#1a262c'; m.beginPath(); m.moveTo(111.6 * T, 0); for (let y = 0; y <= LW_R; y += .5) m.lineTo((111.8 + hash(y * 2, 7) * .7) * T, y * T); m.lineTo(111 * T, LW_R * T); m.lineTo(111 * T, 0); m.fill();
    m.strokeStyle = 'rgba(120,160,170,.25)'; m.lineWidth = 1.2; for (let y = .2; y < LW_R; y += .9) { m.beginPath(); m.moveTo((112.3 + hash(y, 3) * .5) * T, y * T); m.lineTo((113.6 + hash(y, 9)) * T, (y + .5) * T); m.stroke(); }
  }
  function lwRock(m, px, py, x, y) {
    const k = lwDepth(px), r = hash(x, y * 3);
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 18, py + 26, 18, 7, 0, 0, Math.PI * 2); m.fill();
    m.fillStyle = lwRgb([92, 96, 92], [36, 44, 50], k); m.beginPath(); for (let a = 0; a < 6.283; a += .5) { const rr = 14 + hash(a * 9 + x, y) * 5; m.lineTo(px + 16 + Math.cos(a) * rr, py + 15 + Math.sin(a) * rr * .85); } m.fill();
    m.fillStyle = lwRgb([130, 134, 124], [56, 66, 72], k); m.beginPath(); m.ellipse(px + 12, py + 10, 9, 6, -.4, 0, Math.PI * 2); m.fill();
    m.fillStyle = 'rgba(70,130,60,.55)'; for (let s = 0; s < 6; s++) { m.beginPath(); m.arc(px + 6 + hash(s, x) * 22, py + 4 + hash(y, s) * 10, 2 + hash(s, y) * 2.4, 0, Math.PI * 2); m.fill(); } // algae
    if (r > .6) { m.fillStyle = '#c84a8a'; m.beginPath(); m.arc(px + 24, py + 20, 3.4, 0, Math.PI * 2); m.fill(); m.fillStyle = '#ffb0d8'; for (let s = 0; s < 8; s++) { const a = s / 8 * 6.283; m.fillRect(px + 24 + Math.cos(a) * 4, py + 20 + Math.sin(a) * 4, 1.4, 1.4); } } // an anemone
  }
  function lwCoral(m, px, py, x, y) {
    const pal = [['#e8605a', '#ff9a8a'], ['#e89a3a', '#ffd08a'], ['#a85ad8', '#d8a0ff'], ['#3ab8a8', '#9af0e0']][Math.floor(hash(x, y) * 4)], k = lwDepth(px);
    m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 16, py + 26, 16, 6, 0, 0, Math.PI * 2); m.fill();
    m.globalAlpha = 1 - k * .45; m.lineCap = 'round';
    const branch = (x0, y0, a, len, w, n) => { if (n <= 0 || len < 3) return; const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; m.strokeStyle = pal[0]; m.lineWidth = w; m.beginPath(); m.moveTo(x0, y0); m.lineTo(x1, y1); m.stroke(); m.fillStyle = pal[1]; m.beginPath(); m.arc(x1, y1, w * .55, 0, Math.PI * 2); m.fill(); branch(x1, y1, a - .5, len * .72, w * .72, n - 1); branch(x1, y1, a + .45, len * .7, w * .7, n - 1); };
    branch(px + 16, py + 26, -Math.PI / 2 + (hash(x, 1) - .5) * .4, 11, 4.4, 4); m.globalAlpha = 1; m.lineCap = 'butt';
  }
  function lwWreck(m) { // what is left of the pirate ship, half buried in the sand
    const T = TILE; m.save(); m.translate(46 * T, 10.4 * T); m.rotate(-.16);
    m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(10, 20, 8.6 * T, 2.6 * T, 0, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#2a1e16'; m.beginPath(); m.moveTo(-8 * T, -1.2 * T); m.quadraticCurveTo(0, -3.4 * T, 7 * T, -1.6 * T); m.lineTo(8.4 * T, 0); m.lineTo(7 * T, 1.6 * T); m.quadraticCurveTo(0, 3.4 * T, -8 * T, 1.2 * T); m.closePath(); m.fill();
    m.fillStyle = '#4a3624'; m.beginPath(); m.moveTo(-7.4 * T, -.9 * T); m.quadraticCurveTo(0, -2.8 * T, 6.6 * T, -1.2 * T); m.lineTo(6.6 * T, 1.2 * T); m.quadraticCurveTo(0, 2.8 * T, -7.4 * T, .9 * T); m.closePath(); m.fill();
    m.strokeStyle = 'rgba(20,12,6,.6)'; m.lineWidth = 1; for (let y = -2.4; y < 2.6; y += .4) { m.beginPath(); m.moveTo(-7.4 * T, y * T * .4); m.lineTo(6.6 * T, y * T * .5); m.stroke(); }
    m.fillStyle = '#0a1418'; m.beginPath(); m.moveTo(-1 * T, -1.4 * T); for (let k = 0; k < 9; k++) m.lineTo((-1 + k * .5) * T, (-1.4 + (k % 2 ? .5 : 0)) * T + (k > 4 ? (k - 4) * 8 : 0)); m.lineTo(3 * T, 1.8 * T); m.lineTo(-.6 * T, 1.4 * T); m.closePath(); m.fill(); // the hole the Kraken tore
    m.strokeStyle = '#3a2a1c'; m.lineWidth = 5; for (let k = 0; k < 6; k++) { m.beginPath(); m.moveTo((-.4 + k * .6) * T, -1.5 * T); m.quadraticCurveTo((-.2 + k * .6) * T, 0, (-.4 + k * .6) * T, 1.5 * T); m.stroke(); } // ribs
    m.fillStyle = 'rgba(70,120,70,.35)'; for (let k = 0; k < 40; k++) { m.beginPath(); m.arc((hash(k, 4) - .5) * 14 * T, (hash(k, 9) - .5) * 4 * T, 2 + hash(k, 2) * 4, 0, Math.PI * 2); m.fill(); } // weed growing on it
    m.restore();
    m.save(); m.translate(52 * T, 12.6 * T); m.rotate(.5); m.fillStyle = '#3a2814'; m.fillRect(0, -5, 6 * T, 10); m.fillStyle = 'rgba(200,190,160,.5)'; m.beginPath(); m.moveTo(2 * T, -5); m.quadraticCurveTo(3 * T, -40, 4.6 * T, -6); m.fill(); m.restore(); // the broken mast and a torn sail
    m.fillStyle = '#222228'; m.save(); m.translate(37.4 * T, 12.8 * T); m.rotate(.9); m.beginPath(); m.roundRect(-14, -6, 30, 12, 5); m.fill(); m.restore(); // a cannon in the sand
    m.fillStyle = '#4a2a14'; m.fillRect(55 * T, 15 * T, 26, 16); m.fillStyle = '#c8962e'; m.fillRect(55 * T, 15 * T + 6, 26, 2); m.fillStyle = '#ffd34a'; for (const [ox, oy] of [[30, 10], [34, 16], [-4, 14], [28, 20]]) { m.beginPath(); m.arc(55 * T + ox, 15 * T + oy, 2.4, 0, Math.PI * 2); m.fill(); }
    m.fillStyle = '#141414'; m.save(); m.translate(44 * T, 15.6 * T); m.rotate(-.3); m.beginPath(); m.moveTo(0, 0); for (let k = 0; k <= 6; k++) m.lineTo(k * 6, (k % 2 ? 4 : 0)); m.lineTo(36, 22); m.lineTo(0, 20); m.fill(); m.fillStyle = '#e8e8e8'; m.beginPath(); m.arc(16, 10, 4, 0, Math.PI * 2); m.fill(); m.restore(); // the black flag, torn
  }

  // ---------- state ----------
  function lwGroups() {
    const L = [], KINDS = [['shark', 'shark'], ['jelly', 'jelly', 'jelly'], ['siren', 'shark'], ['shark', 'shark', 'jelly'], ['siren', 'jelly', 'jelly'], ['shark', 'siren', 'shark'], ['jelly', 'siren', 'jelly', 'shark']];
    for (let x = 12; x < 88; x += 6 + Math.floor(hash(x, 4) * 4)) L.push({ x: x * TILE, y: (3 + hash(x, 8) * 16) * TILE, kinds: KINDS[Math.min(KINDS.length - 1, Math.floor(x / 88 * 4 + hash(x, 2) * 3))], done: false });
    return L;
  }
  function lwOnEnter() {
    const T = TILE, V = city.lw = { t: 0, ph: 'swim', et: 0, once: {}, groups: lwGroups(), bub: [], steam: [], snow: [], songs: [], zones: [], whirl: null, tail: null, fish: [], kelp: [], vents: [], boss: null, eyesDeep: 0, card: -1, shadow: 0, pcl: 0, deb: [], heat: 0 };
    for (let i = 0; i < 70; i++) V.snow.push({ x: Math.random() * 120 * T, y: Math.random() * LW_R * T, s: .6 + Math.random() * 1.6, ph: Math.random() * 6 });
    for (let i = 0; i < 11; i++) { const x = (i < 8 ? 10 + i * 11 : 94 + (i - 8) * 6) * T, y = (4 + hash(i, 3) * 14) * T; V.fish.push({ x, y, vx: 30, vy: 0, wx: x, wy: y, n: 9 + i % 3 * 3, col: ['#d8e0e8', '#f0c84a', '#7ab8e8', '#e8907a', '#c8e8a8', '#f0e070', '#a8d8f0', '#ff9a5a', '#d8e0e8', '#f0c84a', '#7ab8e8'][i], flee: 0, m: Array.from({ length: 16 }, (_, k) => ({ ox: (hash(k, i) - .5) * 60, oy: (hash(i, k) - .5) * 40, ph: k })) }); }
    for (let x = 4; x < 108; x += 2.2) for (const top of [true, false]) if (hash(x * 3, top ? 1 : 2) > .45) { const y = top ? 1.3 + hash(x, 5) * 1.4 : 19.4 + hash(x, 6) * 1.2; if (!solidAt(x * T, y * T)) V.kelp.push({ x: x * T + hash(x, 7) * 20, y: y * T, h: 60 + hash(x, top ? 3 : 4) * 70, ph: Math.random() * 6, top }); }
    for (const [x, y] of LW_VENTS) V.vents.push({ x: x * T, y: y * T, ph: Math.random() * 6 });
    V.fauna = [['turtle', 24, 6], ['turtle', 70, 16], ['turtle', 100, 5], ['ray', 40, 15], ['ray', 84, 8], ['ray', 104, 16], ['crab', 8, 18], ['crab', 33, 4], ['crab', 58, 19], ['crab', 80, 3], ['crab', 97, 18], ['crab', 102, 12], ['crab', 95, 7], ['eel', 50, 17], ['eel', 89, 4]].map(([k, x, y], i) => ({ k, x: x * T, y: y * T, hx: x * T, hy: y * T, vx: 0, vy: 0, ph: i * 1.7, flee: 0, gone: 0 }));
  }
  function lwBubble(V, x, y, r, vy, life) { if (V.bub.length < 260) V.bub.push({ x, y, r: r || 1.5 + Math.random() * 2.5, vy: vy || -(30 + Math.random() * 40), t: 0, life: life || 1.2 + Math.random(), ph: Math.random() * 6 }); }
  function lwHurt(src, dmg) { const d = dragon; if (d.dead || d.fly || d.inv > 0) return false; hurtDragon({ x: src.x, y: src.y, dmg }); return true; }

  // ---------- the minions: sharks, sirens, electric jellyfish ----------
  function lwSpawnMob(kind, x, y) {
    spawnHero('wolf', x, y); const m = heroes[heroes.length - 1]; m.lwMob = kind; m.fadeIn = 1; m.ai = lwMobAI; m.drawFn = lwMobDraw; m.wt = 0; m.ws = 'go'; m.cdA = 1 + Math.random() * 2; m.ph = Math.random() * 6; m.anchored = false;
    if (kind === 'shark') { m.r = 12; m.maxHp = m.hp = Math.round(m.maxHp * 1.3); m.dmg *= 1.1; m.orb = Math.random() < .5 ? 1 : -1; }
    else if (kind === 'siren') { m.r = 10; m.maxHp = m.hp = Math.round(m.maxHp * 1.1); m.hair = ['#2ab8a8', '#a86ad8', '#e8a83a'][Math.floor(Math.random() * 3)]; }
    else { m.r = 11; m.maxHp = m.hp = Math.round(m.maxHp * .8); m.dmg *= .9; m.hue = Math.random() < .5 ? 190 : 285; }
    const V = city.lw; for (let k = 0; k < 8; k++) lwBubble(V, x + (Math.random() - .5) * 24, y + (Math.random() - .5) * 16);
    return m;
  }
  function lwSteer(m, tx, ty, sp, k, dt) { const ax = tx - m.x, ay = ty - m.y, al = Math.hypot(ax, ay) || 1; m.vx += (ax / al * sp - m.vx) * Math.min(1, dt * k); m.vy += (ay / al * sp - m.vy) * Math.min(1, dt * k); }
  function lwMobAI(m, dt) {
    const d = dragon, V = city.lw; m.wt += dt; m.cdA -= dt; m.fadeIn = Math.max(0, (m.fadeIn || 0) - dt * 1.5);
    if (m.lwFlee) { // the Leviathan is coming: they scatter in terror
      m.fleeT = (m.fleeT || 0) + dt; const ax = m.x - LW_TX, ay = m.y - LW_TY, al = Math.hypot(ax, ay) || 1, sp = m.lwMob === 'shark' ? 340 : m.lwMob === 'siren' ? 240 : 120;
      if (m.fleeT > .6) { m.x += (ax / al * sp - 60) * dt; m.y += ay / al * sp * .5 * dt + (m.lwMob === 'jelly' ? 30 * dt : 0); m.face = -1; if (Math.random() < .5) lwBubble(V, m.x, m.y); }
      else { m.x += Math.sin(m.fleeT * 70) * 1.4; }
      if (m.fleeT > 3.2) { m.state = 'dead'; m.deadT = 99; m.hp = 0; } return;
    }
    if (d.dead) { m.vx *= .95; m.vy *= .95; moveBody(m, dt, m.r); return; }
    const dx = d.x - m.x, dy = d.y - m.y, dist = Math.hypot(dx, dy) || 1;
    if (m.lwMob === 'shark') {
      if (m.ws === 'go' || m.ws === 'circle') { m.ws = 'circle'; const a = Math.atan2(m.y - d.y, m.x - d.x) + m.orb * 1.1 * dt * 2, R = 125; lwSteer(m, d.x + Math.cos(a) * R, d.y + Math.sin(a) * R * .75, 150, 3, dt); if (m.cdA <= 0 && dist < 260) { m.ws = 'aim'; m.wt = 0; } }
      else if (m.ws === 'aim') { m.vx *= .86; m.vy *= .86; m.ax = dx / dist; m.ay = dy / dist; if (m.wt > .55) { m.ws = 'dash'; m.wt = 0; m.hitD = false; sfx('claw'); } }
      else if (m.ws === 'dash') { m.vx = m.ax * 330; m.vy = m.ay * 330; if (!m.hitD && dist < 22 && lwHurt(m, m.dmg * 1.2)) { m.hitD = true; nudge(d, m.ax, m.ay, 220, .12); burst(d.x, d.y - 6, 8, [220, 80, 80]); } if (m.wt > .42) { m.ws = 'rec'; m.wt = 0; } if (Math.random() < .6) lwBubble(V, m.x - m.ax * 14, m.y - m.ay * 6); }
      else if (m.ws === 'rec') { m.vx *= .9; m.vy *= .9; if (m.wt > .7) { m.ws = 'circle'; m.cdA = 2 + Math.random() * 1.5; m.orb = -m.orb; } }
    } else if (m.lwMob === 'siren') {
      const want = 190, R = dist < want - 30 ? -1 : dist > want + 40 ? 1 : 0, side = Math.sin(m.t * .6 + m.ph); lwSteer(m, m.x + dx / dist * R * 60 - dy / dist * side * 40, m.y + dy / dist * R * 60 + dx / dist * side * 40, 70, 2, dt);
      if (m.ws === 'go' && m.cdA <= 0 && dist < 330) { m.ws = 'sing'; m.wt = 0; }
      if (m.ws === 'sing') { m.vx *= .9; m.vy *= .9; if (m.wt > .9 && !m.sung) { m.sung = true; for (let k = -1; k <= 1; k++) { const a = Math.atan2(dy, dx) + k * .22; V.songs.push({ x: m.x + Math.cos(a) * 10, y: m.y - 14, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125, t: 0, dmg: m.dmg * .6, src: m }); } } if (m.wt > 1.4) { m.ws = 'go'; m.sung = false; m.cdA = 3 + Math.random(); } }
    } else {
      const pulse = Math.max(0, Math.sin(m.t * 2.6 + m.ph)); lwSteer(m, d.x, d.y, 18 + pulse * 46, 1.4, dt);
      if (dist < 20 && (m.touchCd || 0) <= 0) { m.touchCd = .9; if (lwHurt(m, m.dmg * .55)) { d.slowT = Math.max(d.slowT || 0, .7); floatTxt(d.x, d.y - 26, '⚡'); } } m.touchCd = (m.touchCd || 0) - dt;
      if (m.ws === 'go' && m.cdA <= 0 && dist < 150) { m.ws = 'charge'; m.wt = 0; }
      if (m.ws === 'charge') { m.vx *= .9; m.vy *= .9; if (m.wt > 1) { m.ws = 'go'; m.cdA = 4 + Math.random() * 1.5; vfx.push({ kind: 'ripple', x: m.x, y: m.y, t: 0, max: .45, r: 78, col: '160,230,255' }); sfx('hit'); if (dist < 72 && lwHurt(m, m.dmg * .9)) d.slowT = Math.max(d.slowT || 0, 1.2); for (let k = 0; k < 10; k++) sparks.push({ x: m.x, y: m.y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 200, life: 0, max: .25, col: [190, 240, 255] }); } }
    }
    if (Math.abs(m.vx) > 4) m.face = m.vx > 0 ? 1 : -1;
    moveBody(m, dt, m.r);
  }
  function lwMobDraw(m, time) {
    const dead = m.state === 'dead'; if (dead && m.deadT > 50) return;
    const fl = m.hurtFlash > 0 && Math.floor(m.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, a0 = (1 - (m.fadeIn || 0)) * (dead ? Math.max(0, 1 - m.deadT / 1.6) : 1);
    if (a0 <= 0) return; const bob = Math.sin(time * 2 + m.ph) * 2.5;
    ctx.save(); ctx.globalAlpha = a0;
    ctx.fillStyle = 'rgba(0,10,20,.22)'; ctx.beginPath(); ctx.ellipse(m.x, m.y + 16, m.lwMob === 'shark' ? 18 : 9, 3.4, 0, 0, Math.PI * 2); ctx.fill(); // its shadow on the sand, far below
    ctx.translate(m.x, m.y - 6 + bob - (dead ? m.deadT * 16 : 0));
    if (m.lwMob === 'shark') lwSharkDraw(m, time, C, dead);
    else if (m.lwMob === 'siren') lwSirenDraw(m, time, C, dead);
    else lwJellyDraw(m, time, C, dead);
    ctx.restore();
    if (!dead && !m.lwFlee) { const w = 22, k = Math.max(0, m.hp / m.maxHp), top = m.y - (m.lwMob === 'siren' ? 44 : 32); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(m.x - w / 2 - 1, top, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(m.x - w / 2, top + 1, w * k, 3); }
    if (!dead && (m.ws === 'aim' || m.ws === 'sing' || m.ws === 'charge') || m.lwFlee && m.fleeT < 1.2) { ctx.fillStyle = m.lwFlee ? '#ffffff' : '#ffdf4a'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center'; ctx.fillText(m.lwFlee ? '‼' : '!', m.x, m.y - (m.lwMob === 'siren' ? 50 : 38)); }
  }
  function lwSharkDraw(m, time, C, dead) {
    const f = m.face || 1, sw = Math.sin(time * (m.ws === 'dash' ? 22 : 8) + m.ph) * (m.ws === 'dash' ? .5 : .28), open = m.ws === 'dash' || m.ws === 'aim' ? 1 : 0;
    ctx.scale(f, 1); if (dead) ctx.scale(1, -1); ctx.rotate(m.ws === 'aim' ? -.12 : 0);
    ctx.save(); ctx.translate(-20, 0); ctx.rotate(sw); ctx.fillStyle = C('#5a6e7e'); ctx.beginPath(); ctx.moveTo(2, -2); ctx.lineTo(-12, -14); ctx.quadraticCurveTo(-8, -2, -10, 10); ctx.lineTo(2, 2); ctx.closePath(); ctx.fill(); ctx.restore(); // the tail
    const g = ctx.createLinearGradient(0, -9, 0, 9); g.addColorStop(0, C('#4a5e70')); g.addColorStop(.55, C('#7a8e9c')); g.addColorStop(.6, C('#e8ecee')); g.addColorStop(1, C('#c8d0d4')); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.quadraticCurveTo(-10, -9, 8, -8); ctx.quadraticCurveTo(22, -6, 26, 0); ctx.quadraticCurveTo(22, 5 + open * 2, 10, 7); ctx.quadraticCurveTo(-6, 8, -22, 0); ctx.fill();
    ctx.fillStyle = C('#3e5262'); ctx.beginPath(); ctx.moveTo(-4, -8); ctx.quadraticCurveTo(0, -20, 6, -21); ctx.quadraticCurveTo(4, -12, 6, -7.4); ctx.fill(); // dorsal fin
    ctx.fillStyle = C('#4a5e70'); ctx.beginPath(); ctx.moveTo(2, 4); ctx.lineTo(-6, 13 + Math.sin(time * 6) * 1.5); ctx.lineTo(8, 6); ctx.fill(); // pectoral fin
    ctx.strokeStyle = 'rgba(20,30,40,.6)'; ctx.lineWidth = .8; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(10 - k * 2, -3); ctx.quadraticCurveTo(9 - k * 2, 0, 10 - k * 2, 3); ctx.stroke(); } // gills
    ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.arc(19, -3, 1.4, 0, Math.PI * 2); ctx.fill();
    if (open) { ctx.fillStyle = '#5a1a20'; ctx.beginPath(); ctx.moveTo(14, 3); ctx.quadraticCurveTo(22, 2, 25, 1); ctx.quadraticCurveTo(22, 7, 13, 6); ctx.fill(); ctx.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(15 + k * 2, 3); ctx.lineTo(16 + k * 2, 5); ctx.lineTo(17 + k * 2, 3); ctx.fill(); } }
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(-4, -6); ctx.stroke(); // an old scar
  }
  function lwSirenDraw(m, time, C, dead) {
    const f = m.face || 1, sing = m.ws === 'sing', t = time + m.ph, tw = Math.sin(t * 3) * .35;
    ctx.scale(f * 1.15, 1.15);
    for (let k = 0; k < 6; k++) { ctx.strokeStyle = C(m.hair); ctx.globalAlpha *= 1; ctx.lineWidth = 2.2 - k * .2; ctx.beginPath(); ctx.moveTo(-1, -18); ctx.bezierCurveTo(-8 - k, -14 + Math.sin(t * 2 + k) * 3, -12 - k * 2, -4 + Math.sin(t * 2.4 + k) * 4, -16 - k, 6 + Math.sin(t * 2 + k * .7) * 5); ctx.stroke(); } // long hair floating
    ctx.save(); ctx.translate(0, 4); ctx.rotate(tw * .5); // the fish tail
    const tg = ctx.createLinearGradient(-4, 0, 4, 22); tg.addColorStop(0, C('#2a9a8a')); tg.addColorStop(1, C('#1a5a7a')); ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-4.4, 0); ctx.quadraticCurveTo(-5, 12, -1, 20); ctx.lineTo(1.4, 20); ctx.quadraticCurveTo(5, 12, 4.4, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(180,255,240,.4)'; ctx.lineWidth = .6; for (let y = 3; y < 18; y += 3) for (let x = -3; x <= 3; x += 3) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI); ctx.stroke(); }
    ctx.save(); ctx.translate(0, 20); ctx.rotate(tw); ctx.fillStyle = C('#3ac8b0'); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, 4, -9, 10); ctx.quadraticCurveTo(-3, 6, 0, 4); ctx.quadraticCurveTo(3, 6, 9, 10); ctx.quadraticCurveTo(10, 4, 0, 0); ctx.fill(); ctx.restore();
    ctx.restore();
    ctx.fillStyle = C('#e8c0a0'); ctx.beginPath(); ctx.roundRect(-3.6, -12, 7.2, 13, 3); ctx.fill(); // body
    ctx.fillStyle = C('#e8d8f0'); for (const sx of [-1.8, 1.8]) { ctx.beginPath(); ctx.arc(sx, -7, 2, 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = C('#b88ac8'); ctx.lineWidth = .6; for (const sx of [-1.8, 1.8]) for (let s = 0; s < 3; s++) { ctx.beginPath(); ctx.moveTo(sx, -7); ctx.lineTo(sx - 1.4 + s * 1.4, -9); ctx.stroke(); } // seashells
    ctx.strokeStyle = C('#e8c0a0'); ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(2.6, -9); ctx.lineTo(7 + (sing ? 2 : 0), sing ? -16 : -4 + Math.sin(t * 2) * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2.6, -9); ctx.lineTo(-6, -3 + Math.sin(t * 2 + 1) * 2); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = C('#f0cca8'); ctx.beginPath(); ctx.arc(0, -16.5, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C(m.hair); ctx.beginPath(); ctx.arc(-.4, -18, 4.8, Math.PI * .9, Math.PI * 2.05); ctx.fill();
    ctx.fillStyle = '#1a4a5a'; ctx.fillRect(1.6, -17.4, 1.2, 1.2); ctx.fillStyle = sing ? '#a02040' : '#c86878'; ctx.beginPath(); ctx.ellipse(2.8, -14, .9, sing ? 1.4 : .5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C('#ffd34a'); ctx.beginPath(); ctx.moveTo(-3.6, -21); ctx.lineTo(-2, -24); ctx.lineTo(0, -21.4); ctx.lineTo(2, -24); ctx.lineTo(3.4, -21); ctx.fill(); // a little crown of shell and gold
    if (sing) { ctx.fillStyle = `rgba(200,240,255,${.6 + Math.sin(time * 10) * .3})`; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.fillText('♪', 10, -22 - (m.wt * 12) % 10); ctx.fillText('♫', 15, -14 - (m.wt * 9) % 10); }
  }
  function lwJellyDraw(m, time, C, dead) {
    const p = Math.max(0, Math.sin(time * 2.6 + m.ph)), ch = m.ws === 'charge', w = 12 + p * 3, h = 10 - p * 2.6, hu = m.hue;
    ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -2, 1, 0, -2, 30 + (ch ? 18 : 0)); g.addColorStop(0, `hsla(${hu},90%,70%,${ch ? .45 : .22})`); g.addColorStop(1, `hsla(${hu},90%,60%,0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -2, 48, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
    for (let k = 0; k < 7; k++) { const x0 = -w * .8 + k * w * .27; ctx.strokeStyle = `hsla(${hu},80%,${ch ? 85 : 72}%,.55)`; ctx.lineWidth = k % 2 ? .8 : 1.4; ctx.beginPath(); ctx.moveTo(x0, 2); for (let s = 1; s <= 6; s++) ctx.lineTo(x0 + Math.sin(time * 3 + k + s * .8) * (2 + s * .6), 2 + s * (4 + (1 - p) * 1.2)); ctx.stroke(); } // trailing tentacles
    ctx.fillStyle = `hsla(${hu},70%,75%,.25)`; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(-3 + k * 2, 6 + k * 2 + Math.sin(time * 2 + k) * 2, 1.6, 6, 0, 0, Math.PI * 2); ctx.fill(); } // oral arms
    const bg = ctx.createRadialGradient(-2, -h, 1, 0, -2, w * 1.2); bg.addColorStop(0, `hsla(${hu},90%,92%,.95)`); bg.addColorStop(.6, `hsla(${hu},80%,65%,.6)`); bg.addColorStop(1, `hsla(${hu},80%,45%,.35)`); ctx.fillStyle = bg;
    ctx.beginPath(); ctx.moveTo(-w, 2); ctx.bezierCurveTo(-w, -h * 1.6, w, -h * 1.6, w, 2); for (let k = 4; k >= -4; k--) ctx.lineTo(k / 4 * w, 2 + (k % 2 ? 2 : 0)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = `hsla(${hu},90%,85%,.6)`; ctx.lineWidth = .7; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * w * .2, -h * .9); ctx.quadraticCurveTo(k * w * .35, -h * .2, k * w * .45, 2); ctx.stroke(); }
    ctx.fillStyle = `hsla(${hu},100%,85%,${.5 + p * .4})`; for (const [x, y] of [[-3, -3], [2, -4], [0, -1]]) { ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill(); }
    if (ch && Math.random() < .7) { ctx.strokeStyle = 'rgba(220,250,255,.9)'; ctx.lineWidth = 1; ctx.beginPath(); let x = (Math.random() - .5) * 20, y = -4; ctx.moveTo(x, y); for (let s = 0; s < 4; s++) { x += (Math.random() - .5) * 16; y += (Math.random() - .3) * 10; ctx.lineTo(x, y); } ctx.stroke(); }
  }

  // ---------- the Leviathan: one of its seven heads ----------
  function lwSpawnBoss() {
    const V = city.lw, L = BOSS_LV.v2abismo || 20, HP = bossPool(L, 75);
    spawnHero('knight', LW_TX, LW_TY); const h = heroes[heroes.length - 1];
    Object.assign(h, { lwBoss: true, boss: true, bossName: 'Leviatán', barCol: '#2fc8b0', barColE: '#ff6a2a', enrageTag: ' · el abismo hierve', r: 54, speed: 0, dmg: bossDmgAt(L), maxHp: HP, hp: HP, face: -1, anchored: true, ai: lwBossAI, drawFn: lwBossDraw, takenFn: (hh, a) => lwTaken(hh, a), onKill: lwBossKill, hitFn: lwHitFn });
    h.lw = { s: .18, fog: 1, hx: LW_TX - 20, hy: LW_TY + 30, tx: LW_TX - 20, ty: LW_TY + 30, ang: 0, jaw: 0, jawT: 0, eye: 0, ws: 'intro', wt: 0, cd: 1.4, last: '', charge: 0, seal: 0, sealN: 0, flinch: 0, neck: [], tick: 0, beam: null, said: {} };
    V.boss = h; lwPlace(h); return h;
  }
  function lwXf(L, lx, ly) { const c = Math.cos(L.ang), s = Math.sin(L.ang), u = -lx * L.s, v = ly * L.s; return [L.hx + u * c - v * s, L.hy + u * s + v * c]; } // the head's local point → world (it faces left)
  function lwPlace(h) { const L = h.lw, [cx, cy] = lwXf(L, 30, -8); h.x = cx; h.y = cy; }
  function lwHitFn(h, x, y) { const res = { p: [h.x, h.y], d: 1e9 }; lwHitPart(h.lw, x, y, res); const V = city && city.lw; if (V && V.xh) for (const X of V.xh) lwHitPart(X, x, y, res); return res.p; } // anywhere on any head or neck
  function lwHitPart(L, x, y, res) {
    const [cx, cy] = lwXf(L, 30, -6), rx = 95 * L.s, ry = 38 * L.s, nx = (x - cx) / rx, ny = (y - cy) / ry, n = Math.hypot(nx, ny), p = n <= 1 ? [x, y] : [cx + nx / n * rx, cy + ny / n * ry], bd = Math.hypot(p[0] - x, p[1] - y);
    if (bd < res.d) { res.d = bd; res.p = p; }
    for (const [px, py, w] of L.neck) { const dd = Math.hypot(px - x, py - y) - w * .5; if (dd < res.d) { res.d = dd; res.p = dd <= 0 ? [x, y] : [px + (x - px) * (w * .5) / (dd + w * .5), py + (y - py) * (w * .5) / (dd + w * .5)]; } }
  }
  function lwTaken(h, a) { const L = h.lw; if (!L || L.ws === 'intro' || L.ws === 'dying' || L.ws === 'heads' || L.s < .9) return 0; L.flinch = Math.min(1, L.flinch + .25); const m = city.lw && city.lw.xh ? .8 : 1; if (L.ws === 'bite' && L.wt > 1.15 && L.wt < 2.4) return a * 1.6 * m; return a * m; } // (with all seven heads out it takes 20% less)
  const LW_JAW = .34;
  function lwMouth(L) { const J = Math.max(0, Math.min(1, L.jaw)) * LW_JAW, lx = 74, ly = (5 + 8 + (lx + 38) * Math.sin(J)) / 2; return lwXf(L, lx + 4, ly); } // between the jaws, well inside the mouth
  function lwAim(L, x, y) { const [mx, my] = lwMouth(L); return Math.atan2(y - my, x - mx); }
  function lwHeadAngFor(A) { let a = A + Math.PI; while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return Math.max(-.75, Math.min(.75, a)); }
  function lwPick(h) {
    const L = h.lw, p2 = h.hp < h.maxHp * .5, d = dragon, o = ['bite', 'beam', 'boil', 'tail'].concat(city.lw.whirl ? [] : ['whirl'], p2 ? ['boil', 'beam'] : []).filter(k => k !== L.last);
    let k = o[Math.floor(Math.random() * o.length)]; if (Math.hypot(d.x - h.x, d.y - h.y) > 330 && Math.random() < .6) k = Math.random() < .5 ? 'beam' : 'boil';
    L.ws = k; L.wt = 0; L.f = 0; L.last = k; vkSnd('warn');
  }
  function lwBossAI(h, dt) {
    const L = h.lw, V = city.lw, d = dragon, T = TILE, p2 = h.hp < h.maxHp * .5; h.vx = h.vy = 0; L.wt += dt; L.flinch = Math.max(0, L.flinch - dt * 2.5);
    const t = h.t, sway = () => { L.tx = LW_HX + Math.sin(t * .6) * 46 + Math.max(-40, Math.min(40, (d.x - LW_HX) * .12)); L.ty = LW_HY + Math.sin(t * 1.2) * 34 + Math.max(-60, Math.min(60, (d.y - LW_HY) * .3)); }; // it never holds still: a slow figure of eight, like a serpent in the water
    let follow = 2.4, angT = lwHeadAngFor(lwAim(L, d.x, d.y));
    L.seal = Math.max(0, L.seal - dt); L.charge = Math.max(0, L.charge - dt * 2); L.eye = Math.min(1, L.eye + dt);
    lwXHUpdate(h, dt);
    if (L.ws === 'intro' || L.ws === 'dying') { lwPlace(h); return; }
    if (!h.enraged && p2) { h.enraged = true; shake = 1.2; vkSnd('boom'); say('🔥 ¡El Leviatán se enfurece: el abismo hierve!', '#ff8a4a', true); L.jawT = 1; }
    if (h.hp < h.maxHp * .3 && !L.said.h7 && L.ws === 'idle') { L.said.h7 = true; L.ws = 'heads'; L.wt = 0; L.f = 0; V.zones = []; V.whirl = null; }
    if (L.ws === 'idle') { sway(); L.jawT = .08 + Math.max(0, Math.sin(t * .9)) * .1; L.cd -= dt; if (L.cd <= 0 && !d.dead) lwPick(h); }
    else if (L.ws === 'bite') { // it pulls back... and lunges with its jaws open
      if (L.wt < .9) { L.tx = LW_HX + 60; L.ty = LW_HY - 30; L.jawT = .5; if (L.wt < .62) { L.bx = d.x + (d.vx || 0) * .25; L.by = d.y + (d.vy || 0) * .25; } }
      else if (L.wt < 1.15) { L.jawT = 1; follow = 14; const [ox, oy] = lwXf(L, 30, -6); L.tx = L.hx + (L.bx - ox); L.ty = L.hy + (L.by - oy) - Math.sin((L.wt - .9) / .25 * Math.PI) * 70; angT = lwHeadAngFor(Math.atan2(L.by - L.hy, L.bx - L.hx)); }
      else { if (!L.f) { L.f = 1; L.jawT = 0; L.jaw = 0; shake = Math.max(shake, .7); sfx('claw'); vkSnd('boom'); if (Math.hypot(d.x - L.bx, d.y - L.by) < 56 && lwHurt({ x: L.bx, y: L.by }, h.dmg * 1.7)) nudge(d, d.x - L.bx || 1, d.y - L.by, 300, .16); for (let k = 0; k < 24; k++) lwBubble(V, L.bx + (Math.random() - .5) * 70, L.by + (Math.random() - .5) * 40, 2 + Math.random() * 3); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: L.bx, y: L.by, t: -k * .1, max: .6, r: 100, col: '160,210,230' }); if (!V.saidHit) { V.saidHit = true; floatTxt(L.bx, L.by - 70, '¡Ahora! ¡Golpéalo!'); } }
        follow = .6; angT = L.ang; if (L.wt > 2.4) { sway(); follow = 2; } if (L.wt > 3) { L.ws = 'idle'; L.cd = p2 ? 1 : 1.6; } }
    }
    else if (L.ws === 'beam') { // "out of his mouth go burning lamps": a jet of boiling fire that sweeps the water
      sway(); L.tx += 30; follow = 2;
      if (L.wt < 1.1) { L.jawT = .55; L.charge = Math.min(1, L.wt / 1.1); if (L.wt < .85) L.a0 = lwAim(L, d.x, d.y); angT = lwHeadAngFor(L.a0); L.dir = L.dir || (Math.random() < .5 ? -1 : 1); if (Math.random() < .7) { const [nx, ny] = lwXf(L, 106, -14); lwBubble(V, nx, ny, 2, -50); } }
      else { const dur = p2 ? 2.6 : 1.8, k = Math.min(1, (L.wt - 1.1) / dur), sw = p2 ? Math.sin(k * Math.PI * 2) * .6 : -.55 + 1.1 * k, A = L.a0 + L.dir * sw; L.jawT = .85; L.charge = 1; angT = lwHeadAngFor(A); const [mx, my] = lwMouth(L), len = 600, ex = mx + Math.cos(A) * len, ey = my + Math.sin(A) * len; L.beam = { mx, my, ex, ey, A };
        L.tick -= dt; if (L.tick <= 0) { L.tick = .2; const vx = ex - mx, vy = ey - my, q = Math.max(0, Math.min(1, ((d.x - mx) * vx + (d.y - my) * vy) / (vx * vx + vy * vy))), dd = Math.hypot(d.x - (mx + vx * q), d.y - (my + vy * q)); if (dd < 24) lwHurt({ x: mx, y: my }, h.dmg * .45); for (const m of heroes) if (m.lwMob && m.state !== 'dead') { const qm = Math.max(0, Math.min(1, ((m.x - mx) * vx + (m.y - my) * vy) / (vx * vx + vy * vy))); if (Math.hypot(m.x - (mx + vx * qm), m.y - (my + vy * qm)) < 24) { m.hp -= 40; m.hurtFlash = .2; if (m.hp <= 0) killHero(m); } } }
        if (Math.random() < .9) { const q = Math.random(); lwBubble(V, mx + (ex - mx) * q + (Math.random() - .5) * 20, my + (ey - my) * q + (Math.random() - .5) * 20, 2 + Math.random() * 3); }
        shake = Math.max(shake, .15); if (k >= 1) { L.beam = null; L.ws = 'idle'; L.cd = p2 ? 1.1 : 1.7; L.dir = 0; } }
    }
    else if (L.ws === 'boil') { // "he makes the deep boil like a pot": patches of water start to bubble, then scald
      sway(); L.ty -= 20; L.jawT = L.wt < 1 ? 1 : .2;
      if (!L.f && L.wt > .45) { L.f = 1; shake = Math.max(shake, .6); vkSnd('boom'); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: L.hx, y: L.hy, t: -k * .12, max: .8, r: 160, col: '255,140,80' }); const n = p2 ? 7 : 5;
        for (let i = 0; i < n; i++) { let x = d.x, y = d.y; if (i) for (let tr = 0; tr < 14; tr++) { const a = Math.random() * 6.283, r = 70 + Math.random() * 190; x = d.x + Math.cos(a) * r; y = d.y + Math.sin(a) * r * .75; if (lwOpen(x, y) && x < 111 * T) break; } V.zones.push({ x, y, r: 56 + Math.random() * 14, t: -i * .12, warn: 1.4, live: p2 ? 5.5 : 4.5, tick: 0, ph: Math.random() * 6 }); }
        if (!V.saidBoil) { V.saidBoil = true; say('💢 ¡El Leviatán hace hervir el agua! Sal de donde suben burbujas', '#ffb07a', true); } }
      if (L.wt > 2) { L.ws = 'idle'; L.cd = p2 ? .9 : 1.4; }
    }
    else if (L.ws === 'whirl') { // it coils in the trench and the sea turns into a whirlpool
      sway(); L.tx += 20; L.jawT = .3;
      if (!L.f && L.wt > .5) { L.f = 1; const x = Math.max(94 * T, Math.min(106 * T, d.x)), y = Math.max(4 * T, Math.min(18 * T, d.y)); V.whirl = { x, y, t: 0, life: p2 ? 5 : 4, tick: 0 }; say('🌀 ¡Un remolino!', '#9ad8ff', true); sfx('portal'); }
      if (L.wt > 1.6) { L.ws = 'idle'; L.cd = 1.2; }
    }
    else if (L.ws === 'tail') { // the tail rises out of the trench and sweeps across
      sway(); L.ty += 26; L.jawT = .2;
      if (!L.f) { L.f = 1; V.tail = { y: Math.max(2.6 * T, Math.min(19.4 * T, d.y)), t: 0, warn: p2 ? .95 : 1.2, hit: false }; }
      if (L.wt > 2.4) { L.ws = 'idle'; L.cd = p2 ? 1 : 1.5; }
    }
    else if (L.ws === 'heads') { // the other six heads rise out of the abyss, and from now on they fight too
      sway(); L.ty -= 30; L.jawT = L.wt < 2.8 ? 1 : .15;
      if (!L.f) { L.f = 1; shake = 1.6; vkSnd('boom'); vkSnd('warn'); if (navigator.vibrate) navigator.vibrate([150, 60, 300]); say('‼ ¡Las otras seis cabezas del Leviatán emergen del abismo!', '#ff8a6a', true); V.eyesDeep = 0; cine = { t: 0, x: 107.5 * T, y: 11.5 * T, len: 3.9 };
        V.xh = LW_XH.map(([x, y], i) => ({ rx: x * T, ry: y * T, hx: LW_TX + 10, hy: y * T + 40, tx: x * T, ty: y * T, s: .12, ang: -.5, jaw: 0, jawT: .5, eye: 0, flinch: 0, charge: 0, fog: 1, ph: i * 1.9, d: .22 * i, neck: [], busy: false }));
        for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: LW_TX - 40, y: LW_TY, t: -k * .15, max: 1.2, r: 360, col: '150,220,230' }); }
      h.hurtFlash = 0; if (L.wt < 2.6) shake = Math.max(shake, .45);
      if (L.wt > 3.6) { L.ws = 'idle'; L.cd = 1.4; V.xjT = 1.2; h.bossName = 'Leviatán · las siete cabezas'; }
    }
    L.hx += (L.tx - L.hx) * Math.min(1, dt * follow); L.hy += (L.ty - L.hy) * Math.min(1, dt * follow);
    L.ang += (angT - L.ang) * Math.min(1, dt * 3); L.jaw += (L.jawT - L.jaw) * Math.min(1, dt * 8);
    if (Math.random() < .2) { const [nx, ny] = lwXf(L, 106, -14); lwBubble(V, nx, ny, 1.4 + Math.random() * 1.6, -40); } if (Math.random() < .06) { const [nx, ny] = lwXf(L, 106, -14); smoke.push({ x: nx, y: ny, vx: (Math.random() - .5) * 20, vy: -18, life: 0, max: 1.4, size: 6 + Math.random() * 4 }); } // out of its nostrils goes smoke
    lwPlace(h);
    const [cx, cy] = lwXf(L, 30, -6), ex = (d.x - cx) / (90 * L.s), ey = (d.y - cy) / (34 * L.s); if (ex * ex + ey * ey < 1 && !d.fly) nudge(d, d.x - cx || 1, d.y - cy, 200, .1); // you can't swim through it
  }
  function lwXHUpdate(h, dt) { // the other six heads: they sway, watch you, and breathe fire in turn
    const V = city.lw, L = h.lw, d = dragon; if (!V.xh || V.xhStamp === V.t) return; V.xhStamp = V.t; const dying = L.ws === 'dying';
    for (const X of V.xh) {
      if (L.ws === 'heads') { const k = lwEase(Math.max(0, Math.min(1, (L.wt - .3 - X.d) / 1.9))); X.s = .12 + .52 * k; X.fog = 1 - k; X.eye = k; X.tx = LW_TX + 10 + (X.rx - LW_TX - 10) * k; X.ty = X.ry + 40 * (1 - k); X.jawT = k > .85 && L.wt < 3 ? 1 : .4; if (k > 0 && k < 1 && Math.random() < .4) lwBubble(V, X.hx + (Math.random() - .5) * 70, X.hy, 2.5, -90); }
      else if (dying) { const k = lwEase(Math.max(0, Math.min(1, (V.et - 1.6) / 3))); X.s = .64 - .5 * k; X.fog = k; X.eye = 1 - k; X.tx = X.rx + (LW_TX - X.rx) * k; X.ty = X.ry + 60 * k; X.jawT = V.et < 1.6 ? 1 : .2; }
      else { X.tx = X.rx + Math.sin(V.t * .7 + X.ph) * 28; X.ty = X.ry + Math.sin(V.t * 1.3 + X.ph) * 22; if (!X.busy) X.jawT = .08 + Math.max(0, Math.sin(V.t * .8 + X.ph)) * .15; }
      X.hx += (X.tx - X.hx) * Math.min(1, dt * 3); X.hy += (X.ty - X.hy) * Math.min(1, dt * 3);
      const [mx, my] = lwMouth(X), A = X.aimA !== undefined ? X.aimA : Math.atan2(d.y - my, d.x - mx); X.ang += (lwHeadAngFor(A) - X.ang) * Math.min(1, dt * 2.5);
      X.jaw += (X.jawT - X.jaw) * Math.min(1, dt * 8); X.flinch = Math.max(0, X.flinch - dt * 2.5); X.charge = Math.max(0, X.charge - dt * 2);
      if (Math.random() < .06) { const [nx, ny] = lwXf(X, 106, -14); lwBubble(V, nx, ny, 1.4, -40); }
    }
    if (L.ws !== 'heads' && !dying && !d.dead && V.ph === 'fight') { V.xjT = (V.xjT || 2) - dt; if (V.xjT <= 0) { const free = V.xh.map((_, i) => i).filter(i => !V.xh[i].busy); if (free.length) { const i = free[Math.floor(Math.random() * free.length)]; V.xh[i].busy = true; (V.jets = V.jets || []).push({ hi: i, ph: 'aim', t: 0, x: 0, y: 0 }); vkSnd('warn'); } V.xjT = 1.7; } }
  }
  function lwXHDraw(h, time) {
    const V = city.lw; if (!V || !V.xh) return;
    for (const X of V.xh) { if (X.s < .13 && X.fog > .95) continue; const t = time + X.ph; ctx.save(); ctx.globalAlpha = 1 - X.fog * .75;
      const [nx, ny] = lwXf(X, -58, -6), base = [LW_TX + 24, X.ry + 60], P = lwWave(lwBez(base, [base[0] - 30, base[1] - 110 * X.s], [nx + 130 * X.s, ny + 50 * X.s], [nx, ny], 12), t, 12 * X.s, 6), w0 = 92 * X.s, w1 = 64 * X.s;
      X.neck = P.map((p, i) => [p[0], p[1], w0 + (w1 - w0) * i / 12]); lwTube(P, w0, w1, LW_PAL, t, true, 1); lwHead(X, t, h); ctx.restore(); }
  }
  function lwBossKill(h) {
    if (!h.lwBoss) return false; const L = h.lw, V = city.lw;
    if (L.ws !== 'dying') { L.ws = 'dying'; L.wt = 0; h.hp = 1; V.ph = 'dying'; V.et = 0; V.zones = []; V.whirl = null; V.tail = null; V.jets = null; L.beam = null; V.songs = []; for (const m of heroes) if (m.lwMob && m.state !== 'dead') { m.lwFlee = true; m.fleeT = 0; } cine = { t: 0, x: LW_AX + 60, y: LW_AY - 40, len: 9999 }; shake = 1.4; vkSnd('boom'); }
    return true;
  }

  // ---------- update ----------
  function lwUpdate(dt) {
    const V = city && city.lw; if (!V) return; const d = dragon, T = TILE; V.t += dt;
    // swimming: you float a little above the sand, and leave bubbles behind
    const swimming = V.ph !== 'won' && V.ph !== 'dying'; if (!d.fly && !d.dead) d.flyH = swimming ? 9 + Math.sin(V.t * 2.2) * 3.5 : Math.max(0, (d.flyH || 0) - dt * 40); // (once it falls, you plant your feet on the sand again)
    const spd = swimming ? Math.hypot(d.vx, d.vy) : 0; V.bubT = (V.bubT || 0) - dt; if (spd > 45 && V.bubT <= 0) { V.bubT = .3; lwBubble(V, d.x - d.face * 12 + (Math.random() - .5) * 6, d.y - 10 - (d.flyH || 0), 1 + Math.random() * 1.2, -16, 1); } // a bubble now and then from your back as you swim
    V.brT = (V.brT || 2) - dt; if (V.brT <= 0 && swimming) { V.brT = 2.4 + Math.random() * 1.6; for (let k = 0; k < 3; k++) lwBubble(V, d.x + d.face * 13 + (Math.random() - .5) * 3, d.y - 16 - (d.flyH || 0) - k * 4, 1 + k * .5, -22 - k * 4, 1.6); } // and a breath through the nose
    if (d.fly && Math.random() < .9) lwBubble(V, d.x + (Math.random() - .5) * 16, d.y - 10 - (d.flyH || 0), 2 + Math.random() * 2.4);
    if (d.claw > V.pcl + .05) { const px = d.x + d.dirX * 18, py = d.y + d.dirY * 12; vfx.push({ kind: 'ripple', x: px, y: py, t: 0, max: .35, r: 34, col: '200,240,255' }); for (let k = 0; k < 5; k++) lwBubble(V, px + (Math.random() - .5) * 20, py + (Math.random() - .5) * 14, 1.6); } V.pcl = d.claw || 0;
    // the fire becomes boiling steam: shorter, slower, and it scalds whatever it wraps
    { const B = V.boss; if (V.xh && B && B.state !== 'dead' && V.ph === 'fight') for (const p of fire) if (p.hot && !p.lwX) for (const X of V.xh) { const [cx, cy] = lwXf(X, 30, -6); if (((p.x - cx) / (95 * X.s)) ** 2 + ((p.y - cy) / (38 * X.s)) ** 2 < 1) { p.lwX = 1; const dd = taken(B, .6 * dmgMul(), true); B.hp -= dd; B.hurtFlash = Math.max(B.hurtFlash, .08); X.flinch = Math.min(1, X.flinch + .1); if (B.hp <= 0) killHero(B); break; } } } // your fire burns the other heads too (one life for all seven)
    for (const p of fire) if (p.hot) { if (!p.lw) { p.lw = 1; p.max *= .75; if (Math.random() < .35) lwBubble(V, p.x, p.y, 1.6 + Math.random() * 2, -50); } const k = Math.min(1, dt * 1.8); p.vx -= p.vx * k; p.vy -= p.vy * k + 25 * dt; }
    if (d.firing && Math.random() < .55) { const dist = 34 + Math.random() * 46; V.steam.push({ x: d.x + d.dirX * dist + (Math.random() - .5) * 14, y: d.y - 6 + d.dirY * dist * .8 + (Math.random() - .5) * 10, r: 6, t: 0, life: .9 + Math.random() * .4 }); }
    for (let i = V.steam.length - 1; i >= 0; i--) { const s = V.steam[i]; s.t += dt; s.r += dt * 28; s.y -= dt * 18; if (s.t > s.life) { V.steam.splice(i, 1); continue; }
      { const B = V.boss; if (B && B.state !== 'dead' && V.ph === 'fight') { const [hx, hy] = hitXY(B, s.x, s.y); if (Math.hypot(hx - s.x, hy - s.y) < s.r + 6) { const dd = taken(B, 24 * dmgMul() * dt, true); B.hp -= dd; B.hurtFlash = Math.max(B.hurtFlash, .05); if (B.hp <= 0) killHero(B); } } } // the steam scalds the Leviathan too
      for (const m of heroes) if (m.lwMob && m.state !== 'dead' && !m.lwFlee && Math.hypot(m.x - s.x, m.y - s.y) < s.r + m.r) { m.hp -= 15 * dmgMul() * dt; m.hurtFlash = .08; const ax = m.x - d.x, ay = m.y - d.y, al = Math.hypot(ax, ay) || 1; m.vx += ax / al * 140 * dt; m.vy += ay / al * 140 * dt; if (m.hp <= 0) killHero(m); } }
    for (const h of heroes) if (h.burn > .25) h.burn = .25; // nothing keeps burning underwater
    for (const v of V.vents) { v.ph += dt; if (Math.random() < .5) lwBubble(V, v.x + (Math.random() - .5) * 8, v.y - 18, 1.5 + Math.random() * 2.5, -60); if (Math.hypot(d.x - v.x, d.y - v.y) < 46) { fuel = Math.min(1, fuel + dt * .9); if (overheat > 0) overheat = Math.max(0, overheat - dt * 2); v.on = .5; if (!V.saidVent) { V.saidVent = true; say('♨️ La fumarola recarga tu aliento', '#ffb07a'); } } v.on = Math.max(0, (v.on || 0) - dt); }
    // bubbles, marine snow, songs, fish
    for (let i = V.bub.length - 1; i >= 0; i--) { const b = V.bub[i]; b.t += dt; b.y += b.vy * dt; b.x += Math.sin(b.t * 5 + b.ph) * 12 * dt; if (b.t > b.life) V.bub.splice(i, 1); }
    for (const s of V.snow) { s.y += s.s * 6 * dt; s.x -= s.s * 4 * dt; if (s.y > LW_R * T) s.y = 0; if (s.x < 0) s.x = 120 * T; }
    for (let i = V.songs.length - 1; i >= 0; i--) { const s = V.songs[i]; s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; if (Math.hypot(d.x - s.x, d.y - 8 - s.y) < 16) { if (lwHurt(s, s.dmg)) { d.slowT = Math.max(d.slowT || 0, 1.6); floatTxt(d.x, d.y - 30, '♪ Encantado'); if (s.src && s.src.state !== 'dead') nudge(d, s.src.x - d.x, s.src.y - d.y, 120, .25); } V.songs.splice(i, 1); continue; } if (s.t > 3 || solidAt(s.x, s.y)) V.songs.splice(i, 1); }
    for (const F of V.fish) { const dx = F.x - d.x, dy = F.y - d.y, dd = Math.hypot(dx, dy) || 1; F.flee = Math.max(0, F.flee - dt); if (dd < 150 || V.ph !== 'swim') F.flee = 1;
      if (Math.hypot(F.wx - F.x, F.wy - F.y) < 40 || Math.random() < dt * .1) { F.wx = Math.max(3 * T, Math.min(108 * T, F.x + (Math.random() - .5) * 400)); F.wy = (2 + Math.random() * 18) * T; }
      const scared = V.ph !== 'swim', tx = scared ? F.x - 500 : F.flee ? F.x + dx / dd * 200 : F.wx, ty = scared ? F.y + (F.y < LW_HY ? -120 : 120) : F.flee ? F.y + dy / dd * 200 : F.wy, sp = scared ? 230 : F.flee ? 170 : 40, ax = tx - F.x, ay = ty - F.y, al = Math.hypot(ax, ay) || 1;
      F.vx += (ax / al * sp - F.vx) * Math.min(1, dt * 2); F.vy += (ay / al * sp - F.vy) * Math.min(1, dt * 2); F.x += F.vx * dt; F.y = Math.max(T, Math.min((LW_R - 1) * T, F.y + F.vy * dt)); }
    lwFaunaUpdate(V, dt);
    V.heads = Math.max(0, (V.heads || 0) - dt * .15);
    if (V.jets) { for (const J of V.jets) { J.t += dt; const B = V.boss, X = V.xh && V.xh[J.hi]; if (X) { const [mx, my] = lwMouth(X); J.x = mx; J.y = my; }
        if (J.ph === 'aim') { if (X) { X.jawT = .55; X.charge = Math.min(1, J.t / .8); } if (J.t < .55) J.a = Math.atan2(d.y - J.y, d.x - J.x); if (X) X.aimA = J.a; J.ex = J.x + Math.cos(J.a) * 620; J.ey = J.y + Math.sin(J.a) * 620; if (J.t > .8) { J.ph = 'fire'; J.t = 0; J.tick = 0; shake = Math.max(shake, .35); } }
        else if (J.ph === 'fire') { if (X) { X.jawT = .9; X.charge = 1; } J.ex = J.x + Math.cos(J.a) * 620; J.ey = J.y + Math.sin(J.a) * 620; J.tick -= dt; if (J.tick <= 0) { J.tick = .2; const vx = J.ex - J.x, vy = J.ey - J.y, q = Math.max(0, Math.min(1, ((d.x - J.x) * vx + (d.y - J.y) * vy) / (vx * vx + vy * vy))); if (Math.hypot(d.x - (J.x + vx * q), d.y - (J.y + vy * q)) < 22) lwHurt({ x: J.x, y: J.y }, (B ? B.dmg : 10) * .45); } if (Math.random() < .8) { const q = Math.random(); lwBubble(V, J.x + (J.ex - J.x) * q, J.y + (J.ey - J.y) * q, 2 + Math.random() * 3); } if (J.t > .9) { J.ph = 'done'; if (X) { X.busy = false; X.aimA = undefined; X.jawT = .15; } } } }
      V.jets = V.jets.filter(J => J.ph !== 'done'); if (!V.jets.length) V.jets = null; }
    // the boiling water, the whirlpool, the tail
    for (let i = V.zones.length - 1; i >= 0; i--) { const z = V.zones[i]; z.t += dt; if (z.t < 0) continue; const hot = z.t > z.warn;
      if (Math.random() < (hot ? 1 : .25 + z.t / z.warn * .6)) lwBubble(V, z.x + (Math.random() - .5) * z.r * 1.6, z.y + (Math.random() - .5) * z.r, hot ? 2 + Math.random() * 4 : 1 + Math.random() * 2, hot ? -80 : -40, .8);
      if (hot) { z.tick -= dt; if (z.tick <= 0) { z.tick = .3; const B = V.boss; if (Math.hypot((d.x - z.x) / z.r, (d.y - z.y) / (z.r * .75)) < 1) lwHurt(z, (B ? B.dmg : 10) * .32); for (const m of heroes) if (m.lwMob && m.state !== 'dead' && Math.hypot((m.x - z.x) / z.r, (m.y - z.y) / (z.r * .75)) < 1) { m.hp -= 18; m.hurtFlash = .15; if (m.hp <= 0) killHero(m); } } }
      if (z.t > z.warn + z.live) V.zones.splice(i, 1); }
    if (V.whirl) { const W = V.whirl; W.t += dt; const k = Math.min(1, W.t / .6, (W.life - W.t) / .6), dx = W.x - d.x, dy = W.y - d.y, dd = Math.hypot(dx, dy) || 1;
      if (dd < 330 && !d.fly && !d.dead) { const pull = 95 * k * (1 - dd / 330 * .6), nx = d.x + (dx / dd * pull - dy / dd * pull * .5) * dt, ny = d.y + (dy / dd * pull + dx / dd * pull * .5) * dt; if (fitsAt(nx, ny, d.r)) { d.x = nx; d.y = ny; } }
      W.tick -= dt; if (W.tick <= 0 && dd < 44) { W.tick = .4; const B = V.boss; lwHurt(W, (B ? B.dmg : 10) * .4); } if (Math.random() < .8) { const a = Math.random() * 6.283, r = 30 + Math.random() * 240; lwBubble(V, W.x + Math.cos(a) * r, W.y + Math.sin(a) * r * .7, 1.5); } if (W.t > W.life) V.whirl = null; }
    if (V.tail) { const A = V.tail; A.t += dt; if (A.t > A.warn) { const k = (A.t - A.warn) / .55, x = 112 * T - k * 26 * T; A.x = x; if (!A.hit && Math.abs(d.y - A.y) < 34 && d.x > x - 30 && d.x < x + 60 && k < 1.05) { A.hit = true; const B = V.boss; if (lwHurt({ x, y: A.y }, (B ? B.dmg : 10) * 1.5)) { nudge(d, -1, d.y < A.y ? -1 : 1, 340, .2); shake = Math.max(shake, .6); } } if (k > .1 && k < 1 && Math.random() < .8) lwBubble(V, x + Math.random() * 60, A.y + (Math.random() - .5) * 50, 2.4); if (A.t > A.warn + 1.1) V.tail = null; } }
    // the walk: groups of creatures come for you
    if (V.ph === 'swim') { const alive = heroes.filter(m => m.lwMob && m.state !== 'dead').length;
      for (const G of V.groups) if (!G.done && Math.hypot(d.x - G.x, (d.y - G.y) * 1.2) < 340 && alive < 7) { G.done = true; for (const kd of G.kinds) for (let tr = 0; tr < 20; tr++) { const a = Math.random() * 6.283, r = 40 + Math.random() * 70, x = G.x + 90 + Math.cos(a) * r, y = G.y + Math.sin(a) * r * .7; if (lwOpen(x, y)) { lwSpawnMob(kd, x, y); break; } } }
      if (!cine && !d.dead && !trans && d.x > 92 * T) { V.ph = 'intro'; V.et = 0; V.once = {}; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; } }
    { const B = V.boss; if (B && cine && (B.lw.ws === 'heads' || B.lw.ws === 'dying')) { const L = B.lw; if (L.ws === 'heads') { B.hurtFlash = 0; L.wt += dt; L.jawT = L.wt < 2.8 ? 1 : .15; L.jaw += (L.jawT - L.jaw) * Math.min(1, dt * 8); if (L.wt < 2.6) shake = Math.max(shake, .45); } lwXHUpdate(B, dt); } } // (while the camera shows it, the boss's own turn is paused)
    if (V.ph === 'intro') lwIntro(V, dt);
    if (V.ph === 'dying') lwDying(V, dt);
    if (V.ph === 'won') { V.backT -= dt; if (V.backT <= 0 && !trans) travel('dungeon'); }
    V.shadow = Math.max(0, V.shadow - dt * (V.ph === 'intro' ? 0 : .5));
  }
  function lwIntro(V, dt) { // the water trembles, everything flees... and one of the seven heads rises from the abyss
    V.et += dt; const t = V.et, d = dragon, T = TILE, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .9; d.vy *= .9; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    const k0 = Math.min(1, t / 2.4); cine.x += (105.5 * T - cine.x) * Math.min(1, dt * 1.3); cine.y += (LW_HY + 50 - cine.y) * Math.min(1, dt * 1.3);
    at('quake', .1, () => { say('El agua tiembla...', '#9ad8ff', true); sfx('portal'); for (const m of heroes) if (m.lwMob && m.state !== 'dead') { m.lwFlee = true; m.fleeT = 0; } });
    if (t < 3) { shake = Math.max(shake, .1 + k0 * .25); if (Math.random() < .6) V.deb.push({ x: (110.6 + Math.random() * .8) * T, y: Math.random() * LW_R * T, vx: 40 + Math.random() * 40, t: 0 }); if (Math.random() < .7) lwBubble(V, (113 + Math.random() * 8) * T, (2 + Math.random() * 18) * T, 2 + Math.random() * 3, -70); }
    at('flee', 1.2, () => say('Todo huye. Algo sube desde el abismo...', '#9ad8ff', true));
    if (t > 2) V.eyesDeep = Math.min(1, (t - 2) / 1);
    at('rise', 3, () => { lwSpawnBoss(); vkSnd('boom'); shake = .8; });
    const B = V.boss;
    if (B && t > 3 && t < 6.4) { const L = B.lw, k = lwEase(Math.min(1, (t - 3) / 3.2)); L.s = .18 + .94 * k; L.fog = 1 - k; L.hx = L.tx = (LW_TX - 20) + (LW_HX - (LW_TX - 20)) * k; L.hy = L.ty = (LW_TY + 30) + (LW_HY - 40 - (LW_TY + 30)) * k; L.ang = -.5 * (1 - k); L.eye = k; V.shadow = Math.min(1, k * 1.2); lwPlace(B);
      shake = Math.max(shake, .35 + k * .5); if (Math.random() < .9) for (let j = 0; j < 2; j++) lwBubble(V, L.hx + (Math.random() - .5) * 220 * L.s, L.hy + (Math.random() - .5) * 120 * L.s, 2 + Math.random() * 4, -90); if (Math.random() < .3) V.deb.push({ x: (111 + Math.random()) * T, y: (6 + Math.random() * 10) * T, vx: -60 - Math.random() * 80, t: 0, up: 1 }); }
    at('roar', 6.6, () => { const L = B.lw; L.jawT = 1; shake = 1.8; vkSnd('boom'); vkSnd('warn'); if (navigator.vibrate) navigator.vibrate([120, 60, 260]); V.card = 0; for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: L.hx - 60, y: L.hy, t: -k * .15, max: 1.1, r: 300, col: '150,220,230' }); for (let k = 0; k < 60; k++) lwBubble(V, L.hx - 80 + (Math.random() - .5) * 160, L.hy + (Math.random() - .5) * 90, 2 + Math.random() * 4, -120); });
    if (B && t > 6.4) { const L = B.lw; L.ty = LW_HY - 40 + Math.sin(t * 2) * 6; L.hy += (L.ty - L.hy) * Math.min(1, dt * 2); L.jaw += (L.jawT - L.jaw) * Math.min(1, dt * 8); if (t > 6.6 && t < 8.4) shake = Math.max(shake, .3); lwPlace(B); }
    at('shut', 8.6, () => { B.lw.jawT = .1; });
    if (V.card >= 0) V.card += dt;
    at('fight', 10.2, () => { V.ph = 'fight'; cine = null; B.lw.ws = 'idle'; B.lw.cd = 1.2; V.card = -1; say('¡Derrota al Leviatán!', '#7af0e0', true); });
    if (B) B.lw.jaw += (B.lw.jawT - B.lw.jaw) * Math.min(1, dt * 6);
  }
  function lwDying(V, dt) {
    V.et += dt; const t = V.et, B = V.boss, d = dragon; if (!B) return; const L = B.lw; B.hurtFlash = 0; // (no white flash while it dies) d.vx *= .9; d.vy *= .9; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    if (t < 1.6) { L.jawT = 1; L.jaw += (1 - L.jaw) * Math.min(1, dt * 6); L.ang = Math.sin(t * 14) * .3; shake = Math.max(shake, .6); if (Math.random() < .8) lwBubble(V, L.hx + (Math.random() - .5) * 160, L.hy + (Math.random() - .5) * 80, 3, -90); if (!V.once.cry) { V.once.cry = true; vkSnd('boom'); say('El Leviatán ruge por última vez...', '#9ad8ff', true); } }
    else if (t < 4.6) { const k = lwEase((t - 1.6) / 3); L.jaw *= .95; L.s = 1.12 - .94 * k; L.fog = k; L.hx = LW_HX + (LW_TX - 20 - LW_HX) * k; L.hy = LW_HY - 40 + (LW_TY + 40 - (LW_HY - 40)) * k; L.ang = -.5 * k; L.eye = 1 - k; V.eyesDeep = 1 - k; shake = Math.max(shake, .3); if (Math.random() < .6) lwBubble(V, L.hx + (Math.random() - .5) * 120 * L.s, L.hy, 3, -80); }
    else if (!V.once.gone) { V.once.gone = true; B.state = 'dead'; B.deadT = 99; B.hp = 0; L.gone = true; cine = null; V.ph = 'won'; V.backT = 7; city.won = true; gold += 80; say('¡Venciste al Leviatán! El abismo vuelve a dormir. +80 oro', '#ffd34a', true); }
    lwPlace(B);
  }

  // ---------- drawing ----------
  function lwTube(P, w0, w1, pal, t, fin, scaleK) { // a long scaled body through the points: dark back, rows of shield-like scales (drawn in batches), pale belly plates, a ragged dorsal fin
    const N = P.length, Lf = [], Rt = [], nrm = [];
    for (let i = 0; i < N; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl; let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; } const w = (w0 + (w1 - w0) * i / (N - 1)) / 2; nrm.push([nx, ny, tx, ty, w]); Lf.push([P[i][0] + nx * w, P[i][1] + ny * w]); Rt.push([P[i][0] - nx * w, P[i][1] - ny * w]); }
    if (fin) { ctx.fillStyle = pal.fin; ctx.beginPath(); ctx.moveTo(Lf[0][0], Lf[0][1]); for (let i = 0; i < N; i++) { const [nx, ny, , , w] = nrm[i], hgt = w * (.75 + .4 * Math.sin(i * 1.3 + t * 3)) * (i % 3 === 1 ? .7 : 1); ctx.lineTo(Lf[i][0] + nx * hgt, Lf[i][1] + ny * hgt); } for (let i = N - 1; i >= 0; i--) ctx.lineTo(Lf[i][0], Lf[i][1]); ctx.fill();
      ctx.strokeStyle = pal.spine; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < N; i++) { const [nx, ny, , , w] = nrm[i], hgt = w * (.85 + .4 * Math.sin(i * 1.3 + t * 3)); ctx.moveTo(Lf[i][0], Lf[i][1]); ctx.lineTo(Lf[i][0] + nx * hgt * 1.1, Lf[i][1] + ny * hgt * 1.1); } ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(Lf[0][0], Lf[0][1]); for (const p of Lf) ctx.lineTo(p[0], p[1]); for (let i = N - 1; i >= 0; i--) ctx.lineTo(Rt[i][0], Rt[i][1]); ctx.closePath(); ctx.fillStyle = pal.base; ctx.fill();
    ctx.save(); ctx.clip();
    const rows = 6;
    for (let r = 0; r < rows; r++) { const q = (r + .5) / rows * 2 - 1; if (q < -.45) continue; ctx.beginPath(); const rim = new Path2D();
      for (let i = 0; i < N; i++) { const [nx, ny, tx, ty, w] = nrm[i], sx = P[i][0] + nx * w * q, sy = P[i][1] + ny * w * q, s = w * .34 * (scaleK || 1), X = (x, y) => sx + tx * x - ty * y, Y = (x, y) => sy + ty * x + tx * y;
        ctx.moveTo(X(-s, -s * .75), Y(-s, -s * .75)); ctx.quadraticCurveTo(X(s * .6, -s * .95), Y(s * .6, -s * .95), X(s * .95, 0), Y(s * .95, 0)); ctx.quadraticCurveTo(X(s * .6, s * .95), Y(s * .6, s * .95), X(-s, s * .75), Y(-s, s * .75)); ctx.closePath();
        rim.moveTo(X(-s * .2, -s * .85), Y(-s * .2, -s * .85)); rim.quadraticCurveTo(X(s * .7, -s * .7), Y(s * .7, -s * .7), X(s * .95, 0), Y(s * .95, 0)); rim.quadraticCurveTo(X(s * .7, s * .7), Y(s * .7, s * .7), X(-s * .2, s * .85), Y(-s * .2, s * .85)); }
      ctx.fillStyle = `rgba(${pal.sc},${.22 + (q + 1) * .36})`; ctx.fill(); ctx.strokeStyle = pal.rim; ctx.lineWidth = 1; ctx.stroke(rim); }
    ctx.beginPath(); const sep = new Path2D(); for (let i = 0; i < N; i++) { const [nx, ny, tx, ty, w] = nrm[i], bx = P[i][0] - nx * w * .78, by = P[i][1] - ny * w * .78, s = w * .26; ctx.moveTo(bx - tx * s - nx * s, by - ty * s - ny * s); ctx.lineTo(bx + tx * s - nx * s, by + ty * s - ny * s); ctx.lineTo(bx + tx * s + nx * s, by + ty * s + ny * s); ctx.lineTo(bx - tx * s + nx * s, by - ty * s + ny * s); ctx.closePath(); sep.moveTo(bx - tx * s - nx * s, by - ty * s - ny * s); sep.lineTo(bx - tx * s + nx * s, by - ty * s + ny * s); }
    ctx.fillStyle = pal.belly; ctx.fill(); ctx.strokeStyle = 'rgba(30,24,14,.55)'; ctx.lineWidth = 1.2; ctx.stroke(sep);
    if (pal.dots) { const g = .5 + .5 * Math.sin(t * 2); ctx.fillStyle = `rgba(110,255,230,${.3 + g * .45})`; ctx.beginPath(); for (let i = 0; i < N; i += 2) { const [nx, ny, , , w] = nrm[i]; ctx.moveTo(P[i][0] - nx * w * .4 + 2, P[i][1] - ny * w * .4); ctx.arc(P[i][0] - nx * w * .4, P[i][1] - ny * w * .4, 1.6 + w * .035, 0, Math.PI * 2); } ctx.fill(); }
    if (pal.veins > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,110,30,${pal.veins * (.45 + .25 * Math.sin(t * 6))})`; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = 1; i < N - 1; i += 3) { const [nx, ny, tx, ty, w] = nrm[i]; let x = P[i][0] + nx * w * .5, y = P[i][1] + ny * w * .5; ctx.moveTo(x, y); for (let s = 0; s < 4; s++) { x += tx * w * .18 - nx * w * .22 + (hash(i, s) - .5) * w * .2; y += ty * w * .18 - ny * w * .22; ctx.lineTo(x, y); } } ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,6,8,.7)'; ctx.beginPath(); for (let i = 0; i < N; i++) i ? ctx.lineTo(Lf[i][0], Lf[i][1]) : ctx.moveTo(Lf[i][0], Lf[i][1]); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < N; i++) i ? ctx.lineTo(Rt[i][0], Rt[i][1]) : ctx.moveTo(Rt[i][0], Rt[i][1]); ctx.stroke();
  }
  const LW_PAL = { base: '#0c2224', sc: '30,74,66', rim: 'rgba(196,150,74,.42)', belly: '#8a8262', fin: 'rgba(24,80,78,.6)', spine: '#050e10', dots: true, veins: 0 };
  function lwBez(a, b, c, e, n) { const P = []; for (let i = 0; i <= n; i++) { const k = i / n, u = 1 - k; P.push([u * u * u * a[0] + 3 * u * u * k * b[0] + 3 * u * k * k * c[0] + k * k * k * e[0], u * u * u * a[1] + 3 * u * u * k * b[1] + 3 * u * k * k * c[1] + k * k * k * e[1]]); } return P; }
  function lwWave(P, t, amp, freq) { // the body ripples like a serpent's: a wave runs along it (the ends stay put)
    const N = P.length - 1; return P.map((p, i) => { if (!i || i === N) return p; const a = P[i - 1], b = P[i + 1], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1, k = i / N, o = Math.sin(t * 2.1 - k * freq) * amp * Math.sin(k * Math.PI); return [p[0] - ty / tl * o, p[1] + tx / tl * o]; });
  }
  function lwBossDraw(h, time) {
    const L = h.lw; if (!L || L.gone) return; const S = L.s, t = time + h.t;
    ctx.save(); if (L.fog > .02) ctx.globalAlpha = 1 - L.fog * .7; // (deep down it is lost in the dark water)
    const [nx, ny] = lwXf(L, -58, -6), base = [LW_TX + 30, LW_TY + 70], P = lwWave(lwBez(base, [base[0] - 40, base[1] - 170 * S], [nx + 170 * S, ny + 80 * S], [nx, ny], 22), t, 18 * S, 7), w0 = 100 * S, w1 = 70 * S;
    L.neck = P.map((p, i) => [p[0], p[1], w0 + (w1 - w0) * i / 22]);
    LW_PAL.veins = h.enraged ? 1 : 0; ctx.restore(); lwXHDraw(h, time); ctx.save(); if (L.fog > .02) ctx.globalAlpha = 1 - L.fog * .7; lwTube(P, w0, w1, LW_PAL, t, true, 1);
    lwHead(L, time, h);
    ctx.restore();
    if (L.seal > 0) { const a = Math.min(1, L.seal) * (.5 + .3 * Math.sin(time * 8)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(140,255,230,${a})`; ctx.lineWidth = 2; ctx.beginPath(); for (const [px, py, w] of P.filter((_, i) => i % 3 === 0)) { ctx.moveTo(px + w * .45, py); ctx.arc(px, py, w * .45, 0, Math.PI * 2); } const [cx, cy] = lwXf(L, 30, -6); ctx.moveTo(cx + 100 * S, cy); ctx.ellipse(cx, cy, 100 * S, 46 * S, L.ang, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  }
  function lwHead(L, time, h) { // one head of the Leviathan, in profile: armoured skull, swept horns, a ragged crest, a burning eye and jaws full of teeth
    const S = L.s, t = time, J = Math.max(0, Math.min(1, L.jaw)) * LW_JAW, fl = h && h.lw.ws !== 'dying' && h.lw.ws !== 'heads' && h.hp > 1 && h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, enr = h && h.enraged, c = Math.cos(J), s = Math.sin(J), HX = -38, HY = 8;
    const rj = (x, y) => [HX + (x - HX) * c - (y - HY) * s, HY + (x - HX) * s + (y - HY) * c]; // a point of the lower jaw, swung open on its hinge
    ctx.save(); ctx.translate(L.hx, L.hy); ctx.rotate(L.ang + Math.sin(t * 1.3) * .05); ctx.scale(-S, S); ctx.rotate(-L.flinch * .2);
    // the crest: ragged spines with a torn membrane, flowing back
    const crest = []; for (let k = 0; k < 8; k++) { const sw = Math.sin(t * 2.2 + k * .6) * 7; crest.push([[-30 - k * 9, -42 + k * 3], [-100 - k * 13 + sw, -100 + k * 15 + sw * .5]]); }
    ctx.fillStyle = 'rgba(24,80,78,.55)'; ctx.beginPath(); ctx.moveTo(crest[0][0][0], crest[0][0][1]); crest.forEach(([a, b], k) => { ctx.lineTo(b[0], b[1]); if (k < crest.length - 1) { const n = crest[k + 1][1]; ctx.lineTo((b[0] + n[0]) / 2 + 6, (b[1] + n[1]) / 2 + 12 + (k % 2) * 8); } }); for (let k = crest.length - 1; k >= 0; k--) ctx.lineTo(crest[k][0][0], crest[k][0][1]); ctx.fill();
    ctx.strokeStyle = '#050e10'; ctx.lineCap = 'round'; ctx.lineWidth = 3.4; ctx.beginPath(); for (const [a, b] of crest) { ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + 6, (a[1] + b[1]) / 2 - 6, b[0], b[1]); } ctx.stroke();
    // the horns: two great ones, swept back and ridged, and a row of smaller ones
    for (const [ox, oy, sc, col] of [[-8, -2, .85, '#3a352a'], [0, 0, 1.1, '#6a6250']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-20 + ox, -44 + oy); ctx.quadraticCurveTo(-74 * sc + ox, -78 * sc + oy, -140 * sc + ox, -58 * sc + oy); ctx.quadraticCurveTo(-78 * sc + ox, -54 * sc + oy, -34 + ox, -30 + oy); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(20,16,10,.65)'; ctx.lineWidth = 1.3; ctx.beginPath(); for (let k = 1; k < 9; k++) { const q = k / 9, x = -20 + ox + (-140 * sc + 20) * q, y = -44 + oy + (-58 * sc + 44) * q - Math.sin(q * Math.PI) * 16 * sc; ctx.moveTo(x, y - 4 + q * 2); ctx.lineTo(x + 4, y + 7 - q * 4); } ctx.stroke(); }
    ctx.fillStyle = '#4a4436'; for (let k = 0; k < 4; k++) { const x = 0 + k * 18, y = -45 + k * 4; ctx.beginPath(); ctx.moveTo(x - 5, y + 2); ctx.quadraticCurveTo(x - 10, y - 14, x - 18, y - 18 + k * 2); ctx.quadraticCurveTo(x - 4, y - 8, x + 4, y + 3); ctx.fill(); }
    // the hinge frill
    ctx.fillStyle = 'rgba(24,80,78,.5)'; ctx.beginPath(); ctx.moveTo(-40, 10); for (let k = 0; k < 7; k++) { const a = 2.2 + k * .17 + Math.sin(t * 3 + k) * .05, r = 62 - (k % 2) * 14; ctx.lineTo(-40 + Math.cos(a) * r, 10 + Math.sin(a) * r); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#050e10'; ctx.lineWidth = 2.4; ctx.beginPath(); for (let k = 0; k < 7; k++) { const a = 2.2 + k * .17 + Math.sin(t * 3 + k) * .05, r = 62 - (k % 2) * 14; ctx.moveTo(-40, 10); ctx.lineTo(-40 + Math.cos(a) * r, 10 + Math.sin(a) * r); } ctx.stroke();
    // inside the mouth: a deep dark throat, ridges on the palate, a muscular tongue, an inner row of teeth and strings of slime; the fire glows in its gullet when it breathes
    if (J > .01) { const lo = [[-30, 8], [20, 8], [70, 8], [112, 7]].map(([x, y]) => rj(x, y)), g = ctx.createRadialGradient(-30, 8, 4, -10, 8, 140); g.addColorStop(0, '#000000'); g.addColorStop(.5, '#06090a'); g.addColorStop(.85, '#101416'); g.addColorStop(1, '#1a1c1c');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-34, 5); ctx.lineTo(114, 4); for (let i = lo.length - 1; i >= 0; i--) ctx.lineTo(lo[i][0], lo[i][1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(60,70,66,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let x = 10; x < 104; x += 9) { const [bx, by] = rj(x, 8); ctx.moveTo(x, 8); ctx.quadraticCurveTo(x + 3, 8 + (by - 8) * .18, x + 1, 8 + (by - 8) * .3); } ctx.stroke(); // ridges on the roof of the mouth
      ctx.fillStyle = '#857a5c'; ctx.beginPath(); for (let x = 12; x < 104; x += 5) { const ln = 4 + hash(x, 11) * 3; ctx.moveTo(x, 6); ctx.lineTo(x + 1.6, 6 + ln); ctx.lineTo(x + 3.2, 6); } ctx.fill(); // an inner row of teeth, further back
      const [tx0, ty0] = rj(-24, 5), [tx1, ty1] = rj(70, 3), [tx2, ty2] = rj(26, -2), tg = ctx.createLinearGradient(tx2, ty2 - 6, tx2, ty2 + 6); tg.addColorStop(0, '#3a2a2a'); tg.addColorStop(1, '#141010');
      ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(tx0, ty0); ctx.quadraticCurveTo(tx2, ty2 - 7, tx1, ty1); ctx.quadraticCurveTo(tx1 + 4, ty1 + 3, tx1 - 4, ty1 + 4); ctx.quadraticCurveTo(tx2, ty2 + 4, tx0, ty0 + 5); ctx.fill(); // the tongue
      ctx.strokeStyle = 'rgba(120,96,90,.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx0 + 6, ty0 - 1); ctx.quadraticCurveTo(tx2, ty2 - 4.5, tx1 - 6, ty1); ctx.stroke();
      ctx.strokeStyle = 'rgba(210,225,220,.32)'; ctx.lineWidth = 1; ctx.beginPath(); for (const x of [36, 62, 86]) { const [bx, by] = rj(x + 3, 7); ctx.moveTo(x, 7); ctx.quadraticCurveTo((x + bx) / 2 + 2, (7 + by) / 2 + 7, bx, by); } ctx.stroke(); // strings of slime
      const ch = L.charge; if (ch > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(-20, 10, 2, -20, 10, 100); gg.addColorStop(0, `rgba(255,240,170,${ch})`); gg.addColorStop(.3, `rgba(255,130,40,${ch * .75})`); gg.addColorStop(1, 'rgba(255,40,0,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(-20, 10, 100, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
    if (J > .01) { const p = [[-44, 4], [24, 5], ...[[24, 8], [-6, 8], [-44, 10]].map(([x, y]) => rj(x, y))]; ctx.fillStyle = fl ? '#ffffff' : '#0e2624'; ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); ctx.quadraticCurveTo(30, (p[1][1] + p[2][1]) / 2, p[2][0], p[2][1]); for (let i = 3; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,6,6,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); for (const x of [-20, -4, 10]) { const [bx, by] = rj(x, 8); ctx.moveTo(x, 5); ctx.quadraticCurveTo(x + 6, (5 + by) / 2, bx, by); } ctx.stroke(); } // the skin of the cheek, stretched, closes the back of the mouth
    // the lower jaw, swung open on its hinge: gums, teeth pointing up, pale throat plates, barbels
    ctx.save(); ctx.translate(HX, HY); ctx.rotate(J); ctx.translate(-HX, -HY);
    const LJ = [[-44, 6], [0, 6], [60, 7], [108, 6], [116, 12], [104, 22], [50, 29], [0, 31], [-30, 26], [-46, 14]];
    ctx.fillStyle = fl ? '#ffffff' : '#122e2c'; ctx.beginPath(); LJ.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a8262'; ctx.beginPath(); ctx.moveTo(-40, 21); ctx.quadraticCurveTo(40, 34, 106, 20); ctx.lineTo(102, 23); ctx.quadraticCurveTo(40, 31, -38, 25); ctx.fill();
    ctx.strokeStyle = 'rgba(40,30,16,.55)'; ctx.lineWidth = 1; ctx.beginPath(); for (let x = -30; x < 100; x += 9) { ctx.moveTo(x, 22 + (x + 40) * .05); ctx.lineTo(x + 2, 28); } ctx.stroke();
    if (J > .01) { ctx.strokeStyle = 'rgba(8,2,3,.85)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-34, 7); ctx.lineTo(110, 7); ctx.stroke(); } // the inner lip of the jaw
    { const tg = ctx.createLinearGradient(0, 7, 0, -12); tg.addColorStop(0, '#6a5c3e'); tg.addColorStop(.35, '#d0c6a2'); tg.addColorStop(1, '#f4efe0'); ctx.fillStyle = tg; } ctx.beginPath(); for (let x = 2; x < 106; x += 6.2) { const big = Math.abs(x - 26) < 3.5 || Math.abs(x - 88) < 3.5, ln = big ? 19 : 7 + hash(x, 3) * 4; ctx.moveTo(x, 7); ctx.lineTo(x + 2.4 + (hash(x, 9) - .5) * 1.6, 7 - ln); ctx.lineTo(x + 5, 7); } ctx.fill(); // lower teeth, uneven, with two great tusks
    ctx.fillStyle = 'rgba(110,255,230,.75)'; ctx.beginPath(); for (let k = 0; k < 7; k++) { ctx.moveTo(-20 + k * 16 + 1.8, 17); ctx.arc(-20 + k * 16, 17, 1.6 + .6 * Math.sin(t * 2.4 + k), 0, Math.PI * 2); } ctx.fill();
    ctx.strokeStyle = '#1a3a36'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(98, 21); ctx.bezierCurveTo(80, 52, 40, 48 + Math.sin(t * 2) * 10, 6, 74 + Math.sin(t * 1.6) * 12); ctx.stroke(); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(92, 23); ctx.bezierCurveTo(70, 62, 20, 62 + Math.sin(t * 2.3) * 10, -12, 92 + Math.sin(t * 1.4) * 14); ctx.stroke();
    ctx.restore();
    // the skull
    const SK = [[-62, -6], [-58, -34], [-36, -52], [-6, -48], [30, -36], [70, -26], [104, -18], [116, -9], [120, 0], [111, 5], [60, 6], [0, 6], [-40, 8]];
    const sg = ctx.createLinearGradient(0, -52, 0, 8); sg.addColorStop(0, '#040c0e'); sg.addColorStop(.5, '#122e2c'); sg.addColorStop(1, '#1f4438');
    ctx.fillStyle = fl ? '#ffffff' : sg; ctx.beginPath(); SK.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.beginPath(); for (let r = 0; r < 5; r++) for (let x = -56 + (r % 2) * 6; x < 118; x += 12) { const y = -46 + r * 10 + Math.max(0, x) * .16 * (r < 3 ? 1 : .4), q = 6.4 - r * .5; ctx.moveTo(x - q, y - q * .7); ctx.quadraticCurveTo(x + q * .6, y - q, x + q, y); ctx.quadraticCurveTo(x + q * .6, y + q, x - q, y + q * .7); ctx.closePath(); }
    ctx.fillStyle = 'rgba(40,96,84,.42)'; ctx.fill(); ctx.strokeStyle = 'rgba(196,150,74,.35)'; ctx.lineWidth = .8; ctx.stroke();
    if (enr) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,110,30,${.5 + .3 * Math.sin(t * 6)})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(-20, -24); ctx.lineTo(-6, -32); ctx.lineTo(10, -14); ctx.moveTo(40, -24); ctx.lineTo(56, -12); ctx.lineTo(74, -16); ctx.lineTo(90, -6); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; } // glowing cracks when it rages
    ctx.restore();
    if (J > .01) { ctx.strokeStyle = 'rgba(8,2,3,.85)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-34, 5); ctx.lineTo(112, 4); ctx.stroke(); }
    { const tg = ctx.createLinearGradient(0, 5, 0, 29); tg.addColorStop(0, '#6a5c3e'); tg.addColorStop(.3, '#d0c6a2'); tg.addColorStop(1, '#f4efe0'); ctx.fillStyle = tg; } ctx.beginPath(); for (let x = 2; x < 110; x += 6.2) { const big = Math.abs(x - 20) < 3.5 || Math.abs(x - 96) < 3.5, ln = big ? 24 : 8 + hash(x, 5) * 5; ctx.moveTo(x, 5); ctx.lineTo(x + 2.6 + (hash(x, 7) - .5) * 2, 5 + ln); ctx.lineTo(x + 5.2, 5); } ctx.fill(); // upper teeth: a crooked row and two long fangs
    ctx.fillStyle = 'rgba(90,70,40,.5)'; ctx.beginPath(); for (const x of [20, 96]) { ctx.moveTo(x + 1, 5); ctx.lineTo(x + 2.6, 22); ctx.lineTo(x + 4, 5); } ctx.fill();
    ctx.strokeStyle = 'rgba(0,4,6,.7)'; ctx.lineWidth = 2; ctx.beginPath(); SK.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#030909'; ctx.beginPath(); for (let x = -50; x < 64; x += 10) { const y = x < -36 ? -38 + (x + 50) * -.9 : -52 + (x + 36) * .25, hh = 11 + (x < 0 ? 4 : 0) + hash(x, 2) * 5; ctx.moveTo(x - 4, y + 3); ctx.lineTo(x + 1, y - hh); ctx.lineTo(x + 6, y + 3); } ctx.fill(); // ridge spikes
    // the eye, deep in its socket: it burns
    ctx.fillStyle = '#020606'; ctx.beginPath(); ctx.ellipse(14, -24, 16, 10, -.12, 0, Math.PI * 2); ctx.fill();
    const eg = ctx.createRadialGradient(15, -24, 1, 14, -24, 11); eg.addColorStop(0, '#fff4a0'); eg.addColorStop(.35, enr ? '#ff4a10' : '#ff8a1a'); eg.addColorStop(1, '#4a0600'); ctx.fillStyle = eg; ctx.globalAlpha *= .25 + .75 * L.eye; ctx.beginPath(); ctx.ellipse(14, -23, 10.5, 6.2, -.12, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha /= .25 + .75 * L.eye;
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(15, -23, 1.6, 5.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(18.5, -26, 1.3, 0, Math.PI * 2); ctx.fill();
    if (L.eye > .1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(14, -24, 2, 14, -24, 46); g.addColorStop(0, enr ? `rgba(255,70,20,${.45 * L.eye})` : `rgba(255,150,40,${.38 * L.eye})`); g.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(14, -24, 46, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    // nostrils that smoke, old scars, barnacles, gill slits
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(105, -13, 5, 2, -.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(190,200,180,.5)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(48, -32); ctx.lineTo(68, -12); ctx.moveTo(55, -34); ctx.lineTo(72, -17); ctx.moveTo(-30, -40); ctx.lineTo(-12, -18); ctx.stroke();
    ctx.fillStyle = '#b8b8a8'; ctx.beginPath(); for (const [x, y, r] of [[82, -21, 3], [88, -18, 2.2], [78, -16, 1.8], [-20, -20, 2.6], [-26, -14, 1.8]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); } ctx.fill(); ctx.fillStyle = '#2a2a24'; ctx.beginPath(); for (const [x, y, r] of [[82, -21, 3], [88, -18, 2.2], [78, -16, 1.8], [-20, -20, 2.6], [-26, -14, 1.8]]) { ctx.moveTo(x + r * .4, y); ctx.arc(x, y, r * .4, 0, Math.PI * 2); } ctx.fill();
    ctx.strokeStyle = '#020808'; ctx.lineWidth = 2.2; ctx.beginPath(); for (let k = 0; k < 4; k++) { ctx.moveTo(-50 - k * 6, -24 + k); ctx.quadraticCurveTo(-55 - k * 6, -10, -50 - k * 6, 2); } ctx.stroke();
    ctx.restore();
  }
  function lwTrench(V, time) { // the abyss: the other six heads watching from below, and a coil of its body
    const T = TILE, B = V.boss;
    if (V.eyesDeep > 0) { ctx.save(); for (let k = 0; k < 6; k++) { const x = (114 + (k % 3) * 3 + Math.sin(time * .4 + k) * .4) * T, y = (3 + k * 3.1 + Math.sin(time * .5 + k * 2) * .3) * T, s = .35 + (k % 2) * .1 + (V.heads || 0) * .1, a = Math.min(1, V.eyesDeep * (.55 + .3 * Math.sin(time * 1.3 + k)) + (V.heads || 0) * .5), enr = (B && B.enraged) || (V.heads || 0) > .1, J = (V.jets || []).find(j => j.k === k && j.ph !== 'wait');
      if (J) { const g = ctx.createRadialGradient(J.x, J.y, 2, J.x, J.y, 60); g.addColorStop(0, `rgba(255,200,110,${J.ph === 'fire' ? .7 : .35 * J.t / .8})`); g.addColorStop(1, 'rgba(255,80,0,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(J.x, J.y, 60, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
      ctx.fillStyle = `rgba(6,20,22,${V.eyesDeep * .55})`; ctx.beginPath(); ctx.ellipse(x - 26 * s, y, 64 * s, 22 * s, -.2, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = enr ? `rgba(255,80,40,${a * .5})` : `rgba(255,170,60,${a * .45})`; ctx.beginPath(); for (const ex of [-10, 10]) { ctx.moveTo(x + ex * s + 12 * s, y); ctx.arc(x + ex * s, y, 12 * s, 0, Math.PI * 2); } ctx.fill(); ctx.fillStyle = `rgba(255,240,180,${a})`; ctx.beginPath(); for (const ex of [-10, 10]) { ctx.moveTo(x + ex * s + 3.4 * s, y); ctx.ellipse(x + ex * s, y, 3.4 * s, 1.8 * s, 0, 0, Math.PI * 2); } ctx.fill(); ctx.globalCompositeOperation = 'source-over'; } ctx.restore(); }
    if (B && !B.lw.gone) { const S = B.lw.s; ctx.save(); ctx.globalAlpha = .5 * Math.min(1, S); LW_PAL.veins = 0; lwTube(lwWave(lwBez([121 * T, 21 * T], [114 * T, 19 * T - 80 * S], [116 * T, 16.4 * T], [120 * T, 17.4 * T], 12), time, 14, 5), 70 * S, 54 * S, LW_PAL, time, true, 1); ctx.restore(); }
  }
  function lwFaunaUpdate(V, dt) { // turtles, rays, crabs and eels: they go about their life, and bolt when the Leviathan comes
    const d = dragon, T = TILE, scared = V.ph !== 'swim';
    for (const f of V.fauna) { if (f.gone >= 1) continue; f.ph += dt; const dx = f.x - d.x, dy = f.y - d.y, dd = Math.hypot(dx, dy) || 1;
      if (scared && !f.flee) { f.flee = 1; f.fT = Math.random() * .4; }
      if (f.k === 'crab') { if (scared || dd < 70) { f.gone = Math.min(1, f.gone + dt * (scared ? 1.4 : .9)); f.x += Math.sign(dx || 1) * 40 * dt; if (Math.random() < .3) sparks.push({ x: f.x, y: f.y + 4, vx: (Math.random() - .5) * 30, vy: -20, life: 0, max: .4, col: [180, 170, 130] }); } else { f.gone = Math.max(0, f.gone - dt * .5); f.x += (f.hx + Math.sin(f.ph * .5) * 30 - f.x) * Math.min(1, dt * 2); } continue; } // they scuttle sideways and dig into the sand
      if (f.k === 'eel') { f.out = scared || dd < 90 ? Math.max(0, (f.out === undefined ? 1 : f.out) - dt * 3) : Math.min(1, (f.out || 0) + dt * .5); continue; } // it hides in its burrow
      let tx = f.hx + Math.sin(f.ph * .3) * 90, ty = f.hy + Math.sin(f.ph * .45) * 40, sp = f.k === 'ray' ? 34 : 22;
      if (scared) { f.fT -= dt; if (f.fT <= 0) { tx = f.x - 600; ty = f.y + (f.y < LW_HY ? -200 : 200); sp = f.k === 'ray' ? 230 : 150; } }
      else if (dd < 110) { tx = f.x + dx / dd * 150; ty = f.y + dy / dd * 150; sp = 90; }
      const ax = tx - f.x, ay = ty - f.y, al = Math.hypot(ax, ay) || 1; f.vx += (ax / al * sp - f.vx) * Math.min(1, dt * 1.5); f.vy += (ay / al * sp - f.vy) * Math.min(1, dt * 1.5); f.x += f.vx * dt; f.y += f.vy * dt;
      if (scared && (f.y < -2 * T || f.y > (LW_R + 2) * T || f.x < -T)) f.gone = 1; }
  }
  function lwFaunaDraw(V, time, v) {
    for (const f of V.fauna) { if (f.gone >= 1 || f.x < v.x - 60 || f.x > v.x + v.w + 60 || f.y < v.y - 60 || f.y > v.y + v.h + 60) continue; const sp = Math.hypot(f.vx, f.vy); f.face = f.vx < -2 ? -1 : f.vx > 2 ? 1 : (f.face || 1); const face = f.face;
      ctx.save(); ctx.translate(f.x, f.y);
      if (f.k === 'turtle') { const fl = Math.sin(time * (2 + sp / 30) + f.ph); ctx.fillStyle = 'rgba(0,10,20,.2)'; ctx.beginPath(); ctx.ellipse(0, 22, 16, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.scale(face, 1);
        ctx.fillStyle = '#7a9a6a'; for (const [x, y, a] of [[6, -6, -1], [6, 6, 1], [-9, -5, -1], [-9, 5, 1]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a * (.5 + fl * .45)); ctx.beginPath(); ctx.ellipse(0, a * 6, 3.4, x > 0 ? 8 : 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
        ctx.fillStyle = '#8aa078'; ctx.beginPath(); ctx.ellipse(16, 0, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(18, -2, 1.4, 1.4);
        ctx.fillStyle = '#5a6a3a'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a4a24'; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 11, Math.sin(a) * 8.6); } ctx.stroke(); ctx.fillStyle = '#6e7e48'; ctx.beginPath(); ctx.ellipse(0, 0, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); }
      else if (f.k === 'ray') { const fl = Math.sin(time * (1.6 + sp / 60) + f.ph); ctx.fillStyle = 'rgba(0,10,20,.2)'; ctx.beginPath(); ctx.ellipse(0, 30, 24, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.scale(face, 1);
        ctx.fillStyle = '#3a4a5a'; ctx.beginPath(); ctx.moveTo(18, 0); ctx.quadraticCurveTo(4, -6, -6, -24 - fl * 6); ctx.quadraticCurveTo(-8, -6, -16, 0); ctx.quadraticCurveTo(-8, 6, -6, 24 + fl * 6); ctx.quadraticCurveTo(4, 6, 18, 0); ctx.fill();
        ctx.strokeStyle = '#2a3a4a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-30, Math.sin(time * 3 + f.ph) * 4, -44, Math.sin(time * 3 + f.ph + 1) * 6); ctx.stroke(); ctx.fillStyle = '#c8d0d8'; ctx.beginPath(); ctx.ellipse(8, 0, 4, 2.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(12, -4, 1.4, 1.4); ctx.fillRect(12, 2.6, 1.4, 1.4); }
      else if (f.k === 'crab') { const wk = Math.sin(time * 14 + f.ph); ctx.globalAlpha = 1 - f.gone; ctx.translate(0, f.gone * 4);
        ctx.strokeStyle = '#a83a2a'; ctx.lineWidth = 1.2; ctx.beginPath(); for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.moveTo(sx * 4, k * 2 - 1); ctx.lineTo(sx * 9, k * 3 - 3 + wk * (k % 2 ? 1 : -1)); } ctx.stroke();
        ctx.fillStyle = '#c84a32'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-8, -5, 2.4, 0, Math.PI * 2); ctx.moveTo(10.4, -5); ctx.arc(8, -5, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(-2, -4.6, 1.2, 1.2); ctx.fillRect(1, -4.6, 1.2, 1.2); }
      else if (f.k === 'eel') { const o = f.out || 0; ctx.fillStyle = '#1a1410'; ctx.beginPath(); ctx.ellipse(0, 6, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); if (o > .02) { const hx = Math.sin(time * 2 + f.ph) * 6, hy = 6 - o * 26; ctx.strokeStyle = '#5a6a2a'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 6); ctx.quadraticCurveTo(6 + Math.sin(time * 3) * 4, 6 - o * 12, hx, hy); ctx.stroke(); ctx.lineCap = 'butt'; ctx.fillStyle = '#e8e0a0'; ctx.beginPath(); ctx.arc(hx + 1.6, hy - 1, 1, 0, Math.PI * 2); ctx.fill(); } }
      ctx.restore(); }
  }
  function lwGround(time) {
    const V = city && city.lw; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: COLS * T, h: ROWS * T };
    // caustics: rippling light on the sand
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 1.6;
    const G = 46, i0 = Math.floor(v.x / G) - 1, i1 = Math.ceil((v.x + v.w) / G) + 1, j0 = Math.floor(v.y / G) - 1, j1 = Math.ceil((v.y + v.h) / G) + 1;
    for (let i = i0; i <= i1; i++) { const k = lwDepth(i * G); if (k > .95) continue; ctx.strokeStyle = `rgba(190,240,255,${.09 * (1 - k)})`; ctx.beginPath(); for (let j = j0; j <= j1; j++) { const x = i * G + Math.sin(time * 1.3 + j * .9 + i) * 9, y = j * G + Math.cos(time * 1.1 + i * .7) * 7; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14 + Math.sin(time * 2 + i + j) * 6, y + 10, x + 24, y + 2 + Math.cos(time * 1.7 + j) * 6); ctx.quadraticCurveTo(x + 18, y + 22, x + 4, y + 26); } ctx.stroke(); }
    ctx.restore();
    // the vents (black smokers) and what they breathe
    for (const vt of V.vents) { const x = vt.x, y = vt.y; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 10, 18, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.moveTo(x - 14, y + 8); ctx.lineTo(x - 6, y - 16); ctx.lineTo(x + 6, y - 16); ctx.lineTo(x + 14, y + 8); ctx.fill(); ctx.fillStyle = '#4a3a2c'; ctx.beginPath(); ctx.moveTo(x - 10, y + 6); ctx.lineTo(x - 4, y - 14); ctx.lineTo(x, y - 14); ctx.lineTo(x - 2, y + 6); ctx.fill();
      const g = ctx.createRadialGradient(x, y - 16, 1, x, y - 16, 14 + (vt.on ? 8 : 0)); g.addColorStop(0, 'rgba(255,170,60,.9)'); g.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 16, 22, 0, Math.PI * 2); ctx.fill();
      for (let k = 0; k < 5; k++) { const q = ((time * .5 + k / 5) % 1), r = 6 + q * 18; ctx.fillStyle = `rgba(30,24,22,${.45 * (1 - q)})`; ctx.beginPath(); ctx.arc(x + Math.sin(time + k) * q * 10, y - 20 - q * 70, r, 0, Math.PI * 2); ctx.fill(); }
      if (vt.on) { ctx.strokeStyle = `rgba(255,170,80,${vt.on})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 40, 0, Math.PI * 2); ctx.stroke(); } }
    lwTrench(V, time);
    // debris sliding into the trench
    for (let i = V.deb.length - 1; i >= 0; i--) { const b = V.deb[i]; b.t += 1 / 60; b.x += b.vx / 60; if (b.up) b.y -= 30 / 60; if (b.t > 1.6) { V.deb.splice(i, 1); continue; } ctx.fillStyle = `rgba(110,100,80,${1 - b.t / 1.6})`; ctx.fillRect(b.x, b.y, 3, 3); }
    // the boiling patches: a few bubbles first, then the water scalds
    for (const z of V.zones) { if (z.t < 0) continue; const hot = z.t > z.warn, k = hot ? Math.min(1, (z.t - z.warn) / .3, (z.warn + z.live - z.t) / .5) : z.t / z.warn;
      ctx.save(); ctx.translate(z.x, z.y); ctx.scale(1, .75);
      if (!hot) { ctx.strokeStyle = `rgba(255,170,90,${.25 + k * .5})`; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -time * 20; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, z.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = `rgba(255,150,70,${k * .14})`; ctx.beginPath(); ctx.arc(0, 0, z.r, 0, Math.PI * 2); ctx.fill(); }
      else { const g = ctx.createRadialGradient(0, 0, 4, 0, 0, z.r); g.addColorStop(0, `rgba(255,200,120,${.45 * k})`); g.addColorStop(.6, `rgba(255,110,40,${.3 * k})`); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, z.r * 1.1, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(255,230,200,${.35 * k})`; ctx.lineWidth = 1.2; for (let s = 0; s < 3; s++) { const r = ((time * 40 + s * z.r / 3) % z.r); ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); } }
      ctx.restore(); }
    // the whirlpool
    if (V.whirl) { const W = V.whirl, k = Math.min(1, W.t / .6, (W.life - W.t) / .6); ctx.save(); ctx.translate(W.x, W.y); ctx.scale(1, .7); for (let arm = 0; arm < 5; arm++) { ctx.strokeStyle = `rgba(190,235,255,${.35 * k})`; ctx.lineWidth = 3; ctx.beginPath(); for (let s = 0; s < 40; s++) { const r = 8 + s * 7, a = arm * 1.2566 + s * .2 - W.t * 4; s ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke(); } const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 50); g.addColorStop(0, `rgba(0,10,20,${.7 * k})`); g.addColorStop(1, 'rgba(0,10,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    // warnings: the bite, the tail's path, the beam's line
    const B = V.boss; if (B && !B.lw.gone) { const L = B.lw;
      if (L.ws === 'bite' && L.wt < 1.15) { const k = Math.min(1, L.wt / .9); ctx.strokeStyle = `rgba(255,60,60,${.3 + k * .5})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(L.bx, L.by, 56, 40, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = `rgba(255,40,40,${k * .16})`; ctx.fill(); }
      if (L.ws === 'beam' && L.wt < 1.1 && L.a0 !== undefined) { const [mx, my] = lwMouth(L); ctx.strokeStyle = `rgba(255,120,60,${.2 + L.wt / 1.1 * .45})`; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(L.a0) * 600, my + Math.sin(L.a0) * 600); ctx.stroke(); ctx.setLineDash([]); }
    }
    for (const J of V.jets || []) if (J.ph === 'aim') { ctx.strokeStyle = `rgba(255,120,60,${.25 + J.t / .8 * .5})`; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(J.x, J.y); ctx.lineTo(J.ex, J.ey); ctx.stroke(); ctx.setLineDash([]); }
    if (V.tail && V.tail.t < V.tail.warn) { const A = V.tail, k = A.t / A.warn; ctx.fillStyle = `rgba(255,60,60,${.08 + k * .16})`; ctx.fillRect(86 * T, A.y - 34, 26 * T, 68); ctx.strokeStyle = `rgba(255,80,80,${.3 + k * .4})`; ctx.lineWidth = 2; ctx.strokeRect(86 * T, A.y - 34, 26 * T, 68); }
    // the shadow of something huge passing over
    if (V.shadow > 0) { const g = ctx.createRadialGradient(LW_HX - 60, LW_HY + 60, 40, LW_HX - 60, LW_HY + 60, 520); g.addColorStop(0, `rgba(0,6,14,${.5 * V.shadow})`); g.addColorStop(1, 'rgba(0,6,14,0)'); ctx.fillStyle = g; ctx.fillRect(v.x, v.y, v.w, v.h); }
  }
    // the Leviathan's jet of fire: a white-hot core, turbulent flame that widens as it goes, a sheath of steam where it meets the water, and a boiling burst where it ends
  function lwJet(mx, my, ex, ey, time) { const len = Math.hypot(ex - mx, ey - my) || 1, ux = (ex - mx) / len, uy = (ey - my) / len, nx = -uy, ny = ux, N = 20, fr = Math.floor(time * 24);
      const edge = (f, amp, ph) => { const P = []; for (const side of [1, -1]) for (let k = 0; k <= N; k++) { const q = side > 0 ? k / N : 1 - k / N, w = (5 + 34 * Math.sqrt(q)) * f, o = side * (w + (Math.sin(time * 26 + q * 17 + ph + side) * .6 + (hash(fr + k, ph * 7 + side) - .5)) * amp * (.3 + q)); P.push([mx + ux * len * q + nx * o, my + uy * len * q + ny * o]); } return P; };
      const poly = P => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); };
      poly(edge(1.75, 10, 3)); ctx.fillStyle = 'rgba(190,220,235,.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(230,245,255,.22)'; ctx.lineWidth = 1.4; ctx.stroke(); // the steam sheath
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(mx, my, ex, ey); g.addColorStop(0, 'rgba(255,180,70,.7)'); g.addColorStop(.6, 'rgba(255,90,20,.5)'); g.addColorStop(1, 'rgba(200,40,10,.15)'); poly(edge(1, 8, 1)); ctx.fillStyle = g; ctx.fill(); // the flame
      const g2 = ctx.createLinearGradient(mx, my, ex, ey); g2.addColorStop(0, 'rgba(255,240,180,.85)'); g2.addColorStop(.7, 'rgba(255,170,60,.5)'); g2.addColorStop(1, 'rgba(255,120,30,0)'); poly(edge(.55, 5, 2)); ctx.fillStyle = g2; ctx.fill();
      const g3 = ctx.createLinearGradient(mx, my, ex, ey); g3.addColorStop(0, 'rgba(255,255,245,1)'); g3.addColorStop(.55, 'rgba(255,250,220,.7)'); g3.addColorStop(1, 'rgba(255,230,180,0)'); poly(edge(.2, 1.5, 4)); ctx.fillStyle = g3; ctx.fill(); // the white-hot core
      ctx.fillStyle = 'rgba(255,130,40,.32)'; ctx.beginPath(); for (let k = 0; k < 22; k++) { const q = ((k * .137 + time * 1.6) % 1), side = k % 2 ? 1 : -1, w = 5 + 34 * Math.sqrt(q), o = side * (w + q * 14 * (.5 + hash(k, fr % 7))), x = mx + ux * len * q + nx * o, y = my + uy * len * q + ny * o, r = 3 + q * 9; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); } ctx.fill(); // tongues of flame peeling off
      const eg = ctx.createRadialGradient(ex, ey, 4, ex, ey, 70); eg.addColorStop(0, 'rgba(255,220,140,.6)'); eg.addColorStop(.5, 'rgba(255,110,30,.25)'); eg.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, 70, 0, Math.PI * 2); ctx.fill(); // where it ends, the water boils
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, 34); mg.addColorStop(0, 'rgba(255,255,240,.95)'); mg.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 34, 0, Math.PI * 2); ctx.fill(); // the flare at its jaws
      ctx.restore();
      ctx.strokeStyle = 'rgba(230,248,255,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let k = 0; k < 3; k++) { const r = 20 + ((time * 70 + k * 18) % 54); ctx.moveTo(ex + r, ey); ctx.arc(ex, ey, r, 0, Math.PI * 2); } ctx.stroke(); }
  function lwWorld(time) {
    const V = city && city.lw; if (!V) return; const T = TILE, d = dragon, v = view || { x: 0, y: 0, w: COLS * T, h: ROWS * T };
    // kelp swaying (fades when you swim behind it)
    for (const k of V.kelp) { if (k.x < v.x - 60 || k.x > v.x + v.w + 60) continue; const near = Math.abs(d.x - k.x) < 40 && d.y < k.y + 10 && d.y > k.y - k.h; ctx.globalAlpha = near ? .35 : .85; const dk = lwDepth(k.x);
      ctx.strokeStyle = lwRgb([70, 130, 60], [30, 70, 60], dk); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(k.x, k.y); let px = k.x, py = k.y; for (let s = 1; s <= 8; s++) { const q = s / 8; px = k.x + Math.sin(time * 1.2 + k.ph + q * 3) * 12 * q; py = k.y - k.h * q; ctx.lineTo(px, py); } ctx.stroke();
      ctx.fillStyle = lwRgb([90, 150, 70], [40, 90, 70], dk); for (let s = 2; s <= 8; s++) { const q = s / 8, x = k.x + Math.sin(time * 1.2 + k.ph + q * 3) * 12 * q, y = k.y - k.h * q, side = s % 2 ? 1 : -1; ctx.beginPath(); ctx.ellipse(x + side * 6, y + 3, 7, 2.6, side * .6 + Math.sin(time * 2 + s) * .2, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#a8a040'; ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    lwFaunaDraw(V, time, v);
    // fish schools
    for (const F of V.fish) { const a = Math.atan2(F.vy, F.vx); for (let i = 0; i < F.n; i++) { const m = F.m[i], x = F.x + m.ox + Math.sin(time * 2 + m.ph) * 5, y = F.y + m.oy + Math.cos(time * 1.7 + m.ph) * 4; if (x < v.x - 20 || x > v.x + v.w + 20) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = F.col; ctx.beginPath(); ctx.ellipse(0, 0, 5, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-8, -2.4 + Math.sin(time * 14 + i)); ctx.lineTo(-8, 2.4 + Math.sin(time * 14 + i)); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(2.4, -.8, 1, 1); ctx.restore(); } }
    // songs of the sirens
    for (const s of V.songs) { ctx.strokeStyle = `rgba(200,240,255,${.7 - s.t * .2})`; ctx.lineWidth = 1.6; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(s.x, s.y, 4 + k * 4 + Math.sin(s.t * 12) * 1.5, Math.atan2(s.vy, s.vx) - .8, Math.atan2(s.vy, s.vx) + .8); ctx.stroke(); } ctx.fillStyle = '#e8f8ff'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('♪', s.x - 4, s.y + 3); }
    // steam from your breath
    for (const s of V.steam) { const k = s.t / s.life; ctx.fillStyle = `rgba(230,245,255,${.32 * (1 - k)})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,255,255,${.25 * (1 - k)})`; ctx.lineWidth = 1; ctx.stroke(); }
    const B = V.boss; if (B && B.lw.beam) lwJet(B.lw.beam.mx, B.lw.beam.my, B.lw.beam.ex, B.lw.beam.ey, time);
    for (const J of V.jets || []) if (J.ph === 'fire') lwJet(J.x, J.y, J.ex, J.ey, time);
    // bubbles
    { const soft = new Path2D(), rim = new Path2D(), hi = new Path2D(); for (const b of V.bub) { if (b.x < v.x - 10 || b.x > v.x + v.w + 10 || b.y < v.y - 10 || b.y > v.y + v.h + 10) continue; const k = b.t / b.life, r = b.r * (k < .15 ? k / .15 : 1) * (1 + k * .3); if (r < .4 || k > .92) continue; soft.moveTo(b.x + r, b.y); soft.arc(b.x, b.y, r, 0, Math.PI * 2); rim.moveTo(b.x + r * Math.cos(-.4), b.y + r * Math.sin(-.4)); rim.arc(b.x, b.y, r, -.4, Math.PI * .9); hi.moveTo(b.x - r * .07, b.y - r * .38); hi.arc(b.x - r * .35, b.y - r * .38, r * .28, 0, Math.PI * 2); }
      ctx.fillStyle = 'rgba(200,235,255,.16)'; ctx.fill(soft); ctx.strokeStyle = 'rgba(225,248,255,.45)'; ctx.lineWidth = .8; ctx.stroke(rim); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(hi); } // bubbles: soft, see-through, with a glint
    // the tail sweeping out of the trench
    if (V.tail && V.tail.t > V.tail.warn) { const A = V.tail, k = Math.min(1.2, (A.t - A.warn) / .55), x = A.x, P = lwBez([118 * T, A.y + 40], [114 * T, A.y - 30], [x + 220, A.y + 20], [x, A.y], 18); ctx.save(); ctx.globalAlpha = Math.min(1, (A.warn + 1.1 - A.t) * 3); lwTube(P, 64, 20, LW_PAL, time, true, .9);
      ctx.fillStyle = '#173a3c'; ctx.beginPath(); ctx.moveTo(x, A.y); ctx.quadraticCurveTo(x - 30, A.y - 40, x - 50, A.y - 44); ctx.quadraticCurveTo(x - 30, A.y, x - 50, A.y + 44); ctx.quadraticCurveTo(x - 30, A.y + 40, x, A.y); ctx.fill(); ctx.strokeStyle = '#0c2224'; ctx.lineWidth = 1.4; for (let s = -3; s <= 3; s++) { ctx.beginPath(); ctx.moveTo(x - 4, A.y); ctx.lineTo(x - 46, A.y + s * 13); ctx.stroke(); } ctx.restore(); }
    // marine snow and light shafts from far above
    ctx.fillStyle = 'rgba(230,240,240,.5)'; for (const s of V.snow) { const x = s.x + Math.sin(time + s.ph) * 6; if (x < v.x || x > v.x + v.w || s.y < v.y || s.y > v.y + v.h) continue; ctx.fillRect(x, s.y, s.s, s.s); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const dk = lwDepth(v.x + v.w / 2);
    for (let k = 0; k < 5; k++) { const x = v.x + ((k * 173 + time * 8) % (v.w + 200)) - 100, a = (.05 + .03 * Math.sin(time * .7 + k)) * (1 - dk); if (a <= 0) continue; const g = ctx.createLinearGradient(0, v.y, 0, v.y + v.h); g.addColorStop(0, `rgba(170,230,255,${a})`); g.addColorStop(1, 'rgba(170,230,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, v.y); ctx.lineTo(x + 50, v.y); ctx.lineTo(x + 170, v.y + v.h); ctx.lineTo(x + 70, v.y + v.h); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    // a blue veil over everything: we are under the sea
    ctx.fillStyle = `rgba(20,90,130,${.08 + dk * .06})`; ctx.fillRect(v.x, v.y, v.w, v.h);
  }
  function lwHud(top) {
    const V = city && city.lw; if (!V || V.card < 0) return; const T = V.card; if (T > 3.6) return;
    const a = Math.max(0, Math.min(1, T / .3, (3.6 - T) / .5)), cy = H * .7, bh = 104 * a;
    const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(0,14,20,.85)'); g.addColorStop(.75, 'rgba(0,14,20,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, cy - bh / 2, W, bh);
    ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lw = Math.min(1, T / .6) * (W * .42);
    ctx.fillStyle = '#5ac8b8'; ctx.fillRect(W / 2 - lw, cy - 40, lw * 2, 1.5); ctx.fillRect(W / 2 - lw, cy + 36, lw * 2, 1.5);
    ctx.font = 'bold 12px Georgia, serif'; ctx.fillStyle = '#9ae8d8'; ctx.fillText('〰  UNA DE SUS SIETE CABEZAS  〰', W / 2, cy - 27);
    let fs = 44; ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText('LEVIATÁN').width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); ctx.font = `bold ${fs}px Georgia, serif`; }
    const sc = 1 + Math.max(0, .35 - T) * 1.5; ctx.save(); ctx.translate(W / 2, cy + 6); ctx.scale(sc, sc); const tg = ctx.createLinearGradient(0, -fs / 2, 0, fs / 2); tg.addColorStop(0, '#e8fff8'); tg.addColorStop(.5, '#4ad8c0'); tg.addColorStop(1, '#0a5a5a'); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText('LEVIATÁN', 0, 0); ctx.fillStyle = tg; ctx.fillText('LEVIATÁN', 0, 0); ctx.restore();
    ctx.font = 'italic 13px Georgia, serif'; ctx.fillStyle = '#d8f0e8'; ctx.fillText('La Serpiente del Abismo', W / 2, cy + 46); ctx.globalAlpha = 1;
  }
  function lwLight() { const d = dragon, k = lwDepth(d.x); return `rgba(0,14,30,${(.12 + k * .38).toFixed(3)})`; }
  function lwHoles(hole) {
    const V = city && city.lw; if (!V) return;
    for (const vt of V.vents) hole(vt.x, vt.y - 16, 90, .7);
    for (const m of heroes) if (m.lwMob === 'jelly' && m.state !== 'dead') hole(m.x, m.y, m.ws === 'charge' ? 90 : 60, .6);
    for (const z of V.zones) if (z.t > z.warn) hole(z.x, z.y, z.r * 1.4, .6);
    hole(dragon.x, dragon.y, 120, .35);
    for (const X of V.xh || []) { const [ex, ey] = lwXf(X, 14, -24); hole(ex, ey, 90, .45 * X.eye); }
    const B = V.boss; if (B && !B.lw.gone) { const L = B.lw, [ex, ey] = lwXf(L, 14, -24); hole(ex, ey, 160 * L.s, .55 * L.eye); hole(L.hx - 40 * L.s, L.hy, 300 * L.s, .5); for (const J of V.jets || []) if (J.ph === 'fire') for (let q = 0; q <= 1; q += .25) hole(J.x + (J.ex - J.x) * q, J.y + (J.ey - J.y) * q, 100, .7); if (L.beam) for (let q = 0; q <= 1; q += .2) hole(L.beam.mx + (L.beam.ex - L.beam.mx) * q, L.beam.my + (L.beam.ey - L.beam.my) * q, 110, .8); }
  }
  function lwFocus(vw, vh) { const V = city && city.lw, B = V && V.boss; if (!B || V.ph !== 'fight') return null; const d = dragon; return { x: d.x * .62 + (B.x - 40) * .38, y: d.y * .62 + B.y * .38 }; }

  registerMap({ id: 'v2abismo', challenge: true, hidden: true, name: 'El Abismo del Leviatán', label: '🐉 El Abismo', ico: '🐉', boss: 'Leviatán', region: 'Viajes 2.0', level: 20, xp: 620, wave: 11, get swim() { return !(city && city.lw && (city.lw.ph === 'won' || city.lw.ph === 'dying')); }, // (swimming ends when the Leviathan falls)
    grid: () => LW_GRID, paint: m => lwPaint(m), fights: [], citizens: 0, start: { x: 3, y: 11 }, testStart: { x: 86, y: 11 }, bg: '#06202e', minCamY: 0,
    greeting: '🌊 El fondo del mar: nadas, y tu fuego se vuelve vapor hirviente. Las fumarolas ♨️ recargan tu aliento',
    light: () => lwLight(), onEnter: () => lwOnEnter(), update: dt => lwUpdate(dt), drawGround: t => lwGround(t), drawWorld: t => lwWorld(t), drawHud: top => lwHud(top), holes: hole => lwHoles(hole), focus: (vw, vh) => lwFocus(vw, vh),
    wide: () => !!(city && city.lw && (city.lw.ph === 'fight' || city.lw.ph === 'dying' || (city.lw.ph === 'intro' && city.lw.et > 2.4))), zoomW: () => (city && city.lw && city.lw.boss && city.lw.boss.lw.ws === 'heads' ? .62 : .8),
    camera: camY => camY + Math.sin(performance.now() / 1000 * .9) * 2.5 });
