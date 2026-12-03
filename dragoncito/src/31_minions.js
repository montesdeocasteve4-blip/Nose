  // ---------- Minions ----------
  const XP_NEED = { sword: 100, bow: 80, heal: 90, gob: 60, shield: 100 };
  // Each kind keeps its level and progress, even when its minion dies.
  function xpNeed(kind) { return XP_NEED[kind] * minionLevel[kind]; }
  function minionStats(kind, L) {
    const k = L - 1;
    return {
      sword: { maxHp: 100 + 18 * k, dmg: 14 + 4 * k, speed: 70 + Math.min(k * 2, 14) },
      bow: { maxHp: 70 + 13 * k, dmg: 10 + 3 * k, speed: 60 + Math.min(k * 2, 12) },
      heal: { maxHp: 75 + 14 * k, dmg: 0, speed: 32 + Math.min(k, 6) },
      shield: { maxHp: 170 + 28 * k, dmg: 9 + 2.5 * k, speed: 60 + Math.min(k * 2, 12) },
      gob: { maxHp: dragon.maxHp * .15, dmg: 45 * dmgMul() * .15, speed: 95 + Math.min(k * 3, 15) }, // the goblin follows your life and damage (15% each)
      wolf: { maxHp: 75, dmg: 12, speed: 112 }, // faster than a skeleton, a little less life
    }[kind];
  }
  function gobStats(m) { const st = minionStats('gob', m.level || 1); m.maxHp = st.maxHp; m.dmg = st.dmg; }
  function applyLevel(m) {
    const L = minionLevel[m.kind];
    Object.assign(m, minionStats(m.kind, L));
    m.level = L; m.evo = L >= 2;
    m.hp = m.maxHp;
    applyGear(m);
  }
  // shark tooth: +20% damage for the minion kind that carries it
  function leech(m, dmg) { // Champion's sword: 15% lifesteal
    if (m.noGear || !wearing(m.kind, 'sword') || m.state === 'dead') return;
    m.hp = Math.min(m.maxHp, m.hp + dmg * 0.15); sparks.push({ x: m.x, y: m.y - 10, vx: 0, vy: -40, life: 0, max: .5, col: [255, 70, 110] });
  }
  function applyGear(m) {
    const st = minionStats(m.kind, m.level);
    m.baseDmg = st.dmg; m.dmg = (st.dmg + (st.dmg ? gearSum(m.kind, 'fdmg') : 0)) * (1 + gearSum(m.kind, 'dmg'));
    m.speed = st.speed * (1 + gearSum(m.kind, 'spd'));
    const hpMax = st.maxHp + gearSum(m.kind, 'hp');
    if (m.maxHp !== hpMax) { const old = m.maxHp || hpMax; m.hp = Math.min(hpMax, (m.hp === undefined ? hpMax : m.hp) + Math.max(0, hpMax - old)); m.maxHp = hpMax; }
  }
  // Pre-render small pictures of each minion for the quick buttons
  function minionIcon(kind) {
    const c = document.createElement('canvas'); c.width = c.height = 100;
    const prev = ctx; ctx = c.getContext('2d');
    ctx.scale(2.5, 2.5);
    const fake = { kind, level: 1, type: 'healer', evil: true, x: 19, y: 26, vx: 0, vy: 0, face: 1, state: 'walk', st: 0, t: 0.4, hurt: 0, hurtFlash: 0, rise: 0, deadT: 0, hp: 1, maxHp: 1, icon: true };
    if (kind === 'heal') drawHero(fake); else drawSkeleton(fake);
    ctx = prev;
    return c.toDataURL();
  }
  const KINDS = ['sword', 'bow', 'heal', 'shield'];
  const qs = { sword: document.getElementById('qsSword'), bow: document.getElementById('qsBow'), heal: document.getElementById('qsHeal'), shield: document.getElementById('qsShield') };
  let qsKey = '';
  function updateQuick() {
    const key = KINDS.map(k => `${minionStore[k]},${kindOnField(k)},${Math.ceil(minionCd[k])}`).join('|') + state + !!cine;
    if (key === qsKey) return;
    qsKey = key;
    for (const k of KINDS) {
      qs[k].hidden = minionStore[k] <= 0 || state !== 'play' || !!cine;
      qs[k].disabled = !canSummon(k);
      qs[k].querySelector('span').textContent = '';
      qs[k].querySelector('i').textContent = minionCd[k] > 0 ? Math.ceil(minionCd[k]) : '';
    }
  }
  for (const k of KINDS) {
    qs[k].querySelector('img').src = minionIcon(k);
    const go = e => { e.preventDefault(); summon(k); updateQuick(); if (navigator.vibrate) navigator.vibrate(20); };
    qs[k].addEventListener('touchstart', go, { passive: false });
    qs[k].addEventListener('click', go);
  }
  function updateBadge() { minBadge.style.display = 'none'; } // minions are summoned with the quick buttons now
  function kindOnField(kind) { return minions.some(o => o.kind === kind && !o.banner && o.state !== 'dead'); }
  function canSummon(kind) { return minionStore[kind] > 0 && !kindOnField(kind) && minionCd[kind] <= 0; }
  function summon(kind) {
    if (!canSummon(kind)) return;
    updateBadge(); sfx('summon'); // unlocked minions are never used up
    const d = dragon;
    const x = Math.max(1.6 * TILE, Math.min((COLS - 1.6) * TILE, d.x - d.face * 24));
    const y = Math.max(1.8 * TILE, Math.min((ROWS - 1.5) * TILE, d.y + (minions.length % 2 ? 14 : -14)));
    const m = kind === 'heal' ? { type: 'healer', evil: true, tp: 7, spellCd: 3 } : {};
    Object.assign(m, { kind, x, y, vx: 0, vy: 0, face: d.face, r: 8, state: 'walk', st: 0, t: 0, cd: 0, hurt: 0, hurtFlash: 0, deadT: 0, rise: 0.6 });
    applyLevel(m);
    minions.push(m);
    burst(x, y - 6, 18, kind === 'heal' ? [255, 90, 110] : [160, 255, 200]);
    for (let i = 0; i < 6; i++) smoke.push({ x: x + (Math.random() - .5) * 14, y, vx: (Math.random() - .5) * 20, vy: -15 - Math.random() * 15, life: 0, max: .9, size: 4 });
  }
  // Minions grow stronger by dealing damage (or healing, for the dark healer)
  function gainXp(m, amount) { // minions no longer level up in combat: their base life and damage never change
    return;
    if (m.state === 'dead') return;
    const kind = m.kind;
    minionXp[kind] += amount;
    while (minionXp[kind] >= xpNeed(kind)) {
      minionXp[kind] -= xpNeed(kind);
      minionLevel[kind]++;
      // every minion of this kind levels up: more life and damage, fully healed
      for (const o of minions) if (o.kind === kind && o.state !== 'dead') { applyLevel(o); burst(o.x, o.y - 8, 30, [255, 215, 90]); }
      const L = minionLevel[kind];
      const name = { sword: 'esqueleto espadachín', bow: 'esqueleto arquero', heal: 'sanador oscuro', gob: 'duende', shield: 'esqueleto escudero' }[kind];
      say(L === 2 ? {
        heal: '¡Tu sanador oscuro evolucionó! Lanza hechizos y se cura solo',
        sword: '¡Tu espadachín evolucionó! Su ataque se duplica',
        bow: '¡Tu arquero evolucionó! Flechas 50% más rápidas',
        gob: '¡Tu duende evolucionó! Ahora roba monedas',
        shield: '¡Tu escudero evolucionó! Su provocación dura más',
      }[kind] : `¡Tu ${name} subió a nivel ${L}!`);
    }
  }
  function hurtMinion(m, src) {
    if (arena) { if (m.team) arenaDamage(m, src.dmg, src); return; }
    if (m.block) { burst(m.x + Math.sign(src.x - m.x) * 8, m.y - 8, 4, [150, 210, 255]); }
    m.hp -= src.dmg * (m.block ? 0.1 : 1) * (m.tauntT > 0 ? 0.8 : 1) * (1 - (m.noGear ? 0 : gearSum(m.kind, 'def'))); m.hurt = .25; // shield up: 20% less damage m.hurtFlash = .25;
    if (m.state === 'heal') { m.state = 'walk'; m.st = 0; m.cd = 3; m.healTarget = null; }
    const ax = m.x - src.x, ay = m.y - src.y, al = Math.hypot(ax, ay) || 1;
    m.vx += ax / al * (m.block ? 40 : 160); m.vy += ay / al * (m.block ? 40 : 160);
    if (m.hp <= 0 && m.state !== 'dead') {
      m.state = 'dead'; m.deadT = 0;
      minionCd[m.kind] = 10; // wait before summoning another of this kind
      burst(m.x, m.y - 6, 14, [230, 230, 210]);
    }
  }
  // Idle minions roam by themselves, but always inside the part of the room on screen
  function inSight(o) { // inside what the camera shows (with a small margin)
    const v = view; if (!v) return true;
    return o.x > v.x - 16 && o.x < v.x + v.w + 16 && o.y > v.y - 16 && o.y < v.y + v.h + 16;
  }
  function idleWander(m, dt) { // nothing to fight: follow the dragon, each minion in its own spot around it, never glued to it
    const d = dragon, idx = minions.indexOf(m), n = Math.max(1, minions.length);
    const a = (idx / n) * Math.PI * 2 + Math.PI * .5;
    let px = d.x + Math.cos(a) * 62 - d.face * 12, py = d.y + Math.sin(a) * 44; // every spot is well away from the dragon
    if (solidAt(px, py)) { px = d.x - d.face * 46; py = d.y; }
    const ax = px - m.x, ay = py - m.y, al = Math.hypot(ax, ay);
    if (m.atSpot ? al < 26 : al < 10) { m.atSpot = true; return [0, 0]; } // settled: stays put until the spot moves away
    m.atSpot = false;
    const sp = Math.min(m.speed * (al > 140 ? 1.25 : al > 50 ? 0.9 : 0.6), al * 4); // slows down as it arrives, no overshooting
    return [ax / al * sp, ay / al * sp];
  }
  function updateDarkHealer(m, idx, dt, tg, best) {
    const d = dragon;
    m.tp = Math.max(0, m.tp - dt);
    m.spellCd = Math.max(0, m.spellCd - dt);
    // companions it can heal: the dragon and the other minions (never another healer)
    const friends = [];
    if (!d.dead) friends.push(d);
    for (const o of minions) if (o !== m && o.state !== 'dead' && o.kind !== 'heal') friends.push(o);
    let tvx = 0, tvy = 0;
    // evolved: freeze or burn a random hero for 2 seconds
    if (false && m.level >= 2 && m.spellCd <= 0 && m.state !== 'heal') { // the freeze/burn spells were too strong: gone
      const live = heroes.filter(h => h.state !== 'dead' && h.state !== 'down' && !h.watcher);
      if (live.length) {
        const h = live[Math.floor(Math.random() * live.length)];
        const ice = Math.random() < .5 && h.type !== 'goblinElite';
        if (ice) { h.frozen = h.boss ? 1 : 2; interrupt(h); } else h.spellBurn = 2;
        fx.push({ x1: m.x + m.face * 9, y1: m.y - 17, x2: h.x, y2: h.y - 6, col: ice ? '140,210,255' : '255,140,40', t: .35 });
        burst(h.x, h.y - 6, 12, ice ? [170, 230, 255] : [255, 160, 60]);
        m.spellCd = Math.max(2, 4 - 0.4 * (m.level - 2));
      }
    }
    if (m.state !== 'heal' && m.hp < m.maxHp) { m.hp = Math.min(m.maxHp, m.hp + m.maxHp * 0.14 * dt); if (Math.random() < .08) sparks.push({ x: m.x + (Math.random() - .5) * 10, y: m.y - 8, vx: 0, vy: -35, life: 0, max: .5, col: [255, 120, 140] }); }
    if (m.state === 'heal') {
      const t = m.healTarget;
      if (!t || t.dead || t.state === 'dead' || m.st >= 3) { m.state = 'walk'; m.st = 0; m.cd = 3; m.healTarget = null; }
      else {
        const amt = Math.min(t.maxHp - t.hp, t.maxHp * (t === d ? 0.18 : 0.5) / 3 * dt * (1 + 0.08 * ((m.level || 1) - 1)));
        t.hp += amt; gainXp(m, amt);
        if (Math.random() < .35) sparks.push({ x: t.x + (Math.random() - .5) * 14, y: t.y - 4 - Math.random() * 12, vx: 0, vy: -40, life: 0, max: .6, col: [255, 70, 90] });
        m.face = t.x > m.x ? 1 : -1;
      }
    } else {
      // who needs healing: other minions first, unless the dragon is below 40%
      const near = o => Math.hypot(o.x - m.x, o.y - m.y) < 120;
      const hurtMin = friends.filter(o => o !== d && o.hp < o.maxHp * 0.85).sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
      let need = null;
      if (!d.dead && d.hp < d.maxHp * 0.4) need = d;
      else if (hurtMin) need = hurtMin;
      else if (!d.dead && d.hp < d.maxHp * 0.85) need = d;
      let ally = null, ad = 1e9;
      if (need) {
        ally = need; ad = Math.hypot(need.x - m.x, need.y - m.y);
        if (ad > 70 && m.tp <= 0) { // teleport next to whoever needs it, every 7 s
          burst(m.x, m.y - 6, 14, [255, 70, 90]);
          const nx = need.x - (need.face || 1) * 22;
          m.x = solidAt(nx, need.y) ? need.x : nx; m.y = need.y + 6; m.vx = m.vy = 0;
          m.tp = 7; ad = 22;
          burst(m.x, m.y - 6, 14, [255, 70, 90]);
        }
      }
      const hurt = need && near(need) ? need : null;
      if (hurt && m.cd <= 0) { m.state = 'heal'; m.st = 0; m.healTarget = hurt; }
      else {
        // evolved: slowly heals itself while it is not healing anyone
        if (m.level >= 2 && m.hp < m.maxHp) {
          m.hp = Math.min(m.maxHp, m.hp + (1.5 + 0.5 * (m.level - 2)) * dt);
          if (Math.random() < .06) sparks.push({ x: m.x + (Math.random() - .5) * 10, y: m.y - 8 - Math.random() * 8, vx: 0, vy: -30, life: 0, max: .5, col: [255, 70, 90] });
        }
        if (tg && best < 70) { tvx = -(tg.x - m.x) / best * m.speed; tvy = -(tg.y - m.y) / best * m.speed; }
        else if (ally && ad > 90) { tvx = (ally.x - m.x) / ad * m.speed; tvy = (ally.y - m.y) / ad * m.speed; }
        else if (!ally) [tvx, tvy] = idleWander(m, dt);
        if (Math.abs(tvx) > 14) m.face = tvx > 0 ? 1 : -1;
      }
    }
    return [tvx, tvy];
  }
  function updateMinions(dt) {
    const d = dragon;
    for (const k in minionCd) minionCd[k] = Math.max(0, minionCd[k] - dt);
    for (const m of minions) if (m.kind === 'shield' && m.state !== 'dead') {
      m.cdTaunt = Math.max(0, (m.cdTaunt === undefined ? 1 : m.cdTaunt) - dt); m.tauntT = Math.max(0, (m.tauntT || 0) - dt);
      const near = heroes.some(h => h.state !== 'dead' && !h.boss && !h.mini && Math.hypot(h.x - m.x, h.y - m.y) < 140);
      if (m.cdTaunt <= 0 && near && m.rise <= 0) { m.tauntT = m.level >= 2 ? 6 : 4; m.cdTaunt = 9; burst(m.x, m.y - 8, 16, [255, 220, 90]); }
    }
    // the goblin comes back on its own 10 seconds after falling
    if (goblinUnlocked && !kindOnField('gob') && minionCd.gob <= 0 && !dragon.dead) {
      const d0 = dragon;
      const m = { kind: 'gob', x: Math.max(1.6 * TILE, Math.min((COLS - 1.6) * TILE, d0.x - d0.face * 20)), y: d0.y + 12, vx: 0, vy: 0, face: d0.face, r: 7, state: 'walk', st: 0, t: 0, cd: 0, hurt: 0, hurtFlash: 0, deadT: 0, rise: 0.4 };
      applyLevel(m); minions.push(m);
      burst(m.x, m.y - 6, 14, [140, 220, 90]);
    }
    minions.forEach((m, idx) => {
      const gem = 1 + (m.noGear ? 0 : gearSum(m.kind, 'aspd')); { const rg = m.noGear ? 0 : gearSum(m.kind, 'regen'); if (rg && m.state !== 'dead') m.hp = Math.min(m.maxHp, m.hp + rg * dt); } // golden gem: 20% faster attacks
      m.t += dt; m.st += dt * gem; m.cd = Math.max(0, m.cd - dt * gem); m.hurt = Math.max(0, m.hurt - dt); m.hurtFlash = m.hurt; m.rise = Math.max(0, m.rise - dt);
      if (m.state === 'dead') { m.deadT += dt; return; }
      if (m.getUp > 0) { m.getUp -= dt; return; }
      if (m.rise > 0) return;
      if (m.flung > 0) { m.flung -= dt; m.vx *= 0.93; m.vy *= 0.93; moveBody(m, dt, m.r); return; }
      if (m.fear > 0) { // terrified by Mordrak's roar: runs away from it
        m.fear -= dt;
        const b = heroes.find(h => h.type === 'beast' && h.state !== 'dead');
        if (b) { const ax = m.x - b.x, ay = m.y - b.y, al = Math.hypot(ax, ay) || 1; m.vx = ax / al * m.speed; m.vy = ay / al * m.speed; m.face = ax > 0 ? 1 : -1; moveBody(m, dt, m.r); }
        if (Math.random() < .05) sparks.push({ x: m.x, y: m.y - 18, vx: 0, vy: -20, life: 0, max: .4, col: [255, 120, 80] });
        return;
      }
      // nearest living hero
      let tg = null, best = 1e9;
      for (const h of heroes) if (h.state !== 'dead' && (inSight(h) || Math.hypot(h.x - m.x, h.y - m.y) < 70)) { const hd = Math.hypot(h.x - m.x, h.y - m.y); if (hd < best) { best = hd; tg = h; } }
      // a squire raising his shield pulls every fighting minion onto himself
      let taunter = null;
      if (m.kind !== 'heal') for (const h of heroes) if (h.state !== 'dead' && h.tauntT > 0) { const hd = Math.hypot(h.x - m.x, h.y - m.y); if (hd < 220) { taunter = h; tg = h; best = hd; break; } }
      let tvx = 0, tvy = 0;
      if (m.kind === 'gob') {
        // goes after healers, archers and mages first
        let pt = null, pb = 1e9;
        for (const h of heroes) if (h.state !== 'dead' && ['healer', 'archer', 'mage'].includes(h.type) && inSight(h)) { const hd = Math.hypot(h.x - m.x, h.y - m.y); if (hd < pb) { pb = hd; pt = h; } }
        const g = taunter || pt || tg, gd = taunter ? best : pt ? pb : best;
        if (g) {
          const dx = g.x - m.x, dy = g.y - m.y;
          if (Math.abs(dx) > 2) m.face = dx > 0 ? 1 : -1;
          if (gd > 16) { tvx = dx / gd * m.speed; tvy = dy / gd * m.speed; }
          else if (m.cd <= 0) {
            g.hp -= taken(g, m.dmg * enchantHit(m), false); g.hurtFlash = .2; g.gobHit = true; m.stab = .15; m.cd = 0.65;
            burst(g.x, g.y - 6, 4, [255, 255, 255]);
            gainXp(m, m.dmg); leech(m, m.dmg);
            if (g.hp <= 0) killHero(g);
          }
        } else {
          [tvx, tvy] = idleWander(m, dt);
          if (Math.abs(tvx) > 14) m.face = tvx > 0 ? 1 : -1;
        }
        m.stab = Math.max(0, (m.stab || 0) - dt);
      } else if (m.kind === 'heal') {
        [tvx, tvy] = updateDarkHealer(m, idx, dt, tg, best);
      } else if (!tg) {
        // no enemies: roam on its own, staying on screen
        [tvx, tvy] = idleWander(m, dt);
        if (Math.abs(tvx) > 14) m.face = tvx > 0 ? 1 : -1;
        if (m.state !== 'walk' && m.st > 0.6) { m.state = 'walk'; m.st = 0; }
      } else {
        const dx = tg.x - m.x, dy = tg.y - m.y, dist = best || 1;
        if (Math.abs(dx) > 2 && m.state !== 'swing') m.face = dx > 0 ? 1 : -1;
        if (m.kind === 'sword' || m.kind === 'shield' || m.kind === 'wolf') {
          if (m.state === 'walk') {
            if (dist > 22) { tvx = dx / dist * m.speed; tvy = dy / dist * m.speed; }
            else { m.state = 'windup'; m.st = 0; }
          } else if (m.state === 'windup' && m.st > 0.35) {
            m.state = 'swing'; m.st = 0;
            const em = enchantHit(m);
            for (const h of heroes) if (h.state !== 'dead' && Math.hypot(h.x - (m.x + m.face * 10), h.y - m.y) < 26 * (em > 1 ? 1.4 : 1)) {
              { const zd = taken(h, m.dmg * em, false); h.hp -= zd; } h.hurtFlash = .2; h.vx += m.face * 120 * em;
              interrupt(h);
              burst(h.x, h.y - 6, 6, [255, 255, 255]);
              gainXp(m, m.dmg); leech(m, m.dmg);
              if (h.hp <= 0) killHero(h);
            }
          } else if (m.state === 'swing' && m.st > 0.18) { m.state = 'recover'; m.st = 0; }
          else if (m.state === 'recover' && m.st > (m.evo ? 0.35 : 0.5)) { m.state = 'walk'; m.st = 0; }
        } else {
          if (m.state === 'walk' || m.state === 'aim') {
            if (dist > 140) { tvx = dx / dist * m.speed; tvy = dy / dist * m.speed; }
            else if (dist < 70) { tvx = -dx / dist * m.speed; tvy = -dy / dist * m.speed; }
            else if (m.state === 'walk' && m.cd <= 0) { m.state = 'aim'; m.st = 0; }
            if (m.state === 'aim') { tvx *= .25; tvy *= .25; }
          }
          if (m.state === 'aim' && m.st > 0.6) {
            const asp = m.level >= 2 ? 330 : 220, ang = Math.atan2(dy, dx);
            m.shots = (m.shots || 0) + 1;
            // with La Flecha's bow, every third shot is a volley of 3 arrows
            const spread = wearing('bow', 'bow') && m.shots % 3 === 0 ? [-0.18, 0, 0.18] : [0];
            for (const da of spread) arrows.push({ x: m.x + m.face * 8, y: m.y - 3, vx: Math.cos(ang + da) * asp, vy: Math.sin(ang + da) * asp, life: 0, dmg: m.dmg, friendly: true, owner: m });
            m.state = 'recover'; m.st = 0; m.cd = Math.max(0.7, 1.5 - 0.12 * (m.level - 1));
          } else if (m.state === 'recover' && m.st > 0.4) { m.state = 'walk'; m.st = 0; }
        }
      }
      if (m.state === 'heal') { tvx = tvy = 0; }
      m.vx += (tvx - m.vx) * Math.min(1, dt * 8);
      m.vy += (tvy - m.vy) * Math.min(1, dt * 8);
      moveBody(m, dt, m.r);
    });
    minions = minions.filter(m => !(m.state === 'dead' && m.deadT > 1.2));
    for (let i = fx.length - 1; i >= 0; i--) { fx[i].t -= dt; if (fx[i].t <= 0) fx.splice(i, 1); }
  }

  const PORTAL_OPEN = 0.9, PORTAL_CLOSE = 0.6, BOSS_OPEN = 2.6, CINE_LEN = 3.8;
  // La Flecha wrapped in her cloak: -70% ranged damage, -10% physical
  function taken(h, amt, ranged) { const r = takenRaw(h, skHit(h, amt), ranged); if (r > 0) { popDmg(h, r, ranged); if (typeof mnDealt === 'function') mnDealt(r); } return r; } // (every hit that lands shows how much it took off)
  function takenRaw(h, amt, ranged) { if (h.watcher) return 0; if (h.takenFn) return h.takenFn(h, amt, ranged); if (h.qz) return qzTaken(h, amt); if (h.cp) return h.lock || (h.cp.z || 0) > 20 || !chOpen() ? 0 : amt; if (h.br) { const br = brTaken(h, amt); if (br !== null) return br; } if (h.rome) { const rt = romeTaken(h, amt); if (rt !== null) amt = rt; } if (h.cs) { const ct = csTaken(h, amt); if (ct !== null) return ct; } if (cfg.minionKill && !h.boss && !h.mini && !h.dying && h.type !== 'wukong' && h.type !== 'zeus') amt *= MINION_KILL; if (h.type === 'wukong') { if (h.lock || h.dying || h.untouchable) return 0; amt *= h.giantK > .5 ? .5 : h.ws === 'tired' ? 1.4 : 1; return amt; } if (h.type === 'jester') { if (h.lock || h.dying || h.hidden) return 0; return h.enr ? amt * .8 : amt; } if (h.type === 'budaAv') { if (h.lock || h.dying || h.untouchable) return 0; return amt; } if (h.type === 'tudi') { if (h.untouchable) return 0; if (h.ws === 'dizzy') amt *= 1.5; return amt; } if (h.type === 'zeus') { if (h.lock || h.untouchable || h.defeated || h.zs === 'dying') return 0; if (h.eagle) { if (!ranged) return 0; amt *= .8; } if (h.p2on) amt *= .9; return amt; } if (h.type === 'athena') { if (h.lock || h.state === 'down' || h.state === 'kneel' || h.untouchable) return 0; if (h.arenaAth && athDodgeRoll(h)) { athArenaDodge(h); return 0; } if (h.ph === 1 || h.ph === 2) return 0; if (h.ph >= 4) amt = Math.min(amt, h.maxHp * .08); } if ((h.type === 'herc' || h.type === 'achil' || h.type === 'ares' || h.type === 'apollo') && (h.lock || h.state === 'down' || h.state === 'sit' || h.state === 'stand' || h.state === 'smash' || h.state === 'flip')) return 0; if (h.type === 'olyGate' && (!city || !city.gateVuln || city.gateOpen !== undefined)) return 0; if (h.type === 'hoplite' && h.lock) return 0; if (h.type === 'ra' && (h.desperate === 1 || h.dying || h.lock || h.hidden || (h.ballK || 0) > .3)) return 0; if (h.type === 'maiden' && (h.lock || h.dying || h.mclone)) return 0; if (h.type === 'maiden' && !h.mclone && h.phase >= 3) amt *= .6; if (h.type === 'elder') { if (h.desperate === 1 || h.dying) return 0; if (h.desperate === 2) amt *= 1.3; if (h.desperate === 3) amt *= .5; if (h.small && h.ult) amt *= .5; } if (h.type === 'krakenArm' && h.small) return 0; if (h.type === 'kraken' && !h.small && h.arms && h.arms.some(a => a.state !== 'dead')) { const floor = h.maxHp * .3; amt = Math.max(0, Math.min(amt, h.hp - floor)); } if (h.type === 'shaolin' && h.state === 'medit') amt *= 0.4; if (h.katana) amt *= 0.8; if (h.state === 'ult' && h.type === 'shinobi') amt *= 0.8; if (h.dizzy > 0) amt *= 1.5;
    if (h.type === 'darkness') { amt *= 1 - 0.05 * torches.filter(t => t.boss && !t.lit).length; if (h.state === 'eclipse') amt *= 0.5; } return h.cloak ? amt * (ranged ? 0.3 : 0.9) : amt; }
  function buffMul(h) { return (h.eDmg || 1) * (h.gDmg || 1) * (h.buff > 0 ? 1.2 : 1) * (h.boostDmg > 0 ? 1.4 : 1) * (arena && h.team && arena.cheer && arena.cheer[h.team] ? 1.05 : 1); }
  function interrupt(h) {
    if (h.boss && h.state !== 'windup') return;
    if (h.state === 'windup' || h.state === 'aim') { h.state = 'recover'; h.st = 0; }
    else if (h.state === 'heal') { h.state = 'walk'; h.st = 0; h.cd = 3; h.healTarget = null; }
  }
  function dmgMul() { return dmgMulBase() * (deco.own.horse && !dsAny() ? 1.01 : 1) * wlDmgK(); } // (the horse that fell from El Caballero: +1% damage for as long as you own it, placed or not)
  function dmgMulBase() { const tm = cfg.dmgX > 1 ? cfg.dmgX : 1; if (dsAny()) return tm * dsFireMul(); if (endless) return tm * (1 + endless.b.dmg) * (endless.b.fury && dragon.hp < dragon.maxHp * .35 ? 1.6 : 1); let fb = 0; for (const k of GEAR_KINDS) fb += gearSum(k, 'fireBoost'); return tm * (1 + 0.2 * up.dmg) * (1 + fb) * intensDmg() * miniDmgMul(); }
