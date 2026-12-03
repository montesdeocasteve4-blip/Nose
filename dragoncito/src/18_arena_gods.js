  // ---------- Arena: Athena, Ares and Apollo, Zeus and the Maiden of the snows ----------
  function withCity(c, fn) { const prev = city; city = c; try { fn(); } finally { city = prev; } } // these gods keep their effects in a little "city" of their own while they act
  function zSetBounds(a) { if (a) { ZA_X0 = 2.2 * TILE; ZA_X1 = 31.8 * TILE; ZA_Y0 = 2.3 * TILE; ZA_Y1 = 12.4 * TILE; ZC_X = 17 * TILE; ZC_Y = 7 * TILE; } else { ZA_X0 = 146.4 * TILE; ZA_X1 = 169.6 * TILE; ZA_Y0 = 7.4 * TILE; ZA_Y1 = 16.2 * TILE; ZC_X = 158 * TILE; ZC_Y = 11.6 * TILE; } }
  function athBounds(a) { if (a) { ATH_X0 = 2 * TILE; ATH_X1 = 32 * TILE; ATH_CX = 17 * TILE; ATH_Y0 = 2.4 * TILE; ATH_Y1 = 12.4 * TILE; ATH_CY = 7 * TILE; } else { ATH_X0 = 112.4 * TILE; ATH_X1 = 138.6 * TILE; ATH_CX = 125.5 * TILE; ATH_Y0 = 7.6 * TILE; ATH_Y1 = 16.4 * TILE; ATH_CY = 11.6 * TILE; } }
  function updateApolloArrows(h, dt, Cx) { // Apollo's arrows in the arena
    const d = dragon;
    for (const a of Cx.ar) { a.t += dt; (a.tr = a.tr || []).push([a.x, a.y]); if (a.tr.length > 9) a.tr.shift(); a.x += a.vx * dt; a.y += a.vy * dt; if (a.fire && Math.random() < .8) fire.push({ x: a.x, y: a.y, vx: -a.vx * .05, vy: -8, life: 0, max: .3, size: 3.2, hot: false });
      let hit = false; if (!d.fly && d.inv <= 0 && !d.dead && Math.hypot(d.x - a.x, d.y - 6 - a.y) < 11 + (d.r || 8) * .6) { hit = true; hurtDragon({ x: a.x, y: a.y, dmg: a.dmg }); }
      if (hit || solidAt(a.x, a.y) || a.t > 2.6) { a.dead = true; if (hit) burst(a.x, a.y, a.fire ? 10 : 5, a.fire ? [255, 150, 50] : [255, 230, 140]); } } // arrows that only reach a wall just vanish: no sparks along the edge of the arena
    Cx.ar = Cx.ar.filter(a => !a.dead);
  }
  function updateZeusArena(h, dt, Cx) { // Zeus in the arena: the same skills, the arena in place of the throne room
    zSetBounds(true); Cx.zeus = h;
    if (h.hp <= 0 || h.state === 'dead') return;
    if (h.lock && !Cx.zFight) { zUpdateFx(dt); h.t += dt; return; }
    updateZeusFight(dt);
  }
  function updateArenaGod(h, dt) {
    const Cx = h.actx = h.actx || { map: 'arena', arcs: [], ar: [], fp: [], strikes: [] };
    if (h.type === 'maiden') { if (h.mclone) updateMaidenCloneArena(h, dt); else updateMaidenArena(h, dt); return; }
    withCity(Cx, () => {
      if (h.type === 'athena') { Cx.athena = h; athBounds(true); athSpear(dt); updateAthenaAI(h, dt); }
      else if (h.type === 'ares') updateAres(h, dt);
      else if (h.type === 'apollo') { updateApollo(h, dt); updateApolloArrows(h, dt, Cx); }
      else if (h.type === 'zeus') updateZeusArena(h, dt, Cx);
      for (const a of Cx.arcs) a.t += dt; Cx.arcs = Cx.arcs.filter(a => a.t < a.max);
    });
  }
  function drawDiv(h, fn, time) { ctx.save(); if (h.arenaScale) { ctx.translate(h.x, h.y); ctx.scale(h.arenaScale, h.arenaScale); ctx.translate(-h.x, -h.y); } if (h.divine > 0 || h.divA !== undefined) { ctx.translate(0, -(h.dvLift || 0)); ctx.globalAlpha *= (h.divA === undefined ? 1 : h.divA); } fn(h, time); ctx.restore(); } // the gods of the arena are only a little bigger than the Champion
  function drawArenaGod(h, time) {
    const Cx = h.actx;
    if (h.type === 'maiden') { drawMaidenArena(h, time); return; }
    if (h.type === 'zeus' && Cx) withCity(Cx, () => { zSetBounds(true); drawZeusFloor(time); });
    if (h.type === 'apollo' && h.state === 'sunCall') { const V = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE }, q = Math.max(0, Math.min(1, (h.st - .1) / 1.4)), a = Math.sin(q * Math.PI), w = 24 * (.7 + .3 * Math.sin(time * 20)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(h.x - w, 0, h.x + w, 0); g.addColorStop(0, 'rgba(255,220,120,0)'); g.addColorStop(.5, `rgba(255,248,210,${.55 * a})`); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(h.x - w, V.y - 20, w * 2, h.y - V.y + 14); ctx.restore(); if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - 10 - Math.random() * 40, vx: 0, vy: -50, life: 0, max: .6, col: [255, 225, 140] }); } /* he calls down the sun: a column of light */
    if (h.type === 'athena') drawDiv(h, drawAthena, time); else if (h.type === 'ares') drawDiv(h, drawAres, time); else if (h.type === 'apollo') drawDiv(h, drawApollo, time); else if (h.type === 'zeus') drawDiv(h, drawZeus, time);
    if (!Cx) return;
    withCity(Cx, () => {
      drawOlyArcs();
      if (h.type === 'athena') drawAthSpear();
      if (h.type === 'apollo') for (const a of Cx.ar) { if (a.tr && a.tr.length > 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (let i = 1; i < a.tr.length; i++) { const q = i / a.tr.length; ctx.strokeStyle = a.fire ? `rgba(255,${120 + q * 90 | 0},40,${.7 * q})` : `rgba(255,235,150,${.6 * q})`; ctx.lineWidth = (a.fire ? 5 : 3) * q + .4; ctx.beginPath(); ctx.moveTo(a.tr[i - 1][0], a.tr[i - 1][1]); ctx.lineTo(a.tr[i][0], a.tr[i][1]); ctx.stroke(); } ctx.restore(); } ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(Math.atan2(a.vy, a.vx)); if (a.fire) { ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 16); g.addColorStop(0, 'rgba(255,240,170,.9)'); g.addColorStop(.5, 'rgba(255,150,40,.6)'); g.addColorStop(1, 'rgba(255,70,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(2, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; } ctx.fillStyle = '#8a6038'; ctx.fillRect(-10, -.7, 18, 1.4); ctx.fillStyle = a.fire ? '#ffd070' : '#f0e0a0'; ctx.beginPath(); ctx.moveTo(8, -2.2); ctx.lineTo(13, 0); ctx.lineTo(8, 2.2); ctx.closePath(); ctx.fill(); ctx.restore(); }
      if (h.type === 'zeus') drawZeusFx();
    });
  }
  // ----- the Maiden of the snows, in the arena: the same cold, with her own ice instead of the mountain's
  function updateMaidenArena(h, dt) {
    const d = dragon; for (const k of ['cdGust', 'cdBall', 'cdRay', 'cdAval', 'cdRain', 'cdCharge']) h[k] = Math.max(0, (h[k] || 0) - dt);
    for (const g of h.gu || []) { g.t += dt; g.x += g.vx * dt; g.y += g.vy * dt; if (!g.hit && !d.dead && Math.hypot(d.x - g.x, d.y - g.y) < 18 && d.inv <= 0 && !d.fly) { g.hit = true; hurtDragon({ x: g.x, y: g.y, dmg: maidenDmg(h, 5) }); burst(g.x, g.y, 8, [230, 240, 255]); } } h.gu = (h.gu || []).filter(g => g.t < 2.2 && !g.hit && !solidAt(g.x, g.y));
    for (const b of h.fb || []) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (!b.hit && !d.dead && Math.hypot(d.x - b.x, d.y - 6 - b.y) < 13 && d.inv <= 0 && !d.fly) { b.hit = true; hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); burst(b.x, b.y, 12, [240, 245, 255]); } } h.fb = (h.fb || []).filter(b => b.t < 2.6 && !b.hit && !solidAt(b.x, b.y));
    for (const r of h.sn || []) { r.t += dt; if (r.t >= .6 && !r.hit) { r.hit = true; burst(r.x, r.y, 10, [240, 245, 255]); if (!d.dead && Math.hypot(d.x - r.x, d.y - r.y) < 22 && d.inv <= 0 && !d.fly) hurtDragon({ x: r.x, y: r.y, dmg: r.dmg }); } } h.sn = (h.sn || []).filter(r => r.t < .9);
    { const W = h.wv; if (W) { W.t += dt; if (W.t > 1.1) { W.x += W.dir * 230 * dt; if (!W.hit && !d.dead && Math.abs(d.x - W.x) < 16 && d.inv <= 0 && !d.fly) { W.hit = true; hurtDragon({ x: W.x, y: d.y, dmg: W.dmg }); nudge(d, W.dir, 0, 260, .2); d.kbx = W.dir * 300; d.kby = 0; d.kbT = .16; burst(d.x, d.y - 6, 14, [230, 240, 255]); shake = Math.max(shake, .35); } for (let k = 0; k < 3; k++) sparks.push({ x: W.x + (Math.random() - .5) * 20, y: 1 * TILE + Math.random() * 12 * TILE, vx: -W.dir * (40 + Math.random() * 70), vy: 10 + Math.random() * 25, life: 0, max: .6, col: [245, 250, 255] }); if (W.x < 1.2 * TILE || W.x > 32.8 * TILE) h.wv = null; } } }
    if (h.lock || h.dying) { h.vx = h.vy = 0; return; }
    const f = h.hp / h.maxHp, P0 = f < .25 ? 3 : f < .5 ? 2 : f < .75 ? 1 : 0;
    if (P0 !== h.phase) { h.phase = P0; h.form = P0 >= 3 ? 3 : P0 >= 2 ? 2 : 0; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 6, t: -k * .1, max: .9, r: 120, col: P0 >= 3 ? '255,60,90' : P0 >= 2 ? '190,120,255' : '200,235,255' }); burst(h.x, h.y - 10, 24, [220, 235, 255]); } /* her forms change without a word */
    if (P0 >= 3 && !h.cloned) { h.cloned = true; for (const [ox, oy, sp] of [[-3.6, -2.6, 1], [-3.6, 2.6, -1]]) { let x = h.x + ox * TILE, y = h.y + oy * TILE; if (solidAt(x, y)) { x = h.x; y = h.y; } spawnHero('maiden', x, y); const c = heroes[heroes.length - 1]; Object.assign(c, { arenaGod: true, arenaScale: h.arenaScale, boss: false, mclone: true, orig: h, phase: 3, form: 3, hp: 1e9, maxHp: 1e9, cdBall: 1 + Math.random(), cdRay: 2 + Math.random() * 2, glitch: 1, spin: sp, face: h.face, state: 'walk', team: h.team }); burst(c.x, c.y - 10, 20, [255, 60, 90]); } shake = Math.max(shake, .5); } /* two copies; everyone in the arena can tell which one is her */
    const P = h.phase, spd = P >= 3 ? .8 : P >= 1 ? .75 : 1;
    if (d.dead) { h.vx *= .8; h.vy *= .8; return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; let tvx = 0, tvy = 0; h.face = ax > 0 ? 1 : -1;
    switch (h.state) {
      case 'walk':
        if (P >= 2) { if (h.cdCharge <= 0) { h.state = 'chargeWind'; h.st = 0; h.ca = Math.atan2(ay, ax); break; } if (h.cdRain <= 0) { h.state = 'rain'; h.st = 0; break; } }
        if (P >= 1 && h.cdAval <= 0) { h.state = 'aval'; h.st = 0; h.wv = { x: h.x < 17 * TILE ? 1.5 * TILE : 32.5 * TILE, dir: h.x < 17 * TILE ? 1 : -1, gy: 3.5 * TILE + Math.random() * 7 * TILE, t: 0, dmg: maidenDmg(h, 12), hit: false }; break; } /* the mountain's avalanche becomes a wall of ice sweeping across, with one gap */
        if (h.cdRay <= 0) { h.state = 'rayWind'; h.st = 0; h.ra = Math.atan2(ay, ax); break; }
        if (P < 2 && h.cdGust <= 0) { h.state = 'cast'; h.st = 0; (h.gu = h.gu || []).push({ x: h.x + h.face * 10, y: h.y - 8, vx: ax / al * 170, vy: ay / al * 170, t: 0 }); h.cdGust = (P >= 1 ? 2.3 : 3.2) * spd; sfx('fly'); break; }
        if (h.cdBall <= 0) { h.state = 'cast'; h.st = 0; (h.fb = h.fb || []).push({ x: h.x + h.face * 10, y: h.y - 10, vx: ax / al * 190, vy: ay / al * 190, t: 0, dmg: maidenDmg(h, 9) }); h.cdBall = (P >= 1 ? 1.9 : 2.6) * spd; break; }
        if (al < 100) { tvx = -ax / al * h.speed; tvy = -ay / al * h.speed; } else if (al > 170) { tvx = ax / al * h.speed; tvy = ay / al * h.speed; } else { tvx = -ay / al * h.speed * .6; tvy = ax / al * h.speed * .6; }
        break;
      case 'cast': if (h.st > .35) { h.state = 'walk'; h.st = 0; } break;
      case 'rayWind': if (h.st < .3) h.ra = Math.atan2(ay, ax); if (h.st > .75) { h.state = 'ray'; h.st = 0; sfx('hit'); const ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; if (!d.dead && segDist(d.x, d.y - 4, h.x, h.y - 8, ex, ey) < 15 && d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 11) }); } break;
      case 'ray': if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cdRay = (P >= 1 ? 5.5 : 7) * spd; } break;
      case 'aval': if (h.st > .8) { h.state = 'walk'; h.st = 0; h.cdAval = (P >= 2 ? 8 : 9) * spd; } break;
      case 'rain': if (h.st > .6 && !h.rained) { h.rained = true; for (let k = 0; k < 12; k++) (h.sn = h.sn || []).push({ x: Math.max(2 * TILE, Math.min(32 * TILE, d.x + (Math.random() - .5) * 150)), y: Math.max(2.4 * TILE, Math.min(12.4 * TILE, d.y + (Math.random() - .5) * 100)), t: -k * .11, dmg: maidenDmg(h, 10) }); }
        if (h.st > 1.4) { h.state = 'walk'; h.st = 0; h.rained = false; h.cdRain = 6 * spd; } break;
      case 'chargeWind': if (h.st > .55) { h.state = 'charge'; h.st = 0; sfx('fly'); } break;
      case 'charge': { const vx = Math.cos(h.ca) * 380, vy = Math.sin(h.ca) * 380, nx = h.x + vx * dt, ny = h.y + vy * dt;
        if (!h.grab && Math.hypot(d.x - h.x, d.y - h.y) < 24 && d.inv <= 0) h.grab = true;
        if (solidAt(nx + Math.cos(h.ca) * 10, ny + Math.sin(h.ca) * 10) || h.st > 1.2) { if (h.grab) { hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 13) }); shake = .6; } h.grab = false; h.state = 'fade'; h.st = 0; break; }
        h.x = nx; h.y = ny; if (h.grab) { d.x = h.x + Math.cos(h.ca) * 16; d.y = h.y + Math.sin(h.ca) * 16; d.vx = d.vy = 0; } break; }
      case 'fade': if (h.st > .9) { h.x = 17 * TILE; h.y = 7 * TILE; h.state = 'appear'; h.st = 0; } break;
      case 'appear': if (h.st > .6) { h.state = 'walk'; h.st = 0; h.cdCharge = 7 * spd; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    if (h.state === 'walk') { h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, 10); } else { h.vx *= .8; h.vy *= .8; }
  }
  function updateMaidenCloneArena(h, dt) { // a copy: it can only throw snowballs and freezing rays
    const o = h.orig, d = dragon; h.cdBall = Math.max(0, h.cdBall - dt); h.cdRay = Math.max(0, h.cdRay - dt); h.glitch = Math.random() < .08 ? .7 : Math.max(0, (h.glitch || 0) - dt * 3);
    if (!o || o.state === 'dead' || o.hp <= 0) { if (h.state !== 'dead') { h.state = 'dead'; h.deadT = 9; burst(h.x, h.y - 10, 24, [255, 60, 90]); } return; }
    if (d.dead) { h.vx *= .8; h.vy *= .8; return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; h.face = ax > 0 ? 1 : -1; let tvx = 0, tvy = 0;
    if (h.state === 'rayWind') { if (h.st < .3) h.ra = Math.atan2(ay, ax); if (h.st > .8) { h.state = 'ray'; h.st = 0; const ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; if (segDist(d.x, d.y - 4, h.x, h.y - 8, ex, ey) < 15 && d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: maidenDmg(h, 9) }); } }
    else if (h.state === 'ray') { if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cdRay = 5 + Math.random() * 2; } }
    else if (h.state === 'cast') { if (h.st > .35) { h.state = 'walk'; h.st = 0; } }
    else { if (h.cdRay <= 0) { h.state = 'rayWind'; h.st = 0; h.ra = Math.atan2(ay, ax); } else if (h.cdBall <= 0) { h.state = 'cast'; h.st = 0; (o.fb = o.fb || []).push({ x: h.x + h.face * 10, y: h.y - 10, vx: ax / al * 185, vy: ay / al * 185, t: 0, dmg: maidenDmg(h, 8) }); h.cdBall = 2.4 + Math.random(); }
      if (al < 90) { tvx = -ax / al * 40; tvy = -ay / al * 40; } else { tvx = -ay / al * 30 * h.spin; tvy = ax / al * 30 * h.spin; } }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 4); h.vy += (tvy - h.vy) * Math.min(1, dt * 4); moveBody(h, dt, 10);
  }
  function drawMaidenArena(h, time) {
    if (h.frostFade > 0) { h.frostFade -= 1 / 60; drawFrost(h, 1, Math.max(0, h.frostFade / 1.5)); }
    ctx.save();
    for (const r of h.sn || []) { if (r.hit) continue; const q = Math.max(0, r.t) / .6; ctx.save(); ctx.translate(r.x, r.y); ctx.scale(1, .55); ctx.fillStyle = `rgba(200,225,255,${.1 + .25 * q})`; ctx.beginPath(); ctx.arc(0, 0, 22 * (.3 + .7 * q), 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(230,240,255,${.5 + .3 * Math.sin(time * 18)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
    if ((h.state === 'rayWind' || h.state === 'ray') && h.ra !== undefined) { const k = h.state === 'ray' ? 1 : Math.min(1, h.st / .75), ex = h.x + Math.cos(h.ra) * 320, ey = h.y - 8 + Math.sin(h.ra) * 320; ctx.globalCompositeOperation = 'lighter'; if (h.state === 'ray') { ctx.strokeStyle = 'rgba(150,220,255,.9)'; ctx.lineWidth = 10 * (1 - h.st / .3); } else { ctx.strokeStyle = `rgba(120,200,255,${.2 + k * .4})`; ctx.lineWidth = 1 + k * 2; } ctx.beginPath(); ctx.moveTo(h.x, h.y - 8); ctx.lineTo(ex, ey); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.restore();
    drawDiv(h, drawMaiden, time);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const g of h.gu || []) { ctx.strokeStyle = `rgba(225,240,255,${Math.min(1, (2.2 - g.t) * 2) * .8})`; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(g.x - g.vx * .02 * (i + 1), g.y + (i - 1) * 5, 9 + i * 3, -1, 1); ctx.stroke(); } }
    for (const b of h.fb || []) { const g = ctx.createRadialGradient(b.x, b.y, 1, b.x, b.y, 13); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.5, 'rgba(190,225,255,.7)'); g.addColorStop(1, 'rgba(140,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 13, 0, Math.PI * 2); ctx.fill(); }
    for (const r of h.sn || []) { if (r.hit || r.t < 0) continue; const q = Math.min(1, r.t / .6), y = r.y - 160 * (1 - q); const g = ctx.createRadialGradient(r.x, y, 1, r.x, y, 14); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(150,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x, y, 14, 0, Math.PI * 2); ctx.fill(); }
    { const W = h.wv; if (W) { const a = Math.min(1, W.t / 1.1); ctx.globalCompositeOperation = 'source-over'; /* a wall of snow: rolling clumps of powder, not a beam of light */
      for (let i = 0; i < 36; i++) { const y = 1 * TILE + i * 11 + 6, j1 = Math.sin(time * 7 + i * 1.7) * 5, j2 = Math.cos(time * 5 + i * 2.3) * 6, k = .8 + .3 * hash(i, 3);
        for (const [dx, dy, r, col] of [[-11 + j1, 2, 12, `rgba(168,196,232,${.85 * a})`], [9 + j2, -2, 11, `rgba(190,214,242,${.9 * a})`], [-3 + j1 * .5, 0, 15, `rgba(248,252,255,${.97 * a})`], [5 + j2 * .4, -4, 10, `rgba(255,255,255,${.95 * a})`]]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(W.x + dx, y + dy, r * k, 0, Math.PI * 2); ctx.fill(); } }
      ctx.fillStyle = `rgba(255,255,255,${.9 * a})`; for (let i = 0; i < 40; i++) { const fy = 1 * TILE + hash(i, 11) * 12 * TILE, fx = W.x + Math.sin(time * 3 + i * 2.1) * (22 + hash(i, 12) * 26) - W.dir * ((time * 90 + i * 17) % 50); ctx.fillRect(fx, fy, 2.6, 2.6); ctx.fillRect(fx - 3, fy + 1, 3, 1); } /* flakes whirling around the wall */
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(200,225,255,${.12 * a})`; ctx.fillRect(W.x - 30, 1 * TILE, 60, 12 * TILE); } }
    ctx.restore();
  }
  function drawOlyArcs() { ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const a of city.arcs || []) { const k = a.t / a.max, al = (1 - k) * (1 - k), cl = a.gold ? ['170,110,10', '255,200,60', '255,250,220'] : ['160,10,20', '255,60,50', '255,230,210']; ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.ang); const sweep = 1.1 * a.w; for (const [lw, col] of [[16 * (1 - k * .4), `rgba(${cl[0]},${.55 * al})`], [7, `rgba(${cl[1]},${.9 * al})`], [2.2, `rgba(${cl[2]},${al})`]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, a.r * (.7 + k * .35), -sweep, sweep); ctx.stroke(); } ctx.restore(); }
    ctx.restore(); }
  function drawAthSpear() {
    { const P = city.spearP; if (P) { const an = Math.atan2(P.vy || 0, P.vx || 1); ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(an); if (P.state !== 'stuck') { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(190,215,255,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(0, 0); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; } ctx.fillStyle = '#8a6038'; ctx.fillRect(-26, -.9, 38, 1.8); ctx.fillStyle = '#e8eef8'; ctx.beginPath(); ctx.moveTo(12, -2.8); ctx.quadraticCurveTo(18, -1, 23, 0); ctx.quadraticCurveTo(18, 1, 12, 2.8); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f0c040'; ctx.fillRect(10, -1.8, 2, 3.6); ctx.restore(); } }
  }
  function athArenaDodge(h) { if (h.state === 'walk' && (h.cdEv || 0) <= 0) { const foe = heroes.find(o => o.team && o.team !== h.team && o.state !== 'dead'), ax = foe ? h.x - foe.x : 1, ay = foe ? h.y - foe.y : 0, al = Math.hypot(ax, ay) || 1; h.state = 'dashBack'; h.st = 0; h.untouchable = true; h.ex = ax / al; h.ey = ay / al; h.cdEv = .5; } }
  function scorch(x, y, r, max) { (city.scorch = city.scorch || []).push({ x, y, r, t: 0, max }); if (city.scorch.length > 90) city.scorch.shift(); }
  function updateMummyPsy(h, dt, tg, dx, dy, dist) { // keeps away, throws stones with its mind, and pulls you in
    const d = dragon; h.cdTk = Math.max(0, h.cdTk - dt); h.cdPull = Math.max(0, h.cdPull - dt);
    if (h.state === 'tkWind') { h.vx *= .8; h.vy *= .8; if (h.st > .9) { if (tg) { const oy = h.y - 40, al = Math.hypot(tg.x - h.x, tg.y - oy) || 1; arrows.push({ x: h.x, y: oy, vx: (tg.x - h.x) / al * 210, vy: (tg.y - oy) / al * 210, life: 0, dmg: h.dmg * 1.1, rock: true }); } h.state = 'recover'; h.st = 0; h.cdTk = 3.2; } return true; }
    if (h.state === 'pull') { h.vx *= .8; h.vy *= .8; if (tg === d && !d.fly) nudge(d, h.x - d.x, h.y - d.y, 150, .1); if (h.st > .9) { h.state = 'recover'; h.st = 0; h.cdPull = 7; } return true; }
    if (h.state === 'recover') { h.vx *= .8; h.vy *= .8; if (h.st > .5) { h.state = 'walk'; h.st = 0; } return true; }
    if (tg && h.cdTk <= 0 && dist < 280) { h.state = 'tkWind'; h.st = 0; return true; }
    if (tg === d && h.cdPull <= 0 && dist > 90 && dist < 230) { h.state = 'pull'; h.st = 0; return true; }
    let tvx = 0, tvy = 0; if (tg) { if (dist < 110) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; } else if (dist > 190) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; } else { tvx = -dy / dist * h.speed * .5; tvy = dx / dist * h.speed * .5; } }
    h.state = 'walk'; h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, h.r); return true;
  }
  function updateDesert(dt) {
    const d = dragon;
    if (city.sky === undefined) { city.sky = .2; city.sunY = 5.8 * TILE; city.sunR = 30; city.night = 0; }
    if (city.skyGoal !== undefined) city.sky += (city.skyGoal - city.sky) * Math.min(1, dt * .7);
    city.night += ((city.nightGoal || 0) - city.night) * Math.min(1, dt * .8);
    city.whiteK = Math.max(0, (city.whiteK || 0) - dt * 1.8); city.slowK = city.slowOn ? Math.min(1, (city.slowK || 0) + dt * 4) : Math.max(0, (city.slowK || 0) - dt * 2);
    if (city.raSay) { city.raSay.t += dt; if (city.raSay.t > city.raSay.life) city.raSay = null; }
    if (!city.castle && d.x > 67.5 * TILE) { city.castle = true; cine = { t: 0, x: 81 * TILE, y: 6 * TILE, len: 12.8, raIn: true }; spawnHero('ra', 81 * TILE, 10.8 * TILE); const h = heroes[heroes.length - 1]; h.lock = true; h.hidden = true; city.ra = h; }
    const c = cine, h = city.ra;
    if (c && c.raIn && h) { h.t += dt; // dawn: the sun rises... and from its light, a god takes shape
      if (c.t < 4.2) { const k = ease(c.t / 4.2); city.sunY = 5.8 * TILE - k * 3.4 * TILE; city.sky = .2 + k * .8; city.skyGoal = city.sky; }
      c.y = c.t < 4.6 ? city.sunY + TILE : c.y + (9.6 * TILE - c.y) * Math.min(1, dt * 2.2); // the camera watches the sun rise... then comes down to him
      if (c.t > 4.2 && !c.a1) { c.a1 = true; city.beam = { x: h.x, y: h.y, t: 0 }; shake = .5; sfx('brazier'); }
      if (c.t > 5.2 && !c.a2) { c.a2 = true; h.hidden = false; h.formK = 0; burst(h.x, h.y - 20, 40, [255, 220, 120]); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 6, t: -k * .14, max: 1, r: 120, col: '255,210,90' }); shake = .6; }
      if (c.t > 6.6 && !c.a3) { c.a3 = true; raSays('¿Una lagartija... en MI templo?', false, .5); }
      if (c.t > 9.8 && !c.a4) { c.a4 = true; raSays('Qué adorable.', false, 1.2); city.seal = 0; }
      if (c.t > 12.6) { h.lock = false; h.state = 'walk'; h.st = 0; } }
    if (h && h.formK !== undefined && h.formK < 1) h.formK = Math.min(1, h.formK + dt / 1.3);
    if (city.beam) { city.beam.t += dt; if (city.beam.t > 2.2) city.beam = null; }
    if (city.seal !== undefined && !city.sealed) { city.seal += dt; shake = Math.max(shake, .3); if (Math.random() < .8) smoke.push({ x: 64 * TILE + (Math.random() - .5) * 60, y: (9 + Math.random() * 4) * TILE, vx: (Math.random() - .5) * 50, vy: -10, life: 0, max: 1, size: 9 });
      if (city.seal > .8) { city.sealed = true; for (let y = 9; y <= 12; y++) for (let x = 62; x < 66; x++) grid[y][x] = 1; if (d.x < 66.6 * TILE) d.x = 67 * TILE; shake = .9; } } // a stone slab falls and closes the gate
    if (c && c.raNoon && h) { h.t += dt; // "Luz del mediodía"
      if (c.t > .2 && !c.n1) { c.n1 = true; raSays('¡¡Mira esto!!!', true, 1); shake = .6; }
      if (c.t < 2.7) { const k = ease(c.t / 2.7); h.pose = 'spread'; h.flyH = ease(c.t / 1.2) * 18; city.sunY = city.noonSun0 + (.7 * TILE - city.noonSun0) * k; city.sunR = 30 + 16 * k; city.sky = 1 + k; city.skyGoal = city.sky; h.glowK = k; shake = Math.max(shake, .15 + k * .3); }
      if (c.t > 2.7 && !c.n2) { c.n2 = true; city.whiteK = 1; h.hidden = true; shake = .9; sfx('hit'); burst(h.x, h.y - 20, 40, [255, 240, 180]); }
      if (c.t > 3.1 && !c.n3) { city.ghost = { x: h.x, y: h.y, flyH: h.flyH, face: h.face, t: 0 }; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: d.x, y: d.y + 4, t: -k * .08, max: .6, r: 60, col: '255,220,130' }); }
      if (c.t > 3.1 && !c.n3) { c.n3 = true; const bx = d.x - (d.face || 1) * 30; h.x = solidAt(bx, d.y) ? d.x + (d.face || 1) * 30 : bx; h.y = d.y + 1; h.flyH = 0; h.hidden = false; h.face = h.x < d.x ? 1 : -1; h.pose = 'nails'; c.x = (h.x + d.x) / 2; c.y = d.y - 14; city.slowOn = true; for (let k = 0; k < 16; k++) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - 20 + (Math.random() - .5) * 30, vx: (Math.random() - .5) * 30, vy: -20, life: 0, max: .8, col: [255, 230, 150] }); } // behind you... admiring his nails
      if (c.t > 3.35 && !c.n3b) { c.n3b = true; raSays('Detrás de ti.', false, .6); }
      if (c.t > 4.5 && !c.n4) { c.n4 = true; h.pose = 'flick'; d.hp = Math.max(1, d.hp - 6); floatTxt(d.x, d.y - 26, '-6'); city.slowOn = false; // a flick of one finger... and it is enough
        shake = 1.3; city.whiteK = .55; if (navigator.vibrate) navigator.vibrate([40, 30, 160]); sfx('hit'); blasts.push({ x: d.x, y: d.y, t: 0 }); shocks.push({ x: d.x, y: d.y + 8, t: 0 }); vfx.push({ kind: 'flash', x: d.x, y: d.y - 4, t: 0, max: .4, r: 80, col: '255,235,170' });
        for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: d.x, y: d.y + 4, t: -k * .07, max: .8, r: 150 + k * 40, col: '255,235,170' }); for (let k = 0; k < 30; k++) { const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 200; sparks.push({ x: d.x, y: d.y - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6, life: 0, max: .5, col: [255, 240, 190] }); }
        const ux = Math.sign(d.x - h.x) || 1; c.ux = ux; c.fx0 = d.x; c.fy0 = d.y; let ex = d.x; for (let k = 0; k < 60; k++) { const nx = ex + ux * 5; if (solidAt(nx, d.y) || solidAt(nx + ux * 10, d.y)) break; ex = nx; } c.fx1 = ex; d.face = -ux; }
      if (c.n4 && !c.n5) { const T = c.t - 4.5, ux = c.ux;
        if (T < .22) { d.x = c.fx0 + ux * Math.sin(T * 40) * 2 + ux * T * 20; d.tumble = ux * Math.sin(T * 30) * .25; } // he stumbles...
        else if (T < .72) { const k = (T - .22) / .5, e = 1 - Math.pow(1 - k, 2.2); d.x = c.fx0 + ux * 4.4 + (c.fx1 - c.fx0 - ux * 4.4) * e; d.y = c.fy0; d.flyH = Math.sin(k * Math.PI) * 22; d.tumble = ux * Math.min(1.35, k * 2.4); if (Math.random() < .9) smoke.push({ x: d.x - ux * 8, y: d.y + 4, vx: -ux * 20, vy: -6, life: 0, max: .5, size: 4 }); for (let j = 0; j < 2; j++) sparks.push({ x: d.x - ux * 10, y: d.y - 6 + (Math.random() - .5) * 12, vx: -ux * 120, vy: 0, life: 0, max: .25, col: [255, 240, 200] }); } // ...and flies off, falling backwards
        else { const k = Math.min(1, (T - .72) / .55); d.flyH = Math.abs(Math.sin(k * Math.PI * 2)) * 6 * (1 - k); d.x = c.fx1; d.tumble = ux * 1.35 * (1 - ease(k)); if (!c.land) { c.land = true; shake = .6; burst(d.x, d.y + 6, 24, [220, 190, 130]); for (let j = 0; j < 8; j++) smoke.push({ x: d.x + (Math.random() - .5) * 20, y: d.y + 6, vx: (Math.random() - .5) * 60, vy: -10, life: 0, max: .8, size: 6 }); } // lands on its back, rolls up
          if (k >= 1) { c.n5 = true; d.flyH = 0; d.tumble = 0; h.pose = 'blow'; } }
        c.x = (h.x + d.x) / 2; }
      if (c.t > 6.9 && !c.n6) { c.n6 = true; h.pose = 'back'; h.face = -h.face; } // and he turns his back on you
      if (c.t > c.len - .2) { h.lock = false; h.pose = 'cross'; h.state = 'walk'; h.st = 0; h.cdVolley = 1; city.slowOn = false; d.tumble = 0; d.flyH = 0; } }
    if (c && c.raRage && h) { h.t += dt; h.pose = 'spread'; h.flyH = Math.min(70, c.t * 45); h.glowK = 1; shake = Math.max(shake, .35); // furious: immortal, up into the sky
      if (c.t > .2 && !c.r1) { c.r1 = true; raSays('¡¡INSOLENTE!!', true, 1.2); shake = 1.1; sfx('brazier'); city.whiteK = .5; }
      if (c.t > c.len - .2 && !c.r2) { c.r2 = true; h.lock = false; city.sunFall = { t: 0, tx: d.x, ty: d.y, x0: SUN_X, y0: city.sunY, dur: 10, R: 100, meteorT: .6 }; raSays('¡¡Toma... EL SOL MISMO!!', true, 1.4); } }
    const S = city.sunFall; if (S && !S.done) { S.t += dt; // the sun comes down on you, slowly, while fire rains from the sky
      const ax = d.x - S.tx, ay = d.y - S.ty, al = Math.hypot(ax, ay); if (al > 1) { const st = Math.min(al, (60 + 22 * Math.min(1, S.t / S.dur)) * dt); S.tx += ax / al * st; S.ty += ay / al * st; }
      S.meteorT -= dt; if (S.meteorT <= 0) { S.meteorT = .42; city.sfb = city.sfb || []; const tx = Math.max(67 * TILE, Math.min(95 * TILE, d.x + (Math.random() - .5) * 220)), ty = Math.max(6.4 * TILE, Math.min(15.6 * TILE, d.y + (Math.random() - .5) * 140)); city.sfb.push({ sx: tx - 120, sy: -1 * TILE, tx, ty, t: 0, dur: 1.2, R: 42, dmg: 34, big: true }); }
      shake = Math.max(shake, .08 + S.t / S.dur * .45);
      { const p = Math.min(1, S.t / S.dur), H2 = Math.pow(1 - p, 1.3) * 300, sx = S.x0 + (S.tx - S.x0) * Math.min(1, p * 1.6), sy = S.y0 + (S.ty - H2 - S.y0) * Math.min(1, p * 3), R = 34 + 46 * p; S.sx = sx; S.sy = sy;
        if (Math.random() < dt * 40) { const a = Math.random() * Math.PI * 2; fire.push({ x: sx + Math.cos(a) * R, y: sy + Math.sin(a) * R, vx: Math.cos(a) * 30, vy: 40 + Math.random() * 60, life: 0, max: .8 + Math.random() * .5, size: 4 + Math.random() * 4, hot: false }); } // embers pour off it
        if (Math.random() < dt * (10 + p * 40)) { const a = Math.random() * Math.PI * 2, rr = Math.random() * S.R; (city.dfx = city.dfx || []).push({ kind: 'lift', x: S.tx + Math.cos(a) * rr, y: S.ty + Math.sin(a) * rr * .5, vx: 0, vy: -20 - Math.random() * 40, t: 0, max: 1 + Math.random() }); } } // the sand rises toward it
      if (S.t >= S.dur) { S.done = true; city.whiteK = 1; shake = 1.8; if (navigator.vibrate) navigator.vibrate([100, 50, 300]); sfx('brazier');
        for (let k = 0; k < 160; k++) { const a = Math.random() * Math.PI * 2, s2 = 60 + Math.random() * 320; fire.push({ x: S.tx, y: S.ty, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 40, life: 0, max: .7 + Math.random() * .8, size: 6 + Math.random() * 8, hot: false }); }
        for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: S.tx, y: S.ty, t: -k * .1, max: 1.3, r: 220, col: '255,150,60' });
        if (Math.hypot(d.x - S.tx, d.y - S.ty) < S.R && !d.fly) { d.inv = 0; hurtDragon({ x: S.tx, y: S.ty, dmg: Math.max(90, d.maxHp * .88) }); } // the sun itself: almost certain death
        city.nova = { x: S.tx, y: S.ty, t: 0 }; for (let k = 0; k < 40; k++) smoke.push({ x: S.tx + (Math.random() - .5) * 60, y: S.ty - Math.random() * 20, vx: (Math.random() - .5) * 40, vy: -30 - Math.random() * 70, life: 0, max: 2.4 + Math.random() * 1.6, size: 10 + Math.random() * 12 });
        for (let k = 0; k < 50; k++) { const a = Math.random() * Math.PI * 2, sp = 120 + Math.random() * 260; sparks.push({ x: S.tx, y: S.ty, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6 - 80, life: 0, max: .8 + Math.random() * .6, col: [200, 160, 110] }); }
        city.crater = { x: S.tx, y: S.ty, t: 0 }; city.sunGone = true; city.nightGoal = 1; city.skyGoal = 3; city.sfb = [];
        if (h) { h.desperate = 2; h.hp = 90; h.glowK = 0; h.pose = 'kneel'; h.cdBolt = 2.5; } } }
    if (city.crater) city.crater.t += dt;
    if (city.nova) { city.nova.t += dt; if (city.nova.t > 1.6) city.nova = null; }
    if (city.ghost) { city.ghost.t += dt; if (city.ghost.t > 1) city.ghost = null; }
    for (const sh of city.shards || []) { sh.t += dt; sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.vy += 90 * dt; sh.vx *= .98; }
    if (city.shards) city.shards = city.shards.filter(sh => sh.t < 1.6);
    if (city.soul) { const L = city.soul; L.t += dt; const k = Math.min(1, L.t / 3.2); L.x = L.x0 + Math.sin(L.t * 2) * 10 * (1 - k); L.y = L.y0 + (city.newStarY - L.y0) * (k * k); if (k >= 1 && !city.newStar) { city.newStar = { x: L.x0, y: city.newStarY, t: 0 }; city.soul = null; } }
    if (city.newStarY === undefined) city.newStarY = 1.3 * TILE; if (city.newStar) city.newStar.t += dt;
    for (const sc of city.scorch || []) sc.t += dt; if (city.scorch) city.scorch = city.scorch.filter(sc => sc.t < sc.max);
    for (const q of city.dfx || []) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; } if (city.dfx) city.dfx = city.dfx.filter(q => q.t < q.max);
    if (h && !h.hidden && h.state !== 'dead' && !(h.desperate === 2) && Math.random() < dt * (h.noon || h.desperate === 1 ? 14 : 6)) (city.dfx = city.dfx || []).push({ kind: 'mote', x: h.x + (Math.random() - .5) * 30, y: h.y - 10 - (h.flyH || 0) + (Math.random() - .5) * 30, vx: (Math.random() - .5) * 8, vy: -12 - Math.random() * 14, t: 0, max: 1.4 + Math.random() }); // golden motes around the god
    if (city.crater && Math.random() < dt * 3) smoke.push({ x: city.crater.x + (Math.random() - .5) * 50, y: city.crater.y, vx: (Math.random() - .5) * 6, vy: -14 - Math.random() * 10, life: 0, max: 2.4, size: 6 + Math.random() * 6 }); // the crater smokes
    if (h && h.desperate === 2 && h.flyH > 0) { h.flyH = Math.max(0, h.flyH - dt * 150); if (h.flyH <= 0) { shake = .5; burst(h.x, h.y + 6, 20, [220, 190, 130]); } } // he falls out of the sky
    if (c && c.raDeath && h) { h.t += dt; // he crumbles into golden sand
      if (c.t > .3 && !c.d1) { c.d1 = true; raSays('Im... posible...', false, 1.4); }
      if (c.t > 2.4) { h.fadeK = Math.max(0, 1 - (c.t - 2.4) / 1.5); if (Math.random() < .9) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - Math.random() * 40, vx: 30 + Math.random() * 40, vy: -10 - Math.random() * 20, life: 0, max: 1.2, col: [240, 200, 110] }); }
      if (c.t > 2.4 && !c.d3) { c.d3 = true; city.shards = []; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; city.shards.push({ x: h.x, y: h.y - 34, vx: Math.cos(a) * (60 + Math.random() * 50), vy: Math.sin(a) * (60 + Math.random() * 50) - 30, r: Math.random() * 6, t: 0 }); } shake = .5; }
      if (c.t > 3.6 && !c.d4) { c.d4 = true; city.soul = { x: h.x, y: h.y - 30, x0: h.x, y0: h.y - 30, t: 0 }; }
      if (c.t > 4.3 && !c.d2) { c.d2 = true; h.finalDeath = true; h.dying = false; killHero(h); h.deadT = 9; } }
    // the fireballs
    for (const b of city.sfb || []) { b.t += dt; if (b.t >= b.dur && !b.hit) { b.hit = true; scorch(b.tx, b.ty, b.R * .7, 7); vfx.push({ kind: 'ripple', x: b.tx, y: b.ty, t: 0, max: .5, r: b.R * 1.8, col: '255,170,80' }); shake = Math.max(shake, b.big ? .35 : .22); for (let k = 0; k < (b.big ? 30 : 18); k++) { const a = Math.random() * Math.PI * 2, s2 = 30 + Math.random() * 110; fire.push({ x: b.tx, y: b.ty, vx: Math.cos(a) * s2, vy: Math.sin(a) * s2 * .6 - 30, life: 0, max: .5 + Math.random() * .4, size: 5 + Math.random() * 4, hot: false }); }
      if (Math.hypot(d.x - b.tx, d.y - b.ty) < b.R && d.inv <= 0 && !d.fly) hurtDragon({ x: b.tx, y: b.ty, dmg: b.dmg }); } }
    if (city.sfb) city.sfb = city.sfb.filter(b => !b.hit || b.t < b.dur + .1);
    for (const b of city.rfb || []) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (Math.random() < .5) fire.push({ x: b.x, y: b.y, vx: -b.vx * .1, vy: -10, life: 0, max: .3, size: b.r * .8, hot: false });
      if (!b.hit && Math.hypot(d.x - b.x, d.y - 6 - b.y) < 10 + b.r && d.inv <= 0 && !d.fly) { b.hit = true; hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); burst(b.x, b.y, 8, [255, 170, 60]); } }
    if (city.rfb) city.rfb = city.rfb.filter(b => !b.hit && b.t < 3 && !solidAt(b.x, b.y));
    if (h && !city.won && h.state === 'dead' && !cine) { city.won = true; city.backT = 8; gold += 240; say('¡Venciste a Ra! El sol se apagó para siempre... +240 oro', '#ffd34a', true); }
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
  }
