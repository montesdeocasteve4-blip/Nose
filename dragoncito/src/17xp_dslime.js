  // ===== La gruta de los slimes (a mission of the guild, rank E): a wet cave of green goo. Small slimes come down the hall and ooze out of the wall drains; now and then two small ones fuse into a big one (triple life of one, damage of two); two big ones never fuse. At the end, a cutscene: many slimes melt into one, King Slime =====
  const DSL_COLS = 62, DSL_END = 50.6, DSL_CX = 56 * 32, DSL_CY = 4 * 32;
  const DSL_AMB = [{ x: 8, s: 't' }, { x: 13, s: 'b' }, { x: 18, s: 't' }, { x: 18, s: 'b' }, { x: 24, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }, { x: 35, s: 't' }, { x: 40, s: 'b' }, { x: 44, s: 't' }, { x: 44, s: 'b' }];
  const DSL_EVENTS = [{ x: 5.5, k: 'front', n: 4 }, { x: 7.8, k: 'amb', a: [0] }, { x: 11, k: 'front', n: 3 }, { x: 12.2, k: 'amb', a: [1] }, { x: 16.5, k: 'amb', a: [2, 3] }, { x: 21, k: 'front', n: 4 }, { x: 22.8, k: 'amb', a: [4] }, { x: 27.5, k: 'amb', a: [5, 6] }, { x: 31.5, k: 'front', n: 5 }, { x: 33.6, k: 'amb', a: [7] }, { x: 38, k: 'amb', a: [8] }, { x: 42.4, k: 'amb', a: [9, 10] }, { x: 46, k: 'front', n: 5 }, { x: 47.6, k: 'boss' }];
  const DSL_CFG = { amb: DSL_AMB, events: DSL_EVENTS, boss: 'ks', bossName: 'King Slime · El rey de la gelatina', title: '🟢 La gruta de los slimes · Misión rango E', mission: 'slime', lvl: 25, k: 0.55, weapon: 'gota', reward: 85, xpMul: 5.5, front: 'sl', endX: DSL_END, win: 'King Slime se deshace en un charco brillante. La gruta se queda en silencio... y nadie sospecha del detective.' };
  Object.assign(DG_K, { sl: { hp: 5, dmg: .7, sp: 36, r: 7, sc: 1 }, sB: { hp: 15, dmg: 1.4, sp: 30, r: 11, sc: 1.7 }, ks: { hp: 85, dmg: .9, sp: 30, r: 26, sc: 3.2 } }); // (the big slime: triple life and double damage of a small one)
  const DSL_PAL = { sl: ['#5fd36f', '#c4ffc8', '#1f7a34'], sB: ['#3cc27c', '#b0f5d4', '#17704a'], ks: ['#46cc5a', '#d2ffc8', '#17782a'] }; // (all green, soft and glossy like a Rimuru: base, shine, outline)
  const DSL_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DSL_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 49, 6, '.'); put(50, 1, 60, 7, '.');
    for (const a of DSL_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    for (const [x, y] of [[4, 2], [10, 6], [15, 2], [21, 6], [26, 2], [32, 6], [37, 2], [42, 6], [47, 2], [47, 6], [8, 4], [14, 4], [20, 3], [27, 5], [34, 3], [41, 4], [52, 2], [52, 6], [59, 3]]) g[y][x] = 'o'; // (puddles of goo: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dslPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) {
        m.fillStyle = `rgb(${32 + Math.floor(h * 10)},${50 + Math.floor(h * 14)},${48 + Math.floor(h * 10)})`; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.3)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1);
        if (h > .82) { m.fillStyle = 'rgba(90,220,110,.28)'; m.beginPath(); m.ellipse(px + 6 + h * 16, py + 10 + h * 12, 8 + h * 6, 4 + h * 3, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(200,255,200,.3)'; m.fillRect(px + 8 + h * 10, py + 8 + h * 10, 3, 1.6); }
      } else {
        m.fillStyle = '#141a1c'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 5; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#1e282a' : '#0e1416'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 4 + q * 7, 3 + q * 5, hash(k, y), 0, 6.3); m.fill(); }
        if (hash(x, y * 7) > .8) { m.strokeStyle = 'rgba(100,230,120,.55)'; m.lineWidth = 2.2; m.lineCap = 'round'; m.beginPath(); m.moveTo(px + 8 + hash(x, y) * 14, py); m.lineTo(px + 8 + hash(x, y) * 14, py + 10 + hash(y, x) * 16); m.stroke(); }
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 22, 13, 6, 0, 0, 6.3); m.fill(); m.fillStyle = '#3aa850'; m.strokeStyle = '#0c3a18'; m.lineWidth = 1.2; m.beginPath(); m.ellipse(px + 16, py + 20, 12, 6, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#7aeb88'; m.beginPath(); m.ellipse(px + 14, py + 19, 6, 2.6, 0, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.55)'; m.fillRect(px + 20, py + 17, 2, 2); }
    for (const a of DSL_AMB) { m.fillStyle = 'rgba(0,0,0,.5)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); }
    const gr = m.createLinearGradient(0, 0, 4 * T, 0); gr.addColorStop(0, 'rgba(160,230,190,.3)'); gr.addColorStop(1, 'rgba(160,230,190,0)'); m.fillStyle = gr; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // the heart of the cave: a big pool of green goo where the slimes gather
    m.fillStyle = '#1e6a30'; m.strokeStyle = '#06200e'; m.lineWidth = 3; m.beginPath(); m.ellipse(DSL_CX, DSL_CY + 8, 4.2 * T, 2.8 * T, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#34b050'; m.beginPath(); m.ellipse(DSL_CX, DSL_CY + 8, 3.2 * T, 2 * T, 0, 0, 6.3); m.fill(); m.fillStyle = '#7aeb88'; m.beginPath(); m.ellipse(DSL_CX - 10, DSL_CY + 4, 1.6 * T, .9 * T, 0, 0, 6.3); m.fill();
    for (const [bx, by, br] of [[-50, 4, 5], [30, 18, 4], [60, -10, 6], [-20, -20, 3.4], [10, 30, 3]]) { m.fillStyle = 'rgba(220,255,220,.55)'; m.strokeStyle = 'rgba(10,60,20,.5)'; m.lineWidth = 1; m.beginPath(); m.arc(DSL_CX + bx, DSL_CY + by, br, 0, 6.3); m.fill(); m.stroke(); }
  }
  // ---------- the slime: a soft blob with eyes (small, big and the king) ----------
  function dslBlob(x, y, sc, o) { // a smooth drop-shaped slime with a shine, two dot eyes and a little smile
    const P = DSL_PAL[o.k], w = Math.sin((o.t || 0) * (o.k === 'ks' ? 2.4 : 5)), sx = 1 + w * .06 + (o.sx || 0), sy = 1 - w * .06 - (o.sx || 0) * .7, fc = o.face || 1, al = o.alpha === undefined ? 1 : o.alpha;
    ctx.save(); ctx.translate(x, y); ctx.scale(sx * sc, sy * sc); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = P[2]; ctx.lineWidth = 1.2;
    const gr = ctx.createLinearGradient(0, -14, 0, 9); gr.addColorStop(0, o.flash ? '#fff' : P[1]); gr.addColorStop(.45, o.flash ? '#fff' : P[0]); gr.addColorStop(1, o.flash ? '#fff' : P[0]);
    ctx.globalAlpha = al * .94; ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-11.5, 6.5); ctx.bezierCurveTo(-12.5, -3, -5, -6, -.5, -14.5); ctx.bezierCurveTo(1.5, -9, 6, -6, 9.5, -3); ctx.bezierCurveTo(13, 0, 12.5, 5, 11, 6.5); ctx.quadraticCurveTo(0, 10, -11.5, 6.5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.globalAlpha = al;
    for (let i = 0; i < (o.inner || 0); i++) { ctx.fillStyle = 'rgba(10,80,40,.2)'; ctx.beginPath(); ctx.arc(-4 + (i % 2) * 8, 3 + (i > 1 ? -3 : 1), 2.8, 0, 6.3); ctx.fill(); } // (the ones that fused, seen inside)
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(-5.6, -1.4, 1.7, 3.2, .35, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.arc(-3.4, -7.4, .9, 0, 6.3); ctx.fill(); // shine
    ctx.fillStyle = '#143a1c'; for (const ex of [-3.4, 3.4]) { ctx.beginPath(); ctx.arc(ex + fc * .7, 0, 1.25, 0, 6.3); ctx.fill(); } // two dots for eyes
    ctx.strokeStyle = '#143a1c'; ctx.lineWidth = .9; ctx.beginPath(); ctx.arc(fc * .7, 2.2, 2.2, .35, 2.8); ctx.stroke();
    if (o.crown !== undefined) { const cy = -11 - o.crown; ctx.fillStyle = '#ffd24a'; ctx.strokeStyle = '#6a4a08'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(-6.4, cy); ctx.lineTo(-7.4, cy - 7); ctx.lineTo(-3.6, cy - 3.6); ctx.lineTo(0, cy - 9); ctx.lineTo(3.6, cy - 3.6); ctx.lineTo(7.4, cy - 7); ctx.lineTo(6.4, cy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8504a'; ctx.beginPath(); ctx.arc(0, cy - 2.6, 1.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3ae08a'; for (const jx of [-4.2, 4.2]) { ctx.beginPath(); ctx.arc(jx, cy - 2, 1, 0, 6.3); ctx.fill(); } }
    ctx.restore();
  }
  function dslDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', ks = h.dgg === 'ks', big = h.dgg === 'sB'; let sc = K.sc, sx = 0, fl = h.hurtFlash > 0;
    if (h.ws === 'rise') sc *= .4 + .6 * Math.max(0, Math.min(1, h.wt / .9));
    if (h.ws === 'wind' || h.ws === 'bumpW' || h.ws === 'slamW' || h.ws === 'spitW') sx = -.2; else if (h.ws === 'swing' || h.ws === 'bump') sx = .3; else if (h.ws === 'fuse') sx = .1 * Math.sin(h.t * 30);
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 8 * sc, 10 * sc * (1 - (h.air || 0) / 120), 3 * sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    if (h.ws === 'fuse') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 4, 2, x, y - 4, 24); g.addColorStop(0, 'rgba(140,255,160,.55)'); g.addColorStop(1, 'rgba(60,255,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 4, 24, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.save(); let oy = y - (h.air || 0);
    if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); ctx.translate(x, y + 6 * sc); ctx.scale(1.25, .35); ctx.translate(-x, -(y + 6 * sc)); }
    if (ks && h.ws === 'die') { const k = Math.min(1, h.lt / 2.4); ctx.translate(x + (Math.random() - .5) * 3, y + 7 * sc); ctx.scale(1 + k * .25, 1 - k * .65); ctx.translate(-x, -(y + 7 * sc)); fl = Math.sin(h.lt * 30) > 0; }
    dslBlob(x, oy, sc, { k: h.dgg, t: h.t, sx, flash: fl, face: h.face, inner: big ? 2 : ks ? 4 : 0, crown: ks ? 0 : undefined });
    ctx.restore();
    if (!dead && !ks && h.hp < h.maxHp) { const bw = big ? 28 : 20, by = y - 13 * sc - 4; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, by, bw, 2.6); ctx.fillStyle = '#7aeb88'; ctx.fillRect(x - bw / 2, by, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 4, 9 * sc, 8 * sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- the fusion: two small slimes touch and become one big one ----------
  function dslUpdate(dt) {
    const G = city && city.gb; if (!G) return; if (!G.fuses) G.fuses = []; if (G.ksA) dslKingAnim(G, dt);
    for (let i = G.fuses.length - 1; i >= 0; i--) {
      const f = G.fuses[i], a = f.a, b = f.b; f.t += dt;
      if (a.state === 'dead' || b.state === 'dead') { for (const o of [a, b]) if (o.state !== 'dead') { o.ws = 'walk'; o.wt = 0; o.untouchable = false; o.fusing = false; } G.fuses.splice(i, 1); continue; }
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, k = Math.min(1, dt * 6); a.x += (mx - a.x) * k; a.y += (my - a.y) * k; b.x += (mx - b.x) * k; b.y += (my - b.y) * k;
      if (f.t >= .6) {
        G.fuses.splice(i, 1); for (const o of [a, b]) { o.state = 'dead'; o.deadT = 9; o.hidden = true; }
        const n = dgSpawn('sB', mx, my, false); n.maxHp = n.hp = DG_K.sl.hp * 3; n.cdA = 1; burst(mx, my - 6, 18, [90, 230, 110]); dsSnd('poof'); floatTxt(mx, my - 26, '¡Fusión!');
      }
    }
    G.fz = (G.fz === undefined ? 2 : G.fz) - dt; if (G.fz > 0 || G.ksA) return; G.fz = .8 + Math.random() * .8;
    const sm = heroes.filter(h => h.dgg === 'sl' && h.state !== 'dead' && h.ws === 'walk' && !h.hide && !h.hidden && !h.fusing), pairs = [];
    for (let i = 0; i < sm.length; i++) for (let j = i + 1; j < sm.length; j++) if (Math.hypot(sm[i].x - sm[j].x, sm[i].y - sm[j].y) < 44) pairs.push([sm[i], sm[j]]);
    if (pairs.length && Math.random() < .55) { const [a, b] = pairs[Math.floor(Math.random() * pairs.length)]; for (const o of [a, b]) { o.ws = 'fuse'; o.fusing = true; o.untouchable = true; o.walk = false; } a.face = b.x > a.x ? 1 : -1; b.face = -a.face; G.fuses.push({ a, b, t: 0 }); dsSnd('chirp'); }
  }
  // ---------- King Slime: the cutscene and the fight ----------
  function dslBossStart() {
    const G = city.gb; if (G.boss || G.ksA) return;
    G.ksA = { t: 0, n: 0, bl: Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283 + .4, r = 150 + (i % 2) * 40; return { x0: DSL_CX + Math.cos(a) * r * 1.1, y0: Math.max(2.2 * 32, Math.min(6.4 * 32, DSL_CY + Math.sin(a) * r * .6)), ph: i * .9, ta: 1.6 + i * .22 }; }) };
    cine = { t: 0, x: 54 * 32, y: 4 * 32, len: 5 }; shake = .5; dsSnd('crack');
    setTimeout(() => say('🟢 Algo se agita en la gruta...', '#9aff9a', true), 300);
  }
  function dslKingAnim(G, dt) {
    const A = G.ksA; A.t += dt; let n = 0; for (const b of A.bl) if (A.t >= b.ta) n++;
    if (n > A.n) { A.n = n; dsSnd('bonk'); burst(DSL_CX, DSL_CY, 8, [90, 230, 110]); shake = Math.max(shake, .25); }
    if (!A.boom && A.t >= 3.3) { A.boom = true; dsSnd('crack'); shake = 1; burst(DSL_CX, DSL_CY - 10, 40, [120, 255, 150]); }
    if (A.t >= 4.4) { const h = dgSpawn('ks', DSL_CX, DSL_CY, false); h.ws = 'intro'; h.wt = 0; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; G.ksA = null; setTimeout(() => say('👑 ¡King Slime!', '#9aff9a', true), 200); }
  }
  function dslBossAI(h, dt) { // slow and huge: a bump, goo balls from afar, a leap that shakes the floor and, hurt, he spits out small slimes (that fuse again)
    const G = city.gb, t = dgTarget(h), K = DG_K.ks; h.wt += dt; h.cdS = (h.cdS === undefined ? 3 : h.cdS) - dt; h.cdL = (h.cdL === undefined ? 6.5 : h.cdL) - dt; h.cdC = (h.cdC === undefined ? 5 : h.cdC) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.2) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws === 'walk' || h.ws === 'spitW' || h.ws === 'bumpW' || h.ws === 'slamW') h.face = dx < 0 ? -1 : 1;
    switch (h.ws) {
      case 'walk': { const want = dist > 40 ? 1 : dist < 24 ? -.3 : 0, orb = Math.sin(h.t * 1.3) * .4; dsMove(h, (ux * want * K.sp * rage - uy * orb * K.sp * .6) * dt, (uy * want * K.sp * rage + ux * orb * K.sp * .6) * dt); h.walk = true;
        if (h.cdA <= 0 && dist < 62) { h.ws = 'bumpW'; h.wt = 0; h.hit = false; dsSnd('warn'); }
        else if (h.cdS <= 0 && dist > 70 && dist < 300) { h.ws = 'spitW'; h.wt = 0; dsSnd('warn'); }
        else if (h.cdL <= 0 && dist > 55) { h.ws = 'slamW'; h.wt = 0; h.lx0 = h.x; h.ly0 = h.y; h.lx1 = Math.max(34 * 32, Math.min(59 * 32, t.x - ux * 12)); h.ly1 = Math.max(2 * 32, Math.min(6.6 * 32, t.y)); dsSnd('warn'); }
        else if (h.hp < h.maxHp * .6 && h.cdC <= 0) { h.ws = 'callW'; h.wt = 0; dsSnd('warn'); }
        break; }
      case 'bumpW': h.walk = false; if (h.wt > .55 / rage) { h.ws = 'bump'; h.wt = 0; dsSnd('swish'); } break;
      case 'bump': if (!h.hit && h.wt > .08) { h.hit = true; shake = Math.max(shake, .35); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 70) dgHit(tt, K.dmg, h); } if (h.wt > .34) { h.ws = 'walk'; h.wt = 0; h.cdA = 1.5 / rage; } break;
      case 'spitW': h.walk = false; if (h.wt > .7) { for (const a of [-.3, 0, .3]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 24, y: h.y - 14, vx: Math.cos(ang) * 105, vy: Math.sin(ang) * 105, t: 0, rot: 0, venom: true, col: '#6aef7a', dmg: K.dmg * .7 }); } dsSnd('swish'); h.ws = 'rec'; h.wt = 0; h.cdS = 4 / rage; } break;
      case 'rec': h.walk = false; if (h.wt > .4) { h.ws = 'walk'; h.wt = 0; } break;
      case 'slamW': h.walk = false; if (h.wt > .6) { h.ws = 'slam'; h.wt = 0; dsSnd('swish'); } break;
      case 'slam': { const k = Math.min(1, h.wt / .7); h.x = h.lx0 + (h.lx1 - h.lx0) * k; h.y = h.ly0 + (h.ly1 - h.ly0) * k; h.air = Math.sin(k * Math.PI) * 34; if (k >= 1) { h.air = 0; h.ws = 'walk'; h.wt = 0; h.cdL = 7 / rage + Math.random() * 1.5; shake = Math.max(shake, .9); dsSnd('crack'); (G.rings = G.rings || []).push({ x: h.x, y: h.y + 4, t: 0 }); burst(h.x, h.y + 4, 24, [90, 230, 110]); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 76) dgHit(tt, K.dmg * 1.3, h); } break; }
      case 'callW': h.walk = false; if (h.wt > .9) { for (let i = 0; i < 3; i++) { const q = dgSpawn('sl', h.x + (i - 1) * 46, h.y + 26 + (i % 2) * 12, true); q.ws = 'rise'; q.wt = -i * .2; q.untouchable = true; } burst(h.x, h.y, 18, [90, 230, 110]); shake = Math.max(shake, .4); h.ws = 'walk'; h.wt = 0; h.cdC = 16; } break;
    }
  }
  function dslWorld(time) { // (the rank sigil of the dungeon, then the cutscene of the slimes melting into the king)
    dgWorld(time); const G = city && city.gb; if (!G || !G.ksA) return; const A = G.ksA, T = A.t, cx = DSL_CX, cy = DSL_CY + 6, ez = p => p * p * (3 - 2 * p);
    for (const b of A.bl) { if (T >= b.ta) continue; const p = ez(Math.max(0, Math.min(1, (T - (b.ta - 1.1)) / 1.1))), bx = b.x0 + (cx - b.x0) * p, by = b.y0 + (cy - b.y0) * p - Math.abs(Math.sin(T * 7 + b.ph)) * 9 * (1 - p * .6); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(bx, b.y0 + (cy - b.y0) * p + 8, 9, 3, 0, 0, 6.3); ctx.fill(); ctx.restore(); dslBlob(bx, by, 1, { k: 'sl', t: T + b.ph, face: cx > bx ? 1 : -1, alpha: Math.min(1, T / .6) }); }
    if (A.n > 0) {
      const last = A.bl.filter(b => T >= b.ta).reduce((m, b) => Math.max(m, b.ta), 0), pulse = Math.max(0, 1 - (T - last) / .3), sc = 1 + A.n * .32, swell = T > 3 ? Math.sin((T - 3) * 22) * .06 * Math.min(1, (3.9 - T) * 3) : 0;
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(cx, cy + 8 * sc, 10 * sc, 3 * sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
      dslBlob(cx, cy, sc * (1 + swell), { k: T > 3.3 ? 'ks' : 'sl', t: T, sx: pulse * .25, inner: Math.min(4, A.n), flash: T > 3.3 && T < 3.45, crown: T >= 3.6 ? Math.max(0, (4.1 - T) * 90) : undefined, alpha: 1 });
    }
    if (T > 3.3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = Math.min(1, (T - 3.3) / .8); ctx.strokeStyle = `rgba(160,255,180,${1 - k})`; ctx.lineWidth = 5 * (1 - k) + 1; ctx.beginPath(); ctx.ellipse(cx, cy + 6, 150 * k, 60 * k, 0, 0, 6.3); ctx.stroke(); ctx.restore(); }
    if (T > 3.9) { ctx.save(); ctx.globalAlpha = Math.min(1, (T - 3.9) * 2.5); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 22px Georgia, serif'; ctx.lineWidth = 4; ctx.strokeStyle = '#0a2a10'; ctx.fillStyle = '#ffd24a'; ctx.strokeText('👑 KING SLIME', cx, cy - 118); ctx.fillText('👑 KING SLIME', cx, cy - 118); ctx.restore(); }
  }
  function dslGround(time) { // the drains of the walls: they shake and drip, then burst open with goo
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0; ctx.translate(sh, 0); ctx.fillStyle = a.st === 'warn' ? '#4ac45e' : '#1e5a2a'; ctx.fillRect(px - 44, py - 14, 88, 28); ctx.strokeStyle = '#0a1a10'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(px + i * 12, py - 14); ctx.lineTo(px + i * 12, py + 14); ctx.stroke(); } ctx.strokeRect(px - 44, py - 14, 88, 28); if (a.st === 'warn') { ctx.fillStyle = 'rgba(160,255,170,.8)'; for (let i = -2; i <= 2; i++) ctx.fillRect(px + i * 16 - 1, py + 14 + Math.random() * 8, 2.4, 5); } }
      else { ctx.fillStyle = '#34b050'; ctx.beginPath(); ctx.ellipse(px, py, 42, 13, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#9af0a8'; ctx.beginPath(); ctx.ellipse(px, py, 22 + Math.sin(time * 3) * 2, 6, 0, 0, 6.3); ctx.fill(); }
      ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const wx of [10, 20, 31, 41, 54]) { const g = ctx.createRadialGradient(wx * 32, 4 * 32, 4, wx * 32, 4 * 32, 90); g.addColorStop(0, `rgba(90,255,140,${.1 + .03 * Math.sin(time * 2 + wx)})`); g.addColorStop(1, 'rgba(60,255,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(wx * 32, 4 * 32, 90, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  registerMap({ id: 'dslime', challenge: true, hidden: true, name: 'La gruta de los slimes', label: 'La gruta de los slimes', ico: '🟢', boss: 'King Slime', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DSL_MAP, paint: m => dslPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '🟢 La gruta de los slimes', bg: '#040a06',
    torches: () => [[4, 1.9], [10.5, 1.9], [17, 7.1], [24, 1.9], [30, 7.1], [37, 1.9], [43, 7.1], [49.4, 1.9], [49.4, 7.1], [52, 1.5], [60, 1.5], [52, 7.5], [60, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(4,14,8,.7)', onEnter: () => dgEnter(), update: dt => { dgUpdate(dt); dslUpdate(dt); }, drawGround: t => dslGround(t), drawWorld: t => dslWorld(t), drawHud: top => dgHud(top) });
