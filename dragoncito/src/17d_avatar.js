  // ===== After Wukong: the golden hand really falls, you and Wukong hold it up together, and Buddha's AVATAR (a golden luohan) is beaten... and runs away, trying not to show it is afraid =====
  // The avatar is not Buddha: it is what Buddha sends when he does not want to come himself. Wukong then treats YOU as the monk who freed him: he kneels to you, and says goodbye to go on west without a monk.

  // ---------- the avatar's body: a standing golden monk with a halo, saffron robe, orbiting seals. c: { x, y, face, sc, hover, arm (0..1: how high the right hand is), open (eyes), fear (0..1), flash, t } ----------
  function budaAvBody(c, time) {
    const S = c.sc || 2, fl = !!c.flash, G = col => fl ? '#fff' : col, gold = G('#ffd34a'), goldD = '#a87a10', gold2 = G('#f0b030'), robe = G('#e8742a'), robeD = '#8a3a10', inner = G('#f6c040'), hair = G('#2a3a6a'), fear = c.fear || 0, jit = fear ? Math.sin(time * 60) * fear * .9 : 0;
    ctx.save(); ctx.translate(c.x, c.y); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 14 * S, Math.max(3, 17 * S * (1 - Math.min(60, c.hover || 0) * .008)), 4.4 * S, 0, 0, 6.3); ctx.fill();
    ctx.scale(S * (c.face || 1), S); ctx.translate(jit, -(c.hover || 0)); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // the halo and its wheel of light, behind everything
    ctx.save(); ctx.translate(0, -30); ctx.globalCompositeOperation = 'lighter'; { const g = ctx.createRadialGradient(0, 0, 3, 0, 0, 30); g.addColorStop(0, 'rgba(255,236,160,.6)'); g.addColorStop(1, 'rgba(255,210,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 6.3); ctx.fill(); }
    ctx.rotate(time * (fear ? 1.6 : .35)); ctx.strokeStyle = 'rgba(255,226,130,.75)'; ctx.lineWidth = 1.2; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.lineTo(Math.cos(a) * (k % 2 ? 22 : 26), Math.sin(a) * (k % 2 ? 22 : 26)); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = '#e0a820'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, -30, 17, 0, 6.3); ctx.stroke(); ctx.strokeStyle = goldD; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(0, -30, 14.6, 0, 6.3); ctx.stroke();
    // robe skirt
    ctx.fillStyle = robe; ctx.strokeStyle = robeD; ctx.lineWidth = 1.2; const sw = Math.sin(time * 2) * 1; ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(9, -4); ctx.quadraticCurveTo(14 + sw, 5, 16 + sw, 13); ctx.lineTo(-16 + sw, 13); ctx.quadraticCurveTo(-14 + sw, 5, -9, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(138,58,16,.6)'; ctx.lineWidth = .8; for (const x of [-8, -3, 3, 8]) { ctx.beginPath(); ctx.moveTo(x * .7, -3); ctx.quadraticCurveTo(x * 1.2 + sw * .5, 6, x * 1.5 + sw, 12.5); ctx.stroke(); }
    ctx.fillStyle = gold2; ctx.fillRect(-16 + sw, 12, 32, 1.6); // gold hem
    // torso: bare gold chest, the saffron kasaya across one shoulder with a gold trim
    ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(-9.5, -19, 19, 17, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = robe; ctx.strokeStyle = robeD; ctx.beginPath(); ctx.moveTo(-9.5, -17); ctx.lineTo(-2, -19); ctx.lineTo(9.5, -4); ctx.lineTo(9.5, -2); ctx.lineTo(-9.5, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = G('#ffd34a'); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-2, -19); ctx.lineTo(9.5, -4); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.beginPath(); ctx.ellipse(4, -14, 2, 3.6, .3, 0, 6.3); ctx.fill();
    // far arm: hangs down holding prayer beads
    ctx.strokeStyle = goldD; ctx.lineWidth = 5.4; ctx.beginPath(); ctx.moveTo(-9, -16); ctx.lineTo(-13, -7); ctx.lineTo(-11, 2); ctx.stroke(); ctx.strokeStyle = gold; ctx.lineWidth = 3.6; ctx.stroke();
    ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-11, 3.4, 2.8, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a3a14'; for (let k = 0; k < 7; k++) { const a = k / 6; ctx.beginPath(); ctx.arc(-11 - 2 + Math.sin(a * 3.1) * 3, 5 + a * 9, 1.3, 0, 6.3); ctx.fill(); }
    // near arm: the palm that falls on the world
    { const a = c.arm || 0, ex = 15 + a * 1, ey = -12 - a * 7, hx = 19.5, hy = -18 - a * 18; ctx.strokeStyle = goldD; ctx.lineWidth = 5.6; ctx.beginPath(); ctx.moveTo(9, -16); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke(); ctx.strokeStyle = gold; ctx.lineWidth = 3.8; ctx.stroke();
      if (a > .55) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(hx, hy - 3, 1, hx, hy - 3, 16); g.addColorStop(0, 'rgba(255,240,170,.8)'); g.addColorStop(1, 'rgba(255,210,90,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy - 3, 16, 0, 6.3); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(hx, hy - 1, 4.4, 0, 6.3); ctx.fill(); ctx.stroke(); for (let k = -1.5; k <= 1.5; k++) { ctx.beginPath(); ctx.roundRect(hx + k * 2.3 - 1, hy - 10.5 - (Math.abs(k) < 1 ? 1.2 : 0), 2.2, 7.4, 1.1); ctx.fill(); ctx.stroke(); } }
    // head: long earlobes, ushnisha with blue curls, the urna, closed eyes (open and white when he fights) and a calm mouth
    ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1; ctx.fillRect(-2.6, -24, 5.2, 4); for (const m of [-1, 1]) { ctx.beginPath(); ctx.ellipse(m * 7.4, -28, 1.8, 4.8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(0, -30, 7.2, 7.8, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hair; ctx.strokeStyle = '#141c3a'; ctx.beginPath(); ctx.arc(0, -31.4, 7.4, Math.PI * 1.03, Math.PI * 1.97); ctx.quadraticCurveTo(0, -36, -7.4, -32); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -38.6, 3.6, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4a5c96'; for (const [x, y] of [[-5, -35.4], [-2, -36.6], [1.4, -36.8], [4.6, -35.6], [-1, -40], [1.2, -39]]) { ctx.beginPath(); ctx.arc(x, y, 1, 0, 6.3); ctx.fill(); } ctx.fillStyle = G('#ff3a2a'); ctx.beginPath(); ctx.arc(0, -32.4, .95, 0, 6.3); ctx.fill();
    const op = c.open || fear; ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = 1.1;
    for (const m of [-1, 1]) { const ex = m * 3, ey = -29.6; if (op) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 2.3, fear ? 2.6 : 1.7, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = fear ? '#1a1208' : G('#ffd34a'); ctx.beginPath(); ctx.arc(ex + (fear ? Math.sin(time * 40) * .5 : 0), ey, fear ? .75 : 1, 0, 6.3); ctx.fill(); } else { ctx.beginPath(); ctx.arc(ex, ey, 1.8, .25, Math.PI - .25); ctx.stroke(); } ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(ex, ey - 1.1, 2.7, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); ctx.lineWidth = 1.1; }
    if (fear) { ctx.beginPath(); ctx.moveTo(-2.6, -25.6); ctx.quadraticCurveTo(0, -24.2 - Math.sin(time * 30) * .3, 2.6, -25.6); ctx.stroke(); for (let k = 0; k < 2; k++) { const q = (time * 1.6 + k * .5) % 1; ctx.fillStyle = `rgba(190,230,255,${1 - q})`; ctx.beginPath(); ctx.moveTo(6.4 - k * 13, -35 + q * 6); ctx.quadraticCurveTo(8.6 - k * 17, -31 + q * 6, 6.4 - k * 13, -29 + q * 6); ctx.quadraticCurveTo(4.2 - k * 9, -31 + q * 6, 6.4 - k * 13, -35 + q * 6); ctx.fill(); } } // a forced smile and drops of sweat
    else { ctx.beginPath(); ctx.arc(0, -26.4, 2, .3, Math.PI - .3); ctx.stroke(); }
    // seven seals orbiting him
    for (let k = 0; k < 7; k++) { const a = time * (fear ? 2.4 : .9) + k * 6.283 / 7, x = Math.cos(a) * 27, y = -12 + Math.sin(a) * 7 + Math.sin(time * 2 + k) * 2, front = Math.sin(a) > 0; if (!front) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.cos(a) * .3); ctx.fillStyle = G('#ffe07a'); ctx.strokeStyle = goldD; ctx.lineWidth = .8; ctx.beginPath(); ctx.roundRect(-2.8, -5, 5.6, 10, 1); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#c8281a'; ctx.lineWidth = .7; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(-1.6, -3.4 + j * 3); ctx.lineTo(1.6, -2.6 + j * 3); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
  }
  function drawBudaAv(h, time) {
    if (h.hidden) return; const st = h.ws, arm = st === 'palm' ? Math.min(1, h.wt / .45) * (h.wt > .85 ? Math.max(0, 1 - (h.wt - .85) / .25) : 1) : st === 'sweep' ? Math.min(1, h.wt / .6) : st === 'wheel' ? .5 : st === 'seals' ? .7 : st === 'mill' ? .8 + Math.sin(h.wt * 9) * .2 : 0;
    const fl = h.hurtFlash > 0 && Math.floor((h.t || 0) * 30) % 2 === 0, al = h.fadeA === undefined ? 1 : h.fadeA; ctx.save(); ctx.globalAlpha = al;
    budaAvBody({ x: h.x, y: h.y, face: h.face || -1, sc: 2.05, hover: (h.fleeH || 0) + 8 + Math.sin((h.t || 0) * 1.8) * 2, arm, open: st !== 'rest' && st !== 'stagger' ? 1 : 0, fear: h.fear || 0, flash: fl }, time); ctx.restore();
  }

  // ---------- 1. the hand falls, for real: hold it up together ----------
  const PALM_H = 260; // how high above the ground the hand starts
  function bsPalmStart() { const w = city.wk, d = dragon, mx = (w.x + d.x) / 2, my = (w.y + d.y) / 2; city.palm = { t: 0, H: PALM_H, hold: 0, need: 4.4, push: false, x: mx, y: my, said: {}, crush: 0 }; w.ws = 'brace'; w.sa = .12; w.face = d.x < w.x ? -1 : 1; mtSay(null, '¡LA MANO!', true, 1.2); sfx('brazier'); shake = Math.max(shake, .5); }
  function bsUpdate(dt) {
    const P = city.palm; if (!P || cine) return; const w = city.wk, d = dragon; P.t += dt;
    const tx = (w.x + d.x) / 2, ty = (w.y + d.y) / 2; P.x += (tx - P.x) * Math.min(1, dt * 1.3); P.y += (ty - P.y) * Math.min(1, dt * 1.3);
    const under = !d.dead && !d.fly && Math.hypot(d.x - P.x, (d.y - P.y) / .6) < 135; P.push = !!fireHeld && under; fuel = 1; d.firing = P.push;
    if (P.push) { P.H = Math.min(PALM_H, P.H + 64 * dt); P.hold += dt; if (Math.random() < .8) sparks.push({ x: d.x + d.face * 10, y: d.y - 14, vx: (Math.random() - .5) * 60, vy: -120 - Math.random() * 80, life: 0, max: .5, col: [255, 190, 80] }); }
    else P.H -= (28 + (PALM_H - P.H) * .05) * dt;
    w.ws = 'brace'; w.sa = P.push ? .02 + Math.sin(P.t * 40) * .03 : .12; w.t += dt; w.face = d.x < w.x ? -1 : 1;
    city.palmAt = { x: P.x, y: P.y + 20 }; city.palmK = Math.max(.25, Math.min(1, 1.25 - P.H / PALM_H)); shake = Math.max(shake, .06 + (1 - P.H / PALM_H) * .1);
    if (P.t > .9 && !P.said.a) { P.said.a = true; mtSay(w, '¡Aguántala, lagartija! ¡Empuja con tu fuego!'); }
    if (P.hold > 1.3 && !P.said.b) { P.said.b = true; mtSay(w, '¡Más fuerte! ¡No la sueltes!', false, .6); }
    if (P.hold > 3.1 && !P.said.c) { P.said.c = true; mtSay(w, '¡Casi... casi!', false, .5); }
    if (P.H <= 0) { P.H = PALM_H * .55; P.hold = Math.max(0, P.hold - 1.2); P.said.b = P.said.c = false; shake = 1; sfx('brazier'); vfx.push({ kind: 'flash', x: P.x, y: P.y, t: 0, max: .5, r: 150, col: '255,230,140' }); mtRubble(P.x, P.y, 20, 240);
      if (under) { const dm = Math.round(d.maxHp * .35); d.hp = Math.max(1, d.hp - dm); d.inv = .8; d.hurtT = .3; floatTxt(d.x, d.y - 30, '-' + dm); nudge(d, d.x - P.x, d.y - P.y || .01, 320, .25); } mtSay(w, '¡Aguanta! ¡Todavía no!', false, .5); }
    if (P.hold >= P.need) { // the hand breaks
      city.palm = null; city.palmK = 0; shake = 1.1; sfx('brazier'); mtRubble(P.x, P.y, 50, 330); burst(P.x, P.y - 40, 60, [255, 236, 150]); for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: P.x, y: P.y, t: -k * .12, max: 1, r: 230, col: '255,220,120' }); vfx.push({ kind: 'flash', x: P.x, y: P.y - 30, t: 0, max: .7, r: 260, col: '255,244,200' }); city.goldK = 1;
      giveXp(w); w.ws = 'stand'; w.sa = undefined; city.bsFight = true; cine = { t: 0, x: (w.x + d.x) / 2, y: (w.y + d.y) / 2, len: 30, bsReal: true }; }
  }
  // a dialogue as a list of [who, text] or [function], each one placed when the one before has been read
  function bsSeq(t0, items) { let t = t0; const out = []; for (const it of items) { if (typeof it === 'function') { out.push({ at: t, fn: it }); t += .35; } else { out.push({ at: t, who: it[0], txt: it[1], fn: it[2] }); t += typedTime(it[1]) + (it[3] === undefined ? .55 : it[3]); } } out.end = t; return out; }
  function bsRun(c, seq, who) { for (const s of seq) if (c.t >= s.at && !s.done) { s.done = true; if (s.txt) mtSay(s.who === 'wk' ? city.wk : s.who === 'av' ? city.av : null, s.txt); if (s.fn) s.fn(); } }

  // ---------- 2. Wukong takes it in: together they can beat him; the avatar appears ----------
  function bsReal(c, dt) {
    const w = city.wk, d = dragon, T = TILE; w.t += dt; d.vx = d.vy = 0; d.firing = false; w.face = d.x < w.x ? -1 : 1;
    if (!c.seq) c.seq = bsSeq(.8, [['wk', '...Lo detuvimos.'], ['wk', 'Un carcelero no haría eso. Juntos podemos con él.', null, .9],
      () => { city.goldK = 1; shake = .8; sfx('brazier'); const ax = Math.min(91 * T, d.x + 6 * T), ay = 8.8 * T; spawnHero('budaAv', ax, ay); const a = heroes[heroes.length - 1]; a.lock = true; a.face = -1; a.fadeA = 0; city.av = a; burst(ax, ay - 40, 50, [255, 230, 140]); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: ax, y: ay, t: -k * .14, max: 1, r: 170, col: '255,220,120' }); vfx.push({ kind: 'flash', x: ax, y: ay - 40, t: 0, max: .6, r: 200, col: '255,240,190' }); },
      ['av', 'Dos insectos sostuvieron mi palma... Veamos cuánto aguantan.', null, .9], ['wk', '¡Veamos cuánto aguantas, Buda!', null, .5]]);
    const a = city.av; if (a) { a.t += dt; a.fadeA = Math.min(1, (a.fadeA || 0) + dt * .9); } bsRun(c, c.seq);
    c.x += ((w.x + d.x) / 2 + (a ? 90 : 0) - c.x) * Math.min(1, dt * 1.6); c.y += ((w.y + d.y) / 2 - c.y) * Math.min(1, dt * 1.6);
    if (c.t > c.seq.end && !c.go) { c.go = true; if (a) { a.lock = false; } w.ally = true; w.watcher = true; w.dying = false; w.lock = false; w.boss = false; w.hp = w.maxHp; w.ws = 'rest'; w.wt = 0; w.restT = .5; w.cdThrust = 2; w.cdCloud = 5; w.cdSky = 9; w.cdClone = 0; w.cdWhirl = 3; w.didGiant = false; w.untouchable = false; city.goldK = 0; cine = null; }
  }

  // ---------- Wukong at your side: the same skills he had as a boss, now aimed at Buda (see updateWukongBody in 17b_wukong.js) ----------
  function wkHit(av, amt) { if (!av || av.state === 'dead' || av.dying || av.lock || av.untouchable) return 0; const dm = taken(av, amt, false); av.hp -= dm; av.hurtFlash = .14; floatTxt(av.x + (Math.random() - .5) * 20, av.y - 70, '-' + Math.round(dm)); sparks.push({ x: av.x, y: av.y - 30, vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 60, life: 0, max: .35, col: [255, 230, 140] }); if (av.hp <= 0) killHero(av); return dm; }
  function wkStr(ally, test, sx, sy, dmg, push) { if (!ally) return mtHurt(test, sx, sy, dmg, push); const av = city.av; if (av && av.state !== 'dead' && !av.dying && test(av.x, av.y)) { wkHit(av, dmg); return true; } return false; }
  function allyHazard(z) { const av = city.av; if (!av || av.state === 'dead' || av.dying) return; const inside = z.kind === 'circ' ? Math.hypot(av.x - z.x, (av.y - z.y) / .6) < z.r + 26 : mtInLine(z, av.x, av.y); if (inside) wkHit(av, z.dmg); }

  // ---------- 3. the avatar ----------
  function updateBudaAv(h, dt) {
    const d = dragon, A = h.dmg; h.vx = h.vy = 0; h.walk = false; if (h.lock || h.dying) return;
    for (const k of ['cdPalm', 'cdWheel', 'cdSeal', 'cdSweep', 'cdMill']) h[k] -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, hpK = h.hp / h.maxHp, go = s => { h.ws = s; h.wt = 0; h.n = 0; h.f = false; }; h.wt += dt; const ws = h.ws; h.face = dx < 0 ? -1 : 1;
    if (ws === 'rest') {
      if (dist > 230) { h.vx = ux * 46; h.vy = uy * 46; h.walk = true; moveBody(h, dt, h.r); h.vx = h.vy = 0; } else if (dist < 120) { h.vx = -ux * 34; h.vy = -uy * 34; moveBody(h, dt, h.r); h.vx = h.vy = 0; }
      if (h.wt > h.restT) {
        if (hpK < .5 && !h.didMill) { h.didMill = true; go('mill'); h.cdMill = 18; mtSay(h, '¡Mil palmas!', false, .5); for (let k = 0; k < 9; k++) { const a = k * .75, rr = 36 + k * 11; mtCirc(d.x + Math.cos(a) * rr, d.y + Math.sin(a) * rr * .6, 46, .6 + k * .2, A * 1.1, 'palmhit'); } }
        else if (hpK < .5 && h.cdMill <= 0) { go('mill'); h.cdMill = 18; for (let k = 0; k < 9; k++) { const a = k * .75 + Math.random(), rr = 36 + k * 11; mtCirc(d.x + Math.cos(a) * rr, d.y + Math.sin(a) * rr * .6, 46, .6 + k * .2, A * 1.1, 'palmhit'); } }
        else if (h.cdPalm <= 0) { go('palm'); h.cdPalm = hpK < .5 ? 3.4 : 4.6; mtCirc(d.x, d.y, 60, .85, A * 1.5, 'palmhit'); }
        else if (h.cdWheel <= 0 && dist > 80) { go('wheel'); h.cdWheel = 7; const a = Math.atan2(dy, dx); mtLine(h.x, h.y - 10, a, 430, 40, .75, A * 1.4, 'wheel'); mtLine(h.x, h.y - 10, a, 430, 40, 1.35, A * 1.2, 'wheel2'); }
        else if (h.cdSeal <= 0) { go('seals'); h.cdSeal = 9; for (let k = 0; k < 5; k++) { const a = Math.random() * 6.3, rr = 22 + Math.random() * 70; mtCirc(d.x + Math.cos(a) * rr, d.y + Math.sin(a) * rr * .6, 36, .65 + k * .2, A, 'seal'); } }
        else if (h.cdSweep <= 0 && dist < 280) { go('sweep'); h.cdSweep = 12; }
        else if (dist > 90) { h.wt = 0; h.restT = .3; } } }
    else if (ws === 'palm') { if (h.wt > 1.2) { h.ws = 'rest'; h.wt = 0; h.restT = hpK < .5 ? .5 : .9; } }
    else if (ws === 'wheel') { if (h.wt > 1.5) { h.ws = 'rest'; h.wt = 0; h.restT = .8; } }
    else if (ws === 'seals') { if (h.wt > 1.3) { h.ws = 'rest'; h.wt = 0; h.restT = .8; } }
    else if (ws === 'mill') { if (h.wt > 2.4) { h.ws = 'rest'; h.wt = 0; h.restT = 1; } }
    else if (ws === 'sweep') { if (h.wt > .75 && !h.f) { h.f = true; city.bring = { x: h.x, y: h.y, r: 0, t: 0, hit: false, dmg: A * 1.3 }; shake = Math.max(shake, .4); sfx('brazier'); } if (h.wt > 1.3) { h.ws = 'rest'; h.wt = 0; h.restT = 1; } }
    mtClamp(h);
  }
  // extra effects of the avatar's hazards (called when one of them lands)
  function bavFx(z) {
    if (z.fx === 'palmhit') { city.mfx.push({ kind: 'palmhit', x: z.x, y: z.y, t: 0, max: .7, r: z.r }); mtRubble(z.x, z.y, 8, 150); shake = Math.max(shake, .35); sfx('brazier'); }
    else if (z.fx === 'seal') { city.mfx.push({ kind: 'sealhit', x: z.x, y: z.y, t: 0, max: .5, r: z.r }); shake = Math.max(shake, .15); sfx('hit'); }
    else if (z.fx === 'wheel' || z.fx === 'wheel2') { city.mfx.push({ kind: 'slam', x: z.x, y: z.y, a: z.a, len: z.len, w: z.w * .5, t: 0, max: .25 }); shake = Math.max(shake, .2); sfx('claw'); }
  }
  function bavUpdateRing(dt) { const R = city.bring; if (!R) return; R.t += dt; R.r = R.t * 230; if (!R.hit && !dragon.fly && !dragon.dead && dragon.inv <= 0 && Math.abs(Math.hypot((dragon.x - R.x), (dragon.y - R.y) / .6) - R.r) < 20) { R.hit = true; hurtDragon({ x: R.x, y: R.y, dmg: R.dmg }); nudge(dragon, dragon.x - R.x, dragon.y - R.y || .01, 240, .2); } if (R.r > 320) city.bring = null; }
  function bavDrawGround(time) {
    if (!city) return; const R = city.bring; if (R) { ctx.save(); ctx.translate(R.x, R.y + 14); ctx.scale(1, .6); ctx.strokeStyle = `rgba(255,224,120,${Math.max(0, 1 - R.r / 330)})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, R.r, 0, 6.3); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }
    for (const z of city.mhz) if ((z.fx === 'wheel' || z.fx === 'wheel2') && z.kind === 'line') { const k = Math.min(1, z.t / z.delay), p = z.fx === 'wheel' ? k : 1 - k, x = z.x + Math.cos(z.a) * z.len * p, y = z.y + Math.sin(z.a) * z.len * p; ctx.save(); ctx.translate(x, y); ctx.rotate(z.t * 14); ctx.globalAlpha = .6 + .4 * k; ctx.strokeStyle = '#ffd34a'; ctx.fillStyle = 'rgba(255,230,140,.35)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 6.3); ctx.fill(); ctx.stroke(); for (let s = 0; s < 8; s++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(s * .785) * 14, Math.sin(s * .785) * 14); ctx.stroke(); } ctx.restore(); } // the dharma wheel that races along the line
  }
  function bavDrawWorld(time) {
    if (!city) return;
    for (const f of city.mfx) { const k = f.t / f.max;
      if (f.kind === 'palmhit') { const k2 = Math.min(1, f.t / .22), y = f.y - 150 * (1 - k2 * k2) - 10; ctx.save(); ctx.globalAlpha = k < .7 ? 1 : (1 - k) / .3; ctx.translate(f.x, y); ctx.fillStyle = 'rgba(255,214,90,.55)'; ctx.strokeStyle = '#ffe9a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, f.r * .9, f.r * .62, 0, 0, 6.3); ctx.fill(); ctx.stroke(); for (let s = -2; s <= 2; s++) { ctx.beginPath(); ctx.ellipse(s * f.r * .38, -f.r * .55, f.r * .13, f.r * .32, s * .12, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore(); }
      else if (f.kind === 'sealhit') { ctx.save(); ctx.globalAlpha = 1 - k; ctx.translate(f.x, f.y - 16 * (1 - k)); mtSeal(0, 0, k * 3); ctx.strokeStyle = '#ffe07a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 18, f.r * (.4 + k), f.r * (.4 + k) * .6, 0, 0, 6.3); ctx.stroke(); ctx.restore(); } }
    const P = city.palm; if (P) { const y = P.y - P.H - 20, sc = 1 + (1 - Math.min(1, P.H / PALM_H)) * .35; ctx.save(); ctx.translate(P.x, y); ctx.scale(sc, sc);
      const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, 'rgba(255,240,170,.35)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 6.3); ctx.fill();
      ctx.fillStyle = '#e8b030'; ctx.strokeStyle = '#7a5410'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-70, -26, 140, 118, 40); ctx.fill(); ctx.stroke(); for (const [fx, fh] of [[-58, 104], [-26, 126], [8, 132], [42, 118]]) { ctx.beginPath(); ctx.roundRect(fx, -26 - fh + 40, 28, fh, 14); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(-84, 40, 20, 46, -.7, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffe9a0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 34, 30, 0, 6.3); ctx.stroke(); for (let s = 0; s < 8; s++) { const a = s * .785 + time * .6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, 34 + Math.sin(a) * 12); ctx.lineTo(Math.cos(a) * 28, 34 + Math.sin(a) * 28); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(-30, 10, 18, 38, .3, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function bavHud() {
    if (!city) return; const R = city.refl; if (R && R.a > 0.01) { ctx.save(); ctx.globalAlpha = R.a * (R.a < .4 ? .6 + .4 * Math.sin(R.t * 40) : 1); ctx.beginPath(); ctx.rect(0, 0, W, H * .33); ctx.clip(); budaAvBody({ x: W / 2, y: H * .2 + 30 * 3 + (R.y || 0), face: 1, sc: 3, hover: 0, arm: .1, open: 1, fear: 0 }, R.t); ctx.restore(); } // only his head and halo show, as if in the clouds
     const P = city.palm; if (P && !cine) { const bw = Math.min(W - 60, 300), bx = W / 2 - bw / 2, by = H * .18; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 16px system-ui'; ctx.fillStyle = '#000'; ctx.fillText('🖐️ ¡Detén la mano de Buda!', W / 2 + 1, by - 13); ctx.fillStyle = '#ffe28a'; ctx.fillText('🖐️ ¡Detén la mano de Buda!', W / 2, by - 14);
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.roundRect(bx - 2, by - 2, bw + 4, 14, 7); ctx.fill(); ctx.fillStyle = P.push ? '#ffd34a' : '#d8a020'; ctx.beginPath(); ctx.roundRect(bx, by, bw * Math.min(1, P.hold / P.need), 10, 5); ctx.fill();
      ctx.font = 'bold 12px system-ui'; ctx.fillStyle = '#fff'; ctx.fillText(P.push ? '¡Sigue empujando!' : 'Mantén el fuego pulsado bajo la mano, junto a Wukong', W / 2, by + 28); ctx.restore(); }
  }

  // ---------- 4. Buda's body is broken... and from the sky his reflection answers: afraid, and trying hard not to show it ----------
  function bavFall(h) {
    h.dying = true; h.hp = 1; h.lock = true; h.ws = 'rest'; city.mhz.length = 0; city.bring = null; const w = city.wk, d = dragon; w.ws = 'rest'; w.ally = false; w.swing = null; w.ext = null; w.dashPose = false; w.flyH = 0; w.giantK = 0; city.wkGiant = false; w.lock = true; w.face = h.x < w.x ? -1 : 1;
    for (const o of heroes) if (o.type === 'wkClone' && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; burst(o.x, o.y - 14, 12, [255, 220, 120]); }
    shake = .8; burst(h.x, h.y - 30, 50, [255, 230, 140]); cine = { t: 0, x: (h.x + d.x) / 2, y: (h.y + d.y) / 2, len: 70, bavEnd: true };
  }
  function bavEnd(c, dt) {
    const av = city.av, w = city.wk, d = dragon; d.vx = d.vy = 0; d.firing = false; w.t += dt; av.t += dt; if (!city.rfWho) city.rfWho = { x: 0, y: 0, top: 1, below: true }; if (view) { city.rfWho.x = view.x + view.w / 2; city.rfWho.y = view.y + view.h * .335; }
    if (av.shatter) { av.fadeA = Math.max(0, (av.fadeA === undefined ? 1 : av.fadeA) - dt * 1.1); if (Math.random() < .9) sparks.push({ x: av.x + (Math.random() - .5) * 50, y: av.y - 20 - Math.random() * 60, vx: (Math.random() - .5) * 80, vy: -30 - Math.random() * 60, life: 0, max: .6, col: [255, 226, 130] }); if (av.fadeA <= 0) { av.state = 'dead'; av.deadT = 9; av.shatter = false; } }
    const R = city.refl; if (R) { R.t += dt; R.a = c.rfFlee ? Math.max(0, R.a - dt * (R.a > .4 ? .9 : 2)) : Math.min(.3, R.a + dt * .25); R.y -= c.rfFlee ? dt * 90 : 0; if (R.a <= 0 && c.rfFlee) city.refl = null; }
    if (!c.seq) c.seq = bsSeq(.6, [() => { av.shatter = true; shake = 1; sfx('brazier'); spawnCoins(av.x, av.y, 40); vfx.push({ kind: 'flash', x: av.x, y: av.y - 30, t: 0, max: .6, r: 200, col: '255,240,190' }); }, ['wk', '¡Cayó!', null, 1.3],
      () => { city.refl = { a: 0, t: 0, y: 0 }; sfx('summon'); shake = .4; }, ['rf', '...Basta.', null, 1.4], ['rf', 'Ya está... fue suficiente por hoy.'], ['wk', '¿Te tiembla la voz, Rulai?'], ['rf', 'Es solo el eco del cielo. Es muy... resonante.'],
      ['rf', 'Me retiro porque quiero. Tengo asuntos en el Oeste. Urgentes.', () => { c.rfFlee = true; }, 2.2],
      ['wk', '¡Ja! ¡Se fue corriendo!', () => { w.face = d.x < w.x ? -1 : 1; c.wkWalk = true; }, 1.2],
      ['wk', 'Gran maestro... gracias por liberarme.', () => { w.ws = 'kneel'; c.wkWalk = false; }, .9], ['wk', 'Mi camino al Oeste sigue, aunque el monje ya no esté. Iré solo.', () => { w.ws = 'rest'; }],
      ['wk', 'Si necesitas a un Rey Mono, ya sabes dónde buscarme. ¡Hasta luego!', () => { c.fly = true; w.dashPose = true; sfx('brazier'); }, 2.4],
      () => { mtSay(null, 'Continuará...', true, 2.4); }, () => { c.fin = c.t + 4.2; }]);
    for (const s of c.seq) if (c.t >= s.at && !s.done) { s.done = true; if (s.txt) mtSay(s.who === 'wk' ? w : s.who === 'rf' ? city.rfWho : null, s.txt); if (s.fn) s.fn(); }
    if (c.wkWalk) { const tx = d.x + (w.x < d.x ? -50 : 50), k = Math.min(1, dt * 3); w.x += (tx - w.x) * k * .7; w.y += (d.y - w.y) * k * .7; w.walk = Math.hypot(tx - w.x, d.y - w.y) > 6; w.face = d.x < w.x ? -1 : 1; } else w.walk = false;
    if (c.fly) { w.flyH = (w.flyH || 0) + dt * 220; w.x += dt * 170; w.y -= dt * 60; w.fadeA = Math.max(0, (w.fadeA === undefined ? 1 : w.fadeA) - dt * .7); smoke.push({ x: w.x, y: w.y + 6, vx: 0, vy: 0, life: 0, max: .5, size: 10 }); }
    { const ref = c.fly && w.x > d.x + 230 ? d : av.state === 'dead' ? w : av; c.x += (((ref.x + d.x) / 2) - c.x) * Math.min(1, dt * 1.4); c.y += (((ref.y + d.y) / 2) - c.y) * Math.min(1, dt * 1.4); }
    if (c.fin && c.t > c.fin && !c.done) { c.done = true; av.state = 'dead'; av.deadT = 9; av.hp = 0; w.state = 'dead'; w.deadT = 9; giveXp(av); kills++; gold += 260; city.won = true; city.backT = 3; city.refl = null; cine = null; say('¡Venciste a Buda! Wukong sigue su camino... +260 oro', '#ffd34a', true); }
  }
