  // ---------- Boss: La Oscuridad ----------
  function darkFoesHit(h, x, y, range, dmg, knock) {
    let dealt = 0;
    for (const o of flechaEnemies()) if (Math.hypot(o.x - x, o.y - y) < range) {
      const src = { x: h.x, y: h.y, dmg: dmg * buffMul(h) };
      if (o === dragon) { if (dragon.inv > 0) continue; hurtDragon(src); } else hurtMinion(o, src);
      dealt += src.dmg;
      if (knock) { const ax = o.x - h.x, ay = o.y - h.y, al = Math.hypot(ax, ay) || 1; o.vx += ax / al * knock; o.vy += ay / al * knock; }
    }
    return dealt;
  }
  function updateDarkness(h, dt, tg, dx, dy, dist) {
    for (const k of ['cdRay', 'cdPull', 'cdLash', 'cdEclipse', 'cdSnuff']) h[k] = Math.max(0, h[k] - dt);
    const d = dragon;
    let tvx = 0, tvy = 0;
    if (h.cdSnuff <= 0) { // a wisp of shadow flies off to blow out a lit torch
      const lit = torches.filter(t => t.boss && t.lit && !wisps.some(w => w.torch === t));
      if (lit.length) { const t = lit[Math.floor(Math.random() * lit.length)]; wisps.push({ x: h.x, y: h.y - 24, torch: t, t: 0 }); }
      h.cdSnuff = 8;
    }
    switch (h.state) {
      case 'walk':
        if (!tg) break;
        if (h.cdEclipse <= 0) { h.state = 'eclipse'; h.st = 0; h.tick = 0.3; say((h.bossName || 'La Oscuridad') + ' se vuelve sombra...', '#c08aff', true); break; }
        if (h.cdPull <= 0 && dist > 50 && dist < 280) { h.state = 'pullWind'; h.st = 0; h.pullT = tg; break; }
        if (h.cdLash <= 0) { h.state = 'lash'; h.st = 0; break; }
        if (h.cdRay <= 0 && dist < 340) { // basic attack: a beam of darkness
          const ox = h.x, oy = h.y - 34, ax = tg.x - ox, ay = tg.y - 4 - oy, al = Math.hypot(ax, ay) || 1;
          rays.push({ x1: ox, y1: oy, dx: ax / al, dy: ay / al, len: 360, t: 0, hit: false, dmg: 20, dark: true });
          h.cdRay = 1.7;
        }
        if (dist > 200) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
        else if (dist < 90) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
        break;
      case 'pullWind': // her shadow stretches out toward the target...
        if (h.pullT && Math.abs(h.pullT.x - h.x) > 2) h.face = h.pullT.x > h.x ? 1 : -1;
        if (h.st > 0.55) { h.state = 'pull'; h.st = 0; }
        break;
      case 'pull': { // ...grabs it and drags it in for a heavy blow that throws it back
        const t = h.pullT;
        if (!t || t.dead || t.state === 'dead') { h.state = 'recover'; h.st = 0; h.cdPull = 8; break; }
        const ax = h.x - t.x, ay = h.y - t.y, al = Math.hypot(ax, ay) || 1;
        const isDragon = t === d && !t.type;
        if (isDragon) { d.pushT = 0.06; d.pvx = ax / al * 420; d.pvy = ay / al * 420; } else { t.vx = ax / al * 420; t.vy = ay / al * 420; }
        if (al < 34 || h.st > 0.75) {
          const src = { x: h.x, y: h.y, dmg: 32 * buffMul(h) };
          if (isDragon) { if (d.inv <= 0) hurtDragon(src); d.pushT = 0.3; d.pvx = -ax / al * 330; d.pvy = -ay / al * 330; } else { if (t === d) hurtDragon(src); else hurtMinion(t, src); t.vx = -ax / al * 330; t.vy = -ay / al * 330; }
          vfx.push({ kind: 'flash', x: t.x, y: t.y - 8, t: 0, max: .35, r: 50, col: '160,80,255' });
          shake = Math.max(shake, .45);
          h.state = 'recover'; h.st = 0; h.cdPull = 9;
        }
        break;
      }
      case 'lash': // shadow lashes rise beside her foes and whip them
        if (h.st > 0.5) {
          const foes = flechaEnemies().sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y)).slice(0, 3);
          // several lashes rise in different places, well apart from each other: one beside each foe, the rest scattered around
          const spots = [];
          for (let tries = 0; tries < 80 && spots.length < 6 && foes.length; tries++) {
            const f = foes[tries % foes.length], near = spots.length < foes.length;
            const a = Math.random() * Math.PI * 2, r = near ? 34 + Math.random() * 20 : 70 + Math.random() * 150;
            const cx = near ? f.x : (f.x + h.x) / 2, cy = near ? f.y : (f.y + h.y) / 2;
            const lx = cx + Math.cos(a) * r, ly = cy + 8 + Math.sin(a) * r * .6;
            if (solidAt(lx, ly) || spots.some(p => Math.hypot(p[0] - lx, p[1] - ly) < 75)) continue;
            spots.push([lx, ly]);
          }
          spots.forEach(([lx, ly], i) => {
            const f = foes.reduce((a, b) => Math.hypot(b.x - lx, b.y - ly) < Math.hypot(a.x - lx, a.y - ly) ? b : a);
            lashes.push({ x: lx, y: ly, t: -i * 0.12, life: 4.5, next: 0.7 + i * 0.15, whip: 0, face: f.x > lx ? 1 : -1, team: h.team });
          });
          h.state = 'recover'; h.st = 0; h.cdLash = 12;
        }
        break;
      case 'eclipse': { // everything trembles; she melts into shadow, hurting every foe and drinking their life
        shake = Math.max(shake, .3);
        h.tick -= dt;
        if (h.tick <= 0) {
          h.tick = 0.5;
          for (const o of flechaEnemies()) fx.push({ x1: o.x, y1: o.y - 6, x2: h.x, y2: h.y - 20, col: '170,90,255', t: .35 });
          const dealt = darkFoesHit(h, h.x, h.y, 9999, 7, 0);
          h.hp = Math.min(h.maxHp, h.hp + dealt * 1.5);
        }
        if (h.st > 3.2) { h.state = 'recover'; h.st = 0; h.cdEclipse = 20; }
        break;
      }
      case 'recover': if (h.st > 0.5) { h.state = 'walk'; h.st = 0; } break;
    }
    if (h.state === 'walk' && tg && Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
    h.vx += (tvx - h.vx) * Math.min(1, dt * 6); h.vy += (tvy - h.vy) * Math.min(1, dt * 6);
    moveBody(h, dt, h.r);
  }
  function updateForestFx(dt) {
    for (let i = lashes.length - 1; i >= 0; i--) {
      const l = lashes[i]; l.t += dt; l.next -= dt; l.whip = Math.max(0, l.whip - dt);
      if (l.next <= 0 && l.t < l.life - 0.3) { // crack!
        l.next = 1; l.whip = 0.3;
        const boss = heroes.find(h => h.type === 'darkness' && h.state !== 'dead') || { x: l.x, y: l.y };
        for (const o of flechaEnemies()) if (Math.hypot(o.x - (l.x + l.face * 14), o.y - l.y) < 34) {
          const src = { x: l.x, y: l.y, dmg: 12 };
          if (o === dragon) { if (dragon.inv > 0) continue; hurtDragon(src); } else hurtMinion(o, src);
          let near = null, nd = 1e9;
          for (const q of lashes) if (q !== l && (!arena || q.team === l.team)) { const qd = Math.hypot(q.x - o.x, q.y - o.y); if (qd < nd) { nd = qd; near = q; } }
          if (near && nd > 30) nudge(o, near.x - o.x, near.y - o.y, Math.min(330, (nd - 28) * 6), 0.17); // a strong tug toward it, still short of reaching it
          else nudge(o, o.x - l.x, o.y - l.y, 200, 0.12);
        }
        sparks.push({ x: l.x + l.face * 22, y: l.y - 30, vx: l.face * 60, vy: -20, life: 0, max: .3, col: [190, 120, 255] });
      }
      if (l.t > l.life) lashes.splice(i, 1);
    }
    for (let i = wisps.length - 1; i >= 0; i--) {
      const w = wisps[i]; w.t += dt;
      const ax = w.torch.x - w.x, ay = w.torch.y - 10 - w.y, al = Math.hypot(ax, ay) || 1;
      w.x += ax / al * 170 * dt; w.y += ay / al * 170 * dt + Math.sin(w.t * 9) * 1.2;
      if (Math.random() < .6) sparks.push({ x: w.x, y: w.y, vx: 0, vy: 0, life: 0, max: .35, col: [130, 70, 220] });
      if (al < 8) {
        if (w.torch.lit) { w.torch.lit = false; for (let k = 0; k < 8; k++) smoke.push({ x: w.torch.x, y: w.torch.y - 10, vx: (Math.random() - .5) * 20, vy: -25, life: 0, max: 1, size: 4 }); say('La sombra apagó una antorcha', '#c08aff'); }
        wisps.splice(i, 1);
      }
    }
  }
  function drawLash(l, time) {
    const k = Math.max(0, Math.min(1, l.t / 0.3) * Math.min(1, (l.life - l.t) / 0.3)), w = l.whip > 0 ? Math.sin((0.3 - l.whip) / 0.3 * Math.PI) : 0;
    const hgt = 50 * k;
    ctx.save(); ctx.translate(l.x, l.y);
    ctx.fillStyle = `rgba(30,0,50,${.6 * k})`; ctx.beginPath(); ctx.ellipse(0, 0, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineCap = 'round';
    for (const [lw, c] of [[10, `rgba(255,255,255,${.5 * k})`], [7.5, `rgba(40,0,70,${k})`], [3, `rgba(170,90,255,${k})`]]) {
      ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(0, 0);
      for (let j = 1; j <= 8; j++) {
        const p = j / 8, sway = Math.sin(time * 4 + p * 4 + l.x) * 4 * p;
        ctx.lineTo(sway + l.face * w * 30 * p * p, -hgt * p + w * 18 * p * p);
      }
      ctx.stroke();
    }
    if (w > .6) { ctx.strokeStyle = `rgba(220,180,255,${w})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(l.face * 26, -16, 9, -1, 1); ctx.stroke(); }
    ctx.lineCap = 'butt'; ctx.restore();
  }
  function drawTethers(time) { // threads of shadow feed her from every dark torch
    const h = heroes.find(o => o.type === 'darkness' && o.state !== 'dead' && !(o.fadeIn > 0));
    if (!h) return;
    ctx.save(); ctx.lineCap = 'round';
    for (const t of torches) if (t.boss && !t.lit) {
      const mx = (t.x + h.x) / 2, my = (t.y + h.y) / 2 - 20;
      for (const [lw, c] of [[4, 'rgba(20,0,40,.55)'], [1.5, `rgba(180,110,255,${.45 + Math.sin(time * 5 + t.x) * .2})`]]) {
        ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(t.x, t.y - 6);
        ctx.quadraticCurveTo(mx + Math.sin(time * 2 + t.y) * 14, my, h.x, h.y - 20); ctx.stroke();
      }
      const p = (time * .6 + t.x * .01) % 1; // little dark pulses travelling to her
      const qx = (1 - p) * (1 - p) * t.x + 2 * (1 - p) * p * mx + p * p * h.x, qy = (1 - p) * (1 - p) * (t.y - 6) + 2 * (1 - p) * p * my + p * p * (h.y - 20);
      ctx.fillStyle = 'rgba(200,140,255,.8)'; ctx.beginPath(); ctx.arc(qx, qy, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function drawWisps() {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const w of wisps) { const g = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, 9); g.addColorStop(0, 'rgba(200,150,255,.9)'); g.addColorStop(1, 'rgba(100,40,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w.x, w.y, 9, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function drawForestFoe(h) {
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0;
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4);
    if (h.type === 'wolf') {
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 9, 13, 3.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.scale(h.face, 1);
      if (dead) ctx.rotate(-Math.min(1, h.deadT * 3) * .4);
      const run = Math.hypot(h.vx, h.vy) > 8 ? Math.sin(h.t * 16) : 0, body = fl ? '#fff' : h.ally ? '#3e4a44' : '#4a4a52', dark = fl ? '#ddd' : h.ally ? '#26302a' : '#2e2e36';
      ctx.fillStyle = dark; ctx.fillRect(-9 + run * 2, 2, 3, 7); ctx.fillRect(5 - run * 2, 2, 3, 7); // legs
      ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(-18, -8 + run * 2, -19, -2); ctx.quadraticCurveTo(-15, -2, -10, 0); ctx.fill(); // tail
      ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(-1, -1, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6a6a74'; ctx.beginPath(); ctx.ellipse(0, 1.5, 8, 3, 0, 0, Math.PI); ctx.fill();
      ctx.fillStyle = dark; ctx.fillRect(-6 - run * 2, 2, 3, 7); ctx.fillRect(2 + run * 2, 2, 3, 7);
      ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(10, -6, 6, 5, -.2, 0, Math.PI * 2); ctx.fill(); // head
      ctx.beginPath(); ctx.moveTo(13, -6); ctx.lineTo(19, -4); ctx.lineTo(14, -2); ctx.closePath(); ctx.fill(); // snout
      ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(7, -10); ctx.lineTo(8, -16); ctx.lineTo(11, -10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(12, -15); ctx.lineTo(13.5, -9); ctx.closePath(); ctx.fill();
      ctx.fillStyle = h.ally ? '#4dff8f' : '#ff3a2a'; ctx.fillRect(12, -8, 2, 1.6);
      ctx.fillStyle = '#111'; ctx.fillRect(18.4, -4.6, 1.4, 1.4);
      if (h.ally) { ctx.fillStyle = '#4dff8f'; ctx.fillRect(5, -6, 3, 4); } // green collar: it's on your side
      if (h.state === 'swing' || h.state === 'windup') { // claws
        const k = h.state === 'swing' ? 1 : Math.min(1, h.st / 0.4) * .4;
        ctx.strokeStyle = `rgba(255,255,255,${.8 * k})`; ctx.lineWidth = 1.6;
        for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(14, -2, 10 + j * 4, -1.2, .6); ctx.stroke(); }
        ctx.strokeStyle = `rgba(255,70,60,${.6 * k})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(14, -2, 12, -1.1, .5); ctx.stroke();
      }
    } else if (h.type === 'shadow') {
      const bob = Math.sin(h.t * 4) * 2;
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(0, 10, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.translate(0, bob - 4); ctx.scale(h.face, 1);
      ctx.fillStyle = fl ? '#fff' : '#0c0812'; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-8, 10);
      for (let j = 0; j <= 4; j++) ctx.lineTo(-8 + j * 4, 10 + (j % 2 ? 4 : 0) + Math.sin(h.t * 8 + j) * 2);
      ctx.quadraticCurveTo(10, -6, 0, -18); ctx.quadraticCurveTo(-10, -6, -8, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(1, -9, 1.6, 2.4, 0, 0, Math.PI * 2); ctx.ellipse(5, -9, 1.4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      if (h.state === 'aim') { const k = Math.min(1, h.st / 0.7); ctx.fillStyle = '#000'; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(10, -6, 2 + k * 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    } else { // La Oscuridad
      const fade = h.fadeIn > 0 ? 1 - h.fadeIn / 1.6 : 1, ecl = h.state === 'eclipse';
      ctx.globalAlpha *= fade * (ecl ? .45 + Math.sin(h.t * 10) * .1 : 1);
      // purple ring and aura on the ground so you always know where she is
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(0, -20, 6, 0, -20, 60);
      g.addColorStop(0, 'rgba(150,70,255,.45)'); g.addColorStop(1, 'rgba(90,30,200,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 60, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = `rgba(180,110,255,${.7 + Math.sin(h.t * 4) * .2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0, 12, 26, 8, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.scale(h.face * 1.9, 1.9); ctx.translate(0, Math.sin(h.t * 2) * 1.5);
      // body: a hooded shape of shadow with tendrils
      ctx.fillStyle = fl ? '#fff' : '#09040f'; ctx.strokeStyle = 'rgba(190,120,255,.9)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-11, 6);
      for (let j = 0; j <= 6; j++) ctx.lineTo(-11 + j * 22 / 6, 6 + (j % 2 ? 5 : 0) + Math.sin(h.t * 6 + j) * 2.5);
      ctx.quadraticCurveTo(13, -10, 6, -22); ctx.quadraticCurveTo(0, -30, -6, -22); ctx.quadraticCurveTo(-13, -10, -11, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e0a30'; ctx.beginPath(); ctx.ellipse(1, -16, 6, 5.5, 0, 0, Math.PI * 2); ctx.fill(); // the hood's hollow
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const ex of [-1, 4]) { const eg = ctx.createRadialGradient(ex, -16, 0, ex, -16, 3.5); eg.addColorStop(0, 'rgba(255,230,255,1)'); eg.addColorStop(.4, 'rgba(200,120,255,.9)'); eg.addColorStop(1, 'rgba(150,60,255,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(ex, -16, 3.5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
    if (h.type === 'darkness' && (h.state === 'pullWind' || h.state === 'pull') && h.pullT && h.state !== 'dead') {
      const t = h.pullT, k = h.state === 'pullWind' ? Math.min(1, h.st / 0.55) : 1;
      const x2 = h.x + (t.x - h.x) * k, y2 = h.y - 20 + (t.y - 6 - (h.y - 20)) * k;
      ctx.save(); ctx.lineCap = 'round';
      for (const [lw, c] of [[9, 'rgba(255,255,255,.35)'], [6, '#12061e'], [2, 'rgba(180,110,255,.9)']]) {
        ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(h.x, h.y - 20);
        ctx.quadraticCurveTo((h.x + x2) / 2, (h.y - 20 + y2) / 2 - 20 + Math.sin(h.t * 12) * 6, x2, y2); ctx.stroke();
      }
      ctx.fillStyle = '#12061e'; ctx.strokeStyle = 'rgba(200,140,255,.9)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x2, y2, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    if (!dead && !h.icon && h.type !== 'darkness') { // small life bar
      const w = 22, k = Math.max(0, h.hp / h.maxHp), top = h.y - (h.type === 'wolf' ? 24 : 32);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, top, w + 2, 5);
      ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, top + 1, w * k, 3);
    }
  }
