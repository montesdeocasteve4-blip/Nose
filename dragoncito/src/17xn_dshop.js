  // ===== The Shop (a fourth house of the town, on the right): a hall with several stalls. Each stall is one vendor; today only the first one is rented (Mirta: bottles of experience). The other stalls are empty and ready for new vendors. Everything is paid with energy orbs =====
  const DSH_COLS = 22, DSH_ROWS = 11, DSH_XP_MIN = 3, DSH_MEAL_PRICE = 70, DSH_MEAL_HP = 1.25; // a bottle of EXP is expensive and gives little (10% of the next level, at least 3 xp) to everybody in the group
  const DSH_BOTTLES = [ // each bottle gives a % of the xp the top-level member needs, plus a catch-up bonus for those behind
    { id: 'xp1', ico: '🍾', n: 'Botella pequeña de EXP', price: 90, pct: .1 },
    { id: 'xp2', ico: '🧪', n: 'Botella mediana de EXP', price: 220, pct: .3 },
    { id: 'xp3', ico: '⚗️', n: 'Botella grande de EXP', price: 500, pct: .8 },
    { id: 'xp4', ico: '🏺', n: 'Barril de EXP', price: 1100, pct: 2.2 },
  ];
  const DSH_STALLS = [ // the stalls along the back wall: cx = centre, v = the vendor (null = free stall; to add a vendor, fill it in and give the npc below the same id)
    { cx: 4.5, v: { id: 'xpshop', name: 'Mirta', sign: 'BOTELLAS DE EXP' } },
    { cx: 11, v: { id: 'cook', name: 'Tiburcio', sign: 'ESTOFADOS DE CAMPAÑA' } },
    { cx: 17.5, v: null },
  ];
  const DSH_MAP = (() => {
    const g = []; for (let y = 0; y < DSH_ROWS; y++) { const r = []; for (let x = 0; x < DSH_COLS; x++) r.push((y === 0 || x === 0 || x === DSH_COLS - 1 || (y === DSH_ROWS - 1 && !(x === 10 || x === 11))) ? '#' : '.'); g.push(r); }
    for (const s of DSH_STALLS) for (let x = Math.round(s.cx - 2.5); x <= Math.round(s.cx + 2.5) - 1; x++) g[3][x] = 'H';
    return g.map(r => r.join(''));
  })();
  function dshPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), wall = MAP[y][x] === '#';
      if (wall) { m.fillStyle = '#6a5a7a'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T / 2); m.strokeRect(px + (y % 2 ? 16 : 0) + .5, py + T / 2 + .5, T - 1, T / 2 - 1); m.fillStyle = `rgba(255,255,255,${.04 + h * .06})`; m.fillRect(px, py, T, T); }
      else { const b = 120 + Math.floor(h * 14); m.fillStyle = `rgb(${b + 20},${b - 20},${b + 30})`; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px, py + T - 1, T, 1); m.fillRect(px + (hash(x, y * 3) > .5 ? 10 : 22), py, 1, T); }
    }
    m.fillStyle = '#5a2a6a'; m.fillRect(9.4 * T, 4.2 * T, 3.2 * T, 6.8 * T); m.strokeStyle = '#e8c850'; m.lineWidth = 2; m.strokeRect(9.4 * T + 4, 4.2 * T, 3.2 * T - 8, 6.8 * T - 4); // the carpet from the door
    for (const s of DSH_STALLS) {
      const x0 = (s.cx - 2.5) * T, x1 = (s.cx + 2.5) * T, W = x1 - x0, cx = s.cx * T;
      m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(x0, 4 * T - 2, W, 6);
      const cg = m.createLinearGradient(0, 3 * T, 0, 4 * T); cg.addColorStop(0, s.v ? '#b88444' : '#8a7a68'); cg.addColorStop(1, s.v ? '#5a3a18' : '#5a4e40'); m.fillStyle = cg; m.fillRect(x0, 3 * T + 2, W, T - 2); m.strokeStyle = '#2a1608'; m.lineWidth = 1.6; m.strokeRect(x0, 3 * T + 2, W, T - 2);
      // the awning
      for (let i = 0; i < 8; i++) { m.fillStyle = s.v ? (i % 2 ? '#f2ead0' : '#c8402a') : (i % 2 ? '#8a8494' : '#6a6474'); m.beginPath(); m.moveTo(x0 + i * W / 8, 1.05 * T); m.lineTo(x0 + (i + 1) * W / 8, 1.05 * T); m.lineTo(x0 + (i + 1) * W / 8 + 2, 1.65 * T); m.quadraticCurveTo(x0 + (i + .5) * W / 8 + 2, 1.9 * T, x0 + i * W / 8 + 2, 1.65 * T); m.closePath(); m.fill(); } m.strokeStyle = '#1e1208'; m.lineWidth = 1.2; m.strokeRect(x0, 1.05 * T, W, .6 * T);
      if (s.v && s.v.id === 'cook') { // a big cauldron and bowls
        m.fillStyle = '#2a2a30'; m.strokeStyle = '#0a0a0e'; m.lineWidth = 1.2; m.beginPath(); m.ellipse(cx, 3 * T + 4, 17, 6, 0, 0, 6.3); m.fill(); m.stroke(); m.beginPath(); m.moveTo(cx - 17, 3 * T + 4); m.quadraticCurveTo(cx, 3 * T + 26, cx + 17, 3 * T + 4); m.fill(); m.stroke(); m.fillStyle = '#c8803a'; m.beginPath(); m.ellipse(cx, 3 * T + 3.5, 14, 4, 0, 0, 6.3); m.fill(); for (const [dx2, dy2] of [[-5, 0], [2, 1], [7, -1]]) { m.fillStyle = '#8a4a1a'; m.beginPath(); m.arc(cx + dx2, 3 * T + 3 + dy2, 1.8, 0, 6.3); m.fill(); } for (const bx of [x0 + 12, x1 - 22]) { m.fillStyle = '#e8d8b0'; m.beginPath(); m.ellipse(bx + 5, 3 * T + 8, 7, 3, 0, 0, 6.3); m.fill(); m.stroke(); }
      } else if (s.v) { // bottles of experience on the counter: tall green ones
        for (let i = 0; i < 9; i++) { const bx = x0 + 12 + i * ((W - 24) / 8), by = 3 * T + 6; m.fillStyle = 'rgba(255,255,255,.55)'; m.fillRect(bx - 1.3, by - 13, 2.6, 5); m.fillStyle = '#3ad870'; m.beginPath(); m.roundRect(bx - 3.6, by - 8, 7.2, 10, 3); m.fill(); m.strokeStyle = '#1e1208'; m.lineWidth = .8; m.stroke(); m.fillStyle = 'rgba(255,255,255,.7)'; m.fillRect(bx - 2, by - 6, 1.4, 4); }
      } else { m.fillStyle = 'rgba(30,18,8,.35)'; m.fillRect(x0 + 8, 3 * T + 8, W - 16, 3); }
      m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(cx - 40, 1.72 * T, 80, 12, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 7px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(s.v ? s.v.sign : 'PUESTO LIBRE', cx, 1.72 * T + 6.5);
    }
    // a few barrels and a bench
    m.fillStyle = '#6a4220'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; m.fillRect(1.4 * T, 8.2 * T, 2 * T, 11); m.strokeRect(1.4 * T, 8.2 * T, 2 * T, 11); for (const bx of [18.6 * T, 19.7 * T]) { m.fillStyle = '#7a4a24'; m.beginPath(); m.roundRect(bx, 8.2 * T, 14, 18, 3); m.fill(); m.stroke(); }
    m.fillStyle = '#0a0a12'; m.fillRect(10 * T, 10 * T, 2 * T, T); const dg = m.createLinearGradient(0, 10 * T, 0, 11 * T); dg.addColorStop(0, 'rgba(140,180,255,.2)'); dg.addColorStop(1, 'rgba(140,180,255,.55)'); m.fillStyle = dg; m.fillRect(10 * T, 10 * T, 2 * T, T);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(8.8 * T, .22 * T, 4.4 * T, 14, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 9px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('TIENDA DEL PUEBLO', 11 * T, .22 * T + 7);
  }
  function dshEnter() {
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(false); dragon.dead = false;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = 10.9 * 32; dragon.y = 9.5 * 32; dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 0; dragon.dirY = -1;
    const mk = (o) => Object.assign({ kind: 'stand', wp: 'none', path: [], pi: 0, face: -1, t: Math.random() * 6, say: null, cool: 2 + Math.random() * 4, walk: false }, o);
    city.dsh = { t: 0, amb: 3, npcs: [
      mk({ id: 'xpshop', name: 'Mirta', fem: true, hs: 'long', skirt: '#2a6a4a', shirt: '#e8e0c8', pants: '#2a6a4a', hair: '#3a2a1e', hat: 'none', x: 4.5 * 32, y: 2.15 * 32, lines: ['¡Botellas de experiencia! Caras, pero valen cada orbe.', 'Una botella ayuda a todo el grupo.', 'El brebaje de EXP no se hace solo...'] }),
      mk({ id: 'cook', name: 'Tiburcio', shirt: '#e8e0c8', pants: '#5a4a3a', hair: '#8a8a8a', hat: 'hat', x: 11 * 32, y: 2.15 * 32, lines: ['¡Estofado caliente! Para todo el gremio.', 'Se come antes de la misión, no durante.', 'Con la barriga llena, nadie tiembla.'] }),
      mk({ name: 'Cliente', shirt: '#6a8a4a', pants: '#4a3a2a', hair: '#c8a050', hat: 'bandana', wp: 'sword', kind: 'read', x: 2.4 * 32, y: 6.4 * 32, lines: ['Cada puesto vende algo distinto.', 'Dicen que pronto llegan más vendedores.'] }),
      mk({ name: 'Curiosa', fem: true, hs: 'pony', skirt: '#5a3a3a', shirt: '#8a6a6a', pants: '#3a2a2a', hair: '#7a3a1a', hat: 'none', x: 15.6 * 32, y: 6.6 * 32, lines: ['Ese puesto vacío se alquila...', '¿Quién abrirá la próxima tienda?'] }),
    ] };
    setTimeout(() => say('🛒 Tienda del pueblo · se paga con orbes de energía', '#ead0ff', true), 700);
  }
  function dshUpdate(dt) {
    const V = city && city.dsh; if (!V) return; V.t += dt; fireHeld = false; const d = dragon;
    if (!trans && !shopOpen && d.y > (DSH_ROWS - 1) * 32 + 8) { dtSpawnAt = { x: 26.5 * 32, y: 4.7 * 32 }; travel('dstown'); return; } // (you can also leave by walking out of the door)
    for (const n of V.npcs) { n.t += dt; n.cool -= dt; if (n.say) { n.say.t += dt; if (n.say.t > n.say.life) n.say = null; } if (n.id) n.face = d.x < n.x ? -1 : 1; }
    V.amb -= dt; if (V.amb <= 0) { V.amb = 4 + Math.random() * 5; const n = V.npcs[Math.floor(Math.random() * V.npcs.length)]; if (!n.say && Math.hypot(d.x - n.x, d.y - n.y) < 300) n.say = { txt: n.lines[Math.floor(Math.random() * n.lines.length)], t: 0, life: 3 }; }
  }
  // ---------- the bottles of experience: everybody in the group (you and your guild) gets a little ----------
  function dshGroup() { return [{ name: 'Tú', st: { lv: DS.dl || 1, xp: DS.dx || 0 }, me: true }].concat(DS.guild.map(g => ({ name: (DT_PATRONS.find(p => p.id === g.id) || {}).name || '?', st: g }))); }
  const dshGain = (st, pct) => { if (st.lv >= DT_MAXLV) return 0; const top = Math.max(...dshGroup().map(m => m.st.lv)); return Math.max(DSH_XP_MIN, Math.round(dtNeed(top) * pct * Math.min(4, 1 + (top - st.lv) * .2))); }; // base = the xp the highest member needs, so everybody gets the same; the lower your level, the bigger the catch-up bonus (+20% per level behind, max x4)
  function dshDrink(pct) {
    const out = [], grp = dshGroup(), gains = grp.map(m => dshGain(m.st, pct)); for (const [i, m] of grp.entries()) { const g = gains[i], b = m.st.lv; if (!g) continue; m.st.xp += g; while (m.st.lv < DT_MAXLV && m.st.xp >= dtNeed(m.st.lv)) { m.st.xp -= dtNeed(m.st.lv); m.st.lv++; } if (m.st.lv >= DT_MAXLV) m.st.xp = 0; if (m.me) { DS.dl = m.st.lv; DS.dx = m.st.xp; } out.push(m.name + ' +' + g + ' xp' + (m.st.lv > b ? ' ⬆ Nv ' + m.st.lv : '')); }
    dsRankSync(); return out;
  }
  function dshShopPanel(msg) {
    const grp = dshGroup(), rows = DSH_BOTTLES.map(bt => { const can = DS.orbs >= bt.price, pv = grp.map(m => m.name + ' +' + dshGain(m.st, bt.pct)).join(' · '); return `<div class="sk"><i>${bt.ico}</i><div><b>${bt.n}</b><small>◆ ${bt.price} de energía</small><span>Da experiencia a ti y a todo tu gremio (${Math.round(bt.pct * 100)}% del nivel más alto del grupo; +20% extra por cada nivel que te falte para igualarlo).</span><small>Ahora: ${pv}</small><div class="wrow"><button class="btn wbtn" data-buy="${bt.id}" ${can ? '' : 'disabled'}>${can ? 'Comprar y beber' : 'No te alcanza'}</button></div></div></div>`; }).join('');
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>🍾 Botellas de experiencia</h3><div class="sub">Mirta · ◆ ${DS.orbs} de energía</div><div class="clerk"><i>👩</i><p>${msg || 'Cada botella da experiencia a <b>todo el grupo</b>. El que va más bajo de nivel recibe más, para igualar al resto.'}</p></div>
      ${rows}
      <div class="sk off"><i>🛒</i><div><b>Más vendedores, próximamente</b><span>Hay un puesto libre en la tienda.</span></div></div></div>`;
    dvTav.querySelector('.dtX').addEventListener('click', dvClose);
    dvTav.querySelectorAll('[data-buy]').forEach(b => b.addEventListener('click', () => { const bt = DSH_BOTTLES.find(x => x.id === b.dataset.buy); if (!bt || DS.orbs < bt.price) return; DS.orbs -= bt.price; const out = dshDrink(bt.pct); dsSave(); dsSnd('chirp'); dshShopPanel('¡Salud! ' + out.join(' · ')); }));
  }
  function dshCookPanel(msg) {
    const can = DS.orbs >= DSH_MEAL_PRICE && !DS.meal;
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>🍲 Estofados de campaña</h3><div class="sub">Tiburcio · ◆ ${DS.orbs} de energía</div><div class="clerk"><i>👨‍🍳</i><p>${msg || 'Un plato caliente antes de salir y <b>todo el grupo</b> aguanta más. Se come una sola vez por misión.'}</p></div>
      <div class="sk"><i>🍲</i><div><b>Estofado de campaña</b><small>◆ ${DSH_MEAL_PRICE} de energía</small><span>En tu próxima misión, tú y todo tu gremio tenéis +25% de vida máxima y empezáis con la vida llena.</span><div class="wrow"><button class="btn wbtn" data-buy="meal" ${can ? '' : 'disabled'}>${DS.meal ? 'Ya llevas uno preparado' : can ? 'Comprar' : 'No te alcanza'}</button></div></div></div></div>`;
    dvTav.querySelector('.dtX').addEventListener('click', dvClose);
    const b = dvTav.querySelector('[data-buy]'); if (b) b.addEventListener('click', () => { if (DS.orbs < DSH_MEAL_PRICE || DS.meal) return; DS.orbs -= DSH_MEAL_PRICE; DS.meal = true; dsSave(); dsSnd('chirp'); dshCookPanel('¡Aquí tiene! Se lo comerán antes de entrar a la próxima misión.'); });
  }
  // ---------- the door in town ----------
  const dtShopBtn = document.createElement('button'); dtShopBtn.id = 'dtShopBtn'; dtShopBtn.hidden = true; dtShopBtn.innerHTML = '🛒 Entrar a la tienda'; document.body.appendChild(dtShopBtn);
  { const css = document.createElement('style'); css.textContent = `#dtShopBtn { position: fixed; left: 50%; bottom: calc(120px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 11px 20px; border-radius: 999px; border: 2px solid #ead0ff; background: linear-gradient(180deg, #9a4ab8, #4a1a6a); color: #fbf0ff; font: bold 15px system-ui, sans-serif; box-shadow: 0 4px 0 #240a38, 0 0 18px rgba(200,120,255,.5); white-space: nowrap } #dtShopBtn[hidden] { display: none }`; document.head.appendChild(css); }
  dtShopBtn.addEventListener('click', e => { e.stopPropagation(); if (mode === 'dstown' && dtNearShop() && !shopOpen && !trans) travel('dshop'); });
  function dshopUi() { /* the door button is handled with the others in dtUi (17t_dstown.js) */ }
  registerMap({ id: 'dshop', challenge: true, hidden: true, name: 'Tienda del pueblo', label: 'La tienda', ico: '🛒', boss: '—', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DSH_MAP, paint: m => dshPaint(m), fights: [], citizens: 0, start: { x: 10.9, y: 9.5 }, testStart: { x: 10.9, y: 9.5 }, greeting: '🛒 Tienda del pueblo', bg: '#10081a',
    torches: () => [[1.6, 4.6], [20.4, 4.6], [6, 9.6], [16, 9.6], [11, 1.7]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(14,8,26,.32)', onEnter: () => dshEnter(), update: dt => dshUpdate(dt) });
