  // ---------- Ignaroth, the ancestral dragon ----------
  const ELDER_C = { x: 71.5, y: 8 }; // the middle of the hoard chamber
  function updateElder(h, dt, tg, dx, dy, dist) {
    if (h.small) { updateElderArena(h, dt); return; }
    const d = dragon; for (const k of ['cdRoar', 'cdFlap', 'cdDivine', 'cdBite', 'cdBreath']) h[k] = Math.max(0, h[k] - dt);
    if (h.intro || h.dying || (h.desperate === 1 && cine)) { h.vx = h.vy = 0; return; }
    if (h.desperate === 1) h.hp = Math.max(h.hp, h.maxHp * .05); // immortal during his last stand
    if (!h.desperate && h.hp < h.maxHp * .1) { elderDespair(h); return; }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1; let tvx = 0, tvy = 0;
    switch (h.state) {
      case 'walk':
        if (Math.abs(ax) > 6) h.face = ax > 0 ? 1 : -1;
        if (h.cdDivine <= 0) { h.state = 'divine'; h.st = 0; city.divine = { t: 0, x: ELDER_C.x * TILE, y: ELDER_C.y * TILE, r: 11.6 * TILE }; say('¡FLAMAS DIVINAS! ¡Huye a una esquina!', '#ff7a3a', true); break; }
        if (h.cdRoar <= 0) { h.state = 'roar'; h.st = 0; break; }
        if (h.cdFlap <= 0 && al < 190) { h.state = 'flap'; h.st = 0; break; }
        if (h.cdBreath <= 0 && al < 210) { h.state = 'breath'; h.st = 0; h.fa = Math.atan2(ay, ax); h.tick = 0; break; }
        if (h.cdBite <= 0 && al < 120) { h.state = 'biteWind'; h.st = 0; break; }
        if (al > 100) { tvx = ax / al * h.speed; tvy = ay / al * h.speed; }
        break;
      case 'biteWind': if (h.st > .5) { h.state = 'bite'; h.st = 0; sfx('claw'); shake = Math.max(shake, .25); if (al < 130 && Math.sign(ax) === h.face && d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg }); } break;
      case 'bite': if (h.st > .45) { h.state = 'walk'; h.st = 0; h.cdBite = 1.5; } break;
      case 'breath': { h.firing = true; const mx = h.x + h.face * 200, my = h.y - 130, ta = Math.atan2(d.y - 6 - my, d.x - mx); // aimed from his mouth, down at you
        if (h.st < dt * 1.5) h.fa = ta; let tw = ta - h.fa; while (tw > Math.PI) tw -= Math.PI * 2; while (tw < -Math.PI) tw += Math.PI * 2; h.fa += Math.max(-1.4 * dt, Math.min(1.4 * dt, tw)); const a = h.fa;
        for (let k = 0; k < 4; k++) { const sa = a + (Math.random() - .5) * .4, v = 240 + Math.random() * 90; fire.push({ x: mx, y: my, vx: Math.cos(sa) * v, vy: Math.sin(sa) * v, life: 0, max: .75 + Math.random() * .2, size: 5 + Math.random() * 3, hot: false }); }
        h.tick -= dt; if (h.tick <= 0) { h.tick = .25; let da = ta - a; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (Math.hypot(d.x - mx, d.y - my) < 290 && Math.abs(da) < .38 && d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .45 }); }
        if (h.st > 1.5) { h.state = 'walk'; h.st = 0; h.firing = false; h.cdBreath = 6; } break; }
      case 'roar': // Lethal roar: everything shakes and rocks fall from the ceiling
        if (h.st > .6 && !h.roared) { h.roared = true; shake = 1.2; sfx('brazier'); if (navigator.vibrate) navigator.vibrate([120, 60, 200]); for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: h.x + h.face * 90, y: h.y - 80, t: -k * .12, max: 1, r: 260, col: '255,140,60' });
          city.falls = city.falls || []; for (let k = 0; k < 12; k++) { const near = k < 3; city.falls.push({ x: near ? d.x + (Math.random() - .5) * 90 : (61 + Math.random() * 21.5) * TILE, y: near ? d.y + (Math.random() - .5) * 60 : (1.6 + Math.random() * 13) * TILE, t: -(.2 + k * .12) }); } }
        if (h.st > 1.6) { h.state = 'walk'; h.st = 0; h.roared = false; h.cdRoar = 13; } break;
      case 'flap': // Wing beat: a gust that pushes you away and hurts a little
        if (h.st > .6 && !h.flapped) { h.flapped = true; shake = .5; sfx('fly');
          for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y, od = Math.hypot(ox, oy); if (od < 220) { if (o === dragon) { if (d.inv <= 0) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .4 }); } else hurtMinion(o, { x: h.x, y: h.y, dmg: h.dmg * .4 }); nudge(o, ox || 1, oy, 460, .35); } }
          for (let k = 0; k < 30; k++) { const a = Math.random() * Math.PI * 2, sp = 160 + Math.random() * 160; smoke.push({ x: h.x + Math.cos(a) * 40, y: h.y + 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .5, life: 0, max: .8, size: 6 }); }
          vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .6, r: 230, col: '220,220,255' }); }
        if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.flapped = false; h.cdFlap = 9; } break;
      case 'divine': { // Divine flames: a huge charge... launched at the middle of the chamber
        const D = city.divine; if (!D) { h.state = 'walk'; break; }
        if (D.t < 2.6) { for (let k = 0; k < 3; k++) { const a = Math.random() * Math.PI * 2, r = 50 + Math.random() * 40, mx = h.x + h.face * 200, my = h.y - 170; fire.push({ x: mx + Math.cos(a) * r, y: my + Math.sin(a) * r, vx: -Math.cos(a) * r * 2.2, vy: -Math.sin(a) * r * 2.2, life: 0, max: .45, size: 4, hot: false }); } }
        if (h.st > 6.4) { h.state = 'walk'; h.st = 0; h.cdDivine = 24; } break; }
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); moveBody(h, dt, 16);
  }
  function drawElderDragon(h, time) { // Ignaroth: obsidian scales split by molten cracks, a crown of horns, tattered wings, a fire that glows inside his chest
    const t = h.t || 0, fh = h.flyH || 0, dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0, C = c => fl ? '#ffffff' : c, S = h.small ? .42 : 1.4, Q = S / 1.4;
    if (h.small && !h.icon) drawElderArenaFx(h, time);
    const charging = h.state === 'divine' && (h.small ? h.div && h.div.t < 1 : city && city.divine && city.divine.t < 2.7), breathing = h.state === 'breath', glow = charging ? (h.small ? Math.min(1, h.div.t) : Math.min(1, city.divine.t / 2.6)) : breathing ? .8 : .25 + Math.sin(t * 2) * .1;
    const sk = Math.max(.35, 1 - fh / 700);
    ctx.save(); ctx.globalCompositeOperation = 'source-over'; const ag = ctx.createRadialGradient(h.x, h.y + 10 * Q, 10 * Q, h.x, h.y + 10 * Q, 200 * sk * Q); ag.addColorStop(0, `rgba(0,0,0,${.6 * sk})`); ag.addColorStop(.6, `rgba(30,0,0,${.35 * sk})`); ag.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ag; ctx.beginPath(); ctx.ellipse(h.x, h.y + 14 * Q, 200 * sk * Q, 50 * sk * Q, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // a dark aura spreads under him
    if (!dead && !h.icon && Math.random() < (h.small ? .25 : .7)) sparks.push({ x: h.x + (Math.random() - .5) * 220 * Q, y: h.y - fh - Math.random() * 160 * Q, vx: (Math.random() - .5) * 20, vy: -30 - Math.random() * 40, life: 0, max: 1.2, col: [255, 120 + Math.random() * 80 | 0, 40] }); // embers rise from his body
    ctx.save(); ctx.translate(h.x, h.y - fh); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2.5); ctx.scale(h.face * S, S);
    const flying = fh > 2, flapK = flying ? Math.sin(t * 7) : h.state === 'flap' ? (h.st < .6 ? -1 : Math.sin(Math.min(1, (h.st - .6) / .25) * Math.PI) * 1.3 - .3) : Math.sin(t * 1.1) * .1;
    const roarK = h.state === 'roar' ? Math.min(1, h.st / .5) : charging ? 1 : h.look || 0;
    const jaw = h.state === 'roar' || breathing || h.state === 'bite' ? .5 : h.state === 'biteWind' || charging ? .25 : h.talk > 0 ? .15 + Math.abs(Math.sin(t * 14)) * .2 : .06;
    const breathe = Math.sin(t * 1.6) * 2;
    const vein = (pts, w) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${110 + glow * 90 | 0},30,${.35 + glow * .5})`; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore(); };
    const wing = (side) => { // huge, torn, bat-like wings
      ctx.save(); ctx.translate(14, -66); ctx.rotate(-.55 - flapK * .6 * side); const mem = ctx.createLinearGradient(0, 0, -170, -60); mem.addColorStop(0, side < 0 ? '#1a0c10' : '#2a1016'); mem.addColorStop(1, side < 0 ? '#3a0a0e' : '#5a1218');
      ctx.fillStyle = C(mem); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-48, -86); ctx.lineTo(-150, -140);
      const edge = [[-180, -90], [-172, -70], [-160, -40], [-150, -30], [-138, 0], [-124, 6], [-110, 30], [-96, 26], [-80, 44], [-60, 34], [-40, 30], [-20, 14]];
      for (const [x, y] of edge) ctx.lineTo(x + (hash(x | 0, side) - .5) * 8, y + (hash(side, y | 0) - .5) * 8); ctx.closePath(); ctx.fill(); // a ragged trailing edge
      ctx.fillStyle = 'rgba(120,20,20,.45)'; for (const [x, y, r] of [[-110, -50, 7], [-70, -20, 5], [-140, -90, 6]]) { ctx.beginPath(); ctx.ellipse(x, y, r, r * .6, .4, 0, Math.PI * 2); ctx.fill(); } // tears in the membrane
      ctx.strokeStyle = C('#0a0608'); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-48, -86); ctx.lineTo(-150, -140); ctx.stroke(); ctx.lineWidth = 3; for (const [fx, fy] of [[-180, -90], [-150, -30], [-110, 30], [-60, 34]]) { ctx.beginPath(); ctx.moveTo(-48, -86); ctx.lineTo(fx, fy); ctx.stroke(); }
      ctx.fillStyle = C('#d8ccb0'); ctx.beginPath(); ctx.moveTo(-150, -140); ctx.lineTo(-162, -158); ctx.lineTo(-144, -146); ctx.fill(); ctx.beginPath(); ctx.moveTo(-48, -86); ctx.lineTo(-52, -102); ctx.lineTo(-40, -90); ctx.fill(); ctx.restore(); }; // wing claws
    wing(-1);
    const sw = Math.sin(t * 1.3) * 10; // the tail, ending in a blade
    ctx.fillStyle = C('#140e12'); ctx.beginPath(); ctx.moveTo(-56, -34); ctx.quadraticCurveTo(-130, -6 + sw, -200, -30 + sw * 1.6); ctx.lineTo(-206, -20 + sw * 1.6); ctx.quadraticCurveTo(-128, 12 + sw, -50, -6); ctx.fill();
    ctx.fillStyle = C('#2a2026'); ctx.beginPath(); ctx.moveTo(-200, -30 + sw * 1.6); ctx.lineTo(-236, -44 + sw * 1.6); ctx.lineTo(-222, -22 + sw * 1.6); ctx.lineTo(-238, -6 + sw * 1.6); ctx.lineTo(-204, -18 + sw * 1.6); ctx.fill();
    ctx.fillStyle = C('#0a0608'); for (let k = 0; k < 8; k++) { const tx = -70 - k * 17, ty = -30 + sw * (k / 8) - k; ctx.beginPath(); ctx.moveTo(tx - 5, ty); ctx.lineTo(tx - 2, ty - 16 + k * 1.2); ctx.lineTo(tx + 5, ty); ctx.fill(); }
    ctx.fillStyle = C('#100a0e'); ctx.fillRect(-50, -18, 20, 36); ctx.fillRect(32, -16, 20, 34); // far legs
    const bg = ctx.createLinearGradient(0, -96, 0, 12); bg.addColorStop(0, C('#3a2c32')); bg.addColorStop(.5, C('#1c1418')); bg.addColorStop(1, C('#0a0608')); ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, -38 + breathe * .3, 82, 44 + breathe * .5, -.05, 0, Math.PI * 2); ctx.fill(); // the body
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cg = ctx.createRadialGradient(46, -40, 4, 46, -40, 50); cg.addColorStop(0, `rgba(255,170,60,${.25 + glow * .6})`); cg.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(46, -40, 50, 0, Math.PI * 2); ctx.fill(); ctx.restore(); // the fire glowing inside his chest
    ctx.fillStyle = C('#3a2a22'); for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.ellipse(-42 + k * 12, -6 + Math.abs(k - 4) * 1.3, 7, 5, 0, 0, Math.PI * 2); ctx.fill(); } // belly plates
    ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let k = 0; k < 30; k++) { const a = hash(k, 3), b = hash(3, k); ctx.beginPath(); ctx.arc(-60 + a * 120, -70 + b * 50, 3.5, Math.PI, 0); ctx.fill(); } // scales catching the light
    vein([[-60, -50], [-40, -40], [-28, -52], [-6, -44], [10, -56], [30, -46]], 2.2); vein([[-50, -20], [-30, -28], [-8, -18], [16, -26]], 1.6); vein([[30, -30], [44, -44], [60, -40]], 2); // molten cracks
    ctx.fillStyle = C('#0a0608'); for (let k = 0; k < 9; k++) { const sx = -60 + k * 14, sy = -78 + Math.abs(k - 4.5) * 2.4; ctx.beginPath(); ctx.moveTo(sx - 6, sy + 6); ctx.lineTo(sx - 2, sy - 22 + Math.abs(k - 4) * 1.5); ctx.lineTo(sx + 6, sy + 6); ctx.fill(); } // tall back spines
    ctx.fillStyle = C('#1a1216'); ctx.fillRect(-42, -16, 22, 36); ctx.fillRect(40, -14, 22, 34); ctx.fillStyle = C('#d8ccb0'); for (const lx of [-42, 40]) for (let c = 0; c < 3; c++) { ctx.beginPath(); ctx.moveTo(lx + 2 + c * 7, 20); ctx.lineTo(lx + 5 + c * 7, 30); ctx.lineTo(lx + 8 + c * 7, 20); ctx.fill(); } // legs and long claws
    const hx = 104, hy = -96 - roarK * 26 + breathe; // a long neck rising to the head
    const ng = ctx.createLinearGradient(40, -60, hx, hy); ng.addColorStop(0, C('#24181c')); ng.addColorStop(1, C('#3a2c32')); ctx.fillStyle = ng; ctx.beginPath(); ctx.moveTo(42, -70); ctx.quadraticCurveTo(80, -96 - roarK * 12, hx - 10, hy + 4); ctx.lineTo(hx - 2, hy + 26); ctx.quadraticCurveTo(80, -50, 56, -28); ctx.fill();
    vein([[56, -40], [70, -56], [84, -70], [96, hy + 18]], 2.4 + glow * 2); // the neck glows when fire rises in it
    ctx.fillStyle = C('#0a0608'); for (let k = 0; k < 4; k++) { const nx = 60 + k * 11, ny = -80 - k * (6 + roarK * 5); ctx.beginPath(); ctx.moveTo(nx - 4, ny); ctx.lineTo(nx - 8, ny - 14); ctx.lineTo(nx + 4, ny - 2); ctx.fill(); }
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-roarK * .4);
    ctx.fillStyle = C('#0a0608'); for (const [ax, ay, bx, by] of [[-8, -10, -52, -30], [-2, -14, -40, -46], [4, -14, -24, -52], [-10, -4, -48, -8], [-6, 4, -34, 14]]) { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2 - 4, (ay + by) / 2 - 8, bx, by); ctx.lineTo((ax + bx) / 2 + 4, (ay + by) / 2 + 2); ctx.closePath(); ctx.fill(); } // a crown of black horns
    const hg = ctx.createLinearGradient(-10, -16, 56, 8); hg.addColorStop(0, C('#3a2c32')); hg.addColorStop(1, C('#1a1216')); ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(6, -18); ctx.lineTo(24, -14); ctx.lineTo(58, -6); ctx.lineTo(60, 0); ctx.lineTo(54, 4); ctx.lineTo(10, 8); ctx.lineTo(-14, 10); ctx.closePath(); ctx.fill(); // an angular skull and long snout
    ctx.fillStyle = C('#0a0608'); ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(28, -12); ctx.lineTo(4, -10); ctx.fill(); // a heavy brow
    ctx.save(); ctx.translate(10, 6); ctx.rotate(jaw); ctx.fillStyle = C('#140e12'); ctx.beginPath(); ctx.moveTo(-20, -2); ctx.lineTo(44, 0); ctx.lineTo(40, 7); ctx.lineTo(-18, 8); ctx.fill();
    ctx.fillStyle = '#e8dcc0'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(2 + k * 6, -1); ctx.lineTo(4 + k * 6, -6 - (k % 2) * 2); ctx.lineTo(6 + k * 6, -1); ctx.fill(); } ctx.restore(); // lower jaw and teeth
    ctx.fillStyle = '#e8dcc0'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(12 + k * 6, 3); ctx.lineTo(14 + k * 6, 9 + (k % 2) * 3); ctx.lineTo(16 + k * 6, 3); ctx.fill(); } // upper fangs, always showing
    if (jaw > .1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const mg = ctx.createRadialGradient(34, 8, 1, 34, 8, 20); mg.addColorStop(0, `rgba(255,220,120,${.6 + glow * .4})`); mg.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(34, 8, 20, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } // fire in the mouth
    ctx.strokeStyle = 'rgba(160,60,60,.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(14, -12); ctx.lineTo(22, 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(18, -13); ctx.lineTo(25, -2); ctx.stroke(); // old scars
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const eg = ctx.createRadialGradient(12, -8, 0, 12, -8, 14); eg.addColorStop(0, 'rgba(255,200,60,1)'); eg.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(12, -8, 14, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#ffd040'; ctx.beginPath(); ctx.moveTo(4, -8); ctx.lineTo(12, -11); ctx.lineTo(20, -8); ctx.lineTo(12, -5); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#000'; ctx.fillRect(11.2, -11, 1.6, 6); // a burning eye with a slit pupil
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(54, -3, 2, 1.2, 0, 0, Math.PI * 2); ctx.fill();
    if (!dead && !h.icon && Math.random() < .35) smoke.push({ x: h.x + h.face * (hx + 54) * S, y: h.y - fh + (hy - 3) * S, vx: h.face * 14, vy: -18, life: 0, max: 1, size: 4 }); // smoke from his nostrils
    ctx.restore();
    if (charging) { const k = h.small ? Math.min(1, h.div.t) : Math.min(1, city.divine.t / 2.6), r = 12 + k * 30; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(hx + 40, hy - 24, 2, hx + 40, hy - 24, r * 1.9); g.addColorStop(0, 'rgba(255,255,220,1)'); g.addColorStop(.4, 'rgba(255,170,40,.95)'); g.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx + 40, hy - 24, r * 1.9, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    wing(1);
    ctx.restore();
    h.headX = h.x + h.face * (hx + 30) * S; h.headY = h.y - fh + hy * S; // where his head is (for what he says)
  }
  function typedLen(ES) { // how many letters are out: a steady pace, with pauses on the dots
    const sp = ES.big ? .045 : .075; let t = 0, n = 0;
    for (const ch of ES.txt) { t += ch === '.' ? .2 : ch === ',' ? .18 : ch === '?' || ch === '!' ? .1 : sp; if (t > ES.t) break; n++; }
    return n;
  }
  function typedTime(txt, big) { let t = 0; for (const ch of txt) t += ch === '.' ? .2 : ch === ',' ? .18 : ch === '?' || ch === '!' ? .1 : big ? .045 : .075; return t; }
  function elderSays(txt, big, hold) { city.elderSay = { txt, t: 0, big, life: typedTime(txt, big) + (hold || 1.2) }; if (city.elder) city.elder.talk = typedTime(txt, big); }
  function elderDespair(h) { // his last stand
    h.desperate = 1; h.state = 'roar'; h.st = 0; h.firing = false; city.divine = null;
    cine = { t: 0, x: h.x, y: h.y - 170, len: 6.6, elderUlt: true };
  }
  function updateElderCines(dt) {
    const c = cine, h = city.elder, d = dragon; if (!h) return;
    if (h.talk > 0 && !(c && c.elder)) h.talk -= dt;
    if (c && c.elderUlt) { h.t += dt; h.st += dt;
      if (c.t > .2 && !c.u1) { c.u1 = true; elderSays('¡¡NO SERÉ DERROTADO POR ESTA COPIA BARATA!!', true, 1.6); shake = 1.6; sfx('brazier'); if (navigator.vibrate) navigator.vibrate([200, 80, 300, 80, 300]); }
      shake = Math.max(shake, .5 + Math.min(1, c.t / 4) * .7); city.redK = Math.min(1, c.t / 1.5);
      h.flyH = Math.min(90, c.t * 40); h.state = c.t < 2 ? 'roar' : 'divine'; if (h.state === 'roar') h.st = Math.min(h.st, .6);
      if (Math.random() < dt * 6) { city.bolts = city.bolts || []; city.bolts.push({ x: h.x + (Math.random() - .5) * 500, y: h.y + (Math.random() - .5) * 200, t: 0 }); } // lightning all around
      if (c.t > 1.6 && !c.u2) { const k = Math.min(1, (c.t - 1.6) / 3.6); city.sun = { x: h.x, y: h.y - 250 - k * 30, r: 20 + k * 120, t: (city.sun ? city.sun.t : 0) + dt }; // a sun of fire is born above him
        for (let i = 0; i < 6; i++) { const a = Math.random() * Math.PI * 2, rr = 140 + Math.random() * 200; fire.push({ x: city.sun.x + Math.cos(a) * rr, y: city.sun.y + Math.sin(a) * rr, vx: -Math.cos(a) * rr * 1.6, vy: -Math.sin(a) * rr * 1.6, life: 0, max: .55, size: 5 + Math.random() * 3, hot: false }); } }
      if (c.t > 5.4 && !c.u2) { c.u2 = true; city.sunGo = 0; city.flashW = 1; shake = 2; sfx('hit'); } // he hurls it into the sky...
      if (city.sunGo !== undefined && city.sun) { city.sunGo += dt; city.sun.y -= 900 * dt; }
      if (c.t > 6.4 && !c.u3) { c.u3 = true; city.sun = null; city.sunGo = undefined; city.rain = { t: 0, next: 0 }; h.desperate = 3; h.flyH = 0; h.state = 'walk'; h.st = 0; say('¡Una lluvia de fuego! ¡Esquívala!', '#ff7a3a', true); }
    }
    if (c && c.elderDeath) { h.t += dt; if (!c.d2) { h.st += dt; h.state = 'roar'; if (h.st > .6) h.st = .6; } else h.deadT = (h.deadT || 0) + dt;
      if (c.t > .2 && !c.d1) { c.d1 = true; elderSays('¡¡NOOOOOOOO!!', true, 1.8); shake = 1.8; sfx('brazier'); if (navigator.vibrate) navigator.vibrate([300, 100, 500]); for (let k = 0; k < 6; k++) vfx.push({ kind: 'ripple', x: h.headX || h.x, y: h.headY || h.y - 120, t: -k * .15, max: 1.3, r: 420, col: '255,90,40' }); }
      shake = Math.max(shake, .8); if (Math.random() < .5) burst(h.x + (Math.random() - .5) * 200, h.y - Math.random() * 150, 6, [255, 140, 40]);
      if (c.t > 3.2 && !c.d2) { c.d2 = true; city.sun = null; city.rainM = []; h.finalDeath = true; h.dying = false; h.desperate = 2; h.hp = 0; killHero(h); shake = 1.4; for (let k = 0; k < 60; k++) { const a = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 220; smoke.push({ x: h.x + Math.cos(a) * 60, y: h.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .4, life: 0, max: 1.4, size: 10 }); } }
    }
    city.redK = Math.max(0, (city.redK || 0) - (c && c.elderUlt ? 0 : dt * .6)); city.flashW = Math.max(0, (city.flashW || 0) - dt * 1.5);
    for (const b of city.bolts || []) b.t += dt; if (city.bolts) city.bolts = city.bolts.filter(b => b.t < .25);
    const R = city.rain; // the rain of fire (at least 5 seconds)
    if (R && !cine) { R.t += dt; R.next -= dt; city.rainM = city.rainM || [];
      if (R.t < 10 && R.next <= 0) { R.next = .09; const near = Math.random() < .3, x = near ? d.x + (Math.random() - .5) * 120 : (61 + Math.random() * 21.5) * TILE, y = near ? d.y + (Math.random() - .5) * 80 : (1.6 + Math.random() * 13) * TILE; city.rainM.push({ x, y, t: 0 }); }
      if (R.t > 10.8 && !R.end) { R.end = true; h.desperate = 2; city.rain = null; say('¡Su defensa bajó un 30%! ¡Acábalo!', '#ffd34a', true); } }
    for (const m of city.rainM || []) { m.t += dt; if (m.t >= .8 && !m.hit) { m.hit = true; burst(m.x, m.y, 16, [255, 160, 60]); shake = Math.max(shake, .2); for (let k = 0; k < 6; k++) fire.push({ x: m.x + (Math.random() - .5) * 20, y: m.y, vx: (Math.random() - .5) * 60, vy: -40 - Math.random() * 40, life: 0, max: .6, size: 5, hot: false }); if (Math.hypot(d.x - m.x, d.y - m.y) < 26 && d.inv <= 0 && !d.fly) hurtDragon({ x: m.x, y: m.y, dmg: 14 }); for (const mm of minions) if (mm.state !== 'dead' && Math.hypot(mm.x - m.x, mm.y - m.y) < 26) hurtMinion(mm, { x: m.x, y: m.y, dmg: 14 }); } }
    if (city.rainM) city.rainM = city.rainM.filter(m => m.t < 1.1);
  }
  function updateRival(dt) { // the rival's dungeon: the descent of Ignaroth, falling rocks, the divine flames
    const d = dragon;
    if (!city.castle && d.x > 61.5 * TILE) { city.castle = true; cine = { t: 0, x: 71.5 * TILE, y: 6.8 * TILE, len: 16, elder: true }; }
    const c = cine;
    if (c && c.elder) { const h = city.elder, go = (x, y, k) => { c.x += (x - c.x) * Math.min(1, dt * k); c.y += (y - c.y) * Math.min(1, dt * k); };
      if (c.t < 1.3) { shake = Math.max(shake, .15 + c.t * .25); if (Math.random() < .6) sparks.push({ x: (61 + Math.random() * 22) * TILE, y: (1 + Math.random() * 13) * TILE - 40, vx: 0, vy: 80, life: 0, max: .5, col: [160, 140, 120] }); }
      if (c.t > 1.2 && !c.spawned) { c.spawned = true; spawnHero('elder', 74 * TILE, 8.6 * TILE); const e = heroes[heroes.length - 1]; e.intro = true; e.flyH = 640; e.face = -1; city.elder = e; }
      if (h && c.t < 3.8) { h.t += dt; h.flyH = Math.max(0, 640 * (1 - Math.min(1, (c.t - 1.2) / 2.6))); if (Math.random() < .6) smoke.push({ x: h.x + (Math.random() - .5) * 260, y: h.y + 10, vx: (Math.random() - .5) * 160, vy: -10, life: 0, max: 1, size: 8 }); shake = Math.max(shake, .2); }
      if (h && c.t >= 3.8 && !c.landed) { c.landed = true; h.flyH = 0; shake = 1.1; sfx('brazier'); if (navigator.vibrate) navigator.vibrate(200); for (let k = 0; k < 50; k++) { const a = Math.random() * Math.PI * 2, sp = 120 + Math.random() * 220; smoke.push({ x: h.x + Math.cos(a) * 80, y: h.y + 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .4, life: 0, max: 1.2, size: 9 }); } }
      if (h && c.landed) h.t += dt;
      if (c.t > 4.3 && c.t < 8.7) { go((d.x + h.x) / 2, (d.y + h.y) / 2 - 40, 2.5); if (h) h.look = Math.min(1, (h.look || 0) + dt * 2) * .3; } // he turns to look at you
      if (h && c.t > 4.5 && !c.s1) { c.s1 = true; elderSays('¿A esto... llamas... un dragón??...', false, .6); }
      if (h && c.t > 8.7 && !c.s2) { c.s2 = true; elderSays('¡¡PATÉTICO!!', true, 1.1); }
      if (h && h.talk > 0) h.talk -= dt;
      if (h && c.t > 8.7 && !c.roar) { c.roar = true; h.state = 'roar'; h.st = 0; h.look = 0; shake = 1.6; sfx('brazier'); if (navigator.vibrate) navigator.vibrate([150, 60, 300]); for (let k = 0; k < 6; k++) vfx.push({ kind: 'ripple', x: h.headX || h.x, y: h.headY || h.y - 120, t: -k * .12, max: 1.2, r: 380, col: '255,120,50' }); }
      if (h && c.roar && h.state === 'roar') h.st += dt;
      if (c.t > 9.6 && c.t < 12.6) { go(57.6 * TILE, 8 * TILE, 3.5); if (!city.boulders) city.boulders = [{ x: 57.9 * TILE, y: 5.6 * TILE, r: 62, t: -.2 }, { x: 58.4 * TILE, y: 10.3 * TILE, r: 64, t: -.65 }, { x: 57.5 * TILE, y: 8 * TILE, r: 70, t: -1.1 }]; } // the camera turns to the entrance: giant boulders come down
      if (c.t > 12.6) go(72 * TILE, 6.8 * TILE, 2.5);
      if (c.t > 13 && city.elderTitle === undefined) city.elderTitle = 0;
      if (c.t > 15.6 && h) { h.intro = false; h.state = 'walk'; h.st = 0; h.look = 0; }
    }
    if (city.elderTitle !== undefined) city.elderTitle += dt;
    updateElderCines(dt);
    if (city.elderSay) { city.elderSay.t += dt; if (city.elderSay.t > city.elderSay.life) city.elderSay = null; }
    for (const b of city.boulders || []) { const was = b.t; b.t += dt; if (was < .5 && b.t >= .5) { shake = 1.3; sfx('brazier'); burst(b.x, b.y, 40, [140, 120, 100]); for (let k = 0; k < 16; k++) smoke.push({ x: b.x + (Math.random() - .5) * b.r * 2, y: b.y + b.r * .4, vx: (Math.random() - .5) * 120, vy: -20 - Math.random() * 30, life: 0, max: 1.5, size: 10 }); if (!city.sealed) { city.sealed = true; for (let y = 5; y <= 10; y++) for (const x of [56, 57, 58, 59]) grid[y][x] = 1; if (d.x < 60.5 * TILE) d.x = 61 * TILE; } } }
    // falling rocks
    for (const r of city.falls || []) { r.t += dt; if (r.t >= .6 && !r.hit) { r.hit = true; shake = Math.max(shake, .25); burst(r.x, r.y, 14, [140, 120, 100]); if (Math.hypot(d.x - r.x, d.y - r.y) < 22 && d.inv <= 0 && !d.fly) hurtDragon({ x: r.x, y: r.y, dmg: 18 }); for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - r.x, m.y - r.y) < 22) hurtMinion(m, { x: r.x, y: r.y, dmg: 18 }); } }
    if (city.falls) city.falls = city.falls.filter(r => r.t < 1.4);
    // the divine flames
    const D = city.divine;
    if (D) { D.t += dt;
      if (D.t > 5.6 && !D.boom) { D.boom = true; shake = 1.6; sfx('brazier'); if (navigator.vibrate) navigator.vibrate([200, 80, 300]);
        if (Math.hypot(d.x - D.x, d.y - D.y) < D.r && d.inv <= 0 && !d.dead) hurtDragon({ x: D.x, y: D.y, dmg: d.maxHp * .7 });
        for (const m of minions) if (m.state !== 'dead' && Math.hypot(m.x - D.x, m.y - D.y) < D.r) hurtMinion(m, { x: D.x, y: D.y, dmg: m.maxHp * .8 });
        for (let k = 0; k < 120; k++) { const a = Math.random() * Math.PI * 2, rr = Math.random() * D.r; fire.push({ x: D.x + Math.cos(a) * rr, y: D.y + Math.sin(a) * rr * .65, vx: (Math.random() - .5) * 60, vy: -60 - Math.random() * 80, life: 0, max: .9 + Math.random() * .6, size: 6 + Math.random() * 5, hot: false }); }
        for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: D.x, y: D.y, t: -k * .1, max: 1.2, r: D.r * 1.1, col: '255,170,60' }); }
      if (D.t > 7) city.divine = null; }
    if (city.elder && !city.won && city.elder.state === 'dead' && !cine) { city.won = true; city.backT = 8; gold += 200; city.divine = null; say('¡Venciste a Ignaroth! El tesoro es tuyo. +200 oro', '#ffd34a', true); }
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
  }
  function updateElderArena(h, dt) { // the arena version: smaller, quicker skills, everything aimed close to the rival, no words
    const d = dragon; for (const k of ['cdRoar', 'cdFlap', 'cdDivine', 'cdBite', 'cdBreath']) h[k] = Math.max(0, h[k] - dt);
    for (const r of h.falls || []) { r.t += dt; if (r.t >= .55 && !r.hit) { r.hit = true; burst(r.x, r.y, 10, [140, 120, 100]); shake = Math.max(shake, .15); if (Math.hypot(d.x - r.x, d.y - r.y) < 22) hurtDragon({ x: r.x, y: r.y, dmg: r.dmg }); } }
    if (h.falls) h.falls = h.falls.filter(r => r.t < 1.2);
    const D = h.div; if (D) { D.t += dt; if (D.t >= 1 && !D.boom) { D.boom = true; shake = .6; for (let k = 0; k < 30; k++) { const a = Math.random() * Math.PI * 2, rr = Math.random() * D.r; fire.push({ x: D.x + Math.cos(a) * rr, y: D.y + Math.sin(a) * rr * .7, vx: 0, vy: -60 - Math.random() * 60, life: 0, max: .7, size: 5, hot: false }); } if (Math.hypot(d.x - D.x, d.y - D.y) < D.r) hurtDragon({ x: D.x, y: D.y, dmg: 80 }); } if (D.t > 1.5) h.div = null; }
    if (h.ult) { const U = h.ult; U.t += dt; U.next -= dt; // below 10%: meteors around the rival (and he takes 50% less damage meanwhile)
      if (U.t > .6 && U.t < 4.6 && U.next <= 0) { U.next = .1; (h.falls = h.falls || []).push({ x: d.x + (Math.random() - .5) * 130, y: d.y + (Math.random() - .5) * 85, t: 0, dmg: 26, met: true }); }
      if (U.t > 5.2) { h.ult = null; h.ultDone = true; } }
    if (h.arenaIn) { h.vx = h.vy = 0; return; }
    if (!h.ultDone && !h.ult && h.hp < h.maxHp * .1) { h.ult = { t: 0, next: 0 }; h.state = 'roar'; h.st = 0; shake = .9; for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y - 30, t: -k * .12, max: .8, r: 180, col: '255,90,40' }); }
    const ax = d.x - h.x, ay = d.y - h.y, al = Math.hypot(ax, ay) || 1, S = .42, mx = h.x + h.face * 150 * S, my = h.y - 96 * S; let tvx = 0, tvy = 0;
    switch (h.state) {
      case 'walk':
        if (Math.abs(ax) > 4) h.face = ax > 0 ? 1 : -1;
        if (h.cdDivine <= 0) { h.state = 'divine'; h.st = 0; h.div = { t: 0, x: d.x, y: d.y, r: 46 }; break; }
        if (h.cdRoar <= 0) { h.state = 'roar'; h.st = 0; break; }
        if (h.cdFlap <= 0 && al < 90) { h.state = 'flap'; h.st = 0; break; }
        if (h.cdBreath <= 0 && al < 100) { h.state = 'breath'; h.st = 0; h.fa = Math.atan2(ay, ax); h.tick = 0; break; }
        if (h.cdBite <= 0 && al < 50) { h.state = 'biteWind'; h.st = 0; break; }
        if (al > 40) { tvx = ax / al * 41; tvy = ay / al * 41; }
        break;
      case 'biteWind': if (h.st > .4) { h.state = 'bite'; h.st = 0; sfx('claw'); if (al < 58) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg }); } break;
      case 'bite': if (h.st > .35) { h.state = 'walk'; h.st = 0; h.cdBite = 1.4; } break;
      case 'breath': { h.firing = true; const ta = Math.atan2(d.y - 4 - my, d.x - mx); if (h.st < dt * 1.5) h.fa = ta; let tw = ta - h.fa; while (tw > Math.PI) tw -= Math.PI * 2; while (tw < -Math.PI) tw += Math.PI * 2; h.fa += Math.max(-1.6 * dt, Math.min(1.6 * dt, tw)); const a = h.fa;
        for (let k = 0; k < 2; k++) { const sa = a + (Math.random() - .5) * .4, v = 170 + Math.random() * 60; fire.push({ x: mx, y: my, vx: Math.cos(sa) * v, vy: Math.sin(sa) * v, life: 0, max: .55, size: 3.5, hot: false }); }
        h.tick -= dt; if (h.tick <= 0) { h.tick = .25; let da = ta - a; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (Math.hypot(d.x - mx, d.y - my) < 125 && Math.abs(da) < .4) hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .55 }); }
        if (h.st > 1.2) { h.state = 'walk'; h.st = 0; h.firing = false; h.cdBreath = 6; } break; }
      case 'roar': if (h.st > .5 && !h.roared) { h.roared = true; shake = .6; if (!h.ult) { h.falls = h.falls || []; for (let k = 0; k < 6; k++) h.falls.push({ x: d.x + (Math.random() - .5) * 120, y: d.y + (Math.random() - .5) * 80, t: -k * .1, dmg: 26 }); } }
        if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.roared = false; h.cdRoar = h.ult ? 99 : 11; } break;
      case 'flap': if (h.st > .45 && !h.flapped) { h.flapped = true; shake = .35; if (al < 100) { hurtDragon({ x: h.x, y: h.y, dmg: h.dmg * .55 }); nudge(d, ax || 1, ay, 300, .25); } for (let k = 0; k < 14; k++) { const a = Math.random() * Math.PI * 2; smoke.push({ x: h.x, y: h.y + 4, vx: Math.cos(a) * 140, vy: Math.sin(a) * 70, life: 0, max: .6, size: 4 }); } }
        if (h.st > .9) { h.state = 'walk'; h.st = 0; h.flapped = false; h.cdFlap = 8; } break;
      case 'divine': if (h.st > 1.1) { h.state = 'walk'; h.st = 0; h.cdDivine = 12; } break;
      default: h.state = 'walk'; h.st = 0;
    }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 6); h.vy += (tvy - h.vy) * Math.min(1, dt * 6); moveBody(h, dt, 12);
  }
  function drawElderArenaFx(h, time) { // falling rocks / meteors and the small divine flame, all near the rival
    for (const r of h.falls || []) { if (r.t < 0) continue; const k = Math.min(1, r.t / .55); if (!r.hit) { ctx.fillStyle = `rgba(0,0,0,${.2 + k * .3})`; ctx.beginPath(); ctx.ellipse(r.x, r.y + 2, 5 + k * 8, 2.5 + k * 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,60,30,${.5 * k})`; ctx.lineWidth = 1; ctx.stroke();
        const fy = r.y - (1 - k) * 220; if (r.met) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(r.x, fy, 1, r.x, fy, 9); g.addColorStop(0, 'rgba(255,250,210,1)'); g.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(r.x, fy, 9, 0, Math.PI * 2); ctx.fill(); ctx.restore(); } else { ctx.fillStyle = '#7a7268'; ctx.beginPath(); ctx.ellipse(r.x, fy, 7, 5, r.t * 5, 0, Math.PI * 2); ctx.fill(); } } }
    const D = h.div; if (D) { const k = Math.min(1, D.t); if (!D.boom) { ctx.fillStyle = `rgba(255,60,20,${.12 + k * .25})`; ctx.beginPath(); ctx.arc(D.x, D.y, D.r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(255,90,40,${.6 + k * .4})`; ctx.lineWidth = 2; ctx.stroke(); const by = D.y - 200 * (1 - k); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(D.x, by, 1, D.x, by, 22); g.addColorStop(0, 'rgba(255,255,220,1)'); g.addColorStop(.5, 'rgba(255,160,40,.9)'); g.addColorStop(1, 'rgba(255,60,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(D.x, by, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      else { const q = Math.min(1, (D.t - 1) / .5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,190,90,${.7 * (1 - q)})`; ctx.beginPath(); ctx.arc(D.x, D.y, D.r * (.8 + q * .4), 0, Math.PI * 2); ctx.fill(); ctx.restore(); } }
  }
  function updateSnowYeti(h, dt, tg, dx, dy, dist) { // up close, a heavy shove that sends you far enough for a snowball
    h.cdPunch = Math.max(0, (h.cdPunch || 0) - dt);
    if (h.state === 'punchWind') { h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r); if (h.st > .35) { h.state = 'punch'; h.st = 0; sfx('hit'); for (const o of flechaEnemies()) { const ox = o.x - h.x, oy = o.y - h.y; if (Math.hypot(ox, oy) < 40) { const src = { x: h.x, y: h.y, dmg: h.dmg * 1.2 * buffMul(h) }; if (o === dragon) { if (dragon.inv <= 0) hurtDragon(src); } else hurtMinion(o, src); nudge(o, ox || 1, oy, 330, .25); } } } return true; }
    if (h.state === 'punch') { h.vx *= .7; h.vy *= .7; moveBody(h, dt, h.r); if (h.st > .35) { h.state = 'walk'; h.st = 0; h.cdPunch = 2.6; } return true; }
    if (tg && dist < 38 && h.cdPunch <= 0) { h.state = 'punchWind'; h.st = 0; h.face = dx > 0 ? 1 : -1; return true; }
    return false;
  }
  function drawYeti(h) { // a big white yeti, chibi style: shaggy fur, a blue face, little horns
    const dead = h.state === 'dead', fl = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, C = c => fl ? '#fff' : c, sc = 1.75, mv = Math.hypot(h.vx, h.vy) > 6, step = mv ? Math.sin(h.t * 9) * 1.5 : 0;
    ctx.save(); ctx.translate(h.x, h.y); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.2);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(0, 12, 12, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.scale(h.face * sc, sc); if (dead) { ctx.translate(0, 6); ctx.rotate(-Math.min(1, h.deadT * 3) * 1.4); ctx.translate(0, -6); }
    ctx.fillStyle = C('#c8d4e2'); ctx.beginPath(); ctx.roundRect(-3.6 + step, 3, 3.2, 4.6, 1.4); ctx.fill(); ctx.beginPath(); ctx.roundRect(.6 - step, 3, 3.2, 4.6, 1.4); ctx.fill();
    ctx.fillStyle = C('#f2f6fa'); ctx.beginPath(); ctx.ellipse(0, -1, 6, 6.2, 0, 0, Math.PI * 2); ctx.fill(); for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(-5 + k * 1.7, 4.6 + (k % 2), 1.3, 0, Math.PI * 2); ctx.fill(); } // a shaggy body
    ctx.fillStyle = C('#f2f6fa'); ctx.beginPath(); ctx.arc(.6, -8.6, 5, 0, Math.PI * 2); ctx.fill(); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(-3.6 + k * 2, -13 + Math.abs(k - 2) * .6, 1.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = C('#7aa0d0'); ctx.beginPath(); ctx.ellipse(2.4, -8, 3.2, 3, 0, 0, Math.PI * 2); ctx.fill(); // a blue face
    ctx.fillStyle = '#1a1a2a'; ctx.fillRect(2.6, -9.4, 1.2, 1.4); ctx.strokeStyle = '#1a1a2a'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(1.6, -10.6); ctx.lineTo(4.2, -10); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(3, -6.4, .8, 1); ctx.fillRect(4, -6.4, .8, 1); // eye, brow, fangs
    ctx.fillStyle = C('#d8c8a0'); ctx.beginPath(); ctx.moveTo(-2.4, -12.4); ctx.lineTo(-4, -16); ctx.lineTo(-1, -13.2); ctx.fill();
    const punch = h.state === 'punchWind' ? -1.6 : h.state === 'punch' || h.state === 'swing' ? 1.1 : h.state === 'windup' || h.state === 'aim' ? -1.3 : mv ? .3 + Math.sin(h.t * 9) * .2 : .4;
    ctx.save(); ctx.translate(4.6, -1); ctx.rotate(punch); ctx.fillStyle = C('#f2f6fa'); ctx.beginPath(); ctx.roundRect(-1.6, -1.8, 7, 3.6, 1.8); ctx.fill(); ctx.fillStyle = C('#7aa0d0'); ctx.beginPath(); ctx.arc(5.6, 0, 2, 0, Math.PI * 2); ctx.fill();
    if (h.snow && h.state !== 'punchWind' && h.state !== 'punch') { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(7.2, -1, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(160,190,230,.5)'; ctx.beginPath(); ctx.arc(7.8, -.4, 1.4, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); // fist (and a snowball in it)
    ctx.restore();
    if (!dead && h.hp < h.maxHp) { const w = 22; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y - 38, w + 2, 4); ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - w / 2, h.y - 37, w * Math.max(0, h.hp / h.maxHp), 2); }
  }
