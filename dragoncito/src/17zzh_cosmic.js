  // ===== Atmósfera de la Tierra (the fifth incursion): a cosmic giant tries to destroy the Earth (and the corporation). You stand on a small ship, too far to reach it: your fire falls short and you cannot jump. After a few seconds the dragon stops holding back: he flies in space, breathes giant fireballs, scratches farther and the jump is a charge. Your attack upgrades and skill choices do not count here =====
  const CMO_B = { x: 12 * 32, y: 4960 }, CMO_EYE = { x: 12 * 32, y: 4940 }, CMO_SH = { x: 12 * 32, y: 170 * 32 }, CMO_RX = 205, CMO_RY = 185; // the giant's centre, its eye, the ship's centre and the size of its body
  const CMO_SHB = [300, 468, 5396, 5488], CMO_FRB = [96, 672, 4800, 5640]; // where you can walk on the ship; where you can fly
  function cmoOn() { return !!(city && city.inc && city.inc.cmo && mode === 'incursion'); }
  function cmoFree() { return cmoOn() && city.inc.cmo.ph === 'free'; }
  const cmoPool = s => bossPool(100, s);
  const cmoRnd = (a, b) => a + Math.random() * (b - a);
  const cmoInBody = (x, y, m) => { const nx = (x - CMO_B.x) / (CMO_RX + (m || 0)), ny = (y - CMO_B.y) / (CMO_RY + (m || 0)); return nx * nx + ny * ny < 1; };
  function cmoHitXY(h, x, y) { // a hit lands anywhere on the giant's body
    const nx = (x - CMO_B.x) / CMO_RX, ny = (y - CMO_B.y) / CMO_RY, L = Math.hypot(nx, ny);
    return L <= 1 ? [x, y] : [CMO_B.x + nx / L * CMO_RX, CMO_B.y + ny / L * CMO_RY];
  }
  function cmoZ() { // the camera pulls back so the giant and the ship fit in the picture
    if (!cmoOn()) return 0; const zb = ZOOM_BASE || 1; return Math.max(.3, Math.min(.66, W / (zb * 620), H / (zb * 760)));
  }
  function cmoFocus() { const C = city.inc.cmo, d = dragon; return C.ph === 'free' || C.ph === 'unl' ? { x: (d.x + CMO_B.x) / 2, y: d.y * .5 + 5060 * .5 } : { x: CMO_B.x, y: 5230 }; }
  // ---------- the sky, the Earth and the ship (painted once) ----------
  function incPaintCmo(m) {
    const y0 = 141 * 32, W0 = INC_C * 32, H0 = 180 * 32 - y0;
    const sky = m.createLinearGradient(0, y0, 0, y0 + H0); sky.addColorStop(0, '#02030a'); sky.addColorStop(.75, '#050a1c'); sky.addColorStop(1, '#0a1a44'); m.fillStyle = sky; m.fillRect(0, y0, W0, H0);
    for (let i = 0; i < 420; i++) { const r = hash(i, 14) > .94 ? 2.2 : 1.1; m.fillStyle = `rgba(${hash(i, 15) > .8 ? '190,210,255' : '255,255,255'},${.2 + hash(i, 13) * .7})`; m.fillRect(hash(i, 11) * W0, y0 + hash(i, 12) * H0, r, r); }
    for (let i = 0; i < 5; i++) { const nx = hash(i, 21) * W0, ny = y0 + 120 + hash(i, 22) * (H0 - 500), nr = 90 + hash(i, 23) * 120, g = m.createRadialGradient(nx, ny, 0, nx, ny, nr); g.addColorStop(0, i % 2 ? 'rgba(130,70,220,.14)' : 'rgba(70,110,230,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); m.fillStyle = g; m.fillRect(nx - nr, ny - nr, nr * 2, nr * 2); }
    const ex = W0 / 2, er = 900, ey = 5600 + er; // the Earth: only its curved edge shows, under the ship
    let g = m.createRadialGradient(ex, ey, er - 4, ex, ey, er + 120); g.addColorStop(0, 'rgba(130,205,255,.8)'); g.addColorStop(.3, 'rgba(80,150,255,.3)'); g.addColorStop(1, 'rgba(40,80,200,0)'); m.fillStyle = g; m.fillRect(0, 5440, W0, 5760 - 5440);
    m.save(); m.beginPath(); m.arc(ex, ey, er, 0, 6.3); m.clip();
    g = m.createRadialGradient(ex - 170, 5600 + 70, 20, ex, ey, er); g.addColorStop(0, '#58b0ff'); g.addColorStop(.3, '#2272d0'); g.addColorStop(.7, '#0d3a86'); g.addColorStop(1, '#061a46'); m.fillStyle = g; m.fillRect(0, 5590, W0, 200);
    for (let i = 0; i < 16; i++) { m.fillStyle = ['#3f8f45', '#6aa04a', '#c9b46a'][i % 3]; m.globalAlpha = .88; m.beginPath(); m.ellipse(hash(i, 31) * W0, 5612 + hash(i, 32) * 130, 28 + hash(i, 33) * 66, 9 + hash(i, 34) * 22, hash(i, 35) - .5, 0, 6.3); m.fill(); }
    for (let i = 0; i < 14; i++) { m.fillStyle = 'rgba(255,255,255,.34)'; m.beginPath(); m.ellipse(hash(i, 41) * W0, 5606 + hash(i, 42) * 150, 40 + hash(i, 43) * 70, 5 + hash(i, 44) * 7, hash(i, 45) * .5 - .25, 0, 6.3); m.fill(); }
    m.globalAlpha = 1; m.restore(); m.strokeStyle = 'rgba(190,230,255,.85)'; m.lineWidth = 3; m.beginPath(); m.arc(ex, ey, er, Math.PI * 1.2, Math.PI * 1.8); m.stroke();
    { const hx = 520, hy = 5606; g = m.createLinearGradient(0, hy - 70, 0, hy); g.addColorStop(0, 'rgba(150,240,255,0)'); g.addColorStop(1, 'rgba(150,240,255,.8)'); m.fillStyle = g; m.fillRect(hx - 1.5, hy - 70, 3, 70); m.fillStyle = '#c8faff'; m.beginPath(); m.arc(hx, hy, 4, 0, 6.3); m.fill(); m.strokeStyle = 'rgba(150,240,255,.6)'; m.lineWidth = 1.4; m.beginPath(); m.arc(hx, hy, 9, 0, 6.3); m.stroke(); } // (the corporation's base: a point of light with a beam)
    const cx = CMO_SH.x, cy = CMO_SH.y; // the ship
    g = m.createRadialGradient(cx, cy + 20, 20, cx, cy + 20, 210); g.addColorStop(0, 'rgba(90,170,255,.22)'); g.addColorStop(1, 'rgba(90,170,255,0)'); m.fillStyle = g; m.fillRect(cx - 220, cy - 160, 440, 400);
    for (const s of [-1, 1]) { m.fillStyle = '#2c3650'; m.strokeStyle = '#6a7ca0'; m.lineWidth = 2; m.beginPath(); m.moveTo(cx + s * 90, cy - 20); m.lineTo(cx + s * 150, cy + 30); m.lineTo(cx + s * 150, cy + 58); m.lineTo(cx + s * 90, cy + 50); m.closePath(); m.fill(); m.stroke(); }
    g = m.createLinearGradient(0, cy - 68, 0, cy + 64); g.addColorStop(0, '#56627e'); g.addColorStop(1, '#2c3550'); m.fillStyle = g; m.strokeStyle = '#8aa0c8'; m.lineWidth = 2.5; m.beginPath(); m.roundRect(cx - 92, cy - 68, 184, 132, 14); m.fill(); m.stroke();
    m.fillStyle = '#3a4666'; m.beginPath(); m.moveTo(cx - 54, cy - 68); m.lineTo(cx, cy - 112); m.lineTo(cx + 54, cy - 68); m.closePath(); m.fill(); m.stroke();
    g = m.createLinearGradient(cx - 20, cy - 100, cx + 20, cy - 72); g.addColorStop(0, '#b8f0ff'); g.addColorStop(1, '#2a6a9a'); m.fillStyle = g; m.beginPath(); m.ellipse(cx, cy - 88, 22, 14, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.6)'; m.beginPath(); m.ellipse(cx - 7, cy - 92, 7, 3.4, -.4, 0, 6.3); m.fill();
    m.fillStyle = '#6a7694'; m.fillRect(cx - 84, cy - 44, 168, 92); m.strokeStyle = 'rgba(20,30,50,.5)'; m.lineWidth = 1.4; for (let i = 1; i < 6; i++) { m.beginPath(); m.moveTo(cx - 84 + i * 28, cy - 44); m.lineTo(cx - 84 + i * 28, cy + 48); m.stroke(); } for (let i = 1; i < 3; i++) { m.beginPath(); m.moveTo(cx - 84, cy - 44 + i * 31); m.lineTo(cx + 84, cy - 44 + i * 31); m.stroke(); }
    for (let i = 0; i < 21; i++) { m.fillStyle = i % 2 ? '#e8c030' : '#14141a'; m.fillRect(cx - 84 + i * 8, cy - 44, 8, 5); m.fillRect(cx - 84 + i * 8, cy + 43, 8, 5); }
    for (const [lx, ly] of [[-78, -36], [78, -36], [-78, 38], [78, 38]]) { m.fillStyle = '#7aeaff'; m.beginPath(); m.arc(cx + lx, cy + ly, 2.6, 0, 6.3); m.fill(); }
    m.strokeStyle = 'rgba(160,230,255,.45)'; m.lineWidth = 1.6; m.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .52; m.lineTo(cx + Math.cos(a) * 16, cy + 4 + Math.sin(a) * 16); } m.closePath(); m.stroke();
    for (const dx of [-41, 0, 41]) { m.fillStyle = '#1a2030'; m.fillRect(cx + dx - 11, cy + 64, 22, 14); m.fillStyle = '#ff9a4a'; m.fillRect(cx + dx - 6, cy + 74, 12, 3); }
  }
  // ---------- the giant ----------
  function cmoSpawn() {
    spawnHero('knight', CMO_B.x, CMO_B.y); const h = heroes[heroes.length - 1], HP = Math.max(300, Math.round(cmoPool(150)));
    Object.assign(h, { dmgK: 1.25, cmoB: true, mini: true, title: '✦ Coloso cósmico ✦', r: 20, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, ai: cmoAI, drawFn: cmoDraw, onKill: cmoKill, takenFn: cmoTaken, untouchable: true, watcher: true, form: 'being', eye: 0, eyeT: 0, k: 1, hurtFlash: 0, dyT: 0, handOut: 0 });
    city.inc.an = h; return h;
  }
  function cmoAI(h) { if (h.dying) h.hp = 1; }
  function cmoTaken(h, amt, ranged) { return h.watcher || h.dying ? 0 : cmoPool(ranged ? 1.3 : 1.5); } // (a fixed bite out of its life: the claw, or each fireball of the ulti)
  function cmoKill(h) {
    const I = city.inc, C = I.cmo; if (h.dying || !C || C.ph !== 'free') { h.hp = Math.max(1, h.hp); return true; }
    h.dying = true; h.hp = 1; cmoWin(); return true;
  }
  function cmoHurt(h, dmg, x, y) { // a fireball or the charge lands on the giant
    if (h.dying || h.watcher) return; h.hp -= dmg; h.hurtFlash = .25; addHit(); popDmg(h, dmg, true); burst(x, y, 12, [255, 200, 120]); shake = Math.max(shake, .15);
    if (h.hp <= 0) killHero(h);
  }
  function cmoArm(sx, sy, hx, hy, w, time, s) { // a tapering arm of dark stardust from the shoulder to the hand
    const mx = (sx + hx) / 2 + s * 46 + Math.sin(time * 1.3 + s) * 12, my = (sy + hy) / 2 - 20, N = 16, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u, x = a * sx + b * mx + c * hx, y = a * sy + b * my + c * hy;
      const dx = 2 * (1 - u) * (mx - sx) + 2 * u * (hx - mx), dy = 2 * (1 - u) * (my - sy) + 2 * u * (hy - my), dl = Math.hypot(dx, dy) || 1, ww = w * (1 - u * .45) * (1 + Math.sin(u * 9 - time * 2 + s) * .06);
      L.push([x - dy / dl * ww / 2, y + dx / dl * ww / 2]); R.push([x + dy / dl * ww / 2, y - dx / dl * ww / 2]);
    }
    ctx.save(); ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]); for (const p of L) ctx.lineTo(p[0], p[1]); for (let i = N; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath();
    const g = ctx.createLinearGradient(sx, sy, hx, hy); g.addColorStop(0, '#2a1a5a'); g.addColorStop(1, '#14083a'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(170,130,255,.55)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(220,230,255,.8)'; for (let i = 2; i < N; i += 2) { const p = L[i], q = R[i]; ctx.fillRect((p[0] + q[0]) / 2 + Math.sin(i * 3 + time) * 3, (p[1] + q[1]) / 2, 2, 2); }
    ctx.restore();
  }
  function cmoHand(x, y, s, time, sq, z) { // a huge hand of dark stardust: a palm with a glowing rune, four jointed fingers with crystal claws, a thumb and a bright wrist band
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (z || 1), z || 1); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const rim = 'rgba(190,150,255,.85)', glow = .5 + Math.sin(time * 3) * .5;
    const fing = (bx, by, ang, lens, w0, sw) => { // a finger: three joints that curl a little, ending in a claw of crystal
      let px = bx, py = by, a = ang;
      for (let j = 0; j < lens.length; j++) { const w = w0 * (1 - j * .18), a2 = a + .14 * sw, nx = px + Math.sin(a2) * lens[j], ny = py + Math.cos(a2) * lens[j] * sq;
        ctx.strokeStyle = rim; ctx.lineWidth = w + 2.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke(); ctx.strokeStyle = '#2a1670'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(nx, ny); ctx.stroke();
        ctx.fillStyle = '#5a3ab0'; ctx.strokeStyle = rim; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(nx, ny, w * .5, 0, 6.3); ctx.fill(); ctx.stroke(); px = nx; py = ny; a = a2; }
      const tx = px + Math.sin(a + .3 * sw) * 24, ty = py + Math.cos(a + .3 * sw) * 24 * sq; ctx.fillStyle = 'rgba(225,246,255,.95)'; ctx.strokeStyle = '#1a0a30'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(px - 4.5, py - 2); ctx.lineTo(tx, ty); ctx.lineTo(px + 4.5, py - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(150,230,255,${.35 + glow * .3})`; ctx.beginPath(); ctx.arc(tx, ty, 4, 0, 6.3); ctx.fill(); ctx.restore();
    };
    for (let i = 0; i < 4; i++) fing(-33 + i * 22, 22 * sq, (i - 1.5) * .17 + Math.sin(time * 2 + i) * .05, i === 1 || i === 2 ? [19, 17, 15] : [16, 14, 12], 14, (i - 1.5) * .5);
    fing(-44, 6 * sq, -1.05, [17, 15], 14, -.6); // (the thumb, to the side)
    const pg = ctx.createRadialGradient(-8, -8, 4, 0, 0, 56); pg.addColorStop(0, '#5a38b0'); pg.addColorStop(.6, '#25145a'); pg.addColorStop(1, '#10082c'); ctx.fillStyle = pg; ctx.strokeStyle = rim; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 0, 50, 38 * sq, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 48, 36 * sq, 0, 0, 6.3); ctx.clip();
    for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(220,230,255,${.4 + Math.abs(Math.sin(time * 1.5 + i)) * .5})`; ctx.fillRect((hash(i, 71) - .5) * 92, (hash(i, 72) - .5) * 66 * sq, 1.8, 1.8); }
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(210,90,230,.28)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(-14, 12, 34, time * .3, time * .3 + 1.7); ctx.stroke();
    ctx.strokeStyle = `rgba(130,230,255,${.55 + glow * .3})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(0, 2, 17, 0, 6.3); ctx.stroke(); for (let i = 0; i < 6; i++) { const a = i * 1.047 + time * .8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 17, 2 + Math.sin(a) * 17); ctx.lineTo(Math.cos(a) * 24, 2 + Math.sin(a) * 24); ctx.stroke(); }
    const og = ctx.createRadialGradient(0, 2, 1, 0, 2, 13); og.addColorStop(0, 'rgba(255,240,255,.95)'); og.addColorStop(1, 'rgba(180,90,255,0)'); ctx.fillStyle = og; ctx.beginPath(); ctx.arc(0, 2, 13, 0, 6.3); ctx.fill();
    ctx.restore();
    for (let i = 0; i < 4; i++) { const g = ctx.createRadialGradient(-33 + i * 22 - 2, 22 * sq - 3, 1, -33 + i * 22, 22 * sq, 8); g.addColorStop(0, '#8a66e0'); g.addColorStop(1, '#2a1670'); ctx.fillStyle = g; ctx.strokeStyle = rim; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(-33 + i * 22, 22 * sq, 7.5, 0, 6.3); ctx.fill(); ctx.stroke(); } // (the knuckles)
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(120,225,255,${.55 + glow * .3})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -33 * sq, 30, 7, 0, 0, 6.3); ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  function cmoPlanet(x, y, r, c0, c1, ring) { // a small world that circles the giant
    ctx.save(); ctx.translate(x, y); const g = ctx.createRadialGradient(-r * .35, -r * .35, 1, 0, 0, r); g.addColorStop(0, c0); g.addColorStop(1, c1); if (ring) { ctx.strokeStyle = 'rgba(230,210,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.8, r * .5, -.3, Math.PI, 6.283); ctx.stroke(); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.3); ctx.fill(); if (ring) { ctx.strokeStyle = 'rgba(230,210,255,.7)'; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.8, r * .5, -.3, 0, Math.PI); ctx.stroke(); } ctx.restore();
  }
  function cmoBodyDraw(h, time) { // the body: a titan of night with a halo, nebula wings, horns, four arms, a galaxy in its belly, a maw and one great eye
    const C = city.inc.cmo, k = h.k, t = time, fl = h.hurtFlash > 0 ? Math.min(1, h.hurtFlash * 4) : 0, jit = h.dying ? Math.sin(t * 60) * 5 * Math.min(1, h.dyT) : 0, pu = .5 + Math.sin(t * 1.6) * .5;
    const PL = [[0, 340, 17, '#ffd8a0', '#a8602a', 0], [1, 350, 12, '#a8e8ff', '#2a6aa8', 1], [2, 330, 9, '#ffb0e0', '#8a2a7a', 0]];
    ctx.save(); ctx.translate(CMO_B.x + jit, CMO_B.y + Math.sin(t * .9) * 5); ctx.scale(k, k);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const au = ctx.createRadialGradient(0, 0, 100, 0, 0, 420); au.addColorStop(0, 'rgba(130,80,255,.34)'); au.addColorStop(1, 'rgba(60,30,160,0)'); ctx.fillStyle = au; ctx.beginPath(); ctx.arc(0, 0, 420, 0, 6.3); ctx.fill();
    ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { const a0 = t * .15 + i * 1.25; ctx.strokeStyle = i % 2 ? 'rgba(90,200,255,.5)' : 'rgba(200,120,255,.5)'; ctx.beginPath(); ctx.arc(0, -30, 292, a0, a0 + .95); ctx.stroke(); }
    ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(200,230,255,.4)'; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.2832 - t * .08, r2 = i % 4 ? 306 : 316; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 300, -30 + Math.sin(a) * 300); ctx.lineTo(Math.cos(a) * r2, -30 + Math.sin(a) * r2); ctx.stroke(); }
    for (const s of [-1, 1]) { const fw = Math.sin(t * .8 + s) * 14, wg = ctx.createLinearGradient(s * 100, 0, s * 400, 40); wg.addColorStop(0, 'rgba(110,70,230,.5)'); wg.addColorStop(.6, 'rgba(60,120,255,.22)'); wg.addColorStop(1, 'rgba(60,120,255,0)'); ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(s * 110, -110); ctx.bezierCurveTo(s * 330, -280 + fw, s * 440, -40 + fw, s * 330, 150 + fw); ctx.bezierCurveTo(s * 290, 70, s * 200, 60, s * 110, 50); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(190,170,255,.28)'; ctx.lineWidth = 2; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(s * 120, -90 + i * 28); ctx.quadraticCurveTo(s * (260 + i * 30), -150 + i * 40 + fw, s * (330 + i * 18), -40 + i * 42 + fw); ctx.stroke(); } }
    ctx.restore();
    for (const [i, rx, r, c0, c1, ring] of PL) { const a = t * (.3 + i * .12) + i * 2.1; if (Math.sin(a) < 0) cmoPlanet(Math.cos(a) * rx, -40 + Math.sin(a) * 110, r, c0, c1, ring); }
    for (const s of [-1, 1]) { cmoArm(s * 120, 90, s * (200 + Math.sin(t * .9 + s) * 10), 250 + Math.sin(t * 1.3 + s) * 10, 36, t, s); cmoHand(s * (200 + Math.sin(t * .9 + s) * 10), 250 + Math.sin(t * 1.3 + s) * 10, s, t, 1, .55); }
    for (const s of [-1, 1]) if (h.handOut !== s) { const hx = s * (250 + Math.sin(t * .7 + s) * 14), hy = 235 + Math.sin(t * 1.1 + s * 2) * 12; cmoArm(s * 150, 40, hx, hy, 62, t, s); cmoHand(hx, hy, s, t, 1); }
    for (const s of [-1, 1]) { const hg = ctx.createLinearGradient(s * 60, -150, s * 250, -330); hg.addColorStop(0, '#6a5a9a'); hg.addColorStop(.6, '#f0e2c0'); hg.addColorStop(1, '#fff6d8'); ctx.fillStyle = hg; ctx.strokeStyle = '#1a0a30'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(s * 50, -150); ctx.bezierCurveTo(s * 120, -245, s * 200, -250, s * 262, -338); ctx.bezierCurveTo(s * 228, -250, s * 190, -200, s * 110, -138); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(s * 80, -170); ctx.quadraticCurveTo(s * 150, -225, s * 235, -310); ctx.stroke(); }
    for (const [x, y, hh, w] of [[0, -178, 96, 24], [-46, -168, 64, 17], [46, -168, 64, 17]]) { const sg = ctx.createLinearGradient(0, y, 0, y - hh); sg.addColorStop(0, 'rgba(60,110,200,.9)'); sg.addColorStop(1, 'rgba(190,240,255,.95)'); ctx.fillStyle = sg; ctx.strokeStyle = '#1a0a30'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w, y + 8); ctx.lineTo(x, y - hh); ctx.lineTo(x + w, y + 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    const bg = ctx.createRadialGradient(-50, -70, 10, 0, 0, CMO_RX); bg.addColorStop(0, '#3b2670'); bg.addColorStop(.55, '#1a1040'); bg.addColorStop(1, '#0a0620'); ctx.fillStyle = bg; ctx.beginPath(); ctx.ellipse(0, 0, CMO_RX, CMO_RY, 0, 0, 6.3); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, CMO_RX - 2, CMO_RY - 2, 0, 0, 6.3); ctx.clip();
    for (let i = 0; i < 110; i++) { const a = hash(i, 51) * 6.283, r = Math.sqrt(hash(i, 52)) * .96, tw = .35 + Math.abs(Math.sin(t * (.6 + hash(i, 53)) + i)) * .65; ctx.fillStyle = `rgba(215,225,255,${tw * .85})`; ctx.fillRect(Math.cos(a) * r * CMO_RX, Math.sin(a) * r * CMO_RY, hash(i, 54) > .9 ? 2.4 : 1.4, hash(i, 54) > .9 ? 2.4 : 1.4); }
    ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 16; for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? 'rgba(210,80,230,.16)' : 'rgba(70,140,255,.16)'; ctx.beginPath(); ctx.arc(Math.cos(t * .12 + i) * 30, Math.sin(t * .1 + i) * 24, 70 + i * 36, t * .2 + i * 1.5, t * .2 + i * 1.5 + 1.8); ctx.stroke(); }
    ctx.lineWidth = 2.2; for (let i = 0; i < 9; i++) { const a = i * .7 + .3, w = Math.sin(t * 1.4 + i) * 12; ctx.strokeStyle = `rgba(${i % 2 ? '255,110,220' : '110,220,255'},${.25 + pu * .3})`; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 80, -20 + Math.sin(a) * 52); ctx.quadraticCurveTo(Math.cos(a + .35) * 140 + w, -20 + Math.sin(a + .35) * 105, Math.cos(a) * 200, -20 + Math.sin(a) * 160); ctx.stroke(); }
    for (let arm = 0; arm < 2; arm++) for (let j = 0; j < 46; j++) { const r = j * 1.9, an = j * .21 + arm * 3.1416 + t * .4; ctx.fillStyle = `rgba(${arm ? '255,190,240' : '180,220,255'},${.9 - j / 60})`; ctx.fillRect(Math.cos(an) * r * 1.2, 138 + Math.sin(an) * r * .42, 2.2, 2.2); }
    ctx.globalCompositeOperation = 'source-over';
    for (const [ex, ey] of [[-118, -8], [118, -8], [-150, 46], [150, 46]]) { const op = Math.max(.15, Math.sin(t * .7 + ex) * 1.2); ctx.fillStyle = 'rgba(255,215,130,.9)'; ctx.beginPath(); ctx.ellipse(ex, ey, 13, 6 * op + 1, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#20083a'; ctx.beginPath(); ctx.ellipse(ex, ey, 3.2, Math.max(1, 6 * Math.min(1, op)), 0, 0, 6.3); ctx.fill(); }
    if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .45})`; ctx.fillRect(-CMO_RX, -CMO_RY, CMO_RX * 2, CMO_RY * 2); }
    ctx.restore(); ctx.strokeStyle = 'rgba(170,130,255,.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, CMO_RX, CMO_RY, 0, 0, 6.3); ctx.stroke();
    for (const s of [-1, 1]) { const sg = ctx.createLinearGradient(s * 170, -110, s * 260, 30); sg.addColorStop(0, '#3a2a7a'); sg.addColorStop(1, '#120a30'); ctx.fillStyle = sg; ctx.strokeStyle = 'rgba(190,150,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s * 160, -90); ctx.lineTo(s * 248, -132); ctx.lineTo(s * 222, -52); ctx.lineTo(s * 276, -6); ctx.lineTo(s * 196, 4); ctx.lineTo(s * 170, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    for (let i = 0; i < 7; i++) { const a = t * .35 + i * .9, sx = Math.cos(a) * 250, sy = -CMO_RY - 40 + Math.sin(a) * 40, sz = 9 + hash(i, 61) * 8; if (Math.abs(sx) < 90) continue; ctx.fillStyle = '#241450'; ctx.strokeStyle = 'rgba(190,150,255,.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(sx, sy - sz); ctx.lineTo(sx + sz * .55, sy); ctx.lineTo(sx, sy + sz * .8); ctx.lineTo(sx - sz * .55, sy); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    const op = Math.max(0, Math.min(1, h.eye)), early = city.inc.cmo.ph === 'ship' || city.inc.cmo.ph === 'intro', ax = early ? CMO_SH.x : dragon.x, ay = early ? CMO_SH.y : dragon.y, lx = Math.max(-1, Math.min(1, (ax - CMO_B.x) / 220)), ly = Math.max(-1, Math.min(1, (ay - CMO_B.y) / 300));
    const A = C.A, ch = A && A.k === 'beam' ? Math.min(1, A.t / 1.3) : 0;
    ctx.save(); ctx.translate(0, -20);
    ctx.strokeStyle = '#12062a'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-92, -34); ctx.quadraticCurveTo(0, -112 + (1 - op) * 50, 92, -34); ctx.stroke(); ctx.strokeStyle = 'rgba(210,170,255,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-92, -42); ctx.quadraticCurveTo(0, -120 + (1 - op) * 50, 92, -42); ctx.stroke(); ctx.lineCap = 'butt';
    if (ch > 0) { ctx.globalCompositeOperation = 'lighter'; const eg = ctx.createRadialGradient(0, 0, 10, 0, 0, 60 + ch * 90); eg.addColorStop(0, `rgba(255,90,70,${.55 * ch})`); eg.addColorStop(1, 'rgba(255,40,40,0)'); ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -78 * op, 70, 0); ctx.quadraticCurveTo(0, 78 * op, -70, 0); ctx.closePath(); const sg = ctx.createRadialGradient(0, 0, 5, 0, 0, 72); sg.addColorStop(0, '#fffbe8'); sg.addColorStop(1, '#f0c870'); ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = '#1a0a30'; ctx.lineWidth = 3; ctx.stroke();
    if (op > .15) { ctx.save(); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -78 * op, 70, 0); ctx.quadraticCurveTo(0, 78 * op, -70, 0); ctx.clip(); const ix = lx * 16, iy = ly * 10, ig = ctx.createRadialGradient(ix, iy, 4, ix, iy, 36); ig.addColorStop(0, '#ffe27a'); ig.addColorStop(.5, ch > 0 ? '#ff4a2a' : '#ff8a3a'); ig.addColorStop(1, '#7a1a5a'); ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(ix, iy, 36, 0, 6.3); ctx.fill(); ctx.fillStyle = '#10041c'; ctx.beginPath(); ctx.ellipse(ix, iy, 6 - ch * 2, 30, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(ix - 12, iy - 14, 6, 3.4, -.5, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.restore();
    for (const [i, rx, r, c0, c1, ring] of PL) { const a = t * (.3 + i * .12) + i * 2.1; if (Math.sin(a) >= 0) cmoPlanet(Math.cos(a) * rx, -40 + Math.sin(a) * 110, r, c0, c1, ring); }
    ctx.restore();
  }
  function cmoOrbFig(x, y, t, sc) { // the giant shrunk to a small orb of violet light with a ring (also in its prison cell)
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 1, 0, 0, 16); g.addColorStop(0, 'rgba(255,245,255,1)'); g.addColorStop(.4, 'rgba(190,120,255,.85)'); g.addColorStop(1, 'rgba(90,40,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 6.3); ctx.fill();
    ctx.strokeStyle = 'rgba(220,180,255,.8)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(0, 0, 15, 5, t * 1.2, 0, 6.3); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 3; i++) { const a = t * 2 + i * 2.1; ctx.beginPath(); ctx.arc(Math.cos(a) * 14, Math.sin(a) * 5 * Math.cos(t * 1.2), 1.4, 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  function cmoDraw(h, time) { // (only the small orb at the end: the body itself is painted in the ground layer, always behind you)
    if (h.form !== 'orb') return; const cap = h.capK === undefined ? 1 : h.capK; if (cap < .03) return;
    ctx.save(); if (h.capK !== undefined) { ctx.translate(h.x, h.y); ctx.rotate(h.capA || 0); ctx.scale(cap, cap); ctx.translate(-h.x, -h.y); }
    cmoOrbFig(h.x, h.y, time, 1.3); ctx.restore();
  }
  // ---------- the attacks (every one shows where it will land before it does) ----------
  function cmoPick() {
    const I = city.inc, C = I.cmo, d = dragon, free = C.ph === 'free', seq = free ? ['rocks', 'beam', 'hand', 'nova', 'beam', 'hand', 'rocks', 'nova', 'beam', 'hand'] : ['rocks', 'beam', 'hand', 'beam', 'rocks', 'hand', 'beam'], k = seq[C.n++ % seq.length];
    const A = C.A = { k, t: 0 };
    if (k === 'rocks') { const n = (free ? 5 : 4) + (C.enr ? 2 : 0); A.len = 2.6 + n * .15; A.pts = []; for (let i = 0; i < n; i++) { let x, y; if (free) { x = d.x + (i ? cmoRnd(-170, 170) : 0); y = d.y + (i ? cmoRnd(-140, 140) : 0); x = Math.max(CMO_FRB[0], Math.min(CMO_FRB[1], x)); y = Math.max(CMO_FRB[2], Math.min(CMO_FRB[3], y)); } else { x = cmoRnd(CMO_SHB[0] - 6, CMO_SHB[1] + 6); y = cmoRnd(CMO_SHB[2], CMO_SHB[3]); } A.pts.push({ x, y, at: .2 + i * .22, done: false }); } }
    else if (k === 'beam') { A.tx = free ? d.x : CMO_SH.x + cmoRnd(-55, 55); A.ty = free ? d.y : CMO_SH.y; A.ang = Math.atan2(A.ty - CMO_EYE.y, A.tx - CMO_EYE.x); }
    else if (k === 'hand') { A.side = Math.random() < .5 ? -1 : 1; A.ti = free ? 1.4 : 1.1; A.tx = free ? d.x : CMO_SH.x + A.side * 48; A.ty = free ? d.y : CMO_SH.y + cmoRnd(-8, 8); }
    else if (k === 'nova') { A.fired = 0; }
    incSnd('warn');
  }
  function cmoEnd() { const C = city.inc.cmo, A = C.A; C.A = null; if (A && A.intro) return; C.cd = (C.ph === 'free' ? (C.enr ? .8 : 1.3) : 1.5) + Math.random() * .4; city.inc.an.handOut = 0; }
  function cmoHandPos(A) { // the hand goes from its rest place to the target, stays there and comes back
    const s = A.side, rx = CMO_B.x + s * 250, ry = CMO_B.y + 235, t = A.t, ti = A.ti || 1.1; let k;
    if (t < ti) { k = t / ti; k = k * k * (3 - 2 * k); } else if (t < ti + .6) k = 1; else { k = Math.max(0, 1 - (t - ti - .6) / .5); k = k * k * (3 - 2 * k); }
    return { x: rx + (A.tx - rx) * k, y: ry + (A.ty - ry) * k - (t < ti ? Math.sin(k * Math.PI) * 60 : 0), sq: t > ti + .05 && t < ti + .3 ? .75 : 1 };
  }
  function cmoAtk(dt) {
    const I = city.inc, C = I.cmo, h = I.an, d = dragon, A = C.A, free = C.ph === 'free';
    if (!A) { if (C.ph !== 'ship' && !free) return; C.cd -= dt; if (C.cd <= 0) cmoPick(); return; }
    A.t += dt; const E = CMO_EYE;
    if (A.k === 'rocks') {
      for (const p of A.pts) if (!p.done && A.t >= p.at + .95) { p.done = true; p.fx = 0; shake = Math.max(shake, .2); burst(p.x, p.y, 10, [200, 170, 255]); shocks.push({ x: p.x, y: p.y + 8, t: 0 }); if (!d.dead && Math.hypot(d.x - p.x, d.y - 2 - p.y) < 34) incAnomHit(.75, p.x, p.y); }
      if (A.t > A.len) cmoEnd();
    } else if (A.k === 'beam') {
      if (free && !A.intro && A.t < .75) { A.tx = d.x; A.ty = d.y; }
      A.ang = Math.atan2(A.ty - E.y, A.tx - E.x);
      if (A.t >= 1.3 && !A.shot) { A.shot = 1; incSnd('laser'); shake = Math.max(shake, .35); if (A.intro) C.ex.push({ x: A.tx, y: A.ty - 10, t: 0, r: 70, col: '255,170,120' }); }
      if (A.t >= 1.3 && A.t < 1.9 && !A.intro && !d.dead) { const ux = Math.cos(A.ang), uy = Math.sin(A.ang), px = d.x - E.x, py = d.y - 2 - E.y, al = px * ux + py * uy, pr = Math.abs(px * uy - py * ux); if (al > 0 && pr < 26) incAnomHit(1, E.x, E.y); }
      if (A.t > (A.intro ? 2.6 : 2.2)) cmoEnd();
    } else if (A.k === 'hand') {
      h.handOut = A.side;
      if (free && A.t < .7) { A.tx = d.x; A.ty = d.y; }
      if (A.t >= (A.ti || 1.1) + .1 && !A.hit) { A.hit = 1; shake = Math.max(shake, .45); incSnd('stop'); burst(A.tx, A.ty, 18, [190, 150, 255]); shocks.push({ x: A.tx, y: A.ty + 8, t: 0 }); if (!d.dead && Math.hypot(d.x - A.tx, d.y - A.ty) < 70) incAnomHit(1.3, A.tx, A.ty); }
      if (A.t > (A.ti || 1.1) + 1.1) cmoEnd();
    } else if (A.k === 'nova') {
      const rings = C.enr ? 2 : 1;
      if (A.fired < rings && A.t >= .9 + A.fired * .7) {
        const N = 18, gap = Math.atan2(d.y - E.y, d.x - E.x) + (A.fired ? Math.PI / N : 0); A.fired++; incSnd('open');
        for (let i = 0; i < N; i++) { const a = i / N * 6.2832; let df = Math.abs(((a - gap) % 6.2832 + 9.4248) % 6.2832 - 3.1416); df = Math.PI - df; if (df < .3) continue; C.nova.push({ x: E.x, y: E.y, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, t: 0 }); }
      }
      if (A.t > 2.4) cmoEnd();
    }
  }
  // ---------- the ship phase: the reinforcements arrive, fight and fall ----------
  function cmoShips(dt) {
    const C = city.inc.cmo, E = CMO_EYE;
    for (const s of C.ships) {
      if (s.dead) continue; s.t += dt;
      if (s.die !== undefined) { s.die -= dt; if (s.die <= 0) { s.dead = true; C.zaps.push({ x0: E.x, y0: E.y, x1: s.x, y1: s.y, t: 0 }); C.ex.push({ x: s.x, y: s.y, t: 0, r: 46, col: '255,170,80' }); incSnd('glitch'); shake = Math.max(shake, .3); continue; } }
      const ex = s.tx - s.x, ey = s.ty - s.y, ed = Math.hypot(ex, ey);
      if (ed > 6 && !s.arr) { s.x += ex / ed * 190 * dt; s.y += ey / ed * 190 * dt; }
      else { s.arr = 1; s.x = s.tx + Math.sin(s.t * 1.2 + s.ph) * 34; s.y = s.ty + Math.sin(s.t * 1.7 + s.ph) * 14; s.cd -= dt; if (s.cd <= 0 && s.die === undefined) { s.cd = 1 + Math.random() * .6; const a = Math.atan2(CMO_B.y - s.y, CMO_B.x + (Math.random() - .5) * 150 - s.x); C.sb.push({ x: s.x, y: s.y - 10, vx: Math.cos(a) * 320, vy: Math.sin(a) * 320, t: 0 }); } }
    }
    for (let i = C.sb.length - 1; i >= 0; i--) { const b = C.sb[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (cmoInBody(b.x, b.y) || b.t > 1.6) { const g = city.inc.an; if (cmoInBody(b.x, b.y) && g && !g.dying && C.ph === 'ship') { g.hp = Math.max(g.maxHp * .9, g.hp - cmoPool(.4)); g.hurtFlash = .12; floatTxt(b.x, b.y - 8, '-' + Math.round(cmoPool(.4))); } C.ex.push({ x: b.x, y: b.y, t: 0, r: 16, col: '120,230,255' }); C.sb.splice(i, 1); } }
  }
  // ---------- the fireballs, the charge and what flies around ----------
  function cmoBreathe() { // called instead of the normal flame while you are free: one giant fireball, with a short wait
    const C = city.inc && city.inc.cmo; if (!C || C.ph !== 'free') return false; if (C.fbCd > 0) return true;
    const d = dragon, E = CMO_EYE; let ux = d.dirX || d.face || 1, uy = d.dirY || 0; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    const ex = E.x - d.x, ey = E.y - d.y, el = Math.hypot(ex, ey) || 1; if ((ux * ex + uy * ey) / el > .35) { ux = ex / el; uy = ey / el; } // (if the giant is more or less in front, it aims at its eye)
    C.fbCd = .7; sfx('fire'); incSnd('open'); C.balls.push({ x: d.x + ux * 16, y: d.y - 8 - (d.air || 0) + uy * 10, vx: ux * 340, vy: uy * 340, t: 0 }); burst(d.x + ux * 16, d.y - 8 - (d.air || 0), 8, [255, 190, 80]); shake = Math.max(shake, .06);
    return true;
  }
  function cmoFlyKey() { // the jump button: no ground to land on up to here; free, it is a charge
    const C = city.inc.cmo, d = dragon;
    if (C.ph !== 'free') { say('No hay dónde aterrizar', '#cfe9ff'); d.flyCd = 0; return; }
    let ux = d.dirX || d.face || 1, uy = d.dirY || 0; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul; const E = CMO_B, ex = E.x - d.x, ey = E.y - d.y, el = Math.hypot(ex, ey) || 1; if ((ux * ex + uy * ey) / el > .35) { ux = ex / el; uy = ey / el; }
    C.ram = { t: 0, ux, uy, hit: false }; d.flyCd = 4; d.face = ux < 0 ? -1 : 1; d.lunge = .4; sfx('fly'); incSnd('whir');
  }
  function cmoFlyUpdate(dt) {
    const I = city.inc, C = I.cmo, h = I.an, d = dragon;
    fuel = 1; overheat = 0; d.air += (20 + Math.sin(C.t * 1.8) * 3 - d.air) * Math.min(1, dt * 3);
    if (Math.hypot(d.vx, d.vy) > 14 && Math.random() < dt * 40) { const sp = Math.hypot(d.vx, d.vy) || 1; sparks.push({ x: d.x - d.vx / sp * 10 + (Math.random() - .5) * 6, y: d.y - 4 - d.air - d.vy / sp * 6, vx: -d.vx * .3, vy: -d.vy * .3, life: 0, max: .6, col: [150, 200, 255] }); } // (a faint blue trail of thrust, like drifting in space)
    if (C.ram) { const R = C.ram; R.t += dt; d.x += R.ux * 620 * dt; d.y += R.uy * 620 * dt; d.inv = Math.max(d.inv, .15); d.lunge = .2; if (Math.random() < .8) sparks.push({ x: d.x - R.ux * 10, y: d.y - R.uy * 10, vx: -R.ux * 60, vy: -R.uy * 60, life: 0, max: .35, col: [255, 190, 90] });
      if (!R.hit && cmoInBody(d.x, d.y, 18) && h && !h.dying && !h.watcher) { R.hit = true; cmoHurt(h, cmoPool(5.5), d.x, d.y); shocks.push({ x: d.x, y: d.y + 8, t: 0 }); shake = Math.max(shake, .5); sfx('hit'); C.ex.push({ x: d.x, y: d.y, t: 0, r: 60, col: '255,200,120' }); d.x -= R.ux * 40; d.y -= R.uy * 40; R.t = Math.max(R.t, .4); }
      if (R.t > .45) C.ram = null; }
    d.x = Math.max(CMO_FRB[0], Math.min(CMO_FRB[1], d.x)); d.y = Math.max(CMO_FRB[2], Math.min(CMO_FRB[3], d.y));
    for (let i = C.balls.length - 1; i >= 0; i--) {
      const b = C.balls[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (Math.random() < .9) fire.push({ x: b.x, y: b.y, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, life: 0, max: .35, size: 6 + Math.random() * 3, hot: false, lv: 1 });
      if (h && !h.dying && !h.watcher && cmoInBody(b.x, b.y, 12)) { const eye = Math.hypot(b.x - CMO_EYE.x, b.y - CMO_EYE.y) < 62; cmoHurt(h, cmoPool(2.6) * (eye ? 1.5 : 1), b.x, b.y); C.ex.push({ x: b.x, y: b.y, t: 0, r: eye ? 64 : 46, col: '255,170,70' }); if (eye) floatTxt(b.x, b.y - 30, '¡ojo!'); sfx('hit'); C.balls.splice(i, 1); continue; }
      if (b.t > 2.2 || b.x < 40 || b.x > 730 || b.y < 4700 || b.y > 5700) C.balls.splice(i, 1);
    }
    if (!C.enr && h && h.hp < h.maxHp * .5) { C.enr = true; say('¡El coloso se enfurece!', '#ff7a6a', true); shake = Math.max(shake, .6); C.flash = .5; incSnd('stop'); }
  }
  // ---------- scenes ----------
  function incStartCmo() { // the fifth incursion: the radar says it is in the atmosphere of the Earth; you go with one soldier, reinforcements follow
    const I = city.inc, S = CMO_SH; I.ph = 'cmo'; I.mode = 'cmo'; I.titleTxt = 'ATMÓSFERA TERRESTRE'; I.speedK = 1; I.fade = 1; I.fadeTo = 0; I.flash = 0;
    I.cmo = { ph: 'intro', t: 0, st: 0, n: 0, cd: 2, A: null, balls: [], nova: [], ships: [], sb: [], zaps: [], ex: [], fbCd: 0, hint: 0, flash: 0, enr: false, ram: null, land: 0 };
    const C = I.cmo, h = cmoSpawn(); dragon.hidden = true; dragon.x = S.x - 26; dragon.y = S.y + 6; dragon.air = 0; cine = { t: 0, x: CMO_B.x, y: 5230, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.6, () => { cine.y = 5040; h.eyeT = 1; incSnd('stop'); shake = Math.max(shake, .4); });
    W(3.2, () => { C.A = { k: 'beam', intro: true, t: 0, tx: 520, ty: 5640, ang: 0 }; say('⚠ ¡Intenta destruir la Tierra!', '#ff9a8a', true); });
    W(.7, () => { cine.y = 5360; dragon.hidden = false; dragon.fadeIn = 0; dragon.flyH = 260; C.land = 1; });
    W(1.7, () => { incPort([S.x + 128, S.y + 10], 0); incSnd('open'); });
    W(.6, () => { const e = incSpawn(S.x + 128, S.y + 10, false, S.x + 52, S.y - 22, 'ready', 12); e.inEm = 0; I.esc = e; });
    W(2.0, () => { for (const p of I.ports) p.goal = 0; const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = h; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(3.0, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.esc.dev = false; });
    ln(() => I.esc, '¡Es una anomalía gigantesca... y está en la atmósfera de la Tierra!', false, .5);
    ln(() => I.esc, 'Intenta destruir nuestra base. Los refuerzos ya vienen en camino.', false, .6);
    ln(() => I.esc, 'Pero tú ve por delante, dragón. Veamos qué puedes hacer.', false, .6);
    W(.2, () => { I.bub = null; cine = null; C.ph = 'ship'; C.cd = 1.8; I.ph = 'cshipfight'; incSnd('stop'); say('¡Esquiva! Desde aquí no lo alcanzas...', '#cfe9ff', true); });
    incQueue(Q);
  }
  function cmoUnleash() {
    const I = city.inc, C = I.cmo, h = I.an, d = dragon; C.ph = 'unl'; C.A = null; C.nova = []; incSnd('warn'); cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.bul.length = 0; h.handOut = 0;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.7, () => { shake = Math.max(shake, .3); C.unl = .01; });
    W(1.1, () => { say('¡EL DRAGÓN HA DEJADO DE CONTENERSE!!!', '#ffd04a', true); incSnd('stop'); shake = Math.max(shake, .9); C.flash = 1; burst(d.x, d.y - 8, 40, [255, 190, 80]); shocks.push({ x: d.x, y: d.y + 8, t: 0 }); });
    W(.1, () => { cine = null; C.ph = 'free'; I.ph = 'cmofight'; I.speedK = .85; h.untouchable = h.watcher = false; C.cd = 1.4; d.flyCd = 0; d.hits = awakeHits(); incGo(h); });
    incQueue(Q);
  }
  function cmoWin() { // the giant collapses into a small orb of light that drifts down to the ship; a soldier captures it
    const I = city.inc, C = I.cmo, h = I.an, d = dragon; C.ph = 'win'; C.A = null; C.nova = []; C.balls = []; C.ram = null; C.ships = []; C.sb = []; I.speedK = 1; h.untouchable = h.watcher = true; h.eyeT = 0; I.bul.length = 0; cine = { t: 0, x: CMO_B.x, y: 5080, len: 99999 }; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.1, () => { h.dyT = 0; incSnd('stop'); shake = Math.max(shake, .8); });
    W(3.6, () => {});
    W(.1, () => { h.form = 'orb'; h.x = CMO_B.x; h.y = CMO_B.y; C.flash = 1; C.drift = 1; incSnd('glitch'); shake = Math.max(shake, .9); C.ex.push({ x: CMO_B.x, y: CMO_B.y, t: 0, r: 220, col: '210,170,255' }); burst(CMO_B.x, CMO_B.y, 40, [210, 170, 255]); });
    W(2.4, () => { cine.y = 5300; });
    W(.1, () => { incWalkDragon(CMO_SH.x - 30, CMO_SH.y + 10, 90); });
    W(1.6, () => {});
    W(.3, () => { incCapStart(h, I.esc, 'cmo', incResume); });
    W(1e9, () => {});
    W(.3, () => { incLine(I.esc, 'Capturado. Buen trabajo, dragón. Volvamos a la base.', false); });
    W(3.4, () => { I.bub = null; INC_AGENT[0] = CMO_SH.x + 128; INC_AGENT[1] = CMO_SH.y + 10; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { I.esc.pi = 12; I.esc.ws = 'leave'; I.leaving = true; I.dgo = true; });
    incQueue(Q); void d;
  }
  function cmoUpdate(dt) {
    const I = city.inc, C = I.cmo, h = I.an, d = dragon; if (!C) return; C.t += dt; C.fbCd = Math.max(0, C.fbCd - dt); C.hint = Math.max(0, C.hint - dt); C.flash = Math.max(0, C.flash - dt * 1.4); if (C.unl) C.unl += dt;
    if (h) { h.eye += (h.eyeT - h.eye) * Math.min(1, dt * 2.4); h.hurtFlash = Math.max(0, h.hurtFlash - dt); if (h.dying) { h.dyT += dt; if (h.form === 'being') { h.k = 1 - Math.min(1, h.dyT / 3.6) * .25; if (Math.random() < dt * 9) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()); C.ex.push({ x: CMO_B.x + Math.cos(a) * r * CMO_RX * .8, y: CMO_B.y + Math.sin(a) * r * CMO_RY * .8, t: 0, r: 36 + Math.random() * 30, col: '255,190,120' }); incSnd('glitch'); } } } }
    if (C.land) { d.flyH = Math.max(0, d.flyH - 230 * dt); if (d.flyH <= 0) { C.land = 0; burst(d.x, d.y + 8, 18, [200, 210, 235]); shocks.push({ x: d.x, y: d.y + 8, t: 0 }); shake = Math.max(shake, .35); incSnd('stop'); } }
    if (C.ph === 'ship') {
      C.st += dt; d.x = Math.max(CMO_SHB[0], Math.min(CMO_SHB[1], d.x)); d.y = Math.max(CMO_SHB[2], Math.min(CMO_SHB[3], d.y));
      if ((d.firing || d.claw > 0) && C.hint <= 0) { C.hint = 2.4; floatTxt(d.x, d.y - 30, '¡No alcanza!'); }
      if (C.st >= 2.5 && !C.ships.length) { const S = [[70, 5690, 170, 5190], [700, 5690, 600, 5190], [384, 5710, 384, 5300]]; for (const [x, y, tx, ty] of S) C.ships.push({ x, y, tx, ty, t: 0, ph: Math.random() * 6, cd: .6 + Math.random(), arr: 0 }); incSnd('open'); incLine(I.esc, '¡Los refuerzos llegaron!', false); }
      if (C.st >= 7 && C.ships.length && C.ships[0].die === undefined) { C.ships.forEach((s, i) => { s.die = .4 + i * .7; }); incLine(I.esc, '¡Los refuerzos están cayendo! ¡Todo depende de ti!', false); }
      cmoAtk(dt);
      if (C.st >= 11 && !C.A) cmoUnleash();
    } else if (C.ph === 'free') { cmoFlyUpdate(dt); cmoAtk(dt); }
    else if (C.ph === 'unl') { d.air += (20 - d.air) * Math.min(1, dt * 2.5); }
    else if (C.ph === 'win') { d.air += (0 - d.air) * Math.min(1, dt * 3); if (C.drift && h) { h.x += (CMO_SH.x - h.x) * Math.min(1, dt * 1.4); h.y += (CMO_SH.y - 70 - h.y) * Math.min(1, dt * 1.4); } }
    else if (C.ph === 'intro') cmoAtk(dt);
    cmoShips(dt);
    for (let i = C.nova.length - 1; i >= 0; i--) { const b = C.nova[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 6 || b.x < 20 || b.x > 750 || b.y < 4700 || b.y > 5740) { C.nova.splice(i, 1); continue; } if (!d.dead && !d.inv && Math.hypot(b.x - d.x, b.y - (d.y - 2)) < 12) { incAnomHit(.6, b.x, b.y); C.nova.splice(i, 1); } }
    for (let i = C.ex.length - 1; i >= 0; i--) { C.ex[i].t += dt; if (C.ex[i].t > .6) C.ex.splice(i, 1); }
    for (let i = C.zaps.length - 1; i >= 0; i--) { C.zaps[i].t += dt; if (C.zaps[i].t > .35) C.zaps.splice(i, 1); }
  }
  // ---------- drawing the rest ----------
  function cmoGround(time) {
    const I = city.inc, C = I.cmo, h = I.an; if (!C) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const dx of [-41, 0, 41]) { const fl = 22 + Math.sin(time * 40 + dx) * 6 + Math.random() * 4, x = CMO_SH.x + dx, y = CMO_SH.y + 78, g = ctx.createLinearGradient(0, y, 0, y + fl); g.addColorStop(0, 'rgba(255,220,140,.9)'); g.addColorStop(.4, 'rgba(255,120,50,.6)'); g.addColorStop(1, 'rgba(255,60,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 8, y); ctx.lineTo(x, y + fl); ctx.lineTo(x + 8, y); ctx.fill(); } ctx.restore();
    if (h && h.form === 'being') cmoBodyDraw(h, time);
    const A = C.A;
    if (A && A.k === 'rocks') for (const p of A.pts) { if (p.done || A.t < p.at) continue; const k = Math.min(1, (A.t - p.at) / .95); ctx.save(); ctx.fillStyle = `rgba(255,70,60,${.1 + k * .2})`; ctx.strokeStyle = `rgba(255,120,90,${.5 + k * .4})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 34, 24, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 34 * k, 24 * k, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    if (A && A.k === 'hand' && A.t < (A.ti || 1.1) + .2) { const k = Math.min(1, A.t / ((A.ti || 1.1) + .1)); ctx.save(); ctx.fillStyle = `rgba(255,70,60,${.08 + k * .2})`; ctx.strokeStyle = `rgba(255,120,90,${.5 + k * .4})`; ctx.lineWidth = 2.2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.ellipse(A.tx, A.ty + 4, 70, 50, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.ellipse(A.tx, A.ty + 4, 70 * k, 50 * k, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
  }
  function cmoWorld(time) {
    const I = city.inc, C = I.cmo, h = I.an, d = dragon; if (!C) return; const A = C.A;
    for (const s of C.ships) { if (s.dead) continue; ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(Math.sin(s.t * 1.7 + s.ph) * .12); ctx.fillStyle = '#c8d4ea'; ctx.strokeStyle = '#3a4a6a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(10, 8); ctx.lineTo(0, 4); ctx.lineTo(-10, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5ad8ff'; ctx.beginPath(); ctx.ellipse(0, -4, 2.6, 4.4, 0, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,170,80,.8)'; ctx.beginPath(); ctx.moveTo(-3, 6); ctx.lineTo(0, 14 + Math.random() * 5); ctx.lineTo(3, 6); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(150,240,255,.95)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; for (const b of C.sb) { ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * .03, b.y - b.vy * .03); ctx.stroke(); } ctx.restore();
    if (A && A.k === 'rocks') for (const p of A.pts) { if (p.done || A.t < p.at) continue; const f = (A.t - p.at) / .95, rx = p.x, ry = p.y - (1 - f * f) * 420; ctx.save(); ctx.translate(rx, ry); ctx.rotate(f * 5); ctx.fillStyle = '#2a1c50'; ctx.strokeStyle = 'rgba(210,170,255,.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-18, -4); ctx.lineTo(-6, -20); ctx.lineTo(14, -14); ctx.lineTo(20, 4); ctx.lineTo(4, 18); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, 34); g.addColorStop(0, 'rgba(220,170,255,.5)'); g.addColorStop(1, 'rgba(120,60,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(rx, ry, 34, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (A && A.k === 'hand') { const P = cmoHandPos(A), s = A.side; cmoArm(CMO_B.x + s * 150, CMO_B.y + 40, P.x, P.y, 62, time, s); cmoHand(P.x, P.y, s, time, P.sq); }
    if (A && A.k === 'beam') {
      const E = CMO_EYE, ux = Math.cos(A.ang), uy = Math.sin(A.ang), ex = E.x + ux * 1300, ey = E.y + uy * 1300; ctx.save(); ctx.lineCap = 'round';
      if (A.t < 1.3) { const k = A.t / 1.3; ctx.strokeStyle = `rgba(255,${90 + k * 60},70,${.3 + k * .5})`; ctx.lineWidth = 2 + k * 4; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -time * 60; ctx.beginPath(); ctx.moveTo(E.x, E.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]); }
      else if (A.t < 1.9 + .3) { const k = Math.max(0, 1 - Math.max(0, A.t - 1.9) / .3); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,70,170,${.45 * k})`; ctx.lineWidth = 56; ctx.beginPath(); ctx.moveTo(E.x, E.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = `rgba(255,200,160,${.8 * k})`; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(E.x, E.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.strokeStyle = `rgba(255,255,255,${k})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(E.x, E.y); ctx.lineTo(ex, ey); ctx.stroke(); }
      ctx.restore();
    }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const z of C.zaps) { const k = 1 - z.t / .35; ctx.strokeStyle = `rgba(255,120,200,${k})`; ctx.lineWidth = 6 * k + 1; ctx.beginPath(); ctx.moveTo(z.x0, z.y0); ctx.lineTo(z.x1, z.y1); ctx.stroke(); }
    for (const b of C.nova) { const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 12); g.addColorStop(0, 'rgba(255,230,255,.95)'); g.addColorStop(.5, 'rgba(230,110,255,.7)'); g.addColorStop(1, 'rgba(160,60,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 12, 0, 6.3); ctx.fill(); }
    for (const b of C.balls) { const g = ctx.createRadialGradient(b.x, b.y, 2, b.x, b.y, 30); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(.35, 'rgba(255,170,50,.85)'); g.addColorStop(1, 'rgba(255,60,10,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 30, 0, 6.3); ctx.fill(); }
    for (const e of C.ex) { const k = e.t / .6; ctx.fillStyle = `rgba(${e.col},${.55 * (1 - k)})`; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (.4 + k * .6), 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,255,255,${.7 * (1 - k)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * (.3 + k), 0, 6.3); ctx.stroke(); }
    if ((C.ph === 'free' || C.ph === 'unl') && !d.hidden) { const k = C.ph === 'unl' ? Math.min(1, C.unl / 1.6) : 1, g = ctx.createRadialGradient(d.x, d.y - 8 - d.air, 4, d.x, d.y - 8 - d.air, 46 + (C.ph === 'unl' ? 30 * k : 0)); g.addColorStop(0, `rgba(255,190,70,${.34 * k + Math.sin(time * 6) * .05})`); g.addColorStop(1, 'rgba(255,100,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y - 8 - d.air, 80, 0, 6.3); ctx.fill(); }
    ctx.restore(); void h;
  }
  function cmoHud(top) {
    const I = city.inc, C = I.cmo, h = I.an; if (!C) return;
    if (C.flash > 0) { ctx.save(); ctx.fillStyle = `rgba(255,240,210,${Math.min(1, C.flash) * .75})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    if (h && h.form === 'being' && C.ph === 'free' && !cine) { const k = Math.max(0, h.hp / h.maxHp), bw = Math.min(W - 40, 360), bx = (W - bw) / 2, by = (top || 0) + 168; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(bx - 2, by - 2, bw + 4, 12); ctx.fillStyle = C.enr ? '#ff5a4a' : '#c46aff'; ctx.fillRect(bx, by, bw * k, 8); ctx.strokeStyle = 'rgba(230,200,255,.8)'; ctx.lineWidth = 1.4; ctx.strokeRect(bx - 2, by - 2, bw + 4, 12); ctx.restore(); }
  }
