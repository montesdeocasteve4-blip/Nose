  // ===== Planeta Ñ9999 (the last mission): an empty desert planet. Portals open around you, soldiers and the man in the suit arrive and his scanner points at YOU: you are the last anomaly. The ones you captured (Error, Keri, the giant, the golem) come out of big portals. You cannot win the first round; when you fall the dragon stops holding back (double life, fireballs, a little faster while the rest are 10% slower). At the end they threaten the speedster and you let them capture you: you wake up in the big cell =====
  const finR2 = () => { const I = city && city.inc; return !!(I && I.fin && I.fin.r === 2 && mode === 'incursion'); };
  // ---------- the planet (painted once): dry sand, cracks, dunes, a few bones ----------
  function incPaintFin(m) {
    const y0 = INC_FY0 * 32 - 64, W0 = INC_C * 32, H0 = (INC_FY1 - INC_FY0) * 32 + 128;
    const sky = m.createLinearGradient(0, y0, 0, y0 + 90); sky.addColorStop(0, '#2a0e08'); sky.addColorStop(1, '#6a2a14'); m.fillStyle = sky; m.fillRect(0, y0, W0, H0);
    m.fillStyle = 'rgba(255,200,120,.28)'; m.beginPath(); m.arc(W0 * .25, y0 + 40, 42, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,230,170,.5)'; m.beginPath(); m.arc(W0 * .25, y0 + 40, 26, 0, 6.3); m.fill(); // a pale sun
    for (let y = INC_FY0; y < INC_FY1; y++) for (let x = 2; x < INC_C - 2; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 311, y + 29);
      if (INC_GRID[y][x] === '#') { const b = 70 + r * 20; m.fillStyle = `rgb(${b + 20},${b - 6},${b - 26})`; m.fillRect(px, py, 32, 32); m.fillStyle = 'rgba(255,220,170,.1)'; m.fillRect(px + 3, py + 3, 26, 3); m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px, py + 26, 32, 6); continue; }
      m.fillStyle = `rgb(${150 + r * 24},${108 + r * 20},${68 + r * 14})`; m.fillRect(px, py, 32, 32);
      if (r > .8) { m.strokeStyle = 'rgba(90,50,24,.35)'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(px + 2, py + 20 + r * 6); m.quadraticCurveTo(px + 16, py + 12, px + 30, py + 20 + r * 4); m.stroke(); }
      if (r < .06) { m.strokeStyle = 'rgba(60,30,14,.5)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(px + 4, py + 6); m.lineTo(px + 15, py + 14 + r * 40); m.lineTo(px + 27, py + 11); m.stroke(); }
    }
    for (let i = 0; i < 9; i++) { const cx = 90 + hash(i, 81) * (W0 - 180), cy = INC_FY0 * 32 + 40 + hash(i, 82) * (INC_FY1 - INC_FY0 - 2) * 32; if (solidAtGrid(cx, cy)) continue; m.strokeStyle = 'rgba(240,226,200,.7)'; m.lineWidth = 2.4; m.lineCap = 'round'; m.beginPath(); m.moveTo(cx - 8, cy); m.lineTo(cx + 8, cy - 3); m.moveTo(cx - 5, cy + 4); m.lineTo(cx + 6, cy + 5); m.stroke(); } // old bones: nothing alive here
    const eg = (x0, y0e, x1, y1e, a0, b0, a1, b1) => { const g = m.createLinearGradient(a0, b0, a1, b1); g.addColorStop(0, 'rgba(20,8,4,.85)'); g.addColorStop(1, 'rgba(20,8,4,0)'); m.fillStyle = g; m.fillRect(x0, y0e, x1 - x0, y1e - y0e); };
    eg(64, INC_FY1 * 32 - 80, W0 - 64, INC_FY1 * 32, 0, INC_FY1 * 32, 0, INC_FY1 * 32 - 80); eg(64, INC_FY0 * 32, 140, INC_FY1 * 32, 64, 0, 140, 0); eg(W0 - 140, INC_FY0 * 32, W0 - 64, INC_FY1 * 32, W0 - 64, 0, W0 - 140, 0);
  }
  // ---------- the floating orb (the giant, shrunk to fit this fight): it throws fireballs and rings of light ----------
  function finOrbSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(100, Math.round(bossPool(100, 40)));
    Object.assign(h, { dmgK: 1.25, finOrb: true, mini: true, title: ' ', r: 18, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, ws: 'idle', cd: 1.4, A: null, last: '', ai: finOrbAI, drawFn: finOrbDraw, onKill: finKill, dyT: 0, untouchable: true, watcher: true, charge: 0 });
    return h;
  }
  function finOrbAI(h, dt) {
    const I = city && city.inc, G = I && I.gol; if (!G) return; const d = dragon; h.t += dt; h.vx = h.vy = 0;
    if (h.dying) { h.hp = 1; h.dyT += dt; return; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; h.face = dx < 0 ? -1 : 1; if (h.ws === 'idle') return;
    const fast = h.hp < h.maxHp * .5 ? .8 : 1, A = h.A; h.charge = Math.max(0, h.charge - dt * 2);
    if (!A) {
      if (dist > 190) { h.vx = dx / dist * 40; h.vy = dy / dist * 40; } else if (dist < 130) { h.vx = -dx / dist * 40; h.vy = -dy / dist * 40; } else { h.vx = -dy / dist * 24; h.vy = dx / dist * 24; }
      h.cd -= dt; if (h.cd <= 0 && !d.dead) { h.last = h.last === 'balls' ? 'ring' : 'balls'; h.A = { k: h.last, s: 0, t: 0, a: 0 }; incSnd('warn'); } moveBody(h, dt, h.r); return;
    }
    A.t += dt; const t = A.t, done = () => { h.A = null; h.cd = (1.3 + Math.random() * .8) * fast; h.charge = 0; };
    if (A.k === 'balls') { h.charge = Math.min(1, t / .8); if (t < .6) A.a = Math.atan2(d.y - h.y, d.x - h.x); if (A.s === 0 && t >= .85 * fast) { A.s = 1; incSnd('stop'); for (let i = -1; i <= 1; i++) golRock(G, h.x, h.y - 10, A.a + i * .2, 230, incAnomDmg(.8), true, '#ff7a3a'); G.rocks[G.rocks.length - 1].fire = G.rocks[G.rocks.length - 2].fire = G.rocks[G.rocks.length - 3].fire = true; } else if (A.s === 1 && t >= 1.2) done(); }
    else { h.charge = Math.min(1, t / .9); if (A.s === 0 && t >= .9 * fast) { A.s = 1; incSnd('stop'); shake = Math.max(shake, .3); for (let i = 0; i < 12; i++) golRock(G, h.x, h.y - 10, i / 12 * 6.283, 170, incAnomDmg(.7), false, GOL_COLS[i % 3]); G.ex.push({ x: h.x, y: h.y - 10, t: 0, r: 110 }); } else if (A.s === 1 && t >= 1.3) done(); }
  }
  function finOrbDraw(h) {
    const I = city && city.inc; if (!I) return; const t = h.t || 0, al = h.dying ? Math.max(0, 1 - h.dyT / 1.6) : 1; if (al <= 0) return;
    ctx.save(); ctx.globalAlpha = al; if (h.charge > 0) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(h.x, h.y - 12, 2, h.x, h.y - 12, 30 + h.charge * 22); g.addColorStop(0, `rgba(255,190,110,${.6 * h.charge})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 12, 60, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    cmoOrbFig(h.x, h.y - 12 + Math.sin(t * 2.4) * 3, t, 1.5); ctx.restore();
    if (I.fight3 && !h.dying) { const k = Math.max(0, h.hp / h.maxHp); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 22, h.y - 52, 44, 5); ctx.fillStyle = '#c88aff'; ctx.fillRect(h.x - 21, h.y - 51, 42 * k, 3); ctx.restore(); }
  }
  // ---------- the four captured anomalies that come back for you ----------
  function finKill(h) { const I = city.inc, F = I.fin; if (h.dying) return true; h.dying = true; h.dyT = 0; h.hp = 1; h.A = null; h.charge = 0; incSnd('glitch'); shake = Math.max(shake, .5); void F; return true; }
  function finFoes() {
    const I = city.inc, K = INC_FN, F = I.fin, tune = h => { h.maxHp = h.hp = Math.max(60, Math.round(h.maxHp * .5)); h.untouchable = h.watcher = true; h.onKill = finKill; h.ws = 'idle'; F.foes.push(h); return h; };
    tune(incAnomSpawn(K.x - 150, K.y - 60)); tune(incKeriSpawn(K.x + 150, K.y - 60)); tune(finOrbSpawn(K.x - 120, K.y - 160)); tune(golSpawn(K.x + 130, K.y - 160)); I.an = null;
    const g = F.foes[3]; g.form = 'main'; g.ft = 3; g.watcher = g.untouchable = true; // (the golem is already out of the ground)
  }
  // ---------- scenes ----------
  function incStartFin() {
    const I = city.inc, K = INC_FN, C = { x: K.x, y: K.y + 40 }; I.ph = 'f0'; I.mode = 'fin'; I.titleTxt = 'PLANETA Ñ9999'; I.speedK = 1; I.cx = C.x; I.cy = C.y;
    I.gol = { rocks: [], spk: [], ex: [], dust: [], crack: 0, flee: false, mach: 0, noMach: 1, bro: [], beam: null }; I.fin = { r: 1, foes: [], aura: 0, fright: 0, won: false };
    dragon.hidden = true; dragon.x = C.x; dragon.y = C.y + 110; I.fade = 1; I.fadeTo = 0; I.flash = 0; cine = { t: 0, x: K.x, y: K.y + 10, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.4, () => { incPort([C.x, C.y + 110], 0); incSnd('open'); shake = Math.max(shake, .3); });
    W(.5, () => { dragon.hidden = false; dragon.fadeIn = 0; dragon.x = C.x; dragon.y = C.y + 110; incWalkDragon(C.x, C.y + 20, 55); });
    W(4.2, () => {}); // (nothing: a desert and nobody)
    const ring = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .3; ring.push([C.x + Math.cos(a) * 160, C.y + Math.sin(a) * 120]); }
    W(.3, () => { for (const p of ring) incPort([p[0], p[1]], 0); incSnd('open'); shake = Math.max(shake, .3); });
    ring.forEach((p, i) => W(.35, () => { const a = Math.atan2(p[1] - C.y, p[0] - C.x), q = incClamp(C.x + Math.cos(a) * 105, C.y + Math.sin(a) * 78), h = incSpawn(p[0], p[1], false, q[0], q[1], 'ready', 0); h.untouchable = h.watcher = true; }));
    W(1.2, () => { for (const p of I.ports) p.goal = 0; });
    W(.4, () => { incPort([C.x, C.y - 170], 0); incSnd('open'); });
    W(1.4, () => { incSuitSpawn(C.x, C.y - 170); const S = I.suit; S.tx = C.x; S.ty = C.y - 78; });
    W(2.0, () => { const S = I.suit; S.dev = true; I.holoOn = true; I.holoWho = S; I.holoTgt = dragon; I.holoTxt = null; I.holo = 0; I.scan = 0; incSnd('beep'); }); // (his scanner finds you: you are the anomaly)
    W(3.4, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.suit.dev = false; });
    ln(() => I.suit, '¿Recuerdas este sonido? Nunca falla.', false, .5);
    ln(() => I.suit, 'Solo nos faltaba una anomalía por capturar... y la tengo justo enfrente.', false, .7);
    ln(() => I.suit, 'Desde la primera vez que nos cruzamos supe que no había manera de derrotarte. Por eso tuve que ser paciente.', false, .8);
    ln(() => I.suit, 'Una anomalía es algo que no debería existir. Su sola presencia rompe el equilibrio de todo lo que sí existe.', false, .8);
    ln(() => I.suit, 'Créeme, no es nada personal. Solo protegemos el universo.', false, .7);
    W(.4, () => { I.bub = null; const bp = [[K.x - 150, K.y - 60], [K.x + 150, K.y - 60], [K.x - 120, K.y - 160], [K.x + 130, K.y - 160]]; for (const p of bp) { const q = incPort([p[0], p[1] + 10], 0); q.big = 1.8; } incSnd('open'); shake = Math.max(shake, .6); });
    W(1.3, () => { finFoes(); incSnd('stop'); shake = Math.max(shake, .6); I.flash = 1; });
    W(1.0, () => { for (const p of I.ports) p.goal = 0; });
    ln(() => I.suit, 'Mira quiénes vienen a despedirte. Gracias por reunir a un equipo que de verdad puede acabar contigo.', false, .7);
    W(.3, () => { I.bub = null; });
    W(.1, () => { cine = null; const F = I.fin; for (const h of F.foes) { h.untouchable = h.watcher = false; h.ws = 'chase'; h.cd = 1.2 + Math.random(); h.holdT = 1; h.dtK = 1; } I.fight3 = true; I.fight = true; for (const h of I.fs) if (h.state !== 'dead') { h.ws = 'walk'; h.cd = 1 + Math.random() * 1.6; h.untouchable = h.watcher = false; h.dmgK = .6; } F.nextW = 12 + Math.random() * 6; I.ph = 'ffight'; incGo(null); });
    incQueue(Q);
  }
  function finHurt(h) { // round 1 cannot be won: when you would fall, you stop holding back instead
    const I = city && city.inc, F = I && I.fin; if (!F || mode !== 'incursion') return false; const d = dragon;
    if (F.r === 1.5 || F.r === 3) { d.inv = Math.max(d.inv, .5); return true; } // (the cutscenes: nothing can hurt you)
    if (F.r !== 1 || d.fly || d.dead) return false;
    if (d.hp - h.dmg * (d.shieldT > 0 ? .8 : 1) * miniRes() > 1) return false;
    d.hp = 1; d.inv = 3; sfx('hurt'); finUnleash(); return true;
  }
  function finUnleash() {
    const I = city.inc, F = I.fin, d = dragon; F.r = 1.5; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.bul.length = 0; I.gol.rocks.length = 0; I.gol.spk.length = 0; incSnd('warn');
    for (const h of F.foes) h.A = null;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.7, () => { shake = Math.max(shake, .4); F.aura = .01; });
    W(1.1, () => { say('¡EL DRAGÓN HA DEJADO DE CONTENERSE!!!', '#ffd04a', true); incSnd('stop'); shake = Math.max(shake, .9); I.flash = 1; burst(d.x, d.y - 8, 40, [255, 190, 80]); shocks.push({ x: d.x, y: d.y + 8, t: 0 }); });
    W(.1, () => {
      d.maxHp *= 2; d.hp = d.maxHp; d.inv = 1.2; d.dead = false; I.speedK = 1.1; F.r = 2; F.aura = 1; d.flyCd = 0; d.hits = awakeHits(); cine = null; // (double life, a little faster, the ulti ready; the rest of the world 10% slower)
      for (const h of F.foes.concat(I.fs)) h.dtK = .9; for (const h of F.foes) h.holdT = 1;
    });
    incQueue(Q);
  }
  function finWin() { // every anomaly is down: the man is scared for a second... and then he finds your weak point
    const I = city.inc, F = I.fin, d = dragon, S = I.suit; F.won = true; F.r = 3; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.ph = 'fwin'; I.bul.length = 0; I.gol.rocks.length = 0; I.gol.spk.length = 0; I.fight3 = false; I.speedK = 1; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (txt, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(S, txt, false));
    W(.3, () => { F.fright = 1; incSnd('warn'); });
    W(1.0, () => { F.fright = 0; });
    W(1.0, () => { S.hand = 1; });
    ln('...Espera.', .5);
    ln('Ahora que lo pienso... a todas esas anomalías que capturaste jamás intentaste hacerles daño de verdad.', .8);
    ln('Te contuviste con cada una. Eso significa que te importan, aunque no lo admitas.', .7);
    ln('Si no te entregas ahora, el velocista será el primero en morir.', .9);
    W(.2, () => { I.bub = null; S.hand = 0; incTalk(2.2); });
    W(2.8, () => {});
    W(.1, () => { incCapStart(d, null, null, incResume); }); // (like every anomaly: a soldier uses his device; if none is left standing, another arrives through a portal)
    W(1e9, () => {});
    W(.5, () => { I.fadeTo = 1; });
    W(1.8, () => { try { localStorage.setItem(SK('incfin'), '1'); } catch (e) {} I.leaving = false; cine = null; travel('incops'); });
    incQueue(Q);
  }
  function finReinforce() { // every now and then two portals open and four more soldiers join the fight
    const I = city.inc, d = dragon, a0 = Math.random() * 6.283; if (I.fs.filter(h => h.state !== 'dead').length > 16) return; incSnd('open'); shake = Math.max(shake, .15);
    for (let k = 0; k < 2; k++) { const a = a0 + k * Math.PI, p = incClamp(d.x + Math.cos(a) * 190, d.y + Math.sin(a) * 140); incPort([p[0], p[1]], 0);
      for (let j = 0; j < 2; j++) { const q = incClamp(p[0] - Math.cos(a) * (70 + j * 22), p[1] - Math.sin(a) * (50 + j * 16)), h = incSpawn(p[0], p[1], false, q[0], q[1], 'walk', 0); h.inEm = 0; h.dmgK = .6; h.dtK = I.fin.r === 2 ? .9 : 1; h.cd = 1 + Math.random(); } }
  }
  function finUpdate(dt) {
    const I = city.inc, F = I.fin, d = dragon; if (!F) return;
    if (F.r === 2 && F.aura > 0 && Math.random() < dt * 24) burst(d.x + (Math.random() - .5) * 16, d.y - 6 - Math.random() * 12, 1, [255, 200, 80]);
    if ((F.r === 1 || F.r === 2) && !F.won && F.nextW !== undefined) { F.nextW -= dt; if (F.nextW <= 0) { F.nextW = 16 + Math.random() * 8; finReinforce(); } }
    if (F.foes.length === 4 && !F.won && (F.r === 1 || F.r === 2) && F.foes.every(h => h.dying)) finWin();
  }
  function finWorld(time) {
    const I = city.inc, F = I.fin, d = dragon; if (!F) return;
    ctx.save(); ctx.strokeStyle = 'rgba(255,230,190,.16)'; ctx.lineWidth = 1.4; for (let i = 0; i < 14; i++) { const x = d.x - 320 + ((time * 80 + i * 113) % 640), y = d.y - 260 + hash(i, 91) * 520; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y - 2); ctx.stroke(); } ctx.restore(); // wind
    if (F.r === 2 && !d.hidden) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(d.x, d.y - 6, 4, d.x, d.y - 6, 46); g.addColorStop(0, `rgba(255,210,100,${.35 + Math.sin(time * 9) * .1})`); g.addColorStop(1, 'rgba(255,150,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y - 6, 46, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (F.fright > 0 && I.suit) { const S = I.suit; ctx.save(); ctx.fillStyle = '#ffeaea'; ctx.strokeStyle = '#a01818'; ctx.lineWidth = 3; ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center'; ctx.strokeText('!!', S.x, S.y - 30 + Math.sin(time * 40) * 1.5); ctx.fillText('!!', S.x, S.y - 30 + Math.sin(time * 40) * 1.5); ctx.restore(); }
  }
