  // ===== Tierras Salvajes: a portal of the dungeon. You leave through the gate of Valdoria (the castle wall closes behind you) into a wide open land that you can explore in every direction, with YOUR dungeon stats. Big trees hide rabbits and slimes; a village whose houses have owners; a lumber camp, an outpost of Valdoria, hunters, a wolf den, a bandit camp, a bear cave and a fallen fort. Enemy level (1-30) grows with the distance from the gate; two fires (the village and the hermit) regenerate you fast =====
  const WL_C = 160, WL_R = 60, WL_WALL = 4, WL_GATE = { x: 6, y: 30 }, WL_MX = 100, WL_STR = 1.15; // (the east part, from column 100, is the mountains; WL_STR: the strength of every enemy of the land, a bit above the base: only the strength, not the level)
  let WL_OPEN = false; try { WL_OPEN = localStorage.getItem(SK('wildMtn')) === '1'; } catch (e) {} // the mountain pass opens when the Lumberjack falls
  const wlOpen = () => WL_OPEN; // (also in the test game: the pass only opens when the Lumberjack has fallen)
  const WL_LV = (x, y) => x >= WL_MX ? Math.max(30, Math.min(60, Math.round(30 + 30 * (x - WL_MX) / 52))) : Math.max(1, Math.min(30, Math.round(1 + 29 * (Math.hypot(x - WL_GATE.x, y - WL_GATE.y) - 6) / 78))); // the level of a place (in tiles): further from the gate, stronger (1-30); in the mountains 30-60
  const WL_PATHS = [[[4, 30], [20, 30], [37, 30], [52, 30], [70, 32], [86, 30]], [[37, 30], [38, 18], [38, 12]], [[37, 30], [40, 40], [42, 47]], [[52, 30], [58, 22], [66, 16]], [[52, 30], [60, 40], [72, 46]], [[72, 32], [76, 27]], [[40, 40], [26, 48]]];
  const WL_MPATHS = [[[86, 30], [96, 30], [108, 30], [116, 25], [124, 19], [134, 19], [142, 25], [150, 30]], [[116, 25], [117, 14]], [[124, 19], [130, 9]], [[108, 30], [114, 41]], [[114, 41], [124, 46], [132, 44]], [[134, 19], [142, 23]], [[142, 25], [147, 42]], [[132, 44], [147, 43]]]; // the trails of the mountains
  const WL_ALL = WL_PATHS.concat(WL_MPATHS);
  function wlPathDist(x, y) { let m = 1e9; for (const P of WL_ALL) for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(x0 + dx * t - x, y0 + dy * t - y)); } return m; }
  const WL_MTN2 = [[108, 8, 9, 5], [122, 6, 8, 4], [136, 6, 9, 5], [150, 9, 8, 6], [154, 21, 5, 5], [106, 18, 6, 5], [120, 31, 6, 6], [132, 31, 7, 6], [118, 51, 9, 6], [140, 52, 10, 5], [154, 48, 5, 7], [104, 48, 6, 5], [126, 37, 5, 4], [146, 35, 5, 4], [138, 40, 4, 3], [110, 40, 4, 3]]; // the ridges of the mountains
  const WL_MTN = [[66, 8, 13, 6], [86, 14, 7, 5], [22, 5, 9, 3], [90, 50, 8, 6], [52, 56, 9, 3], [14, 56, 8, 3]].concat(WL_MTN2); // mountains: centre and radii in tiles
  const WL_CABINS = [ // x, y, w, h in tiles; door: the side of the door; owner: who lives there (null: the foes of the place)
    { x: 31, y: 25, w: 3, h: 2, door: 's', roof: '#a8452e', sign: 'Panadería', owner: { name: 'Marta', job: 'panadera', shirt: '#e8d8c0', hair: '#5a3a1c', offer: { ico: '🍞', nm: 'Pan caliente (cura 50%)', cost: 20 }, lines: ['¡Pan caliente! Pero lejos del fuego, dragón.', 'Mi horno ya es bastante peligroso.'] } },
    { x: 42, y: 25, w: 3, h: 2, door: 's', roof: '#4a5a78', sign: 'Herrería', owner: { name: 'Tomás', job: 'herrero', shirt: '#7a4a2a', hair: '#2a2018', offer: { ico: '⚔️', nm: 'Afilar garras (+30% daño, 60 s)', cost: 50 }, lines: ['Los caballeros del puesto me piden espadas antidragón.', 'Dicen que vieron un dragón por aquí...'] } },
    { x: 31, y: 34, w: 3, h: 2, door: 'n', roof: '#7a6a2e', sign: 'Granja', owner: { name: 'Irma', job: 'granjera', shirt: '#8ab870', hair: '#c8c8c8', offer: { ico: '🍲', nm: 'Guiso (regeneración 45 s)', cost: 35 }, lines: ['Los lobos del sur me roban las gallinas.', 'Los cazadores no dan abasto.'] } },
    { x: 42, y: 34, w: 3, h: 2, door: 'n', roof: '#5a3a6a', sign: 'Casa de Pepe', owner: { name: 'Pepe', job: 'mensajero', shirt: '#6a8ad8', hair: '#8a5a2a', offer: { ico: '🗺️', nm: 'Pista: jefe y botín en el mapa', cost: 25 }, lines: ['Los leñadores del norte no paran de talar.', 'Y los bandidos del este asaltan el camino.'] } },
    { x: 33, y: 10, w: 3, h: 2, door: 's', roof: '#6a4a2a', sign: 'Casa del capataz', owner: null },
    { x: 38, y: 46, w: 4, h: 2, door: 'n', roof: '#3a5a3a', sign: 'Albergue de cazadores', owner: null },
    { x: 74, y: 23, w: 3, h: 2, door: 's', roof: '#5a6a5a', sign: 'Ermita', owner: { name: 'Orlan', job: 'ermitaño', shirt: '#9a8a6a', hair: '#e8e8e8', lines: ['Descansa junto a mi fuego, viajero.', 'Más allá solo quedan las ruinas del fuerte.'] } },
    { x: 54, y: 25, w: 2, h: 2, door: 's', roof: '#2a4a8a', sign: 'Torre', owner: null, tower: true },
  ];
  const WL_FIRES = [{ x: 37, y: 28.2, name: 'la fogata de la aldea' }, { x: 77.4, y: 26.4, name: 'el fuego del ermitaño' }, { x: 73, y: 44, name: '', bandit: true }]; // the first two heal
  const WL_PLACES = [ // each group has a reason to be there: foes are given by [kind, dx, dy] around the centre
    { id: 'lumber', name: 'Aserradero', ico: '🪓', msg: 'Los leñadores talan el bosque de la aldea', x: 38, y: 11, boss: true, foes: [['axeman', -4, 0], ['axeman', 3, 1], ['axeman', 0, 3.4], ['archer', -2, -3]] },
    { id: 'wolves', name: 'Cubil de lobos', ico: '🐺', msg: 'Los lobos acechan el ganado de la aldea', x: 24, y: 48, foes: [['wolf', -2, 0], ['wolf', 2, 1], ['wolf', 0, -2], ['rabbit', 3, 3]] },
    { id: 'hunters', name: 'Albergue de cazadores', ico: '🏹', msg: 'Los cazadores defienden su albergue', x: 42, y: 50, foes: [['archer', -3, 0], ['archer', 3, 1], ['axeman', 0, -2]] },
    { id: 'outpost', name: 'Puesto de Valdoria', ico: '🛡️', msg: 'Los caballeros de Valdoria buscan al dragón que vieron cerca', x: 50, y: 30, foes: [['knight', -2, -3], ['knight', 2, 3], ['squire', 0, -4], ['archer', 4, -1], ['healer', 5, 2]] },
    { id: 'sentry', name: 'Vigías bandidos', ico: '🗡️', msg: 'Unos bandidos vigilan el camino del este', x: 62, y: 37, foes: [['axeman', -2, 0], ['archer', 2, 1]] },
    { id: 'cave', name: 'Cueva del oso', ico: '🐻', msg: 'Una cueva: el oso protege su cubil', x: 66, y: 16, foes: [['bear', -1, 0], ['bear', 2, 1], ['wolf', 0, 3]] },
    { id: 'bandits', name: 'Campamento bandido', ico: '⛺', msg: 'Los bandidos acampan con su botín', x: 73, y: 46, foes: [['axeman', -3, -1], ['axeman', 3, 1], ['axeman', 0, 3], ['archer', -2, 3], ['archer', 3, -3]] },
    { id: 'fort', name: 'Fuerte caído', ico: '🏚️', msg: 'Las ruinas de una orden olvidada: sus últimos caballeros siguen de guardia', x: 89, y: 30, foes: [['knight', -3, -3], ['knight', 3, -3], ['knight', 0, 3], ['squire', -4, 1], ['squire', 4, 1], ['healer', 0, 0], ['archer', -1, -5]] },
    { id: 'pass', mtn: true, name: 'Garita del Paso', ico: '🚧', msg: 'Mercenarios guardan el paso: nadie sube sin pelear', x: 106, y: 30, foes: [['axeman', -3, -3], ['axeman', 3, 3], ['archer', 0, -4], ['archer', -3, 3], ['knight', 3, -2]] },
    { id: 'bearden', mtn: true, name: 'Cubil de osos pardos', ico: '🐻', msg: 'Los osos de la montaña defienden su cubil', x: 114, y: 41, foes: [['bear', -2, 0], ['bear', 2, 1], ['bear', 0, -2], ['wolf', 3, 3]] },
    { id: 'snowcamp', mtn: true, name: 'Campamento de cazadores', ico: '🏕️', msg: 'Cazadores de la nieve vigilan el sendero', x: 117, y: 13, foes: [['archer', -3, 0], ['archer', 3, 1], ['archer', 0, -3], ['axeman', -1, 3], ['healer', 0, 0]] },
    { id: 'wolfpack', mtn: true, name: 'Manada de las nieves', ico: '🐺', msg: 'Una manada enorme caza entre los riscos', x: 130, y: 9, foes: [['wolf', -3, 0], ['wolf', 3, 1], ['wolf', 0, -3], ['wolf', -2, 3], ['wolf', 2, -2], ['bear', 0, 2]] },
    { id: 'ruins', mtn: true, name: 'Ruinas del monasterio', ico: '🏛️', msg: 'Los guardianes de un monasterio olvidado no descansan', x: 132, y: 44, foes: [['knight', -3, -2], ['knight', 3, -2], ['knight', 0, 3], ['squire', -4, 1], ['squire', 4, 1], ['healer', 0, 0]] },
    { id: 'watch', mtn: true, name: 'Atalaya del águila', ico: '🗼', msg: 'Arqueros de élite vigilan desde la atalaya', x: 142, y: 23, foes: [['archer', -3, -2], ['archer', 3, -2], ['archer', 0, 3], ['archer', -3, 2], ['knight', 3, 2]] },
    { id: 'mine', mtn: true, name: 'Mina abandonada', ico: '⛏️', msg: 'Mineros furiosos y un oso protegen la mina', x: 147, y: 42, foes: [['axeman', -3, -1], ['axeman', 3, 1], ['axeman', 0, 3], ['bear', -2, -3], ['archer', 3, -3]] },
    { id: 'summit', mtn: true, name: 'Cumbre del Coloso', ico: '⛰️', msg: 'La cumbre tiembla: el Coloso despierta', x: 153, y: 30, boss: 'colossus', foes: [] },
  ];
  for (const P of WL_PLACES) P.lv = WL_LV(P.x, P.y);
  const WL_VILLAGE = { x: 37, y: 30, r: 11 };
  const WL_NOTREE = (x, y) => { // where the big trees may not grow: roads, the village, the places, cabins, mountains, the wall
    if (x < WL_WALL + 3 || x >= WL_MX - 5 || y < 3 || y > WL_R - 4) return true; if (wlPathDist(x, y) < 2.6) return true; if (Math.hypot(x - WL_VILLAGE.x, y - WL_VILLAGE.y) < WL_VILLAGE.r) return true;
    for (const P of WL_PLACES) if (Math.hypot(x - P.x, y - P.y) < 7) return true; for (const c of WL_CABINS) if (x > c.x - 2.5 && x < c.x + c.w + 2.5 && y > c.y - 2.5 && y < c.y + c.h + 2.5) return true;
    for (const [cx, cy, rx, ry] of WL_MTN) if (Math.pow((x - cx) / (rx + 1.5), 2) + Math.pow((y - cy) / (ry + 1.5), 2) < 1) return true; for (const f of WL_FIRES) if (Math.hypot(x - f.x, y - f.y) < 4) return true; return false;
  };
  const WL_TREES = (() => { // big trees: few and large in the meadow, denser in the forests; some of them hide a critter
    const t = [];
    for (let cy = 3; cy < WL_R - 3; cy += 2) for (let cx = WL_WALL + 3; cx < WL_MX - 5; cx += 2) {
      const x = cx + hash(cx, cy + 3) * 1.6, y = cy + hash(cx + 9, cy) * 1.6; if (WL_NOTREE(x, y)) continue;
      const forest = (y < 20 && x > 28 && x < 58) || (y > 40 && x > 18 && x < 62) || x > 60, thr = x < 30 ? .62 : forest ? .5 : .84; if (hash(cx * 3 + 1, cy * 5 + 2) * 2 < thr) continue;
      t.push({ x: Math.floor(x), y: Math.floor(y), s: (x < 30 ? 1.25 : 1) * (.85 + hash(cx, cy + 40) * .4), crit: hash(cx + 5, cy + 5) * 2 < (x < 32 ? .4 : x < 62 ? .12 : .06), st: 'idle', cd: 0 });
    }
    return t;
  })();
  const WL_MAP = (() => {
    const g = []; for (let y = 0; y < WL_R; y++) g.push(new Array(WL_C).fill('.'));
    for (let y = 0; y < WL_R; y++) { for (let x = 0; x < WL_WALL; x++) g[y][x] = '#'; for (let x = WL_C - 4; x < WL_C; x++) g[y][x] = '#'; }
    for (let x = 0; x < WL_C; x++) for (const y of [0, 1, WL_R - 2, WL_R - 1]) g[y][x] = g[y][x] === '#' || x >= WL_MX ? '#' : 'T';
    for (const [cx, cy, rx, ry] of WL_MTN) for (let y = 0; y < WL_R; y++) for (let x = 0; x < WL_C; x++) { const k = Math.pow((x + .5 - cx) / rx, 2) + Math.pow((y + .5 - cy) / ry, 2); if (k < .8 + hash(x, y + 7) * .25 && wlPathDist(x, y) > 2.2 && !(Math.hypot(x - 66, y - 16) < 3.4) && !WL_PLACES.some(P => P.mtn && Math.hypot(x - P.x, y - P.y) < 7)) g[y][x] = '#'; }
    for (let y = 0; y < WL_R; y++) for (let x = WL_MX - 4; x < WL_MX; x++) g[y][x] = y >= 28 && y <= 32 ? '.' : '#'; // the wall of rock with the mountain pass in it (closed with rocks until the Lumberjack falls)
    for (const c of WL_CABINS) for (let y = c.y; y < c.y + c.h; y++) for (let x = c.x; x < c.x + c.w; x++) g[y][x] = '#';
    for (const f of [[84, 27, 1, 3], [84, 32, 1, 3], [92, 26, 1, 3], [92, 33, 1, 3], [86, 24, 4, 1], [86, 36, 4, 1]]) for (let y = f[1]; y < f[1] + f[3]; y++) for (let x = f[0]; x < f[0] + f[2]; x++) g[y][x] = '#'; // the ruined walls of the fort
    for (const t of WL_TREES) if (g[t.y][t.x] === '.') g[t.y][t.x] = 'T';
    for (let y = 27; y <= 33; y++) for (let x = WL_WALL; x < WL_WALL + 3; x++) g[y][x] = '.';
    return g.map(r => r.join(''));
  })();
  function wlTree(m, t) { // a big, nice tree
    const px = t.x * 32 + 16, py = t.y * 32 + 30, s = t.s, h = hash(t.x, t.y);
    m.fillStyle = 'rgba(0,0,0,.28)'; m.beginPath(); m.ellipse(px + 3 * s, py, 20 * s, 6 * s, 0, 0, 6.3); m.fill();
    m.fillStyle = '#5a3a20'; m.beginPath(); m.moveTo(px - 5 * s, py); m.lineTo(px - 3 * s, py - 24 * s); m.lineTo(px + 3 * s, py - 24 * s); m.lineTo(px + 5 * s, py); m.closePath(); m.fill(); m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px + 1 * s, py - 22 * s, 3 * s, 22 * s);
    const cols = h > .5 ? ['#2a6a2e', '#3a8a38', '#5aaa48'] : ['#276a3a', '#368a48', '#58aa5a'];
    for (const [ox, oy, r, c] of [[-12, -26, 15, 0], [12, -26, 15, 0], [0, -32, 18, 0], [-6, -38, 15, 1], [8, -40, 14, 1], [0, -48, 14, 1], [-5, -46, 8, 2], [6, -34, 7, 2]]) { m.fillStyle = cols[c]; m.beginPath(); m.arc(px + ox * s, py + oy * s, r * s, 0, 6.3); m.fill(); }
    m.fillStyle = 'rgba(255,255,200,.16)'; m.beginPath(); m.arc(px - 6 * s, py - 46 * s, 7 * s, 0, 6.3); m.fill();
  }
  function wlPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const px = x * T, py = y * T, h = hash(x + 7, y + 3), b = 76 + Math.floor(h * 14); m.fillStyle = `rgb(${b - 6 + Math.floor(Math.max(0, x - 50) * .45)},${b + 40 - Math.floor(Math.max(0, x - 50) * .5)},${b - 24})`; m.fillRect(px, py, T, T);
      for (let k = 0; k < 3; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? 'rgba(20,70,20,.33)' : 'rgba(170,190,70,.3)'; m.fillRect(px + q * 27, py + hash(k, x + y) * 26, 2, 5); }
      if (h * 2 > .975 && h * 2 < 1) { m.fillStyle = ['#ffe070', '#ff9ab0', '#fff'][Math.floor(h * 1000) % 3]; m.beginPath(); m.arc(px + h * 90 % 28 + 2, py + h * 70 % 26 + 3, 2, 0, 6.3); m.fill(); } } // grass and flowers
    wlMtnTerrain(m);
    m.lineCap = 'round'; m.lineJoin = 'round'; for (const [w, col] of [[44, '#8a6a3c'], [36, '#a8844c']]) { m.strokeStyle = col; m.lineWidth = w; for (const P of WL_PATHS) { m.beginPath(); P.forEach(([x, y], i) => i ? m.lineTo(x * T, y * T) : m.moveTo(x * T, y * T)); m.stroke(); } } // the roads
    const rock = (x, y) => { const h = hash(x, y + 33); return `rgb(${84 + Math.floor(h * 24)},${88 + Math.floor(h * 22)},${78 + Math.floor(h * 16)})`; }, isRock = (x, y) => x >= WL_WALL && MAP[y] && MAP[y][x] === '#' && !WL_CABINS.some(c => x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (isRock(x, y)) { const px = x * T, py = y * T; m.fillStyle = rock(x, y); m.fillRect(px, py, T, T); for (let k = 0; k < 4; k++) { const q = hash(x * 3 + k, y * 7); m.fillStyle = q < .5 ? 'rgba(40,40,36,.22)' : 'rgba(190,190,170,.16)'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(y, k + x) * T, 3 + q * 5, 2 + q * 3, q * 3, 0, 6.3); m.fill(); } } // mossy rock ground
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (isRock(x, y)) { const px = x * T, py = y * T; for (const [dx, dy, ex, ey] of [[0, 1, 16, T + 3], [0, -1, 16, -3], [-1, 0, -3, 16], [1, 0, T + 3, 16]]) { const nx = x + dx, ny = y + dy; if (!MAP[ny] || MAP[ny][nx] === undefined || isRock(nx, ny) || (MAP[ny][nx] === 'T' && ny >= 2)) continue; m.fillStyle = rock(x, y); m.beginPath(); m.ellipse(px + ex + (dx ? 0 : hash(x, y + 11) * 6 - 3), py + ey + (dy ? 0 : hash(x + 2, y) * 6 - 3), dx ? 7 : 19, dy ? 7 : 19, 0, 0, 6.3); m.fill(); if (dy > 0) { m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(px + 16, py + T + 6, 18, 5, 0, 0, 6.3); m.fill(); } } } // bumpy edges: no more straight cuts
    const objs = []; // everything with height, from back to front
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'T' && (y < 2 || y >= ROWS - 2 || x >= COLS - 4)) objs.push({ y, f: () => wlTree(m, { x, y, s: .95 + hash(x, y) * .3 }) });
    for (const [cx, cy, rx, ry] of WL_MTN) { const n = Math.ceil(rx * 1.3); for (let i = 0; i < n; i++) { const a = (i + hash(i, cx)) / n, bx = (cx - rx * .85 + a * rx * 1.7) * T, by = (cy + ry * (.2 + hash(i, cy) * .6) * (.6 + .4 * Math.cos((a - .5) * 3))) * T, w = (2.8 + hash(i, 3 + cx) * 2.6) * T, hh = (2.8 + hash(i + 9, cy) * 2.6 + ry * .35) * T; objs.push({ y: by / T, f: () => wlPeak(m, bx, by, w, hh, i * 7 + cx) }); } }
    for (const c of WL_CABINS) objs.push({ y: c.y + c.h, f: () => wlCabin(m, c) });
    objs.sort((a, b) => a.y - b.y); for (const o of objs) o.f();
    wlPlaces(m); wlMtnPlaces(m); wlWall(m);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(7.6 * T, 28.2 * T, 3.4 * T, 14, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 8px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('→ Aldea · Tierras Salvajes', 9.3 * T, 28.2 * T + 7);
  }
  function wlPeak(m, bx, by, w, hh, sd) { // a mountain peak: a lit and a shaded face with jagged ridges, a snow cap, cracks and pines at its foot
    const ax = bx - w * .06, ay = by - hh, jag = (a, b, k) => { const pts = []; for (let i = 1; i < 5; i++) { const t = i / 5; pts.push([a[0] + (b[0] - a[0]) * t + (hash(sd + i, k) - .25) * w * .07, a[1] + (b[1] - a[1]) * t]); } return pts; };
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(bx + w * .08, by + 3, w * .62, 8, 0, 0, 6.3); m.fill();
    const L = jag([ax, ay], [bx - w / 2, by], 1), R = jag([ax, ay], [bx + w / 2, by], 2);
    m.fillStyle = '#8c8478'; m.beginPath(); m.moveTo(ax, ay); for (const q of L) m.lineTo(q[0], q[1]); m.lineTo(bx - w / 2, by); m.lineTo(bx + w * .06, by); m.closePath(); m.fill(); // lit face
    m.fillStyle = '#58524c'; m.beginPath(); m.moveTo(ax, ay); m.lineTo(bx + w * .06, by); m.lineTo(bx + w / 2, by); for (const q of R.slice().reverse()) m.lineTo(q[0], q[1]); m.closePath(); m.fill(); // shaded face
    m.strokeStyle = 'rgba(30,26,22,.55)'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(ax, ay); m.lineTo(bx + w * .06, by); m.stroke(); for (let k = 0; k < 3; k++) { const t = .3 + k * .22, cx0 = ax + (bx - w * .3 - ax) * t * (k % 2 ? 1 : .6), cy0 = ay + hh * t; m.beginPath(); m.moveTo(cx0, cy0); m.lineTo(cx0 + w * .06, cy0 + hh * .12); m.lineTo(cx0 + w * .02, cy0 + hh * .2); m.stroke(); }
    const sy = ay + hh * .34; m.fillStyle = '#f4f7fb'; m.beginPath(); m.moveTo(ax, ay); for (let i = 1; i < 5; i++) m.lineTo(ax - w * .17 * (1 - i / 6) - (i % 2) * 3, ay + (sy - ay) * (i % 2 ? .65 : 1) * i / 4 * 1.0); m.lineTo(ax - w * .1, sy); m.lineTo(ax, sy - hh * .07); m.lineTo(ax + w * .08, sy + hh * .02); m.lineTo(ax + w * .13, sy - hh * .05); m.lineTo(ax + w * .2, sy - hh * .1); m.closePath(); m.fill();
    m.fillStyle = '#c4d0e2'; m.beginPath(); m.moveTo(ax, ay); m.lineTo(ax + w * .2, sy - hh * .1); m.lineTo(ax + w * .13, sy - hh * .05); m.lineTo(ax + w * .08, sy + hh * .02); m.lineTo(ax, sy - hh * .07); m.closePath(); m.fill();
    for (const [ox, sc] of [[-.34, 1], [.3, .8], [-.12, .6]]) { const px = bx + ox * w, pw = 11 * sc, ph = 24 * sc; m.fillStyle = '#5a3a20'; m.fillRect(px - 1.5, by - 5, 3, 6); for (let k = 0; k < 3; k++) { m.fillStyle = k % 2 ? '#2a6a34' : '#1f5a2a'; m.beginPath(); m.moveTo(px - pw * (1 - k * .22), by - 3 - k * ph * .26); m.lineTo(px, by - ph + k * ph * .1 - 2); m.lineTo(px + pw * (1 - k * .22), by - 3 - k * ph * .26); m.closePath(); m.fill(); } } // pines
  }
  function wlCabin(m, c) { const T = 32, x0 = c.x * T, y0 = c.y * T, w = c.w * T, h = c.h * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x0 + 4, y0 + h - 4, w, 9);
    m.fillStyle = c.tower ? '#8a8a96' : '#7a5230'; m.fillRect(x0, y0 + 14, w, h - 14); m.strokeStyle = 'rgba(40,22,8,.55)'; m.lineWidth = 1.2; for (let k = 1; k < 5; k++) { m.beginPath(); m.moveTo(x0, y0 + 14 + k * (h - 14) / 5); m.lineTo(x0 + w, y0 + 14 + k * (h - 14) / 5); m.stroke(); }
    m.fillStyle = c.roof; m.strokeStyle = '#1a0a06'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(x0 - 8, y0 + 16); m.lineTo(x0 + w / 2, y0 - (c.tower ? 22 : 10)); m.lineTo(x0 + w + 8, y0 + 16); m.closePath(); m.fill(); m.stroke();
    const dx = x0 + w / 2 - 7, dy = c.door === 's' ? y0 + h - 22 : y0 + 14; m.fillStyle = '#2a1608'; m.fillRect(dx, dy, 14, 22); m.fillStyle = '#ffd36a'; m.fillRect(x0 + 8, y0 + 22, 8, 8); m.fillRect(x0 + w - 16, y0 + 22, 8, 8);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1; m.font = 'bold 7px Georgia, serif'; const tw = m.measureText(c.sign).width + 8; m.beginPath(); m.roundRect(x0 + w / 2 - tw / 2, y0 + 16, tw, 10, 2); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(c.sign, x0 + w / 2, y0 + 21);
    if (c.tower) { m.strokeStyle = '#5a3a1c'; m.lineWidth = 2; m.beginPath(); m.moveTo(x0 + w + 10, y0 + h); m.lineTo(x0 + w + 10, y0 - 18); m.stroke(); m.fillStyle = '#2a4a8a'; m.beginPath(); m.moveTo(x0 + w + 10, y0 - 18); m.lineTo(x0 + w + 28, y0 - 12); m.lineTo(x0 + w + 10, y0 - 6); m.closePath(); m.fill(); } }
  function wlPlaces(m) { const T = 32, st = (x, y, r) => { m.fillStyle = '#7a5230'; m.beginPath(); m.ellipse(x * T, y * T + 4, r * 1.2, r * .7, 0, 0, 6.3); m.fill(); m.fillStyle = '#c8a070'; m.beginPath(); m.ellipse(x * T, y * T, r * 1.2, r * .7, 0, 0, 6.3); m.fill(); m.strokeStyle = '#8a6040'; m.lineWidth = 1; m.beginPath(); m.ellipse(x * T, y * T, r * .6, r * .35, 0, 0, 6.3); m.stroke(); };
    for (const [x, y] of [[34, 8], [36, 14], [42, 9], [41, 13], [44, 12]]) st(x, y, 9); // stumps of the lumber camp
    for (let i = 0; i < 5; i++) { m.fillStyle = i % 2 ? '#8a5a30' : '#9a6a3a'; m.beginPath(); m.ellipse(35 * T + i * 7, 13.4 * T, 14, 4.5, 0, 0, 6.3); m.fill(); }
    m.fillStyle = '#6a3a1c'; for (const dy of [0, 1.2]) { m.fillRect(36.6 * T, (12.6 + dy) * T, 40, 9); } // the log pile
    for (let i = 0; i < 5; i++) { m.strokeStyle = '#5a3a1c'; m.lineWidth = 3; const x = (47 + i * .5) * T; m.beginPath(); m.moveTo(x, 29.2 * T); m.lineTo(x, 28.1 * T); m.stroke(); m.beginPath(); m.moveTo(x, 31.6 * T); m.lineTo(x, 32.7 * T); m.stroke(); } // the barricade at the outpost
    for (const [x, y] of [[46.6, 29.2], [46.6, 31.6]]) { m.fillStyle = '#7a5230'; m.fillRect(x * T - 3, y * T - 3, 6 * T, 6); }
    for (const [x, y, c] of [[70.5, 43.5, '#8a3a2a'], [75.5, 43, '#7a5a3a'], [72.5, 48, '#8a3a2a']]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x * T, y * T + 18, 40, 8, 0, 0, 6.3); m.fill(); m.fillStyle = c; m.strokeStyle = '#2a0e08'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(x * T - 38, y * T + 16); m.lineTo(x * T, y * T - 26); m.lineTo(x * T + 38, y * T + 16); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#1a0a06'; m.beginPath(); m.moveTo(x * T - 8, y * T + 16); m.lineTo(x * T, y * T - 4); m.lineTo(x * T + 8, y * T + 16); m.closePath(); m.fill(); } // bandit tents
    m.fillStyle = '#7a5a30'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; for (const [x, y] of [[76.4, 46.4], [68.4, 46.6]]) { m.fillRect(x * T, y * T, 18, 15); m.strokeRect(x * T, y * T, 18, 15); }
    m.fillStyle = '#0c0806'; m.beginPath(); m.ellipse(66 * T, 15.6 * T, 40, 26, 0, Math.PI, 0); m.fill(); m.fillStyle = '#e8e0cc'; for (const [x, y] of [[64.2, 16.6], [68, 16.9]]) { m.beginPath(); m.arc(x * T, y * T, 3.4, 0, 6.3); m.fill(); } // the cave and bones
    for (const [x, y, w, h] of [[84, 27, 1, 3], [84, 32, 1, 3], [92, 26, 1, 3], [92, 33, 1, 3], [86, 24, 4, 1], [86, 36, 4, 1]]) { m.fillStyle = '#8a8676'; m.fillRect(x * T, y * T, w * T, h * T); m.strokeStyle = 'rgba(30,26,20,.5)'; m.lineWidth = 1.2; for (let k = 0; k <= h * 4; k++) { m.beginPath(); m.moveTo(x * T, y * T + k * 8); m.lineTo((x + w) * T, y * T + k * 8); m.stroke(); } } // the broken walls of the fort
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; for (const [x, y, t] of [[83, 29, 'FUERTE CAÍDO'], [70.6, 44, ''], [64, 18, 'CUIDADO: OSOS']]) { if (!t) continue; m.beginPath(); m.roundRect(x * T - 36, y * T, 72, 13, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 7px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(t, x * T, y * T + 7); m.fillStyle = '#d8c08a'; }
  }
  function wlWall(m) { // the castle wall of Valdoria: closed behind you, no way back
    const T = 32, W0 = WL_WALL * T; m.fillStyle = '#8a8676'; m.fillRect(0, 0, W0, WL_R * T); m.strokeStyle = 'rgba(40,36,30,.5)'; m.lineWidth = 1.2;
    for (let y = 0; y < WL_R * 4; y++) { m.beginPath(); m.moveTo(0, y * 8); m.lineTo(W0, y * 8); m.stroke(); for (let c = 0; c < W0 / 16; c++) { const bx = c * 16 + (y % 2 ? 8 : 0); m.beginPath(); m.moveTo(bx, y * 8); m.lineTo(bx, y * 8 + 8); m.stroke(); } }
    m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(W0 - 6, 0, 6, WL_R * T); m.fillStyle = '#a29e8c'; for (let y = 0; y < WL_R * 2; y++) m.fillRect(W0 - 10, y * 16 + 2, 10, 10); // battlements on the outer edge
    const gx = 0, gy0 = 26.4 * T, gy1 = 33.6 * T; m.fillStyle = '#1a1510'; m.beginPath(); m.moveTo(gx + 6, gy1); m.lineTo(gx + 6, gy0 + 40); m.quadraticCurveTo((W0) / 2, gy0 - 30, W0 - 8, gy0 + 40); m.lineTo(W0 - 8, gy1); m.closePath(); m.fill();
    m.strokeStyle = '#6a6a72'; m.lineWidth = 3; for (let i = 0; i < 7; i++) { const bx = 14 + i * 16; m.beginPath(); m.moveTo(bx, gy0 + 34 - Math.abs(i - 3) * -3 + 8); m.lineTo(bx, gy1); m.stroke(); } for (const gy of [28.6, 30.2, 31.8]) { m.beginPath(); m.moveTo(8, gy * T); m.lineTo(W0 - 10, gy * T); m.stroke(); }
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(10, 25 * T, W0 - 22, 14, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 9px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('VALDORIA', W0 / 2 - 2, 25 * T + 7);
  }
  function wlSlimeDraw(h, time) { // a plain green slime
    const a = h.state === 'dead' ? Math.max(0, 1 - h.deadT / 1.2) : 1, b = Math.sin(time * 6 + h.x * .1) * .12, sq = h.state === 'dead' ? .4 : 1; ctx.save(); ctx.globalAlpha = a; ctx.translate(h.x, h.y); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 4, 9, 3, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = h.hurtFlash > 0 ? '#fff' : 'rgba(96,214,110,.92)'; ctx.strokeStyle = '#1e6a2a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0 + 3 * (1 - sq), 9 * (1 + b), 7 * (1 - b) * sq, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-3, -3 * sq, 2.4, 1.4, -.5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#12301a'; ctx.fillRect(-3.4, -1 * sq, 1.8, 2.4); ctx.fillRect(1.6, -1 * sq, 1.8, 2.4); ctx.restore();
  }
  function wlMake(kind, L, x, y) { // one enemy with its own level
    const saved = wave, n0 = heroes.length; wave = L; spawnHero(kind === 'slime' ? 'knight' : kind, x, y); wave = saved; const h = heroes[heroes.length - 1]; if (heroes.length === n0 || !h) return null;
    if (solidAt(h.x, h.y)) freeDragon(h); h.wl = L;
    if (kind === 'bear') { h.hp = h.maxHp = Math.round(90 + L * 16); h.dmg = 8 + L * 1.1; }
    else if (kind === 'rabbit') { h.hp = h.maxHp = Math.round(3 + L * .6); h.dmg = 1.5 + L * .15; h.drawFn = x => drawStoryFoe(x); }
    else if (kind === 'slime') { h.hp = h.maxHp = Math.round(8 + L * 3); h.dmg = 2 + L * .45; h.speed = 38; h.r = 8; h.drawFn = wlSlimeDraw; h.slime = true; }
    h.maxHp = Math.round(h.maxHp * WL_STR); h.hp = h.maxHp; h.dmg *= WL_STR; // a bit stronger than the base: only strength, not the level
    return h;
  }
  function wlMakeBoss(P) { // El Leñador del Bosque: a huge lumberjack that guards the lumber camp
    const L = Math.max(...WL_PLACES.filter(q => !q.mtn).map(q => q.lv)) + 5, h = wlMake('axeman', L, (P.x + 1) * TILE, (P.y - 1.5) * TILE); if (!h) return null;
    h.boss = true; h.r = 13; h.wlBoss = true; h.hp = h.maxHp = bossPool(L, 28); h.dmg = Math.max(h.dmg, bossDmgAt(L) * .9); h.speed = 46; h.bossName = 'El Leñador del Bosque'; h.bossIcon = '🪓'; h.barCol = '#8a5a2a'; h.xpAmt = Math.round(lvNeed(Math.max(1, L - 4)) * 1.1); h.gold = 120 + L * 14; h.home = { x: h.x, y: h.y }; h.drawFn = x => { ctx.save(); ctx.translate(x.x, x.y); ctx.scale(1.45, 1.45); ctx.translate(-x.x, -x.y); drawAxeman(x); ctx.restore(); };
    say('🪓 ¡El Leñador del Bosque te ha visto!', '#ffb27a', true); return h;
  }
  const wlDmgK = () => (typeof mode !== 'undefined' && mode === 'wild' && city && city.wl && city.wl.sharp > 0 ? 1.3 : 1); // Tomás' sharpened claws
  function wlBuy(n, W0) { // a simple shop: stay close to the owner for a moment and the offer is bought (if you have the coins)
    const o = n.cab.owner.offer, d = dragon; if (!o) return;
    if (gold < o.cost) { n.sayT = 0; n.show = 3; n.extra = 'Te faltan monedas (' + o.cost + '💰)'; n.wait = W0.t + 6; return; }
    if (n.name === 'Marta') { if (d.hp >= d.maxHp) { n.extra = 'Estás sano, ¡vuelve cuando te duela!'; n.show = 3; n.wait = W0.t + 6; return; } d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .5); d.potionFx = { t: 0, lv: 1 }; }
    else if (n.name === 'Tomás') W0.sharp = 60; else if (n.name === 'Irma') W0.stew = 45; else if (n.name === 'Pepe') W0.tip = true;
    gold -= o.cost; sfx('coin'); say(o.ico + ' ' + o.nm + ' · -' + o.cost + '💰', '#ffe9b0', false); n.wait = W0.t + 20; n.extra = '¡Gracias!'; n.show = 3;
  }
  const wlBuyBtn = document.createElement('button'); wlBuyBtn.id = 'wlBuyBtn'; wlBuyBtn.hidden = true; wlBuyBtn.style.cssText = 'position:fixed;left:50%;bottom:calc(214px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:41;width:44px;height:44px;padding:0;border-radius:50%;border:2px solid #ffe08a;background:radial-gradient(circle at 35% 30%,#a8842a,#4a3408);color:#fff;font:22px/40px system-ui;text-align:center;box-shadow:0 3px 10px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35);cursor:pointer';
  document.body.appendChild(wlBuyBtn); let wlBuyNpc = null; // the shop button: nothing is bought just by walking past the owner
  for (const ev of ['touchstart', 'pointerdown', 'mousedown']) wlBuyBtn.addEventListener(ev, e => e.stopPropagation());
  wlBuyBtn.addEventListener('click', e => { e.stopPropagation(); const W0 = city && city.wl; if (W0 && wlBuyNpc && mode === 'wild') wlBuy(wlBuyNpc, W0); wlBuyBtn.hidden = true; });
  setInterval(() => { if (!(mode === 'wild' && city && city.wl)) wlBuyBtn.hidden = true; }, 300);
  function wlShopBtnUpdate(W0, d) {
    let best = null, bd = 2.8 * TILE; for (const n of W0.npcs) { const dn = Math.hypot(d.x - n.x, d.y - n.y); if (dn < bd && n.cab.owner.offer && !d.dead && W0.t >= n.wait) { bd = dn; best = n; } }
    wlBuyNpc = best; wlBuyBtn.hidden = !best; if (best) { const o = best.cab.owner.offer; wlBuyBtn.textContent = o.ico; wlBuyBtn.title = o.nm + ' · ' + o.cost + '💰'; }
  }
  function wlEnter() {
    const NP = []; for (const c of WL_CABINS) if (c.owner) { const nx = (c.x + c.w / 2) * TILE, ny = (c.door === 's' ? c.y + c.h + 1.1 : c.y - .7) * TILE; NP.push({ ...c.owner, x: nx, y: ny, face: 1, t: Math.random() * 6, sayI: 0, sayT: 0, cab: c, buy: 0, wait: 0, extra: '' }); }
    city.wl = { t: 0, rest: false, places: WL_PLACES.map(p => ({ id: p.id, state: 'idle', hs: [], next: 0, seen: -99, boss: null, bossNext: 0 })), trees: WL_TREES.map(t => ({ st: 'idle', cd: 0, sh: 0 })), sharp: 0, stew: 0, tip: false, npcs: NP, leaves: [], chest: { got: false }, where: '' };
    city.wl.mfx = []; city.wl.gateT = wlOpen() ? 9 : -1; if (!wlOpen()) for (let y = 28; y <= 32; y++) for (let x = WL_MX - 4; x < WL_MX; x++) grid[y][x] = 1; // the pass is closed with rocks
    cine = null; setTimeout(() => say(wlOpen() ? '🗺️ Tierras Salvajes: nivel 1-30 en la llanura y 30-60 en las Cumbres del este' : '🗺️ Tierras Salvajes: explora en todas direcciones. Cuanto más lejos de Valdoria, más fuertes (nivel 1-30)', '#cfe9a8', true), 500);
  }
  function wlUpdate(dt) {
    const W0 = city && city.wl; if (!W0 || cine) return; const d = dragon, T = TILE; W0.t += dt; let where = ''; const locked = !wlOpen() && d.x < (WL_MX - 3) * T; // (while the pass is closed nothing from the mountains wakes up for you)
    WL_PLACES.forEach((P, i) => { const S = W0.places[i], dist = Math.hypot(d.x / T - P.x, d.y / T - P.y);
      if (dist < 10) where = P.ico + ' ' + P.name;
      if (S.state === 'idle' && W0.t >= S.next && dist < 11.5 && !(P.mtn && locked)) { S.state = 'alive'; S.hs = []; for (const [k, dx, dy] of P.foes) { const L = Math.max(1, Math.min(60, P.lv + Math.floor(Math.random() * 3) - 1)), h = wlMake(k, L, (P.x + dx) * T, (P.y + dy) * T); if (h) { S.hs.push(h); h.home = { x: h.x, y: h.y }; } } if (W0.t - S.seen > 60) say(P.ico + ' ' + P.name + ': ' + P.msg, '#ffe9b0', true); S.seen = W0.t; }
      else if (S.state === 'alive' && S.hs.every(h => h.state === 'dead' || !heroes.includes(h))) { S.state = S.hs.some(h => h.wlGone) ? 'gone' : 'dead'; S.next = W0.t + 30 + Math.random() * 10; } // a cooldown of 30-40 s before the place fills again
      else if ((S.state === 'dead' || S.state === 'gone') && W0.t >= S.next) S.state = 'idle';
      if (P.boss) { // the boss of the place: one at a time; if you go far away he ignores you and goes back home
        if (!S.boss && W0.t >= S.bossNext && dist < 11.5 && !(P.mtn && locked)) { S.boss = P.boss === 'colossus' ? wlMakeColossus(P) : wlMakeBoss(P); S.bossNext = 1e9; }
        else if (S.boss && (S.boss.state === 'dead' || !heroes.includes(S.boss))) { if (P.id === 'lumber' && S.boss.state === 'dead') wlUnlock(W0); S.boss = null; S.bossNext = W0.t + 240; }
        const B = S.boss; if (B && B.state !== 'dead') { const bd = Math.hypot(d.x - B.x, d.y - B.y) / T, hd = Math.hypot(B.home.x - B.x, B.home.y - B.y);
          if (!B.static && bd > 15) B.static = true; else if (B.static && bd < 10) B.static = false;
          if (B.static && hd > 6) { const k = Math.min(1, 60 * dt / hd), nx = B.x + (B.home.x - B.x) * k, ny = B.y + (B.home.y - B.y) * k; if (!solidAt(nx, ny)) { B.face = B.home.x < B.x ? -1 : 1; B.x = nx; B.y = ny; } }
          if (B.static && B.hp < B.maxHp) B.hp = Math.min(B.maxHp, B.hp + B.maxHp * .03 * dt); } } });
    for (const h of heroes) if (h.wl && !h.boss && h.state !== 'dead' && Math.hypot(d.x - h.x, d.y - h.y) > 24 * T) h.wlGone = true; // enemies you left far behind disappear (never the bosses)
    for (let i = heroes.length - 1; i >= 0; i--) if (heroes[i].wlGone) heroes.splice(i, 1);
    W0.where = where;
    WL_TREES.forEach((t, i) => { const S = W0.trees[i]; if (S.sh > 0) S.sh -= dt; if (!t.crit) return; const dist = Math.hypot(d.x - (t.x + .5) * T, d.y - (t.y + .5) * T);
      if (S.st === 'idle' && dist < 3.2 * T && Math.random() < dt * 1.5) { S.st = 'used'; S.sh = .7; S.cd = W0.t + 70; const L = Math.max(1, Math.min(8, 1 + Math.floor(Math.hypot(t.x - WL_GATE.x, t.y - WL_GATE.y) / 9))), h = wlMake(Math.random() < .5 ? 'rabbit' : 'slime', L, (t.x + .5) * T, (t.y + 1.4) * T); for (let k = 0; k < 6; k++) W0.leaves.push({ x: (t.x + .5) * T + (Math.random() - .5) * 30, y: (t.y - .6) * T + Math.random() * 20, vx: (Math.random() - .5) * 40, vy: 10 + Math.random() * 25, life: 0 }); if (h) sfx('hit'); }
      else if (S.st === 'used' && W0.t > S.cd && dist > 12 * T) S.st = 'idle'; });
    WL_TREES.forEach((t, i) => { const S = W0.trees[i]; if (!S.cutT) return; if (W0.t > S.cutT && Math.hypot(d.x - (t.x + .5) * T, d.y - (t.y + .5) * T) > 26 && !heroes.some(h => Math.hypot(h.x - (t.x + .5) * T, h.y - (t.y + .5) * T) < 26) && !minions.some(m => Math.hypot(m.x - (t.x + .5) * T, m.y - (t.y + .5) * T) < 26)) { S.cutT = 0; if (MAP[t.y][t.x] === 'T') grid[t.y][t.x] = 1; } }); // a cut tree grows back after a few seconds
    for (const h of heroes) if (h.wlBoss && h.type === 'axeman' && h.state === 'spin') WL_TREES.forEach((t, i) => { const S = W0.trees[i]; if (S.cutT || Math.hypot(h.x - (t.x + .5) * T, h.y - (t.y + .5) * T) > 34) return; S.cutT = W0.t + 8; if (MAP[t.y][t.x] === 'T') grid[t.y][t.x] = 0; sfx('hit'); for (let k = 0; k < 8; k++) W0.leaves.push({ x: (t.x + .5) * T + (Math.random() - .5) * 30, y: (t.y - .6) * T + Math.random() * 30, vx: (Math.random() - .5) * 70, vy: 10 + Math.random() * 30, life: 0 }); }); // the spinning axe of the boss chops the trees it touches
    for (const l of W0.leaves) { l.life += dt; l.x += l.vx * dt; l.y += l.vy * dt; } W0.leaves = W0.leaves.filter(l => l.life < 1.2);
    for (const n of W0.npcs) { n.sayT -= dt; const dn = Math.hypot(d.x - n.x, d.y - n.y); n.face = d.x < n.x ? -1 : 1; if (dn < 3.6 * T && n.sayT <= 0) { n.sayT = 5; n.sayI = (n.sayI + 1) % n.lines.length; n.show = 4.4; } if (n.show > 0) n.show -= dt; }
    W0.sharp = Math.max(0, W0.sharp - dt); if (W0.stew > 0) { W0.stew -= dt; if (d.hp > 0 && d.hp < d.maxHp) d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .03 * dt); }
    wlShopBtnUpdate(W0, d); wlMtnUpdate(W0, dt);
    W0.rest = false; for (const f of WL_FIRES) if (!f.bandit && Math.hypot(d.x - f.x * T, d.y - f.y * T) < 82) W0.rest = true;
    if (W0.rest && d.hp > 0 && d.hp < d.maxHp) { d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .12 * dt); if (Math.random() < dt * 6) smoke.push({ x: d.x + (Math.random() - .5) * 20, y: d.y - 10, vx: 0, vy: -18, life: 0, max: .8, size: 3 }); } // the fire: +12% of the life per second
    const bs = W0.places[WL_PLACES.findIndex(p => p.id === 'bandits')]; if (!W0.chest.got && bs && bs.state === 'dead' && Math.hypot(d.x - 72 * T, d.y - 47 * T) < 70) { W0.chest.got = true; const g = 60 + WL_PLACES[6].lv * 12; gold += g; say('💰 ¡El botín de los bandidos! +' + g + ' de oro', '#ffd34a', true); }
  }
  function wlStump(t) { // what is left of a cut tree: the base of the trunk
    const px = t.x * 32 + 16, py = t.y * 32 + 30, k = t.s; ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(px + 2, py + 1, 9 * k, 3.5 * k, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#5a3a20'; ctx.beginPath(); ctx.moveTo(px - 6 * k, py); ctx.lineTo(px - 4.5 * k, py - 7 * k); ctx.lineTo(px + 4.5 * k, py - 7 * k); ctx.lineTo(px + 6 * k, py); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a06a'; ctx.beginPath(); ctx.ellipse(px, py - 7 * k, 4.5 * k, 2 * k, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(90,55,20,.6)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.ellipse(px, py - 7 * k, 2.2 * k, 1 * k, 0, 0, 6.3); ctx.stroke();
  }
  function wlGround(time) { // fires and their light, and the loot chest
    wlMtnGround(time);
    for (const f of WL_FIRES) { const fx = f.x * TILE, fy = f.y * TILE; ctx.save(); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(fx, fy + 4, 16, 7, 0, 0, 6.3); ctx.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; ctx.fillStyle = '#6a6a64'; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 19, fy + 4 + Math.sin(a) * 8, 3.4, 2.4, 0, 0, 6.3); ctx.fill(); }
      ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(fx, fy - 8, 3, fx, fy - 8, f.bandit ? 70 : 105); g.addColorStop(0, `rgba(255,170,70,${.42 + .08 * Math.sin(time * 9)})`); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy - 8, 110, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 4; i++) { const fl = .75 + .25 * Math.sin(time * 11 + i * 2), ox = (i - 1.5) * 4; ctx.fillStyle = i % 2 ? 'rgba(255,200,70,.95)' : 'rgba(255,120,30,.95)'; ctx.beginPath(); ctx.moveTo(fx + ox - 4, fy); ctx.quadraticCurveTo(fx + ox - 3, fy - 12 * fl - i, fx + ox, fy - 18 * fl - i * 1.5); ctx.quadraticCurveTo(fx + ox + 3, fy - 10 * fl, fx + ox + 4, fy); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    const W0g = city && city.wl; if (W0g) WL_TREES.forEach((t, i) => { if (Math.abs((t.x + .5) * TILE - dragon.x) > 720 || Math.abs((t.y + .5) * TILE - dragon.y) > 520) return; if (W0g.trees[i].cutT) wlStump(t); else wlTree(ctx, t); }); // (the big trees are drawn here, so a cut one can vanish for a while)
    const W0 = city && city.wl; if (W0 && !W0.chest.got) { const cx = 72 * TILE, cy = 47 * TILE; ctx.fillStyle = '#7a4a1c'; ctx.strokeStyle = '#2a1608'; ctx.lineWidth = 1.4; ctx.fillRect(cx - 10, cy - 8, 20, 14); ctx.strokeRect(cx - 10, cy - 8, 20, 14); ctx.fillStyle = '#ffd34a'; ctx.fillRect(cx - 2, cy - 4, 4, 5); }
  }
  function wlWorld(time) { // the owners of the houses, the shaking trees and the level above each enemy
    const W0 = city && city.wl; if (!W0) return; wlMtnWorld(time); ctx.save();
    for (const n of W0.npcs) { drawGuy(n.x, n.y, 1.15, { face: n.face, t: time + n.t, shirt: n.shirt, hair: n.hair, pants: '#4a3a2a' }); const dn = Math.hypot(dragon.x - n.x, dragon.y - n.y);
      if (dn < 9 * TILE) { ctx.font = 'bold 7px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.fillStyle = '#ffe9b0'; ctx.strokeText(n.name + ' · ' + n.job, n.x, n.y - 22); ctx.fillText(n.name + ' · ' + n.job, n.x, n.y - 22); const of = n.cab.owner.offer; if (of && dn < 6 * TILE) { const ot = of.ico + ' ' + of.nm + ' · ' + of.cost + '💰', col = gold >= of.cost ? '#9fffb0' : '#ff9a8a'; ctx.fillStyle = col; ctx.strokeText(ot, n.x, n.y - 13); ctx.fillText(ot, n.x, n.y - 13); if (n.buy > 0) { ctx.fillStyle = '#000'; ctx.fillRect(n.x - 15, n.y + 12, 30, 4); ctx.fillStyle = '#ffd34a'; ctx.fillRect(n.x - 14, n.y + 13, 28 * Math.min(1, n.buy / 1.1), 2); } } }
      if (n.show > 0) sayBubble(n.x, n.y - 36, n.extra && n.sayT <= 2 ? n.extra : n.lines[n.sayI], '#3a2208'); }
    ctx.fillStyle = '#4aa84a'; for (const l of W0.leaves) { ctx.globalAlpha = Math.max(0, 1 - l.life / 1.2); ctx.fillRect(l.x, l.y, 3, 2); } ctx.globalAlpha = 1;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 8px system-ui'; ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(0,0,0,.7)';
    for (const h of heroes) if (h.wl && h.state !== 'dead' && h.hp > 0) { const L = up.lv || 1, t = 'Nv ' + h.wl; ctx.fillStyle = h.wl > L + 4 ? '#ff8a7a' : h.wl >= L - 2 ? '#ffe28a' : '#b6f0b6'; ctx.strokeText(t, h.x, h.y - (h.r || 9) - 16); ctx.fillText(t, h.x, h.y - (h.r || 9) - 16); }
    ctx.restore();
  }
  let wlMiniCv = null;
  function wlMiniBuild() { // the little map: the land, the walls, the roads and the mountains in one pixel per tile
    const cv = document.createElement('canvas'); cv.width = WL_C; cv.height = WL_R; const g = cv.getContext('2d');
    for (let y = 0; y < WL_R; y++) for (let x = 0; x < WL_C; x++) { const ch = WL_MAP[y][x]; g.fillStyle = x < WL_WALL ? '#9a9686' : x >= WL_MX ? (ch === '#' ? '#5a5660' : '#b4b6bc') : ch === 'T' ? '#1f5a26' : ch === '#' ? '#6a625a' : '#4f8a3c'; g.fillRect(x, y, 1, 1); }
    g.strokeStyle = '#b8945a'; g.lineWidth = 1.4; for (const P of WL_ALL) { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    return cv;
  }
  function wlMiniDraw(top) { // the little map in a corner: a fixed window of the land around you (it no longer grows with the land); you are the blinking dot
    if (!wlMiniCv) wlMiniCv = wlMiniBuild(); const VW = 70, VH = 42, k = 1.6, mw = VW * k, mh = VH * k, x0 = W - mw - 8, y0 = (top || 0) + 90, me = { x: dragon.x / TILE, y: dragon.y / TILE };
    const sx = Math.max(0, Math.min(WL_C - VW, me.x - VW / 2)), sy = Math.max(0, Math.min(WL_R - VH, me.y - VH / 2)), P2 = (x, y) => [x0 + (x - sx) * k, y0 + (y - sy) * k], inside = (x, y) => x >= sx && x <= sx + VW && y >= sy && y <= sy + VH;
    ctx.save(); ctx.globalAlpha = .88; ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#000'; ctx.fillRect(x0 - 2, y0 - 2, mw + 4, mh + 4); ctx.drawImage(wlMiniCv, sx, sy, VW, VH, x0, y0, mw, mh);
    ctx.beginPath(); ctx.rect(x0, y0, mw, mh); ctx.clip(); ctx.globalAlpha = 1;
    for (const P of WL_PLACES) { if (!inside(P.x, P.y)) continue; const o = city.wl.places[WL_PLACES.indexOf(P)], [px, py] = P2(P.x, P.y); ctx.fillStyle = o && o.state === 'alive' ? '#ff5a4a' : '#ffd36a'; ctx.fillRect(px - 1.5, py - 1.5, 3, 3); }
    if (inside(WL_VILLAGE.x, WL_VILLAGE.y)) { const [px, py] = P2(WL_VILLAGE.x, WL_VILLAGE.y); ctx.fillStyle = '#6ab0ff'; ctx.fillRect(px - 2, py - 2, 4, 4); } for (const f of WL_FIRES) if (!f.bandit && inside(f.x, f.y)) { const [px, py] = P2(f.x, f.y); ctx.fillStyle = '#ff9a3a'; ctx.fillRect(px - 1, py - 1, 2, 2); }
    if (!wlOpen() && inside(WL_MX - 3, 30)) { const [px, py] = P2(WL_MX - 3, 30); ctx.fillStyle = '#ff4a3a'; ctx.fillRect(px - 2, py - 3, 4, 6); }
    if (city.wl.tip) { if (!city.wl.chest.got && inside(72, 47)) { const [px, py] = P2(72, 47); ctx.fillStyle = '#ffd34a'; ctx.fillRect(px - 2, py - 2, 4, 4); } const sb = city.wl.places[0].boss; if (sb && sb.state !== 'dead') { const [px, py] = P2(sb.x / TILE, sb.y / TILE); ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 6.3); ctx.fill(); } else if (!sb && inside(39, 11)) { const [px, py] = P2(39, 11); ctx.fillStyle = '#ff2a2a'; ctx.fillRect(px - 2, py - 2, 4, 4); } }
    const [dx, dy] = P2(me.x, me.y), bl = Math.floor(performance.now() / 300) % 2; ctx.fillStyle = bl ? '#fff' : '#ff3a3a'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(dx, dy, 3.2, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function wlHud(top) {
    const W0 = city && city.wl; if (!W0) return; const L = WL_LV(dragon.x / TILE, dragon.y / TILE), me = up.lv || 1; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 12px system-ui'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)';
    const t = W0.rest ? '🔥 Descansando junto al fuego: regeneración rápida' : `${W0.where || 'Tierras abiertas'} · zona nivel ~${L} · tu dragón: nivel ${me}`; ctx.fillStyle = W0.rest ? '#9fffb0' : '#e8f0d8'; ctx.strokeText(t, W / 2, (top || 0) + 78); ctx.fillText(t, W / 2, (top || 0) + 78);
    const bf = [W0.sharp > 0 ? '⚔️ +30% daño ' + Math.ceil(W0.sharp) + ' s' : '', W0.stew > 0 ? '🍲 regeneración ' + Math.ceil(W0.stew) + ' s' : ''].filter(Boolean).join('  ·  '); if (bf) { ctx.font = 'bold 11px system-ui'; ctx.fillStyle = '#ffe9b0'; ctx.strokeText(bf, W / 2, (top || 0) + 96); ctx.fillText(bf, W / 2, (top || 0) + 96); }
    ctx.restore(); wlMiniDraw(top);
  }
  registerMap({ id: 'wild', challenge: true, hidden: true, name: 'Tierras Salvajes', label: 'Tierras Salvajes', ico: '🗺️', boss: '—', region: 'Desafíos', level: 15, xp: 0, wave: 15,
    grid: () => WL_MAP, paint: m => wlPaint(m), fights: [], citizens: 0, start: { x: WL_GATE.x, y: WL_GATE.y }, testStart: { x: WL_GATE.x, y: WL_GATE.y }, greeting: '', bg: '#0a140a',
    torches: () => [[4.6, 25.6], [4.6, 34.6], ...WL_FIRES.filter(f => !f.bandit).map(f => [f.x, f.y - 1])].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.3, lantern: true })),
    light: () => 'rgba(10,14,22,.06)', onEnter: () => wlEnter(), update: dt => wlUpdate(dt), drawGround: t => wlGround(t), drawWorld: t => wlWorld(t), drawHud: top => wlHud(top) });
