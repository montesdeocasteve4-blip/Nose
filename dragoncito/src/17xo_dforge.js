  // ===== La forja de los golems (a mission of the guild, rank E): a hall of black stone with rivers of lava. Stone golems march down the hall and climb out of the lava grates in the walls; at the end stands Ferrox, the golem of the forge =====
  const DFO_COLS = 62, DFO_END = 50.6;
  const DFO_AMB = [{ x: 8, s: 't' }, { x: 13, s: 'b' }, { x: 18, s: 't' }, { x: 18, s: 'b' }, { x: 24, s: 'b' }, { x: 29, s: 't' }, { x: 29, s: 'b' }, { x: 35, s: 't' }, { x: 40, s: 'b' }, { x: 44, s: 't' }, { x: 44, s: 'b' }]; // the grates in the walls (3 wide)
  const DFO_EVENTS = [{ x: 5.5, k: 'front', n: 3 }, { x: 7.8, k: 'amb', a: [0] }, { x: 11, k: 'front', n: 3 }, { x: 12.2, k: 'amb', a: [1] }, { x: 16.5, k: 'amb', a: [2, 3] }, { x: 21, k: 'front', n: 3 }, { x: 22.8, k: 'amb', a: [4] }, { x: 27.5, k: 'amb', a: [5, 6] }, { x: 31.5, k: 'front', n: 4 }, { x: 33.6, k: 'amb', a: [7] }, { x: 38, k: 'amb', a: [8] }, { x: 42.4, k: 'amb', a: [9, 10] }, { x: 46, k: 'front', n: 4 }, { x: 47.6, k: 'boss' }];
  const DFO_CFG = { amb: DFO_AMB, events: DFO_EVENTS, boss: 'fx', bossName: 'Ferrox · El gólem de la forja', title: '🌋 La forja de los golems · Misión rango E', mission: 'forja', lvl: 20, k: 0.62, weapon: 'maillo', reward: 80, xpMul: 5.5, front: 'gm', endX: DFO_END, win: 'Ferrox se desploma en un montón de piedras al rojo. La forja se apaga... y nadie sospecha del detective.' };
  Object.assign(DG_K, { gm: { hp: 13, dmg: 1.05, sp: 38, r: 9, sc: 1.2 }, fx: { hp: 80, dmg: .85, sp: 32, r: 26, sc: 2 } }); // (rank E: tougher and slower than the frogs, with a boss that hits from afar)
  const DFO_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DFO_COLS).fill('#'));
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    put(0, 3, 0, 5, '.'); put(1, 2, 49, 6, '.'); put(50, 1, 60, 7, '.');
    for (const a of DFO_AMB) put(a.x, a.s === 't' ? 1 : 7, a.x + 2, a.s === 't' ? 1 : 7, '.');
    for (const [x, y] of [[4, 2], [10, 6], [15, 2], [21, 6], [26, 2], [32, 6], [37, 2], [42, 6], [47, 2], [47, 6], [8, 4], [14, 4], [20, 3], [27, 5], [34, 3], [41, 4], [52, 2], [52, 6], [58, 4]]) g[y][x] = 'o'; // (anvils and slag piles: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dfoPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) {
        const b = 40 + Math.floor(h * 12); m.fillStyle = `rgb(${b + 6},${b},${b - 4})`; m.fillRect(px, py, T, T); m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1);
        if (h > .84) { m.strokeStyle = 'rgba(255,120,30,.55)'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(px + 4, py + 6); m.lineTo(px + 14, py + 14); m.lineTo(px + 10, py + 24); m.lineTo(px + 24, py + 28); m.stroke(); }
      } else {
        m.fillStyle = '#1c1816'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 5; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#26201c' : '#141010'; m.beginPath(); m.ellipse(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 4 + q * 7, 3 + q * 5, hash(k, y), 0, 6.3); m.fill(); }
        if (hash(x, y * 9) > .86) { m.strokeStyle = 'rgba(255,110,30,.5)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(px + 6, py); m.lineTo(px + 12, py + 12); m.lineTo(px + 8, py + 22); m.lineTo(px + 16, py + 31); m.stroke(); }
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T, anvil = hash(x, y) > .5; m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px + 16, py + 26, 13, 4, 0, 0, 6.3); m.fill(); m.strokeStyle = '#0a0808'; m.lineWidth = 1.4;
      if (anvil) { m.fillStyle = '#4a4a54'; m.fillRect(px + 9, py + 18, 14, 8); m.strokeRect(px + 9, py + 18, 14, 8); m.beginPath(); m.moveTo(px + 4, py + 12); m.lineTo(px + 28, py + 12); m.lineTo(px + 22, py + 18); m.lineTo(px + 10, py + 18); m.closePath(); m.fill(); m.stroke(); m.fillStyle = 'rgba(255,255,255,.2)'; m.fillRect(px + 6, py + 12.6, 18, 1.6); }
      else for (const [ox, oy, r, c] of [[10, 20, 8, '#3a3230'], [21, 21, 7, '#2e2826'], [15, 14, 7, '#4a403c']]) { m.fillStyle = c; m.beginPath(); m.ellipse(px + ox, py + oy, r, r * .8, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = 'rgba(255,120,30,.55)'; m.fillRect(px + ox - 2, py + oy - 1, 3, 2); } }
    for (const a of DFO_AMB) { m.fillStyle = 'rgba(0,0,0,.5)'; m.fillRect(a.x * T, (a.s === 't' ? 1 : 7) * T, 3 * T, T); }
    const gr = m.createLinearGradient(0, 0, 4 * T, 0); gr.addColorStop(0, 'rgba(255,170,90,.3)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); m.fillStyle = gr; m.fillRect(0, 2 * T, 4 * T, 5 * T);
    // the forge: a lava pool with a great anvil of black iron in the middle
    m.fillStyle = '#7a2208'; m.strokeStyle = '#1a0804'; m.lineWidth = 3; m.beginPath(); m.ellipse(56 * T, 4 * T, 3.6 * T, 2.8 * T, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#e8601a'; m.beginPath(); m.ellipse(56 * T, 4 * T, 2.6 * T, 2 * T, 0, 0, 6.3); m.fill(); m.fillStyle = '#ffc040'; m.beginPath(); m.ellipse(56 * T, 4 * T, 1.4 * T, 1 * T, 0, 0, 6.3); m.fill();
    m.fillStyle = '#3a3a46'; m.strokeStyle = '#0a0a10'; m.lineWidth = 2; m.fillRect(57.2 * T, 3.3 * T, 1.8 * T, 1.4 * T); m.strokeRect(57.2 * T, 3.3 * T, 1.8 * T, 1.4 * T); m.beginPath(); m.moveTo(56.8 * T, 3.3 * T); m.lineTo(59.4 * T, 3.3 * T); m.lineTo(58.8 * T, 2.8 * T); m.lineTo(57.4 * T, 2.8 * T); m.closePath(); m.fill(); m.stroke();
  }
  // ---------- the golem ----------
  function dfoGolem(x, y, sc, o) {
    const st = o.flash ? '#fff' : '#6a645e', dk = o.flash ? '#fff' : '#3c3834', lv = o.flash ? '#fff' : '#ff7a20', ol = '#0e0a08', bob = o.walk ? Math.abs(Math.sin(o.t * 6)) * 1.4 : 0, sw = o.sw || 0;
    ctx.save(); ctx.translate(x, y - bob); ctx.scale((o.face || 1) * sc, sc); if (o.lying) { ctx.translate(0, 5); ctx.rotate(1.2); } ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = ol; ctx.lineWidth = 1.2;
    ctx.fillStyle = dk; ctx.fillRect(-5, 4, 4, 6); ctx.strokeRect(-5, 4, 4, 6); ctx.fillRect(1, 4, 4, 6); ctx.strokeRect(1, 4, 4, 6); // legs
    ctx.fillStyle = st; ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-9, -8); ctx.lineTo(-4, -11); ctx.lineTo(5, -11); ctx.lineTo(9, -7); ctx.lineTo(8, 4); ctx.closePath(); ctx.fill(); ctx.stroke(); // body
    ctx.strokeStyle = lv; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(-1, -3); ctx.lineTo(-5, 1); ctx.moveTo(3, -9); ctx.lineTo(2, -4); ctx.lineTo(6, 0); ctx.stroke(); ctx.strokeStyle = ol; ctx.lineWidth = 1.2; // glowing cracks
    ctx.fillStyle = dk; ctx.beginPath(); ctx.moveTo(-3, -11); ctx.lineTo(-4, -16); ctx.lineTo(5, -16); ctx.lineTo(4, -11); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = lv; ctx.fillRect(-2.4, -14, 2, 1.6); ctx.fillRect(1.4, -14, 2, 1.6); // head with eyes
    ctx.save(); ctx.translate(7, -8); ctx.rotate(sw * .9); ctx.fillStyle = st; ctx.fillRect(0, -2, 5, 11); ctx.strokeRect(0, -2, 5, 11); ctx.fillStyle = dk; ctx.beginPath(); ctx.arc(2.5, 10, 3.6, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.restore(); // the arm that hits
    ctx.fillStyle = st; ctx.fillRect(-12, -8, 4, 11); ctx.strokeRect(-12, -8, 4, 11); ctx.fillStyle = dk; ctx.beginPath(); ctx.arc(-10, 4, 3.2, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function dfoBoss(h, sc, o) { // Ferrox: a hulking iron golem with a furnace in the chest and a huge hammer
    const iron = o.flash ? '#fff' : o.rage ? '#5a4640' : '#4a4a56', dk = o.flash ? '#fff' : '#26262e', core = o.flash ? '#fff' : o.rage ? '#b8f4ff' : '#2ea8ff', ol = '#08080c', f = h.face || 1, air = o.air || 0, hm = o.hm || 0, pul = .5 + .5 * Math.sin((h.t || 0) * (o.rage ? 8 : 5)); ctx.shadowColor = core; // (the blue lines of the iron pulse: they glow brighter and dimmer)
    ctx.save(); ctx.translate(h.x, h.y - air); ctx.scale(f * sc, sc); if (o.dead) { ctx.translate(0, 6); ctx.rotate(.4); } ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = ol; ctx.lineWidth = 1.2;
    ctx.fillStyle = dk; ctx.fillRect(-8, 3, 6, 8); ctx.strokeRect(-8, 3, 6, 8); ctx.fillRect(2, 3, 6, 8); ctx.strokeRect(2, 3, 6, 8);
    ctx.fillStyle = iron; ctx.beginPath(); ctx.moveTo(-12, 4); ctx.lineTo(-14, -9); ctx.lineTo(-6, -14); ctx.lineTo(7, -14); ctx.lineTo(14, -9); ctx.lineTo(12, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 3 + pul * 14; ctx.fillStyle = core; ctx.globalAlpha = .55 + pul * .45; ctx.beginPath(); ctx.arc(0, -4, 3.6 + pul * 1.6, 0, 6.3); ctx.fill(); ctx.strokeStyle = core; ctx.lineWidth = 1.2 + pul * .8; ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(-6, -2); ctx.lineTo(-9, 2); ctx.moveTo(10, -9); ctx.lineTo(7, -3); ctx.moveTo(-3, 3); ctx.lineTo(0, 1); ctx.lineTo(4, 3.4); ctx.stroke(); ctx.globalAlpha = 1; ctx.shadowBlur = 0; ctx.strokeStyle = ol; ctx.lineWidth = 1.2;
    ctx.fillStyle = dk; ctx.beginPath(); ctx.moveTo(-5, -14); ctx.lineTo(-6, -20); ctx.lineTo(7, -20); ctx.lineTo(6, -14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 2 + pul * 8; ctx.fillStyle = core; ctx.fillRect(-3.4, -18, 2.6, 2); ctx.fillRect(1.4, -18, 2.6, 2); ctx.shadowBlur = 0;
    ctx.fillStyle = iron; ctx.fillRect(-18, -11, 6, 14); ctx.strokeRect(-18, -11, 6, 14); ctx.fillStyle = dk; ctx.beginPath(); ctx.arc(-15, 5, 4, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(13, -9); ctx.rotate(-1.2 + hm * 2.2); ctx.fillStyle = iron; ctx.fillRect(-2.6, -2, 5.4, 14); ctx.strokeRect(-2.6, -2, 5.4, 14); ctx.fillStyle = '#5a3a1c'; ctx.fillRect(-1.2, 12, 2.4, 16); ctx.fillStyle = dk; ctx.fillRect(-7, 26, 14, 9); ctx.strokeRect(-7, 26, 14, 9); ctx.shadowBlur = 2 + pul * 8; ctx.fillStyle = core; ctx.fillRect(-6, 27, 12, 1.6); ctx.shadowBlur = 0; ctx.restore(); // the hammer
    ctx.restore();
  }
  function dfoDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y, K = DG_K[h.dgg], dead = h.state === 'dead', boss = h.dgg === 'fx';
    if (h.ws === 'rise') { const k = Math.max(0, Math.min(1, h.wt / .9)); ctx.save(); ctx.fillStyle = '#e8601a'; ctx.beginPath(); ctx.ellipse(x, y + 8, 14 * (1 - k * .3), 4.6, 0, 0, 6.3); ctx.fill(); ctx.beginPath(); ctx.rect(x - 20, y - 26, 40, 35); ctx.clip(); ctx.globalAlpha = Math.min(1, k * 1.6); dfoGolem(x, y + (1 - k) * 14, K.sc, { face: h.face, t: h.t }); ctx.restore(); return; }
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y + 10 * K.sc, (boss ? 16 : 9) * K.sc, 3 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.save(); if (dead) ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.4); if (boss && h.ws === 'die' && Math.sin(h.lt * 40) > 0) ctx.translate((Math.random() - .5) * 3, 0);
    if (boss) dfoBoss(h, K.sc, { flash: h.hurtFlash > 0, dead: h.ws === 'die', rage: h.hp < h.maxHp * .5, air: h.ws === 'leap' ? Math.sin(Math.min(1, h.wt / .7) * Math.PI) * 28 : 0, hm: h.ws === 'swatW' ? -Math.min(1, h.wt / .6) * .4 : h.ws === 'swat' ? Math.min(1, h.wt / .12) : h.ws === 'leapW' ? -.4 : 0 });
    else dfoGolem(x, y, K.sc, { face: h.face, walk: !!h.walk && h.ws === 'walk', t: h.t * 1.4, flash: h.hurtFlash > 0, lying: dead, sw: h.sw });
    ctx.restore();
    if (!dead && !boss && h.hp < h.maxHp) { const bw = 20; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 22, bw, 2.6); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 22, bw * Math.max(0, h.hp / h.maxHp), 2.6); }
    if (h.burn > 0 && !dead) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 8 * K.sc, 8 * K.sc, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  // ---------- the boss ----------
  function dfoBossStart() {
    const G = city.gb; if (G.boss) return; const h = dgSpawn('fx', 56 * 32, 4 * 32, false); h.ws = 'intro'; h.untouchable = true; h.intro = true; G.boss = h; G.bossT = 0; cine = { t: 0, x: 52 * 32, y: 4 * 32, len: 3 }; dsSnd('crack'); shake = 1;
    setTimeout(() => say('🔨 ¡Ferrox, el gólem de la forja!', '#ffb06a', true), 400);
  }
  function dfoBossAI(h, dt) { // slow and heavy: a hammer blow, a slag volley from afar, a charge you can see coming, a leap that shakes the floor and, hurt, he calls golems out of the lava
    const G = city.gb, t = dgTarget(h), K = DG_K.fx; h.wt += dt; h.cdS = (h.cdS === undefined ? 3.5 : h.cdS) - dt; h.cdH = (h.cdH === undefined ? 5.5 : h.cdH) - dt; h.cdL = (h.cdL === undefined ? 8 : h.cdL) - dt; h.cdC = (h.cdC === undefined ? 0 : h.cdC) - dt;
    const rage = h.hp < h.maxHp * .5 ? 1.25 : 1; if (h.ws === 'intro') { h.walk = false; if (h.wt > 1.8) { h.ws = 'walk'; h.wt = 0; h.untouchable = false; h.intro = false; } return; } if (!t) return;
    const dx = t.x - h.x, dy = t.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws === 'walk' || h.ws === 'slagW' || h.ws === 'swatW' || h.ws === 'chW' || h.ws === 'leapW') h.face = dx < 0 ? -1 : 1;
    if (h.hp < h.maxHp * .5 && h.cdC <= 0 && h.ws === 'walk') { h.ws = 'callW'; h.wt = 0; dsSnd('crack'); }
    switch (h.ws) {
      case 'walk': { const want = dist > 44 ? 1 : dist < 28 ? -.3 : 0, orb = Math.sin(h.t * 1.5) * .45; dsMove(h, (ux * want * K.sp * rage - uy * orb * K.sp * .6) * dt, (uy * want * K.sp * rage + ux * orb * K.sp * .6) * dt); h.walk = true;
        if (h.cdA <= 0 && dist < 58) { h.ws = 'swatW'; h.wt = 0; h.hit = false; dsSnd('warn'); }
        else if (h.cdS <= 0 && dist > 60 && dist < 280) { h.ws = 'slagW'; h.wt = 0; dsSnd('warn'); }
        else if (h.cdH <= 0 && dist > 70) { h.ws = 'chW'; h.wt = 0; h.ca = Math.atan2(uy, ux); dsSnd('warn'); }
        else if (h.cdL <= 0 && dist > 60) { h.ws = 'leapW'; h.wt = 0; h.lx0 = h.x; h.ly0 = h.y; h.lx1 = Math.max(34 * 32, Math.min(59 * 32, t.x - ux * 14)); h.ly1 = Math.max(2 * 32, Math.min(6.6 * 32, t.y)); dsSnd('warn'); }
        break; }
      case 'swatW': h.walk = false; if (h.wt > .6 / rage) { h.ws = 'swat'; h.wt = 0; dsSnd('swish'); } break;
      case 'swat': if (!h.hit && h.wt > .08) { h.hit = true; shake = Math.max(shake, .35); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 64) dgHit(tt, K.dmg, h); } if (h.wt > .34) { h.ws = 'walk'; h.wt = 0; h.cdA = 1.6 / rage; } break;
      case 'slagW': h.walk = false; if (h.wt > .7) { for (const a of [-.32, 0, .32]) { const ang = Math.atan2(t.y - 6 - (h.y - 8), t.x - h.x) + a; G.proj.push({ x: h.x + h.face * 20, y: h.y - 12, vx: Math.cos(ang) * 100, vy: Math.sin(ang) * 100, t: 0, rot: 0, venom: true, col: '#ff8a2a', dmg: K.dmg * .7 }); } dsSnd('swish'); h.ws = 'rec'; h.wt = 0; h.cdS = 4.2 / rage; } break;
      case 'rec': h.walk = false; if (h.wt > .4) { h.ws = 'walk'; h.wt = 0; } break;
      case 'chW': h.walk = false; if (h.wt > .8 / rage) { h.ws = 'ch'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'ch': { const sp = 250; dsMove(h, Math.cos(h.ca) * sp * dt, Math.sin(h.ca) * sp * dt); h.walk = true; if (!h.hit) for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - 4 - h.y) < 34) { h.hit = true; dgHit(tt, K.dmg * 1.2, h); break; } if (h.wt > .55) { h.ws = 'rec'; h.wt = -.4; h.cdH = 6.5 / rage + Math.random() * 1.5; } break; } // (after a charge he is stuck a moment: the time to hit back)
      case 'leapW': h.walk = false; if (h.wt > .5) { h.ws = 'leap'; h.wt = 0; dsSnd('swish'); } break;
      case 'leap': { const k = Math.min(1, h.wt / .7); h.x = h.lx0 + (h.lx1 - h.lx0) * k; h.y = h.ly0 + (h.ly1 - h.ly0) * k; if (k >= 1) { h.ws = 'walk'; h.wt = 0; h.cdL = 7 / rage + Math.random() * 1.5; shake = Math.max(shake, .9); dsSnd('crack'); (G.rings = G.rings || []).push({ x: h.x, y: h.y + 4, t: 0 }); burst(h.x, h.y + 4, 24, [255, 140, 50]); for (const tt of [dragon].concat(G.al.filter(a => !a.dead))) if (!tt.dead && Math.hypot(tt.x - h.x, tt.y - h.y) < 72) dgHit(tt, K.dmg * 1.3, h); } break; }
      case 'callW': h.walk = false; if (h.wt > .9) { for (let i = 0; i < 2; i++) { const q = dgSpawn('gm', h.x + (i ? 1 : -1) * 50, h.y + (Math.random() - .5) * 50, true); q.ws = 'rise'; q.wt = -i * .2; q.untouchable = true; } burst(h.x, h.y, 18, [255, 140, 50]); shake = Math.max(shake, .4); h.ws = 'walk'; h.wt = 0; h.cdC = 22; } break;
    }
  }
  function dfoGround(time) { // the grates of the walls: they shake and glow, then burst open on the lava below
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, py = (a.s === 't' ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { const sh = a.st === 'warn' ? (Math.random() - .5) * 2.4 : 0; ctx.translate(sh, 0); ctx.fillStyle = a.st === 'warn' ? '#c0501a' : '#5a1c08'; ctx.fillRect(px - 44, py - 14, 88, 28); ctx.strokeStyle = '#1a1a20'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(px + i * 12, py - 14); ctx.lineTo(px + i * 12, py + 14); ctx.stroke(); } ctx.strokeRect(px - 44, py - 14, 88, 28); }
      else { ctx.fillStyle = '#e8601a'; ctx.beginPath(); ctx.ellipse(px, py, 42, 13, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#ffc040'; ctx.beginPath(); ctx.ellipse(px, py, 22 + Math.sin(time * 3) * 2, 6, 0, 0, 6.3); ctx.fill(); }
      ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const wx of [10, 20, 31, 41, 54]) { const g = ctx.createRadialGradient(wx * 32, 4 * 32, 4, wx * 32, 4 * 32, 90); g.addColorStop(0, `rgba(255,110,30,${.1 + .03 * Math.sin(time * 2 + wx)})`); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(wx * 32, 4 * 32, 90, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  registerMap({ id: 'dforge', challenge: true, hidden: true, name: 'La forja de los golems', label: 'La forja de los golems', ico: '🌋', boss: 'Ferrox', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DFO_MAP, paint: m => dfoPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '🌋 La forja de los golems', bg: '#0a0504',
    torches: () => [[4, 1.9], [10.5, 1.9], [17, 7.1], [24, 1.9], [30, 7.1], [37, 1.9], [43, 7.1], [49.4, 1.9], [49.4, 7.1], [52, 1.5], [60, 1.5], [52, 7.5], [60, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(14,5,2,.72)', onEnter: () => dgEnter(), update: dt => dgUpdate(dt), drawGround: t => dfoGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
