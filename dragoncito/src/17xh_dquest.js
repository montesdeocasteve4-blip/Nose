  // ===== The first job of the notice board: "La hija del panadero". A short road with fights and chatter, a fork (the party votes by temper), two different roads, and the bandit camp at the end =====
  const DQ_COLS = 60, DQ_END = 55;
  const DQ_TEMPER = { lia: 'bold', zeki: 'bold', pico: 'curious', nuria: 'curious', ivan: 'greedy', bruno: 'careful', marta: 'careful', tomas: 'careful', beto: 'careful', gorm: 'kind', sol: 'kind', lupe: 'kind', Lía: 'bold', Bruno: 'careful', Tomás: 'curious' }; // (how each one tends to be; the novices the guild lends you are covered by name)
  const DQ_PB = { bold: .72, greedy: .75, curious: .55, careful: .22, kind: .3 }; // the chance that each temper votes for the dark forest
  const DQ_WHY = {
    bold: { B: '¡Por el bosque! Así los pillamos por sorpresa.', A: 'Vale, el río... pero luego peleo yo primero.' },
    careful: { A: 'El río es más seguro. Odio las emboscadas.', B: 'Si hay huellas, el atajo ahorra tiempo... pero con cuidado.' },
    kind: { A: 'Se oyen quejidos por el río: alguien necesita ayuda.', B: 'Cuanto antes lleguemos a Mina, mejor.' },
    greedy: { B: 'Dicen que los bandidos esconden botín en el bosque.', A: 'En el río no hay nada que ganar... en fin, vale.' },
    curious: { B: 'Esas huellas son rarísimas, ¡quiero verlas!', A: 'Algo brilla en el agua, ¿lo habéis visto?' },
  };
  const DQ_TALK = {
    start: [['bold', '¡Una niña secuestrada! Les daremos una lección a esos bandidos.'], ['careful', 'Con calma. Los bandidos del bosque no son cualquier cosa.'], ['kind', 'Pobre Anselmo... lloraba de verdad.'], ['curious', '¿Por qué se llevarían precisamente a Mina?']],
    after: [['bold', '¡Ja! ¿Eso era un bandido? Ni calenté.'], ['careful', 'Llevaban cuchillos, y sabían que veníamos.'], ['curious', 'Mirad, este lleva pan en el bolsillo. Pan de Anselmo.'], ['greedy', 'Y una moneda de plata. Me la quedo.']],
    fork: [['any', 'Un cruce. Hay que decidir por dónde vamos.']],
    B: [['greedy', '¡Cuántas huellas! Y allí al fondo hay un cofre.'], ['careful', 'Esto huele a trampa...'], ['bold', '¡Que vengan todos!']],
    A: [['kind', 'Qué paz se respira junto al agua.'], ['curious', 'Mirad, hay peces. Y una barca vieja.']],
    boss: [['kind', '¡Aguanta, Mina! Ya vamos.'], ['bold', 'Ya casi. Se oye a alguien llorando.'], ['careful', 'Cuidado con el jefe: el de la pluma de cuervo.']],
  };
  const DQ_AMB = [{ x: 22, s: 'b' }, { x: 26, s: 'b' }, { x: 30, s: 'b' }, { x: 34, s: 'b' }, { x: 37, s: 'b' }]; // the bushes where bandits hide in the dark forest (3 wide)
  const DQ_CFG = { amb: DQ_AMB, events: [{ x: 3, k: 'talk', t: 'start' }, { x: 5.5, k: 'front', n: 2 }, { x: 9.5, k: 'talk', t: 'after' }, { x: 11.5, k: 'front', n: 3 }, { x: 14.5, k: 'talk', t: 'fork' }, { x: 17.4, k: 'fork' },
    { x: 20.6, k: 'amb', a: [0], path: 'B' }, { x: 22, k: 'amb', a: [1], path: 'B' }, { x: 24, k: 'front', n: 2, path: 'A' }, { x: 24.5, k: 'front', n: 3, path: 'B' }, { x: 26, k: 'amb', a: [2], path: 'B' }, { x: 28, k: 'talk', t: 'B', path: 'B' }, { x: 28.6, k: 'wounded', path: 'A' },
    { x: 30, k: 'amb', a: [3], path: 'B' }, { x: 33, k: 'amb', a: [4], path: 'B' }, { x: 33.5, k: 'front', n: 3, path: 'A' }, { x: 36, k: 'front', n: 3, path: 'B' }, { x: 37.5, k: 'rest', path: 'A' },
    { x: 43, k: 'talk', t: 'boss' }, { x: 44.5, k: 'front', n: 3 }, { x: 49, k: 'boss' }], stage: true, stageN: 2, ambT: .5, lvl: 3, k: 1, boss: 'cv', bossName: 'Cuervo · Jefe de los bandidos', title: '📋 Encargo: La hija del panadero', mission: 'panadero', get reward() { const p = city && city.gb && city.gb.dq && city.gb.dq.path; return p === 'B' ? 25 : 20; }, xpMul: 1.2, front: 'bd', endX: DQ_END,
    sy: x => { const p = city && city.gb && city.gb.dq && city.gb.dq.path; return x > 20 * 32 && x < 41 * 32 && p ? (p === 'A' ? 1.7 + Math.random() * 1.4 : 5.7 + Math.random() * 1.4) * 32 : (2.6 + Math.random() * 3.6) * 32; },
    get win() { const p = city && city.gb && city.gb.dq && city.gb.dq.path; return 'Cuervo cae de rodillas y los bandidos huyen. Desatas a Mina, que corre a abrazarte las piernas. ' + (p === 'A' ? 'El viajero herido del río os dejó una poción para el camino de vuelta.' : 'Por el bosque os llevasteis el botín de los bandidos y cinco de energía extra.') + ' Anselmo os espera con pan caliente... y nadie sospecha del detective.'; } };
  Object.assign(DG_K, { bd: { hp: 4.5, dmg: .9, sp: 50, r: 7, sc: 1.05 }, cv: { hp: 45, dmg: 1.1, sp: 62, r: 10, sc: 1.4 } });
  const DQ_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DQ_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 19, 6, '.'); put(20, 1, 40, 3, '.'); put(20, 5, 40, 7, '.'); put(41, 1, 58, 7, '.');
    for (const [x, y] of [[6, 2], [9, 6], [13, 3], [15, 5], [23, 1], [26, 3], [24, 5], [33, 5], [36, 2], [38, 3], [44, 3], [47, 6], [52, 7], [56, 2]]) g[y][x] = 'o'; // (bushes and rocks: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dqPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0, road = open && (x < 20 || x > 40) && y >= 3 && y <= 5;
      if (open) { const b = 62 + Math.floor(h * 14); m.fillStyle = `rgb(${b - 4},${b + 26},${b - 22})`; m.fillRect(px, py, T, T);
        for (let k = 0; k < 7; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? 'rgba(20,60,20,.28)' : 'rgba(150,190,80,.2)'; m.beginPath(); m.ellipse(px + hash(k, y * 5 + x) * T, py + hash(x * 7, y + k) * T, 1.4 + q * 2.4, 1 + q * 1.4, hash(k, x), 0, 6.3); m.fill(); }
        if (road || x < 20 && y >= 3 && y <= 5) { m.fillStyle = `rgba(160,124,76,${.62 + h * .2})`; m.fillRect(px, py + 3, T, T - 6); m.fillStyle = 'rgba(90,60,30,.35)'; m.fillRect(px, py + 10, T, 2); m.fillRect(px, py + 20, T, 2); if (h > .8) { m.fillStyle = 'rgba(120,120,110,.7)'; m.beginPath(); m.ellipse(px + 8 + h * 12, py + 14, 2.4, 1.8, 0, 0, 6.3); m.fill(); } }
        if (h < .06) { m.fillStyle = '#f0e080'; m.beginPath(); m.arc(px + 10, py + 10, 1.6, 0, 6.3); m.arc(px + 22, py + 22, 1.4, 0, 6.3); m.fill(); }
      } else { m.fillStyle = '#12301a'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 4; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#1a4a24' : '#0e2a16'; m.beginPath(); m.arc(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 8 + q * 8, 0, 6.3); m.fill(); }
        if (y > 0 && grid[y + 1] && grid[y + 1][x] === 0) { m.fillStyle = '#4a3220'; m.fillRect(px + 10 + h * 6, py + 18, 7, 14); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px + 10 + h * 6, py + 18, 2, 14); } }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T, bush = hash(x, y) > .4; m.fillStyle = 'rgba(0,0,0,.28)'; m.beginPath(); m.ellipse(px + 16, py + 25, 12, 4, 0, 0, 6.3); m.fill();
      if (bush) { for (const [ox, oy, r, c] of [[10, 19, 8, '#2a6a2a'], [21, 20, 7, '#357a30'], [15, 13, 8.5, '#3e8a36']]) { m.fillStyle = c; m.strokeStyle = '#0e2a10'; m.lineWidth = 1.2; m.beginPath(); m.arc(px + ox, py + oy, r, 0, 6.3); m.fill(); m.stroke(); } m.fillStyle = '#e8506a'; m.beginPath(); m.arc(px + 12, py + 14, 1.6, 0, 6.3); m.arc(px + 20, py + 18, 1.4, 0, 6.3); m.fill(); }
      else { m.fillStyle = '#7a7a72'; m.strokeStyle = '#1e1e1a'; m.lineWidth = 1.3; m.beginPath(); m.ellipse(px + 16, py + 20, 11, 8, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#4a8a3a'; m.beginPath(); m.ellipse(px + 15, py + 14, 8, 3.4, 0, 0, 6.3); m.fill(); } }
    // the river road (north branch): a stream crossing the path under a wooden bridge
    { const sx = 29 * T; m.fillStyle = '#3a78a8'; m.fillRect(sx, 1 * T, 2 * T, 3 * T); m.strokeStyle = 'rgba(210,235,255,.45)'; m.lineWidth = 1; for (let i = 0; i < 6; i++) { m.beginPath(); m.moveTo(sx + 6, 1 * T + 10 + i * 15); m.quadraticCurveTo(sx + 20, 1 * T + 4 + i * 15, sx + 36, 1 * T + 12 + i * 15); m.stroke(); }
      m.fillStyle = '#8a6a3a'; m.strokeStyle = '#2a1a08'; m.lineWidth = 1.4; m.fillRect(sx - 6, 2 * T - 4, 2 * T + 12, 1.6 * T); m.strokeRect(sx - 6, 2 * T - 4, 2 * T + 12, 1.6 * T); m.strokeStyle = 'rgba(0,0,0,.4)'; m.lineWidth = 1; for (let i = 1; i < 8; i++) { m.beginPath(); m.moveTo(sx - 6 + i * 9, 2 * T - 4); m.lineTo(sx - 6 + i * 9, 2 * T - 4 + 1.6 * T); m.stroke(); } m.fillStyle = '#5a3a18'; m.fillRect(sx - 6, 2 * T - 6, 2 * T + 12, 4); m.fillRect(sx - 6, 2 * T + 1.6 * T - 8, 2 * T + 12, 4); }
    // the dark forest (south branch): darker, with a few bandit props
    m.fillStyle = 'rgba(0,6,16,.34)'; m.fillRect(20 * T, 5 * T, 21 * T, 3 * T); for (const [x, y] of [[26.5, 5.4], [35.5, 6.6]]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x * T, y * T + 8, 14, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#7a5a3a'; m.strokeStyle = '#2a1a08'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(x * T - 12, y * T + 6); m.lineTo(x * T, y * T - 14); m.lineTo(x * T + 12, y * T + 6); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#1a1208'; m.beginPath(); m.moveTo(x * T - 3, y * T + 6); m.lineTo(x * T, y * T - 3); m.lineTo(x * T + 3, y * T + 6); m.closePath(); m.fill(); }
    // the fork: a signpost
    { const px = 18.3 * T, py = 4.3 * T; m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.4; m.fillRect(px - 2, py - 22, 4, 34); m.strokeRect(px - 2, py - 22, 4, 34); for (const [dy, up2, txt] of [[-20, true, 'RÍO'], [-8, false, 'BOSQUE']]) { m.fillStyle = '#d8c08a'; m.beginPath(); m.moveTo(px - 24, py + dy); m.lineTo(px + 18, py + dy); m.lineTo(px + 26, py + dy + 5); m.lineTo(px + 18, py + dy + 10); m.lineTo(px - 24, py + dy + 10); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 7px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(txt, px, py + dy + 5.4); } }
    // the bandit camp in the clearing: a fire, tents and crates
    for (const [x, y] of [[50, 2.3], [54.4, 6.2], [56.4, 2.2]]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x * T, y * T + 12, 22, 6, 0, 0, 6.3); m.fill(); m.fillStyle = '#8a3a2a'; m.strokeStyle = '#2a0e08'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(x * T - 22, y * T + 12); m.lineTo(x * T, y * T - 18); m.lineTo(x * T + 22, y * T + 12); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#1a0a06'; m.beginPath(); m.moveTo(x * T - 5, y * T + 12); m.lineTo(x * T, y * T - 4); m.lineTo(x * T + 5, y * T + 12); m.closePath(); m.fill(); }
    m.fillStyle = '#2a1a10'; m.beginPath(); m.ellipse(53 * T, 4.4 * T, 14, 6, 0, 0, 6.3); m.fill(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; m.fillStyle = '#6a6a64'; m.beginPath(); m.ellipse(53 * T + Math.cos(a) * 17, 4.4 * T + Math.sin(a) * 8, 3.4, 2.4, 0, 0, 6.3); m.fill(); }
  }
  // ---------- the people ----------
  const DQ_LOOK = { bd: { shirt: '#5a3a2a', pants: '#3a3a3a', hair: '#1a1a1a' }, cv: { shirt: '#2a2630', pants: '#1c1a22', hair: '#1a1a1a' }, vt: { shirt: '#7a8794', pants: '#3a3e48', hair: '#a8a8ae' }, ap: { shirt: '#e8e4d4', pants: '#5a4a3a', hair: '#8a5a2a' }, wl: { shirt: '#5a1a1a', pants: '#2a1c1c', hair: '#2a1a1a' }, gf: { shirt: '#2f5a3a', pants: '#2a2a2e', hair: '#b8302a' } };
  function dqBandit(x, y, sc, o) { // a human fighter by kind: bandits wear a red bandana, the chiefs have cloaks, the veteran steel armour and grey hair, the apprentices a plain white shirt
    const L = DQ_LOOK[o.k || (o.boss ? 'cv' : 'bd')];
    drawGuy(x, y, sc, { face: o.face, walk: o.walk, t: o.t, shirt: L.shirt, pants: L.pants, hair: L.hair, sword: true, real: 0, swingAng: .2 + (o.sw || 0), lying: o.lying, flash: o.flash });
    if (o.lying) return; ctx.save(); ctx.translate(x, y); ctx.scale((o.face || 1) * sc, sc);
    if (o.k === 'cv' || o.k === 'wl') { ctx.fillStyle = o.k === 'wl' ? '#3a0e0e' : '#14121a'; ctx.strokeStyle = '#000'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-5, -8); ctx.quadraticCurveTo(-11, 0, -7, 9); ctx.lineTo(-1, 6); ctx.lineTo(-1, -8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (o.k === 'cv') { ctx.strokeStyle = '#2a2a34'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-1, -15.4); ctx.quadraticCurveTo(-6, -22, -3, -26); ctx.stroke(); ctx.fillStyle = '#2a2a34'; ctx.beginPath(); ctx.moveTo(-3, -26); ctx.lineTo(-6.4, -24); ctx.lineTo(-3.4, -22.4); ctx.closePath(); ctx.fill(); }
    if (o.k === 'vt') { ctx.fillStyle = '#c8ced6'; ctx.strokeStyle = '#2a2e36'; ctx.lineWidth = .8; ctx.beginPath(); ctx.roundRect(-4.4, -9.2, 8.8, 10, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9aa4b0'; ctx.fillRect(-4.8, -9.6, 3.2, 2.6); ctx.fillRect(1.6, -9.6, 3.2, 2.6); ctx.fillStyle = '#7a8794'; ctx.fillRect(-4.6, -13.6, 9.2, 2.4); }
    if (o.k === 'wl') { ctx.fillStyle = '#8a8a94'; ctx.strokeStyle = '#1a1a20'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-4.8, -11); ctx.lineTo(-4.8, -15.6); ctx.lineTo(4.8, -15.6); ctx.lineTo(4.8, -11); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8e0c8'; ctx.beginPath(); ctx.moveTo(-4.8, -15); ctx.lineTo(-7.4, -19.6); ctx.lineTo(-3, -16); ctx.closePath(); ctx.moveTo(4.8, -15); ctx.lineTo(7.4, -19.6); ctx.lineTo(3, -16); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (o.k === 'gf') { ctx.fillStyle = '#1a1a22'; ctx.strokeStyle = '#000'; ctx.lineWidth = .8; ctx.beginPath(); ctx.ellipse(.2, -14.2, 8.4, 2, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-5.4, -14.2); ctx.lineTo(0, -21); ctx.lineTo(5.6, -14.2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8c850'; ctx.beginPath(); ctx.arc(0, -16, 1.2, 0, 6.3); ctx.fill(); ctx.fillStyle = '#0c0c10'; ctx.beginPath(); ctx.arc(2.2, -10.6, 1.7, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#0c0c10'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-3.6, -12.6); ctx.lineTo(5, -9.6); ctx.stroke(); ctx.strokeStyle = '#c8ced6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(6.6, -3); ctx.lineTo(9.4, -3); ctx.quadraticCurveTo(11.6, -3, 11.6, -.4); ctx.stroke(); ctx.fillStyle = '#e8c850'; for (const by of [-7, -4.4]) { ctx.beginPath(); ctx.arc(-1.6, by, .8, 0, 6.3); ctx.fill(); } }
    if (o.k === 'bd' || o.k === 'cv') { ctx.fillStyle = '#c8302a'; ctx.fillRect(-4.6, -13.2, 9.2, 2.2); ctx.fillRect(-5.6, -12.2, 2, 3.4); }
    ctx.restore();
  }
  function dqDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', boss = h.dgg === 'cv' || h.dgg === 'vt' || h.dgg === 'wl', kd = h.skin || h.dgg;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9 * K.sc, 7 * K.sc, 2.6 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && (h.ws === 'dash')) for (let g = 1; g <= 3; g++) { ctx.save(); ctx.globalAlpha = .2 / g * 2; dqBandit(x - Math.cos(h.da) * 9 * g, y - Math.sin(h.da) * 9 * g, K.sc, { face: h.face, walk: true, t: h.t * 3, boss: true, k: kd }); ctx.restore(); }
    if (boss && h.ws === 'die' && Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0); dqBandit(x, y, K.sc, { k: kd, face: h.face, walk: !!h.walk && h.ws === 'walk', t: h.t * 1.7, sw: h.sw || 0, boss, flash: h.hurtFlash > 0, lying: dead || (h.ws === 'die' && h.lt > .5) }); ctx.restore();
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 16; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 18, bw, 2.6); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 18, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 6 * K.sc, 9 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function dqBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('cv', 54 * 32, 4.2 * 32, false); h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; cine = { t: 0, x: 50 * 32, y: 4.2 * 32, len: 2 }; if (G.dq && G.dq.path === 'A') { h.hp = h.maxHp = Math.round(h.maxHp * .8); setTimeout(() => say('🩹 El viajero te lo dijo: Cuervo está herido de antes', '#bff0c8', true), 1400); } dsSnd('crack');
    setTimeout(() => say('🪶 ¡Cuervo, el jefe de los bandidos!', '#d8d0e8', true), 300);
  }
  function dqBossSpawn(kind, x, y, hp, name, nocine) { // a human boss (any kind that uses the same AI)
    const G = city.gb; if (G.boss) return null; const h = dgSpawn(kind, x, y, false); if (hp) h.maxHp = h.hp = hp; h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; if (!nocine) cine = { t: 0, x: x - 4 * 32, y, len: 2 }; dsSnd('crack'); setTimeout(() => say(name, '#d8d0e8', true), 300); return h;
  }
  function dqBossAI(h, dt) { // quick and sly: circles you, throws knives, charges and, hurt, calls two more bandits
    const G = city.gb, t = dgTarget(h), K = DG_K[h.dgg]; h.wt += dt; h.cdD = (h.cdD === undefined ? 2.5 : h.cdD) - dt; h.cdT = (h.cdT === undefined ? 3 : h.cdT) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.4) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws !== 'dash') h.face = dx < 0 ? -1 : 1;
    if (h.hp < h.maxHp * .5 && !h.called && h.ws === 'walk') { h.called = true; for (const s of [-1, 1]) dgSpawn(K.sum || 'bd', h.x + s * 36, h.y + (Math.random() - .5) * 30, false); burst(h.x, h.y - 6, 12, [200, 190, 220]); dsSnd('warn'); }
    switch (h.ws) {
      case 'walk': { const orb = Math.sin(h.t * 1.8), want = dist > 40 ? 1 : dist < 24 ? -.5 : 0, sp = K.sp * rage; dsMove(h, (ux * want * sp - uy * orb * sp * .5) * dt, (uy * want * sp + ux * orb * sp * .5) * dt); h.walk = true;
        if (h.cdA <= 0 && dist < 28) { h.ws = 'wind'; h.wt = 0; h.hit = false; }
        else if (h.cdD <= 0 && dist > 50 && dist < 190) { h.ws = 'dashW'; h.wt = 0; h.da = Math.atan2(uy, ux); dsSnd('warn'); }
        else if (h.cdT <= 0 && dist > 70 && dist < 240) { h.ws = 'throwW'; h.wt = 0; dsSnd('warn'); }
        break; }
      case 'wind': h.sw = -1.2 * Math.min(1, h.wt / .3); if (h.wt > .34) { h.ws = 'swing'; h.wt = 0; dsSnd('swish'); } break;
      case 'swing': h.sw = -1.2 + 2.4 * Math.min(1, h.wt / .12); if (!h.hit && h.wt > .06) { h.hit = true; if (Math.hypot(t.x - h.x, t.y - 4 - h.y) < 32) dgHit(t, K.dmg, h); } if (h.wt > .24) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdA = .9 / rage; } break;
      case 'dashW': h.walk = false; h.sw = -.8; if (h.wt > .45 / rage) { h.ws = 'dash'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'dash': dsMove(h, Math.cos(h.da) * 300 * dt, Math.sin(h.da) * 300 * dt); h.sw = 1.2; if (!h.hit && Math.hypot(t.x - h.x, t.y - 4 - h.y) < 24) { h.hit = true; dgHit(t, K.dmg, h); } if (h.wt > .28) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdD = 3 / rage + Math.random(); h.cdA = .3; } break;
      case 'throwW': h.walk = false; h.sw = -.7; if (h.wt > .4) { for (const a of [-.2, .2]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 8, y: h.y - 8, vx: Math.cos(ang) * 150, vy: Math.sin(ang) * 150, t: 0, rot: 0, knife: true, dmg: K.dmg * .5 }); } dsSnd('swish'); h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdT = 3.4 / rage; h.cdA = Math.max(h.cdA || 0, .4); } break;
    }
  }
  // ---------- chatter, the vote and the two roads ----------
  const dqTemper = a => DQ_TEMPER[a.pid] || DQ_TEMPER[a.name] || 'careful';
  function dqSay(set) { // some lines, one every couple of seconds and without stopping the game
    const G = city.gb, Q = G.dq.q, alive = G.al.filter(a => !a.dead), used = new Set(); if (!alive.length) return;
    for (const [tp, txt] of DQ_TALK[set]) { const who = tp === 'any' ? alive[Math.floor(Math.random() * alive.length)] : alive.find(a => dqTemper(a) === tp && !used.has(a)); if (who && Q.length < 3) { used.add(who); Q.push({ a: who, txt }); } }
  }
  function dqTalk(e) { dqSay(e.t); }
  function dqRest() { const G = city.gb; for (const a of G.al) { if (!a.dead) a.hp = Math.min(a.maxHp, a.hp + a.maxHp * .3); } dragon.hp = Math.min(dragon.maxHp, dragon.hp + dragon.maxHp * .3); burst(dragon.x, dragon.y - 6, 12, [255, 200, 120]); say('🔥 Un respiro junto al fuego: el grupo recupera un poco de vida', '#ffd9a0', true); dqSay('A'); }
  function dqUpdate(dt) {
    const G = city.gb, D = G.dq; if (!D) return; D.t += dt; if (D.q.length && D.t >= D.next) { const L = D.q.shift(); if (!L.a.dead) L.a.say = { txt: L.txt, t: 0, life: 2.8 }; D.next = D.t + 2.4; }
    if (D.chest && !D.chest.open && !dragon.dead && Math.hypot(dragon.x - D.chest.x, dragon.y - D.chest.y) < 24) { D.chest.open = true; DS.orbs += 8; dsSave(); dsSnd('chirp'); burst(D.chest.x, D.chest.y - 6, 16, [255, 220, 90]); say('💰 ¡Cofre de los bandidos! +8 ◆ de energía', '#ffe08a', true); }
    if (D.trav && !D.trav.helped && Math.hypot(dragon.x - D.trav.x, dragon.y - D.trav.y) < 60 && !heroes.some(h => h.dgg && h.state !== 'dead' && !h.hide && Math.hypot(h.x - D.trav.x, h.y - D.trav.y) < 160)) { D.trav.helped = true; D.trav.say = '¡Gracias! Me robaron todo. Llevan a la niña al claro del este. Tomad esto.'; D.trav.st = 0;
      for (const a of G.al) { a.dead = false; a.hp = a.maxHp; } dragon.hp = dragon.maxHp; DS.pot.r = Math.min(3, (DS.pot.r | 0) + 1); dsSave(); dsSnd('chirp'); burst(dragon.x, dragon.y - 6, 14, [120, 255, 160]); say('🌿 Ayudas al viajero: todo el grupo se recupera y te da una poción', '#bff0c8', true); dqSay('after'); }
    if (D.trav && D.trav.say) { D.trav.st += dt; if (D.trav.st > 4) D.trav.say = null; }
  }
  function dqWounded() { const G = city.gb; G.dq.trav = { x: 32.8 * 32, y: 2.5 * 32, helped: false, say: null, st: 0 }; G.dq.q.push({ a: G.al.find(a => !a.dead) || G.al[0], txt: '¿Veis eso? Alguien está herido junto al puente.' }); }
  const dqVote = document.createElement('div'); dqVote.id = 'dqVote'; document.body.appendChild(dqVote);
  { const css = document.createElement('style'); css.textContent = `#dqVote { position: fixed; inset: 0; z-index: 68; display: none; align-items: center; justify-content: center; background: rgba(4,8,6,.72); font-family: Georgia, serif; animation: dsAnnIn .25s both } #dqVote .dtBox { width: min(94vw, 380px) } .dqCh { display: flex; gap: 8px; margin: 6px 0 } .dqCh button { flex: 1; padding: 9px 6px; border-radius: 12px; border: 2px solid #8a5a2a; background: #f6ecc8; color: #3a2208; font: bold 13px Georgia, serif; text-align: center } .dqCh button small { display: block; font: 11px Georgia, serif; color: #6a4a2a; margin-top: 3px } .dqCh button.win { border-color: #2f7a2a; background: #d8f0c8 } .dqV { display: flex; gap: 8px; align-items: center; padding: 5px 7px; margin-bottom: 4px; border-radius: 9px; background: #fbf3dc; border: 1.5px solid #9a7a4a; font-size: 12px } .dqV b { min-width: 52px } .dqV i { font-style: normal; font-weight: bold; padding: 1px 8px; border-radius: 99px; color: #fff; background: #3a78a8 } .dqV i.B { background: #2a5a3a } .dqV span { flex: 1; font-style: italic; color: #4a3a2a }`; document.head.appendChild(css); }
  function dqVoteBox(C, cb) { // a vote of the party: each member votes by temper (with a fixed chance for each), you break the tie. C = { title, sub, A: {n, d}, B: {n, d}, pB: {temper: chance of voting B}, why: {temper: {A, B}} }
    const G = city.gb, al = G.al.filter(a => !a.dead); resetJoy(); fireHeld = false; shopOpen = true;
    const votes = al.map(a => { const tp = dqTemper(a), v = Math.random() < (C.pB[tp] ?? .5) ? 'B' : 'A'; return { a, v, why: C.why[tp][v] }; });
    const render = pick => {
      const nA = votes.filter(x => x.v === 'A').length + (pick === 'A' ? 1 : 0), nB = votes.filter(x => x.v === 'B').length + (pick === 'B' ? 1 : 0), win = pick ? (nA > nB ? 'A' : nB > nA ? 'B' : pick) : null;
      dqVote.innerHTML = `<div class="dtBox"><h3>${C.title}</h3><div class="sub">${C.sub}</div>
        <div class="dqCh"><button data-p="A" class="${win === 'A' ? 'win' : ''}" ${pick ? 'disabled' : ''}>${C.A.n}<small>${C.A.d}</small></button><button data-p="B" class="${win === 'B' ? 'win' : ''}" ${pick ? 'disabled' : ''}>${C.B.n}<small>${C.B.d}</small></button></div>
        ${votes.map(x => `<div class="dqV"><b>${x.a.name}</b><i class="${x.v}">${x.v === 'A' ? C.A.s : C.B.s}</i><span>“${x.why}”</span></div>`).join('')}
        ${pick ? `<div class="dqV"><b>Tú</b><i class="${pick}">${pick === 'A' ? C.A.s : C.B.s}</i><span>Votos: ${C.A.s} ${nA} · ${C.B.s} ${nB} → <b style="min-width:0">${win === 'A' ? C.A.s : C.B.s}</b></span></div><button class="btn" id="dqGo">¡Vamos!</button>` : '<div class="foot">Elige tu voto.</div>'}</div>`;
      for (const b of dqVote.querySelectorAll('[data-p]')) b.addEventListener('click', () => render(b.dataset.p));
      const go = dqVote.querySelector('#dqGo'); if (go) go.addEventListener('click', () => { dqVote.style.display = 'none'; shopOpen = false; cb(win); });
    };
    render(null); dqVote.style.display = 'flex';
  }
  function dqFork() {
    dqVoteBox({ title: '🔀 Un cruce en el camino', sub: 'El grupo opina según su carácter. Tu voto desempata.', pB: DQ_PB, why: DQ_WHY,
      A: { n: '🌉 Sendero del río', s: 'Río', d: 'Tranquilo: un viajero herido, un respiro junto al fuego y una pista sobre el jefe.' }, B: { n: '🌲 Bosque oscuro', s: 'Bosque', d: 'Peligroso: emboscadas entre los arbustos, pero hay un cofre y más recompensa.' } }, p => dqChoose(p));
  }
  function dqChoose(p) { // the other road is closed with fallen logs
    const G = city.gb; G.dq.path = p; const rows = p === 'A' ? [5, 6, 7] : [1, 2, 3]; for (const y of rows) { grid[y][20] = 1; grid[y][21] = 1; } shake = Math.max(shake, .4); dsSnd('crack'); burst(20.8 * 32, (rows[1] + .5) * 32, 20, [150, 110, 70]);
    if (p === 'B') G.dq.chest = { x: 39.6 * 32, y: 6.4 * 32, open: false }; say(p === 'A' ? '🌉 Vais por el sendero del río' : '🌲 Os adentráis en el bosque oscuro', '#cfe8ff', true);
  }
  function dqEnter() { dgEnter(); cine = null; city.gb.dq = { path: null, q: [], t: 0, next: 0, chest: null, trav: null }; setTimeout(() => say('📋 Encargo: encuentra a Mina, la hija del panadero', '#ffe9b0', true), 500); }
  function dqGround(time) { // the logs that close the road you did not take, and the bushes where the bandits wait
    const G = city && city.gb, D = G && G.dq; if (!D) return;
    if (D.path === 'B') for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = 7.5 * 32; ctx.save(); if (a.st !== 'open') { ctx.translate(a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0, 0); for (const [ox, oy, r, c] of [[-26, 3, 12, '#1f5a24'], [-8, -3, 13, '#2a6a2c'], [12, 2, 13, '#235e26'], [28, -1, 11, '#2a6a2c']]) { ctx.fillStyle = c; ctx.strokeStyle = '#0a2010'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(px + ox, py + oy, r, 0, 6.3); ctx.fill(); ctx.stroke(); } } else { ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (const [ox, oy] of [[-26, 5], [-8, 8], [12, 6], [28, 4]]) { ctx.beginPath(); ctx.moveTo(px + ox - 6, py + oy); ctx.lineTo(px + ox + 6, py + oy - 3); ctx.stroke(); } } ctx.restore(); }
    if (!D.path) return; const rows = D.path === 'A' ? [5, 6, 7] : [1, 2, 3];
    for (const y of rows) for (let i = 0; i < 2; i++) { const px = (20 + i) * 32, py = y * 32; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(px + 1, py + 22, 31, 7); for (const [oy, c] of [[4, '#6a4a28'], [14, '#7a5630'], [24, '#5a3c1e']]) { ctx.fillStyle = c; ctx.strokeStyle = '#1e1208'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(px + 1, py + oy - 3, 30, 9, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c8a070'; ctx.beginPath(); ctx.ellipse(px + 29, py + oy + 1.5, 2.2, 3.4, 0, 0, 6.3); ctx.fill(); } ctx.restore(); }
  }
  function dqWorld(time) {
    const G = city && city.gb, D = G && G.dq; if (!D) return;
    if (D.chest) { const c = D.chest; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(c.x, c.y + 9, 11, 3.6, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#7a4a24'; ctx.strokeStyle = '#1e1208'; ctx.lineWidth = 1.4; ctx.fillRect(c.x - 9, c.y - 5, 18, 12); ctx.strokeRect(c.x - 9, c.y - 5, 18, 12); ctx.fillStyle = c.open ? '#1e1208' : '#8e5a2c'; ctx.beginPath(); ctx.moveTo(c.x - 9, c.y - 5); ctx.quadraticCurveTo(c.x, c.open ? -2 + c.y - 18 : c.y - 14, c.x + 9, c.y - 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8c850'; ctx.fillRect(c.x - 1.5, c.y - 3, 3, 4); if (!c.open) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(c.x, c.y - 4, 1, c.x, c.y - 4, 20); g.addColorStop(0, `rgba(255,220,90,${.4 + .15 * Math.sin(time * 4)})`); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y - 4, 20, 0, 6.3); ctx.fill(); } ctx.restore(); }
    if (D.trav) { const v = D.trav; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(v.x, v.y + 9, 8, 2.6, 0, 0, 6.3); ctx.fill(); drawGuy(v.x, v.y, 1.1, { face: -1, walk: false, t: 0, shirt: '#7a8a5a', pants: '#4a3a2a', hair: '#7a5a3a', sword: false, real: 0, lying: !v.helped }); if (!v.helped) { ctx.fillStyle = '#f2f2f2'; ctx.fillRect(v.x - 4, v.y - 2, 8, 3); ctx.fillStyle = '#d8382a'; ctx.fillRect(v.x - 1, v.y - 3, 2, 5); } ctx.restore(); if (v.say) dsBubble(v.x, v.y - 22, v.say); }
    // Mina, tied to a post in the camp (free once the chief falls)
    { const x = 57 * 32, y = 4.2 * 32, free = G.bossDown; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 8, 2.6, 0, 0, 6.3); ctx.fill(); if (!free) { ctx.fillStyle = '#5a3a1c'; ctx.fillRect(x + 7, y - 16, 4, 26); } dsFemBack(x, y, 1, -1, { hs: 'pony', hair: '#c8782a' }); drawGuy(x, y, 1, { face: -1, walk: false, t: 0, shirt: '#e8c86a', pants: '#8a4a3a', hair: '#c8782a', sword: false, real: 0 }); if (!free) { ctx.strokeStyle = '#b8a070'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 5, y - 4); ctx.lineTo(x + 8, y - 2); ctx.moveTo(x - 5, y + 1); ctx.lineTo(x + 8, y + 3); ctx.stroke(); } else if (Math.sin(time * 6) > 0) { ctx.fillStyle = '#fff'; ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; ctx.fillText('¡Gracias!', x, y - 22); } ctx.restore(); }
  }
  registerMap({ id: 'dquest', challenge: true, hidden: true, name: 'El camino del bosque', label: 'El camino del bosque', ico: '🥖', boss: 'Cuervo', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DQ_MAP, paint: m => dqPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '🥖 El camino del bosque', bg: '#06100a',
    torches: () => [[3, 2.2], [14, 6.2], [19, 2.2], [30, 2.2], [36, 6.6], [41.4, 2.2], [53, 4.4], [57, 2], [57, 6.6]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(6,16,12,.5)', onEnter: () => dqEnter(), update: dt => { dgUpdate(dt); dqUpdate(dt); }, drawGround: t => dqGround(t), drawWorld: t => { dgWorld(t); dqWorld(t); }, drawHud: top => dgHud(top) });

  // ---------- small talks between two members, now and then (nothing about dungeons: they work anywhere) ----------
  const DQ_PAIR = {
    'bold|careful': [['¡Venga, sin miedo! Esto está chupado.', '¿Chupado? Eso mismo dijiste la última vez...'], ['A mí me da igual cuántos sean.', 'A mí no. Alguien tiene que contarlos.']],
    'bold|curious': [['¿Peleamos primero y preguntamos luego?', 'Mejor al revés: así sé a quién pego.']],
    'bold|greedy': [['Si ganas tú, ¿repartimos el botín?', 'Si gano yo, me quedo con la gloria.'], ['Apuesto lo que quieras a que yo gano más.', 'Yo apuesto... pero por adelantado.']],
    'bold|kind': [['Yo me encargo de los duros.', 'Y yo de que no te hagan daño.'], ['¡Corre más, que no te alcanzo!', 'Ve con cuidado, ¿quieres?']],
    'careful|curious': [['¿Por qué tocas todo lo que ves?', 'Porque todo es interesante. Mira, esto...'], ['Anota por dónde vamos, por si acaso.', 'Ya lo hice. Y dibujé un mapa.']],
    'careful|greedy': [['Cuenta las monedas luego, no ahora.', 'Contar es sagrado. Dos veces mejor.']],
    'careful|kind': [['¿Has comido algo hoy?', 'Un poco. Tú siempre tan atento, ¿eh?'], ['Guarda fuerzas, que queda camino.', 'Lo sé. Gracias por cuidarme.']],
    'curious|greedy': [['¿Y si hay un tesoro por aquí?', 'Si lo hay, el mapa me lo quedo yo.']],
    'curious|kind': [['¿Sabías que los lobos cantan de noche?', 'No lo sabía. Cuéntame más.']],
    'greedy|kind': [['Dime que no vas a regalar tu parte otra vez.', 'Solo si alguien la necesita.']],
    same: [['Qué bien se está con este equipo.', 'Sí. Se nota que nos entendemos.'], ['¿Seguimos igual?', 'Como siempre. Juntos.']],
  };
  const DQ_DIRECT = [
    ['{b}, ¿te acuerdas de cuando nos conocimos?', 'Claro que sí, {a}. Qué tiempos.'], ['{b}, ¿me prestas un poco de agua?', 'Toma, {a}. Pero luego me invitas a algo.'],
    ['Oye {b}, tienes algo en el pelo.', '¿Dónde? ...¡{a}, me has engañado!'], ['{b}, ¿cuál es tu mayor miedo?', 'Las arañas grandes. ¿Y el tuyo, {a}?'],
    ['{b}, si pudieras comer algo ahora, ¿qué sería?', 'Un guiso, seguro. ¿Y tú, {a}?'], ['¿Cuántos años llevas en esto, {b}?', 'Los suficientes, {a}. Los suficientes.'],
    ['{b}, gracias por cubrirme antes.', 'Para eso estamos, {a}.'], ['{b}, ¿tú crees que el detective es de fiar?', 'Tiene un sombrero muy raro, {a}. Pero sí.'],
    ['{b}, ¿qué harás con tu parte del pago?', 'Ahorrar. ¿Y tú, {a}?'], ['{b}, ¿y si algún día montamos nuestro propio gremio?', 'Ja, {a}. Ya lo tenemos.'],
    ['{b}, ¿duermes bien últimamente?', 'Regular, {a}. Sueño con pan.'], ['Cuéntame un chiste, {b}.', 'Un aventurero entra en una taberna... y ya, {a}, no recuerdo más.'],
  ];
  const DQ_PRANK = [['¡Pum! Solo para asustarte.', '¿Verdad que te engañé?'], ['¡Te pillé! No te dolió, ¿eh?', 'Sabía que picarías.'], ['¡Cuidado, un bicho gigante!', '(Era mi dedo.)'], ['¡Zas! Tenías cara de despistado.', 'Ja ja, no me mires así.']];
  function dgBanterTick(dt) {
    const G = city && city.gb; if (!G || G.win || G.lost) return; const B = G.bn || (G.bn = { t: 12 + Math.random() * 10, q: [], nx: 0 });
    if (B.q.length) { B.nx -= dt; if (B.nx <= 0) { const L = B.q.shift(); if (!L.a.dead) L.a.say = { txt: L.txt, t: 0, life: 2.6 }; B.nx = 2.5; } return; }
    B.t -= dt; if (B.t > 0) return; B.t = 18 + Math.random() * 14;
    const al = G.al.filter(a => !a.dead && !a.say); if (al.length < 2) return;
    if (heroes.some(h => h.dgg && h.state !== 'dead' && !h.hide && !h.intro && al.some(a => Math.hypot(a.x - h.x, a.y - h.y) < 190))) { B.t = 6; return; } // (only when it is calm)
    B.pt = (B.pt || 0) - 1; const d = dragon;
    if (!d.dead && Math.random() < .16 && B.pt <= 0) { const p = al.find(a => Math.hypot(a.x - d.x, a.y - d.y) < 110); if (p) { B.pt = 4; const T = DQ_PRANK[Math.floor(Math.random() * DQ_PRANK.length)]; p.ws = 'swing'; p.wt = 0; p.hit = true; p.tg = null; p.vx = p.vy = 0; p.face = d.x < p.x ? -1 : 1; dsSnd('swish'); floatTxt(d.x, d.y - 26, '¡¿?!'); B.q.push({ a: p, txt: T[0] }, { a: p, txt: T[1] }); B.nx = 0; return; } } // (a rare prank: a swing that does no damage)
    const a = al[Math.floor(Math.random() * al.length)], rest = al.filter(x => x !== a), b = rest[Math.floor(Math.random() * rest.length)], ta = dqTemper(a), tb = dqTemper(b), key = ta === tb ? 'same' : [ta, tb].sort().join('|'), direct = Math.random() < .55, pool = direct ? DQ_DIRECT : (DQ_PAIR[key] || DQ_PAIR.same), T = pool[Math.floor(Math.random() * pool.length)];
    const first = direct || ta === tb || key.split('|')[0] === ta ? a : b, second = first === a ? b : a, sub = t => t.replace(/\{b\}/g, second.name).replace(/\{a\}/g, first.name); B.q.push({ a: first, txt: sub(T[0]) }, { a: second, txt: sub(T[1]) }); B.nx = 0;
  }
