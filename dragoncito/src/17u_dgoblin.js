  // ===== The Goblin Warren (a mission of the guild): a cave hallway. You go in as a hero with a rank, a party of rank-F novices at your side; goblins come from the front and jump out of the walls; the chief is bigger and much faster =====
  const DG_COLS = 46, DG_ROWS = 9;
  const dgOn = () => mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp'; // the two dungeons of the guild share this code
  const dgCfg = () => mode === 'dhouse' ? DH_CFG : mode === 'dtunnel' ? DN_CFG : mode === 'dfrog' ? DF_CFG : mode === 'dforge' ? DFO_CFG : mode === 'dslime' ? DSL_CFG : mode === 'dmole' ? DMO_CFG : mode === 'dquest' ? DQ_CFG : mode === 'dexam' ? DX_CFG : mode === 'drescue' ? RS_CFG : mode === 'dcaravan' ? DC_CFG : mode === 'dcamp' ? DK_CFG : { amb: DG_AMB, events: DG_EVENTS, boss: 'boss', bossName: 'Gruk · Jefe de la madriguera', title: '⚔️ Madriguera de goblins · Misión rango F', mission: 'goblin', lvl: 1, k: 1, weapon: 'gruk', reward: 15, front: 'g', win: 'Gruk, el jefe de la madriguera, ha caído. Tu equipo celebra con vítores... y nadie sospecha del detective.' };
  const DG_AMB = [{ x: 10, s: 't' }, { x: 14, s: 'b' }, { x: 19, s: 't' }, { x: 19, s: 'b' }, { x: 25, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }]; // the pockets in the walls where goblins hide (x = first tile, 3 wide)
  const DG_EVENTS = [{ x: 5.5, k: 'front', n: 3 }, { x: 8.5, k: 'amb', a: [0] }, { x: 12, k: 'amb', a: [1] }, { x: 13.5, k: 'front', n: 2 }, { x: 17, k: 'amb', a: [2, 3] }, { x: 22, k: 'front', n: 3 }, { x: 23.5, k: 'amb', a: [4] }, { x: 27, k: 'amb', a: [5, 6] }, { x: 33.6, k: 'boss' }];
  const DG_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DG_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 35, 6, '.'); put(36, 1, 44, 7, '.');
    for (const a of DG_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    for (const [x, y] of [[8, 4], [16, 3], [22, 5], [27, 3], [32, 5], [13, 6], [6, 2], [31, 2], [20, 4], [39, 3], [41, 5]]) g[y][x] = 'o'; // (rocks: you see them but they do not block anybody, so nobody gets stuck)
    return g.map(r => r.join(''));
  })();
  function dgPaint(m) {
    const T = 32; dsCaveTiles(m);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 17, py + 24, 12, 4, 0, 0, 6.3); m.fill(); for (const [ox, oy, r, c] of [[10, 18, 8, '#5a5460'], [21, 20, 7, '#4a4650'], [15, 12, 7.5, '#6a6470']]) { m.fillStyle = c; m.strokeStyle = '#14101a'; m.lineWidth = 1.2; m.beginPath(); m.ellipse(px + ox, py + oy, r, r * .8, 0, 0, 6.3); m.fill(); m.stroke(); } }
    for (const a of DG_AMB) { m.fillStyle = 'rgba(0,0,0,.45)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); } // the dark of the pockets
    // the mouth of the cave, with a cold light from outside
    const g = m.createLinearGradient(0, 0, 4 * T, 0); g.addColorStop(0, 'rgba(150,190,255,.38)'); g.addColorStop(1, 'rgba(150,190,255,0)'); m.fillStyle = g; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // bones, scraps and a few glowing mushrooms along the hallway
    for (let i = 0; i < 26; i++) { const x = (2 + hash(i, 1) * 41) * T, y = (2.3 + hash(i, 2) * 4.4) * T; if (grid[Math.floor(y / T)][Math.floor(x / T)] !== 0) continue; if (i % 3 === 0) { m.strokeStyle = '#d8d0b8'; m.lineWidth = 2; m.lineCap = 'round'; m.beginPath(); m.moveTo(x - 4, y); m.lineTo(x + 4, y + 2); m.stroke(); m.beginPath(); m.moveTo(x - 2, y + 3); m.lineTo(x + 5, y - 2); m.stroke(); } else if (i % 3 === 1) { m.fillStyle = '#4a7a5a'; m.beginPath(); m.ellipse(x, y, 3, 2, 0, 0, 6.3); m.fill(); m.fillStyle = '#7affb8'; m.fillRect(x - 1, y - 3, 2, 3); m.fillStyle = '#9affd0'; m.beginPath(); m.arc(x, y - 3.4, 2.4, Math.PI, 0); m.fill(); } else { m.fillStyle = '#3a3040'; m.beginPath(); m.ellipse(x, y, 4, 2.4, 0, 0, 6.3); m.fill(); } }
    // the chief's seat in the chamber: a rough throne of rocks and skulls, and a rug of furs
    m.fillStyle = '#4a2a1a'; m.beginPath(); m.ellipse(41.5 * T, 4 * T, 70, 50, 0, 0, 6.3); m.fill(); m.fillStyle = '#6a4228'; m.beginPath(); m.ellipse(41.5 * T, 4 * T, 56, 38, 0, 0, 6.3); m.fill();
    m.fillStyle = '#3a3440'; m.strokeStyle = '#14101a'; m.lineWidth = 2; m.beginPath(); m.moveTo(43.4 * T, 3 * T); m.lineTo(43.6 * T, 2 * T); m.lineTo(44.4 * T, 1.7 * T); m.lineTo(44.7 * T, 4.6 * T); m.lineTo(43.4 * T, 4.8 * T); m.closePath(); m.fill(); m.stroke();
    for (const [x, y] of [[43.6, 1.9], [44.2, 2.5], [43.9, 3.3]]) { m.fillStyle = '#e8e0cc'; m.beginPath(); m.arc(x * T, y * T, 5, 0, 6.3); m.fill(); m.fillStyle = '#1a1210'; m.fillRect(x * T - 3, y * T - 1.5, 2, 2.4); m.fillRect(x * T + 1, y * T - 1.5, 2, 2.4); }
  }
  // ---------- your party: other rank-F novices ----------
  const DG_PARTY = [['Lía', '#b84a6a', '#3a2a4a', '#2a1a10'], ['Bruno', '#4a7ab8', '#3a3a2a', '#6a3a1a'], ['Tomás', '#6aa84a', '#4a3a2a', '#c8a050']];
  const DG_LINES_FIGHT = ['¡Cuidado, detective!', '¡Detrás de ustedes!', '¡Yo los distraigo!', '¡Son muchos!', '¡Por el gremio!', '¡Aguantad, ya casi!'], DG_LINES_CALM = ['Qué silencio...', 'Menudo día, ¿eh?', '¿A alguien le suena el estómago? A mí sí.', 'Creo que nos está yendo bien.', 'Se me ha metido una piedrecita en la bota.', 'Me gusta este equipo.', 'Respirad hondo, que vamos bien.', 'Qué ganas de llegar y sentarme un rato.'];
  const dgLine = a => { // what a member says depends on what is going on around him: fighting lines only with enemies close, calm lines otherwise
    const G = city.gb, near = heroes.some(h => h.dgg && h.state !== 'dead' && !h.hide && Math.hypot(h.x - a.x, h.y - a.y) < 190); let pool = near ? DG_LINES_FIGHT.slice() : DG_LINES_CALM.slice();
    if (near && dragon.firing) pool.push('Qué técnica de fuego tan rara...'); if (!near && (mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole') && G.ev >= dgCfg().events.length - 2) pool.push('Sigamos, el jefe está al fondo.');
    return pool[Math.floor(Math.random() * pool.length)];
  };
  const DG_BOSSES = ['boss', 'zb', 'sn', 'kg', 'fx', 'cv', 'vt', 'wl', 'ks', 'mb']; // the final bosses of the dungeons
  const DG_K = { g: { hp: 3, dmg: 1, sp: 42, r: 7, sc: .95 }, boss: { hp: 22, dmg: 1.2, sp: 62, r: 11, sc: 1.55 } };
  function dgPartyList() { // your guild (recruited in the tavern) or, without members, three novices the guild lends you
    const L = DS.guild.map(g => { const pt = DT_PATRONS.find(x => x.id === g.id); return pt ? { ...pt, lv: Math.max(1, g.lv | 0 || 1), party: true, tl: dtTrustLv(g.tr || 0) } : null; }).filter(Boolean);
    return L.length ? L : DG_PARTY.map(([name, shirt, pants, hair]) => ({ name, shirt, pants, hair, role: 'balanced', lv: 1, party: false }));
  }
  let DG_K0 = null;
  function dgScaleK() { // every dungeon is made for a team of three of a given level: the base stats of the enemies (those of a level 1 team) are scaled to it, with a difficulty factor for each place
    const cfg = dgCfg(); if (!DG_K0) { DG_K0 = {}; for (const k in DG_K) DG_K0[k] = { ...DG_K[k] }; }
    const L = cfg.lvl, S = dtAllyStats('balanced', L || 1, null), S1 = dtAllyStats('balanced', 1, null), kk = Math.sqrt(cfg.k || 1), fd = L ? S.dmg / S1.dmg * kk : 1, fh = L ? S.maxHp / S1.maxHp * kk : 1; // (the difficulty factor is shared between their life and their damage)
    for (const k in DG_K0) { const b = DG_K0[k], K = DG_K[k]; if (k === 'lg' || k === 'rk') { K.hp = b.hp; K.dmg = b.dmg; continue; } K.hp = Math.max(1, Math.round(b.hp * fd)); K.dmg = +(b.dmg * fh).toFixed(2); }
    return { fd, fh };
  }
  function dgEnter() { // the base dragon, in disguise, with a hero's rank
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(true); dragon.dead = false; fuel = 1;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = 2.6 * 32; dragon.y = 4.5 * 32; dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 1; dragon.dirY = 0;
    const dsc = dgScaleK(), PL = dgPartyList(), PS = dtPartyStats(PL);
    city.gb = { dsc, xp: {}, t: 0, ev: 0, boss: null, win: false, rankT: 0, cfg: dgCfg(), proj: [], amb: dgCfg().amb.map((a, i) => ({ ...a, i, st: 'closed', t: 0, gobs: 0 })), pend: [], gk: 0, al: PL.map((m, i) => { const st = PS.members[i]; return { fem: m.fem, hs: m.hs, skirt: m.skirt, pid: m.id, rk: DT_RANKS_M[dtRankIdx(m.lv)], sks: new Set(dtSkillsFor(m, m.lv).map(x => x.k)), combo: 0, comboT: 0, bast: 0, used: false, hl: m.healer ? { ...m.healer, amt: st.heal } : null, sk: m.skill ? m.skill.k : '', hcd: 2 + Math.random() * 2, sk2: 0, buff: 0, taunt: 0, role2: m.role, hc: 0, hit2: 0, haste: 0, cdm: st.cdm, regen: st.regen, dodge: st.dodge, name: m.name, shirt: m.shirt, pants: m.pants, hair: m.hair, role: m.role, lv: m.lv, party: m.party, dmg: st.dmg, spd: st.sp, pers: m.role === 'healer' ? 'healer' : ['scout', 'guard', 'flank'][i % 3], x: (1.2 + i * .3) * 32, y: (3.3 + i * 1.1) * 32, hp: st.maxHp, maxHp: st.maxHp, face: 1, ws: 'walk', wt: 0, t: i * 1.7, cd: 1, sw: 0, hf: 0, say: null, scd: 6 + i * 3, dead: false, lane: 0, laneT: 2 + i * 2 }; }), s2: 0 };
    city.gb.dsk = new Set(dtSkillsOf('balanced', DS.dl || 1).map(x => x.k)); if (city.gb.dsk.has('discipline')) for (const a of city.gb.al) a.dmg = +(a.dmg * 1.1).toFixed(1); // (your own skills: Disciplina makes your team hit 10% harder)
    if (DS.meal) { DS.meal = false; dsSave(); for (const o of [dragon].concat(city.gb.al)) { o.maxHp = +(o.maxHp * DSH_MEAL_HP).toFixed(1); o.hp = o.maxHp; } setTimeout(() => say('🍲 El estofado de campaña da a todo el grupo +25% de vida', '#ffe0a0', true), 2200); } // (the meal of the shop: the whole group, once)
    cine = { t: 0, x: 6 * 32, y: 4.5 * 32, len: 3.4 };
    setTimeout(() => say(dgCfg().title, '#9ad0ff', true), 600);
  }
  const dgClampY = (y, d) => { if (mode === 'drescue' && d.x > 61 * 32 && d.x < 67 * 32 && d.y < (RS_UP + 3) * 32) return y; const o = mode === 'drescue' ? RS_UP * 32 : 0; return Math.max(2.4 * 32 + o, Math.min(6.4 * 32 + o, y)); }; // (where the allies may walk, up and down: the rows of the road; in the rescue the map has more rows above, and the tower stairs have no limit)
  const dgAlive = () => city.gb.al.filter(a => !a.dead);
  function dgHurtAlly(a, dmg, src) {
    if (a.dodge && Math.random() < a.dodge) { floatTxt(a.x, a.y - 22, 'esquiva'); return; }
    if (a.sks.has('bastion') && a.bast <= 0) { a.bast = 6; floatTxt(a.x, a.y - 22, '¡bastión!'); return; }
    if (city.gb.drT > 0) dmg *= .5; if (a.sk === 'brace') dmg *= .9;
    a.hit2++; if (a.sk === 'guard' && a.hit2 % 3 === 0) { dmg *= .4; floatTxt(a.x, a.y - 22, 'guardia'); }
    if (a.sks.has('tough')) dmg *= .85; if (a.sks.has('wall') && a.hp < a.maxHp * .5) dmg *= .7;
    if (a.sk === 'counter' && a.sk2 <= 0 && src && src.state !== 'dead' && Math.random() < .25) { a.sk2 = 3; floatTxt(a.x, a.y - 22, '¡contra!'); dgDamageGob(src, a.dmg); }
    a.hp -= dmg; a.hf = .25; if (a.hp > 0 && !a.say && Math.random() < .35) a.say = { txt: ['¡Ay!', '¡Me dio!', '¡Uf!'][Math.floor(Math.random() * 3)], t: 0, life: 1.3 };
    if (a.hp > 0 && a.sks.has('second') && !a.used && a.hp < a.maxHp * .25) { a.used = true; a.hp = Math.min(a.maxHp, a.hp + a.maxHp * .4); floatTxt(a.x, a.y - 22, '¡segundo aire!'); burst(a.x, a.y - 6, 10, [120, 255, 160]); }
    if (a.hp <= 0 && !a.dead) {
      const hh = city.gb.al.find(o => o !== a && !o.dead && o.sks.has('revive') && !o.used && Math.hypot(o.x - a.x, o.y - a.y) < 170);
      if (hh) { hh.used = true; a.hp = Math.max(1, Math.round(a.maxHp * .3)); floatTxt(a.x, a.y - 24, '¡Último aliento!'); burst(a.x, a.y - 6, 18, [160, 255, 200]); dsSnd('chirp'); return; }
      a.dead = true; a.ws = 'down'; burst(a.x, a.y - 6, 12, [255, 200, 200]); dgCheckWipe();
    }
  }
  function dgDragonFell() {
    const d = dragon, G = city.gb; d.hp = 0; d.dead = true; d.hidden = true; d.firing = false; G.dragonDown = true; shake = .5; burst(d.x, d.y - 6, 18, [255, 120, 120]); dsSnd('bonk');
    say('💀 ¡Caíste! Tu equipo sigue peleando', '#ff9a8a', true);
  }
  function dgTeamLost() {
    const G = city && city.gb; if (!G || G.lost || G.win) return; G.lost = true; fireHeld = false; resetJoy();
    if (G.cfg.exam) { G.examLost = true; setTimeout(() => { if (mode !== 'dexam') return; G.panel = true; dragon.dead = false; dragon.hp = dragon.maxHp; dgWinOpen(); }, 1100); return; } // (in the exam you pass even if you lose)
    setTimeout(() => { if (mode === 'dstown' || !dgOn()) return; shopOpen = true; dvTav.innerHTML = '<div class="dtBox"><h3>💀 Misión fallida</h3><div class="sub">Todo el equipo ha caído</div><div class="clerk"><i>🧑‍⚕️</i><p>' + (G.cart ? 'La carreta no ha llegado a su destino.' : '') + ' Unos vecinos os recogen del camino y os llevan de vuelta al pueblo. La misión sigue aceptada: podéis volver a intentarlo.</p></div><button class="btn" id="dgLostGo">Volver al pueblo</button></div>'; dvTav.style.display = 'flex'; dvTav.querySelector('#dgLostGo').addEventListener('click', () => { dvTav.style.display = 'none'; shopOpen = false; dragon.dead = false; dragon.hp = dragon.maxHp; travel('dstown'); }); }, 1100);
  }
  function dgCheckWipe() { // the mission is lost only when you and everyone in the team are down
    const G = city && city.gb; if (!G || state === 'lost' || G.win) return;
    if (dragon.dead && !G.al.some(a => !a.dead && !a.hl)) dgTeamLost(); // (a healer left alone cannot fight: it counts as lost)
  }
  function dgDamageGob(h, amt) { const d = taken(h, amt, false); h.hp -= d; h.hurtFlash = .2; if (d > 0) h.kb = .12; if (h.hp <= 0 && h.state !== 'dead') killHero(h); }
  const dgXp = (pid, v) => { if (pid && city.gb) city.gb.xp[pid] = (city.gb.xp[pid] || 0) + v; };
  function dgAllyStrike(a, tg) { // one blow, with the skill of whoever throws it
    let dmg = a.dmg * dgTeamMul(), tag = ''; a.hc++; if (a.buff > 0) dmg *= 1.2; if (a.fb > 0) dmg *= 2;
    if (a.sks.has('edge')) dmg *= 1.15;
    if (a.sks.has('frenzy')) { a.combo = Math.min(4, a.combo + 1); a.comboT = 3; dmg *= 1 + .1 * (a.combo - 1); }
    if (a.sks.has('exec') && tg.hp < tg.maxHp * .3) dmg *= 1.5;
    if (city.gb.al.some(o => o !== a && !o.dead && o.sks.has('discipline') && Math.hypot(o.x - a.x, o.y - a.y) < 130)) dmg *= 1.1;
    if (a.sk === 'burst' && a.hc % 3 === 0) { dmg *= 2; tag = '¡doble!'; }
    else if (a.sk === 'pierce' && a.hc % 4 === 0) { dmg *= 1.6; tag = '¡estocada!'; }
    else if (a.sk === 'rage' && a.hp < a.maxHp * .5) { dmg *= 1.3; tag = '¡furia!'; }
    else if (a.sk === 'luck' && Math.random() < .12) { dmg *= 2; tag = '¡suerte!'; }
    if (tag) floatTxt(a.x, a.y - 24, tag);
    dgDamageGob(tg, dmg); if (tg.state === 'dead') dgXp(a.pid, 1.5);
    if (tg.state === 'dead') { if (a.sk === 'heal' && a.sk2 <= 0) { a.sk2 = 6; const w = city.gb.al.filter(o => !o.dead && o.hp < o.maxHp).sort((p, q) => p.hp / p.maxHp - q.hp / q.maxHp)[0]; if (w) { w.hp = Math.min(w.maxHp, w.hp + 1); floatTxt(w.x, w.y - 22, '+1 ❤'); } } if (a.sk === 'haste' && a.sk2 <= 0) { a.haste = 2; a.sk2 = 6; } }
  }
  function dgHealTarget(a) { // the one who has the least life (in proportion), you included
    let best = null, br = 2; for (const o of city.gb.al) if (!o.dead && o !== a && o.hp < o.maxHp) { const q = o.hp / o.maxHp; if (q < br) { br = q; best = { x: o.x, y: o.y, q, ref: o, drag: false }; } }
    const d = dragon, dq = d.hp / d.maxHp; if (!d.dead && dq < a.hl.dragon && dq < br) best = { x: d.x, y: d.y, q: dq, ref: d, drag: true };
    return best;
  }
  function dgUpdateAllies(dt) { // each ally acts on his own (scouts ahead, guards behind, flanks along the walls, takes fights) but never loses you: out of your view he runs to catch up
    const G = city.gb, d = dragon, gobs = heroes.filter(h => h.dgg && h.state !== 'dead' && !h.hide && !h.intro && !h.untouchable), V = view, Lx = V ? V.x + 22 : d.x - 150, Rx = V ? V.x + V.w - 22 : d.x + 150;
    G.al.forEach((a, i) => {
      a.t += dt; if (a.hf > 0) a.hf -= dt; if (a.say) { a.say.t += dt; if (a.say.t > a.say.life) a.say = null; } if (a.dead) return;
      a.scd -= dt; if (a.scd <= 0 && !a.say) { a.scd = 9 + Math.random() * 8; a.say = { txt: dgLine(a), t: 0, life: 2.4 }; }
      if (dsAllyActives(a, dt, gobs)) return; // (a lunge or the dragon form take over for a moment)
      if (a.sk2 > 0) a.sk2 -= dt; if (a.buff > 0) a.buff -= dt; if (a.taunt > 0) a.taunt -= dt; if (a.bast > 0) a.bast -= dt; if (a.comboT > 0) { a.comboT -= dt; if (a.comboT <= 0) a.combo = 0; }
      if (a.sk === 'taunt' && a.sk2 <= 0 && gobs.some(h => Math.hypot(h.x - a.x, h.y - a.y) < 140)) { a.taunt = 3; a.sk2 = 8; floatTxt(a.x, a.y - 24, '¡Aquí!'); dsSnd('warn'); }
      if (a.hl) { a.hcd -= dt; if (a.hcd <= 0) { // the healer: a small heal that grows with his level, always for whoever has the least life
        const T = dgHealTarget(a), fmt = v => '+' + (+v.toFixed(1)) + ' ❤';
        if (T && Math.hypot(T.x - a.x, T.y - a.y) < 95) { const amt = a.hl.amt * (a.sks.has('aura') && T.q < .4 ? 1.5 : 1), w = T.ref; w.hp = Math.min(w.maxHp, w.hp + amt); floatTxt(w.x, w.y - 22, fmt(amt)); burst(w.x, w.y - 6, T.drag ? 8 : 6, [120, 255, 160]); dsSnd('chirp'); a.hcd = a.hl.rate / (a.spd || 1); dsFx(a, a.sks.has('splash') ? 'Cura en cadena' : 'Cura', .9); dgXp(a.pid, .3);
          if (a.sks.has('splash')) { const w2 = G.al.find(o => o !== w && o !== a && !o.dead && o.hp < o.maxHp && Math.hypot(o.x - w.x, o.y - w.y) < 100); if (w2) { w2.hp = Math.min(w2.maxHp, w2.hp + amt * .5); floatTxt(w2.x, w2.y - 22, fmt(amt * .5)); burst(w2.x, w2.y - 6, 4, [120, 255, 160]); } } } else if (a.sks.has('selfheal') && a.hp < a.maxHp) { a.hp = Math.min(a.maxHp, a.hp + a.hl.amt); floatTxt(a.x, a.y - 22, '+' + (+a.hl.amt.toFixed(1)) + ' ❤'); burst(a.x, a.y - 6, 5, [120, 255, 160]); a.hcd = a.hl.rate / (a.spd || 1); } else a.hcd = .35; } }
      if (a.sk === 'bless' && a.sk2 <= 0 && gobs.length && gobs.some(h => Math.hypot(h.x - a.x, h.y - a.y) < 200)) { a.sk2 = 10; for (const o of G.al) if (!o.dead && Math.hypot(o.x - a.x, o.y - a.y) < 140) o.buff = 4; floatTxt(a.x, a.y - 24, '¡Bendición!'); dsSnd('chirp'); }
      if (a.sk === 'potion' && a.sk2 <= 0) { const w = G.al.find(o => !o.dead && o.hp / o.maxHp < .35 && Math.hypot(o.x - a.x, o.y - a.y) < 140); if (w) { a.sk2 = 12; const pa = Math.round(a.hl.amt * 2 * 10) / 10; w.hp = Math.min(w.maxHp, w.hp + pa); floatTxt(w.x, w.y - 22, '+' + pa + ' ❤'); burst(w.x, w.y - 6, 10, [120, 255, 160]); dsSnd('chirp'); } }
      a.cd -= dt; a.laneT -= dt; if (a.haste > 0) a.haste -= dt; if (a.regen) a.hp = Math.min(a.maxHp, a.hp + a.regen * dt); if (a.laneT <= 0) { a.laneT = 5 + Math.random() * 5; a.lane = Math.floor(Math.random() * 3) - 1; }
      if (a.ws === 'swing') { a.wt += dt; a.sw = -1.1 + 2.2 * Math.min(1, a.wt / .16); if (!a.hit && a.wt > .08) { a.hit = true; if (a.tg && a.tg.state !== 'dead' && Math.hypot(a.tg.x - a.x, a.tg.y - a.y) < 28) dgAllyStrike(a, a.tg); } if (a.wt > .3) { a.ws = 'walk'; a.sw = 0; a.cd = (DT_ATK_MIN + Math.random() * DT_ATK_RND) / ((a.spd || 1) * (a.hasteC > 0 ? 2 : 1)) * (a.cdm || 1); } return; }
      const dd = Math.hypot(d.x - a.x, d.y - a.y), out = a.x < Lx || a.x > Rx || Math.abs(a.y - d.y) > 150 || dd > 170;
      if (out) a.catchup = true; else if (a.catchup && dd < 80 && a.x > Lx + 30 && a.x < Rx - 30) a.catchup = false;
      let mx = 0, my = 0, sp = 58 * (a.haste > 0 ? 1.4 : 1); const faceTo = dx => { if (Math.abs(dx) > 8) a.face = dx < 0 ? -1 : 1; }, go = (tx, ty, start, stop) => { const dx = tx - a.x, dy = ty - a.y, L = Math.hypot(dx, dy) || 1; if (L > (a.mv ? stop : start)) { a.mv = true; mx = dx / L; my = dy / L; faceTo(dx); return true; } a.mv = false; return false; };
      if (a.catchup) { go(d.x, d.y, 0, 0); sp = 150; if (a.cd <= 0 && gobs.some(h => Math.hypot(h.x - a.x, h.y - a.y) < 18)) a.catchup = false; } // (an enemy on top of him: he fights back first)
      else if (a.hl) { const T = dgHealTarget(a); if (T) { faceTo(T.x - a.x); go(T.x, T.y, 82, 56); sp = 82; } else { go(Math.max(Lx + 28, Math.min(Rx - 28, d.x - 26)), dgClampY(d.y + a.lane * 40, d), 30, 12); sp = 62; } }
      else { let tg = null, bd = 190; for (const h of gobs) { if (h.x < Lx - 8 || h.x > Rx + 8) continue; const dist2 = Math.hypot(h.x - a.x, h.y - a.y); if (dist2 < bd) { bd = dist2; tg = h; } }
        if (tg) { const dx = tg.x - a.x, dy = tg.y - a.y, L = Math.hypot(dx, dy) || 1; faceTo(dx); if (L < 22 && a.cd <= 0) { a.ws = 'swing'; a.wt = 0; a.hit = false; a.tg = tg; a.vx = a.vy = 0; dsSnd('swish'); return; } if (L > 20) { mx = dx / L; my = dy / L; } sp = 76 * (a.haste > 0 ? 1.4 : 1); }
        else { const ax = Math.max(Lx + 28, Math.min(Rx - 28, d.x + (a.pers === 'scout' ? 44 + Math.sin(a.t * .25) * 14 : a.pers === 'guard' ? -16 + Math.sin(a.t * .2) * 10 : 6 + Math.sin(a.t * .3) * 28))), ay = dgClampY(d.y + a.lane * 52, d); if (go(ax, ay, 30, 12)) sp = Math.min(104, 46 + Math.hypot(ax - a.x, ay - a.y) * .7); else if (Math.sin(a.t * .8 + i * 2) > .6) a.face = d.x < a.x ? -1 : 1; } }
      if (a.side > 0) { a.side -= dt; my += a.sd * 1.4; } // (stuck behind a rock: he goes around it)
      a.vx = (a.vx || 0) + (mx * sp - (a.vx || 0)) * Math.min(1, dt * 7); a.vy = (a.vy || 0) + (my * sp - (a.vy || 0)) * Math.min(1, dt * 7);
      const px0 = a.x, py0 = a.y; dsMove(a, a.vx * dt, a.vy * dt); a.walk = Math.hypot(a.vx, a.vy) > 10;
      const spd0 = Math.hypot(a.vx, a.vy); if (spd0 > 25 && Math.hypot(a.x - px0, a.y - py0) < spd0 * dt * .3) { a.stk = (a.stk || 0) + dt; if (a.stk > .35) { a.stk = 0; a.side = .7; a.sd = Math.random() < .5 ? -1 : 1; } } else a.stk = 0;
    });
  }
  function dgDrawAlly(a) {
    const x = a.x, y = a.y; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 7, 2.6, 0, 0, 6.3); ctx.fill(); ctx.restore();
    const ev = a.party && !a.dead ? evoStage(a.pid, a.lv) : 0; if (ev) { ctx.save(); if (a.hf > 0 && Math.floor(a.t * 30) % 2) ctx.globalAlpha = .7; evoDraw(a.pid, ev, x, y, 1.1, a.face, a.t * 1.4, a.walk, a.ws === 'swing' ? a.wt : -1, false); ctx.restore(); } else {
    ctx.save(); ctx.globalAlpha = a.dead ? .55 : 1; if (a.fem && !a.dead) dsFemBack(x, y, 1.1, a.face, a); drawGuy(x, y, 1.1, { face: a.face, walk: a.walk && !a.dead, t: a.t * 1.4, shirt: a.shirt, pants: a.pants, hair: a.hair, sword: a.role2 !== 'healer', real: 0, swingAng: .2 + (a.sw || 0), lying: a.dead, flash: a.hf > 0 }); if (a.role2 === 'healer' && !a.dead) dsStaff(x, y, 1.1, a.face, a.t); if (a.fem && !a.dead) dsFemFront(x, y, 1.1, a.face, a); ctx.restore(); }
    if (a.dead) return;
    ctx.save(); ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.fillStyle = 'rgba(235,235,235,.58)'; ctx.strokeText(a.rk || 'F', x, y - 24 - ev * 4); ctx.fillText(a.rk || 'F', x, y - 24 - ev * 4); if (a.party) { ctx.font = 'bold 7px system-ui'; ctx.fillStyle = 'rgba(200,235,255,.7)'; ctx.strokeText('Nv ' + a.lv, x, y - 31 - ev * 4); ctx.fillText('Nv ' + a.lv, x, y - 31 - ev * 4); } ctx.restore();
    if (a.hp < a.maxHp) { const bw = 20; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 19 - ev * 4, bw, 3); ctx.fillStyle = '#6aff8a'; ctx.fillRect(x - bw / 2, y - 19 - ev * 4, bw * Math.max(0, a.hp / a.maxHp), 3); }
    if (a.say) dsBubble(x, y - 28 - ev * 4, a.say.txt);
  }
  // ---------- the goblins ----------
  function dgSpawn(kind, x, y, hide) {
    const K = DG_K[kind]; spawnHero('knight', x, y); const h = heroes[heroes.length - 1];
    Object.assign(h, { dgg: kind, noLoot: true, mini: true, title: ' ', r: K.r, speed: 0, dmg: 0, maxHp: K.hp, hp: K.hp, face: -1, ws: hide ? 'hide' : 'walk', wt: 0, t: Math.random() * 5, cdA: .7 + Math.random() * .8, hide: !!hide, ai: dgGobAI, drawFn: dgGobDraw, onKill: dgGobKill, takenFn: (hh, a) => (hh.hide || hh.roll > 0 || hh.dying || hh.intro || hh.untouchable ? 0 : a), sw: 0 });
    if (kind === 'sk') dhVariant(h);
    if (hide) h.untouchable = true; return h;
  }
  function dgTarget(h) { const G = city.gb; for (const a of G.al) if (!a.dead && a.taunt > 0 && Math.hypot(a.x - h.x, a.y - h.y) < 140) return a;
    if (G.cart && G.cart.hp > 0 && (DG_K[h.dgg] || {}).sp > 0) { if (h.cb === undefined) h.cb = Math.random() < .55; if (h.cb && Math.hypot(G.cart.x - h.x, G.cart.y - h.y) < 200) return G.cart; } let t = null, bd = 1e9; if (!dragon.dead) { t = dragon; bd = Math.hypot(dragon.x - h.x, dragon.y - h.y) * .9; } for (const a of G.al) if (!a.dead) { const dd = Math.hypot(a.x - h.x, a.y - h.y); if (dd < bd) { bd = dd; t = a; } } const P = G.rs && G.rs.pr; if (P && P.free && !P.inside && P.hp > 0 && Math.hypot(P.x - h.x, P.y - h.y) < bd) t = P; return t; }
  function dgHit(t, dmg, h) { if (t === dragon) { if (dragon.inv <= 0 && !dragon.fly) { hurtDragon({ x: h.x, y: h.y, dmg }); dsSnd('bonk'); burst(dragon.x, dragon.y - 6, 7, [255, 245, 210]); } } else if (t.isPrincess) rsPrHurt(t, dmg); else if (t.isCart) dcCartHurt(dmg / ((city.gb.dsc && city.gb.dsc.fh) || 1) * .75); else { dgHurtAlly(t, dmg, h); dsSnd('bonk'); } }
  function dgGobAI(h, dt) {
    const G = city.gb; h.t += dt; h.cdA -= dt; if (h.kb > 0) h.kb -= dt;
    if (h.dying) { dgBossDying(h, dt); return; }
    if (h.ws === 'hide') return;
    if (h.ws === 'emerge') { h.wt += dt; const k = Math.min(1, h.wt / .5); h.x = h.ex0 + (h.ex1 - h.ex0) * k; h.y = h.ey0 + (h.ey1 - h.ey0) * k - Math.sin(k * Math.PI) * 14; if (k >= 1) { h.ws = 'walk'; h.wt = 0; h.hide = false; h.untouchable = false; burst(h.x, h.y, 8, [150, 140, 130]); } return; }
    if (h.ws === 'rise') { h.wt += dt; if (h.wt > .9) { h.ws = 'walk'; h.wt = 0; h.hide = false; h.untouchable = false; burst(h.x, h.y, 8, [200, 190, 170]); } return; }
    if (h.dgg === 'boss') { dgBossAI(h, dt); return; }
    if (h.dgg === 'zb') { dzBossAI(h, dt); return; }
    if (h.dgg === 'sn') { dnBossAI(h, dt); return; }
    if (h.dgg === 'kg') { dfBossAI(h, dt); return; }
    if (h.dgg === 'fx') { dfoBossAI(h, dt); return; }
    if (h.dgg === 'ks') { dslBossAI(h, dt); return; }
    if (h.dgg === 'mb') { dmoBossAI(h, dt); return; }
    if (h.dgg === 'cv' || h.dgg === 'vt' || h.dgg === 'wl') { dqBossAI(h, dt); return; }
    if (h.dgg === 'lg' || h.dgg === 'rk' || h.still) return; // (barricades and boulders: they just wait on the road)
    const t = dgTarget(h); if (!t) return; const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; h.face = dx < 0 ? -1 : 1; h.wt += dt;
    switch (h.ws) {
      case 'walk': { const sway = Math.sin(h.t * 2 + h.cdA) * .3; let sx = 0, sy = 0; for (const o of heroes) if (o !== h && o.dgg && o.state !== 'dead') { const ox = h.x - o.x, oy = h.y - o.y, od = Math.hypot(ox, oy); if (od > 0 && od < 13) { sx += ox / od; sy += oy / od; } }
        dsMove(h, ((ux * Math.cos(sway) - uy * Math.sin(sway)) * (DG_K[h.dgg] || DG_K.g).sp * (h.vsp || 1) + sx * 26) * dt, ((uy * Math.cos(sway) + ux * Math.sin(sway)) * (DG_K[h.dgg] || DG_K.g).sp * (h.vsp || 1) + sy * 26) * dt); h.walk = true;
        if (dist < 20 && h.cdA <= 0) { h.ws = 'wind'; h.wt = 0; h.hit = false; } break; }
      case 'wind': h.sw = -1.2 * Math.min(1, h.wt / .32); if (h.wt > .38) { h.ws = 'swing'; h.wt = 0; dsSnd('swish'); } break;
      case 'swing': h.sw = -1.2 + 2.4 * Math.min(1, h.wt / .14); if (!h.hit && h.wt > .07) { h.hit = true; if (Math.hypot(t.x - h.x, t.y - 4 - h.y) < 26) dgHit(t, (DG_K[h.dgg] || DG_K.g).dmg, h); } if (h.wt > .26) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdA = (1.1 + Math.random() * .7) * (h.vcd || 1); } break;
    }
  }
  function dgBossAI(h, dt) { // the chief: quick, he circles, dashes, leaps and rolls out of the way
    const G = city.gb, t = dgTarget(h), K = DG_K.boss; h.wt += dt; h.cdD = (h.cdD || 2) - dt; h.cdL = (h.cdL || 6) - dt; h.cdR = (h.cdR || 1) - dt; if (h.roll > 0) h.roll -= dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (!t) return; const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws !== 'dash' && h.ws !== 'leap') h.face = dx < 0 ? -1 : 1;
    switch (h.ws) {
      case 'intro': h.walk = false; h.sw = Math.sin(h.t * 14) * .3; if (h.wt > 1.8) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } break;
      case 'walk': { const orb = Math.sin(h.t * 1.6) * 1.1, sp = K.sp * rage, want = dist > 44 ? 1 : dist < 28 ? -.5 : 0; const ox = -uy * orb, oy = ux * orb; dsMove(h, (ux * want * sp + ox * sp * .7) * dt, (uy * want * sp + oy * sp * .7) * dt); h.walk = true;
        if (h.cdA <= 0 && dist < 26) { h.ws = 'wind'; h.wt = 0; h.hit = false; }
        else if (h.cdD <= 0 && dist > 50 && dist < 190) { h.ws = 'dashW'; h.wt = 0; h.da = Math.atan2(uy, ux); dsSnd('warn'); }
        else if (h.cdL <= 0 && dist > 70) { h.ws = 'leap'; h.wt = 0; h.lx0 = h.x; h.ly0 = h.y; h.lx1 = Math.max(37 * 32, Math.min(44 * 32, t.x + ux * 20)); h.ly1 = Math.max(2 * 32, Math.min(6.6 * 32, t.y)); dsSnd('swish'); }
        else if (h.cdR <= 0 && dragon.firing && dist < 110 && Math.random() < dt * 3) { h.ws = 'roll'; h.wt = 0; h.roll = .34; const s = Math.random() < .5 ? -1 : 1; h.ra = Math.atan2(uy, ux) + s * Math.PI / 2; dsSnd('swish'); }
        break; }
      case 'wind': h.sw = -1.2 * Math.min(1, h.wt / .22); if (h.wt > .26) { h.ws = 'swing'; h.wt = 0; dsSnd('swish'); } break;
      case 'swing': h.sw = -1.2 + 2.4 * Math.min(1, h.wt / .12); if (!h.hit && h.wt > .06) { h.hit = true; if (Math.hypot(t.x - h.x, t.y - 4 - h.y) < 32) dgHit(t, K.dmg, h); } if (h.wt > .22) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdA = .7 / rage; } break;
      case 'dashW': h.sw = -.8; if (h.wt > .42 / rage) { h.ws = 'dash'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'dash': dsMove(h, Math.cos(h.da) * 330 * dt, Math.sin(h.da) * 330 * dt); h.sw = 1.2; if (!h.hit && Math.hypot(t.x - h.x, t.y - 4 - h.y) < 24) { h.hit = true; dgHit(t, K.dmg, h); } if (h.wt > .26) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdD = 2.3 / rage + Math.random() * 1.2; h.cdA = .2; } break;
      case 'leap': { const k = Math.min(1, h.wt / .62); h.x = h.lx0 + (h.lx1 - h.lx0) * k; h.y = h.ly0 + (h.ly1 - h.ly0) * k - Math.sin(k * Math.PI) * 26; if (k >= 1) { h.y = h.ly1; h.ws = 'walk'; h.wt = 0; h.cdL = 5.5 / rage + Math.random() * 2.5; h.cdA = .3; shake = Math.max(shake, .5); burst(h.x, h.y, 14, [150, 140, 130]); dsSnd('bonk'); if (Math.hypot(dragon.x - h.x, dragon.y - h.y) < 36) dgHit(dragon, 1, h); for (const a of G.al) if (!a.dead && Math.hypot(a.x - h.x, a.y - h.y) < 36) dgHit(a, 1, h); } break; }
      case 'roll': dsMove(h, Math.cos(h.ra) * 210 * dt, Math.sin(h.ra) * 210 * dt); if (h.wt > .34) { h.ws = 'walk'; h.wt = 0; h.cdR = 1.6; h.cdA = Math.min(h.cdA, .3); } break;
    }
  }
  function dgGobKill(h) {
    if (DG_BOSSES.includes(h.dgg) && !h.dying) { h.dying = true; h.lt = 0; h.ws = 'die'; h.hp = 1; h.untouchable = true; h.roll = 99; const G = city.gb; G.bossDown = true; shake = 1.2; for (const o of heroes) if (o.dgg && !DG_BOSSES.includes(o.dgg) && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; o.hidden = true; burst(o.x, o.y - 6, 8, [120, 200, 90]); } dsSnd('crack'); burst(h.x, h.y - 10, 40, [255, 220, 120]); return true; }
    if (h.dying) { h.hp = 1; return true; }
    burst(h.x, h.y - 6, 8, [120, 200, 90]); if (city.gb) { city.gb.gk++; for (const o of city.gb.al) if (!o.dead) dgXp(o.pid, .5); dgXp('dragon', .5); if (h.fireSrc === 'dragon') dgXp('dragon', 1.5); } return false;
  }
  function dgBossDying(h, dt) { h.lt += dt; if (h.lt > 2.4 && !h.gone) { h.gone = true; h.state = 'dead'; h.deadT = 9; h.hidden = true; burst(h.x, h.y - 8, 34, [255, 230, 140]); dsSnd('poof'); city.gb.winT = 0; if (!dgCfg().cart) city.gb.win = true; } }
  function dgGobDraw(h, time) {
    if (h.dgg === 'sk' || h.dgg === 'zb') { dhDraw(h, time); return; }
    if (h.dgg === 'wf' || h.dgg === 'sn') { dtnDraw(h, time); return; }
    if (h.dgg === 'fr' || h.dgg === 'kg') { dfDraw(h, time); return; }
    if (h.dgg === 'gm' || h.dgg === 'fx') { dfoDraw(h, time); return; }
    if (h.dgg === 'sl' || h.dgg === 'sB' || h.dgg === 'ks') { dslDraw(h, time); return; }
    if (h.dgg === 'mo' || h.dgg === 'mb') { dmoDraw(h, time); return; }
    if (h.dgg === 'bd' || h.dgg === 'cv' || h.dgg === 'vt' || h.dgg === 'wl' || h.dgg === 'ap') { dqDraw(h, time); return; }
    if (h.dgg === 'lg' || h.dgg === 'rk') { dcHazDraw(h); return; }
    if (h.hide || h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], boss = h.dgg === 'boss', dead = h.state === 'dead';
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9 * K.sc, 7 * K.sc, 2.6 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    if (boss && (h.ws === 'roll' || h.ws === 'dash')) for (let g = 1; g <= 3; g++) { ctx.save(); ctx.globalAlpha = .22 / g * 2; const ga = h.ws === 'roll' ? h.ra : h.da; dgGoblin(x - Math.cos(ga) * 9 * g, y - Math.sin(ga) * 9 * g, K.sc, { face: h.face, walk: true, t: h.t * 3, boss: true, sw: h.sw }); ctx.restore(); }
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && h.ws === 'die') { ctx.globalAlpha = 1; if (Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0); }
    dgGoblin(x, y, K.sc, { face: h.face, walk: !!h.walk && h.ws === 'walk', t: h.t * (boss ? 2.2 : 1.6), boss, sw: h.sw || 0, flash: h.hurtFlash > 0, dead, lying: h.ws === 'die' && h.lt > .5, crouch: h.ws === 'dashW', arms: h.ws === 'intro' });
    ctx.restore();
    if (h.ws === 'dashW') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 8, 1, x, y - 8, 24); g.addColorStop(0, 'rgba(255,120,60,.55)'); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 8, 24, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 6 * K.sc, 9 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 16; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 17, bw, 2.6); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 17, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
  }
  function dgGoblin(x, y, sc, o) { // a goblin: green, hunched, big pointed ears, yellow eyes, a loincloth and a club (the chief is darker, scarred and has war paint and two blades)
    const boss = !!o.boss, skin = o.flash ? '#fff' : boss ? '#4f8f3a' : '#7bb84e', dark = boss ? '#2f5a24' : '#4a7a30', step = o.walk ? Math.sin(o.t * 10) * 2 : 0, bob = o.walk ? Math.abs(Math.sin(o.t * 10)) * 1.2 : 0;
    ctx.save(); ctx.translate(x, y); ctx.scale((o.face || 1) * sc, sc); if (o.lying) { ctx.translate(0, 6); ctx.rotate(-Math.PI / 2); ctx.translate(0, -6); } if (o.crouch) ctx.translate(0, 2.4); ctx.translate(0, -bob);
    ctx.fillStyle = dark; ctx.fillRect(-3.4 + step, 4, 2.6, 5); ctx.fillRect(.8 - step, 4, 2.6, 5); ctx.fillStyle = '#2a1a10'; ctx.fillRect(-4 + step, 8.4, 3.6, 1.6); ctx.fillRect(.2 - step, 8.4, 3.6, 1.6);
    ctx.fillStyle = skin; ctx.strokeStyle = dark; ctx.lineWidth = .9; ctx.beginPath(); ctx.ellipse(0, 0, 5.4, 5.8, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = boss ? '#5a2a1a' : '#6a4a2a'; ctx.beginPath(); ctx.moveTo(-5, 2); ctx.lineTo(5, 2); ctx.lineTo(4, 6.6); ctx.lineTo(-4, 6.6); ctx.closePath(); ctx.fill();
    if (boss) { ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-4.6, -3); ctx.lineTo(4, 2.4); ctx.stroke(); ctx.fillStyle = '#c8b890'; for (let i = 0; i < 4; i++) ctx.fillRect(-4.6 + i * 2.4, -4.8, 1.3, 1.6); }
    // arms and weapon
    ctx.strokeStyle = skin; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-3.6, -2); ctx.lineTo(o.arms ? -7 : -5.4, o.arms ? -9 : 3); ctx.stroke();
    ctx.save(); ctx.translate(3.6, -1); ctx.rotate(.3 + (o.sw || 0)); ctx.strokeStyle = skin; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(2.4, 0); ctx.stroke();
    if (boss) { ctx.fillStyle = '#cfd6de'; ctx.beginPath(); ctx.moveTo(2, -1.1); ctx.lineTo(10.6, -.3); ctx.lineTo(2, .8); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6a4220'; ctx.fillRect(.6, -1.4, 2, 2.6); } else { ctx.fillStyle = '#6a4220'; ctx.fillRect(1.6, -1, 7.4, 2); ctx.fillStyle = '#8a5a30'; ctx.beginPath(); ctx.ellipse(9, 0, 2.6, 2.2, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#c8c0b0'; ctx.fillRect(8.4, -2.3, .9, .9); ctx.fillRect(9.8, 1.2, .9, .9); } ctx.restore();
    // the head: big, with long pointed ears
    ctx.save(); ctx.translate(.6, -8.2); ctx.fillStyle = skin; ctx.strokeStyle = dark; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-3.6, -1.2); ctx.lineTo(-9.4, -4.2); ctx.lineTo(-3.8, 1.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(3.6, -1.2); ctx.lineTo(9.4, -4.4); ctx.lineTo(3.8, 1.6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 4.8, 4.4, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(1.6, 0); ctx.lineTo(3.8, 1.6); ctx.lineTo(1.8, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe14a'; ctx.beginPath(); ctx.ellipse(-1.9, -1, 1.3, 1.5, 0, 0, 6.3); ctx.ellipse(2.3, -1, 1.3, 1.5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1a1208'; ctx.fillRect(-1.9, -1.4, .8, 1.8); ctx.fillRect(2.3, -1.4, .8, 1.8);
    ctx.fillStyle = '#f4eedc'; ctx.fillRect(-1.4, 2.2, .9, 1.4); ctx.fillRect(1.2, 2.2, .9, 1.4); if (boss) { ctx.strokeStyle = '#c8301c'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-4, -2.4); ctx.lineTo(-1, 0); ctx.moveTo(4, -2.4); ctx.lineTo(1.4, 0); ctx.stroke(); ctx.fillStyle = '#8a5a30'; ctx.fillRect(-3.6, -5.4, 7.2, 1.8); ctx.fillStyle = '#e8e0cc'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-3 + i * 3, -5.4); ctx.lineTo(-2 + i * 3, -8); ctx.lineTo(-1 + i * 3, -5.4); ctx.fill(); } }
    ctx.restore(); ctx.restore();
  }
  // ---------- the run ----------
  function dgOpenAmb(a) { a.st = 'warn'; a.t = 0; dsSnd('warn'); }
  function dgFlame() { // while you breathe fire, everything in the flame burns all the time (no gaps between the particles): the burn lasts a moment more and keeps hurting without stopping
    const d = dragon, ux = d.dirX || d.face || 1, uy = d.dirY || 0, L = Math.hypot(ux, uy) || 1, fx = ux / L, fy = uy / L, mx = d.x + fx * 12, my = d.y - 4 + fy * 8;
    for (const h of heroes) { if (!h.dgg || h.state === 'dead' || h.state === 'down' || h.untouchable || h.hide || h.intro || h.hidden) continue; const rx = h.x - mx, ry = h.y - 6 - my, pr = rx * fx + ry * fy, pp = Math.abs(rx * fy - ry * fx); if (pr > -6 && pr < 132 && pp < 11 + Math.max(0, pr) * .26 + (h.r || 7)) { if (!(h.burn > 0)) { h.fireT = 0; } h.burn = Math.max(h.burn || 0, .35); h.fireSrc = 'dragon'; } }
  }
  function dgUpdate(dt) {
    const G = city && city.gb; if (!G) return; G.t += dt; const d = dragon; fireHeld = fireHeld && !cine;
    if (G.rankT < 3.4) G.rankT += dt; if (G.pbuff > 0) G.pbuff -= dt; if (dragon.firing && !dragon.dead) dgFlame();
    dgUpdateAllies(dt); dsSkillsUpdate(dt); dgBanterTick(dt);
    if (d.dead) { const L = dgAlive(); if (!L.length) return; const tx = Math.max(...L.map(a => a.x)), ty = L.reduce((s, a) => s + a.y, 0) / L.length, k = Math.min(1, dt * 3); d.x += (tx - d.x) * k; d.y += (ty - d.y) * k; } // (you have fallen: the picture and the events follow the rest of the team)
    // the events as you advance
    const EVS = dgCfg().events; const lead = dgCfg().lead ? dgCfg().lead() : d.x; while (G.ev < EVS.length && !cine && lead > EVS[G.ev].x * 32 && (!dgCfg().stage || (!G.amb.some(a => a.st === 'warn') && heroes.filter(h => h.dgg && h.state !== 'dead').length <= (dgCfg().stageN || 1)))) { const e = EVS[G.ev++]; if (e.path && (!G.dq || G.dq.path !== e.path)) continue;
      if (e.k === 'front') for (let i = 0; i < e.n; i++) dgSpawn(dgCfg().front, Math.min((dgCfg().endX || 34.6) * 32, lead + 250 + i * 22), dgCfg().sy ? dgCfg().sy(Math.min((dgCfg().endX || 34.6) * 32, lead + 250 + i * 22)) : (2.6 + Math.random() * 3.6) * 32, false);
      else if (e.k === 'amb') for (const ai of e.a) dgOpenAmb(G.amb[ai]);
      else if (e.k === 'rise') dhRise(e);
      else if (e.k === 'talk') dqTalk(e);
      else if (e.k === 'fork') dqFork();
      else if (e.k === 'wounded') dqWounded();
      else if (e.k === 'rest') dqRest();
      else if (e.k === 'fn') e.f(e);
      else if (e.k === 'boss') { if (dgCfg().boss === 'zb') dhBossStart(); else if (dgCfg().boss === 'sn') dnBossStart(); else if (dgCfg().boss === 'kg') dfBossStart(); else if (dgCfg().boss === 'fx') dfoBossStart(); else if (dgCfg().boss === 'ks') dslBossStart(); else if (dgCfg().boss === 'mb') dmoBossStart(); else if (dgCfg().boss === 'cv') dqBossStart(); else if (dgCfg().boss === 'vt') dxBossStart(); else if (dgCfg().boss === 'wl') dcBossStart(); else if (dgCfg().boss === 'cp') dkBossStart(); else dgBossStart(); } }
    if (mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp') dhUpdate(dt);
    for (const a of G.amb) { if (a.st === 'warn') { a.t += dt; if (Math.random() < dt * 10) burst(a.x * 32 + 48 + (Math.random() - .5) * 60, (a.s === 't' ? 1.7 : 7.3) * 32, 2, [150, 140, 130]); if (a.t > (dgCfg().ambT || .9)) { a.st = 'open'; a.t = 0; dsSnd('crack'); shake = Math.max(shake, .35); const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; burst(px, py, 24, [150, 140, 130]); const n = a.x < 20 ? 2 : 3; for (let k = 0; k < n; k++) { const h = dgSpawn(dgCfg().front, px + (k - (n - 1) / 2) * 20, py, true); h.ws = 'emerge'; h.wt = -k * .22; h.ex0 = h.x; h.ey0 = h.y; h.ex1 = px + (k - (n - 1) / 2) * 30; h.ey1 = (a.s === 't' ? 2.9 : 6.1) * 32 + (Math.random() - .5) * 20; h.x = h.ex0; } } } }
    // the end: when the chief falls the mission is done
    if (G.win) { G.winT = (G.winT || 0) + dt; if (G.winT > 1.6 && !G.panel) { G.panel = true; dgWinOpen(); } }
  }
  function dgBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('boss', 41.5 * 32, 4.2 * 32, false); h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; cine = { t: 0, x: 39 * 32, y: 4.2 * 32, len: 3 }; dsSnd('crack'); shake = 1;
    setTimeout(() => say('👺 ¡Gruk, el jefe de la madriguera!', '#ff9a6a', true), 400);
  }
  function dgGround(time) {
    const G = city && city.gb; if (!G) return;
    if (mode === 'dhouse') { dhGround(time); return; }
    if (mode === 'dtunnel') { dtnGround(time); return; }
    if (mode === 'dfrog') { dfGround(time); return; }
    if (mode === 'dforge') { dfoGround(time); return; }
    if (mode === 'dslime') { dslGround(time); return; }
    if (mode === 'dmole') { dmoGround(time); return; }
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0; ctx.translate(sh, 0); for (const [ox, oy, r, c] of [[-26, 4, 15, '#5a5460'], [0, 0, 17, '#6a6470'], [26, 4, 15, '#544e5c'], [-12, -8, 11, '#625c6a'], [14, -8, 12, '#585260']]) { ctx.fillStyle = c; ctx.strokeStyle = '#14101a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, r, r * .8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } if (a.st === 'warn') { ctx.strokeStyle = 'rgba(255,120,60,.8)'; ctx.lineWidth = 1.3; for (const [x0, y0, x1, y1] of [[-18, -6, -6, 6], [-4, -10, 4, 8], [10, -6, 20, 6]]) { ctx.beginPath(); ctx.moveTo(px + x0, py + y0); ctx.lineTo(px + x1, py + y1); ctx.stroke(); } } }
      else { for (const [ox, oy, r] of [[-30, 6, 5], [-14, 9, 4], [10, 8, 5], [30, 5, 4], [0, 10, 3]]) { ctx.fillStyle = '#4a4650'; ctx.strokeStyle = '#14101a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px + ox, py + oy, r, r * .7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } }
      ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const x = (2 + hash(i, 1) * 41) * 32, y = (2.3 + hash(i, 2) * 4.4) * 32; if (i % 3 !== 1 || grid[Math.floor(y / 32)][Math.floor(x / 32)] !== 0) continue; const g = ctx.createRadialGradient(x, y - 3, 1, x, y - 3, 22); g.addColorStop(0, `rgba(110,255,190,${.3 + .1 * Math.sin(time * 2 + i)})`); g.addColorStop(1, 'rgba(60,255,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 3, 22, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  function dgWorld(time) { // the rank over your head (a big sigil when you arrive, then a small see-through letter)
    const G = city && city.gb; if (!G) return; dsSkillsWorld(time); if (mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp') dhWorld(time); const d = dragon, k = Math.min(1, G.rankT / 3.4), x = d.x, y = d.y - 33 - Math.sin(time * 3) * 1;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (G.rankT < 2.6) { const e = Math.min(1, G.rankT / .5), big = 1 + (1 - Math.min(1, Math.max(0, (G.rankT - 1.4) / 1.2))) * 1.4; ctx.globalAlpha = e; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, 30 * big); g.addColorStop(0, 'rgba(160,210,255,.6)'); g.addColorStop(1, 'rgba(80,140,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 30 * big, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = 'rgba(190,225,255,.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 12 * big, 0, 6.3); ctx.stroke(); ctx.font = `bold ${Math.round(16 * big)}px Georgia, serif`; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,20,50,.7)'; ctx.strokeText(DS.hrank || 'F', x, y); ctx.fillStyle = '#e8f4ff'; ctx.fillText(DS.hrank || 'F', x, y); }
    else { ctx.font = 'bold 9px Georgia, serif'; ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.fillStyle = 'rgba(180,215,255,.7)'; ctx.strokeText(DS.hrank || 'F', x, y + 8); ctx.fillText(DS.hrank || 'F', x, y + 8); }
    ctx.restore();
  }
  function dgHud(top) {
    const G = city && city.gb; if (!G) return; const h = G.boss;
    if (h && h.state !== 'dead' && !h.hidden && !h.intro) { const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = (top || 0) + 96, k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 12px Georgia, serif'; ctx.lineWidth = 3; ctx.strokeStyle = '#000'; ctx.strokeText(G.cfg.bossName, W / 2, y - 9); ctx.fillStyle = '#ffd9b0'; ctx.fillText(G.cfg.bossName, W / 2, y - 9); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(x - 1.5, y - 1.5, bw + 3, 12); ctx.fillStyle = '#6a1a10'; ctx.fillRect(x, y, bw, 9); const g = ctx.createLinearGradient(0, y, 0, y + 9); g.addColorStop(0, '#ff7a4a'); g.addColorStop(1, '#c8301c'); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9); ctx.restore(); }
    if (cine) { const bh = H * .08 * Math.min(1, G.t / .8); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
  }
  // ---------- the end of the mission ----------
  const dgWin = document.createElement('div'); dgWin.id = 'dgWin'; document.body.appendChild(dgWin);
  { const css = document.createElement('style'); css.textContent = `#dgWin { position: fixed; inset: 0; z-index: 68; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(40,24,12,.85), rgba(4,2,8,.95)); font-family: Georgia, serif; animation: dsAnnIn .3s both }
    #dgWinBox { width: min(88vw, 330px); padding: 18px 16px 16px; border-radius: 16px; text-align: center; background: linear-gradient(180deg, #f2e6c6, #dccba0); color: #2a1a0a; border: 3px solid #8a5a2a; box-shadow: 0 12px 40px rgba(0,0,0,.7), inset 0 0 0 2px rgba(255,255,255,.35) } #dgWinBox h3 { margin: 0 0 4px; font-size: 20px; color: #5a2a0a } #dgWinBox .big { font-size: 44px; line-height: 1 } #dgWinBox p { margin: 6px 0; font-size: 13px; line-height: 1.4 } #dgWinBox .rw { display: inline-block; margin: 4px 0 10px; padding: 5px 14px; border-radius: 999px; background: #1a2a4a; color: #bfeaff; font: bold 14px system-ui, sans-serif; border: 2px solid #6ac8ff }
    #dgWinGo { padding: 9px 22px; border-radius: 999px; font: bold 14px system-ui, sans-serif; border: 2px solid #1f5a1a; background: linear-gradient(180deg, #5ab84a, #2f7a2a); color: #fff }`; document.head.appendChild(css); }
  function dgXpReport(G) { // the experience of a mission: for you (the dragon levels up by itself) and for each member, and the trust that grows between you
    const ex = !!G.cfg.exam, bonus = G.examLost ? 0 : .5, mul = G.cfg.xpMul || 1, up = (st, gain) => { const b = st.lv; st.xp += gain; while (st.lv < DT_MAXLV && st.xp >= dtNeed(st.lv)) { st.xp -= dtNeed(st.lv); st.lv++; } if (st.lv >= DT_MAXLV) st.xp = 0; return b; };
    let html = '<p style="margin:8px 0 2px"><b>👥 Tu equipo</b> · experiencia de la misión' + (mul !== 1 ? ' (×' + mul + ')' : '') + '</p>';
    { const ri0 = dtRankIdx(DS.dl || 1), dg = { lv: DS.dl || 1, xp: DS.dx || 0 }, gain = ex ? Math.ceil(dtNeed(dg.lv) - dg.xp) + Math.round(dtNeed(dg.lv + 1) * bonus) : Math.round(((G.xp.dragon || 0) + 3 + 8) * mul * (G.dragonDown ? .5 : 1)), b = up(dg, gain); DS.topx = Math.max(DS.topx | 0, Math.round(((G.xp.dragon || 0) + 3 + 8) * mul)); DS.dl = dg.lv; DS.dx = dg.xp; dsRankSync(); const rkUp = [b < 5 && dg.lv >= 5 ? 'Arañazo' : '', ri0 !== dtRankIdx(DS.dl) ? (DT_LADDER.balanced[dtRankIdx(DS.dl) - 1] || {}).n : ''].filter(Boolean).join(', '); html += `<div style="font-size:12.5px">🐉 Tú${G.dragonDown ? ' (caíste: mitad)' : ''}: +${gain} xp · Nv ${b}${dg.lv > b ? ' → <b style="color:#2f7a2a">Nv ' + dg.lv + ' ⬆</b>' : ''}${rkUp ? '<br><span style="color:#8a2a1a">⭐ Rango ' + DS.hrank + ': aprendiste <b>' + rkUp + '</b></span>' : ''}</div>`; }
    for (const st of DS.guild) {
      const pt = DT_PATRONS.find(x => x.id === st.id), fell = !ex && (G.al.find(a => a.pid === st.id) || {}).dead, gain = ex ? Math.ceil(dtNeed(st.lv) - st.xp) + Math.round(dtNeed(st.lv + 1) * bonus) : Math.round(((G.xp[st.id] || 0) + 3 + 8) * mul * (fell ? .5 : 1)), before = up(st, gain), r0 = dtRankIdx(before), r1 = dtRankIdx(st.lv), learned = pt && r1 > r0 ? dtSkillsFor(pt, st.lv).slice(r0).map(x => x.n).join(', ') : '';
      const t0 = dtTrustLv(st.tr || 0); st.tr = (st.tr || 0) + 1; const t1 = dtTrustLv(st.tr);
      html += `<div style="font-size:12.5px">${pt ? pt.name : '?'}${fell ? ' (cayó: mitad)' : ''}: +${gain} xp · Nv ${before}${st.lv > before ? ' → <b style="color:#2f7a2a">Nv ' + st.lv + ' ⬆</b>' : ''}${learned ? '<br><span style="color:#8a2a1a">⭐ Rango ' + DT_RANKS_M[r1] + ': aprendió <b>' + learned + '</b></span>' : ''}${t1 > t0 ? '<br><span style="color:#8a2a6a">💞 Confianza: <b>' + DT_TR_NAMES[t1] + '</b> · ahora comparte ' + t1 * 10 + '% de su mejor stat con el equipo</span>' : ''}</div>`;
    }
    return html + dwDrop(G.cfg);
  }
  function dgWinOpen() {
    const G = city.gb; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); shopOpen = true;
    for (const g of DS.guild) g.spar = 0; // (rested after the mission: they can spar again)
    if (G.cfg.exam) DS.exam = 'passed'; else { DS.orbs += G.cfg.reward; DS.mdone = (DS.mdone | 0) + 1; DS.clr[G.cfg.mission] = true; DS.miss = DS.miss.filter(x => x !== G.cfg.mission); }
    let party = '';
    party = dgXpReport(G);
    dsSave();
    dgWin.innerHTML = G.cfg.exam ? `<div id="dgWinBox"><div class="big">🎓</div><h3>¡Examen aprobado!</h3><p>${G.examLost ? 'Orson os ha dado una buena lección, pero habéis aguantado como un equipo. El gremio os da por aprobados: ya podéis hacer misiones.' : 'Habéis vencido al veterano trabajando juntos. El gremio os da por aprobados con honores: ya podéis hacer misiones.'}</p>${party}<br><button id="dgWinGo" style="margin-top:8px">Volver al pueblo</button></div>` : `<div id="dgWinBox"><div class="big">🏆</div><h3>¡Misión completada!</h3><p>${G.cfg.win}</p><div class="rw">◆ +${G.cfg.reward} de energía</div>${party}<br><button id="dgWinGo" style="margin-top:8px">Volver al pueblo</button></div>`; dgWin.style.display = 'flex';
    dgWin.querySelector('#dgWinGo').addEventListener('click', () => { dgWin.style.display = 'none'; shopOpen = false; travel('dstown'); });
  }
  registerMap({ id: 'dgoblin', challenge: true, hidden: true, name: 'Madriguera de goblins', label: 'Madriguera de goblins', ico: '👺', boss: 'Gruk', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DG_MAP, paint: m => dgPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '👺 Madriguera de goblins', bg: '#06040a',
    torches: () => [[4, 1.9], [11, 1.9], [17, 7.1], [23, 1.9], [30, 7.1], [35.4, 1.9], [35.4, 7.1], [38, 1.5], [44, 1.5], [38, 7.5], [44, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.9 })),
    light: () => 'rgba(4,3,12,.76)', onEnter: () => dgEnter(), update: dt => dgUpdate(dt), drawGround: t => dgGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
