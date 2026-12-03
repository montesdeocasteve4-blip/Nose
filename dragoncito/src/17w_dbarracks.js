  // ===== The barracks (the last house of the town): the place to see your guild: who they are, their stats, and how they train on their own =====
  const DB_COLS = 16, DB_ROWS = 11, DB_DUMMIES = [3, 7, 11], DB_SPAR_MAX = 2, DB_SPAR_T = 70; // their own training gives nothing: only sparring with you does, and only a little (2 times per member between two dungeon missions)
  const DB_MAP = (() => {
    const g = []; for (let y = 0; y < DB_ROWS; y++) { const r = []; for (let x = 0; x < DB_COLS; x++) r.push((y === 0 || x === 0 || x === DB_COLS - 1 || (y === DB_ROWS - 1 && !(x === 7 || x === 8))) ? '#' : '.'); g.push(r); }
    for (const x of DB_DUMMIES) g[2][x] = 'H'; g[2][14] = 'H'; g[3][14] = 'H'; g[8][1] = 'H'; g[8][2] = 'H'; g[8][14] = 'H'; for (const y of [5, 6]) { g[y][1] = 'H'; g[y][2] = 'H'; } // (two beds against the west wall) // (the chest of weapons)
    return g.map(r => r.join(''));
  })();
  function dbPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), wall = MAP[y][x] === '#';
      if (wall) { m.fillStyle = '#4a4a56'; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.4)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T / 2); m.strokeRect(px + (y % 2 ? 16 : 0) + .5, py + T / 2 + .5, T - 1, T / 2 - 1); m.fillStyle = `rgba(255,255,255,${.03 + h * .05})`; m.fillRect(px + 2, py + 2, T - 4, 6); }
      else { const b = 78 + Math.floor(h * 14); m.fillStyle = `rgb(${b},${b - 4},${b + 4})`; m.fillRect(px, py, T, T); m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(px, py + T - 1, T, 1); m.fillRect(px + T - 1, py, 1, T); if (h > .86) { m.fillStyle = 'rgba(30,26,36,.35)'; m.beginPath(); m.ellipse(px + 14, py + 16, 4, 2.4, 0, 0, 6.3); m.fill(); } }
    }
    // the sparring ring: sand inside a rope
    m.fillStyle = '#b89a62'; m.fillRect(5.5 * T, 5.2 * T, 5 * T, 3.4 * T); for (let i = 0; i < 70; i++) { m.fillStyle = `rgba(${hash(i, 1) > .5 ? '230,210,160' : '120,96,56'},.35)`; m.fillRect(5.5 * T + hash(i, 2) * 5 * T, 5.2 * T + hash(i, 3) * 3.4 * T, 2, 2); }
    m.strokeStyle = '#d8d0c0'; m.lineWidth = 3; m.strokeRect(5.5 * T, 5.2 * T, 5 * T, 3.4 * T); m.strokeStyle = '#a82a1a'; m.lineWidth = 1.6; m.strokeRect(5.5 * T + 5, 5.2 * T + 5, 5 * T - 10, 3.4 * T - 10);
    for (const [x, y] of [[5.5, 5.2], [10.5, 5.2], [5.5, 8.6], [10.5, 8.6]]) { m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1a0e06'; m.lineWidth = 1.2; m.beginPath(); m.arc(x * T, y * T, 4.5, 0, 6.3); m.fill(); m.stroke(); }
    // banners of the guild on the north wall
    for (const x of [2, 5.5, 9.5, 13]) { m.fillStyle = '#2f6a3a'; m.strokeStyle = '#143a1c'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(x * T - 11, .15 * T); m.lineTo(x * T + 11, .15 * T); m.lineTo(x * T + 11, .9 * T); m.lineTo(x * T, 1.0 * T); m.lineTo(x * T - 11, .9 * T); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#8fcf8a'; m.beginPath(); m.ellipse(x * T, .5 * T, 5, 7, 0, 0, 6.3); m.fill(); m.strokeStyle = '#1f3a24'; m.stroke(); m.fillStyle = '#e8d8b0'; m.fillRect(x * T - 4, .45 * T - 3, 8, 1.4); }
    // training dummies: a post, straw body and a painted target
    for (const x of DB_DUMMIES) { const cx = (x + .5) * T, cy = 2.5 * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(cx, cy + 14, 11, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#6a4220'; m.fillRect(cx - 2, cy - 4, 4, 18); m.fillStyle = '#d8b878'; m.strokeStyle = '#6a4a20'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(cx - 9, cy - 16, 18, 20, 5); m.fill(); m.stroke(); m.fillStyle = '#e8d098'; m.beginPath(); m.arc(cx, cy - 21, 6, 0, 6.3); m.fill(); m.stroke(); m.strokeStyle = '#c0301c'; m.lineWidth = 1.2; for (const r of [6, 3.4]) { m.beginPath(); m.arc(cx, cy - 7, r, 0, 6.3); m.stroke(); } m.fillStyle = '#c0301c'; m.beginPath(); m.arc(cx, cy - 7, 1.4, 0, 6.3); m.fill(); m.fillStyle = '#6a4220'; m.fillRect(cx - 12, cy - 12, 24, 3); }
    // weapon racks and a bench
    for (const y of [2.5, 3.5]) { const cx = 14.5 * T, cy = y * T; m.fillStyle = '#5a3a1c'; m.fillRect(cx - 12, cy - 12, 24, 22); m.strokeStyle = '#1a0e06'; m.lineWidth = 1.2; m.strokeRect(cx - 12, cy - 12, 24, 22); for (let i = 0; i < 4; i++) { m.fillStyle = i % 2 ? '#b8c0cc' : '#8a5a30'; m.fillRect(cx - 9 + i * 6, cy - 18, 2.4, 22); m.fillStyle = '#4a4a56'; m.fillRect(cx - 10 + i * 6, cy - 19, 4.4, 3); } }
    m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(1 * T + 2, 8.4 * T + 12, 2 * T - 2, 5); m.fillStyle = '#6a4220'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.2; m.fillRect(1 * T, 8.1 * T, 2 * T, 11); m.strokeRect(1 * T, 8.1 * T, 2 * T, 11); m.fillStyle = '#4a2c12'; m.fillRect(1.2 * T, 8.1 * T + 10, 5, 8); m.fillRect(2.7 * T, 8.1 * T + 10, 5, 8);
    m.fillStyle = '#7a4a24'; m.strokeStyle = '#2a1608'; m.beginPath(); m.roundRect(3.6 * T, 8.2 * T, 14, 18, 3); m.fill(); m.stroke(); m.fillStyle = '#6ac8ff'; m.fillRect(3.6 * T + 3, 8.2 * T + 3, 8, 4); // a water barrel
    { const cx = 14.5 * T, cy = 8.5 * T; m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(cx, cy + 13, 15, 4.5, 0, 0, 6.3); m.fill(); m.fillStyle = '#7a4a24'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.6; m.fillRect(cx - 13, cy - 8, 26, 20); m.strokeRect(cx - 13, cy - 8, 26, 20); m.fillStyle = '#8e5a2c'; m.beginPath(); m.moveTo(cx - 13, cy - 8); m.quadraticCurveTo(cx, cy - 18, cx + 13, cy - 8); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#c8a050'; m.fillRect(cx - 13, cy - 2, 26, 3); m.fillRect(cx - 2.5, cy - 4, 5, 8); m.strokeStyle = '#4a3010'; m.lineWidth = .8; m.strokeRect(cx - 2.5, cy - 4, 5, 8); m.fillStyle = '#1e1208'; m.fillRect(cx - .8, cy - .5, 1.6, 3); }
    for (const [bx, by, col] of [[1, 5, '#b8484a'], [1, 6, '#4a78b8']]) { const px = bx * T, py = by * T + 3; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px + 2, py + 26, 2 * T - 2, 5); m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.4; m.fillRect(px, py, 2 * T, 27); m.strokeRect(px, py, 2 * T, 27); m.fillStyle = '#e8e4d4'; m.fillRect(px + 2, py + 3, 2 * T - 4, 21); m.fillStyle = '#f6f2e6'; m.beginPath(); m.roundRect(px + 4, py + 5, 15, 17, 4); m.fill(); m.strokeStyle = 'rgba(0,0,0,.25)'; m.lineWidth = 1; m.stroke(); m.fillStyle = col; m.fillRect(px + 22, py + 3, 2 * T - 26, 21); m.strokeStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.moveTo(px + 22, py + 3); m.lineTo(px + 22, py + 24); m.stroke(); } // the beds
    // the door and the sign
    m.fillStyle = '#0a0a12'; m.fillRect(7 * T, 10 * T, 2 * T, T); const dg = m.createLinearGradient(0, 10 * T, 0, 11 * T); dg.addColorStop(0, 'rgba(140,180,255,.2)'); dg.addColorStop(1, 'rgba(140,180,255,.55)'); m.fillStyle = dg; m.fillRect(7 * T, 10 * T, 2 * T, T);
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(5.8 * T, 9.2 * T, 4.4 * T, 14, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 9px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('CUARTEL DE TU GREMIO', 8 * T, 9.2 * T + 7.5);
  }
  const DB_PATH = [[2, 4.2], [13, 4.2], [13, 9], [2, 9.4]]; // a loop around the room for the ones who go running
  function dbEnter() {
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(false); dragon.dead = false;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = 7.9 * 32; dragon.y = 9.5 * 32; dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 0; dragon.dirY = -1;
    const npcs = DS.guild.map((g, i) => { const pt = DT_PATRONS.find(p => p.id === g.id); if (!pt) return null; return { id: pt.id, name: pt.name, shirt: pt.shirt, pants: pt.pants, hair: pt.hair, hat: pt.hat, wp: pt.role === 'healer' ? 'staff' : 'none', sword: pt.role !== 'healer', fem: pt.fem, hs: pt.hs, skirt: pt.skirt, x: (3 + i * 3.4) * 32, y: (5.5 + i * .6) * 32, kind: 'stand', face: 1, t: i * 1.9, say: null, walk: false, path: [], pi: 0, sw: 0, ws: 'idle', next: .5 + i * .7, dummy: i % DB_DUMMIES.length, label: true }; }).filter(Boolean);
    city.db = { t: 0, npcs, shake: [0, 0, 0], chat: 8 + Math.random() * 6, beds: [{ x: 1.9 * 32, y: 5.55 * 32, by: null }, { x: 1.9 * 32, y: 6.55 * 32, by: null }] };
    setTimeout(() => say(npcs.length ? '🛡️ Tu gremio entrena. Haz sparring con ellos' : '🛡️ El cuartel está vacío: recluta gente en la taberna', '#bfeaff', true), 700);
  }
  function dbPick(n, V) { // what each one does next: hit a dummy, run laps, spar with a partner or rest on the bench
    if (n.bed) { n.bed.by = null; n.bed = null; n.kind = 'stand'; }
    const free = V.npcs.filter(o => o !== n && o.ws !== 'spar' && o.ws !== 'sleep' && o.ws !== 'duel' && !(V.sp && V.sp.n === o) && V.t - (o.lastSpar || -999) > 150), opts = ['dummy', 'dummy', 'run', 'rest']; if (V.beds.some(b => !b.by)) opts.push('sleep'); if (free.length && V.t - (n.lastSpar || -999) > 150) opts.push('spar', 'spar');
    const a = opts[Math.floor(Math.random() * opts.length)]; n.wt = 0; n.next = 8 + Math.random() * 6; n.kind = 'stand'; n.arr = false;
    if (a === 'spar') { const p = free[Math.floor(Math.random() * free.length)]; n.ws = 'spar'; p.ws = 'spar'; n.partner = p; p.partner = n; n.side = -1; p.side = 1; p.next = n.next; p.wt = 0; p.kind = 'stand'; p.arr = false; }
    else if (a === 'sleep') { const bed = V.beds.find(b => !b.by); n.ws = 'sleep'; n.bed = bed; bed.by = n; n.next = 22 + Math.random() * 10; }
    else n.ws = a; if (a === 'run') n.pi = Math.floor(Math.random() * DB_PATH.length); if (a === 'dummy') n.dummy = Math.floor(Math.random() * DB_DUMMIES.length);
  }
  function dbGoto(n, tx, ty, dt, sp) { const dx = tx - n.x, dy = ty - n.y, L = Math.hypot(dx, dy); if (L < 3) { n.walk = false; return true; } n.x += dx / L * sp * dt; n.y += dy / L * sp * dt; n.face = dx < 0 ? -1 : 1; n.walk = true; return false; }
  function dbAutoWin(a, b) { // an own sparring ends with a winner: the stronger one wins more often (at the same level it is a toss-up)
    const sc = n => { const g = DS.guild.find(x => x.id === n.id), pt = DT_PATRONS.find(x => x.id === n.id); if (!g || !pt) return 1; const st = dtAllyStats(pt.role, g.lv, pt.mod); return Math.max(1, st.maxHp * Math.max(.5, st.dmg)); };
    const sa = sc(a), sb = sc(b), aWins = Math.random() < sa / (sa + sb), w = aWins ? a : b, l = aWins ? b : a;
    floatTxt(w.x, w.y - 52, '🏆 ¡Gana ' + w.name + '!'); floatTxt(l.x, l.y - 52, 'Pierde'); dsSnd('chirp'); burst(w.x, w.y - 12, 6, [255, 230, 120]);
  }
  function dbAutoXp(n) { // when two of them spar on their own they learn a little: 2% of the exp of the best dungeon you have won
    const g = DS.guild.find(x => x.id === n.id), amt = +((DS.topx | 0) * .02).toFixed(1); if (!g || amt <= 0) return; n.lastSpar = city.db.t; g.xp += amt; floatTxt(n.x, n.y - 30, '+' + amt + ' xp');
    while (g.lv < DT_MAXLV && g.xp >= dtNeed(g.lv)) { g.xp -= dtNeed(g.lv); g.lv++; floatTxt(n.x, n.y - 40, '⬆ Nv ' + g.lv); } if (g.lv >= DT_MAXLV) g.xp = 0; dsSave();
  }
  const DB_CHAT = { // small talks between two of them, by how good friends they are
    cool: [['Buenas, {b}.', 'Buenas.'], ['{b}, ¿todo bien?', 'Sí, sí. Gracias.'], ['Qué calor hace hoy, ¿no?', 'Eso parece.']],
    friends: [['{b}, ¿otra ronda de sparring luego?', 'Hecho, {a}. Pero esta vez no te dejo ganar.'], ['¿Has probado el estofado de la taberna, {b}?', 'Dos veces. Una por semana.'], ['{b}, ¿me enseñas ese truco?', 'Claro, {a}, pero es secreto.']],
    close: [['{b}, siempre me alegra verte por aquí.', 'Lo mismo digo, {a}. Eres mi compañero favorito.'], ['Si algún día me pasa algo, {b}, cuida del grupo.', 'No digas eso, {a}. Nos cuidamos todos.'], ['¿Recuerdas la primera misión, {b}?', 'Cómo olvidarla, {a}. Casi nos muerde un lobo.'], ['{b}, te guardé un trozo de pan.', '¡{a}, eres un sol!']],
  };
  function dbChatTick(V, dt) {
    V.chat -= dt; if (V.chat > 0) return; V.chat = 12 + Math.random() * 10; const ok = V.npcs.filter(n => !n.say && n.kind !== 'sleep' && n.ws !== 'spar'); if (ok.length < 2) return;
    const a = ok[Math.floor(Math.random() * ok.length)], near = ok.filter(o => o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 220); if (!near.length) return; const b = near[Math.floor(Math.random() * near.length)];
    const tl = n => { const g = DS.guild.find(x => x.id === n.id); return g ? dtTrustLv(g.tr || 0) : 0; }, fr = (tl(a) + tl(b)) / 2, tier = fr >= 3.5 ? 'close' : fr >= 1.5 ? 'friends' : 'cool', T = DB_CHAT[tier][Math.floor(Math.random() * DB_CHAT[tier].length)], sub = t => t.replace(/\{b\}/g, b.name).replace(/\{a\}/g, a.name);
    a.face = b.x < a.x ? -1 : 1; b.face = a.x < b.x ? -1 : 1; a.say = { txt: sub(T[0]), t: 0, life: 2.8 }; setTimeout(() => { if (city && city.db) b.say = { txt: sub(T[1]), t: 0, life: 2.8 }; }, 2600);
  }
  function dbUpdate(dt) {
    const V = city && city.db; if (!V) return; if (!trans && !shopOpen && !V.sp && dragon.y > (DB_ROWS - 1) * 32 + 8) { dtSpawnAt = { x: 19 * 32, y: 4.7 * 32 }; travel('dstown'); return; } // (you can also leave by walking out of the door)
    V.t += dt; if (!V.sp) fireHeld = false; else dbSparUpdate(dt, V); if (!V.sp) dbChatTick(V, dt);
    for (let i = 0; i < 3; i++) if (V.shake[i] > 0) V.shake[i] -= dt;
    for (const n of V.npcs) {
      if (V.sp && V.sp.n === n) continue; n.t += dt; n.next -= dt; n.wt += dt; n.sw = 0; n.walk = false;
      if (n.ws === 'idle' || n.next <= 0 && n.ws !== 'spar') { if (n.next <= 0) dbPick(n, V); }
      else if (n.ws === 'spar' && n.next <= 0 && n.partner) { dbAutoXp(n); dbAutoXp(n.partner); dbAutoWin(n, n.partner); n.ws = 'idle'; n.partner.ws = 'idle'; n.partner.next = 0; n.next = 1; n.partner = null; }
      if (n.ws === 'dummy') { const dx = DB_DUMMIES[n.dummy] * 32 + 16, ty = 3.5 * 32; if (dbGoto(n, dx + (n.dummy % 2 ? -10 : 10), ty, dt, 58)) { n.face = n.dummy % 2 ? 1 : -1; const c = n.wt % 1.1; n.sw = c < .3 ? -1.1 + 2.2 * (c / .3) : 0; if (c < dt * 1.01 && n.wt > .5) { dsSnd('bonk'); V.shake[n.dummy] = .3; } } }
      else if (n.ws === 'run') { const [tx, ty] = DB_PATH[n.pi % DB_PATH.length]; if (dbGoto(n, tx * 32, ty * 32, dt, 64)) n.pi++; }
      else if (n.ws === 'sleep' && n.bed) { if (dbGoto(n, n.bed.x, n.bed.y, dt, 50)) { n.kind = 'sleep'; n.face = 1; n.walk = false; } }
      else if (n.ws === 'rest') { if (dbGoto(n, (2.2 + (n.dummy % 3) * .6) * 32, 7.6 * 32, dt, 50)) { n.kind = 'sit'; n.face = 1; } }
      else if (n.ws === 'spar' && n.partner) { const px0 = (8 + n.side * .62) * 32, py = 6.9 * 32; if (!n.arr) { if (dbGoto(n, px0, py, dt, 90)) n.arr = true; } else { const c = (n.wt + (n.side > 0 ? .55 : 0)) % 1.1, lunge = c < .3 ? Math.sin(c / .3 * Math.PI) * 9 : 0; n.x = px0 - n.side * lunge; n.y = py; n.face = -n.side; n.sw = c < .3 ? -1.1 + 2.2 * (c / .3) : 0; if (c < dt * 1.01 && n.wt > .6) { dsSnd('bonk'); burst(8 * 32, py - 8, 4, [255, 240, 200]); n.partner.x += -n.side * 3; } } } // (they stand close, swing in turns, the blades clash and the other one is pushed back a little)
    }
  }
  function dbSparStart(n) {
    const V = city.db, g = DS.guild.find(x => x.id === n.id); if (!g || (g.spar | 0) >= DB_SPAR_MAX || V.sp || shopOpen) return;
    if (n.partner) { n.partner.ws = 'idle'; n.partner.next = 0; n.partner.partner = null; n.partner = null; }
    const list = dgPartyList(), PS = dtPartyStats(list), idx = list.findIndex(x => x.id === n.id), pt = DT_PATRONS.find(p => p.id === n.id), st = PS.members[idx] || dtAllyStats('balanced', g.lv, null);
    const f = dlFoe(st, [pt && pt.skill ? pt.skill.k : ''].concat(pt ? dtSkillsFor(pt, g.lv).map(x => x.k) : [])); dragon.hp = dragon.maxHp; resetJoy();
    V.sp = Object.assign(dlBegin(n, f, { x0: 6.1 * 32, x1: 9.9 * 32, y0: 5.7 * 32, y1: 8.3 * 32 }, DB_SPAR_T), { g });
    dragon.x = 6.4 * 32; dragon.y = 7 * 32; n.x = 9.6 * 32; n.y = 7 * 32; burst(n.x, n.y - 6, 10, [200, 220, 255]); dsSnd('warn');
    say('🤺 Pelea real: tu vida y tu daño contra los suyos. Esquiva y responde cuando termine de atacar', '#bfeaff', true);
  }
  function dbSparUpdate(dt, V) { const r = dlUpdate(V.sp, dt); if (r) dbSparEnd(r); }
  function dbSparEnd(res) {
    const V = city.db, S = V.sp; V.sp = null; const n = S.n, g = S.g, win = res === 'win'; n.ws = 'idle'; n.next = 1; fireHeld = false; resetJoy(); dragon.hp = dragon.maxHp;
    const gain = Math.max(2, Math.round((DS.topx | 0) * .1)); const before = g.lv, ptd = DT_PATRONS.find(x => x.id === g.id); g.xp += gain; g.spar = (g.spar | 0) + 1;
    while (g.lv < DT_MAXLV && g.xp >= dtNeed(g.lv)) { g.xp -= dtNeed(g.lv); g.lv++; } if (g.lv >= DT_MAXLV) g.xp = 0;
    const mine = 0; dthXp(gain); // (both of you get 10% of the exp of the best dungeon you have won, win or lose) dsSave(); dsSnd('chirp');
    const left = DB_SPAR_MAX - g.spar, grade = win ? '¡Victoria!' : 'Derrota... ¡a entrenar más!';
    dvTav.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>🤺 Sparring con ${n.name}</h3><div class="sub">${grade}</div><div class="lic"><div class="badge" style="font-size:24px">🥊</div><div><b>${win ? 'Le ganaste' : n.name + ' te ganó'}</b><small>Golpes recibidos: ${S.hits}<br>Los dos ganáis <b>+${gain} xp</b> (el 10% de la exp de la mejor mazmorra que has ganado)${g.lv > before ? '<br>' + n.name + ' <b style="color:#2f7a2a">sube a Nv ' + g.lv + ' ⬆</b>' : ''}${ptd && dtRankIdx(g.lv) > dtRankIdx(before) ? '<br><span style="color:#8a2a1a">⭐ Rango ' + DT_RANKS_M[dtRankIdx(g.lv)] + ': aprendió <b>' + dtSkillsFor(ptd, g.lv).slice(dtRankIdx(before)).map(x => x.n).join(', ') + '</b></span>' : ''}</small></div></div><div class="foot">Sparrings restantes con ${n.name}: ${left} (se recuperan al terminar una misión).</div><button class="btn" id="dbOk" style="margin-top:8px">Continuar</button></div>`;
    dvTav.querySelector('.dtX').addEventListener('click', dvClose); dvTav.querySelector('#dbOk').addEventListener('click', dvClose); shopOpen = true; dvTav.style.display = 'flex';
  }
  const dbSparBtn = document.createElement('button'); dbSparBtn.id = 'dbSpar'; dbSparBtn.hidden = true; document.body.appendChild(dbSparBtn);
  { const css = document.createElement('style'); css.textContent = `#dbSpar { position: fixed; left: 50%; bottom: calc(176px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 10px 18px; border-radius: 999px; border: 2px solid #ffd0b0; background: linear-gradient(180deg, #c8402a, #7a1a10); color: #fff4ea; font: bold 14px system-ui, sans-serif; box-shadow: 0 4px 0 #3a0a06, 0 0 16px rgba(255,120,80,.55); white-space: nowrap } #dbSpar[hidden] { display: none } #dbSpar:disabled { filter: grayscale(.7); opacity: .75 }`; document.head.appendChild(css); }
  dbSparBtn.addEventListener('click', e => { e.stopPropagation(); const n = dvNeighbor(); if (n && mode === 'dbarracks') dbSparStart(n); });
  function dbUi() { const V = mode === 'dbarracks' && city && city.db, n = V && !V.sp && !shopOpen && !trans && !cine ? dvNeighbor() : null; if (dbSparBtn.hidden === !!n) dbSparBtn.hidden = !n; if (n) { const g = DS.guild.find(x => x.id === n.id), left = DB_SPAR_MAX - ((g && g.spar) | 0), tx = left > 0 ? '🤺 Sparring con ' + n.name + ' (' + left + ')' : '😮‍💨 ' + n.name + ' está cansado'; if (dbSparBtn.textContent !== tx) dbSparBtn.textContent = tx; dbSparBtn.disabled = left <= 0; } }
  function dbHud(top) { const V = city && city.db; if (!V || !V.sp) return; const S = V.sp, tt = Math.max(0, Math.ceil(DB_SPAR_T - S.t)); ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const tx = `🤺 Sparring con ${S.n.name} · ${tt} s`; ctx.font = 'bold 12px Georgia, serif'; const w = ctx.measureText(tx).width + 20, x = W / 2 - w / 2, y = (top || 0) + 96; ctx.fillStyle = 'rgba(14,20,40,.78)'; ctx.strokeStyle = '#6ab0ff'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(x, y, w, 24, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8f4ff'; ctx.fillText(tx, W / 2, y + 12.5); ctx.restore(); }
  function dbWorld(time) { // the dummies shake when they are hit
    if (city && city.db && city.db.sp) dlWorld(city.db.sp);
    const V = city && city.db; if (!V) return; for (let i = 0; i < 3; i++) if (V.shake[i] > 0) { const cx = (DB_DUMMIES[i] + .5) * 32 + Math.sin(time * 60) * 2.4, cy = 2.5 * 32; ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle = '#d8b878'; ctx.strokeStyle = '#6a4a20'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(cx - 9, cy - 16, 18, 20, 5); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (!V.npcs.length) { ctx.save(); ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,240,200,.8)'; ctx.fillText('Aún no hay nadie.', 8 * 32, 6.4 * 32); ctx.fillText('Recluta gente en la taberna.', 8 * 32, 6.4 * 32 + 12); ctx.restore(); }
  }
  registerMap({ id: 'dbarracks', challenge: true, hidden: true, name: 'Cuartel del gremio', label: 'El cuartel', ico: '🛡️', boss: '—', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DB_MAP, paint: m => dbPaint(m), fights: [], citizens: 0, start: { x: 7.9, y: 9.5 }, testStart: { x: 7.9, y: 9.5 }, greeting: '🛡️ Cuartel del gremio', bg: '#0e0e14',
    torches: () => [[1.6, 1.8], [14.4, 1.8], [4, 9.6], [12, 9.6], [8, 1.7]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7 })),
    light: () => 'rgba(8,8,18,.4)', onEnter: () => dbEnter(), update: dt => dbUpdate(dt), drawWorld: t => dbWorld(t), drawHud: top => dbHud(top) });
