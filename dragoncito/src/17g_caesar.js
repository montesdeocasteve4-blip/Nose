  // ===== Julio César: the general who comes after the legion. He fights like the historical man: gladius thrusts ("Veni, vidi, vici"), the pilum, the shield wall, and calls the cohorts =====
  function romeSnd(kind) { // the horn of the legion and a few blows (Web Audio)
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .01, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl, lp, att) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.exponentialRampToValueAtTime(vol, t + (dl || 0) + (att || .01)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); let n = g; if (lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); n = f; } o.connect(g); n.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, hp, dl) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 1.5); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'highpass'; f.frequency.value = hp; g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t + (dl || 0)); };
      if (kind === 'horn') { tone('sawtooth', 117, 112, 1.5, .16, 0, 800, .25); tone('sawtooth', 175, 168, 1.5, .12, 0, 800, .25); tone('sawtooth', 117, 131, .9, .14, 1.4, 800, .1); tone('sawtooth', 175, 196, .9, .1, 1.4, 800, .1); }
      else if (kind === 'stab') { noise(.1, .3, 3500); tone('triangle', 260, 90, .12, .25); }
      else if (kind === 'vici') { noise(.25, .4, 2500); tone('sawtooth', 130, 60, .5, .3, 0, 900); tone('sine', 80, 35, .45, .6); }
      else if (kind === 'clash') { noise(.3, .4, 2000); tone('square', 880, 300, .2, .08); tone('sine', 90, 40, .3, .5); }
    } catch (e) {}
  }
  function csSay(h, txt, life, es) { h.sy = { txt, es: es || '', t: 0, life: life || 2.2 }; }
  function csSpawn() { // the legion has fallen: Caesar walks in from the right
    const R = city.rome; spawnHero('knight', 41.5 * TILE, 5.5 * TILE); const h = heroes[heroes.length - 1];
    Object.assign(h, { cs: true, mini: true, title: ' ', r: 11, speed: 52, face: -1, lock: true, cdStab: 2, cdPilum: 3, cdBrace: 8, rallies: 0, ws: 'walk', wt: 0, vx: 0, vy: 0 });
    h.maxHp = h.hp = bossPool(BOSS_LV.rome, 50); h.dmg = bossDmgAt(BOSS_LV.rome); R.cs = h; R.phase = 1; R.pt = 0; R.chaos = true; cine = { t: 0, x: 33 * TILE, y: 5.5 * TILE, len: 999, rome: true };
  }
  function csIntroUpdate(dt) {
    const R = city.rome, h = R.cs, d = dragon; R.pt += dt; const t = R.pt; for (const o of heroes) if (o.state === 'dead') o.deadT += dt; // (the fallen keep fading while the cutscene plays) d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); d.face = h.x < d.x ? -1 : 1;
    const k = Math.max(0, Math.min(1, (t - .3) / 3.4)); h.x = 41.5 * TILE + (35.2 * TILE - 41.5 * TILE) * (1 - Math.pow(1 - k, 2)); h.vx = k < 1 && k > 0 ? -30 : 0; h.t += dt;
    if (cine) { cine.x += (((h.x + d.x) / 2) + 40 - cine.x) * Math.min(1, dt * 1.5); cine.y = 5.5 * TILE; }
    if (t > .2 && !R.i1) { R.i1 = true; romeSnd('horn'); shake = Math.max(shake, .5); }
    if (t > 1.9 && !R.i2) { R.i2 = true; romeSnd('horn'); shake = Math.max(shake, .35); }
    if (t > .3 && t < 3.8 && Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - Math.random() * 40, vx: 12, vy: -30, life: 0, max: .7, col: [255, 211, 74] });
    if (t > 3.8 && !R.i3) { R.i3 = true; csSay(h, 'ALEA IACTA EST.', 2.6, 'La suerte está echada.'); }
    if (t > 6.2 && !R.i4) { R.i4 = true; csSay(h, 'ROMA BESTIAS NON TIMET.', 3.2, 'Roma no teme a las bestias... las conquista.'); }
    if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (t > 9.6) { cine = null; h.lock = false; h.vx = 0; R.phase = 2; shake = Math.max(shake, .8); romeSnd('clash'); sfx('brazier'); }
  }
  function csTele(h, a, len, life) { h.tl = h.tl || []; h.tl.push({ x: h.x, y: h.y - 6, a, len, t: 0, life }); }
  function updateCaesar(h, dt) {
    const d = dragon; h.t += dt; h.tl = (h.tl || []).filter(o => (o.t += dt) < o.life); if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (h.lock || h.dying) { h.vx = h.vy = 0; return; }
    h.wt += dt; h.cdStab -= dt; h.cdPilum -= dt; h.cdBrace -= dt; const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, hpK = h.hp / h.maxHp, R2 = !!h.rage2, go = s => { h.ws = s; h.wt = 0; h.f = 0; }, sp = h.speed * (R2 ? 1.15 : 1);
    h.face = dx < 0 ? -1 : 1; h.vx = h.vy = 0; h.walk = false;
    if (!h.rage2 && hpK < .5 && h.ws === 'walk') { h.rage2 = true; go('roar'); csSay(h, 'CAESAR NON CEDIT!', 2.6, '¡César no retrocede!'); romeSnd('horn'); shake = Math.max(shake, .8); }
    // (rallyAt: in the Boss Arena he calls them just once, at that part of his life)
    if (h.ws === 'walk' && (h.rallyAt ? h.rallies === 0 && hpK < h.rallyAt : (h.rallies === 0 && hpK < .72) || (h.rallies === 1 && hpK < .36))) { h.rallies++; go('rally'); }
    if (h.ws === 'walk') {
      if (dist > 70) { h.vx = ux * sp; h.vy = uy * sp; h.walk = true; } else if (dist < 44) { h.vx = -ux * sp * .6; h.vy = -uy * sp * .6; h.walk = true; }
      if (h.wt > .5) { if (h.cdStab <= 0 && dist < 100) go('stab'); else if (h.cdPilum <= 0 && dist > 95) { go('pilum'); } else if (h.cdBrace <= 0 && dist < 120) { go('brace'); csSay(h, 'SCVTVM!', 1.3, '¡Escudo!'); } }
    } else if (h.ws === 'stab') { // three quick thrusts with the short sword: VENI, VIDI, VICI
      const T0 = R2 ? [.3, .7, 1.1] : [.4, .95, 1.5];
      if (h.f < 3 && h.wt >= T0[h.f] - .3 && !h.tp) { h.tp = true; csTele(h, Math.atan2(dy, dx), 46, .3); }
      if (h.f < 3 && h.wt >= T0[h.f]) {
        const k = h.f++; h.slT = h.t; h.slA = Math.atan2(dy, dx); h.slK = k; h.tp = false; h.lunge = .12; h.lx = ux; h.ly = uy; romeSnd(k === 2 ? 'vici' : 'stab'); csSay(h, ['VENI!', 'VIDI!', 'VICI!'][k], .8);
        if (!d.dead && d.inv <= 0 && Math.hypot(d.x - (h.x + ux * 26), d.y - (h.y + uy * 26)) < 30) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * (k === 2 ? 1.5 : 1) }); if (k === 2) nudge(d, ux, uy, 260, .18); }
        if (k === 2) { shake = Math.max(shake, .4); burst(h.x + ux * 24, h.y + uy * 24 - 6, 16, [255, 226, 130]); vfx.push({ kind: 'flash', x: h.x + ux * 24, y: h.y - 6, t: 0, max: .3, r: 70, col: '255,226,130' }); }
      }
      if (h.lunge > 0) { h.lunge -= dt; h.vx = h.lx * 230; h.vy = h.ly * 230; }
      if (h.wt > T0[2] + .5) { go('walk'); h.cdStab = R2 ? 3.4 : 4.6; }
    } else if (h.ws === 'pilum') { // he aims with a long line, then throws the javelin (the heavy pilum)
      if (h.wt < .2) h.aim = Math.atan2(dy, dx); if (h.wt < .9 && Math.floor((h.wt - dt) / .15) !== Math.floor(h.wt / .15)) { h.tl = h.tl.filter(o => !o.aim); csTele(h, h.aim, 420, .17); h.tl[h.tl.length - 1].aim = true; }
      if (h.wt > .9 && !h.f) { h.f = 1; romeSnd('stab'); for (const o of R2 ? [-.18, .18] : [0]) { const a = h.aim + o; arrows.push({ x: h.x + Math.cos(a) * 12, y: h.y - 8 + Math.sin(a) * 12, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, life: 0, dmg: h.dmg * 1.1 }); } }
      if (h.wt > 1.3) { go('walk'); h.cdPilum = R2 ? 4.4 : 6; }
    } else if (h.ws === 'brace') { // shield up: he takes half damage, then shoves with it
      h.shield = 1; if (dist > 50) { h.vx = ux * 26; h.vy = uy * 26; h.walk = true; }
      if (h.wt > 1.8) { h.shield = 0; if (dist < 66) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .8 }); nudge(d, ux, uy, 320, .2); shake = Math.max(shake, .4); romeSnd('clash'); } go('walk'); h.cdBrace = 9; }
    } else if (h.ws === 'rally') { // he calls the cohorts: four soldiers run in from the east
      if (h.wt > .15 && !h.f) { h.f = 1; romeSnd('horn'); csSay(h, 'COHORTES, AD ME!', 2, '¡Cohortes, a mí!'); shake = Math.max(shake, .4); }
      if (h.wt > 1.0 && h.f === 1) { h.f = 2; for (let i = 0, n = h.rallyAt ? 2 : 4; i < n; i++) { // (the Boss Arena: only 2 soldiers)
        const arn = !!h.rallyAt, back = h.team === 'B' ? 1 : -1; // (in the Boss Arena they run in from behind him, from his own side)
        spawnHero('knight', arn ? Math.max(1.5 * TILE, Math.min(32.5 * TILE, h.x + back * 5 * TILE)) : 41.8 * TILE, arn ? Math.max(1.5 * TILE, Math.min(12.5 * TILE, h.y + (i - .5) * 1.2 * TILE)) : (4.6 + i * .9) * TILE); const s = heroes[heroes.length - 1]; s.rome = true; s.slot = [0, 0]; s.sp0 = 57; s.cT = 0; burst(s.x, s.y - 8, 10, [255, 220, 130]);
        if (arn) Object.assign(s, { drawFn: drawRomanHero, team: h.team, inv: 0, main: false, face: -back, hp: 260, maxHp: 260, dmg: 9, speed: 57 });
      } }
      if (h.wt > 1.6) go('walk');
    } else if (h.ws === 'roar') { if (h.wt > 1.5) go('walk'); }
    h.speed0 = h.speed; moveBody(h, dt, h.r);
  }
  function csFall(h) { // he is not simply deleted: he staggers, says his last words and falls
    const R = city.rome; h.dying = true; h.hp = 1; h.lock = true; h.shield = 0; h.tl = []; R.phase = 3; R.et = 0; shake = 1; romeSnd('clash'); cine = { t: 0, x: h.x, y: h.y, len: 999, rome: true };
    for (const o of heroes) if (o.rome && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; burst(o.x, o.y - 8, 8, [255, 220, 130]); }
    burst(h.x, h.y - 14, 40, [255, 211, 74]);
  }
  function csEndUpdate(dt) {
    const R = city.rome, h = R.cs, d = dragon; R.et += dt; const t = R.et; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); h.t += dt; h.vx = h.vy = 0;
    h.kneel = Math.min(1, t / 1.4); if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (cine) { cine.x += (h.x - cine.x) * Math.min(1, dt * 2); cine.y += (h.y - cine.y) * Math.min(1, dt * 2); }
    if (t > 1.5 && !R.e1) { R.e1 = true; csSay(h, 'ET TV...?', 3.2, '...así que hasta una bestia.'); }
    if (t > 5 && !R.e2) { R.e2 = true; csSay(h, 'ALEA IACTA ERAT.', 2.8, 'El dado ya estaba echado.'); }
    if (t > .6 && t < 7 && Math.random() < .7) sparks.push({ x: h.x + (Math.random() - .5) * 150, y: h.y - 130, vx: (Math.random() - .5) * 24, vy: 38 + Math.random() * 30, life: 0, max: 2.6, col: Math.random() < .5 ? [90, 170, 70] : [230, 200, 90] }); // laurel leaves fall
    if (t > 5.2 && t < 8) h.fadeA = Math.max(0, 1 - (t - 5.2) / 2.6); if (t > 1 && t < 6 && Math.random() < .3) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - Math.random() * 30, vx: 0, vy: -30, life: 0, max: .8, col: [255, 211, 74] });
    if (t > 8.2 && !city.won) { cine = null; h.state = 'dead'; h.deadT = 9; h.hp = 0; giveXp(h); kills++; gold += 150; city.won = true; city.backT = 5; say('¡Julio César cayó! Roma se rinde... +150 oro', '#ffd34a', true); }
  }
  function csTaken(h, amt) { if (h.lock || h.dying) return 0; return h.shield ? amt * .5 : null; }
  const ROMAN = "'Trajan Pro', Cinzel, 'Palatino Linotype', Georgia, 'Times New Roman', serif";
  const spaced = (px, fn) => { const has = 'letterSpacing' in ctx; if (has) ctx.letterSpacing = px + 'px'; fn(); if (has) ctx.letterSpacing = '0px'; };
  const goldText = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fff6c8'); g.addColorStop(.5, '#e8bd48'); g.addColorStop(1, '#9a6a14'); return g; };
  function laurel(cx, cy, r, side, k) { // a laurel branch curving around the title
    ctx.save(); ctx.translate(cx, cy); ctx.scale(side, 1); ctx.strokeStyle = `rgba(150,190,90,${.9 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * .55, Math.PI * 1.45); ctx.stroke();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (.62 + i * .098), x = Math.cos(a) * r, y = Math.sin(a) * r; ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2 + .5); ctx.fillStyle = i % 2 ? `rgba(120,170,70,${k})` : `rgba(226,196,90,${k})`; ctx.beginPath(); ctx.ellipse(0, 0, 8, 3.2, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  function csHud(top) { // his bar: a gold frame with wings, the name in Roman capitals, marks where he calls the cohorts and where he rages
    const h = bossCs(); if (!h) return; const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = top + 176, k = Math.max(0, h.hp / h.maxHp);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold 13px ${ROMAN}`;
    spaced(2.5, () => { ctx.fillStyle = '#000'; ctx.fillText('IVLIVS CAESAR', W / 2 + 1, top + 161); ctx.fillStyle = goldText(top + 153, top + 169); ctx.fillText('IVLIVS CAESAR', W / 2, top + 160); });
    ctx.font = `italic 9px ${ROMAN}`; ctx.fillStyle = '#e8d49a'; spaced(2, () => ctx.fillText('DICTATOR PERPETVVS', W / 2, top + 172 - 0));
    ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#d6a82c'; ctx.lineWidth = 1.5; ctx.stroke();
    const g = ctx.createLinearGradient(x, 0, x + bw, 0); g.addColorStop(0, h.rage2 ? '#7a0d18' : '#8a1426'); g.addColorStop(1, h.rage2 ? '#ff5a3a' : '#e0a82c'); ctx.fillStyle = '#2a0c10'; ctx.fillRect(x, y, bw, 9); ctx.fillStyle = g; ctx.fillRect(x, y, bw * k, 9);
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, bw * k, 2); for (const m of [.72, .5, .36]) { ctx.fillStyle = k > m ? '#f2cf6a' : 'rgba(255,255,255,.35)'; ctx.fillRect(x + bw * m - .5, y - 1, 1.6, 11); }
    ctx.fillStyle = '#d6a82c'; for (const sd of [-1, 1]) { const ex = W / 2 + sd * (bw / 2 + 6); ctx.beginPath(); ctx.moveTo(ex, y + 4.5); ctx.lineTo(ex + sd * 12, y - 4); ctx.lineTo(ex + sd * 9, y + 4.5); ctx.lineTo(ex + sd * 13, y + 9); ctx.lineTo(ex + sd * 4, y + 8); ctx.closePath(); ctx.fill(); } // little wings at both ends
    ctx.restore();
  }
  const bossCs = () => heroes.find(h => h.cs && h.state !== 'dead'), hpFrac = h => h ? h.hp / h.maxHp : 0;
  function romeCard(t, a, big, sub, tiny) { // a title card: rays, laurels, gilded capitals
    const cx = W / 2, cy = H * .17; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.save(); ctx.translate(cx, cy); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 18; i++) { const ang = i * Math.PI / 9 + t * .08; ctx.fillStyle = 'rgba(255,200,90,.07)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, W * .8, ang, ang + .1); ctx.closePath(); ctx.fill(); } ctx.restore();
    ctx.font = `bold 30px ${ROMAN}`; let tw = 0; spaced(5, () => { tw = ctx.measureText(big).width; }); const fs = Math.min(38, 30 * (W - 110) / tw); ctx.font = `bold ${fs}px ${ROMAN}`; spaced(5, () => { tw = ctx.measureText(big).width; });
    laurel(cx - tw / 2 - 18, cy, fs * .95, -1, a); laurel(cx + tw / 2 + 18, cy, fs * .95, 1, a);
    ctx.strokeStyle = 'rgba(232,189,72,.9)'; ctx.lineWidth = 1.4; for (const dy of [-fs * .95, fs * .95 + 18]) { ctx.beginPath(); ctx.moveTo(cx - tw / 2 - 6, cy + dy); ctx.lineTo(cx - 8, cy + dy); ctx.moveTo(cx + 8, cy + dy); ctx.lineTo(cx + tw / 2 + 6, cy + dy); ctx.stroke(); ctx.fillStyle = '#e8bd48'; ctx.save(); ctx.translate(cx, cy + dy); ctx.rotate(Math.PI / 4); ctx.fillRect(-3, -3, 6, 6); ctx.restore(); }
    ctx.font = `bold ${Math.round(fs * .34)}px ${ROMAN}`; spaced(6, () => { ctx.fillStyle = '#e8d49a'; ctx.fillText(tiny, cx, cy - fs * .95 - 12); });
    ctx.font = `bold ${fs}px ${ROMAN}`; spaced(5, () => { ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(40,16,4,.95)'; ctx.lineJoin = 'round'; ctx.strokeText(big, cx, cy); ctx.fillStyle = goldText(cy - fs * .5, cy + fs * .5); ctx.fillText(big, cx, cy); });
    ctx.font = `italic ${Math.round(fs * .4)}px ${ROMAN}`; spaced(5, () => { ctx.fillStyle = '#000'; ctx.fillText(sub, cx + 1, cy + fs * .95 + 1 + 18 + 14); ctx.fillStyle = '#fff0c0'; ctx.fillText(sub, cx, cy + fs * .95 + 18 + 14); });
    ctx.restore();
  }
  function romeHud(top) { // the black bars and the title cards of his entrance and fall
    const R = city && city.rome; if (!R) return;
    const intro = R.phase === 1, end = R.phase === 3, spk = R.o === 'speech', t = intro ? R.pt : end ? R.et : 0;
    if (spk) { const bh = H * .1 * Math.min(1, R.sp / .8) * (R.sp > 8.8 ? Math.max(0, 1 - (R.sp - 8.8) / .6) : 1); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (intro || end) { const k = intro ? Math.min(1, t / .8) * (t > 9 ? Math.max(0, 1 - (t - 9) / .6) : 1) : Math.min(1, t / .8), bh = H * .1 * k; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
    if (intro && t > 3.2 && t < 9.2) romeCard(t, Math.min(1, (t - 3.2) / .9) * Math.min(1, (9.2 - t) / .6), 'IVLIVS CAESAR', 'DICTATOR PERPETVVS', 'S · P · Q · R');
    if (end && t > 6.2 && t < 8.4) romeCard(t, Math.min(1, (t - 6.2) / .7) * Math.min(1, (8.4 - t) / .5), 'IDVS MARTIAE', 'XLIV ANTE CHRISTVM', 'ROMA');
  }
  function csBubble(h) { // his words, on a little scroll over his head: the Latin and, below it, what it means
    if (!h.sy) return; const lat = h.sy.txt.slice(0, Math.max(1, Math.floor(h.sy.t * 30))), es = h.sy.es; ctx.save(); ctx.textBaseline = 'middle';
    ctx.font = `bold 11px ${ROMAN}`; const lw = spacedWidth(h.sy.txt, 1), ew = es ? (ctx.font = `italic 9px ${ROMAN}`, ctx.measureText(es).width) : 0, bw = Math.min(190, Math.max(lw, ew) + 24), bh = es ? 31 : 20, bx = h.x, by = h.y - 66 - bh / 2;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(bx - bw / 2 + 2, by - bh / 2 + 3, bw, bh); ctx.fillStyle = '#f1e2b8'; ctx.fillRect(bx - bw / 2, by - bh / 2, bw, bh); ctx.strokeStyle = '#8a5a14'; ctx.lineWidth = 1.2; ctx.strokeRect(bx - bw / 2 + .6, by - bh / 2 + .6, bw - 1.2, bh - 1.2); ctx.strokeStyle = 'rgba(138,90,20,.45)'; ctx.strokeRect(bx - bw / 2 + 3, by - bh / 2 + 3, bw - 6, bh - 6);
    for (const sd of [-1, 1]) { ctx.fillStyle = '#d6b66a'; ctx.beginPath(); ctx.roundRect(bx + sd * bw / 2 - 3, by - bh / 2 - 2, 6, bh + 4, 3); ctx.fill(); ctx.strokeStyle = '#7a5010'; ctx.lineWidth = 1; ctx.stroke(); } // the rolled ends
    ctx.fillStyle = '#f1e2b8'; ctx.beginPath(); ctx.moveTo(bx - 4, by + bh / 2); ctx.lineTo(bx, by + bh / 2 + 6); ctx.lineTo(bx + 4, by + bh / 2); ctx.fill();
    ctx.textAlign = 'center'; ctx.font = `bold 11px ${ROMAN}`; ctx.fillStyle = '#5a1018'; spaced(1, () => ctx.fillText(lat, bx, by - (es ? 6 : 0)));
    if (es) { ctx.font = `italic 9px ${ROMAN}`; ctx.fillStyle = '#4a3410'; ctx.fillText(es.slice(0, Math.max(0, Math.floor((h.sy.t - .5) * 40))), bx, by + 8); }
    ctx.restore();
  }
  const spacedWidth = (txt, px) => { const has = 'letterSpacing' in ctx; if (has) ctx.letterSpacing = px + 'px'; const w = ctx.measureText(txt).width; if (has) ctx.letterSpacing = '0px'; return w; };
  function romeGround(time) { // the circle of the arena: gold rings with the twelve Roman numerals, lit when Caesar comes
    const R = city.rome; if (!R || R.phase < 1) return; const k = Math.min(1, (R.phase === 1 ? R.pt / 3 : 1)), cx = 35 * TILE, cy = 5.9 * TILE, rx = 150, ry = 84;
    ctx.save(); ctx.globalAlpha = .75 * k; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, rx); g.addColorStop(0, 'rgba(255,200,90,.06)'); g.addColorStop(1, 'rgba(255,170,60,.18)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
    for (const [m, w, c] of [[1, 3, 'rgba(232,189,72,.85)'], [.86, 1.2, 'rgba(232,189,72,.6)']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.ellipse(cx, cy, rx * m, ry * m, 0, 0, 6.3); ctx.stroke(); }
    ctx.font = `bold 10px ${ROMAN}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const num = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; ctx.fillStyle = 'rgba(255,226,140,.9)'; ctx.fillText(num[i], cx + Math.cos(a) * rx * .93, cy + Math.sin(a) * ry * .93); ctx.fillStyle = 'rgba(232,189,72,.7)'; ctx.fillRect(cx + Math.cos(a) * rx * 1.0 - 1, cy + Math.sin(a) * ry * 1.0 - 1, 3, 3); }
    ctx.restore();
  }
  function drawCaesarHero(h, time) {
    const f = h.face || -1, t = h.t || 0, walk = (Math.abs(h.vx) + Math.abs(h.vy)) > 8, sw = walk ? Math.sin(t * 8) : 0, st = h.ws, dying = h.dying, kn = h.kneel || 0;
    ctx.save(); ctx.translate(h.x, h.y); ctx.globalAlpha = h.fadeA === undefined ? 1 : h.fadeA;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 11, 15, 4.5, 0, 0, 6.3); ctx.fill();
    { // the aura: gold, and crimson once he rages; rays burst out on the third thrust and when he roars
      const rg = h.rage2 || st === 'roar', col = rg ? '255,70,50' : '255,211,74', burst = h.slT !== undefined && h.slK === 2 && h.t - h.slT < .55 ? 1 - (h.t - h.slT) / .55 : st === 'roar' ? .8 : st === 'rally' ? .5 : 0;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -8, 4, 0, -8, 56); g.addColorStop(0, `rgba(${col},${.26 + Math.sin(t * 4) * .06})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -8, 56, 0, 6.3); ctx.fill();
      if (burst > 0 || rg) { const q = burst || .35; ctx.translate(0, -10); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + t * .6, L = 70 + (i % 3) * 22; ctx.fillStyle = `rgba(${col},${.16 * q})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, L * (.6 + .4 * q), a, a + .12); ctx.closePath(); ctx.fill(); } }
      ctx.restore();
    }
    ctx.scale(1.55 * f, 1.55); ctx.translate(0, kn * 5); if (dying) ctx.rotate(kn * .25);
    const wv = Math.sin(t * 5) * 2 + (walk ? Math.sin(t * 8) * 1.5 : 0); // the cloak
    ctx.fillStyle = h.rage2 ? '#a01020' : '#8a1030'; ctx.beginPath(); ctx.moveTo(-3, -9); ctx.lineTo(3, -9); ctx.lineTo(-8 + wv, 9); ctx.quadraticCurveTo(-12, 12, -15 + wv * 1.4, 7); ctx.quadraticCurveTo(-11, -2, -3, -9); ctx.fill(); ctx.fillStyle = '#e0b030'; ctx.fillRect(-15 + wv * 1.3, 6, 7, 1.3);
    ctx.fillStyle = '#c9a24a'; ctx.fillRect(-4, 4 + (kn ? 2 : 0), 2.8, 6 + sw * 1.5); ctx.fillRect(1.2, 4 + (kn ? 2 : 0), 2.8, 6 - sw * 1.5); // greaves
    ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-4.5, 9.4 + sw * 1.4, 3.8, 1.5); ctx.fillRect(1, 9.4 - sw * 1.4, 3.8, 1.5);
    ctx.fillStyle = '#b3202a'; ctx.fillRect(-5.5, -7, 11, 11); for (let k = 0; k < 5; k++) { ctx.fillStyle = '#7a1018'; ctx.fillRect(-5.5 + k * 2.3, 3, 1.5, 4); } // tunic and leather strips
    ctx.fillStyle = '#e0b030'; ctx.beginPath(); ctx.roundRect(-5.5, -8, 11, 9, 2); ctx.fill(); ctx.strokeStyle = '#a07818'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 1); ctx.moveTo(-3, -4); ctx.lineTo(3, -4); ctx.stroke(); // golden cuirass
    ctx.fillStyle = '#d9b98a'; ctx.beginPath(); ctx.arc(0, -12, 4.6, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(0, -13, 4.7, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    ctx.strokeStyle = '#4a8a3a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, -13, 5, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.fillStyle = '#d6b030'; for (let k = 0; k < 5; k++) { const a = Math.PI * (1.1 + k * .2); ctx.beginPath(); ctx.arc(Math.cos(a) * 5, -13 + Math.sin(a) * 5, .9, 0, 6.3); ctx.fill(); } // laurel wreath
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.8, -12.5, 1.2, 1.4); ctx.fillRect(.6, -14.2, 2.8, .7);
    // arms: the shield (scutum) in front, the gladius behind it
    let sx = 6, sy = -1, sc = 1, ang = .5, ext = 0;
    if (st === 'brace' || h.shield) { sx = 9; sy = -5; sc = 1.45; ang = 0; }
    else if (st === 'stab') { const q = h.lunge > 0 ? 1 : .2; ang = -.1; ext = 5 * q; if (h.tp) ang = -.9; }
    else if (st === 'pilum') { ang = -1.3 + Math.min(1, h.wt / .9) * -.2; }
    else if (st === 'rally' || st === 'roar') { ang = -1.9; }
    ctx.save(); ctx.translate(sx, sy); ctx.scale(sc, sc); ctx.fillStyle = '#b3202a'; ctx.strokeStyle = '#e0b030'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(-4, -8, 8, 16, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e0b030'; ctx.beginPath(); ctx.moveTo(-1, -5); ctx.lineTo(2, -.5); ctx.lineTo(0, -.5); ctx.lineTo(2.4, 5); ctx.lineTo(-2, -.5 + .5); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill(); ctx.restore();
    if (st === 'pilum') { ctx.save(); ctx.translate(-2, -7); ctx.rotate(ang); ctx.fillStyle = '#7a5a30'; ctx.fillRect(0, -.8, 18, 1.6); ctx.fillStyle = '#c9ced4'; ctx.fillRect(18, -.6, 12, 1.2); ctx.restore(); }
    else { ctx.save(); ctx.translate(-1 + ext, -3); ctx.rotate(ang); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(0, -1.2, 3, 2.4); ctx.fillStyle = '#e0b030'; ctx.fillRect(3, -2.6, 1.6, 5.2); ctx.fillStyle = '#e8eef4'; ctx.fillRect(4.6, -1, 12, 2); ctx.beginPath(); ctx.moveTo(16.6, -1); ctx.lineTo(19.5, 0); ctx.lineTo(16.6, 1); ctx.fill(); ctx.restore(); }
    ctx.restore();
    if (h.slT !== undefined && h.t - h.slT < .26) { const q = (h.t - h.slT) / .26, a = h.slA; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${h.slK === 2 ? 220 : 240},${h.slK === 2 ? 120 : 190},${1 - q})`; ctx.lineWidth = (h.slK === 2 ? 7 : 4) * (1 - q * .5); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(h.x + Math.cos(a) * 14, h.y - 8 + Math.sin(a) * 14, 28 + q * 8, a - .95, a + .95); ctx.stroke(); ctx.restore(); } // the glint of each thrust
    if (h.dying) { const k = Math.min(1, (h.kneel || 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const bg = ctx.createLinearGradient(h.x - 24, 0, h.x + 24, 0); bg.addColorStop(0, 'rgba(255,211,74,0)'); bg.addColorStop(.5, `rgba(255,230,150,${.45 * k})`); bg.addColorStop(1, 'rgba(255,211,74,0)'); ctx.fillStyle = bg; ctx.fillRect(h.x - 24, h.y - 240, 48, 250); ctx.restore(); } // a column of light
    for (const o of h.tl || []) { const q = o.t / o.life; ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a); ctx.fillStyle = `rgba(255,90,70,${.12 + .3 * q})`; ctx.fillRect(0, -3, o.len, 6); ctx.fillStyle = `rgba(255,225,150,${.25 + .5 * q})`; ctx.fillRect(0, -.8, o.len, 1.6); ctx.restore(); } // telegraphs
    csBubble(h);
  }
