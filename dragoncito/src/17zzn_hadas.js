  // ===== Reino de las Hadas: un mundo precioso que se va pudriendo a medida que avanzas. El jefe (un hada) lo hace otro: aqui solo estan el mapa y el recinto vacio =====
  // The road runs west -> east. FAI_C(x) is how corrupt the place is (0 = fairy tale, 1 = rotten). The boss ring (the unicorn's pedestal) is the last room, behind an arch.
  const FAI_COLS = 88, FAI_ROWS = 12, FAI_ARCH = 75, FAI_BX = 81 * TILE, FAI_BY = 5.9 * TILE; // (the arch tile column, and the centre of the boss ring in pixels)
  const faiC = px => Math.max(0, Math.min(1, (px / TILE - 14) / 58));
  const faiMix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const faiRgb = (a, al) => al === undefined ? `rgb(${a[0]},${a[1]},${a[2]})` : `rgba(${a[0]},${a[1]},${a[2]},${al})`;
  function buildFairy() {
    const g = [];
    for (let y = 0; y < FAI_ROWS; y++) g.push(new Array(FAI_COLS).fill('.'));
    for (let x = 0; x < FAI_COLS; x++) { g[0][x] = '#'; g[FAI_ROWS - 1][x] = '#'; }
    for (let y = 0; y < FAI_ROWS; y++) { g[y][0] = '#'; g[y][FAI_COLS - 1] = '#'; }
    const block = (c0, c1, r0, r1, ch) => { for (let y = r0; y <= r1; y++) for (let x = c0; x <= c1; x++) g[y][x] = ch; };
    for (const [a, b, r0, r1] of [[4, 6, 1, 2], [10, 12, 8, 9], [16, 18, 1, 2], [21, 23, 8, 9], [27, 29, 1, 2], [33, 35, 8, 9], [39, 41, 1, 2], [44, 46, 8, 9], [50, 52, 1, 2], [55, 57, 8, 9], [60, 62, 1, 2], [65, 67, 8, 9], [70, 72, 1, 2]]) block(a, b, r0, r1, 'H'); // mushroom houses
    block(8, 9, 5, 6, 'F'); // the fountain of the square
    for (const [x, y] of [[2, 2], [2, 9], [8, 2], [14, 9], [19, 4], [25, 3], [30, 9], [37, 3], [42, 9], [48, 3], [48, 8], [53, 3], [58, 3], [60, 9], [63, 9], [68, 3], [73, 8], [74, 2]]) g[y][x] = 'O'; // trees
    for (let y = 1; y < FAI_ROWS - 1; y++) if (y < 4 || y > 7) g[y][FAI_ARCH] = '#'; // the wall of the boss ring, with the gate in the middle
    g[3][FAI_ARCH] = 'O'; g[8][FAI_ARCH] = 'O'; // the pillars of the arch
    return g.map(r => r.join(''));
  }
  const FAIRY = buildFairy();
  function faiTree(m, x, y, c) { // a blossom tree that turns into a bare black one
    m.fillStyle = 'rgba(0,0,0,.22)'; m.beginPath(); m.ellipse(x + 3, y + 10, 16, 5, 0, 0, 6.3); m.fill();
    m.strokeStyle = faiRgb(faiMix([110, 76, 52], [30, 22, 28], c)); m.lineWidth = 5; m.beginPath(); m.moveTo(x, y + 8); m.lineTo(x, y - 6); m.stroke();
    if (c < .8) for (let k = 0; k < 7; k++) { const a = k * 2.4 + x, r = 8 + (k % 3) * 4; m.fillStyle = faiRgb(faiMix([255, 170, 210], [90, 70, 80], c), 1 - c * .8); m.beginPath(); m.arc(x + Math.cos(a) * r, y - 12 + Math.sin(a) * r * .7, 9 - c * 4, 0, 6.3); m.fill(); }
    else { m.lineWidth = 2; for (const [dx, dy] of [[-12, -22], [11, -24], [-4, -30], [16, -14], [-16, -12]]) { m.beginPath(); m.moveTo(x, y - 4); m.lineTo(x + dx, y + dy); m.stroke(); } }
  }
  function drawFairyTiles(m) {
    const W0 = FAI_COLS * TILE;
    for (let y = 0; y < FAI_ROWS; y++) for (let x = 0; x < FAI_COLS; x++) { // the grass, greener and softer at the start, dull and grey at the end
      const c = faiC(x * TILE + 16), r = hash(x, y), road = y >= 4 && y <= 7, px = x * TILE, py = y * TILE;
      const base = faiMix([138, 214, 120], [74, 70, 72], c), b = (r - .5) * 16;
      m.fillStyle = faiRgb(base.map(v => Math.max(0, Math.min(255, v + b)))); m.fillRect(px, py, TILE, TILE);
      if (road) { m.fillStyle = faiRgb(faiMix([244, 226, 238], [96, 86, 92], c)); m.fillRect(px, py, TILE, TILE); m.strokeStyle = faiRgb(faiMix([220, 190, 214], [40, 30, 36], c), .6); m.lineWidth = 1; m.strokeRect(px + .5, py + .5, TILE - 1, TILE - 1); }
    }
    for (let k = 0; k < 1300; k++) { // flowers: candy colours at the start, wilted and dark red later (a few of them have an eye)
      const x = hash(k, 91) * W0, y = (1 + hash(k, 92) * 10) * TILE, tx = Math.floor(x / TILE), ty = Math.floor(y / TILE); if (!FAIRY[ty] || FAIRY[ty][tx] !== '.' || (ty >= 4 && ty <= 7 && hash(k, 93) < .85)) continue;
      const c = faiC(x), q = hash(k, 94), cols = [[255, 140, 190], [255, 220, 110], [190, 150, 255], [255, 255, 255]], base = cols[Math.floor(q * 4)], col = faiMix(base, q < .5 ? [120, 20, 30] : [60, 50, 56], c);
      m.fillStyle = faiRgb(faiMix([60, 140, 60], [50, 46, 44], c)); m.fillRect(x, y, 1.5, 5 - c * 2);
      m.fillStyle = faiRgb(col); m.beginPath(); m.arc(x, y, 3.2 - c * 1.2, 0, 6.3); m.fill();
      if (c > .3 && q > .93) { m.fillStyle = '#fff'; m.beginPath(); m.arc(x, y, 2.4, 0, 6.3); m.fill(); m.fillStyle = '#100'; m.beginPath(); m.arc(x + .6, y, 1.1, 0, 6.3); m.fill(); }
    }
    { // the rainbow over the entrance (it fades out: the further east you look, the less of it there is)
      const cx = 5 * TILE, cy = 7.2 * TILE; for (let i = 0; i < 7; i++) { m.strokeStyle = ['#ff8a8a', '#ffb98a', '#ffe98a', '#a8f09a', '#8ad8ff', '#a89aff', '#e89aff'][i]; m.globalAlpha = .55; m.lineWidth = 4; m.beginPath(); m.arc(cx, cy, 70 - i * 4, Math.PI * 1.02, Math.PI * 1.98); m.stroke(); } m.globalAlpha = 1;
    }
    for (let y = 0; y < FAI_ROWS; y++) for (let x = 0; x < FAI_COLS; x++) if (MAP[y][x] === 'O' && x !== FAI_ARCH) faiTree(m, x * TILE + 16, y * TILE + 20, faiC(x * TILE));
    for (const H of houseRects) { // mushroom houses: cap, white dots, round door; further east the dots go and the windows stay dark
      const px = H.x0 * TILE, py = H.y0 * TILE, w = (H.x1 - H.x0 + 1) * TILE, h = (H.y1 - H.y0 + 1) * TILE, c = faiC(px), cap = faiMix([255, 120, 170], [90, 40, 60], c);
      m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(px + 3, py + h - 3, w, 6);
      m.fillStyle = faiRgb(faiMix([250, 236, 214], [120, 112, 108], c)); m.fillRect(px + 8, py + h * .45, w - 16, h * .55);
      m.fillStyle = faiRgb(cap); m.beginPath(); m.ellipse(px + w / 2, py + h * .45, w / 2 + 4, h * .5, 0, Math.PI, 0); m.fill(); m.fillRect(px - 4, py + h * .44, w + 8, 4);
      m.fillStyle = faiRgb(faiMix([255, 255, 255], [60, 40, 46], c), 1 - c * .6); for (let k = 0; k < 5; k++) { m.beginPath(); m.arc(px + 12 + k * (w - 24) / 4, py + h * (.18 + (k % 2) * .12), 4 - c, 0, 6.3); m.fill(); }
      m.fillStyle = faiRgb(faiMix([110, 70, 50], [14, 8, 12], c)); m.beginPath(); m.arc(px + w / 2, py + h - 14, 8, Math.PI, 0); m.fillRect(px + w / 2 - 8, py + h - 14, 16, 11); m.fill();
      m.fillStyle = faiRgb(faiMix([255, 236, 150], [10, 6, 8], c)); m.fillRect(px + 10, py + h * .6, 7, 7);
    }
    for (let y = 0; y < FAI_ROWS; y++) for (let x = 0; x < FAI_COLS; x++) { // the fountain
      if (MAP[y][x] === 'F' && MAP[y][x - 1] !== 'F' && MAP[y - 1][x] !== 'F') { const cx = x * TILE + TILE, cy = y * TILE + TILE; m.fillStyle = '#f2e6f0'; m.beginPath(); m.arc(cx, cy, 30, 0, 6.3); m.fill(); m.fillStyle = '#9fe0ff'; m.beginPath(); m.arc(cx, cy, 24, 0, 6.3); m.fill(); m.fillStyle = '#f2e6f0'; m.fillRect(cx - 3, cy - 14, 6, 14); }
    }
    for (let y = 0; y < FAI_ROWS; y++) for (let x = 0; x < FAI_COLS; x++) { // the wall of hedges / dead thorns around the whole land
      if (MAP[y][x] !== '#') continue; const px = x * TILE, py = y * TILE, c = faiC(px), r = hash(x, y);
      m.fillStyle = faiRgb(faiMix([70, 150, 80], [28, 22, 26], c)); m.fillRect(px, py, TILE, TILE);
      for (let k = 0; k < 4; k++) { const s = hash(x * 7 + k, y * 3); m.fillStyle = faiRgb(faiMix([96, 180, 100], [48, 36, 40], c)); m.beginPath(); m.arc(px + s * TILE, py + hash(k, x + y) * TILE, 7, 0, 6.3); m.fill(); }
      if (c < .5 && r > .6) { m.fillStyle = '#ffaad2'; m.beginPath(); m.arc(px + r * 28, py + 12, 3, 0, 6.3); m.fill(); }
    }
    { // the boss ring: a circle of stones with the pedestal of the unicorn in the middle (empty for now)
      const cx = FAI_BX, cy = FAI_BY, rx = 150, ry = 96; m.fillStyle = 'rgba(40,20,36,.55)'; m.beginPath(); m.ellipse(cx, cy, rx, ry, 0, 0, 6.3); m.fill();
      for (const [k, w, col] of [[1, 3, 'rgba(255,200,230,.7)'], [.82, 1.4, 'rgba(255,200,230,.4)']]) { m.strokeStyle = col; m.lineWidth = w; m.beginPath(); m.ellipse(cx, cy, rx * k, ry * k, 0, 0, 6.3); m.stroke(); }
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; m.fillStyle = '#d8c8d4'; m.beginPath(); m.ellipse(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 6, 4, 0, 0, 6.3); m.fill(); }
      m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(cx + 3, cy + 12, 26, 9, 0, 0, 6.3); m.fill(); m.fillStyle = '#e8dce6'; m.beginPath(); m.ellipse(cx, cy + 8, 24, 9, 0, 0, 6.3); m.fill(); m.fillRect(cx - 24, cy - 6, 48, 14); m.fillStyle = '#f6eef4'; m.beginPath(); m.ellipse(cx, cy - 6, 24, 9, 0, 0, 6.3); m.fill(); // (a spot for the unicorn, left to the boss)
    }
    for (const x of [FAI_ARCH]) for (const y of [3, 8]) { const px = x * TILE, py = y * TILE; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 18, py + 28, 11, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#efe4ee'; m.fillRect(px + 8, py + 4, 16, 24); m.fillStyle = '#d6c6d2'; m.fillRect(px + 20, py + 4, 4, 24); m.fillStyle = '#ffd1ea'; m.beginPath(); m.arc(px + 16, py + 4, 8, 0, 6.3); m.fill(); }
  }
  function faiGround(time) { // pollen and glow-motes drifting by: pink and gold at first, then pale and sparse, then none
    const d = dragon, x0 = d.x - 560, N = 100; ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < N; k++) {
      const bx = (hash(k, 7) * FAI_COLS * TILE), x = bx + Math.sin(time * .5 + k) * 18, y = (1.5 + hash(k, 8) * 9) * TILE + Math.cos(time * .7 + k * 1.7) * 10;
      if (x < x0 || x > x0 + 1120) continue; const c = faiC(bx); if (hash(k, 9) < c * .8) continue;
      const tw = .45 + .35 * Math.sin(time * 3 + k * 2.1); ctx.fillStyle = `rgba(${255},${Math.round(200 - c * 90)},${Math.round(230 - c * 170)},${(tw * (1 - c * .7)).toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 6.3); ctx.fill();
    }
    ctx.restore();
  }
  // (the map is registered at the end of 17zzo_hadacine.js, together with the scene of the fairy and the unicorn)
