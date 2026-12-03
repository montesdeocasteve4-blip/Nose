  // ---------- shared bodies and foes (the plain guy used by the Dungeon Story cast, the polar bear, the kobolds and the dragonkin of the Rival's road) ----------
  function drawGuy(x, y, sc, o) { // a regular guy: messy brown hair, white T-shirt, jeans
    o = o || {};
    ctx.save(); ctx.translate(x, y); ctx.scale((o.face || 1) * sc, sc);
    if (o.lying) { ctx.translate(0, 6); ctx.rotate(-Math.PI / 2); ctx.translate(0, -6); }
    if (o.rot) ctx.rotate(o.rot);
    const step = o.walk ? Math.sin(o.t * 10) * 2 : 0, fl = o.flash;
    ctx.fillStyle = fl ? '#fff' : o.pants || '#2a3a6a'; ctx.fillRect(-3 + step, 3, 2.6, 6); ctx.fillRect(.6 - step, 3, 2.6, 6); // jeans
    ctx.fillStyle = '#e8e8e8'; ctx.fillRect(-3.4 + step, 8.4, 3.2, 1.6); ctx.fillRect(.2 - step, 8.4, 3.2, 1.6); // sneakers
    ctx.fillStyle = fl ? '#fff' : o.shirt || '#f4f4f4'; ctx.beginPath(); ctx.roundRect(-4, -5, 8, 9, 2.5); ctx.fill(); // T-shirt
    if (o.arms) { const w = Math.sin(o.t * 14) * 2; ctx.fillStyle = '#f0c49a'; ctx.fillRect(-5.5, -10 + w, 1.8, 6); ctx.fillRect(3.8, -10 - w, 1.8, 6); } // arms up, panicking
    ctx.save(); if (o.bow) { ctx.translate(0, -5); ctx.rotate(.38); ctx.translate(.6, 6.4); } // head bowed (ouch)
    ctx.fillStyle = fl ? '#fff' : '#f0c49a'; ctx.beginPath(); ctx.arc(.4, -9, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = o.hair || '#5a3a1e'; ctx.beginPath(); ctx.arc(.2, -10, 4.5, Math.PI * .95, Math.PI * 2.1); ctx.fill(); for (const [hx, hy] of [[-3, -13], [0, -14.5], [3, -13.5]]) { ctx.beginPath(); ctx.moveTo(hx - 1.5, hy + 2); ctx.lineTo(hx, hy - 1); ctx.lineTo(hx + 1.5, hy + 2); ctx.fill(); }
    ctx.fillStyle = '#1b1b1b'; if (o.bow) ctx.fillRect(1.6, -8.8, 1.8, .7); else ctx.fillRect(2.2, -9.4, 1, 1.4);
    ctx.restore();
    if (o.phone) { ctx.fillStyle = o.shirt || '#f4f4f4'; ctx.fillRect(1.6, -4.6, 2, 3.4); ctx.fillStyle = '#f0c49a'; ctx.fillRect(2.4, -2.2, 2.6, 1.6); ctx.fillStyle = '#222'; ctx.fillRect(3.6, -5, 2.2, 3.6); ctx.fillStyle = 'rgba(140,200,255,.95)'; ctx.fillRect(3.8, -4.8, 1.8, 3); ctx.fillStyle = 'rgba(140,200,255,.25)'; ctx.beginPath(); ctx.arc(4.6, -3.4, 3, 0, Math.PI * 2); ctx.fill(); } // holding his phone up, its screen glowing
    if (o.sword && o.real !== undefined) { // a real sword (each one a little different)
      const st = [['#d4a020', '#c83a3a'], ['#9aa6b2', '#3a8aff'], ['#b8743a', '#3ac86a']][o.real % 3];
      ctx.save(); ctx.translate(3.5, -1); ctx.rotate(o.swingAng != null ? o.swingAng : -.5);
      ctx.fillStyle = '#4a2e1a'; ctx.fillRect(-1.2, -.9, 3.4, 1.8); ctx.fillStyle = st[1]; ctx.beginPath(); ctx.arc(-1.6, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = st[0]; ctx.fillRect(2, -2.8, 1.4, 5.6);
      ctx.fillStyle = '#dfe5ec'; ctx.beginPath(); ctx.moveTo(3.4, -1); ctx.lineTo(15, -.7); ctx.lineTo(17, 0); ctx.lineTo(15, .7); ctx.lineTo(3.4, 1); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#9aa4b0'; ctx.fillRect(3.4, 0, 11.6, .5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(5, -.6, 8, .3);
      ctx.restore();
    } else if (o.sword) { // the wooden sword
      ctx.save(); ctx.translate(3.5, -1); ctx.rotate(o.swingAng != null ? o.swingAng : -.5);
      ctx.fillStyle = '#6a4220'; ctx.fillRect(-1, -1, 3, 2.4); ctx.fillStyle = '#8a5a30'; ctx.fillRect(1.6, -2.4, 1.4, 5);
      const hk = o.holy === true ? 1 : (o.holy || 0); if (hk > 0) { ctx.shadowColor = '#ffd86a'; ctx.shadowBlur = 6 * hk; } ctx.fillStyle = hk > 0 ? `rgb(${200 + 55 * hk | 0},${160 + 73 * hk | 0},${112 + 56 * hk | 0})` : '#c8a070'; ctx.beginPath(); ctx.moveTo(3, -1); ctx.lineTo(13, -.6); ctx.lineTo(14.4, .4); ctx.lineTo(3, 1.2); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
  function drawStoryFoe(h) {
    const P = h.type === 'polar';
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2);
    if (h.type === 'rabbit') {
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 7, 7, 2.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.translate(0, -(h.jumpH || 0)); ctx.scale(h.face * 1.15, 1.15);
      if (dead) ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4);
      ctx.fillStyle = C('#e8e2d8'); ctx.beginPath(); ctx.ellipse(-1, 1, 6, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(4, -3, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(2.5, -10, 1.6, 4.5, -.25, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(5, -10, 1.6, 4.5, .2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8a0b0'; ctx.beginPath(); ctx.ellipse(2.5, -10, .7, 3, -.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-6.5, 2, 2, 0, Math.PI * 2); ctx.fill(); // fluffy tail
      ctx.fillStyle = '#ff2a2a'; ctx.fillRect(5, -4.6, 1.6, 1.4); // an evil red eye
      ctx.fillStyle = '#1a1a1a'; ctx.fillRect(4.4, -5.4, 2.8, .7); // angry brow
      ctx.fillStyle = '#fff'; ctx.fillRect(6.6, -1.6, .8, 1.4); ctx.fillRect(7.6, -1.6, .8, 1.4); // fangs
    } else { // the bear
      const rear = h.state === 'rear' || h.roarT > 0, slam = h.state === 'slam', sc = P ? 1.75 : 1.35;
      if (h.state === 'rear') { const k = Math.min(1, h.st); ctx.save(); ctx.translate(h.sx - h.x, h.sy - h.y); ctx.fillStyle = `rgba(255,40,40,${.15 + k * .3})`; ctx.beginPath(); ctx.ellipse(0, 6, 42, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 10, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.scale(h.face * sc, sc);
      if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.3); ctx.translate(0, -6); }
      const step = Math.hypot(h.vx, h.vy) > 6 ? Math.sin(h.t * 8) * 1.5 : 0;
      if (rear) { // standing tall, paws up
        const k = h.roarT > 0 ? 1 : Math.min(1, h.st / .4);
        ctx.fillStyle = C(P ? '#eef2f6' : '#5a3a20'); ctx.fillRect(-5, 0, 4, 8); ctx.fillRect(1, 0, 4, 8);
        ctx.beginPath(); ctx.ellipse(0, -8 * k - 2, 8, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C(P ? '#b8c4d0' : '#a8865a'); ctx.beginPath(); ctx.ellipse(1, -6 * k, 4.5, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C(P ? '#eef2f6' : '#5a3a20'); ctx.fillRect(-9, -22 * k - 2, 4, 10); ctx.fillRect(5, -22 * k - 2, 4, 10); // paws up
        ctx.beginPath(); ctx.arc(1, -20 * k - 6, 6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-4, -20 * k - 11, 2.4, 0, Math.PI * 2); ctx.arc(5, -20 * k - 11, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1a1a1a'; ctx.fillRect(2, -20 * k - 8, 1.4, 1.4); ctx.fillStyle = '#ff3a2a'; ctx.fillRect(4, -20 * k - 8, 1.4, 1.2);
      } else {
        ctx.fillStyle = C(P ? '#c8d2dc' : '#4a2e18'); ctx.fillRect(-9 + step, 2, 4, 7); ctx.fillRect(5 - step, 2, 4, 7);
        ctx.fillStyle = C(P ? '#eef2f6' : '#5a3a20'); ctx.beginPath(); ctx.ellipse(-1, -2, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C(P ? '#c8d2dc' : '#4a2e18'); ctx.fillRect(-6 - step, 2, 4, 7); ctx.fillRect(2 + step, 2, 4, 7);
        ctx.fillStyle = C(P ? '#eef2f6' : '#5a3a20'); ctx.beginPath(); ctx.arc(10, -6, 6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(7, -11, 2.4, 0, Math.PI * 2); ctx.arc(12, -11.5, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = C(P ? '#b8c4d0' : '#a8865a'); ctx.beginPath(); ctx.ellipse(14, -4, 3, 2.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(16, -5, 1.6, 1.4);
        ctx.fillStyle = '#ff3a2a'; ctx.fillRect(10.5, -8, 1.6, 1.4);
        if (h.state === 'scratchWind' || h.state === 'scratch') { ctx.strokeStyle = '#f2ead6'; ctx.lineWidth = 1.2; const a = h.state === 'scratch' ? .8 : -.6; ctx.save(); ctx.translate(14, -2); ctx.rotate(a); for (const o of [-2, 0, 2]) { ctx.beginPath(); ctx.moveTo(0, o); ctx.lineTo(6, o - 1); ctx.stroke(); } ctx.restore(); }
      }
    }
    ctx.restore();
    if (!dead && h.type === 'rabbit' && h.hp < h.maxHp) { const w = 14; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - 22 - (h.jumpH || 0), w + 2, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - 21 - (h.jumpH || 0), w * Math.max(0, h.hp / h.maxHp), 2); }
    if (!dead && h.type === 'bear' && h.roarT > 0) { ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.strokeText('¡¡GRRAAAAH!!', h.x, h.y - 50); ctx.fillStyle = '#ffb27a'; ctx.fillText('¡¡GRRAAAAH!!', h.x, h.y - 50); }
    if (!dead && h.type === 'bear' && (h.state === 'scratchWind')) { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 30); }
  }
  function updateBear(h, dt, tg, dx, dy, dist) { // a scratch up close, and it rears up to crush you
    h.cdRear = Math.max(0, h.cdRear - dt); let tvx = 0, tvy = 0;
    if (!tg) { h.vx *= .8; h.vy *= .8; moveBody(h, dt, h.r); return; }
    switch (h.state) {
      case 'walk':
        if (Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        if (h.cdRear <= 0 && dist < 110) { h.state = 'rear'; h.st = 0; h.sx = h.x + h.face * 26; h.sy = h.y; break; }
        if (dist < 30 && h.cd <= 0) { h.state = 'scratchWind'; h.st = 0; break; }
        if (dist > 26) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
        break;
      case 'scratchWind': if (h.st > .45) { h.state = 'scratch'; h.st = 0; for (const o of flechaEnemies()) if (Math.hypot(o.x - (h.x + h.face * 14), o.y - h.y) < 32) { const s2 = { x: h.x, y: h.y, dmg: h.dmg }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(s2); } else hurtMinion(o, s2); } sfx('claw'); } break;
      case 'scratch': if (h.st > .3) { h.state = 'walk'; h.st = 0; h.cd = 1.3; } break;
      case 'rear': // stands up on its hind legs...
        if (h.st > 1) { h.state = 'slam'; h.st = 0; shake = .45; shocks.push({ x: h.sx, y: h.sy + 6, t: 0 }); burst(h.sx, h.sy, 20, [150, 120, 80]);
          for (const o of flechaEnemies()) if (Math.hypot(o.x - h.sx, o.y - h.sy) < 42) { const s2 = { x: h.x, y: h.y, dmg: h.dmg * 1.7 }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(s2); } else hurtMinion(o, s2); nudge(o, o.x - h.sx || 1, o.y - h.sy, 240, .12); } }
        break;
      case 'slam': if (h.st > .6) { h.state = 'walk'; h.st = 0; h.cdRear = 5; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 8); h.vy += (tvy - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
  }
  function updateDrake(h, dt, tg, dx, dy, dist) { // the dragonkin's skill: a tail sweep all around it (a red ring warns you)
    h.cdTail = Math.max(0, h.cdTail - dt);
    if (h.state === 'walk' && tg && h.cdTail <= 0 && dist < 66) { h.state = 'tailWind'; h.st = 0; }
    if (h.state === 'tailWind') { h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r); if (h.st > .7) { h.state = 'tail'; h.st = 0; shake = Math.max(shake, .25); sfx('claw');
        for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y; if (Math.hypot(ox, oy) < 64) { const src = { x: h.x, y: h.y, dmg: h.dmg * 1.3 * buffMul(h) }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, ox || 1, oy, 260, .14); } }
        vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .5, r: 70, col: '255,190,90' }); } return true; }
    if (h.state === 'tail') { h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r); if (h.st > .45) { h.state = 'walk'; h.st = 0; h.cdTail = 5; } return true; }
    return false;
  }
  function drawKobold(h) { // kobolds in the game's chibi style: a big round head with a little snout, big eyes, a small body; the dragonkin is bigger and armoured
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, drake = h.type === 'drake', sling = h.kob, sc = drake ? 1.8 : 1.4;
    if (drake && h.state === 'tailWind') { const k = Math.min(1, h.st / .7); ctx.strokeStyle = `rgba(255,60,40,${.35 + k * .5})`; ctx.fillStyle = `rgba(255,60,40,${.08 + k * .18})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(h.x, h.y, 64, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.save(); ctx.translate(h.x, h.y); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 9 * sc / 1.4, 6.5 * sc, 2.2 * sc, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face * sc, sc); if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -6); }
    const skin = drake ? '#c8603a' : sling ? '#5aa0a0' : '#7aaa4a', dark = drake ? '#8a3a1e' : sling ? '#3a7070' : '#4a7a2a', belly = '#f0dca0';
    const mv = Math.hypot(h.vx, h.vy) > 6, step = mv ? Math.sin(h.t * 11) * 1.4 : 0, bob = mv ? Math.abs(Math.sin(h.t * 11)) * .6 : 0;
    const tw = drake && h.state === 'tail' ? Math.sin(h.st * 20) * 2.5 : Math.sin(h.t * 4) * .8;
    ctx.translate(0, -bob);
    ctx.fillStyle = C(skin); ctx.beginPath(); ctx.moveTo(-3, 3); ctx.quadraticCurveTo(-8, 4 + tw, -9.5, -.5 + tw); ctx.quadraticCurveTo(-8.2, 1 + tw, -7.4, 1.6 + tw); ctx.quadraticCurveTo(-6, 6, -2, 5.5); ctx.fill(); // a little curled tail
    ctx.fillStyle = C(dark); ctx.beginPath(); ctx.roundRect(-3.2 + step, 4, 2.8, 5, 1.2); ctx.fill(); ctx.beginPath(); ctx.roundRect(.6 - step, 4, 2.8, 5, 1.2); ctx.fill(); // short legs
    ctx.fillStyle = C(skin); ctx.beginPath(); ctx.ellipse(0, 1, 4.4, 4.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = C(belly); ctx.beginPath(); ctx.ellipse(.8, 2, 2.4, 3, 0, 0, Math.PI * 2); ctx.fill(); // a round little body
    if (drake) { ctx.fillStyle = C('#8a929e'); ctx.beginPath(); ctx.roundRect(-4.4, -2.4, 8.8, 5, 2); ctx.fill(); ctx.fillStyle = '#d4a020'; ctx.fillRect(-4.4, -2.4, 8.8, .8); ctx.fillStyle = C('#a8b0bc'); ctx.beginPath(); ctx.arc(-3.6, -2.2, 2.2, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = C('#8a5a30'); ctx.beginPath(); ctx.roundRect(-4.2, -1.2, 8.4, 3, 1.2); ctx.fill(); ctx.fillStyle = '#5a3a1a'; ctx.fillRect(-4.2, 1, 8.4, .9); } // armour / leather vest
    // the big round head, with a short snout
    ctx.fillStyle = C(skin); ctx.beginPath(); ctx.arc(.6, -7.6, 5.4, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(5, -6.2, 2.8, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C(belly); ctx.beginPath(); ctx.ellipse(4.8, -5, 2.2, 1.1, 0, 0, Math.PI * 2); ctx.fill(); // pale jaw
    ctx.fillStyle = C(dark); ctx.beginPath(); ctx.moveTo(-2.6, -11.2); ctx.lineTo(-4.6, -14.6); ctx.lineTo(-1, -12.4); ctx.fill(); ctx.beginPath(); ctx.moveTo(.4, -12.6); ctx.lineTo(-.4, -16); ctx.lineTo(2.4, -12.6); ctx.fill(); // two little horns
    ctx.fillStyle = C(dark); for (const sx of [-3.6, -4.8, -4.4]) { ctx.beginPath(); ctx.arc(sx, -7 + (sx + 4) * 3, .8, 0, Math.PI * 2); ctx.fill(); } // spots
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(2.6, -8.4, 1.8, 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = drake ? '#d82a1a' : '#e8b020'; ctx.beginPath(); ctx.arc(3.1, -8.2, 1.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(2.9, -9.1, .6, 1.8); ctx.fillStyle = '#fff'; ctx.fillRect(3.3, -9, .5, .5); // a big eye
    ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(1, -11); ctx.lineTo(4.2, -10.2); ctx.stroke(); // a grumpy brow
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(5.2, -5.3); ctx.lineTo(5.7, -4.1); ctx.lineTo(6.2, -5.3); ctx.fill(); // one little fang
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(7, -6.8, .4, 0, Math.PI * 2); ctx.fill(); // nostril
    if (drake) { ctx.fillStyle = C('#b8c0cc'); ctx.beginPath(); ctx.arc(.4, -9, 5.6, Math.PI * 1.02, Math.PI * 1.9); ctx.lineTo(-2, -9); ctx.fill(); ctx.fillStyle = '#d4a020'; ctx.fillRect(-4.6, -9.6, 7, .8); } // a helmet
    else if (sling) { ctx.fillStyle = C('#a83a2a'); ctx.beginPath(); ctx.arc(.4, -10.6, 4.4, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); ctx.beginPath(); ctx.moveTo(-3.6, -10.6); ctx.quadraticCurveTo(-6, -10 + Math.sin(h.t * 6), -7, -8); ctx.lineTo(-4, -9.6); ctx.fill(); } // a red bandana
    let ang = .5; if (h.state === 'windup' || h.state === 'aim') ang = -1.4; else if (h.state === 'swing' || h.state === 'shoot') ang = 1; else if (mv) ang = .5 + Math.sin(h.t * 11) * .15;
    ctx.save(); ctx.translate(3.6, 0); ctx.rotate(ang); ctx.fillStyle = C(skin); ctx.beginPath(); ctx.arc(0, 0, 1.4, 0, Math.PI * 2); ctx.fill();
    if (sling) { ctx.strokeStyle = '#6a4424'; ctx.lineWidth = .8; const sp = h.t * 18; ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(1 + Math.cos(sp) * 5.5, Math.sin(sp) * 5.5); ctx.stroke(); ctx.fillStyle = '#8a8478'; ctx.beginPath(); ctx.arc(1 + Math.cos(sp) * 5.5, Math.sin(sp) * 5.5, 1.3, 0, Math.PI * 2); ctx.fill(); }
    else if (drake) { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(1, -.9, 3, 1.8); ctx.fillStyle = '#d8dee6'; ctx.beginPath(); ctx.moveTo(4, -1.4); ctx.quadraticCurveTo(11, -3.4, 13.5, 0); ctx.lineTo(4, 1.4); ctx.fill(); } // a curved blade
    else { ctx.fillStyle = '#7a5a30'; ctx.fillRect(-3, -.5, 14, 1); ctx.fillStyle = '#d8dee6'; ctx.beginPath(); ctx.moveTo(11, -1.6); ctx.lineTo(14.5, 0); ctx.lineTo(11, 1.6); ctx.fill(); } // a spear
    ctx.restore(); ctx.restore();
    if (!dead && h.hp < h.maxHp) { const w = drake ? 26 : 18; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - (drake ? 36 : 28), w + 2, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - (drake ? 35 : 27), w * Math.max(0, h.hp / h.maxHp), 2); }
  }
