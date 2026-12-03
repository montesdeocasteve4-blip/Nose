  // ---------- Drawing ----------
  function drawTorch(t) {
    const x = t.x, y = t.y;
    if (t.lantern) { // a paper lantern on a wooden post
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 14, 6, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4a3220'; ctx.fillRect(x - 1.5, y - 2, 3, 16); ctx.fillRect(x - 6, y - 12, 12, 2);
      const f = t.lit ? .8 + Math.sin(t.t * 9) * .1 : 0;
      ctx.fillStyle = t.lit ? `rgba(255,${190 + f * 30},120,1)` : '#5a4a3a'; ctx.beginPath(); ctx.ellipse(x, y - 5, 4.5, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(x - 3.5, y - 11.5, 7, 1.5); ctx.fillRect(x - 3.5, y + .3, 7, 1.5);
      ctx.fillStyle = t.lit ? 'rgba(200,60,40,.7)' : 'rgba(60,30,20,.6)'; ctx.fillRect(x - .6, y - 9, 1.2, 7);
      if (t.lit) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 5, 0, x, y - 5, 16); g.addColorStop(0, `rgba(255,170,80,${.35 * f})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 5, 16, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      return;
    }
    ctx.fillStyle = '#5b3a1e'; ctx.fillRect(x - 2, y - 2, 4, 14);
    ctx.fillStyle = '#7a7a86'; ctx.fillRect(x - 5, y - 4, 10, 4);
    if (t.boss && !t.lit) { // dying embers and a ghost of a flame: they want to burn again
      const p = .5 + Math.sin(t.t * 4) * .5;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(x, y - 5, 0, x, y - 5, 12); g.addColorStop(0, `rgba(255,120,40,${.35 + p * .35})`); g.addColorStop(1, 'rgba(255,80,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 5, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(255,170,60,${.5 + p * .5})`; ctx.fillRect(x - 2, y - 5, 1.5, 1.5); ctx.fillRect(x + 1, y - 6, 1.5, 1.5); ctx.fillRect(x - .5, y - 7.5, 1.2, 1.2);
      ctx.restore();
      ctx.strokeStyle = `rgba(255,200,120,${.25 + p * .3})`; ctx.lineWidth = 1; ctx.setLineDash([2, 2]);
      ctx.beginPath(); ctx.ellipse(x, y - 11, 5, 9, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      if (Math.random() < .08) sparks.push({ x: x + (Math.random() - .5) * 4, y: y - 8, vx: (Math.random() - .5) * 10, vy: -30, life: 0, max: .6, col: [255, 150, 60] });
    }
    if (t.lit) {
      const f = Math.sin(t.t * 18) * 1.5 + Math.sin(t.t * 7) * 1;
      ctx.fillStyle = '#ff5a1a'; ctx.beginPath(); ctx.ellipse(x, y - 9, 5, 8 + f, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.ellipse(x, y - 7, 3, 5 + f * .5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawBarrel(b) {
    const x = b.x, y = b.y;
    if (b.dead) {
      ctx.fillStyle = '#1b1514'; ctx.beginPath(); ctx.ellipse(x, y + 6, 12, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a2a22'; ctx.fillRect(x - 8, y + 3, 5, 2); ctx.fillRect(x + 3, y + 5, 6, 2);
      return;
    }
    const scorch = b.hp < 40 ? (40 - b.hp) / 40 : 0;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 10, 11, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgb(${130 - scorch * 90},${78 - scorch * 55},${40 - scorch * 25})`;
    ctx.beginPath(); ctx.ellipse(x, y, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a4a52'; ctx.fillRect(x - 10, y - 6, 20, 2); ctx.fillRect(x - 10, y + 5, 20, 2);
    ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(x - 6, y - 10, 3, 18);
  }

  function drawClaw(dd) {
    const d = dd || dragon;
    if (d.claw <= 0) return;
    const k = 1 - d.claw / 0.22, big = (!dd || dd === dragon) && clawLv() >= 3; // level 3: bigger, golden claw marks
    const ang = Math.atan2(d.dirY, d.dirX);
    ctx.save();
    ctx.translate(d.x + d.dirX * 18, d.y - 4 + d.dirY * 12);
    ctx.rotate(ang);
    ctx.globalAlpha = 1 - k; ctx.lineCap = 'round';
    if (big) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,190,70,.7)'; ctx.lineWidth = 7;
      for (let i = -1.5; i <= 1.5; i++) { ctx.beginPath(); ctx.arc(-8, i * 6.5, 21, -0.9 + k * 0.3, 0.7 + k * 0.3); ctx.stroke(); }
      ctx.restore(); ctx.strokeStyle = '#fff6c8'; ctx.lineWidth = 3.2;
      for (let i = -1.5; i <= 1.5; i++) { ctx.beginPath(); ctx.arc(-8, i * 6.5, 21, -0.9 + k * 0.3, 0.7 + k * 0.3); ctx.stroke(); }
    } else {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.2;
      for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(-6, i * 6, 16, -0.9 + k * 0.3, 0.6 + k * 0.3); ctx.stroke(); }
    }
    ctx.restore();
  }

  function drawStatue(x = 1.6 * TILE, y = 6.4 * TILE) {
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 8, 15, 4, 0, 0, Math.PI * 2); ctx.fill();
    // pedestal
    ctx.fillStyle = '#6e6878'; ctx.fillRect(x - 13, y - 4, 26, 12);
    ctx.fillStyle = '#8a8496'; ctx.fillRect(x - 15, y - 7, 30, 4);
    // stone dragon (simple chubby silhouette)
    ctx.fillStyle = '#9e98aa'; ctx.strokeStyle = '#5e5868'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(x - 1, y - 15, 9, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + 6, y - 26, 6, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + 11, y - 25, 4, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 4, y - 21); ctx.lineTo(x - 13, y - 31); ctx.lineTo(x - 8, y - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 3, y - 31); ctx.lineTo(x + 1, y - 37); ctx.lineTo(x + 6, y - 31); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 9, y - 12); ctx.quadraticCurveTo(x - 17, y - 10, x - 16, y - 18); ctx.lineTo(x - 13, y - 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a4454'; ctx.fillRect(x + 7, y - 28, 2, 2);
    ctx.fillStyle = '#c4bed0'; ctx.fillRect(x - 6, y - 20, 3, 6);
  }

  function coin(x, y, s) {
    ctx.fillStyle = '#b8860b'; ctx.beginPath(); ctx.ellipse(x, y + 1, 4 * s, 2.4 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.ellipse(x, y, 4 * s, 2.4 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff2a8'; ctx.fillRect(x - 1.5 * s, y - 1 * s, 2 * s, 1 * s);
  }

  // The treasure chest: it opens every time gold comes in.
  let chestOpen = 0;
  function drawChest(time) {
    const x = GOLD_X, y = GOLD_Y + 2;
    const open = Math.min(1, chestOpen / 0.25) * (chestOpen > 0 ? 1 : 0);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(x, y + 9, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
    // inside (only visible when open)
    if (open > 0) {
      ctx.fillStyle = '#2a170c'; ctx.fillRect(x - 13, y - 9, 26, 6);
      if (gold >= 10) {
        const full = gold >= 50;
        ctx.fillStyle = '#e8b020';
        ctx.beginPath(); ctx.ellipse(x, y - (full ? 9 : 5), 13, full ? 6 : 3, 0, Math.PI, 0); ctx.fill();
        for (let i = 0; i < (full ? 9 : 4); i++) coin(x - 10 + i * (full ? 2.5 : 6), y - (full ? 10 : 6) - (i % 2) * 2, .7);
        if (full) { ctx.fillStyle = '#e8364f'; ctx.fillRect(x + 4, y - 15, 3, 3); }
      }
    }
    // body
    ctx.fillStyle = '#8a5a2a'; ctx.strokeStyle = '#4a2d14'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(x - 14, y - 4, 28, 13, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d4a020'; ctx.fillRect(x - 14, y - 4, 28, 2); ctx.fillRect(x - 10, y - 4, 2.5, 13); ctx.fillRect(x + 7.5, y - 4, 2.5, 13);
    // lid: closed lies flat on top, open swings up
    ctx.save();
    ctx.translate(x, y - 4);
    ctx.scale(1, 1 - open * 1.9);
    ctx.fillStyle = open > 0.5 ? '#6e461f' : '#9a6a32'; ctx.strokeStyle = '#4a2d14';
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-14, -5); ctx.quadraticCurveTo(0, -11, 14, -5); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d4a020'; ctx.fillRect(-10, -8, 2.5, 8); ctx.fillRect(7.5, -8, 2.5, 8);
    ctx.restore();
    // lock
    if (open < 0.5) { ctx.fillStyle = '#ffd34a'; ctx.fillRect(x - 2, y - 3, 4, 5); ctx.fillStyle = '#4a2d14'; ctx.fillRect(x - .5, y - 1, 1, 2); }
    // sparkle when full and open
    if (open > 0 && gold >= 50 && Math.floor(time * 6) % 3 === 0) { ctx.fillStyle = '#fff'; ctx.fillRect(x + 6, y - 14, 1, 4); ctx.fillRect(x + 4.5, y - 12.5, 4, 1); }
  }

  // Little goblin with big ears and a dagger. Allies wear a purple bandana.
  function drawGoblin(g) {
    if (g.kind === 'elite' && g.state !== 'dead') { ctx.strokeStyle = 'rgba(80,255,140,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(g.x, g.y + 11, 20, 6, 0, 0, Math.PI * 2); ctx.stroke(); }
    const ally = g.kind === 'gob', elite = g.type === 'goblinElite';
    ctx.save();
    ctx.translate(g.x, g.y);
    if (g.state === 'dead') ctx.globalAlpha = Math.max(0, 1 - g.deadT / (ally ? 1.2 : 1.6));
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 10, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    if (g.rise > 0) { ctx.beginPath(); ctx.rect(-20, -40, 40, 50); ctx.clip(); ctx.translate(0, g.rise / 0.4 * 20); }
    if (ally && g.level > 1) { const sc = 1 + Math.min(0.25, 0.06 * (g.level - 1)); ctx.scale(sc, sc); }
    if (elite) {
      if (g.state === 'slam') { ctx.translate(0, -Math.min(1, g.st / 0.6) * 6); }
      ctx.scale(2, 2);
    }
    ctx.scale(g.face, 1);
    if (g.state === 'dead') { ctx.translate(0, 6); ctx.rotate(-Math.min(1, g.deadT * 3) * Math.PI / 2); ctx.translate(0, -6); }
    if (g.getUp > 0) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, g.getUp / 0.8) * Math.PI / 2); ctx.translate(0, -6); } // standing back up
    const moving = Math.hypot(g.vx, g.vy) > 8;
    const step = moving ? Math.sin(g.t * 16) * 2 : 0;
    ctx.translate(0, moving ? -Math.abs(Math.sin(g.t * 16)) * 1.5 : 0);
    const flash = g.hurtFlash > 0 && Math.floor(g.t * 30) % 2 === 0;
    const skin = flash ? '#fff' : elite ? '#3e6e2c' : ally ? '#5fae48' : '#7acb52', dark = '#3e7a2c';
    if (elite && g.carryGold > 0) { // sack full of your gold on its back
      ctx.fillStyle = '#8a6a3a'; ctx.beginPath(); ctx.ellipse(-6, -2, 5, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(-6, -8, 2.5, Math.PI, 0); ctx.fill();
    }
    // feet + body
    ctx.fillStyle = '#4a3020'; ctx.fillRect(-3.5 + step, 6, 3, 4); ctx.fillRect(0.5 - step, 6, 3, 4);
    ctx.fillStyle = flash ? '#fff' : '#8a5a2a'; ctx.beginPath(); ctx.roundRect(-4.5, -2, 9, 9, 3); ctx.fill();
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-4.5, 3, 9, 1.5);
    // head with big pointy ears
    ctx.fillStyle = skin; ctx.strokeStyle = dark; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-4, -9); ctx.lineTo(-12, -12); ctx.lineTo(-4, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -9); ctx.lineTo(11, -13); ctx.lineTo(4, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -8, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // eyes + grin
    if (elite) { // face lost in shadow: only two burning red eyes and a row of fangs
      ctx.fillStyle = 'rgba(10,20,8,.75)'; ctx.beginPath(); ctx.arc(1.5, -7.5, 4.6, 0, Math.PI * 2); ctx.fill();
      const glow = .6 + Math.sin(g.t * 6) * .25;
      for (const ex of [0.4, 3.8]) {
        const gr = ctx.createRadialGradient(ex, -9, 0, ex, -9, 2.6);
        gr.addColorStop(0, `rgba(255,60,40,${glow})`); gr.addColorStop(1, 'rgba(255,0,0,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(ex, -9, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff2a1a'; ctx.beginPath(); ctx.ellipse(ex, -9, 1, .6, 0.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#e8e2c8';
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-0.6 + i * 1.4, -5.6); ctx.lineTo(0 + i * 1.4, -4.2); ctx.lineTo(0.6 + i * 1.4, -5.6); ctx.closePath(); ctx.fill(); }
    } else {
    ctx.fillStyle = '#ffe14a'; ctx.beginPath(); ctx.arc(1, -9, 1.8, 0, Math.PI * 2); ctx.arc(4, -9, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.4, -9.6, 1, 1.4); ctx.fillRect(4.2, -9.6, .9, 1.3);
    ctx.strokeStyle = '#2a4a1a'; ctx.beginPath(); ctx.moveTo(0, -5.5); ctx.quadraticCurveTo(2.5, -4, 5, -5.8); ctx.stroke();
    }
    if (ally) { ctx.fillStyle = '#6a3aa0'; ctx.fillRect(-5.5, -13, 11, 2.2); ctx.beginPath(); ctx.moveTo(-5, -12); ctx.lineTo(-9, -9); ctx.lineTo(-6, -10.5); ctx.closePath(); ctx.fill(); }
    if (elite) { // iron shoulder plates, spiked club, and a scar
      ctx.fillStyle = '#7a7f88'; ctx.beginPath(); ctx.ellipse(-4, -2, 3, 2, 0, 0, Math.PI * 2); ctx.ellipse(4, -2, 3, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2a4a1a'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-1, -12); ctx.lineTo(1, -9); ctx.stroke();
      let ang = 0.5;
      if (g.state === 'punch') ang = g.st < 0.3 ? -1.6 : 1.4;
      if (g.state === 'slam') ang = g.st < 0.6 ? -2.2 : 1.6;
      ctx.save(); ctx.translate(5, 1); ctx.rotate(ang);
      ctx.fillStyle = '#6b4a2a'; ctx.fillRect(0, -1.2, 9, 2.4);
      ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.ellipse(11, 0, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c8ccd2'; ctx.fillRect(10, -4, 1.4, 1.6); ctx.fillRect(13, -3.4, 1.4, 1.6); ctx.fillRect(11.5, 2.4, 1.4, 1.6);
      ctx.restore();
      ctx.restore();
      if (g.icon || g.state === 'dead') return;
      const w = 36, k = Math.max(0, g.hp / g.maxHp);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(g.x - w / 2 - 1, g.y - 40, w + 2, 5);
      ctx.fillStyle = g.kind === 'elite' ? '#6dffb0' : '#e8364f'; ctx.fillRect(g.x - w / 2, g.y - 39, w * k, 3);
      if (['slam', 'punch', 'roar'].includes(g.state)) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', g.x, g.y - 44); }
      if (g.carryGold > 0) { ctx.fillStyle = '#ffd34a'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText(`🪙 ${g.carryGold}`, g.x, g.y - 52); }
      return;
    }
    // dagger
    ctx.save(); ctx.translate(5, 1); ctx.rotate(g.stab > 0 ? -0.2 : 0.6);
    ctx.fillStyle = '#5a3a1a'; ctx.fillRect(0, -1, 3, 2);
    ctx.fillStyle = '#d8dde4'; ctx.beginPath(); ctx.moveTo(3, -1.3); ctx.lineTo(10 + (g.stab > 0 ? 3 : 0), 0); ctx.lineTo(3, 1.3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(0, 0, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.restore();
    if (g.icon || g.state === 'dead') return;
    if (g.carry) { // the stolen coin and how long until it is gone
      coin(g.x, g.y - 22 + Math.sin(g.t * 8) * 1.5, 1);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(g.x - 9, g.y - 28, 18, 3);
      ctx.fillStyle = '#ffd34a'; ctx.fillRect(g.x - 9, g.y - 28, 18 * Math.max(0, g.stealT / 30), 3);
    }
    if (ally) { if (g.rise <= 0) minionBars(g); }
    else { ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(g.x - 8, g.y - 19, 16, 3); ctx.fillStyle = '#e8364f'; ctx.fillRect(g.x - 8, g.y - 19, 16 * Math.max(0, g.hp / g.maxHp), 3); }
  }

  // Small knight with a sword and shield, drawn facing right.
  // Cute, chubby skeleton (matches the dragon and the heroes). Drawn facing right.
  function drawSkeleton(m) {
    if (m.kind === 'shield' && m.tauntT > 0 && m.state !== 'dead' && !m.icon) { // taunt: golden ring and lines to the heroes it pulls
      ctx.strokeStyle = `rgba(255,215,80,${.4 + Math.sin(m.t * 14) * .2})`; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      for (const h of heroes) if (h.state !== 'dead' && !h.boss && !h.mini && Math.hypot(h.x - m.x, h.y - m.y) < 200) { ctx.beginPath(); ctx.moveTo(m.x, m.y - 6); ctx.lineTo(h.x, h.y - 6); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.ellipse(m.x, m.y + 10, 16 + Math.sin(m.t * 10) * 2, 6, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.save();
    ctx.translate(m.x, m.y);
    if (m.state === 'dead') ctx.globalAlpha = Math.max(0, 1 - m.deadT / 1.2);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 12, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
    if (m.rise > 0) { ctx.beginPath(); ctx.rect(-20, -40, 40, 52); ctx.clip(); ctx.translate(0, m.rise / 0.6 * 24); }
    if (m.level > 1) { const sc = 1 + Math.min(0.3, 0.07 * (m.level - 1)); ctx.scale(sc, sc); }
    ctx.scale(m.face, 1);
    if (m.state === 'dead') ctx.translate(0, Math.min(1, m.deadT * 2) * 8);
    const moving = Math.hypot(m.vx, m.vy) > 8;
    const step = moving ? Math.sin(m.t * 11) * 2 : 0;
    ctx.translate(0, moving ? -Math.abs(Math.sin(m.t * 11)) * 1.2 : Math.sin(m.t * 3) * .5);
    const bone = m.hurt > 0 && Math.floor(m.t * 30) % 2 === 0 ? '#ffb0b0' : '#f3eee0';
    const line = '#a49c8c';
    ctx.lineWidth = 1.2; ctx.strokeStyle = line; ctx.lineJoin = 'round';
    // stubby feet
    ctx.fillStyle = bone;
    ctx.beginPath(); ctx.ellipse(-3 + step, 11, 3, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(3 - step, 11, 3, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // little round body with ribs
    ctx.beginPath(); ctx.roundRect(-5.5, -3, 11, 12, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = line; ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-3.5, -0.5 + i * 2.8); ctx.lineTo(3.5, -0.5 + i * 2.8); ctx.stroke(); }
    // back hand
    ctx.fillStyle = bone; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(-6, 3, 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // big round skull
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0.5, -10, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(-2, -5.5, 7.5, 3.6, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = line; ctx.fillRect(0, -5.2, .8, 2.6); ctx.fillRect(2.4, -5.2, .8, 2.6);
    // big cute eye sockets with a green glint
    const blink = (m.t % 3.5) > 3.38;
    ctx.fillStyle = '#2a2433';
    if (blink) { ctx.fillRect(0, -10.5, 3.4, 1.2); ctx.fillRect(4.4, -10.5, 2.6, 1.2); }
    else {
      ctx.beginPath(); ctx.ellipse(1.8, -10, 1.9, 2.3, 0, 0, Math.PI * 2); ctx.ellipse(5.6, -10, 1.5, 2.1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = m.evo ? '#ffd34a' : '#6dffb0';
      ctx.beginPath(); ctx.arc(2.2, -10.6, .9, 0, Math.PI * 2); ctx.arc(5.9, -10.6, .75, 0, Math.PI * 2); ctx.fill();
    }
    // evolved: a tiny gold crown
    if (m.evo) {
      ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#b8860b'; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(-4, -15.5); ctx.lineTo(-4, -19.5); ctx.lineTo(-2, -17.5); ctx.lineTo(0.5, -20.5); ctx.lineTo(3, -17.5); ctx.lineTo(5, -19.5); ctx.lineTo(5, -15.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    const gold = m.evo;
    if (m.kind === 'shield') { // bony tower shield in front
      const up = m.tauntT > 0 ? -3 : 0;
      ctx.fillStyle = m.hurt > 0 && Math.floor(m.t * 30) % 2 === 0 ? '#fff' : '#5a4636'; ctx.strokeStyle = gold ? '#ffd34a' : '#a49c8c'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(5, -6 + up, 8, 16, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e4e0ee'; ctx.beginPath(); ctx.arc(9, 1 + up, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2a2433'; ctx.fillRect(8, 0.5 + up, .8, .8); ctx.fillRect(9.5, 0.5 + up, .8, .8);
      if (m.tauntT > 0) { ctx.strokeStyle = `rgba(255,220,90,${.6 + Math.sin(m.t * 16) * .3})`; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.roundRect(4, -7 + up, 10, 18, 3); ctx.stroke(); }
    }
    if (m.kind === 'bow') {
      const pull = m.state === 'aim' ? Math.min(1, m.st / 0.45) : 0;
      ctx.save(); ctx.translate(7, 1);
      ctx.strokeStyle = gold ? '#d4a020' : '#8a5a2a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-2, 0, 8, -1.2, 1.2); ctx.stroke();
      const sx = -2 + 8 * Math.cos(1.2), sy = 8 * Math.sin(1.2);
      ctx.strokeStyle = '#ddd'; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(sx, -sy); ctx.lineTo(sx - 5 * pull, 0); ctx.lineTo(sx, sy); ctx.stroke();
      if (pull > 0) { ctx.fillStyle = '#8a5a2a'; ctx.fillRect(sx - 5 * pull, -.6, 13, 1.2); }
      ctx.fillStyle = bone; ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(4, 0, 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else {
      let ang = 0.5;
      if (m.state === 'windup') ang = -1.8 * Math.min(1, m.st / 0.25);
      else if (m.state === 'swing') ang = -1.8 + 3.1 * Math.min(1, m.st / 0.12);
      else if (m.state === 'recover') ang = 1.3 - 0.8 * Math.min(1, m.st / 0.45);
      ctx.save(); ctx.translate(5, 2); ctx.rotate(ang);
      ctx.fillStyle = '#6b4a2a'; ctx.fillRect(1, -1, 4, 2);
      ctx.fillStyle = gold ? '#ffd34a' : '#9a8a70'; ctx.fillRect(4.5, -3, 2, 6);
      ctx.fillStyle = wearing(m.kind, 'sword') ? '#ff5a82' : gold ? '#fff2b0' : '#dfe4ea'; ctx.beginPath(); ctx.roundRect(6.5, -1.4, 12, 2.8, 1.4); ctx.fill();
      ctx.fillStyle = bone; ctx.strokeStyle = line; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      if (m.state === 'swing') { ctx.strokeStyle = gold ? 'rgba(255,215,90,.6)' : 'rgba(160,255,200,.5)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(4, 0, 20, -1.6, 1.2); ctx.stroke(); }
    }
    ctx.restore();
    if (false) { ctx.strokeStyle = `rgba(80,255,140,${.6 + Math.sin(m.t * 6) * .3})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(m.x, m.y + 9, 13, 5, 0, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#4dff8f'; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.fillText('▼', m.x, m.y - 36); }
    if (m.state !== 'dead' && m.rise <= 0 && !m.icon) minionBars(m);
  }
  function minionBars(m) {
    const w = 22, k = Math.max(0, m.hp / m.maxHp), top = m.y - 29 - Math.min(9, 2.5 * (m.level - 1));
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(m.x - w / 2 - 1, top, w + 2, 5);
    ctx.fillStyle = '#6dffb0'; ctx.fillRect(m.x - w / 2, top + 1, w * k, 3);
  }

  function drawRibbon(x, y) { // golden thread across the clothes: this minion wears the golden armor
    ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 4.5, y - 3); ctx.lineTo(x + 4.5, y + 3); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,245,200,.8)'; ctx.lineWidth = .6;
    ctx.beginPath(); ctx.moveTo(x - 4, y - 3.2); ctx.lineTo(x + 4, y + 2.2); ctx.stroke();
  }
  const BITE_CD = 12, POTION_CD = 25, TAIL_CD = 8, TAIL_R = 80;
  function useTail(d) { // Tail (the champion's move): a spin that hits everyone around you and stuns them for a moment
    d.tailCd = TAIL_CD; d.tailFx = { t: 0 }; sfx('claw'); shake = Math.max(shake, .2); if (navigator.vibrate) navigator.vibrate(25);
    for (const h of heroes) {
      if (h.state === 'dead' || h.state === 'down' || h.watcher || h.untouchable) continue;
      if (Math.hypot(h.x - d.x, h.y - d.y) > TAIL_R + (h.r || 0)) continue;
      const cd = taken(h, CLAW_DMG * 1.3 * dmgMul(), false); h.hp -= cd; endlessLeech(cd); h.hurtFlash = .25; addHit();
      const ax = h.x - d.x, ay = h.y - d.y, al = Math.hypot(ax, ay) || 1; h.vx += ax / al * 240; h.vy += ay / al * 240; interrupt(h); h.stun = Math.max(h.stun || 0, .4);
      burst(h.x, h.y - 6, 10, [110, 230, 200]); if (h.hp <= 0) killHero(h);
    }
  }
  function drawTailFx(d) { const k = d.tailFx.t / .5; ctx.save(); ctx.translate(d.x, d.y); ctx.scale(1, .55); ctx.rotate(k * 7); ctx.strokeStyle = `rgba(255,255,255,${1 - k})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, TAIL_R * .8, 0, 3.6); ctx.stroke(); ctx.strokeStyle = `rgba(110,230,200,${1 - k})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, TAIL_R * .8 - 5, 0.4, 4); ctx.stroke(); ctx.restore(); }
  function usePotion(d) { // Life in a bottle: heals 10% (20% at level 2, 25% at level 3) and, at level 3, 20% less damage for 3 s
    const lv = potionLv(), pct = lv >= 3 ? .25 : lv >= 2 ? .2 : .1; if (d.hp >= d.maxHp) { say('Ya tienes la vida llena', '#cfe9ff'); return; }
    const heal = Math.min(d.maxHp - d.hp, d.maxHp * pct); d.hp += heal; d.potionCd = POTION_CD; d.potionFx = { t: 0, lv }; if (lv >= 3) d.shieldT = 3; sfx('pick'); sfx('coin');
    floatTxt(d.x, d.y - 28, '+' + Math.round(heal)); burst(d.x, d.y - 8, 18, [120, 255, 170]); for (let i = 0; i < 8; i++) sparks.push({ x: d.x + (Math.random() - .5) * 18, y: d.y - 4, vx: (Math.random() - .5) * 30, vy: -40 - Math.random() * 50, life: 0, max: .9, col: [150, 255, 190] });
  }
  function drawPotionFx(d) { // the bottle floats up over the dragon, tips over and pours; a green ring (and a shield at level 3) around it
    const f = d.potionFx, sh = d.shieldT > 0; ctx.save(); if (f) { const t = f.t, up = Math.min(1, t / .45), tilt = Math.max(0, Math.min(1, (t - .35) / .4)) * 1.7, bx = d.x + 6, by = d.y - 34 - up * 14 + Math.sin(t * 6) * 1.2, al = t > 1.7 ? Math.max(0, 1 - (t - 1.7) / .5) : 1; ctx.globalAlpha = al; ctx.translate(bx, by); ctx.rotate(tilt); ctx.fillStyle = '#c8f6d8'; ctx.strokeStyle = '#1a4a30'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(-5, -4, 10, 12, 3); ctx.fill(); ctx.stroke(); ctx.fillRect(-2.4, -9, 4.8, 5); ctx.strokeRect(-2.4, -9, 4.8, 5); ctx.fillStyle = '#c8a06a'; ctx.fillRect(-3, -11, 6, 3); ctx.fillStyle = '#3ad87a'; ctx.fillRect(-4, 1, 8, 6); ctx.rotate(-tilt); ctx.translate(-bx, -by); if (t > .6 && t < 1.7) for (let i = 0; i < 8; i++) { const u = (t * 2.4 + i / 8) % 1; ctx.fillStyle = `rgba(110,255,160,${(1 - u) * al})`; ctx.beginPath(); ctx.arc(bx - 3 + Math.sin(i * 3 + t * 8) * 2, by + 6 + u * 24, 1.6 + (1 - u), 0, 6.3); ctx.fill(); } const k = Math.min(1, t / 1.2); ctx.strokeStyle = `rgba(120,255,170,${.8 * (1 - k) * al})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(d.x, d.y + 8, 10 + k * 34, 4 + k * 12, 0, 0, 6.3); ctx.stroke(); }
    if (sh) { const a = Math.min(1, d.shieldT / .6) * (.35 + .12 * Math.sin(Date.now() / 120)); ctx.globalAlpha = 1; ctx.strokeStyle = `rgba(130,255,180,${a + .25})`; ctx.fillStyle = `rgba(110,240,160,${a * .35})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(d.x, d.y - 2, 22, 20, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore();
  }
  function biteTarget(d, maxD) { let best = null, bd = maxD; for (const h of heroes) { if (h.state === 'dead' || h.state === 'down' || h.state === 'sit' || h.watcher || h.untouchable || h.dormant || (h.rise > 0 && h.type !== 'kraken') || h.descend > 0 || (h.type === 'ra' && (h.desperate === 1 || h.hidden))) continue; const dd = Math.hypot(h.x - d.x, h.y - d.y); if (dd < bd) { bd = dd; best = h; } } return best; }
  function startBite(d) {
    const tg = biteTarget(d, 340); if (!tg) { say('No hay enemigos cerca', '#cfe9ff'); return; }
    const lv = biteLv(); d.bite = { ph: 'form', t: 0, left: lv >= 3 ? 3 : 2, lv, tg, sx: 1, sy: 0, foam: 0 }; d.biteCd = BITE_CD * (lv >= 2 ? .85 : 1) * (lv >= 3 ? .9 : 1); d.face = tg.x > d.x ? 1 : -1; sfx('fly');
    for (let k = 0; k < 2; k++) vfx.push({ kind: 'ripple', x: d.x, y: d.y + 10, t: -k * .18, max: .8, r: 44 });
  }
  function updateBite(d, dt) {
    const b = d.bite, L3 = b.lv >= 3; b.t += dt; d.inv = Math.max(d.inv, .15); d.firing = false;
    const aim = () => { if (!b.tg || b.tg.state === 'dead') b.tg = biteTarget(d, 300); const tg = b.tg; if (tg) { const ax = tg.x - d.x, ay = tg.y - d.y, al = Math.hypot(ax, ay) || 1; b.sx = ax / al; b.sy = ay / al; } else { b.sx = d.face; b.sy = 0; } d.face = b.sx >= 0 ? 1 : -1; };
    if (b.ph === 'form') { d.vx = d.vy = 0; aim(); if (Math.random() < .5) splashDrops(d.x + (Math.random() - .5) * 18, d.y + 6, 1, 90); if (b.t > (L3 ? .3 : .5)) { b.ph = 'dash'; b.t = 0; splashDrops(d.x, d.y + 4, 10, 150); vfx.push({ kind: 'flash', x: d.x, y: d.y - 8, t: 0, max: .3, r: 30, col: '90,180,255' }); } return; }
    if (b.ph === 'dash') {
      if (b.tg && b.tg.state !== 'dead') { const bx = b.tg.x - d.x, by = b.tg.y - d.y, bl = Math.hypot(bx, by) || 1; b.sx += (bx / bl - b.sx) * Math.min(1, dt * 3); b.sy += (by / bl - b.sy) * Math.min(1, dt * 3); }
      d.vx = b.sx * (L3 ? 340 : 270); d.vy = b.sy * (L3 ? 340 : 270); d.face = b.sx >= 0 ? 1 : -1; moveBody(d, dt, d.r); b.foam -= dt; if (b.foam <= 0) { b.foam = .04; vfx.push({ kind: 'foam', x: d.x - b.sx * 6, y: d.y + 8, t: 0, max: .6, seed: Math.random() * 6 }); }
      const hit = heroes.find(h => h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && Math.hypot(h.x - d.x, h.y - d.y) < 24 + (h.type === 'kraken' ? h.r : 0));
      if (hit || b.t > (L3 ? .45 : .55)) {
        const jx = hit ? hit.x : d.x + b.sx * 22, jy = (hit ? hit.y : d.y + b.sy * 22) - 6, dmg = 60 * dmgMul() * (b.lv >= 2 ? 1.4 : 1) * (L3 ? 1.1 : 1);
        if (L3) { vfx.push({ kind: 'flash', x: jx, y: jy, t: 0, max: .35, r: 46, col: '255,236,140' }); for (let k = 0; k < 8; k++) sparks.push({ x: jx, y: jy, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 260, life: 0, max: .35, col: [255, 240, 150] }); }
        vfx.push({ kind: 'jaws', x: jx, y: jy, face: d.face, t: 0, max: .55, s: .6 }); vfx.push({ kind: 'flash', x: jx, y: jy, t: 0, max: .3, r: 32, col: '90,180,255' });
        for (let k = 0; k < 2; k++) vfx.push({ kind: 'ripple', x: jx, y: jy + 12, t: -k * .1, max: .6, r: 50 }); splashDrops(jx, jy + 4, 16, 200); shake = Math.max(shake, .3); if (navigator.vibrate) navigator.vibrate(40); sfx('claw');
        for (const h of heroes) if (h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && Math.hypot(...hitXY(h, jx, jy).map((v, i) => v - [jx, jy][i])) < 44 + (h.type === 'kraken' ? h.r : 0)) {
          const ld = taken(h, dmg, false); h.hp -= ld; endlessLeech(ld); floatTxt(h.x, h.y - 24, '-' + Math.round(ld)); h.hurtFlash = .25;
          if (h.state !== 'zen' && h.type !== 'goblinElite') { const kp = h.boss ? 90 : 200, ax = h.x - d.x, ay = h.y - d.y, al = Math.hypot(ax, ay) || 1; h.vx += ax / al * kp; h.vy += ay / al * kp; }
          if (h.hp <= 0) killHero(h);
        }
        b.ph = 'bite'; b.t = 0; b.left--; d.vx *= .2; d.vy *= .2;
      }
      return;
    }
    d.vx *= .8; d.vy *= .8; // bite: a short pause, then the second one
    if (b.t > (L3 ? .25 : .4)) { if (b.left > 0) { b.tg = biteTarget(d, 300); if (b.tg) { b.ph = 'dash'; b.t = 0; aim(); splashDrops(d.x, d.y + 4, 8, 150); } else d.bite = null; } else { d.bite = null; d.inv = Math.max(d.inv, .4); } }
  }
  function drawBiteShark() {
    const d = dragon, b = d.bite; if (!b) return; const st = b.ph === 'form' ? 'sharkForm' : b.ph === 'dash' ? 'sharkDash' : 'sharkBite';
    drawGhostShark({ x: d.x, y: d.y + 4, face: d.face, state: st, st: b.ph === 'form' && b.lv >= 3 ? b.t * 1.6 : b.t, t: d.t * 2.2, sharkK: .55, lv3: b.lv >= 3 });
  }
  function plantBanner(d) {
    if (minions.filter(m => m.banner && m.state !== 'dead').length >= 3) return;
    { const A = typeof city !== 'undefined' && city && city.athena; // phases 1 and 2 of Athena: she raises her spear and cancels it
      if (A && city.athFight && !city.athDone && A.state !== 'dead' && A.ph >= 1 && A.ph <= 2) {
        d.bannerCd = 30; const bx = d.x + d.face * 20, by = d.y + 6; A.nullT = 1.6; A.face = bx < A.x ? -1 : 1;
        burst(bx, by - 8, 18, [160, 190, 255]); vfx.push({ kind: 'ripple', x: bx, y: by + 4, t: 0, max: .7, r: 50, col: '160,190,255' }); vfx.push({ kind: 'flash', x: A.x, y: A.y - 14, t: 0, max: .4, r: 40, col: '160,190,255' });
        sfx('claw'); olySays('No quiero ver la fuerza de tus esbirros.', A, .9); return; } } // three skeletons still standing (level 3): nothing happens
    const lv = bannerLv();
    d.bannerCd = 30; dBan = { x: d.x + d.face * 20, y: d.y + 6, t: 0, life: lv >= 2 ? 17 : 15, sp: .5, lv };
    burst(dBan.x, dBan.y - 8, 20, [255, 210, 110]); sfx('summon'); say('🚩 ¡Estandarte del Dragón!', '#ffd34a');
    if (lv >= 3) { // a small shove where it is planted, with a little damage
      shocks.push({ x: dBan.x, y: dBan.y + 6, t: 0 }); shake = Math.max(shake, .2); burst(dBan.x, dBan.y, 24, [255, 200, 110]);
      for (const h of heroes) if (h.state !== 'dead' && h.state !== 'down' && !h.watcher && !h.untouchable && Math.hypot(h.x - dBan.x, h.y - dBan.y) < 66) {
        const ld = taken(h, 25 * dmgMul(), false); h.hp -= ld; floatTxt(h.x, h.y - 24, '-' + Math.round(ld)); h.hurtFlash = .2;
        if (h.state !== 'zen' && h.type !== 'goblinElite') { const kp = h.boss ? 90 : 220, ax = h.x - dBan.x, ay = h.y - dBan.y, al = Math.hypot(ax, ay) || 1; h.vx += ax / al * kp; h.vy += ay / al * kp; }
        if (h.hp <= 0) killHero(h);
      }
    }
  }
  function updateBanner(dt, d) {
    if (!dBan) return; const B = dBan; B.t += dt;
    if (B.t >= B.life || d.dead) { if (!(B.lv >= 3) || d.dead) { for (const m of minions) if (m.banner) burst(m.x, m.y - 6, 10, [255, 220, 140]); minions = minions.filter(m => !m.banner); } burst(B.x, B.y - 10, 16, [255, 210, 110]); dBan = null; return; } // level 3: the skeletons stay after the banner is gone
    B.sp -= dt; if (B.sp > 0) return;
    if (minions.filter(m => m.banner && m.state !== 'dead').length >= 3) { B.sp = .4; return; }
    B.sp = 2; const kind = Math.random() < .5 ? 'sword' : 'bow', base = 45 * dmgMul(), sw = kind === 'sword', lv = B.lv || 1, mul = sw ? (lv >= 3 ? 1.15 : lv >= 2 ? 1.10 : 1) : (lv >= 3 ? 1.05 : 1); // lv2: swordsmen +10%; lv3: +5% more for both
    const x = B.x + (Math.random() - .5) * 28, y = B.y + 8 + Math.random() * 10;
    const m = { kind, x, y, vx: 0, vy: 0, face: d.face, r: 8, state: 'walk', st: 0, t: 0, cd: 0, hurt: 0, hurtFlash: 0, deadT: 0, rise: .6, banner: true, level: 1, evo: false };
    m.maxHp = d.maxHp * (sw ? .25 : .20) * mul; m.hp = m.maxHp; m.dmg = base * (sw ? .20 : .25) * mul; m.speed = minionStats(kind, 1).speed;
    minions.push(m); burst(x, y - 6, 14, [255, 220, 140]); sfx('summon');
  }
  function drawBanner(B, time) {
    const x = B.x, y = B.y, left = Math.max(0, 1 - B.t / B.life), w = Math.sin(time * 4), w2 = Math.sin(time * 4 + 1.3), RX = 24, RY = 8.5;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(x, y + 4, RX, RY, 0, 0, Math.PI * 2); ctx.fill(); // the same oval as any shadow
    ctx.globalCompositeOperation = 'lighter'; ctx.save(); ctx.translate(x, y + 4); ctx.scale(1, RY / RX); const g = ctx.createRadialGradient(0, 0, 2, 0, 0, RX); g.addColorStop(0, 'rgba(255,200,90,.38)'); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, RX, 0, Math.PI * 2); ctx.fill(); ctx.restore(); ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255,215,110,.28)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(x, y + 4, RX, RY, 0, 0, Math.PI * 2); ctx.stroke(); // the rest of the time, as a bright arc on that oval
    ctx.strokeStyle = 'rgba(255,225,130,.95)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(x, y + 4, RX, RY, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * left); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#7a7a88'; ctx.beginPath(); ctx.ellipse(x, y + 3, 6.5, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#9a9aa8'; ctx.beginPath(); ctx.ellipse(x, y + 1.8, 6.5, 2.6, 0, 0, Math.PI * 2); ctx.fill(); // a little stone base
    ctx.strokeStyle = '#5a3f26'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x, y - 44); ctx.stroke(); ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x - .8, y + 2); ctx.lineTo(x - .8, y - 44); ctx.stroke();
    ctx.strokeStyle = '#d4a020'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 9, y - 36); ctx.lineTo(x + 9, y - 36); ctx.stroke(); // the cross-bar
    ctx.fillStyle = '#d4a020'; ctx.beginPath(); ctx.moveTo(x, y - 51); ctx.lineTo(x + 3, y - 45); ctx.lineTo(x, y - 43); ctx.lineTo(x - 3, y - 45); ctx.closePath(); ctx.fill();
    const fl = ctx.createLinearGradient(x, 0, x + 24, 0); fl.addColorStop(0, '#b02a2a'); fl.addColorStop(1, '#7a1a2a');
    ctx.fillStyle = fl; ctx.beginPath(); ctx.moveTo(x - 8, y - 35); ctx.quadraticCurveTo(x - 8 + 0, y - 20, x - 8 + w * 1, y - 8); ctx.lineTo(x - 5 + w, y - 14); ctx.lineTo(x + w2 * 1.2, y - 7); ctx.lineTo(x + 3 + w, y - 14); ctx.lineTo(x + 8 + w2, y - 9); ctx.quadraticCurveTo(x + 8 + w2 * .6, y - 22, x + 8, y - 35); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.font = '12px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('🐉', x + w * .5, y - 21);
    ctx.restore();
  }
  function drawSwordItem(it) {
    if (it.kind === 'bannerorb' || it.kind === 'biteorb') { const sea = it.kind === 'biteorb', x = it.x, y = it.y - 12 + Math.sin(it.t * 3) * 2.5; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 1, x, y, 28); g.addColorStop(0, sea ? 'rgba(120,210,255,.8)' : 'rgba(255,200,90,.8)'); g.addColorStop(1, sea ? 'rgba(30,110,255,0)' : 'rgba(255,100,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 28, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(it.x, it.y + 6, 8, 3, 0, 0, Math.PI * 2); ctx.fill(); const og = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 11); og.addColorStop(0, sea ? '#e6fbff' : '#fff3c0'); og.addColorStop(.5, sea ? '#4ab0f0' : '#ffb03a'); og.addColorStop(1, sea ? '#16408a' : '#c2300e'); ctx.fillStyle = og; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#ffe9a0'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.font = '11px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(sea ? '🦈' : '🚩', x, y + 4); if (Math.random() < .2) sparks.push({ x: x + (Math.random() - .5) * 12, y: y - 4, vx: 0, vy: -30, life: 0, max: .5, col: sea ? [150, 220, 255] : [255, 200, 100] }); return; }
    if (it.kind === 'crystal') { // a glowing magic crystal
      const x = it.x, y = it.y - 10 + Math.sin(it.t * 3) * 2;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 1, x, y, 22); g.addColorStop(0, 'rgba(200,150,255,.7)'); g.addColorStop(1, 'rgba(140,80,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(it.x, it.y + 6, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8a5aff'; ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x + 6, y - 2); ctx.lineTo(x + 3, y + 8); ctx.lineTo(x - 3, y + 8); ctx.lineTo(x - 6, y - 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d8c0ff'; ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x + 2, y - 2); ctx.lineTo(x, y + 8); ctx.lineTo(x - 6, y - 2); ctx.closePath(); ctx.fill();
      if (Math.random() < .15) sparks.push({ x: x + (Math.random() - .5) * 10, y: y - 4, vx: 0, vy: -30, life: 0, max: .5, col: [200, 160, 255] });
      return;
    }
    if (it.kind === 'magicchest') { drawMagicChest(it.x, it.y - 6 + Math.sin(it.t * 3) * 1.5, 1.1, 0, it.t); return; }
    if (it.kind === 'oldchest') { // a worn wooden chest
      const bob = Math.sin(it.t * 3) * 1.5, x = it.x, y = it.y - 6 + bob;
      const g = ctx.createRadialGradient(x, y, 1, x, y, 18); g.addColorStop(0, 'rgba(255,210,120,.45)'); g.addColorStop(1, 'rgba(255,210,120,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6a4424'; ctx.fillRect(x - 8, y - 3, 16, 9);
      ctx.fillStyle = '#7e5430'; ctx.beginPath(); ctx.roundRect(x - 8, y - 8, 16, 6, [4, 4, 0, 0]); ctx.fill();
      ctx.fillStyle = '#4a2e18'; ctx.fillRect(x - 5, y - 8, 2, 14); ctx.fillRect(x + 3, y - 8, 2, 14); ctx.fillRect(x - 8, y - 3, 16, 1.4);
      ctx.fillStyle = '#9a9a8a'; ctx.fillRect(x - 1.5, y - 4, 3, 3.5);
      return;
    }
    if (ITEMS[it.kind] && !['armor', 'tooth', 'gem', 'bow', 'sword'].includes(it.kind)) { // any other item: its icon with a glow of its rarity colour
      const bob = Math.sin(it.t * 3) * 2, rc = RARITY[ITEMS[it.kind].rarity || 'common'][1];
      const g = ctx.createRadialGradient(it.x, it.y - 8, 1, it.x, it.y - 8, 16);
      g.addColorStop(0, rc + 'aa'); g.addColorStop(1, rc + '00');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y - 8, 16, 0, Math.PI * 2); ctx.fill();
      ctx.font = '15px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ITEMS[it.kind].ico, it.x, it.y - 9 + bob);
      return;
    }
    if (it.kind === 'tooth' || it.kind === 'gem') {
      const bob = Math.sin(it.t * 3) * 2, gem = it.kind === 'gem';
      const g = ctx.createRadialGradient(it.x, it.y, 1, it.x, it.y, 18);
      g.addColorStop(0, gem ? 'rgba(255,215,90,.6)' : 'rgba(200,230,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(it.x, it.y - 10 + bob);
      if (gem) { ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(7, -2); ctx.lineTo(0, 8); ctx.lineTo(-7, -2); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff6c0'; ctx.fillRect(-2, -4, 3, 3); }
      else { ctx.fillStyle = '#f4f2ea'; ctx.strokeStyle = '#a8a49a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-5, -6); ctx.quadraticCurveTo(0, -9, 5, -6); ctx.lineTo(1, 8); ctx.lineTo(-1, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.restore();
      return;
    }
    if (it.kind === 'armor') {
      const bob = Math.sin(it.t * 3) * 2;
      const g = ctx.createRadialGradient(it.x, it.y, 1, it.x, it.y, 20);
      g.addColorStop(0, 'rgba(255,215,90,.6)'); g.addColorStop(1, 'rgba(255,215,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(it.x - 7, it.y - 16 + bob, 14, 13, 4); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(it.x - 8, it.y - 14 + bob, 3, 2.5, 0, 0, Math.PI * 2); ctx.ellipse(it.x + 8, it.y - 14 + bob, 3, 2.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff2b0'; ctx.fillRect(it.x - 1, it.y - 14 + bob, 2, 9);
      return;
    }
    const bob = Math.sin(it.t * 3) * 2;
    if (it.kind === 'bow') {
      const g = ctx.createRadialGradient(it.x, it.y, 1, it.x, it.y, 18);
      g.addColorStop(0, 'rgba(120,255,190,.5)'); g.addColorStop(1, 'rgba(120,255,190,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(it.x, it.y - 8 + bob); ctx.rotate(-0.5);
      ctx.strokeStyle = '#e0b030'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(-3, 0, 10, -1.2, 1.2); ctx.stroke();
      ctx.strokeStyle = '#d8fff0'; ctx.lineWidth = .8; const sx = -3 + 10 * Math.cos(1.2), sy = 10 * Math.sin(1.2);
      ctx.beginPath(); ctx.moveTo(sx, -sy); ctx.lineTo(sx, sy); ctx.stroke();
      ctx.restore();
      return;
    }
    const g = ctx.createRadialGradient(it.x, it.y, 1, it.x, it.y, 18);
    g.addColorStop(0, 'rgba(255,80,120,.5)'); g.addColorStop(1, 'rgba(255,80,120,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(it.x, it.y - 8 + bob); ctx.rotate(-Math.PI / 4);
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(-9, -1.2, 5, 2.4);
    ctx.fillStyle = '#ffd34a'; ctx.fillRect(-4.5, -4, 2, 8);
    ctx.fillStyle = '#ff5a82'; ctx.beginPath(); ctx.roundRect(-2.5, -1.6, 16, 3.2, 1.5); ctx.fill();
    ctx.fillStyle = '#ffd0dc'; ctx.fillRect(-1, -.6, 12, 1);
    ctx.restore();
  }

  function drawPortal(p) {
    const po = p.big ? BOSS_OPEN : PORTAL_OPEN;
    const open = Math.min(1, p.t / (p.big ? 1.8 : 0.5));
    const close = p.t > po ? Math.max(0, 1 - (p.t - po) / PORTAL_CLOSE) : 1;
    const s = open * close;
    if (s <= 0) return;
    ctx.save();
    ctx.translate(p.x, p.y - (p.big ? 14 : 6));
    ctx.scale(s * (p.big ? 2 : 1), s * (p.big ? 2 : 1));
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
    if (p.type === 'royal') { g.addColorStop(0, '#2a2a30'); g.addColorStop(.55, '#a4a4ae'); g.addColorStop(.85, '#f4f4f8'); g.addColorStop(1, 'rgba(244,244,248,0)'); }
    else if (p.big && p.type === 'flecha') { g.addColorStop(0, '#02140e'); g.addColorStop(.55, '#1f8a6a'); g.addColorStop(.85, '#7cffc8'); g.addColorStop(1, 'rgba(124,255,200,0)'); }
    else if (p.big) { g.addColorStop(0, '#020a20'); g.addColorStop(.55, '#1f4fb0'); g.addColorStop(.85, '#7cc4ff'); g.addColorStop(1, 'rgba(124,196,255,0)'); }
    else { g.addColorStop(0, '#120320'); g.addColorStop(.55, '#5a1fa0'); g.addColorStop(.85, '#b77cff'); g.addColorStop(1, 'rgba(183,124,255,0)'); }
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = p.type === 'royal' ? 'rgba(255,255,255,.95)' : p.big ? 'rgba(210,235,255,.85)' : 'rgba(230,200,255,.8)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const a = p.t * 6 + i * 2.1;
      ctx.beginPath(); ctx.ellipse(0, 0, 11 - i * 3, 18 - i * 4, 0, a, a + 2); ctx.stroke();
    }
    ctx.restore();
  }

  function zigzag(x0, y0, x1, y1, seg, amp) { const pts = [[x0, y0]], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; for (let i = 1; i < seg; i++) { const t = i / seg, o = (Math.random() - .5) * 2 * amp * Math.sin(t * Math.PI) ** .5; pts.push([x0 + dx * t + nx * o, y0 + dy * t + ny * o]); } pts.push([x1, y1]); return pts; }
  function strokePts(pts) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
  function drawStormBolts() { // the electric flame: a small bolt from the mouth to each locked target (up to 2); a short crackle when nobody is in front
    const d = dragon, mx = d.x + d.dirX * 14 + (d.dirY === 0 ? 0 : d.face * 4), my = d.y - 4 + d.dirY * 10, a0 = Math.atan2(d.dirY || 0, d.dirX || d.face || 1), now = performance.now(), tg = (d.zapSnap || []).filter(z => now - z.at < 320).map(z => z.h.state === 'dead' || now - z.at > 60 ? { x: z.x, y: z.y } : z.h); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const mg = ctx.createRadialGradient(mx, my, 1, mx, my, 13); mg.addColorStop(0, 'rgba(235,250,255,.9)'); mg.addColorStop(.5, 'rgba(110,180,255,.45)'); mg.addColorStop(1, 'rgba(60,110,255,0)'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, 13, 0, 6.3); ctx.fill();
    const bolt = (ex, ey, seg, amp, w) => { const main = zigzag(mx, my, ex, ey, seg, amp); for (const [ww, c] of [[w * 3, 'rgba(60,120,255,.22)'], [w * 1.7, 'rgba(120,200,255,.6)'], [w * .8, 'rgba(255,255,255,.98)']]) { ctx.strokeStyle = c; ctx.lineWidth = ww; strokePts(main); } return main; };
    if (!tg.length) { for (let k = 0; k < 2; k++) { const a = a0 + (Math.random() - .5) * .9, L = 22 + Math.random() * 14; bolt(mx + Math.cos(a) * L, my + Math.sin(a) * L, 3, 4, 1.2); } }
    else for (const h of tg) { const ex = h.x + (Math.random() - .5) * 5, ey = h.y - 8 + (Math.random() - .5) * 5, main = bolt(ex, ey, 6, 7, 1.7); for (let k = 2; k < main.length - 1; k++) if (Math.random() < .3) { const [px, py] = main[k], ba = Math.atan2(ey - my, ex - mx) + (Math.random() < .5 ? -1 : 1) * (.6 + Math.random() * .5), bl = 9 + Math.random() * 10, br = zigzag(px, py, px + Math.cos(ba) * bl, py + Math.sin(ba) * bl, 2, 3); ctx.strokeStyle = 'rgba(160,220,255,.7)'; ctx.lineWidth = 1.4; strokePts(br); }
      const eg = ctx.createRadialGradient(ex, ey, 1, ex, ey, 10); eg.addColorStop(0, 'rgba(235,250,255,.85)'); eg.addColorStop(1, 'rgba(90,150,255,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, ey, 10, 0, 6.3); ctx.fill(); }
    for (const s of d.sky || []) { const k = (now - s.at) / 260; if (k < 0 || k > 1) continue; const ex = s.x, ey = s.y - 8, pts = zigzag(ex + (Math.random() - .5) * 20, ey - 150, ex, ey, 8, 9); for (const [ww, c] of [[5, 'rgba(60,120,255,' + .25 * (1 - k) + ')'], [2.6, 'rgba(120,200,255,' + .6 * (1 - k) + ')'], [1.2, 'rgba(255,255,255,' + (1 - k) + ')']]) { ctx.strokeStyle = c; ctx.lineWidth = ww; strokePts(pts); } const sg = ctx.createRadialGradient(ex, ey, 1, ex, ey, 14); sg.addColorStop(0, 'rgba(235,250,255,' + .9 * (1 - k) + ')'); sg.addColorStop(1, 'rgba(90,150,255,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(ex, ey, 14, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  function drawZapOn(h) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; const n = 2 + (Math.random() < .5 ? 1 : 0); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r0 = 6 + Math.random() * 6, r1 = 16 + Math.random() * 10, pts = zigzag(h.x + Math.cos(a) * r0, h.y - 8 + Math.sin(a) * r0, h.x + Math.cos(a + .6) * r1, h.y - 8 + Math.sin(a + .6) * r1, 3, 5); ctx.strokeStyle = 'rgba(130,210,255,.75)'; ctx.lineWidth = 2; strokePts(pts); ctx.strokeStyle = '#fff'; ctx.lineWidth = .9; strokePts(pts); } ctx.restore(); }
  function drawArrow(a) {
    if (a.qi || a.knife) { drawMiniShot(a); return; }
    if (a.magic) {
      const sc = a.big ? 2.4 : 1, T = a.tint || [120, 255, 190];
      ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(Math.atan2(a.vy, a.vx)); ctx.scale(sc, sc);
      ctx.strokeStyle = `rgba(${T[0]},${T[1]},${T[2]},.45)`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.strokeStyle = '#d8fff0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(4, 0); ctx.stroke();
      ctx.fillStyle = a.tint ? '#e8d8ff' : '#9affd0'; ctx.beginPath(); ctx.moveTo(3, -2.5); ctx.lineTo(8, 0); ctx.lineTo(3, 2.5); ctx.closePath(); ctx.fill();
      ctx.restore();
      return;
    }
    if (a.cannon) { // an iron cannonball with a trail of smoke
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(a.x, a.y + 12, 5, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e1e24'; ctx.beginPath(); ctx.arc(a.x, a.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#5a5a66'; ctx.beginPath(); ctx.arc(a.x - 1.5, a.y - 1.5, 1.6, 0, Math.PI * 2); ctx.fill();
      if (Math.random() < .5) smoke.push({ x: a.x, y: a.y, vx: 0, vy: -8, life: 0, max: .5, size: 3 });
      return;
    }
    if (a.snow) { ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(a.x, a.y + 10, 4, 1.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(a.x, a.y, a.big ? 7 : 4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(160,190,230,.6)'; ctx.beginPath(); ctx.arc(a.x + 1, a.y + 1, (a.big ? 7 : 4) * .55, 0, Math.PI * 2); ctx.fill(); return; } // a snowball
    if (a.rock) { // a tumbling stone
      ctx.save(); ctx.translate(a.x, a.y); if (a.small) ctx.scale(.5, .5); ctx.rotate(a.life * 9);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 14, 5, 2, -a.life * 9, 0, Math.PI * 2); ctx.fill(); ctx.translate(0, -(a.flyH || 0));
      ctx.fillStyle = '#8a8478'; ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(-3, -6); ctx.lineTo(4, -5); ctx.lineTo(6, 1); ctx.lineTo(2, 6); ctx.lineTo(-5, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a8a294'; ctx.fillRect(-3, -4, 4, 2); ctx.fillStyle = '#5e584e'; ctx.fillRect(0, 2, 4, 2);
      ctx.restore();
      return;
    }
    if (a.dark) { // ball of darkness with a white rim so it can be seen
      const g = ctx.createRadialGradient(a.x, a.y, 1, a.x, a.y, 8);
      g.addColorStop(0, '#000'); g.addColorStop(.6, '#2a0a40'); g.addColorStop(1, 'rgba(120,40,200,.8)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a.x, a.y, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.4; ctx.stroke();
      return;
    }
    if (a.ball) {
      const g = ctx.createRadialGradient(a.x, a.y, 1, a.x, a.y, a.water ? 11 : 9);
      g.addColorStop(0, '#ffffff'); g.addColorStop(.35, a.qi ? '#ffb040' : a.air ? '#e8fbff' : a.sage ? '#ffd27a' : a.arcane ? '#c890ff' : a.water ? '#5ab8ff' : '#9ad0ff'); g.addColorStop(1, 'rgba(90,120,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a.x, a.y, 9, 0, Math.PI * 2); ctx.fill();
      return;
    }
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(Math.atan2(a.vy, a.vx));
    ctx.fillStyle = '#8a5a2a'; ctx.fillRect(-9, -0.7, 12, 1.4);
    ctx.fillStyle = '#d0d6dc'; ctx.beginPath(); ctx.moveTo(3, -2); ctx.lineTo(7, 0); ctx.lineTo(3, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8e2d0'; ctx.fillRect(-10, -2, 3, 1.2); ctx.fillRect(-10, 0.8, 3, 1.2);
    ctx.restore();
  }

  function drawFlechaLook(h, flash, step) { // chibi ranger: big sparkly eyes, fox-ear hood, light armor
    const F = c => flash ? '#fff' : c, wv = Math.sin(h.t * 6);
    // red scarf fluttering behind
    ctx.fillStyle = F('#d8344f');
    ctx.beginPath(); ctx.moveTo(-2, -6); ctx.quadraticCurveTo(-9, -6 + wv, -15, -3 + wv * 2); ctx.lineTo(-13, 0.5 + wv * 2); ctx.quadraticCurveTo(-8, -2, -2, -3.5); ctx.closePath(); ctx.fill();
    // quiver with green-feathered arrows
    ctx.save(); ctx.translate(-6.5, -2); ctx.rotate(-0.35);
    ctx.fillStyle = F('#7a4a2a'); ctx.fillRect(-2, -6, 4, 11); ctx.fillStyle = '#d4a020'; ctx.fillRect(-2, -6, 4, 1.2);
    ctx.fillStyle = '#6fe0b0'; ctx.fillRect(-2, -9.5, 1.4, 3.5); ctx.fillRect(0.4, -10.5, 1.4, 4.5);
    ctx.restore();
    // boots with gold cuffs
    ctx.fillStyle = F('#5a3420'); ctx.fillRect(-4 + step, 6, 3.4, 6); ctx.fillRect(0.8 - step, 6, 3.4, 6);
    ctx.fillStyle = '#e0b030'; ctx.fillRect(-4 + step, 6, 3.4, 1.1); ctx.fillRect(0.8 - step, 6, 3.4, 1.1);
    // teal tunic with a little flared skirt
    ctx.fillStyle = F('#1f8a78'); ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(5, -5); ctx.lineTo(7, 7.5); ctx.lineTo(-7, 7.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c050'; ctx.fillRect(-7, 6.4, 14, 1.2);
    // silver chest plate with an emerald
    ctx.fillStyle = F('#d4dce6'); ctx.beginPath(); ctx.roundRect(-4.5, -5, 9, 6, 2.5); ctx.fill();
    ctx.fillStyle = '#3fe0a0'; ctx.beginPath(); ctx.arc(0.5, -2.2, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = F('#8a5a2a'); ctx.fillRect(-6, 1.6, 12, 1.8); ctx.fillStyle = '#ffd34a'; ctx.fillRect(-0.6, 1.4, 2, 2.2); // belt
    ctx.fillStyle = F('#aeb8c4'); ctx.beginPath(); ctx.ellipse(3.6, -4.6, 3.4, 2.2, 0.3, 0, Math.PI * 2); ctx.fill(); // pauldron
    // swinging ponytail with a pink ribbon
    ctx.fillStyle = F('#e07a3a');
    ctx.beginPath(); ctx.moveTo(-4, -15); ctx.quadraticCurveTo(-13, -14 + wv, -12, -4 + wv * 1.5); ctx.quadraticCurveTo(-8, -8, -3, -10.5); ctx.closePath(); ctx.fill();
    // big round head
    ctx.fillStyle = F('#f6d2b0'); ctx.beginPath(); ctx.arc(0.5, -11, 6.3, 0, Math.PI * 2); ctx.fill();
    // bangs
    ctx.fillStyle = F('#e07a3a');
    ctx.beginPath(); ctx.arc(0.5, -12.3, 6.5, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-2, -16); ctx.lineTo(5, -16.5); ctx.lineTo(6.8, -11.5); ctx.lineTo(4, -13.6); ctx.lineTo(2.2, -11.6); ctx.lineTo(0.4, -14); ctx.lineTo(-3, -12); ctx.closePath(); ctx.fill();
    // hood band with little fox ears
    ctx.strokeStyle = F('#17675a'); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0.5, -11.5, 6.9, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.fillStyle = F('#17675a');
    ctx.beginPath(); ctx.moveTo(-4.6, -16); ctx.lineTo(-6, -22); ctx.lineTo(-0.8, -18); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2.4, -18.2); ctx.lineTo(6, -23); ctx.lineTo(6.6, -15.6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ff9ab0';
    ctx.beginPath(); ctx.moveTo(-4.2, -16.6); ctx.lineTo(-5.2, -20); ctx.lineTo(-2, -17.8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(3.4, -18); ctx.lineTo(5.5, -21); ctx.lineTo(5.8, -16.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ff6a9a'; ctx.beginPath(); ctx.arc(-4.6, -14.6, 1.5, 0, Math.PI * 2); ctx.fill(); // ribbon
    if (!flash) {
      ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.6, -10.8, 1.6, 2); ctx.fillRect(2.2, -11.6, 2.6, .7); // eye and lash
      ctx.fillStyle = 'rgba(255,120,140,.55)'; ctx.beginPath(); ctx.ellipse(-1.4, -8.2, 1.3, .7, 0, 0, Math.PI * 2); ctx.ellipse(5, -8.2, 1.2, .7, 0, 0, Math.PI * 2); ctx.fill(); // blush
    }
  }
  function drawBoomerang(b) { // the golden sword spinning through the air, with a shining trail
    ctx.save(); ctx.translate(b.x, b.y);
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(255,220,110,.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 13, b.spin, b.spin + 2.4); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    ctx.rotate(b.spin); ctx.scale(1.3, 1.3);
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(-11, -1, 4, 2); ctx.fillStyle = '#d4a020'; ctx.fillRect(-7, -3.5, 2, 7);
    ctx.fillStyle = '#fff2b0'; ctx.fillRect(-5, -1.2, 14, 2.4); ctx.beginPath(); ctx.moveTo(9, -1.2); ctx.lineTo(12, 0); ctx.lineTo(9, 1.2); ctx.fill();
    ctx.restore();
  }
  function drawRoyalFx(h) {
    ctx.save();
    if (h.state === 'bashWind' || h.state === 'bash') { // the big royal shield held out in front, glowing while he is untouchable
      const k = h.state === 'bash' ? 1 : Math.min(1, h.st / 0.35);
      ctx.translate(h.x + h.face * 20, h.y - 14); ctx.scale(h.face * 1.5, 1.5);
      ctx.shadowColor = 'rgba(160,200,255,.9)'; ctx.shadowBlur = 12 * k;
      ctx.fillStyle = '#2a4aa8'; ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-6, -11); ctx.lineTo(6, -11); ctx.lineTo(6, 3); ctx.quadraticCurveTo(0, 12, 0, 12); ctx.quadraticCurveTo(-6, 6, -6, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.fillStyle = '#ffd34a'; ctx.fillRect(-1, -8, 2, 15); ctx.fillRect(-4.5, -3, 9, 2);
      ctx.restore(); ctx.save();
      if (h.state === 'bash') { // speed lines
        ctx.strokeStyle = 'rgba(200,220,255,.7)'; ctx.lineWidth = 2;
        for (let j = 0; j < 4; j++) { const oy = (j - 1.5) * 9; ctx.beginPath(); ctx.moveTo(h.x - h.face * (16 + j * 5), h.y - 12 + oy); ctx.lineTo(h.x - h.face * (40 + j * 8), h.y - 12 + oy); ctx.stroke(); }
      }
    }
    if (h.state === 'tornado') { // a whirlwind of steel inside a funnel of dust
      ctx.save(); ctx.translate(h.x, h.y + 6);
      const grow = Math.min(1, h.st / 0.3) * Math.min(1, (2.6 - h.st) / 0.3 + .2);
      for (let j = 0; j < 7; j++) { // the funnel: wider rings the higher they go
        const yy = -j * 9 * grow, rx = (18 + j * 7) * grow, a0 = h.t * (14 - j) + j;
        ctx.strokeStyle = `rgba(215,205,185,${.5 - j * .05})`; ctx.lineWidth = 5 - j * .5;
        ctx.beginPath(); ctx.ellipse(Math.sin(h.t * 6 + j) * 3, yy, rx, rx * .3, 0, a0, a0 + 3.6); ctx.stroke();
      }
      for (let j = 0; j < 10; j++) { // debris whirling around
        const a = h.t * 9 + j * .63, yy = -((h.t * 40 + j * 7) % 60) * grow, rx = (18 + (-yy) * .8) * grow;
        ctx.fillStyle = 'rgba(150,135,110,.8)'; ctx.fillRect(Math.cos(a) * rx - 1.5, yy + Math.sin(a) * rx * .3 - 1.5, 3, 3);
      }
      ctx.restore();
      ctx.translate(h.x, h.y - 6);
      for (let j = 0; j < 3; j++) {
        const a0 = h.t * 18 + j * Math.PI * 2 / 3;
        ctx.strokeStyle = `rgba(230,236,245,${.75 - j * .1})`; ctx.lineWidth = 4 - j;
        ctx.beginPath(); ctx.ellipse(0, 0, 36 - j * 7, 15 - j * 3, 0, a0, a0 + 2.2); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(170,180,200,.35)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(0, 6, 34, 13, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#e8eef4'; // the blade's tip sweeping round
      const ta = h.t * 18; ctx.beginPath(); ctx.arc(Math.cos(ta) * 36, Math.sin(ta) * 15, 3, 0, Math.PI * 2); ctx.fill();
    }
    if (h.kingT > 0 || h.state === 'kingWind') { // golden aura
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(h.x, h.y - 14, 4, h.x, h.y - 14, 34);
      g.addColorStop(0, `rgba(255,220,110,${.35 + Math.sin(h.t * 12) * .1})`); g.addColorStop(1, 'rgba(255,200,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 14, 34, 0, Math.PI * 2); ctx.fill();
    }
    if (h.state === 'frenzy') { // burning red aura of his last stand
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(h.x, h.y - 12, 4, h.x, h.y - 12, 40);
      g.addColorStop(0, `rgba(255,70,50,${.4 + Math.sin(h.t * 16) * .15})`); g.addColorStop(1, 'rgba(255,40,30,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 12, 40, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function drawHero(h) {
    if (h.stHide) return;
    const royal = h.type === 'royal' || h.type === 'royalGuard', sage = h.type === 'sage', trident = h.type === 'trident', golden = h.type === 'golden', flecha = h.type === 'flecha', archer = h.type === 'archer' || flecha, healer = h.type === 'healer', evil = !!h.evil, boss = h.type === 'boss', mage = h.type === 'mage' || h.type === 'apprentice' || h.type === 'sage', squire = h.type === 'squire';
    if (squire && h.tauntT > 0 && h.state !== 'dead') { // taunt: golden ring and lines to the minions it pulls
      ctx.strokeStyle = `rgba(255,215,80,${.4 + Math.sin(h.t * 14) * .2})`; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      for (const m of minions) if (m.state !== 'dead' && m.kind !== 'heal' && Math.hypot(m.x - h.x, m.y - h.y) < 220) { ctx.beginPath(); ctx.moveTo(h.x, h.y - 6); ctx.lineTo(m.x, m.y - 6); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 18 + Math.sin(h.t * 10) * 2, 7, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (h.buff > 0 && h.state !== 'dead') { // damage boost aura
      ctx.strokeStyle = `rgba(255,160,50,${.5 + Math.sin(h.t * 12) * .25})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 13, 5, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (boss && h.state === 'dashWind') { // dash warning line
      ctx.strokeStyle = `rgba(90,170,255,${.35 + Math.sin(h.t * 30) * .2})`; ctx.lineWidth = 8; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + h.dashX * h.dashLen * 540, h.y + h.dashY * h.dashLen * 540); ctx.stroke(); ctx.setLineDash([]);
    }
    if (golden && h.state !== 'dead' && (h.state === 'gheal' || h.state === 'gboost' || h.boostDmg > 0 || h.fastT > 0)) {
      const col = h.state === 'gheal' ? '255,225,120' : h.boostDmg > 0 ? '255,120,60' : h.fastT > 0 ? '140,190,255' : '255,215,90';
      const g = ctx.createRadialGradient(h.x, h.y - 10, 3, h.x, h.y - 10, 30);
      g.addColorStop(0, `rgba(${col},${.35 + Math.sin(h.t * 10) * .1})`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 10, 30, 0, Math.PI * 2); ctx.fill();
    }
    if (sage && h.state !== 'dead' && h.golem && h.golem.state !== 'dead' && !(h.descend > 0)) { // protected by the golem
      ctx.strokeStyle = `rgba(200,140,255,${.5 + Math.sin(h.t * 8) * .2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(h.x, h.y - 22, 26, 36, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(h.x, h.y - 10); ctx.lineTo(h.golem.x, h.golem.y - 14); ctx.stroke(); ctx.setLineDash([]);
    }
    if (sage && h.state !== 'dead') {
      if (h.descend > 0) { // column of light while he floats down
        const g = ctx.createLinearGradient(h.x, h.y - 300, h.x, h.y);
        g.addColorStop(0, 'rgba(255,230,160,0)'); g.addColorStop(1, 'rgba(255,230,160,.35)');
        ctx.fillStyle = g; ctx.fillRect(h.x - 26, h.y - 300, 52, 300);
        ctx.strokeStyle = 'rgba(255,225,150,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 30 - h.descend * 6, 10 - h.descend * 2, 0, 0, Math.PI * 2); ctx.stroke();
      }
      for (let i = 0; i < h.orbs; i++) { // energy spheres circling him
        const a = h.t * 2 + i / 4 * Math.PI * 2, ox = h.x + Math.cos(a) * 24, oy = h.y - 30 - (h.descend || 0) * 90 + Math.sin(a) * 10;
        const g = ctx.createRadialGradient(ox, oy, 1, ox, oy, 8);
        g.addColorStop(0, '#fff'); g.addColorStop(.4, '#ffd27a'); g.addColorStop(1, 'rgba(255,180,60,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, 8, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (trident && h.state === 'surfWind') { // where the wave will carry him
      ctx.strokeStyle = `rgba(120,200,255,${.4 + Math.sin(h.t * 30) * .2})`; ctx.lineWidth = 7; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(h.x, h.y + 6); ctx.lineTo(h.x + h.sx * h.sLen * 380, h.y + 6 + h.sy * h.sLen * 380); ctx.stroke(); ctx.setLineDash([]);
    }
    if (golden && h.state === 'thrustWind') {
      ctx.strokeStyle = `rgba(255,80,60,${.35 + Math.sin(h.t * 30) * .2})`; ctx.lineWidth = 5; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x + h.tdx * 110, h.y + h.tdy * 110); ctx.stroke(); ctx.setLineDash([]);
    }
    if (h.immortal > 0) { // immortal: golden shield
      ctx.strokeStyle = `rgba(255,230,120,${.6 + Math.sin(h.t * 20) * .3})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(h.x, h.y - 12, 22, 30, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,230,120,.12)'; ctx.fill();
    }
    if (boss && (h.enraged || h.state === 'enrage')) { // furious red aura
      const g = ctx.createRadialGradient(h.x, h.y - 10, 4, h.x, h.y - 10, 40);
      g.addColorStop(0, `rgba(255,50,40,${.35 + Math.sin(h.t * 10) * .1})`); g.addColorStop(1, 'rgba(255,50,40,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 10, 40, 0, Math.PI * 2); ctx.fill();
    }
    const hc = evil ? '255,60,80' : '120,255,150';
    if (healer && h.state === 'heal' && h.healTarget) { // healing beam
      const t = h.healTarget, ox = h.x + h.face * 9, oy = h.y - 17;
      ctx.strokeStyle = `rgba(${hc},${.45 + Math.sin(h.t * 20) * .2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(t.x, t.y - 6); ctx.stroke();
      ctx.strokeStyle = evil ? 'rgba(255,210,210,.8)' : 'rgba(220,255,230,.8)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(t.x, t.y - 6); ctx.stroke();
    }
    ctx.save();
    ctx.translate(h.x, h.y);
    if (h.state === 'dead') ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 12, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    if (h.rise > 0) { ctx.beginPath(); ctx.rect(-20, -40, 40, 52); ctx.clip(); ctx.translate(0, h.rise / 0.6 * 24); }
    if (flecha && h.cloak && h.state !== 'dead') ctx.globalAlpha = 0.35 + Math.sin(h.t * 3) * 0.05;
    if (sage) ctx.translate(0, -10 + Math.sin(h.t * 3) * 2.5 - (h.descend || 0) * 90); // levitating
    if (h.boss) ctx.scale(1.5, 1.5);
    else if (h.mini) ctx.scale(1.25, 1.25);
    else if (h.type === 'royalGuard') ctx.scale(1.15, 1.15);
    else if (h.level > 1) { const sc = 1 + Math.min(0.25, 0.06 * (h.level - 1)); ctx.scale(sc, sc); }
    ctx.scale(h.face, 1);
    if (h.state === 'dead') { ctx.translate(0, 8); ctx.rotate(-Math.min(1, h.deadT * 3) * Math.PI / 2); ctx.translate(0, -8); }

    const moving = Math.hypot(h.vx, h.vy) > 8;
    const bob = moving ? Math.abs(Math.sin(h.t * 10)) * 1.5 : 0;
    const step = moving ? Math.sin(h.t * 10) * 2 : 0;
    ctx.translate(0, -bob);
    const flash = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0;

    if (flecha) drawFlechaLook(h, flash, step); else {
    if (royal) { // red cape behind him
      const wv = Math.sin(h.t * 5) * 1.5;
      ctx.fillStyle = flash ? '#fff' : h.lastStand ? '#8a1020' : '#b0202e';
      ctx.beginPath(); ctx.moveTo(-5, -7); ctx.lineTo(4, -7); ctx.lineTo(-2, 10); ctx.quadraticCurveTo(-9, 11 + wv, -11, 8 + wv); ctx.closePath(); ctx.fill();
    }
    // legs
    ctx.fillStyle = royal ? '#6e7884' : '#3b2b22';
    ctx.fillRect(-4 + step, 6, 3, 6); ctx.fillRect(1 - step, 6, 3, 6);
    // body (tunic)
    ctx.fillStyle = flash ? '#fff' : trident ? '#1f6a8a' : golden ? '#d4a020' : squire ? '#8a4a2a' : mage ? (h.type === 'apprentice' ? (h.robe || '#2f5fb0') : sage ? '#ece4cc' : '#4b2a7a') : royal ? '#9aa6b4' : boss ? '#2a56c8' : evil ? '#25212c' : healer ? '#ece6d6' : archer ? (flecha ? '#1f5f5a' : '#3d7a3a') : '#2f5fb3';
    ctx.beginPath(); ctx.roundRect(-6, -5, 12, 13, 3); ctx.fill();
    ctx.fillStyle = flash ? '#fff' : trident ? '#7fe0ff' : golden ? '#fff2b0' : squire ? '#c9a227' : mage ? '#ffd34a' : royal ? '#d4a020' : boss ? '#ffd34a' : evil ? '#b0203a' : healer ? '#3fae6a' : archer ? (flecha ? '#d4a020' : '#6b4a2a') : '#f0c040'; ctx.fillRect(-6, 3, 12, 2); // belt
    if (healer && !evil) { ctx.fillStyle = '#3fae6a'; ctx.fillRect(-1, -4, 2, 6); ctx.fillRect(-3, -2, 6, 2); } // green cross
    if (evil) { ctx.fillStyle = '#d02840'; ctx.beginPath(); ctx.moveTo(0, -3.5); ctx.lineTo(2.2, 0); ctx.lineTo(0, 1.5); ctx.lineTo(-2.2, 0); ctx.closePath(); ctx.fill(); } // red gem
    if (trident) { ctx.fillStyle = 'rgba(127,224,255,.35)'; for (let k = 0; k < 3; k++) ctx.fillRect(-5 + k * 3.5, -3, 2, 9); } // scales
    if (healer || mage || trident) { /* no shield */ } else if (archer) { // quiver on the back
      ctx.fillStyle = '#6b4a2a'; ctx.fillRect(-9, -7, 4, 11);
      ctx.fillStyle = '#e8e2d0'; ctx.fillRect(-9, -9, 1.5, 3); ctx.fillRect(-6.5, -10, 1.5, 4);
    } else {
    // shield (back arm)
    if (!(royal && (h.state === 'bashWind' || h.state === 'bash'))) {
    ctx.fillStyle = flash ? '#fff' : royal ? '#2a4aa8' : '#9aa3ad';
    ctx.beginPath(); ctx.moveTo(-9, -3); ctx.lineTo(-3, -3); ctx.lineTo(-3, 4); ctx.lineTo(-6, 8); ctx.lineTo(-9, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = royal ? '#ffd34a' : '#c0392b'; ctx.fillRect(-7, -1, 2, 6); ctx.fillRect(-8, 1, 4, 2);
    }
    }
    // head
    ctx.fillStyle = flash ? '#fff' : evil ? '#4a3f52' : '#f2c8a0';
    ctx.beginPath(); ctx.arc(0, -10, 5, 0, Math.PI * 2); ctx.fill();
    if (trident) { // wild sea-green hair and a coral crown
      ctx.fillStyle = flash ? '#fff' : '#2a8a7a';
      ctx.beginPath(); ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-11, -2, -8, 6 + Math.sin(h.t * 4)); ctx.lineTo(-4, -2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -12, 5.6, Math.PI * .95, Math.PI * 2.05); ctx.fill();
      ctx.fillStyle = '#ff7a6a'; for (const cx of [-3, 0, 3]) { ctx.beginPath(); ctx.moveTo(cx - 1.2, -16); ctx.lineTo(cx, -20 - (cx === 0 ? 2 : 0)); ctx.lineTo(cx + 1.2, -16); ctx.closePath(); ctx.fill(); }
    } else if (mage) { // tall wizard hat with stars and a white beard
      if (h.type !== 'apprentice') { ctx.fillStyle = '#f4f0e6'; ctx.beginPath(); ctx.moveTo(-1, -7); ctx.lineTo(6, -7); ctx.lineTo(sage ? 2 : 3, sage ? 5 : -1); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = flash ? '#fff' : h.type === 'apprentice' ? (h.robe || '#2a4a90') : sage ? '#f4efe2' : '#4b2a7a';
      ctx.beginPath(); ctx.ellipse(0, -13, 8, 2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-5, -13); ctx.lineTo(5, -13); ctx.lineTo(-4, -26); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.fillRect(-1, -18, 1.6, 1.6); ctx.fillRect(1, -15.5, 1.3, 1.3);
    } else if (evil) { // black pointed hood with little horns, face in shadow
      ctx.fillStyle = flash ? '#fff' : '#17141c';
      ctx.beginPath(); ctx.arc(0, -11, 6.4, Math.PI * .9, Math.PI * 2.1); ctx.fill();
      ctx.fillRect(-6.4, -11, 3.2, 8);
      ctx.beginPath(); ctx.moveTo(-5, -15); ctx.lineTo(-9, -21); ctx.lineTo(-2, -16.5); ctx.closePath(); ctx.fill();
      if (h.evo) { ctx.fillStyle = '#b0203a'; ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(4, -21); ctx.lineTo(5, -15); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = '#b0203a'; ctx.fillRect(-6.2, -13.5, 12.4, 1.2);
    } else if (healer) { // soft white hood
      ctx.fillStyle = flash ? '#fff' : '#f4efe2';
      ctx.beginPath(); ctx.arc(0, -11, 6.2, Math.PI * .95, Math.PI * 2.05); ctx.fill();
      ctx.fillRect(-6.2, -11, 3, 7);
      ctx.fillStyle = '#3fae6a'; ctx.fillRect(-6, -13, 12, 1.4);
    } else if (archer) { // pointed hood
      if (flecha) { // long auburn hair flowing out of the hood
        ctx.fillStyle = flash ? '#fff' : '#c8652e';
        ctx.beginPath(); ctx.moveTo(-4, -12); ctx.quadraticCurveTo(-10, -4, -9, 6 + Math.sin(h.t * 4)); ctx.quadraticCurveTo(-6, 3, -4, 7); ctx.quadraticCurveTo(-3, -2, -1, -8); ctx.closePath(); ctx.fill();
        ctx.fillRect(3, -9, 2.2, 6);
      }
      ctx.fillStyle = flash ? '#fff' : flecha ? '#143f3b' : '#2f6a2e';
      ctx.beginPath(); ctx.moveTo(-6, -9); ctx.quadraticCurveTo(-5, -17, 0, -16); ctx.lineTo(-8, -20); ctx.quadraticCurveTo(-7, -14, -6, -9); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -11, 5.6, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    } else {
    // helmet
    ctx.fillStyle = flash ? '#fff' : royal ? '#c8d0d8' : boss ? '#cfe0ff' : golden ? '#ffd34a' : squire ? '#8e949c' : '#b8c0c8';
    ctx.beginPath(); ctx.arc(0, -11, 5.5, Math.PI, 0); ctx.fill();
    if (boss) { ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.moveTo(-4, -15); ctx.lineTo(-3, -19); ctx.lineTo(-1, -16); ctx.lineTo(1, -20); ctx.lineTo(3, -16); ctx.lineTo(4, -19); ctx.lineTo(5, -15); ctx.closePath(); ctx.fill(); }
    ctx.fillRect(-5.5, -11, 11, 2);
    if (squire) { ctx.fillStyle = '#6e747c'; ctx.fillRect(2.5, -11, 1.6, 5); } // nose guard
    else {
    ctx.fillStyle = golden ? { thrust: '#e8364f', heal: '#5fd06a', boost: '#a06aff', bsword: '#e8364f', bshield: '#3f86e8' }[h.gv] || '#fff' : royal ? '#d8344f' : boss ? '#7fd0ff' : '#e8364f'; // plume
    ctx.beginPath(); ctx.ellipse(-2, -18, 4, 2, -.5, 0, Math.PI * 2); ctx.fill();
    }
    }
    // eye
    if (evil || (boss && h.enraged)) { ctx.fillStyle = '#ff3b55'; ctx.fillRect(1.5, -10.5, 1.8, 1.4); ctx.fillRect(4.2, -10.5, 1.5, 1.4); }
    else if (royal) { ctx.fillStyle = flash ? '#fff' : '#aab4c0'; ctx.fillRect(-1, -10.5, 6.4, 5); ctx.fillStyle = h.lastStand ? '#ff3b3b' : '#1b1e24'; ctx.fillRect(0, -9.4, 5.4, 1.3); ctx.fillRect(2, -8, 1, 2.2); } // closed visor
    else { ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2, -10, 1.6, 2); }
    }

    if (trident) { // the trident
      let ang = -0.2;
      if (h.state === 'windup') ang = -1.2; else if (h.state === 'recover') ang = 0.3;
      if (h.state === 'tide') ang = -1.57;
      if (h.state === 'surf' || h.state === 'surfWind') ang = 0;
      if (h.state === 'stab') ang = h.stabA || 0;
      const jab = h.state === 'stab' ? Math.max(0, Math.sin(((h.st - 0.16 + 0.22) % 0.22) / 0.22 * Math.PI)) * 9 : 0;
      ctx.save(); ctx.translate(4, -2); ctx.rotate(ang); ctx.translate(jab, 0);
      ctx.fillStyle = '#c9a227'; ctx.fillRect(-6, -1, 30, 2);
      ctx.fillStyle = '#e0e8f0'; ctx.fillRect(24, -6, 2, 12); ctx.fillRect(24, -1, 8, 2);
      ctx.beginPath(); ctx.moveTo(26, -6); ctx.lineTo(31, -5); ctx.lineTo(26, -4); ctx.fill();
      ctx.beginPath(); ctx.moveTo(26, 4); ctx.lineTo(31, 5); ctx.lineTo(26, 6); ctx.fill();
      ctx.beginPath(); ctx.moveTo(32, -1.5); ctx.lineTo(36, 0); ctx.lineTo(32, 1.5); ctx.fill();
      if (h.state === 'tide') { ctx.fillStyle = `rgba(150,230,255,${.4 + Math.sin(h.t * 12) * .2})`; ctx.beginPath(); ctx.arc(30, 0, 9, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = flash ? '#fff' : '#f2c8a0'; ctx.fillRect(-1, -1.5, 3, 3);
      ctx.restore();
      if (h.state === 'surf') { ctx.fillStyle = 'rgba(120,200,255,.7)'; ctx.beginPath(); ctx.ellipse(-2, 12, 16, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(230,250,255,.8)'; ctx.fillRect(-14, 9, 6, 2); }
      ctx.restore();
    } else if (healer || mage) { // staff with a glowing orb
      ctx.fillStyle = evil ? '#2e2630' : '#7a5a34'; ctx.fillRect(7, -14, 2, 26);
      const glow = h.state === 'heal' ? 4 + Math.sin(h.t * 14) : 2.6;
      ctx.fillStyle = mage ? 'rgba(140,190,255,.4)' : `rgba(${hc},.35)`; ctx.beginPath(); ctx.arc(8, -16, glow + (mage && h.state !== 'walk' && h.state !== 'recover' ? 5 : 3), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = sage ? '#ffe08a' : mage ? '#cfe6ff' : evil ? '#ff4a62' : '#8affb0'; ctx.beginPath(); ctx.arc(8, -16, glow, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = flash ? '#fff' : evil ? '#4a3f52' : '#f2c8a0'; ctx.fillRect(6, -2, 3, 3);
      ctx.restore();
    } else if (archer) {
      const pull = ['aim', 'super', 'rain'].includes(h.state) ? Math.min(1, h.st / (h.state === 'aim' ? 0.35 : 0.5)) : 0;
      ctx.save();
      ctx.translate(6, -1);
      ctx.strokeStyle = flecha ? '#e0b030' : '#8a5a2a'; ctx.lineWidth = 2;
      if (flecha && h.state === 'super') { ctx.fillStyle = `rgba(120,255,190,${.35 + Math.sin(h.t * 25) * .2})`; ctx.beginPath(); ctx.arc(4, 0, 12, 0, Math.PI * 2); ctx.fill(); }
      if (flecha && h.state === 'rain') ctx.rotate(-0.9);
      ctx.beginPath(); ctx.arc(-2, 0, 9, -1.2, 1.2); ctx.stroke();
      const sx = -2 + 9 * Math.cos(1.2), sy = 9 * Math.sin(1.2);
      ctx.strokeStyle = '#ddd'; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(sx, -sy); ctx.lineTo(sx - 6 * pull, 0); ctx.lineTo(sx, sy); ctx.stroke();
      if (pull > 0) {
        ctx.fillStyle = '#8a5a2a'; ctx.fillRect(sx - 6 * pull, -0.6, 15, 1.2);
        ctx.fillStyle = '#d0d6dc'; ctx.beginPath(); ctx.moveTo(sx - 6 * pull + 15, -2); ctx.lineTo(sx - 6 * pull + 19, 0); ctx.lineTo(sx - 6 * pull + 15, 2); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = flash ? '#fff' : '#f2c8a0'; ctx.fillRect(5, -1.5, 3, 3);
      ctx.restore();
      ctx.restore();
    } else {
    // sword arm: angle depends on attack phase
    let ang = 0.3;
    if (boss) {
      if (h.state === 'lethalWind') ang = -2.2 * Math.min(1, h.st / 0.4);
      else if (h.state === 'lethal') ang = -2.2 + 3.6 * Math.min(1, h.st / 0.12);
      else if (h.state === 'enrage' || h.state === 'summon') ang = -1.57 - 0.3;
      else if (h.state === 'dashWind' || h.state === 'dash') ang = 0;
    }
    if (golden && (h.state === 'thrustWind' || h.state === 'thrust')) ang = h.state === 'thrust' ? 0 : 0.2;
    else if (golden && (h.state === 'gheal' || h.state === 'gboost')) ang = -1.9;
    else if (boss && ['lethalWind', 'lethal', 'enrage', 'summon', 'dashWind', 'dash'].includes(h.state)) {}
    else if (h.state === 'windup') ang = -1.9 * Math.min(1, h.st / 0.25);
    else if (h.state === 'swing') ang = -1.9 + 3.2 * Math.min(1, h.st / 0.12);
    else if (h.state === 'recover') ang = 1.3 - 1.0 * Math.min(1, h.st / 0.5);
    else if (moving) ang = 0.3 + Math.sin(h.t * 10) * .15;
    ctx.save();
    ctx.translate(4, 0);
    ctx.rotate(ang);
    ctx.fillStyle = flash ? '#fff' : '#f2c8a0'; ctx.fillRect(-1.5, -1.5, 4, 3); // hand
    if (h.noSword) ctx.globalAlpha = 0; // the sword is gone
    ctx.fillStyle = '#6b4a2a'; ctx.fillRect(2, -1, 4, 2);                    // grip
    ctx.fillStyle = '#d4a020'; ctx.fillRect(5, -3.5, 2, 7);                  // guard
    if (royal && (h.kingT > 0 || h.state === 'kingWind')) { ctx.fillStyle = `rgba(255,215,90,${.55 + Math.sin(h.t * 20) * .2})`; ctx.beginPath(); ctx.roundRect(5, -4.5, 22, 9, 4.5); ctx.fill(); }
    if (boss && (h.state === 'lethalWind' || h.state === 'lethal' || h.state === 'enrage')) {
      ctx.fillStyle = h.state === 'enrage' ? 'rgba(255,80,60,.5)' : 'rgba(190,120,255,.55)';
      ctx.beginPath(); ctx.roundRect(5, -4, 22, 8, 4); ctx.fill();
    }
    if (golden && h.state === 'thrust') ctx.translate(8, 0);
    if (!(golden && (h.boom || h.state === 'boomWind' && h.st > .3))) {
    ctx.fillStyle = golden || (royal && h.kingT > 0) ? '#fff2b0' : '#e8eef4'; ctx.fillRect(7, -1.2, 14, 2.4);               // blade
    ctx.beginPath(); ctx.moveTo(21, -1.2); ctx.lineTo(24, 0); ctx.lineTo(21, 1.2); ctx.fill();
    ctx.fillStyle = '#9aa6b2'; ctx.fillRect(7, 0, 14, 1.2);
    }
    ctx.restore();
    // swing trail
    if (h.state === 'swing') {
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(4, 0, 22, -1.6, 1.2); ctx.stroke();
    }
    if (squire) { // big tower shield in front
      const up = h.state === 'taunt' ? -4 * Math.min(1, h.st / 0.2) : 0;
      ctx.fillStyle = flash ? '#fff' : '#6b4a2a'; ctx.strokeStyle = '#9aa3ad'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(4, -9 + up, 9, 19, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c9a227'; ctx.fillRect(7.6, -6 + up, 1.8, 12); ctx.fillRect(5.5, -1 + up, 6, 1.8);
      if (h.tauntT > 0 || h.state === 'taunt') { ctx.strokeStyle = `rgba(255,220,90,${.6 + Math.sin(h.t * 16) * .3})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(3, -10 + up, 11, 21, 3); ctx.stroke(); }
    }
    ctx.restore();
    }

    if (flecha && h.cloak && h.state !== 'dead') { // see-through in her cloak, only her eyes glow
      for (const ex of [3, 6.5]) {
        const x = h.x + h.face * ex * 1.5, y = h.y - 15.5;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
        g.addColorStop(0, 'rgba(160,255,215,.95)'); g.addColorStop(1, 'rgba(120,255,190,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#eafff6'; ctx.fillRect(x - 1, y - 1, 2, 2);
      }
    }
    if (h.frozen > 0) { // ice block
      ctx.fillStyle = 'rgba(160,220,255,.45)'; ctx.strokeStyle = 'rgba(230,248,255,.9)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(h.x - 10, h.y - 22, 20, 34, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(h.x - 7, h.y - 19, 2, 10);
    }
    if (h.icon) return;
    if (trident && ['sharkForm', 'sharkDash', 'sharkBite'].includes(h.state)) drawGhostShark(h);
    if (royal && h.state !== 'dead') drawRoyalFx(h);
    if (golden && h.boom && h.state !== 'dead') drawBoomerang(h.boom);
    if (golden && h.br) brDrawFx(h);
    if (boss && h.state === 'lethalWind') {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const k = Math.min(1, h.st / 0.85), cx = h.x + h.face * 20, cy = h.y - 12;
      for (let i = 0; i < 14; i++) { const p = (h.t * 1.8 + i / 14) % 1, ang = i * 2.39 + h.t * 2, rr = 46 * (1 - p);
        ctx.fillStyle = `rgba(200,140,255,${.9 * p * k})`; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * .7, 1.2 + p * 1.6, 0, Math.PI * 2); ctx.fill(); }
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 10 + k * 12);
      g.addColorStop(0, `rgba(255,240,255,${.8 * k})`); g.addColorStop(1, 'rgba(160,80,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 10 + k * 12, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if ((boss || mage || flecha || trident || (golden && h.state === 'boomWind')) && h.state !== 'dead' && ['boomWind', 'sharkForm', 'windup', 'lethalWind', 'dashWind', 'summon', 'cast', 'zap', 'buff', 'super', 'rain', 'orb', 'shark', 'surfWind', 'tide'].includes(h.state)) {
      ctx.fillStyle = h.state === 'lethalWind' ? '#d9a0ff' : '#ffdf4a'; ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('!', h.x, h.y - (boss || flecha || trident ? 46 : 50));
    }
    if (evil) { if (h.state !== 'dead' && h.rise <= 0) minionBars(h); }
    // health bar
    else if (h.state !== 'dead' && !h.boss) {
      const w = h.mini ? 32 : 26, k = Math.max(0, h.hp / h.maxHp), by = h.y - (h.mini ? 44 : 30); if (golden) ctx.fillStyle = '#ffd34a';
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 5);
      ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * k, 3);
      if (h.state === 'windup' || h.state === 'aim') { // warning before the hit
        ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
        ctx.fillText('!', h.x, h.y - 33);
      }
      if (golden) {
        ctx.fillStyle = '#ffd34a'; ctx.font = 'bold 7px system-ui'; ctx.textAlign = 'center';
        ctx.fillText({ thrust: 'Estoque', heal: 'Vigilia', boost: 'Fortuna', bsword: 'Valdo', bshield: 'Doro' }[h.gv] || '', h.x, h.y - 47);
        if (['thrustWind', 'gheal', 'gboost'].includes(h.state)) { ctx.font = 'bold 13px system-ui'; ctx.fillText('!', h.x, h.y - 55); }
      }
      if (h.state === 'taunt' || h.tauntT > 0) {
        ctx.fillStyle = '#ffd34a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center';
        ctx.fillText('🛡', h.x, h.y - 34);
      }
      if (h.state === 'heal') {
        ctx.fillStyle = '#8affb0'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'center';
        ctx.fillText('+', h.x, h.y - 33);
      }
    }
  }

  function drawDragon(dd) {
    const d = dd || dragon;
    const moving = Math.hypot(d.vx, d.vy) > 10;
    const bob = moving ? Math.abs(Math.sin(d.t * 9)) * 2.5 : Math.sin(d.t * 2.5) * 1;
    const breath = Math.sin(d.t * 2.5) * .6;
    const firing = d.firing;

    ctx.save();
    ctx.translate(d.x, d.y);
    if (d.capK !== undefined) { ctx.rotate(d.capA || 0); ctx.scale(d.capK, d.capK); } // (being captured: you shrink and spin into the portal)
    if (d === dragon && dsSmall()) ctx.scale(.8, .8);
    if (d.inv > 0 && Math.floor(d.inv * 20) % 2 === 0) ctx.globalAlpha = .45;

    // glowing ring under your feet, so you never lose the dragon in a crowd
    const ring = .55 + Math.sin(d.t * 4) * .2;
    ctx.fillStyle = d.foe ? 'rgba(255,80,60,.16)' : 'rgba(90,255,140,.16)'; ctx.strokeStyle = d.foe ? `rgba(255,90,70,${ring})` : `rgba(110,255,150,${ring})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 13, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(0, 13, 14, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, -(d.flyH || 0) - ((mode === 'cenit' || cmoOn()) && d === dragon ? d.air || 0 : 0));  // in the air (Cenit: the whole fight is in the sky)

    ctx.scale(d.face, 1);
    if (d.dead) { ctx.translate(0, 10); ctx.rotate(-Math.PI / 2 * .9); ctx.translate(0, -10); }
    ctx.translate(0, -bob);

    const green = '#4fbf5a', dark = '#2f8a3f', belly = '#f5d48a', bellyLine = '#d9ad5a';
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    // tail
    const tw = Math.sin(d.t * 5) * 3;
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-8, 4); ctx.quadraticCurveTo(-18, 6 + tw * .3, -21, 0 + tw);
    ctx.lineTo(-17, 2 + tw * .6); ctx.quadraticCurveTo(-13, 9, -6, 9); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8573c'; // tail tip
    ctx.beginPath(); ctx.moveTo(-21, tw); ctx.lineTo(-26, -3 + tw); ctx.lineTo(-23, 3 + tw); ctx.closePath(); ctx.fill();

    // back wing (flapping)
    const flap = Math.sin(d.t * (moving ? 14 : 4)) * (moving ? 5 : 2);
    function wing(ox, oy, s, col) {
      ctx.fillStyle = col; ctx.strokeStyle = dark; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox - 6 * s, oy - 9 * s - flap);
      ctx.lineTo(ox - 2 * s, oy - 6 * s - flap * .6);
      ctx.lineTo(ox - 9 * s, oy - 5 * s - flap * .5);
      ctx.lineTo(ox - 3 * s, oy - 2 * s);
      ctx.lineTo(ox - 7 * s, oy + 1 * s - flap * .2);
      ctx.lineTo(ox - 1, oy + 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    wing(-1, -3, 1.1, '#3ea34c');

    // legs (stubby)
    const step = moving ? Math.sin(d.t * 9) * 2 : 0;
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(-5 + step, 11, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5 - step, 11, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(-8 + step, 12, 1.5, 1.5); ctx.fillRect(-5.5 + step, 12.5, 1.5, 1.5);
    ctx.fillRect(2 - step, 12, 1.5, 1.5); ctx.fillRect(4.5 - step, 12.5, 1.5, 1.5);

    // big round body (the panza)
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, 2, 12 + breath, 11 + breath * .5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // belly
    ctx.fillStyle = belly;
    ctx.beginPath(); ctx.ellipse(3, 4, 8 + breath, 7.5 + breath * .5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = bellyLine; ctx.lineWidth = 1;
    for (let i = -1; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-3, 2 + i * 3); ctx.quadraticCurveTo(3, 3.5 + i * 3, 9, 2 + i * 3); ctx.stroke(); }
    // little belly button
    ctx.fillStyle = bellyLine; ctx.beginPath(); ctx.arc(4, 6, .9, 0, Math.PI * 2); ctx.fill();

    // back spikes
    ctx.fillStyle = '#e8573c';
    for (let i = 0; i < 3; i++) {
      const sx = -9 + i * 4, sy = -6 - i * 1.6;
      ctx.beginPath(); ctx.moveTo(sx - 2, sy + 2); ctx.lineTo(sx - 1, sy - 3); ctx.lineTo(sx + 2, sy + 1); ctx.closePath(); ctx.fill();
    }

    // front arm
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(8, 3, 3, 2.3, .5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if ((dsDisg() || skSuit()) && d === dragon) dsDisguiseBody(d); // in town: the suit goes under the head
    // head
    const hx = 9, hy = -8;
    if (d === dragon && skins.active === 'unicorn' && !arena && !dsDisg()) skDrawHorn(d, hx, hy); // the unicorn skin: a horn that grows from behind the head, so it looks like it was always yours
    ctx.fillStyle = green; ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(hx, hy, 8.5, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // snout
    ctx.beginPath(); ctx.ellipse(hx + 7, hy + 2, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(hx + 2, hy + 1, 4.5, 5.5, 0, 0, Math.PI * 2); ctx.fill(); // hide seam
    // nostril
    ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(hx + 10, hy + 0.5, .9, 0, Math.PI * 2); ctx.fill();
    // mouth
    if (firing) {
      ctx.fillStyle = '#7a1d1d';
      ctx.beginPath(); ctx.ellipse(hx + 9, hy + 4.5, 3.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffcf4a';
      ctx.beginPath(); ctx.ellipse(hx + 10, hy + 4.5, 2, 1.4, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = dark; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(hx + 6, hy + 4); ctx.quadraticCurveTo(hx + 9, hy + 5.5, hx + 11.5, hy + 3.5); ctx.stroke();
    }
    // horns
    ctx.fillStyle = '#f1e6c8'; ctx.strokeStyle = '#b9a77a'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(hx - 5, hy - 5); ctx.quadraticCurveTo(hx - 9, hy - 10, hx - 8, hy - 13); ctx.quadraticCurveTo(hx - 4, hy - 9, hx - 2, hy - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx, hy - 7); ctx.quadraticCurveTo(hx - 1, hy - 12, hx + 1, hy - 14); ctx.quadraticCurveTo(hx + 3, hy - 10, hx + 3, hy - 7); ctx.closePath(); ctx.fill(); ctx.stroke();
    // eye (big & cute), blinks
    const blink = (d.t % 4) > 3.85 || d.dead;
    if (firing) {
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hx + 1, hy - 3); ctx.lineTo(hx + 4, hy - 1.5); ctx.lineTo(hx + 1, hy); ctx.stroke();
    } else if (blink) {
      ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(hx, hy - 1.5); ctx.lineTo(hx + 5, hy - 1.5); ctx.stroke();
    } else {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(hx + 2.5, hy - 2, 3.4, 3.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.ellipse(hx + 3.3 + d.dirY * 0, hy - 1.6 + d.dirY * .8, 2, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + 2.6, hy - 2.8, .9, 0, Math.PI * 2); ctx.fill();
    }
    // cheek blush
    ctx.fillStyle = 'rgba(255,120,120,.45)'; ctx.beginPath(); ctx.ellipse(hx + 4, hy + 3, 2.2, 1.3, 0, 0, Math.PI * 2); ctx.fill();

    // front wing
    if ((dsDisg() || skSuit()) && d === dragon) dsDisguiseHat(d); else wing(-3, -2, 0.85, '#5fd06a'); // in town: the fedora on top (and the front wing stays folded under the coat)

    ctx.restore();
  }

  function flameColor(k, lv) {
    if (lv >= 2) { if (k < .2) return [235, 250, 255]; if (k < .45) return [140, 215, 255]; if (k < .7) return [70, 140, 255]; return [40, 70, 210]; } // hotter: white-blue
    if (k < .2) return [255, 250, 200];
    if (k < .45) return [255, 210, 70];
    if (k < .7) return [255, 120, 30];
    return [200, 50, 20];
  }

  function render(time) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = tmap() && tmap().bg ? tmap().bg : '#120d16'; ctx.fillRect(0, 0, W, H); // out at sea, there is water all around the ship

    { const wide = (tmap() && tmap().wide && tmap().wide()) || ((mode === 'pirate' || mode === 'v2pirata') && city && ((city.kraken && city.kraken.state !== 'dead') || (cine && cine.kraken && cine.t > 8.6))) || (mode === 'rival' && city && ((city.elder && city.elder.state !== 'dead') || (cine && cine.elder))), close = (tmap() && tmap().close && tmap().close()) || (mode === 'ice' && cine && (cine.maidenPh || cine.maidenDeath || (cine.maidenIn && cine.t > 2.4 && cine.t < 7.6))) || (mode === 'desert' && cine && cine.raNoon && cine.t > 3 && cine.t < 4.5) || (mode === 'olympus' && cine && cine.olyIn && cine.t < 7.2), dw = (mode === 'desert' && city && city.castle && !close) || (tmap() && tmap().dw && tmap().dw()) || (mode === 'olympus' && ((cine && cine.demiIn && cine.faceYou) || (cine && cine.godsIn && cine.t > 4.8) || (city && (city.godFight || city.athFight || city.zFight)) || (cine && (cine.athIn || cine.athTaunt || cine.athPower)))); zoomK += ((wide ? (cmoZ() || (tmap() && tmap().zoomW ? tmap().zoomW() : .66)) : close ? (+close > 1 ? +close : 1.3) : (mode === 'dungeon' && bigD && calm && !cine) ? (editOn ? .66 : .8 + .3 * bigNearK) : // near, but not too near; the whole hall while you edit; closer still by the portals
        (mode === 'olympus' && cine && (cine.athTaunt || cine.athRage || cine.athEnd || (cine.athIn && cine.t < 15) || cine.zeusIn || cine.zeusEnd)) ? olyZoomK() : dw ? .8 : 1) - zoomK) * .04; ZOOM = ZOOM_BASE * zoomK; } // pull back to see the whole Kraken
    { const ns = performance.now() / 1000, fdt = Math.min(.05, ns - (bigNearT || ns)); bigNearT = ns; const bd = mode === 'dungeon' && bigD && calm && !cine, q = bd && !editOn ? Math.max(0, Math.min(1, (dragon.y - 17.2 * TILE) / (3 * TILE))) : 0, e = 1 - Math.exp(-fdt * 2.4); bigNearK += (q * q * (3 - 2 * q) - bigNearK) * e; bigEditK += ((bd && editOn ? 1 : 0) - bigEditK) * e; const dq = bd && !editOn ? Math.max(0, Math.min(1, (dragon.y - 14.5 * TILE) / (3.3 * TILE))) : 0; bigDimK += ((1 - dq * dq * (3 - 2 * dq)) - bigDimK) * e; } // walking to the portals: the camera comes closer; editing: it opens up on the hall (both slowly, without jumps)
    const vw = W / ZOOM, vh = H / ZOOM;
    const whT = ROWS * TILE; // the corridor: past the door the camera follows you down
    if (!camF || camWH.mode !== mode) camWH = { h: whT, mode }; else camWH.h += (whT - camWH.h) * 0.06;
    const worldW = COLS * TILE, worldH = camWH.h;
    // camera: follow the dragon, clamped to the room
    let foc = null;
    if (dgOn() && dragon.dead && !cine && city && city.gb) { const L = city.gb.al.filter(a => !a.dead); if (L.length) foc = { x: L.reduce((t, o) => t + o.x, 0) / L.length, y: L.reduce((t, o) => t + o.y, 0) / L.length }; } // (you fell: the camera follows the rest of the team)
    if (arena && !cine) { const ms = heroes.filter(o => o.main && o.state !== 'dead'); if (ms.length) foc = { x: ms.reduce((t, o) => t + o.x, 0) / ms.length, y: ms.reduce((t, o) => t + o.y, 0) / ms.length }; if (arena.focus) foc = arena.focus; }
    const krk = (mode === 'pirate' || mode === 'v2pirata') && !cine && city && city.kraken && (city.kraken.state !== 'dead' || city.kraken.deadT < 3.5) ? city.kraken : null; // keep the Kraken in the picture too
    if (krk && !foc) { const mx = dragon.x + (krk.x - dragon.x) * .6, my = dragon.y + (krk.y - 70 - dragon.y) * .6; foc = { x: dragon.x + Math.max(-vw * .36, Math.min(vw * .36, mx - dragon.x)), y: dragon.y + Math.max(-vh * .25, Math.min(vh * .25, my - dragon.y)) }; }
    const afo = mode === 'atlantis' && !cine && city && city.atl && city.atl.ph === 2 ? city.atl.h : null; // keep Poseidon in the picture too
    if (afo && !foc) { const mx = dragon.x + (afo.x - dragon.x) * .5, my = dragon.y + (afo.y - 30 - dragon.y) * .5; foc = { x: dragon.x + Math.max(-vw * .32, Math.min(vw * .32, mx - dragon.x)), y: dragon.y + Math.max(-vh * .22, Math.min(vh * .22, my - dragon.y)) }; }
    if (mode === 'boxing' && !cine && city && city.bx && !foc) foc = { x: BX_CX, y: BX_CY - 14 }; // the whole ring stays in the picture
    if (mode === 'hippo' && !cine && city && city.hr && !foc) foc = { x: city.hr.px + vw * .2, y: HP_CY }; // you run to the right: the road ahead stays in the picture
    if (mode === 'chess' && !cine && city && city.ch && city.ch.ph >= 2 && !foc) foc = { x: CH_CX + 34, y: CH_CY - 56 }; // the whole board stays in the picture
    const qfo = mode === 'quetzal' && !cine && city && city.qz && (city.qz.ph === 2 || city.qz.ph === 4) ? city.qz.h : null; // keep the Feathered Serpent in the picture too
    if (qfo && !foc) { const mx = dragon.x + (qfo.x - dragon.x) * .5, my = dragon.y + (qfo.y - 20 - dragon.y) * .5; foc = { x: dragon.x + Math.max(-vw * .34, Math.min(vw * .34, mx - dragon.x)), y: dragon.y + Math.max(-vh * .22, Math.min(vh * .22, my - dragon.y)) }; }
    if (mode === 'incursion' && !cine && city && city.inc && city.inc.cmo && !foc) foc = cmoFocus(); // the giant and the ship stay in the picture
    const zfo = mode === 'olympus' && !cine && city && city.zFight && city.zeus && !city.zEnded ? city.zeus : null; // keep Zeus in the picture too
    if (zfo && !foc) { const mx = dragon.x + (zfo.x - dragon.x) * .5, my = dragon.y + (zfo.y - (zfo.flyH || 0) * .5 - 30 - dragon.y) * .5; foc = { x: dragon.x + Math.max(-vw * .3, Math.min(vw * .3, mx - dragon.x)), y: dragon.y + Math.max(-vh * .2, Math.min(vh * .2, my - dragon.y)) }; }
    if (!cine && !foc && tmap() && tmap().focus) foc = tmap().focus(vw, vh); // (a map can keep something of its own in the picture)
    const fxT = cine ? cine.x : foc ? foc.x : arena ? 17 * TILE : dragon.x, fyT = cine ? cine.y : foc ? foc.y : arena ? 7 * TILE : dragon.y; // (while editing, the picture is centred on the hall: see below)
    if (!camF) camF = { x: fxT, y: fyT };
    camF.x += (fxT - camF.x) * 0.08; camF.y += (fyT - camF.y) * 0.08;
    let camX = camF.x - vw / 2, camY = camF.y - vh / 2;
    camX = Math.max(Math.min(camX, worldW - vw), 0);
    camY = Math.max(Math.min(camY, worldH - vh), tmap() && tmap().minCamY !== undefined ? tmap().minCamY * TILE : 0);
    if (vw > worldW) camX = (worldW - vw) / 2;
    if (vh > worldH) camY = (worldH - vh) / 2 + (H > W ? vh * 0.1 : 0);
    if (tmap() && tmap().camera) camY = tmap().camera(camY); // a map can move the camera (the jester's margin of darkness, the mountain's look up at the seal...)
    if (mode === 'dungeon' && bigD) { // one continuous rule, from the whole hall to up close: follow you inside the limits, or sit in the middle when the view is bigger than the hall
      const hi = worldH - vh + bigNearK * 190 / ZOOM; camY = camF.y - vh / 2; camY = hi < 0 ? hi / 2 : Math.max(0, Math.min(hi, camY));
      camX = camF.x - vw / 2; camX = worldW < vw ? (worldW - vw) / 2 : Math.max(0, Math.min(worldW - vw, camX));
      camY -= 112 / ZOOM;
      if (bigEditK > .001) { const ex = BIG_CX - vw / 2, ey = BIG_CY - 350 / ZOOM, k = bigEditK * bigEditK * (3 - 2 * bigEditK); camX += (ex - camX) * k; camY += (ey - camY) * k; } // editing: the hall sits in the middle, between the buttons and your chest
    } // room above the great dungeon's top wall, so the stalls show below the buttons
    if (mode === 'dungeon') { camWH.cy = camWH.cy === undefined ? camY : camWH.cy + (camY - camWH.cy) * 0.1; camY = camWH.cy; } // glide instead of jumping when the corridor opens
    view = { x: camX, y: camY, w: vw, h: vh };
    let shx = 0, shy = 0;
    if (dragon.firing) { shx = (Math.random() - .5) * 1.2; shy = (Math.random() - .5) * 1.2; }
    if (shake > 0) { shx += (Math.random() - .5) * 6; shy += (Math.random() - .5) * 6; }

    ctx.setTransform(DPR * ZOOM, 0, 0, DPR * ZOOM, -Math.round((camX + shx) * ZOOM) * DPR, -Math.round((camY + shy) * ZOOM) * DPR);
    ctx.imageSmoothingEnabled = false;
    if (mode === 'olympus' && city) drawOlympusSky(time);
    { const pd = 4, sx = Math.max(0, Math.floor(camX) - pd), sy = Math.max(0, Math.floor(camY) - pd), sw = Math.min(mapCv.width - sx, Math.ceil(vw) + pd * 2), sh = Math.min(mapCv.height - sy, Math.ceil(vh) + pd * 2); if (sw > 0 && sh > 0) ctx.drawImage(mapCv, sx, sy, sw, sh, sx, sy, sw, sh); } // (only the part you can see: a very wide map is not pushed to the screen whole every frame)
    if (mode !== 'dungeon') for (const r of houseRects) { // scorch marks and flames on houses
      const px = r.x0 * TILE, py = r.y0 * TILE, w = (r.x1 - r.x0 + 1) * TILE, h = (r.y1 - r.y0 + 1) * TILE;
      if (r.ruined) { // only ruins left
        ctx.fillStyle = mode === 'island' ? '#c4ac70' : mode === 'school' ? '#4a4458' : '#5e5448';
        ctx.fillRect(px - 3, py - 3, w + 6, h + 9);
        ctx.fillStyle = 'rgba(20,14,10,.55)'; ctx.beginPath(); ctx.ellipse(px + w / 2, py + h / 2, w / 2 + 2, h / 2 + 2, 0, 0, Math.PI * 2); ctx.fill();
        for (let k = 0; k < 7 + (r.x1 - r.x0) * 3; k++) { // rubble and charred beams
          const bx = px + hash(r.x0 + k, 3) * (w - 10), by = py + hash(k, r.y0 + 9) * (h - 8);
          ctx.fillStyle = k % 3 ? '#6a625a' : '#857a6e'; ctx.fillRect(bx, by, 6 + hash(k, k) * 6, 4 + hash(k, 2) * 4);
        }
        ctx.strokeStyle = '#1e140c'; ctx.lineWidth = 3;
        for (let k = 0; k < 3; k++) { const bx = px + hash(k, r.x0) * w, by = py + hash(r.y0, k) * h; ctx.beginPath(); ctx.moveTo(bx - 10, by - 4); ctx.lineTo(bx + 10, by + 4); ctx.stroke(); }
        if (r.burn > 0) for (let k = 0; k < 3; k++) { const fx = px + hash(k, 7) * w, fl = Math.sin(time * 12 + k) * 2; ctx.fillStyle = `rgba(255,120,40,${Math.min(1, r.burn) * .8})`; ctx.beginPath(); ctx.ellipse(fx, py + h / 2, 3, 5 + fl, 0, 0, Math.PI * 2); ctx.fill(); }
        continue;
      }
      if (r.scorch > 0) {
        ctx.fillStyle = `rgba(30,14,6,${r.scorch * 0.6})`; ctx.fillRect(px - 2, py - 2, w + 4, h + 2);
        ctx.fillStyle = `rgba(10,6,4,${r.scorch * 0.5})`;
        for (let k = 0; k < 5; k++) ctx.fillRect(px + hash(r.x0, k) * (w - 8), py + hash(k, r.y0) * (h - 8), 8, 5);
      }
      if (r.burn > 0) {
        for (let k = 0; k < (r.x1 - r.x0 + 1) * 2; k++) {
          const fx = px + 8 + k * 16, fl = Math.sin(time * 14 + k * 1.7) * 3, a = Math.min(1, r.burn);
          ctx.fillStyle = `rgba(255,90,26,${.85 * a})`; ctx.beginPath(); ctx.ellipse(fx, py + 4, 6, 10 + fl, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = `rgba(255,211,74,${.9 * a})`; ctx.beginPath(); ctx.ellipse(fx, py + 6, 3, 5 + fl * .5, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    const objs = [];
    if (mode === 'dungeon' && calm) objs.push({ y: -1e8 + 5, draw: () => drawHub(time) });
    if (mode === 'dungeon' && bigD) { objs.push({ y: -1e8 + 7, draw: drawBigMask }); objs.push({ y: -1e8 + 8, draw: drawBigDim }); }
    if (mode === 'dungeon') {
      objs.push({ y: -1e8 + 6, draw: () => mcDrawAlcove(time) });
      if (bigD) objs.push({ y: -1e8 + 6, draw: () => wbDrawAlcove(time) });
      decoObjs(objs, time);
      objs.push({ y: BRAZ_Y + 6, draw: () => drawBrazier(time) });
      if (chests + mchests > 0 || chestAnim) objs.push({ y: CHEST_Y + 8, draw: () => drawDungeonChests(time) });
    } else {
      for (const c of citizens) objs.push({ y: c.y, draw: () => { const v = c.dead && c.dieT !== undefined ? Math.max(0, Math.min(1, (c.t - c.dieT - 3.8) / 1.2)) : 0; if (v < 1) { ctx.globalAlpha = 1 - v; drawCitizen(c); ctx.globalAlpha = 1; } } });
      for (const p of palms) objs.push({ y: p.y + 6, draw: () => drawPalm(p, time) });
      for (const b of bushes) objs.push({ y: b.y + 4, draw: () => drawDarkBush(b, time) });
      if (mode === 'city') objs.push({ y: -1e8 + 1, draw: () => { // the castle's great door
        const x = 62 * TILE, y = 4 * TILE;
        ctx.fillStyle = '#4a3020'; ctx.fillRect(x - 4, y - 4, 10, 4 * TILE + 8);
        if (city && city.doorOpen) { ctx.fillStyle = '#120a06'; ctx.fillRect(x - 2, y, 6, 4 * TILE); }
        else { ctx.fillStyle = '#7a5530'; ctx.fillRect(x - 2, y, 6, 4 * TILE); ctx.fillStyle = '#d4a020'; for (let k = 0; k < 4; k++) ctx.fillRect(x - 2, y + 10 + k * 30, 6, 3); }
      } });
      if (mode !== 'arena' && mode !== 'barena') objs.push({ y: -1e8, draw: () => { // signs
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 9px system-ui';
        const sy = mode === 'island' ? 4.4 * TILE : 4.6 * TILE;

      } });
    }
    if (dragon.bite) objs.push({ y: dragon.y + 1, draw: drawBiteShark });
    if (dBan) objs.push({ y: dBan.y, draw: () => drawBanner(dBan, time) });
    for (const r of rocks) objs.push({ y: r.y - 1, draw: () => drawRock(r) });
    for (const t of torches) objs.push({ y: t.y, draw: () => drawTorch(t) });
    for (const b of barrels) objs.push({ y: b.dead ? -1e9 : b.y, draw: () => drawBarrel(b) });
    if (mode === 'dungeon' && (!bigD || decoChest())) objs.push({ y: GOLD_Y, draw: () => drawChest(time) });
    for (const p of portals) objs.push({ y: p.y - 1, draw: () => drawPortal(p) });
    for (const it of items) objs.push({ y: it.y, draw: () => drawSwordItem(it) });
    if (cine && cine.divineIn) objs.push({ y: 2e9, draw: () => drawDivineEntry() });
    if (cine && cine.coldIn) objs.push({ y: 2e9, draw: () => drawColdEntry() });
    for (const h of heroes) objs.push({ k: 0, px: h.x, py: h.y, y: h.type === 'kraken' ? (h.oy || h.y) - (h.small ? 60 : 200) : h.state === 'dead' ? h.y - 20 : h.y, draw: () => h.drawFn ? h.drawFn(h, time) : h.cp ? drawChessPiece(h) : h.qz ? drawQzHero(h, time) : mode === 'quetzal' && (h.type === 'knight' || h.type === 'archer' || h.type === 'squire' || h.type === 'healer') ? drawQzWarrior(h) : h.cs ? drawCaesarHero(h, time) : h.rome ? drawRomanHero(h, time) : h.arenaGod ? drawArenaGod(h, time) : h.type === 'zeus' ? drawZeus(h) : h.type === 'aphro' ? drawAphro(h) : h.type === 'athena' ? drawAthena(h) : h.type === 'ares' ? drawAres(h) : h.type === 'apollo' ? drawApollo(h) : h.type === 'herc' ? drawSmall(h, drawHerc) : h.type === 'achil' ? drawSmall(h, drawAchil) : h.type === 'hoplite' ? drawHoplite(h) : h.type === 'olyGate' ? null : h.type === 'ra' ? (h.arenaRa ? drawRaArena(h, time) : drawRa(h, time)) : h.type === 'jester' ? drawJesterHero(h, time) : h.type === 'jskel' ? drawJSkelHero(h, time) : h.type === 'budaAv' ? drawBudaAv(h, time) : h.type === 'wukong' || h.type === 'wkClone' ? drawWkHero(h, time) : h.type === 'tudi' ? drawTudi(h) : h.type === 'jiedi' || h.type === 'jiediS' ? drawJiedi(h) : h.type === 'mummy' || h.type === 'mummyPsy' ? drawMummy(h) : h.type === 'maiden' ? drawMaiden(h, time) : h.type === 'yeti' || h.snow ? drawYeti(h) : h.type === 'polar' ? drawStoryFoe(h) : h.type === 'elder' ? drawElderDragon(h, time) : h.type === 'kobold' || h.type === 'drake' || h.kob ? drawKobold(h) : h.lurk || h.gone || (h.emerge && h.emerge.delay > 0) ? null : h.chainG ? drawChainGuard(h) : h.type === 'bear' ? drawStoryFoe(h) : h.type === 'kraken' ? drawKraken(h) : h.type === 'krakenArm' ? drawKrakenArm(h) : h.type === 'pirate' || h.type === 'brute' || h.type === 'cannon' ? drawPirate(h) : NINJAS.has(h.type) ? drawNinja(h) : h.type === 'beast' ? drawBeast(h) : h.type === 'spawnling' ? drawSpawnling(h) : FOREST_FOES.has(h.type) ? drawForestFoe(h) : MONKS.has(h.type) ? drawMonk(h) : h.type === 'golem' ? drawGolem(h) : h.type === 'goblin' || h.type === 'goblinElite' ? drawGoblin(h) : drawHero(h) });
    for (const a of arrows) objs.push({ y: a.ball ? a.y + 20 : a.y + 6, draw: () => drawArrow(a) });
    for (const m of minions) objs.push({ y: m.y, draw: () => {
      if (m.nb && m.state !== 'dead') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(170,90,255,${.22 + Math.sin(m.t * 5) * .08})`; ctx.beginPath(); ctx.ellipse(m.x, m.y + 8, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); if (Math.random() < .05) sparks.push({ x: m.x + (Math.random() - .5) * 12, y: m.y, vx: 0, vy: -30, life: 0, max: .5, col: [170, 90, 255] }); }
      if (m.block && m.state !== 'dead') { // a shimmering guard in front of it
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(130,200,255,${.7 + Math.sin(m.t * 8) * .2})`; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(m.x + m.face * 8, m.y - 6, 6, 14, 0, m.face > 0 ? -1.2 : Math.PI - 1.2, m.face > 0 ? 1.2 : Math.PI + 1.2); ctx.stroke();
        ctx.fillStyle = 'rgba(100,170,255,.15)'; ctx.beginPath(); ctx.arc(m.x, m.y - 6, 15, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
      if (m.kind === 'heal') drawHero(m); else if (m.kind === 'gob' || m.kind === 'elite') drawGoblin(m); else if (m.kind === 'wolf') drawForestFoe(Object.assign(Object.create(m), { type: 'wolf', ally: true, hurtFlash: m.hurt, icon: true })); else drawSkeleton(m);
      if (wearing(m.kind, 'armor') && m.state !== 'dead' && !(m.rise > 0)) drawRibbon(m.x - m.face * 1, m.y - 4);
    } });
    objs.push({ y: 2e9, draw: drawAwakening }); objs.push({ y: -1e7 + 7, draw: drawCraters });
    objs.push({ y: 2e9 + 1, draw: drawFlechaFx });
    if (kunais.length) objs.push({ y: 2e9 + 2, draw: drawKunais });
    if (endless) objs.push({ y: 2e9 + 3, draw: () => drawEndlessFx(time) });
    if (mode === 'rival' && city) objs.push({ y: 2e9 + 1, draw: () => drawRivalWorld(time) });
    if (mode === 'dstown' && city && city.dt) for (const n of city.dt.npcs) objs.push({ y: n.y, draw: () => dtDrawNpc(n) });
    if (dgOn() && city && city.gb) for (const a of city.gb.al) objs.push({ y: a.y, draw: () => dgDrawAlly(a) });
    if (dgOn() && city && city.gb) for (const a of city.gb.al) if (a.dragonF > 0 && !a.dead) objs.push({ y: a.y - .5, draw: () => dsLongBehind(a, time) }); // (the dragon form is drawn just behind Nuria)
    if (mode === 'dtavern' && city && city.dv) for (const n of city.dv.npcs) objs.push({ y: n.y, draw: () => dtDrawNpc(n) });
    if (mode === 'dshop' && city && city.dsh) for (const n of city.dsh.npcs) objs.push({ y: n.y, draw: () => dtDrawNpc(n) });
    if (mode === 'dguild' && city && city.dg) for (const n of city.dg.npcs) objs.push({ y: n.y, draw: () => dtDrawNpc(n) });
    if (mode === 'dbarracks' && city && city.db) for (const n of city.db.npcs) objs.push({ y: n.y, draw: () => dtDrawNpc(n) });
    if (mode === 'ice' && city) objs.push({ y: 2e9 + 1, draw: () => drawIceWorld(time) });
    if (mode === 'olympus' && city) { objs.push({ y: 2e9 + 1, draw: () => drawOlympusWorld(time) }); objs.push({ y: OLY_Y0, draw: () => drawOlyGate(time) }); objs.push({ y: TEA_Y + 2, draw: () => { if (!city.demiFight && !city.demiDone) drawTeaTable(time); } }); objs.push({ y: 2e9, draw: () => drawDemiBarrier(time) }); if (city.stat) { objs.push({ y: STAT_Y, draw: () => drawGodStatue(time) }); objs.push({ y: 2e9 - 1, draw: () => drawGodsWorld(time) }); } objs.push({ y: OLY_PY - 2, draw: () => drawOlyPortal(time) }); objs.push({ y: -1e7 + 6, draw: () => drawOlyFloor(time) }); objs.push({ y: -1e7 + 7, draw: () => drawZeusFloor(time) }); for (const g of city.greeks || []) objs.push({ y: g.y, draw: () => drawGreek(g) }); objs.push({ y: 2e9 + 2, draw: () => { drawOlyAtmos(time); drawZeusFx(); } }); }
    if (tmap() && city) { const TD = tmap(); if (TD.drawWorld) objs.push({ y: 2e9 + 1, draw: () => TD.drawWorld(time) }); if (TD.drawGround) objs.push({ y: -1e7 + 6, draw: () => TD.drawGround(time) }); } // the map's own layers
    if (tmap() && city && tmap().sorted) tmap().sorted(objs, time); // (things of the map that stand in the world, sorted with you)
    if (mode === 'ice' && city) objs.push({ y: -1e7 + 6, draw: () => drawIceGround(time) });
    if ((mode === 'pirate' || mode === 'v2pirata') && city) { objs.push({ y: 2e9 + 5, draw: () => drawStorm(time) }); if (city.crack) objs.push({ y: -1e7 + 5, draw: () => drawDeckBreak(city.crack.x, city.crack.y, city.crack.sc, time) }); objs.push({ y: city.captain && city.captain.state === 'held' ? 2e9 - 5 : (city.captain ? city.captain.y : 0) + 1, draw: () => mode === 'v2pirata' ? vpCaptainScene(time) : drawCaptainScene(time) }); objs.push({ y: 2e9 + 4, draw: () => drawFlood(time) }); }
    if (mode === 'ninja' && city && city.watch) objs.push({ y: 5.6 * TILE - 1, draw: () => drawNinjaChair(time) });
    objs.push({ y: 2e9 + 2, draw: drawRays });
    objs.push({ y: -1e7 + 1, draw: drawQMeteors });
    objs.push({ y: -1e7 + 2, draw: drawVfxGround });
    objs.push({ y: 2e9 + 1, draw: drawQMeteorsTop });
    objs.push({ y: 2e9 + 3, draw: drawVfxTop });
    objs.push({ y: 2e9 + 4, draw: drawWisps });
    if (arena) objs.push({ y: -1e7 + 4, draw: () => drawCrowdFlags(time) });
    if (arena && arena.v2) baPushObjs(objs, time);
    if (arena && arena.fan) objs.push({ y: arena.fan.y, draw: () => drawFan(time) });
    for (const l of lashes) objs.push({ y: l.y + 2, draw: () => drawLash(l, time) });
    for (const p of puddles) if (p.bite > 0 && !p.multi) objs.push({ y: p.y + 14, draw: () => drawBigShark(p, time) });
    if (mode === 'forest') objs.push({ y: -1e7 + 3, draw: () => drawTethers(time) });
    objs.push({ y: -1e7, draw: () => drawWater(time) });
    for (const f of fx) objs.push({ y: 1e9, draw: () => {
      ctx.strokeStyle = `rgba(${f.col},${f.t / .35})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(f.x1, f.y1);
      if (f.zig) { // jagged lightning
        if (!f.pts) { f.pts = []; for (let k = 1; k < 7; k++) f.pts.push([(Math.random() - .5) * 14, (Math.random() - .5) * 14]); }
        f.pts.forEach(([ox, oy], k) => { const q = (k + 1) / 7; ctx.lineTo(f.x1 + (f.x2 - f.x1) * q + ox, f.y1 + (f.y2 - f.y1) * q + oy); });
      }
      ctx.lineTo(f.x2, f.y2); ctx.stroke();
      if (f.zig) { ctx.strokeStyle = `rgba(255,255,255,${f.t / .35})`; ctx.lineWidth = 1; ctx.stroke(); }
    } });
    if (!arena && miniOn() && MN.ready) objs.push({ y: MN.y + 12, draw: () => drawMiniWorld(time) });
    if (!arena && dragon.tailFx) objs.push({ y: dragon.y + 9, draw: () => drawTailFx(dragon) });
    if (!arena && (dragon.potionFx || dragon.shieldT > 0)) objs.push({ y: dragon.y + 9, draw: () => drawPotionFx(dragon) });
    if (!arena) objs.push({ k: 0, px: dragon.x, py: dragon.y, y: dragon.y, draw: () => { if (dragon.hidden) return; const fi = dragon.fadeIn === undefined ? 1 : dragon.fadeIn; if (fi < 1) { ctx.save(); ctx.globalAlpha = fi; } const tb = dragon.tumble || 0; if (tb) { ctx.save(); ctx.translate(dragon.x, dragon.y + 4 - (dragon.flyH || 0)); ctx.rotate(tb); ctx.translate(-dragon.x, -(dragon.y + 4 - (dragon.flyH || 0))); } if (mode === 'olympus' && city && (olyPw('fire') || city.aura)) drawPwAura(time); drawDragon(); { const ax = mode === 'cenit' ? (dragon.air || 0) + (dragon.flyH || 0) : 0; if (ax) { ctx.save(); ctx.translate(0, -ax); } drawClaw(); if (ax) ctx.restore(); } if (tb) ctx.restore(); if (fi < 1) ctx.restore(); } });
    objs.sort((a, b) => a.y - b.y);
    for (const o of objs) { if (o.k) { ctx.save(); ctx.translate(o.px, o.py); ctx.scale(o.k, o.k); ctx.translate(-o.px, -o.py); o.draw(); ctx.restore(); } else o.draw(); }

    for (const c of flyingCoins) coin(c.x, c.y, 0.9);

    for (const s of smoke) {
      const k = s.life / s.max;
      ctx.fillStyle = `rgba(60,55,65,${.45 * (1 - k)})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalCompositeOperation = 'lighter';
    const fireUp = mode === 'cenit' || cmoOn() ? (dragon.air || 0) + (dragon.flyH || 0) : 0; if (fireUp) { ctx.save(); ctx.translate(0, -fireUp); }
    for (const p of fire) {
      const k = p.life / p.max, c = flameColor(k, p.lv);
      if (p.elec) { ctx.strokeStyle = `rgba(170,235,255,${.6 * (1 - k * .7)})`; ctx.lineWidth = 1.4; ctx.beginPath(); const sx = p.vx * .035, sy = p.vy * .035; ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - sx * .5 + (Math.random() - .5) * 6, p.y - sy * .5 + (Math.random() - .5) * 6); ctx.lineTo(p.x - sx + (Math.random() - .5) * 5, p.y - sy + (Math.random() - .5) * 5); ctx.stroke(); ctx.fillStyle = `rgba(230,250,255,${.8 * (1 - k)})`; ctx.fillRect(p.x - 1, p.y - 1, 2, 2); continue; }
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${.75 * (1 - k * .8)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    if (fireUp) ctx.restore();
    if (!dragon.hidden && stormOn() && (dragon.firing || (dragon.zapSnap || []).length || (dragon.sky || []).length)) drawStormBolts();
    for (const h of heroes) if (h.elec > 0 && h.state !== 'dead') drawZapOn(h);
    for (const s of sparks) {
      const c = s.col || [255, 200 - (s.life / s.max) * 120, 60];
      ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${1 - s.life / s.max})`;
      ctx.fillRect(s.x - 1, s.y - 1, 2, 2);
    }
    ctx.globalCompositeOperation = 'source-over';

    drawLighting(camX, camY, vw, vh);

    // ----- HUD (screen space) -----
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const top = 12 + safeTop.offsetHeight;
    // where everyone stands on screen: HUD pieces in their way fade out
    const actors = [];
    if (!arena && !dragon.dead) actors.push([(dragon.x - camX) * ZOOM, (dragon.y - 8 - camY) * ZOOM]);
    for (const o of heroes) if (o.state !== 'dead') actors.push([(o.x - camX) * ZOOM, (o.y - 10 - camY) * ZOOM]);
    for (const o of minions) if (o.state !== 'dead') actors.push([(o.x - camX) * ZOOM, (o.y - 8 - camY) * ZOOM]);
    const blocked = (x0, y0, x1, y1) => actors.some(([x, y]) => x > x0 - 12 && x < x1 + 12 && y > y0 - 12 && y < y1 + 12);
    hudFade(actors, blocked);
    const fadeTo = (key, on) => { hudA[key] += ((on ? (key === 'me' ? .28 : .65) : 1) - hudA[key]) * .2; return hudA[key]; };
    if (!arena) {
    // dragon health
    const bw = Math.max(104, Math.min(180, W - 296)), k = dragon.hp / dragon.maxHp;
    ctx.globalAlpha = fadeTo('me', blocked(14, top, bw + 22, top + 64));
    drawPlayerHud(top, bw, k, time);
    if (overheat > 0 || dragon.wet > 0) {
      ctx.fillStyle = dragon.wet > 0 ? '#9ad8ff' : '#ffb08a'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(dragon.wet > 0 ? '¡Fuego apagado!' : '¡Sin fuego!', 18, top + 66);
    }
    ctx.globalAlpha = 1;
    }
    // wave number
    ctx.textAlign = 'left'; ctx.fillStyle = '#ffcf6b'; ctx.font = 'bold 20px system-ui';
    if (calm || mode !== 'dungeon') ctx.font = 'bold 15px system-ui';
    if (PROFILE !== 'normal') { ctx.save(); ctx.font = 'bold 11px system-ui'; ctx.fillStyle = PROFILE === 'test' ? '#ff9a6a' : PROFILE === 'slot2' ? '#9fc4ff' : '#9fe3c0'; ctx.fillText(PROFILE === 'test' ? '🛠️ Test' : PROFILE === 'slot2' ? '💾 Partida 2' : '🌱 Prueba', 16, top + (overheat > 0 ? 106 : 90)); ctx.restore(); }
    ctx.fillText(tmap() ? (tmap().label || tmap().name) : mode === 'arena' ? 'Arena' : mode === 'barena' ? 'Boss Arena' : mode === 'endless' && endless ? `♾️ Oleada ${endless.wave}` : calm ? '' : `Oleada ${Math.max(1, waveActive ? wave : wave + 1)}`, 16, top + (overheat > 0 ? 86 : 70) + (dsPill.hidden ? 0 : 50)); // (the dungeon's rank pill sits right under the bars, so the label goes below it)
    // gold + heroes counters
    ctx.textAlign = 'right'; ctx.font = 'bold 16px system-ui';
    if (!arena) { if (dsAny()) { ctx.fillStyle = '#7fd8ff'; ctx.fillText(`◆ ${DS.orbs}`, W - 16, top + 11); } else { ctx.fillStyle = '#ffd34a'; ctx.fillText(`🪙 ${gold}`, W - 16, top + 11); } } // (in Dungeon Story the money is the energy)
    // boss health bar
    const bossH = arena ? null : heroes.find(h => (h.boss || h.mini) && h.state !== 'dead' && !h.ownBar); // (a boss that draws its own bar over itself has none here)
    if (arena && arena.phase !== 'intro') { ctx.globalAlpha = fadeTo('arena', blocked(0, top + 80, W, top + 150)); drawArenaBars(top); ctx.globalAlpha = 1; }
    if (bossH && bossH.mini && !cine && !bossH.dormant) { // mini-boss: just a title
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 16px system-ui';
      const nm = bossH.title ? bossH.title : bossH.type === 'mage' ? '✦ El Mago ✦' : bossH.br ? '✦ Los Hermanos Cazadragones ✦' : bossH.type === 'golden' ? '✦ Los Caballeros Dorados ✦' : '✦ Duende élite ✦';
      ctx.fillStyle = '#000'; ctx.fillText(nm, W / 2 + 1, top + 157);
      ctx.fillStyle = bossH.type === 'mage' ? '#c9a8ff' : bossH.type === 'golden' ? '#ffd34a' : '#a8ff7a'; ctx.fillText(nm, W / 2, top + 156); if (bossH.br) brHud(top); if (bossH.cs) csHud(top); if (bossH.qz) qzHudBar(top); if (bossH.cp) chHudBar(top);
    } else if (bossH && !cine && !bossH.mini) {
      const bx = 16, by = top + 166, bwid = W - 32, kk = Math.max(0, bossH.hp / bossH.maxHp);
      ctx.globalAlpha = fadeTo('boss', blocked(0, by - 18, W, by + 14)) * (bossH.type === 'elder' ? .45 : 1);
      const bfc = bossH.barCol ? (bossH.enraged && bossH.barColE ? bossH.barColE : bossH.barCol) : bossH.type === 'kraken' ? '#8a1a2a' : bossH.type === 'jester' ? '#b77cff' : bossH.type === 'budaAv' ? '#ffd34a' : bossH.type === 'wukong' ? (bossH.giantK > .5 ? '#ff5a1a' : '#f0b92a') : bossH.type === 'ra' ? (bossH.desperate === 1 ? '#ff5a1a' : '#f0b020') : bossH.type === 'shinobi' ? (bossH.katana ? '#ff3a4a' : '#9a5aff') : bossH.type === 'beast' ? (bossH.enraged ? '#ff3b2a' : '#c0392b') : bossH.type === 'darkness' ? '#a060ff' : bossH.type === 'royal' ? (bossH.lastStand ? '#ff3b3b' : '#9ab4d8') : bossH.type === 'shaolin' ? '#ff9a30' : bossH.type === 'sage' ? '#ffd27a' : bossH.type === 'trident' ? '#3fa8e0' : bossH.type === 'flecha' ? '#3fd6a0' : bossH.enraged ? '#ff3b3b' : '#e8b030', bnm = bossH.bossName ? bossH.bossName + (bossH.enraged ? (bossH.enrageTag || ' · furioso') : '') : bossH.type === 'jester' ? 'El Bufón' : bossH.type === 'budaAv' ? 'Buda' : bossH.type === 'wukong' ? 'Sun Wukong, el Rey Mono' + (bossH.giantK > .5 ? ' — Cuerpo del Cielo y la Tierra' : '') : bossH.type === 'ra' ? 'Ra, el Dios del Sol' + (bossH.desperate === 1 ? ' ☀️ INMORTAL' : bossH.desperate === 2 ? ' — sin su sol' : bossH.noon ? ' ☀️ Mediodía' : '') : bossH.type === 'maiden' ? (bossH.phase >= 3 && !bossH.dying ? [...'La Doncella de las Nieves'].map(ch => ch !== ' ' && Math.random() < .12 ? '▓░#%¿?'[Math.random() * 6 | 0] : ch).join('') : 'La Doncella de las Nieves') : bossH.type === 'elder' ? 'Ignaroth, el Dragón Ancestral' + (bossH.desperate === 1 ? ' 🔥 INMORTAL' : bossH.desperate === 3 ? ' 🛡️ +50% defensa' : bossH.desperate === 2 ? ' 💔 -30% defensa' : '') : bossH.lukFoe ? 'Luk, guerrero del rey' : bossH.wyrm ? 'El Dragón' : bossH.type === 'bear' ? 'Oso furioso' : bossH.type === 'kraken' ? 'El Kraken' + (bossH.guard ? ` 🛡️ ¡derriba sus brazos! (${bossH.arms.filter(a => a.state !== 'dead').length})` : bossH.arms && bossH.arms.some(a => a.state !== 'dead') ? ` (brazos: ${bossH.arms.filter(a => a.state !== 'dead').length})` : ' (¡sin brazos!)') : bossH.type === 'shinobi' ? 'El Maestro de las Sombras' + (bossH.katana ? ' (katana)' : '') : bossH.type === 'beast' ? 'Mordrak, el Terror Encadenado' + (bossH.enraged ? ' (enloquecido)' : '') : bossH.type === 'darkness' ? 'La Oscuridad' + (torches.some(t => t.boss && !t.lit) ? ` (resiste ${5 * torches.filter(t => t.boss && !t.lit).length}%)` : '') : bossH.type === 'royal' ? (bossH.lastStand ? 'El Caballero del Rey (último aliento)' : 'El Caballero del Rey') : bossH.type === 'shaolin' ? (bossH.immortal > 0 ? 'El Monje Shaolin (meditando)' : 'El Monje Shaolin') : bossH.type === 'sage' ? 'El Sabio' : bossH.type === 'trident' ? 'El Señor de las Mareas' : bossH.type === 'flecha' ? (bossH.cloak ? 'La Flecha (en su capa)' : 'La Flecha') : bossH.enraged ? 'El Campeón (furioso)' : 'El Campeón';
      drawBossBar(bx, by, bwid, kk, bfc, bnm, bossH, time);
    }
    ctx.globalAlpha = 1;
    if (trans) { const k = trans.t < 0.35 ? trans.t / 0.35 : 1 - (trans.t - 0.35) / 0.4; ctx.fillStyle = `rgba(0,0,0,${Math.max(0, Math.min(1, k))})`; ctx.fillRect(0, 0, W, H); }
    // cinematic letterbox
    if (cine) {
      const kk = Math.min(1, cine.t / 0.4, (CINE_LEN - cine.t) / 0.4), bh = H * 0.12 * kk;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh);
    }
    if (tmap() && city && tmap().drawHud) tmap().drawHud(top);
    if (mode === 'olympus' && city) drawOlympusHud();
    if (mode === 'ice' && city && city.castle) { const M = city.maiden, P = M ? (M.dying || M.gone || M.state === 'dead' ? -1 : M.phase || 0) : 0, goal = { '-1': [255, 210, 140], 0: [80, 255, 200], 1: [110, 170, 255], 2: [190, 90, 255], 3: [255, 30, 60] }[P]; // an aurora over the mountain: its colour is her mood
      const AC = city.aurC = city.aurC || goal.slice(); for (let i = 0; i < 3; i++) AC[i] += (goal[i] - AC[i]) * .02; const now = performance.now() / 1000, I = P === -1 ? .26 : P === 3 ? .22 : .16;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let b = 0; b < 3; b++) { const base = H * (.04 + b * .07), g = ctx.createLinearGradient(0, base - 20, 0, base + 110); g.addColorStop(0, `rgba(${AC[0] | 0},${AC[1] | 0},${AC[2] | 0},0)`); g.addColorStop(.25, `rgba(${AC[0] | 0},${AC[1] | 0},${AC[2] | 0},${I})`); g.addColorStop(1, `rgba(${AC[0] | 0},${AC[1] | 0},${AC[2] | 0},0)`); ctx.fillStyle = g;
        for (let x = 0; x < W; x += 6) { const y = base + Math.sin(x * .008 + now * .4 + b * 1.7) * 18 + Math.sin(x * .021 - now * .7 + b) * 8; ctx.globalAlpha = .45 + .55 * Math.max(0, Math.sin(x * .03 + now * (1 + b * .3) + b)); ctx.fillRect(x, y, 6, 90 + Math.sin(x * .013 + now) * 20); } } ctx.restore(); }
    if (mode === 'ice' && city && city.darkK > .01) { const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .15, W / 2, H / 2, Math.max(W, H) * .7); g.addColorStop(0, 'rgba(0,0,10,0)'); g.addColorStop(1, `rgba(0,0,10,${city.darkK * 1.6})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.fillStyle = `rgba(0,0,20,${city.darkK * .35})`; ctx.fillRect(0, 0, W, H); } // the light goes away
    if (mode === 'ice' && city && city.whispers) for (const w of city.whispers) { const a = Math.sin(Math.min(1, w.t / 3) * Math.PI) * .45; ctx.save(); ctx.globalAlpha = a; ctx.font = w.warm ? 'italic 19px Georgia, serif' : 'italic 15px Georgia, serif'; ctx.fillStyle = '#c8d8f0'; if (w.warm) { ctx.globalAlpha = Math.min(.85, a * 1.8); } ctx.textAlign = 'center'; const wx = W * (.15 + w.x * .7) + Math.sin(w.t * 3) * 4, wy = H * (.2 + w.y * .55) - w.t * 6; if (w.warm) { ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,80,120,.45)'; ctx.strokeText(w.txt, wx, wy); } ctx.fillText(w.txt, wx, wy); ctx.restore(); } // whispers
    if (mode === 'ice' && city && city.flashR > 0) { ctx.fillStyle = `rgba(160,0,20,${city.flashR * .35})`; ctx.fillRect(0, 0, W, H); }
    if (mode === 'ice' && city && city.maiden && city.maiden.phase >= 3 && !city.maiden.dying && city.maiden.state !== 'dead') { const p = (performance.now() / 1000) % .9, k = Math.exp(-((p / .07) ** 2)) + .7 * Math.exp(-(((p - .22) / .07) ** 2)); if (k > .02) { const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .75); g.addColorStop(0, 'rgba(120,0,20,0)'); g.addColorStop(1, `rgba(150,0,25,${.38 * k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } } // her heartbeat, at the edges of your sight
    if (mode === 'ice' && city && city.whiteK > 0) { ctx.fillStyle = `rgba(240,245,255,${city.whiteK * .85})`; ctx.fillRect(0, 0, W, H); } // the white-out at the end of the dance
    if (mode === 'ice' && city && city.scare > 0 && city.maiden) { const k = city.scare / .45, M = city.maiden; ctx.save(); ctx.translate(W / 2 + (Math.random() - .5) * 10, H * .45 + (Math.random() - .5) * 10); ctx.scale(Math.min(W, H) / 22 * (1.2 - k * .2), Math.min(W, H) / 22 * (1.2 - k * .2)); ctx.translate(-1, 9); ctx.globalAlpha = Math.min(1, k * 2); drawMaidenBody(M, false, 2, 0, M.t || 0); ctx.restore(); } // her face, for a heartbeat, filling the screen
    if (mode === 'ice' && city && city.screenGlitch) { // the screen itself glitches
      for (let k = 0; k < 8; k++) { const y = Math.random() * H, hh = 4 + Math.random() * 26, dx = (Math.random() - .5) * 40; try { ctx.drawImage(cv, 0, y * DPR, cv.width, hh * DPR, dx, y, W, hh); } catch (e) {} }
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 6; k++) { ctx.fillStyle = Math.random() < .5 ? 'rgba(255,0,60,.18)' : 'rgba(0,220,255,.18)'; ctx.fillRect(0, Math.random() * H, W, 2 + Math.random() * 10); } ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1); }
    if (mode === 'ice' && city && city.iceSay && city.iceSay.big) { // her shouts, on the screen (corrupted at the end)
      const ES = city.iceSay, a = Math.max(0, Math.min(1, ES.t * 5, (ES.life - ES.t) * 3)); let shown = ES.txt.slice(0, typedLen(ES));
      if (ES.corrupt) shown = [...shown].map(ch => ch !== ' ' && Math.random() < .3 ? '#@%&¥§░▒▓?!'[Math.floor(Math.random() * 11)] : ch).join('');
      ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold 40px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let fs = 40; if (ctx.measureText(ES.txt).width > W - 30) { fs = Math.floor(40 * (W - 30) / ctx.measureText(ES.txt).width); ctx.font = `bold ${fs}px Georgia, serif`; }
      const jx = (Math.random() - .5) * (ES.corrupt ? 10 : 5), jy = (Math.random() - .5) * (ES.corrupt ? 6 : 3), y = H * .3;
      if (ES.corrupt) { ctx.fillStyle = 'rgba(255,0,60,.7)'; ctx.fillText(shown, W / 2 + jx - 4, y + jy); ctx.fillStyle = 'rgba(0,220,255,.7)'; ctx.fillText(shown, W / 2 + jx + 4, y + jy); }
      ctx.lineWidth = 7; ctx.strokeStyle = '#000'; ctx.strokeText(shown, W / 2 + jx, y + jy); ctx.fillStyle = ES.corrupt ? '#ffffff' : '#d8ecff'; ctx.fillText(shown, W / 2 + jx, y + jy); ctx.restore(); }
    if (mode === 'rival' && city && city.elderSay && city.elderSay.big) { // his shouts, big on the screen, letter by letter
      const ES = city.elderSay, a = Math.min(1, ES.t * 5, (ES.life - ES.t) * 3), shown = ES.txt.slice(0, typedLen(ES)), jx = Math.sin(performance.now() / 20) * 2.5;
      ctx.save(); ctx.globalAlpha = Math.max(0, a); let fs = 40; ctx.font = `bold ${fs}px Georgia, serif`; const words = ES.txt.split(' '), lines = []; let ln = '';
      for (const w of words) { if (ln && ctx.measureText(ln + ' ' + w).width > W - 40) { lines.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w; } lines.push(ln);
      let left = shown.length; const cy = H * .3 - (lines.length - 1) * 24; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      lines.forEach((L, i) => { const part = L.slice(0, Math.max(0, left)); left -= L.length + 1; const y = cy + i * 48, x = W / 2 + jx, w = ctx.measureText(L).width; ctx.textAlign = 'left'; ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeText(part, x - w / 2, y); const g = ctx.createLinearGradient(0, y - 20, 0, y + 20); g.addColorStop(0, '#ffd0a0'); g.addColorStop(1, '#d00a0a'); ctx.fillStyle = g; ctx.fillText(part, x - w / 2, y); });
      ctx.restore(); }
    if (mode === 'rival' && city && city.elderTitle !== undefined && city.elderTitle < 4) { const T = city.elderTitle, a = Math.max(0, Math.min(1, T / .3, (4 - T) / .5)), cy = H * .68, bh = 100 * a;
      const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(30,8,0,.85)'); g.addColorStop(.75, 'rgba(30,8,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, cy - bh / 2, W, bh);
      ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lw = Math.min(1, T / .6) * W * .42; ctx.fillStyle = '#d4a020'; ctx.fillRect(W / 2 - lw, cy - 32, lw * 2, 1.5); ctx.fillRect(W / 2 - lw, cy + 34, lw * 2, 1.5);
      ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#ffd88a'; ctx.fillText('🐲  EL DRAGÓN ANCESTRAL  🐲', W / 2, cy - 19);
      let fs = 42; ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText('IGNAROTH').width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); ctx.font = `bold ${fs}px Georgia, serif`; }
      const sc2 = 1 + Math.max(0, .35 - T) * 1.5; ctx.save(); ctx.translate(W / 2, cy + 6); ctx.scale(sc2, sc2); const tg = ctx.createLinearGradient(0, -fs / 2, 0, fs / 2); tg.addColorStop(0, '#fff2a0'); tg.addColorStop(.5, '#ffb030'); tg.addColorStop(1, '#a0400a'); ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText('IGNAROTH', 0, 0); ctx.fillStyle = tg; ctx.fillText('IGNAROTH', 0, 0); ctx.restore();
      ctx.font = 'italic 13px Georgia, serif'; ctx.fillStyle = '#f0d8b0'; ctx.fillText('Guardián del Tesoro Eterno', W / 2, cy + 46); ctx.globalAlpha = 1; }
    if ((mode === 'pirate' || mode === 'v2pirata') && city && (city.capTitle !== undefined || city.capBar > 0)) { // the captain's title card and his (fake) boss bar
      const T = city.capTitle;
      if (T !== undefined && T < 3.8) { const a = Math.max(0, Math.min(1, T / .3, (3.8 - T) / .5)), cy = H * .68, bh = 96 * a;
        const g = ctx.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.25, 'rgba(20,0,0,.82)'); g.addColorStop(.75, 'rgba(20,0,0,.82)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, cy - bh / 2, W, bh);
        ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const lw = Math.min(1, T / .6) * (W * .42);
        ctx.fillStyle = '#c8a040'; ctx.fillRect(W / 2 - lw, cy - 30, lw * 2, 1.5); ctx.fillRect(W / 2 - lw, cy + 32, lw * 2, 1.5);
        ctx.font = 'bold 13px Georgia, serif'; ctx.fillStyle = '#e8c070'; ctx.fillText('☠  EL CAPITÁN  ☠', W / 2, cy - 18);
        let fs = 40; ctx.font = `bold ${fs}px Georgia, serif`; const tw = ctx.measureText('BARBANEGRA').width; if (tw > W - 30) { fs = Math.floor(fs * (W - 30) / tw); ctx.font = `bold ${fs}px Georgia, serif`; }
        const sc2 = 1 + Math.max(0, .35 - T) * 1.5; ctx.save(); ctx.translate(W / 2, cy + 6); ctx.scale(sc2, sc2); const tg = ctx.createLinearGradient(0, -fs / 2, 0, fs / 2); tg.addColorStop(0, '#ffd0a0'); tg.addColorStop(.5, '#ff4a2a'); tg.addColorStop(1, '#8a0a0a');
        ctx.lineWidth = 5; ctx.strokeStyle = '#000'; ctx.strokeText('BARBANEGRA', 0, 0); ctx.fillStyle = tg; ctx.fillText('BARBANEGRA', 0, 0); ctx.restore();
        ctx.font = 'italic 13px Georgia, serif'; ctx.fillStyle = '#f0d8b0'; ctx.fillText('Terror de los Siete Mares', W / 2, cy + 44); ctx.globalAlpha = 1; }
      if (city.capBar > 0) { const bx = 16, by = top + 166, bwid = W - 32;
        ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.roundRect(bx - 3, by - 3, bwid + 6, 16, 6); ctx.fill();
        const g = ctx.createLinearGradient(bx, 0, bx + bwid, 0); g.addColorStop(0, '#8a0a0a'); g.addColorStop(1, '#ff3a2a'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(bx, by, bwid * city.capBar, 10, 5); ctx.fill();
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 14px system-ui'; ctx.fillStyle = '#000'; ctx.fillText(city.capDrain ? '☠ Capitán Barbanegra ☠ ?!' : '☠ Capitán Barbanegra ☠', W / 2 + 1, by - 11); ctx.fillStyle = '#ffb08a'; ctx.fillText(city.capDrain ? '☠ Capitán Barbanegra ☠ ?!' : '☠ Capitán Barbanegra ☠', W / 2, by - 12); }
    }
    // banner
    if (bannerT > 0) {
      ctx.globalAlpha = Math.min(1, bannerT * 2);
      const fs = bannerBig ? 30 : 18;
      ctx.textAlign = 'center'; ctx.font = `bold ${fs}px system-ui`;
      { const tw = ctx.measureText(banner).width; if (tw > W - 24) ctx.font = `bold ${Math.floor(fs * (W - 24) / tw)}px system-ui`; } // long messages shrink to fit
      ctx.fillStyle = '#000'; ctx.fillText(banner, W / 2 + 1, (cine ? H * 0.12 + 30 : top + (bossH ? 205 : 171)));
      ctx.fillStyle = bannerCol; ctx.fillText(banner, W / 2, (cine ? H * 0.12 + 29 : top + (bossH ? 204 : 170)));
      ctx.globalAlpha = 1;
    }
    // arrow pointing at an off-screen hero
    for (const h of heroes) {
      if (h.state === 'dead' || h.dormant || h.lurk || h.emerge) continue;
      const sx = (h.x - camX) * ZOOM, sy = (h.y - camY) * ZOOM;
      if (sx > W - 10) {
        const ay = Math.max(60, Math.min(H - 60, sy));
        ctx.fillStyle = '#ff5a3c';
        ctx.beginPath(); ctx.moveTo(W - 8, ay); ctx.lineTo(W - 24, ay - 10); ctx.lineTo(W - 24, ay + 10); ctx.closePath(); ctx.fill();
      }
      if (sx < 10) {
        const ay = Math.max(60, Math.min(H - 60, sy));
        ctx.fillStyle = '#ff5a3c';
        ctx.beginPath(); ctx.moveTo(8, ay); ctx.lineTo(24, ay - 10); ctx.lineTo(24, ay + 10); ctx.closePath(); ctx.fill();
      }
    }
    if (joy.active) {
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 50, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.beginPath(); ctx.arc(joy.ox + joy.x * 50, joy.oy + joy.y * 50, 22, 0, Math.PI * 2); ctx.fill();
    }
  }

  const lightCv = document.createElement('canvas');
  const lctx = lightCv.getContext('2d');
  function drawLighting(camX, camY, vw, vh) {
    if (tmap() && tmap().flatLight) { ctx.globalCompositeOperation = 'lighter'; for (const t of torches) if (t.lit && t.x > camX - 60 && t.x < camX + vw + 60 && t.y > camY - 60 && t.y < camY + vh + 60) { const g = ctx.createRadialGradient(t.x, t.y - 8, 0, t.x, t.y - 8, 50); g.addColorStop(0, 'rgba(255,140,40,.18)'); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(t.x, t.y - 8, 50, 0, Math.PI * 2); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; return; } // (a map with no darkness skips the whole light layer)
    const LW = Math.ceil(vw / 2), LH = Math.ceil(vh / 2);
    if (lightCv.width !== LW || lightCv.height !== LH) { lightCv.width = LW; lightCv.height = LH; }
    lctx.globalCompositeOperation = 'source-over';
    lctx.clearRect(0, 0, LW, LH);
    lctx.fillStyle = tmap() && tmap().light ? tmap().light() : mode === 'dungeon' && bigD ? 'rgba(0,0,0,0)' : mode === 'endless' ? 'rgba(10,6,22,0.5)' : mode === 'kingdom' ? 'rgba(14,12,40,0.34)' : mode === 'arena' ? 'rgba(30,20,10,0.12)' : mode === 'barena' ? 'rgba(30,20,10,0.04)' : `rgba(8,4,14,${Math.max(0.45, 0.8 - torches.length * 0.06)})`;
    lctx.fillRect(0, 0, LW, LH);
    lctx.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a) => {
      const sx = (x - camX) / 2, sy = (y - camY) / 2, sr = r / 2;
      const g = lctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      lctx.fillStyle = g; lctx.beginPath(); lctx.arc(sx, sy, sr, 0, Math.PI * 2); lctx.fill();
    };
    if (mode === 'dstown') hole(DT_FX, DT_FY - 8, 170, .95);
    if (mode === 'dtavern') { hole(1.9 * 32, 5.6 * 32, 150, .95); hole(dragon.x, dragon.y - 6, 70, .5); }
    if (dgOn() && city && city.gb) { hole(dragon.x, dragon.y - 4, 125, .95); for (const a of city.gb.al) if (!a.dead) hole(a.x, a.y - 6, 62, .75); }
    if (mode === 'dstory' && city && city.ds) { const S = city.ds; if (!S.hatched) { const gl = Math.min(1, Math.max(0, S.t - 1.4) / 5.2 * 1.3); hole(DS_EX, DS_EY - 8, 34 + 60 * gl, .35 + .6 * gl); } else hole(dragon.x, dragon.y - 4, 92, .95); for (const h of heroes) if (h.dsf && !h.hidden) hole(h.x, h.y - 8, 130, .95); if (S.torch && !S.torch.got) hole(S.torch.x, S.torch.y - 6, 70, .8); if (S.pk > 0) hole(DS_PX, DS_PY, 40 + 100 * S.pk, .9 * S.pk); for (const f of S.fb || []) hole(f.x, f.y - 8, 60, .85); for (const o of S.orbs || []) hole(o.x, o.y - o.z - 4, o.fire ? 50 : 26, o.fire ? .8 : .6); for (const h of heroes) if (h.dsr && h.cb > 0) hole(h.x + (h.face || -1) * 8, h.y - 8, 40 + 30 * Math.min(1, h.cb / 1.5), .8); }
    if (mode === 'jester') { const dk = city && city.jt ? city.jt.dk : 0; hole(dragon.x, dragon.y, city && city.jt && city.jt.show && !city.jt.showDone ? 52 : 150 - dk * 18, city && city.jt && city.jt.show && !city.jt.showDone ? .4 : .92); const J = city && city.jt; if (J && J.cpDone && !J.show) hole(JE_FIG[0] * TILE, JE_FIG[1] * TILE - 20, 80, .2); if (J && J.showDone) hole(JE_EXIT[0] * TILE, JE_EXIT[1] * TILE, 70, .8); if (J && J.show && !J.showDone) jeShowHoles(hole); hole(38.6 * TILE, 10.8 * TILE - 16, 82 + Math.sin(performance.now() / 85) * 5, .62); if (J && J.dk > .02) jesterWallLight(lctx, camX, camY, vw, vh, J.dk); } else hole(dragon.x, dragon.y, 120, .85);
    if (mode === 'dungeon' && calm) for (const p of hubPortals()) hole(p.x * TILE, p.y * TILE, 70, .7);
    for (const m of minions) if (m.state !== 'dead') hole(m.x, m.y, 50, .5);
    if (mode === 'dungeon') hole(GOLD_X, GOLD_Y, 70, .6);
    for (const h of heroes) if (h.state !== 'dead') hole(h.x, h.y, 60, .7);
    for (const p of portals) hole(p.x, p.y, p.big ? 200 : 90, .9);
    for (const m of meteors) hole(m.x, m.y, 60, .7);
    for (const a of arrows) if (a.magic) hole(a.x, a.y, a.big ? 70 : 40, .5);
    for (const bl of blasts) hole(bl.x, bl.y, 160, 1);
    if (tmap() && tmap().holes) tmap().holes(hole);
    if (mode !== 'dungeon') for (const p of palms) if (p.burn > 0) hole(p.x, p.y - 20, 90, .7);
    for (const h of heroes) if (h.type === 'sage' && h.state !== 'dead') hole(h.x, h.y - 30 - (h.descend || 0) * 90, 140, .8);
    if (mode !== 'dungeon') for (const r of houseRects) if (r.burn > 0) hole((r.x0 + r.x1 + 1) / 2 * TILE, r.y0 * TILE + 10, 120, .8);
    if (mode === 'dungeon' && (brazier.lit || brazier.heat > 0)) hole(BRAZ_X, BRAZ_Y - 10, brazier.lit ? 170 : 60 + brazier.heat * 100, .95);
    if (awake) hole(awake.x, awake.y, 120, .9);
    for (const t of torches) if (t.lit) { if (mode === 'jester') hole(t.x, t.y - 6, 78 + Math.sin(t.t * 13) * 4, .62); else hole(t.x, t.y - 6, 130 + Math.sin(t.t * 13) * 5, .95); } // here a torch lights only a little
    for (const b of barrels) if (b.burning > 0 && !b.dead) hole(b.x, b.y, 80, .8);
    if (mode === 'jester' && city && city.jt && city.jt.hat) { const H = city.jt.hat; hole(50 * TILE, 2.5 * TILE, 62, Math.min(.55, H.t * .4)); } // the cap and eyes in the last cell glow a little through the dark
    let n = 0;
    for (let i = 0; i < fire.length; i += 4) { const p = fire[i]; hole(p.x, p.y, 55, .5); if (++n > 40) break; }
    ctx.drawImage(lightCv, camX, camY, vw, vh);

    ctx.globalCompositeOperation = 'lighter';
    const glow = (x, y, r, a, c) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    };
    for (const t of torches) if (t.lit) glow(t.x, t.y - 8, 50, .18, '255,140,40');
    if (mode === 'dungeon' && chestOpen > 0 && gold >= 10) glow(GOLD_X, GOLD_Y - 8, 30, .15, '255,210,80');
    if (dragon.firing) glow(dragon.x + dragon.dirX * 30, dragon.y + dragon.dirY * 30, 70, .15, '255,140,40');
    ctx.globalCompositeOperation = 'source-over';
  }

