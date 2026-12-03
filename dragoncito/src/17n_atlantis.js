  // ===== Atlantis: Plato's island of concentric rings of land and sea, with the Great Crystal of the modern legend at its heart. Poseidon defends it =====
  // The road: the dock (south) -> outer ring -> east bridge -> middle ring -> west bridge -> the central island with the temple and the Crystal.
  const ATL_N = 59, ATL_C = 29.5 * 32, ATL_CRX = 29.5 * 32, ATL_CRY = 25.5 * 32;
  const atlRingLand = d => d < 9 || (d >= 12 && d < 17) || (d >= 20 && d < 25);
  const ATL_BLD = [];
  function buildAtlantis() {
    const N = ATL_N, g = [];
    for (let y = 0; y < N; y++) { const row = []; for (let x = 0; x < N; x++) { let land = atlRingLand(Math.hypot(x - 29, y - 29)); if (y >= 28 && y <= 30 && ((x >= 45 && x <= 50) || (x >= 16 && x <= 21))) land = true; if (x >= 28 && x <= 30 && y >= 53) land = true; row.push(land ? '.' : '#'); } g.push(row); }
    const put = (cx, cy, kind, k) => { const tx = Math.round(cx - 1), ty = Math.round(cy - 1); for (let yy = ty; yy < ty + 2; yy++) for (let xx = tx; xx < tx + 2; xx++) if (!g[yy] || g[yy][xx] !== '.') return; for (let yy = ty; yy < ty + 2; yy++) for (let xx = tx; xx < tx + 2; xx++) g[yy][xx] = 'O'; ATL_BLD.push({ x: tx, y: ty, kind, stone: k % 3 }); };
    for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12 + .13, da = Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))); if (da < .34) continue; put(29.5 + Math.cos(a) * 23.6, 29.5 + Math.sin(a) * 23.6, k % 5 === 2 ? 'shrine' : 'house', k); }
    for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7 + .22, da = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); if (da < .42) continue; put(29.5 + Math.cos(a) * 15.6, 29.5 + Math.sin(a) * 15.6, k % 3 === 0 ? 'shrine' : 'house', k + 1); }
    for (let y = 21; y <= 23; y++) for (let x = 25; x <= 33; x++) g[y][x] = 'O';
    g[25][29] = 'O';
    return g.map(r => r.join(''));
  }
  const ATLANTIS = buildAtlantis();
  const atlLand = (tx, ty) => !!ATLANTIS[ty] && ATLANTIS[ty][tx] !== '#' && ATLANTIS[ty][tx] !== undefined;
  function atlShip(m, x, y, rot) {
    m.save(); m.translate(x, y); m.rotate(rot); m.fillStyle = 'rgba(0,20,40,.3)'; m.beginPath(); m.ellipse(3, 5, 34, 10, 0, 0, 6.3); m.fill();
    m.strokeStyle = '#3a2412'; m.lineWidth = 1.4; for (let k = -3; k <= 3; k++) { m.beginPath(); m.moveTo(k * 7, -8); m.lineTo(k * 7 - 3, -17); m.moveTo(k * 7, 8); m.lineTo(k * 7 - 3, 17); m.stroke(); }
    m.fillStyle = '#8a5a2e'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.8; m.beginPath(); m.moveTo(-30, 0); m.quadraticCurveTo(-24, -10, 10, -9); m.quadraticCurveTo(30, -6, 40, 0); m.quadraticCurveTo(30, 6, 10, 9); m.quadraticCurveTo(-24, 10, -30, 0); m.closePath(); m.fill(); m.stroke();
    m.fillStyle = '#6a4220'; m.fillRect(-20, -3, 44, 6); m.fillStyle = '#f4efe0'; m.strokeStyle = '#2a1608'; m.beginPath(); m.roundRect(-6, -13, 9, 26, 3); m.fill(); m.stroke(); m.fillStyle = '#2f7ab8'; m.fillRect(-3.4, -12, 3.4, 24);
    m.fillStyle = '#fff'; m.beginPath(); m.arc(31, -2.4, 2, 0, 6.3); m.fill(); m.fillStyle = '#1a1a1a'; m.beginPath(); m.arc(31.4, -2.4, .9, 0, 6.3); m.fill(); m.restore();
  }
  function atlHouse(m, b) {
    const T = TILE, px = b.x * T, py = b.y * T, w = 2 * T, h = 2 * T, stone = ['#f2eee2', '#4a4a56', '#b8503a'][b.stone], shrine = b.kind === 'shrine';
    m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(px + 5, py + 7, w, h); m.lineJoin = 'round'; m.strokeStyle = '#2a2018'; m.lineWidth = 2;
    m.fillStyle = shrine ? '#3f7fae' : '#c8683a'; m.fillRect(px, py, w, h * .58); m.strokeRect(px, py, w, h * .58);
    m.strokeStyle = 'rgba(0,0,0,.22)'; m.lineWidth = 1; for (let k = 1; k < 6; k++) { m.beginPath(); m.moveTo(px + k * w / 6, py + 2); m.lineTo(px + k * w / 6, py + h * .58 - 2); m.stroke(); } m.fillStyle = 'rgba(255,255,255,.16)'; m.fillRect(px + 2, py + 2, w - 4, 3);
    m.strokeStyle = '#2a2018'; m.lineWidth = 2; m.fillStyle = stone; m.fillRect(px, py + h * .58, w, h * .42); m.strokeRect(px, py + h * .58, w, h * .42);
    m.fillStyle = '#1e1a1a'; m.fillRect(px + w / 2 - 6, py + h * .58 + 9, 12, h * .42 - 9);
    m.fillStyle = '#fbf8ee'; m.lineWidth = 1.2; for (const cx of [8, 22, w - 26, w - 12]) { m.fillRect(px + cx, py + h * .58 + 4, 5, h * .42 - 4); m.strokeRect(px + cx, py + h * .58 + 4, 5, h * .42 - 4); }
    if (shrine) { m.fillStyle = '#f6f0dc'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(px + 6, py + h * .58); m.lineTo(px + w / 2, py + h * .58 - 20); m.lineTo(px + w - 6, py + h * .58); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#e8b84a'; m.beginPath(); m.arc(px + w / 2, py + h * .58 - 8, 3.4, 0, 6.3); m.fill(); }
  }
  function atlTridentPath(c, sc) { // a trident pointing to +x, the grip at (0, 0)
    c.lineCap = 'round'; c.lineJoin = 'round'; const p = () => { c.beginPath(); c.moveTo(-22 * sc, 0); c.lineTo(42 * sc, 0); c.moveTo(28 * sc, -8 * sc); c.lineTo(28 * sc, 8 * sc); c.moveTo(28 * sc, -8 * sc); c.quadraticCurveTo(30 * sc, -9 * sc, 40 * sc, -8 * sc); c.moveTo(28 * sc, 8 * sc); c.quadraticCurveTo(30 * sc, 9 * sc, 40 * sc, 8 * sc); c.stroke(); };
    c.strokeStyle = '#4a2c0a'; c.lineWidth = 4.2 * sc; p(); c.strokeStyle = '#e8b84a'; c.lineWidth = 2.4 * sc; p(); c.strokeStyle = '#fff3c0'; c.lineWidth = .8 * sc; c.beginPath(); c.moveTo(-18 * sc, -.6 * sc); c.lineTo(38 * sc, -.6 * sc); c.stroke();
  }
  function drawAtlantisTiles(m) {
    const T = TILE, N = ATL_N, W0 = N * T, C = ATL_C;
    const sea = m.createRadialGradient(C, C, 200, C, C, W0 * .72); sea.addColorStop(0, '#2a8fb8'); sea.addColorStop(.6, '#17608e'); sea.addColorStop(1, '#0b3358'); m.fillStyle = sea; m.fillRect(0, 0, W0, W0);
    for (let k = 0; k < 700; k++) { const a = hash(k, 401) * 6.283, r = (9 + hash(k, 402) * 22) * T; if (atlRingLand(r / T)) continue; m.strokeStyle = `rgba(255,255,255,${.04 + hash(k, 403) * .07})`; m.lineWidth = 2; m.beginPath(); m.arc(C, C, r, a, a + .05 + hash(k, 404) * .12); m.stroke(); }
    const ring = (r0, r1, col) => { m.fillStyle = col; m.beginPath(); m.arc(C, C, r1 * T, 0, Math.PI * 2); if (r0 > 0) { m.moveTo(C + r0 * T, C); m.arc(C, C, r0 * T, 0, Math.PI * 2); } m.fill('evenodd'); };
    for (const [r0, r1] of [[20, 25], [12, 17], [0, 9]]) { ring(Math.max(0, r0 - .28), r1 + .28, '#7a7262'); }
    ring(20, 25, '#cdbb92'); ring(12, 17, '#e0d8c2'); ring(0, 9, '#ece6d6');
    // the canals between the rings: deeper water with quays of cut stone, so it reads as water you cannot cross
    for (const [r0, r1] of [[9, 12], [17, 20]]) { const g = m.createRadialGradient(C, C, r0 * T, C, C, r1 * T); g.addColorStop(0, '#0f4a78'); g.addColorStop(.5, '#0a3a64'); g.addColorStop(1, '#0f4a78'); m.fillStyle = g; m.beginPath(); m.arc(C, C, (r1 - .1) * T, 0, 6.283); m.moveTo(C + (r0 + .1) * T, C); m.arc(C, C, (r0 + .1) * T, 0, Math.PI * 2); m.fill('evenodd'); }
    for (const [r, out] of [[9, 1], [12, -1], [17, 1], [20, -1], [25, 1]]) { const rr = r * T - out * 3; m.strokeStyle = '#4a4232'; m.lineWidth = 12; m.beginPath(); m.arc(C, C, rr, 0, 6.283); m.stroke(); m.strokeStyle = '#a89d84'; m.lineWidth = 8; m.stroke(); m.strokeStyle = '#e6dcc2'; m.lineWidth = 2; m.beginPath(); m.arc(C, C, rr - out * 2, 0, 6.283); m.stroke(); m.strokeStyle = 'rgba(40,30,16,.5)'; m.lineWidth = 1.2; m.setLineDash([14, 14]); m.beginPath(); m.arc(C, C, rr, 0, 6.283); m.stroke(); m.setLineDash([]); }
    // the two bridges and the dock
    const slab = (x, y, w, h, wood) => { m.fillStyle = 'rgba(0,20,40,.35)'; m.fillRect(x + 4, y + 6, w, h); m.fillStyle = wood ? '#8a6238' : '#d9d0b8'; m.fillRect(x, y, w, h); m.strokeStyle = wood ? 'rgba(40,22,8,.5)' : 'rgba(80,70,50,.35)'; m.lineWidth = 1; if (w > h) for (let k = x + 16; k < x + w; k += 16) { m.beginPath(); m.moveTo(k, y); m.lineTo(k, y + h); m.stroke(); } else for (let k = y + 14; k < y + h; k += 14) { m.beginPath(); m.moveTo(x, k); m.lineTo(x + w, k); m.stroke(); } m.fillStyle = wood ? '#5a3a1c' : '#9a917a'; if (w > h) { m.fillRect(x, y, w, 6); m.fillRect(x, y + h - 6, w, 6); } else { m.fillRect(x, y, 6, h); m.fillRect(x + w - 6, y, 6, h); } };
    slab(45 * T - 6, 28 * T, 6 * T + 12, 3 * T, false); slab(16 * T - 6, 28 * T, 6 * T + 12, 3 * T, false); slab(28 * T, 53 * T - 10, 3 * T, 6 * T + 10, true);
    // stone and marble: soft blotches, paving joints
    for (let k = 0; k < 3400; k++) { const x = hash(k, 411) * W0, y = hash(k, 412) * W0, tx = Math.floor(x / T), ty = Math.floor(y / T); if (!atlLand(tx, ty)) continue; const d = Math.hypot(x - C, y - C) / T, q = hash(k, 413); if (Math.abs(d - 9) < .5 || Math.abs(d - 12) < .5 || Math.abs(d - 17) < .5 || Math.abs(d - 20) < .5 || d > 24.5) continue; m.fillStyle = q < .5 ? `rgba(90,70,40,${.05 + q * .12})` : `rgba(255,255,255,${.06 + q * .1})`; m.beginPath(); m.ellipse(x, y, 10 + q * 26, 5 + q * 10, hash(k, 414) * 3, 0, 6.3); m.fill(); }
    m.setLineDash([16, 10]); m.lineWidth = 1.5; for (const [r, c] of [[21, 'rgba(90,70,40,.3)'], [22, 'rgba(90,70,40,.25)'], [23, 'rgba(90,70,40,.3)'], [13, 'rgba(110,100,80,.28)'], [14, 'rgba(110,100,80,.22)'], [15, 'rgba(110,100,80,.28)']]) { m.strokeStyle = c; m.beginPath(); m.arc(C, C, r * T, 0, 6.283); m.stroke(); } m.setLineDash([]);
    // Plato's walls: bronze around the outer ring, tin around the middle one, orichalcum ("which flashed like fire") around the acropolis
    const wall = (r, c1, c2) => { for (const [w, c, o] of [[12, '#22160c', 0], [8.5, c1, 0], [2.4, c2, -2]]) { m.strokeStyle = c; m.lineWidth = w; m.beginPath(); m.arc(C, C, r * T - 5 + o, 0, 6.283); m.stroke(); } };
    wall(25, '#b87333', '#f0b070'); wall(17, '#b4bec8', '#f4f8fc'); wall(9, '#f07a2a', '#ffd070');
    slab(45 * T - 6, 28 * T, 6 * T + 12, 3 * T, false); slab(16 * T - 6, 28 * T, 6 * T + 12, 3 * T, false); m.fillStyle = '#8a6238'; m.fillRect(28 * T + 6, 53 * T - 12, 3 * T - 12, 30);
    // the conduits of the Crystal: a line of light that runs the rings and the bridges
    m.strokeStyle = 'rgba(90,220,255,.4)'; m.lineWidth = 2.5; for (const r of [14.5, 22.5]) { m.beginPath(); m.arc(C, C, r * T, 0, 6.283); m.stroke(); } m.beginPath(); m.moveTo(C + 14.5 * T, C); m.lineTo(C + 22.5 * T, C); m.moveTo(C - 14.5 * T, C); m.lineTo(C - 4 * T, C); m.lineTo(C, ATL_CRY + 20); m.moveTo(C, C + 22.5 * T); m.lineTo(C, C + 27 * T); m.stroke();
    // the acropolis: gold inlays and a trident of mosaic
    m.strokeStyle = 'rgba(217,168,42,.5)'; m.lineWidth = 3; for (const r of [3.4, 6.2]) { m.beginPath(); m.arc(C, C + T, r * T, 0, 6.283); m.stroke(); } m.setLineDash([10, 7]); m.lineWidth = 5; m.strokeStyle = 'rgba(217,168,42,.55)'; m.beginPath(); m.arc(C, C, 8.2 * T, 0, 6.283); m.stroke(); m.setLineDash([]);
    m.save(); m.translate(C, C + 2.6 * T); m.rotate(-Math.PI / 2); m.globalAlpha = .5; atlTridentPath(m, 2.6); m.restore();
    // trees between the houses
    const tree = (x, y, cyp) => { m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 3, y + 8, 9, 4, 0, 0, 6.3); m.fill(); if (cyp) { m.fillStyle = '#12301c'; m.beginPath(); m.ellipse(x, y - 8, 7.5, 17, 0, 0, 6.3); m.fill(); m.fillStyle = '#2a6a3a'; m.beginPath(); m.ellipse(x, y - 8, 6, 15.5, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(200,255,170,.14)'; m.beginPath(); m.ellipse(x - 2, y - 13, 2.4, 8, 0, 0, 6.3); m.fill(); } else { m.fillStyle = '#4a3220'; m.fillRect(x - 2, y - 2, 4, 9); m.fillStyle = '#2a4a2a'; m.beginPath(); m.arc(x, y - 8, 11.5, 0, 6.3); m.fill(); m.fillStyle = '#7a9a6a'; m.beginPath(); m.arc(x, y - 8, 10, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.16)'; m.beginPath(); m.arc(x - 3, y - 11, 4.4, 0, 6.3); m.fill(); } };
    for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12 + .13 + Math.PI / 24, x = C + Math.cos(a) * 24 * T, y = C + Math.sin(a) * 24 * T; if (Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) > .3) tree(x, y, k % 2 === 0); }
    for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7 + .22 + Math.PI / 14, x = C + Math.cos(a) * 16 * T, y = C + Math.sin(a) * 16 * T; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > .4) tree(x, y, k % 2 === 1); }
    // the springs of Poseidon (one cold, one hot) and the bulls of the sacrifice
    for (const [a, hot] of [[1.25, false], [-1.25, true]]) { const x = C + Math.cos(a) * 13.3 * T, y = C + Math.sin(a) * 13.3 * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 3, y + 5, 19, 12, 0, 0, 6.3); m.fill(); m.fillStyle = '#b8b0a0'; m.strokeStyle = '#3a3428'; m.lineWidth = 2; m.beginPath(); m.ellipse(x, y, 18, 12, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = hot ? '#9adce0' : '#3a9ad8'; m.beginPath(); m.ellipse(x, y, 13.5, 8.4, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.4)'; m.beginPath(); m.ellipse(x - 4, y - 2, 5, 2, 0, 0, 6.3); m.fill(); }
    for (const sd of [-1, 1]) { const x = C + sd * 5.6 * T, y = 24.9 * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 2, y + 9, 15, 5, 0, 0, 6.3); m.fill(); m.fillStyle = '#8a7f6a'; m.fillRect(x - 13, y + 2, 26, 7); m.fillStyle = '#d9a82a'; m.strokeStyle = '#4a3208'; m.lineWidth = 1.4; m.beginPath(); m.ellipse(x, y - 4, 11, 6.4, 0, 0, 6.3); m.fill(); m.stroke(); m.beginPath(); m.arc(x - sd * 11, y - 7, 4.6, 0, 6.3); m.fill(); m.stroke(); m.beginPath(); m.moveTo(x - sd * 13, y - 11); m.quadraticCurveTo(x - sd * 18, y - 16, x - sd * 12, y - 17); m.stroke(); m.fillRect(x - 7, y + 1, 3, 4); m.fillRect(x + 4, y + 1, 3, 4); }
    // houses of white, black and red stone; the temple of Poseidon: silver on the walls, gold on the pinnacles
    for (const b of ATL_BLD) atlHouse(m, b);
    { const x = 25 * T, y = 21 * T, w = 9 * T, h = 3 * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x + 6, y + 8, w, h + 8); m.strokeStyle = '#2a2018'; m.lineWidth = 2; m.fillStyle = '#9aa4b0'; for (let k = 0; k < 3; k++) { m.fillRect(x - 8 + k * 3, y + h - 2 + k * 4, w + 16 - k * 6, 5); }
      m.fillStyle = '#7f95ad'; m.fillRect(x, y, w, h * .5); m.strokeRect(x, y, w, h * .5); m.strokeStyle = 'rgba(255,255,255,.3)'; m.lineWidth = 1; for (let k = 1; k < 18; k++) { m.beginPath(); m.moveTo(x + k * w / 18, y + 2); m.lineTo(x + k * w / 18, y + h * .5 - 2); m.stroke(); } m.fillStyle = '#e8b84a'; m.fillRect(x, y + h * .5 - 4, w, 4);
      m.strokeStyle = '#2a2018'; m.lineWidth = 2; m.fillStyle = '#dfe6ee'; m.fillRect(x, y + h * .5, w, h * .5); m.strokeRect(x, y + h * .5, w, h * .5); m.fillStyle = '#16202c'; m.fillRect(x + w / 2 - 15, y + h * .5 + 8, 30, h * .5 - 8);
      m.fillStyle = '#fbfbf6'; m.lineWidth = 1.3; for (let k = 0; k < 8; k++) { const cx = x + 10 + k * (w - 28) / 7; if (Math.abs(cx + 4 - (x + w / 2)) < 16) continue; m.fillRect(cx, y + h * .5 + 3, 8, h * .5 - 3); m.strokeRect(cx, y + h * .5 + 3, 8, h * .5 - 3); m.fillStyle = '#e8b84a'; m.fillRect(cx - 1, y + h * .5 + 2, 10, 3); m.fillStyle = '#fbfbf6'; }
      m.fillStyle = '#eef2f6'; m.lineWidth = 2; m.beginPath(); m.moveTo(x + 30, y + h * .5); m.lineTo(x + w / 2, y + h * .5 - 44); m.lineTo(x + w - 30, y + h * .5); m.closePath(); m.fill(); m.stroke(); m.save(); m.translate(x + w / 2, y + h * .5 - 6); m.rotate(-Math.PI / 2); atlTridentPath(m, .62); m.restore();
      m.fillStyle = '#ffd34a'; m.strokeStyle = '#4a3208'; m.lineWidth = 1.2; for (const [gx, gy] of [[x + 4, y - 2], [x + w - 4, y - 2], [x + w / 2, y + h * .5 - 46], [x + 30, y + h * .5 - 2], [x + w - 30, y + h * .5 - 2]]) { m.beginPath(); m.moveTo(gx, gy - 9); m.lineTo(gx + 5, gy); m.lineTo(gx, gy + 4); m.lineTo(gx - 5, gy); m.closePath(); m.fill(); m.stroke(); } }
    // the pedestal of the Crystal, the pylons that carry its light, ships in the canals
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(ATL_CRX + 3, ATL_CRY + 12, 24, 9, 0, 0, 6.3); m.fill(); m.fillStyle = '#c9c2b0'; m.strokeStyle = '#2a2018'; m.lineWidth = 2; m.beginPath(); m.ellipse(ATL_CRX, ATL_CRY + 8, 21, 9, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#e8b84a'; m.beginPath(); m.ellipse(ATL_CRX, ATL_CRY + 6, 14, 5.4, 0, 0, 6.3); m.fill(); m.stroke();
    for (const [r, n, o] of [[22.5, 8, .39], [14.5, 6, .52]]) for (let k = 0; k < n; k++) { const a = k * 6.283 / n + o, x = C + Math.cos(a) * r * T, y = C + Math.sin(a) * r * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 2, y + 5, 7, 3, 0, 0, 6.3); m.fill(); m.fillStyle = '#b8b0a0'; m.strokeStyle = '#2a2018'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(x - 5, y + 4); m.lineTo(x - 3, y - 14); m.lineTo(x + 3, y - 14); m.lineTo(x + 5, y + 4); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#5ad0f0'; m.beginPath(); m.moveTo(x, y - 24); m.lineTo(x + 4, y - 17); m.lineTo(x, y - 12); m.lineTo(x - 4, y - 17); m.closePath(); m.fill(); m.stroke(); }
    for (const [r, a] of [[18.5, .7], [18.5, 2.6], [18.5, 4.3], [18.5, 5.6], [10.5, 1.7], [10.5, 5.1], [27, .9], [27.4, 3.4]]) atlShip(m, C + Math.cos(a) * r * T, C + Math.sin(a) * r * T, a + Math.PI / 2);
    atlShip(m, 26.3 * T, 55.6 * T, -Math.PI / 2); atlShip(m, 32.8 * T, 56.4 * T, -Math.PI / 2);
  }
  // ---------- sounds ----------
  function atlSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.linearRampToValueAtTime(vol, t + (dl || 0) + Math.min(.08, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); o.connect(g); g.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, f0, f1, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      if (kind === 'warn') tone('sine', 300, 520, .4, .07);
      else if (kind === 'thrust') { noise(.25, .3, 2400, 500); tone('sine', 220, 90, .2, .2); }
      else if (kind === 'bolt') { tone('triangle', 1400, 500, .25, .12); noise(.12, .1, 4000, 1500); }
      else if (kind === 'wave') { noise(2.2, .5, 300, 900, 'lowpass'); tone('sine', 70, 40, 1.8, .4); }
      else if (kind === 'geyser') { noise(.7, .4, 500, 2400); tone('sine', 90, 50, .5, .4); }
      else if (kind === 'crystal') { for (const [f, d] of [[880, 0], [1320, .12], [1760, .24], [2640, .36]]) tone('sine', f, f * 1.01, 1.4, .09, d); }
      else if (kind === 'crack') { noise(.5, .5, 5000, 900); tone('triangle', 1800, 300, .5, .2); tone('sine', 110, 40, .6, .5); }
      else if (kind === 'shatter') { noise(1.6, .7, 6000, 400); tone('sine', 80, 24, 1.6, .9); for (const f of [2100, 1500, 990]) tone('triangle', f, f * .4, 1.2, .12, Math.random() * .3); }
      else if (kind === 'rumble') { noise(2.4, .4, 220, 70, 'lowpass'); tone('sine', 50, 30, 2.2, .4); }
      else if (kind === 'horn') { tone('sawtooth', 110, 112, 1.6, .12); tone('sawtooth', 165, 167, 1.6, .08); }
    } catch (e) {}
  }
  // ---------- hoplites of orichalcum and sentinels moved by the Crystal ----------
  const atlDmg = k => Math.max(1, bossDmgAt(BOSS_LV.atlantis || 95) * k * foeDmgK());
  function atlSpawn(kind, x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(30, Math.round(bossPool(BOSS_LV.atlantis || 95, kind === 'hop' ? 1.7 : 1.2)));
    Object.assign(h, { atl: kind, mini: true, title: ' ', r: kind === 'hop' ? 9 : 10, speed: 0, dmg: 0, maxHp: HP, hp: HP, ws: 'walk', wt: 0, cdA: .8 + Math.random() * 1.4, face: -1, side: Math.random() < .5 ? 1 : -1, ai: atlMinionAI, drawFn: atlMinionDraw });
    burst(x, y, 8, [120, 220, 255]); return h;
  }
  function atlMinionAI(h, dt) {
    const R = city.atl, d = dragon; h.t += dt; h.wt += dt; h.cdA -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, safe = d.dead || d.fly || d.inv > 0; h.vx = h.vy = 0; if (h.ws !== 'lunge') h.face = dx < 0 ? -1 : 1;
    if (h.atl === 'hop') {
      if (h.ws === 'walk') { if (dist > 46) { h.vx = ux * 64; h.vy = uy * 64; } if (dist < 72 && h.cdA <= 0) { h.ws = 'wind'; h.wt = 0; } }
      else if (h.ws === 'wind') { h.lx = ux; h.ly = uy; if (h.wt > .42) { h.ws = 'lunge'; h.wt = 0; h.hitD = false; atlSnd('thrust'); } }
      else if (h.ws === 'lunge') { h.vx = h.lx * 250; h.vy = h.ly * 250; if (!h.hitD && !safe && dist < 24) { h.hitD = true; hurtDragon({ x: h.x, y: h.y, dmg: atlDmg(.3) }); nudge(d, h.lx, h.ly, 200, .12); } if (h.wt > .24) { h.ws = 'walk'; h.cdA = 1.3 + Math.random() * .8; } }
    } else {
      if (h.ws === 'walk') { const sp = 54; if (dist > 240) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 150) { h.vx = -ux * sp; h.vy = -uy * sp; } else { h.vx = -uy * sp * .6 * h.side; h.vy = ux * sp * .6 * h.side; } if (h.cdA <= 0 && dist < 380 && !d.dead) { h.ws = 'aim'; h.wt = 0; } }
      else if (h.ws === 'aim') { h.aa = Math.atan2(d.y - 4 - (h.y - 8), d.x - h.x); if (h.wt > .75) { R.bolts.push({ x: h.x, y: h.y - 8, vx: Math.cos(h.aa) * 330, vy: Math.sin(h.aa) * 330, t: 0, dmg: atlDmg(.32) }); atlSnd('bolt'); h.ws = 'walk'; h.cdA = 2 + Math.random() * 1.2; } }
    }
    moveBody(h, dt, h.r);
  }
  function atlMinionDraw(h, time) {
    const dead = h.state === 'dead', t = h.t || 0, f = h.face || 1, mv = Math.hypot(h.vx, h.vy) > 6; ctx.save(); ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 8, 2.6, 0, 0, 6.3); ctx.fill(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6); if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (h.atl === 'hop') {
      if (dead) { ctx.rotate(1.4 * f); ctx.translate(0, 5); } ctx.scale(f, 1); const step = mv ? Math.sin(t * 12) * 2 : 0, wind = h.ws === 'wind' ? -5 : h.ws === 'lunge' ? 9 : 0; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1;
      ctx.fillStyle = '#d8a070'; ctx.fillRect(-3.4 + step, 3, 3, 4); ctx.fillRect(.6 - step, 3, 3, 4); ctx.fillStyle = '#c8904a'; ctx.fillRect(-3.6 + step, 6, 3.4, 3.6); ctx.fillRect(.4 - step, 6, 3.4, 3.6);
      ctx.fillStyle = '#eef2f6'; ctx.beginPath(); ctx.roundRect(-5, -1, 10, 6.4, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d98a3a'; ctx.beginPath(); ctx.roundRect(-5, -5.4, 10, 7, 2.6); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,230,160,.5)'; ctx.fillRect(-3, -4.4, 4, 1.6);
      ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10 + wind, -1.6); ctx.lineTo(13 + wind, -4); ctx.stroke(); ctx.strokeStyle = '#e8b84a'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.fillStyle = '#dfe6ee'; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(13 + wind, -6); ctx.lineTo(19 + wind, -4.2); ctx.lineTo(13 + wind, -2.4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1; ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8.6, 4.2, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d98a3a'; ctx.beginPath(); ctx.arc(0, -9.6, 4.9, Math.PI * .95, Math.PI * 2.05); ctx.fill(); ctx.stroke(); ctx.fillRect(1.6, -9.6, 1.6, 4.4); ctx.fillStyle = '#2f7ab8'; ctx.beginPath(); ctx.moveTo(-5, -12.4); ctx.quadraticCurveTo(0, -18.4, 5, -12.6); ctx.quadraticCurveTo(0, -14.6, -5, -12.4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.2, -8.6, 1, 1.3);
      ctx.fillStyle = '#2f6fa8'; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(4.4, .6, 5.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#e8b84a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(4.4, 4); ctx.lineTo(4.4, -3); ctx.moveTo(2, -2.4); ctx.lineTo(2, .4); ctx.lineTo(6.8, .4); ctx.lineTo(6.8, -2.4); ctx.stroke();
    } else {
      const bob = dead ? 8 : Math.sin(t * 3) * 2.4, aim = h.ws === 'aim' ? Math.min(1, h.wt / .75) : 0; ctx.translate(0, -8 + bob); if (dead) ctx.rotate(t * 3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 18 + aim * 8); g.addColorStop(0, `rgba(120,230,255,${.5 + aim * .4})`); g.addColorStop(1, 'rgba(60,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.3); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#e88a3a'; ctx.strokeStyle = '#4a2408'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(9, 0); ctx.lineTo(0, 13); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffc070'; ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(9, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = aim > .5 ? '#eaffff' : '#5ad8f8'; ctx.strokeStyle = '#0e4a6a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.4, 0); ctx.lineTo(0, 6); ctx.lineTo(-4.4, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let k = 0; k < 2; k++) { const a = t * 2.4 + k * Math.PI, sx = Math.cos(a) * 14, sy = Math.sin(a) * 5; ctx.fillStyle = '#9aeaff'; ctx.beginPath(); ctx.moveTo(sx, sy - 4); ctx.lineTo(sx + 2.4, sy); ctx.lineTo(sx, sy + 4); ctx.lineTo(sx - 2.4, sy); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    }
    ctx.restore();
    if (!dead) { if (h.atl === 'sen' && h.ws === 'aim') { ctx.save(); ctx.strokeStyle = `rgba(255,90,70,${.25 + .5 * Math.min(1, h.wt / .75)})`; ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(h.x, h.y - 8); ctx.lineTo(h.x + Math.cos(h.aa || 0) * 300, h.y - 8 + Math.sin(h.aa || 0) * 300); ctx.stroke(); ctx.restore(); }
      const k = Math.max(0, h.hp / h.maxHp), by = h.y - 28; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 11, by, 22, 4); ctx.fillStyle = '#4ad0f0'; ctx.fillRect(h.x - 10, by + 1, 20 * k, 2); if (h.ws === 'wind') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 2); } }
  }
  // ---------- Poseidon ----------
  function atlSpawnPos(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = bossPool(BOSS_LV.atlantis || 95, 70);
    Object.assign(h, { pos: true, mini: true, title: ' ', r: 26, speed: 0, dmg: bossDmgAt(BOSS_LV.atlantis || 95), maxHp: HP, hp: HP, face: -1, ws: 'walk', wt: 0, cdA: 1.5, last: '', links: 0, tang: -Math.PI / 2, ai: atlPosAI, drawFn: atlPosDraw, takenFn: (hh, a) => (hh.dying || (city.atl && city.atl.link) ? 0 : hh.ws === 'stag' ? a * 1.6 : a), onKill: atlPosKill });
    return h;
  }
  function atlPosKill(h) {
    const R = city.atl; if (!h.dying) { h.dying = true; h.hp = 1; h.ws = 'dying'; R.ph = 3; R.et = 0; R.link = null; R.waves = []; R.gey = []; R.tri = null; R.bolts = []; R.rings = []; for (const o of heroes) if (o.atl && o.state !== 'dead') { o.state = 'dead'; o.deadT = 0; } cine = { t: 0, x: h.x, y: h.y - 30, len: 9999 }; shake = 1; atlSnd('horn'); }
    return true;
  }
  function atlPosAI(h, dt) {
    const R = city.atl, d = dragon, T = TILE, C = ATL_C; h.t += dt; if (h.dying) { h.vx = h.vy = 0; return; } h.wt += dt; h.cdA -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, p2 = h.hp < h.maxHp * .5, safe = d.dead || d.fly || d.inv > 0, go = s => { h.ws = s; h.wt = 0; h.f = 0; }; h.vx = h.vy = 0;
    if (h.ws !== 'thrust' && h.ws !== 'link') h.face = dx < 0 ? -1 : 1;
    if (!R.link && h.ws === 'walk' && ((h.links === 0 && h.hp < h.maxHp * .66) || (h.links === 1 && h.hp < h.maxHp * .33))) { h.links++; go('link'); const mx = 55 + h.links * 20; R.link = { t: 0, hp: mx, max: mx, a: Math.random() * 6.283, dir: Math.random() < .5 ? 1 : -1, n: h.links, hitT: 0 }; atlDlg('Poseidón', '¡Gran Cristal, dame la fuerza del océano!', 3); atlSnd('crystal'); shake = Math.max(shake, .5); }
    if (h.ws === 'walk') {
      h.tang += (-Math.PI / 2 - h.tang) * Math.min(1, dt * 6); if (dist > 170) { const sp = p2 ? 62 : 48; h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 90) { h.vx = -ux * 40; h.vy = -uy * 40; }
      if (h.cdA <= 0 && !d.dead) { const o = ['thrust', 'throw', 'wave', 'geyser'].filter(k => k !== h.last), k = o[Math.floor(Math.random() * o.length)]; h.last = k; go(k); h.ax = ux; h.ay = uy; atlSnd('warn'); }
    } else if (h.ws === 'thrust') {
      const w0 = p2 ? .6 : .82; if (h.wt < w0 - .25) { h.ax = ux; h.ay = uy; h.face = ux < 0 ? -1 : 1; } h.tang = Math.atan2(h.ay, h.ax);
      if (h.wt > w0) { if (!h.f) { h.f = 1; atlSnd('thrust'); } const q = h.wt - w0; if (q < .42) { h.vx = h.ax * 520; h.vy = h.ay * 520; if (h.f === 1 && !safe && dist < 40) { h.f = 2; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.3 }); nudge(d, h.ax, h.ay, 380, .22); shake = Math.max(shake, .7); } } else if (q > .85) { go('walk'); h.cdA = p2 ? .8 : 1.4; } }
    } else if (h.ws === 'throw') {
      if (h.wt < .5) { h.ax = ux; h.ay = uy; h.tang = Math.atan2(uy, ux); } else if (!h.f) { h.f = 1; R.tri = { x: h.x + h.ax * 30, y: h.y - 46 + h.ay * 30, a: Math.atan2(h.ay, h.ax), t: 0, back: false, hit: false }; atlSnd('thrust'); } else if (!R.tri) { go('walk'); h.cdA = p2 ? .7 : 1.2; }
    } else if (h.ws === 'wave') {
      if (!h.f) { h.f = 1; const a = Math.random() * 6.283; R.waves.push({ a, p: -330, gap: (Math.random() - .5) * 280, t: 0, hit: false }); if (p2) R.waves.push({ a: a + Math.PI / 2, p: -330, gap: (Math.random() - .5) * 280, t: -1.2, hit: false }); atlSnd('wave'); }
      if (h.wt > 1.7) { go('walk'); h.cdA = p2 ? 1.2 : 2; }
    } else if (h.ws === 'geyser') {
      if (!h.f) { h.f = 1; const n = p2 ? 7 : 5; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = i < 2 ? 12 : 40 + Math.random() * 150; R.gey.push({ x: d.x + Math.cos(a) * r, y: d.y + Math.sin(a) * r, t: -i * .28, hit: false }); } }
      if (h.wt > 1.5) { go('walk'); h.cdA = p2 ? .9 : 1.6; }
    } else if (h.ws === 'link') {
      const L = R.link; h.x += (C - h.x) * Math.min(1, dt * 2.4); h.y += (27.7 * T - h.y) * Math.min(1, dt * 2.4); h.face = 1; h.tang = -Math.PI / 2;
      if (L) { L.t += dt; L.a += dt * .8 * L.dir * (L.n > 1 ? 1.25 : 1); L.hitT -= dt;
        for (const p of fire) if (p.hot && Math.abs(p.x - ATL_CRX) < 34 && Math.abs(p.y - ATL_CRY) < 36) { L.hp -= 1; if (Math.random() < .25) sparks.push({ x: ATL_CRX + (Math.random() - .5) * 20, y: ATL_CRY - 20 - Math.random() * 30, vx: (Math.random() - .5) * 140, vy: -40 - Math.random() * 80, life: 0, max: .5, col: [150, 235, 255] }); }
        if (L.t > 1.3 && !safe && L.hitT <= 0) for (let b = 0; b < L.n; b++) { const ba = L.a + b * Math.PI, rx = d.x - ATL_CRX, ry = d.y - ATL_CRY, al = rx * Math.cos(ba) + ry * Math.sin(ba), pe = Math.abs(-rx * Math.sin(ba) + ry * Math.cos(ba)); if (al > 26 && al < 340 && pe < 15) { L.hitT = .55; hurtDragon({ x: d.x, y: d.y, dmg: h.dmg * .8 }); break; } }
        if (L.hp <= 0) { R.link = null; R.crack++; go('stag'); R.flash = .6; shake = 1.2; atlSnd('crack'); burst(ATL_CRX, ATL_CRY - 30, 40, [150, 235, 255]); atlDlg('Poseidón', '¡No...! ¡El Cristal se agrieta!', 3); if (navigator.vibrate) navigator.vibrate([60, 30, 120]); }
        else if (L.t > 10.5) { R.link = null; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .06); R.rings.push({ x: C, y: C + 20, t: 0, hit: false, dmg: h.dmg * 1.2 }); go('walk'); h.cdA = 1.6; atlDlg('Poseidón', '¡El mar entero me obedece!', 2.6); atlSnd('wave'); shake = 1; } }
    } else if (h.ws === 'stag') { if (h.wt > 4) { go('walk'); h.cdA = 1; } }
    let nx = h.x + h.vx * dt, ny = h.y + h.vy * dt; const rr = Math.hypot(nx - C, ny - C), mr = 8.1 * T; if (rr > mr) { nx = C + (nx - C) / rr * mr; ny = C + (ny - C) / rr * mr; } h.x = nx; h.y = Math.max(26.6 * T, ny);
  }
  function atlPosDraw(h, time) {
    const R = city.atl, t = h.t || 0, f = h.face || 1, s = 2.4, x = h.x, y = h.y; if (h.state === 'dead') return; const al = h.fadeK === undefined ? 1 : h.fadeK, stag = h.ws === 'stag' || h.dying, link = !!(R && R.link);
    ctx.save(); ctx.globalAlpha = al * (h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0 ? .7 : 1); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 10, 42, 12, 0, 0, 6.3); ctx.fill();
    if (link) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 40, 8, x, y - 40, 86); g.addColorStop(0, 'rgba(120,230,255,.45)'); g.addColorStop(1, 'rgba(60,160,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 40, 86, 0, 6.3); ctx.fill(); ctx.restore(); }
    // the column of sea that carries him
    const low = stag ? 12 : 0; for (let k = 0; k < 4; k++) { const w = 36 - k * 7, yy = y + 8 - k * (11 - low * .4), wob = Math.sin(t * 3 + k * 1.3) * 4; ctx.fillStyle = ['#1f6fa8', '#2f8fc8', '#4ab0dc', '#8ad4f0'][k]; ctx.strokeStyle = '#0e3a5c'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(x + wob, yy, w, 10 - k, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 7; k++) { const a = t * 2 + k * .9; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 30, y + 7 + Math.sin(a) * 6, 2.6, 0, 6.3); ctx.fill(); }
    ctx.translate(x, y - 30 + low + Math.sin(t * 2) * 1.5); ctx.scale(f * s, s); if (stag) ctx.rotate(.28); ctx.strokeStyle = '#4a2a14'; ctx.lineWidth = .7;
    ctx.strokeStyle = '#4a2a14'; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(-8, -11); ctx.lineTo(-11, -3); ctx.stroke(); ctx.strokeStyle = '#c8905e'; ctx.lineWidth = 3.2; ctx.stroke(); ctx.strokeStyle = '#4a2a14'; ctx.lineWidth = .7;
    ctx.fillStyle = '#d8a070'; ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(-9.4, -12); ctx.quadraticCurveTo(0, -16, 9.4, -12); ctx.lineTo(6, 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(110,60,30,.5)'; ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(0, 0); ctx.moveTo(-5, -7); ctx.quadraticCurveTo(0, -5.4, 5, -7); ctx.moveTo(-3.6, -3); ctx.lineTo(3.6, -3); ctx.stroke(); ctx.strokeStyle = '#4a2a14';
    ctx.fillStyle = '#1f6fa8'; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(-5.4, -13.4); ctx.lineTo(6.4, 1.6); ctx.lineTo(3, 2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2f8fc8'; ctx.fillRect(-6.4, 0, 12.8, 3); ctx.fillStyle = '#e8b84a'; ctx.fillRect(-6.4, 0, 12.8, 1);
    ctx.fillStyle = '#f08a3a'; ctx.beginPath(); ctx.ellipse(8.4, -11.6, 4.4, 3, .3, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,230,160,.55)'; ctx.beginPath(); ctx.ellipse(7.6, -12.6, 2, .9, .3, 0, 6.3); ctx.fill();
    // hair and beard like sea foam, the golden crown
    ctx.fillStyle = '#dff4ff'; ctx.strokeStyle = '#3a6a8a'; ctx.beginPath(); ctx.moveTo(-3.6, -21); ctx.quadraticCurveTo(-10, -18 + Math.sin(t * 3) * 1, -9 + Math.sin(t * 2.4) * 1.4, -9); ctx.quadraticCurveTo(-6, -12, -4, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d8a070'; ctx.strokeStyle = '#4a2a14'; ctx.beginPath(); ctx.arc(0, -18, 4.8, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eefaff'; ctx.strokeStyle = '#3a6a8a'; ctx.beginPath(); ctx.moveTo(-3.4, -16.4); ctx.quadraticCurveTo(-4.4, -9, -1.6 + Math.sin(t * 2.6) * .8, -5.4); ctx.quadraticCurveTo(.6, -8.6, 2 + Math.sin(t * 3.1) * .8, -4.6); ctx.quadraticCurveTo(5.4, -9.6, 4.6, -16.6); ctx.quadraticCurveTo(1, -14.4, -3.4, -16.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#eefaff'; ctx.beginPath(); ctx.arc(0, -19.6, 5, Math.PI, 0); ctx.fill(); ctx.fillStyle = link || h.enr ? '#9af4ff' : '#1b1b1b'; ctx.fillRect(1.4, -18.8, 1.5, 1.4); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(.4, -20.6); ctx.lineTo(3.8, -19.6); ctx.stroke();
    ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(-5, -21.4); ctx.lineTo(-5.4, -26); ctx.lineTo(-3, -23.4); ctx.lineTo(-1.2, -27); ctx.lineTo(0, -23.6); ctx.lineTo(1.6, -27); ctx.lineTo(3, -23.4); ctx.lineTo(5.4, -26); ctx.lineTo(5, -21.4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4a2a14'; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(8.6, -11); ctx.lineTo(12, -7.4); ctx.stroke(); ctx.strokeStyle = '#d8a070'; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.restore();
    if (!(R && R.tri)) { ctx.save(); ctx.globalAlpha = al; ctx.translate(x + f * s * 12, y - 30 + low - s * 7.4); ctx.rotate(stag ? Math.PI * .5 : h.tang); atlTridentPath(ctx, 1.25); ctx.restore(); }
    if (stag && !h.dying) { ctx.fillStyle = '#ffe14a'; for (let k = 0; k < 3; k++) { const a = t * 4 + k * 2.1; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 16, y - 96 + Math.sin(a) * 5, 3, 0, 6.3); ctx.fill(); } }
  }
  // ---------- the flow ----------
  const ATL_GROUPS = [['o', 1.05, ['hop', 'hop', 'sen']], ['o', .42, ['hop', 'sen', 'sen']], ['o', 2.2, ['hop', 'hop', 'hop']], ['o', 3.3, ['sen', 'sen', 'hop']], ['o', 4.5, ['hop', 'hop', 'sen', 'sen']], ['o', 5.6, ['hop', 'sen']], ['m', .8, ['hop', 'hop', 'sen', 'sen']], ['m', 2.1, ['sen', 'sen', 'hop', 'hop']], ['m', -.9, ['hop', 'hop', 'hop', 'sen']], ['m', -2.2, ['sen', 'sen', 'sen', 'hop']]];
  const atlOnce = (R, k, t, at, fn) => { if (t >= at && !R[k]) { R[k] = true; fn(); } };
  function atlDlg(who, txt, dur) { city.atl.dlg = { who, txt, t: 0, dur: dur || 3.6 }; }
  function atlEnter() {
    const T = TILE, C = ATL_C; city.atl = { ph: 0, t: 0, groups: ATL_GROUPS.map(([ring, a, list]) => ({ ring, x: C + Math.cos(a) * (ring === 'o' ? 21.4 : 13.4) * T, y: C + Math.sin(a) * (ring === 'o' ? 21.4 : 13.4) * T, list, done: false })), bolts: [], waves: [], gey: [], rings: [], tri: null, link: null, crack: 0, dlg: null, dq: [['', 'Atlantis. Nueve mil años antes de Solón, la isla de los diez reyes dominaba el mar.', 4.6], ['', 'Poseidón la rodeó con anillos de tierra y de agua. En su centro late el Gran Cristal.', 4.6]], flash: 0, flood: 0, h: null, col: 0 };
    for (let i = 0; i < 24; i++) { const a = Math.random() * 6.283, r = (i % 2 ? 20.7 + Math.random() * 1.6 : 12.7 + Math.random() * 1.6) * T, x = C + Math.cos(a) * r, y = C + Math.sin(a) * r; if (solidAt(x, y)) continue; citizens.push({ x, y, vx: 0, vy: 0, t: Math.random() * 5, face: 1, scared: 0, look: Math.floor(Math.random() * 6), say: 0, wT: 0, down: 0, burnT: 0, charred: false, roman: true, summons: 0, cast: 0 }); }
  }
  function atlUpdate(dt) {
    const R = city.atl; if (!R) return; const d = dragon, T = TILE, C = ATL_C; R.t += dt; R.flash = Math.max(0, R.flash - dt * 1.3);
    if (R.dlg) { R.dlg.t += dt; if (R.dlg.t > R.dlg.dur) R.dlg = null; } if (!R.dlg && R.dq.length && R.ph === 0 && R.t > 3.6) { const [who, txt, dur] = R.dq.shift(); atlDlg(who, txt, dur); }
    const dr = Math.hypot(d.x - C, d.y - C) / T; R.seaT = (R.seaT || 0) - dt;
    if (R.seaT <= 0 && !d.dead && (Math.abs(d.vx) + Math.abs(d.vy)) > 10) { const px = d.x + Math.sign(d.vx) * 18, py = d.y + Math.sign(d.vy) * 12, tx = Math.floor(px / T), ty = Math.floor(py / T); if (solidAt(px, py) && ATLANTIS[ty] && ATLANTIS[ty][tx] === '#') { R.seaT = 3.5; floatTxt(d.x, d.y - 30, '🌊 Mar profundo: usa los puentes'); } }
    if (R.ph === 0) {
      for (const g of R.groups) if (!g.done && Math.hypot(d.x - g.x, d.y - g.y) < 215 && (g.ring === 'o' ? dr > 19.4 : dr > 11.4 && dr < 17.6)) { g.done = true; for (const k of g.list) { let x, y, n = 0; do { x = g.x + (Math.random() - .5) * 110; y = g.y + (Math.random() - .5) * 110; } while (solidAt(x, y) && ++n < 20); if (solidAt(x, y)) { x = g.x; y = g.y; } atlSpawn(k, x, y); } }
      if (!R.q1 && dr < 17.4 && dr > 11.6) { R.q1 = true; R.dq.push(['', 'Tres murallas: de bronce, de estaño y de oricalco, que brilla como el fuego.', 4.4]); }
      if (dr < 8.2 && d.y > 24.6 * T) { R.ph = 1; R.it = 0; R.dq = []; R.dlg = null; for (const o of heroes) if (o.atl && o.state !== 'dead') { o.state = 'dead'; o.deadT = 0; } R.bolts = []; for (let yy = 28; yy <= 30; yy++) for (let xx = 17; xx <= 20; xx++) grid[yy][xx] = 1; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; atlSnd('rumble'); shake = .6; }
    } else if (R.ph === 1) atlIntro(dt); else if (R.ph === 3) atlEnd(dt);
    // projectiles and hazards
    const safe = d.dead || d.fly || d.inv > 0;
    for (let i = R.bolts.length - 1; i >= 0; i--) { const b = R.bolts[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 1.5) { R.bolts.splice(i, 1); continue; } if (!d.dead && !d.fly && Math.hypot(b.x - d.x, b.y - (d.y - 4)) < 13) { if (d.inv <= 0) hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); burst(b.x, b.y, 6, [150, 235, 255]); R.bolts.splice(i, 1); } }
    const h = R.h;
    for (let i = R.waves.length - 1; i >= 0; i--) { const w = R.waves[i]; w.t += dt; if (w.t > 1.05) { w.p += 250 * dt; const ux = Math.cos(w.a), uy = Math.sin(w.a), s = (d.x - C) * ux + (d.y - C) * uy, q = -(d.x - C) * uy + (d.y - C) * ux; if (!w.hit && !safe && Math.abs(s - w.p) < 18 && Math.abs(q - w.gap) > 44 && dr < 9.2) { w.hit = true; hurtDragon({ x: d.x - ux * 10, y: d.y - uy * 10, dmg: (h ? h.dmg : 10) * 1.2 }); nudge(d, ux, uy, 420, .3); } if (w.p > 330) R.waves.splice(i, 1); } }
    for (let i = R.gey.length - 1; i >= 0; i--) { const g = R.gey[i]; g.t += dt; if (g.t >= .85 && !g.hit) { g.hit = true; atlSnd('geyser'); burst(g.x, g.y - 10, 14, [170, 230, 255]); if (!safe && Math.hypot(d.x - g.x, (d.y - g.y) / .8) < 38) { hurtDragon({ x: g.x, y: g.y, dmg: (h ? h.dmg : 10) * .9 }); nudge(d, d.x - g.x, d.y - g.y || .01, 220, .14); } } if (g.t > 1.5) R.gey.splice(i, 1); }
    for (let i = R.rings.length - 1; i >= 0; i--) { const r = R.rings[i]; r.t += dt; const rad = r.t * 300; if (r.dmg && !r.hit && !safe && Math.abs(Math.hypot(d.x - r.x, d.y - r.y) - rad) < 20) { r.hit = true; hurtDragon({ x: r.x, y: r.y, dmg: r.dmg }); nudge(d, d.x - r.x, d.y - r.y || .01, 320, .2); } if (r.t > 1.3) R.rings.splice(i, 1); }
    if (R.tri && h) { const q = R.tri; q.t += dt; if (!q.back) { q.x += Math.cos(q.a) * 470 * dt; q.y += Math.sin(q.a) * 470 * dt; if (q.t > .62 || Math.hypot(q.x - C, q.y - C) > 8.9 * T) { q.back = true; q.hit = false; } } else { const tx = h.x, ty = h.y - 46, l = Math.hypot(tx - q.x, ty - q.y) || 1; q.a = Math.atan2(q.y - ty, q.x - tx); q.x += (tx - q.x) / l * 540 * dt; q.y += (ty - q.y) / l * 540 * dt; if (l < 26) R.tri = null; } if (R.tri && !q.hit && !safe && Math.hypot(q.x - d.x, q.y - (d.y - 6)) < 24) { q.hit = true; hurtDragon({ x: q.x, y: q.y, dmg: h.dmg }); } }
  }
  function atlIntro(dt) { // the sea rises on the acropolis and Poseidon steps out of it
    const R = city.atl, d = dragon, T = TILE, C = ATL_C; R.it += dt; const t = R.it; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3);
    if (cine) { cine.x += (C - cine.x) * Math.min(1, dt * 1.8); cine.y += (27 * T - cine.y) * Math.min(1, dt * 1.8); }
    R.col = t < 2.2 ? Math.min(1, t / 1.6) : Math.max(0, 1 - (t - 2.2) / .7);
    atlOnce(R, 'i0', t, .5, () => { atlSnd('wave'); atlSnd('crystal'); R.flash = .3; });
    atlOnce(R, 'i1', t, 2.2, () => { R.h = atlSpawnPos(C, 27.7 * T); shake = 1; burst(C, 27.4 * T, 36, [170, 230, 255]); R.rings.push({ x: C, y: 27.9 * T, t: 0 }); atlSnd('horn'); });
    atlOnce(R, 'i2', t, 2.9, () => atlDlg('Poseidón', 'Yo cerqué esta colina con anillos de mar para Clito, y de ella nacieron diez reyes.', 3.5));
    atlOnce(R, 'i3', t, 6.5, () => atlDlg('Poseidón', 'Mientras recordaron su parte divina fueron justos. Luego amaron el oro y el poder del Cristal.', 3.7));
    atlOnce(R, 'i4', t, 10.3, () => atlDlg('Poseidón', 'Zeus ya reúne a los dioses para juzgarlos. Pero tú, dragón, no pisarás mi templo.', 3.4));
    if (R.h) R.h.t += dt;
    if (t > 16.4) { cine = null; R.ph = 2; R.h.cdA = 1.4; }
  }
  function atlEnd(dt) { // the Crystal breaks and, in a single day and night, the sea takes the island
    const R = city.atl, h = R.h, d = dragon, T = TILE, C = ATL_C; R.et += dt; const t = R.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt;
    if (cine) { cine.x += (C - cine.x) * Math.min(1, dt * 2); cine.y += (26.8 * T - cine.y) * Math.min(1, dt * 2); }
    atlOnce(R, 'e0', t, .4, () => { atlDlg('Poseidón', 'El Cristal... se rompe. Mis hijos tomaron demasiado del mar.', 3.6); atlSnd('crack'); shake = .8; R.crack = 3; });
    atlOnce(R, 'e1', t, 4.3, () => atlDlg('Poseidón', 'Zeus tenía razón. Que el océano reclame lo que es suyo.', 3.5));
    if (t > 6.6) h.fadeK = Math.max(0, 1 - (t - 6.6) / 1.4);
    atlOnce(R, 'e2', t, 8.1, () => { R.shat = 0; R.flash = 1; shake = 1.6; atlSnd('shatter'); if (navigator.vibrate) navigator.vibrate([100, 40, 300]); h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 300; city.won = true; burst(ATL_CRX, ATL_CRY - 30, 60, [150, 235, 255]); say('¡Poseidón ha caído! +300 oro', '#ffd34a', true); });
    if (R.shat !== undefined) R.shat += dt;
    if (t > 8.8) { R.flood = Math.min(1, (t - 8.8) / 6.4); shake = Math.max(shake, .4); R.rumT = (R.rumT || 0) - dt; if (R.rumT <= 0) { R.rumT = 1.7; atlSnd('rumble'); } if (Math.random() < dt * 7) { const a = Math.random() * 6.283, r = (26 - 27 * R.flood) * T * (.7 + Math.random() * .3); burst(C + Math.cos(a) * r, C + Math.sin(a) * r, 8, [220, 240, 255]); } }
    atlOnce(R, 'e3', t, 12.6, () => { d.hidden = true; burst(d.x, d.y - 8, 24, [255, 210, 130]); floatTxt(d.x, d.y - 30, '¡A volar!'); });
    atlOnce(R, 'e4', t, 15.6, () => { R.quote = 0; });
    if (R.quote !== undefined) R.quote += dt;
    if (t > 22) { cine = null; travel('dungeon'); }
  }
  function atlGround(time) {
    const R = city.atl; if (!R) return; const T = TILE, C = ATL_C;
    // light on the water of the canals and the open sea
    ctx.save(); ctx.lineWidth = 2; ctx.lineCap = 'round'; for (let k = 0; k < 70; k++) { const r = ([10.5, 18.5, 27.5][k % 3] + (hash(k, 431) - .5) * (k % 3 === 2 ? 4 : 2.2)) * T, a = hash(k, 432) * 6.283 + time * (.03 + hash(k, 433) * .03) * (k % 2 ? 1 : -1); ctx.strokeStyle = `rgba(255,255,255,${.1 + .1 * Math.sin(time * 1.5 + k)})`; ctx.beginPath(); ctx.arc(C, C, r, a, a + .06 + hash(k, 434) * .1); ctx.stroke(); } ctx.restore();
    // foam against the quays: the water does not invite you in
    ctx.save(); ctx.lineCap = 'round'; for (const [r, out] of [[9, 1], [12, -1], [17, 1], [20, -1], [25, 1]]) { const rr = r * T + out * 5; ctx.strokeStyle = `rgba(255,255,255,${.5 + .2 * Math.sin(time * 2 + r)})`; ctx.lineWidth = 3; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -time * 14 * (r % 2 ? 1 : -1); ctx.beginPath(); ctx.arc(C, C, rr, 0, 6.283); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 2; ctx.setLineDash([9, 24]); ctx.lineDashOffset = time * 22; ctx.beginPath(); ctx.arc(C, C, rr + out * 9, 0, 6.283); ctx.stroke(); } ctx.setLineDash([]); ctx.restore();
    // pulses of the Crystal running the conduits, the pylons' lights
    const hurt = R.crack >= 3, fast = R.link ? 2.4 : 1, colr = hurt ? '255,120,90' : '120,230,255';
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [r, n] of [[14.5, 9], [22.5, 12]]) for (let k = 0; k < n; k++) { const a = time * .45 * fast + k * 6.283 / n, x = C + Math.cos(a) * r * T, y = C + Math.sin(a) * r * T, g = ctx.createRadialGradient(x, y, 1, x, y, 12); g.addColorStop(0, `rgba(${colr},.8)`); g.addColorStop(1, `rgba(${colr},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 12, 0, 6.3); ctx.fill(); }
    for (const [r, n, o] of [[22.5, 8, .39], [14.5, 6, .52]]) for (let k = 0; k < n; k++) { const a = k * 6.283 / n + o, x = C + Math.cos(a) * r * T, y = C + Math.sin(a) * r * T - 18, pl = .5 + .5 * Math.sin(time * 3 + k), g = ctx.createRadialGradient(x, y, 1, x, y, 16); g.addColorStop(0, `rgba(${colr},${.35 + .45 * pl})`); g.addColorStop(1, `rgba(${colr},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 6.3); ctx.fill(); } ctx.restore();
    // warnings: thrust and throw lines, geysers
    const h = R.h; if (h && h.state !== 'dead' && R.ph === 2) { if ((h.ws === 'thrust' && h.wt < (h.hp < h.maxHp * .5 ? .6 : .82)) || (h.ws === 'throw' && h.wt < .5)) { const q = Math.min(1, h.wt / .6); ctx.save(); ctx.translate(h.x, h.y); ctx.rotate(Math.atan2(h.ay, h.ax)); ctx.fillStyle = `rgba(255,50,40,${.08 + .2 * q})`; ctx.fillRect(10, -22, h.ws === 'thrust' ? 250 : 310, 44); ctx.strokeStyle = `rgba(255,150,110,${.4 + .5 * q})`; ctx.lineWidth = 1.8; ctx.strokeRect(10, -22, h.ws === 'thrust' ? 250 : 310, 44); ctx.restore(); } }
    for (const g of R.gey) { if (g.t < 0) continue; if (g.t < .85) { const q = g.t / .85; ctx.save(); ctx.fillStyle = `rgba(255,60,40,${.08 + .2 * q})`; ctx.strokeStyle = `rgba(255,150,110,${.4 + .5 * q})`; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.ellipse(g.x, g.y, 36, 28, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore(); } else { const q = (g.t - .85) / .65, hh = 90 * Math.sin(Math.min(1, q * 1.4) * Math.PI * .9 + .2); ctx.save(); ctx.globalAlpha = 1 - q * .7; ctx.fillStyle = '#4ab0dc'; ctx.strokeStyle = '#0e3a5c'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(g.x - 22, g.y + 4); ctx.quadraticCurveTo(g.x - 12, g.y - hh * .6, g.x - 8, g.y - hh); ctx.quadraticCurveTo(g.x, g.y - hh - 14, g.x + 8, g.y - hh); ctx.quadraticCurveTo(g.x + 12, g.y - hh * .6, g.x + 22, g.y + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(g.x, g.y - hh, 9, 0, 6.3); ctx.arc(g.x - 9, g.y - hh + 6, 6, 0, 6.3); ctx.arc(g.x + 9, g.y - hh + 6, 6, 0, 6.3); ctx.fill(); ctx.restore(); } }
    // the tidal waves that sweep the acropolis (with a calm lane to slip through) and the beams of the Crystal
    if (R.waves.length || R.link) { ctx.save(); ctx.beginPath(); ctx.arc(C, C, 8.9 * T, 0, 6.283); ctx.clip();
      for (const w of R.waves) { if (w.t < 0) continue; ctx.save(); ctx.translate(C, C); ctx.rotate(w.a); if (w.t < 1.05) { const q = w.t / 1.05; ctx.fillStyle = `rgba(255,50,40,${.05 + .1 * q})`; ctx.fillRect(-320, -320, 640, 640); ctx.fillStyle = `rgba(120,255,170,${.16 + .2 * q})`; ctx.fillRect(-320, w.gap - 44, 640, 88); ctx.strokeStyle = `rgba(180,255,210,${.5 + .4 * q})`; ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.strokeRect(-320, w.gap - 44, 640, 88); ctx.setLineDash([]); ctx.fillStyle = `rgba(255,255,255,${.5 + .4 * q})`; for (let k = -2; k <= 2; k++) { const ax = -200 + ((time * 160 + k * 90) % 400); ctx.beginPath(); ctx.moveTo(ax, w.gap - 9); ctx.lineTo(ax + 16, w.gap); ctx.lineTo(ax, w.gap + 9); ctx.closePath(); ctx.fill(); } }
        else { for (const [q0, q1] of [[-320, w.gap - 44], [w.gap + 44, 320]]) { if (q1 <= q0) continue; ctx.fillStyle = 'rgba(20,90,150,.75)'; ctx.fillRect(w.p - 46, q0, 40, q1 - q0); ctx.fillStyle = '#3aa0d8'; ctx.fillRect(w.p - 22, q0, 26, q1 - q0); ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let yy = q0 + 6; yy < q1; yy += 13) { ctx.beginPath(); ctx.arc(w.p + 6 + Math.sin(yy * .3 + time * 9) * 3, yy, 7, 0, 6.3); ctx.fill(); } } } ctx.restore(); }
      if (R.link) { const L = R.link, on = L.t > 1.3; for (let b = 0; b < L.n; b++) { ctx.save(); ctx.translate(ATL_CRX, ATL_CRY); ctx.rotate(L.a + b * Math.PI); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = on ? 'rgba(120,230,255,.5)' : 'rgba(255,90,70,.2)'; ctx.fillRect(22, -15, 330, 30); if (on) { ctx.fillStyle = 'rgba(235,255,255,.85)'; ctx.fillRect(22, -5 - Math.sin(time * 30) * 1.5, 330, 10); } ctx.restore(); } }
      ctx.restore(); }
    if (R.ph >= 1) { const x = 20.45 * T, k = Math.min(1, (R.ph === 1 ? R.it : 9) / 1.2); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(20,90,150,.8)'; ctx.fillRect(x - 12, 27.8 * T, 26, 3.4 * T); ctx.fillStyle = '#3aa0d8'; ctx.fillRect(x - 5, 27.8 * T, 14, 3.4 * T); ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let yy = 27.9 * T; yy < 31.2 * T; yy += 12) { ctx.beginPath(); ctx.arc(x + 4 + Math.sin(yy * .3 + time * 8) * 3, yy, 6.5, 0, 6.3); ctx.fill(); } ctx.restore(); } // the sea closes the bridge behind you
    for (const r of R.rings) { ctx.save(); ctx.strokeStyle = `rgba(${r.dmg ? '120,210,255' : '235,245,255'},${Math.max(0, 1 - r.t / 1.3)})`; ctx.lineWidth = r.dmg ? 12 : 5; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.t * 300, r.t * 300 * (r.dmg ? 1 : .5), 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    if (R.col > 0) { const x = C, y = 27.9 * T, hh = 120 * R.col; ctx.save(); ctx.fillStyle = '#2f8fc8'; ctx.strokeStyle = '#0e3a5c'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 40, y + 6); ctx.quadraticCurveTo(x - 26, y - hh * .5, x - 20, y - hh); ctx.quadraticCurveTo(x, y - hh - 22, x + 20, y - hh); ctx.quadraticCurveTo(x + 26, y - hh * .5, x + 40, y + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.arc(x + k * 9, y - hh + Math.abs(k) * 4 + Math.sin(time * 9 + k) * 2, 8, 0, 6.3); ctx.fill(); } ctx.restore(); }
  }
  function atlWorld(time) {
    const R = city.atl; if (!R) return; const T = TILE, C = ATL_C, N = ATL_N * T;
    for (const b of R.bolts) { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(Math.atan2(b.vy, b.vx)); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(120,230,255,.5)'; ctx.fillRect(-18, -3.4, 22, 6.8); ctx.fillStyle = '#eaffff'; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(0, -4); ctx.lineTo(-6, 0); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (R.tri) { ctx.save(); ctx.translate(R.tri.x, R.tri.y); ctx.rotate(R.tri.back ? R.tri.a + R.tri.t * 14 : R.tri.a); atlTridentPath(ctx, 1.25); ctx.restore(); }
    // the Great Crystal
    if (R.shat === undefined) { const x = ATL_CRX, y = ATL_CRY - 34 + Math.sin(time * 1.6) * 4, link = !!R.link, pl = .5 + .5 * Math.sin(time * (link ? 9 : 2.4)), red = R.crack >= 3;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 6, x, y, 100 + pl * 20); g.addColorStop(0, red ? 'rgba(255,170,140,.6)' : `rgba(150,240,255,${.45 + pl * .25})`); g.addColorStop(1, 'rgba(60,170,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 124, 0, 6.3); ctx.fill();
      ctx.strokeStyle = `rgba(190,245,255,${.3 + pl * .3})`; ctx.lineWidth = 2; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.ellipse(x, y + 6, 34 + k * 12, 9 + k * 3, 0, time * (k ? -1.2 : 1.6), time * (k ? -1.2 : 1.6) + 4.2); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.strokeStyle = '#0e4a6a'; ctx.lineWidth = 1.8; const cg = ctx.createLinearGradient(-16, 0, 16, 0); cg.addColorStop(0, red ? '#ff9a7a' : '#2fa8d8'); cg.addColorStop(.5, red ? '#ffe0d0' : '#c8f6ff'); cg.addColorStop(1, red ? '#e0603a' : '#3ab8e8'); ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(15, -20); ctx.lineTo(15, 16); ctx.lineTo(0, 36); ctx.lineTo(-15, 16); ctx.lineTo(-15, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 36); ctx.moveTo(-15, -20); ctx.lineTo(0, -8); ctx.lineTo(15, -20); ctx.moveTo(-15, 16); ctx.lineTo(0, 6); ctx.lineTo(15, 16); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(-9, -22); ctx.lineTo(-3, -30); ctx.lineTo(-3, 4); ctx.lineTo(-9, 10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#06202e'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; for (let k = 0; k < Math.min(3, R.crack) * 3; k++) { let cx = (hash(k, 441) - .5) * 20, cy = -30 + hash(k, 442) * 56; ctx.beginPath(); ctx.moveTo(cx, cy); for (let q = 0; q < 3; q++) { cx += (hash(k + q, 443) - .5) * 14; cy += 5 + hash(q, k + 444) * 8; ctx.lineTo(cx, cy); } ctx.stroke(); } ctx.restore();
      if (R.link && R.h) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(150,240,255,${.5 + pl * .4})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.quadraticCurveTo(x + Math.sin(time * 7) * 16, (y + R.h.y - 60) / 2, R.h.x, R.h.y - 70); ctx.stroke(); ctx.restore(); }
    } else if (R.shat < 1.6) { ctx.save(); ctx.globalAlpha = 1 - R.shat / 1.6; ctx.fillStyle = '#c8f6ff'; ctx.strokeStyle = '#0e4a6a'; ctx.lineWidth = 1.2; for (let k = 0; k < 16; k++) { const a = k * .39 + hash(k, 451), r = R.shat * (120 + hash(k, 452) * 160), x = ATL_CRX + Math.cos(a) * r, y = ATL_CRY - 34 + Math.sin(a) * r * .8 + R.shat * R.shat * 60; ctx.save(); ctx.translate(x, y); ctx.rotate(R.shat * 9 + k); ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(5, 0); ctx.lineTo(0, 9); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } ctx.restore(); }
    // the sea reclaims the rings, from the outside in
    if (R.flood > 0) { const rf = Math.max(0, (26 - 27.5 * R.flood) * T); ctx.save(); ctx.fillStyle = 'rgba(16,74,124,.93)'; ctx.beginPath(); ctx.rect(-400, -400, N + 800, N + 800); if (rf > 0) { ctx.moveTo(C + rf, C); ctx.arc(C, C, rf, 0, 6.283, true); } ctx.fill();
      if (rf > 0) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.setLineDash([26, 14]); ctx.lineDashOffset = -time * 60; ctx.beginPath(); ctx.arc(C, C, rf + 3, 0, 6.283); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = 'rgba(120,200,240,.6)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(C, C, rf + 12, 0, 6.283); ctx.stroke(); }
      ctx.lineWidth = 2; for (let k = 0; k < 60; k++) { const r = rf + 20 + hash(k, 461) * 700, a = hash(k, 462) * 6.283 + time * .1; ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(C, C, r, a, a + .08); ctx.stroke(); } ctx.restore(); }
  }
  function atlHud(top) {
    const R = city && city.atl; if (!R) return; if (R.flash > 0) { ctx.fillStyle = `rgba(225,250,255,${Math.min(1, R.flash) * .8})`; ctx.fillRect(0, 0, W, H); }
    const ct = R.ph === 1 ? R.it : R.ph === 3 ? R.et : -1; if (ct >= 0) { const bh = H * .09 * Math.min(1, ct / .7); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (R.ph === 1 && ct > 13.6 && ct < 16.4) { const a = Math.min(1, (ct - 13.6) / .5) * Math.min(1, (16.4 - ct) / .5), cy = H * .2; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 40; ctx.font = `bold ${fs}px Georgia, serif`; fs = Math.min(fs, 40 * (W - 60) / ctx.measureText('P O S E I D Ó N').width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(4,24,44,.95)'; ctx.strokeText('P O S E I D Ó N', W / 2, cy); const g = ctx.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); g.addColorStop(0, '#f0fcff'); g.addColorStop(.5, '#7ad4f4'); g.addColorStop(1, '#1f7fb8'); ctx.fillStyle = g; ctx.fillText('P O S E I D Ó N', W / 2, cy); ctx.font = `italic ${Math.round(fs * .46)}px Georgia, serif`; ctx.fillStyle = '#ffe9a8'; ctx.fillText('Señor del mar, padre de Atlantis', W / 2, cy + fs * .9); ctx.restore(); }
    const h = R.h; let yb = top + 150;
    if (h && h.state !== 'dead' && R.ph === 2) { const bw = Math.min(W - 70, 260), x = W / 2 - bw / 2, y = top + 172, k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#000'; ctx.fillText('🔱 POSEIDÓN', W / 2 + 1, top + 156); ctx.fillStyle = '#cfefff'; ctx.fillText('🔱 POSEIDÓN', W / 2, top + 155); ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#e8b84a'; ctx.lineWidth = 1.5; ctx.stroke(); const g = ctx.createLinearGradient(x, 0, x + bw, 0); g.addColorStop(0, '#12507a'); g.addColorStop(1, '#4ac8f0'); ctx.fillStyle = '#081c2c'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x, y, bw * k, 2); for (const m of [.66, .33]) { ctx.fillStyle = k > m ? '#ffe9a8' : 'rgba(255,255,255,.3)'; ctx.fillRect(x + bw * m - .7, y - 1, 1.6, 11); }
      if (R.link) { const L = R.link, y2 = y + 20, k2 = Math.max(0, L.hp / L.max); ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y2 - 3, bw + 8, 13, 4); ctx.fill(); ctx.fillStyle = '#0a2a3a'; ctx.fillRect(x, y2, bw, 7); ctx.fillStyle = '#9af4ff'; ctx.fillRect(x, y2, bw * k2, 7); ctx.font = 'bold 10px system-ui'; ctx.fillStyle = '#eaffff'; ctx.fillText('💎 ¡Quema el GRAN CRISTAL! · ' + Math.max(0, Math.ceil(10.5 - L.t)) + ' s', W / 2, y2 + 17); }
      if (h.ws === 'stag') { ctx.font = 'bold 12px system-ui'; ctx.fillStyle = '#ffe9a8'; ctx.fillText('¡Aturdido! Recibe más daño', W / 2, y + 22); } ctx.restore(); yb = top + 216; }
    // the words: a plate under the top, away from the buttons
    const D = R.dlg; if (D) { const a = Math.min(1, D.t / .25, (D.dur - D.t) / .35), bw = Math.min(W - 20, 380), x = (W - bw) / 2; ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.font = (D.who ? '' : 'italic ') + '13px Georgia, serif'; const words = D.txt.split(' '), lines = []; let cur = ''; for (const w of words) { if (ctx.measureText(cur + ' ' + w).width > bw - 26 && cur) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur); const bh = lines.length * 17 + (D.who ? 30 : 14), y = ct >= 0 ? Math.max(H * .1 + 8, top + 100) : Math.max(yb, top + 100);
      ctx.fillStyle = 'rgba(6,26,46,.9)'; ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 8); ctx.fill(); ctx.strokeStyle = D.who ? '#e8b84a' : 'rgba(120,210,240,.7)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; let ty = y + 13; if (D.who) { ctx.font = 'bold 12px Georgia, serif'; ctx.fillStyle = '#ffd34a'; ctx.fillText('🔱 ' + D.who, x + 12, ty); ty += 18; ctx.font = '13px Georgia, serif'; } ctx.fillStyle = '#eaf8ff'; for (const l of lines) { ctx.fillText(l, x + 13, ty); ty += 17; } ctx.restore(); }
    if (R.quote !== undefined) { const a = Math.min(1, R.quote / 1.2) * Math.min(1, Math.max(0, (6.4 - R.quote) / .8)); ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.fillStyle = 'rgba(2,14,28,.72)'; ctx.fillRect(0, H * .3, W, H * .3); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#eaf8ff'; ctx.font = 'italic 16px Georgia, serif'; const lines = ['«En un solo día y una noche terribles,', 'la isla de Atlantis desapareció', 'en las profundidades del mar.»']; lines.forEach((l, i) => ctx.fillText(l, W / 2, H * .4 + i * 24)); ctx.font = '13px Georgia, serif'; ctx.fillStyle = '#ffd34a'; ctx.fillText('— Platón, Timeo', W / 2, H * .4 + 84); ctx.restore(); }
  }
  // ---------- the music: a harp over the tide; drums when the god wakes ----------
  const ATL_ROOT = [50, 48, 53, 55];
  function atlBar(n, t) {
    const B = .5, R = city && city.atl, boss = R && R.ph === 2, root = ATL_ROOT[n % 4], arp = [0, 7, 12, 15, 19, 24, 19, 12];
    jmTone('sine', MF(root - 12), t, B * 3.9, .07, { a: .3 });
    for (let b = 0; b < 8; b++) jmTone('triangle', MF(root + arp[b]), t + b * B * .5, B * .9, boss ? .05 : .042, { a: .01, lp: 2400 });
    if (n % 4 === 3) jmTone('sine', MF(root + 31), t + B * 2, B * 1.6, .03, { a: .2, vib: 5 });
    if (boss) { for (let b = 0; b < 4; b++) jmTimpani(t + b * B, b % 2 ? .16 : .34); for (let b = 0; b < 8; b++) jmTone('sawtooth', MF(root - 12), t + b * B * .5, B * .4, .05, { lp: 260, a: .01 }); }
  }
  registerMap({ id: 'atlantis', name: 'Atlantis', label: 'Atlantis', ico: '🔱', boss: 'Poseidón', region: 'Tierras de leyenda', level: 95, xp: 3000, wave: 58,
    grid: () => ATLANTIS, paint: m => drawAtlantisTiles(m), fights: [], citizens: 0, start: { x: 29.5, y: 57 }, testStart: { x: 21.5, y: 29.5 }, greeting: 'Atlantis: la isla de los anillos', bg: '#0b3358', light: () => 'rgba(40,130,170,0.07)', wide: () => true,
    onEnter: () => atlEnter(), update: dt => atlUpdate(dt), drawGround: time => atlGround(time), drawWorld: time => atlWorld(time), drawHud: top => atlHud(top), theme: { bar: 2, play: (n, t) => atlBar(n, t) } });
