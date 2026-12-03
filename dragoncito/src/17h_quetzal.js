  // ===== Templo de Quetzalcóatl: a jungle path with three carved stones that tell his myths, and the Feathered Serpent himself in front of his pyramid =====
  // The story follows the legends: he made humanity with the bones of Mictlán and his own blood, stole the maize as an ant, and was deceived by his brother
  // Tezcatlipoca (the Smoking Mirror). Here the mirror deceives him again; when you free him he leaves for the east and becomes the morning star.
  const QZ_PX = 40.5 * 32, QZ_PY = 5 * 32; // the pyramid: centre x and the y of its base
  function buildQuetzal() {
    const C = 52, R = 15, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill(y <= 4 || y >= 13 ? '#' : '.'));
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (const [x, y] of [[5, 5], [6, 5], [11, 12], [12, 12], [19, 5], [20, 12], [27, 5], [28, 12], [3, 12], [30, 5], [30, 12]]) g[y][x] = '#';
    for (const x of [8, 16, 24]) g[5][x] = 'O'; // the carved stones
    return g.map(r => r.join(''));
  }
  const QUETZAL = buildQuetzal();
  function drawQzTiles(m) {
    const T = TILE;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, r = hash(x, y);
      if (grid[y][x] === 0 || MAP[y][x] === 'O') {
        if (x >= 31) { const b = 150 + r * 16; m.fillStyle = `rgb(${b},${b - 8},${b - 30})`; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(70,60,40,.35)'; m.strokeRect(px + .5, py + .5, T - 1, T - 1); if (r > .8) { m.fillStyle = 'rgba(70,110,60,.45)'; m.fillRect(px + r * 18, py + 20, 6, 3); } }
        else if (y >= 7 && y <= 10) { const b = 118 + r * 18; m.fillStyle = `rgb(${b},${b - 16},${b - 46})`; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(0,0,0,.12)'; m.beginPath(); m.ellipse(px + 8 + r * 14, py + 10 + r * 10, 6, 4, r * 3, 0, 6.3); m.fill(); }
        else { m.fillStyle = `rgb(${40 + r * 14 | 0},${92 + r * 24 | 0},${46 + r * 12 | 0})`; m.fillRect(px, py, T, T); if (r > .6) { m.fillStyle = 'rgba(20,60,24,.5)'; m.fillRect(px + r * 22, py + 8 + r * 14, 2, 6); m.fillRect(px + r * 22 + 4, py + 10 + r * 14, 2, 5); } if (r < .08) { m.fillStyle = '#e85a8a'; m.fillRect(px + 12, py + 14, 3, 3); } }
      } else { m.fillStyle = '#16381c'; m.fillRect(px, py, T, T); }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { // the jungle: round crowns of trees
      if (MAP[y][x] !== '#' || (x >= 30 && y <= 4)) continue; const px = x * T, py = y * T;
      for (let k = 0; k < 3; k++) { const r = hash(x * 7 + k, y * 3), r2 = hash(x + k * 5, y * 11); m.fillStyle = `rgb(${24 + r * 26 | 0},${78 + r * 46 | 0},${32 + r * 22 | 0})`; m.beginPath(); m.arc(px + 4 + r * 24, py + 4 + r2 * 24, 11 + r2 * 6, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,220,.07)'; m.beginPath(); m.arc(px + 1 + r * 24, py + 1 + r2 * 24, 5, 0, 6.3); m.fill(); }
    }
    { // behind the plaza: the evening sky, the sun going down behind the pyramid, and the pyramid of the Feathered Serpent
      const x0 = 30 * T, w = 22 * T, h = 5 * T, sk = m.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, '#2a1a52'); sk.addColorStop(.55, '#a8456e'); sk.addColorStop(1, '#f2a04e'); m.fillStyle = sk; m.fillRect(x0, 0, w, h);
      const sg = m.createRadialGradient(QZ_PX, h - 40, 6, QZ_PX, h - 40, 120); sg.addColorStop(0, 'rgba(255,240,190,.95)'); sg.addColorStop(.25, 'rgba(255,200,120,.6)'); sg.addColorStop(1, 'rgba(255,170,90,0)'); m.fillStyle = sg; m.fillRect(x0, 0, w, h);
      for (let k = 0; k < 40; k++) { const s = hash(k, 91), s2 = hash(k * 3, 17); m.fillStyle = `rgba(255,255,255,${.3 + s2 * .5})`; m.fillRect(x0 + s * w, s2 * h * .5, 1.5, 1.5); }
      for (let k = 0; k < 30; k++) { const s = hash(k, 5); m.fillStyle = '#123018'; m.beginPath(); m.arc(x0 + k * (w / 29), h - 4 + s * 6, 14 + s * 8, 0, 6.3); m.fill(); }
      const N = 8, BW = 352, TH = 16; for (let i = 0; i < N; i++) { const tw = BW - i * 36, ty = QZ_PY - (i + 1) * TH; m.fillStyle = `rgb(${166 - i * 5},${148 - i * 5},${118 - i * 4})`; m.fillRect(QZ_PX - tw / 2, ty, tw, TH); m.fillStyle = 'rgba(255,255,255,.16)'; m.fillRect(QZ_PX - tw / 2, ty, tw, 2); m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(QZ_PX - tw / 2, ty + TH - 3, tw, 3); for (let k = 0; k < tw / 22; k++) { m.fillStyle = 'rgba(0,0,0,.1)'; m.fillRect(QZ_PX - tw / 2 + 8 + k * 22, ty + 5, 8, 6); } }
      const topY = QZ_PY - N * TH; m.fillStyle = '#bfae8c'; m.beginPath(); m.moveTo(QZ_PX - 26, QZ_PY); m.lineTo(QZ_PX - 13, topY); m.lineTo(QZ_PX + 13, topY); m.lineTo(QZ_PX + 26, QZ_PY); m.closePath(); m.fill(); // the stairs
      for (let sy = topY + 3; sy < QZ_PY; sy += 4) { m.fillStyle = 'rgba(0,0,0,.2)'; const k = (sy - topY) / (QZ_PY - topY), hw = 13 + k * 13; m.fillRect(QZ_PX - hw, sy, hw * 2, 1.2); }
      m.strokeStyle = '#8a7a5c'; m.lineWidth = 3; m.beginPath(); m.moveTo(QZ_PX - 27, QZ_PY); m.lineTo(QZ_PX - 14, topY); m.moveTo(QZ_PX + 27, QZ_PY); m.lineTo(QZ_PX + 14, topY); m.stroke();
      m.fillStyle = '#a8977a'; m.fillRect(QZ_PX - 30, topY - 26, 60, 26); m.fillStyle = '#8a7a5c'; m.fillRect(QZ_PX - 34, topY - 31, 68, 6); m.fillStyle = '#2a2018'; m.fillRect(QZ_PX - 8, topY - 18, 16, 18); m.fillStyle = '#b5482f'; m.fillRect(QZ_PX - 30, topY - 26, 60, 3);
      for (const sd of [-1, 1]) { const hx = QZ_PX + sd * 36, hy = QZ_PY - 6; m.fillStyle = '#9a8a6c'; m.beginPath(); m.ellipse(hx, hy, 11, 8, 0, 0, 6.3); m.fill(); m.fillStyle = '#7a6a50'; m.beginPath(); m.moveTo(hx - sd * 4, hy - 7); m.lineTo(hx - sd * 12, hy - 14); m.lineTo(hx - sd * 9, hy - 3); m.fill(); m.fillStyle = '#2a2018'; m.fillRect(hx + sd * 3, hy - 3, 3, 3); m.fillStyle = '#e8e0d0'; m.fillRect(hx + sd * 6, hy + 2, 2, 4); } // stone serpent heads at the foot of the stairs
    }
    { const cx = QZ_PX, cy = 8.7 * T; m.strokeStyle = 'rgba(60,50,30,.5)'; m.lineWidth = 2; for (const rr of [78, 60, 22]) { m.beginPath(); m.ellipse(cx, cy, rr, rr * .62, 0, 0, 6.3); m.stroke(); } for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; m.beginPath(); m.moveTo(cx + Math.cos(a) * 60, cy + Math.sin(a) * 37); m.lineTo(cx + Math.cos(a) * 78, cy + Math.sin(a) * 48); m.stroke(); } } // the carved calendar ring of the plaza
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'O') { const px = x * T, py = y * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 17, py + 29, 12, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#9c9484'; m.beginPath(); m.roundRect(px + 5, py - 8, 22, 38, 5); m.fill(); m.fillStyle = '#7c7464'; m.fillRect(px + 5, py + 24, 22, 6); m.strokeStyle = '#5a5244'; m.lineWidth = 1.6; m.beginPath(); m.arc(px + 16, py + 6, 6, 0, 5); m.stroke(); m.beginPath(); m.arc(px + 16, py + 6, 2.5, 1, 6); m.stroke(); m.fillStyle = '#5a5244'; m.fillRect(px + 9, py + 16, 14, 2); m.fillRect(px + 11, py + 20, 10, 2); }
  }
  function qzSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .01, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl, lp, att) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.exponentialRampToValueAtTime(vol, t + (dl || 0) + (att || .01)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); let n = g; if (lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); n = f; } o.connect(g); n.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, fq, dl, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.value = fq; g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t + (dl || 0)); };
      if (kind === 'conch') { tone('sawtooth', 146, 150, 1.8, .14, 0, 600, .3); tone('sine', 220, 226, 1.8, .12, 0, 0, .3); }
      else if (kind === 'wind') { noise(2.6, .35, 700); noise(2.6, .2, 1800); }
      else if (kind === 'star') { tone('sine', 1760, 880, .35, .12); tone('triangle', 2640, 1320, .3, .06, .03); }
      else if (kind === 'hit') { noise(.2, .4, 400, 0, 'lowpass'); tone('sine', 110, 45, .3, .5); }
      else if (kind === 'rumble') { tone('sine', 55, 38, 1.6, .6, 0, 0, .3); noise(1.6, .25, 160, 0, 'lowpass'); }
      else if (kind === 'roar') { noise(1.3, .5, 500); tone('sawtooth', 130, 55, 1.3, .22, 0, 800); tone('sawtooth', 196, 70, 1.2, .14, 0, 800); tone('sine', 70, 32, 1.2, .5); }
      else if (kind === 'flute') { for (const [f, dl] of [[587, 0], [698, .35], [880, .7], [784, 1.05], [880, 1.4], [1175, 1.9]]) tone('sine', f, f, .5, .1, dl, 0, .05); }
    } catch (e) {}
  }
  const QZ_PANELS = [[8, 'bones', 'Bajó al Mictlán y robó los huesos de los muertos. Con su propia sangre les dio vida: así nació la humanidad.'], [16, 'maize', 'Se volvió hormiga para sacar el maíz de la Montaña del Sustento, y con él alimentó a sus hijos.'], [24, 'mirror', 'Su hermano Tezcatlipoca, el Espejo Humeante, lo engañó con un espejo y lo llenó de vergüenza...']];
  function qzEnter() { city.qz = { ph: 0, t: 0, winds: [], tele: [], spk: [], wind: null, band: null, panels: QZ_PANELS.map(([x, k, txt]) => ({ x: (x + .5) * TILE, k, txt, a: 0, t: 0 })) }; }
  const qzSay = (h, txt, life) => { h.sy = { txt, t: 0, life: life || 2.4 }; };
  const qzVoice = (Q, txt, life) => { Q.sv = { txt, t: 0, life: life || 2.6 }; }; // the smoke speaks
  function qzSpawn() {
    spawnHero('knight', QZ_PX, 6.3 * TILE); const h = heroes[heroes.length - 1];
    Object.assign(h, { qz: true, mini: true, title: ' ', r: 12, speed: 52, face: -1, lock: true, ws: 'walk', wt: 0, vx: 0, vy: 0, cdWind: 3, cdDart: 1.5, cdFea: 1, cdDive: 2.5, cdBone: 4, trail: [] });
    h.maxHp = h.hp = bossPool(BOSS_LV.quetzal, 60); h.dmg = bossDmgAt(BOSS_LV.quetzal); city.qz.h = h; return h;
  }
  function qzUpdate(dt) {
    const Q = city.qz; if (!Q) return; const d = dragon, T = TILE; Q.t += dt;
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); return; }
    for (const p of Q.panels) { const near = Math.abs(d.x - p.x) < 3.3 * T && Q.ph === 0; p.a += ((near ? 1 : 0) - p.a) * Math.min(1, dt * 4); if (near) p.t += dt; }
    if (Q.sv) { Q.sv.t += dt; if (Q.sv.t > Q.sv.life) Q.sv = null; }
    if (Q.smoke) { const S = Q.smoke; S.t = (S.t || 0) + dt; S.k = S.out ? Math.max(0, S.k - dt * 1.2) : Math.min(1, S.k + dt * 1.2); if (S.flee) { S.x -= 60 * dt; S.y -= 90 * dt; } if (S.out && S.k <= 0) Q.smoke = null; }
    qzFx(dt);
    if (Q.ph >= 1 && !city.won && d.x < 31.5 * T) d.x = 31.5 * T; // once he has seen you, a wall of wind closes the plaza
    if (Q.ph === 0 && d.x > 34 * T) { Q.ph = 1; Q.it = 0; cine = { t: 0, x: QZ_PX, y: 6.4 * T, len: 9999 }; }
    if (Q.ph === 1) qzIntro(dt); else if (Q.ph === 3) qzMid(dt); else if (Q.ph === 5) qzEnd(dt);
  }
  const qzOnce = (Q, k, t, at, fn) => { if (t >= at && !Q[k]) { Q[k] = true; fn(); } };
  function qzFeathers(x, y, n) { for (let k = 0; k < n; k++) { const a = Math.random() * 6.3, sp = 60 + Math.random() * 180; sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0, max: .9, col: [[60, 200, 120], [40, 170, 190], [230, 70, 70], [250, 220, 110]][k % 4] }); } }
  function qzIntro(dt) { // the serpent of light comes down the stairs, as on the equinox, and he takes shape at the foot of the pyramid
    const Q = city.qz, d = dragon, T = TILE; Q.it += dt; const t = Q.it, h = Q.h; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); d.face = 1;
    d.x += (37 * T - d.x) * Math.min(1, dt * 1.2); d.y += (9.8 * T - d.y) * Math.min(1, dt * 1.2);
    if (cine) { cine.x += (QZ_PX - 20 - cine.x) * Math.min(1, dt * 2); cine.y += ((t < 4.4 ? 5.4 : 7) * T - cine.y) * Math.min(1, dt * 1.4); }
    if (h) { h.t += dt; if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; } }
    qzOnce(Q, 'i0', t, .5, () => { qzSnd('rumble'); shake = Math.max(shake, .4); });
    if (t > .8 && t < 4.2 && Math.floor((t - dt) / .48) !== Math.floor(t / .48)) qzSnd('star');
    qzOnce(Q, 'i1', t, 4.3, () => { const b = qzSpawn(); b.fadeA = 0; qzSnd('conch'); shake = Math.max(shake, .7); qzFeathers(b.x, b.y - 20, 50); vfx.push({ kind: 'flash', x: b.x, y: b.y - 20, t: 0, max: .6, r: 180, col: '120,255,200' }); });
    if (h) h.fadeA = Math.min(1, (h.fadeA || 0) + dt * 1.5);
    qzOnce(Q, 'i2', t, 5.4, () => qzSay(h, 'Otra serpiente con alas...', 2.2));
    qzOnce(Q, 'i3', t, 8, () => qzSay(h, '¿Vienes a quemar a los hijos que hice con mi sangre?', 3));
    qzOnce(Q, 'i4', t, 11.4, () => { Q.smoke = { x: h.x + 52, y: h.y - 34, k: 0 }; qzVoice(Q, 'Míralo, hermano... su fuego devorará tu Tollan.', 3.2); qzSnd('rumble'); });
    qzOnce(Q, 'i5', t, 15, () => { qzSay(h, '...Que el viento decida.', 2); if (Q.smoke) Q.smoke.out = true; });
    if (t > 17.2) { cine = null; h.lock = false; h.fadeA = undefined; Q.ph = 2; qzSnd('conch'); shake = Math.max(shake, .5); }
  }
  function qzClear(Q) { Q.winds = []; Q.tele = []; Q.spk = []; Q.wind = null; Q.band = null; }
  function qzMidStart(h) { const Q = city.qz; if (Q.ph !== 2) return; Q.ph = 3; Q.mt = 0; h.lock = true; h.hp = Math.max(h.hp, h.maxHp * .5); h.ws = 'walk'; qzClear(Q); cine = { t: 0, x: h.x, y: h.y, len: 9999 }; }
  function qzMid(dt) { // the Smoking Mirror: Tezcatlipoca shows him a monster in the mirror and fills him with fury, as he once filled him with shame
    const Q = city.qz, d = dragon, h = Q.h; Q.mt += dt; const t = Q.mt; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.vx = h.vy = 0; if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (cine) { cine.x += (h.x - cine.x) * Math.min(1, dt * 2); cine.y += (h.y - 10 - cine.y) * Math.min(1, dt * 2); }
    qzOnce(Q, 'm0', t, .4, () => { Q.smoke = { x: h.x + 50, y: h.y - 26, k: 0 }; Q.mirror = { x: h.x + 34, y: h.y - 16, k: 0 }; h.face = 1; qzSnd('rumble'); });
    if (Q.mirror) Q.mirror.k = t < 8.2 ? Math.min(1, Q.mirror.k + dt * 1.5) : Math.max(0, Q.mirror.k - dt * 2);
    qzOnce(Q, 'm1', t, 1.3, () => qzVoice(Q, 'Mira lo que eres, hermano.', 2.2));
    qzOnce(Q, 'm2', t, 3.8, () => qzSay(h, '¿...Ese monstruo... soy yo?', 2.4));
    qzOnce(Q, 'm3', t, 6.4, () => qzVoice(Q, 'Bebe tu furia. Olvida quién eres.', 2.2));
    if (t > 8.4 && t < 9.7) { if (Q.smoke) { Q.smoke.x += (h.x - Q.smoke.x) * Math.min(1, dt * 5); Q.smoke.y += (h.y - 16 - Q.smoke.y) * Math.min(1, dt * 5); } shake = Math.max(shake, .3); if (Math.random() < .8) sparks.push({ x: h.x + (Math.random() - .5) * 60, y: h.y - Math.random() * 50, vx: (h.x - (h.x + (Math.random() - .5) * 60)) * 2, vy: -20, life: 0, max: .5, col: [40, 20, 60] }); }
    qzOnce(Q, 'm4', t, 9.7, () => { h.serp = true; h.r = 14; h.trail = []; Q.smoke = null; Q.mirror = null; qzSnd('roar'); shake = 1.3; qzFeathers(h.x, h.y - 16, 70); vfx.push({ kind: 'flash', x: h.x, y: h.y - 16, t: 0, max: .7, r: 240, col: '120,255,200' }); qzSay(h, '¡¡YO SOY LA SERPIENTE EMPLUMADA!!', 2.2); if (navigator.vibrate) navigator.vibrate([80, 40, 160]); });
    if (t > 12.2) { cine = null; h.lock = false; Q.ph = 4; h.ws = 'walk'; h.wt = 0; h.cdDive = 1.5; h.cdDart = 3; h.cdWind = 6; h.cdFea = 2; h.cdBone = 4.5; }
  }
  function qzFall(h) { const Q = city.qz; if (Q.ph === 5) return; Q.ph = 5; Q.et = 0; h.dying = true; h.lock = true; h.hp = 1; qzClear(Q); shake = 1; qzSnd('hit'); cine = { t: 0, x: h.x, y: h.y, len: 9999 }; }
  function qzEnd(dt) { // the smoke leaves him; he remembers, says goodbye and, as in the legend, burns and rises as the morning star
    const Q = city.qz, d = dragon, h = Q.h, T = TILE; Q.et += dt; const t = Q.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.vx = h.vy = 0; if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (cine) { const cy = t > 14 ? 4.2 * T : h.y - 10; cine.x += ((t > 14 ? QZ_PX : h.x) - cine.x) * Math.min(1, dt * 1.6); cine.y += (cy - cine.y) * Math.min(1, dt * 1.2); }
    qzOnce(Q, 'e0', t, 1.4, () => { h.serp = false; h.r = 12; h.kneel = 1; h.face = d.x < h.x ? -1 : 1; Q.smoke = { x: h.x, y: h.y - 20, k: 1, flee: true, out: true }; qzSnd('rumble'); qzFeathers(h.x, h.y - 16, 40); vfx.push({ kind: 'flash', x: h.x, y: h.y - 16, t: 0, max: .6, r: 200, col: '200,255,230' }); });
    qzOnce(Q, 'e1', t, 2.8, () => qzSay(h, 'El Espejo Humeante... me engañó otra vez.', 2.8));
    qzOnce(Q, 'e2', t, 6, () => { h.kneel = 0; qzSay(h, 'No eres mi enemigo, hermano de alas.', 2.6); });
    qzOnce(Q, 'e3', t, 9, () => { qzSay(h, 'Me iré al oriente, como antes. Cuando brille el lucero del alba... seré yo.', 4.4); qzSnd('flute'); });
    if (t > 13.6 && t < 15.6) { h.fadeA = Math.max(0, 1 - (t - 13.6) / 1.8); for (let k = 0; k < 3; k++) sparks.push({ x: h.x + (Math.random() - .5) * 22, y: h.y - Math.random() * 40, vx: (Math.random() - .5) * 30, vy: -70 - Math.random() * 60, life: 0, max: .7, col: Math.random() < .5 ? [255, 190, 80] : [255, 110, 50] }); }
    qzOnce(Q, 'e4', t, 14.6, () => { Q.star = { x: h.x, y: h.y - 30, x0: h.x, y0: h.y - 30, t: 0 }; });
    if (Q.star) { const S = Q.star; S.t += dt; const k = Math.min(1, S.t / 2.4), e = k * k * (3 - 2 * k); S.x = S.x0 + (QZ_PX + 96 - S.x0) * e; S.y = S.y0 + (1.1 * T - S.y0) * e; if (k < 1 && Math.random() < .7) sparks.push({ x: S.x, y: S.y, vx: (Math.random() - .5) * 20, vy: 30, life: 0, max: .6, col: [255, 240, 190] }); }
    qzOnce(Q, 'e5', t, 17, () => { qzSnd('star'); qzSnd('flute'); });
    if (t > 21 && !city.won) { cine = null; h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 200; city.won = true; city.backT = 4; say('Quetzalcóatl partió hacia el oriente... +200 oro', '#9af0d0', true); }
  }
  function qzFx(dt) { // what flies around during the fight: the gale and its whirlwinds, the darts of the morning star, the bones of Mictlán
    const Q = city.qz, d = dragon, h = Q.h, T = TILE, dmg = h ? h.dmg : 0, safe = d.dead || d.fly || d.inv > 0 || Q.ph === 1 || Q.ph === 3 || Q.ph === 5;
    if (Q.wind) { const Wd = Q.wind; Wd.t += dt; if (Wd.t > Wd.tel && Wd.t < Wd.tel + Wd.dur && !cine) { const nx = d.x + Wd.dir * 78 * dt; if (!solidAt(nx + Wd.dir * 8, d.y)) d.x = nx; } if (Wd.t > Wd.tel + Wd.dur) Q.wind = null; }
    for (let i = Q.winds.length - 1; i >= 0; i--) { const w = Q.winds[i]; w.t += dt; w.x += w.vx * dt; w.y = w.y0 + Math.sin(w.t * 2.4 + w.ph) * 34; if (!safe && !w.hit && Math.hypot(d.x - w.x, d.y - w.y) < 24) { w.hit = true; hurtDragon({ x: w.x, y: w.y, dmg: dmg * .7 }); nudge(d, w.vx, 0, 200, .15); } if (w.x < 30 * T || w.x > 51 * T) Q.winds.splice(i, 1); }
    for (let i = Q.tele.length - 1; i >= 0; i--) { const e = Q.tele[i]; e.t += dt; if (e.t >= e.life) { Q.tele.splice(i, 1); Q.spk.push({ k: e.k, x: e.x, y: e.y, t: 0, life: e.k === 'bone' ? .7 : .45 }); if (e.k === 'star') { qzSnd('star'); burst(e.x, e.y, 14, [255, 240, 170]); } else { qzSnd('hit'); burst(e.x, e.y, 8, [240, 236, 220]); } shake = Math.max(shake, .2); if (!safe && Math.hypot(d.x - e.x, (d.y - e.y) / .7) < e.r) hurtDragon({ x: e.x, y: e.y, dmg }); } }
    for (let i = Q.spk.length - 1; i >= 0; i--) { const s = Q.spk[i]; s.t += dt; if (s.t > s.life) Q.spk.splice(i, 1); }
    if (Q.band) { Q.band.t += dt; if (Q.band.t > Q.band.life) Q.band = null; }
  }
  function qzWindStart(h, n) { const Q = city.qz, d = dragon, T = TILE, dir = d.x >= h.x ? 1 : -1; Q.wind = { dir, t: 0, tel: .9, dur: 2.4 }; qzSnd('wind'); for (let i = 0; i < n; i++) Q.winds.push({ x: dir > 0 ? 31.6 * T : 49.6 * T, y0: (6.4 + i * (5.2 / Math.max(1, n - 1))) * T, y: 0, vx: dir * (130 + i % 2 * 30), t: -.9 - i * .25, ph: i * 1.7 }); }
  function updateQz(h, dt) {
    const Q = city.qz, d = dragon, T = TILE; h.t += dt; if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (h.serp) { let L = h.trail[0]; if (!L) { h.trail.unshift({ x: h.x, y: h.y }); L = h.trail[0]; } let gap = Math.hypot(h.x - L.x, h.y - L.y), n = 0; while (gap > 5 && n++ < 40) { const k = 5 / gap; L = { x: L.x + (h.x - L.x) * k, y: L.y + (h.y - L.y) * k }; h.trail.unshift(L); gap -= 5; } if (h.trail.length > 80) h.trail.length = 80; } // one point of the body every 5 px, however fast the head goes
    if (h.lock || h.dying) { h.vx = h.vy = 0; return; }
    if (!h.serp && h.hp <= h.maxHp * .5) { qzMidStart(h); return; }
    h.wt += dt; for (const k of ['cdWind', 'cdDart', 'cdFea', 'cdDive', 'cdBone']) h[k] -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, S = h.serp, go = s => { h.ws = s; h.wt = 0; h.f = 0; }; if (h.ws !== 'dive') h.face = dx < 0 ? -1 : 1; h.vx = h.vy = 0;
    if (h.ws === 'walk') {
      const CX = QZ_PX, CY = 8.7 * T; // he keeps to the centre of his plaza: the serpent circles it, the man hovers over the carved ring
      if (S) { const tx = CX + Math.cos(h.t * .7) * 120, ty = CY + Math.sin(h.t * .7) * 62, ex = tx - h.x, ey = ty - h.y, el = Math.hypot(ex, ey) || 1; h.vx = ex / el * Math.min(95, el * 2); h.vy = ey / el * Math.min(95, el * 2); }
      else { const tx = CX + Math.cos(h.t * .6) * 34 - ux * 20, ty = CY + Math.sin(h.t * .9) * 22 - uy * 14, ex = tx - h.x, ey = ty - h.y, el = Math.hypot(ex, ey) || 1, sp = Math.min(h.speed, el * 2); h.vx = ex / el * sp; h.vy = ey / el * sp; }
      if (h.wt > (S ? .6 : .8)) {
        if (S && h.cdDive <= 0) go('dive'); else if (h.cdWind <= 0) { go('wind'); qzWindStart(h, S ? 4 : 3); } else if (S && h.cdBone <= 0) go('bones'); else if (h.cdDart <= 0) go('darts'); else if (h.cdFea <= 0 && dist < 300) go('fea');
      }
    } else if (h.ws === 'wind') { if (h.wt > 1.6) { go('walk'); h.cdWind = S ? 9 : 7.5; } } // Ehécatl, the wind: he blows, you are pushed, and whirlwinds cross the plaza
    else if (h.ws === 'darts') { const n = S ? 6 : 4; // Tlahuizcalpantecuhtli, the morning star, throws darts of light
      while (h.f < n && h.wt >= h.f * .34) { h.f++; Q.tele.push({ k: 'star', x: Math.max(31.6 * T, Math.min(50 * T, d.x + d.vx * .35 + (Math.random() - .5) * 30)), y: Math.max(5.6 * T, Math.min(12.4 * T, d.y + d.vy * .35 + (Math.random() - .5) * 30)), r: 34, t: 0, life: .9 }); }
      if (h.wt > n * .34 + .5) { go('walk'); h.cdDart = S ? 4.5 : 4; } }
    else if (h.ws === 'fea') { const n = S ? 7 : 5; // a fan of quetzal feathers, sharp as blades
      if (!h.f) { h.f = 1; h.aim = Math.atan2(dy - 6, dx); Q.band = { fan: true, x: h.x, y: h.y - 10, a: h.aim, n, t: 0, life: .5 }; }
      if (h.f === 1 && h.wt > .5) { h.f = 2; for (let i = 0; i < n; i++) { const a = h.aim + (i - (n - 1) / 2) * .2; arrows.push({ x: h.x + Math.cos(a) * 12, y: h.y - 10 + Math.sin(a) * 12, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230, life: 0, dmg: h.dmg * .6, feather: true }); } qzSnd('star'); }
      if (h.wt > .95) { go('walk'); h.cdFea = S ? 3 : 2.8; } }
    else if (h.ws === 'bones') { // the bones he brought from Mictlán break out of the ground, in a row
      if (!h.f) { h.f = 1; const a = Math.atan2(dy, dx); for (let i = 0; i < 6; i++) Q.tele.push({ k: 'bone', x: Math.max(31.6 * T, Math.min(50 * T, h.x + Math.cos(a) * (56 + i * 44))), y: Math.max(5.6 * T, Math.min(12.4 * T, h.y + Math.sin(a) * (56 + i * 44))), r: 27, t: -i * .14, life: .75 }); qzSnd('rumble'); }
      if (h.wt > 1.5) { go('walk'); h.cdBone = 7; } }
    else if (h.ws === 'dive') { // the feathered serpent throws its whole body in a straight line
      if (h.wt < .3) { h.aim = Math.atan2(dy, dx); h.face = dx < 0 ? -1 : 1; } if (!h.f) { h.f = 1; Q.band = { x: h.x, y: h.y, a: 0, len: 470, t: 0, life: .95, h }; qzSnd('wind'); } if (Q.band && Q.band.h === h && h.wt < .3) Q.band.a = h.aim;
      if (h.wt > .95 && h.wt < 1.85) { h.vx = Math.cos(h.aim) * 520; h.vy = Math.sin(h.aim) * 520; if (!h.hitD && !d.dead && !d.fly && d.inv <= 0 && dist < 34) { h.hitD = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.5 }); nudge(d, Math.cos(h.aim), Math.sin(h.aim), 320, .2); shake = Math.max(shake, .5); } }
      if (h.wt > 1.85) { h.hitD = false; go('rest'); h.cdDive = 6.5; } }
    else if (h.ws === 'rest') { if (h.wt > 1.1) go('walk'); } // out of breath after the dive: this is when it hurts him most
    moveBody(h, dt, h.r); h.x = Math.max(32 * T, Math.min(49.6 * T, h.x)); h.y = Math.max(5.7 * T, Math.min(12.3 * T, h.y));
  }
  const qzTaken = (h, amt) => h.lock || h.dying ? 0 : h.ws === 'rest' ? amt * 1.25 : amt;
  function qzBub(x, y, S, dark) { // words on amate paper (or, for the smoke, on darkness)
    const txt = S.txt.slice(0, Math.max(1, Math.floor(S.t * 30))), z = view ? Math.max(1, view.w / (W * .78)) : 1; ctx.save(); ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y); ctx.font = 'bold 10px Georgia, serif'; ctx.textBaseline = 'middle';
    const words = S.txt.split(' '), lines = []; let cur = ''; for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (ctx.measureText(tr).width > 160 && cur) { lines.push(cur); cur = w; } else cur = tr; } if (cur) lines.push(cur);
    const bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 18, bh = lines.length * 12 + 10, by = y - bh / 2;
    ctx.fillStyle = dark ? 'rgba(14,6,24,.94)' : '#ead9ae'; ctx.beginPath(); ctx.roundRect(x - bw / 2, by - bh / 2, bw, bh, 3); ctx.fill(); ctx.strokeStyle = dark ? '#8a4ad0' : '#1f8a7a'; ctx.lineWidth = 1.6; ctx.stroke(); ctx.strokeStyle = dark ? 'rgba(138,74,208,.4)' : '#b5482f'; ctx.lineWidth = 1; ctx.strokeRect(x - bw / 2 + 3, by - bh / 2 + 3, bw - 6, bh - 6);
    ctx.fillStyle = dark ? 'rgba(14,6,24,.94)' : '#ead9ae'; ctx.beginPath(); ctx.moveTo(x - 4, by + bh / 2 - 1); ctx.lineTo(x, by + bh / 2 + 6); ctx.lineTo(x + 4, by + bh / 2 - 1); ctx.fill();
    ctx.fillStyle = dark ? '#d8b8ff' : '#2a1a08'; ctx.textAlign = 'left'; let left = txt.length; for (let i = 0; i < lines.length; i++) { const part = lines[i].slice(0, Math.max(0, left)); left -= lines[i].length + 1; if (part) ctx.fillText(part, x - ctx.measureText(lines[i]).width / 2, by - bh / 2 + 11 + i * 12); } ctx.restore();
  }
  function qzGround(time) { // on the floor: the light on the stairs, the warnings of each attack
    const Q = city.qz; if (!Q) return; const T = TILE;
    if (Q.ph === 1 && Q.it > .8) { // the serpent of light: seven triangles going down the edge of the stairs, down to the stone head
      const N = 8, TH = 16, topY = QZ_PY - N * TH, n = Math.min(7, Math.floor((Q.it - .8) / .48) + 1), fade = Q.it > 4.6 ? Math.max(0, 1 - (Q.it - 4.6) / 1.2) : 1; ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) { const k = i / 7, k2 = (i + 1) / 7, x1 = QZ_PX - 14 - k * 13, y1 = topY + k * (QZ_PY - topY), x2 = QZ_PX - 14 - k2 * 13, y2 = topY + k2 * (QZ_PY - topY), a = fade * (i === n - 1 ? Math.min(1, ((Q.it - .8) / .48) % 1 * 2 + .3) : 1); ctx.fillStyle = `rgba(255,236,150,${.85 * a})`; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x1 - 13 - k * 6, (y1 + y2) / 2); ctx.closePath(); ctx.fill(); }
      if (n >= 7) { const g = ctx.createRadialGradient(QZ_PX - 36, QZ_PY - 6, 2, QZ_PX - 36, QZ_PY - 6, 34); g.addColorStop(0, `rgba(140,255,210,${.9 * fade})`); g.addColorStop(1, 'rgba(140,255,210,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(QZ_PX - 36, QZ_PY - 6, 34, 0, 6.3); ctx.fill(); }
      ctx.restore();
    }
    if (Q.ph >= 1 && !city.won) { ctx.save(); ctx.strokeStyle = 'rgba(200,255,240,.35)'; ctx.lineWidth = 1.5; for (let k = 0; k < 16; k++) { const y = (5.2 + k * .5) * T + ((time * 60 + k * 37) % 16), x = 31.2 * T + Math.sin(time * 3 + k) * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y + 10); ctx.stroke(); } ctx.restore(); }
    if (Q.wind) { const Wd = Q.wind, on = Wd.t > Wd.tel, a = on ? .5 : .25 + .2 * Math.sin(time * 20); ctx.save(); ctx.strokeStyle = `rgba(220,255,245,${a})`; ctx.lineWidth = 1.6; ctx.lineCap = 'round'; for (let k = 0; k < 26; k++) { const y = (5.5 + hash(k, 3) * 7.2) * T, x = 31 * T + ((hash(k, 9) * 640 + Wd.dir * time * (on ? 520 : 120)) % 640 + 640) % 640, L = on ? 46 : 18; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Wd.dir * L, y); ctx.stroke(); } ctx.restore(); }
    for (const e of Q.tele) { if (e.t < 0) continue; const q = e.t / e.life; ctx.save(); ctx.translate(e.x, e.y); if (e.k === 'star') { ctx.fillStyle = `rgba(255,230,140,${.1 + .22 * q})`; ctx.strokeStyle = `rgba(255,236,170,${.5 + .4 * q})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, e.r, e.r * .7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + time, rr = (k % 2 ? .25 : .7) * e.r * q; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .7); } ctx.closePath(); ctx.stroke(); } else { ctx.fillStyle = `rgba(240,236,220,${.1 + .2 * q})`; ctx.strokeStyle = `rgba(240,236,220,${.4 + .5 * q})`; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(0, 0, e.r, e.r * .7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore(); }
    if (Q.band) { const B = Q.band, q = B.t / B.life; ctx.save(); ctx.translate(B.x, B.y); if (B.fan) { for (let i = 0; i < B.n; i++) { ctx.save(); ctx.rotate(B.a + (i - (B.n - 1) / 2) * .2); ctx.fillStyle = `rgba(120,255,200,${.1 + .25 * q})`; ctx.fillRect(10, -1.5, 300, 3); ctx.restore(); } } else { ctx.rotate(B.a); ctx.fillStyle = `rgba(255,80,60,${.1 + .22 * q})`; ctx.fillRect(0, -17, B.len, 34); ctx.fillStyle = `rgba(255,220,150,${.3 + .4 * q})`; ctx.fillRect(0, -1, B.len, 2); } ctx.restore(); }
  }
  function qzPicto(k, t) { // the little moving drawing of each carved stone (drawn in a 44×44 box)
    ctx.save();
    if (k === 'bones') { ctx.strokeStyle = '#f4efe2'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(8, 30); ctx.lineTo(24, 36); ctx.moveTo(22, 28); ctx.lineTo(10, 38); ctx.stroke(); const q = (t % 4) / 4, dy = Math.min(1, q * 3) * 22; if (q < .34) { ctx.fillStyle = '#d02838'; ctx.beginPath(); ctx.arc(17, 6 + dy, 2.6, 0, 6.3); ctx.fill(); } const a = Math.max(0, Math.min(1, (q - .34) * 3)); ctx.globalAlpha = a; ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(34, 18, 4, 0, 6.3); ctx.fill(); ctx.fillRect(31, 22, 6, 10); ctx.fillRect(29, 23, 2, 7); ctx.fillRect(37, 23, 2, 7); ctx.fillRect(31, 32, 2, 6); ctx.fillRect(35, 32, 2, 6); }
    else if (k === 'maize') { const q = (t % 4) / 4, ax = 4 + Math.min(1, q * 2) * 16; ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(ax, 34, 4, 2.6, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(ax + 5, 33, 2.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(ax + 4, 28.5, 2.4, 0, 6.3); ctx.fill(); const g = Math.max(0, Math.min(1, (q - .5) * 2.4)); ctx.strokeStyle = '#3f9a3a'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(33, 38); ctx.lineTo(33, 38 - g * 28); ctx.stroke(); if (g > .4) { ctx.beginPath(); ctx.moveTo(33, 28); ctx.quadraticCurveTo(26, 22, 24, 26); ctx.moveTo(33, 24); ctx.quadraticCurveTo(40, 18, 42, 22); ctx.stroke(); } if (g > .8) { ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.ellipse(33, 14, 3.4, 6, 0, 0, 6.3); ctx.fill(); } }
    else { ctx.fillStyle = '#d9a82a'; ctx.beginPath(); ctx.arc(22, 26, 13, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0c0812'; ctx.beginPath(); ctx.arc(22, 26, 10.5, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(200,170,255,.5)'; ctx.fillRect(17, 23, 3, 2); ctx.fillRect(24, 23, 3, 2); ctx.fillRect(19, 30, 6, 1.5); for (let i = 0; i < 4; i++) { const q = ((t * .5 + i * .25) % 1); ctx.fillStyle = `rgba(90,70,110,${.6 * (1 - q)})`; ctx.beginPath(); ctx.arc(22 + Math.sin(q * 6 + i) * 6, 14 - q * 14, 3 + q * 4, 0, 6.3); ctx.fill(); } }
    ctx.restore();
  }
  function qzWorld(time) { // over everything: the carved stones' stories, whirlwinds, falling darts, bones, the mirror, the smoke, the star
    const Q = city.qz; if (!Q) return; const T = TILE;
    for (const p of Q.panels) if (p.a > .02) { const w = 196, hgt = 62, x = Math.max(view.x + 4, Math.min(view.x + view.w - w - 4, p.x - w / 2)), y = 5 * T - 86 - (1 - p.a) * 8; ctx.save(); ctx.globalAlpha = p.a; ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x + 3, y + 4, w, hgt); ctx.fillStyle = '#ead9ae'; ctx.fillRect(x, y, w, hgt); ctx.strokeStyle = '#b5482f'; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, w - 2, hgt - 2); ctx.strokeStyle = '#1f8a7a'; ctx.lineWidth = 1; ctx.strokeRect(x + 4, y + 4, w - 8, hgt - 8); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x + 8, y + 8, 46, 46); ctx.save(); ctx.translate(x + 9, y + 9); qzPicto(p.k, p.t); ctx.restore();
      ctx.font = 'bold 8.5px Georgia, serif'; ctx.fillStyle = '#2a1a08'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; const words = p.txt.slice(0, Math.floor(p.t * 45)).split(' '); let cur = '', ly = y + 9; for (const wd of words) { const tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > 128 && cur) { ctx.fillText(cur, x + 60, ly); ly += 10; cur = wd; } else cur = tr; } if (cur) ctx.fillText(cur, x + 60, ly); ctx.restore(); }
    for (const w of Q.winds) { if (w.t < 0) continue; ctx.save(); ctx.translate(w.x, w.y); ctx.strokeStyle = 'rgba(225,255,245,.8)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (let k = 0; k < 5; k++) { const yy = 8 - k * 9, rr = 5 + k * 4.5, a0 = time * 9 + k * 1.3; ctx.beginPath(); ctx.ellipse(Math.sin(time * 5 + k) * 2, yy, rr, rr * .34, 0, a0, a0 + 4.4); ctx.stroke(); } ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const e of Q.tele) if (e.k === 'star' && e.t > 0) { const q = e.t / e.life, sy = e.y - (1 - q * q) * 330, sx = e.x + (1 - q * q) * 60; ctx.strokeStyle = `rgba(255,240,180,${.25 + .5 * q})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 14, sy - 46); ctx.stroke(); const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 12); g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 12, 0, 6.3); ctx.fill(); }
    for (const s of Q.spk) if (s.k === 'star') { const q = s.t / s.life; ctx.strokeStyle = `rgba(255,240,180,${1 - q})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(s.x, s.y, 12 + q * 34, (12 + q * 34) * .7, 0, 0, 6.3); ctx.stroke(); } ctx.restore();
    for (const s of Q.spk) if (s.k === 'bone') { const q = s.t / s.life, up = Math.min(1, q * 5) * (q > .7 ? Math.max(0, 1 - (q - .7) / .3) : 1); ctx.fillStyle = '#f0ecdc'; ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1; for (let k = -2; k <= 2; k++) { const hh = (26 - Math.abs(k) * 5) * up; ctx.beginPath(); ctx.moveTo(s.x + k * 8 - 3.5, s.y + 4); ctx.lineTo(s.x + k * 8 + k * 1.5, s.y + 4 - hh); ctx.lineTo(s.x + k * 8 + 3.5, s.y + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
    if (Q.mirror && Q.mirror.k > 0) { const M = Q.mirror; ctx.save(); ctx.globalAlpha = M.k; ctx.translate(M.x, M.y + Math.sin(time * 2) * 2); ctx.fillStyle = '#d9a82a'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0a0612'; ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, 6.3); ctx.fill(); ctx.fillStyle = `rgba(255,60,60,${.5 + .4 * Math.sin(time * 9)})`; ctx.fillRect(-6, -3, 4, 2.4); ctx.fillRect(2, -3, 4, 2.4); ctx.strokeStyle = 'rgba(255,90,90,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(-3, 3.5); ctx.lineTo(0, 5); ctx.lineTo(3, 3.5); ctx.lineTo(6, 5); ctx.stroke(); ctx.restore(); } // in the mirror: a monster's face
    if (Q.smoke && Q.smoke.k > 0) { const S = Q.smoke; ctx.save(); for (let i = 0; i < 9; i++) { const a = time * 1.3 + i * .7, r = 10 + (i % 3) * 5; ctx.fillStyle = `rgba(${26 + i * 3},14,${44 + i * 4},${.5 * S.k})`; ctx.beginPath(); ctx.arc(S.x + Math.cos(a) * 12, S.y + Math.sin(a * 1.3) * 9 - i * 2.4, r, 0, 6.3); ctx.fill(); } ctx.fillStyle = `rgba(220,160,255,${S.k})`; ctx.fillRect(S.x - 6, S.y - 4, 4, 2); ctx.fillRect(S.x + 2, S.y - 4, 4, 2); ctx.restore(); if (Q.sv) qzBub(S.x, S.y - 34, Q.sv, true); }
    if (Q.star) { const S = Q.star, tw = .75 + .25 * Math.sin(time * 6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(S.x, S.y, 0, S.x, S.y, 46); g.addColorStop(0, `rgba(255,255,240,${tw})`); g.addColorStop(.2, `rgba(255,236,170,${.6 * tw})`); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(S.x, S.y, 46, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,250,220,${tw})`; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4, L = k % 2 ? 14 : 30; ctx.beginPath(); ctx.moveTo(S.x - Math.cos(a) * L, S.y - Math.sin(a) * L); ctx.lineTo(S.x + Math.cos(a) * L, S.y + Math.sin(a) * L); ctx.stroke(); } ctx.restore(); }
  }
  function qzSeg(x, y, r, i, t, lift) { // one piece of the serpent's body: green scales, a turquoise belly, feathers on both sides
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x, y + 10, r * .9, r * .34, 0, 0, 6.3); ctx.fill(); y -= lift;
    for (const sd of [-1, 1]) { ctx.fillStyle = i % 2 ? '#e0483c' : '#2fb89a'; ctx.beginPath(); ctx.moveTo(x, y - sd * r * .5); ctx.lineTo(x - r * .9 + Math.sin(t * 6 + i) * 2, y - sd * (r + 7)); ctx.lineTo(x + r * .5, y - sd * r * .7); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = i % 2 ? '#2f9a4a' : '#3fb85a'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill(); ctx.fillStyle = '#7fe8d0'; ctx.beginPath(); ctx.ellipse(x, y + r * .35, r * .6, r * .4, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(10,60,30,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * .6, 3.6, 5.8); ctx.stroke();
  }
  function drawQzHero(h, time) {
    const f = h.face || -1, t = h.t || 0, al = h.fadeA === undefined ? 1 : h.fadeA; ctx.save(); ctx.globalAlpha = al;
    if (h.serp) { // the Feathered Serpent
      const lift = 22 + Math.sin(t * 3) * 3 - (h.dying ? Math.min(22, (city.qz.et || 0) * 18) : 0), P = h.trail, a = h.ws === 'dive' ? h.aim : Math.atan2((P[2] ? P[0].y - P[2].y : 0), (P[2] ? P[0].x - P[2].x : f));
      for (let i = 17; i >= 1; i--) { const p = P[Math.min(P.length - 1, i * 3)] || { x: h.x - f * i * 9, y: h.y }; qzSeg(p.x + (P.length < i * 3 ? -f * (i * 3 - P.length) * 3 : 0), p.y + Math.sin(t * 5 + i * .8) * 3, Math.max(4.5, 13 - i * .5), i, t, lift); }
      ctx.fillStyle = 'rgba(0,0,0,.24)'; ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 16, 6, 0, 0, 6.3); ctx.fill();
      ctx.save(); ctx.translate(h.x, h.y - lift); ctx.rotate(a); if (Math.cos(a) < 0) ctx.scale(1, -1);
      for (let k = 0; k < 9; k++) { const fa = Math.PI + (k - 4) * .26, L = 26 + (k % 2) * 8 + Math.sin(t * 7 + k) * 2; ctx.fillStyle = ['#2fb89a', '#3fb85a', '#e0483c', '#f2c230'][k % 4]; ctx.beginPath(); ctx.moveTo(Math.cos(fa - .12) * 8, Math.sin(fa - .12) * 8); ctx.lineTo(Math.cos(fa) * L, Math.sin(fa) * L); ctx.lineTo(Math.cos(fa + .12) * 8, Math.sin(fa + .12) * 8); ctx.closePath(); ctx.fill(); } // the ruff of feathers
      ctx.fillStyle = '#3fb85a'; ctx.beginPath(); ctx.ellipse(4, 0, 17, 12, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2f9a4a'; ctx.beginPath(); ctx.ellipse(17, 1, 10, 7.5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#7fe8d0'; ctx.beginPath(); ctx.ellipse(8, 6, 13, 4.5, 0, 0, 6.3); ctx.fill();
      ctx.fillStyle = h.ws === 'rest' ? '#9a9a7a' : '#ffe040'; ctx.beginPath(); ctx.ellipse(9, -5, 3.6, 2.8, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(9, -6.6, 1.6, 3.6); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(20, 5); ctx.lineTo(22, 11); ctx.lineTo(24, 5); ctx.fill(); ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(16, 11); ctx.lineTo(18, 6); ctx.fill();
      ctx.strokeStyle = '#e0483c'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(26, 2); ctx.lineTo(33 + Math.sin(t * 14) * 2, 2); ctx.lineTo(37, -1); ctx.moveTo(33, 2); ctx.lineTo(37, 5); ctx.stroke(); ctx.restore();
    } else { // the man: Ce Ácatl Topiltzin, lord of the wind, with his fan of quetzal feathers and the cut-shell jewel of the wind on his chest
      const kn = h.kneel || 0, bob = Math.sin(t * 2.4) * 2 * (1 - kn); ctx.translate(h.x, h.y); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 10, 12, 4, 0, 0, 6.3); ctx.fill();
      { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -12, 4, 0, -12, 50); g.addColorStop(0, `rgba(90,255,200,${.2 + Math.sin(t * 3) * .05})`); g.addColorStop(1, 'rgba(90,255,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -12, 50, 0, 6.3); ctx.fill(); ctx.restore(); }
      ctx.scale(1.5 * f, 1.5); ctx.translate(0, -4 + bob * .5 + kn * 7);
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * .3, L = 17 + (k % 2) * 4 + Math.sin(t * 4 + k) * 1.2; ctx.fillStyle = ['#2fb89a', '#3fb85a', '#2f9a4a'][k % 3]; ctx.beginPath(); ctx.moveTo(Math.cos(a - .1) * 4, -14 + Math.sin(a - .1) * 4); ctx.lineTo(Math.cos(a) * L, -14 + Math.sin(a) * L); ctx.lineTo(Math.cos(a + .1) * 4, -14 + Math.sin(a + .1) * 4); ctx.closePath(); ctx.fill(); } // the headdress
      ctx.fillStyle = '#2f9a4a'; ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(-11 + Math.sin(t * 4) * 1.5, 8); ctx.lineTo(-3, 6); ctx.closePath(); ctx.fill(); // feather cape
      ctx.fillStyle = '#a8683c'; ctx.fillRect(-3.5, 4, 2.6, 6 * (1 - kn * .6)); ctx.fillRect(1, 4, 2.6, 6 * (1 - kn * .6));
      ctx.fillStyle = '#f4efe2'; ctx.beginPath(); ctx.roundRect(-5.5, -7, 11, 12, 2); ctx.fill(); ctx.fillStyle = '#1f8a7a'; ctx.fillRect(-5.5, 3, 11, 2); ctx.fillStyle = '#e0483c'; ctx.fillRect(-5.5, -7, 11, 1.6);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(0, -1.5, 2.8, 0, 5); ctx.stroke(); ctx.fillStyle = '#d9a82a'; ctx.beginPath(); ctx.arc(0, -1.5, .9, 0, 6.3); ctx.fill(); // the jewel of the wind
      ctx.fillStyle = '#a8683c'; ctx.beginPath(); ctx.arc(0, -11, 4.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#e0483c'; ctx.fillRect(-4.4, -14.6, 8.8, 2.2); ctx.fillStyle = '#2fb8c8'; ctx.fillRect(-4.4, -12.6, 8.8, 1.2); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -11.4, 1.3, 1.5); ctx.fillStyle = '#2fb8c8'; ctx.beginPath(); ctx.arc(-4.2, -10, 1.3, 0, 6.3); ctx.fill();
      const cast = h.ws === 'wind' || h.ws === 'darts' || h.ws === 'fea' || h.ws === 'bones' ? 1 : 0; ctx.strokeStyle = '#7a4a22'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(6, 8 - cast * 6); ctx.lineTo(7, -12 - cast * 6); ctx.quadraticCurveTo(8, -18 - cast * 6, 12, -15 - cast * 6); ctx.stroke(); ctx.fillStyle = '#a8683c'; ctx.fillRect(4.6, -3 - cast * 5, 2.6, 2.6);
    }
    ctx.restore();
    if (h.sy) qzBub(h.x, h.y - (h.serp ? 62 : 66), h.sy, false);
  }
  function drawQzWarrior(h) { // the warriors of his people: jaguar warriors (sword of obsidian), eagle warriors (the tough ones) and dart-throwers
    const dead = h.state === 'dead', f = h.face || -1, t = h.t || 0, walk = (Math.abs(h.vx) + Math.abs(h.vy)) > 8, sw = walk ? Math.sin(t * 10) : 0, eagle = h.type === 'squire', arch = h.type === 'archer' || h.type === 'healer';
    ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.28 * f, 1.28); if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2.5); ctx.rotate(1.5); ctx.translate(0, 2); } else { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 8, 9, 3.2, 0, 0, 6.3); ctx.fill(); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6;
    const suit = eagle ? '#7a5a3a' : arch ? '#a8683c' : '#e8b83a';
    ctx.fillStyle = suit; ctx.fillRect(-4, 2, 2.6, 6 + sw * 1.5); ctx.fillRect(1.4, 2, 2.6, 6 - sw * 1.5); ctx.beginPath(); ctx.roundRect(-5, -6, 10, 10, 2); ctx.fill();
    if (!eagle && !arch) { ctx.fillStyle = '#2a1a10'; for (const [sx, sy] of [[-3, -4], [1, -2], [-2, 1], [3, -5], [2, 5], [-3, 6]]) ctx.fillRect(sx, sy, 1.5, 1.5); } // jaguar spots
    if (arch) { ctx.fillStyle = '#f4efe2'; ctx.fillRect(-5, 1, 10, 3.4); ctx.fillStyle = '#e0483c'; ctx.fillRect(-5, 1, 10, 1); } // loincloth
    if (eagle) { ctx.fillStyle = '#5a4026'; for (let k = 0; k < 3; k++) ctx.fillRect(-5, -5 + k * 3, 10, 1.2); }
    ctx.fillStyle = '#a8683c'; ctx.beginPath(); ctx.arc(0, -10, 4.2, 0, 6.3); ctx.fill();
    if (eagle) { ctx.fillStyle = '#7a5a3a'; ctx.beginPath(); ctx.arc(0, -11, 5, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.moveTo(3, -12); ctx.lineTo(9, -10); ctx.lineTo(3, -9); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-5, -12, 3, 1.4); }
    else if (!arch) { ctx.fillStyle = '#e8b83a'; ctx.beginPath(); ctx.arc(0, -11, 5, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.arc(-3.4, -15, 1.6, 0, 6.3); ctx.arc(3.4, -15, 1.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a1a10'; ctx.fillRect(-2, -14, 1.4, 1.4); ctx.fillRect(1.6, -13, 1.4, 1.4); }
    else { ctx.fillStyle = '#e0483c'; ctx.fillRect(-4.4, -13, 8.8, 1.8); for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#2fb89a', '#3fb85a', '#f2c230'][k]; ctx.beginPath(); ctx.moveTo(-3 + k * 3, -13); ctx.lineTo(-3.6 + k * 3, -20 + Math.sin(t * 4 + k)); ctx.lineTo(-1.6 + k * 3, -13); ctx.fill(); } }
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -10.4, 1.4, 1.5);
    if (arch) { const aim = h.state === 'aim' ? Math.min(1, h.st / .5) : 0; ctx.save(); ctx.translate(-1, -6); ctx.rotate(-.4 - aim * 1.1); ctx.fillStyle = '#7a4a22'; ctx.fillRect(0, -.8, 13, 1.6); ctx.fillStyle = '#d8d0c0'; ctx.fillRect(4, -3, 12, 1); ctx.fillStyle = '#e0483c'; ctx.fillRect(3, -3.6, 3, 2.2); ctx.restore(); } // the atlatl and its dart
    else { ctx.save(); ctx.translate(5, -1); ctx.fillStyle = eagle ? '#2fb8c8' : '#e0483c'; ctx.strokeStyle = '#f2c230'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2c230'; ctx.fillRect(-1, -1, 2, 2); for (let k = 0; k < 4; k++) { ctx.fillStyle = '#3fb85a'; ctx.fillRect(-4 + k * 2.4, 5, 1.6, 3.4); } ctx.restore();
      const ang = h.state === 'windup' ? -1.6 * Math.min(1, h.st / .3) : h.state === 'swing' ? -1.6 + 3 * Math.min(1, h.st / .12) : .5; ctx.save(); ctx.translate(-4, -2); ctx.rotate(ang); ctx.fillStyle = '#7a4a22'; ctx.fillRect(0, -1.2, 15, 2.4); ctx.fillStyle = '#16121c'; for (let k = 0; k < 4; k++) { ctx.fillRect(4 + k * 2.8, -2.8, 2, 1.6); ctx.fillRect(4 + k * 2.8, 1.2, 2, 1.6); } ctx.restore(); } // the macuahuitl: a wooden sword edged with obsidian
    ctx.restore();
    if (!dead) { const w = eagle ? 26 : 20, k = Math.max(0, h.hp / h.maxHp), by = h.y - 32; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * k, 2); if (h.state === 'windup' || h.state === 'aim') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 2); } }
  }
  function qzCard(a, big, sub, yk) { // the title card: turquoise and gold, with a stepped fret on both sides
    const cx = W / 2, cy = H * (yk || .17); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 30px Georgia, serif'; const fs = Math.min(36, 30 * (W - 70) / ctx.measureText(big).width); ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText(big).width;
    for (const dy of [-fs * .85, fs * .85 + 20]) { ctx.strokeStyle = '#d9a82a'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = -tw / 2; x < tw / 2 - 5; x += 12) { ctx.moveTo(cx + x, cy + dy + 4); ctx.lineTo(cx + x, cy + dy - 2); ctx.lineTo(cx + x + 6, cy + dy - 2); ctx.lineTo(cx + x + 6, cy + dy + 1); ctx.lineTo(cx + x + 3, cy + dy + 1); } ctx.stroke(); }
    const g = ctx.createLinearGradient(0, cy - fs / 2, 0, cy + fs / 2); g.addColorStop(0, '#d8fff2'); g.addColorStop(.5, '#3fd0b0'); g.addColorStop(1, '#0d7a68'); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(8,30,24,.95)'; ctx.strokeText(big, cx, cy); ctx.fillStyle = g; ctx.fillText(big, cx, cy);
    ctx.font = `italic ${Math.round(Math.min(15, fs * .5))}px Georgia, serif`; ctx.fillStyle = '#000'; ctx.fillText(sub, cx + 1, cy + fs * .85 + 37); ctx.fillStyle = '#ffe9a8'; ctx.fillText(sub, cx, cy + fs * .85 + 36); ctx.restore();
  }
  function qzHud(top) {
    const Q = city && city.qz; if (!Q) return; const t = Q.ph === 1 ? Q.it : Q.ph === 3 ? Q.mt : Q.ph === 5 ? Q.et : -1;
    if (t >= 0) { const bh = H * .1 * Math.min(1, t / .8); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (Q.ph === 1 && t > 4.6 && t < 10.6) qzCard(Math.min(1, (t - 4.6) / .8) * Math.min(1, (10.6 - t) / .6), 'QUETZALCÓATL', 'La Serpiente Emplumada', .74);
    if (Q.ph === 5 && t > 17 && t < 20.8) qzCard(Math.min(1, (t - 17) / .8) * Math.min(1, (20.8 - t) / .6), 'TLAHUIZCALPANTECUHTLI', 'El Lucero del Alba', .46);
  }
  function qzHudBar(top) { // his bar: green and turquoise, with a feather at each end
    const h = city.qz && city.qz.h; if (!h || h.state === 'dead') return; const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = top + 176, k = Math.max(0, h.hp / h.maxHp);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#000'; ctx.fillText('QUETZALCÓATL', W / 2 + 1, top + 159); ctx.fillStyle = '#7ff0d4'; ctx.fillText('QUETZALCÓATL', W / 2, top + 158); ctx.font = 'italic 9px Georgia, serif'; ctx.fillStyle = '#ffe9a8'; ctx.fillText(h.serp ? 'La Serpiente Emplumada' : 'Ehécatl, Señor del Viento', W / 2, top + 170);
    ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#d9a82a'; ctx.lineWidth = 1.5; ctx.stroke(); const g = ctx.createLinearGradient(x, 0, x + bw, 0); g.addColorStop(0, h.serp ? '#b5302a' : '#1f8a4a'); g.addColorStop(1, h.serp ? '#f2c230' : '#3fd0b0'); ctx.fillStyle = '#0c2018'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x, y, bw * k, 2); ctx.fillStyle = k > .5 ? '#ffe9a8' : 'rgba(255,255,255,.35)'; ctx.fillRect(x + bw * .5 - .5, y - 1, 1.6, 11);
    for (const sd of [-1, 1]) { const ex = W / 2 + sd * (bw / 2 + 6); ctx.fillStyle = '#2fb89a'; ctx.beginPath(); ctx.moveTo(ex, y + 4.5); ctx.quadraticCurveTo(ex + sd * 10, y - 6, ex + sd * 20, y + 4.5); ctx.quadraticCurveTo(ex + sd * 10, y + 13, ex, y + 4.5); ctx.fill(); ctx.strokeStyle = '#0d5a4a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ex, y + 4.5); ctx.lineTo(ex + sd * 20, y + 4.5); ctx.stroke(); }
    ctx.restore();
  }
  registerMap({ id: 'quetzal', name: 'Templo de Quetzalcóatl', label: 'Templo de Quetzalcóatl', ico: '🪶', boss: 'Quetzalcóatl, la Serpiente Emplumada', region: 'Tierras de leyenda', level: 90, xp: 2900, wave: 56,
    grid: () => QUETZAL, paint: m => drawQzTiles(m), fights: [[11, ['knight', 'knight', 'archer']], [20, ['knight', 'squire', 'archer']], [28, ['knight', 'archer', 'knight', 'squire']]], start: { x: 2.6, y: 8.5 }, testStart: { x: 30, y: 8.5 }, greeting: 'Templo de Quetzalcóatl: la selva guarda silencio', bg: '#0e2412',
    light: () => 'rgba(22,10,44,0.26)', wide: () => !!(city && city.qz && (city.qz.ph === 2 || city.qz.ph === 4)), torches: () => [33, 48].flatMap((c, i) => [{ x: c * TILE, y: 5.9 * TILE, lit: true, t: i }, { x: c * TILE, y: 12.1 * TILE, lit: true, t: i + .5 }]),
    onEnter: () => qzEnter(), update: dt => qzUpdate(dt), drawGround: time => qzGround(time), drawWorld: time => qzWorld(time), drawHud: top => qzHud(top) });
