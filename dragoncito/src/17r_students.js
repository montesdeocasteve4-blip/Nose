  // ===== Castle of Magic students: every apprentice has its own spell. Bolt (plain rays), Beast (turns into an animal and charges), Telekinesis (lifts things and throws them), Portal (pops next to you, hits and flees) =====
  const ST_KINDS = ['bolt', 'beast', 'telek', 'portal'], ST_ROBE = { bolt: '', beast: '#2f8a4a', telek: '#7a3ab0', portal: '#1f9aa0' }, ST_ANIMAL = [0, 1, 2]; // wolf, boar, fox
  let stN = 0;
  function stDrawAnimal(c, kind, t, sc) { // a little drawn animal facing right (feet at y=0)
    const col = [['#7a828e', '#4a5058', '#cfd4da'], ['#7a5236', '#4a2e1c', '#f0e6d0'], ['#e0802a', '#a8501a', '#fff4e0']][kind], run = Math.sin(t * 16) * 2.2; c.save(); c.scale(sc || 1, sc || 1); c.lineJoin = 'round'; c.strokeStyle = '#1a1018'; c.lineWidth = .9;
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 1, 11, 3, 0, 0, 6.3); c.fill();
    c.fillStyle = col[1]; for (const [lx, ph] of [[-6, 1], [-3, -1], [4, 1], [7, -1]]) c.fillRect(lx + run * ph * .5, -6, 2.4, 6);
    c.fillStyle = col[0]; c.beginPath(); c.ellipse(0, -9, kind === 1 ? 10 : 9, kind === 1 ? 6.5 : 5, 0, 0, 6.3); c.fill(); c.stroke();
    c.fillStyle = kind === 2 ? col[0] : col[1]; c.beginPath(); c.moveTo(-8, -10); c.quadraticCurveTo(-15, -12 + run * .5, -14, -5 - run * .4); c.quadraticCurveTo(-11, -9, -7, -7); c.closePath(); c.fill(); c.stroke(); if (kind === 2) { c.fillStyle = col[2]; c.beginPath(); c.arc(-13.2, -6, 2.2, 0, 6.3); c.fill(); }
    c.fillStyle = col[0]; c.beginPath(); c.ellipse(9, -11, 5, 4.2, -.15, 0, 6.3); c.fill(); c.stroke(); c.fillStyle = col[1]; c.beginPath(); c.moveTo(6, -14); c.lineTo(7.5, -19); c.lineTo(10, -14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = col[2]; c.beginPath(); c.ellipse(12.4, -9.6, 2.4, 1.8, 0, 0, 6.3); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(13.6, -10.2, .9, 0, 6.3); c.fill(); c.fillStyle = '#ffd34a'; c.fillRect(9.4, -12.4, 1.4, 1.2);
    if (kind === 1) { c.fillStyle = '#f6f0dc'; c.beginPath(); c.moveTo(11.5, -8.6); c.lineTo(14.5, -12); c.lineTo(13, -8); c.closePath(); c.fill(); c.stroke(); }
    c.restore();
  }
  function stFree(x, y) { return !solidAt(x, y) && x > 8 * TILE; }
  function stUpdate(dt) {
    if (!city || city.map !== 'school' || city.vk && city.vk.ph !== 0 && city.vk.ph !== 2) return; const d = dragon, safe = d.dead || d.fly || d.inv > 0;
    if (!city.master && d.x > 50 * TILE) { // one strong teacher guards the way to the throne hall
      city.master = true; spawnHero('apprentice', 57 * TILE, 5.5 * TILE); const m = heroes[heroes.length - 1], HP = bossPool(BOSS_LV.school || 12, 20);
      Object.assign(m, { sp: 'master', robe: '#b02a3a', title: 'Maestra Ignis', maxHp: HP, hp: HP, dmg: vkDmg(.8), speed: 34, stt: 2, mini: true }); if (city.vk) vkDlg('Maestra Ignis', 'Alto ahí. Nadie ve al director sin pasar por mi examen.', 3.4);
    }
    for (const h of heroes) {
      if (h.type !== 'apprentice' || h.state === 'dead' || h.state === 'down' || h.dormant || h.watcher) { if (h.stHide && (h.state === 'dead' || h.state === 'down')) h.stHide = false; continue; }
      if (!h.sp) { h.sp = ST_KINDS[stN++ % 4]; if (ST_ROBE[h.sp]) h.robe = ST_ROBE[h.sp]; h.stt = 1.5 + Math.random() * 2.5; h.sp0 = h.speed; h.animal = ST_ANIMAL[Math.floor(Math.random() * 3)]; }
      if (h.sp === 'bolt') continue;
      if (h.sp === 'master') { // strong spells: a rain of fire, a line of ice and a storm of lightning
        h.cd = Math.max(h.cd || 0, 4); h.stt -= dt; const R = city.vk, dd = Math.hypot(d.x - h.x, d.y - h.y);
        if (h.stt <= 0 && dd < 420 && R) { h.stt = 2.6 + Math.random() * 1.2; const z = (k, x, y, r, dl) => R.zones.push({ k, x, y, r, t: -dl, dmg: vkDmg(.8), hit: false }), r = Math.random(); burst(h.x, h.y - 14, 18, [255, 160, 90]); vkSnd('warn');
          if (r < .4) { z('fire', d.x, d.y, 36, .9); for (let i = 0; i < 5; i++) { const a = Math.random() * 6.283, rr = 50 + Math.random() * 110; z('fire', d.x + Math.cos(a) * rr, d.y + Math.sin(a) * rr * .7, 34, .9 + i * .15); } }
          else if (r < .7) { const a0 = Math.atan2(d.y - h.y, d.x - h.x); for (const da of [-.3, .3]) for (let i = 0; i < 6; i++) z('ice', h.x + Math.cos(a0 + da) * (36 + i * 42), h.y + Math.sin(a0 + da) * (36 + i * 42), 24, .9 + i * .07); }
          else for (let i = 0; i < 4; i++) z('volt', d.x + (Math.random() - .5) * 80, d.y + (Math.random() - .5) * 60, 30, .7 + i * .35); }
        continue;
      }
      const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; h.stt -= dt; if (h.state === 'aim') h.state = 'walk'; h.cd = Math.max(h.cd || 0, 4); // (only the bolt students shoot)
      if (h.sp === 'beast') {
        if (h.beast > 0) {
          h.beast -= dt; h.speed = 0; h.face = dx < 0 ? -1 : 1; const sp = (h.sp0 || 46) * 2.6 * dt, nx = h.x + dx / dist * sp, ny = h.y + dy / dist * sp; if (stFree(nx, h.y)) h.x = nx; if (stFree(h.x, ny)) h.y = ny; h.bc = (h.bc || 0) - dt;
          if (dist < 20 && !safe && h.bc <= 0) { h.bc = 1.1; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.4 }); nudge(d, dx, dy, 180, .12); burst(d.x, d.y - 6, 8, [255, 200, 120]); }
          if (h.beast <= 0) { h.stHide = false; h.speed = h.sp0 || 46; burst(h.x, h.y - 8, 14, [190, 140, 255]); h.stt = 4 + Math.random() * 2; }
        } else if (h.stt <= 0 && dist < 360) { h.beast = 3.5; h.stHide = true; burst(h.x, h.y - 8, 16, [120, 255, 150]); sfx('claw'); }
      } else if (h.sp === 'telek') {
        if (h.lift > 0) { h.lift -= dt; if (h.lift <= 0) { const a0 = Math.atan2(dy, dx); for (let i = -1; i <= 1; i++) { const a = a0 + i * .22; arrows.push({ x: h.x, y: h.y - 22, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, life: 0, dmg: h.dmg * buffMul(h) * .8, rock: true }); } sfx('claw'); h.stt = 4 + Math.random() * 2; } }
        else if (h.stt <= 0 && dist < 380) { h.lift = 1.1; burst(h.x, h.y - 22, 10, [190, 140, 255]); }
      } else if (h.sp === 'portal') {
        if (h.ps) {
          h.pt += dt;
          if (h.ps === 1 && h.pt > .4) { const tx = d.x - (d.face || 1) * 22, ty = d.y; if (stFree(tx, ty)) { burst(h.x, h.y - 8, 12, [90, 230, 230]); h.x = tx; h.y = ty; burst(h.x, h.y - 8, 12, [90, 230, 230]); } h.ps = 2; h.pt = 0; }
          else if (h.ps === 2 && h.pt > .3) { if (!safe && Math.hypot(d.x - h.x, d.y - h.y) < 40) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.3 }); nudge(d, d.x - h.x, d.y - h.y || .01, 200, .12); } h.ps = 3; h.pt = 0; }
          else if (h.ps === 3 && h.pt > .3) { burst(h.x, h.y - 8, 12, [90, 230, 230]); if (stFree(h.ox, h.oy)) { h.x = h.ox; h.y = h.oy; } burst(h.x, h.y - 8, 12, [90, 230, 230]); h.ps = 0; h.stt = 3.5 + Math.random() * 2; }
        } else if (h.stt <= 0 && dist < 320) { h.ps = 1; h.pt = 0; h.ox = h.x; h.oy = h.y; burst(h.x, h.y - 8, 10, [90, 230, 230]); }
      }
    }
  }
  function stWorld(time) { // the things the students lift, and their animal forms
    if (!city || city.map !== 'school') return;
    for (const h of heroes) {
      if (h.type !== 'apprentice' || !h.sp || h.state === 'dead') continue;
      if (h.lift > 0) for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.094; ctx.save(); ctx.translate(h.x + Math.cos(a) * 16, h.y - 24 + Math.sin(a) * 5); ctx.rotate(a); ctx.fillStyle = '#a82a3a'; ctx.strokeStyle = '#2a0a10'; ctx.lineWidth = 1; ctx.fillRect(-5, -3.5, 10, 7); ctx.strokeRect(-5, -3.5, 10, 7); ctx.restore(); }
      if (h.ps === 1) { ctx.save(); ctx.strokeStyle = 'rgba(90,230,230,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(h.x, h.y - 8, 7 + Math.sin(time * 20) * 1.5, 12, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
      if (h.stHide) { ctx.save(); ctx.translate(h.x, h.y + 8); ctx.scale(h.face || 1, 1); stDrawAnimal(ctx, h.animal | 0, time, 1.3); ctx.restore(); }
    }
  }
