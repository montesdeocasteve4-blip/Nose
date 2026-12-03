  // ===== Cenit (viaje): una ciudad en ruinas, la policía que no puede detenerlo y un "héroe" que decidió corregir el mundo. Va antes del Olimpo =====
  // La escena: intro (policía y rayos láser) -> frase suelta -> el dragón llega volando -> discurso -> aterrizaje y nombre -> combate AÉREO (el dragón vuela todo el combate) -> final.
  const CN_C = 46, CN_R = 20, CN_HX = 24.5 * 32, CN_HY = 11 * 32, CN_HFLY = 64, CN_BY = 4.75 * 32;
  const CN_X0 = 4 * 32, CN_X1 = 42 * 32, CN_Y0 = 5.2 * 32, CN_Y1 = 16.6 * 32;
  const CN_GRID = (() => { const g = []; for (let y = 0; y < CN_R; y++) { let r = ''; for (let x = 0; x < CN_C; x++) r += (x < 2 || x >= CN_C - 2 || y < 4 || y >= CN_R - 2) ? '#' : '.'; g.push(r); } return g; })();
  const cnEase = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  const cnLv = () => BOSS_LV.cenit || 530, cnDmg = () => bossDmgAt(cnLv()), cnBossHp = () => bossPool(cnLv(), 85);
  const cnSeg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(px - (ax + dx * k), py - (ay + dy * k)); };
  const CN_SAY0 = ['Este mundo no necesita un salvador... solo necesita ser corregido.'];
  const CN_SAY = ['Jamás esperé que lo que llegaría frente a mí fuera... un dragón.', 'Y aun así, a pesar de tu apariencia, no me atreveré a subestimarte.', 'A mí también me subestimaron en su momento. Todos se rieron.', 'Ahora soy el símbolo de terror que todos deberán temer.', 'Ven. Demuéstrame qué clase de ser eres.'];
  const CN_OUT = ['Hice bien en no subestimarte...', 'Al menos caeré sabiendo que este mundo tiene seres tan impresionantes como tú.'];
  const cnFresh = () => ({ ph: 'intro', t: 0, it: 0, at: 0, lt: 0, et: 0, talk: false, lines: null, line: 0, typed: 0, doneT: 0, onEnd: null, fade: 1, flash: 0, bars: 0, card: 0, boss: null, atks: [], rub: [], rings: [], bolts: [], dAirT: CN_HFLY, gT: 0, pf: false, decals: [], bul: [], props: [], cracks: [], waves: [], tx: 0, ty: 0, hint: 0, cars: [], cops: [], bld: [], fx: [], bub: null, once: {}, bt: { x: 0, y: 0 }, bOn: 0, down: null, sx: 0, sy: 0, sr: 90, dx0: 0, won: false });
  const CN = cnFresh();
  function cnReset() { heroes = heroes.filter(o => !o.cn); if (dragon) dragon.air = 0; const f = cnFresh(); for (const k of Object.keys(CN)) if (!(k in f)) delete CN[k]; Object.assign(CN, f); cnScene(); cine = { t: 0, x: 28.6 * 32, y: 7.9 * 32, len: 99999 }; }
  function cnOnce(k, t, at, fn) { if (t >= at && !CN.once[k]) { CN.once[k] = 1; fn(); } }
  function cnScene() {
    const K = CN, T = 32;
    K.cars = [[27.4, 9.5], [29.2, 11.9], [31, 10.3]].map(([x, y], i) => ({ x: x * T, y: y * T, dead: false, dt: 0, ph: i * 1.7 }));
    K.cops = []; for (let i = 0; i < 7; i++) K.cops.push({ x: (32 + (i % 4) * .8 + (i > 3 ? .4 : 0)) * T, y: (8.9 + Math.floor(i / 4) * 1.5 + (i % 3) * .6) * T, st: 'aim', v: 0, cd: .2 + Math.random() * .6, shot: 0, delay: Math.random() * .5, vy: 0 });
    const mk = (k, x, y, hp, o) => Object.assign({ k, x: x * T, y: y * T, hp, maxHp: hp, dead: false, st: 'idle', fh: 0, lt: 0, fall: 0, seed: Math.floor(x * 7 + y * 3), burn: 0 }, o || {});
    K.props = []; for (const [x, y] of [[10.5, 8.6], [17.5, 14.2], [38, 8], [36, 14.6]]) K.props.push(mk('car', x, y, 40, { col: ['#3f7fd0', '#d0a53f', '#4fa56a', '#b04a4a'][K.props.length % 4] }));
    for (const x of [6, 11, 16, 20.5, 37, 41]) K.props.push(mk('lamp', x, 6.1, 16)); for (const [x, y] of [[8, 15.8], [13.5, 15.6], [39.5, 15.5]]) K.props.push(mk('bench', x, y, 16)); for (const [x, y] of [[19, 10.4], [34, 12]]) K.props.push(mk('barrel', x, y, 20));
    K.bld = [[24.6, 3.4, 122], [28.3, 3.6, 136], [32, 3.4, 114], [35.7, 3.6, 128]].map(([cx, w, h], i) => ({ x: cx * T, w: w * T, h0: h, fall: 0, going: false, seed: i * 7 + 3 }));
  }
  // ---------- sonidos ----------
  function cnSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(), s = t + (dl || 0); o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(18, f1), s + dur); g.gain.setValueAtTime(.001, s); g.gain.linearRampToValueAtTime(vol, s + Math.min(.05, dur * .2)); g.gain.exponentialRampToValueAtTime(.001, s + dur); o.connect(g); g.connect(out); o.start(s); o.stop(s + dur + .05); };
      if (kind === 'shot') { tone('square', 700, 90, .07, .04); }
      else if (kind === 'ping') { tone('triangle', 2400, 1800, .12, .035); }
      else if (kind === 'laser') { tone('sawtooth', 900, 260, .7, .05); tone('square', 1800, 500, .5, .02); }
      else if (kind === 'boom') { tone('sine', 120, 30, .8, .22); tone('sawtooth', 260, 40, .5, .08); }
      else if (kind === 'crash') { tone('sawtooth', 160, 28, 1.1, .14); tone('square', 90, 26, 1.3, .08, .12); }
      else if (kind === 'warn') { tone('square', 520, 520, .08, .035); tone('square', 780, 780, .1, .035, .1); }
      else if (kind === 'whoosh') { tone('sawtooth', 200, 1200, .35, .035); }
      else if (kind === 'rumble') { tone('sawtooth', 70, 38, 1, .1); }
      else if (kind === 'flyin') { tone('sawtooth', 260, 900, .9, .03); }
    } catch (e) {}
  }
  function cnVoice() { try { if (!music.ac || music.ac.state !== 'running' || cfg.sfx === false) return; jmTone('triangle', 150 + Math.random() * 34, music.ac.currentTime, .05, .04, { a: .005 }); } catch (e) {} }
  // ---------- el mapa (se pinta una vez) ----------
  function drawCenitTiles(m) {
    const real = ctx; ctx = m; try {
      const W2 = CN_C * 32, T = 32, sky = m.createLinearGradient(0, 0, 0, 4 * T); sky.addColorStop(0, '#24101a'); sky.addColorStop(.6, '#6a2c22'); sky.addColorStop(1, '#a8532a'); m.fillStyle = sky; m.fillRect(0, 0, W2, 4 * T + 12);
      const sun = m.createRadialGradient(W2 * .62, 3.4 * T, 4, W2 * .62, 3.4 * T, 190); sun.addColorStop(0, 'rgba(255,190,110,.55)'); sun.addColorStop(1, 'rgba(255,120,60,0)'); m.fillStyle = sun; m.fillRect(0, 0, W2, 4 * T + 12);
      for (let i = 0; i < 34; i++) { const x = i * 46 - 30 + hash(i, 1) * 20, w = 30 + hash(i, 2) * 34, h = 36 + hash(i, 3) * 70, top = 4 * T - h; m.fillStyle = i % 2 ? '#2a161c' : '#341c20'; m.beginPath(); m.moveTo(x, 4 * T + 8); m.lineTo(x, top + hash(i, 4) * 12); m.lineTo(x + w * .4, top - hash(i, 5) * 10); m.lineTo(x + w * .7, top + hash(i, 6) * 18); m.lineTo(x + w, top + 6); m.lineTo(x + w, 4 * T + 8); m.fill(); for (let k = 0; k < 4; k++) if (hash(i, 9 + k) > .72) { m.fillStyle = 'rgba(255,190,100,.55)'; m.fillRect(x + 5 + hash(i, 20 + k) * (w - 12), top + 16 + hash(i, 30 + k) * (h - 26), 3, 4); } }
      for (let i = 0; i < 16; i++) { const x = hash(i, 50) * W2, y = 6 + hash(i, 51) * 90; m.fillStyle = 'rgba(30,14,18,.28)'; m.beginPath(); m.ellipse(x, y, 70 + hash(i, 52) * 80, 14 + hash(i, 53) * 16, 0, 0, 6.3); m.fill(); }
      for (let y = 4; y < CN_R; y++) for (let x = 0; x < CN_C; x++) {
        const r = hash(x, y), wall = CN_GRID[y][x] === '#'; let b = 56 + r * 14;
        if (y < 6) { b += 22; m.fillStyle = `rgb(${b + 8},${b + 2},${b + 6})`; } else m.fillStyle = `rgb(${b},${b},${b + 6})`;
        if (wall && y >= 18) m.fillStyle = `rgb(${34 + r * 12},${30 + r * 10},${34 + r * 12})`;
        m.fillRect(x * T, y * T, T, T);
        if (y < 6 && !wall) { m.strokeStyle = 'rgba(0,0,0,.22)'; m.lineWidth = 1; m.strokeRect(x * T + .5, y * T + .5, T - 1, T - 1); }
        if (r > .93 && !wall) { m.strokeStyle = 'rgba(10,10,14,.6)'; m.lineWidth = 1.5; m.beginPath(); const cx = x * T + 6, cy = y * T + 6; m.moveTo(cx, cy); m.lineTo(cx + 9, cy + 7); m.lineTo(cx + 6, cy + 17); m.lineTo(cx + 16, cy + 22); m.stroke(); }
      }
      m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(0, 6 * T - 3, W2, 5); // el bordillo de la acera
      for (let x = 2; x < 44; x++) if (x % 3 !== 2) { m.fillStyle = 'rgba(214,176,70,.5)'; m.fillRect(x * T + 4, 11 * T + 12, 22, 4); }
      for (let i = 0; i < 4; i++) { const cx = (11 + i * 2) * T; m.fillStyle = 'rgba(220,220,230,.28)'; m.fillRect(cx, 14 * T, 20, 2.6 * T); }
      for (const [cx, cy, rr] of [[8, 9, 46], [14.5, 13.8, 38], [20, 7.4, 30], [37, 14.2, 50], [41, 8.4, 34], [27.5, 15.2, 28]]) { const x = cx * T, y = cy * T; m.fillStyle = 'rgba(12,10,14,.7)'; m.beginPath(); m.ellipse(x, y, rr, rr * .62, 0, 0, 6.3); m.fill(); m.strokeStyle = 'rgba(95,90,100,.8)'; m.lineWidth = 3; m.stroke(); for (let k = 0; k < 7; k++) { const a = k * .9, l = rr * (1.1 + hash(k, cx) * .5); m.strokeStyle = 'rgba(10,8,12,.6)'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(x + Math.cos(a) * rr * .9, y + Math.sin(a) * rr * .55); m.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .6); m.stroke(); } }
      for (let i = 0; i < 90; i++) { const x = (2.5 + hash(i, 70) * 41) * T, y = (4.8 + hash(i, 71) * 12.8) * T, s = 3 + hash(i, 72) * 6; m.fillStyle = hash(i, 73) > .5 ? 'rgba(88,84,94,.95)' : 'rgba(62,58,68,.95)'; m.beginPath(); m.moveTo(x, y); m.lineTo(x + s, y - s * .6); m.lineTo(x + s * 1.6, y + s * .3); m.lineTo(x + s * .5, y + s * .8); m.fill(); }
      for (let i = 0; i < 38; i++) { const x = (2.2 + hash(i, 80) * 41.6) * T, y = (4.9 + hash(i, 81) * 12.6) * T; m.fillStyle = 'rgba(190,230,255,.55)'; m.fillRect(x, y, 2, 2); }
      for (let x = 2; x < 44; x += 3) { const r = hash(x, 91), s = 22 + r * 26, h = 6 + r * 14; m.fillStyle = '#26232c'; m.beginPath(); m.moveTo(x * T, 18 * T + 6); m.lineTo(x * T + s * .5, 18 * T - h); m.lineTo(x * T + s, 18 * T + 6); m.fill(); }
      for (const side of [0, 1]) for (let y = 4; y < 18; y++) { const x0 = side ? 44 * T : 0, w = 2 * T; const g = m.createLinearGradient(side ? x0 : x0 + w, 0, side ? x0 + w : x0, 0); g.addColorStop(0, '#201c24'); g.addColorStop(1, '#3c3640'); m.fillStyle = g; m.fillRect(x0, y * T, w, T); }
    } finally { ctx = real; }
  }
  // ---------- piezas dibujadas ----------
  function cnFlame(x, y, s, t) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const h = (16 + Math.sin(t * 12 + x) * 4) * s, g = ctx.createRadialGradient(x, y - h * .45, 0, x, y - h * .45, h * 1.1); g.addColorStop(0, 'rgba(255,240,170,.9)'); g.addColorStop(.45, 'rgba(255,140,40,.55)'); g.addColorStop(1, 'rgba(255,60,10,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - h * .45, h * .55, h, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  function cnBldDraw(b, time) {
    const k = cnEase(b.fall), hh = b.h0 * (1 - .8 * k), x0 = b.x - b.w / 2 + (b.going && b.fall < .9 ? Math.sin(time * 55) * 2 * (1 - b.fall) : 0), by = CN_BY;
    ctx.save(); const g = ctx.createLinearGradient(0, by - hh, 0, by); g.addColorStop(0, '#454656'); g.addColorStop(1, '#262731'); ctx.fillStyle = g; ctx.strokeStyle = '#101016'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, by); for (let i = 0; i <= 8; i++) { const jag = k > .02 ? (hash(i + b.seed, 3) - .5) * 30 * Math.min(1, k * 3) : 0; ctx.lineTo(x0 + b.w * i / 8, by - hh + jag); } ctx.lineTo(x0 + b.w, by); ctx.closePath(); ctx.fill(); ctx.stroke();
    const cols = Math.max(2, Math.round(b.w / 17)), rows = Math.max(0, Math.floor((hh - 10) / 17));
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const lit = hash(c + b.seed, r) > .3 + k * .7; ctx.fillStyle = lit ? `rgba(255,${196 + hash(r, c) * 40},120,.85)` : 'rgba(8,8,14,.75)'; ctx.fillRect(x0 + 7 + c * (b.w - 14) / cols, by - hh + 12 + r * 17, (b.w - 14) / cols - 5, 10); }
    if (k > 0) { const pw = b.w * (.45 + .65 * k), ph = 10 + 26 * k; ctx.fillStyle = '#4a4650'; ctx.beginPath(); ctx.moveTo(b.x - pw, by + 4); ctx.lineTo(b.x - pw * .5, by - ph); ctx.lineTo(b.x - pw * .1, by - ph * 1.25); ctx.lineTo(b.x + pw * .4, by - ph * .9); ctx.lineTo(b.x + pw, by + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.restore(); if (k > .2) for (let i = 0; i < 3; i++) cnFlame(b.x - b.w * .3 + i * b.w * .3, by - hh * .55 + hash(i, b.seed) * 10, .9 + hash(i, 4) * .5, time + i);
  }
  function cnCarDraw(c, time) {
    ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(0, 3, 36, 8, 0, 0, 6.3); ctx.fill(); if (c.dead) ctx.rotate(.06);
    ctx.fillStyle = c.dead ? '#1d1b20' : '#eef0f6'; ctx.strokeStyle = '#0c0c12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-31, -17, 62, 19, 5); ctx.fill(); ctx.stroke();
    if (!c.dead) { ctx.fillStyle = '#2a50b8'; ctx.fillRect(-29, -8, 58, 4); }
    ctx.fillStyle = c.dead ? '#26232a' : '#dfe3ee'; ctx.beginPath(); ctx.moveTo(-16, -17); ctx.lineTo(-9, -29); ctx.lineTo(11, -29); ctx.lineTo(19, -17); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = c.dead ? '#0a0a0e' : '#2c3a58'; ctx.beginPath(); ctx.moveTo(-12, -18); ctx.lineTo(-7, -27); ctx.lineTo(9, -27); ctx.lineTo(15, -18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#111'; for (const wx of [-19, 19]) { ctx.beginPath(); ctx.arc(wx, 2, 6, 0, 6.3); ctx.fill(); }
    if (!c.dead) { const on = Math.sin(time * 9 + c.ph) > 0; ctx.fillStyle = on ? '#ff3030' : '#3050ff'; ctx.fillRect(-9, -33, 8, 4); ctx.fillStyle = on ? '#3050ff' : '#ff3030'; ctx.fillRect(1, -33, 8, 4); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = on ? 'rgba(255,50,50,.35)' : 'rgba(60,90,255,.35)'; ctx.beginPath(); ctx.arc(on ? -5 : 5, -31, 15, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.restore(); if (c.dead) { cnFlame(c.x - 8, c.y - 12, 1.1, time); cnFlame(c.x + 14, c.y - 6, .8, time + 1); }
  }
  function cnCopDraw(c, time) {
    const flee = c.st === 'flee', run = flee ? Math.sin(time * 18 + c.x) : 0; ctx.save(); ctx.translate(c.x, c.y); if (flee) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 1, 8, 3, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#161c2c'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-2, -8); ctx.lineTo(-2 + run * 4, 0); ctx.moveTo(2, -8); ctx.lineTo(2 - run * 4, 0); ctx.stroke();
    ctx.fillStyle = '#26418a'; ctx.beginPath(); ctx.roundRect(-5.5, -21, 11, 14, 3); ctx.fill(); ctx.fillStyle = '#d8b84a'; ctx.fillRect(1, -17, 3, 3);
    ctx.strokeStyle = '#26418a'; ctx.lineWidth = 3.2; ctx.beginPath(); if (flee) { ctx.moveTo(-3, -18); ctx.lineTo(-8, -22 + run * 2); } else { ctx.moveTo(-4, -17); ctx.lineTo(-13, -16); } ctx.stroke();
    if (!flee) { ctx.fillStyle = '#111'; ctx.fillRect(-18, -19, 7, 4); if (c.shot > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,220,120,.9)'; ctx.beginPath(); ctx.arc(-21, -17, 5, 0, 6.3); ctx.fill(); ctx.restore(); } }
    ctx.fillStyle = '#e6bf9a'; ctx.beginPath(); ctx.arc(0, -26, 4.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#16264f'; ctx.beginPath(); ctx.arc(0, -27.5, 5, Math.PI, 0); ctx.fill(); ctx.fillRect(-6, -28, 12, 2.2); ctx.fillRect(-8.5, -27.2, 5, 1.6);
    ctx.restore();
  }
  function cnEyePos(h) { return { x: h.x + (h.face || 1) * 6.5, y: h.y - (h.flyH || 0) - 53 }; }
  function cnHeroDraw(h, time) { // el Símbolo: traje blanco y dorado, hombreras, capa índigo con forro carmesí y un sol en el pecho; en la furia todo se rasga
    const fh = h.flyH || 0, f = h.face || 1, P = h.pose || 'stand', sk = Math.max(.35, 1 - fh / 200), t = time, sway = Math.sin(t * 5) * 3, S = 1.18, e = h.eye || 0, rage = h.p2 || h.dying ? 1 : 0, atk = P === 'cast' || P === 'fist' || P === 'dash' || P === 'dive' || P === 'clap' || e > .3, OUT = '#14122a', GOLD = '#d4a93a';
    ctx.save(); ctx.fillStyle = `rgba(0,0,0,${.34 * sk})`; ctx.beginPath(); ctx.ellipse(h.x, h.y + 6, 19 * sk, 6 * sk, 0, 0, 6.3); ctx.fill();
    ctx.translate(h.x, h.y - fh - 24); ctx.scale(f * S, S);
    if (P === 'dash') ctx.rotate(1.3); else if (P === 'dive') ctx.rotate(2.85); else if (P === 'fall') ctx.rotate(Math.min(1.5, h.fallK || 0) * 1.5); else if (P === 'tired') ctx.translate(0, 3);
    if (atk || rage) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const ag = ctx.createRadialGradient(0, -4, 4, 0, -4, 48); ag.addColorStop(0, `rgba(${rage ? '255,90,60' : '255,220,130'},${.3 + .12 * Math.sin(t * 9)})`); ag.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, -4, 48, 0, 6.3); ctx.fill(); ctx.restore(); }
    const long = P === 'dash' || P === 'dive' ? 1.9 : 1; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = OUT; ctx.lineWidth = 1.6;
    const cg = ctx.createLinearGradient(-30 * long, -10, -4, 6); cg.addColorStop(0, '#262a7a'); cg.addColorStop(1, '#5a62d0'); ctx.fillStyle = cg;
    ctx.beginPath(); ctx.moveTo(-5, -18); ctx.quadraticCurveTo(-20 * long - sway, -10, -28 * long - sway * 1.4, 16 + sway); for (let i = 0; i <= 6; i++) { const q = i / 6; ctx.lineTo(-28 * long - sway * 1.4 + 20 * long * q, 28 + sway * (1 - q) - 4 * q + (rage ? (i % 2 ? 7 : -3) : 0)); } ctx.quadraticCurveTo(-3, 16, 4, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9c2236'; ctx.beginPath(); ctx.moveTo(-5, -16); ctx.quadraticCurveTo(-15 * long - sway * .6, -4, -21 * long - sway, 16); ctx.lineTo(-9 * long, 20 - sway * .4); ctx.quadraticCurveTo(-4, 10, 0, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-5, -18); ctx.quadraticCurveTo(-20 * long - sway, -10, -28 * long - sway * 1.4, 16 + sway); ctx.stroke();
    ctx.strokeStyle = OUT; ctx.lineWidth = 1.6; const lk = P === 'tired' ? 1 : 0;
    for (const lx of [-4, 4]) { ctx.fillStyle = '#eceef6'; ctx.beginPath(); ctx.roundRect(lx - 3.4, 2, 6.8, 16 - lk, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(lx - 3.8, 12 - lk, 7.6, 11, [2, 2, 4, 4]); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#a88022'; ctx.fillRect(lx - 3.8, 13 - lk, 7.6, 1.6); }
    const tg = ctx.createLinearGradient(-10, 0, 10, 0); tg.addColorStop(0, '#ffffff'); tg.addColorStop(1, '#c4c7d6'); ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(-10.5, -17); ctx.quadraticCurveTo(0, -20, 10.5, -17); ctx.lineTo(6.8, 3); ctx.lineTo(-6.8, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = GOLD; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 10.5, -17); ctx.lineTo(s * 8, -17); ctx.lineTo(s * 5.3, 3); ctx.lineTo(s * 6.8, 3); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = 'rgba(80,84,110,.45)'; ctx.lineWidth = 1; for (const yy of [-3, -7]) { ctx.beginPath(); ctx.moveTo(-3.6, yy); ctx.lineTo(3.6, yy); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(0, 2); ctx.stroke();
    ctx.fillStyle = GOLD; ctx.strokeStyle = OUT; ctx.lineWidth = 1.4; ctx.fillRect(-7, 0, 14, 4); ctx.strokeRect(-7, 0, 14, 4); ctx.fillStyle = '#8a1c2c'; ctx.fillRect(-2, .8, 4, 2.4);
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(0, -11, 5.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c0283a'; ctx.beginPath(); ctx.arc(0, -11, 2.4, 0, 6.3); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 1.3; for (let i = 0; i < 10; i++) { const a = i * .628 + t * .5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 6.6, -11 + Math.sin(a) * 6.6); ctx.lineTo(Math.cos(a) * 9, -11 + Math.sin(a) * 9); ctx.stroke(); }
    if (rage) { ctx.fillStyle = 'rgba(30,20,30,.3)'; ctx.beginPath(); ctx.ellipse(-4, -4, 3, 2, .4, 0, 6.3); ctx.ellipse(5, -14, 2.6, 1.6, -.3, 0, 6.3); ctx.fill(); ctx.fillStyle = '#e8bd98'; ctx.beginPath(); ctx.moveTo(2, -6); ctx.lineTo(6, -3); ctx.lineTo(3, -1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.fillStyle = GOLD; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 11, -16, 4.4, 0, 6.3); ctx.fill(); ctx.stroke(); }
    const arm = (x1, y1, x2, y2) => { ctx.strokeStyle = OUT; ctx.lineWidth = 8.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = '#f4f5fa'; ctx.lineWidth = 6.2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.fillStyle = GOLD; ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x2, y2, 4.2, 0, 6.3); ctx.fill(); ctx.stroke(); };
    if (P === 'cross') { arm(-9, -14, 5, -7); arm(9, -14, -5, -6); } else if (P === 'tired') { arm(-9, -14, -9, 3); arm(9, -14, 9, 3); }
    else if (P === 'cast') { arm(9, -14, 25, -13); arm(-9, -14, -11, 3); } else if (P === 'open') { arm(9, -14, 19, -3); arm(-9, -14, -11, 3); }
    else if (P === 'fist') { arm(9, -15, 14, -34); arm(-9, -14, -11, 3); } else if (P === 'clap') { arm(9, -14, 18, -9); arm(-2, -14, 16, -8); }
    else if (P === 'dash' || P === 'dive') { arm(9, -14, 23, -9); arm(2, -14, 17, -5); } else if (P === 'fall') { arm(-9, -14, -15, 4); arm(9, -14, 15, 6); } else { arm(-9, -14, -12, 2); arm(9, -14, 12, 2); }
    const hy = P === 'tired' ? -22 : -26; ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.fillStyle = '#e8b896'; ctx.fillRect(-2.6, hy + 4, 5.2, 6);
    ctx.fillStyle = '#f0c9a4'; ctx.beginPath(); ctx.moveTo(-5.8, hy - 2); ctx.quadraticCurveTo(-6.4, hy + 5, -2.8, hy + 8); ctx.lineTo(3.8, hy + 8); ctx.quadraticCurveTo(7.6, hy + 4.6, 7, hy - 2); ctx.quadraticCurveTo(1, hy - 9, -5.8, hy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e6c25a'; ctx.beginPath(); ctx.moveTo(-6.4, hy - 1.5); ctx.quadraticCurveTo(-7, hy - 11, 1, hy - 10.5); ctx.quadraticCurveTo(8.4, hy - 9.5, 7.6, hy - 2.4); ctx.quadraticCurveTo(5, hy - 6, 1.5, hy - 5.8); ctx.quadraticCurveTo(-3, hy - 5, -6.4, hy - 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#2a1c14'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(1.6, hy - 2.8); ctx.lineTo(7, hy - .8); ctx.stroke();
    if (e < .05) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(4.3, hy + .5, 1.9, 1.5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a4a8a'; ctx.beginPath(); ctx.arc(4.8, hy + .5, 1, 0, 6.3); ctx.fill(); }
    ctx.strokeStyle = '#7a3a30'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(1.6, hy + 5); ctx.quadraticCurveTo(4.6, hy + (rage ? 7.6 : 6.4), 6.6, hy + 4.4); ctx.stroke();
    if (rage) { ctx.strokeStyle = '#b02a2a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(2.6, hy + 1.8); ctx.lineTo(5.8, hy + 4); ctx.moveTo(1.6, hy + 3); ctx.lineTo(4.4, hy + 5.4); ctx.stroke(); }
    ctx.restore();
    if (e > .05) { const p = cnEyePos(h); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 16 * e + 3); g.addColorStop(0, 'rgba(255,235,210,.95)'); g.addColorStop(.35, 'rgba(255,60,40,.7)'); g.addColorStop(1, 'rgba(255,30,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 16 * e + 3, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- objetos y suelo que se rompen ----------
  function cnCrater(x, y, r) { const D = CN.decals; D.push({ k: 'crater', x, y, r, t: 0 }); let n = 0; for (const q of D) if (q.k === 'crater' && q.fo === undefined) n++; if (n > 34) { const q = D.find(o => o.k === 'crater' && o.fo === undefined); if (q) q.fo = 0; } } // pasado el tope, el más antiguo se desvanece despacio
  function cnCrack(x, y, n, len) { const C = CN.cracks; for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, L = len * (.6 + Math.random() * .7), pts = [[x + Math.cos(a) * 8, y + Math.sin(a) * 5]]; for (let k = 1; k <= 5; k++) { const aa = a + (Math.random() - .5) * .7; pts.push([x + Math.cos(aa) * L * k / 5, y + Math.sin(aa) * L * k / 5 * .66 + (Math.random() - .5) * 6]); } C.push({ pts }); } while (C.length > 90) C.shift(); }
  function cnHurtProp(p, dmg) { if (p.dead || p.st === 'fly' || p.st === 'lift') return; p.hp -= dmg; p.burn = Math.max(p.burn, .6); if (p.hp <= 0) cnPropDie(p); }
  function cnHitProps(x, y, r, dmg) { for (const p of CN.props) if (!p.dead && p.st === 'idle' && Math.hypot(p.x - x, (p.y - y) / .66) < r) cnHurtProp(p, dmg); }
  function cnPropDie(p) {
    const K = CN, d = dragon; p.dead = true; p.st = 'idle'; p.fh = 0;
    if (p.k === 'car' || p.k === 'barrel') { cnBoom(p.x, p.y - 8, p.k === 'car'); cnCrater(p.x, p.y, p.k === 'car' ? 22 : 14); if (K.boss && !(d.dead || d.fly || d.inv > 0) && Math.hypot(d.x - p.x, (d.y - p.y) / .66) < (p.k === 'car' ? 62 : 46)) { hurtDragon({ x: p.x, y: p.y, dmg: K.boss.dmg * .7 }); nudge(d, d.x - p.x, d.y - p.y || .01, 280, .18); } }
    else if (p.k === 'lamp') { p.fall = .001; cnSnd('crash'); burst(p.x, p.y - 40, 8, [255, 230, 150]); shake = Math.max(shake, .3); }
    else burst(p.x, p.y - 6, 10, [150, 110, 70]);
  }
  function cnImpactProp(p) { const K = CN, d = dragon, x = p.x, y = p.y; p.st = 'idle'; p.fh = 0; p.dead = true; p.hp = 0; cnBoom(x, y - 6, true); cnCrater(x, y, 26); cnCrack(x, y, 5, 70); cnHitProps(x, y, 74, 90); K.rings.push({ x, y, t: 0, life: .7, r: 90 }); if (K.boss && !(d.dead || d.fly || d.inv > 0) && Math.hypot(d.x - x, (d.y - y) / .66) < 56) { hurtDragon({ x, y, dmg: K.boss.dmg * 1.15 }); nudge(d, d.x - x, d.y - y || .01, 360, .22); } }
  function cnPropStep(p, dt) {
    const K = CN; if (p.burn > 0) p.burn -= dt;
    if (!p.dead && (p.k === 'car' || p.k === 'barrel') && p.hp < p.maxHp * .6 && p.st === 'idle') { p.hp -= dt * 7; if (Math.random() < dt * 8) smoke.push({ x: p.x + (Math.random() - .5) * 16, y: p.y - 16, vx: 6, vy: -34, life: 0, max: 1.1, size: 4 + Math.random() * 3 }); if (p.hp <= 0) cnPropDie(p); }
    if (p.fall > 0 && p.fall < 1) p.fall = Math.min(1, p.fall + dt * 1.8);
    if (p.st === 'lift') { p.lt += dt; p.fh = 84 * cnEase(p.lt / .8); }
    else if (p.st === 'fly') { p.ft += dt; const q = Math.min(1, p.ft / p.ftl); p.x = p.x0 + (K.tx - p.x0) * q; p.y = p.y0 + (K.ty - p.y0) * q; p.fh = 84 * (1 - q) * (1 - q); if (Math.random() < dt * 40) smoke.push({ x: p.x, y: p.y - p.fh, vx: 0, vy: 0, life: 0, max: .5, size: 5 }); if (q >= 1) cnImpactProp(p); }
  }
  function cnPropDraw(p, time) {
    const x = p.x, y = p.y, fh = p.fh || 0, sh = p.st === 'lift' ? Math.sin(time * 40) * 1.6 : 0, dead = p.dead;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 2, p.k === 'car' ? 34 : p.k === 'bench' ? 22 : 11, p.k === 'car' ? 8 : 4, 0, 0, 6.3); ctx.fill();
    ctx.translate(x + sh, y - fh); ctx.lineJoin = 'round'; ctx.strokeStyle = '#0c0c12'; ctx.lineWidth = 2;
    if (p.k === 'car') {
      if (p.st === 'fly') ctx.rotate((p.ft || 0) * 5);
      ctx.fillStyle = dead ? '#1d1b20' : p.col; ctx.beginPath(); ctx.roundRect(-31, -17, 62, 19, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = dead ? '#26232a' : p.col; ctx.beginPath(); ctx.moveTo(-16, -17); ctx.lineTo(-9, -29); ctx.lineTo(11, -29); ctx.lineTo(19, -17); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = dead ? '#0a0a0e' : '#26324c'; ctx.beginPath(); ctx.moveTo(-12, -18); ctx.lineTo(-7, -27); ctx.lineTo(9, -27); ctx.lineTo(15, -18); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#111'; for (const wx of [-19, 19]) { ctx.beginPath(); ctx.arc(wx, 2, 6, 0, 6.3); ctx.fill(); } if (!dead) { ctx.fillStyle = '#ffe9a0'; ctx.fillRect(27, -12, 4, 4); }
    } else if (p.k === 'barrel') {
      ctx.fillStyle = dead ? '#201a1a' : '#b8382c'; ctx.beginPath(); ctx.roundRect(-8, -22, 16, 22, 3); ctx.fill(); ctx.stroke(); if (!dead) { ctx.fillStyle = '#e8c23a'; ctx.fillRect(-8, -14, 16, 4); } ctx.fillStyle = dead ? '#120e0e' : '#8a241c'; ctx.beginPath(); ctx.ellipse(0, -22, 8, 3, 0, 0, 6.3); ctx.fill();
    } else if (p.k === 'lamp') {
      const dir = p.seed % 2 ? 1 : -1; if (p.fall > 0) ctx.rotate(dir * Math.min(1, p.fall) * 1.5);
      ctx.fillStyle = '#3a3a46'; ctx.fillRect(-2, -54, 4, 54); ctx.strokeRect(-2, -54, 4, 54); ctx.fillRect(-2, -56, 14, 4); ctx.strokeRect(-2, -56, 14, 4); ctx.fillStyle = '#2a2a34'; ctx.fillRect(-5, -4, 10, 5); ctx.fillStyle = dead ? '#2a2a32' : '#ffe9a0'; ctx.beginPath(); ctx.ellipse(10, -50, 5, 3, 0, 0, 6.3); ctx.fill(); ctx.stroke();
      if (!dead) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(10, -48, 0, 10, -48, 26); g.addColorStop(0, 'rgba(255,230,150,.45)'); g.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(10, -48, 26, 0, 6.3); ctx.fill(); }
    } else if (dead) { ctx.fillStyle = '#6a4a2a'; ctx.save(); ctx.rotate(-.2); ctx.fillRect(-18, -8, 16, 6); ctx.restore(); ctx.save(); ctx.rotate(.3); ctx.fillRect(4, -6, 16, 6); ctx.restore(); }
    else { ctx.fillStyle = '#8a5a30'; ctx.fillRect(-18, -12, 36, 6); ctx.strokeRect(-18, -12, 36, 6); ctx.fillRect(-18, -22, 36, 5); ctx.strokeRect(-18, -22, 36, 5); ctx.fillStyle = '#2a2a34'; ctx.fillRect(-15, -6, 3, 8); ctx.fillRect(12, -6, 3, 8); }
    ctx.restore(); if ((p.k === 'car' || p.k === 'barrel') && (dead || p.hp < p.maxHp * .6) && p.st === 'idle') cnFlame(x, y - 10, dead ? .8 : 1.1, time + p.seed);
  }
  // ---------- dibujo del mundo: suelo, avisos y efectos ----------
  function cnBeam(x1, y1, x2, y2, w, a) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (const [lw, col] of [[w * 3.2, `rgba(255,40,30,${.3 * a})`], [w * 1.7, `rgba(255,110,70,${.6 * a})`], [w * .65, `rgba(255,250,235,${a})`]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
    const g = ctx.createRadialGradient(x2, y2, 0, x2, y2, w * 5); g.addColorStop(0, `rgba(255,245,220,${.9 * a})`); g.addColorStop(.4, `rgba(255,110,60,${.5 * a})`); g.addColorStop(1, 'rgba(255,40,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x2, y2, w * 5, 0, 6.3); ctx.fill(); ctx.restore();
  }
  function cnGround(time) {
    const K = CN, h = K.boss; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const c of K.cracks) for (const [lw, col] of [[4.2, 'rgba(8,6,10,.7)'], [1.4, 'rgba(126,110,100,.5)']]) { ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.beginPath(); c.pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    for (const d of K.decals) {
      if (d.k === 'crater') { ctx.globalAlpha = d.fo === undefined ? 1 : Math.max(0, 1 - d.fo / 2.5); const g = ctx.createRadialGradient(d.x, d.y, d.r * .15, d.x, d.y, d.r); g.addColorStop(0, 'rgba(5,3,7,.92)'); g.addColorStop(.7, 'rgba(18,14,18,.78)'); g.addColorStop(1, 'rgba(18,14,18,.15)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r, d.r * .62, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(140,122,110,.55)'; ctx.lineWidth = 2.4; ctx.stroke(); for (let i = 0; i < 7; i++) { const a = i * .9 + hash(Math.floor(d.x), i) * 2, rr = d.r * (1 + .25 * hash(i, Math.floor(d.y))); ctx.fillStyle = i % 2 ? '#5d5964' : '#46424c'; ctx.fillRect(d.x + Math.cos(a) * rr - 2.5, d.y + Math.sin(a) * rr * .62 - 2, 5, 3.4); } ctx.globalAlpha = 1; }
      else { const al = Math.max(0, 1 - d.t / 6); ctx.strokeStyle = `rgba(10,6,8,${.5 * al})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(d.x + Math.cos(d.a) * 20, d.y + Math.sin(d.a) * 20); ctx.lineTo(d.x + Math.cos(d.a) * d.len, d.y + Math.sin(d.a) * d.len); ctx.stroke(); }
    }
    for (const b of K.bld) cnBldDraw(b, time);
    for (const c of K.cars) cnCarDraw(c, time);
    for (const c of K.cops) cnCopDraw(c, time);
    for (const p of K.props) if (p.st === 'idle') cnPropDraw(p, time);
    if (K.ph !== 'fight' || !h) return; const pulse = .5 + .5 * Math.sin(time * 18); ctx.save(); ctx.translate(0, -CN_HFLY);
    if (h.ws === 'laser') { const tele = h.p2 ? .8 : 1.05; if (h.wt < tele) { const q = h.wt / tele, w = h.p2 ? .55 : .45; ctx.fillStyle = `rgba(255,50,40,${.07 + .14 * q})`; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.arc(h.x, h.y, 620, h.aim - w, h.aim + w); ctx.closePath(); ctx.fill(); ctx.strokeStyle = `rgba(255,60,40,${.3 + .5 * q * pulse})`; ctx.lineWidth = 2 + q * 3; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(h.x + Math.cos(h.aim - w) * 620, h.y + Math.sin(h.aim - w) * 620); ctx.lineTo(h.x, h.y); ctx.lineTo(h.x + Math.cos(h.aim + w) * 620, h.y + Math.sin(h.aim + w) * 620); ctx.stroke(); ctx.setLineDash([]); } }
    else if (h.ws === 'dash' && h.wt < .85) { const q = h.wt / .85; ctx.save(); ctx.translate(h.x, h.y); ctx.rotate(h.aim); ctx.fillStyle = `rgba(255,60,40,${.12 + .22 * q})`; ctx.fillRect(0, -28, 460, 56); ctx.strokeStyle = `rgba(255,90,60,${.5 + .4 * pulse})`; ctx.lineWidth = 2; ctx.strokeRect(0, -28, 460, 56); ctx.fillStyle = 'rgba(255,120,80,.6)'; for (let i = 0; i < 4; i++) { const cx = 60 + i * 100 + q * 30; ctx.beginPath(); ctx.moveTo(cx, -14); ctx.lineTo(cx + 18, 0); ctx.lineTo(cx, 14); ctx.lineTo(cx + 5, 0); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    else if (h.ws === 'nova' && h.wt < 1.1) { const q = h.wt / 1.1, rr = 120 * (1 - q) + 26; ctx.strokeStyle = `rgba(255,205,100,${.35 + .45 * pulse})`; ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.ellipse(h.x, h.y, rr, rr * .66, 0, 0, 6.3); ctx.stroke(); ctx.setLineDash([]); }
    else if (h.ws === 'slam' && h.wt > .5 && h.wt < 1.45) { const q = Math.min(1, (h.wt - .5) / .75); ctx.save(); ctx.translate(0, CN_HFLY); ctx.fillStyle = `rgba(255,60,40,${.12 + .12 * q})`; ctx.beginPath(); ctx.ellipse(K.sx, K.sy, K.sr, K.sr * .66, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,90,60,${.6 + .3 * pulse})`; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = `rgba(255,70,40,${.3 + .3 * q})`; ctx.beginPath(); ctx.ellipse(K.sx, K.sy, K.sr * q, K.sr * q * .66, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    else if (h.ws === 'clap' && h.wt < .85) { const q = h.wt / .85, rr = 24 + q * 110; ctx.fillStyle = `rgba(255,230,160,${.1 + .12 * q})`; ctx.beginPath(); ctx.ellipse(h.x, h.y, rr, rr * .66, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,220,150,${.4 + .5 * pulse})`; ctx.lineWidth = 3; ctx.stroke(); }
    for (const r of K.rub) { const q = (r.t - r.t0) / .95; if (q < 0 || q > 1.02) continue; ctx.fillStyle = `rgba(255,60,40,${.1 + .22 * q})`; ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r * (.5 + .5 * q), r.r * (.5 + .5 * q) * .66, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,100,70,${.4 + .4 * pulse})`; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.restore();
  }
  function cnWorld(time) {
    const K = CN, h = K.boss;
    if (h && h.beamA) for (const a of h.beamA) { const lf = (h.flyH || 0) + 12, sx = h.x + Math.cos(a) * 26, sy = h.y + Math.sin(a) * 26 - lf, ex = h.x + Math.cos(a) * 620, ey = h.y + Math.sin(a) * 620 - lf, p = cnEyePos(h); cnBeam(p.x, p.y, sx, sy, 3.2, .95); cnBeam(sx, sy, ex, ey, 3.8, .95); }
    if (h && h.ws === 'nova' && K.ph === 'fight' && h.wt < 1.1) { const q = h.wt / 1.1, ox = h.x, oy = h.y - h.flyH - 50, r = 8 + 16 * q; ctx.save(); ctx.fillStyle = `rgba(255,190,70,${.3 + .2 * q})`; ctx.beginPath(); ctx.arc(ox, oy, r * 1.7, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,225,140,.85)'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * .785 + time * 3; ctx.moveTo(ox + Math.cos(a) * r * 1.3, oy + Math.sin(a) * r * 1.3); ctx.lineTo(ox + Math.cos(a) * r * 2.3, oy + Math.sin(a) * r * 2.3); } ctx.stroke(); ctx.fillStyle = 'rgba(255,248,215,.97)'; ctx.beginPath(); ctx.arc(ox, oy, r, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (h && K.bOn > .02 && K.ph === 'intro') { const p = cnEyePos(h); cnBeam(p.x, p.y, K.bt.x, K.bt.y, 3.4 * K.bOn, K.bOn); }
    for (const f of K.fx) { const q = f.t / f.life; if (f.k === 'boom') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = 22 + q * 70, g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r); g.addColorStop(0, `rgba(255,250,210,${1 - q})`); g.addColorStop(.4, `rgba(255,150,50,${.8 * (1 - q)})`); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, r, 0, 6.3); ctx.fill(); ctx.restore(); } }
    for (const b of K.bul) { const q = Math.min(1, b.t / b.life), x = b.x + (b.tx - b.x) * q, y = b.y + (b.ty - b.y) * q, q2 = Math.max(0, q - .18), x2 = b.x + (b.tx - b.x) * q2, y2 = b.y + (b.ty - b.y) * q2; ctx.strokeStyle = 'rgba(255,230,150,.95)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke(); }
    for (const r of K.rings) { const q = r.t / r.life, rr = r.r * (1 - Math.pow(1 - q, 2.2)); ctx.strokeStyle = `rgba(255,220,170,${.8 * (1 - q)})`; ctx.lineWidth = 5 * (1 - q) + 1; ctx.beginPath(); ctx.ellipse(r.x, r.y, rr, rr * .66, 0, 0, 6.3); ctx.stroke(); }
    for (const r of K.rub) { const q = (r.t - r.t0) / .95; if (q < 0 || q > 1) continue; const yy = r.y - CN_HFLY - (1 - q) * (1 - q) * 340; ctx.save(); ctx.translate(r.x, yy); ctx.rotate(q * 4 + r.k); ctx.fillStyle = r.k === 0 ? '#59555f' : r.k === 1 ? '#6c6874' : '#4a464f'; ctx.strokeStyle = '#17141b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-18, -8); ctx.lineTo(-4, -20); ctx.lineTo(16, -10); ctx.lineTo(20, 8); ctx.lineTo(0, 18); ctx.lineTo(-17, 10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    for (const w of K.waves) { if (w.d > 0) continue; const a = Math.max(0, 1 - w.r / 520), a0 = w.ga + .55, a1 = w.ga + 6.283 - .55; ctx.save(); ctx.translate(0, -CN_HFLY); ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,150,80,${.4 * a})`; ctx.lineWidth = 18 * a + 3; ctx.beginPath(); ctx.ellipse(w.x, w.y, w.r, w.r * .66, 0, a0, a1); ctx.stroke(); ctx.strokeStyle = `rgba(255,238,195,${.9 * a})`; ctx.lineWidth = 7 * a + 2; ctx.stroke(); ctx.restore(); }
    for (const b of K.bolts) { const a = Math.min(1, (b.life - b.t) / .4), x = b.x, y = b.y - CN_HFLY - 10; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(255,170,60,${.55 * a})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - b.vx * .09, y - b.vy * .09); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = `rgba(255,250,225,${a})`; ctx.beginPath(); ctx.arc(x, y, 4.6, 0, 6.3); ctx.fill(); }
    for (const p of K.props) if (p.st === 'lift' || p.st === 'fly') cnPropDraw(p, time);
    if (K.bub) { const b = K.bub, a = Math.min(1, b.t / .2) * Math.min(1, (b.life - b.t) / .25); ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold 11px system-ui, sans-serif'; const w = ctx.measureText(b.txt).width + 14, x = b.x - w / 2, y = b.y - 22; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#222'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(x, y, w, 20, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(b.x - 4, y + 19); ctx.lineTo(b.x + 1, y + 28); ctx.lineTo(b.x + 5, y + 19); ctx.fillStyle = '#fff'; ctx.fill(); ctx.fillStyle = '#111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(b.txt, b.x, y + 10.5); ctx.restore(); }
  }
  // ---------- HUD: barras negras, cuadro de diálogo, nombre y barra de vida ----------
  function cnWrap(txt, w) { const words = txt.split(' '), lines = []; let cur = ''; for (const wd of words) { const tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > w && cur) { lines.push(cur); cur = wd; } else cur = tr; } if (cur) lines.push(cur); return lines; }
  function cnHud(top) {
    const K = CN; if (K.flash > 0) { ctx.fillStyle = `rgba(255,236,210,${Math.min(1, K.flash) * .55})`; ctx.fillRect(0, 0, W, H); }
    if (K.bars > .01) { const bh = H * .08 * K.bars; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    const h = K.boss, now = performance.now() / 1000;
    if (K.card > .01) { ctx.save(); ctx.globalAlpha = K.card; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 40px Georgia, serif'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,10,30,.95)'; ctx.strokeText('CENIT', W / 2, H * .2); const g = ctx.createLinearGradient(0, H * .2 - 20, 0, H * .2 + 20); g.addColorStop(0, '#fff6d0'); g.addColorStop(1, '#e0b64a'); ctx.fillStyle = g; ctx.fillText('CENIT', W / 2, H * .2); ctx.restore(); }
    if (h && K.ph === 'fight' && !h.dying) { const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = top + 78, k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#000'; ctx.fillText('CENIT', W / 2 + 1, y - 12); ctx.fillStyle = '#ffe9a0'; ctx.fillText('CENIT', W / 2, y - 13); ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#d9b34a'; ctx.lineWidth = 1.5; ctx.stroke(); const g = ctx.createLinearGradient(x, 0, x + bw, 0); g.addColorStop(0, '#7a1a1a'); g.addColorStop(1, k < .5 ? '#ff5a3a' : '#e8c24a'); ctx.fillStyle = '#1a0d0d'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x, y, bw * k, 2); ctx.fillStyle = k > .5 ? '#ffe9a0' : 'rgba(255,255,255,.35)'; ctx.fillRect(x + bw * .5 - .5, y - 1, 1.6, 11); ctx.restore(); }
    if (K.fade > .01) { ctx.fillStyle = `rgba(0,0,0,${K.fade})`; ctx.fillRect(0, 0, W, H); }
    if (!K.talk || !K.lines) return; const L = K.lines[K.line], n = Math.floor(K.typed), done = K.typed >= L.length, bw = Math.min(W - 20, 400), x = (W - bw) / 2, bar = H * .08, FS = 18, LH = FS * 1.38;
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = `italic bold ${FS}px Georgia, "Times New Roman", serif`; const lines = cnWrap(L, bw - 40), bh = 44 + lines.length * LH + 26, y = H - bar - bh - 16, pulse = .5 + .5 * Math.sin(now * 2.6), hot = K.ph === 'talk' && K.line >= 4;
    const edge = hot ? '255,110,90' : '255,214,110'; ctx.shadowColor = `rgba(${edge},${.5 + .3 * pulse})`; ctx.shadowBlur = 16 + pulse * 8; const bg = ctx.createLinearGradient(0, y, 0, y + bh); bg.addColorStop(0, 'rgba(22,20,44,.97)'); bg.addColorStop(1, hot ? 'rgba(46,10,14,.97)' : 'rgba(10,10,28,.97)'); ctx.fillStyle = bg; ctx.strokeStyle = `rgba(${edge},.95)`; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 14); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#f0c9a4'; ctx.beginPath(); ctx.arc(x + 26, y + 24, 10, 0, 6.3); ctx.fill(); ctx.fillStyle = '#e6c25a'; ctx.beginPath(); ctx.arc(x + 26, y + 22, 10.4, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = hot ? 'rgba(255,70,50,.95)' : 'rgba(255,230,180,.5)'; ctx.beginPath(); ctx.arc(x + 29, y + 25, 2, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.font = 'bold 12px Georgia, serif'; ctx.fillStyle = hot ? '#ff9a86' : '#ffe08a'; ctx.fillText('C E N I T', x + 44, y + 28);
    ctx.font = `italic bold ${FS}px Georgia, "Times New Roman", serif`; let idx = 0; for (let li = 0; li < lines.length; li++) { const ln = lines[li], ly = y + 50 + FS + li * LH; const part = ln.slice(0, Math.max(0, n - idx)); ctx.fillStyle = hot ? '#ffe6de' : '#fff8e6'; ctx.shadowColor = `rgba(${edge},.7)`; ctx.shadowBlur = 6; ctx.fillText(part, x + 20, ly); ctx.shadowBlur = 0; idx += ln.length + 1; }
    if (done) { ctx.globalAlpha = .55 + .45 * Math.sin(now * 4.2); ctx.fillStyle = hot ? '#ff9a86' : '#ffe08a'; ctx.font = 'bold 12px system-ui, sans-serif'; ctx.textAlign = 'right'; ctx.fillText('toca para continuar  ▸', x + bw - 18, y + bh - 14); } ctx.restore();
  }
  // ---------- diálogo: un toque termina la frase o pasa a la siguiente ----------
  function cnTalk(lines, onEnd) { const K = CN; K.lines = lines; K.line = 0; K.typed = 0; K.doneT = 0; K.talk = true; K.onEnd = onEnd; }
  function cnAdvance() {
    const K = CN; if (!K.talk || !K.lines) return; const L = K.lines[K.line];
    if (K.typed < L.length) { K.typed = L.length; return; }
    K.line++; K.typed = 0; K.doneT = 0; if (K.line >= K.lines.length) { K.talk = false; const f = K.onEnd; K.onEnd = null; if (f) f(); }
  }
  document.addEventListener('pointerdown', e => { CN.down = { t: performance.now(), x: e.clientX, y: e.clientY, ok: e.target === cv }; });
  document.addEventListener('pointerup', e => { const d = CN.down; CN.down = null; if (mode === 'cenit' && d && d.ok && e.target === cv && performance.now() - d.t < 320 && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 14) cnAdvance(); });
  document.addEventListener('keydown', e => { if (mode === 'cenit' && (e.key === 'Enter' || e.key === 'e' || e.key === 'E')) cnAdvance(); });
  // ---------- el combate ----------
  function cnSpawnBoss() {
    spawnHero('knight', CN_HX, CN_HY); const h = heroes[heroes.length - 1], HP = cnBossHp();
    Object.assign(h, { cn: true, mini: true, title: ' ', r: 17, speed: 0, dmg: cnDmg(), maxHp: HP, hp: HP, face: 1, ws: 'hover', wt: 0, t: 0, flyH: CN_HFLY, flyT: CN_HFLY, eye: 0, eyeT: 0, pose: 'stand', cdA: 1.4, last: '', orb: 1, orbT: 3, aim: 0, sw: 1, hit: false, f: 0, enr: false, p2: false, beamA: null, tiredT: 1, fallK: 0, ai: cnBossAI, drawFn: cnHeroDraw, takenFn: (hh, a) => (hh.dying || CN.ph !== 'fight' ? 0 : hh.ws === 'tired' || hh.ws === 'fell' ? a * 1.35 : a), onKill: cnKill });
    return h;
  }
  function cnGo(h, s) { h.ws = s; h.wt = 0; h.f = 0; h.hit = false; h.beamA = null; }
  function cnClamp(h) { h.x = Math.max(CN_X0, Math.min(CN_X1, h.x)); h.y = Math.max(CN_Y0, Math.min(CN_Y1, h.y)); }
  function cnBossAI(h, dt) {
    const K = CN, d = dragon; h.t += dt; h.flyH += (h.flyT - h.flyH) * Math.min(1, dt * 4); h.eye += (h.eyeT - h.eye) * Math.min(1, dt * 8);
    if (h.cnKx || h.cnKy) { const q = Math.min(1, dt / .14), mx = h.cnKx * q, my = h.cnKy * q; h.x += mx; h.y += my; h.cnKx -= mx; h.cnKy -= my; if (Math.abs(h.cnKx) < .5 && Math.abs(h.cnKy) < .5) h.cnKx = h.cnKy = 0; cnClamp(h); } // (the claw's push glides over a moment: it feels like a shove, not a jump)
    if (K.ph !== 'fight' || h.dying) return;
    h.wt += dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, p2 = h.hp < h.maxHp * .5, safe = d.dead || d.fly || d.inv > 0; h.p2 = p2;
    if (p2 && !h.enr) { h.enr = true; floatTxt(h.x, h.y - 90, '¡Ya basta!'); shake = Math.max(shake, 1); K.flash = .5; K.rings.push({ x: h.x, y: h.y, t: 0, life: 1.1, r: 230 }); cnSnd('boom'); }
    if (h.ws !== 'dash' && h.ws !== 'slam' && h.ws !== 'grab') h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'hover') {
      h.pose = 'cross'; h.eyeT = 0; h.flyT = CN_HFLY + Math.sin(h.t * 2.2) * 3; h.orbT -= dt; if (h.orbT <= 0) { h.orb = -h.orb; h.orbT = 2.5 + Math.random() * 2; }
      const k = (dist - 200) / 200; h.x += (ux * k * 70 - uy * 34 * h.orb) * dt; h.y += (uy * k * 70 + ux * 34 * h.orb) * dt; cnClamp(h);
      h.cdA -= dt; if (h.cdA <= 0) {
        const o = ['laser', 'dash', 'nova', 'clap', 'rubble', 'slam'].filter(q => q !== h.last); const q = dist > 270 && Math.random() < .5 && h.last !== 'dash' ? 'dash' : o[Math.floor(Math.random() * o.length)]; h.last = q; cnGo(h, q); h.aim = Math.atan2(dy, dx); h.sw = Math.random() < .5 ? 1 : -1; cnSnd('warn');
      }
    } else if (h.ws === 'laser') {
      const tele = p2 ? .8 : 1.05, dur = p2 ? .95 : .8; h.pose = 'cast'; h.eyeT = 1; h.flyT = CN_HFLY; if (h.wt < tele * .6) h.aim = Math.atan2(dy, dx);
      if (h.wt >= tele && h.wt < tele + dur) {
        if (!h.f) { h.f = 1; cnSnd('laser'); shake = Math.max(shake, .5); }
        const q = (h.wt - tele) / dur, s = (-.5 + q) * (p2 ? 1.1 : .9), A = p2 ? [h.aim + s, h.aim - s] : [h.aim + s * h.sw]; h.beamA = A;
        for (const a of A) { const ex = h.x + Math.cos(a) * 620, ey = h.y + Math.sin(a) * 620; if (!safe && !h.hit && cnSeg(d.x, d.y, h.x, h.y, ex, ey) < 16) { h.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.25 }); shake = Math.max(shake, .8); } for (const p of K.props) if (!p.dead && p.st === 'idle' && cnSeg(p.x, p.y, h.x, h.y, ex, ey) < 24) cnHurtProp(p, 400 * dt); }
        if (Math.random() < dt * 24) { const a = A[0], l = 60 + Math.random() * 500; burst(h.x + Math.cos(a) * l, h.y + Math.sin(a) * l - CN_HFLY - 12, 3, [255, 160, 80]); }
      } else if (h.wt >= tele + dur) { cnGo(h, 'hover'); h.cdA = p2 ? .85 : 1.5; }
    } else if (h.ws === 'dash') {
      h.eyeT = .5; if (h.wt < .85) { h.pose = 'dash'; h.flyT = CN_HFLY - 4; if (h.wt < .5) h.aim = Math.atan2(dy, dx); h.face = Math.cos(h.aim) < 0 ? -1 : 1; }
      else if (h.wt < 1.35) { if (!h.f) { h.f = 1; cnSnd('whoosh'); shake = Math.max(shake, .4); } h.x += Math.cos(h.aim) * 600 * dt; h.y += Math.sin(h.aim) * 600 * dt; cnClamp(h); smoke.push({ x: h.x, y: h.y - h.flyH, vx: -Math.cos(h.aim) * 40, vy: -Math.sin(h.aim) * 40, life: 0, max: .5, size: 6 }); cnHitProps(h.x, h.y, 44, 200);
        if (!safe && Math.hypot(d.x - h.x, d.y - h.y) < 40) { cnGo(h, 'grab'); cnSnd('boom'); shake = Math.max(shake, 1); floatTxt(d.x, d.y - 30, '¡Te atrapó!'); } }
      else { cnGo(h, 'tired'); h.tiredT = p2 ? .8 : 1.15; }
    } else if (h.ws === 'grab') { // te agarra en pleno vuelo, te sube y te estrella contra el suelo
      if (d.dead) { cnGo(h, 'hover'); h.cdA = 1; return; }
      h.pose = h.wt < .95 ? 'dash' : 'dive'; h.eyeT = .4; d.vx = d.vy = 0; d.firing = false; d.inv = 0;
      if (h.wt < .3) { h.flyT = CN_HFLY; h.x += Math.cos(h.aim) * 380 * dt; h.y += Math.sin(h.aim) * 380 * dt; } else if (h.wt < .95) { h.flyT = CN_HFLY + 70; h.x += Math.cos(h.aim) * 60 * dt; h.y += Math.sin(h.aim) * 60 * dt; } else { h.flyT = 0; h.flyH += (0 - h.flyH) * Math.min(1, dt * 14); }
      cnClamp(h); d.x = h.x + h.face * 20; d.y = h.y + 4; d.air = h.flyH;
      if (h.wt >= 1.2 && !h.f) { h.f = 1; h.flyH = 0; cnDragonDown(); cnSnd('boom'); shake = Math.max(shake, 1.7); K.flash = .45; cnCrater(h.x, h.y, 42); cnCrack(h.x, h.y, 9, 130); cnHitProps(h.x, h.y, 110, 220); K.rings.push({ x: h.x, y: h.y, t: 0, life: .9, r: 200 }); burst(h.x, h.y, 34, [190, 170, 150]); hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.6 }); nudge(d, -h.face, .2, 360, .22); cnGo(h, 'tired'); h.tiredT = 1.5; h.flyT = 0; h.last = 'slam'; }
    } else if (h.ws === 'tired') {
      h.pose = 'tired'; h.eyeT = 0; h.flyT = h.last === 'slam' ? 0 : CN_HFLY - 22; if (h.wt > h.tiredT) { cnGo(h, 'hover'); h.cdA = p2 ? .5 : 1; }
    } else if (h.ws === 'dodge') { // ve venir tu salto y se hace a un lado
      h.pose = 'dash'; h.eyeT = .3; h.flyT = CN_HFLY; h.face = h.dvx < 0 ? -1 : 1; if (h.wt < .35) { h.x += h.dvx * dt; h.y += h.dvy * dt; cnClamp(h); if (Math.random() < dt * 30) burst(h.x, h.y - CN_HFLY - 10, 2, [255, 225, 150]); } else { cnGo(h, 'hover'); h.cdA = .5; }
    } else if (h.ws === 'fell') { // lo derribaste con tu salto: cae, se levanta y vuelve a volar
      h.eyeT = 0; h.flyT = 0; h.pose = 'fall'; h.fallK = h.wt < 1.2 ? Math.min(1, h.wt * 5) : Math.max(0, 1 - (h.wt - 1.2) * 4); if (h.wt > 1.5) { cnGo(h, 'hover'); h.cdA = .9; h.pose = 'cross'; }
    } else if (h.ws === 'slam') { // sube, cae en picada sobre ti y te estrella contra el suelo
      h.eyeT = 0; if (h.wt < 1.25) { h.pose = 'fist'; h.flyT = CN_HFLY + 50; h.sr = K.sr = p2 ? 108 : 92; if (h.wt < .55) { K.sx = Math.max(CN_X0, Math.min(CN_X1, d.x)); K.sy = Math.max(CN_Y0, Math.min(CN_Y1, d.y)); } h.face = K.sx < h.x ? -1 : 1; }
      else if (h.wt < 1.45) { h.pose = 'dive'; h.flyT = 0; h.x += (K.sx - h.x) * Math.min(1, dt * 14); h.y += (K.sy - h.y) * Math.min(1, dt * 14); h.flyH += (0 - h.flyH) * Math.min(1, dt * 14); }
      else if (!h.f) { h.f = 1; h.x = K.sx; h.y = K.sy; h.flyH = 0; cnSnd('boom'); shake = Math.max(shake, 1.4); K.flash = .35; K.rings.push({ x: K.sx, y: K.sy, t: 0, life: .9, r: K.sr * 1.6 }); cnCrater(K.sx, K.sy, 34); cnCrack(K.sx, K.sy, 8, 120); cnHitProps(K.sx, K.sy, K.sr * 1.25, 220); burst(K.sx, K.sy, 30, [190, 170, 150]);
        if (!safe && Math.hypot(d.x - K.sx, (d.y - K.sy) / .66) < K.sr) { hurtDragon({ x: K.sx, y: K.sy, dmg: h.dmg * 1.3 }); nudge(d, d.x - K.sx, d.y - K.sy || .01, 380, .25); cnDragonDown(); cnCrater(d.x, d.y, 26); } cnGo(h, 'tired'); h.tiredT = 1.3; h.flyT = 0; h.last = 'slam'; }
    } else if (h.ws === 'nova') { // reúne luz dorada y la estalla en un anillo de proyectiles con huecos para escapar
      h.eyeT = 0; h.pose = 'fist'; h.flyT = CN_HFLY + 24; const shots = p2 ? [1.1, 1.8] : [1.1];
      if (h.f < shots.length && h.wt >= shots[h.f]) { const n = p2 ? 14 : 10, off = Math.random() * 6.283 + h.f * Math.PI / n; for (let k = 0; k < n; k++) { const a = off + k * 6.283 / n; K.bolts.push({ x: h.x, y: h.y, vx: Math.cos(a) * 190, vy: Math.sin(a) * 190 * .66, t: 0, life: 2.6 }); } h.f++; cnSnd('boom'); shake = Math.max(shake, .7); K.flash = Math.max(K.flash, .25); K.rings.push({ x: h.x, y: h.y - CN_HFLY - 24, t: 0, life: .7, r: 110 }); burst(h.x, h.y - CN_HFLY - 24, 14, [255, 215, 120]); }
      if (h.f >= shots.length && h.wt > shots[shots.length - 1] + .7) { cnGo(h, 'hover'); h.cdA = p2 ? .8 : 1.4; }
    } else if (h.ws === 'clap') { // un aplauso lanza un anillo de choque con un hueco: hay que meterse por el hueco
      h.pose = 'clap'; h.eyeT = 0; h.flyT = CN_HFLY + 6;
      if (h.wt >= .85 && !h.f) { h.f = 1; cnSnd('boom'); shake = Math.max(shake, 1); K.flash = .3; const ga = Math.atan2(dy / .66, dx) + (Math.random() < .5 ? 1 : -1) * (.5 + Math.random() * .5); K.waves.push({ x: h.x, y: h.y, r: 0, hit: false, d: 0, ga }); if (p2) K.waves.push({ x: h.x, y: h.y, r: 0, hit: false, d: .5, ga: ga + 3.1 }); if (!K.hint) { K.hint = 1; floatTxt(d.x, d.y - 34, '¡Busca el hueco!'); } }
      if (h.wt > 1.9) { cnGo(h, 'hover'); h.cdA = p2 ? .8 : 1.4; }
    } else if (h.ws === 'rubble') {
      h.pose = 'fist'; h.eyeT = 0; h.flyT = CN_HFLY + 10;
      if (h.wt > .5 && !h.f) { h.f = 1; cnSnd('rumble'); const n = p2 ? 7 : 5; for (let i = 0; i < n; i++) { const near = i < 2; K.rub.push({ x: Math.max(CN_X0, Math.min(CN_X1, d.x + (near ? (Math.random() - .5) * 30 : (Math.random() - .5) * 320))), y: Math.max(CN_Y0, Math.min(CN_Y1, d.y + (near ? (Math.random() - .5) * 20 : (Math.random() - .5) * 200))), t0: i * .2, r: 36, t: 0, k: i % 3, hit: false }); } }
      if (h.wt > 2.5) { cnGo(h, 'hover'); h.cdA = p2 ? .8 : 1.3; }
    }
  }
  function cnDragonDown() { const K = CN; K.dAirT = 0; K.gT = 1.4; }
  function cnBossDown(h) { const K = CN; cnGo(h, 'fell'); h.pose = 'fall'; h.flyH = 0; cnDragonDown(); cnSnd('crash'); shake = Math.max(shake, 1.4); K.flash = .35; cnCrater(h.x, h.y, 38); cnCrack(h.x, h.y, 8, 120); cnHitProps(h.x, h.y, 100, 200); K.rings.push({ x: h.x, y: h.y, t: 0, life: .8, r: 180 }); burst(h.x, h.y, 28, [190, 170, 150]); h.hp = Math.max(1, h.hp - h.maxHp * .015); floatTxt(h.x, h.y - 70, '¡Derribado!'); }
  function cnFight(dt) {
    const K = CN, d = dragon, safe = d.dead || d.fly || d.inv > 0, h = K.boss;
    if (h.ws !== 'grab') { if (K.gT > 0) { K.gT -= dt; if (K.gT <= 0) K.dAirT = CN_HFLY; } d.air += (K.dAirT - d.air) * Math.min(1, dt * (K.dAirT ? 3 : 14)); }
    if (K.pf && !d.fly && !h.dying && h.ws !== 'fell' && h.ws !== 'grab' && Math.hypot(d.x - h.x, (d.y - h.y) / .66) < 80) cnBossDown(h);
    if (d.fly && !K.pf && !h.dying && ['hover', 'laser', 'nova', 'clap', 'rubble'].includes(h.ws) && Math.random() < .5) { const f = d.fly, ux = h.x - d.x, uy = h.y - d.y, L = Math.hypot(ux, uy) || 1, sg = Math.random() < .5 ? 1 : -1; h.dvx = -uy / L * sg * 340; h.dvy = ux / L * sg * 340 * .66; f.tg = { x: f.x1, y: f.y1, state: 'walk' }; cnGo(h, 'dodge'); cnSnd('whoosh'); floatTxt(h.x, h.y - 80, '¡Esquivó!'); }
    K.pf = !!d.fly;
    for (let i = K.decals.length - 1; i >= 0; i--) { const q = K.decals[i]; if (q.k === 'line') { q.t += dt; if (q.t > 6) K.decals.splice(i, 1); } else if (q.k === 'crater' && q.fo !== undefined) { q.fo += dt; if (q.fo > 2.5) K.decals.splice(i, 1); } }
    for (let i = K.rub.length - 1; i >= 0; i--) {
      const r = K.rub[i]; r.t += dt; const q = (r.t - r.t0) / .95;
      if (q >= 1 && !r.hit) { r.hit = true; shake = Math.max(shake, .5); cnSnd('crash'); burst(r.x, r.y, 12, [170, 150, 130]); if (!safe && Math.hypot(d.x - r.x, (d.y - r.y) / .66) < r.r) { hurtDragon({ x: r.x, y: r.y, dmg: h.dmg }); nudge(d, d.x - r.x, d.y - r.y || .01, 260, .18); } }
      if (r.t > r.t0 + 1.5) K.rub.splice(i, 1);
    }
    for (let i = K.waves.length - 1; i >= 0; i--) {
      const w = K.waves[i]; if (w.d > 0) { w.d -= dt; continue; } w.r += 400 * dt; const dd = Math.hypot(d.x - w.x, (d.y - w.y) / .66); let da = Math.atan2((d.y - w.y) / .66, d.x - w.x) - w.ga; da = Math.atan2(Math.sin(da), Math.cos(da));
      if (!w.hit && !safe && Math.abs(da) > .55 && Math.abs(dd - w.r) < 20) { w.hit = true; hurtDragon({ x: w.x, y: w.y, dmg: h.dmg * 1.05 }); nudge(d, d.x - w.x, d.y - w.y || .01, 420, .22); }
      for (const p of K.props) if (!p.dead && p.st === 'idle' && !w['p' + p.seed] && Math.abs(Math.hypot(p.x - w.x, (p.y - w.y) / .66) - w.r) < 30) { w['p' + p.seed] = 1; cnHurtProp(p, 70); }
      if (w.r > 520) K.waves.splice(i, 1);
    }
    if (d.firing) for (const p of K.props) if (!p.dead && p.st === 'idle') { const dx = p.x - d.x, dy = p.y - d.y, dd = Math.hypot(dx, dy) || 1; if (dd < 90 && (dx * (d.dirX || 0) + dy * (d.dirY || 0)) / dd > .45) cnHurtProp(p, 45 * dt); }
    for (let i = K.bolts.length - 1; i >= 0; i--) { const b = K.bolts[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!safe && Math.hypot(d.x - b.x, (d.y - b.y) / .66) < 15) { hurtDragon({ x: b.x, y: b.y, dmg: h.dmg * .9 }); b.t = b.life; } if (b.t >= b.life || b.x < CN_X0 - 80 || b.x > CN_X1 + 80 || b.y < CN_Y0 - 80 || b.y > CN_Y1 + 80) K.bolts.splice(i, 1); }
    for (const p of K.props) cnPropStep(p, dt);
  }
  function cnKill(h) {
    if (!h.cn) return false; const K = CN;
    if (!h.dying) { h.dying = true; h.hp = 1; dragon.air = CN_HFLY; K.dAirT = CN_HFLY; K.ph = 'dying'; K.et = 0; K.atks = []; K.rub = []; K.waves = []; K.bolts = []; for (const q of K.props) if (q.st === 'lift' || q.st === 'fly') { q.st = 'idle'; q.fh = 0; } K.decals = K.decals.filter(x => x.k === 'crater'); h.beamA = null; cnGo(h, 'dead'); h.eyeT = 0; cine = { t: 0, x: h.x, y: h.y - 10, len: 99999 }; shake = 1; K.flash = .6; cnSnd('boom'); for (const o of heroes) if (o !== h && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; } }
    return true;
  }
  function cnEnd(dt) { // cae al suelo, dice sus últimas palabras y se desvanece la escena
    const K = CN, h = K.boss, d = dragon; K.et += dt; const t = K.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.pose = 'fall'; h.eyeT = 0; h.flyT = 0; h.fallK = Math.min(1, t / 1.2);
    if (cine) { cine.x += (h.x - cine.x) * Math.min(1, dt * 2); cine.y += (h.y - 22 - cine.y) * Math.min(1, dt * 2); } d.face = d.x < h.x ? 1 : -1;
    cnOnce('e0', t, 1.2, () => { shake = 1.2; cnSnd('crash'); burst(h.x, h.y, 26, [190, 170, 150]); K.rings.push({ x: h.x, y: h.y, t: 0, life: 1, r: 140 }); });
    cnOnce('e1', t, 2, () => cnTalk(CN_OUT, () => { K.ph = 'out'; K.ot = 0; }));
  }
  function cnWin() {
    const K = CN, h = K.boss; cine = null; h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 300; dragon.air = 0; city.won = true; city.backT = 3; K.won = true; say('¡Cenit ha caído! +300 oro', '#ffd34a', true);
  }
  function cnToFight() { // salta la escena: el dragón en el suelo frente a él y empieza el combate
    const K = CN, h = K.boss, d = dragon; K.talk = false; K.onEnd = null; K.card = 0; K.fade = 0; K.bars = 0; K.bOn = 0; K.bub = null; K.bul = []; cine = null;
    for (const c of K.cars) c.dead = true; for (const b of K.bld) { b.going = true; b.fall = 1; } K.cops = []; d.x = h.x - 130; d.y = h.y; d.flyH = 0; d.air = CN_HFLY; CN.dAirT = CN_HFLY; CN.gT = 0; d.vx = d.vy = 0; d.face = 1; d.inv = .6;
    h.face = -1; h.pose = 'cross'; h.eyeT = 0; h.flyT = CN_HFLY; h.ws = 'hover'; h.wt = 0; h.cdA = 1.2; K.ph = 'fight'; shake = Math.max(shake, .6); cnSnd('boom');
  }
  // ---------- la escena y el avance de cada fase ----------
  function cnIntroTarget(it) {
    const K = CN, c = K.cars, b = K.bld; if (it < 4.9 || it > 9.9) return null; const by = y => CN_BY - y * .45;
    const seq = [[4.9, c[0].x, c[0].y - 8], [5.45, c[1].x, c[1].y - 8], [6, c[2].x, c[2].y - 8], [6.6, 1200, 330], [7.4, b[3].x, by(b[3].h0)], [8.1, b[2].x, by(b[2].h0)], [8.8, b[1].x, by(b[1].h0)], [9.4, b[0].x, by(b[0].h0)]];
    let cur = seq[0]; for (const s of seq) if (it >= s[0]) cur = s; return { x: cur[1], y: cur[2] };
  }
  function cnBoom(x, y, big) { const K = CN; K.fx.push({ k: 'boom', x, y, t: 0, life: big ? .9 : .7 }); burst(x, y - 8, big ? 36 : 24, [255, 190, 90]); K.flash = Math.max(K.flash, .35); shake = Math.max(shake, big ? 1.1 : .8); cnSnd('boom'); for (let i = 0; i < 8; i++) smoke.push({ x: x + (Math.random() - .5) * 30, y: y - 10, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 50, life: 0, max: 1.2, size: 5 + Math.random() * 5 }); }
  function cnIntro(dt) {
    const K = CN, h = K.boss, d = dragon; K.it += dt; const it = K.it; d.vx = d.vy = 0; d.firing = false;
    K.fade = Math.max(0, 1 - it / 1.3); K.bars = Math.min(1, it / .9); h.face = 1; h.pose = 'stand'; h.flyT = CN_HFLY + Math.sin(it * 2) * 2; h.eyeT = it >= 4 && it < 9.9 ? Math.min(1, (it - 4) / .8) : 0;
    if (cine) { cine.x += (28.6 * 32 - cine.x) * Math.min(1, dt * 2); cine.y += (7.9 * 32 - cine.y) * Math.min(1, dt * 2); }
    if (it > 1.1 && it < 3.4) K.bub = { x: K.cops[0].x - 10, y: K.cops[0].y - 36, txt: '¡Baje de ahí! ¡Última advertencia!', t: it - 1.1, life: 2.3 }; else K.bub = null;
    for (const c of K.cops) { c.shot = Math.max(0, c.shot - dt); if (c.st === 'aim' && it > 2 && it < 5) { c.cd -= dt; if (c.cd <= 0) { c.cd = .22 + Math.random() * .35; c.shot = .07; const p = cnEyePos(h); K.bul.push({ x: c.x - 21, y: c.y - 17, tx: h.x + (Math.random() - .5) * 8, ty: p.y + 22 + Math.random() * 10, t: 0, life: .3 }); cnSnd('shot'); } } }
    for (let i = K.bul.length - 1; i >= 0; i--) { const b = K.bul[i]; b.t += dt; if (b.t >= b.life) { burst(b.tx, b.ty, 3, [255, 230, 140]); if (Math.random() < .35) cnSnd('ping'); K.bul.splice(i, 1); } }
    const tg = cnIntroTarget(it); if (tg) { if (K.bOn < .02) { K.bt.x = tg.x; K.bt.y = tg.y; } K.bOn = Math.min(1, K.bOn + dt * 8); K.bt.x += (tg.x - K.bt.x) * Math.min(1, dt * 9); K.bt.y += (tg.y - K.bt.y) * Math.min(1, dt * 9); if (Math.random() < dt * 40) burst(K.bt.x, K.bt.y, 2, [255, 170, 80]); } else K.bOn = Math.max(0, K.bOn - dt * 6);
    if (it > 4 && it < 4.9 && Math.random() < dt * 6) cnSnd('warn');
    cnOnce('l0', it, 4.9, () => cnSnd('laser'));
    [[5.1, 0], [5.65, 1], [6.2, 2]].forEach(([at, i], n) => cnOnce('car' + i, it, at, () => { const c = K.cars[i]; c.dead = true; cnBoom(c.x, c.y - 10, false); if (n === 0) for (const p of K.cops) { p.st = 'flee'; p.v = 110 + Math.random() * 70; p.vy = (Math.random() - .5) * 50; } }));
    [[7.55, 3], [8.25, 2], [8.95, 1], [9.55, 0]].forEach(([at, i]) => cnOnce('bld' + i, it, at, () => { const b = K.bld[i]; b.going = true; cnSnd('crash'); shake = Math.max(shake, 1.2); K.flash = Math.max(K.flash, .3); for (let q = 0; q < 14; q++) smoke.push({ x: b.x + (Math.random() - .5) * b.w, y: CN_BY - Math.random() * b.h0, vx: (Math.random() - .5) * 50, vy: -20 - Math.random() * 40, life: 0, max: 1.8, size: 8 + Math.random() * 8 }); burst(b.x, CN_BY - b.h0 * .5, 24, [255, 190, 90]); }));
    if (it > 9.9) { K.ph = 'say0'; K.bub = null; cnTalk(CN_SAY0, () => { K.ph = 'arrive'; K.at = 0; cnSnd('flyin'); }); }
  }
  function cnArrive(dt) {
    const K = CN, h = K.boss, d = dragon; K.at += dt; const at = K.at, k = Math.min(1, at / 2.6), e = cnEase(k); d.vx = d.vy = 0; d.firing = false;
    d.x = 3 * 32 + (CN_HX - 150 - 3 * 32) * e; d.y = CN_HY; d.face = 1; d.flyH = CN_HFLY * Math.min(1, at / 1.1) + Math.sin(at * 3) * 2 * (k >= 1 ? 1 : 0); if (k < 1 && Math.random() < dt * 40) smoke.push({ x: d.x - 10, y: d.y - d.flyH + 4, vx: -30, vy: 0, life: 0, max: .5, size: 3 + Math.random() * 3 });
    h.eyeT = 0; h.pose = 'stand'; if (at > 1.5) h.face = -1; h.flyT = CN_HFLY;
    if (cine) { cine.x += ((d.x + h.x) / 2 - cine.x) * Math.min(1, dt * 2.5); cine.y += (8.6 * 32 - cine.y) * Math.min(1, dt * 2); }
    if (at > 3.1) { K.ph = 'talk'; cnTalk(CN_SAY, () => { K.ph = 'land'; K.lt = 0; }); }
  }
  function cnTalking(dt) {
    const K = CN, h = K.boss, d = dragon; d.vx = d.vy = 0; d.firing = false; d.flyH = CN_HFLY + Math.sin(K.t * 2.4) * 3;
    if (cine) { cine.x += ((d.x + h.x) / 2 - cine.x) * Math.min(1, dt * 2); cine.y += (8.9 * 32 - cine.y) * Math.min(1, dt * 2); }
  }
  function cnLand(dt) {
    const K = CN, h = K.boss, d = dragon; K.lt += dt; const t = K.lt; d.vx = d.vy = 0; d.firing = false; d.flyH = CN_HFLY + Math.sin(K.t * 2.4) * 3; h.pose = 'cross'; h.flyT = CN_HFLY; h.face = -1; h.eyeT = 0;
    K.card = Math.min(1, Math.max(0, (t - .5) / .5)) * Math.min(1, Math.max(0, (3.2 - t) / .5));
    if (cine) { cine.x += ((d.x + h.x) / 2 - cine.x) * Math.min(1, dt * 2); cine.y += (9.2 * 32 - cine.y) * Math.min(1, dt * 2); }
    cnOnce('l1', t, .1, () => { shake = Math.max(shake, .4); K.rings.push({ x: d.x, y: d.y - CN_HFLY, t: 0, life: .8, r: 90 }); burst(d.x, d.y - CN_HFLY, 14, [255, 225, 150]); });
    if (t > 3.5) cnToFight();
  }
  function cnUpdate(dt) {
    const K = CN, d = dragon; if (cv.style.filter) cv.style.filter = ''; if (cv.style.transform) cv.style.transform = ''; K.t += dt;
    if (city && city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); return; }
    if (!K.boss) K.boss = cnSpawnBoss();
    const h = K.boss; K.flash = Math.max(0, K.flash - dt * 2); if (K.ph !== 'intro') K.bars += ((K.ph === 'fight' ? 0 : 1) - K.bars) * Math.min(1, dt * 3);
    for (let i = K.rings.length - 1; i >= 0; i--) { K.rings[i].t += dt; if (K.rings[i].t > K.rings[i].life) K.rings.splice(i, 1); }
    for (let i = K.fx.length - 1; i >= 0; i--) { K.fx[i].t += dt; if (K.fx[i].t > K.fx[i].life) K.fx.splice(i, 1); }
    if (K.bub) K.bub.t += dt;
    for (const b of K.bld) { if (b.going && b.fall < 1) b.fall = Math.min(1, b.fall + dt / 1.7); if (b.fall > .2 && Math.random() < dt * 2.2) smoke.push({ x: b.x + (Math.random() - .5) * b.w * .5, y: CN_BY - b.h0 * (1 - .8 * b.fall) * .8, vx: 6, vy: -26, life: 0, max: 2, size: 6 + Math.random() * 5 }); }
    for (const c of K.cars) if (c.dead && Math.random() < dt * 2) smoke.push({ x: c.x + (Math.random() - .5) * 20, y: c.y - 20, vx: 8, vy: -30, life: 0, max: 1.6, size: 5 + Math.random() * 4 });
    for (let i = K.cops.length - 1; i >= 0; i--) { const c = K.cops[i]; if (c.st === 'flee') { if (c.delay > 0) c.delay -= dt; else { c.x += c.v * dt; c.y += c.vy * dt; c.y = Math.max(5.4 * 32, Math.min(16.4 * 32, c.y)); if (c.x > 44.5 * 32) K.cops.splice(i, 1); } } }
    if (K.talk && K.lines) { const L = K.lines[K.line]; if (K.typed < L.length) { const before = Math.floor(K.typed); K.typed = Math.min(L.length, K.typed + dt * (K.ph === 'dying' || K.ph === 'out' ? 15 : 26)); for (let c = before; c < Math.floor(K.typed); c++) if (c % 2 === 0 && L[c] !== ' ') cnVoice(); } else K.doneT += dt; }
    if (K.ph === 'talk') { const P = ['cross', 'open', 'open', 'fist', 'cross', 'cast'][K.line] || 'cross'; h.pose = P; h.eyeT = K.line >= 4 ? .5 : 0; h.face = -1; }
    if (K.ph === 'dying' || K.ph === 'out') { h.pose = 'fall'; }
    if (K.ph === 'intro') cnIntro(dt); else if (K.ph === 'say0') { d.vx = d.vy = 0; d.firing = false; K.bars = 1; h.eyeT = 0; if (cine) { cine.x += (28.6 * 32 - cine.x) * Math.min(1, dt * 2); } } else if (K.ph === 'arrive') cnArrive(dt); else if (K.ph === 'talk') cnTalking(dt); else if (K.ph === 'land') cnLand(dt); else if (K.ph === 'fight') cnFight(dt); else if (K.ph === 'dying') cnEnd(dt); else if (K.ph === 'out') { K.ot += dt; d.vx = d.vy = 0; d.firing = false; if (K.ot > .4 && !K.won) cnWin(); }
  }
  function cnSkip() { // el botón que salta la escena que se está viendo
    const K = CN; if (!K.boss) return;
    if (K.ph === 'dying' || K.ph === 'out') { if (K.talk) { K.talk = false; K.onEnd = null; K.ph = 'out'; K.ot = 1; } return; }
    if (K.ph === 'intro' || K.ph === 'say0' || K.ph === 'arrive' || K.ph === 'talk' || K.ph === 'land') cnToFight();
  }
  const cnSkipBtn = document.createElement('button'); cnSkipBtn.textContent = '⏭ Saltar'; Object.assign(cnSkipBtn.style, { position: 'fixed', top: '74px', right: '10px', zIndex: '100000', display: 'none', font: 'bold 13px system-ui, sans-serif', color: '#fff4d6', background: 'rgba(20,14,34,.82)', border: '1.5px solid #d9b34a', borderRadius: '16px', padding: '7px 12px', cursor: 'pointer' }); cnSkipBtn.addEventListener('click', e => { e.stopPropagation(); cnSkip(); }); cnSkipBtn.addEventListener('pointerup', e => e.stopPropagation()); document.body.appendChild(cnSkipBtn);
  const cnCss = document.createElement('style'); cnCss.textContent = 'body.cnScene #fireBtn, body.cnScene #clawBtn, body.cnScene #flyBtn, body.cnScene #awakeBtn { visibility: hidden !important; }'; document.head.appendChild(cnCss);
  setInterval(() => { const on = mode === 'cenit' && CN.boss && CN.ph !== 'fight' && !CN.won; document.body.classList.toggle('cnScene', !!on); cnSkipBtn.style.display = on ? 'block' : 'none'; }, 150);
  // ---------- música: un trombón lento sobre un latido; los timbales entran en el combate ----------
  const CN_ROOT = [45, 43, 41, 43];
  function cnBar(n, t) {
    const B = .6, root = CN_ROOT[n % 4], fight = CN.ph === 'fight';
    jmTone('sine', MF(root - 12), t, B * 3.9, .08, { a: .3 }); jmTone('sawtooth', MF(root), t, B * 1.9, .028, { a: .25, lp: 700 });
    if (n % 2) jmTone('triangle', MF(root + 12 + [0, 3, 7, 5][n % 4]), t + B * 2, B * 1.6, .04, { a: .05, vib: 5 });
    if (fight) for (let b = 0; b < 4; b++) jmTimpani(t + b * B, b % 2 ? .14 : .3);
  }
  registerMap({ id: 'cenit', name: 'La ciudad caída', label: 'La ciudad caída', ico: '🦸', boss: 'Cenit', region: 'Tierras de leyenda', level: 100, xp: 3000, wave: 60,
    grid: () => CN_GRID, paint: m => drawCenitTiles(m), fights: [], citizens: 0, start: { x: 3, y: 11 }, testStart: { x: 3, y: 11 }, greeting: 'La ciudad caída', bg: '#1a0d12', light: () => 'rgba(70,20,10,0.10)', wide: () => true,
    onEnter: () => cnReset(), update: dt => cnUpdate(dt), drawGround: time => cnGround(time), drawWorld: time => cnWorld(time), drawHud: top => cnHud(top), theme: { bar: 2.4, play: (n, t) => cnBar(n, t) } });
