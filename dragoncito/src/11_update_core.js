  // ---------- Update ----------
  function moveBody(o, dt, r) {
    const nx = o.x + o.vx * dt;
    if (!solidAt(nx + Math.sign(o.vx) * r, o.y - 4) && !solidAt(nx + Math.sign(o.vx) * r, o.y + 8)) o.x = nx; else o.vx = 0;
    const ny = o.y + o.vy * dt;
    const edge = o.vy > 0 ? 10 : -6;
    if (!solidAt(o.x - r + 2, ny + edge) && !solidAt(o.x + r - 2, ny + edge)) o.y = ny; else o.vy = 0;
  }

  function fitsAt(x, y, r) { // the same edges moveBody checks
    return !solidAt(x - r, y - 4) && !solidAt(x + r, y - 4) && !solidAt(x - r, y + 8) && !solidAt(x + r, y + 8) &&
      !solidAt(x - r + 2, y + 10) && !solidAt(x + r - 2, y + 10) && !solidAt(x - r + 2, y - 6) && !solidAt(x + r - 2, y - 6);
  }
  function freeDragon(d) { // pops the dragon out to the closest open ground
    if (fitsAt(d.x, d.y, d.r)) return;
    for (let rad = 4; rad <= 160; rad += 4) for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2, x = d.x + Math.cos(a) * rad, y = d.y + Math.sin(a) * rad;
      if (fitsAt(x, y, d.r)) { d.x = x; d.y = y; d.vx = d.vy = 0; return; }
    }
  }
  function regenMult(d) {
    if (mode === 'dungeon' && calm && !cine) return 50; // resting in the dungeon: no waves coming
    if (mode === 'dungeon' && !calm && !waveActive && !spawnQueue.length && !portals.length && !heroes.some(h => h.state !== 'dead' && !h.watcher)) return 10; // the short pause between waves
    return outOfCombat(d) ? 50 : 1;
  }
  function outOfCombat(d) { return !waveActive && !spawnQueue.length && !portals.length && !cine && !arena && !endless && !heroes.some(h => h.state !== 'dead' && !h.watcher && !h.dormant && !h.static && Math.hypot(h.x - d.x, h.y - d.y) < 460); }
  function updateDragon(dt) {
    const d = dragon;
    d.t += dt * (1 + Math.hypot(d.vx, d.vy) / 40);
    if (d.dead) { d.vx *= .9; d.vy *= .9; d.firing = false; if (dBan) { for (const m of minions) if (m.banner) burst(m.x, m.y - 6, 8, [255, 220, 140]); minions = minions.filter(m => !m.banner); dBan = null; } return; }
    if (d.fly) updateFly(d, dt);
    else if (d.bite) updateBite(d, dt);
    else if (d.pushT > 0) { d.pushT -= dt; d.vx = d.pvx; d.vy = d.pvy; d.pvx *= .88; d.pvy *= .88; moveBody(d, dt, d.r); } // knocked back
    else if (d.dash > 0) { d.dash -= dt; d.vx = d.dirX * 300; d.vy = d.dirY * 300; moveBody(d, dt, d.r); } // short scratch dash
    else {
    let ix = cine ? 0 : joy.x, iy = cine ? 0 : joy.y;
    if (keys['arrowleft'] || keys['a']) ix -= 1;
    if (keys['arrowright'] || keys['d']) ix += 1;
    if (keys['arrowup'] || keys['w']) iy -= 1;
    if (keys['arrowdown'] || keys['s']) iy += 1;
    const mag = Math.hypot(ix, iy);
    if (mag > 1) { ix /= mag; iy /= mag; }

    const speed = 85 * incSpeedMul() * (mode === 'death' ? 1.25 : 1) * (bigD && calm ? 2 : 1) * (endless ? 1 + endless.b.spd : 1) * (d.slowT > 0 ? .5 : 1);
    const slide = mode === 'ice' && !d.fly && onIce(d.x, d.y + 6), sw = !slide && tmap() && tmap().swim, grip = slide ? 1.5 : cmoFree() ? 1.7 : sw ? 2.4 : 12, top = slide ? 1.3 : sw ? 1.1 : 1; // on ice you skate: slow to turn, slow to stop (and underwater you swim: you glide and drift)
    d.vx += (ix * speed * top - d.vx) * Math.min(1, dt * grip);
    d.vy += (iy * speed * top - d.vy) * Math.min(1, dt * grip);
    if (slide && Math.hypot(d.vx, d.vy) > 40 && Math.random() < .4) sparks.push({ x: d.x + (Math.random() - .5) * 10, y: d.y + 10, vx: -d.vx * .1, vy: -10, life: 0, max: .4, col: [220, 240, 255] });
    if (mag > 0.2) {
      const a = Math.round(Math.atan2(iy, ix) / (Math.PI / 4)) * (Math.PI / 4);
      d.dirX = Math.round(Math.cos(a) * 1000) / 1000;
      d.dirY = Math.round(Math.sin(a) * 1000) / 1000;
      if (Math.abs(ix) > 0.15) d.face = ix > 0 ? 1 : -1;
    }
    moveBody(d, dt, dsAny() ? 8 : d.r); // (the little disguised dragon of Dungeon Story fits through where it looks like it fits)
    }
    if (!d.fly && !fitsAt(d.x, d.y, d.r)) { d.stuckT = (d.stuckT || 0) + dt; if (d.stuckT > 0.25) { freeDragon(d); d.stuckT = 0; } } else d.stuckT = 0;
    d.inv = Math.max(0, d.inv - dt);
    // regeneration over time (from upgrades only)
    { const b0 = up.regen * 0.6, m = regenMult(d), rg = olyRegenBoost() ? Math.max(up.regen, 1) * 0.6 * 50 : m > 1 ? Math.max(b0, .2) * m : b0; if (rg > 0 && !dsAny()) d.hp = Math.min(d.maxHp, d.hp + rg * dt); } // regeneration: x50 out of combat (also resting in the dungeon), x10 in the short pause between waves (the base has a small minimum so level 1 heals too)
    if (endless && endless.b.regen) d.hp = Math.min(d.maxHp, d.hp + endless.b.regen * dt);
    // claw scratch
    d.clawCd = Math.max(0, d.clawCd - dt);
    d.claw = Math.max(0, d.claw - dt);
    d.lunge = Math.max(0, d.lunge - dt);
    if (clawPressed) { clawPressed = false; if (d.clawCd <= 0 && !cine && !d.fly && !d.bite) scratch(); }
    d.flyCd = Math.max(0, (d.flyCd || 0) - dt);
    if (flyPressed) { flyPressed = false; if (d.flyCd <= 0 && !d.fly && !d.bite && !cine && !calm) startFly(); }
    d.potionCd = Math.max(0, (d.potionCd || 0) - dt); d.shieldT = Math.max(0, (d.shieldT || 0) - dt); if (d.potionFx) { d.potionFx.t += dt; if (d.potionFx.t > 2.2) d.potionFx = null; }
    if (potionPressed) { potionPressed = false; if (d.potionCd <= 0 && !d.fly && !d.bite && !cine && !calm && !arena && !d.dead) usePotion(d); }
    d.tailCd = Math.max(0, (d.tailCd || 0) - dt); if (d.tailFx) { d.tailFx.t += dt; if (d.tailFx.t > .5) d.tailFx = null; }
    if (tailPressed) { tailPressed = false; if (d.tailCd <= 0 && !d.fly && !d.bite && !cine && !calm && !arena && !d.dead) useTail(d); }
    d.biteCd = Math.max(0, (d.biteCd || 0) - dt); if (lvPanelT > 0) { lvPanelT -= dt; lvPanel.style.opacity = lvPanelT <= 0 ? '0' : (.8 * Math.min(1, lvPanelT / 4.5)).toFixed(3); }
    if (bitePressed) { bitePressed = false; if (d.biteCd <= 0 && !d.fly && !d.bite && !cine && !calm && !arena) startBite(d); }
    flyCdEl.style.height = (d.flyCd / flyCdMax() * 100) + '%';
    if (awakePressed) { awakePressed = false; if (d.hits >= awakeHits() && !awake && !cine && (!cmoOn() || cmoFree())) startAwakening(); }
    const pct = Math.min(1, d.hits / awakeHits()) * 100;
    awakeBtn.style.background = `conic-gradient(#ffb03a ${pct}%, #3a2a1a 0)`;
    awakeBtn.classList.toggle('ready', pct >= 100 && !awake);
    clawCdEl.style.height = (d.clawCd / clawCdMax() * 100) + '%';
    d.bannerCd = Math.max(0, (d.bannerCd || 0) - dt);
    if (bannerPressed) { bannerPressed = false; if (d.bannerCd <= 0 && !dBan && !cine && !calm && !d.fly && !d.dead && !arena) plantBanner(d); }
    updateBanner(dt, d);
    { const sk = stormOn() ? 'storm' : 'fire'; if (fireBtn.firstChild && fireBtn.firstChild.nodeType === 3 && fireBtn.firstChild.nodeValue !== ATK[sk].ico) fireBtn.firstChild.nodeValue = ATK[sk].ico; const fbg = sk === 'storm' ? 'radial-gradient(circle at 40% 35%, #bfeaff, #2a6ad8 70%)' : ''; if (fireBtn.style.background !== fbg) fireBtn.style.background = fbg; }
    for (const [sl, bt, cdEl] of [['s2', clawBtn, clawCdEl], ['s3', flyBtn, flyCdEl]]) { const k = loSkill(sl); if (bt.firstChild && bt.firstChild.nodeType === 3 && bt.firstChild.nodeValue !== ATK[k].ico) bt.firstChild.nodeValue = ATK[k].ico; cdEl.style.height = ((k === 'claw' ? d.clawCd / clawCdMax() : k === 'fly' ? (d.flyCd || 0) / FLY_CD : k === 'bite' ? (d.biteCd || 0) / BITE_CD : k === 'potion' ? (d.potionCd || 0) / POTION_CD : k === 'tail' ? (d.tailCd || 0) / TAIL_CD : d.bannerCd / 30) * 100) + '%'; const bg = k === 'banner' ? 'radial-gradient(circle at 40% 35%, #f0c060, #8a4a10 70%)' : k === 'bite' ? 'radial-gradient(circle at 40% 35%, #7fd0ff, #1a4a8a 70%)' : k === 'potion' ? 'radial-gradient(circle at 40% 35%, #9af0a8, #1a7a4a 70%)' : k === 'tail' ? 'radial-gradient(circle at 40% 35%, #6ad8b8, #1f7a6a 70%)' : ''; if (bt.style.background !== bg) bt.style.background = bg; }
    if (d.claw2T > 0) { d.claw2T -= dt; if (d.claw2T <= 0) clawHit(true); }
    // fire fuel: short bursts are free, holding it empties the tank
    if (overheat > 0) {
      overheat -= dt;
      fuel = Math.min(1, fuel + dt * 0.35);
      d.firing = false;
    } else if (fireHeld && fuel > 0 && !cine && !(d.wet > 0) && !d.fly && !d.bite) {
      d.firing = true;
      fuel -= dt / (fireSecs() * (endless ? 1 + endless.b.fire + .2 * (endless.b.storm || 0) : dsAny() ? dsStamina() : 1)); // seconds of continuous fire
      if (fuel <= 0) {
        fuel = 0; overheat = 1.3;
        for (let i = 0; i < 6; i++) smoke.push({ x: d.x + d.face * 14, y: d.y - 10, vx: d.face * 10 + (Math.random() - .5) * 15, vy: -25 - Math.random() * 15, life: 0, max: .9, size: 3 });
      }
    } else {
      d.firing = false;
      fuel = Math.min(1, fuel + dt * 0.6);
    }
    fireBtn.classList.toggle('empty', overheat > 0 || d.wet > 0);
    fireBtn.style.visibility = clawBtn.style.visibility = cine || trans ? 'hidden' : '';
    { const tv = !!(city && TRAVEL[mode] && !arena); if (document.body.classList.contains('travel') !== tv) document.body.classList.toggle('travel', tv); }
    dsUi();
    opsTermBtn.hidden = !(city && mode === 'incops' && city.ops && city.ops.nearTerm && !cine && !trans && !shopOpen);
    exitBtnEl.hidden = !(city && TRAVEL[mode] && !TRAVEL[mode].noExit && !cine && !trans && !arena); // the way out of a travel map: a button, no portal
    { const bd = !!(bigD && mode === 'dungeon'); if (document.body.classList.contains('bigd') !== bd) document.body.classList.toggle('bigd', bd); }
    awakeBtn.style.visibility = flyBtn.style.visibility = cine || trans || calm ? 'hidden' : '';
    if (dsAny()) awakeBtn.style.visibility = 'hidden';
    if (dsAny()) { flyBtn.style.visibility = 'hidden'; clawBtn.style.visibility = dgOn() && DS.dl >= 5 && !cine && !trans && !shopOpen ? '' : 'hidden'; } // (the claw is learnt at level 5)
    if (mode === 'dstown' || (mode === 'dtavern' && !(city && city.dv && city.dv.fight)) || mode === 'dguild' || mode === 'dshop' || (mode === 'dbarracks' && !(city && city.db && city.db.sp))) { fireBtn.style.visibility = 'hidden'; fireHeld = false; } // in town nobody breathes fire: the disguise would be blown // the base dragon has only its flame
    const peaceful = calm && mode === 'dungeon';
    upBtnEl.hidden = peaceful || !!endless;
    quickSumEl.style.display = peaceful ? 'none' : '';
    if (d.firing) breathe();
  }

