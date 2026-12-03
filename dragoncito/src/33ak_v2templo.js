  // ===== Viajes 2.0 · El Templo Shaolin: tras la cueva del Abominable sigues subiendo y llegas a la cima. Arriba, sobre un mar de nubes, el templo (prefijo ts).
  // Se camina normal (vista desde arriba). Abajo, dos crestas de roca con escalones obligan a zigzaguear; luego la puerta Shanmen, el patio de estelas, el Salón de los Reyes Celestiales,
  // las torres de la campana y el tambor, el Gran Salón del Buda y, tras la puerta de luna, el patio del maestro frente al Salón de los Mil Budas. A los lados: campo de entrenamiento y bosque de pagodas.
  // Los monjes entrenan de verdad (caballo, muñeco de madera, postes, pino con dos dedos, ladrillos, pesas de piedra, cubos de agua, barrer, meditar, incienso, campana y tambor). Casi todo se rompe. =====
  const TS_C = 48, TS_R = 88, TS_AX = 24, TS_L = () => BOSS_LV.v2templo || 24;
  const tsEL = y => 1.6 + .7 * Math.sin(y * .29) + .4 * Math.sin(y * .77 + 1.3); // the cliff's edge on the left (tiles)
  const tsER = y => 46.4 - .7 * Math.sin(y * .25 + 2) - .4 * Math.sin(y * .69 + .4);
  const TS_BLD = [ // buildings (tiles, inclusive): the whole footprint is solid and everything is drawn inside it
    { k: 'gate', x0: 18, y0: 67, x1: 29, y1: 71, name: '少林寺' },
    { k: 'hall', x0: 17, y0: 46, x1: 30, y1: 51, name: '天王殿', bays: 5 },
    { k: 'tower', x0: 13, y0: 35, x1: 16, y1: 39, name: '钟楼', bell: true },
    { k: 'tower', x0: 31, y0: 35, x1: 34, y1: 39, name: '鼓楼' },
    { k: 'hall', x0: 15, y0: 25, x1: 32, y1: 31, name: '大雄宝殿', dbl: true, bays: 7 },
    { k: 'hall', x0: 12, y0: 7, x1: 15, y1: 11, name: '藏经阁', two: true, bays: 3 },
    { k: 'hall', x0: 32, y0: 7, x1: 35, y1: 11, name: '方丈', bays: 3 },
    { k: 'hall', x0: 14, y0: 2, x1: 33, y1: 6, name: '千佛殿', dbl: true, bays: 9 }
  ];
  const TS_ROCKS = [[7, 84], [16, 85], [31, 85], [41, 84], [3, 77], [13, 76], [35, 77], [43, 75], [40, 73], [7, 73]];
  const TS_PINES = [[3, 85], [44, 85], [3, 79], [44, 79], [12, 86], [36, 86], [44, 72], [3, 70], [44, 14], [4, 25]];
  const TS_CYP = [[17, 56], [30, 56], [17, 64], [30, 64], [13, 44], [34, 44]], TS_GINKGO = [19, 34];
  const TS_PAG = [[39, 16], [43, 18], [41, 22], [38, 27], [44, 29], [40, 33], [43, 37], [38, 47], [42, 49], [40, 55], [44, 58], [38, 63], [42, 66]];
  const TS_SIGNS = [ // wooden signposts: [x, y (tiles), which way, what it says] ('x' = not this way)
    ['sign', 27.4, 84.8, 0, 'u', 'Templo'],
    ['sign', 4.2, 76.6, 0, 'u', 'Entrenamiento'], ['sign', 43.4, 76.8, 0, 'u', 'Pagodas'],
    ['sign', 16.3, 52.9, 0, 'u', 'Maestro'], ['sign', 31.7, 52.9, 0, 'u', 'Maestro'], ['sign', 14.3, 33.4, 0, 'u', 'Maestro'], ['sign', 33.7, 33.4, 0, 'u', 'Maestro'], ['sign', 17.5, 23.9, 0, 'r', 'Puerta de luna'], ['sign', 30.5, 23.9, 0, 'l', 'Puerta de luna']
  ];
  const TS_PROPS = [ // [kind, x, y, solid]: solid ones sit on a tile (x, y = the tile); the others float (x, y = their middle, in tiles)
    ['dummy', 4, 30], ['dummy', 4, 34], ['dummy', 4, 38], ['sandbag', 8, 30], ['rack', 10, 27], ['rack', 10, 48], ['rack', 10, 53], ['stonelock', 7.3, 50.7, 0], ['stonelock', 5.1, 52.5, 0], ['bricks', 7.3, 57.3, 0], ['bricks', 4.5, 56.4, 0], ['jar', 3, 61], ['jar', 9, 64], ['bench', 6, 67],
    ['post', 5.5, 42.6, 0], ['post', 6.7, 42.6, 0], ['post', 7.9, 42.6, 0], ['post', 5.5, 43.9, 0], ['post', 6.7, 43.9, 0], ['post', 7.9, 43.9, 0], ['post', 6.1, 45.2, 0], ['post', 7.3, 45.2, 0],
    ['lantern', 16, 74], ['lantern', 31, 74], ['banner', 15, 77], ['banner', 32, 77], ['jar', 11, 75],
    ['stele', 14, 54], ['stele', 14, 57], ['stele', 14, 60], ['stele', 14, 63], ['stele', 33, 54], ['stele', 33, 57], ['stele', 33, 60], ['stele', 33, 63], ['table', 24, 57.7, 0], ['bamboo', 12, 66], ['bamboo', 35, 66], ['jar', 12, 52], ['jar', 35, 52],
    ['lantern', 20, 44], ['lantern', 28, 44], ['lantern', 20, 33], ['lantern', 28, 33], ['bonsai', 18, 40], ['bonsai', 30, 40], ['rack', 35, 33], ['bucket', 13.6, 42.5, 0], ['bench', 33, 43],
    ['lantern', 17, 8], ['lantern', 30, 8], ['lantern', 13, 19], ['lantern', 34, 19], ['rack', 13, 12], ['rack', 34, 12], ['table', 24, 7.75, 0], ['banner', 12, 20], ['banner', 35, 20]
  ].concat(TS_PAG.map(([x, y]) => ['pagoda', x, y]), TS_PINES.map(([x, y]) => ['pine', x, y]), TS_CYP.map(([x, y]) => ['cyp', x, y]), [['ginkgo', TS_GINKGO[0], TS_GINKGO[1]], ['lion', 19, 73], ['lion', 28, 73], ['ding', 23, 59], ['cauldron', 23, 40]], TS_SIGNS).concat(TS_BLD.filter(B => B.k === 'hall' && B.y1 > 12).flatMap(B => [['redlamp', B.x0 + 1.3, B.y1 + 1.02, 0], ['redlamp', B.x1 - .3, B.y1 + 1.02, 0]])).concat([['redlamp', 19.4, 72.02, 0], ['redlamp', 28.6, 72.02, 0]]);
  const TS_AMB = [ // the monks going about their day: [what, x, y, facing, path]
    ['dummy', 5.45, 30.75, -1], ['dummy', 5.45, 34.75, -1], ['dummy', 5.45, 38.75, -1], ['sandbag', 7.1, 30.9, 1], ['posts', 5.5, 42.6, -1], ['posts', 7.3, 45.2, 1], ['finger', 8.7, 38.3, 1], ['lock', 6.3, 50.9, 1], ['bricks', 8.35, 57.4, -1], ['kick', 4.4, 63.6, 1], ['kick', 6.9, 63.6, 1], ['water', 3.4, 60, 1, { y0: 46, y1: 69 }],
    ['sweep', 22, 76.4, 1, { x0: 17, x1: 30 }],
    ['mabu', 19, 55, 1], ['mabu', 21, 55, 1], ['mabu', 27, 55, -1], ['mabu', 29, 55, -1], ['mabu', 19, 58.4, 1], ['mabu', 21, 58.4, 1], ['mabu', 27, 58.4, -1], ['mabu', 29, 58.4, -1],
    ['incense', 21.9, 61, 1], ['sweep', 20, 65.4, 1, { x0: 16, x1: 31 }], ['spar', 27.8, 52.7, -1],
    ['bell', 14.9, 40.7, 1], ['drum', 32.6, 40.7, -1], ['staff', 18.6, 43.2, 1], ['spear', 29.4, 43.2, -1], ['meditate', 21.2, 37.3, 1], ['meditate', 26.8, 37.3, -1], ['poke', 20.25, 34.75, -1],
    ['sweep', 13.4, 28, 1, { y0: 24, y1: 33 }], ['sweep', 40.5, 36, 1, { y0: 30, y1: 45 }], ['meditate', 43.6, 39.7, -1], ['incense', 39.75, 27.9, -1],
    ['kneel', 13.5, 14.6, 1], ['kneel', 13.5, 16.6, 1], ['kneel', 13.5, 18.6, 1], ['kneel', 34.5, 14.6, -1], ['kneel', 34.5, 16.6, -1], ['kneel', 34.5, 18.6, -1], ['kneel', 19, 9.4, 1], ['kneel', 29, 9.4, -1], ['mini', 15.6, 12.7, 1]
  ];
  const TS_MX = TS_AX * 32, TS_MY = 13 * 32; // where the master sits
  const TS_ARENA = [12.6, 7.4, 35.4, 20.6]; // the master's courtyard (tiles)
  const TS_GRID = (() => {
    const g = []; for (let y = 0; y < TS_R; y++) { const row = []; for (let x = 0; x < TS_C; x++) row.push(x < tsEL(y) || x + 1 > tsER(y) || y >= TS_R - 1 || y === 0 ? '#' : '.'); g.push(row); }
    const box = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (g[y] && x >= 0 && x < TS_C) g[y][x] = ch || '#'; };
    box(0, 0, 10, 23); box(37, 0, 47, 11); // the crags behind the temple
    box(11, 1, 11, 71); box(36, 1, 36, 71); box(11, 1, 36, 1); box(11, 70, 36, 71); // the outer walls
    for (let y = 58; y <= 60; y++) g[y][11] = '.'; for (let y = 40; y <= 42; y++) g[y][36] = '.'; // side moon gates
    box(12, 21, 35, 22); for (let x = 22; x <= 25; x++) { g[21][x] = '.'; g[22][x] = '.'; } // the inner wall and its moon gate
    for (const B of TS_BLD) box(B.x0, B.y0, B.x1, B.y1);
    for (let y = 67; y <= 71; y++) for (let x = 22; x <= 25; x++) g[y][x] = '.'; // the passage through the gate
    for (let x = 0; x < TS_C; x++) if (x < 21 || x > 26) for (let y = 80; y <= 82; y++) g[y][x] = '#'; // the two ridges of rock below
    for (const [x, y] of TS_ROCKS) g[y][x] = '#'; for (const [x, y] of TS_PINES.concat(TS_CYP, [TS_GINKGO])) g[y][x] = 'T';
    g[73][19] = 'T'; g[73][28] = 'T'; // the stone lions
    box(23, 59, 24, 60, 'T'); box(23, 40, 24, 41, 'T'); // the tripod and the great incense burner
    for (const P of TS_PROPS) if (P[3] !== 0) g[P[2]][P[1]] = 'T';
    return g.map(r => r.join(''));
  })();

  // ---------- painting the summit (once) ----------
  function tsRgb(c, d) { return `rgb(${Math.max(0, Math.min(255, c[0] + (d || 0))) | 0},${Math.max(0, Math.min(255, c[1] + (d || 0))) | 0},${Math.max(0, Math.min(255, c[2] + (d || 0))) | 0})`; }
  let tsTex = null;
  function tsTexture() { // a small tile of grain (granite speckle) laid over the rock and the stone
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), im = g.createImageData(128, 128), p = im.data;
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const n = hash(x, y), m = hash(x >> 2, y >> 2) * .5 + hash(x >> 4, (y >> 4) + 9) * .5, v = 200 + m * 40 + (n > .93 ? -60 : n < .05 ? 30 : 0) + (n - .5) * 18; const i = (y * 128 + x) * 4; p[i] = p[i + 1] = p[i + 2] = Math.max(0, Math.min(255, v)); p[i + 3] = 255; }
    g.putImageData(im, 0, 0); return c;
  }
  function tsGrain(m, x, y, w, h, a) { if (!tsTex) tsTex = tsTexture(); m.save(); m.globalCompositeOperation = 'multiply'; m.globalAlpha = a; m.fillStyle = m.createPattern(tsTex, 'repeat'); m.fillRect(x, y, w, h); m.restore(); }
  function tsBoulder(m, x, y, r, seed, base) { // a granite boulder: a lumpy outline lit from the upper left, a lit facet, cracks, lichen and a little moss
    base = base || [126, 120, 110]; const P = []; for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283, k = .78 + hash(seed, i) * .32; P.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k * .74]); }
    m.fillStyle = 'rgba(30,26,22,.3)'; m.beginPath(); m.ellipse(x + r * .18, y + r * .58, r * 1.05, r * .36, 0, 0, 7); m.fill();
    const g = m.createLinearGradient(x - r, y - r, x + r * .8, y + r * .8); g.addColorStop(0, tsRgb(base, 36)); g.addColorStop(.5, tsRgb(base)); g.addColorStop(1, tsRgb(base, -42));
    m.fillStyle = g; m.beginPath(); P.forEach(([px, py], i) => i ? m.lineTo(px, py) : m.moveTo(px, py)); m.closePath(); m.fill(); m.strokeStyle = 'rgba(38,34,30,.6)'; m.lineWidth = 1.1; m.stroke();
    m.fillStyle = 'rgba(255,250,236,.15)'; m.beginPath(); m.moveTo(P[6][0], P[6][1]); m.lineTo(P[7][0], P[7][1]); m.lineTo(P[8][0], P[8][1]); m.lineTo(x + r * .12, y - r * .08); m.closePath(); m.fill();
    m.strokeStyle = 'rgba(30,26,22,.5)'; m.lineWidth = .9; for (let k = 0; k < 2; k++) { let cx = x + (hash(seed, k + 20) - .5) * r, cy = y + (hash(k + 20, seed) - .5) * r * .5; m.beginPath(); m.moveTo(cx, cy); for (let s = 0; s < 4; s++) { cx += (hash(seed + s, k) - .3) * r * .3; cy += (hash(k, seed + s) - .5) * r * .25; m.lineTo(cx, cy); } m.stroke(); }
    for (let k = 0; k < 6; k++) { const a = hash(seed, k + 40) * 6.283, d = hash(k + 40, seed) * r * .7; m.fillStyle = k % 3 ? 'rgba(196,190,120,.55)' : 'rgba(210,140,70,.45)'; m.beginPath(); m.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .7, 1.2 + hash(k, seed + 3) * 2.2, 0, 7); m.fill(); }
    m.fillStyle = 'rgba(88,112,64,.5)'; m.beginPath(); m.ellipse(x - r * .25, y - r * .48, r * .35, r * .12, -.2, 0, 7); m.fill();
  }
  function tsTuft(m, x, y, s, dry) { m.strokeStyle = dry ? 'rgba(150,140,90,.85)' : 'rgba(92,118,66,.85)'; m.lineWidth = 1; m.beginPath(); for (let k = -2; k <= 2; k++) { m.moveTo(x + k * 1.4 * s, y); m.quadraticCurveTo(x + k * 1.6 * s, y - 4 * s, x + k * 2.6 * s, y - (6 + Math.abs(k)) * s * (k ? .8 : 1)); } m.stroke(); }
  function tsSteps(m, x0, x1, y0, y1, n) { // stone steps cut into the rock: each a slab with a lit tread and a dark riser
    const h = (y1 - y0) / n; for (let i = 0; i < n; i++) { const y = y0 + i * h, inset = hash(i, x0) * 4; m.fillStyle = '#8a8478'; m.fillRect(x0 + inset, y, x1 - x0 - inset * 2, h); m.fillStyle = '#a8a294'; m.fillRect(x0 + inset, y, x1 - x0 - inset * 2, h * .45); m.fillStyle = 'rgba(30,26,22,.4)'; m.fillRect(x0 + inset, y + h - 2, x1 - x0 - inset * 2, 2); m.strokeStyle = 'rgba(40,36,30,.35)'; m.lineWidth = .8; for (let x = x0 + 18 + hash(i, 3) * 20; x < x1 - 10; x += 26 + hash(i, x) * 20) { m.beginPath(); m.moveTo(x, y); m.lineTo(x + 1, y + h - 2); m.stroke(); } }
    tsGrain(m, x0, y0, x1 - x0, y1 - y0, .35);
  }
  function tsBricks(m, x0, y0, x1, y1, col, bw, bh) { // grey-blue temple bricks in running bond, each a little different, moss in some joints
    m.fillStyle = tsRgb(col, -38); m.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let y = y0, r = 0; y < y1; y += bh, r++) for (let x = x0 - (r % 2) * bw / 2; x < x1; x += bw) { const v = (hash(x | 0, y | 0) - .5) * 22, xa = Math.max(x0, x), xb = Math.min(x1, x + bw - 1); if (xb <= xa) continue; m.fillStyle = tsRgb(col, v); m.fillRect(xa, y, xb - xa, bh - 1); if (hash(y | 0, x | 0) > .96) { m.fillStyle = 'rgba(90,110,60,.5)'; m.fillRect(xa, y + bh - 2, xb - xa, 1.6); } if (hash(x | 0 + 3, y | 0) > .97) { m.fillStyle = 'rgba(0,0,0,.12)'; m.fillRect(xa + 2, y + 1, (xb - xa) * .5, bh - 3); } }
  }
  function tsSlabs(m, x0, y0, x1, y1, col, sw, sh) { // big granite slabs, worn smooth in the middle
    for (let y = y0, r = 0; y < y1; y += sh, r++) for (let x = x0 - (r % 2) * sw * .4; x < x1; x += sw) { const xa = Math.max(x0, x), xb = Math.min(x1, x + sw), v = (hash(x | 0, y | 0) - .5) * 18; if (xb <= xa) continue; m.fillStyle = tsRgb(col, v); m.fillRect(xa, y, xb - xa, Math.min(sh, y1 - y)); m.fillStyle = 'rgba(255,255,255,.07)'; m.fillRect(xa + 2, y + 2, xb - xa - 4, 2); m.strokeStyle = 'rgba(40,38,34,.45)'; m.lineWidth = 1; m.strokeRect(xa + .5, y + .5, xb - xa - 1, Math.min(sh, y1 - y) - 1); if (hash(y | 0, x | 0) > .8) { m.strokeStyle = 'rgba(40,36,32,.35)'; m.beginPath(); m.moveTo(xa + (xb - xa) * hash(x | 0, 7), y + 1); m.lineTo(xa + (xb - xa) * hash(x | 0, 8), y + sh * .6); m.lineTo(xa + (xb - xa) * hash(x | 0, 9), y + sh - 1); m.stroke(); } }
    tsGrain(m, x0, y0, x1 - x0, y1 - y0, .3);
  }
  function tsCoping(m, x0, y0, x1, y1, vert) { // the grey tiled cap of a wall: a ridge and rows of half-round tiles
    m.fillStyle = '#4e5552'; m.fillRect(x0, y0, x1 - x0, y1 - y0); m.fillStyle = '#6a726e';
    if (vert) { for (let y = y0; y < y1; y += 5) { m.fillRect(x0 + 1, y, (x1 - x0) / 2 - 3, 3.4); m.fillRect((x0 + x1) / 2 + 2, y, (x1 - x0) / 2 - 3, 3.4); } m.fillStyle = '#3a403e'; m.fillRect((x0 + x1) / 2 - 2.5, y0, 5, y1 - y0); m.fillStyle = '#7c8480'; m.fillRect((x0 + x1) / 2 - 1, y0, 1.4, y1 - y0); }
    else { for (let x = x0; x < x1; x += 5) m.fillRect(x, y0 + 1, 3.4, y1 - y0 - 4); m.fillStyle = '#3a403e'; m.fillRect(x0, y0, x1 - x0, 3); m.fillStyle = '#2e3432'; for (let x = x0 + 2; x < x1; x += 5) { m.beginPath(); m.arc(x, y1 - 1.5, 1.6, 0, 7); m.fill(); } }
  }
  function tsWallFace(m, x0, y0, x1, y1) { // the red plaster of a temple wall on a grey stone plinth, streaked by rain
    const g = m.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#7e2a1e'); g.addColorStop(1, '#9a3a26'); m.fillStyle = g; m.fillRect(x0, y0, x1 - x0, y1 - y0);
    m.fillStyle = '#7a776e'; m.fillRect(x0, y1 - 6, x1 - x0, 6); m.strokeStyle = 'rgba(40,36,30,.5)'; m.lineWidth = .8; for (let x = x0; x < x1; x += 22) { m.beginPath(); m.moveTo(x, y1 - 6); m.lineTo(x, y1); m.stroke(); }
    m.fillStyle = 'rgba(40,10,6,.18)'; for (let x = x0 + 4; x < x1; x += 9 + hash(x, y0) * 14) m.fillRect(x, y0, 1.6 + hash(y0, x) * 2, (y1 - y0 - 6) * (.3 + hash(x, 5) * .6));
    m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(x0, y0, x1 - x0, 3);
  }
  function tsRoof(m, xl, xr, yt, yb, o) { // a hip-and-gable roof of grey tiles: curved eaves turned up at the corners, rows of tiles, a ridge with dragon-head ornaments
    const w = xr - xl, inset = w * (o.inset || .16), ov = o.ov === undefined ? 10 : o.ov, lift = o.lift || 7;
    const shape = () => { m.beginPath(); m.moveTo(xl + inset, yt + 4); m.lineTo(xr - inset, yt + 4); m.quadraticCurveTo(xr + ov * .4, yb - (yb - yt) * .45, xr + ov, yb - lift); m.quadraticCurveTo(xr + ov * .3, yb + 1, xr - 14, yb + 2); m.lineTo(xl + 14, yb + 2); m.quadraticCurveTo(xl - ov * .3, yb + 1, xl - ov, yb - lift); m.quadraticCurveTo(xl - ov * .4, yb - (yb - yt) * .45, xl + inset, yt + 4); m.closePath(); };
    m.fillStyle = 'rgba(20,18,16,.35)'; m.save(); m.translate(3, 5); shape(); m.fill(); m.restore();
    const g = m.createLinearGradient(0, yt, 0, yb); g.addColorStop(0, o.dark || '#3e4644'); g.addColorStop(.6, o.col || '#5c6664'); g.addColorStop(1, o.lite || '#6e7876'); m.fillStyle = g; shape(); m.fill();
    m.save(); shape(); m.clip(); m.strokeStyle = 'rgba(30,34,32,.55)'; m.lineWidth = 1.2; const n = Math.round(w / 6); for (let i = 0; i <= n; i++) { const k = i / n, xt = xl + inset + (w - inset * 2) * k, xb = xl - ov * .7 + (w + ov * 1.4) * k; m.beginPath(); m.moveTo(xt, yt + 4); m.quadraticCurveTo(xt + (xb - xt) * .4, yt + (yb - yt) * .7, xb, yb + 2); m.stroke(); }
    m.strokeStyle = 'rgba(200,210,206,.16)'; m.lineWidth = 1; for (let i = 0; i <= n; i++) { const k = (i + .5) / n, xt = xl + inset + (w - inset * 2) * k, xb = xl - ov * .7 + (w + ov * 1.4) * k; m.beginPath(); m.moveTo(xt, yt + 5); m.quadraticCurveTo(xt + (xb - xt) * .4, yt + (yb - yt) * .7, xb, yb + 1); m.stroke(); }
    for (let k = 0; k < w * .08; k++) { m.fillStyle = 'rgba(110,130,80,.35)'; m.beginPath(); m.ellipse(xl + hash(k, xl | 0) * w, yt + 8 + hash(xl | 0, k) * (yb - yt - 12), 3 + hash(k, 3) * 4, 1.4, 0, 0, 7); m.fill(); } // moss and lichen on the tiles
    m.restore();
    m.fillStyle = '#2a302e'; m.beginPath(); m.moveTo(xl + 14, yb + 2); m.lineTo(xr - 14, yb + 2); m.lineTo(xr - 14, yb + 4); m.lineTo(xl + 14, yb + 4); m.fill(); m.fillStyle = '#4a5250'; for (let x = xl + 16; x < xr - 14; x += 6) { m.beginPath(); m.arc(x, yb + 3, 2, 0, 7); m.fill(); } // round tile ends along the eave
    if (o.gable !== false) for (const sd of [-1, 1]) { const ex = sd < 0 ? xl + inset : xr - inset; m.fillStyle = '#6e3a28'; m.beginPath(); m.moveTo(ex, yt + 4); m.lineTo(ex - sd * 2, yt + 4 + (yb - yt) * .34); m.lineTo(ex + sd * w * .08, yt + 4 + (yb - yt) * .34); m.closePath(); m.fill(); m.fillStyle = '#c8a050'; m.beginPath(); m.arc(ex + sd * w * .02, yt + 4 + (yb - yt) * .22, 1.6, 0, 7); m.fill(); }
    m.fillStyle = '#2e3432'; m.fillRect(xl + inset - 4, yt, w - inset * 2 + 8, 7); m.fillStyle = '#4a5250'; m.fillRect(xl + inset - 4, yt, w - inset * 2 + 8, 2); // the ridge
    for (const sd of [-1, 1]) { const ex = sd < 0 ? xl + inset - 4 : xr - inset + 4; m.fillStyle = '#2a302e'; m.beginPath(); m.moveTo(ex, yt + 7); m.lineTo(ex, yt - 6); m.quadraticCurveTo(ex - sd * 1, yt - 13, ex - sd * 7, yt - 11); m.quadraticCurveTo(ex - sd * 9, yt - 7, ex - sd * 5, yt - 6); m.quadraticCurveTo(ex - sd * 4, yt - 2, ex - sd * 7, yt + 7); m.closePath(); m.fill(); m.fillStyle = '#c8a050'; m.beginPath(); m.arc(ex - sd * 5, yt - 9, .9, 0, 7); m.fill(); } // the dragon heads (chiwen) swallowing the ridge
    if (w > 200) { const cx = (xl + xr) / 2; m.fillStyle = '#2a302e'; m.beginPath(); m.moveTo(cx - 6, yt); m.lineTo(cx - 3, yt - 8); m.lineTo(cx + 3, yt - 8); m.lineTo(cx + 6, yt); m.fill(); m.fillStyle = '#b89040'; m.beginPath(); m.arc(cx, yt - 10, 3, 0, 7); m.fill(); }
    for (const sd of [-1, 1]) { const ex = sd < 0 ? xl - ov : xr + ov; m.strokeStyle = '#2a2420'; m.lineWidth = .8; m.beginPath(); m.moveTo(ex, yb - lift); m.lineTo(ex, yb - lift + 6); m.stroke(); m.fillStyle = '#5a4a2a'; m.beginPath(); m.moveTo(ex - 2, yb - lift + 6); m.lineTo(ex + 2, yb - lift + 6); m.lineTo(ex + 1.4, yb - lift + 10); m.lineTo(ex - 1.4, yb - lift + 10); m.fill(); } // a little bronze wind-bell at each corner
  }
  function tsPlaque(m, cx, cy, txt, w, h) { m.fillStyle = '#1c2430'; m.fillRect(cx - w / 2 - 2, cy - h / 2 - 2, w + 4, h + 4); m.fillStyle = '#c8a24a'; m.fillRect(cx - w / 2 - 1, cy - h / 2 - 1, w + 2, h + 2); m.fillStyle = '#1e2a3c'; m.fillRect(cx - w / 2 + 1, cy - h / 2 + 1, w - 2, h - 2); m.fillStyle = '#e8c868'; m.font = `bold ${Math.round(h * .66)}px 'Noto Serif SC', 'Songti SC', serif`; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(txt, cx, cy + 1); }
  function tsBrackets(m, x0, x1, y, h) { m.fillStyle = '#26403e'; m.fillRect(x0, y, x1 - x0, h); for (let x = x0 + 4; x < x1 - 4; x += 12) { m.fillStyle = '#3a7a72'; m.fillRect(x, y + 2, 8, h - 5); m.fillStyle = '#c8a24a'; m.fillRect(x + 2, y + 1, 4, 2); m.fillRect(x + 1, y + h - 4, 6, 2); m.fillStyle = '#1e5a8a'; m.fillRect(x + 3, y + 4, 2, h - 9); } m.fillStyle = '#c8a24a'; m.fillRect(x0, y + h - 1.5, x1 - x0, 1.5); }
  function tsFacade(m, x0, x1, yt, yb, bays, open) { // red pillars, lattice doors in the middle bays, lattice windows at the sides, a raised sill
    m.fillStyle = '#3a1a14'; m.fillRect(x0, yt, x1 - x0, yb - yt); const bw = (x1 - x0) / bays;
    for (let i = 0; i < bays; i++) { const bx = x0 + i * bw, mid = Math.abs(i - (bays - 1) / 2) <= (bays > 3 ? 1 : 0); if (open && i === (bays - 1) / 2) continue;
      m.fillStyle = mid ? '#6a2a1c' : '#5a2418'; m.fillRect(bx + 3, yt + 2, bw - 6, yb - yt - 2); m.strokeStyle = 'rgba(210,170,90,.55)'; m.lineWidth = .8;
      const ly0 = yt + 4, ly1 = mid ? yb - (yb - yt) * .32 : yb - (yb - yt) * .45; for (let x = bx + 6; x < bx + bw - 4; x += 4) { m.beginPath(); m.moveTo(x, ly0); m.lineTo(x, ly1); m.stroke(); } for (let y = ly0; y < ly1; y += 4) { m.beginPath(); m.moveTo(bx + 5, y); m.lineTo(bx + bw - 5, y); m.stroke(); }
      m.fillStyle = '#4a1e14'; m.fillRect(bx + 4, ly1 + 1, bw - 8, yb - ly1 - 3); if (mid) { m.fillStyle = '#c8a24a'; m.fillRect(bx + bw / 2 - .6, ly0, 1.2, yb - ly0 - 2); m.beginPath(); m.arc(bx + bw / 2 - 3, (ly0 + yb) / 2, 1.2, 0, 7); m.arc(bx + bw / 2 + 3, (ly0 + yb) / 2, 1.2, 0, 7); m.fill(); } }
    for (let i = 0; i <= bays; i++) { const px = x0 + i * bw; const g = m.createLinearGradient(px - 3, 0, px + 3, 0); g.addColorStop(0, '#8a2a1c'); g.addColorStop(.4, '#c04a30'); g.addColorStop(1, '#6a1e14'); m.fillStyle = g; m.fillRect(px - 3, yt, 6, yb - yt); m.fillStyle = '#8a8478'; m.fillRect(px - 4, yb - 3, 8, 3); }
    m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(x0, yt, x1 - x0, 4);
  }
  function tsPlatform(m, x0, x1, y0, y1, steps) { const g = m.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#b4ae9e'); g.addColorStop(1, '#8a8476'); m.fillStyle = g; m.fillRect(x0 - 4, y0, x1 - x0 + 8, y1 - y0); m.strokeStyle = 'rgba(40,36,30,.45)'; m.lineWidth = .8; for (let x = x0; x < x1; x += 24) { m.beginPath(); m.moveTo(x + (hash(x, y0) * 6), y0); m.lineTo(x + (hash(x, y0) * 6), y1); m.stroke(); } m.fillStyle = '#d0cab8'; m.fillRect(x0 - 4, y0, x1 - x0 + 8, 2);
    if (steps) { const cx = (x0 + x1) / 2, sw = steps; for (let i = 0; i < 3; i++) { const yy = y1 + i * 4; m.fillStyle = i % 2 ? '#9a9486' : '#aaa496'; m.fillRect(cx - sw / 2 - i * 3, yy, sw + i * 6, 4); m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(cx - sw / 2 - i * 3, yy + 3, sw + i * 6, 1); } m.fillStyle = '#9a9488'; m.fillRect(cx - sw / 2 - 12, y1, 6, 12); m.fillRect(cx + sw / 2 + 6, y1, 6, 12); } }
  function tsHallPaint(m, B) {
    const T = TILE, X0 = B.x0 * T, X1 = (B.x1 + 1) * T, Y0 = B.y0 * T, Y1 = (B.y1 + 1) * T, W = X1 - X0, H = Y1 - Y0, cx = (X0 + X1) / 2;
    m.fillStyle = 'rgba(30,26,22,.3)'; m.fillRect(X0 + 4, Y1 - 4, W, 8);
    if (B.k === 'tower') { // a two-storey tower: a brick base with an arched passage, a pavilion with a railing, a pyramid roof
      const by = Y0 + H * .52; tsPlatform(m, X0 + 6, X1 - 6, Y1 - 8, Y1, 0); tsBricks(m, X0 + 6, by, X1 - 6, Y1 - 8, [120, 122, 120], 10, 5); m.fillStyle = '#1a1614'; m.beginPath(); m.moveTo(cx - 10, Y1 - 8); m.lineTo(cx - 10, by + 18); m.arc(cx, by + 18, 10, Math.PI, 0); m.lineTo(cx + 10, Y1 - 8); m.fill(); m.strokeStyle = '#8a8478'; m.lineWidth = 2; m.beginPath(); m.arc(cx, by + 18, 11, Math.PI, 0); m.stroke();
      const py0 = Y0 + H * .3; tsFacade(m, X0 + 10, X1 - 10, py0, by, 3, false); m.fillStyle = '#1e1410'; m.fillRect(cx - 14, py0 + 4, 28, by - py0 - 8);
      if (B.bell) { m.fillStyle = '#5a4a2a'; m.beginPath(); m.moveTo(cx - 5, py0 + 6); m.lineTo(cx + 5, py0 + 6); m.quadraticCurveTo(cx + 7, by - 12, cx + 11, by - 6); m.lineTo(cx - 11, by - 6); m.quadraticCurveTo(cx - 7, by - 12, cx - 5, py0 + 6); m.fill(); m.strokeStyle = '#8a7a4a'; m.lineWidth = 1; m.beginPath(); m.moveTo(cx - 8, by - 14); m.lineTo(cx + 8, by - 14); m.stroke(); }
      else { m.fillStyle = '#8a2418'; m.beginPath(); m.ellipse(cx, by - 14, 11, 9, 0, 0, 7); m.fill(); m.fillStyle = '#d8c8a0'; m.beginPath(); m.ellipse(cx, by - 14, 7, 6, 0, 0, 7); m.fill(); m.fillStyle = '#c8a050'; for (let a = 0; a < 6.28; a += .55) { m.beginPath(); m.arc(cx + Math.cos(a) * 9.5, by - 14 + Math.sin(a) * 7.8, .8, 0, 7); m.fill(); } }
      m.fillStyle = '#6a2a1c'; m.fillRect(X0 + 8, by - 6, W - 16, 3); for (let x = X0 + 10; x < X1 - 8; x += 5) m.fillRect(x, by - 6, 1.6, 6); // the railing
      tsBrackets(m, X0 + 8, X1 - 8, py0 - 8, 8); tsRoof(m, X0 + 4, X1 - 4, Y0 + 6, py0 - 8, { inset: .42, gable: false, ov: 9, lift: 8 }); m.fillStyle = '#b89040'; m.beginPath(); m.arc(cx, Y0 + 4, 3, 0, 7); m.fill(); m.fillRect(cx - .8, Y0 + 4, 1.6, 6);
      tsPlaque(m, cx, py0 - 2, B.name, 26, 11); return; }
    const pl = 10, fh = Math.min(46, H * .36), Fb = Y1 - pl, Ft = Fb - fh;
    tsPlatform(m, X0 + 4, X1 - 4, Fb, Y1, B.k === 'gate' ? 0 : Math.min(70, W * .22));
    if (B.k === 'gate') { // the main gate: red walls with a passage in the middle, red doors with rows of gold studs, the emperor's black plaque
      tsFacade(m, X0 + 8, X1 - 8, Ft, Fb, 5, true); const px0 = 22 * T, px1 = 26 * T; m.fillStyle = '#2a201a'; m.fillRect(px0, Ft, px1 - px0, Fb - Ft); m.fillStyle = '#a49e90'; m.fillRect(px0, Fb - 2, px1 - px0, Y1 - Fb + 2);
      for (const sd of [-1, 1]) { const dx = sd < 0 ? px0 + 2 : px1 - 16; m.fillStyle = '#8a2216'; m.fillRect(dx, Ft + 4, 14, Fb - Ft - 6); m.fillStyle = '#d8b050'; for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) { m.beginPath(); m.arc(dx + 3 + q * 4, Ft + 8 + r * (Fb - Ft - 14) / 5, 1, 0, 7); m.fill(); } m.fillStyle = '#c8a050'; m.beginPath(); m.arc(dx + (sd < 0 ? 12 : 2), (Ft + Fb) / 2, 2, 0, 7); m.fill(); }
      for (let x = px0; x < px1; x += 16) { m.fillStyle = 'rgba(255,255,255,.06)'; m.fillRect(x, Fb, 15, Y1 - Fb); }
      tsBrackets(m, X0 + 6, X1 - 6, Ft - 10, 10); tsRoof(m, X0, X1, Y0 + 8, Ft - 10, { ov: 14, lift: 9 }); tsPlaque(m, cx, Ft + 9, B.name, 50, 16); return; }
    tsFacade(m, X0 + 8, X1 - 8, Ft, Fb, B.bays || 5, false);
    let ry = Ft - 10; tsBrackets(m, X0 + 6, X1 - 6, ry, 10);
    if (B.two) { const uy = Y0 + (Ft - Y0) * .48; tsRoof(m, X0 + 2, X1 - 2, uy + 4, ry, { inset: .02, gable: false, ov: 8, lift: 5 }); m.fillStyle = '#6a2a1c'; m.fillRect(X0 + 8, uy, W - 16, 3); tsFacade(m, X0 + 12, X1 - 12, Y0 + (Ft - Y0) * .3, uy, 3, false); for (let x = X0 + 10; x < X1 - 8; x += 4) m.fillRect(x, uy - 5, 1.4, 5); ry = Y0 + (Ft - Y0) * .3 - 2; tsBrackets(m, X0 + 8, X1 - 8, ry - 6, 6); ry -= 6; }
    if (B.dbl) { const sk = 16; tsRoof(m, X0 - 2, X1 + 2, ry - sk, ry, { inset: .01, gable: false, ov: 12, lift: 6 }); ry -= sk + 2; tsFacade(m, X0 + 20, X1 - 20, ry - 12, ry, B.bays + 2, false); tsBrackets(m, X0 + 16, X1 - 16, ry - 20, 8); ry -= 20; }
    tsRoof(m, X0 + 2, X1 - 2, Y0 + 8, ry, { ov: 13, lift: 9 });
    tsPlaque(m, cx, B.dbl ? ry + 14 : Ft - 4, B.name, Math.min(82, 16 + B.name.length * 15), 15);
  }
  function tsCrag(m, x, yb, w, h, seed) { // a pinnacle of stratified rock behind the temple, lit from the left, with ledges and little pines
    const P = [[x - w / 2, yb]]; const n = 9; for (let i = 1; i < n; i++) { const k = i / n; P.push([x - w / 2 + w * .5 * k * .9 + (hash(seed, i) - .5) * w * .12, yb - h * Math.sin(k * Math.PI / 2) * (.9 + hash(i, seed) * .1)]); }
    P.push([x + (hash(seed, 30) - .5) * w * .2, yb - h]); for (let i = n - 1; i >= 1; i--) { const k = i / n; P.push([x + w / 2 - w * .5 * k * .9 + (hash(seed + 7, i) - .5) * w * .12, yb - h * Math.sin(k * Math.PI / 2) * (.88 + hash(i, seed + 7) * .1)]); } P.push([x + w / 2, yb]);
    const g = m.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#a8a090'); g.addColorStop(.45, '#8a8274'); g.addColorStop(1, '#5e584e'); m.fillStyle = g; m.beginPath(); P.forEach(([px, py], i) => i ? m.lineTo(px, py) : m.moveTo(px, py)); m.closePath(); m.fill();
    m.save(); m.clip(); m.strokeStyle = 'rgba(40,36,30,.45)'; m.lineWidth = 1.2; for (let y = yb - 8; y > yb - h; y -= 9 + hash(y | 0, seed) * 10) { m.beginPath(); m.moveTo(x - w, y); for (let xx = x - w; xx < x + w; xx += 12) m.lineTo(xx, y + Math.sin(xx * .05 + seed) * 2.5); m.stroke(); }
    m.fillStyle = 'rgba(255,250,236,.12)'; for (let y = yb - 14; y > yb - h; y -= 18 + hash(seed, y | 0) * 8) m.fillRect(x - w, y - 3, w * 2, 2.5);
    m.strokeStyle = 'rgba(30,26,22,.4)'; for (let k = 0; k < 6; k++) { const xx = x + (hash(seed, k + 50) - .5) * w * .8, y0 = yb - hash(k + 50, seed) * h; m.beginPath(); m.moveTo(xx, y0); m.lineTo(xx + (hash(k, 9) - .5) * 4, y0 + 14 + hash(9, k) * 18); m.stroke(); }
    m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(x - w, yb - 14, w * 2, 14); m.restore();
    m.strokeStyle = 'rgba(30,26,22,.55)'; m.lineWidth = 1; m.beginPath(); P.forEach(([px, py], i) => i ? m.lineTo(px, py) : m.moveTo(px, py)); m.stroke();
    for (let k = 0; k < 3; k++) { const py = yb - h * (.3 + hash(seed, k + 70) * .55), px = x + (hash(k + 70, seed) - .5) * w * .5; tsPineDraw(m, px, py, .45 + hash(k, seed) * .2, seed + k, 0); }
  }
  function tsPaint(m) {
    const T = TILE, W = TS_C * T, H = TS_R * T;
    { const g = m.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e9eef3'); g.addColorStop(1, '#cdd8e2'); m.fillStyle = g; m.fillRect(0, 0, W, H); }
    for (let k = 0; k < 90; k++) { const x = hash(k, 1) * W, y = hash(1, k) * H, r = 40 + hash(k, 2) * 90, g = m.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); m.fillStyle = g; m.beginPath(); m.ellipse(x, y, r * 1.6, r * .6, 0, 0, 7); m.fill(); } // the sea of clouds far below
    const edge = () => { m.beginPath(); m.moveTo(tsEL(0) * T, 0); for (let y = 0; y <= TS_R - 1; y += .5) m.lineTo(tsEL(y) * T, y * T); m.lineTo(tsER(TS_R - 1) * T, (TS_R - 1) * T); for (let y = 95; y >= 0; y -= .5) m.lineTo(tsER(y) * T, y * T); m.closePath(); };
    m.fillStyle = 'rgba(40,36,32,.5)'; m.save(); m.translate(0, 14); edge(); m.fill(); m.restore(); // the shadow of the summit on the clouds
    for (let y = 0; y < TS_R; y += .5) for (const sd of [-1, 1]) { const ex = (sd < 0 ? tsEL(y) : tsER(y)) * T, d = 10 + hash(y * 2 | 0, sd + 5) * 26; const g = m.createLinearGradient(ex, 0, ex + sd * d, 0); g.addColorStop(0, '#5e574c'); g.addColorStop(1, 'rgba(94,87,76,0)'); m.fillStyle = g; m.fillRect(Math.min(ex, ex + sd * d), y * T, d, T * .5 + 1); } // the cliff faces dropping into the clouds
    { const g = m.createLinearGradient(0, (TS_R - 1) * T, 0, H); g.addColorStop(0, '#5e574c'); g.addColorStop(1, 'rgba(94,87,76,0)'); m.fillStyle = g; m.fillRect(tsEL(TS_R - 1) * T, (TS_R - 1) * T, (tsER(TS_R - 1) - tsEL(TS_R - 1)) * T, T); }
    m.fillStyle = '#8f887c'; edge(); m.fill(); tsGrain(m, 0, 0, W, H, .55);
    m.save(); edge(); m.clip();
    for (let k = 0; k < 1400; k++) { const x = hash(k, 11) * W, y = hash(11, k) * H, r = 6 + hash(k, 12) * 30; m.fillStyle = hash(k, 13) > .5 ? 'rgba(160,152,138,.25)' : 'rgba(96,90,80,.18)'; m.beginPath(); m.ellipse(x, y, r, r * .55, hash(k, 14) * 3, 0, 7); m.fill(); } // patches of lighter and darker rock
    m.strokeStyle = 'rgba(50,46,40,.35)'; m.lineWidth = 1; for (let k = 0; k < 260; k++) { let x = hash(k, 21) * W, y = hash(21, k) * H; m.beginPath(); m.moveTo(x, y); for (let s = 0; s < 5; s++) { x += (hash(k, s + 22) - .5) * 26; y += (hash(s + 22, k) - .3) * 14; m.lineTo(x, y); } m.stroke(); } // cracks in the bedrock
    for (let k = 0; k < 900; k++) { const x = hash(k, 31) * W, y = hash(31, k) * H; if (hash(k, 32) > .5) tsTuft(m, x, y, .8 + hash(k, 33) * .6, hash(k, 34) > .6); else { m.fillStyle = hash(k, 35) > .5 ? '#a49c8c' : '#6e685e'; m.beginPath(); m.ellipse(x, y, 1.5 + hash(k, 36) * 2.5, 1 + hash(k, 37) * 1.5, 0, 0, 7); m.fill(); } }
    m.restore();
    for (const sd of [-1, 1]) { m.strokeStyle = 'rgba(40,36,30,.55)'; m.lineWidth = 2; m.beginPath(); for (let y = 0; y <= TS_R - 1; y += .5) { const ex = (sd < 0 ? tsEL(y) : tsER(y)) * T; y ? m.lineTo(ex, y * T) : m.moveTo(ex, y * T); } m.stroke(); }
    // the last stretch of the climb: a worn trail up from the edge, a flight of steps through the ridge of boulders, the plaza
    m.strokeStyle = 'rgba(172,162,140,.55)'; m.lineWidth = 64; m.lineCap = 'round'; m.lineJoin = 'round'; m.beginPath(); m.moveTo(24 * T, 88 * T); m.quadraticCurveTo(21.5 * T, 85.5 * T, 24 * T, 83 * T); m.lineTo(24 * T, 71 * T); m.stroke();
    m.strokeStyle = 'rgba(120,112,98,.25)'; m.lineWidth = 32; m.stroke();
    for (let k = 0; k < 14; k++) { const x = (23 + (hash(k, 41) - .5) * 3 + (k < 7 ? -1 + Math.sin(k) : 0)) * T, y = (86.6 - k * .3) * T; m.fillStyle = '#a69e8e'; m.beginPath(); m.ellipse(x, y, 7 + hash(k, 42) * 6, 4 + hash(k, 43) * 3, hash(k, 44), 0, 7); m.fill(); m.strokeStyle = 'rgba(50,46,40,.4)'; m.lineWidth = .8; m.stroke(); } // stepping stones worn by pilgrims
    tsSteps(m, 22 * T - 30, 26 * T + 30, 86.6 * T, 88 * T, 3); tsSteps(m, 21 * T + 4, 27 * T - 4, 80 * T - 6, 83 * T + 4, 7);
    const ridge = (ya, xa, xb, seed) => { const bs = []; for (let x = xa; x < xb; x += 22 + hash(x | 0, seed) * 14) bs.push([x, ya + (hash(seed, x | 0) - .5) * 26, 28 + hash(x | 0, seed + 1) * 20]); bs.sort((a, b) => a[1] - b[1]); for (const [x, y, r] of bs) tsBoulder(m, x, y, r, (x | 0) + seed); };
    ridge(81.4 * T, 0, 21 * T - 12, 3); ridge(81.4 * T, 27 * T + 14, W, 4);
    for (const [x, y] of TS_ROCKS) tsBoulder(m, (x + .5) * T, (y + .5) * T, 20 + hash(x, y) * 8, x * 7 + y);
    { const x0 = 2.4 * T, x1 = 10.9 * T, y0 = 25.5 * T, y1 = 69.5 * T; m.fillStyle = '#a8946e'; m.beginPath(); m.roundRect(x0, y0, x1 - x0, y1 - y0, 40); m.fill(); tsGrain(m, x0, y0, x1 - x0, y1 - y0, .5); m.strokeStyle = 'rgba(120,100,70,.35)'; m.lineWidth = 1; for (let y = y0 + 8; y < y1 - 8; y += 5) { m.beginPath(); m.moveTo(x0 + 10, y); for (let x = x0 + 10; x < x1 - 10; x += 20) m.lineTo(x, y + Math.sin(x * .05 + y) * 1.2); m.stroke(); } for (let k = 0; k < 160; k++) { const x = x0 + 14 + hash(k, 71) * (x1 - x0 - 28), y = y0 + 14 + hash(71, k) * (y1 - y0 - 28); m.fillStyle = 'rgba(90,70,46,.35)'; m.beginPath(); m.ellipse(x, y, 2.6, 1.3, hash(k, 72) * 3, 0, 7); m.fill(); } m.strokeStyle = 'rgba(80,64,40,.5)'; m.lineWidth = 2; m.beginPath(); m.roundRect(x0, y0, x1 - x0, y1 - y0, 40); m.stroke(); } // the training yard: packed, raked earth, full of footprints
    for (let k = 0; k < 220; k++) { const x = (37.2 + hash(k, 73) * 8.6) * T, y = (12.5 + hash(73, k) * 56) * T; if (x > tsER(y / T) * T - 12) continue; if (hash(k, 74) > .45) tsTuft(m, x, y, 1.2, hash(k, 75) > .5); else { m.fillStyle = 'rgba(96,120,70,.35)'; m.beginPath(); m.ellipse(x, y, 10 + hash(k, 76) * 14, 5 + hash(k, 77) * 5, 0, 0, 7); m.fill(); } } // grass between the abbots' pagodas
    // the plaza in front of the gate, the axis inside the walls, the courtyards' brick
    tsSlabs(m, 14 * T, 72 * T, 34 * T, 79 * T, [168, 162, 150], 64, 32);
    tsBricks(m, 12 * T, 2 * T, 36 * T, 70 * T, [128, 132, 134], 16, 8);
    tsSlabs(m, 22 * T, 7 * T, 26 * T, 70 * T, [176, 170, 158], 64, 32);
    { const [ax0, ay0, ax1, ay1] = TS_ARENA; tsSlabs(m, 12 * T, 7 * T, 36 * T, 21 * T, [170, 164, 152], 48, 48); m.fillStyle = 'rgba(70,62,52,.32)'; for (let i = 0; i < 28; i++) { const x = (ax0 + 2 + (i % 7) * 2.6 + (Math.floor(i / 7) % 2) * 1.3) * T, y = (ay0 + 4.4 + Math.floor(i / 7) * 2.2) * T; if (Math.abs(x - TS_MX) < 50 && Math.abs(y - TS_MY) < 40) continue; m.beginPath(); m.ellipse(x, y, 9, 5, 0, 0, 7); m.fill(); m.fillStyle = 'rgba(255,255,255,.08)'; m.beginPath(); m.ellipse(x - 1, y - 2, 7, 2.4, 0, 0, 7); m.fill(); m.fillStyle = 'rgba(70,62,52,.32)'; } } // the hollows worn into the stone by centuries of stamping feet
    m.fillStyle = '#5a3a24'; m.beginPath(); m.ellipse(TS_MX, TS_MY + 6, 22, 9, 0, 0, 7); m.fill(); m.fillStyle = '#c8a050'; m.beginPath(); m.ellipse(TS_MX, TS_MY + 6, 18, 7, 0, 0, 7); m.fill(); m.fillStyle = '#8a2a1e'; m.beginPath(); m.ellipse(TS_MX, TS_MY + 6, 14, 5, 0, 0, 7); m.fill(); // the master's round cushion
    for (let k = 0; k < 120; k++) { const x = (TS_GINKGO[0] + .5) * T + (hash(k, 51) - .5) * 190, y = (TS_GINKGO[1] + .8) * T + (hash(51, k) - .5) * 110; if (x < 12 * T || x > 36 * T) continue; m.fillStyle = hash(k, 52) > .4 ? '#e0b830' : '#c89820'; m.save(); m.translate(x, y); m.rotate(hash(k, 53) * 6); m.beginPath(); m.moveTo(0, 0); m.arc(0, 0, 3.2, -.9, .9); m.closePath(); m.fill(); m.restore(); } // golden ginkgo leaves on the bricks
    // walls
    const T2 = T; tsCoping(m, 11 * T2 + 4, 1 * T2, 12 * T2 - 4, 72 * T2, true); tsCoping(m, 36 * T2 + 4, 1 * T2, 37 * T2 - 4, 72 * T2, true); m.fillStyle = '#9a3a26'; m.fillRect(12 * T2 - 4, 2 * T2, 4, 68 * T2); m.fillRect(36 * T2, 2 * T2, 4, 68 * T2);
    for (const [wx, y0, y1] of [[11, 58, 61], [36, 40, 43]]) { m.fillStyle = '#9a9488'; m.fillRect(wx * T2, y0 * T2, T2, (y1 - y0) * T2); tsSlabs(m, wx * T2, y0 * T2, (wx + 1) * T2, y1 * T2, [176, 170, 158], 32, 32); for (const yy of [y0, y1]) { m.fillStyle = '#7e2a1e'; m.beginPath(); m.ellipse((wx + .5) * T2, yy * T2, T2 * .55, 8, 0, 0, 7); m.fill(); m.fillStyle = '#4e5552'; m.beginPath(); m.ellipse((wx + .5) * T2, yy * T2 - 3, T2 * .6, 6, 0, 0, 7); m.fill(); } } // the side moon gates
    tsCoping(m, 11 * T2, 1 * T2, 37 * T2, 1 * T2 + 12); tsWallFace(m, 11 * T2, 1 * T2 + 12, 37 * T2, 2 * T2);
    tsCoping(m, 12 * T2, 21 * T2 - 2, 36 * T2, 21 * T2 + 10); tsWallFace(m, 12 * T2, 21 * T2 + 10, 36 * T2, 23 * T2);
    { const cx = TS_AX * T2, cy = 22 * T2 + 4; m.save(); m.beginPath(); m.rect(22 * T2, 21 * T2 - 2, 4 * T2, 2 * T2 + 4); m.clip(); tsSlabs(m, 22 * T2, 20 * T2, 26 * T2, 23 * T2, [176, 170, 158], 64, 32); m.restore(); m.strokeStyle = '#c8c0ac'; m.lineWidth = 5; m.beginPath(); m.arc(cx, cy, 62, Math.PI * 1.05, Math.PI * 1.95); m.stroke(); m.strokeStyle = 'rgba(40,36,30,.6)'; m.lineWidth = 1; m.beginPath(); m.arc(cx, cy, 65, Math.PI * 1.05, Math.PI * 1.95); m.stroke(); tsPlaque(m, cx, 21 * T2 + 6, '禅', 18, 12); } // the moon gate into the master's courtyard
    tsCoping(m, 11 * T2, 70 * T2 - 2, 37 * T2, 70 * T2 + 10); tsWallFace(m, 11 * T2, 70 * T2 + 10, 37 * T2, 72 * T2);
    for (const B of TS_BLD) tsHallPaint(m, B);
    // the crags rising behind the temple: the true summit
    for (let k = 0; k < 7; k++) tsCrag(m, (1.6 + k * 1.35) * T, (23.6 - (k % 2) * .8) * T, (2.4 + hash(k, 61)) * T, (6 + hash(61, k) * 9) * T, k * 13 + 1);
    for (let k = 0; k < 7; k++) tsCrag(m, (37.4 + k * 1.45) * T, (11.6 - (k % 2) * .7) * T, (2.4 + hash(k, 62)) * T, (5 + hash(62, k) * 6) * T, k * 17 + 3);
    m.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 6; k++) { m.beginPath(); m.ellipse((4 + hash(k, 63) * 4) * T, (6 + k * 3) * T, 90, 10, 0, 0, 7); m.fill(); }
    for (let k = 0; k < 5; k++) { m.beginPath(); m.ellipse((40 + hash(k, 64) * 4) * T, (2 + k * 2) * T, 70, 8, 0, 0, 7); m.fill(); } // mist caught between the crags
  }
  function tsLion(m, x, y, f) { // a stone guardian lion on a plinth: curly mane, open mouth, a paw on a ball (the male, on the left) or on a cub
    m.fillStyle = 'rgba(30,26,22,.3)'; m.beginPath(); m.ellipse(x + 2, y + 3, 18, 6, 0, 0, 7); m.fill(); m.fillStyle = '#8a8478'; m.fillRect(x - 14, y - 12, 28, 14); m.fillStyle = '#b0aa9a'; m.fillRect(x - 15, y - 14, 30, 4); m.strokeStyle = 'rgba(40,36,30,.5)'; m.lineWidth = .8; m.strokeRect(x - 14, y - 12, 28, 14);
    m.save(); m.translate(x, y - 14); m.scale(f, 1); const st = '#9e988a', dk = '#6e685c';
    m.fillStyle = st; m.beginPath(); m.ellipse(-2, -10, 9, 11, 0, 0, 7); m.fill(); m.fillStyle = dk; m.fillRect(-9, -6, 4, 6); m.fillRect(3, -6, 4, 6);
    m.fillStyle = '#a8a294'; m.beginPath(); m.arc(2, -24, 9, 0, 7); m.fill(); m.fillStyle = dk; for (let a = 0; a < 6.28; a += .7) { m.beginPath(); m.arc(2 + Math.cos(a) * 8, -24 + Math.sin(a) * 8, 2.2, 0, 7); m.fill(); } m.fillStyle = '#b8b2a2'; m.beginPath(); m.ellipse(5, -22, 5, 4.5, 0, 0, 7); m.fill();
    m.fillStyle = '#2a2420'; m.beginPath(); m.ellipse(7, -19.5, 3, 1.6, 0, 0, 7); m.fill(); m.fillStyle = '#3a3430'; m.beginPath(); m.arc(3, -25, 1.2, 0, 7); m.arc(8, -25, 1.2, 0, 7); m.fill();
    if (f > 0) { m.fillStyle = '#a8a294'; m.beginPath(); m.arc(9, -3, 4, 0, 7); m.fill(); m.strokeStyle = dk; m.beginPath(); m.arc(9, -3, 4, 0, 7); m.moveTo(5, -3); m.lineTo(13, -3); m.stroke(); }
    else { m.fillStyle = '#a8a294'; m.beginPath(); m.ellipse(9, -3, 4, 3, 0, 0, 7); m.fill(); m.beginPath(); m.arc(11, -6, 2.2, 0, 7); m.fill(); }
    m.restore();
  }

  // ---------- the monks, drawn by hand ----------
  const TS_D = { cr: 0, ln: 0, fx: 3, fy: 0, bx: -3, by: 0, aF: .15, eF: .35, aB: -.1, eB: .35, ia: -1.2, ig: .5 };
  const tsP = o => Object.assign({}, TS_D, o);
  function tsMix(A, B, k) { const o = Object.assign({}, A); for (const key in B) if (typeof B[key] === 'number' && typeof A[key] === 'number') o[key] = A[key] + (B[key] - A[key]) * k; else if (k > .5) o[key] = B[key]; return o; }
  const tsEz = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  function tsKnee(hx, hy, fx, fy, L) { const dx = fx - hx, dy = fy - hy, d = Math.min(L * 2 - .01, Math.hypot(dx, dy) || .01), b = Math.atan2(dy, dx), a = Math.acos(d / (2 * L)); return [hx + Math.cos(b - a) * L, hy + Math.sin(b - a) * L, hx + Math.cos(b) * d, hy + Math.sin(b) * d]; }
  function tsLeg(c, hx, hy, fx, fy, pants, wrap, shoe) { const [kx, ky, ax, ay] = tsKnee(hx, hy, fx, fy, 10.5); c.lineCap = 'round'; c.strokeStyle = pants; c.lineWidth = 6.4; c.beginPath(); c.moveTo(hx, hy); c.lineTo(kx, ky); c.stroke(); c.strokeStyle = wrap; c.lineWidth = 4.2; c.beginPath(); c.moveTo(kx, ky); c.lineTo(ax, ay); c.stroke(); c.strokeStyle = 'rgba(120,110,90,.6)'; c.lineWidth = .6; c.beginPath(); for (let k = .2; k < .95; k += .2) { const x = kx + (ax - kx) * k, y = ky + (ay - ky) * k; c.moveTo(x - 2, y - 1); c.lineTo(x + 2, y + 1.4); } c.stroke(); c.fillStyle = shoe; c.beginPath(); c.ellipse(ax + 1.6, ay + .4, 3.6, 1.8, Math.atan2(ay - ky, ax - kx) - Math.PI / 2, 0, 7); c.fill(); return [kx, ky]; }
  function tsArm(c, sx, sy, a, e, sleeve, skin, open, bare) { const ex = sx + Math.sin(a) * 8, ey = sy + Math.cos(a) * 8, hx = ex + Math.sin(a + e) * 8, hy = ey + Math.cos(a + e) * 8; c.lineCap = 'round'; c.strokeStyle = bare ? skin : sleeve; c.lineWidth = bare ? 4 : 5.2; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke(); c.lineWidth = bare ? 3.6 : 4.6; c.beginPath(); c.moveTo(ex, ey); c.lineTo(hx, hy); c.stroke(); if (bare) { c.strokeStyle = 'rgba(90,50,30,.35)'; c.lineWidth = .7; c.beginPath(); c.moveTo(sx + 1, sy + 2); c.quadraticCurveTo(ex + 2, ey, ex, ey + 1); c.stroke(); } c.fillStyle = skin; c.beginPath(); if (open) c.ellipse(hx, hy, 1.8, 2.8, -(a + e), 0, 7); else c.arc(hx, hy, 2.3, 0, 7); c.fill(); return [hx, hy]; }
  function tsItem(c, k, hx, hy, ia, ig, s, t, bh) { // what a monk holds, in his front hand
    const ux = Math.cos(ia), uy = Math.sin(ia);
    if (k === 'staff' || k === 'spear' || k === 'spade' || k === 'broom') { const L = k === 'broom' ? 40 : k === 'spade' ? 58 : k === 'spear' ? 60 : 54, x0 = hx - ux * L * ig, y0 = hy - uy * L * ig, x1 = hx + ux * L * (1 - ig), y1 = hy + uy * L * (1 - ig); c.lineCap = 'butt';
      c.strokeStyle = k === 'staff' ? '#7a3418' : k === 'broom' ? '#b89a5a' : '#6a4a2a'; c.lineWidth = k === 'staff' ? 2.8 : 2.2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = 'rgba(255,220,180,.3)'; c.lineWidth = .7; c.beginPath(); c.moveTo(x0 - uy * .7, y0 + ux * .7); c.lineTo(x1 - uy * .7, y1 + ux * .7); c.stroke();
      if (k === 'staff') { c.strokeStyle = '#c8a040'; c.lineWidth = 3.2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + ux * 3.5, y0 + uy * 3.5); c.moveTo(x1, y1); c.lineTo(x1 - ux * 3.5, y1 - uy * 3.5); c.stroke(); }
      if (k === 'spear') { c.fillStyle = '#d8dce0'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + ux * 4 - uy * 3, y1 + uy * 4 + ux * 3); c.lineTo(x1 + ux * 14, y1 + uy * 14); c.lineTo(x1 + ux * 4 + uy * 3, y1 + uy * 4 - ux * 3); c.closePath(); c.fill(); c.strokeStyle = '#8a9096'; c.lineWidth = .6; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + ux * 13, y1 + uy * 13); c.stroke(); c.strokeStyle = '#c02a1e'; c.lineWidth = 1.2; for (let q = -2; q <= 2; q++) { const sw = Math.sin(t * 6 + q) * 2; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x1 - ux * 4 + q * 1.3, y1 + 4, x1 - ux * 6 + q * 1.8 + sw, y1 + 8 + Math.abs(q)); c.stroke(); } }
      if (k === 'spade') { c.fillStyle = '#c8ccd0'; c.beginPath(); c.moveTo(x1 - uy * 4, y1 + ux * 4); c.lineTo(x1 + uy * 4, y1 - ux * 4); c.lineTo(x1 + ux * 10 + uy * 6, y1 + uy * 10 - ux * 6); c.lineTo(x1 + ux * 10 - uy * 6, y1 + uy * 10 + ux * 6); c.closePath(); c.fill(); c.strokeStyle = '#6a7076'; c.lineWidth = .6; c.stroke(); c.strokeStyle = '#c8ccd0'; c.lineWidth = 2; c.beginPath(); c.arc(x0 - ux * 4, y0 - uy * 4, 5, ia + 1.2, ia + 5.1); c.stroke(); c.strokeStyle = '#b89040'; c.lineWidth = .8; for (const q of [6, 9]) { c.beginPath(); c.arc(x1 - ux * q, y1 - uy * q + 2, 1.6, 0, 7); c.stroke(); } }
      if (k === 'broom') { c.fillStyle = '#a8884a'; c.beginPath(); c.moveTo(x1 - uy * 2, y1 + ux * 2); c.lineTo(x1 + uy * 2, y1 - ux * 2); c.lineTo(x1 + ux * 13 + uy * 7, y1 + uy * 13 - ux * 7); c.lineTo(x1 + ux * 13 - uy * 7, y1 + uy * 13 + ux * 7); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,60,30,.6)'; c.lineWidth = .5; c.beginPath(); for (let q = -3; q <= 3; q++) { c.moveTo(x1, y1); c.lineTo(x1 + ux * 13 + uy * q * 2, y1 + uy * 13 - ux * q * 2); } c.stroke(); } }
    else if (k === 'lock') { c.fillStyle = '#8a8478'; c.beginPath(); c.roundRect(hx - 6, hy - 1, 12, 9, 2); c.fill(); c.strokeStyle = '#6a645a'; c.lineWidth = 2; c.beginPath(); c.arc(hx, hy, 4, Math.PI, 0); c.stroke(); }
    else if (k === 'incense') { for (let q = -1; q <= 1; q++) { const x = hx + q * 1.4, y = hy - 1; c.strokeStyle = '#a8402a'; c.lineWidth = .9; c.beginPath(); c.moveTo(x, y + 2); c.lineTo(x + q * .6, y - 13); c.stroke(); c.fillStyle = '#ff9a3a'; c.beginPath(); c.arc(x + q * .6, y - 13, .9, 0, 7); c.fill(); c.strokeStyle = 'rgba(230,230,230,.35)'; c.lineWidth = .7; c.beginPath(); c.moveTo(x + q * .6, y - 14); for (let z = 1; z < 6; z++) c.lineTo(x + q * .6 + Math.sin(t * 2 + z + q) * 2, y - 14 - z * 3); c.stroke(); } }
    else if (k === 'beads') { c.fillStyle = '#5a2a18'; for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; c.beginPath(); c.arc(hx + Math.cos(a) * 3, hy + 3 + Math.sin(a) * 4, .9, 0, 7); c.fill(); } }
    else if (k === 'sticks') { c.strokeStyle = '#7a4a2a'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + ux * 10, hy + uy * 10); if (bh) { c.moveTo(bh[0], bh[1]); c.lineTo(bh[0] + ux * 10, bh[1] + uy * 10); } c.stroke(); }
    else if (k === 'rope') { c.strokeStyle = '#a88a5a'; c.lineWidth = 1; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 2, hy - 40); c.stroke(); }
  }
  function tsFig(P, t) { // a monk. P: x, y (feet), f (facing), s (size), z (off the floor), pose numbers (see TS_D), robe colours and what he is doing
    const c = ctx, s = P.s || 1, cr = P.cr, ln = P.ln, fl = !!P.fl;
    c.save(); c.translate(P.x, P.y); if (P.al !== undefined) c.globalAlpha *= P.al;
    if (!P.noShadow) { c.fillStyle = 'rgba(0,0,0,.24)'; c.beginPath(); c.ellipse(0, 1, (P.seat || P.kneel ? 12 : 10) * s * (1 - Math.min(.4, (P.z || 0) / 120)), 3.4 * s, 0, 0, 7); c.fill(); }
    c.translate(0, -(P.z || 0)); if (P.rot) c.rotate(P.rot);
    if (P.inv) { c.translate(0, -P.inv * s); c.scale(1, -1); }
    c.scale(P.f * s, s);
    const W = '#fff', robe = fl ? W : P.robe, robe2 = fl ? W : P.robe2, pants = fl ? W : P.pants || P.robe2, wrap = fl ? W : '#e8e2d2', skin = fl ? W : P.skin || '#d6a27a', shoe = fl ? W : '#1e1a16', sash = fl ? W : P.sash || '#5a3a20';
    const seat = P.seat, kn = P.kneel, hipY = seat ? -6 : kn ? -10 : -17 + cr * 6, hx = ln * 2, shx = hx + ln * 7 + (seat ? 0 : 0), shy = hipY - 13 + Math.abs(ln) * 2 + cr * 1.2;
    let kF = [hx + 4, hipY + 9], kB = [hx - 2, hipY + 9];
    // legs
    if (seat) { c.fillStyle = pants; c.beginPath(); c.ellipse(hx + 2, -3, 10, 3.6, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = .7; c.beginPath(); c.moveTo(hx - 6, -3); c.quadraticCurveTo(hx + 2, -6, hx + 10, -2.5); c.stroke(); c.fillStyle = skin; c.beginPath(); c.ellipse(hx + 6, -4.6, 2.2, 1.2, .3, 0, 7); c.ellipse(hx - 3, -4.2, 2.2, 1.2, -.3, 0, 7); c.fill(); }
    else if (kn) { c.lineCap = 'round'; c.strokeStyle = pants; c.lineWidth = 6.4; c.beginPath(); c.moveTo(hx, hipY); c.lineTo(hx + 6, -2.5); c.stroke(); c.strokeStyle = wrap; c.lineWidth = 4; c.beginPath(); c.moveTo(hx + 6, -2.2); c.lineTo(hx - 6, -1.6); c.stroke(); c.fillStyle = shoe; c.beginPath(); c.ellipse(hx - 8, -2, 2.4, 1.6, 0, 0, 7); c.fill(); kF = [hx + 6, -2.5]; kB = kF; }
    else { kB = tsLeg(c, hx - 1, hipY, P.bx, P.by, fl ? W : tsShade(pants), wrap, shoe); kF = tsLeg(c, hx + 1, hipY, P.fx, P.fy, pants, wrap, shoe); }
    // back arm (behind the body)
    const bare = P.bare, bh = tsArm(c, shx - 2, shy + 1.5, P.aB, P.eB, fl ? W : robe2, fl ? W : tsShade(skin), P.openB, false);
    if (P.pole) { c.strokeStyle = '#8a6a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(shx - 18, shy - 1); c.lineTo(shx + 18, shy - 1); c.stroke(); for (const sd of [-1, 1]) { const ex = shx + sd * 17, sw = Math.sin(t * 5 + sd) * 1.5; c.strokeStyle = '#6a5a3a'; c.lineWidth = .7; c.beginPath(); c.moveTo(ex, shy - 1); c.lineTo(ex + sw - 3, shy + 12); c.moveTo(ex, shy - 1); c.lineTo(ex + sw + 3, shy + 12); c.stroke(); c.fillStyle = '#7a5a32'; c.beginPath(); c.moveTo(ex + sw - 5, shy + 12); c.lineTo(ex + sw + 5, shy + 12); c.lineTo(ex + sw + 4, shy + 21); c.lineTo(ex + sw - 4, shy + 21); c.closePath(); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = .8; c.beginPath(); c.moveTo(ex + sw - 4.6, shy + 15); c.lineTo(ex + sw + 4.6, shy + 15); c.moveTo(ex + sw - 4.2, shy + 19); c.lineTo(ex + sw + 4.2, shy + 19); c.stroke(); c.fillStyle = 'rgba(140,190,220,.8)'; c.fillRect(ex + sw - 4.4, shy + 12.6, 8.8, 1.4); } }
    // the robe: a tunic with a crossed collar, belted with a sash, its skirt split by the stride
    c.fillStyle = robe2; c.beginPath(); c.moveTo(hx - 3, hipY - 1); c.lineTo(hx + 2, hipY - 1); c.lineTo(kB[0] + 3, kB[1] + 2); c.lineTo(kB[0] - 4, kB[1] + 3); c.closePath(); c.fill();
    c.fillStyle = robe; c.beginPath(); c.moveTo(shx - 4.6, shy - 1); c.quadraticCurveTo(shx, shy - 2.6, shx + 4.6, shy - 1); c.lineTo(hx + 5.4, hipY); c.lineTo(hx - 5.2, hipY); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(hx - 1.5, hipY - 1); c.lineTo(hx + 5.4, hipY - 1); c.lineTo(kF[0] + 4.4, kF[1] + 2.5); c.lineTo(kF[0] - 3.4, kF[1] + 3); c.closePath(); c.fill();
    if (bare) { c.fillStyle = skin; c.beginPath(); c.moveTo(shx - 1, shy - 1.6); c.quadraticCurveTo(shx + 4, shy - 2.4, shx + 5, shy); c.lineTo(hx + 5, hipY - 2); c.lineTo(hx + 1, hipY - 2); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,70,40,.4)'; c.lineWidth = .7; c.beginPath(); c.moveTo(shx + 1, shy + 3); c.quadraticCurveTo(shx + 4, shy + 4, shx + 4.6, shy + 2); c.moveTo(hx + 3, hipY - 6); c.lineTo(hx + 4.5, hipY - 6); c.moveTo(hx + 3, hipY - 9); c.lineTo(hx + 4.5, hipY - 9); c.stroke(); }
    c.strokeStyle = fl ? W : 'rgba(0,0,0,.28)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(shx - 1, shy - 1.4); c.quadraticCurveTo(shx + 2.6, shy + 4, hx + 4.4, hipY - 4); c.stroke(); // the crossed collar
    if (P.kasaya) { c.fillStyle = fl ? W : '#a8282a'; c.beginPath(); c.moveTo(shx - 4.6, shy - 1.2); c.lineTo(shx - 1, shy - 2.2); c.lineTo(hx + 5.4, hipY + 3); c.lineTo(hx + 1, hipY + 5); c.lineTo(hx - 5.4, hipY + 1); c.closePath(); c.fill(); if (!fl) { c.strokeStyle = '#d8a848'; c.lineWidth = .55; c.beginPath(); for (let q = 1; q < 4; q++) { const k = q / 4; c.moveTo(shx - 4.6 + (hx - 5.4 - shx + 4.6) * k, shy - 1.2 + (hipY + 1 - shy + 1.2) * k); c.lineTo(shx - 1 + (hx + 5.4 - shx + 1) * k, shy - 2.2 + (hipY + 3 - shy + 2.2) * k); } c.moveTo(shx - 2.8, shy - 1.7); c.lineTo(hx - 2, hipY + 3); c.moveTo(shx - .6, shy); c.lineTo(hx + 2.6, hipY + 4); c.stroke(); c.fillStyle = '#d8a848'; c.beginPath(); c.arc(shx - 2, shy + 1, 1, 0, 7); c.fill(); } }
    c.fillStyle = sash; c.fillRect(hx - 5.4, hipY - 3, 10.8, 2.8); c.strokeStyle = sash; c.lineWidth = 1.6; c.lineCap = 'round'; const sw = Math.sin(t * 3 + (P.ph || 0)) * 1.2; c.beginPath(); c.moveTo(hx - 4.6, hipY - 1.6); c.quadraticCurveTo(hx - 7, hipY + 2, hx - 7.6 + sw, hipY + 6); c.moveTo(hx - 4.2, hipY - 1.6); c.quadraticCurveTo(hx - 5.6, hipY + 3, hx - 5.2 + sw, hipY + 7); c.stroke();
    if (P.beadsN) { c.fillStyle = fl ? W : '#4a2614'; for (let q = 0; q < 13; q++) { const k = q / 12, x = shx - 2.4 + k * 6.4, y = shy - .6 + Math.sin(k * Math.PI) * 7; c.beginPath(); c.arc(x, y, .95, 0, 7); c.fill(); } }
    // the head: shaved, the nine marks of ordination on the crown for the old ones
    const ht = P.ht || 0, hdx = shx + 1.4 + ln * 2.2, hdy = shy - 6.2;
    c.save(); c.translate(hdx, hdy); c.rotate(ht);
    c.fillStyle = skin; c.fillRect(-1.6, 3, 3.2, 3); c.beginPath(); c.arc(0, 0, 5.3, 0, 7); c.fill();
    if (!fl) { c.fillStyle = 'rgba(90,96,110,.2)'; c.beginPath(); c.arc(-.4, -.6, 5, Math.PI * 1.05, Math.PI * 1.95); c.fill(); c.fillStyle = 'rgba(255,240,220,.3)'; c.beginPath(); c.ellipse(-1, -3, 2.2, 1.2, -.3, 0, 7); c.fill();
      c.fillStyle = tsShade(skin); c.beginPath(); c.ellipse(-1.4, .6, 1.3, 1.8, 0, 0, 7); c.fill();
      if (P.marks) { c.fillStyle = 'rgba(120,70,50,.6)'; for (let q = 0; q < 6; q++) { c.beginPath(); c.arc(-1.6 + (q % 3) * 1.6, -4.1 + Math.floor(q / 3) * 1.2, .38, 0, 7); c.fill(); } }
      const shut = P.shut; c.fillStyle = '#1a1210'; if (shut) { c.strokeStyle = '#1a1210'; c.lineWidth = .7; c.beginPath(); c.arc(2.8, -.2, 1, .2, Math.PI - .2); c.stroke(); } else { c.beginPath(); c.ellipse(3, -.3, .9, .75, 0, 0, 7); c.fill(); if (P.glow) { c.fillStyle = `rgba(255,220,120,${P.glow})`; c.beginPath(); c.arc(3, -.3, 1.6, 0, 7); c.fill(); } }
      c.strokeStyle = P.white ? '#f0ece4' : '#2a1e18'; c.lineWidth = P.white ? 1.1 : .9; c.beginPath(); c.moveTo(1.4, -2.4); c.quadraticCurveTo(3, -3.2, 4.6, -2.2); c.stroke();
      c.fillStyle = tsShade(skin); c.beginPath(); c.moveTo(5, -.5); c.lineTo(6.4, 1.6); c.lineTo(4.8, 1.8); c.fill(); c.strokeStyle = '#6a3a2a'; c.lineWidth = .7; c.beginPath(); c.moveTo(3.2, 3.2); c.lineTo(4.8, 3); c.stroke();
      if (P.white) { const w2 = Math.sin(t * 1.3) * 1.2; c.strokeStyle = '#f2eee6'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(1.6, -2.4); c.quadraticCurveTo(-.5, -1, -1 + w2, 5); c.moveTo(2.4, -2.6); c.quadraticCurveTo(.6, 0, .4 + w2, 6); c.stroke();
        c.fillStyle = '#ece8e0'; c.beginPath(); c.moveTo(2.2, 2.4); c.quadraticCurveTo(5, 2.6, 6.2, 2.4); c.quadraticCurveTo(6, 7, 3.6 + w2 * .6, 13 + Math.sin(t * 1.7) * .8); c.quadraticCurveTo(2.4, 8, 1, 4); c.closePath(); c.fill(); c.strokeStyle = 'rgba(160,150,140,.6)'; c.lineWidth = .4; c.beginPath(); c.moveTo(3.6, 4); c.lineTo(3.4 + w2 * .4, 11); c.moveTo(4.8, 4); c.lineTo(4.4 + w2 * .5, 10); c.stroke(); c.fillStyle = '#f2eee6'; c.beginPath(); c.ellipse(4.4, 2.2, 2.4, .9, .1, 0, 7); c.fill(); } }
    c.restore();
    // front arm, and what is in the hand
    const fh = tsArm(c, shx + 2, shy + 1.5, P.aF, P.eF, robe, skin, P.openF, bare);
    if (P.it) tsItem(c, P.it, fh[0], fh[1], P.ia, P.ig, s, t, bh);
    if (P.it && P.it !== 'incense' && P.it !== 'rope') { c.fillStyle = skin; c.beginPath(); c.arc(fh[0], fh[1], 2.3, 0, 7); c.fill(); }
    if (P.qi > 0) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [qx, qy] of [fh].concat(P.qiB ? [bh] : [])) { const g = c.createRadialGradient(qx, qy, 0, qx, qy, 9); g.addColorStop(0, `rgba(255,236,170,${.55 * P.qi})`); g.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(qx, qy, 9, 0, 7); c.fill(); c.strokeStyle = `rgba(255,236,190,${.45 * P.qi})`; c.lineWidth = .6; for (let q = 0; q < 3; q++) { c.beginPath(); for (let z = 0; z <= 10; z++) { const a = t * 5 + q * 2.1 + z * .5, r = 2 + z * .7; c.lineTo(qx + Math.cos(a) * r * .8 - z * Math.sin(P.aF) * .9, qy + Math.sin(a) * r * .5 - z * Math.cos(P.aF) * .9); } c.stroke(); } } c.restore(); }
    c.restore();
    return fh;
  }
  function tsShade(hex) { const n = parseInt(hex.slice(1), 16); return `rgb(${(n >> 16 & 255) * .78 | 0},${(n >> 8 & 255) * .78 | 0},${(n & 255) * .78 | 0})`; }
  const TS_GREY = { robe: '#8a8780', robe2: '#66635c', sash: '#4a463e' }, TS_OCHRE = { robe: '#c98a34', robe2: '#9a6420', sash: '#6a3a1a' };
  const TS_FORM = [ // a fist form, step by step
    tsP({ cr: .7, ln: .25, fx: 10, bx: -8, aF: 1.55, eF: 0, aB: -.5, eB: 2.3 }), tsP({ cr: -.1, fx: 1, bx: 5, by: -11, aF: 2.6, eF: .3, aB: 2.2, eB: .4 }),
    tsP({ cr: 1.5, ln: .2, fx: 13, bx: -3, aF: 1.2, eF: .1, aB: 2.6, eB: .2, openF: true }), tsP({ cr: 0, fx: 12, fy: -17, bx: -2, aF: .6, eF: 1.6, aB: 1, eB: 1.5 })];
  function tsSeq(seq, t, dur) { const n = seq.length, q = (t / dur) % n, i = Math.floor(q), f = q - i; return tsMix(seq[i], seq[(i + 1) % n], tsEz((f - .65) / .35)); }
  function tsWalkLegs(P, w, amp) { P.fx = 3 + Math.sin(w) * amp; P.bx = -3 - Math.sin(w) * amp; P.fy = -Math.max(0, -Math.cos(w)) * 3; P.by = -Math.max(0, Math.cos(w)) * 3; return P; }
  function tsActPose(M, t) { // what a monk going about his day looks like at this moment
    const a = M.act, ph = M.ph, T0 = t + ph;
    if (M.watch > .5 && a !== 'kneel' && a !== 'meditate' && a !== 'finger') return tsP({ cr: .5, fx: 6, bx: -6, aF: 1.4, eF: 1.6, aB: .8, eB: 1.9, it: M.it, ia: -.6, ig: .4 });
    if (a === 'mabu') { const p = (T0 * 1.3) % 1, q = (p % .5) * 2, k = q < .3 ? q / .3 : q < .6 ? 1 : 1 - (q - .6) / .4, kk = tsEz(k), front = p < .5; return tsP({ cr: 1, fx: 8, bx: -8, aF: front ? -.5 + 2.05 * kk : -.5, eF: front ? 2.3 * (1 - kk) : 2.3, aB: front ? -.5 : -.5 + 2.05 * kk, eB: front ? 2.3 : 2.3 * (1 - kk) }); }
    if (a === 'form') return tsSeq(TS_FORM, T0, .9);
    if (a === 'kick') { const p = (T0 * .8) % 1, k = Math.sin(Math.min(1, p / .5) * Math.PI); return tsMix(tsP({ cr: .2, fx: 4, bx: -5, aF: 1.2, eF: 1.7, aB: .8, eB: 1.8 }), tsP({ fx: 13, fy: -19, bx: -2, aF: .4, eF: .6, aB: 1.4, eB: .4, ln: -.15 }), k); }
    if (a === 'staff') { const p = T0 % 3; if (p < 1.7) return tsP({ cr: .3, fx: 5, bx: -5, aF: 2.6, eF: .3, aB: 2.3, eB: .5, it: 'staff', ia: T0 * 11, ig: .5 }); const k = tsEz((p - 1.7) / .25); return tsP({ cr: .7 * k, ln: .25 * k, fx: 4 + 6 * k, bx: -4 - 4 * k, aF: 1.5, eF: .3 * (1 - k), aB: 1.2, eB: .7, it: 'staff', ia: -.15 + .15 * k, ig: .25 }); }
    if (a === 'spear') { const k = (Math.sin(T0 * 3) + 1) / 2, cir = Math.sin(T0 * 9) * .08; return tsP({ cr: .6, ln: .1 + .2 * k, fx: 10, bx: -8, aF: .9 + .65 * k, eF: 1.2 * (1 - k), aB: .9, eB: 1.2, it: 'spear', ia: -.06 + cir, ig: .32 }); }
    if (a === 'dummy' || a === 'sandbag' || a === 'poke') { const p = (T0 * (a === 'poke' ? 1 : 2.2)) % 1, k = Math.sin(Math.min(1, p / .4) * Math.PI), alt = Math.floor(T0 * (a === 'poke' ? 1 : 2.2)) % 2; const ext = a === 'poke' ? 1.55 : 1.4; return tsP({ cr: .45, fx: 6, bx: -5, aF: alt ? 1.2 + (ext - 1.2) * k : 1.1, eF: alt ? 1.4 * (1 - k) : 1.7, aB: alt ? .9 : 1.2 + (ext - 1.2) * k, eB: alt ? 1.7 : 1.4 * (1 - k), openF: a === 'dummy', openB: a === 'dummy' }); }
    if (a === 'posts') { const sw = Math.sin(T0 * .8); return tsP({ cr: -.1, fx: 1, bx: 4, by: -10, aF: 1.8 + sw * .6, eF: .3, aB: 2.4 + Math.sin(T0 * .8 + 1) * .5, eB: .4, openF: true, openB: true, z: 13 }); }
    if (a === 'finger') return tsP({ cr: -.1, fx: 1.2, bx: -1.2, aF: Math.PI, eF: 0, aB: .2, eB: 1.8, inv: 47 + Math.sin(T0 * 2) * .5, ht: Math.sin(T0 * 1.3) * .05 });
    if (a === 'lock') { const p = (T0 / 2.6) % 1, k = tsEz(p < .5 ? p * 2 : 2 - p * 2); return tsP({ cr: 1.2 * (1 - k), fx: 6, bx: -6, aF: .35 + 2.6 * k, eF: .35 - .2 * k, aB: .35 + 2.6 * k, eB: .3, it: 'lock', ia: 0 }); }
    if (a === 'bricks') { const p = T0 % 3.4; if (p < 1.6) { const k = tsEz(p / 1.6); return tsP({ cr: .5, ln: -.1 * k, fx: 6, bx: -6, aF: .8 + 2 * k, eF: .4, aB: .6, eB: 1.6, openF: true }); } if (p < 1.75) { const k = (p - 1.6) / .15; return tsP({ cr: .5 + .4 * k, ln: .35 * k, fx: 6, bx: -6, aF: 2.8 - 1.6 * k, eF: .4 - .4 * k, aB: .6, eB: 1.6, openF: true }); } return tsP({ cr: .9, ln: .35, fx: 6, bx: -6, aF: 1.2, eF: 0, aB: .6, eB: 1.6, openF: true }); }
    if (a === 'water') return tsWalkLegs(tsP({ aF: 2.3, eF: 1.9, aB: 2.5, eB: 2, pole: true }), M.wk || 0, 5);
    if (a === 'sweep') { const sw = Math.sin(T0 * 2.4); return tsWalkLegs(tsP({ ln: .25, aF: 1.1 + sw * .5, eF: .6, aB: 1.4 + sw * .5, eB: .8, it: 'broom', ia: 1.25 + sw * .35, ig: .2 }), M.wk || 0, 2.5); }
    if (a === 'meditate') return tsP({ seat: true, aF: .7, eF: 1.7, aB: .7, eB: 1.7, shut: true, ln: Math.sin(T0 * .6) * .02, it: 'beads', ia: 0 });
    if (a === 'incense') { const p = (T0 / 4) % 1, k = Math.sin(Math.min(1, p / .5) * Math.PI); return tsP({ ln: .45 * k, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1, it: 'incense', ia: 0, shut: k > .4 }); }
    if (a === 'bell') { const p = (T0 % 6) / 6, k = p < .15 ? tsEz(p / .15) : 1 - tsEz((p - .15) / .2); return tsP({ fx: 5, bx: -4, ln: -.15 * k, aF: 2.8 - 1.1 * (1 - k), eF: .2, aB: 2.6 - 1 * (1 - k), eB: .3, it: 'rope', ia: 0 }); }
    if (a === 'drum') { const s2 = Math.sin(T0 * 9); return tsP({ fx: 5, bx: -5, cr: .3, aF: 1.6 + s2 * .5, eF: .7, aB: 1.6 - s2 * .5, eB: .7, it: 'sticks', ia: .5 }); }
    if (a === 'spar' || a === 'spar2') { const turn = Math.floor(T0 / 1.6) % 2 === (a === 'spar' ? 0 : 1), p = (T0 % 1.6) / 1.6, k = Math.sin(Math.min(1, (p % .5) / .3) * Math.PI); return turn ? tsP({ cr: .6, ln: .25 * k, fx: 9, bx: -7, aF: 1.1 + .45 * k, eF: 1.4 * (1 - k), aB: -.4, eB: 2.2 }) : tsP({ cr: .5, ln: -.15 * k, fx: 5, bx: -8, aF: 2 * k + 1.2 * (1 - k), eF: 1.6, aB: 1, eB: 1.8 }); }
    if (a === 'mini') return tsP({ seat: true, aF: .7, eF: 1.7, aB: .7, eB: 1.7, shut: !(M.shield > 0 || M.bye), it: 'beads', ia: 0, z: 3 + Math.sin(T0 * 1.2) * 2 });
    if (a === 'kneel') return tsP({ kneel: true, aF: 1.8, eF: 2.2, aB: 1.8, eB: 2.2, ln: .1 + (M.bow || 0) * .5, shut: true });
    if (a === 'block') return tsP({ cr: .5, fx: 7, bx: -6, aF: 1.6, eF: .6, aB: 1, eB: 1.4, it: 'staff', ia: -.9, ig: .4 });
    return tsP({});
  }
  function tsAmbDraw(M, t) {
    const P = tsActPose(M, t); Object.assign(P, M.col, { x: M.x, y: M.y, f: M.f, ph: M.ph, marks: M.old, it: P.it || M.it, s: M.act === 'mini' ? .58 : 1 });
    if (M.act === 'mini' && M.shield > 0) { ctx.save(); ctx.strokeStyle = `rgba(255,220,130,${M.shield * .6})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(M.x, M.y - 12, 16, 20, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    if (M.act === 'drum') { ctx.save(); ctx.translate(M.x + M.f * 12, M.y); ctx.fillStyle = '#5a3a22'; ctx.fillRect(-8, -14, 2, 14); ctx.fillRect(6, -14, 2, 14); ctx.fillStyle = '#8a2418'; ctx.beginPath(); ctx.ellipse(0, -18, 9, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d8c8a0'; ctx.beginPath(); ctx.ellipse(0, -20, 7, 4, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#c8a050'; for (let a = 0; a < 6.28; a += .6) { ctx.beginPath(); ctx.arc(Math.cos(a) * 8, -18 + Math.sin(a) * 6, .7, 0, 7); ctx.fill(); } ctx.restore(); }
    if (M.act === 'mini') mnDrawMonk(ctx, M.x, M.y, t, { face: M.f }); // the very same Mini Monk of the workshop's minis
    else tsFig(P, t);
    if (M.act === 'spar') { const Q = tsActPose(Object.assign({}, M, { act: 'spar2' }), t); Object.assign(Q, M.col, { x: M.x - M.f * 22, y: M.y, f: -M.f, ph: M.ph + 1 }); tsFig(Q, t); }
    if (M.say > 0) tsBubbleAt(M.x, M.y - 52, M.line, Math.min(1, M.say));
  }
  function tsSay(o, text, life) { const V = city && city.ts; if (!V) return; V.bub = V.bub.filter(b => b.o !== o); V.bub.push({ o, text, t: 0, life: life || 3.2 }); }
  function tsBubbles() { // what the monks say, in a little speech bubble over the one who says it; the words appear as they are said
    const V = city.ts, c = ctx; for (let i = V.bub.length - 1; i >= 0; i--) { const b = V.bub[i], o = b.o; if (b.t > b.life || !o || o.gone) { V.bub.splice(i, 1); continue; }
      const a = Math.min(1, b.t / .15, (b.life - b.t) / .3), shown = b.text.slice(0, Math.ceil(b.text.length * Math.min(1, b.t / Math.min(1.2, b.text.length * .03)))), x = o.x, y = o.y - (o.act === 'mini' ? 34 : o.tsB ? (o.ab && o.ab.P && o.ab.P.seat ? 66 : o.ab && o.ab.fall ? 40 : 86) : 58) - (o.z || 0);
      c.save(); c.globalAlpha *= a; c.font = '600 10.5px system-ui'; const words = b.text.split(' '), lines = []; let ln = ''; for (const w of words) { const tr = ln ? ln + ' ' + w : w; if (c.measureText(tr).width > 168 && ln) { lines.push(ln); ln = w; } else ln = tr; } lines.push(ln);
      const wd = Math.max(...lines.map(l => c.measureText(l).width)) + 14, hh = lines.length * 13 + 8, bx = Math.max(view.x + 4, Math.min(view.x + view.w - wd - 4, x - wd / 2)), by = y - hh - 6;
      c.fillStyle = o.tsB ? 'rgba(252,244,222,.96)' : 'rgba(250,246,236,.94)'; c.strokeStyle = o.tsB ? '#a8762a' : '#6a4a2a'; c.lineWidth = o.tsB ? 1.6 : 1; c.beginPath(); c.roundRect(bx, by, wd, hh, 6); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x - 4, by + hh - .5); c.lineTo(x, by + hh + 6); c.lineTo(x + 4, by + hh - .5); c.fill(); c.stroke(); c.fillRect(x - 3.4, by + hh - 2, 6.8, 2.4);
      c.fillStyle = '#3a2410'; c.textAlign = 'left'; c.textBaseline = 'top'; let left = shown.length; lines.forEach((l, k) => { const part = l.slice(0, Math.max(0, left)); left -= l.length + 1; c.fillText(part, bx + 7, by + 5 + k * 13); }); c.restore(); }
  }
  function tsBubbleAt(x, y, txt, a) { const c = ctx; c.save(); c.globalAlpha *= a; c.font = '600 10px system-ui'; const w = c.measureText(txt).width + 12; c.fillStyle = 'rgba(250,246,236,.94)'; c.strokeStyle = '#6a4a2a'; c.lineWidth = 1; c.beginPath(); c.roundRect(x - w / 2, y - 16, w, 16, 5); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x, y + 4); c.lineTo(x + 3, y); c.fill(); c.fillStyle = '#3a2410'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, x, y - 8); c.restore(); }

  // ---------- sounds ----------
  function tsSnd(kind, vol) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination, vv = vol === undefined ? 1 : vol; if (vv < .03) return;
      const tone = (type, f0, f1, dur, v, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, v * vv), t + dl + Math.min(.02, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, v, f0, f1, dl) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = v * vv; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'bell') { for (const [f, v, d] of [[110, .22, 5], [220.6, .12, 4], [267, .08, 3.4], [411, .05, 2.6], [534, .03, 1.8]]) tone('sine', f, f * .995, d, v); noise(.08, .1, 1800, 400); }
      else if (kind === 'drum') { tone('sine', 120, 50, .5, .4); noise(.18, .3, 600, 80); }
      else if (kind === 'wood') { tone('triangle', 620 + Math.random() * 80, 380, .07, .14); noise(.04, .08, 3000, 1200); }
      else if (kind === 'whoosh') noise(.28, .22, 2600, 500);
      else if (kind === 'clang') { for (const f of [880, 1320, 1975]) tone('sine', f, f * .99, .9, .07); noise(.05, .12, 5000, 2000); }
      else if (kind === 'gong') { for (const [f, v] of [[180, .2], [271, .12], [362, .08], [541, .05]]) tone('sine', f * 1.02, f, 2.8, v); }
      else if (kind === 'stone') { noise(.35, .4, 900, 120); tone('sine', 70, 40, .3, .25); }
      else if (kind === 'crack') { noise(.12, .3, 4000, 900); tone('square', 180, 90, .05, .05); }
      else if (kind === 'hit') { noise(.08, .3, 1600, 300); tone('sine', 160, 80, .1, .2); }
      else if (kind === 'breath') noise(.9, .12, 700, 200);
      else if (kind === 'kiai') { tone('sawtooth', 300, 220, .22, .06); noise(.15, .06, 1800, 600); }
    } catch (e) { }
  }
  const tsNear = (x, y) => { const d = Math.hypot(x - dragon.x, y - dragon.y); return Math.max(0, 1 - d / 650); };

  // ---------- things that break ----------
  const TS_PK = { // how much each thing takes, and what it is made of
    dummy: [60, 'wood'], sandbag: [40, 'cloth'], rack: [50, 'wood'], stonelock: [120, 'stone'], bricks: [20, 'brick'], jar: [30, 'clay'], bench: [40, 'wood'], post: [26, 'wood'], lantern: [90, 'stone'], banner: [30, 'cloth'],
    stele: [170, 'stone'], table: [45, 'wood'], bamboo: [35, 'wood'], bonsai: [25, 'clay'], bucket: [15, 'wood'], pagoda: [280, 'brick'], pine: [80, 'wood'], cyp: [90, 'wood'], ginkgo: [140, 'wood'], lion: [220, 'stone'], ding: [200, 'bronze'], cauldron: [300, 'bronze'], sign: [14, 'wood'], redlamp: [8, 'paper']
  };
  const TS_MATC = { bronze: ['#8a7a4a', '#5a4a30', '#6a9a88'], wood: ['#8a5a2a', '#6a4220', '#a8743a'], cloth: ['#c8b080', '#8a6a3a', '#a83a2a'], stone: ['#9a948a', '#7a756c', '#b4ae9e'], brick: ['#a89a86', '#8a7c68', '#6e6252'], clay: ['#a86a3a', '#8a5028', '#5a3a22'], paper: ['#d83a2a', '#e8c050', '#a82a1e'] };
  function tsPropDmg(p, dmg, x, y) { if (p.dead) return; p.hp -= dmg; p.hitT = .22; p.shk = 1; if (p.hp <= 0) tsBreak(p); else if (x !== undefined) tsDebris(p.x, p.y - 10, 2, TS_MATC[p.mat], 70); }
  function tsDebris(x, y, n, cols, up, big) { const V = city.ts; for (let i = 0; i < n && V.deb.length < 220; i++) { const a = Math.random() * 6.283, sp = 40 + Math.random() * 130; V.deb.push({ x, y, z: 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6, vz: (up || 140) + Math.random() * 120, rot: Math.random() * 6, vr: (Math.random() - .5) * 18, len: (big ? 6 : 3) + Math.random() * (big ? 9 : 6), col: cols[Math.floor(Math.random() * cols.length)], rest: false, t: 0 }); } }
  function tsBreak(p) {
    if (p.dead) return; const V = city.ts; p.dead = true; p.burn = 0; tsAngerNear(p.x, p.y); if (p.solid) for (const [cx, cy] of p.cells || [[p.cx, p.cy]]) if (grid[cy]) grid[cy][cx] = 0;
    const big = p.kind === 'pagoda' || p.kind === 'stele' || p.kind === 'ginkgo' || p.kind === 'cyp' || p.kind === 'pine' || p.kind === 'cauldron' || p.kind === 'ding' || p.kind === 'lion'; tsDebris(p.x, p.y - (big ? 30 : 8), big ? 26 : 12, TS_MATC[p.mat], big ? 200 : 140, big);
    for (let i = 0; i < (big ? 14 : 5); i++) smoke.push({ x: p.x + (Math.random() - .5) * (big ? 40 : 16), y: p.y - Math.random() * (big ? 60 : 10), vx: (Math.random() - .5) * 30, vy: -10 - Math.random() * 20, life: 0, max: 1 + Math.random() * .8, size: big ? 9 : 5 });
    tsAddScar({ k: 'rubble', x: p.x, y: p.y, mat: p.mat, s: big ? 1.6 : p.kind === 'redlamp' || p.kind === 'post' ? .5 : 1, seed: Math.random() * 99, kind: p.kind });
    if (p.kind === 'jar' || p.kind === 'bucket') { for (let i = 0; i < 14; i++) sparks.push({ x: p.x, y: p.y - 8, vx: (Math.random() - .5) * 160, vy: -40 - Math.random() * 80, life: 0, max: .5, col: [150, 200, 230] }); tsAddScar({ k: 'wet', x: p.x, y: p.y + 4, s: 1, t: 0 }); }
    if (p.kind === 'rack') for (let i = 0; i < 4; i++) V.deb.push({ x: p.x, y: p.y, z: 20, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 60, vz: 120 + Math.random() * 80, rot: Math.random() * 6, vr: (Math.random() - .5) * 10, len: 22, col: '#7a3418', rest: false, t: 0, pole: true });
    burst(p.x, p.y - 8, big ? 18 : 8, TS_MATC[p.mat][0].match(/\w\w/g).map(h => parseInt(h, 16)));
    tsSnd(p.mat === 'stone' || p.mat === 'brick' ? 'stone' : p.mat === 'clay' ? 'crack' : 'hit', tsNear(p.x, p.y)); shake = Math.max(shake, big ? .5 : .12);
    if (p.kind === 'pagoda') say('🧱 La pagoda de un abad se derrumba...', '#e8d8b8'); if (p.kind === 'pine' || p.kind === 'cyp' || p.kind === 'ginkgo') { tsSnd('crack', tsNear(p.x, p.y)); for (let i = 0; i < 16; i++) tsDebris(p.x + (Math.random() - .5) * 40, p.y - 30 - Math.random() * 40, 1, p.kind === 'ginkgo' ? ['#e0b830', '#c89820'] : ['#2c4432', '#3a5a36'], 60); }
    if (Math.random() < (big ? .9 : .35)) { const g = big ? 4 + Math.floor(Math.random() * 4) : 1 + Math.floor(Math.random() * 2); gold += g; floatTxt(p.x, p.y - 20, `+${g} 🪙`); }
  }
  function tsCrush(x, y, rad, dmg) { const V = city && city.ts; if (!V) return; V.byFoe = true; for (const p of V.props) if (!p.dead && Math.hypot(p.x - x, p.y - y) < rad + 10) tsPropDmg(p, p.kind === 'pagoda' ? dmg * .6 : dmg); for (const b of V.bld) if (!b.dead && tsBldDist(b, x, y) < rad) tsBldDmg(b, Math.min(dmg, 160) * .5, x, y, 'crack'); V.byFoe = false; }
  function tsBldDist(b, x, y) { const B = b.B, T = TILE, X0 = B.x0 * T, X1 = (B.x1 + 1) * T, Y0 = B.y0 * T, Y1 = (B.y1 + 1) * T; return Math.hypot(Math.max(X0 - x, 0, x - X1), Math.max(Y0 - y, 0, y - Y1)); }
  function tsBldDmg(b, dmg, x, y, mark) { // a hall takes the blow: chips of tile and plaster fly, the wall cracks or blackens where it was hit
    if (b.dead) return; const V = city.ts, B = b.B, T = TILE; b.hp -= dmg; b.hitT = .2; const mx = Math.max(B.x0 * T + 6, Math.min((B.x1 + 1) * T - 6, x)), my = Math.max(B.y0 * T + 6, Math.min((B.y1 + 1) * T - 6, y));
    if (mark && b.marks.length < 40 && Math.random() < .5) b.marks.push({ x: mx, y: my, k: mark, seed: Math.random() * 99, s: .7 + Math.random() * .6 });
    if (mark !== 'burn') tsDebris(mx, my, 3, ['#5c6664', '#8a2a1c', '#b4ae9e'], 110);
    if (b.hp <= 0) tsBldBreak(b);
  }
  const TS_BNAME = { '少林寺': 'La puerta Shanmen', '天王殿': 'El Salón de los Reyes Celestiales', '钟楼': 'La torre de la campana', '鼓楼': 'La torre del tambor', '大雄宝殿': 'El Gran Salón del Buda', '藏经阁': 'La Biblioteca de Sutras', '方丈': 'La casa del abad', '千佛殿': 'El Salón de los Mil Budas' };
  function tsBldBreak(b) { // it comes down: the roof caves in, dust everywhere, and what is left is a ruin you can walk through
    if (b.dead) return; b.dead = true; b.burn = 0; tsAngerNear((b.B.x0 + b.B.x1 + 1) / 2 * TILE, (b.B.y1 + 1) * TILE); const V = city.ts, B = b.B, T = TILE, X0 = B.x0 * T, X1 = (B.x1 + 1) * T, Y0 = B.y0 * T, Y1 = (B.y1 + 1) * T;
    for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) if (grid[y]) grid[y][x] = 0;
    tsRuin(mapCv.getContext('2d'), B, b.marks.some(m => m.k === 'burn'));
    for (let i = 0; i < 40; i++) smoke.push({ x: X0 + Math.random() * (X1 - X0), y: Y0 + Math.random() * (Y1 - Y0), vx: (Math.random() - .5) * 50, vy: -14 - Math.random() * 30, life: 0, max: 1.4 + Math.random() * 1.4, size: 12 + Math.random() * 8 });
    for (let i = 0; i < 6; i++) tsDebris(X0 + Math.random() * (X1 - X0), Y0 + Math.random() * (Y1 - Y0), 6, ['#5c6664', '#3e4644', '#8a2a1c', '#6a3a1e'], 220, true);
    b.marks = []; V.smolder.push({ X0, X1, Y0, Y1, t: 0 }); shake = Math.max(shake, 1.1); if (navigator.vibrate) navigator.vibrate([80, 40, 160]); tsSnd('stone', 1); tsSnd('crack', 1);
    say(`🏯 ¡${TS_BNAME[B.name] || 'El salón'} se derrumba!`, '#ffb070', true); const g = 10 + Math.floor(Math.random() * 10); gold += g; floatTxt((X0 + X1) / 2, Y0 + 20, `+${g} 🪙`);
  }
  function tsRuin(m, B, burnt) { // what is left of a hall: its stone platform, stumps of red pillars, a heap of grey tiles, fallen beams, blackened ground
    const T = TILE, X0 = B.x0 * T, X1 = (B.x1 + 1) * T, Y0 = B.y0 * T, Y1 = (B.y1 + 1) * T, W = X1 - X0, H = Y1 - Y0, sd = B.x0 * 31 + B.y0;
    tsBricks(m, X0, Y0, X1, Y1, [128, 132, 134], 16, 8); m.fillStyle = 'rgba(150,146,136,.55)'; m.fillRect(X0 + 6, Y0 + H * .35, W - 12, H * .6);
    tsPlatform(m, X0 + 4, X1 - 4, Y1 - 10, Y1, 0);
    if (burnt) { const g = m.createRadialGradient((X0 + X1) / 2, (Y0 + Y1) / 2, 10, (X0 + X1) / 2, (Y0 + Y1) / 2, Math.max(W, H) * .6); g.addColorStop(0, 'rgba(20,12,8,.7)'); g.addColorStop(1, 'rgba(20,12,8,0)'); m.fillStyle = g; m.fillRect(X0 - 20, Y0 - 20, W + 40, H + 40); }
    for (let k = 0; k < W * H / 90; k++) { const x = X0 + 8 + hash(k, sd) * (W - 16), y = Y0 + 8 + hash(sd, k) * (H - 20), r = hash(k, sd + 1); m.save(); m.translate(x, y); m.rotate(hash(k, sd + 2) * 6.28); m.fillStyle = r > .55 ? (r > .8 ? '#3e4644' : '#5c6664') : r > .3 ? '#8a7a68' : '#a8a294'; m.fillRect(-4, -2, 8 + r * 6, 3.6); m.restore(); }
    for (let k = 0; k < W / 40; k++) { const x = X0 + 14 + hash(k, sd + 3) * (W - 28), y = Y0 + H * .3 + hash(sd + 3, k) * H * .55; m.save(); m.translate(x, y); m.rotate((hash(k, sd + 4) - .5) * 2.4); m.fillStyle = burnt || k % 2 ? '#2a1a12' : '#7a2a1c'; m.fillRect(-W * .12, -3, W * .24, 6); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(-W * .12, 2, W * .24, 2); m.restore(); }
    const bays = B.bays || 3; for (let i = 0; i <= bays; i++) { const px = X0 + 8 + (W - 16) * i / bays, hh = 8 + hash(i, sd) * 16, py = Y1 - 10; m.fillStyle = burnt ? '#3a1a12' : '#9a3424'; m.beginPath(); m.moveTo(px - 3, py); m.lineTo(px - 3, py - hh); m.lineTo(px - 1, py - hh - 3); m.lineTo(px + 1, py - hh + 1); m.lineTo(px + 3, py - hh - 2); m.lineTo(px + 3, py); m.fill(); m.fillStyle = '#8a8478'; m.fillRect(px - 4, py - 2, 8, 3); }
    for (let k = 0; k < 4; k++) { const x = X0 + W * (.2 + k * .2), y = Y0 + H * .45; m.fillStyle = 'rgba(70,66,60,.35)'; m.beginPath(); m.ellipse(x, y, W * .12, H * .14, 0, 0, 7); m.fill(); }
    if (B.name) { m.save(); m.translate(X0 + W * .62, Y1 - 6); m.rotate(.3); m.fillStyle = '#1e2a3c'; m.fillRect(-16, -6, 32, 11); m.strokeStyle = '#c8a24a'; m.lineWidth = 1; m.strokeRect(-16, -6, 32, 11); m.restore(); } // the fallen name board
  }

  // ---------- drawing the things that stand in the world (sorted with you) ----------
  function tsPineDraw(c, x, y, s, seed, t) { // a mountain pine: a twisted trunk leaning out, flat layered pads of needles
    const sw = Math.sin(t * .9 + seed) * 1.5 * s, lean = (hash(seed, 1) - .5) * 30 * s;
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(x + 10 * s, y + 2, 34 * s, 9 * s, 0, 0, 7); c.fill();
    c.fillStyle = '#4a3a2c'; c.beginPath(); c.moveTo(x - 4 * s, y); c.quadraticCurveTo(x - 6 * s + lean * .3, y - 26 * s, x + lean - 2 * s, y - 52 * s); c.lineTo(x + lean + 3 * s, y - 52 * s); c.quadraticCurveTo(x + 4 * s + lean * .3, y - 26 * s, x + 5 * s, y); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(20,14,10,.5)'; c.lineWidth = .8; for (let k = 0; k < 6; k++) { const yy = y - 6 * s - k * 8 * s, xx = x + lean * (k / 7) * .9; c.beginPath(); c.moveTo(xx - 3 * s, yy); c.lineTo(xx + 3 * s, yy - 2 * s); c.stroke(); }
    const pads = [[-22, -40, 22], [18, -48, 20], [-6, -60, 18], [14, -70, 14], [-14, -30, 16], [26, -34, 14]];
    c.strokeStyle = '#4a3a2c'; c.lineWidth = 2 * s; for (const [px, py] of pads) { c.beginPath(); c.moveTo(x + lean * (-py / 60) * .8, y + py * s * .8); c.quadraticCurveTo(x + px * s * .5 + lean * .4, y + py * s * .9, x + px * s + lean * (-py / 70) + sw, y + py * s); c.stroke(); }
    for (const [px, py, r] of pads) { const cx = x + px * s + lean * (-py / 70) + sw, cy = y + py * s; c.fillStyle = '#26402a'; c.beginPath(); c.ellipse(cx, cy + 2 * s, r * s, r * .36 * s, 0, 0, 7); c.fill(); c.fillStyle = '#3a5a36'; c.beginPath(); c.ellipse(cx - 2 * s, cy, r * .9 * s, r * .3 * s, 0, 0, 7); c.fill(); c.fillStyle = '#56784a'; c.beginPath(); c.ellipse(cx - 4 * s, cy - 1.5 * s, r * .6 * s, r * .18 * s, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(30,50,30,.6)'; c.lineWidth = .6; c.beginPath(); for (let q = -3; q <= 3; q++) { c.moveTo(cx + q * r * .25 * s, cy - 1); c.lineTo(cx + q * r * .28 * s + 1, cy + r * .3 * s); } c.stroke(); }
  }
  function tsCypDraw(x, y, seed, t) { // an ancient cypress of the temple: a twisted, furrowed trunk and a tall dark crown
    const c = ctx, sw = Math.sin(t * .7 + seed) * 1.2;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 8, y + 2, 26, 8, 0, 0, 7); c.fill();
    c.fillStyle = '#5a4a3a'; c.beginPath(); c.moveTo(x - 7, y + 1); c.bezierCurveTo(x - 9, y - 14, x + 2, y - 22, x - 3, y - 40); c.lineTo(x + 4, y - 40); c.bezierCurveTo(x + 8, y - 24, x - 2, y - 14, x + 8, y + 1); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,22,16,.6)'; c.lineWidth = .9; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(x - 5 + k * 2.6, y); c.bezierCurveTo(x - 6 + k * 2.4, y - 14, x + k * 1.4, y - 24, x - 2 + k * 1.4, y - 40); c.stroke(); }
    for (let k = 0; k < 16; k++) { const a = hash(seed, k), yy = y - 34 - k * 5.4, r = 15 - Math.abs(k - 6) * 1.1 + a * 4, xx = x + (hash(k, seed) - .5) * 10 + sw * (k / 16); c.fillStyle = k % 3 === 0 ? '#22362a' : k % 3 === 1 ? '#2c4432' : '#355038'; c.beginPath(); c.ellipse(xx, yy, Math.max(5, r), Math.max(4, r * .55), 0, 0, 7); c.fill(); c.fillStyle = 'rgba(120,150,100,.25)'; c.beginPath(); c.ellipse(xx - r * .3, yy - r * .2, r * .4, r * .18, 0, 0, 7); c.fill(); }
  }
  function tsGinkgoDraw(x, y, t, V) { // the old ginkgo, golden in late autumn; its trunk is full of little holes from the monks' finger training
    const c = ctx; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 10, y + 3, 50, 14, 0, 0, 7); c.fill();
    c.fillStyle = '#6a5a48'; c.beginPath(); c.moveTo(x - 9, y + 2); c.quadraticCurveTo(x - 7, y - 30, x - 3, y - 54); c.lineTo(x + 5, y - 54); c.quadraticCurveTo(x + 8, y - 30, x + 10, y + 2); c.closePath(); c.fill();
    c.fillStyle = '#2a1e16'; for (let k = 0; k < 22; k++) { c.beginPath(); c.arc(x - 6 + hash(k, 81) * 13, y - 6 - hash(81, k) * 26, .8 + hash(k, 82) * .6, 0, 7); c.fill(); }
    c.strokeStyle = '#6a5a48'; c.lineWidth = 3; for (const [bx, by] of [[-30, -66], [28, -70], [-8, -86], [16, -60]]) { c.beginPath(); c.moveTo(x, y - 50); c.quadraticCurveTo(x + bx * .5, y + by * .8, x + bx, y + by); c.stroke(); }
    for (let k = 0; k < 26; k++) { const a = hash(k, 83) * 6.283, d = Math.sqrt(hash(83, k)) * 40, xx = x + Math.cos(a) * d * 1.2 + Math.sin(t + k) * .8, yy = y - 72 + Math.sin(a) * d * .55; c.fillStyle = ['#c89a20', '#e0b830', '#f0cc48', '#b88a18'][k % 4]; c.beginPath(); c.ellipse(xx, yy, 13 + hash(k, 84) * 6, 8 + hash(k, 85) * 4, 0, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,240,180,.25)'; for (let k = 0; k < 8; k++) { c.beginPath(); c.ellipse(x - 16 + hash(k, 86) * 24, y - 90 + hash(86, k) * 26, 8, 4, 0, 0, 7); c.fill(); }
  }
  function tsBronze(c, x, y, w, h, t, big) { // a bronze incense burner: green patina in the folds, handles, legs, sticks of incense smoking
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x + 3, y + 3, w * .8, w * .25, 0, 0, 7); c.fill();
    c.fillStyle = '#3a3228'; for (const sd of [-1, 0, 1]) { if (!big && sd === 0) continue; c.beginPath(); c.moveTo(x + sd * w * .4 - 3, y - h * .3); c.lineTo(x + sd * w * .46 - 2, y); c.lineTo(x + sd * w * .46 + 3, y); c.lineTo(x + sd * w * .4 + 3, y - h * .3); c.fill(); }
    const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#6a5a3a'); g.addColorStop(.35, '#9a8450'); g.addColorStop(1, '#3e3424'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x + w / 2, y - h); c.quadraticCurveTo(x + w * .55, y - h * .25, x + w * .38, y - h * .2); c.lineTo(x - w * .38, y - h * .2); c.quadraticCurveTo(x - w * .55, y - h * .25, x - w / 2, y - h); c.fill();
    c.fillStyle = 'rgba(90,150,130,.45)'; for (let k = 0; k < 7; k++) { c.beginPath(); c.ellipse(x - w * .4 + hash(k, w) * w * .8, y - h * .3 - hash(w, k) * h * .5, 3 + hash(k, 4) * 3, 1.4, 0, 0, 7); c.fill(); }
    c.strokeStyle = '#c8a860'; c.lineWidth = .8; c.beginPath(); c.moveTo(x - w * .46, y - h * .78); c.lineTo(x + w * .46, y - h * .78); c.stroke(); c.strokeStyle = 'rgba(40,30,20,.6)'; for (let xx = x - w * .4; xx < x + w * .4; xx += 6) { c.beginPath(); c.moveTo(xx, y - h * .74); c.lineTo(xx + 3, y - h * .6); c.lineTo(xx + 6, y - h * .74); c.stroke(); }
    c.fillStyle = '#5a4a30'; c.beginPath(); c.ellipse(x, y - h, w / 2, w * .14, 0, 0, 7); c.fill(); c.fillStyle = '#9a9488'; c.beginPath(); c.ellipse(x, y - h, w * .44, w * .1, 0, 0, 7); c.fill();
    c.strokeStyle = '#6a5a3a'; c.lineWidth = 3; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(x + sd * w * .36, y - h); c.lineTo(x + sd * w * .38, y - h - 8); c.lineTo(x + sd * w * .2, y - h - 8); c.stroke(); }
    for (let k = 0; k < (big ? 9 : 5); k++) { const sx = x - w * .3 + (k / (big ? 8 : 4)) * w * .6, sy = y - h - 1; c.strokeStyle = '#a8402a'; c.lineWidth = .9; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + (hash(k, 5) - .5) * 3, sy - 12); c.stroke(); c.fillStyle = '#ff8a3a'; c.beginPath(); c.arc(sx + (hash(k, 5) - .5) * 3, sy - 12, .8, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(235,235,235,.32)'; c.lineWidth = 1.4; for (let k = 0; k < 3; k++) { c.beginPath(); const sx = x + (k - 1) * w * .18; for (let z = 0; z < 16; z++) c.lineTo(sx + Math.sin(t * 1.4 + z * .45 + k * 2) * (2 + z * .5), y - h - 14 - z * 4); c.stroke(); }
  }
  function tsPropDraw(p, t) {
    const c = ctx, k = p.kind, sh = p.hitT > 0 ? Math.sin(t * 80) * 2 * p.hitT / .22 : 0; let x = p.x + sh; const y = p.y + (p.solid ? 10 : 0);
    if (p.heat > .3 && !p.dead && p.burn <= 0) { c.save(); c.globalAlpha = Math.min(.5, p.heat * .4); c.fillStyle = '#1a0a04'; c.beginPath(); c.ellipse(x, y - 8, 10, 6, 0, 0, 7); c.fill(); c.restore(); }
    c.save();
    if (k === 'dummy') { // the wooden dummy: a thick post with three arms and a bent leg, on two springy rails
      const w = p.shk * Math.sin(t * 40) * 1.4; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y, 13, 4, 0, 0, 7); c.fill(); c.fillStyle = '#5a3a22'; c.fillRect(x - 14, y - 34, 28, 3); c.fillRect(x - 14, y - 10, 28, 3); c.fillRect(x - 13, y - 34, 3, 34); c.fillRect(x + 10, y - 34, 3, 34);
      const g = c.createLinearGradient(x - 6, 0, x + 6, 0); g.addColorStop(0, '#6a4220'); g.addColorStop(.4, '#a8743a'); g.addColorStop(1, '#5a3418'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 6 + w, y - 46, 12, 44, 5); c.fill(); c.strokeStyle = 'rgba(40,24,10,.5)'; c.lineWidth = .7; for (let yy = y - 42; yy < y - 4; yy += 5) { c.beginPath(); c.moveTo(x - 5 + w, yy); c.quadraticCurveTo(x + w, yy + 1.4, x + 5 + w, yy); c.stroke(); }
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + w, y - 36); c.lineTo(x + 11 + w, y - 40); c.moveTo(x + w, y - 36); c.lineTo(x - 11 + w, y - 40); c.moveTo(x + w, y - 28); c.lineTo(x + 13 + w, y - 27); c.moveTo(x + w, y - 12); c.lineTo(x + 7 + w, y - 8); c.lineTo(x + 10 + w, y - 1); c.stroke(); }
    else if (k === 'sandbag') { const sw = Math.sin(t * 2 + p.x) * .08 + p.shk * Math.sin(t * 7) * .25; c.fillStyle = '#5a3a22'; c.fillRect(x - 12, y - 52, 3, 52); c.fillRect(x + 9, y - 52, 3, 52); c.fillRect(x - 12, y - 54, 24, 4); c.save(); c.translate(x, y - 50); c.rotate(sw); c.strokeStyle = '#7a6a4a'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 8); c.stroke(); c.fillStyle = '#b89a6a'; c.beginPath(); c.roundRect(-6, 8, 12, 28, 5); c.fill(); c.strokeStyle = 'rgba(80,60,30,.5)'; c.lineWidth = .7; c.beginPath(); c.moveTo(-6, 14); c.lineTo(6, 14); c.moveTo(-6, 30); c.lineTo(6, 30); c.stroke(); c.fillStyle = 'rgba(80,50,30,.3)'; c.beginPath(); c.ellipse(1, 22, 3, 5, 0, 0, 7); c.fill(); c.restore(); }
    else if (k === 'rack') { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x - 15, y - 2, 30, 4); c.fillStyle = '#6a3a1e'; c.fillRect(x - 15, y - 40, 3, 40); c.fillRect(x + 12, y - 40, 3, 40); c.fillRect(x - 16, y - 34, 32, 3); c.fillRect(x - 16, y - 12, 32, 3); for (let q = 0; q < 5; q++) { const wx = x - 11 + q * 5.5, kind = q % 3; c.strokeStyle = kind === 1 ? '#6a4a2a' : '#7a3418'; c.lineWidth = 2; c.beginPath(); c.moveTo(wx, y - 4); c.lineTo(wx + 1, y - 52 - (kind === 1 ? 6 : 0)); c.stroke(); if (kind === 1) { c.fillStyle = '#d8dce0'; c.beginPath(); c.moveTo(wx - 2, y - 58); c.lineTo(wx + 1, y - 66); c.lineTo(wx + 4, y - 58); c.fill(); c.fillStyle = '#c02a1e'; c.fillRect(wx - 1.6, y - 58, 3.6, 3); } if (kind === 2) { c.fillStyle = '#c8ccd0'; c.beginPath(); c.moveTo(wx - 1, y - 52); c.quadraticCurveTo(wx + 6, y - 50, wx + 5, y - 40); c.lineTo(wx + 1, y - 44); c.fill(); } } }
    else if (k === 'stonelock') { c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + 1, 9, 3, 0, 0, 7); c.fill(); c.fillStyle = '#8a8478'; c.beginPath(); c.roundRect(x - 7, y - 8, 14, 9, 2); c.fill(); c.strokeStyle = '#6a645a'; c.lineWidth = 2.4; c.beginPath(); c.arc(x, y - 8, 4.4, Math.PI, 0); c.stroke(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x - 6, y - 7, 12, 2); }
    else if (k === 'bricks') { const cut = p.cut > 0; for (let q = 0; q < 6; q++) { const yy = y - q * 3.4, top = q >= 4 && cut; c.fillStyle = q % 2 ? '#8a5a40' : '#9a6a4a'; if (top) { c.save(); c.translate(x, yy); for (const sd of [-1, 1]) { c.save(); c.translate(sd * (3 + p.cut * 6), 2); c.rotate(sd * p.cut * .5); c.fillRect(sd < 0 ? -9 : 0, -3, 9, 3); c.restore(); } c.restore(); } else c.fillRect(x - 9, yy - 3, 18, 3); c.fillStyle = 'rgba(0,0,0,.2)'; if (!top) c.fillRect(x - 9, yy - .6, 18, .6); } }
    else if (k === 'jar' || k === 'bonsai') { const big = k === 'jar'; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 2, y + 1, big ? 13 : 9, 4, 0, 0, 7); c.fill(); const g = c.createLinearGradient(x - 12, 0, x + 12, 0); g.addColorStop(0, big ? '#5a3a24' : '#3a5a6a'); g.addColorStop(.4, big ? '#8a5a34' : '#5a8aa0'); g.addColorStop(1, big ? '#3a2416' : '#2a3e4a'); c.fillStyle = g; c.beginPath(); if (big) { c.moveTo(x - 9, y - 26); c.quadraticCurveTo(x - 15, y - 14, x - 8, y); c.lineTo(x + 8, y); c.quadraticCurveTo(x + 15, y - 14, x + 9, y - 26); } else { c.moveTo(x - 9, y - 9); c.lineTo(x - 7, y); c.lineTo(x + 7, y); c.lineTo(x + 9, y - 9); } c.closePath(); c.fill();
      if (big) { c.fillStyle = '#3a2416'; c.beginPath(); c.ellipse(x, y - 26, 9, 3, 0, 0, 7); c.fill(); c.fillStyle = '#4a7a8a'; c.beginPath(); c.ellipse(x, y - 25.6, 7.4, 2.2, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - 3, y - 26, 4, .8); c.strokeStyle = 'rgba(255,220,180,.2)'; c.lineWidth = .8; c.beginPath(); c.moveTo(x - 11, y - 16); c.quadraticCurveTo(x, y - 13, x + 11, y - 16); c.stroke(); }
      else tsPineDraw(c, x, y - 9, .32, p.x | 0, t); }
    else if (k === 'bench') { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x - 15, y - 1, 30, 4); c.fillStyle = '#5a3a20'; c.fillRect(x - 13, y - 9, 3, 9); c.fillRect(x + 10, y - 9, 3, 9); c.fillStyle = '#8a5a30'; c.fillRect(x - 16, y - 12, 32, 4); c.fillStyle = '#a8743a'; c.fillRect(x - 16, y - 12, 32, 1.2); }
    else if (k === 'post') { const hgt = 13; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x, y + 1, 4, 1.6, 0, 0, 7); c.fill(); c.fillStyle = '#6a4220'; c.fillRect(x - 2.6, y - hgt, 5.2, hgt); c.fillStyle = '#a8743a'; c.beginPath(); c.ellipse(x, y - hgt, 2.6, 1.2, 0, 0, 7); c.fill(); }
    else if (k === 'lantern') { // a stone lantern: base, shaft, the firebox with its windows, a curled roof and a jewel on top
      c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x + 3, y + 1, 12, 4, 0, 0, 7); c.fill(); c.fillStyle = '#8a8478'; c.fillRect(x - 9, y - 5, 18, 5); c.fillStyle = '#9e988a'; c.fillRect(x - 3.5, y - 22, 7, 17); c.fillStyle = '#8a8478'; c.fillRect(x - 8, y - 25, 16, 3); c.fillStyle = '#a8a294'; c.fillRect(x - 6.5, y - 37, 13, 12); c.fillStyle = '#2a2018'; c.fillRect(x - 3.5, y - 34, 7, 7);
      const fl = .6 + Math.sin(t * 7 + p.x) * .15; c.fillStyle = `rgba(255,190,90,${fl})`; c.fillRect(x - 2.5, y - 33, 5, 5); c.fillStyle = '#7a756c'; c.beginPath(); c.moveTo(x - 12, y - 37); c.quadraticCurveTo(x - 6, y - 40, x - 4, y - 45); c.lineTo(x + 4, y - 45); c.quadraticCurveTo(x + 6, y - 40, x + 12, y - 37); c.closePath(); c.fill(); c.fillStyle = '#9e988a'; c.beginPath(); c.arc(x, y - 47, 2.6, 0, 7); c.fill(); c.fillStyle = 'rgba(100,130,80,.5)'; c.beginPath(); c.ellipse(x - 6, y - 38, 4, 1.4, 0, 0, 7); c.fill(); }
    else if (k === 'banner') { const sw = Math.sin(t * 2.2 + p.x * .1); c.fillStyle = '#3a2a1a'; c.fillRect(x - 1.2, y - 70, 2.4, 70); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(x, y - 71, 2.2, 0, 7); c.fill(); c.fillStyle = '#e0b030'; c.beginPath(); c.moveTo(x + 1, y - 66); for (let q = 0; q <= 6; q++) c.lineTo(x + 1 + q * 3 + Math.sin(t * 4 + q) * .8, y - 66 + Math.sin(q * .9 + t * 3) * 1.6 * sw); for (let q = 6; q >= 0; q--) c.lineTo(x + 1 + q * 3 + Math.sin(t * 4 + q) * .8, y - 26 + Math.sin(q * .9 + t * 3) * 1.6 * sw + q * .6); c.closePath(); c.fill(); c.fillStyle = '#a8282a'; c.fillRect(x + 1, y - 66, 19, 3); c.fillRect(x + 1, y - 29, 19, 3); c.fillStyle = '#8a2418'; c.font = 'bold 9px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('禅', x + 10, y - 53); c.fillText('武', x + 10, y - 40); }
    else if (k === 'stele') { // a stone stele on the back of a turtle (bixi): carved dragons at the top, columns of characters
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 4, y + 2, 18, 6, 0, 0, 7); c.fill(); c.fillStyle = '#7a756a'; c.beginPath(); c.ellipse(x, y - 4, 15, 8, 0, 0, 7); c.fill(); c.strokeStyle = '#5a564c'; c.lineWidth = .7; for (let q = 0; q < 6; q++) { const a = q / 6 * Math.PI + .2; c.beginPath(); c.moveTo(x + Math.cos(a) * 6, y - 4 - Math.sin(a) * 3); c.lineTo(x + Math.cos(a) * 13, y - 4 - Math.sin(a) * 6.5); c.stroke(); } c.fillStyle = '#8a8478'; c.beginPath(); c.ellipse(x, y + 3, 5, 3.6, 0, 0, 7); c.fill(); c.fillStyle = '#1a1612'; c.beginPath(); c.arc(x - 2, y + 2, .7, 0, 7); c.arc(x + 2, y + 2, .7, 0, 7); c.fill();
      const H = 46, top = y - 8 - H; c.fillStyle = '#8e897d'; c.fillRect(x - 9, top + 8, 18, H - 8); c.fillStyle = '#9e998c'; c.beginPath(); c.moveTo(x - 10, top + 10); c.quadraticCurveTo(x - 10, top, x, top - 1); c.quadraticCurveTo(x + 10, top, x + 10, top + 10); c.closePath(); c.fill(); c.strokeStyle = 'rgba(40,36,30,.55)'; c.lineWidth = .8; c.beginPath(); c.arc(x - 4, top + 5, 3, 0, 5); c.arc(x + 4, top + 5, 3, 3, 8); c.stroke(); c.fillStyle = '#b4ae9e'; c.fillRect(x - 9, top + 8, 18, 1.4);
      c.fillStyle = 'rgba(40,36,30,.55)'; for (let col = 0; col < 4; col++) for (let r = 0; r < 9; r++) if (hash(col + p.x, r) > .2) c.fillRect(x - 6 + col * 3.6, top + 13 + r * 3.6, 2, 2); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x - 9, top + 8, 4, H - 8); c.fillStyle = 'rgba(100,130,80,.35)'; c.beginPath(); c.ellipse(x + 5, y - 10, 4, 2, 0, 0, 7); c.fill(); }
    else if (k === 'table') { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x - 17, y + 1, 34, 4); c.fillStyle = '#4a1e14'; c.fillRect(x - 15, y - 10, 3, 11); c.fillRect(x + 12, y - 10, 3, 11); c.fillStyle = '#7a2a1c'; c.fillRect(x - 18, y - 14, 36, 5); c.fillStyle = '#c8a050'; c.fillRect(x - 18, y - 14, 36, 1); c.fillStyle = '#e8d8b0'; c.fillRect(x - 15, y - 9, 30, 6); c.fillStyle = '#c8a050'; c.fillRect(x - 15, y - 9, 30, 1);
      for (const [ox, col] of [[-10, '#e8a030'], [-3, '#d84a2a'], [10, '#e8c040']]) { c.fillStyle = '#d8d0c0'; c.beginPath(); c.ellipse(x + ox, y - 15, 4, 1.4, 0, 0, 7); c.fill(); c.fillStyle = col; for (let q = 0; q < 3; q++) { c.beginPath(); c.arc(x + ox - 1.6 + q * 1.6, y - 17 - (q === 1 ? 1.6 : 0), 1.7, 0, 7); c.fill(); } } c.fillStyle = '#8a7a50'; c.fillRect(x + 3, y - 20, 4, 6); c.strokeStyle = '#a8402a'; c.lineWidth = .7; c.beginPath(); c.moveTo(x + 5, y - 20); c.lineTo(x + 5, y - 28); c.stroke(); c.strokeStyle = 'rgba(230,230,230,.3)'; c.beginPath(); for (let z = 0; z < 10; z++) c.lineTo(x + 5 + Math.sin(t * 1.5 + z * .6) * 2, y - 29 - z * 3); c.stroke(); }
    else if (k === 'bamboo') { for (let q = 0; q < 7; q++) { const bx = x - 10 + q * 3.4, hh = 50 + hash(q, p.x) * 30, sw = Math.sin(t * 1.4 + q) * 2; c.strokeStyle = q % 2 ? '#6a8a3a' : '#7a9a44'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(bx, y); c.quadraticCurveTo(bx, y - hh * .6, bx + sw, y - hh); c.stroke(); c.strokeStyle = '#4a6a2a'; c.lineWidth = 2.6; for (let z = 10; z < hh; z += 11) { c.beginPath(); c.moveTo(bx - 1.3 + sw * z / hh, y - z); c.lineTo(bx + 1.3 + sw * z / hh, y - z); c.stroke(); } c.fillStyle = '#5a8a3a'; for (let z = 0; z < 4; z++) { const ly = y - hh * (.55 + z * .12), lx = bx + sw * (.55 + z * .12); c.beginPath(); c.ellipse(lx + (z % 2 ? 5 : -5), ly, 6, 1.6, z % 2 ? .4 : -.4, 0, 7); c.fill(); } } }
    else if (k === 'bucket') { for (const sd of [-1, 1]) { c.fillStyle = '#7a5a32'; c.beginPath(); c.moveTo(x + sd * 6 - 5, y - 9); c.lineTo(x + sd * 6 + 5, y - 9); c.lineTo(x + sd * 6 + 4, y); c.lineTo(x + sd * 6 - 4, y); c.fill(); c.fillStyle = '#9ac8e0'; c.fillRect(x + sd * 6 - 4.4, y - 9, 8.8, 1.4); } c.strokeStyle = '#8a6a3a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 14, y - 4); c.lineTo(x + 14, y - 10); c.stroke(); }
    else if (k === 'redlamp') { const sw = Math.sin(t * 1.8 + p.x * .05) * .12 + p.shk * Math.sin(t * 9) * .3; c.translate(x, y - 34); c.rotate(sw); c.strokeStyle = '#3a2a1a'; c.lineWidth = .7; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -4); c.stroke(); c.fillStyle = '#2a201a'; c.fillRect(-3, -4, 6, 2); c.fillStyle = '#d8342a'; c.beginPath(); c.ellipse(0, 3, 6.5, 6, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,180,90,.35)'; c.beginPath(); c.ellipse(-1.4, 2, 3, 4.4, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(120,20,10,.6)'; c.lineWidth = .5; c.beginPath(); c.ellipse(0, 3, 3, 6, 0, 0, 7); c.stroke(); c.fillStyle = '#2a201a'; c.fillRect(-3, 8.6, 6, 1.6); c.strokeStyle = '#e8c050'; c.lineWidth = .8; c.beginPath(); for (let q = -2; q <= 2; q++) { c.moveTo(q, 10); c.lineTo(q * 1.2, 15); } c.stroke(); }
    else if (k === 'pagoda') tsPagodaDraw(c, x, y, p);
    else if (k === 'pine') tsPineDraw(c, x, y - 2, 1, p.cx * 7 + p.cy, t);
    else if (k === 'cyp') tsCypDraw(x, y - 2, p.cx * 3 + p.cy, t);
    else if (k === 'ginkgo') tsGinkgoDraw(x, y - 2, t);
    else if (k === 'lion') tsLion(c, x, y - 2, p.cx < 24 ? 1 : -1);
    else if (k === 'ding' || k === 'cauldron') tsBronze(c, x, y, k === 'ding' ? 40 : 56, k === 'ding' ? 26 : 34, t, k === 'cauldron');
    else if (k === 'sign') tsSignDraw(c, x, y, p.dir, p.txt, t);
    c.restore();
  }
  function tsSignDraw(c, x, y, dir, txt, t) { // a weathered wooden signpost: a post, a plank shaped as an arrow (or crossed out in red), carved letters
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 2, y + 1, 7, 2.4, 0, 0, 7); c.fill(); c.fillStyle = '#5a3c22'; c.fillRect(x - 1.6, y - 30, 3.2, 30); c.fillStyle = 'rgba(255,220,170,.2)'; c.fillRect(x - 1.6, y - 30, 1, 30);
    c.font = 'bold 8px system-ui'; const w = Math.max(30, c.measureText(txt).width + 14), y0 = y - 34, h = 13; c.save(); c.translate(x, y0);
    if (dir === 'u') { c.fillStyle = '#9a6e3e'; c.beginPath(); c.moveTo(-w / 2, -h / 2 + 4); c.lineTo(-6, -h / 2 + 4); c.lineTo(0, -h / 2 - 4); c.lineTo(6, -h / 2 + 4); c.lineTo(w / 2, -h / 2 + 4); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath(); }
    else if (dir === 'x') { c.fillStyle = '#8a6a44'; c.beginPath(); c.rect(-w / 2, -h / 2, w, h); }
    else { const sd = dir === 'r' ? 1 : -1; c.fillStyle = '#9a6e3e'; c.beginPath(); c.moveTo(-sd * w / 2, -h / 2); c.lineTo(sd * (w / 2 - 6), -h / 2); c.lineTo(sd * (w / 2 + 2), 0); c.lineTo(sd * (w / 2 - 6), h / 2); c.lineTo(-sd * w / 2, h / 2); c.closePath(); }
    c.fill(); c.strokeStyle = '#3a2614'; c.lineWidth = 1; c.stroke(); c.strokeStyle = 'rgba(60,36,16,.4)'; c.lineWidth = .5; c.beginPath(); c.moveTo(-w / 2 + 2, -2); c.lineTo(w / 2 - 6, -2.6); c.moveTo(-w / 2 + 3, 3); c.lineTo(w / 2 - 8, 3.4); c.stroke();
    c.fillStyle = '#2a1a0c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, dir === 'r' ? -2 : dir === 'l' ? 2 : 0, .5);
    if (dir === 'x') { c.strokeStyle = 'rgba(200,40,30,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-w / 2 + 2, -h / 2 + 2); c.lineTo(w / 2 - 2, h / 2 - 2); c.moveTo(w / 2 - 2, -h / 2 + 2); c.lineTo(-w / 2 + 2, h / 2 - 2); c.stroke(); c.fillStyle = '#f0e0c0'; c.font = 'bold 7px system-ui'; c.fillText('Por aquí no', 0, h / 2 + 6); }
    c.restore();
  }
  function tsPagodaDraw(c, x, y, p) { // a stupa of an old abbot: a brick base, a body with a niche and a stone tablet, rings of corbelled eaves, and a spire
    const n = p.tiers, w0 = p.w, bodyH = 18 + n * 2;
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 6, y + 3, w0 * .9, w0 * .3, 0, 0, 7); c.fill();
    c.fillStyle = '#8a7c68'; c.fillRect(x - w0 / 2 - 3, y - 7, w0 + 6, 7); c.fillStyle = '#a89a86'; c.fillRect(x - w0 / 2 - 3, y - 7, w0 + 6, 1.4);
    let yy = y - 7; const g = c.createLinearGradient(x - w0 / 2, 0, x + w0 / 2, 0); g.addColorStop(0, '#b8aa94'); g.addColorStop(.5, '#a0927e'); g.addColorStop(1, '#6e6252'); c.fillStyle = g; c.fillRect(x - w0 / 2, yy - bodyH, w0, bodyH);
    c.strokeStyle = 'rgba(60,50,40,.35)'; c.lineWidth = .6; for (let q = yy - 3; q > yy - bodyH; q -= 3.2) { c.beginPath(); c.moveTo(x - w0 / 2, q); c.lineTo(x + w0 / 2, q); c.stroke(); }
    c.fillStyle = '#2a2018'; c.beginPath(); c.moveTo(x - 3.5, yy - 2); c.lineTo(x - 3.5, yy - 10); c.arc(x, yy - 10, 3.5, Math.PI, 0); c.lineTo(x + 3.5, yy - 2); c.fill(); c.fillStyle = '#c8c2b0'; c.fillRect(x - 3, yy - bodyH + 3, 6, 8); c.fillStyle = 'rgba(40,36,30,.6)'; for (let q = 0; q < 3; q++) c.fillRect(x - 1, yy - bodyH + 4 + q * 2.4, 2, 1.3);
    yy -= bodyH; let w = w0;
    for (let i = 0; i < n; i++) { c.fillStyle = '#7e705e'; c.beginPath(); c.moveTo(x - w / 2 - 4, yy); c.lineTo(x + w / 2 + 4, yy); c.lineTo(x + w / 2 + 1, yy - 4); c.lineTo(x - w / 2 - 1, yy - 4); c.fill(); c.fillStyle = '#9a8c78'; c.fillRect(x - w / 2 - 4, yy - 1, w + 8, 1.4); c.fillStyle = 'rgba(40,30,20,.5)'; for (let q = x - w / 2 - 3; q < x + w / 2 + 3; q += 2.6) c.fillRect(q, yy - .4, 1.2, 1); w *= .88; c.fillStyle = g; c.fillRect(x - w / 2, yy - 9, w, 5); yy -= 9; if (hash(i, p.x | 0) > .7) { c.fillStyle = 'rgba(90,120,60,.7)'; c.beginPath(); c.ellipse(x + (hash(p.x | 0, i) - .5) * w, yy + 5, 3, 1.6, 0, 0, 7); c.fill(); } }
    c.fillStyle = '#7e705e'; c.beginPath(); c.ellipse(x, yy, w * .45, 3.6, 0, 0, 7); c.fill(); c.fillStyle = '#6a5e4e'; c.beginPath(); c.ellipse(x, yy - 4, w * .3, 5, 0, 0, 7); c.fill(); c.fillStyle = '#5a4a3a'; c.fillRect(x - 1, yy - 18, 2, 14); for (let q = 0; q < 4; q++) { c.beginPath(); c.ellipse(x, yy - 8 - q * 2.6, 3 - q * .5, 1, 0, 0, 7); c.fill(); } c.beginPath(); c.arc(x, yy - 19, 2, 0, 7); c.fill();
  }
  function tsGateRoof(t) { const T = TILE, sx = 21 * T, sy = 67 * T, w = 6 * T, h = 4 * T - 14; ctx.drawImage(mapCv, sx, sy, w, h, sx, sy, w, h); } // the roof of the gate drawn again over you while you walk through it
  function tsSorted(objs, t) {
    const V = city && city.ts; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: 1e4, h: 1e4 }, vis = (x, y, up) => x > v.x - 90 && x < v.x + v.w + 90 && y > v.y - 30 && y < v.y + v.h + (up || 120);
    for (const p of V.props) if (!p.dead && vis(p.x, p.y, p.kind === 'pagoda' || p.kind === 'ginkgo' || p.kind === 'cyp' ? 260 : 140)) objs.push({ y: p.y + (p.solid ? 10 : 0) + (p.kind === 'redlamp' ? -20 : 0), draw: () => tsPropDraw(p, t) });
    for (const M of V.amb) if (!M.gone && vis(M.x, M.y, 80)) objs.push({ y: M.y, draw: () => tsAmbDraw(M, t) });
    if (!V.bld[0].dead && vis(24 * T, 72 * T, 160)) objs.push({ y: 72 * T, draw: () => tsGateRoof(t) });
    if (V.planted) objs.push({ y: V.planted.y, draw: () => { const P = V.planted; tsItem(ctx, 'staff', P.x, P.y - 26, -Math.PI / 2 + .06, .5, 1, t); } });
  }

  // ---------- the monks of the temple ----------
  const TS_LINES = { meditate: 'Om... respira, dragón.', sweep: 'Cuidado, acabo de barrer.', water: 'Mil escalones, dos cubos...', finger: '...ochocientos doce...', mabu: '¡Ha! ¡Ha! ¡Ha!', dummy: 'Un golpe, mil veces.', bricks: '¡Hiaa!', lock: 'La piedra no pesa si el Qi fluye.', incense: 'Amituofo.', bell: 'La campana llama a la oración.', drum: 'El tambor marca la tarde.', posts: 'Si caigo, empiezo otra vez.', kick: '¡Más alto!', staff: 'El bastón es el rey de las armas.', spear: 'La lanza no perdona.', poke: 'El ginkgo me tiene paciencia.', spar: '¡Otra vez!', sandbag: 'El saco nunca se queja.' };
  const TS_ITEM = { staff: 'staff', spear: 'spear', sweep: 'broom', lock: 'lock', incense: 'incense', meditate: 'beads', drum: 'sticks', bell: 'rope', block: 'staff' };
  function tsAmbMake(a, x, y, f, path) {
    const grey = ['sweep', 'water', 'meditate', 'incense', 'kneel', 'bell', 'drum', 'poke'].includes(a), col = Object.assign({}, grey ? TS_GREY : TS_OCHRE);
    if (!grey && hash(x * 7 | 0, y * 3 | 0) > .5) { col.robe = '#d0943c'; col.robe2 = '#a06a24'; }
    return { act: a, x: x * TILE, y: y * TILE, f, ph: hash(x * 13 | 0, y * 5 | 0) * 6, col, it: TS_ITEM[a], old: ['meditate', 'incense', 'kneel'].includes(a) || hash(x | 0, y | 0) > .8, wk: 0, path: path ? { x0: (path.x0 || x) * TILE, x1: (path.x1 || x) * TILE, y0: (path.y0 || y) * TILE, y1: (path.y1 || y) * TILE } : null, dir: 1, watch: 0, say: 0, line: '', said: false, bow: 0, hp: 1 };
  }
  const TS_ANGRY = ['¡Defiéndete, dragón!', '¡Has golpeado a un monje!', '¡Hermanos, a mí!', '¡Basta de entrenar!', 'Amituofo... ¡ahora verás!'];
  const TS_BROKE = ['¡Eso era sagrado!', '¡Lo rompiste, dragón!', '¡Pagarás por eso!', '¡Cuánto nos costó construirlo!'];
  function tsAngerNear(x, y) { // you broke something: the nearest monk who saw it comes for you
    const V = city && city.ts; if (!V || V.byFoe || V.ph === 'intro' || V.ph === 'dying' || V.ph === 'won') return; let best = null, bd = 240; for (const M of V.amb) { if (M.gone || M.act === 'block' || M.act === 'mini' || (M.act === 'kneel' && V.ph === 'fight')) continue; const dd = Math.hypot(M.x - x, M.y - y); if (dd < bd) { bd = dd; best = M; } } if (best) tsProvoke(best, 0, TS_BROKE);
  }
  function tsProvoke(M, dmg, lines) { // you hit a monk who was minding his own business: he and the ones beside him stop training and fight
    const V = city.ts; if (V.ph === 'intro' || V.ph === 'dying' || V.ph === 'won' || M.gone) return; const T = TILE, near = V.amb.filter(o => !o.gone && o !== M && o.act !== 'block' && o.act !== 'mini' && Math.hypot(o.x - M.x, o.y - M.y) < 70);
    let first = null; for (const o of [M].concat(near)) { o.gone = true; const k = o.it === 'staff' ? 'staff' : o.it === 'spear' ? 'spear' : o.it === 'broom' ? 'staff' : 'fist', h = tsSpawnFoe(k, o.x / T, o.y / T, o.x / T, o.y / T); h.ws = 'walk'; h.cdA = .5; h.face = dragon.x > h.x ? 1 : -1; h.col = o.col; h.old = o.old; h.itm = o.it === 'staff' || o.it === 'spear' || o.it === 'broom' ? o.it : null; if (o === M) { h.hp -= dmg; if (dmg) h.hurtFlash = .2; first = h; } if (o.act === 'spar') { const p2 = tsSpawnFoe('fist', o.x / T - o.f * .7, o.y / T, o.x / T - o.f * .7, o.y / T); p2.ws = 'walk'; p2.col = o.col; p2.itm = null; } }
    V.amb = V.amb.filter(o => !o.gone); if (first) { const L = lines || TS_ANGRY; tsSay(first, L[Math.floor(Math.random() * L.length)], 2.4); }
  }
  const TS_EV = [ // where you are -> who comes, and from where they leap down (tiles)
    { at: d => d.y < 79.5 * TILE, say: '¡Alto, dragón! El templo no es lugar para el fuego.', who: [['staff', 21, 74.6, 21, 69], ['staff', 27, 74.6, 27, 69], ['fist', 24, 75.6, 24, 69.4]] },
    { at: d => d.y < 65.5 * TILE && d.x > 12 * TILE && d.x < 36 * TILE, say: '¡Hermanos, el dragón ha cruzado la puerta!', who: [['fist', 16.5, 60.6, 11.6, 60.6], ['fist', 31.5, 60.6, 36.4, 60.6], ['staff', 19, 57, 19, 51.6], ['staff', 29, 57, 29, 51.6], ['spear', 24, 55, 24, 51.6]] },
    { at: d => d.x < 11 * TILE && d.y < 69 * TILE && d.y > 24 * TILE, say: '¡Al campo de entrenamiento no!', who: [['staff', 6, 46.5, 11.5, 46.5], ['spear', 8, 35, 11.5, 35], ['fist', 5, 55, 11.5, 55]] },
    { at: d => d.y < 45.5 * TILE && d.x > 12 * TILE && d.x < 36 * TILE, say: '¡Toquen la campana! ¡Que despierte todo el templo!', alarm: true, who: [['spade', 24, 37.6, 24, 31.6], ['fist', 17, 42.6, 17, 46], ['fist', 31, 42.6, 31, 46], ['spear', 19, 36.4, 14.6, 36.4], ['spear', 29, 36.4, 32.6, 36.4]] },
    { at: d => d.x > 36.5 * TILE && d.y < 69 * TILE && d.y > 12 * TILE, say: '¡No profanes las tumbas de los abades!', who: [['staff', 41, 44, 36.4, 44], ['fist', 40, 30.5, 36.4, 30.5], ['spade', 41.5, 60.5, 36.4, 60.5]] },
    { at: d => d.y < 31.5 * TILE && d.y > 22.5 * TILE, say: 'Nadie llega al maestro sin pasar por nosotros.', who: [['staff', 13.4, 24.2, 13.4, 21.6], ['staff', 34.6, 24.2, 34.6, 21.6], ['spear', 19.5, 23.7, 19.5, 21.6], ['spear', 28.5, 23.7, 28.5, 21.6]] }
  ];
  const TS_FK = { // the warrior monks: reach, wind-up, strike, recovery, damage (x the boss's blow), speed, life (seconds of a boss), robe
    fist: { rg: 30, wu: .32, hit: .42, rec: .45, dm: .32, sp: 76, hp: 3, robe: '#c98a34', robe2: '#9a6420', it: null },
    staff: { rg: 58, wu: .5, hit: .32, rec: .55, dm: .5, sp: 62, hp: 4, robe: '#b87a2c', robe2: '#8a5418', it: 'staff' },
    spear: { rg: 80, wu: .55, hit: .26, rec: .6, dm: .55, sp: 58, hp: 4, robe: '#8c8a80', robe2: '#5e5c54', it: 'spear' },
    spade: { rg: 64, wu: .8, hit: .3, rec: .85, dm: .95, sp: 44, hp: 8, robe: '#7a4a2a', robe2: '#4e2e18', it: 'spade' }
  };
  function tsSpawnFoe(k, x, y, fx, fy) {
    const K = TS_FK[k], L = TS_L(), T = TILE; spawnHero('apprentice', fx * T, fy * T); const h = heroes[heroes.length - 1], HP = bossPool(L, K.hp);
    Object.assign(h, { tsF: k, r: k === 'spade' ? 11 : 9, speed: 0, dmg: bossDmgAt(L) * K.dm, maxHp: HP, hp: HP, ws: 'in', wt: 0, cdA: .7 + Math.random() * .9, ph: Math.random() * 6, walk: 0, z: 0, sx: fx * T, sy: fy * T, tx: x * T, ty: y * T, noLoot: true, ai: tsFoeAI, drawFn: tsFoeDraw, onKill: tsFoeKill });
    h.face = dragon.x < h.tx ? -1 : 1; return h;
  }
  function tsHurt(x, y, dmg, px, py, pow) { const d = dragon; if (d.dead || d.fly || d.inv > 0) return false; hurtDragon({ x, y, dmg }); nudge(d, d.x - px || 1, d.y - py, pow || 220, .14); return true; }
  function tsFoeAI(h, dt) {
    const K = TS_FK[h.tsF], d = dragon, V = city.ts; h.wt += dt; h.vx = h.vy = 0;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1;
    if (h.ws === 'in') { const k = Math.min(1, h.wt / .55); h.x = h.sx + (h.tx - h.sx) * k; h.y = h.sy + (h.ty - h.sy) * k; h.z = Math.sin(k * Math.PI) * 50 * (1 - k * .3); if (k >= 1) { h.z = 0; h.ws = 'walk'; h.wt = 0; for (let q = 0; q < 6; q++) V.dust.push({ x: h.x + (Math.random() - .5) * 20, y: h.y, vx: (Math.random() - .5) * 70, vy: -10, t: 0, life: .5, r: 4 }); } return; }
    if (h.ws === 'out') { h.z += dt * 260; h.y -= dt * 80; if (h.wt > .6) { h.gone = true; h.state = 'dead'; h.deadT = 9; } return; }
    if (d.dead) { h.ws = 'walk'; return; }
    if (h.ws === 'walk') {
      h.face = dx > 0 ? 1 : -1; const want = K.rg * .78; let mx = 0, my = 0;
      if (dist > want) { mx = dx / dist; my = dy / dist; } else if (dist < want * .5) { mx = -dx / dist * .6; my = -dy / dist * .6; }
      const sd = Math.sin(h.t * .7 + h.ph); mx += -dy / dist * sd * .5; my += dx / dist * sd * .5;
      for (const o of heroes) if (o !== h && (o.tsF || o.tsB) && o.state !== 'dead') { const ox = h.x - o.x, oy = h.y - o.y, od = Math.hypot(ox, oy); if (od < 30 && od > 0) { mx += ox / od * .9; my += oy / od * .9; } }
      const l = Math.hypot(mx, my); if (l > .05) { h.vx = mx / l * K.sp; h.vy = my / l * K.sp; moveBody(h, dt, h.r); h.walk += dt * K.sp / 8; }
      h.cdA -= dt; if (h.cdA <= 0 && dist < K.rg + 10) { h.ws = 'wu'; h.wt = 0; h.ax = dx / dist; h.ay = dy / dist; h.hitN = 0; if (Math.random() < .3) tsSnd('kiai', tsNear(h.x, h.y) * .6); } }
    else if (h.ws === 'wu') { h.face = h.ax > 0 ? 1 : -1; if (h.wt > K.wu) { h.ws = 'hit'; h.wt = 0; } }
    else if (h.ws === 'hit') {
      const ax = h.ax, ay = h.ay, inFront = dx * ax + dy * ay > -6;
      if (h.tsF === 'fist') { h.vx = ax * 90; h.vy = ay * 90; moveBody(h, dt, h.r); const n = Math.floor(h.wt / .14); if (n > h.hitN - 1 && h.hitN < 3) { h.hitN++; tsSnd('whoosh', tsNear(h.x, h.y) * .4); if (dist < K.rg + 10 && inFront) tsHurt(h.x, h.y, h.dmg, h.x, h.y, 160); } }
      else if (h.tsF === 'staff') { if (!h.hitN && h.wt > .1) { h.hitN = 1; tsSnd('whoosh', tsNear(h.x, h.y) * .6); if (dist < 64 && dx * ax + dy * ay > dist * -.2) tsHurt(h.x, h.y, h.dmg, h.x, h.y, 260); tsCrush(h.x + ax * 40, h.y + ay * 30, 22, 30); } }
      else if (h.tsF === 'spear') { if (!h.hitN && h.wt > .07) { h.hitN = 1; tsSnd('whoosh', tsNear(h.x, h.y) * .5); const L = 86, q = Math.max(0, Math.min(1, (dx * ax + dy * ay) / L)), px = h.x + ax * L * q, py = h.y + ay * L * q; if (Math.hypot(d.x - px, d.y - py) < 17) tsHurt(px, py, h.dmg, h.x, h.y, 240); } }
      else if (h.tsF === 'spade') { if (!h.hitN && h.wt > .1) { h.hitN = 1; const cx = h.x + ax * 40, cy = h.y + ay * 30; tsSnd('stone', tsNear(cx, cy)); shake = Math.max(shake, .35); for (let q = 0; q < 10; q++) { const a = Math.random() * 6.283; V.dust.push({ x: cx + Math.cos(a) * 14, y: cy + Math.sin(a) * 6, vx: Math.cos(a) * 80, vy: Math.sin(a) * 30 - 10, t: 0, life: .6, r: 5 }); } tsAddScar({ k: 'crack', x: cx, y: cy, s: .7, seed: Math.random() * 99, t: 0 }); if (Math.hypot(d.x - cx, (d.y - cy) * 1.2) < 38) tsHurt(cx, cy, h.dmg, cx, cy, 300); tsCrush(cx, cy, 34, 80); } }
      if (h.wt > K.hit) { h.ws = 'rec'; h.wt = 0; } }
    else if (h.ws === 'rec') { if (h.wt > K.rec) { h.ws = 'walk'; h.cdA = .8 + Math.random() * 1; } }
  }
  function tsFoePose(h, t) {
    const K = TS_FK[h.tsF], k = h.tsF, w = h.walk, st = h.ws, q = Math.min(1, h.wt / (st === 'wu' ? K.wu : st === 'hit' ? K.hit : K.rec));
    let P;
    if (k === 'fist') { P = st === 'wu' ? tsP({ cr: .6, ln: -.1, fx: 6, bx: -7, aF: -.45, eF: 2.3, aB: 1.2, eB: 1.6 }) : st === 'hit' ? (() => { const n = Math.floor(h.wt / .14) % 2, e = Math.sin(Math.min(1, (h.wt % .14) / .1) * Math.PI); return tsP({ cr: .6, ln: .25, fx: 9, bx: -7, aF: n ? -.4 : -.4 + 1.95 * e, eF: n ? 2.3 : 2.3 * (1 - e), aB: n ? -.4 + 1.95 * e : -.4, eB: n ? 2.3 * (1 - e) : 2.3 }); })() : tsP({ cr: .45, fx: 6, bx: -6, aF: 1.3, eF: 1.7, aB: .8, eB: 1.9 }); }
    else if (k === 'staff') { P = st === 'wu' ? tsP({ cr: .3, ln: -.15, fx: 6, bx: -6, aF: 2.8, eF: .3, aB: 2.5, eB: .5, ia: -2.1 - q * .4, ig: .3 }) : st === 'hit' ? tsP({ cr: .7, ln: .3, fx: 10, bx: -7, aF: 2.8 - 1.5 * tsEz(q * 3), eF: .2, aB: 2.4 - 1.4 * tsEz(q * 3), eB: .5, ia: -2.4 + 3.3 * tsEz(q * 3), ig: .3 }) : st === 'rec' ? tsP({ cr: .6, ln: .2, fx: 9, bx: -7, aF: 1.3, eF: .2, aB: 1, eB: .5, ia: .9 - .9 * q, ig: .3 }) : tsP({ cr: .35, fx: 6, bx: -6, aF: 1.2, eF: .9, aB: .6, eB: 1.4, ia: -.45, ig: .35 }); P.it = 'staff'; }
    else if (k === 'spear') { P = st === 'wu' ? tsP({ cr: .5, ln: -.15, fx: 7, bx: -7, aF: .3, eF: 2, aB: .8, eB: 1.4, ia: -.08, ig: .45 }) : st === 'hit' ? tsP({ cr: .7, ln: .3, fx: 11, bx: -8, aF: 1.55, eF: 0, aB: 1.2, eB: .5, ia: -.04, ig: .3 }) : tsP({ cr: .4, fx: 7, bx: -6, aF: 1, eF: 1.3, aB: .7, eB: 1.5, ia: -.12, ig: .38 }); P.it = 'spear'; }
    else { P = st === 'wu' ? tsP({ cr: .2, ln: -.2, fx: 6, bx: -7, aF: 3, eF: .2, aB: 2.7, eB: .4, ia: -2.5, ig: .35 }) : st === 'hit' ? tsP({ cr: 1, ln: .4, fx: 10, bx: -8, aF: 3 - 1.8 * tsEz(q * 3), eF: .1, aB: 2.7 - 1.6 * tsEz(q * 3), eB: .3, ia: -2.5 + 3.4 * tsEz(q * 3), ig: .35 }) : st === 'rec' ? tsP({ cr: .9, ln: .35, fx: 10, bx: -8, aF: 1.2, eF: .1, aB: 1.1, eB: .3, ia: .9, ig: .35 }) : tsP({ cr: .2, fx: 5, bx: -5, aF: 2.4, eF: 1.6, aB: 2.2, eB: 1.8, ia: -2.3, ig: .55 }); P.it = 'spade'; }
    if (st === 'walk' && Math.hypot(h.vx, h.vy) > 5) tsWalkLegs(P, w, 5);
    if (st === 'in' || st === 'out') { P.fx = 6; P.fy = -6; P.bx = -4; P.by = -8; P.aF = 2.6; P.aB = 2.4; P.cr = .4; }
    return P;
  }
  function tsFoeDraw(h, t) {
    if (h.gone) return; const K = TS_FK[h.tsF], P = tsFoePose(h, t); let al = 1, rot = 0;
    if (h.state === 'dead') { const k = Math.min(1, h.deadT / .35); rot = -h.face * Math.PI / 2 * tsEz(k); al = Math.max(0, 1 - Math.max(0, h.deadT - 1.1) / .5); }
    Object.assign(P, { x: h.x, y: h.y, f: h.face, z: h.z || 0, robe: h.col ? h.col.robe : K.robe, robe2: h.col ? h.col.robe2 : K.robe2, sash: h.col ? h.col.sash : '#4a2a14', fl: h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0 && h.state !== 'dead', rot, al, ph: h.ph, marks: h.old || h.tsF === 'spade', bare: h.tsF === 'spade' && !h.col });
    if (h.itm !== undefined) P.it = h.itm;
    if (h.state !== 'dead' && h.burn > 0) P.fl = P.fl || Math.floor(h.t * 12) % 2 === 0;
    tsFig(P, t);
    if (h.ws === 'wu' && h.state !== 'dead') { ctx.fillStyle = 'rgba(255,240,200,.9)'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 50 - (h.z || 0)); }
  }
  function tsFoeKill(h) { if (Math.random() < .6) { const g = 1 + Math.floor(Math.random() * 3); gold += g; floatTxt(h.x, h.y - 30, `+${g} 🪙`); } return false; }

  // ---------- the master ----------
  function tsSpawnBoss() {
    const V = city.ts, L = TS_L(), HP = bossPool(L, 80);
    spawnHero('apprentice', TS_MX, TS_MY); const h = heroes[heroes.length - 1];
    Object.assign(h, { tsB: true, boss: true, bossName: 'El Maestro Shaolin', barCol: '#e0a838', barColE: '#ff6a3a', enrageTag: ' · Qi desatado', r: 13, speed: 0, dmg: bossDmgAt(L), maxHp: HP, hp: HP, face: 1, noLoot: true, ai: tsBossAI, drawFn: tsBossDraw, takenFn: tsBossTaken, onKill: tsBossKill });
    h.ab = { ws: 'intro', wt: 0, cd: 1.4, last: '', P: tsP({ seat: true, aF: .7, eF: 1.7, aB: .7, eB: 1.7, shut: true }), staff: false, qi: 0, bell: 0, sleeve: 0, ghosts: [], spin: 0, clangT: 0 };
    V.boss = h; return h;
  }
  function tsBossTaken(h, a) { const A = h.ab; if (!A || A.ws === 'intro' || A.ws === 'dying' || A.ws === 'rage') return 0; if (A.bell > .6) { if (A.clangT <= 0) { A.clangT = .25; tsSnd('clang', .9); for (let q = 0; q < 6; q++) sparks.push({ x: h.x + (Math.random() - .5) * 40, y: h.y - 30 - Math.random() * 40, vx: (Math.random() - .5) * 120, vy: -40 - Math.random() * 60, life: 0, max: .4, col: [255, 220, 130] }); } return a * .15; } return a; }
  function tsBossKill(h) { if (!h.tsB) return false; const A = h.ab, V = city.ts; if (A.ws !== 'dying') { A.ws = 'dying'; A.wt = 0; A.bell = 0; h.hp = 1; V.ph = 'dying'; V.et = 0; V.palms = []; V.cracks = []; cine = { t: 0, x: h.x, y: h.y - 30, len: 9999 }; shake = .8; tsSnd('gong', 1); } h.hp = 1; return true; }
  function tsPick(h) {
    const A = h.ab, d = dragon, dist = Math.hypot(d.x - h.x, d.y - h.y), p2 = h.enraged;
    let o = dist < 84 ? ['palm', 'palm', 'staff', 'kicks'] : dist < 170 ? ['staff', 'kicks', 'finger', 'bpalm', 'bell'] : ['kicks', 'finger', 'bpalm', 'finger'];
    if (p2 && dist >= 84) o = o.concat(['bpalm', 'kicks']); if (!A.staff) o = o.filter(k => k !== 'staff'); o = o.filter(k => k !== A.last); if (!o.length) o = ['palm'];
    const k = o[Math.floor(Math.random() * o.length)]; A.ws = k; A.wt = 0; A.f = 0; A.n = 0; A.last = k;
  }
  function tsBossAI(h, dt) {
    const A = h.ab, V = city.ts, d = dragon, T = TILE, p2 = h.enraged; A.wt += dt; h.vx = h.vy = 0; A.clangT -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, sp = p2 ? 1.25 : 1;
    for (let i = A.ghosts.length - 1; i >= 0; i--) { A.ghosts[i].t += dt; if (A.ghosts[i].t > .35) A.ghosts.splice(i, 1); }
    if (A.ws === 'intro' || A.ws === 'dying') return;
    if (!h.enraged && h.hp < h.maxHp * .5 && A.ws === 'idle') { A.ws = 'rage'; A.wt = 0; A.f = 0; }
    if (dist < h.r + 12 && !d.dead) nudge(d, dx || 1, dy, 150, .1);
    let P = tsP({ cr: .5, fx: 7, bx: -7, aF: 1.3, eF: 1.5, aB: .9, eB: 1.7, it: A.staff ? 'staff' : null, ia: -.5, ig: .35 }), qi = 0;
    const face = () => { h.face = dx > 0 ? 1 : -1; };
    if (A.ws === 'idle') { // light, watchful footwork: he keeps his distance and circles you
      face(); const want = 120, sd = Math.sin(h.t * .6) > 0 ? 1 : -1; let mx = 0, my = 0; if (dist > want + 30) { mx = ux; my = uy; } else if (dist < want - 40) { mx = -ux; my = -uy; } mx += -uy * sd * .8; my += ux * sd * .8;
      const l = Math.hypot(mx, my) || 1; h.vx = mx / l * 70 * sp; h.vy = my / l * 70 * sp; moveBody(h, dt, h.r); A.walk = (A.walk || 0) + dt * 8; tsWalkLegs(P, A.walk, 4);
      A.cd -= dt; if (A.cd <= 0 && !d.dead) tsPick(h); }
    else if (A.ws === 'palm') { // iron palm: he draws the palm back by his ear, steps in and strikes; the Qi leaves the print of a palm in the air
      if (A.wt < .45) { face(); A.ax = ux; A.ay = uy; const k = tsEz(A.wt / .45); P = tsP({ cr: .7 * k, ln: -.15 * k, fx: 7, bx: -8, aF: -.6 * k + 1.2 * (1 - k), eF: 2.2 * k, aB: 1.5, eB: .6, openF: true, openB: true, it: A.staff ? 'staffback' : null }); qi = k; }
      else { const k = tsEz((A.wt - .45) / .1); if (A.wt < .57) { h.vx = A.ax * 380; h.vy = A.ay * 380; moveBody(h, dt, h.r); } P = tsP({ cr: .8, ln: .35, fx: 12, bx: -9, aF: 1.55, eF: 0, aB: -.3, eB: 2.2, openF: true }); qi = 1 - Math.max(0, (A.wt - .6) / .4);
        if (!A.f && A.wt > .55) { A.f = 1; tsSnd('hit', 1); tsSnd('breath', .6); const cx = h.x + A.ax * 34, cy = h.y + A.ay * 26; V.imps.push({ x: cx, y: cy - 22, a: Math.atan2(A.ay, A.ax), t: 0, s: 1 }); for (let q = 0; q < 8; q++) V.dust.push({ x: cx, y: cy, vx: A.ax * 120 + (Math.random() - .5) * 60, vy: A.ay * 60 + (Math.random() - .5) * 30, t: 0, life: .6, r: 5 }); if (dist < 82 && dx * A.ax + dy * A.ay > dist * .3) tsHurt(h.x, h.y, h.dmg * 1.05, h.x, h.y, 380); tsCrush(cx + A.ax * 20, cy, 40, 120); } }
      if (A.wt > 1.05) { A.ws = 'idle'; A.cd = p2 ? .5 : .8; } }
    else if (A.ws === 'staff') { // the staff: it spins over his head, sweeps all around him, then three straight thrusts
      if (A.wt < .65) { face(); A.spin += dt * 16; P = tsP({ cr: .3, fx: 6, bx: -6, aF: 2.7, eF: .3, aB: 2.4, eB: .5, it: 'staff', ia: A.spin, ig: .5 }); if (Math.floor(A.spin / Math.PI) !== A.n) { A.n = Math.floor(A.spin / Math.PI); tsSnd('whoosh', .5); } }
      else if (A.wt < .9) { const k = tsEz((A.wt - .65) / .2); P = tsP({ cr: 1.1, ln: .2, fx: 12, bx: -10, aF: 1.6, eF: .1, aB: 1.3, eB: .4, it: 'staff', ia: A.spin + k * 6.28, ig: .3 }); if (!A.f) { A.f = 1; tsSnd('whoosh', 1); if (dist < 90) tsHurt(h.x, h.y, h.dmg * .7, h.x, h.y, 280); tsCrush(h.x, h.y, 80, 60); for (let q = 0; q < 14; q++) { const a = q / 14 * 6.283; V.dust.push({ x: h.x + Math.cos(a) * 70, y: h.y + Math.sin(a) * 30, vx: Math.cos(a) * 60, vy: Math.sin(a) * 20, t: 0, life: .5, r: 4 }); } V.arcs.push({ x: h.x, y: h.y, t: 0, r: 82 }); } }
      else { const n = Math.min(2, Math.floor((A.wt - .9) / .28)), q = ((A.wt - .9) % .28) / .28; if (q < .3) { face(); A.ax = ux; A.ay = uy; } const e = Math.sin(Math.min(1, q / .5) * Math.PI); P = tsP({ cr: .8, ln: .1 + .25 * e, fx: 11, bx: -9, aF: .9 + .65 * e, eF: 1.2 * (1 - e), aB: 1.2, eB: .6, it: 'staff', ia: -.03, ig: .5 - .3 * e }); if (q > .35 && A.n !== n + 100) { A.n = n + 100; h.vx = A.ax * 200; h.vy = A.ay * 200; moveBody(h, dt, h.r); tsSnd('whoosh', .7); const L = 100, qq = Math.max(0, Math.min(1, (dx * A.ax + dy * A.ay) / L)), px = h.x + A.ax * L * qq, py = h.y + A.ay * L * qq; if (Math.hypot(d.x - px, d.y - py) < 20) tsHurt(px, py, h.dmg * .5, h.x, h.y, 240); V.thr.push({ x: h.x, y: h.y - 22, a: Math.atan2(A.ay, A.ax), t: 0 }); } }
      if (A.wt > 1.9) { A.ws = 'idle'; A.cd = p2 ? .6 : 1; } }
    else if (A.ws === 'kicks') { // shadowless kicks: a crouch, then he crosses the courtyard in a flurry of kicks, leaving afterimages
      if (A.wt < .55) { if (A.wt < .42) { face(); A.ax = ux; A.ay = uy; } const k = tsEz(A.wt / .55); P = tsP({ cr: 1.2 * k, ln: .2, fx: 8, bx: -9, aF: 1.6, eF: 1.2, aB: 2.4, eB: .3, it: A.staff ? 'staffback' : null }); }
      else if (A.wt < 1.1) { const x0 = h.x, y0 = h.y; h.vx = A.ax * 560 * sp; h.vy = A.ay * 560 * sp; moveBody(h, dt, h.r); h.face = A.ax > 0 ? 1 : -1; const alt = Math.floor(A.wt * 16) % 2; P = tsP({ cr: -.1, ln: -.2, fx: alt ? 13 : 2, fy: alt ? -18 : 0, bx: alt ? -2 : 12, by: alt ? 0 : -16, aF: 2.2, eF: .4, aB: .4, eB: 1.2, z: 6, it: A.staff ? 'staffback' : null });
        if (A.ghosts.length === 0 || A.ghosts[A.ghosts.length - 1].t > .04) A.ghosts.push({ x: h.x, y: h.y, f: h.face, P: Object.assign({}, P), t: 0 });
        if (Math.floor(A.wt * 16) !== A.n) { A.n = Math.floor(A.wt * 16); if (A.n % 2) tsSnd('whoosh', .5); } tsCrush(h.x, h.y, 26, 200);
        if (!A.hit && Math.hypot(d.x - h.x, d.y - h.y) < 36) { A.hit = true; tsHurt(h.x, h.y, h.dmg * 1.1, h.x - A.ay * 30, h.y + A.ax * 30, 320); }
        if (Math.hypot(h.x - x0, h.y - y0) < 560 * dt * .3 && A.wt > .62) A.wt = 1.1; }
      else { P = tsP({ cr: .9, ln: .3, fx: 9, bx: -8, aF: 1.4, eF: .4, aB: 2.2, eB: .3, it: A.staff ? 'staffback' : null }); }
      if (A.wt < .56) A.hit = false; if (A.wt > 1.5) { A.ws = 'idle'; A.cd = p2 ? .6 : .9; } }
    else if (A.ws === 'bell') { // the golden bell: he roots himself, a bell of Qi closes over him; when it rings the air hits back
      face(); P = tsP({ cr: 1, fx: 9, bx: -9, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1, shut: A.wt > .4 && A.wt < 2.6, it: A.staff ? 'staffback' : null }); qi = .5;
      A.bell = A.wt < .55 ? tsEz(A.wt / .55) : A.wt < 3.05 ? 1 : Math.max(0, 1 - (A.wt - 3.05) / .4);
      if (!A.f) { A.f = 1; tsSnd('breath', .7); }
      if (A.wt > 3 && A.f === 1) { A.f = 2; tsSnd('bell', 1); shake = Math.max(shake, .7); V.rings.push({ x: h.x, y: h.y, t: 0, r: 160, gold: true }); if (dist < 160) tsHurt(h.x, h.y, h.dmg * .7, h.x, h.y, 420); tsCrush(h.x, h.y, 150, 60); }
      if (A.wt > 3.6) { A.ws = 'idle'; A.cd = .7; } }
    else if (A.ws === 'bpalm') { // the Buddha's palm: one hand to the sky; giant palms of Qi come down where you stand
      face(); const n = p2 ? 3 : 1; P = tsP({ cr: .4, fx: 6, bx: -6, aF: Math.PI - .1, eF: 0, aB: 1.9, eB: 2.1, openF: true, openB: true, it: A.staff ? 'staffback' : null }); qi = Math.min(1, A.wt / .5);
      while (A.n < n && A.wt > .55 + A.n * .6) { A.n++; const lead = .35, tx = Math.max((TS_ARENA[0] + .6) * T, Math.min((TS_ARENA[2] - .6) * T, d.x + (d.vx || 0) * lead)), ty = Math.max((TS_ARENA[1] + 1) * T, Math.min((TS_ARENA[3] - .4) * T, d.y + (d.vy || 0) * lead)); V.palms.push({ x: tx, y: ty, t: 0, warn: 1.05, a: (Math.random() - .5) * .5 }); tsSnd('breath', .4); }
      if (A.wt > .55 + n * .6 + .5) { A.ws = 'idle'; A.cd = p2 ? .5 : .9; } }
    else if (A.ws === 'finger') { // one-finger zen: one finger on the floor, and the stone splits in lines that run at you
      if (A.wt < .5) { face(); A.ax = ux; A.ay = uy; const k = tsEz(A.wt / .5); P = tsP({ cr: 1.4 * k, ln: .45 * k, fx: 10, bx: -8, aF: 1.55 - .5 * k, eF: .2, aB: 2.5, eB: .4, it: A.staff ? 'staffback' : null }); qi = k; }
      else { P = tsP({ cr: 1.4, ln: .45, fx: 10, bx: -8, aF: 1.05, eF: .2, aB: 2.5, eB: .4, it: A.staff ? 'staffback' : null }); qi = 1 - (A.wt - .5) / .8;
        if (!A.f) { A.f = 1; tsSnd('crack', 1); shake = Math.max(shake, .4); const n = p2 ? 5 : 3, a0 = Math.atan2(A.ay, A.ax); for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * .32; V.cracks.push({ x: h.x + Math.cos(a) * 14 * h.face, y: h.y + 4, a, sp: 300, t: 0, life: 1.5, pts: [[h.x + h.face * 14, h.y + 4]], hit: false, seed: Math.random() * 99 }); } } }
      if (A.wt > 1.3) { A.ws = 'idle'; A.cd = p2 ? .6 : 1; } }
    else if (A.ws === 'rage') { // half his life gone: he plants the staff, bares his right arm, breathes deep... and lets the Qi out
      face(); const t = A.wt;
      if (t < 1.2) { P = tsP({ cr: .3, fx: 5, bx: -5, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1 }); if (!A.f) { A.f = 1; if (A.staff) { A.staff = false; V.planted = { x: h.x - h.face * 18, y: h.y + 2 }; tsSnd('wood', 1); } tsSay(h, 'Basta de juegos. Siente el Qi de la montaña.', 2.6); } A.sleeve = Math.min(1, Math.max(0, (t - .5) / .6)); }
      else if (t < 2.5) { const br = Math.sin((t - 1.2) / 1.3 * Math.PI); P = tsP({ cr: .8, fx: 9, bx: -9, aF: 1.2 + br * .5, eF: 1.8, aB: 1.2 + br * .5, eB: 1.8, ln: -.15 * br, shut: true, openF: true, openB: true }); qi = br; if (A.f === 1) { A.f = 2; tsSnd('breath', 1); } if (Math.random() < .3) V.dust.push({ x: h.x + (Math.random() - .5) * 120, y: h.y + (Math.random() - .5) * 60, vx: 0, vy: -30, t: 0, life: .9, r: 2, pebble: true }); }
      else { P = tsP({ cr: 1, ln: .1, fx: 10, bx: -10, aF: 1.6, eF: 0, aB: 1.6, eB: 0, openF: true, openB: true }); qi = 1; if (A.f === 2) { A.f = 3; h.enraged = true; tsSnd('gong', 1); shake = 1; V.rings.push({ x: h.x, y: h.y, t: 0, r: 140, gold: true }); if (dist < 130) tsHurt(h.x, h.y, h.dmg * .3, h.x, h.y, 400); say('El maestro desata su Qi', '#ffb070'); } }
      if (t > 3.1) { if (V.planted) { A.staff = true; V.planted = null; } A.ws = 'idle'; A.cd = .5; } }
    else if (A.ws === 'stand') P = A.P;
    P.qi = qi; P.qiB = A.ws === 'bpalm' || A.ws === 'rage'; A.qi = qi;
    const k = Math.min(1, dt * (A.ws === 'idle' ? 10 : 18)); A.P = tsMix(A.P, P, k); for (const key of ['seat', 'kneel', 'it', 'openF', 'openB', 'shut']) A.P[key] = P[key]; A.P.qi = qi; A.P.qiB = P.qiB; if (A.ws === 'staff') A.P.ia = P.ia; A.P.z = P.z || 0;
  }
  function tsBossDraw(h, t) {
    const A = h.ab; if (!A) return; const V = city.ts;
    for (const G of A.ghosts) { const P = Object.assign({}, G.P, { x: G.x, y: G.y, f: G.f, s: 1.5, robe: '#e8c060', robe2: '#c89838', al: .28 * (1 - G.t / .35), noShadow: true, it: null }); tsFig(P, t); }
    const fall = A.fall || 0; const P = Object.assign({}, A.P, { rot: fall ? -h.face * Math.PI / 2 * tsEz(fall) : 0, x: h.x - h.face * 4 * fall, y: h.y + 4 * fall, f: h.face, s: 1.5, robe: '#dca23a', robe2: '#a8761e', pants: '#8a6a3a', sash: '#6a2a1a', kasaya: true, beadsN: true, marks: true, white: true, skin: '#c89a74', bare: A.sleeve > .5, glow: h.enraged ? .6 : 0, fl: h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0 && A.ws !== 'dying' });
    if (P.it === 'staffback') { P.it = null; ctx.save(); ctx.translate(h.x, h.y - (P.z || 0)); ctx.scale(h.face * 1.5, 1.5); tsItem(ctx, 'staff', -2, -24, -Math.PI / 2 - .5, .5, 1, t); ctx.restore(); }
    tsFig(P, t);
    if (A.bell > 0) tsBellDraw(h.x, h.y, A.bell, A.ws === 'bell' && A.wt > 2.6 ? Math.min(1, (A.wt - 2.6) / .4) : 0, t);
  }
  function tsPalmPath(c, s) { // the outline of a hand, palm up, fingers pointing away (-y)
    c.beginPath(); c.moveTo(-10 * s, 8 * s); c.quadraticCurveTo(-12 * s, -2 * s, -10 * s, -6 * s);
    const fingers = [[-7.5, -6, 3, 15], [-2.5, -7, 3.1, 18], [2.5, -7, 3.1, 17], [7.5, -6, 2.8, 13]];
    for (const [fx, fy, w, L] of fingers) { c.lineTo((fx - w / 2) * s, fy * s); c.lineTo((fx - w / 2) * s, (fy - L + w / 2) * s); c.arc(fx * s, (fy - L + w / 2) * s, w / 2 * s, Math.PI, 0); c.lineTo((fx + w / 2) * s, fy * s); }
    c.lineTo(10 * s, -3 * s); c.quadraticCurveTo(14 * s, -6 * s, 18 * s, -10 * s); c.arc(18.6 * s, -8 * s, 2.4 * s, -1.9, 1.2); c.quadraticCurveTo(14 * s, 2 * s, 10 * s, 8 * s); c.quadraticCurveTo(0, 13 * s, -10 * s, 8 * s); c.closePath();
  }
  function tsBellDraw(x, y, k, ring, t) { // the golden bell of Qi: a bronze-like bell with a dragon loop, bands, rows of bosses and a flared lip
    const c = ctx, H = 96 * (0.6 + .4 * k), W = 34, top = y - H - 6; c.save(); c.globalAlpha = .55 * k;
    const g = c.createLinearGradient(x - W, 0, x + W, 0); g.addColorStop(0, 'rgba(160,110,30,.75)'); g.addColorStop(.35, 'rgba(255,220,130,.6)'); g.addColorStop(.7, 'rgba(210,160,60,.5)'); g.addColorStop(1, 'rgba(120,80,20,.75)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - W * .62, top + 10); c.quadraticCurveTo(x, top - 2, x + W * .62, top + 10); c.quadraticCurveTo(x + W * .8, y - H * .4, x + W, y - 4); c.quadraticCurveTo(x, y + 6, x - W, y - 4); c.quadraticCurveTo(x - W * .8, y - H * .4, x - W * .62, top + 10); c.fill();
    c.strokeStyle = 'rgba(120,80,20,.9)'; c.lineWidth = 1.2; c.stroke();
    c.strokeStyle = 'rgba(255,236,170,.8)'; c.lineWidth = 1; for (const q of [.22, .5, .78]) { const yy = top + 10 + (y - top - 14) * q, ww = W * (.62 + .38 * q * q); c.beginPath(); c.moveTo(x - ww, yy); c.quadraticCurveTo(x, yy + 5, x + ww, yy); c.stroke(); }
    c.fillStyle = 'rgba(255,230,150,.85)'; for (let r = 0; r < 3; r++) for (let q = -2; q <= 2; q++) { const yy = top + 18 + r * 7, ww = W * (.62 + .1 * r); c.beginPath(); c.arc(x + q * ww * .3, yy + Math.abs(q) * .6, 1.6, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(160,110,30,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(x, top + 2, 6, Math.PI, 0); c.stroke();
    c.restore();
    if (ring > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,220,130,${.6 * ring})`; c.lineWidth = 2 + ring * 2; c.beginPath(); c.ellipse(x, y - 2, W + ring * 6, 8 + ring * 2, 0, 0, 7); c.stroke(); c.restore(); }
  }

  // ---------- entering, the master's scene, the end ----------
  function tsEnter() {
    const T = TILE, V = city.ts = { t: 0, ph: 'walk', et: 0, ev: 0, once: {}, props: [], amb: [], deb: [], scars: [], dust: [], imps: [], thr: [], arcs: [], rings: [], palms: [], cracks: [], cranes: [], leaves: [], smolder: [], boss: null, planted: null, bellT: 6, drumT: 13, alarm: 0, knockT: 0, card: -1, sealed: 0 };
    for (const [k, x, y, so, dir, txt] of TS_PROPS) { const solid = so !== 0, K = TS_PK[k], big = k === 'ding' || k === 'cauldron'; V.props.push({ kind: k, solid, dir, txt, cells: big ? [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]] : null, bx: big ? (x + 1) * T : 0, by: big ? (y + 2) * T - 8 : 0, cx: x, cy: y, x: solid ? (x + .5) * T : x * T, y: solid ? (y + .5) * T : y * T, hp: K[0], max: K[0], mat: K[1], heat: 0, burn: 0, hitT: 0, shk: 0, cut: 0, dead: false, tiers: 2 + Math.floor(hash(x, y) * 6), w: 18 + hash(y, x) * 10 }); }
    for (const p of V.props) if (p.cells) { p.x = p.bx; p.y = p.by; }
    V.bld = TS_BLD.map(B => { const hp = B.k === 'gate' ? 700 : Math.max(420, (B.x1 - B.x0 + 1) * (B.y1 - B.y0 + 1) * 14); return { B, hp, max: hp, heat: 0, burn: 0, dead: false, marks: [], hitT: 0 }; }); V.bub = [];
    for (const [a, x, y, f, path] of TS_AMB) V.amb.push(tsAmbMake(a, x, y, f, path));
    for (const M of V.amb) { const want = { dummy: 'dummy', sandbag: 'sandbag', bricks: 'bricks', posts: 'post' }[M.act]; if (want) { let best = null, bd = 60; for (const p of V.props) if (p.kind === want) { const dd = Math.hypot(p.x - M.x, p.y - M.y); if (dd < bd) { bd = dd; best = p; } } M.prop = best; } }
    for (let i = 0; i < 2; i++) V.cranes.push({ x: -200 - i * 500, y: (60 + i * 18) * T, sp: 46 + i * 8, ph: i * 2 });
    say('🏯 La cima. Las nubes quedaron abajo... y arriba, el Templo Shaolin', '#f4e8c8', true);
  }
  function tsEvents() {
    const V = city.ts, d = dragon;
    for (let i = 0; i < TS_EV.length; i++) { if (V.once['e' + i]) continue; const E = TS_EV[i]; if (!E.at(d)) continue; V.once['e' + i] = true;
      let first = null; for (const [k, x, y, fx, fy] of E.who) { const h = tsSpawnFoe(k, x, y, fx, fy); first = first || h; } tsSay(first, E.say, 3.4); if (E.alarm) V.alarm = 5; }
  }
  function tsIntro(V, dt) { // the master sits on his cushion among kneeling monks; two monks close the moon gate with their staffs; he opens his eyes, rises, kicks his staff up into his hand and bows
    V.et += dt; const t = V.et, d = dragon, T = TILE, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .85; d.vy *= .85; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    const tx = TS_MX, ty = TS_MY + 10; cine.x += (tx - cine.x) * Math.min(1, dt * 1.3); cine.y += (ty - cine.y) * Math.min(1, dt * 1.3);
    at('seal', .05, () => { for (let x = 22; x <= 25; x++) { grid[21][x] = 1; grid[22][x] = 1; } V.sealed = 1; const a = tsAmbMake('block', 22.7, 20.6, 1), b = tsAmbMake('block', 25.3, 20.6, -1); if (d.y > 19.2 * T) d.y = 19.2 * T; V.amb.push(a, b); tsSnd('wood', 1); say('Dos monjes cruzan sus bastones en la puerta de luna.', '#f0e0c0', true); for (const h of heroes) if (h.tsF && h.state !== 'dead') { h.ws = 'out'; h.wt = 0; } });
    at('quiet', 1.8, () => say('El maestro medita. Ni el viento se atreve a moverle la barba.', '#f0e0c0', true));
    at('spawn', .1, () => tsSpawnBoss());
    const B = V.boss; if (!B) return; const A = B.ab;
    at('eyes', 3.6, () => { A.P.shut = false; tsSnd('gong', .8); });
    if (t > 3.6 && t < 4.4) { A.P = tsMix(A.P, tsP({ seat: true, aF: .7, eF: 1.7, aB: .7, eB: 1.7 }), dt * 4); A.P.seat = true; }
    if (t > 4.4 && t < 5.4) { const k = tsEz((t - 4.4) / 1); A.P = tsMix(tsP({ seat: true, aF: .7, eF: 1.7, aB: .7, eB: 1.7, z: 0 }), tsP({ cr: .2, fx: 4, bx: -4, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1, z: 10 * Math.sin(k * Math.PI) }), k); A.P.seat = k < .5; A.P.z = 10 * Math.sin(k * Math.PI); B.face = d.x > B.x ? 1 : -1; }
    at('stood', 5.4, () => { A.P = tsP({ cr: .2, fx: 4, bx: -4, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1 }); V.kick = { t: 0, x: B.x + B.face * 30, y: B.y }; });
    if (V.kick) { V.kick.t += dt; const k = V.kick.t; if (k < .3) { A.P = tsMix(A.P, tsP({ fx: 10, fy: -6, bx: -3, aF: 1.4, eF: 1.4, aB: .8, eB: 1.6 }), dt * 14); } else if (!V.once.caught && k > .55) { V.once.caught = true; A.staff = true; tsSnd('wood', 1); V.kick = null; A.P = tsP({ cr: .3, fx: 6, bx: -6, aF: 2.6, eF: .3, aB: 2.3, eB: .5, it: 'staff', ia: 0, ig: .5 }); } }
    if (t > 6.1 && t < 7.4) { A.spin = (A.spin || 0) + dt * 14; A.P.it = 'staff'; A.P.ia = A.spin; A.P.aF = 2.6; A.P.aB = 2.3; if (Math.floor(A.spin / Math.PI) !== A.n) { A.n = Math.floor(A.spin / Math.PI); tsSnd('whoosh', .5); } }
    at('plant', 7.4, () => { A.P = tsP({ cr: .4, fx: 6, bx: -5, aF: 1.6, eF: .5, aB: 1.9, eB: 2.1, it: 'staff', ia: -Math.PI / 2 + .1, ig: .7 }); tsSnd('stone', .8); shake = .4; for (let q = 0; q < 8; q++) V.dust.push({ x: B.x + B.face * 14, y: B.y + 2, vx: (Math.random() - .5) * 60, vy: -14, t: 0, life: .6, r: 4 }); });
    at('bow', 8, () => { A.P = tsP({ ln: .35, fx: 3, bx: -3, aF: 1.6, eF: .5, aB: 1.9, eB: 2.1, it: 'staff', ia: -Math.PI / 2 + .1, ig: .7, shut: true }); for (const M of V.amb) if (M.act === 'kneel') M.bow = 1; tsSay(B, 'Amituofo. Has subido muy alto, pequeño dragón.', 2.6); });
    at('talk', 10.4, () => { A.P = tsP({ cr: .3, fx: 5, bx: -5, aF: 1.6, eF: .5, aB: .9, eB: 1.7, it: 'staff', ia: -Math.PI / 2 + .1, ig: .7 }); for (const M of V.amb) M.bow = 0; tsSay(B, 'Aquí arriba el fuego no sirve de nada sin disciplina. Muéstrame la tuya.', 2.6); });
    at('card', 12.6, () => { V.card = 0; tsSnd('gong', 1); shake = .5; });
    if (V.card >= 0) V.card += dt;
    at('fight', 15.6, () => { V.ph = 'fight'; cine = null; A.ws = 'idle'; A.cd = 1; V.card = -1; say('¡Derrota al Maestro Shaolin!', '#ffcf6b', true); });
  }
  function tsDying(V, dt) { // the old master staggers, drops to one knee, says his last words, bows... and falls dead on the stone
    V.et += dt; const t = V.et, B = V.boss, d = dragon; if (!B) return; const A = B.ab; B.hurtFlash = 0; d.vx *= .9; d.vy *= .9; d.firing = false; d.inv = Math.max(d.inv || 0, .4); A.bell = Math.max(0, A.bell - dt * 3); A.ghosts.length = 0; A.qi = 0;
    const at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    if (t < 1.4) { A.P = tsMix(A.P, tsP({ cr: .6, ln: -.25, fx: 2, bx: -9, aF: .4, eF: .6, aB: 1.4, eB: .3, it: A.staff ? 'staff' : null, ia: 1.2, ig: .5 }), Math.min(1, dt * 6)); B.x -= B.face * 14 * dt; }
    at('k', 1.4, () => { A.P = tsP({ kneel: true, ln: .3, aF: 1.4, eF: .4, aB: .4, eB: 1.2, it: A.staff ? 'staff' : null, ia: -Math.PI / 2 + .2, ig: .6 }); tsSnd('stone', .8); shake = .5; tsSay(B, 'Tu fuego... es una disciplina feroz.', 2.4); });
    at('w', 3.9, () => { A.P = tsP({ kneel: true, ln: .45, aF: 1.9, eF: 2.1, aB: 1.9, eB: 2.1, shut: true }); if (A.staff) { A.staff = false; V.deb.push({ x: B.x + B.face * 16, y: B.y, z: 30, vx: B.face * 50, vy: 10, vz: 60, rot: 1.4, vr: 4, len: 54, col: '#7a3418', rest: false, t: -30, pole: true }); tsSnd('wood', .8); } for (const M of V.amb) if (M.act === 'kneel') M.bow = 1; tsSay(B, 'Que la montaña... me reciba. Amituofo.', 2.4); });
    if (t > 6.4) { A.fall = Math.min(1, (t - 6.4) / .55); A.P.kneel = false; A.P.shut = true; }
    at('thud', 6.95, () => { tsSnd('stone', 1); tsSnd('gong', .7); shake = .9; for (let q = 0; q < 14; q++) V.dust.push({ x: B.x - B.face * (10 + Math.random() * 60), y: B.y + (Math.random() - .5) * 10, vx: (Math.random() - .5) * 60, vy: -14, t: 0, life: .9, r: 6 }); });
    at('won', 8.2, () => { V.ph = 'won'; V.backT = 8; cine = null; city.won = true; gold += 110; B.state = 'dead'; B.deadT = -1e9; B.hp = 0; B.tsKeep = true; say('¡El Maestro Shaolin ha caído! La campana suena por él. +110 oro', '#ffd34a', true); tsSnd('bell', 1); V.amb = V.amb.filter(M => M.act !== 'block'); for (let x = 22; x <= 25; x++) { grid[21][x] = 0; grid[22][x] = 0; } });
  }

  // ---------- update ----------
  function tsUpdate(dt) {
    const V = city && city.ts; if (!V) return; const d = dragon, T = TILE; V.t += dt;
    if (V.ph === 'walk') { tsEvents(); const [x0, y0, x1, y1] = TS_ARENA; if (!d.dead && d.y < (y1 - 1.6) * T && d.x > x0 * T && d.x < x1 * T && d.y > y0 * T) { V.ph = 'intro'; V.et = 0; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; } }
    if (V.ph === 'intro') tsIntro(V, dt);
    if (V.ph === 'dying') tsDying(V, dt);
    if (V.ph === 'won') { V.backT -= dt; if (V.backT <= 0 && !trans) travel('dungeon'); }
    if (V.boss && V.boss.tsKeep) V.boss.deadT = -1e9;
    // the master's Qi: palms from the sky, cracks in the stone, prints in the air, rings
    for (let i = V.palms.length - 1; i >= 0; i--) { const P = V.palms[i]; P.t += dt; if (P.t >= P.warn && !P.hit) { P.hit = true; tsSnd('stone', 1); tsSnd('hit', .8); shake = Math.max(shake, .9); if (navigator.vibrate) navigator.vibrate(70); for (let q = 0; q < 18; q++) { const a = Math.random() * 6.283; V.dust.push({ x: P.x + Math.cos(a) * 30, y: P.y + Math.sin(a) * 14, vx: Math.cos(a) * 140, vy: Math.sin(a) * 50 - 10, t: 0, life: .8, r: 6 }); } tsAddScar({ k: 'palm', x: P.x, y: P.y, a: P.a, s: 2.6, t: 0, seed: Math.random() * 99 }); if (V.boss && Math.hypot(d.x - P.x, (d.y - P.y) * 1.2) < 64) tsHurt(P.x, P.y, V.boss.dmg * 1.3, P.x, P.y, 300); tsCrush(P.x, P.y, 70, 999); tsDebris(P.x, P.y, 10, TS_MATC.stone, 160, true); } if (P.t > P.warn + .6) V.palms.splice(i, 1); }
    for (let i = V.cracks.length - 1; i >= 0; i--) { const C = V.cracks[i]; C.t += dt; if (C.t < C.life) { const h = C.pts[C.pts.length - 1], step = C.sp * dt, a = C.a + (hash(C.pts.length, C.seed | 0) - .5) * .7, nx = h[0] + Math.cos(a) * step, ny = h[1] + Math.sin(a) * step * .8; if (solidAt(nx, ny)) C.t = C.life; else { C.pts.push([nx, ny]); if (C.pts.length % 3 === 0) { tsDebris(nx, ny, 1, TS_MATC.stone, 110); V.dust.push({ x: nx, y: ny, vx: 0, vy: -16, t: 0, life: .5, r: 4 }); } if (!C.hit && V.boss && Math.hypot(d.x - nx, d.y - ny) < 20) { C.hit = true; tsHurt(nx, ny, V.boss.dmg * .75, nx - Math.cos(a) * 20, ny - Math.sin(a) * 20, 260); } tsCrush(nx, ny, 12, 999); } } if (C.t > C.life + 6) V.cracks.splice(i, 1); }
    for (const L of [V.imps, V.thr, V.arcs, V.rings]) for (let i = L.length - 1; i >= 0; i--) { L[i].t += dt; if (L[i].t > (L === V.rings ? .9 : .5)) L.splice(i, 1); }
    // your claw, bite and fire break things
    const cl = d.claw || 0; if (cl > (V.pcl || 0) + .05) { const px = d.x + (d.dirX || 0) * 16, py = d.y + (d.dirY || 0) * 10; for (const p of V.props) if (!p.dead && Math.hypot(p.x - px, p.y - py) < 32) tsPropDmg(p, 40, px, py); } V.pcl = cl;
    if (d.bite) for (const p of V.props) if (!p.dead && Math.hypot(p.x - d.x, p.y - d.y) < 28) tsPropDmg(p, p.kind === 'pagoda' ? 120 : 999);
    for (const f of fire) if (f.hot) for (const p of V.props) if (!p.dead && Math.abs(p.x - f.x) < 16 && Math.abs(p.y - 10 - f.y) < 20) { if (p.mat === 'wood' || p.mat === 'cloth' || p.mat === 'paper') { p.heat += p.mat === 'paper' ? .2 : .03; if (p.heat >= 1 && p.burn <= 0) p.burn = p.mat === 'paper' ? .6 : 4.5; } else if (Math.random() < .05) tsPropDmg(p, 2); }
    for (const p of V.props) { p.hitT = Math.max(0, p.hitT - dt); p.shk = Math.max(0, p.shk - dt * 2.5); p.cut = Math.max(0, p.cut - dt * .7); if (p.burn > 0 && !p.dead) { p.burn -= dt; p.hp -= dt * (p.mat === 'paper' ? 30 : 12); if (Math.random() < .6) fire.push({ x: p.x + (Math.random() - .5) * 16, y: p.y - 4 - Math.random() * (p.kind === 'banner' || p.kind === 'bamboo' ? 50 : 14), vx: (Math.random() - .5) * 12, vy: -30 - Math.random() * 30, life: 0, max: .45, size: 3.2, hot: false }); if (p.hp <= 0) tsBreak(p); } }
    // the halls: claws and teeth crack them, fire sets the timber alight and, once it catches, the whole hall burns down
    for (const b of V.bld) { if (b.dead) continue; b.hitT = Math.max(0, b.hitT - dt); const B = b.B, X0 = B.x0 * T, X1 = (B.x1 + 1) * T, Y0 = B.y0 * T, Y1 = (B.y1 + 1) * T;
      if (cl > (V.pclB || 0) + .05) { const px = d.x + (d.dirX || 0) * 16, py = d.y + (d.dirY || 0) * 10; if (tsBldDist(b, px, py) < 22) { tsBldDmg(b, 40, px, py, 'crack'); tsSnd('hit', .5); } }
      if (d.bite && tsBldDist(b, d.x, d.y) < 20 && !b.bitT) { b.bitT = .5; tsBldDmg(b, 160, d.x, d.y, 'crack'); } if (b.bitT) b.bitT = Math.max(0, b.bitT - dt);
      for (const f of fire) if (f.hot && f.x > X0 - 4 && f.x < X1 + 4 && f.y > Y0 - 4 && f.y < Y1 + 8) { b.heat += .0012; if (Math.random() < .02) tsBldDmg(b, 1, f.x, f.y, 'burn'); if (b.heat >= 1 && b.burn <= 0) { b.burn = 1; say(`🔥 ¡${TS_BNAME[B.name] || 'El salón'} se incendia!`, '#ff9a5a'); } }
      if (b.burn > 0) { b.hp -= b.max * .075 * dt; if (Math.random() < .9) for (let q = 0; q < 2; q++) fire.push({ x: X0 + Math.random() * (X1 - X0), y: Y0 + Math.random() * (Y1 - Y0) * .8, vx: (Math.random() - .5) * 14, vy: -40 - Math.random() * 40, life: 0, max: .6, size: 4.5, hot: false }); if (Math.random() < .25) smoke.push({ x: X0 + Math.random() * (X1 - X0), y: Y0 + Math.random() * 20, vx: 8, vy: -30, life: 0, max: 2, size: 12 }); if (Math.random() < dt * 1.5) tsBldDmg(b, 0, X0 + Math.random() * (X1 - X0), Y0 + Math.random() * (Y1 - Y0), 'burn'); if (b.hp <= 0) tsBldBreak(b); } }
    V.pclB = cl;
    for (let i = V.smolder.length - 1; i >= 0; i--) { const S = V.smolder[i]; S.t += dt; if (Math.random() < .5) smoke.push({ x: S.X0 + Math.random() * (S.X1 - S.X0), y: S.Y0 + Math.random() * (S.Y1 - S.Y0), vx: 6, vy: -16, life: 0, max: 1.8, size: 7 }); if (S.t > 20) V.smolder.splice(i, 1); }
    // debris and dust
    for (let i = V.deb.length - 1; i >= 0; i--) { const b = V.deb[i]; b.t += dt; if (!b.rest) { b.x += b.vx * dt; b.y += b.vy * dt; b.vz -= 520 * dt; b.z += b.vz * dt; b.rot += b.vr * dt; if (b.z <= 0) { b.z = 0; if (Math.abs(b.vz) < 60) { b.rest = true; const m = mapCv.getContext('2d'); m.save(); m.translate(b.x, b.y); m.rotate(b.rot); m.fillStyle = b.col; if (b.pole) m.fillRect(-b.len / 2, -1, b.len, 2.2); else m.fillRect(-b.len / 2, -1.4, b.len, 2.8); m.restore(); b.t = 99; } else { b.vz *= -.35; b.vx *= .5; b.vy *= .5; } } } if (b.t > 9) V.deb.splice(i, 1); }
    for (let i = V.dust.length - 1; i >= 0; i--) { const p = V.dust[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; if (p.t > p.life) V.dust.splice(i, 1); } if (V.dust.length > 200) V.dust.splice(0, V.dust.length - 200);
    for (const s of V.scars) if (s.t !== undefined) s.t += dt; if (V.scars.length > 90) V.scars.splice(0, V.scars.length - 90);
    // the monks' day
    V.bellT -= dt; V.drumT -= dt; V.knockT -= dt;
    if (V.alarm > 0 && V.bellT > 1.3) V.bellT = 1.3;
    if (V.bellT <= 0) { V.bellT = V.alarm > 0 ? 1.3 : 16; if (V.alarm > 0) V.alarm--; tsSnd('bell', tsNear(14.9 * T, 37 * T) * (V.alarm > 0 ? 1 : .8)); V.rings.push({ x: 15 * T, y: 39 * T, t: 0, r: 70 }); }
    if (V.drumT <= 0) { V.drumT = 16; V.drumN = 6; V.drumS = 0; } if (V.drumN > 0) { V.drumS -= dt; if (V.drumS <= 0) { V.drumS = .22; V.drumN--; tsSnd('drum', tsNear(32.6 * T, 40.7 * T) * .8); } }
    { const px = d.x + (d.dirX || 0) * 16, py = d.y + (d.dirY || 0) * 10, clawNow = cl > (V.pclM || 0) + .05; V.pclM = cl; const hit = []; for (const M of V.amb) { if (M.gone) continue; const my = M.y - 14; if (clawNow && Math.hypot(M.x - px, my - py) < 30) hit.push([M, 40]); else if (d.bite && Math.hypot(M.x - d.x, my - d.y) < 26) hit.push([M, 80]); else for (const f of fire) if (f.hot && Math.abs(f.x - M.x) < 12 && Math.abs(f.y - my) < 18) { hit.push([M, 6]); break; } } for (const [M, dm] of hit) { if (M.act === 'mini') { if (!M.shield) { M.shield = 1.2; tsSay(M, ['...', 'Amituofo.', 'Tu fuego no llega a mi mente.', 'Je.'][Math.floor(Math.random() * 4)], 1.8); tsSnd('clang', .5); } continue; } tsProvoke(M, bossPool(TS_L(), .05) * dm / 10); } }
    for (const M of V.amb) if (M.act === 'mini') { // the little monk meditating in a corner of the master's courtyard: nothing moves him
      M.shield = Math.max(0, (M.shield || 0) - dt); const near = Math.hypot(d.x - M.x, d.y - M.y) < 46 && !d.firing && !d.dead;
      M.calm = near ? (M.calm || 0) + dt : 0; if (M.calm > 5 && !M.gift) { M.gift = true; gold += 30; floatTxt(M.x, M.y - 30, '+30 🪙'); tsSay(M, 'Paciencia: la primera lección. Toma, para el camino.', 3); tsSnd('bell', .5); }
      if (near && !M.hi) { M.hi = true; tsSay(M, 'Shhh... siéntate conmigo un momento.', 2.6); }
      if (V.ph === 'won' && !M.bye) { M.bye = true; tsSay(M, 'Yo seré el próximo maestro. Te estaré observando, dragón.', 3.4); } }
    const foes = heroes.filter(h => (h.tsF || h.tsB) && h.state !== 'dead' && !h.gone);
    for (const M of V.amb) {
      const fight = foes.some(h => Math.hypot(h.x - M.x, h.y - M.y) < 260) || (M.act === 'kneel' && false); M.watch += ((fight ? 1 : 0) - M.watch) * Math.min(1, dt * 3); if (M.act === 'mini') M.watch = 0; if (M.watch > .5) M.f = dragon.x > M.x ? 1 : -1;
      if (M.prop && M.prop.dead) { M.prop = null; if (M.act === 'posts') { M.act = 'mabu'; } else if (M.act === 'dummy' || M.act === 'sandbag' || M.act === 'bricks') M.act = 'form'; }
      if ((M.act === 'water' || M.act === 'sweep') && M.path && M.watch < .5) { const P = M.path, vert = P.y1 !== P.y0, spd = M.act === 'water' ? 30 : 12; if (vert) { M.y += M.dir * spd * dt; if (M.y > P.y1) { M.y = P.y1; M.dir = -1; } if (M.y < P.y0) { M.y = P.y0; M.dir = 1; } } else { M.x += M.dir * spd * dt; M.f = M.dir; if (M.x > P.x1) { M.x = P.x1; M.dir = -1; } if (M.x < P.x0) { M.x = P.x0; M.dir = 1; } } M.wk += dt * spd / 4; if (M.act === 'sweep' && Math.random() < dt * 2) V.dust.push({ x: M.x + M.f * 20, y: M.y, vx: M.f * 20, vy: -6, t: 0, life: .7, r: 3 }); }
      if (M.watch < .5 && M.prop) { const T0 = V.t + M.ph; if (M.act === 'dummy' || M.act === 'sandbag') { const n = Math.floor(T0 * 2.2); if (n !== M.n) { M.n = n; M.prop.shk = 1; if (V.knockT <= 0 && tsNear(M.x, M.y) > .4) { V.knockT = .18; tsSnd(M.act === 'dummy' ? 'wood' : 'hit', tsNear(M.x, M.y) * .35); } } } if (M.act === 'bricks') { const n = Math.floor(T0 / 3.4); if (n !== M.n && T0 % 3.4 > 1.7) { M.n = n; M.prop.cut = 1; tsDebris(M.prop.x, M.prop.y - 16, 4, TS_MATC.brick, 90); tsSnd('crack', tsNear(M.x, M.y) * .6); } } }
      if (!M.said && TS_LINES[M.act] && Math.hypot(d.x - M.x, d.y - M.y) < 80 && M.watch < .5) { M.said = true; M.say = 2.6; M.line = TS_LINES[M.act]; } if (M.say > 0) M.say -= dt;
      if (M.act !== 'kneel' && !d.dead) { const ox = d.x - M.x, oy = d.y - M.y, od = Math.hypot(ox, oy); if (od < 14) nudge(d, ox || 1, oy, 90, .06); }
    }
    // the sky: cranes, falling ginkgo leaves
    for (const C of V.cranes) { C.x += C.sp * dt; if (C.x > TS_C * T + 300) { C.x = -300 - Math.random() * 600; C.y = (20 + Math.random() * 70) * T; } }
    if (Math.random() < dt * 2.5 && V.leaves.length < 30) V.leaves.push({ x: (TS_GINKGO[0] + .5) * T + (Math.random() - .5) * 90, y: (TS_GINKGO[1] - 2.4) * T + (Math.random() - .5) * 30, z: 50 + Math.random() * 30, t: 0, ph: Math.random() * 6 });
    for (const b of V.bub) b.t += dt;
    for (let i = V.leaves.length - 1; i >= 0; i--) { const L = V.leaves[i]; L.t += dt; L.z -= 14 * dt; L.x += Math.sin(L.t * 2 + L.ph) * 18 * dt + 8 * dt; L.y += 6 * dt; if (L.z <= 0) V.leaves.splice(i, 1); }
  }

  // ---------- drawing: on the floor, in the air, on the screen ----------
  function tsScarPaint(c, s) { // rubble, a crushed print or cracks on the floor
    if (s.k === 'rubble') { const n = Math.round(5 * s.s + 2); c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(s.x, s.y + 6, 14 * s.s, 5 * s.s, 0, 0, 7); c.fill(); for (let q = 0; q < n; q++) { const ox = (hash(q, s.seed * 9 | 0) - .5) * 26 * s.s, oy = (hash(s.seed * 7 | 0, q) - .5) * 10 * s.s + 4; c.fillStyle = TS_MATC[s.mat][q % 3]; c.save(); c.translate(s.x + ox, s.y + oy); c.rotate(hash(q, 3) * 3); c.fillRect(-3 * s.s, -1.6 * s.s, (3 + hash(q, 5) * 5) * s.s, 2.6 * s.s); c.restore(); } if (s.kind === 'pine' || s.kind === 'cyp' || s.kind === 'ginkgo') { const fa = hash(s.seed | 0, 1) * 6.28; c.save(); c.translate(s.x, s.y + 4); c.rotate(fa); c.fillStyle = '#4a3a2c'; c.fillRect(6, -4, 44, 8); c.fillStyle = '#6a5a48'; c.beginPath(); c.ellipse(50, 0, 3, 4, 0, 0, 7); c.fill(); c.restore(); c.fillStyle = '#5a4a3a'; c.beginPath(); c.ellipse(s.x, s.y + 4, 8, 4, 0, 0, 7); c.fill(); c.fillStyle = '#b89a6a'; c.beginPath(); c.ellipse(s.x, s.y + 3, 6, 2.6, 0, 0, 7); c.fill(); c.strokeStyle = '#8a6a44'; c.lineWidth = .5; c.beginPath(); c.ellipse(s.x, s.y + 3, 3, 1.3, 0, 0, 7); c.stroke(); }
      if (s.kind === 'pagoda') { c.fillStyle = '#8a7c68'; c.fillRect(s.x - 12, s.y + 2, 24, 7); c.fillStyle = '#a0927e'; c.fillRect(s.x - 9, s.y - 6, 18, 9); } }
    else if (s.k === 'wet') { const a = Math.max(0, 1 - s.t / 12); c.fillStyle = `rgba(60,70,80,${.35 * a})`; c.beginPath(); c.ellipse(s.x, s.y, 20, 8, 0, 0, 7); c.fill(); }
    else if (s.k === 'crack' || s.k === 'palm') { c.save(); c.translate(s.x, s.y); c.scale(1, .55); c.rotate(s.a || 0); if (s.k === 'palm') { tsPalmPath(c, s.s); c.fillStyle = 'rgba(50,44,38,.26)'; c.fill(); c.strokeStyle = 'rgba(30,26,22,.5)'; c.lineWidth = 1.5; c.stroke(); c.save(); tsPalmPath(c, s.s); c.clip(); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10 * s.s, 2 * s.s); c.quadraticCurveTo(0, -4 * s.s, 10 * s.s, 0); c.stroke(); c.restore(); }
      c.strokeStyle = 'rgba(30,26,22,.55)'; c.lineWidth = 1.1; for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283 + hash(q, s.seed | 0), r0 = (s.k === 'palm' ? 20 : 4) * s.s; let x = Math.cos(a) * r0, y = Math.sin(a) * r0; c.beginPath(); c.moveTo(x, y); for (let z = 0; z < 3; z++) { x += Math.cos(a + (hash(z, q) - .5)) * 9 * s.s; y += Math.sin(a + (hash(q, z) - .5)) * 9 * s.s; c.lineTo(x, y); } c.stroke(); } c.restore(); }
  }
  function tsAddScar(s) { // the lasting marks are painted into the map itself once (cheap); only the wet patches, which dry, stay live
    const V = city.ts; if (s.k === 'wet') { V.scars.push(s); return; } tsScarPaint(mapCv.getContext('2d'), s);
  }
  let tsCloudCv = null;
  function tsCloudImg() { if (tsCloudCv) return tsCloudCv; const cv = document.createElement('canvas'); cv.width = 130; cv.height = 46; const g = cv.getContext('2d'), gr = g.createRadialGradient(65, 23, 0, 65, 23, 60); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.setTransform(1, 0, 0, 46 / 130, 0, 23 - 23 * 46 / 130); g.fillStyle = gr; g.fillRect(0, 0, 130, 130); tsCloudCv = cv; return cv; }
  function tsGround(t) {
    const V = city && city.ts; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: 1e4, h: 1e4 }, c = ctx;
    // clouds drifting below the cliffs
    c.save(); for (let k = 0; k < 14; k++) { const y = ((k * 251 + t * 3) % (TS_R * T + 400)) - 200, sd = k % 2 ? 1 : -1, ex = (sd < 0 ? tsEL(y / T) : tsER(y / T)) * T, x = ex + sd * (60 + (k * 37) % 90) + Math.sin(t * .2 + k) * 20; if (y < v.y - 160 || y > v.y + v.h + 160) continue; c.drawImage(tsCloudImg(), x - 130, y - 46, 260, 92); } c.restore();
    for (const b of V.bld) { if (b.dead) continue; const B = b.B, X0 = B.x0 * T, Y0 = B.y0 * T, W = (B.x1 - B.x0 + 1) * T, H2 = (B.y1 - B.y0 + 1) * T; if (X0 > v.x + v.w || X0 + W < v.x || Y0 > v.y + v.h || Y0 + H2 < v.y) continue;
      const dmg = 1 - b.hp / b.max; if (b.burn > 0 || dmg > .3) { c.fillStyle = `rgba(30,16,8,${Math.min(.55, (b.burn > 0 ? .15 : 0) + dmg * .45)})`; c.fillRect(X0, Y0, W, H2); }
      if (b.burn > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,120,40,${.12 + Math.sin(t * 9) * .04})`; c.fillRect(X0, Y0, W, H2); c.restore(); }
      for (const m of b.marks) { if (m.k === 'burn') { c.fillStyle = 'rgba(14,8,4,.28)'; c.beginPath(); c.arc(m.x, m.y, 18 * m.s, 0, 7); c.fill(); c.beginPath(); c.arc(m.x, m.y, 10 * m.s, 0, 7); c.fill(); } else { c.strokeStyle = 'rgba(20,14,10,.8)'; c.lineWidth = 1.4; for (let q = 0; q < 4; q++) { const a = hash(q, m.seed | 0) * 6.28; let x = m.x, y = m.y; c.beginPath(); c.moveTo(x, y); for (let z = 0; z < 3; z++) { x += Math.cos(a + (hash(z, q + 3) - .5)) * 6 * m.s; y += Math.sin(a + (hash(q + 3, z) - .5)) * 6 * m.s; c.lineTo(x, y); } c.stroke(); } c.fillStyle = 'rgba(20,14,10,.5)'; c.beginPath(); c.arc(m.x, m.y, 3 * m.s, 0, 7); c.fill(); } } }
    for (const s of V.scars) { if (s.x < v.x - 80 || s.x > v.x + v.w + 80 || s.y < v.y - 80 || s.y > v.y + v.h + 80) continue; tsScarPaint(c, s); }
    for (const C of V.cracks) { if (C.pts.length < 2) continue; const a = C.t > C.life ? Math.max(0, 1 - (C.t - C.life) / 6) : 1; c.strokeStyle = `rgba(30,24,20,${.75 * a})`; c.lineWidth = 3; c.lineJoin = 'miter'; c.beginPath(); C.pts.forEach(([x, y], i) => { const j = (hash(i, C.seed | 0) - .5) * 5; i ? c.lineTo(x + j, y + j * .5) : c.moveTo(x, y); }); c.stroke(); c.strokeStyle = `rgba(255,226,150,${(C.t < C.life + .4 ? .55 : .15) * a})`; c.lineWidth = 1; c.stroke(); c.strokeStyle = `rgba(30,24,20,${.5 * a})`; c.lineWidth = 1; for (let i = 3; i < C.pts.length; i += 4) { const [x, y] = C.pts[i], sd = i % 8 < 4 ? 1 : -1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + sd * 6 + hash(i, 4) * 4, y + sd * 4); c.stroke(); } }
    const B = V.boss; if (B && B.state !== 'dead' && B.ab) { const A = B.ab;
      if (A.ws === 'staff' && A.wt < .65) { const k = A.wt / .65; c.strokeStyle = `rgba(255,90,60,${.25 + k * .45})`; c.lineWidth = 2.2; c.beginPath(); c.ellipse(B.x, B.y, 90, 40, 0, 0, 7); c.stroke(); c.fillStyle = `rgba(255,70,40,${k * .1})`; c.fill(); }
      if (A.ws === 'kicks' && A.wt < .55 && A.ax !== undefined) { const k = A.wt / .55; c.strokeStyle = `rgba(255,90,60,${.2 + k * .45})`; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(B.x, B.y); c.lineTo(B.x + A.ax * 300, B.y + A.ay * 300); c.stroke(); c.setLineDash([]); }
      if (A.ws === 'bell' && A.wt > 2.4 && A.wt < 3.05) { const k = (A.wt - 2.4) / .65; c.strokeStyle = `rgba(255,190,80,${.3 + k * .5})`; c.lineWidth = 2.4; c.beginPath(); c.ellipse(B.x, B.y, 160, 72, 0, 0, 7); c.stroke(); }
      if (A.ws === 'palm' && A.wt < .45 && A.ax !== undefined) { const k = A.wt / .45; c.fillStyle = `rgba(255,80,60,${k * .16})`; c.beginPath(); c.moveTo(B.x, B.y); c.arc(B.x, B.y, 82, Math.atan2(A.ay, A.ax) - .9, Math.atan2(A.ay, A.ax) + .9); c.closePath(); c.fill(); } }
    for (const P of V.palms) { if (P.hit) continue; const k = Math.min(1, P.t / P.warn); c.save(); c.translate(P.x, P.y); c.scale(1, .55); c.rotate(P.a); tsPalmPath(c, 1.6 + k * 1); c.fillStyle = `rgba(20,14,8,${.12 + k * .3})`; c.fill(); c.strokeStyle = `rgba(255,120,60,${.3 + k * .5})`; c.lineWidth = 2; c.stroke(); c.restore(); }
    for (const R of V.rings) { const k = R.t / .9; c.strokeStyle = R.gold ? `rgba(255,214,120,${.6 * (1 - k)})` : `rgba(230,220,200,${.4 * (1 - k)})`; c.lineWidth = R.gold ? 3 : 1.6; for (let q = 0; q < (R.gold ? 2 : 3); q++) { const rr = R.r * Math.min(1, k * 1.4 + q * .15); c.beginPath(); c.ellipse(R.x, R.y, rr, rr * .45, 0, 0, 7); c.stroke(); } }
  }
  function tsWorld(t) {
    const V = city && city.ts; if (!V) return; const c = ctx, T = TILE, v = view || { x: 0, y: 0, w: 1e4, h: 1e4 };
    for (const b of V.deb) if (!b.rest) { c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(b.x, b.y, 3, 1.2, 0, 0, 7); c.fill(); c.save(); c.translate(b.x, b.y - b.z); c.rotate(b.rot); c.fillStyle = b.col; if (b.pole) c.fillRect(-b.len / 2, -1, b.len, 2.2); else c.fillRect(-b.len / 2, -1.4, b.len, 2.8); c.restore(); }
    for (const p of V.dust) { const k = p.t / p.life; if (p.pebble) { c.fillStyle = '#8a8478'; c.fillRect(p.x - 1.5, p.y - 1.5 - k * 20, 3, 3); continue; } c.fillStyle = `rgba(190,182,166,${.45 * (1 - k)})`; c.beginPath(); c.arc(p.x, p.y, p.r * (1 + k), 0, 7); c.fill(); }
    for (const I of V.imps) { const k = I.t / .5; c.save(); c.translate(I.x + Math.cos(I.a) * k * 50, I.y + Math.sin(I.a) * k * 30); c.rotate(I.a + Math.PI / 2); c.globalAlpha = .7 * (1 - k); tsPalmPath(c, 1.1 + k * .9); c.fillStyle = 'rgba(255,236,180,.35)'; c.fill(); c.strokeStyle = 'rgba(255,214,130,.9)'; c.lineWidth = 1.4; c.stroke(); c.restore(); }
    for (const R of V.thr) { const k = R.t / .5; c.strokeStyle = `rgba(255,240,210,${.5 * (1 - k)})`; c.lineWidth = 2; c.beginPath(); c.moveTo(R.x + Math.cos(R.a) * 20, R.y + Math.sin(R.a) * 12); c.lineTo(R.x + Math.cos(R.a) * (60 + k * 50), R.y + Math.sin(R.a) * (36 + k * 30)); c.stroke(); }
    for (const R of V.arcs) { const k = R.t / .5; c.strokeStyle = `rgba(255,240,210,${.55 * (1 - k)})`; c.lineWidth = 3 - k * 2; c.beginPath(); c.ellipse(R.x, R.y - 18, R.r * (.8 + k * .2), R.r * .4, 0, 0, 7); c.stroke(); }
    for (const P of V.palms) { const k = P.t / P.warn; if (k < .55 || P.t > P.warn + .3) continue; const q = Math.min(1, (k - .55) / .45), al = P.hit ? Math.max(0, 1 - (P.t - P.warn) / .3) : q, s = 2.6 + (1 - q) * .8, lift = (1 - q) * 220; c.save(); c.translate(P.x, P.y - lift - 10); c.scale(1, .62); c.rotate(P.a); c.globalAlpha = .7 * al; tsPalmPath(c, s); const g = c.createRadialGradient(0, 0, 4, 0, 0, 60); g.addColorStop(0, 'rgba(255,240,190,.75)'); g.addColorStop(1, 'rgba(230,170,60,.35)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(200,140,40,.95)'; c.lineWidth = 2; c.stroke(); c.save(); tsPalmPath(c, s); c.clip(); c.strokeStyle = 'rgba(170,110,30,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-24, 8); c.quadraticCurveTo(-4, -8, 22, -2); c.moveTo(-22, 14); c.quadraticCurveTo(0, 2, 18, 10); c.moveTo(0, 18); c.quadraticCurveTo(-4, 0, 2, -14); c.stroke(); c.beginPath(); c.arc(0, 4, 7, 0, 7); c.stroke(); c.restore(); c.restore(); } // a giant palm of golden Qi with the lines of a hand and a wheel in the middle, coming down
    if (V.kick && V.boss) { const k = Math.min(1, V.kick.t / .55), x = V.kick.x + (V.boss.x + V.boss.face * 12 - V.kick.x) * k, y = V.kick.y - Math.sin(k * Math.PI) * 60 - 20 * k; tsItem(c, 'staff', x, y, k * 9, .5, 1, t); }
    c.fillStyle = '#e0b830'; for (const L of V.leaves) { c.save(); c.translate(L.x, L.y - L.z); c.rotate(L.t * 3 + L.ph); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 3, -.9, .9); c.closePath(); c.fill(); c.restore(); }
    for (const C of V.cranes) { if (C.y < v.y - 80 || C.y > v.y + v.h + 80 || C.x < v.x - 80 || C.x > v.x + v.w + 80) continue; const fl = Math.sin(t * 2 + C.ph); c.save(); c.translate(C.x, C.y + Math.sin(t * .5 + C.ph) * 6); c.fillStyle = 'rgba(0,0,0,.1)'; c.beginPath(); c.ellipse(10, 60, 20, 4, 0, 0, 7); c.fill(); c.fillStyle = '#f4f2ee'; c.beginPath(); c.ellipse(0, 0, 12, 4, 0, 0, 7); c.fill(); c.strokeStyle = '#1e1a18'; c.lineWidth = 2; c.beginPath(); c.moveTo(10, -1); c.lineTo(22, -3); c.stroke(); c.fillStyle = '#d83a2a'; c.beginPath(); c.arc(22, -4, 1.6, 0, 7); c.fill(); c.strokeStyle = '#8a8070'; c.lineWidth = 1; c.beginPath(); c.moveTo(23, -3); c.lineTo(28, -2); c.moveTo(-11, 0); c.lineTo(-24, 1); c.stroke(); c.fillStyle = '#f4f2ee'; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-2, sd * 8 * fl - 6 * sd, 2, sd * 22 * fl); c.lineTo(8, sd * 20 * fl); c.quadraticCurveTo(6, 0, 4, 0); c.fill(); c.fillStyle = '#1e1a18'; c.beginPath(); c.moveTo(1, sd * 21 * fl); c.lineTo(8, sd * 20 * fl); c.lineTo(5, sd * 14 * fl); c.fill(); c.fillStyle = '#f4f2ee'; } c.restore(); } // red-crowned cranes flying over the summit
    tsBubbles();
    if (V.ph === 'walk' || V.ph === 'won') { c.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 0; k < 3; k++) { const x = v.x + ((k * 377 + t * 12) % (v.w + 400)) - 200, y = v.y + ((k * 211) % v.h); c.beginPath(); c.ellipse(x, y, 180, 24, 0, 0, 7); c.fill(); } } // thin mist drifting past
  }
  function tsHud(top) {
    const V = city && city.ts; if (!V || V.card < 0 || V.card > 3.6) return; const c = ctx, Tt = V.card, a = Math.max(0, Math.min(1, Tt / .3, (3.6 - Tt) / .5)), cy = H * .7, bh = 110 * a;
    const g = c.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(40,14,8,.86)'); g.addColorStop(.75, 'rgba(40,14,8,.86)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, cy - bh / 2, W, bh);
    c.save(); c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle'; const lw = Math.min(1, Tt / .6) * (W * .42); c.fillStyle = '#c8a24a'; c.fillRect(W / 2 - lw, cy - 42, lw * 2, 1.5); c.fillRect(W / 2 - lw, cy + 38, lw * 2, 1.5);
    c.font = 'bold 12px Georgia, serif'; c.fillStyle = '#e8c890'; c.fillText('少林寺  ·  EL GUARDIÁN DEL QI  ·  少林寺', W / 2, cy - 28);
    let fs = 38; c.font = `bold ${fs}px Georgia, serif`; const txt = 'MAESTRO SHAOLIN', tw = c.measureText(txt).width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); c.font = `bold ${fs}px Georgia, serif`; }
    const tg = c.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); tg.addColorStop(0, '#fff4d8'); tg.addColorStop(.5, '#e8b048'); tg.addColorStop(1, '#8a4a18'); c.lineWidth = 5; c.strokeStyle = '#000'; c.strokeText(txt, W / 2, cy + 4); c.fillStyle = tg; c.fillText(txt, W / 2, cy + 4);
    c.font = 'italic 13px Georgia, serif'; c.fillStyle = '#f0e0c8'; c.fillText('El monje más viejo de la montaña', W / 2, cy + 50); c.restore();
  }
  function tsFocus() { const V = city && city.ts, d = dragon; if (!V || V.ph !== 'fight') return null; const B = V.boss; if (!B || B.state === 'dead') return null; return { x: d.x * .62 + B.x * .38, y: d.y * .62 + (B.y - 30) * .38 }; }
  function tsLight() { const V = city && city.ts; return V && (V.ph === 'fight' || V.ph === 'intro') ? 'rgba(40,20,10,0.1)' : 'rgba(30,26,40,0.04)'; }

  registerMap({ id: 'v2templo', challenge: true, hidden: true, name: 'El Templo Shaolin', label: '🏯 Templo Shaolin', ico: '🏯', boss: 'El Maestro Shaolin', region: 'Viajes 2.0', level: 24, xp: 740, wave: 14,
    grid: () => TS_GRID, paint: m => tsPaint(m), fights: [], citizens: 0, start: { x: 24, y: 86.2 }, testStart: { x: 24, y: 24 }, greeting: ' ', bg: '#d6dee6',
    light: () => tsLight(), onEnter: () => tsEnter(), update: dt => tsUpdate(dt), drawGround: t => tsGround(t), drawWorld: t => tsWorld(t), drawHud: top => tsHud(top), focus: () => tsFocus(), sorted: (objs, t) => tsSorted(objs, t),
    wide: () => !!(city && city.ts && (city.ts.ph === 'fight' || city.ts.ph === 'dying' || (city.ts.ph === 'intro' && city.ts.et > 2))), zoomW: () => .8 });
