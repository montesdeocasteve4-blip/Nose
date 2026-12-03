  // ===== Montaña de los Cinco Elementos: the jailers, Tudi the Earth God, and Sun Wukong still sealed 500 years later =====
  const MOUNT = (() => { const C = 96, R = 16, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = g[1][x] = '#'; g[R - 1][x] = g[R - 2][x] = '#'; } for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (let x = 1; x < 62; x++) { if (hash(x + 40, 2) > .5) g[2][x] = '#'; if (hash(x + 40, 13) > .5) g[13][x] = '#'; if (x > 4 && hash(x + 40, 3) > .86) g[3][x] = 'T'; if (x > 4 && hash(x + 40, 12) > .86) g[12][x] = 'T'; }
    for (let x = 62; x < 65; x++) for (const y of [2, 3, 4, 5, 10, 11, 12, 13]) g[y][x] = '#';
    for (let x = 65; x < C - 1; x++) { g[2][x] = '#'; g[13][x] = '#'; }
    for (let x = 74; x <= 86; x++) for (let y = 2; y <= 4; y++) g[y][x] = '#';
    return g.map(r => r.join('')); })();
  const MOUNT_FIGHTS = [[7, ['jiedi', 'jiedi']], [14, ['jiedi', 'jiediS', 'jiedi']], [21, ['jiedi', 'jiedi', 'jiediS']], [28, ['jiediS', 'jiediS', 'jiedi']], [35, ['jiedi', 'jiedi', 'jiedi', 'jiediS']], [42, ['jiedi', 'jiediS', 'jiediS', 'jiedi']], [50, ['tudi']], [57, ['jiedi', 'jiedi', 'jiediS', 'jiediS']]];
  const MT_CX = 80.5 * 32, MT_HY = 4.78 * 32, MT_PEAKS = [[75.6, 62, 30], [78, 32, 34], [80.5, 12, 38], [83, 28, 34], [85.4, 66, 30]]; // the five fingers of Buddha's hand: [tile x, top px, half width]
  function wkRR(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  function drawMountTiles(m) {
    const T = TILE;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const r = hash(x + 3, y + 17); m.fillStyle = x >= 65 ? `rgb(${138 + r * 16 | 0},${150 + r * 14 | 0},${134 + r * 12 | 0})` : `rgb(${98 + r * 16 | 0},${142 + r * 18 | 0},${88 + r * 12 | 0})`; m.fillRect(x * T, y * T, T, T); }
    for (let k = 0; k < COLS * 8; k++) { const px = Math.random() * COLS * T, py = (2 + Math.random() * 12) * T, r = 8 + Math.random() * 22; m.fillStyle = Math.random() < .5 ? 'rgba(170,205,130,.22)' : 'rgba(50,90,50,.14)'; m.beginPath(); m.ellipse(px, py, r, r * .45, 0, 0, 6.3); m.fill(); }
    for (let x = 1; x < 66; x++) for (let k = 0; k < 3; k++) { const px = x * T + hash(x, k) * T, py = 8.1 * T + Math.sin(x * .5) * 14 + (hash(k, x) - .5) * 30; m.fillStyle = `rgba(${176 + hash(x, k + 9) * 20 | 0},${150 + hash(x, k + 5) * 14 | 0},104,.55)`; m.beginPath(); m.ellipse(px, py, 20 + hash(x * 3, k) * 12, 9 + hash(x, k * 3) * 5, 0, 0, 6.3); m.fill(); } // the pilgrim trail
    for (let k = 0; k < 500; k++) { const px = Math.random() * 65 * T, py = (2.4 + Math.random() * 11) * T; m.strokeStyle = Math.random() < .5 ? 'rgba(60,110,56,.7)' : 'rgba(150,196,110,.7)'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(px, py); m.lineTo(px - 2, py - 5); m.moveTo(px, py); m.lineTo(px + 2, py - 5.5); m.stroke(); }
    for (let k = 0; k < 70; k++) { const px = 2 * T + Math.random() * 60 * T, py = (2.6 + Math.random() * 10.6) * T, col = ['#fff1f4', '#ffd3e0', '#fff6b8'][k % 3]; m.fillStyle = col; for (let j = 0; j < 4; j++) { m.beginPath(); m.arc(px + Math.cos(j * 1.57) * 2, py + Math.sin(j * 1.57) * 2, 1.5, 0, 6.3); m.fill(); } m.fillStyle = '#e8a020'; m.beginPath(); m.arc(px, py, 1, 0, 6.3); m.fill(); }
    for (let k = 0; k < 220; k++) { const px = (65 + Math.random() * 30) * T, py = (5 + Math.random() * 8) * T, r = 6 + Math.random() * 16; m.fillStyle = Math.random() < .6 ? 'rgba(88,128,82,.25)' : 'rgba(90,100,92,.18)'; m.beginPath(); m.ellipse(px, py, r, r * .5, 0, 0, 6.3); m.fill(); } // moss on the old stone
    for (let x = 65; x < 95; x++) for (let y = 5; y < 13; y++) { if (hash(x * 5, y) < .55) continue; m.strokeStyle = 'rgba(70,84,74,.3)'; m.lineWidth = 1; m.beginPath(); m.roundRect(x * T + 2, y * T + 2, T - 4, T - 4, 4); m.stroke(); }
    // the sky above, the abyss below
    { const g = m.createLinearGradient(0, 0, 0, 2.2 * T); g.addColorStop(0, '#dbe9e6'); g.addColorStop(1, '#a8c6bd'); m.fillStyle = g; m.fillRect(0, 0, COLS * T, 2 * T);
      for (let k = 0; k < 26; k++) { const px = k * 124 + hash(k, 3) * 60, hh = 30 + hash(k, 7) * 30, w = 50 + hash(k, 5) * 40; m.fillStyle = k % 2 ? '#8fb0aa' : '#9dbcb4'; m.beginPath(); m.moveTo(px - w, 2 * T); m.quadraticCurveTo(px - w * .3, 2 * T - hh * 1.1, px, 2 * T - hh); m.quadraticCurveTo(px + w * .4, 2 * T - hh * .9, px + w, 2 * T); m.fill(); }
      for (let k = 0; k < 40; k++) { const px = Math.random() * COLS * T, py = 14 + Math.random() * 44; m.fillStyle = 'rgba(255,255,255,.55)'; for (let j = 0; j < 4; j++) { m.beginPath(); m.ellipse(px + j * 16 - 24, py + Math.sin(j * 2) * 3, 16, 6, 0, 0, 6.3); m.fill(); } }
      const g2 = m.createLinearGradient(0, 14 * T, 0, 16 * T); g2.addColorStop(0, '#6f8a78'); g2.addColorStop(.35, '#9db8ae'); g2.addColorStop(1, '#e2eeea'); m.fillStyle = g2; m.fillRect(0, 14 * T, COLS * T, 2 * T);
      for (let x = 0; x < COLS * T; x += 9) { m.strokeStyle = 'rgba(50,70,58,.35)'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(x + hash(x, 1) * 6, 14 * T); m.lineTo(x + hash(x, 2) * 6, 14 * T + 8 + hash(x, 3) * 16); m.stroke(); }
      for (let k = 0; k < 44; k++) { const px = Math.random() * COLS * T, py = 15 * T + Math.random() * 26; m.fillStyle = 'rgba(255,255,255,.6)'; for (let j = 0; j < 4; j++) { m.beginPath(); m.ellipse(px + j * 18 - 27, py + Math.sin(j * 2) * 3, 18, 7, 0, 0, 6.3); m.fill(); } } }
    const boulder = (px, py, s, r) => { m.fillStyle = 'rgba(0,0,0,.22)'; m.beginPath(); m.ellipse(px, py + 12 * s, 15 * s, 4.5 * s, 0, 0, 6.3); m.fill(); m.fillStyle = `rgb(${122 + r * 22 | 0},${128 + r * 20 | 0},${122 + r * 18 | 0})`; m.strokeStyle = '#4a544e'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(px - 14 * s, py + 11 * s); m.quadraticCurveTo(px - 17 * s, py - 6 * s, px - 5 * s, py - 13 * s); m.quadraticCurveTo(px + 9 * s, py - 16 * s, px + 14 * s, py - 3 * s); m.quadraticCurveTo(px + 17 * s, py + 9 * s, px + 12 * s, py + 12 * s); m.closePath(); m.fill(); m.stroke();
      m.fillStyle = 'rgba(255,255,255,.2)'; m.beginPath(); m.ellipse(px - 4 * s, py - 6 * s, 6 * s, 3.4 * s, -.4, 0, 6.3); m.fill(); m.fillStyle = '#5f9a52'; m.beginPath(); m.ellipse(px + 1 * s, py - 12 * s, 9 * s, 3.2 * s, .12, 0, 6.3); m.fill(); m.fillStyle = '#7dbb62'; m.beginPath(); m.ellipse(px - 2 * s, py - 13 * s, 5 * s, 1.8 * s, .1, 0, 6.3); m.fill(); };
    for (let y = 2; y < 14; y++) for (let x = 0; x < COLS; x++) { const ch = MAP[y][x], px = x * T + 16, py = y * T + 16, r = hash(x, y);
      if (ch === '#' && !(x >= 74 && x <= 86 && y <= 4)) { if (y === 2 && x >= 65) { m.fillStyle = `rgb(${110 + r * 18 | 0},${120 + r * 16 | 0},${112 + r * 14 | 0})`; m.fillRect(x * T, y * T, T, T); m.fillStyle = '#5f9a52'; m.fillRect(x * T, y * T + T - 5, T, 5); m.strokeStyle = 'rgba(40,52,46,.4)'; m.beginPath(); m.moveTo(x * T + r * 20, y * T); m.lineTo(x * T + r * 26, y * T + T - 5); m.stroke(); } else boulder(px + (r - .5) * 6, py, 1 + r * .18, r); }
      else if (ch === 'T') { m.fillStyle = 'rgba(0,0,0,.22)'; m.beginPath(); m.ellipse(px, py + 13, 13, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#6a4424'; m.fillRect(px - 2.5, py + 2, 5, 12); for (let k = 0; k < 3; k++) { const yy = py + 6 - k * 11, w = 15 - k * 3.4; m.fillStyle = ['#2f6a44', '#3a7c4e', '#4a9058'][k]; m.strokeStyle = '#1d4229'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(px - w, yy); m.lineTo(px, yy - 16); m.lineTo(px + w, yy); m.closePath(); m.fill(); m.stroke(); } } }
    // the little shrine of the Earth God, beside the trail
    { const px = 52.5 * T, py = 3.5 * T; m.fillStyle = 'rgba(0,0,0,.22)'; m.beginPath(); m.ellipse(px, py + 14, 20, 5, 0, 0, 6.3); m.fill(); m.fillStyle = '#b9b3a2'; m.strokeStyle = '#5a5648'; m.lineWidth = 1.4; m.beginPath(); m.roundRect(px - 14, py - 8, 28, 22, 2); m.fill(); m.stroke(); m.fillStyle = '#2a2420'; m.beginPath(); m.roundRect(px - 7, py - 1, 14, 15, [7, 7, 0, 0]); m.fill(); m.fillStyle = '#b0382a'; m.strokeStyle = '#5a1810'; m.beginPath(); m.moveTo(px - 20, py - 7); m.quadraticCurveTo(px, py - 24, px + 20, py - 7); m.lineTo(px + 16, py - 4); m.lineTo(px - 16, py - 4); m.closePath(); m.fill(); m.stroke(); m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(px, py + 8, 2.4, 0, 6.3); m.fill(); m.fillStyle = '#d04030'; m.fillRect(px - 12, py + 11, 3, 4); m.fillRect(px + 9, py + 11, 3, 4); }
    // the Five Elements Mountain: Buddha's hand turned to stone, five finger peaks
    { const base = 5.12 * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(MT_CX, base + 3, 6.9 * T, 12, 0, 0, 6.3); m.fill();
      const g = m.createLinearGradient(0, 0, 0, base); g.addColorStop(0, '#9aa69c'); g.addColorStop(.55, '#77857b'); g.addColorStop(1, '#55625a');
      const shape = () => { m.beginPath(); m.moveTo(73.7 * T, base); let first = true; for (const [tx, top, hw] of MT_PEAKS) { const px = tx * T; if (first) { m.quadraticCurveTo(px - hw - 8, base - 40, px - hw, top + 34); first = false; } else m.quadraticCurveTo(px - hw - 4, 150 - hw, px - hw, top + 34); m.bezierCurveTo(px - hw, top - 4, px + hw, top - 4, px + hw, top + 34); } m.quadraticCurveTo(87 * T - 6, base - 40, 87.3 * T, base); m.closePath(); };
      shape(); m.fillStyle = g; m.fill(); m.strokeStyle = '#333d37'; m.lineWidth = 2.4; m.stroke();
      m.save(); shape(); m.clip();
      for (const [tx, top, hw] of MT_PEAKS) { const px = tx * T; m.fillStyle = 'rgba(255,255,255,.13)'; m.beginPath(); m.ellipse(px - hw * .4, top + 60, hw * .3, 50, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(20,30,26,.22)'; m.beginPath(); m.ellipse(px + hw * .75, top + 80, hw * .34, 70, 0, 0, 6.3); m.fill();
        m.strokeStyle = 'rgba(40,50,44,.45)'; m.lineWidth = 1.3; for (let k = 0; k < 3; k++) { const yy = top + 34 + k * 30 + hash(tx | 0, k) * 8; m.beginPath(); m.moveTo(px - hw * .6, yy); m.quadraticCurveTo(px, yy + 5, px + hw * .6, yy); m.stroke(); } // the knuckles
        m.fillStyle = '#5f9a52'; m.beginPath(); m.ellipse(px, top + 6, hw * .95, 11, 0, 0, 6.3); m.fill(); m.fillStyle = '#7dbb62'; m.beginPath(); m.ellipse(px - 4, top + 3, hw * .6, 6, 0, 0, 6.3); m.fill();
        for (let k = 0; k < 5; k++) { const vx = px - hw + hash(tx | 0, k + 4) * hw * 2, vy = top + 10 + hash(k, tx | 0) * 20; m.strokeStyle = '#4c8a48'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(vx, vy); m.quadraticCurveTo(vx + 3, vy + 14, vx - 2, vy + 22 + hash(k, 9) * 16); m.stroke(); } }
      for (let k = 0; k < 60; k++) { const px = 74 * T + Math.random() * 13 * T, py = 90 + Math.random() * 70, r = 5 + Math.random() * 12; m.fillStyle = Math.random() < .5 ? 'rgba(86,140,78,.4)' : 'rgba(30,40,34,.16)'; m.beginPath(); m.ellipse(px, py, r, r * .5, 0, 0, 6.3); m.fill(); }
      m.restore();
      for (const [tx, top] of [[76.8, 96], [84.2, 92]]) { const px = tx * T; m.fillStyle = '#5a3c20'; m.fillRect(px - 1.5, top, 3, 10); m.fillStyle = '#3a7c4e'; m.beginPath(); m.moveTo(px - 8, top + 2); m.lineTo(px, top - 14); m.lineTo(px + 8, top + 2); m.fill(); } // pines clinging to the rock
      // what the jailers fed him: iron pellets and molten copper
      { const px = 78.7 * T, py = 5.55 * T; m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 8, py + 6, 22, 5, 0, 0, 6.3); m.fill(); m.fillStyle = '#7a6a54'; m.strokeStyle = '#3a3024'; m.lineWidth = 1.3; m.beginPath(); m.ellipse(px, py, 9, 4, 0, 0, 6.3); m.fill(); m.stroke(); m.beginPath(); m.moveTo(px - 9, py); m.quadraticCurveTo(px, py + 11, px + 9, py); m.fill(); m.stroke(); m.fillStyle = '#3c4046'; for (const [ox, oy] of [[-4, -1], [0, -2], [4, -1], [-1, 0], [2, 0]]) { m.beginPath(); m.arc(px + ox, py + oy, 2, 0, 6.3); m.fill(); } m.beginPath(); m.arc(px + 14, py + 7, 2, 0, 6.3); m.fill();
        m.fillStyle = '#b06a34'; m.strokeStyle = '#5a3014'; m.beginPath(); m.ellipse(px + 22, py - 1, 7, 6, 0, 0, 6.3); m.fill(); m.stroke(); m.beginPath(); m.moveTo(px + 28, py - 2); m.lineTo(px + 34, py - 6); m.stroke(); m.beginPath(); m.arc(px + 22, py - 7, 4, Math.PI, 0); m.stroke(); m.fillStyle = '#ff9a3a'; m.beginPath(); m.ellipse(px + 22, py - 5, 3.4, 1.2, 0, 0, 6.3); m.fill(); } }
  }

  // ---------- small helpers: speech, hazards, shouts ----------
  function mtSay(who, txt, big, hold) { if (big) city.mtBig = { txt, t: 0, life: typedTime(txt, true) + (hold || 1.3) }; else city.mtSay = { who, txt, t: 0, life: typedTime(txt) + (hold || 1.2) }; }
  function mtHurt(test, sx, sy, dmg, push) { const d = dragon; let hit = false;
    if (!d.dead && !(d.inv > 0) && !d.fly && test(d.x, d.y)) { hurtDragon({ x: sx, y: sy, dmg }); if (push) nudge(d, d.x - sx, d.y - sy || .01, push, .22); hit = true; }
    for (const m of minions) if (m.hp > 0 && test(m.x, m.y)) hurtMinion(m, { x: sx, y: sy, dmg });
    return hit; }
  function mtCirc(x, y, r, delay, dmg, fx) { city.mhz.push({ kind: 'circ', x, y, r, t: 0, delay, dmg, fx, ally: !!city.curAlly }); }
  function mtLine(x, y, a, len, w, delay, dmg, fx) { city.mhz.push({ kind: 'line', x, y, a, len, w, t: 0, delay, dmg, fx, ally: !!city.curAlly }); }
  function mtInLine(z, px, py) { const ux = Math.cos(z.a), uy = Math.sin(z.a), k = Math.max(0, Math.min(z.len, (px - z.x) * ux + (py - z.y) * uy)); return Math.hypot(px - z.x - ux * k, py - z.y - uy * k) < z.w / 2; }
  function mtRubble(x, y, n, sp) { for (let k = 0; k < n; k++) { const a = Math.random() * 6.3, v = (sp || 120) * (.4 + Math.random()); city.mdeb.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .5, z: 4, vz: 120 + Math.random() * 220, r: 2 + Math.random() * 4, rot: Math.random() * 6, t: 0 }); } }
  function mtHazards(dt) { const L = city.mhz;
    for (let i = L.length - 1; i >= 0; i--) { const z = L[i]; z.t += dt; if (z.t < z.delay) continue; L.splice(i, 1);
      if (z.dmg) { if (z.ally) allyHazard(z); else if (z.kind === 'circ') mtHurt((px, py) => Math.hypot(px - z.x, (py - z.y) / .6) < z.r, z.x, z.y, z.dmg, z.r > 60 ? 300 : 160); else mtHurt((px, py) => mtInLine(z, px, py), z.x, z.y, z.dmg, 220); }
      if (z.fx === 'pillar') { city.mfx.push({ kind: 'pillar', x: z.x, y: z.y, t: 0, max: .8, r: z.r }); mtRubble(z.x, z.y, 5, 90); shake = Math.max(shake, .18); sfx('hit'); }
      else if (z.fx === 'staff') { city.mfx.push({ kind: 'staff', x: z.x, y: z.y, t: 0, max: .45 }); vfx.push({ kind: 'ripple', x: z.x, y: z.y, t: 0, max: .6, r: z.r * 1.5, col: '255,210,90' }); mtRubble(z.x, z.y, 6, 130); shake = Math.max(shake, .3); sfx('brazier'); }
      else if (z.fx === 'stomp') { for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: z.x, y: z.y, t: -k * .1, max: .8, r: z.r * 1.9, col: '255,220,120' }); mtRubble(z.x, z.y, 16, 220); shake = Math.max(shake, .75); sfx('brazier'); for (let k = 0; k < 10; k++) smoke.push({ x: z.x + (Math.random() - .5) * z.r * 2, y: z.y + (Math.random() - .5) * z.r, vx: (Math.random() - .5) * 80, vy: -20, life: 0, max: .7, size: 10 }); }
      else if (z.fx === 'slam') { for (let k = 0; k < 8; k++) { const q = (k + .5) / 8 * z.len; mtRubble(z.x + Math.cos(z.a) * q, z.y + Math.sin(z.a) * q, 3, 150); } city.mfx.push({ kind: 'slam', x: z.x, y: z.y, a: z.a, len: z.len, w: z.w, t: 0, max: .4 }); shake = Math.max(shake, .7); sfx('brazier'); }
      else if (z.fx === 'palmhit' || z.fx === 'seal' || z.fx === 'wheel' || z.fx === 'wheel2') bavFx(z);
      else if (z.fx === 'thrust') { city.mfx.push({ kind: 'slam', x: z.x, y: z.y, a: z.a, len: z.len, w: z.w * .6, t: 0, max: .25 }); shake = Math.max(shake, .25); sfx('hit'); } }
    for (let i = city.mfx.length - 1; i >= 0; i--) { const f = city.mfx[i]; f.t += dt; if (f.t > f.max) city.mfx.splice(i, 1); }
    for (let i = city.mdeb.length - 1; i >= 0; i--) { const p = city.mdeb[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vz -= 700 * dt; p.rot += dt * 8; if (p.z < 0) { p.z = 0; p.vz *= -.3; p.vx *= .5; p.vy *= .5; } if (p.t > 1.6) city.mdeb.splice(i, 1); } }
  function mtBar(h, top, w) { if (h.state === 'dead' || h.hp >= h.maxHp) return; w = w || 22; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, h.y + top - 1, w + 2, 5); ctx.fillStyle = '#e04a3a'; ctx.fillRect(h.x - w / 2, h.y + top, w * Math.max(0, h.hp / h.maxHp), 3); }
  function mtClamp(h) { const T = TILE; h.x = Math.max(66.5 * T, Math.min(93.5 * T, h.x)); h.y = Math.max(5.9 * T, Math.min(12.4 * T, h.y)); }

  // ---------- the level: trail, cutscenes, ending ----------
  function updateMount(dt) {
    const d = dragon, T = TILE;
    if (!city.mhz) { city.mhz = []; city.mfx = []; city.mdeb = []; city.crackK = 0; city.sealK = 0; city.sealWho = { x: MT_CX, y: MT_HY + 14, top: 40 }; }
    if (city.mtSay) { city.mtSay.t += dt; if (city.mtSay.t > city.mtSay.life) city.mtSay = null; }
    if (city.mtBig) { city.mtBig.t += dt; if (city.mtBig.t > city.mtBig.life) city.mtBig = null; }
    mtHazards(dt);
    { const tu = heroes.find(h => h.type === 'tudi' && h.state === 'dead'); if (tu && !city.tudiSaid) { city.tudiSaid = true; mtSay({ x: tu.x, y: tu.y, top: 44 }, '¡Yo solo le daba de comer bolitas de hierro...!'); } }
    if (!city.castle && d.x > 66.5 * T) { city.castle = true; for (let y = 6; y <= 9; y++) for (let x = 62; x <= 64; x++) grid[y][x] = 1;
      for (const h of heroes) if (h.state !== 'dead') { h.state = 'dead'; h.deadT = 1; h.hp = 0; burst(h.x, h.y - 8, 10, [255, 240, 200]); } city.mhz.length = 0; arrows.length = 0;
      mtRubble(63.5 * T, 8 * T, 18, 160); shake = .5; sfx('brazier');
      city.monk = { x: MT_CX + 10, y: 44, face: -1, z: 0, rot: 0, sc: 1, pray: true }; city.sealOn = true;
      cine = { t: 0, x: MT_CX, y: 2.9 * T, len: 28.4, mtIn: true }; }
    const c = cine;
    if (c && c.mtIn) mtIntro(c, dt);
    if (c && c.wkEnd) mtEnding(c, dt);
    if (c && c.bsReal) bsReal(c, dt);
    if (c && c.bavEnd) bavEnd(c, dt);
    bsUpdate(dt); bavUpdateRing(dt);
    if (city.goldK > 0 && !city.palm && !(c && (c.wkEnd || c.bsReal || c.bavEnd))) city.goldK = Math.max(0, city.goldK - dt * .3);
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
  }
  function mtIntro(c, dt) {
    const d = dragon, T = TILE, mk = city.monk, t = c.t, h = city.wk, once = (k, at) => t > at && !c[k] && (c[k] = true);
    d.vx = d.vy = 0; d.firing = false; d.x += (76.6 * T - d.x) * Math.min(1, dt * 2.5); d.y += (9 * T - d.y) * Math.min(1, dt * 2.5); d.face = 1;
    city.camUp = t < 4.4 ? ease(Math.min(1, t / .8)) * 105 : Math.max(0, 105 * (1 - (t - 4.4) / .9));
    if (h) h.t += dt;
    if (once('a1', 1)) mtSay(mk, 'Om mani padme hum...');
    if (t > 1 && t < 3.6) { city.sealK = (t - 1) / 2.6; if (Math.random() < .5) sparks.push({ x: MT_CX + (Math.random() - .5) * 30, y: 30 + Math.random() * 20, vx: 0, vy: -40, life: 0, max: .6, col: [255, 220, 120] }); }
    if (once('a2', 3.6)) { city.sealOn = false; city.sealFly = { x: MT_CX, y: 32, t: 0 }; burst(MT_CX, 30, 26, [255, 220, 120]); shake = .3; sfx('brazier'); mk.pray = false; }
    if (city.sealFly) { const s = city.sealFly; s.t += dt; s.x += 26 * dt; s.y -= 38 * dt; if (s.t > .5 && Math.random() < .6) sparks.push({ x: s.x, y: s.y, vx: (Math.random() - .5) * 40, vy: -30, life: 0, max: .5, col: [255, 140, 50] }); if (s.t > 1.5) city.sealFly = null; }
    if (t > 4.6 && t < 5.5) { const k = ease((t - 4.6) / .9); mk.x = MT_CX + 10 + (83.9 * T - MT_CX - 10) * k; mk.y = 44 + (6.3 * T - 44) * k; mk.z = Math.sin(k * Math.PI) * 46; mk.face = -1; }
    if (t > 4.6) c.y += (5.6 * T - c.y) * Math.min(1, dt * 1.6);
    if (once('a3', 5.3)) mtSay(city.sealWho, '¡Aléjate, monje! ¡Más lejos!');
    if (t > 6.2 && t < 8.1) { mk.face = 1; mk.walk = true; mk.x = Math.min(86.4 * T, mk.x + 46 * dt); } else if (t >= 8.1 && t < 10.4) { mk.walk = false; mk.face = -1; }
    if (t > 6.6 && t < 8.3) { city.crackK = (t - 6.6) / 1.7; shake = Math.max(shake, .12 + city.crackK * .3); if (Math.random() < .4) mtRubble(MT_CX + (Math.random() - .5) * 200, 5 * T, 1, 80); if (Math.random() < .2) sfx('hit'); }
    if (once('a4', 8.3)) { city.freed = true; shake = 1.1; sfx('brazier'); mtRubble(MT_CX, 5.1 * T, 46, 330); burst(MT_CX, 5 * T, 50, [255, 230, 140]); for (let k = 0; k < 4; k++) vfx.push({ kind: 'ripple', x: MT_CX, y: 5.4 * T, t: -k * .12, max: 1, r: 200, col: '255,220,120' }); vfx.push({ kind: 'flash', x: MT_CX, y: 5 * T, t: 0, max: .6, r: 200, col: '255,240,190' });
      for (let k = 0; k < 14; k++) smoke.push({ x: MT_CX + (Math.random() - .5) * 90, y: 5.1 * T + Math.random() * 20, vx: (Math.random() - .5) * 120, vy: -30 - Math.random() * 40, life: 0, max: 1, size: 14 });
      spawnHero('wukong', MT_CX, 6.9 * T); const w = heroes[heroes.length - 1]; w.lock = true; w.bare = true; w.noStaff = true; w.face = 1; w.flyH = 50; city.wk = w; }
    if (h && t > 8.3 && t < 9.1) { const k = (t - 8.3) / .8; h.flyH = (1 - k) * 50 + Math.sin(k * Math.PI) * 90; } else if (h && t >= 9.1 && !c.land) { c.land = true; h.flyH = 0; shake = .5; mtRubble(h.x, h.y, 10, 140); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .6, r: 90, col: '255,220,120' }); }
    if (once('a5', 9.3)) mtSay(null, '¡¡LIBRE!!', true);
    if (t > 10.4 && t < 11.3) { mk.walk = true; mk.face = -1; mk.x = Math.max(MT_CX + 54, mk.x - 110 * dt); mk.y += (6.9 * T - mk.y) * Math.min(1, dt * 4); } else if (t >= 11.3 && t < 13.4) { mk.walk = false; mk.bow = Math.min(1, (t - 11.3) / .4) * (t > 12.9 ? Math.max(0, 1 - (t - 12.9) / .3) : 1); }
    if (once('a6', 11.2)) mtSay(mk, 'Amitabha. Soy Tang Sanzang, y vengo a...');
    if (h && t > 13.25 && t < 13.9) h.punch = true; else if (h) h.punch = false;
    if (once('a7', 13.4)) { mk.fly = true; mk.bow = 0; city.mtSay = null; shake = .7; sfx('hit'); burst(mk.x - 6, mk.y - 22, 22, [255, 240, 200]); vfx.push({ kind: 'flash', x: mk.x - 6, y: mk.y - 22, t: 0, max: .3, r: 50, col: '255,255,255' }); floatTxt(mk.x, mk.y - 50, '¡PAM!'); }
    if (mk.fly && !mk.gone) { mk.x += 560 * dt; mk.z += 430 * dt; mk.rot += dt * 16; mk.sc = Math.max(.25, mk.sc - dt * .7); if (t > 14.4) { mk.gone = true; city.twk = { t: 0 }; sfx('pick'); } }
    if (city.twk) { city.twk.t += dt; if (city.twk.t > .9) city.twk = null; }
    if (once('a8', 14.9)) mtSay(h, 'Al fin... después de 500 años podré vengarme de Buda...');
    if (once('a9', 21.6)) { h.face = -1; mtSay(h, '¿Hm?', false, .5); }
    if (once('a10', 22.7)) mtSay(h, '...Tú. ¡Otro de mis carceleros!');
    if (once('a11', 26.1)) { h.noStaff = false; h.bare = false; burst(h.x, h.y - 40, 40, [255, 220, 100]); vfx.push({ kind: 'flash', x: h.x, y: h.y - 30, t: 0, max: .5, r: 90, col: '255,230,140' }); for (let k = 0; k < 3; k++) vfx.push({ kind: 'ripple', x: h.x, y: h.y + 4, t: -k * .12, max: .9, r: 130, col: '255,210,90' }); shake = .6; sfx('brazier'); }
    if (once('a12', 26.4)) mtSay(null, '¡¡NO VOLVERÉ BAJO ESA MONTAÑA!!', true);
    if (t > 26.1 && h) h.sa = -.4 + Math.sin(t * 30) * .05;
    if (once('a13', 28.25)) { h.lock = false; h.sa = undefined; h.ws = 'rest'; h.wt = 0; h.restT = .5; }
  }
  function wkFall(h) { h.dying = true; h.hp = 1; h.lock = true; h.ws = 'kneel'; h.giantK = 0; h.flyH = 0; h.untouchable = false; h.sa = undefined; h.ext = null; h.dashPose = false; city.wkGiant = false; city.mhz.length = 0; mtClamp(h);
    for (const o of heroes) if (o.type === 'wkClone' && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; burst(o.x, o.y - 14, 12, [255, 220, 120]); }
    h.face = dragon.x < h.x ? -1 : 1; shake = .6; cine = { t: 0, x: h.x, y: h.y - 20, len: 14.2, wkEnd: true }; }
  function mtEnding(c, dt) {
    const h = city.wk, t = c.t, once = (k, at) => t > at && !c[k] && (c[k] = true); h.t += dt; dragon.firing = false;
    if (once('a1', .8)) mtSay(h, 'Tú... no pegas como un carcelero.');
    if (once('a2', 4.8)) mtSay(h, '¿Quién eres, lagartija?');
    if (t > 7.2) { city.goldK = Math.min(1, (t - 7.2) / 1.6); shake = Math.max(shake, .08); }
    if (once('a3', 8.2)) { mtSay(null, 'SUN WUKONG...', true, 1.4); sfx('brazier'); shake = .5; h.face = 1; }
    if (once('a4', 10.7)) mtSay(h, '...Esa voz.');
    if (t > 11.8) city.palmAt = { x: h.x, y: h.y + 20 }, city.palmK = Math.min(1, (t - 11.8) / 3.4);
    if (once('a5', 12.6)) { h.boss = false; h.watcher = true; bsPalmStart(); } // the hand really falls: this is where the player takes over (17d_avatar.js)
  }

  // ---------- the jailers ----------
  function updateJiediS(h, dt, tg, dx, dy, dist) { // a silver-headed guardian: keeps its distance and flings iron pellets, the monkey's old "food"
    if (!tg) return false; h.cdTk = (h.cdTk === undefined ? 1.5 : h.cdTk) - dt;
    if (h.state === 'tkWind') { h.vx *= .8; h.vy *= .8; h.face = dx < 0 ? -1 : 1;
      if (h.st > .6) { const a0 = Math.atan2(dy, dx); for (const o of [-.22, 0, .22]) arrows.push({ x: h.x, y: h.y - 12, vx: Math.cos(a0 + o) * 190, vy: Math.sin(a0 + o) * 190, life: 0, dmg: h.dmg * .6, rock: true }); h.state = 'recover'; h.st = 0; h.cdTk = 3.2; sfx('hit'); }
      moveBody(h, dt, h.r); return true; }
    if (h.state === 'recover') { if (h.st > .4) { h.state = 'walk'; h.st = 0; } moveBody(h, dt, h.r); return true; }
    if (h.cdTk <= 0 && dist < 260) { h.state = 'tkWind'; h.st = 0; return true; }
    let tvx, tvy; const ux = dx / dist, uy = dy / dist;
    if (dist < 110) { tvx = -ux * h.speed; tvy = -uy * h.speed; } else if (dist > 190) { tvx = ux * h.speed; tvy = uy * h.speed; } else { const s = (h.t % 6 < 3 ? 1 : -1); tvx = -uy * h.speed * .6 * s; tvy = ux * h.speed * .6 * s; }
    h.vx += (tvx - h.vx) * Math.min(1, dt * 5); h.vy += (tvy - h.vy) * Math.min(1, dt * 5); h.face = dx < 0 ? -1 : 1; moveBody(h, dt, h.r); return true;
  }
  function drawJiedi(h) { // a Guardian of the Five Directions: heavenly armour, a golden (or silver) head, floating sash, standing on a wisp of cloud
    const sil = h.type === 'jiediS', dead = h.state === 'dead', t = h.t || 0, fl = h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0, C = c => fl ? '#fff' : c;
    const moving = Math.hypot(h.vx, h.vy) > 8, bobY = Math.sin(t * 3) * 1.4, head = sil ? '#dfe6ee' : '#ffd34a', headD = sil ? '#7a8694' : '#9a7010', arm = sil ? '#4a78b8' : '#c8402a', armD = sil ? '#22406a' : '#6a1a10';
    const atk = h.state === 'windup' ? -.9 : h.state === 'swing' ? 1.1 : h.state === 'tkWind' ? -1.2 * Math.min(1, h.st / .5) : 0;
    ctx.save(); ctx.translate(h.x, h.y); if (dead) ctx.globalAlpha = Math.max(0, 1 - (h.deadT || 0) / 1.4);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(0, 13, 10, 3, 0, 0, 6.3); ctx.fill();
    ctx.scale(h.face || 1, 1); ctx.translate(0, bobY - 3); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(255,255,255,.85)'; for (const [x, y, r] of [[-8, 12, 4.5], [-1, 13, 5.5], [7, 12, 4.5], [12, 13.5, 3]]) { ctx.beginPath(); ctx.arc(x + Math.sin(t * 2 + x) * .6, y, r, 0, 6.3); ctx.fill(); }
    ctx.strokeStyle = C(sil ? '#9ad0ff' : '#ffb0a0'); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-5, -8); ctx.bezierCurveTo(-16, -16 + Math.sin(t * 4) * 2, -18, -2, -13 + Math.sin(t * 3) * 2, 6); ctx.stroke(); // the heavenly sash
    ctx.fillStyle = C('#3a3340'); ctx.fillRect(-5, 4, 4, 7); ctx.fillRect(1, 4, 4, 7);
    ctx.fillStyle = C(arm); ctx.strokeStyle = armD; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(-7, -9, 14, 14, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = C(head); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(-4 + k * 4, 0, 2, 0, 6.3); ctx.fill(); } ctx.fillRect(-7, 2.5, 14, 2); ctx.beginPath(); ctx.arc(-7, -8, 3.4, 0, 6.3); ctx.arc(7, -8, 3.4, 0, 6.3); ctx.fill();
    ctx.fillStyle = C(head); ctx.strokeStyle = headD; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(0, -15, 6.6, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-2.4, -17.5, 2.2, 1.3, -.5, 0, 6.3); ctx.fill();
    ctx.fillStyle = C(arm); ctx.strokeStyle = armD; ctx.beginPath(); ctx.moveTo(-5, -20); ctx.lineTo(0, -27); ctx.lineTo(5, -20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#e03030'); ctx.beginPath(); ctx.arc(0, -28, 1.8, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#3a2408'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(.5, -17.6); ctx.lineTo(5, -16); ctx.stroke(); ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(3.2, -14.6, 1, 0, 6.3); ctx.fill(); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(2, -11.4); ctx.lineTo(5, -11.8); ctx.stroke();
    ctx.save(); ctx.translate(7, -3); ctx.rotate(atk);
    if (sil) { ctx.fillStyle = C('#3c4046'); ctx.strokeStyle = '#15171a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(3, -3, 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(2, -4.2, 1, 0, 6.3); ctx.fill(); }
    else { ctx.strokeStyle = C('#6a4424'); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(1, 12); ctx.lineTo(1, -22); ctx.stroke(); ctx.fillStyle = C('#e8eef4'); ctx.strokeStyle = '#59636e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(1, -32); ctx.quadraticCurveTo(8, -27, 5, -20); ctx.lineTo(1, -22); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#e03030'); ctx.beginPath(); ctx.arc(-1, -20, 2, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = C(head); ctx.strokeStyle = headD; ctx.beginPath(); ctx.arc(1, 0, 2.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore();
    ctx.restore(); mtBar(h, -38);
  }

  // ---------- Tudi, the Earth God: a grumpy little old jailer ----------
  function updateTudi(h, dt) {
    const d = dragon, dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, A = h.dmg, go = (s, rest) => { h.ws = s; h.wt = 0; if (rest) h.restT = rest; };
    h.wt = (h.wt || 0) + dt; h.cdPil = (h.cdPil === undefined ? 2.5 : h.cdPil) - dt; h.cdSink = (h.cdSink === undefined ? 6 : h.cdSink) - dt; h.untouchable = false;
    if (!h.ws) h.ws = 'sleep';
    if (h.ws !== 'under') h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'sleep') { h.vx = h.vy = 0; if (dist < 230 || h.hp < h.maxHp) { go('rest', 1.4); mtSay(h, '¡Alto ahí! Nadie se acerca al mono. ¡Órdenes de Buda!'); } return; }
    if (h.ws === 'rest') {
      if (dist > 40) { h.vx += (ux * h.speed - h.vx) * Math.min(1, dt * 5); h.vy += (uy * h.speed - h.vy) * Math.min(1, dt * 5); } else { h.vx *= .8; h.vy *= .8; } moveBody(h, dt, h.r);
      if (h.wt > (h.restT || .8)) {
        if (h.hp < h.maxHp * .45 && !h.ate) { h.ate = true; go('eat'); mtSay(h, 'Un momentito... mi bollo al vapor.'); }
        else if (h.cdSink <= 0) { go('sink'); h.cdSink = 9; }
        else if (h.cdPil <= 0 && dist < 280) { go('pillars'); h.cdPil = 5; mtSay(h, '¡Tierra, obedece!', false, .5); for (let k = 0; k < 4; k++) mtCirc(h.x + ux * (50 + 46 * k), h.y + uy * (50 + 46 * k), 22, .7 + .18 * k, A, 'pillar'); }
        else if (dist < 46) { go('bonk'); mtCirc(h.x + ux * 24, h.y + uy * 24, 28, .5, A, 'bonk'); } }
      return; }
    h.vx = h.vy = 0;
    if (h.ws === 'bonk') { if (h.wt > .5 && !h.hitF) { h.hitF = true; sfx('hit'); burst(h.x + ux * 24, h.y + uy * 24, 8, [200, 170, 120]); } if (h.wt > .85) { h.hitF = false; go('rest', .7); } }
    else if (h.ws === 'pillars') { if (h.wt > 1.3) go('rest', .9); }
    else if (h.ws === 'eat') { if (h.wt > .9 && !h.healed) { h.healed = true; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .1); floatTxt(h.x, h.y - 40, '+❤'); burst(h.x, h.y - 20, 12, [120, 255, 140]); } if (h.wt > 1.5) go('rest', .5); }
    else if (h.ws === 'sink') { h.sinkK = Math.min(1, h.wt / .5); h.untouchable = h.sinkK > .5; if (Math.random() < .5) smoke.push({ x: h.x + (Math.random() - .5) * 20, y: h.y + 8, vx: (Math.random() - .5) * 40, vy: -20, life: 0, max: .5, size: 7 }); if (h.wt > .5) go('under'); }
    else if (h.ws === 'under') { h.untouchable = true; h.sinkK = 1; h.vx = ux * 150; h.vy = uy * 150; if (dist > 12) moveBody(h, dt, h.r); h.vx = h.vy = 0; if (Math.random() < .6) smoke.push({ x: h.x + (Math.random() - .5) * 16, y: h.y + 6, vx: (Math.random() - .5) * 30, vy: -24, life: 0, max: .5, size: 6 }); if (h.wt > 1.3) { go('emerge'); mtCirc(h.x, h.y, 40, .6, A * 1.2, 'pillar'); } }
    else if (h.ws === 'emerge') { h.untouchable = h.wt < .6; h.sinkK = h.wt < .6 ? 1 : Math.max(0, 1 - (h.wt - .6) / .25); if (h.wt > .85) { h.sinkK = 0; go('dizzy'); mtSay(h, '¡Ay, mi espalda...!', false, .6); } }
    else if (h.ws === 'dizzy') { if (h.wt > 1.8) go('rest', .6); }
  }
  function drawTudi(h) {
    const dead = h.state === 'dead', t = h.t || 0, fl = h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0, C = c => fl ? '#fff' : c, sk = h.sinkK || 0, ws = h.ws, moving = Math.hypot(h.vx, h.vy) > 8;
    const sa = ws === 'bonk' ? (h.wt < .5 ? -1.5 * Math.min(1, h.wt / .3) : 1.3) : ws === 'pillars' ? -.5 + Math.sin(h.wt * 14) * .25 : ws === 'dizzy' ? .9 : .15, S = 1.3;
    ctx.save(); ctx.translate(h.x, h.y); if (dead) ctx.globalAlpha = Math.max(0, 1 - (h.deadT || 0) / 1.4);
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 13, 12, 3.6, 0, 0, 6.3); ctx.fill();
    if (sk > 0) { ctx.fillStyle = '#5a4630'; ctx.beginPath(); ctx.ellipse(0, 12, 15, 5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#8a6c48'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(Math.cos(k * 1.05 + t) * 14, 12 + Math.sin(k * 1.05 + t) * 4.5, 3, 0, 6.3); ctx.fill(); } }
    if (sk < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-40, -70, 80, 83); ctx.clip(); ctx.translate(0, sk * 52); ctx.scale((h.face || 1) * S, S); ctx.translate(0, (moving ? Math.abs(Math.sin(t * 8)) * 1.2 : 0) + (ws === 'dizzy' ? 2 : 0)); if (ws === 'dizzy') ctx.rotate(Math.sin(t * 5) * .12); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.fillStyle = C('#3a2a1c'); ctx.fillRect(-5, 6, 4, 4); ctx.fillRect(1, 6, 4, 4);
      ctx.fillStyle = C('#c89a3a'); ctx.strokeStyle = '#6a4a12'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-10, 2, -8, 8); ctx.lineTo(8, 8); ctx.quadraticCurveTo(10, 2, 6, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C('#8a2a1e'); ctx.fillRect(-7.5, -1, 15, 2.4); ctx.fillStyle = C('#ffd34a'); ctx.fillRect(-1.5, -1.4, 3, 3.2);
      ctx.fillStyle = C('#f0cfa6'); ctx.strokeStyle = '#9a7248'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, -13, 6.4, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C('#2a2a34'); ctx.strokeStyle = '#0e0e14'; ctx.beginPath(); ctx.roundRect(-5.5, -22, 11, 5.5, 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-3, -25.5, 6, 4.5, 1.5); ctx.fill(); ctx.stroke(); ctx.fillRect(-11, -20, 5, 1.8); ctx.fillRect(6, -20, 5, 1.8); ctx.fillStyle = C('#ffd34a'); ctx.fillRect(-1, -21, 2, 2.6); // the official's cap, with its little wings
      ctx.fillStyle = C('#fff'); ctx.strokeStyle = '#b8b8c0'; ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(-3.5, -10.5); ctx.quadraticCurveTo(-4.5, 2, 1.5, 7 + Math.sin(t * 3) * .8); ctx.quadraticCurveTo(7, 1, 6, -10.5); ctx.quadraticCurveTo(1.5, -8.4, -3.5, -10.5); ctx.fill(); ctx.stroke(); // a beard down to his belt
      ctx.strokeStyle = C('#fff'); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(.5, -16.4); ctx.quadraticCurveTo(-3, -17.4, -6.5, -13.5); ctx.moveTo(2.6, -16.4); ctx.quadraticCurveTo(6, -17.6, 8.6, -13); ctx.stroke();
      if (ws === 'dizzy') { ctx.strokeStyle = '#3a2408'; ctx.lineWidth = 1; for (const x of [1, 4.6]) { ctx.beginPath(); ctx.moveTo(x - 1, -15); ctx.lineTo(x + 1, -13); ctx.moveTo(x + 1, -15); ctx.lineTo(x - 1, -13); ctx.stroke(); } } else { ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(1.4, -14, .9, 0, 6.3); ctx.arc(4.8, -14, .9, 0, 6.3); ctx.fill(); }
      ctx.fillStyle = C('#e8a890'); ctx.beginPath(); ctx.arc(3.2, -12, 1.5, 0, 6.3); ctx.fill();
      if (ws === 'eat') { ctx.fillStyle = '#fff8ea'; ctx.strokeStyle = '#c8b898'; ctx.beginPath(); ctx.arc(7, -9, 3.4, 0, 6.3); ctx.fill(); ctx.stroke(); }
      ctx.save(); ctx.translate(8, -2); ctx.rotate(sa); ctx.strokeStyle = C('#7a5228'); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(0, -19); ctx.quadraticCurveTo(0, -25, 5, -23); ctx.stroke(); ctx.fillStyle = C('#d8a040'); ctx.strokeStyle = '#7a5210'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(5, -17.5, 2.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(5, -21, 1.7, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = C('#f0cfa6'); ctx.strokeStyle = '#9a7248'; ctx.beginPath(); ctx.arc(0, 0, 2.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.restore();
      if (ws === 'dizzy') for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.1; ctx.fillStyle = '#ffe26a'; ctx.font = '10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('✦', Math.cos(a) * 12, -42 + Math.sin(a) * 4); } }
    ctx.restore(); if (ws !== 'sleep' && sk < .5) mtBar(h, -52, 36);
  }

  // ---------- Sun Wukong ----------
  function wkRest(h, t) { h.ws = 'rest'; h.wt = 0; h.restT = t; h.sa = undefined; h.ext = null; h.dashPose = false; h.swing = null; h.untouchable = false; h.hidden = false; }
  function wkAng(h, a) { h.face = Math.cos(a) < 0 ? -1 : 1; return Math.atan2(h.face * Math.cos(a), -Math.sin(a)); } // the staff's local angle to point at world angle a
  function updateWukong(h, dt) { city.curAlly = !!h.ally; updateWukongBody(h, dt); city.curAlly = false; } // as an ally (against Buda) he uses the very same skills, aimed at Buda
  function updateWukongBody(h, dt) {
    if (h.ally && (!city.av || city.av.state === 'dead' || city.av.dying)) return;
    const ally = !!h.ally, d = ally ? city.av : dragon, T = TILE, A = ally ? city.av.maxHp * .003 : h.dmg; h.vx = h.vy = 0; h.walk = false;
    if (h.lock || h.dying) return;
    for (const k of ['cdThrust', 'cdCloud', 'cdSky', 'cdClone', 'cdWhirl']) h[k] -= dt;
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, hpK = ally ? city.av.hp / city.av.maxHp : h.hp / h.maxHp, go = s => { h.ws = s; h.wt = 0; h.n = 0; h.f = false; };
    h.wt += dt; const ws = h.ws, sc = 1.45;
    if (ws === 'rest') { h.face = dx < 0 ? -1 : 1;
      if (dist > 44) { h.walk = true; h.vx = ux * h.speed; h.vy = uy * h.speed; moveBody(h, dt, h.r); h.vx = h.vy = 0; }
      if (h.wt > h.restT) {
        if (!h.didGiant && hpK < .35) { go('grow'); h.untouchable = true; city.mhz.length = 0; mtSay(null, '¡¡CUERPO DEL CIELO Y LA TIERRA!!', true, 1.2); sfx('brazier'); for (const o of heroes) if (o.type === 'wkClone' && o.state !== 'dead') { o.state = 'dead'; o.deadT = 9; burst(o.x, o.y - 14, 12, [255, 220, 120]); } }
        else if (hpK < .75 && h.cdClone <= 0) { go('clones'); h.cdClone = 16; mtSay(h, '¡Un pelo, mil monos!', false, .6); }
        else if (h.cdSky <= 0) { go('sky'); h.cdSky = 12; mtSay(h, '¡Desde el cielo!', false, .5); }
        else if (h.cdCloud <= 0) { go('cloud'); h.cdCloud = 9; }
        else if (hpK < .6 && h.cdWhirl <= 0 && dist < 100) { go('whirl'); h.cdWhirl = 8; }
        else if (h.cdThrust <= 0 && dist > 70) { go('thrust'); h.cdThrust = 5; h.a = Math.atan2(dy, dx); mtLine(h.x, h.y - 10, h.a, 330, 24, .7, A * 1.5, 'thrust'); mtSay(h, '¡Crece, bastón!', false, .4); }
        else if (dist < 56) go('combo'); }
    } else if (ws === 'combo') { const k = h.wt; h.swing = { t: Math.min(.4, k * .8) };
      if (k < .16) { h.vx = ux * 130; h.vy = uy * 130; moveBody(h, dt, h.r); h.vx = h.vy = 0; h.face = dx < 0 ? -1 : 1; }
      if (k > .2 && !h.f) { h.f = true; const cx = h.x + h.face * 26, cy = h.y, last = h.n === 2; sfx('claw'); wkStr(ally, (px, py) => Math.hypot(px - cx, py - cy) < 44, h.x, h.y, A * (last ? 1.3 : 1), last ? 260 : 90); if (last) { vfx.push({ kind: 'ripple', x: cx, y: cy, t: 0, max: .45, r: 70, col: '255,210,90' }); shake = Math.max(shake, .3); } }
      if (k > .5) { h.n++; h.wt = 0; h.f = false; if (h.n > 2) wkRest(h, .7); }
    } else if (ws === 'thrust') { const k = h.wt, la = wkAng(h, h.a);
      h.ext = { a: la, extra: k < .7 ? -6 + Math.sin(k * 40) * 1.5 : k < .78 ? (k - .7) / .08 * (330 / sc - 26) : k < 1 ? 330 / sc - 26 : Math.max(0, (1 - (k - 1) / .15)) * (330 / sc - 26) };
      if (k > 1.15) wkRest(h, .6);
    } else if (ws === 'cloud') { h.dashPose = true; h.flyH = 10;
      if (!h.f) { h.f = true; h.a = Math.atan2(dy, dx); h.face = dx < 0 ? -1 : 1; h.dd = 0; mtLine(h.x, h.y, h.a, 420, 30, .55, 0); }
      if (h.wt > .55) { const st = 900 * dt, x0 = h.x, y0 = h.y; h.x += Math.cos(h.a) * st; h.y += Math.sin(h.a) * st; mtClamp(h); h.dd += st; if (h.x === x0 && h.y === y0) h.dd = 999;
        smoke.push({ x: h.x, y: h.y + 6, vx: 0, vy: -10, life: 0, max: .45, size: 9 }); sparks.push({ x: h.x, y: h.y - 4, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, life: 0, max: .4, col: [255, 220, 100] });
        wkStr(ally, (px, py) => Math.hypot(px - h.x, py - h.y) < 28, x0, y0, A * 1.2, 240);
        if (h.dd >= 420) { h.n++; h.wt = 0; h.f = false; if (h.n > 2) { h.flyH = 0; wkRest(h, .8); } } }
    } else if (ws === 'sky') { const k = h.wt;
      if (k < .5) { h.flyH = ease(k / .5) * 520; h.untouchable = k > .15; if (k > .4) h.hidden = true; }
      else if (k < 3.3) { h.hidden = true; h.untouchable = true; const n = Math.floor((k - .5) / .55); if (n >= h.n && h.n < 5) { h.n++; mtCirc(d.x + (Math.random() - .5) * 16, d.y + (Math.random() - .5) * 10, 46, .75, A * 1.4, 'staff'); } }
      else { if (!h.f) { h.f = true; h.x = d.x; h.y = d.y; mtClamp(h); mtCirc(h.x, h.y, 80, 1, A * 1.4, 'stomp'); } const q = k - 3.3; h.hidden = q < .7; h.flyH = q < .7 ? 520 : Math.max(0, 1 - (q - .7) / .3) * 520; h.swing = { t: .3 }; if (q >= 1) { h.flyH = 0; wkRest(h, 1); } }
    } else if (ws === 'clones') { h.sa = -1.2;
      if (h.wt > .5 && !h.f) { h.f = true; const a0 = Math.random() * 6.3; for (let k = 0; k < 3; k++) { const cx = Math.max(67 * T, Math.min(93 * T, h.x + Math.cos(a0 + k * 2.09) * 70)), cy = Math.max(6 * T, Math.min(12.2 * T, h.y + Math.sin(a0 + k * 2.09) * 50)); spawnHero('wkClone', cx, cy); const c = heroes[heroes.length - 1]; c.maxHp = c.hp = h.maxHp * .04; c.dmg = A * .5; c.life = 9; c.ally = ally; burst(cx, cy - 14, 14, [255, 220, 120]); smoke.push({ x: cx, y: cy - 10, vx: 0, vy: -20, life: 0, max: .6, size: 14 }); } sfx('summon'); }
      if (h.wt > .9) wkRest(h, .5);
    } else if (ws === 'whirl') { h.sa = h.wt * 22; h.vx = ux * 80; h.vy = uy * 80; if (dist > 20) moveBody(h, dt, h.r); h.vx = h.vy = 0;
      if (h.wt > (h.n + 1) * .4) { h.n++; sfx('claw'); vfx.push({ kind: 'ripple', x: h.x, y: h.y, t: 0, max: .35, r: 62, col: '255,210,90' }); wkStr(ally, (px, py) => Math.hypot(px - h.x, py - h.y) < 56, h.x, h.y, A * .7, 200); }
      if (h.wt > 1.6) wkRest(h, .8);
    } else if (ws === 'grow') { h.giantK = ease(Math.min(1, h.wt / 1.6)); h.untouchable = true; city.wkGiant = true; shake = Math.max(shake, .2); h.sa = -.5;
      if (Math.random() < .5) sparks.push({ x: h.x + (Math.random() - .5) * 80, y: h.y - Math.random() * 120, vx: 0, vy: -60, life: 0, max: .6, col: [255, 220, 100] });
      if (h.wt > 1.6) { go('giant'); h.gt = 10; h.gn = 0; h.untouchable = false; h.sa = undefined; }
    } else if (ws === 'giant') { h.gt -= dt; h.giantK = 1; const k = h.wt;
      if (!h.f) { if (h.gt <= 0) { go('shrink'); return; } h.f = true; h.gn++; h.slam = h.gn % 3 === 0; h.x0 = h.x; h.y0 = h.y;
        if (h.slam) { h.a = Math.atan2(dy, dx); h.face = dx < 0 ? -1 : 1; mtLine(h.x, h.y, h.a, 460, 60, 1, A * 1.8, 'slam'); } else { h.tx = d.x; h.ty = d.y; h.face = dx < 0 ? -1 : 1; mtCirc(h.tx, h.ty, 84, .95, A * 2, 'stomp'); } }
      if (h.slam) { const la = wkAng(h, h.a); h.ext = { a: k < 1 ? la - h.face * 0 - 1.5 * (1 - Math.max(0, (k - .85) / .15)) * (la > 0 ? 1 : -1) : la, extra: 460 / (sc * 3.2) - 26 }; if (k > 1.45) { h.ext = null; h.wt = 0; h.f = false; } }
      else { const q = Math.min(1, k / .95); h.x = h.x0 + (h.tx - h.x0) * q; h.y = h.y0 + (h.ty - h.y0) * q; h.flyH = Math.sin(q * Math.PI) * 130; if (k > 1.4) { h.flyH = 0; h.wt = 0; h.f = false; } }
    } else if (ws === 'shrink') { h.ext = null; h.flyH = 0; h.giantK = 1 - ease(Math.min(1, h.wt / .8)); if (h.wt > .8) { h.giantK = 0; h.didGiant = true; city.wkGiant = false; go('tired'); mtSay(h, 'Uf... quinientos años sin estirarme...'); }
    } else if (ws === 'tired') { if (h.wt > 3.2) wkRest(h, .5); }
    if (ws !== 'cloud' && ws !== 'giant') mtClamp(h);
  }
  function updateWkClone(h, dt) { city.curAlly = !!h.ally; updateWkCloneBody(h, dt); city.curAlly = false; }
  function updateWkCloneBody(h, dt) { const d = h.ally && city.av ? city.av : dragon, dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; h.life -= dt; h.walk = false; h.swing = null; h.cdA = (h.cdA || .6) - dt;
    if (h.life <= 0) { h.state = 'dead'; h.deadT = 9; h.hp = 0; burst(h.x, h.y - 14, 12, [255, 220, 120]); smoke.push({ x: h.x, y: h.y - 10, vx: 0, vy: -20, life: 0, max: .5, size: 12 }); return; }
    if (h.sw !== undefined) { h.sw += dt; h.swing = { t: Math.min(.4, h.sw) }; if (h.sw > .2 && !h.f) { h.f = true; const cx = h.x + h.face * 20; wkStr(h.ally, (px, py) => Math.hypot(px - cx, py - h.y) < 30, h.x, h.y, h.dmg, 60); } if (h.sw > .45) { h.sw = undefined; h.cdA = 1.1; } h.vx = h.vy = 0; return; }
    h.face = dx < 0 ? -1 : 1;
    if (dist < 36 && h.cdA <= 0) { h.sw = 0; h.f = false; return; }
    if (dist > 30) { h.walk = true; h.vx = dx / dist * h.speed; h.vy = dy / dist * h.speed; moveBody(h, dt, h.r); } h.vx = h.vy = 0; }
  function drawWkHero(h, time) {
    if (h.hidden) return; const cl = h.type === 'wkClone', gk = h.giantK || 0, sc = cl ? 1.2 : 1.45 * (1 + gk * 2.2), tired = h.ws === 'tired' || h.ws === 'kneel';
    const fl = h.hurtFlash > 0 && Math.floor((h.t || 0) * 30) % 2 === 0;
    const c = { x: h.x, y: h.y + 12 - 14.5 * sc + (h.ws === 'kneel' ? 11 : tired ? 5 : 0), face: h.face || 1, lift: h.flyH || 0, sc, walk: h.walk, swing: h.swing, ext: h.ext, dash: h.dashPose, bare: h.bare, noStaff: h.noStaff, punch: h.punch, sa: tired ? 2.1 : h.sa, alpha: (cl ? .78 : fl ? .55 : 1) * (h.fadeA === undefined ? 1 : h.fadeA), squash: h.ws === 'kneel' ? .76 : tired ? .88 : 1 };
    if (gk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(h.x, h.y - 40 * sc * .5, 4, h.x, h.y - 40 * sc * .5, 50 * sc * .6); g.addColorStop(0, `rgba(255,200,80,${.3 * gk})`); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y - 40 * sc * .5, 50 * sc * .6, 0, 6.3); ctx.fill(); ctx.restore(); }
    wkBody(c, time);
    if (tired) for (let k = 0; k < 2; k++) { const q = (time * 1.4 + k * .5) % 1; ctx.fillStyle = `rgba(150,210,255,${1 - q})`; ctx.beginPath(); ctx.arc(h.x + (k ? 9 : -8) * (h.face || 1), h.y - 44 + q * 14, 1.8, 0, 6.3); ctx.fill(); }
    if (cl) mtBar(h, -50);
  }

  // ---------- Tang Sanzang, the monk ----------
  function drawSanzang(mk, time) {
    const S = 1.3 * (mk.sc || 1); ctx.save(); ctx.translate(mk.x, mk.y);
    if (!mk.fly) { ctx.fillStyle = 'rgba(0,0,0,.26)'; ctx.beginPath(); ctx.ellipse(0, 13, 10, 3.2, 0, 0, 6.3); ctx.fill(); }
    ctx.translate(0, -(mk.z || 0)); ctx.scale(S * mk.face, S); if (mk.rot) { ctx.translate(0, -8); ctx.rotate(mk.rot); ctx.translate(0, 8); } if (mk.bow) ctx.rotate(mk.bow * .5);
    ctx.translate(0, mk.walk ? -Math.abs(Math.sin(time * 9)) * 1.3 : 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (!mk.pray && !mk.fly) { ctx.strokeStyle = '#b08a2a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-9, 12); ctx.lineTo(-9, -24); ctx.stroke(); ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(-9, -27, 3.6, 0, 6.3); ctx.stroke(); for (const o of [-3, 3]) { ctx.beginPath(); ctx.arc(-9 + o, -24.5 + Math.sin(time * 6 + o) * .5, 1.5, 0, 6.3); ctx.stroke(); } }
    ctx.fillStyle = '#f4ecd8'; ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, -9); ctx.quadraticCurveTo(-9, 4, -8, 12); ctx.lineTo(8, 12); ctx.quadraticCurveTo(9, 4, 6, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c8322a'; ctx.strokeStyle = '#6a1410'; ctx.beginPath(); ctx.moveTo(-6, -9); ctx.lineTo(6, -9); ctx.lineTo(7.4, -2); ctx.lineTo(-2, 11.5); ctx.lineTo(-8, 11.5); ctx.quadraticCurveTo(-9, 3, -6, -9); ctx.closePath(); ctx.fill(); ctx.stroke(); // the red kasaya across one shoulder
    ctx.strokeStyle = '#ffd34a'; ctx.lineWidth = .8; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-7 + k * 4, -8); ctx.lineTo(-8 + k * 3, 11); ctx.stroke(); } ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(4.6, -6.4, 1.6, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#f6dcb8'; ctx.strokeStyle = '#a07a50'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(0, -14.5, 6.2, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c8322a'; ctx.strokeStyle = '#6a1410'; ctx.beginPath(); ctx.moveTo(-6.6, -17); ctx.lineTo(-7, -23); ctx.lineTo(-3.6, -20.5); ctx.lineTo(0, -26); ctx.lineTo(3.6, -20.5); ctx.lineTo(7, -23); ctx.lineTo(6.6, -17); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffd34a'; ctx.fillRect(-6.6, -18.4, 13.2, 1.8); ctx.beginPath(); ctx.arc(0, -21.6, 1.5, 0, 6.3); ctx.fill(); // the five-Buddha crown
    ctx.strokeStyle = '#3a2408'; ctx.lineWidth = 1; if (mk.fly) { for (const x of [1.4, 4.6]) { ctx.beginPath(); ctx.moveTo(x - 1, -16); ctx.lineTo(x + 1, -14); ctx.moveTo(x + 1, -16); ctx.lineTo(x - 1, -14); ctx.stroke(); } ctx.beginPath(); ctx.arc(3, -11, 1.4, 0, 6.3); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(1.6, -14.6, 1.1, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(4.8, -14.6, 1.1, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(3.2, -12, 1.5, .2, Math.PI - .2); ctx.stroke(); }
    ctx.fillStyle = '#f6dcb8'; ctx.strokeStyle = '#a07a50'; if (mk.pray || mk.bow) { ctx.beginPath(); ctx.ellipse(5, -4, 1.8, 3.4, .3, 0, 6.3); ctx.fill(); ctx.stroke(); } else { ctx.beginPath(); ctx.arc(-9, -4, 2, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- dynamic layers ----------
  function mtBubble() { const S = city.mtSay; if (!S) return; const w = S.who; if (!w || w.gone) return; const txt = S.txt.slice(0, typedLen(S)); if (!txt) return;
    ctx.save(); ctx.font = 'italic bold 13px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const maxW = Math.min(210, view.w - 40), words = S.txt.split(' '), lines = []; let cur = '';
    for (const wd of words) { const tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tr; } if (cur) lines.push(cur);
    const bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 18, bh = lines.length * 16 + 10, top = (w.top || 50) * (1 + (w.giantK || 0) * 2.2) + (w.flyH || 0) + (w.z || 0);
    const bx = Math.max(view.x + bw / 2 + 6, Math.min(view.x + view.w - bw / 2 - 6, w.x)), by = w.below ? w.y + 14 + bh / 2 : Math.max(view.y + 108 * view.h / H + bh / 2, w.y - top - bh / 2), dn = w.below ? -1 : 1; // below: for the sky face; the rest never sit under the buttons
    ctx.fillStyle = 'rgba(255,250,235,.96)'; ctx.strokeStyle = '#4a3418'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(bx - 5, by + dn * (bh / 2 - 1)); ctx.lineTo(bx, by + dn * (bh / 2 + 8)); ctx.lineTo(bx + 5, by + dn * (bh / 2 - 1)); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,250,235,1)'; ctx.fillRect(bx - 4.4, dn > 0 ? by + bh / 2 - 2.4 : by - bh / 2, 8.8, 2.4);
    ctx.fillStyle = '#2a1a08'; let left = txt.length; for (let i = 0; i < lines.length; i++) { const part = lines[i].slice(0, Math.max(0, left)); left -= lines[i].length + 1; if (part) { ctx.textAlign = 'left'; ctx.fillText(part, bx - ctx.measureText(lines[i]).width / 2, by - bh / 2 + 13 + i * 16); } }
    ctx.restore(); }
  function drawMountGround(time) {
    if (!city || !city.mhz) return; const T = TILE, base = 5.12 * T; bavDrawGround(time);
    if (city.castle) for (let y = 6; y <= 9; y++) for (let x = 62; x <= 64; x++) { const r = hash(x * 3, y * 5), px = x * T + 16 + (r - .5) * 8, py = y * T + 16; ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(px, py + 12, 16, 5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = `rgb(${120 + r * 24 | 0},${126 + r * 20 | 0},${120 + r * 18 | 0})`; ctx.strokeStyle = '#4a544e'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px - 15, py + 11); ctx.quadraticCurveTo(px - 18, py - 8, px - 4, py - 15); ctx.quadraticCurveTo(px + 12, py - 16, px + 15, py - 2); ctx.quadraticCurveTo(px + 18, py + 10, px + 12, py + 12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (!city.freed) {
      const sh = cine && cine.mtIn && cine.t > 6.6 ? (Math.random() - .5) * 3 * city.crackK : 0, spk = city.mtSay && city.mtSay.who === city.sealWho;
      ctx.fillStyle = '#1c211e'; ctx.beginPath(); ctx.ellipse(MT_CX, MT_HY + 2, 23, 19, 0, 0, 6.3); ctx.fill(); // the niche
      ctx.save(); ctx.beginPath(); ctx.rect(MT_CX - 24, MT_HY - 20, 48, 32); ctx.clip(); wkBody({ x: MT_CX + sh, y: MT_HY + 34.8 + (spk ? Math.sin(time * 16) * .8 : 0), face: 1, sc: 1.45, bare: true, noStaff: true, still: true }, 0); ctx.restore();
      ctx.strokeStyle = '#5f9a52'; ctx.lineWidth = 1.5; for (const [ox, oy] of [[-6, -11], [-2, -13], [3, -12.5], [7, -10.5]]) { ctx.beginPath(); ctx.moveTo(MT_CX + ox + sh, MT_HY + oy); ctx.lineTo(MT_CX + ox - 1.5 + sh, MT_HY + oy - 5); ctx.moveTo(MT_CX + ox + sh, MT_HY + oy); ctx.lineTo(MT_CX + ox + 2 + sh, MT_HY + oy - 4.5); ctx.stroke(); } // moss and grass grew on his head
      ctx.strokeStyle = '#7a4a18'; ctx.lineWidth = 8.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(MT_CX + 20, MT_HY + 12); ctx.quadraticCurveTo(MT_CX + 30, MT_HY + 20, MT_CX + 42 + sh, MT_HY + 24); ctx.stroke(); ctx.strokeStyle = '#c98a3a'; ctx.lineWidth = 6.2; ctx.stroke(); // the one arm he could ever move
      ctx.fillStyle = '#c98a3a'; ctx.strokeStyle = '#7a4a18'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(MT_CX + 45 + sh, MT_HY + 24.5, 5, 0, 6.3); ctx.fill(); ctx.stroke(); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(MT_CX + 49 + sh, MT_HY + 22 + k * 2.6, 1.7, 0, 6.3); ctx.fill(); ctx.stroke(); }
      for (const [ox, w, hh, c1] of [[-22, 15, 11, '#6f7c72'], [-8, 13, 8, '#7d8a80'], [4, 12, 7, '#75827a'], [17, 14, 10, '#6a776e']]) { ctx.fillStyle = c1; ctx.strokeStyle = '#333d37'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(MT_CX + ox, MT_HY + 16, w, hh, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5f9a52'; ctx.beginPath(); ctx.ellipse(MT_CX + ox, MT_HY + 16 - hh + 2, w * .6, 2.4, 0, 0, 6.3); ctx.fill(); } // the rock lip that pins his chest
      if (city.crackK > 0) { ctx.strokeStyle = `rgba(255,220,120,${.5 + city.crackK * .5})`; ctx.lineWidth = 1.5 + city.crackK * 1.5; for (let k = 0; k < 7; k++) { const a = -Math.PI * (.08 + k * .14), L = (30 + hash(k, 3) * 60) * city.crackK; ctx.beginPath(); ctx.moveTo(MT_CX + Math.cos(a) * 24, MT_HY + Math.sin(a) * 20); ctx.lineTo(MT_CX + Math.cos(a) * (24 + L * .5) + (hash(k, 5) - .5) * 14, MT_HY + Math.sin(a) * (20 + L * .5)); ctx.lineTo(MT_CX + Math.cos(a) * (24 + L), MT_HY + Math.sin(a) * (20 + L) + (hash(k, 8) - .5) * 12); ctx.stroke(); } }
    } else { ctx.fillStyle = '#141816'; ctx.strokeStyle = '#333d37'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(MT_CX - 44, base + 2); for (const [ox, oy] of [[-40, -30], [-26, -44], [-14, -70], [-4, -56], [8, -84], [18, -52], [30, -60], [40, -26], [48, 2]]) ctx.lineTo(MT_CX + ox, base + oy); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let k = 0; k < 14; k++) { const px = MT_CX - 80 + hash(k, 2) * 160, py = base + 4 + hash(k, 6) * 34, r = 3 + hash(k, 4) * 7; ctx.fillStyle = k % 2 ? '#7d8a80' : '#6a776e'; ctx.strokeStyle = '#333d37'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(px, py, r, r * .7, hash(k, 1) * 3, 0, 6.3); ctx.fill(); ctx.stroke(); } }
    // the golden seal on the summit
    if (city.sealOn !== false && !city.freed) { const sx = MT_CX, sy = 34, gk = .35 + Math.sin(time * 2.4) * .12 + (city.sealK || 0) * .6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 26 + (city.sealK || 0) * 30); g.addColorStop(0, `rgba(255,220,110,${Math.min(1, gk)})`); g.addColorStop(1, 'rgba(255,220,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 56, 0, 6.3); ctx.fill(); ctx.restore(); mtSeal(sx, sy, 0); }
    for (const z of city.mhz) { if (z.ally) continue; const k = Math.min(1, z.t / z.delay), al = .12 + .22 * k;
      if (z.kind === 'circ') { ctx.fillStyle = `rgba(255,70,40,${al})`; ctx.strokeStyle = `rgba(255,120,60,${.5 + .4 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r, z.r * .6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = `rgba(255,90,40,${al})`; ctx.beginPath(); ctx.ellipse(z.x, z.y, z.r * k, z.r * .6 * k, 0, 0, 6.3); ctx.fill(); }
      else { ctx.save(); ctx.translate(z.x, z.y); ctx.rotate(z.a); ctx.fillStyle = `rgba(255,70,40,${al})`; ctx.strokeStyle = `rgba(255,120,60,${.5 + .4 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(0, -z.w / 2, z.len, z.w, z.w / 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = `rgba(255,90,40,${al})`; ctx.beginPath(); ctx.roundRect(0, -z.w / 2, z.len * k, z.w, z.w / 2); ctx.fill(); ctx.restore(); } }
    if (city.palmK > 0) { const k = city.palmK, cx = city.palmAt.x, cy = city.palmAt.y; ctx.save(); ctx.globalAlpha = k * .55; ctx.fillStyle = '#2a1c00'; ctx.translate(cx, cy); ctx.scale(.4 + k * 1.1, (.4 + k * 1.1) * .62); ctx.beginPath(); ctx.ellipse(0, 30, 120, 110, 0, 0, 6.3); ctx.fill(); for (const [ox, len, w] of [[-104, 130, 26], [-52, 190, 28], [0, 215, 30], [52, 195, 28]]) { ctx.beginPath(); ctx.roundRect(ox - w, -len - 30, w * 2, len + 40, w); ctx.fill(); } ctx.save(); ctx.translate(120, 30); ctx.rotate(.9); ctx.beginPath(); ctx.roundRect(-26, -120, 52, 140, 26); ctx.fill(); ctx.restore(); ctx.restore(); } // a vast hand's shadow falls over the arena
  }
  function mtSeal(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#ffe07a'; ctx.strokeStyle = '#9a7010'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.rect(-6, -12, 12, 24); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#c8281a'; ctx.lineWidth = 1.3; for (let k = 0; k < 6; k++) { const yy = -9.5 + k * 3.8; ctx.beginPath(); ctx.moveTo(-3.4, yy); ctx.quadraticCurveTo(0, yy + (k % 2 ? 2.4 : -2.4), 3.4, yy + (k % 3 ? 1 : -1)); ctx.stroke(); } ctx.restore(); }
  function drawMountWorld(time) {
    if (!city || !city.mhz) return; bavDrawWorld(time);
    for (const z of city.mhz) if (z.fx === 'staff' && z.delay - z.t < .2) { const k = (z.delay - z.t) / .2; mtSkyStaff(z.x, z.y - k * 420); }
    for (const f of city.mfx) { const k = f.t / f.max;
      if (f.kind === 'pillar') { const up = Math.min(1, f.t / .1) * (k > .7 ? 1 - (k - .7) / .3 : 1), hh = 44 * up, w = f.r * .7; ctx.fillStyle = '#7d8a80'; ctx.strokeStyle = '#333d37'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(f.x - w, f.y + 6); ctx.lineTo(f.x - w * .6, f.y - hh * .7); ctx.lineTo(f.x - w * .1, f.y - hh); ctx.lineTo(f.x + w * .5, f.y - hh * .8); ctx.lineTo(f.x + w, f.y + 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.moveTo(f.x - w * .6, f.y - hh * .7); ctx.lineTo(f.x - w * .1, f.y - hh); ctx.lineTo(f.x - w * .2, f.y); ctx.closePath(); ctx.fill(); }
      else if (f.kind === 'staff') { ctx.globalAlpha = 1 - k * k; mtSkyStaff(f.x, f.y); ctx.globalAlpha = 1; }
      else if (f.kind === 'slam') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(f.x, f.y); ctx.rotate(f.a); ctx.fillStyle = `rgba(255,220,120,${(1 - k) * .7})`; ctx.beginPath(); ctx.roundRect(0, -f.w / 2 * (1 - k * .5), f.len, f.w * (1 - k * .5), f.w / 2); ctx.fill(); ctx.restore(); } }
    for (const p of city.mdeb) { ctx.save(); ctx.translate(p.x, p.y - p.z); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, (1.6 - p.t) * 3); ctx.fillStyle = '#7d8a80'; ctx.strokeStyle = '#333d37'; ctx.lineWidth = 1; ctx.beginPath(); ctx.rect(-p.r, -p.r * .7, p.r * 2, p.r * 1.4); ctx.fill(); ctx.stroke(); ctx.restore(); }
    if (city.sealFly) { const s = city.sealFly; ctx.globalAlpha = Math.max(0, 1 - s.t / 1.5); mtSeal(s.x, s.y, s.t * 5); ctx.globalAlpha = 1; }
    if (city.monk && !city.monk.gone) drawSanzang(city.monk, time);
    mtBubble();
  }
  function mtSkyStaff(x, y) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#c8281a'; ctx.strokeStyle = '#6a120a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-8, -520, 16, 520, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-5, -520, 4, 500); ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#9a7010'; ctx.beginPath(); ctx.roundRect(-11, -24, 22, 24, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9a7010'; ctx.fillRect(-11, -14, 22, 2.5); ctx.restore(); }
  function drawMountHud() {
    if (!city) return; bavHud();
    if (city.goldK > 0) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(255,205,80,${city.goldK * .5})`); g.addColorStop(1, `rgba(255,205,80,${city.goldK * .08})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (city.twk) { const k = city.twk.t / .9, r = Math.sin(k * Math.PI) * 16, x = W * .86, y = H * .2; ctx.save(); ctx.translate(x, y); ctx.rotate(k * 2); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * .25 : r; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } ctx.closePath(); ctx.fill(); ctx.restore(); }
    const B = city.mtBig; if (B) { const n = Math.floor(B.t / .045), txt = B.txt.slice(0, n), fade = Math.min(1, (B.life - B.t) / .4), pop = 1 + Math.max(0, .25 - B.t) * 1.2; let fs = 38; ctx.save(); ctx.globalAlpha = Math.max(0, fade); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold ${fs}px Georgia, serif`; while (fs > 16 && ctx.measureText(B.txt).width > W - 30) { fs -= 2; ctx.font = `bold ${fs}px Georgia, serif`; }
      ctx.translate(W / 2 + (Math.random() - .5) * 2, H * .3); ctx.scale(pop, pop); ctx.lineJoin = 'round'; ctx.strokeStyle = '#4a2000'; ctx.lineWidth = 7; ctx.textAlign = 'left'; const x0 = -ctx.measureText(B.txt).width / 2; ctx.strokeText(txt, x0, 0); ctx.fillStyle = '#ffe28a'; ctx.fillText(txt, x0, 0); ctx.restore(); }
  }

  // the Monkey King himself (ported from the character workshop)
  function wkBody(c, time) {
    const WS = c.sc || 1.45, fur = '#c98a3a', furD = '#7a4a18', skin = '#f3d3a0', skinD = '#b8884a', red = '#d4382a', redD = '#7a1a12', gold = '#ffd34a', goldD = '#9a7010', armor = '#f0b92a', lift = c.lift || 0, sit = !!c.dash;
    ctx.save(); if (c.alpha !== undefined) ctx.globalAlpha = Math.max(0, Math.min(1, c.alpha));
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(WS * c.face, WS); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 14.5, lift ? 11 : 13, lift ? 3 : 4.2, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); ctx.translate(c.x, c.y - lift); ctx.scale(WS * c.face, WS * (c.squash || 1)); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (c.ext || c.dash) { const g = ctx.createRadialGradient(0, -12, 2, 0, -12, 36); g.addColorStop(0, 'rgba(255,225,100,.5)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -12, 36, 0, 6.3); ctx.fill(); }
    if (sit) { // the flying golden cloud, like Goku's Nimbus
      const cy = 14 + Math.sin(time * 4) * 1, puffs2 = [[-16, 14, 7], [-8, 12, 9.5], [3, 11, 10.5], [14, 13, 8.5], [21, 15.5, 5.5], [-21, 16.5, 5], [-2, 17.5, 9], [10, 18, 7]];
      ctx.lineJoin = 'round'; ctx.strokeStyle = '#b87a0c'; ctx.lineWidth = 3.4; for (const [x, y, r] of puffs2) { ctx.beginPath(); ctx.arc(x, y - 14 + cy, r, 0, 6.3); ctx.stroke(); }
      ctx.fillStyle = '#ffd23c'; for (const [x, y, r] of puffs2) { ctx.beginPath(); ctx.arc(x, y - 14 + cy, r, 0, 6.3); ctx.fill(); }
      ctx.fillStyle = '#fff2a8'; for (const [x, y, r] of [[-6, 8, 4], [4, 7.5, 4.6], [14, 10, 3.4]]) { ctx.beginPath(); ctx.arc(x, y - 14 + cy, r, 0, 6.3); ctx.fill(); }
      ctx.strokeStyle = '#e09a1a'; ctx.lineWidth = 1.3; for (const [x, y, r] of [[-5, 19, 4], [8, 20, 3.4], [-14, 17, 3]]) { ctx.beginPath(); ctx.arc(x, y - 14 + cy, r, Math.PI * .15, Math.PI * 1.35); ctx.stroke(); }
    }
    const wk = c.walk ? time * 9 : 0, bob = c.walk ? Math.abs(Math.sin(wk)) * 1.4 : c.still ? 0 : Math.sin(time * 2.4) * .5; ctx.translate(0, -bob + (sit ? 5 : 0));
    const sway = Math.sin(time * 4) * 2 + (c.walk ? 3 : 0) + (c.dash ? 7 : 0);
    // red cape and tail behind
    ctx.fillStyle = red; ctx.strokeStyle = redD; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-5, -15); ctx.bezierCurveTo(-14 - sway, -12, -20 - sway, 0, -16 - sway * 1.2, 8); ctx.lineTo(-6, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 1); ctx.bezierCurveTo(-21, 3, -28, -8, -23, -21 + Math.sin(time * 3) * 2); ctx.strokeStyle = furD; ctx.lineWidth = 5.4; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 3.2; ctx.stroke();
    if (sit) { // cross-legged on the cloud
      ctx.fillStyle = fur; ctx.strokeStyle = furD; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(-2, 7, 8, 3.4, -.08, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(5, 8, 8, 3.4, .1, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#8a1f14'; ctx.strokeStyle = '#4a0e08'; wkRR(-12, 5.6, 7, 5, 2); ctx.fill(); ctx.stroke(); wkRR(8, 6.6, 8, 5, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f08a2a'; ctx.strokeStyle = '#8a4410'; ctx.beginPath(); ctx.ellipse(0, 1, 11, 5, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    } else {
      const fo = c.walk ? Math.sin(wk) * 3 : 0;
      for (const x of [-3.5 + fo, 3.5 - fo]) { ctx.fillStyle = fur; ctx.strokeStyle = furD; ctx.lineWidth = 1.2; wkRR(x - 2.4, 3, 4.8, 9.5, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a1f14'; ctx.strokeStyle = '#4a0e08'; wkRR(x - 3.4, 10, 8, 5, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = gold; ctx.fillRect(x + 2.6, 11, 1.8, 2.6); }
      ctx.fillStyle = '#f08a2a'; ctx.strokeStyle = '#8a4410'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-9, -3); ctx.lineTo(9, -3); ctx.lineTo(11.5, 5.5); ctx.lineTo(7, 3.8); ctx.lineTo(3, 6); ctx.lineTo(-1, 3.8); ctx.lineTo(-5, 6); ctx.lineTo(-11.5, 5.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#3a1a08'; ctx.lineWidth = 1.6; for (const x of [-6.5, -1.5, 3.5, 7.5]) { ctx.beginPath(); ctx.moveTo(x, -2); ctx.lineTo(x + 1.4, 2.6); ctx.stroke(); }
    }
    // far arm
    const as = c.walk ? Math.sin(wk) * 1.6 : 0; ctx.beginPath(); ctx.moveTo(-8, -13); ctx.lineTo(-10.5 + as, -5); ctx.strokeStyle = furD; ctx.lineWidth = 4.6; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 3.2; ctx.stroke(); ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(-10.2 + as, -6.8, 2.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = fur; ctx.beginPath(); ctx.arc(-10.6 + as, -4, 2.6, 0, 6.3); ctx.fill(); ctx.stroke();
    // golden armour, emblem, red belt, pauldrons
    ctx.fillStyle = armor; ctx.strokeStyle = goldD; ctx.lineWidth = 1.5; wkRR(-7.8, -16, 15.6, 13.5, 4.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.ellipse(-3.4, -11.5, 2, 4.2, .2, 0, 6.3); ctx.fill();
    ctx.fillStyle = red; ctx.strokeStyle = redD; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(1, -10, 2.7, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = red; ctx.fillRect(-8, -4.8, 16, 3); ctx.fillStyle = gold; ctx.fillRect(-1.5, -5, 3, 3.4);
    ctx.fillStyle = armor; ctx.strokeStyle = goldD; ctx.lineWidth = 1.4; for (const x of [-8, 8]) { ctx.beginPath(); ctx.arc(x, -14.5, 4.6, 0, 6.3); ctx.fill(); ctx.stroke(); }
    // head: stern monkey-king face (fur, pale mask, red opera-style eyeliner, golden eye, heavy brow, flat mouth)
    const hx = 1, hy = -24;
    ctx.fillStyle = fur; ctx.strokeStyle = furD; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(hx - 7.5, hy + .5, 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2a08a'; ctx.beginPath(); ctx.arc(hx - 7.5, hy + .5, 1.8, 0, 6.3); ctx.fill();
    ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(hx, hy, 8.8, 7.9, 0, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skin; ctx.strokeStyle = skinD; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx + 0.5, hy - 4.5); ctx.quadraticCurveTo(hx + 7, hy - 6, hx + 10.6, hy + 1); ctx.quadraticCurveTo(hx + 10.4, hy + 6.8, hx + 5, hy + 7.4); ctx.quadraticCurveTo(hx - 1, hy + 6, hx + 0.5, hy - 4.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#c8281a'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(hx + 1.6, hy - .4); ctx.quadraticCurveTo(hx + 5, hy - 3.2, hx + 9.6, hy - 3.6); ctx.stroke();
    ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.moveTo(hx + 2.6, hy + .6); ctx.quadraticCurveTo(hx + 5.2, hy - 1.6, hx + 8, hy + .2); ctx.quadraticCurveTo(hx + 5.2, hy + 1.9, hx + 2.6, hy + .6); ctx.fill();
    ctx.fillStyle = '#e8a010'; ctx.beginPath(); ctx.arc(hx + 5.4, hy + .2, 1.35, 0, 6.3); ctx.fill(); ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.arc(hx + 5.6, hy + .2, .7, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#3a1a08'; ctx.lineWidth = 2.1; ctx.beginPath(); ctx.moveTo(hx + 1.2, hy - 4.2); ctx.lineTo(hx + 8.4, hy - 1.8); ctx.stroke();
    ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(hx + 4.6, hy + 5.2); ctx.lineTo(hx + 9.6, hy + 4.6); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(hx + 8.4, hy + 4.7); ctx.lineTo(hx + 9, hy + 6.4); ctx.lineTo(hx + 9.7, hy + 4.6); ctx.fill(); ctx.fillStyle = '#4a2a10'; ctx.beginPath(); ctx.arc(hx + 9.7, hy + 2.2, .7, 0, 6.3); ctx.fill();
    if (!c.bare) { // phoenix-wing crown with a ruby and two long pheasant feathers
    ctx.strokeStyle = goldD; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(hx, hy + .5, 8.4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1.1; for (const m of [1, -1]) { ctx.beginPath(); ctx.moveTo(hx + m * 3.6, hy - 7.6); ctx.lineTo(hx + m * 8, hy - 15); ctx.lineTo(hx + m * 1.2, hy - 9.5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#e03030'; ctx.beginPath(); ctx.arc(hx, hy - 7.8, 1.8, 0, 6.3); ctx.fill();
    const fsw = Math.sin(time * 3) * 1.6 + (c.walk ? 3 : 0) + (c.dash ? 6 : 0);
    for (const [cx1, cy1, x2, y2] of [[hx - 6, hy - 19, hx - 21, hy - 21], [hx - 3, hy - 24, hx - 11, hy - 33]]) { ctx.beginPath(); ctx.moveTo(hx - 1, hy - 7.6); ctx.quadraticCurveTo(cx1 - fsw * .5, cy1, x2 - fsw * 1.6, y2); ctx.strokeStyle = '#7a1a12'; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = '#ff5a40'; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = '#fff3d0'; ctx.lineWidth = .8; ctx.stroke(); }
    }
    // near arm and the golden-capped staff (Ruyi Jingu Bang); it stretches towards the target with the Bastón skill
    let a = 1, extra = 0; const sw = c.swing;
    if (c.ext) { a = c.ext.a; extra = c.ext.extra; }
    else if (sw) { const k = sw.t / .4; a = k < .5 ? 1 - 1.8 * (k / .5) : -.8 + 3 * Math.min(1, (k - .5) / .2); if (k > .7) a = 2.2 - (k - .7) * 3; }
    else if (c.walk) a = 1 + Math.sin(wk) * .1;
    if (c.sa !== undefined) { a = c.sa; extra = c.sx || 0; }
    ctx.beginPath(); ctx.moveTo(8, -13); ctx.lineTo(c.punch ? 21 : 11.5, c.punch ? -12 : -4.5); ctx.strokeStyle = furD; ctx.lineWidth = 4.8; ctx.stroke(); ctx.strokeStyle = fur; ctx.lineWidth = 3.4; ctx.stroke(); ctx.fillStyle = gold; ctx.strokeStyle = goldD; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(c.punch ? 15 : 10.7, c.punch ? -12.4 : -7, 2.5, 0, 6.3); ctx.fill(); ctx.stroke();
    if (c.punch) { ctx.fillStyle = fur; ctx.strokeStyle = furD; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(22, -12, 4, 0, 6.3); ctx.fill(); ctx.stroke(); }
    if (!c.noStaff) {
    ctx.save(); ctx.translate(11.5, -4.5); ctx.rotate(a); const top = -26 - extra;
    ctx.fillStyle = '#c8281a'; ctx.strokeStyle = '#6a120a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(-1.8, top, 3.6, -top + 14, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = gold; ctx.strokeStyle = goldD; for (const y of [top, 9]) { ctx.beginPath(); ctx.roundRect(-2.7, y, 5.4, 5, 1.5); ctx.fill(); ctx.stroke(); } ctx.fillRect(-2.2, top * .45, 4.4, 2);
    ctx.fillStyle = fur; ctx.strokeStyle = furD; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.restore(); ctx.restore();
  }

  registerMap({ id: 'mount', name: 'Montaña de los Cinco Elementos', label: 'Montaña de los Cinco Elementos', ico: '⛰️', boss: 'Sun Wukong, el Rey Mono', region: 'Tierras de leyenda', level: 78, xp: 2260, wave: 51,
    grid: () => MOUNT, paint: m => drawMountTiles(m), fights: MOUNT_FIGHTS, greeting: '⛰️ Montaña de los Cinco Elementos: algo lleva 500 años atrapado aquí...', testStart: { x: 61, y: 5.5 }, bg: '#dbe9e6', light: () => 'rgba(20,40,30,0.05)',
    update: dt => updateMount(dt), drawGround: t => drawMountGround(t), drawWorld: t => drawMountWorld(t), drawHud: () => drawMountHud(),
    wide: () => !!(city && (city.wkGiant || city.bsFight)), dw: () => !!(city && city.castle), camera: camY => (city && city.camUp && cine) ? camY - city.camUp : camY });
