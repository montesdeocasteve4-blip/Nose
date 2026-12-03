  // ===== Viajes 2.0: panel del portal. Un mapa de atlas (terreno, costas, profundidad del mar) con los mapas rehechos en el orden del viaje; el resto queda sin cartografiar para los mapas futuros =====
  const VIAJES2 = [ // each remade map: id, name, where it sits on the atlas (x, y in map units; 'coast' = placed on the shore found at that y) and a short description of the place
    { id: 'v2valdoria', name: 'Capital de Valdoria', at: [148, 404], d: 'Un pueblo de casas medievales a ambos lados de un camino que serpentea. Plaza con pozo y mercado, un estanque, campos de cultivo y gallinas sueltas.' },
    { id: 'v2torreon', name: 'Torreón de Valdoria', at: [232, 372], d: 'La fortaleza sobre la colina. Se sube desde el patio sala a sala: gran salón, armería con fragua, cocina, capilla, calabozos y la galería de los reyes.' },
    { id: 'v2bosque', name: 'Bosque de Valdoria', at: [278, 438], d: 'Un bosque abierto y espeso al este del pueblo. Cae la noche a medida que te adentras, y al fondo se alza un árbol más viejo que el reino.' },
    { id: 'v2faro', name: 'Puerto de Valdoria', at: ['coast', 476], d: 'Una aldea de pescadores en la costa, de noche. Un muelle largo cruza el agua hasta el islote del faro, que se sube piso a piso.' },
    { id: 'v2pirata', name: 'Barco pirata', at: [548, 516], d: 'Mar abierto a bordo de un barco en marcha. Las olas lo mueven todo, la madera cruje y casi cualquier cosa de cubierta se puede romper.' },
    { id: 'v2abismo', name: 'El Abismo del Leviatán', at: [700, 612], d: 'El fondo del mar bajo la ruta de los barcos. Se nada con inercia, el fuego se vuelve vapor hirviente y las fumarolas del suelo lo recargan.' },
    { id: 'v2montana', name: 'La Montaña del Abominable', at: [872, 498], d: 'Sales del mar al pie de una montaña de roca y la subes a saltos, de repisa en repisa. Las cabras monteses defienden cada roca, y arriba hay una cueva.' },
    { id: 'v2templo', name: 'El Templo Shaolin', at: [906, 432], d: 'En la cima, sobre un mar de nubes, un templo de muros rojos. Los monjes entrenan en sus patios y, frente al Salón de los Mil Budas, medita el maestro.' },
    { id: 'v2volcan', name: 'El Volcán', at: [868, 318], d: 'Al norte de los Montes del Este, un volcán gigante que lleva siglos dormido. Un puente de piedra cruza un río de lava hasta la explanada a sus pies, junto a un lago de lava.' },
    { id: 'v2tren', name: 'El Expreso Real', at: [904, 238], d: 'Un tren muy viejo que cruza el reino de noche sin detenerse nunca. Nadie sabe quién lo conduce. Se camina por los techos de sus vagones y se baja a sus pasillos, alumbrados por lámparas de aceite.' }
  ];
  const V2M_W = 1000, V2M_H = 760;
  let v2mBase = null, v2mSel = null, v2mPts = null, v2mIsl = null;
  function v2mHash(i, j) { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); n ^= n >>> 16; return (n >>> 0) / 4294967295; }
  function v2mNoise(x, y) { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = v2mHash(i, j), b = v2mHash(i + 1, j), c = v2mHash(i, j + 1), e = v2mHash(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v; }
  function v2mFbm(x, y) { let s = 0, amp = .5, f = 1; for (let o = 0; o < 5; o++) { s += amp * v2mNoise(x * f + o * 17.3, y * f - o * 9.1); f *= 2.03; amp *= .5; } return s / .97; }
  function v2mElev(x, y) { // > 0 land, < 0 sea (its depth)
    const n = v2mFbm(x / 150, y / 150) - .5, n2 = v2mFbm(x / 38 + 40, y / 38) - .5;
    const blob = (cx, cy, rx, ry, top) => { const dx = (x - cx) / rx, dy = (y - cy) / ry; return top - Math.sqrt(dx * dx + dy * dy); };
    let h = Math.max(blob(180, 420, 220, 300, 1), blob(430, 70, 270, 150, .8), blob(920, 360, 210, 280, .85), blob(60, 760, 260, 120, .7)) + n * .95 + n2 * .16;
    if (h > 0) { const mk = Math.max(0, 1 - Math.hypot((x - 110) / 160, (y - 255) / 70)), rg = 1 - Math.abs(v2mFbm(x / 40 + 3, y / 40) * 2 - 1); h = h * .3 + mk * mk * rg * 1.05 + .9 * Math.max(0, v2mFbm(x / 70 + 11, y / 70 + 5) - .62) * Math.min(1, h); }
    else { const ux = (x - 700) * .89 + (y - 612) * .45, vy = -(x - 700) * .45 + (y - 612) * .89; h -= .75 * Math.exp(-(ux * ux) / 16000 - (vy * vy) / 900); }
    if (v2mIsl) { const dx = x - v2mIsl[0], dy = y - v2mIsl[1]; h = Math.max(h, .12 - Math.sqrt(dx * dx + dy * dy) / 60 + n2 * .05); }
    return h;
  }
  function v2mWoods(x, y) { const dx = (x - 285) / 88, dy = (y - 440) / 70; return 1 - Math.sqrt(dx * dx + dy * dy) + (v2mFbm(x / 30, y / 30 + 70) - .5) * .9; }
  function v2mLerp(stops, t) { if (t <= stops[0][0]) return stops[0][1]; for (let k = 1; k < stops.length; k++) if (t <= stops[k][0]) { const a = stops[k - 1], b = stops[k], f = (t - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * f, a[1][1] + (b[1][1] - a[1][1]) * f, a[1][2] + (b[1][2] - a[1][2]) * f]; } return stops[stops.length - 1][1]; }
  const V2M_LAND = [[0, [200, 204, 156]], [.12, [172, 190, 134]], [.32, [186, 174, 124]], [.55, [162, 138, 102]], [.8, [128, 110, 90]], [1.1, [236, 233, 226]]];
  const V2M_SEA = [[0, [196, 224, 230]], [.12, [152, 196, 214]], [.35, [104, 156, 190]], [.75, [62, 106, 150]], [1.4, [22, 46, 82]]];
  function v2mPlace() { // positions of the pins (the port goes where the coast actually is)
    v2mIsl = null; v2mPts = {};
    for (const m of VIAJES2) { let [x, y] = m.at; if (x === 'coast') { x = 250; while (x < 600 && v2mElev(x, y) > 0) x += 2; x -= 6; v2mIsl = [x + 34, y + 20]; } v2mPts[m.id] = [x, y]; }
  }
  function v2mSegDist(px, py, a, b) { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * vx + (py - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - a[0] - vx * t, py - a[1] - vy * t); }
  function v2mBuild() { // the terrain is generated once and kept
    v2mPlace();
    const W = V2M_W, H = V2M_H, E = new Float32Array(W * H), trail = VIAJES2.map(m => v2mPts[m.id]);
    if (v2mIsl) trail.splice(4, 0, v2mIsl);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) E[y * W + x] = v2mElev(x, y);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), img = g.createImageData(W, H), px = img.data;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, e = E[i], l = E[i - (x > 0 ? 1 : 0)], r = E[i + (x < W - 1 ? 1 : 0)], u = E[i - (y > 0 ? W : 0)], d = E[i + (y < H - 1 ? W : 0)];
      let c;
      if (e > 0) {
        c = v2mLerp(V2M_LAND, e).slice();
        const w = v2mWoods(x, y); if (w > 0 && e < .6) { const k = Math.min(1, w * 3) * (.75 + .25 * v2mNoise(x / 2.2, y / 2.2)); c[0] += (88 - c[0]) * k; c[1] += (116 - c[1]) * k; c[2] += (74 - c[2]) * k; }
        const sh = Math.max(.72, Math.min(1.3, 1 + ((l - r) + (u - d)) * 24)); c[0] *= sh; c[1] *= sh; c[2] *= sh;
        if (l <= 0 || r <= 0 || u <= 0 || d <= 0) c = [74, 64, 50];
      } else {
        c = v2mLerp(V2M_SEA, -e).slice();
        const lv = -e * 9; if (lv - Math.floor(lv) < .07 && -e > .02) { c[0] *= .93; c[1] *= .95; c[2] *= .97; }
        if (-e < .035) { c[0] += 14; c[1] += 10; c[2] += 6; }
      }
      let dm = 1e9; for (let k = 1; k < trail.length; k++) dm = Math.min(dm, v2mSegDist(x, y, trail[k - 1], trail[k]));
      const ft = Math.max(0, Math.min(1, (dm + (v2mFbm(x / 55, y / 55 + 300) - .5) * 110 - 120) / 80)), fog = ft * ft * (3 - 2 * ft);
      const grain = .965 + .05 * v2mHash(x, y);
      px[i * 4] = (c[0] + (238 - c[0]) * fog) * grain; px[i * 4 + 1] = (c[1] + (232 - c[1]) * fog) * grain; px[i * 4 + 2] = (c[2] + (216 - c[2]) * fog) * grain; px[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0); v2mBase = cv;
  }
  const V2M_SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
  function v2mLabel(g, txt, x, y, size, opt) { // atlas lettering: italic, spaced, with a soft paper halo
    opt = opt || {}; g.save(); g.font = `${opt.it === false ? '' : 'italic '}${opt.bold ? 700 : 500} ${size}px ${V2M_SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const sp = opt.sp || 0, chars = [...txt], ws = chars.map(ch => g.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (chars.length - 1);
    g.translate(x, y); if (opt.rot) g.rotate(opt.rot);
    let cx = -tot / 2; g.lineWidth = 3; g.strokeStyle = opt.halo || 'rgba(244,238,224,.55)'; g.fillStyle = opt.col || '#3a3024';
    chars.forEach((ch, k) => { const mx = cx + ws[k] / 2; if (opt.halo !== 'none') g.strokeText(ch, mx, 0); g.fillText(ch, mx, 0); cx += ws[k] + sp; });
    g.restore();
  }
  function v2mDraw(cv) { // terrain + vector layer (roads, routes, symbols, lettering), at 2x for sharp text
    const g = cv.getContext('2d'), P = v2mPts; g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(v2mBase, 0, 0, cv.width, cv.height); g.setTransform(2, 0, 0, 2, 0, 0);
    g.strokeStyle = 'rgba(70,60,45,.16)'; g.lineWidth = .6; for (let x = 50; x < V2M_W; x += 100) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, V2M_H); g.stroke(); } for (let y = 30; y < V2M_H; y += 100) { g.beginPath(); g.moveTo(0, y); g.lineTo(V2M_W, y); g.stroke(); }
    g.strokeStyle = '#3a3024'; g.lineWidth = 1.2; g.strokeRect(6, 6, V2M_W - 12, V2M_H - 12); g.lineWidth = .5; g.strokeRect(10, 10, V2M_W - 20, V2M_H - 20);
    const road = (a, b, bend) => { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1], b[0], b[1]); g.stroke(); };
    g.setLineDash([4, 2.5]); g.strokeStyle = '#7a4a28'; g.lineWidth = 1.3;
    road(P.v2valdoria, P.v2torreon, [4, 8]); road(P.v2torreon, P.v2bosque, [-6, 20]); road(P.v2bosque, P.v2faro, [6, 14]);
    g.setLineDash([2, 4]); g.strokeStyle = 'rgba(30,50,80,.75)'; g.lineWidth = 1.4; if (v2mIsl) road(P.v2faro, v2mIsl, [0, -6]);
    road(v2mIsl || P.v2faro, P.v2pirata, [10, -26]); road(P.v2pirata, P.v2abismo, [36, -10]); road(P.v2abismo, P.v2montana, [60, 30]); g.setLineDash([2, 3]); g.strokeStyle = '#7a4a28'; g.lineWidth = 1.2; road(P.v2montana, P.v2templo, [18, 6]); g.setLineDash([1.5, 4]); g.strokeStyle = 'rgba(122,74,40,.5)'; road([P.v2templo[0], P.v2templo[1] - 24], [868, 342], [-10, 0]); g.setLineDash([]);
    { const [x0, y0] = P.v2valdoria, x = x0, y = y0 - 15; g.save(); // the capital: a ring of little gabled houses around a plaza, a church and a low wall
      g.fillStyle = 'rgba(214,200,160,.75)'; g.beginPath(); g.ellipse(x, y, 25, 15, 0, 0, 7); g.fill(); g.strokeStyle = '#6a5a44'; g.lineWidth = 1; g.setLineDash([2, 1.2]); g.stroke(); g.setLineDash([]);
      g.strokeStyle = 'rgba(122,74,40,.7)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 25, y + 4); g.quadraticCurveTo(x - 6, y - 4, x + 25, y + 2); g.stroke();
      const house = (hx, hy, w, wall, roof) => { const h = w * .62; g.fillStyle = wall; g.fillRect(hx - w / 2, hy - h, w, h); g.fillStyle = roof; g.beginPath(); g.moveTo(hx - w / 2 - .8, hy - h); g.lineTo(hx - w / 2 + w * .22, hy - h - w * .55); g.lineTo(hx + w / 2 + w * .22, hy - h - w * .55); g.lineTo(hx + w / 2 + .8, hy - h); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.moveTo(hx + w / 2 + .8, hy - h); g.lineTo(hx + w / 2 + w * .22, hy - h - w * .55); g.lineTo(hx + w / 2 + w * .22 + 1.2, hy - h * .5); g.lineTo(hx + w / 2 + 1.2, hy); g.lineTo(hx + w / 2, hy); g.fill(); g.fillStyle = '#4a3020'; g.fillRect(hx - .7, hy - h * .55, 1.4, h * .55); g.strokeStyle = 'rgba(40,26,16,.8)'; g.lineWidth = .4; g.strokeRect(hx - w / 2, hy - h, w, h); };
      const hs = [[-17, -3, 6], [-10, -8, 7], [-2, -10, 6], [7, -9, 7], [15, -5, 6], [-19, 5, 6], [-11, 7, 7], [12, 6, 6], [19, 3, 6], [3, 10, 7], [-4, 9, 5]];
      hs.sort((a, b) => a[1] - b[1]); for (const [dx, dy, w] of hs) house(x + dx, y + dy, w, v2mHash(dx, dy) > .5 ? '#efe4c8' : '#e2d2b0', v2mHash(dy, dx) > .45 ? '#9a3e26' : '#7a4a2a');
      g.fillStyle = '#efe8d8'; g.fillRect(x + 1, y - 7, 6, 6); g.fillStyle = '#5a5248'; g.beginPath(); g.moveTo(x + .5, y - 7); g.lineTo(x + 4, y - 16); g.lineTo(x + 7.5, y - 7); g.fill(); g.strokeStyle = '#3a3024'; g.lineWidth = .4; g.strokeRect(x + 1, y - 7, 6, 6);
      g.fillStyle = '#4a6a80'; g.beginPath(); g.arc(x - 4, y + 1.5, 1.6, 0, 7); g.fill(); g.restore(); }
    { const [x0, y0] = P.v2torreon, x = x0, y = y0 - 13; g.save(); // the torreón: a little castle with curtain walls, four round towers and a tall keep
      g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x + 2, y + 9, 17, 4, 0, 0, 7); g.fill();
      const stone = '#8a8276', dark = '#5e574e', line = '#2a2420';
      const merlons = (lx, rx, ty) => { for (let k = lx; k < rx - .5; k += 2.4) g.fillRect(k, ty - 1.6, 1.4, 1.6); };
      g.fillStyle = dark; g.fillRect(x - 13, y - 6, 26, 5); merlons(x - 13, x + 13, y - 6);
      g.fillStyle = stone; g.fillRect(x - 13, y - 1, 26, 9); g.fillStyle = stone; merlons(x - 13, x + 13, y - 1); g.strokeStyle = line; g.lineWidth = .5; g.strokeRect(x - 13, y - 1, 26, 9);
      g.fillStyle = '#d8d2c4'; g.fillRect(x - 5, y - 18, 10, 14); g.fillStyle = '#b8b0a2'; g.fillRect(x + 2, y - 18, 3, 14); g.strokeRect(x - 5, y - 18, 10, 14); g.fillStyle = '#d8d2c4'; merlons(x - 5, x + 5, y - 18); g.fillStyle = '#2a2420'; g.fillRect(x - 1, y - 14, 1.6, 2.6);
      g.fillStyle = '#2a2420'; g.beginPath(); g.moveTo(x - 2.5, y + 8); g.lineTo(x - 2.5, y + 3.5); g.arc(x, y + 3.5, 2.5, Math.PI, 0); g.lineTo(x + 2.5, y + 8); g.fill();
      for (const [tx, ty] of [[-13, -4], [13, -4], [-13, 6], [13, 6]]) { const X = x + tx, Y = y + ty; g.fillStyle = ty > 0 ? '#9a9286' : '#7a7368'; g.fillRect(X - 3, Y - 7, 6, 9); g.strokeStyle = line; g.strokeRect(X - 3, Y - 7, 6, 9); g.fillStyle = '#7a2a1e'; g.beginPath(); g.moveTo(X - 3.6, Y - 7); g.lineTo(X, Y - 12); g.lineTo(X + 3.6, Y - 7); g.fill(); }
      g.strokeStyle = line; g.lineWidth = .6; g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x, y - 26); g.stroke(); g.fillStyle = '#b8302a'; g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x + 6, y - 24.5); g.lineTo(x, y - 23); g.fill(); g.restore(); }
    for (let k = 0; k < 140; k++) { const tx = 200 + v2mHash(k, 7) * 180, ty = 375 + v2mHash(k, 9) * 130; if (v2mWoods(tx, ty) < .25 || v2mElev(tx, ty) <= .02) continue; g.fillStyle = 'rgba(40,62,36,.55)'; g.beginPath(); g.moveTo(tx, ty - 3.2); g.lineTo(tx + 2.2, ty + 1); g.lineTo(tx - 2.2, ty + 1); g.fill(); }
    if (v2mIsl) { const [x, y] = v2mIsl, gr = g.createRadialGradient(x, y - 9, 0, x, y - 9, 34); gr.addColorStop(0, 'rgba(255,236,170,.55)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 9, 34, 0, 7); g.fill(); g.fillStyle = '#f2ece0'; g.strokeStyle = '#2a2420'; g.lineWidth = .6; g.beginPath(); g.moveTo(x - 2.4, y + 2); g.lineTo(x - 1.4, y - 9); g.lineTo(x + 1.4, y - 9); g.lineTo(x + 2.4, y + 2); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#9a2a20'; g.fillRect(x - 2, y - 4, 4, 1.8); g.fillRect(x - 1.6, y - 11.5, 3.2, 2.5); }
    { const [x, y] = P.v2faro; g.strokeStyle = '#5a3a22'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + 2, y + 3); g.lineTo(x + 18, y + 10); g.stroke(); for (let k = 0; k < 4; k++) { g.fillStyle = '#8a4a2e'; g.fillRect(x - 10 + k * 3.5, y - 4 + (k % 2) * 4, 3, 2.4); } }
    { const [x, y] = P.v2pirata; g.save(); g.translate(x + 16, y - 6); g.fillStyle = '#4a3222'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(5, 3.5); g.lineTo(-6, 3.5); g.closePath(); g.fill(); g.strokeStyle = '#2a1e16'; g.lineWidth = .7; g.beginPath(); g.moveTo(-1, 0); g.lineTo(-1, -12); g.moveTo(4, 0); g.lineTo(4, -9); g.stroke(); g.fillStyle = '#efe6d2'; g.fillRect(-5.5, -11, 8, 5); g.fillRect(-5, -5.5, 7, 4); g.fillRect(1.5, -8, 5, 5); g.restore(); g.strokeStyle = 'rgba(240,248,250,.7)'; g.lineWidth = .7; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x - 14 - k * 6, y + 3, 3, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }
    { const [x, y] = P.v2abismo; g.save(); g.translate(x, y); g.rotate(.47); g.strokeStyle = 'rgba(200,225,240,.55)'; g.lineWidth = .7; g.setLineDash([3, 3]); for (let k = 1; k <= 4; k++) { g.beginPath(); g.ellipse(0, 0, 12 * k, 4.5 * k, 0, 0, 7); g.stroke(); } g.setLineDash([]); g.restore(); }
    { const [mx, my] = P.v2montana, [tx, ty] = P.v2templo; g.save(); // one mountain range: the mountain, its summit and the temple are the same highland
      const peak = (x, y, h, w, snow) => { g.fillStyle = '#8a7a64'; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * .1, y - h); g.lineTo(x + w * .15, y - h * .94); g.lineTo(x + w, y); g.fill(); g.fillStyle = '#5e5242'; g.beginPath(); g.moveTo(x - w * .1, y - h); g.lineTo(x + w * .15, y - h * .94); g.lineTo(x + w, y); g.lineTo(x + w * .2, y); g.fill(); if (snow) { g.fillStyle = '#f4f1ea'; g.beginPath(); g.moveTo(x - w * .1, y - h); g.lineTo(x + w * .15, y - h * .94); g.lineTo(x + w * .3, y - h * .62); g.lineTo(x + w * .08, y - h * .72); g.lineTo(x - w * .1, y - h * .6); g.lineTo(x - w * .3, y - h * .7); g.closePath(); g.fill(); } g.strokeStyle = '#3a3024'; g.lineWidth = .6; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w * .1, y - h); g.lineTo(x + w * .15, y - h * .94); g.lineTo(x + w, y); g.stroke(); };
      const pk = [[mx - 26, my + 8, 16, 13], [mx - 6, my + 4, 22, 15], [mx + 14, my + 6, 18, 13], [mx - 14, my - 14, 24, 16, 1], [mx + 12, my - 22, 28, 18, 1], [mx + 30, my - 6, 20, 14], [tx - 14, ty + 6, 24, 17, 1], [tx + 16, ty + 8, 22, 15, 1], [tx + 2, ty - 6, 34, 21, 1], [tx + 24, ty - 20, 22, 15]];
      pk.sort((a, b) => a[1] - b[1]); for (const a of pk) peak(...a);
      g.fillStyle = '#2a2420'; g.beginPath(); g.ellipse(mx - 6, my - 4, 2.4, 1.6, 0, 0, 7); g.fill(); // the cave
      g.fillStyle = '#9a2a1e'; g.fillRect(tx - 5, ty - 18, 10, 4); g.fillStyle = '#3e4644'; g.beginPath(); g.moveTo(tx - 8, ty - 18); g.quadraticCurveTo(tx, ty - 22, tx + 8, ty - 18); g.lineTo(tx + 5, ty - 22); g.lineTo(tx - 5, ty - 22); g.closePath(); g.fill(); g.restore();
      v2mLabel(g, 'MONTES DEL ESTE', tx + 6, my + 24, 12, { sp: 4, col: '#4a3a28', rot: -.3 }); }
    { const x = 868, y = 336; g.save(); // the volcano: next map
      g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x + 3, y + 3, 40, 8, 0, 0, 7); g.fill();
      g.fillStyle = '#6a5a4c'; g.beginPath(); g.moveTo(x - 40, y + 2); g.lineTo(x - 11, y - 30); g.lineTo(x + 11, y - 30); g.lineTo(x + 40, y + 2); g.fill();
      g.fillStyle = '#3e342c'; g.beginPath(); g.moveTo(x + 11, y - 30); g.lineTo(x + 40, y + 2); g.lineTo(x + 8, y + 2); g.closePath(); g.fill();
      g.fillStyle = '#2a1a14'; g.beginPath(); g.ellipse(x, y - 30, 11, 3.4, 0, 0, 7); g.fill(); g.fillStyle = '#ff8a2a'; g.beginPath(); g.ellipse(x, y - 30.4, 7, 1.9, 0, 0, 7); g.fill();
      g.strokeStyle = '#ff7a20'; g.lineWidth = 1.6; g.lineCap = 'round'; for (const [a, b, c] of [[-4, 8, -10], [3, 14, 6], [-1, 20, 16]]) { g.beginPath(); g.moveTo(x + a, y - 29); g.quadraticCurveTo(x + a + b * .3, y - 20, x + c, y - 6 + b * .1); g.stroke(); }
      g.strokeStyle = '#3a3024'; g.lineWidth = .6; g.beginPath(); g.moveTo(x - 40, y + 2); g.lineTo(x - 11, y - 30); g.lineTo(x + 11, y - 30); g.lineTo(x + 40, y + 2); g.stroke();
      for (let k = 0; k < 5; k++) { g.fillStyle = `rgba(${92 - k * 6},${84 - k * 6},${80 - k * 6},${.55 - k * .08})`; g.beginPath(); g.arc(x + 4 + k * 5 + Math.sin(k) * 2, y - 38 - k * 8, 5 + k * 2.2, 0, 7); g.fill(); }
      g.restore(); v2mLabel(g, 'VOLCÁN', x, y + 16, 12, { sp: 4, col: '#6a2a14' }); }
    { const [x, y] = P.v2tren; g.save(); // the railway of the Expreso Real, and its locomotive
      const pts = [[850, 306], [872, 276], [x, y], [934, 204], [962, 184]]; g.strokeStyle = '#3a3024'; g.lineWidth = 1; for (const o of [-1.6, 1.6]) { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b + o) : g.moveTo(a, b + o)); g.stroke(); }
      g.lineWidth = 1.2; for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, e] = pts[i + 1], n = Math.round(Math.hypot(c - a, e - b) / 5); for (let k = 0; k <= n; k++) { const px = a + (c - a) * k / n, py = b + (e - b) * k / n; g.beginPath(); g.moveTo(px, py - 3); g.lineTo(px, py + 3); g.stroke(); } }
      g.translate(x + 18, y - 4); g.fillStyle = '#4a1e16'; g.fillRect(-26, -5, 12, 6); g.fillRect(-12, -5, 12, 6); g.fillStyle = '#16181c'; g.fillRect(2, -6, 14, 7); g.fillRect(12, -10, 3, 5); g.fillStyle = '#a8302a'; g.fillRect(15, -1, 3, 2);
      g.fillStyle = 'rgba(110,104,100,.55)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(12 - k * 6, -13 - k * 2, 2.5 + k, 0, 7); g.fill(); } g.restore(); }
    v2mLabel(g, 'VALDORIA', 168, 470, 22, { sp: 7, bold: true, it: false, col: '#3a2c1c' });
    v2mLabel(g, 'Reino de', 168, 451, 12, { sp: 2 });
    v2mLabel(g, 'MAR DE LAS BRUMAS', 548, 440, 15, { sp: 6, col: '#1e3a58', rot: -.08 });
    v2mLabel(g, 'Fosa del Leviatán', 720, 675, 12, { sp: 2, col: '#d8e6ef', halo: 'none', rot: .44 });
    v2mLabel(g, 'Colinas del Rey', 120, 300, 11, { sp: 2, col: '#4a3a28' });
    v2mLabel(g, 'Bahía del Faro', (v2mIsl || P.v2faro)[0] + 30, (v2mIsl || P.v2faro)[1] + 36, 11, { sp: 1.5, col: '#1e3a58' });
    v2mLabel(g, 'TIERRAS SIN CARTOGRAFIAR', 760, 210, 17, { sp: 8, col: 'rgba(80,68,50,.55)', halo: 'none' });
    v2mLabel(g, 'MARES DEL ESTE', 850, 560, 13, { sp: 6, col: 'rgba(60,70,80,.45)', halo: 'none' });
    v2mLabel(g, 'MAPA DE LOS VIAJES', 150, 52, 20, { sp: 5, bold: true, it: false, col: '#2f2618', halo: 'none' });
    v2mLabel(g, 'Valdoria y los mares de levante', 150, 76, 14, { sp: 1, col: '#4a3c2a', halo: 'none' });
    { g.strokeStyle = '#3a3024'; g.lineWidth = .8; g.beginPath(); g.moveTo(50, 92); g.lineTo(250, 92); g.stroke(); }
    { const cx = 900, cy = 660, R = 42; g.save(); g.translate(cx, cy); g.strokeStyle = '#3a3024'; g.lineWidth = .7; g.beginPath(); g.arc(0, 0, R * .78, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, R * .7, 0, 7); g.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, L = k % 2 ? R * .55 : R, w = k % 2 ? 4 : 6; g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, -L); g.lineTo(w, 0); g.lineTo(0, 0); g.closePath(); g.fillStyle = '#3a3024'; g.fill(); g.beginPath(); g.moveTo(0, -L); g.lineTo(-w, 0); g.lineTo(0, 0); g.closePath(); g.fillStyle = '#efe7d3'; g.fill(); g.stroke(); g.restore(); } g.restore(); v2mLabel(g, 'N', cx, cy - R - 10, 15, { bold: true, it: false, halo: 'none' }); }
    { const x = 40, y = 720; g.fillStyle = '#3a3024'; g.strokeStyle = '#3a3024'; g.lineWidth = .7; for (let k = 0; k < 4; k++) { if (k % 2 === 0) g.fillRect(x + k * 30, y, 30, 4); else g.strokeRect(x + k * 30, y, 30, 4); } for (let k = 0; k <= 4; k++) v2mLabel(g, String(k * 10), x + k * 30, y + 13, 9, { it: false, halo: 'none' }); v2mLabel(g, 'leguas', x + 150, y + 2, 10, { halo: 'none' }); }
  }
  function v2mVignette(cv, id) { // a small painted scene of each place (the place, never its boss)
    const g = cv.getContext('2d'), W = 280, H = 150, sky = (a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
    g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    const hill = (y0, amp, f, col, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 4) g.lineTo(x, y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.7 + ph) * amp * .35); g.lineTo(W, H); g.fill(); };
    const house = (x, y, w, h, roof) => { g.fillStyle = '#e6dcc4'; g.fillRect(x, y - h, w, h); g.fillStyle = '#6a4a30'; g.fillRect(x + w * .4, y - h * .55, w * .2, h * .55); g.fillStyle = roof; g.beginPath(); g.moveTo(x - 3, y - h); g.lineTo(x + w / 2, y - h - w * .6); g.lineTo(x + w + 3, y - h); g.fill(); g.strokeStyle = 'rgba(60,40,25,.5)'; g.lineWidth = .6; g.strokeRect(x, y - h, w, h); };
    const pine = (x, y, s, col) => { g.fillStyle = col; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x, y - s * (1 - k * .28) - s * .3); g.lineTo(x + s * (.34 - k * .06), y - s * k * .28); g.lineTo(x - s * (.34 - k * .06), y - s * k * .28); g.fill(); } };
    if (id === 'v2valdoria') {
      sky('#a9c9dc', '#e9e2cc'); hill(70, 6, .02, '#9bb07a', 0); hill(88, 5, .03, '#8aa46a', 2);
      g.fillStyle = '#b8a77a'; for (let k = 0; k < 6; k++) { g.save(); g.translate(20 + k * 40, 96); g.rotate(-.1); g.fillRect(0, 0, 34, 6); g.restore(); }
      hill(110, 3, .02, '#7f9a5e', 4); g.fillStyle = '#cdb98e'; g.beginPath(); g.moveTo(120, H); g.bezierCurveTo(130, 130, 170, 125, 150, 108); g.lineTo(160, 108); g.bezierCurveTo(185, 125, 150, 135, 160, H); g.fill();
      house(30, 122, 26, 18, '#8a3a26'); house(66, 116, 22, 16, '#7a4a2a'); house(196, 118, 24, 17, '#8a3a26'); house(232, 126, 28, 19, '#6e3a24'); house(98, 128, 20, 14, '#7a3020');
      g.fillStyle = '#8a8478'; g.beginPath(); g.ellipse(170, 132, 9, 3.5, 0, 0, 7); g.fill(); g.fillStyle = '#5a3a24'; g.fillRect(162, 118, 2, 14); g.fillRect(176, 118, 2, 14); g.fillStyle = '#6e3a24'; g.beginPath(); g.moveTo(158, 119); g.lineTo(170, 111); g.lineTo(182, 119); g.fill();
      g.fillStyle = '#f4f0e6'; for (const [x, y] of [[120, 140], [128, 143], [210, 141]]) { g.beginPath(); g.ellipse(x, y, 2.6, 2, 0, 0, 7); g.fill(); }
    } else if (id === 'v2torreon') {
      g.fillStyle = '#4a4440'; g.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 12) for (let x = (y / 12) % 2 ? -14 : 0; x < W; x += 28) { g.fillStyle = `rgb(${88 + (v2mHash(x, y) * 22 | 0)},${82 + (v2mHash(y, x) * 18 | 0)},${76 + (v2mHash(x + 1, y) * 16 | 0)})`; g.fillRect(x + 1, y + 1, 26, 10); }
      g.fillStyle = '#9cc0d8'; g.beginPath(); g.moveTo(118, 80); g.lineTo(118, 40); g.arc(140, 40, 22, Math.PI, 0); g.lineTo(162, 80); g.fill(); g.strokeStyle = '#3a3430'; g.lineWidth = 4; g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.moveTo(140, 18); g.lineTo(140, 80); g.moveTo(118, 50); g.lineTo(162, 50); g.stroke();
      for (const x of [60, 220]) { const gr = g.createRadialGradient(x, 52, 0, x, 52, 40); gr.addColorStop(0, 'rgba(255,190,90,.55)'); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(x - 40, 12, 80, 80); g.fillStyle = '#3a2a1a'; g.fillRect(x - 2, 54, 4, 14); g.fillStyle = '#ffb040'; g.beginPath(); g.ellipse(x, 50, 4, 7, 0, 0, 7); g.fill(); }
      for (const x of [88, 192]) { g.fillStyle = '#7a1e1a'; g.fillRect(x - 9, 14, 18, 46); g.beginPath(); g.moveTo(x - 9, 60); g.lineTo(x, 52); g.lineTo(x + 9, 60); g.fillStyle = '#4a4440'; g.fill(); g.fillStyle = '#c8a040'; g.fillRect(x - 4, 26, 8, 8); }
      g.fillStyle = '#5a5048'; g.fillRect(0, 100, W, 50); g.fillStyle = '#7a2420'; g.beginPath(); g.moveTo(120, 100); g.lineTo(160, 100); g.lineTo(190, H); g.lineTo(90, H); g.fill(); g.fillStyle = '#c8a040'; g.fillRect(118, 100, 44, 2);
    } else if (id === 'v2bosque') {
      sky('#3e3a5e', '#d98a5a'); g.fillStyle = 'rgba(255,220,170,.8)'; g.beginPath(); g.arc(70, 92, 14, 0, 7); g.fill();
      for (let k = 0; k < 22; k++) pine(k * 14 - 6, 112, 42 + v2mHash(k, 3) * 14, '#4a3e5a');
      for (let k = 0; k < 16; k++) pine(k * 20 - 4, 128, 54 + v2mHash(k, 5) * 16, '#2e2a3e');
      g.fillStyle = '#1e1a26'; g.fillRect(206, 40, 16, 110); g.beginPath(); g.ellipse(214, 40, 56, 36, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(184, 58, 30, 18, 0, 0, 7); g.ellipse(246, 56, 32, 20, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(196, H); g.quadraticCurveTo(206, 130, 206, 110); g.lineTo(222, 110); g.quadraticCurveTo(222, 130, 236, H); g.fill();
      hill(140, 2, .05, '#16141c', 0); g.fillStyle = '#e8f080'; for (let k = 0; k < 14; k++) { g.globalAlpha = .4 + v2mHash(k, 11) * .6; g.beginPath(); g.arc(20 + v2mHash(k, 12) * 240, 70 + v2mHash(k, 13) * 70, 1.2, 0, 7); g.fill(); } g.globalAlpha = 1;
    } else if (id === 'v2faro') {
      sky('#0e1830', '#2a3a5a'); g.fillStyle = '#e8ecf4'; for (let k = 0; k < 40; k++) { g.globalAlpha = .3 + v2mHash(k, 21) * .7; g.fillRect(v2mHash(k, 22) * W, v2mHash(k, 23) * 70, 1, 1); } g.globalAlpha = 1;
      g.fillStyle = '#1a2a44'; g.fillRect(0, 92, W, 58); g.strokeStyle = 'rgba(160,190,220,.25)'; g.lineWidth = .7; for (let y = 96; y < H; y += 6) { g.beginPath(); for (let x = 0; x <= W; x += 8) g.lineTo(x, y + Math.sin(x * .09 + y) * 1.2); g.stroke(); }
      g.fillStyle = '#121a26'; g.beginPath(); g.moveTo(0, 92); g.lineTo(0, 78); g.lineTo(30, 74); g.lineTo(50, 82); g.lineTo(70, 92); g.fill(); g.fillStyle = '#ffcf7a'; g.fillRect(12, 78, 3, 3); g.fillRect(36, 77, 3, 3);
      g.fillStyle = '#3a2a1e'; g.fillRect(56, 96, 150, 3); for (let x = 60; x < 206; x += 12) g.fillRect(x, 99, 2, 10);
      g.fillStyle = '#1c2026'; g.beginPath(); g.ellipse(222, 100, 34, 9, 0, Math.PI, 0); g.fill();
      const bm = g.createLinearGradient(222, 28, 30, 10); bm.addColorStop(0, 'rgba(255,236,170,.55)'); bm.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = bm; g.beginPath(); g.moveTo(222, 30); g.lineTo(0, 0); g.lineTo(0, 46); g.fill();
      g.fillStyle = '#e8e2d4'; g.beginPath(); g.moveTo(212, 92); g.lineTo(216, 36); g.lineTo(228, 36); g.lineTo(232, 92); g.fill(); g.fillStyle = '#9a2a20'; g.fillRect(214, 56, 16, 7); g.fillRect(215, 74, 15, 6); g.fillStyle = '#ffe08a'; g.fillRect(215, 26, 14, 10); g.fillStyle = '#2a2a30'; g.beginPath(); g.moveTo(213, 26); g.lineTo(222, 18); g.lineTo(231, 26); g.fill();
    } else if (id === 'v2pirata') {
      sky('#6a7a88', '#c8ccc4'); g.fillStyle = '#4e6878'; g.fillRect(0, 100, W, 50);
      g.save(); g.translate(150, 104); g.rotate(-.05); g.fillStyle = '#4a3020'; g.beginPath(); g.moveTo(-70, -6); g.lineTo(76, -10); g.lineTo(60, 14); g.lineTo(-58, 14); g.closePath(); g.fill(); g.fillStyle = '#6a4a30'; g.fillRect(-66, -6, 140, 3);
      g.fillStyle = '#2e2018'; for (const [x, h] of [[-36, 74], [8, 88], [48, 64]]) g.fillRect(x, -6 - h, 2.5, h);
      g.fillStyle = '#ece2cc'; for (const [x, y, w, h] of [[-52, -72, 34, 24], [-50, -44, 30, 22], [-8, -86, 36, 26], [-6, -56, 32, 26], [36, -62, 26, 22], [38, -36, 24, 18]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y + h * .25, x + w, y); g.lineTo(x + w, y + h); g.quadraticCurveTo(x + w / 2, y + h * 1.18, x, y + h); g.fill(); }
      g.fillStyle = '#1a1a1a'; g.fillRect(9, -98, 14, 8); g.restore();
      g.fillStyle = '#e8eef0'; for (let k = 0; k < 18; k++) { const x = v2mHash(k, 31) * W, y = 112 + v2mHash(k, 32) * 36; g.beginPath(); g.ellipse(x, y, 6, 1.2, 0, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(230,240,245,.55)'; g.lineWidth = 1; for (let y = 108; y < H; y += 9) { g.beginPath(); for (let x = 0; x <= W; x += 6) g.lineTo(x, y + Math.sin(x * .07 + y * .5) * 2); g.stroke(); }
    } else if (id === 'v2abismo') {
      sky('#1e4a6e', '#060e1e'); g.fillStyle = 'rgba(180,220,240,.08)'; for (let k = 0; k < 5; k++) { const x = 30 + k * 55; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 18, 0); g.lineTo(x + 50, H); g.lineTo(x + 10, H); g.fill(); }
      g.fillStyle = '#0a1420'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, 118); for (let x = 0; x <= W; x += 10) g.lineTo(x, 120 + Math.sin(x * .05) * 6 + v2mHash(x, 41) * 6); g.lineTo(W, H); g.fill();
      g.fillStyle = '#16222e'; for (const [x, w, h] of [[40, 22, 28], [150, 18, 22], [230, 26, 34]]) { g.beginPath(); g.moveTo(x - w / 2, 124); g.lineTo(x - 4, 124 - h); g.lineTo(x + 4, 124 - h); g.lineTo(x + w / 2, 124); g.fill(); g.fillStyle = 'rgba(255,140,60,.6)'; g.beginPath(); g.ellipse(x, 124 - h, 3.5, 1.8, 0, 0, 7); g.fill(); g.fillStyle = '#16222e'; }
      g.strokeStyle = '#1e4a36'; g.lineWidth = 2; for (let k = 0; k < 7; k++) { const x = 70 + k * 26; g.beginPath(); g.moveTo(x, 132); for (let y = 132; y > 80 + v2mHash(k, 44) * 20; y -= 6) g.lineTo(x + Math.sin(y * .2 + k) * 3, y); g.stroke(); }
      g.strokeStyle = 'rgba(200,230,250,.6)'; g.lineWidth = .7; for (let k = 0; k < 26; k++) { const x = [40, 150, 230][k % 3] + Math.sin(k) * 4, y = 90 - k * 3.2; g.beginPath(); g.arc(x, y, 1 + v2mHash(k, 45) * 1.8, 0, 7); g.stroke(); }
    } else if (id === 'v2templo') {
      sky('#9cc0d8', '#f0ece2'); g.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.ellipse(k * 36, 128 + Math.sin(k) * 5, 40, 12, 0, 0, 7); g.fill(); }
      g.fillStyle = '#8a8274'; g.beginPath(); g.moveTo(30, 132); g.lineTo(70, 84); g.lineTo(110, 70); g.lineTo(190, 68); g.lineTo(230, 88); g.lineTo(262, 132); g.fill(); g.fillStyle = '#6e685c'; g.beginPath(); g.moveTo(190, 68); g.lineTo(230, 88); g.lineTo(262, 132); g.lineTo(220, 132); g.fill();
      for (const [x, h] of [[56, 40], [244, 34]]) { g.fillStyle = '#7a7266'; g.beginPath(); g.moveTo(x - 12, 100); g.lineTo(x - 3, 100 - h); g.lineTo(x + 4, 100 - h + 4); g.lineTo(x + 12, 100); g.fill(); }
      g.fillStyle = '#9a3a26'; g.fillRect(96, 54, 108, 16); g.fillStyle = '#4e5552'; g.fillRect(94, 52, 112, 3);
      g.fillStyle = '#8a2a1c'; g.fillRect(118, 34, 64, 20); g.fillStyle = '#3e4644'; g.beginPath(); g.moveTo(108, 36); g.quadraticCurveTo(150, 30, 192, 36); g.lineTo(184, 22); g.lineTo(116, 22); g.closePath(); g.fill(); g.fillStyle = '#2a302e'; g.fillRect(118, 20, 64, 3);
      g.fillStyle = '#1c2430'; g.fillRect(140, 37, 20, 6); g.fillStyle = '#2a201a'; g.fillRect(144, 44, 12, 10); g.fillStyle = '#c8c0ac'; for (let k = 0; k < 5; k++) g.fillRect(140 - k * 3, 70 + k * 3, 20 + k * 6, 3);
      g.fillStyle = '#2f4a2c'; for (const [x, y] of [[84, 70], [216, 72]]) { g.beginPath(); g.ellipse(x, y, 14, 4, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 4, y - 7, 10, 3, 0, 0, 7); g.fill(); }
      g.fillStyle = '#f4f2ee'; g.beginPath(); g.ellipse(60, 30, 7, 2, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(58, 30); g.lineTo(54, 22); g.lineTo(62, 29); g.fill();
    } else if (id === 'v2volcan') {
      sky('#4a3a4e', '#d8906a'); g.fillStyle = 'rgba(255,230,200,.5)'; g.beginPath(); g.arc(236, 34, 10, 0, 7); g.fill();
      hill(118, 4, .03, '#5a4a48', 1);
      g.fillStyle = '#4a3e3a'; g.beginPath(); g.moveTo(10, H); g.lineTo(112, 46); g.lineTo(168, 46); g.lineTo(270, H); g.fill(); g.fillStyle = '#2e2624'; g.beginPath(); g.moveTo(168, 46); g.lineTo(270, H); g.lineTo(186, H); g.lineTo(150, 50); g.fill();
      g.strokeStyle = 'rgba(20,14,12,.5)'; g.lineWidth = 1; for (let k = 0; k < 12; k++) { const x = 118 + k * 4; g.beginPath(); g.moveTo(x, 50); g.lineTo(40 + k * 18, H); g.stroke(); }
      g.strokeStyle = '#1e1412'; g.lineWidth = 3; g.beginPath(); g.moveTo(132, 50); g.quadraticCurveTo(120, 90, 96, H); g.stroke(); g.strokeStyle = 'rgba(255,110,40,.55)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#1e1614'; g.beginPath(); g.ellipse(140, 47, 28, 5, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,120,40,.7)'; g.beginPath(); g.ellipse(140, 47, 16, 2.4, 0, 0, 7); g.fill();
      for (let k = 0; k < 7; k++) { g.fillStyle = `rgba(${120 - k * 6},${110 - k * 6},${108 - k * 6},${.5 - k * .05})`; g.beginPath(); g.arc(146 + k * 9 + Math.sin(k) * 3, 36 - k * 6, 7 + k * 2.6, 0, 7); g.fill(); }
      g.fillStyle = '#3a2e2a'; for (const [x, w] of [[40, 30], [230, 26]]) { g.beginPath(); g.moveTo(x - w, H); g.lineTo(x, 120); g.lineTo(x + w, H); g.fill(); }
      g.strokeStyle = '#1c1412'; g.lineWidth = 2; for (const x of [58, 214, 246]) { g.beginPath(); g.moveTo(x, 146); g.lineTo(x + 1, 126); g.moveTo(x + 1, 132); g.lineTo(x + 6, 127); g.stroke(); }
    } else if (id === 'v2tren') {
      sky('#04060e', '#1c2440'); g.fillStyle = '#e8ecf4'; g.beginPath(); g.arc(222, 28, 10, 0, 7); g.fill(); g.fillStyle = 'rgba(220,228,255,.6)'; for (let k = 0; k < 40; k++) g.fillRect(v2mHash(k, 71) * W, v2mHash(71, k) * 70, 1, 1);
      g.fillStyle = 'rgba(26,32,52,.9)'; for (const [x, y] of [[60, 30], [190, 36], [240, 24]]) { g.beginPath(); g.ellipse(x, y, 40, 9, 0, 0, 7); g.fill(); }
      hill(84, 7, .025, '#141a2c', 1); hill(100, 5, .035, '#0e1320', 3); hill(114, 3, .05, '#0b0f18', 5);
      g.fillStyle = '#080b12'; g.fillRect(30, 72, 10, 22); g.fillStyle = '#d89a48'; g.fillRect(34, 78, 2, 3);
      g.fillStyle = '#1e1e22'; g.fillRect(0, 132, W, 8); g.fillStyle = '#a8b0c4'; g.fillRect(0, 131, W, 1); g.fillStyle = '#080b09'; g.fillRect(0, 140, W, 10);
      for (let k = 0; k < 3; k++) { const x0 = 6 + k * 62; g.fillStyle = '#26272e'; g.fillRect(x0, 98, 58, 6); g.fillStyle = '#3a1612'; g.fillRect(x0, 104, 58, 24); g.fillStyle = '#8f7646'; g.fillRect(x0, 104, 58, 1); g.fillRect(x0, 126, 58, 1); for (let w = 0; w < 4; w++) { g.fillStyle = (k + w) % 3 ? '#c89048' : '#1c2232'; g.fillRect(x0 + 5 + w * 13, 108, 8, 8); } g.fillStyle = '#111'; for (const wx of [x0 + 10, x0 + 48]) { g.beginPath(); g.arc(wx, 130, 3.5, 0, 7); g.fill(); } }
      g.fillStyle = '#100c0a'; g.fillRect(192, 100, 18, 28); g.fillRect(210, 106, 46, 20); g.beginPath(); g.moveTo(246, 104); g.lineTo(240, 88); g.lineTo(256, 88); g.lineTo(250, 104); g.fill(); g.fillStyle = '#ffe6a0'; g.fillRect(256, 100, 3, 5);
      g.fillStyle = 'rgba(255,236,180,.18)'; g.beginPath(); g.moveTo(259, 102); g.lineTo(W, 88); g.lineTo(W, 122); g.fill();
      g.fillStyle = '#3e1410'; for (const wx of [216, 230, 244]) { g.beginPath(); g.arc(wx, 127, 6, 0, 7); g.fill(); }
      for (let k = 0; k < 7; k++) { g.fillStyle = `rgba(${34 + k * 8},${36 + k * 8},${46 + k * 9},${.7 - k * .08})`; g.beginPath(); g.arc(248 - k * 16, 82 - k * 3, 5 + k * 2.2, 0, 7); g.fill(); }
    } else if (id === 'v2montana') {
      sky('#8ab0c8', '#e8e0cc'); g.fillStyle = '#9aa4ac'; g.beginPath(); g.moveTo(0, 90); g.lineTo(60, 52); g.lineTo(96, 70); g.lineTo(150, 14); g.lineTo(206, 62); g.lineTo(240, 48); g.lineTo(W, 80); g.lineTo(W, H); g.lineTo(0, H); g.fill();
      g.fillStyle = '#7a7268'; g.beginPath(); g.moveTo(150, 14); g.lineTo(206, 62); g.lineTo(180, 66); g.lineTo(162, 40); g.fill(); g.fillStyle = '#1e1a16'; g.beginPath(); g.ellipse(150, 34, 8, 6, 0, Math.PI, 0); g.lineTo(158, 38); g.lineTo(142, 38); g.fill();
      for (const [x, y, w] of [[40, 112, 70], [120, 96, 60], [190, 80, 54], [150, 60, 40]]) { g.fillStyle = '#8a8070'; g.fillRect(x - w / 2, y, w, 6); g.fillStyle = '#6e8a52'; g.fillRect(x - w / 2, y - 3, w, 4); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x - w / 2, y + 6, w, 8); }
      g.fillStyle = '#2e6a8a'; g.fillRect(0, 130, W, 20); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 0; x <= W; x += 6) g.lineTo(x, 130 + Math.sin(x * .1) * 1.5); g.stroke(); g.fillStyle = '#d8c89a'; g.fillRect(0, 122, W, 8);
      g.fillStyle = '#6a5440'; for (const [x, y] of [[112, 92], [182, 76]]) { g.beginPath(); g.ellipse(x, y, 5, 3, 0, 0, 7); g.fill(); g.strokeStyle = '#4a3a2a'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 3, y - 2); g.quadraticCurveTo(x - 2, y - 9, x - 5, y - 6); g.stroke(); }
    }
  }
  function v2mShow(card, id) {
    const m = VIAJES2.find(q => q.id === id), def = typeof TRAVEL !== 'undefined' ? TRAVEL[id] : null; if (!m) return;
    card.innerHTML = `<button class="v2m-x" aria-label="Cerrar">&times;</button><div class="v2m-pic"><canvas width="560" height="300"></canvas><div class="v2m-cap"><b>${m.name}</b>${def && def.level ? `<span>Nivel ${def.level}</span>` : ''}</div></div><p>${m.d}</p><button class="v2m-go">Viajar</button>`;
    card.hidden = false; card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    v2mVignette(card.querySelector('canvas'), id);
    card.querySelector('.v2m-go').addEventListener('click', () => { closeShop(); travel(id); });
    card.querySelector('.v2m-x').addEventListener('click', () => { v2mSel = null; card.hidden = true; shopItems.querySelectorAll('.v2m-pin').forEach(p => p.classList.remove('on')); });
  }
  function renderViajes2() {
    shopGold.textContent = '';
    if (!v2mBase) v2mBuild();
    shopItems.innerHTML = `<div class="v2m-wrap"><div class="v2m-view"><div class="v2m-inner"><canvas width="${V2M_W * 2}" height="${V2M_H * 2}"></canvas></div></div><div class="v2m-tip">Toca un lugar &middot; arrastra para explorar</div><div class="v2m-card" hidden></div></div>`;
    const view = shopItems.querySelector('.v2m-view'), inner = view.firstChild, cv = inner.firstChild, card = shopItems.querySelector('.v2m-card');
    v2mDraw(cv); if (document.fonts && document.fonts.load) document.fonts.load(`italic 500 16px 'Cormorant Garamond'`).then(() => { if (cv.isConnected) v2mDraw(cv); }, () => {});
    for (const m of VIAJES2) {
      const [x, y] = v2mPts[m.id], b = document.createElement('button'); b.className = 'v2m-pin' + (v2mSel === m.id ? ' on' : ''); b.style.left = x + 'px'; b.style.top = y + 'px'; b.innerHTML = `<i></i><span>${m.name}</span>`;
      b.addEventListener('click', () => { v2mSel = m.id; inner.querySelectorAll('.v2m-pin').forEach(p => p.classList.toggle('on', p === b)); v2mShow(card, m.id); if (view.scrollTo) view.scrollTo({ left: Math.max(0, x - view.clientWidth / 2), top: Math.max(0, y - view.clientHeight * .28), behavior: 'smooth' }); });
      inner.appendChild(b);
    }
    if (v2mSel) v2mShow(card, v2mSel);
    requestAnimationFrame(() => { const f = v2mPts[v2mSel || 'v2valdoria']; view.scrollLeft = Math.max(0, f[0] - view.clientWidth * (v2mSel ? .5 : .3)); view.scrollTop = Math.max(0, f[1] - view.clientHeight * .5); });
  }
