  // ===== Desafío: El ring — a points fight against a champion that grows stronger. No fire here: jab, ram, tail strike and block =====
  const BX_COLS = 26, BX_ROWS = 17, BX_X0 = 6, BX_X1 = 19, BX_Y0 = 4, BX_Y1 = 12;
  const BX_CX = 13 * 32, BX_CY = 8.5 * 32, BX_RX0 = 6 * 32 + 6, BX_RX1 = 20 * 32 - 6, BX_RY0 = 4 * 32 + 10, BX_RY1 = 13 * 32 - 6;
  function buildRing() {
    const g = [];
    for (let y = 0; y < BX_ROWS; y++) { let r = ''; for (let x = 0; x < BX_COLS; x++) r += (x >= BX_X0 && x <= BX_X1 && y >= BX_Y0 && y <= BX_Y1) ? '.' : '#'; g.push(r); }
    return g;
  }
  const BOXING = buildRing();
  const BX_CROWD = (() => {
    const a = [], T = 32, W0 = BX_COLS * T; let k = 0;
    const add = (x, y) => { x += (hash(k, 7) - .5) * 8; y += (hash(k, 8) - .5) * 6; k++; if (Math.abs(x - 13 * T) < 118 && y > 13.7 * T && y < 15.7 * T) return; a.push({ x, y, c: Math.floor(hash(k, 9) * 8), ph: hash(k, 10) * 6.3, hat: hash(k, 11) < .2 }); };
    for (let y = 14; y < 3.3 * T; y += 17) for (let x = 6; x < W0; x += 15) add(x + (Math.floor(y / 17) % 2) * 7, y);
    for (let y = 13.8 * T; y < 16.9 * T; y += 17) for (let x = 6; x < W0; x += 15) add(x + (Math.floor(y / 17) % 2) * 7, y);
    for (let y = 3.5 * T; y < 13.5 * T; y += 17) { for (let x = 6; x < 5.3 * T; x += 15) add(x + (Math.floor(y / 17) % 2) * 7, y); for (let x = 20.9 * T; x < W0; x += 15) add(x + (Math.floor(y / 17) % 2) * 7, y); }
    return a;
  })();
  const BX_COL = ['#d84a3a', '#3a78c8', '#e8c040', '#3aa860', '#c05ad0', '#e8883a', '#f0f0f0', '#4ac8c8'];
  function drawRingTiles(m) {
    const T = 32, W0 = BX_COLS * T, H0 = BX_ROWS * T;
    m.fillStyle = '#17131f'; m.fillRect(0, 0, W0, H0);
    for (let k = 0; k < 120; k++) { m.fillStyle = `rgba(255,255,255,${.015 + hash(k, 3) * .02})`; m.beginPath(); m.ellipse(hash(k, 4) * W0, hash(k, 5) * H0, 20 + hash(k, 6) * 60, 8 + hash(k, 7) * 20, 0, 0, 6.3); m.fill(); }
    // the stands: tiered benches behind the crowd
    m.fillStyle = '#2a2236'; for (const [x, y, w, h] of [[0, 0, W0, 3.4 * T], [0, 13.4 * T, W0, 3.6 * T], [0, 3.4 * T, 5.4 * T, 10 * T], [20.6 * T, 3.4 * T, 5.4 * T, 10 * T]]) { m.fillRect(x, y, w, h); }
    m.strokeStyle = 'rgba(255,255,255,.06)'; m.lineWidth = 2; for (let y = 10; y < 3.4 * T; y += 22) { m.beginPath(); m.moveTo(0, y); m.lineTo(W0, y); m.stroke(); } for (let y = 13.6 * T; y < H0; y += 22) { m.beginPath(); m.moveTo(0, y); m.lineTo(W0, y); m.stroke(); }
    for (const c of BX_CROWD) { m.fillStyle = BX_COL[c.c]; m.beginPath(); m.roundRect(c.x - 5, c.y + 2, 10, 11, 4); m.fill(); }
    // the ring: apron, canvas, logo
    const x0 = 5.7 * T, y0 = 3.7 * T, w = 14.6 * T, h = 9.6 * T;
    m.fillStyle = '#22202c'; m.fillRect(x0 - 8, y0 - 8, w + 16, h + 16); m.fillStyle = '#6a1a24'; m.fillRect(x0, y0, w, h);
    m.fillStyle = '#2a4aa8'; m.fillRect(6 * T, 4 * T, 14 * T, 9 * T); for (let k = 0; k < 200; k++) { m.fillStyle = `rgba(255,255,255,${hash(k, 12) * .04})`; m.fillRect(6 * T + hash(k, 13) * 14 * T, 4 * T + hash(k, 14) * 9 * T, 26, 2); }
    m.strokeStyle = 'rgba(255,255,255,.55)'; m.lineWidth = 4; m.beginPath(); m.arc(BX_CX, BX_CY, 62, 0, 6.3); m.stroke(); m.lineWidth = 2; m.beginPath(); m.arc(BX_CX, BX_CY, 44, 0, 6.3); m.stroke();
    m.fillStyle = 'rgba(255,255,255,.88)'; m.font = 'bold 30px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('🥊', BX_CX, BX_CY - 2);
    m.fillStyle = 'rgba(255,255,255,.35)'; m.font = 'bold 13px system-ui'; m.fillText('GRAN COMBATE', BX_CX, BX_CY + 82);
  }
  // ---------- sounds ----------
  function bxSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.linearRampToValueAtTime(vol, t + (dl || 0) + Math.min(.04, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); o.connect(g); g.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, f0, f1, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / dd.length); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      if (kind === 'bell') { for (const [f, v] of [[880, .22], [1320, .14], [1760, .08]]) { tone('triangle', f, f * .99, 1.8, v); } tone('triangle', 880, 870, 1.6, .2, .22); }
      else if (kind === 'crowd') { noise(1.8, .16, 900, 400); }
      else if (kind === 'roar') { noise(2.4, .3, 700, 300); tone('sine', 120, 80, 2, .1); }
      else if (kind === 'whistle') { tone('sine', 1900, 2100, .22, .12); tone('sine', 2100, 1850, .3, .12, .22); }
      else if (kind === 'punch') { tone('sine', 150, 50, .12, .6); noise(.08, .25, 1500, 400); }
      else if (kind === 'heavy') { tone('sine', 100, 34, .3, .9); noise(.2, .4, 800, 120, 'lowpass'); }
      else if (kind === 'block') { tone('square', 260, 180, .1, .12); noise(.12, .22, 3500, 1200); }
      else if (kind === 'perfect') { tone('triangle', 660, 1320, .35, .2); tone('triangle', 990, 1980, .35, .14, .08); noise(.3, .3, 4000, 800); }
      else if (kind === 'charge') { tone('sawtooth', 90, 520, .9, .14); }
      else if (kind === 'whiff') { noise(.1, .1, 1800, 700); }
      else if (kind === 'thud') { tone('sine', 70, 24, .7, .9); noise(.45, .4, 300, 90, 'lowpass'); }
      else if (kind === 'rope') { tone('triangle', 180, 120, .18, .12); noise(.12, .12, 900, 300); }
      else if (kind === 'ding') { tone('triangle', 1500, 1500, .4, .16); }
    } catch (e) {}
  }
  // ---------- drawing the fighters ----------
  function bxDrawBoxer(x, y, face, o) {
    const s = o.s || 2, t = o.t || 0, pose = o.pose || 'idle', pt = o.pt || 0, bob = Math.sin(t * 5) * .8;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 9 * s, 9 * s, 3 * s, 0, 0, 6.3); ctx.fill();
    if (o.aura) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -6 * s, 4, 0, -6 * s, 24 * s * (1 + Math.sin(t * 12) * .06)); g.addColorStop(0, `rgba(255,${o.auraG || 80},40,${o.aura})`); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -6 * s, 26 * s, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.scale(face * s, o.flat ? s * .14 : s); ctx.translate(0, o.flat ? 6 : 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1410'; ctx.lineWidth = 1 / s * 1.6;
    const step = Math.hypot(o.vx || 0, o.vy || 0) > 8 ? Math.sin(t * 12) * 2 : 0, lean = pose === 'dash' ? 3 : pose === 'charge' ? -1.5 : 0;
    ctx.fillStyle = '#1e1a28'; ctx.beginPath(); ctx.roundRect(-4.4 + step, 4, 3.8, 6, 1); ctx.roundRect(.6 - step, 4, 3.8, 6, 1); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(-4.6 + step, 8.8, 4.2, 1.6); ctx.fillRect(.4 - step, 8.8, 4.2, 1.6);
    ctx.translate(lean, bob * .3); ctx.fillStyle = o.skin || '#e0a070'; ctx.beginPath(); ctx.roundRect(-7, -8, 14, 14, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,60,30,.45)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, 2); ctx.moveTo(-4, -3); ctx.lineTo(4, -3); ctx.moveTo(-3.6, 0); ctx.lineTo(3.6, 0); ctx.stroke(); ctx.strokeStyle = '#2a1410'; ctx.lineWidth = 1 / s * 1.6;
    ctx.fillStyle = o.trunks || '#d83a3a'; ctx.beginPath(); ctx.roundRect(-6.6, 1, 13.2, 7, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8c040'; ctx.fillRect(-6.6, 1, 13.2, 1.8);
    // arms and gloves: the pose decides where they are
    const glove = (gx, gy, big) => { ctx.fillStyle = o.glove || '#e8202a'; ctx.beginPath(); ctx.arc(gx, gy, big ? 4.2 : 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(gx - 1, gy - 1.2, 1.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(gx - 3.6, gy + 2.4, 3.2, 1.2); };
    const arm = (sx, sy, gx, gy) => { ctx.strokeStyle = '#2a1410'; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(gx, gy); ctx.stroke(); ctx.strokeStyle = o.skin || '#e0a070'; ctx.lineWidth = 3.2; ctx.stroke(); ctx.lineWidth = 1 / s * 1.6; ctx.strokeStyle = '#2a1410'; };
    let a1 = [7, -3, 10, -8], a2 = [-6, -3, 4, -9];
    if (pose === 'jab') { const k = Math.sin(Math.min(1, pt / .18) * Math.PI); a1 = [7, -4, 11 + 14 * k, -6]; }
    else if (pose === 'hook') { const k = pt < .45 ? -pt / .45 * 5 : 18; a1 = [7, -4, pt < .45 ? 4 + k : 18, pt < .45 ? -2 : -7]; a2 = [-6, -3, 3, -9]; }
    else if (pose === 'dash') { a1 = [7, -4, 22, -5]; a2 = [-6, -4, 15, -4]; }
    else if (pose === 'charge') { a1 = [7, -2, 5, -12 - Math.sin(t * 20) * 1.4]; a2 = [-6, -2, -2, -12 + Math.sin(t * 20) * 1.4]; }
    else if (pose === 'flurry') { const p1 = Math.sin(t * 28) > 0; a1 = [7, -4, p1 ? 22 : 8, p1 ? -5 : -8]; a2 = [-6, -3, p1 ? 5 : 20, p1 ? -9 : -4]; }
    else if (pose === 'stun') { a1 = [7, -2, 9, 4]; a2 = [-6, -2, -9, 4]; }
    arm(a2[0], a2[1], a2[2], a2[3]); glove(a2[2], a2[3]); ctx.fillStyle = o.skin || '#e0a070';
    ctx.beginPath(); ctx.arc(0, -11, 4.8, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a1a14'; ctx.beginPath(); ctx.arc(0, -12.4, 4.9, Math.PI, 0); ctx.fill(); if (o.band !== false) { ctx.fillStyle = o.bandC || '#e8c040'; ctx.fillRect(-5, -13, 10, 1.7); }
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -11.6, 1.2, 1.6); ctx.strokeStyle = '#3a1a10'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(.6, -13.2); ctx.lineTo(3.8, -12.2); ctx.stroke(); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(1.4, -8.4, 3, 1.2); if (o.scar) { ctx.strokeStyle = '#a03a2a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-2.4, -13); ctx.lineTo(-1, -9.4); ctx.stroke(); } ctx.lineWidth = 1 / s * 1.6; ctx.strokeStyle = '#2a1410';
    arm(a1[0], a1[1], a1[2], a1[3]); glove(a1[2], a1[3], true);
    ctx.restore();
    if (o.stars) { ctx.save(); ctx.translate(x, y - 24 * s); ctx.fillStyle = '#ffe14a'; for (let k = 0; k < 3; k++) { const a = t * 4 + k * 2.1; ctx.beginPath(); ctx.arc(Math.cos(a) * 9, Math.sin(a) * 3, 2.2, 0, 6.3); ctx.fill(); } ctx.restore(); }
  }
  function bxDrawRef(x, y, face, t, run) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9, 7, 2.4, 0, 0, 6.3); ctx.fill(); ctx.scale(face, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#14141c'; ctx.lineWidth = 1; const step = run ? Math.sin(t * 14) * 2 : 0;
    ctx.fillStyle = '#16161e'; ctx.fillRect(-3.4 + step, 4, 3, 5.6); ctx.fillRect(.6 - step, 4, 3, 5.6);
    ctx.fillStyle = '#f4f4f4'; ctx.beginPath(); ctx.roundRect(-5, -4.6, 10, 11, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1a1a22'; for (let k = 0; k < 4; k++) ctx.fillRect(-5, -3 + k * 2.6, 10, 1.1);
    ctx.fillStyle = '#d83a3a'; ctx.fillRect(-2.4, -5, 4.8, 2); ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(0, -8.6, 4.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a5a62'; ctx.beginPath(); ctx.arc(0, -9.8, 4.6, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.6, -9, 1, 1.4);
    ctx.fillStyle = '#e8c040'; ctx.beginPath(); ctx.arc(4.4, -5.4, 1.6, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(7, -6 + Math.sin(t * 8) * 1); ctx.stroke(); ctx.restore();
  }
  function bxDrawComm(x, y, t, speak, k, cheer) {
    ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.strokeStyle = '#14141c'; ctx.lineWidth = 1; const shirt = k ? '#d86a8a' : '#3a78c8';
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(-6, -4, 12, 12, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(-1.4, -4, 2.8, 5);
    if (cheer) { ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-9, -12 - Math.sin(t * 14) * 2); ctx.moveTo(6, -2); ctx.lineTo(9, -12 + Math.sin(t * 14) * 2); ctx.stroke(); }
    ctx.fillStyle = '#f2c8a0'; ctx.strokeStyle = '#14141c'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -10, 5, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = k ? '#6a2a1a' : '#2a1a14'; ctx.beginPath(); ctx.arc(0, -11.4, 5.2, Math.PI, 0); ctx.fill(); if (k) { ctx.fillRect(-5.4, -11.4, 2, 7); ctx.fillRect(3.4, -11.4, 2, 7); }
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(-2.4, -10.4, 1.2, 1.4); ctx.fillRect(1.2, -10.4, 1.2, 1.4); ctx.fillStyle = '#8a2a2a'; ctx.beginPath(); ctx.ellipse(0, -6.6, 1.8, speak ? 1.2 + Math.abs(Math.sin(t * 16)) * 1.2 : .6, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#2a2a32'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, -10, 6.2, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5.6, -8); ctx.lineTo(-3, -5.4); ctx.stroke(); ctx.fillStyle = '#16161c'; ctx.beginPath(); ctx.arc(-3, -5.2, 1.4, 0, 6.3); ctx.fill(); ctx.restore();
  }
  // ---------- the controls: four buttons that replace the fire and the rest ----------
  const bxCss = document.createElement('style'); bxCss.textContent = `
    .bxb { display: none; position: fixed; border-radius: 50%; overflow: hidden; align-items: center; justify-content: center; color: #fff; touch-action: none; user-select: none; opacity: .92; z-index: 20 }
    .bxb .cd { position: absolute; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,.62); pointer-events: none; height: 0 }
    .bxb small { position: absolute; bottom: 3px; left: 0; right: 0; text-align: center; font: bold 9px system-ui; text-shadow: 0 1px 2px #000; pointer-events: none }
    .bxb.on { transform: scale(.92) }
    .bxb.rdy { box-shadow: 0 0 14px 4px rgba(255,245,160,.85) }
    body.boxing #flyBtn, body.boxing #clawBtn, body.boxing #awakeBtn { display: none !important }
    body.bxFight #fireBtn { display: none !important }
    body.bxFight .bxb, body.bxMorph .bxb { display: flex }
    body.bxMorph #fireBtn { animation: bxOut .7s forwards }
    body.bxMorph .bxb { animation: bxIn .7s .45s both }
    @keyframes bxOut { to { transform: scale(0) rotate(240deg); opacity: 0 } }
    @keyframes bxIn { from { transform: scale(0) rotate(-240deg); opacity: 0 } to { transform: scale(1) rotate(0); opacity: .92 } }`;
  document.head.appendChild(bxCss);
  const bxIn = { jab: false, ram: false, tail: false, blk: false };
  const bxBtns = {};
  for (const [k, ico, name, css] of [['jab', '🥊', 'Jab', 'right:calc(24px + env(safe-area-inset-right));bottom:calc(28px + env(safe-area-inset-bottom));width:80px;height:80px;font-size:36px;border:4px solid #ffcf6b;background:radial-gradient(circle at 40% 35%,#ff7a5c,#c21a1a 70%)'],
    ['blk', '🛡️', 'Bloqueo', 'right:calc(30px + env(safe-area-inset-right));bottom:calc(124px + env(safe-area-inset-bottom));width:66px;height:66px;font-size:30px;border:4px solid #cfe0f4;background:radial-gradient(circle at 40% 35%,#8aa8d8,#3a4d7a 70%)'],
    ['tail', '🌀', 'Cola', 'right:calc(118px + env(safe-area-inset-right));bottom:calc(114px + env(safe-area-inset-bottom));width:58px;height:58px;font-size:26px;border:4px solid #bff0e0;background:radial-gradient(circle at 40% 35%,#6ad8b8,#1f7a6a 70%)'],
    ['ram', '💨', 'Embestida', 'right:calc(116px + env(safe-area-inset-right));bottom:calc(34px + env(safe-area-inset-bottom));width:66px;height:66px;font-size:28px;border:4px solid #ffd9a0;background:radial-gradient(circle at 40% 35%,#ffb04a,#c2560e 70%)']]) {
    const b = document.createElement('div'); b.className = 'bxb'; b.style.cssText = css; b.innerHTML = `<span>${ico}</span><div class="cd"></div><small>${name}</small>`; document.body.appendChild(b); bxBtns[k] = b;
    const on = e => { bxIn[k + 'P'] = true; if (k === 'blk') bxIn.blk = true; else bxIn[k] = true; b.classList.add('on'); e.preventDefault(); if (navigator.vibrate) navigator.vibrate(10); };
    const off = e => { if (k === 'blk') bxIn.blk = false; b.classList.remove('on'); e.preventDefault(); };
    b.addEventListener('touchstart', on, { passive: false }); b.addEventListener('touchend', off, { passive: false }); b.addEventListener('touchcancel', off, { passive: false }); b.addEventListener('mousedown', on); b.addEventListener('mouseup', off); b.addEventListener('mouseleave', off);
  }
  setInterval(() => { const on = mode === 'boxing' && city && city.bx; document.body.classList.toggle('boxing', !!on); if (!on) { document.body.classList.remove('bxFight', 'bxMorph'); } else { const R = city.bx; document.body.classList.toggle('bxFight', R.ctl === 'fight'); document.body.classList.toggle('bxMorph', R.ctl === 'morph'); } }, 120);
  // ---------- the fight ----------
  const BX_ROUNDS = 5, BX_ROUND_T = 45;
  function bxEnter() {
    const T = TILE; dragon.hidden = true; cine = { t: 0, x: BX_CX, y: BX_CY - 10, len: 9999 };
    city.bx = { t: 0, ph: 'intro', ctl: 'none', round: 1, rt: BX_ROUND_T, dY: 0, dE: 0, ptY: 0, ptE: 0, say: { s: '', t: 99 }, banner: null, flash: 0, power: 1, guard: 2.4, glock: false, cd: { jab: 0, ram: 0, tail: 0 }, fx: [], rings: [], att: null, ref: { x: BX_CX, y: BX_RY0 + 4, face: 1, run: false }, ret: { x: 18.2 * T, y: 8.7 * T, st: 'hidden', t: 0 }, hits: 0, mark: [], box: null, ulti: null, log: [], en: { ram: .5, tail: .5 }, cheer: 0, cm: { s: '', t: 99, dur: 4, who: 0, timer: 5, last: '', n: 0 }, rcD: 0, rcB: 0, ropeW: 0, rope: null };
    spawnHero('knight', 4 * T, 8.7 * T); const h = heroes[heroes.length - 1], R = city.bx;
    Object.assign(h, { box: true, mini: true, title: ' ', r: 20, speed: 0, dmg: 0, maxHp: 1e9, hp: 1e9, untouchable: true, face: 1, ws: 'walk', wt: 0, cd: 1, ucd: 12, kbx: 0, kby: 0, anim: 'idle', at: 0, ai: bxBoxerAI, drawFn: bxBoxerDraw, onKill: () => true });
    R.box = h; h.x = 3.6 * T; h.y = 7.6 * T;
  }
  const bxSay = (s, dur) => { const R = city.bx; R.say = { s, t: 0, dur: dur || 3.2 }; };
  function bxBanner(txt, sub, dur) { city.bx.banner = { txt, sub, t: 0, dur: dur || 2.2 }; }
  function bxStrength() { const R = city.bx; return Math.min(2, 1 + .32 * (R.lost || 0)); } // the champion only grows stronger when he loses a round
  // skills are charged by landing hits, not by waiting: the jab feeds the ram, the tail and the guard
  function bxCharge(src) {
    const R = city.bx, E = R.en; if (!E) return;
    if (src === 'jab') { E.ram = Math.min(1, E.ram + .117); E.tail = Math.min(1, E.tail + .16); R.guard = Math.min(2.4, R.guard + .28); }
    else if (src === 'ram') { E.tail = Math.min(1, E.tail + .3); R.guard = Math.min(2.4, R.guard + .6); }
    else if (src === 'tail') { E.ram = Math.min(1, E.ram + .3); R.guard = Math.min(2.4, R.guard + .6); }
    else if (src === 'perfect') { E.ram = Math.min(1, E.ram + .5); E.tail = Math.min(1, E.tail + .5); R.guard = Math.min(2.4, R.guard + 1.2); }
  }
  function bxHurtYou(amt, kx, ky, strong) {
    const R = city.bx, d = dragon; let a = amt, blocked = false;
    if (R.blocking) { a *= .25; blocked = true; bxSnd('block'); sparks.push({ x: d.x + kx * 12, y: d.y - 4, vx: kx * 60, vy: -30, life: 0, max: .3, col: [200, 220, 255] }); burst(d.x + kx * 12, d.y - 4, 5, [200, 220, 255]); } else { bxSnd(strong ? 'heavy' : 'punch'); burst(d.x, d.y - 6, strong ? 14 : 8, [255, 200, 120]); shake = Math.max(shake, strong ? .6 : .25); R.flash = Math.max(R.flash, strong ? .18 : .06); }
    R.dE += a; floatTxt(d.x, d.y - 24, '-' + Math.max(1, Math.round(a))); nudge(d, kx, ky, blocked ? 120 : strong ? 340 : 160, blocked ? .08 : .15);
    return blocked;
  }
  function bxHurtHim(amt, kx, ky, strong, src) {
    const R = city.bx, h = R.box; bxCharge(src); R.dY += amt; h.hurtFlash = .15; floatTxt(h.x, h.y - 40, '-' + Math.round(amt)); bxSnd(strong ? 'heavy' : 'punch'); burst(h.x, h.y - 14, strong ? 14 : 7, [255, 220, 140]); shake = Math.max(shake, strong ? .5 : .18); h.kbx = kx * (strong ? 260 : 90); h.kby = ky * (strong ? 260 : 90); R.hits++;
  }
  function bxBoxerAI(h, dt) {
    const R = city.bx, d = dragon, T = TILE; h.t += dt; h.at += dt; h.vx = h.vy = 0; h.kbx *= Math.max(0, 1 - dt * 6); h.kby *= Math.max(0, 1 - dt * 6);
    if (Math.abs(h.kbx) + Math.abs(h.kby) > 8) { const nx = h.x + h.kbx * dt, ny = h.y + h.kby * dt; if (nx > BX_RX0 && nx < BX_RX1) h.x = nx; if (ny > BX_RY0 && ny < BX_RY1) h.y = ny; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (R.ph !== 'round' && R.ph !== 'tut') { h.face = dx < 0 ? -1 : 1; h.anim = 'idle'; return; }
    const p = R.power; h.cd -= dt; h.ucd -= dt; if (h.ws !== 'dash') h.face = dx < 0 ? -1 : 1;
    if (h.stun > 0) { h.stun -= dt; h.anim = 'stun'; return; }
    const go = s => { h.ws = s; h.wt = 0; h.f = 0; };
    if (h.ws === 'walk') { h.anim = 'idle'; const sp = 82 * Math.pow(p, .55); if (dist > 70) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 44) { h.vx = -ux * sp * .6; h.vy = -uy * sp * .6; } else { h.vx = -uy * sp * .35; h.vy = ux * sp * .35; }
      if (h.ucd <= 0 && dist < 210) { go('ulti'); bxSay('¡CUIDADO! ¡Va a usar su especial!', 2.2); bxSnd('charge'); R.ulti = { t: 0 }; }
      else if (h.cd <= 0 && dist < 96) { const r = Math.random(); go(r < .5 ? 'jab' : r < .8 ? 'hook' : 'dash'); h.hx = ux; h.hy = uy; } }
    else if (h.ws === 'jab') { h.anim = 'jab'; h.at = h.wt % .35; h.wt += dt; for (const tt of [.12, .42]) if (h.wt >= tt && h.f < (tt < .3 ? 1 : 2)) { h.f = tt < .3 ? 1 : 2; if (dist < 80) bxHurtYou(5.6 * p, ux, uy, false); else bxSnd('whiff'); } if (h.wt > .75) { go('walk'); h.cd = Math.max(.3, .72 - .12 * p); } }
    else if (h.ws === 'hook') { h.anim = 'hook'; h.at = h.wt; h.wt += dt; if (h.wt > .5 && !h.f) { h.f = 1; if (dist < 88) bxHurtYou(13.5 * p, ux, uy, true); else bxSnd('whiff'); } if (h.wt > .9) { go('walk'); h.cd = Math.max(.35, 1 - .15 * p); } }
    else if (h.ws === 'dash') { h.anim = 'dash'; h.at = h.wt; h.wt += dt; if (h.wt < .3) { h.vx = h.hx * 430; h.vy = h.hy * 430; if (!h.f && dist < 50) { h.f = 1; bxHurtYou(15 * p, ux, uy, true); } } if (h.wt > .75) { go('walk'); h.cd = Math.max(.35, 1.1 - .15 * p); } }
    else if (h.ws === 'ulti') { h.wt += dt; if (h.wt < .9) { h.anim = 'charge'; h.at = h.wt; R.ulti.t = h.wt; } else if (h.wt < 3.0) { h.anim = 'flurry'; h.at = h.wt; const sp = 80; h.vx = ux * sp * (dist > 60 ? 1 : .2); h.vy = uy * sp * (dist > 60 ? 1 : .2); const n = Math.floor((h.wt - .9) / .25); if (n > h.f && n <= 8) { h.f = n; if (dist < 104) { if (R.blocking) { h.fblk = (h.fblk || 0) + 1; bxHurtYou(8.5 * p, ux, uy, false); } else { h.fmiss = (h.fmiss || 0) + 1; bxHurtYou(8.5 * p, ux, uy, false); } } else { h.fmiss = (h.fmiss || 0) + 1; } } }
      else { if (h.fmiss === 0 || !h.fmiss) { if ((h.fblk || 0) >= 6) { h.stun = 2.4; R.dY += 24; bxCharge('perfect'); R.flash = .35; bxCm('¡Qué bloqueo! ¡Le leyó el especial completo!', true); bxBanner('¡¡BLOQUEO PERFECTO!!', 'Su especial queda anulado', 1.8); bxSay('¡¡Bloqueo perfecto!! ¡El campeón está aturdido!', 3); bxSnd('perfect'); burst(h.x, h.y - 20, 28, [255, 240, 140]); shake = .8; floatTxt(h.x, h.y - 44, '+24'); } } h.fblk = 0; h.fmiss = 0; go('walk'); h.cd = 1; h.ucd = Math.max(6, 12 - 2 * p); R.ulti = null; } }
    if (h.ws !== 'ulti' && R.ulti) R.ulti = null; const nx = h.x + h.vx * dt, ny = h.y + h.vy * dt; if (nx > BX_RX0 && nx < BX_RX1) h.x = nx; if (ny > BX_RY0 && ny < BX_RY1) h.y = ny;
  }
  function bxBoxerDraw(h, time) {
    const R = city.bx, p = R ? R.power : 1, pose = h.anim === 'jab' ? 'jab' : h.anim === 'hook' ? 'hook' : h.anim === 'dash' ? 'dash' : h.anim === 'charge' ? 'charge' : h.anim === 'flurry' ? 'flurry' : h.anim === 'stun' ? 'stun' : 'idle';
    ctx.save(); if (h.hurtFlash > 0 && Math.floor((h.t || 0) * 30) % 2 === 0) ctx.globalAlpha = .65;
    bxDrawBoxer(h.x, h.y, h.face || 1, { s: 2.1 + .12 * (p - 1), t: h.t, pose, pt: h.at, vx: h.vx, vy: h.vy, aura: pose === 'charge' || pose === 'flurry' ? .7 : p > 1.3 ? .22 : 0, auraG: pose === 'flurry' ? 200 : 90, scar: true, stars: pose === 'stun', skin: p > 1.5 ? '#e08a60' : '#e0a070' }); ctx.restore();
  }
  function bxBar(n, t) {
    const R = city && city.bx, B = .5, a = R && R.ph === 'round'; const bass = [28, 28, 31, 26][n % 4];
    for (let b = 0; b < 4; b++) jmTimpani(t + b * B, (b % 2 ? .12 : .3) * (a ? 1 : .6));
    for (let b = 0; b < 8; b++) jmTone('sawtooth', MF(bass + (b % 4 === 3 ? 12 : b % 4 === 1 ? 7 : 0)), t + b * B * .5, B * .4, (a ? .08 : .05), { lp: 420, a: .01 });
    if (a) jmTone('square', MF(64 + (n % 4 === 2 ? 3 : 0)), t, B * 1.8, .03, { lp: 1200, a: .02 });
  }
  // ---------- the flow: intro, the "no fire" scolding, five rounds, the decision ----------
  function bxFlow(dt) {
    const R = city.bx, d = dragon, T = TILE, h = R.box; R.t += dt; const t = R.t;
    d.firing = false; if (R.ph !== 'intro' && R.ph !== 'tut') fireHeld = false; d.hp = d.maxHp;
    for (const k of ['jab', 'ram', 'tail']) R.cd[k] = Math.max(0, R.cd[k] - dt);
    if (R.ph === 'intro') bxIntro(dt, t); else if (R.ph === 'tut') bxTut(dt); else if (R.ph === 'warn') bxWarn(dt); else if (R.ph === 'morph') bxMorph(dt); else if (R.ph === 'round') bxRound(dt); else if (R.ph === 'rest') bxRest(dt); else if (R.ph === 'end') bxEnd(dt);
    R.cheer = Math.max(0, R.cheer - dt); R.ropeW = Math.max(0, R.ropeW - dt * 4); R.cm.t += dt; if (R.rope) { R.rope.t += dt; if (R.rope.t > .5) R.rope = null; } if (R.ph === 'round' || R.ph === 'tut') bxRopes(dt);
    R.flash = Math.max(0, R.flash - dt * 1.5); if (R.banner) { R.banner.t += dt; if (R.banner.t > R.banner.dur) R.banner = null; } R.say.t += dt;
    for (let i = R.rings.length - 1; i >= 0; i--) { R.rings[i].t += dt; if (R.rings[i].t > 1) R.rings.splice(i, 1); }
    for (let i = R.fx.length - 1; i >= 0; i--) { const f = R.fx[i]; f.t += dt; if (f.t > f.life) R.fx.splice(i, 1); }
  }
  // ---------- the ropes push you back in, softly ----------
  function bxRopes(dt) {
    const R = city.bx, d = dragon, h = R.box, T = TILE; R.rcD -= dt; R.rcB -= dt; let nx = 0, ny = 0;
    if (d.x < BX_X0 * T + 14) nx = 1; else if (d.x > (BX_X1 + 1) * T - 14) nx = -1; if (d.y < BX_Y0 * T + 22) ny = 1; else if (d.y > (BX_Y1 + 1) * T - 14) ny = -1;
    if ((nx || ny) && R.rcD <= 0) { R.rcD = .4; nudge(d, nx, ny, 190, .22); R.ropeW = 1; R.rope = { x: d.x - nx * 10, y: d.y - ny * 8, t: 0 }; bxSnd('rope'); }
    let bx = 0, by = 0; if (h.x < BX_RX0 + 8) bx = 1; else if (h.x > BX_RX1 - 8) bx = -1; if (h.y < BX_RY0 + 8) by = 1; else if (h.y > BX_RY1 - 8) by = -1;
    if ((bx || by) && R.rcB <= 0) { R.rcB = .4; h.kbx = bx * 170; h.kby = by * 170; R.ropeW = 1; R.rope = { x: h.x - bx * 14, y: h.y - by * 8, t: 0 }; bxSnd('rope'); }
  }
  // ---------- the two commentators ----------
  const BX_CM = ['Paco', 'Lola'];
  function bxCm(txt, force) { const R = city.bx, C = R.cm; if (!force && C.t < 2.2) return; C.s = txt; C.t = 0; C.dur = Math.max(3.4, 1.4 + txt.length * .055); C.who = (C.who + 1) % 2; C.last = txt; }
  const bxPick = a => a[Math.floor(Math.random() * a.length)];
  function bxCommentary() {
    const R = city.bx, diff = R.dY - R.dE, tot = R.dY + R.dE, left = R.rt, early = left > BX_ROUND_T - 9, pts = `${R.ptY} a ${R.ptE}`; let L;
    const scoreLine = () => { if (R.round === 1) return null; if (R.ptY === R.ptE) return R.ptY === 0 ? 'Seguimos sin puntos en el marcador.' : R.ptY === 1 ? 'Cada uno lleva 1 punto. ¡Todo igualado!' : `Cada uno lleva ${R.ptY} puntos. ¡Esto se decide al final!`; if (R.ptY > R.ptE) return R.ptY - R.ptE >= 2 ? `El dragón domina el marcador: ${pts}.` : `El dragón va arriba ${pts}.`; return R.ptE - R.ptY >= 2 ? `El campeón domina el marcador: ${R.ptE} a ${R.ptY}.` : `El campeón va arriba ${R.ptE} a ${R.ptY}.`; };
    if (R.round === BX_ROUNDS && early && Math.random() < .6) L = bxPick(['¡Último round! Todo se decide ahora.', `Último round con el marcador ${pts}. ¡Qué tensión!`]);
    else if (early && tot < 10) L = bxPick(['Se estudian los dos, todavía sin daño.', 'Empiezan tanteando el round, atentos.', '¡Comienza el round! A ver quién pega primero.']);
    else if (left < 10) L = diff > 12 ? bxPick(['¡Diez segundos! El dragón lleva el round, pero todo puede cambiar.', 'Quedan segundos y el dragón va ganando el round.']) : diff < -12 ? bxPick(['¡Quedan diez segundos y el campeón va arriba!', 'El campeón lleva el round, ¡el dragón necesita un golpe ya!']) : '¡Diez segundos y el round está parejísimo! ¡Se definirá en el último golpe!';
    else if (Math.random() < .35 && scoreLine()) L = scoreLine();
    else if (Math.abs(diff) < Math.max(10, tot * .12)) L = bxPick(['Va parejísimo este round, nadie cede.', 'Daño igualado: cualquiera se lleva el round.', '¡Qué pelea tan pareja! Ninguno da ventaja.']);
    else if (diff > 0) L = diff > tot * .4 ? bxPick(['El dragón está dominando este round por completo.', '¡El dragón lo tiene contra las cuerdas! Gran round.']) : bxPick(['El dragón lleva ventaja en este round.', 'Ligera ventaja del dragón, pero el campeón puede reaccionar.']);
    else L = -diff > tot * .4 ? bxPick(['El campeón está arrasando en este round.', '¡Qué paliza! El campeón domina este round.']) : bxPick(['El campeón lleva la ventaja en este round.', 'Pequeña ventaja del campeón, ¡el dragón debe responder!']);
    if (L === R.cm.last) L = bxPick(['¡Qué pelea, amigos!', 'El público está en pie, ¡esto es boxeo!']);
    bxCm(L, true);
  }
  function bxIntro(dt, t) {
    const R = city.bx, h = R.box, T = TILE, ret = R.ret; cine.x = BX_CX; cine.y = BX_CY - 14; h.t += dt; h.face = 1;
    if (t < .2 && !R.s0) { R.s0 = true; bxSnd('roar'); bxSay('¡¡Damas y caballeros, bienvenidos al GRAN COMBATE!!', 3.4); }
    if (t > 1.6 && !R.sc1) { R.sc1 = true; bxCm('¡Buenas noches! Hoy tenemos una pelea que nadie olvidará.', true); }
    if (t > 3.2 && !R.s1) { R.s1 = true; bxSay('¡En la esquina izquierda... EL CAMPEÓN!!', 3.4); bxSnd('crowd'); bxBanner('EL CAMPEÓN', 'Invicto en 47 combates', 2.6); }
    if (t > 3.2) { const k = Math.min(1, (t - 3.2) / 1.6); h.x = 3.6 * T + (8.2 * T - 3.6 * T) * (k * (2 - k)); h.y = 7.8 * T + Math.sin(k * 6) * 4; h.vx = k < 1 ? 70 : 0; } else h.x = 3.6 * T;
    if (t > 5.4 && !R.sc2) { R.sc2 = true; bxCm('El campeón llega invicto. ¿Quién será su rival hoy?', true); }
    if (t > 6.6 && !R.s2) { R.s2 = true; bxSay('¡Y en la esquina derecha... su rival...! ¿Eh?', 3.2); ret.st = 'walk'; ret.t = 0; }
    if (ret.st === 'walk') { ret.t += dt; ret.x = 21.6 * T - Math.min(1, ret.t / 1.2) * 3.4 * T; if (ret.t > 1.6) { ret.st = 'wait'; ret.t = 0; } }
    if (ret.st === 'wait') { ret.t += dt; if (ret.t > .6 && !R.s3) { R.s3 = true; bxSay('¿Qué es esa sombra?...', 2.4); } if (ret.t > 1.2) { ret.st = 'shadow'; ret.t = 0; } }
    if (ret.st === 'shadow') { ret.t += dt; if (ret.t > 1.3) { ret.st = 'crush'; ret.t = 0; R.rings.push({ x: ret.x, y: ret.y + 10, t: 0 }); shake = 1.4; R.flash = .6; bxSnd('thud'); burst(ret.x, ret.y, 40, [210, 200, 190]); dragon.hidden = false; d2(); R.cheer = 3; bxSay('¡¡UN DRAGÓN PANZÓN!! ¡Aplastó al retador!!', 3.6); bxBanner('¡UN DRAGÓN PANZÓN!', 'El retador ya no pelea...', 2.8); } }
    function d2() { dragon.x = ret.x; dragon.y = ret.y; dragon.vx = dragon.vy = 0; dragon.dirX = -1; dragon.dirY = 0; dragon.face = -1; }
    if (ret.st === 'crush') { ret.t += dt; dragon.vx = dragon.vy = 0; if (ret.t > 2.8 && !R.s4) { R.s4 = true; bxSnd('whistle'); bxSay('¡Que comience el combate!', 2.4); bxSnd('bell'); bxBanner('¡COMIENCEN!', '', 1.6); } if (ret.t > 3.2) { ret.st = 'gone'; cine = null; R.ph = 'tut'; R.t0 = R.t; R.ctl = 'none'; } }
  }
  function bxTut(dt) {
    const R = city.bx, d = dragon, T = TILE, h = R.box; R.tt = (R.tt || 0) + dt; if (R.tt > 6.5 && !R.hint) { R.hint = true; bxSay('¡Vamos, dragón! ¡Usa tu mejor ataque!', 3); }
    if (fireHeld || d.firing) { R.ph = 'warn'; R.wt = 0; R.dE = 0; R.dY = 0; R.ulti = null; R.box.ws = 'walk'; R.box.stun = 0; R.box.cd = 1; R.box.ucd = 12; R.box.hx = 0; R.box.f = 0; fireHeld = false; cine = { t: 0, x: d.x, y: d.y - 10, len: 9999 }; bxSnd('whistle'); bxBanner('¡ALTO!', '', 1.4); shake = .6; R.ref.run = true; R.say = { s: '¡¡ALTO!!', t: 0, dur: 1.6 }; }
  }
  function bxWarn(dt) {
    const R = city.bx, d = dragon, T = TILE; R.wt += dt; const t = R.wt; fireHeld = false; d.vx = d.vy = 0; cine.x = d.x; cine.y = d.y - 10; d.firing = false;
    const rf = R.ref; const tx = d.x + 26, ty = d.y - 4; rf.x += (tx - rf.x) * Math.min(1, dt * 6); rf.y += (ty - rf.y) * Math.min(1, dt * 6); rf.face = -1; rf.t = (rf.t || 0) + dt;
    if (t > 1.1 && !R.w1) { R.w1 = true; rf.run = false; bxSay('¡Esta es una pelea de FUERZA!', 2.8); } if (t > 3.6 && !R.w2) { R.w2 = true; bxSay('¡No puedes usar fuego aquí!', 2.8); smoke.push({ x: d.x + d.dirX * 14, y: d.y - 4, vx: 0, vy: -20, life: 0, max: .8, size: 8 }); burst(d.x, d.y - 8, 10, [200, 200, 200]); bxSnd('whiff'); }
    if (t > 6.2) { R.ph = 'morph'; R.mt = 0; R.ctl = 'morph'; bxSay('Jab, Embestida, Cola y Bloqueo. ¡Conecta jabs para cargarlos!', 3.6); bxSnd('ding'); }
  }
  function bxMorph(dt) { const R = city.bx, d = dragon; R.mt += dt; d.vx = d.vy = 0; fireHeld = false; cine.x = d.x; cine.y = d.y - 10; R.ref.x += (BX_CX - R.ref.x) * Math.min(1, dt * 1.4); R.ref.y += ((BX_RY0 + 6) - R.ref.y) * Math.min(1, dt * 1.4); if (R.mt > 1.5) { R.ctl = 'fight'; } if (R.mt > 3.6) { cine = null; bxStartRound(); } }
  function bxStartRound() {
    const R = city.bx, T = TILE, h = R.box, d = dragon; R.ph = 'round'; R.rt = BX_ROUND_T; R.dY = 0; R.dE = 0; R.ctl = 'fight'; R.power = bxStrength(); h.ws = 'walk'; h.cd = 1.2; h.ucd = 11 - R.round; h.stun = 0; R.ulti = null; h.x = 8.4 * T; h.y = 8.4 * T; d.x = 17.6 * T; d.y = 8.6 * T; d.dirX = -1; d.dirY = 0; d.face = -1; R.guard = 2.4; R.glock = false; R.en = { ram: .5, tail: .5 }; R.ref.x = BX_CX; R.ref.y = BX_RY0 + 6; R.ref.run = false;
    bxSnd('bell'); const grew = R.grew; R.grew = false; bxBanner('RONDA ' + R.round, R.round === 1 ? '¡Pelea!' : grew ? '¡El campeón vuelve más fuerte!' : '¡Sigue el combate!', 2); bxSay(R.round === 1 ? '¡Primer round! ¡Gana quien haga más daño!' : grew ? BX_PWR[Math.floor(Math.random() * BX_PWR.length)] : R.round === BX_ROUNDS ? '¡ÚLTIMO ROUND! ¡Todo se decide aquí!' : '¡Comienza el round ' + R.round + '!', 3);
  }
  const BX_PWR = ['¡Perdió el round y se enfureció! ¡Viene más fuerte!', '¡El campeón se tomó una bebida energética!', '¡Herido en el orgullo, el campeón sube el ritmo!', '¡La multitud lo anima y se pone más fuerte!'];
  function bxRound(dt) {
    const R = city.bx, d = dragon, T = TILE, h = R.box; R.rt -= dt; h.t += dt; R.power = bxStrength();
    // the player's guard: a short bar, so the block has to be timed
    if (bxIn.blk && !R.glock && R.guard > 0) { R.blocking = true; R.guard = Math.max(0, R.guard - dt); if (R.guard <= 0) { R.glock = true; R.blocking = false; floatTxt(d.x, d.y - 30, '¡Guardia rota!'); } } else { R.blocking = false; if (R.glock && R.guard >= 1.2) R.glock = false; }
    // attacks
    const toward = () => { const dx = h.x - d.x, dy = h.y - d.y, l = Math.hypot(dx, dy) || 1; if (l < 120) { d.dirX = dx / l; d.dirY = dy / l; d.face = dx < 0 ? -1 : 1; } return [d.dirX || 1, d.dirY || 0]; };
    if (bxIn.jabP) { bxIn.jabP = false; if (R.cd.jab <= 0 && !R.att) { R.cd.jab = .30; const [ux, uy] = toward(); R.att = { k: 'jab', t: 0, ux, uy, hit: false }; } }
    if (bxIn.ramP) { bxIn.ramP = false; if (R.en.ram >= 1 && !R.att) { R.en.ram = 0; const [ux, uy] = toward(); R.att = { k: 'ram', t: 0, ux, uy, hit: false }; nudge(d, ux, uy, 620, .28); bxSnd('whiff'); } }
    if (bxIn.tailP) { bxIn.tailP = false; if (R.en.tail >= 1 && !R.att) { R.en.tail = 0; R.att = { k: 'tail', t: 0, hit: false, ux: d.dirX || 1, uy: d.dirY || 0 }; bxSnd('whiff'); } }
    const A = R.att; if (A) { A.t += dt; const dx = h.x - d.x, dy = h.y - d.y, dist = Math.hypot(dx, dy) || 1, dot = (dx * A.ux + dy * A.uy) / dist;
      if (A.k === 'jab') { if (!A.hit && A.t > .06) { A.hit = true; if (dist < 62 && dot > .35) bxHurtHim(5, dx / dist, dy / dist, false, 'jab'); else bxSnd('whiff'); } if (A.t > .2) R.att = null; }
      else if (A.k === 'ram') { if (!A.hit && dist < 44 && dot > .2) { A.hit = true; bxHurtHim(20, dx / dist, dy / dist, true, 'ram'); h.stun = Math.max(h.stun || 0, .7); bxSay('¡¡Embestida del dragón!!', 2); } if (A.t > .32) R.att = null; }
      else if (A.k === 'tail') { if (!A.hit && A.t > .14) { A.hit = true; if (dist < 90) { bxHurtHim(14, dx / dist, dy / dist, true, 'tail'); h.stun = Math.max(h.stun || 0, .4); } else bxSnd('whiff'); } if (A.t > .45) R.att = null; } }
    R.cm.timer -= dt; if (R.cm.timer <= 0) { R.cm.timer = 6 + Math.random() * 2.5; bxCommentary(); }
    if (R.rt <= 0) bxEndRound();
  }
  function bxEndRound() {
    const R = city.bx, h = R.box; R.ph = 'rest'; R.rest = 0; R.blocking = false; const youWon = R.dY > R.dE, tie = Math.round(R.dY) === Math.round(R.dE); if (!tie) { if (youWon) { R.ptY++; R.lost = (R.lost || 0) + 1; R.grew = true; } else R.ptE++; } R.mark.push(tie ? '=' : youWon ? 'Y' : 'E'); h.ws = 'walk'; R.ulti = null; h.stun = 0; cine = { t: 0, x: BX_CX, y: BX_CY - 10, len: 9999 };
    if (!tie) R.cheer = 3.8; bxSnd('bell'); bxSnd('crowd'); bxBanner('¡TIEMPO!', tie ? 'Empate en el round' : youWon ? 'Round para el dragón' : 'Round para el campeón', 2.6); bxSay(tie ? `Round ${R.round}: ¡empate! (${Math.round(R.dY)} contra ${Math.round(R.dE)})` : youWon ? `¡Round ${R.round} para el dragón! ${Math.round(R.dY)} contra ${Math.round(R.dE)}` : `Round ${R.round} para el campeón: ${Math.round(R.dE)} contra ${Math.round(R.dY)}`, 3.4);
  }
  function bxRest(dt) {
    const R = city.bx, d = dragon, h = R.box; R.rest += dt; d.vx = d.vy = 0; h.t += dt; if (R.rest > 1.4 && !R.cmR) { R.cmR = true; bxCm(R.ptY === R.ptE ? `Van ${R.ptY} a ${R.ptE}. ¡Totalmente igualado!` : R.ptY > R.ptE ? `El dragón va ganando ${R.ptY} a ${R.ptE}.` : `El campeón va ganando ${R.ptE} a ${R.ptY}.`, true); } if (R.rest > 3.6) { cine = null; if (R.round >= BX_ROUNDS) { R.ph = 'end'; R.et = 0; cine = { t: 0, x: BX_CX, y: BX_CY - 10, len: 9999 }; bxFinish(); } else { R.round++; R.cmR = false; R.cm.timer = 7; bxStartRound(); } }
  }
  function bxFinish() {
    const R = city.bx; let win = R.ptY > R.ptE; if (R.ptY === R.ptE) win = R.sumY > R.sumE; R.win = win; R.tieBreak = R.ptY === R.ptE;
    R.cheer = 6; bxCm(win ? `¡Increíble! El dragón gana ${R.ptY} a ${R.ptE}.` : `El campeón retiene su invicto, ${R.ptE} a ${R.ptY}.`, true); bxSnd('bell'); bxSnd('roar'); bxBanner(win ? '¡VICTORIA POR DECISIÓN!' : 'DERROTA POR DECISIÓN', `${R.ptY} puntos contra ${R.ptE}`, 5); bxSay(win ? `¡¡El ganador por decisión... EL DRAGÓN PANZÓN!!` : `El ganador por decisión... el campeón.`, 4.6);
  }
  function bxEnd(dt) {
    const R = city.bx; R.et += dt; dragon.vx = dragon.vy = 0; if (R.win && R.et > 1.2) { const rf = R.ref, dd = dragon, ex = dd.x + 26, ey = dd.y - 4; rf.x += (ex - rf.x) * Math.min(1, dt * 1.6); rf.y += (ey - rf.y) * Math.min(1, dt * 1.6); rf.run = Math.abs(ex - rf.x) > 3; } if (R.et > 6.5 && !R.done) { R.done = true; if (R.win) { city.won = true; gold += 150; say('¡Ganaste el combate! +150 oro', '#ffd34a', true); decoGrantTrophy(); } else say('Perdiste por decisión. ¡Inténtalo otra vez!', '#ff9a8a', true); city.backT = 3; }
    if (R.done) { city.backT -= dt; if (city.backT <= 0) travel('dungeon'); }
  }
  function bxUpdate(dt) {
    const R = city.bx; if (!R) return; R.sumY = (R.sumY || 0); R.sumE = (R.sumE || 0); const pY = R.dY, pE = R.dE;
    bxFlow(dt); if (R.ph === 'round') { R.sumY += Math.max(0, R.dY - pY); R.sumE += Math.max(0, R.dE - pE); }
    const rt = R.ph === 'round' ? R.rt : 0; bxBtns.jab.querySelector('.cd').style.height = (R.cd.jab / .30 * 100) + '%'; for (const k of ['ram', 'tail']) { bxBtns[k].querySelector('.cd').style.height = ((1 - R.en[k]) * 100) + '%'; bxBtns[k].classList.toggle('rdy', R.en[k] >= 1); } bxBtns.blk.classList.toggle('rdy', R.guard >= 2.3 && !R.glock); bxBtns.blk.querySelector('.cd').style.height = (R.glock ? 100 : (1 - R.guard / 2.4) * 100) + '%';
    if (R.ph === 'rest' || R.ph === 'end' || R.ph === 'intro' || R.ph === 'warn' || R.ph === 'morph') { bxIn.jab = bxIn.ram = bxIn.tail = false; bxIn.jabP = bxIn.ramP = bxIn.tailP = false; }
  }
  function bxGround(time) {
    const R = city.bx; if (!R) return; const T = TILE;
    // the crowd, jumping, with their arms up when something big happens
    for (const c of BX_CROWD) { const ch = R.cheer > 0 ? Math.min(1, R.cheer) : 0, up = Math.sin(time * 5 + c.ph) * 1.6 + (R.flash > .1 ? Math.sin(time * 12 + c.ph) * 2 : 0) - ch * Math.abs(Math.sin(time * 9 + c.ph)) * 8; if (ch > 0) { ctx.strokeStyle = '#f2c8a0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(c.x - 4, c.y + 6 + up); ctx.lineTo(c.x - 7, c.y - 6 + up - Math.sin(time * 14 + c.ph) * 2); ctx.moveTo(c.x + 4, c.y + 6 + up); ctx.lineTo(c.x + 7, c.y - 6 + up + Math.sin(time * 14 + c.ph) * 2); ctx.stroke(); } ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(c.x, c.y - 1 + up, 4.2, 0, 6.3); ctx.fill(); ctx.fillStyle = c.hat ? '#d83a3a' : ['#2a1a14', '#6a4a2a', '#c8a05a', '#1a1a1a'][c.c % 4]; ctx.beginPath(); ctx.arc(c.x, c.y - 2.4 + up, 4.4, Math.PI, 0); ctx.fill(); }
    // the commentators' desk, in the gap of the stands
    { const dx = BX_CX, dy = 14.6 * T, jump = R.cheer > 0 ? Math.abs(Math.sin(time * 9)) * 9 * Math.min(1, R.cheer) : 0, speak = R.cm.t < R.cm.dur;
      for (const [k, ox] of [[0, -34], [1, 34]]) bxDrawComm(dx + ox, dy - 6 - jump, time + k, R.cm.who === k && speak, k, R.cheer > 0);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(dx - 84, dy + 14, 172, 6); ctx.fillStyle = '#5a3a22'; ctx.fillRect(dx - 80, dy + 2, 160, 14); ctx.fillStyle = '#7a5232'; ctx.fillRect(dx - 80, dy + 2, 160, 4); ctx.fillStyle = '#2a1a12'; ctx.fillRect(dx - 80, dy + 16, 160, 6); ctx.fillStyle = '#e8c040'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('COMENTARISTAS', dx, dy + 9);
      for (const ox of [-34, 34]) { ctx.fillStyle = '#16161c'; ctx.fillRect(dx + ox - 2, dy - 4, 4, 7); ctx.beginPath(); ctx.arc(dx + ox, dy - 5, 3, 0, 6.3); ctx.fill(); } }
    // what they say: a small bubble under the desk, away from the ring
    if (R.cm.s && R.cm.t < R.cm.dur) { const C = R.cm, a = Math.min(1, (C.dur - C.t) / .4, C.t / .15 + .2), bx = BX_CX + (C.who ? 34 : -34), by = 14.6 * T + 28; ctx.save(); ctx.globalAlpha = Math.max(0, a) * .92; ctx.font = 'bold 10px system-ui'; const words = C.s.split(' '), lines = []; let cur = ''; for (const w of words) { if (ctx.measureText(cur + ' ' + w).width > 196 && cur) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur); const bw = Math.min(210, Math.max(...lines.map(l => ctx.measureText(l).width)) + 36), bh = lines.length * 12 + 14, x0 = Math.max(4, Math.min(BX_COLS * T - bw - 4, BX_CX - bw / 2));
      ctx.fillStyle = 'rgba(10,18,32,.9)'; ctx.strokeStyle = C.who ? 'rgba(255,160,190,.75)' : 'rgba(130,190,255,.75)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(x0, by, bw, bh, 6); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 5, by + .5); ctx.lineTo(bx, by - 7); ctx.lineTo(bx + 5, by + .5); ctx.fillStyle = 'rgba(10,18,32,.9)'; ctx.fill(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.who ? '#ff9ec0' : '#8ac4ff'; ctx.fillText('🎙️', x0 + 5, by + 9); ctx.fillStyle = '#eef4ff'; lines.forEach((l, i) => ctx.fillText(l, x0 + 24, by + 9 + i * 12)); ctx.restore(); }
    // ropes with corner posts
    const x0 = 6 * T + 4, x1 = 20 * T - 4, y0 = 4 * T + 6, y1 = 13 * T - 8;
    for (const [i, col] of [[0, '#e8e8e8'], [1, '#d83a3a'], [2, '#e8e8e8']]) { const o = i * 6; const wb = Math.sin(time * 40 + i) * R.ropeW * 2.2; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 4; ctx.strokeRect(x0 + o * .3 + 2 - wb, y0 + o * .5 + 3 - wb, x1 - x0 - o * .6 + wb * 2, y1 - y0 - o + wb * 2); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x0 + o * .3 - wb, y0 + o * .5 - wb, x1 - x0 - o * .6 + wb * 2, y1 - y0 - o + wb * 2); }
    if (R.rope) { ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${.7 - R.rope.t * 1.4})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(R.rope.x, R.rope.y, 10 + R.rope.t * 40, 0, 6.3); ctx.stroke(); ctx.restore(); }
    for (const [px, py, col] of [[x0, y0, '#d83a3a'], [x1, y0, '#3a78c8'], [x0, y1, '#e8e8e8'], [x1, y1, '#e8e8e8']]) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(px + 3, py + 6, 9, 4, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a2a32'; ctx.fillRect(px - 4, py - 14, 8, 22); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(px - 7, py - 10, 14, 14, 4); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1.4; ctx.stroke(); }
    // shadow of the falling dragon
    const ret = R.ret; if (ret.st === 'shadow') { const k = Math.min(1, ret.t / 1.3); ctx.fillStyle = `rgba(0,0,0,${.15 + .35 * k})`; ctx.beginPath(); ctx.ellipse(ret.x, ret.y + 8, 8 + 46 * k, 4 + 22 * k, 0, 0, 6.3); ctx.fill(); }
    for (const r of R.rings) { ctx.save(); ctx.strokeStyle = `rgba(240,230,210,${1 - r.t})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(r.x, r.y, 14 + r.t * 140, (14 + r.t * 140) * .45, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    // the challenger who did not make it
    if (ret.st === 'walk' || ret.st === 'wait' || ret.st === 'shadow') bxDrawBoxer(ret.x, ret.y, -1, { s: 1.9, t: R.t, trunks: '#3a78c8', glove: '#3a78c8', band: false, skin: '#d8a078', vx: ret.st === 'walk' ? 40 : 0, pose: 'idle' });
    if (ret.st === 'crush' || ret.st === 'gone') { const k = Math.min(1, ret.t / .3); if (ret.st === 'crush') bxDrawBoxer(ret.x, ret.y + 6, -1, { s: 1.9, t: R.t, trunks: '#3a78c8', glove: '#3a78c8', band: false, skin: '#d8a078', flat: true, stars: true }); }
  }
  function bxWorld(time) {
    const R = city.bx; if (!R) return; const d = dragon, T = TILE;
    // the referee
    const rf = R.ref; if (R.ph === 'round') { const h = R.box, tx = (d.x + h.x) / 2, ty = BX_RY0 + 8; rf.x += (tx - rf.x) * .02; rf.y += (ty - rf.y) * .05; rf.run = false; } rf.t = (rf.t || 0) + .016; bxDrawRef(rf.x, rf.y, rf.x < d.x ? 1 : -1, rf.t, rf.run);
    if (R.ph === 'end' && R.win && R.et > 1.2) { const rfs = rf.x < d.x ? 1 : -1; ctx.save(); ctx.translate(rf.x + rfs * 9, rf.y - 17); ctx.scale(.55, .55); drawTrophy(0, 0, time); ctx.restore(); if (R.et > 3.4) { const al = Math.min(1, (R.et - 3.4) * 2); ctx.save(); ctx.globalAlpha = al; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 8px system-ui'; ctx.lineWidth = 2.4; ctx.strokeStyle = '#14141c'; ctx.fillStyle = '#ffe48a'; const hx = (rf.x + d.x) / 2, hy = rf.y - 34; ctx.strokeText('Puedes usarlo como decoración en Editar', hx, hy); ctx.fillText('Puedes usarlo como decoración en Editar', hx, hy); ctx.restore(); } }
    if (R.ph === 'round' || R.ph === 'rest') { // gloves on the dragon
      ctx.save(); const fx = d.dirX || 1, fy = d.dirY || 0; for (const sd of [-1, 1]) { const gx = d.x + fx * 12 + -fy * sd * 8, gy = d.y - 4 + fy * 8 + fx * sd * 4; ctx.fillStyle = '#d82a34'; ctx.strokeStyle = '#3a0a10'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(gx, gy, 4.2, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(gx - 1, gy - 1, 1.3, 0, 6.3); ctx.fill(); } ctx.restore();
      const A = R.att; if (A) { ctx.save(); ctx.translate(d.x, d.y - 4); if (A.k === 'jab') { const k = Math.sin(Math.min(1, A.t / .2) * Math.PI); ctx.fillStyle = '#e8202a'; ctx.strokeStyle = '#3a0a10'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(A.ux * (14 + 30 * k), A.uy * (14 + 30 * k), 6.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.strokeStyle = `rgba(255,255,255,${.6 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A.ux * 10, A.uy * 10); ctx.lineTo(A.ux * (20 + 30 * k), A.uy * (20 + 30 * k)); ctx.stroke(); }
        else if (A.k === 'tail') { const k = A.t / .45; ctx.rotate(k * 7); ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, 52, 0, 3.6); ctx.stroke(); ctx.strokeStyle = `rgba(110,230,200,${1 - k})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 60, .4, 3.2); ctx.stroke(); }
        else if (A.k === 'ram') { ctx.strokeStyle = 'rgba(255,200,120,.7)'; ctx.lineWidth = 3; for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(-A.ux * 14 + A.uy * k * 8, -A.uy * 14 - A.ux * k * 8); ctx.lineTo(-A.ux * 40 + A.uy * k * 8, -A.uy * 40 - A.ux * k * 8); ctx.stroke(); } }
        ctx.restore(); }
      if (R.blocking) { ctx.save(); ctx.translate(d.x, d.y - 4); ctx.strokeStyle = 'rgba(190,225,255,.9)'; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(120,180,255,.22)'; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore(); } }
    const h = R.box; if ((R.ph === 'round' || R.ph === 'tut') && R.ulti && h.ws === 'ulti') { const q = h.wt < .9 ? h.wt / .9 : 1; ctx.save(); ctx.translate(h.x, h.y); ctx.strokeStyle = `rgba(255,${h.wt < .9 ? 100 : 200},50,${.5 + .4 * q})`; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.arc(0, 0, 104, 0, 6.3); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = `rgba(255,70,40,${.04 + .08 * q})`; ctx.fill(); ctx.restore(); if (h.wt < .9) { ctx.fillStyle = '#fff6c8'; ctx.strokeStyle = '#6a1a10'; ctx.lineWidth = 3; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center'; const tx = '¡SUPER!'; ctx.strokeText(tx, h.x, h.y - 52); ctx.fillText(tx, h.x, h.y - 52); } else { const left = 2.9 - h.wt; ctx.fillStyle = R.blocking ? '#9affb0' : '#fff6c8'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.strokeStyle = '#102010'; ctx.lineWidth = 3; ctx.strokeText('¡MANTÉN EL BLOQUEO!', h.x, h.y - 52); ctx.fillText('¡MANTÉN EL BLOQUEO!', h.x, h.y - 52); } }
  }
  function bxHud(top) {
    const R = city && city.bx; if (!R) return; if (R.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${R.flash * .5})`; ctx.fillRect(0, 0, W, H); }
    if (R.ph === 'intro') { const bh = H * .09 * Math.min(1, R.t / .6); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    const y = top + 96;
    if (R.ph !== 'intro') { // the scoreboard
      ctx.save(); ctx.fillStyle = 'rgba(10,10,24,.82)'; ctx.fillRect(8, y, W - 16, 44); ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.strokeRect(8.5, y + .5, W - 17, 43);
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center'; ctx.font = 'bold 12px system-ui'; ctx.fillStyle = '#ffd34a'; ctx.fillText('RONDA ' + R.round + '/' + BX_ROUNDS, W / 2, y + 11); const secs = Math.max(0, Math.ceil(R.ph === 'round' ? R.rt : R.ph === 'rest' || R.ph === 'end' ? 0 : BX_ROUND_T)); ctx.font = 'bold 15px system-ui'; ctx.fillStyle = secs <= 10 && R.ph === 'round' ? '#ff6a5a' : '#fff'; ctx.fillText('0:' + String(secs).padStart(2, '0'), W / 2, y + 28);
      ctx.textAlign = 'left'; ctx.font = 'bold 11px system-ui'; ctx.fillStyle = '#7ab8ff'; ctx.fillText('🐲 TÚ ' + '★'.repeat(R.ptY) + '☆'.repeat(Math.max(0, BX_ROUNDS - R.ptY - R.ptE)), 16, y + 11); ctx.textAlign = 'right'; ctx.fillStyle = '#ff8a7a'; ctx.fillText('★'.repeat(R.ptE) + ' CAMPEÓN 🥊', W - 16, y + 11);
      const tot = Math.max(1, R.dY + R.dE), bw = W - 32, bx = 16, by = y + 33; ctx.fillStyle = '#3a1a1a'; ctx.fillRect(bx, by, bw, 6); ctx.fillStyle = '#4a8aff'; ctx.fillRect(bx, by, bw * (R.dY / tot), 6); ctx.fillStyle = '#e8503a'; ctx.fillRect(bx + bw * (R.dY / tot), by, bw * (R.dE / tot), 6); ctx.fillStyle = '#fff'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'left'; ctx.fillText(String(Math.round(R.dY)), bx + 2, by - 1.4); ctx.textAlign = 'right'; ctx.fillText(String(Math.round(R.dE)), bx + bw - 2, by - 1.4); ctx.restore(); }
    // the referee's commentary
    if (R.say.s && R.say.t < R.say.dur) { const a = Math.min(1, (R.say.dur - R.say.t) / .4, R.say.t / .15 + .2), yy = y + (R.ph === 'intro' ? 6 : 50); ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.font = 'bold 12px system-ui'; const w2 = Math.min(W - 20, ctx.measureText(R.say.s).width + 52); ctx.fillStyle = 'rgba(20,16,10,.86)'; ctx.fillRect((W - w2) / 2, yy, w2, 24); ctx.strokeStyle = 'rgba(255,220,120,.55)'; ctx.strokeRect((W - w2) / 2 + .5, yy + .5, w2 - 1, 23); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffd34a'; ctx.fillText('🧑‍⚖️', (W - w2) / 2 + 16, yy + 12.5); ctx.fillStyle = '#fff6dc'; ctx.fillText(R.say.s, W / 2 + 10, yy + 12.5); ctx.restore(); }
    // banners
    if (R.banner) { const B = R.banner, a = Math.min(1, B.t / .25) * Math.min(1, (B.dur - B.t) / .4); ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 32; ctx.font = `bold ${fs}px Georgia, serif`; fs = Math.min(fs, 32 * (W - 36) / ctx.measureText(B.txt).width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,6,4,.95)'; ctx.strokeText(B.txt, W / 2, H * .4); const g = ctx.createLinearGradient(0, H * .4 - fs / 2, 0, H * .4 + fs / 2); g.addColorStop(0, '#fff2c0'); g.addColorStop(1, '#e8902a'); ctx.fillStyle = g; ctx.fillText(B.txt, W / 2, H * .4); if (B.sub) { ctx.font = `italic ${Math.round(fs * .5)}px Georgia, serif`; ctx.fillStyle = '#fff6dc'; ctx.fillText(B.sub, W / 2, H * .4 + fs * .85); } ctx.restore(); }
    // hints over the new buttons while they arrive
    if (R.ph === 'morph' && R.mt > 1.2) { ctx.save(); ctx.textAlign = 'center'; ctx.font = 'bold 11px system-ui'; ctx.fillStyle = '#fff6dc'; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 3; const tx = '🥊 Jab · 💨 Embestida · 🌀 Cola · 🛡️ Bloqueo'; ctx.strokeText(tx, W / 2, H - 214); ctx.fillText(tx, W / 2, H - 214); ctx.restore(); }
    if (R.ph === 'tut' && R.tt > 1.5) { ctx.save(); ctx.textAlign = 'center'; ctx.font = 'bold 12px system-ui'; ctx.fillStyle = '#ffe9b0'; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 3; ctx.strokeText('Pulsa 🔥 para atacar', W - 80, H - 124); ctx.fillText('Pulsa 🔥 para atacar', W - 80, H - 124); ctx.restore(); }
  }
  registerMap({ id: 'boxing', challenge: true, desc: 'Un combate de boxeo por puntos contra un campeón que se hace más fuerte. Sin fuego: el jab carga la embestida, la cola y el bloqueo, y hay que cronometrar el bloqueo. 5 rounds.', name: 'El ring', label: 'El ring', ico: '🥊', boss: 'El Campeón', region: 'Desafíos', level: 60, xp: 1800, wave: 40,
    grid: () => BOXING, paint: m => drawRingTiles(m), fights: [], citizens: 0, start: { x: 17.6, y: 8.6 }, testStart: { x: 17.6, y: 8.6 }, greeting: 'El ring', bg: '#17131f', light: () => 'rgba(255,230,160,0.05)', hideDragon: true, wide: () => true,
    onEnter: () => bxEnter(), update: dt => bxUpdate(dt), drawGround: time => bxGround(time), drawWorld: time => bxWorld(time), drawHud: top => bxHud(top), theme: { bar: 2, play: (n, t) => bxBar(n, t) } });
