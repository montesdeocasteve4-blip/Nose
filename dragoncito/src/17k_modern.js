  // ===== La era moderna (first stretch): a big city that panics, the local police, and buildings that burn and collapse =====
  // The buildings are the engine's `houseRects` (fire already scorches them); here we draw them, amplify the damage by type and make them fall.
  const MD_OUT = [[129, 5, 5, 5, 'house'], [137, 4, 4, 5, 'house'], [152, 5, 5, 5, 'house'], [160, 4, 4, 6, 'house'], [168, 5, 5, 5, 'house'], [178, 4, 5, 6, 'house'], [130, 16, 5, 5, 'house'], [139, 17, 4, 4, 'house'], [154, 16, 5, 5, 'house'], [164, 17, 4, 5, 'house'], [172, 16, 5, 5, 'house'], [182, 17, 4, 5, 'house']];
  const MD_B0 = [[2, 2, 6, 8, 'apt'], [9, 3, 5, 7, 'shop'], [21, 2, 5, 8, 'office'], [27, 4, 5, 6, 'house'], [39, 3, 6, 7, 'shop'], [46, 2, 4, 8, 'apt'], [57, 2, 5, 8, 'office'], [63, 3, 6, 7, 'apt'],
    [2, 17, 5, 7, 'shop'], [8, 16, 6, 8, 'apt'], [21, 16, 6, 8, 'office'], [28, 18, 4, 6, 'house'], [39, 17, 5, 7, 'apt'], [45, 16, 5, 8, 'shop'], [57, 16, 5, 8, 'shop'], [63, 17, 6, 7, 'office']];
  const MD_B = MD_B0.concat(MD_B0.filter(b => b[0] >= 21).map(([x, y, w, h, t]) => [x + 54, y, w, h, t === 'apt' ? 'office' : t === 'office' ? 'apt' : t]).concat(MD_OUT)); // the city repeats to the east, with the big buildings swapped
  const MD_X = {}; // the second part of the stretch (17l_modern_air.js) plugs its functions in here
  const MD_AMP = { house: 6, shop: 5, apt: 3.2, office: 2.6 };
  const MD_PAL = [{ roof: '#7a4a44', wall: '#b86a4a', trim: '#e8c9a0', win: '#ffd870' }, { roof: '#5a5f6e', wall: '#8a93a8', trim: '#d4dae8', win: '#a8e0ff' }, { roof: '#6a5a44', wall: '#c8a46a', trim: '#f2e2b8', win: '#ffe08a' }, { roof: '#4a5a6a', wall: '#5e7a96', trim: '#c6d6e6', win: '#9ad8ff' }, { roof: '#6a4a5a', wall: '#a8607a', trim: '#f0cfd8', win: '#ffd0e0' }, { roof: '#4a5e4a', wall: '#7a9a6a', trim: '#d8e8c8', win: '#fff0a0' }];
  const MD_STREETS_X = [[16, 19], [34, 37], [52, 55], [70, 73], [88, 91], [106, 109]];
  function buildModern() {
    const C = 190, R = 26, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) if (y < 2 || y >= R - 2 || x === 0 || x === C - 1) g[y][x] = '#';
    for (const [bx, by, bw, bh] of MD_B) for (let y = by; y < by + bh; y++) for (let x = bx; x < bx + bw; x++) g[y][x] = 'H';
    return g.map(r => r.join(''));
  }
  const MODERN = buildModern();
  function mdRoad(x, y) { // true on tiles that are street (not sidewalk)
    if (y >= 11 && y <= 14) return true;
    for (const [a, b] of MD_STREETS_X) if (x >= a && x <= b) return true;
    return false;
  }
  function drawCar(m, x, y, rot, col, wreck) {
    m.save(); m.translate(x, y); m.rotate(rot); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(-17, -7, 38, 18);
    m.fillStyle = col; m.strokeStyle = '#14121a'; m.lineWidth = 1.8; m.beginPath(); m.roundRect(-18, -9, 36, 18, 5); m.fill(); m.stroke();
    m.fillStyle = 'rgba(180,225,255,.75)'; m.beginPath(); m.roundRect(-6, -7, 15, 14, 3); m.fill(); m.stroke(); m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(-18, -1, 36, 2);
    m.fillStyle = '#ffe9a0'; m.fillRect(15, -7, 3, 3); m.fillRect(15, 4, 3, 3); m.fillStyle = '#d03a3a'; m.fillRect(-18, -7, 2, 3); m.fillRect(-18, 4, 2, 3);
    if (wreck) { m.strokeStyle = 'rgba(0,0,0,.6)'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(10, -9); m.lineTo(15, -2); m.lineTo(11, 3); m.stroke(); }
    m.restore();
  }
  function drawModernTiles(m) {
    const T = TILE, W0 = COLS * T, H0 = ROWS * T;
    m.fillStyle = '#9a9994'; m.fillRect(0, 0, W0, H0);
    for (let k = 0; k < 500; k++) { const q = hash(k, 3); m.fillStyle = q < .5 ? 'rgba(0,0,0,.05)' : 'rgba(255,255,255,.05)'; m.beginPath(); m.ellipse(hash(k, 4) * W0, hash(k, 5) * H0, 20 + q * 50, 10 + q * 24, 0, 0, 6.3); m.fill(); }
    m.strokeStyle = 'rgba(60,58,54,.12)'; m.lineWidth = 1; for (let x = 0; x < W0; x += 64) { m.beginPath(); m.moveTo(x + .5, 0); m.lineTo(x + .5, H0); m.stroke(); } for (let y = 0; y < H0; y += 64) { m.beginPath(); m.moveTo(0, y + .5); m.lineTo(W0, y + .5); m.stroke(); }
    // the roads
    const road = (x0, y0, x1, y1) => { m.fillStyle = '#3a3d45'; m.fillRect(x0, y0, x1 - x0, y1 - y0); for (let k = 0; k < 60; k++) { const q = hash(k + x0, y0); m.fillStyle = q < .5 ? 'rgba(0,0,0,.14)' : 'rgba(255,255,255,.04)'; m.beginPath(); m.ellipse(x0 + hash(k, 7 + y0) * (x1 - x0), y0 + hash(k, 9 + x0) * (y1 - y0), 14 + q * 30, 4 + q * 8, 0, 0, 6.3); m.fill(); } m.fillStyle = 'rgba(255,255,255,.16)'; };
    road(0, 11 * T, W0, 15 * T); for (const [a, b] of MD_STREETS_X) road(a * T, 2 * T, (b + 1) * T, (ROWS - 2) * T);
    for (const [a, b] of MD_STREETS_X) { m.fillStyle = '#3a3d45'; m.fillRect(a * T, 11 * T, (b + 1 - a) * T, 4 * T); }
    // curbs
    m.fillStyle = '#c4c2bb'; m.fillRect(0, 11 * T - 4, W0, 4); m.fillRect(0, 15 * T, W0, 4);
    for (const [a, b] of MD_STREETS_X) { for (const [y0, y1] of [[2 * T, 11 * T], [15 * T, (ROWS - 2) * T]]) { m.fillRect(a * T - 4, y0, 4, y1 - y0); m.fillRect((b + 1) * T, y0, 4, y1 - y0); } }
    // lane markings
    m.strokeStyle = '#e8c840'; m.lineWidth = 3; m.setLineDash([22, 16]); m.beginPath(); m.moveTo(0, 13 * T); m.lineTo(W0, 13 * T); m.stroke();
    for (const [a, b] of MD_STREETS_X) { const cx = (a + b + 1) / 2 * T; for (const [y0, y1] of [[2 * T, 11 * T], [15 * T, (ROWS - 2) * T]]) { m.beginPath(); m.moveTo(cx, y0); m.lineTo(cx, y1); m.stroke(); } }
    m.setLineDash([]);
    // crosswalks at the intersections
    m.fillStyle = 'rgba(240,240,235,.8)';
    for (const [a, b] of MD_STREETS_X) {
      for (let k = 0; k < 8; k++) { const cx = a * T + 6 + k * ((b + 1 - a) * T - 12) / 7; m.fillRect(cx - 4, 11 * T + 6, 8, 18); m.fillRect(cx - 4, 15 * T - 24, 8, 18); }
      for (let k = 0; k < 7; k++) { const cy = 11 * T + 10 + k * 13; m.fillRect(a * T - 20, cy, 16, 7); m.fillRect((b + 1) * T + 4, cy, 16, 7); }
    }
    // lots: sidewalk plazas and lawns inside each block
    for (const [x0, x1] of [[2, 14], [21, 32], [39, 50], [57, 69], [75, 86], [93, 104], [111, 123]]) for (const [y0, y1] of [[2, 9], [16, 23]]) {
      m.fillStyle = '#a9a8a1'; m.fillRect(x0 * T - 6, y0 * T - 6, (x1 - x0 + 1) * T + 12, (y1 - y0 + 1) * T + 12);
      for (let k = 0; k < 4; k++) { const q = hash(x0 + k, y0 * 3); m.fillStyle = '#4a8a46'; m.beginPath(); m.roundRect((x0 + q * (x1 - x0 - 3)) * T, (y0 + hash(k, y0) * (y1 - y0 - 1)) * T, 52 + q * 40, 26, 10); m.fill(); }
    }
    // street life: trees, lamp posts, hydrants, benches along the sidewalks
    const lamp = (x, y) => { m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 3, y + 3, 7, 2.5, 0, 0, 6.3); m.fill(); m.strokeStyle = '#2a2830'; m.lineWidth = 3; m.beginPath(); m.moveTo(x, y); m.lineTo(x, y - 34); m.lineTo(x + 8, y - 36); m.stroke(); m.fillStyle = '#fff3c0'; m.fillRect(x + 6, y - 37, 7, 3); };
    for (let x = 6; x < 122; x += 8) { if (!mdRoad(x, 10)) lamp(x * T, 10 * T + 22); if (!mdRoad(x + 3, 15)) lamp((x + 3) * T, 15 * T + 8); }
    for (const [hx, hy] of [[7.5, 10.6], [24.4, 15.4], [43.3, 10.5], [59.2, 15.6]]) { m.fillStyle = '#c03a2a'; m.strokeStyle = '#14121a'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(hx * T - 4, hy * T - 8, 8, 12, 3); m.fill(); m.stroke(); }
    // bus stop and a news kiosk
    m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(24 * T + 4, 10 * T - 4, 70, 24); m.fillStyle = '#5a6a7a'; m.fillRect(24 * T, 10 * T - 20, 70, 6); m.fillStyle = 'rgba(160,210,240,.45)'; m.fillRect(24 * T + 2, 10 * T - 14, 66, 18); m.strokeStyle = '#2a2a32'; m.lineWidth = 2; m.strokeRect(24 * T + 2, 10 * T - 14, 66, 18);
    // the dark skyline that closes the map
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      if (MODERN[y][x] !== '#') continue; const px = x * T, py = y * T;
      if (x >= 126) continue; m.fillStyle = '#1c1f2c'; m.fillRect(px, py, T, T); m.fillStyle = '#262a3c'; m.fillRect(px, py, T, 3);
      for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < 2; wx++) { m.fillStyle = hash(x * 3 + wx, y * 2 + wy) < .35 ? '#e8c870' : '#2e3a56'; m.fillRect(px + 4 + wx * 14, py + 6 + wy * 14, 9, 8); }
    }
    if (MD_X.paint) MD_X.paint(m);
  }
  // ---------- the buildings ----------
  function mdBuildings() {
    const T = TILE, bs = [];
    for (const [x, y, w, h, type] of MD_B) {
      const r = houseRects.find(q => q.x0 === x && q.y0 === y);
      if (r) { r.sturdy = true; bs.push({ x, y, w, h, type, pal: Math.floor(hash(x, y) * MD_PAL.length), r, last: 0, fall: 0, dead: false }); }
    }
    return bs;
  }
  function mdDrawB(b, time) {
    const T = TILE, px = b.x * T, py = b.y * T, w = b.w * T, h = b.h * T, dmg = b.r ? b.r.scorch : 1, P = MD_PAL[b.pal], FH = b.type === 'house' ? 30 : b.type === 'shop' ? 36 : 48, RH = h - FH, tp = b.type;
    ctx.save();
    if (b.fall > 0) { const k = Math.min(1, b.fall); ctx.translate(px + w / 2 + (Math.random() - .5) * 5 * (1 - k), py + h); ctx.scale(1 + k * .05, 1 - k * .5); ctx.translate(-(px + w / 2), -(py + h)); ctx.globalAlpha = 1 - Math.max(0, (k - .55) / .45); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(px + 6, py + 8, w, h);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#1c1822'; ctx.lineWidth = 2;
    // the roof
    ctx.fillStyle = P.roof; ctx.fillRect(px, py, w, RH); ctx.strokeRect(px, py, w, RH);
    ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(px + 3, py + 3, w - 6, 3); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.strokeRect(px + 7, py + 7, w - 14, RH - 14); ctx.strokeStyle = '#1c1822';
    if (tp === 'house') {
      ctx.fillStyle = '#b8503a'; ctx.beginPath(); ctx.moveTo(px, py + RH); ctx.lineTo(px + w / 2, py + 4); ctx.lineTo(px + w, py + RH); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a3626'; ctx.beginPath(); ctx.moveTo(px + w / 2, py + 4); ctx.lineTo(px + w, py + RH); ctx.lineTo(px + w / 2, py + RH); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6a5a52'; ctx.fillRect(px + w * .7, py + 12, 12, 16); ctx.strokeRect(px + w * .7, py + 12, 12, 16);
    } else if (tp === 'apt') {
      for (let k = 0; k < 3; k++) { const ax = px + 14 + hash(b.x + k, 3) * (w - 56), ay = py + 14 + hash(k, b.y) * (RH - 54); ctx.fillStyle = '#b8bcc4'; ctx.fillRect(ax, ay, 24, 18); ctx.strokeRect(ax, ay, 24, 18); ctx.fillStyle = '#4a4e58'; ctx.beginPath(); ctx.arc(ax + 12, ay + 9, 6, 0, 6.3); ctx.fill(); }
      ctx.fillStyle = '#8a6a4a'; ctx.beginPath(); ctx.arc(px + w - 28, py + 28, 13, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a4e34'; ctx.beginPath(); ctx.arc(px + w - 28, py + 28, 8, 0, 6.3); ctx.fill();
    } else if (tp === 'office') {
      ctx.fillStyle = 'rgba(150,215,240,.55)'; ctx.fillRect(px + 12, py + 12, w - 24, RH * .42); ctx.strokeRect(px + 12, py + 12, w - 24, RH * .42); ctx.strokeStyle = 'rgba(255,255,255,.4)'; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(px + 12 + k * (w - 24) / 4, py + 12); ctx.lineTo(px + 12 + k * (w - 24) / 4, py + 12 + RH * .42); ctx.stroke(); } ctx.strokeStyle = '#1c1822';
      ctx.fillStyle = '#d8d8d0'; ctx.beginPath(); ctx.arc(px + w / 2, py + RH * .72, 18, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e0a020'; ctx.font = 'bold 20px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('H', px + w / 2, py + RH * .72 + 1);
    } else {
      ctx.fillStyle = '#c9c9c4'; ctx.fillRect(px + 10, py + 10, 22, 16); ctx.strokeRect(px + 10, py + 10, 22, 16); ctx.fillStyle = '#4a4e58'; ctx.beginPath(); ctx.arc(px + 21, py + 18, 5, 0, 6.3); ctx.fill(); ctx.fillStyle = '#d83a3a'; ctx.fillRect(px + w - 34, py + 12, 20, 10);
    }
    // the facade
    const fy = py + RH; ctx.fillStyle = P.wall; ctx.fillRect(px, fy, w, FH); ctx.strokeRect(px, fy, w, FH); ctx.fillStyle = P.trim; ctx.fillRect(px, fy, w, 4);
    if (tp === 'shop') {
      const stripe = ['#d83a3a', '#3a78c8', '#2f9a5a', '#e8a020'][b.pal % 4]; ctx.fillStyle = '#2a3a4a'; ctx.fillRect(px + 8, fy + 14, w - 16, 20); ctx.fillStyle = 'rgba(150,215,240,.5)'; ctx.fillRect(px + 10, fy + 16, w - 20, 16);
      for (let k = 0; k < (w - 16) / 12; k++) { ctx.fillStyle = k % 2 ? stripe : '#f4f0e6'; ctx.fillRect(px + 8 + k * 12, fy + 5, 12, 10); } ctx.strokeRect(px + 8, fy + 5, w - 16, 10);
      ctx.fillStyle = '#1c1822'; ctx.fillRect(px + w / 2 - 6, fy + 18, 12, 18);
    } else if (tp === 'house') {
      ctx.fillStyle = '#6a4a30'; ctx.fillRect(px + w / 2 - 6, fy + 10, 12, FH - 10); ctx.strokeRect(px + w / 2 - 6, fy + 10, 12, FH - 10);
      for (const sd of [-1, 1]) { const wx = px + w / 2 + sd * 20 - 6; ctx.fillStyle = P.win; ctx.fillRect(wx, fy + 10, 12, 12); ctx.strokeRect(wx, fy + 10, 12, 12); }
    } else {
      const cols = Math.floor((w - 12) / 22), rows = 2;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = px + 8 + c * ((w - 16) / cols), wy = fy + 8 + r * 20, lit = hash(b.x * 7 + c, b.y * 5 + r) < .55, brk = dmg > .35 && hash(c + b.x, r * 9 + b.y) < dmg; ctx.fillStyle = brk ? '#0c0a10' : lit ? P.win : '#26324a'; ctx.fillRect(wx, wy, (w - 16) / cols - 5, 14); ctx.strokeRect(wx, wy, (w - 16) / cols - 5, 14); if (brk) { ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(wx + 2, wy + 2); ctx.lineTo(wx + 12, wy + 12); ctx.moveTo(wx + 12, wy + 2); ctx.lineTo(wx + 2, wy + 12); ctx.stroke(); ctx.strokeStyle = '#1c1822'; } }
      ctx.fillStyle = '#2a2a34'; ctx.fillRect(px + w / 2 - 8, fy + FH - 12, 16, 12);
    }
    // damage: soot, cracks and holes
    if (dmg > .05) {
      ctx.fillStyle = `rgba(20,12,8,${Math.min(.5, dmg * .6)})`; ctx.fillRect(px, py, w, h);
      ctx.strokeStyle = 'rgba(12,8,10,.85)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (let k = 0; k < Math.floor(dmg * 14); k++) { let cx = px + hash(b.x + k, 11) * w, cy = py + hash(k, b.y + 13) * h; ctx.beginPath(); ctx.moveTo(cx, cy); for (let s = 0; s < 3; s++) { cx += (hash(k + s, 5) - .5) * 26; cy += 6 + hash(s, k) * 14; ctx.lineTo(cx, cy); } ctx.stroke(); }
      for (let k = 0; k < Math.floor(Math.max(0, dmg - .3) * 9); k++) { const hx = px + 8 + hash(b.x + k, 17) * (w - 28), hy = py + 8 + hash(k, b.y + 19) * (h - 30); ctx.fillStyle = '#120c0c'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 18, hy + 4); ctx.lineTo(hx + 12, hy + 18); ctx.lineTo(hx - 2, hy + 12); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,110,30,.5)'; ctx.fillRect(hx + 4, hy + 6, 7, 5); }
    }
    ctx.restore();
  }
  // ---------- sounds ----------
  function mdSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.08, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05); };
      const noise = (dur, vol, f0, f1, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 1.5); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      if (kind === 'shot') { noise(.09, .28, 2600, 700); tone('square', 170, 60, .08, .1); }
      else if (kind === 'crash') { noise(1.6, .6, 600, 80, 'lowpass'); tone('sine', 70, 24, 1.3, .8); noise(.5, .35, 3000, 600); }
      else if (kind === 'siren') { tone('sine', 640, 980, .6, .06); }
      else if (kind === 'portal') { tone('sawtooth', 90, 700, 1.4, .12); tone('sine', 200, 1400, 1.4, .1); noise(1.2, .2, 400, 4000); }
      else if (kind === 'warn') { tone('sine', 220, 420, .5, .08); }
      else if (kind === 'flyby') { noise(1.5, .5, 2200, 260); tone('sawtooth', 200, 60, 1.4, .12); }
      else if (kind === 'missile') { noise(.7, .3, 3000, 500); tone('sawtooth', 300, 900, .5, .06); }
      else if (kind === 'rotor') { noise(.1, .22, 200, 90, 'lowpass'); }
      else if (kind === 'cannon') { noise(.5, .6, 900, 120, 'lowpass'); tone('sine', 120, 30, .5, .9); }
      else if (kind === 'boom') { noise(.9, .55, 700, 80, 'lowpass'); tone('sine', 90, 26, .8, .8); }
      else if (kind === 'rumble') { noise(2.6, .35, 260, 70, 'lowpass'); tone('sawtooth', 48, 36, 2.6, .1); }
      else if (kind === 'land') { tone('sine', 80, 28, .6, .8); noise(.4, .3, 400, 90, 'lowpass'); }
    } catch (e) {}
  }
  // ---------- police ----------
  const MD_GROUPS = [[26, 3], [42, 4], [58, 5], [76, 4]];
  function mdCopSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(20, Math.round(bossPool(BOSS_LV.modern || 94, 1.5)));
    Object.assign(h, { cop: true, mini: true, title: ' ', r: 8, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: -1, ws: 'walk', wt: 0, cd: .8 + Math.random() * 1.6, strafe: Math.random() < .5 ? 1 : -1, ai: mdCopAI, drawFn: mdCopDraw, look: Math.floor(Math.random() * 3) });
    burst(x, y, 6, [90, 120, 220]); return h;
  }
  function mdCopAI(h, dt) {
    const R = city.md, d = dragon; h.t += dt; h.cd -= dt; h.wt += dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; h.vx = h.vy = 0; h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'walk') {
      const sp = 62; if (dist > 250) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 130) { h.vx = -ux * sp; h.vy = -uy * sp; } else { h.vx = -uy * sp * .6 * h.strafe; h.vy = ux * sp * .6 * h.strafe; if (Math.random() < .01) h.strafe *= -1; }
      if (h.cd <= 0 && dist < 440 && !d.dead) { h.ws = 'aim'; h.wt = 0; h.n = 0; }
    } else if (h.ws === 'aim') { if (h.wt > .5) { h.ws = 'shoot'; h.wt = 0; h.n = 0; h.sc = 0; } }
    else if (h.ws === 'shoot') { h.sc -= dt; if (h.sc <= 0) { h.sc = .13; h.n++; const a = Math.atan2(d.y - 4 - (h.y - 4), d.x - h.x) + (Math.random() - .5) * .1; R.bul.push({ x: h.x + h.face * 8, y: h.y - 4, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, t: 0, dmg: mdCopDmg() }); h.flash = .07; mdSnd('shot'); } if (h.n >= 3) { h.ws = 'walk'; h.cd = 1.8 + Math.random() * 1.6; } }
    if (h.flash > 0) h.flash -= dt; moveBody(h, dt, h.r);
  }
  const mdCopDmg = () => Math.max(1, bossDmgAt(BOSS_LV.modern || 94) * .14 * foeDmgK());
  function mdCopDraw(h) {
    const AR = !!h.army, dead = h.state === 'dead', t = h.t || 0, mv = Math.hypot(h.vx, h.vy) > 6, f = h.face || 1, step = mv ? Math.sin(t * 12) * 2 : 0, aim = h.ws === 'aim' || h.ws === 'shoot';
    ctx.save(); ctx.translate(h.x, h.y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 7, 2.4, 0, 0, 6.3); ctx.fill();
    if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2); ctx.rotate(1.4 * f); ctx.translate(0, 5); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#141828'; ctx.lineWidth = 1;
    ctx.fillStyle = AR ? '#3a4228' : '#20263a'; ctx.fillRect(-3.4 + step, 4, 3, 5.4); ctx.fillRect(.6 - step, 4, 3, 5.4); if (AR) { ctx.fillStyle = '#1a1c12'; ctx.fillRect(-3.8 + step, 8.2, 3.6, 2); ctx.fillRect(.4 - step, 8.2, 3.6, 2); ctx.fillStyle = '#3a3a2a'; ctx.beginPath(); ctx.roundRect(-8, -3, 4, 9, 1.5); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = AR ? '#5a6a3c' : '#2c4c9a'; ctx.beginPath(); ctx.roundRect(-5, -4.6, 10, 11, 3); ctx.fill(); ctx.stroke();
    if (AR) { ctx.fillStyle = '#3e4c2a'; ctx.beginPath(); ctx.ellipse(-2, -1, 2.6, 1.6, .4, 0, 6.3); ctx.ellipse(2.4, 3, 2.2, 1.4, -.3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#8a9a5a'; ctx.beginPath(); ctx.ellipse(1.6, -2.6, 1.6, 1, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2e3a22'; ctx.fillRect(-4, -3, 8, 5); ctx.fillStyle = '#1e2616'; ctx.fillRect(-3, -2, 2.4, 3); ctx.fillRect(.6, -2, 2.4, 3); ctx.fillStyle = '#2a2a20'; ctx.fillRect(-5, 3, 10, 1.6); }
    else { ctx.fillStyle = '#e8c84a'; ctx.fillRect(1, -2, 2.4, 2.4); ctx.fillStyle = '#1a1e30'; ctx.fillRect(-5, 3, 10, 1.6); }
    ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8, 4.2, 0, 6.3); ctx.fill(); ctx.stroke();
    if (AR) { ctx.fillStyle = '#4a5e34'; ctx.beginPath(); ctx.arc(0, -9.2, 5.6, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a7e46'; ctx.beginPath(); ctx.arc(-1.6, -11.2, 1.8, 0, 6.3); ctx.arc(2, -10.2, 1.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2e3a22'; ctx.fillRect(-5.6, -9.4, 11.2, 1.4); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(-2, -4); ctx.moveTo(3, -5); ctx.lineTo(2, -4); ctx.stroke(); ctx.fillStyle = 'rgba(40,50,26,.55)'; ctx.fillRect(-4, -7, 8, 1.6); }
    else { ctx.fillStyle = '#1e2a58'; ctx.beginPath(); ctx.arc(0, -9.4, 4.8, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillRect(-1, -9, 7, 1.8); ctx.fillStyle = '#e8c84a'; ctx.fillRect(-.6, -12.4, 2.2, 2); }
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -8.6, 1, 1.4);
    ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(3, -2); ctx.lineTo(aim ? 9 : 5, aim ? -3 : 1); ctx.stroke();
    ctx.fillStyle = '#16161c'; ctx.fillRect(aim ? 8 : 4, aim ? -4.4 : -.4, AR ? 11 : 6, 2.6); ctx.fillRect(aim ? 8 : 4, aim ? -2.2 : 1.6, 2, 3); if (AR) { ctx.fillStyle = '#2a2a20'; ctx.fillRect(aim ? 6 : 2, aim ? -4.8 : -.8, 4, 3.4); }
    if (h.flash > 0) { ctx.fillStyle = '#ffe48a'; ctx.beginPath(); ctx.moveTo(14.4, -3); ctx.lineTo(21, -6); ctx.lineTo(18, -3); ctx.lineTo(21, 0); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    if (!dead) { const k = Math.max(0, h.hp / h.maxHp), by = h.y - 22; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 11, by, 22, 4); ctx.fillStyle = AR ? '#ff9a3a' : '#4a8aff'; ctx.fillRect(h.x - 10, by + 1, 20 * k, 2); if (h.ws === 'aim') { ctx.fillStyle = '#ff5a4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 2); } }
  }
  function mdCar(x, y, rot) { city.md.veh.push({ x, y, rot, police: true, col: '#f4f4f6', hp: 90, heat: 0, burn: 0, dead: false }); }
  function mdDrawPoliceCar(c, time) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-18, -6, 40, 19);
    ctx.fillStyle = '#f4f4f6'; ctx.strokeStyle = '#14121a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(-19, -10, 38, 20, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e2a58'; ctx.fillRect(-19, -2, 38, 4); ctx.fillStyle = 'rgba(160,210,240,.8)'; ctx.beginPath(); ctx.roundRect(-6, -8, 15, 16, 3); ctx.fill(); ctx.stroke();
    const on = Math.floor(time * 6) % 2; ctx.fillStyle = on ? '#ff3a3a' : '#5a1010'; ctx.fillRect(-4, -9, 6, 4); ctx.fillStyle = on ? '#2a1a5a' : '#3a7aff'; ctx.fillRect(-4, 5, 6, 4); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(c.x, c.y, 2, c.x, c.y, 54); g.addColorStop(0, on ? 'rgba(255,60,60,.4)' : 'rgba(60,110,255,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, 54, 0, 6.3); ctx.fill(); ctx.restore();
  }
  // ---------- the stretch itself ----------
  const MD_NEWS = {
    portal: 'PORTAL ABIERTO SOBRE LA CIUDAD · UNA CRIATURA DESCONOCIDA HA APARECIDO · SE PIDE MANTENER LA CALMA',
    panic: 'PÁNICO EN LAS CALLES · MILES DE PERSONAS HUYEN DEL CENTRO',
    fire: 'INCENDIOS EN VARIOS EDIFICIOS · LOS BOMBEROS NO PUEDEN ACERCARSE',
    cops: 'LA POLICÍA LLEGA AL LUGAR · SE ESCUCHAN DISPAROS EN LA AVENIDA',
    down: 'UN EDIFICIO SE DERRUMBA EN EL CENTRO · NO HAY DATOS DE VÍCTIMAS',
    ram: 'PATRULLAS SE LANZAN CONTRA LA CRIATURA · LA POLICÍA ESTÁ DISPUESTA A TODO',
    jets: 'CAZAS Y UN HELICÓPTERO INTERCEPTAN A LA CRIATURA EN LAS AFUERAS · ESPACIO AÉREO CERRADO',
    tk: 'UN INFLUENCER TRANSMITE EN VIVO JUNTO AL DRAGÓN · MILES DE ESPECTADORES',
    tkdie: 'UN INFLUENCER ALCANZA EL MILLÓN DE LIKES ANTES DE MORIR EN DIRECTO',
    convoy: 'EL EJÉRCITO ENTRA EN LA CIUDAD · TANQUES, SOLDADOS Y DRONES EN LA AVENIDA',
    army: 'EL ALCALDE PIDE AYUDA AL EJÉRCITO · EL ESPACIO AÉREO ESTÁ CERRADO'
  };
  function mdNews(k) { const R = city.md; if (R.newsKeys.includes(k)) return; R.newsKeys.unshift(k); R.newsFlash = 2.2; }
  function mdEnter() {
    const T = TILE; city.md = { t: 0, ph: 0, bs: mdBuildings(), bul: [], veh: mdVehList(), trees: mdTreeList(), shells: [], army: null, groups: MD_GROUPS.map(([col, n]) => ({ col, n, done: false })), newsKeys: ['portal'], newsFlash: 2.2, down: 0, wave: 0, reinT: 14, end: false, flash: 0, ring: [] };
    if (MD_X.enter) MD_X.enter(); dragon.hidden = true; cine = { t: 0, x: 4 * T, y: 11.5 * T, len: 9999 };
    const spots = []; let n = 0; while (spots.length < 84 && n++ < 3000) { const x = (2 + Math.random() * 120) * T, y = (2.4 + Math.random() * 21) * T; if (!solidAt(x, y) && mdRoad(Math.floor(x / T), Math.floor(y / T)) || (!solidAt(x, y) && Math.random() < .3)) spots.push([x, y]); }
    for (const [x, y] of spots) citizens.push({ x, y, vx: 0, vy: 0, t: Math.random() * 5, face: 1, scared: 0, look: Math.floor(Math.random() * 6), say: 0, wT: 0, down: 0, burnT: 0, charred: false, md: { tx: x, ty: y, r: 0 }, mdRun: true, summons: 0, cast: 0 });
  }
  function mdCollapse(b) {
    const R = city.md, T = TILE, r = b.r; b.fall = .001; b.dead = false; mdNews('down'); R.down++; mdSnd('crash'); shake = Math.max(shake, 1); if (navigator.vibrate) navigator.vibrate([60, 30, 120]);
    for (let k = 0; k < 40; k++) smoke.push({ x: (b.x + Math.random() * b.w) * T, y: (b.y + Math.random() * b.h) * T, vx: (Math.random() - .5) * 60, vy: -20 - Math.random() * 40, life: 0, max: 1.8 + Math.random(), size: 10 + Math.random() * 8 });
    burst((b.x + b.w / 2) * T, (b.y + b.h / 2) * T, 40, [200, 170, 120]); R.ring.push({ x: (b.x + b.w / 2) * T, y: (b.y + b.h) * T, t: 0 });
    for (const c of citizens) if (Math.hypot(c.x - (b.x + b.w / 2) * T, c.y - (b.y + b.h / 2) * T) < (b.w + 2) * T) { c.scared = 2.5; c.down = Math.max(c.down, .8); }
    b.rr = r;
  }
  function mdUpdate(dt) {
    const R = city.md; if (!R) return; const d = dragon, T = TILE; R.t += dt;
    for (const q of R.shells) { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(Math.atan2(q.vy, q.vx)); ctx.fillStyle = 'rgba(255,170,60,.45)'; ctx.fillRect(-22, -2.5, 22, 5); ctx.fillStyle = '#f4e6a0'; ctx.fillRect(-4, -2, 9, 4); ctx.restore(); }
    for (const h of heroes) if (h.tank && h.ws === 'aim' && h.state !== 'dead') { const q = Math.min(1, h.wt / 1.2); ctx.save(); ctx.translate(h.x, h.y - 8); ctx.rotate(h.tur); ctx.fillStyle = `rgba(255,60,40,${.08 + .22 * q})`; ctx.fillRect(34, -5 - 5 * q, 520, 10 + 10 * q); ctx.strokeStyle = `rgba(255,150,110,${.4 + .5 * q})`; ctx.lineWidth = 1.6; ctx.strokeRect(34, -5 - 5 * q, 520, 10 + 10 * q); ctx.restore(); }
    if (R.ph === 0) { // the portal opens over the avenue and the dragon drops in
      if (R.t > .2 && !R.s0) { R.s0 = true; mdSnd('portal'); }
      if (R.t > 1.5 && d.hidden) { d.hidden = false; d.x = 4 * T; d.y = 12.5 * T; R.flash = .7; shake = Math.max(shake, .8); }
      if (R.t > 1.9 && !R.s1) { R.s1 = true; mdSnd('land'); R.ring.push({ x: d.x, y: d.y + 8, t: 0 }); }
      if (R.t > 3.4) { cine = null; R.ph = 1; }
      d.vx = d.vy = 0; d.inv = Math.max(d.inv || 0, .3);
      for (const c of citizens) mdPanic(c, dt); return;
    }
    if (MD_X.tick && MD_X.tick(dt)) return;
    if (R.ph === 2) { mdArmyUpdate(dt); mdFireWorld(dt); for (const c of citizens) mdPanic(c, dt); return; }
    R.flash = Math.max(0, R.flash - dt * 1.4); R.newsFlash = Math.max(0, R.newsFlash - dt);
    if (R.t > 8) mdNews('panic'); mdFireWorld(dt);
    if (!R.army && d.x > 84 * T) mdArmyStart();
    for (const b of R.bs) {
      if (b.fall > 0) { b.fall += dt / .9; if (b.fall >= 1 && !b.dead) { b.dead = true; b.fire = 8; const r = b.rr; for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) grid[y][x] = 0; const i = houseRects.indexOf(r); if (i >= 0) houseRects.splice(i, 1); } continue; }
      if (b.dead) { b.fire = Math.max(0, b.fire - dt * .25); if (b.fire > 0 && Math.random() < dt * 4) smoke.push({ x: (b.x + Math.random() * b.w) * T, y: (b.y + b.h * .5) * T, vx: (Math.random() - .5) * 20, vy: -25 - Math.random() * 20, life: 0, max: 1.6, size: 8 }); continue; }
      const r = b.r, ds = r.scorch - b.last; if (ds > 0) { r.scorch = Math.min(1, r.scorch + ds * ((MD_AMP[b.type] || 3) - 1)); mdNews('fire'); }
      b.last = r.scorch; if (r.scorch >= .9) mdCollapse(b);
      else if (r.scorch > .5 && Math.random() < dt * 5) smoke.push({ x: (b.x + Math.random() * b.w) * T, y: (b.y + Math.random() * b.h * .5) * T, vx: (Math.random() - .5) * 20, vy: -30, life: 0, max: 1.3, size: 7 });
    }
    // the police: groups waiting down the avenue, and reinforcements after the chaos
    for (const g of R.groups) if (!g.done && d.x > (g.col - 11) * T) { g.done = true; mdNews('cops'); mdSnd('siren'); const y0 = 12.2 * T; mdCar(g.col * T, y0 + (g.col % 2 ? 16 : -16), (g.col % 2 ? .08 : -.1)); for (let i = 0; i < g.n; i++) mdCopSpawn((g.col + 1 + i * .8) * T + Math.random() * 20, (11.6 + Math.random() * 2.6) * T); }
    if (R.down >= 1 && !R.army) { R.reinT -= dt; if (R.reinT <= 0 && R.wave < 3 && heroes.filter(h => h.cop && h.state !== 'dead').length < 3) { R.reinT = 16; R.wave++; mdNews('army'); const sx = Math.min(70 * T, d.x + 360), y0 = 12.4 * T; mdCar(sx, y0, .05); for (let i = 0; i < 3; i++) mdCopSpawn(sx - 30 + i * 20, y0 + (i - 1) * 24); } }
    if (R.copsAlive = heroes.some(h => h.cop && h.state !== 'dead')) { R.sirenT = (R.sirenT || 0) - dt; if (R.sirenT <= 0) { R.sirenT = 3.2; mdSnd('siren'); } }
    // bullets: nearly impossible to dodge, but weak; buildings stop them
    for (let i = R.bul.length - 1; i >= 0; i--) { const b = R.bul[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 1.2 || (!b.air && solidAt(b.x, b.y))) { if (solidAt(b.x, b.y)) sparks.push({ x: b.x, y: b.y, vx: -b.vx * .1, vy: -20, life: 0, max: .25, col: [255, 220, 120] }); R.bul.splice(i, 1); continue; } if (!d.dead && !d.fly && Math.hypot(b.x - d.x, b.y - (d.y - 2)) < 12) { if (d.inv <= 0) hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); R.bul.splice(i, 1); } }
    for (let i = R.shells.length - 1; i >= 0; i--) { const q = R.shells[i]; q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (solidAt(q.x, q.y) || q.t > 2.2 || (!d.dead && !d.fly && Math.hypot(q.x - d.x, q.y - d.y) < 16)) { R.shells.splice(i, 1); mdBoom(q.x, q.y, 44, q.dmg); } }
    for (let i = R.ring.length - 1; i >= 0; i--) { R.ring[i].t += dt; if (R.ring[i].t > 1) R.ring.splice(i, 1); }
    for (const c of citizens) mdPanic(c, dt);
  }
  function mdPanic(c, dt) { // civilians run for the next corner, not just wander
    const m = c.md; if (!m || c.down > 0 || c.burnT > 0 || c.charred) return; m.r -= dt; const T = TILE;
    if (m.r <= 0 || Math.hypot(m.tx - c.x, m.ty - c.y) < 10) { m.r = 1.6 + Math.random() * 2.4; let k = 0, nx, ny; do { nx = c.x + (Math.random() - .5) * 420; ny = c.y + (Math.random() - .5) * 300; } while ((solidAt(nx, ny) || nx < 2 * T || nx > 124 * T) && ++k < 12); m.tx = nx; m.ty = ny; }
    const ax = m.tx - c.x, ay = m.ty - c.y, al = Math.hypot(ax, ay) || 1, sp = 78, mx = ax / al * sp * dt, my = ay / al * sp * dt;
    if (!solidAt(c.x + mx * 3, c.y)) c.x += mx; if (!solidAt(c.x, c.y + my * 3)) c.y += my; c.face = mx > 0 ? 1 : -1; c.mdRun = true;
    if (c.say <= 0 && Math.random() < dt * .08) { c.say = 1.2; c.line = ['¡Aaaah!', '¡Corran!', '¡Un dragón!', '¡Auxilio!', '¡Policía!'][Math.floor(Math.random() * 5)]; }
  }
  function mdGround(time) {
    const R = city.md; if (!R) return; if (MD_X.ground) MD_X.ground(time);
    for (const v of R.veh) mdDrawVeh(v, time);
    for (const tr of R.trees) mdDrawTree(tr, time);
    for (const b of R.bs) { if (b.dead) mdRubble(b, time); }
    for (const b of R.bs) if (!b.dead) mdDrawB(b, time);
    if (R.army) mdDrawTruck(R.army.truck, time);
  }
  function mdWorld(time) {
    const R = city.md; if (!R) return; const T = TILE; if (MD_X.world) MD_X.world(time);
    for (const r of R.ring) { ctx.save(); ctx.strokeStyle = `rgba(230,220,200,${1 - r.t})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(r.x, r.y, 20 + r.t * 220, (20 + r.t * 220) * .4, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,235,160,.9)'; ctx.lineWidth = 2; for (const b of R.bul) { const sp = Math.hypot(b.vx, b.vy) || 1; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx / sp * 16, b.y - b.vy / sp * 16); ctx.stroke(); } ctx.restore();
    if (R.ph === 0) { // the portal over the avenue
      const px = 4 * T, py = 12 * T, k = Math.min(1, R.t / 1.2), out = R.t > 2.6 ? Math.max(0, 1 - (R.t - 2.6) / .8) : 1, rad = 80 * k * out; if (rad > 1) { ctx.save(); ctx.translate(px, py); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 4, 0, 0, rad * 1.5); g.addColorStop(0, 'rgba(210,150,255,.9)'); g.addColorStop(.5, 'rgba(110,80,255,.5)'); g.addColorStop(1, 'rgba(60,40,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rad * 1.5, 0, 6.3); ctx.fill(); for (let i = 0; i < 6; i++) { ctx.strokeStyle = i % 2 ? 'rgba(120,240,255,.8)' : 'rgba(255,170,255,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, rad * (.45 + i * .1), time * (i % 2 ? 4 : -3) + i, time * (i % 2 ? 4 : -3) + i + 2.2); ctx.stroke(); } ctx.restore(); } }
  }
  function mdHud(top) {
    const R = city && city.md; if (!R) return; if (MD_X.hud) MD_X.hud(top); if (R.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${R.flash * .6})`; ctx.fillRect(0, 0, W, H); }
    if (R.ph === 0) { const bh = H * .1 * Math.min(1, R.t / .6) * (R.t > 3 ? Math.max(0, 1 - (R.t - 3) / .4) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (R.ph === 2 && R.army) { const A = R.army, bh = H * .1 * Math.min(1, A.t / .6) * (A.t > 7 ? Math.max(0, 1 - (A.t - 7) / .4) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
      if (A.t > 5.2 && A.t < 7.2) { const a = Math.min(1, (A.t - 5.2) / .4) * Math.min(1, (7.2 - A.t) / .4); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 34; ctx.font = `bold ${fs}px Georgia, serif`; fs = Math.min(fs, 34 * (W - 50) / ctx.measureText('E J É R C I T O').width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(10,16,6,.95)'; ctx.strokeText('E J É R C I T O', W / 2, H * .17); ctx.fillStyle = '#d8e8b0'; ctx.fillText('E J É R C I T O', W / 2, H * .17); ctx.font = `italic ${Math.round(fs * .5)}px Georgia, serif`; ctx.fillStyle = '#eef4d8'; ctx.fillText('Primeras unidades de la respuesta', W / 2, H * .17 + fs * .9); ctx.restore(); } }
    // the news ticker, up at the top
    const y = top + 96, h = 22; ctx.save(); ctx.fillStyle = 'rgba(10,12,24,.82)'; ctx.fillRect(0, y, W, h); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.strokeRect(0, y + .5, W, h - 1);
    const txt = R.newsKeys.slice(0, 4).map(k => MD_NEWS[k]).join('     ●     ') + '     ●     ', tagW = 92; ctx.font = 'bold 11px system-ui'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.beginPath(); ctx.rect(tagW, y, W - tagW, h); ctx.clip(); const tw = ctx.measureText(txt).width, off = (R.t * 55) % tw; ctx.fillStyle = '#f2f2f2'; for (let x = -off; x < W; x += tw) ctx.fillText(txt, tagW + 8 + x, y + h / 2 + 1); ctx.restore();
    ctx.save(); const blink = R.newsFlash > 0 && Math.floor(R.t * 6) % 2 === 0; ctx.fillStyle = blink ? '#ff7a3a' : '#d22a2a'; ctx.fillRect(0, y, tagW, h); ctx.fillStyle = '#fff'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ÚLTIMA HORA', tagW / 2, y + h / 2 + 1); ctx.restore();
  }
  const MD_BASS = [33, 33, 36, 31];
  function mdBar(n, t) {
    const B = .5, R = city && city.md, tense = R && R.copsAlive, army = R && R.army, k = n % 4;
    for (let b = 0; b < 4; b++) jmTimpani(t + b * B, b % 2 ? .1 : .3);
    for (let b = 0; b < 8; b++) jmTone('sawtooth', MF(MD_BASS[k] + (b % 4 === 3 ? 12 : 0)), t + b * B * .5, B * .4, tense ? .09 : .06, { lp: 380, a: .01 });
    if (army) for (let b = 0; b < 8; b++) jmTimpani(t + b * B * .5, b % 2 ? .12 : .22);
    if (tense) { jmTone('square', MF(69 + (k === 2 ? 3 : 0)), t, B * 3.5, .03, { lp: 900, a: .2, vib: 6 }); }
  }
  // ---------- ruins that still look like the building that fell ----------
  function mdRubble(b, time) {
    const T = TILE, px = b.x * T, py = b.y * T, w = b.w * T, h = b.h * T, P = MD_PAL[b.pal], tp = b.type, hh = (a, c) => hash(b.x * 3 + a, b.y * 5 + c);
    ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = '#1c1822'; ctx.lineWidth = 1.6;
    ctx.fillStyle = 'rgba(24,20,20,.8)'; ctx.beginPath(); ctx.moveTo(px - 4, py - 2); for (let k = 0; k <= 10; k++) ctx.lineTo(px + k * w / 10 + (hh(k, 1) - .5) * 8, py - 4 + (hh(k, 2) - .5) * 6); for (let k = 0; k <= 10; k++) ctx.lineTo(px + w + 4 + (hh(k, 3) - .5) * 6, py + k * h / 10); for (let k = 10; k >= 0; k--) ctx.lineTo(px + k * w / 10 + (hh(k, 4) - .5) * 8, py + h + 4 + (hh(k, 5) - .5) * 6); for (let k = 10; k >= 0; k--) ctx.lineTo(px - 4 + (hh(k, 6) - .5) * 6, py + k * h / 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6e6a62'; ctx.fillRect(px + 3, py + 3, w - 6, h - 6); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.strokeRect(px + 3, py + 3, w - 6, h - 6); ctx.strokeStyle = '#1c1822';
    // collapsed floors: tilted slabs stacked on each other
    for (let k = 0; k < 5 + b.w; k++) { const sx = px + 8 + hh(k, 11) * (w - 52), sy = py + 10 + hh(k, 12) * (h - 52), sw = 28 + hh(k, 13) * 38, sh = 14 + hh(k, 14) * 22, tl = (hh(k, 15) - .5) * 16;
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(sx + 4, sy + sh + tl + 4); ctx.lineTo(sx + sw + 4, sy + sh + 4); ctx.lineTo(sx + sw + 4, sy + sh + 9); ctx.lineTo(sx + 4, sy + sh + tl + 9); ctx.fill();
      ctx.fillStyle = k % 3 === 0 ? '#9a968c' : k % 3 === 1 ? '#827e76' : '#aaa69c'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy + tl); ctx.lineTo(sx + sw - 5, sy + sh + tl); ctx.lineTo(sx - 4, sy + sh); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(40,36,34,.6)'; ctx.beginPath(); ctx.moveTo(sx + 6, sy + 4); ctx.lineTo(sx + sw * .5, sy + sh * .6 + tl * .5); ctx.stroke(); ctx.strokeStyle = '#1c1822'; }
    // pieces of the roof that came down with it
    for (let k = 0; k < 3; k++) { const sx = px + 10 + hh(k, 21) * (w - 56), sy = py + 14 + hh(k, 22) * (h - 60), sw = 22 + hh(k, 23) * 26; ctx.fillStyle = P.roof; ctx.beginPath(); ctx.moveTo(sx, sy + 6); ctx.lineTo(sx + sw * .6, sy); ctx.lineTo(sx + sw, sy + 10); ctx.lineTo(sx + sw * .3, sy + 18); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(sx + 6, sy + 6, sw * .4, 3); }
    if (tp === 'house') { ctx.fillStyle = '#b8503a'; for (let k = 0; k < 4; k++) { const tx = px + 8 + hh(k, 24) * (w - 36), ty = py + 12 + hh(k, 25) * (h - 40); ctx.beginPath(); ctx.moveTo(tx, ty + 14); ctx.lineTo(tx + 14, ty); ctx.lineTo(tx + 26, ty + 14); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
    if (tp === 'shop') { for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? '#d83a3a' : '#f4f0e6'; ctx.save(); ctx.translate(px + 14 + k * 11, py + h - 26 + (k % 2) * 4); ctx.rotate((hh(k, 26) - .5) * .8); ctx.fillRect(0, 0, 11, 22); ctx.strokeRect(0, 0, 11, 22); ctx.restore(); } }
    if (tp === 'office') { ctx.fillStyle = 'rgba(150,215,240,.55)'; for (let k = 0; k < 4; k++) { const gx = px + 10 + hh(k, 27) * (w - 40), gy = py + 10 + hh(k, 28) * (h - 50); ctx.beginPath(); ctx.moveTo(gx, gy + 8); ctx.lineTo(gx + 16, gy); ctx.lineTo(gx + 26, gy + 12); ctx.lineTo(gx + 8, gy + 20); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke(); } ctx.strokeStyle = '#1c1822'; ctx.fillStyle = '#d8d8d0'; ctx.beginPath(); ctx.arc(px + w * .5, py + h * .42, 16, .2, 3.4); ctx.lineTo(px + w * .5, py + h * .42); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e0a020'; ctx.fillRect(px + w * .5 - 9, py + h * .42 - 11, 4, 14); }
    if (tp === 'apt') { ctx.fillStyle = '#c9c9c4'; ctx.save(); ctx.translate(px + w * .6, py + h * .5); ctx.rotate(.6); ctx.fillRect(0, 0, 26, 18); ctx.strokeRect(0, 0, 26, 18); ctx.fillStyle = '#4a4e58'; ctx.beginPath(); ctx.arc(13, 9, 5, 0, 6.3); ctx.fill(); ctx.restore(); }
    // the broken walls that are left standing: front facade with window frames, jagged tops
    const wallSeg = (x0, y0, wd, ht, win) => { ctx.fillStyle = P.wall; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y0 - ht + 6); for (let s = 1; s <= 3; s++) ctx.lineTo(x0 + wd * s / 3 - (s % 2) * 2, y0 - ht + (s % 2 ? 0 : 7) + hh(s, Math.floor(x0)) * 6); ctx.lineTo(x0 + wd, y0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = P.trim; ctx.fillRect(x0, y0 - 3, wd, 3); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x0 + wd - 4, y0 - ht + 8, 4, ht - 8);
      if (win && ht > 24) { ctx.fillStyle = '#120e14'; ctx.fillRect(x0 + 6, y0 - ht + 12, wd - 14, 12); ctx.strokeStyle = P.trim; ctx.strokeRect(x0 + 6, y0 - ht + 12, wd - 14, 12); ctx.strokeStyle = '#1c1822'; } };
    const nf = Math.max(2, Math.floor(w / 36)); for (let k = 0; k < nf; k++) { if (hh(k, 31) < .22) continue; const sw = w / nf; wallSeg(px + k * sw + 2, py + h - 2, sw - 4, 12 + hh(k, 32) * (tp === 'house' ? 14 : 36), true); }
    for (let k = 0; k < Math.floor(h / 44); k++) { if (hh(k, 33) < .3) continue; wallSeg(px + 2, py + 52 + k * 44, 14, 10 + hh(k, 34) * 22, false); }
    for (let k = 0; k < Math.floor(h / 44); k++) { if (hh(k, 35) < .4) continue; wallSeg(px + w - 18, py + 52 + k * 44, 14, 10 + hh(k, 36) * 22, false); }
    for (let k = 0; k < Math.floor(nf / 2); k++) wallSeg(px + 10 + k * w / 2.4, py + 24, 30, 8 + hh(k, 37) * 14, false);
    // twisted rebar and pipes
    ctx.lineCap = 'round'; for (let k = 0; k < 9; k++) { const bx = px + 6 + hh(k, 41) * (w - 12), by = py + 8 + hh(k, 42) * (h - 14), a = -Math.PI / 2 + (hh(k, 43) - .5) * 1.6, L = 12 + hh(k, 44) * 16; ctx.strokeStyle = '#2a1e1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + Math.cos(a) * L * .6 + 4, by + Math.sin(a) * L * .6, bx + Math.cos(a) * L, by + Math.sin(a) * L); ctx.stroke(); ctx.strokeStyle = '#8a4a2a'; ctx.lineWidth = .8; ctx.stroke(); }
    // chunks of rubble spilled around
    for (let k = 0; k < 14; k++) { const bx = px - 8 + hh(k, 51) * (w + 16), by = py + h - 2 + hh(k, 52) * 14, s = 4 + hh(k, 53) * 9; ctx.fillStyle = k % 2 ? '#8a8278' : P.wall; ctx.beginPath(); ctx.moveTo(bx, by + s * .5); ctx.lineTo(bx + s * .5, by); ctx.lineTo(bx + s, by + s * .6); ctx.lineTo(bx + s * .4, by + s); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = 'rgba(20,14,12,.35)'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.ellipse(px + hh(k, 61) * w, py + hh(k, 62) * h, 14 + hh(k, 63) * 22, 6 + hh(k, 64) * 10, 0, 0, 6.3); ctx.fill(); }
    if (b.fire > 0) for (let k = 0; k < 4; k++) { const fx = px + 14 + hh(k, 71) * (w - 28), fy = py + h * (.4 + hh(k, 72) * .4), fl = Math.sin(time * 11 + k * 2) * 2; ctx.fillStyle = `rgba(255,${110 + k * 25},40,${Math.min(1, b.fire / 4) * .8})`; ctx.beginPath(); ctx.ellipse(fx, fy, 3.4, 6 + fl, 0, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  // ---------- trees and cars that burn ----------
  function mdTreeList() { const T = TILE, out = []; for (let x = 4; x < 122; x += 5) { if (!mdRoad(x, 10)) out.push({ x: x * T + 16, y: 10 * T + 30, s: 1 + hash(x, 7) * .25, heat: 0, burn: 0, dead: false }); if (!mdRoad(x, 15)) out.push({ x: x * T + 16, y: 15 * T + 16, s: 1 + hash(x, 8) * .25, heat: 0, burn: 0, dead: false }); }
    for (let x = 128; x < 188; x += 2.6) for (const [y0, y1] of [[7.2, 10], [15.8, 19.5]]) { const q = hash(Math.floor(x * 10), y0 * 7), px = (x + q) * T, py = (y0 + hash(Math.floor(x * 10), 5) * (y1 - y0)) * T; if (q < .55 && !MD_B.some(b => px > b[0] * T - 34 && px < (b[0] + b[2]) * T + 34 && py > b[1] * T - 44 && py < (b[1] + b[3]) * T + 34) && !(px > 144 * T && px < 150 * T)) out.push({ x: px, y: py, s: 1 + q * .5, heat: 0, burn: 0, dead: false }); }
    return out; }
  function mdVehList() {
    const T = TILE, cols = ['#d84a3a', '#3a78c8', '#e8c040', '#f0f0f0', '#4a4a52', '#3aa860', '#d87a2a'], out = [];
    for (let k = 0; k < 28; k++) { const lane = k % 2 ? 11.9 : 14.1; out.push({ x: (3 + k * 4.2 + hash(k, 1) * 2) * T, y: lane * T - 10 + (k % 2 ? 0 : 12), rot: (hash(k, 2) - .5) * (k % 5 === 0 ? 1.4 : .12) + (k % 2 ? Math.PI : 0), col: cols[k % cols.length], wreck: k % 5 === 0, hp: 60, heat: 0, burn: 0, dead: false }); }
    for (const [a, b] of MD_STREETS_X) for (let k = 0; k < 3; k++) out.push({ x: ((a + b + 1) / 2 + (k % 2 ? .9 : -.9)) * T, y: (3.5 + k * 2.6 + (a % 3)) * T, rot: Math.PI / 2 + (hash(a, k) - .5) * .15, col: cols[(a + k) % cols.length], wreck: false, hp: 60, heat: 0, burn: 0, dead: false });
    for (let k = 0; k < 9; k++) out.push({ x: (130 + k * 6.2 + hash(k, 77) * 2) * T, y: (k % 2 ? 11.9 : 14.1) * T - 10 + (k % 2 ? 0 : 12), rot: (hash(k, 78) - .5) * .2 + (k % 2 ? Math.PI : 0), col: cols[(k + 3) % cols.length], wreck: k % 4 === 0, hp: 60, heat: 0, burn: 0, dead: false });
    return out;
  }
  function mdDrawTree(tr, time) {
    const x = tr.x, y = tr.y, s = tr.s; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x + 3, y + 10, 13 * s, 5 * s, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = tr.dead ? '#1e1612' : '#4a3220'; ctx.fillRect(x - 2, y - 2, 4, 12);
    if (tr.dead) { ctx.strokeStyle = '#1a1210'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * .55; ctx.beginPath(); ctx.moveTo(x, y - 2); ctx.lineTo(x + Math.cos(a) * 14 * s, y - 2 + Math.sin(a) * 14 * s); ctx.stroke(); } if (tr.burn > 0) { ctx.fillStyle = 'rgba(255,120,40,.8)'; ctx.beginPath(); ctx.ellipse(x, y - 4, 2, 4 + Math.sin(time * 12) * 1.5, 0, 0, 6.3); ctx.fill(); } ctx.restore(); return; }
    const dk = Math.min(.6, tr.heat * .6);
    for (let k = 0; k < 4; k++) { const a = k * 1.6 + x, cx = x + Math.cos(a) * 7 * s, cy = y - 8 + Math.sin(a) * 5 * s; ctx.fillStyle = '#14301a'; ctx.beginPath(); ctx.arc(cx, cy, 10 * s, 0, 6.3); ctx.fill(); ctx.fillStyle = `rgb(${40 + hash(k, x) * 20 | 0},${120 + hash(x, k) * 40 | 0},52)`; ctx.beginPath(); ctx.arc(cx, cy, 8.5 * s, 0, 6.3); ctx.fill(); }
    if (dk > 0) { ctx.fillStyle = `rgba(30,16,8,${dk})`; ctx.beginPath(); ctx.arc(x, y - 8, 14 * s, 0, 6.3); ctx.fill(); }
    if (tr.burn > 0) for (let k = 0; k < 6; k++) { const fx = x + Math.cos(k * 1.1) * 9 * s, fy = y - 10 + Math.sin(k * 1.9) * 6 * s, fl = Math.sin(time * 12 + k * 2) * 2.5; ctx.fillStyle = `rgba(255,${100 + k * 22},30,.85)`; ctx.beginPath(); ctx.ellipse(fx, fy, 4, 8 + fl, 0, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  function mdDrawVeh(v, time) {
    if (v.dead) { ctx.save(); drawCar(ctx, v.x, v.y, v.rot, '#26221f', true); ctx.translate(v.x, v.y); ctx.rotate(v.rot); ctx.fillStyle = 'rgba(8,6,6,.85)'; ctx.fillRect(-6, -7, 15, 14); ctx.fillStyle = '#3a2418'; ctx.fillRect(-18, -2, 36, 3); ctx.restore(); if (v.burn > 0) for (let k = 0; k < 3; k++) { const fl = Math.sin(time * 12 + k * 2) * 2; ctx.fillStyle = `rgba(255,${110 + k * 30},40,${Math.min(1, v.burn / 3) * .85})`; ctx.beginPath(); ctx.ellipse(v.x - 8 + k * 8, v.y - 4, 3.4, 6 + fl, 0, 0, 6.3); ctx.fill(); } return; }
    if (v.police) mdDrawPoliceCar(v, time); else drawCar(ctx, v.x, v.y, v.rot, v.col, v.wreck || v.hp < 40);
    if (v.hp < (v.police ? 90 : 60)) { ctx.save(); ctx.translate(v.x, v.y); ctx.rotate(v.rot); ctx.fillStyle = `rgba(20,12,8,${((v.police ? 90 : 60) - v.hp) / (v.police ? 90 : 60) * .6})`; ctx.fillRect(-18, -9, 36, 18); ctx.restore(); }
    if (v.hp < 35 && Math.random() < .08) smoke.push({ x: v.x + 8, y: v.y - 6, vx: 6, vy: -22, life: 0, max: 1.1, size: 6 });
  }
  function mdHurtB(x, y, amt) { for (const b of city.md.bs) if (!b.dead && !b.fall && x > b.x * TILE - 8 && x < (b.x + b.w) * TILE + 8 && y > b.y * TILE - 8 && y < (b.y + b.h) * TILE + 8) { b.r.scorch = Math.min(.999, b.r.scorch + amt); b.last = b.r.scorch; return; } }
  function mdBoom(x, y, rad, dmg) {
    const R = city.md, d = dragon; mdSnd('boom'); shake = Math.max(shake, dmg ? .7 : .4); burst(x, y, 26, [255, 190, 90]); for (let k = 0; k < 10; k++) smoke.push({ x: x + (Math.random() - .5) * rad, y: y + (Math.random() - .5) * rad * .6, vx: (Math.random() - .5) * 50, vy: -20 - Math.random() * 30, life: 0, max: 1.3, size: 9 }); R.ring.push({ x, y: y + 6, t: .5 });
    if (dmg && !d.dead && !d.fly && d.inv <= 0 && Math.hypot(d.x - x, d.y - y) < rad) { hurtDragon({ x, y, dmg }); nudge(d, d.x - x, d.y - y || .01, 260, .16); }
    for (const c of citizens) if (Math.hypot(c.x - x, c.y - y) < rad * 1.2 && c.burnT <= 0) { c.burnT = 2.6; c.wT = 0; }
    for (const v of R.veh) if (!v.dead && Math.hypot(v.x - x, v.y - y) < rad * 1.3) v.hp -= 38;
    for (const t of R.trees) if (!t.dead && Math.hypot(t.x - x, t.y - y) < rad * 1.4) t.heat = Math.max(t.heat, 1);
    mdHurtB(x, y, dmg ? .14 : .03);
  }
  function mdFireWorld(dt) {
    const R = city.md, T = TILE, hot = fire.filter(p => p.hot);
    if (hot.length) {
      for (const tr of R.trees) if (!tr.dead && tr.burn <= 0) { for (const p of hot) if (Math.abs(p.x - tr.x) < 16 && Math.abs(p.y - (tr.y - 8)) < 18) tr.heat = Math.min(1.2, tr.heat + .05); }
      for (const v of R.veh) if (!v.dead) for (const p of hot) if (Math.abs(p.x - v.x) < 24 && Math.abs(p.y - v.y) < 14) v.hp -= 1.2;
    }
    for (const tr of R.trees) { if (tr.dead && tr.burn <= 0) continue; if (!tr.dead && tr.heat >= 1 && tr.burn <= 0) { tr.burn = 6; mdNews('fire'); }
      if (tr.burn > 0) { tr.burn -= dt; if (Math.random() < dt * 6) smoke.push({ x: tr.x, y: tr.y - 14, vx: (Math.random() - .5) * 10, vy: -26, life: 0, max: 1.3, size: 7 }); for (const o of R.trees) if (o !== tr && !o.dead && Math.hypot(o.x - tr.x, o.y - tr.y) < 90) o.heat += .25 * dt; for (const c of citizens) if (c.burnT <= 0 && Math.hypot(c.x - tr.x, c.y - tr.y) < 22) { c.burnT = 2.6; c.wT = 0; } if (tr.burn <= 0 && !tr.dead) { tr.dead = true; tr.burn = 3; } } }
    for (const v of R.veh) { if (v.dead) { if (v.burn > 0) { v.burn -= dt; if (Math.random() < dt * 5) smoke.push({ x: v.x, y: v.y - 6, vx: 4, vy: -26, life: 0, max: 1.2, size: 6 }); } continue; } if (v.hp <= 0) { v.dead = true; v.burn = 7; mdBoom(v.x, v.y, 40, 0); } }
  }
  // ---------- the army ----------
  const mdEase = k => 1 - (1 - k) * (1 - k), mdClamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function mdMilBase(h, o) { Object.assign(h, { cop: true, army: true, mini: true, title: ' ', speed: 0, dmg: 0, face: -1, ws: 'walk', wt: 0 }, o); return h; }
  function mdTankSpawn(x, y) { spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(60, Math.round(bossPool(BOSS_LV.modern || 94, 8))); return mdMilBase(h, { tank: true, r: 20, maxHp: HP, hp: HP, cd: 3, tur: Math.PI, ai: mdTankAI, drawFn: mdTankDraw }); }
  function mdSoldierSpawn(x, y) { spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(40, Math.round(bossPool(BOSS_LV.modern || 94, 2.6))); return mdMilBase(h, { r: 8, maxHp: HP, hp: HP, cd: 1 + Math.random() * 2, strafe: Math.random() < .5 ? 1 : -1, burst: 4, gap: .09, bs: 640, bk: 2.4, spd: 70, ai: mdCopAI, drawFn: mdCopDraw }); }
  function mdDroneSpawn(x, y) { spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(30, Math.round(bossPool(BOSS_LV.modern || 94, 1.2))); return mdMilBase(h, { drone: true, r: 10, maxHp: HP, hp: HP, cd: 1.6 + Math.random() * 2, ang: Math.random() * 6.3, orb: 150 + Math.random() * 70, ai: mdDroneAI, drawFn: mdDroneDraw }); }
  function mdTankAI(h, dt) {
    const R = city.md, d = dragon; h.t += dt; h.wt += dt; h.cd -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx); h.vx = h.vy = 0; h.face = dx < 0 ? -1 : 1; h.rec = Math.max(0, (h.rec || 0) - dt);
    const da = Math.atan2(Math.sin(ang - h.tur), Math.cos(ang - h.tur)); if (h.ws !== 'fire') h.tur += mdClamp(da, -1.5 * dt, 1.5 * dt);
    if (h.ws === 'walk') { const sp = 36; if (dist > 330) { h.vx = dx / dist * sp; h.vy = dy / dist * sp; } else if (dist < 200) { h.vx = -dx / dist * sp * .8; h.vy = -dy / dist * sp * .8; } if (h.cd <= 0 && dist < 600 && !d.dead) { h.ws = 'aim'; h.wt = 0; } }
    else if (h.ws === 'aim') { if (h.wt > 1.2) { h.ws = 'fire'; h.wt = 0; const a = h.tur, mx = h.x + Math.cos(a) * 34, my = h.y - 6 + Math.sin(a) * 34; R.shells.push({ x: mx, y: my, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, t: 0, dmg: Math.max(1, bossDmgAt(BOSS_LV.modern || 94) * .9) }); h.rec = .3; h.flashT = .12; mdSnd('cannon'); shake = Math.max(shake, .35); } }
    else if (h.ws === 'fire') { if (h.wt > .6) { h.ws = 'walk'; h.cd = 3.4 + Math.random() * 1.6; } }
    h.flashT = Math.max(0, (h.flashT || 0) - dt); moveBody(h, dt, h.r);
  }
  function mdTankDraw(h) {
    const dead = h.state === 'dead', f = h.face || -1, t = h.t || 0, mv = Math.hypot(h.vx, h.vy) > 4; ctx.save(); ctx.translate(h.x, h.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-27, -6, 56, 28); if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 3); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .65; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#11140c'; ctx.lineWidth = 1.8;
    ctx.fillStyle = '#2a2a26'; ctx.beginPath(); ctx.roundRect(-27, -17, 54, 11, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-27, 6, 54, 11, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4a4a42'; const off = mv ? (t * 28) % 6 : 0; for (let k = 0; k < 10; k++) { ctx.fillRect(-25 + k * 5.4 + off % 5, -16, 1.6, 9); ctx.fillRect(-25 + k * 5.4 + off % 5, 7, 1.6, 9); }
    ctx.fillStyle = '#5a6a3a'; ctx.beginPath(); ctx.roundRect(-24, -12, 48, 24, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(-24, 4, 48, 8); ctx.fillStyle = 'rgba(210,190,120,.45)'; ctx.beginPath(); ctx.ellipse(-8, -2, 9, 5, .3, 0, 6.3); ctx.ellipse(12, 3, 7, 4, -.2, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#e8e8dc'; ctx.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; ctx.lineTo(-14 + Math.cos(a) * 3.4, 2 + Math.sin(a) * 3.4); } ctx.fill();
    ctx.restore(); ctx.save(); ctx.translate(h.x, h.y - 8 + 0); const tur = h.tur === undefined ? Math.PI : h.tur; ctx.rotate(tur);
    const rec = (h.rec || 0) * 14; ctx.fillStyle = '#2a2e22'; ctx.fillRect(10 - rec, -3.2, 28, 6.4); ctx.strokeStyle = '#11140c'; ctx.lineWidth = 1.6; ctx.strokeRect(10 - rec, -3.2, 28, 6.4); ctx.fillStyle = '#1c1e16'; ctx.fillRect(36 - rec, -4.4, 5, 8.8);
    if (h.flashT > 0) { ctx.fillStyle = '#ffe48a'; ctx.beginPath(); ctx.moveTo(41, 0); ctx.lineTo(54, -7); ctx.lineTo(50, 0); ctx.lineTo(54, 7); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#66783f'; ctx.beginPath(); ctx.ellipse(0, 0, 17, 14, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.ellipse(-3, -4, 9, 5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3a4426'; ctx.beginPath(); ctx.arc(-3, 3, 5, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore();
    if (!dead) { const k = Math.max(0, h.hp / h.maxHp), by = h.y - 32; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 21, by, 42, 5); ctx.fillStyle = '#ff9a3a'; ctx.fillRect(h.x - 20, by + 1, 40 * k, 3); if (h.ws === 'aim') { ctx.fillStyle = '#ff5a4a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 3); } }
  }
  function mdDroneAI(h, dt) {
    const d = dragon, T = TILE; h.t += dt; h.cd -= dt; h.ang += dt * .5; const tx = d.x + Math.cos(h.ang) * h.orb, ty = d.y - 10 + Math.sin(h.ang) * h.orb * .6, dx = tx - h.x, dy = ty - h.y, dl = Math.hypot(dx, dy) || 1, sp = Math.min(130, dl * 1.6);
    h.vx = dx / dl * sp; h.vy = dy / dl * sp; h.x = mdClamp(h.x + h.vx * dt, 3 * T, (COLS - 3) * T); h.y = mdClamp(h.y + h.vy * dt, 3 * T, (ROWS - 3) * T); h.face = d.x < h.x ? -1 : 1; h.vx = h.vy = 0;
    if (h.cd <= 0 && !d.dead && Math.hypot(d.x - h.x, d.y - h.y) < 420) { h.cd = 2.2 + Math.random() * 1.2; for (let i = 0; i < 2; i++) { const a = Math.atan2(d.y - 2 - h.y, d.x - h.x) + (Math.random() - .5) * .08; setTimeout(() => { if (city && city.md && h.state !== 'dead') city.md.bul.push({ x: h.x, y: h.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, t: 0, dmg: mdCopDmg() * .8 }); }, i * 120); } mdSnd('shot'); h.flashT = .15; }
    h.flashT = Math.max(0, (h.flashT || 0) - dt);
  }
  function mdDroneDraw(h, time) {
    const dead = h.state === 'dead', t = time || h.t || 0, f = h.face || 1; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(h.x + 6, h.y + (dead ? 12 : 34), 14, 5, 0, 0, 6.3); ctx.fill();
    ctx.translate(h.x, h.y); if (dead) { const q = Math.min(1, h.deadT / .8); ctx.translate(0, q * 28); ctx.rotate(q * 4); ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (Math.random() < .5) smoke.push({ x: h.x, y: h.y + q * 28, vx: 0, vy: -10, life: 0, max: .8, size: 5 }); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0c0e14'; ctx.lineWidth = 1.4;
    for (const [rx, ry] of [[-13, -9], [13, -9], [-13, 9], [13, 9]]) { ctx.strokeStyle = '#2a2e38'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(rx, ry); ctx.stroke(); ctx.fillStyle = 'rgba(190,200,215,.45)'; ctx.beginPath(); ctx.ellipse(rx, ry, 9, 3.4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(30,34,44,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(rx - 8 * Math.cos(t * 40), ry - 3 * Math.sin(t * 40)); ctx.lineTo(rx + 8 * Math.cos(t * 40), ry + 3 * Math.sin(t * 40)); ctx.stroke(); }
    ctx.strokeStyle = '#0c0e14'; ctx.lineWidth = 1.4; ctx.fillStyle = '#3c4254'; ctx.beginPath(); ctx.roundRect(-9, -5, 18, 10, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#566078'; ctx.fillRect(-6, -4, 12, 3);
    ctx.scale(f, 1); ctx.fillStyle = '#11141c'; ctx.beginPath(); ctx.arc(7, 3, 3.4, 0, 6.3); ctx.fill(); ctx.fillStyle = h.flashT > 0 ? '#ffe48a' : '#6ac0ff'; ctx.beginPath(); ctx.arc(7, 3, 1.4, 0, 6.3); ctx.fill(); ctx.fillStyle = Math.floor(t * 4) % 2 ? '#ff3a3a' : '#5a1212'; ctx.fillRect(-8, -3, 2.4, 2.4);
    ctx.restore(); if (!dead) { const k = Math.max(0, h.hp / h.maxHp), by = h.y - 18; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 11, by, 22, 4); ctx.fillStyle = '#ff9a3a'; ctx.fillRect(h.x - 10, by + 1, 20 * k, 2); }
  }
  function mdDrawTruck(tk, time) {
    ctx.save(); ctx.translate(tk.x, tk.y); ctx.fillStyle = 'rgba(0,0,0,.33)'; ctx.fillRect(-36, -8, 76, 30); ctx.scale(-1, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#11140c'; ctx.lineWidth = 1.8;
    ctx.fillStyle = '#242420'; for (const wx of [-24, -6, 22]) { ctx.beginPath(); ctx.roundRect(wx - 7, -17, 14, 6, 2); ctx.fill(); ctx.beginPath(); ctx.roundRect(wx - 7, 12, 14, 6, 2); ctx.fill(); }
    ctx.fillStyle = '#5a6a3a'; ctx.beginPath(); ctx.roundRect(-34, -13, 52, 26, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a9a62'; ctx.beginPath(); ctx.roundRect(-32, -11, 48, 22, 8); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-26 + k * 10, -10); ctx.lineTo(-26 + k * 10, 10); ctx.stroke(); } ctx.strokeStyle = '#11140c';
    ctx.fillStyle = '#4a5a30'; ctx.beginPath(); ctx.roundRect(18, -12, 20, 24, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(170,215,240,.8)'; ctx.fillRect(30, -9, 6, 18); ctx.fillStyle = '#ffe9a0'; ctx.fillRect(37, -10, 2, 5); ctx.fillRect(37, 5, 2, 5);
    ctx.fillStyle = '#e8e8dc'; ctx.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; ctx.lineTo(-8 + Math.cos(a) * 4, Math.sin(a) * 4); } ctx.fill(); ctx.restore();
  }
  function mdArmyStart() {
    const R = city.md, T = TILE, d = dragon, ax = Math.min(d.x + 9 * T, 98 * T), A = { t: 0, ax, tanks: [], drones: [], sold: [], truck: { x: ax + 24 * T, y: 13.1 * T, sx: ax + 24 * T, tx: ax + 6 * T }, nSold: 0, done: false };
    R.army = A; R.ph = 2; cine = { t: 0, x: d.x, y: d.y, len: 9999 }; mdNews('convoy'); mdSnd('rumble'); R.bul.length = 0;
    A.tanks = [mdTankSpawn(ax + 19 * T, 12 * T), mdTankSpawn(ax + 31 * T, 14.2 * T)]; A.tanks.forEach((h, i) => { h.sx = h.x; h.tx = ax + (i ? 2.5 : 9) * T; h.ty = h.y; });
    for (let i = 0; i < 3; i++) { const h = mdDroneSpawn(ax + 17 * T, 3.4 * T + i * 30); h.sx = h.x; h.sy = h.y; h.tx = ax - (1 + i * 2.6) * T; h.ty = (7 + i * 1.5) * T; A.drones.push(h); }
  }
  function mdArmyUpdate(dt) {
    const R = city.md, A = R.army, d = dragon, T = TILE; A.t += dt; const t = A.t; d.vx = d.vy = 0; d.inv = Math.max(d.inv || 0, .3); d.firing = false;
    cine.x += (A.ax + 3 * T - cine.x) * Math.min(1, dt * 1.6); cine.y += (11.6 * T - cine.y) * Math.min(1, dt * 1.6);
    A.tanks.forEach(h => { const k = mdClamp((t - .8) / 3.6, 0, 1); h.x = h.sx + (h.tx - h.sx) * mdEase(k); h.face = -1; h.t += dt; h.vx = k < 1 ? -60 : 0; h.tur = Math.PI; });
    const tk = A.truck, kt = mdClamp((t - .6) / 3.8, 0, 1); tk.x = tk.sx + (tk.tx - tk.sx) * mdEase(kt);
    if (kt < 1 && Math.random() < dt * 14) smoke.push({ x: tk.x + 40, y: tk.y + 12, vx: 20, vy: -8, life: 0, max: .7, size: 6 }); A.tanks.forEach(h => { if (h.vx && Math.random() < dt * 14) smoke.push({ x: h.x + 28, y: h.y + 14, vx: 24, vy: -6, life: 0, max: .8, size: 8 }); });
    if (t > 4.5 && A.nSold < 7 && t > 4.5 + A.nSold * .28) { const s = mdSoldierSpawn(tk.x + 36, tk.y + 6 + (A.nSold % 2 ? 10 : -4)); s.sx = s.x; s.sy = s.y; s.tx = tk.x - 20 + (A.nSold % 4) * 22 - 40, s.ty = tk.y + (A.nSold % 2 ? 40 : -34); s.born = t; A.sold.push(s); A.nSold++; burst(s.x, s.y, 4, [120, 140, 90]); }
    for (const s of A.sold) { const k = mdClamp((t - s.born) / .7, 0, 1); s.x = s.sx + (s.tx - s.sx) * mdEase(k); s.y = s.sy + (s.ty - s.sy) * mdEase(k); s.t += dt; s.vx = k < 1 ? -60 : 0; s.face = -1; }
    A.drones.forEach((h, i) => { const k = mdClamp((t - .4 - i * .5) / 2.4, 0, 1); h.x = h.sx + (h.tx - h.sx) * mdEase(k); h.y = h.sy + (h.ty - h.sy) * mdEase(k); h.t += dt; });
    shake = Math.max(shake, t < 4 ? .16 : 0);
    if (t > 7.4) { cine = null; R.ph = 1; A.done = true; shake = .3; for (const h of A.tanks) { h.ws = 'walk'; h.cd = 2; } for (const h of A.drones) h.cd = 1.2; for (const s of A.sold) s.cd = .6 + Math.random(); }
  }
  registerMap({ id: 'modern', name: 'La era moderna', label: 'La era moderna', ico: '🏙️', boss: 'La respuesta de la humanidad', region: 'Tierras de leyenda', level: 94, xp: 3000, wave: 58,
    grid: () => MODERN, paint: m => drawModernTiles(m), fights: [], citizens: 0, start: { x: 4, y: 12.5 }, testStart: { x: 4, y: 12.5 }, greeting: 'La era moderna', bg: '#26282e', light: () => 'rgba(255,170,90,0.06)', hideDragon: true, wide: () => true,
    onEnter: () => mdEnter(), update: dt => mdUpdate(dt), drawGround: time => mdGround(time), drawWorld: time => mdWorld(time), drawHud: top => mdHud(top), theme: { bar: 2, play: (n, t) => mdBar(n, t) } });
