  // ===== Viajes 2.0 · El Expreso Real (prefijo tn): un tren muy viejo que cruza el reino de noche sin detenerse nunca, visto de lado como las casas de Valdoria (el techo arriba, el costado abajo).
  // Se camina por los techos (filas 7-9) y por los pasillos (filas 12-15); se sube y se baja por las escaleras de entre vagones y por las escotillas del medio de cada vagón.
  // Al entrar, el techo sigue en su sitio y solo se abre el costado, como una casa de muñecas. Al principio los pasajeros toman el té; al avanzar parpadean las luces, se va la luz... y ya no están.
  // Después: PUENTES (te golpean si estás en el techo: baja) y LA SOMBRA (llena los vagones: sube al techo). Cada golpe apaga uno de tus 3 faroles.
  // Al final, en la cabina, el fuego de la caldera se apaga: échale fuego para que el tren siga y quema las sombras que bajan del ténder, hasta llegar a la Estación del Alba. =====
  const TN_C = 150, TN_R = 26, TN_SPD = 470, TN_RAIL = 17.42; // columns, rows, how fast the land runs past (px/s), the top of the rails (tiles)
  const TN_CARS = [
    { k: 'obs', x0: 4, x1: 28, name: 'COCHE MIRADOR' },
    { k: 'dine', x0: 30, x1: 54, name: 'COCHE RESTAURANTE' },
    { k: 'salon', x0: 56, x1: 80, name: 'COCHE SALÓN' },
    { k: 'sleep', x0: 82, x1: 106, name: 'COCHE CAMA' }
  ];
  const TN_TENDER = { x0: 108, x1: 117 }, TN_CAB = { x0: 119, x1: 126 }, TN_LOCO_END = 146;
  const TN_PIECES = TN_CARS.map(c => ({ a: c.x0, b: c.x1, k: c.k })).concat([{ a: TN_CAB.x0, b: TN_CAB.x1, k: 'cab' }]); // the parts whose side opens when you are inside
  const TN_GAPS = [[28, 30, 1], [54, 56, 1], [80, 82, 1], [106, 108, 1], [117, 119, 0]]; // [from, to, with bellows]
  const TN_HATCH = [14, 40, 62, 94]; // a hatch with a ladder in the middle of each car (2 columns)
  const TN_FURN = [[8, 12], [12, 12], [16, 12], [20, 12], [24, 12], // armchairs of the observation car
    [32, 12], [33, 12], [34, 12], [37, 12], [38, 12], [39, 12], [42, 12], [43, 12], [44, 12], [47, 12], [48, 12], [49, 12], // the dining tables with their chairs
    [59, 12], [60, 12], [65, 12], [66, 12], [70, 12], [71, 12], [75, 12], [76, 12], [77, 12], [78, 12], // piano, sofas and the bar
    [90, 12], [100, 12], // trunks in the sleeping car
    [125, 12], [125, 13], // the boiler's back in the cab
    [130, 8], [134, 8], [141, 8]]; // sand dome, steam dome and chimney on top of the boiler
  const TN_GRID = (() => {
    const g = []; for (let y = 0; y < TN_R; y++) g.push(new Array(TN_C).fill('#'));
    const open = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = '.'; };
    for (const c of TN_CARS) { open(c.x0, c.x1 - 1, 7, 9); open(c.x0, c.x1 - 1, 12, 15); }
    for (const [a, b] of TN_GAPS) open(a, b - 1, 7, 15);
    for (const h of TN_HATCH) open(h, h + 1, 10, 11);
    open(1, 3, 12, 15); open(3, 3, 7, 11); // the back balcony and its ladder up to the roof
    open(TN_TENDER.x0, TN_TENDER.x1 - 1, 7, 9); // on the coal
    open(TN_CAB.x0, TN_CAB.x1 - 1, 7, 9); open(TN_CAB.x0, TN_CAB.x1 - 1, 12, 15); open(TN_CAB.x1, TN_LOCO_END - 1, 7, 9); // the cab, and along the top of the boiler
    for (const [x, y] of TN_FURN) g[y][x] = 'T';
    return g.map(r => r.join(''));
  })();
  const TN_WHEELS = (() => { // [x, y, radius] in tiles, and what kind
    const w = [];
    for (const c of TN_CARS) for (const b of [c.x0 + 3.2, c.x1 - 3.2]) for (const s of [-.8, .8]) w.push({ x: b + s, y: TN_RAIL - .44, r: .44, k: 'car' });
    for (const x of [110, 112.5, 115]) w.push({ x, y: TN_RAIL - .44, r: .44, k: 'car' });
    w.push({ x: 124.3, y: TN_RAIL - .5, r: .5, k: 'car' });
    for (const x of [129, 132, 135]) w.push({ x, y: TN_RAIL - 1.2, r: 1.2, k: 'drive' });
    for (const x of [140.6, 142.6]) w.push({ x, y: TN_RAIL - .45, r: .45, k: 'car' });
    return w;
  })();
  const TN_PAX = [ // the passengers taking tea: x (tiles), kind (0 a lady, 1 a gentleman, 2 an old lady), which way they sit (1 right), and their cup on the table
    { x: 8.5, k: 0, f: 1, cx: 10.5, cy: 12.62 }, { x: 16.5, k: 1, f: 1, cx: 18.5, cy: 12.62 }, { x: 24.5, k: 2, f: 1, cx: 26.5, cy: 12.62 },
    { x: 32.5, k: 1, f: 1, cx: 33.2, cy: 12.25 }, { x: 34.5, k: 0, f: -1, cx: 33.8, cy: 12.25 }, { x: 42.5, k: 2, f: 1, cx: 43.2, cy: 12.25 }, { x: 44.5, k: 1, f: -1, cx: 43.8, cy: 12.25 }, { x: 49.5, k: 0, f: -1, cx: 48.8, cy: 12.25 }];
  const tnWins = c => { const out = [], st = c.k === 'obs' ? 1.8 : 1.6; for (let x = c.x0 + 1.9; x <= c.x1 - 1.8; x += st) if (!TN_HATCH.some(h => x > h - .6 && x < h + 2.6)) out.push(x); return out; }; // window centres along a car (none in front of a hatch)
  const tnLit = (c, i) => (i * 7 + c.x0) % 5 !== 2 && (i * 7 + c.x0) % 5 !== 4; // which windows have a lamp lit behind them
  function tnRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  function tnArchWin(g, cx, y0, y1, hw) { g.beginPath(); g.moveTo(cx - hw, y1); g.lineTo(cx - hw, y0 + hw * .7); g.quadraticCurveTo(cx - hw, y0, cx, y0); g.quadraticCurveTo(cx + hw, y0, cx + hw, y0 + hw * .7); g.lineTo(cx + hw, y1); g.closePath(); }
  const TN_BRASS = '#8f7646', TN_RED = '#6a2a22', TN_WY0 = 10.75, TN_WY1 = 12.55; // the outside windows: from row TN_WY0 to TN_WY1
  function tnPlanks(g, x0, y0, w, h, seed) { // old varnished boards: seams, worn spots, water and rust running down, grime at the bottom
    g.fillStyle = 'rgba(0,0,0,.28)'; for (let x = x0 + 5; x < x0 + w; x += 6) g.fillRect(x, y0, 1, h);
    for (let k = 0; k < w / 9; k++) { const x = x0 + hash(k, seed) * w, y = y0 + hash(seed, k) * h; g.fillStyle = hash(k + 3, seed) > .5 ? 'rgba(120,80,50,.16)' : 'rgba(0,0,0,.2)'; g.fillRect(x, y, 2 + hash(k, 2) * 8, 1 + hash(2, k) * 3); }
    for (let k = 0; k < w / 40; k++) { const x = x0 + hash(k, seed + 5) * w, y = y0 + hash(seed + 5, k) * h * .5, l = 10 + hash(k, 9) * h * .5; const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(110,62,30,.35)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 2, l); }
    const gr = g.createLinearGradient(0, y0 + h * .55, 0, y0 + h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = gr; g.fillRect(x0, y0 + h * .55, w, h * .45);
  }
  function tnLadder(g, x0, x1, y0, y1) { g.strokeStyle = '#4a3a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.moveTo(x1, y0); g.lineTo(x1, y1); g.stroke(); g.lineWidth = 1.5; for (let y = y0 + 6; y < y1; y += 8) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); } }

  // ---------- the outside of the train, painted once ----------
  function tnRoof(g, x0, x1, y0, y1, seed) { // a worn tin roof seen from above, the moon on its top; patches and rust
    const T = TILE, gr = g.createLinearGradient(0, y0 * T, 0, y1 * T);
    gr.addColorStop(0, '#0e0e12'); gr.addColorStop(.35, '#3a3c48'); gr.addColorStop(.55, '#26272e'); gr.addColorStop(1, '#0a0a0d');
    g.fillStyle = gr; tnRR(g, x0 * T, y0 * T, (x1 - x0) * T, (y1 - y0) * T, 12); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let x = x0 + .4; x < x1 - .2; x += .8) { g.beginPath(); g.moveTo(x * T, (y0 + .15) * T); g.lineTo(x * T, (y1 - .1) * T); g.stroke(); }
    for (let k = 0; k < (x1 - x0) * .6; k++) { const x = (x0 + .5 + hash(k, seed) * (x1 - x0 - 1)) * T, y = (y0 + .3 + hash(seed, k) * (y1 - y0 - .6)) * T, w = 10 + hash(k, seed + 1) * 26, h = 6 + hash(seed + 1, k) * 14; g.fillStyle = hash(k, seed + 2) > .55 ? 'rgba(90,50,30,.35)' : 'rgba(70,74,86,.25)'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x, y + h, w, 1); }
  }
  function tnWinOut(g, cx, y0, y1, hw, lit) { // an old window from outside: a lamp behind dirty glass, or dark with the moon in it
    g.fillStyle = '#0c0706'; tnArchWin(g, cx, y0 - 2, y1 + 2, hw + 2); g.fill();
    const gl = g.createLinearGradient(0, y0, 0, y1); if (lit) { gl.addColorStop(0, '#c89048'); gl.addColorStop(1, '#5a2e14'); } else { gl.addColorStop(0, '#1c2232'); gl.addColorStop(1, '#0a0c14'); } g.fillStyle = gl; tnArchWin(g, cx, y0, y1, hw); g.fill();
    if (lit) { g.fillStyle = '#3a1416'; g.beginPath(); g.moveTo(cx - hw, y0 + 4); g.quadraticCurveTo(cx - hw * .3, y0 + 6, cx - hw * .5, y1 - 6); g.lineTo(cx - hw * .7, y1 - 2); g.lineTo(cx - hw, y1); g.fill(); g.beginPath(); g.moveTo(cx + hw, y0 + 4); g.quadraticCurveTo(cx + hw * .3, y0 + 6, cx + hw * .5, y1 - 4); g.lineTo(cx + hw * .75, y1 - 8); g.lineTo(cx + hw, y1); g.fill(); }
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
    for (const h of TN_HATCH) if (h > c.x0 && h < c.x1) { const hx = h * T + 4, hw = 2 * T - 8; g.fillStyle = '#050506'; g.fillRect(hx, Y(9.0), hw, Y(1.05)); g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(hx - 2, Y(9.0)); g.lineTo(hx + 6, Y(8.25)); g.lineTo(hx + hw - 6, Y(8.25)); g.lineTo(hx + hw + 2, Y(9.0)); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; g.strokeRect(hx, Y(9.0), hw, Y(1.05)); tnLadder(g, hx + 8, hx + hw - 8, Y(9.1), Y(10.05)); } // the roof hatch, its lid open
    g.fillStyle = TN_BRASS; g.fillRect(X0, Y(9.98), W, 2);
    // the side: dark old wood, a letterboard with a faded name, arched windows, panels, a crest
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(16.15)); gr.addColorStop(0, '#46201a'); gr.addColorStop(1, '#22100c'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(6.1)); tnPlanks(g, X0, Y(10.55), W, Y(5.55), ci * 11 + 1); }
    g.fillStyle = '#1a0c08'; g.fillRect(X0, Y(10.08), W, Y(.42)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(10.1), W, 1); g.fillRect(X0, Y(10.48), W, 1);
    g.save(); g.globalAlpha = .62; g.fillStyle = '#c0a060'; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '3px'; } catch (e) { } g.fillText(c.name, X0 + W / 2, Y(10.3)); g.restore();
    tnWins(c).forEach((wx, i) => tnWinOut(g, wx * T, Y(TN_WY0), Y(TN_WY1), (c.k === 'obs' ? .6 : .48) * T, tnLit(c, i)));
    for (const h of TN_HATCH) if (h > c.x0 && h < c.x1) { g.fillStyle = '#1a0c08'; g.fillRect(h * T + 6, Y(10.6), 2 * T - 12, Y(2.1)); g.strokeStyle = TN_BRASS; g.lineWidth = 1; g.strokeRect(h * T + 6, Y(10.6), 2 * T - 12, Y(2.1)); } // a blind panel where the hatch's ladder is
    g.strokeStyle = 'rgba(143,118,70,.55)'; g.lineWidth = 1; for (const wx of tnWins(c)) { g.strokeRect((wx - .7) * T + 3, Y(12.95), 1.4 * T - 6, Y(1.3)); g.strokeRect((wx - .7) * T + 3, Y(14.45), 1.4 * T - 6, Y(1.3)); }
    { const cx = X0 + W / 2, cy = Y(14.4); g.fillStyle = '#1a0c08'; g.beginPath(); g.arc(cx, cy, 12, 0, 6.3); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 11, 0, 6.3); g.stroke(); g.fillStyle = TN_BRASS; g.beginPath(); g.moveTo(cx - 6, cy + 3); g.lineTo(cx - 6, cy - 3); g.lineTo(cx - 3, cy); g.lineTo(cx, cy - 5); g.lineTo(cx + 3, cy); g.lineTo(cx + 6, cy - 3); g.lineTo(cx + 6, cy + 3); g.fill(); g.fillStyle = '#c8c4b8'; g.font = 'bold 7px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Nº ' + (13 - ci), cx, cy + 19); } // the crest: a crown, and the car's number
    for (const dx of [c.x0 + .15, c.x1 - .95]) { if (c.k === 'obs' && dx < c.x0 + 1) continue; const px = dx * T; // doors at the ends, with steps
      g.fillStyle = '#2a120c'; g.fillRect(px, Y(10.55), Y(.8), Y(5.55)); g.strokeStyle = TN_BRASS; g.lineWidth = 1; g.strokeRect(px + 1, Y(10.6), Y(.8) - 2, Y(5.45));
      g.fillStyle = '#141820'; g.fillRect(px + 5, Y(10.8), Y(.8) - 10, Y(1.1)); g.fillStyle = TN_BRASS; g.fillRect(px + Y(.6), Y(13.4), 3, 5);
      g.fillStyle = '#2e2e34'; g.fillRect(px + 2, Y(16.2), Y(.8) - 4, 3); g.fillRect(px + 2, Y(16.48), Y(.8) - 4, 3); }
    g.fillStyle = TN_BRASS; g.fillRect(X0, Y(16.08), W, 1.5);
    g.fillStyle = '#0a0a0c'; g.fillRect(X0 + 6, Y(16.13), W - 12, Y(.32)); // underframe and truss rods
    g.strokeStyle = '#22201e'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0 + 5 * T, Y(16.4)); g.lineTo(X0 + 8 * T, Y(16.8)); g.lineTo(X1 - 8 * T, Y(16.8)); g.lineTo(X1 - 5 * T, Y(16.4)); g.stroke();
    for (const b of [c.x0 + 3.2, c.x1 - 3.2]) { const px = b * T; g.fillStyle = '#141416'; g.fillRect(px - 1.5 * T, Y(16.38), 3 * T, Y(.45)); g.fillStyle = '#3a2418'; g.fillRect(px - 10, Y(16.4), 20, 6); g.strokeStyle = '#2a2a2e'; g.lineWidth = 1.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px - 12 + k, Y(16.62) + k * 2); g.quadraticCurveTo(px, Y(16.75) + k * 2, px + 12 - k, Y(16.62) + k * 2); g.stroke(); } }
    if (c.k === 'obs') { // the back balcony: a canopy, an iron railing with scrolls, a red lantern, the ladder up to the roof
      const a = 1.4 * T, b = X0; g.fillStyle = '#2a1a10'; g.fillRect(a, Y(15.95), b - a, Y(.3)); g.fillStyle = '#1a100a'; g.fillRect(a, Y(16.22), b - a, 3);
      g.fillStyle = '#2a120c'; g.fillRect(a, Y(10.05), 4, Y(5.9)); g.fillStyle = TN_BRASS; g.fillRect(a + 1, Y(10.05), 2, Y(5.9));
      g.strokeStyle = '#08080a'; g.lineWidth = 1.5; for (let x = a + 6; x < b - 4; x += 11) { g.beginPath(); g.arc(x + 5, Y(15.2), 4.5, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x, Y(14.45)); g.lineTo(x, Y(15.95)); g.stroke(); }
      g.fillStyle = '#6a5a3a'; g.fillRect(a, Y(14.38), b - a, 3); g.fillRect(a, Y(15.85), b - a, 2);
      g.fillStyle = '#2a1a14'; g.fillRect(a - 5, Y(13.4), 10, 13); g.fillStyle = '#b02a20'; g.fillRect(a - 3, Y(13.4) + 3, 6, 7); // the tail lantern
      tnLadder(g, 3.2 * T, 3.85 * T, Y(7.0), Y(15.95));
    }
  }
  function tnGapOut(g, a, b, bel) { // between two cars: bellows, a floor plate, a rusty ladder up to the roofs, a plate across at the top, the coupling
    const T = TILE, A = a * T, B = b * T, Y = v => v * T;
    if (bel) { g.fillStyle = '#100e0c'; g.fillRect(A, Y(10.3), B - A, Y(5.65)); g.fillStyle = 'rgba(255,255,255,.05)'; for (let x = A + 2; x < B; x += 5) g.fillRect(x, Y(10.3), 1.5, Y(5.65)); }
    g.fillStyle = '#26262a'; g.fillRect(A - 2, Y(15.95), B - A + 4, Y(.3)); g.fillStyle = 'rgba(255,255,255,.07)'; for (let x = A; x < B; x += 6) g.fillRect(x, Y(15.98), 3, 2);
    g.fillStyle = '#2e2e34'; g.fillRect(A - 3, Y(7.2), B - A + 6, Y(2.4)); g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = A; x < B; x += 7) g.fillRect(x, Y(7.2), 1, Y(2.4)); g.fillStyle = 'rgba(110,62,30,.3)'; g.fillRect(A + 6, Y(7.6), 14, 9); g.fillStyle = '#141418'; g.fillRect(A - 3, Y(9.55), B - A + 6, 3);
    tnLadder(g, A + 8, B - 8, Y(9.6), Y(15.95));
    g.fillStyle = '#121214'; g.fillRect(A - 4, Y(16.35), B - A + 8, 5); for (const x of [A - 3, B + 3]) { g.fillStyle = '#1e1e22'; g.beginPath(); g.arc(x, Y(16.3), 5, 0, 6.3); g.fill(); g.fillStyle = '#3a3a40'; g.beginPath(); g.arc(x, Y(16.3), 2.5, 0, 6.3); g.fill(); }
  }
  function tnTenderOut(g) {
    const T = TILE, X0 = TN_TENDER.x0 * T, X1 = TN_TENDER.x1 * T, W = X1 - X0, Y = v => v * T;
    g.fillStyle = '#08080a'; tnRR(g, X0, Y(6.7), W, Y(3.35), 8); g.fill(); g.fillStyle = '#18191e'; tnRR(g, X0 + 4, Y(6.8), W - 8, Y(3.15), 6); g.fill();
    for (let k = 0; k < 240; k++) { const x = X0 + 8 + hash(k, 3) * (W - 16) * .85, y = Y(6.95) + hash(3, k) * Y(2.85), s = 3 + hash(k, 9) * 5; g.fillStyle = hash(k, 7) > .75 ? '#34363e' : '#0c0d10'; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s * .6); g.lineTo(x - s * .8, y); g.fill(); } // the coal
    { const hx = X1 - 1.1 * T, hy = Y(8.3); g.fillStyle = '#26272e'; g.beginPath(); g.ellipse(hx, hy, 12, 8, 0, 0, 6.3); g.fill(); g.fillStyle = '#3e4048'; g.beginPath(); g.ellipse(hx, hy - 1, 9, 5.5, 0, 0, 6.3); g.fill(); } // the water hatch
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(16.15)); gr.addColorStop(0, '#1c1e24'); gr.addColorStop(1, '#0a0a0c'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(6.1)); }
    g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = X0 + 10; x < X1 - 6; x += 12) for (const y of [10.2, 16.0]) { g.beginPath(); g.arc(x, Y(y), 1.5, 0, 6.3); g.fill(); } // rivets
    for (let k = 0; k < 6; k++) { const x = X0 + hash(k, 21) * W, y = Y(10.4), l = Y(1 + hash(21, k) * 3); const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(110,62,30,.4)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, y, 3, l); }
    g.strokeStyle = TN_RED; g.lineWidth = 2; g.strokeRect(X0 + 8, Y(10.4), W - 16, Y(5.4));
    g.save(); g.globalAlpha = .55; g.fillStyle = '#c0a060'; g.font = 'bold 11px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '4px'; } catch (e) { } g.fillText('EXPRESO REAL', X0 + W / 2, Y(12.9)); g.font = 'italic 8px Georgia, serif'; try { g.letterSpacing = '2px'; } catch (e) { } g.fillText('de Valdoria · 1847', X0 + W / 2, Y(13.5)); g.restore();
    g.fillStyle = '#0a0a0c'; g.fillRect(X0 + 4, Y(16.15), W - 8, Y(.35)); g.fillStyle = '#141416'; g.fillRect(X0 + 1.2 * T, Y(16.4), W - 2.4 * T, Y(.4));
  }
  function tnLocoOut(g) {
    const T = TILE, Y = v => v * T, cab0 = TN_CAB.x0 * T, cab1 = TN_CAB.x1 * T, b0 = cab1, b1 = 143 * T, sb1 = 145.8 * T;
    // the cab: old wood with a curved roof
    { const gr = g.createLinearGradient(0, Y(6.5), 0, Y(10)); gr.addColorStop(0, '#120c08'); gr.addColorStop(.4, '#4a3428'); gr.addColorStop(1, '#100a06'); g.fillStyle = gr; tnRR(g, cab0 - 8, Y(6.5), cab1 - cab0 + 14, Y(3.5), 10); g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let x = cab0; x < cab1; x += 8) { g.beginPath(); g.moveTo(x, Y(6.7)); g.lineTo(x, Y(9.9)); g.stroke(); } }
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(16.15)); gr.addColorStop(0, '#4a2a18'); gr.addColorStop(1, '#1e1008'); g.fillStyle = gr; g.fillRect(cab0, Y(10), cab1 - cab0, Y(6.15)); tnPlanks(g, cab0, Y(10), cab1 - cab0, Y(6.15), 77); }
    g.fillStyle = '#0a0604'; tnArchWin(g, 121.6 * T, Y(10.4), Y(12.4), .95 * T); g.fill(); { const gl = g.createLinearGradient(0, Y(10.45), 0, Y(12.4)); gl.addColorStop(0, '#d89040'); gl.addColorStop(1, '#7a2a10'); g.fillStyle = gl; tnArchWin(g, 121.6 * T, Y(10.47), Y(12.35), .88 * T); g.fill(); } // the firelight inside
    g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; tnArchWin(g, 121.6 * T, Y(10.47), Y(12.35), .88 * T); g.stroke();
    g.fillStyle = '#7a6438'; tnRR(g, 123.4 * T, Y(14.2), Y(1.3), Y(.5), 3); g.fill(); g.fillStyle = '#1a1208'; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1847', 124.05 * T, Y(14.45));
    // the boiler: from above a long round top, from the side a big dark cylinder with tarnished bands
    { const gr = g.createLinearGradient(0, Y(7), 0, Y(10.05)); gr.addColorStop(0, '#0c0d10'); gr.addColorStop(.42, '#3e424e'); gr.addColorStop(.7, '#1c1e24'); gr.addColorStop(1, '#0a0b0d'); g.fillStyle = gr; g.fillRect(b0, Y(7), b1 - b0, Y(3.05)); }
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(15.25)); gr.addColorStop(0, '#2c3038'); gr.addColorStop(.25, '#15171b'); gr.addColorStop(1, '#08090a'); g.fillStyle = gr; g.fillRect(b0, Y(10), b1 - b0, Y(5.25)); }
    for (let x = 127.5; x < 143; x += 3) { g.fillStyle = '#6a5838'; g.fillRect(x * T, Y(7), 3, Y(8.25)); g.fillStyle = 'rgba(200,210,240,.25)'; g.fillRect(x * T, Y(8.1), 3, Y(.4)); }
    for (let k = 0; k < 10; k++) { const x = b0 + hash(k, 31) * (b1 - b0), gr = g.createLinearGradient(0, Y(10.3), 0, Y(14)); gr.addColorStop(0, 'rgba(110,62,30,.3)'); gr.addColorStop(1, 'rgba(110,62,30,0)'); g.fillStyle = gr; g.fillRect(x, Y(10.3), 3, Y(3.7)); } // rust
    g.fillStyle = '#8a7a5a'; g.fillRect(b0, Y(12), b1 - b0, 2); // the handrail
    { const gr = g.createLinearGradient(0, Y(7), 0, Y(15.25)); gr.addColorStop(0, '#08090a'); gr.addColorStop(.5, '#1a1c22'); gr.addColorStop(1, '#050506'); g.fillStyle = gr; g.fillRect(b1, Y(7), sb1 - b1, Y(8.25)); } // the smokebox
    g.fillStyle = '#22242a'; g.fillRect(sb1 - 6, Y(7.1), 6, Y(8.1));
    g.fillStyle = '#3a1410'; g.fillRect(b0, Y(15.25), sb1 - b0, Y(.15)); g.fillStyle = TN_RED; g.fillRect(b0, Y(15.25), sb1 - b0, 2);
    g.fillStyle = '#2a0e0a'; g.fillRect(b0 + 4, Y(15.4), sb1 - b0 - 8, Y(.8)); // the frames
    for (const x of [129, 132, 135]) { const cy = Y(TN_RAIL - 1.2); g.fillStyle = '#3a1410'; g.beginPath(); g.arc(x * T, cy, 1.33 * T, Math.PI, 0); g.lineTo(x * T + 1.33 * T, Y(15.4)); g.lineTo(x * T - 1.33 * T, Y(15.4)); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 1; g.beginPath(); g.arc(x * T, cy, 1.33 * T, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); } // splashers over the drivers
    g.fillStyle = '#121316'; tnRR(g, 137 * T, Y(15.4), 2.2 * T, Y(1.2), 6); g.fill(); g.fillStyle = TN_BRASS; g.fillRect(137 * T, Y(15.45), 4, Y(1.1)); g.fillRect(139.2 * T - 4, Y(15.45), 4, Y(1.1)); // the cylinder
    // domes, bell and the tall old chimney, rising above the boiler
    const dome = (x, w, h, col, hi) => { g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(x * T + 3, Y(8.6), w * T, 6, 0, 0, 6.3); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo((x - w) * T, Y(8.65)); g.quadraticCurveTo((x - w) * T, Y(8.65 - h), x * T, Y(8.65 - h)); g.quadraticCurveTo((x + w) * T, Y(8.65 - h), (x + w) * T, Y(8.65)); g.fill(); g.fillStyle = hi; g.beginPath(); g.ellipse((x - w * .3) * T, Y(8.65 - h * .7), w * T * .25, h * T * .2, 0, 0, 6.3); g.fill(); };
    dome(130.5, .55, 1.0, '#16171c', 'rgba(200,210,240,.2)'); dome(134.5, .6, 1.3, '#6a5634', 'rgba(220,225,255,.35)');
    { const bx = 132.5 * T, by = Y(7.5); g.strokeStyle = '#3a3020'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx - 8, by + 8); g.lineTo(bx - 6, by - 6); g.lineTo(bx + 6, by - 6); g.lineTo(bx + 8, by + 8); g.stroke(); g.fillStyle = '#7a6438'; g.beginPath(); g.moveTo(bx - 5, by + 2); g.quadraticCurveTo(bx - 5, by - 5, bx, by - 5); g.quadraticCurveTo(bx + 5, by - 5, bx + 5, by + 2); g.lineTo(bx + 6.5, by + 4); g.lineTo(bx - 6.5, by + 4); g.fill(); } // the bell
    { const cx = 141.5 * T; g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(cx + 3, Y(8.6), 16, 6, 0, 0, 6.3); g.fill(); g.fillStyle = '#0c0d10'; // a tall balloon chimney, like the oldest engines
      g.beginPath(); g.moveTo(cx - 12, Y(8.7)); g.lineTo(cx - 7, Y(8.1)); g.lineTo(cx - 7, Y(6.2)); g.quadraticCurveTo(cx - 22, Y(5.6), cx - 20, Y(4.9)); g.lineTo(cx + 20, Y(4.9)); g.quadraticCurveTo(cx + 22, Y(5.6), cx + 7, Y(6.2)); g.lineTo(cx + 7, Y(8.1)); g.lineTo(cx + 12, Y(8.7)); g.fill();
      g.fillStyle = '#26282e'; g.fillRect(cx - 21, Y(4.82), 42, 5); g.fillStyle = 'rgba(200,210,240,.15)'; g.fillRect(cx - 4, Y(6.3), 3, Y(1.8)); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(cx + k * 7, Y(4.95)); g.lineTo(cx + k * 3, Y(6.1)); g.stroke(); } }
    { const lx = 144.6 * T, ly = Y(7.2); g.fillStyle = '#0c0d10'; g.fillRect(lx - 5, ly + 18, 10, 8); g.fillStyle = '#2a2420'; tnRR(g, lx - 13, ly - 4, 24, 22, 3); g.fill(); g.fillStyle = '#3a3028'; g.beginPath(); g.moveTo(lx - 14, ly - 4); g.lineTo(lx - 1, ly - 12); g.lineTo(lx + 12, ly - 4); g.fill(); g.fillStyle = '#ffe6a0'; g.fillRect(lx + 8, ly, 4, 14); g.fillStyle = '#6a5838'; g.fillRect(lx - 13, ly - 4, 24, 2); } // the box headlamp
    g.fillStyle = TN_RED; g.fillRect(145.4 * T, Y(15.45), 1.8 * T, Y(.75));
    for (const y of [15.65, 16.0]) { g.fillStyle = '#1e1e24'; g.fillRect(147.2 * T, Y(y) - 2, 8, 4); g.fillStyle = '#3a3a42'; g.beginPath(); g.ellipse(147.2 * T + 9, Y(y), 2.5, 5, 0, 0, 6.3); g.fill(); } // buffers
    g.fillStyle = '#2a1a10'; g.beginPath(); g.moveTo(145.6 * T, Y(16.2)); g.lineTo(147.2 * T, Y(16.2)); g.lineTo(148.8 * T, Y(TN_RAIL)); g.lineTo(145.6 * T, Y(TN_RAIL)); g.fill(); // the cowcatcher, of old wooden slats
    g.strokeStyle = '#120a06'; g.lineWidth = 2; for (let k = 0; k < 7; k++) { const x = 145.8 * T + k * 8; g.beginPath(); g.moveTo(x, Y(16.25)); g.lineTo(x + 8 + k * 4, Y(TN_RAIL) - 1); g.stroke(); }
    g.fillStyle = '#0a0a0c'; g.fillRect(cab0 + 4, Y(16.15), cab1 - cab0 - 8, Y(.35));
    g.fillStyle = '#7a6438'; g.fillRect(126.4 * T, Y(6.4), 4, Y(.8)); g.beginPath(); g.ellipse(126.4 * T + 2, Y(6.35), 4, 2, 0, 0, 6.3); g.fill(); // the whistle
  }

  // ---------- the inside of the cars (seen through the open side when you walk in), painted once; its windows are holes that show the night ----------
  function tnCarIn(g, c) {
    const T = TILE, X0 = c.x0 * T, X1 = c.x1 * T, W = X1 - X0, Y = v => v * T, F = v => (v + 1) * T, cab = c.k === 'cab';
    g.fillStyle = '#100c0c'; g.fillRect(X0, Y(10.0), W, Y(.22)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(10.2), W, 1.5); // the ceiling beam, under the roof
    { const gr = g.createLinearGradient(0, Y(10.22), 0, Y(12)); if (cab) { gr.addColorStop(0, '#2a2018'); gr.addColorStop(1, '#140e0a'); } else if (c.k === 'sleep') { gr.addColorStop(0, '#3e2416'); gr.addColorStop(1, '#22120a'); } else { gr.addColorStop(0, '#3a1a12'); gr.addColorStop(1, '#1e0c08'); } g.fillStyle = gr; g.fillRect(X0, Y(10.22), W, Y(1.78)); tnPlanks(g, X0, Y(10.22), W, Y(1.78), c.x0 + 40); }
    const bar = c.k === 'salon' ? [74.5, 79.5] : null, wins = cab ? [121.8] : c.k === 'sleep' ? [] : tnWins(c).filter(x => !bar || x < bar[0] || x > bar[1]);
    const wy0 = Y(10.38), wy1 = Y(11.7), whw = (c.k === 'obs' ? .58 : cab ? .7 : .46) * T;
    g.save(); g.globalCompositeOperation = 'destination-out'; for (const wx of wins) { tnArchWin(g, wx * T, wy0, wy1, whw); g.fill(); } g.restore();
    for (const wx of wins) { const cx = wx * T; g.fillStyle = 'rgba(30,40,70,.25)'; tnArchWin(g, cx, wy0, wy1, whw); g.fill(); g.strokeStyle = TN_BRASS; g.lineWidth = 2.5; tnArchWin(g, cx, wy0, wy1, whw); g.stroke(); g.fillStyle = '#140a08'; g.fillRect(cx - 1, wy0 + 2, 2, wy1 - wy0 - 2); g.fillRect(cx - whw, (wy0 + wy1) / 2, whw * 2, 2);
      if (!cab) { g.fillStyle = '#3e1216'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (whw + 4), wy0 - 2); g.quadraticCurveTo(cx + s * whw * .4, wy0 + 6, cx + s * whw * .7, wy1 - 10); g.lineTo(cx + s * whw * .8, wy1 - 4); g.lineTo(cx + s * whw * .95, wy1 - 8); g.lineTo(cx + s * (whw + 3), wy1 + 2); g.closePath(); g.fill(); } } }
    for (const h of TN_HATCH) if (h > c.x0 && h < c.x1) { g.fillStyle = '#050506'; g.fillRect(h * T + 4, Y(10.0), 2 * T - 8, Y(.3)); tnLadder(g, h * T + 12, h * T + 2 * T - 12, Y(10.05), Y(12.0)); } // the hatch's ladder up through the ceiling
    if (!cab) {
      for (let k = 0; k + 1 < wins.length; k++) { const sx = (wins[k] + wins[k + 1]) / 2 * T, sy = Y(10.6); g.fillStyle = '#6a5838'; g.fillRect(sx - 1.5, sy + 4, 3, 9); g.fillRect(sx - 5, sy + 11, 10, 2); g.fillStyle = 'rgba(230,220,190,.55)'; g.beginPath(); g.moveTo(sx - 3, sy + 4); g.lineTo(sx - 2, sy - 5); g.lineTo(sx + 2, sy - 5); g.lineTo(sx + 3, sy + 4); g.fill(); } // oil lamps on the wall (their light flickers, see tnGround)
      g.fillStyle = TN_BRASS; g.fillRect(X0, Y(11.78), W, 2);
      g.strokeStyle = 'rgba(200,200,210,.18)'; g.lineWidth = .7; for (const cx of [X0 + 2, X1 - 2]) for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(cx, Y(10.25)); g.lineTo(cx + (cx < X0 + 10 ? 1 : -1) * (8 + k * 4), Y(10.25) + 3 + k * 3); g.stroke(); } // cobwebs in the corners
    }
    g.fillStyle = '#0e0806'; g.fillRect(X0, Y(11.92), W, Y(.08));
    { const gr = g.createLinearGradient(0, Y(12), 0, Y(16)); if (cab) { gr.addColorStop(0, '#1e1e22'); gr.addColorStop(1, '#34363c'); } else { gr.addColorStop(0, '#220a0c'); gr.addColorStop(1, '#3e1214'); } g.fillStyle = gr; g.fillRect(X0, Y(12), W, Y(4)); }
    if (cab) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; for (let x = X0 + 8; x < X1; x += 10) for (let y = Y(12.2); y < Y(16); y += 10) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 4); g.stroke(); } }
    else { g.fillStyle = 'rgba(143,118,70,.16)'; for (let x = X0 + 10; x < X1 - 4; x += 22) for (const y of [12.7, 13.6, 14.5, 15.4]) { const py = Y(y) + ((x / 22) % 2 ? 6 : 0); g.beginPath(); g.moveTo(x, py - 4); g.lineTo(x + 5, py); g.lineTo(x, py + 4); g.lineTo(x - 5, py); g.fill(); } g.fillStyle = 'rgba(143,118,70,.3)'; g.fillRect(X0, Y(12.35), W, 1.5); g.fillRect(X0, Y(15.85), W, 1.5);
      for (let k = 0; k < W / 60; k++) { g.fillStyle = 'rgba(120,90,70,.12)'; g.beginPath(); g.ellipse(X0 + hash(k, c.x0) * W, Y(13.4 + hash(c.x0, k) * 2), 14 + hash(k, 4) * 20, 5, 0, 0, 6.3); g.fill(); } } // worn patches
    g.fillStyle = '#22100c'; g.fillRect(X0, Y(16), W, Y(.35)); g.fillStyle = TN_BRASS; g.fillRect(X0, Y(16), W, 2); // the cut edge of the near wall
    for (const x of [X0, X1 - 4]) { g.fillStyle = '#140806'; g.fillRect(x, Y(10.0), 4, Y(6)); }
    const chair = (x, col) => { const px = x * T; g.fillStyle = '#140a06'; g.fillRect(px - 9, F(11.95), 2, 8); g.fillRect(px + 7, F(11.95), 2, 8); g.fillStyle = col; tnRR(g, px - 10, F(10.85), 20, Y(.8), 6); g.fill(); tnRR(g, px - 11, F(11.55), 22, Y(.45), 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(px - 7, F(10.95), 3, Y(.55)); g.fillStyle = TN_BRASS; g.fillRect(px - 11, F(11.98), 22, 1.5); };
    if (c.k === 'obs') {
      for (const x of [8, 12, 16, 20, 24]) { chair(x + .5, '#1e3a2a'); const tx = (x + 2.5) * T; g.fillStyle = '#2a160a'; g.fillRect(tx - 1.5, F(11.7), 3, Y(.55)); g.fillStyle = '#3e2412'; g.beginPath(); g.ellipse(tx, F(11.7), 8, 3, 0, 0, 6.3); g.fill(); }
      { const px = (c.x0 + .9) * T; g.fillStyle = '#3a2010'; g.fillRect(px - 7, F(11.6), 14, Y(.55)); g.strokeStyle = '#2a2a1a'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) { const a = -2.6 + k * .4; g.beginPath(); g.moveTo(px, F(11.6)); g.quadraticCurveTo(px + Math.cos(a) * 8, F(11.6) + Math.sin(a) * 14, px + Math.cos(a) * 12, F(11.5) + Math.sin(a) * 10 + 6); g.stroke(); } } // a dead plant in its pot
    } else if (c.k === 'dine') {
      for (const x of [33, 38, 43, 48]) { chair(x - .5, '#4a141a'); chair(x + 1.5, '#4a141a'); const tx = (x + .5) * T; g.fillStyle = '#b8b0a0'; tnRR(g, tx - 15, F(11.3), 30, Y(.55), 3); g.fill(); g.fillStyle = '#9a9282'; g.fillRect(tx - 15, F(11.6), 30, Y(.4)); g.fillStyle = 'rgba(90,40,30,.35)'; g.beginPath(); g.ellipse(tx + 5, F(11.45), 4, 1.6, 0, 0, 6.3); g.fill();
        g.fillStyle = '#6a5838'; g.fillRect(tx - 1, F(10.85), 2, Y(.45)); g.fillStyle = '#7a4a40'; g.beginPath(); g.moveTo(tx - 5, F(10.7)); g.lineTo(tx + 5, F(10.7)); g.lineTo(tx + 8, F(10.92)); g.lineTo(tx - 8, F(10.92)); g.fill(); } // table lamps
    } else if (c.k === 'salon') {
      { const px = 59 * T; g.fillStyle = '#060608'; g.beginPath(); g.moveTo(px, F(11.9)); g.lineTo(px, F(11.15)); g.quadraticCurveTo(px + 40, F(11.0), px + 2 * T, F(11.3)); g.lineTo(px + 2 * T, F(11.9)); g.fill(); g.beginPath(); g.moveTo(px + 6, F(11.12)); g.lineTo(px + 52, F(10.1)); g.lineTo(px + 54, F(10.2)); g.lineTo(px + 14, F(11.1)); g.fill(); // the grand piano, lid up
        g.fillStyle = '#b8b2a0'; g.fillRect(px + 2, F(11.75), 2 * T - 4, 4); g.fillStyle = '#060608'; for (let k = 0; k < 18; k++) if (k % 7 !== 2 && k % 7 !== 6) g.fillRect(px + 5 + k * 3.3, F(11.75), 1.6, 2.5); g.fillRect(px + 6, F(11.9), 3, 8); g.fillRect(px + 2 * T - 9, F(11.9), 3, 8); g.fillRect(px + 22, F(12.15), 22, 5);
        g.fillStyle = 'rgba(220,210,190,.5)'; g.fillRect(px + 26, F(10.75), 12, 8); }
      for (const x of [65, 70]) { const px = x * T, w = 2 * T; g.fillStyle = '#3a0c16'; tnRR(g, px, F(10.85), w, Y(.75), 8); g.fill(); tnRR(g, px - 3, F(11.45), w + 6, Y(.5), 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.3)'; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(px + k * w / 4, F(11.15), 1.5, 0, 6.3); g.fill(); } g.fillStyle = TN_BRASS; g.fillRect(px - 3, F(11.93), w + 6, 1.5); g.fillStyle = '#140a06'; g.fillRect(px, F(11.95), 3, 6); g.fillRect(px + w - 3, F(11.95), 3, 6); } // sofas
      { const a = 74.6 * T, b = 79.4 * T; g.fillStyle = '#1e0e08'; g.fillRect(a, Y(10.35), b - a, Y(1.4)); for (const y of [11.0, 11.65]) { g.fillStyle = '#3a2010'; g.fillRect(a + 3, Y(y), b - a - 6, 3); for (let x = a + 6; x < b - 6; x += 7) { if (hash(x, y * 7) < .18) continue; const h = 8 + hash(x, y * 10) * 6; g.fillStyle = ['#1e3a22', '#4a1a12', '#6a5a2a', '#2a1e4a', '#8a8470'][Math.floor(hash(y * 10, x) * 5)]; g.fillRect(x, Y(y) - h, 4, h); g.fillRect(x + 1, Y(y) - h - 3, 2, 3); } } g.strokeStyle = TN_BRASS; g.lineWidth = 2; g.strokeRect(a, Y(10.35), b - a, Y(1.4)); // dusty bottles behind the bar
        g.fillStyle = '#2e160a'; g.fillRect(75 * T, F(11.2), 4 * T, Y(.8)); g.fillStyle = '#8a8476'; g.fillRect(75 * T - 3, F(11.12), 4 * T + 6, 4); g.fillStyle = TN_BRASS; g.fillRect(75 * T, F(11.95), 4 * T, 2); }
      { const cx = 56.75 * T, cy = Y(10.95); g.fillStyle = '#2a160a'; tnRR(g, cx - 10, cy - 11, 20, 24, 4); g.fill(); g.fillStyle = '#c8bea0'; g.beginPath(); g.arc(cx, cy - 1, 7.5, 0, 6.3); g.fill(); g.strokeStyle = '#1a0e08'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy - 1); g.lineTo(cx, cy - 7.5); g.moveTo(cx, cy - 1); g.lineTo(cx + .6, cy - 6); g.stroke(); } // a clock stopped at midnight
      { const cx = 68 * T; g.fillStyle = '#6a5838'; g.beginPath(); g.ellipse(cx, Y(10.45), 14, 3.5, 0, 0, 6.3); g.fill(); for (let k = -2; k <= 2; k++) { g.fillStyle = k === 1 ? '#3a3428' : '#d8ccaa'; g.fillRect(cx + k * 5 - 1, Y(10.22), 2, 5); } } // a chandelier, one candle out
    } else if (c.k === 'sleep') {
      for (let x = c.x0 + 1.8, n = 1; x < c.x1 - 1.5; x += 2.6, n++) { if (TN_HATCH.some(h => x > h - .8 && x < h + 2.8)) continue; const px = x * T, ajar = n === 4; g.fillStyle = '#2e180c'; g.fillRect(px - 15, Y(10.35), 30, Y(1.65)); g.strokeStyle = TN_BRASS; g.lineWidth = 1.5; g.strokeRect(px - 15, Y(10.35), 30, Y(1.65)); // compartment doors with frosted glass; one is ajar
        if (ajar) { g.fillStyle = '#020102'; g.fillRect(px - 15, Y(10.35), 9, Y(1.65)); }
        g.fillStyle = '#6a6252'; g.fillRect(px - 10 + (ajar ? 6 : 0), Y(10.5), 20 - (ajar ? 6 : 0), Y(.7)); g.fillStyle = TN_BRASS; g.fillRect(px - 4, Y(11.35), 8, 6); g.fillStyle = '#1a0e06'; g.font = 'bold 6px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), px, Y(11.35) + 3.2); }
      for (const x of [90, 100]) { const px = x * T; g.fillStyle = '#3a2210'; g.fillRect(px + 2, F(11.25), 28, Y(.75)); g.fillStyle = '#2a160a'; g.fillRect(px + 2, F(11.25), 28, 4); g.fillStyle = TN_BRASS; for (const [a, b] of [[2, 11.25], [26, 11.25], [2, 11.85], [26, 11.85]]) g.fillRect(px + a, F(b), 4, 4); } // steamer trunks
    } else if (cab) {
      const px = 125 * T; g.fillStyle = '#121316'; g.fillRect(px, Y(10.3), T, Y(5.7)); g.fillStyle = TN_BRASS; g.fillRect(px, Y(10.3), 3, Y(5.7)); // the boiler's back: gauges, the regulator, the firebox door
      for (const [x, y] of [[.4, 10.8], [.75, 11.3]]) { g.fillStyle = '#8a7a50'; g.beginPath(); g.arc(px + x * T, Y(y), 6, 0, 6.3); g.fill(); g.fillStyle = '#c8c0a8'; g.beginPath(); g.arc(px + x * T, Y(y), 4.5, 0, 6.3); g.fill(); }
      g.strokeStyle = TN_BRASS; g.lineWidth = 3; g.beginPath(); g.moveTo(px + 4, Y(12.2)); g.lineTo(px - 14, Y(12.4)); g.stroke(); g.fillStyle = '#5a1a12'; g.beginPath(); g.arc(px - 14, Y(12.4), 3, 0, 6.3); g.fill();
      g.fillStyle = '#050506'; tnRR(g, px + 3, Y(12.95), T - 6, Y(1.1), 4); g.fill();
      g.fillStyle = '#2a1a0e'; g.fillRect(120 * T, Y(14.4), 6, Y(1.1)); g.fillStyle = '#3a3c42'; g.beginPath(); g.moveTo(120 * T - 4, Y(15.5)); g.lineTo(120 * T + 10, Y(15.5)); g.lineTo(120 * T + 8, Y(15.85)); g.lineTo(120 * T - 2, Y(15.85)); g.fill(); // a shovel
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
  const tnNearTop = u => (12.0 - Math.sin(u * .008 + 1) * .55 - Math.sin(u * .021 + 4) * .25) * TILE;
  function tnScene(c, V, d, time, S) {
    const T = TILE, xa = V.x - 4, xb = V.x + V.w + 4, ya = V.y - 4, yb = V.y + V.h + 4, R = TN_RAIL, sil = (f, step, top, col, bottom) => { c.fillStyle = col; c.beginPath(); c.moveTo(xa, bottom); for (let x = xa; x <= xb + step; x += step) c.lineTo(x, top(x + d * f)); c.lineTo(xb + step, bottom); c.closePath(); c.fill(); };
    const cells = (f, cw, fn) => { const i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) fn(i, i * cw - d * f); };
    { const gr = c.createLinearGradient(0, -2 * T, 0, 13 * T); gr.addColorStop(0, '#04060e'); gr.addColorStop(.6, '#0e1426'); gr.addColorStop(1, '#1c2440'); c.fillStyle = gr; c.fillRect(xa, ya, xb - xa, yb - ya); }
    if (S.dawn > 0) { const gr = c.createLinearGradient(0, -2 * T, 0, 13 * T); gr.addColorStop(0, `rgba(70,90,150,${S.dawn * .8})`); gr.addColorStop(.7, `rgba(220,140,120,${S.dawn * .8})`); gr.addColorStop(1, `rgba(255,200,140,${S.dawn * .9})`); c.fillStyle = gr; c.fillRect(xa, ya, xb - xa, yb - ya); }
    for (let k = 0; k < 70; k++) { const sx = V.x + hash(k, 51) * V.w, sy = -2 * T + hash(51, k) * 9 * T, tw = .45 + .55 * Math.abs(Math.sin(time * (.6 + hash(k, 52) * 2) + k)); c.fillStyle = `rgba(220,228,255,${(.25 + hash(k, 53) * .6) * tw * (1 - S.dawn)})`; c.fillRect(sx, sy, hash(k, 54) > .85 ? 2 : 1.2, hash(k, 54) > .85 ? 2 : 1.2); } // stars
    { const mx = V.x + V.w * .74, my = 2.0 * T, gl = c.createRadialGradient(mx, my, 0, mx, my, 110); gl.addColorStop(0, 'rgba(220,228,255,.35)'); gl.addColorStop(1, 'rgba(220,228,255,0)'); c.fillStyle = gl; c.fillRect(mx - 110, my - 110, 220, 220);
      c.fillStyle = '#e8ecf4'; c.beginPath(); c.arc(mx, my, 17, 0, 6.3); c.fill(); c.fillStyle = 'rgba(150,160,185,.45)'; for (const [a, b, r] of [[-5, -4, 4], [6, 3, 3], [-2, 8, 2.5], [7, -7, 2]]) { c.beginPath(); c.arc(mx + a, my + b, r, 0, 6.3); c.fill(); } } // the moon
    cells(.025, 380, (i, x) => { if (hash(i, 61) < .3) return; const y = (.2 + hash(i, 63) * 4.2) * T, s = .8 + hash(i, 64) * .9; for (let k = 0; k < 6; k++) { const ex = x + (k - 2.5) * 26 * s, ey = y + Math.abs(k - 2.5) * 3 * s, rx = (30 - Math.abs(k - 2.5) * 5) * s, ry = (11 - Math.abs(k - 2.5) * 2) * s; c.fillStyle = 'rgba(26,32,52,.85)'; c.beginPath(); c.ellipse(ex, ey, rx, ry, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(120,135,170,.18)'; c.beginPath(); c.ellipse(ex, ey - ry * .5, rx * .8, ry * .35, 0, 0, 6.3); c.fill(); } }); // clouds, their tops lit by the moon
    if (S.flash > 0) { c.fillStyle = `rgba(170,185,230,${S.flash * .35})`; c.fillRect(xa, ya, xb - xa, 11 * T - ya); }
    sil(.06, 10, tnFarTop, '#141a2c', 18 * T);
    c.strokeStyle = 'rgba(120,135,175,.35)'; c.lineWidth = 1.2; c.beginPath(); for (let x = xa; x <= xb + 10; x += 10) c.lineTo(x, tnFarTop(x + d * .06) + 1); c.stroke(); // moonlight on the ridges
    sil(.16, 8, tnMidTop, '#0e1320', 18 * T);
    cells(.16, 1300, (i, x) => { const r = hash(i, 71); if (r < .35) return; const t2 = tnMidTop(i * 1300); c.fillStyle = '#0a0e18';
      if (r > .72) { c.fillRect(x - 10, t2 - 46, 20, 46); c.fillRect(x - 14, t2 - 50, 6, 6); c.fillRect(x - 2, t2 - 50, 6, 6); c.fillRect(x + 8, t2 - 50, 6, 6); c.fillRect(x + 10, t2 - 30, 18, 30); if (Math.sin(time * .7 + i) > -.6) { c.fillStyle = '#d89a48'; c.fillRect(x - 2, t2 - 36, 3, 5); } } // a ruined tower with one window lit
      else { c.beginPath(); c.moveTo(x - 4, t2); c.lineTo(x - 4, t2 - 34); c.lineTo(x, t2 - 52); c.lineTo(x + 4, t2 - 34); c.lineTo(x + 4, t2); c.fill(); c.fillRect(x + 4, t2 - 18, 22, 18); c.beginPath(); c.moveTo(x + 2, t2 - 18); c.lineTo(x + 15, t2 - 28); c.lineTo(x + 28, t2 - 18); c.fill(); } }); // a chapel on the hill
    sil(.28, 8, tnNearTop, '#0b0f18', 18 * T);
    cells(.28, 700, (i, x) => { if (hash(i, 81) < .55) return; const t2 = tnNearTop(i * 700); c.fillStyle = '#080b12'; c.fillRect(x - 10, t2 - 14, 20, 14); c.beginPath(); c.moveTo(x - 13, t2 - 14); c.lineTo(x, t2 - 24); c.lineTo(x + 13, t2 - 14); c.fill(); if (hash(i, 82) > .4) { c.fillStyle = '#c88a40'; c.fillRect(x - 5, t2 - 9, 4, 4); } }); // a lonely cottage, a candle in its window
    cells(.35, 900, (i, x) => { const y = (13.0 + hash(i, 85) * .8) * T, w = 260 + hash(i, 86) * 200; const gr = c.createRadialGradient(x, y, 0, x, y, w * .5); gr.addColorStop(0, 'rgba(120,135,170,.16)'); gr.addColorStop(1, 'rgba(120,135,170,0)'); c.fillStyle = gr; c.save(); c.translate(x, y); c.scale(1, .22); c.beginPath(); c.arc(0, 0, w * .5, 0, 6.3); c.restore(); c.fill(); }); // fog on the fields
    { c.fillStyle = '#080b10'; c.fillRect(xa, 13.4 * T, xb - xa, 5 * T); }
    cells(.45, 30, (i, x) => { const r = hash(i, 91); if (r < .35) return; x += hash(i, 92) * 14; const y = (14.4 + hash(i, 93) * .5) * T, s = .8 + hash(i, 94) * .7; c.fillStyle = '#05070c';
      if (r > .78) { c.strokeStyle = '#05070c'; c.lineWidth = 2.5 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 30 * s); c.moveTo(x, y - 18 * s); c.lineTo(x - 10 * s, y - 30 * s); c.lineTo(x - 13 * s, y - 36 * s); c.moveTo(x, y - 24 * s); c.lineTo(x + 9 * s, y - 34 * s); c.moveTo(x, y - 30 * s); c.lineTo(x + 3 * s, y - 40 * s); c.stroke(); c.lineCap = 'butt'; } // a bare dead tree
      else for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - (36 - k * 10) * s); c.lineTo(x + (10 - k * 2) * s, y - (16 - k * 10) * s); c.lineTo(x - (10 - k * 2) * s, y - (16 - k * 10) * s); c.fill(); } });
    { const f = .8, cw = 320; c.strokeStyle = 'rgba(60,66,84,.8)'; c.lineWidth = 1; cells(f, cw, (i, x) => { for (const dy of [0, 8]) { c.beginPath(); c.moveTo(x - 12, 6.25 * T + dy); c.quadraticCurveTo(x + cw / 2, 6.75 * T + dy, x + cw - 12, 6.25 * T + dy); c.stroke(); } });
      cells(f, cw, (i, x) => { c.fillStyle = '#06080c'; c.fillRect(x - 2, 6.0 * T, 4, 9.6 * T); c.fillRect(x - 14, 6.15 * T, 28, 3); if (hash(i, 95) > .7) { const cy = 6.15 * T; c.beginPath(); c.ellipse(x + 8, cy - 4, 4, 3, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(x + 11, cy - 7, 2, 0, 6.3); c.fill(); c.beginPath(); c.moveTo(x + 4, cy - 4); c.lineTo(x - 1, cy - 1); c.lineTo(x + 5, cy - 2); c.fill(); } }); } // telegraph poles and wires; a crow on some
    { c.fillStyle = '#0c120e'; c.fillRect(xa, (R - 1.6) * T, xb - xa, 1.7 * T); c.fillStyle = '#101a12'; cells(.95, 12, (i, x) => { const y = (R - 1.2 + hash(i, 101)) * T; c.fillRect(x, y - 4, 2, 4); c.fillRect(x + 3, y - 6, 2, 6); }); }
    { c.fillStyle = '#1e1e22'; c.fillRect(xa, R * T, xb - xa, .98 * T); cells(1, 26, (i, x) => { c.fillStyle = '#1a1210'; c.fillRect(x, (R + .05) * T, 14, 7); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(x + 4, (R + .4) * T, 6 + hash(i, 5) * 8, 3); }); // ballast and sleepers
      c.fillStyle = '#4a4e5a'; c.fillRect(xa, R * T - 2, xb - xa, 5); c.fillStyle = '#a8b0c4'; c.fillRect(xa, R * T - 2, xb - xa, 1.2); }
    { const gr = c.createLinearGradient(0, (R + 1) * T, 0, (R + 2.3) * T); gr.addColorStop(0, '#16140e'); gr.addColorStop(1, '#0a0e0a'); c.fillStyle = gr; c.fillRect(xa, (R + 1) * T, xb - xa, 1.3 * T); c.fillStyle = '#080b09'; c.fillRect(xa, (R + 2.3) * T, xb - xa, Math.max(0, yb - (R + 2.3) * T));
      cells(1.35, 130, (i, x) => { c.fillStyle = '#040505'; c.fillRect(x - 3, (R + 1.9) * T, 6, 1.1 * T); c.fillStyle = 'rgba(30,30,30,.8)'; c.fillRect(x - 3, (R + 2.15) * T, 130, 2); if (hash(i, 121) > .6) { c.fillStyle = '#050806'; c.beginPath(); c.ellipse(x + 60, (R + 3.2) * T, 30, 14, 0, 0, 6.3); c.fill(); } }); } // fence posts and bushes, close and fast
    if (S.dawn > 0) { c.fillStyle = `rgba(255,190,140,${S.dawn * .12})`; c.fillRect(xa, ya, xb - xa, yb - ya); }
  }

  // ---------- the story and its two dangers ----------
  // ph: 'tea' (passengers drinking tea) → 'flick' (the lamps flicker) → 'dark' (the light goes out; they vanish) → 'play' (bridges and the Shadow, one after another) → 'fire' (the cab: keep the fire alive) → 'won'
  function tnEnter() {
    city.tn = { d: 0, v: 1, cut: TN_PIECES.map(() => 0), smk: [], clk: .6, toot: 6, chug: 3, streak: [], flash: 0, bolt: 12 + Math.random() * 8, rumble: 0,
      ph: 'tea', pt: 0, lives: 3, hurt: 0, fade: 0, cp: { x: 2.4, y: 13.6 }, sign: null, next: 0, kind: 'bridge', bridge: null, warn: 0, waitB: false, flood: 0, floodT: 0, heat: .35, goal: 0, mobs: [], mobT: 4, dawn: 0, backT: 0, puffs: [] };
    tnSign('EL EXPRESO REAL', 'Medianoche. Los pasajeros toman el té...', 'tea', 4.5);
  }
  function tnSign(title, sub, icon, dur) { const S = city.tn; S.sign = { title, sub, icon, t: 0, dur: dur || 3.5 }; tnSnd('ding'); }
  const tnOnRoof = d => d.y < 10.4 * TILE || !!d.fly;
  const tnInside = d => !d.fly && d.y > 11.4 * TILE && d.x < TN_TENDER.x0 * TILE; // in a car, a gap's floor or the balcony (not the cab)
  function tnHit(S) {
    const d = dragon; if (d.inv > 0 || S.fade > 0 || S.ph === 'won') return;
    S.lives--; S.hurt = .6; d.inv = 2; tnSnd('hit');
    for (let i = 0; i < 10; i++) smoke.push({ x: d.x, y: d.y - 6, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 30, life: 0, max: .7, size: 3 });
    if (S.lives <= 0) S.fade = 1.4;
  }
  function tnRespawn(S) { // you hold on just in time: back to the last ladder you passed, with your three lanterns lit again
    const d = dragon; d.x = S.cp.x * TILE; d.y = S.cp.y * TILE; d.vx = d.vy = 0; S.lives = 3; d.inv = 2; S.bridge = null; S.waitB = false; S.flood = 0; S.floodT = 0; S.warn = 0; S.next = 5; S.mobs = [];
    if (S.ph === 'fire') S.heat = Math.max(S.heat, .5);
    tnSign('TE SUJETAS A TIEMPO', 'Vuelves a la última escalera', 'lantern', 2.6);
  }
  function tnUpdate(dt) {
    const S = city && city.tn; if (!S) return; const T = TILE, d = dragon;
    // the train's speed: steady, except at the end, where it follows the fire in the boiler
    const vT = S.ph === 'won' ? 0 : S.ph === 'fire' ? .15 + .85 * Math.min(1, S.heat / .55) : 1; S.v += (vT - S.v) * Math.min(1, dt * (S.ph === 'won' ? .35 : 1.2));
    S.d += TN_SPD * S.v * dt;
    for (let i = 0; i < TN_PIECES.length; i++) { const P = TN_PIECES[i], inside = d.y > 10.45 * T && d.x > P.a * T && d.x < P.b * T && !d.fly; S.cut[i] += ((inside ? 1 : 0) - S.cut[i]) * Math.min(1, dt * 9); }
    if (!d.fly && d.y > 11.5 * T) { for (const [a, b] of TN_GAPS) if (d.x > a * T && d.x < b * T) S.cp = { x: (a + b) / 2, y: 14 }; if (d.x > TN_CAB.x0 * T && d.x < TN_CAB.x1 * T) S.cp = { x: 121, y: 14 }; } // the last ladder you passed is where you come back
    // smoke, embers, steam, wind
    if (Math.random() < dt * 14 * S.v) S.smk.push({ x: 141.5 * T + (Math.random() - .5) * 16, y: 4.9 * T, vx: -TN_SPD * .55 * S.v + (Math.random() - .5) * 30, vy: -50 - Math.random() * 30, r: 8, t: 0, max: 2.4 + Math.random() * .8 });
    if (Math.random() < dt * 6 * S.v) S.smk.push({ x: 141.5 * T + (Math.random() - .5) * 20, y: 4.9 * T, vx: -TN_SPD * .5 * S.v + (Math.random() - .5) * 60, vy: -90 - Math.random() * 60, r: 1.4, t: 0, max: .9 + Math.random() * .6, ember: true });
    if (Math.random() < dt * 2.5 * S.v) S.smk.push({ x: 137 * T, y: 16.4 * T, vx: -TN_SPD * .45 * S.v, vy: -10, r: 4, t: 0, max: .9, steam: true });
    for (const p of S.smk) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= Math.pow(p.ember ? .7 : .4, dt); if (!p.ember) p.r += (p.steam ? 14 : 22) * dt; }
    S.smk = S.smk.filter(p => p.t < p.max); if (S.smk.length > 110) S.smk.splice(0, S.smk.length - 110);
    if (Math.random() < dt * 6 * S.v) S.streak.push({ x: (view ? view.x + view.w + 20 : d.x + 300), y: (view ? view.y : 0) + Math.random() * (view ? view.h : 400), t: 0, len: 30 + Math.random() * 50 });
    for (const s of S.streak) { s.t += dt; s.x -= TN_SPD * 1.6 * S.v * dt; } S.streak = S.streak.filter(s => s.t < 1.2);
    for (const p of S.puffs) p.t += dt; S.puffs = S.puffs.filter(p => p.t < .8);
    // the sounds of the engine: the wheels on the rails, the chugging, the whistle and the bell now and then
    S.clk -= dt * S.v; if (S.clk <= 0) { S.clk = 1.0; tnSnd('clack'); }
    S.chug -= dt; if (S.chug <= 0) { S.chug = 9 + Math.random() * 7; if (S.v > .3) tnSnd('chug'); }
    S.toot -= dt; if (S.toot <= 0) { S.toot = 22 + Math.random() * 16; tnSnd(Math.random() < .35 ? 'bell' : 'whistle'); }
    S.bolt -= dt; if (S.bolt <= 0) { S.bolt = 16 + Math.random() * 14; S.flash = 1; S.rumble = 1.6 + Math.random(); } // lightning far away, with no rain: only its light and, later, its rumble
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * (S.flash > .5 ? 7 : 2.5));
    if (S.rumble > 0) { S.rumble -= dt; if (S.rumble <= 0) tnSnd('rumble'); }
    if (S.sign) { S.sign.t += dt; if (S.sign.t > S.sign.dur) S.sign = null; }
    S.hurt = Math.max(0, S.hurt - dt);
    if (S.fade > 0) { const was = S.fade; S.fade -= dt; if (was > .7 && S.fade <= .7) tnRespawn(S); if (S.fade < 0) S.fade = 0; }
    S.pt += dt;
    if (S.ph === 'tea' && (d.x > 37 * T || S.pt > 70)) { S.ph = 'flick'; S.pt = 0; tnSnd('drone'); }
    else if (S.ph === 'flick' && S.pt > 2.4) { S.ph = 'dark'; S.pt = 0; tnSnd('out'); }
    else if (S.ph === 'dark' && S.pt > 3.4) { S.ph = 'play'; S.pt = 0; S.next = 5; tnSnd('out'); tnSign('¿Y LOS PASAJEROS?', 'Ya no están... Llega a la locomotora', 'loco', 4.5); }
    if (S.ph === 'play') tnDangers(S, dt);
    if (S.bridge) { const B = S.bridge; B.x -= TN_SPD * S.v * dt; if (!B.hit && Math.abs(d.x - (B.x + B.w / 2)) < B.w / 2 + 6 && tnOnRoof(d)) { B.hit = true; tnHit(S); } if (B.x + B.w < -6 * T) S.bridge = null; }
    if (S.ph === 'play' && !d.fly && d.y > 11.5 * T && d.x > TN_CAB.x0 * T + 8 && d.x < TN_CAB.x1 * T) { S.ph = 'fire'; S.pt = 0; S.flood = 0; S.floodT = 0; S.warn = 0; S.heat = .35; S.mobT = 5; tnSnd('hiss'); tnSign('¡EL FUEGO SE APAGA!', 'Echa fuego en la caldera · quema las sombras', 'flame', 5); }
    if (S.ph === 'fire') tnFire(S, dt);
    if (S.ph === 'won') { S.dawn = Math.min(1, S.dawn + dt * .25); S.backT -= dt; if (S.backT <= 0) { S.backT = 99; travel('dungeon'); } }
  }
  function tnDangers(S, dt) { // one danger after another, each told by a sign: a BRIDGE (get off the roof) or the SHADOW (get out of the cars)
    const d = dragon, T = TILE;
    if (S.floodT > 0) { S.floodT -= dt; S.flood = Math.min(1, S.flood + dt * 1.6); if (S.floodT <= 0) S.next = 6 + Math.random() * 3; }
    else S.flood = Math.max(0, S.flood - dt * 1.2);
    if (S.flood > .6 && tnInside(d)) tnHit(S);
    if (S.warn > 0) { S.warn -= dt; if (S.warn <= 0) { if (S.kind === 'bridge') { S.bridge = { x: TN_LOCO_END * T + 2 * TN_SPD, w: 3.6 * T, hit: false }; S.waitB = true; } else { S.floodT = 5.5; tnSnd('whoosh'); } S.kind = S.kind === 'bridge' ? 'shadow' : 'bridge'; } return; }
    if (S.waitB) { if (!S.bridge || S.bridge.x + S.bridge.w < d.x - 2 * T) { S.waitB = false; S.next = 5 + Math.random() * 3; } return; }
    if (S.floodT > 0) return;
    S.next -= dt; if (S.next > 0) return;
    S.warn = 3.2;
    if (S.kind === 'bridge') { tnSign('¡PUENTE!', 'Baja al vagón por una escalera', 'bridge', 3.4); tnSnd('bell'); }
    else { tnSign('¡LA SOMBRA!', 'Sube al techo por una escalera', 'shadow', 3.4); tnSnd('whisper'); }
  }
  const TN_BOX = { x: 125.5, y: 13.45 }; // the firebox door (tiles)
  function tnFire(S, dt) { // the end: the fire dies down; breathe into the firebox to keep the train going, and burn the shadows that climb down from the tender
    const d = dragon, T = TILE, bx = TN_BOX.x * T, by = TN_BOX.y * T;
    S.heat = Math.max(0, S.heat - dt * .06);
    if (d.firing && d.face === 1 && d.x < bx && bx - d.x < 3 * T && Math.abs(d.y - by) < 1.9 * T) { S.heat = Math.min(1, S.heat + dt * .5); if (Math.random() < dt * 20) S.puffs.push({ x: bx - 4, y: by + (Math.random() - .5) * 14, t: 0, fire: true }); }
    S.goal = Math.min(1, S.goal + dt * S.v / 42);
    S.mobT -= dt; if (S.mobT <= 0 && S.goal < .97) { S.mobT = 3.6 - S.goal * 1.2; S.mobs.push({ x: 117.6 * T, y: (12.5 + Math.random() * 3) * T, t: 0, ph: Math.random() * 6 }); tnSnd('whisper'); }
    for (const m of S.mobs) { m.t += dt; m.x += (34 + S.goal * 16) * dt; m.y += Math.sin(m.t * 2 + m.ph) * 10 * dt;
      if (d.firing && d.face === -1 && m.x < d.x && d.x - m.x < 3.3 * T && Math.abs(m.y - d.y) < 1.5 * T) { m.dead = true; S.puffs.push({ x: m.x, y: m.y, t: 0 }); tnSnd('poof'); }
      else if (Math.hypot(m.x - d.x, m.y - d.y) < 20) { m.dead = true; S.puffs.push({ x: m.x, y: m.y, t: 0 }); tnHit(S); }
      else if (m.x > bx - 10) { m.dead = true; S.heat = Math.max(0, S.heat - .25); S.puffs.push({ x: m.x, y: m.y, t: 0 }); tnSnd('hiss'); } }
    S.mobs = S.mobs.filter(m => !m.dead);
    if (S.goal >= 1) { S.ph = 'won'; S.backT = 9; S.mobs = []; city.won = true; gold += 150; tnSnd('whistle'); tnSign('ESTACIÓN DEL ALBA', '¡El tren llegó! +150 oro', 'station', 8); }
  }

  // ---------- drawing, every frame ----------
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
  function tnLampK(S, time, seed) { // how lit the lamps are, through the story
    if (S.ph === 'tea') return 1;
    if (S.ph === 'flick') return hash(Math.floor(time * 12), seed) > .45 ? 1 : .05;
    if (S.ph === 'dark') return 0;
    return .75;
  }
  function tnPax(c, p, time, look) { // a passenger sitting with a cup of tea; now and then a sip, and their eyes follow you
    const T = TILE, x = p.x * T, y = 13.0 * T, f = p.f, sip = Math.max(0, Math.sin(time * .9 + p.x)) > .93 ? 1 : 0, coat = ['#3a1a2a', '#1e222a', '#3a3428'][p.k], skin = '#c8ae8e';
    c.save(); c.translate(x, y);
    c.fillStyle = coat; tnRR(c, -7, -17, 14, 17, 5); c.fill(); // the body
    c.fillStyle = skin; c.beginPath(); c.arc(0, -22, 5.5, 0, 6.3); c.fill();
    if (p.k === 0) { c.fillStyle = '#2a1018'; c.beginPath(); c.ellipse(0, -26, 10, 2.5, 0, 0, 6.3); c.fill(); c.beginPath(); c.arc(0, -27, 4.5, Math.PI, 0); c.fill(); c.fillStyle = '#8a2a3a'; c.beginPath(); c.arc(-4 * f, -28, 2, 0, 6.3); c.fill(); } // a lady's hat with a flower
    else if (p.k === 1) { c.fillStyle = '#0a0a0c'; c.fillRect(-6, -27, 12, 2); c.fillRect(-4, -36, 8, 10); } // a top hat
    else { c.fillStyle = '#a8a49c'; c.beginPath(); c.arc(0, -24, 5.8, Math.PI * .95, Math.PI * 2.05); c.fill(); c.beginPath(); c.arc(-4 * f, -27, 3, 0, 6.3); c.fill(); } // grey hair in a bun
    const ex = Math.max(-1.3, Math.min(1.3, look)); c.fillStyle = '#100808'; c.fillRect(-2.6 + ex, -23, 1.6, 1.6); c.fillRect(1 + ex, -23, 1.6, 1.6);
    const cx = 6 * f, cy = sip ? -18 : -9; c.strokeStyle = coat; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(3 * f, -13); c.lineTo(cx, cy + 2); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#e8e2d4'; c.fillRect(cx - 3, cy - 3, 6, 5); c.fillRect(cx - 4.5, cy + 2, 9, 1.5); // the cup and saucer
    c.strokeStyle = `rgba(230,230,240,${.35 + .2 * Math.sin(time * 3 + p.x)})`; c.lineWidth = 1; c.beginPath(); c.moveTo(cx, cy - 4); c.quadraticCurveTo(cx + 3 * Math.sin(time * 2 + p.x), cy - 9, cx, cy - 13); c.stroke(); // steam
    c.restore();
  }
  function tnCup(c, p, time, steam) { const T = TILE, x = p.cx * T, y = p.cy * T; c.fillStyle = '#e8e2d4'; c.fillRect(x - 3, y - 5, 6, 5); c.fillRect(x - 4.5, y, 9, 1.5); if (steam) { c.strokeStyle = `rgba(230,230,240,${.3 + .2 * Math.sin(time * 3 + x)})`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y - 6); c.quadraticCurveTo(x + 3 * Math.sin(time * 2 + x), y - 11, x, y - 15); c.stroke(); } } // a cup left behind, still warm
  function tnShade(c, x, y, s, time, seed) { // a shadow: a wisp of black smoke with two pale eyes
    c.save(); c.translate(x, y); for (let k = 0; k < 5; k++) { const a = time * 2 + seed + k * 1.3; c.fillStyle = `rgba(8,4,16,${.55 - k * .07})`; c.beginPath(); c.ellipse(Math.sin(a) * 4 * s, -10 * s + Math.cos(a) * 3 * s - k * 3 * s, (11 - k) * s, (14 - k * 1.5) * s, 0, 0, 6.3); c.fill(); }
    c.fillStyle = 'rgba(210,220,255,.85)'; const bl = Math.sin(time * 3 + seed) > .96 ? .3 : 2.2; c.fillRect(-4 * s, -16 * s, 2.4 * s, bl * s); c.fillRect(2 * s, -16 * s, 2.4 * s, bl * s); c.restore();
  }
  function tnGround(time) {
    const S = city && city.tn; if (!S || !tnExt || !view) return; const c = ctx, T = TILE, V = view, d = dragon;
    tnScene(c, V, S.d, time, S);
    const xa = V.x - 4, xb = V.x + V.w + 4, MY0 = 10.0 * T, MY1 = 16.36 * T, open = []; // only the side opens: the roof above stays where it is
    for (let i = 0; i < TN_PIECES.length; i++) if (S.cut[i] > .002) { const P = TN_PIECES[i]; if (P.b * T > xa && P.a * T < xb) open.push([P.a * T, P.b * T, S.cut[i], P, i]); }
    tnBlit(tnExt, xa, V.y, xb, MY0); tnBlit(tnExt, xa, MY1, xb, V.y + V.h);
    { let x = xa; open.sort((p, q) => p[0] - q[0]); for (const [a, b] of open) { if (a > x) tnBlit(tnExt, x, MY0, Math.min(a, xb), MY1); x = Math.max(x, b); } if (x < xb) tnBlit(tnExt, x, MY0, xb, MY1); }
    // the lamps behind the lit windows, seen from outside: they breathe, flicker, go out; the Shadow blacks them out
    TN_CARS.forEach((car, ci) => { if (car.x1 * T < xa || car.x0 * T > xb) return; const k = 1 - S.cut[ci]; if (k < .02) return; tnWins(car).forEach((wx, i) => { const hw = (car.k === 'obs' ? .6 : .48) * T; const lk = tnLampK(S, time, ci * 13 + i);
      if (tnLit(car, i)) { if (lk < .5) { c.fillStyle = `rgba(6,8,16,${.85 * k * (1 - lk)})`; tnArchWin(c, wx * T, TN_WY0 * T, TN_WY1 * T, hw); c.fill(); } else { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,150,60,${.16 * tnFlick(time, ci * 13 + i) * k * lk})`; tnArchWin(c, wx * T, TN_WY0 * T, TN_WY1 * T, hw); c.fill(); c.restore(); } }
      if (S.flood > .02) { c.fillStyle = `rgba(6,2,12,${.9 * S.flood * k})`; tnArchWin(c, wx * T, TN_WY0 * T, TN_WY1 * T, hw); c.fill(); if ((i + ci) % 3 === 0) { c.fillStyle = `rgba(210,220,255,${.8 * S.flood * k})`; c.fillRect(wx * T - 4, (TN_WY0 + .8) * T, 2.5, 2); c.fillRect(wx * T + 2, (TN_WY0 + .8) * T, 2.5, 2); } } }); });
    for (const [a, b, k, P, pi] of open) { c.save(); c.globalAlpha = k; tnBlit(tnInt, a, MY0, b, MY1); // the inside, lit by its oil lamps
      if (P.k !== 'cab') { const car = TN_CARS[pi], ws = tnWins(car), lk = tnLampK(S, time, pi); c.globalCompositeOperation = 'lighter'; for (let j = 0; j + 1 < ws.length; j++) { const sx = (ws[j] + ws[j + 1]) / 2 * T, sy = 10.6 * T, f = tnFlick(time, j * 3 + P.a) * lk, gl = c.createRadialGradient(sx, sy, 0, sx, sy, 80); gl.addColorStop(0, `rgba(255,170,80,${.34 * f})`); gl.addColorStop(.4, `rgba(200,110,40,${.13 * f})`); gl.addColorStop(1, 'rgba(200,110,40,0)'); c.fillStyle = gl; c.fillRect(sx - 80, sy - 40, 160, 200); } c.globalCompositeOperation = 'source-over';
        const dark = S.ph === 'dark' ? 1 : S.ph === 'flick' ? 1 - lk : S.ph === 'tea' ? 0 : .25; if (dark > .01) { c.fillStyle = `rgba(2,2,6,${.88 * dark})`; c.fillRect(a, MY0, b - a, MY1 - MY0); }
        for (const p of TN_PAX) { if (p.x < P.a || p.x > P.b) continue; if (S.ph === 'tea' || S.ph === 'flick') tnPax(c, p, time, (d.x - p.x * T) / 60); else if (S.ph === 'dark' && S.pt < 1.6) { c.fillStyle = `rgba(255,220,160,${.8 * (1 - S.pt / 1.6)})`; c.fillRect(p.x * T - 2.6, 13 * T - 23, 1.6, 1.6); c.fillRect(p.x * T + 1, 13 * T - 23, 1.6, 1.6); } tnCup(c, p, time, S.ph !== 'tea' && S.ph !== 'flick'); } // in the dark only their eyes... then only their cups, still steaming
        if (S.flood > .02) { c.fillStyle = `rgba(6,2,12,${.82 * S.flood})`; c.fillRect(a, MY0, b - a, MY1 - MY0); for (let j = 0; j < (b - a) / 70; j++) tnShade(c, a + 30 + j * 70 + Math.sin(time + j) * 12, 15.2 * T, .9 + (j % 3) * .2, time, j + pi * 7); } }
      c.restore(); }
    if (S.flood > .02) for (const [ga, gb] of TN_GAPS) { if (ga >= TN_TENDER.x1) continue; c.fillStyle = `rgba(6,2,12,${.75 * S.flood})`; c.fillRect(ga * T, 11.5 * T, (gb - ga) * T, 4.5 * T); } // the Shadow spills into the gaps between the cars
    { const ci = TN_PIECES.length - 1, k = S.cut[ci]; if (k > .02) { const fx = TN_BOX.x * T, fy = TN_BOX.y * T, hk = S.ph === 'fire' || S.ph === 'won' ? .25 + S.heat * .9 : 1, fl = tnFlick(time * 1.5, 3) * hk; c.save(); c.globalAlpha = k; c.fillStyle = `rgba(255,${100 + fl * 90 | 0},40,${Math.min(1, .3 + hk)})`; tnRR(c, fx - 10, fy - 12, 20, 24, 4); c.fill(); c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(fx, fy, 0, fx, fy, 110 * Math.min(1.2, hk)); gl.addColorStop(0, `rgba(255,140,50,${.5 * fl})`); gl.addColorStop(1, 'rgba(255,140,50,0)'); c.fillStyle = gl; c.fillRect(fx - 130, fy - 130, 260, 260); c.restore(); } } // the fire in the firebox
    for (const m of S.mobs) tnShade(c, m.x, m.y, 1.1, time, m.ph);
    for (const p of S.puffs) { const k = p.t / .8; c.fillStyle = p.fire ? `rgba(255,${160 - k * 80 | 0},40,${1 - k})` : `rgba(180,190,230,${.6 * (1 - k)})`; c.beginPath(); c.arc(p.x + (p.fire ? 8 * k : 0), p.y - k * 10, (p.fire ? 4 : 8) + k * 12, 0, 6.3); c.fill(); }
    { const lx = 1.4 * T, ly = 13.4 * T + 7, f = tnFlick(time, 77), gl = c.createRadialGradient(lx, ly, 0, lx, ly, 30); gl.addColorStop(0, `rgba(255,60,40,${.45 * f})`); gl.addColorStop(1, 'rgba(255,60,40,0)'); c.fillStyle = gl; c.fillRect(lx - 30, ly - 30, 60, 60); } // the red tail lantern
    for (const w of TN_WHEELS) { if (w.x * T + 50 < xa || w.x * T - 50 > xb) continue; tnWheel(c, w, S.d / (w.r * T)); }
    { const a = S.d / (1.2 * T), pr = .5 * T, cy = (TN_RAIL - 1.2) * T, pins = [129, 132, 135].map(x => [x * T + Math.cos(a) * pr, cy + Math.sin(a) * pr]); if (pins[0][0] < xb + 80 && pins[2][0] > xa - 120) { // the rods: coupling rod between the drivers, connecting rod to the crosshead, piston rod into the cylinder
      c.strokeStyle = '#6a6e78'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(pins[0][0], pins[0][1]); c.lineTo(pins[2][0], pins[2][1]); c.stroke();
      const chx = 135 * T + 2 * T + Math.cos(a) * pr, chy = 16.0 * T; c.strokeStyle = '#7a7e88'; c.lineWidth = 5; c.beginPath(); c.moveTo(pins[2][0], pins[2][1]); c.lineTo(chx, chy); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(chx, chy); c.lineTo(137.6 * T, chy); c.stroke(); c.fillStyle = '#3a3c42'; c.fillRect(chx - 5, chy - 5, 10, 10);
      c.fillStyle = TN_BRASS; for (const [x, y] of pins) { c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); } c.lineCap = 'butt'; } }
    if (S.bridge) { const B = S.bridge; c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(B.x - 10, 6.6 * T, B.w + 20, 3.45 * T); } // the bridge's shadow on the roofs
  }
  function tnBridge(c, B) { // a low stone bridge over the line: you see its side, its underside just above the roofs
    const T = TILE, x = B.x, w = B.w, y1 = 6.55 * T, y0 = (view ? view.y : 0) - 20;
    c.fillStyle = '#16181e'; c.fillRect(x, y0, w, y1 - y0);
    for (let y = y1 - 14, r = 0; y > y0; y -= 14, r++) for (let bx = x + (r % 2 ? -12 : 0); bx < x + w; bx += 24) { c.fillStyle = `rgb(${34 + hash(bx, r) * 14 | 0},${36 + hash(r, bx) * 14 | 0},${46 + hash(bx + 1, r) * 14 | 0})`; c.fillRect(Math.max(x, bx + 1), y + 1, Math.min(22, x + w - bx - 1), 12); }
    c.fillStyle = '#0a0b0e'; c.fillRect(x, y1 - 6, w, 6); c.fillStyle = 'rgba(160,175,220,.35)'; c.fillRect(x, y0, 2, y1 - y0); // its edge, lit by the moon
    c.fillStyle = '#b02a20'; c.beginPath(); c.arc(x + w / 2, y1 - 16, 4, 0, 6.3); c.fill(); const gl = c.createRadialGradient(x + w / 2, y1 - 16, 0, x + w / 2, y1 - 16, 24); gl.addColorStop(0, 'rgba(255,60,40,.5)'); gl.addColorStop(1, 'rgba(255,60,40,0)'); c.fillStyle = gl; c.fillRect(x + w / 2 - 24, y1 - 40, 48, 48); // a red warning lamp
  }
  function tnWorld(time) { // smoke, embers and steam blown back over the cars, the wind, the bridges, the headlamp's beam into the dark
    const S = city && city.tn; if (!S) return; const c = ctx, T = TILE;
    for (const p of S.smk) { const k = p.t / p.max, al = Math.min(1, p.t * 6) * (1 - k); if (p.ember) { c.fillStyle = `rgba(255,${140 + k * 60 | 0},60,${al})`; c.fillRect(p.x, p.y, 2, 2); continue; } c.fillStyle = p.steam ? `rgba(180,190,210,${.35 * al})` : `rgba(${34 + k * 50 | 0},${36 + k * 52 | 0},${46 + k * 58 | 0},${.7 * al})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); }
    c.strokeStyle = 'rgba(180,195,230,.18)'; c.lineWidth = 1; for (const s of S.streak) { c.globalAlpha = Math.sin(Math.min(1, s.t / 1.2) * Math.PI); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + s.len, s.y); c.stroke(); } c.globalAlpha = 1;
    if (S.bridge) tnBridge(c, S.bridge);
    c.save(); c.globalCompositeOperation = 'lighter';
    { const lx = 145 * T, ly = 7.65 * T, gr = c.createLinearGradient(lx, 0, lx + 420, 0); gr.addColorStop(0, 'rgba(255,236,180,.22)'); gr.addColorStop(1, 'rgba(255,236,180,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(lx, ly - 4); c.lineTo(lx + 420, ly - 60); c.lineTo(lx + 420, ly + 120); c.lineTo(lx, ly + 6); c.fill();
      const gl = c.createRadialGradient(lx, ly, 0, lx, ly, 30); gl.addColorStop(0, 'rgba(255,240,200,.6)'); gl.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = gl; c.fillRect(lx - 30, ly - 30, 60, 60); } // the headlamp
    c.restore();
    if (S.flash > 0 && view) { c.fillStyle = `rgba(170,185,230,${S.flash * .08})`; c.fillRect(view.x, view.y, view.w, view.h); }
  }

  // ---------- on the screen: three lanterns (your lives), enamel railway signs, and at the end the pressure gauge and the line to the station ----------
  function tnIcon(c, kind, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    if (kind === 'bridge') { c.fillStyle = '#3a3a44'; c.fillRect(-16, -12, 32, 9); c.fillStyle = '#efe6cf'; c.beginPath(); c.arc(0, 4, 9, Math.PI, 0); c.fill(); c.fillStyle = '#3a3a44'; c.fillRect(-16, -3, 5, 16); c.fillRect(11, -3, 5, 16); c.fillStyle = '#8a2018'; c.fillRect(-12, 9, 24, 4); c.fillStyle = '#b02a20'; c.beginPath(); c.arc(0, -7, 2.5, 0, 6.3); c.fill(); }
    else if (kind === 'shadow') { c.fillStyle = '#140a1e'; c.beginPath(); c.ellipse(0, 2, 12, 14, 0, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(-6, -8, 7, 8, 0, 0, 6.3); c.ellipse(6, -6, 7, 8, 0, 0, 6.3); c.fill(); c.fillStyle = '#dfe6ff'; c.fillRect(-6, -2, 4, 3); c.fillRect(2, -2, 4, 3); }
    else if (kind === 'tea') { c.fillStyle = '#efe6cf'; c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -4); c.lineTo(8, -4); c.lineTo(6, 8); c.lineTo(-8, 8); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(10, 1, 4, -1.4, 1.4); c.stroke(); c.beginPath(); c.moveTo(-14, 11); c.lineTo(12, 11); c.stroke(); c.strokeStyle = '#8a7a6a'; c.lineWidth = 1.5; for (const sx of [-4, 2]) { c.beginPath(); c.moveTo(sx, -7); c.quadraticCurveTo(sx + 3, -11, sx, -15); c.stroke(); } }
    else if (kind === 'loco') { c.fillStyle = '#16181c'; c.fillRect(-14, -4, 18, 10); c.fillRect(4, -10, 10, 16); c.beginPath(); c.moveTo(-12, -4); c.lineTo(-14, -14); c.lineTo(-6, -14); c.lineTo(-8, -4); c.fill(); c.fillStyle = '#8a2018'; for (const wx of [-9, 0, 9]) { c.beginPath(); c.arc(wx, 8, 4, 0, 6.3); c.fill(); } c.fillStyle = '#ffd890'; c.fillRect(6, -7, 5, 4); }
    else if (kind === 'flame') { c.fillStyle = '#d8502a'; c.beginPath(); c.moveTo(0, -15); c.quadraticCurveTo(12, -2, 8, 8); c.quadraticCurveTo(0, 14, -8, 8); c.quadraticCurveTo(-12, -2, 0, -15); c.fill(); c.fillStyle = '#ffc060'; c.beginPath(); c.moveTo(0, -5); c.quadraticCurveTo(6, 3, 3, 8); c.quadraticCurveTo(0, 10, -3, 8); c.quadraticCurveTo(-6, 3, 0, -5); c.fill(); }
    else if (kind === 'station') { c.fillStyle = '#3a2a1a'; c.fillRect(-14, -2, 28, 14); c.fillStyle = '#8a2018'; c.beginPath(); c.moveTo(-17, -2); c.lineTo(0, -13); c.lineTo(17, -2); c.fill(); c.fillStyle = '#ffd890'; c.fillRect(-9, 2, 5, 5); c.fillRect(4, 2, 5, 5); c.fillStyle = '#efe6cf'; c.beginPath(); c.arc(0, -5, 3, 0, 6.3); c.fill(); }
    else if (kind === 'lantern') { tnLantern(c, 0, 0, true, 1.1); }
    c.restore();
  }
  function tnLantern(c, x, y, lit, s) { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#2a2014'; c.lineWidth = 2; c.beginPath(); c.arc(0, -13, 4, Math.PI, 0); c.stroke(); c.fillStyle = '#6a5838'; c.fillRect(-7, -10, 14, 3); c.fillRect(-7, 9, 14, 3);
    if (lit) { const gl = c.createRadialGradient(0, 0, 0, 0, 0, 20); gl.addColorStop(0, 'rgba(255,200,110,.6)'); gl.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = gl; c.fillRect(-20, -20, 40, 40); } c.fillStyle = lit ? '#ffcf70' : '#1a1c24'; c.fillRect(-5, -7, 10, 16); if (lit) { c.fillStyle = '#fff2c8'; c.beginPath(); c.ellipse(0, 3, 2, 4, 0, 0, 6.3); c.fill(); } else { c.strokeStyle = 'rgba(200,210,230,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-4, -5); c.lineTo(1, 1); c.lineTo(-2, 6); c.stroke(); }
    c.strokeStyle = '#2a2014'; c.lineWidth = 1.5; c.strokeRect(-5, -7, 10, 16); c.beginPath(); c.moveTo(0, -7); c.lineTo(0, 9); c.stroke(); c.restore(); }
  function tnHud(top) {
    const S = city && city.tn; if (!S) return; const c = ctx;
    if (S.hurt > 0) { const gl = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .7); gl.addColorStop(0, 'rgba(120,0,0,0)'); gl.addColorStop(1, `rgba(140,10,10,${S.hurt * .7})`); c.fillStyle = gl; c.fillRect(0, 0, W, H); }
    if (S.ph === 'dark') { c.fillStyle = `rgba(0,0,0,${.35 * Math.sin(Math.min(1, S.pt / 3.4) * Math.PI)})`; c.fillRect(0, 0, W, H); }
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
    if (S.ph !== 'tea') { for (let i = 0; i < 3; i++) tnLantern(c, W / 2 - 30 + i * 30, top + 26, i < S.lives, 1); } // your three lanterns
    if (S.ph === 'fire' || S.ph === 'won') { // the line to the station, and the boiler's pressure gauge
      const x0 = W / 2 - Math.min(150, W * .36), x1 = W / 2 + Math.min(150, W * .36), y = top + 56; c.strokeStyle = '#2a2a30'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.strokeStyle = '#8a8e9a'; c.lineWidth = 1.5; for (const o of [-2.5, 2.5]) { c.beginPath(); c.moveTo(x0, y + o); c.lineTo(x1, y + o); c.stroke(); } for (let x = x0; x < x1; x += 9) { c.fillStyle = '#3a2a1a'; c.fillRect(x, y - 4, 3, 8); }
      tnIcon(c, 'station', x1 + 12, y - 4, .8); tnIcon(c, 'loco', x0 + (x1 - x0) * S.goal, y - 9, .7);
      const gx = 46, gy = top + 120, R = 30; c.fillStyle = '#2a2014'; c.beginPath(); c.arc(gx, gy, R + 5, 0, 6.3); c.fill(); c.fillStyle = '#8f7646'; c.beginPath(); c.arc(gx, gy, R + 3, 0, 6.3); c.fill(); c.fillStyle = '#efe6cf'; c.beginPath(); c.arc(gx, gy, R, 0, 6.3); c.fill();
      c.lineWidth = 6; c.strokeStyle = '#b02a20'; c.beginPath(); c.arc(gx, gy, R - 6, Math.PI * .75, Math.PI * 1.1); c.stroke(); c.strokeStyle = '#3a7a3a'; c.beginPath(); c.arc(gx, gy, R - 6, Math.PI * 1.6, Math.PI * 2.25); c.stroke();
      c.strokeStyle = '#2a2014'; c.lineWidth = 1.5; for (let k = 0; k <= 8; k++) { const a = Math.PI * .75 + k * Math.PI * 1.5 / 8; c.beginPath(); c.moveTo(gx + Math.cos(a) * (R - 2), gy + Math.sin(a) * (R - 2)); c.lineTo(gx + Math.cos(a) * (R - 9), gy + Math.sin(a) * (R - 9)); c.stroke(); }
      const na = Math.PI * .75 + Math.PI * 1.5 * S.heat + Math.sin(performance.now() / 70) * .03; c.strokeStyle = '#1a0e08'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(na) * (R - 5), gy + Math.sin(na) * (R - 5)); c.stroke(); c.fillStyle = '#8f7646'; c.beginPath(); c.arc(gx, gy, 4, 0, 6.3); c.fill();
      c.font = 'bold 8px Georgia, serif'; c.fillStyle = '#3a2a1a'; c.fillText('FUEGO', gx, gy + 14);
      if (S.heat < .25 && S.ph === 'fire' && Math.sin(performance.now() / 150) > 0) { tnIcon(c, 'flame', gx + R + 18, gy, .8); } }
    if (S.sign) { const G = S.sign, k = Math.min(1, G.t / .35, (G.dur - G.t) / .35), w = Math.min(W - 32, 340), h = 60, x = W / 2 - w / 2, y = top + (S.ph === 'fire' || S.ph === 'won' ? 76 : 50) - (1 - k) * 90; // an enamel railway sign
      c.globalAlpha = Math.max(0, k); c.fillStyle = 'rgba(0,0,0,.45)'; tnRR(c, x + 3, y + 4, w, h, 9); c.fill(); c.fillStyle = '#efe6cf'; tnRR(c, x, y, w, h, 9); c.fill(); c.strokeStyle = '#8a2018'; c.lineWidth = 3; tnRR(c, x + 4, y + 4, w - 8, h - 8, 6); c.stroke(); c.lineWidth = 1; tnRR(c, x + 8, y + 8, w - 16, h - 16, 4); c.stroke();
      c.fillStyle = '#6a5838'; for (const [a, b] of [[x + 9, y + 9], [x + w - 9, y + 9], [x + 9, y + h - 9], [x + w - 9, y + h - 9]]) { c.beginPath(); c.arc(a, b, 2, 0, 6.3); c.fill(); }
      tnIcon(c, G.icon, x + 36, y + h / 2, 1);
      c.textAlign = 'left'; c.fillStyle = '#8a2018'; c.font = 'bold 17px Georgia, serif'; c.fillText(G.title, x + 62, y + 23); c.fillStyle = '#2a2014'; c.font = 'italic 12.5px Georgia, serif'; c.fillText(G.sub, x + 62, y + 42); c.globalAlpha = 1; }
    c.restore();
    if (S.fade > 0) { c.fillStyle = `rgba(0,0,0,${Math.min(1, Math.sin(Math.min(1, S.fade / 1.4) * Math.PI) * 1.4)})`; c.fillRect(0, 0, W, H); }
  }

  // ---------- sound and music ----------
  function tnSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, v, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, v), t + dl + Math.min(.12, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, v, f0, f1, dl, bp) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = bp ? 'bandpass' : 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = v; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'clack') { for (const dl of [0, .15]) { noise(.09, .14, 2200, 350, dl); tone('square', 100, 65, .06, .025, dl); } }
      else if (kind === 'chug') { for (let k = 0; k < 8; k++) noise(.16, .22 - k * .015, 900, 300, k * .21, true); } // the engine puffing: chu-chu-chu...
      else if (kind === 'whistle') { for (const [f, dl] of [[311, 0], [370, 0], [466, 0], [311, 1.1], [370, 1.1], [440, 1.1]]) tone('sine', f, f * .97, 1.0, .05, dl); noise(2.2, .04, 2400, 1600); } // a long, low, sad whistle
      else if (kind === 'bell') { for (const dl of [0, .5, 1.0, 1.5]) { tone('sine', 880, 870, .5, .05, dl); tone('sine', 1320, 1300, .35, .025, dl); } }
      else if (kind === 'rumble') { noise(2.6, .22, 220, 40); tone('sine', 46, 32, 2.2, .12); }
      else if (kind === 'ding') { tone('sine', 1046, 1040, .35, .04); tone('sine', 1568, 1560, .25, .02, .02); }
      else if (kind === 'hit') { noise(.4, .6, 1500, 80); tone('sine', 120, 40, .4, .3); }
      else if (kind === 'drone') { tone('sawtooth', 55, 52, 2.4, .05); tone('sine', 110, 104, 2.4, .05); for (let k = 0; k < 6; k++) noise(.05, .12, 3000, 1500, k * .35 + Math.random() * .1); } // the lamps buzzing and crackling
      else if (kind === 'out') { noise(.25, .3, 600, 80); tone('sine', 70, 40, .6, .15); }
      else if (kind === 'whisper') { for (let k = 0; k < 3; k++) noise(.9, .07, 3500, 2200, k * .4, true); tone('sine', 220, 207, 1.6, .03); }
      else if (kind === 'whoosh') noise(1.2, .3, 700, 120);
      else if (kind === 'poof') { noise(.35, .3, 2400, 300); tone('triangle', 660, 990, .2, .04); }
      else if (kind === 'hiss') noise(1.3, .2, 5000, 2500);
    } catch (e) { }
  }
  const TN_BEAT = 60 / 92, TN_BAR = TN_BEAT * 4;
  const TN_SUS = [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], TN_EPIC = [[50, 53, 57], [46, 50, 53], [41, 45, 48], [48, 52, 55]];
  const TN_HORN = [[[0, 62, 1.5], [1.5, 65, .5], [2, 69, 2]], [[0, 70, 1.5], [1.5, 69, .5], [2, 65, 2]], [[0, 65, 1], [1, 67, 1], [2, 69, 2]], [[0, 67, 1.5], [1.5, 64, .5], [2, 69, 2]]];
  function tnBar(n, t) { // suspense while you explore (a low pad, a clock-like pluck, a shiver when a danger comes); epic at the end (brass, drums, a horn)
    const S = city && city.tn; if (!S || !music.ac) return; const B = TN_BEAT, k = n % 4;
    if (S.ph === 'fire' || S.ph === 'won') {
      const ch = TN_EPIC[k], up = S.ph === 'won' ? .6 : 1;
      for (const m of ch) for (const det of [-6, 6]) jmTone('sawtooth', MF(m), t, TN_BAR + .3, .04 * up, { det, lp: 700, lpTo: 1100, a: .3 });
      jmTone('sawtooth', MF(ch[0] - 12), t, B * 1.5, .12 * up, { lp: 300 }); jmTone('sawtooth', MF(ch[0] - 12), t + B * 2, B * 1.5, .1 * up, { lp: 300 });
      jmTimpani(t, .5 * up); jmTimpani(t + B * 2, .4 * up); if (S.ph === 'fire') { romSnare(t + B, .2); romSnare(t + B * 3, .2); romSnare(t + B * 3.5, .1); }
      for (let i = 0; i < 8; i++) jmTone('triangle', MF(ch[i % 3] + 12), t + i * B / 2, B * .45, .045 * up, { a: .005 }); // the strings driving on
      for (const [b, m, len] of TN_HORN[k]) jmTone('sawtooth', MF(m), t + b * B, len * B * .95, .08 * up, { lp: 1500, lpTo: 2300, vib: 6, a: .05 });
      return;
    }
    const ch = TN_SUS[k], q = S.ph === 'dark' ? .4 : 1;
    for (const m of ch) jmTone('sawtooth', MF(m), t, TN_BAR + .5, .022 * q, { det: k % 2 ? 7 : -7, lp: 420, a: 1 });
    jmTone('triangle', MF(ch[0] - 12), t, TN_BAR, .09 * q, { a: .4 });
    if (S.ph !== 'dark') for (let i = 0; i < 4; i++) jmTone('triangle', MF(ch[(i * 2) % 3] + 24), t + i * B, B * .3, .03, { a: .003 }); // tick... tock... like the stopped clock
    if (n % 8 === 2 || n % 8 === 6) for (const [b, m] of [[0, 74], [1, 77], [2, 76], [3, 73]]) jmTone('sine', MF(m), t + b * B, B * .9, .02, { a: .01 }); // a music box, far away
    if (S.warn > 0 || S.flood > 0 || (S.bridge && !S.bridge.hit)) { jmTone('sawtooth', MF(ch[2] + 24), t, TN_BAR, .025, { lp: 2400, trem: 11, a: .2 }); jmTimpani(t, .35); jmTimpani(t + B * .8, .25); jmTimpani(t + B * 2, .35); jmTimpani(t + B * 2.8, .25); } // a shiver and a heartbeat
  }

  registerMap({ id: 'v2tren', challenge: true, hidden: true, name: 'El Expreso Real', label: '🚂 El Expreso Real', ico: '🚂', boss: '???', region: 'Viajes 2.0', level: 28, xp: 860, wave: 16,
    grid: () => TN_GRID, paint: m => tnPaint(m), fights: [], citizens: 0, start: { x: 2.4, y: 13.6 }, testStart: { x: 2.4, y: 13.6 }, greeting: ' ', bg: '#0e1426', light: () => 'rgba(6,8,26,0.2)',
    onEnter: () => tnEnter(), update: dt => tnUpdate(dt), drawGround: t => tnGround(t), drawWorld: t => tnWorld(t), drawHud: top => tnHud(top), theme: { bar: TN_BAR, vol: .4, play: (n, t) => tnBar(n, t) } });
