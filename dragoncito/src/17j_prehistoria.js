  // ===== Prehistoria: a jungle valley under a volcano, three kinds of dinosaurs on the way, and the Tyrannosaurus Rex that waits in its bone-strewn clearing =====
  // Raptors (fast, lunge, in packs), Triceratops (slow tanks that charge) and Dilophosaurs (they keep their distance and spit venom). The Rex enters by killing a giant Triceratops and roaring.
  const DN_ARENA = 80 * 32; // x where the clearing of the Rex begins
  function buildPrehistoria() {
    const C = 100, R = 15, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill(y <= 4 || y >= 13 ? '#' : '.'));
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (const [x, y] of [[8, 6], [9, 6], [15, 11], [19, 7], [24, 10], [28, 6], [33, 11], [37, 7], [42, 9], [46, 6], [47, 11], [51, 8], [53, 6], [54, 12], [58, 9], [61, 6], [64, 11], [68, 7], [71, 10], [74, 6], [76, 12]]) g[y][x] = 'O'; // boulders
    for (const [x, y] of [[11, 5], [17, 12], [22, 5], [30, 12], [35, 5], [40, 12], [48, 5], [50, 12], [56, 5], [63, 12], [67, 5], [72, 12], [75, 5], [82, 5], [90, 5], [60, 12], [69, 12]]) g[y][x] = 'T'; // giant ferns and trunks
    return g.map(r => r.join(''));
  }
  const PREHISTORIA = buildPrehistoria();
  function dnFern(m, x, y, s, a0, col) {
    m.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const a = a0 + (k - 3) * .5, L = 17 * s;
      m.strokeStyle = '#0d2a12'; m.lineWidth = 4.2 * s; m.beginPath(); m.moveTo(x, y); m.quadraticCurveTo(x + Math.cos(a) * L * .6, y + Math.sin(a) * L * .6 - 5 * s, x + Math.cos(a) * L, y + Math.sin(a) * L + 4 * s); m.stroke();
      m.strokeStyle = col[k % 2]; m.lineWidth = 2.6 * s; m.stroke();
    }
  }
  function dnCrown(m, cx, cy, R, seed) {
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05 + seed, rr = R * .55, bx = cx + Math.cos(a) * rr, by = cy + Math.sin(a) * rr * .8, q = hash(seed * 7 + k, 13);
      m.fillStyle = '#0a2410'; m.beginPath(); m.arc(bx, by, R * .6 + 1.6, 0, 6.3); m.fill();
      m.fillStyle = `rgb(${24 + q * 24 | 0},${88 + q * 50 | 0},${34 + q * 24 | 0})`; m.beginPath(); m.arc(bx, by, R * .6, 0, 6.3); m.fill();
      m.fillStyle = 'rgba(210,255,170,.13)'; m.beginPath(); m.arc(bx - R * .15, by - R * .18, R * .28, 0, 6.3); m.fill();
    }
    m.fillStyle = '#2e8a3a'; m.beginPath(); m.arc(cx, cy - 2, R * .5, 0, 6.3); m.fill(); m.fillStyle = 'rgba(210,255,170,.2)'; m.beginPath(); m.arc(cx - R * .12, cy - R * .22, R * .26, 0, 6.3); m.fill();
  }
  function drawPrehistoriaTiles(m) {
    const T = TILE, X0 = 78 * T, WA = (COLS - 78) * T, pathY = x => 8.6 + Math.sin(x * .33) * 1.3 + Math.sin(x * .9) * .3;
    const W0 = COLS * T, AX = y => 80 * T + Math.sin(y * 1.7) * 12 + Math.sin(y * .6) * 18;
    m.fillStyle = '#2f7a36'; m.fillRect(0, 0, W0, ROWS * T);
    // the jungle floor: soft blotches of light and shade instead of tiles
    for (let k = 0; k < 1500; k++) { const x = hash(k, 31) * 80 * T, y = (4.6 + hash(k, 32) * 9) * T, q = hash(k, 33), rr = 18 + hash(k, 34) * 46; m.fillStyle = q < .5 ? `rgba(18,70,28,${.1 + q * .14})` : `rgba(120,190,70,${.05 + q * .1})`; m.beginPath(); m.ellipse(x, y, rr, rr * (.4 + hash(k, 35) * .3), hash(k, 36) * 3, 0, 6.3); m.fill(); }
    for (let k = 0; k < 2600; k++) { const x = hash(k, 41) * 80 * T, y = (4.8 + hash(k, 42) * 8.6) * T, q = hash(k, 43); m.strokeStyle = q < .5 ? '#1c5a26' : '#58b04a'; m.lineWidth = 1.6; m.lineCap = 'round'; for (let b = -1; b <= 1; b++) { m.beginPath(); m.moveTo(x + b * 3, y); m.lineTo(x + b * 4.5, y - 5 - q * 5); m.stroke(); } }
    // the muddy trail: a curved dirt road with ruts, pebbles and puddles
    const road = (w, col) => { m.strokeStyle = col; m.lineWidth = w; m.lineCap = 'round'; m.lineJoin = 'round'; m.beginPath(); for (let x = 0; x <= 82; x += .5) { const px = x * T, py = pathY(x) * T; x ? m.lineTo(px, py) : m.moveTo(px, py); } m.stroke(); };
    road(2.9 * T, 'rgba(40,70,28,.55)'); road(2.5 * T, '#6a4a28'); road(2.2 * T, '#8c6a3c');
    for (let k = 0; k < 900; k++) { const x = hash(k, 51) * 81 * T, y = pathY(x / T) * T + (hash(k, 52) - .5) * 2 * T, q = hash(k, 53); m.fillStyle = q < .5 ? 'rgba(60,36,16,.22)' : 'rgba(200,160,100,.14)'; m.beginPath(); m.ellipse(x, y, 8 + q * 16, 3 + q * 5, 0, 0, 6.3); m.fill(); }
    for (let k = 0; k < 360; k++) { const x = hash(k, 55) * 81 * T, y = pathY(x / T) * T + (hash(k, 56) - .5) * 1.8 * T; m.fillStyle = '#a89878'; m.beginPath(); m.ellipse(x, y, 2.6, 1.8, 0, 0, 6.3); m.fill(); }
    for (const sd of [-.55, .55]) { m.strokeStyle = 'rgba(50,30,14,.3)'; m.lineWidth = 3; m.beginPath(); for (let x = 0; x <= 80; x += .5) { const px = x * T, py = (pathY(x) + sd) * T; x ? m.lineTo(px, py) : m.moveTo(px, py); } m.stroke(); }
    // the clearing of the Rex: scorched earth with a ragged edge
    m.fillStyle = '#7a5a3a'; m.beginPath(); m.moveTo(AX(0), 0); for (let y = 0; y <= ROWS; y += .25) m.lineTo(AX(y), y * T); m.lineTo(W0, ROWS * T); m.lineTo(W0, 0); m.closePath(); m.fill();
    m.strokeStyle = 'rgba(30,60,24,.5)'; m.lineWidth = 6; m.beginPath(); for (let y = 0; y <= ROWS; y += .25) y ? m.lineTo(AX(y), y * T) : m.moveTo(AX(y), 0); m.stroke();
    for (let k = 0; k < 700; k++) { const x = 79 * T + hash(k, 61) * 22 * T, y = (4.6 + hash(k, 62) * 9) * T, q = hash(k, 63); m.fillStyle = q < .5 ? `rgba(40,22,12,${.1 + q * .2})` : `rgba(210,170,110,${.05 + q * .12})`; m.beginPath(); m.ellipse(x, y, 14 + q * 40, 5 + q * 16, hash(k, 64) * 3, 0, 6.3); m.fill(); }
    for (let k = 0; k < 220; k++) { const x = 80.5 * T + hash(k, 65) * 20 * T, y = (5 + hash(k, 66) * 8) * T; m.fillStyle = '#9a8468'; m.beginPath(); m.ellipse(x, y, 2.4, 1.7, 0, 0, 6.3); m.fill(); }
    // the sky, the volcano and the lava behind the clearing of the Rex
    {
      const h = 5 * T, sk = m.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#2a1230'); sk.addColorStop(.5, '#b03e3a'); sk.addColorStop(1, '#f2a04a'); m.fillStyle = sk; m.fillRect(X0, 0, WA, h);
      for (let k = 0; k < 40; k++) { m.fillStyle = `rgba(255,255,255,${.25 + hash(k, 3) * .45})`; m.fillRect(X0 + hash(k, 9) * WA, hash(k, 5) * 2.2 * T, 1.6, 1.6); }
      const vx = 90 * T;
      m.fillStyle = '#241420'; m.beginPath(); m.moveTo(vx - 340, h); m.lineTo(vx - 70, 1.3 * T); m.lineTo(vx - 36, 1.05 * T); m.lineTo(vx + 36, 1.05 * T); m.lineTo(vx + 80, 1.4 * T); m.lineTo(vx + 340, h); m.closePath(); m.fill();
      m.fillStyle = '#3e2634'; m.beginPath(); m.moveTo(vx - 340, h); m.lineTo(vx - 70, 1.3 * T); m.lineTo(vx - 36, 1.05 * T); m.lineTo(vx - 90, 3 * T); m.lineTo(vx - 170, h); m.closePath(); m.fill();
      const lg = m.createRadialGradient(vx, 1.05 * T, 4, vx, 1.05 * T, 170); lg.addColorStop(0, 'rgba(255,230,120,.95)'); lg.addColorStop(.3, 'rgba(255,110,30,.6)'); lg.addColorStop(1, 'rgba(255,60,20,0)'); m.fillStyle = lg; m.fillRect(vx - 180, 0, 360, 3.4 * T);
      for (const o of [-30, 10, 44, -62]) { m.strokeStyle = '#7a1a08'; m.lineWidth = 6; m.beginPath(); m.moveTo(vx + o * .3, 1.2 * T); m.quadraticCurveTo(vx + o, 2.6 * T, vx + o * 2.3, 4.9 * T); m.stroke(); m.strokeStyle = '#ff8a2a'; m.lineWidth = 3; m.stroke(); m.strokeStyle = '#ffe070'; m.lineWidth = 1; m.stroke(); }
      for (let k = 0; k < 8; k++) { m.fillStyle = `rgba(70,50,60,${.55 - k * .05})`; m.beginPath(); m.arc(vx + 24 + k * 16 + Math.sin(k * 1.7) * 10, .8 * T - k * 14, 22 + k * 6, 0, 6.3); m.fill(); }
      for (let k = 0; k < 46; k++) { const s = hash(k, 5), x = X0 + k * (WA / 45); m.fillStyle = '#0c2410'; m.beginPath(); m.arc(x, h - 2 + s * 6, 16 + s * 10, 0, 6.3); m.fill(); }
    }
    // the dense jungle crowns that close the map
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      if (MAP[y][x] !== '#') continue; if (x >= 78 && y <= 4 && x < COLS - 1) continue;
      const px = x * T, py = y * T; m.fillStyle = '#0a2410'; m.fillRect(px, py, T, T);
      dnCrown(m, px + 10 + hash(x, y + 3) * 12, py + 12 + hash(x + 5, y) * 8, 17 + hash(x * 3, y) * 5, x * 13 + y);
      if (hash(x, y) > .5) dnCrown(m, px + 22, py + 22, 15, x + y * 7);
    }
    // vines hanging over the edge of the canopy
    for (let x = 1; x < COLS - 1; x++) {
      if (hash(x, 77) < .35 || (x >= 78 && x < COLS - 1)) continue; const vy = 5 * T, L = 18 + hash(x, 3) * 30, vx = x * T + hash(x, 8) * 28;
      m.strokeStyle = '#0a2410'; m.lineWidth = 4; m.beginPath(); m.moveTo(vx, vy - 4); m.quadraticCurveTo(vx + 5, vy + L * .5, vx - 2, vy + L); m.stroke(); m.strokeStyle = '#3a8a3a'; m.lineWidth = 2; m.stroke();
      m.fillStyle = '#4aa84a'; m.beginPath(); m.ellipse(vx - 2, vy + L, 3, 5, 0, 0, 6.3); m.fill();
    }
    // the ground details: ferns, footprints, puddles
    for (let x = 1; x < 79; x++) {
      const r = hash(x, 21), r2 = hash(x, 22), yy = pathY(x);
      if (r > .55) dnFern(m, x * T + 16, (r2 > .5 ? 5.9 : 12.6) * T, .9 + r2 * .5, -Math.PI / 2, ['#2f8a3a', '#46b04a']);
      if (hash(x, 23) > .78) { const fx = x * T + 12, fy = yy * T + (hash(x, 24) - .5) * 30; m.strokeStyle = 'rgba(40,22,10,.55)'; m.lineWidth = 2; m.lineCap = 'round'; for (const a of [-.5, 0, .5]) { m.beginPath(); m.moveTo(fx, fy); m.lineTo(fx + 9 * Math.cos(a - 1.2), fy + 9 * Math.sin(a - 1.2)); m.stroke(); } m.beginPath(); m.ellipse(fx, fy + 1, 4, 3, 0, 0, 6.3); m.stroke(); }
      if (hash(x, 25) > .88) { const fx = x * T + 16, fy = (yy + 1.8) * T; m.fillStyle = '#12301c'; m.beginPath(); m.ellipse(fx, fy, 24, 9, 0, 0, 6.3); m.fill(); m.fillStyle = '#2f6a7a'; m.beginPath(); m.ellipse(fx, fy - 1, 21, 7, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.28)'; m.beginPath(); m.ellipse(fx - 6, fy - 3, 7, 1.8, 0, 0, 6.3); m.fill(); }
    }
    // the solid things: boulders and the great prehistoric trees
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const ch = MAP[y][x], px = x * T, py = y * T, r = hash(x, y);
      if (ch === 'O') {
        m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 28, 19, 6, 0, 0, 6.3); m.fill();
        m.fillStyle = '#7a7466'; m.strokeStyle = '#1e1a14'; m.lineWidth = 2; m.beginPath(); m.moveTo(px + 1, py + 28); m.quadraticCurveTo(px - 2, py + 8, px + 13, py + 3); m.quadraticCurveTo(px + 32, py + 5, px + 31, py + 28); m.closePath(); m.fill(); m.stroke();
        m.fillStyle = 'rgba(255,255,255,.18)'; m.beginPath(); m.ellipse(px + 12, py + 11, 7, 3, -.4, 0, 6.3); m.fill(); m.fillStyle = 'rgba(0,0,0,.2)'; m.beginPath(); m.ellipse(px + 22, py + 22, 8, 5, 0, 0, 6.3); m.fill();
        m.fillStyle = '#4a9a3a'; m.beginPath(); m.ellipse(px + 8, py + 24, 6, 2.6, 0, 0, 6.3); m.ellipse(px + 24, py + 7, 4, 2, 0, 0, 6.3); m.fill();
      } else if (ch === 'T') {
        m.fillStyle = 'rgba(0,0,0,.32)'; m.beginPath(); m.ellipse(px + 16, py + 29, 20, 6, 0, 0, 6.3); m.fill();
        m.lineCap = 'round'; m.strokeStyle = '#1a1208'; m.lineWidth = 11; m.beginPath(); m.moveTo(px + 16, py + 29); m.quadraticCurveTo(px + 20, py - 10, px + 16, py - 40); m.stroke(); m.strokeStyle = '#6a4e2c'; m.lineWidth = 8; m.stroke();
        m.strokeStyle = 'rgba(30,18,6,.6)'; m.lineWidth = 1.6; for (let k = 0; k < 6; k++) { m.beginPath(); m.moveTo(px + 11, py + 24 - k * 11); m.lineTo(px + 21, py + 21 - k * 11); m.stroke(); }
        dnFern(m, px + 16, py - 40, 2.2, -Math.PI / 2, ['#2a7a34', '#44a84a']); dnFern(m, px + 16, py - 40, 1.6, -Math.PI / 2 + .25, ['#368a3a', '#58bb54']);
      }
    }
    // the clearing of the Rex: fissures with lava, bones and scorched ground
    for (const [bx, by, ln] of [[82, 6.2, 5], [86, 11.6, 6], [94, 7, 4], [96.5, 11, 5], [89, 12.2, 4]]) {
      let cx = bx * T, cy = by * T; m.lineCap = 'round'; m.lineJoin = 'round';
      const pts = [[cx, cy]]; for (let k = 0; k < ln; k++) { cx += (hash(bx + k, 5) - .35) * 34; cy += (hash(by + k, 6) - .5) * 26; pts.push([cx, cy]); }
      for (const [col, w] of [['#1a0a06', 6], ['#8a2a0a', 3.6], ['#ff9a30', 1.6]]) { m.strokeStyle = col; m.lineWidth = w; m.beginPath(); pts.forEach(([a, b], i) => i ? m.lineTo(a, b) : m.moveTo(a, b)); m.stroke(); }
    }
    for (const [bx, by] of [[84.4, 6.7], [91.8, 10.9], [81.5, 11.4], [96, 6.3]]) {
      const x = bx * T, y = by * T; m.lineCap = 'round';
      m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(x + 8, y + 6, 46, 11, 0, 0, 6.3); m.fill();
      m.strokeStyle = '#1a140c'; m.lineWidth = 6; for (let k = -3; k <= 3; k++) { m.beginPath(); m.moveTo(x + k * 7, y + 2); m.quadraticCurveTo(x + k * 8, y - 26 + Math.abs(k) * 3, x + k * 6, y - 5); m.stroke(); }
      m.strokeStyle = '#ece2c4'; m.lineWidth = 3; for (let k = -3; k <= 3; k++) { m.beginPath(); m.moveTo(x + k * 7, y + 2); m.quadraticCurveTo(x + k * 8, y - 26 + Math.abs(k) * 3, x + k * 6, y - 5); m.stroke(); }
      m.fillStyle = '#ece2c4'; m.strokeStyle = '#1a140c'; m.lineWidth = 1.4; m.beginPath(); m.ellipse(x + 38, y - 2, 10, 8, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#1a1208'; m.beginPath(); m.ellipse(x + 40, y - 4, 2.6, 2.6, 0, 0, 6.3); m.fill();
    }
    for (let k = 0; k < 26; k++) { const x = (81 + hash(k, 61) * 18) * T, y = (5.5 + hash(k, 62) * 7) * T; m.fillStyle = 'rgba(20,12,8,.35)'; m.beginPath(); m.ellipse(x, y, 10 + hash(k, 63) * 16, 5 + hash(k, 64) * 6, 0, 0, 6.3); m.fill(); }
  }
  function dnSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl, lp) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(18, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.linearRampToValueAtTime(vol, t + (dl || 0) + Math.min(.1, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); let n = g; if (lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); n = f; } o.connect(g); n.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, f0, f1, dl, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t + (dl || 0)); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + (dl || 0) + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t + (dl || 0)); };
      if (kind === 'roar') { noise(2.8, .55, 700, 140); noise(2.8, .35, 1800, 300); tone('sawtooth', 150, 52, 2.6, .28, 0, 900); tone('sawtooth', 220, 70, 2.4, .2, .05, 900); tone('square', 74, 38, 2.6, .18, 0, 400); tone('sine', 46, 26, 2.8, .8); }
      else if (kind === 'step') { tone('sine', 70, 30, .4, .8); noise(.25, .35, 300, 100, 0, 'lowpass'); }
      else if (kind === 'bite') { noise(.2, .5, 2200, 500); tone('sine', 110, 40, .3, .7); }
      else if (kind === 'screech') { tone('sawtooth', 1500, 2600, .18, .1); tone('sawtooth', 2400, 1200, .22, .08, .12); }
      else if (kind === 'spit') { noise(.2, .2, 3000, 800); tone('sine', 600, 220, .2, .1); }
      else if (kind === 'snort') { noise(.5, .35, 500, 200, 0, 'lowpass'); tone('sine', 80, 50, .4, .4); }
      else if (kind === 'thud') { tone('sine', 60, 24, .8, .9); noise(.5, .45, 250, 80, 0, 'lowpass'); }
      else if (kind === 'warn') { tone('sine', 200, 380, .45, .08); }
    } catch (e) {}
  }
  // ---------- the three kinds of dinosaur ----------
  const DN_KIND = { raptor: { hp: .55, dmg: .8, r: 8, speed: 82 }, tricer: { hp: 2.4, dmg: 1.3, r: 13, speed: 38 }, dilo: { hp: .75, dmg: .9, r: 9, speed: 46 } };
  function dnSpawn(kind, x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], K = DN_KIND[kind]; h.maxHp = h.hp = Math.round(h.maxHp * K.hp); h.dmg = Math.max(1, h.dmg * K.dmg);
    Object.assign(h, { dino: kind, r: K.r, speed: 0, sp: K.speed, ai: dnAI, drawFn: dnDraw, ws: 'walk', wt: Math.random(), cd: 1 + Math.random() * 1.5, face: x > dragon.x ? -1 : 1 }); burst(x, y, 8, [90, 130, 60]); return h;
  }
  function dnAI(h, dt) {
    h.t += dt; h.wt += dt; h.cd -= dt; const d = dragon, dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, safe = d.dead || d.fly || d.inv > 0; h.vx = h.vy = 0; if (h.ws !== 'charge' && h.ws !== 'leap') h.face = dx < 0 ? -1 : 1;
    if (h.stun > 0) { h.stun -= dt; return; }
    if (h.dino === 'raptor') { // fast pack hunter: it circles you, crouches and leaps
      if (h.ws === 'walk') { const ang = Math.atan2(dy, dx) + (h.id % 2 ? 1 : -1) * (dist < 150 ? .7 : 0); h.vx = Math.cos(ang) * h.sp * (dist > 70 ? 1 : .4); h.vy = Math.sin(ang) * h.sp * (dist > 70 ? 1 : .4); if (dist < 110 && h.cd <= 0) { h.ws = 'crouch'; h.wt = 0; h.lx = ux; h.ly = uy; dnSnd('screech'); } }
      else if (h.ws === 'crouch') { if (h.wt > .38) { h.ws = 'leap'; h.wt = 0; h.hit = false; } }
      else if (h.ws === 'leap') { h.vx = h.lx * 300; h.vy = h.ly * 300; if (!h.hit && !safe && dist < 22) { h.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg }); nudge(d, ux, uy, 200, .12); } if (h.wt > .3) { h.ws = 'walk'; h.cd = 1.5 + Math.random(); } }
    } else if (h.dino === 'tricer') { // slow tank: it paws the ground, then charges in a straight line
      if (h.ws === 'walk') { if (dist > 36) { h.vx = ux * h.sp; h.vy = uy * h.sp; } else if (h.cd <= 0) { h.ws = 'gore'; h.wt = 0; } if (dist < 280 && dist > 90 && h.cd <= 0) { h.ws = 'paw'; h.wt = 0; h.lx = ux; h.ly = uy; dnSnd('snort'); } }
      else if (h.ws === 'paw') { h.lx = ux; h.ly = uy; if (h.wt > .9) { h.ws = 'charge'; h.wt = 0; h.hit = false; h.face = h.lx < 0 ? -1 : 1; } if (Math.random() < .5) smoke.push({ x: h.x + h.face * 16, y: h.y + 8, vx: -h.face * 30, vy: -10, life: 0, max: .5, size: 4 }); }
      else if (h.ws === 'charge') { h.vx = h.lx * 250; h.vy = h.ly * 250; if (!h.hit && !safe && dist < 30) { h.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.4 }); nudge(d, h.lx, h.ly, 340, .2); shake = Math.max(shake, .4); } if (h.wt > .75) { h.ws = 'tired'; h.wt = 0; h.stun = 1; h.cd = 2.5; } }
      else if (h.ws === 'tired') h.ws = 'walk';
      else if (h.ws === 'gore') { if (h.wt > .4 && !h.hit) { h.hit = true; if (!safe && dist < 46) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .9 }); nudge(d, ux, uy, 220, .14); } } if (h.wt > .8) { h.ws = 'walk'; h.hit = false; h.cd = 1.2; } }
    } else { // the dilophosaur keeps its distance and spits venom
      if (h.ws === 'walk') { if (dist < 150) { h.vx = -ux * h.sp; h.vy = -uy * h.sp; } else if (dist > 230) { h.vx = ux * h.sp; h.vy = uy * h.sp; } else { h.vx = -uy * h.sp * .4 * (h.id % 2 ? 1 : -1); h.vy = ux * h.sp * .4 * (h.id % 2 ? 1 : -1); } if (h.cd <= 0 && dist < 330) { h.ws = 'spit'; h.wt = 0; h.f = 0; } }
      else if (h.ws === 'spit') { if (h.wt > .55 && !h.f) { h.f = 1; dnSnd('spit'); const a = Math.atan2(d.y - 10 - (h.y - 10), d.x - h.x); arrows.push({ x: h.x + h.face * 12, y: h.y - 10, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190, life: 0, dmg: h.dmg, ball: true }); } if (h.wt > .9) { h.ws = 'walk'; h.cd = 2 + Math.random(); } }
    }
    moveBody(h, dt, h.r);
  }
  function dnLegs(t, k, amp) { return Math.sin(t * k) * amp; }
  function dnDraw(h) {
    const dead = h.state === 'dead', t = h.t || 0, f = h.face || 1, mv = Math.hypot(h.vx, h.vy) > 6, K = h.dino; ctx.save(); ctx.translate(h.x, h.y); if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2); ctx.rotate(.5 * f); ctx.translate(0, 4); } ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, K === 'tricer' ? 22 : 14, 4, 0, 0, 6.3); ctx.fill();
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; DN_OUT = K === 'raptor' ? '#2f7a2a' : K === 'tricer' ? '#8a6428' : '#23788a'; ctx.strokeStyle = DN_OUT; ctx.lineWidth = 1.2;
    if (K === 'raptor') dnRaptor(t, mv, h.ws, h.wt); else if (K === 'tricer') dnTricer(t, mv, h.ws, h.wt, 1, 0); else dnDilo(t, mv, h.ws, h.wt);
    ctx.restore(); if (!dead) { const w = K === 'tricer' ? 34 : 22, k = Math.max(0, h.hp / h.maxHp), by = h.y - (K === 'tricer' ? 36 : 26); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * k, 2); if (h.ws === 'crouch' || h.ws === 'paw' || h.ws === 'spit') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 2); } }
  }
  let DN_OUT = '#2f7a2a';
  function dnRaptor(t, mv, ws, wt) {
    const cr = ws === 'crouch' ? 3 : 0, leap = ws === 'leap' ? -4 : 0, sw = mv ? Math.sin(t * 16) : 0; ctx.translate(0, cr + leap); if (ws === 'leap') ctx.rotate(-.35);
    ctx.fillStyle = '#6cc24a'; ctx.beginPath(); ctx.moveTo(-8, -6); ctx.quadraticCurveTo(-20, -9 + Math.sin(t * 6) * 2, -27, -4 + Math.sin(t * 6) * 3); ctx.quadraticCurveTo(-19, -3, -8, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); // the stiff tail
    for (const [lx, ph] of [[-2, 0], [3, Math.PI]]) { ctx.strokeStyle = '#3f9a34'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, -3); ctx.lineTo(lx + 3 + sw * 3 * Math.sin(ph + 1), 3); ctx.lineTo(lx + 1 + sw * 4 * Math.cos(ph), 8); ctx.stroke(); ctx.strokeStyle = DN_OUT; ctx.lineWidth = 1.2; ctx.fillStyle = '#e8e0c0'; ctx.beginPath(); ctx.moveTo(lx + 1 + sw * 4 * Math.cos(ph), 8); ctx.lineTo(lx + 5 + sw * 4 * Math.cos(ph), 7); ctx.lineTo(lx + 2, 5); ctx.fill(); } // legs with the sickle claw
    ctx.fillStyle = '#7ad455'; ctx.beginPath(); ctx.ellipse(0, -6, 10, 5.4, -.1, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f5d48a'; ctx.beginPath(); ctx.ellipse(1, -3.6, 7, 2.4, 0, 0, 3.14); ctx.fill(); ctx.fillStyle = '#ee6a3c'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-6 + k * 4, -10); ctx.lineTo(-4.4 + k * 4, -13.6); ctx.lineTo(-2.6 + k * 4, -10); ctx.fill(); } // back stripes in red
    ctx.fillStyle = '#7ad455'; ctx.beginPath(); ctx.moveTo(6, -8); ctx.quadraticCurveTo(11, -14, 13, -15); ctx.lineTo(16, -12); ctx.quadraticCurveTo(10, -8, 8, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(16, -14, 6, 3.4, .1, 0, 6.3); ctx.fill(); ctx.stroke(); // neck and head
    ctx.fillStyle = '#ffd030'; ctx.beginPath(); ctx.arc(15, -15, 1.7, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1a1a10'; ctx.fillRect(15.3, -16.4, .9, 2.6); ctx.fillStyle = '#fff'; const j = ws === 'leap' ? 2.4 : 0; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(14 + k * 2.3, -12.4 + j); ctx.lineTo(15 + k * 2.3, -10.2 + j); ctx.lineTo(16 + k * 2.3, -12.4 + j); ctx.fill(); } // eye and teeth
    ctx.strokeStyle = '#3f9a34'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(7, -5); ctx.lineTo(11, -2); ctx.moveTo(8, -4); ctx.lineTo(12, -4); ctx.stroke(); // small arms
  }
  function dnSpino(t, V) { // the Spinosaurus, facing right, standing on (0, 0)
    const jaw = V.jaw || 0, nk = V.neck || 0, tw = V.tw || 0, st = V.st, run = st === 'charge' ? Math.sin((V.step || 0)) * 4 : st === 'stand' ? Math.sin(t * 1.3) * .6 : 0, dead = st === 'down' || st === 'dead';
    const O = '#1e4a50', BODY = '#4aa0a4', BODY2 = '#68c0b8', BEL = '#f2dc9a', SAIL = '#e86a3a', SAIL2 = '#ffb060';
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = O; ctx.lineWidth = 1.4;
    // the tail with its fin
    ctx.fillStyle = BODY; ctx.beginPath(); ctx.moveTo(-14, -26); ctx.quadraticCurveTo(-36, -26 + tw * 4, -62, -14 + tw * 8 + Math.sin(t * 2) * 1.5); ctx.quadraticCurveTo(-36, -9, -12, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = SAIL; ctx.beginPath(); ctx.moveTo(-26, -26); ctx.quadraticCurveTo(-42, -38 + tw * 3, -60, -19 + tw * 8); ctx.lineTo(-48, -17 + tw * 6); ctx.quadraticCurveTo(-36, -22, -26, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    // far leg
    ctx.fillStyle = '#3a8890'; ctx.beginPath(); ctx.moveTo(-8 + run, -20); ctx.quadraticCurveTo(-16 + run, -8, -6 - run, 3); ctx.lineTo(6 - run, 3); ctx.quadraticCurveTo(6, -10, 2, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
    // the great sail: long spines joined by a membrane
    const sp = []; for (let k = 0; k < 8; k++) { const x = -18 + k * 4.6, hh = 12 + Math.sin(k / 7 * Math.PI) * 24; sp.push([x, -33 + Math.abs(k - 3.5) * .4, x + 1 - k * .3, -33 - hh]); }
    ctx.fillStyle = SAIL; ctx.beginPath(); ctx.moveTo(sp[0][0], sp[0][1]); for (const s of sp) ctx.lineTo(s[2], s[3]); ctx.lineTo(sp[7][0], sp[7][1]); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = SAIL2; ctx.beginPath(); ctx.moveTo(sp[0][0] + 1, sp[0][1]); for (const s of sp) ctx.lineTo(s[2], s[3] + 10); ctx.lineTo(sp[7][0] - 1, sp[7][1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#a03a1a'; ctx.lineWidth = 1.6; for (const s of sp) { ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); ctx.stroke(); } ctx.strokeStyle = O; ctx.lineWidth = 1.4;
    // the torso
    ctx.fillStyle = BODY; ctx.beginPath(); ctx.moveTo(-20, -28); ctx.quadraticCurveTo(-26, -12, -8, -8); ctx.quadraticCurveTo(12, -6, 20, -18); ctx.quadraticCurveTo(24, -36, 8, -38); ctx.quadraticCurveTo(-12, -40, -20, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BEL; ctx.beginPath(); ctx.moveTo(-10, -10); ctx.quadraticCurveTo(8, -7, 19, -18); ctx.quadraticCurveTo(10, -14, -2, -15); ctx.quadraticCurveTo(-10, -14, -10, -10); ctx.fill();
    ctx.fillStyle = BODY2; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(-14 + k * 5, -30 + (k % 2) * 4, 2.6, 1.6, .3, 0, 6.3); ctx.fill(); }
    // near leg
    ctx.fillStyle = BODY; ctx.beginPath(); ctx.moveTo(-12 - run, -24); ctx.quadraticCurveTo(-20, -10, -12 - run, -2); ctx.lineTo(-10 - run, 3); ctx.lineTo(8 - run, 3); ctx.quadraticCurveTo(14, -10, 10, -26); ctx.quadraticCurveTo(-2, -32, -12 - run, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BODY2; ctx.beginPath(); ctx.ellipse(-3 - run, -17, 7, 9, -.1, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#e8dcc0'; for (let k = 0; k < 3; k++) { const x = 6 - run + k * 2.8; ctx.beginPath(); ctx.moveTo(x, 3); ctx.quadraticCurveTo(x + 4, 5, x + 4.4, 8); ctx.lineTo(x + 1.6, 5.4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // the strong arms with big claws
    ctx.strokeStyle = O; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(14, -26); ctx.lineTo(23, -20 + (st === 'bitten' ? -6 : 0)); ctx.lineTo(30, -23); ctx.stroke(); ctx.strokeStyle = BODY2; ctx.lineWidth = 3.2; ctx.stroke(); ctx.fillStyle = '#f0e6c8'; ctx.lineWidth = 1; ctx.strokeStyle = O; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(29, -24 + k * 2); ctx.lineTo(37, -21 + k * 3); ctx.lineTo(30, -21 + k * 2); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // neck and the long crocodile-like head
    ctx.save(); ctx.translate(15, -32); ctx.rotate(nk - (dead ? .25 : 0)); ctx.fillStyle = BODY; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-8, 6); ctx.quadraticCurveTo(-2, -8, 12, -10); ctx.lineTo(16, -2); ctx.quadraticCurveTo(8, 2, 6, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.translate(12, -8);
    ctx.save(); ctx.translate(2, 4); ctx.rotate(jaw * .6); ctx.fillStyle = BODY; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(36, 0); ctx.quadraticCurveTo(40, 3, 36, 5); ctx.lineTo(2, 6); ctx.quadraticCurveTo(-3, 4, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f6efd4'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(4 + k * 3.6, 0); ctx.lineTo(5.4 + k * 3.6, -3.8); ctx.lineTo(6.8 + k * 3.6, 0); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#7a1a2a'; ctx.beginPath(); ctx.moveTo(2, 3); ctx.lineTo(38, 3); ctx.lineTo(34, 3 + jaw * 7); ctx.lineTo(4, 3 + jaw * 7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = BODY; ctx.beginPath(); ctx.moveTo(-6, 6); ctx.quadraticCurveTo(-8, -5, 4, -7); ctx.quadraticCurveTo(22, -8, 40, -2); ctx.quadraticCurveTo(46, 0, 42, 4); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BEL; ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(41, 4); ctx.quadraticCurveTo(44, 1, 41, -1); ctx.quadraticCurveTo(20, 2, 0, 2); ctx.fill();
    ctx.fillStyle = '#f6efd4'; for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.moveTo(3 + k * 4, 5); ctx.lineTo(4.6 + k * 4, 9 + jaw * 1.6); ctx.lineTo(6.2 + k * 4, 5); ctx.fill(); }
    ctx.fillStyle = SAIL; ctx.beginPath(); ctx.moveTo(2, -6); ctx.quadraticCurveTo(6, -14, 12, -7); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = dead ? '#cfd6c0' : '#ffd030'; ctx.beginPath(); ctx.ellipse(8, -2, 2.6, 2.2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); if (!dead) { ctx.fillStyle = '#1a1a10'; ctx.fillRect(8, -3.6, 1.2, 3.4); } else { ctx.strokeStyle = O; ctx.beginPath(); ctx.moveTo(6.4, -3); ctx.lineTo(9.6, -.6); ctx.moveTo(9.6, -3); ctx.lineTo(6.4, -.6); ctx.stroke(); }
    ctx.fillStyle = O; ctx.beginPath(); ctx.arc(41, 0, 1, 0, 6.3); ctx.fill(); ctx.restore(); ctx.restore();
  }
  function dnTricer(t, mv, ws, wt, sc, pose) {
    const sw = mv ? Math.sin(t * 8) : 0, low = ws === 'paw' ? Math.sin(t * 30) * 1 : 0, ch = ws === 'charge' ? 1 : 0; ctx.scale(sc, sc); ctx.rotate(pose); ctx.translate(0, low);
    ctx.fillStyle = '#b89050'; ctx.beginPath(); ctx.moveTo(-17, -10); ctx.quadraticCurveTo(-30, -9, -33, -2); ctx.quadraticCurveTo(-24, -4, -16, -4); ctx.closePath(); ctx.fill(); ctx.stroke(); // short tail
    for (const [lx, ph] of [[-12, 0], [-7, 1.6], [8, 3.2], [13, 4.8]]) { ctx.fillStyle = ph < 2 ? '#a08044' : '#c9a45a'; ctx.beginPath(); ctx.roundRect(lx - 3, -4, 6.5, 12 + sw * Math.sin(ph) * 2, 2.4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a6a34'; ctx.fillRect(lx - 3, 7 + sw * Math.sin(ph) * 2, 6.5, 2); } // four thick legs
    ctx.fillStyle = '#d4b06a'; ctx.beginPath(); ctx.ellipse(0, -11, 19, 11, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f5d48a'; ctx.beginPath(); ctx.ellipse(1, -6, 14, 4.4, 0, 0, 3.14); ctx.fill(); ctx.fillStyle = 'rgba(60,44,24,.4)'; for (let k = 0; k < 4; k++) ctx.fillRect(-10 + k * 6, -19, 3, 6);
    ctx.save(); ctx.translate(18 + ch * 2, -12 + ch * 4); ctx.fillStyle = '#ee7a4a'; ctx.beginPath(); ctx.ellipse(-3, -2, 11, 12, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8d8a8'; for (let k = 0; k < 7; k++) { const a = -2.2 + k * .55; ctx.beginPath(); ctx.arc(-3 + Math.cos(a) * 10.4, -2 + Math.sin(a) * 11.4, 1.4, 0, 6.3); ctx.fill(); } // the frill with its studs
    ctx.fillStyle = '#d4b06a'; ctx.beginPath(); ctx.ellipse(6, 0, 10, 6.6, .1, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f8e2a8'; ctx.beginPath(); ctx.moveTo(13, 1); ctx.quadraticCurveTo(18, 2, 17, 5); ctx.quadraticCurveTo(12, 6, 9, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f0e8c8'; ctx.beginPath(); ctx.moveTo(4, -4); ctx.lineTo(15, -15 + ch * 3); ctx.lineTo(9, -3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(9, -17 + ch * 3); ctx.lineTo(5, -3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(21, -3); ctx.lineTo(14, 3); ctx.closePath(); ctx.fill(); ctx.stroke(); // three horns
    ctx.fillStyle = '#ffd030'; ctx.beginPath(); ctx.arc(6, -2, 1.8, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1a1a10'; ctx.fillRect(6.3, -3.4, .9, 2.6); ctx.restore();
  }
  function dnDilo(t, mv, ws, wt) {
    const sw = mv ? Math.sin(t * 11) : 0, sp = ws === 'spit' ? Math.min(1, wt / .5) : 0; ctx.fillStyle = '#42b4c6'; ctx.beginPath(); ctx.moveTo(-8, -7); ctx.quadraticCurveTo(-22, -10 + Math.sin(t * 5) * 2, -30, -4); ctx.quadraticCurveTo(-20, -3, -8, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const [lx, ph] of [[-2, 0], [4, Math.PI]]) { ctx.strokeStyle = '#2a8a9c'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(lx, -3); ctx.lineTo(lx + 3 + sw * 3 * Math.sin(ph + 1), 3); ctx.lineTo(lx + 1 + sw * 3 * Math.cos(ph), 9); ctx.stroke(); } ctx.strokeStyle = DN_OUT; ctx.lineWidth = 1.2;
    ctx.fillStyle = '#52c4d4'; ctx.beginPath(); ctx.ellipse(0, -7, 11, 6, -.1, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f5e6a8'; ctx.beginPath(); ctx.ellipse(1, -4, 8, 2.6, 0, 0, 3.14); ctx.fill(); ctx.fillStyle = '#a860d0'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(-6 + k * 3.4, -12, 1.8, 2.2, 0, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = '#52c4d4'; ctx.beginPath(); ctx.moveTo(7, -9); ctx.quadraticCurveTo(12, -17, 15, -19); ctx.lineTo(18, -15); ctx.quadraticCurveTo(12, -9, 9, -3); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (sp > 0) { ctx.fillStyle = `rgba(210,70,120,${.5 + sp * .4})`; ctx.beginPath(); ctx.ellipse(12, -14, 7 + sp * 5, 8 + sp * 5, -.3, 0, 6.3); ctx.fill(); ctx.stroke(); } // the neck frill opens before it spits
    ctx.fillStyle = '#52c4d4'; ctx.beginPath(); ctx.ellipse(19, -19, 6.4, 3.2, .1, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8509a'; ctx.beginPath(); ctx.ellipse(18, -23.4, 2.6, 4.6, .3, 0, 6.3); ctx.ellipse(21, -23, 2.2, 4, .5, 0, 6.3); ctx.fill(); ctx.stroke(); // the two crests
    ctx.fillStyle = '#ffd030'; ctx.beginPath(); ctx.arc(19, -20, 1.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1a1a10'; ctx.fillRect(19.3, -21.2, .8, 2.2); if (sp > .3) { ctx.fillStyle = '#9aff40'; ctx.beginPath(); ctx.arc(26, -17, 2 + sp, 0, 6.3); ctx.fill(); }
  }
  // ---------- the map's own life: the groups on the way, the Rex, and what flies around ----------
  const DN_GROUPS = [[12, ['raptor', 'raptor', 'raptor']], [22, ['tricer', 'raptor', 'raptor']], [32, ['dilo', 'dilo', 'raptor']], [42, ['tricer', 'dilo', 'raptor', 'raptor']], [52, ['dilo', 'dilo', 'tricer']], [60, ['raptor', 'raptor', 'raptor', 'dilo']], [68, ['tricer', 'tricer', 'raptor']], [75, ['dilo', 'dilo', 'raptor', 'raptor', 'tricer']]];
  function dnEnter() { city.dn = { ph: 0, t: 0, groups: DN_GROUPS.map(([col, list]) => ({ col, list, done: false })), tele: [], waves: [], rocks: [], birds: [], vic: null, rex: null, flash: 0, fx: [] }; }
  function dnUpdate(dt) {
    const R = city.dn; if (!R) return; const d = dragon, T = TILE; R.t += dt;
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); return; }
    for (const g of R.groups) if (!g.done && d.x > (g.col - 3) * T) { g.done = true; g.list.forEach((k, i) => { let x, y, n = 0; do { x = (g.col + 3 + Math.random() * 4) * T; y = (5.6 + Math.random() * 6) * T; } while (solidAt(x, y) && ++n < 20); dnSpawn(k, x, y); }); }
    if (R.ph === 0 && d.x > DN_ARENA + 3 * T) { R.ph = 1; R.it = 0; for (const o of heroes) if (o.dino && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; } cine = { t: 0, x: 86 * T, y: 8.4 * T, len: 9999 }; }
    if (R.ph === 1) dnIntro(dt); else if (R.ph === 3) dnEnd(dt);
    for (const b of R.birds) { b.x += b.vx * dt; b.y += b.vy * dt; b.t += dt; } R.birds = R.birds.filter(b => b.t < 6);
    for (let i = R.fx.length - 1; i >= 0; i--) { R.fx[i].t += dt; if (R.fx[i].t > R.fx[i].life) R.fx.splice(i, 1); }
    R.flash = Math.max(0, R.flash - dt * 1.6); dnFx(dt);
  }
  const dnOnce = (R, k, t, at, fn) => { if (t >= at && !R[k]) { R[k] = true; fn(); } };
  function dnIntro(dt) { // a Spinosaurus challenges the Rex; the Rex bites its neck, shakes it, throws it and roars over the body
    const R = city.dn, d = dragon, T = TILE; R.it += dt; const t = R.it; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); d.face = 1;
    const V = R.vic || (R.vic = { x: 86 * T, y: 8.7 * T, rot: 0, lift: 0, jaw: 0, st: 'stand', tw: 0, neck: 0, tail: 0 }), X = R.rexI || (R.rexI = { x: 101 * T, y: 8.7 * T, jaw: 0, head: 0, lunge: 0, step: 0, sc: 2.8 });
    if (cine) { cine.x += (((t < 2.4 ? 87 : t < 6.4 ? 90.5 : 89) * T) - cine.x) * Math.min(1, dt * 1.6); cine.y += (8 * T - cine.y) * Math.min(1, dt * 2); }
    if (t < 3.4) { const k = Math.min(1, t / 3.4); X.x = 101 * T + (94.2 * T - 101 * T) * (k * (2 - k)); const ph = Math.floor(t * 1.9); X.step = t * 7; if (ph !== R.ls) { R.ls = ph; dnSnd('step'); shake = Math.max(shake, .35); smoke.push({ x: X.x - 20, y: X.y + 10, vx: 0, vy: -10, life: 0, max: .6, size: 8 }); } }
    dnOnce(R, 'i0', t, .1, () => { dnSnd('snort'); });
    if (t > 1.4 && t < 2.4) { V.jaw = Math.min(1, (t - 1.4) / .3); V.neck = -.25; }
    dnOnce(R, 'i0b', t, 1.7, () => { dnSnd('screech'); shake = Math.max(shake, .5); });
    if (t > 2.4 && t < 3.3) { V.jaw = Math.max(0, V.jaw - dt * 3); V.neck = 0; V.x += (92.2 * T - V.x) * Math.min(1, dt * 3.4); V.st = 'charge'; V.step = t * 12; }
    dnOnce(R, 'i1', t, 3.3, () => { shake = 1; dnSnd('bite'); R.flash = .5; V.st = 'bitten'; V.jaw = 1; });
    if (t > 3.3 && t < 4.9) { X.lunge = 8 * Math.min(1, (t - 3.3) / .3); X.head = -.18; X.jaw = 0; const sh = Math.sin((t - 3.3) * 13); V.x = X.x - 60 + sh * 9; V.rot = -.55 + sh * .22; V.lift = Math.min(1, (t - 3.3) / .8) * 22; V.tw = sh; if (Math.random() < .5) burst(V.x + 30, V.y - 30, 3, [160, 90, 60]); if (Math.floor((t - dt) / .3) !== Math.floor(t / .3)) { shake = Math.max(shake, .7); dnSnd('bite'); } }
    dnOnce(R, 'i2', t, 4.9, () => { V.st = 'thrown'; V.t0 = R.it; V.x0 = V.x; X.lunge = 0; X.head = -.3; dnSnd('snort'); shake = 1; });
    if (V.st === 'thrown') { const k = Math.min(1, (t - V.t0) / .7); V.x = V.x0 - 150 * k; V.lift = Math.sin(k * Math.PI) * 70 + 22 * (1 - k); V.rot = -.55 - k * (Math.PI - .55); }
    dnOnce(R, 'i3', t, 5.6, () => { shake = 1.5; dnSnd('thud'); V.st = 'down'; V.lift = 0; V.rot = -Math.PI; V.y = 9.3 * T; V.jaw = 1; R.fx.push({ k: 'ring', x: V.x, y: V.y + 10, t: 0, life: 1.1 }); burst(V.x, V.y, 36, [150, 120, 80]); X.head = 0; });
    if (V.st === 'down') { const q = t - 5.6; V.tw = q < 1.3 ? Math.sin(q * 22) * (1.3 - q) : 0; V.jaw = q < 1.5 ? .6 + Math.sin(q * 9) * .3 : Math.max(0, V.jaw - dt * .8); if (q > 1.5 && V.st !== 'dead') { V.st = 'dead'; V.dAt = R.t; shake = Math.max(shake, .5); dnSnd('thud'); burst(V.x + 60, V.y, 14, [150, 120, 80]); } }
    if (t > 5.4 && t < 7.2) { X.step = 0; X.x += (V.x + 160 - X.x) * Math.min(1, dt * .6); X.head = -.1; }
    dnOnce(R, 'i4', t, 7.2, () => { dnSnd('roar'); R.roar = 0; if (navigator.vibrate) navigator.vibrate([100, 40, 200, 40, 400]); for (let i = 0; i < 9; i++) R.birds.push({ x: (80 + Math.random() * 20) * T, y: (3.5 + Math.random() * 2) * T, vx: -90 - Math.random() * 120, vy: -60 - Math.random() * 40, t: 0, ph: Math.random() * 6 }); });
    if (t > 7.2 && t < 10.8) { R.roar = Math.min(1, (t - 7.2) / .35); X.head = -.7 * R.roar; X.jaw = R.roar * (1 - Math.max(0, (t - 10.2)) * 1.5); shake = Math.max(shake, 1.1 + Math.sin(t * 40) * .3); if (Math.floor((t - dt) / .55) !== Math.floor(t / .55)) { R.fx.push({ k: 'ring', x: X.x, y: X.y - 40, t: 0, life: 1.4, wide: true }); R.flash = .35; } if (Math.random() < .8) leaf(X.x + Math.random() * 20 - 10, X.y - 90, -1); }
    if (t > 10.8) { X.head *= .9; X.jaw *= .85; }
    if (t > 13) { cine = null; R.ph = 2; R.rexI = null; const h = dnSpawnRex(X.x, X.y); R.rex = h; dnSnd('step'); shake = Math.max(shake, .6); }
  }
  function leaf(x, y, dir) { sparks.push({ x, y, vx: dir * (80 + Math.random() * 160), vy: -20 - Math.random() * 60, life: 0, max: 1.1, col: Math.random() < .5 ? [70, 150, 60] : [150, 110, 50] }); }
  // ---------- the Tyrannosaurus Rex ----------
  function dnSpawnRex(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = bossPool(BOSS_LV.prehistoria, 62);
    Object.assign(h, { rex: true, mini: true, title: ' ', r: 28, speed: 0, dmg: bossDmgAt(BOSS_LV.prehistoria), maxHp: HP, hp: HP, face: -1, ws: 'walk', wt: 0, cdA: 1.2, last: '', jaw: 0, head: 0, lunge: 0, tail: 0, ai: rexAI, drawFn: rexDraw, takenFn: (hh, a) => (hh.dying || hh.lock ? 0 : hh.ws === 'tired' ? a * 1.3 : a), onKill: rexKill }); return h;
  }
  function rexKill(h) {
    if (!h.rex) return false; if (!h.dying) { const R = city.dn; h.dying = true; h.hp = 1; h.ws = 'dying'; h.wt = 0; R.ph = 3; R.et = 0; R.tele = []; R.waves = []; R.rocks = []; for (const o of heroes) if (o.dino && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; } cine = { t: 0, x: h.x, y: h.y, len: 9999 }; shake = 1; dnSnd('roar'); } return true;
  }
  function rexAI(h, dt) {
    const R = city.dn, d = dragon, T = TILE; h.t += dt; if (h.dying) { h.vx = h.vy = 0; return; } h.wt += dt; h.cdA -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, p2 = h.hp < h.maxHp * .5, safe = d.dead || d.fly || d.inv > 0, go = s => { h.ws = s; h.wt = 0; h.f = 0; }; h.vx = h.vy = 0;
    if (h.ws !== 'charge') h.face = dx < 0 ? -1 : 1; if (p2 && !h.enr) { h.enr = true; dnSnd('roar'); shake = 1.2; R.flash = .4; }
    if (h.ws === 'walk') { h.jaw += (0 - h.jaw) * .2; h.head += (0 - h.head) * .2; if (dist > 150) { h.vx = ux * (p2 ? 52 : 40); h.vy = uy * (p2 ? 52 : 40); h.step = (h.step || 0) + dt * 5; if (Math.floor(h.step) !== h.ls) { h.ls = Math.floor(h.step); dnSnd('step'); shake = Math.max(shake, .22); } }
      if (h.cdA <= 0) { const o = ['bite', 'tail', 'stomp', 'roar'].concat(p2 ? ['charge', 'charge'] : []).filter(k => k !== h.last && !(k === 'bite' && dist > 260) && !(k === 'tail' && dist > 220)); const k = dist < 120 && Math.random() < .55 && h.last !== 'bite' ? 'bite' : o[Math.floor(Math.random() * o.length)]; h.last = k; go(k); h.ax = ux; h.ay = uy; dnSnd('warn'); } }
    else if (h.ws === 'bite') { const q = h.wt / (p2 ? .7 : .9); h.head = -.2 * Math.min(1, q); if (h.wt < .3) { h.ax = ux; h.ay = uy; } if (!h.f && h.wt > .08) { h.f = 1; R.tele.push({ k: 'cone', x: h.x, y: h.y - 30, a: Math.atan2(h.ay, h.ax), r: 190, w: .62, t: 0, life: p2 ? .62 : .82 }); } if (h.f === 1 && h.wt > (p2 ? .7 : .9)) { h.f = 2; h.lunge = 22; h.jaw = 1; dnSnd('bite'); shake = Math.max(shake, .8); h.x += h.ax * 40; h.y += h.ay * 40; const a = Math.atan2(h.ay, h.ax); if (!safe && dist < 200 && Math.abs(Math.atan2(Math.sin(Math.atan2(d.y - h.y, d.x - h.x) - a), Math.cos(Math.atan2(d.y - h.y, d.x - h.x) - a))) < .7) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.4 }); nudge(d, ux, uy, 300, .2); } } if (h.f === 2) { h.lunge *= .9; h.jaw *= .93; } if (h.wt > 1.7) { go('walk'); h.cdA = p2 ? .7 : 1.3; h.lunge = 0; h.jaw = 0; } }
    else if (h.ws === 'tail') { if (!h.f && h.wt > .05) { h.f = 1; R.tele.push({ k: 'ring', x: h.x, y: h.y, r: 160, t: 0, life: .95 }); } h.tail = Math.min(1, h.wt / .9) * -1; if (h.f === 1 && h.wt > .95) { h.f = 2; dnSnd('bite'); shake = Math.max(shake, .9); h.tail = 1.4; R.fx.push({ k: 'ring', x: h.x, y: h.y, t: 0, life: .5, r: 160 }); if (!safe && dist < 165) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.1 }); nudge(d, ux, uy, 330, .2); } } if (h.f === 2) h.tail *= .88; if (h.wt > 1.7) { go('walk'); h.cdA = p2 ? .7 : 1.4; h.tail = 0; } }
    else if (h.ws === 'stomp') { h.lunge = h.wt < .6 ? -6 * h.wt / .6 : 0; if (!h.f && h.wt > .05) { h.f = 1; R.tele.push({ k: 'circ', x: h.x, y: h.y + 4, r: 100, t: 0, life: .8 }); for (let i = 0; i < (p2 ? 5 : 4); i++) { const a = Math.random() * 6.3, r = 60 + Math.random() * 190; R.rocks.push({ x: Math.max(79.5 * T, Math.min(97 * T, d.x + Math.cos(a) * (i < 2 ? 20 : r))), y: Math.max(5.6 * T, Math.min(12.2 * T, d.y + Math.sin(a) * (i < 2 ? 10 : r * .6))), t: -i * .22, hit: false }); } } if (h.f === 1 && h.wt > .8) { h.f = 2; dnSnd('thud'); shake = Math.max(shake, 1.2); R.waves.push({ x: h.x, y: h.y + 4, r: 20, hit: false }); burst(h.x, h.y + 8, 26, [150, 120, 80]); } if (h.wt > 2.2) { go('walk'); h.cdA = p2 ? .7 : 1.4; h.lunge = 0; } }
    else if (h.ws === 'roar') { const q = Math.min(1, h.wt / .5); h.head = -.7 * q; h.jaw = q; if (h.wt < 1) { if (!h.f) { h.f = 1; R.tele.push({ k: 'ring', x: h.x, y: h.y - 40, r: 210, t: 0, life: 1 }); } } else if (h.f === 1) { h.f = 2; dnSnd('roar'); shake = 1.6; R.flash = .5; R.fx.push({ k: 'ring', x: h.x, y: h.y - 40, t: 0, life: 1.3, wide: true }); if (navigator.vibrate) navigator.vibrate([60, 30, 120]); if (!safe && dist < 260) { nudge(d, ux, uy, 480, .3); hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .5 }); } if (heroes.filter(o => o.dino && o.state !== 'dead').length < 4) for (let i = 0; i < 2; i++) dnSpawn('raptor', h.x + (Math.random() - .5) * 220, h.y + 40 + (Math.random() - .5) * 120); } if (h.wt > 1.9) { go('walk'); h.cdA = p2 ? .8 : 1.5; h.head = 0; h.jaw = 0; } }
    else if (h.ws === 'charge') { if (!h.f && h.wt > .05) { h.f = 1; h.ax = ux; h.ay = uy; h.face = ux < 0 ? -1 : 1; R.tele.push({ k: 'line', x: h.x, y: h.y, a: Math.atan2(uy, ux), w: 70, len: 520, t: 0, life: 1 }); } if (h.f === 1 && h.wt < 1) { h.head = .15; } if (h.f === 1 && h.wt > 1) { h.f = 2; dnSnd('roar'); } if (h.f === 2) { h.vx = h.ax * 430; h.vy = h.ay * 430; h.step = (h.step || 0) + dt * 14; if (!h.hit && !safe && Math.hypot(d.x - h.x, d.y - h.y) < 56) { h.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.5 }); nudge(d, h.ax, h.ay, 420, .25); shake = Math.max(shake, 1); } shake = Math.max(shake, .3); if (h.wt > 1.9) { h.f = 3; h.ws = 'tired'; h.wt = 0; h.hit = false; } } }
    else if (h.ws === 'tired') { h.jaw = .3; h.head = .1; if (h.wt > 1.5) { go('walk'); h.cdA = .8; h.jaw = 0; h.head = 0; } }
    h.x = Math.max(79.4 * T, Math.min(98.5 * T, h.x + h.vx * dt)); h.y = Math.max(5.7 * T, Math.min(12.2 * T, h.y + h.vy * dt)); h.lunge = h.lunge || 0;
    if (h.ws !== 'charge' && h.ws !== 'walk' && h.ws !== 'bite') h.step = h.step || 0;
  }
  function dnFx(dt) { // what the Rex throws around: the warnings, the shockwaves of his steps and the rocks that fall when he stomps
    const R = city.dn, d = dragon, T = TILE, rex = R.rex, safe = d.dead || d.fly || d.inv > 0; for (let i = R.tele.length - 1; i >= 0; i--) { R.tele[i].t += dt; if (R.tele[i].t >= R.tele[i].life) R.tele.splice(i, 1); }
    for (let i = R.waves.length - 1; i >= 0; i--) { const w = R.waves[i]; w.r += 340 * dt; if (!w.hit && !safe && Math.abs(Math.hypot(d.x - w.x, (d.y - w.y) / .8) - w.r) < 16 && !(d.flyH > 8)) { w.hit = true; hurtDragon({ x: w.x, y: w.y, dmg: (rex ? rex.dmg : 10) }); nudge(d, d.x - w.x, d.y - w.y || .01, 240, .18); } if (w.r > 330) R.waves.splice(i, 1); }
    for (let i = R.rocks.length - 1; i >= 0; i--) { const k = R.rocks[i]; k.t += dt; if (k.t >= .95 && !k.hit) { k.hit = true; dnSnd('thud'); shake = Math.max(shake, .4); burst(k.x, k.y, 12, [140, 120, 100]); if (!safe && Math.hypot(d.x - k.x, (d.y - k.y) / .8) < 32) { hurtDragon({ x: k.x, y: k.y, dmg: (rex ? rex.dmg : 10) * .9 }); nudge(d, d.x - k.x, d.y - k.y || .01, 200, .12); } } if (k.t > 1.6) R.rocks.splice(i, 1); }
  }
  function dnEnd(dt) { // the Rex staggers and falls; the clearing goes quiet
    const R = city.dn, h = R.rex, d = dragon; R.et += dt; const t = R.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.vx = h.vy = 0; if (cine) { cine.x += (h.x - cine.x) * Math.min(1, dt * 2); cine.y += (h.y - 14 - cine.y) * Math.min(1, dt * 2); }
    h.head = -.5 * Math.min(1, t / .8) + .5 * Math.min(1, Math.max(0, (t - 1.5) / 1.4)); h.jaw = t < 1.4 ? Math.min(1, t / .3) : Math.max(0, 1 - (t - 1.4)); h.fall = Math.min(1, Math.max(0, (t - 1.2) / 2.2));
    dnOnce(R, 'e0', t, 1.2, () => { shake = 1; dnSnd('thud'); R.fx.push({ k: 'ring', x: h.x, y: h.y, t: 0, life: 1 }); });
    dnOnce(R, 'e1', t, 3.4, () => { shake = 1.5; dnSnd('thud'); burst(h.x, h.y, 40, [150, 120, 80]); R.fx.push({ k: 'ring', x: h.x, y: h.y, t: 0, life: 1.3, wide: true }); });
    if (t > 5.8 && !city.won) { cine = null; h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 250; city.won = true; city.backT = 4; say('¡El Rey Tirano ha caído! +250 oro', '#ffd34a', true); }
  }
  function rexBody(h, t, jaw, head, lunge, tail, step, fall, sc) {
    // the Rex, facing right, standing on (0, 0); drawn in "Rex units", in the manner of the films: muscular, dark olive with rust stripes, scarred
    const bob = Math.sin(t * 1.6) * .8, w = Math.sin(step) * 3.5, lean = fall * .5, enr = h && h.enr, O = '#0a0806', SK = '#5a5a34', SK2 = '#6e6a3c', RUST = '#8a4a22', BEL = '#b8a470';
    const body = () => { ctx.fillStyle = SK; ctx.strokeStyle = O; ctx.lineWidth = 1.5; };
    ctx.save(); ctx.scale(sc, sc); ctx.translate(lunge * .3, fall * 5); ctx.rotate(lean); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // the tail: long, thick at the base, with rust bands
    body(); ctx.beginPath(); ctx.moveTo(-14, -26); ctx.quadraticCurveTo(-36, -27 + tail * 8, -60, -12 + tail * 12 + Math.sin(t * 2) * 2); ctx.quadraticCurveTo(-36, -10, -12, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = RUST; for (let k = 0; k < 5; k++) { const x = -22 - k * 8; ctx.beginPath(); ctx.moveTo(x, -25 + k * .8 + tail * k); ctx.lineTo(x - 3, -22 + k * 1.8 + tail * k); ctx.lineTo(x - 7, -20 + k * 1.4); ctx.lineTo(x - 3, -26 + k + tail * k); ctx.closePath(); ctx.fill(); }
    // far leg (darker)
    ctx.fillStyle = '#44442a'; ctx.strokeStyle = O; ctx.beginPath(); ctx.moveTo(-10 + w * .3, -22); ctx.quadraticCurveTo(-18 + w * .3, -8, -8 + w * .3, 2 - fall * 5); ctx.lineTo(4 + w * .3, 2 - fall * 5); ctx.quadraticCurveTo(4, -10, 2, -22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-2 + w * .3, 5, 10, 3.4, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    // the torso: huge, deep chest, pale belly
    body(); ctx.beginPath(); ctx.moveTo(-18, -30 + bob * .4); ctx.quadraticCurveTo(-24, -14, -8, -8); ctx.quadraticCurveTo(10, -4, 20, -18); ctx.quadraticCurveTo(26, -36, 12, -44 + bob * .4); ctx.quadraticCurveTo(-8, -46, -18, -30 + bob * .4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BEL; ctx.beginPath(); ctx.moveTo(-10, -9); ctx.quadraticCurveTo(8, -4, 19, -17); ctx.quadraticCurveTo(10, -13, -2, -15); ctx.quadraticCurveTo(-10, -13, -10, -9); ctx.fill();
    ctx.strokeStyle = 'rgba(30,24,10,.45)'; ctx.lineWidth = 1; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-6 + k * 4, -9 - k * .7); ctx.lineTo(-5 + k * 4, -13.4 - k * .4); ctx.stroke(); }
    ctx.fillStyle = RUST; for (let k = 0; k < 6; k++) { const x = -14 + k * 5.4, y = -40 + Math.abs(k - 2.5) * 1.6 + bob * .4; ctx.beginPath(); ctx.moveTo(x, y + 1); ctx.lineTo(x + 3, y + 11 + (k % 2) * 3); ctx.lineTo(x + 6, y + 1); ctx.closePath(); ctx.fill(); }
    // skin: scales and a scar across the flank
    ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(-14 + (k * 7.3 % 30), -38 + ((k * 5.1) % 24), 1.5, 0, 6.3); ctx.fill(); }
    ctx.strokeStyle = 'rgba(190,150,120,.7)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-8, -32); ctx.lineTo(4, -24); ctx.moveTo(-6, -34); ctx.lineTo(1, -28); ctx.stroke();
    // near leg: a thick muscular thigh, the shin, the foot with three claws
    body(); ctx.beginPath(); ctx.moveTo(-12 - w * .3, -26); ctx.quadraticCurveTo(-20, -10, -12 - w * .3, -2); ctx.lineTo(-10 - w * .3, 2 - fall * 5); ctx.lineTo(6 - w * .3, 2 - fall * 5); ctx.quadraticCurveTo(14, -10, 10, -28); ctx.quadraticCurveTo(-2, -36, -12 - w * .3, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = SK2; ctx.beginPath(); ctx.ellipse(-3 - w * .3, -20, 8, 11, -.1, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#3a3a22'; ctx.beginPath(); ctx.moveTo(-14 - w * .3, 4); ctx.lineTo(-12 - w * .3, 0); ctx.lineTo(10 - w * .3, 0); ctx.quadraticCurveTo(15 - w * .3, 4, 12 - w * .3, 6); ctx.lineTo(-14 - w * .3, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8dcc0'; for (let k = 0; k < 3; k++) { const x = 8 - w * .3 + k * 2.6; ctx.beginPath(); ctx.moveTo(x, 4); ctx.quadraticCurveTo(x + 4, 6, x + 4.4, 9); ctx.lineTo(x + 1.6, 6.4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // the tiny arms, with two claws
    ctx.strokeStyle = O; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(15, -30); ctx.lineTo(21, -24); ctx.lineTo(25, -25); ctx.stroke(); ctx.strokeStyle = SK2; ctx.lineWidth = 2.4; ctx.stroke(); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(25, -26); ctx.lineTo(29, -23); ctx.lineTo(25, -24); ctx.fill();
    // the neck and the head
    ctx.save(); ctx.translate(14, -36 + bob * .4); ctx.rotate(head); body(); ctx.beginPath(); ctx.moveTo(-8, 8); ctx.quadraticCurveTo(-4, -6, 8, -14); ctx.lineTo(20, -8); ctx.quadraticCurveTo(10, 0, 8, 14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = BEL; ctx.beginPath(); ctx.moveTo(8, 14); ctx.quadraticCurveTo(10, 0, 20, -8); ctx.lineTo(19, -4); ctx.quadraticCurveTo(14, 4, 14, 12); ctx.fill();
    ctx.translate(12, -16);
    // lower jaw first (it hangs behind the upper teeth)
    ctx.save(); ctx.translate(-4, 6); ctx.rotate(jaw * .62); ctx.fillStyle = '#5a4a38'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, 0); ctx.quadraticCurveTo(38, 6, 30, 9); ctx.lineTo(4, 9); ctx.quadraticCurveTo(-4, 8, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a1a2a'; ctx.fillRect(1, -.5, 31, 1.6);
    ctx.fillStyle = '#efe6c8'; for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.moveTo(3 + k * 3.8, 0); ctx.lineTo(4.8 + k * 3.8, -5.4 - (k % 2)); ctx.lineTo(6.6 + k * 3.8, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = O; ctx.lineWidth = .7; ctx.stroke(); } ctx.restore();
    // the mouth interior and the skull
    ctx.fillStyle = '#5a0e1c'; ctx.beginPath(); ctx.moveTo(-2, 6); ctx.lineTo(34, 6); ctx.lineTo(30, 6 + jaw * 9); ctx.lineTo(0, 6 + jaw * 9); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = O; ctx.lineWidth = 1.5; ctx.fillStyle = SK2; ctx.beginPath(); ctx.moveTo(-9, 8); ctx.quadraticCurveTo(-12, -8, 4, -12); ctx.quadraticCurveTo(14, -15, 24, -10); ctx.quadraticCurveTo(38, -8, 40, -1); ctx.quadraticCurveTo(41, 5, 34, 7); ctx.lineTo(-2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = BEL; ctx.beginPath(); ctx.moveTo(0, 7); ctx.lineTo(34, 7); ctx.quadraticCurveTo(38, 5, 40, -1); ctx.quadraticCurveTo(30, 2, 0, 3); ctx.fill();
    ctx.fillStyle = '#efe6c8'; ctx.strokeStyle = O; ctx.lineWidth = .8; for (let k = 0; k < 8; k++) { const x = 2 + k * 4.2, L = 6 + (k === 2 || k === 3 ? 2.2 : 0); ctx.beginPath(); ctx.moveTo(x, 7); ctx.lineTo(x + 1.8, 7 + L + jaw * 1.5); ctx.lineTo(x + 3.6, 7); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    // the heavy brow with the eye, ridges, nostril and scars
    ctx.fillStyle = '#4a4a2a'; ctx.beginPath(); ctx.moveTo(0, -9); ctx.quadraticCurveTo(10, -16, 22, -9); ctx.lineTo(20, -4); ctx.quadraticCurveTo(10, -9, 2, -3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = enr ? '#ff2a10' : '#ffb020'; ctx.beginPath(); ctx.ellipse(10, -4.6, 3.6, 2.8, .2, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#100604'; ctx.fillRect(9.6, -7.2, 1.6, 5.2); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(8.4, -6.2, 1.6, 1.4);
    if (enr) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,60,20,.55)'; ctx.beginPath(); ctx.arc(10, -4.6, 8, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#1a0e0a'; ctx.beginPath(); ctx.ellipse(37, -3.4, 1.7, 1.2, .4, 0, 6.3); ctx.fill();
    ctx.fillStyle = RUST; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(18 + k * 4, -11 + k * .6); ctx.lineTo(20 + k * 4, -6 + k); ctx.lineTo(22 + k * 4, -10 + k * .6); ctx.fill(); }
    ctx.strokeStyle = 'rgba(190,140,110,.8)'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(22, -8); ctx.lineTo(30, -2); ctx.moveTo(24, -9); ctx.lineTo(29, -5); ctx.stroke();
    ctx.restore(); ctx.restore();
  }
  function rexDraw(h, time) {
    const R = city.dn, t = h.t || 0, f = h.face || -1, dead = h.state === 'dead'; ctx.save(); ctx.translate(h.x, h.y + 6); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 70, 18, 0, 0, 6.3); ctx.fill(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 3); if (h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .7; ctx.scale(f, 1);
    if (h.enr) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -60, 10, 0, -60, 110); g.addColorStop(0, 'rgba(255,50,20,.25)'); g.addColorStop(1, 'rgba(255,50,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -60, 110, 0, 6.3); ctx.fill(); ctx.restore(); }
    rexBody(h, t, h.jaw || 0, h.head || 0, h.lunge || 0, h.tail || 0, h.step || 0, h.fall || 0, 2.7); ctx.restore();
    if (h.ws === 'tired' && !dead) { ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('¡sin aliento!', h.x, h.y - 150); }
  }
  function dnGround(time) { // warnings on the floor, shockwaves and the rocks that are about to fall
    const R = city.dn; if (!R) return;
    for (const e of R.tele) { const q = e.t / e.life; ctx.save(); ctx.translate(e.x, e.y); if (e.k === 'cone') { ctx.rotate(e.a); ctx.fillStyle = `rgba(255,50,40,${.1 + .26 * q})`; ctx.strokeStyle = `rgba(255,120,80,${.5 + .4 * q})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, e.r, -e.w, e.w); ctx.closePath(); ctx.fill(); ctx.stroke(); } else if (e.k === 'ring' || e.k === 'circ') { ctx.fillStyle = `rgba(255,50,40,${.06 + .16 * q})`; ctx.strokeStyle = `rgba(255,120,80,${.4 + .5 * q})`; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.ellipse(0, 6, e.r, e.r * .55, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); } else if (e.k === 'line') { ctx.rotate(e.a); ctx.fillStyle = `rgba(255,50,40,${.08 + .22 * q})`; ctx.fillRect(0, -e.w / 2, e.len, e.w); ctx.strokeStyle = `rgba(255,160,100,${.4 + .5 * q})`; ctx.lineWidth = 2; ctx.strokeRect(0, -e.w / 2, e.len, e.w); } ctx.restore(); }
    for (const w of R.waves) { ctx.save(); ctx.strokeStyle = `rgba(230,200,150,${Math.max(0, 1 - w.r / 330)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(w.x, w.y + 6, w.r, w.r * .8, 0, 0, 6.3); ctx.stroke(); ctx.strokeStyle = `rgba(120,90,60,${Math.max(0, 1 - w.r / 330)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(w.x, w.y + 8, w.r - 5, (w.r - 5) * .8, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    for (const k of R.rocks) { if (k.t < 0) continue; if (k.t < .95) { ctx.save(); ctx.strokeStyle = `rgba(255,70,50,${.3 + .5 * k.t})`; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.ellipse(k.x, k.y + 4, 30, 14, 0, 0, 6.3); ctx.stroke(); ctx.restore(); } }
    if (R.vic && R.ph >= 1) { const V = R.vic, sc = 2.35; ctx.save(); if (V.dAt) ctx.globalAlpha = Math.max(0, 1 - (R.t - V.dAt - 15) / 3); if (ctx.globalAlpha > 0) { ctx.translate(V.x, V.y + 8); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 70 - V.lift * .4, 14, 0, 0, 6.3); ctx.fill(); ctx.translate(0, -V.lift - (V.st === 'down' || V.st === 'dead' ? 46 : 0)); ctx.rotate(V.rot); ctx.scale(sc, sc); dnSpino(R.t, V); } ctx.restore(); }
  }
  function dnWorld(time) { // over everything: the roar's rings, pterosaurs, the leaves
    const R = city.dn; if (!R) return; for (const e of R.fx) { const q = e.t / e.life; ctx.save(); ctx.strokeStyle = `rgba(${e.wide ? '255,230,190' : '230,200,150'},${1 - q})`; ctx.lineWidth = e.wide ? 5 : 4; ctx.beginPath(); ctx.ellipse(e.x, e.y, (e.r || 60) * (e.r ? 1 : 1) * Math.max(.1, q) + (e.wide ? 300 * q : 0), ((e.r || 60) * Math.max(.1, q) + (e.wide ? 300 * q : 0)) * .55, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    for (const b of R.birds) { const fl = Math.sin(time * 14 + b.ph); ctx.save(); ctx.translate(b.x, b.y); ctx.scale(b.vx < 0 ? 1 : -1, 1); ctx.fillStyle = '#1a1018'; ctx.beginPath(); ctx.moveTo(-14, fl * 8); ctx.lineTo(0, -2); ctx.lineTo(14, fl * 8); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(-6, -7); ctx.lineTo(8, -1); ctx.fill(); ctx.restore(); }
    if (R.ph === 1 && R.rexI) { const X = R.rexI; ctx.save(); ctx.translate(X.x, X.y + 6); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 4, 70, 18, 0, 0, 6.3); ctx.fill(); ctx.scale(-1, 1); rexBody(null, R.it, X.jaw, X.head, X.lunge, 0, X.step, 0, X.sc * .96); ctx.restore(); }
    if (R.rocks) for (const k of R.rocks) { if (k.t < .55 || k.t > .96) continue; const f = (k.t - .55) / .4, yy = k.y - (1 - f * f) * 240; ctx.save(); ctx.translate(k.x, yy); ctx.rotate(k.t * 8); ctx.fillStyle = '#6a5a48'; ctx.strokeStyle = '#1a1208'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(-8, -10); ctx.lineTo(6, -12); ctx.lineTo(13, 4); ctx.lineTo(0, 11); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  }
  function dnHud(top) {
    const R = city && city.dn; if (!R) return; if (R.flash > 0) { ctx.fillStyle = `rgba(255,236,200,${R.flash * .5})`; ctx.fillRect(0, 0, W, H); }
    const t = R.ph === 1 ? R.it : R.ph === 3 ? R.et : -1; if (t >= 0) { const bh = H * .1 * Math.min(1, t / .8); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (R.ph === 1 && t > 8.2 && t < 12.6) { const a = Math.min(1, (t - 8.2) / .6) * Math.min(1, (12.6 - t) / .6), cx = W / 2, cy = H * .16; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 30px Georgia, serif'; const fs = Math.min(36, 30 * (W - 50) / ctx.measureText('TYRANNOSAURUS REX').width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(30,12,4,.95)'; ctx.strokeText('TYRANNOSAURUS REX', cx, cy); const g = ctx.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); g.addColorStop(0, '#fff0c8'); g.addColorStop(.5, '#e0a050'); g.addColorStop(1, '#8a4a1a'); ctx.fillStyle = g; ctx.fillText('TYRANNOSAURUS REX', cx, cy); ctx.font = `italic ${Math.round(fs * .5)}px Georgia, serif`; ctx.fillStyle = '#ffe9c0'; ctx.fillText('El Rey Tirano', cx, cy + fs * .9); ctx.restore(); }
    const h = R.rex; if (h && h.state !== 'dead' && R.ph === 2) { const bw = Math.min(W - 70, 260), x = W / 2 - bw / 2, y = top + 176, k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#000'; ctx.fillText('TYRANNOSAURUS REX', W / 2 + 1, top + 159); ctx.fillStyle = '#ffd9a0'; ctx.fillText('TYRANNOSAURUS REX', W / 2, top + 158); ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#e0c890'; ctx.lineWidth = 1.5; ctx.stroke(); const g = ctx.createLinearGradient(x, 0, x + bw, 0); g.addColorStop(0, '#8a2a10'); g.addColorStop(1, h.enr ? '#ff3a20' : '#e0883a'); ctx.fillStyle = '#2a0e08'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x, y, bw * k, 2); ctx.fillStyle = k > .5 ? '#ffe9c0' : 'rgba(255,255,255,.35)'; ctx.fillRect(x + bw * .5 - .5, y - 1, 1.6, 11); for (const sd of [-1, 1]) { const ex = W / 2 + sd * (bw / 2 + 7); ctx.fillStyle = '#e6dcc0'; ctx.beginPath(); ctx.moveTo(ex, y - 2); ctx.lineTo(ex + sd * 11, y + 4.5); ctx.lineTo(ex, y + 11); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  }
  // ---------- the music: tribal drums, a deep horn and now and then the cry of a pterosaur ----------
  const DM_PRE = [[38, 38, 41, 38], [38, 36, 38, 41]];
  function preBar(n, t) {
    const B = .5, R = city && city.dn, boss = R && R.ph === 2, k = n % 2, rise = boss ? 1.4 : 1;
    for (let b = 0; b < 8; b++) { const acc = b % 4 === 0, tr = b % 3 === 1; jmTimpani(t + b * B * .5, (acc ? .5 : tr ? .22 : .14) * rise); } // the drums, in a rolling 3+3+2
    jmTone('sawtooth', MF(DM_PRE[k][0]), t, B * 3.5, .09 * rise, { lp: 260, a: .08 }); jmTone('sawtooth', MF(DM_PRE[k][2]), t + B * 2, B * 1.8, .07 * rise, { lp: 300, a: .08 }); // the deep horn
    if (n % 4 === 3) jmTone('triangle', MF(86), t + B * 1.2, .5, .04, { a: .02, vib: 14 }); if (boss) for (let i = 0; i < 4; i++) jmTone('sawtooth', MF(31), t + i * B, B * .9, .09, { lp: 150, a: .02 });
  }
  registerMap({ id: 'prehistoria', name: 'Prehistoria', label: 'Prehistoria', ico: '🦖', boss: 'Tyrannosaurus Rex', region: 'Tierras de leyenda', level: 92, xp: 2800, wave: 57,
    grid: () => PREHISTORIA, paint: m => drawPrehistoriaTiles(m), fights: [], citizens: 0, start: { x: 2.6, y: 8.5 }, testStart: { x: 74, y: 8.5 }, greeting: 'Prehistoria: el valle del volcán', bg: '#16301c', light: () => 'rgba(60,24,6,0.10)',
    wide: () => !!(city && city.dn && (city.dn.ph === 2)), onEnter: () => dnEnter(), update: dt => dnUpdate(dt), drawGround: time => dnGround(time), drawWorld: time => dnWorld(time), drawHud: top => dnHud(top), theme: { bar: 2, play: (n, t) => preBar(n, t) } });
