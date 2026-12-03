  // ===== Castillo Valdoro: the two Dragon-Hunter Brothers (boss of the first travel map) and the dragon's flight in =====
  // Valdo (sword) attacks; Doro (shield) stays between his brother and you, and soaks up some of the hits meant for him (60% of them). They reuse the Golden Knights' look
  // (type 'golden', flag `br`). When one falls, the other is struck by rage for a moment and then fights far harder.
  const BR_NAME = { bsword: 'Valdo', bshield: 'Doro' };
  const brPartner = h => heroes.find(o => o !== h && o.br);
  function brSetup(h, gv, enterTo) { // called when the brothers walk out of the castle gate
    const P = bossPool(BOSS_LV.city, 40);
    h.br = true; h.gv = gv; h.enterTo = enterTo; h.face = -1; h.dmg = bossDmgAt(BOSS_LV.city); h.cdA = 1.6 + Math.random();
    if (gv === 'bsword') { h.maxHp = h.hp = Math.round(P * .38); h.speed = 54; h.dmg *= 1.1; } // the attacker: fairly low life
    else { h.maxHp = h.hp = Math.round(P * .72); h.speed = 50; h.noSword = true; h.dmg *= .7; h.bashCd = 1.5; } // the shield-bearer: fairly high life
  }
  function brRage(h, from) { // the brother falls: 1.5 s of fury, then a much faster, stronger fighter
    h.rage = true; h.rageFx = 1.7; h.face = from.x < h.x ? -1 : 1; h.state = 'walk'; h.st = 0; h.vx = h.vy = 0; shake = Math.max(shake, .9); sfx('brazier'); if (navigator.vibrate) navigator.vibrate([40, 30, 80]);
    const sw = h.gv === 'bsword'; h.speed *= 1.175; h.gDmg = (h.gDmg || 1) * (sw ? 1.175 : 1.35); h.gAspd = (h.gAspd || 1) * (sw ? 1.225 : 1.15); h.fastT = 9999; h.noSword = false; h.dmg *= sw ? 1 : 1.15;
    floatTxt(h.x, h.y - 52, '¡¡' + (BR_NAME[from.gv] || 'HERMANO').toUpperCase() + '!!'); say(`${BR_NAME[h.gv]} está furioso`, '#ff7a5a', true);
    vfx.push({ kind: 'flash', x: h.x, y: h.y - 10, t: 0, max: .5, r: 120, col: '255,90,60' }); burst(h.x, h.y - 10, 30, [255, 90, 60]);
  }
  function brTick(h, dt) { // every frame, for each brother
    if (h.state === 'dead') return;
    if (h.hp <= 0) { killHero(h); return; } // (the shield may have been worn down while it soaked a hit)
    h.linkT = Math.max(0, (h.linkT || 0) - dt); h.bashCd = Math.max(0, (h.bashCd || 0) - dt);
    if (h.rageFx > 0) { h.rageFx -= dt; shake = Math.max(shake, .45); if (Math.random() < .35) vfx.push({ kind: 'flash', x: h.x, y: h.y - 10, t: 0, max: .25, r: 70 + Math.random() * 40, col: '255,80,50' }); if (Math.random() < .8) sparks.push({ x: h.x + (Math.random() - .5) * 18, y: h.y - Math.random() * 26, vx: (Math.random() - .5) * 60, vy: -60 - Math.random() * 60, life: 0, max: .5, col: [255, 90 + Math.random() * 80 | 0, 50] }); }
    if (h.rage && Math.random() < .25) sparks.push({ x: h.x + (Math.random() - .5) * 14, y: h.y - 4, vx: 0, vy: -50, life: 0, max: .5, col: [255, 110, 50] });
    if (!h.rage && h.spawnSeen) { const p = brPartner(h); if (p && p.state === 'dead') brRage(h, p); }
    if (!h.spawnSeen) { const p = brPartner(h); if (p) h.spawnSeen = true; }
  }
  function brTaken(h, amt) { // null = the normal damage; a number = what it takes instead
    if (h.rageFx > 0) return 0; // it cannot be hurt while it screams
    if (h.gv === 'bsword' && !h.rage) {
      const s = brPartner(h);
      if (s && s.state !== 'dead' && !s.rage && Math.hypot(s.x - h.x, s.y - h.y) < 95 && Math.random() < .5) { // Doro takes it: 60% of that damage
        s.hp -= amt * .6; s.hurtFlash = .15; s.linkT = .3; if (Math.random() < .3) sparks.push({ x: s.x + s.face * 8, y: s.y - 8, vx: (Math.random() - .5) * 80, vy: -50, life: 0, max: .3, col: [255, 226, 130] });
        return 0;
      }
    }
    return null;
  }
  // the shield-bearer stands between his brother and you; returns [vx, vy] (or null to fight like a normal knight)
  function brShieldMove(h, tg, dist) {
    const p = brPartner(h); if (!p || p.state === 'dead' || h.rage || !tg) return null;
    const ux = tg.x - p.x, uy = tg.y - p.y, ul = Math.hypot(ux, uy) || 1, px = p.x + ux / ul * 26, py = p.y + uy / ul * 26, ex = px - h.x, ey = py - h.y, el = Math.hypot(ex, ey);
    if (dist < 24 && h.bashCd <= 0) { h.state = 'windup'; h.st = 0; return [0, 0]; }
    if (el > 5) return [ex / el * h.speed * 1.25 * Math.min(1, el / 20), ey / el * h.speed * 1.25 * Math.min(1, el / 20)];
    return [0, 0];
  }
  function brBash(h) { // the shield's blow: a shove
    h.bashCd = 2.6; const d = dragon; if (!d.dead && Math.hypot(d.x - (h.x + h.face * 10), d.y - h.y) < 30) nudge(d, d.x - h.x, d.y - h.y || .01, 260, .18); shake = Math.max(shake, .2);
  }
  function brDress(h) { // the colours of Valdoria over the golden armour: a crimson cape, a tabard with the gold crown, pauldrons, a circlet and a long plume
    const t = h.t || 0, sw = Math.sin(t * 5) * 1.5 + Math.min(3, Math.hypot(h.vx || 0, h.vy || 0) / 18), sword = h.gv === 'bsword';
    ctx.save(); ctx.translate(h.x, h.y - (h.jumpH || 0)); ctx.scale(h.face || 1, 1);
    ctx.fillStyle = '#7a1020'; ctx.beginPath(); ctx.moveTo(-4, -6); ctx.quadraticCurveTo(-11 - sw, 2, -10 - sw, 11); ctx.lineTo(-3, 10); ctx.lineTo(-1, -6); ctx.fill(); // cape
    ctx.strokeStyle = '#d4a020'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-10 - sw, 11); ctx.lineTo(-3, 10); ctx.stroke();
    ctx.fillStyle = '#9a1626'; ctx.fillRect(-4, -4, 8, 10.5); ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = .8; ctx.strokeRect(-4, -4, 8, 10.5); // tabard
    ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.moveTo(-2.6, 1.2); ctx.lineTo(-2.6, -1.8); ctx.lineTo(-1.3, -.4); ctx.lineTo(0, -2.4); ctx.lineTo(1.3, -.4); ctx.lineTo(2.6, -1.8); ctx.lineTo(2.6, 1.2); ctx.fill(); // the crown of Valdoria
    if (sword) { ctx.fillStyle = '#fff2b0'; ctx.fillRect(-.4, 1.6, .8, 3.6); ctx.fillRect(-1.4, 2.2, 2.8, .7); } else { ctx.fillStyle = '#fff2b0'; ctx.beginPath(); ctx.arc(0, 3.4, 1.3, 0, 6.3); ctx.fill(); }
    for (const px of [-6, 6]) { ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(px, -4, 3.2, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#9a1626'; ctx.fillRect(px - 3.2, -4.2, 6.4, 1.2); } // pauldrons
    ctx.fillStyle = '#d4a020'; ctx.fillRect(-5.6, -13, 11.2, 1.8); ctx.fillStyle = '#e8364f'; ctx.fillRect(2.6, -13.2, 2, 2.2); // circlet with a ruby
    const pc = sword ? ['#c81e30', '#ff5a5a'] : ['#2c64c4', '#7fb4ff'], wv = Math.sin(t * 6) * 1.2;
    for (const [c, k] of [[pc[0], 1], [pc[1], .55]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(-4, -24 * k - 2, -11 - wv, -19 * k - 2); ctx.quadraticCurveTo(-6, -17, 0, -15); ctx.fill(); }
    ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(-11 - wv, -19 - 2, 1.2, 0, 6.3); ctx.fill(); // the plume's gold tip
    ctx.restore();
  }
  function brDrawFx(h) { // in the world: the shield, the thread between them, the glow of rage
    if (h.state === 'dead') return; brDress(h); const t = h.t || 0, bash = h.state === 'windup' ? -3 : h.state === 'swing' ? 7 : 0;
    if (h.rageFx > 0) { // the scream: a red beam, rings that spread, and speed lines
      const q = 1 - h.rageFx / 1.7, pulse = 1 + Math.sin(t * 40) * .06; ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const bg = ctx.createLinearGradient(0, h.y - 190, 0, h.y + 6); bg.addColorStop(0, 'rgba(255,60,30,0)'); bg.addColorStop(1, `rgba(255,70,40,${.55 * Math.min(1, q * 4)})`); ctx.fillStyle = bg; ctx.fillRect(h.x - 15 * pulse, h.y - 190, 30 * pulse, 196);
      for (let k = 0; k < 3; k++) { const r = ((q * 2.2 + k / 3) % 1); ctx.strokeStyle = `rgba(255,90,50,${.7 * (1 - r)})`; ctx.lineWidth = 3 * (1 - r) + 1; ctx.beginPath(); ctx.ellipse(h.x, h.y + 6, 12 + r * 120, (12 + r * 120) * .45, 0, 0, 6.3); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(255,200,150,.7)'; ctx.lineWidth = 1.5; for (let k = 0; k < 14; k++) { const a = k * .449 + t * 3, r0 = 26 + (t * 90 + k * 17) % 40; ctx.beginPath(); ctx.moveTo(h.x + Math.cos(a) * r0, h.y - 10 + Math.sin(a) * r0 * .7); ctx.lineTo(h.x + Math.cos(a) * (r0 + 22), h.y - 10 + Math.sin(a) * (r0 + 22) * .7); ctx.stroke(); }
      ctx.restore();
    }
    if (h.rage) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(h.x, h.y - 6, 2, h.x, h.y - 6, 38 + (h.rageFx > 0 ? 14 : 0)); g.addColorStop(0, `rgba(255,70,40,${.45 + Math.sin(t * 20) * .1})`); g.addColorStop(1, 'rgba(255,70,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 6, 44, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (h.gv === 'bshield' && !h.rage) {
      const p = brPartner(h); if (p && p.state !== 'dead' && h.linkT > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,226,130,${Math.min(1, h.linkT * 4)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(h.x, h.y - 10); ctx.lineTo(p.x, p.y - 10); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.translate(h.x + h.face * (10 + bash), h.y - 7); ctx.scale(h.face, 1); ctx.fillStyle = '#9a1626'; ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-6, -10); ctx.lineTo(6, -10); ctx.lineTo(6, 1); ctx.quadraticCurveTo(5.5, 8, 0, 11.5); ctx.quadraticCurveTo(-5.5, 8, -6, 1); ctx.closePath(); ctx.fill(); ctx.stroke(); // the tower shield of Valdoria
      ctx.fillStyle = '#2c64c4'; ctx.beginPath(); ctx.moveTo(-6, -2); ctx.lineTo(6, -6); ctx.lineTo(6, -3); ctx.lineTo(-6, 1); ctx.closePath(); ctx.fill(); // Doro's blue band
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.moveTo(-3, -4.5); ctx.lineTo(-3, -8); ctx.lineTo(-1.5, -6.4); ctx.lineTo(0, -8.8); ctx.lineTo(1.5, -6.4); ctx.lineTo(3, -8); ctx.lineTo(3, -4.5); ctx.fill(); ctx.fillStyle = '#fff2b0'; ctx.fillRect(-.6, 1, 1.2, 7); ctx.fillRect(-2.4, 2.4, 4.8, 1); ctx.restore(); // the crown and a sword
    }
  }
  function brHud(top) { // two small bars under the title, one per brother
    const bw = Math.min(W / 2 - 24, 150), y = top + 170; ctx.save(); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = 'bold 11px system-ui';
    for (const g of ['bsword', 'bshield']) {
      const o = heroes.find(q => q.br && q.gv === g); if (!o) continue; const left = g === 'bsword', x = left ? W / 2 - 6 - bw : W / 2 + 6, k = Math.max(0, o.hp / o.maxHp), dead = o.state === 'dead';
      ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.beginPath(); ctx.roundRect(x - 2, y - 2, bw + 4, 12, 6); ctx.fill();
      ctx.fillStyle = dead ? '#555' : o.rage ? '#ff5a3a' : left ? '#e8364f' : '#3f86e8'; ctx.beginPath(); ctx.roundRect(x, y, bw * (dead ? 0 : k), 8, 4); ctx.fill();
      ctx.fillStyle = '#000'; ctx.fillText((left ? '🗡️ ' : '🛡️ ') + BR_NAME[g] + (dead ? ' ✝' : ''), x + 1, y + 20); ctx.fillStyle = dead ? '#999' : o.rage ? '#ff9a7a' : '#ffe9a8'; ctx.fillText((left ? '🗡️ ' : '🛡️ ') + BR_NAME[g] + (dead ? ' ✝' : ''), x, y + 19);
    }
    ctx.restore();
  }
  // ---------- the dragon arrives flying: a slow glide down to the ground at the start of the map ----------
  function brIntro() { // (onEnter of the map)
    const d = dragon; if (d.x > 6 * TILE) return; city.brFly = { t: 0, x0: .1 * TILE, x1: d.x, y: d.y }; d.x = city.brFly.x0; d.flyH = 125; d.face = 1; cine = { t: 0, x: d.x + 40, y: d.y, len: 99 };
  }
  function brIntroUpdate(dt) {
    const F = city.brFly; if (!F) return; const d = dragon; F.t += dt; const T = 4.4, k = Math.min(1, F.t / T), e = 1 - (1 - k) * (1 - k);
    d.vx = d.vy = 0; d.firing = false; d.x = F.x0 + (F.x1 - F.x0) * e; d.y = F.y; d.flyH = k >= 1 ? 0 : 125 * Math.pow(1 - e, 1.5) + Math.sin(F.t * 3) * 3 * (1 - k); d.face = 1;
    if (cine) { cine.x = d.x + 50; cine.y = d.y; }
    if (k < 1 && Math.random() < .5) smoke.push({ x: d.x - 8 - Math.random() * 10, y: d.y + 10 - d.flyH * .2, vx: -20, vy: -5, life: 0, max: .6, size: 3 + Math.random() * 3 });
    if (k >= 1) { city.brFly = null; d.flyH = 0; if (cine && !cine.spawned && !cine.gold) cine = null; burst(d.x, d.y + 8, 26, [205, 185, 140]); shake = Math.max(shake, .3); sfx('brazier'); }
  }
