  // ===== Viajes 2.0 · El Expreso Real (prefijo tn): un tren muy viejo que cruza el reino de noche sin detenerse nunca, visto de lado como las casas de Valdoria (el techo arriba, el costado abajo).
  // Se camina por los techos y se baja por las escaleras de entre vagones a sus pasillos; dentro, el costado se vuelve casi transparente (se adivinan sus ventanas) y solo alumbran lámparas de aceite.
  // Ambiente de suspenso: luna entre nubes, niebla, relámpagos lejanos, ventanas que parpadean y siluetas que no están cuando entras. Sin enemigos por ahora. =====
  const TN_C = 150, TN_R = 24, TN_SPD = 470; // columns, rows, and how fast the land runs past (px/s)
  // rows: the roofs are walked on rows 7-9, the corridors inside on rows 11-13; between the cars a ladder joins both (rows 7-13)
  const TN_CARS = [
    { k: 'obs', x0: 4, x1: 28, name: 'COCHE MIRADOR' },
    { k: 'dine', x0: 30, x1: 54, name: 'COCHE RESTAURANTE' },
    { k: 'salon', x0: 56, x1: 80, name: 'COCHE SALÓN' },
    { k: 'sleep', x0: 82, x1: 106, name: 'COCHE CAMA' }
  ];
  const TN_TENDER = { x0: 108, x1: 117 }, TN_CAB = { x0: 119, x1: 126 }, TN_LOCO_END = 146;
  const TN_PIECES = TN_CARS.map(c => ({ a: c.x0, b: c.x1, k: c.k })).concat([{ a: TN_CAB.x0, b: TN_CAB.x1, k: 'cab' }]); // the parts whose side opens when you are inside
  const TN_GAPS = [[28, 30, 1], [54, 56, 1], [80, 82, 1], [106, 108, 1], [117, 119, 0]]; // [from, to, with bellows]
  const TN_FURN = [[8, 11], [12, 11], [16, 11], [20, 11], [24, 11], // armchairs of the observation car
    [32, 11], [33, 11], [34, 11], [37, 11], [38, 11], [39, 11], [42, 11], [43, 11], [44, 11], [47, 11], [48, 11], [49, 11], // the dining tables with their chairs
    [59, 11], [60, 11], [65, 11], [66, 11], [70, 11], [71, 11], [75, 11], [76, 11], [77, 11], [78, 11], // piano, sofas and the bar
    [90, 11], [100, 11], // trunks in the sleeping car
    [125, 11], // the boiler's back in the cab
    [130, 8], [134, 8], [141, 8]]; // sand dome, steam dome and chimney on top of the boiler
  const TN_GRID = (() => {
    const g = []; for (let y = 0; y < TN_R; y++) g.push(new Array(TN_C).fill('#'));
    const open = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = '.'; };
    for (const c of TN_CARS) { open(c.x0, c.x1 - 1, 7, 9); open(c.x0, c.x1 - 1, 11, 13); }
    for (const [a, b] of TN_GAPS) open(a, b - 1, 7, 13);
    open(1, 3, 11, 13); open(3, 3, 7, 10); // the back balcony and its ladder up to the roof
    open(TN_TENDER.x0, TN_TENDER.x1 - 1, 7, 9); // on the coal
    open(TN_CAB.x0, TN_CAB.x1 - 1, 7, 9); open(TN_CAB.x0, TN_CAB.x1 - 1, 11, 13); open(TN_CAB.x1, TN_LOCO_END - 1, 7, 9); // the cab, and along the top of the boiler
    for (const [x, y] of TN_FURN) g[y][x] = 'T';
    return g.map(r => r.join(''));
  })();
  const TN_RAIL = 15.42; // the top of the rails (tiles)
  const TN_WHEELS = (() => { // [x, y, radius] in tiles, and what kind
    const w = [];
    for (const c of TN_CARS) for (const b of [c.x0 + 3.2, c.x1 - 3.2]) for (const s of [-.8, .8]) w.push({ x: b + s, y: TN_RAIL - .44, r: .44, k: 'car' });
    for (const x of [110, 112.5, 115]) w.push({ x, y: TN_RAIL - .44, r: .44, k: 'car' });
    w.push({ x: 124.3, y: TN_RAIL - .5, r: .5, k: 'car' });
    for (const x of [129.2, 132, 134.8]) w.push({ x, y: TN_RAIL - .95, r: .95, k: 'drive' });
    for (const x of [140.4, 142.4]) w.push({ x, y: TN_RAIL - .45, r: .45, k: 'car' });
    return w;
  })();
  const tnWins = c => { const out = [], st = c.k === 'obs' ? 1.8 : 1.6; for (let x = c.x0 + 1.9; x <= c.x1 - 1.8; x += st) out.push(x); return out; }; // window centres along a car
  const tnLit = (c, i) => (i * 7 + c.x0) % 5 !== 2 && (i * 7 + c.x0) % 5 !== 4; // which windows have a lamp lit behind them
  const TN_GHOSTS = [[2, 4], [3, 9]]; // [car, window]: a figure stands in that window... and is not there when you go in
  function tnRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  function tnArchWin(g, cx, y0, y1, hw) { g.beginPath(); g.moveTo(cx - hw, y1); g.lineTo(cx - hw, y0 + hw * .7); g.quadraticCurveTo(cx - hw, y0, cx, y0); g.quadraticCurveTo(cx + hw, y0, cx + hw, y0 + hw * .7); g.lineTo(cx + hw, y1); g.closePath(); }
  const TN_BRASS = '#8f7646', TN_WOOD = '#3a1612', TN_IRON = '#15161a', TN_RED = '#6a2a22';
  function tnPlanks(g, x0, y0, w, h, seed) { // old varnished boards: seams, worn spots, water and rust running down, grime at the bottom
    g.fillStyle = 'rgba(0,0,0,.28)'; for (let x = x0 + 5; x < x0 + w; x += 6) g.fillRect(x, y0, 1, h);
    for (let k = 0; k < w / 9; k++) { const x = x0 + hash(k, seed) * w, y = y0 + hash(seed, k) * h; g.fillStyle = hash(k + 3, seed) > .5 ? 'rgba(120,80,50,.16)' : 'rgba(0,0,0,.2)'; g.fillRect(x, y, 2 + hash(k, 2) * 8, 1 + hash(2, k) * 3); }
    for (let k = 0; k < w / 40; k++) { const x = x0 + hash(k, seed + 5) * w, y = y0 + hash(seed + 5, k) * h * .5, l = 10 + hash(k, 9) * h * .5; const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(110,62,30,.35)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 2, l); }
    const gr = g.createLinearGradient(0, y0 + h * .55, 0, y0 + h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = gr; g.fillRect(x0, y0 + h * .55, w, h * .45);
  }

  // ---------- the outside of the train, painted once ----------
  function tnRoof(g, x0, x1, y0, y1, seed) { // a worn tin roof seen from above, the moon on its top; patches and rust
    const T = TILE, gr = g.createLinearGradient(0, y0 * T, 0, y1 * T);
    gr.addColorStop(0, '#0e0e12'); gr.addColorStop(.35, '#3a3c48'); gr.addColorStop(.55, '#26272e'); gr.addColorStop(1, '#0a0a0d');
    g.fillStyle = gr; tnRR(g, x0 * T, y0 * T, (x1 - x0) * T, (y1 - y0) * T, 12); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let x = x0 + .4; x < x1 - .2; x += .8) { g.beginPath(); g.moveTo(x * T, (y0 + .15) * T); g.lineTo(x * T, (y1 - .1) * T); g.stroke(); }
    for (let k = 0; k < (x1 - x0) * .6; k++) { const x = (x0 + .5 + hash(k, seed) * (x1 - x0 - 1)) * T, y = (y0 + .3 + hash(seed, k) * (y1 - y0 - .6)) * T, w = 10 + hash(k, seed + 1) * 26, h = 6 + hash(seed + 1, k) * 14; g.fillStyle = hash(k, seed + 2) > .55 ? 'rgba(90,50,30,.35)' : 'rgba(70,74,86,.25)'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + h, w, 1); }
  }
  function tnWinOut(g, cx, y0, y1, hw, lit, ghost) { // an old window from outside: a lamp behind dirty glass, or dark with the moon in it
    g.fillStyle = '#0c0706'; tnArchWin(g, cx, y0 - 2, y1 + 2, hw + 2); g.fill();
    const gl = g.createLinearGradient(0, y0, 0, y1); if (lit) { gl.addColorStop(0, '#c89048'); gl.addColorStop(1, '#5a2e14'); } else { gl.addColorStop(0, '#1c2232'); gl.addColorStop(1, '#0a0c14'); } g.fillStyle = gl; tnArchWin(g, cx, y0, y1, hw); g.fill();
    if (lit) { g.fillStyle = '#3a1416'; g.beginPath(); g.moveTo(cx - hw, y0 + 4); g.quadraticCurveTo(cx - hw * .3, y0 + 6, cx - hw * .5, y1 - 6); g.lineTo(cx - hw * .7, y1 - 2); g.lineTo(cx - hw, y1); g.fill(); g.beginPath(); g.moveTo(cx + hw, y0 + 4); g.quadraticCurveTo(cx + hw * .3, y0 + 6, cx + hw * .5, y1 - 4); g.lineTo(cx + hw * .75, y1 - 8); g.lineTo(cx + hw, y1); g.fill(); }
    if (ghost) { g.fillStyle = '#100808'; g.beginPath(); g.arc(cx, y1 - 22, 5.5, 0, 6.3); g.fill(); g.fillRect(cx - 9, y1 - 30, 18, 3); g.fillRect(cx - 5.5, y1 - 36, 11, 7); g.beginPath(); g.moveTo(cx - 11, y1); g.quadraticCurveTo(cx - 10, y1 - 15, cx, y1 - 16); g.quadraticCurveTo(cx + 10, y1 - 15, cx + 11, y1); g.fill(); } // a man in a hat, standing still
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 8; k++) g.fillRect(cx - hw + hash(k, cx) * hw * 2, y0 + hash(cx, k) * (y1 - y0), 2, 2); // dirt
    g.strokeStyle = lit ? 'rgba(255,230,190,.18)' : 'rgba(200,215,255,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - hw * .4, y1 - 3); g.lineTo(cx + hw * .3, y0 + 6); g.stroke();
    g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; tnArchWin(g, cx, y0, y1, hw); g.stroke(); g.fillStyle = '#1a0e0a'; g.fillRect(cx - .5, y0 + 2, 1, y1 - y0 - 2); g.fillRect(cx - hw, (y0 + y1) / 2 + 2, hw * 2, 1);
  }
  function tnCarOut(g, c, ci) {
    const T = TILE, X0 = c.x0 * T, X1 = c.x1 * T, W = X1 - X0, Y = v => v * T;
    if (c.k === 'obs') tnRoof(g, 1.3, c.x1, 6.6, 10.05, ci + 3); else tnRoof(g, c.x0, c.x1, 6.6, 10.05, ci + 3);
    { const a = (c.k === 'obs' ? 5 : c.x0 + 1.2) * T, b = X1 - 1.2 * T; // the clerestory: a raised strip with little dim panes, and the chimneys of the oil lamps
      const gr = g.createLinearGradient(0, Y(7.4), 0, Y(8.6)); gr.addColorStop(0, '#4a4c58'); gr.addColorStop(1, '#22232a'); g.fillStyle = gr; tnRR(g, a, Y(7.4), b - a, Y(1.2), 5); g.fill();
      g.fillStyle = '#141418'; g.fillRect(a + 4, Y(8.5), b - a - 8, Y(.3));
      for (let x = a + 10; x < b - 10; x += 22) { g.fillStyle = hash(x, ci) > .4 ? '#6a4a24' : '#1c1e26'; g.fillRect(x, Y(8.56), 12, 5); }
      for (let x = a + 40; x < b - 20; x += 3 * T) { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x + 3, Y(8.0) + 4, 7, 3, 0, 0, 6.3); g.fill(); g.fillStyle = '#2a2a30'; g.fillRect(x - 4, Y(7.6), 8, Y(.42)); g.fillStyle = '#3e4048'; g.beginPath(); g.moveTo(x - 8, Y(7.6)); g.lineTo(x, Y(7.35)); g.lineTo(x + 8, Y(7.6)); g.fill(); } }
    g.fillStyle = TN_BRASS; g.fillRect(X0, Y(9.98), W, 2);
    // the side: dark old wood, a letterboard with a faded name, small arched windows, panels, a crest
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(14.15)); gr.addColorStop(0, '#46201a'); gr.addColorStop(1, '#22100c'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(4.1)); tnPlanks(g, X0, Y(10.55), W, Y(3.55), ci * 11 + 1); }
    g.fillStyle = '#1a0c08'; g.fillRect(X0, Y(10.08), W, Y(.42)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(10.1), W, 1); g.fillRect(X0, Y(10.48), W, 1);
    g.save(); g.globalAlpha = .62; g.fillStyle = '#c0a060'; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '3px'; } catch (e) { } g.fillText(c.name, X0 + W / 2, Y(10.3)); g.restore();
    tnWins(c).forEach((wx, i) => tnWinOut(g, wx * T, Y(10.75), Y(c.k === 'obs' ? 12.25 : 12.0), (c.k === 'obs' ? .6 : .48) * T, tnLit(c, i), TN_GHOSTS.some(([a, b]) => a === ci && b === i) && tnLit(c, i)));
    g.strokeStyle = 'rgba(143,118,70,.55)'; g.lineWidth = 1; for (const wx of tnWins(c)) g.strokeRect((wx - .7) * T + 3, Y(12.45), 1.4 * T - 6, Y(1.3));
    { const cx = X0 + W / 2, cy = Y(13.1); g.fillStyle = '#1a0c08'; g.beginPath(); g.arc(cx, cy, 11, 0, 6.3); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 10, 0, 6.3); g.stroke(); g.fillStyle = TN_BRASS; g.beginPath(); g.moveTo(cx - 6, cy + 3); g.lineTo(cx - 6, cy - 3); g.lineTo(cx - 3, cy); g.lineTo(cx, cy - 5); g.lineTo(cx + 3, cy); g.lineTo(cx + 6, cy - 3); g.lineTo(cx + 6, cy + 3); g.fill(); g.fillStyle = '#c8c4b8'; g.font = 'bold 7px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Nº ' + (13 - ci), cx, cy + 17); } // the crest: a crown, and the car's number
    for (const dx of [c.x0 + .15, c.x1 - .95]) { if (c.k === 'obs' && dx < c.x0 + 1) continue; const px = dx * T; // doors at the ends, with steps
      g.fillStyle = '#2a120c'; g.fillRect(px, Y(10.55), Y(.8), Y(3.55)); g.strokeStyle = TN_BRASS; g.lineWidth = 1; g.strokeRect(px + 1, Y(10.6), Y(.8) - 2, Y(3.45));
      g.fillStyle = '#141820'; g.fillRect(px + 5, Y(10.8), Y(.8) - 10, Y(.75)); g.fillStyle = TN_BRASS; g.fillRect(px + Y(.6), Y(12.4), 3, 5);
      g.fillStyle = '#2e2e34'; g.fillRect(px + 2, Y(14.2), Y(.8) - 4, 3); g.fillRect(px + 2, Y(14.48), Y(.8) - 4, 3); }
    g.fillStyle = TN_BRASS; g.fillRect(X0, Y(14.08), W, 1.5);
    g.fillStyle = '#0a0a0c'; g.fillRect(X0 + 6, Y(14.13), W - 12, Y(.32)); // underframe and truss rods
    g.strokeStyle = '#22201e'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0 + 5 * T, Y(14.4)); g.lineTo(X0 + 8 * T, Y(14.8)); g.lineTo(X1 - 8 * T, Y(14.8)); g.lineTo(X1 - 5 * T, Y(14.4)); g.stroke();
    for (const b of [c.x0 + 3.2, c.x1 - 3.2]) { const px = b * T; g.fillStyle = '#141416'; g.fillRect(px - 1.5 * T, Y(14.38), 3 * T, Y(.45)); g.fillStyle = '#3a2418'; g.fillRect(px - 10, Y(14.4), 20, 6); g.strokeStyle = '#2a2a2e'; g.lineWidth = 1.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px - 12 + k, Y(14.62) + k * 2); g.quadraticCurveTo(px, Y(14.75) + k * 2, px + 12 - k, Y(14.62) + k * 2); g.stroke(); } }
    if (c.k === 'obs') { // the back balcony: a canopy, an iron railing with scrolls, a red lantern, the ladder up to the roof
      const a = 1.4 * T, b = X0; g.fillStyle = '#2a1a10'; g.fillRect(a, Y(13.95), b - a, Y(.3)); g.fillStyle = '#1a100a'; g.fillRect(a, Y(14.22), b - a, 3);
      g.fillStyle = '#2a120c'; g.fillRect(a, Y(10.05), 4, Y(3.9)); g.fillStyle = TN_BRASS; g.fillRect(a + 1, Y(10.05), 2, Y(3.9));
      g.strokeStyle = '#08080a'; g.lineWidth = 1.5; for (let x = a + 6; x < b - 4; x += 11) { g.beginPath(); g.arc(x + 5, Y(13.2), 4.5, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x, Y(12.45)); g.lineTo(x, Y(13.95)); g.stroke(); }
      g.fillStyle = '#6a5a3a'; g.fillRect(a, Y(12.38), b - a, 3); g.fillRect(a, Y(13.85), b - a, 2);
      g.fillStyle = '#2a1a14'; g.fillRect(a - 5, Y(11.4), 10, 13); g.fillStyle = '#b02a20'; g.fillRect(a - 3, Y(11.4) + 3, 6, 7); // the tail lantern
      g.strokeStyle = '#4a3a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(3.2 * T, Y(7.0)); g.lineTo(3.2 * T, Y(13.95)); g.moveTo(3.85 * T, Y(7.0)); g.lineTo(3.85 * T, Y(13.95)); g.stroke(); g.lineWidth = 1.5; for (let y = Y(7.2); y < Y(13.9); y += 8) { g.beginPath(); g.moveTo(3.2 * T, y); g.lineTo(3.85 * T, y); g.stroke(); }
    }
  }
  function tnGapOut(g, a, b, bel) { // between two cars: bellows, a floor plate, a rusty ladder up to the roofs, a plate across at the top, the coupling
    const T = TILE, A = a * T, B = b * T, Y = v => v * T;
    if (bel) { g.fillStyle = '#100e0c'; g.fillRect(A, Y(10.3), B - A, Y(3.65)); g.fillStyle = 'rgba(255,255,255,.05)'; for (let x = A + 2; x < B; x += 5) g.fillRect(x, Y(10.3), 1.5, Y(3.65)); }
    g.fillStyle = '#26262a'; g.fillRect(A - 2, Y(13.95), B - A + 4, Y(.3)); g.fillStyle = 'rgba(255,255,255,.07)'; for (let x = A; x < B; x += 6) g.fillRect(x, Y(13.98), 3, 2);
    g.fillStyle = '#2e2e34'; g.fillRect(A - 3, Y(7.2), B - A + 6, Y(2.4)); g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = A; x < B; x += 7) g.fillRect(x, Y(7.2), 1, Y(2.4)); g.fillStyle = 'rgba(110,62,30,.3)'; g.fillRect(A + 6, Y(7.6), 14, 9); g.fillStyle = '#141418'; g.fillRect(A - 3, Y(9.55), B - A + 6, 3);
    g.strokeStyle = '#4a3a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(A + 8, Y(9.6)); g.lineTo(A + 8, Y(13.95)); g.moveTo(B - 8, Y(9.6)); g.lineTo(B - 8, Y(13.95)); g.stroke(); g.lineWidth = 1.5; for (let y = Y(9.85); y < Y(13.9); y += 8) { g.beginPath(); g.moveTo(A + 8, y); g.lineTo(B - 8, y); g.stroke(); }
    g.fillStyle = '#121214'; g.fillRect(A - 4, Y(14.35), B - A + 8, 5); for (const x of [A - 3, B + 3]) { g.fillStyle = '#1e1e22'; g.beginPath(); g.arc(x, Y(14.3), 5, 0, 6.3); g.fill(); g.fillStyle = '#3a3a40'; g.beginPath(); g.arc(x, Y(14.3), 2.5, 0, 6.3); g.fill(); }
  }
  function tnTenderOut(g) {
    const T = TILE, X0 = TN_TENDER.x0 * T, X1 = TN_TENDER.x1 * T, W = X1 - X0, Y = v => v * T;
    g.fillStyle = '#08080a'; tnRR(g, X0, Y(6.7), W, Y(3.35), 8); g.fill(); g.fillStyle = '#18191e'; tnRR(g, X0 + 4, Y(6.8), W - 8, Y(3.15), 6); g.fill();
    for (let k = 0; k < 240; k++) { const x = X0 + 8 + hash(k, 3) * (W - 16) * .85, y = Y(6.95) + hash(3, k) * Y(2.85), s = 3 + hash(k, 9) * 5; g.fillStyle = hash(k, 7) > .75 ? '#34363e' : '#0c0d10'; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s * .6); g.lineTo(x - s * .8, y); g.fill(); } // the coal
    { const hx = X1 - 1.1 * T, hy = Y(8.3); g.fillStyle = '#26272e'; g.beginPath(); g.ellipse(hx, hy, 12, 8, 0, 0, 6.3); g.fill(); g.fillStyle = '#3e4048'; g.beginPath(); g.ellipse(hx, hy - 1, 9, 5.5, 0, 0, 6.3); g.fill(); } // the water hatch
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(14.15)); gr.addColorStop(0, '#1c1e24'); gr.addColorStop(1, '#0a0a0c'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(4.1)); }
    g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = X0 + 10; x < X1 - 6; x += 12) for (const y of [10.2, 14.0]) { g.beginPath(); g.arc(x, Y(y), 1.5, 0, 6.3); g.fill(); } // rivets
    for (let k = 0; k < 6; k++) { const x = X0 + hash(k, 21) * W, y = Y(10.4), l = Y(1 + hash(21, k) * 2); const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(110,62,30,.4)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 3, l); }
    g.strokeStyle = TN_RED; g.lineWidth = 2; g.strokeRect(X0 + 8, Y(10.4), W - 16, Y(3.4));
    g.save(); g.globalAlpha = .55; g.fillStyle = '#c0a060'; g.font = 'bold 11px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '4px'; } catch (e) { } g.fillText('EXPRESO REAL', X0 + W / 2, Y(11.9)); g.font = 'italic 8px Georgia, serif'; try { g.letterSpacing = '2px'; } catch (e) { } g.fillText('de Valdoria · 1847', X0 + W / 2, Y(12.5)); g.restore();
    g.fillStyle = '#0a0a0c'; g.fillRect(X0 + 4, Y(14.15), W - 8, Y(.35)); g.fillStyle = '#141416'; g.fillRect(X0 + 1.2 * T, Y(14.4), W - 2.4 * T, Y(.4));
  }
  function tnLocoOut(g) {
    const T = TILE, Y = v => v * T, cab0 = TN_CAB.x0 * T, cab1 = TN_CAB.x1 * T, b0 = cab1, b1 = 143 * T, sb1 = 145.8 * T;
    // the cab: old wood with a curved roof
    { const gr = g.createLinearGradient(0, Y(6.5), 0, Y(10)); gr.addColorStop(0, '#120c08'); gr.addColorStop(.4, '#4a3428'); gr.addColorStop(1, '#100a06'); g.fillStyle = gr; tnRR(g, cab0 - 8, Y(6.5), cab1 - cab0 + 14, Y(3.5), 10); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let x = cab0; x < cab1; x += 8) { g.beginPath(); g.moveTo(x, Y(6.7)); g.lineTo(x, Y(9.9)); g.stroke(); } }
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(14.15)); gr.addColorStop(0, '#4a2a18'); gr.addColorStop(1, '#1e1008'); g.fillStyle = gr; g.fillRect(cab0, Y(10), cab1 - cab0, Y(4.15)); tnPlanks(g, cab0, Y(10), cab1 - cab0, Y(4.15), 77); }
    g.fillStyle = '#0a0604'; tnArchWin(g, 121.6 * T, Y(10.35), Y(12), .95 * T); g.fill(); { const gl = g.createLinearGradient(0, Y(10.4), 0, Y(12)); gl.addColorStop(0, '#d89040'); gl.addColorStop(1, '#7a2a10'); g.fillStyle = gl; tnArchWin(g, 121.6 * T, Y(10.42), Y(11.95), .88 * T); g.fill(); } // the firelight inside
    g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; tnArchWin(g, 121.6 * T, Y(10.42), Y(11.95), .88 * T); g.stroke();
    g.fillStyle = '#7a6438'; tnRR(g, 123.4 * T, Y(12.7), Y(1.3), Y(.5), 3); g.fill(); g.fillStyle = '#1a1208'; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1847', 124.05 * T, Y(12.95));
    // the boiler: from above a long round top, from the side a dark cylinder with tarnished bands
    { const gr = g.createLinearGradient(0, Y(7), 0, Y(10.05)); gr.addColorStop(0, '#0c0d10'); gr.addColorStop(.42, '#3e424e'); gr.addColorStop(.7, '#1c1e24'); gr.addColorStop(1, '#0a0b0d'); g.fillStyle = gr; g.fillRect(b0, Y(7), b1 - b0, Y(3.05)); }
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(13.25)); gr.addColorStop(0, '#2c3038'); gr.addColorStop(.25, '#15171b'); gr.addColorStop(1, '#08090a'); g.fillStyle = gr; g.fillRect(b0, Y(10), b1 - b0, Y(3.25)); }
    for (let x = 127.5; x < 143; x += 3) { g.fillStyle = '#6a5838'; g.fillRect(x * T, Y(7), 3, Y(6.25)); g.fillStyle = 'rgba(200,210,240,.25)'; g.fillRect(x * T, Y(8.1), 3, Y(.4)); }
    for (let k = 0; k < 10; k++) { const x = b0 + hash(k, 31) * (b1 - b0), gr = g.createLinearGradient(0, Y(10.3), 0, Y(12.8)); gr.addColorStop(0, 'rgba(110,62,30,.3)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, Y(10.3), 3, Y(2.5)); } // rust
    g.fillStyle = '#8a7a5a'; g.fillRect(b0, Y(11.6), b1 - b0, 2); // the handrail
    { const gr = g.createLinearGradient(0, Y(7), 0, Y(13.25)); gr.addColorStop(0, '#08090a'); gr.addColorStop(.5, '#1a1c22'); gr.addColorStop(1, '#050506'); g.fillStyle = gr; g.fillRect(b1, Y(7), sb1 - b1, Y(6.25)); } // the smokebox
    g.fillStyle = '#22242a'; g.fillRect(sb1 - 6, Y(7.1), 6, Y(6.1));
    g.fillStyle = '#3a1410'; g.fillRect(b0, Y(13.25), sb1 - b0, Y(.15)); g.fillStyle = TN_RED; g.fillRect(b0, Y(13.25), sb1 - b0, 2);
    g.fillStyle = '#2a0e0a'; g.fillRect(b0 + 4, Y(13.4), sb1 - b0 - 8, Y(.8)); // the frames
    for (const x of [129.2, 132, 134.8]) { const cy = Y(TN_RAIL - .95); g.fillStyle = '#3a1410'; g.beginPath(); g.arc(x * T, cy, 1.08 * T, Math.PI, 0); g.lineTo(x * T + 1.08 * T, Y(13.4)); g.lineTo(x * T - 1.08 * T, Y(13.4)); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 1; g.beginPath(); g.arc(x * T, cy, 1.08 * T, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); } // splashers over the drivers
    g.fillStyle = '#121316'; tnRR(g, 136.6 * T, Y(13.45), 2.2 * T, Y(1.1), 6); g.fill(); g.fillStyle = TN_BRASS; g.fillRect(136.6 * T, Y(13.5), 4, Y(1)); g.fillRect(138.8 * T - 4, Y(13.5), 4, Y(1)); // the cylinder
    // domes, bell and the tall old chimney, rising above the boiler
    const dome = (x, w, h, col, hi) => { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x * T + 3, Y(8.6), w * T, 6, 0, 0, 6.3); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo((x - w) * T, Y(8.65)); g.quadraticCurveTo((x - w) * T, Y(8.65 - h), x * T, Y(8.65 - h)); g.quadraticCurveTo((x + w) * T, Y(8.65 - h), (x + w) * T, Y(8.65)); g.fill(); g.fillStyle = hi; g.beginPath(); g.ellipse((x - w * .3) * T, Y(8.65 - h * .7), w * T * .25, h * T * .2, 0, 0, 6.3); g.fill(); };
    dome(130.5, .55, 1.0, '#16171c', 'rgba(200,210,240,.2)'); dome(134.5, .6, 1.3, '#6a5634', 'rgba(220,225,255,.35)');
    { const bx = 132.5 * T, by = Y(7.5); g.strokeStyle = '#3a3020'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx - 8, by + 8); g.lineTo(bx - 6, by - 6); g.lineTo(bx + 6, by - 6); g.lineTo(bx + 8, by + 8); g.stroke(); g.fillStyle = '#7a6438'; g.beginPath(); g.moveTo(bx - 5, by + 2); g.quadraticCurveTo(bx - 5, by - 5, bx, by - 5); g.quadraticCurveTo(bx + 5, by - 5, bx + 5, by + 2); g.lineTo(bx + 6.5, by + 4); g.lineTo(bx - 6.5, by + 4); g.fill(); } // the bell
    { const cx = 141.5 * T; g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(cx + 3, Y(8.6), 16, 6, 0, 0, 6.3); g.fill(); g.fillStyle = '#0c0d10'; // a tall balloon chimney, like the oldest engines
      g.beginPath(); g.moveTo(cx - 12, Y(8.7)); g.lineTo(cx - 7, Y(8.1)); g.lineTo(cx - 7, Y(6.2)); g.quadraticCurveTo(cx - 22, Y(5.6), cx - 20, Y(4.9)); g.lineTo(cx + 20, Y(4.9)); g.quadraticCurveTo(cx + 22, Y(5.6), cx + 7, Y(6.2)); g.lineTo(cx + 7, Y(8.1)); g.lineTo(cx + 12, Y(8.7)); g.fill();
      g.fillStyle = '#26282e'; g.fillRect(cx - 21, Y(4.82), 42, 5); g.fillStyle = 'rgba(200,210,240,.15)'; g.fillRect(cx - 4, Y(6.3), 3, Y(1.8)); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * 7, Y(4.95)); g.lineTo(cx + k * 3, Y(6.1)); g.stroke(); } }
    { const lx = 144.6 * T, ly = Y(7.2); g.fillStyle = '#0c0d10'; g.fillRect(lx - 5, ly + 18, 10, 8); g.fillStyle = '#2a2420'; tnRR(g, lx - 13, ly - 4, 24, 22, 3); g.fill(); g.fillStyle = '#3a3028'; g.beginPath(); g.moveTo(lx - 14, ly - 4); g.lineTo(lx - 1, ly - 12); g.lineTo(lx + 12, ly - 4); g.fill(); g.fillStyle = '#ffe6a0'; g.fillRect(lx + 8, ly, 4, 14); g.fillStyle = '#6a5838'; g.fillRect(lx - 13, ly - 4, 24, 2); } // the box headlamp
    g.fillStyle = TN_RED; g.fillRect(145.4 * T, Y(13.45), 1.8 * T, Y(.75));
    for (const y of [13.65, 14.0]) { g.fillStyle = '#1e1e24'; g.fillRect(147.2 * T, Y(y) - 2, 8, 4); g.fillStyle = '#3a3a42'; g.beginPath(); g.ellipse(147.2 * T + 9, Y(y), 2.5, 5, 0, 0, 6.3); g.fill(); } // buffers
    g.fillStyle = '#2a1a10'; g.beginPath(); g.moveTo(145.6 * T, Y(14.2)); g.lineTo(147.2 * T, Y(14.2)); g.lineTo(148.8 * T, Y(TN_RAIL)); g.lineTo(145.6 * T, Y(TN_RAIL)); g.fill(); // the cowcatcher, of old wooden slats
    g.strokeStyle = '#120a06'; g.lineWidth = 2; for (let k = 0; k < 7; k++) { const x = 145.8 * T + k * 8; g.beginPath(); g.moveTo(x, Y(14.25)); g.lineTo(x + 8 + k * 4, Y(TN_RAIL) - 1); g.stroke(); }
    g.fillStyle = '#0a0a0c'; g.fillRect(cab0 + 4, Y(14.15), cab1 - cab0 - 8, Y(.35));
    g.fillStyle = '#7a6438'; g.fillRect(126.4 * T, Y(6.4), 4, Y(.8)); g.beginPath(); g.ellipse(126.4 * T + 2, Y(6.35), 4, 2, 0, 0, 6.3); g.fill(); // the whistle
  }

  // ---------- the inside of the cars (shown when you walk in), painted once; the windows are holes that show the night running past ----------
  function tnCarIn(g, c) {
    const T = TILE, X0 = c.x0 * T, X1 = c.x1 * T, W = X1 - X0, Y = v => v * T, cab = c.k === 'cab';
    g.fillStyle = '#100c0c'; g.fillRect(X0, Y(6.6), W, Y(.35)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(6.93), W, 1.5);
    { const gr = g.createLinearGradient(0, Y(6.95), 0, Y(7.3)); gr.addColorStop(0, cab ? '#1e1e22' : '#4a4234'); gr.addColorStop(1, cab ? '#141416' : '#2e281e'); g.fillStyle = gr; g.fillRect(X0, Y(6.95), W, Y(.35)); }
    { const gr = g.createLinearGradient(0, Y(7.3), 0, Y(11)); if (cab) { gr.addColorStop(0, '#2a2018'); gr.addColorStop(1, '#140e0a'); } else if (c.k === 'sleep') { gr.addColorStop(0, '#3e2416'); gr.addColorStop(1, '#22120a'); } else { gr.addColorStop(0, '#3a1a12'); gr.addColorStop(1, '#1e0c08'); } g.fillStyle = gr; g.fillRect(X0, Y(7.3), W, Y(3.7)); tnPlanks(g, X0, Y(7.3), W, Y(3.7), c.x0 + 40); }
    const bar = c.k === 'salon' ? [74.5, 79.5] : null, wins = cab ? [121.8] : c.k === 'sleep' ? [] : tnWins(c).filter(x => !bar || x < bar[0] || x > bar[1]);
    const wy0 = Y(c.k === 'obs' ? 7.6 : 7.8), wy1 = Y(c.k === 'obs' ? 10.0 : 9.8), whw = (c.k === 'obs' ? .62 : cab ? .7 : .48) * T;
    g.save(); g.globalCompositeOperation = 'destination-out'; for (const wx of wins) { tnArchWin(g, wx * T, wy0, wy1, whw); g.fill(); } g.restore();
    for (const wx of wins) { const cx = wx * T; g.fillStyle = 'rgba(30,40,70,.25)'; tnArchWin(g, cx, wy0, wy1, whw); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 2.5; tnArchWin(g, cx, wy0, wy1, whw); g.stroke(); g.fillStyle = '#140a08'; g.fillRect(cx - 1, wy0 + 2, 2, wy1 - wy0 - 2); g.fillRect(cx - whw, (wy0 + wy1) / 2, whw * 2, 2);
      if (!cab) { g.fillStyle = '#3e1216'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (whw + 4), wy0 - 2); g.quadraticCurveTo(cx + s * whw * .4, wy0 + 8, cx + s * whw * .7, wy1 - 14); g.lineTo(cx + s * whw * .8, wy1 - 6); g.lineTo(cx + s * whw * .95, wy1 - 10); g.lineTo(cx + s * (whw + 3), wy1 + 2); g.closePath(); g.fill(); } g.fillStyle = TN_BRASS; g.fillRect(cx - whw - 5, wy0 - 4, whw * 2 + 10, 2.5); } }
    if (!cab) {
      for (let k = 0; k + 1 < wins.length; k++) { const sx = (wins[k] + wins[k + 1]) / 2 * T, sy = Y(8.4); g.fillStyle = '#6a5838'; g.fillRect(sx - 1.5, sy + 4, 3, 10); g.fillRect(sx - 5, sy + 12, 10, 2); g.fillStyle = 'rgba(230,220,190,.55)'; g.beginPath(); g.moveTo(sx - 3, sy + 4); g.lineTo(sx - 2, sy - 6); g.lineTo(sx + 2, sy - 6); g.lineTo(sx + 3, sy + 4); g.fill(); } // oil lamps on the wall (their light flickers, see tnLamps)
      g.fillStyle = TN_BRASS; g.fillRect(X0, Y(10.05), W, 2);
      for (let x = X0 + 6; x < X1 - 30; x += 34) { g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1; g.strokeRect(x, Y(10.2), 28, Y(.65)); }
      g.strokeStyle = 'rgba(200,200,210,.18)'; g.lineWidth = .7; for (const cx of [X0 + 2, X1 - 2]) for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(cx, Y(7.0)); g.lineTo(cx + (cx < X0 + 10 ? 1 : -1) * (10 + k * 5), Y(7.0) + 4 + k * 4); g.stroke(); } // cobwebs in the corners
    }
    g.fillStyle = '#0e0806'; g.fillRect(X0, Y(10.92), W, Y(.08));
    { const gr = g.createLinearGradient(0, Y(11), 0, Y(14)); if (cab) { gr.addColorStop(0, '#1e1e22'); gr.addColorStop(1, '#34363c'); } else { gr.addColorStop(0, '#220a0c'); gr.addColorStop(1, '#3e1214'); } g.fillStyle = gr; g.fillRect(X0, Y(11), W, Y(3)); }
    if (cab) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let x = X0 + 8; x < X1; x += 10) for (let y = Y(11.2); y < Y(14); y += 10) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 4); g.stroke(); } }
    else { g.fillStyle = 'rgba(143,118,70,.16)'; for (let x = X0 + 10; x < X1 - 4; x += 22) for (const y of [11.7, 12.7, 13.6]) { const py = Y(y) + ((x / 22) % 2 ? 6 : 0); g.beginPath(); g.moveTo(x, py - 4); g.lineTo(x + 5, py); g.lineTo(x, py + 4); g.lineTo(x - 5, py); g.fill(); } g.fillStyle = 'rgba(143,118,70,.3)'; g.fillRect(X0, Y(11.35), W, 1.5); g.fillRect(X0, Y(13.85), W, 1.5);
      for (let k = 0; k < W / 60; k++) { g.fillStyle = 'rgba(120,90,70,.12)'; g.beginPath(); g.ellipse(X0 + hash(k, c.x0) * W, Y(12.4 + hash(c.x0, k)), 14 + hash(k, 4) * 20, 5, 0, 0, 6.3); g.fill(); } } // worn patches
    g.fillStyle = '#22100c'; g.fillRect(X0, Y(14), W, Y(.35)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(14), W, 2); // the cut edge of the near wall
    for (const x of [X0, X1 - 4]) { g.fillStyle = '#140806'; g.fillRect(x, Y(6.6), 4, Y(7.4)); }
    const chair = (x, col) => { const px = x * T; g.fillStyle = '#140a06'; g.fillRect(px - 9, Y(11.95), 2, 8); g.fillRect(px + 7, Y(11.95), 2, 8); g.fillStyle = col; tnRR(g, px - 10, Y(10.85), 20, Y(.8), 6); g.fill(); tnRR(g, px - 11, Y(11.55), 22, Y(.45), 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(px - 7, Y(10.95), 3, Y(.55)); g.fillStyle = TN_BRASS; g.fillRect(px - 11, Y(11.98), 22, 1.5); };
    if (c.k === 'obs') {
      for (const x of [8, 12, 16, 20, 24]) { chair(x + .5, '#1e3a2a'); const tx = (x + 2.5) * T; g.fillStyle = '#2a160a'; g.fillRect(tx - 1.5, Y(11.7), 3, Y(.55)); g.fillStyle = '#3e2412'; g.beginPath(); g.ellipse(tx, Y(11.7), 8, 3, 0, 0, 6.3); g.fill(); g.fillStyle = '#a8a090'; g.fillRect(tx - 3, Y(11.5), 4, 5); }
      { const px = (c.x0 + .9) * T; g.fillStyle = '#3a2010'; g.fillRect(px - 7, Y(11.6), 14, Y(.55)); g.strokeStyle = '#2a2a1a'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) { const a = -2.6 + k * .4; g.beginPath(); g.moveTo(px, Y(11.6)); g.quadraticCurveTo(px + Math.cos(a) * 8, Y(11.6) + Math.sin(a) * 14, px + Math.cos(a) * 12, Y(11.5) + Math.sin(a) * 10 + 6); g.stroke(); } } // a dead plant in its pot
    } else if (c.k === 'dine') {
      for (const x of [33, 38, 43, 48]) { chair(x - .5, '#4a141a'); chair(x + 1.5, '#4a141a'); const tx = (x + .5) * T; g.fillStyle = '#b8b0a0'; tnRR(g, tx - 15, Y(11.3), 30, Y(.55), 3); g.fill(); g.fillStyle = '#9a9282'; g.fillRect(tx - 15, Y(11.6), 30, Y(.4)); g.fillStyle = 'rgba(90,40,30,.35)'; g.beginPath(); g.ellipse(tx + 5, Y(11.45), 4, 1.6, 0, 0, 6.3); g.fill();
        g.fillStyle = '#6a5838'; g.fillRect(tx - 1, Y(10.85), 2, Y(.45)); g.fillStyle = '#7a4a40'; g.beginPath(); g.moveTo(tx - 5, Y(10.7)); g.lineTo(tx + 5, Y(10.7)); g.lineTo(tx + 8, Y(10.92)); g.lineTo(tx - 8, Y(10.92)); g.fill(); // table lamp
        g.fillStyle = '#c8c4b8'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(tx + s * 9, Y(11.4), 4.5, 1.8, 0, 0, 6.3); g.fill(); } g.fillStyle = 'rgba(160,180,200,.45)'; g.fillRect(tx - 4, Y(11.2), 2, 5); if (x !== 43) g.fillRect(tx + 3, Y(11.2), 2, 5); else { g.save(); g.translate(tx + 6, Y(11.38)); g.rotate(1.4); g.fillRect(-1, -2.5, 2, 5); g.restore(); } } // one glass knocked over
    } else if (c.k === 'salon') {
      { const px = 59 * T; g.fillStyle = '#060608'; g.beginPath(); g.moveTo(px, Y(11.9)); g.lineTo(px, Y(11.15)); g.quadraticCurveTo(px + 40, Y(11.0), px + 2 * T, Y(11.3)); g.lineTo(px + 2 * T, Y(11.9)); g.fill(); g.beginPath(); g.moveTo(px + 6, Y(11.12)); g.lineTo(px + 52, Y(10.1)); g.lineTo(px + 54, Y(10.2)); g.lineTo(px + 14, Y(11.1)); g.fill(); g.strokeStyle = '#2a2a30'; g.lineWidth = 1; g.beginPath(); g.moveTo(px + 30, Y(11.05)); g.lineTo(px + 34, Y(10.55)); g.stroke(); // the grand piano, lid up
        g.fillStyle = '#b8b2a0'; g.fillRect(px + 2, Y(11.75), 2 * T - 4, 4); g.fillStyle = '#060608'; for (let k = 0; k < 18; k++) if (k % 7 !== 2 && k % 7 !== 6) g.fillRect(px + 5 + k * 3.3, Y(11.75), 1.6, 2.5); g.fillRect(px + 6, Y(11.9), 3, 8); g.fillRect(px + 2 * T - 9, Y(11.9), 3, 8); g.fillRect(px + 22, Y(12.15), 22, 5);
        g.fillStyle = 'rgba(220,210,190,.5)'; g.fillRect(px + 26, Y(10.75), 12, 8); g.strokeStyle = 'rgba(40,30,20,.6)'; g.lineWidth = .7; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px + 27, Y(10.75) + 2 + k * 2); g.lineTo(px + 37, Y(10.75) + 2 + k * 2); g.stroke(); } } // a sheet of music left open
      for (const x of [65, 70]) { const px = x * T, w = 2 * T; g.fillStyle = '#3a0c16'; tnRR(g, px, Y(10.85), w, Y(.75), 8); g.fill(); tnRR(g, px - 3, Y(11.45), w + 6, Y(.5), 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.3)'; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(px + k * w / 4, Y(11.15), 1.5, 0, 6.3); g.fill(); } g.fillStyle = TN_BRASS; g.fillRect(px - 3, Y(11.93), w + 6, 1.5); g.fillStyle = '#140a06'; g.fillRect(px, Y(11.95), 3, 6); g.fillRect(px + w - 3, Y(11.95), 3, 6); } // sofas
      { const a = 74.6 * T, b = 79.4 * T; g.fillStyle = '#1e0e08'; g.fillRect(a, Y(7.6), b - a, Y(2.3)); for (const y of [8.4, 9.2]) { g.fillStyle = '#3a2010'; g.fillRect(a + 3, Y(y), b - a - 6, 3); for (let x = a + 6; x < b - 6; x += 7) { if (hash(x, y * 7) < .18) continue; const h = 10 + hash(x, y * 10) * 6; g.fillStyle = ['#1e3a22', '#4a1a12', '#6a5a2a', '#2a1e4a', '#8a8470'][Math.floor(hash(y * 10, x) * 5)]; g.fillRect(x, Y(y) - h, 4, h); g.fillRect(x + 1, Y(y) - h - 4, 2, 4); } } g.strokeStyle = TN_BRASS; g.lineWidth = 2; g.strokeRect(a, Y(7.6), b - a, Y(2.3)); // dusty bottles behind the bar
        g.fillStyle = '#2e160a'; g.fillRect(75 * T, Y(11.2), 4 * T, Y(.8)); g.fillStyle = '#8a8476'; g.fillRect(75 * T - 3, Y(11.12), 4 * T + 6, 4); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let x = 75 * T + 16; x < 79 * T; x += 16) { g.beginPath(); g.moveTo(x, Y(11.25)); g.lineTo(x, Y(11.98)); g.stroke(); } g.fillStyle = TN_BRASS; g.fillRect(75 * T, Y(11.95), 4 * T, 2); }
      { const cx = 56.75 * T, cy = Y(8.3); g.fillStyle = '#2a160a'; tnRR(g, cx - 12, cy - 14, 24, 30, 4); g.fill(); g.fillStyle = '#c8bea0'; g.beginPath(); g.arc(cx, cy - 2, 9, 0, 6.3); g.fill(); g.strokeStyle = '#1a0e08'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy - 2); g.lineTo(cx, cy - 9.5); g.moveTo(cx, cy - 2); g.lineTo(cx + .6, cy - 8); g.stroke(); g.fillStyle = TN_BRASS; g.fillRect(cx - 1, cy + 8, 2, 6); } // a clock stopped at midnight
      { const cx = 68 * T; g.strokeStyle = '#6a5838'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, Y(6.95)); g.lineTo(cx, Y(7.3)); g.stroke(); g.fillStyle = '#6a5838'; g.beginPath(); g.ellipse(cx, Y(7.5), 16, 4, 0, 0, 6.3); g.fill(); for (let k = -2; k <= 2; k++) { g.fillStyle = k === 1 ? '#3a3428' : '#d8ccaa'; g.fillRect(cx + k * 6 - 1, Y(7.25), 2, 5); } } // a chandelier, one candle out
    } else if (c.k === 'sleep') {
      for (let x = c.x0 + 1.8, n = 1; x < c.x1 - 1.5; x += 2.6, n++) { const px = x * T, ajar = n === 4; g.fillStyle = '#2e180c'; g.fillRect(px - 16, Y(7.6), 32, Y(3.35)); g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; g.strokeRect(px - 16, Y(7.6), 32, Y(3.35)); // compartment doors with frosted glass; one is ajar
        if (ajar) { g.fillStyle = '#020102'; g.fillRect(px - 16, Y(7.6), 9, Y(3.35)); g.fillStyle = '#3a2010'; g.fillRect(px - 7, Y(7.6), 23, Y(3.35)); }
        g.fillStyle = '#7a7060'; g.fillRect(px - 11 + (ajar ? 6 : 0), Y(7.9), 22 - (ajar ? 6 : 0), Y(1.2)); g.strokeStyle = 'rgba(40,30,20,.5)'; g.lineWidth = 1; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px - 9 + k * 7 + (ajar ? 6 : 0), Y(7.95)); g.lineTo(px - 5 + k * 7 + (ajar ? 6 : 0), Y(9.0)); g.stroke(); }
        g.fillStyle = TN_BRASS; g.fillRect(px - 5, Y(9.45), 10, 7); g.fillStyle = '#1a0e06'; g.font = 'bold 6px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), px, Y(9.45) + 3.7); g.fillStyle = TN_BRASS; g.beginPath(); g.arc(px + 11, Y(9.9), 2, 0, 6.3); g.fill(); }
      for (const x of [90, 100]) { const px = x * T; g.fillStyle = '#3a2210'; g.fillRect(px + 2, Y(11.25), 28, Y(.75)); g.fillStyle = '#2a160a'; g.fillRect(px + 2, Y(11.25), 28, 4); g.fillStyle = TN_BRASS; for (const [a, b] of [[2, 11.25], [26, 11.25], [2, 11.85], [26, 11.85]]) g.fillRect(px + a, Y(b), 4, 4); g.fillStyle = '#140a04'; g.fillRect(px + 9, Y(11.25), 2, Y(.75)); g.fillRect(px + 21, Y(11.25), 2, Y(.75)); } // steamer trunks
    } else if (cab) {
      const px = 125 * T; g.fillStyle = '#121316'; g.fillRect(px, Y(7.3), T, Y(6.7)); g.fillStyle = TN_BRASS; g.fillRect(px, Y(7.3), 3, Y(6.7)); // the boiler's back: gauges, pipes, the firebox door
      for (const [x, y] of [[.4, 8.4], [.75, 8.8]]) { g.fillStyle = '#8a7a50'; g.beginPath(); g.arc(px + x * T, Y(y), 6, 0, 6.3); g.fill(); g.fillStyle = '#c8c0a8'; g.beginPath(); g.arc(px + x * T, Y(y), 4.5, 0, 6.3); g.fill(); g.strokeStyle = '#1a1a1e'; g.lineWidth = 1; g.beginPath(); g.moveTo(px + x * T, Y(y)); g.lineTo(px + x * T + 3, Y(y) - 2); g.stroke(); }
      g.strokeStyle = TN_BRASS; g.lineWidth = 3; g.beginPath(); g.moveTo(px + 4, Y(9.9)); g.lineTo(px - 14, Y(10.1)); g.stroke(); g.fillStyle = '#5a1a12'; g.beginPath(); g.arc(px - 14, Y(10.1), 3, 0, 6.3); g.fill(); // the regulator
      g.fillStyle = '#050506'; tnRR(g, px + 4, Y(11.35), T - 8, Y(.8), 4); g.fill();
      g.fillStyle = '#2a1a0e'; g.fillRect(120 * T, Y(12.4), 6, Y(1.1)); g.fillStyle = '#3a3c42'; g.beginPath(); g.moveTo(120 * T - 4, Y(13.5)); g.lineTo(120 * T + 10, Y(13.5)); g.lineTo(120 * T + 8, Y(13.85)); g.lineTo(120 * T - 2, Y(13.85)); g.fill(); // a shovel
    }
  }
  let tnExt = null, tnInt = null;
  function tnPaint(m) {
    const W = TN_C * TILE, H = TN_R * TILE;
    tnExt = document.createElement('canvas'); tnExt.width = W; tnExt.height = H; const e = tnExt.getContext('2d');
    for (const [a, b, bel] of TN_GAPS) tnGapOut(e, a, b, bel);
    TN_CARS.forEach((c, i) => tnCarOut(e, c, i));
    tnTenderOut(e); tnLocoOut(e);
    tnInt = document.createElement('canvas'); tnInt.width = W; tnInt.height = H; const n = tnInt.getContext('2d');
    for (const c of TN_CARS) tnCarIn(n, c);
    tnCarIn(n, { k: 'cab', x0: TN_CAB.x0, x1: TN_CAB.x1 });
    m.fillStyle = '#0a0d1a'; m.fillRect(0, 0, W, H); m.drawImage(tnExt, 0, 0);
  }

  // ---------- the night running past (drawn every frame, behind the train) ----------
  const tnFarTop = u => (7.0 - Math.sin(u * .0042) * 1.2 - Math.sin(u * .0097 + 1) * .7 - Math.abs(Math.sin(u * .023 + 2)) * .45) * TILE;
  const tnMidTop = u => (9.5 - Math.sin(u * .006 + 3) * .75 - Math.sin(u * .017) * .35) * TILE;
  const tnNearTop = u => (11.2 - Math.sin(u * .008 + 1) * .55 - Math.sin(u * .021 + 4) * .25) * TILE;
  function tnScene(c, V, d, time, S) {
    const T = TILE, xa = V.x - 4, xb = V.x + V.w + 4, ya = V.y - 4, yb = V.y + V.h + 4, sil = (f, step, top, col, bottom) => { c.fillStyle = col; c.beginPath(); c.moveTo(xa, bottom); for (let x = xa; x <= xb + step; x += step) c.lineTo(x, top(x + d * f)); c.lineTo(xb + step, bottom); c.closePath(); c.fill(); };
    const cells = (f, cw, fn) => { const i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) fn(i, i * cw - d * f); };
    { const gr = c.createLinearGradient(0, -2 * T, 0, 12 * T); gr.addColorStop(0, '#04060e'); gr.addColorStop(.6, '#0e1426'); gr.addColorStop(1, '#1c2440'); c.fillStyle = gr; c.fillRect(xa, ya, xb - xa, yb - ya); }
    for (let k = 0; k < 70; k++) { const sx = V.x + hash(k, 51) * V.w, sy = -2 * T + hash(51, k) * 9 * T, tw = .45 + .55 * Math.abs(Math.sin(time * (.6 + hash(k, 52) * 2) + k)); c.fillStyle = `rgba(220,228,255,${(.25 + hash(k, 53) * .6) * tw})`; c.fillRect(sx, sy, hash(k, 54) > .85 ? 2 : 1.2, hash(k, 54) > .85 ? 2 : 1.2); } // stars
    { const mx = V.x + V.w * .74, my = 2.0 * T, gl = c.createRadialGradient(mx, my, 0, mx, my, 110); gl.addColorStop(0, 'rgba(220,228,255,.35)'); gl.addColorStop(1, 'rgba(220,228,255,0)'); c.fillStyle = gl; c.fillRect(mx - 110, my - 110, 220, 220);
      c.fillStyle = '#e8ecf4'; c.beginPath(); c.arc(mx, my, 17, 0, 6.3); c.fill(); c.fillStyle = 'rgba(150,160,185,.45)'; for (const [a, b, r] of [[-5, -4, 4], [6, 3, 3], [-2, 8, 2.5], [7, -7, 2]]) { c.beginPath(); c.arc(mx + a, my + b, r, 0, 6.3); c.fill(); } } // the moon
    cells(.025, 380, (i, x) => { if (hash(i, 61) < .3) return; const y = (.2 + hash(i, 63) * 4.2) * T, s = .8 + hash(i, 64) * .9; for (let k = 0; k < 6; k++) { const ex = x + (k - 2.5) * 26 * s, ey = y + Math.abs(k - 2.5) * 3 * s, rx = (30 - Math.abs(k - 2.5) * 5) * s, ry = (11 - Math.abs(k - 2.5) * 2) * s; c.fillStyle = 'rgba(26,32,52,.85)'; c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(120,135,170,.18)'; c.beginPath(); c.ellipse(ex, ey - ry * .5, rx * .8, ry * .35, 0, 0, 6.3); c.fill(); } }); // clouds, their tops lit by the moon
    if (S.flash > 0) { c.fillStyle = `rgba(170,185,230,${S.flash * .35})`; c.fillRect(xa, ya, xb - xa, 11 * T - ya); }
    sil(.06, 10, tnFarTop, '#141a2c', 16 * T);
    c.strokeStyle = 'rgba(120,135,175,.35)'; c.lineWidth = 1.2; c.beginPath(); for (let x = xa; x <= xb + 10; x += 10) c.lineTo(x, tnFarTop(x + d * .06) + 1); c.stroke(); // moonlight on the ridges
    sil(.16, 8, tnMidTop, '#0e1320', 16 * T);
    cells(.16, 1300, (i, x) => { const r = hash(i, 71); if (r < .35) return; const t2 = tnMidTop(i * 1300); c.fillStyle = '#0a0e18';
      if (r > .72) { c.fillRect(x - 10, t2 - 46, 20, 46); c.fillRect(x - 14, t2 - 50, 6, 6); c.fillRect(x - 2, t2 - 50, 6, 6); c.fillRect(x + 8, t2 - 50, 6, 6); c.fillRect(x + 10, t2 - 30, 18, 30); c.beginPath(); c.moveTo(x + 6, t2 - 46); c.lineTo(x + 14, t2 - 58); c.lineTo(x + 14, t2 - 46); c.fill(); const on = Math.sin(time * .7 + i) > -.6; if (on) { c.fillStyle = '#d89a48'; c.fillRect(x - 2, t2 - 36, 3, 5); } } // a ruined tower with one window lit
      else { c.beginPath(); c.moveTo(x - 4, t2); c.lineTo(x - 4, t2 - 34); c.lineTo(x, t2 - 52); c.lineTo(x + 4, t2 - 34); c.lineTo(x + 4, t2); c.fill(); c.fillRect(x + 4, t2 - 18, 22, 18); c.beginPath(); c.moveTo(x + 2, t2 - 18); c.lineTo(x + 15, t2 - 28); c.lineTo(x + 28, t2 - 18); c.fill(); } }); // a chapel on the hill
    sil(.28, 8, tnNearTop, '#0b0f18', 16 * T);
    cells(.28, 700, (i, x) => { if (hash(i, 81) < .55) return; const t2 = tnNearTop(i * 700); c.fillStyle = '#080b12'; c.fillRect(x - 10, t2 - 14, 20, 14); c.beginPath(); c.moveTo(x - 13, t2 - 14); c.lineTo(x, t2 - 24); c.lineTo(x + 13, t2 - 14); c.fill(); if (hash(i, 82) > .4) { c.fillStyle = '#c88a40'; c.fillRect(x - 5, t2 - 9, 4, 4); const gl = c.createRadialGradient(x - 3, t2 - 7, 0, x - 3, t2 - 7, 14); gl.addColorStop(0, 'rgba(255,170,80,.25)'); gl.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = gl; c.fillRect(x - 17, t2 - 21, 28, 28); } }); // a lonely cottage, a candle in its window
    cells(.35, 900, (i, x) => { const y = (12.2 + hash(i, 85) * .8) * T, w = 260 + hash(i, 86) * 200; const gr = c.createRadialGradient(x, y, 0, x, y, w * .5); gr.addColorStop(0, 'rgba(120,135,170,.16)'); gr.addColorStop(1, 'rgba(120,135,170,0)'); c.fillStyle = gr; c.save(); c.translate(x, y); c.scale(1, .22); c.beginPath(); c.arc(0, 0, w * .5, 0, 6.3); c.restore(); c.fill(); }); // fog on the fields
    { c.fillStyle = '#080b10'; c.fillRect(xa, 12.4 * T, xb - xa, 4 * T); }
    cells(.45, 30, (i, x) => { const r = hash(i, 91); if (r < .35) return; x += hash(i, 92) * 14; const y = (12.6 + hash(i, 93) * .5) * T, s = .8 + hash(i, 94) * .7; c.fillStyle = '#05070c';
      if (r > .78) { c.strokeStyle = '#05070c'; c.lineWidth = 2.5 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 30 * s); c.moveTo(x, y - 18 * s); c.lineTo(x - 10 * s, y - 30 * s); c.lineTo(x - 13 * s, y - 36 * s); c.moveTo(x, y - 24 * s); c.lineTo(x + 9 * s, y - 34 * s); c.moveTo(x, y - 30 * s); c.lineTo(x + 3 * s, y - 40 * s); c.stroke(); c.lineCap = 'butt'; } // a bare dead tree
      else for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - (36 - k * 10) * s); c.lineTo(x + (10 - k * 2) * s, y - (16 - k * 10) * s); c.lineTo(x - (10 - k * 2) * s, y - (16 - k * 10) * s); c.fill(); } });
    { const f = .8, cw = 320; c.strokeStyle = 'rgba(60,66,84,.8)'; c.lineWidth = 1; cells(f, cw, (i, x) => { for (const dy of [0, 8]) { c.beginPath(); c.moveTo(x - 12, 6.25 * T + dy); c.quadraticCurveTo(x + cw / 2, 6.75 * T + dy, x + cw - 12, 6.25 * T + dy); c.stroke(); } });
      cells(f, cw, (i, x) => { c.fillStyle = '#06080c'; c.fillRect(x - 2, 6.0 * T, 4, 7.6 * T); c.fillRect(x - 14, 6.15 * T, 28, 3); if (hash(i, 95) > .7) { const cy = 6.15 * T; c.beginPath(); c.ellipse(x + 8, cy - 4, 4, 3, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(x + 11, cy - 7, 2, 0, 6.3); c.fill(); c.beginPath(); c.moveTo(x + 4, cy - 4); c.lineTo(x - 1, cy - 1); c.lineTo(x + 5, cy - 2); c.fill(); } }); } // telegraph poles and wires; a crow on some
    { c.fillStyle = '#0c120e'; c.fillRect(xa, 13.8 * T, xb - xa, 1.7 * T); c.fillStyle = '#101a12'; cells(.95, 12, (i, x) => { const y = (14.2 + hash(i, 101)) * T; c.fillRect(x, y - 4, 2, 4); c.fillRect(x + 3, y - 6, 2, 6); }); }
    { c.fillStyle = '#1e1e22'; c.fillRect(xa, TN_RAIL * T, xb - xa, .98 * T); cells(1, 26, (i, x) => { c.fillStyle = '#1a1210'; c.fillRect(x, (TN_RAIL + .05) * T, 14, 7); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 4, (TN_RAIL + .4) * T, 6 + hash(i, 5) * 8, 3); c.fillStyle = 'rgba(160,170,200,.1)'; c.fillRect(x + 16, (TN_RAIL + .5) * T, 3, 2); }); // ballast and sleepers
      c.fillStyle = '#4a4e5a'; c.fillRect(xa, TN_RAIL * T - 2, xb - xa, 5); c.fillStyle = '#a8b0c4'; c.fillRect(xa, TN_RAIL * T - 2, xb - xa, 1.2); }
    { const gr = c.createLinearGradient(0, (TN_RAIL + 1) * T, 0, (TN_RAIL + 2.3) * T); gr.addColorStop(0, '#16140e'); gr.addColorStop(1, '#0a0e0a'); c.fillStyle = gr; c.fillRect(xa, (TN_RAIL + 1) * T, xb - xa, 1.3 * T); c.fillStyle = '#080b09'; c.fillRect(xa, (TN_RAIL + 2.3) * T, xb - xa, Math.max(0, yb - (TN_RAIL + 2.3) * T));
      cells(1.35, 16, (i, x) => { const r = hash(i, 111), y = (TN_RAIL + 2.5 + hash(i, 112) * 4.5) * T; if (y > yb || r < .5) return; c.fillStyle = '#121a12'; c.fillRect(x - 8, y, 16, 2); });
      cells(1.35, 130, (i, x) => { c.fillStyle = '#040505'; c.fillRect(x - 3, (TN_RAIL + 1.9) * T, 6, 1.1 * T); c.fillStyle = 'rgba(30,30,30,.8)'; c.fillRect(x - 3, (TN_RAIL + 2.15) * T, 130, 2); if (hash(i, 121) > .6) { c.fillStyle = '#050806'; c.beginPath(); c.ellipse(x + 60, (TN_RAIL + 3.2) * T, 30, 14, 0, 0, 6.3); c.fill(); } }); } // fence posts and bushes, close and fast
  }

  // ---------- each frame ----------
  function tnEnter() {
    city.tn = { d: 0, cut: TN_PIECES.map(() => 0), smk: [], clk: .6, whistle: 1.4, streak: [], flash: 0, bolt: 9 + Math.random() * 8, rumble: 0, lamps: 0 };
    say('🚂 El Expreso Real · Nadie sabe quién lo conduce...', '#c8d0e8', true);
  }
  function tnUpdate(dt) {
    const S = city && city.tn; if (!S) return; const T = TILE, d = dragon;
    S.d += TN_SPD * dt;
    for (let i = 0; i < TN_PIECES.length; i++) { const P = TN_PIECES[i], inside = d.y > 10.45 * T && d.x > P.a * T && d.x < P.b * T && !d.fly; S.cut[i] += ((inside ? 1 : 0) - S.cut[i]) * Math.min(1, dt * 9); }
    if (Math.random() < dt * 14) S.smk.push({ x: 141.5 * T + (Math.random() - .5) * 16, y: 4.9 * T, vx: -TN_SPD * .55 + (Math.random() - .5) * 30, vy: -50 - Math.random() * 30, r: 8, t: 0, max: 2.4 + Math.random() * .8 });
    if (Math.random() < dt * 6) S.smk.push({ x: 141.5 * T + (Math.random() - .5) * 20, y: 4.9 * T, vx: -TN_SPD * .5 + (Math.random() - .5) * 60, vy: -90 - Math.random() * 60, r: 1.4, t: 0, max: .9 + Math.random() * .6, ember: true });
    if (Math.random() < dt * 2.5) S.smk.push({ x: 137 * T, y: 14.5 * T, vx: -TN_SPD * .45, vy: -10, r: 4, t: 0, max: .9, steam: true });
    for (const p of S.smk) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= Math.pow(p.ember ? .7 : .4, dt); if (!p.ember) p.r += (p.steam ? 14 : 22) * dt; }
    S.smk = S.smk.filter(p => p.t < p.max); if (S.smk.length > 110) S.smk.splice(0, S.smk.length - 110);
    if (Math.random() < dt * 6) S.streak.push({ x: (view ? view.x + view.w + 20 : d.x + 300), y: (view ? view.y : 0) + Math.random() * (view ? view.h : 400), t: 0, len: 30 + Math.random() * 50 });
    for (const s of S.streak) { s.t += dt; s.x -= TN_SPD * 1.6 * dt; } S.streak = S.streak.filter(s => s.t < 1.2);
    S.clk -= dt; if (S.clk <= 0) { S.clk = 1.0; tnSnd('clack'); }
    if (S.whistle > 0) { S.whistle -= dt; if (S.whistle <= 0) tnSnd('whistle'); }
    S.bolt -= dt; if (S.bolt <= 0) { S.bolt = 14 + Math.random() * 14; S.flash = 1; S.rumble = 1.6 + Math.random(); } // lightning far away, with no rain: only its light and, later, its rumble
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * (S.flash > .5 ? 7 : 2.5));
    if (S.rumble > 0) { S.rumble -= dt; if (S.rumble <= 0) tnSnd('rumble'); }
    S.lamps -= dt; if (S.lamps <= 0) S.lamps = 4 + Math.random() * 6; // every few seconds the lamps of the car you are in waver
  }
  function tnBlit(cv, x0, y0, x1, y1) { const T = TILE; x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(TN_C * T, Math.ceil(x1)); y1 = Math.min(TN_R * T, Math.ceil(y1)); if (x1 > x0 && y1 > y0) ctx.drawImage(cv, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); }
  function tnWheel(c, w, ang) {
    const T = TILE, x = w.x * T, y = w.y * T, r = w.r * T, big = w.k === 'drive';
    c.fillStyle = '#08080a'; c.beginPath(); c.arc(x, y, r, 0, 6.3); c.fill(); c.strokeStyle = '#4a4e5a'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r - 1.5, 0, 6.3); c.stroke();
    c.fillStyle = big ? '#3e1410' : '#18181c'; c.beginPath(); c.arc(x, y, r - 4, 0, 6.3); c.fill();
    c.strokeStyle = big ? '#5a2018' : '#30323a'; c.lineWidth = big ? 2.5 : 1.8; const n = big ? 14 : 8; c.beginPath(); for (let k = 0; k < n; k++) { const a = ang + k * Math.PI * 2 / n; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)); } c.stroke();
    if (big) { c.fillStyle = '#08080a'; c.beginPath(); c.arc(x - Math.cos(ang) * r * .45, y - Math.sin(ang) * r * .45, r * .3, ang - .9, ang + .9); c.lineTo(x, y); c.fill(); } // the counterweight
    c.fillStyle = TN_BRASS; c.beginPath(); c.arc(x, y, big ? 5 : 3, 0, 6.3); c.fill();
  }
  function tnFlick(t, seed) { return .72 + .18 * Math.sin(t * 9 + seed) * Math.sin(t * 5.3 + seed * 2) + .1 * Math.sin(t * 23 + seed * 3); } // how an oil flame breathes
  function tnGround(time) {
    const S = city && city.tn; if (!S || !tnExt || !view) return; const c = ctx, T = TILE, V = view;
    tnScene(c, V, S.d, time, S);
    const xa = V.x - 4, xb = V.x + V.w + 4, MY0 = 6.55 * T, MY1 = 14.36 * T, open = [];
    for (let i = 0; i < TN_PIECES.length; i++) if (S.cut[i] > .002) { const P = TN_PIECES[i]; if (P.b * T > xa && P.a * T < xb) open.push([P.a * T, P.b * T, S.cut[i], P]); }
    tnBlit(tnExt, xa, V.y, xb, MY0); tnBlit(tnExt, xa, MY1, xb, V.y + V.h);
    { let x = xa; open.sort((p, q) => p[0] - q[0]); for (const [a, b] of open) { if (a > x) tnBlit(tnExt, x, MY0, Math.min(a, xb), MY1); x = Math.max(x, b); } if (x < xb) tnBlit(tnExt, x, MY0, xb, MY1); }
    // the lamps behind the lit windows breathe (seen from outside)
    c.save(); c.globalCompositeOperation = 'lighter';
    TN_CARS.forEach((car, ci) => { if (car.x1 * T < xa || car.x0 * T > xb) return; const k = 1 - .85 * S.cut[ci]; tnWins(car).forEach((wx, i) => { if (!tnLit(car, i)) return; const f = tnFlick(time, ci * 13 + i), out = hash(Math.floor(time * .5 + i), ci) > .97 ? .2 : 1; c.fillStyle = `rgba(255,150,60,${.16 * f * out * k})`; tnArchWin(c, wx * T, 10.75 * T, (car.k === 'obs' ? 12.25 : 12.0) * T, (car.k === 'obs' ? .6 : .48) * T); c.fill(); }); });
    c.restore();
    for (const [a, b, k, P] of open) { c.save(); c.globalAlpha = k; tnBlit(tnInt, a, MY0, b, MY1); // the inside, lit by its oil lamps...
      if (P.k !== 'cab') { const car = TN_CARS.find(q => q.x0 === P.a), ws = tnWins(car), wav = S.lamps < .8 ? .45 + .55 * Math.abs(Math.sin(S.lamps * 18)) : 1; c.globalCompositeOperation = 'lighter'; for (let j = 0; j + 1 < ws.length; j++) { const sx = (ws[j] + ws[j + 1]) / 2 * T, sy = 8.3 * T, f = tnFlick(time, j * 3 + P.a) * wav, gl = c.createRadialGradient(sx, sy, 0, sx, sy, 70); gl.addColorStop(0, `rgba(255,170,80,${.32 * f})`); gl.addColorStop(.4, `rgba(200,110,40,${.12 * f})`); gl.addColorStop(1, 'rgba(200,110,40,0)'); c.fillStyle = gl; c.fillRect(sx - 70, sy - 70, 140, 210); } c.globalCompositeOperation = 'source-over'; }
      c.globalAlpha = 1 - .85 * k; tnBlit(tnExt, a, MY0, b, MY1); c.restore(); } // ...and, faintly in front, the near wall with its windows: you can tell you are inside the train
    { const ci = TN_PIECES.length - 1, k = S.cut[ci]; if (k > .02) { const fx = 125.5 * T, fy = 11.75 * T, fl = tnFlick(time * 1.5, 3); c.save(); c.globalAlpha = k; c.fillStyle = `rgba(255,${130 + fl * 70 | 0},50,1)`; tnRR(c, fx - 10, fy - 9, 20, 18, 4); c.fill(); c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(fx, fy, 0, fx, fy, 90); gl.addColorStop(0, `rgba(255,140,50,${.45 * fl})`); gl.addColorStop(1, 'rgba(255,140,50,0)'); c.fillStyle = gl; c.fillRect(fx - 90, fy - 90, 180, 180); c.restore(); } } // the fire in the firebox
    { const lx = 1.4 * T, ly = 11.4 * T + 7, f = tnFlick(time, 77), gl = c.createRadialGradient(lx, ly, 0, lx, ly, 30); gl.addColorStop(0, `rgba(255,60,40,${.45 * f})`); gl.addColorStop(1, 'rgba(255,60,40,0)'); c.fillStyle = gl; c.fillRect(lx - 30, ly - 30, 60, 60); } // the red tail lantern
    for (const w of TN_WHEELS) { if (w.x * T + 40 < xa || w.x * T - 40 > xb) continue; tnWheel(c, w, S.d / (w.r * T)); }
    { const a = S.d / (.95 * T), pr = .42 * T, cy = (TN_RAIL - .95) * T, pins = [129.2, 132, 134.8].map(x => [x * T + Math.cos(a) * pr, cy + Math.sin(a) * pr]); if (pins[0][0] < xb + 80 && pins[2][0] > xa - 120) { // the rods: coupling rod between the drivers, connecting rod to the crosshead, piston rod into the cylinder
      c.strokeStyle = '#6a6e78'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(pins[0][0], pins[0][1]); c.lineTo(pins[2][0], pins[2][1]); c.stroke();
      const chx = 134.8 * T + 2.1 * T + Math.cos(a) * pr, chy = 14.0 * T; c.strokeStyle = '#7a7e88'; c.lineWidth = 5; c.beginPath(); c.moveTo(pins[2][0], pins[2][1]); c.lineTo(chx, chy); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(chx, chy); c.lineTo(137.2 * T, chy); c.stroke(); c.fillStyle = '#3a3c42'; c.fillRect(chx - 5, chy - 5, 10, 10);
      c.fillStyle = TN_BRASS; for (const [x, y] of pins) { c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); } c.lineCap = 'butt'; } }
  }
  function tnWorld(time) { // smoke, embers and steam blown back over the cars, the wind, the headlamp's beam into the dark
    const S = city && city.tn; if (!S) return; const c = ctx, T = TILE;
    for (const p of S.smk) { const k = p.t / p.max, al = Math.min(1, p.t * 6) * (1 - k); if (p.ember) { c.fillStyle = `rgba(255,${140 + k * 60 | 0},60,${al})`; c.fillRect(p.x, p.y, 2, 2); continue; } c.fillStyle = p.steam ? `rgba(180,190,210,${.35 * al})` : `rgba(${34 + k * 50 | 0},${36 + k * 52 | 0},${46 + k * 58 | 0},${.7 * al})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); }
    c.strokeStyle = 'rgba(180,195,230,.18)'; c.lineWidth = 1; for (const s of S.streak) { c.globalAlpha = Math.sin(Math.min(1, s.t / 1.2) * Math.PI); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + s.len, s.y); c.stroke(); } c.globalAlpha = 1;
    c.save(); c.globalCompositeOperation = 'lighter';
    { const lx = 145 * T, ly = 7.65 * T, gr = c.createLinearGradient(lx, 0, lx + 420, 0); gr.addColorStop(0, 'rgba(255,236,180,.22)'); gr.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx + 420, ly - 60); c.lineTo(lx + 420, ly + 120); c.lineTo(lx, ly + 6); c.fill();
      const gl = c.createRadialGradient(lx, ly, 0, lx, ly, 30); gl.addColorStop(0, 'rgba(255,240,200,.6)'); gl.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = gl; c.fillRect(lx - 30, ly - 30, 60, 60); } // the headlamp
    c.restore();
    if (S.flash > 0 && view) { c.fillStyle = `rgba(170,185,230,${S.flash * .08})`; c.fillRect(view.x, view.y, view.w, view.h); }
  }
  function tnSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, v, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, v), t + dl + Math.min(.12, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, v, f0, f1, dl) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = v; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'clack') { for (const dl of [0, .15]) { noise(.09, .14, 2200, 350, dl); tone('square', 100, 65, .06, .025, dl); } }
      else if (kind === 'whistle') { for (const [f, dl] of [[311, 0], [370, 0], [466, 0], [311, 1.1], [370, 1.1], [440, 1.1]]) tone('sine', f, f * .97, 1.0, .05, dl); noise(2.2, .04, 2400, 1600); } // a long, low, sad whistle
      else if (kind === 'rumble') { noise(2.6, .22, 220, 40); tone('sine', 46, 32, 2.2, .12); }
    } catch (e) { }
  }

  registerMap({ id: 'v2tren', challenge: true, hidden: true, name: 'El Expreso Real', label: '🚂 El Expreso Real', ico: '🚂', boss: '???', region: 'Viajes 2.0', level: 28, xp: 860, wave: 16,
    grid: () => TN_GRID, paint: m => tnPaint(m), fights: [], citizens: 0, start: { x: 2.4, y: 12.6 }, testStart: { x: 2.4, y: 12.6 }, greeting: '🚂 El Expreso Real', bg: '#0e1426', light: () => 'rgba(6,8,26,0.2)',
    onEnter: () => tnEnter(), update: dt => tnUpdate(dt), drawGround: t => tnGround(t), drawWorld: t => tnWorld(t) });
