  // ===== Viajes 2.0 · Barco pirata (copia del barco del Kraken): mar animado, barco en marcha, cosas que se rompen, piratas nuevos y un Barbanegra con entrada propia (prefijo vp) =====
  // The shared Kraken / storm / flood / captain logic still lives in 13_pirate_kraken.js and 10_city_chests.js (they also accept 'v2pirata'); everything else is here.
  const VP_MASTS = [[14, 5], [30, 6], [46, 5]];
  const VP_KEGS = [[17, 9], [33, 2], [44, 9]]; // barrels of gunpowder: they blow up
  function vpBuild() {
    const g = PIRATE.map(r => [...r]);
    for (const [x, y] of [[5, 3], [10, 9], [16, 3], [17, 9], [33, 2], [34, 9], [44, 9], [45, 9], [50, 2], [59, 9], [60, 9]]) if (g[y][x] === '.') g[y][x] = 'T';
    return g.map(r => r.join(''));
  }
  const VP_GRID = vpBuild();
  function vpHullPath(m, grow) {
    const T = TILE; m.moveTo(1 * T - grow, 6 * T);
    for (let x = 1; x <= 72.5; x += .25) m.lineTo(x * T, (6 - SHIP_HW(x)) * T - grow);
    m.lineTo(72.5 * T + grow * 1.6, 6 * T);
    for (let x = 72.5; x >= 1; x -= .25) m.lineTo(x * T, (6 + SHIP_HW(x)) * T + grow);
    m.closePath();
  }
  const vpOnDeck = (x, y) => Math.abs(y / TILE - 6) < SHIP_HW(x / TILE) - .15;
  const vpMix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

  // ---------- the ship, painted once ----------
  function vpPaint(m) {
    const T = TILE, hull = grow => { m.beginPath(); vpHullPath(m, grow); };
    m.fillStyle = '#0d3f68'; m.fillRect(0, 0, COLS * T, ROWS * T);
    m.fillStyle = '#1e1008'; hull(15); m.fill(); // the hull, layer over layer
    m.fillStyle = '#3a210f'; hull(12); m.fill();
    m.strokeStyle = 'rgba(0,0,0,.4)'; m.lineWidth = 1; for (const k of [13.5, 11, 9.5]) { hull(k); m.stroke(); }
    m.strokeStyle = '#c8962e'; m.lineWidth = 1.6; hull(10.3); m.stroke(); // a gold stripe all around
    m.fillStyle = '#4e2c14'; hull(8); m.fill();
    m.strokeStyle = 'rgba(255,220,150,.12)'; m.lineWidth = 1; hull(7.2); m.stroke();
    for (let x = 6; x < 60; x += 2.6) for (const sg of [-1, 1]) { // the gunports along both sides, with a cannon mouth looking out
      const hw = SHIP_HW(x); if (hw < 3) continue; const y = (6 + sg * hw) * T + sg * 10.5;
      m.fillStyle = '#7a1e18'; m.fillRect(x * T - 5, y - 2.6, 10, 5.2); m.fillStyle = '#0c0806'; m.fillRect(x * T - 3.6, y - 1.6, 7.2, 3.2);
      m.fillStyle = '#2a2a30'; m.beginPath(); m.arc(x * T, y + sg * 2.4, 1.8, 0, Math.PI * 2); m.fill();
    }
    for (const sg of [-1, 1]) for (let x = 1.6; x < 4.2; x += .9) { const y = (6 + sg * SHIP_HW(x)) * T + sg * 10; m.fillStyle = '#c8962e'; m.beginPath(); m.arc(x * T, y, 3, 0, Math.PI * 2); m.fill(); m.fillStyle = '#ffd88a'; m.beginPath(); m.arc(x * T, y, 1.8, 0, Math.PI * 2); m.fill(); } // lit portholes of the stern cabin
    m.save(); hull(0); m.clip(); // the deck: long planks with nails and caulking
    for (let y = 1; y < 11; y++) for (let x = 0; x < 74; x++) {
      const px = x * T, py = y * T, r = hash(x + 31, y + 7), qd = x >= 57, b = (qd ? 118 : 138) + Math.floor(r * 12);
      m.fillStyle = `rgb(${b},${b - 44},${b - 88})`; m.fillRect(px, py, T, T);
      for (let k = 0; k < 4; k++) { const sh = hash(x * 3 + k, y * 5) * 14 - 7; m.fillStyle = `rgba(${sh > 0 ? '255,230,190' : '40,20,8'},${Math.abs(sh) / 70})`; m.fillRect(px, py + k * 8, T, 8); m.fillStyle = 'rgba(30,14,6,.45)'; m.fillRect(px, py + k * 8 + 7, T, 1); }
      m.fillStyle = 'rgba(30,14,6,.3)'; m.fillRect(px + ((x * 7 + y * 3) % 4) * 8, py + ((x + y) % 4) * 8, 1, 8);
      m.fillStyle = 'rgba(20,10,4,.55)'; m.fillRect(px + 3, py + 3, 1.2, 1.2); m.fillRect(px + 3, py + 19, 1.2, 1.2);
      if (r > .86) { m.fillStyle = 'rgba(20,10,4,.25)'; m.beginPath(); m.ellipse(px + 16, py + 16, 6, 3, r * 3, 0, Math.PI * 2); m.fill(); } // old stains
    }
    const sh = m.createLinearGradient(0, 2 * T, 0, 10 * T); sh.addColorStop(0, 'rgba(0,0,0,.28)'); sh.addColorStop(.12, 'rgba(0,0,0,0)'); sh.addColorStop(.88, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.28)'); m.fillStyle = sh; m.fillRect(0, 2 * T, 74 * T, 8 * T); // shade by the railings
    m.fillStyle = '#3a200c'; m.fillRect(56.6 * T, 0, 6, 12 * T); m.fillStyle = '#7a4c24'; for (let y = 1; y < 11; y += .5) m.fillRect(56.4 * T, y * T, 10, 3);
    for (let y = 2.4; y < 10; y += .8) { m.fillStyle = '#5a3416'; m.fillRect(56.5 * T, y * T, 5, 5); m.fillStyle = '#d8a83a'; m.beginPath(); m.arc(56.5 * T + 2.5, y * T + 2.5, 2, 0, Math.PI * 2); m.fill(); } // the balustrade of the quarterdeck with brass knobs
    m.restore();
    m.strokeStyle = '#5a3416'; m.lineWidth = 6; hull(1); m.stroke(); m.strokeStyle = '#9a6a38'; m.lineWidth = 2; hull(-.5); m.stroke(); // the railing
    for (let x = 1.5; x < 72; x += .7) for (const sg of [-1, 1]) { const hw = SHIP_HW(x); if (hw > .3) { m.fillStyle = '#2e1808'; m.fillRect(x * T - 2, (6 + sg * hw) * T - 3, 4, 6); if (Math.round(x * 10) % 21 === 0) { m.fillStyle = '#d8a83a'; m.beginPath(); m.arc(x * T, (6 + sg * hw) * T, 2.4, 0, Math.PI * 2); m.fill(); } } }
    // the bowsprit with its ropes, and a golden mermaid as the figurehead
    m.fillStyle = '#5a3a1a'; m.beginPath(); m.moveTo(72.2 * T, 6 * T - 4); m.lineTo(77 * T, 5.75 * T); m.lineTo(77 * T, 5.85 * T + 2); m.lineTo(72.2 * T, 6 * T + 4); m.fill();
    m.strokeStyle = 'rgba(200,170,120,.6)'; m.lineWidth = 1; for (const [a, b] of [[69, 4.3], [69, 7.7], [70.5, 5], [70.5, 7]]) { m.beginPath(); m.moveTo(a * T, b * T); m.lineTo(76.6 * T, 5.8 * T); m.stroke(); }
    const fx = 73.2 * T, fy = 6 * T; m.fillStyle = '#c8962e'; m.beginPath(); m.ellipse(fx, fy, 9, 5, 0, 0, Math.PI * 2); m.fill(); m.beginPath(); m.moveTo(fx - 8, fy - 3); m.quadraticCurveTo(fx - 18, fy - 10, fx - 22, fy - 3); m.quadraticCurveTo(fx - 16, fy, fx - 22, fy + 4); m.quadraticCurveTo(fx - 16, fy + 8, fx - 8, fy + 3); m.fill();
    m.fillStyle = '#ffe08a'; m.beginPath(); m.arc(fx + 7, fy, 3.6, 0, Math.PI * 2); m.fill(); m.fillStyle = '#a06a1a'; m.beginPath(); m.arc(fx + 5, fy - 1, 3.6, Math.PI * .6, Math.PI * 1.6); m.fill();
    // the stern: carved gold scrolls and two big lanterns
    m.strokeStyle = '#c8962e'; m.lineWidth = 2; for (const sg of [-1, 1]) { m.beginPath(); for (let a = 0; a < 6; a += .3) { const r = 2 + a * 1.6, x = 1.2 * T - 10 + Math.cos(a) * r, y = 6 * T + sg * (1.6 * T + Math.sin(a) * r); a ? m.lineTo(x, y) : m.moveTo(x, y); } m.stroke(); }
    const T2 = T;
    // the ship's wheel and the binnacle
    m.fillStyle = '#4a2a12'; m.fillRect(4.5 * T2 - 3, 6 * T2 - 2, 6, 18); m.strokeStyle = '#7a4c24'; m.lineWidth = 3.4; m.beginPath(); m.arc(4.5 * T2, 6 * T2 - 4, 11, 0, Math.PI * 2); m.stroke();
    m.lineWidth = 2.2; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; m.beginPath(); m.moveTo(4.5 * T2, 6 * T2 - 4); m.lineTo(4.5 * T2 + Math.cos(a) * 16, 6 * T2 - 4 + Math.sin(a) * 16); m.stroke(); m.fillStyle = '#a8743a'; m.beginPath(); m.arc(4.5 * T2 + Math.cos(a) * 16, 6 * T2 - 4 + Math.sin(a) * 16, 1.8, 0, Math.PI * 2); m.fill(); }
    m.fillStyle = '#d8a83a'; m.beginPath(); m.arc(4.5 * T2, 6 * T2 - 4, 3.4, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#6a4220'; m.fillRect(6.4 * T2 - 5, 6 * T2 - 8, 10, 12); m.fillStyle = '#c8962e'; m.beginPath(); m.arc(6.4 * T2, 6 * T2 - 8, 5, Math.PI, 0); m.fill(); m.fillStyle = '#e8f0ff'; m.beginPath(); m.arc(6.4 * T2, 6 * T2 - 8, 2.6, 0, Math.PI * 2); m.fill(); m.strokeStyle = '#a01e1e'; m.lineWidth = 1; m.beginPath(); m.moveTo(6.4 * T2, 6 * T2 - 10); m.lineTo(6.4 * T2, 6 * T2 - 6); m.stroke(); // the compass
    // gratings over the hold, with light coming up from below
    for (const x of [18, 38]) { m.fillStyle = '#3a200c'; m.fillRect(x * T2 - 2, 5.4 * T2 - 2, 1.4 * T2 + 4, 1.2 * T2 + 4); m.fillStyle = '#1a0c04'; m.fillRect(x * T2, 5.4 * T2, 1.4 * T2, 1.2 * T2); m.fillStyle = 'rgba(255,190,90,.18)'; m.fillRect(x * T2 + 3, 5.4 * T2 + 3, 1.4 * T2 - 6, 1.2 * T2 - 6); m.fillStyle = '#5a3416'; for (let k = 0; k <= 5; k++) { m.fillRect(x * T2 + k * 8.6, 5.4 * T2, 2, 1.2 * T2); } for (let k = 0; k <= 4; k++) m.fillRect(x * T2, 5.4 * T2 + k * 9.4, 1.4 * T2, 2); }
    // coils of rope, cannonball piles, nets
    for (const [x, y] of [[11.2, 8.6], [35.4, 3.2], [48.2, 8.7], [58.8, 3.4], [25.6, 3.2]]) { m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x * T2 + 2, y * T2 + 3, 12, 8, 0, 0, Math.PI * 2); m.fill(); for (let r = 11; r > 2; r -= 2.4) { m.strokeStyle = r % 4.8 < 2.4 ? '#b89a66' : '#8a6e44'; m.lineWidth = 2.6; m.beginPath(); m.ellipse(x * T2, y * T2, r, r * .7, 0, 0, Math.PI * 2); m.stroke(); } }
    for (const [x, y] of [[12.9, 3.3], [24.9, 8.5], [33.9, 3.3], [40.9, 8.5], [49.9, 3.3], [55.9, 8.5]]) for (const [ox, oy] of [[-5, 0], [0, 0], [5, 0], [-2.5, -4], [2.5, -4], [0, -8]]) { m.fillStyle = '#16161c'; m.beginPath(); m.arc(x * T2 + ox, y * T2 + oy, 3.2, 0, Math.PI * 2); m.fill(); m.fillStyle = '#5a5a68'; m.fillRect(x * T2 + ox - 1.6, y * T2 + oy - 1.6, 1.3, 1.3); }
    m.strokeStyle = 'rgba(190,160,110,.55)'; m.lineWidth = 1; for (const [x, y] of [[22.2, 2.6], [42.4, 9]]) { for (let k = 0; k < 6; k++) { m.beginPath(); m.moveTo(x * T2 + k * 6, y * T2); m.lineTo(x * T2 + k * 6 + 8, y * T2 + 18); m.stroke(); m.beginPath(); m.moveTo(x * T2 + k * 6 + 8, y * T2); m.lineTo(x * T2 + k * 6, y * T2 + 18); m.stroke(); } }
    // a treasure chest, a ship's bell, the anchor with its chain, a bucket and mop, a map table on the quarterdeck
    m.fillStyle = '#6a3a1a'; m.fillRect(53.6 * T2, 3.1 * T2, 26, 16); m.fillStyle = '#c8962e'; m.fillRect(53.6 * T2, 3.1 * T2 + 6, 26, 2); m.fillRect(53.6 * T2 + 11, 3.1 * T2 + 4, 4, 6); m.fillStyle = '#4a2a12'; m.fillRect(53.6 * T2, 3.1 * T2 - 10, 26, 10);
    m.fillStyle = '#ffd34a'; for (const [ox, oy] of [[4, 2], [10, 0], [16, 3], [21, 1], [30, 14], [34, 17], [-4, 15], [7, -2], [18, -1]]) { m.beginPath(); m.arc(53.6 * T2 + ox, 3.1 * T2 + oy, 2.6, 0, Math.PI * 2); m.fill(); } m.fillStyle = '#e83a5a'; m.beginPath(); m.arc(53.6 * T2 + 13, 3.1 * T2 + 1, 2.2, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#4a2a12'; m.fillRect(55.6 * T2, 8.5 * T2 - 12, 3, 14); m.fillRect(55.6 * T2 - 4, 8.5 * T2 - 12, 11, 2.4); m.fillStyle = '#d8a83a'; m.beginPath(); m.moveTo(55.6 * T2 - 3, 8.5 * T2 - 2); m.quadraticCurveTo(55.6 * T2 + 1.5, 8.5 * T2 - 14, 55.6 * T2 + 6, 8.5 * T2 - 2); m.fill();
    m.strokeStyle = '#4a4a52'; m.lineWidth = 3; m.beginPath(); m.moveTo(7 * T2, 8 * T2); m.lineTo(7 * T2, 9 * T2); m.moveTo(6.6 * T2, 8.2 * T2); m.lineTo(7.4 * T2, 8.2 * T2); m.stroke(); m.beginPath(); m.arc(7 * T2, 8.6 * T2, 12, .2, Math.PI - .2); m.stroke();
    m.strokeStyle = '#5a5a64'; m.lineWidth = 1.6; for (let k = 0; k < 7; k++) { m.beginPath(); m.ellipse(7 * T2 + 4 + k * 5, 7.9 * T2 - Math.sin(k * .7) * 4, 2.6, 1.6, 0, 0, Math.PI * 2); m.stroke(); }
    m.fillStyle = '#6a4a2a'; m.fillRect(27.6 * T2, 8.6 * T2, 12, 12); m.fillStyle = '#5a7a9a'; m.fillRect(27.6 * T2 + 1, 8.6 * T2 + 1, 10, 3); m.strokeStyle = '#8a6a40'; m.lineWidth = 2; m.beginPath(); m.moveTo(27.6 * T2 + 6, 8.6 * T2); m.lineTo(28.4 * T2, 7.6 * T2); m.stroke(); m.fillStyle = '#d8d0b8'; m.beginPath(); m.arc(28.4 * T2, 7.6 * T2, 5, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#5a3416'; m.fillRect(59.4 * T2, 8 * T2, 30, 18); m.fillStyle = '#e8d8a8'; m.fillRect(59.4 * T2 + 3, 8 * T2 + 2, 24, 14); m.strokeStyle = '#a0522d'; m.lineWidth = 1; m.beginPath(); m.moveTo(59.4 * T2 + 6, 8 * T2 + 12); m.bezierCurveTo(59.4 * T2 + 10, 8 * T2 + 4, 59.4 * T2 + 18, 8 * T2 + 14, 59.4 * T2 + 23, 8 * T2 + 5); m.stroke(); m.fillStyle = '#c0302a'; m.font = 'bold 7px system-ui'; m.textAlign = 'center'; m.fillText('✕', 59.4 * T2 + 23, 8 * T2 + 8);
    m.fillStyle = '#e8e0cc'; m.beginPath(); m.arc(44 * T2, 3.1 * T2, 5, 0, Math.PI * 2); m.fill(); m.fillStyle = '#1a1a1a'; m.fillRect(44 * T2 - 3, 3.1 * T2 - 1, 2, 2); m.fillRect(44 * T2 + 1, 3.1 * T2 - 1, 2, 2);
    m.fillStyle = '#7a1e2a'; m.beginPath(); m.ellipse(65 * T2, 6 * T2, 1.8 * T2, 1.1 * T2, 0, 0, Math.PI * 2); m.fill(); m.strokeStyle = '#d8a83a'; m.lineWidth = 2; m.beginPath(); m.ellipse(65 * T2, 6 * T2, 1.6 * T2, .95 * T2, 0, 0, Math.PI * 2); m.stroke(); // the captain's rug
  }

  // ---------- state ----------
  function vpOnEnter() {
    const V = city.vp = { t: 0, props: [], deb: [], scars: [], ropes: [], rails: [], masts: [], crew: [], pcl: 0, kSeen: false, kPrev: '' };
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (VP_GRID[y][x] === 'T') {
      const keg = VP_KEGS.some(([a, b]) => a === x && b === y), kind = keg ? 'keg' : (x + y) % 2 ? 'crate' : 'barrel';
      V.props.push({ cx: x, cy: y, x: x * TILE + 16, y: y * TILE + 16, kind, hp: kind === 'crate' ? 70 : kind === 'barrel' ? 50 : 24, max: kind === 'crate' ? 70 : kind === 'barrel' ? 50 : 24, heat: 0, burn: 0, hitT: 0, dead: false });
    }
    for (let x = 2; x < 72; x += 1.5) for (const sg of [-1, 1]) if (SHIP_HW(x) > .8) V.rails.push({ x, sg, broken: false });
    for (const [x, y] of VP_MASTS) V.masts.push({ cx: x, cy: y, x: x * TILE + 16, y: y * TILE + 16, fall: null, down: false, sail: 1, heat: 0, burn: 0, ph: Math.random() * 6 });
    for (const [cx, cy] of [[12, 2.7], [24, 9.2], [33, 2.7], [40, 9.2], [49, 2.7], [55, 9.2]]) { spawnHero('cannon', cx * TILE, cy * TILE); heroes[heroes.length - 1].face = 1; }
    city.captain = { x: 66 * TILE, y: 6 * TILE, state: 'idle', t: 0, say: 0, line: '', face: -1 };
  }
  function vpPropDmg(p, dmg) { if (p.dead) return; p.hp -= dmg; p.hitT = .22; if (p.hp <= 0) vpBreak(p); }
  function vpDebris(x, y, n, cols, up) {
    const V = city.vp; for (let i = 0; i < n && V.deb.length < 160; i++) { const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 120;
      V.deb.push({ x, y, z: 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6, vz: (up || 140) + Math.random() * 120, rot: Math.random() * 6, vr: (Math.random() - .5) * 18, len: 4 + Math.random() * 7, col: cols[Math.floor(Math.random() * cols.length)], life: 0, rest: false }); }
  }
  function vpBreak(p) {
    if (p.dead) return; p.dead = true; p.burn = 0;
    if (grid[p.cy]) grid[p.cy][p.cx] = 0;
    vpDebris(p.x, p.y, p.kind === 'keg' ? 8 : 12, p.kind === 'crate' ? ['#8a5a2a', '#6a4220', '#a8743a'] : ['#7a4a22', '#5a3416', '#4a4a52']);
    for (let i = 0; i < 6; i++) smoke.push({ x: p.x + (Math.random() - .5) * 16, y: p.y, vx: (Math.random() - .5) * 26, vy: -14 - Math.random() * 20, life: 0, max: .9 + Math.random() * .6, size: 5 });
    burst(p.x, p.y, 10, [200, 160, 110]); sfx('hit'); shake = Math.max(shake, .12);
    if (p.kind === 'keg') vpBoom(p.x, p.y);
    else if (Math.random() < .35) { const g = 2 + Math.floor(Math.random() * 3); gold += g; floatTxt(p.x, p.y - 18, `+${g} 🪙`); }
  }
  function vpBoom(x, y) { // a keg of gunpowder: a big blast that hurts everyone around and chains
    const V = city.vp;
    vfx.push({ kind: 'flash', x, y: y - 6, t: 0, max: .35, r: 90, col: '255,190,80' }); for (let k = 0; k < 2; k++) vfx.push({ kind: 'ripple', x, y, t: -k * .1, max: .6, r: 110, col: '255,160,70' });
    for (let i = 0; i < 26; i++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 200; sparks.push({ x, y: y - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .7 - 40, life: 0, max: .5 + Math.random() * .4, col: Math.random() < .5 ? [255, 200, 80] : [255, 110, 40] }); }
    for (let i = 0; i < 14; i++) smoke.push({ x: x + (Math.random() - .5) * 40, y: y - 4, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, life: 0, max: 1.4 + Math.random(), size: 9 });
    shake = Math.max(shake, .6); sfx('brazier'); if (navigator.vibrate) navigator.vibrate(60);
    for (const o of heroes) if ((o.type === 'pirate' || o.type === 'brute' || o.type === 'cannon') && o.state !== 'dead' && Math.hypot(o.x - x, o.y - y) < 75) { o.hp -= 110; o.hurtFlash = .3; if (!o.anchored) { o.vx += (o.x - x) * 5; o.vy += (o.y - y) * 5; } if (o.hp <= 0) killHero(o); }
    if (!dragon.dead && Math.hypot(dragon.x - x, dragon.y - y) < 58) { if (dragon.inv <= 0) hurtDragon({ x, y, dmg: 16 }); nudge(dragon, dragon.x - x || 1, dragon.y - y, 260, .14); }
    V.scars.push({ x, y, r: 22, rot: Math.random() * 6, burnt: true });
    for (const r of V.rails) if (!r.broken && Math.hypot(r.x * TILE - x, (6 + r.sg * SHIP_HW(r.x)) * TILE - y) < 70) vpRailBreak(r);
    for (const q of V.props) if (!q.dead && Math.hypot(q.x - x, q.y - y) < 70) vpPropDmg(q, 90);
  }
  function vpRailBreak(r) {
    r.broken = true; const x = r.x * TILE, y = (6 + r.sg * SHIP_HW(r.x)) * TILE;
    vpDebris(x, y, 6, ['#5a3416', '#9a6a38', '#2e1808'], 90); splashes.push({ x, y: y + r.sg * 20, t: 0 });
  }
  function vpSmash(x, y, rad, big) { // whatever the Kraken lands on is destroyed
    const V = city.vp; if (!V) return;
    for (const p of V.props) if (!p.dead && Math.hypot(p.x - x, p.y - y) < rad + 14) vpBreak(p);
    for (const r of V.rails) if (!r.broken && Math.hypot(r.x * TILE - x, (6 + r.sg * SHIP_HW(r.x)) * TILE - y) < rad + 10) vpRailBreak(r);
    if (vpOnDeck(x, y)) { V.scars.push({ x, y, r: big ? 30 : 17, rot: Math.random() * 6 }); vpDebris(x, y, big ? 14 : 7, ['#8a5a2a', '#6a4220', '#c08a52'], big ? 200 : 130); }
    if (big) for (const m of V.masts) if (!m.down && !m.fall && Math.hypot(m.x - x, m.y - y) < rad + 60) vpTopple(m, x, y);
  }
  function vpTopple(m, fx, fy) { // the mast cracks and falls across the deck
    const a = Math.atan2(m.y - fy, m.x - fx) || Math.PI / 2; m.fall = { t: 0, a, L: 5.6 * TILE, hit: false }; say('¡Cuidado, el mástil!', '#ffb04a', true); sfx('claw');
    vpDebris(m.x, m.y, 12, ['#5a3a1e', '#7a5230', '#3a2410'], 160);
  }
  function vpMastLand(m) {
    const V = city.vp, F = m.fall, ex = m.x + Math.cos(F.a) * F.L, ey = m.y + Math.sin(F.a) * F.L; m.down = true; F.hit = true; if (grid[m.cy]) grid[m.cy][m.cx] = 0;
    shake = Math.max(shake, .8); sfx('brazier'); if (navigator.vibrate) navigator.vibrate([60, 30, 120]);
    const near = (px, py) => { const vx = ex - m.x, vy = ey - m.y, k = Math.max(0, Math.min(1, ((px - m.x) * vx + (py - m.y) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - (m.x + vx * k), py - (m.y + vy * k)); };
    if (!dragon.dead && near(dragon.x, dragon.y) < 20 && dragon.inv <= 0) hurtDragon({ x: m.x, y: m.y, dmg: 18 });
    for (const o of heroes) if ((o.type === 'pirate' || o.type === 'brute') && o.state !== 'dead' && near(o.x, o.y) < 20) { o.hp -= 120; o.hurtFlash = .3; if (o.hp <= 0) killHero(o); }
    for (const p of V.props) if (!p.dead && near(p.x, p.y) < 22) vpBreak(p);
    for (const r of V.rails) if (!r.broken && near(r.x * TILE, (6 + r.sg * SHIP_HW(r.x)) * TILE) < 22) vpRailBreak(r);
    for (let k = .2; k <= 1; k += .2) { const px = m.x + (ex - m.x) * k, py = m.y + (ey - m.y) * k; if (vpOnDeck(px, py)) { burst(px, py, 6, [180, 140, 90]); smoke.push({ x: px, y: py, vx: 0, vy: -16, life: 0, max: 1, size: 7 }); } else splashes.push({ x: px, y: py, t: 0, big: k > .8 }); }
  }

  // ---------- update ----------
  function vpUpdate(dt) {
    const V = city.vp; if (!V) return; V.t += dt; const d = dragon, T = TILE;
    // your claw, bite and fire break things too
    const cl = d.claw || 0; if (cl > V.pcl + .05) { const px = d.x + d.dirX * 16, py = d.y + d.dirY * 10; for (const p of V.props) if (!p.dead && Math.hypot(p.x - px, p.y - py) < 30) { vpPropDmg(p, 40); vpDebris(p.x, p.y, 3, ['#8a5a2a', '#a8743a'], 80); } } V.pcl = cl;
    if (d.bite) for (const p of V.props) if (!p.dead && Math.hypot(p.x - d.x, p.y - d.y) < 26) vpPropDmg(p, 999);
    for (const f of fire) if (f.hot) {
      for (const p of V.props) if (!p.dead && Math.abs(p.x - f.x) < 15 && Math.abs(p.y - f.y) < 15) { p.heat += .035; if (p.heat >= 1 && p.burn <= 0) p.burn = p.kind === 'keg' ? .9 : 5; }
      for (const m of V.masts) if (!m.down && !m.fall && m.sail > 0 && Math.abs(f.x - m.x) < 16 && Math.abs(f.y - 6 * T) < 3.4 * T) { m.heat += .006; if (m.heat >= 1 && m.burn <= 0) { m.burn = 4; floatTxt(m.x, m.y - 40, '¡La vela arde!'); } }
    }
    for (const a of arrows) if (a.cannon) for (const p of V.props) if (!p.dead && Math.hypot(p.x - a.x, p.y - a.y) < 18) vpPropDmg(p, 999);
    for (const p of V.props) { p.hitT = Math.max(0, p.hitT - dt); if (p.burn > 0 && !p.dead) { p.burn -= dt; p.hp -= dt * (p.kind === 'keg' ? 40 : 14); if (Math.random() < .6) fire.push({ x: p.x + (Math.random() - .5) * 16, y: p.y - 6 - Math.random() * 8, vx: (Math.random() - .5) * 12, vy: -30 - Math.random() * 30, life: 0, max: .45, size: 3.2, hot: false }); if (p.hp <= 0) vpBreak(p); } }
    for (const m of V.masts) {
      if (m.burn > 0) { m.burn -= dt; m.sail = Math.max(0, m.sail - dt * .22); if (Math.random() < .8) fire.push({ x: m.x + (Math.random() - .5) * 18, y: 6 * T + (Math.random() - .5) * 6.6 * T - 30, vx: -20 + (Math.random() - .5) * 10, vy: -30 - Math.random() * 20, life: 0, max: .5, size: 3.5, hot: false }); if (m.burn <= 0) m.heat = 0; }
      if (m.fall && !m.down) { m.fall.t += dt; if (m.fall.t >= 1.1) vpMastLand(m); }
    }
    for (let i = V.deb.length - 1; i >= 0; i--) { const b = V.deb[i]; b.life += dt;
      if (!b.rest) { b.vz -= 420 * dt; b.z += b.vz * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; if (b.z <= 0) { b.z = 0; if (!vpOnDeck(b.x, b.y)) { splashes.push({ x: b.x, y: b.y, t: 0 }); V.deb.splice(i, 1); continue; } b.rest = true; b.life = 0; } }
      else if (b.life > 7) V.deb.splice(i, 1); }
    for (let i = V.ropes.length - 1; i >= 0; i--) { V.ropes[i].t += dt; if (V.ropes[i].t > 1.4) V.ropes.splice(i, 1); }
    // the crew: new pirates arrive swinging on ropes or with a hook for a hand
    for (const h of heroes) if (!h.vp && (h.type === 'pirate' || h.type === 'brute' || h.type === 'cannon')) {
      h.vp = 1; h.drawFn = vpDrawPirate; h.vpPeg = h.type === 'pirate' && Math.random() < .2; h.vpHat = Math.random() < .35;
      if (h.type !== 'pirate' || cine) continue;
      const r = Math.random();
      if (r < .4) { const side = h.y < 6 * T ? -1 : 1; h.vpSw = { t: 0, d: 1.05, x0: h.x + 150, y0: 6 * T + side * 1.2 * T, x1: h.x, y1: h.y, ax: h.x + 70, ay: (h.y + 6 * T) / 2 }; h.lurk = true; h.untouchable = true; h.x = h.vpSw.x0; h.y = h.vpSw.y0; floatTxt(h.x, h.y - 70, '¡Yo-ho-hooo!'); }
      else if (r < .75) { h.vpHk = true; h.vpHcd = 1.5 + Math.random() * 2; }
    }
    for (const h of heroes) {
      if (h.vpSw) { const S = h.vpSw; S.t += dt; const k = Math.min(1, S.t / S.d), e = k * k * (3 - 2 * k); h.x = S.x0 + (S.x1 - S.x0) * e; h.y = S.y0 + (S.y1 - S.y0) * e; h.face = -1; h.vpZ = 60 * (1 - e) + 34 * Math.sin(e * Math.PI);
        if (k >= 1) { V.ropes.push({ ax: S.ax, ay: S.ay, x: h.x, y: h.y, x0: S.x0, t: 0 }); h.vpSw = null; h.vpZ = 0; h.lurk = false; h.untouchable = false; burst(h.x, h.y + 6, 10, [190, 160, 120]); shake = Math.max(shake, .12); for (let j = 0; j < 5; j++) smoke.push({ x: h.x, y: h.y + 6, vx: (Math.random() - .5) * 40, vy: -8, life: 0, max: .6, size: 4 }); } }
      if (h.vpHk && h.state !== 'dead') vpHookTick(h, dt);
    }
    // the captain's grand entrance, then the Kraken (13_pirate_kraken.js)
    const C = city.captain;
    if (!city.castle && d.x > 55 * T) { city.castle = true; cine = { t: 0, x: 64.5 * T, y: 6 * T, len: 5.8, vpCap: true }; if (C) C.state = 'hidden';
      V.crew = [[58.4, 3, 1], [58.6, 9, -1], [60.8, 3.3, 1], [61, 8.7, -1], [59.6, 2.6, 1]].map(([x, y, s], i) => ({ x: x * T, y: y * T, s, ph: i * 1.3, run: 0, gone: false })); }
    if (cine && cine.vpCap) vpCapTick(cine, dt);
    if (city.castle && !cine && !V.kStart) { V.kStart = true; cine = { t: 0, x: 62 * T, y: 6 * T, len: 13, kraken: true }; }
    if (cine && cine.kraken && cine.t > 4.8) for (const c of V.crew) if (!c.gone) { c.run += dt; c.x -= 27 * dt; if (c.run > .3) c.y += (c.s > 0 ? -1 : 1) * 70 * dt; if (!vpOnDeck(c.x, c.y)) { c.gone = true; splashes.push({ x: c.x, y: c.y + c.s * -10, t: 0, big: true }); floatTxt(c.x, c.y - 20, '¡¡Aaah!!'); } }
    // the Kraken breaks everything it touches
    const K = city.kraken;
    if (K) {
      if (!V.kSeen) { V.kSeen = true; vpSmash(65.5 * T, 3.9 * T, 120, false); }
      if (K.state === 'gSlam' && V.kPrev !== 'gSlam') vpSmash(K.gx, K.gy, 70, true); V.kPrev = K.state;
      for (const a of K.arms || []) { if (a.state === 'slam' && a.vpPrev !== 'slam') vpSmash(a.tipX, a.tipY, 40, false); a.vpPrev = a.state; }
    }
  }
  function vpHookTick(h, dt) { // a pirate with a hook for a hand throws it on a chain and drags you in
    const d = dragon, H = h.vpH;
    if (!H) { h.vpHcd -= dt; const dist = Math.hypot(d.x - h.x, d.y - h.y); if (h.vpHcd <= 0 && !h.lurk && !d.dead && dist > 50 && dist < 160 && (h.state === 'walk' || h.state === 'idle')) { h.vpH = { ph: 'wind', t: 0, tx: d.x, ty: d.y, x: h.x, y: h.y }; h.lurk = true; h.face = d.x > h.x ? 1 : -1; } return; }
    H.t += dt; h.vx = h.vy = 0;
    if (H.ph === 'wind') { H.tx = d.x; H.ty = d.y; if (H.t > .5) { H.ph = 'fly'; H.t = 0; H.sx = h.x; H.sy = h.y - 12; sfx('claw'); } }
    else if (H.ph === 'fly') { const k = Math.min(1, H.t / .22); H.x = H.sx + (H.tx - H.sx) * k; H.y = H.sy + (H.ty - H.sy) * k;
      if (k >= 1) { H.ph = 'back'; H.t = 0; if (!d.dead && Math.hypot(d.x - H.x, d.y - H.y) < 24) { if (d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .7 }); nudge(d, h.x - d.x, h.y - d.y, 300, .2); floatTxt(d.x, d.y - 30, '¡Enganchado!'); burst(d.x, d.y - 6, 8, [220, 220, 230]); } } }
    else { const k = Math.min(1, H.t / .25); H.x += (h.x - H.x) * k; H.y += (h.y - 12 - H.y) * k; if (k >= 1) { h.vpH = null; h.lurk = false; h.vpHcd = 4 + Math.random() * 2; } }
  }
  function vpCapTick(c, dt) { // Barbanegra arrives: drums, a cannon salute, lightning, and he swings down from the rigging
    const C = city.captain, V = city.vp, T = TILE, t = c.t; if (!C) return;
    if (t > .1 && !c.e0) { c.e0 = true; sfx('portal'); shake = .3; say('🥁 Los tambores retumban...', '#e8c070', true); }
    if (t > .5 && !c.e1) { c.e1 = true; for (const w of V.crew) floatTxt(w.x, w.y - 28, '¡BAR-BA-NE-GRA!'); }
    for (let i = 0; i < 6; i++) { const at = .6 + i * .27; if (t > at && !(c['s' + i])) { c['s' + i] = true; const sg = i % 2 ? 1 : -1, x = (60 + i * 1.1) * T, y = (6 + sg * SHIP_HW(60 + i * 1.1)) * T + sg * 14; vfx.push({ kind: 'flash', x, y, t: 0, max: .25, r: 44, col: '255,200,90' }); for (let k = 0; k < 8; k++) smoke.push({ x, y, vx: sg * (30 + Math.random() * 40), vy: -10 - Math.random() * 20, life: 0, max: 1.2, size: 7 }); shake = Math.max(shake, .25); sfx('hit'); } }
    if (t > 1.5 && !c.e2) { c.e2 = true; for (const w of V.crew) floatTxt(w.x, w.y - 28, '¡BAR-BA-NE-GRA!'); }
    if (t > 2.2 && !c.e3) { c.e3 = true; city.flash = 1; sfx('brazier'); shake = .5; C.state = 'swing'; C.sw = 0; C.face = -1; }
    if (C.state === 'swing') { C.sw = Math.min(1, (t - 2.2) / 1.1); const e = C.sw * C.sw; C.x = (59 + 7 * e) * T; C.y = 6 * T; C.z = 190 * (1 - e) + 40 * Math.sin(e * Math.PI); C.face = 1;
      if (Math.random() < .6) sparks.push({ x: C.x, y: C.y - C.z - 10, vx: -40, vy: 10, life: 0, max: .4, col: [255, 120, 60] });
      if (C.sw >= 1) { C.state = 'idle'; C.z = 0; C.face = -1; C.x = 66 * T; shake = .9; if (navigator.vibrate) navigator.vibrate([80, 30, 80]); sfx('brazier');
        for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: C.x, y: C.y + 6, t: -k * .14, max: .9, r: 130, col: '255,90,50' }); burst(C.x, C.y, 30, [255, 170, 90]); V.scars.push({ x: C.x, y: C.y + 8, r: 16, rot: 1 });
        for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; smoke.push({ x: C.x + Math.cos(a) * 10, y: C.y + 6, vx: Math.cos(a) * 90, vy: Math.sin(a) * 40, life: 0, max: .8, size: 6 }); }
        C.say = 1.8; C.line = '¡¿Quién osa pisar MI cubierta?!'; } }
    if (t > 4 && !c.e4) { c.e4 = true; C.pose = 'raise'; }
    if (t > 4.5 && !c.e5) { c.e5 = true; city.flash = 1; c.zap = .4; shake = .6; sfx('brazier'); burst(C.x - 10, C.y - 54, 24, [220, 235, 255]); }
    if (c.zap) c.zap = Math.max(0, c.zap - dt);
    if (t > 5.6) C.pose = '';
  }

  // ---------- drawing: the sea ----------
  function vpGround(time) {
    const V = city.vp; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: COLS * T, h: ROWS * T }, st = city.storm || 0, off = time * (70 + st * 30);
    ctx.save(); ctx.beginPath(); ctx.rect(v.x - 60, v.y - 60, v.w + 120, v.h + 120); vpHullPath(ctx, 14); ctx.clip('evenodd');
    const g = ctx.createLinearGradient(0, v.y, 0, v.y + v.h); g.addColorStop(0, vpMix([22, 92, 140], [14, 36, 56], st)); g.addColorStop(.5, vpMix([14, 70, 118], [10, 28, 46], st)); g.addColorStop(1, vpMix([10, 52, 92], [8, 22, 38], st)); ctx.fillStyle = g; ctx.fillRect(v.x - 60, v.y - 60, v.w + 120, v.h + 120);
    // long swells rolling past
    for (let y = Math.floor(v.y / 22) * 22 - 22; y < v.y + v.h + 30; y += 22) { const a = 3 + st * 5; ctx.strokeStyle = `rgba(${st > .5 ? '120,150,170' : '120,200,240'},${.1 + st * .05})`; ctx.lineWidth = 7; ctx.beginPath();
      for (let x = v.x - 40; x <= v.x + v.w + 40; x += 16) { const yy = y + Math.sin((x + off * .6) * .018 + y * .3) * a + Math.sin((x + off) * .041 - time) * 2; x === v.x - 40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
    // whitecaps that flow toward the stern
    const CW = 58, CH = 30, i0 = Math.floor((v.x + off) / CW) - 1, i1 = Math.ceil((v.x + v.w + off) / CW) + 1, j0 = Math.floor(v.y / CH) - 1, j1 = Math.ceil((v.y + v.h) / CH) + 1;
    ctx.lineCap = 'round';
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const r = hash(i * 7 + 3, j * 13 + 1), r2 = hash(i + 91, j * 3 + 7); if (r > .55 + (1 - st) * .1) continue;
      const x = i * CW - off + r2 * CW, y = j * CH + r * CH, a = Math.pow(Math.max(0, Math.sin(time * (1.2 + r2) + r * 20)), 2) * (.55 + st * .3), L = 7 + r2 * 12 + st * 6;
      if (a < .03) continue; ctx.strokeStyle = `rgba(230,248,255,${a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - L, y); ctx.quadraticCurveTo(x, y - 3 - st * 2, x + L, y); ctx.stroke();
      if (r < .12) { ctx.fillStyle = `rgba(255,255,255,${a * 1.4})`; ctx.fillRect(x + L * .3, y - 4, 1.6, 1.6); } }
    // sparkles of light
    if (st < .6) for (let k = 0; k < 40; k++) { const sx = v.x + ((hash(k, 3) * v.w * 1.3 - off * 1.0) % (v.w + 40) + v.w + 40) % (v.w + 40) - 20, sy = v.y + hash(k, 9) * v.h, a = Math.max(0, Math.sin(time * 3 + k * 1.7)) * .5 * (1 - st); if (a > .05) { ctx.fillStyle = `rgba(255,255,240,${a})`; ctx.fillRect(sx, sy, 2, 1); } }
    // floating things drift by: barrels, planks, seaweed, a bottle, a fish now and then
    const FW = 420, f0 = Math.floor((v.x + off * 1.1) / FW) - 1, f1 = Math.ceil((v.x + v.w + off * 1.1) / FW) + 1;
    for (let i = f0; i <= f1; i++) { const r = hash(i * 5 + 11, 77), r2 = hash(i * 3, 41), x = i * FW + r2 * 200 - off * 1.1, top = r < .5, y = top ? (-2.5 + r2 * 3.2) * T : (10.9 + r2 * 2.4) * T, bob = Math.sin(time * 2 + i) * 2; if (vpOnDeck(x, y)) continue;
      ctx.save(); ctx.translate(x, y + bob); const kind = Math.floor(hash(i, 19) * 5);
      ctx.fillStyle = 'rgba(0,20,40,.3)'; ctx.beginPath(); ctx.ellipse(2, 4, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      if (kind === 0) { ctx.fillStyle = '#6a4220'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 7, .3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#4a4a52'; ctx.fillRect(-4, -7, 2, 14); ctx.fillRect(3, -7, 2, 14); }
      else if (kind === 1) { ctx.rotate(r * 3); ctx.fillStyle = '#7a5230'; ctx.fillRect(-14, -2.5, 28, 5); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-14, 1.5, 28, 1); }
      else if (kind === 2) { ctx.strokeStyle = '#2e6a3a'; ctx.lineWidth = 2; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-8 + k * 4, -6 + Math.sin(time * 2 + k) * 3, -14 + k * 7, -2 + k); ctx.stroke(); } }
      else if (kind === 3) { ctx.rotate(Math.sin(time + i) * .4); ctx.fillStyle = 'rgba(120,200,160,.8)'; ctx.fillRect(-6, -2.5, 10, 5); ctx.fillRect(4, -1.2, 4, 2.4); ctx.fillStyle = '#e8d8a8'; ctx.fillRect(-4, -1.2, 5, 2.4); }
      else { const ph = (time * .7 + r * 9) % 3; if (ph < .8) { const k = ph / .8, jy = -Math.sin(k * Math.PI) * 18; ctx.fillStyle = '#a8c8d8'; ctx.beginPath(); ctx.ellipse(k * 26 - 13, jy, 5, 2.4, Math.cos(k * Math.PI) * .9, 0, Math.PI * 2); ctx.fill(); if (k < .1 || k > .9) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(k < .5 ? -13 : 13, 0, 4, 0, Math.PI * 2); ctx.stroke(); } } }
      ctx.restore(); }
    // the ship's shadow, the foam along the hull, the bow wave and the wake behind the stern
    ctx.save(); ctx.translate(10, 16); ctx.fillStyle = 'rgba(0,10,25,.32)'; ctx.beginPath(); vpHullPath(ctx, 12); ctx.fill(); ctx.restore();
    for (let x = 1; x < 72.5; x += .3) { if (x * T < v.x - 40 || x * T > v.x + v.w + 40) continue; const hw = SHIP_HW(x); for (const sg of [-1, 1]) { const n = Math.sin(x * 5.3 + time * 5 + sg) * .5 + .5, y = (6 + sg * hw) * T + sg * (16 + n * 4 + Math.sin(x * 2 - time * 3) * 2); ctx.fillStyle = `rgba(235,250,255,${.35 + n * .35})`; ctx.beginPath(); ctx.arc(x * T + ((time * 70) % (.3 * T)), y, 2 + n * 2.4, 0, Math.PI * 2); ctx.fill(); } }
    const bx = 72.8 * T, by = 6 * T;
    for (let s = 0; s < 360; s += 7) { const a = Math.max(0, 1 - s / 360), w = Math.sin((s + off) * .09) * .5 + .5; for (const sg of [-1, 1]) { const y = by + sg * (s * .5 + 4), x = bx - s; if (vpOnDeck(x, y)) continue; ctx.fillStyle = `rgba(240,252,255,${a * (.35 + w * .45)})`; ctx.beginPath(); ctx.arc(x, y + Math.sin(s * .2 + time * 4) * 2, 1.6 + w * 2.6 * a, 0, Math.PI * 2); ctx.fill(); } }
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx + 30, by - 4 + Math.sin(time * 6) * 2); ctx.quadraticCurveTo(bx + 46, by, bx + 30, by + 4 + Math.sin(time * 6) * 2); ctx.stroke(); // the bowsprit cutting the water
    for (let s = 0; s < 520; s += 6) { const k = s / 520, wd = 34 + s * .32, idx = Math.floor((s + off) / 6); for (let q = 0; q < 3; q++) { const r = hash(idx * 3 + q, 5), x = T - 6 - s, y = 6 * T + (r - .5) * wd * 1.6 + Math.sin(s * .05 + time * 2) * 6; ctx.fillStyle = `rgba(230,248,255,${(1 - k) * (.25 + r * .35)})`; ctx.beginPath(); ctx.arc(x, y, 1.6 + r * 3 * (1 - k * .6), 0, Math.PI * 2); ctx.fill(); } }
    ctx.restore();
    // broken railings, holes in the deck
    for (const r of V.rails) if (r.broken) { const x = r.x * T, y = (6 + r.sg * SHIP_HW(r.x)) * T; ctx.fillStyle = vpMix([14, 60, 100], [10, 26, 42], st); ctx.beginPath(); ctx.moveTo(x - 20, y - 4 * r.sg); for (let k = 0; k <= 6; k++) ctx.lineTo(x - 20 + k * 6.6, y + r.sg * (k % 2 ? 2 : -3)); ctx.lineTo(x + 20, y + r.sg * 9); ctx.lineTo(x - 20, y + r.sg * 9); ctx.fill();
      ctx.fillStyle = '#9a6a38'; for (const sx of [-21, 19]) { ctx.beginPath(); ctx.moveTo(x + sx, y - 3); ctx.lineTo(x + sx + (sx < 0 ? 7 : -7), y + r.sg * 1); ctx.lineTo(x + sx, y + 3); ctx.fill(); } }
    for (const s of V.scars) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.rot); ctx.fillStyle = s.burnt ? 'rgba(20,12,8,.7)' : '#1a0c04'; ctx.beginPath(); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, rr = s.r * (k % 2 ? .6 : 1) * (.85 + hash(k, s.r) * .3); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .7); } ctx.closePath(); ctx.fill();
      if (!s.burnt) { ctx.fillStyle = `rgba(30,90,140,${.5 + Math.sin(time * 3 + s.x) * .15})`; ctx.beginPath(); ctx.ellipse(0, 0, s.r * .45, s.r * .3, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#a8743a'; ctx.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + .3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * s.r * .5, Math.sin(a) * s.r * .35); ctx.lineTo(Math.cos(a) * s.r * 1.05, Math.sin(a) * s.r * .75); ctx.stroke(); } }
      ctx.restore(); }
    // masts: the base, its shrouds to the railings; or fallen across the deck
    for (const m of V.masts) {
      const F = m.fall;
      if (!F) { ctx.strokeStyle = 'rgba(60,40,20,.6)'; ctx.lineWidth = 1.4; for (const [ox, sg] of [[-3, -1], [-1.5, -1], [3, -1], [1.5, -1], [-3, 1], [-1.5, 1], [3, 1], [1.5, 1]]) { ctx.beginPath(); ctx.moveTo(m.x, m.y - 4); ctx.lineTo((m.cx + ox) * T, (6 + sg * SHIP_HW(m.cx + ox)) * T); ctx.stroke(); }
        ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(m.x, m.y + 10, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.arc(m.x, m.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.arc(m.x - 2, m.y - 2, 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(m.x, m.y, 12, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#c8962e'; ctx.fillRect(m.x - 12, m.y - 1, 24, 2); continue; }
      const k = Math.min(1, F.t / 1.1), L = F.L * Math.sin(k * k * Math.PI / 2), ex = m.x + Math.cos(F.a) * L, ey = m.y + Math.sin(F.a) * L;
      if (!m.down) { ctx.fillStyle = `rgba(0,0,0,${.15 + k * .25})`; ctx.beginPath(); ctx.ellipse(m.x + Math.cos(F.a) * F.L * .5, m.y + Math.sin(F.a) * F.L * .5, F.L * .5, 10, F.a, 0, Math.PI * 2); ctx.fill(); }
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(F.a); const len = Math.hypot(ex - m.x, ey - m.y);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(4, 5, len, 9); ctx.fillStyle = '#5a3a1e'; ctx.fillRect(0, -5, len, 10); ctx.fillStyle = '#7a5230'; ctx.fillRect(0, -4, len, 3); ctx.fillStyle = '#3a2410'; for (let s = 30; s < len; s += 40) ctx.fillRect(s, -5, 3, 10);
      if (m.sail > .05 && len > F.L * .5) { ctx.fillStyle = `rgba(232,220,190,${.9 * m.sail})`; ctx.beginPath(); ctx.moveTo(len * .35, -6); for (let s = 0; s <= 8; s++) ctx.lineTo(len * (.35 + s * .06), -6 - 16 - Math.sin(s * 1.7) * 6); ctx.lineTo(len * .83, -6); ctx.fill(); ctx.strokeStyle = 'rgba(120,100,70,.5)'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore(); ctx.fillStyle = '#3a2410'; ctx.beginPath(); ctx.arc(m.x, m.y, 9, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c08a52'; for (let s = 0; s < 6; s++) { const a = s; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x + Math.cos(a) * 11, m.y + Math.sin(a) * 11); ctx.lineTo(m.x + Math.cos(a + .3) * 6, m.y + Math.sin(a + .3) * 6); ctx.fill(); }
    }
    // crates, barrels and gunpowder kegs
    for (const p of V.props) vpDrawProp(p, time);
    // resting debris on the deck
    for (const b of V.deb) if (b.rest) { ctx.save(); ctx.globalAlpha = Math.min(1, (7 - b.life) / 1.5); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.fillStyle = b.col; ctx.fillRect(-b.len / 2, -1.2, b.len, 2.4); ctx.restore(); }
    // the cheering crew on the quarterdeck
    for (const c of V.crew) if (!c.gone) vpDrawCrew(c, time);
  }
  function vpDrawProp(p, time) {
    const x = p.x, y = p.y, w = p.hitT > 0 ? Math.sin(p.hitT * 60) * 2 : 0;
    if (p.dead) { ctx.fillStyle = 'rgba(20,12,6,.55)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 13, 6, 0, 0, Math.PI * 2); ctx.fill(); if (p.kind === 'barrel') { ctx.fillStyle = 'rgba(80,30,40,.35)'; ctx.beginPath(); ctx.ellipse(x + 6, y + 8, 16, 6, .2, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#4a2c14'; ctx.fillRect(x - 9, y + 3, 6, 2); ctx.fillRect(x + 3, y + 6, 7, 2); ctx.fillRect(x - 2, y + 9, 5, 2); return; }
    const dmg = 1 - p.hp / p.max, sc = p.burn > 0 ? .5 : 0;
    ctx.save(); ctx.translate(x + w, y);
    ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.fillRect(-13, 10, 28, 5);
    if (p.kind === 'crate') {
      ctx.fillStyle = vpMix([150, 100, 52], [60, 34, 18], sc); ctx.fillRect(-13, -13, 26, 26); ctx.fillStyle = 'rgba(255,230,180,.15)'; ctx.fillRect(-13, -13, 26, 3);
      ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 2.2; ctx.strokeRect(-12, -12, 24, 24); ctx.beginPath(); ctx.moveTo(-12, -12); ctx.lineTo(12, 12); ctx.stroke(); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(12, -4); ctx.moveTo(-12, 4); ctx.lineTo(12, 4); ctx.stroke();
      ctx.fillStyle = '#5a5a64'; for (const [cx, cy] of [[-13, -13], [9, -13], [-13, 9], [9, 9]]) ctx.fillRect(cx, cy, 4, 4);
      ctx.fillStyle = 'rgba(30,14,6,.6)'; ctx.font = 'bold 7px system-ui'; ctx.textAlign = 'center'; ctx.fillText('☠', 4, -5);
    } else {
      const keg = p.kind === 'keg'; ctx.fillStyle = keg ? vpMix([120, 40, 30], [50, 20, 14], sc) : vpMix([134, 82, 40], [55, 30, 16], sc); ctx.beginPath(); ctx.ellipse(0, 0, 11, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(3, -12, 4, 24); ctx.fillStyle = 'rgba(255,230,180,.16)'; ctx.fillRect(-7, -11, 3, 21);
      ctx.fillStyle = '#4a4a52'; ctx.fillRect(-11, -7, 22, 2.4); ctx.fillRect(-11, 5, 22, 2.4);
      if (keg) { ctx.fillStyle = '#f0e0b0'; ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💥', 0, 0); ctx.strokeStyle = '#d8c090'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -13); ctx.quadraticCurveTo(4, -18, 2, -21); ctx.stroke(); if (p.burn > 0 || Math.sin(time * 8) > .7) { ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.arc(2, -21, 1.6, 0, Math.PI * 2); ctx.fill(); } }
    }
    if (dmg > .3) { ctx.strokeStyle = 'rgba(20,10,4,.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(-1, -2); ctx.lineTo(-4, 5); if (dmg > .6) { ctx.moveTo(7, -9); ctx.lineTo(3, 0); ctx.lineTo(8, 8); } ctx.stroke(); }
    if (p.heat > .1 && p.burn <= 0) { ctx.fillStyle = `rgba(255,120,40,${Math.min(.35, p.heat * .35)})`; ctx.fillRect(-12, -12, 24, 24); }
    ctx.restore();
  }
  function vpDrawCrew(c, time) { // little cheering pirates (only for the show)
    const T = TILE, j = c.run > 0 ? Math.abs(Math.sin(time * 16)) * 3 : Math.abs(Math.sin(time * 6 + c.ph)) * 4, cheer = !c.run;
    ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 6, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.translate(0, -j); ctx.scale(1.1, 1.1);
    ctx.fillStyle = '#2a2420'; ctx.fillRect(-3, 3, 2.4, 6); ctx.fillRect(.6, 3, 2.4, 6); ctx.fillStyle = '#f2f2f2'; ctx.fillRect(-4.5, -5, 9, 9); ctx.fillStyle = ['#c0302a', '#2a5a9a', '#2a2a30'][Math.floor(c.ph) % 3]; for (let y = -4; y < 4; y += 2.6) ctx.fillRect(-4.5, y, 9, 1.2);
    ctx.fillStyle = '#e8b88a'; ctx.beginPath(); ctx.arc(0, -9, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c0302a'; ctx.beginPath(); ctx.arc(0, -10, 4.2, Math.PI, 0); ctx.fill();
    if (cheer) { ctx.strokeStyle = '#e0e6ee'; ctx.lineWidth = 1.4; const a = -1.9 + Math.sin(time * 6 + c.ph) * .4; ctx.beginPath(); ctx.moveTo(3, -4); ctx.lineTo(3 + Math.cos(a) * 11, -4 + Math.sin(a) * 11); ctx.stroke(); }
    else { ctx.fillStyle = '#e8b88a'; ctx.fillRect(-6, -10, 2, 4); ctx.fillRect(4, -10, 2, 4); }
    ctx.restore();
  }

  // ---------- drawing: above everything (sails, flags, birds, wind) ----------
  function vpWorld(time) {
    const V = city.vp; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: COLS * T, h: ROWS * T }, st = city.storm || 0, d = dragon;
    for (const b of V.deb) if (!b.rest) { ctx.save(); ctx.translate(b.x, b.y - b.z); ctx.rotate(b.rot); ctx.fillStyle = b.col; ctx.fillRect(-b.len / 2, -1.3, b.len, 2.6); ctx.restore(); }
    for (const R of V.ropes) { const k = R.t / 1.4, ex = R.x + (R.x0 - R.x) * Math.sin(Math.min(1, k * 1.4) * Math.PI / 2), ey = R.y - 30 - k * 60; ctx.strokeStyle = `rgba(170,140,90,${1 - k})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(R.ax, R.ay - 170); ctx.quadraticCurveTo((R.ax + ex) / 2, (R.ay - 170 + ey) / 2 + 20, ex, ey); ctx.stroke(); }
    // the sails, billowing in the wind (they fade when you are under them)
    for (const m of V.masts) {
      if (m.fall) continue; const x = m.x, top = (6 - 3.7) * T, bot = (6 + 3.7) * T, bil = 10 + Math.sin(time * 1.6 + m.ph) * 3 + st * 5, under = Math.abs(d.x - x) < 46 && d.y > top && d.y < bot;
      ctx.save(); ctx.globalAlpha = under ? .32 : .92;
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(x + 10, top + 12); ctx.quadraticCurveTo(x + 10 + bil * 2.4, 6 * T + 12, x + 10, bot + 12); ctx.lineTo(x + 26, bot + 12); ctx.quadraticCurveTo(x + 26 + bil * 2.4, 6 * T + 12, x + 26, top + 12); ctx.fill(); // its shadow
      ctx.fillStyle = '#4a2a12'; ctx.fillRect(x - 3, top - 6, 6, bot - top + 12); // the yard
      if (m.sail > .02) {
        const s = m.sail, g = ctx.createLinearGradient(x - 8, 0, x + 8 + bil * 2, 0); g.addColorStop(0, '#d8ccaa'); g.addColorStop(.5, '#f4ecd4'); g.addColorStop(1, '#c8b890'); ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x - 4, top); const hole = 1 - s;
        for (let k = 0; k <= 12; k++) { const yy = top + (bot - top) * k / 12, b = Math.sin(k / 12 * Math.PI) * bil * 2 * s + 6; ctx.lineTo(x + b + (hole > .2 ? (hash(k, m.cx) - .5) * hole * 14 : 0), yy); }
        ctx.lineTo(x - 4, bot); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(120,100,70,.4)'; ctx.lineWidth = 1; for (let k = 1; k < 6; k++) { const yy = top + (bot - top) * k / 6; ctx.beginPath(); ctx.moveTo(x - 3, yy); ctx.lineTo(x + Math.sin(k / 6 * Math.PI) * bil * 2 * s + 5, yy); ctx.stroke(); }
        if (m.cx === 30 && s > .5) { ctx.fillStyle = 'rgba(30,20,20,.75)'; ctx.font = `bold ${14}px system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('☠', x + bil * 1.2 + 4, 6 * T); }
        if (hole > .25) { ctx.fillStyle = 'rgba(30,16,8,.8)'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x + 4 + hash(k, 3) * bil, top + (bot - top) * hash(k, m.cx + 9), 3 + hole * 8 * hash(k, 5), 0, Math.PI * 2); ctx.fill(); } }
      }
      // the crow's nest on the main mast, with a lookout
      ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.arc(x, 6 * T - 4, m.cx === 30 ? 13 : 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.arc(x, 6 * T - 4, m.cx === 30 ? 9 : 4, 0, Math.PI * 2); ctx.fill();
      if (m.cx === 30) { ctx.fillStyle = '#c0302a'; ctx.beginPath(); ctx.arc(x - 2, 6 * T - 6, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c8962e'; ctx.save(); ctx.translate(x, 6 * T - 6); ctx.rotate(Math.sin(time * .7) * .6); ctx.fillRect(2, -1.2, 9, 2.4); ctx.restore(); }
      // the pennant at the top
      ctx.fillStyle = '#a01e2a'; ctx.beginPath(); ctx.moveTo(x, 6 * T - 6); for (let k = 0; k <= 6; k++) ctx.lineTo(x - k * 5, 6 * T - 6 + Math.sin(time * 8 - k + m.ph) * (1 + k * .5) + k * .3); ctx.lineTo(x, 6 * T - 2); ctx.fill();
      ctx.restore();
    }
    // the black flag at the stern, waving
    { const fx = 2.2 * T, fy = 6 * T - 40; ctx.fillStyle = '#3a2410'; ctx.fillRect(fx - 2, fy, 4, 44); ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.moveTo(fx, fy); for (let k = 0; k <= 8; k++) ctx.lineTo(fx - k * 6, fy + Math.sin(time * 6 - k * .8) * (k * .7)); for (let k = 8; k >= 0; k--) ctx.lineTo(fx - k * 6, fy + 26 + Math.sin(time * 6 - k * .8) * (k * .7)); ctx.fill();
      const wv = Math.sin(time * 6 - 3.2) * 2.2; ctx.fillStyle = '#f2f2f2'; ctx.beginPath(); ctx.arc(fx - 24, fy + 11 + wv, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#141414'; ctx.fillRect(fx - 27, fy + 10 + wv, 2, 2); ctx.fillRect(fx - 23, fy + 10 + wv, 2, 2); ctx.strokeStyle = '#f2f2f2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx - 32, fy + 15 + wv); ctx.lineTo(fx - 16, fy + 22 + wv); ctx.moveTo(fx - 16, fy + 15 + wv); ctx.lineTo(fx - 32, fy + 22 + wv); ctx.stroke(); }
    // clouds' shadows sliding over the ship, gulls, and the wind
    for (let k = 0; k < 3; k++) { const span = v.w + 600, cx = v.x + span - ((time * 38 + k * 520) % span) - 300, cy = v.y + v.h * (.2 + k * .3); const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 170); g.addColorStop(0, `rgba(0,10,30,${.1 + st * .06})`); g.addColorStop(1, 'rgba(0,10,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, 220, 120, 0, 0, Math.PI * 2); ctx.fill(); }
    if (st < .5) for (let k = 0; k < 3; k++) { const span = v.w + 300, gx = v.x + ((time * (50 + k * 12) + k * 300) % span) - 150, gy = v.y + 40 + k * 70 + Math.sin(time + k) * 20, fl = Math.sin(time * 9 + k) * 5;
      ctx.fillStyle = 'rgba(0,10,30,.18)'; ctx.beginPath(); ctx.ellipse(gx + 30, gy + 90, 6, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx - 9, gy - fl); ctx.quadraticCurveTo(gx - 4, gy - 4, gx, gy); ctx.quadraticCurveTo(gx + 4, gy - 4, gx + 9, gy - fl); ctx.stroke(); }
    ctx.strokeStyle = `rgba(255,255,255,${.1 + st * .1})`; ctx.lineWidth = 1; ctx.beginPath(); for (let k = 0; k < 18; k++) { const span = v.w + 200, wx = v.x + span - ((time * (260 + hash(k, 2) * 120) + hash(k, 8) * span) % span) - 100, wy = v.y + hash(k, 4) * v.h, L = 20 + hash(k, 6) * 40; ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + L / 2, wy - 2, wx + L, wy); } ctx.stroke();
  }

  // ---------- the pirates, redrawn ----------
  function vpDrawPirate(h, time) {
    if (h.type === 'brute' && h.state === 'cleaveWind') { const k = Math.min(1, h.st / .65); ctx.fillStyle = `rgba(255,40,40,${.12 + k * .28})`; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.arc(h.x, h.y, 80, h.ca - 1.15, h.ca + 1.15); ctx.closePath(); ctx.fill(); }
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, z = h.vpZ || 0;
    if (h.vpSw) { const S = h.vpSw; ctx.strokeStyle = '#a88a5a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(S.ax, S.ay - 170); ctx.lineTo(h.x + 2, h.y - z - 22); ctx.stroke(); }
    if (h.vpH) { const H = h.vpH, hx = h.x + h.face * 8, hy = h.y - 12; if (H.ph === 'wind') { ctx.strokeStyle = 'rgba(255,60,60,.5)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(H.tx, H.ty); ctx.stroke(); ctx.setLineDash([]); }
      else { ctx.strokeStyle = '#8a8a96'; ctx.lineWidth = 1.6; ctx.setLineDash([3, 2]); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(H.x, H.y); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = '#d0d4dc'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(H.x, H.y, 4.5, -.4, Math.PI + .4, true); ctx.stroke(); } }
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4);
    if (h.type === 'cannon') { vpDrawCannon(h, C); ctx.restore(); if (!dead && !h.icon) { const w = 22, k = Math.max(0, h.hp / h.maxHp); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - 26, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - 25, w * k, 3); } return; }
    const brute = h.type === 'brute', sc = brute ? 1.65 : 1.2;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9 * sc, 6.5 * sc * Math.max(.5, 1 - z / 200), 2.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, -z); ctx.scale(h.face * sc, sc);
    if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -6); }
    const mv = Math.hypot(h.vx, h.vy) > 6 && !z, step = mv ? Math.sin(h.t * 12) * 2 : 0, look = h.look || 0, stripe = ['#c0302a', '#2a5a9a', '#2a2a30'][look], pants = ['#3a3048', '#4a3a28', '#2a3a4a'][look];
    // legs and boots (or a peg leg)
    ctx.fillStyle = C(pants); ctx.fillRect(-3 + step, 2, 2.8, 5); ctx.fillStyle = C('#1a1410'); ctx.fillRect(-3.4 + step, 6, 3.6, 3);
    if (h.vpPeg) { ctx.fillStyle = C('#8a6a40'); ctx.fillRect(1 - step, 2, 1.6, 7); } else { ctx.fillStyle = C(pants); ctx.fillRect(.6 - step, 2, 2.8, 5); ctx.fillStyle = C('#1a1410'); ctx.fillRect(.2 - step, 6, 3.6, 3); }
    if (brute) {
      ctx.fillStyle = C('#d8a880'); ctx.beginPath(); ctx.ellipse(.5, -1, 7.4, 6.8, 0, 0, Math.PI * 2); ctx.fill(); // the belly
      ctx.fillStyle = C('#b88860'); ctx.beginPath(); ctx.ellipse(2.4, 1.4, 4.4, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C('#5a2a1a'); ctx.beginPath(); ctx.moveTo(-7, -6); ctx.lineTo(-2.5, -6); ctx.lineTo(-4, 4); ctx.lineTo(-7.4, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(7.6, -5); ctx.lineTo(4.5, -6); ctx.lineTo(6, 3); ctx.lineTo(8, 2); ctx.fill(); // an open vest
      ctx.fillStyle = C('#a01e2a'); ctx.fillRect(-7, 3, 14.5, 2.4); ctx.fillStyle = C('#d8a83a'); ctx.fillRect(-.5, 2.8, 3, 2.8);
      ctx.fillStyle = C('#3a6a8a'); ctx.beginPath(); ctx.arc(-5.6, -2.5, 1.4, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-6.2, -1.2, 1.2, 2.4); // an anchor tattoo
      ctx.fillStyle = C('#d8a880'); ctx.beginPath(); ctx.arc(.5, -9.4, 4.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = C('#2a1a10'); ctx.beginPath(); ctx.moveTo(-2.6, -8); ctx.quadraticCurveTo(1, 1, 5, -8); ctx.lineTo(5, -6.6); ctx.quadraticCurveTo(1, -2, -2.6, -6.6); ctx.fill(); for (const bx of [-.6, 2.6]) ctx.fillRect(bx, -2.6, 1, 2.4); // a braided beard
      ctx.fillStyle = C(stripe); ctx.beginPath(); ctx.arc(.5, -10.6, 4.7, Math.PI, 0); ctx.fill(); ctx.fillRect(-5.4, -11, 2.4, 3.4);
      ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.2, -10.6, 1.1, 1.3); ctx.fillStyle = C('#ffd34a'); ctx.beginPath(); ctx.arc(-3.6, -8.4, .9, 0, Math.PI * 2); ctx.fill();
      // a parrot on his shoulder
      const pb = Math.sin(time * 5 + h.t) * .8; ctx.save(); ctx.translate(-5.2, -12.6 + pb); ctx.fillStyle = C('#2aa84a'); ctx.beginPath(); ctx.ellipse(0, 0, 2.4, 3.2, -.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#e83a2a'); ctx.beginPath(); ctx.arc(.4, -3, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#f0c020'); ctx.beginPath(); ctx.moveTo(1.8, -3.4); ctx.lineTo(3.4, -2.6); ctx.lineTo(1.8, -2); ctx.fill(); ctx.fillStyle = C('#2a5ac8'); ctx.beginPath(); ctx.moveTo(-1, 2); ctx.lineTo(-2.6, 5.4); ctx.lineTo(.4, 2.6); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillRect(.8, -3.4, .8, .8); ctx.restore();
    } else {
      ctx.fillStyle = C('#f2f2f2'); ctx.beginPath(); ctx.roundRect(-4.6, -5.4, 9.2, 9, 2.5); ctx.fill();
      ctx.fillStyle = C(stripe); for (let y = -4.6; y < 3.4; y += 2.6) ctx.fillRect(-4.6, y, 9.2, 1.2);
      ctx.fillStyle = C(['#5a2a1a', '#2a3a2a', '#4a1a2a'][look]); ctx.beginPath(); ctx.moveTo(-4.8, -5.4); ctx.lineTo(-1.6, -5.4); ctx.lineTo(-2.6, 3.4); ctx.lineTo(-4.8, 3.4); ctx.fill(); ctx.beginPath(); ctx.moveTo(4.8, -5.4); ctx.lineTo(2, -5.4); ctx.lineTo(3, 3.4); ctx.lineTo(4.8, 3.4); ctx.fill(); // vest
      ctx.fillStyle = C('#a01e2a'); ctx.fillRect(-4.8, 1.8, 9.6, 2.2); ctx.beginPath(); ctx.moveTo(-4.4, 2.4); ctx.lineTo(-6.6, 6 + Math.sin(time * 6 + h.t) * .8); ctx.lineTo(-4.6, 5.4); ctx.fill(); // a red sash
      ctx.fillStyle = C('#2a1a10'); ctx.fillRect(-4.8, 3.6, 9.6, 1.2); ctx.fillStyle = C('#d8a83a'); ctx.fillRect(-.8, 3.4, 2.2, 1.6);
      ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(.4, -9.2, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(60,30,10,.45)'; ctx.beginPath(); ctx.arc(.8, -7.6, 3, .1, Math.PI - .4); ctx.fill(); // stubble
      if (h.vpHat) { ctx.fillStyle = C('#1e1a18'); ctx.beginPath(); ctx.moveTo(-6.4, -11.6); ctx.quadraticCurveTo(.4, -18, 7.2, -11.6); ctx.quadraticCurveTo(.4, -14, -6.4, -11.6); ctx.fill(); ctx.fillRect(-3.4, -15.2, 7.6, 4); ctx.fillStyle = C('#d8a83a'); ctx.fillRect(-3.4, -12, 7.6, .8); }
      else { ctx.fillStyle = C(stripe === '#2a2a30' ? '#c0302a' : stripe); ctx.beginPath(); ctx.arc(.4, -10.2, 4.4, Math.PI, 0); ctx.fill(); ctx.fillRect(-5, -10.6, 2.2, 3.6); ctx.fillStyle = C('#f2f2f2'); for (const [dx, dy] of [[-1.6, -12], [1.6, -12.6], [3, -11]]) ctx.fillRect(dx, dy, 1, 1); const tw = Math.sin(time * 8 + h.t * 3); ctx.fillStyle = C(stripe === '#2a2a30' ? '#c0302a' : stripe); ctx.beginPath(); ctx.moveTo(-4.4, -10); ctx.lineTo(-8, -9 + tw); ctx.lineTo(-7.6, -7.6 + tw); ctx.lineTo(-4.4, -8.6); ctx.fill(); }
      ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.2, -9.6, 1, 1.3);
      if (look === 1) { ctx.fillRect(1.4, -10.6, 3, 2.6); ctx.fillRect(-3, -10.8, 5, .6); }
      ctx.fillStyle = C('#5a3a1a'); ctx.fillRect(-.4, -6.6, 3.6, 1.2); ctx.fillStyle = C('#ffd34a'); ctx.beginPath(); ctx.arc(-3.4, -8.2, .9, 0, Math.PI * 2); ctx.fill(); // moustache and a gold earring
      if (look === 2 && !h.vpHat) { ctx.fillStyle = '#ffd34a'; ctx.fillRect(1, -6, 1, 1); } // a gold tooth
    }
    // the back hand: a hook, or a fist
    if (h.vpHk) { ctx.strokeStyle = C('#5a3a1a'); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4.6, -2); ctx.lineTo(-6.4, 1); ctx.stroke(); if (!h.vpH || h.vpH.ph === 'wind') { ctx.strokeStyle = C('#d0d4dc'); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(-6.8, 3.4, 2.2, -1.8, 1.6); ctx.stroke(); } }
    else { ctx.fillStyle = C(brute ? '#d8a880' : '#e8b88a'); ctx.beginPath(); ctx.arc(brute ? -7.4 : -5.2, 1, brute ? 2 : 1.5, 0, Math.PI * 2); ctx.fill(); }
    if (h.vpSw) { ctx.fillStyle = C('#e8b88a'); ctx.fillRect(1, -16, 1.6, 6); } // holding the rope up high
    // the cutlass
    const sw = h.state === 'cleaveWind' ? -2 : h.state === 'cleave' ? 1.3 : h.state === 'windup' ? -1.4 : h.state === 'swing' ? .9 : h.vpSw ? -1.8 : .3;
    ctx.save(); ctx.translate(brute ? 6 : 3.8, -2); ctx.rotate(sw); ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(0, 0, brute ? 2 : 1.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = C('#d8a83a'); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(2, 0, 2.6, -1.4, 1.4); ctx.stroke();
    ctx.fillStyle = C('#e8eef6'); ctx.beginPath(); ctx.moveTo(3, -1.3); ctx.quadraticCurveTo(10, -3.4, brute ? 17 : 13, 0); ctx.lineTo(3, 1.3); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(4, -1, brute ? 9 : 6, .6); ctx.restore();
    ctx.restore();
    if (!dead && !h.icon && !h.vpSw) { const w = brute ? 30 : 22, k = Math.max(0, h.hp / h.maxHp), top = h.y - (brute ? 42 : 32); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, top, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, top + 1, w * k, 3); }
    if (!dead && !h.icon && (h.state === 'windup' || (h.vpH && h.vpH.ph === 'wind'))) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - (brute ? 48 : 38)); }
  }
  function vpDrawCannon(h, C) {
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 15, 4.4, 0, 0, Math.PI * 2); ctx.fill();
    const a = h.aim !== undefined ? h.aim : 0, k = h.kick || 0;
    ctx.fillStyle = C('#6a4220'); ctx.fillRect(-12, -3, 24, 9); ctx.fillStyle = C('#8a5a2a'); ctx.fillRect(-12, -3, 24, 2); ctx.fillStyle = C('#4a4a52'); ctx.fillRect(-12, 1, 24, 1.2);
    for (const wx of [-8, 8]) { ctx.fillStyle = C('#3a2410'); ctx.beginPath(); ctx.arc(wx, 6, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#6a6a74'); ctx.beginPath(); ctx.arc(wx, 6, 1.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.save(); ctx.translate(0, -4); ctx.rotate(a); ctx.translate(-k * 12, 0);
    const g = ctx.createLinearGradient(0, -5, 0, 5); g.addColorStop(0, '#5a5a66'); g.addColorStop(.5, '#26262e'); g.addColorStop(1, '#141418'); ctx.fillStyle = C(g); ctx.beginPath(); ctx.roundRect(-9, -5, 26, 10, 4.5); ctx.fill();
    ctx.fillStyle = C('#b8862a'); for (const rx of [-3, 6]) ctx.fillRect(rx, -5.4, 1.6, 10.8); ctx.fillStyle = C('#3e3e48'); ctx.fillRect(14, -6, 4, 12); ctx.fillStyle = '#060608'; ctx.beginPath(); ctx.arc(18, 0, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    const gx = -Math.cos(a) * 14, gy = -Math.sin(a) * 6 - 2; ctx.translate(gx, gy); ctx.scale(Math.cos(a) >= 0 ? 1.1 : -1.1, 1.1);
    ctx.fillStyle = '#2a2a30'; ctx.fillRect(-3, 2, 2.4, 5); ctx.fillRect(.6, 2, 2.4, 5);
    ctx.fillStyle = C('#e8e8e8'); ctx.fillRect(-4, -6, 8, 9); ctx.fillStyle = C('#2a5a9a'); for (let y = -5; y < 3; y += 3) ctx.fillRect(-4, y, 8, 1.4); ctx.fillStyle = C('#2a1a10'); ctx.fillRect(-4, 1.6, 8, 1.2);
    ctx.fillStyle = C('#e8b88a'); ctx.beginPath(); ctx.arc(0, -9, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C('#c0302a'); ctx.beginPath(); ctx.arc(0, -10, 3.8, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -9.4, 1, 1.2); ctx.fillStyle = C('#5a3a1a'); ctx.fillRect(-.4, -6.8, 3, 1);
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(4, -10, 1.4, 8); if (h.state === 'aim') { ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.arc(4.7, -11, 1.8 + Math.random(), 0, Math.PI * 2); ctx.fill(); }
  }

  // ---------- Barbanegra, more imposing ----------
  function vpCaptainScene(time) {
    const C = city.captain, c = cine, T = TILE;
    if (c && c.kraken && C && c.t > .3 && c.t < 5.4 && C.state !== 'gone' && C.state !== 'grabbed') { const p = .5 + Math.sin(time * 6) * .5; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(C.x, C.y - 16, 4, C.x, C.y - 16, 60 + p * 10); g.addColorStop(0, `rgba(255,50,30,${.38 + p * .15})`); g.addColorStop(1, 'rgba(120,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(C.x, C.y - 16, 70 + p * 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      for (let k = 0; k < 2; k++) { ctx.strokeStyle = `rgba(255,60,40,${(.45 + p * .3) * (1 - k * .4)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(C.x, C.y + 10, 26 + p * 7 + k * 10, 8 + p * 2 + k * 3, 0, 0, Math.PI * 2); ctx.stroke(); }
      if (Math.random() < .6) sparks.push({ x: C.x + (Math.random() - .5) * 36, y: C.y + 6, vx: (Math.random() - .5) * 10, vy: -50 - Math.random() * 30, life: 0, max: .8, col: [255, 90, 50] }); }
    if (C && C.state === 'held' && city.kraken) { const K = city.kraken, a = Math.max(0, 1 - C.t0 / 3); drawTentacle((K.ox || K.x) + 70, (K.oy || K.y) + 14, C.x, C.y + 4, 24, time, 30 * Math.sin(time * 3), a); ctx.globalAlpha = a; }
    if (c && c.kraken && c.grab > 0 && C && C.state !== 'gone') { const tx = C.state === 'grabbed' ? C.x : 67 * T + (C.x - 67 * T) * c.grab, ty = C.state === 'grabbed' ? C.y + 4 : 1 * T + (C.y - 1 * T) * c.grab; drawTentacle(67.5 * T, -.5 * T, tx, ty, 22, time, 30 * Math.sin(time * 3), 1); }
    if (!C || C.state === 'gone' || C.state === 'hidden') { ctx.globalAlpha = 1; return; }
    const z = C.z || 0;
    if (C.state === 'swing') { ctx.strokeStyle = '#a88a5a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(63 * T, -3.5 * T); ctx.lineTo(C.x - 6, C.y - z - 34); ctx.stroke(); }
    if (c && c.zap > 0) { ctx.strokeStyle = `rgba(230,240,255,${c.zap / .4})`; ctx.lineWidth = 3; ctx.beginPath(); let x = C.x - 14, y = (view ? view.y : C.y - 300); ctx.moveTo(x, y); while (y < C.y - 60) { x += (Math.random() - .5) * 26; y += 18 + Math.random() * 14; ctx.lineTo(x, y); } ctx.lineTo(C.x - 14, C.y - 58); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(C.x, C.y + 13, 11 * Math.max(.4, 1 - z / 250), 3.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(C.x, C.y - z); ctx.scale(C.face * 1.65, 1.65);
    if (C.state === 'grabbed' || C.state === 'held') ctx.rotate(Math.sin(time * 14) * .3);
    const step = C.state === 'walk' ? Math.sin(C.t * 6) : 0, fl = Math.sin(time * 7) * 1.4;
    // the coattails flapping behind him
    ctx.fillStyle = '#5a0c14'; ctx.beginPath(); ctx.moveTo(-5, -4); ctx.quadraticCurveTo(-11 - fl, 2, -12 - fl * 1.5, 9); ctx.lineTo(-4, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1e1410'; ctx.fillRect(-3 + step * 1.5, 3, 2.8, 5); ctx.fillStyle = '#0e0a08'; ctx.fillRect(-3.6 + step * 1.5, 7, 4, 2.4); ctx.fillStyle = '#8a6a40'; ctx.fillRect(1 - step * 1.5, 3, 1.6, 6.4); ctx.fillStyle = '#5a4a30'; ctx.fillRect(.8 - step * 1.5, 8.8, 2, 1); // a boot and a peg leg
    ctx.fillStyle = '#8a1420'; ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(6, -7); ctx.lineTo(7, 5); ctx.lineTo(-7, 5); ctx.closePath(); ctx.fill(); // the long red coat
    ctx.fillStyle = '#b02030'; ctx.fillRect(-6, -7, 12, 2);
    ctx.fillStyle = '#d8a83a'; ctx.fillRect(-6.6, 4, 13.6, 1.4); ctx.fillRect(-1, -7, 1, 12); for (const y of [-4.6, -2, .6]) { ctx.beginPath(); ctx.arc(2, y, .9, 0, Math.PI * 2); ctx.arc(-3.4, y, .9, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#f2ecdc'; ctx.beginPath(); ctx.moveTo(-1.6, -7); ctx.lineTo(1.2, -7); ctx.lineTo(.2, -3); ctx.closePath(); ctx.fill(); // the ruffled shirt
    ctx.fillStyle = '#1a1210'; ctx.fillRect(-6.8, .8, 13.8, 2); ctx.fillStyle = '#ffd34a'; ctx.fillRect(-1.4, .4, 3, 2.8); ctx.fillStyle = '#1a1210'; ctx.fillRect(-.6, 1.2, 1.4, 1.2); // belt with a big buckle
    ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-5.4, -6.6); ctx.lineTo(5, 3); ctx.stroke(); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(3.4, 1.4, 3, 1.6); ctx.fillRect(-6, 2.4, 2.6, 1.4); // a baldric and two pistol grips
    ctx.fillStyle = '#d8a83a'; for (const sx of [-6.8, 5]) { ctx.beginPath(); ctx.ellipse(sx + .9, -6.8, 2.4, 1.1, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(sx, -6.4, .6, 2); ctx.fillRect(sx + 1.2, -6.4, .6, 2); } // gold epaulettes
    ctx.fillStyle = '#e0aa82'; ctx.beginPath(); ctx.arc(.5, -11, 4.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#121010'; ctx.beginPath(); ctx.moveTo(-3.6, -10); ctx.quadraticCurveTo(.5, 2, 5, -10); ctx.lineTo(4.2, -8.4); ctx.quadraticCurveTo(.5, -4, -2.8, -8.4); ctx.closePath(); ctx.fill(); // the great black beard, braided, with smoking fuses
    for (const [bx, by] of [[-1.6, -3], [1, -2], [3.4, -3.4]]) { ctx.fillRect(bx, by, 1.1, 2.6); ctx.fillStyle = '#c0302a'; ctx.fillRect(bx, by + 1.6, 1.1, .6); ctx.fillStyle = '#121010'; }
    for (const [fx, fy] of [[-3, -6], [4.6, -6.4]]) { ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + (fx < 0 ? -1.4 : 1.4), fy - 2.4); ctx.stroke(); ctx.fillStyle = Math.sin(time * 20 + fx) > 0 ? '#ffd040' : '#ff7a20'; ctx.beginPath(); ctx.arc(fx + (fx < 0 ? -1.4 : 1.4), fy - 2.6, .8, 0, Math.PI * 2); ctx.fill(); }
    if (Math.random() < .25) smoke.push({ x: C.x + (Math.random() - .5) * 14, y: C.y - z - 22, vx: (Math.random() - .5) * 8, vy: -16, life: 0, max: .8, size: 2.5 });
    ctx.fillStyle = '#121010'; ctx.fillRect(-1, -9.6, 4, .8); // moustache
    const glow = c && (c.vpCap || (c.kraken && c.t < 5)); ctx.fillStyle = glow ? '#ff3a2a' : '#1b1b1b'; ctx.fillRect(1.6, -12.4, 1.4, 1.4); if (glow) { ctx.fillStyle = 'rgba(255,60,40,.35)'; ctx.beginPath(); ctx.arc(2.3, -11.7, 2.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#8a4a3a'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-1.6, -14); ctx.lineTo(-.4, -10.4); ctx.stroke(); // a scar
    // the great tricorn with a skull and a plume
    ctx.fillStyle = '#121010'; ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(.5, -24, 11, -14); ctx.quadraticCurveTo(.5, -17.4, -10, -14); ctx.fill(); ctx.fillRect(-5, -19.6, 11, 6);
    ctx.strokeStyle = '#d8a83a'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(.5, -17.4, 11, -14); ctx.stroke();
    ctx.fillStyle = '#f2f2f2'; ctx.beginPath(); ctx.arc(.5, -17, 1.8, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-1.4, -15.4, 3.8, .7); ctx.fillStyle = '#121010'; ctx.fillRect(-.3, -17.4, .7, .7); ctx.fillRect(1, -17.4, .7, .7);
    ctx.fillStyle = '#e83a3a'; ctx.beginPath(); ctx.moveTo(-4, -19); ctx.quadraticCurveTo(-12 - fl, -26, -16 - fl * 1.4, -18); ctx.quadraticCurveTo(-10, -21, -4, -17.6); ctx.fill(); ctx.fillStyle = '#f8f0e0'; ctx.beginPath(); ctx.moveTo(-4, -18.6); ctx.quadraticCurveTo(-10 - fl, -23, -13 - fl, -18.6); ctx.quadraticCurveTo(-9, -20, -4, -18); ctx.fill();
    ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(8, -1, 2.2, -1, 2.4); ctx.stroke(); ctx.fillStyle = '#8a1420'; ctx.fillRect(5.4, -4, 2.6, 2.6); // the hook
    if (C.sword && C.state !== 'grabbed') { ctx.save(); ctx.translate(-5.6, -3); ctx.rotate(C.pose === 'raise' ? -2.2 : -.9 + Math.sin(C.t * 4) * .15); ctx.fillStyle = '#d8a83a'; ctx.fillRect(-1.6, -1.6, 3.2, 3.2); ctx.strokeStyle = '#d8a83a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-2, 0, 3, 1.8, 4.6); ctx.stroke(); ctx.fillStyle = '#eef2f8'; ctx.beginPath(); ctx.moveTo(-1, -1.4); ctx.quadraticCurveTo(-10, -4.6, -18, 0); ctx.lineTo(-1, 1.4); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(-14, -1.2, 10, .6); ctx.restore(); }
    else if (C.pose === 'raise') { ctx.fillStyle = '#e0aa82'; ctx.fillRect(-7, -14, 2, 6); }
    ctx.restore();
    ctx.globalAlpha = 1;
    if (C.say > 0) sayBubble(C.x, C.y - z - 50, C.line, '#8a1a24');
  }

  registerMap({ id: 'v2pirata', challenge: true, hidden: true, name: 'Barco pirata', label: '🏴‍☠️ Barco pirata', ico: '🏴‍☠️', boss: 'El Kraken', region: 'Viajes 2.0', level: 18, xp: 560, wave: 10,
    grid: () => VP_GRID, paint: m => vpPaint(m), fights: PIRATE_FIGHTS, greeting: '🏴‍☠️ El barco pirata: ¡al abordaje!', testStart: { x: 48, y: 5.5 }, bg: '#0d3f68', minCamY: -4,
    light: () => `rgba(8,12,24,${Math.max(.05, .14 + (city ? (city.storm || 0) * .5 - (city.flash || 0) * .45 : 0))})`,
    torches: () => [10, 18, 26, 34, 42, 50, 58].map((c, i) => ({ x: c * TILE, y: (i % 2 ? 9.2 : 2.6) * TILE, lit: true, t: i, lantern: true })),
    camera: camY => camY + Math.sin(performance.now() / 1000 * 1.1) * 3, // the ship rides the swell
    onEnter: () => vpOnEnter(), update: dt => vpUpdate(dt), drawGround: t => vpGround(t), drawWorld: t => vpWorld(t) });
