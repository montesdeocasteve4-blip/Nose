  // ===== Viajes 2.0 · Valdoria (1 de 2): el pueblo. Casas medievales a ambos lados de un camino que serpentea, plaza con pozo y mercado, estanque, campos y gallinas =====
  const VL_C = 112, VL_R = 24;
  const vlWave = x => 6.3 + 1.7 * Math.sin(x * .16) + .7 * Math.sin(x * .07 + 1);
  const vlPath = x => { if (x < 64) return vlWave(x); const t = Math.min(1, (x - 64) / 13), k = t * t * (3 - 2 * t); return vlWave(x) + (21.5 - vlWave(x)) * k; }; // centre row of the road at column x (in tiles): at the end it bends down to cross the river and pass in front of the castle
  // the end of the town: a small river with a stone bridge, a drawbridge and the castle gatehouse
  const VL_CASTLE = { x0: 82, keepY: 3, wallY: 15, gate: 96 }; // the castle: from column x0 to the end; the keep's front at row keepY, the curtain wall on rows wallY..wallY+1, the gate on 2 columns from `gate`
  const VL_RIVER = { wx: 80.5, sy: 18.5, half: 1.5, jetty: 7 }; // the river guarding the castle: down its west side (column wx), then past its front (row sy)
  const VL_RIVER_PTS = (() => { const p = [], R = VL_RIVER, cr = 3; for (let y = -1; y <= R.sy - cr; y += .25) p.push([R.wx, y]); for (let a = Math.PI; a >= Math.PI / 2; a -= .08) p.push([R.wx + cr + Math.cos(a) * cr, R.sy - cr + Math.sin(a) * cr]); for (let x = R.wx + cr; x <= VL_C + 1; x += .25) p.push([x, R.sy]); return p; })();
  const vlRiverD = (x, y) => { let b = 99; for (const [px, py] of VL_RIVER_PTS) { const d = Math.hypot(x - px, y - py); if (d < b) b = d; } return b; }; // distance (tiles) to the river's middle
  const VL_ROAD_END = VL_CASTLE.gate + 2.3; // the road ends at the drawbridge
  // houses (tiles, both ends included): roof = tiles colour set, wall = timber | stone, sh = shutters colour, ch = chimney
  const VL_HOUSES = [
    { x0: 6, y0: 2, x1: 8, y1: 4, roof: 'brown', wall: 'timber', sh: '#3d7a3a', ch: false },
    { x0: 11, y0: 1, x1: 14, y1: 3, roof: 'red', wall: 'timber', sh: '#2f5f8a', ch: true },
    { x0: 16, y0: 1, x1: 18, y1: 3, roof: 'slate', wall: 'stone', sh: '#8a2f2f', ch: true },
    { x0: 43, y0: 1, x1: 46, y1: 3, roof: 'red', wall: 'stone', sh: '#3d7a3a', ch: true },
    { x0: 48, y0: 1, x1: 51, y1: 3, roof: 'straw', wall: 'timber', sh: '#7a5a2a', ch: false },
    { x0: 2, y0: 10, x1: 5, y1: 12, roof: 'slate', wall: 'timber', sh: '#7a3a6a', ch: true },
    { x0: 8, y0: 11, x1: 11, y1: 13, roof: 'red', wall: 'timber', sh: '#2f5f8a', ch: true },
    { x0: 20, y0: 9, x1: 23, y1: 11, roof: 'brown', wall: 'stone', sh: '#2f5f8a', ch: true },
    { x0: 44, y0: 10, x1: 47, y1: 12, roof: 'slate', wall: 'timber', sh: '#8a2f2f', ch: true },
    { x0: 55, y0: 9, x1: 58, y1: 11, roof: 'red', wall: 'timber', sh: '#3d7a3a', ch: true },
    { x0: 61, y0: 7, x1: 64, y1: 9, roof: 'brown', wall: 'timber', sh: '#7a3a6a', ch: false },
    { x0: 48, y0: 14, x1: 52, y1: 16, roof: 'straw', wall: 'barn', sh: '#7a5a2a', ch: false }, // the barn
  ];
  for (const H of VL_HOUSES) H.back = H.wall !== 'barn' && vlPath((H.x0 + H.x1 + 1) / 2) < H.y0; // below the road: the door is on the far side, facing the road
  const VL_WELL = { x: 32, y: 8 }, VL_STALLS = [{ x: 27, y: 7, c: '#c83a3a' }, { x: 36, y: 8, c: '#2f6fb8' }];
  const VL_POND = { x0: 28, y0: 12, x1: 33, y1: 15 };
  const VL_TREES = [[3, 3], [21, 2], [24, 2], [29, 2], [34, 2], [38, 2], [55, 2], [59, 2], [64, 2], [3, 15], [6, 15], [10, 16], [26, 16], [37, 12], [41, 15], [54, 15], [67, 15], [66, 12], [39, 9], [4, 19], [8, 21], [12, 19], [16, 21], [20, 19], [50, 19], [54, 21], [58, 19], [62, 21], [47, 21], [66, 19], [70, 21]];
  const VL_FIELD2 = { x0: 25, y0: 18, x1: 44, y1: 21 }, VL_FIELD = { x0: 14, y0: 13, x1: 24, y1: 16 }, VL_GARDEN = { x0: 58, y0: 13, x1: 65, y1: 16 };
  const VL_HAY = [[42, 13], [44, 14], [42.5, 15.5]];
  const VL_GRID = (() => {
    const g = [];
    for (let y = 0; y < VL_R; y++) g.push(new Array(VL_C).fill('.'));
    for (let x = 0; x < VL_C; x++) { g[0][x] = '#'; g[VL_R - 1][x] = '#'; }
    for (let y = 0; y < VL_R; y++) { g[y][0] = '#'; g[y][VL_C - 1] = '#'; }
    for (const H of VL_HOUSES) for (let y = H.y0; y <= H.y1; y++) for (let x = H.x0; x <= H.x1; x++) g[y][x] = 'D';
    for (let y = VL_POND.y0 + 1; y < VL_POND.y1; y++) for (let x = VL_POND.x0 + 1; x < VL_POND.x1; x++) g[y][x] = 'W';
    for (const [x, y] of VL_TREES) g[y][x] = 'D';
    for (let y = 1; y < VL_R - 1; y++) for (let x = 70; x < VL_C - 1; x++) if (vlRiverD(x + .5, y + .5) < VL_RIVER.half && !(x >= VL_CASTLE.gate && x < VL_CASTLE.gate + 2 && y > VL_CASTLE.wallY)) g[y][x] = 'W';
    { const C = VL_CASTLE; // walls and keep are solid; the courtyard is open; the moat is water, but for the drawbridge; the gate passes through the wall
      for (let y = 0; y <= C.wallY + 1; y++) for (let x = C.x0; x < VL_C; x++) g[y][x] = 'D';
      for (let y = C.keepY; y < C.wallY; y++) for (let x = C.x0 + 2; x < VL_C - 2; x++) g[y][x] = '.';
      for (let y = C.wallY; y <= C.wallY + 2; y++) for (let x = C.gate; x < C.gate + 2; x++) g[y][x] = '.'; }
    { const T0 = VL_CASTLE.x0 + 2, ky = VL_CASTLE.keepY + 1; for (let y = ky; y < ky + 3; y++) for (let x = T0; x < T0 + 5; x++) g[y][x] = 'D'; for (let y = ky; y < ky + 3; y++) for (let x = VL_C - 6; x < VL_C - 2; x++) g[y][x] = 'D'; } // stables and smithy
    g[VL_WELL.y][VL_WELL.x] = 'D'; for (const S of VL_STALLS) { g[S.y][S.x] = 'D'; g[S.y][S.x + 1] = 'D'; }
    return g.map(r => r.join(''));
  })();
  function vlGrass(m) { // soft patches of green (no visible tiles), tufts and a few flowers
    const W = VL_C * TILE, Hh = VL_R * TILE;
    m.fillStyle = '#5e8a40'; m.fillRect(0, 0, W, Hh);
    for (let k = 0; k < 900; k++) { const r = hash(k * 7 + 1, k * 3 + 2); m.fillStyle = r > .5 ? 'rgba(110,150,70,.18)' : 'rgba(50,90,40,.18)'; m.beginPath(); m.arc(hash(k, 11) * W, hash(11, k) * Hh, 14 + r * 30, 0, 6.3); m.fill(); }
    for (let k = 0; k < 2600; k++) { const x = hash(k * 5, 31) * W, y = hash(31, k * 5) * Hh, r = hash(k, k + 7); m.fillStyle = r > .5 ? 'rgba(150,190,90,.6)' : 'rgba(40,70,30,.45)'; m.fillRect(x, y, 1.5, 3); m.fillRect(x + 2, y + 1, 1.5, 2); }
    for (let k = 0; k < 160; k++) { const x = hash(k * 9, 77) * W, y = hash(77, k * 9) * Hh; m.fillStyle = ['#f4e46a', '#f2f2f2', '#d873b8', '#8ab8ff'][k % 4]; m.fillRect(x, y, 3, 3); m.fillStyle = '#ffd34a'; m.fillRect(x + 1, y + 1, 1, 1); }
  }
  function vlRoadLine(m) { m.beginPath(); for (let x = 0; x <= VL_ROAD_END * TILE; x += 4) { const y = vlPath(x / TILE) * TILE; if (x) m.lineTo(x, y); else m.moveTo(x, y); } }
  function vlRoadN(x) { const s = (vlPath(x + .05) - vlPath(x - .05)) / .1, l = Math.hypot(s, 1); return [-s / l, 1 / l, l]; } // the road's normal at column x (and 1/cos of its slope)
  function vlRoadSide(m, side, hw) { m.beginPath(); for (let x = 0; x <= VL_ROAD_END * TILE; x += 4) { const [nx, ny] = vlRoadN(x / TILE); m.lineTo(x + nx * side * hw, vlPath(x / TILE) * TILE + ny * side * hw); } }
  function vlRoad(m) { // a winding cobbled road with a worn dirt edge; its width is measured across it, so it keeps the same width on the slopes
    m.save(); m.lineCap = 'round'; m.lineJoin = 'round';
    vlRoadLine(m); m.strokeStyle = 'rgba(120,96,60,.7)'; m.lineWidth = 3.1 * TILE; m.stroke(); // trodden dirt
    vlRoadLine(m); m.strokeStyle = '#6a6258'; m.lineWidth = 2.6 * TILE; m.stroke(); // grout between stones
    m.restore(); m.save();
    const hw = 1.25 * TILE; m.beginPath(); // clip to the road: an outline made from the centre line and its normals
    for (let x = 0; x <= VL_ROAD_END * TILE; x += 4) { const [nx, ny] = vlRoadN(x / TILE); m.lineTo(x - nx * hw, vlPath(x / TILE) * TILE - ny * hw); }
    for (let x = VL_ROAD_END * TILE; x >= 0; x -= 4) { const [nx, ny] = vlRoadN(x / TILE); m.lineTo(x + nx * hw, vlPath(x / TILE) * TILE + ny * hw); }
    m.closePath(); m.clip();
    for (let j = 0; j < VL_R * 4; j++) for (let i = 0; i < VL_C * 4; i++) {
      const x = i * 8 + (j % 2) * 4 + (hash(i, j) - .5) * 2, y = j * 8 + (hash(j, i) - .5) * 2, r = hash(i * 7 + 3, j * 11 + 1), b = 112 + r * 30 | 0;
      if (Math.abs(y / TILE - vlPath(x / TILE)) / vlRoadN(x / TILE)[2] > 1.4) continue;
      m.fillStyle = `rgb(${b},${b - 8},${b - 20})`; m.beginPath(); m.ellipse(x + 4, y + 4, 3.4, 3, 0, 0, 6.3); m.fill();
      m.fillStyle = 'rgba(255,255,255,.12)'; m.fillRect(x + 2, y + 2, 3, 1);
    }
    m.restore();
    m.save(); for (const s of [-1, 1]) { vlRoadSide(m, s, hw); m.strokeStyle = 'rgba(60,46,30,.45)'; m.lineWidth = 3; m.stroke(); } m.restore(); // a soft shade along both edges
  }
  function vlBorder(m) { // the edges: a low stone wall below, a hedge with trees above
    for (let x = 0; x < VL_C; x++) for (const y of [0, VL_R - 1]) {
      const px = x * TILE, py = y * TILE;
      m.fillStyle = '#3c5a2c'; m.fillRect(px, py, TILE, TILE);
      for (let k = 0; k < 4; k++) { const r = hash(x * 5 + k, y + 3); m.fillStyle = r > .5 ? '#4e7238' : '#2f4a22'; m.beginPath(); m.arc(px + 4 + k * 8, py + 10 + r * 14, 8 + r * 4, 0, 6.3); m.fill(); }
    }
    for (let y = 0; y < VL_R; y++) for (const x of [0, VL_C - 1]) { m.fillStyle = '#2f4a22'; m.fillRect(x * TILE, y * TILE, TILE, TILE); }
  }
  const VL_ROOFS = { red: [150, 62, 40, '#7a2e1e', '#5a2216'], brown: [130, 88, 52, '#5e3e22', '#40280f'], slate: [84, 92, 112, '#3e4456', '#2a2e3c'], straw: [206, 170, 104, '#9a7840', '#7a5a2a'] };
  function vlHouse(m, H, n) { // a medieval house, seen like the old ones: a roof on top and the front wall below
    const RF = VL_ROOFS[H.roof], px = H.x0 * TILE, py = H.y0 * TILE, w = (H.x1 - H.x0 + 1) * TILE, h = (H.y1 - H.y0 + 1) * TILE, wallH = 40, roofH = h - wallH;
    m.fillStyle = 'rgba(0,0,0,.28)'; m.fillRect(px + 4, py + h, w, 7); // shadow on the ground
    // stone footing
    for (let k = 0; k < w; k += 10) { const r = hash(k, 77); m.fillStyle = `rgb(${110 + r * 30 | 0},${104 + r * 28 | 0},${96 + r * 24 | 0})`; m.fillRect(px + k, py + h - 7, 9, 7); }
    if (H.wall === 'stone') { // grey stone blocks
      for (let row = 0; row * 7 < wallH - 7; row++) for (let k = -1; k * 14 < w; k++) { const r = hash(k + n * 9, row + 50); m.fillStyle = `rgb(${128 + r * 30 | 0},${122 + r * 28 | 0},${112 + r * 24 | 0})`; m.fillRect(Math.max(px, px + k * 14 + (row % 2) * 7), py + roofH + row * 7, 13, 6); }
      m.fillStyle = '#4a423c'; m.fillRect(px, py + roofH, w, 2);
    } else if (H.wall === 'barn') { // red planks with white crossed doors
      m.fillStyle = '#8a3428'; m.fillRect(px, py + roofH, w, wallH - 7);
      m.fillStyle = 'rgba(0,0,0,.2)'; for (let k = 0; k < w; k += 6) m.fillRect(px + k, py + roofH, 1, wallH - 7);
    } else { // plaster wall with a dark timber frame
      m.fillStyle = '#e6d8b8'; m.fillRect(px, py + roofH, w, wallH - 7);
      for (let k = 0; k < 40; k++) { m.fillStyle = 'rgba(120,100,70,.12)'; m.fillRect(px + hash(k + n, 3) * w, py + roofH + hash(3, k + n) * (wallH - 9), 3, 2); }
      m.fillStyle = '#5a3a20';
      m.fillRect(px, py + roofH, w, 3); m.fillRect(px, py + h - 10, w, 3);
      for (const k of [0, 30, w / 2 - 12, w / 2 + 9, w - 33, w - 4]) m.fillRect(px + k, py + roofH, 4, wallH - 7);
      m.save(); m.lineWidth = 3; m.strokeStyle = '#5a3a20'; m.beginPath(); // diagonal braces
      m.moveTo(px + 4, py + h - 10); m.lineTo(px + 30, py + roofH + 3); m.moveTo(px + w - 4, py + h - 10); m.lineTo(px + w - 30, py + roofH + 3); m.stroke(); m.restore();
    }
    if (H.wall === 'barn') { // big double door instead of the small one and the windows
      const bdx = px + w / 2 - 20, bdy = py + roofH + 4;
      m.fillStyle = '#5e2018'; m.fillRect(bdx, bdy, 40, wallH - 11); m.strokeStyle = '#e8dcc0'; m.lineWidth = 2; m.strokeRect(bdx, bdy, 20, wallH - 11); m.strokeRect(bdx + 20, bdy, 20, wallH - 11);
      m.beginPath(); m.moveTo(bdx, bdy); m.lineTo(bdx + 20, bdy + wallH - 11); m.moveTo(bdx + 20, bdy); m.lineTo(bdx, bdy + wallH - 11); m.moveTo(bdx + 20, bdy); m.lineTo(bdx + 40, bdy + wallH - 11); m.moveTo(bdx + 40, bdy); m.lineTo(bdx + 20, bdy + wallH - 11); m.stroke();
    }
    const dx = px + w / 2 - 8, dy = py + h - 30;
    if (H.wall !== 'barn') {
    if (H.back) { // the back wall: a small round window where the door would be
      m.fillStyle = '#5a3a20'; m.beginPath(); m.arc(px + w / 2, py + roofH + 15, 7, 0, 6.3); m.fill(); m.fillStyle = '#ffd98a'; m.beginPath(); m.arc(px + w / 2, py + roofH + 15, 5, 0, 6.3); m.fill();
      m.fillStyle = '#5a3a20'; m.fillRect(px + w / 2 - 5, py + roofH + 14, 10, 1.5); m.fillRect(px + w / 2 - .75, py + roofH + 10, 1.5, 10);
    } else {
    // door: an arch of planks, iron bands and a ring
    m.fillStyle = '#3e2a18'; m.beginPath(); m.moveTo(dx - 2, py + h - 7); m.lineTo(dx - 2, dy + 6); m.arc(dx + 8, dy + 6, 10, Math.PI, 0); m.lineTo(dx + 18, py + h - 7); m.fill();
    m.fillStyle = '#6e4a2a'; m.beginPath(); m.moveTo(dx, py + h - 7); m.lineTo(dx, dy + 6); m.arc(dx + 8, dy + 6, 8, Math.PI, 0); m.lineTo(dx + 16, py + h - 7); m.fill();
    m.fillStyle = 'rgba(0,0,0,.25)'; for (const k of [4, 8, 12]) m.fillRect(dx + k, dy, 1, 23);
    m.fillStyle = '#2a2a2e'; m.fillRect(dx, dy + 8, 16, 2); m.fillRect(dx, dy + 17, 16, 2);
    m.strokeStyle = '#c8a040'; m.lineWidth = 1; m.beginPath(); m.arc(dx + 12, dy + 13, 2, 0, 6.3); m.stroke();
    m.fillStyle = '#8a8478'; m.fillRect(dx - 3, py + h - 6, 22, 4); // step
    }
    // two windows with shutters and a flower box
    for (const wx of [px + 9, px + w - 27]) {
      const wy = py + roofH + 9;
      m.fillStyle = '#5a3a20'; m.fillRect(wx - 1, wy - 1, 20, 14);
      m.fillStyle = '#ffd98a'; m.fillRect(wx + 1, wy + 1, 16, 10);
      m.fillStyle = 'rgba(255,180,80,.5)'; m.fillRect(wx + 1, wy + 7, 16, 4);
      m.fillStyle = '#5a3a20'; m.fillRect(wx + 8, wy + 1, 2, 10); m.fillRect(wx + 1, wy + 5, 16, 1);
      m.fillStyle = H.sh; m.fillRect(wx - 6, wy - 1, 5, 14); m.fillRect(wx + 19, wy - 1, 5, 14); // shutters
      m.fillStyle = 'rgba(0,0,0,.25)'; for (const k of [3, 7, 11]) { m.fillRect(wx - 6, wy - 1 + k, 5, 1); m.fillRect(wx + 19, wy - 1 + k, 5, 1); }
      m.fillStyle = '#6e4a2a'; m.fillRect(wx - 2, wy + 13, 22, 4); // flower box
      for (let k = 0; k < 6; k++) { m.fillStyle = '#4e8a38'; m.fillRect(wx - 1 + k * 3.5, wy + 10, 3, 3); m.fillStyle = k % 2 ? '#e84a5a' : '#f4e46a'; m.fillRect(wx + k * 3.5, wy + 10, 2, 2); }
    }
    }
    // roof: rows of clay tiles, overhanging the walls, with a ridge on top
    const rx = px - 6, rw = w + 12, ry = py - 4, rh = roofH + 6;
    m.fillStyle = RF[3]; m.fillRect(rx, ry, rw, rh);
    for (let row = 0; row * 7 < rh; row++) for (let k = -1; k * 10 < rw; k++) {
      const tx = rx + k * 10 + (row % 2) * 5, ty = ry + row * 7, r = hash(k + 40 + n * 13, row + 9);
      m.fillStyle = `rgb(${RF[0] + r * 30 | 0},${RF[1] + r * 16 | 0},${RF[2] + r * 10 | 0})`;
      if (H.roof === 'straw') { m.fillRect(Math.max(rx, tx), ty, 9, 7); m.fillStyle = 'rgba(90,60,20,.35)'; for (let q = 0; q < 9; q += 2) m.fillRect(Math.max(rx, tx) + q, ty + 1, 1, 6); continue; }
      m.beginPath(); m.moveTo(Math.max(rx, tx), ty); m.lineTo(Math.min(rx + rw, tx + 9), ty); m.lineTo(Math.min(rx + rw, tx + 9), ty + 5); m.quadraticCurveTo(tx + 4.5, ty + 8, Math.max(rx, tx), ty + 5); m.fill();
    }
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(rx, ry + rh - 3, rw, 3); // the eave's shadow
    m.fillStyle = RF[4]; m.fillRect(rx, ry + rh / 2 - 6, rw, 4); m.fillStyle = 'rgba(255,220,180,.2)'; m.fillRect(rx, ry + rh / 2 - 6, rw, 1); // ridge
    // chimney (the smoke comes out in vlUpdate)
    if (H.ch) {
    const cx = px + w - 26, cy = ry - 8;
    m.fillStyle = '#7a7068'; m.fillRect(cx, cy, 12, 18);
    for (let k = 0; k < 3; k++) { m.fillStyle = '#8e847a'; m.fillRect(cx + (k % 2) * 6, cy + k * 6, 6, 5); }
    m.fillStyle = '#4a423c'; m.fillRect(cx - 1, cy - 2, 14, 3);
    }
    if (H.wall === 'barn') return;
    if (H.back) { // the porch over the door on the far side, peeking above the ridge: a little gabled roof, a lantern and the house sign
      const qx = px + w / 2, qy = ry - 2;
      m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(qx - 16, qy + 2, 32, 4);
      m.fillStyle = RF[4]; m.beginPath(); m.moveTo(qx - 17, qy + 2); m.lineTo(qx, qy - 11); m.lineTo(qx + 17, qy + 2); m.fill();
      m.fillStyle = `rgb(${RF[0] + 15},${RF[1] + 8},${RF[2] + 5})`; m.beginPath(); m.moveTo(qx - 14, qy + 1); m.lineTo(qx, qy - 9); m.lineTo(qx + 14, qy + 1); m.fill();
      m.fillStyle = '#5a3a20'; m.fillRect(qx - 14, qy, 2, 6); m.fillRect(qx + 12, qy, 2, 6);
      m.fillStyle = '#2a2a2e'; m.fillRect(qx + 15, qy - 4, 7, 1.5); m.fillRect(qx + 20, qy - 4, 1.5, 3); m.fillStyle = '#ffd34a'; m.fillRect(qx + 18.5, qy - 1, 5, 5);
      return;
    }
    // a barrel, a crate and a lantern by the door (not every house has all of them)
    const dk = hash(n * 7, 3), bx = px + w + 6, by = py + h - 14;
    if (dk > .3) { m.fillStyle = '#7a4e28'; m.beginPath(); m.ellipse(bx + 7, by + 7, 7, 9, 0, 0, 6.3); m.fill();
    m.fillStyle = '#3a3a3e'; m.fillRect(bx, by + 1, 14, 2); m.fillRect(bx, by + 11, 14, 2);
    m.fillStyle = '#5e3a1c'; m.beginPath(); m.ellipse(bx + 7, by - 1, 6, 2.5, 0, 0, 6.3); m.fill(); }
    if (dk < .7) { m.fillStyle = '#9a7040'; m.fillRect(px - 16, py + h - 15, 13, 13); m.strokeStyle = '#6a4a28'; m.lineWidth = 2; m.strokeRect(px - 16, py + h - 15, 13, 13); m.beginPath(); m.moveTo(px - 16, py + h - 15); m.lineTo(px - 3, py + h - 2); m.stroke(); }
    m.fillStyle = '#2a2a2e'; m.fillRect(dx + 21, dy - 4, 6, 2); m.fillRect(dx + 25, dy - 4, 2, 4);
    m.fillStyle = '#ffd34a'; m.fillRect(dx + 23, dy, 5, 6); m.fillStyle = '#2a2a2e'; m.fillRect(dx + 22, dy - 1, 7, 2);
  }
  function vlTree(m, tx, ty, n) { // a round leafy tree: trunk, layered canopy, light on top
    const x = tx * TILE + 16, y = ty * TILE + 22, r = 15 + hash(n, 5) * 5;
    m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 4, y + 6, r, 6, 0, 0, 6.3); m.fill();
    m.fillStyle = '#5a3a20'; m.fillRect(x - 3, y - 10, 6, 16);
    for (const [ox, oy, k, c] of [[-8, -16, .7, '#2f5a26'], [8, -16, .7, '#2f5a26'], [0, -22, .85, '#3c6e30'], [-5, -26, .55, '#4e8a3a'], [5, -24, .5, '#4e8a3a']]) { m.fillStyle = c; m.beginPath(); m.arc(x + ox, y + oy, r * k, 0, 6.3); m.fill(); }
    if (hash(n, 9) > .5) for (let k = 0; k < 4; k++) { m.fillStyle = '#d83a3a'; m.fillRect(x - 10 + hash(n, k) * 20, y - 30 + hash(k, n) * 16, 3, 3); } // apples
  }
  function vlWell(m, broken) {
    const x = VL_WELL.x * TILE + 16, y = VL_WELL.y * TILE + 18;
    m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 3, y + 10, 18, 6, 0, 0, 6.3); m.fill();
    m.fillStyle = '#8a8478'; m.beginPath(); m.ellipse(x, y + 2, 15, 9, 0, 0, 6.3); m.fill();
    for (let k = 0; k < 10; k++) { const a = k / 10 * 6.3; m.fillStyle = k % 2 ? '#a09a8e' : '#76706a'; m.fillRect(x + Math.cos(a) * 12 - 3, y + 2 + Math.sin(a) * 7 - 2, 6, 4); }
    m.fillStyle = '#1e3a5a'; m.beginPath(); m.ellipse(x, y, 9, 5, 0, 0, 6.3); m.fill();
    if (broken) { m.fillStyle = '#5a3a20'; m.fillRect(x - 14, y - 10, 3, 12); m.save(); m.translate(x + 8, y - 4); m.rotate(.9); m.fillRect(-1, -12, 3, 22); m.restore(); m.fillStyle = '#7a2e1e'; m.fillRect(x + 4, y + 8, 12, 4); return; }
    m.fillStyle = '#5a3a20'; m.fillRect(x - 14, y - 22, 3, 24); m.fillRect(x + 11, y - 22, 3, 24); m.fillRect(x - 14, y - 16, 28, 2);
    m.fillStyle = '#7a2e1e'; m.beginPath(); m.moveTo(x - 18, y - 20); m.lineTo(x, y - 32); m.lineTo(x + 18, y - 20); m.fill();
    m.fillStyle = '#6e4a2a'; m.fillRect(x - 3, y - 12, 6, 6); m.fillStyle = '#3a3a3e'; m.fillRect(x - 3, y - 12, 6, 1); m.fillRect(x, y - 16, 1, 4);
  }
  function vlStall(m, S) { // a market stall with a striped awning, goods on the counter
    const x = S.x * TILE, y = S.y * TILE, w = 2 * TILE;
    m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(x + 3, y + 28, w, 6);
    m.fillStyle = '#7a5230'; m.fillRect(x + 2, y + 14, w - 4, 14); m.fillStyle = '#5a3a20'; m.fillRect(x + 2, y + 14, w - 4, 2);
    for (let k = 0; k < 6; k++) { const c = ['#e84a3a', '#f4b43a', '#7ac04a', '#e8d070', '#c84a8a', '#f08030'][(k + S.x) % 6]; m.fillStyle = c; m.beginPath(); m.arc(x + 8 + k * 9.5, y + 12, 3.5, 0, 6.3); m.fill(); }
    m.fillStyle = '#5a3a20'; m.fillRect(x + 2, y - 10, 3, 24); m.fillRect(x + w - 5, y - 10, 3, 24);
    for (let k = 0; k < 8; k++) { m.fillStyle = k % 2 ? '#f2ead8' : S.c; m.fillRect(x - 2 + k * 8.5, y - 14, 8.5, 9); m.beginPath(); m.arc(x + 2.25 + k * 8.5, y - 5, 4.25, 0, Math.PI); m.fill(); }
  }
  function vlPond(m) {
    const P = VL_POND, cx = (P.x0 + P.x1 + 1) / 2 * TILE, cy = (P.y0 + P.y1 + 1) / 2 * TILE, rx = (P.x1 - P.x0 + 1) / 2 * TILE - 6, ry = (P.y1 - P.y0 + 1) / 2 * TILE - 8;
    m.fillStyle = '#7a6a4a'; m.beginPath(); m.ellipse(cx, cy, rx + 5, ry + 5, 0, 0, 6.3); m.fill();
    m.fillStyle = '#2f6a8a'; m.beginPath(); m.ellipse(cx, cy, rx, ry, 0, 0, 6.3); m.fill();
    m.fillStyle = '#3f86a8'; m.beginPath(); m.ellipse(cx - 8, cy - 6, rx * .7, ry * .6, 0, 0, 6.3); m.fill();
    for (let k = 0; k < 4; k++) { const lx = cx - rx * .6 + hash(k, 3) * rx * 1.2, ly = cy - ry * .5 + hash(3, k) * ry; m.fillStyle = '#4e8a3a'; m.beginPath(); m.arc(lx, ly, 5, .4, 6); m.fill(); if (k % 2) { m.fillStyle = '#f2a0c8'; m.fillRect(lx - 1, ly - 2, 3, 3); } }
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.3; m.fillStyle = '#3c6e30'; m.fillRect(cx + Math.cos(a) * (rx + 4) - 1, cy + Math.sin(a) * (ry + 4) - 8, 2, 9); m.fillStyle = '#6a4a28'; m.fillRect(cx + Math.cos(a) * (rx + 4) - 1, cy + Math.sin(a) * (ry + 4) - 10, 2, 4); } // reeds
  }
  function vlFence(m, R) { // a wooden fence around a plot
    m.fillStyle = '#7a5a34'; const x0 = R.x0 * TILE, y0 = R.y0 * TILE, x1 = (R.x1 + 1) * TILE, y1 = (R.y1 + 1) * TILE - 6;
    m.fillRect(x0, y0 + 4, x1 - x0, 2); m.fillRect(x0, y0 + 10, x1 - x0, 2); m.fillRect(x0, y1 + 2, x1 - x0, 2);
    for (let x = x0; x <= x1; x += 12) { m.fillStyle = '#5a3a20'; m.fillRect(x, y0, 3, 14); m.fillRect(x, y1 - 4, 3, 10); }
    m.fillRect(x0, y0, 3, y1 - y0); m.fillRect(x1 - 3, y0, 3, y1 - y0);
  }
  function vlCrops(m) {
    const F = VL_FIELD; m.fillStyle = '#6a4e30'; m.fillRect(F.x0 * TILE + 4, F.y0 * TILE + 16, (F.x1 - F.x0 + 1) * TILE - 8, (F.y1 - F.y0) * TILE - 6);
    for (let y = F.y0 * TILE + 20; y < F.y1 * TILE + 6; y += 12) for (let x = F.x0 * TILE + 8; x < (F.x1 + 1) * TILE - 8; x += 6) { m.fillStyle = '#d8b040'; m.fillRect(x, y - 6, 2, 8); m.fillStyle = '#e8c860'; m.fillRect(x - 1, y - 8, 4, 3); } // wheat
    vlFence(m, F);
    for (const F2 of [VL_FIELD2]) { m.fillStyle = '#6a4e30'; m.fillRect(F2.x0 * TILE + 4, F2.y0 * TILE + 16, (F2.x1 - F2.x0 + 1) * TILE - 8, (F2.y1 - F2.y0) * TILE - 6); for (let y = F2.y0 * TILE + 20; y < F2.y1 * TILE + 6; y += 12) for (let x = F2.x0 * TILE + 8; x < (F2.x1 + 1) * TILE - 8; x += 6) { m.fillStyle = hash(x, y) > .15 ? '#d8b040' : '#b8902a'; m.fillRect(x, y - 6, 2, 8); m.fillStyle = '#e8c860'; m.fillRect(x - 1, y - 8, 4, 3); } vlFence(m, F2); } // a second wheat field
    const G = VL_GARDEN; m.fillStyle = '#5e4228'; m.fillRect(G.x0 * TILE + 4, G.y0 * TILE + 16, (G.x1 - G.x0 + 1) * TILE - 8, (G.y1 - G.y0) * TILE - 6);
    for (let y = G.y0 * TILE + 24, row = 0; y < G.y1 * TILE + 6; y += 14, row++) for (let x = G.x0 * TILE + 12; x < (G.x1 + 1) * TILE - 10; x += 12) {
      m.fillStyle = '#4e8a38'; m.beginPath(); m.arc(x, y, 4, 0, 6.3); m.fill(); m.fillStyle = ['#f08030', '#e84a3a', '#8ac04a', '#c84a8a'][row % 4]; m.fillRect(x - 2, y + 1, 4, 3);
    }
    vlFence(m, G);
    // scarecrow in the field
    const sx = 19.5 * TILE, sy = 14.6 * TILE; m.fillStyle = '#5a3a20'; m.fillRect(sx - 1, sy - 22, 3, 26); m.fillRect(sx - 12, sy - 16, 25, 2);
    m.fillStyle = '#3d6a9a'; m.fillRect(sx - 6, sy - 17, 13, 12); m.fillStyle = '#e8c860'; m.beginPath(); m.arc(sx + .5, sy - 22, 5, 0, 6.3); m.fill(); m.fillStyle = '#7a5a2a'; m.fillRect(sx - 7, sy - 28, 15, 3); m.fillRect(sx - 4, sy - 32, 9, 4);
  }
  function vlHay(m) { for (const [x, y] of VL_HAY) { const px = x * TILE, py = y * TILE; m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px + 2, py + 20, 26, 5); m.fillStyle = '#d8b050'; m.fillRect(px, py + 4, 26, 18); m.fillStyle = 'rgba(120,80,20,.4)'; for (let k = 0; k < 26; k += 3) m.fillRect(px + k, py + 5, 1, 16); m.fillStyle = '#8a5a2a'; m.fillRect(px + 6, py + 4, 2, 18); m.fillRect(px + 18, py + 4, 2, 18); } }
  function vlPaths(m) { // flagstone footpaths from every door to the road (the houses below the road have their door on the far side)
    for (const H of VL_HOUSES) {
      if (H.wall === 'barn') continue;
      const cx = (H.x0 + H.x1 + 1) / 2, x = cx * TILE, a = H.back ? vlPath(cx) + 1.2 : (H.y1 + 1) * TILE / TILE, b = H.back ? H.y0 - .1 : vlPath(cx) - 1.2;
      for (let y = a * TILE + 2, k = 0; y < b * TILE - 2; y += 9, k++) { const r = hash(k + H.x0 * 7, H.y0); m.fillStyle = 'rgba(0,0,0,.2)'; m.beginPath(); m.ellipse(x + (k % 2 ? 4 : -4), y + 1.5, 6, 3.5, 0, 0, 6.3); m.fill(); m.fillStyle = `rgb(${142 + r * 26 | 0},${134 + r * 24 | 0},${120 + r * 20 | 0})`; m.beginPath(); m.ellipse(x + (k % 2 ? 4 : -4), y, 6, 3.5, 0, 0, 6.3); m.fill(); }
    }
  }
  function vlRiverLine(m) { m.beginPath(); VL_RIVER_PTS.forEach(([x, y], i) => i ? m.lineTo(x * TILE, y * TILE) : m.moveTo(x * TILE, y * TILE)); }
  function vlRiver(m) { // the river that guards the castle: it comes down along its west side and turns to run past its front; banks of mud and stones, reeds, deep water in the middle, a jetty with a rowboat on the town's side
    m.save(); m.lineJoin = 'round'; m.lineCap = 'butt';
    for (const [pad, c] of [[.55, '#7a6a48'], [.25, '#5e5236'], [0, '#2a5a7a'], [-.45, '#336a8c'], [-.95, '#3a7496']]) { vlRiverLine(m); m.strokeStyle = c; m.lineWidth = (VL_RIVER.half + pad) * 2 * TILE; m.stroke(); }
    m.restore();
    for (let k = 0; k < VL_RIVER_PTS.length; k += 2) { const [x, y] = VL_RIVER_PTS[k], [x2, y2] = VL_RIVER_PTS[Math.min(k + 1, VL_RIVER_PTS.length - 1)], dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l; for (const s of [-1, 1]) { const r = hash(k, s + 3), px = (x + nx * s * (VL_RIVER.half + .12)) * TILE, py = (y + ny * s * (VL_RIVER.half + .12)) * TILE; m.fillStyle = r > .5 ? '#8a8478' : '#6e6860'; m.beginPath(); m.ellipse(px + (r - .5) * 5, py, 3.5 + r * 2, 2.5 + r, 0, 0, 6.3); m.fill(); if (r > .78 && !(x > VL_CASTLE.x0 && s < 0)) { m.fillStyle = '#3c6e30'; for (let q = 0; q < 4; q++) m.fillRect(px + q * 2 - 3, py - 12 + q, 2, 13); m.fillStyle = '#6a4a28'; m.fillRect(px - 1, py - 15, 2, 5); } } } // stones and reeds along both banks
    const jy = VL_RIVER.jetty * TILE, jx = (VL_RIVER.wx - VL_RIVER.half - 1.4) * TILE; // the jetty, on the town's bank
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(jx + 4, jy + 16, 50, 5);
    for (let k = 0; k < 8; k++) { const r = hash(k, 61); m.fillStyle = `rgb(${130 + r * 20 | 0},${92 + r * 14 | 0},${56 + r * 10 | 0})`; m.fillRect(jx + k * 7, jy, 6, 16); }
    m.fillStyle = '#4a3018'; for (const px of [jx + 2, jx + 50]) m.fillRect(px, jy + 14, 4, 8);
    const bx = jx + 66, by = jy + 22; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(bx + 2, by + 4, 9, 18, 0, 0, 6.3); m.fill();
    m.fillStyle = '#6e4a2a'; m.beginPath(); m.ellipse(bx, by, 8, 17, 0, 0, 6.3); m.fill(); m.fillStyle = '#9a6a3a'; m.beginPath(); m.ellipse(bx, by - 1, 5, 13, 0, 0, 6.3); m.fill();
    m.fillStyle = '#5a3a20'; m.fillRect(bx - 5, by - 1, 10, 2); m.fillRect(bx - 1, by - 9, 2, 16);
    m.strokeStyle = '#c8b090'; m.lineWidth = 1; m.beginPath(); m.moveTo(bx, by - 15); m.quadraticCurveTo(bx - 10, by - 22, jx + 54, jy + 6); m.stroke();
  }
  function vlStoneBlocks(m, x, y, w, h, bw, bh, base, seed) { // a face of stone blocks; base = [r, g, b]
    m.fillStyle = `rgb(${base[0] - 40},${base[1] - 40},${base[2] - 40})`; m.fillRect(x, y, w, h);
    for (let row = 0, yy = y; yy < y + h; row++, yy += bh) for (let xx = x - (row % 2) * bw / 2; xx < x + w; xx += bw) {
      const r = hash(Math.round(xx) + seed, row + seed * 3), x0 = Math.max(x, xx + 1), x1 = Math.min(x + w, xx + bw - 1);
      if (x1 <= x0) continue; m.fillStyle = `rgb(${base[0] + r * 22 | 0},${base[1] + r * 20 | 0},${base[2] + r * 22 | 0})`; m.fillRect(x0, yy + 1, x1 - x0, Math.min(bh - 2, y + h - yy - 1));
      m.fillStyle = 'rgba(255,255,255,.08)'; m.fillRect(x0, yy + 1, x1 - x0, 1);
    }
  }
  function vlMerlon(m, x, y, w, d, hgt) { // one merlon as a little block: top, and its front face below
    m.fillStyle = '#5e5a66'; m.fillRect(x, y + d, w, hgt); m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(x, y + d + hgt - 2, w, 2);
    m.fillStyle = '#a6a2ae'; m.fillRect(x, y, w, d); m.fillStyle = 'rgba(255,255,255,.15)'; m.fillRect(x, y, w, 1);
  }
  function vlTower(m, tx, by, R, H, seed, broken) { // a round tower: shadow, a shaded cylinder of stone, arrow slits, a crenellated top
    m.fillStyle = 'rgba(0,0,0,.32)'; m.beginPath(); m.ellipse(tx - R * .5, by + 4, R * 1.5, R * .45, 0, 0, 6.3); m.fill(); // cast shadow (light from the east)
    const top = by - H, ry = R * .42;
    m.save(); m.beginPath(); m.rect(tx - R, top, R * 2, H); m.ellipse(tx, by, R, ry, 0, 0, Math.PI); m.fillStyle = '#4a4652'; m.fill(); m.clip(); // solid stone first, then the courses
    for (let row = 0; row * 9 < H + ry; row++) for (let k = -7; k <= 7; k++) { // blocks bend around the drum
      const a0 = (k + (row % 2) * .5) / 7 * 1.45, a1 = (k + 1 + (row % 2) * .5) / 7 * 1.45; if (a0 > 1.57 || a1 < -1.57) continue;
      const x0 = tx + Math.sin(Math.max(-1.57, a0)) * R, x1 = tx + Math.sin(Math.min(1.57, a1)) * R, lit = .55 + .45 * Math.cos((a0 + a1) / 2 - .35), r = hash(k + seed, row);
      m.fillStyle = `rgb(${(96 + r * 22) * lit + 20 | 0},${(92 + r * 20) * lit + 20 | 0},${(104 + r * 22) * lit + 24 | 0})`; m.fillRect(x0 + .6, top + row * 9 + 1, x1 - x0 - 1.2, 8);
    }
    const g = m.createLinearGradient(tx - R, 0, tx + R, 0); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.35, 'rgba(0,0,0,0)'); g.addColorStop(.7, 'rgba(255,240,210,.08)'); g.addColorStop(1, 'rgba(0,0,0,.2)');
    m.fillStyle = g; m.fillRect(tx - R, top, R * 2, H + ry);
    m.fillStyle = 'rgba(60,90,40,.55)'; for (let k = 0; k < 14; k++) { const a = -1.3 + hash(k, seed) * 1.2; m.beginPath(); m.arc(tx + Math.sin(a) * R * .97, by - hash(seed, k) * H * .45, 3 + hash(k, k) * 3, 0, 6.3); m.fill(); } // ivy on its shady side
    m.restore();
    for (const [sx, sy] of [[-.45, .35], [.2, .55], [-.1, .15]]) { const x = tx + sx * R, y = top + H * sy; m.fillStyle = '#16121a'; m.fillRect(x - 1.5, y - 8, 3, 16); m.fillRect(x - 4, y - 1, 8, 2); m.fillStyle = 'rgba(255,255,255,.12)'; m.fillRect(x + 1.5, y - 8, 1, 16); }
    if (broken) { m.fillStyle = '#2a2630'; m.beginPath(); m.moveTo(tx - R, top + 6); for (let k = 0; k <= 8; k++) m.lineTo(tx - R + k / 8 * R * 2, top + (hash(k, seed) - .3) * 16); m.lineTo(tx + R, top + 6); m.fill(); return; } // a jagged, broken top
    m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(tx, top + 6, R + 3, ry + 1, 0, 0, Math.PI); m.fill(); // a corbelled ledge under the parapet
    m.fillStyle = '#7e7a86'; m.beginPath(); m.ellipse(tx, top + 2, R + 3, ry + 2, 0, 0, 6.3); m.fill();
    m.fillStyle = '#4a4652'; m.beginPath(); m.ellipse(tx, top, R - 4, ry - 3, 0, 0, 6.3); m.fill(); // the floor of the platform
    for (let k = 0; k < 14; k++) { // merlons all round: the back ones first
      const a = Math.PI + k / 14 * 6.283; const x = tx + Math.cos(a) * (R - 1), y = top + Math.sin(a) * (ry - 1); if (k % 2) continue;
      if (Math.sin(a) < 0) vlMerlon(m, x - 4, y - 9, 8, 4, 6);
    }
    for (let k = 0; k < 14; k++) { const a = Math.PI + k / 14 * 6.283; const x = tx + Math.cos(a) * (R - 1), y = top + Math.sin(a) * (ry - 1); if (k % 2 || Math.sin(a) < 0) continue; vlMerlon(m, x - 4.5, y - 9, 9, 4, 8); }
    m.fillStyle = '#d4a020'; m.fillRect(tx - 1, top - 34, 2, 30); m.fillStyle = '#a82a2a'; m.beginPath(); m.moveTo(tx + 1, top - 34); m.lineTo(tx + 18, top - 30); m.lineTo(tx + 1, top - 24); m.fill(); m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(tx + 7, top - 29, 2, 0, 6.3); m.fill();
  }
  function vlCastle(m) { // the castle seen from the front, like the houses: its face toward you with the gate, a moat with the drawbridge down, the courtyard behind the wall and the keep at the back
    const X0 = VL_CASTLE.x0 * TILE, X1 = VL_C * TILE, WT = VL_CASTLE.wallY * TILE, GL = (VL_CASTLE.wallY + 2) * TILE, WH = 66, gx0 = VL_CASTLE.gate * TILE, gx1 = gx0 + 2 * TILE, gm = (gx0 + gx1) / 2;
    // the courtyard: packed earth, a sand ring in the middle (where the fights will be), a path from the gate to the keep, grass at the walls' feet
    m.fillStyle = '#8a7656'; m.fillRect(X0, 0, X1 - X0, GL);
    for (let k = 0; k < 400; k++) { const r = hash(k, 41); m.fillStyle = r > .5 ? 'rgba(120,100,70,.35)' : 'rgba(160,138,100,.3)'; m.beginPath(); m.arc(X0 + hash(41, k) * (X1 - X0), hash(k * 3, 7) * WT, 6 + r * 16, 0, 6.3); m.fill(); }
    const ax = gm, ay = (VL_CASTLE.keepY + VL_CASTLE.wallY) / 2 * TILE;
    m.fillStyle = '#c8b080'; m.beginPath(); m.ellipse(ax, ay, 10 * TILE, 5 * TILE, 0, 0, 6.3); m.fill(); m.strokeStyle = '#9a8258'; m.lineWidth = 3; m.stroke();
    for (let k = 0; k < 260; k++) { const a = hash(k, 5) * 6.3, rr = Math.sqrt(hash(5, k)); m.fillStyle = hash(k, k) > .5 ? 'rgba(255,240,200,.25)' : 'rgba(120,96,60,.2)'; m.fillRect(ax + Math.cos(a) * rr * 10 * TILE, ay + Math.sin(a) * rr * 5 * TILE, 2, 2); }
    for (let x = X0; x < X1; x += 5) { m.fillStyle = hash(x, 9) > .5 ? '#4e7238' : '#3c5a2c'; m.fillRect(x, VL_CASTLE.keepY * TILE + 2, 2, 5 + hash(9, x) * 4); }
    // the courtyard's life: stables on the left, a smithy on the right, dummies and targets for training, carts, barrels, braziers by the keep's door
    { const T = TILE, sx = (VL_CASTLE.x0 + 2) * T, sy = (VL_CASTLE.keepY + 1) * T;
      // stables: a plank lean-to roof on posts, hay, a trough and a horse looking out
      m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(sx + 4, sy + 3 * T - 6, 5 * T, 8);
      m.fillStyle = '#5a3a20'; m.fillRect(sx, sy + 18, 5 * T, 3 * T - 22); m.fillStyle = '#3a2614'; m.fillRect(sx + 4, sy + 24, 5 * T - 8, 3 * T - 32); // back and the dark inside
      m.fillStyle = '#d8b050'; m.fillRect(sx + 6, sy + 3 * T - 20, 5 * T - 12, 10); for (let k = 0; k < 5 * T - 12; k += 3) { m.fillStyle = 'rgba(120,80,20,.4)'; m.fillRect(sx + 6 + k, sy + 3 * T - 20, 1, 10); }
      for (const hx of [sx + 1.2 * T, sx + 3.6 * T]) { m.fillStyle = '#7a4a28'; m.beginPath(); m.ellipse(hx, sy + 2 * T + 4, 14, 9, 0, 0, 6.3); m.fill(); m.beginPath(); m.ellipse(hx + 12, sy + 2 * T - 8, 6, 9, .5, 0, 6.3); m.fill(); m.fillStyle = '#2a1a10'; m.fillRect(hx + 4, sy + 2 * T - 18, 4, 10); m.fillStyle = '#111'; m.fillRect(hx + 14, sy + 2 * T - 11, 2, 2); } // horses
      for (let k = 0; k <= 5; k++) { m.fillStyle = '#6a4a28'; m.fillRect(sx + k * T - (k === 5 ? 4 : 0), sy + 10, 4, 3 * T - 14); }
      m.fillStyle = '#7a5a34'; m.fillRect(sx, sy + 3 * T - 14, 5 * T, 4); // the rail
      for (let r = 0; r < 4; r++) for (let k = 0; k * 10 < 5 * T + 8; k++) { const z = hash(k, r + 3); m.fillStyle = `rgb(${110 + z * 26 | 0},${74 + z * 16 | 0},${42 + z * 10 | 0})`; m.fillRect(sx - 4 + k * 10, sy - 4 + r * 6, 9, 5); } // the plank roof
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(sx - 4, sy + 20, 5 * T + 8, 3);
      m.fillStyle = '#6e6860'; m.fillRect(sx + 5 * T + 4, sy + 2 * T, 26, 12); m.fillStyle = '#3a7496'; m.fillRect(sx + 5 * T + 7, sy + 2 * T + 2, 20, 6); // the trough
      // smithy: a stone forge with glowing coals, the anvil, a rack of weapons, under a small roof
      const fx = (VL_C - 8) * T;
      m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(fx + 4, sy + 3 * T - 6, 5 * T, 8);
      vlStoneBlocks(m, fx + 2 * T, sy + 10, 2 * T, 2 * T, 10, 7, [120, 112, 104], 81); m.fillStyle = '#1a1210'; m.fillRect(fx + 2.3 * T, sy + T + 4, 1.4 * T, 18); m.fillStyle = '#ff7a2a'; m.fillRect(fx + 2.4 * T, sy + T + 12, 1.2 * T, 8); m.fillStyle = '#ffd34a'; for (let k = 0; k < 6; k++) m.fillRect(fx + 2.5 * T + k * 6, sy + T + 14, 3, 3);
      m.fillStyle = '#7a7068'; m.fillRect(fx + 2.6 * T, sy - 14, 18, 26); m.fillStyle = '#4a423c'; m.fillRect(fx + 2.6 * T - 2, sy - 16, 22, 4); // its chimney
      m.fillStyle = '#3a3a40'; m.fillRect(fx + 0.6 * T, sy + 2 * T + 4, 26, 8); m.fillRect(fx + 0.6 * T + 8, sy + 2 * T + 12, 10, 10); m.fillStyle = '#5a5a62'; m.fillRect(fx + 0.6 * T, sy + 2 * T + 4, 26, 2); m.fillStyle = '#6a4a28'; m.fillRect(fx + 0.6 * T + 2, sy + 2 * T + 22, 22, 6); // anvil on its stump
      m.fillStyle = '#6a4a28'; m.fillRect(fx + 4.4 * T, sy + 8, 4, 2 * T + 10); m.fillRect(fx + 5.6 * T, sy + 8, 4, 2 * T + 10); m.fillRect(fx + 4.4 * T, sy + 20, 1.2 * T + 4, 4); m.fillRect(fx + 4.4 * T, sy + 2 * T + 6, 1.2 * T + 4, 4); // weapons rack
      for (let k = 0; k < 5; k++) { const wx = fx + 4.5 * T + 4 + k * 7; m.fillStyle = '#5a3a20'; m.fillRect(wx, sy + 2, 2, 2 * T + 12); m.fillStyle = '#c8c8d0'; if (k % 2) { m.beginPath(); m.moveTo(wx - 2, sy + 6); m.lineTo(wx + 1, sy - 4); m.lineTo(wx + 4, sy + 6); m.fill(); } else m.fillRect(wx - 1, sy, 4, 16); }
      for (let r = 0; r < 3; r++) for (let k = 0; k * 10 < 2.4 * T; k++) { const z = hash(k, r + 9); m.fillStyle = `rgb(${110 + z * 26 | 0},${74 + z * 16 | 0},${42 + z * 10 | 0})`; m.fillRect(fx - 2 + k * 10, sy - 4 + r * 6, 9, 5); } // a little roof over the anvil
      // training dummies and archery targets, either side of the sand
      for (const [dx, dy] of [[sx + 1.5 * T, sy + 7.6 * T], [sx + 3.4 * T, sy + 9.2 * T], [sx + 1.2 * T, sy + 10.4 * T]]) { m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(dx + 3, dy + 2, 10, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#5a3a20'; m.fillRect(dx - 1.5, dy - 30, 3, 32); m.fillRect(dx - 12, dy - 22, 24, 3); m.fillStyle = '#d8b050'; m.beginPath(); m.ellipse(dx, dy - 18, 7, 10, 0, 0, 6.3); m.fill(); m.beginPath(); m.arc(dx, dy - 32, 5, 0, 6.3); m.fill(); m.fillStyle = '#8a3a2a'; m.fillRect(dx - 7, dy - 18, 14, 3); }
      for (const [tx, ty] of [[fx + 1.5 * T, sy + 7.6 * T], [fx + 3.4 * T, sy + 9.2 * T], [fx + 1.6 * T, sy + 10.6 * T]]) { m.fillStyle = '#5a3a20'; m.fillRect(tx - 10, ty - 8, 3, 12); m.fillRect(tx + 7, ty - 8, 3, 12); for (const [r, c] of [[12, '#e8dcc0'], [9, '#c83a3a'], [6, '#e8dcc0'], [3, '#c83a3a']]) { m.fillStyle = c; m.beginPath(); m.arc(tx, ty - 14, r, 0, 6.3); m.fill(); } m.strokeStyle = '#5a3a20'; m.lineWidth = 1; m.beginPath(); m.moveTo(tx + 4, ty - 16); m.lineTo(tx + 12, ty - 20); m.stroke(); }
      // barrels and crates in the corners, a cart of hay, flower boxes and braziers by the keep
      for (const [bx, by] of [[sx + 0.4 * T, sy + 11.2 * T], [sx + 0.9 * T, sy + 11.6 * T], [fx + 4.6 * T, sy + 11.3 * T]]) { m.fillStyle = '#7a4e28'; m.beginPath(); m.ellipse(bx, by, 8, 10, 0, 0, 6.3); m.fill(); m.fillStyle = '#3a3a3e'; m.fillRect(bx - 8, by - 6, 16, 2); m.fillRect(bx - 8, by + 4, 16, 2); m.fillStyle = '#5e3a1c'; m.beginPath(); m.ellipse(bx, by - 9, 7, 2.5, 0, 0, 6.3); m.fill(); }
      for (const [cx, cy] of [[fx + 5.4 * T, sy + 11.2 * T], [fx + 5 * T, sy + 11.8 * T]]) { m.fillStyle = '#9a7040'; m.fillRect(cx, cy, 16, 14); m.strokeStyle = '#6a4a28'; m.lineWidth = 2; m.strokeRect(cx, cy, 16, 14); m.beginPath(); m.moveTo(cx, cy); m.lineTo(cx + 16, cy + 14); m.stroke(); }
      { const kx = sx + 6.5 * T, ky = sy + 0.6 * T; m.fillStyle = '#6a4a28'; m.fillRect(kx, ky + 10, 48, 14); m.fillStyle = '#d8b050'; m.beginPath(); m.ellipse(kx + 24, ky + 8, 26, 10, 0, 0, 6.3); m.fill(); for (const wx of [kx + 8, kx + 40]) { m.fillStyle = '#3a2614'; m.beginPath(); m.arc(wx, ky + 26, 7, 0, 6.3); m.fill(); m.fillStyle = '#7a5a34'; m.beginPath(); m.arc(wx, ky + 26, 4, 0, 6.3); m.fill(); } m.fillStyle = '#5a3a20'; m.fillRect(kx - 18, ky + 14, 18, 3); } // cart of hay
      const gmx = (VL_CASTLE.gate + 1) * T, ky0 = VL_CASTLE.keepY * T;
      for (const bx of [gmx - 3.4 * T, gmx + 3.4 * T]) { m.fillStyle = '#3a3a40'; m.fillRect(bx - 3, ky0 + 4, 6, 18); m.fillStyle = '#5a5a62'; m.beginPath(); m.moveTo(bx - 10, ky0 + 2); m.lineTo(bx + 10, ky0 + 2); m.lineTo(bx + 6, ky0 + 10); m.lineTo(bx - 6, ky0 + 10); m.fill(); m.fillStyle = '#ff7a2a'; m.beginPath(); m.ellipse(bx, ky0 + 1, 8, 3, 0, 0, 6.3); m.fill(); } // braziers (their flames move in vlGround)
      for (const fx2 of [gmx - 6 * T, gmx + 4.6 * T]) { m.fillStyle = '#6a4a28'; m.fillRect(fx2, ky0 + 6, 1.4 * T, 10); for (let k = 0; k < 7; k++) { m.fillStyle = '#4e8a38'; m.fillRect(fx2 + 2 + k * 6, ky0 + 2, 5, 5); m.fillStyle = ['#e84a5a', '#f4e46a', '#d873b8'][k % 3]; m.fillRect(fx2 + 3 + k * 6, ky0 + 1, 3, 3); } }
      // flagstones from the gate to the keep's door, across the sand
      for (let y = (VL_CASTLE.wallY - .2) * T, k = 0; y > ky0 + 8; y -= 11, k++) { const r = hash(k, 17); for (const o of [-12, 12]) { m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(gmx + o + (k % 2 ? 4 : -4), y + 2, 10, 4.5, 0, 0, 6.3); m.fill(); m.fillStyle = `rgb(${150 + r * 24 | 0},${142 + r * 22 | 0},${128 + r * 18 | 0})`; m.beginPath(); m.ellipse(gmx + o + (k % 2 ? 4 : -4), y, 10, 4.5, 0, 0, 6.3); m.fill(); } }
    }
    // the keep at the back: a tall front with a big door (the inside comes next), windows, banners and battlements along its top
    { const ky = VL_CASTLE.keepY * TILE, kx0 = X0 + 2 * TILE, kx1 = X1 - 2 * TILE;
      vlStoneBlocks(m, kx0, 0, kx1 - kx0, ky, 16, 10, [118, 114, 128], 31);
      const g = m.createLinearGradient(0, 0, 0, ky); g.addColorStop(0, 'rgba(255,250,230,.06)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); m.fillStyle = g; m.fillRect(kx0, 0, kx1 - kx0, ky);
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(kx0, ky, kx1 - kx0, 8);
      m.fillStyle = '#4a4652'; m.fillRect(gm - 30, ky - 74, 60, 74); m.beginPath(); m.arc(gm, ky - 74, 30, Math.PI, 0); m.fill(); // the door's frame
      m.fillStyle = '#4a2e18'; m.fillRect(gm - 24, ky - 70, 48, 70); m.beginPath(); m.arc(gm, ky - 70, 24, Math.PI, 0); m.fill();
      m.fillStyle = 'rgba(0,0,0,.35)'; for (let k = -16; k <= 16; k += 8) m.fillRect(gm + k, ky - 90, 1.5, 90);
      m.fillStyle = '#2a2a2e'; m.fillRect(gm - 24, ky - 54, 48, 4); m.fillRect(gm - 24, ky - 24, 48, 4); m.fillStyle = '#c8a040'; m.beginPath(); m.arc(gm + 10, ky - 38, 3, 0, 6.3); m.fill();
      m.fillStyle = '#8a8478'; m.fillRect(gm - 34, ky - 4, 68, 6); // the step
      for (let wx = kx0 + 2 * TILE; wx < kx1 - TILE; wx += 3 * TILE) { if (Math.abs(wx - gm) < 2.5 * TILE) continue; m.fillStyle = '#16121a'; m.fillRect(wx - 8, ky - 70, 16, 30); m.beginPath(); m.arc(wx, ky - 70, 8, Math.PI, 0); m.fill(); m.fillStyle = '#ffcf6b'; m.fillRect(wx - 5, ky - 68, 10, 24); m.fillStyle = '#4a4652'; m.fillRect(wx - 10, ky - 40, 20, 3); }
      for (const bx of [gm - 2.4 * TILE, gm + 2.4 * TILE]) { m.fillStyle = '#d4a020'; m.fillRect(bx - 10, ky - 92, 20, 3); m.fillStyle = '#8a1e1e'; m.beginPath(); m.moveTo(bx - 9, ky - 89); m.lineTo(bx + 9, ky - 89); m.lineTo(bx + 9, ky - 40); m.lineTo(bx, ky - 48); m.lineTo(bx - 9, ky - 40); m.fill(); m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(bx, ky - 68, 4, 0, 6.3); m.fill(); }
      for (let x = kx0; x < kx1; x += 18) vlMerlon(m, x, -2, 11, 4, 6); }
    // the side walls: only their tops show, with battlements on their inner edge
    for (const sx of [X0, X1 - 2 * TILE]) { vlStoneBlocks(m, sx, 0, 2 * TILE, WT - WH + 8, 14, 8, [124, 120, 132], sx); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(sx === X0 ? sx + 2 * TILE : sx - 8, 0, 8, WT - WH + 8); for (let y = 4; y < WT - WH; y += 18) vlMerlon(m, sx === X0 ? sx + 2 * TILE - 10 : sx, y, 10, 5, 6); }
    // the curtain wall: its top walkway (seen above the face), the face toward you, lit, and the battlements along its front edge
    vlStoneBlocks(m, X0, WT - WH, X1 - X0, 2 * TILE, 14, 8, [124, 120, 132], 5);
    m.fillStyle = '#4a4652'; m.fillRect(X0, WT - WH, X1 - X0, 5); // the inner parapet
    vlStoneBlocks(m, X0, GL - WH, X1 - X0, WH, 16, 10, [138, 132, 146], 13);
    { const g = m.createLinearGradient(0, GL - WH, 0, GL); g.addColorStop(0, 'rgba(255,250,230,.1)'); g.addColorStop(.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); m.fillStyle = g; m.fillRect(X0, GL - WH, X1 - X0, WH); }
    m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(X0, GL - WH + 8, X1 - X0, 3); // the string course under the battlements
    for (let x = X0; x < X1; x += 20) vlMerlon(m, x, GL - WH - 12, 13, 5, 10);
    for (let x = X0 + 70; x < X1 - 40; x += 110) { if (Math.abs(x - gm) < 3 * TILE) continue; m.fillStyle = '#16121a'; m.fillRect(x - 1.5, GL - WH + 26, 3, 22); m.fillRect(x - 6, GL - WH + 34, 12, 3); m.fillStyle = 'rgba(255,255,255,.12)'; m.fillRect(x + 1.5, GL - WH + 26, 1, 22); } // arrow slits
    for (let x = X0 + 30; x < X1; x += 150) { m.fillStyle = 'rgba(70,100,45,.6)'; for (let k = 0; k < 9; k++) { m.beginPath(); m.arc(x + (hash(k, x) - .5) * 14, GL - 6 - k * 7, 3.5, 0, 6.3); m.fill(); } } // ivy climbing
    // the gatehouse: a deeper arch with voussoirs, the dark passage, the portcullis raised (its teeth), a coat of arms and a machicolation above
    { const r = (gx1 - gx0) / 2, ay0 = GL - WH * .58;
      m.fillStyle = '#9a96a2'; m.fillRect(gx0 - 10, ay0, gx1 - gx0 + 20, GL - ay0); m.beginPath(); m.arc(gm, ay0, r + 10, Math.PI, 0); m.fill();
      for (let k = 0; k < 9; k++) { const a0 = Math.PI + k / 9 * Math.PI, a1 = a0 + Math.PI / 9; m.fillStyle = k % 2 ? '#a6a2ae' : '#86828e'; m.beginPath(); m.moveTo(gm + Math.cos(a0) * r, ay0 + Math.sin(a0) * r); m.lineTo(gm + Math.cos(a0) * (r + 10), ay0 + Math.sin(a0) * (r + 10)); m.lineTo(gm + Math.cos(a1) * (r + 10), ay0 + Math.sin(a1) * (r + 10)); m.lineTo(gm + Math.cos(a1) * r, ay0 + Math.sin(a1) * r); m.fill(); }
      m.fillStyle = '#0e0c12'; m.fillRect(gx0, ay0, gx1 - gx0, GL - ay0); m.beginPath(); m.arc(gm, ay0, r, Math.PI, 0); m.fill();
      const pg = m.createLinearGradient(0, ay0 - r, 0, GL); pg.addColorStop(0, 'rgba(0,0,0,0)'); pg.addColorStop(1, 'rgba(90,80,70,.35)'); m.fillStyle = pg; m.fillRect(gx0, ay0 - r, gx1 - gx0, GL - ay0 + r); // light on the passage floor
      m.fillStyle = '#3a3640'; for (let x = gx0 + 6; x < gx1 - 2; x += 8) { m.fillRect(x - 1.5, ay0 - r + 2, 3, 12); m.fillStyle = '#7a7480'; m.beginPath(); m.moveTo(x - 2, ay0 - r + 14); m.lineTo(x, ay0 - r + 20); m.lineTo(x + 2, ay0 - r + 14); m.fill(); m.fillStyle = '#3a3640'; } m.fillRect(gx0 + 2, ay0 - r + 8, gx1 - gx0 - 4, 3); // the raised portcullis
      m.fillStyle = '#5e5a66'; m.fillRect(gx0 - 16, GL - WH - 4, gx1 - gx0 + 32, 14); for (let x = gx0 - 12; x < gx1 + 14; x += 12) { m.fillStyle = '#16121a'; m.fillRect(x, GL - WH + 10, 6, 6); } // machicolation
      m.fillStyle = '#8a1e1e'; m.beginPath(); m.moveTo(gm - 12, GL - WH + 20); m.lineTo(gm + 12, GL - WH + 20); m.lineTo(gm + 12, GL - WH + 34); m.quadraticCurveTo(gm, GL - WH + 44, gm - 12, GL - WH + 34); m.fill(); m.strokeStyle = '#d4a020'; m.lineWidth = 2; m.stroke(); m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(gm, GL - WH + 30, 4, 0, 6.3); m.fill(); }
    // the drawbridge, down over the moat, with its chains up into the wall
    { const by0 = GL - 2, by1 = (VL_RIVER.sy + VL_RIVER.half) * TILE + 4; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(gx0 + 4, by1, gx1 - gx0, 5);
      m.fillStyle = '#4a3018'; m.fillRect(gx0 - 2, by0, gx1 - gx0 + 4, by1 - by0);
      for (let x = gx0; x < gx1 + 2; x += 8) { const r = hash(x, 5); m.fillStyle = `rgb(${120 + r * 20 | 0},${82 + r * 14 | 0},${46 + r * 10 | 0})`; m.fillRect(x, by0 + 1, 7, by1 - by0 - 2); }
      m.fillStyle = '#2a2a2e'; m.fillRect(gx0 - 2, by0 + 6, gx1 - gx0 + 4, 3); m.fillRect(gx0 - 2, by1 - 8, gx1 - gx0 + 4, 3);
      m.strokeStyle = '#3a3a40'; m.lineWidth = 2; m.setLineDash([3, 2]); m.beginPath(); m.moveTo(gx0 + 2, by1 - 6); m.lineTo(gx0 - 4, GL - WH * .55); m.moveTo(gx1 - 2, by1 - 6); m.lineTo(gx1 + 4, GL - WH * .55); m.stroke(); m.setLineDash([]); }
    // (its round towers are buildings of their own: archers stand on them and they can be brought down; see VL_CTOWERS)
  }
  // ===== The castle's round towers: archers stand on them; they are stone, but they can be brought down =====
  const VL_CTOWERS = (() => { const X0 = VL_CASTLE.x0 * TILE, X1 = VL_C * TILE, GL = (VL_CASTLE.wallY + 2) * TILE, gx0 = VL_CASTLE.gate * TILE, gx1 = gx0 + 2 * TILE; return [[X0 + 26, GL + 4, 30, 100], [X1 - 40, GL + 4, 30, 100], [gx0 - 30, GL + 6, 22, 96], [gx1 + 30, GL + 6, 22, 96]]; })();
  function vlArcher(s, a) { // the archer on top: helmet, tunic, bow drawn toward you
    const cx = s.cx, y = s.by - s.H - 2, aim = a.aim, draw = Math.min(1, a.pull);
    ctx.save(); ctx.translate(cx, y);
    ctx.fillStyle = '#3d6a2a'; ctx.fillRect(-6, -12, 12, 12); ctx.fillStyle = '#e0b890'; ctx.beginPath(); ctx.arc(0, -16, 5, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#8a8a96'; ctx.beginPath(); ctx.arc(0, -18, 5.5, Math.PI, 0); ctx.fill(); ctx.fillRect(-6.5, -18, 13, 2);
    ctx.rotate(aim); ctx.strokeStyle = '#6a4a28'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(8, -6, 10, -1.3, 1.3); ctx.stroke();
    ctx.strokeStyle = 'rgba(230,230,230,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(8 + Math.cos(-1.3) * 10, -6 + Math.sin(-1.3) * 10); ctx.lineTo(8 - draw * 6, -6); ctx.lineTo(8 + Math.cos(1.3) * 10, -6 + Math.sin(1.3) * 10); ctx.stroke();
    if (draw > .2) { ctx.fillStyle = '#c8b090'; ctx.fillRect(8 - draw * 6, -6.5, 16, 1.2); }
    ctx.restore();
  }

  // ===== Destruction (its own system, not the old burns): every building is made of something, and that decides how it breaks =====
  // stone barely burns (it only blackens) and chips away under claws; timber and straw catch fire and burn down; trees lose their leaves; hay flares up.
  const VL_MATS = {
    stone: { hp: 90, phys: .55, fire: .06, ign: 1e9, dps: 0, chip: [140, 134, 124] },
    timber: { hp: 70, phys: 1, fire: .35, ign: 22, dps: 5.5, chip: [200, 186, 150] },
    thatch: { hp: 60, phys: 1, fire: .5, ign: 7, dps: 7, chip: [210, 176, 110] },
    barn: { hp: 90, phys: 1, fire: .4, ign: 10, dps: 7, chip: [150, 60, 44] },
    well: { hp: 70, phys: .6, fire: .03, ign: 1e9, dps: 0, chip: [140, 134, 124] },
    stall: { hp: 30, phys: 1.4, fire: .6, ign: 4, dps: 5, chip: [150, 104, 60] },
    tree: { hp: 45, phys: .8, fire: .4, ign: 8, dps: 4, chip: [70, 120, 50] },
    hay: { hp: 12, phys: 2, fire: 1, ign: 1, dps: 4, chip: [216, 176, 80] },
    keep: { hp: 60, phys: 1.3, fire: .55, ign: 1e9, dps: 0, chip: [140, 134, 124] }, // the castle's towers: hard stone, but the fire eats their wooden hoardings
  };
  const VL_STRUCTS = [].concat(
    VL_HOUSES.map((H, n) => ({ k: 'house', H, n, mat: H.wall === 'stone' ? 'stone' : H.wall === 'barn' ? 'barn' : H.roof === 'straw' ? 'thatch' : 'timber', x0: H.x0 * TILE, y0: H.y0 * TILE, x1: (H.x1 + 1) * TILE, y1: (H.y1 + 1) * TILE })),
    [{ k: 'well', mat: 'well', x0: VL_WELL.x * TILE, y0: VL_WELL.y * TILE - 10, x1: (VL_WELL.x + 1) * TILE, y1: (VL_WELL.y + 1) * TILE }],
    VL_STALLS.map(S => ({ k: 'stall', S, mat: 'stall', x0: S.x * TILE, y0: S.y * TILE - 14, x1: (S.x + 2) * TILE, y1: (S.y + 1) * TILE })),
    VL_HAY.map(([x, y]) => ({ k: 'hay', mat: 'hay', x0: x * TILE, y0: y * TILE + 4, x1: x * TILE + 26, y1: y * TILE + 22 })),
    VL_TREES.map(([x, y], n) => ({ k: 'tree', tx: x, ty: y, n, mat: 'tree', x0: x * TILE + 2, y0: y * TILE - 16, x1: x * TILE + 30, y1: (y + 1) * TILE })),
    VL_CTOWERS.map(([cx, by, R, H], n) => ({ k: 'ctower', n: n + 50, mat: 'keep', cx, by, R, H, x0: cx - R, y0: by - H - 10, x1: cx + R, y1: by + 6 })));
  const vlSt = i => (city && city.vl && city.vl.st[i]) || null;
  function vlStage(s) { return !s ? 0 : s.dead ? 3 : s.hp / s.max > .7 ? 0 : s.hp / s.max > .35 ? 1 : 2; }
  function vlCracks(m, x, y, w, h, seed, n) { // jagged dark cracks
    m.strokeStyle = 'rgba(30,22,18,.75)'; m.lineWidth = 1.3;
    for (let c = 0; c < n; c++) { let cx = x + hash(seed, c) * w, cy = y + hash(c, seed) * h * .4; m.beginPath(); m.moveTo(cx, cy); for (let k = 0; k < 5; k++) { cx += (hash(seed + k, c * 3) - .5) * 10; cy += 3 + hash(c + k, seed) * 5; m.lineTo(cx, Math.min(y + h, cy)); } m.stroke(); }
  }
  function vlSoot(m, x, y, w, h, a, seed) { if (a <= .02) return; for (let k = 0; k < 7; k++) { m.fillStyle = `rgba(22,16,12,${(a * .55).toFixed(2)})`; m.beginPath(); m.ellipse(x + hash(seed, k) * w, y + hash(k, seed) * h, 10 + hash(k, k + seed) * 16, 7 + hash(seed + k, k) * 10, 0, 0, 6.3); m.fill(); } }
  function vlRubble(m, s, st) { // what is left of a building: burnt down it stays as a black shell; knocked down, its roof lies broken among the walls
    const x = s.x0, y = s.y0, w = s.x1 - s.x0, h = s.y1 - s.y0, H = s.H, roofH = h - 40, stone = s.mat === 'stone', n = s.n || 1, RF = H && VL_ROOFS[H.roof];
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(x + 4, y + h, w, 7);
    if (st.charred && !stone) { // ---- a burnt-out shell ----
      const fl = m.createLinearGradient(0, y + roofH * .3, 0, y + h); fl.addColorStop(0, '#2a2622'); fl.addColorStop(1, '#3e3832'); m.fillStyle = fl; m.fillRect(x + 2, y + roofH * .3, w - 4, h - roofH * .3 - 6); // ash floor
      for (let k = 0; k < 60; k++) { const r = hash(k, n * 7); m.fillStyle = r > .7 ? '#5a544c' : r > .35 ? '#1a1614' : '#6e665c'; m.fillRect(x + 4 + hash(n, k) * (w - 10), y + roofH * .35 + hash(k * 3, n) * (h - roofH * .35 - 10), 2 + r * 4, 2); }
      // what stood at the back: charred posts of different heights
      for (let k = 0; k * 22 < w; k++) { const ph = 8 + hash(k, n + 1) * 26, px = x + 4 + k * 22; m.fillStyle = '#18120e'; m.fillRect(px, y + roofH * .35 - ph, 5, ph); m.fillStyle = '#2e241c'; m.fillRect(px + 1, y + roofH * .35 - ph, 2, ph); }
      // the roof fell in: beams across the floor, some still leaning on the walls, a few broken tiles
      for (let k = 0; k < 7; k++) { const bx = x + 8 + hash(k, n + 2) * (w - 16), by = y + roofH * .45 + hash(n + 2, k) * (h * .45), a = (hash(k, n + 9) - .5) * 2.2, L = 22 + hash(n, k + 4) * 26; m.save(); m.translate(bx, by); m.rotate(a); m.fillStyle = '#14100c'; m.fillRect(-L / 2, -2.5, L, 5); m.fillStyle = '#3a2e24'; m.fillRect(-L / 2, -2.5, L, 1.5); for (let q = -L / 2 + 3; q < L / 2; q += 5) { m.fillStyle = 'rgba(0,0,0,.6)'; m.fillRect(q, -1, 1, 3); } m.restore(); }
      { m.save(); m.translate(x + w * .3, y + roofH * .2); m.rotate(.5); m.fillStyle = '#14100c'; m.fillRect(0, -2.5, w * .45, 5); m.restore(); } // the ridge beam leaning from the back wall
      if (RF && H.roof !== 'straw') for (let k = 0; k < 22; k++) { m.fillStyle = `rgba(${RF[0] * .4 | 0},${RF[1] * .4 | 0},${RF[2] * .4 | 0},.95)`; m.fillRect(x + 6 + hash(k, n + 3) * (w - 14), y + roofH * .5 + hash(n + 3, k) * (h * .4), 6, 4); }
      // the front wall: blackened posts standing, jagged tops, pieces of plaster still hanging between them
      const posts = H && H.wall === 'barn' ? [0, 14, 28, 42, 56, 70, 84, 98, 112, 126, 140, 154] : [0, 30, w / 2 - 12, w / 2 + 9, w - 33, w - 4];
      for (let k = 0; k < posts.length - 1; k++) { const p0 = x + posts[k] + 4, p1 = x + posts[k + 1], ph = 8 + hash(k, n + 5) * 18; if (p1 - p0 < 4) continue; m.fillStyle = H && H.wall === 'barn' ? '#3a1a14' : '#7a7266'; m.beginPath(); m.moveTo(p0, y + h - 9); m.lineTo(p0, y + h - 9 - ph); for (let q = 1; q <= 4; q++) m.lineTo(p0 + (p1 - p0) * q / 4, y + h - 9 - ph * (.4 + hash(q, k + n) * .7)); m.lineTo(p1, y + h - 9); m.fill(); const sg = m.createLinearGradient(0, y + h - 9 - ph, 0, y + h - 9); sg.addColorStop(0, 'rgba(10,8,6,.95)'); sg.addColorStop(1, 'rgba(10,8,6,.35)'); m.fillStyle = sg; m.fill(); }
      for (const k of posts) { const ph = 14 + hash(k, n) * 26, px = x + k; m.fillStyle = '#100c0a'; m.fillRect(px, y + h - 9 - ph, 4, ph); m.beginPath(); m.moveTo(px, y + h - 9 - ph); m.lineTo(px + 2, y + h - 14 - ph); m.lineTo(px + 4, y + h - 9 - ph); m.fill(); m.fillStyle = '#3a2a1e'; m.fillRect(px + 1, y + h - 9 - ph, 1, ph); }
      for (let k = 0; k < w; k += 10) { m.fillStyle = '#4a4440'; m.fillRect(x + k, y + h - 7, 9, 7); m.fillStyle = 'rgba(0,0,0,.4)'; m.fillRect(x + k, y + h - 7, 9, 2); } // the footing, sooted
      if (H && H.ch) { const cx = x + w - 26, cy = y - 12; m.fillStyle = '#6a625a'; m.fillRect(cx, cy, 12, h * .55); for (let k = 0; k * 6 < h * .55; k++) { m.fillStyle = k % 2 ? '#7e746a' : '#5e564e'; m.fillRect(cx + (k % 2) * 6, cy + k * 6, 6, 5); } const cg = m.createLinearGradient(0, cy, 0, cy + 30); cg.addColorStop(0, 'rgba(10,8,6,.9)'); cg.addColorStop(1, 'rgba(10,8,6,0)'); m.fillStyle = cg; m.fillRect(cx, cy, 12, 30); m.fillStyle = '#2a2420'; m.fillRect(cx - 1, cy - 2, 14, 3); } // the stone chimney survives the fire
      for (let k = 0; k < 10; k++) { m.fillStyle = 'rgba(255,110,40,.8)'; m.fillRect(x + 8 + hash(k, n + 6) * (w - 16), y + roofH * .5 + hash(n + 6, k) * h * .4, 2, 2); } // embers still glowing
      return;
    }
    // ---- knocked down ----
    const wallC = stone ? null : H && H.wall === 'barn' ? '#8a3428' : '#e6d8b8';
    for (const [sx, sw, sh] of [[0, .3, .9], [.72, .28, .6]]) { // two stubs of the front wall, broken diagonally
      const p0 = x + w * sx, p1 = p0 + w * sw, top = y + h - 9 - 30 * sh;
      m.save(); m.beginPath(); m.moveTo(p0, y + h - 7); m.lineTo(p0, top + (sx ? 14 : 0)); for (let q = 1; q <= 5; q++) m.lineTo(p0 + (p1 - p0) * q / 5, top + (sx ? (1 - q / 5) * 14 : q / 5 * 18) + (hash(q, n + sx * 9) - .5) * 6); m.lineTo(p1, y + h - 7); m.closePath(); m.clip();
      if (stone) vlStoneBlocks(m, p0, top - 20, p1 - p0, 60, 14, 7, [128, 122, 112], n); else { m.fillStyle = wallC; m.fillRect(p0, top - 20, p1 - p0, 60); m.fillStyle = '#5a3a20'; m.fillRect(p0, y + h - 10, p1 - p0, 3); m.fillRect(p0 + (sx ? p1 - p0 - 4 : 0), top - 20, 4, 60); }
      m.restore();
    }
    if (stone) { for (let k = 0; k * 12 < w; k++) { const hh = 4 + hash(k, n) * 16; vlStoneBlocks(m, x + k * 12, y + roofH * .35 - hh, 11, hh, 11, 6, [118, 112, 104], k + n); } } // the back wall, mostly fallen
    if (RF) { // the roof came down in two broken slabs, tilted, with the rafters showing at the tear
      for (const [ox, ow, rot] of [[.02, .5, .08], [.5, .48, -.1]]) {
        m.save(); m.translate(x + w * (ox + ow / 2), y + roofH * .55 + 6); m.rotate(rot); const sw2 = w * ow, sh2 = roofH * .7;
        m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(-sw2 / 2 + 3, -sh2 / 2 + 5, sw2, sh2);
        m.fillStyle = RF[3]; m.fillRect(-sw2 / 2, -sh2 / 2, sw2, sh2);
        for (let r = 0; r * 7 < sh2; r++) for (let q = 0; q * 10 < sw2; q++) { if (hash(q + ox * 50, r + n) < .12) continue; const z = hash(q + n, r); m.fillStyle = `rgb(${RF[0] + z * 26 | 0},${RF[1] + z * 14 | 0},${RF[2] + z * 10 | 0})`; m.fillRect(-sw2 / 2 + q * 10 + (r % 2) * 5, -sh2 / 2 + r * 7, 9, 6); }
        m.fillStyle = '#5a3a20'; const ex = ox ? -sw2 / 2 : sw2 / 2 - 3; for (let k = 0; k < 4; k++) m.fillRect(ex + (ox ? -6 : 0), -sh2 / 2 + 6 + k * sh2 / 4, 9, 3); // rafters sticking out of the tear
        m.restore();
      }
    }
    for (let k = 0; k < 40; k++) { const px = x + 2 + hash(k, n * 5) * (w - 4), py = y + h - 16 + hash(n * 5, k) * 16, r = hash(k * 3, n); m.fillStyle = stone || r < .4 ? `rgb(${120 + r * 40 | 0},${114 + r * 38 | 0},${104 + r * 30 | 0})` : r < .7 && RF ? `rgb(${RF[0]},${RF[1]},${RF[2]})` : '#d8ccb0'; m.fillRect(px, py, 3 + r * 6, 2 + r * 4); } // debris spilling out in front
    for (let k = 0; k < 3; k++) { const bx = x + 14 + hash(k, n + 2) * (w - 28), by = y + h - 20 + hash(n + 2, k) * 10, a = (hash(k, 9) - .5) * 1.4; m.save(); m.translate(bx, by); m.rotate(a); m.fillStyle = '#5a3a20'; m.fillRect(-15, -2, 30, 4); m.fillStyle = '#7a5a34'; m.fillRect(-15, -2, 30, 1); m.restore(); }
    if (H && H.ch) { const cx = x + w - 26; m.fillStyle = '#7a7068'; m.fillRect(cx, y + roofH * .2, 12, 26); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(cx, y + roofH * .2, 12, 3); }
  }
  function vlDrawStruct(m, i, fresh) { // fresh: draw it whole (the map is being loaded)
    const s = VL_STRUCTS[i], st = fresh ? null : vlSt(i), stg = vlStage(st), soot = st ? st.soot : 0;
    if (s.k === 'house') {
      if (stg === 3) { vlRubble(m, s, st); return; }
      vlHouse(m, s.H, s.n);
      if (st && city.vl.win[i]) vlWins(s).forEach(([wx, wy], k) => { if (!city.vl.win[i][k]) return; const x = wx - 8, y = wy - 5; // a broken window: dark inside, glass teeth around the edge, a shutter hanging loose
        m.fillStyle = '#16100c'; m.fillRect(x, y, 16, 10); m.fillStyle = 'rgba(200,235,255,.8)'; m.beginPath(); m.moveTo(x, y); m.lineTo(x + 5, y); m.lineTo(x + 1, y + 4); m.moveTo(x + 16, y + 10); m.lineTo(x + 10, y + 10); m.lineTo(x + 15, y + 5); m.moveTo(x + 16, y); m.lineTo(x + 12, y); m.lineTo(x + 16, y + 3); m.fill();
        m.fillStyle = '#5a3a20'; m.fillRect(x + 7, y, 2, 4); m.save(); m.translate(x + 23, y - 1); m.rotate(.5); m.fillStyle = s.H.sh; m.fillRect(0, 0, 5, 14); m.restore(); });
      const H = s.H, w = s.x1 - s.x0, h = s.y1 - s.y0, roofH = h - 40;
      vlSoot(m, s.x0 - 4, s.y0, w + 8, h, soot, i + 3);
      if (st && st.charred) { m.fillStyle = 'rgba(10,8,6,.55)'; for (const wx of [s.x0 + 9, s.x1 - 27]) m.fillRect(wx + 1, s.y0 + roofH + 10, 16, 10); } // the windows go dark
      if (stg >= 1) {
        vlCracks(m, s.x0, s.y0 + roofH, w, 33, i * 7 + 1, H.wall === 'stone' ? 4 : 2);
        for (let k = 0; k < 6; k++) { const tx = s.x0 - 4 + hash(k, i) * (w - 4), ty = s.y0 + hash(i, k) * (roofH - 10); m.fillStyle = '#2a1c12'; m.fillRect(tx, ty, 10, 7); m.fillStyle = '#6a4a28'; m.fillRect(tx, ty + 3, 10, 1.5); } // missing roof tiles show the battens
      }
      if (stg >= 2) {
        const hx = s.x0 + w * (.25 + hash(i, 3) * .4), hy = s.y0 + roofH * .35; // a hole in the roof with the rafters showing
        m.fillStyle = '#140e0a'; m.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.3, r = 15 + hash(k, i + 5) * 9; m.lineTo(hx + Math.cos(a) * r * 1.3, hy + Math.sin(a) * r * .8); } m.fill();
        m.fillStyle = st && st.charred ? '#1e1814' : '#6a4a28'; for (const k of [-12, 0, 12]) m.fillRect(hx + k - 1.5, hy - 14, 3, 28);
        const cx = hash(i, 8) > .5 ? s.x0 : s.x1 - 22; // a corner of the wall knocked out
        m.fillStyle = '#18120e'; m.beginPath(); m.moveTo(cx, s.y1 - 7); m.lineTo(cx, s.y0 + roofH + 6); m.lineTo(cx + 9, s.y0 + roofH + 10); m.lineTo(cx + 22, s.y0 + roofH + 18); m.lineTo(cx + 14, s.y1 - 14); m.lineTo(cx + 22, s.y1 - 7); m.fill();
        for (let k = 0; k < 10; k++) { const r = hash(k, i); m.fillStyle = H.wall === 'stone' ? '#8a8478' : r > .5 ? '#d8ccb0' : '#6a4a28'; m.fillRect(cx - 6 + r * 30, s.y1 - 4 + hash(i, k) * 7, 3 + r * 4, 3); } // debris at its foot
      }
    } else if (s.k === 'well') {
      if (stg === 3) { const x = VL_WELL.x * TILE + 16, y = VL_WELL.y * TILE + 18; m.fillStyle = '#1e3a5a'; m.beginPath(); m.ellipse(x, y, 9, 5, 0, 0, 6.3); m.fill(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.3; if (k % 3 === 0) continue; m.fillStyle = '#8a8478'; m.fillRect(x + Math.cos(a) * 12 - 3, y + 2 + Math.sin(a) * 7 - 2, 6, 3); } for (let k = 0; k < 8; k++) { m.fillStyle = '#76706a'; m.fillRect(x - 20 + hash(k, 4) * 40, y + 4 + hash(4, k) * 10, 4, 3); } return; }
      vlWell(m, stg >= 2);
      if (stg >= 1) vlCracks(m, VL_WELL.x * TILE + 2, VL_WELL.y * TILE + 14, 28, 12, 51, 2);
      vlSoot(m, s.x0, s.y0 + 10, 30, 20, soot, 9);
    } else if (s.k === 'stall') {
      const S = s.S, x = S.x * TILE, y = S.y * TILE;
      if (stg === 3) { for (let k = 0; k < 9; k++) { const a = (hash(k, S.x) - .5) * 2; m.save(); m.translate(x + 6 + hash(S.x, k) * 52, y + 14 + hash(k, 3) * 14); m.rotate(a); m.fillStyle = st.charred ? '#1e1814' : '#7a5230'; m.fillRect(-9, -1.5, 18, 3); m.restore(); } if (!st.charred) for (let k = 0; k < 6; k++) { m.fillStyle = ['#e84a3a', '#f4b43a', '#7ac04a'][k % 3]; m.beginPath(); m.arc(x + hash(k, 7) * 64, y + 20 + hash(7, k) * 14, 3, 0, 6.3); m.fill(); } return; }
      vlStall(m, S); if (stg >= 1) { m.fillStyle = '#2a1c12'; m.fillRect(x + 20 + hash(S.x, 2) * 20, y - 14, 14, 9); }
      vlSoot(m, x, y - 14, 64, 40, soot, S.x);
    } else if (s.k === 'hay') {
      if (stg === 3) { m.fillStyle = st.charred ? '#3a3430' : '#c8a048'; for (let k = 0; k < 14; k++) m.fillRect(s.x0 - 6 + hash(k, s.x0) * 38, s.y0 + 8 + hash(s.x0, k) * 16, 5, 2); if (st.charred) { m.fillStyle = 'rgba(60,56,50,.7)'; m.beginPath(); m.ellipse(s.x0 + 13, s.y0 + 14, 15, 7, 0, 0, 6.3); m.fill(); } return; }
      const px = s.x0, py = s.y0 - 4; m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px + 2, py + 20, 26, 5); m.fillStyle = '#d8b050'; m.fillRect(px, py + 4, 26, 18); m.fillStyle = 'rgba(120,80,20,.4)'; for (let k = 0; k < 26; k += 3) m.fillRect(px + k, py + 5, 1, 16); m.fillStyle = '#8a5a2a'; m.fillRect(px + 6, py + 4, 2, 18); m.fillRect(px + 18, py + 4, 2, 18);
      vlSoot(m, px, py + 4, 26, 18, soot, s.x0);
    } else if (s.k === 'ctower') {
      if (stg === 3) { vlTower(m, s.cx, s.by, s.R, s.H * .4, s.n, true); for (let k = 0; k < 22; k++) { const r = hash(k, s.n); m.fillStyle = r > .5 ? '#8a8478' : '#6e6860'; m.fillRect(s.cx - s.R - 10 + hash(s.n, k) * (s.R * 2 + 20), s.by - 6 + r * 12, 4 + r * 6, 3 + r * 3); } return; }
      vlTower(m, s.cx, s.by, s.R, s.H, s.n, stg >= 2);
      if (stg >= 1) vlCracks(m, s.cx - s.R * .7, s.by - s.H * .8, s.R * 1.4, s.H * .8, s.n, 4);
      if (stg >= 2) { m.fillStyle = '#16121a'; m.beginPath(); m.moveTo(s.cx - 8, s.by - s.H * .6); m.lineTo(s.cx + 6, s.by - s.H * .66); m.lineTo(s.cx + 12, s.by - s.H * .45); m.lineTo(s.cx - 4, s.by - s.H * .4); m.fill(); } // a hole knocked in it
      vlSoot(m, s.cx - s.R, s.by - s.H, s.R * 2, s.H, soot, s.n);
    } else if (s.k === 'tree') {
      const x = s.tx * TILE + 16, y = s.ty * TILE + 22;
      if (st && (st.charred || stg === 3)) { // a bare, burnt tree or a broken stump with the trunk on the ground
        m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 3, y + 6, 12, 5, 0, 0, 6.3); m.fill();
        if (st.charred) { m.strokeStyle = '#1e1814'; m.lineWidth = 4; m.beginPath(); m.moveTo(x, y + 4); m.lineTo(x, y - 26); m.stroke(); m.lineWidth = 2; m.beginPath(); m.moveTo(x, y - 12); m.lineTo(x - 10, y - 24); m.moveTo(x, y - 18); m.lineTo(x + 9, y - 30); m.moveTo(x, y - 24); m.lineTo(x - 4, y - 34); m.stroke(); }
        else { m.fillStyle = '#5a3a20'; m.fillRect(x - 4, y - 4, 8, 9); m.fillStyle = '#c8a070'; m.beginPath(); m.ellipse(x, y - 4, 4, 1.5, 0, 0, 6.3); m.fill(); m.save(); m.translate(x + 6, y + 2); m.rotate(-.15); m.fillStyle = '#5a3a20'; m.fillRect(0, -3, 30, 6); m.fillStyle = '#3c6e30'; m.beginPath(); m.arc(34, -2, 11, 0, 6.3); m.fill(); m.restore(); }
        return;
      }
      vlTree(m, s.tx, s.ty, s.n);
      if (stg >= 1) for (let k = 0; k < (stg === 2 ? 6 : 3); k++) { m.fillStyle = 'rgba(30,20,12,.5)'; m.beginPath(); m.arc(x - 12 + hash(k, s.n) * 24, y - 30 + hash(s.n, k) * 18, 4, 0, 6.3); m.fill(); }
      vlSoot(m, x - 16, y - 34, 32, 30, soot, s.n);
    }
  }
  let vlBase = null; // the ground without the buildings (to repaint one building as it breaks)
  function vlPaint(m) {
    vlBase = document.createElement('canvas'); vlBase.width = VL_C * TILE; vlBase.height = VL_R * TILE; const b = vlBase.getContext('2d');
    vlGrass(b); vlRoad(b); vlPaths(b); vlCrops(b); vlPond(b); vlRiver(b); vlBorder(b); vlCastle(b);
    m.drawImage(vlBase, 0, 0);
    for (let i = 0; i < VL_STRUCTS.length; i++) vlDrawStruct(m, i, true);
  }
  function vlRepaint(i) { // one building changed: repaint its patch of ground and every building that overlaps it
    if (!vlBase) return; const s = VL_STRUCTS[i], m = mapCv.getContext('2d');
    const x = Math.max(0, s.x0 - 40), y = Math.max(0, s.y0 - 50), w = s.x1 - s.x0 + 80, h = s.y1 - s.y0 + 70;
    m.save(); m.beginPath(); m.rect(x, y, w, h); m.clip(); m.drawImage(vlBase, x, y, w, h, x, y, w, h);
    for (let j = 0; j < VL_STRUCTS.length; j++) { const o = VL_STRUCTS[j]; if (o.x1 + 40 > x && o.x0 - 40 < x + w && o.y1 + 50 > y && o.y0 - 50 < y + h) vlDrawStruct(m, j); }
    m.restore();
  }
  function vlChips(s, x, y, n, big) { // pieces fly off (pseudo 3D: they rise, fall and bounce) and a puff of dust
    const V = city.vl, c = VL_MATS[s.mat].chip;
    for (let k = 0; k < n; k++) V.deb.push({ x, y, z: 4 + Math.random() * 14, vx: (Math.random() - .5) * (big ? 220 : 120), vy: (Math.random() - .5) * (big ? 120 : 70), vz: 60 + Math.random() * (big ? 180 : 110), rot: Math.random() * 6, vr: (Math.random() - .5) * 14, s: 2 + Math.random() * (big ? 5 : 3), c: `rgb(${c[0] + (Math.random() * 30 - 15) | 0},${c[1] + (Math.random() * 30 - 15) | 0},${c[2] + (Math.random() * 30 - 15) | 0})`, t: 0 });
    for (let k = 0; k < (big ? 10 : 3); k++) V.dust.push({ x: x + (Math.random() - .5) * (big ? 60 : 14), y: y + (Math.random() - .5) * (big ? 30 : 8), r: big ? 14 : 6, t: 0, max: big ? 1.6 : .7 });
  }
  function vlHit(i, amt, x, y, kind) { // kind: 'fire' or 'phys'
    const s = VL_STRUCTS[i], st = city.vl.st[i], M = VL_MATS[s.mat]; if (st.dead) return;
    const before = vlStage(st);
    if (kind === 'fire') { st.heat += 1; st.soot = Math.min(1, st.soot + (M.ign > 1e8 ? .006 : .02)); st.hp -= amt * M.fire; if (st.heat >= M.ign && !st.burn) { st.burn = true; st.charred = true; } }
    else { st.hp -= amt * M.phys; vlChips(s, x, y, 5, false); shake = Math.max(shake, .08); if (s.k === 'house') vlWinHit(i, amt, x, y); }
    vlAfter(i, before);
  }
  function vlWins(s) { // the windows of a house: [x, y] of their centres
    if (s.H.wall === 'barn') return []; const wy = s.y0 + (s.y1 - s.y0 - 40) + 15; return [[s.x0 + 18, wy], [s.x1 - 18, wy]];
  }
  function vlWinHit(i, amt, x, y) { // a window breaks if the blow lands right on it, or if it was a heavy one anywhere on that side
    const V = city.vl, s = VL_STRUCTS[i], br = V.win[i] || (V.win[i] = []);
    vlWins(s).forEach(([wx, wy], k) => {
      if (br[k]) return; const dd = Math.hypot(x - wx, y - wy);
      if (!(dd < 24 || (amt >= 20 && dd < 60))) return;
      br[k] = true; sfx('hit'); shake = Math.max(shake, .12);
      for (let q = 0; q < 12; q++) V.deb.push({ x: wx, y: wy, z: 10 + Math.random() * 8, vx: (Math.random() - .5) * 120, vy: 20 + Math.random() * 60, vz: 40 + Math.random() * 80, rot: Math.random() * 6, vr: (Math.random() - .5) * 20, s: 2 + Math.random() * 3, c: q % 3 ? 'rgba(200,235,255,.9)' : 'rgba(255,217,138,.9)', t: 0 });
      vlRepaint(i);
    });
  }
  function vlAfter(i, before) {
    const s = VL_STRUCTS[i], st = city.vl.st[i];
    if (st.hp <= 0) { st.dead = true; st.burn = false; vlFall(i); return; }
    const now = vlStage(st), sootQ = Math.round(st.soot * 4);
    if (now !== before) { vlChips(s, (s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2, 12, true); shake = Math.max(shake, .25); sfx('hit'); gold += 2; floatTxt((s.x0 + s.x1) / 2, s.y0 - 10, '+2'); }
    if (now !== before || sootQ !== st.sootQ) { st.sootQ = sootQ; vlRepaint(i); }
  }
  function vlFall(i) { // it comes down: a cloud of dust, a shower of pieces, and its ground becomes walkable rubble
    const s = VL_STRUCTS[i], cx = (s.x0 + s.x1) / 2, cy = (s.y0 + s.y1) / 2, big = s.k === 'house';
    vlChips(s, cx, cy, big ? 40 : 14, true); if (big) for (let k = 0; k < 8; k++) vlChips(s, s.x0 + Math.random() * (s.x1 - s.x0), s.y0 + Math.random() * (s.y1 - s.y0), 4, true);
    shake = Math.max(shake, big ? .7 : .3); sfx('brazier'); if (navigator.vibrate) navigator.vibrate(big ? [30, 20, 60] : 20);
    const g = big ? 10 : s.k === 'tree' ? 0 : 3; if (g) { gold += g; floatTxt(cx, s.y0 - 14, '+' + g); }
    if (s.k !== 'tree' && s.k !== 'ctower') for (let y = Math.floor(s.y0 / TILE); y < Math.ceil(s.y1 / TILE); y++) for (let x = Math.floor(s.x0 / TILE); x < Math.ceil(s.x1 / TILE); x++) if (VL_GRID[y] && VL_GRID[y][x] === 'D') grid[y][x] = 0;
    vlRepaint(i);
  }
  function vlEnter() { // fresh buildings, a few chickens near the barn, and villagers along the road
    city.vl = { win: {}, roast: [], hens: [], deb: [], dust: [], arch: {}, arw: [], bf: { ph: 'idle', t: 0, gate: 0, door: 0 }, st: VL_STRUCTS.map(s => ({ hp: VL_MATS[s.mat].hp, max: VL_MATS[s.mat].hp, heat: 0, soot: 0, sootQ: 0, burn: false, charred: false, dead: false })), pc: 0, pb: 0, pt: 0, gateSaid: false };
    for (let k = 0; k < 7; k++) city.vl.hens.push({ x: (45 + hash(k, 2) * 9) * TILE, y: (13 + hash(2, k) * 3) * TILE, vx: 0, vy: 0, t: hash(k, k) * 5, peck: 0, face: 1, run: 0 });
    for (let i = 0; i < 16; i++) {
      let x, y, k = 0;
      do { x = (3 + Math.random() * 62) * TILE; y = (vlPath(x / TILE) + (Math.random() - .5) * 5) * TILE; } while ((solidAt(x, y) || y < 2 * TILE || y > (VL_R - 2) * TILE) && ++k < 30);
      citizens.push({ x, y, vx: 0, vy: 0, t: Math.random() * 5, face: 1, scared: 0, look: Math.floor(Math.random() * 6), say: 0, wT: 0, down: 0, burnT: 0, charred: false, summons: 0, cast: 0 });
    }
  }
  const vlNear = (s, x, y, r) => Math.hypot(x - Math.max(s.x0, Math.min(s.x1, x)), y - Math.max(s.y0, Math.min(s.y1, y))) < r;
  function vlUpdate(dt) {
    const V = city.vl; if (!V) return; const d = dragon;
    for (let i = 0; i < VL_HOUSES.length; i++) { const H = VL_HOUSES[i]; if (H.ch && !V.st[i].dead && Math.random() < dt * .45) smoke.push({ x: (H.x1 + 1) * TILE - 20 + (Math.random() - .5) * 4, y: H.y0 * TILE - 14, vx: 6 + Math.random() * 6, vy: -18 - Math.random() * 8, life: 0, max: 1.8, size: 2.5 + Math.random() * 2 }); }
    // your fire: each flame counts once against what it touches
    for (const p of fire) if (p.hot && !p.vl) for (let i = 0; i < VL_STRUCTS.length; i++) { const s = VL_STRUCTS[i]; if (!V.st[i].dead && vlNear(s, p.x, p.y, 8)) { p.vl = true; vlHit(i, 1.5, p.x, p.y, 'fire'); break; } }
    // claws, bite and tail: the moment each one starts
    const px = d.x + d.dirX * 16, py = d.y + d.dirY * 10;
    const hitAll = (amt, x, y, r) => { for (let i = 0; i < VL_STRUCTS.length; i++) if (!V.st[i].dead && vlNear(VL_STRUCTS[i], x, y, r)) vlHit(i, amt, x, y, 'phys'); };
    if (d.claw > 0 && !(V.pc > 0)) hitAll(10, px, py, 22);
    if (d.bite > 0 && !(V.pb > 0)) hitAll(16, px, py, 24);
    if (d.tailFx > 0 && !(V.pt > 0)) hitAll(24, d.x, d.y, 55);
    V.eClaw = d.claw > 0 && !(V.pc > 0); V.eBite = d.bite > 0 && !(V.pb > 0); V.eTail = d.tailFx > 0 && !(V.pt > 0); // (the moment each blow starts, for the chickens too)
    V.pc = d.claw; V.pb = d.bite; V.pt = d.tailFx;
    // burning buildings: they lose life, smoke, throw embers and heat their neighbours
    for (let i = 0; i < VL_STRUCTS.length; i++) {
      const s = VL_STRUCTS[i], st = V.st[i]; if (!st.burn || st.dead) continue;
      const before = vlStage(st); st.hp -= VL_MATS[s.mat].dps * dt; st.soot = Math.min(1, st.soot + dt * .08);
      const x = s.x0 + Math.random() * (s.x1 - s.x0), y = s.y0 + Math.random() * (s.y1 - s.y0) * .6;
      if (Math.random() < dt * 2) smoke.push({ x, y: y - 10, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 20, life: 0, max: 2.4, size: 6 + Math.random() * 6 });
      if (Math.random() < dt * 8) sparks.push({ x, y, vx: (Math.random() - .5) * 40, vy: -60 - Math.random() * 60, life: 0, max: .7, col: [255, 160 + Math.random() * 60 | 0, 60] });
      if (Math.random() < dt * 1.5) for (let j = 0; j < VL_STRUCTS.length; j++) if (j !== i && !V.st[j].dead && VL_MATS[VL_STRUCTS[j].mat].ign < 1e8) { const o = VL_STRUCTS[j]; if (vlNear(o, (s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2, (s.x1 - s.x0) / 2 + 30)) { V.st[j].heat += 2; if (V.st[j].heat >= VL_MATS[o.mat].ign) { V.st[j].burn = true; V.st[j].charred = true; } } }
      vlAfter(i, before);
    }
    for (let i = 0; i < VL_STRUCTS.length; i++) { const s = VL_STRUCTS[i], st = V.st[i]; if (!st.dead || !st.charred) continue; st.deadT = (st.deadT || 0) + dt; if (st.deadT < 25 && Math.random() < dt * (1.2 - st.deadT / 25)) smoke.push({ x: s.x0 + Math.random() * (s.x1 - s.x0), y: s.y0 + (s.y1 - s.y0) * (.4 + Math.random() * .4), vx: 4, vy: -14 - Math.random() * 10, life: 0, max: 2.2, size: 3 + Math.random() * 3 }); } // a burnt-out shell keeps smoking a while
    // flying pieces and dust
    for (let k = V.deb.length - 1; k >= 0; k--) { const b = V.deb[k]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vz -= 420 * dt; b.z += b.vz * dt; b.rot += b.vr * dt; if (b.z < 0) { b.z = 0; b.vz *= -.3; b.vx *= .5; b.vy *= .5; b.vr *= .5; } if (b.t > 3) V.deb.splice(k, 1); }
    for (let k = V.dust.length - 1; k >= 0; k--) { const u = V.dust[k]; u.t += dt; u.r += dt * 26; u.y -= dt * 6; if (u.t > u.max) V.dust.splice(k, 1); }
    // the castle gate is shut (its inside is the next map)
    vlFightUpdate(dt);
    // the archers: each one aims at you when you come near, draws, and lets fly (until its tower falls)
    for (let i = 0; i < VL_STRUCTS.length; i++) {
      const s = VL_STRUCTS[i]; if (s.k !== 'ctower') continue; const st = V.st[i], a = V.arch[s.n] || (V.arch[s.n] = { cd: 1 + Math.random() * 1.5, aim: Math.PI / 2, pull: 0 }); if (st.dead) continue;
      const sx = s.cx, sy = s.by - s.H - 10, dd = Math.hypot(d.x - sx, d.y - sy);
      if (d.dead || dd > 360 || cine || V.bf.won) { a.pull = Math.max(0, a.pull - dt * 2); continue; }
      const want = Math.atan2(d.y - 8 - sy, d.x - sx); a.aim += Math.atan2(Math.sin(want - a.aim), Math.cos(want - a.aim)) * Math.min(1, dt * 6);
      a.cd -= dt; a.pull = Math.min(1, Math.max(a.pull, 1 - a.cd / .8));
      if (a.cd <= 0) { a.cd = 2.4 + Math.random() * .9; a.pull = 0; V.arw.push({ x: sx + Math.cos(a.aim) * 12, y: sy + Math.sin(a.aim) * 12, vx: Math.cos(a.aim) * 240, vy: Math.sin(a.aim) * 240, t: 0, x0: sx, y0: sy, dmg: bossDmgAt(BOSS_LV.v2valdoria || 10) * .35 }); sfx('hit'); }
    }
    if (cine || V.bf.won) V.arw.length = 0; // (no arrows while a scene plays, nor once the brothers have fallen)
    for (let k = V.arw.length - 1; k >= 0; k--) { // their arrows fly over walls and water; they stop when they hit you or after a while
      const r = V.arw[k]; r.t += dt; r.x += r.vx * dt; r.y += r.vy * dt;
      if (!d.dead && Math.hypot(r.x - d.x, r.y - (d.y - 4)) < 13) { if (d.inv <= 0) hurtDragon(r); V.arw.splice(k, 1); continue; }
      if (r.t > 2.2) { sparks.push({ x: r.x, y: r.y, vx: 0, vy: -20, life: 0, max: .25, col: [220, 220, 220] }); V.arw.splice(k, 1); }
    }
    // the chickens peck around and flee from the dragon (not too fast); fire or a claw turns one into roast chicken, which you can eat
    for (let k = V.hens.length - 1; k >= 0; k--) { const c = V.hens[k]; let hit = Math.hypot(c.x - px, c.y - py) < 24 && (V.eClaw || V.eBite) || (V.eTail && Math.hypot(c.x - d.x, c.y - d.y) < 55);
      if (!hit) for (const p of fire) if (p.hot && Math.hypot(p.x - c.x, p.y - c.y) < 12) { hit = true; break; }
      if (hit) { V.hens.splice(k, 1); V.roast.push({ x: c.x, y: c.y, t: 0 }); for (let q = 0; q < 10; q++) sparks.push({ x: c.x, y: c.y - 4, vx: (Math.random() - .5) * 80, vy: -40 - Math.random() * 40, life: 0, max: .5, col: [255, 255, 255] }); smoke.push({ x: c.x, y: c.y - 4, vx: 0, vy: -20, life: 0, max: 1, size: 5 }); } }
    for (let k = V.roast.length - 1; k >= 0; k--) { const r = V.roast[k]; r.t += dt; if (r.t > .6 && Math.hypot(r.x - d.x, r.y - d.y) < 18) { V.roast.splice(k, 1); d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .05); floatTxt(r.x, r.y - 16, '🍗 +vida'); sfx('coin'); } }
    for (const c of V.hens) {
      c.t += dt; c.peck = Math.max(0, c.peck - dt);
      const dx = c.x - d.x, dy = c.y - d.y, dd = Math.hypot(dx, dy);
      if (dd < 60) { c.run = .8; c.vx = dx / dd * 50; c.vy = dy / dd * 50; }
      else if (c.run > 0) c.run -= dt;
      else if (Math.random() < dt * .8) { const a = Math.random() * 6.3; c.vx = Math.cos(a) * 14; c.vy = Math.sin(a) * 14; }
      else if (Math.random() < dt) { c.vx = c.vy = 0; c.peck = .5; }
      const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
      if (!solidAt(nx, ny) && ny > 1.5 * TILE && ny < (VL_R - 1.3) * TILE) { c.x = nx; c.y = ny; } else { c.vx *= -1; c.vy *= -1; }
      if (Math.abs(c.vx) > 2) c.face = c.vx > 0 ? 1 : -1;
    }
  }
  function vlGround(time) { // the river flowing, the pond's ripples and the chickens
    ctx.fillStyle = 'rgba(200,230,255,.3)'; for (let k = 0; k < 46; k++) { const n = VL_RIVER_PTS.length, f = (hash(k, 1) * n + time * (8 + hash(1, k) * 6)) % (n - 2) | 0, [x, y] = VL_RIVER_PTS[f], [x2, y2] = VL_RIVER_PTS[f + 1], a = Math.atan2(y2 - y, x2 - x), o = (hash(k, 2) - .5) * 2 * (VL_RIVER.half - .5); ctx.save(); ctx.translate((x - Math.sin(a) * o) * TILE, (y + Math.cos(a) * o) * TILE); ctx.rotate(a); ctx.fillRect(-5, -.75, 8 + hash(2, k) * 8, 1.5); ctx.restore(); } // the current, following the river
    { const gmx = (VL_CASTLE.gate + 1) * TILE, ky0 = VL_CASTLE.keepY * TILE; for (const bx of [gmx - 3.4 * TILE, gmx + 3.4 * TILE]) for (const [c, k] of [['rgba(255,110,30,.85)', 1], ['rgba(255,210,90,.9)', .55]]) { const h = (12 + Math.sin(time * 9 + bx) * 3) * k; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(bx - 7 * k, ky0 + 1); ctx.quadraticCurveTo(bx - 6 * k, ky0 - h * .5, bx + Math.sin(time * 7 + bx) * 2, ky0 - h); ctx.quadraticCurveTo(bx + 6 * k, ky0 - h * .5, bx + 7 * k, ky0 + 1); ctx.fill(); } } // the braziers burn
    const P = VL_POND, cx = (P.x0 + P.x1 + 1) / 2 * TILE, cy = (P.y0 + P.y1 + 1) / 2 * TILE;
    for (let k = 0; k < 3; k++) { const ph = (time * .5 + k / 3) % 1; ctx.strokeStyle = `rgba(200,230,255,${.35 * (1 - ph)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx + (k - 1) * 22, cy + (k % 2) * 10 - 4, 4 + ph * 14, 2 + ph * 6, 0, 0, 6.3); ctx.stroke(); }
    vlFightGround();
    const V = city.vl; if (!V) return;
    for (const r of V.roast) { const b = Math.max(0, .6 - r.t) * 20; ctx.save(); ctx.translate(r.x, r.y - Math.sin(Math.min(1, r.t / .6) * Math.PI) * 10); // a roast chicken, steaming
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(0, 6 + b * 0, 8, 2.5, 0, 0, 6.3); ctx.fill();
      ctx.fillStyle = '#9a5a20'; ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 5.5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#c8802e'; ctx.beginPath(); ctx.ellipse(-1, -1.5, 5, 3, 0, 0, 6.3); ctx.fill();
      for (const sx of [-1, 1]) { ctx.fillStyle = '#9a5a20'; ctx.beginPath(); ctx.ellipse(sx * 7, 2, 3, 2.2, sx * .5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#f2ead8'; ctx.fillRect(sx * 9.5 - 1, 1, 2, 2); }
      ctx.restore(); if (Math.random() < .05) smoke.push({ x: r.x, y: r.y - 6, vx: 0, vy: -14, life: 0, max: .8, size: 2 }); }
    for (const c of V.hens) {
      const hop = Math.hypot(c.vx, c.vy) > 5 ? Math.abs(Math.sin(c.t * 14)) * 2 : 0, pk = c.peck > 0 ? Math.abs(Math.sin(c.t * 20)) * 3 : 0;
      ctx.save(); ctx.translate(c.x, c.y - hop); ctx.scale(c.face, 1);
      ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(0, 5 + hop, 6, 2, 0, 0, 6.3); ctx.fill();
      ctx.fillStyle = '#e0a040'; ctx.fillRect(-2, 2, 1, 3); ctx.fillRect(1, 2, 1, 3);
      ctx.fillStyle = '#f4f0e6'; ctx.beginPath(); ctx.ellipse(0, -1, 6, 4.5, 0, 0, 6.3); ctx.fill(); ctx.fillRect(-7, -5, 3, 4);
      ctx.beginPath(); ctx.arc(5, -5 + pk, 3, 0, 6.3); ctx.fill();
      ctx.fillStyle = '#d83a3a'; ctx.fillRect(4, -9 + pk, 3, 2); ctx.fillStyle = '#e8a030'; ctx.fillRect(8, -5 + pk, 2, 1.5); ctx.fillStyle = '#222'; ctx.fillRect(6, -6 + pk, 1, 1);
      ctx.restore();
    }
    for (const b of V.deb) if (b.z <= 0) vlDeb(b); // pieces already on the ground
    for (let i = 0; i < VL_STRUCTS.length; i++) { const s = VL_STRUCTS[i], st = V.st[i]; if (!st.dead || !st.charred || s.k !== 'house' || (st.deadT || 0) > 60) continue; const k0 = Math.max(0, 1 - (st.deadT || 0) / 60); for (let k = 0; k < 12; k++) { const a = .5 + .5 * Math.sin(time * (2 + hash(k, i) * 3) + k * 1.7); ctx.fillStyle = `rgba(255,${120 + a * 80 | 0},40,${(a * .8 * k0).toFixed(2)})`; ctx.beginPath(); ctx.arc(s.x0 + 8 + hash(k, i + 6) * (s.x1 - s.x0 - 16), s.y0 + (s.y1 - s.y0) * (.45 + hash(i + 6, k) * .4), 1.5 + a * 1.5, 0, 6.3); ctx.fill(); } } // embers breathing in the ashes
  }
  function vlDeb(b) { ctx.save(); ctx.globalAlpha = Math.min(1, (3 - b.t) * 2); ctx.translate(b.x, b.y - b.z); ctx.rotate(b.rot); ctx.fillStyle = b.c; ctx.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); ctx.restore(); }
  function vlWorld(time) { // flames on what burns, pieces in the air and dust (above everything)
    const V = city.vl; if (!V) return;
    for (let i = 0; i < VL_STRUCTS.length; i++) {
      const s = VL_STRUCTS[i], st = V.st[i]; if (!st.burn || st.dead) continue;
      const w = s.x1 - s.x0, n = Math.max(2, Math.round(w / 18));
      for (let k = 0; k < n; k++) {
        const fx = s.x0 + (k + .5) / n * w + Math.sin(time * 3 + k) * 3, fy = s.y0 + (s.y1 - s.y0) * (.25 + hash(k, i) * .4), fh = 16 + Math.sin(time * 9 + k * 2.3) * 5 + hash(i, k) * 10, fw = 7 + hash(k, i + 1) * 4;
        for (const [c, kk] of [['rgba(220,70,20,.85)', 1], ['rgba(255,150,40,.9)', .7], ['rgba(255,230,120,.95)', .4]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(fx - fw * kk, fy); ctx.quadraticCurveTo(fx - fw * kk, fy - fh * kk * .6, fx + Math.sin(time * 7 + k) * 3, fy - fh * kk); ctx.quadraticCurveTo(fx + fw * kk, fy - fh * kk * .6, fx + fw * kk, fy); ctx.fill(); }
      }
    }
    for (const b of V.deb) if (b.z > 0) { ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(b.x - b.s / 2, b.y - 1, b.s, 2); vlDeb(b); }
    for (let i = 0; i < VL_STRUCTS.length; i++) { const s = VL_STRUCTS[i]; if (s.k === 'ctower' && !V.st[i].dead && V.arch[s.n]) vlArcher(s, V.arch[s.n]); }
    for (const r of V.arw) { const a = Math.atan2(r.vy, r.vx); ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(a); ctx.fillStyle = '#6a4a28'; ctx.fillRect(-10, -.8, 14, 1.6); ctx.fillStyle = '#c8c8d0'; ctx.beginPath(); ctx.moveTo(4, -2.5); ctx.lineTo(9, 0); ctx.lineTo(4, 2.5); ctx.fill(); ctx.fillStyle = '#e8e0d0'; ctx.fillRect(-11, -2, 4, 1.2); ctx.fillRect(-11, .8, 4, 1.2); ctx.restore(); }
    vlSeeThrough();
    for (const u of V.dust) { ctx.fillStyle = `rgba(190,176,150,${(.45 * (1 - u.t / u.max)).toFixed(2)})`; ctx.beginPath(); ctx.arc(u.x, u.y, u.r, 0, 6.3); ctx.fill(); }
  }
  // ===== The courtyard fight: the gate drops behind you, the keep's great doors open, and the Dragon-Hunter Brothers come out =====
  const vlGateX = () => (VL_CASTLE.gate + 1) * TILE, vlDoorY = () => VL_CASTLE.keepY * TILE;
  // ===== The town defends itself: a lookout rings the bell, the guards come out of their own houses as you pass, hunters wait behind the market stalls, and the castle sends its guard over the drawbridge =====
  const vlDoor = n => { const H = VL_HOUSES[n]; return [(H.x0 + H.x1 + 1) / 2 * TILE, H.back ? H.y0 * TILE - 14 : (H.y1 + 1) * TILE + 12]; };
  const VL_EVENTS = [ // at: the column you reach; who: [type, where] (where: a house number, 'stall' + its number, or 'gate')
    { at: 7, bell: true },
    { at: 10, who: [['knight', 1], ['squire', 6]] },
    { at: 18, who: [['archer', 2], ['knight', 7]] },
    { at: 26, who: [['archer', 'stall0'], ['archer', 'stall1'], ['healer', 'stall0']], say: '¡Una emboscada en el mercado!' },
    { at: 41, who: [['knight', 3], ['squire', 8], ['archer', 3]] },
    { at: 52, who: [['knight', 4], ['knight', 9], ['healer', 9]] },
    { at: 86, who: [['knight', 'gate'], ['archer', 'gate'], ['knight', 'gate'], ['squire', 'gate']], say: '¡La guardia del castillo sale a tu encuentro!' },
  ];
  function vlEvents() {
    const V = city.vl, d = dragon; V.evDone = V.evDone || 0;
    while (V.evDone < VL_EVENTS.length && d.x > VL_EVENTS[V.evDone].at * TILE) {
      const E = VL_EVENTS[V.evDone++];
      if (E.bell) { say('🔔 ¡Un dragón! ¡Toquen la campana!', '#ffd34a', true); sfx('brazier'); continue; }
      if (E.say) say(E.say, '#ff9a7a', true);
      E.who.forEach(([type, w], k) => {
        let x, y;
        if (w === 'gate') { x = vlGateX() + (k % 2 ? 16 : -16); y = (VL_CASTLE.wallY + 1.5) * TILE - k * 8; }
        else if (typeof w === 'string') { const S = VL_STALLS[+w.slice(5)]; x = (S.x + .5 + k * .6) * TILE; y = (S.y + 1.6) * TILE; } // they crouched behind the stall
        else [x, y] = vlDoor(w);
        spawnHero(type, x, y); const h = heroes[heroes.length - 1]; h.face = d.x < x ? -1 : 1;
        for (let q = 0; q < 6; q++) smoke.push({ x: x + (Math.random() - .5) * 14, y: y + 4, vx: (Math.random() - .5) * 30, vy: -12, life: 0, max: .6, size: 4 });
      });
    }
  }
  function vlFightUpdate(dt) {
    const V = city.vl, d = dragon, B = V.bf;
    if (B.ph === 'idle') vlEvents();
    if (B.won) { B.backT -= dt; if ((B.backT <= 0 && !items.some(it => it.kind === 'bannerorb')) || B.backT < -6) { B.backT = 1e9; travel('dungeon'); } return; } // back to the dungeon, as after any journey
    if (B.ph === 'idle' && d.y < (VL_CASTLE.wallY - .3) * TILE && d.x > VL_CASTLE.x0 * TILE) { // you are inside: the portcullis comes down
      B.ph = 'shut'; B.t = 0; say('¡El rastrillo cae tras de ti!', '#ff9a7a', true); sfx('brazier'); shake = .6;
      for (let y = VL_CASTLE.wallY; y <= VL_CASTLE.wallY + 1; y++) for (let x = VL_CASTLE.gate; x < VL_CASTLE.gate + 2; x++) grid[y][x] = 1;
      if (solidAt(d.x, d.y)) { d.y = (VL_CASTLE.wallY - .5) * TILE; d.vy = 0; }
    }
    if (B.ph === 'idle') return; B.t += dt; B.gate = Math.min(1, B.gate + dt * 2.2);
    if (B.ph === 'shut' && B.t > 1.4) { // the keep's doors swing open; the camera looks at them
      B.ph = 'doors'; B.t = 0; cine = { t: 0, x: vlGateX(), y: vlDoorY() + 3 * TILE, len: 6.2 }; sfx('portal');
    }
    if (B.ph === 'doors') {
      B.door = Math.min(1, B.t / 1.6);
      if (B.t > 1.7 && !B.spawned) { B.spawned = true; city.spawned = true; // out they come, side by side
        [['bsword', -22, -2.2], ['bshield', 22, 2.2]].forEach(([v, ox, tx]) => { spawnHero('golden', vlGateX() + ox, vlDoorY() + 10); const h = heroes[heroes.length - 1]; brSetup(h, v, null); h.enterTo = null; h.face = 1; h.vlTo = [vlGateX() + tx * TILE, vlDoorY() + 4.2 * TILE]; h.inv = 0; });
        say('¡Los Hermanos Cazadragones!', '#ffd34a', true); shake = .4;
      }
      for (const h of heroes) if (h.vlTo) { h.t += dt; const dx = h.vlTo[0] - h.x, dy = h.vlTo[1] - h.y, l = Math.hypot(dx, dy); if (l > 2) { h.x += dx / l * 46 * dt; h.y += dy / l * 46 * dt; h.vx = dx / l * 46; h.vy = dy / l * 46; } else { h.vx = h.vy = 0; h.face = d.x < h.x ? -1 : 1; } }
      if (B.t > 2.6 && !B.line1) { B.line1 = true; const v = heroes.find(h => h.br && h.gv === 'bsword'); if (v) { v.sayT = 2.4; floatTxt(v.x, v.y - 40, 'Valdo: ¡Por Valdoria!'); } }
      if (B.t > 3.8 && !B.line2) { B.line2 = true; const o = heroes.find(h => h.br && h.gv === 'bshield'); if (o) floatTxt(o.x, o.y - 40, 'Doro: Ningún dragón cruza estos muros.'); }
      if (!cine) { B.ph = 'fight'; for (const h of heroes) h.vlTo = null; }
    }
    if (B.ph === 'fight' && !B.won && B.spawned && !heroes.some(h => h.br && h.state !== 'dead')) { // you won
      B.won = true; city.won = true; gold += 80; say('¡Venciste a los Hermanos Cazadragones! +80 oro', '#ffd34a', true);
      const L = heroes.find(h => h.br) || d; if (!atkOwn.banner) items.push({ x: L.x, y: L.y, t: 0, kind: 'bannerorb' });
      B.backT = 5;
    }
  }
  function vlFightGround() { // the portcullis falling over the gate, and the keep's doors opening
    const B = city.vl && city.vl.bf; if (!B || B.ph === 'idle') return;
    const gx0 = VL_CASTLE.gate * TILE, gx1 = gx0 + 2 * TILE, GL = (VL_CASTLE.wallY + 2) * TILE, ay0 = GL - 66 * .58, r = TILE, drop = B.gate;
    ctx.save(); ctx.beginPath(); ctx.rect(gx0, ay0 - r, gx1 - gx0, GL - ay0 + r); ctx.clip();
    const bot = ay0 - r + 14 + (GL - ay0 + r - 14) * drop;
    ctx.fillStyle = '#2a2630'; for (let x = gx0 + 6; x < gx1 - 2; x += 8) { ctx.fillRect(x - 2, ay0 - r, 4, bot - ay0 + r); ctx.fillStyle = '#7a7480'; ctx.beginPath(); ctx.moveTo(x - 2.5, bot); ctx.lineTo(x, bot + 6); ctx.lineTo(x + 2.5, bot); ctx.fill(); ctx.fillStyle = '#2a2630'; }
    for (let y = bot - 8; y > ay0 - r; y -= 12) ctx.fillRect(gx0, y, gx1 - gx0, 3);
    ctx.restore();
    if (B.door > 0) { const x = vlGateX(), ky = vlDoorY(), k = B.door; ctx.fillStyle = '#0c0a0e'; ctx.fillRect(x - 24, ky - 70, 48, 70); ctx.beginPath(); ctx.arc(x, ky - 70, 24, Math.PI, 0); ctx.fill(); // the dark inside
      for (const s of [-1, 1]) { const w = 24 * (1 - k * .82); ctx.fillStyle = '#4a2e18'; ctx.fillRect(s < 0 ? x - 24 : x + 24 - w, ky - 70, w, 70); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(s < 0 ? x - 24 + w - 2 : x + 24 - w, ky - 70, 2, 70); ctx.fillStyle = '#2a2a2e'; ctx.fillRect(s < 0 ? x - 24 : x + 24 - w, ky - 54, w, 4); ctx.fillRect(s < 0 ? x - 24 : x + 24 - w, ky - 24, w, 4); } } // the two leaves swing in
  }
  const VL_OCCLUDE = (() => { const X0 = VL_CASTLE.x0 * TILE, X1 = VL_C * TILE, GL = (VL_CASTLE.wallY + 2) * TILE; return [{ x0: X0, x1: X1, y0: VL_CASTLE.wallY * TILE - 66, y1: GL, g: GL }]; })(); // what stands in front of the courtyard: the curtain wall (its top and face)
  function vlSeeThrough() { // whoever walks behind the castle's wall or towers shows through it, half-seen
    const V = city.vl; if (!V) return; const who = [dragon].concat(heroes.filter(h => h.state !== 'dead'));
    const occ = VL_OCCLUDE.concat(VL_STRUCTS.map((s, i) => s.k === 'ctower' && !V.st[i].dead ? { x0: s.cx - s.R - 4, x1: s.cx + s.R + 4, y0: s.by - s.H - 34, y1: s.by + 4, g: s.by - 2 } : null).filter(Boolean));
    ctx.save(); ctx.globalAlpha = .62;
    for (const e of who) { if (e.hidden) continue; const ex0 = e.x - 26, ex1 = e.x + 26, ey0 = e.y - 46 - (e.flyH || 0), ey1 = e.y + 12;
      for (const o of occ) { if (e.y >= o.g) continue; const x0 = Math.max(ex0, o.x0), x1 = Math.min(ex1, o.x1), y0 = Math.max(ey0, o.y0), y1 = Math.min(ey1, o.y1); if (x1 - x0 < 1 || y1 - y0 < 1) continue; ctx.drawImage(mapCv, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); } }
    ctx.restore();
  }
  registerMap({ id: 'v2valdoria', challenge: true, hidden: true, name: 'Valdoria', label: '🏘️ Valdoria', ico: '🏘️', boss: '???', region: 'Viajes 2.0', level: 10, xp: 150, wave: 3,
    grid: () => VL_GRID, paint: m => vlPaint(m), fights: [], citizens: 0, start: { x: 2.5, y: vlPath(2.5) }, testStart: { x: 2.5, y: vlPath(2.5) }, greeting: '🏘️ Valdoria', bg: '#2f4a22', light: () => 'rgba(14,12,40,0.12)',
    onEnter: () => vlEnter(), update: dt => vlUpdate(dt), drawGround: t => vlGround(t), drawWorld: t => vlWorld(t), drawHud: top => { if (city.vl && city.vl.bf.ph === 'fight' && !city.vl.bf.won) brHud(top); } });
