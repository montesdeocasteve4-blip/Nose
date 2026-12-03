  // ===================== The endless mode =====================
  let endless = null;
  const ENDLESS_BOSSES = ['boss', 'flecha', 'trident', 'sage', 'shaolin', 'golden', 'royal', 'darkness', 'beast', 'shinobi', 'kraken'];
  const E_RAR = ['Común', 'Raro', 'Épico', 'Súper épico'];
  const BOOSTS = [
    { id: 'scales', r: 0, ico: '🛡️', name: 'Escamas gruesas', desc: '+15 de vida máxima.', f: b => { b.hp += 15; } },
    { id: 'claws', r: 0, ico: '🗡️', name: 'Garras afiladas', desc: '+10% de daño.', f: b => { b.dmg += .1; } },
    { id: 'lungs', r: 0, ico: '🌬️', name: 'Pulmones grandes', desc: '+20% de duración del fuego.', f: b => { b.fire += .2; } },
    { id: 'feet', r: 0, ico: '🐾', name: 'Patas ligeras', desc: '+8% de velocidad.', f: b => { b.spd += .08; } },
    { id: 'calm', r: 0, ico: '🍃', name: 'Corazón tranquilo', desc: 'Regeneras 0.4 de vida por segundo.', f: b => { b.regen += .4; } },
    { id: 'snack', r: 0, ico: '🍖', name: 'Bocadillo', desc: 'Te curas la mitad de tu vida ahora.', now: true, f: () => { dragon.hp = Math.min(dragon.maxHp, dragon.hp + dragon.maxHp * .5); } },
    { id: 'heart', r: 1, ico: '❤️‍🔥', name: 'Corazón de dragón', desc: '+35 de vida máxima y te curas por completo.', f: b => { b.hp += 35; dragon.hp = 1e9; } },
    { id: 'blue', r: 1, ico: '🔵', name: 'Llama azul', desc: '+22% de daño.', f: b => { b.dmg += .22; } },
    { id: 'fangs', r: 1, ico: '🧛', name: 'Colmillos vampiro', desc: 'Recuperas 4% del daño que haces con todos tus ataques.', f: b => { b.vamp += .04; } },
    { id: 'steel', r: 1, ico: '⚙️', name: 'Escamas de acero', desc: 'Recibes 12% menos daño.', f: b => { b.armor = Math.min(.6, b.armor + .12); } },
    { id: 'claw2', r: 1, ico: '✌️', name: 'Garra doble', desc: 'Tu rasguño golpea dos veces.', once: true, f: b => { b.claw2 = true; } },
    { id: 'phoenix', r: 2, ico: '🪶', name: 'Pluma de fénix', desc: 'Si caes, revives una vez con 60% de vida.', f: b => { b.phoenix++; } },
    { id: 'aura', r: 2, ico: '🔥', name: 'Aura ardiente', desc: 'Quemas a los enemigos que se te acercan (10 de daño por segundo, más con tu daño).', f: b => { b.aura += 10; } },
    { id: 'meteor', r: 2, ico: '☄️', name: 'Lluvia de meteoros', desc: 'Cada 7 s cae un meteoro rápido sobre un enemigo y quema todo a su alrededor.', f: b => { b.meteor++; } },
    { id: 'fury', r: 2, ico: '😡', name: 'Furia del dragón', desc: 'Con menos de 35% de vida haces +60% de daño.', once: true, f: b => { b.fury = true; } },
    { id: 'wind', r: 2, ico: '🌪️', name: 'Viento a favor', desc: '+20% de velocidad y +30% de duración del fuego.', f: b => { b.spd += .2; b.fire += .3; } },
    { id: 'ancient', r: 3, ico: '🐉', name: 'Dragón ancestral', desc: '+50% de vida máxima, +30% de daño y +15% de velocidad.', f: b => { b.hpPct += .5; b.dmg += .3; b.spd += .15; } },
    { id: 'storm', r: 3, ico: '🌋', name: 'Tormenta de fuego', desc: 'Cada 5 s estalla fuego a tu alrededor y quema a todos los que estén cerca. +20% de stamina.', f: b => { b.storm++; } },
    { id: 'time', r: 3, ico: '⏳', name: 'Tiempo detenido', desc: 'Todos los enemigos caminan y atacan 20% más lento, y su daño baja 20%.', once: true, f: b => { b.slow = .2; } },
    { id: 'soul', r: 3, ico: '👻', name: 'Alma eterna', desc: '2 plumas de fénix y +25% de vida máxima.', f: b => { b.phoenix += 2; b.hpPct += .25; } },
  ];
  const freshBoosts = () => ({ hp: 0, hpPct: 0, dmg: 0, fire: 0, spd: 0, regen: 0, vamp: 0, armor: 0, claw2: false, phoenix: 0, aura: 0, meteor: 0, fury: false, storm: 0, slow: 0, picks: [] });
  let endlessSave = null, endlessBest = 0;
  try { endlessSave = JSON.parse(localStorage.getItem(SK('endless')) || 'null'); endlessBest = +(localStorage.getItem(SK('endlessBest')) || 0); } catch (e) {}
  let endlessResume = false;
  function renderEndless() {
    shopGold.textContent = '♾️';
    shopItems.innerHTML = `<div class="kingdom"><div class="kh"><span class="ki">♾️</span><div><div class="name">La mazmorra circular</div><div class="desc">Récord: oleada ${endlessBest}</div></div></div>
      <div class="desc">Oleadas sin fin, cada vez más fuertes. Cada 3 oleadas aparece un jefe al azar a la altura de la oleada (los más fáciles primero); al vencerlo eliges 1 de 3 mejoras (Común, Raro, Épico o Súper épico).</div>
      <div class="desc kr">Aquí juegas con el dragón base: tus mejoras y esbirros no cuentan.</div></div>`;
    const add = (txt, cls, fn) => { const b = document.createElement('button'); b.className = 'arena-btn ' + cls; b.textContent = txt; b.addEventListener('click', fn); shopItems.appendChild(b); };
    if (endlessSave) add(`▶ Continuar desde la oleada ${endlessSave.wave + 1} (${endlessSave.b.picks.length} mejoras)`, 'inv-btn', () => { endlessResume = true; closeShop(); travel('endless'); });
    add(endlessSave ? '🔄 Empezar de cero' : '▶ Empezar', '', () => { endlessResume = false; closeShop(); travel('endless'); });
  }
  function startEndless() {
    const d = dragon;
    const keep = { up: Object.assign({}, up), maxHp: d.maxHp, hp: d.hp, gold, wave, savedWave, calm, store: Object.assign({}, minionStore), gob: goblinUnlocked };
    const sv = endlessResume && endlessSave ? endlessSave : null;
    endless = { keep, wave: sv ? sv.wave : 0, b: Object.assign(freshBoosts(), sv ? sv.b : {}), phase: 'rest', t: 2.5, bossWave: false, kills: 0, picking: false, auraT: 0, metT: 4, stormT: 3, mets: [], storms: [], last: '' };
    if (!sv) { endlessSave = null; try { localStorage.removeItem(SK('endless')); } catch (e) {} endless.phase = 'pick'; endless.t = 1; } // a new run starts with a boost
    for (const k in up) up[k] = 0;
    for (const k in minionStore) minionStore[k] = 0;
    minions = []; goblinUnlocked = false; updateBadge();
    loadMap('endless'); city = null; citizens = []; calm = false; waveActive = false;
    torches = Array.from({ length: 10 }, (_, k) => { const a = k / 10 * Math.PI * 2; return { x: (EC.x + Math.cos(a) * (EC.r - .9)) * TILE, y: (EC.y + Math.sin(a) * (EC.r - .9) / 1.05) * TILE, lit: true, t: k }; });
    endlessStats(); d.hp = d.maxHp; d.dead = false;
    d.x = EC.x * TILE; d.y = (EC.y + 3) * TILE; d.vx = d.vy = 0;
    document.getElementById('endExit').hidden = false; document.getElementById('endPauseBtn').hidden = false; minBtnEl.hidden = true; document.getElementById('almBtn').hidden = true;
    say(sv ? `♾️ Sigues desde la oleada ${endless.wave + 1}` : '♾️ Modo infinito: ¿hasta dónde llegarás?', '#c8a0ff', true);
  }
  function endlessStats() { // the base dragon plus the boosts of this run
    const d = dragon, b = endless.b, old = d.maxHp;
    d.maxHp = Math.round((100 + b.hp) * (1 + b.hpPct));
    d.hp = Math.min(d.maxHp, d.hp + Math.max(0, d.maxHp - old));
  }
  function endEndless() { // back to the dungeon: your own dragon again
    const k = endless.keep;
    Object.assign(up, k.up); gold = k.gold; savedWave = k.savedWave || k.wave || 0;
    Object.assign(minionStore, k.store); goblinUnlocked = k.gob; updateBadge();
    dragon.maxHp = k.maxHp; dragon.hp = Math.max(1, k.hp); dragon.dead = false; state = 'play';
    endless = null; document.getElementById('endExit').hidden = true; document.getElementById('endPauseBtn').hidden = true; document.getElementById('endPause').hidden = true; minBtnEl.hidden = false; document.getElementById('almBtn').hidden = false; document.getElementById('endPick').hidden = true;
  }
  function saveEndless() {
    endlessSave = { wave: endless.wave - (endless.phase === 'fight' ? 1 : 0), b: endless.b };
    try { localStorage.setItem(SK('endless'), JSON.stringify(endlessSave)); } catch (e) {}
  }
  function endlessFall() {
    const d = dragon, E = endless;
    if (E.b.phoenix > 0) { // the phoenix feather burns and you rise again
      E.b.phoenix--; d.hp = d.maxHp * .6; d.inv = 2;
      for (let k = 0; k < 40; k++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 120; sparks.push({ x: d.x, y: d.y - 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0, max: .8, col: [255, 160, 60] }); }
      vfx.push({ kind: 'flash', x: d.x, y: d.y - 10, t: 0, max: .6, r: 110, col: '255,150,60' }); shake = .5;
      say('🪶 ¡Renaces de tus cenizas!', '#ffb04a', true); return;
    }
    d.hp = 0; d.dead = true; E.over = 3.5;
    const reached = E.wave;
    if (reached > endlessBest) { endlessBest = reached; try { localStorage.setItem(SK('endlessBest'), String(reached)); } catch (e) {} }
    endlessSave = null; try { localStorage.removeItem(SK('endless')); } catch (e) {}
    say(`Caíste en la oleada ${reached} · Récord: ${endlessBest}`, '#ff8a6a', true);
  }
  function endlessLeech(dmg) { if (endless && endless.b.vamp && !dragon.dead) dragon.hp = Math.min(dragon.maxHp, dragon.hp + dmg * endless.b.vamp); }
  function endlessWave() {
    const E = endless; E.wave++; wave = Math.max(1, Math.round(E.wave * .55)); E.phase = 'fight'; waveActive = true;
    if (E.wave % 3 === 0) { // a boss, as strong as the wave
      // the easiest bosses come first; the strongest only show up later
      const pool = E.wave === 3 ? ['mage'] : E.wave === 6 ? ['boss'] : E.wave <= 12 ? ['boss', 'trident', 'sage'] : E.wave <= 18 ? ['boss', 'trident', 'sage', 'flecha', 'beast', 'darkness'] : ENDLESS_BOSSES;
      let type; do { type = pool[Math.floor(Math.random() * pool.length)]; } while (type === E.last && pool.length > 1);
      E.last = type; E.bossWave = true;
      const cx = EC.x * TILE, cy = EC.y * TILE, d = dragon, dd = Math.hypot(d.x - cx, d.y - cy);
      let x = cx, y = cy; if (dd < 130) { const ux = dd > 1 ? (cx - d.x) / dd : 1, uy = dd > 1 ? (cy - d.y) / dd : 0; x = d.x + ux * 150; y = d.y + uy * 120; if (solidAt(x, y)) { x = cx; y = cy - 100; } }
      introBoss(type, x, y, x > d.x ? 1 : -1, undefined, h => { h.face = x > d.x ? -1 : 1; });
      say(`♾️ Oleada ${E.wave}: ¡${ARENA_NAME[type] || 'El Mago'}!`, '#ff8a6a', true);
      return;
    }
    E.bossWave = false;
    const pool = ['knight', 'knight', 'archer', 'squire', 'healer'];
    if (E.wave >= 4) pool.push('wolf', 'shadow', 'wolf');
    if (E.wave >= 7) pool.push('apprentice', 'monkFist', 'ninja', 'ninja');
    if (E.wave >= 10) pool.push('ninjaElite', 'royalGuard', 'golem');
    if (E.wave >= 14) pool.push('royalGuard', 'ninjaElite');
    const n = Math.min(14, 3 + Math.floor(E.wave * .5));
    for (let i = 0; i < n; i++) spawnQueue.push({ type: pool[Math.floor(Math.random() * pool.length)], t: .3 + i * .8 });
    say(`♾️ Oleada ${E.wave}`, '#c8a0ff');
  }
  function endlessPick() { // three boosts to choose from
    const E = endless; E.picking = true; resetJoy(); fireHeld = false;
    const w = [55, 28, 13 + E.wave * .15, 4 + E.wave * .12], tot = w.reduce((a, b) => a + b, 0), opts = [];
    for (let k = 0; k < 3; k++) {
      let r = Math.random() * tot, rar = 0; while (r > w[rar]) { r -= w[rar]; rar++; } rar = Math.min(3, rar);
      const pool = BOOSTS.filter(o => o.r === rar && !opts.includes(o) && !(o.once && E.b.picks.includes(o.id)));
      opts.push(pool[Math.floor(Math.random() * pool.length)] || BOOSTS.find(o => !opts.includes(o) && o.r === 0));
    }
    document.getElementById('epTitle').textContent = E.wave === 0 ? '¡Mejora inicial! Elige una' : '¡Jefe derrotado! Elige una mejora';
    const box = document.getElementById('epCards'); box.innerHTML = '';
    for (const o of opts) {
      const c = document.createElement('button'); c.className = 'ep-card r' + o.r;
      c.innerHTML = `<i>${E_RAR[o.r]}</i><b>${o.ico} ${o.name}</b><br>${o.desc}`;
      c.addEventListener('click', () => {
        o.f(E.b); if (!o.now) E.b.picks.push(o.id); endlessStats();
        E.picking = false; document.getElementById('endPick').hidden = true;
        E.phase = 'rest'; E.t = 2; saveEndless();
        burst(dragon.x, dragon.y - 10, 30, [[220, 220, 230], [90, 160, 255], [190, 100, 255], [255, 210, 80]][o.r]);
        say(`${o.ico} ${o.name}`, ['#e0e0e8', '#6ab0ff', '#d090ff', '#ffd34a'][o.r], true);
      });
      box.appendChild(c);
    }
    document.getElementById('endPick').hidden = false;
  }
  function updateEndless(dt) {
    const E = endless, d = dragon;
    if (E.over) { E.over -= dt; if (E.over <= 0 && !trans) travel('dungeon'); return; }
    // bosses: life and damage to the height of the wave
    for (const h of heroes) if (!h.eSc && h.state !== 'dead') {
      h.eSc = true;
      if (E.bossWave && (h.boss || h.mini || h.big || h.type === 'golden' || h.type === 'krakenArm') && !h.clone) { // bosses: to the height of the wave
        const f = (150 + 50 * E.wave) / 2200, fd = Math.min(1.8, .15 + E.wave * .032);
        h.maxHp = Math.round(h.maxHp * f); h.hp = h.maxHp; h.eDmg = fd; h.dmg *= fd;
      } else if (E.wave <= 6) { // the first waves are gentler (there is no regeneration yet)
        const ef = .55 + E.wave * .075; h.maxHp = Math.round(h.maxHp * ef); h.hp = Math.min(h.hp, h.maxHp); h.eDmg = ef; h.dmg *= ef;
      }
    }
    if (E.phase === 'rest') { E.t -= dt; if (E.t <= 0 && !cine) endlessWave(); }
    else if (E.phase === 'fight' && !cine && !spawnQueue.length && !portals.length && !heroes.some(h => h.state !== 'dead')) {
      waveActive = false;
      if (!d.dead) { d.hp = Math.min(d.maxHp, d.hp + 10); floatTxt(d.x, d.y - 30, '+10 ❤️'); } // 10 life back after every wave
      if (E.bossWave) { E.phase = 'pick'; E.t = 1.2; say('¡Jefe derrotado! +30% de vida', '#ffd34a', true); if (!d.dead) { d.hp = Math.min(d.maxHp, d.hp + d.maxHp * .3); floatTxt(d.x, d.y - 44, '+30% ❤️'); } }
      else { E.phase = 'rest'; E.t = 2.2; saveEndless(); }
    }
    if (E.phase === 'pick') { E.t -= dt; if (E.t <= 0 && !E.picking) endlessPick(); }
    if (d.dead) return;
    const foes = heroes.filter(h => h.state !== 'dead' && !h.static);
    if (E.b.aura) { // burning aura
      E.auraT -= dt;
      if (E.auraT <= 0) { E.auraT = .5; for (const h of foes) if (Math.hypot(h.x - d.x, h.y - d.y) < 60) { const dm = taken(h, E.b.aura * .5 * dmgMul(), true); h.hp -= dm; endlessLeech(dm); h.hurtFlash = .1; fire.push({ x: h.x, y: h.y - 8, vx: 0, vy: -30, life: 0, max: .35, size: 3, hot: false }); if (h.hp <= 0) killHero(h); } }
      if (Math.random() < .3) { const a = Math.random() * Math.PI * 2; fire.push({ x: d.x + Math.cos(a) * 50, y: d.y + Math.sin(a) * 30, vx: 0, vy: -20, life: 0, max: .4, size: 2.5, hot: false }); }
    }
    if (E.b.meteor) { // meteors falling on enemies
      E.metT -= dt;
      if (E.metT <= 0 && foes.length) { E.metT = 7 / E.b.meteor; const t = foes[Math.floor(Math.random() * foes.length)]; E.mets.push({ x: t.x, y: t.y, t: 0 }); }
    }
    for (let i = E.mets.length - 1; i >= 0; i--) { const m = E.mets[i]; m.t += dt; if (m.t >= .55) {
      E.mets.splice(i, 1); shake = Math.max(shake, .4); blasts.push({ x: m.x, y: m.y, t: 0 }); burst(m.x, m.y, 40, [255, 150, 60]); vfx.push({ kind: 'flash', x: m.x, y: m.y, t: 0, max: .35, r: 70, col: '255,150,60' });
      for (const h of heroes) if (h.state !== 'dead' && Math.hypot(h.x - m.x, h.y - m.y) < 62) { const dm = taken(h, 45 * dmgMul(), true); h.hp -= dm; endlessLeech(dm); h.burn = Math.max(h.burn, 1.5); h.fireSrc = 'dragon'; h.hurtFlash = .2; if (h.hp <= 0) killHero(h); }
    } }
    if (E.b.storm) { // a firestorm around you every 5 s
      E.stormT -= dt;
      if (E.stormT <= 0) { E.stormT = 5 / E.b.storm; E.storms.push({ x: d.x, y: d.y, t: 0 }); shake = Math.max(shake, .3);
        for (const h of heroes) if (h.state !== 'dead' && Math.hypot(h.x - d.x, h.y - d.y) < 120) { const dm = taken(h, 30 * dmgMul(), true); h.hp -= dm; endlessLeech(dm); h.burn = Math.max(h.burn, 2.5); h.fireSrc = 'dragon'; h.hurtFlash = .2; if (h.hp <= 0) killHero(h); } }
    }
    for (let i = E.storms.length - 1; i >= 0; i--) { E.storms[i].t += dt; if (E.storms[i].t > .6) E.storms.splice(i, 1); }
  }
  function drawEndlessFx(time) {
    const E = endless; if (!E) return;
    for (const m of E.mets) { // a red mark, then the meteor
      const k = Math.min(1, m.t / .55);
      ctx.strokeStyle = `rgba(255,90,40,${.4 + k * .5})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(m.x, m.y + 6, 62 - k * 10, 23 - k * 4, 0, 0, Math.PI * 2); ctx.stroke();
      if (m.t > .25) { const f = (m.t - .25) / .3, x = m.x + 120 * (1 - f), y = m.y - 260 * (1 - f);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, 'rgba(255,240,180,1)'); g.addColorStop(.5, 'rgba(255,120,40,.8)'); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,140,60,.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40, y - 80); ctx.stroke(); ctx.restore(); }
    }
    for (const s of E.storms) { const k = s.t / .6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${140 - k * 80},40,${1 - k})`; ctx.lineWidth = 10 * (1 - k) + 2; ctx.beginPath(); ctx.ellipse(s.x, s.y + 4, 120 * k + 10, 50 * k + 4, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    if (E.b.aura && !dragon.dead) { const d = dragon; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,120,40,${.25 + Math.sin(time * 6) * .1})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(d.x, d.y + 6, 60, 24, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  }
  function openEndlessPause() { // pause, and see everything this run has given you
    const E = endless; if (!E || E.picking || E.over) return;
    E.paused = true; resetJoy(); fireHeld = false;
    const b = E.b, d = dragon, pct = v => Math.round(v * 100) + '%';
    const rows = [['❤️ Vida', `${Math.ceil(d.hp)} / ${d.maxHp}`], ['⚔️ Daño extra', '+' + pct(b.dmg) + (b.fury ? ' (+60% con poca vida)' : '')], ['🐾 Velocidad', '+' + pct(b.spd)], ['🌬️ Duración del fuego', '+' + pct(b.fire)]];
    if (b.regen) rows.push(['🍃 Regeneración', b.regen.toFixed(1) + ' vida/s']);
    if (b.vamp) rows.push(['🧛 Robo de vida', pct(b.vamp)]);
    if (b.armor) rows.push(['⚙️ Daño recibido', '-' + pct(b.armor)]);
    if (b.phoenix) rows.push(['🪶 Plumas de fénix', b.phoenix]);
    if (b.slow) rows.push(['⏳ Enemigos más lentos y débiles', '-' + pct(b.slow)]);
    if (b.storm) rows.push(['🌋 Stamina', '+' + pct(.2 * b.storm)]);
    document.getElementById('epStats').innerHTML = `<b>♾️ Oleada ${E.wave}</b> · Récord ${Math.max(endlessBest, E.wave)}<br>` + rows.map(([k, v]) => `${k}: <b>${v}</b>`).join('<br>');
    const count = {}; for (const id of b.picks) count[id] = (count[id] || 0) + 1;
    const list = document.getElementById('epList'); list.innerHTML = '';
    const ids = Object.keys(count).sort((x, y) => BOOSTS.find(o => o.id === y).r - BOOSTS.find(o => o.id === x).r);
    if (!ids.length) list.innerHTML = '<div class="none">Aún no tienes mejoras. Vence al jefe de cada 3 oleadas para ganarlas.</div>';
    for (const id of ids) { const o = BOOSTS.find(o => o.id === id); const c = document.createElement('div'); c.className = 'ep-card r' + o.r; c.innerHTML = `<i>${E_RAR[o.r]}</i><b>${o.ico} ${o.name}${count[id] > 1 ? ' ×' + count[id] : ''}</b><br>${o.desc}`; list.appendChild(c); }
    if (PROFILE === 'test') { // the test game: add any boost, or clear them all
      const t = document.createElement('div'); t.className = 'desc'; t.style.cssText = 'color:#ffcf9a;margin:6px 0 8px;font:bold 14px system-ui;text-align:center'; t.textContent = '🛠️ Probar mejoras (modo Test)'; list.appendChild(t);
      const grid = document.createElement('div'); grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px';
      for (const o of BOOSTS) {
        const c = document.createElement('button'); c.className = 'ep-card r' + o.r; c.style.cssText = 'margin:0;padding:6px 8px;font-size:12px';
        c.innerHTML = `<b style="font-size:13px">${o.ico} ${o.name}</b>`;
        c.addEventListener('click', () => { o.f(E.b); if (!o.now) E.b.picks.push(o.id); endlessStats(); saveEndless(); openEndlessPause(); });
        grid.appendChild(c);
      }
      list.appendChild(grid);
      const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:6px;margin-bottom:10px';
      const mk = (txt, fn) => { const b = document.createElement('button'); b.className = 'ep-card r0'; b.style.cssText = 'margin:0;text-align:center;font-size:12px'; b.textContent = txt; b.addEventListener('click', fn); row.appendChild(b); };
      mk('🧹 Quitar todas', () => { E.b = freshBoosts(); endlessStats(); dragon.hp = Math.min(dragon.hp, dragon.maxHp); saveEndless(); openEndlessPause(); });
      mk('⏩ +3 oleadas', () => { E.wave += 3; saveEndless(); openEndlessPause(); });
      mk('❤️ Curar', () => { dragon.hp = dragon.maxHp; openEndlessPause(); });
      list.appendChild(row);
    }
    document.getElementById('endPause').hidden = false;
  }
  { const b = document.getElementById('endPauseBtn'); const go = e => { e.preventDefault(); openEndlessPause(); }; b.addEventListener('touchstart', go, { passive: false }); b.addEventListener('mousedown', go); }
  document.getElementById('epGo').addEventListener('click', () => { if (endless) endless.paused = false; document.getElementById('endPause').hidden = true; });
  { // leaving the endless mode takes two taps, and it remembers your wave
    const b = document.getElementById('endExit'); let armT = 0;
    const tap = e => {
      e.preventDefault(); if (!endless || trans) return;
      if (Date.now() - armT < 1800) { saveEndless(); say(`♾️ Guardado en la oleada ${endlessSave.wave}`, '#c8a0ff', true); b.classList.remove('arm'); b.textContent = '🚪 Salir'; travel('dungeon'); return; }
      armT = Date.now(); b.classList.add('arm'); b.textContent = '¿Salir? Toca otra vez';
      setTimeout(() => { if (Date.now() - armT >= 1750) { b.classList.remove('arm'); b.textContent = '🚪 Salir'; } }, 1850);
    };
    b.addEventListener('touchstart', tap, { passive: false }); b.addEventListener('mousedown', tap);
  }
