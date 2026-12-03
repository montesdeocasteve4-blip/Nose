  // ---------- the room of portals, house hits and floating texts ----------
  function updateHub() { // step into a portal to go somewhere (a portal that is not open yet tells you what opens it)
    const d = dragon;
    if (trans || shopOpen) return;
    const p = hubPortals().find(p => Math.hypot(d.x - p.x * TILE, d.y - p.y * TILE) < 16);
    if (!p) { hubLock = 'none'; return; }
    if (hubLock === p.id) return; // already used: step out and back in to use it again
    hubLock = p.id;
    if (!portalOpen(p)) { sfx('hit'); say(`🔒 ${p.label.replace(/^\S+\s/, '')}: se abre al superar la oleada ${p.need}`, '#ffb27a', false); return; }
    sfx('portal');
    if (p.id === 'incursion') travel(incDone() && PROFILE !== 'test' ? 'incops' : 'incursion'); else if (p.id === 'map') openShop('map'); else if (p.id === 'arena') openShop('arena'); else if (p.id === 'barena') openShop('barena'); else if (p.id === 'wild') travel('wild'); else if (p.id === 'v2') openShop('v2'); else if (p.id === 'endless') openShop('endless'); else if (p.id === 'dstory') dsGateOpen(); else if (p.id === 'chal') openShop('chal'); else if (p.id === 'dstown') { dsFromBig = true; travel('dstown'); }
  }
  function drawLockedWarp(x, y, time, label, need) { // a portal that has not opened yet: a dormant rune with a lock
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 20, 8, 0, 0, 6.3); ctx.fill();
    ctx.strokeStyle = 'rgba(150,140,170,.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 4, 17, 7, 0, 0, 6.3); ctx.stroke(); ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.ellipse(x, y + 4, 11, 4.5, 0, 0, 6.3); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = '13px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#d8c8e8'; ctx.fillText('🔒', x, y - 8 + Math.sin(time * 2) * 1.5);
    ctx.font = 'bold 8px system-ui'; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillText(label.replace(/^\S+\s/, ''), x + .5, y - 26.5); ctx.fillStyle = '#b8a8c8'; ctx.fillText(label.replace(/^\S+\s/, ''), x, y - 27); ctx.fillStyle = '#8a7aa0'; ctx.fillText(`oleada ${need}`, x, y - 18);
  }
  function drawHub(time) { // the door and the portals of the room below (they fade as the walls close over them)
    if (!roomOpen()) return; const fade = 1 - Math.min(1, bigGateK * 1.5); if (fade <= 0) return;
    ctx.globalAlpha = fade;
    { const x = BIG_CX, y = 16.35 * TILE, bob = Math.sin(time * 3) * 2; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 8px system-ui'; ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillText('🌀 Portales ↓', x + .5, y + bob + .5); ctx.fillStyle = '#ffe7a8'; ctx.fillText('🌀 Portales ↓', x, y + bob); }
    for (const p of hubPortals()) { if (portalOpen(p)) drawWarp(p.x * TILE, p.y * TILE, time, 1.15, p.label, p.col); else drawLockedWarp(p.x * TILE, p.y * TILE, time, p.label, p.need); }
    ctx.globalAlpha = 1;
  }
  const hubPortals = () => BIG_PORTALS;
  function setDungeonLayout() { // where the dungeon keeps its furniture
    BRAZ_X = (Math.floor(BIG_CX / TILE) + .5) * TILE; BRAZ_Y = (Math.floor(BIG_CY / TILE) + .5) * TILE; GOLD_X = BIG_CX; GOLD_Y = BIG_CY; CHEST_X = 15.5 * TILE; CHEST_Y = 6.6 * TILE; MC_AX = 7.5 * TILE; MC_W = 96; MC_AY = 4 * TILE; MC_ROW = 4; MC_C0 = 6; MC_C1 = 8; WB_AX = 13.5 * TILE; WB_C0 = 12; WB_C1 = 14; // (the brazier burns in the middle; the merchant and the repair bench open in the top wall)
  }
  function bigGates() { // the door, the corridor and the room of portals open when it is calm, and seal shut (as plain wall) while you fight
    const shut = !calm || !roomOpen();
    for (const n of BIG_NICHES) for (let y = n.y0; y <= n.y1; y++) for (let x = n.x0; x <= n.x1; x++) grid[y][x] = shut ? 1 : 0;
    bigGateK += ((shut ? 1 : 0) - bigGateK) * .14;
    if (shut) for (const n of BIG_NICHES) for (const o of [dragon, ...minions]) if (o.x > n.x0 * TILE && o.x < (n.x1 + 1) * TILE && o.y > n.y0 * TILE && o.y < (n.y1 + 1) * TILE) { o.x = BIG_CX; o.y = (BIG_HALL.y1 - 2) * TILE; o.vx = o.vy = 0; } // never trapped behind the walls
  }
  function drawBigDim() { // the rooms below the hall stay half dark until you walk up to them, so you only see one room at a time
    if (bigDimK < .02) return; const y0 = 16.4 * TILE, y1 = 17.4 * TILE, g = ctx.createLinearGradient(0, y0, 0, y1), a = .68 * bigDimK;
    g.addColorStop(0, 'rgba(10,6,18,0)'); g.addColorStop(1, `rgba(10,6,18,${a})`); ctx.fillStyle = g; ctx.fillRect(0, y0, COLS * TILE, y1 - y0);
    ctx.fillStyle = `rgba(10,6,18,${a})`; ctx.fillRect(0, y1, COLS * TILE, (ROWS - 17.4) * TILE);
  }
  function drawBigMask() { if (!bigMask || bigGateK < .02) return; ctx.globalAlpha = Math.min(1, bigGateK * 1.3); ctx.drawImage(bigMask, 0, 0); ctx.globalAlpha = 1; }
  function houseHit(r, x, y) { // the house shakes, flashes and sheds bits of wood and dust
    r.hitT = 0.25;
    const hx = Math.max(r.x0 * TILE, Math.min((r.x1 + 1) * TILE, x)), hy = Math.max(r.y0 * TILE, Math.min((r.y1 + 1) * TILE, y));
    burst(hx, hy - 4, 8, [190, 150, 100]);
    for (let k = 0; k < 3; k++) smoke.push({ x: hx + (Math.random() - .5) * 16, y: hy - 6, vx: (Math.random() - .5) * 30, vy: -20, life: 0, max: .7, size: 4 });
    sfx('hit');
  }
  function floatTxt(x, y, txt) { vfx.push({ kind: 'txt', x, y, txt, t: 0, max: 1.1 }); }
  function updateHeroes(dt) {
    updateVfx(dt);
    if (calm) brazier.heat = Math.max(0, brazier.heat - 0.12 * dt);
    if (brazier.dying > 0) { // the flame sputters out, leaving a thread of smoke
      brazier.dying = Math.max(0, brazier.dying - dt);
      if (Math.random() < .5) smoke.push({ x: BRAZ_X + (Math.random() - .5) * 8, y: BRAZ_Y - 16, vx: (Math.random() - .5) * 8, vy: -22 - Math.random() * 12, life: 0, max: 1.4, size: 3 + (1.6 - brazier.dying) * 2 });
    }
    if (mode !== 'dungeon' && city && !trans) updateCity(dt);
    if (mode === 'dungeon' && calm && !trans && !shopOpen && false) {}
    if (state === 'play' && !waveActive && !calm && mode === 'dungeon') { nextHeroIn -= dt; if (nextHeroIn <= 0) startWave(); }
    for (let i = spawnQueue.length - 1; i >= 0; i--) {
      const q = spawnQueue[i]; q.t -= dt;
      if (q.t <= 0) { if (mode === 'dungeon' && !endless && !arena && heroes.filter(h => h.state !== 'dead' && !h.watcher && !h.static).length + portals.filter(p => !p.spawned).length >= 6) { q.t = 0; continue; } openPortal(q.type); spawnQueue.splice(i, 1); } // never more than 6 at once: the next one waits for a fall
    }
    for (let i = portals.length - 1; i >= 0; i--) {
      const p = portals[i]; p.t += dt;
      if (Math.random() < .5) sparks.push({ x: p.x + (Math.random() - .5) * 20, y: p.y - 6 + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 30, vy: -20 - Math.random() * 30, life: 0, max: .5, col: [190, 120, 255] });
      const open = p.big ? BOSS_OPEN : PORTAL_OPEN;
      if (p.big && !p.spawned) { // keep the boss's doorway clear
        const shove = o => {
          let ax = o.x - p.x, ay = o.y - p.y, al = Math.hypot(ax, ay);
          if (al >= 48) return;
          if (al < 1) { ax = 1; ay = 0; al = 1; }
          const step = Math.min(48 - al, 140 * dt);
          const nx = o.x + ax / al * step, ny = o.y + ay / al * step;
          if (!solidAt(nx, ny)) { o.x = nx; o.y = ny; }
        };
        if (!dragon.dead) shove(dragon);
        for (const m of minions) if (m.state !== 'dead') shove(m);
      }
      if (p.big && Math.random() < .8) sparks.push({ x: p.x + (Math.random() - .5) * 50, y: p.y - 12 + (Math.random() - .5) * 60, vx: (Math.random() - .5) * 50, vy: -30 - Math.random() * 40, life: 0, max: .7, col: p.type === 'flecha' ? [120, 255, 190] : [130, 200, 255] });
      if (!p.spawned && p.t >= open) {
        p.spawned = true; spawnHero(p.type, p.x, p.y); sfx('portal');
        if (p.team) { const nh = heroes[heroes.length - 1]; nh.team = p.team; nh.inv = 0; nh.main = !!p.main; if (arena) nh.face = p.team === 'A' ? 1 : -1; }
        if (p.type === 'horseman') for (const s of [-1, 1]) spawnHero('knight', p.x + s * 30, p.y + 8); // two heroes ride in with him
        burst(p.x, p.y - 6, p.big ? 60 : 16, p.big ? (p.type === 'flecha' ? [120, 255, 190] : [130, 200, 255]) : [200, 140, 255]);
        if (arena && p.main) { shake = .6; say(`¡${ARENA_NAME[p.type]}!`, '#ffcf6b', true); }
        else if (p.big) { shake = .6; say(p.type === 'huntress' ? '¡La Arquera ha llegado!' : p.type === 'lancer' ? '¡El Soldado ha llegado!' : p.type === 'horseman' ? '¡El Caballero ha llegado!' : p.type === 'royal' ? '¡El Caballero del Rey ha llegado!' : p.type === 'flecha' ? '¡La Flecha ha llegado!' : '¡El Campeón ha llegado!'); }
      }
      if (p.t >= open + PORTAL_CLOSE) portals.splice(i, 1);
    }
    if (goblinRaid && goblinRaid.left > 0) { // goblins pour in from the far side, one after another
      goblinRaid.t -= dt; goblinRaid.time += dt;
      if (goblinRaid.elite) {
        // with the elite: they keep coming while it lives (and for at least 25 s)
        const eliteAlive = heroes.some(h => h.type === 'goblinElite' && h.state !== 'dead');
        if (!eliteAlive && goblinRaid.time > 25) goblinRaid.left = 0;
      }
      const crowd = heroes.filter(h => h.type === 'goblin' && h.state !== 'dead').length;
      if (goblinRaid.left > 0 && goblinRaid.t <= 0 && crowd < 16) {
        goblinRaid.left--; goblinRaid.t = 0.55 + Math.random() * 0.5;
        const gx = (COLS - 1.6) * TILE, gy = (1.8 + Math.random() * 4.6) * TILE;
        spawnHero('goblin', gx, gy);
        for (let k = 0; k < 4; k++) smoke.push({ x: gx, y: gy, vx: (Math.random() - .5) * 20, vy: -15, life: 0, max: .6, size: 4 });
      }
    }
    for (let i = heroes.length - 1; i >= 0; i--) {
      const h = heroes[i];
      if (!cine) {
        if (arena && h.team && h.hold) { h.vx = h.vy = 0; h.t += dt; } /* waiting for the fight to begin */
        else if (arena && h.team) { if (h.kbT > 0) { h.kbT -= dt; const kk = Math.max(0, h.kbT / .16), nx = h.x + h.kbx * kk * dt, ny = h.y + h.kby * kk * dt; if (!solidAt(nx, h.y)) h.x = nx; if (!solidAt(h.x, ny)) h.y = ny; } arenaFoes(h.team, h); const foe = dragon; updateHero(h, dt); arenaLeash(h, foe, dt); arenaCenter(h, dt); arenaRestore(); arenaTag(h.team); { const k0 = h.px === undefined ? 0 : 1; h.mvx = k0 ? (h.mvx || 0) * .6 + ((h.x - h.px) / dt) * .4 : 0; h.mvy = k0 ? (h.mvy || 0) * .6 + ((h.y - h.py) / dt) * .4 : 0; h.px = h.x; h.py = h.y; } }
        else if (endless && endless.b.slow) updateHero(h, dt * (1 - endless.b.slow)); // time slowed: they walk, wind up and attack more slowly (and hit 20% less hard: see hurtDragon)
        else updateHero(h, dt);
        if ((h.boss || h.mini) && h.state !== 'dead') unstick(h, dt);
      }
      if (h.state === 'dead' && h.deadT > (h.type === 'kraken' ? 4.5 : 1.6)) heroes.splice(i, 1);
    }
    // keep heroes from stacking on each other
    for (let i = 0; i < heroes.length; i++) for (let j = i + 1; j < heroes.length; j++) {
      const a = heroes[i], b = heroes[j];
      if (a.state === 'dead' || b.state === 'dead') continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
      if (d < 18) { const push = (18 - d) * 3; a.vx -= dx / d * push; a.vy -= dy / d * push; b.vx += dx / d * push; b.vy += dy / d * push; }
    }
    if (arena) arenaRun(['arrows'], () => processArrows(dt)); else processArrows(dt);
    if (!endless && waveActive && !spawnQueue.length && !portals.length && !heroes.length && !(goblinRaid && goblinRaid.left > 0)) {
      waveActive = false; nextHeroIn = 1;
      say(`¡Oleada ${wave} superada!`); if (bigD) brTop(wave);
      if (mode === 'dungeon' && wave % 10 === 0 && !dragon.dead) { askRest(); if (bigD) brSaveWave(); }
      else if (bigD && wave % 5 === 0 && !dragon.dead) { brSaveWave(); say('💾 Oleada ' + wave + ' guardada', '#bfe8b8', false); } // (every 5 waves it saves without stopping)
      if (goblinRaid) {
        goblinRaid = null;
        if (!goblinUnlocked) {
          goblinUnlocked = true;
          const lg = lastGoblin || { x: dragon.x + 30, y: dragon.y, face: -1 };
          const m = { kind: 'gob', x: lg.x, y: lg.y, vx: 0, vy: 0, face: lg.face, r: 7, state: 'walk', st: 0, t: 0, cd: 0, hurt: 0, hurtFlash: 0, deadT: 0, rise: 0, getUp: 1.2 };
          applyLevel(m); minions.push(m);
          burst(m.x, m.y - 6, 24, [140, 220, 90]);
          setTimeout(() => say('¡El último duende se levanta a tu causa!'), 1200);
        }
      }
    }
  }

  function updateHero(h, dt) {
    if (h.dpT || h.dpTb) dmgPopTick(h, dt);
    if (!h.tuned) { h.tuned = 1; foeTune(h); }
    const dt0 = dt; if (h.slowE > 0) { h.slowE -= dt; dt *= .6; } if (h.elec > 0) h.elec -= dt; // the electric flame makes whoever it hurts slow while it lasts
    const d = dragon;
    h.t += dt; h.st += dt;
    h.hurtFlash = Math.max(0, h.hurtFlash - dt); if (h.state === 'down') h.hurtFlash = 0;
    h.cd = Math.max(0, h.cd - dt);
    h.buff = Math.max(0, (h.buff || 0) - dt);
    if (h.type === 'golden') { h.boostDmg = Math.max(0, h.boostDmg - dt); h.fastT = Math.max(0, h.fastT - dt); h.cdA = Math.max(0, h.cdA - dt); if (h.br) brTick(h, dt); }

    if (h.state === 'dead') { h.deadT += dt; return; }
    if (h.static) { h.vx = h.vy = 0; return; }
    if (h.tauntT > 0 && h.prevHp !== undefined && h.hp < h.prevHp) h.hp += (h.prevHp - h.hp) * 0.2; // shield up: 20% less damage
    h.prevHp = h.hp;
    if (h.immortal > 0) { // no damage sticks while immortal
      h.immortal -= dt;
      if (h.hp < h.immHp) h.hp = h.immHp; else h.immHp = h.hp;
    }

    if (!(h.burn > 0)) h.fireT = 0;
    if (h.burn > 0) {
      h.burn -= dt;
      { const bd = taken(h, 45 * dmgMul() * fireDmgMul(h, dt) * dt0 * (h.elec > 0 ? 1.3 * (stormLv() >= 3 ? 1.2 : 1) : 1) * (h.type === 'apollo' ? .3 : 1) * (olyPw('fire') ? 1.3 : 1), true); h.hp -= bd; if (h.fireSrc === 'dragon' || h.fireSrc === 'awake') endlessLeech(bd); }
      // a burning hit counts as a "golpe" every 0.6 seconds of dragon fire
      if (h.fireSrc === 'dragon') { h.fireTick = (h.fireTick || 0) + dt; if (h.fireTick >= 0.6) { h.fireTick = 0; addHit(); } }
      h.hurtFlash = .1;
      if (Math.random() < .4) fire.push({ x: h.x + (Math.random() - .5) * 12, y: h.y - 6 - Math.random() * 10, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 20, life: 0, max: .35, size: 2.5, hot: false });
      if (h.hp <= 0) { killHero(h); return; }
    }
    if (h.spellBurn > 0) {
      h.spellBurn -= dt; h.hp -= taken(h, 15 * dt, true); h.hurtFlash = .1;
      if (Math.random() < .5) fire.push({ x: h.x + (Math.random() - .5) * 12, y: h.y - 6 - Math.random() * 10, vx: (Math.random() - .5) * 10, vy: -30 - Math.random() * 20, life: 0, max: .35, size: 2.5, hot: false });
      if (h.hp <= 0) { killHero(h); return; }
    }
    if (h.held) { h.vx = h.vy = 0; h.t += dt; return; }
    if (h.dormant) { if (!d.dead && Math.hypot(d.x - h.x, d.y - h.y) < 170) h.dormant = false; else { h.vx *= .8; h.vy *= .8; return; } } // waiting until you get close
    if (h.lurk) { h.vx = h.vy = 0; return; }
    if (h.emerge) { // leaping out of a bush
      const e = h.emerge; h.vx = h.vy = 0;
      if (e.delay > 0) { e.delay -= dt; if (Math.random() < .5) burst(e.x0 + (Math.random() - .5) * 16, e.y0 - 4, 1, [70, 140, 50]); return; }
      if (!e.out) { e.out = true; burst(e.x0, e.y0 - 4, 12, [70, 140, 50]); if (h.howl) floatTxt(e.x0, e.y0 - 22, '¡Auuuuu!'); }
      e.t += dt; const k = Math.min(1, e.t / e.d);
      h.x = e.x0 + (e.x1 - e.x0) * k; h.y = e.y0 + (e.y1 - e.y0) * k - Math.sin(k * Math.PI) * 18; h.face = e.x1 > e.x0 ? 1 : -1;
      if (k >= 1) { h.emerge = null; h.y = e.y1; h.hopT = .25; }
      return;
    }
    if (h.frozen > 0 && h.type !== 'goblinElite') { h.frozen -= dt; h.vx = h.vy = 0; return; }
    if (h.br && h.rageFx > 0) { h.vx = h.vy = 0; return; } // the surviving brother screams

    if (h.rise > 0 && h.type === 'golem') { h.rise -= dt; return; }
    if (h.descend > 0) return; // still floating down
    if (h.type === 'goblin') { updateGoblin(h, dt); return; }
    if (h.type === 'goblinElite') { updateElite(h, dt); return; }

    // pick the closest enemy: the dragon or one of its skeletons
    let tg = d.dead ? null : d, best = tg ? Math.hypot(d.x - h.x, d.y - h.y) : 1e9;
    for (const m of minions) if (m.state !== 'dead') { const md = Math.hypot(m.x - h.x, m.y - h.y); if (md < best) { best = md; tg = m; } }
    if (!h.boss && !h.mini) for (const m of minions) { // a skeleton shield-bearer is taunting
      if (m.kind === 'shield' && m.state !== 'dead' && m.tauntT > 0) { const md = Math.hypot(m.x - h.x, m.y - h.y); if (md < 200) { tg = m; best = md; break; } }
    }
    const tx = tg ? tg.x : h.x, ty = tg ? tg.y : h.y;
    const dx = tx - h.x, dy = ty - h.y, dist = Math.hypot(dx, dy) || 1;
    if (tg && tg.isPost) { // nobody to fight: back to its post
      let tvx2 = 0, tvy2 = 0;
      if (dist > 8) { tvx2 = dx / dist * h.speed * .8; tvy2 = dy / dist * h.speed * .8; if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1; }
      if (h.state !== 'walk' && h.st > .6) { h.state = 'walk'; h.st = 0; }
      h.vx += (tvx2 - h.vx) * Math.min(1, dt * 8); h.vy += (tvy2 - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
      return;
    }
    if (Math.abs(dx) > 2 && h.state !== 'swing') h.face = dx > 0 ? 1 : -1;
    const slow = h.burn > 0 ? 0.4 : 1;
    let tvx = 0, tvy = 0;

    if (h.type === 'golem') {
      h.cdRock = (h.cdRock === undefined ? 2.5 : h.cdRock) - dt;
      if (h.state === 'throw') { // lifts a rock over its head and hurls it
        h.vx *= .8; h.vy *= .8;
        if (h.st > 0.55) {
          if (tg) { const oy = h.y - (h.big ? 34 : 24), sp = 170, al = Math.hypot(tx - h.x, ty - oy) || 1; arrows.push({ x: h.x + h.face * 8, y: oy, vx: (tx - h.x) / al * sp, vy: (ty - oy) / al * sp, life: 0, dmg: h.dmg * (h.big ? 1.1 : 0.8) * buffMul(h), ball: true, rock: true }); }
          h.state = 'recover'; h.st = 0; h.cdRock = h.big ? 4 : 5.5;
        }
        return;
      }
      if (h.state === 'walk' && tg && h.cdRock <= 0 && dist > 60 && dist < 260) { h.state = 'throw'; h.st = 0; return; }
    }
    if (h.type === 'darkness') {
      updateDarkness(h, dt, tg, dx, dy, dist);
      return;
    }
    if (h.type === 'beast') { if (!h.scripted) updateBeast(h, dt, tg, dx, dy, dist); return; }
    if (NINJAS.has(h.type)) { updateNinja(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'cannon') { updateCannon(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'brute' && updateBrute(h, dt, tg, dx, dy, dist)) return;
    if (h.type === 'bear' || h.type === 'polar') { updateBear(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'horseman') { updateHorseman(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'axeman') { updateAxeman(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'lancer') { updateLancer(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'huntress') { updateHuntress(h, dt, tg, dx, dy, dist); return; }
    if (h.snow && updateSnowYeti(h, dt, tg, dx, dy, dist)) return;
    if (h.arenaGod) { updateArenaGod(h, dt); return; }
    if (h.type === 'maiden') { updateMaiden(h, dt); return; }
    if (h.type === 'ra') { if (h.arenaRa) updateRaArena(h, dt); else updateRa(h, dt); return; }
    if (h.type === 'wukong') { updateWukong(h, dt); return; }
    if (h.type === 'budaAv') { updateBudaAv(h, dt); return; }
    if (h.type === 'jester') { updateJesterBoss(h, dt); return; }
    if (h.ai) { if (h.holdT > 0) { h.holdT -= dt; return; } incDmgK = h.dmgK || 1; h.ai(h, h.dtK ? dt * h.dtK : dt); incDmgK = 1; return; } // a boss that carries its own behaviour (see death/death_map.js)
    if (h.cs) { updateCaesar(h, dt); return; }
    if (h.qz) { updateQz(h, dt); return; }
    if (h.cp) return; // a chess piece: the hand moves it (17i_chess.js)
    if (h.type === 'wkClone') { updateWkClone(h, dt); return; }
    if (h.type === 'tudi') { updateTudi(h, dt); return; }
    if (h.type === 'jskel' && updateJSkel(h, dt, d)) return;
    if (h.type === 'jiediS' && updateJiediS(h, dt, tg, dx, dy, dist)) return;
    if (h.type === 'hoplite') { updateHoplite(h, dt); return; }
    if (h.type === 'herc') { updateHerc(h, dt); return; }
    if (h.type === 'achil') { updateAchil(h, dt); return; }
    if (h.type === 'zeus' || h.type === 'aphro') return;
    if (h.type === 'athena') { updateAthenaAI(h, dt); return; }
    if (h.type === 'ares') { updateAres(h, dt); return; }
    if (h.type === 'apollo') { updateApollo(h, dt); return; }
    if (h.type === 'mummyPsy' && updateMummyPsy(h, dt, tg, dx, dy, dist)) return;
    if (h.chainG) { updateChainGuard(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'elder') { updateElder(h, dt, tg, dx, dy, dist); return; }
    if (h.type === 'drake' && updateDrake(h, dt, tg, dx, dy, dist)) return;
    if (h.type === 'kraken') { updateKraken(h, dt, tg); return; }
    if (h.type === 'krakenArm') { updateKrakenArm(h, dt, tg); return; }
    if (h.type === 'royal') {
      updateRoyal(h, dt, tg, dx, dy, dist);
      return;
    }
    if (h.type === 'boss') {
      updateBoss(h, dt, tg, dx, dy, dist);
      return;
    } else if (MONKS.has(h.type)) {
      updateMonk(h, dt, tg, dx, dy, dist);
      return;
    } else if (h.type === 'sage') {
      updateSage(h, dt, tg, dx, dy, dist);
      return;
    } else if (h.type === 'trident') {
      updateTrident(h, dt, tg, dx, dy, dist);
      return;
    } else if (h.type === 'flecha') {
      updateFlecha(h, dt, tg, dx, dy, dist);
      return;
    } else if (h.type === 'mage') {
      h.cdBall = Math.max(0, h.cdBall - dt); h.cdBuff = Math.max(0, h.cdBuff - dt);
      const others = heroes.filter(o => o !== h && o.state !== 'dead');
      if (h.state === 'walk') {
        if (tg) {
          if (h.cdBuff <= 0 && others.length) { h.state = 'buff'; h.st = 0; }
          else if (h.cdBall <= 0 && dist < 240) { h.state = 'cast'; h.st = 0; }
          else if (dist > 170) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
          else if (dist < 110) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
          tvx *= slow; tvy *= slow;
        }
      } else if (h.state === 'cast') {
        if (h.st > 0.6 && tg) {
          const sp = 170;
          arrows.push({ x: h.x + h.face * 10, y: h.y - 16, vx: dx / dist * sp, vy: (ty - (h.y - 16)) / dist * sp, life: 0, dmg: h.dmg * buffMul(h), ball: true });
          h.state = 'recover'; h.st = 0; h.cdBall = 2.2;
        }
      } else if (h.state === 'buff') {
        if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - 10 - Math.random() * 20, vx: 0, vy: -50, life: 0, max: .5, col: [255, 170, 60] });
        if (h.st > 0.8) {
          for (const o of heroes) if (o.state !== 'dead' && (!arena || o.team === h.team)) { o.buff = 5; burst(o.x, o.y - 8, 10, [255, 170, 60]); }
          say('¡El Mago potencia el daño de los héroes!');
          h.state = 'recover'; h.st = 0; h.cdBuff = 9;
        }
      } else if (h.state === 'recover') {
        if (h.st > 0.5) { h.state = 'walk'; h.st = 0; }
      }
    } else if (h.type === 'healer') {
      h.tp = Math.max(0, h.tp - dt);
      const allies = heroes.filter(o => o !== h && o.state !== 'dead' && !o.static);
      if (h.state === 'heal') {
        // rooted in place for 3 seconds while healing 50% over time
        const t = h.healTarget;
        if (!t || t.state === 'dead' || h.st >= 3) { h.state = 'walk'; h.st = 0; h.cd = 3; h.healTarget = null; }
        else {
          t.hp = Math.min(t.maxHp, t.hp + t.maxHp * 0.5 / 3 * dt);
          if (Math.random() < .35) sparks.push({ x: t.x + (Math.random() - .5) * 14, y: t.y - 4 - Math.random() * 12, vx: 0, vy: -40, life: 0, max: .6, col: [120, 255, 150] });
          h.face = t.x > h.x ? 1 : -1;
        }
      } else {
        let ally = null, ad = 1e9;
        for (const o of allies) { const od = Math.hypot(o.x - h.x, o.y - h.y); if (od < ad) { ad = od; ally = o; } }
        // teleport to the closest companion every 7 seconds
        if (ally && ad > 70 && h.tp <= 0) {
          burst(h.x, h.y - 6, 14, [120, 255, 150]);
          const nx = ally.x - ally.face * 20;
          h.x = solidAt(nx, ally.y) ? ally.x : nx; h.y = ally.y; h.vx = h.vy = 0;
          h.tp = 7; ad = 20;
          burst(h.x, h.y - 6, 14, [120, 255, 150]);
        }
        const hurt = allies.filter(o => o.type !== 'healer' && o.hp < o.maxHp * 0.85 && Math.hypot(o.x - h.x, o.y - h.y) < 120)
          .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
        if (hurt && h.cd <= 0) { h.state = 'heal'; h.st = 0; h.healTarget = hurt; }
        else {
          if (tg && dist < 70) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
          else if (ally && ad > 34) { const ax = ally.x - h.x, ay = ally.y - h.y; tvx = ax / ad * h.speed; tvy = ay / ad * h.speed; }
          else if (!ally && tg && dist > 130) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
          tvx *= slow; tvy *= slow;
        }
      }
    } else if (h.type === 'archer' || h.type === 'apprentice' || h.type === 'shadow') {
      if (h.state === 'walk' || h.state === 'aim') {
        if (tg) {
          if (h.onWall) { if (h.state === 'walk' && h.cd <= 0 && dist < 320) { h.state = 'aim'; h.st = 0; } } // up on the wall: just shoots
          else if (dist > 150) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
          else if (dist < 75) { const back = h.type === 'archer' ? .55 : 1; tvx = -dx / dist * h.speed * back; tvy = -dy / dist * h.speed * back; } // (archers back away slower: you can catch them)
          else if (h.state === 'walk' && h.cd <= 0) { h.state = 'aim'; h.st = 0; }
          // much slower while drawing the bow
          const k = h.state === 'aim' ? 0.25 : 1;
          tvx *= slow * k; tvy *= slow * k;
        }
      }
      if (h.state === 'aim') {
        if (h.st > 0.7) {
          const sp = 210;
          if (h.type === 'shadow') arrows.push({ x: h.x + h.face * 8, y: h.y - 12, vx: dx / dist * 170, vy: (ty - (h.y - 12)) / dist * 170, life: 0, dmg: h.dmg * buffMul(h), ball: true, dark: true });
          else if (h.type === 'apprentice') arrows.push({ x: h.x + h.face * 9, y: h.y - 14, vx: dx / dist * 190, vy: (ty - (h.y - 14)) / dist * 190, life: 0, dmg: h.dmg * buffMul(h), ball: true, arcane: true });
          else arrows.push({ x: h.x + h.face * 8, y: h.y - 3, vx: dx / dist * sp, vy: dy / dist * sp, life: 0, dmg: h.dmg * buffMul(h), rock: !!h.kob, snow: !!h.snow });
          h.state = 'recover'; h.st = 0; h.cd = 1.8;
        }
      } else if (h.state === 'recover') {
        if (h.st > 0.4) { h.state = 'walk'; h.st = 0; }
      }
    } else {
      if (h.type === 'golden') {
        if (h.gv === 'thrust' || h.gv === 'bsword' || (h.br && h.rage)) { // lunging stab: a fast straight thrust with long reach (the brothers: Valdo, and Doro once he is in a rage)
          if (h.state === 'walk' && h.cdA <= 0 && tg && dist > 30 && dist < 150) { h.state = 'thrustWind'; h.st = 0; h.tdx = dx / dist; h.tdy = dy / dist; }
          if (h.state === 'thrustWind' && h.st > 0.38 / (h.gAspd || 1)) { h.state = 'thrust'; h.st = 0; h.thrustHit = false; }
          if (h.state === 'thrust') {
            h.vx = h.tdx * 420; h.vy = h.tdy * 420; moveBody(h, dt, h.r);
            const tx = h.x + h.tdx * 22, ty = h.y + h.tdy * 22;
            if (!h.thrustHit) {
              if (!d.dead && d.inv <= 0 && Math.hypot(d.x - tx, d.y - ty) < 20) { h.thrustHit = true; hurtDragon({ x: h.x, y: h.y, dmg: 40 * buffMul(h) }); }
              for (const m of minions) if (!h.thrustHit && m.state !== 'dead' && Math.hypot(m.x - tx, m.y - ty) < 18) { h.thrustHit = true; hurtMinion(m, { x: h.x, y: h.y, dmg: 40 * buffMul(h) }); }
            }
            if (h.st > 0.22) { h.state = 'recover'; h.st = 0; h.cdA = (h.br ? (h.rage ? 2.15 : 2.8) : 2.4) / (h.gAspd || 1); h.vx *= .2; h.vy *= .2; }
            return;
          }
        } else if (h.gv === 'heal') { // heals a chunk of its own life now and then
          h.cdBoom = (h.cdBoom === undefined ? 3 : h.cdBoom) - dt;
          if (h.boom) { // its sword is out: it waits, arm raised, for it to come back
            const b = h.boom; b.spin += dt * 22;
            const tx = b.phase === 'out' ? b.tx : h.x, ty = b.phase === 'out' ? b.ty : h.y - 8, ax = tx - b.x, ay = ty - b.y, al = Math.hypot(ax, ay);
            const st = 310 * dt;
            if (al <= st + 2) { if (b.phase === 'out') { b.phase = 'back'; b.hit = new Set(); } else { h.boom = null; h.cdBoom = 7 / (h.gAspd || 1); } }
            else { b.x += ax / al * st; b.y += ay / al * st; }
            if (h.boom) for (const o of flechaEnemies()) if (!b.hit.has(o) && Math.hypot(o.x - b.x, o.y - 6 - b.y) < 22) {
              b.hit.add(o);
              const src = { x: b.x, y: b.y, dmg: 26 * buffMul(h) };
              if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src);
              nudge(o, o.x - b.x, o.y - b.y, 150, 0.08);
            }
            h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r);
            return;
          }
          if (h.state === 'walk' && h.cdBoom <= 0 && tg && dist > 20 && dist < 280) { h.state = 'boomWind'; h.st = 0; }
          if (h.state === 'boomWind') {
            if (h.st > 0.45 && tg) {
              const ux = dx / dist, uy = dy / dist;
              h.boom = { x: h.x + h.face * 10, y: h.y - 8, tx: tg.x + ux * 50, ty: tg.y - 6 + uy * 30, phase: 'out', hit: new Set(), spin: 0 };
              h.state = 'walk'; h.st = 0;
            }
            if (h.boom || h.st > 0.45) return;
            h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return;
          }
          const gAllies = heroes.filter(o => o !== h && o.type === 'golden' && o.state !== 'dead' && o.team === h.team);
          if (h.state === 'walk' && h.cdA <= 0 && (h.hp < h.maxHp * 0.8 || gAllies.some(o => o.hp < o.maxHp * .7))) { h.state = 'gheal'; h.st = 0; }
          if (h.state === 'gheal') {
            if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 16, y: h.y - Math.random() * 24, vx: 0, vy: -40, life: 0, max: .6, col: [255, 225, 120] });
            if (h.st > 1.0) {
              const got = Math.max(h.maxHp * 0.05, Math.min(h.maxHp - h.hp, h.maxHp * 0.11)); h.hp = Math.min(h.maxHp, h.hp + got); burst(h.x, h.y - 10, 20, [255, 225, 120]);
              for (const o of gAllies) { o.hp = Math.min(o.maxHp, o.hp + got / 2); fx.push({ x1: h.x, y1: h.y - 14, x2: o.x, y2: o.y - 10, col: '255,225,120', t: .35 }); burst(o.x, o.y - 10, 10, [255, 225, 120]); }
              h.state = 'walk'; h.st = 0; h.cdA = 8;
            }
          }
        } else if (h.gv === 'boost') { // every 6 s one blessing at random for all three knights: +5% life, +5% damage or +5% attack speed
          if (h.state === 'walk' && h.cdA <= 0) { h.state = 'gboost'; h.st = 0; }
          if (h.state === 'gboost' && h.st > 0.6) {
            const pick = Math.floor(Math.random() * 3), col = [[120, 255, 140], [255, 120, 60], [140, 190, 255]][pick];
            for (const o of heroes) if (o.type === 'golden' && o.state !== 'dead' && o.team === h.team) {
              o.gStack = o.gStack || [0, 0, 0]; if (o.gStack[pick] >= 10) continue; o.gStack[pick]++;
              if (pick === 0) { const add = o.maxHp * .05; o.maxHp += add; o.hp += add; } else if (pick === 1) o.gDmg = (o.gDmg || 1) * 1.05; else o.gAspd = (o.gAspd || 1) * 1.05;
              burst(o.x, o.y - 10, 14, col); if (o !== h) fx.push({ x1: h.x, y1: h.y - 14, x2: o.x, y2: o.y - 10, col: col.join(','), t: .3 });
            }
            if (!arena) say('Caballero de la Fortuna: ' + ['¡más vida para los tres!', '¡más daño para los tres!', '¡ataques más rápidos para los tres!'][pick], '#ffd34a');
            h.state = 'walk'; h.st = 0; h.cdA = 6;
          }
        }
      }
      if (h.type === 'squire') {
        h.cdTaunt = Math.max(0, h.cdTaunt - dt); h.tauntT = Math.max(0, h.tauntT - dt);
        const alive = minions.some(m => m.state !== 'dead' && m.kind !== 'heal');
        if (h.state === 'walk' && h.cdTaunt <= 0 && alive) { h.state = 'taunt'; h.st = 0; h.cdTaunt = 9; }
        if (h.state === 'taunt' && h.st > 0.5) {
          h.tauntT = 4; h.state = 'walk'; h.st = 0;
          burst(h.x, h.y - 8, 20, [255, 220, 90]);
        }
      }
      if (h.state === 'walk') {
        const bm = h.br && h.gv === 'bshield' ? brShieldMove(h, tg, dist) : h.rome ? romeMove(h, tg, dist, dt) : null;
        if (bm) { tvx = bm[0] * slow; tvy = bm[1] * slow; }
        else if (tg && dist > 24) { tvx = dx / dist * h.speed * slow; tvy = dy / dist * h.speed * slow; }
        else if (tg) { h.state = 'windup'; h.st = 0; }
      } else if (h.state === 'windup') {
        if (h.st > 0.4 * (h.fastT > 0 ? 0.6 : 1) / (h.gAspd || 1)) {
          h.state = 'swing'; h.st = 0;
          if (h.br) brBash(h);
          if (!d.dead && d.inv <= 0 && Math.hypot(d.x - (h.x + h.face * 10), d.y - h.y) < 26) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * buffMul(h) });
          for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - (h.x + h.face * 10), m.y - h.y) < 26) hurtMinion(m, { x: h.x, y: h.y, dmg: h.dmg * buffMul(h) });
        }
      } else if (h.state === 'swing') {
        if (h.st > 0.18) { h.state = 'recover'; h.st = 0; }
      } else if (h.state === 'recover') {
        if (h.st > 0.55 * (h.fastT > 0 ? 0.6 : 1) / (h.gAspd || 1)) { h.state = 'walk'; h.st = 0; }
      }
    }

    h.vx += (tvx - h.vx) * Math.min(1, dt * 8);
    h.vy += (tvy - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }

