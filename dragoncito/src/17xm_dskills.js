  // ===== Skills of the guild members by rank (F E D C B A S): the ladders of Lía, Nuria and Sol, and everything they do in a mission =====
  const dtSkillsFor = (pt, lv) => { const L = pt.lad || DT_LADDER[pt.role] || []; return L.slice(0, dtRankIdx(lv)); };
  function dtApplySkills(S, pt, lv) { // the skills that are plain numbers
    const ks = new Set(dtSkillsFor(pt, lv).map(x => x.k)); if (pt.skill) ks.add(pt.skill.k); let o = { ...S };
    if (ks.has('e15')) { o.dmg *= 1.15; o.heal *= 1.15; o.sp *= 1.1; } if (ks.has('dmg30')) { o.dmg *= 1.3; o.heal *= 1.3; } if (ks.has('lia_a')) { o.maxHp = Math.round(o.maxHp * 1.15); o.dmg *= 1.5; } if (ks.has('dmg50')) { o.dmg *= 1.5; }
    o.dmg = +o.dmg.toFixed(2); o.heal = +o.heal.toFixed(2); o.sp = +o.sp.toFixed(3); return o;
  }
  const DS_BOSSES = ['boss', 'zb', 'sn', 'kg', 'cv', 'vt', 'wl'];
  const dgTeamMul = () => (city && city.gb && city.gb.al && city.gb.al.some(o => !o.dead && o.sks && o.sks.has('teamdmg')) ? 1.3 : 1); // Sol's Bendición eterna
  function dsFx(a, txt, dur) { const G = city.gb; a.fxs = (a.fxs || []).filter(f => f.until > G.t); a.fxs.push({ txt, until: G.t + dur }); } // (the name of the skill in use, shown above the member in the lab)
  function dsStartDash(a, tg, mult, spd, maxLen, gap) { // a short lunge towards an enemy
    const dx = tg.x - a.x, dy = tg.y - a.y, L = Math.hypot(dx, dy) || 1, len = Math.max(0, Math.min(L - gap, maxLen)); a.dash = { t: 0, len: Math.max(.08, len / spd), vx: dx / L * spd, vy: dy / L * spd, mult }; a.ws = 'walk'; a.wt = 0; a.face = dx < 0 ? -1 : 1; dsSnd('swish'); burst(a.x, a.y - 4, 6, [255, 255, 255]);
  }
  function dsShot(a, tg, o) { const G = city.gb, dx = tg.x - a.x, dy = tg.y - 4 - a.y, L = Math.hypot(dx, dy) || 1; (G.sk = G.sk || []).push({ type: o.type, x: a.x, y: a.y - 6, vx: dx / L * o.spd, vy: dy / L * o.spd, life: o.life, dmg: o.dmg, r: o.r, hit: new Set(), big: !!o.big }); a.face = dx < 0 ? -1 : 1; }
  function dsAllyActives(a, dt, gobs) { // returns true while the ally is busy (lunging, in dragon form)
    const G = city.gb, ks = a.sks; a.cds = a.cds || {}; for (const k in a.cds) if (a.cds[k] > 0) a.cds[k] -= dt; if (a.hasteC > 0) a.hasteC -= dt; if (a.fb > 0) a.fb -= dt; if (a.dragonF > 0) a.dragonF -= dt;
    const rdy = k => !(a.cds[k] > 0), arm = (k, c) => { a.cds[k] = c; }, dist = h => Math.hypot(h.x - a.x, h.y - a.y), near = (R, f) => { let t = null, bd = R; for (const h of gobs) { if (f && !f(h)) continue; const d = dist(h); if (d < bd) { bd = d; t = h; } } return t; }, base = () => a.dmg * dgTeamMul();
    if (a.dash) { const D = a.dash; D.t += dt; dsMove(a, D.vx * dt, D.vy * dt); a.walk = true; if (D.t >= D.len) { a.dash = null; a.walk = false; for (const h of gobs) if (dist(h) < 32) { dgDamageGob(h, base() * D.mult); burst(h.x, h.y - 6, 6, [255, 230, 160]); } dsSnd('bonk'); } return true; }
    if (a.dragonF > 0) { // Nuria's dragon form: flames around her, she charges the enemies near her at double speed
      const tg = near(300);
      if (!tg) { a.cds.dragonS = Math.max(0, (a.cds.dragonS || 0) - a.dragonF); a.dragonF = 0; a.fxs = (a.fxs || []).filter(f => f.txt !== 'Forma de dragón'); floatTxt(a.x, a.y - 26, 'Forma de dragón cancelada'); } // (nobody near: she cancels it, and the time she had left comes off the cooldown; she goes back to following you)
      else {
        a.dfT = (a.dfT || 0) - dt; if (a.dfT <= 0) { a.dfT = .35; for (const h of gobs) if (dist(h) < 56) { dgDamageGob(h, base() * 1.2); h.burn = Math.max(h.burn || 0, .35); h.fireSrc = 'dragon'; } }
        const dx = tg.x - a.x, dy = tg.y - a.y, L = Math.hypot(dx, dy) || 1; if (L > 26) { dsMove(a, dx / L * 152 * dt, dy / L * 152 * dt); a.walk = true; } else a.walk = false; a.face = dx < 0 ? -1 : 1; return true;
      }
    }
    if (ks.has('hasteC') && rdy('hasteC') && near(210)) { a.hasteC = 5; dsFx(a, 'Frenesí veloz', 5); arm('hasteC', 15); floatTxt(a.x, a.y - 26, '¡Frenesí!'); burst(a.x, a.y - 6, 10, [120, 200, 255]); }
    if (ks.has('fireblade') && rdy('fireblade') && near(210)) { a.fb = 6; dsFx(a, 'Espada de fuego', 6); arm('fireblade', 18); floatTxt(a.x, a.y - 26, '¡Espada de fuego!'); burst(a.x, a.y - 6, 12, [255, 150, 60]); }
    if (ks.has('dragonS') && rdy('dragonS') && near(230)) { a.dragonF = 6; dsFx(a, 'Forma de dragón', 6); arm('dragonS', 25); floatTxt(a.x, a.y - 26, '¡Forma de dragón!'); burst(a.x, a.y - 6, 22, [255, 120, 40]); dsSnd('crack'); }
    if (ks.has('tpkill') && rdy('tpkill')) { const tg = near(240, h => !DS_BOSSES.includes(h.dgg) && h.hp < h.maxHp * .3 && h.hp > 0); if (tg) { arm('tpkill', 10); dsFx(a, 'Cazadora', 1.4); burst(a.x, a.y - 6, 10, [190, 150, 255]); a.x = tg.x - (tg.x > a.x ? 16 : -16); a.y = tg.y; a.face = tg.x < a.x ? -1 : 1; burst(a.x, a.y - 6, 14, [190, 150, 255]); floatTxt(a.x, a.y - 26, '¡Ejecución!'); dgDamageGob(tg, tg.hp + 5); dsSnd('crack'); } }
    if (ks.has('ramD') && rdy('ramD')) { const tg = near(150, h => dist(h) > 34); if (tg) { arm('ramD', 10); dsFx(a, 'Embestida', 1); dsStartDash(a, tg, 1.4, 380, 96, 20); floatTxt(a.x, a.y - 26, '¡Embestida!'); return true; } }
    if (ks.has('thrustD') && rdy('thrustD')) { const tg = near(140, h => dist(h) > 30); if (tg) { arm('thrustD', 6); dsFx(a, 'Estocada', 1); dsStartDash(a, tg, 1.6, 460, 140, 16); floatTxt(a.x, a.y - 26, '¡Estocada!'); return true; } }
    if (ks.has('slashB') && rdy('slashB')) { const tg = near(190); if (tg) { arm('slashB', 9); dsFx(a, 'Corte perfecto', 1.3); dsShot(a, tg, { type: 'slash', spd: 420, life: .45, dmg: base() * 2.5, r: 16 }); floatTxt(a.x, a.y - 26, '¡Corte perfecto!'); dsSnd('swish'); } }
    if (ks.has('burstS') && rdy('burstS')) { const tg = near(220); if (tg) { arm('burstS', 14); dsFx(a, 'Ráfaga de cortes', 1.4); dsShot(a, tg, { type: 'slash', spd: 380, life: .55, dmg: base() * 5, r: 30, big: true }); floatTxt(a.x, a.y - 26, '¡Ráfaga de cortes!'); dsSnd('crack'); } }
    if (ks.has('orb') && rdy('orb')) { const tg = near(230); if (tg) { arm('orb', 2.4); dsFx(a, 'Bola de energía', .9); dsShot(a, tg, { type: 'orb', spd: 300, life: .8, dmg: a.dmg * dgTeamMul(), r: 9 }); dsSnd('chirp'); } }
    if (ks.has('ultS') && rdy('ultS')) { const hurt = G.al.some(o => !o.dead && o.hp < o.maxHp * .5), tg = near(240); if (tg && (gobs.filter(h => dist(h) < 240).length >= 2 || hurt)) { arm('ultS', 30); dsFx(a, 'Escudo y gran bola', 5); G.drT = 5; let sum = DSD.dmg; for (const o of G.al) if (!o.dead) sum += o.dmg; dsShot(a, tg, { type: 'orb', spd: 230, life: 1.3, dmg: sum * 2, r: 22, big: true }); floatTxt(a.x, a.y - 28, '¡Escudo del grupo!'); burst(a.x, a.y - 6, 18, [140, 200, 255]); dsSnd('chirp'); } }
    return false;
  }
  function dsSkillsUpdate(dt) { // the energy cuts and balls, and the shield of the team
    const G = city.gb; if (G.drT > 0) G.drT -= dt; const S = G.sk; if (!S || !S.length) return; const gobs = heroes.filter(h => h.dgg && h.state !== 'dead' && !h.hide && !h.intro && !h.untouchable);
    for (let i = S.length - 1; i >= 0; i--) { const p = S[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (solidAt(p.x, p.y) && p.type === 'orb') p.life = 0;
      for (const h of gobs) if (!p.hit.has(h) && h.state !== 'dead' && Math.hypot(h.x - p.x, h.y - 4 - p.y) < p.r + (h.r || 7)) { p.hit.add(h); dgDamageGob(h, p.dmg); burst(h.x, h.y - 6, p.big ? 14 : 8, p.type === 'orb' ? [150, 230, 255] : [255, 255, 220]); if (p.type === 'orb' && !p.big) p.life = 0; }
      if (p.life <= 0) S.splice(i, 1); }
  }
  function dsLongBehind(a, time) { // Nuria's dragon form, drawn just BEHIND her (the whiskers come in front, see dsLongFront): a short coiled body, legs with claws, scales, belly, spikes, mane, antlers, fangs and lightning, all at 80% and fading towards the tail
    const x = a.x, y = a.y, f = a.face || 1, ol = '#3a0a06', N = 8, P = [], st = evoStage(a.pid, a.lv) || 0, grow = Math.max(0, Math.min(1, 1 - a.dragonF / 6)), L = 1 + .08 * st, S = 1.2 + .3 * grow + .05 * st;
    for (let i = 0; i <= N; i++) { const t = i / N, wob = Math.sin(time * 6 - i * .9) * (3 + t * 4); P.push({ x: x + f * (16 - t * 40 * L) + wob * .3, y: y - 22 - t * 10 - Math.sin(time * 3 - i * .8) * 3 + wob * .5, k: 1 - t, r: 3.6 + 4.6 * Math.pow(1 - t, .6), a: 0 }); }
    for (let i = 0; i <= N; i++) { const q = P[Math.max(0, i - 1)], o = P[Math.min(N, i + 1)]; P[i].a = Math.atan2(q.y - o.y, q.x - o.x) || 0; }
    const H = P[0]; a._lh = { x: H.x, y: H.y, f, ph: time * 6, x0: x, y0: y, S }; // (the whiskers are drawn from here, in front of her)
    const gA = i => .8 * (.4 + .6 * P[i].k * P[i].k); // the body fades smoothly towards the tail; the head is the most solid part
    ctx.save(); ctx.translate(x, y); ctx.scale(S, S); ctx.translate(-x, -y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // a warm glow under the body
    ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i <= N; i += 2) { ctx.globalAlpha = .3 * P[i].k; ctx.fillStyle = '#ff7828'; ctx.beginPath(); ctx.arc(P[i].x, P[i].y, P[i].r * 2.2, 0, 6.3); ctx.fill(); } ctx.globalCompositeOperation = 'source-over';
    // legs with claws
    for (const li of [2, 5]) { const p = P[li], sw = Math.sin(time * 10 + li) * .5; ctx.globalAlpha = gA(li); for (const side of [1, -1]) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a + side * (1.5 + sw)); ctx.strokeStyle = '#7a1a0c'; ctx.lineWidth = p.r * .5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(p.r * 1.2, 0); ctx.lineTo(p.r * 1.7, p.r * .45 * side); ctx.stroke(); ctx.strokeStyle = '#fff1d0'; ctx.lineWidth = 1.2; for (const c of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(p.r * 1.7, p.r * .45 * side); ctx.lineTo(p.r * 2.1, p.r * .45 * side + c * 2.6); ctx.stroke(); } ctx.restore(); } }
    // outline, then the body from the tail to the neck, with the scales, belly and spikes
    for (let i = N; i >= 0; i--) { const p = P[i]; ctx.globalAlpha = gA(i); ctx.fillStyle = ol; ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 1.5, 0, 6.3); ctx.fill(); }
    for (let i = N; i >= 0; i--) { const p = P[i], a2 = p.a, nx = -Math.sin(a2), ny = Math.cos(a2); ctx.globalAlpha = gA(i);
      if (i % 2 === 0) { ctx.fillStyle = '#8a1a0c'; ctx.beginPath(); ctx.moveTo(p.x - nx * p.r * .6 - Math.cos(a2) * p.r * .6, p.y - ny * p.r * .6 - Math.sin(a2) * p.r * .6); ctx.lineTo(p.x - nx * p.r * 1.8, p.y - ny * p.r * 1.8); ctx.lineTo(p.x - nx * p.r * .6 + Math.cos(a2) * p.r * .6, p.y - ny * p.r * .6 + Math.sin(a2) * p.r * .6); ctx.fill(); }
      const g = ctx.createRadialGradient(p.x - nx * p.r * .3, p.y - ny * p.r * .3, 0, p.x, p.y, p.r); g.addColorStop(0, '#ff9a4a'); g.addColorStop(.7, '#d8392a'); g.addColorStop(1, '#8a1a0c'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.3); ctx.fill();
      ctx.strokeStyle = 'rgba(255,220,150,.6)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.arc(p.x - Math.cos(a2) * p.r * .2, p.y - Math.sin(a2) * p.r * .2, p.r * .7, a2 - 1, a2 + 1); ctx.stroke();
      ctx.fillStyle = 'rgba(255,230,170,.85)'; ctx.beginPath(); ctx.ellipse(p.x + nx * p.r * .55, p.y + ny * p.r * .55, p.r * .45, p.r * .3, a2, 0, 6.3); ctx.fill(); }
    // a flame tuft at the tail
    { const t = P[N]; ctx.globalAlpha = gA(N); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { ctx.fillStyle = `rgba(255,170,60,${.5 - k * .12})`; ctx.beginPath(); ctx.arc(t.x - Math.cos(t.a) * (5 + k * 4), t.y - Math.sin(t.a) * (5 + k * 4) + Math.sin(time * 12 + k) * 2, 5 - k, 0, 6.3); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; }
    // the head: mane, antlers, open jaw with fangs, a skull with scales, burning eyes
    const jaw = .3 + Math.max(0, Math.sin(time * 7)) * .3;
    ctx.save(); ctx.globalAlpha = .8; ctx.translate(H.x + f * 4, H.y - 2); ctx.scale(f * 1.05, 1.05);
    for (let k = 0; k < 4; k++) { const w = Math.sin(time * 8 + k * 1.7) * 3; ctx.strokeStyle = k % 2 ? '#ffb070' : '#fff0c0'; ctx.lineWidth = 2.2 - k * .3; ctx.beginPath(); ctx.moveTo(-3, -5 + k * 1.6); ctx.bezierCurveTo(-9, -10 + k * 1.5 + w, -14, -2 + k * 2 - w, -18 - k * 2.5, -6 + k * 3); ctx.stroke(); }
    ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(2, -6); ctx.quadraticCurveTo(-4, -15, -13, -17); ctx.moveTo(-5, -13); ctx.lineTo(-5, -19); ctx.moveTo(5, -6); ctx.quadraticCurveTo(1, -14, -6, -21); ctx.stroke(); // antlers
    ctx.save(); ctx.translate(2, 3); ctx.rotate(jaw); ctx.fillStyle = '#8a1a0c'; ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(13, 1); ctx.lineTo(12, 4); ctx.lineTo(-1, 4); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ffe2a0'; ctx.fillRect(-1, 2.8, 13, 1.2); ctx.fillStyle = '#ffffff'; for (const fx of [3, 6, 9]) { ctx.beginPath(); ctx.moveTo(fx, 1); ctx.lineTo(fx + .8, -2.6); ctx.lineTo(fx + 1.6, 1); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#ff9a4a'; ctx.beginPath(); ctx.moveTo(-5, 3); ctx.quadraticCurveTo(-7, -5, -1, -7); ctx.quadraticCurveTo(6, -9, 10, -5); ctx.quadraticCurveTo(15, -4, 17, -2); ctx.quadraticCurveTo(18, 2, 15, 3); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ol; ctx.lineWidth = 1; ctx.stroke(); // skull
    ctx.fillStyle = '#ffffff'; for (const fx of [5, 9, 13]) { ctx.beginPath(); ctx.moveTo(fx, 2.2); ctx.lineTo(fx + .8, 6); ctx.lineTo(fx + 1.6, 2); ctx.fill(); } // upper fangs
    ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.arc(2, -3, 1.7, 0, 6.3); ctx.fill(); ctx.fillStyle = '#c01010'; ctx.beginPath(); ctx.arc(2.5, -3, .8, 0, 6.3); ctx.fill(); // burning eye
    ctx.fillStyle = '#8a1a0c'; ctx.beginPath(); ctx.moveTo(-1, -7); ctx.lineTo(9, -5); ctx.lineTo(8, -3.5); ctx.lineTo(-2, -5.5); ctx.closePath(); ctx.fill(); // angry brow
    ctx.restore();
    // lightning crackling around it
    ctx.globalAlpha = .6; ctx.strokeStyle = 'rgba(255,240,180,.9)'; ctx.lineWidth = 1.2; for (let n = 0; n < 2; n++) { if (Math.random() < .5) continue; const p = P[Math.floor(Math.random() * P.length)]; let lx = p.x, ly = p.y; ctx.beginPath(); ctx.moveTo(lx, ly); for (let k = 0; k < 3; k++) { lx += (Math.random() - .5) * 20; ly += (Math.random() - .5) * 20; ctx.lineTo(lx, ly); } ctx.stroke(); }
    ctx.restore();
  }
  function dsLongFront(a, time) { // only the whiskers of the dragon form go in front of Nuria
    const h = a._lh; if (!h) return; const { x, y, f, ph, x0, y0, S } = h;
    ctx.save(); ctx.translate(x0, y0); ctx.scale(S, S); ctx.translate(-x0, -y0); ctx.globalAlpha = .8; ctx.strokeStyle = '#ffe2a0'; ctx.lineWidth = 1; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + f * 10, y + 1 + i * 2); ctx.quadraticCurveTo(x + f * (18 + i * 3), y + 6 + i * 4 + Math.sin(ph + i) * 2, x + f * (26 + i * 4), y + 8 + i * 5 + Math.sin(ph + i) * 3); ctx.stroke(); }
    ctx.restore();
  }
  function dsSkillsWorld(time) { // the visible part: energy cuts, balls, the fire sword, the dragon form, the haste and the shield
    const G = city && city.gb; if (!G) return;
    for (const p of G.sk || []) { ctx.save(); ctx.translate(p.x, p.y); ctx.globalCompositeOperation = 'lighter'; const a = Math.atan2(p.vy, p.vx);
      if (p.type === 'slash') { ctx.rotate(a); ctx.strokeStyle = 'rgba(255,255,230,.95)'; ctx.lineWidth = p.big ? 5 : 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-p.r * .4, 0, p.r * 1.4, -1.1, 1.1); ctx.stroke(); ctx.strokeStyle = 'rgba(255,150,200,.6)'; ctx.lineWidth = p.big ? 9 : 5; ctx.stroke(); }
      else { const g = ctx.createRadialGradient(0, 0, 1, 0, 0, p.r * 1.6); g.addColorStop(0, 'rgba(230,255,255,.95)'); g.addColorStop(.5, 'rgba(120,220,255,.6)'); g.addColorStop(1, 'rgba(80,160,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.r * 1.6, 0, 6.3); ctx.fill(); }
      ctx.restore(); }
    const mine = G.al.slice(); for (const a of mine) { if (a.dead) continue; const x = a.x, y = a.y;
      if (a.fb > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const f = .7 + .3 * Math.sin(time * 14 + i * 2); ctx.fillStyle = i % 2 ? 'rgba(255,200,70,.85)' : 'rgba(255,100,30,.85)'; ctx.beginPath(); ctx.moveTo(x + a.face * (7 + i * 2.6) - 2, y - 2); ctx.quadraticCurveTo(x + a.face * (8 + i * 2.6), y - 12 * f, x + a.face * (9 + i * 2.6) + 2, y - 2); ctx.closePath(); ctx.fill(); } ctx.restore(); }
      if (a.dragonF > 0) dsLongFront(a, time);
      if (a.hasteC > 0) { ctx.save(); ctx.strokeStyle = 'rgba(140,210,255,.7)'; ctx.lineWidth = 1.6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - a.face * (10 + i * 5), y - 10 + i * 5); ctx.lineTo(x - a.face * (22 + i * 5), y - 10 + i * 5); ctx.stroke(); } ctx.restore(); } }
    if (G.drT > 0) { ctx.save(); ctx.strokeStyle = `rgba(140,200,255,${.35 + .2 * Math.sin(time * 8)})`; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(120,180,255,.12)'; for (const t of G.al.filter(o => !o.dead).concat(dragon.dead ? [] : [dragon])) { ctx.beginPath(); ctx.arc(t.x, t.y - 4, 16, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore(); }
  }
