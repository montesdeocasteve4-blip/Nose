  // ===== Viajes 2.0 · El Expreso Real (prefijo tn): un tren de lujo de los antiguos, visto de lado como las casas de Valdoria (el techo arriba, el costado abajo), siempre en marcha hacia la derecha.
  // Se camina por los techos de los vagones y se baja por las escaleras de entre vagones a sus pasillos: al entrar, el costado del vagón se abre y se ve su interior.
  // De atrás hacia delante: coche mirador (con balcón), restaurante, salón, coche cama, ténder y locomotora (con cabina). Sin enemigos por ahora. =====
  const TN_C = 150, TN_R = 22, TN_SPD = 520; // columns, rows, and how fast the land runs past (px/s)
  // rows: the roofs are walked on rows 8-9, the corridors inside on rows 11-12; between the cars a ladder joins both (rows 8-12)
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
    for (const c of TN_CARS) { open(c.x0, c.x1 - 1, 8, 9); open(c.x0, c.x1 - 1, 11, 12); }
    for (const [a, b] of TN_GAPS) open(a, b - 1, 8, 12);
    open(1, 3, 11, 12); open(3, 3, 8, 10); // the back balcony and its ladder up to the roof
    open(TN_TENDER.x0, TN_TENDER.x1 - 1, 8, 9); // on the coal
    open(TN_CAB.x0, TN_CAB.x1 - 1, 8, 9); open(TN_CAB.x0, TN_CAB.x1 - 1, 11, 12); open(TN_CAB.x1, TN_LOCO_END - 1, 8, 9); // the cab, and along the top of the boiler
    for (const [x, y] of TN_FURN) g[y][x] = 'T';
    return g.map(r => r.join(''));
  })();
  const TN_WHEELS = (() => { // [x, y, radius] in tiles, and what kind
    const w = [];
    for (const c of TN_CARS) for (const b of [c.x0 + 3.2, c.x1 - 3.2]) for (const s of [-.8, .8]) w.push({ x: b + s, y: 13.98, r: .44, k: 'car' });
    for (const x of [110, 112.5, 115]) w.push({ x, y: 13.98, r: .44, k: 'car' });
    w.push({ x: 124.3, y: 13.95, r: .5, k: 'car' });
    for (const x of [129.2, 132, 134.8]) w.push({ x, y: 13.5, r: .95, k: 'drive' });
    for (const x of [140.4, 142.4]) w.push({ x, y: 14, r: .45, k: 'car' });
    return w;
  })();
  const tnWins = c => { const out = [], st = c.k === 'obs' ? 1.8 : 1.6; for (let x = c.x0 + 1.9; x <= c.x1 - 1.8; x += st) out.push(x); return out; }; // window centres along a car
  function tnRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  function tnArchWin(g, cx, y0, y1, hw) { g.beginPath(); g.moveTo(cx - hw, y1); g.lineTo(cx - hw, y0 + hw * .7); g.quadraticCurveTo(cx - hw, y0, cx, y0); g.quadraticCurveTo(cx + hw, y0, cx + hw, y0 + hw * .7); g.lineTo(cx + hw, y1); g.closePath(); }
  const TN_GOLD = '#d4b05a', TN_NAVY = '#1b2752', TN_BLACK = '#16181c', TN_RED = '#a8302a';

  // ---------- the outside of the train, painted once ----------
  function tnRoof(g, x0, x1, y0, y1, dark) { // a curved roof seen from above: dark at its edges, light along the top
    const T = TILE, gr = g.createLinearGradient(0, y0 * T, 0, y1 * T);
    if (dark) { gr.addColorStop(0, '#141518'); gr.addColorStop(.4, '#4a4e56'); gr.addColorStop(.6, '#30333a'); gr.addColorStop(1, '#0e0f12'); }
    else { gr.addColorStop(0, '#2c2c34'); gr.addColorStop(.38, '#7c7b84'); gr.addColorStop(.6, '#5c5b64'); gr.addColorStop(1, '#24232a'); }
    g.fillStyle = gr; tnRR(g, x0 * T, y0 * T, (x1 - x0) * T, (y1 - y0) * T, 12); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 1; for (let x = x0 + .4; x < x1 - .2; x += .8) { g.beginPath(); g.moveTo(x * T, (y0 + .15) * T); g.lineTo(x * T, (y1 - .1) * T); g.stroke(); }
  }
  function tnCarOut(g, c) {
    const T = TILE, X0 = c.x0 * T, X1 = c.x1 * T, W = X1 - X0, Y = v => v * T;
    if (c.k === 'obs') tnRoof(g, 1.3, c.x1, 7.7, 10.05); else tnRoof(g, c.x0, c.x1, 7.7, 10.05);
    { const a = (c.k === 'obs' ? 5 : c.x0 + 1.2) * T, b = X1 - 1.2 * T; // the clerestory: a raised strip along the roof with little windows
      const gr = g.createLinearGradient(0, Y(8.25), 0, Y(9.1)); gr.addColorStop(0, '#9a98a2'); gr.addColorStop(1, '#6a6872'); g.fillStyle = gr; tnRR(g, a, Y(8.25), b - a, Y(.85), 5); g.fill();
      g.fillStyle = '#34333a'; g.fillRect(a + 4, Y(9.02), b - a - 8, Y(.28));
      for (let x = a + 10; x < b - 10; x += 22) { g.fillStyle = '#c9a35a'; g.fillRect(x, Y(9.07), 12, 5); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x, Y(9.07), 12, 1.5); } }
    for (let x = c.x0 + 1.6; x < c.x1 - 1; x += 2.4) { const px = x * T, py = Y(9.6); g.fillStyle = '#1e1e24'; g.beginPath(); g.ellipse(px, py + 2, 6, 3, 0, 0, 6.3); g.fill(); g.fillStyle = '#6e6c76'; g.beginPath(); g.ellipse(px, py, 5.5, 3, 0, 0, 6.3); g.fill(); } // roof vents
    g.fillStyle = TN_GOLD; g.fillRect(X0, Y(9.98), W, 2);
    // the side: navy, a letterboard with the name, arched windows lit warm, gold mouldings, a crest
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(13.15)); gr.addColorStop(0, '#243366'); gr.addColorStop(1, '#141d40'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(3.1)); }
    g.fillStyle = '#121a3c'; g.fillRect(X0, Y(10.08), W, Y(.42)); g.fillStyle = TN_GOLD; g.fillRect(X0, Y(10.1), W, 1); g.fillRect(X0, Y(10.48), W, 1);
    g.save(); g.fillStyle = TN_GOLD; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '3px'; } catch (e) { } g.fillText(c.name, X0 + W / 2, Y(10.3)); g.restore();
    for (const wx of tnWins(c)) {
      const cx = wx * T, hw = (c.k === 'obs' ? .62 : .5) * T, y0 = Y(10.6), y1 = Y(c.k === 'obs' ? 11.85 : 11.7);
      g.fillStyle = '#0c1228'; tnArchWin(g, cx, y0 - 2, y1 + 2, hw + 2); g.fill();
      const gl = g.createLinearGradient(0, y0, 0, y1); gl.addColorStop(0, '#fff0c0'); gl.addColorStop(1, '#e0a050'); g.fillStyle = gl; tnArchWin(g, cx, y0, y1, hw); g.fill();
      g.fillStyle = '#8a1e26'; g.beginPath(); g.moveTo(cx - hw, y0 + 4); g.quadraticCurveTo(cx - hw * .3, y0 + 6, cx - hw * .55, y1); g.lineTo(cx - hw, y1); g.fill(); g.beginPath(); g.moveTo(cx + hw, y0 + 4); g.quadraticCurveTo(cx + hw * .3, y0 + 6, cx + hw * .55, y1); g.lineTo(cx + hw, y1); g.fill();
      g.fillStyle = '#e88a8a'; g.beginPath(); g.moveTo(cx - 4, y1 - 9); g.lineTo(cx + 4, y1 - 9); g.lineTo(cx + 6, y1 - 4); g.lineTo(cx - 6, y1 - 4); g.fill(); // a little lamp at the table
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx - hw * .4, y1 - 3); g.lineTo(cx + hw * .3, y0 + 6); g.stroke();
      g.strokeStyle = TN_GOLD; g.lineWidth = 1.5; tnArchWin(g, cx, y0, y1, hw); g.stroke();
    }
    g.strokeStyle = 'rgba(212,176,90,.75)'; g.lineWidth = 1; // the lower panels
    { const ws = tnWins(c); for (let i = 0; i < ws.length; i++) { const a = (ws[i] - .7) * T, b = (ws[i] + .7) * T; g.strokeRect(a + 3, Y(12.0), b - a - 6, Y(.95)); } }
    { const cx = X0 + W / 2, cy = Y(12.45); g.fillStyle = '#121a3c'; g.beginPath(); g.arc(cx, cy, 11, 0, 6.3); g.fill(); g.strokeStyle = TN_GOLD; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, 10, 0, 6.3); g.stroke();
      g.fillStyle = TN_GOLD; g.beginPath(); g.moveTo(cx - 6, cy + 3); g.lineTo(cx - 6, cy - 3); g.lineTo(cx - 3, cy); g.lineTo(cx, cy - 5); g.lineTo(cx + 3, cy); g.lineTo(cx + 6, cy - 3); g.lineTo(cx + 6, cy + 3); g.fill(); } // the crest: a crown
    for (const dx of [c.x0 + .15, c.x1 - .95]) { if (c.k === 'obs' && dx < c.x0 + 1) continue; const px = dx * T; // doors at the ends, with steps
      g.fillStyle = '#16204a'; g.fillRect(px, Y(10.55), Y(.8), Y(2.6)); g.strokeStyle = TN_GOLD; g.lineWidth = 1; g.strokeRect(px + 1, Y(10.6), Y(.8) - 2, Y(2.5));
      g.fillStyle = '#ffe3a0'; g.fillRect(px + 5, Y(10.75), Y(.8) - 10, Y(.65)); g.fillStyle = TN_GOLD; g.fillRect(px + Y(.6), Y(11.9), 3, 5);
      g.fillStyle = '#55565c'; g.fillRect(px + 2, Y(13.2), Y(.8) - 4, 3); g.fillRect(px + 2, Y(13.45), Y(.8) - 4, 3); }
    g.fillStyle = TN_GOLD; g.fillRect(X0, Y(13.1), W, 1.5);
    g.fillStyle = '#101012'; g.fillRect(X0 + 6, Y(13.15), W - 12, Y(.3)); // underframe and truss rods
    g.strokeStyle = '#2a2a2e'; g.lineWidth = 2; g.beginPath(); g.moveTo(X0 + 5 * T, Y(13.4)); g.lineTo(X0 + 8 * T, Y(13.75)); g.lineTo(X1 - 8 * T, Y(13.75)); g.lineTo(X1 - 5 * T, Y(13.4)); g.stroke();
    for (const b of [c.x0 + 3.2, c.x1 - 3.2]) { const px = b * T; g.fillStyle = '#1c1c20'; g.fillRect(px - 1.5 * T, Y(13.38), 3 * T, Y(.45)); g.fillStyle = '#2e2e34'; g.fillRect(px - 10, Y(13.4), 20, 6); g.strokeStyle = '#3a3a40'; g.lineWidth = 1.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px - 12 + k, Y(13.62) + k * 2); g.quadraticCurveTo(px, Y(13.75) + k * 2, px + 12 - k, Y(13.62) + k * 2); g.stroke(); } }
    if (c.k === 'obs') { // the back balcony: a canopy, a brass railing with iron scrolls, a red lamp, the ladder up to the roof
      const a = 1.4 * T, b = X0; g.fillStyle = '#3a2a1e'; g.fillRect(a, Y(12.95), b - a, Y(.3)); g.fillStyle = '#2a1e14'; g.fillRect(a, Y(13.22), b - a, 3);
      g.fillStyle = '#16204a'; g.fillRect(a, Y(10.05), 4, Y(2.9)); g.fillStyle = TN_GOLD; g.fillRect(a + 1, Y(10.05), 2, Y(2.9));
      g.strokeStyle = '#0e0e10'; g.lineWidth = 1.5; for (let x = a + 6; x < b - 4; x += 11) { g.beginPath(); g.arc(x + 5, Y(12.2), 4.5, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x, Y(11.45)); g.lineTo(x, Y(12.95)); g.stroke(); }
      g.fillStyle = '#c8a040'; g.fillRect(a, Y(11.38), b - a, 3); g.fillRect(a, Y(12.85), b - a, 2);
      g.fillStyle = '#7a2a20'; g.fillRect(a - 4, Y(10.8), 8, 10); g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc(a, Y(10.8) + 5, 3, 0, 6.3); g.fill();
      g.strokeStyle = '#b8963a'; g.lineWidth = 2; g.beginPath(); g.moveTo(3.2 * T, Y(8.1)); g.lineTo(3.2 * T, Y(12.95)); g.moveTo(3.85 * T, Y(8.1)); g.lineTo(3.85 * T, Y(12.95)); g.stroke(); g.lineWidth = 1.5; for (let y = Y(8.3); y < Y(12.9); y += 8) { g.beginPath(); g.moveTo(3.2 * T, y); g.lineTo(3.85 * T, y); g.stroke(); }
    }
  }
  function tnGapOut(g, a, b, bel) { // between two cars: bellows, a floor plate, a ladder up to the roofs, a plate across at the top, the coupling
    const T = TILE, A = a * T, B = b * T, Y = v => v * T;
    if (bel) { g.fillStyle = '#1c1a18'; g.fillRect(A, Y(10.3), B - A, Y(2.7)); g.fillStyle = 'rgba(255,255,255,.08)'; for (let x = A + 2; x < B; x += 5) g.fillRect(x, Y(10.3), 1.5, Y(2.7)); }
    g.fillStyle = '#3a3a40'; g.fillRect(A - 2, Y(12.95), B - A + 4, Y(.3)); g.fillStyle = 'rgba(255,255,255,.12)'; for (let x = A; x < B; x += 6) g.fillRect(x, Y(12.98), 3, 2);
    g.fillStyle = '#4a4a52'; g.fillRect(A - 3, Y(8.4), B - A + 6, Y(1.2)); g.fillStyle = 'rgba(0,0,0,.3)'; for (let x = A; x < B; x += 7) g.fillRect(x, Y(8.4), 1, Y(1.2)); g.fillStyle = '#26262c'; g.fillRect(A - 3, Y(9.55), B - A + 6, 3);
    g.strokeStyle = '#b8963a'; g.lineWidth = 2; g.beginPath(); g.moveTo(A + 8, Y(9.6)); g.lineTo(A + 8, Y(12.95)); g.moveTo(B - 8, Y(9.6)); g.lineTo(B - 8, Y(12.95)); g.stroke(); g.lineWidth = 1.5; for (let y = Y(9.85); y < Y(12.9); y += 8) { g.beginPath(); g.moveTo(A + 8, y); g.lineTo(B - 8, y); g.stroke(); }
    g.fillStyle = '#1a1a1e'; g.fillRect(A - 4, Y(13.35), B - A + 8, 5); for (const x of [A - 3, B + 3]) { g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(x, Y(13.3), 5, 0, 6.3); g.fill(); g.fillStyle = '#5a5a62'; g.beginPath(); g.arc(x, Y(13.3), 2.5, 0, 6.3); g.fill(); }
  }
  function tnTenderOut(g) {
    const T = TILE, X0 = TN_TENDER.x0 * T, X1 = TN_TENDER.x1 * T, W = X1 - X0, Y = v => v * T;
    g.fillStyle = '#0e0f12'; tnRR(g, X0, Y(7.75), W, Y(2.3), 8); g.fill(); g.fillStyle = '#202228'; tnRR(g, X0 + 4, Y(7.85), W - 8, Y(2.1), 6); g.fill();
    for (let k = 0; k < 170; k++) { const x = X0 + 8 + hash(k, 3) * (W - 16) * .85, y = Y(8.0) + hash(3, k) * Y(1.75), s = 3 + hash(k, 9) * 5; g.fillStyle = hash(k, 7) > .7 ? '#3a3c44' : '#121316'; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y); g.lineTo(x, y + s * .6); g.lineTo(x - s * .8, y); g.fill(); } // the coal
    { const hx = X1 - 1.1 * T, hy = Y(8.9); g.fillStyle = '#34363e'; g.beginPath(); g.ellipse(hx, hy, 12, 8, 0, 0, 6.3); g.fill(); g.fillStyle = '#5a5c64'; g.beginPath(); g.ellipse(hx, hy - 1, 9, 5.5, 0, 0, 6.3); g.fill(); } // the water hatch
    { const gr = g.createLinearGradient(0, Y(10.05), 0, Y(13.15)); gr.addColorStop(0, '#22252c'); gr.addColorStop(1, '#0e0f12'); g.fillStyle = gr; g.fillRect(X0, Y(10.05), W, Y(3.1)); }
    g.strokeStyle = TN_RED; g.lineWidth = 2; g.strokeRect(X0 + 8, Y(10.35), W - 16, Y(2.5)); g.strokeStyle = TN_GOLD; g.lineWidth = 1; g.strokeRect(X0 + 12, Y(10.47), W - 24, Y(2.26));
    g.save(); g.fillStyle = TN_GOLD; g.font = 'bold 11px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; try { g.letterSpacing = '4px'; } catch (e) { } g.fillText('EXPRESO REAL', X0 + W / 2, Y(11.35)); g.font = 'italic 8px Georgia, serif'; try { g.letterSpacing = '2px'; } catch (e) { } g.fillText('de Valdoria', X0 + W / 2, Y(11.95)); g.restore();
    g.fillStyle = '#101012'; g.fillRect(X0 + 4, Y(13.15), W - 8, Y(.35)); g.fillStyle = '#1c1c20'; g.fillRect(X0 + 1.2 * T, Y(13.4), W - 2.4 * T, Y(.4));
  }
  function tnLocoOut(g) {
    const T = TILE, Y = v => v * T, cab0 = TN_CAB.x0 * T, cab1 = TN_CAB.x1 * T, b0 = cab1, b1 = 143 * T, sb1 = 145.8 * T;
    // the cab
    tnRoof(g, TN_CAB.x0 - .1, TN_CAB.x1 + .2, 7.65, 10.0, true);
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(13.15)); gr.addColorStop(0, '#262a32'); gr.addColorStop(1, '#101114'); g.fillStyle = gr; g.fillRect(cab0, Y(10), cab1 - cab0, Y(3.15)); }
    g.strokeStyle = TN_RED; g.lineWidth = 2; g.strokeRect(cab0 + 6, Y(10.3), cab1 - cab0 - 12, Y(2.6));
    g.fillStyle = '#0a0a0c'; tnArchWin(g, 121.6 * T, Y(10.35), Y(11.6), .95 * T); g.fill(); { const gl = g.createLinearGradient(0, Y(10.4), 0, Y(11.6)); gl.addColorStop(0, '#ffcf80'); gl.addColorStop(1, '#c0501e'); g.fillStyle = gl; tnArchWin(g, 121.6 * T, Y(10.42), Y(11.55), .88 * T); g.fill(); } // the firelight inside
    g.strokeStyle = TN_GOLD; g.lineWidth = 1.5; tnArchWin(g, 121.6 * T, Y(10.42), Y(11.55), .88 * T); g.stroke();
    g.fillStyle = '#b8963a'; tnRR(g, 123.4 * T, Y(11.95), Y(1.3), Y(.5), 3); g.fill(); g.fillStyle = '#1a1a1e'; g.font = 'bold 9px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1847', 124.05 * T, Y(12.2));
    // the boiler: from above a long round top, from the side a dark cylinder with brass bands
    { const gr = g.createLinearGradient(0, Y(8), 0, Y(10.05)); gr.addColorStop(0, '#16181c'); gr.addColorStop(.45, '#5a5e68'); gr.addColorStop(.7, '#2c2f36'); gr.addColorStop(1, '#121316'); g.fillStyle = gr; g.fillRect(b0, Y(8), b1 - b0, Y(2.05)); }
    { const gr = g.createLinearGradient(0, Y(10), 0, Y(12.45)); gr.addColorStop(0, '#3e434c'); gr.addColorStop(.25, '#1e2126'); gr.addColorStop(1, '#0c0d10'); g.fillStyle = gr; g.fillRect(b0, Y(10), b1 - b0, Y(2.45)); }
    for (let x = 127.5; x < 143; x += 3) { g.fillStyle = '#b8963a'; g.fillRect(x * T, Y(8), 3, Y(4.45)); g.fillStyle = 'rgba(255,240,200,.4)'; g.fillRect(x * T, Y(8.7), 3, Y(.4)); }
    g.fillStyle = '#d0b070'; g.fillRect(b0, Y(11.2), b1 - b0, 2); // the handrail
    { const gr = g.createLinearGradient(0, Y(8), 0, Y(12.45)); gr.addColorStop(0, '#0c0d10'); gr.addColorStop(.5, '#24272e'); gr.addColorStop(1, '#08090a'); g.fillStyle = gr; g.fillRect(b1, Y(8), sb1 - b1, Y(4.45)); } // the smokebox
    g.fillStyle = '#2c2f36'; g.fillRect(sb1 - 6, Y(8.1), 6, Y(4.3)); g.fillStyle = '#5a5e68'; g.fillRect(sb1 - 3, Y(8.3), 2, Y(3.9));
    g.fillStyle = '#7a2018'; g.fillRect(b0, Y(12.45), sb1 - b0, Y(.15)); g.fillStyle = TN_RED; g.fillRect(b0, Y(12.45), sb1 - b0, 2);
    g.fillStyle = '#5a1812'; g.fillRect(b0 + 4, Y(12.6), sb1 - b0 - 8, Y(.6)); // the frames
    for (const x of [129.2, 132, 134.8]) { g.fillStyle = '#7a2018'; g.beginPath(); g.arc(x * T, Y(13.5), 1.08 * T, Math.PI, 0); g.lineTo(x * T + 1.08 * T, Y(12.6)); g.lineTo(x * T - 1.08 * T, Y(12.6)); g.fill(); g.strokeStyle = TN_GOLD; g.lineWidth = 1; g.beginPath(); g.arc(x * T, Y(13.5), 1.08 * T, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); } // splashers over the drivers
    g.fillStyle = '#1a1c20'; tnRR(g, 136.6 * T, Y(12.55), 2.2 * T, Y(1.1), 6); g.fill(); g.fillStyle = '#b8963a'; g.fillRect(136.6 * T, Y(12.6), 4, Y(1)); g.fillRect(138.8 * T - 4, Y(12.6), 4, Y(1)); // the cylinder
    // domes and chimney, rising above the boiler
    const dome = (x, w, h, col, hi) => { g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x * T + 3, Y(9.2), w * T, 6, 0, 0, 6.3); g.fill(); g.fillStyle = col; g.beginPath(); g.moveTo((x - w) * T, Y(9.25)); g.quadraticCurveTo((x - w) * T, Y(9.25 - h), x * T, Y(9.25 - h)); g.quadraticCurveTo((x + w) * T, Y(9.25 - h), (x + w) * T, Y(9.25)); g.fill(); g.fillStyle = hi; g.beginPath(); g.ellipse((x - w * .3) * T, Y(9.25 - h * .7), w * T * .25, h * T * .2, 0, 0, 6.3); g.fill(); };
    dome(130.5, .55, 1.0, '#202228', 'rgba(255,255,255,.25)'); dome(134.5, .6, 1.3, '#b8903a', 'rgba(255,250,220,.6)');
    g.fillStyle = '#d8b060'; g.fillRect(127.9 * T, Y(8.3), 6, Y(.7)); g.fillRect(128.1 * T, Y(8.15), 8, 4); // safety valve
    { const cx = 141.5 * T; g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(cx + 3, Y(9.2), 16, 6, 0, 0, 6.3); g.fill(); g.fillStyle = '#121316'; g.beginPath(); g.moveTo(cx - 14, Y(9.3)); g.lineTo(cx - 9, Y(8.6)); g.lineTo(cx - 9, Y(6.3)); g.lineTo(cx + 9, Y(6.3)); g.lineTo(cx + 9, Y(8.6)); g.lineTo(cx + 14, Y(9.3)); g.fill(); // the chimney
      g.fillStyle = '#2a2d34'; g.fillRect(cx - 12, Y(6.05), 24, Y(.3)); g.fillStyle = '#b8963a'; g.fillRect(cx - 12, Y(6.05), 24, 2); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(cx - 6, Y(6.4), 3, Y(2.1)); }
    { const lx = 144.8 * T, ly = Y(8.2); g.fillStyle = '#121316'; g.fillRect(lx - 5, ly + 10, 10, 8); g.fillStyle = '#b8963a'; tnRR(g, lx - 9, ly - 6, 18, 16, 4); g.fill(); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(lx + 9, ly + 2, 5, -1.5, 1.5); g.fill(); } // the headlamp
    g.fillStyle = TN_RED; g.fillRect(145.4 * T, Y(12.55), 1.8 * T, Y(.75)); g.fillStyle = TN_GOLD; g.fillRect(145.4 * T, Y(12.55), 1.8 * T, 1.5);
    for (const y of [12.75, 13.1]) { g.fillStyle = '#2a2a30'; g.fillRect(147.2 * T, Y(y) - 2, 8, 4); g.fillStyle = '#5a5a62'; g.beginPath(); g.ellipse(147.2 * T + 9, Y(y), 2.5, 5, 0, 0, 6.3); g.fill(); } // buffers
    g.fillStyle = '#1a1c20'; g.beginPath(); g.moveTo(145.6 * T, Y(13.3)); g.lineTo(147.4 * T, Y(13.3)); g.lineTo(148.5 * T, Y(14.4)); g.lineTo(145.6 * T, Y(14.4)); g.fill(); // the cowcatcher
    g.strokeStyle = '#4a4c54'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) { const x = 145.8 * T + k * 9; g.beginPath(); g.moveTo(x, Y(13.35)); g.lineTo(x + 8 + k * 3, Y(14.38)); g.stroke(); }
    g.fillStyle = '#101012'; g.fillRect(cab0 + 4, Y(13.15), cab1 - cab0 - 8, Y(.35));
    // the whistle and the cab's roof edge
    g.fillStyle = '#d8b060'; g.fillRect(126.4 * T, Y(7.5), 4, Y(.8)); g.beginPath(); g.ellipse(126.4 * T + 2, Y(7.45), 4, 2, 0, 0, 6.3); g.fill();
  }

  // ---------- the inside of the cars (shown when you walk in), painted once; the windows are holes that show the land running past ----------
  function tnCarIn(g, c) {
    const T = TILE, X0 = c.x0 * T, X1 = c.x1 * T, W = X1 - X0, Y = v => v * T, cab = c.k === 'cab';
    g.fillStyle = '#221a1e'; g.fillRect(X0, Y(7.7), W, Y(.3)); g.fillStyle = TN_GOLD; g.fillRect(X0, Y(7.97), W, 1.5);
    { const gr = g.createLinearGradient(0, Y(8), 0, Y(8.32)); gr.addColorStop(0, cab ? '#3a3c42' : '#f0e4c8'); gr.addColorStop(1, cab ? '#2a2c30' : '#cdb890'); g.fillStyle = gr; g.fillRect(X0, Y(8), W, Y(.32)); }
    { const gr = g.createLinearGradient(0, Y(8.32), 0, Y(11)); if (cab) { gr.addColorStop(0, '#3a3228'); gr.addColorStop(1, '#22201c'); } else if (c.k === 'sleep') { gr.addColorStop(0, '#7a4a2a'); gr.addColorStop(1, '#4e2a16'); } else { gr.addColorStop(0, '#6e3222'); gr.addColorStop(1, '#461c12'); } g.fillStyle = gr; g.fillRect(X0, Y(8.32), W, Y(2.68)); }
    const bar = c.k === 'salon' ? [74.5, 79.5] : null, wins = cab ? [121.8] : c.k === 'sleep' ? [] : tnWins(c).filter(x => !bar || x < bar[0] || x > bar[1]);
    const wy0 = Y(c.k === 'obs' ? 8.5 : 8.65), wy1 = Y(c.k === 'obs' ? 10.55 : 10.25), whw = (c.k === 'obs' ? .64 : cab ? .7 : .5) * T;
    g.save(); g.globalCompositeOperation = 'destination-out'; for (const wx of wins) { tnArchWin(g, wx * T, wy0, wy1, whw); g.fill(); } g.restore();
    for (const wx of wins) { const cx = wx * T; g.strokeStyle = TN_GOLD; g.lineWidth = 2.5; tnArchWin(g, cx, wy0, wy1, whw); g.stroke();
      if (!cab) { g.fillStyle = '#8a1e26'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (whw + 4), wy0 - 2); g.quadraticCurveTo(cx + s * whw * .4, wy0 + 8, cx + s * whw * .75, wy1 - 10); g.quadraticCurveTo(cx + s * whw * .95, wy1, cx + s * (whw + 3), wy1 + 2); g.closePath(); g.fill(); } g.fillStyle = TN_GOLD; g.fillRect(cx - whw - 5, wy0 - 4, whw * 2 + 10, 2.5); } }
    if (!cab) {
      for (let k = 0; k + 1 < wins.length; k++) { const sx = (wins[k] + wins[k + 1]) / 2 * T, sy = Y(9.05); const gl = g.createRadialGradient(sx, sy, 0, sx, sy, 18); gl.addColorStop(0, 'rgba(255,220,150,.45)'); gl.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gl; g.fillRect(sx - 18, sy - 18, 36, 36); g.fillStyle = '#c8a040'; g.fillRect(sx - 1.5, sy, 3, 8); g.fillStyle = '#fff0c8'; g.beginPath(); g.ellipse(sx, sy - 2, 4, 5, 0, 0, 6.3); g.fill(); } // brass sconces
      g.fillStyle = TN_GOLD; g.fillRect(X0, Y(10.33), W, 2);
      for (let x = X0 + 6; x < X1 - 30; x += 34) { g.fillStyle = 'rgba(255,210,150,.12)'; g.fillRect(x, Y(10.45), 28, Y(.42)); g.strokeStyle = 'rgba(30,10,4,.5)'; g.lineWidth = 1; g.strokeRect(x, Y(10.45), 28, Y(.42)); } // marquetry
    }
    g.fillStyle = '#1e100a'; g.fillRect(X0, Y(10.92), W, Y(.08));
    { const gr = g.createLinearGradient(0, Y(11), 0, Y(13)); if (cab) { gr.addColorStop(0, '#3a3c42'); gr.addColorStop(1, '#55585f'); } else { gr.addColorStop(0, '#4a1014'); gr.addColorStop(1, '#7a1e22'); } g.fillStyle = gr; g.fillRect(X0, Y(11), W, Y(2)); }
    if (cab) { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let x = X0 + 8; x < X1; x += 10) for (let y = Y(11.2); y < Y(13); y += 10) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 4); g.stroke(); } }
    else { g.fillStyle = 'rgba(212,176,90,.28)'; for (let x = X0 + 10; x < X1 - 4; x += 22) for (const y of [11.55, 12.35]) { const py = Y(y) + ((x / 22) % 2 ? 6 : 0); g.beginPath(); g.moveTo(x, py - 4); g.lineTo(x + 5, py); g.lineTo(x, py + 4); g.lineTo(x - 5, py); g.fill(); } g.fillStyle = 'rgba(212,176,90,.5)'; g.fillRect(X0, Y(11.22), W, 1.5); g.fillRect(X0, Y(12.86), W, 1.5); }
    g.fillStyle = TN_NAVY; g.fillRect(X0, Y(13), W, Y(.35)); g.fillStyle = TN_GOLD; g.fillRect(X0, Y(13), W, 2); // the cut edge of the near wall
    for (const x of [X0, X1 - 4]) { g.fillStyle = '#2a140c'; g.fillRect(x, Y(7.7), 4, Y(5.3)); }
    const chair = (x, col, flip) => { const px = x * T; g.fillStyle = '#2a1a0e'; g.fillRect(px - 9, Y(11.95), 2, 8); g.fillRect(px + 7, Y(11.95), 2, 8); g.fillStyle = col; tnRR(g, px - 10, Y(10.85), 20, Y(.8), 6); g.fill(); tnRR(g, px - 11, Y(11.55), 22, Y(.45), 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(px - 7, Y(10.95), 3, Y(.55)); g.fillStyle = TN_GOLD; g.fillRect(px - 11, Y(11.98), 22, 1.5); };
    if (c.k === 'obs') {
      for (const x of [8, 12, 16, 20, 24]) { chair(x + .5, '#2e6a46'); const tx = (x + 2.5) * T; g.fillStyle = '#4a2a16'; g.fillRect(tx - 1.5, Y(11.7), 3, Y(.55)); g.fillStyle = '#6e3e20'; g.beginPath(); g.ellipse(tx, Y(11.7), 8, 3, 0, 0, 6.3); g.fill(); g.fillStyle = '#f4f0e6'; g.fillRect(tx - 3, Y(11.5), 4, 5); }
      { const px = (c.x0 + .9) * T; g.fillStyle = '#6a3a1e'; g.fillRect(px - 7, Y(11.6), 14, Y(.55)); g.fillStyle = '#2e6a2e'; for (let k = 0; k < 7; k++) { const a = -2.6 + k * .37; g.beginPath(); g.ellipse(px + Math.cos(a) * 10, Y(11.3) + Math.sin(a) * 12, 9, 3, a, 0, 6.3); g.fill(); } } // a potted palm
    } else if (c.k === 'dine') {
      for (const x of [33, 38, 43, 48]) { chair(x - .5, '#8a1e26'); chair(x + 1.5, '#8a1e26'); const tx = (x + .5) * T; g.fillStyle = '#f6f2e8'; tnRR(g, tx - 15, Y(11.3), 30, Y(.55), 3); g.fill(); g.fillStyle = '#e2dccc'; g.fillRect(tx - 15, Y(11.6), 30, Y(.4)); g.fillStyle = '#c8c4b8'; g.fillRect(tx - 15, Y(11.98), 30, 1);
        g.fillStyle = '#d8c070'; g.fillRect(tx - 1, Y(10.85), 2, Y(.45)); g.fillStyle = '#f0a0a8'; g.beginPath(); g.moveTo(tx - 5, Y(10.7)); g.lineTo(tx + 5, Y(10.7)); g.lineTo(tx + 8, Y(10.92)); g.lineTo(tx - 8, Y(10.92)); g.fill(); // table lamp
        g.fillStyle = '#ffffff'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(tx + s * 9, Y(11.4), 4.5, 1.8, 0, 0, 6.3); g.fill(); } g.fillStyle = 'rgba(200,230,255,.7)'; g.fillRect(tx - 4, Y(11.2), 2, 5); g.fillRect(tx + 3, Y(11.2), 2, 5); }
    } else if (c.k === 'salon') {
      { const px = 59 * T; g.fillStyle = '#0c0c0e'; g.beginPath(); g.moveTo(px, Y(11.9)); g.lineTo(px, Y(11.15)); g.quadraticCurveTo(px + 40, Y(11.0), px + 2 * T, Y(11.3)); g.lineTo(px + 2 * T, Y(11.9)); g.fill(); g.beginPath(); g.moveTo(px + 6, Y(11.12)); g.lineTo(px + 52, Y(10.1)); g.lineTo(px + 54, Y(10.2)); g.lineTo(px + 14, Y(11.1)); g.fill(); g.strokeStyle = '#3a3a40'; g.lineWidth = 1; g.beginPath(); g.moveTo(px + 30, Y(11.05)); g.lineTo(px + 34, Y(10.55)); g.stroke(); // the grand piano, lid up
        g.fillStyle = '#f4f2ea'; g.fillRect(px + 2, Y(11.75), 2 * T - 4, 4); g.fillStyle = '#0c0c0e'; for (let k = 0; k < 18; k++) if (k % 7 !== 2 && k % 7 !== 6) g.fillRect(px + 5 + k * 3.3, Y(11.75), 1.6, 2.5); g.fillStyle = '#0c0c0e'; g.fillRect(px + 6, Y(11.9), 3, 8); g.fillRect(px + 2 * T - 9, Y(11.9), 3, 8); g.fillRect(px + 22, Y(12.15), 22, 5); }
      for (const x of [65, 70]) { const px = x * T, w = 2 * T; g.fillStyle = '#6a1424'; tnRR(g, px, Y(10.85), w, Y(.75), 8); g.fill(); tnRR(g, px - 3, Y(11.45), w + 6, Y(.5), 5); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; for (let k = 1; k < 4; k++) { g.beginPath(); g.arc(px + k * w / 4, Y(11.15), 1.5, 0, 6.3); g.fill(); } g.fillStyle = TN_GOLD; g.fillRect(px - 3, Y(11.93), w + 6, 1.5); g.fillStyle = '#2a1a0e'; g.fillRect(px, Y(11.95), 3, 6); g.fillRect(px + w - 3, Y(11.95), 3, 6); } // sofas
      { const a = 74.6 * T, b = 79.4 * T; g.fillStyle = '#3a1e10'; g.fillRect(a, Y(8.55), b - a, Y(1.9)); for (const y of [9.2, 9.85]) { g.fillStyle = '#6a4020'; g.fillRect(a + 3, Y(y), b - a - 6, 3); for (let x = a + 6; x < b - 6; x += 7) { const h = 10 + hash(x, y * 10) * 6; g.fillStyle = ['#2e6a3a', '#8a2a1e', '#c8a040', '#5a3a8a', '#e8e0c8'][Math.floor(hash(y * 10, x) * 5)]; g.fillRect(x, Y(y) - h, 4, h); g.fillRect(x + 1, Y(y) - h - 4, 2, 4); } } g.strokeStyle = TN_GOLD; g.lineWidth = 2; g.strokeRect(a, Y(8.55), b - a, Y(1.9)); // the bottles behind the bar
        g.fillStyle = '#5a2e16'; g.fillRect(75 * T, Y(11.2), 4 * T, Y(.8)); g.fillStyle = '#e8e2d6'; g.fillRect(75 * T - 3, Y(11.12), 4 * T + 6, 4); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let x = 75 * T + 16; x < 79 * T; x += 16) { g.beginPath(); g.moveTo(x, Y(11.25)); g.lineTo(x, Y(11.98)); g.stroke(); } g.fillStyle = '#c8a040'; g.fillRect(75 * T, Y(11.95), 4 * T, 2); }
      { const cx = 68 * T; g.strokeStyle = '#c8a040'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, Y(8.0)); g.lineTo(cx, Y(8.35)); g.stroke(); g.fillStyle = '#d8b860'; g.beginPath(); g.ellipse(cx, Y(8.55), 16, 4, 0, 0, 6.3); g.fill(); for (let k = -2; k <= 2; k++) { g.fillStyle = '#fff4d0'; g.fillRect(cx + k * 6 - 1, Y(8.3), 2, 5); } const gl = g.createRadialGradient(cx, Y(8.5), 0, cx, Y(8.5), 40); gl.addColorStop(0, 'rgba(255,230,160,.35)'); gl.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = gl; g.fillRect(cx - 40, Y(8.5) - 40, 80, 80); } // a chandelier
    } else if (c.k === 'sleep') {
      for (let x = c.x0 + 1.8, n = 1; x < c.x1 - 1.5; x += 2.6, n++) { const px = x * T; g.fillStyle = '#5a3018'; g.fillRect(px - 16, Y(8.55), 32, Y(2.4)); g.strokeStyle = TN_GOLD; g.lineWidth = 1.5; g.strokeRect(px - 16, Y(8.55), 32, Y(2.4)); g.fillStyle = '#efe2c0'; g.fillRect(px - 11, Y(8.8), 22, Y(.9)); g.strokeStyle = 'rgba(160,130,80,.6)'; g.lineWidth = 1; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(px - 9 + k * 7, Y(8.85)); g.lineTo(px - 5 + k * 7, Y(9.65)); g.stroke(); } // compartment doors with frosted glass
        g.fillStyle = '#c8a040'; g.fillRect(px - 5, Y(10.0), 10, 7); g.fillStyle = '#2a1a0e'; g.font = 'bold 6px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), px, Y(10.0) + 3.7); g.fillStyle = '#c8a040'; g.beginPath(); g.arc(px + 11, Y(10.15), 2, 0, 6.3); g.fill(); }
      for (const x of [90, 100]) { const px = x * T; g.fillStyle = '#6a3e1e'; g.fillRect(px + 2, Y(11.25), 28, Y(.75)); g.fillStyle = '#4a2a12'; g.fillRect(px + 2, Y(11.25), 28, 4); g.fillStyle = '#c8a040'; for (const [a, b] of [[2, 11.25], [26, 11.25], [2, 11.85], [26, 11.85]]) g.fillRect(px + a, Y(b), 4, 4); g.fillStyle = '#2a1a0e'; g.fillRect(px + 9, Y(11.25), 2, Y(.75)); g.fillRect(px + 21, Y(11.25), 2, Y(.75)); } // steamer trunks
    } else if (cab) {
      const px = 125 * T; g.fillStyle = '#1a1c20'; g.fillRect(px, Y(8.3), T, Y(4.7)); g.fillStyle = '#b8963a'; g.fillRect(px, Y(8.3), 3, Y(4.7)); // the boiler's back: gauges, pipes, the firebox door
      for (const [x, y] of [[.4, 8.9], [.75, 9.3]]) { g.fillStyle = '#d8c070'; g.beginPath(); g.arc(px + x * T, Y(y), 6, 0, 6.3); g.fill(); g.fillStyle = '#f4f0e0'; g.beginPath(); g.arc(px + x * T, Y(y), 4.5, 0, 6.3); g.fill(); g.strokeStyle = '#1a1a1e'; g.lineWidth = 1; g.beginPath(); g.moveTo(px + x * T, Y(y)); g.lineTo(px + x * T + 3, Y(y) - 2); g.stroke(); }
      g.strokeStyle = '#b8963a'; g.lineWidth = 3; g.beginPath(); g.moveTo(px + 4, Y(9.9)); g.lineTo(px - 14, Y(10.1)); g.stroke(); g.fillStyle = '#8a2a1e'; g.beginPath(); g.arc(px - 14, Y(10.1), 3, 0, 6.3); g.fill(); // the regulator
      g.fillStyle = '#0a0a0c'; tnRR(g, px + 4, Y(11.35), T - 8, Y(.8), 4); g.fill();
      g.fillStyle = '#3a2a1a'; g.fillRect(120 * T, Y(11.6), 6, Y(1)); g.fillStyle = '#5a5c62'; g.beginPath(); g.moveTo(120 * T - 4, Y(12.55)); g.lineTo(120 * T + 10, Y(12.55)); g.lineTo(120 * T + 8, Y(12.85)); g.lineTo(120 * T - 2, Y(12.85)); g.fill(); // a shovel
    }
  }
  let tnExt = null, tnInt = null;
  function tnPaint(m) {
    const W = TN_C * TILE, H = TN_R * TILE;
    tnExt = document.createElement('canvas'); tnExt.width = W; tnExt.height = H; const e = tnExt.getContext('2d');
    for (const [a, b, bel] of TN_GAPS) tnGapOut(e, a, b, bel);
    for (const c of TN_CARS) tnCarOut(e, c);
    tnTenderOut(e); tnLocoOut(e);
    tnInt = document.createElement('canvas'); tnInt.width = W; tnInt.height = H; const n = tnInt.getContext('2d');
    for (const c of TN_CARS) tnCarIn(n, c);
    tnCarIn(n, { k: 'cab', x0: TN_CAB.x0, x1: TN_CAB.x1 });
    m.fillStyle = '#6f9fd0'; m.fillRect(0, 0, W, H); m.drawImage(tnExt, 0, 0);
  }

  // ---------- the land running past (drawn every frame, behind the train) ----------
  function tnScene(c, V, d) {
    const T = TILE, xa = V.x - 4, xb = V.x + V.w + 4, ya = V.y - 4, yb = V.y + V.h + 4, sil = (f, step, top, col, bottom) => { c.fillStyle = col; c.beginPath(); c.moveTo(xa, bottom); for (let x = xa; x <= xb + step; x += step) c.lineTo(x, top(x + d * f)); c.lineTo(xb + step, bottom); c.closePath(); c.fill(); };
    { const gr = c.createLinearGradient(0, -2 * T, 0, 11 * T); gr.addColorStop(0, '#5a8ac8'); gr.addColorStop(.55, '#a8c4dc'); gr.addColorStop(.85, '#f4d8a8'); gr.addColorStop(1, '#f8e2b8'); c.fillStyle = gr; c.fillRect(xa, ya, xb - xa, yb - ya); }
    { const sx = V.x + V.w * .78, sy = 2.6 * T, gl = c.createRadialGradient(sx, sy, 0, sx, sy, 90); gl.addColorStop(0, 'rgba(255,250,220,.95)'); gl.addColorStop(.18, 'rgba(255,240,190,.8)'); gl.addColorStop(.2, 'rgba(255,230,170,.35)'); gl.addColorStop(1, 'rgba(255,220,160,0)'); c.fillStyle = gl; c.fillRect(sx - 90, sy - 90, 180, 180); }
    { const f = .03, cw = 420, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = i0; i <= i1; i++) { if (hash(i, 61) < .35) continue; const x = i * cw + hash(i, 62) * 200 - d * f, y = (.8 + hash(i, 63) * 3.6) * T, s = .7 + hash(i, 64) * .8; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x + (k - 2) * 22 * s, y + Math.abs(k - 2) * 4 * s, (26 - Math.abs(k - 2) * 5) * s, (12 - Math.abs(k - 2) * 2) * s, 0, 0, 6.3); c.fill(); } } }
    sil(.06, 10, u => (7.3 - Math.sin(u * .0042) * 1.2 - Math.sin(u * .0097 + 1) * .7 - Math.abs(Math.sin(u * .023 + 2)) * .45) * T, '#98aac6', 15 * T);
    { const f = .06, cw = 240, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) { const u = i * cw + 120, top = (7.3 - Math.sin(u * .0042) * 1.2 - Math.sin(u * .0097 + 1) * .7 - Math.abs(Math.sin(u * .023 + 2)) * .45) * T; if (top > 6.2 * T) continue; const x = u - d * f; c.fillStyle = 'rgba(250,250,255,.85)'; c.beginPath(); c.moveTo(x - 20, top + 14); c.lineTo(x, top); c.lineTo(x + 22, top + 16); c.lineTo(x + 8, top + 10); c.lineTo(x - 6, top + 15); c.fill(); } } // snow on the high peaks
    sil(.16, 8, u => (9.5 - Math.sin(u * .006 + 3) * .75 - Math.sin(u * .017) * .35) * T, '#86a676', 15 * T);
    { const f = .16, cw = 1100, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) { const r = hash(i, 71); if (r < .3) continue; const u = i * cw + 300, x0 = u - d * f, top = (9.5 - Math.sin(u * .006 + 3) * .75 - Math.sin(u * .017) * .35) * T;
      if (r > .8) { c.fillStyle = '#7a8496'; c.fillRect(x0 - 18, top - 30, 36, 30); for (const sx of [-22, 14]) { c.fillRect(x0 + sx, top - 40, 8, 40); c.beginPath(); c.moveTo(x0 + sx - 2, top - 40); c.lineTo(x0 + sx + 4, top - 50); c.lineTo(x0 + sx + 10, top - 40); c.fillStyle = '#5a5470'; c.fill(); c.fillStyle = '#7a8496'; } c.fillStyle = '#5a6476'; for (let k = 0; k < 4; k++) c.fillRect(x0 - 16 + k * 10, top - 34, 6, 5); } // a castle far away
      else for (let k = 0; k < 5; k++) { const hx = x0 + k * 16 - 30 + hash(i, k) * 6, hy = top + 4 + Math.abs(k - 2) * 2; c.fillStyle = '#e8dcc0'; c.fillRect(hx, hy - 8, 12, 8); c.fillStyle = k % 2 ? '#a84a30' : '#8a3a26'; c.beginPath(); c.moveTo(hx - 2, hy - 8); c.lineTo(hx + 6, hy - 14); c.lineTo(hx + 14, hy - 8); c.fill(); } } } // a village on the hills
    sil(.28, 8, u => (10.7 - Math.sin(u * .008 + 1) * .55 - Math.sin(u * .021 + 4) * .25) * T, '#6e9258', 15 * T);
    { const f = .28, cw = 1500, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) { if (hash(i, 81) < .5) continue; const u = i * cw + 500, x = u - d * f, top = (10.7 - Math.sin(u * .008 + 1) * .55 - Math.sin(u * .021 + 4) * .25) * T; c.fillStyle = '#e8e0cc'; c.beginPath(); c.moveTo(x - 7, top + 4); c.lineTo(x - 4, top - 26); c.lineTo(x + 4, top - 26); c.lineTo(x + 7, top + 4); c.fill(); c.fillStyle = '#8a4a2e'; c.beginPath(); c.moveTo(x - 6, top - 26); c.lineTo(x, top - 33); c.lineTo(x + 6, top - 26); c.fill(); c.save(); c.translate(x, top - 24); c.rotate(d * .0008 + i); c.fillStyle = '#5a4030'; for (let k = 0; k < 4; k++) { c.rotate(Math.PI / 2); c.fillRect(-1, 0, 3, 20); c.fillStyle = 'rgba(240,232,210,.9)'; c.fillRect(1, 5, 5, 14); c.fillStyle = '#5a4030'; } c.restore(); } } // windmills
    { const f = .45, cw = 30, i0 = Math.floor((xa + d * f) / cw) - 2, i1 = Math.ceil((xb + d * f) / cw) + 2; c.fillStyle = '#5a8448'; c.fillRect(xa, 11.7 * T, xb - xa, 3 * T); for (let i = i0; i <= i1; i++) { const r = hash(i, 91); if (r < .3) continue; const x = i * cw + hash(i, 92) * 14 - d * f, y = (11.9 + hash(i, 93) * .5) * T, s = .7 + hash(i, 94) * .6;
      if (r > .7) { c.fillStyle = '#2e5a34'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y - (34 - k * 9) * s); c.lineTo(x + (11 - k * 2) * s, y - (14 - k * 9) * s); c.lineTo(x - (11 - k * 2) * s, y - (14 - k * 9) * s); c.fill(); } c.fillStyle = '#3a2a1a'; c.fillRect(x - 1.5, y - 6 * s, 3, 6 * s); }
      else { c.fillStyle = '#3a2a1a'; c.fillRect(x - 1.5, y - 10 * s, 3, 10 * s); c.fillStyle = '#3e6e3a'; c.beginPath(); c.arc(x, y - 16 * s, 10 * s, 0, 6.3); c.fill(); c.fillStyle = '#5a8a4a'; c.beginPath(); c.arc(x - 3 * s, y - 19 * s, 6 * s, 0, 6.3); c.fill(); } } }
    { const f = .8, cw = 300, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; c.strokeStyle = 'rgba(40,36,34,.7)'; c.lineWidth = 1; for (let i = i0; i <= i1; i++) { const x = i * cw - d * f; for (const dy of [0, 8]) { c.beginPath(); c.moveTo(x - 12, (6.95 * T) + dy); c.quadraticCurveTo(x + cw / 2, 7.45 * T + dy, x + cw - 12, 6.95 * T + dy); c.stroke(); } } c.fillStyle = '#4a3a2c'; for (let i = i0; i <= i1; i++) { const x = i * cw - d * f; c.fillRect(x - 2, 6.7 * T, 4, 6.4 * T); c.fillRect(x - 14, 6.85 * T, 28, 3); } } // telegraph poles and wires
    { c.fillStyle = '#6e8a48'; c.fillRect(xa, 12.9 * T, xb - xa, 1.6 * T); const f = .95, cw = 12, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; c.fillStyle = '#5a7a3a'; for (let i = i0; i <= i1; i++) { const x = i * cw - d * f, y = (13.3 + hash(i, 101) * 1) * T; c.fillRect(x, y - 4, 2, 4); c.fillRect(x + 3, y - 6, 2, 6); } }
    { c.fillStyle = '#7e7264'; c.fillRect(xa, 14.45 * T, xb - xa, .95 * T); const cw = 26, i0 = Math.floor((xa + d) / cw) - 1, i1 = Math.ceil((xb + d) / cw) + 1; for (let i = i0; i <= i1; i++) { const x = i * cw - d; c.fillStyle = '#4a3426'; c.fillRect(x, 14.5 * T, 14, 7); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 4, 14.85 * T, 6 + hash(i, 5) * 8, 3); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 16, 14.95 * T, 3, 2); } // ballast and sleepers
      c.fillStyle = '#8c9098'; c.fillRect(xa, 14.4 * T, xb - xa, 5); c.fillStyle = '#d0d4da'; c.fillRect(xa, 14.4 * T, xb - xa, 1.5); }
    { const gr = c.createLinearGradient(0, 15.4 * T, 0, 16.7 * T); gr.addColorStop(0, '#8a7656'); gr.addColorStop(1, '#6e8a48'); c.fillStyle = gr; c.fillRect(xa, 15.4 * T, xb - xa, 1.3 * T); c.fillStyle = '#76984e'; c.fillRect(xa, 16.7 * T, xb - xa, Math.max(0, yb - 16.7 * T));
      const f = 1.35, cw = 16, i0 = Math.floor((xa + d * f) / cw) - 1, i1 = Math.ceil((xb + d * f) / cw) + 1; for (let i = i0; i <= i1; i++) { const x = i * cw - d * f, r = hash(i, 111), y = (16.9 + hash(i, 112) * 4.5) * T; if (y > yb) continue; if (r > .82) { c.fillStyle = ['#f4e46a', '#ffffff', '#e86a7a', '#a88ae8'][i & 3]; c.fillRect(x - 6, y, 12, 2.5); } else if (r > .4) { c.fillStyle = '#5e8240'; c.fillRect(x - 8, y, 16, 2); } } // blurred flowers and grass
      const fw = 130, j0 = Math.floor((xa + d * f) / fw) - 1, j1 = Math.ceil((xb + d * f) / fw) + 1; for (let i = j0; i <= j1; i++) { const x = i * fw - d * f; c.fillStyle = '#6a4a30'; c.fillRect(x - 3, 16.3 * T, 6, 1.1 * T); c.fillStyle = 'rgba(90,70,50,.6)'; c.fillRect(x - 3, 16.55 * T, fw, 2); if (hash(i, 121) > .6) { c.fillStyle = '#4a7a3a'; c.beginPath(); c.ellipse(x + 60, 17.6 * T, 30, 14, 0, 0, 6.3); c.fill(); c.fillStyle = '#5e9048'; c.beginPath(); c.ellipse(x + 54, 17.4 * T, 18, 9, 0, 0, 6.3); c.fill(); } } } // fence posts and bushes, close and fast
  }

  // ---------- each frame ----------
  function tnEnter() {
    city.tn = { d: 0, cut: TN_PIECES.map(() => 0), smk: [], clk: .6, whistle: 1.2, streak: [] };
    say('🚂 El Expreso Real · Sube al techo por las escaleras de entre vagones', '#ffe0a0', true);
  }
  function tnUpdate(dt) {
    const S = city && city.tn; if (!S) return; const T = TILE, d = dragon;
    S.d += TN_SPD * dt;
    for (let i = 0; i < TN_PIECES.length; i++) { const P = TN_PIECES[i], inside = d.y > 10.45 * T && d.x > P.a * T && d.x < P.b * T && !d.fly; S.cut[i] += ((inside ? 1 : 0) - S.cut[i]) * Math.min(1, dt * 9); }
    if (Math.random() < dt * 16) S.smk.push({ x: 141.5 * T + (Math.random() - .5) * 8, y: 6.0 * T, vx: -TN_SPD * .55 + (Math.random() - .5) * 30, vy: -55 - Math.random() * 30, r: 7, t: 0, max: 2.2 + Math.random() * .8 });
    if (Math.random() < dt * 2.5) S.smk.push({ x: 137 * T, y: 13.6 * T, vx: -TN_SPD * .45, vy: -10, r: 4, t: 0, max: .9, steam: true });
    for (const p of S.smk) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= Math.pow(.4, dt); p.r += (p.steam ? 14 : 22) * dt; }
    S.smk = S.smk.filter(p => p.t < p.max); if (S.smk.length > 90) S.smk.splice(0, S.smk.length - 90);
    if (Math.random() < dt * 9) S.streak.push({ x: (view ? view.x + view.w + 20 : d.x + 300), y: (view ? view.y : 0) + Math.random() * (view ? view.h : 400), t: 0, len: 30 + Math.random() * 50 });
    for (const s of S.streak) { s.t += dt; s.x -= TN_SPD * 1.6 * dt; } S.streak = S.streak.filter(s => s.t < 1.2);
    S.clk -= dt; if (S.clk <= 0) { S.clk = .95; tnSnd('clack'); }
    if (S.whistle > 0) { S.whistle -= dt; if (S.whistle <= 0) tnSnd('whistle'); }
  }
  function tnBlit(cv, x0, y0, x1, y1) { const T = TILE; x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(TN_C * T, Math.ceil(x1)); y1 = Math.min(TN_R * T, Math.ceil(y1)); if (x1 > x0 && y1 > y0) ctx.drawImage(cv, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); }
  function tnWheel(c, w, ang) {
    const T = TILE, x = w.x * T, y = w.y * T, r = w.r * T, big = w.k === 'drive';
    c.fillStyle = '#0e0e10'; c.beginPath(); c.arc(x, y, r, 0, 6.3); c.fill(); c.strokeStyle = '#5a5c62'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r - 1.5, 0, 6.3); c.stroke();
    c.fillStyle = big ? '#8a2018' : '#26272c'; c.beginPath(); c.arc(x, y, r - 4, 0, 6.3); c.fill();
    c.strokeStyle = big ? '#b83a2a' : '#4a4c54'; c.lineWidth = big ? 2.5 : 1.8; const n = big ? 14 : 8; c.beginPath(); for (let k = 0; k < n; k++) { const a = ang + k * Math.PI * 2 / n; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)); } c.stroke();
    if (big) { c.fillStyle = '#0e0e10'; c.beginPath(); c.arc(x - Math.cos(ang) * r * .45, y - Math.sin(ang) * r * .45, r * .3, ang - .9, ang + .9); c.lineTo(x, y); c.fill(); } // the counterweight
    c.fillStyle = '#b8963a'; c.beginPath(); c.arc(x, y, big ? 5 : 3, 0, 6.3); c.fill();
  }
  function tnGround(time) {
    const S = city && city.tn; if (!S || !tnExt || !view) return; const c = ctx, T = TILE, V = view;
    tnScene(c, V, S.d);
    const xa = V.x - 4, xb = V.x + V.w + 4, MY0 = 7.6 * T, MY1 = 13.36 * T, open = [];
    for (let i = 0; i < TN_PIECES.length; i++) if (S.cut[i] > .002) { const P = TN_PIECES[i]; if (P.b * T > xa && P.a * T < xb) open.push([P.a * T, P.b * T, S.cut[i]]); }
    tnBlit(tnExt, xa, V.y, xb, MY0); tnBlit(tnExt, xa, MY1, xb, V.y + V.h);
    { let x = xa; open.sort((p, q) => p[0] - q[0]); for (const [a, b] of open) { if (a > x) tnBlit(tnExt, x, MY0, Math.min(a, xb), MY1); x = Math.max(x, b); } if (x < xb) tnBlit(tnExt, x, MY0, xb, MY1); }
    for (const [a, b, k] of open) { c.save(); c.globalAlpha = k; tnBlit(tnInt, a, MY0, b, MY1); c.globalAlpha = 1 - k; tnBlit(tnExt, a, MY0, b, MY1); c.restore(); }
    { const ci = TN_PIECES.length - 1, k = S.cut[ci]; if (k > .02) { const fx = 125.5 * T, fy = 11.75 * T, fl = .75 + .25 * Math.sin(time * 13) * Math.sin(time * 7.3); c.save(); c.globalAlpha = k; c.fillStyle = `rgba(255,${150 + fl * 60 | 0},60,1)`; tnRR(c, fx - 10, fy - 9, 20, 18, 4); c.fill(); const gl = c.createRadialGradient(fx, fy, 0, fx, fy, 70); gl.addColorStop(0, `rgba(255,150,60,${.4 * fl})`); gl.addColorStop(1, 'rgba(255,150,60,0)'); c.fillStyle = gl; c.fillRect(fx - 70, fy - 70, 140, 140); c.restore(); } } // the fire in the firebox
    for (const w of TN_WHEELS) { if (w.x * T + 40 < xa || w.x * T - 40 > xb) continue; tnWheel(c, w, S.d / (w.r * T)); }
    { const a = S.d / (.95 * T), pr = .42 * T, pins = [129.2, 132, 134.8].map(x => [x * T + Math.cos(a) * pr, 13.5 * T + Math.sin(a) * pr]); if (pins[0][0] < xb + 80 && pins[2][0] > xa - 120) { // the rods: coupling rod between the drivers, connecting rod to the crosshead, piston rod into the cylinder
      c.strokeStyle = '#b8bcc4'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(pins[0][0], pins[0][1]); c.lineTo(pins[2][0], pins[2][1]); c.stroke();
      const chx = 134.8 * T + 2.1 * T + Math.cos(a) * pr, chy = 13.1 * T; c.strokeStyle = '#d0d4da'; c.lineWidth = 5; c.beginPath(); c.moveTo(pins[2][0], pins[2][1]); c.lineTo(chx, chy); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(chx, chy); c.lineTo(137.2 * T, chy); c.stroke(); c.fillStyle = '#5a5c62'; c.fillRect(chx - 5, chy - 5, 10, 10);
      c.fillStyle = '#e0c070'; for (const [x, y] of pins) { c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); } c.lineCap = 'butt'; } }
  }
  function tnWorld(time) { // smoke and steam blown back over the cars, the wind
    const S = city && city.tn; if (!S) return; const c = ctx;
    for (const p of S.smk) { const k = p.t / p.max, al = Math.min(1, p.t * 6) * (1 - k); c.fillStyle = p.steam ? `rgba(240,244,248,${.45 * al})` : `rgba(${70 + k * 90 | 0},${68 + k * 88 | 0},${72 + k * 86 | 0},${.6 * al})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.3); c.fill(); }
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; for (const s of S.streak) { c.globalAlpha = Math.sin(Math.min(1, s.t / 1.2) * Math.PI); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + s.len, s.y); c.stroke(); } c.globalAlpha = 1;
    { const lx = 145.4 * TILE, ly = 8.45 * TILE, gl = c.createRadialGradient(lx, ly, 0, lx, ly, 26); gl.addColorStop(0, 'rgba(255,248,210,.7)'); gl.addColorStop(1, 'rgba(255,248,210,0)'); c.fillStyle = gl; c.fillRect(lx - 26, ly - 26, 52, 52); } // the headlamp's glow
  }
  function tnSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, v, dl) => { dl = dl || 0; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + dl); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dl + dur); g.gain.setValueAtTime(.001, t + dl); g.gain.linearRampToValueAtTime(Math.max(.002, v), t + dl + Math.min(.06, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + dl + dur); o.connect(g); g.connect(out); o.start(t + dl); o.stop(t + dl + dur + .05); };
      const noise = (dur, v, f0, f1, dl) => { dl = dl || 0; const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t + dl); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dl + dur); g.gain.value = v; n.connect(f); f.connect(g); g.connect(out); n.start(t + dl); };
      if (kind === 'clack') { for (const dl of [0, .14]) { noise(.09, .16, 2600, 400, dl); tone('square', 110, 70, .06, .03, dl); } }
      else if (kind === 'whistle') { for (const [f, dl] of [[523, 0], [659, 0], [523, .9], [659, .9]]) tone('sine', f, f * .985, .75, .07, dl); noise(1.6, .05, 3000, 2000); }
    } catch (e) { }
  }

  registerMap({ id: 'v2tren', challenge: true, hidden: true, name: 'El Expreso Real', label: '🚂 El Expreso Real', ico: '🚂', boss: '???', region: 'Viajes 2.0', level: 28, xp: 860, wave: 16,
    grid: () => TN_GRID, paint: m => tnPaint(m), fights: [], citizens: 0, start: { x: 2.4, y: 12.1 }, testStart: { x: 2.4, y: 12.1 }, greeting: '🚂 El Expreso Real', bg: '#a8c4dc', light: () => 'rgba(14,12,40,0.06)',
    onEnter: () => tnEnter(), update: dt => tnUpdate(dt), drawGround: t => tnGround(t), drawWorld: t => tnWorld(t) });
