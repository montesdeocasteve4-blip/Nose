  // ===== Viajes 2.0 · El Volcán (prefijo vz). Pixel art, con el estilo del "Escenario Volcán": losas de piedra, ríos de lava con borde negro, braseros, rocas con cristales.
  // Llegas por abajo, cruzas un puente de piedra sobre un río de lava y entras en la explanada a los pies de un volcán gigante (visto de frente), con un lago de lava a su pie.
  // El volcán despierta y estalla: columna de lava, ceniza con rayos, lava cayendo por sus laderas, bombas que dejan charcos. Del lago sale Ardán, un dios del volcán con forma de hombre.
  // Ardán ataca con los charcos; su potencia baja sola y con cada ataque; casi apagado, sus ojos brillan y hace estallar el volcán otra vez. Con la vida a cero ya no puede: se apaga y cae al lago. =====
  const VZ_C = 28, VZ_R = 54, VZ_P = 3, VZ_L = () => BOSS_LV.v2volcan || 26;
  const VZ_CX = 14 * TILE, VZ_TOPY = 6, VZ_BASEY = 21.5; // the volcano's axis (px), its crater's row and the foot of the cone (tiles)
  const VZ_PCX = 14 * TILE, VZ_PCY = 22.7 * TILE, VZ_PRX = 5.4 * TILE, VZ_PRY = 1.8 * TILE; // the lava lake at its foot (px)
  const VZ_RIV = [39.6, 41.8], VZ_BR = [12.2, 15.8]; // the lava river across the way (rows) and the stone bridge over it (cols)
  const VZ_ROCKS = [[5, 27], [22, 26], [20, 34], [7, 34], [4, 46], [23, 47]], VZ_BRAZ = [[11, 43], [16, 43], [4, 37], [23, 37]];
  const vzConeHW = y => y < VZ_TOPY ? 0 : 2.7 + 8.6 * Math.pow(Math.min(1, (y - VZ_TOPY) / (VZ_BASEY - VZ_TOPY)), 1.35);
  const vzRivL = y => 1.7 + .45 * Math.sin(y * .37) + .25 * Math.sin(y * .91 + 1);
  const vzRivR = y => 26.3 - .45 * Math.sin(y * .33 + 2) - .25 * Math.sin(y * .83);
  const vzPoolQ = (x, y) => { const dx = (x - VZ_PCX) / VZ_PRX, dy = (y - VZ_PCY) / VZ_PRY, a = Math.atan2(dy, dx); return Math.hypot(dx, dy) / (1 + .1 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 5 + 2.3) + .04 * Math.sin(a * 9 + .7)); }; // the lake's ragged shore: < 1 inside
  const vzInPool = (x, y) => vzPoolQ(x, y) < 1;
  const VZ_ISLES = [[11.2, 22.9, .6], [17.2, 22.3, .45], [15.4, 23.6, .28]]; // islets of black rock in the lake: [x, y, radius] (tiles)
  const vzIsle = (tx, ty) => { for (const [x, y, r] of VZ_ISLES) { const q = Math.hypot((tx - x) / r, (ty - y) / (r * .62)); if (q < 1) return q; } return 0; };
  const VZ_STREAMS = (() => { const vzEz = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); }; // (a local copy: the shared one is declared further down) // the lava flows down the cone: they leave the crater, follow its gullies, wander, split and spread into a fan where they reach the lake
    const out = [];
    for (const [u0, sd, wk, y0, uTo] of [[-.5, 1, .9, 0, null], [-.2, 2, 1.15, 0, null], [.08, 3, 1.35, 0, null], [.36, 4, 1, 0, null], [.62, 5, .85, 0, null], [-.62, 6, .7, 4.5, -.5], [.74, 7, .65, 6, .62], [-.05, 8, .6, 8, .08]]) {
      const P = []; for (let ty = VZ_TOPY + .35 + y0; ty <= VZ_BASEY + .5; ty += .3) { const p = (ty - VZ_TOPY) / (VZ_BASEY - VZ_TOPY), hw = vzConeHW(Math.min(ty, VZ_BASEY));
        let u = u0 * (1 - .22 * vzEz((p - .75) / .25)) + .06 * Math.sin(ty * .9 + sd) + .03 * Math.sin(ty * 2.3 + sd * 2); if (uTo !== null) u += (uTo - u0) * vzEz((ty - VZ_TOPY - y0) / 6);
        u = Math.max(-.9, Math.min(.9, u)); const w = ((.2 + .36 * p) * wk * (1 + .3 * Math.sin(ty * 1.7 + sd)) + .5 * Math.max(0, 1 - (ty - VZ_TOPY) / 2)) * (1 + Math.max(0, p - .86) * 5); // a sheet where it spills over the crater, streams down the slope, a fan at the bottom
        P.push([14 + u * hw, ty, w]); }
      out.push({ P, y0: VZ_TOPY + .35 + y0 });
    }
    return out;
  })();
  function vzFlowQ(tx, ty) { // how deep inside a lava flow this point is: < 1 inside, the lower the nearer its middle
    let best = 9; for (const S of VZ_STREAMS) { const P = S.P, i0 = Math.round((ty - S.y0) / .3); for (let i = Math.max(0, i0 - 2); i < Math.min(P.length - 1, i0 + 2); i++) { const [ax, ay, aw] = P[i], [bx, by, bw] = P[i + 1], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, k = Math.max(0, Math.min(1, ((tx - ax) * dx + (ty - ay) * dy) / l2)), d = Math.hypot(tx - ax - dx * k, ty - ay - dy * k) / (aw + (bw - aw) * k); if (d < best) best = d; } }
    return best;
  }
  const vzMagNz = (ax, ay, s) => (Math.sin(ax * .31 + ay * .17 + s) + Math.sin(ax * .11 - ay * .29 + 1.7 - 2 * s)) * .2 + (vzHx(ax >> 1, ay >> 1) - .5) * .12; // the one look of all molten lava here (the flows and the lake): a moving pattern...
  function vzMagma(e, ax, ay) { if (e > 1.05) return [255, 241, 194]; if (e > .86) return VZ_LAVA.hot; if (e > .62) return VZ_LAVA.y; if (e > .3) return VZ_LAVA.o; if (e > .16) return VZ_LAVA.dk; const cs = vzCrustAt(ax, ay); return cs < .9 ? (e > .06 ? VZ_LAVA.crust : [60, 20, 14]) : [44 + vzHx(ax >> 1, ay) * 10, 34, 40]; } // ...and its colour by heat: white-hot, yellow, orange, red, then black crust in plates
  function vzLakeCol(ax, ay, f) { const s = f * 1.0472, n = Math.sin(ax * .31 + ay * .17 + s) + Math.sin(ax * .11 - ay * .29 + 1.7 - s * 2) + vzHx(ax >> 1, ay >> 1) * .9; return n > 1.55 ? VZ_LAVA.hot : n > .9 ? VZ_LAVA.y : n < -1.3 ? VZ_LAVA.dk : VZ_LAVA.o; } // lava churning in place: six frames that loop
  function vzCrustAt(ax, ay) { const cx = Math.floor(ax / 7), cy = Math.floor(ay / 5); let d1 = 99, d2 = 99; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const px = (cx + i + vzHx(cx + i, cy + j)) * 7, py = (cy + j + vzHx(cy + j + 50, cx + i)) * 5, d = Math.hypot(ax - px, (ay - py) * 1.3); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return d2 - d1; } // plates of cooled crust: small = on a seam
  function vzFlowCol(ax, ay, sh, across) { // flowing lava as pixels: the pattern repeats every 24 px along the flow, so a few shifted frames loop as a stream that never stops
    const v = (((across ? ax : ay) - sh) % 24 + 24) % 24, w = across ? ay : ax, k = .2618;
    if (vzHx(w >> 2, v >> 2) > .87) return vzHx(w, v) < .5 ? [70, 22, 14] : [96, 30, 16]; // a plate of crust riding the current
    const n = Math.sin(w * .45 + v * k * 2) + Math.sin(w * .17 - v * k * 3 + 1.7) + vzHx(w >> 1, v >> 1) * .9;
    return n > 1.55 ? VZ_LAVA.hot : n > .9 ? VZ_LAVA.y : n < -1.3 ? VZ_LAVA.dk : VZ_LAVA.o;
  }  const vzInCross = (tx, ty) => ty > VZ_RIV[0] + .25 * Math.sin(tx * .6) && ty < VZ_RIV[1] + .25 * Math.sin(tx * .5 + 1);
  const vzLavaAt = (tx, ty) => tx < vzRivL(ty) || tx > vzRivR(ty) || (vzInCross(tx, ty) && !(tx > VZ_BR[0] && tx < VZ_BR[1])) || vzInPool(tx * TILE, ty * TILE);
  const VZ_GRID = (() => {
    const g = [];
    for (let y = 0; y < VZ_R; y++) { const row = []; for (let x = 0; x < VZ_C; x++) row.push(y + .5 < VZ_BASEY || y >= VZ_R - 1 || vzLavaAt(x + .5, y + .5) ? '#' : '.'); g.push(row); }
    for (const [x, y] of VZ_ROCKS.concat(VZ_BRAZ)) if (g[y][x] === '.') g[y][x] = 'T';
    return g.map(r => r.join(''));
  })();
  const VZ_K = [20, 16, 24], VZ_LAVA = { o: [255, 77, 26], y: [255, 184, 51], hot: [255, 229, 154], crust: [163, 36, 14], dk: [194, 48, 15] };
  const vzHx = (a, b) => { let h = (a * 374761393 + b * 668265263) ^ 0x5bf03635; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const vzEz = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const vzMix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const vzCss = (c, a) => a === undefined ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const vzSnap = v => Math.round(v / VZ_P) * VZ_P;
  const vzNear = (x, y) => Math.max(0, 1 - Math.hypot(x - dragon.x, y - dragon.y) / 700);
  function vzLavaCol(x, y, edge, t) { const s = t || 0, n = Math.sin(x * .31 + y * .17 + s) + Math.sin(x * .11 - y * .29 + 1.7 - s * .7) + vzHx(x >> 1, y >> 1) * .9; return edge ? VZ_LAVA.crust : n > 1.55 ? VZ_LAVA.hot : n > .9 ? VZ_LAVA.y : n < -1.3 ? VZ_LAVA.dk : VZ_LAVA.o; }
  function vzLavaDist(tx, ty) { // about how far (tiles) the nearest lava on the ground is
    const dPool = (vzPoolQ(tx * TILE, ty * TILE) - 1) * VZ_PRY / TILE;
    const dX = tx > VZ_BR[0] && tx < VZ_BR[1] ? 9 : Math.abs(ty - (VZ_RIV[0] + VZ_RIV[1]) / 2) - (VZ_RIV[1] - VZ_RIV[0]) / 2;
    return Math.min(tx - vzRivL(ty), vzRivR(ty) - tx, dPool, dX);
  }

  // ---------- little pixel sprites (from the Escenario Volcán) ----------
  const VZ_PAL = { k: '#141018', s: '#5a4f5e', S: '#7a6c7e', d: '#3a3240', f: '#ff4d1a', y: '#ffb833', w: '#fff1c2', r: '#4a4150', R: '#2e2834', c: '#e0203a', C: '#ff8a96', m: '#8a0f22', a: '#6a6370', b: '#9a93a0' };
  const VZ_PATS = {
    brazier: ['....y.....', '...yw..y..', '..ywwy.y..', '..ywwyyf..', '.fyywwyyf.', '.ffyyyyff.', 'kkkkkkkkkk', 'kSsSsSsSsk', 'ksdsdsdsdk', '.kddddddk.', '..kkddkk..', '...kssk...', '...kdsk...', '..kssssk..', '.kssddssk.', '.kkkkkkkk.'],
    rock: ['......kk......', '.....kCck.....', '..k..kcck.kk..', '.kCk.kccmkCck.', '.kcckkcmkkcmk.', '..kcmkrrkcmk..', '.kkrrrrrrrkk..', 'krrrSrrrrrSrk.', 'krSrrrrRRrrrrk', 'kRrrrRRrrrRRrk', 'kRRrRRRRrRRRrk', '.kRRRRRRRRRRk.', '..kkkkkkkkkk..'],
    crys: ['..k..', '.kCk.', '.kck.', 'kcmck', 'kmcmk', '.kkk.'],
    puff: ['..aaa..', '.aabba.', 'abbbbba', 'abbbbaa', '.aaaaa.'],
    bomb: ['.kkkk.', 'kRrfRk', 'krRyrk', 'kfrRfk', 'kRrrRk', '.kkkk.'],
    bomb2: ['.kkkk.', 'kRfrRk', 'kyRrfk', 'krRfRk', 'kRfrRk', '.kkkk.'],
    blob: ['.kk.', 'kwyk', 'kyfk', '.kk.'],
    pebble: ['.kkk.', 'kSrrk', 'krrRk', '.kkk.']
  };
  let vzArt = null;
  function vzPat(rows, pal) { const cv = document.createElement('canvas'); cv.width = rows[0].length; cv.height = rows.length; const g = cv.getContext('2d'); rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(i, j, 1, 1); } })); return cv; }
  function vzMk(x0, y0, w, h, fn) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), img = g.createImageData(w, h), D = img.data; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const col = fn(x0 + i, y0 + j); if (!col) continue; const k = (j * w + i) * 4; D[k] = col[0]; D[k + 1] = col[1]; D[k + 2] = col[2]; D[k + 3] = 255; } g.putImageData(img, 0, 0); return cv; }
  function vzArtInit() { // the pictures drawn live: the lake, the crater and the cone's channels awake (two frames each, to shimmer), the bridge gone
    if (vzArt) return vzArt; const P = VZ_P, T = TILE, A = {};
    for (const k in VZ_PATS) A[k] = vzPat(VZ_PATS[k], VZ_PAL);
    A.ash = vzPat(VZ_PATS.puff, { a: '#3a3240', b: '#564c5c' }); A.ashLit = vzPat(VZ_PATS.puff, { a: '#a3240e', b: '#ff6a2a' }); A.smoke = vzPat(VZ_PATS.puff, { a: '#5a5260', b: '#7a7280' }); A.steam = vzPat(VZ_PATS.puff, { a: '#a8a2b0', b: '#d8d4e0' });
    const px0 = Math.floor((VZ_PCX - VZ_PRX * 1.25) / P), py0 = Math.floor((VZ_PCY - VZ_PRY * 1.25) / P), pw = Math.ceil(VZ_PRX * 2.5 / P) + 2, ph = Math.ceil(VZ_PRY * 2.5 / P) + 2;
    const inP = (ax, ay) => vzInPool((ax + .5) * P, (ay + .5) * P);
    const cx0 = Math.floor((14 - 3.6) * T / P), cy0 = Math.floor((VZ_TOPY - 1) * T / P), cw = Math.ceil(7.2 * T / P), chh = Math.ceil(2 * T / P);
    const inC = (ax, ay) => { const tx = (ax + .5) * P / T, ty = (ay + .5) * P / T; return ((tx - 14) / 3.1) ** 2 + ((ty - VZ_TOPY) / .8) ** 2 < .62; };
    A.crater = [0, 1, 2, 3, 4, 5].map(f => vzMk(cx0, cy0, cw, chh, (ax, ay) => inC(ax, ay) ? vzLakeCol(ax, ay, f) : null)); A.craterXY = [cx0 * P, cy0 * P, cw * P, chh * P];
    const fy0 = Math.floor(VZ_TOPY * T / P), fw = Math.ceil(VZ_C * T / P), fh = Math.ceil((VZ_BASEY - VZ_TOPY + .8) * T / P);
    const inF = (ax, ay) => { const tx = (ax + .5) * P / T, ty = (ay + .5) * P / T; if (ty > VZ_BASEY + .6 || ty < VZ_TOPY + .2 || vzInPool(tx * T, ty * T)) return 9; return vzFlowQ(tx, ty); }; // (the flows end at the rim of the hollow: from there the lake takes the lava)
    const fq = []; for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) fq.push(inF(i, fy0 + j));
    A.face = [0, 1, 2, 3, 4, 5].map(f => vzMk(0, fy0, fw, fh, (ax, ay) => { const q = fq[(ay - fy0) * fw + ax]; return q < .82 ? vzMagma(.98 - q * .55 + vzMagNz(ax, ay, -f * 1.0472), ax, ay) : q < 1 ? VZ_K : null; })); A.faceXY = [0, fy0 * P, fw * P, fh * P]; // (the pattern runs downhill: six frames that loop)
    const bx0 = Math.floor(VZ_BR[0] * T / P) - 3, by0 = Math.floor((VZ_RIV[0] - .6) * T / P), bw = Math.ceil((VZ_BR[1] - VZ_BR[0]) * T / P) + 6, bh = Math.ceil((VZ_RIV[1] - VZ_RIV[0] + 1.2) * T / P);
    const inX = (ax, ay) => vzInCross((ax + .5) * P / T, (ay + .5) * P / T); A.bridgeLava = vzMk(bx0, by0, bw, bh, (ax, ay) => inX(ax, ay) ? vzLavaCol(ax, ay, !inX(ax, ay - 1) || !inX(ax, ay + 1)) : inX(ax, ay - 1) || inX(ax, ay + 1) ? VZ_K : null); A.bridgeXY = [bx0 * P, by0 * P, bw * P, bh * P]; // the river where the bridge was, with the same crust and black banks as the rest
    vzArt = A; return A;
  }

  // ---------- painting the volcano, the lake, the rivers and the floor (once, at 1/3 size, then enlarged pixel-sharp) ----------
  function vzPaint(m) {
    const T = TILE, P = VZ_P, AW = Math.ceil(VZ_C * T / P), AH = Math.ceil(VZ_R * T / P), cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
    const g = cv.getContext('2d'), img = g.createImageData(AW, AH), D = img.data, K = VZ_K, lava = new Uint8Array(AW * AH);
    const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k], tint = (c, k) => [c[0] + (255 - c[0]) * k, c[1] + (92 - c[1]) * k * .9, c[2] + (30 - c[2]) * k];
    for (let ay = 0; ay < AH; ay++) for (let ax = 0; ax < AW; ax++) { const tx = (ax + .5) * P / T, ty = (ay + .5) * P / T; lava[ay * AW + ax] = vzInPool(tx * T, ty * T) || (ty >= VZ_BASEY && vzLavaAt(tx, ty)) ? 1 : 0; }
    const isL = (ax, ay) => ax >= 0 && ay >= 0 && ax < AW && ay < AH && lava[ay * AW + ax];
    for (let ay = 0; ay < AH; ay++) for (let ax = 0; ax < AW; ax++) {
      const tx = (ax + .5) * P / T, ty = (ay + .5) * P / T, hw = vzConeHW(ty); let col;
      if (lava[ay * AW + ax]) { const edge = !isL(ax - 1, ay) || !isL(ax + 1, ay) || !isL(ax, ay - 1) || !isL(ax, ay + 1);
        if (vzInPool(tx * T, ty * T)) { const il = vzIsle(tx, ty), pq = vzPoolQ(tx * T, ty * T); col = il ? (il > .8 ? VZ_K : vzMix([74, 65, 80], [34, 28, 40], Math.min(1, (tx - 11) * .2 + .5 + (ty - 22.6) * .8)).map(c => c + (vzHx(ax, ay) - .5) * 14)) : edge ? VZ_K : (() => { const cs = vzCrustAt(ax, ay), wall = pq > .82 ? (ty < VZ_PCY / T ? [62, 52, 66] : [24, 18, 26]) : null; if (wall) return wall.map(c => c + (vzHx(ax, ay) - .5) * 10); return cs < .9 ? [16, 12, 18] : [34 + vzHx(ax >> 1, ay) * 12, 28, 36]; })(); } // the hollow at the foot, dry: old black crust in plates, its far wall lit, its near wall in shadow
        else col = vzLavaCol(ax, ay, edge); }
      else if (isL(ax - 1, ay) || isL(ax + 1, ay) || isL(ax, ay - 1) || isL(ax, ay + 1)) col = K;
      else if (ty < VZ_BASEY) {
        const cq = ((tx - 14) / 3.1) ** 2 + ((ty - VZ_TOPY) / .8) ** 2;
        if (cq < 1) col = cq > .62 ? (ty < VZ_TOPY ? [94, 82, 102] : K) : (vzHx(ax, ay) < .14 ? VZ_LAVA.crust : [34, 16, 18]); // the crater: a lip of pale rock, a dark mouth with embers
        else if (ty >= VZ_TOPY && Math.abs(tx - 14) < hw) { // the cone's face, lit from the left: strata, gullies, ash near the top, the dry channels
          const u = (tx - 14) / hw;
          if (Math.abs(tx - 14) > hw - .1) col = K;
          else if (u < 0 && Math.abs(tx - 14) > hw - .2) col = [104, 92, 112]; // the lit left edge of the cone
          else { const nz = (vzHx(ax >> 1, ay >> 1) - .5) * 16; col = vzMix([66, 56, 72], [26, 22, 32], (u + 1) / 2).map(v => v + nz); // lit from the left, darker to the right, grainy rock
            const an = Math.atan2(tx - 14, ty - VZ_TOPY + 1.6), g2 = an * 15 + Math.sin(ty * 1.3) * .22 + vzHx(Math.floor(ty * 3), 5) * .12, gf = g2 - Math.floor(g2); // gullies running down from the crater
            if (vzHx(Math.floor(g2), Math.floor(ty * 1.4)) < .75) { if (gf < .09) col = mul(col, .5); else if (gf < .17) col = mul(col, 1.3); }
            const sf = ty * 1.15 + Math.sin(tx * .9) * .3, sfr = sf - Math.floor(sf); if (sfr < .05 && vzHx(Math.floor(tx * 2), Math.floor(sf)) < .6) col = mul(col, .65); // a few broken layers of old lava
            if (ty < VZ_TOPY + 3.5) col = vzMix(col, [110, 100, 112], (1 - (ty - VZ_TOPY) / 3.5) * .4); // ash near the summit
            { const fqq = vzFlowQ(tx, ty); if (fqq < .82) col = vzHx(ax, ay * 3) < .07 ? VZ_LAVA.dk : vzHx(ax >> 1, ay >> 1) < .5 ? [52, 26, 24] : [62, 32, 28]; else if (fqq < 1) col = K; } // the beds of old flows, black and cracked
            if (ty > VZ_BASEY - 2.5) col = tint(col, Math.round(((ty - VZ_BASEY + 2.5) / 2.5) ** 2 * (1 - Math.min(1, Math.abs(tx - 14) / 8)) * 6) / 6 * .45); }
        } else { // the night sky, a far ridge, a few stars
          const k = ty / VZ_BASEY, fr = 17.6 + 1.2 * Math.sin(tx * .45) + .6 * Math.sin(tx * 1.3 + 1); col = [14 + 40 * k * k, 10 + 6 * k, 20 + 4 * k];
          if (ty > fr) col = ty - fr < .1 ? K : [30, 24, 36]; else if (vzHx(ax, ay) < .004) col = [200, 190, 220]; }
      } else { // the floor: big stone slabs, glowing near the lava and the braziers
        const fx = ax % 12, fy = ay % 12, v = (vzHx(ax / 12 | 0, ay / 12 | 0) - .5) * 10;
        col = fx === 11 || fy === 11 ? [23, 20, 26] : [43 + v, 38 + v, 48 + v];
        if (fx === 0 || fy === 0) col = col.map(c => c + 12); else if (fx === 10 || fy === 10) col = col.map(c => c - 6);
        { const pq = vzPoolQ(tx * T, ty * T); if (pq < 1.12) { const r2 = vzHx(ax >> 1, ay >> 1); col = r2 < .3 ? [24, 20, 28] : r2 < .7 ? [46, 38, 52] : [70, 60, 76]; if (vzHx(ax, ay) < .15) col = [100, 88, 108]; } } // a shore of black rubble round the lake
        if (vzHx(ax, ay) < .05) col = mul(col, .8);
        if (ty < VZ_BASEY + .7) col = mul(col, .45 + .55 * (ty - VZ_BASEY) / .7);
        const dl = vzLavaDist(tx, ty); let gl = dl < 1.7 ? ((1.7 - dl) / 1.7) ** 2 * .6 : 0;
        for (const [bx, by] of VZ_BRAZ) { const q = Math.hypot(tx - bx - .5, ty - by - .3); if (q < 3) gl = Math.max(gl, ((3 - q) / 3) ** 2 * .5); }
        col = tint(col, Math.round(gl * 6) / 6 * .55);
      }
      const i = (ay * AW + ax) * 4; D[i] = col[0]; D[i + 1] = col[1]; D[i + 2] = col[2]; D[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const px = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); }, A = vzArtInit();
    const floorOK = (ax, ay) => { const tx = (ax + .5) * P / T, ty = (ay + .5) * P / T; return ty > VZ_BASEY + 1 && vzLavaDist(tx, ty) > .4; };
    for (let k = 0; k < 70; k++) { let x = 4 + vzHx(k, 1) * (AW - 8) | 0, y = vzHx(2, k) * AH | 0; const dx = vzHx(k, 3) < .5 ? 1 : -1; for (let s = 0; s < 6 && floorOK(x, y); s++) { px(x, y, s === 2 || s === 3 ? '#d4501c' : '#17141a'); if (s === 2) px(x + dx, y - 1, 'rgba(255,140,50,.35)'); x += dx; y += vzHx(k, s + 9) < .6 ? 1 : 0; } } // cracks with fire in them
    { const bx = Math.round(VZ_BR[0] * T / P), by = Math.round((VZ_RIV[0] - .5) * T / P), bw = Math.round((VZ_BR[1] - VZ_BR[0]) * T / P), bh = Math.round((VZ_RIV[1] - VZ_RIV[0] + 1) * T / P); // the stone bridge
      g.fillStyle = 'rgba(8,4,10,.55)'; g.fillRect(bx + 2, by + 3, bw, bh); g.fillStyle = VZ_PAL.k; g.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      for (let j = 0; j < bh; j += 4) for (let i = -((j / 4) % 2) * 3; i < bw; i += 6) { const x0 = Math.max(bx + i, bx), x1 = Math.min(bx + i + 6, bx + bw); g.fillStyle = vzHx(i, j) < .5 ? '#4a4150' : '#433a49'; g.fillRect(x0, by + j, x1 - x0 - 1, 3); g.fillStyle = '#5e5266'; g.fillRect(x0, by + j, x1 - x0 - 1, 1); }
      g.fillStyle = VZ_PAL.R; g.fillRect(bx, by, 3, bh); g.fillRect(bx + bw - 3, by, 3, bh); g.fillStyle = VZ_PAL.S; g.fillRect(bx, by, 3, 1); g.fillRect(bx + bw - 3, by, 3, 1); g.fillStyle = VZ_PAL.k; g.fillRect(bx + 3, by, 1, bh); g.fillRect(bx + bw - 4, by, 1, bh); }
    const shadow = (x, y, w) => { g.fillStyle = 'rgba(8,4,10,.5)'; g.fillRect(x + 1, y, w, 2); g.fillRect(x + 3, y + 2, w - 4, 1); };
    for (const [x, y] of VZ_ROCKS) { const ax = Math.round((x + .5) * T / P - 7), ay = Math.round((y + 1) * T / P - 13); shadow(ax, ay + 12, 13); g.drawImage(A.rock, ax, ay); }
    for (const [x, y] of VZ_BRAZ) { const ax = Math.round((x + .5) * T / P - 5), ay = Math.round((y + 1) * T / P - 16); shadow(ax, ay + 15, 9); g.drawImage(A.brazier, ax, ay); }
    for (let k = 0; k < 14; k++) { const ax = 6 + vzHx(k, 21) * (AW - 12) | 0, ay = (VZ_BASEY + 1.5) * T / P + vzHx(21, k) * (AH - (VZ_BASEY + 4) * T / P) | 0; if (floorOK(ax, ay) && floorOK(ax + 4, ay + 5)) g.drawImage(A.crys, ax, ay); }
    m.save(); m.imageSmoothingEnabled = false; m.drawImage(cv, 0, 0, AW * P, AH * P); m.restore();
  }

  // ---------- the lava lake: an empty hollow that the flows fill; a small simulation of a liquid (it spreads and levels, cools from the edges, carries ripples) ----------
  function vzLakeInit(V) {
    const P = VZ_P, T = TILE, x0 = Math.floor((VZ_PCX - VZ_PRX * 1.25) / P), y0 = Math.floor((VZ_PCY - VZ_PRY * 1.3) / P), w = Math.ceil(VZ_PRX * 2.5 / P) + 2, h = Math.ceil(VZ_PRY * 2.6 / P) + 2, n = w * h;
    const L = { x0, y0, w, h, H: new Float32Array(n), Tm: new Float32Array(n), Ra: new Float32Array(n), Rb: new Float32Array(n), B: new Float32Array(n), M: new Uint8Array(n), src: [] };
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const wx = (x0 + i + .5) * P, wy = (y0 + j + .5) * P, q = vzPoolQ(wx, wy); if (q < 1 && !vzIsle(wx / T, wy / T)) { L.M[j * w + i] = 1; L.B[j * w + i] = .5 * q * q; } } // the floor of the hollow: deepest in the middle
    for (const S of VZ_STREAMS) { const e = S.P.find(p => vzInPool(p[0] * T, p[1] * T)); if (e) L.src.push({ i: Math.round(e[0] * T / P - x0), j: Math.round(e[1] * T / P - y0) + 1, ty: e[1] }); } // where each flow pours over the rim
    L.F = new Uint8Array(n); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, tx = (x0 + i + .5) * P / T, ty = (y0 + j + .5) * P / T; if (!L.M[k] && !vzInPool(tx * T, ty * T) && ty <= VZ_BASEY + .6 && vzFlowQ(tx, ty) < .82) L.F[k] = 1; } // the cells just outside the hollow that the flows cover
    L.cv = document.createElement('canvas'); L.cv.width = w; L.cv.height = h; L.g = L.cv.getContext('2d'); L.img = L.g.createImageData(w, h); V.lk = L;
  }
  function vzLakePoke(x, y, amp, mass) { // something falls in or stirs it: a ripple, and maybe a little more lava
    const L = city.vz && city.vz.lk; if (!L) return; const i = Math.round(x / VZ_P - L.x0), j = Math.round(y / VZ_P - L.y0); if (i < 1 || j < 1 || i >= L.w - 1 || j >= L.h - 1) return; const k = j * L.w + i; if (!L.M[k]) return;
    L.Ra[k] += amp * 4; if (mass) { for (const o of [0, 1, -1, L.w, -L.w]) if (L.M[k + o]) { L.Tm[k + o] = (L.Tm[k + o] * L.H[k + o] + mass * .2) / (L.H[k + o] + mass * .2); L.H[k + o] += mass * .2; } }
  }
  function vzLakeStep(V, dt) {
    const L = V.lk; if (!L) return; const w = L.w, n = w * L.h, H = L.H, Tm = L.Tm, B = L.B, M = L.M;
    const fy = VZ_TOPY + V.front * (VZ_BASEY - VZ_TOPY + .7), rate = (V.er ? 55 : 14) * V.flow; L.pour = 0;
    if (V.flow > .15) for (const s of L.src) { if (fy < s.ty) continue; L.pour = 1; s.on = 1; const amt = dt * rate / 9; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const k = (s.j + dj) * w + s.i + di; if (k < 0 || k >= n || !M[k]) continue; Tm[k] = (Tm[k] * H[k] + amt * .92) / (H[k] + amt); H[k] += amt; } const k0 = s.j * w + s.i; if (k0 >= 0 && k0 < n) L.Ra[k0] += (Math.random() - .5) * 3; } // the flows pour in, white-hot
    for (let it = 0; it < 3; it++) for (let k = 0; k < n; k++) { if (!M[k]) continue; // it runs downhill and levels out, carrying its heat with it
      for (let side = 0; side < 2; side++) { const b = side ? k + w : k + 1; if (b >= n || !M[b] || (!side && (k + 1) % w === 0)) continue; let f = ((H[k] + B[k]) - (H[b] + B[b])) * .22; f = f > 0 ? Math.min(f, H[k] * .25) : Math.max(f, -H[b] * .25); if (f > -1e-5 && f < 1e-5) continue;
        const a = f > 0 ? k : b, c = f > 0 ? b : k, m = f > 0 ? f : -f; Tm[c] = (Tm[c] * H[c] + Tm[a] * m) / (H[c] + m); H[a] -= m; H[c] += m; } }
    const pw0 = V.boss && V.boss.ab ? V.boss.ab.pw : 1, cool = V.ph === 'won' || (V.ph === 'dying' && V.et > 4) ? .14 : .015 + .045 * (1 - pw0); // (it stays hot while he is full of the volcano's fire)
    for (let k = 0; k < n; k++) { if (!M[k]) continue; if (H[k] > 1.4) H[k] = 1.4; Tm[k] = Math.max(0, Tm[k] - dt * (cool + (H[k] < .1 ? .08 : 0))); }
    const Ra = L.Ra, Rb = L.Rb; for (let k = w + 1; k < n - w - 1; k++) { if (!M[k] || H[k] < .05) { Rb[k] = 0; continue; } Rb[k] = ((Ra[k - 1] + Ra[k + 1] + Ra[k - w] + Ra[k + w]) / 2 - Rb[k]) * .965; } L.Ra = Rb; L.Rb = Ra; // ripples
  }
  function vzLakeDraw(c, V, t) {
    const L = V.lk; if (!L) return; const P = VZ_P, w = L.w, h = L.h, H = L.H, Tm = L.Tm, M = L.M, R = L.Ra, D = L.img.data, s = t * 1.3, fOn = V.flow > .25 && V.front > .9; let any = 0; // (where a flow meets the lake there is no edge: it is all one lava)
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i, o = k * 4; if (!M[k] || H[k] < .025) { D[o + 3] = 0; continue; } any = 1;
      const wet = q => q >= 0 && q < w * h && ((M[q] && H[q] >= .025) || (fOn && L.F[q])), edge = !(i > 0 && wet(k - 1)) || !(i < w - 1 && wet(k + 1)) || !wet(k - w) || !wet(k + w); let col;
      if (edge) col = VZ_K; else {
        const sl = i > 0 && i < w - 1 && j > 0 && j < h - 1 ? (R[k - 1] - R[k + 1]) + (R[k - w] - R[k + w]) * .5 : 0, nz = vzMagNz(i + L.x0, j + L.y0, s);
        const e = Tm[k] + nz + Math.max(-.35, Math.min(.35, sl * .9)) - (H[k] < .1 ? .25 : 0);
        col = vzMagma(e, i + L.x0, j + L.y0); }
      D[o] = col[0]; D[o + 1] = col[1]; D[o + 2] = col[2]; D[o + 3] = 255; }
    if (!any) return; L.g.putImageData(L.img, 0, 0); c.save(); c.imageSmoothingEnabled = false;
    c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(VZ_PCX, VZ_PCY, 10, VZ_PCX, VZ_PCY, VZ_PRX * 1.4); gl.addColorStop(0, `rgba(255,110,40,${.25 * Math.min(1, V.flow + .2)})`); gl.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = gl; c.fillRect(VZ_PCX - VZ_PRX * 1.4, VZ_PCY - VZ_PRY * 2.4, VZ_PRX * 2.8, VZ_PRY * 4.8); c.globalCompositeOperation = 'source-over';
    c.drawImage(L.cv, L.x0 * P, L.y0 * P, w * P, h * P);
    if (L.pour) for (const s2 of L.src) if (s2.on) { const x = (L.x0 + s2.i) * P, y = (L.y0 + s2.j) * P; for (let k = 0; k < 4; k++) { const f = (t * 3 + k * .25) % 1; c.fillStyle = k % 2 ? '#ffe59a' : '#fff1c2'; c.fillRect(vzSnap(x + (k - 1.5) * P), vzSnap(y - 10 + f * 12), P, P * 2); } } // lava spilling over the rim into the lake
    c.restore();
  }

  // ---------- Ardán: a god of the volcano in a man's shape, drawn as a pixel sprite every frame ----------
  const VZ_SW = 50, VZ_SH = 76; let vzSprCv = null;
  const VZ_VEINS = (() => { const out = []; for (let v = 0; v < 6; v++) { let x = 25, y = 29; const dx = v % 2 ? 1 : -1; for (let s = 0; s < 10; s++) { x += vzHx(v * 31 + 7, s * 17 + 3) < .55 ? dx : 0; y += vzHx(s * 13, v * 7 + 1) < .55 ? 1 : 0; if (y > 44 || Math.abs(x - 25) > 7) break; out.push([x, y, s]); } } return out; })();
  const VZ_CRACKS = (() => { const out = []; for (const [x0, y0, dx] of [[24, 12, 1], [24, 28, -1], [26, 30, 1], [20, 38, 1], [28, 36, -1], [22, 47, -1], [27, 48, 1], [17, 26, -1], [32, 26, 1]]) { const C = []; let x = x0, y = y0; for (let s = 0; s < 9; s++) { C.push([x, y]); x += vzHx(x0 + s, y0) < .5 ? dx : 0; y += 1; } out.push(C); } return out; })();
  function vzSprite(A, t) {
    if (!vzSprCv) { vzSprCv = document.createElement('canvas'); vzSprCv.width = VZ_SW; vzSprCv.height = VZ_SH; }
    const g = vzSprCv.getContext('2d'), q = A.cold || 0, ht = A.heat * (1 - q), K = '#141018';
    g.clearRect(0, 0, VZ_SW, VZ_SH);
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const L = (x0, y0, x1, y1, w, c) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; g.fillStyle = c; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w); };
    const skin = vzCss(vzMix([46, 40, 52], [92, 88, 96], q)), skinL = vzCss(vzMix([74, 65, 80], [128, 124, 130], q)), skinD = vzCss(vzMix([30, 26, 36], [64, 60, 68], q));
    const lc = k => ht < .05 ? skinD : k > .66 ? '#ffe59a' : k > .33 ? '#ffb833' : k > .08 ? '#ff4d1a' : '#a3240e';
    const pulse = .5 + .5 * Math.sin(t * (3 + ht * 4));
    if (ht > .03) { for (let i = -6; i <= 6; i++) { const bx = 25 + i, by = 13 + (Math.abs(i) > 4 ? 2 : Math.abs(i) > 2 ? 1 : 0), hh = Math.max(0, Math.round((5 + 6 * Math.cos(i * .26) + 2.5 * Math.sin(t * 9 + i * 1.3)) * (.35 + .65 * ht))); for (let j = 0; j < hh; j++) { const f = j / hh; R(bx + (f > .6 ? Math.round(Math.sin(t * 6 + i)) : 0), by - j, 1, 1, f < .25 ? '#ffe59a' : f < .55 ? '#ffb833' : f < .85 ? '#ff4d1a' : '#a3240e'); } } // a mane of fire
      for (let k = 0; k < 5; k++) R(20 + (k * 3) % 10, 5 - ((t * 9 + k * 2.3) % 6), 1, 1, k % 2 ? '#ffb833' : '#ff4d1a'); }
    else if (q > .3) for (let k = 0; k < 4; k++) R(21 + k * 2 + Math.round(Math.sin(t * 2 + k)), 9 - ((t * 5 + k * 1.7) % 8), 1, 1, '#6a6370'); // smoke where the fire was
    for (const sd of [-1, 1]) { const pts = [[4, 13], [5, 11], [6, 9], [6, 7], [7, 5], [7, 4]]; for (const [x, y] of pts) R(24.5 + sd * x - 1, y - 1, 3, 3, K); pts.forEach(([x, y], i) => R(24.5 + sd * x, y, 1, 1, i > 3 ? '#7a6c7e' : '#4a4150')); } // horns of obsidian
    if (A.kneel > .5) for (const sd of [-1, 1]) { const hx = 24.5 + sd * 3, kx = 24.5 + sd * 4.6; L(hx, 46, kx, 54, 6, K); L(hx, 46, kx, 54, 4, skin); L(hx - 1, 47, kx - 1, 53, 1, skinL); R(kx - 2, 54, 5, 3, K); R(kx - 1, 54, 3, 2, skinD); R(kx + sd * 2 - 1, 55, 3, 2, K); } // on his knees: the shins folded under him
    else for (const sd of [-1, 1]) { const hx = 24.5 + sd * 3, kx = 24.5 + sd * 3.6, sw = A.drop ? 0 : Math.sin(t * 1.7 + sd) * .5, fx = 24.5 + sd * 3.1 + sw; // legs, the toes pointing down as he floats
      L(hx, 46, kx + sw, 57, 6, K); L(kx + sw, 57, fx, 66, 5, K); L(fx, 65, fx + sd * .4, 70, 3, K); L(hx, 46, kx + sw, 57, 4, skin); L(kx + sw, 57, fx, 66, 3, skin); L(fx, 65, fx + sd * .4, 69, 1, skin);
      L(hx - 1, 47, kx + sw - 1, 56, 1, skinL); L(hx + sd, 48, kx + sw, 55, 1, lc(ht * .6 * pulse));
      if (ht > .05) R(fx + sd * .4, 70 + ((t * 8 + sd * 1.3 + 4) % 4), 1, 1, '#ff4d1a'); }
    const sw2 = Math.round(Math.sin(t * 2.6)); for (let y = 46; y <= 57; y++) { const w = y < 50 ? 4 : 3, ox = y > 52 ? sw2 : 0; R(24.5 - w - 1 + ox, y, w * 2 + 2, 1, K); R(24.5 - w + ox, y, w * 2, 1, y % 3 ? '#7a1420' : '#8a1a26'); R(24.5 - w + ox, y, 1, 1, '#a82a2a'); } // a red loincloth
    const thw = y => y <= 25 ? 9 : y <= 33 ? 8 : 8 - (y - 33) * .22; // the torso: broad shoulders, chest, a narrow waist
    for (let y = 23; y <= 45; y++) { const w = Math.round(thw(y)); R(24.5 - w - 1, y, w * 2 + 2, 1, K); R(24.5 - w, y, w * 2, 1, skin); R(24.5 - w, y, 2, 1, skinL); R(24.5 + w - 2, y, 2, 1, skinD); }
    R(15.5, 22, 18, 1, K); R(19, 32, 5, 1, K); R(26, 32, 5, 1, K); R(20, 27, 4, 1, skinL); R(26, 27, 4, 1, skinL); R(24, 34, 1, 11, skinD); for (const y of [37, 40, 43]) { R(21, y, 3, 1, skinD); R(25, y, 3, 1, skinD); }
    for (const [x, y, s] of VZ_VEINS) R(x - .5, y, 1, 1, lc(ht * (1 - s / 11) * (.7 + .3 * pulse))); // lava in his veins
    if (A.shard) { R(22.5, 27, 4, 4, K); R(23.5, 28, 1, 1, '#4a4150'); R(25.5, 29, 1, 1, '#4a4150'); } // his heart, burnt out: a dark hollow
    else { R(22.5, 28, 4, 2, lc(ht * .7)); R(23.5, 27, 2, 4, lc(ht * .7)); R(23.5, 28, 2, 2, lc(ht)); R(24, 28, 1, 1, ht > .05 ? '#ffffff' : skinD); if (A.spent) { R(24, 26, 1, 2, K); R(25, 29, 1, 3, K); } }
    R(16.5, 44, 16, 3, K); R(17.5, 45, 14, 1, '#c8902a'); R(17.5, 44, 14, 1, '#e8b850'); R(22.5, 44, 4, 3, K); R(23.5, 45, 2, 1, ht > .05 ? '#ffe59a' : '#8a7a60'); // a belt of gold
    R(21.5, 20, 6, 3, K); R(22.5, 20, 4, 3, skin);
    for (let y = 11; y <= 21; y++) { const w = y === 11 ? 2 : y === 12 ? 3 : y <= 18 ? 4 : y === 19 ? 3 : 2; R(24.5 - w - 1, y, w * 2 + 2, 1, K); R(24.5 - w, y, w * 2, 1, skin); R(24.5 - w, y, 1, 1, skinL); } // the head: a hard face, a heavy brow, burning eyes
    R(21.5, 10, 6, 1, K); R(20.5, 15, 8, 1, K);
    const eye = q > .8 ? '#4a4650' : A.eye > .5 ? '#ffffff' : ht > .05 ? '#ffe59a' : '#6a6370'; R(21.5, 16, 2, 1, eye); R(25.5, 16, 2, 1, eye);
    R(24, 17, 1, 2, skinD); R(23.5, 20, 2, 1, ht > .05 ? '#c2300f' : skinD);
    for (const sd of [-1, 1]) { const cx = sd < 0 ? 14.5 : 33.5; R(cx - 3, 22, 7, 6, K); R(cx - 2, 23, 5, 4, '#3a3240'); R(cx - 2, 23, 5, 1, '#5e5266'); R(cx, 25, 1, 1, lc(ht * .6)); } // rocks on his shoulders
    for (const sd of [-1, 1]) { const i = sd < 0 ? 0 : 2, a = A.pose[i], e = A.pose[i + 1], sx = sd < 0 ? 16 : 33, sy = 26, ex = sx + sd * Math.sin(a) * 9, ey = sy + Math.cos(a) * 9, hx = ex + sd * Math.sin(a + e) * 8, hy = ey + Math.cos(a + e) * 8; // arms, hands of fire
      L(sx, sy, ex, ey, 6, K); L(ex, ey, hx, hy, 5, K); L(sx, sy, ex, ey, 4, skin); L(ex, ey, hx, hy, 3, skin); L((sx + ex) / 2, (sy + ey) / 2, ex, ey, 1, skinL);
      R(ex + (hx - ex) * .45 - 1, ey + (hy - ey) * .45 - 1, 3, 2, '#c8902a'); L(ex + (hx - ex) * .6, ey + (hy - ey) * .6, hx, hy, 1, lc(ht * .55 * pulse));
      R(hx - 2, hy - 2, 5, 5, K); R(hx - 1, hy - 1, 3, 3, lc(ht * .8)); R(hx, hy, 1, 1, lc(ht)); }
    if (q > .05) { const cc = q < .7 ? '#ff4d1a' : K; for (const C of VZ_CRACKS) { const n = Math.ceil(C.length * Math.min(1, q * 1.6)); for (let i = 0; i < n; i++) R(C[i][0], C[i][1], 1, 1, i % 3 ? K : cc); } } // he turns to stone and splits
    return vzSprCv;
  }
  function vzBossDraw(h, t) {
    const A = h.ab; if (!A || A.gone) return; const c = ctx, P = VZ_P, ht = A.heat * (1 - (A.cold || 0)), bob = A.ws === 'intro' || A.ws === 'dying' ? 0 : Math.round(Math.sin(t * 1.7) * 1.4) * P;
    const feetY = vzSnap(h.y + 28 * P + (A.sink || 0) + bob + (A.drop || 0) * 6 * P + (A.kneel || 0) * 14 * P), gy = vzSnap(h.y + 34 * P), x = vzSnap(h.x);
    if (!(A.sink > 0)) { c.fillStyle = 'rgba(8,4,10,.5)'; c.fillRect(x - 10 * P, gy, 20 * P, P * 2); c.fillRect(x - 7 * P, gy + 2 * P, 14 * P, P); if (ht > .05) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, gy, 0, x, gy, 80); g.addColorStop(0, `rgba(255,110,40,${.35 * ht})`); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(x - 80, gy - 40, 160, 80); c.restore(); }
      if (ht > .1) { c.fillStyle = '#ff4d1a'; for (let k = 0; k < 3; k++) { const yy = feetY + ((t * 60 + k * 7) % Math.max(4, gy - feetY)); c.fillRect(x + (k - 1) * P * 2, vzSnap(yy), P, P); } } } // drops of lava falling from his feet
    const clip = A.sink > 0; if (clip) { c.save(); c.beginPath(); c.rect(x - 200, feetY - 400, 400, Math.max(0, VZ_PCY + 6 - (feetY - 400))); c.clip(); }
    const cv = vzSprite(A, t); c.save(); c.imageSmoothingEnabled = false; c.translate(x, feetY); if (A.tilt) c.rotate(A.tilt); if (h.face < 0) c.scale(-1, 1); c.drawImage(cv, -24.5 * P, -70 * P, VZ_SW * P, VZ_SH * P);
    if (h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0 && A.ws !== 'dying') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .35; c.drawImage(cv, -24.5 * P, -70 * P, VZ_SW * P, VZ_SH * P); }
    c.restore();
    if (ht > .05 || A.eye > .2) { c.save(); c.globalCompositeOperation = 'lighter'; const hy = feetY - 42 * P, g = c.createRadialGradient(x, hy, 0, x, hy, 60); g.addColorStop(0, `rgba(255,170,70,${.4 * ht})`); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(x - 60, hy - 60, 120, 120);
      const ey = feetY - 54 * P, hg = c.createRadialGradient(x, ey - 4 * P, 0, x, ey - 4 * P, 50); hg.addColorStop(0, `rgba(255,190,80,${.3 * ht})`); hg.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = hg; c.fillRect(x - 50, ey - 54, 100, 100);
      if (A.eye > .2) { const k = Math.min(1, A.eye); c.fillStyle = `rgba(255,250,220,${.8 * k})`; for (const sd of [-1, 1]) { const ex = x + sd * 2 * P - P * .5; c.fillRect(ex - 18 * k * P, ey, 36 * k * P, P * .6); c.fillRect(ex, ey - 6 * k * P, P * .6, 12 * k * P); } } c.restore(); }
    if (clip) { c.restore(); if (A.sink < 300) { c.fillStyle = '#ffe59a'; for (let k = -6; k <= 6; k++) { const yy = VZ_PCY + 2 - Math.round(Math.abs(Math.sin(t * 6 + k)) * 2) * P; c.fillRect(x + k * P * 2, vzSnap(yy), P * 2, P); } c.fillStyle = '#ff4d1a'; c.fillRect(x - 15 * P, VZ_PCY + 2, 30 * P, P); } } // the lava heaping around him where he breaks the surface
  }

  // ---------- puddles, bombs, the eruption ----------
  function vzPudRender(p, t) { // a puddle as pixels: a black rim, lava inside that crusts over as it cools
    const P = VZ_P, R = Math.ceil(p.r / P) + 1, w = R * 2 + 1, hh = Math.ceil(R * .62) * 2 + 1, cy = (hh - 1) / 2, rr = p.r / P, s = p.seed | 0, hot = Math.max(0, (p.heat - .1) / .9);
    if (!p.cv || p.cv.width !== w || p.cv.height !== hh) { p.cv = document.createElement('canvas'); p.cv.width = w; p.cv.height = hh; }
    const g = p.cv.getContext('2d'); g.clearRect(0, 0, w, hh);
    const inside = (i, j) => { const dx = (i - R) / rr, dy = (j - cy) / (rr * .6); return dx * dx + dy * dy + (vzHx(i + s, j) - .5) * .3 < 1; };
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const edge = !inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1); let col;
      if (edge) col = VZ_K; else if (vzHx(i * 3 + s, j * 5) > hot * 1.1 + .04) col = hot > .25 ? VZ_LAVA.crust : vzHx(i, j + s) < .5 ? [46, 38, 50] : [38, 32, 42]; else col = vzLavaCol(i + s, j, false, t * 1.6);
      g.fillStyle = vzCss(col); g.fillRect(i, j, 1, 1); }
    p.ox = R; p.oy = cy; p.rt = .22;
  }
  function vzPudAdd(x, y, r) {
    const V = city.vz; for (const p of V.pud) if (Math.hypot(p.x - x, (p.y - y) * 1.6) < (p.r + r) * .55) { p.r = Math.min(44, Math.sqrt(p.r * p.r + r * r * .7)); p.heat = 1; p.rt = 0; return p; }
    if (V.pud.length >= 26) { let w = 0; for (let i = 1; i < V.pud.length; i++) if (V.pud[i].heat < V.pud[w].heat) w = i; vzCool(V.pud[w]); V.pud.splice(w, 1); }
    const p = { x, y, r, heat: 1, seed: Math.random() * 99, drag: false, rt: 0 }; V.pud.push(p); return p;
  }
  function vzCool(p) { p.heat = 0; vzPudRender(p, 0); const m = mapCv.getContext('2d'), P = VZ_P; m.save(); m.imageSmoothingEnabled = false; m.drawImage(p.cv, vzSnap(p.x) - p.ox * P, vzSnap(p.y) - p.oy * P, p.cv.width * P, p.cv.height * P); m.restore(); } // cooled: it stays on the floor as black rock
  function vzScorch(x, y) { const m = mapCv.getContext('2d'), P = VZ_P; for (let k = 0; k < 14; k++) { const a = Math.random() * 6.283, r = 4 + Math.random() * 22; m.fillStyle = k % 4 ? 'rgba(14,10,16,.55)' : 'rgba(212,80,28,.6)'; m.fillRect(vzSnap(x + Math.cos(a) * r), vzSnap(y + Math.sin(a) * r * .6), P, P); } } // where a bomb hit: black pits and a few embers
  function vzSpot() { for (let i = 0; i < 12; i++) { const x = (3.2 + Math.random() * 21.6) * TILE, y = (25.2 + Math.random() * 13.4) * TILE; if (!solidAt(x, y)) return [x, y]; } return [dragon.x, dragon.y]; }
  function vzBombAdd(x0, y0, x1, y1, dur, hgt, kind, s, seal, z0) { city.vz.bombs.push({ x0, y0, x1, y1, x: x0, y: y0, z: z0 || 0, z0: z0 || 0, dur, hgt, kind, s, seal, t: 0, show: !solidAt(x1, y1) && !seal }); }
  function vzDmgNow() { const V = city && city.vz, B = V && V.boss, pw = B && B.ab ? B.ab.pw : 1; return bossDmgAt(VZ_L()) * (.5 + 2 * pw); } // the fuller he is of the volcano, the harder it all hits
  function vzHurt(x, y, dmg) { const d = dragon; if (d.dead || d.fly || d.inv > 0) return false; hurtDragon({ x, y, dmg }); return true; }
  function vzLand(b) {
    const V = city.vz, d = dragon, x = b.x1, y = b.y1, near = vzNear(x, y), tx = x / TILE, ty = y / TILE;
    if (b.seal) { vzBridgeFall(); return; }
    if (vzInPool(x, y)) vzLakePoke(x, y, 3, 6);
    if (ty < VZ_BASEY || vzLavaAt(tx, ty)) { for (let q = 0; q < 6; q++) V.jets.push({ x, y, z: 0, vx: (Math.random() - .5) * 80, vy: (Math.random() - .5) * 40, vz: 120 + Math.random() * 160, s: 1 }); vzSnd('splat', .2 + near * .4); return; }
    vzSnd(b.kind === 'rock' ? 'thud' : 'splat', .25 + near * .75); if (b.kind === 'rock') shake = Math.max(shake, .15 + near * .4);
    for (let q = 0; q < (b.kind === 'rock' ? 12 : 7); q++) { const a = Math.random() * 6.283, sp = 60 + Math.random() * 140; V.jets.push({ x, y, z: 4, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .5, vz: 80 + Math.random() * 160, s: Math.random() < .5 ? 1 : 2 }); }
    V.rings.push({ x, y, t: 0, r: b.kind === 'rock' ? 46 : 30, life: .35 });
    if (solidAt(x, y)) return;
    vzScorch(x, y);
    if (Math.hypot(d.x - x, (d.y - y) * 1.15) < (b.kind === 'rock' ? 40 : 30)) vzHurt(x, y, vzDmgNow() * (b.kind === 'rock' ? 1 : .8));
    if (b.kind === 'rock' ? Math.random() < .75 : Math.random() < .3) vzPudAdd(x, y, b.kind === 'rock' ? 15 + Math.random() * 13 : 9 + Math.random() * 4);
  }
  function vzBridgeFall() { // the bridge breaks and sinks into the river: there's no way back until it's over
    const V = city.vz; if (V.bridgeGone) return; V.bridgeGone = 1; shake = Math.max(shake, .8); vzSnd('thud', 1); vzSnd('splash', .7);
    for (let y = 38; y <= 43; y++) for (let x = 11; x <= 16; x++) if (vzInCross(x + .5, y + .5) && !grid[y][x]) grid[y][x] = 1;
    V.brT = 0; V.brX = 14 * TILE; V.brY = (VZ_RIV[0] + VZ_RIV[1]) / 2 * TILE; for (let y = (VZ_RIV[0] - .2) * TILE; y < (VZ_RIV[1] + .4) * TILE; y += 12) for (let x = VZ_BR[0] * TILE + 2; x < VZ_BR[1] * TILE - 8; x += 12) if (vzInCross(x / TILE + .2, y / TILE + .2)) V.chunks.push({ x, y, d: Math.hypot(x - V.brX, y - V.brY) / 150, col: ['#4a4150', '#433a49', '#5e5266', '#2e2834'][Math.random() * 4 | 0], t: 0 }); // the bridge, in blocks of stone
    say('🌋 Una bomba de lava rompe el puente a tu espalda', '#ffb070', true);
  }
  function vzErupt(dur, first) {
    const V = city.vz; V.er = { t: 0, dur, n: 0, an: 0, str: 0, first }; V.flash = 1; V.bulge = 0; shake = Math.max(shake, 1.6); vzSnd('boom', 1); vzSnd('rumble', 1); if (navigator.vibrate) navigator.vibrate([140, 60, 220]);
    V.rings.push({ x: VZ_CX, y: VZ_TOPY * TILE, t: 0, r: 520, life: 1.4, sky: true }); V.rings.push({ x: VZ_PCX, y: VZ_PCY + 40, t: 0, r: 700, life: 1.8, dust: true });
    for (let i = 0; i < 12; i++) { const [x, y] = vzSpot(); vzBombAdd(VZ_CX + (Math.random() - .5) * 60, VZ_TOPY * TILE, x, y, 1.8 + Math.random() * .8, 520 + Math.random() * 200, 'rock', 6, false, 0); }
    for (let i = 0; i < 40; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.2, sp = 200 + Math.random() * 300; V.jets.push({ x: VZ_CX + (Math.random() - .5) * 50, y: VZ_TOPY * TILE + 10, z: 0, vx: Math.cos(a) * sp * .6, vy: 0, vz: -Math.sin(a) * sp + 200, s: 2, g: 1, plate: Math.random() < .4 }); } // the crust of the crater thrown up in slabs
    for (let k = 0; k < 6; k++) V.tumble.push({ u: (Math.random() - .5) * 1.4, ty: VZ_TOPY + .5, v: 2 + Math.random() * 2, z: 0, vz: 0 });
    if (first) for (const x of [12.8, 14, 15.2]) vzBombAdd(VZ_CX, VZ_TOPY * TILE, x * TILE, (VZ_RIV[0] + 1) * TILE, 1.6 + Math.random() * .3, 560, 'rock', 8, true, 0);
  }
  function vzBolt() { // lightning born in the ash cloud
    const V = city.vz, hi = V.ash.filter(a => a.z > 260); if (!hi.length) return; const a = hi[Math.floor(Math.random() * hi.length)]; let x = a.x, y = a.y - a.z; const pts = [[x, y]], dir = Math.random() < .5 ? -1 : 1;
    for (let k = 0; k < 8; k++) { x += dir * (6 + Math.random() * 18); y += 12 + Math.random() * 20; pts.push([x, y]); } V.bolts.push({ pts, t: 0 }); vzSnd('crack', .5);
  }
  function vzCough() { const V = city.vz; vzSnd('cough', 1); for (let q = 0; q < 8; q++) V.ash.push({ x: VZ_CX + (Math.random() - .5) * 60, y: VZ_TOPY * TILE, z: 10, vz: 30 + Math.random() * 30, vx: 6 + (Math.random() - .5) * 20, t: 0, life: 4, s: 2 + Math.random() }); }

  // ---------- Ardán's mind ----------
  function vzSpawnBoss() {
    const V = city.vz, L = VZ_L(), HP = bossPool(L, 70);
    spawnHero('apprentice', VZ_PCX, VZ_PCY - 28 * VZ_P); const h = heroes[heroes.length - 1];
    Object.assign(h, { x: VZ_PCX, y: VZ_PCY - 28 * VZ_P, vzB: true, boss: true, bossName: 'Ardán, Dios del Volcán', barCol: '#ff7a2a', r: 30, speed: 0, dmg: bossDmgAt(L), maxHp: HP, hp: HP, face: 1, noLoot: true, ai: vzBossAI, drawFn: vzBossDraw, takenFn: vzBossTaken, onKill: vzBossKill, bodyHit: true, hitFn: vzBossHit });
    h.ab = { ws: 'intro', wt: 0, cd: 1, last: '', pw: 1, spent: false, fizz: false, sink: 330, heat: 1, cold: 0, eye: 0, pose: [.2, .2, .2, .2], src: null, ang: 0, len: 0, gey: [], blobs: [], dp: null, gone: false, f: 0, hit: false };
    V.boss = h; return h;
  }
  function vzBossHit(h, x, y) { // where a blow lands on him: anywhere on his body as it is drawn, from the horns to the feet, arms included
    const A = h.ab, P = VZ_P, fy = h.y + 28 * P + (A ? (A.drop || 0) * 6 * P + (A.kneel || 0) * 14 * P + (A.sink || 0) : 0), top = fy - 66 * P, mid = fy - 42 * P, wide = y < mid ? 15 * P : 8 * P; // (shoulders and arms are wider than the legs)
    return [Math.max(h.x - wide, Math.min(h.x + wide, x)), Math.max(top, Math.min(fy, y))];
  }
  function vzBossTaken(h, a) { const A = h.ab; if (!A || A.ws === 'intro' || A.ws === 'dying' || A.gone) return 0; if (A.spent) { A.pw = Math.max(0, A.pw - a / h.maxHp * 2.4); h.hurtFlash = .12; return 0; } return A.ws === 'channel' ? a * .5 : a; } // with no life left, every blow drains his fire
  function vzBossKill(h) {
    if (!h.vzB) return false; const A = h.ab; h.hp = 1;
    if (!A.spent && A.ws !== 'dying') { A.spent = true; h.bossName = 'Ardán · sin vida, aún arde'; h.barCol = '#6a5a52'; shake = Math.max(shake, .6); vzSnd('crack', 1); say('💔 Su vida se acabó... pero sigue ardiendo. ¡Golpéalo hasta apagar su fuego!', '#ffb070', true); }
    return true;
  }
  function vzPick(h) {
    const A = h.ab, V = city.vz, d = dragon, hot = V.pud.filter(p => p.heat > .3 && !p.drag), dd = p => Math.hypot(p.x - d.x, p.y - d.y);
    const near = hot.filter(p => dd(p) < 170), mid = hot.filter(p => dd(p) < 340), o = ['hurl', 'whip'];
    if (near.length) o.push('geyser', 'geyser'); if (mid.length) o.push('drag', 'whip');
    let k = o.filter(s => s !== A.last); if (!k.length) k = o; const s = k[Math.floor(Math.random() * k.length)];
    A.ws = s; A.wt = 0; A.f = 0; A.hit = false; A.last = s; A.pw = Math.max(0, A.pw - .035);
    const fromPool = () => { const a = Math.atan2(d.y - VZ_PCY, d.x - VZ_PCX); return { x: VZ_PCX + Math.cos(a) * VZ_PRX * .9, y: VZ_PCY + Math.sin(a) * VZ_PRY * .9, p: null }; };
    if (s === 'whip') { const p = mid.sort((a, b) => dd(a) - dd(b))[0]; A.src = p ? { x: p.x, y: p.y, p } : fromPool(); A.ang = Math.atan2(d.y - A.src.y, d.x - A.src.x); A.len = 0; }
    else if (s === 'geyser') { A.gey = near.sort((a, b) => dd(a) - dd(b)).slice(0, A.pw > .55 ? 3 : 2).map(p => ({ p, done: false })); vzSnd('glug', .8); }
    else if (s === 'hurl') { const n = 2 + Math.round(A.pw * 3), src = hot.slice().sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y)); A.blobs = []; for (let i = 0; i < n; i++) { const p = src[i]; if (p) A.blobs.push({ x: p.x, y: p.y, z: 0, i, p, done: false }); else { const q = fromPool(); A.blobs.push({ x: q.x + (Math.random() - .5) * 80, y: q.y, z: 0, i, p: null, done: false }); } } vzSnd('glug', .7); }
    else if (s === 'drag') { A.dp = mid.sort((a, b) => b.r - a.r)[0]; A.tx = d.x; A.ty = d.y; }
  }
  function vzBossAI(h, dt) {
    const A = h.ab, V = city.vz, d = dragon, T = TILE; if (!A || !V) return; A.wt += dt; A.cd -= dt; h.vx = h.vy = 0;
    if (A.ws === 'intro' || A.ws === 'dying' || A.gone) return;
    { let tx = d.x + (VZ_CX - d.x) * .25, ty = d.y - 170; tx = Math.max(4.5 * T, Math.min(23.5 * T, tx)); ty = Math.max(25.4 * T, Math.min(33 * T, ty)); // he hovers ahead of you, between you and his volcano
      const mv = A.ws === 'idle' ? 60 : 20, dx = tx - h.x, dy = ty - h.y, dl = Math.hypot(dx, dy); if (dl > 1) { const st = Math.min(dl, mv * dt); h.x += dx / dl * st; h.y += dy / dl * st; } }
    h.face = d.x >= h.x ? 1 : -1;
    if (A.ws !== 'channel' && A.ws !== 'call') A.pw = Math.max(0, A.pw - dt * .028 * (A.spent ? 1.8 : 1)); // the volcano's fire runs out of him little by little
    h.dmg = vzDmgNow();
    if (A.ws === 'idle') { if (A.spent && A.pw <= 0) { vzDie(); return; } if (A.pw < .2 && !A.fizz) { A.ws = 'call'; A.wt = 0; A.said = false; return; } if (A.cd <= 0) vzPick(h); return; }
    if (A.ws === 'call') { // his eyes flare and he calls the volcano
      A.eye = Math.max(A.eye, Math.min(1.3, A.wt / .6)); shake = Math.max(shake, .12 + A.wt * .12);
      if (!A.said) { A.said = true; vzSnd('flare', .9); vzSnd('rumble', .8); say(A.spent ? 'Sus ojos arden: intenta despertar al volcán...' : '👁️ ¡Sus ojos brillan: va a hacer estallar el volcán!', '#ffb070', true); }
      if (A.wt > 1.9) { if (A.spent) { A.fizz = true; A.ws = 'idle'; A.cd = 1; A.eye = 0; vzCough(); say('🌫️ El volcán solo tose ceniza: ya no le responde.', '#d8d0c8', true); } else { vzErupt(4.6, false); A.ws = 'channel'; A.wt = 0; A.healed = false; } }
      return;
    }
    if (A.ws === 'channel') { A.pw = Math.min(1, A.pw + dt * .9); if (!A.healed && A.wt > .6) { A.healed = true; const hp = h.maxHp * .08; h.hp = Math.min(h.maxHp, h.hp + hp); floatTxt(h.x, h.y - 70, '+' + Math.round(hp)); } if (!V.er) { A.ws = 'idle'; A.cd = .9; } return; }
    if (A.ws === 'whip') { // a puddle rises into a whip of lava and lashes along the ground
      const S = A.src; if (S.p) { S.x = S.p.x; S.y = S.p.y; }
      if (A.wt < .45) { let da = Math.atan2(d.y - S.y, d.x - S.x) - A.ang; while (da > Math.PI) da -= 6.283; while (da < -Math.PI) da += 6.283; A.ang += da * Math.min(1, dt * 8); }
      if (A.wt >= .75 && A.wt < 1) { if (!A.f) { A.f = 1; vzSnd('whoosh', 1); } A.len = 330 * vzEz((A.wt - .75) / .25); if (!A.hit) { const ux = Math.cos(A.ang), uy = Math.sin(A.ang), rx = d.x - S.x, ry = d.y - S.y, al = rx * ux + ry * uy; if (al > 0 && al < A.len && Math.abs(-rx * uy + ry * ux) < 22) A.hit = vzHurt(S.x + ux * al, S.y + uy * al, vzDmgNow()); } }
      else if (A.wt >= 1) { if (A.f === 1) { A.f = 2; vzSnd('splat', .7); } A.len = 330 * Math.max(0, 1 - (A.wt - 1) / .45); }
      if (A.wt > 1.45) { if (S.p) { S.p.r *= .82; S.p.rt = 0; } A.ws = 'idle'; A.cd = 1.3 - .6 * A.pw; A.len = 0; }
      return;
    }
    if (A.ws === 'geyser') { // the puddles near you bubble... and burst upward
      if (A.wt >= .85 && !A.f) { A.f = 1; vzSnd('boom', .45); shake = Math.max(shake, .5); for (const G of A.gey) { const p = G.p; G.done = true; if (Math.hypot(d.x - p.x, (d.y - p.y) * 1.2) < p.r + 24) vzHurt(p.x, p.y, vzDmgNow() * 1.1); for (let q = 0; q < 14; q++) V.jets.push({ x: p.x + (Math.random() - .5) * p.r, y: p.y, z: 10, vx: (Math.random() - .5) * 90, vy: (Math.random() - .5) * 40, vz: 220 + Math.random() * 200, s: Math.random() < .5 ? 1 : 2 }); p.r *= .85; p.rt = 0; } }
      if (A.wt > 1.75) { A.ws = 'idle'; A.cd = 1.2 - .5 * A.pw; A.gey = []; }
      return;
    }
    if (A.ws === 'hurl') { // he pulls blobs out of the puddles and throws them at you
      for (const o of A.blobs) { if (o.p) { o.x = o.p.x; o.y = o.p.y; } if (o.done) continue; o.z = 46 * vzEz(Math.min(1, A.wt / .6)); if (A.wt >= .6 + o.i * .15) { o.done = true; vzBombAdd(o.x, o.y, d.x + (d.vx || 0) * .45 + (Math.random() - .5) * 40, d.y + (d.vy || 0) * .45 + (Math.random() - .5) * 26, .8, 110, 'blob', 4, false, o.z); vzSnd('whoosh', .5); if (o.p) { o.p.r *= .88; o.p.rt = 0; } } }
      if (A.wt > .9 + A.blobs.length * .15) { A.ws = 'idle'; A.cd = 1.1 - .4 * A.pw; A.blobs = []; }
      return;
    }
    if (A.ws === 'drag') { // a whole puddle slides at you like a wave
      const p = A.dp; if (!p || V.pud.indexOf(p) < 0) { A.ws = 'idle'; A.cd = .5; return; }
      if (A.wt < .55) { A.tx = d.x; A.ty = d.y; }
      else if (A.wt < 1.65) { if (!A.f) { A.f = 1; vzSnd('surge', 1); } p.drag = true; const dx = A.tx - p.x, dy = A.ty - p.y, dl = Math.hypot(dx, dy); A.dragA = Math.atan2(dy, dx);
        if (dl > 4) { const st = Math.min(dl, 280 * dt), nx = p.x + dx / dl * st, ny = p.y + dy / dl * st; if (!solidAt(nx, ny)) { p.x = nx; p.y = ny; if (Math.random() < dt * 30) V.trail.push({ x: p.x, y: p.y, r: p.r * .7, t: 0 }); } }
        if (!A.hit && Math.hypot(d.x - p.x, (d.y - p.y) / .6) < p.r + 12) A.hit = vzHurt(p.x, p.y, vzDmgNow() * .9); }
      else { p.drag = false; A.ws = 'idle'; A.cd = 1.2 - .5 * A.pw; }
    }
  }
  function vzDie() { const V = city.vz, B = V.boss, A = B.ab; A.ws = 'dying'; A.wt = 0; V.ph = 'dying'; V.et = 0; V.once = {}; A.blobs = []; A.gey = []; A.len = 0; if (A.dp) A.dp.drag = false; cine = { t: 0, x: B.x, y: B.y, len: 9999 }; vzSnd('fizz', 1); }
  function vzBossTick(V, dt) { // every frame, even while the camera is held: arms, heat, eyes
    const B = V.boss; if (!B || !B.ab) return; const A = B.ab, k = Math.min(1, dt * 6);
    const up = A.ws === 'call' || A.ws === 'channel' || (V.ph === 'rise' && V.et > 4.4), cast = A.ws === 'whip' || A.ws === 'hurl' || A.ws === 'drag' || A.ws === 'geyser';
    const tg = A.ws === 'dying' ? [.1, .2, .1, .2] : up ? [2.6, .25, 2.6, .25] : cast ? [.6, .6, 1.55, .1] : [.45 + Math.sin(V.t * 1.3) * .08, .35, .45 + Math.sin(V.t * 1.3 + 1) * .08, .35];
    for (let i = 0; i < 4; i++) A.pose[i] += (tg[i] - A.pose[i]) * k;
    if (!A.cold) A.heat += ((.3 + .7 * A.pw) - A.heat) * Math.min(1, dt * 2);
    if (A.ws !== 'call') A.eye = Math.max(0, A.eye - dt * (A.eye > 1 ? 1.2 : .6));
    if (!A.gone && !(A.sink > 60)) { const ht = A.heat * (1 - A.cold); if (Math.random() < dt * 5 * ht) sparks.push({ x: B.x + (Math.random() - .5) * 20, y: B.y + 28 * VZ_P - 66 * VZ_P, vx: (Math.random() - .5) * 20, vy: -50 - Math.random() * 40, life: 0, max: .7, col: [255, 180, 80] });
      if (A.cold > .2 && A.cold < 1 && Math.random() < dt * 8) sparks.push({ x: B.x + (Math.random() - .5) * 40, y: B.y - Math.random() * 90, vx: (Math.random() - .5) * 30, vy: 20, life: 0, max: .8, col: [120, 112, 106] }); }
  }

  // ---------- the scenes: waking, the eruption, Ardán rising, his end ----------
  function vzEnter() {
    city.vz = { t: 0, lk: null, ph: 'walk', et: 0, once: {}, act: .05, flow: 0, front: 0, crumbs: [], ember: null, wk: 0, bulge: 0, swirl: 0, er: null, bombs: [], jets: [], ash: [], bolts: [], pud: [], plume: [], rings: [], trail: [], tumble: [], fiss: [], flakes: [], chunks: [], flash: 0, card: -1, boss: null, relT: 0, bridgeGone: 0, backT: 0 };
    vzLakeInit(city.vz); say('🌋 El Volcán. Cruza el puente: el gigante duerme...', '#f0d0b0', true);
  }
  function vzWake(V, dt) { // the ground shakes, rocks roll down the cone, cracks of fire open down its face, the crater swells... and it blows
    V.et += dt; const t = V.et, d = dragon, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .85; d.vy *= .85; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    if (cine) { cine.x += (VZ_CX - cine.x) * Math.min(1, dt * 1.4); cine.y += (12 * TILE - cine.y) * Math.min(1, dt * 1.4); }
    V.wk = Math.min(1, t / 4.8); shake = Math.max(shake, .06 + V.wk * .35); V.flow = Math.max(V.flow, V.wk * .35);
    if (Math.random() < dt * (1 + V.wk * 3)) V.tumble.push({ u: (Math.random() - .5) * 1.6, ty: VZ_TOPY + .6 + Math.random() * 3, v: 1.5 + Math.random() * 2, z: 0, vz: 0 });
    if (Math.random() < dt * 3 * V.wk && V.fiss.length < 9) V.fiss.push({ u: (Math.random() - .5) * 1.5, ty: VZ_TOPY + .4, n: 0, pts: [], seed: Math.random() * 99 });
    at('r0', .1, () => { vzSnd('rumble', .7); say('El suelo tiembla. El volcán despierta...', '#f0d0b0', true); });
    at('c1', 1.4, () => vzSnd('crack', .8)); at('c2', 2.2, () => { vzSnd('crack', 1); vzSnd('rumble', 1); });
    at('c3', 3, () => { vzSnd('hiss', 1); say('🌋 ¡VA A ESTALLAR!', '#ff9a5a', true); });
    if (t > 3.4) V.bulge = Math.min(1, (t - 3.4) / 1.4);
    at('boom', 4.8, () => { vzErupt(5.6, true); V.ph = 'erupt0'; V.et = 0; V.relT = 1.2; });
  }
  function vzRise(V, dt) { // the lake churns and a figure climbs out of the lava, slowly, and floats toward you
    V.et += dt; const t = V.et, d = dragon, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .85; d.vy *= .85; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    if (cine) { cine.x += (VZ_PCX - cine.x) * Math.min(1, dt * 1.5); cine.y += (VZ_PCY + 40 - cine.y) * Math.min(1, dt * 1.5); }
    at('spawn', 0, () => vzSpawnBoss());
    const B = V.boss; if (!B) return; const A = B.ab;
    V.swirl = Math.min(1, t / 1.2) * (t < 5.5 ? 1 : Math.max(0, 1 - (t - 5.5)));
    at('s1', .3, () => { vzSnd('glug', 1); say('El lago de lava empieza a girar...', '#f0d0b0', true); });
    if (t > .3 && t < 6.5) vzLakePoke(B.x + (Math.random() - .5) * (t < 5 ? 50 : 20), VZ_PCY + (Math.random() - .5) * 10, t < 5 ? 1.6 : .6, 0); // the lava heaves around him
    if (t > 1.4 && t < 5) { A.sink = 330 * (1 - vzEz((t - 1.4) / 3.6)); if (Math.random() < dt * 3) vzSnd('glug', .6); shake = Math.max(shake, .2); if (Math.random() < dt * 20) V.jets.push({ x: B.x + (Math.random() - .5) * 60, y: VZ_PCY, z: 0, vx: (Math.random() - .5) * 60, vy: 0, vz: 80 + Math.random() * 120, s: 2 }); }
    at('eyes', 4.0, () => { A.eye = 1.4; vzSnd('flare', 1); });
    if (t >= 5) { A.sink = 0; const k = vzEz((t - 5) / 1.8); B.y = VZ_PCY - 28 * VZ_P + (27.5 * TILE - (VZ_PCY - 28 * VZ_P)) * k; }
    at('card', 6.6, () => { V.card = 0; vzSnd('boom', .7); shake = .6; });
    if (V.card >= 0) V.card += dt;
    at('fight', 9.8, () => { V.ph = 'fight'; cine = null; A.ws = 'idle'; A.cd = 1.2; V.card = -1; say('¡Esquiva la lava y quémalo!', '#ffb070', true); });
  }
  function vzDying(V, dt) { // his fire gutters out: he drops out of the air onto his knees, his heart breaks, he turns to stone and crumbles; his last ember flies home to the crater
    V.et += dt; const t = V.et, B = V.boss, d = dragon, P = VZ_P; if (!B) return; const A = B.ab, at = (k, tm, fn) => { if (t >= tm && !V.once[k]) { V.once[k] = true; fn(); } };
    d.vx *= .9; d.vy *= .9; d.firing = false; d.inv = Math.max(d.inv || 0, .4);
    if (cine) { cine.x += (B.x - cine.x) * Math.min(1, dt * 2); cine.y += (B.y - 20 - cine.y) * Math.min(1, dt * 2); }
    at('d0', .05, () => { say('Su fuego se apaga...', '#f0d0b0', true); vzSnd('fizz', 1); });
    if (t < .8) { A.heat = Math.max(.1, A.heat - dt * 1.1); A.eye = Math.random() < .5 ? 1 : 0; shake = Math.max(shake, .12); } else A.eye = 0;
    if (t >= .8) A.drop = Math.min(1, ((t - .8) / .35) ** 2);
    at('land', 1.15, () => { shake = .7; vzSnd('thud', 1); for (let q = 0; q < 14; q++) V.jets.push({ x: B.x + (Math.random() - .5) * 60, y: B.y + 34 * P, z: 2, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 30, vz: 60 + Math.random() * 90, s: 1, dust: true }); });
    if (t >= 1.2) A.kneel = Math.min(1, (t - 1.2) / .25);
    at('heart', 1.9, () => { A.shard = 1; vzSnd('crack', 1); shake = .5; for (let q = 0; q < 16; q++) sparks.push({ x: B.x, y: B.y + 28 * P + 20 * P - 42 * P, vx: (Math.random() - .5) * 160, vy: -40 - Math.random() * 120, life: 0, max: .6, col: [255, 200, 120] }); say('💔 Su corazón de fuego se rompe.', '#d8d0c8', true); });
    if (t >= 1.9) { A.cold = Math.min(1, (t - 1.9) / 1.6); A.heat = Math.max(0, A.heat - dt * .5); }
    at('crumble', 3.9, () => { vzCrumble(B); A.gone = true; B.state = 'dead'; B.deadT = -1e9; B.hp = 0; vzSnd('thud', 1); vzSnd('crack', .8); shake = .8; V.ember = { x0: B.x, y0: B.y + 6 * P, x: B.x, y: B.y + 6 * P, t: 0 }; });
    at('home', 4.4, () => say('Su última brasa vuelve al volcán.', '#ffc890', true));
    if (V.ember && cine && t > 4.3) { cine.x += (V.ember.x - cine.x) * Math.min(1, dt * 1.6); cine.y += (V.ember.y - cine.y) * Math.min(1, dt * 1.6); }
    at('quiet', 6.6, () => say('El volcán vuelve a dormir.', '#e0d8d0', true));
    at('won', 8.4, () => { V.ph = 'won'; V.backT = 8; cine = null; city.won = true; gold += 130; say('🌋 ¡Ardán se apagó! +130 oro', '#ffd34a', true); });
  }
  function vzCrumble(B) { // the stone body breaks into pieces that tumble to the ground and stay there as rubble
    const V = city.vz, A = B.ab, P = VZ_P, cv = vzSprite(A, V.t), D = cv.getContext('2d').getImageData(0, 0, VZ_SW, VZ_SH).data, feetY = B.y + 28 * P + 6 * P + 14 * P, gy = B.y + 34 * P + 8;
    for (let j = 0; j < VZ_SH; j += 2) for (let i = 0; i < VZ_SW; i += 2) { const k = (j * VZ_SW + i) * 4; if (D[k + 3] < 10) continue; const x = B.x + (i - 24.5) * P * (B.face < 0 ? -1 : 1), y = feetY - (70 - j) * P, z = Math.max(0, gy - y);
      V.crumbs.push({ x, y: gy + (Math.random() - .3) * 26, z, vx: (Math.random() - .5) * 90 + (i - 24.5) * 3, vy: (Math.random() - .5) * 20, vz: 30 + Math.random() * 90, col: `rgb(${D[k]},${D[k + 1]},${D[k + 2]})`, n: 0, rest: 0 }); }
  }

  // ---------- update ----------
  function vzUpdate(dt) {
    const V = city && city.vz; if (!V) return; const d = dragon, T = TILE; V.t += dt; V.flash = Math.max(0, V.flash - dt * 2.2);
    if (V.ph === 'walk' && !d.dead && d.y < 36 * T) { V.ph = 'wake'; V.et = 0; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; }
    if (V.ph === 'wake') vzWake(V, dt);
    else if (V.ph === 'erupt0') { V.et += dt; if (V.relT > 0) { V.relT -= dt; if (V.relT <= 0) cine = null; } if (!V.er && V.et > 3 && !V.bombs.length) { V.ph = 'rise'; V.et = 0; V.once = {}; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; } }
    else if (V.ph === 'rise') vzRise(V, dt);
    else if (V.ph === 'dying') vzDying(V, dt);
    else if (V.ph === 'won') { V.backT -= dt; if (V.backT <= 0 && !trans) travel('dungeon'); }
    if (V.boss && V.boss.ab && V.boss.ab.gone) V.boss.deadT = -1e9;
    const want = V.ph === 'walk' ? .05 : V.ph === 'wake' ? .05 + V.wk * .5 : V.er ? 1 : V.ph === 'dying' ? (V.et > 4.2 ? .02 : .7) : V.ph === 'won' ? .02 : .7;
    V.act += (want - V.act) * Math.min(1, dt * (V.er ? 4 : .8));
    V.front = V.er ? Math.min(1, V.front + dt * .42) : V.ph === 'wake' ? Math.max(V.front, V.wk * .3) : V.front;
    { const B0 = V.boss && V.boss.ab, pw = B0 ? B0.pw : 1; // how hard the lava runs: full from the eruption until the fight; then it follows his power (full bar, full glow)
      if (V.er) V.flow = Math.min(1, V.flow + dt * .8);
      else if (V.ph === 'erupt0' || V.ph === 'rise') V.flow = Math.max(V.flow, Math.min(1, V.flow + dt * .8));
      else if (V.ph === 'fight') V.flow += ((.55 + .45 * pw) - V.flow) * Math.min(1, dt * .8); }
    if (V.ph === 'won' || (V.ph === 'dying' && V.et > 4.2)) V.flow = Math.max(0, V.flow - dt * .2);
    if (V.er) { const E = V.er; E.t += dt; E.str = Math.max(0, Math.min(1, E.t / .25, (E.dur - E.t) / 1.2)); // the eruption: a fountain of lava, bombs everywhere, ash climbing with lightning in it
      shake = Math.max(shake, .35 * E.str);
      E.n += dt * 8 * E.str; while (E.n >= 1) { E.n--; let x, y; const r = Math.random(); if (r < .5) { x = d.x + (Math.random() - .5) * 110 + (d.vx || 0) * .7; y = d.y + (Math.random() - .5) * 70 + (d.vy || 0) * .7; } else if (r < .85) [x, y] = vzSpot(); else { x = (Math.random() < .5 ? .5 + Math.random() * 1.4 : 26.2 + Math.random() * 1.3) * T; y = (24 + Math.random() * 14) * T; } vzBombAdd(VZ_CX + (Math.random() - .5) * 50, VZ_TOPY * T, x, y, 1.4 + Math.random() * .8, 480 + Math.random() * 260, 'rock', 6, false, 0); }
      for (let q = 0; q < 7 * E.str; q++) if (V.jets.length < 360) V.jets.push({ x: VZ_CX + (Math.random() - .5) * 60, y: VZ_TOPY * T + 6, z: 0, vx: (Math.random() - .5) * 220, vy: 0, vz: 500 + Math.random() * 500, s: Math.random() < .6 ? 1 : 2, g: 1 });
      E.an += dt * 8 * E.str; while (E.an >= 1) { E.an--; V.ash.push({ x: VZ_CX + (Math.random() - .5) * 50, y: VZ_TOPY * T, z: 120 + Math.random() * 60, vz: 110 + Math.random() * 90, vx: 14 + (Math.random() - .35) * 40, t: 0, life: 7 + Math.random() * 3, s: 4 + Math.random() * 3.5 }); }
      E.vol = (E.vol || 0) - dt; if (E.vol <= 0 && E.str > .5 && !cine) { E.vol = 1.3; for (const [ox, oy] of [[0, 0], [-46, 18], [46, -18]]) vzBombAdd(VZ_CX + (Math.random() - .5) * 40, VZ_TOPY * T, d.x + (d.vx || 0) * .8 + ox, d.y + (d.vy || 0) * .8 + oy, 1.35, 520, 'rock', 6, false, 0); } // a volley aimed right at you
      if (Math.random() < dt * 2.5 * E.str) vzBolt();
      if (Math.random() < dt * 1.5 * E.str) V.tumble.push({ u: (Math.random() - .5) * 1.6, ty: VZ_TOPY + .5, v: 2.5 + Math.random() * 2, z: 0, vz: 0 });
      if (Math.random() < dt * 1.2) vzSnd('rumble', .6 * E.str);
      if (E.t >= E.dur) V.er = null; }
    for (let i = V.bombs.length - 1; i >= 0; i--) { const b = V.bombs[i]; b.t += dt; const k = Math.min(1, b.t / b.dur); b.x = b.x0 + (b.x1 - b.x0) * k; b.y = b.y0 + (b.y1 - b.y0) * k; b.z = b.z0 * (1 - k) + b.hgt * 4 * k * (1 - k);
      if (b.kind === 'rock' && Math.random() < dt * 14 && V.plume.length < 90) V.plume.push({ x: b.x, y: b.y, z: b.z, t: 0, life: .8, s: 1, trail: true });
      if (k >= 1) { V.bombs.splice(i, 1); vzLand(b); } }
    for (let i = V.jets.length - 1; i >= 0; i--) { const j = V.jets[i]; j.x += j.vx * dt; j.y += j.vy * dt; j.z += j.vz * dt; j.vz -= (j.g ? 700 : 520) * dt; if (j.g ? j.y - j.z > VZ_BASEY * T + 10 : j.z < 0) V.jets.splice(i, 1); } // (drops from the crater fall back down the cone's face)
    for (let i = V.ash.length - 1; i >= 0; i--) { const a = V.ash[i]; a.t += dt; a.z += a.vz * dt; a.vz *= 1 - dt * .25; a.x += a.vx * dt; a.s += dt * .35; if (!V.er) a.t += dt; if (a.t > a.life) V.ash.splice(i, 1); }
    for (let i = V.bolts.length - 1; i >= 0; i--) { V.bolts[i].t += dt; if (V.bolts[i].t > .16) V.bolts.splice(i, 1); }
    for (let i = V.tumble.length - 1; i >= 0; i--) { const b = V.tumble[i]; b.ty += b.v * dt; b.v += 6 * dt; b.vz -= 400 * dt; b.z += b.vz * dt; if (b.z <= 0) { b.z = 0; b.vz = 60 + Math.random() * 80; } if (b.ty > VZ_BASEY - .2) { V.tumble.splice(i, 1); V.jets.push({ x: (14 + b.u * vzConeHW(VZ_BASEY - .3)) * T, y: VZ_PCY - 30, z: 0, vx: 0, vy: 0, vz: 140, s: 2 }); } }
    for (const F of V.fiss) { if (F.n < 26 && Math.random() < dt * 14) { F.n++; const ty = F.ty + F.n * .45; if (ty < VZ_BASEY - .3) F.pts.push([(14 + (F.u + Math.sin(F.n * .9 + F.seed) * .06) * vzConeHW(ty)) * T, ty * T]); } }
    if (V.ph === 'fight' || V.ph === 'won') V.fiss.length = 0;
    // the puddles: they creep down, cool, burn whoever steps in them
    for (let i = V.pud.length - 1; i >= 0; i--) { const p = V.pud[i];
      if (!p.drag) { const ny = p.y + 5 * dt; if (!solidAt(p.x, ny + p.r * .4)) p.y = ny; }
      p.heat -= dt / (V.ph === 'dying' || V.ph === 'won' ? 6 : 38); p.rt -= dt;
      if (vzInPool(p.x, p.y)) { vzLakePoke(p.x, p.y, 1, p.r * .08); V.pud.splice(i, 1); continue; }
      if (p.heat <= .06 || p.r < 6) { vzCool(p); V.pud.splice(i, 1); continue; }
      if (p.heat > .3 && !d.fly && !d.dead && Math.hypot(d.x - p.x, (d.y - p.y) / .6) < p.r * .85) vzHurt(p.x, p.y, vzDmgNow() * .3); }
    for (let i = V.trail.length - 1; i >= 0; i--) { V.trail[i].t += dt; if (V.trail[i].t > 2.5) V.trail.splice(i, 1); }
    // smoke from the crater, the ash falling over everything, the bridge's stones sinking
    if (!V.er && Math.random() < dt * (V.ph === 'walk' || V.ph === 'won' ? 2.5 : 3.5) && V.plume.length < 90) V.plume.push({ x: VZ_CX + (Math.random() - .5) * 40, y: VZ_TOPY * T, z: 10, t: 0, life: 6, s: 1.4 + Math.random() });
    for (let i = V.plume.length - 1; i >= 0; i--) { const p = V.plume[i]; p.t += dt; if (!p.trail) { p.z += (p.steam ? 50 : 30) * dt; p.x += 9 * dt; p.s += dt * .35; } if (p.t > p.life) V.plume.splice(i, 1); }
    const fl = V.er ? 30 : V.ph === 'fight' ? 5 : V.ph === 'erupt0' || V.ph === 'rise' ? 12 : 0; if (view && Math.random() < dt * fl && V.flakes.length < 120) V.flakes.push({ x: view.x + Math.random() * view.w, y: view.y - 10, vy: 30 + Math.random() * 30, ph: Math.random() * 6, t: 0 });
    for (let i = V.flakes.length - 1; i >= 0; i--) { const f = V.flakes[i]; f.t += dt; f.y += f.vy * dt; f.x += Math.sin(f.t * 2 + f.ph) * 14 * dt; if (!view || f.y > view.y + view.h + 10) V.flakes.splice(i, 1); }
    if (V.bridgeGone) { V.brT += dt; for (let i = V.chunks.length - 1; i >= 0; i--) { const q = V.chunks[i]; if (V.brT < q.d) continue; if (!q.t) { V.jets.push({ x: q.x + 6, y: q.y + 6, z: 0, vx: (Math.random() - .5) * 60, vy: 0, vz: 80 + Math.random() * 100, s: Math.random() < .5 ? 1 : 2 }); if (Math.random() < .3) V.plume.push({ x: q.x, y: q.y, z: 6, t: 0, life: 1.6, s: 1, steam: true }); } q.t += dt; if (q.t > 1.4) V.chunks.splice(i, 1); } }
    for (let i = V.rings.length - 1; i >= 0; i--) { V.rings[i].t += dt; if (V.rings[i].t > V.rings[i].life) V.rings.splice(i, 1); }
    for (let i = V.crumbs.length - 1; i >= 0; i--) { const q = V.crumbs[i]; if (q.rest) { q.rest += dt; if (q.rest > .6) { const m = mapCv.getContext('2d'); m.fillStyle = q.col; m.fillRect(vzSnap(q.x), vzSnap(q.y), VZ_P * 2, VZ_P * 2); V.crumbs.splice(i, 1); } continue; } q.vz -= 700 * dt; q.z += q.vz * dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.z <= 0) { q.z = 0; if (q.n++ < 1 && Math.abs(q.vz) > 80) { q.vz *= -.3; q.vx *= .4; } else q.rest = .01; } }
    if (V.ember) { const E = V.ember; E.t += dt; const k = Math.min(1, E.t / 2.2), tx = VZ_CX, ty = VZ_TOPY * T; E.x = E.x0 + (tx - E.x0) * vzEz(k); E.y = E.y0 + (ty - E.y0) * k - Math.sin(k * Math.PI) * 160; if (Math.random() < .7) sparks.push({ x: E.x, y: E.y, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, life: 0, max: .5, col: [255, 170, 70] }); if (k >= 1) { V.ember = null; vzSnd('rumble', .7); vzSnd('hiss', .5); shake = Math.max(shake, .4); for (let q = 0; q < 10; q++) V.plume.push({ x: VZ_CX + (Math.random() - .5) * 50, y: VZ_TOPY * T, z: 10 + q * 6, t: 0, life: 4, s: 2 + Math.random() * 2, steam: true }); V.flash = .25; } } // his last ember flies home to the crater
    vzLakeStep(V, dt); vzBossTick(V, dt);
  }

  // ---------- drawing ----------
  function vzGround(t) {
    const V = city && city.vz; if (!V) return; const c = ctx, A0 = vzArtInit(), P = VZ_P, T = TILE, f = Math.floor(t * 3) % 2, f6 = Math.floor(t * 8) % 6, fp = Math.floor(t * 4) % 6;
    if (view && view.y < 0) { c.fillStyle = '#0e0a14'; c.fillRect(-200, view.y - 50, VZ_C * T + 400, -view.y + 50); c.fillStyle = '#c8bede'; for (let k = 0; k < 60; k++) { const sx = vzHx(k, 41) * VZ_C * T, sy = -vzHx(41, k) * 14 * T; if (sy > view.y) c.fillRect(vzSnap(sx), vzSnap(sy), P, P); } } // the sky above the map, for the column of lava
    c.save(); c.imageSmoothingEnabled = false;
    if (V.flow > .02 && V.front > 0) { const [x, y, w, h] = A0.faceXY, fy = VZ_TOPY * T + V.front * (VZ_BASEY - VZ_TOPY + .7) * T; c.save(); c.beginPath(); c.rect(x, y, w, fy - y); c.clip(); c.globalAlpha = Math.min(1, V.flow); c.drawImage(A0.face[f6], x, y, w, h); // lava running down the cone; it advances from the crater as the eruption begins
      c.globalAlpha = Math.min(1, V.flow * 1.3); for (const S of VZ_STREAMS) for (let k = 0; k < 4; k++) { const q = (t * .35 + k / 4 + S.y0 * .1) % 1, pt = S.P[Math.floor(q * (S.P.length - 1))]; if (pt[1] * T > fy) continue; c.fillStyle = k % 2 ? '#fff1c2' : '#ffe59a'; c.fillRect(vzSnap(pt[0] * T), vzSnap(pt[1] * T), P * 2, P); } c.restore(); c.globalAlpha = 1; } // bright gobs riding the flows
    if (V.act > .03) { c.globalAlpha = Math.min(1, V.act * 1.4); const [x, y, w, h] = A0.craterXY; c.drawImage(A0.crater[fp], x, y, w, h); c.globalAlpha = 1; }
    c.restore(); vzLakeDraw(c, V, t); c.save(); c.imageSmoothingEnabled = false;
    c.restore();
    if (V.swirl > 0) { c.fillStyle = `rgba(255,229,154,${.8 * V.swirl})`; for (let k = 0; k < 4; k++) for (let r = 10; r < VZ_PRX * .85; r += 9) { const a = k * 1.571 + r * .03 - t * 1.8; c.fillRect(vzSnap(VZ_PCX + Math.cos(a) * r), vzSnap(VZ_PCY + Math.sin(a) * r * VZ_PRY / VZ_PRX), P * 2, P); } } // a whirlpool: something is coming up
    { const Lk = V.lk; if (Lk) { c.fillStyle = '#ffe59a'; for (let k = 0; k < 10; k++) { const q = t * (.6 + vzHx(k, 3) * .5) + vzHx(k, 5), cyc = Math.floor(q), ph = q - cyc; if (ph > .3) continue; const i = vzHx(k, cyc) * Lk.w | 0, j = vzHx(cyc, k) * Lk.h | 0, kk = j * Lk.w + i; if (!Lk.M[kk] || Lk.H[kk] < .3 || Lk.Tm[kk] < .3) continue; const s2 = Math.round(1 + ph * 6); c.fillRect((Lk.x0 + i - (s2 >> 1)) * P, (Lk.y0 + j) * P, s2 * P, P); } } } // bubbles bursting where the lava is deep and hot
    if (V.bulge > 0) { const r = (2 + V.bulge * 9) | 0; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j) * 1.6); c.fillStyle = j < -r * .4 ? '#ffe59a' : j < r * .3 ? '#ffb833' : '#ff4d1a'; c.fillRect(VZ_CX - w * P, vzSnap(VZ_TOPY * T - 6 - (j + r) * P * .55), w * 2 * P, P); } } // the crater swells with lava
    { c.fillStyle = '#ffb833'; for (let k = 0; k < 40; k++) { const side = k % 3, s = (t * .7 + k * .37) % 1; let x, y; if (side === 0) { y = (VZ_BASEY + s * (VZ_R - VZ_BASEY)) * T; x = vzRivL(y / T) * .5 * T; } else if (side === 1) { y = (VZ_BASEY + s * (VZ_R - VZ_BASEY)) * T; x = (vzRivR(y / T) + VZ_C) * .5 * T; } else { x = s * VZ_C * T; y = (VZ_RIV[0] + VZ_RIV[1]) * .5 * T; if (x > VZ_BR[0] * T && x < VZ_BR[1] * T && !V.bridgeGone) continue; } if (vzHx(k, Math.floor(t * 2)) < .5) c.fillRect(vzSnap(x), vzSnap(y), P, P); } } // the rivers glint as they flow
    if (V.bridgeGone) { const [x, y, w, h] = A0.bridgeXY; c.save(); c.imageSmoothingEnabled = false; c.save(); c.beginPath(); c.arc(V.brX, V.brY, V.brT * 150 + 4, 0, 6.3); c.clip(); c.drawImage(A0.bridgeLava, x, y, w, h); c.restore(); // the lava closes over the bridge from where the bomb hit
      for (const q of V.chunks) { const k = V.brT < q.d ? 0 : Math.min(1, q.t / 1.4), s2 = vzSnap(12 * (1 - k * .6)), oy = vzSnap(k * 10), tilt = k > 0 ? Math.round((q.x * 7 % 3) - 1) * P : 0; if (k === 0) continue; c.globalAlpha = 1 - k * k; c.fillStyle = '#141018'; c.fillRect(vzSnap(q.x) - P, vzSnap(q.y) + oy - P + tilt, s2 + P * 2, s2 + P * 2); c.fillStyle = q.col; c.fillRect(vzSnap(q.x), vzSnap(q.y) + oy + tilt, s2, s2); c.fillStyle = k > .5 ? '#ff4d1a' : '#5e5266'; c.fillRect(vzSnap(q.x), vzSnap(q.y) + oy + tilt, s2, P); } c.restore(); } // its stones tip, sink and glow as the lava takes them
    for (const F of V.fiss) { c.fillStyle = '#ff4d1a'; for (const [x, y] of F.pts) c.fillRect(vzSnap(x), vzSnap(y), P, P * 2); c.fillStyle = '#ffe59a'; for (let k = 0; k < F.pts.length; k += 3) c.fillRect(vzSnap(F.pts[k][0]), vzSnap(F.pts[k][1]), P, P); } // cracks of fire opening down the cone
    for (const R of V.trail) { c.fillStyle = `rgba(255,77,26,${.35 * (1 - R.t / 2.5)})`; c.fillRect(vzSnap(R.x - R.r), vzSnap(R.y - R.r * .5), vzSnap(R.r * 2), vzSnap(R.r)); }
    c.save(); c.imageSmoothingEnabled = false;
    for (const p of V.pud) { if (p.heat > .1) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.8); g.addColorStop(0, `rgba(255,110,30,${.3 * p.heat})`); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(p.x - p.r * 1.8, p.y - p.r * 1.2, p.r * 3.6, p.r * 2.4); c.restore(); } if (!p.cv || p.rt <= 0) vzPudRender(p, t); c.drawImage(p.cv, vzSnap(p.x) - p.ox * P, vzSnap(p.y) - p.oy * P, p.cv.width * P, p.cv.height * P); }
    c.restore();
    for (const b of V.bombs) { if (!b.show) continue; const k = Math.min(1, b.t / b.dur), r = b.kind === 'rock' ? 38 : 28; // where it will land: a red patch, a ring that tightens, its shadow growing
      c.fillStyle = `rgba(255,77,26,${.08 + k * .2})`; c.beginPath(); c.ellipse(b.x1, b.y1, r, r * .58, 0, 0, 6.3); c.fill();
      c.strokeStyle = `rgba(255,${150 - k * 100 | 0},60,${.4 + k * .5})`; c.lineWidth = P; c.setLineDash([P * 2, P * 2]); c.beginPath(); c.ellipse(b.x1, b.y1, r * (1.5 - k * .5), r * (1.5 - k * .5) * .58, 0, 0, 6.3); c.stroke(); c.setLineDash([]);
      c.fillStyle = `rgba(8,4,10,${.2 + k * .35})`; const sw = vzSnap(8 + k * 14); c.fillRect(vzSnap(b.x) - sw / 2, vzSnap(b.y), sw, P * 2); }
    for (const R of V.rings) { const k = R.t / R.life, rr = R.r * Math.sqrt(k), a = 1 - k; c.lineWidth = P * (R.dust ? 2 : 1); c.setLineDash([P * 3, P * 2]); c.strokeStyle = R.dust ? `rgba(180,160,150,${.55 * a})` : R.sky ? `rgba(255,229,154,${.8 * a})` : `rgba(255,140,50,${.7 * a})`; c.beginPath(); c.ellipse(R.x, R.y, rr, rr * (R.sky ? .45 : .58), 0, 0, 6.3); c.stroke(); c.setLineDash([]); }
    const B = V.boss; if (B && B.ab && !B.ab.gone) { const A = B.ab;
      if (A.ws === 'whip' && A.src && A.wt < .75) { const k = A.wt / .75; c.save(); c.translate(A.src.x, A.src.y); c.rotate(A.ang); c.fillStyle = `rgba(255,70,30,${.06 + k * .16})`; c.fillRect(0, -18, 330, 36); c.strokeStyle = `rgba(255,120,60,${.3 + k * .5})`; c.setLineDash([9, 6]); c.lineWidth = 2; c.strokeRect(0, -18, 330, 36); c.setLineDash([]); c.restore(); }
      if (A.ws === 'geyser') for (const G of A.gey) if (!G.done) { const k = Math.min(1, A.wt / .85), p = G.p, rr = (p.r + 24) * (1.3 - k * .3); c.strokeStyle = `rgba(255,${200 - k * 120 | 0},70,${.3 + k * .6})`; c.lineWidth = P; c.setLineDash([P * 2, P]); c.beginPath(); c.ellipse(p.x, p.y, rr, rr * .58, 0, 0, 6.3); c.stroke(); c.setLineDash([]); c.fillStyle = `rgba(255,90,30,${k * .15})`; c.fill(); }
      if (A.ws === 'drag' && A.dp && A.wt < .55) { const p = A.dp, a = Math.atan2(A.ty - p.y, A.tx - p.x), L = Math.min(300, Math.hypot(A.tx - p.x, A.ty - p.y)), k = A.wt / .55; c.save(); c.translate(p.x, p.y); c.rotate(a); c.fillStyle = `rgba(255,80,30,${.1 + k * .2})`; c.fillRect(0, -p.r * .6, L, p.r * 1.2); c.beginPath(); c.moveTo(L, -p.r); c.lineTo(L + 22, 0); c.lineTo(L, p.r); c.closePath(); c.fill(); c.restore(); } }
  }
  function vzColumn(c, t, E) { // the fountain: a ragged column of lava torn into drops at the top, the sky lit red from below
    const s = E.str, P = VZ_P, x0 = VZ_CX, y0 = VZ_TOPY * TILE + 4, H = (760 + 120 * Math.sin(t * 7)) * s;
    c.save(); c.globalCompositeOperation = 'lighter'; const g0 = c.createRadialGradient(x0, y0 - 120, 20, x0, y0 - 120, 520); g0.addColorStop(0, `rgba(255,120,40,${.45 * s})`); g0.addColorStop(1, 'rgba(255,60,20,0)'); c.fillStyle = g0; c.fillRect(x0 - 520, y0 - 640, 1040, 1040); c.restore();
    const row = (y, l, r, col) => { c.fillStyle = col; c.fillRect(vzSnap(l), y, Math.max(P, vzSnap(r - l)), P * 2); };
    for (let k = 0; k * P * 2 < H; k++) { const f = k * P * 2 / H, y = vzSnap(y0 - k * P * 2), hw = (34 + 30 * f + 8 * Math.sin(t * 13 + k * .8)) * s * (f > .8 ? 1 - (f - .8) * 2 : 1), sx = Math.sin(t * 4 + f * 5) * 10 * f;
      if (f > .72 && vzHx(k, Math.floor(t * 12)) < (f - .72) * 2.6) continue; // the top breaks into drops
      row(y, x0 + sx - hw - P, x0 + sx + hw + P, '#141018'); row(y, x0 + sx - hw, x0 + sx + hw, f > .7 ? '#a3240e' : '#ff4d1a'); row(y, x0 + sx - hw * .62, x0 + sx + hw * .62, f > .6 ? '#ff4d1a' : '#ffb833'); row(y, x0 + sx - hw * .28, x0 + sx + hw * .28, f > .5 ? '#ffb833' : '#ffe59a');
      if (vzHx(k, 7 + Math.floor(t * 8)) < .12) { c.fillStyle = '#2e2834'; c.fillRect(vzSnap(x0 + sx + (vzHx(k, 3) - .5) * hw), y, P * 2, P * 2); } } // rock carried up in it
    for (let j = 0; j < 4; j++) { const w = (34 + j * 10) * s, y = vzSnap(y0 - j * P); c.fillStyle = j === 0 ? '#ffe59a' : j === 1 ? '#ffb833' : '#ff4d1a'; c.fillRect(vzSnap(x0 - w), y, vzSnap(w * 2), P); } // the collar where it leaves the crater
  }
  function vzWorld(t) {
    const V = city && city.vz; if (!V) return; const c = ctx, E = V.er, B = V.boss, A = B && B.ab, A0 = vzArtInit(), P = VZ_P, T = TILE;
    c.save(); c.imageSmoothingEnabled = false;
    for (const p of V.plume) { const k = p.t / p.life, al = Math.min(1, p.t / .5) * (1 - k); if (p.trail) { c.globalAlpha = .5 * (1 - k); c.drawImage(A0.smoke, vzSnap(p.x), vzSnap(p.y - p.z), 7 * P * .7, 5 * P * .7); continue; } c.globalAlpha = (p.steam ? .6 : V.ph === 'walk' ? .35 : .5) * al; const s = p.s * P; c.drawImage(p.steam ? A0.steam : A0.smoke, vzSnap(p.x - 3.5 * s), vzSnap(p.y - p.z - 2.5 * s), 7 * s, 5 * s); }
    c.globalAlpha = 1;
    for (const b of V.tumble) { const x = (14 + b.u * vzConeHW(b.ty)) * T, y = b.ty * T - b.z * .3; c.drawImage(A0.pebble, vzSnap(x), vzSnap(y), 5 * P, 4 * P); } // rocks rolling down the cone
    if (E && E.str > 0) vzColumn(c, t, E);
    for (const j of V.jets) { const y = j.y - j.z; if (j.plate) { c.fillStyle = '#141018'; c.fillRect(vzSnap(j.x), vzSnap(y), P * 4, P * 3); c.fillStyle = '#3a3240'; c.fillRect(vzSnap(j.x) + P, vzSnap(y), P * 2, P * 2); c.fillStyle = '#ff4d1a'; c.fillRect(vzSnap(j.x), vzSnap(y) + P * 2, P * 4, P); continue; } c.fillStyle = j.dust ? '#5a5260' : j.s > 1 ? '#ff4d1a' : '#ffe59a'; c.fillRect(vzSnap(j.x), vzSnap(y), P * j.s, P * (j.s + 1)); }
    for (const b of V.bombs) { const x = vzSnap(b.x), y = vzSnap(b.y - b.z); if (b.kind === 'rock') { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x + 9, y + 9, 0, x + 9, y + 9, 34); g.addColorStop(0, 'rgba(255,120,40,.55)'); g.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = g; c.fillRect(x - 25, y - 25, 68, 68); c.restore(); c.drawImage(Math.floor(t * 10 + b.x) % 2 ? A0.bomb : A0.bomb2, x, y, 6 * P, 6 * P); } else c.drawImage(A0.blob, x, y, 4 * P, 4 * P); }
    for (const a of V.ash) { const k = a.t / a.life, al = Math.min(1, a.t / .4) * (1 - k), s = a.s * P, x = vzSnap(a.x - 3.5 * s), y = vzSnap(a.y - a.z - 2.5 * s), lit = E ? E.str : 0; if (lit > 0) { c.globalAlpha = .8 * al * lit; c.drawImage(A0.ashLit, x, y + vzSnap(s * 1.2), 7 * s, 5 * s); } c.globalAlpha = .92 * al; c.drawImage(A0.ash, x, y, 7 * s, 5 * s); }
    c.globalAlpha = 1;
    for (const b of V.bolts) { const a = 1 - b.t / .16; for (let i = 1; i < b.pts.length; i++) { const [x0, y0] = b.pts[i - 1], [x1, y1] = b.pts[i], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / P); for (let q = 0; q <= n; q++) { const x = vzSnap(x0 + (x1 - x0) * q / n), y = vzSnap(y0 + (y1 - y0) * q / n); c.fillStyle = `rgba(190,160,255,${.6 * a})`; c.fillRect(x - P, y, P * 3, P); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, P, P); } } } // lightning
    if (A && !A.gone) {
      if (A.ws === 'whip' && A.src && A.len > 2) { const N = 22; for (let i = N; i >= 0; i--) { const k = i / N, al = A.len * k, wob = Math.sin(k * 9 - V.t * 22) * 7 * k, px = A.src.x + Math.cos(A.ang) * al - Math.sin(A.ang) * wob, py = A.src.y + Math.sin(A.ang) * al + Math.cos(A.ang) * wob - Math.sin(k * Math.PI) * 14, s = vzSnap(22 - k * 12); c.fillStyle = '#141018'; c.fillRect(vzSnap(px) - s / 2 - P, vzSnap(py) - s / 2 - P, s + P * 2, s + P * 2); c.fillStyle = k > .8 ? '#ffe59a' : '#ff4d1a'; c.fillRect(vzSnap(px) - s / 2, vzSnap(py) - s / 2, s, s); c.fillStyle = '#ffb833'; c.fillRect(vzSnap(px) - s / 2 + P, vzSnap(py) - s / 2, s - P * 2, P); } } // the lava whip
      if (A.ws === 'geyser' && A.f) for (const G of A.gey) { const k = Math.min(1, (A.wt - .85) / .8), Hh = 170 * Math.sin(k * Math.PI), p = G.p, w = vzSnap(Math.max(12, p.r * 1.2)); if (Hh <= 1) continue; for (let y = 0; y < Hh; y += P * 2) { const f = y / Hh, ww = vzSnap(w * (1 - f * .5) + Math.sin(t * 20 + y * .1) * 3); c.fillStyle = '#141018'; c.fillRect(vzSnap(p.x) - ww / 2 - P, vzSnap(p.y - y), ww + P * 2, P * 2); c.fillStyle = f < .3 ? '#ffe59a' : f < .7 ? '#ffb833' : '#ff4d1a'; c.fillRect(vzSnap(p.x) - ww / 2, vzSnap(p.y - y), ww, P * 2); } }
      if (A.ws === 'hurl') for (const o of A.blobs) if (!o.done) { c.fillStyle = '#ff4d1a'; for (let y = 0; y < o.z; y += P) c.fillRect(vzSnap(o.x + Math.sin(V.t * 8 + o.i + y * .1) * 3), vzSnap(o.y - y), P, P); c.drawImage(A0.blob, vzSnap(o.x) - 2 * P, vzSnap(o.y - o.z) - 2 * P, 5 * P, 5 * P); }
      if (A.ws === 'drag' && A.dp && A.wt >= .55 && A.wt < 1.65) { const p = A.dp, a = A.dragA || 0; for (let k = -4; k <= 4; k++) { const x = p.x + Math.cos(a) * p.r * .8 - Math.sin(a) * k * P * 2, y = p.y + Math.sin(a) * p.r * .5 + Math.cos(a) * k * P * 1.2 - (5 - Math.abs(k)) * P; c.fillStyle = '#141018'; c.fillRect(vzSnap(x) - P, vzSnap(y) - P, P * 3, P * 3); c.fillStyle = Math.abs(k) < 2 ? '#ffe59a' : '#ff4d1a'; c.fillRect(vzSnap(x), vzSnap(y), P, P * 2); } } }
    c.fillStyle = '#6a6370'; for (const f of V.flakes) c.fillRect(vzSnap(f.x), vzSnap(f.y), P, P); // ash falling
    for (const q of V.crumbs) { if (q.z > 2) { c.fillStyle = 'rgba(8,4,10,.4)'; c.fillRect(vzSnap(q.x), vzSnap(q.y) + P, P * 2, P); } c.fillStyle = q.col; c.fillRect(vzSnap(q.x), vzSnap(q.y - q.z), P * 2, P * 2); } // the pieces of him
    if (V.ember) { const E = V.ember; c.fillStyle = '#141018'; c.fillRect(vzSnap(E.x) - P * 2, vzSnap(E.y) - P * 2, P * 5, P * 5); c.fillStyle = '#ff4d1a'; c.fillRect(vzSnap(E.x) - P, vzSnap(E.y) - P, P * 3, P * 3); c.fillStyle = '#fff1c2'; c.fillRect(vzSnap(E.x), vzSnap(E.y), P, P); }
    c.restore();
    if (E && E.str > 0 && view) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,60,20,${.07 * E.str})`; c.fillRect(view.x, view.y, view.w, view.h); c.restore(); } // everything lit red
  }
  function vzHud(top) {
    const V = city && city.vz; if (!V) return; const c = ctx, B = V.boss;
    if (V.flash > 0) { c.fillStyle = `rgba(255,190,130,${V.flash * .35})`; c.fillRect(0, 0, W, H); }
    if (B && B.ab && !B.ab.gone && V.ph === 'fight' && !cine) { // how much of the volcano's fire he still has
      const A = B.ab, bx = 30, by = top + 200, bw = W - 60, k = A.pw; c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 10px Georgia, serif'; c.lineWidth = 3; c.strokeStyle = '#000';
      const lab = A.spent ? (A.fizz ? 'Potencia · el volcán ya no le responde' : 'Potencia · sin vida: tus golpes la apagan') : 'Potencia del volcán'; c.strokeText(lab, W / 2, by - 7); c.fillStyle = A.spent ? '#d8ccc4' : '#ffc890'; c.fillText(lab, W / 2, by - 7);
      c.fillStyle = '#141018'; c.fillRect(bx - 2, by - 2, bw + 4, 10); c.fillStyle = '#2a120a'; c.fillRect(bx, by, bw, 6);
      const segs = Math.floor(bw / 6); for (let i = 0; i < segs * k; i++) { c.fillStyle = i / segs > .75 ? '#ffe59a' : i / segs > .4 ? '#ffb833' : '#ff4d1a'; c.fillRect(bx + i * 6, by, 5, 6); }
      if (!A.spent) { c.fillStyle = '#fff1c2'; c.fillRect(bx + bw * .2 - 1, by - 3, 2, 12); }
      c.restore(); }
    if (V.card >= 0 && V.card < 3.6) { // his name, on a band of smoke and embers
      const Tt = V.card, a = Math.max(0, Math.min(1, Tt / .3, (3.6 - Tt) / .5)), cy = H * .7, bh = 116 * a;
      const g = c.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(36,10,4,.88)'); g.addColorStop(.75, 'rgba(36,10,4,.88)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, cy - bh / 2, W, bh);
      c.save(); c.globalAlpha = a; c.textAlign = 'center'; c.textBaseline = 'middle'; const lw = Math.min(1, Tt / .6) * (W * .42); c.fillStyle = '#ffb050'; c.fillRect(W / 2 - lw, cy - 42, lw * 2, 2); c.fillRect(W / 2 - lw, cy + 38, lw * 2, 2);
      for (let k = 0; k < 16; k++) { const ex = W / 2 + (vzHx(k, 3) - .5) * W * .8, ey = cy + 40 - ((Tt * (20 + vzHx(k, 5) * 30) + vzHx(k, 7) * 80) % 90); c.fillStyle = k % 2 ? '#ffb833' : '#ff4d1a'; c.fillRect(ex, ey, 3, 3); }
      c.font = 'bold 12px Georgia, serif'; c.fillStyle = '#f0b880'; c.fillText('·  DIOS DEL VOLCÁN  ·', W / 2, cy - 28);
      let fs = 46; c.font = `bold ${fs}px Georgia, serif`; const txt = 'ARDÁN', tw = c.measureText(txt).width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); c.font = `bold ${fs}px Georgia, serif`; }
      const tg = c.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); tg.addColorStop(0, '#fff6c8'); tg.addColorStop(.5, '#ff9a30'); tg.addColorStop(1, '#8a2a0c'); c.lineWidth = 5; c.strokeStyle = '#000'; c.strokeText(txt, W / 2, cy + 4); c.fillStyle = tg; c.fillText(txt, W / 2, cy + 4);
      c.font = 'italic 13px Georgia, serif'; c.fillStyle = '#f0dcc8'; c.fillText('Arde mientras el volcán le responda', W / 2, cy + 50); c.restore(); }
  }
  function vzFocus() { const V = city && city.vz, d = dragon; if (V && V.ph === 'erupt0') return { x: d.x * .6 + VZ_CX * .4, y: d.y * .55 + 10 * TILE * .45 }; if (!V || V.ph !== 'fight') return null; const B = V.boss; if (!B || B.state === 'dead') return null; return { x: d.x * .55 + B.x * .45, y: Math.max(B.y + 60, (d.y + B.y) / 2 + 20) }; } // low enough that his head stays clear of the bars at the top
  function vzLight() { const V = city && city.vz; if (!V) return 'rgba(0,0,0,0)'; return V.ph === 'walk' || V.ph === 'won' ? 'rgba(20,10,30,0.12)' : V.er ? 'rgba(50,6,0,0.14)' : 'rgba(40,10,10,0.14)'; }
  function vzSnd(kind, vol) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination, vv = vol === undefined ? 1 : vol; if (vv < .03) return;
      const tone = (type, f0, f1, dur, v, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, v * vv), t + dl + Math.min(.02, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, v, f0, f1, dl) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = v * vv; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'rumble') { noise(2.2, .5, 160, 40); tone('sine', 42, 30, 2, .3); }
      else if (kind === 'boom') { noise(2, 1, 1400, 50); tone('sine', 60, 22, 1.6, .7); noise(.4, .6, 3200, 500); tone('square', 50, 30, .5, .08); }
      else if (kind === 'thud') { noise(.4, .6, 700, 80); tone('sine', 90, 40, .3, .4); }
      else if (kind === 'splat') { noise(.25, .35, 1400, 200); tone('sine', 200, 90, .15, .1); }
      else if (kind === 'hiss') noise(1.4, .25, 6000, 2500);
      else if (kind === 'crack') { noise(.15, .4, 5000, 800); tone('square', 150, 60, .08, .08); }
      else if (kind === 'glug') { tone('sine', 140, 260, .12, .25); tone('sine', 110, 200, .14, .2, .15); }
      else if (kind === 'whoosh') noise(.35, .3, 2400, 400);
      else if (kind === 'flare') { for (const [f, d] of [[220, 0], [330, .08], [440, .16]]) tone('sine', f, f * 1.5, .8, .1, d); noise(.5, .1, 3000, 1000); }
      else if (kind === 'splash') { noise(1, .7, 1800, 150); tone('sine', 80, 30, .8, .4); }
      else if (kind === 'surge') noise(1.1, .35, 900, 200);
      else if (kind === 'fizz') noise(1.6, .3, 4000, 1500);
      else if (kind === 'cough') { noise(.5, .4, 500, 90); noise(.4, .3, 400, 80, .55); }
    } catch (e) { }
  }

  registerMap({ id: 'v2volcan', challenge: true, hidden: true, name: 'El Volcán', label: '🌋 El Volcán', ico: '🌋', boss: 'Ardán, Dios del Volcán', region: 'Viajes 2.0', level: 26, xp: 800, wave: 15,
    grid: () => VZ_GRID, paint: m => vzPaint(m), fights: [], citizens: 0, start: { x: 14, y: 50.5 }, testStart: { x: 14, y: 36.5 }, greeting: ' ', bg: '#0c0a0e',
    light: () => vzLight(), onEnter: () => vzEnter(), update: dt => vzUpdate(dt), drawGround: t => vzGround(t), drawWorld: t => vzWorld(t), drawHud: top => vzHud(top), focus: () => vzFocus(),
    wide: () => !!(city && city.vz && city.vz.ph !== 'walk' && city.vz.ph !== 'won'), zoomW: () => city && city.vz && city.vz.ph === 'fight' ? .6 : .42, minCamY: -12 });
