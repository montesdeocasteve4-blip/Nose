  // ---------- The rival map: the world around him, the sword thrower and the chain guard ----------
  function drawRivalWorld(time) {
    const V = view || { x: 0, y: 0, w: COLS * TILE, h: ROWS * TILE };
    if (city.redK > 0) { ctx.fillStyle = `rgba(120,0,0,${city.redK * .35})`; ctx.fillRect(V.x, V.y, V.w, V.h); }
    for (const b of city.bolts || []) { ctx.strokeStyle = `rgba(255,220,180,${1 - b.t / .25})`; ctx.lineWidth = 3; ctx.beginPath(); let x = b.x, y = V.y; ctx.moveTo(x, y); while (y < b.y) { y += 20 + Math.random() * 20; x += (Math.random() - .5) * 30; ctx.lineTo(x, y); } ctx.stroke(); }
    const SU = city.sun; if (SU) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(SU.x, SU.y, 4, SU.x, SU.y, SU.r * 2.2); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.3, 'rgba(255,200,80,.95)'); g.addColorStop(.6, 'rgba(255,90,20,.6)'); g.addColorStop(1, 'rgba(160,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(SU.x, SU.y, SU.r * 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,230,160,.8)'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(SU.x, SU.y, SU.r * (1.2 + k * .3), time * (2 + k) + k, time * (2 + k) + k + 2.2); ctx.stroke(); } // flaming rings around it
      for (let k = 0; k < 4; k++) { const a = time * 3 + k * 1.6; ctx.strokeStyle = 'rgba(255,240,200,.7)'; ctx.lineWidth = 2; ctx.beginPath(); let x = SU.x, y = SU.y; ctx.moveTo(x, y); for (let j = 0; j < 6; j++) { x += Math.cos(a) * 30 + (Math.random() - .5) * 24; y += Math.sin(a) * 30 + (Math.random() - .5) * 24; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); } // arcs of lightning
    for (const m of city.rainM || []) { const k = Math.min(1, m.t / .8); if (!m.hit) { ctx.fillStyle = `rgba(0,0,0,${.2 + k * .35})`; ctx.beginPath(); ctx.ellipse(m.x, m.y + 3, 6 + k * 16, 3 + k * 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,60,30,${.6 * k})`; ctx.lineWidth = 1.5; ctx.stroke();
        const fy = m.y - (1 - k) * 420, fx = m.x - (1 - k) * 60; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14); g.addColorStop(0, 'rgba(255,250,210,1)'); g.addColorStop(.5, 'rgba(255,150,40,.9)'); g.addColorStop(1, 'rgba(255,50,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, 14, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,140,40,.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 30, fy - 90); ctx.stroke(); ctx.restore(); } }
    if (city.flashW > 0) { ctx.fillStyle = `rgba(255,250,230,${city.flashW * .8})`; ctx.fillRect(V.x, V.y, V.w, V.h); }
 // the rubble at the entrance, the falling rocks, the divine flames, the glitter of the hoard
    for (let k = 0; k < 18; k++) { const tw = Math.sin(time * 3 + k * 2.3); if (tw > .75) { const sx = (61 + hash(k, 21) * 21.5) * TILE, sy = (1.4 + hash(k, 22) * 13.4) * TILE; ctx.fillStyle = `rgba(255,250,210,${(tw - .75) * 4})`; ctx.fillRect(sx - .8, sy - 3, 1.6, 6); ctx.fillRect(sx - 3, sy - .8, 6, 1.6); } } // the gold glitters
    { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(71.5 * TILE, 7 * TILE, 10, 71.5 * TILE, 7 * TILE, 9 * TILE); g.addColorStop(0, 'rgba(255,230,170,.16)'); g.addColorStop(1, 'rgba(255,230,170,0)'); ctx.fillStyle = g; ctx.fillRect(60 * TILE, 0, 24 * TILE, 16 * TILE); ctx.restore(); } // light from the hole in the ceiling
    for (const b of city.boulders || []) { if (b.t < 0) continue; const k = Math.min(1, b.t / .5), y = b.y - (1 - k * k) * 420; // a huge boulder: shadow first, then the rock
      if (k < 1) { ctx.fillStyle = `rgba(0,0,0,${.15 + k * .35})`; ctx.beginPath(); ctx.ellipse(b.x, b.y + b.r * .5, b.r * (.4 + k * .6), b.r * .3 * (.4 + k * .6), 0, 0, Math.PI * 2); ctx.fill(); }
      const g = ctx.createRadialGradient(b.x - b.r * .35, y - b.r * .4, 4, b.x, y, b.r * 1.1); g.addColorStop(0, '#9a928a'); g.addColorStop(.6, '#6a625a'); g.addColorStop(1, '#3a342e'); ctx.fillStyle = g; ctx.beginPath();
      for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, rr = b.r * (.86 + hash(i, b.r) * .22); i ? ctx.lineTo(b.x + Math.cos(a) * rr, y + Math.sin(a) * rr * .85) : ctx.moveTo(b.x + Math.cos(a) * rr, y + Math.sin(a) * rr * .85); } ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(20,16,12,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x - b.r * .4, y - b.r * .2); ctx.lineTo(b.x - b.r * .05, y + b.r * .1); ctx.lineTo(b.x + b.r * .3, y - b.r * .05); ctx.moveTo(b.x - b.r * .05, y + b.r * .1); ctx.lineTo(b.x + .1 * b.r, y + b.r * .5); ctx.stroke(); // cracks
      ctx.fillStyle = 'rgba(80,110,60,.6)'; ctx.beginPath(); ctx.ellipse(b.x + b.r * .3, y - b.r * .6, b.r * .3, b.r * .1, 0, 0, Math.PI * 2); ctx.fill(); }
    const ES = city.elderSay, EH = city.elder; if (ES && EH && EH.headX !== undefined) { const a = Math.min(1, ES.t * 5);
      if (ES.big) { /* big shouts are drawn on the screen */ } else if (false) { const sc2 = 1 + Math.max(0, .25 - ES.t) * 3, jx = Math.sin(ES.t * 60) * 2; ctx.save(); ctx.globalAlpha = a; ctx.translate(EH.headX + jx, EH.headY - 50); ctx.scale(sc2, sc2); let fs = 34; ctx.font = `bold ${fs}px Georgia, serif`; const full = ctx.measureText(ES.txt).width, maxW = (view ? view.w : 400) * .92; if (full > maxW) { fs = Math.floor(fs * maxW / full); ctx.font = `bold ${fs}px Georgia, serif`; } const shownB = ES.txt.slice(0, typedLen(ES)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 7; ctx.strokeStyle = '#000'; const ox = (view ? Math.max(view.x + ctx.measureText(ES.txt).width / 2 + 6, Math.min(view.x + view.w - ctx.measureText(ES.txt).width / 2 - 6, EH.headX)) : EH.headX) - EH.headX, pad = ctx.measureText(ES.txt).width / 2 - ctx.measureText(shownB).width / 2; ctx.textAlign = 'left'; const x0 = ox - ctx.measureText(ES.txt).width / 2; ctx.strokeText(shownB, x0, 0); const g = ctx.createLinearGradient(0, -18, 0, 18); g.addColorStop(0, '#ffb070'); g.addColorStop(1, '#c80a0a'); ctx.fillStyle = g; ctx.fillText(shownB, x0, 0); ctx.restore(); }
      else { ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold 16px Georgia, serif'; const tw = ctx.measureText(ES.txt).width + 24, bx = EH.headX - tw / 2, by = EH.headY - 74, shown = ES.txt.slice(0, typedLen(ES)); ctx.fillStyle = 'rgba(15,5,5,.9)'; ctx.beginPath(); ctx.roundRect(bx, by, tw, 30, 8); ctx.fill(); ctx.strokeStyle = '#c83a1a'; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(EH.headX - 6, by + 30); ctx.lineTo(EH.headX, by + 40); ctx.lineTo(EH.headX + 6, by + 30); ctx.fillStyle = 'rgba(15,5,5,.9)'; ctx.fill(); ctx.fillStyle = '#ffd8b0'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(shown, bx + 12, by + 15); ctx.restore(); } }
    for (const r of city.falls || []) { if (r.t < 0) continue; const k = Math.min(1, r.t / .6); if (!r.hit) { ctx.fillStyle = `rgba(0,0,0,${.2 + k * .35})`; ctx.beginPath(); ctx.ellipse(r.x, r.y + 4, 8 + k * 10, 4 + k * 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,60,40,${.5 * k})`; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#7a7268'; ctx.beginPath(); ctx.ellipse(r.x, r.y - (1 - k) * 260, 12, 9, r.t * 5, 0, Math.PI * 2); ctx.fill(); } else { ctx.globalAlpha = Math.max(0, 1 - (r.t - .6) / .8); ctx.fillStyle = '#6a625a'; ctx.beginPath(); ctx.ellipse(r.x, r.y + 2, 13, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; } }
    const D = city.divine; if (D) { const k = Math.min(1, D.t / 5.6);
      if (!D.boom) { ctx.fillStyle = `rgba(255,60,20,${.08 + k * .2 + Math.sin(time * (6 + k * 14)) * .05})`; ctx.beginPath(); ctx.arc(D.x, D.y, D.r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,90,40,${.5 + k * .5})`; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.arc(D.x, D.y, D.r * k, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,200,120,.6)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = 'bold 30px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 5; ctx.strokeStyle = '#000'; const left = Math.max(0, 5.6 - D.t).toFixed(1); ctx.strokeText(left, D.x, D.y); ctx.fillStyle = '#ffd34a'; ctx.fillText(left, D.x, D.y);
        if (D.t > 2.6) { const q = (D.t - 2.6) / 3, by = D.y - 600 * (1 - q), rr = 30 + q * 50; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(D.x, by, 2, D.x, by, rr * 1.6); g.addColorStop(0, 'rgba(255,255,230,1)'); g.addColorStop(.35, 'rgba(255,180,50,.95)'); g.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(D.x, by, rr * 1.6, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } } // the great fireball comes down
      else { const q = Math.min(1, (D.t - 5.6) / 1.4); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,190,90,${.6 * (1 - q)})`; ctx.beginPath(); ctx.arc(D.x, D.y, D.r * (.8 + q * .3), 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
  }
  function updateChainGuard(h, dt, tg, dx, dy, dist) { // pulls you in with his chains, then a sword cut; or a whip of chains
    const d = dragon; h.cdPull = Math.max(0, h.cdPull - dt); h.cdWhip = Math.max(0, h.cdWhip - dt); let tvx = 0, tvy = 0;
    const tip = () => ({ x: h.x + Math.cos(h.ca) * h.len, y: h.y - 6 + Math.sin(h.ca) * h.len });
    switch (h.state) {
      case 'walk':
        if (!tg) break; h.face = dx > 0 ? 1 : -1;
        if (h.cdPull <= 0 && dist > 70 && dist < 210 && !d.fly) { h.state = 'pullWind'; h.st = 0; h.ca = Math.atan2(dy + 6, dx); break; }
        if (h.cdWhip <= 0 && dist < 95) { h.state = 'whipWind'; h.st = 0; h.ca = Math.atan2(dy, dx); break; }
        if (dist > 55) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
        break;
      case 'pullWind': if (h.st > .6) { h.state = 'pullThrow'; h.st = 0; h.len = 0; } break;
      case 'pullThrow': { h.len += 560 * dt; const p = tip();
        if (!d.dead && !d.fly && Math.hypot(d.x - p.x, d.y - p.y) < 20) { h.state = 'pulling'; h.st = 0; sfx('hit'); shake = .25; }
        else if (h.len > 230 || solidAt(p.x, p.y)) { h.state = 'pullBack'; h.st = 0; } break; }
      case 'pulling': { const ax = h.x - d.x, ay = h.y - d.y, al = Math.hypot(ax, ay) || 1; h.ca = Math.atan2(-ay - 6, -ax); h.len = al;
        const nx = d.x + ax / al * 300 * dt, ny = d.y + ay / al * 300 * dt; if (!solidAt(nx, ny)) { d.x = nx; d.y = ny; } d.vx = d.vy = 0;
        if (al < 30 || h.st > 1.4) { h.state = 'slashWind'; h.st = 0; h.len = 0; } break; }
      case 'slashWind': if (h.st > .25) { h.state = 'slash'; h.st = 0;
          if (Math.hypot(d.x - h.x, d.y - h.y) < 44 && d.inv <= 0) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * 1.8 }); nudge(d, d.x - h.x || 1, d.y - h.y, 220, .12); }
          vfx.push({ kind: 'crescent', x: h.x + h.face * 10, y: h.y - 4, face: h.face, t: 0, max: .35, seed: Math.random() }); sfx('claw'); } break;
      case 'slash': if (h.st > .5) { h.state = 'walk'; h.st = 0; h.cdPull = 6; } break;
      case 'pullBack': h.len = Math.max(0, (h.len || 0) - 700 * dt); if (h.len <= 0) { h.state = 'walk'; h.st = 0; h.cdPull = 3.5; } break;
      case 'whipWind': if (h.st > .5) { h.state = 'whip'; h.st = 0; h.hitW = false; } break;
      case 'whip': { const k = Math.min(1, h.st / .3), a = h.ca - 1.3 + 2.6 * k; h.wa = a;
        if (!h.hitW && !d.dead && d.inv <= 0) { const ox = d.x - h.x, oy = d.y - h.y, od = Math.hypot(ox, oy); let da = Math.atan2(oy, ox) - a; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (od < 104 && Math.abs(da) < .35) { h.hitW = true; hurtDragon({ x: h.x, y: h.y, dmg: h.dmg }); } }
        if (h.st > .45) { h.state = 'walk'; h.st = 0; h.cdWhip = 3; } break; }
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
  }
  function drawChainGuard(h) { // a soldier gone half rebel: red mohawk, torn bandana, scar, one spiked pauldron, ragged cape, a rusty broadsword
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c;
    ctx.save(); ctx.translate(h.x, h.y); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.5);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 11, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face * 1.35, 1.35); if (dead) { ctx.translate(0, 7); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -7); }
    const mv = Math.hypot(h.vx, h.vy) > 6, step = mv ? Math.sin(h.t * 10) * 1.8 : 0, wav = Math.sin(h.t * 6);
    ctx.fillStyle = C('#5a1a1a'); ctx.beginPath(); ctx.moveTo(-3, -7); ctx.lineTo(-8 - wav, 6); ctx.lineTo(-6.5, 4.5); ctx.lineTo(-5.5 - wav * .5, 7.5); ctx.lineTo(-4, 5); ctx.lineTo(-2.5, 7); ctx.lineTo(1, -6); ctx.closePath(); ctx.fill(); // ragged cape
    ctx.fillStyle = C('#3a3028'); ctx.fillRect(-3.5 + step, 2, 3, 7); ctx.fillRect(.5 - step, 2, 3, 7);
    ctx.fillStyle = C('#2a1a10'); ctx.fillRect(-4 + step, 8, 4, 2.2); ctx.fillStyle = C('#5a5e66'); ctx.fillRect(.2 - step, 8, 4, 2.2); // mismatched boots
    ctx.fillStyle = C('#6a6e78'); ctx.beginPath(); ctx.roundRect(-5, -7, 10, 10, 3); ctx.fill(); // chainmail
    ctx.fillStyle = 'rgba(30,30,40,.45)'; for (let yy = -6; yy < 2; yy += 2) for (let xx = -4; xx < 4; xx += 2) ctx.fillRect(xx + (yy % 4 ? 1 : 0), yy, 1, 1);
    ctx.fillStyle = C('#4a2e1a'); ctx.beginPath(); ctx.roundRect(-5, -7, 4, 10, 2); ctx.fill(); ctx.beginPath(); ctx.roundRect(1.5, -7, 3.5, 10, 2); ctx.fill(); // open leather vest
    ctx.strokeStyle = '#8a8e98'; ctx.lineWidth = 1.1; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(-3.5 + k * 1.8, -5 + k * 1.6, 1.1, .7, .6, 0, Math.PI * 2); ctx.stroke(); } // a chain across the chest
    ctx.fillStyle = C('#2a1a10'); ctx.fillRect(-5, 1, 10, 2); ctx.fillStyle = '#d8d0c0'; ctx.fillRect(-.8, .8, 2.2, 2.4); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-.4, 1.4, .5, .5); ctx.fillRect(.6, 1.4, .5, .5); // skull buckle
    ctx.fillStyle = C('#8a8e98'); ctx.beginPath(); ctx.arc(3.5, -6, 3.4, Math.PI, 0); ctx.fill(); ctx.fillStyle = C('#c8ccd4'); for (const sx of [1.2, 3.5, 5.8]) { ctx.beginPath(); ctx.moveTo(sx - .9, -8.6); ctx.lineTo(sx, -11.4); ctx.lineTo(sx + .9, -8.6); ctx.fill(); } // spiked pauldron
    ctx.fillStyle = C('#d8a880'); ctx.beginPath(); ctx.arc(.5, -11.5, 4.3, 0, Math.PI * 2); ctx.fill(); // head
    ctx.fillStyle = 'rgba(80,60,40,.45)'; for (const [sx, sy] of [[2, -9], [3, -9.6], [1, -8.8], [3.6, -10.2], [2.5, -8.4]]) ctx.fillRect(sx, sy, .6, .6); // stubble
    ctx.fillStyle = C('#c8302a'); for (let k = -3; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k - .8, -14.6); ctx.lineTo(k + .2, -18.4 + Math.abs(k) * .5); ctx.lineTo(k + 1, -14.6); ctx.fill(); } // red mohawk
    ctx.fillStyle = C('#a82020'); ctx.fillRect(-3.8, -14.2, 8.6, 1.9); ctx.beginPath(); ctx.moveTo(-3.6, -13.6); ctx.quadraticCurveTo(-7, -13 + wav, -9, -11 + wav * 1.5); ctx.lineTo(-8, -10.4 + wav); ctx.quadraticCurveTo(-6, -12, -3.6, -12.4); ctx.fill(); // torn bandana
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(2.5, -11.8, 1.3, 1.2); ctx.fillRect(1.6, -13, 2.8, .7); // angry eye and brow
    ctx.strokeStyle = '#9a4a40'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(2.2, -13.6); ctx.lineTo(4.2, -9.6); ctx.stroke(); // scar
    let ang = .4; if (h.state === 'slashWind') ang = -2; else if (h.state === 'slash') ang = 1.3; else if (mv) ang = .4 + Math.sin(h.t * 10) * .15;
    ctx.fillStyle = C('#d8a880'); ctx.fillRect(3.5, -5, 2.4, 6); ctx.strokeStyle = '#2a3a6a'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(3.8, -4); ctx.lineTo(5.6, -3); ctx.moveTo(3.8, -2.6); ctx.lineTo(5.6, -1.6); ctx.stroke(); // bare arm, tattooed
    ctx.save(); ctx.translate(4.6, 1); ctx.rotate(ang);
    ctx.fillStyle = C('#d8a880'); ctx.fillRect(-1.5, -1.5, 3.4, 3); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(1.6, -1, 4, 2); ctx.fillStyle = '#6a5a4a'; ctx.fillRect(5.4, -3.6, 2, 7.2);
    ctx.fillStyle = C('#a89a8a'); ctx.beginPath(); ctx.moveTo(7.4, -2.2); ctx.lineTo(22, -1.6); ctx.lineTo(24.5, 0); ctx.lineTo(22, 1.8); ctx.lineTo(7.4, 2.2); ctx.closePath(); ctx.fill(); // rusty broadsword
    ctx.fillStyle = '#8a5a3a'; for (const rx of [10, 14.5, 19]) ctx.fillRect(rx, -1 + (rx % 3) * .4, 1.6, 1.2); ctx.fillStyle = '#2a3a20'; ctx.fillRect(16, -2.2, 1.2, .9); // rust and a notch
    ctx.restore(); ctx.restore();
    if (!dead && h.hp < h.maxHp) { const w = 26; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - 34, w + 2, 5); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - 33, w * Math.max(0, h.hp / h.maxHp), 3); }
  }
  function drawChain(x0, y0, x1, y1) {
    const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(l / 5)), a = Math.atan2(y1 - y0, x1 - x0);
    for (let i = 0; i <= n; i++) { const k = i / n; ctx.save(); ctx.translate(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); ctx.rotate(a + (i % 2 ? Math.PI / 2 : 0)); ctx.strokeStyle = '#3a3e46'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 0, 3, 1.8, 0, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = '#a8aeb8'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
  }
