  // ---------- big visual effects (purely cosmetic) ----------
  let vfx = [];
  function updateVfx(dt) {
    for (let i = vfx.length - 1; i >= 0; i--) {
      const e = vfx[i]; e.t += dt;
      if (e.kind === 'droplet') { e.x += e.vx * dt; e.y += e.vy * dt; e.vy += 420 * dt; }
      if (e.kind === 'confetti') { e.x += e.vx * dt; e.y += e.vy * dt; e.vx *= 1 - dt * 1.5; e.vy = Math.min(60, e.vy + 300 * dt); e.rot += e.spin * dt; e.x += Math.sin(e.t * 6 + e.rot) * 20 * dt; }
      if (e.t > e.max) vfx.splice(i, 1);
    }
  }
  function splashDrops(x, y, n, sp) { // droplets that fly up and fall back with gravity
    for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = sp * (.5 + Math.random() * .7); vfx.push({ kind: 'droplet', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, max: .5 + Math.random() * .4, r: 1.5 + Math.random() * 2 }); }
  }
  const ease = k => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
  function drawVfxGround() {
    for (const e of vfx) {
      const k = e.t / e.max;
      if (e.kind === 'ripple') {
        ctx.strokeStyle = `rgba(${e.col || '170,230,255'},${.7 * (1 - k)})`; ctx.lineWidth = 2.5 * (1 - k) + .5;
        ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r * ease(k), e.r * ease(k) * .38, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (e.kind === 'foam') {
        ctx.fillStyle = `rgba(90,170,230,${.45 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(e.x, e.y, 9 + k * 14, (9 + k * 14) * .4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(235,250,255,${.6 * (1 - k)})`; for (let j = 0; j < 4; j++) { const a = j * 1.7 + e.seed; ctx.beginPath(); ctx.arc(e.x + Math.cos(a) * (6 + k * 10), e.y + Math.sin(a) * (2 + k * 4), 1.6 * (1 - k) + .4, 0, Math.PI * 2); ctx.fill(); }
      } else if (e.kind === 'crater') { // scorched ground with dying embers
        const f = 1 - k;
        ctx.fillStyle = `rgba(30,18,12,${.55 * f})`; ctx.beginPath(); ctx.ellipse(e.x, e.y, 30, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(255,${120 + 60 * f | 0},40,${.8 * f * f})`; ctx.lineWidth = 2;
        for (let j = 0; j < 7; j++) { const a = j / 7 * Math.PI * 2 + e.seed; ctx.beginPath(); ctx.moveTo(e.x + Math.cos(a) * 8, e.y + Math.sin(a) * 3); ctx.lineTo(e.x + Math.cos(a + .2) * 26, e.y + Math.sin(a + .2) * 10); ctx.stroke(); }
      } else if (e.kind === 'scar') { // the Champion's slash leaves a glowing cut on the floor
        ctx.strokeStyle = `rgba(190,110,255,${.6 * (1 - k)})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(e.x, e.y + 8, 70, 22, 0, e.face > 0 ? -1.2 : Math.PI - 1.2, e.face > 0 ? 1.2 : Math.PI + 1.2); ctx.stroke();
      }
    }
  }
  function drawVfxTop() {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const e of vfx) {
      const k = e.t / e.max;
      ctx.globalCompositeOperation = e.kind === 'jaws' || e.kind === 'crescent' || e.kind === 'thrust' || e.kind === 'heart' || e.kind === 'confetti' ? 'source-over' : 'lighter';
      if (e.kind === 'confetti') { ctx.save(); ctx.globalAlpha = Math.min(1, (e.max - e.t) / .4); ctx.translate(e.x, e.y); ctx.rotate(e.rot); ctx.fillStyle = e.col; ctx.fillRect(-2, -1, 4, 2.4 * Math.abs(Math.cos(e.rot * 2)) + .6); ctx.restore(); continue; }
      if (e.kind === 'thrust') { // a rapid sword thrust
        const f = 1 - k, ex = e.x + Math.cos(e.a) * e.len * (0.4 + ease(k * 2) * 0.6), ey = e.y + Math.sin(e.a) * e.len * (0.4 + ease(k * 2) * 0.6);
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(255,80,60,${.45 * f})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.strokeStyle = `rgba(255,240,230,${f})`; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.lineCap = 'butt';
      }
      if (e.kind === 'droplet') {
        ctx.fillStyle = `rgba(170,225,255,${.9 * (1 - k)})`; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
      } else if (e.kind === 'dmg') { // how much a hit took off: bigger and brighter for harder hits, orange for fire
        const pop = Math.min(1, e.t / .12), sz = (9 + Math.min(9, e.v / 7)) * (.7 + .3 * pop), yy = e.y - k * 20, txt = '-' + (e.v < 10 && dsAny() ? +e.v.toFixed(1) : Math.round(e.v));
        ctx.globalCompositeOperation = 'source-over'; ctx.font = `bold ${Math.round(sz)}px Georgia, serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = `rgba(30,6,0,${1 - k * k})`; ctx.strokeText(txt, e.x, yy); ctx.fillStyle = `rgba(${e.col},${1 - k * k})`; ctx.fillText(txt, e.x, yy);
      } else if (e.kind === 'txt') {
        ctx.globalCompositeOperation = 'source-over'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillStyle = `rgba(120,255,170,${1 - k})`; ctx.fillText(e.txt, e.x, e.y - k * 18);
      } else if (e.kind === 'heart') { // a heart flying from the crowd to the fighter
        if (e.t < 0) continue;
        const p = ease(k), hx = e.x + (e.tx - e.x) * p, hy = e.y + (e.ty - e.y) * p - Math.sin(p * Math.PI) * 40, s = 4 + Math.sin(e.t * 12) * .8;
        ctx.fillStyle = `rgba(${e.col},${1 - Math.max(0, k - .8) * 5})`; ctx.strokeStyle = `rgba(255,255,255,${.9 - Math.max(0, k - .8) * 4.5})`; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(hx, hy + s); ctx.bezierCurveTo(hx - s * 2, hy - s * .4, hx - s, hy - s * 1.8, hx, hy - s * .6); ctx.bezierCurveTo(hx + s, hy - s * 1.8, hx + s * 2, hy - s * .4, hx, hy + s); ctx.fill(); ctx.stroke();
      } else if (e.kind === 'flash') {
        const r = e.r * (.4 + ease(k) * .8), g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r);
        g.addColorStop(0, `rgba(255,255,255,${.5 * (1 - k)})`); g.addColorStop(.35, `rgba(${e.col},${.4 * (1 - k)})`); g.addColorStop(1, `rgba(${e.col},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, r, 0, Math.PI * 2); ctx.fill();
      } else if (e.kind === 'firering') {
        const r = 10 + ease(k) * 46;
        ctx.strokeStyle = `rgba(255,170,60,${.9 * (1 - k)})`; ctx.lineWidth = 9 * (1 - k) + 1;
        ctx.beginPath(); ctx.ellipse(e.x, e.y, r, r * .4, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = `rgba(255,240,190,${1 - k})`; ctx.lineWidth = 2; ctx.stroke();
      } else if (e.kind === 'crescent') { // Champion's lethal slash: a widening crescent of violet light
        const r = (26 + ease(k * 1.6) * 70) * (e.sc || 1), a0 = -1.8, a1 = 1.4, f = 1 - k;
        ctx.save(); ctx.translate(e.x, e.y); ctx.scale(e.face, 1);
        for (const [w, c] of [[24 * f + 4, `rgba(120,50,220,${.28 * f})`], [11 * f + 3, `rgba(165,90,255,${.85 * f})`], [3.5, `rgba(250,235,255,${f})`]]) {
          ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.stroke();
        }
        ctx.fillStyle = `rgba(225,190,255,${f})`;
        for (let j = 0; j < 12; j++) { const a = a0 + (a1 - a0) * ((j * 0.37 + e.seed) % 1), rr = r + Math.sin(j * 7 + e.t * 30) * 8; ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, 1.8 * f + .5, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      } else if (e.kind === 'jaws') { // giant water jaws snapping shut on the target
        const close = ease(e.t / 0.16), f = e.t < 0.16 ? Math.min(1, e.t / 0.06) : 1 - (e.t - 0.16) / (e.max - 0.16);
        const gap = (1 - close) * 30;
        ctx.save(); ctx.translate(e.x, e.y); ctx.scale(e.face * (e.s || 1), e.s || 1);
        for (const dir of [-1, 1]) {
          ctx.save(); ctx.translate(0, dir * (gap + 2));
          const g = ctx.createLinearGradient(0, 0, 0, dir * 22);
          g.addColorStop(0, `rgba(110,190,245,${.9 * f})`); g.addColorStop(1, `rgba(25,85,170,${.55 * f})`);
          ctx.fillStyle = g; ctx.strokeStyle = `rgba(15,50,110,${.8 * f})`; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(0, dir * 10, 34, 13, 0, dir < 0 ? Math.PI : 0, dir < 0 ? Math.PI * 2 : Math.PI); ctx.fill(); ctx.stroke();
          ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.lineWidth = 1;
          for (let j = -3; j <= 3; j++) { const tx = j * 9; ctx.beginPath(); ctx.moveTo(tx - 4, 0); ctx.lineTo(tx, -dir * 10 * (1 - Math.abs(j) * .08)); ctx.lineTo(tx + 4, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
          ctx.strokeStyle = `rgba(200,240,255,${f})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, dir * 10, 30, 10, 0, dir < 0 ? Math.PI * 1.15 : .15 * Math.PI, dir < 0 ? Math.PI * 1.6 : .55 * Math.PI); ctx.stroke(); // shine
          ctx.restore();
        }
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function updateQMeteors(dt) {
    for (let i = qmeteors.length - 1; i >= 0; i--) {
      const q = qmeteors[i]; q.t += dt;
      if (q.t >= 1.1) {
        const d = dragon;
        if (!d.dead && d.inv <= 0 && Math.hypot(d.x - q.x, d.y - q.y) < 30) hurtDragon({ x: q.x, y: q.y - 10, dmg: 24 });
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - q.x, m.y - q.y) < 30) hurtMinion(m, { x: q.x, y: q.y - 10, dmg: 24 });
        burst(q.x, q.y, 30, [255, 190, 90]); shocks.push({ x: q.x, y: q.y, t: 0 }); shake = Math.max(shake, .3);
        vfx.push({ kind: 'flash', x: q.x, y: q.y - 6, t: 0, max: .35, r: 70, col: '255,170,60' }, { kind: 'firering', x: q.x, y: q.y + 2, t: 0, max: .5 }, { kind: 'crater', x: q.x, y: q.y + 2, t: 0, max: 2.6, seed: Math.random() * 6 });
        for (let k = 0; k < 8; k++) smoke.push({ x: q.x + (Math.random() - .5) * 30, y: q.y - 4, vx: (Math.random() - .5) * 40, vy: -30 - Math.random() * 20, life: 0, max: 1.2, size: 6 + Math.random() * 4 });
        qmeteors.splice(i, 1);
      }
    }
  }
  function drawQMeteors() {
    for (const q of qmeteors) {
      const k = Math.min(1, q.t / 1.1);
      ctx.fillStyle = `rgba(255,40,30,${.15 + k * .3})`; ctx.strokeStyle = `rgba(255,60,40,${.5 + k * .5})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(q.x, q.y, 30 * (.5 + k * .5), 11 * (.5 + k * .5), 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = `rgba(255,200,120,${.3 + k * .5})`; ctx.lineWidth = 1; // closing target ring
      ctx.beginPath(); ctx.ellipse(q.x, q.y, 30 * (1.6 - k * .6), 11 * (1.6 - k * .6), 0, 0, Math.PI * 2); ctx.stroke();
    }
  }
  function drawQMeteorsTop() { // blazing rocks streaking down at an angle with a fiery tail
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const q of qmeteors) {
      if (q.t <= 0.6) continue;
      const f = ease((q.t - 0.6) / 0.5), sx = q.x - 120, sy = q.y - 260, x = sx + (q.x - sx) * f, y = sy + (q.y - sy) * f;
      const tx = x - 120 / 286 * 70, ty = y - 260 / 286 * 70;
      const tg = ctx.createLinearGradient(x, y, tx, ty);
      tg.addColorStop(0, 'rgba(255,230,160,.95)'); tg.addColorStop(.4, 'rgba(255,120,30,.6)'); tg.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.strokeStyle = tg; ctx.lineCap = 'round';
      ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.lineWidth = 6; ctx.stroke();
      const g = ctx.createRadialGradient(x, y, 1, x, y, 16);
      g.addColorStop(0, '#ffffff'); g.addColorStop(.3, '#ffe08a'); g.addColorStop(.6, 'rgba(255,130,40,.8)'); g.addColorStop(1, 'rgba(255,60,20,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
      if (Math.random() < .3) fire.push({ x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 6, vx: (Math.random() - .5) * 20, vy: -20, life: 0, max: .25, size: 1.8, hot: false });
    }
    ctx.lineCap = 'butt'; ctx.restore();
  }
  function updateRays(dt) {
    for (let i = rays.length - 1; i >= 0; i--) {
      const r = rays[i]; r.t += dt;
      if (r.t >= 0.35 && !r.hit) { // the beam fires: hurts everything along its line
        r.hit = true; shake = Math.max(shake, .15);
        const near = o => { const px = o.x - r.x1, py = o.y - 4 - r.y1, along = px * r.dx + py * r.dy; return along > 0 && along < r.len && Math.abs(px * r.dy - py * r.dx) < 11; };
        if (!dragon.dead && dragon.inv <= 0 && near(dragon)) hurtDragon({ x: r.x1, y: r.y1, dmg: r.dmg || 18, ranged: true });
        for (const m of minions) if (m.state !== 'dead' && near(m)) hurtMinion(m, { x: r.x1, y: r.y1, dmg: r.dmg || 18, ranged: true });
      }
      if (r.t > 0.55) rays.splice(i, 1);
    }
  }
  function drawRays() {
    ctx.save();
    for (const r of rays) {
      const x2 = r.x1 + r.dx * r.len, y2 = r.y1 + r.dy * r.len;
      if (!r.hit) { // aiming: a thin line and a light gathering at the source
        const k = r.t / 0.35;
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = r.dark ? `rgba(190,120,255,${.25 + k * .5})` : `rgba(255,225,140,${.25 + k * .5})`; ctx.lineWidth = 1; ctx.setLineDash([4, 4]); ctx.lineDashOffset = -r.t * 60;
        ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createRadialGradient(r.x1, r.y1, 0, r.x1, r.y1, 4 + k * 10);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.5, r.dark ? `rgba(170,90,255,${.8 * k})` : `rgba(255,220,120,${.8 * k})`); g.addColorStop(1, r.dark ? 'rgba(120,40,220,0)' : 'rgba(255,200,80,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x1, r.y1, 4 + k * 10, 0, Math.PI * 2); ctx.fill();
      } else { // the beam: wide glow, bright body and a white-hot core
        const k = Math.max(0, 1 - (r.t - 0.35) / 0.2);
        ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
        if (r.dark) { // darkness: a black beam inside a violet glow
          for (const [w, c, op] of [[24 * k + 4, `rgba(140,60,255,${.35 * k})`, 'lighter'], [12 * k + 3, `rgba(20,0,35,${.9 * k})`, 'source-over'], [3 * k + 1, `rgba(220,170,255,${k})`, 'lighter']]) {
            ctx.globalCompositeOperation = op; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(x2, y2); ctx.stroke();
          }
          ctx.lineCap = 'butt'; continue;
        }
        for (const [w, c] of [[26 * k + 4, `rgba(255,190,70,${.22 * k})`], [12 * k + 2, `rgba(255,225,140,${.75 * k})`], [3.5 * k + 1, `rgba(255,255,255,${k})`]]) {
          ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        for (let j = 0; j < 8; j++) { // sparkles running along it
          const p = ((j / 8) + r.t * 3) % 1, px = r.x1 + r.dx * r.len * p, py = r.y1 + r.dy * r.len * p;
          ctx.fillStyle = `rgba(255,250,220,${k})`; ctx.beginPath(); ctx.arc(px - r.dy * Math.sin(j * 5) * 6, py + r.dx * Math.sin(j * 5) * 6, 1.6, 0, Math.PI * 2); ctx.fill();
        }
        const g = ctx.createRadialGradient(r.x1, r.y1, 0, r.x1, r.y1, 18 * k + 2);
        g.addColorStop(0, `rgba(255,255,255,${k})`); g.addColorStop(1, 'rgba(255,210,100,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x1, r.y1, 18 * k + 2, 0, Math.PI * 2); ctx.fill();
        ctx.lineCap = 'butt';
      }
    }
    ctx.restore();
    ctx.setLineDash([]);
  }
  function updateSage(h, dt, tg, dx, dy, dist) {
    // basic attack: a bolt of golden lightning from his staff
    h.cdZap = Math.max(0, (h.cdZap === undefined ? 1 : h.cdZap) - dt);
    if (h.zapW > 0) {
      h.zapW -= dt;
      if (Math.random() < .7) sparks.push({ x: h.x + h.face * 12, y: h.y - 40, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, life: 0, max: .3, col: [255, 225, 140] });
      if (h.zapW <= 0 && tg && dist < 270) {
        fx.push({ x1: h.x + h.face * 12, y1: h.y - 40, x2: tg.x, y2: tg.y - 6, col: '255,225,140', t: .3, zig: true });
        burst(tg.x, tg.y - 6, 10, [255, 225, 140]);
        const src = { x: h.x, y: h.y, dmg: 22 * buffMul(h) };
        if (tg === dragon) { if (!dragon.inv || dragon.inv <= 0) hurtDragon(src); } else hurtMinion(tg, src);
      }
    } else if (!h.firing && h.cdZap <= 0 && tg && dist < 260) { h.zapW = 0.3; h.cdZap = 1.6; }
    // every 4 s a new energy sphere starts circling him; with 4, he fires them all within half a second
    if (!h.firing) { h.orbT += dt; if (h.orbs < 4 && h.orbT >= 2) { h.orbs++; h.orbT = 0; burst(h.x, h.y - 30, 8, [255, 220, 140]); } }
    if (h.orbs >= 4 && !h.firing) { h.firing = true; h.fireT = 0; h.fired = 0; }
    if (h.firing) { // each sphere becomes a beam: a thin aiming line, then the ray
      h.fireT += dt;
      while (h.fired < 4 && h.fireT >= h.fired * 0.15) {
        const foes = flechaEnemies(), t = foes[Math.floor(Math.random() * foes.length)];
        const a = h.t * 2 + (h.orbs - 1) / 4 * Math.PI * 2, ox = h.x + Math.cos(a) * 24, oy = h.y - 30 + Math.sin(a) * 10;
        if (t) { const ax = t.x - ox, ay = t.y - 4 - oy, al = Math.hypot(ax, ay) || 1; rays.push({ x1: ox, y1: oy, dx: ax / al, dy: ay / al, len: 340, t: 0, hit: false, dmg: 34 }); }
        h.fired++; h.orbs--;
      }
      if (h.fired >= 4) { h.firing = false; h.orbT = 0; }
    }
    // his one big golem (only once per fight); while it stands, he cannot fall
    h.cdG = Math.max(0, h.cdG - dt);
    if (h.cdG <= 0 && !h.golemDone) {
      h.golemDone = true;
      const gx = h.x - 40, gy = h.y + (Math.random() - .5) * 40;
      h.golem = summonGolem(solidAt(gx, gy) ? h.x : gx, solidAt(gx, gy) ? h.y + 30 : gy, true);
      if (city && city.map === 'school') { h.golem.maxHp = h.golem.hp = bossPool(BOSS_LV.school, 20); h.golem.dmg = Math.round(bossDmgAt(BOSS_LV.school) * 1.4 * 10) / 10; }
      fx.push({ x1: h.x, y1: h.y - 30, x2: gx, y2: gy, col: '255,220,140', t: .4 });
      say('¡El Sabio invoca un gran golem! Mientras viva, el Sabio no puede caer', '#ffe08a');
    }
    // drifts slowly, keeping his distance, but never gets stuck in a corner: back toward the middle of the hall's end
    let tvx = 0, tvy = 0;
    const hx = arena ? 17 * TILE : 63 * TILE, hy = arena ? 7 * TILE : 5.5 * TILE, fromMid = Math.hypot(h.x - hx, h.y - hy);
    const walls = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([ax, ay]) => solidAt(h.x + ax * 40, h.y + ay * 40)).length;
    if (walls >= 2 || (!arena && fromMid > 150)) { tvx = (hx - h.x) / (fromMid || 1) * h.speed * 1.6; tvy = (hy - h.y) / (fromMid || 1) * h.speed * 1.6; }
    else if (tg) {
      if (dist < 120) { tvx = -dx / dist * h.speed; tvy = -dy / dist * h.speed; }
      else if (dist > 220) { tvx = dx / dist * h.speed; tvy = dy / dist * h.speed; }
    }
    if (tg) h.face = dx > 0 ? 1 : -1;
    h.vx += (tvx - h.vx) * Math.min(1, dt * 4); h.vy += (tvy - h.vy) * Math.min(1, dt * 4);
    moveBody(h, dt, h.r);
  }
  function updateTrident(h, dt, tg, dx, dy, dist) {
    if (h.cdBite === undefined) h.cdBite = 4;
    for (const k of ['cdOrb', 'cdShark', 'cdSurf', 'cdTide', 'cdBite']) h[k] = Math.max(0, h[k] - dt);
    const d = dragon;
    let tvx = 0, tvy = 0;
    const slow = h.burn > 0 ? 0.8 : 1;
    switch (h.state) {
      case 'walk':
        if (!tg) break;
        if (h.cdTide <= 0 && h.hp < h.maxHp * 0.85) { h.state = 'tide'; h.st = 0; break; }
        if (h.cdOrb <= 0 && !d.dead && !(d.wet > 0) && Math.hypot(d.x - h.x, d.y - h.y) < 260) { h.state = 'orb'; h.st = 0; break; }
        if (h.cdShark <= 0) { h.state = 'shark'; h.st = 0; break; }
        if (h.cdBite <= 0 && dist > 40 && dist < 260) { h.state = 'sharkForm'; h.st = 0; h.cdBite = 99; break; }
        if (h.cdSurf <= 0 && dist > 60 && dist < 300) { h.state = 'surfWind'; h.st = 0; h.sx = dx / dist; h.sy = dy / dist; h.sLen = Math.min(0.8, (dist + 50) / 380); break; }
        if (dist < 44) { h.state = 'stab'; h.st = 0; h.jabs = 0; break; }
        tvx = dx / dist * h.speed; tvy = dy / dist * h.speed;
        break;
      case 'stab': { // three quick jabs with the trident
        if (tg && Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        const ux = tg ? dx / dist : h.face, uy = tg ? dy / dist : 0;
        h.stabA = Math.atan2(uy, Math.abs(ux)); // the trident points at the rival
        if (h.st > 0.16 + h.jabs * 0.22) {
          h.jabs++;
          const px = h.x + ux * 22, py = h.y + uy * 20, src = { x: h.x, y: h.y, dmg: h.dmg * 0.45 * buffMul(h) };
          if (!d.dead && d.inv <= 0 && Math.hypot(d.x - px, d.y - py) < 24) hurtDragon(src);
          for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - px, m.y - py) < 24) hurtMinion(m, src);
          sparks.push({ x: px, y: py - 4, vx: ux * 40, vy: uy * 40 - 10, life: 0, max: .2, col: [220, 240, 255] });
          if (h.jabs >= 3) { h.state = 'recover'; h.st = 0; }
        }
        break;
      }
      case 'sharkForm': // a ghostly shark wraps around him
        h.vx *= .8; h.vy *= .8;
        if (tg && Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
        if (h.st < dt * 1.5) { for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 10, t: -k * .18, max: .8, r: 60 }); }
        if (Math.random() < .5) splashDrops(h.x + (Math.random() - .5) * 30, h.y + 8, 1, 120);
        if (h.st > 0.8) {
          h.state = 'sharkDash'; h.st = 0; h.sx = dx / dist; h.sy = dy / dist; h.biteT = tg; h.foamT = 0; h.sharkLeft = 2;
          splashDrops(h.x, h.y + 6, 16, 200); vfx.push({ kind: 'flash', x: h.x, y: h.y - 10, t: 0, max: .3, r: 45, col: '90,180,255' });
          shake = Math.max(shake, .25);
        }
        break;
      case 'sharkDash': { // a short surf straight at the target, ends in a bite
        if (h.biteT && h.biteT.state !== 'dead' && !h.biteT.dead) { const bx = h.biteT.x - h.x, by = h.biteT.y - h.y, bl = Math.hypot(bx, by) || 1; h.sx += (bx / bl - h.sx) * Math.min(1, dt * 3); h.sy += (by / bl - h.sy) * Math.min(1, dt * 3); }
        h.vx = h.sx * 300; h.vy = h.sy * 300; h.face = h.sx > 0 ? 1 : -1; moveBody(h, dt, h.r);
        h.foamT -= dt;
        if (h.foamT <= 0) { h.foamT = 0.03; vfx.push({ kind: 'foam', x: h.x - h.sx * 8, y: h.y + 9, t: 0, max: .7, seed: Math.random() * 6 }); }
        if (Math.random() < .6) splashDrops(h.x - h.sx * 14, h.y + 6, 1, 150);
        const hit = flechaEnemies().find(o => Math.hypot(o.x - h.x, o.y - h.y) < 28);
        if (hit || h.st > 0.7) {
          if (hit) {
            const src = { x: h.x, y: h.y, dmg: h.dmg * 2.1 * buffMul(h) };
            if (hit === d) { if (d.inv <= 0) hurtDragon(src); d.vx += h.sx * 160; d.vy += h.sy * 160; } else hurtMinion(hit, src);
            shake = Math.max(shake, .3);
          }
          const jx = hit ? hit.x : h.x + h.sx * 30, jy = (hit ? hit.y : h.y + h.sy * 30) - 6;
          vfx.push({ kind: 'jaws', x: jx, y: jy, face: h.face, t: 0, max: .55 });
          h.chomp = { x: jx, y: jy, t: 0 };
          h.state = 'sharkBite'; h.st = 0; h.vx *= .2; h.vy *= .2; h.cdBite = 9;
        }
        return;
      }
      case 'sharkBite':
        if (h.chomp && h.st >= 0.16) { // the jaws slam shut: flash, splash ring and a burst of water
          const c = h.chomp; h.chomp = null;
          vfx.push({ kind: 'flash', x: c.x, y: c.y, t: 0, max: .35, r: 50, col: '90,180,255' });
          for (let k = 0; k < 2; k++) vfx.push({ kind: 'ripple', x: c.x, y: c.y + 14, t: -k * .1, max: .7, r: 80 });
          splashDrops(c.x, c.y + 4, 26, 260); splashes.push({ x: c.x, y: c.y + 14, t: 0, big: true });
          shake = Math.max(shake, .5); if (navigator.vibrate) navigator.vibrate(60);
        }
        if (h.st > 0.55) {
          if ((h.sharkLeft || 0) > 1 && tg) { // still a shark: it turns and charges for a second bite
            h.sharkLeft--; h.state = 'sharkDash'; h.st = 0; h.sx = dx / dist; h.sy = dy / dist; h.biteT = tg; h.foamT = 0;
            splashDrops(h.x, h.y + 6, 12, 200); vfx.push({ kind: 'flash', x: h.x, y: h.y - 10, t: 0, max: .3, r: 45, col: '90,180,255' });
          } else { h.state = 'recover'; h.st = 0; h.sharkLeft = 0; }
        }
        break;
      case 'windup': // trident poke
        if (h.st > 0.4) {
          const px = h.x + h.face * 16;
          if (!d.dead && d.inv <= 0 && Math.hypot(d.x - px, d.y - h.y) < 26) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg });
          for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - px, m.y - h.y) < 26) hurtMinion(m, { x: h.x, y: h.y, dmg: h.dmg });
          h.state = 'recover'; h.st = 0;
        }
        break;
      case 'orb': // a ball of water that puts out your fire
        if (h.st > 0.5) {
          const ox = h.x + h.face * 12, oy = h.y - 14, ax = d.x - ox, ay = d.y - 4 - oy, al = Math.hypot(ax, ay) || 1;
          arrows.push({ x: ox, y: oy, vx: ax / al * 230, vy: ay / al * 230, life: 0, dmg: 5, water: true, ball: true });
          h.state = 'recover'; h.st = 0; h.cdOrb = 11;
        }
        break;
      case 'shark': // a shark leaps out of a puddle under its target
        if (h.st > 0.4) {
          const foes = flechaEnemies(); const t = foes[Math.floor(Math.random() * foes.length)];
          if (t) makePuddle(t.x, t.y + 4, 1.6, false);
          h.state = 'recover'; h.st = 0; h.cdShark = 6;
        }
        break;
      case 'surfWind':
        h.face = h.sx > 0 ? 1 : -1;
        if (h.st > 0.55) { h.state = 'surf'; h.st = 0; h.surfHit = new Set(); }
        break;
      case 'surf': { // rides his own wave straight at you
        h.vx = h.sx * 380; h.vy = h.sy * 380; moveBody(h, dt, h.r);
        if (Math.random() < .9) sparks.push({ x: h.x - h.sx * 10 + (Math.random() - .5) * 12, y: h.y + 8, vx: -h.sx * 80, vy: -40 - Math.random() * 40, life: 0, max: .45, col: [150, 210, 255] });
        if (Math.random() < .35) splashes.push({ x: h.x, y: h.y + 8, t: 0 });
        for (const o of flechaEnemies()) if (!h.surfHit.has(o) && Math.hypot(o.x - h.x, o.y - h.y) < 24) {
          h.surfHit.add(o);
          if (o === d) { if (d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: 22 }); d.vx += h.sx * 200; d.vy += h.sy * 200; }
          else hurtMinion(o, { x: h.x, y: h.y, dmg: 22 });
        }
        if (h.st > h.sLen) { h.state = 'recover'; h.st = 0; h.cdSurf = 5; h.vx *= .2; h.vy *= .2; }
        return;
      }
      case 'tide': // raises the trident: heals slowly and fills the ground with shark puddles
        if (h.st < dt * 1.5) { for (const o of flechaEnemies()) makePuddle(o.x + (Math.random() - .5) * 20, o.y + 4, 4.5, true); makePuddle(h.x + (Math.random() - .5) * 160, h.y + (Math.random() - .5) * 80, 4.5, true); }
        h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.045 * dt);
        if (Math.random() < .4) sparks.push({ x: h.x + (Math.random() - .5) * 20, y: h.y - Math.random() * 30, vx: 0, vy: -40, life: 0, max: .6, col: [150, 230, 255] });
        if (h.st > 4) { h.state = 'recover'; h.st = 0; h.cdTide = 16; puddles = puddles.filter(p => !p.multi); }
        break;
      case 'recover': if (h.st > 0.4) { h.state = 'walk'; h.st = 0; } break;
    }
    if (h.state === 'walk' && tg && Math.abs(dx) > 2) h.face = dx > 0 ? 1 : -1;
    h.vx += (tvx * slow - h.vx) * Math.min(1, dt * 8);
    h.vy += (tvy * slow - h.vy) * Math.min(1, dt * 8);
    moveBody(h, dt, h.r);
  }
  function updateWater(dt) {
    for (let i = puddles.length - 1; i >= 0; i--) {
      const p = puddles[i]; p.t += dt; p.bite = Math.max(0, p.bite - dt);
      p.next -= dt;
      if (p.next <= 0) { // a shark jumps out of the water and bites
        const big = !p.multi, rad = big ? 28 : 18;
        p.bite = big ? 0.65 : 0.5; p.next = p.multi ? 1.3 : 99;
        const d = dragon;
        if (!d.dead && d.inv <= 0 && Math.hypot(d.x - p.x, d.y - p.y) < rad) { hurtDragon({ x: p.x, y: p.y + 10, dmg: p.multi ? 16 : 25 }); nudge(d, (d.x - p.x) || (Math.random() - .5), (d.y - p.y) || 1, big ? 460 : 280, big ? 0.22 : 0.14); }
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - p.x, m.y - p.y) < rad) { hurtMinion(m, { x: p.x, y: p.y + 10, dmg: p.multi ? 16 : 25 }); nudge(m, (m.x - p.x) || (Math.random() - .5), (m.y - p.y) || 1, big ? 420 : 240); }
        if (big) { // a burst of water as it breaks the surface
          splashDrops(p.x, p.y, 26, 280); splashes.push({ x: p.x, y: p.y + 2, t: 0, big: true });
          for (let k = 0; k < 2; k++) vfx.push({ kind: 'ripple', x: p.x, y: p.y + 2, t: -k * .12, max: .7, r: 70 });
          vfx.push({ kind: 'flash', x: p.x, y: p.y - 10, t: 0, max: .3, r: 40, col: '90,180,255' });
          shake = Math.max(shake, .3); sfx('hit');
        }
        for (let k = 0; k < 10; k++) sparks.push({ x: p.x + (Math.random() - .5) * 20, y: p.y, vx: (Math.random() - .5) * 60, vy: -60 - Math.random() * 40, life: 0, max: .5, col: [150, 210, 255] });
      }
      if (p.t > p.life) puddles.splice(i, 1);
    }
    for (let i = splashes.length - 1; i >= 0; i--) { splashes[i].t += dt; if (splashes[i].t > (splashes[i].big ? 0.9 : 0.5)) splashes.splice(i, 1); }
    const d = dragon;
    if (d.wet > 0) { d.wet -= dt; if (Math.random() < .15) sparks.push({ x: d.x + (Math.random() - .5) * 16, y: d.y - 4, vx: 0, vy: 30, life: 0, max: .4, col: [150, 210, 255] }); }
  }
  function drawShark(x, y, k, dir) { // k: 0..1 through the leap
    const ax = x + (k - 0.5) * 32 * dir, ay = y - Math.sin(k * Math.PI) * 22;
    ctx.save(); ctx.translate(ax, ay); ctx.scale(dir, 1); ctx.rotate((k - 0.5) * 1.6);
    ctx.fillStyle = '#6e8496'; ctx.beginPath(); ctx.ellipse(0, 0, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8eef2'; ctx.beginPath(); ctx.ellipse(1, 2.5, 10, 3, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#5a6e80'; ctx.beginPath(); ctx.moveTo(-2, -5); ctx.lineTo(3, -12); ctx.lineTo(5, -5); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-19, -6); ctx.lineTo(-17, 0); ctx.lineTo(-19, 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(7, -2, 1.6, 1.6);
    ctx.fillStyle = '#7a1d1d'; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(7, 1); ctx.lineTo(13, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) ctx.fillRect(8.5 + i * 1.5, 0.6, .8, 1.4);
    ctx.restore();
  }
  function drawGhostShark(h) { // a giant shark made of glowing water around the Sea Lord
    const form = h.state === 'sharkForm', dash = h.state === 'sharkDash', bite = h.state === 'sharkBite';
    const a = form ? Math.min(1, h.st / 0.6) : bite ? Math.max(0, 1 - h.st / 0.55) : 1;
    const grow = form ? .45 + ease(h.st / 0.8) * .55 : 1;
    const open = bite ? Math.max(0, 1 - h.st / 0.12) : dash ? .9 + Math.sin(h.t * 20) * .1 : .25 + Math.sin(h.t * 6) * .1;
    ctx.save();
    if (form) { // water spiralling up around him
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 22; i++) {
        const p = (h.st * 1.4 + i / 22) % 1, ang = h.st * 10 + i * 2.4, rr = 30 * (1 - p) + 8;
        ctx.fillStyle = `rgba(150,220,255,${.8 * (1 - p) * a})`;
        ctx.beginPath(); ctx.arc(h.x + Math.cos(ang) * rr, h.y + 8 - p * 60 + Math.sin(ang) * rr * .35, 2.2 * (1 - p) + .8, 0, Math.PI * 2); ctx.fill();
      }
      const g = ctx.createRadialGradient(h.x, h.y + 8, 2, h.x, h.y + 8, 50);
      g.addColorStop(0, `rgba(90,190,255,${.5 * a})`); g.addColorStop(1, 'rgba(60,140,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(h.x, h.y + 8, 50, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    if (dash) { // the curling wave he rides on
      ctx.save(); ctx.translate(h.x, h.y + 10); ctx.scale(-h.face, 1);
      const wg = ctx.createLinearGradient(0, -34, 0, 4);
      wg.addColorStop(0, 'rgba(230,250,255,.95)'); wg.addColorStop(.35, 'rgba(90,180,240,.85)'); wg.addColorStop(1, 'rgba(30,90,170,.5)');
      ctx.fillStyle = wg; ctx.beginPath();
      ctx.moveTo(-26, 4); ctx.quadraticCurveTo(-20, -8, 2, -10); ctx.quadraticCurveTo(22, -16, 30, -34 + Math.sin(h.t * 18) * 2);
      ctx.quadraticCurveTo(40, -26, 34, -16); ctx.quadraticCurveTo(40, -6, 46, 4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      for (let j = 0; j < 6; j++) { const fx = 20 + j * 4, fy = -30 + Math.abs(j - 2) * 3 + Math.sin(h.t * 25 + j) * 1.5; ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    ctx.globalAlpha = .75 * a;
    ctx.translate(h.x, h.y - 20 * (h.sharkK || 1) - (dash ? 6 * (h.sharkK || 1) : 0)); ctx.scale(h.face * 2.6 * grow * (h.sharkK || 1), 2.6 * grow * (h.sharkK || 1));
    if (dash) ctx.rotate(Math.sin(h.t * 12) * .05);
    ctx.shadowColor = 'rgba(120,220,255,.9)'; ctx.shadowBlur = 14;
    const bg = ctx.createLinearGradient(0, -7, 0, 7);
    if (h.lv3) { bg.addColorStop(0, '#2a9ad8'); bg.addColorStop(.5, '#a8ecff'); bg.addColorStop(1, '#fff8d0'); } else { bg.addColorStop(0, '#3f86c0'); bg.addColorStop(.55, '#7fc4ee'); bg.addColorStop(1, '#e6f6ff'); }
    ctx.fillStyle = bg; ctx.beginPath();
    ctx.moveTo(15, 0); ctx.quadraticCurveTo(10, -7, -2, -6.5); ctx.quadraticCurveTo(-11, -5, -14, -1); ctx.lineTo(-14, 1.5);
    ctx.quadraticCurveTo(-8, 6, 2, 6); ctx.quadraticCurveTo(11, 6, 15, 2); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0;
    const tw = Math.sin(h.t * (dash ? 22 : 10)) * 2.5; // tail and fins
    ctx.fillStyle = '#3f86c0';
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-21, -8 + tw); ctx.lineTo(-18, 0); ctx.lineTo(-21, 7 + tw); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(2, -14); ctx.lineTo(5, -6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1, 4); ctx.lineTo(-4, 10); ctx.lineTo(5, 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30,70,120,.6)'; ctx.lineWidth = .6; // gills
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(5 - j * 1.6, -3); ctx.lineTo(4 - j * 1.6, 2); ctx.stroke(); }
    // jaws
    ctx.fillStyle = '#5a1020'; ctx.beginPath(); ctx.moveTo(15.5, -0.5 - open * 3.5); ctx.lineTo(6, 1); ctx.lineTo(15.5, 2.5 + open * 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      const tx = 7.5 + i * 2;
      ctx.beginPath(); ctx.moveTo(tx, -0.2 - open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + .8, 1.3 - open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + 1.6, -0.2 - open * 2.6 * (i + 1) / 4); ctx.fill();
      ctx.beginPath(); ctx.moveTo(tx, 2.2 + open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + .8, 0.8 + open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + 1.6, 2.2 + open * 2.6 * (i + 1) / 4); ctx.fill();
    }
    // glowing eye, with a streak when it charges
    ctx.globalCompositeOperation = 'lighter';
    if (h.lv3) { ctx.strokeStyle = 'rgba(255,245,160,.95)'; ctx.lineWidth = .7; for (let j = 0; j < 3; j++) { const ph = Math.floor(h.t * 14 + j * 5); ctx.beginPath(); let px = 10 - j * 9; ctx.moveTo(px, -5 + j * 4); for (let z = 1; z <= 4; z++) ctx.lineTo(px - z * 2.4, -5 + j * 4 + (z % 2 ? -2.4 : 2.4) * (.5 + Math.abs(Math.sin(ph * 7.1 + z + j)))); ctx.stroke(); } }
    const eg = ctx.createRadialGradient(8, -2.4, 0, 8, -2.4, 3.5);
    eg.addColorStop(0, 'rgba(255,255,255,1)'); eg.addColorStop(.4, h.lv3 ? 'rgba(255,225,90,.95)' : 'rgba(120,240,255,.9)'); eg.addColorStop(1, 'rgba(60,200,255,0)');
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(8, -2.4, 3.5, 0, Math.PI * 2); ctx.fill();
    if (dash) { ctx.strokeStyle = 'rgba(140,240,255,.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, -2.4); ctx.lineTo(-6, -3.2); ctx.stroke(); }
    ctx.restore();
  }
  function drawBigShark(p, time) { // a huge shark bursting out of the pool, jaws wide open, trailing water
    const k = 1 - p.bite / 0.65, dir = p.x > dragon.x ? -1 : 1, sc = 2;
    const ax = p.x + (k - 0.5) * 40 * dir, ay = p.y - 4 - Math.sin(k * Math.PI) * 50;
    if (k < 0.45) { // the water column it leaves behind
      const h = Math.sin(k / 0.45 * Math.PI) * 46;
      const g = ctx.createLinearGradient(p.x, p.y, p.x, p.y - h);
      g.addColorStop(0, 'rgba(90,170,230,.85)'); g.addColorStop(1, 'rgba(230,250,255,.2)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p.x - 16, p.y); ctx.quadraticCurveTo(p.x - 6, p.y - h, p.x, p.y - h - 6); ctx.quadraticCurveTo(p.x + 6, p.y - h, p.x + 16, p.y); ctx.closePath(); ctx.fill();
    }
    ctx.save(); ctx.translate(ax, ay); ctx.scale(dir * sc, sc); ctx.rotate((k - 0.5) * 1.4);
    const open = Math.max(0, Math.sin(k * Math.PI)) ;
    ctx.fillStyle = '#5f7488'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 6.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8eef2'; ctx.beginPath(); ctx.ellipse(1, 2.6, 11, 3.2, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#4a5e72'; ctx.beginPath(); ctx.moveTo(-2, -5.5); ctx.lineTo(3, -13); ctx.lineTo(5.5, -5.5); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-20, -7 + Math.sin(time * 20) * 1.5); ctx.lineTo(-18, 0); ctx.lineTo(-20, 7 + Math.sin(time * 20) * 1.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a1020'; ctx.beginPath(); ctx.moveTo(14.5, -1 - open * 3.5); ctx.lineTo(6, 1); ctx.lineTo(14.5, 3 + open * 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) { const tx = 7.5 + i * 1.8; ctx.beginPath(); ctx.moveTo(tx, -.5 - open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + .8, 1 - open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + 1.6, -.5 - open * 2.6 * (i + 1) / 4); ctx.fill(); ctx.beginPath(); ctx.moveTo(tx, 2.5 + open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + .8, 1 + open * 2.6 * (i + 1) / 4); ctx.lineTo(tx + 1.6, 2.5 + open * 2.6 * (i + 1) / 4); ctx.fill(); }
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(7, -2.6, 1.8, 1.8);
    ctx.restore();
    if (Math.random() < .7) splashDrops(ax - dir * 10, ay + 4, 1, 60); // water dripping off it
  }
  function drawWater(time) {
    for (const p of puddles) {
      const fade = Math.min(1, p.t / 0.3, (p.life - p.t) / 0.4);
      if (!p.multi) { // the big shark's pool: deep, rippling, with a fin circling faster and faster
        const g = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 32);
        g.addColorStop(0, `rgba(10,40,90,${.85 * fade})`); g.addColorStop(.7, `rgba(40,110,170,${.75 * fade})`); g.addColorStop(1, `rgba(90,170,220,${.4 * fade})`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p.x, p.y, 32, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(200,240,255,${.7 * fade})`; ctx.lineWidth = 1.5;
        for (let k = 0; k < 2; k++) { const rr = ((time * 18 + k * 12) % 26) + 4; ctx.globalAlpha = (1 - rr / 30) * fade; ctx.beginPath(); ctx.ellipse(p.x, p.y, rr, rr * .4, 0, 0, Math.PI * 2); ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (p.bite <= 0 && p.next > 0) {
          const a = time * (p.next < 0.4 ? 14 : 6), fx = p.x + Math.cos(a) * 18, fy = p.y + Math.sin(a) * 6;
          ctx.strokeStyle = 'rgba(220,245,255,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(fx, fy + 2, 9, 3, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#4a5e72'; ctx.beginPath(); ctx.moveTo(fx - 5, fy + 2); ctx.lineTo(fx + 1, fy - 12); ctx.lineTo(fx + 5, fy + 2); ctx.closePath(); ctx.fill();
        }
        continue;
      }
      ctx.fillStyle = `rgba(40,110,170,${.7 * fade})`; ctx.beginPath(); ctx.ellipse(p.x, p.y, 20, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(190,235,255,${.6 * fade})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(p.x, p.y, 14 + Math.sin(time * 6) * 2, 5, 0, 0, Math.PI * 2); ctx.stroke();
      if (p.bite > 0) drawShark(p.x, p.y - 2, 1 - p.bite / 0.5, p.x > dragon.x ? -1 : 1);
      else if (p.next < 0.5 && p.next > 0) { ctx.fillStyle = '#5a6e80'; const fx = p.x + Math.sin(time * 9) * 6; ctx.beginPath(); ctx.moveTo(fx - 3, p.y); ctx.lineTo(fx + 1, p.y - 8); ctx.lineTo(fx + 4, p.y); ctx.closePath(); ctx.fill(); }
    }
    for (const sp of splashes) {
      const k = sp.t / (sp.big ? 0.9 : 0.5), r = (sp.big ? 50 : 14) * k;
      ctx.strokeStyle = `rgba(200,240,255,${1 - k})`; ctx.lineWidth = sp.big ? 4 : 2;
      ctx.beginPath(); ctx.ellipse(sp.x, sp.y, r + 4, (r + 4) * .4, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (cine && cine.pool) { // arena: the pool the Sea Lord comes out of
      const P = cine.pool, f = Math.min(1, cine.t / 0.5, Math.max(0, (cine.len - cine.t) / 0.8));
      ctx.fillStyle = `rgba(40,110,170,${.75 * f})`; ctx.beginPath(); ctx.ellipse(P.x, P.y + 4, 46, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = `rgba(190,235,255,${.6 * f})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(P.x, P.y + 4, 36 + Math.sin(time * 5) * 3, 13, 0, 0, Math.PI * 2); ctx.stroke();
      if (!P.done) {
        const a = time * 3, fx = P.x + Math.cos(a) * 28, fy = P.y + 4 + Math.sin(a) * 9;
        ctx.strokeStyle = 'rgba(200,240,255,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(fx, fy + 2, 10, 3, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#5a6e80'; ctx.beginPath(); ctx.moveTo(fx - 5, fy + 2); ctx.lineTo(fx + 1, fy - 10); ctx.lineTo(fx + 5, fy + 2); ctx.closePath(); ctx.fill();
      }
    }
    // the shark fin circling in the lake until the boss comes out
    if (mode === 'island' && city && !city.spawned) {
      const a = time * (cine ? 3 : 1.2), fx = 52.5 * TILE + Math.cos(a) * 48, fy = 5.6 * TILE + Math.sin(a) * 26;
      ctx.strokeStyle = 'rgba(200,240,255,.5)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(fx, fy + 2, 10, 3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#5a6e80'; ctx.beginPath(); ctx.moveTo(fx - 5, fy + 2); ctx.lineTo(fx + 1, fy - 10); ctx.lineTo(fx + 5, fy + 2); ctx.closePath(); ctx.fill();
    }
  }

