  // ===== The inside of the guild hall: a reception desk where somebody works (Elena: registration and missions) and the adventurers' shop (Bram: expensive mini potions, one per mission) =====
  const DGI_COLS = 16, DGI_ROWS = 11, DGI_POTS = [
    { k: 'r', name: 'Mini poción roja', ico: '🧪', price: 30, d: 'Cura el 30% de la vida a todo el grupo. A quien haya caído lo levanta con el 25%.' },
    { k: 'g', name: 'Mini poción dorada', ico: '⚗️', price: 40, d: 'Todo el grupo pega un 20% más fuerte durante 20 segundos.' },
  ], DGI_POT_MAX = 3;
  const DGI_MAP = (() => {
    const g = []; for (let y = 0; y < DGI_ROWS; y++) { const r = []; for (let x = 0; x < DGI_COLS; x++) r.push((y === 0 || x === 0 || x === DGI_COLS - 1 || (y === DGI_ROWS - 1 && !(x === 7 || x === 8))) ? '#' : '.'); g.push(r); }
    for (let x = 4; x <= 11; x++) g[3][x] = 'H'; for (let x = 13; x <= 14; x++) g[3][x] = 'H'; g[8][1] = 'H'; g[8][2] = 'H';
    return g.map(r => r.join(''));
  })();
  function dgiPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), wall = MAP[y][x] === '#';
      if (wall) { m.fillStyle = '#7a7a84'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T / 2); m.strokeRect(px + (y % 2 ? 16 : 0) + .5, py + T / 2 + .5, T - 1, T / 2 - 1); m.fillStyle = `rgba(255,255,255,${.04 + h * .06})`; m.fillRect(px, py, T, T); }
      else { const b = 150 + Math.floor(h * 16); m.fillStyle = `rgb(${b},${b - 34},${b - 70})`; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px, py + T - 1, T, 1); m.fillRect(px + (hash(x, y * 3) > .5 ? 10 : 22), py, 1, T); }
    }
    m.fillStyle = '#8a2a2a'; m.fillRect(6.4 * T, 4.2 * T, 3.2 * T, 6.8 * T); m.strokeStyle = '#e8c850'; m.lineWidth = 2; m.strokeRect(6.4 * T + 4, 4.2 * T, 3.2 * T - 8, 6.8 * T - 4); // the red carpet from the door
    for (const x of [2, 5.5, 10.5, 14]) { m.fillStyle = '#2e4a82'; m.strokeStyle = '#142a52'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(x * T - 11, .15 * T); m.lineTo(x * T + 11, .15 * T); m.lineTo(x * T + 11, 1.2 * T); m.lineTo(x * T, 1.3 * T); m.lineTo(x * T - 11, 1.2 * T); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#e8c850'; m.beginPath(); m.arc(x * T, .65 * T, 4, 0, 6.3); m.fill(); }
    // the shelves of scrolls and ledgers behind the desk
    for (const y of [1.3, 2.0]) { m.fillStyle = '#4a2e16'; m.fillRect(4 * T, y * T, 8 * T, 5); for (let i = 0; i < 12; i++) { const x = (4.15 + i * .64) * T; m.fillStyle = ['#c8b078', '#a85a3a', '#4a6a9a', '#7a9a5a'][i % 4]; m.fillRect(x, y * T - 10, 9, 10); m.strokeStyle = 'rgba(0,0,0,.4)'; m.strokeRect(x, y * T - 10, 9, 10); } }
    // the desk: a long oak counter with a bell, a ledger and quills
    m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(4 * T, 4 * T - 2, 8 * T, 6); const cg = m.createLinearGradient(0, 3 * T, 0, 4 * T); cg.addColorStop(0, '#b88444'); cg.addColorStop(.4, '#8a5a2a'); cg.addColorStop(1, '#5a3a18'); m.fillStyle = cg; m.fillRect(4 * T, 3 * T + 2, 8 * T, T - 2); m.strokeStyle = '#2a1608'; m.lineWidth = 1.6; m.strokeRect(4 * T, 3 * T + 2, 8 * T, T - 2); m.fillStyle = '#d8a860'; m.fillRect(4 * T, 3 * T + 2, 8 * T, 5);
    m.fillStyle = '#f2ead0'; m.strokeStyle = '#3a2410'; m.lineWidth = 1; m.fillRect(5 * T, 3 * T + 8, 22, 14); m.strokeRect(5 * T, 3 * T + 8, 22, 14); m.beginPath(); m.moveTo(5 * T + 11, 3 * T + 8); m.lineTo(5 * T + 11, 3 * T + 22); m.stroke(); m.fillStyle = '#e8c850'; m.beginPath(); m.arc(9.5 * T, 3 * T + 14, 5, Math.PI, 0); m.fill(); m.stroke(); m.fillRect(9.5 * T - 5, 3 * T + 14, 10, 2);
    m.strokeStyle = '#e8e0c8'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(10.4 * T, 3 * T + 20); m.lineTo(10.7 * T, 3 * T + 4); m.stroke(); m.fillStyle = '#3a6ac8'; m.fillRect(10.2 * T, 3 * T + 18, 5, 6);
    // the mission board on the left wall, packed with notes
    m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1e1208'; m.lineWidth = 2; m.fillRect(1.1 * T, 1.1 * T, 2.6 * T, 2.2 * T); m.strokeRect(1.1 * T, 1.1 * T, 2.6 * T, 2.2 * T); m.fillStyle = '#b89a64'; m.fillRect(1.25 * T, 1.25 * T, 2.3 * T, 1.9 * T);
    for (const [x, y, w, h, c] of [[1.4, 1.4, 20, 26, '#f0e2b8'], [2.2, 1.35, 22, 20, '#e6d4a0'], [2.95, 1.45, 18, 28, '#f6ecc8'], [1.45, 2.4, 24, 18, '#e8dab0'], [2.4, 2.3, 22, 22, '#f0e2b8']]) { m.fillStyle = c; m.fillRect(x * T, y * T, w, h); m.strokeStyle = 'rgba(80,50,20,.4)'; m.lineWidth = 1; m.strokeRect(x * T, y * T, w, h); m.fillStyle = 'rgba(80,50,20,.45)'; for (let i = 0; i < 4; i++) m.fillRect(x * T + 3, y * T + 5 + i * 4.4, w - 8, 1.2); m.fillStyle = '#c8402a'; m.beginPath(); m.arc(x * T + w / 2, y * T + 2, 2, 0, 6.3); m.fill(); }
    // the shop: a stall with a striped awning and rows of little bottles
    { const x0 = 12.4 * T, x1 = 15.2 * T; m.fillStyle = '#6a4220'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.6; m.fillRect(x0, 2.4 * T, x1 - x0, 1.6 * T); m.strokeRect(x0, 2.4 * T, x1 - x0, 1.6 * T);
      for (let i = 0; i < 7; i++) { m.fillStyle = i % 2 ? '#f2ead0' : '#c8402a'; m.beginPath(); m.moveTo(x0 + i * (x1 - x0) / 7, 1.05 * T); m.lineTo(x0 + (i + 1) * (x1 - x0) / 7, 1.05 * T); m.lineTo(x0 + (i + 1) * (x1 - x0) / 7 + 2, 1.65 * T); m.quadraticCurveTo(x0 + (i + .5) * (x1 - x0) / 7 + 2, 1.9 * T, x0 + i * (x1 - x0) / 7 + 2, 1.65 * T); m.closePath(); m.fill(); } m.strokeStyle = '#1e1208'; m.lineWidth = 1.2; m.strokeRect(x0, 1.05 * T, x1 - x0, .6 * T);
      m.fillStyle = '#8a5a2a'; m.fillRect(x0 + 2, 3.05 * T, x1 - x0 - 4, 7); for (let i = 0; i < 7; i++) { const bx = x0 + 8 + i * 12, col = i % 2 ? '#e8c04a' : '#d8383a'; m.fillStyle = 'rgba(255,255,255,.55)'; m.fillRect(bx - 1.5, 3.05 * T - 11, 3, 4); m.fillStyle = col; m.beginPath(); m.arc(bx, 3.05 * T - 3, 4.2, 0, 6.3); m.fill(); m.strokeStyle = '#1e1208'; m.lineWidth = .8; m.stroke(); }
      m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; m.beginPath(); m.roundRect((x0 + x1) / 2 - 22, 1.75 * T, 44, 11, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 7px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('POCIONES', (x0 + x1) / 2, 1.75 * T + 6); }
    // benches, a rug and a barrel
    m.fillStyle = '#6a4220'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; m.fillRect(1 * T, 8.1 * T, 2 * T, 11); m.strokeRect(1 * T, 8.1 * T, 2 * T, 11); m.fillStyle = '#7a4a24'; m.beginPath(); m.roundRect(13.4 * T, 8.2 * T, 14, 18, 3); m.fill(); m.stroke();
    m.fillStyle = '#0a0a12'; m.fillRect(7 * T, 10 * T, 2 * T, T); const dg = m.createLinearGradient(0, 10 * T, 0, 11 * T); dg.addColorStop(0, 'rgba(140,180,255,.2)'); dg.addColorStop(1, 'rgba(140,180,255,.55)'); m.fillStyle = dg; m.fillRect(7 * T, 10 * T, 2 * T, T);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(5.8 * T, .22 * T, 4.4 * T, 14, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 9px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('GREMIO DE AVENTUREROS', 8 * T, .22 * T + 7);
  }
  function dgiEnter() {
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(false); dragon.dead = false;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = 7.9 * 32; dragon.y = 9.5 * 32; dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 0; dragon.dirY = -1;
    const mk = (o) => Object.assign({ kind: 'stand', wp: 'none', path: [], pi: 0, face: -1, t: Math.random() * 6, say: null, cool: 2 + Math.random() * 4, walk: false }, o);
    city.dg = { t: 0, amb: 3, npcs: [
      mk({ id: 'clerk', name: 'Elena', fem: true, hs: 'bob', skirt: '#2e4a82', shirt: '#e8e0c8', pants: '#2e4a82', hair: '#5a3a1e', hat: 'none', x: 7.5 * 32, y: 2.15 * 32, lines: ['Bienvenido al gremio.', '¿Una misión, detective?', 'Recuerde: las pociones las vende Bram.'] }),
      mk({ id: 'shop', name: 'Bram', shirt: '#8a5a3a', pants: '#3a2a1a', hair: '#8a8a8a', hat: 'hat', x: 13.8 * 32, y: 2.15 * 32, lines: ['¡Pociones! Caras, pero buenas.', 'Solo se puede usar una por misión.', '¿Se le acabó la vida? Aquí hay remedio.'] }),
      mk({ name: 'Novato', shirt: '#6a8a4a', pants: '#4a3a2a', hair: '#c8a050', hat: 'bandana', wp: 'sword', kind: 'read', x: 2.4 * 32, y: 6.4 * 32, lines: ['Quiero una misión de rango F...', '¿Es verdad que hay serpientes?'] }),
      mk({ name: 'Veterana', fem: true, hs: 'pony', skirt: '#5a3a3a', shirt: '#8a6a6a', pants: '#3a2a2a', hair: '#7a3a1a', hat: 'none', wp: 'sword', x: 12.6 * 32, y: 6.6 * 32, lines: ['El túnel de las Raíces es largo.', 'Lleve una poción... solo una.'] }),
    ] };
    setTimeout(() => say('📜 Gremio de Aventureros', '#cfe0ff', true), 700);
  }
  function dgiUpdate(dt) {
    const V = city && city.dg; if (!V) return; V.t += dt; fireHeld = false; const d = dragon;
    if (!trans && !shopOpen && d.y > (DGI_ROWS - 1) * 32 + 8) { dtSpawnAt = { x: 11.5 * 32, y: 4.7 * 32 }; travel('dstown'); return; } // (you can also leave by walking out of the door)
    for (const n of V.npcs) { n.t += dt; n.cool -= dt; if (n.say) { n.say.t += dt; if (n.say.t > n.say.life) n.say = null; } if (n.id) n.face = d.x < n.x ? -1 : 1; }
    V.amb -= dt; if (V.amb <= 0) { V.amb = 4 + Math.random() * 5; const n = V.npcs[Math.floor(Math.random() * V.npcs.length)]; if (!n.say && Math.hypot(d.x - n.x, d.y - n.y) < 300) n.say = { txt: n.lines[Math.floor(Math.random() * n.lines.length)], t: 0, life: 3 }; }
  }
  // ---------- the shop ----------
  function dgiShopPanel(msg) {
    const rows = DGI_POTS.map(p => { const have = DS.pot[p.k] | 0, full = have >= DGI_POT_MAX, can = DS.orbs >= p.price; return `<div class="sk"><i>${p.ico}</i><div><b>${p.name}</b><small>◆ ${p.price} de energía · llevas ${have}/${DGI_POT_MAX}</small><span>${p.d}</span><div class="wrow"><button class="btn wbtn" data-buy="${p.k}" ${full || !can ? 'disabled' : ''}>${full ? 'Mochila llena' : can ? 'Comprar' : 'No te alcanza'}</button></div></div></div>`; }).join('');
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>🧪 Tienda de aventureros</h3><div class="sub">Bram · ◆ ${DS.orbs} de energía</div><div class="clerk"><i>🧔</i><p>${msg || 'Pociones pequeñas, pero buenas. Son caras porque traerlas hasta aquí cuesta la vida. <b>Solo se puede usar una por misión.</b>'}</p></div>${rows}</div>`;
    dvTav.querySelector('.dtX').addEventListener('click', dvClose);
    for (const b of dvTav.querySelectorAll('[data-buy]')) b.addEventListener('click', () => { const p = DGI_POTS.find(x => x.k === b.dataset.buy); if (!p || DS.orbs < p.price || (DS.pot[p.k] | 0) >= DGI_POT_MAX) return; DS.orbs -= p.price; DS.pot[p.k] = (DS.pot[p.k] | 0) + 1; dsSave(); dsSnd('chirp'); dgiShopPanel('¡Aquí tiene! Úsela con cabeza.'); });
  }
  // ---------- the potions in a mission: one per mission ----------
  const dgPots = document.createElement('div'); dgPots.id = 'dgPots'; dgPots.hidden = true; document.body.appendChild(dgPots);
  { const css = document.createElement('style'); css.textContent = `#dgPots { position: fixed; right: 14px; bottom: calc(190px + env(safe-area-inset-bottom)); z-index: 41; display: flex; flex-direction: column; gap: 6px; align-items: flex-end } #dgPots[hidden] { display: none } #dgPots button { position: relative; width: 46px; height: 46px; padding: 0; border-radius: 50%; border: 2px solid #ffd9a0; background: rgba(22,12,34,.82); box-shadow: 0 3px 0 #1a0a30, 0 0 12px rgba(160,100,255,.4); display: grid; place-items: center } #dgPots button i { position: absolute; right: -3px; bottom: -3px; min-width: 16px; padding: 0 3px; border-radius: 9px; background: #fff; color: #2a1040; font: bold 10px/16px system-ui, sans-serif; font-style: normal; text-align: center }`; document.head.appendChild(css); }
  function dgUsePot(k) {
    const G = city && city.gb; if (!G || G.potUsed || G.win || !(DS.pot[k] > 0) || cine) return; const d = dragon;
    DS.pot[k]--; G.potUsed = true; dsSave(); dsSnd('chirp');
    if (k === 'r') { // the whole group: a small heal for the ones standing and a small lift for the ones who fell
      if (d.dead) { d.dead = false; d.hidden = false; d.hp = Math.round(d.maxHp * .25 * 10) / 10; d.inv = 1.5; burst(d.x, d.y - 6, 20, [255, 120, 160]); say('🧪 ¡Te levantas con la poción!', '#ffb8c8', true); } else { d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .3); burst(d.x, d.y - 6, 14, [255, 120, 160]); floatTxt(d.x, d.y - 24, '+30% ❤'); }
      for (const a of G.al) { if (a.dead) { a.dead = false; a.ws = 'walk'; a.hp = Math.max(1, Math.round(a.maxHp * .25)); a.used = false; } else a.hp = Math.min(a.maxHp, a.hp + a.maxHp * .3); burst(a.x, a.y - 6, 10, [255, 120, 160]); floatTxt(a.x, a.y - 24, '+❤'); } say('🧪 La poción cura a todo el grupo', '#ffb8c8', true); }
    else { G.pbuff = 20; for (const a of G.al) a.buff = 20; burst(d.x, d.y - 6, 14, [255, 220, 90]); say('⚗️ ¡Todo el grupo pega más fuerte durante 20 s!', '#ffe08a', true); }
  }
  dgPots.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-pot]'); if (b) dgUsePot(b.dataset.pot); });
  function dgPotUi() {
    const G = dgOn() && city && city.gb, on = !!G && !G.potUsed && !G.win && !cine && !shopOpen && ((DS.pot.r | 0) + (DS.pot.g | 0)) > 0;
    if (dgPots.hidden === on) dgPots.hidden = !on; if (!on) return;
    const html = DGI_POTS.filter(p => DS.pot[p.k] > 0).map(p => `<button data-pot="${p.k}" title="${p.name}" aria-label="${p.name}"><svg viewBox="0 0 32 32" width="30" height="30"><rect x="12" y="2.6" width="8" height="4.2" rx="1.2" fill="#8a5a2a"/><path d="M13 6.8h6v5.4c3.4 1.4 5.6 4.4 5.6 8A8.6 8.6 0 0 1 7.4 20.2c0-3.6 2.2-6.6 5.6-8z" fill="rgba(255,255,255,.22)" stroke="#e8eef8" stroke-width="1.4"/><path d="M8.2 19.8h15.6A7.8 7.8 0 0 1 16 28.2a7.8 7.8 0 0 1-7.8-8.4z" fill="${p.k === 'r' ? '#e8403a' : '#f2c230'}"/><circle cx="12" cy="21.4" r="1.6" fill="rgba(255,255,255,.75)"/></svg><i>${DS.pot[p.k]}</i></button>`).join(''); if (dgPots.dataset.h !== html) { dgPots.dataset.h = html; dgPots.innerHTML = html; }
  }
  registerMap({ id: 'dguild', challenge: true, hidden: true, name: 'Gremio de Aventureros', label: 'El gremio', ico: '📜', boss: '—', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DGI_MAP, paint: m => dgiPaint(m), fights: [], citizens: 0, start: { x: 7.9, y: 9.5 }, testStart: { x: 7.9, y: 9.5 }, greeting: '📜 Gremio de Aventureros', bg: '#10101a',
    torches: () => [[1.6, 4.6], [14.4, 4.6], [4, 9.6], [12, 9.6], [8, 1.7]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(10,10,26,.32)', onEnter: () => dgiEnter(), update: dt => dgiUpdate(dt) });
