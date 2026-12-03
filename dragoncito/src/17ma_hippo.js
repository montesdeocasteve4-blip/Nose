  // ===== Desafío: Carrera de hipódromo — a long race against five runners (not all of them horses). You always run; tap the 🐾 button when it shows up to dash, jump the hurdles =====
  // Somebody did not turn up for lane 3: the dragon drops in from the sky to take the place. The race itself is a long straight; the finish is far away.
  const HP_COLS = 336, HP_ROWS = 15, HP_START = 8 * 32, HP_FIN = 326 * 32, HP_Y0 = 160, HP_DY = 40, HP_CY = HP_Y0 + HP_DY * 2.5, HP_ME = 2;
  const hpLaneY = i => HP_Y0 + i * HP_DY;
  const HIPPO = (() => { const g = []; for (let y = 0; y < HP_ROWS; y++) { let r = ''; for (let x = 0; x < HP_COLS; x++) r += (y >= 4 && y <= 12 && x > 0 && x < HP_COLS - 1) ? '.' : '#'; g.push(r); } return g; })();
  const HP_HURDLES = (() => { const a = []; let x = 24 * 32, k = 0; while (x < HP_FIN - 14 * 32) { a.push(Math.round(x)); x += 430 + hash(k++, 3) * 280; } return a; })();
  const HP_CROWD = (() => { const a = []; let k = 0; for (let y = 20; y < 92; y += 22) for (let x = 6; x < HP_COLS * 32; x += 13) { k++; a.push({ x: x + hash(k, 1) * 7, y: y + hash(k, 2) * 5, c: Math.floor(hash(k, 3) * 8), ph: hash(k, 4) * 6.3 }); } return a; })();
  const HP_COL = ['#d84a3a', '#3a78c8', '#e8c040', '#3aa860', '#c05ad0', '#e8883a', '#f0f0f0', '#4ac8c8'];
  const HP_FOES = [
    { name: 'Relámpago', kind: 'horse', col: '#8a5028', mane: '#2a1608', rider: '#d83a3a', v: 152 },
    { name: 'Cebra Zebu', kind: 'zebra', col: '#f2f2f2', mane: '#222', rider: '#3a78c8', v: 142 },
    { name: 'Destello', kind: 'unicorn', col: '#fff0fa', mane: '#e870c8', rider: '#c05ad0', v: 132 },
    { name: 'Colmillo', kind: 'boar', col: '#6a5a4a', mane: '#2a2018', rider: '#3aa860', v: 118 },
    { name: 'Avestruz Rex', kind: 'ostrich', col: '#2a2a30', mane: '#f0e8d0', rider: '#e8c040', v: 146 }
  ];
  const HP_SPEEDS = [144, 136, 128, 120, 112]; // the five speeds, shuffled between the runners at the start of every race: anyone can be the fastest
  const HP_FOE_LANES = [0, 1, 3, 4, 5];
  function drawHippoTiles(m) {
    const T = 32, W0 = HP_COLS * T, H0 = HP_ROWS * T;
    m.fillStyle = '#2f6a2c'; m.fillRect(0, 0, W0, H0);
    for (let k = 0; k < 2600; k++) { m.fillStyle = `rgba(${hash(k, 5) < .5 ? '20,60,20' : '90,150,70'},.22)`; m.fillRect(hash(k, 6) * W0, hash(k, 7) * H0, 5 + hash(k, 8) * 14, 2); }
    m.fillStyle = '#4a3e52'; m.fillRect(0, 0, W0, 3.4 * T); for (let i = 0; i < 3; i++) { m.fillStyle = i % 2 ? '#5a4c64' : '#6a5a76'; m.fillRect(0, 8 + i * 22, W0, 20); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(0, 28 + i * 22, W0, 2); }
    m.fillStyle = '#c8a070'; m.fillRect(0, 4.1 * T, W0, 8 * T); for (let k = 0; k < 9000; k++) { m.fillStyle = `rgba(${hash(k, 9) < .5 ? '120,80,40' : '240,210,160'},.2)`; m.fillRect(hash(k, 10) * W0, 4.1 * T + hash(k, 11) * 8 * T, 4 + hash(k, 12) * 12, 2); }
    m.strokeStyle = 'rgba(255,245,220,.55)'; m.lineWidth = 2; m.setLineDash([14, 12]); for (let i = 1; i < 6; i++) { m.beginPath(); m.moveTo(0, HP_Y0 - 20 + i * HP_DY); m.lineTo(W0, HP_Y0 - 20 + i * HP_DY); m.stroke(); } m.setLineDash([]);
    for (const y of [4.1 * T - 6, 12.1 * T + 2]) { m.fillStyle = '#e8e8e8'; m.fillRect(0, y, W0, 5); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(0, y + 5, W0, 3); for (let x = 0; x < W0; x += 64) { m.fillStyle = '#b8b8c0'; m.fillRect(x, y - 3, 5, 14); } }
    m.fillStyle = 'rgba(255,255,255,.8)'; m.font = 'bold 10px system-ui'; m.textAlign = 'center'; m.textBaseline = 'middle'; for (let x = 1000; x < HP_FIN - 100; x += 1000) m.fillText(Math.round((HP_FIN - x) / 4) + ' m', x, 4.1 * T - 18);
    m.fillStyle = 'rgba(255,255,255,.9)'; m.fillRect(HP_START - 3, 4.1 * T, 5, 8 * T);
    for (let y = 4.1 * T, r = 0; y < 12.1 * T; y += 8, r++) for (let c = 0; c < 3; c++) { m.fillStyle = (r + c) % 2 ? '#111' : '#fff'; m.fillRect(HP_FIN + c * 8, y, 8, 8); }
    for (const px of [HP_FIN - 4, HP_FIN + 24]) { m.fillStyle = '#e8e8e8'; m.fillRect(px - 3, 2.3 * T, 6, 2 * T); m.fillRect(px - 3, 12.1 * T - 8, 6, 24); }
    m.fillStyle = '#d83a3a'; m.fillRect(HP_FIN - 6, 3.1 * T, 36, 16); m.fillStyle = '#fff'; m.font = 'bold 11px system-ui'; m.fillText('META', HP_FIN + 12, 3.1 * T + 8);
    for (let x = 90; x < W0; x += 150) { const c = HP_COL[Math.floor(hash(x, 14) * 8)]; m.fillStyle = c; m.fillRect(x, 13.2 * T, 3, 22); m.beginPath(); m.moveTo(x + 3, 13.2 * T); m.lineTo(x + 24, 13.2 * T + 6); m.lineTo(x + 3, 13.2 * T + 12); m.fill(); }
  }
  // ---------- the animals (side view, facing right) ----------
  function hpDrawBeast(x, y, z, o, t, spd, trip) {
    const ph = t * (7 + spd * .035) + (o.ph || 0), air = z > 2, bob = air ? 0 : -Math.abs(Math.sin(ph)) * 2.2, k = o.kind;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 3, 17 * (1 - Math.min(.5, z / 110)), 5, 0, 0, 6.3); ctx.fill();
    ctx.translate(x, y - z); if (trip > 0) ctx.rotate(-.28 * Math.min(1, trip * 3));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const leg = (hx, off, col, w) => { const a = air ? (hx < 0 ? -.9 : .9) : Math.sin(ph + off) * .8; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(hx, -11 + bob); ctx.lineTo(hx + Math.sin(a) * 9, -1 - Math.max(0, Math.sin(a + 1.2)) * 4); ctx.stroke(); };
    if (k === 'ostrich') {
      leg(-1, 0, '#d8b080', 2.4); leg(2, 3.1, '#d8b080', 2.4);
      ctx.fillStyle = o.mane; ctx.beginPath(); ctx.ellipse(-11, -27 + bob, 7, 5, -.4, 0, 6.3); ctx.fill();
      ctx.fillStyle = o.col; ctx.strokeStyle = '#0a0a10'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, -24 + bob, 11, 8, -.15, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#d8b080'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(8, -28 + bob); ctx.quadraticCurveTo(14, -36 + bob, 11, -46 + bob); ctx.stroke();
      ctx.fillStyle = o.col; ctx.beginPath(); ctx.arc(12, -47 + bob, 3.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#e8a030'; ctx.beginPath(); ctx.moveTo(14.5, -48 + bob); ctx.lineTo(19, -46.5 + bob); ctx.lineTo(14.5, -45.5 + bob); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(12.5, -48.5 + bob, 1.4, 1.4);
    } else {
      const boar = k === 'boar', bw = boar ? 15 : 14, bh = boar ? 8.5 : 7;
      leg(-10, 0, o.col, 3.2); leg(-6, 2.4, o.col, 3.2);
      ctx.fillStyle = o.col; ctx.strokeStyle = '#1a1008'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, -16 + bob, bw, bh, 0, 0, 6.3); ctx.fill(); ctx.stroke();
      if (k === 'zebra') { ctx.strokeStyle = '#222'; ctx.lineWidth = 1.7; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 3.6, -22 + bob); ctx.lineTo(i * 3.6 + 2, -10.5 + bob); ctx.stroke(); } }
      ctx.strokeStyle = o.mane; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-bw + 1, -18 + bob); ctx.quadraticCurveTo(-bw - 8, -16 + bob + Math.sin(ph * 1.5) * 3, -bw - 9, -9 + bob + Math.sin(ph * 1.5) * 3); ctx.stroke();
      if (boar) {
        ctx.fillStyle = o.col; ctx.strokeStyle = '#1a1008'; ctx.beginPath(); ctx.ellipse(16, -17 + bob, 7, 5.5, .1, 0, 6.3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d8a090'; ctx.beginPath(); ctx.ellipse(22, -16 + bob, 2.6, 2.4, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.moveTo(19, -14 + bob); ctx.lineTo(21, -9.5 + bob); ctx.lineTo(22, -14 + bob); ctx.fill();
        ctx.fillStyle = o.mane; ctx.beginPath(); ctx.moveTo(14, -22 + bob); ctx.lineTo(16, -26 + bob); ctx.lineTo(18, -22 + bob); ctx.fill();
      } else {
        ctx.fillStyle = o.col; ctx.strokeStyle = '#1a1008'; ctx.beginPath(); ctx.moveTo(7, -21 + bob); ctx.lineTo(14, -33 + bob); ctx.lineTo(20, -31 + bob); ctx.lineTo(14, -19 + bob); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(20.5, -30.5 + bob, 6.5, 3.4, .55, 0, 6.3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = o.mane; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(8, -22 + bob); ctx.quadraticCurveTo(10 + Math.sin(ph) * 1.2, -30 + bob, 13, -34 + bob); ctx.stroke();
        ctx.fillStyle = o.col; ctx.beginPath(); ctx.moveTo(14, -33 + bob); ctx.lineTo(15, -37.5 + bob); ctx.lineTo(17, -33.5 + bob); ctx.fill();
        if (k === 'unicorn') { ctx.fillStyle = '#ffd860'; ctx.strokeStyle = '#8a5a10'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(19, -33 + bob); ctx.lineTo(23, -43 + bob); ctx.lineTo(22, -32.5 + bob); ctx.closePath(); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = '#111'; ctx.fillRect(22, -32 + bob, 1.6, 1.6);
      }
      leg(8, 1.2, o.col, 3.2); leg(12, 3.6, o.col, 3.2);
    }
    const sy = k === 'ostrich' ? -31 : -22; // rider: saddle, body, head, helmet
    ctx.fillStyle = '#8a2a20'; ctx.fillRect(-5, sy + bob - 1, 10, 3.5);
    ctx.fillStyle = o.rider; ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.roundRect(-4.5, sy - 11 + bob, 8, 11, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f0c898'; ctx.beginPath(); ctx.arc(0, sy - 15 + bob, 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.rider; ctx.beginPath(); ctx.arc(0, sy - 16 + bob, 3.8, 3.14, 6.28); ctx.fill();
    ctx.strokeStyle = '#f0c898'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(2, sy - 8 + bob); ctx.lineTo(8, sy - 6 + bob); ctx.stroke();
    ctx.restore();
  }
  function hpDrawHurdleSlice(x, y, lit) { // one lane's piece of a hurdle: two posts and striped bars
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - 5, y + 14, 12, 4);
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(x - 2, y - 8, 4, 22); ctx.strokeStyle = '#1a1a22'; ctx.lineWidth = 1; ctx.strokeRect(x - 2, y - 8, 4, 22);
    for (let i = 0; i < 2; i++) { ctx.fillStyle = i ? '#fff' : (lit ? '#ffb030' : '#e84a3a'); ctx.fillRect(x - 5, y - 6 + i * 8, 10, 4); ctx.strokeRect(x - 5, y - 6 + i * 8, 10, 4); }
  }
  // ---------- the dash button: semi-transparent, in a random place of the screen ----------
  const hpCss = document.createElement('style'); hpCss.textContent = `
    #hpDash { display: none; position: fixed; width: 76px; height: 76px; margin: -38px 0 0 -38px; border-radius: 50%; z-index: 21; opacity: .8; align-items: center; justify-content: center; color: #fff; font-size: 30px; touch-action: none; user-select: none; -webkit-user-select: none; cursor: pointer; animation: hpPop .18s ease-out }
    #hpDash::before { content: ''; position: absolute; inset: 7px; border-radius: 50%; background: rgba(20,30,70,.8); box-shadow: 0 0 12px 3px rgba(255,230,120,.7) }
    #hpDash span { position: relative }
    #hpDash small { position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; font: bold 9px system-ui; text-shadow: 0 1px 2px #000; z-index: 1 }
    @keyframes hpPop { from { transform: scale(.3) } to { transform: scale(1) } }
    #hpJump { display: none; position: fixed; right: calc(24px + env(safe-area-inset-right)); bottom: calc(30px + env(safe-area-inset-bottom)); width: 78px; height: 78px; border-radius: 50%; z-index: 20; opacity: .78; align-items: center; justify-content: center; flex-direction: column; color: #fff; font-size: 32px; border: 4px solid #cfe8ff; background: radial-gradient(circle at 40% 35%, #6aa8ff, #2a4a9a 70%); touch-action: none; user-select: none; -webkit-user-select: none }
    #hpJump small { font: bold 9px system-ui; margin-top: -2px; text-shadow: 0 1px 2px #000 }
    #hpJump.on { transform: scale(.92) }
    body.hippo #fireBtn, body.hippo #clawBtn, body.hippo #flyBtn, body.hippo #awakeBtn { display: none !important }
    body.hipGo #hpJump { display: flex }`;
  document.head.appendChild(hpCss);
  const hpDashEl = document.createElement('div'); hpDashEl.id = 'hpDash'; hpDashEl.innerHTML = `<span>${(typeof ATK !== 'undefined' && ATK.claw && ATK.claw.ico) || '🐾'}</span><small>Garra</small>`; document.body.appendChild(hpDashEl);
  const hpJumpEl = document.createElement('div'); hpJumpEl.id = 'hpJump'; hpJumpEl.innerHTML = '<span>🦘</span><small>Salto</small>'; document.body.appendChild(hpJumpEl);
  const hpTap = (el, fn) => { const on = e => { e.preventDefault(); e.stopPropagation(); el.classList.add('on'); fn(); }, off = e => { e.preventDefault(); el.classList.remove('on'); }; el.addEventListener('touchstart', on, { passive: false }); el.addEventListener('touchend', off, { passive: false }); el.addEventListener('touchcancel', off, { passive: false }); el.addEventListener('mousedown', on); el.addEventListener('mouseup', off); };
  hpTap(hpDashEl, () => hpDashTap()); hpTap(hpJumpEl, () => hpJump());
  window.addEventListener('keydown', e => { if (mode === 'hippo' && (e.key === ' ' || e.key === 'k')) { hpJump(); e.preventDefault(); } });
  setInterval(() => { const R = mode === 'hippo' && city && city.hr; document.body.classList.toggle('hippo', !!R); document.body.classList.toggle('hipGo', !!R && R.ph === 'race'); if (!R || R.ph !== 'race') hpDashEl.style.display = 'none'; }, 120);
  // ---------- the race ----------
  function hpEnter() {
    dragon.hidden = true; cine = { t: 0, x: HP_START + 50, y: HP_CY, len: 9999 };
    const sp = HP_SPEEDS.slice().sort(() => Math.random() - .5), foes = HP_FOES.map((f, i) => Object.assign({}, f, { v: sp[i], hot: 0, lane: HP_FOE_LANES[i], x: HP_START - 34 - hash(i, 5) * 10, y: hpLaneY(HP_FOE_LANES[i]), z: 0, vz: 0, sp: 0, trip: 0, boost: 0, nb: 3 + hash(i, 6) * 3, ph: hash(i, 7) * 6.3, fin: 0, hi: 0 }));
    city.hr = { t: 0, ph: 'intro', et: 0, px: HP_START - 30, py: hpLaneY(HP_ME), z: 0, vz: 0, v: 0, dash: 0, trip: 0, foes, btn: { st: 'wait', t: .6, x: 0, y: 0 }, hits: 0, miss: 0, fin: [], place: 0, banner: null, say: { s: '', t: 99, dur: 3 }, cheer: 0, dust: [], cdn: 0, gate: 1, fall: 1, landed: false, dsx: 0, dsy: 0, done: false, hint: 0 };
  }
  const hpSay = (s, dur) => { const R = city.hr; R.say = { s, t: 0, dur: dur || 3.2 }; };
  const hpBanner = (txt, sub, dur) => { city.hr.banner = { txt, sub, t: 0, dur: dur || 2 }; };
  function hpRank() { const R = city.hr, a = R.foes.map(f => ({ name: f.name, x: f.x, fin: f.fin, me: false })); a.push({ name: 'Tú', x: R.px, fin: R.place, me: true }); a.sort((p, q) => (p.fin && q.fin ? p.fin - q.fin : p.fin ? -1 : q.fin ? 1 : q.x - p.x)); return a; }
  function hpJump() { const R = city && city.hr; if (!R || R.ph !== 'race' || R.z > .5 || R.vz > 0) return; R.vz = 250; bxSnd('whiff'); }
  function hpDashTap() {
    const R = city && city.hr; if (!R || R.ph !== 'race' || R.btn.st !== 'show') return;
    R.hits++; R.dash = .5; R.trip = 0; R.btn = { st: 'wait', t: .35 + Math.random() * .4, x: 0, y: 0 }; hpDashEl.style.display = 'none'; bxSnd('charge'); burst(R.px, R.py - 6, 10, [255, 230, 140]); R.cheer = Math.max(R.cheer, .4);
  }
  function hpPlaceButton(R) {
    let x = W / 2, y = H / 2;
    for (let k = 0; k < 40; k++) { x = 44 + Math.random() * (W - 88); y = 195 + Math.random() * Math.max(10, H - 380); if (Math.hypot(x - R.dsx, y - R.dsy) > 120 && !(x > W - 120 && y > H - 200)) break; }
    return { x, y };
  }
  function hpDust(R, x, y, n) { for (let i = 0; i < n && R.dust.length < 90; i++) R.dust.push({ x, y: y + 2, vx: -20 - Math.random() * 30, vy: -6 - Math.random() * 14, t: 0, life: .5 + Math.random() * .3 }); }
  function hpIntro(dt) {
    const R = city.hr, t = R.t;
    if (t > .3 && R.say.t > 90) hpSay('¡Última llamada! Falta un corredor en el carril 3...', 3.4);
    if (t > 1.8) R.fall = Math.max(0, 1 - (t - 1.8) / 1.4);
    if (t > 3.2 && !R.landed) { R.landed = true; bxSnd('thud'); shake = Math.max(shake, .9); burst(R.px, R.py, 26, [230, 200, 150]); hpDust(R, R.px, R.py, 16); R.cheer = 2.2; hpBanner('¡LLEGA UN REEMPLAZO!', 'El dragón ocupa el carril 3', 2.2); bxSnd('crowd'); }
    if (t > 5.2 && R.hint === 0) { R.hint = 1; hpSay('Aparecerá 🐾: tócalo para correr más rápido. 🦘 salta las vallas', 3.4); }
    const n = t > 8.4 ? 0 : t > 7.6 ? 1 : t > 6.8 ? 2 : t > 6 ? 3 : -1; if (n !== R.cdn && n >= 0) { R.cdn = n; if (n > 0) bxSnd('ding'); }
    if (t > 8.4) { R.ph = 'race'; R.gate = 0; cine = null; bxSnd('bell'); bxSnd('roar'); hpBanner('¡YA!', '', 1.1); R.hint = 2; R.rt = 0; }
  }
  function hpRace(dt) {
    const R = city.hr; R.rt = (R.rt || 0) + dt; const racing = R.ph === 'race';
    // the others
    for (const f of R.foes) {
      f.trip = Math.max(0, f.trip - dt); f.boost = Math.max(0, f.boost - dt); f.nb -= dt; if (f.nb <= 0) { f.nb = 2.8 + Math.random() * 3; f.boost = .55; hpDust(R, f.x, f.y, 5); for (let q = 0; q < 6; q++) sparks.push({ x: f.x - 8, y: f.y - 8 + (Math.random() - .5) * 14, vx: -120, vy: 0, life: 0, max: .25, col: [255, 235, 160] }); }
      const vw = W / ZOOM, seen = f.x > R.px - vw * .3 - 24 && f.x < R.px + vw * .7 + 24; f.hot = seen ? Math.max(0, f.hot - .01 * dt) : Math.min(.2, f.hot + .02 * dt); // out of your sight it speeds up 2% per second; in sight it loses 1% per second
      let tv = f.v * (1 + .05 * Math.sin(R.rt * .6 + f.ph)) * (f.boost > 0 ? 1.4 : 1) * (1 + f.hot) * (f.trip > 0 ? .4 : 1); if (f.fin) tv = 0;
      f.sp += (tv - f.sp) * Math.min(1, dt * 3); const px = f.x; f.x = Math.min(HP_FIN + 200, f.x + f.sp * dt);
      if (!f.fin && f.x >= HP_FIN) { f.fin = R.fin.length + 1; R.fin.push(f.name); if (!R.place) bxSnd('whistle'); }
      if (f.z > 0 || f.vz > 0) { f.vz -= 620 * dt; f.z += f.vz * dt; if (f.z <= 0) { f.z = 0; f.vz = 0; hpDust(R, f.x, f.y, 3); } }
      HP_HURDLES.forEach((hx, i) => { const ahead = hx - f.x; if (f.z === 0 && f.vz === 0 && ahead > 0 && ahead < 48 && hash(i + f.lane * 31, 9) >= .12) f.vz = 250; if (px < hx && f.x >= hx && f.z < 13) { f.trip = 1; f.sp *= .3; hpDust(R, f.x, f.y, 6); } });
      if (f.sp > 60 && Math.random() < dt * 14) hpDust(R, f.x - 12, f.y, 1);
    }
    // you
    R.dash = Math.max(0, R.dash - dt); R.trip = Math.max(0, R.trip - dt);
    const tv = R.ph === 'end' ? 0 : R.dash > 0 ? 250 : R.trip > 0 ? 36 : 96; R.v += (tv - R.v) * Math.min(1, dt * (R.dash > 0 ? 12 : 5)); const px = R.px; R.px = Math.min(HP_FIN + 200, R.px + R.v * dt);
    if (R.z > 0 || R.vz > 0) { R.vz -= 620 * dt; R.z += R.vz * dt; if (R.z <= 0) { R.z = 0; R.vz = 0; hpDust(R, R.px, R.py, 4); } }
    if (R.ph === 'race') for (const hx of HP_HURDLES) if (px < hx && R.px >= hx && R.z < 13) { R.trip = 1.1; R.dash = 0; R.v *= .3; bxSnd('thud'); shake = Math.max(shake, .4); floatTxt(R.px, R.py - 30, '¡Tropiezo!'); hpDust(R, R.px, R.py, 8); }
    if (R.v > 60 && Math.random() < dt * 16) hpDust(R, R.px - 12, R.py, 1);
    if (R.dash > 0 && Math.random() < dt * 30) sparks.push({ x: R.px - 8, y: R.py - 8 + (Math.random() - .5) * 14, vx: -120, vy: 0, life: 0, max: .25, col: [255, 235, 160] });
    // the button
    const B = R.btn;
    if (R.ph === 'race') {
      B.t -= dt;
      if (B.st === 'wait' && B.t <= 0) { const p = hpPlaceButton(R); R.btn = { st: 'show', t: 1, x: p.x, y: p.y, life: 1 }; hpDashEl.style.left = p.x + 'px'; hpDashEl.style.top = p.y + 'px'; hpDashEl.style.display = 'flex'; hpDashEl.style.animation = 'none'; void hpDashEl.offsetWidth; hpDashEl.style.animation = ''; }
      else if (B.st === 'show') { hpDashEl.style.background = `conic-gradient(rgba(255,230,120,.95) ${Math.max(0, B.t / B.life) * 360}deg, rgba(255,255,255,.12) 0)`; if (B.t <= 0) { R.miss++; R.btn = { st: 'wait', t: .5 + Math.random() * .4, x: 0, y: 0 }; hpDashEl.style.display = 'none'; } }
      if (R.px >= HP_FIN) { R.ph = 'end'; R.et = 0; R.place = R.fin.length + 1; R.fin.push('Tú'); hpDashEl.style.display = 'none'; bxSnd('whistle'); bxSnd(R.place === 1 ? 'perfect' : 'crowd'); R.cheer = 3; hpBanner(R.place === 1 ? '¡¡GANASTE!!' : '¡META! Puesto ' + R.place + ' de 6', R.place === 1 ? 'Campeón del hipódromo' : '', 2.6); if (R.place === 1) burst(R.px, R.py - 20, 30, [255, 220, 100]); }
    }
    // the dust
    for (let i = R.dust.length - 1; i >= 0; i--) { const p = R.dust[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.t > p.life) R.dust.splice(i, 1); }
    if (R.ph === 'end') {
      R.et += dt;
      if (R.et > 6 && !R.done) { R.done = true; const g = R.place === 1 ? 250 : R.place === 2 ? 100 : R.place === 3 ? 40 : 0; gold += g; if (R.place === 1) { city.won = true; say('¡Ganaste la carrera! +250 oro', '#ffd34a', true); decoGrantHorseTrophy(); } else say(g ? `Puesto ${R.place}: +${g} oro. ¡Inténtalo otra vez!` : `Puesto ${R.place}. ¡Inténtalo otra vez!`, '#ffd34a', true); city.backT = 2.5; }
    }
  }
  function hpUpdate(dt) {
    const R = city.hr; if (!R) return; R.t += dt; const d = dragon; d.hp = d.maxHp; d.firing = false; fireHeld = false;
    R.cheer = Math.max(0, R.cheer - dt); R.say.t += dt; if (R.banner) { R.banner.t += dt; if (R.banner.t > R.banner.dur) R.banner = null; }
    if (R.ph === 'intro') { hpIntro(dt); for (const f of R.foes) f.sp = 0; if (cine) { cine.x = HP_START + 50; cine.y = HP_CY; } }
    if (R.ph !== 'intro') hpRace(dt);
    R.gate = R.ph === 'intro' ? 1 : Math.max(0, R.gate - dt * 3);
    d.x = R.px; d.y = R.py; d.vx = d.vy = 0;
    if (R.done) { city.backT -= dt; if (city.backT <= 0) travel('dungeon'); }
  }
  function hpBar(n, t) { const B = .5; for (let b = 0; b < 4; b++) { jmTimpani(t + b * B, .26); jmTimpani(t + b * B + B * .5, .1); } for (let b = 0; b < 8; b++) jmTone('square', MF([60, 64, 67, 64, 62, 65, 69, 65][b] + (n % 4 > 1 ? 2 : 0)), t + b * B * .5, B * .4, .04, { lp: 1400, a: .01 }); }
  // ---------- drawing ----------
  function hpGround(time) {
    const R = city.hr; if (!R) return; const m = ctx.getTransform(), x0 = -m.e / m.a - 20, x1 = (cv.width - m.e) / m.a + 20, T = TILE;
    for (const c of HP_CROWD) { if (c.x < x0 || c.x > x1) continue; const up = Math.sin(time * 5 + c.ph) * 1.4 - (R.cheer > 0 ? Math.abs(Math.sin(time * 9 + c.ph)) * 5 * Math.min(1, R.cheer) : 0); ctx.fillStyle = HP_COL[c.c]; ctx.beginPath(); ctx.roundRect(c.x - 4, c.y + 3 + up, 8, 9, 3); ctx.fill(); ctx.fillStyle = '#f2c8a0'; ctx.beginPath(); ctx.arc(c.x, c.y + up, 3.2, 0, 6.3); ctx.fill(); }
    // the start gates: a red bar across each lane until the bell
    if (R.gate > .02) for (let i = 0; i < 6; i++) { const y = hpLaneY(i); ctx.fillStyle = `rgba(210,60,50,${.85 * R.gate})`; ctx.fillRect(HP_START - 3, y - 17 - (1 - R.gate) * 30, 6, 34); ctx.fillStyle = '#2a2a32'; ctx.fillRect(HP_START - 5, y - 20, 10, 4); ctx.fillRect(HP_START - 5, y + 16, 10, 4); }
    if (R.ph === 'intro' && !R.landed) { const y = hpLaneY(HP_ME); ctx.save(); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(HP_START - 74, y - 22, 5, 26); ctx.fillStyle = '#e8d8a8'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(HP_START - 104, y - 40, 66, 20, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7a1a14'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CARRIL 3', HP_START - 71, y - 34); ctx.fillText('AUSENTE', HP_START - 71, y - 25); ctx.restore(); }
    if (R.ph === 'intro' && R.t > 1.8 && !R.landed) { const k = 1 - R.fall; ctx.fillStyle = `rgba(0,0,0,${.12 + .3 * k})`; ctx.beginPath(); ctx.ellipse(R.px, R.py + 4, 8 + 20 * k, 3 + 7 * k, 0, 0, 6.3); ctx.fill(); }
    for (const p of R.dust) { const q = p.t / p.life; ctx.fillStyle = `rgba(215,185,140,${.5 * (1 - q)})`; ctx.beginPath(); ctx.arc(p.x, p.y, 2 + q * 4, 0, 6.3); ctx.fill(); }
  }
  function hpWorld(time) {
    const R = city.hr; if (!R) return; const d = dragon, m = ctx.getTransform(), rc = cv.getBoundingClientRect(), air = R.ph === 'intro' ? R.fall * R.fall * 420 : R.z;
    R.dsx = rc.left + (m.a * R.px + m.e) * rc.width / cv.width; R.dsy = rc.top + (m.d * (R.py - 14) + m.f) * rc.height / cv.height;
    const objs = [];
    for (const f of R.foes) objs.push({ y: f.y, draw: () => hpDrawBeast(f.x, f.y, f.z, f, time, f.sp, f.trip) });
    for (let i = 0; i < 6; i++) { const y = hpLaneY(i); for (const hx of HP_HURDLES) { if (R.px - hx > 300 || hx - R.px > 420) continue; objs.push({ y: y - 1, draw: () => hpDrawHurdleSlice(hx, y, hx - R.px < 160 && hx > R.px) }); } }
    objs.push({ y: R.py, draw: () => {
      ctx.save(); const dd = Object.assign({}, d, { x: R.px, y: R.py, vx: R.ph === 'intro' ? 0 : Math.max(40, R.v), vy: 0, t: time, face: 1, firing: false, fly: R.ph === 'intro' && R.fall > 0, hidden: false });
      if (R.ph !== 'intro' || R.landed || R.t > 1.8) { if (R.z > 1 || R.fall > 0 && R.ph === 'intro') { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(R.px, R.py + 6, 11, 4, 0, 0, 6.3); ctx.fill(); } }
      if (R.trip > 0) { ctx.translate(R.px, R.py); ctx.rotate(-.18 * Math.min(1, R.trip * 3)); ctx.translate(-R.px, -R.py); }
      ctx.translate(0, -air); if (R.t > 1.8 || R.ph !== 'intro') drawDragon(dd);
      ctx.restore();
    } });
    objs.sort((a, b) => a.y - b.y); for (const o of objs) o.draw();
    if (R.dash > 0) { ctx.save(); ctx.strokeStyle = 'rgba(255,240,180,.55)'; ctx.lineWidth = 2; for (let k = 0; k < 5; k++) { const yy = R.py - 16 + k * 8, l = 30 + hash(k, Math.floor(time * 20)) * 30; ctx.beginPath(); ctx.moveTo(R.px - 14, yy); ctx.lineTo(R.px - 14 - l, yy); ctx.stroke(); } ctx.restore(); }
  }
  function hpHud(top) {
    const R = city && city.hr; if (!R) return;
    if (R.ph === 'intro') { const bh = H * .09 * Math.min(1, R.t / .6) * (R.t > 7.8 ? Math.max(0, 1 - (R.t - 7.8) / .6) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    const y = top + 96; ctx.save();
    if (R.ph !== 'intro') { // the track: everyone's marker, and your place
      const bx = 22, bw = W - 44, rk = hpRank(), me = rk.findIndex(a => a.me) + 1; ctx.fillStyle = 'rgba(10,10,24,.78)'; ctx.beginPath(); ctx.roundRect(8, y, W - 16, 40, 8); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(bx, y + 26, bw, 4); ctx.fillStyle = '#fff'; ctx.fillRect(bx + bw - 2, y + 22, 3, 12);
      ctx.textBaseline = 'middle'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'left'; ctx.fillStyle = '#ffd34a'; ctx.fillText('PUESTO ' + (R.place || me) + '/6', 16, y + 11); ctx.textAlign = 'right'; ctx.fillStyle = '#e8e8ff'; ctx.fillText(R.place ? '¡META!' : Math.max(0, Math.round((HP_FIN - R.px) / 4)) + ' m', W - 16, y + 11);
      for (const f of R.foes) { ctx.fillStyle = f.rider; ctx.beginPath(); ctx.arc(bx + bw * Math.max(0, Math.min(1, (f.x - HP_START) / (HP_FIN - HP_START))), y + 28, 4, 0, 6.3); ctx.fill(); }
      ctx.font = '14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('🐲', bx + bw * Math.max(0, Math.min(1, (R.px - HP_START) / (HP_FIN - HP_START))), y + 27);
    }
    if (R.say.s && R.say.t < R.say.dur) { const a = Math.min(1, (R.say.dur - R.say.t) / .4, R.say.t / .15 + .2), yy = y + (R.ph === 'intro' ? 6 : 46); ctx.globalAlpha = Math.max(0, a); ctx.font = 'bold 12px system-ui'; const w2 = Math.min(W - 20, ctx.measureText(R.say.s).width + 28); ctx.fillStyle = 'rgba(20,16,10,.86)'; ctx.fillRect((W - w2) / 2, yy, w2, 24); ctx.strokeStyle = 'rgba(255,220,120,.55)'; ctx.strokeRect((W - w2) / 2 + .5, yy + .5, w2 - 1, 23); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffe9b0'; ctx.fillText(R.say.s, W / 2, yy + 12.5); ctx.globalAlpha = 1; }
    if (R.ph === 'intro' && R.t > 6 && R.t < 8.4) { const n = R.t > 7.6 ? 1 : R.t > 6.8 ? 2 : 3, k = ((R.t - 6) % .8) / .8; ctx.globalAlpha = 1 - k * .5; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold ${64 + (1 - k) * 22}px Georgia, serif`; ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(20,6,4,.95)'; ctx.fillStyle = '#ffe48a'; ctx.strokeText(String(n), W / 2, H * .6); ctx.fillText(String(n), W / 2, H * .6); ctx.globalAlpha = 1; }
    if (R.banner) { const B = R.banner, a = Math.min(1, B.t / .25) * Math.min(1, (B.dur - B.t) / .4); ctx.globalAlpha = Math.max(0, a); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 32; ctx.font = `bold ${fs}px Georgia, serif`; fs = Math.min(fs, 32 * (W - 36) / ctx.measureText(B.txt).width); ctx.font = `bold ${fs}px Georgia, serif`; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,6,4,.95)'; ctx.strokeText(B.txt, W / 2, H * .6); ctx.fillStyle = '#ffe48a'; ctx.fillText(B.txt, W / 2, H * .6); if (B.sub) { ctx.font = 'bold 14px system-ui'; ctx.lineWidth = 4; ctx.strokeText(B.sub, W / 2, H * .6 + 30); ctx.fillStyle = '#fff'; ctx.fillText(B.sub, W / 2, H * .6 + 30); } ctx.globalAlpha = 1; }
    if (R.ph === 'end' && R.et > 1.4) { const rk = hpRank(), pw = 190, ph = 22 + rk.length * 18, px = (W - pw) / 2, py = H * .6 + 46; ctx.fillStyle = 'rgba(10,10,24,.82)'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 8); ctx.fill(); ctx.textBaseline = 'middle'; ctx.font = 'bold 12px system-ui'; rk.forEach((a, i) => { ctx.textAlign = 'left'; ctx.fillStyle = a.me ? '#ffd34a' : '#e8e8ff'; ctx.fillText((i + 1) + '. ' + a.name, px + 12, py + 18 + i * 18); }); }
    ctx.restore();
  }
  registerMap({ id: 'hippo', challenge: true, desc: 'Una carrera larga de hipódromo contra cinco corredores (no todos son caballos). Siempre corres: toca la garra 🐾 cuando aparezca para hacer dash y salta las vallas. ¡Quedas primero!', name: 'Carrera de hipódromo', label: 'El hipódromo', ico: '🏇', boss: 'Relámpago', region: 'Desafíos', level: 45, xp: 1500, wave: 32,
    grid: () => HIPPO, paint: m => drawHippoTiles(m), fights: [], citizens: 0, start: { x: 7.4, y: 7.5 }, testStart: { x: 7.4, y: 7.5 }, greeting: 'El hipódromo', bg: '#2f6a2c', light: () => 'rgba(255,240,200,0.04)', hideDragon: true, wide: () => true,
    onEnter: () => hpEnter(), update: dt => hpUpdate(dt), drawGround: time => hpGround(time), drawWorld: time => hpWorld(time), drawHud: top => hpHud(top), theme: { bar: 2, play: (n, t) => hpBar(n, t) } });
