  // ===== Viajes 2.0 · La Montaña del Abominable: sales del océano al pie de una ladera de roca fracturada y la escalas vista de lado, a saltos y con gravedad: el joystick guía el salto.
  // La montaña es un solo bloque de roca (bloques, grietas, líquenes); solo los rellanos planos y estables sirven de escalón. Mientras escalas solo tienes Salto y Garra, y 3 vidas: si fallas, resbalas al escalón de abajo.
  // Las cabras monteses te embisten para tirarte; tu garra las lanza ladera abajo, y si empujáis a la vez quedáis aturdidos 1 s. La cima no se ve (llega en otros mapas): en la roca se abre una cueva, y dentro (vista desde arriba, con todos tus botones) espera el Abominable (prefijo mo) =====
  const MO_C = 24, MO_R = 150, MO_CAVE = 22, MO_BASE = 139 * 32, MO_TOPR = 31;
  const MO_IN = [3, 3, 20, 21], MO_MOUTH = [9, 14];
  const MO_ROCKS = [[6, 8], [17, 9], [5, 17], [18, 16]]; // stalagmites in the cave
  const MO_BX = 11.5 * 32, MO_BY = 6.4 * 32, MO_SHAFT = [13.2 * 32, 11 * 32];
  const MO_G = 1000, MO_WALK = 105; // gravity, and walking speed on a step
  function moBuild() { // the grid only matters in the cave; the climb has its own physics
    const g = [];
    for (let y = 0; y < MO_R; y++) { const row = []; for (let x = 0; x < MO_C; x++) { let ch = y === MO_CAVE + 1 || y === MO_CAVE + 2 ? '#' : '.'; if (y <= MO_CAVE) { const inC = x >= MO_IN[0] && x <= MO_IN[2] && y >= MO_IN[1] && y <= MO_IN[3], inM = y === MO_CAVE && x >= MO_MOUTH[0] && x <= MO_MOUTH[1]; ch = inC || inM ? '.' : '#'; } row.push(ch); } g.push(row); }
    for (const [x, y] of MO_ROCKS) g[y][x] = 'O';
    return g.map(r => r.join(''));
  }
  const MO_GRID = moBuild();
  function moEdge(y) { const r = y / 32; return (16.8 + Math.sin(r * .07) * 1.4 + Math.sin(r * .23 + 2) * .8) * 32; } // the mountain's outline against the sky, on the right: everything to its left is rock
  function moGen() { // the stable steps of the slope, bottom to top (every sixth one, a wider shelf to rest on)
    const T = 32, L = [{ x0: 1 * T, x1: 23 * T, y: MO_BASE, kind: 'base' }]; let y = MO_BASE, c = 12 * T, dir = -1;
    for (let i = 1; i < 200; i++) {
      const prevY = y; y -= 58 + hash(i, 1) * 22; const top = y < (MO_TOPR + 1.6) * T; if (top) y = prevY - 64; // (the shelf in front of the cave is one ordinary jump above the last step)
      const edge = moEdge(y), wide = top || i % 6 === 0, w = wide ? (top ? 220 : 170 + hash(i, 2) * 50) : 48 + hash(i, 3) * 100;
      c += dir * (wide ? 40 : 45 + hash(i, 4) * 65); const lo = 1.8 * T + w / 2, hi = edge - 1.2 * T - w / 2; if (c < lo) { c = lo; dir = 1; } if (c > hi) { c = hi; dir = -1; }
      let x0 = c - w / 2, x1 = c + w / 2; const P = L[L.length - 1], gap = Math.max(0, x0 - P.x1, P.x0 - x1); if (gap > 88) { const sh = gap - 82; if (x0 > P.x1) { x0 -= sh; x1 -= sh; } else { x0 += sh; x1 += sh; } } c = (x0 + x1) / 2;
      L.push({ x0, x1, y, kind: wide ? 'wide' : 'step' });
      if (top) break;
    }
    return L;
  }
  const MO_SL = moGen(), MO_LAST = MO_SL.length - 1, MO_WIDE = MO_SL.map((L, j) => L.kind === 'wide' ? j : -1).filter(j => j > 0), MO_MX = (MO_SL[MO_LAST].x0 + MO_SL[MO_LAST].x1) / 2;
  const MO_ST = MO_SL[MO_WIDE[1] || MO_WIDE[0]], moStream = y => MO_ST.x0 + 26 + Math.sin(y * .03) * 5; // a trickle of water down a gully, onto the second shelf
  const moSpan = (j, m) => { const L = MO_SL[j]; return [L.x0 + m, L.x1 - m]; }; // where you (or a goat) can stand on a step
  const moAlt = y => Math.max(0, Math.min(1, (MO_BASE - y) / (MO_BASE - MO_TOPR * 32))); // 0 on the beach, 1 at the cave
  const moMeters = y => Math.max(0, Math.round((MO_BASE - 12 - y) / 32 * 4));
  function moMix(stops, k) { if (k <= stops[0][0]) return stops[0][1]; for (let i = 1; i < stops.length; i++) if (k <= stops[i][0]) { const a = stops[i - 1], b = stops[i], f = (k - a[0]) / (b[0] - a[0]); return a[1].map((v, j) => v + (b[1][j] - v) * f); } return stops[stops.length - 1][1]; }
  const moRgb = (c, a) => a === undefined ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const MO_STONE = [[126, 120, 112], [140, 132, 120], [112, 108, 104], [150, 140, 124], [104, 98, 92], [132, 116, 98], [158, 150, 140]]; // greys and fawns of fractured granite

  // ---------- the cave (top-down) is painted into the map; the climb has its own picture, seen from the side ----------
  function moPaint(m) {
    const T = TILE; m.fillStyle = '#2a2622'; m.fillRect(0, 0, MO_C * T, MO_R * T); moCave(m);
    for (const [x, y, a, s] of [[11.4, 20.6, .2, 1], [7.2, 12.4, 2.8, 1], [15.6, 6.4, -.5, 1.1], [9.6, 5.4, 1.9, .9], [17.6, 18.6, .8, 1]]) moSkull(m, x * T, y * T, a, s);
  }
  let moSideCv = null;
  function moNoise(x, y) { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), e = hash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v; }
  function moShrub(m, x, y, s, k, seed) { // a mountain shrub: dark, wiry, with paler tips
    const c0 = k < .5 ? [44, 66, 36] : [62, 70, 44], c1 = k < .5 ? [92, 120, 64] : [118, 122, 80];
    m.strokeStyle = moRgb(c0); m.lineWidth = 1.2; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (hash(i, seed) - .5) * 2.2, l = (8 + hash(seed, i) * 10) * s; m.beginPath(); m.moveTo(x, y); m.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .4, x + Math.cos(a) * l, y + Math.sin(a) * l); m.stroke(); }
    for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (hash(i, seed + 1) - .5) * 2.4, r = (4 + hash(seed + 1, i) * 12) * s; m.fillStyle = moRgb(i % 3 ? c0 : c1); m.beginPath(); m.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .9, (1.6 + hash(i, seed + 2) * 2.2) * s, 0, Math.PI * 2); m.fill(); }
  }
  function moSkullSide(m, x, y, s) { m.save(); m.translate(x, y); m.scale(s % 2 ? -1 : 1, 1); m.strokeStyle = '#8a7a60'; m.lineWidth = 3; m.lineCap = 'round'; m.beginPath(); m.moveTo(-2, -4); m.quadraticCurveTo(-10, -14, -16, -8); m.stroke(); m.lineCap = 'butt'; m.fillStyle = '#e8e0cc'; m.beginPath(); m.ellipse(0, 0, 6, 4, .2, 0, Math.PI * 2); m.fill(); m.beginPath(); m.moveTo(3, -2); m.lineTo(10, 2); m.lineTo(3, 3); m.fill(); m.fillStyle = '#2a2420'; m.beginPath(); m.arc(-1, -1, 1.6, 0, Math.PI * 2); m.fill(); m.restore(); }
  function moSidePaint() { // what sits on the rock: shrubs, an old rope, a nest, the camp, bones; and the beach at its foot (the rock itself: see moChunk)
    const T = 32, W0 = MO_C * T, H0 = MO_R * T, cv = document.createElement('canvas'); cv.width = W0; cv.height = H0; const m = cv.getContext('2d');
    for (let y = 30 * T; y < MO_BASE - 60; y += 60 + hash(y, 3) * 110) moShrub(m, moEdgeX(y) - 5, y, .9 + hash(y, 4) * .6, moAlt(y), y); // shrubs clinging to the skyline
    { const ys = []; for (let y = MO_BASE - 2 * T; y > 66 * T; y -= 3 * T) ys.push(y); const rx = y => (3.4 + Math.sin(y / 32 * .2) * .6) * T; m.strokeStyle = 'rgba(200,170,110,.75)'; m.lineWidth = 1.4; m.beginPath(); ys.forEach((y, i) => { if (!i) m.moveTo(rx(y), y); else { const py = ys[i - 1]; m.quadraticCurveTo((rx(y) + rx(py)) / 2 + 8, (y + py) / 2 + 6, rx(y), y); } }); m.stroke();
      for (const y of ys) { const x = rx(y); m.fillStyle = '#9aa0a6'; m.beginPath(); m.moveTo(x - 5, y - 2); m.lineTo(x + 2, y); m.lineTo(x - 5, y + 2); m.fill(); m.strokeStyle = '#c8ccd0'; m.lineWidth = 1; m.beginPath(); m.arc(x + 2, y + 2, 2.4, 0, Math.PI * 2); m.stroke(); }
      const ey = ys[ys.length - 1], ex = rx(ey); m.strokeStyle = 'rgba(200,170,110,.75)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(ex, ey); m.quadraticCurveTo(ex + 6, ey + 20, ex + 2, ey + 34); m.stroke(); } // an old climbers' rope, nailed in with pitons, broken halfway up
    { const y = 72 * T, x = moEdgeX(y) - 8; m.strokeStyle = '#6a4e30'; m.lineWidth = 2; for (let k = 0; k < 16; k++) { const a = hash(k, 31) * Math.PI, r = 12 + hash(k, 32) * 6; m.beginPath(); m.moveTo(x + Math.cos(a) * r, y - 2 - Math.sin(a) * 4); m.lineTo(x - Math.cos(a) * r * .8, y + 1); m.stroke(); } m.fillStyle = '#efe8d8'; for (const ox of [-4, 3]) { m.beginPath(); m.ellipse(x + ox, y - 5, 3, 3.8, 0, 0, Math.PI * 2); m.fill(); } } // an eagle's nest on the skyline
    for (let j = 1; j < MO_SL.length; j++) moStepDeco(m, MO_SL[j], j);
    { const sg = m.createLinearGradient(0, MO_BASE - 4, 0, H0); sg.addColorStop(0, '#d8c898'); sg.addColorStop(.06, '#c4b284'); sg.addColorStop(.3, '#8a7a5a'); sg.addColorStop(1, '#3a3228'); m.fillStyle = sg; m.beginPath(); m.moveTo(-2, MO_BASE - 1); m.lineTo(17 * T, MO_BASE - 1); m.quadraticCurveTo(20 * T, MO_BASE + 2, W0 + 2, MO_BASE + 24); m.lineTo(W0 + 2, H0); m.lineTo(-2, H0); m.closePath(); m.fill();
      for (let i = 0; i < 400; i++) { const x = hash(i, 11) * 19 * T, y = MO_BASE + 1 + hash(i, 12) * 40; m.fillStyle = hash(i, 13) < .5 ? 'rgba(110,90,60,.3)' : 'rgba(255,250,230,.35)'; m.fillRect(x, y, 1.6, 1.6); }
      for (let i = 0; i < 8; i++) { const x = (8 + hash(i, 21) * 10) * T, r = hash(i, 22); if (r < .4) { m.fillStyle = '#f0e2d0'; m.beginPath(); m.arc(x, MO_BASE + 1, 3, Math.PI, 0); m.fill(); } else if (r < .7) { m.strokeStyle = '#3a5a2a'; m.lineWidth = 1.6; for (let s = 0; s < 4; s++) { m.beginPath(); m.moveTo(x, MO_BASE); m.quadraticCurveTo(x + 4 + s * 2, MO_BASE - 4, x + 9 + s * 3, MO_BASE - 1); m.stroke(); } } }
      m.save(); m.translate(14 * T, MO_BASE - 3); m.rotate(-.05); m.fillStyle = '#a89070'; m.beginPath(); m.roundRect(-30, -5, 60, 9, 4); m.fill(); m.strokeStyle = '#7a6448'; m.lineWidth = 1; for (let k = -24; k < 26; k += 8) { m.beginPath(); m.moveTo(k, -4); m.lineTo(k + 6, 3); m.stroke(); } m.restore(); } // the beach at the foot, shells, seaweed, driftwood
    { const x = 13 * T, y = MO_BASE; m.fillStyle = 'rgba(0,0,0,.28)'; m.beginPath(); m.ellipse(x + 3, y + 2, 26, 5, 0, 0, Math.PI * 2); m.fill(); // a wooden danger sign on the beach: post, board, a warning and an arrow up
      m.fillStyle = '#4e3a24'; m.fillRect(x - 3, y - 46, 6, 48); m.fillStyle = '#6a4e30'; m.fillRect(x - 3, y - 46, 2, 48);
      m.fillStyle = '#e8c23a'; m.strokeStyle = '#3a2a16'; m.lineWidth = 2; m.beginPath(); m.roundRect(x - 34, y - 98, 68, 56, 5); m.fill(); m.stroke(); m.strokeStyle = 'rgba(58,42,22,.5)'; m.lineWidth = 1; m.beginPath(); m.roundRect(x - 30, y - 94, 60, 48, 3); m.stroke();
      m.fillStyle = '#3a2a16'; m.font = 'bold 13px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'alphabetic'; m.fillText('PELIGRO', x, y - 78);
      m.beginPath(); m.moveTo(x, y - 72); m.lineTo(x + 13, y - 56); m.lineTo(x + 5, y - 56); m.lineTo(x + 5, y - 48); m.lineTo(x - 5, y - 48); m.lineTo(x - 5, y - 56); m.lineTo(x - 13, y - 56); m.closePath(); m.fill(); // the arrow, up
      m.fillStyle = '#9aa0a6'; for (const [nx, ny] of [[-29, -93], [29, -93], [-29, -47], [29, -47]]) { m.beginPath(); m.arc(x + nx, y + ny, 1.6, 0, Math.PI * 2); m.fill(); } }
    return cv;
  }
  function moStepDeco(m, L, j) { // a few blades of grass, a shrub or a flower on the ledges; the camp, the cairn and the bones on theirs
    const k = moAlt(L.y), x0 = L.x0, x1 = L.x1, y = L.y, w = x1 - x0, wi = MO_WIDE.indexOf(j);
    if (k < .8 && wi < 0) { if (hash(j, 5) < .5) moShrub(m, hash(j, 6) < .5 ? x0 + 6 : x1 - 6, y, .55 + hash(j, 7) * .4, k, j); if (k < .55 && hash(j, 11) < .7) { m.strokeStyle = 'rgba(96,130,64,.85)'; m.lineWidth = 1.1; const gx = x0 + w * (.2 + hash(j, 8) * .6); for (let s = 0; s < 5; s++) { m.beginPath(); m.moveTo(gx + s * 2, y); m.lineTo(gx + s * 2 + (s - 2), y - 3 - hash(s, j) * 4); m.stroke(); } } if (hash(j, 9) < .3) { const fx = x0 + w * (.2 + hash(j, 10) * .6); m.fillStyle = '#8a6ad8'; for (let s = 0; s < 4; s++) { m.beginPath(); m.arc(fx + s * 2, y - 4 + (s % 2), 1.4, 0, Math.PI * 2); m.fill(); } } }
    if (wi === 0) { // the old climbers' camp: a torn tent, the ring of a fire, a pack
      const x = x0 + 40; m.fillStyle = '#9a4a34'; m.beginPath(); m.moveTo(x - 30, y - 1); m.lineTo(x, y - 31); m.lineTo(x + 30, y - 1); m.closePath(); m.fill(); m.fillStyle = '#7a3624'; m.beginPath(); m.moveTo(x, y - 31); m.lineTo(x + 30, y - 1); m.lineTo(x + 6, y - 1); m.closePath(); m.fill(); m.fillStyle = '#2a1a14'; m.beginPath(); m.moveTo(x - 7, y - 1); m.lineTo(x - 1, y - 17); m.lineTo(x + 5, y - 1); m.fill(); m.strokeStyle = '#d8c8a8'; m.lineWidth = .8; m.beginPath(); m.moveTo(x - 16, y - 13); m.lineTo(x - 21, y - 6); m.lineTo(x - 14, y - 5); m.stroke();
      const fx = x + 62; for (let s = 0; s < 6; s++) { m.fillStyle = s % 2 ? '#7a746c' : '#8e8880'; m.beginPath(); m.ellipse(fx - 13 + s * 5.2, y - 3, 3.4, 3, 0, 0, Math.PI * 2); m.fill(); } m.strokeStyle = '#2a2018'; m.lineWidth = 2.4; m.beginPath(); m.moveTo(fx - 7, y - 6); m.lineTo(fx + 6, y - 11); m.moveTo(fx - 5, y - 11); m.lineTo(fx + 7, y - 6); m.stroke();
      m.fillStyle = '#4a5a3a'; m.beginPath(); m.roundRect(x + 86, y - 18, 13, 17, 3); m.fill(); m.fillStyle = '#3a4a2c'; m.fillRect(x + 86, y - 18, 13, 5); }
    if (wi === 2) { const cx2 = x0 + 30; for (let s = 0; s < 5; s++) { const ww = 11 - s * 1.8; m.fillStyle = s % 2 ? '#7e7870' : '#96908a'; m.beginPath(); m.ellipse(cx2 + (hash(s, j) - .5) * 2, y - 4 - s * 5, ww, 3, 0, 0, Math.PI * 2); m.fill(); } m.fillStyle = '#4a3420'; m.fillRect(x0 + 70, y - 41, 3, 40); m.fillRect(x0 + 150, y - 45, 3, 44); } // a cairn and the poles of a line of prayer flags
    if (wi > 2 && wi < MO_WIDE.length - 1) moShrub(m, x1 - 12, y, 1.1, k, j + 3);
    if (j === MO_LAST) { m.strokeStyle = '#d8d0bc'; m.lineCap = 'round'; for (let s = 0; s < 6; s++) { const x = x0 + 20 + hash(s, 71) * (w - 40), a = (hash(s, 73) - .5) * .8, l = 7 + hash(s, 74) * 6; m.lineWidth = 3; m.beginPath(); m.moveTo(x - l, y - 3 - a * 6); m.lineTo(x + l, y - 3 + a * 6); m.stroke(); } m.lineCap = 'butt'; for (const s of [0, 1, 2]) moSkullSide(m, x0 + 24 + s * 80, y - 6, s); } // gnawed bones and goat skulls before the cave
  }
  // ---------- the rock itself: a relief of granite made of noise, lit by the sun from the upper right, painted pixel by pixel in strips as they come into view ----------
  const MO_RS = 1.5, MO_CH = 160, moChunks = []; // half resolution, strips of 160 px
  const moNG = (() => { const g = new Float32Array(256 * 256); for (let i = 0; i < g.length; i++) g[i] = hash((i & 255) + 7, (i >> 8) + 13); return g; })();
  function moVN(x, y) { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), x0 = xi & 255, y0 = yi & 255, x1 = (x0 + 1) & 255, y1 = (y0 + 1) & 255, a = moNG[y0 * 256 + x0], b = moNG[y0 * 256 + x1], c = moNG[y1 * 256 + x0], d = moNG[y1 * 256 + x1]; return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
  function moFbm(x, y, o) { let s = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * moVN(x * f + i * 31.7, y * f - i * 17.3); n += a; a *= .5; f *= 2.03; } return s / n; }
  function moEdgeX(y) { return moEdge(y) + (moFbm(y / 70, 5.5, 3) - .5) * 70; } // the skyline, ragged
  const MO_CAVEA = (() => { const L = MO_SL[MO_LAST]; return { x: MO_MX, y: L.y - 2, rx: 40, ry: 86 }; })();
  function moH(x, y, steps) { // how far the rock stands out at this point
    const w = moFbm(x / 230, y / 420, 4), cc = x / (120 + moVN(y / 500, 7) * 90) + (w - .5) * 2.6 + (moVN(y / 260, 3.3) - .5) * 1.2, ci = Math.floor(cc), cf = cc - ci;
    let h = .4 * Math.pow(Math.sin(cf * Math.PI), .6 + hash(ci, 9) * .8); // great buttresses, each rounded its own way
    const jd = Math.min(cf, 1 - cf), jw = .014 + hash(ci, 11) * .03; if (jd < jw) h -= .13 * Math.pow(1 - jd / jw, 1.5); // the joint between two of them
    const sl = (x - 380) * .22, band = (y + sl) / (70 + hash(ci, 3) * 110) + (moFbm(x / 60, y / 60 + ci, 3) - .5) * 1.6, bi = Math.floor(band), bf = band - bi; h += (hash(ci * 17 + 3, bi) - .5) * .3; // slabs standing out at different depths, along a slanting grain
    if (bf < .03 && hash(ci, bi * 3) < .4) h -= .045 * (1 - bf / .03); // a crack between slabs
    h += .34 * moFbm(x / 60, y / 110, 4) + .12 * moFbm(x / 16, y / 20, 3) + .045 * moFbm(x / 4.5, y / 4.5, 2); // and rougher and rougher detail
    for (const L of steps) { const ragX = (moVN(y / 6, L.x0 / 9) - .5) * 14, dx = Math.max(L.x0 - x + ragX, x - L.x1 - ragX, 0), top = L.y + (moVN(x / 10, L.y / 7) - .5) * 3, py = y - top; if (py >= -1 && py < 60 && dx < 16) { const ex = 1 - dx / 16, k = (py < 14 ? 1 : Math.max(0, 1 - (py - 14) / (26 + moVN(x / 20, 3) * 24))) * ex; h += k * (.3 + .1 * moFbm(x / 8, y / 8, 2)); } } // a ledge of the same rock where you can stand
    const C = MO_CAVEA; if (y < C.y && Math.abs(x - C.x) < C.rx && y > C.y - C.ry) { const e = ((x - C.x) / C.rx) ** 2 + ((y - C.y) / C.ry) ** 2; if (e < 1) h -= (1 - e) * 1.4; } // the mouth of the cave
    return h;
  }
  function moChunk(ci) { // paint one strip of the rock face
    const T = 32, W0 = MO_C * T, y0 = ci * MO_CH, R = MO_RS, w = Math.ceil(W0 / R), h = Math.ceil(MO_CH / R), P = 12, bw = w + 2 * P, bh = h + 2 * P;
    const steps = MO_SL.filter(L => L.kind !== 'base' && L.y > y0 - 80 && L.y < y0 + MO_CH + 30), Hb = new Float32Array(bw * bh), C = MO_CAVEA;
    const edges = new Float32Array(bh); for (let j = 0; j < bh; j++) edges[j] = moEdgeX(y0 + (j - P) * R);
    for (let j = 0; j < bh; j++) { const y = y0 + (j - P) * R, ex = edges[j] + 14; for (let i = 0; i < bw; i++) { const x = (i - P) * R; Hb[j * bw + i] = x > ex ? -2 : moH(x, y, steps); } }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), img = g.createImageData(w, h), px = img.data;
    const Lx = .6, Ly = -.5, Lz = .62, S = 64, rise = .78 * R * 1.414 / S;
    for (let j = 0; j < h; j++) { const y = y0 + j * R, ed = edges[j + P], k = moAlt(y);
      for (let i = 0; i < w; i++) { const x = i * R, o = (j * w + i) * 4, e = ed - x; if (e < -1 || y > MO_BASE + 2) { px[o + 3] = 0; continue; }
        const b = (j + P) * bw + i + P, H0 = Hb[b], gx = (Hb[b + 1] - Hb[b - 1]) / (2 * R), gy = (Hb[b + bw] - Hb[b - bw]) / (2 * R);
        let nx = -gx * S, ny = -gy * S, nz = 1; const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
        let lam = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
        for (let s = 1; s <= 10; s++) { if (Hb[b + s - s * bw] > H0 + s * rise) { lam *= .28; break; } } // cast shadow: something between this point and the sun
        const cav = H0 - (Hb[b + 3] + Hb[b - 3] + Hb[b + 3 * bw] + Hb[b - 3 * bw]) / 4, ao = Math.max(.3, Math.min(1.3, 1 + cav * 4.5));
        let sh = (.26 + 1.02 * lam) * ao;
        // the colour of the stone: grey, fawn and brown granite, mineral grains, rust, dark streaks where water runs, lichen on the faces that look up
        const big = moFbm(x / 260 + 9, y / 200, 3), m1 = moFbm(x / 90, y / 70, 3); let r = 128 + 64 * m1, gg = 114 + 48 * m1, bb = 100 + 30 * m1; const dk = .72 + big * .5; r *= dk; gg *= dk; bb *= dk * .97;
        const gr = (moVN(x / 1.4, y / 1.4) - .5) * 24, gr2 = hash(x + 7, y * 3) < .025 ? -30 : hash(y + 3, x * 7) < .02 ? 26 : 0; r += gr + gr2; gg += gr + gr2; bb += gr + gr2; // grains of mica, feldspar and quartz
        const os = moFbm(x / 40 + 3, y / 50, 3); if (os > .5) { const q = Math.min(1, (os - .5) * 2.6) * .6; r += (168 - r) * q; gg += (112 - gg) * q; bb += (70 - bb) * q; } // ochre patches
        const rs = moFbm(x / 8, y / 160, 2); if (rs > .6) { const q = Math.min(1, (rs - .6) * 3) * .55; r += (146 - r) * q; gg += (86 - gg) * q; bb += (48 - bb) * q; } // rust running down
        const vs = moFbm(x / 10 + 40, y / 220, 2); if (vs > .64) { const q = Math.min(1, (vs - .64) * 3) * .3; r *= 1 - q; gg *= 1 - q; bb *= 1 - q * .9; } // dark streaks where water runs
        const lc = moFbm(x / 18 + 80, y / 18, 3); if (lc > .56) { const q = Math.min(1, (lc - .56) * 4) * (.45 + Math.max(0, -ny) * .7); const pale = moVN(x / 5, y / 5) > .5; r += ((pale ? 176 : 132) - r) * q; gg += ((pale ? 180 : 150) - gg) * q; bb += ((pale ? 160 : 104) - bb) * q; } // lichen, pale grey-green and greener
        const lo = moFbm(x / 5 + 20, y / 5, 2); if (lo > .74) { const q = Math.min(1, (lo - .74) * 6) * .75; r += (210 - r) * q; gg += (128 - gg) * q; bb += (48 - bb) * q; } // spots of orange lichen
        let inC = 0; if (y < C.y && y > C.y - C.ry && Math.abs(x - C.x) < C.rx) { const ce = ((x - C.x) / C.rx) ** 2 + ((y - C.y) / C.ry) ** 2; if (ce < 1) inC = Math.min(1, (1 - ce) * 3); } if (inC) sh *= 1 - inC * .94;
        for (const L of steps) { const rg = (moVN(y / 5, L.x0 / 7) - .5) * 8, lx = L.x0 + rg, rx = L.x1 - rg; if (x < lx - 2 || x > rx + 2) continue; const dy = y - (L.y + (moVN(x / 9, L.y / 5) - .5) * 2.4), endF = Math.min(1, (x - lx + 2) / 8, (rx + 2 - x) / 8); // a step is drawn plainly: a lit flat top you stand on, then the dark of its underside
          if (dy >= -1.4 && dy < 5.5) { sh *= 1.16 + .26 * endF; r += 8; gg += 5; } else if (dy >= 5.5 && dy < 19) { const q = (dy - 5.5) / 13.5; sh *= 1 - .55 * (1 - q) * endF; } break; }
        if (e < 8) sh *= 1 + (8 - e) / 8 * .3; // the rim against the sky catches the light
        r *= sh; gg *= sh; bb *= sh * .98; const hz = k * .12; r += (178 - r) * hz; gg += (186 - gg) * hz; bb += (198 - bb) * hz; // a little haze up high
        px[o] = r < 0 ? 0 : r > 255 ? 255 : r; px[o + 1] = gg < 0 ? 0 : gg > 255 ? 255 : gg; px[o + 2] = bb < 0 ? 0 : bb > 255 ? 255 : bb; px[o + 3] = e < 1 ? Math.max(0, (e + 1) / 2) * 255 : 255; } }
    g.putImageData(img, 0, 0); return cv;
  }
  function moRockDraw(v) { // the strips in view (painted the first time they are needed); one more is prepared ahead each frame
    const W0 = MO_C * 32, c0 = Math.max(0, Math.floor(v.y / MO_CH)), c1 = Math.min(Math.ceil(MO_R * 32 / MO_CH) - 1, Math.floor((v.y + v.h) / MO_CH));
    ctx.save(); ctx.imageSmoothingEnabled = true; for (let c = c0; c <= c1; c++) { if (!moChunks[c]) moChunks[c] = moChunk(c); ctx.drawImage(moChunks[c], 0, 0, moChunks[c].width, moChunks[c].height, 0, c * MO_CH, moChunks[c].width * MO_RS, moChunks[c].height * MO_RS + .5); } ctx.restore();
    for (const c of [c0 - 1, c0 - 2, c1 + 1]) if (c >= 0 && c < MO_R * 32 / MO_CH && !moChunks[c]) { moChunks[c] = moChunk(c); break; }
  }
  function moSkull(m, x, y, a, s) { // a goat's skull, horns and all: whatever lives up here eats goats
    m.save(); m.translate(x, y); m.rotate(a); m.scale(s, s);
    m.strokeStyle = '#8a7a60'; m.lineWidth = 3; m.lineCap = 'round'; for (const sd of [-1, 1]) { m.beginPath(); m.moveTo(sd * 3, -4); m.quadraticCurveTo(sd * 10, -14, sd * 6, -22); m.stroke(); } m.lineCap = 'butt';
    m.fillStyle = '#e8e0cc'; m.beginPath(); m.moveTo(-6, -5); m.quadraticCurveTo(0, -9, 6, -5); m.lineTo(3, 8); m.quadraticCurveTo(0, 10, -3, 8); m.closePath(); m.fill();
    m.fillStyle = '#2a2420'; for (const sd of [-1, 1]) { m.beginPath(); m.ellipse(sd * 3, -2, 1.8, 2.2, 0, 0, Math.PI * 2); m.fill(); } m.fillRect(-1.4, 5, 1, 1.6); m.fillRect(.4, 5, 1, 1.6);
    m.restore();
  }
  function moCave(m) {
    const T = TILE, W0 = MO_C * T;
    const rg = m.createLinearGradient(0, 0, 0, 23 * T); rg.addColorStop(0, '#2a2622'); rg.addColorStop(1, '#4a443e'); m.fillStyle = rg; m.fillRect(0, 0, W0, 23 * T); // the bulk of the mountain
    for (let i = 0; i < 380; i++) { const x = hash(i, 41) * W0, y = hash(i, 42) * 23 * T; m.fillStyle = hash(i, 43) < .5 ? 'rgba(0,0,0,.18)' : 'rgba(255,240,220,.05)'; m.beginPath(); m.ellipse(x, y, 6 + hash(i, 44) * 18, 4 + hash(i, 45) * 10, hash(i, 46) * 3, 0, Math.PI * 2); m.fill(); }
    const x0 = MO_IN[0] * T, y0 = MO_IN[1] * T, x1 = (MO_IN[2] + 1) * T, y1 = (MO_IN[3] + 1) * T;
    m.fillStyle = '#3e3832'; m.beginPath(); m.moveTo(x0 + 10, y0); for (let x = x0 + 10; x < x1 - 10; x += 14) m.lineTo(x, y0 + hash(x, 7) * 8); m.lineTo(x1 - 6, y0 + 10); for (let y = y0 + 10; y < y1; y += 14) m.lineTo(x1 - hash(y, 8) * 8, y); m.lineTo(x1, y1); m.lineTo(MO_MOUTH[1] * T + T, y1); m.lineTo(MO_MOUTH[1] * T + T, 23 * T); m.lineTo(MO_MOUTH[0] * T, 23 * T); m.lineTo(MO_MOUTH[0] * T, y1); m.lineTo(x0, y1); for (let y = y1; y > y0 + 10; y -= 14) m.lineTo(x0 + hash(y, 9) * 8, y); m.closePath(); m.fill(); // the floor of the cave
    m.save(); m.clip();
    for (let ty = MO_IN[1]; ty <= MO_CAVE; ty++) for (let tx = MO_IN[0]; tx <= MO_IN[2]; tx++) { const px = tx * T, py = ty * T, r = hash(tx * 5, ty * 3); m.fillStyle = r < .5 ? `rgba(0,0,0,${.06 + r * .1})` : `rgba(255,240,220,${(r - .5) * .06})`; m.beginPath(); m.ellipse(px + 16, py + 16, 16, 12, r * 2, 0, Math.PI * 2); m.fill();
      if (r > .9) { m.fillStyle = 'rgba(90,80,70,.7)'; for (let s = 0; s < 6; s++) { m.beginPath(); m.arc(px + hash(s, tx) * 30, py + hash(ty, s) * 30, 1 + hash(s, ty) * 1.6, 0, Math.PI * 2); m.fill(); } }
      if (r > .3 && r < .36) { m.strokeStyle = 'rgba(0,0,0,.3)'; m.lineWidth = 1; m.beginPath(); m.moveTo(px, py + 10); m.lineTo(px + 12, py + 16); m.lineTo(px + 20, py + 12); m.lineTo(px + 32, py + 20); m.stroke(); } }
    const vg = m.createRadialGradient(11.5 * T, 12 * T, 3 * T, 11.5 * T, 12 * T, 12 * T); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)'); m.fillStyle = vg; m.fillRect(x0, y0, x1 - x0, 23 * T - y0); // darker towards the walls
    for (const [x, y, rx, ry] of [[6.2, 14.4, 24, 10], [16.4, 19.2, 18, 8], [14.6, 6.6, 14, 6]]) { m.fillStyle = 'rgba(40,60,70,.55)'; m.beginPath(); m.ellipse(x * T, y * T, rx, ry, 0, 0, Math.PI * 2); m.fill(); m.strokeStyle = 'rgba(160,190,200,.25)'; m.lineWidth = 1; m.beginPath(); m.ellipse(x * T - 4, y * T - 2, rx * .6, ry * .4, 0, Math.PI, Math.PI * 1.8); m.stroke(); } // puddles where it drips
    m.fillStyle = 'rgba(90,120,60,.35)'; for (let k = 0; k < 30; k++) { const a = hash(k, 51) * Math.PI * 2, r = hash(k, 52) * 40; m.beginPath(); m.arc(MO_SHAFT[0] + Math.cos(a) * r, MO_SHAFT[1] + Math.sin(a) * r * .6, 2 + hash(k, 53) * 3, 0, Math.PI * 2); m.fill(); } // moss where the light falls
    m.restore();
    const wg = m.createLinearGradient(0, y0 - 6, 0, y0 + 26); wg.addColorStop(0, '#5a524a'); wg.addColorStop(1, 'rgba(60,54,48,0)'); m.fillStyle = wg; m.fillRect(x0, y0 - 6, x1 - x0, 32); // the back wall catches a little light
    m.fillStyle = '#2e2a26'; for (let x = x0 + 6; x < x1 - 6; x += 9 + hash(x, 11) * 10) { const h = 10 + hash(x, 12) * 20; m.beginPath(); m.moveTo(x - 4, y0); m.lineTo(x, y0 + h); m.lineTo(x + 4, y0); m.fill(); } // stalactites
    m.strokeStyle = 'rgba(15,10,8,.7)'; m.lineWidth = 2; for (const [cx, cy] of [[6, 3.3], [15, 3.4], [3.3, 9], [20.6, 12]]) for (let s = 0; s < 4; s++) { m.beginPath(); m.moveTo(cx * T + s * 6, cy * T - 6); m.lineTo(cx * T + s * 6 - 6, cy * T + 18); m.stroke(); } // claw marks on the walls
    // its bed at the back: a great ring of broken branches and dry grass, tufts of brown fur, gnawed bones
    { const x = MO_BX, y = MO_BY - 34; m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(x, y + 8, 64, 22, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#8a7448'; m.beginPath(); m.ellipse(x, y, 52, 18, 0, 0, Math.PI * 2); m.fill();
      m.strokeStyle = '#5a4428'; m.lineWidth = 3; for (let k = 0; k < 34; k++) { const a = hash(k, 61) * Math.PI * 2, r = 40 + hash(k, 62) * 18; m.beginPath(); m.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * .36); m.lineTo(x + Math.cos(a + .5) * (r - 10), y + Math.sin(a + .5) * (r - 10) * .36); m.stroke(); }
      m.strokeStyle = '#b89a5a'; m.lineWidth = 1; for (let k = 0; k < 60; k++) { const a = hash(k, 63) * Math.PI * 2, r = hash(k, 64) * 40; m.beginPath(); m.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r * .34); m.lineTo(x + Math.cos(a) * r + 6, y + Math.sin(a) * r * .34 - 2); m.stroke(); }
      m.fillStyle = '#5c3d26'; for (let k = 0; k < 8; k++) { m.beginPath(); m.ellipse(x - 30 + hash(k, 65) * 60, y - 6 + hash(k, 66) * 12, 4, 2.4, hash(k, 67) * 3, 0, Math.PI * 2); m.fill(); } }
    m.strokeStyle = '#d8d0bc'; m.lineCap = 'round'; for (let k = 0; k < 18; k++) { const x = (4 + hash(k, 71) * 15) * T, y = (4 + hash(k, 72) * 16) * T, a = hash(k, 73) * 3, l = 8 + hash(k, 74) * 8; m.lineWidth = 3; m.beginPath(); m.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); m.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); m.stroke(); m.lineWidth = 5; m.beginPath(); m.moveTo(x + Math.cos(a) * l, y + Math.sin(a) * l); m.lineTo(x + Math.cos(a) * l + .1, y + Math.sin(a) * l); m.stroke(); } m.lineCap = 'butt'; // gnawed bones
    for (const [x, y] of MO_ROCKS) if (y <= MO_CAVE) { const px = x * T + 16, py = y * T + 22; m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px, py, 15, 6, 0, 0, Math.PI * 2); m.fill(); const sg = m.createLinearGradient(px - 12, 0, px + 12, 0); sg.addColorStop(0, '#6a625a'); sg.addColorStop(1, '#3a342e'); m.fillStyle = sg; m.beginPath(); m.moveTo(px - 13, py); m.quadraticCurveTo(px - 6, py - 20, px - 1, py - 40); m.quadraticCurveTo(px + 6, py - 18, px + 13, py); m.closePath(); m.fill(); m.strokeStyle = 'rgba(255,255,255,.08)'; m.lineWidth = 1; for (let s = 1; s < 5; s++) { m.beginPath(); m.moveTo(px - 12 + s * 2, py - s * 7); m.lineTo(px + 12 - s * 2, py - s * 7 + 1); m.stroke(); } } // stalagmites
    // the mouth: daylight on the threshold, a dark arch of rock above
    { const mx0 = MO_MOUTH[0] * T, mx1 = (MO_MOUTH[1] + 1) * T, my = MO_CAVE * T; const lg = m.createLinearGradient(0, my + T, 0, my - 3 * T); lg.addColorStop(0, 'rgba(255,240,200,.28)'); lg.addColorStop(1, 'rgba(255,240,200,0)'); m.fillStyle = lg; m.beginPath(); m.moveTo(mx0, my + T); m.lineTo(mx1, my + T); m.lineTo(mx1 + 30, my - 3 * T); m.lineTo(mx0 - 30, my - 3 * T); m.fill();
      m.fillStyle = '#2a2622'; m.beginPath(); m.moveTo(mx0 - 26, my + T + 4); m.lineTo(mx0, my + T); m.lineTo(mx0 + 4, my + 4); m.lineTo(mx0 - 4, my - 6); m.lineTo(mx0 - 30, my); m.fill(); m.beginPath(); m.moveTo(mx1 + 26, my + T + 4); m.lineTo(mx1, my + T); m.lineTo(mx1 - 4, my + 4); m.lineTo(mx1 + 4, my - 6); m.lineTo(mx1 + 30, my); m.fill(); }
  }

  // ---------- sounds ----------
  function moSnd(kind, pitch, vol) { // vol: 0..1 (how loud, by distance); pitch: a goat's own voice
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination, vv = vol === undefined ? 1 : vol;
      const tone = (type, f0, f1, dur, vol, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, vol * vv), t + dl + Math.min(.04, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, vol, f0, f1, dl) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = vol * vv; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'jump') { tone('triangle', 280, 560, .13, .1); noise(.12, .12, 2400, 900); }
      else if (kind === 'land') noise(.14, .25, 900, 200);
      else if (kind === 'bleat') { // a goat's "maaah": a buzzy voice through a vowel filter, shaking quickly, sliding down
        const f = pitch || 520, dur = .55 + Math.random() * .3, o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), fl = ac.createBiquadFilter(), g = ac.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 1.12, t); o.frequency.exponentialRampToValueAtTime(f * .82, t + dur); lfo.frequency.value = 26 + Math.random() * 8; lg.gain.value = f * .05; lfo.connect(lg); lg.connect(o.frequency);
        fl.type = 'bandpass'; fl.frequency.setValueAtTime(900, t); fl.frequency.linearRampToValueAtTime(1500, t + dur * .6); fl.Q.value = 2.6;
        g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.2 * vv, t + .06); g.gain.setValueAtTime(.2 * vv, t + dur * .55); g.gain.exponentialRampToValueAtTime(.001, t + dur);
        o.connect(fl); fl.connect(g); g.connect(out); o.start(t); lfo.start(t); o.stop(t + dur + .05); lfo.stop(t + dur + .05); }
      else if (kind === 'snort') noise(.22, .25, 1400, 300);
      else if (kind === 'fall') tone('sine', 900, 160, .8, .07);
      else if (kind === 'clash') { noise(.22, .4, 3200, 500); tone('square', 190, 90, .2, .08); }
      else if (kind === 'growl') { noise(1.3, .32, 260, 80); tone('sawtooth', 62, 48, 1.3, .07); }
      else if (kind === 'roar') { noise(1.7, .5, 1000, 110); tone('sawtooth', 120, 58, 1.6, .13); tone('sawtooth', 176, 78, 1.5, .07, .05); }
      else if (kind === 'thud') { noise(.32, .5, 320, 60); tone('sine', 95, 38, .32, .3); }
      else if (kind === 'beat') { tone('sine', 130, 55, .2, .38); noise(.12, .3, 500, 120); }
      else if (kind === 'rock') noise(.3, .35, 1400, 200);
      else if (kind === 'whoosh') noise(.32, .2, 1800, 400);
    } catch (e) {}
  }
  function moGoatSnd(g, kind) { // a goat only makes a sound if it is on the screen, quieter the further it is, never two at once, and each one rarely
    const V = city && city.mo, v = typeof view !== 'undefined' ? view : null; if (!V || (v && (g.x < v.x - 8 || g.x > v.x + v.w + 8 || g.y < v.y - 8 || g.y > v.y + v.h + 8))) return;
    if (V.gsnd !== undefined && V.t - V.gsnd < .7) return; if (kind === 'bleat' && V.t - (g.lastBleat === undefined ? -99 : g.lastBleat) < 6) return;
    V.gsnd = V.t; if (kind === 'bleat') g.lastBleat = V.t; moSnd(kind, g.pitch, Math.max(.2, 1 - Math.hypot(g.x - dragon.x, g.y - dragon.y) / 520) * (kind === 'bleat' ? .8 : .7));
  }

  // ---------- the buttons: while you climb, only Salto and Garra ----------
  const moCss = document.createElement('style'); moCss.textContent = `
    #moJump { display: none; position: fixed; right: calc(24px + env(safe-area-inset-right)); bottom: calc(28px + env(safe-area-inset-bottom)); width: 80px; height: 80px; border-radius: 50%; z-index: 20; opacity: .9; align-items: center; justify-content: center; flex-direction: column; color: #fff; font-size: 30px; border: 4px solid #e8f0d8; background: radial-gradient(circle at 40% 35%, #a8c878, #4a6a2a 70%); box-shadow: 0 0 16px rgba(160,210,110,.55), inset 0 -6px 0 rgba(0,0,0,.25); touch-action: none; user-select: none; -webkit-user-select: none; cursor: pointer }
    #moJump small { font: bold 10px system-ui; margin-top: -2px; text-shadow: 0 1px 2px #000 }
    #moJump.on { transform: scale(.92) }
    body.moClimb #fireBtn, body.moClimb #flyBtn, body.moClimb #awakeBtn { display: none !important }
    body.moClimb #moJump { display: flex }`;
  document.head.appendChild(moCss);
  const moJumpEl = document.createElement('div'); moJumpEl.id = 'moJump'; moJumpEl.innerHTML = '<span>🧗</span><small>Salto</small>'; document.body.appendChild(moJumpEl);
  const moClimbing = () => typeof mode !== 'undefined' && mode === 'v2montana' && city && city.mo && city.mo.ph === 'climb' && !shopOpen;
  { const on = e => { e.preventDefault(); e.stopPropagation(); moJumpEl.classList.add('on'); if (moClimbing()) city.mo.req.jump = true; }, off = e => { e.preventDefault(); moJumpEl.classList.remove('on'); };
    moJumpEl.addEventListener('touchstart', on, { passive: false }); moJumpEl.addEventListener('touchend', off, { passive: false }); moJumpEl.addEventListener('touchcancel', off, { passive: false }); moJumpEl.addEventListener('mousedown', on); moJumpEl.addEventListener('mouseup', off); }
  { const grab = e => { if (!moClimbing() || !e.target || !e.target.closest || !e.target.closest('#clawBtn')) return; e.stopPropagation(); e.preventDefault(); city.mo.req.claw = true; const b = document.getElementById('clawBtn'); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 140); }; // (while climbing, the second button is always your claw, whatever skill it holds)
    window.addEventListener('touchstart', grab, { capture: true, passive: false }); window.addEventListener('mousedown', grab, { capture: true }); }
  window.addEventListener('keydown', e => { if (!moClimbing()) return; const k = e.key.toLowerCase();
    if (k === ' ' || k === 'j' || k === 'k') { if (!e.repeat) city.mo.req.jump = true; e.stopPropagation(); e.preventDefault(); }
    else if (k === 'x') { if (!e.repeat) city.mo.req.claw = true; e.stopPropagation(); e.preventDefault(); }
    else if (k === 'c' || k === 'v') e.stopPropagation(); }, { capture: true });
  setInterval(() => { const on = moClimbing(); if (document.body.classList.contains('moClimb') !== on) document.body.classList.toggle('moClimb', on); }, 120);

  // ---------- state ----------
  function moOnEnter() {
    const T = TILE, d = dragon; if (!moSideCv) moSideCv = moSidePaint();
    const inCave = d.y < (MO_CAVE + 2) * T;
    const V = city.mo = { sl: MO_SL, t: 0, ph: inCave ? 'cave' : 'climb', et: 0, once: {}, lives: 3, cur: 0, best: 0, req: {}, x: d.x, y: MO_BASE - 12, vx: 0, vy: 0, ground: true, standY: MO_BASE, fromL: 0, knock: null, fall: null, drop: 0, daze: 0, safe: 1.5, drip: 3.6, fade: 0, dust: [], rocks: [], rubble: [], boulder: null, gust: null, gustT: 9, streaks: [], pebbles: [], boss: null, card: -1, eyes: 0, sealed: 0, birds: [], motes: [] };
    if (!inCave) { d.y = V.y; d.flyH = 0; }
    let n = 0; MO_SL.forEach((L, j) => { if (j < 3) return; const [a, b] = moSpan(j, 14); if (L.kind === 'wide') { moSpawnGoat(j, a + (b - a) * .2, true, false); if (j !== MO_LAST) { moSpawnGoat(j, a + (b - a) * .5, false, false); moSpawnGoat(j, a + (b - a) * .8, n % 2 === 0, false); n++; } } else if (L.kind === 'step' && b - a > 36 && j % 2 === 0) { moSpawnGoat(j, (a + b) / 2, n % 3 === 0, n % 2 === 1); n++; } });
    for (let i = 0; i < 4; i++) V.birds.push({ cx: (20 + i * .6) * T, cy: (44 + i * 22) * T, r: 110 + i * 26, a: i * 2, sp: .3 + i * .07 }); // golden eagles riding the wind along the wall
    for (let i = 0; i < 26; i++) V.motes.push({ x: MO_SHAFT[0] + (Math.random() - .5) * 70, y: MO_SHAFT[1] - Math.random() * 120, ph: Math.random() * 6 });
    dragon.hidden = false;
  }
  function moSpawnGoat(j, x, buck, leap) {
    spawnHero('wolf', x, MO_SL[j].y - 14); const g = heroes[heroes.length - 1];
    Object.assign(g, { moGoat: true, untouchable: true, ai: moGoatAI, drawFn: moGoatDraw, r: 9, gL: j, gs: 'graze', wt: Math.random() * 2, gcd: 1 + Math.random(), buck, leap, z: 0, spin: 0, face: Math.random() < .5 ? -1 : 1, col: buck ? (Math.random() < .5 ? '#8a6c4c' : '#7a6248') : (Math.random() < .5 ? '#a8865e' : '#9a7c5a'), eat: 0, tx: x, ph: Math.random() * 6, dir: 1, pitch: buck ? 380 + Math.random() * 90 : 560 + Math.random() * 130, hopCd: 2 + Math.random() * 8, chCd: Math.random() * 2 });
    return g;
  }

  // ---------- the goats: they live on the ledges, and they shove you off them ----------
  function moHopReach(j, j2) { // can a goat on step j leap to step j2? (up to about 100 px higher, or much lower, across a small gap)
    if (j2 === j || j2 < 1) return false; const A = MO_SL[j], B = MO_SL[j2], rise = A.y - B.y; if (rise > 100 || rise < -170) return false;
    return Math.max(0, B.x0 - A.x1, A.x0 - B.x1) <= 105 - Math.max(0, rise) * .5;
  }
  function moHopTo(g, j2, tx) { // it crouches... and jumps, in an arc that fits the distance
    const ly1 = MO_SL[j2].y - 14, rise = Math.max(0, g.y - ly1), dist = Math.abs(tx - g.x);
    Object.assign(g, { gs: 'leap', wt: 0, leapTo: j2, lx0: g.x, ly0: g.y, lx1: tx, ly1, arc: 30 + rise * .8 + dist * .1, dur: .5 + dist / 420 + rise / 480, hopCd: 7 + Math.random() * 8, chCd: 3.5 + Math.random() * 3 }); if (Math.random() < .35) moGoatSnd(g, 'bleat');
  }
  function moGoatAI(g, dt) {
    const V = city.mo, d = dragon; g.wt += dt; g.gcd -= dt; g.vx = g.vy = 0; if (g.hunting) g.hunt -= dt; // (the hunt runs out even while it is in the air)
    if (g.gs === 'fall') { g.fvy += MO_G * dt; g.x += g.fvx * dt; g.y += g.fvy * dt; g.spin += dt * 7 * (g.fvx < 0 ? -1 : 1); if (g.wt > 1.7) { g.state = 'dead'; g.deadT = 99; g.hp = 0; } return; }
    if (g.gs === 'leap') { const k = Math.min(1, g.wt / (g.dur || .75)); g.x = g.lx0 + (g.lx1 - g.lx0) * k; g.y = g.ly0 + (g.ly1 - g.ly0) * k - Math.sin(k * Math.PI) * (g.arc || 50); g.face = g.lx1 > g.lx0 ? 1 : -1; g.vx = (g.lx1 - g.lx0) / (g.dur || .75);
      if (k >= 1) { g.gL = g.leapTo; g.y = MO_SL[g.gL].y - 14; g.gs = 'alert'; g.wt = 0; g.gcd = .5; moGoatSnd(g, 'land'); for (let q = 0; q < 8; q++) V.dust.push({ x: g.x + (Math.random() - .5) * 20, y: g.y + 14, vx: (Math.random() - .5) * 60, vy: -14, t: 0, life: .6, r: 4 }); } return; }
    if (g.gs === 'daze') { if (g.wt > 1) { g.gs = 'rec'; g.wt = .4; } return; }
    const L = MO_SL[g.gL], [a, b] = moSpan(g.gL, 10), climbing = V.ph === 'climb', near = Math.abs((d.y + 12) - L.y) < 16, same = climbing && V.ground && V.cur === g.gL && !V.fall && !V.drop && V.safe <= 0, dx = d.x - g.x, adx = Math.abs(dx);
    g.y = L.y - 14; g.flT = Math.max(0, (g.flT || 0) - dt);
    // hunting: for about 10 seconds it follows you from ledge to ledge to attack you... and then it loses interest
    if (g.hunting) { if (g.hunt <= 0 || !climbing || V.fall) { g.hunting = false; g.hunt = 0; g.cool = 9 + Math.random() * 9; g.flT = 1.2; g.flTxt = '?'; if (g.gs === 'alert') { g.gs = 'graze'; g.wt = 0; } } }
    else { g.cool = (g.cool === undefined ? 3 + Math.random() * 8 : g.cool) - dt; if (g.cool <= 0 && climbing && V.ground && !V.fall && V.safe <= 0 && (g.gs === 'graze' || g.gs === 'look') && Math.hypot(dx, d.y - g.y) < 460 && Math.random() < dt * .14) { g.hunting = true; g.hunt = 10 + Math.random() * 1.5; g.flT = 1.1; g.flTxt = '!'; g.chCd = 0; moGoatSnd(g, 'bleat'); } }
    if (g.hunting && (g.gs === 'graze' || g.gs === 'look')) {
      g.eat = 0; g.face = dx > 0 ? 1 : -1; g.chCd -= dt;
      if (same) { g.gs = 'alert'; g.wt = 0; g.gcd = Math.max(g.gcd, .3); return; } // on your ledge: it attacks, however far you stand
      if (V.ground && V.cur !== g.gL && g.chCd <= 0) { const [c0, c1] = moSpan(V.cur, 12), here = Math.abs(MO_SL[g.gL].y - V.y - 12) + Math.abs((MO_SL[g.gL].x0 + MO_SL[g.gL].x1) / 2 - d.x) * .5; let go = -1, bs = here - 8;
        if (moHopReach(g.gL, V.cur)) go = V.cur; else for (let j2 = Math.max(1, g.gL - 4); j2 <= Math.min(MO_LAST, g.gL + 4); j2++) if (moHopReach(g.gL, j2)) { const M = MO_SL[j2], sc = Math.abs(M.y - V.y - 12) + Math.abs((M.x0 + M.x1) / 2 - d.x) * .5; if (sc < bs) { bs = sc; go = j2; } } // not within reach of your ledge: it jumps to the one that gets it closest
        if (go >= 0) { const [m0, m1] = moSpan(go, 12); moHopTo(g, go, Math.max(m0, Math.min(m1, go === V.cur ? d.x + (g.x < d.x ? -55 : 55) : d.x))); g.chCd = 1 + Math.random() * .8; return; } g.chCd = .6; }
      const ex = Math.max(a, Math.min(b, d.x)) - g.x; if (Math.abs(ex) > 6) { g.vx = Math.sign(ex) * 46; g.x += g.vx * dt; } // meanwhile it walks to the edge nearest you
      return;
    }
    if (g.gs === 'graze' || g.gs === 'look') { // it grazes, lifts its head, takes a few steps: it does not care about you until you are on its ledge
      if (g.gs === 'graze') { g.eat = Math.sin(g.wt * .8 + g.ph) > -.3 ? 1 : 0; const ex = g.tx - g.x; if (Math.abs(ex) > 3 && !g.eat) { g.vx = Math.sign(ex) * 16; g.x += g.vx * dt; g.face = ex > 0 ? 1 : -1; } if (Math.random() < dt * .25) g.tx = Math.max(a, Math.min(b, g.x + (Math.random() - .5) * 70)); if (Math.random() < dt * .12) { g.gs = 'look'; g.wt = 0; } if (Math.random() < dt * .03) moGoatSnd(g, 'bleat'); }
      else if (g.wt > 1.4) { g.gs = 'graze'; g.wt = 0; }
      g.hopCd -= dt; g.chCd -= dt; // goats jump from rock to rock on their own now and then; if you are close they come for you the same way
      if (climbing && V.ground && !V.fall && V.safe <= 0 && V.cur !== g.gL && g.chCd <= 0 && Math.hypot(d.x - g.x, d.y - g.y) < (g.leap ? 340 : 250) && moHopReach(g.gL, V.cur) && (g.chCd = 4, Math.random() < .3)) { const [c0, c1] = moSpan(V.cur, 12); moHopTo(g, V.cur, Math.max(c0, Math.min(c1, d.x + (g.x < d.x ? -55 : 55)))); return; }
      if (g.hopCd <= 0 && g.gs === 'graze') { const opts = []; for (let j2 = Math.max(1, g.gL - 4); j2 <= Math.min(MO_LAST, g.gL + 4); j2++) if (moHopReach(g.gL, j2)) opts.push(j2); g.hopCd = 7 + Math.random() * 8; if (opts.length) { const j2 = opts[Math.floor(Math.random() * opts.length)], [c0, c1] = moSpan(j2, 12); moHopTo(g, j2, c0 + Math.random() * (c1 - c0)); return; } }
      if (same && adx < 190) { g.gs = 'alert'; g.wt = 0; g.eat = 0; g.gcd = Math.max(g.gcd, .3); }
      return;
    }
    if (!same && g.gs !== 'charge' && g.gs !== 'aim' && g.gs !== 'rec') { g.gs = 'graze'; g.wt = 0; return; } // (once it has lowered its head it charges anyway: dodging it is up to you)
    if (g.gs === 'alert') { g.face = dx > 0 ? 1 : -1; g.eat = 0; if (g.wt > .35 && g.gcd <= 0) { g.gs = 'aim'; g.wt = 0; moGoatSnd(g, 'snort'); } }
    else if (g.gs === 'aim') { // head down, a hoof scrapes the rock... and it charges
      if (g.wt < .45) { g.face = dx > 0 ? 1 : -1; g.dir = g.face; } if (Math.random() < .3) V.dust.push({ x: g.x - g.face * 6, y: g.y + 14, vx: -g.face * 30, vy: -12, t: 0, life: .4, r: 2.6 });
      if (g.wt > .72) { g.gs = 'charge'; g.wt = 0; g.hit = false; } }
    else if (g.gs === 'charge') {
      const sp = 240 + moAlt(g.y) * 40, nx = g.x + g.dir * sp * dt; g.vx = g.dir * sp; g.face = g.dir;
      if (nx < a || nx > b) { g.gs = 'rec'; g.wt = 0; for (let k = 0; k < 6; k++) V.dust.push({ x: g.x + g.dir * 8, y: g.y + 14, vx: g.dir * 60 + (Math.random() - .5) * 40, vy: -16, t: 0, life: .5, r: 3 }); if (Math.random() < .6) V.pebbles.push({ x: g.x + g.dir * 12, y: g.y + 14, vx: g.dir * 30, vy: -40, t: 0 }); } // sure-footed: it stops right at the edge (a stone goes over instead)
      else { g.x = nx; if (Math.random() < .5) V.dust.push({ x: g.x, y: g.y + 14, vx: -g.dir * 30, vy: -8, t: 0, life: .4, r: 2.6 }); }
      if (!g.hit && adx < 22 && near && climbing && !V.fall && !V.knock) { g.hit = true; moKnock(g.dir); g.gs = 'rec'; g.wt = 0; }
      if (g.wt > .9) { g.gs = 'rec'; g.wt = 0; } }
    else if (g.gs === 'rec') { if (g.wt > 1) { g.gs = 'alert'; g.wt = 0; g.gcd = 1 + Math.random() * 1.2; } }
  }
  function moTint(hex, k) { const n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => k < 1 ? v * k : v + (255 - v) * (k - 1)); return `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; }
  function moGoatDraw(g, time) { // a mountain goat in profile: stocky, a hump over the shoulders, thin legs with knees and cloven hooves, a shaggy belly, a beard, ridged horns
    if (g.state === 'dead' && g.deadT > 50) return;
    const st = g.gs, fall = st === 'fall' ? Math.min(1, g.wt / 1.7) : 0, f = g.face || 1, fl = g.hurtFlash > 0 && Math.floor(g.t * 30) % 2 === 0, buck = g.buck;
    const air = st === 'leap' ? Math.sin(Math.min(1, g.wt / (g.dur || .75)) * Math.PI) : 0, run = st === 'charge', moving = run || Math.abs(g.vx) > 4, tt = g.t * (run ? 20 : 9) + g.ph;
    const C = k => fl ? '#fff' : moTint(g.col, k), dark = fl ? '#fff' : '#33271c', pale = fl ? '#fff' : '#e8dcc2', horn = fl ? '#fff' : '#5e5444';
    ctx.save(); ctx.globalAlpha = 1 - Math.max(0, (fall - .55) / .45);
    if (!fall && st !== 'leap') { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(g.x, g.y + 14, 13, 2.6, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.translate(g.x, g.y - .4); if (fall) ctx.rotate(g.spin); ctx.scale(f * 1.2, 1.2); if (st === 'daze') ctx.rotate(Math.sin(g.wt * 12) * .08);
    if (st === 'leap') ctx.rotate((Math.min(1, g.wt / (g.dur || .75)) - .5) * .5);
    // legs: a thick upper leg, a knee, a thin lower leg in dark, a split hoof
    const leg = (x, ph, far) => { const s = moving ? Math.sin(tt + ph) : 0, lift = moving ? Math.max(0, Math.cos(tt + ph)) : 0; let a1 = s * (run ? .8 : .42), a2 = a1 - lift * (run ? 1.2 : .6);
      if (air) { if (x > 0) { a1 = .95 * air; a2 = a1 - 1.2 * air; } else { a1 = -.75 * air; a2 = a1 - .35 * air; } } else if (st === 'fall') { a1 = Math.sin(g.t * 14 + ph) * .8; a2 = a1; }
      const sx = x, sy = -3, kx = sx + Math.sin(a1) * 6.6, ky = sy + Math.cos(a1) * 6.6, hx = kx + Math.sin(a2) * 7.4, hy = ky + Math.cos(a2) * 7.4;
      ctx.lineCap = 'round'; ctx.strokeStyle = far ? (fl ? '#fff' : moTint(g.col, .55)) : C(.82); ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(kx, ky); ctx.stroke();
      ctx.strokeStyle = far ? (fl ? '#fff' : '#241a12') : dark; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(hx, hy); ctx.stroke(); ctx.lineCap = 'butt';
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-a2 * .7); ctx.fillStyle = '#16100a'; ctx.beginPath(); ctx.moveTo(-1.2, -.8); ctx.lineTo(1.6, -.8); ctx.lineTo(2.1, 1.1); ctx.lineTo(-1.4, 1.1); ctx.closePath(); ctx.fill(); ctx.restore(); };
    leg(-9, Math.PI, true); leg(8, 0, true);
    // the body: rump, back, the hump over the shoulders, deep chest, belly
    const bg = ctx.createLinearGradient(0, -16, 0, 2); bg.addColorStop(0, C(.8)); bg.addColorStop(.55, C(1)); bg.addColorStop(1, C(1.3));
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-13.4, -6); ctx.bezierCurveTo(-14.6, -12.4, -8, -14.2, -2, -13.2); ctx.bezierCurveTo(2, -12.4, 4.4, -16.4, 9.4, -15.2); ctx.bezierCurveTo(14.4, -14, 16.4, -8, 13.2, -3); ctx.bezierCurveTo(9.4, 1.6, -2, 1.6, -8, .4); ctx.bezierCurveTo(-12, -.8, -14.2, -3, -13.4, -6); ctx.fill();
    ctx.fillStyle = fl ? '#fff' : moTint(g.col, 1.5); ctx.globalAlpha *= .55; ctx.beginPath(); ctx.ellipse(-11, -7, 2.6, 3.6, .2, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha /= .55; // a paler patch on the rump
    ctx.fillStyle = fl ? '#fff' : moTint(g.col, 1.12); ctx.globalAlpha *= .8; ctx.beginPath(); ctx.moveTo(-10, .4); for (let k = -10; k < 12; k += 2.3) { ctx.lineTo(k + 1.1, 3.4 + hash(k * 3, g.ph) * 2.6 + Math.sin(time * 2 + k) * .4); ctx.lineTo(k + 2.3, .9); } ctx.closePath(); ctx.fill(); ctx.globalAlpha /= .8; // the shaggy fringe under the belly
    ctx.fillStyle = fl ? '#fff' : moTint(g.col, 1.1); ctx.globalAlpha *= .4; ctx.beginPath(); ctx.ellipse(0, -10.6, 9.5, 1.8, -.04, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha /= .4; // a soft light along the back
    if (buck) { ctx.strokeStyle = fl ? '#fff' : dark; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-9, -3); ctx.quadraticCurveTo(0, -1, 10, -4); ctx.stroke(); } // the dark stripe along a buck's flank
    ctx.strokeStyle = fl ? '#fff' : moTint(g.col, .5); ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-13.4, -6); ctx.bezierCurveTo(-14.6, -12.4, -8, -14.2, -2, -13.2); ctx.bezierCurveTo(2, -12.4, 4.4, -16.4, 9.4, -15.2); ctx.stroke();
    ctx.save(); ctx.translate(-13.6, -9); ctx.rotate(-.6 + Math.sin(time * 3 + g.ph) * .25); ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(0, 0, 1.6, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // the short tail, flicking
    leg(-6, Math.PI * 1.5, false); leg(11, Math.PI * .5, false);
    // the neck (thick, with a ruff under it) and the head: up to look, down to graze, low with the horns forward to charge
    const down = st === 'graze' && g.eat ? 1 : st === 'aim' || st === 'charge' ? .6 : 0, na = -1 + down * 1.45 + (st === 'look' || st === 'alert' ? -.2 : 0) + (g.eat ? Math.sin(time * 9 + g.ph) * .05 : 0) + Math.sin(time * 1.1 + g.ph) * .03 + (air ? -.3 * air : 0);
    const nx = 10 + Math.cos(na) * 10.5, ny = -10 + Math.sin(na) * 10.5;
    ctx.lineCap = 'round'; ctx.strokeStyle = C(.9); ctx.lineWidth = 7.4; ctx.beginPath(); ctx.moveTo(8, -10); ctx.lineTo(nx, ny); ctx.stroke(); ctx.strokeStyle = C(1.08); ctx.lineWidth = 3.8; ctx.beginPath(); ctx.moveTo(9, -8); ctx.lineTo(nx + .5, ny + 1.4); ctx.stroke(); ctx.lineCap = 'butt';
    if (buck) { ctx.strokeStyle = fl ? '#fff' : moTint(g.col, .6); ctx.lineWidth = .9; ctx.beginPath(); for (let k = 0; k < 6; k++) { const q = k / 5, x = 8 + (nx - 8) * q, y = -10 + (ny + 10) * q; ctx.moveTo(x - 1.4, y - 3.4); ctx.lineTo(x - 3, y + 1.4 + Math.sin(time * 3 + k) * .5); } ctx.stroke(); } // the mane
    ctx.save(); ctx.translate(nx, ny); ctx.rotate(down * 1.0 + (st === 'look' ? Math.sin(time * 1.4 + g.ph) * .22 : 0));
    ctx.strokeStyle = horn; ctx.lineCap = 'round'; // the horns: a buck's long scimitars, ridged with rings; a nanny's short, slim ones
    if (buck) { for (let k = 0; k < 8; k++) { const P = q => [-.4 - q * 15 + q * q * 3, -4.2 - q * 11.5 + q * q * 8.5], [ax, ay] = P(k / 8), [bx, by] = P((k + 1) / 8); ctx.lineWidth = 3.6 - k * .4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); } ctx.strokeStyle = 'rgba(36,26,16,.6)'; ctx.lineWidth = .7; for (let q = .1; q < .92; q += .11) { const x = -.4 - q * 15 + q * q * 3, y = -4.2 - q * 11.5 + q * q * 8.5; ctx.beginPath(); ctx.moveTo(x - 1.6, y + .8); ctx.lineTo(x + 1.6, y - 1); ctx.stroke(); } }
    else { ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(-.4, -4.4); ctx.quadraticCurveTo(-2.4, -9, -6, -10); ctx.stroke(); }
    ctx.lineCap = 'butt';
    ctx.fillStyle = C(1); ctx.beginPath(); ctx.moveTo(-3.4, -3); ctx.quadraticCurveTo(1, -5.8, 5, -3.8); ctx.quadraticCurveTo(8.8, -2.2, 9.4, .6); ctx.quadraticCurveTo(9, 3.2, 6.4, 3.6); ctx.quadraticCurveTo(2, 4.8, -2, 3.2); ctx.quadraticCurveTo(-4.8, 0, -3.4, -3); ctx.fill(); // the head, with a Roman nose
    ctx.fillStyle = fl ? '#fff' : moTint(g.col, 1.25); ctx.beginPath(); ctx.ellipse(1, 1.6, 3.8, 1.8, .1, 0, Math.PI * 2); ctx.fill(); // the paler cheek
    const chew = g.eat ? Math.sin(time * 11 + g.ph) * .7 : 0; ctx.fillStyle = fl ? '#fff' : '#4e3e32'; ctx.beginPath(); ctx.ellipse(8, 1.2 + chew * .4, 2.4, 2.1, .2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#120c08'; ctx.fillRect(9, .2, .9, .9); // the muzzle
    ctx.strokeStyle = '#1c130c'; ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(5.4, 2.6 + chew); ctx.lineTo(8.8, 2.4 + chew); ctx.stroke();
    ctx.save(); ctx.translate(-2.8, -3.2); ctx.rotate(-.9 + Math.sin(time * 2.6 + g.ph * 2) * .12 + (st === 'alert' || st === 'aim' ? .5 : 0)); ctx.fillStyle = C(.85); ctx.beginPath(); ctx.ellipse(0, 0, 3, 1.3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // an ear
    ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.ellipse(2.4, -1.5, 1.3, 1, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#100a06'; ctx.fillRect(2, -1.9, 1.2, .8); // the eye: a golden iris, a horizontal pupil
    ctx.fillStyle = fl ? '#fff' : dark; if (buck) { ctx.beginPath(); ctx.moveTo(5.6, 3.4); ctx.quadraticCurveTo(5.2, 8.4, 6.4, 9); ctx.quadraticCurveTo(7.6, 8, 7, 3.2); ctx.fill(); } else { ctx.beginPath(); ctx.moveTo(5.8, 3.4); ctx.lineTo(6.4, 5.8); ctx.lineTo(7, 3.2); ctx.fill(); } // the beard
    if (st === 'graze' && g.eat) { ctx.strokeStyle = '#6a9a4a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(8.6, 2.4); ctx.lineTo(10.4, 3.4 + Math.sin(time * 9) * 1); ctx.stroke(); }
    ctx.restore();
    ctx.restore();
    if (st === 'aim' || st === 'alert' && g.gcd <= .2) { ctx.fillStyle = st === 'aim' ? '#ff5a3a' : '#ffdf4a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', g.x, g.y - 22); }
    if (st === 'daze') moStars(g.x, g.y - 22, time);
    if (g.flT > 0 && st !== 'aim') { ctx.fillStyle = g.flTxt === '!' ? '#ff9a3a' : '#cfd8dc'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center'; ctx.globalAlpha = Math.min(1, g.flT * 2); ctx.fillText(g.flTxt, g.x, g.y - 24 - (1.2 - g.flT) * 6); ctx.globalAlpha = 1; }
  }
  function moStars(x, y, time) { ctx.fillStyle = '#ffe070'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; for (let k = 0; k < 3; k++) { const a = time * 6 + k * 2.1; ctx.fillText('✦', x + Math.cos(a) * 11, y + Math.sin(a) * 4); } }

  // ---------- you: walk, jump (the joystick aims it), fall, get knocked off, claw ----------
  function moInput() { let ix = joy.x, iy = joy.y; const dz = v => Math.abs(v) < .18 ? 0 : Math.sign(v) * Math.min(1, (Math.abs(v) - .18) / .62); ix = dz(ix); iy = dz(iy); if (keys['arrowleft'] || keys['a']) ix -= 1; if (keys['arrowright'] || keys['d']) ix += 1; if (keys['arrowup'] || keys['w']) iy -= 1; if (keys['arrowdown'] || keys['s']) iy += 1; return [Math.max(-1, Math.min(1, ix)), Math.max(-1, Math.min(1, iy))]; } // (a dead zone, and the stick reaches full strength before the end of its travel)
  function moJumpPlan(V, ix, iy) { // aim assist: the stick says where you want to go (neutral: straight up); the jump is worked out so that it lands on the ledge in that direction
    const L = MO_SL[V.cur], neutral = Math.hypot(ix, iy) < .3, sx = neutral ? 0 : ix, sy = neutral ? -1 : iy, sl = Math.hypot(sx, sy) || 1; let best = null, bs = -9;
    for (let j2 = Math.max(1, V.cur - 4); j2 <= Math.min(MO_LAST, V.cur + 5); j2++) { if (j2 === V.cur) continue; const B = MO_SL[j2], rise = L.y - B.y; if (rise > 94 || rise < -150) continue;
      const tx = Math.max(B.x0 + 12, Math.min(B.x1 - 12, V.x)), dx = tx - V.x, h = Math.max(0, rise) + 26, vy0 = -Math.sqrt(2 * MO_G * h), t = -vy0 / MO_G + Math.sqrt(2 * (26 - Math.min(0, rise)) / MO_G), vx = dx / t;
      if (Math.abs(vx) > 205 || (neutral && Math.abs(dx) > 45)) continue; const ul = Math.hypot(dx, rise) || 1, dot = (dx * sx - rise * sy) / (ul * sl); if (dot < .4) continue;
      const sc = dot - ul * .0012; if (sc > bs) { bs = sc; best = { vx, vy0 }; } }
    return best;
  }
  function moJump() { // true if the jump happened
    const V = city.mo; if ((!V.ground && !(V.coy > 0)) || V.fall || V.drop || V.daze > 0 || dragon.dead || cine) return false; const [ix, iy] = moInput(), plan = moJumpPlan(V, ix, iy);
    V.ground = false; V.coy = 0; V.assist = !!plan; V.vx = plan ? plan.vx : ix * 190; V.vy = plan ? plan.vy0 : -(450 + Math.max(0, -iy) * 70); V.standY = MO_SL[V.cur].y; moSnd('jump');
    for (let k = 0; k < 5; k++) V.dust.push({ x: V.x + (Math.random() - .5) * 12, y: V.y + 12, vx: -ix * 30 + (Math.random() - .5) * 30, vy: -10, t: 0, life: .45, r: 3 });
    if (MO_SL[V.cur].x1 - MO_SL[V.cur].x0 < 70 && Math.random() < .5) V.pebbles.push({ x: V.x, y: V.y + 14, vx: (Math.random() - .5) * 20, vy: 0, t: 0 }); // the hold crumbles a little under your feet
    return true;
  }
  function moKnock(dir) { // a goat caught you: you fly off the ledge
    const V = city.mo, d = dragon; V.daze = 0; V.ground = false; V.assist = false; V.vx = dir * 300; V.vy = -250; V.knock = { from: V.cur }; V.standY = MO_SL[V.cur].y; moSnd('thud'); sfx('hurt'); shake = Math.max(shake, .35); burst(d.x, d.y - 6, 10, [255, 255, 255]); if (navigator.vibrate) navigator.vibrate(50);
  }
  function moLoseLife() { // true if that was the last one
    const V = city.mo, d = dragon; V.lives--;
    if (V.lives <= 0) { V.ph = 'lost'; d.hidden = false; say('Te caíste de la montaña...', '#ff9a7a', true); for (let k = 0; k < 30 && !d.dead; k++) hurtDragon({ x: d.x, y: d.y - 20, dmg: 1e9 }); return true; }
    say(V.lives === 1 ? '¡Cuidado! Te queda 1 vida' : `Te quedan ${V.lives} vidas`, '#ffcf6b'); return false;
  }
  function moStartFall() { const V = city.mo, d = dragon; V.fromL = V.cur; V.knock = null; V.fall = { t: 0, x: V.x, y: V.y, vx: V.vx, vy: Math.max(0, V.vy) }; d.hidden = true; d.firing = false; moSnd('fall'); }
  function moRespawn() {
    const V = city.mo, d = dragon; V.fall = null; d.hidden = false; if (moLoseLife()) return;
    const i = Math.max(0, V.fromL - 1), L = MO_SL[i], [a, b] = moSpan(i, 10); V.x = (a + b) / 2; V.y = L.y - 12; V.vx = V.vy = 0; V.ground = true; V.cur = i; d.x = V.x; d.y = V.y;
    V.drop = .45; d.flyH = 150; V.safe = 1.4; d.inv = 1.4;
    for (const g of heroes) if (g.moGoat && g.state !== 'dead' && g.gs !== 'fall' && g.gs !== 'leap') { g.gs = 'graze'; g.wt = 0; }
  }
  function moLand(V, j) {
    const L = MO_SL[j]; V.ground = true; V.assist = false; V.vy = 0; V.y = L.y - 12; V.cur = j; moSnd('land');
    for (let q = 0; q < 6; q++) V.dust.push({ x: V.x + (Math.random() - .5) * 16, y: L.y, vx: (Math.random() - .5) * 50, vy: -12, t: 0, life: .5, r: 3 });
    if (L.x1 - L.x0 < 70 && Math.random() < .5) V.pebbles.push({ x: V.x + (Math.random() - .5) * 20, y: L.y + 6, vx: (Math.random() - .5) * 20, vy: 0, t: 0 });
    if (V.knock) { const from = V.knock.from; V.knock = null; floatTxt(V.x, V.y - 30, j !== from ? '¡Te tiraron!' : '¡Uf!'); } // (you only lose a life if you fall with no ground below: landing on another ledge costs nothing)
  }
  function moLedgeBelow(V, f1) { // is there a ledge in view under you, within reach of where you are drifting?
    const bottom = (typeof view !== 'undefined' && view ? view.y + view.h : V.y + 380) + 30;
    for (let j = 0; j < MO_SL.length; j++) { const L = MO_SL[j]; if (L.y > f1 + 2 && L.y < bottom && V.x >= L.x0 - 70 && V.x <= L.x1 + 70) return true; }
    return false;
  }
  function moClaw() {
    const V = city.mo, d = dragon; if (d.clawCd > 0 || V.fall || V.drop || V.daze > 0 || d.dead || cine) return;
    d.clawCd = clawCdMax(); d.claw = .22; d.lunge = .12; V.dash = .12; V.dashDir = d.face || 1; V.assist = false; sfx('claw'); if (navigator.vibrate) navigator.vibrate(25); // (a short dash, as the original claw has)
    const f = d.face || 1; let best = null, bd = 1e9;
    for (const g of heroes) { if (!g.moGoat || g.state === 'dead' || g.gs === 'fall' || g.gs === 'leap') continue; const dx = g.x - V.x, dy = (g.y + 14) - (V.y + 12); if (Math.abs(dy) > (V.ground ? 22 : 56) || dx * f < -10) continue; const dd = Math.abs(dx); if (dd < (V.ground ? 44 : 52) && dd < bd) { bd = dd; best = g; } }
    if (!best) return; const g = best, dir = g.x > V.x ? 1 : g.x < V.x ? -1 : f;
    if (g.gs === 'charge' && g.dir === -dir) { // both shoving at once: the pushes cancel out and you both reel
      g.gs = 'daze'; g.wt = 0; V.daze = 1; moSnd('clash'); shake = Math.max(shake, .45); floatTxt((d.x + g.x) / 2, d.y - 30, '¡Choque!');
      for (let k = 0; k < 14; k++) sparks.push({ x: (d.x + g.x) / 2, y: d.y - 4, vx: (Math.random() - .5) * 220, vy: (Math.random() - .5) * 180, life: 0, max: .35, col: [255, 230, 150] }); return; }
    Object.assign(g, { gs: 'fall', wt: 0, fvx: dir * 230, fvy: -200, spin: 0, hurtFlash: .2 }); burst(g.x, g.y - 6, 10, [255, 255, 255]); moGoatSnd(g, 'bleat'); gold += 2; floatTxt(g.x, g.y - 26, '+2 🪙');
    if (!V.saidPush) { V.saidPush = true; floatTxt(g.x, g.y - 40, '¡Al vacío!'); }
  }
  function moClimbUpdate(V, dt) {
    const d = dragon, T = TILE; fireHeld = false; d.firing = false;
    { const cb = document.getElementById('clawBtn'), ico = (ATK.claw && ATK.claw.ico) || '🐾'; if (cb && cb.firstChild && cb.firstChild.nodeType === 3 && cb.firstChild.nodeValue !== ico) cb.firstChild.nodeValue = ico; if (cb && cb.style.background) cb.style.background = ''; } // (the second button shows the claw while you climb)
    V.safe = Math.max(0, V.safe - dt); V.dash = Math.max(0, (V.dash || 0) - dt);
    V.coy = Math.max(0, (V.coy || 0) - dt);
    if (V.req.jump) { V.req.jump = false; if (!moJump()) V.jbuf = .16; } else if (V.jbuf > 0) { V.jbuf -= dt; if (V.ground && moJump()) V.jbuf = 0; } // (a jump pressed a moment too early still happens when you land)
    if (V.req.claw) { V.req.claw = false; moClaw(); }
    const hold = () => { d.x = V.x; d.y = V.y; d.vx = d.vy = 0; };
    if (V.fall) { const Fa = V.fall; Fa.t += dt; Fa.vy += MO_G * dt; Fa.x += Fa.vx * .5 * dt; Fa.y += Fa.vy * dt; hold(); if (Fa.t > .95) moRespawn(); return; }
    if (V.drop > 0) { V.drop = Math.max(0, V.drop - dt); d.flyH = 150 * Math.pow(V.drop / .45, 2); hold(); if (V.drop <= 0) { d.flyH = 0; moSnd('land'); shake = Math.max(shake, .2); for (let k = 0; k < 10; k++) V.dust.push({ x: V.x + (Math.random() - .5) * 24, y: V.y + 12, vx: (Math.random() - .5) * 80, vy: -16, t: 0, life: .6, r: 4 }); } return; }
    if (V.daze > 0) { V.daze -= dt; hold(); return; }
    const [ix] = moInput(), gx = V.gust && V.gust.t > .9 && V.gust.t < 2.2 ? V.gust.dir : 0;
    if (V.ground) {
      V.vx = ix * MO_WALK + gx * 40; V.x += V.vx * dt; const L = MO_SL[V.cur]; if (V.dash > 0) V.x = Math.max(L.x0 + 3, Math.min(L.x1 - 3, V.x + V.dashDir * 300 * dt)); // the claw's dash never takes you off the ledge
      if (V.x < L.x0 - 3 || V.x > L.x1 + 3) { V.ground = false; V.vy = 0; V.standY = L.y; V.coy = .13; } // you walked off the edge (you can still jump for a moment)
    } else {
      V.vx += (V.assist ? 0 : (ix * 190 - V.vx) * Math.min(1, dt * 1.4)) + gx * 70 * dt; if (V.dash > 0) V.x += V.dashDir * 300 * dt;
      const f0 = V.y + 12; V.vy = Math.min(900, V.vy + MO_G * dt); V.x += V.vx * dt; V.y += V.vy * dt; const f1 = V.y + 12;
      if (V.vy > 0) for (let j = 0; j < MO_SL.length; j++) { const L = MO_SL[j]; if (f0 <= L.y + 1 && f1 >= L.y && V.x >= L.x0 - 12 && V.x <= L.x1 + 12) { moLand(V, j); break; } } // you land on whatever ledge is under your feet (they can be jumped through from below)
      if (V.ph !== 'climb') return;
      if (!V.ground && V.vy > 0 && !moLedgeBelow(V, f1)) { moStartFall(); hold(); return; } // (you only fall if, on screen, there is no ledge under you)
    }
    const fx = Math.max(moEdge(V.y), V.y > MO_BASE - 40 ? 23 * T : 0) - 14; if (V.x > fx) { V.x = fx; if (!V.ground) V.vx = Math.min(0, V.vx); } if (V.x < 1.2 * T) { V.x = 1.2 * T; V.vx = Math.max(0, V.vx); } // the mountain's outline on one side (down on the beach, the sea), the edge of the world on the other
    d.x = V.x; d.y = V.y; d.vx = V.ground ? V.vx : V.vx * .5; d.vy = 0; d.flyH = 0; if (Math.abs(ix) > .15) { d.face = ix > 0 ? 1 : -1; } d.dirX = d.face || 1; d.dirY = 0;
    if (V.ground && V.cur > V.best) { V.best = V.cur; if (V.cur === MO_WIDE[0]) say('Un viejo campamento de escaladores...', '#e8e0c8'); if (V.cur === MO_LAST) say('Huesos de cabra... y una cueva negra en la pared', '#e8c8a8', true); }
    if (V.cur === MO_LAST && V.ground && Math.abs(V.x - MO_MX) < 16) { V.ph = 'enter'; V.et = 0; } // into the cave
  }

  // ---------- the Abominable ----------
  function moSpawnBoss() {
    const V = city.mo, L = BOSS_LV.v2montana || 22, HP = bossPool(L, 70);
    spawnHero('knight', MO_BX, MO_BY); const h = heroes[heroes.length - 1];
    Object.assign(h, { moBoss: true, boss: true, bossName: 'Abominable', barCol: '#a87a4a', barColE: '#e8603a', enrageTag: ' · furioso', r: 24, speed: 0, dmg: bossDmgAt(L), maxHp: HP, hp: HP, face: 1, ai: moBossAI, drawFn: moBossDraw, takenFn: (hh, a) => moTaken(hh, a), onKill: moBossKill });
    h.ab = { ws: 'intro', wt: 0, cd: 1.2, last: '', cr: .9, armN: .3, armF: .3, lenN: 1, lenF: 1, mouth: 0, walk: 0, lean: 0, look: 0, rise: 0, beat: 0, stun: 0, said: {}, combo: false, fur: moFurSet() };
    V.boss = h; return h;
  }
  function moFurSet() { const F = []; for (let i = 0; i < 150; i++) F.push([hash(i, 91) * 2 - 1, hash(i, 92) * 2 - 1, 5 + hash(i, 93) * 7, (hash(i, 94) - .5) * .9, hash(i, 95) < .45 ? 0 : hash(i, 96) < .6 ? 1 : 2]); return F; } // strands of fur: where, how long, which way, which colour
  function moTaken(h, a) { const B = h.ab; if (!B || B.ws === 'intro' || B.ws === 'dying' || B.ws === 'rage') return 0; return B.ws === 'stun' ? a * 1.5 : a; } // (stunned against a wall it takes 50% more)
  function moBossKill(h) { if (!h.moBoss) return false; const B = h.ab, V = city.mo; if (B.ws !== 'dying') { B.ws = 'dying'; B.wt = 0; h.hp = 1; V.ph = 'dying'; V.et = 0; V.rocks = []; V.boulder = null; cine = { t: 0, x: h.x, y: h.y - 40, len: 9999 }; shake = 1.2; moSnd('roar'); } return true; }
  function moPick(h) {
    const B = h.ab, d = dragon, p2 = h.enraged, dist = Math.hypot(d.x - h.x, d.y - h.y);
    let o = ['slam', 'charge', 'throw'].concat(p2 ? ['roar', 'charge', 'slam'] : ['roar']).filter(k => k !== B.last);
    if (dist < 74) o = ['swipe', 'swipe', 'slam'].filter(k => k !== B.last || k === 'swipe'); else if (dist > 250) o = o.filter(k => k !== 'roar');
    const k = o[Math.floor(Math.random() * o.length)]; B.ws = k; B.wt = 0; B.f = 0; B.last = k;
  }
  function moFallRock(V, x, y, warn, big) { const T = TILE; x = Math.max((MO_IN[0] + .6) * T, Math.min((MO_IN[2] + .4) * T, x)); y = Math.max((MO_IN[1] + .8) * T, Math.min((MO_IN[3] + .3) * T, y)); V.rocks.push({ x, y, t: -Math.random() * .25, warn: warn || .95, r: big ? 34 : 26, big: !!big, seed: Math.random() * 9 }); }
  function moBossAI(h, dt) {
    const B = h.ab, V = city.mo, d = dragon, T = TILE, p2 = h.enraged; B.wt += dt; h.vx = h.vy = 0; B.stun = Math.max(0, B.stun - dt);
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist;
    const ease = (v, to, k) => v + (to - v) * Math.min(1, dt * k);
    if (B.ws === 'intro' || B.ws === 'dying') return;
    if (!h.enraged && h.hp < h.maxHp * .5 && B.ws === 'idle') { B.ws = 'rage'; B.wt = 0; B.f = 0; }
    if (dist < h.r + 12 && !d.dead) nudge(d, dx || 1, dy, 160, .1); // you can't walk through it
    let armN = .35, armF = .3, lenN = 1, lenF = 1, cr = 0, mouth = .05, lean = 0;
    if (B.ws === 'idle') { // it knuckle-walks towards you, never quite still
      h.face = dx > 0 ? 1 : -1; const sp = p2 ? 70 : 52; if (dist > 80) { h.vx = ux * sp; h.vy = uy * sp; moveBody(h, dt, h.r); B.walk += dt * sp / 26; if (Math.floor(B.walk / Math.PI) !== B.stepN) { B.stepN = Math.floor(B.walk / Math.PI); moSnd('thud'); shake = Math.max(shake, .12); V.dust.push({ x: h.x + (B.stepN % 2 ? 10 : -10), y: h.y + 12, vx: 0, vy: -8, t: 0, life: .6, r: 6 }); } }
      cr = .25; armN = .35 + Math.sin(B.walk) * .25; armF = .35 - Math.sin(B.walk) * .25; mouth = .06 + Math.max(0, Math.sin(h.t * .9)) * .08;
      B.cd -= dt; if (B.cd <= 0 && !d.dead) moPick(h); }
    else if (B.ws === 'swipe') { // a backhand with one huge arm
      h.face = B.wt < .4 ? (dx > 0 ? 1 : -1) : h.face; const k = B.wt / .45;
      if (B.wt < .45) { armN = -1 + k * -.3; mouth = .3; lean = -.15; } else { const q = Math.min(1, (B.wt - .45) / .16); armN = -1.3 + q * 3; mouth = .6; lean = .2;
        if (!B.f) { B.f = 1; moSnd('whoosh'); if (dist < 78 && dx * h.face > -14) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.05 }); nudge(d, ux, uy, 320, .16); } (city.arcs = city.arcs || []).push({ x: h.x + h.face * 20, y: h.y - 20, ang: h.face > 0 ? 0 : Math.PI, r: 66, w: 1, t: 0, max: .28 }); } }
      if (B.wt > .95) { B.ws = 'idle'; B.cd = p2 ? .6 : .95; } }
    else if (B.ws === 'slam') { // both fists overhead... and down: the cave shakes and rocks come down from the roof
      if (B.wt < .82) { if (B.wt < .5) { h.face = dx > 0 ? 1 : -1; B.tx = h.x + h.face * 40; B.ty = h.y + 6; } const k = Math.min(1, B.wt / .6); armN = armF = .35 + k * 2.6; cr = -.1 * k; mouth = .4 * k; lean = -.25 * k; }
      else { const q = Math.min(1, (B.wt - .82) / .12); armN = armF = 2.95 - q * 2.5; cr = .45 * q; mouth = .8; lean = .35 * q;
        if (!B.f) { B.f = 1; moSnd('thud'); moSnd('rock'); shake = Math.max(shake, 1); if (navigator.vibrate) navigator.vibrate(90); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: B.tx, y: B.ty, t: -k * .1, max: .6, r: 110, col: '200,170,130' }); for (let k = 0; k < 16; k++) { const a = Math.random() * 6.283; V.dust.push({ x: B.tx + Math.cos(a) * 30, y: B.ty + Math.sin(a) * 12, vx: Math.cos(a) * 110, vy: Math.sin(a) * 40 - 10, t: 0, life: .8, r: 6 }); }
          if (Math.hypot(d.x - B.tx, (d.y - B.ty) * 1.2) < 86) { hurtDragon({ x: B.tx, y: B.ty, dmg: h.dmg * 1.3 }); nudge(d, d.x - B.tx || 1, d.y - B.ty, 300, .16); }
          const n = p2 ? 6 : 4; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = i ? 40 + Math.random() * 130 : 0; moFallRock(V, d.x + Math.cos(a) * r, d.y + Math.sin(a) * r * .75); } } }
      if (B.wt > 1.7) { B.ws = 'idle'; B.cd = p2 ? .8 : 1.25; } }
    else if (B.ws === 'charge') { // down on all fours, it scrapes the floor... and bulldozes across the cave
      if (B.wt < .78) { cr = 1; armN = armF = .9; mouth = .5; lean = .3; if (B.wt < .58) { B.ax = ux; B.ay = uy; h.face = ux > 0 ? 1 : -1; } if (Math.random() < .4) V.dust.push({ x: h.x - h.face * 14, y: h.y + 12, vx: -h.face * 50, vy: -14, t: 0, life: .5, r: 4 }); if (!B.f) { B.f = 1; moSnd('growl'); } }
      else { const sp = p2 ? 410 : 360, x0 = h.x, y0 = h.y; h.vx = B.ax * sp; h.vy = B.ay * sp; moveBody(h, dt, h.r); cr = 1; armN = .9 + Math.sin(B.wt * 26) * .8; armF = .9 - Math.sin(B.wt * 26) * .8; mouth = .7; lean = .4; B.walk += dt * 14;
        if (Math.random() < .8) V.dust.push({ x: h.x - B.ax * 20, y: h.y + 12, vx: -B.ax * 60 + (Math.random() - .5) * 40, vy: -16, t: 0, life: .6, r: 5 });
        if (!B.hit && dist < 40) { B.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.4 }); nudge(d, B.ax - B.ay * .6, B.ay + B.ax * .6, 360, .2); }
        const moved = Math.hypot(h.x - x0, h.y - y0); if (moved < sp * dt * .4 && B.wt > .85) { // it slams into the rock: stunned, and the roof comes down
          B.ws = 'stun'; B.wt = 0; B.stun = p2 ? 1.2 : 1.5; moSnd('thud'); moSnd('rock'); shake = Math.max(shake, 1.2); if (navigator.vibrate) navigator.vibrate(120); for (let k = 0; k < 3; k++) moFallRock(V, h.x + (Math.random() - .5) * 160, h.y + (Math.random() - .5) * 120); moFallRock(V, d.x, d.y, 1.1, true); if (!V.saidStun) { V.saidStun = true; say('¡Se estrelló contra la roca! ¡Ahora!', '#ffd34a', true); } }
        else if (B.wt > .78 + 1.5) { B.ws = p2 && Math.random() < .5 ? 'slam' : 'idle'; B.wt = 0; B.f = 0; B.cd = .9; } }
      if (B.ws === 'charge' && B.wt < .78) B.hit = false; }
    else if (B.ws === 'stun') { cr = .6; armN = armF = .1; mouth = .3; lean = .5; if (B.wt > (p2 ? 1.2 : 1.5)) { B.ws = 'idle'; B.cd = .7; } }
    else if (B.ws === 'throw') { // it tears a boulder out of the floor and hurls it at you
      h.face = dx > 0 ? 1 : -1;
      if (B.wt < .5) { cr = .7; armN = armF = .2; mouth = .3; } else if (B.wt < 1) { const k = (B.wt - .5) / .5; cr = .7 - k * .8; armN = armF = .2 + k * 2.7; mouth = .5; lean = -.3 * k; if (!B.f) { B.f = 1; moSnd('rock'); for (let k2 = 0; k2 < 10; k2++) V.dust.push({ x: h.x + h.face * 18, y: h.y + 10, vx: (Math.random() - .5) * 80, vy: -30, t: 0, life: .6, r: 4 }); } }
      else { armN = armF = 2.9 - Math.min(1, (B.wt - 1) / .14) * 2; mouth = .7; lean = .3;
        if (B.f === 1) { B.f = 2; moSnd('whoosh'); const lead = .45, tx = d.x + (d.vx || 0) * lead, ty = d.y + (d.vy || 0) * lead; V.boulder = { x0: h.x + h.face * 10, y0: h.y - 120, x1: Math.max((MO_IN[0] + 1) * T, Math.min((MO_IN[2]) * T, tx)), y1: Math.max((MO_IN[1] + 1.5) * T, Math.min(MO_IN[3] * T, ty)), t: 0, dur: .85, spin: 0 }; } }
      B.hold = B.wt > .5 && B.wt < 1.02; if (B.wt > 1.5) { B.ws = 'idle'; B.cd = p2 ? .8 : 1.2; } }
    else if (B.ws === 'roar') { // a roar that shoves you back and shakes rocks loose
      h.face = dx > 0 ? 1 : -1; if (B.wt < .45) { mouth = .3; lean = -.2; cr = .2; } else { mouth = 1; lean = -.35; armN = armF = .75;
        if (!B.f) { B.f = 1; moSnd('roar'); shake = Math.max(shake, .8); for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: h.x + h.face * 20, y: h.y - 60, t: -k * .12, max: .8, r: 220, col: '230,210,180' }); if (dist < 180) { nudge(d, ux, uy, 340, .3); hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .35 }); } for (let i = 0; i < (p2 ? 4 : 2); i++) moFallRock(V, d.x + (Math.random() - .5) * 200, d.y + (Math.random() - .5) * 140); } }
      if (B.wt > 1.6) { B.ws = 'idle'; B.cd = p2 ? .7 : 1.1; } }
    else if (B.ws === 'rage') { // half its life gone: it beats its chest and roars, and from now on it is faster
      h.face = dx > 0 ? 1 : -1; cr = -.05; lean = -.2; const beat = Math.floor(B.wt / .22);
      if (B.wt < 1.5) { armN = 2.2 + (beat % 2 ? .4 : 0); armF = 2.2 + (beat % 2 ? 0 : .4); lenN = lenF = .62; mouth = .5; if (beat !== B.beatN) { B.beatN = beat; moSnd('beat'); shake = Math.max(shake, .3); } if (!B.f) { B.f = 1; say('🦍 ¡El Abominable se golpea el pecho!', '#ffb07a', true); } }
      else { armN = armF = .8; mouth = 1; lean = -.4; if (B.f === 1) { B.f = 2; h.enraged = true; moSnd('roar'); shake = 1.4; for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y - 60, t: -k * .12, max: .9, r: 260, col: '255,170,120' }); for (let i = 0; i < 5; i++) moFallRock(V, d.x + (Math.random() - .5) * 240, d.y + (Math.random() - .5) * 160); say('¡El Abominable se enfurece!', '#ff8a5a', true); } }
      if (B.wt > 2.8) { B.ws = 'idle'; B.cd = .6; } }
    B.cr = ease(B.cr, cr, 8); B.armN = ease(B.armN, armN, B.ws === 'swipe' || B.ws === 'slam' ? 22 : 10); B.armF = ease(B.armF, armF, B.ws === 'slam' ? 22 : 10); B.lenN = ease(B.lenN, lenN, 10); B.lenF = ease(B.lenF, lenF, 10); B.mouth = ease(B.mouth, mouth, 10); B.lean = ease(B.lean, lean, 8);
  }

  // ---------- the cave: rocks from the roof, the boulder ----------
  function moCaveUpdate(V, dt) {
    const d = dragon, B = V.boss;
    for (let i = V.rocks.length - 1; i >= 0; i--) { const r = V.rocks[i]; r.t += dt; if (r.t < r.warn) continue; if (!r.hit) { r.hit = true; moSnd('rock'); shake = Math.max(shake, r.big ? .6 : .3); for (let k = 0; k < (r.big ? 14 : 8); k++) V.dust.push({ x: r.x + (Math.random() - .5) * r.r, y: r.y, vx: (Math.random() - .5) * 120, vy: -20 - Math.random() * 40, t: 0, life: .7, r: 4 }); if (Math.hypot(d.x - r.x, (d.y - r.y) * 1.2) < r.r + 6 && B) hurtDragon({ x: r.x, y: r.y - 10, dmg: B.dmg * (r.big ? .9 : .55) }); V.rubble.push({ x: r.x, y: r.y, s: r.big ? 1.3 : .8, seed: r.seed, t: 0 }); if (V.rubble.length > 24) V.rubble.shift(); }
      if (r.t > r.warn + .3) V.rocks.splice(i, 1); }
    for (const R of V.rubble) R.t += dt;
    if (V.boulder) { const O = V.boulder; O.t += dt; O.spin += dt * 9; if (O.t >= O.dur) { moSnd('thud'); moSnd('rock'); shake = Math.max(shake, .7); for (let k = 0; k < 12; k++) sparks.push({ x: O.x1, y: O.y1 - 6, vx: (Math.random() - .5) * 260, vy: -60 - Math.random() * 120, life: 0, max: .6, col: [130, 120, 108] }); for (let k = 0; k < 10; k++) V.dust.push({ x: O.x1 + (Math.random() - .5) * 40, y: O.y1, vx: (Math.random() - .5) * 140, vy: -20, t: 0, life: .7, r: 6 }); if (Math.hypot(d.x - O.x1, (d.y - O.y1) * 1.2) < 54 && B) { hurtDragon({ x: O.x1, y: O.y1 - 10, dmg: B.dmg * 1.2 }); nudge(d, d.x - O.x1 || 1, d.y - O.y1, 260, .15); } V.rubble.push({ x: O.x1, y: O.y1, s: 1.6, seed: 3, t: 0 }); V.boulder = null; } }
  }
  function moIntro(V, dt) { // eyes in the dark, a growl... it gets up, comes into the light, beats its chest and roars
    V.et += dt; const t = V.et, d = dragon, T = TILE, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .85; d.vy *= .85; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    cine.x += (MO_BX - cine.x) * Math.min(1, dt * 1.2); cine.y += (MO_BY + 30 - cine.y) * Math.min(1, dt * 1.2);
    at('seal', .05, () => { V.sealed = .001; for (let x = MO_MOUTH[0]; x <= MO_MOUTH[1]; x++) grid[MO_CAVE][x] = 1; moSnd('rock'); shake = .9; say('¡La entrada se derrumba a tu espalda!', '#e8c8a8', true); });
    at('quiet', 1.6, () => say('Huele a pelo mojado y a huesos...', '#e8d8c0', true));
    if (t > 2.4) V.eyes = Math.min(1, (t - 2.4) / .6);
    at('growl', 3.1, () => { moSnd('growl'); shake = Math.max(shake, .3); say('Algo respira en la oscuridad...', '#e8d8c0', true); });
    at('spawn', 4.2, () => { const h = moSpawnBoss(); h.ab.rise = 0; });
    const B = V.boss;
    if (B && t > 4.2) { const A = B.ab, k = Math.min(1, (t - 4.2) / 1.8); A.rise = k; A.cr = .9 - k * .9; A.armN = A.armF = .3; V.eyes = Math.max(0, 1 - k * 1.5); B.face = d.x > B.x ? 1 : -1; if (k < 1 && Math.random() < .3) V.dust.push({ x: B.x + (Math.random() - .5) * 60, y: B.y + 10, vx: (Math.random() - .5) * 40, vy: -20, t: 0, life: .8, r: 5 }); }
    for (const [k, tm] of [['s1', 6.4], ['s2', 7.1]]) at(k, tm, () => { if (!B) return; B.y += 16; moSnd('thud'); shake = Math.max(shake, .5); for (let q = 0; q < 8; q++) V.dust.push({ x: B.x + (Math.random() - .5) * 50, y: B.y + 12, vx: (Math.random() - .5) * 90, vy: -16, t: 0, life: .7, r: 5 }); });
    if (B && t > 7.6 && t < 9.2) { const A = B.ab, beat = Math.floor((t - 7.6) / .22); A.armN = 2.2 + (beat % 2 ? .4 : 0); A.armF = 2.2 + (beat % 2 ? 0 : .4); A.lenN = A.lenF = .62; A.mouth = .5; if (beat !== A.beatN) { A.beatN = beat; moSnd('beat'); shake = Math.max(shake, .35); } }
    at('roar', 9.2, () => { const A = B.ab; A.armN = A.armF = .8; A.lenN = A.lenF = 1; A.mouth = 1; A.lean = -.4; moSnd('roar'); shake = 1.8; if (navigator.vibrate) navigator.vibrate([120, 60, 260]); V.card = 0; for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: B.x, y: B.y - 70, t: -k * .15, max: 1.1, r: 320, col: '230,210,180' }); for (let i = 0; i < 6; i++) moFallRock(V, (5 + Math.random() * 13) * T, (8 + Math.random() * 12) * T, 1.2); });
    if (B && t > 9.2 && t < 11) shake = Math.max(shake, .3);
    if (V.card >= 0) V.card += dt;
    at('fight', 12.4, () => { V.ph = 'fight'; cine = null; const A = B.ab; A.ws = 'idle'; A.cd = 1; A.mouth = .1; A.lean = 0; V.card = -1; say('¡Derrota al Abominable!', '#ffcf6b', true); });
  }
  function moDying(V, dt) {
    V.et += dt; const t = V.et, B = V.boss, d = dragon; if (!B) return; const A = B.ab; B.hurtFlash = 0; d.vx *= .9; d.vy *= .9; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    if (t < 1.4) { A.mouth = 1; A.armN = A.armF = 1.2 + Math.sin(t * 10) * .3; A.lean = -.3; A.cr = .1; shake = Math.max(shake, .4); if (!V.once.cry) { V.once.cry = true; say('El Abominable ruge por última vez...', '#e8d8c0', true); } }
    else if (t < 3) { const k = (t - 1.4) / 1.6; A.cr = .1 + k * .9; A.lean = k * .8; A.mouth = .4 * (1 - k); A.armN = A.armF = .2; A.down = Math.max(0, (k - .5) * 2); if (!V.once.knee) { V.once.knee = true; moSnd('thud'); shake = .6; } }
    else if (!V.once.fall) { V.once.fall = true; A.down = 1; moSnd('thud'); moSnd('rock'); shake = 1.2; for (let k = 0; k < 24; k++) V.dust.push({ x: B.x + (Math.random() - .5) * 120, y: B.y + 10, vx: (Math.random() - .5) * 160, vy: -20, t: 0, life: 1, r: 7 }); }
    else if (t > 4.4 && !V.once.gone) { V.once.gone = true; B.state = 'dead'; B.deadT = 0; B.hp = 0; B.moLay = true; cine = null; V.ph = 'won'; V.backT = 7; city.won = true; gold += 90; say('¡Venciste al Abominable! La montaña queda en silencio. +90 oro', '#ffd34a', true); }
  }

  // ---------- update ----------
  function moUpdate(dt) {
    const V = city && city.mo; if (!V) return; const d = dragon, T = TILE; V.t += dt;
    if (V.ph === 'climb') moClimbUpdate(V, dt);
    else if (V.ph === 'enter') { V.et += dt; V.y -= 10 * dt; d.x = V.x; d.y = V.y; d.vx = 0; d.vy = 0; fireHeld = false; // you walk into the dark... and the cave is seen from above
      if (V.et > .9) { d.x = 11.5 * T; d.y = 20.4 * T; d.vx = d.vy = 0; d.face = 1; d.dirX = 0; d.dirY = -1; V.ph = 'cave'; V.fade = 1; camF = null; say('Entras en la cueva: recuperas todos tus ataques', '#9ae8a8', true); } }
    else if (V.ph === 'cave') { if (!cine && !d.dead && d.y < 17.5 * T) { V.ph = 'intro'; V.et = 0; V.once = {}; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; } }
    V.fade = Math.max(0, V.fade - dt * 1.3);
    if (V.ph === 'intro') moIntro(V, dt);
    if (V.ph === 'dying') moDying(V, dt);
    if (V.ph === 'fight' || V.ph === 'dying' || V.ph === 'intro') moCaveUpdate(V, dt);
    if (V.ph === 'won') { V.backT -= dt; if (V.backT <= 0 && !trans) travel('dungeon'); }
    if (V.sealed > 0) V.sealed = Math.min(1, V.sealed + dt * 2);
    const side = V.ph === 'climb' || V.ph === 'enter';
    if (V.drip > 0 && side) { V.drip -= dt; if (Math.random() < V.drip * .35) sparks.push({ x: d.x + (Math.random() - .5) * 18, y: d.y - 4, vx: (Math.random() - .5) * 20, vy: 30, life: 0, max: .45, col: [140, 210, 240] }); } // you come out of the sea dripping
    for (let i = V.dust.length - 1; i >= 0; i--) { const p = V.dust[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; if (p.t > p.life) V.dust.splice(i, 1); } if (V.dust.length > 180) V.dust.splice(0, V.dust.length - 180);
    for (let i = V.pebbles.length - 1; i >= 0; i--) { const p = V.pebbles[i]; p.t += dt; p.vy += MO_G * dt; p.x += (p.vx || 0) * dt; p.y += p.vy * dt; if (p.t > 1.6) V.pebbles.splice(i, 1); }
    if (side && Math.random() < dt * .7) V.pebbles.push({ x: d.x + (Math.random() - .5) * 300, y: d.y - 280, vx: (Math.random() - .5) * 20, vy: 0, t: 0 }); // little stones trickle down the slope
    // the wind: up high, now and then, a gust leans on you
    if (V.ph === 'climb' && V.best >= 14) { V.gustT -= dt; if (!V.gust && V.gustT <= 0) { V.gust = { t: 0, dir: Math.random() < .5 ? -1 : 1 }; moSnd('whoosh'); if (!V.saidGust) { V.saidGust = true; say('💨 ¡Viento! Cuidado con los bordes', '#d8e8f0'); } } }
    if (V.gust) { V.gust.t += dt; if (Math.random() < (V.gust.t > .9 ? .9 : .35)) V.streaks.push({ x: d.x - V.gust.dir * (230 + Math.random() * 60), y: d.y - 150 + Math.random() * 260, t: 0, dir: V.gust.dir, len: 30 + Math.random() * 50 }); if (V.gust.t > 2.4) { V.gust = null; V.gustT = 7 + Math.random() * 5; } }
    for (let i = V.streaks.length - 1; i >= 0; i--) { const s = V.streaks[i]; s.t += dt; s.x += s.dir * 420 * dt; if (s.t > .9) V.streaks.splice(i, 1); }
    for (const b of V.birds) b.a += b.sp * dt;
    if (d.hidden && !V.fall && V.ph !== 'lost') d.hidden = false;
  }

  // ---------- drawing: the climb, from the side ----------
  function moSideDraw(V, v, time) {
    const T = TILE, k = moAlt(v.y + v.h / 2), hy = v.y + v.h * .52, d = dragon;
    // the sky, paler towards the horizon, colder the higher you are
    const sg = ctx.createLinearGradient(0, v.y, 0, hy); sg.addColorStop(0, moRgb(moMix([[0, [96, 150, 200]], [1, [120, 160, 205]]], k))); sg.addColorStop(1, '#efe6d0'); ctx.fillStyle = sg; ctx.fillRect(v.x - 2, v.y - 2, v.w + 4, hy - v.y + 4);
    { const sx = v.x + v.w * .2, sy = v.y + v.h * .14, g = ctx.createRadialGradient(sx, sy, 4, sx, sy, 110); g.addColorStop(0, 'rgba(255,250,225,.95)'); g.addColorStop(.12, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 110, sy - 110, 220, 220); } // the sun
    for (let i = 0; i < 5; i++) { const x = v.x + ((i * 157 + time * (6 + i * 2) - v.x * .1) % (v.w + 260) + v.w + 260) % (v.w + 260) - 130, y = v.y + v.h * (.08 + i * .08) + Math.sin(i * 3) * 10; ctx.fillStyle = `rgba(255,255,255,${.5 - i * .06})`; for (let s = 0; s < 4; s++) { ctx.beginPath(); ctx.ellipse(x + s * 22 - 30, y - (s % 2) * 6, 26 - s * 2, 10 + (s % 2) * 4, 0, 0, Math.PI * 2); ctx.fill(); } } // clouds drifting by
    // the sea far below: it reaches the horizon; low islands, a ship, the sun's glitter on the water
    const og = ctx.createLinearGradient(0, hy, 0, v.y + v.h); og.addColorStop(0, '#9cbccc'); og.addColorStop(.15, '#5a90aa'); og.addColorStop(1, '#1e5a7a'); ctx.fillStyle = og; ctx.fillRect(v.x - 2, hy, v.w + 4, v.y + v.h - hy + 2);
    ctx.fillStyle = 'rgba(70,96,110,.6)'; for (const [ox, w, h] of [[.08, 70, 8], [.55, 40, 5], [.8, 110, 10]]) { const x = v.x + ((ox * 900 - v.x * .05) % (v.w + 200) + v.w + 200) % (v.w + 200) - 100; ctx.beginPath(); ctx.moveTo(x - w / 2, hy + 1); ctx.quadraticCurveTo(x - w * .1, hy - h, x + w / 2, hy + 1); ctx.fill(); } // distant islands
    { const x = v.x + ((time * 3 + 200 - v.x * .05) % (v.w + 100) + v.w + 100) % (v.w + 100) - 50; ctx.fillStyle = '#3a3a3e'; ctx.beginPath(); ctx.moveTo(x - 6, hy - 1); ctx.lineTo(x + 6, hy - 1); ctx.lineTo(x + 4, hy + 1); ctx.lineTo(x - 4, hy + 1); ctx.fill(); ctx.fillStyle = '#e8e4d8'; ctx.beginPath(); ctx.moveTo(x - 1, hy - 2); ctx.lineTo(x - 1, hy - 10); ctx.lineTo(x - 5, hy - 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + 1, hy - 2); ctx.lineTo(x + 1, hy - 8); ctx.lineTo(x + 4, hy - 2); ctx.fill(); } // a far sail
    ctx.strokeStyle = 'rgba(230,245,250,.28)'; ctx.lineWidth = 1; for (let i = 0; i < 14; i++) { const q = ((i / 14 + v.y * .00012) % 1 + 1) % 1, y = hy + 3 + (v.y + v.h - hy) * q * q, ln = 8 + q * 40; for (let s = 0; s < 4; s++) { const x = v.x + ((s * 131 + i * 53 + time * (4 + q * 10)) % v.w); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ln, y); ctx.stroke(); } } // the swell, finer far away
    { const sx = v.x + v.w * .2, g = ctx.createLinearGradient(0, hy, 0, v.y + v.h); g.addColorStop(0, 'rgba(255,245,210,.5)'); g.addColorStop(1, 'rgba(255,245,210,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - 4, hy); ctx.lineTo(sx + 4, hy); ctx.lineTo(sx + 60, v.y + v.h); ctx.lineTo(sx - 60, v.y + v.h); ctx.fill(); } // the sun's path on the water
    { ctx.fillStyle = 'rgba(176,160,140,.7)'; ctx.beginPath(); ctx.moveTo(v.x - 2, hy + 2); for (let x = v.x - 2; x <= v.x + v.w + 4; x += 8) { const wx = x + v.x * .08; ctx.lineTo(x, hy - 16 - moNoise(wx / 70, 1) * 34 - moNoise(wx / 23, 5) * 10); } ctx.lineTo(v.x + v.w + 4, hy + 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(120,108,96,.35)'; ctx.beginPath(); ctx.moveTo(v.x - 2, hy + 2); for (let x = v.x - 2; x <= v.x + v.w + 4; x += 8) { const wx = x + v.x * .08; ctx.lineTo(x, hy - 6 - moNoise(wx / 40 + 9, 2) * 18); } ctx.lineTo(v.x + v.w + 4, hy + 2); ctx.closePath(); ctx.fill(); } // far hills along the coast, pale with distance
    const hz = ctx.createLinearGradient(0, hy - 30, 0, hy + 30); hz.addColorStop(0, 'rgba(240,236,224,0)'); hz.addColorStop(.5, 'rgba(240,236,224,.55)'); hz.addColorStop(1, 'rgba(240,236,224,0)'); ctx.fillStyle = hz; ctx.fillRect(v.x, hy - 30, v.w, 60); // haze on the horizon
    if (k > .3) for (let i = 0; i < 6; i++) { const x = v.x + ((i * 191 + time * 5 - v.x * .3) % (v.w + 300) + v.w + 300) % (v.w + 300) - 150, y = hy + 30 + i * 26 + Math.sin(i) * 12; ctx.fillStyle = `rgba(250,250,250,${Math.min(.7, (k - .3) * 1.1)})`; for (let s = 0; s < 5; s++) { ctx.beginPath(); ctx.ellipse(x + s * 26 - 52, y - (s % 2) * 7, 34, 13, 0, 0, Math.PI * 2); ctx.fill(); } } // up here the clouds are below you
    // the near sea at the foot of the wall: you came out of it
    if (v.y + v.h > MO_BASE - 40) { const wy = MO_BASE - 3, x0 = Math.max(v.x - 2, 18.5 * T); const wg = ctx.createLinearGradient(0, wy, 0, wy + 60); wg.addColorStop(0, 'rgba(60,150,175,.95)'); wg.addColorStop(1, 'rgba(20,80,110,1)'); ctx.fillStyle = wg; ctx.fillRect(x0, wy, Math.max(0, v.x + v.w + 2 - x0), v.y + v.h - wy + 4); }
    // the mountain and its ledges
    moRockDraw(v); { const sx = Math.max(0, Math.floor(v.x)), sy = Math.max(0, Math.floor(v.y)), sw = Math.min(moSideCv.width - sx, Math.ceil(v.w) + 2), sh = Math.min(moSideCv.height - sy, Math.ceil(v.h) + 2); if (sw > 0 && sh > 0) ctx.drawImage(moSideCv, sx, sy, sw, sh, sx, sy, sw, sh); }
    // the trickle of water down the gully, and its spray on the shelf
    { const y0 = MO_ST.y - 10 * T, y1 = MO_ST.y; if (v.y < y1 + 20 && v.y + v.h > y0) { ctx.save(); ctx.strokeStyle = 'rgba(225,245,255,.6)'; ctx.lineWidth = 1.4; for (let s = 0; s < 5; s++) { const off = (time * 200 + s * 37) % 46; ctx.beginPath(); for (let y = y0 - 46 + off; y < y1 - 6; y += 46) { const yy = Math.max(y0, y), y2 = Math.min(y1 - 6, yy + 20); ctx.moveTo(moStream(yy) - 4 + s * 2, yy); ctx.lineTo(moStream(y2) - 4 + s * 2, y2); } ctx.stroke(); } ctx.restore();
      for (let s = 0; s < 3; s++) { const q = (time * .8 + s / 3) % 1; ctx.fillStyle = `rgba(235,248,255,${.35 * (1 - q)})`; ctx.beginPath(); ctx.arc(moStream(y1) + (s - 1) * 6, y1 - 6 - q * 10, 3 + q * 7, 0, Math.PI * 2); ctx.fill(); } } }
    // prayer flags on the cairn's ledge
    { const L = MO_SL[MO_WIDE[2] || MO_WIDE[0]]; if (Math.abs(L.y - (v.y + v.h / 2)) < v.h) { const ax = L.x0 + 71, ay = L.y - 40, bx = L.x0 + 151, by = L.y - 44; ctx.strokeStyle = 'rgba(60,50,40,.85)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2, ay + 14, bx, by); ctx.stroke(); const cols = ['#3a6ad8', '#f0f0f0', '#d83a3a', '#3aa85a', '#f0c83a']; for (let s = 1; s < 12; s++) { const q = s / 12, x = ax + (bx - ax) * q, y = ay + (by - ay) * q + Math.sin(q * Math.PI) * 7, fl = Math.sin(time * 7 + s) * 2.4; ctx.fillStyle = cols[s % 5]; ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x + 3, y); ctx.lineTo(x + 3 + fl, y + 9); ctx.lineTo(x - 3 + fl, y + 9); ctx.fill(); } } }
    // a red arrow warns where a goat will charge
    for (const g of heroes) if (g.moGoat && g.gs === 'aim' && g.state !== 'dead') { const q = Math.min(1, g.wt / .72), [a, b] = moSpan(g.gL, 10), ex = g.dir > 0 ? b : a; ctx.strokeStyle = `rgba(255,80,60,${.25 + q * .5})`; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(g.x, g.y + 8); ctx.lineTo(ex, g.y + 8); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = `rgba(255,80,60,${.3 + q * .5})`; ctx.beginPath(); ctx.moveTo(ex + g.dir * 8, g.y + 8); ctx.lineTo(ex - g.dir * 2, g.y + 2); ctx.lineTo(ex - g.dir * 2, g.y + 14); ctx.fill(); }
  }
  function moGround(time) {
    const V = city && city.mo; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: MO_C * T, h: MO_R * T };
    if (V.ph === 'climb' || V.ph === 'enter' || (V.ph === 'lost' && V.lives <= 0 && dragon.y > 24 * T)) { if (moSideCv) moSideDraw(V, v, time); return; }
    { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const [sx, sy] = MO_SHAFT, g = ctx.createRadialGradient(sx, sy, 6, sx, sy, 80); g.addColorStop(0, 'rgba(255,240,200,.2)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(sx, sy, 90, 56, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } // a pool of daylight on the floor, from a crack in the roof
    if (V.sealed > 0) { const k = V.sealed, x0 = MO_MOUTH[0] * T, x1 = (MO_MOUTH[1] + 1) * T, y = MO_CAVE * T; for (let i = 0; i < 16; i++) { const x = x0 - 8 + hash(i, 101) * (x1 - x0 + 16), yy = y - 4 + hash(i, 102) * 34 - (1 - k) * 60, s = 9 + hash(i, 103) * 12; ctx.fillStyle = i % 3 ? '#5a544c' : '#6e6860'; ctx.beginPath(); for (let a = 0; a < 6.283; a += .9) ctx.lineTo(x + Math.cos(a) * s * (.8 + hash(i, a * 7) * .3), yy + Math.sin(a) * s * .7); ctx.fill(); } } // the fallen rocks that sealed the way out
    for (const R of V.rubble) { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(R.x, R.y + 4, 18 * R.s, 6 * R.s, 0, 0, Math.PI * 2); ctx.fill(); for (let k = 0; k < 4; k++) { const ox = (hash(k, R.seed * 9) - .5) * 26 * R.s, oy = (hash(R.seed * 7, k) - .5) * 10 * R.s, s = (5 + hash(k, R.seed) * 5) * R.s; ctx.fillStyle = k % 2 ? '#6a645c' : '#5a544c'; ctx.beginPath(); ctx.ellipse(R.x + ox, R.y + oy - s * .4, s, s * .7, 0, 0, Math.PI * 2); ctx.fill(); } }
    for (const r of V.rocks) { if (r.t < 0 || r.t >= r.warn) continue; const k = r.t / r.warn; ctx.fillStyle = `rgba(0,0,0,${.15 + k * .35})`; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r * (.4 + k * .6), r.r * .45 * (.4 + k * .6), 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,90,60,${.3 + k * .5})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * .45, 0, 0, Math.PI * 2); ctx.stroke(); } // the shadow of a rock about to fall, growing
    if (V.boulder) { const O = V.boulder, k = O.t / O.dur; ctx.strokeStyle = `rgba(255,90,60,${.35 + k * .5})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(O.x1, O.y1, 54, 24, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = `rgba(0,0,0,${.15 + k * .3})`; ctx.beginPath(); ctx.ellipse(O.x0 + (O.x1 - O.x0) * k, O.y0 + 120 + (O.y1 - O.y0 - 120) * k, 24 * (.5 + k * .5), 9 * (.5 + k * .5), 0, 0, Math.PI * 2); ctx.fill(); }
    const B = V.boss; if (B && B.state !== 'dead') { const A = B.ab; if (A.ws === 'slam' && A.wt < .82 && A.tx !== undefined) { const k = A.wt / .82; ctx.strokeStyle = `rgba(255,80,60,${.3 + k * .5})`; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(A.tx, A.ty, 86, 72, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = `rgba(255,60,40,${k * .14})`; ctx.fill(); }
      if (A.ws === 'charge' && A.wt < .78 && A.ax !== undefined) { const k = A.wt / .78; ctx.strokeStyle = `rgba(255,80,60,${.25 + k * .5})`; ctx.lineWidth = 34; ctx.globalAlpha = .35; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x + A.ax * 520, B.y + A.ay * 520); ctx.stroke(); ctx.globalAlpha = 1; }
      if (A.ws === 'swipe' && A.wt < .45) { ctx.strokeStyle = `rgba(255,80,60,${.3 + A.wt})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(B.x, B.y, 78, B.face > 0 ? -1.2 : Math.PI - 1.2, B.face > 0 ? 1.2 : Math.PI + 1.2); ctx.stroke(); } }
    if (B && B.moLay) { B.moLayDraw = true; moBossDraw(B, time); B.moLayDraw = false; } // (once dead it stays lying on the floor)
  }
  function moWorld(time) {
    const V = city && city.mo; if (!V) return; const T = TILE, v = view || { x: 0, y: 0, w: MO_C * T, h: MO_R * T }, d = dragon;
    for (const p of V.dust) { const k = p.t / p.life; ctx.fillStyle = `rgba(${p.y > MO_BASE - 20 ? '210,190,150' : '150,136,118'},${.45 * (1 - k)})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + k), 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#6a645c'; for (const p of V.pebbles) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.t * 9); ctx.fillRect(-1.6, -1.4, 3.2, 2.8); ctx.restore(); }
    if (V.ph === 'climb' || V.ph === 'enter' || (V.ph === 'lost' && dragon.y > 24 * T)) {
      if (V.fall) { const Fa = V.fall, k = Math.min(1, Fa.t / .95), fd = Object.assign({}, dragon, { hidden: false, x: Fa.x, y: Fa.y, capK: 1, capA: (Fa.vx < 0 ? -1 : 1) * (.4 + Math.sin(Fa.t * 20) * .1), flyH: 0, inv: 0, firing: false }); ctx.save(); ctx.globalAlpha = 1 - Math.max(0, (k - .7) / .3); drawDragon(fd); ctx.restore(); } // you, sliding down the rock
      if (V.daze > 0) moStars(d.x, d.y - 30, time);
      if (v.y + v.h > MO_BASE - 40) { const wy = MO_BASE - 4, xa = 18.4 * T, xb = v.x + v.w + 4; ctx.fillStyle = 'rgba(70,160,185,.55)'; ctx.beginPath(); ctx.moveTo(xb, wy + 40); ctx.lineTo(xa, wy + 40); for (let x = xa; x <= xb; x += 6) ctx.lineTo(x, wy + Math.sin(x * .08 + time * 3) * 2.4 + (x < 19.4 * T ? (19.4 * T - x) * .03 : 0)); ctx.lineTo(xb, wy + 40); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.6; ctx.beginPath(); for (let x = xa; x <= xb; x += 6) ctx.lineTo(x, wy + Math.sin(x * .08 + time * 3) * 2.4); ctx.stroke(); const q = (time * .4) % 1; ctx.strokeStyle = `rgba(255,255,255,${.7 * Math.sin(q * Math.PI)})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(19.6 * T - q * 34, wy - 1); ctx.lineTo(18.6 * T - q * 34, wy + 1); ctx.stroke(); } // the shallows in front of you, and the foam running up the sand
      for (const b of V.birds) { const x = b.cx + Math.cos(b.a) * b.r, y = b.cy + Math.sin(b.a) * b.r * .35; if (y < v.y - 60 || y > v.y + v.h + 60) continue; const fl = Math.sin(time * 2.2 + b.a * 3) * 4, fc = Math.cos(b.a) > 0 ? 1 : -1; ctx.save(); ctx.translate(x, y); ctx.scale(-fc, 1); ctx.fillStyle = '#3a2a1c'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-4, -3, 10, -1); ctx.lineTo(13, 1); ctx.lineTo(9, 2); ctx.quadraticCurveTo(-4, 4, -12, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(-2, -1); ctx.quadraticCurveTo(-8, -10 + fl, -20, -12 + fl * 1.4); ctx.lineTo(-8, 0); ctx.fill(); ctx.fillStyle = '#e8b040'; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(16, 1.4); ctx.lineTo(12, 2); ctx.fill(); ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.arc(10, -.4, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } // golden eagles gliding along the wall
      ctx.strokeStyle = 'rgba(240,248,255,.6)'; ctx.lineWidth = 1.4; for (const s of V.streaks) { ctx.globalAlpha = Math.sin(s.t / .9 * Math.PI); ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(s.x - s.dir * s.len * .5, s.y - 4, s.x - s.dir * s.len, s.y + 2); ctx.stroke(); } ctx.globalAlpha = 1; // the wind
      const k = moAlt(v.y + v.h / 2); if (k > .35) { ctx.fillStyle = `rgba(240,244,248,${(k - .35) * .16})`; for (let i = 0; i < 4; i++) { const y = v.y + ((i * 233 + time * 7) % (v.h + 120)) - 60, x = v.x + ((i * 157 + time * (14 + i * 4)) % (v.w + 300)) - 150; ctx.beginPath(); ctx.ellipse(x, y, 100 + i * 20, 18 + i * 3, 0, 0, Math.PI * 2); ctx.fill(); } } // mist drifting past you
      return;
    }
    // the cave: the boulder in the air, falling rocks, dust in the light, eyes in the dark
    for (const r of V.rocks) { if (r.t < r.warn - .32 || r.t >= r.warn) continue; const q = (r.warn - r.t) / .32, y = r.y - q * 260; ctx.save(); ctx.translate(r.x, y); ctx.rotate(r.seed + r.t * 6); const s = r.big ? 1.5 : 1; ctx.fillStyle = '#6a645c'; ctx.beginPath(); for (let a = 0; a < 6.283; a += .8) ctx.lineTo(Math.cos(a) * (9 + hash(a * 5, r.seed) * 4) * s, Math.sin(a) * (8 + hash(r.seed, a * 3) * 4) * s); ctx.fill(); ctx.fillStyle = '#8a847a'; ctx.beginPath(); ctx.arc(-3 * s, -3 * s, 3.4 * s, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    if (V.boulder) { const O = V.boulder, k = O.t / O.dur, x = O.x0 + (O.x1 - O.x0) * k, y = O.y0 + (O.y1 - O.y0) * k - Math.sin(k * Math.PI) * 90; moRock(x, y, 1.7, O.spin); }
    const B = V.boss; if (B && B.ab && B.ab.hold && B.state !== 'dead') { const A = B.ab, k = Math.min(1, (A.wt - .5) / .3); moRock(B.x + B.face * 6, B.y - 70 - k * 60, .6 + k * 1.1, 0); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,245,220,.5)'; for (const m of V.motes) { const y = ((m.y - time * 8) % 150 + 150) % 150; ctx.fillRect(m.x + Math.sin(time * .6 + m.ph) * 8, MO_SHAFT[1] - 120 + y, 1.3, 1.3); } ctx.restore(); // dust motes in the light
    if (V.eyes > 0) { const a = V.eyes * (.7 + .3 * Math.sin(time * 3)), blink = Math.sin(time * 1.3) > .97 ? .15 : 1; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const ex of [-9, 9]) { const g2 = ctx.createRadialGradient(MO_BX + ex, MO_BY - 50, 0, MO_BX + ex, MO_BY - 50, 16); g2.addColorStop(0, `rgba(255,190,70,${a})`); g2.addColorStop(1, 'rgba(255,120,20,0)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(MO_BX + ex, MO_BY - 50, 16, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = `rgba(255,240,180,${a})`; ctx.beginPath(); ctx.ellipse(MO_BX + ex, MO_BY - 50, 3.4, 2 * blink, 0, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
  }
  function moRock(x, y, s, spin) { ctx.fillStyle = 'rgba(0,0,0,.0)'; ctx.save(); ctx.translate(x, y); ctx.rotate(spin); ctx.fillStyle = '#6a645c'; ctx.beginPath(); for (let a = 0; a < 6.283; a += .6) ctx.lineTo(Math.cos(a) * (13 + hash(a * 9, 3) * 4) * s, Math.sin(a) * (11 + hash(3, a * 7) * 4) * s); ctx.fill(); ctx.fillStyle = '#8a847a'; ctx.beginPath(); ctx.ellipse(-4 * s, -4 * s, 6 * s, 4 * s, -.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-6 * s, 2 * s); ctx.lineTo(4 * s, 4 * s); ctx.stroke(); ctx.restore(); }

  // the Abominable: a huge mountain ape, shaggy brown fur, long arms that reach the floor, a leathery face with a heavy brow, small amber eyes and big fangs
  function moShag(cx, cy, rx, ry, rot, n, amp, seed, t) { // a shaggy oval: its outline is all tufts of fur that sway a little
    ctx.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, out = i % 2 ? 1 + amp * (.6 + hash(i, seed) * .8) : 1, sw = i % 2 ? Math.sin(t * 2 + i) * amp * .15 : 0, x = Math.cos(a + sw) * rx * out, y = Math.sin(a + sw) * ry * out + (i % 2 && Math.sin(a) > 0 ? amp * ry * .25 : 0), c = Math.cos(rot), s = Math.sin(rot); ctx.lineTo(cx + x * c - y * s, cy + x * s + y * c); } ctx.closePath();
  }
  function moStrandsDraw(F, cx, cy, rx, ry, rot, cols, t, sw) { // strands of fur inside a part, batched by colour
    const c = Math.cos(rot), s = Math.sin(rot);
    for (let ci = 0; ci < 3; ci++) { ctx.strokeStyle = cols[ci]; ctx.lineWidth = 1.3; ctx.beginPath(); for (const [u, v, len, ang, cc] of F) { if (cc !== ci || u * u + v * v > .8) continue; const x = cx + (u * rx) * c - (v * ry) * s, y = cy + (u * rx) * s + (v * ry) * c, a = Math.PI / 2 + ang + rot * .5 + Math.sin(t * 2 + u * 4) * sw; ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * len * .5 + 1.5, y + Math.sin(a) * len * .5, x + Math.cos(a) * len, y + Math.sin(a) * len); } ctx.stroke(); }
  }
  function moLimb(x0, y0, x1, y1, w0, w1, seed, t) { // a long shaggy limb: fur hangs down off both sides
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, N = 7, A = [], Bk = [];
    for (let i = 0; i <= N; i++) { const q = i / N, w = (w0 + (w1 - w0) * q) / 2, cx = x0 + dx * q, cy = y0 + dy * q, sp = i % 2 ? 1.35 + hash(i, seed) * .3 : 1, hang = i % 2 ? 4 + Math.sin(t * 3 + i) * 1.5 : 0; A.push([cx + nx * w * sp, cy + ny * w * sp + hang]); Bk.push([cx - nx * w * sp, cy - ny * w * sp + hang]); }
    ctx.beginPath(); ctx.moveTo(A[0][0], A[0][1]); for (const p of A) ctx.lineTo(p[0], p[1]); for (let i = Bk.length - 1; i >= 0; i--) ctx.lineTo(Bk[i][0], Bk[i][1]); ctx.closePath();
  }
  function moHand(x, y, s, a, skin, nail, fist) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(0, 0, 11 * s, 9 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 1; for (let k = -1; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 4.4 * s, 2 * s); ctx.lineTo(k * 4.4 * s, 8 * s); ctx.stroke(); } ctx.fillStyle = nail; for (let k = -1; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 4.4 * s - 1.6, (fist ? 7 : 8) * s); ctx.lineTo(k * 4.4 * s, (fist ? 10 : 13) * s); ctx.lineTo(k * 4.4 * s + 1.6, (fist ? 7 : 8) * s); ctx.fill(); } ctx.restore(); }
  function moShagPoly(P, amp, seed, t) { // a shaggy outline around any shape: tufts pushed out from its middle, swaying a little
    let cx = 0, cy = 0; for (const p of P) { cx += p[0]; cy += p[1]; } cx /= P.length; cy /= P.length; let j = 0; ctx.beginPath();
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(2, Math.round(L / 6));
      for (let s = 0; s < m; s++, j++) { const q = s / m, x = a[0] + (b[0] - a[0]) * q, y = a[1] + (b[1] - a[1]) * q, dx = x - cx, dy = y - cy, dl = Math.hypot(dx, dy) || 1, sp = j % 2 ? amp * (.6 + hash(j, seed) * .8) : 0, sw = j % 2 ? Math.sin(t * 2.2 + j) * .8 : 0; ctx.lineTo(x + dx / dl * sp + sw, y + dy / dl * sp + sp * .35); } }
    ctx.closePath();
  }
  function moBossDraw(h, time) {
    const A = h.ab; if (!A) return; if (h.state === 'dead' && !h.moLayDraw) return;
    const t = time, f = h.face || 1, fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0 && A.ws !== 'dying', enr = h.enraged, rise = A.rise === undefined ? 1 : A.rise, down = A.down || 0, S = 1.25;
    const FUR = fl ? '#fff' : enr ? '#6a4228' : '#5e3e26', DARK = fl ? '#fff' : '#3a2416', LIGHT = fl ? '#fff' : '#86603e', HI = fl ? '#fff' : '#a87c52', CHEST = fl ? '#fff' : enr ? '#7c5434' : '#725036', SKIN = fl ? '#fff' : '#4a3a32', SKIN2 = fl ? '#fff' : '#2e2420', NAIL = '#d0c0a0', cols = [DARK, LIGHT, HI];
    ctx.save(); ctx.translate(h.x, h.y + 12);
    ctx.fillStyle = 'rgba(0,0,0,.42)'; ctx.beginPath(); ctx.ellipse(0, 0, 56 + down * 26, 14 + down * 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(f * S, S);
    if (down > 0) { ctx.translate(0, down * 8); ctx.scale(1 + down * .15, 1 - down * .55); }
    const cr = Math.max(0, A.cr) * (1 - (1 - rise) * 0) + (1 - rise) * .9, lean = A.lean, wk = A.walk, mv = A.ws === 'idle' || A.ws === 'charge', bob = mv ? Math.abs(Math.sin(wk)) * 3 : 0, br = Math.sin(time * 2.2) * 1.4;
    const drop = cr * 34 + bob - lean * 6, shY = -104 + drop + br * .5, hipY = -36 + cr * 6, step = mv ? Math.sin(wk) : 0;
    // legs: short, thick, bowed, with broad flat feet
    for (const sd of [-1, 1]) { const lift = Math.max(0, step * sd) * 5, fx = sd * (21 + cr * 6); ctx.fillStyle = sd > 0 ? FUR : DARK; moLimb(sd * 15, hipY, fx, -4 - lift, 28, 22, 3 + sd, t); ctx.fill();
      ctx.fillStyle = SKIN2; ctx.beginPath(); ctx.ellipse(fx + sd * 2, -2 - lift, 15, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = NAIL; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(fx + sd * 2 - 9 + k * 5.6, 2 - lift, 1.4, 0, Math.PI * 2); ctx.fill(); } }
    // the torso: a huge barrel of fur, broad at the shoulders; the chest a shade lighter
    const sw0 = 44 - cr * 4, P = [[-sw0, shY + 4], [-sw0 + 6, shY + 26], [-30, hipY - 10], [-26, hipY + 4], [0, hipY + 8], [26, hipY + 4], [30, hipY - 10], [sw0 - 6, shY + 26], [sw0, shY + 4], [22, shY - 10], [0, shY - 14], [-22, shY - 10]];
    ctx.fillStyle = FUR; moShagPoly(P, 6, 1, t); ctx.fill();
    moStrandsDraw(A.fur, 0, (shY + hipY) / 2, 34, (hipY - shY) / 2, 0, cols, t, .06);
    ctx.fillStyle = CHEST; moShag(4, shY + 30, 22, 22 - cr * 4, 0, 10, .14, 4, t); ctx.fill();
    ctx.strokeStyle = fl ? '#fff' : 'rgba(40,24,14,.55)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-14, shY + 24); ctx.quadraticCurveTo(-4, shY + 38, 4, shY + 30); ctx.quadraticCurveTo(12, shY + 38, 22, shY + 24); ctx.moveTo(4, shY + 42); ctx.lineTo(4, hipY - 10); ctx.stroke(); // the line of the chest
    // the arms: far too long, they hang to the floor; fists like boulders
    const arm = (sd, a, len) => { const sx = sd * (sw0 - 6), sy = shY + 8; let hx, hy; if (len < .8) { hx = sd * 12 + 4; hy = shY + 26 - (a - 2.2) * 40; } else { const L = 82 * len - cr * 10; hx = sx + sd * Math.sin(a) * L; hy = sy + Math.cos(a) * L; } return [sx, sy, hx, hy]; };
    const drawArm = (sd, a, len, front) => { const [sx, sy, hx, hy] = arm(sd, a, len); ctx.fillStyle = front ? FUR : DARK; moLimb(sx, sy, hx, hy, 30, 18, 9 + sd, t); ctx.fill(); ctx.strokeStyle = 'rgba(30,18,10,.45)'; ctx.lineWidth = 1.1; ctx.beginPath(); for (let k = 1; k < 6; k++) { const q = k / 6, x = sx + (hx - sx) * q, y = sy + (hy - sy) * q; ctx.moveTo(x - 6, y); ctx.lineTo(x - 4, y + 7); ctx.moveTo(x + 5, y - 1); ctx.lineTo(x + 6, y + 6); } ctx.stroke(); moHand(hx, hy, 1.2, sd * (len < .8 ? -1.2 : -a * .25), front ? SKIN : SKIN2, NAIL, len < .8 || A.ws === 'charge'); };
    drawArm(-1, A.armF, A.lenF, false);
    // the head: low between the shoulders, a peak of hair on top, a leathery ape face
    const hx = 6 + lean * 4, hy = shY - 14 + cr * 8 - (A.mouth > .8 ? 4 : 0);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-lean * .3 + Math.sin(time * .8) * .03);
    ctx.fillStyle = FUR; moShag(0, -4, 25, 23, 0, 12, .2, 6, t); ctx.fill();
    ctx.beginPath(); for (let k = 0; k < 7; k++) { const x = -15 + k * 5, y = -22 + Math.abs(k - 3) * 2.4; ctx.moveTo(x - 4, y + 6); ctx.lineTo(x + Math.sin(t * 2 + k) * 1.5, y - 9 - (3 - Math.abs(k - 3)) * 2.4); ctx.lineTo(x + 4, y + 6); } ctx.fill(); // the crest of hair
    moStrandsDraw(A.fur.slice(50, 90), 0, -6, 20, 16, 0, cols, t, .1);
    ctx.fillStyle = fl ? '#fff' : 'rgba(170,150,130,.45)'; ctx.beginPath(); ctx.moveTo(-18, -10); ctx.quadraticCurveTo(-12, -24, -2, -24); ctx.quadraticCurveTo(-10, -20, -14, -6); ctx.fill(); // a streak of grey: it is old
    const mo = Math.max(0, Math.min(1, A.mouth)), jaw = mo * 11;
    const fg = ctx.createLinearGradient(0, -14, 0, 22); fg.addColorStop(0, SKIN); fg.addColorStop(1, SKIN2); ctx.fillStyle = fl ? '#fff' : fg; ctx.beginPath(); ctx.ellipse(3, 3 + jaw * .3, 15, 15 + jaw * .4, 0, 0, Math.PI * 2); ctx.fill(); // the leathery face
    if (mo > .05) { ctx.fillStyle = '#240808'; ctx.beginPath(); ctx.ellipse(3, 13 + jaw * .5, 9, 2 + jaw * .7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a3a3a'; ctx.beginPath(); ctx.ellipse(3, 15 + jaw * .9, 5, 1.6 + jaw * .2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2ead6'; for (const [x, up] of [[-3.4, 1], [9.4, 1], [-2, 0], [8, 0]]) { const yt = 13 + jaw * .5 - (2 + jaw * .7), yb = 13 + jaw * .5 + (2 + jaw * .7); ctx.beginPath(); if (up) { ctx.moveTo(x - 1.8, yt); ctx.lineTo(x, yt + 4 + jaw * .3); ctx.lineTo(x + 1.8, yt); } else { ctx.moveTo(x - 1.6, yb); ctx.lineTo(x, yb - 3 - jaw * .25); ctx.lineTo(x + 1.6, yb); } ctx.fill(); } ctx.fillStyle = 'rgba(242,234,214,.8)'; ctx.fillRect(-1, 13 + jaw * .5 - (2 + jaw * .7), 8, 1.6); }
    else { ctx.strokeStyle = '#140a08'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-5, 13); ctx.quadraticCurveTo(3, 15, 11, 13); ctx.stroke(); }
    ctx.fillStyle = SKIN2; ctx.beginPath(); ctx.moveTo(-1, -1); ctx.quadraticCurveTo(3, -2, 7, -1); ctx.lineTo(10, 7); ctx.quadraticCurveTo(3, 10, -4, 7); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#100806'; ctx.beginPath(); ctx.ellipse(0, 6.4, 2, 1.3, .3, 0, Math.PI * 2); ctx.ellipse(6.4, 6.4, 2, 1.3, -.3, 0, Math.PI * 2); ctx.fill(); // the broad flat nose
    ctx.fillStyle = fl ? '#fff' : DARK; ctx.beginPath(); ctx.moveTo(-14, -3); ctx.quadraticCurveTo(-6, -13, 3, -9); ctx.quadraticCurveTo(12, -13, 20, -3); ctx.lineTo(18, 0); ctx.quadraticCurveTo(11, -6, 3, -4); ctx.quadraticCurveTo(-5, -6, -12, 0); ctx.closePath(); ctx.fill(); // the heavy brow
    const glow = enr ? '#ff6a20' : '#ffb030'; for (const ex of [-4.4, 10.4]) { ctx.fillStyle = '#080404'; ctx.beginPath(); ctx.ellipse(ex, -1.4, 3.8, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(ex + .4, -1.4, 2.4, 1.7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(ex + .6, -1.4, .9, 0, Math.PI * 2); ctx.fill(); }
    if (A.ws !== 'dying' || !A.down) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const ex of [-4.4, 10.4]) { const g = ctx.createRadialGradient(ex, -1.4, 0, ex, -1.4, 11); g.addColorStop(0, enr ? 'rgba(255,90,30,.5)' : 'rgba(255,170,60,.35)'); g.addColorStop(1, 'rgba(255,100,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, -1.4, 11, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
    ctx.strokeStyle = fl ? '#fff' : 'rgba(210,180,160,.6)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(9, -12); ctx.lineTo(14, 2); ctx.moveTo(14.6, 4); ctx.lineTo(16, 9); ctx.stroke(); // an old scar across the brow
    ctx.fillStyle = FUR; for (const sd of [-1, 1]) { moShag(3 + sd * 17, 6, 6, 12, sd * .2, 6, .35, 8 + sd, t); ctx.fill(); } // sideburns of fur
    ctx.restore();
    drawArm(1, A.armN, A.lenN, true);
    if (mo > .7) { ctx.fillStyle = 'rgba(230,220,210,.22)'; for (let k = 0; k < 4; k++) { const q = (time * 2 + k / 4) % 1; ctx.beginPath(); ctx.arc(hx + 6 + q * 30, hy + 14 - q * 16, 4 + q * 10, 0, Math.PI * 2); ctx.fill(); } } // its hot breath when it roars
    ctx.restore();
    if (A.stun > 0 || A.ws === 'stun') moStars(h.x, h.y - 150 * S + 30, time);
  }
  function moHud(top) {
    const V = city && city.mo; if (!V) return;
    if (V.ph === 'climb' || V.ph === 'enter') { // your lives and how high you are
      const y = top + 150; ctx.save(); ctx.fillStyle = 'rgba(10,14,12,.55)'; ctx.beginPath(); ctx.roundRect(W / 2 - 86, y - 15, 172, 30, 15); ctx.fill();
      for (let k = 0; k < 3; k++) { const x = W / 2 - 66 + k * 22, on = k < V.lives; ctx.fillStyle = on ? '#ff5a6a' : 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.bezierCurveTo(x - 10, y - 2, x - 6, y - 10, x, y - 4); ctx.bezierCurveTo(x + 6, y - 10, x + 10, y - 2, x, y + 6); ctx.fill(); }
      ctx.fillStyle = '#e8f0e0'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(`⛰ ${moMeters(dragon.y)} m`, W / 2 + 76, y + 1); ctx.restore(); }
    const blk = V.ph === 'enter' ? Math.min(1, V.et / .8) : V.fade; if (blk > 0) { ctx.fillStyle = `rgba(0,0,0,${blk})`; ctx.fillRect(0, 0, W, H); } // into the dark of the cave
    if (V.card < 0 || V.card > 3.8) return; const Tt = V.card, a = Math.max(0, Math.min(1, Tt / .3, (3.8 - Tt) / .5)), cy = H * .7, bh = 104 * a;
    const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(20,12,6,.85)'); g.addColorStop(.75, 'rgba(20,12,6,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, cy - bh / 2, W, bh);
    ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lw = Math.min(1, Tt / .6) * (W * .42);
    ctx.fillStyle = '#c89a5a'; ctx.fillRect(W / 2 - lw, cy - 40, lw * 2, 1.5); ctx.fillRect(W / 2 - lw, cy + 36, lw * 2, 1.5);
    ctx.font = 'bold 12px Georgia, serif'; ctx.fillStyle = '#e8c890'; ctx.fillText('⛰  LA BESTIA DE LA CUEVA  ⛰', W / 2, cy - 27);
    let fs = 42; ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText('ABOMINABLE').width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); ctx.font = `bold ${fs}px Georgia, serif`; }
    const sc = 1 + Math.max(0, .35 - Tt) * 1.5; ctx.save(); ctx.translate(W / 2, cy + 6); ctx.scale(sc, sc); const tg = ctx.createLinearGradient(0, -fs / 2, 0, fs / 2); tg.addColorStop(0, '#fff0d8'); tg.addColorStop(.5, '#c8885a'); tg.addColorStop(1, '#5a3418'); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText('ABOMINABLE', 0, 0); ctx.fillStyle = tg; ctx.fillText('ABOMINABLE', 0, 0); ctx.restore();
    ctx.font = 'italic 13px Georgia, serif'; ctx.fillStyle = '#f0e0c8'; ctx.fillText('El Señor de la Montaña', W / 2, cy + 46); ctx.globalAlpha = 1;
  }
  const moSide = () => { const V = city && city.mo; return !!V && (V.ph === 'climb' || V.ph === 'enter' || (V.ph === 'lost' && dragon.y > 24 * TILE)); };
  function moLight() { const V = city && city.mo; if (!V || moSide()) return 'rgba(0,0,0,0)'; return `rgba(10,7,5,${V.ph === 'cave' ? .35 : .55})`; }
  function moHoles(hole) {
    const V = city && city.mo; if (!V || moSide()) return; hole(MO_SHAFT[0], MO_SHAFT[1], 220, .85); hole(dragon.x, dragon.y, 130, .5);
    const B = V.boss; if (B && B.state !== 'dead') hole(B.x, B.y - 60, 200, .5); if (V.eyes > 0) hole(MO_BX, MO_BY - 50, 70, .5 * V.eyes);
  }
  function moFocus() {
    const V = city && city.mo, d = dragon; if (!V) return null;
    if (moSide()) return { x: d.x * .45 + 11.5 * TILE * .55, y: d.y - 50 }; // a little above you, so you see the next steps; the rock all around, a strip of sky on the right
    const B = V.boss; if (!B || V.ph !== 'fight' || B.state === 'dead') return null; return { x: d.x * .6 + B.x * .4, y: d.y * .6 + (B.y - 50) * .4 };
  }
  function moOnHurt() { const V = city && city.mo; return !!V && (V.ph === 'climb' || V.ph === 'enter'); } // (on the climb only falling hurts: the goats knock you off; once you have lost, the blow is the real one)

  registerMap({ id: 'v2montana', challenge: true, hidden: true, name: 'La Montaña del Abominable', label: '⛰️ La Montaña', ico: '⛰️', boss: 'Abominable', region: 'Viajes 2.0', level: 22, xp: 680, wave: 13,
    grid: () => MO_GRID, paint: m => moPaint(m), fights: [], citizens: 0, start: { x: 21, y: (MO_BASE - 12) / 32 }, testStart: { x: 11.5, y: 20.5 }, bg: '#9cbccc', minCamY: 0,
    greeting: '⛰️ Sales del mar al pie de una ladera de roca. Súbela a saltos 🧗: el joystick guía el salto. Solo Salto y Garra, y 3 vidas',
    light: () => moLight(), onEnter: () => moOnEnter(), update: dt => moUpdate(dt), drawGround: t => moGround(t), drawWorld: t => moWorld(t), drawHud: top => moHud(top), holes: hole => moHoles(hole), focus: () => moFocus(), onHurt: () => moOnHurt(),
    wide: () => !!(city && city.mo && (moSide() || city.mo.ph === 'fight' || city.mo.ph === 'dying' || (city.mo.ph === 'intro' && city.mo.et > 4))), zoomW: () => (moSide() ? .82 : .8) });
