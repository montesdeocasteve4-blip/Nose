  // ---------- Particles ----------
  // the electric flame locks on to up to 2 enemies in front of the dragon (a cone), and its bolts go straight to them
  const stormOk = (h, mx, my, a0) => { if (h.state === 'dead' || h.state === 'down' || h.watcher || h.untouchable || h.dormant) return false; const dx = h.x - mx, dy = h.y - 8 - my, dd = Math.hypot(dx, dy); return dd < 175 && dd > 2 && Math.cos(Math.atan2(dy, dx) - a0) > .77; };
  function stormZap(mx, my) {
    const d = dragon, a0 = Math.atan2(d.dirY || 0, d.dirX || d.face || 1), keep = (d.zap || []).filter(h => stormOk(h, mx, my, a0)), cand = heroes.filter(h => stormOk(h, mx, my, a0) && !keep.includes(h)).sort((a, b) => Math.hypot(a.x - mx, a.y - my) - Math.hypot(b.x - mx, b.y - my)); d.zap = keep.concat(cand).slice(0, stormLv() >= 2 ? 2 : 1); const now = performance.now(); d.zapSnap = (d.zapSnap || []).filter(z => now - z.at < 320 && !d.zap.includes(z.h)).concat(d.zap.map(h => ({ h, x: h.x, y: h.y, at: now })));
    if (stormLv() >= 3 && Math.random() < .14) { const pool = heroes.filter(h => !d.zap.includes(h) && h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && !h.dormant && Math.hypot(h.x - d.x, h.y - d.y) < 230); if (pool.length) { const h = pool[Math.random() * pool.length | 0]; h.hp -= taken(h, 30 * dmgMul(), true); h.burn = Math.max(h.burn || 0, .35); h.fireSrc = 'dragon'; h.elec = .4; h.slowE = .5; d.sky = (d.sky || []).filter(s => performance.now() - s.at < 260).concat([{ x: h.x, y: h.y, at: performance.now() }]); } }
    for (const h of d.zap) { if (h.burn <= 0) { addHit(); h.fireTick = 0; } h.burn = .35; h.fireSrc = 'dragon'; h.elec = .4; h.slowE = .5; if (h.type === 'apollo') apolloMock(h); }
  }
  function breathe() {
    if (cmoOn() && cmoBreathe()) return;
    sfx('fire'); if (city && city.palm && mode === 'mount') { dragon.dirX = 0; dragon.dirY = -1; } // holding up Buddha's hand: the fire goes straight up
    const mouthX = dragon.x + dragon.dirX * 14 + (dragon.dirY === 0 ? 0 : dragon.face * 4);
    const mouthY = dragon.y - 4 + dragon.dirY * 10;
    if (stormOn()) stormZap(mouthX, mouthY);
    const pw = olyPw('fire'); for (let i = 0; i < (stormOn() ? 1 : pw ? 5 : 3); i++) {
      const spread = (Math.random() - .5) * 0.45;
      const ang = Math.atan2(dragon.dirY, dragon.dirX) + spread;
      const sp = (170 + Math.random() * 80) * (pw ? 1.55 : 1);
      fire.push({
        x: mouthX, y: mouthY,
        vx: Math.cos(ang) * sp + dragon.vx * .5, vy: Math.sin(ang) * sp + dragon.vy * .5,
        life: 0, max: (.4 + Math.random() * .2) * (pw ? 1.4 : 1), size: (3 + Math.random() * 2) * (pw ? 1.5 : 1), hot: true, ns: pw, lv: fireLv(), elec: stormOn(),
      });
    }
  }
  function burst(x, y, n, col) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 120;
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30, life: 0, max: .4 + Math.random() * .5, col });
    }
  }
  // Calm mode: nothing happens until the dragon lights the Brazier of Challenge with its fire
  let BRAZ_X = 9.5 * TILE, BRAZ_Y = 4.2 * TILE;
  let calm = true, brazier = { heat: 0, lit: false, t: 0 };
  // Every 10 waves you may stop and rest; lighting the brazier again resumes from that wave
  let restAsk = false, savedWave = 0;
  const restEl = document.getElementById('rest');
  function askRest() { // no big sign: the brazier's flame just dies down and you are back in calm mode
    for (const it of items) if (it.kind !== 'crystal') grantItem(it.kind);
    items = items.filter(it => it.kind === 'crystal'); arrows = []; portals = []; spawnQueue = [];
    savedWave = wave; calm = true; brazier = { heat: 0, lit: false, t: 0, dying: 1.6 };
    if (!runSkipped) saveCheckpoint(); // waves are only saved at the flame, and never in a run that started by skipping waves
    say(`🚩 Punto de control: oleada ${wave} · Enciende el brasero para seguir`, '#ffe7a8', true);
  }
  let checkpoint = null;
  try { checkpoint = JSON.parse(localStorage.getItem(SK('check')) || 'null'); if (checkpoint && checkpoint.v !== 2) checkpoint = null; } catch (e) {} // only checkpoints saved at a brazier of a real run count
  function clearCheckpoint() { checkpoint = null; try { localStorage.removeItem(SK('check')); } catch (e) {} }
  function saveCheckpoint() { // every 10 waves: if you fall later, you can carry on from here
    checkpoint = { v: 2, wave, top: topWave, up: Object.assign({}, up), gold, gob: goblinUnlocked, store: Object.assign({}, minionStore) };
    try { localStorage.setItem(SK('check'), JSON.stringify(checkpoint)); } catch (e) {}
  }
  function fromCheckpoint() {
    if (!checkpoint) return;
    const c = checkpoint;
    reset();
    Object.assign(up, c.up); gold = loadGold(); goblinUnlocked = !!c.gob;
    if (c.store) { Object.assign(minionStore, c.store); updateBadge(); }
    dragon.maxHp = (cfg.bigHp ? BIG_HP : 100) + 20 * up.hp; dragon.hp = dragon.maxHp;
    applySavedXp(); dragon.hp = dragon.maxHp;
    wave = c.wave; savedWave = c.wave; calm = true; topWave = c.top || c.wave;
    say(`🚩 Sigues desde la oleada ${c.wave} · Enciende el brasero`, '#ffe7a8', true);
  }
  document.getElementById('fromCheck').addEventListener('click', fromCheckpoint);
  function lightBrazier() {
    if (savedWave) { wave = savedWave; savedWave = 0; }
    brazier.lit = true; brazier.heat = 1; calm = false; nextHeroIn = 3; sfx('brazier');
    if (PROFILE === 'test' && cfg.gift && !minionStore.sword) { minionStore = { sword: 1, bow: 1, heal: 1, shield: 1 }; goblinUnlocked = true; updateBadge(); } // the test game starts with every minion, even in the first waves
    if (!bigD) for (const o of [dragon, ...minions]) if (o.y > 6.6 * TILE) { o.y = 6 * TILE; o.vy = 0; }
    burst(BRAZ_X, BRAZ_Y - 14, 50, [255, 180, 60]); shake = .5;
    for (let k = 0; k < 10; k++) smoke.push({ x: BRAZ_X + (Math.random() - .5) * 20, y: BRAZ_Y - 20, vx: (Math.random() - .5) * 30, vy: -40 - Math.random() * 30, life: 0, max: 1.2, size: 6 });
    say('¡El brasero arde! Los héroes vienen por ti', '#ffb03a', true);
    if (navigator.vibrate) navigator.vibrate([60, 40, 120]);
  }
  function drawBrazier(time) {
    const x = BRAZ_X, y = BRAZ_Y;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 10, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    // stone pedestal and iron bowl with glowing runes
    ctx.fillStyle = '#5a5268'; ctx.fillRect(x - 6, y - 4, 12, 14);
    ctx.fillStyle = '#6e6680'; ctx.fillRect(x - 10, y + 6, 20, 4);
    ctx.fillStyle = '#3a3440'; ctx.beginPath(); ctx.moveTo(x - 15, y - 10); ctx.lineTo(x + 15, y - 10); ctx.lineTo(x + 9, y - 2); ctx.lineTo(x - 9, y - 2); ctx.closePath(); ctx.fill();
    const rune = brazier.lit ? 1 : brazier.heat;
    ctx.fillStyle = `rgba(255,${120 + rune * 100},40,${.25 + rune * .75})`;
    for (const rx of [-9, -3, 3, 9]) ctx.fillRect(x + rx - 1, y - 8, 2, 3);
    // embers / flame
    const f = brazier.lit ? 1 : brazier.dying > 0 ? (brazier.dying / 1.6) * (.75 + Math.random() * .25) : brazier.heat;
    if (f > 0) {
      const fl = Math.sin(time * 14) * 2;
      ctx.fillStyle = '#ff5a1a'; ctx.beginPath(); ctx.ellipse(x, y - 14 - f * 6, 9 * f + 2, (12 + fl) * f + 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.ellipse(x, y - 12 - f * 4, 5 * f + 1, (7 + fl * .5) * f + 1, 0, 0, Math.PI * 2); ctx.fill();
    } else { ctx.fillStyle = '#2a2026'; ctx.fillRect(x - 10, y - 12, 20, 3); }
    if (calm) { // floating hint while you explore
      const bob = Math.sin(time * 2) * 2;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 8px system-ui';
      const msg = savedWave ? `Enciéndelo para seguir en la oleada ${savedWave + 1}` : 'Enciéndelo con tu fuego para empezar';
      ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillText(msg, x + .5, y - 36 + bob + .5);
      ctx.fillStyle = '#ffcf6b'; ctx.fillText(msg, x, y - 36 + bob);
      if (brazier.heat > 0) {
        ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - 15, y - 30 + bob, 30, 4);
        ctx.fillStyle = '#ff9a2a'; ctx.fillRect(x - 15, y - 30 + bob, 30 * brazier.heat, 4);
      }
    }
  }
