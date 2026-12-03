  // ===== Viajes 2.0 · Valdoria (2 de 2): el castillo por dentro. Empiezas en el patio, donde caen los hermanos; sin arqueros en las torres =====
  const VC_X0 = VL_CASTLE.x0, VC_C = VL_C - VL_CASTLE.x0, VC_R = VL_R; // the map is the castle alone: from its west wall to the east edge of Valdoria
  const VC_GRID = (() => { // the same walls, keep, stables and smithy as the courtyard outside, with the gate shut for good
    const g = [];
    for (let y = 0; y < VC_R; y++) { let r = ''; for (let x = 0; x < VC_C; x++) r += VL_GRID[y][x + VC_X0]; g.push(r.split('')); }
    for (let y = VL_CASTLE.wallY; y < VC_R; y++) for (let x = 0; x < VC_C; x++) g[y][x] = 'D';
    for (let y = 0; y < VC_R; y++) { g[y][0] = 'D'; g[y][VC_C - 1] = 'D'; }
    return g.map(r => r.join(''));
  })();
  function vcPaint(m) {
    const b = document.createElement('canvas'); b.width = VL_C * TILE; b.height = VL_R * TILE; const c = b.getContext('2d');
    const GL = (VL_CASTLE.wallY + 2) * TILE, X0 = VC_X0 * TILE;
    vlCastle(c); // (the courtyard, walls, gatehouse and keep, painted where they stand in Valdoria)
    c.fillStyle = '#2f5a80'; c.fillRect(X0, GL, VL_C * TILE - X0, VL_R * TILE - GL); // beyond the wall: the moat (no drawbridge: nobody leaves)
    for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(200,230,255,.25)'; c.fillRect(X0 + hash(k, 3) * (VL_C * TILE - X0), GL + 10 + hash(3, k) * (VL_R * TILE - GL - 12), 10 + hash(k, 8) * 12, 1.5); }
    { const gx0 = VL_CASTLE.gate * TILE, gx1 = gx0 + 2 * TILE, ay0 = GL - 66 * .58, r = TILE; // the portcullis, down
      c.save(); c.beginPath(); c.rect(gx0, ay0 - r, gx1 - gx0, GL - ay0 + r); c.clip(); c.fillStyle = '#2a2630';
      for (let x = gx0 + 6; x < gx1 - 2; x += 8) c.fillRect(x - 2, ay0 - r, 4, GL - ay0 + r);
      for (let y = GL - 8; y > ay0 - r; y -= 12) c.fillRect(gx0, y, gx1 - gx0, 3); c.restore(); }
    for (const [cx, by, R, H] of VL_CTOWERS) vlTower(c, cx, by, R, H, Math.round(cx), false); // the four towers stand empty
    m.drawImage(b, X0, 0, VC_C * TILE, VL_R * TILE, 0, 0, VC_C * TILE, VL_R * TILE);
  }
  function vcGround(time) { // braziers by the keep's door and its great doors, open on the dark hall
    const gmx = (VL_CASTLE.gate + 1 - VC_X0) * TILE, ky = VL_CASTLE.keepY * TILE;
    for (const bx of [gmx - 3.4 * TILE, gmx + 3.4 * TILE]) for (const [c, k] of [['rgba(255,110,30,.85)', 1], ['rgba(255,210,90,.9)', .55]]) { const h = (12 + Math.sin(time * 9 + bx) * 3) * k; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(bx - 7 * k, ky + 1); ctx.quadraticCurveTo(bx - 6 * k, ky - h * .5, bx + Math.sin(time * 7 + bx) * 2, ky - h); ctx.quadraticCurveTo(bx + 6 * k, ky - h * .5, bx + 7 * k, ky + 1); ctx.fill(); }
    ctx.fillStyle = '#0c0a0e'; ctx.fillRect(gmx - 24, ky - 70, 48, 70); ctx.beginPath(); ctx.arc(gmx, ky - 70, 24, Math.PI, 0); ctx.fill();
    for (const s of [-1, 1]) { const w = 24 * .18; ctx.fillStyle = '#4a2e18'; ctx.fillRect(s < 0 ? gmx - 24 : gmx + 24 - w, ky - 70, w, 70); ctx.fillStyle = '#2a2a2e'; ctx.fillRect(s < 0 ? gmx - 24 : gmx + 24 - w, ky - 54, w, 4); ctx.fillRect(s < 0 ? gmx - 24 : gmx + 24 - w, ky - 24, w, 4); }
  }
  registerMap({ id: 'v2castillo', challenge: true, hidden: true, name: 'Castillo de Valdoria', label: '🏰 Castillo', ico: '🏰', boss: '???', region: 'Viajes 2.0', level: 10, xp: 150, wave: 3,
    grid: () => VC_GRID, paint: m => vcPaint(m), fights: [], citizens: 0, start: { x: 15, y: 10.5 }, testStart: { x: 15, y: 10.5 }, greeting: '🏰 El castillo de Valdoria', bg: '#2a2630', light: () => 'rgba(14,12,40,0.12)',
    update: () => { const d = dragon; if (!trans && !d.dead && d.y < (VL_CASTLE.keepY + 1.1) * TILE && Math.abs(d.x - (VL_CASTLE.gate + 1 - VC_X0) * TILE) < 30) travel('v2torreon'); }, // the keep's great doors: you go in
    drawGround: t => vcGround(t) });
  // ===== Viajes 2.0 · Valdoria (2 de 2): el torreón por dentro. Se sube desde el patio, sala a sala: gran salón, armería con fragua, cocina, capilla, calabozos, galería de los reyes y la sala del trono =====
  const VT_C = 13, VT_R = 84; // 13 columns wide; you climb north (the keep's doors are at the top of the courtyard)
  const VT_ROOMS = [ // fy: first row of the room's north wall (3 rows tall); y0..y1: its floor. From the throne room (top) down to the great hall (bottom, where you come in)
    { n: 'tro', fy: 0, y0: 3, y1: 14, fl: 'throne', wl: [112, 108, 120] }, { n: 'gal', fy: 15, y0: 18, y1: 24, fl: 'marble', wl: [150, 144, 140] }, { n: 'cal', fy: 25, y0: 28, y1: 35, fl: 'rough', wl: [80, 80, 88] }, { n: 'cap', fy: 36, y0: 39, y1: 46, fl: 'check', wl: [142, 140, 146] },
    { n: 'coc', fy: 47, y0: 50, y1: 57, fl: 'tile', wl: [134, 118, 98] }, { n: 'arm', fy: 58, y0: 61, y1: 68, fl: 'slate', wl: [106, 106, 114] }, { n: 'sala', fy: 69, y0: 72, y1: 81, fl: 'flag', wl: [120, 114, 108] }];
  const VT_KX = 6.5, VT_KY = 4.95; // the throne (tiles): the king sits facing south
  const VT_SOLID = [ // furniture you cannot walk through [column, row]
    [2, 72], [3, 72], [1, 73], [11, 73], [1, 80], [11, 80], ...[1, 2, 3, 9, 10, 11].flatMap(x => [[x, 75], [x, 79]]), // great hall: hearth, armour, long tables
    [9, 61], [10, 61], [8, 64], [2, 66], [3, 66], [2, 67], [3, 63], [10, 67], [11, 67], // armoury: forge, anvil, crates, dummies
    [2, 50], [3, 50], [11, 50], [10, 50], [1, 56], [1, 57], [11, 52], [11, 51], ...[1, 2, 3, 9, 10, 11].map(x => [x, 53]), ...[8, 9, 10, 11].map(x => [x, 56]), // kitchen: hearth, sacks, barrels, tables
    ...[9, 10, 11].map(x => [x, 39]), [2, 39], ...[1, 2, 3, 4, 8, 9, 10, 11].flatMap(x => [[x, 42], [x, 45]]), // chapel: altar, lectern, pews
    ...[1, 2, 3, 4, 8, 9, 10, 11].flatMap(x => [[x, 28], [x, 29]]), [8, 33], [9, 33], [2, 34], [3, 34], // dungeon: the cells, a rack, barrels
    [3, 20], [10, 20], [3, 23], [10, 23], // gallery: pillars
    [3, 8], [10, 8], [3, 12], [10, 12], [2, 5], [10, 5]]; // throne room: pillars, braziers
  const VT_GRID = (() => {
    const g = []; for (let y = 0; y < VT_R; y++) g.push(new Array(VT_C).fill('.'));
    for (let y = 0; y < VT_R; y++) { g[y][0] = 'D'; g[y][VT_C - 1] = 'D'; }
    for (const R of VT_ROOMS) for (let y = R.fy; y < R.fy + 3; y++) for (let x = 0; x < VT_C; x++) if (!(R.fy > 0 && x >= 5 && x <= 7)) g[y][x] = 'D'; // each north wall, with an archway in the middle (the throne's wall has none)
    for (let y = 82; y < VT_R; y++) for (let x = 0; x < VT_C; x++) g[y][x] = 'D';
    for (const [x, y] of VT_SOLID) g[y][x] = 'D';
    return g.map(r => r.join(''));
  })();
  const VT_CAND = []; // candles to light [x, y] (filled while painting)
  const VT_TORCH = VT_ROOMS.flatMap(R => R.n === 'tro' ? [[4.6, R.fy + 1.2], [8.4, R.fy + 1.2]] : [[4.6, R.fy + 1.2], [8.4, R.fy + 1.2]]);
  const vtRgb = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, vtDk = (c, k) => c.map(v => Math.min(255, v * k));
  // ---------- small things, drawn with care ----------
  function vtFloor(m, R) { // the floor of one room: slabs with cracks, stains and wear
    const T = TILE, X = T, W = (VT_C - 2) * T, Y = R.y0 * T, H = (R.y1 - R.y0 + 1) * T, kind = R.fl, rows = R.y1 - R.y0 + 1, seed = R.fy * 5 + 3;
    const base = { flag: [128, 122, 114], slate: [92, 94, 102], tile: [160, 104, 70], check: [190, 188, 184], rough: [64, 62, 66], marble: [198, 192, 186], throne: [62, 60, 72] }[kind];
    m.fillStyle = vtRgb(base); m.fillRect(X, Y, W, H);
    if (kind === 'check' || kind === 'throne') { for (let j = 0; j < rows; j++) for (let i = 0; i < VT_C - 2; i++) if ((i + j) % 2) { m.fillStyle = kind === 'check' ? 'rgba(40,40,62,.55)' : 'rgba(160,154,172,.85)'; m.fillRect(X + i * T, Y + j * T, T, T); } }
    else for (let j = 0; j < rows * 2; j++) for (let i = -1; i < (VT_C - 2) * 2; i++) { const bx = X + i * T / 2 + (j % 2) * T / 4, r = hash(i + seed * 3, j + 7); m.fillStyle = `rgba(${r > .5 ? '255,250,240' : '0,0,0'},${(.04 + r * .1).toFixed(3)})`; m.fillRect(bx + 1, Y + j * T / 2 + 1, T / 2 - 2, T / 2 - 2); }
    m.strokeStyle = 'rgba(0,0,0,.24)'; m.lineWidth = 1; for (let j = 0; j <= rows; j++) { m.beginPath(); m.moveTo(X, Y + j * T + .5); m.lineTo(X + W, Y + j * T + .5); m.stroke(); }
    if (kind !== 'check' && kind !== 'throne') for (let j = 0; j < rows * 2; j++) for (let i = 0; i < (VT_C - 2) * 2; i++) if (hash(i + j * 31, seed) > .62) { m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(X + i * T / 2 + (j % 2) * T / 4, Y + j * T / 2, 1, T / 2); }
    for (let k = 0; k < rows * 3; k++) { m.strokeStyle = 'rgba(30,24,22,.3)'; m.lineWidth = 1; m.beginPath(); let x = X + hash(k, seed) * W, y = Y + hash(seed, k) * H; m.moveTo(x, y); for (let q = 0; q < 3; q++) { x += (hash(k, q + seed) - .5) * 20; y += 3 + hash(q + seed, k) * 8; m.lineTo(x, y); } m.stroke(); } // cracks
    for (let k = 0; k < rows * 2; k++) { m.fillStyle = kind === 'tile' ? 'rgba(60,40,24,.25)' : 'rgba(40,36,34,.1)'; m.beginPath(); m.ellipse(X + hash(k, seed + 2) * W, Y + hash(seed + 2, k) * H, 8 + hash(k, k) * 10, 4 + hash(k, 2) * 4, 0, 0, 6.3); m.fill(); } // stains
    if (kind === 'marble') for (let k = 0; k < 20; k++) { m.strokeStyle = 'rgba(120,110,120,.3)'; m.beginPath(); let x = X + hash(k, 2) * W, y = Y + hash(2, k) * H; m.moveTo(x, y); for (let q = 0; q < 4; q++) { x += (hash(k, q) - .3) * 30; y += (hash(q, k) - .5) * 14; m.lineTo(x, y); } m.stroke(); }
    if (kind === 'rough') for (let k = 0; k < 90; k++) { m.fillStyle = hash(k, 5) > .5 ? 'rgba(186,154,72,.75)' : 'rgba(30,26,24,.5)'; m.save(); m.translate(X + hash(k, 8) * W, Y + hash(8, k) * H); m.rotate(hash(k, 6) * 3); m.fillRect(0, 0, 9 + hash(k, k) * 8, 1.4); m.restore(); } // straw
    const g = m.createLinearGradient(0, Y, 0, Y + 44); g.addColorStop(0, 'rgba(0,0,0,.38)'); g.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = g; m.fillRect(X, Y, W, 44); // the wall's shadow on its floor
    const s = m.createLinearGradient(X, 0, X + 26, 0); s.addColorStop(0, 'rgba(0,0,0,.34)'); s.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = s; m.fillRect(X, Y, 26, H); const s2 = m.createLinearGradient(X + W, 0, X + W - 26, 0); s2.addColorStop(0, 'rgba(0,0,0,.34)'); s2.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = s2; m.fillRect(X + W - 26, Y, 26, H);
  }
  function vtFace(m, R) { // a room's north wall: stone courses, a shaded foot and a moulding
    const T = TILE, Y = R.fy * T; vlStoneBlocks(m, 0, Y, VT_C * T, 3 * T, 24, 12, R.wl, 11 + R.fy);
    for (let k = 0; k < 26; k++) { m.fillStyle = 'rgba(70,100,50,.16)'; m.beginPath(); m.ellipse(hash(k, 3 + R.fy) * VT_C * T, Y + 6 + hash(3, k) * 80, 6 + hash(k, 1) * 8, 3 + hash(1, k) * 4, 0, 0, 6.3); m.fill(); } // damp and moss
    const g = m.createLinearGradient(0, Y, 0, Y + 3 * T); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(.3, 'rgba(0,0,0,0)'); g.addColorStop(.85, 'rgba(0,0,0,.14)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); m.fillStyle = g; m.fillRect(0, Y, VT_C * T, 3 * T);
    m.fillStyle = 'rgba(255,255,255,.13)'; m.fillRect(0, Y, VT_C * T, 3); m.fillStyle = 'rgba(0,0,0,.4)'; m.fillRect(0, Y + 3 * T - 5, VT_C * T, 5); m.fillStyle = 'rgba(255,255,255,.1)'; m.fillRect(0, Y + 2 * T + 5, VT_C * T, 2);
  }
  function vtBanner(m, x, y, w, h, c, gold) { // a hanging banner: rod with finials, folds, stitched border, a gold crown and tassels
    gold = gold || '#d4a020'; m.fillStyle = '#3a2a18'; m.fillRect(x - w / 2 - 4, y - 3, w + 8, 4); m.fillStyle = gold; m.beginPath(); m.arc(x - w / 2 - 5, y - 1, 2.4, 0, 6.3); m.arc(x + w / 2 + 5, y - 1, 2.4, 0, 6.3); m.fill();
    m.fillStyle = vtRgb(c); m.beginPath(); m.moveTo(x - w / 2, y); m.lineTo(x + w / 2, y); m.lineTo(x + w / 2, y + h); m.lineTo(x + w / 4, y + h - 7); m.lineTo(x, y + h); m.lineTo(x - w / 4, y + h - 7); m.lineTo(x - w / 2, y + h); m.fill();
    for (let k = 0; k < 5; k++) { m.fillStyle = k % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.07)'; m.fillRect(x - w / 2 + k * w / 5, y, w / 5, h - 6); }
    m.strokeStyle = gold; m.lineWidth = 1.2; m.setLineDash([3, 2]); m.beginPath(); m.moveTo(x - w / 2 + 3, y + 3); m.lineTo(x + w / 2 - 3, y + 3); m.lineTo(x + w / 2 - 3, y + h - 9); m.lineTo(x, y + h - 14); m.lineTo(x - w / 2 + 3, y + h - 9); m.closePath(); m.stroke(); m.setLineDash([]);
    const cy = y + h * .36, cw = w * .36; m.fillStyle = gold; m.fillRect(x - cw, cy, cw * 2, 5); for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(x - cw + k * cw, cy); m.lineTo(x - cw + k * cw + cw * .35, cy - 8); m.lineTo(x - cw + k * cw + cw * .7, cy); m.fill(); } m.fillStyle = '#d83a3a'; m.beginPath(); m.arc(x, cy + 2.5, 1.6, 0, 6.3); m.fill();
    m.fillStyle = gold; for (let k = -1; k <= 1; k++) { m.fillRect(x + k * w / 3 - 1, y + h - 8 + Math.abs(k) * 0, 2, 5); m.beginPath(); m.arc(x + k * w / 3, y + h - 2, 1.8, 0, 6.3); m.fill(); }
  }
  function vtArch(m, cx, y, w, h, fill, rim) { m.fillStyle = rim; m.beginPath(); m.rect(cx - w / 2 - 5, y + w / 2, w + 10, h - w / 2); m.arc(cx, y + w / 2, w / 2 + 5, Math.PI, 0); m.fill(); m.fillStyle = fill; m.beginPath(); m.rect(cx - w / 2, y + w / 2, w, h - w / 2); m.arc(cx, y + w / 2, w / 2, Math.PI, 0); m.fill(); for (let k = 0; k < 9; k++) { const a = Math.PI + k / 9 * Math.PI; m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; m.beginPath(); m.moveTo(cx + Math.cos(a) * (w / 2), y + w / 2 + Math.sin(a) * (w / 2)); m.lineTo(cx + Math.cos(a) * (w / 2 + 5), y + w / 2 + Math.sin(a) * (w / 2 + 5)); m.stroke(); } }
  function vtWindow(m, cx, y, w, h, glass) { // an arched window with leaded diamond panes, a stone sill and a deep reveal
    vtArch(m, cx, y, w + 8, h + 4, '#1a161c', '#4a4652'); m.save(); m.beginPath(); m.rect(cx - w / 2, y + w / 2 + 4, w, h - w / 2 - 2); m.arc(cx, y + w / 2 + 4, w / 2, Math.PI, 0); m.clip();
    const g = m.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, glass); g.addColorStop(1, vtRgb(vtDk([200, 210, 230], .8))); m.fillStyle = g; m.fillRect(cx - w / 2, y, w, h + 6);
    m.strokeStyle = 'rgba(40,36,48,.9)'; m.lineWidth = 1.2; for (let k = -6; k <= 6; k++) { m.beginPath(); m.moveTo(cx + k * 6, y); m.lineTo(cx + k * 6 + h * .5, y + h); m.moveTo(cx + k * 6, y); m.lineTo(cx + k * 6 - h * .5, y + h); m.stroke(); } m.restore();
    m.fillStyle = '#6a6672'; m.fillRect(cx - w / 2 - 7, y + h + 1, w + 14, 5); m.fillStyle = 'rgba(255,255,255,.2)'; m.fillRect(cx - w / 2 - 7, y + h + 1, w + 14, 1.4);
  }
  function vtShaft(m, cx, w, y0, y1, col) { m.fillStyle = col; m.beginPath(); m.moveTo(cx - w / 2, y0); m.lineTo(cx + w / 2, y0); m.lineTo(cx + w / 2 + 50, y1); m.lineTo(cx - w / 2 + 50, y1); m.fill(); } // a slanted shaft of light on the floor
  function vtDoor(m, fy, gold) { // the archway in a room's north wall: stone arch with voussoirs and keystone, a dark passage, open oak leaves with iron straps, studs and rings
    const T = TILE, cx = 6.5 * T, w = 3 * T - 8, Y = fy * T; vtArch(m, cx, Y + 2, w, 3 * T - 2, '#0c0a10', '#6a6672');
    const gr = m.createLinearGradient(0, Y, 0, Y + 3 * T); gr.addColorStop(0, '#05040a'); gr.addColorStop(1, '#2a2430'); m.fillStyle = gr; m.fillRect(cx - w / 2, Y + w / 2, w, 3 * T - w / 2); m.beginPath(); m.arc(cx, Y + w / 2 + 2, w / 2, Math.PI, 0); m.fill();
    m.fillStyle = '#9a96a2'; m.beginPath(); m.moveTo(cx - 7, Y - 1); m.lineTo(cx + 7, Y - 1); m.lineTo(cx + 5, Y + 11); m.lineTo(cx - 5, Y + 11); m.fill(); m.fillStyle = 'rgba(255,255,255,.2)'; m.fillRect(cx - 7, Y - 1, 14, 1.5);
    for (const s of [-1, 1]) { const x0 = s < 0 ? cx - w / 2 : cx + w / 2 - 10; m.fillStyle = '#4a2e18'; m.fillRect(x0, Y + 26, 10, 3 * T - 28); for (let k = 0; k < 3; k++) { m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(x0 + k * 3.4, Y + 26, 1, 3 * T - 28); } m.fillStyle = '#2a2a2e'; for (const yy of [38, 62, 84]) m.fillRect(x0, Y + yy, 10, 3.5); m.fillStyle = gold ? '#e8c040' : '#6a6a74'; for (const yy of [40, 64, 86]) { m.beginPath(); m.arc(x0 + 5, Y + yy, 1.4, 0, 6.3); m.fill(); } }
    m.fillStyle = 'rgba(200,170,110,.12)'; m.fillRect(cx - w / 2 + 10, Y + 3 * T - 14, w - 20, 14);
  }
  function vtTable(m, x, y, w, rich) { // a long table with trestles, planks with grain, a runner, plates with food, goblets, a loaf, candles, and a bench in front
    const T = TILE; m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(x + 4, y + T + 2, w, 7);
    m.fillStyle = '#4a2e18'; for (const lx of [x + 6, x + w - 14]) m.fillRect(lx, y + 12, 8, T - 8); m.fillStyle = '#6a4222'; m.fillRect(x + 2, y + T - 4, w - 4, 4);
    m.fillStyle = rich ? '#8a5a2e' : '#7a5028'; m.fillRect(x, y, w, 13); for (let k = 0; k < w; k += 18) { m.fillStyle = 'rgba(0,0,0,.14)'; m.fillRect(x + k, y, 1, 13); } m.strokeStyle = 'rgba(60,34,14,.35)'; m.lineWidth = 1; for (let k = 0; k < 4; k++) { m.beginPath(); m.moveTo(x + 4, y + 3 + k * 3); m.lineTo(x + w - 4, y + 3 + k * 3 + (k % 2 ? 1 : -1) * .6); m.stroke(); } m.fillStyle = 'rgba(255,255,255,.14)'; m.fillRect(x, y, w, 1.6); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x, y + 12, w, 2);
    if (rich) { m.fillStyle = '#8a1e22'; m.fillRect(x + 8, y + 1, w - 16, 9); m.fillStyle = '#d4a020'; m.fillRect(x + 8, y + 1, w - 16, 1.4); m.fillRect(x + 8, y + 8.6, w - 16, 1.4); for (let k = x + 14; k < x + w - 14; k += 10) { m.fillRect(k, y + 4.6, 3, 1.2); } for (let k = 0; k < 6; k++) m.fillRect(x + 8 + k * (w - 16) / 5 - 1, y + 10, 2, 4); } // an embroidered runner with fringe
    for (let k = 0; k < w - 30; k += 36) { const px = x + 20 + k; m.fillStyle = '#d8d8e0'; m.beginPath(); m.ellipse(px, y + 6, 6.5, 3, 0, 0, 6.3); m.fill(); m.strokeStyle = '#9a9aa6'; m.lineWidth = .7; m.stroke();
      const f = (k / 36 | 0) % 3; if (f === 0) { m.fillStyle = '#a8602a'; m.beginPath(); m.ellipse(px, y + 4.6, 4.2, 2.4, 0, 0, 6.3); m.fill(); m.fillStyle = '#d8a050'; m.fillRect(px - 5, y + 4.6, 2, 1.6); m.fillRect(px + 3, y + 5, 2, 1.6); } else if (f === 1) { m.fillStyle = '#c03a30'; m.beginPath(); m.arc(px - 2, y + 5, 2, 0, 6.3); m.arc(px + 2, y + 4.4, 2, 0, 6.3); m.fill(); m.fillStyle = '#4a7a30'; m.fillRect(px - 2, y + 2.4, 1, 1.4); } else { m.fillStyle = '#e8d8a0'; m.beginPath(); m.ellipse(px, y + 4.6, 4.4, 2.2, 0, 0, 6.3); m.fill(); }
      m.fillStyle = '#d4a020'; m.fillRect(px + 12, y - 3, 4, 8); m.fillStyle = '#f4f0e0'; m.fillRect(px + 12.6, y - 4.4, 2.8, 2); m.fillStyle = '#c8c8d0'; m.fillRect(px - 15, y + 4, 8, 2); }
    if (rich) for (const cx of [x + w * .3, x + w * .7]) { VT_CAND.push([cx, y - 7]); m.fillStyle = '#d4a020'; m.fillRect(cx - 3, y + 2, 6, 3); m.fillRect(cx - 1, y - 3, 2, 6); m.fillStyle = '#f2ecd8'; m.fillRect(cx - 1.6, y - 8, 3.2, 7); m.fillStyle = 'rgba(255,255,255,.7)'; m.fillRect(cx - 1.6, y - 5, 3.2, 1); m.fillRect(cx + .6, y - 4, 1, 3); } // candles, with wax drips
    m.fillStyle = '#5a3a20'; m.fillRect(x + 4, y + T + 6, w - 8, 7); m.fillStyle = '#7a5230'; m.fillRect(x + 4, y + T + 6, w - 8, 2); m.fillStyle = '#3a2412'; m.fillRect(x + 10, y + T + 12, 5, 8); m.fillRect(x + w - 15, y + T + 12, 5, 8); // the bench
  }
  function vtBarrel(m, x, y) { // a barrel: bulging staves, iron hoops with rivets, a lid and a wine stain
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x + 16, y + 29, 15, 4.5, 0, 0, 6.3); m.fill();
    const g = m.createLinearGradient(x, 0, x + 32, 0); g.addColorStop(0, '#4a2c14'); g.addColorStop(.4, '#8a5a30'); g.addColorStop(1, '#4a2c14'); m.fillStyle = g; m.beginPath(); m.moveTo(x + 5, y + 5); m.quadraticCurveTo(x - 2, y + 17, x + 5, y + 29); m.lineTo(x + 27, y + 29); m.quadraticCurveTo(x + 34, y + 17, x + 27, y + 5); m.fill();
    m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; for (let k = 1; k < 6; k++) { m.beginPath(); m.moveTo(x + 5 + k * 3.7, y + 5); m.quadraticCurveTo(x + 5 + k * 3.7 + (k - 3) * 1.4, y + 17, x + 5 + k * 3.7, y + 29); m.stroke(); }
    for (const yy of [10, 24]) { m.fillStyle = '#2a2a30'; m.fillRect(x + 1.5 + (yy === 10 ? 1.6 : 1.6), y + yy, 29 - 3, 3); m.fillStyle = '#6a6a76'; for (let k = 0; k < 4; k++) m.fillRect(x + 6 + k * 6, y + yy + .8, 1.6, 1.4); }
    m.fillStyle = '#9a6a38'; m.beginPath(); m.ellipse(x + 16, y + 5, 11.5, 4, 0, 0, 6.3); m.fill(); m.strokeStyle = '#4a2c14'; m.lineWidth = 1; m.stroke(); m.fillStyle = 'rgba(120,20,40,.5)'; m.beginPath(); m.ellipse(x + 22, y + 17, 3, 5, .2, 0, 6.3); m.fill();
  }
  function vtCrate(m, x, y) { m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(x + 3, y + 26, 30, 5); m.fillStyle = '#7a5630'; m.fillRect(x + 1, y + 6, 30, 22); m.fillStyle = '#9a7240'; m.fillRect(x + 1, y + 6, 30, 5); m.strokeStyle = 'rgba(40,24,10,.4)'; m.lineWidth = 1; for (let k = 0; k < 4; k++) { m.beginPath(); m.moveTo(x + 2, y + 13 + k * 4); m.lineTo(x + 30, y + 13 + k * 4); m.stroke(); } m.strokeStyle = '#4a3418'; m.lineWidth = 2; m.strokeRect(x + 2, y + 8, 28, 19); m.beginPath(); m.moveTo(x + 2, y + 8); m.lineTo(x + 30, y + 27); m.stroke(); m.fillStyle = '#9a9aa4'; for (const [a, b] of [[4, 10], [28, 10], [4, 25], [28, 25]]) m.fillRect(x + a - 1, y + b - 1, 2, 2); }
  function vtPillar(m, x, y, col) { // a fluted column on a moulded base, with a carved capital and a crack
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x + 16, y + 28, 16, 5, 0, 0, 6.3); m.fill(); const g = m.createLinearGradient(x + 6, 0, x + 26, 0); g.addColorStop(0, vtRgb(vtDk(col, .66))); g.addColorStop(.4, vtRgb(vtDk(col, 1.14))); g.addColorStop(1, vtRgb(vtDk(col, .58))); m.fillStyle = g; m.fillRect(x + 7, y - 16, 18, 42);
    m.strokeStyle = 'rgba(0,0,0,.25)'; m.lineWidth = 1; for (let k = 1; k < 5; k++) { m.beginPath(); m.moveTo(x + 7 + k * 3.6, y - 16); m.lineTo(x + 7 + k * 3.6, y + 26); m.stroke(); }
    m.fillStyle = vtRgb(vtDk(col, .85)); m.fillRect(x + 3, y + 22, 26, 7); m.fillRect(x + 5, y + 19, 22, 4); m.fillRect(x + 3, y - 22, 26, 7); m.fillRect(x + 5, y - 17, 22, 3); m.fillStyle = 'rgba(255,255,255,.14)'; m.fillRect(x + 3, y - 22, 26, 1.5); m.fillRect(x + 3, y + 22, 26, 1.2);
    m.strokeStyle = 'rgba(0,0,0,.4)'; m.lineWidth = 1; m.beginPath(); m.moveTo(x + 18, y - 4); m.lineTo(x + 16, y + 2); m.lineTo(x + 19, y + 9); m.stroke(); m.fillStyle = 'rgba(70,100,50,.4)'; m.beginPath(); m.ellipse(x + 10, y + 24, 5, 2.4, 0, 0, 6.3); m.fill();
  }
  function vtArmour(m, x, y) { // a suit of plate on a stand, with a plume, and a halberd beside it
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x + 16, y + 29, 12, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#4a3a28'; m.fillRect(x + 6, y + 24, 20, 5); const s = m.createLinearGradient(x + 8, 0, x + 24, 0); s.addColorStop(0, '#7a7e8a'); s.addColorStop(.5, '#d0d4de'); s.addColorStop(1, '#7a7e8a');
    m.fillStyle = s; m.fillRect(x + 11, y + 14, 4, 11); m.fillRect(x + 17, y + 14, 4, 11); m.fillRect(x + 8, y + 2, 16, 14); m.beginPath(); m.arc(x + 16, y - 4, 6.4, 0, 6.3); m.fill(); m.fillStyle = '#16121a'; m.fillRect(x + 12, y - 5, 8, 2); m.fillRect(x + 15.4, y - 3, 1.2, 5); m.fillStyle = '#b8bcc8'; m.fillRect(x + 6, y + 2, 5, 5); m.fillRect(x + 21, y + 2, 5, 5);
    m.fillStyle = '#9a1e22'; m.beginPath(); m.moveTo(x + 16, y - 10); m.quadraticCurveTo(x + 24, y - 16, x + 22, y - 4); m.quadraticCurveTo(x + 20, y - 10, x + 16, y - 9); m.fill(); m.strokeStyle = '#d4a020'; m.lineWidth = 1; m.beginPath(); m.moveTo(x + 10, y + 12); m.lineTo(x + 22, y + 12); m.stroke();
    m.fillStyle = '#6a4a28'; m.fillRect(x + 27, y - 18, 2, 46); m.fillStyle = '#c8c8d0'; m.beginPath(); m.moveTo(x + 28, y - 24); m.lineTo(x + 33, y - 12); m.lineTo(x + 28, y - 8); m.lineTo(x + 23, y - 12); m.fill(); m.fillStyle = '#9a9aa4'; m.fillRect(x + 22, y - 13, 12, 2.2);
  }
  function vtRack(m, x, y, w) { // weapons on the wall: swords, spears and axes on two rails
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x + 2, y + 12, w, 5); m.fillStyle = '#4a3018'; m.fillRect(x, y + 10, w, 4); m.fillRect(x, y + 34, w, 4); m.fillStyle = '#6a4a28'; m.fillRect(x, y + 10, w, 1.4);
    for (let k = 0; k < w - 8; k += 11) { const r = hash(k, x), c = r > .66 ? 0 : r > .33 ? 1 : 2; m.fillStyle = '#6a4a28'; m.fillRect(x + 6 + k, c === 1 ? y - 8 : y + 2, 2, c === 1 ? 50 : 40);
      if (c === 1) { m.fillStyle = '#c8c8d0'; m.beginPath(); m.moveTo(x + 7 + k, y - 16); m.lineTo(x + 11 + k, y - 6); m.lineTo(x + 3 + k, y - 6); m.fill(); } else if (c === 2) { m.fillStyle = '#8a8a96'; m.beginPath(); m.moveTo(x + 8 + k, y + 2); m.quadraticCurveTo(x + 19 + k, y + 4, x + 17 + k, y + 14); m.lineTo(x + 8 + k, y + 10); m.fill(); m.fillStyle = 'rgba(255,255,255,.3)'; m.fillRect(x + 9 + k, y + 3, 7, 1); } else { const gg = m.createLinearGradient(x + 5 + k, 0, x + 9 + k, 0); gg.addColorStop(0, '#9a9aa6'); gg.addColorStop(.5, '#f0f2f8'); gg.addColorStop(1, '#9a9aa6'); m.fillStyle = gg; m.fillRect(x + 6 + k, y + 2, 3, 16); m.fillStyle = '#d4a020'; m.fillRect(x + 3 + k, y + 18, 9, 2.4); m.fillStyle = '#3a2418'; m.fillRect(x + 6.8 + k, y + 20, 2.4, 8); } } }
  function vtShield(m, x, y, c) { m.fillStyle = '#2a2a2e'; m.beginPath(); m.moveTo(x - 12, y - 13); m.lineTo(x + 12, y - 13); m.lineTo(x + 12, y + 3); m.quadraticCurveTo(x + 10, y + 16, x, y + 21); m.quadraticCurveTo(x - 10, y + 16, x - 12, y + 3); m.fill(); m.fillStyle = vtRgb(c); m.beginPath(); m.moveTo(x - 10, y - 11); m.lineTo(x + 10, y - 11); m.lineTo(x + 10, y + 3); m.quadraticCurveTo(x + 8, y + 12, x, y + 18); m.quadraticCurveTo(x - 8, y + 12, x - 10, y + 3); m.fill(); m.fillStyle = 'rgba(255,255,255,.12)'; m.fillRect(x - 10, y - 11, 6, 22); m.fillStyle = '#e8e0d0'; m.fillRect(x - 1.5, y - 11, 3, 29); m.fillRect(x - 10, y - 2, 20, 3); m.fillStyle = '#9a9aa4'; m.beginPath(); m.arc(x, y - 1, 3, 0, 6.3); m.fill(); }
  function vtCarpet(m, x, y0, y1, c, trim) { // a runner: border bands, repeating diamonds, fringe at the ends
    m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(x + 3, y0 + 2, 2 * TILE, y1 - y0); m.fillStyle = vtRgb(c); m.fillRect(x, y0, 2 * TILE, y1 - y0); m.fillStyle = trim; m.fillRect(x + 3, y0, 2.4, y1 - y0); m.fillRect(x + 2 * TILE - 5.4, y0, 2.4, y1 - y0); m.fillRect(x + 8, y0, 1.2, y1 - y0); m.fillRect(x + 2 * TILE - 9.2, y0, 1.2, y1 - y0);
    for (let yy = y0 + 14; yy < y1 - 8; yy += 26) { m.fillStyle = trim; m.beginPath(); m.moveTo(x + TILE, yy - 8); m.lineTo(x + TILE + 8, yy); m.lineTo(x + TILE, yy + 8); m.lineTo(x + TILE - 8, yy); m.fill(); m.fillStyle = vtRgb(vtDk(c, .7)); m.beginPath(); m.moveTo(x + TILE, yy - 4); m.lineTo(x + TILE + 4, yy); m.lineTo(x + TILE, yy + 4); m.lineTo(x + TILE - 4, yy); m.fill(); }
    m.fillStyle = 'rgba(0,0,0,.12)'; for (let yy = y0; yy < y1; yy += 3) m.fillRect(x, yy, 2 * TILE, 1); m.fillStyle = trim; for (let k = 0; k < 16; k++) { m.fillRect(x + 2 + k * 4, y0 - 3, 1.4, 3); m.fillRect(x + 2 + k * 4, y1, 1.4, 3); }
  }
  function vtSconce(m, x, y) { // a wall torch: soot above it, an iron bracket and ring, and a rag-wrapped brand (its flame is live: see vtGround)
    const g = m.createRadialGradient(x, y - 14, 2, x, y - 14, 30); g.addColorStop(0, 'rgba(10,6,4,.42)'); g.addColorStop(1, 'rgba(10,6,4,0)'); m.fillStyle = g; m.fillRect(x - 30, y - 50, 60, 52);
    m.fillStyle = '#2a2a30'; m.fillRect(x - 5, y + 12, 10, 3); m.beginPath(); m.moveTo(x - 3, y + 14); m.quadraticCurveTo(x - 3, y + 4, x, y + 4); m.quadraticCurveTo(x + 3, y + 4, x + 3, y + 14); m.fill(); m.strokeStyle = '#3a3a44'; m.lineWidth = 1.6; m.beginPath(); m.arc(x, y + 5, 4.4, 0, 6.3); m.stroke();
    m.fillStyle = '#5a3a1c'; m.fillRect(x - 1.8, y - 8, 3.6, 18); m.fillStyle = '#2a1a0e'; m.beginPath(); m.ellipse(x, y - 8, 3.8, 4.6, 0, 0, 6.3); m.fill(); m.strokeStyle = '#6a5a40'; m.lineWidth = .8; for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(x - 3.6, y - 10 + k * 2.4); m.lineTo(x + 3.6, y - 9 + k * 2.4); m.stroke(); }
  }
  function vtHearth(m, cx, Y, w, kind) { // a big fireplace: stone breast, oak mantel with things on it, an arched opening with voussoirs, andirons, a grate and logs on a bed of ash; poker and tongs beside it
    const hw = w / 2, forge = kind === 'forge', X0 = cx - hw - 16;
    vlStoneBlocks(m, X0, Y + 2, w + 32, 94, 20, 10, forge ? [120, 74, 58] : [96, 92, 102], Math.round(cx)); const sg = m.createLinearGradient(X0, 0, X0 + w + 32, 0); sg.addColorStop(0, 'rgba(0,0,0,.34)'); sg.addColorStop(.25, 'rgba(0,0,0,0)'); sg.addColorStop(.75, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,.34)'); m.fillStyle = sg; m.fillRect(X0, Y + 2, w + 32, 94);
    m.fillStyle = 'rgba(0,0,0,.38)'; m.fillRect(X0 - 4, Y + 27, w + 40, 6); m.fillStyle = '#5a3a20'; m.fillRect(X0 - 6, Y + 19, w + 44, 9); m.fillStyle = '#7a5230'; m.fillRect(X0 - 6, Y + 19, w + 44, 3); m.strokeStyle = 'rgba(40,24,10,.45)'; m.lineWidth = 1; for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(X0 - 4, Y + 22 + k * 2.5); m.lineTo(X0 + w + 34, Y + 22 + k * 2.5 + .5); m.stroke(); }
    if (!forge) { for (const dx of [-hw + 6, hw - 12]) { VT_CAND.push([cx + dx + 3, Y + 6]); m.fillStyle = '#d4a020'; m.fillRect(cx + dx, Y + 16, 6, 3); m.fillRect(cx + dx + 2, Y + 10, 2, 7); m.fillStyle = '#f2ecd8'; m.fillRect(cx + dx + 1.4, Y + 4, 3.2, 8); } m.fillStyle = '#c8c8d0'; m.beginPath(); m.moveTo(cx - 6, Y + 18); m.lineTo(cx - 4, Y + 10); m.lineTo(cx + 4, Y + 10); m.lineTo(cx + 6, Y + 18); m.fill(); m.fillStyle = '#d4a020'; m.fillRect(cx - 6, Y + 16, 12, 2); m.fillStyle = '#d8d4c8'; m.beginPath(); m.arc(cx + hw * .45, Y + 13, 4.6, 0, 6.3); m.fill(); m.fillStyle = '#16121a'; m.fillRect(cx + hw * .45 - 2.4, Y + 11, 1.8, 2); m.fillRect(cx + hw * .45 + .8, Y + 11, 1.8, 2); } // a goblet, candlesticks and a skull on the mantel
    const ow = w * .72, ox = cx - ow / 2, oy = Y + 34; m.fillStyle = '#7a766e'; m.beginPath(); m.rect(ox - 7, oy + ow / 2, ow + 14, 96 - 34 - ow / 2 + 2); m.arc(cx, oy + ow / 2, ow / 2 + 7, Math.PI, 0); m.fill();
    for (let k = 0; k < 11; k++) { const a = Math.PI + k / 11 * Math.PI, a1 = a + Math.PI / 11; m.fillStyle = k % 2 ? '#8e8a82' : '#6e6a64'; m.beginPath(); m.moveTo(cx + Math.cos(a) * ow / 2, oy + ow / 2 + Math.sin(a) * ow / 2); m.lineTo(cx + Math.cos(a) * (ow / 2 + 7), oy + ow / 2 + Math.sin(a) * (ow / 2 + 7)); m.lineTo(cx + Math.cos(a1) * (ow / 2 + 7), oy + ow / 2 + Math.sin(a1) * (ow / 2 + 7)); m.lineTo(cx + Math.cos(a1) * ow / 2, oy + ow / 2 + Math.sin(a1) * ow / 2); m.fill(); }
    const gg = m.createLinearGradient(0, oy, 0, Y + 96); gg.addColorStop(0, '#050303'); gg.addColorStop(.6, '#1a0c06'); gg.addColorStop(1, '#3a1a0a'); m.fillStyle = gg; m.beginPath(); m.rect(ox, oy + ow / 2, ow, 96 - 34 - ow / 2); m.arc(cx, oy + ow / 2, ow / 2, Math.PI, 0); m.fill();
    m.strokeStyle = 'rgba(80,50,36,.55)'; m.lineWidth = 1; for (let k = 0; k < 6; k++) { m.beginPath(); m.moveTo(ox, oy + ow / 2 + k * 9); m.lineTo(ox + ow, oy + ow / 2 + k * 9); m.stroke(); } const sg2 = m.createRadialGradient(cx, oy + 8, 4, cx, oy + 8, ow * .7); sg2.addColorStop(0, 'rgba(0,0,0,.7)'); sg2.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = sg2; m.fillRect(ox, oy, ow, 40); // soot-black back wall
    m.fillStyle = 'rgba(150,140,130,.55)'; m.beginPath(); m.ellipse(cx, Y + 91, ow * .42, 4.4, 0, 0, 6.3); m.fill(); // ash
    const log = (lx, ly, ang, len) => { m.save(); m.translate(lx, ly); m.rotate(ang); m.fillStyle = '#3a2210'; m.fillRect(-len / 2, -4.6, len, 9.2); m.fillStyle = '#5a3a1c'; m.fillRect(-len / 2, -4.6, len, 3); m.strokeStyle = 'rgba(20,10,4,.6)'; m.lineWidth = 1; for (let k = -len / 2 + 4; k < len / 2; k += 5) { m.beginPath(); m.moveTo(k, -4); m.lineTo(k + 2, 4); m.stroke(); } m.fillStyle = '#c8a060'; m.beginPath(); m.ellipse(len / 2, 0, 2.6, 4.6, 0, 0, 6.3); m.fill(); m.strokeStyle = '#8a6a38'; m.beginPath(); m.ellipse(len / 2, 0, 1.2, 2.4, 0, 0, 6.3); m.stroke(); m.restore(); };
    log(cx, Y + 84, 0, ow * .7); log(cx - 6, Y + 88, .28, ow * .62); log(cx + 7, Y + 89, -.3, ow * .6);
    m.strokeStyle = '#2a2a30'; m.lineWidth = 2; m.beginPath(); m.moveTo(ox + 5, Y + 92); m.lineTo(ox + ow - 5, Y + 92); m.stroke(); for (const dx of [ox + 7, ox + ow - 7]) { m.fillStyle = '#2a2a30'; m.fillRect(dx - 1.5, Y + 78, 3, 16); m.beginPath(); m.arc(dx, Y + 77, 3, 0, 6.3); m.fill(); } // grate and andirons
    for (let k = 0; k < 12; k++) { m.fillStyle = hash(k, 5) > .4 ? '#ff8a30' : '#ffc060'; m.fillRect(cx - ow * .36 + k * ow * .065, Y + 87 + hash(k, 2) * 4, 2, 1.6); } // glowing coals
    m.strokeStyle = '#2a2a30'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(cx + hw + 10, Y + 44); m.lineTo(cx + hw + 7, Y + 94); m.moveTo(cx + hw + 13, Y + 46); m.lineTo(cx + hw + 12, Y + 94); m.stroke(); m.beginPath(); m.arc(cx + hw + 10, Y + 42, 3, Math.PI, Math.PI * 1.9); m.stroke(); // poker and tongs
    if (forge) { m.fillStyle = '#5a3a1c'; m.beginPath(); m.moveTo(cx - hw - 12, Y + 74); m.lineTo(cx - hw - 12, Y + 90); m.lineTo(cx - hw - 34, Y + 90); m.fill(); m.fillStyle = '#8a5a30'; m.beginPath(); m.moveTo(cx - hw - 30, Y + 82); m.quadraticCurveTo(cx - hw - 20, Y + 70, cx - hw - 12, Y + 74); m.lineTo(cx - hw - 12, Y + 90); m.lineTo(cx - hw - 34, Y + 90); m.fill(); m.fillStyle = '#2a2a30'; m.fillRect(cx - hw - 12, Y + 80, 18, 3); }
    else { m.fillStyle = '#8a7a6a'; m.beginPath(); m.moveTo(cx - hw - 12, Y + 84); m.lineTo(cx - hw - 12, Y + 94); m.lineTo(cx - hw - 30, Y + 94); m.lineTo(cx - hw - 24, Y + 84); m.fill(); }
  }
  // ---------- the rooms ----------
  function vtSala(m, R) { const T = TILE, Y = R.fy * T; // GREAT HALL: a hearth, a window, banners, long tables, a red carpet, suits of armour and the side doors the guards use
    vtHearth(m, 2.7 * T, Y, 2.3 * T, 'hall'); vtWindow(m, 9.9 * T, Y + 8, 30, 62, '#bcd8f0'); vtShaft(m, 9.9 * T, 28, Y + 3 * T, (R.y1 + 1) * T, 'rgba(210,230,255,.12)');
    vtBanner(m, 8.5 * T, Y + 14, 22, 62, [140, 30, 34]); vtBanner(m, 11.5 * T, Y + 14, 22, 62, [36, 66, 120]);
    vtCarpet(m, 5.5 * T, R.y0 * T - 2, (R.y1 + 1) * T, [138, 24, 30], '#d4a020');
    for (const y of [75, 79]) { vtTable(m, 1 * T, y * T, 3 * T, true); vtTable(m, 9 * T, y * T, 3 * T, true); }
    for (const [x, y] of [[1, 73], [11, 73], [1, 80], [11, 80]]) vtArmour(m, x * T, y * T - 4);
    for (const [x, y] of [[0, 76]]) { vtSideDoor(m, x, y); vtSideDoor(m, 12, y); }
    // the way back: the door you came by, in the south wall
    const cx = 6.5 * T, Y2 = 82 * T; m.fillStyle = '#2e2a34'; m.fillRect(0, Y2, VT_C * T, 2 * T); vtArch(m, cx, Y2 + 2, 3 * T - 8, 2 * T - 2, '#7a5a30', '#4a4652'); m.fillStyle = '#3a2412'; m.fillRect(cx - 1.5 * T + 8, Y2 + 22, 3 * T - 16, 2 * T - 22); m.fillStyle = 'rgba(255,230,170,.35)'; m.fillRect(cx - 1.5 * T + 8, Y2 + 22, 3 * T - 16, 8);
  }
  function vtSideDoor(m, tx, ty) { const x = tx * TILE + (tx ? 0 : 0), y = ty * TILE; m.fillStyle = '#16121a'; m.fillRect(x, y - 6, TILE, 2.8 * TILE); m.fillStyle = '#4a2e18'; m.fillRect(x + 3, y, TILE - 6, 2.5 * TILE); for (let k = 0; k < 4; k++) { m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(x + 3, y + k * 20, TILE - 6, 1); } m.fillStyle = '#2a2a2e'; m.fillRect(x + 3, y + 14, TILE - 6, 4); m.fillRect(x + 3, y + 56, TILE - 6, 4); m.fillStyle = '#d4a020'; m.beginPath(); m.arc(tx ? x + 8 : x + TILE - 8, y + 40, 2.4, 0, 6.3); m.fill(); }
  function vtArm(m, R) { const T = TILE, Y = R.fy * T; // ARMOURY: racks of weapons, shields, a forge with bellows, an anvil, crates and straw dummies
    vtRack(m, 1.2 * T, Y + 22, 3.2 * T); for (const [x, c] of [[1.8, [140, 30, 34]], [2.8, [36, 66, 120]], [3.8, [30, 90, 50]]]) vtShield(m, x * T, Y + 11, c);
    vtHearth(m, 10.3 * T, Y, 2.3 * T, 'forge');
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(8 * T + 2, 64 * T + 24, 34, 6); m.fillStyle = '#3a3a40'; m.fillRect(8 * T + 9, 64 * T + 12, 18, 14); m.fillStyle = '#5a5a64'; m.fillRect(8 * T + 2, 64 * T + 6, 32, 7); m.beginPath(); m.moveTo(8 * T + 34, 64 * T + 6); m.lineTo(8 * T + 44, 64 * T + 10); m.lineTo(8 * T + 34, 64 * T + 13); m.fill(); m.fillStyle = 'rgba(255,255,255,.22)'; m.fillRect(8 * T + 3, 64 * T + 6, 30, 1.5); m.fillStyle = '#c85a20'; m.fillRect(8 * T + 14, 64 * T + 4, 12, 2); // the anvil, a hot bar on it
    for (const [x, y] of [[2, 66], [3, 66], [2, 67]]) vtCrate(m, x * T, y * T);
    for (const [x, y] of [[3, 63], [10, 67]]) { m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(x * T + 6, y * T + 26, 22, 5); m.fillStyle = '#6a4a28'; m.fillRect(x * T + 14, y * T - 2, 5, 30); m.fillStyle = '#b89858'; m.fillRect(x * T + 6, y * T + 2, 20, 16); m.fillStyle = 'rgba(0,0,0,.2)'; for (let k = 0; k < 4; k++) m.fillRect(x * T + 8 + k * 5, y * T + 3, 1, 14); m.fillStyle = '#7a5a30'; m.beginPath(); m.arc(x * T + 16, y * T - 4, 6, 0, 6.3); m.fill(); m.fillStyle = '#c8b888'; m.fillRect(x * T + 2, y * T + 4, 6, 3); m.fillRect(x * T + 24, y * T + 4, 6, 3); }
    vtBarrel(m, 11 * T, 67 * T - 2);
    m.fillStyle = 'rgba(0,0,0,.1)'; m.fillRect(5.5 * T, R.y0 * T, 2 * T, 8 * T);
  }
  function vtCoc(m, R) { const T = TILE, Y = R.fy * T; // KITCHEN: a huge hearth with a cauldron, shelves of jars, hanging hams and herbs, tables with bread, barrels and flour sacks
    vtHearth(m, 2.7 * T, Y, 2.3 * T, 'hall'); m.strokeStyle = '#2a2a30'; m.lineWidth = 2; m.beginPath(); m.moveTo(2.7 * T, Y + 36); m.lineTo(2.7 * T, Y + 60); m.stroke(); m.fillStyle = '#2a2a2e'; m.beginPath(); m.ellipse(2.7 * T, Y + 68, 14, 10, 0, 0, Math.PI); m.rect(2.7 * T - 14, Y + 60, 28, 8); m.fill(); m.fillStyle = '#4a4a52'; m.beginPath(); m.ellipse(2.7 * T, Y + 60, 14, 4.4, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(180,200,140,.5)'; m.beginPath(); m.ellipse(2.7 * T, Y + 60, 11, 2.6, 0, 0, 6.3); m.fill(); // a stew in the cauldron
    m.fillStyle = '#5a3a20'; m.fillRect(8.5 * T, Y + 12, 3.4 * T, 4); for (let k = 0; k < 7; k++) { const px = 8.8 * T + k * 15; m.strokeStyle = '#2a1a10'; m.lineWidth = 1; m.beginPath(); m.moveTo(px, Y + 16); m.lineTo(px, Y + 26); m.stroke(); if (k % 3 === 0) { m.fillStyle = '#c87a70'; m.beginPath(); m.ellipse(px, Y + 38, 6.4, 11, 0, 0, 6.3); m.fill(); m.fillStyle = '#e8a090'; m.fillRect(px - 2, Y + 29, 2, 6); } else if (k % 3 === 1) { m.fillStyle = '#3a3a40'; m.beginPath(); m.arc(px, Y + 34, 6.4, 0, 6.3); m.fill(); m.fillStyle = '#16121a'; m.fillRect(px - 4, Y + 28, 8, 2); } else { m.fillStyle = '#e8e0b0'; for (let q = 0; q < 3; q++) { m.beginPath(); m.arc(px - 3 + q * 3, Y + 29 + q * 3, 3.2, 0, 6.3); m.fill(); } m.fillStyle = '#5a7a3a'; m.fillRect(px - 1, Y + 26, 2, 4); } }
    for (const yy of [52, 74]) { m.fillStyle = '#4a3018'; m.fillRect(8.6 * T, Y + yy, 3.2 * T, 4); for (let k = 0; k < 6; k++) { m.fillStyle = ['#a8603a', '#c8a050', '#6a8a5a', '#b04a3a', '#7a5a9a'][k % 5]; m.fillRect(8.8 * T + k * 15, Y + yy - 10, 8, 10); m.fillStyle = '#3a2418'; m.fillRect(8.8 * T + k * 15 + 1, Y + yy - 12, 6, 2); } }
    for (const [x, y, w] of [[1, 53, 3], [9, 53, 3], [8, 56, 4]]) vtTable(m, x * T, y * T, w * T, false);
    for (const [x, y] of [[10, 53], [9.5, 56]]) { m.fillStyle = '#e0c890'; m.beginPath(); m.ellipse(x * T + 6, y * T + 5, 8, 4, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(120,70,20,.4)'; m.fillRect(x * T + 2, y * T + 3, 8, 1.4); } m.fillStyle = '#9a9aa6'; m.fillRect(2 * T, 53 * T + 3, 14, 3); m.fillStyle = '#6a4a28'; m.fillRect(2 * T + 14, 53 * T + 3, 6, 3);
    for (const [x, y] of [[1, 56], [1, 57], [11, 51], [11, 52]]) vtBarrel(m, x * T, y * T - 2);
    for (const [x, y] of [[11, 50], [10, 50]]) { m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(x * T + 2, y * T + 24, 30, 5); m.fillStyle = '#c8b078'; m.beginPath(); m.ellipse(x * T + 16, y * T + 16, 15, 12, 0, 0, 6.3); m.fill(); m.fillStyle = '#9a8454'; m.fillRect(x * T + 8, y * T + 8, 16, 3); m.fillStyle = 'rgba(255,255,255,.3)'; m.beginPath(); m.ellipse(x * T + 12, y * T + 12, 6, 3, 0, 0, 6.3); m.fill(); }
    m.fillStyle = '#3a3a40'; m.fillRect(6 * T + 6, 51 * T + 8, 14, 18); m.fillStyle = '#5a7a9a'; m.fillRect(6 * T + 8, 51 * T + 11, 10, 6);
  }
  function vtCap(m, R) { const T = TILE, Y = R.fy * T, gl = [['#d04a5a', '#e8c040'], ['#4a7ad0', '#e8e8f0'], ['#4aa860', '#e8c040']]; // CHAPEL: stained glass, coloured light, pews, an altar with candles and a cross, a lectern, a blue runner
    [2.6, 10.4].forEach((cx, i) => { const x0 = cx * T - 22, y0 = Y + 6; vtArch(m, cx * T, y0 - 2, 52, 84, '#1a161c', '#4a4652'); m.save(); m.beginPath(); m.rect(x0, y0 + 24, 44, 60); m.arc(cx * T, y0 + 24, 22, Math.PI, 0); m.clip(); for (let r = 0; r < 9; r++) for (let q = 0; q < 4; q++) { m.fillStyle = gl[(i + r + q) % 3][(r + q) % 2]; m.globalAlpha = .86; m.fillRect(x0 + q * 11, y0 + r * 9.5, 11, 9.5); } m.restore(); m.strokeStyle = '#1a1620'; m.lineWidth = 1.5; for (let q = 1; q < 4; q++) { m.beginPath(); m.moveTo(x0 + q * 11, y0 + 2); m.lineTo(x0 + q * 11, y0 + 84); m.stroke(); } m.fillStyle = '#6a6672'; m.fillRect(x0 - 5, y0 + 84, 54, 5);
      vtShaft(m, cx * T, 34, Y + 3 * T, (R.y1 + 1) * T, ['rgba(255,90,110,.1)', 'rgba(100,150,255,.1)'][i]); });
    vtCarpet(m, 5.5 * T, R.y0 * T - 2, (R.y1 + 1) * T, [42, 70, 138], '#e8e8f0');
    for (const x of [1, 8]) for (const y of [42, 45]) for (let j = 0; j < 4; j++) { m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect((x + j) * T + 2, y * T + 25, 30, 5); m.fillStyle = '#4a2e16'; m.fillRect((x + j) * T, y * T - 8, 32, 8); m.fillStyle = '#6a4222'; m.fillRect((x + j) * T, y * T + 8, 32, 17); m.fillStyle = '#8a5a30'; m.fillRect((x + j) * T, y * T + 8, 32, 4); m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect((x + j) * T + 31, y * T - 8, 1.5, 33); }
    { const ax = 10.5 * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(9 * T + 3, 39 * T + 26, 3 * T, 7); m.fillStyle = '#c8c4cc'; m.fillRect(9 * T, 39 * T - 2, 3 * T, 28); m.fillStyle = '#e8e4ec'; m.fillRect(9 * T - 3, 39 * T - 6, 3 * T + 6, 6); m.fillStyle = '#9a1e22'; m.fillRect(9 * T + 14, 39 * T + 2, 3 * T - 28, 14); m.fillStyle = '#d4a020'; m.fillRect(9 * T + 14, 39 * T + 2, 3 * T - 28, 1.6); m.fillRect(ax - 3, Y + 3 * T - 38, 6, 36); m.fillRect(ax - 12, Y + 3 * T - 30, 24, 5);
      for (const dx of [-38, 38]) { VT_CAND.push([ax + dx, 39 * T - 17]); m.fillStyle = '#e8e0c0'; m.fillRect(ax + dx - 3, 39 * T - 14, 6, 12); m.fillStyle = '#d4a020'; m.fillRect(ax + dx - 5, 39 * T - 4, 10, 3); }
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(2 * T + 3, 39 * T + 26, 28, 5); m.fillStyle = '#4a2e16'; m.fillRect(2 * T + 12, 39 * T + 8, 8, 20); m.fillStyle = '#6a4222'; m.fillRect(2 * T + 4, 39 * T + 2, 24, 8); m.fillStyle = '#e8e0c8'; m.fillRect(2 * T + 7, 39 * T, 8, 4); m.fillRect(2 * T + 17, 39 * T, 8, 4); } // the altar and a lectern with an open book
  }
  function vtCal(m, R) { const T = TILE, Y = R.fy * T; // DUNGEON: two barred cells with straw, chains and shackles, a skeleton, a rack, bones, damp
    for (const [x0, x1, sk] of [[1, 5, false], [8, 12, true]]) { const X = x0 * T + 3, W = (x1 - x0) * T - 6; m.fillStyle = '#0a080c'; m.fillRect(X, Y + 16, W, 5 * T - 16 + 0); const g = m.createLinearGradient(0, Y + 16, 0, 30 * T); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(40,30,20,.3)'); m.fillStyle = g; m.fillRect(X, Y + 16, W, 5 * T - 16);
      for (let k = 0; k < 40; k++) { m.save(); m.translate(X + 4 + hash(k, x0) * (W - 8), 28 * T + 4 + hash(x0, k) * 54); m.rotate(hash(k, 4) * 3); m.fillStyle = hash(k, 1) > .5 ? '#b8964a' : '#7a6030'; m.fillRect(0, 0, 9, 1.4); m.restore(); }
      m.fillStyle = '#8a7a5a'; m.fillRect(X + 6, 28 * T + 16, 50, 6); m.fillStyle = '#6a5a3a'; m.fillRect(X + 6, 28 * T + 22, 50, 3);
      if (sk) { const sx = X + W - 40, sy = 29 * T - 2; m.fillStyle = '#d8d4c8'; m.beginPath(); m.arc(sx, sy, 5.4, 0, 6.3); m.fill(); m.fillStyle = '#16121a'; m.fillRect(sx - 3, sy - 2, 2, 2.6); m.fillRect(sx + 1, sy - 2, 2, 2.6); m.fillStyle = '#d8d4c8'; m.fillRect(sx - 1, sy + 5, 2, 18); for (let r = 0; r < 4; r++) m.fillRect(sx - 6, sy + 8 + r * 3.4, 12, 1.4); m.fillRect(sx - 12, sy + 8, 24, 1.6); m.strokeStyle = '#3a3a42'; m.lineWidth = 2; m.beginPath(); m.moveTo(sx - 14, Y + 20); m.lineTo(sx - 12, sy + 8); m.moveTo(sx + 14, Y + 20); m.lineTo(sx + 12, sy + 8); m.stroke(); }
      m.fillStyle = '#2a2a30'; m.fillRect(X - 2, 30 * T - 40, W + 4, 5); for (let k = 0; k <= W / 11; k++) { m.fillStyle = '#34343c'; m.fillRect(X + 2 + k * 11, 30 * T - 40, 3.4, 40); m.fillStyle = 'rgba(255,255,255,.18)'; m.fillRect(X + 2 + k * 11, 30 * T - 40, 1, 40); } m.fillStyle = '#2a2a30'; m.fillRect(X - 2, 30 * T - 8, W + 4, 5); // the bars
      m.fillStyle = '#6a6a76'; m.fillRect(x0 === 1 ? X + W - 24 : X + 10, 30 * T - 28, 10, 8); m.fillStyle = '#2a2a2e'; m.fillRect(x0 === 1 ? X + W - 22 : X + 12, 30 * T - 24, 6, 4); } // a lock on the gate
    for (const x of [5.4, 6.5, 7.6]) { m.strokeStyle = '#3a3a42'; m.lineWidth = 2; for (let k = 0; k < 4; k++) { m.beginPath(); m.arc(x * T, Y + 8 + k * 6.4, 2.8, 0, 6.3); m.stroke(); } m.fillStyle = '#34343c'; m.fillRect(x * T - 5, Y + 34, 10, 5); }
    { const rx = 8 * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(rx + 2, 33 * T + 24, 2 * T, 6); m.fillStyle = '#4a3018'; m.fillRect(rx, 33 * T + 6, 2 * T, 8); m.fillRect(rx + 4, 33 * T + 12, 6, 14); m.fillRect(rx + 2 * T - 10, 33 * T + 12, 6, 14); m.fillStyle = '#6a4a28'; m.beginPath(); m.arc(rx - 4, 33 * T + 10, 7, 0, 6.3); m.fill(); m.fillStyle = '#2a2a2e'; m.fillRect(rx + 12, 33 * T + 2, 38, 3); m.strokeStyle = '#6a6a76'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(rx + 14, 33 * T + 6); m.lineTo(rx + 24, 33 * T + 18); m.moveTo(rx + 30, 33 * T + 6); m.lineTo(rx + 40, 33 * T + 18); m.stroke(); }
    for (const x of [2, 3]) vtBarrel(m, x * T, 34 * T - 2); for (let k = 0; k < 7; k++) { m.fillStyle = '#d8d4c8'; m.beginPath(); m.arc((4.6 + hash(k, 3) * 3.8) * T, (31 + hash(3, k) * 3) * T, 2.6, 0, 6.3); m.fill(); } m.fillStyle = 'rgba(70,110,170,.3)'; m.beginPath(); m.ellipse(6 * T, 32 * T, 26, 9, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(160,200,240,.3)'; m.beginPath(); m.ellipse(5.6 * T, 31.8 * T, 12, 3, 0, 0, 6.3); m.fill(); // a puddle
  }
  function vtGal(m, R) { const T = TILE, Y = R.fy * T; // GALLERY OF KINGS: statues of old kings in niches, banners, a long carpet, pillars; the great doors to the throne room
    for (const x of [2.1, 3.9, 9.1, 10.9]) { vtArch(m, x * T, Y + 8, 42, 84, '#1a161c', '#5a566a'); m.fillStyle = '#6a6672'; m.fillRect(x * T - 17, Y + 84, 34, 10); const sg = m.createLinearGradient(x * T - 10, 0, x * T + 10, 0); sg.addColorStop(0, '#8a8692'); sg.addColorStop(.5, '#d0ccd4'); sg.addColorStop(1, '#8a8692'); m.fillStyle = sg; m.fillRect(x * T - 10, Y + 46, 20, 40); m.fillRect(x * T - 7, Y + 26, 14, 22); m.beginPath(); m.arc(x * T, Y + 22, 6.6, 0, 6.3); m.fill(); m.fillStyle = '#d4a020'; m.fillRect(x * T - 7, Y + 12, 14, 4); for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(x * T - 7 + k * 5, Y + 12); m.lineTo(x * T - 5 + k * 5, Y + 7); m.lineTo(x * T - 3 + k * 5, Y + 12); m.fill(); } m.fillStyle = '#b0acb8'; m.fillRect(x * T - 2, Y + 30, 4, 44); m.fillStyle = '#d4a020'; m.fillRect(x * T - 6, Y + 38, 12, 2.4); }
    vtCarpet(m, 5.5 * T, R.y0 * T - 2, (R.y1 + 1) * T, [138, 24, 30], '#d4a020'); for (const x of [3, 10]) for (const y of [20, 23]) vtPillar(m, x * T, y * T, [196, 190, 184]);
    m.fillStyle = 'rgba(255,235,170,.06)'; m.fillRect(T, R.y0 * T, 11 * T, 7 * T);
  }
  function vtTro(m, R) { const T = TILE; // THRONE ROOM: marble, a red carpet up the dais, tall windows, huge banners, pillars, braziers and the throne, in front of a great crest
    for (const cx of [1.9, 11.1]) { vtWindow(m, cx * T, 6, 34, 82, '#8aa4d8'); vtShaft(m, cx * T, 30, 3 * T, 14 * T, 'rgba(150,180,255,.07)'); }
    vtBanner(m, 3.5 * T, 8, 26, 78, [140, 30, 34]); vtBanner(m, 9.5 * T, 8, 26, 78, [140, 30, 34]);
    vtCarpet(m, 5.5 * T, 6 * T, 15 * T, [138, 24, 30], '#d4a020');
    m.save(); m.translate(-1.5 * T, 0); { const dx = 5 * T, dw = 6 * T; for (const [yy, hh, ex, c] of [[5.2, .85, 8, '#8a8498'], [4.2, 1.05, 4, '#a09aae'], [3, 1.25, 0, '#b4aec4']]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(dx - ex + 3, yy * T + 3, dw + 2 * ex, hh * T); m.fillStyle = c; m.fillRect(dx - ex, yy * T, dw + 2 * ex, hh * T); m.fillStyle = 'rgba(255,255,255,.18)'; m.fillRect(dx - ex, yy * T, dw + 2 * ex, 1.6); m.fillStyle = 'rgba(0,0,0,.22)'; m.fillRect(dx - ex, (yy + hh) * T - 4, dw + 2 * ex, 4); } // the dais: three steps up
      vtCarpet(m, 7 * T, 3 * T + 2, 6.2 * T, [138, 24, 30], '#d4a020');
      m.fillStyle = 'rgba(0,0,0,.4)'; m.fillRect(6.9 * T, 4.7 * T, 2.2 * T, 12); m.fillStyle = '#7a1e24'; m.fillRect(5.9 * T, 0, 4.2 * T, 3 * T); m.fillStyle = '#d4a020'; m.fillRect(5.9 * T, 0, 4.2 * T, 3); // a great crest on the wall behind
      m.fillStyle = '#d4a020'; m.beginPath(); m.arc(8 * T, 1.2 * T, 14, 0, 6.3); m.fill(); m.fillStyle = '#7a1e24'; m.fillRect(8 * T - 2.4, .8 * T - 4, 4.8, 24); m.fillRect(8 * T - 9, 1.2 * T - 2, 18, 4.6);
      const tg = m.createLinearGradient(6.8 * T, 0, 9.2 * T, 0); tg.addColorStop(0, '#3a2210'); tg.addColorStop(.5, '#6a4222'); tg.addColorStop(1, '#3a2210'); m.fillStyle = tg; m.fillRect(6.7 * T, .75 * T, 2.6 * T, 3.7 * T); m.fillStyle = '#d4a020'; m.beginPath(); m.moveTo(6.6 * T, .8 * T); m.lineTo(7.2 * T, .15 * T); m.lineTo(7.8 * T, .62 * T); m.lineTo(8 * T, .02 * T); m.lineTo(8.2 * T, .62 * T); m.lineTo(8.8 * T, .15 * T); m.lineTo(9.4 * T, .8 * T); m.fill(); m.fillStyle = '#9a1e22'; m.fillRect(7 * T, 1.3 * T, 2 * T, 2.9 * T); m.fillStyle = '#d4a020'; for (let k = 0; k < 4; k++) { m.beginPath(); m.arc(7.2 * T, (1.5 + k * .7) * T, 2.2, 0, 6.3); m.arc(8.8 * T, (1.5 + k * .7) * T, 2.2, 0, 6.3); m.fill(); }
      m.fillStyle = '#4a2e16'; m.fillRect(6.2 * T, 3.4 * T, .7 * T, 1.9 * T); m.fillRect(9.1 * T, 3.4 * T, .7 * T, 1.9 * T); m.fillStyle = '#6a4222'; m.fillRect(6.9 * T, 4.1 * T, 2.2 * T, 1.2 * T); m.fillStyle = '#d4a020'; m.fillRect(6.2 * T, 3.4 * T, .7 * T, 3); m.fillRect(9.1 * T, 3.4 * T, .7 * T, 3); m.fillStyle = '#9a1e22'; m.fillRect(7 * T, 4.1 * T, 2 * T, 10); // the throne, seen from the front: back, arms, seat cushion
      m.fillStyle = '#4a2e16'; m.fillRect(7.3 * T, 5.35 * T, 1.4 * T, 8); m.fillStyle = '#d4a020'; m.fillRect(7.3 * T, 5.35 * T, 1.4 * T, 2); } m.restore();
    for (const [x, y] of [[3, 8], [10, 8], [3, 12], [10, 12]]) vtPillar(m, x * T, y * T, [200, 194, 190]);
    for (const x of [2, 10]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x * T + 16, 5 * T + 28, 16, 5, 0, 0, 6.3); m.fill(); m.fillStyle = '#3a3a42'; m.fillRect(x * T + 14, 5 * T + 6, 4, 22); for (const dx of [-8, 8]) { m.strokeStyle = '#3a3a42'; m.lineWidth = 3; m.beginPath(); m.moveTo(x * T + 16, 5 * T + 8); m.lineTo(x * T + 16 + dx, 5 * T + 28); m.stroke(); } m.fillStyle = '#5a5a64'; m.beginPath(); m.moveTo(x * T + 3, 5 * T - 8); m.lineTo(x * T + 29, 5 * T - 8); m.lineTo(x * T + 23, 5 * T + 8); m.lineTo(x * T + 9, 5 * T + 8); m.fill(); m.fillStyle = '#1a0e08'; m.beginPath(); m.ellipse(x * T + 16, 5 * T - 8, 13, 3.6, 0, 0, 6.3); m.fill(); } // two iron braziers
  }
  function vtPaint(m) {
    const T = TILE, b = document.createElement('canvas'); b.width = VT_C * T; b.height = VT_R * T; const c = b.getContext('2d'); VT_CAND.length = 0;
    c.fillStyle = '#16121a'; c.fillRect(0, 0, b.width, b.height);
    for (const R of VT_ROOMS) { vtFloor(c, R); vtFace(c, R); }
    vtTro(c, VT_ROOMS[0]); vtGal(c, VT_ROOMS[1]); vtCal(c, VT_ROOMS[2]); vtCap(c, VT_ROOMS[3]); vtCoc(c, VT_ROOMS[4]); vtArm(c, VT_ROOMS[5]); vtSala(c, VT_ROOMS[6]);
    for (const R of VT_ROOMS) if (R.fy > 0) vtDoor(c, R.fy, R.n === 'gal');
    c.fillStyle = '#16121a'; c.fillRect(0, 0, T, b.height); c.fillRect((VT_C - 1) * T, 0, T, b.height); for (let y = 0; y < VT_R * T; y += 22) { c.fillStyle = hash(y, 3) > .5 ? '#24202a' : '#1e1a24'; c.fillRect(0, y, T - 6, 20); c.fillRect((VT_C - 1) * T + 6, y, T - 6, 20); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(T - 8, y, 2, 20); c.fillRect((VT_C - 1) * T + 6, y, 2, 20); } // the side walls, seen from above
    vtSideDoor(c, 0, 76); vtSideDoor(c, 12, 76);
    for (const [x, y] of VT_TORCH) vtSconce(c, x * T, y * T);
    m.drawImage(b, 0, 0);
  }
  // ---------- live light: fires, torches and candles ----------
  function vtFire(x, by, w, time, seed, sc) { // a fire that is alive: an ember bed, tongues of four colours that sway at their own pace, sparks rising and now and then a puff of smoke
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const gl = ctx.createRadialGradient(x, by, 2, x, by, w * 1.7); gl.addColorStop(0, `rgba(255,150,50,${(.34 + .1 * Math.sin(time * 7 + seed)).toFixed(3)})`); gl.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = gl; ctx.fillRect(x - w * 1.7, by - w * 1.7, w * 3.4, w * 2.1);
    const n = Math.max(3, Math.round(w / 4.5));
    for (let k = 0; k < n; k++) {
      const u = n === 1 ? 0 : k / (n - 1) * 2 - 1, cx = x + u * w * .85, ph = time * (5.5 + hash(k, seed) * 3.5) + k * 2.1 + seed, lift = .6 + .4 * Math.sin(ph) * Math.sin(ph * .63 + k), hgt = (1 - Math.abs(u) * .55) * (28 + hash(k, seed + 3) * 22) * sc * lift, sway = Math.sin(ph * .8 + k) * w * .13, bw = (w / n * 1.5 + 2) * (1 - Math.abs(u) * .2);
      for (const [col, s, wd] of [['rgba(190,40,8,.5)', 1, 1], ['rgba(255,110,24,.72)', .78, .8], ['rgba(255,185,55,.82)', .55, .55], ['rgba(255,244,190,.9)', .3, .3]]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - bw * wd, by); ctx.quadraticCurveTo(cx - bw * wd * 1.1, by - hgt * s * .55, cx + sway * s, by - hgt * s); ctx.quadraticCurveTo(cx + bw * wd * 1.1, by - hgt * s * .55, cx + bw * wd, by); ctx.fill(); }
    }
    for (let k = 0; k < 9; k++) { const ph = (time * (.5 + hash(k, seed + 1) * .6) + hash(k, seed + 2)) % 1, sx = x + (hash(k, seed + 4) - .5) * w * 1.4 + Math.sin(time * 3 + k) * 5 * ph, sy = by - 8 - ph * (46 + hash(k, seed + 5) * 44) * sc; ctx.fillStyle = `rgba(255,${180 + hash(k, 3) * 60 | 0},80,${((1 - ph) * .9).toFixed(3)})`; ctx.fillRect(sx, sy, 1.6, 1.6); }
    ctx.restore(); if (Math.random() < .03) smoke.push({ x: x + (Math.random() - .5) * w, y: by - 34 * sc, vx: 4, vy: -16, life: 0, max: 2, size: 3 + Math.random() * 3 });
  }
  function vtGround(time) { // fires and candles, the great doors, the marks of the king's blows
    const T = TILE, V = city.vt; ctx.save();
    const glow = (x, y, r, a) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(255,170,70,${a})`); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
    VT_TORCH.forEach(([x, y], k) => { vtFire(x * T, y * T - 9, 4.2, time, k * 3, .34); glow(x * T, y * T + 26, 82 + Math.sin(time * 6 + k) * 4, .17); });
    for (const [cx, Y, w, sc, a] of [[2.7, 69, 22, 1.4, .26], [10.3, 58, 21, 1.5, .3], [2.7, 47, 22, 1.4, .26]]) { vtFire(cx * T, Y * T + 86, w, time, cx * 7 + Y, sc); glow(cx * T, Y * T + 4 * T, 170, a); }
    for (const [x, y] of VT_CAND) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const h = 5 + Math.sin(time * 11 + x) * 1.2; ctx.fillStyle = 'rgba(255,190,70,.9)'; ctx.beginPath(); ctx.moveTo(x - 1.6, y + 1); ctx.quadraticCurveTo(x - 2, y - h * .5, x, y - h); ctx.quadraticCurveTo(x + 2, y - h * .5, x + 1.6, y + 1); ctx.fill(); ctx.fillStyle = 'rgba(255,250,200,.9)'; ctx.fillRect(x - .6, y - 2, 1.2, 3); ctx.restore(); glow(x, y, 30, .1); }
    for (const x of [2, 10]) { vtFire(x * T + 16, 5 * T - 9, 11, time, x * 9, .78); glow(x * T + 16, 5 * T, 120, .22); } // the throne room's braziers
    if (V) { // the great doors of the throne room: open while you come, they slam shut behind you
      const k = V.door, gx = 5 * T, w = 1.5 * T * Math.max(.02, k); ctx.fillStyle = '#4a2e18'; ctx.fillRect(gx, 15 * T + 4, w, 20); ctx.fillRect(gx + 3 * T - w, 15 * T + 4, w, 20); ctx.fillStyle = '#2a2a2e'; for (const xx of [gx + 8, gx + 3 * T - 12]) ctx.fillRect(xx, 15 * T + 4, 4, 20); ctx.fillStyle = '#d4a020'; if (k > .95) ctx.fillRect(gx + 1.5 * T - 3, 15 * T + 4, 6, 20); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(gx, 15 * T + 24, 3 * T, 4);
    }
    ctx.restore(); kgGround();
  }
  // ----- the defenders: each group comes out as you reach its row -----
  const VT_EV = [ // at: the row you reach (going up); who: [type, tile x, tile y]
    { at: 78.5, say: '¡Intruso en el torreón! ¡A las armas!', who: [['knight', 1.7, 76.4], ['squire', 1.7, 77.8], ['knight', 11.3, 76.4], ['archer', 11.3, 77.8]] },
    { at: 66.5, say: '¡Las armas, a mí!', who: [['knight', 2.6, 62.6], ['knight', 4.4, 62.6], ['squire', 9.6, 64.8], ['knight', 6.5, 61.8]] },
    { at: 63, who: [['archer', 2.4, 67.4], ['archer', 10, 65.6]] },
    { at: 55.5, say: '¡Que no pase de la cocina!', who: [['squire', 4.5, 52], ['squire', 8.5, 52], ['archer', 10.6, 55], ['healer', 6.5, 51.4]] },
    { at: 44.5, say: '¡Profanador! ¡Esto es lugar sagrado!', who: [['healer', 9.2, 41], ['healer', 10.6, 41], ['knight', 4.6, 41.4], ['knight', 3.6, 44]] },
    { at: 33.5, say: '¡Guardias del calabozo!', who: [['knight', 5, 30.8], ['knight', 8, 30.8], ['archer', 2.4, 34], ['archer', 10.6, 34], ['knight', 6.5, 32.6]] },
    { at: 23.5, say: 'La Guardia Real te cierra el paso.', who: [['knight', 5, 20], ['knight', 8, 20], ['knight', 6.5, 21.8], ['squire', 2.5, 22], ['squire', 10.5, 22], ['healer', 6.5, 19]] },
  ];
  function vtEvents() {
    const V = city.vt, d = dragon;
    while (V.ev < VT_EV.length && d.y < VT_EV[V.ev].at * TILE) {
      const E = VT_EV[V.ev++], n0 = heroes.length;
      for (const [type, tx, ty] of E.who) { const x = tx * TILE, y = ty * TILE; spawnHero(type, x, y); const h = heroes[heroes.length - 1]; h.face = d.x < x ? -1 : 1; for (let q = 0; q < 5; q++) smoke.push({ x: x + (Math.random() - .5) * 14, y: y + 4, vx: (Math.random() - .5) * 30, vy: -12, life: 0, max: .6, size: 4 }); }
      if (E.say && heroes[n0]) kgSay(V, heroes[n0], 'GUARDIA', E.say, 2.6);
    }
  }
  function vtEnter() { for (const [x, y] of [[5, 52], [8, 55], [6, 51.6], [7, 56], [4, 75.5], [9, 77.5]]) citizens.push({ x: x * TILE, y: y * TILE, vx: 0, vy: 0, t: Math.random() * 5, face: 1, scared: 0, look: Math.floor(Math.random() * 6), say: 0, wT: 0, down: 0, burnT: 0, charred: false, summons: 0, cast: 0, villager: true }); // cooks and servants
    city.vt = { ev: 0, ph: 'walk', t: 0, door: 0, glow: 0, gx: 6.5 * TILE, gy: 4 * TILE, sol: [], king: null, et: 0, cr: [], once: {} }; kgSpawn(city.vt); kgCard(city.vt, 'TORREÓN DE VALDORIA', 'Sube hasta el trono', 3.4); }
  function vtUpdate(dt) {
    const V = city.vt; if (!V) return; const d = dragon;
    if (V.ph === 'walk') { vtEvents(); if (d.y < 12.6 * TILE && !d.dead) kgIntroStart(V); }
    kgUpdate(dt, V);
    if (V.ph === 'won') { V.et += dt; if (V.et > 7 && !trans) travel('dungeon'); }
  }
  registerMap({ id: 'v2torreon', challenge: true, hidden: true, name: 'Torreón de Valdoria', label: '🏰 Torreón', ico: '👑', boss: 'El Rey Valdo', region: 'Viajes 2.0', level: 12, xp: 400, wave: 6,
    grid: () => VT_GRID, paint: m => vtPaint(m), fights: [], citizens: 0, start: { x: 6.5, y: 80.6 }, testStart: { x: 6.5, y: 19 }, greeting: ' ', bg: '#16121a', light: () => 'rgba(18,10,24,0.2)',
    onEnter: () => vtEnter(), update: dt => vtUpdate(dt), drawGround: t => vtGround(t), drawWorld: t => kgWorld(t), drawHud: top => kgHud(top) });
