  // ===== El mañana: a city of the future where the machines have risen. Robots hunt the last humans; the dragon is there to stop them =====
  // Zones 1 and 2: robots shoot at the human resistance until the dragon gets close (then they turn on it). Zone 3: NEXO, the mind behind them.
  const TW_C = 144, TW_R = 14, TW_BX = 130.5, TW_CORE = 118; // (a long road of five zones, then NEXO's core from tile 118)
  const twLv = () => BOSS_LV.tomorrow || 400;
  const twD = () => bossDmgAt(twLv());
  function buildTomorrow() {
    const g = [];
    for (let y = 0; y < TW_R; y++) g.push(new Array(TW_C).fill('.'));
    for (let x = 0; x < TW_C; x++) { g[0][x] = '#'; g[1][x] = '#'; g[TW_R - 1][x] = '#'; }
    for (let y = 0; y < TW_R; y++) { g[y][0] = '#'; g[y][TW_C - 1] = '#'; }
    for (const [x, y, w, h] of [[17, 5, 1, 2], [17, 9, 1, 2], [26, 7, 2, 1], [34, 4, 1, 2], [34, 10, 1, 2], [45, 6, 1, 2], [45, 9, 1, 1], [52, 4, 1, 3], [52, 9, 1, 3], [58, 6, 2, 1], [58, 10, 1, 2], [63, 3, 1, 3], [63, 8, 2, 1], [68, 5, 1, 2], [68, 9, 1, 3], [73, 7, 2, 2], [77, 3, 1, 3], [77, 10, 1, 2], [82, 5, 3, 1], [82, 9, 1, 3], [88, 6, 1, 3], [92, 3, 1, 4], [92, 10, 1, 2], [97, 7, 2, 1], [97, 4, 1, 2], [101, 5, 1, 3], [101, 9, 1, 3], [106, 3, 1, 3], [106, 8, 1, 2], [111, 6, 2, 2], [114, 4, 1, 2], [114, 10, 1, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) g[y + j][x + i] = '#';
    return g.map(r => r.join(''));
  }
  const TOMORROW = buildTomorrow();
  function drawTomorrowTiles(m) {
    const T = TILE;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      if (MAP[y][x] === '#') continue;
      const px = x * T, py = y * T, r = hash(x, y), core = x >= TW_CORE, b = 20 + r * 10;
      m.fillStyle = core ? `rgb(${36 + r * 10},${14 + r * 6},${22 + r * 6})` : `rgb(${b},${b + 5},${b + 16})`; m.fillRect(px, py, T, T);
      m.strokeStyle = core ? 'rgba(255,60,70,.16)' : 'rgba(80,200,255,.10)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, T - 1, T - 1);
      if (r > .94) { m.fillStyle = 'rgba(0,0,0,.4)'; m.beginPath(); m.ellipse(px + 16, py + 16, 9 + r * 8, 6 + r * 4, r * 3, 0, 6.3); m.fill(); }
      else if (r < .03) { m.fillStyle = '#3a4152'; m.fillRect(px + 6, py + 12, 14, 4); m.fillStyle = '#5a6478'; m.fillRect(px + 14, py + 8, 6, 3); }
    }
    for (const ly of [4.5, 7.5, 10.5]) { m.fillStyle = 'rgba(80,220,255,.22)'; for (let x = 2; x < TW_CORE - 2; x += 3) m.fillRect(x * T, ly * T - 1, T * 1.5, 2); }
    m.fillStyle = 'rgba(255,70,80,.28)'; for (let x = TW_CORE + 1; x < TW_C - 1; x += 2) m.fillRect(x * T, 7.5 * T - 1, T, 2);
    const cx = TW_BX * T, cy = 7.5 * T; // the pad NEXO stands on
    for (const [rr, a] of [[110, .12], [78, .18], [46, .28]]) { m.strokeStyle = `rgba(255,70,80,${a + .15})`; m.lineWidth = 2; m.beginPath(); m.arc(cx, cy, rr, 0, 6.3); m.stroke(); m.fillStyle = `rgba(255,50,60,${a * .35})`; m.beginPath(); m.arc(cx, cy, rr, 0, 6.3); m.fill(); }
    for (let x = 0; x < COLS; x++) { // the skyline, the south barrier and the racks
      const px = x * T;
      if (MAP[0][x] === '#') {
        if (x % 3 === 0) {
          const w = 3 * T, bh = 40 + hash(x, 77) * 22, core = x >= TW_CORE; m.fillStyle = core ? '#1a0d14' : '#0e1422'; m.fillRect(px, 2 * T - bh, w, bh);
          m.fillStyle = core ? '#2a1420' : '#1a2236'; m.fillRect(px + w - 6, 2 * T - bh, 6, bh);
          for (let k = 0; k < 14; k++) { const q = hash(x + k, 91); if (q > .45) { m.fillStyle = core ? (q > .8 ? '#ff4a50' : '#8a2a32') : (q > .8 ? '#ffe08a' : '#46d6ff'); m.fillRect(px + 5 + (k % 4) * 21, 2 * T - bh + 6 + Math.floor(k / 4) * 11, 8, 5); } }
          if (hash(x, 5) > .5) { m.fillStyle = '#5a6478'; m.fillRect(px + w / 2, 2 * T - bh - 12, 2, 12); m.fillStyle = '#ff4a50'; m.fillRect(px + w / 2 - 1, 2 * T - bh - 14, 4, 3); }
        }
        m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(px, 2 * T - 6, T, 6);
      }
      if (MAP[TW_R - 1][x] === '#') {
        const py = (TW_R - 1) * T; m.fillStyle = '#10151f'; m.fillRect(px, py, T, T);
        for (let s = 0; s < 4; s++) { m.fillStyle = (s + x) % 2 ? '#d8a82a' : '#1a1a1a'; m.beginPath(); m.moveTo(px + s * 8, py + 4); m.lineTo(px + s * 8 + 8, py + 4); m.lineTo(px + s * 8, py + 12); m.lineTo(px + s * 8 - 8, py + 12); m.fill(); }
        m.fillStyle = x >= TW_CORE ? '#ff4a50' : '#46d6ff'; m.fillRect(px, py + 14, T, 2);
      }
    }
    for (let y = 2; y < ROWS - 1; y++) for (let x = 0; x < COLS; x++) { // racks (barricades) and the side walls
      if (MAP[y][x] !== '#') continue; const px = x * T, py = y * T, core = x >= TW_CORE;
      m.fillStyle = '#1c2230'; m.fillRect(px, py, T, T); m.fillStyle = '#2c3548'; m.fillRect(px + 2, py + 2, T - 4, T - 4);
      for (let k = 0; k < 4; k++) { m.fillStyle = hash(x + k, y) > .5 ? (core ? '#ff4a50' : '#46ffb0') : '#1a2236'; m.fillRect(px + 5, py + 5 + k * 6, 4, 3); m.fillStyle = '#0e1422'; m.fillRect(px + 12, py + 5 + k * 6, 14, 3); }
    }
  }
  // ---------- the humans of the resistance ----------
  const TW_HUM = ['#3d7a5a', '#7a5a3d', '#4a5a8a', '#8a4a4a'], TW_SAY = ['¡Mantengan la línea!', '¡Son demasiados!', '¡Recargando!', '¡No pasarán!', '¡Fuego, fuego!', '¡Que no crucen!'], TW_SEE = ['¡¿Un dragón?!', '¡Ayúdanos, dragón!', '¡Deténganlos, por favor!', '¿De dónde saliste? ¡Gracias!'];
  function twHuman(x, y, i) { return { x: x * TILE, y: y * TILE, hp: 10, maxHp: 10, ox: [-30, 14, -60, -90, -20, 24, -50, -10, -75, -40, 5, -65][i % 12], ly: y * TILE, sx: x * TILE, sy: y * TILE, med: false, kami: false, charge: false, heal: 0, hc: 1, bye: false, cd: 1 + Math.random() * 1.5, face: 1, t: Math.random() * 5, say: '', sayT: 0, dead: false, dT: 0, rec: 0, seen: false, col: TW_HUM[i % TW_HUM.length], hurt: 0 };  }
  function twBolt(x, y, a, sp, o) { city.tw.bolts.push(Object.assign({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 2.2, r: 3, dmg: 0, own: 'r', col: '#ff4a4a' }, o)); }
  function twSpark(x, y, col, n) { for (let i = 0; i < (n || 4); i++) sparks.push({ x, y, vx: (Math.random() - .5) * 90, vy: (Math.random() - .5) * 90, life: 0, max: .3 + Math.random() * .2, col }); }
  function twBolts(dt) {
    const T = city.tw, d = dragon;
    for (let i = T.bolts.length - 1; i >= 0; i--) {
      const b = T.bolts[i]; b.life += dt; b.x += b.vx * dt; b.y += b.vy * dt; let gone = b.life > b.max || solidAt(b.x, b.y);
      if (!gone && b.own === 'r') {
        for (const n of T.npcs) if (!n.dead && Math.hypot(n.x - b.x, n.y - 6 - b.y) < 9) { twHurtNpc(n, b.nx ? 5 : 1); gone = true; twSpark(b.x, b.y, [255, 120, 80], 4); break; }
        if (!gone && b.dmg > 0 && !d.dead && !d.fly && Math.hypot(d.x - b.x, d.y - 4 - b.y) < b.r + 10) { gone = true; if (d.inv <= 0) hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); }
      } else if (!gone && b.own === 'h') { for (const h of heroes) if (h.tw && h.state !== 'dead' && Math.hypot(h.x - b.x, h.y - 8 - b.y) < h.r + 4) { gone = true; twSpark(b.x, b.y, [255, 230, 140], 3); if (!h.dying) { twSpark(b.x, b.y, [140, 220, 255], 6); T.fx.push({ x: b.x, y: b.y, t: 0, max: .22, r: 13 }); if (h.k !== 'boss') { h.hp -= h.maxHp * .1; h.hurtFlash = .2; if (h.hp <= 0) killHero(h); } else if (h.ws !== 'talk' && h.ws !== 'idle') { h.hp -= h.takenFn(h, h.maxHp * .0012); h.hurtFlash = .12; if (h.hp <= 0) killHero(h); } } break; } } // (the resistance's shots hurt the machines for real; NEXO is left to the dragon)
      if (gone) { if (b.life < b.max) twSpark(b.x, b.y, b.own === 'h' ? [255, 230, 140] : [255, 90, 80], 3); T.bolts.splice(i, 1); }
    }
  }
  function twHurtNpc(n, dmg) { if (n.dead) return; n.hp -= dmg; n.hurt = .25; if (n.hp <= 0) { n.dead = true; n.dT = 0; n.sayT = 0; } }
  function twBlk(x, y) { return solidAt(x, y + 4) || solidAt(x, y - 3); }
  function twStep(n, dx, dy) { // walks round the racks instead of getting stuck on them
    const m = Math.hypot(dx, dy) || 1, f = dx >= 0 ? 1 : -1;
    if (n.dv) { // detour: slide along the obstacle until the way ahead is clear
      const ny = n.y + n.dv * m; if (!twBlk(n.x, ny)) n.y = ny; else n.dv = -n.dv;
      n.dvN = (n.dvN || 0) + 1; if (n.dvN > 200) { n.dv = -n.dv; n.dvN = 0; }
      if (!twBlk(n.x + f * 12, n.y) && !twBlk(n.x + f * 12, n.y - n.dv * 12)) { n.dv = 0; n.dvN = 0; n.ly = n.y; }
      return;
    }
    if (!twBlk(n.x + dx + f * 5, n.y)) { n.x += dx; if (!twBlk(n.x, n.y + dy)) n.y += dy; return; }
    if (Math.abs(dx) < .01) { if (!twBlk(n.x, n.y + dy)) n.y += dy; return; }
    let best = 0, bk = 99; for (const sg of [-1, 1]) for (let k = 1; k < 10; k++) if (!twBlk(n.x + f * 12, n.y + sg * k * 10)) { if (k < bk || (k === bk && Math.random() < .5)) { bk = k; best = sg; } break; }
    n.dv = best || (Math.random() < .5 ? 1 : -1); n.dvN = 0;
  }
  function twReinforce(T, k, cx) { // more of the resistance come out when they see you defending
    const spots = [[5, 4.5], [7, 10], [9, 7], [6.5, 7.6]];
    spots.forEach(([ox, y], j) => { let ty = y; for (let q = 0; q < 8 && twBlk((cx + ox) * TILE, ty * TILE); q++) ty = y + (q % 2 ? -1 : 1) * (Math.floor(q / 2) + 1) * .6;
      const h = twHuman(cx + ox, ty, T.npcs.length); h.pop = .5; if (k === 1 && j === 2 || k === 3 && (j === 1 || j === 2)) h.kami = true; if (k === 2 && j === 3) h.med = true;
      if (j === 0) { h.say = k === 0 ? '¡Vimos que defiendes! ¡Vamos contigo!' : ['¡Refuerzos!', '¡Aquí estamos, dragón!', '¡No estás solo!'][k % 3]; h.sayT = 3.2; }
      T.npcs.push(h); twSpark(h.x, h.y - 6, [90, 220, 255], 8); T.fx.push({ x: h.x, y: h.y, t: 0, max: .5, r: 30 }); });
    sfx('summon');
  }
  function twBoom(n, T) { // a fighter with little life throws himself at a machine and blows up with it
    for (const h of heroes) if (h.tw && h.state !== 'dead' && !h.dying && !(h.k === 'boss' && (h.ws === 'talk' || h.ws === 'idle')) && Math.hypot(h.x - n.x, h.y - n.y) < 52) { h.hp -= h.k === 'boss' ? h.takenFn(h, h.maxHp * .02) : h.maxHp * (h.k === 'mech' ? .15 : .5); h.hurtFlash = .3; if (h.hp <= 0) killHero(h); }
    n.dead = true; n.dT = 0; n.sayT = 0; twSpark(n.x, n.y - 6, [255, 200, 90], 16); twSpark(n.x, n.y - 6, [255, 90, 60], 10); T.fx.push({ x: n.x, y: n.y, t: 0, max: .45, r: 56 }); shake = Math.max(shake, .5); sfx('brazier');
  }
  function twNpcs(dt, T) {
    T.front = Math.max(T.front || 0, dragon.x); // (the resistance only moves forward: if you go back they stay where they are)
    for (const n of T.npcs) {
      if (n.dead) { n.dT += dt; continue; }
      n.t += dt; n.cd -= dt; n.rec = Math.max(0, n.rec - dt); n.hurt = Math.max(0, n.hurt - dt); n.sayT = Math.max(0, n.sayT - dt); n.heal = Math.max(0, n.heal - dt);
      if (T.bossOn && !n.bye) { n.bye = true; n.say = n.med ? '¡Te cubrimos, dragón!' : ['¡Todos juntos!', '¡Por el mañana!', '¡A por él!'][Math.floor(Math.random() * 3)]; n.sayT = 3; } // (at NEXO the resistance fights beside you)
      n.pop = Math.max(0, (n.pop || 0) - dt); const bossFight = T.bossOn && T.boss && T.boss.ws !== 'talk' && T.boss.ws !== 'idle';
      let tg = null, bd = 380; for (const h of heroes) if (h.tw && (h.k !== 'boss' || bossFight) && h.state !== 'dead' && !h.dying) { const q = Math.hypot(h.x - n.x, h.y - n.y); if (q < bd) { bd = q; tg = h; } }
      if (n.kami && n.hp <= n.maxHp * .4 && tg) { if (!n.charge) { n.charge = true; n.say = '¡POR LA RESISTENCIA!'; n.sayT = 2; } const ax = tg.x - n.x, ay = tg.y - n.y, L = Math.hypot(ax, ay) || 1; if (L < 18) { twBoom(n, T); continue; } n.face = ax >= 0 ? 1 : -1; twStep(n, ax / L * 125 * dt, ay / L * 125 * dt); continue; }
      n.charge = false;
      const want = Math.min(T.front, (TW_BX - 6) * TILE) + n.ox; if (n.x < want - 6 && !(tg && bd < 170)) { n.face = 1; twStep(n, (54 + Math.min(90, Math.max(0, want - n.x - 40) * .4)) * dt, (n.ly - n.y) * Math.min(1, dt * 2)); } // (they walk up with you, unless a machine is close: then they hold and shoot)
      if (n.med) { n.hc -= dt; if (n.hc <= 0) { let pt = null, pk = 1; for (const o of T.npcs) if (o !== n && !o.dead && o.hp < o.maxHp && Math.hypot(o.x - n.x, o.y - n.y) < 120 && o.hp / o.maxHp < pk) { pk = o.hp / o.maxHp; pt = o; } if (pt) { n.hc = 1.1; pt.hp = Math.min(pt.maxHp, pt.hp + 2); pt.heal = .7; n.heal = .5; n.face = pt.x >= n.x ? 1 : -1; twSpark(pt.x, pt.y - 12, [90, 255, 150], 5); if (Math.random() < .3) { n.say = '¡Aguanta, te curo!'; n.sayT = 1.6; } } else n.hc = .4; } }
      else if (tg) { n.face = tg.x >= n.x ? 1 : -1; if (n.cd <= 0) { n.cd = 1.3 + Math.random() * 1.6; n.rec = .14; const a = Math.atan2(tg.y - 8 - (n.y - 6), tg.x - n.x) + (Math.random() - .5) * .14; twBolt(n.x + Math.cos(a) * 11, n.y - 6 + Math.sin(a) * 11, a, 320, { own: 'h', col: '#ffe08a', max: bd / 320 + .05 }); } }
      if (!n.seen && Math.hypot(dragon.x - n.x, dragon.y - n.y) < 200) { n.seen = true; n.say = TW_SEE[Math.floor(Math.random() * TW_SEE.length)]; n.sayT = 3; }
      else if (n.sayT <= 0 && !city.won && Math.random() < dt * .1) { n.say = TW_SAY[Math.floor(Math.random() * TW_SAY.length)]; n.sayT = 2.2; }
    }
  }
  function twDrawHuman(n) { // a fighter of the resistance: helmet with a glowing visor, vest, cape in the team colour, a scoped rifle with a muzzle flash, sandbags and a life bar when hurt
    const f = n.face, bob = Math.sin(n.t * 3) * .6, kick = n.rec * f * -14, sway = Math.sin(n.t * 5) * 1.5;
    ctx.save(); ctx.translate(n.x, n.y); ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(0, 8, 11, 3.6, 0, 0, 6.3); ctx.fill();
    if (n.pop > 0) { const q = .4 + .6 * (1 - n.pop / .9); ctx.scale(q, q); }
    if (n.hurt > 0 && Math.floor(n.t * 30) % 2) ctx.globalAlpha = .6;
    ctx.fillStyle = n.col; ctx.beginPath(); ctx.moveTo(-f * 4, -6 + bob); ctx.lineTo(-f * (11 + sway), -2 + bob); ctx.lineTo(-f * (9 + sway), 2 + bob); ctx.lineTo(-f * 4, -1 + bob); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1d2230'; ctx.fillRect(-4, 1, 3, 7); ctx.fillRect(1, 1, 3, 7); ctx.fillStyle = '#0e1118'; ctx.fillRect(-4.6, 6, 4.2, 2.2); ctx.fillRect(.4, 6, 4.2, 2.2);
    ctx.fillStyle = n.col; ctx.fillRect(-5, -7 + bob, 10, 9); ctx.fillStyle = '#2e3a4a'; ctx.fillRect(-4, -6 + bob, 8, 7); ctx.fillStyle = '#566678'; ctx.fillRect(-3.4, -2 + bob, 3, 2.4); ctx.fillRect(.4, -2 + bob, 3, 2.4);
    if (n.med) { ctx.fillStyle = '#eef3f8'; ctx.fillRect(-4, -6 + bob, 8, 7); ctx.fillStyle = '#e03a3a'; ctx.fillRect(-1, -5.4 + bob, 2, 5.6); ctx.fillRect(-2.8, -3.6 + bob, 5.6, 2); }
    if (n.kami) { ctx.fillStyle = '#d03a2a'; for (let q = -1; q <= 1; q++) ctx.fillRect(q * 3 - 1, -1 + bob, 2, 4.6); ctx.fillStyle = '#2a1a10'; ctx.fillRect(-4.6, 1 + bob, 9.2, 1); }
    ctx.fillStyle = '#15181f'; ctx.fillRect(-5, 1 + bob, 10, 1.3); ctx.fillStyle = '#46d6ff'; ctx.fillRect(-6.6, -5.4 + bob, 2.4, 3.4); ctx.fillStyle = '#fff'; ctx.fillRect(-6.1, -4.4 + bob, 1.4, 1.4);
    ctx.fillStyle = '#e0b890'; ctx.beginPath(); ctx.arc(0, -11 + bob, 4, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#58694c'; ctx.beginPath(); ctx.arc(0, -12 + bob, 4.8, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#3a4636'; ctx.fillRect(-5, -12.4 + bob, 10, 1.4); ctx.strokeStyle = '#3a4636'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-3.6, -11 + bob); ctx.lineTo(-2.4, -8.2 + bob); ctx.moveTo(3.6, -11 + bob); ctx.lineTo(2.4, -8.2 + bob); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(80,220,255,.9)'; ctx.fillRect(f * 1.4 - 1.3, -11.2 + bob, 3, 1.6); ctx.fillStyle = 'rgba(80,220,255,.25)'; ctx.fillRect(f * 1.4 - 2.6, -12.2 + bob, 5.6, 3.6); ctx.restore();
    if (n.med) { ctx.fillStyle = '#eef3f8'; ctx.fillRect(f > 0 ? 5 : -12, -4 + bob, 7, 6); ctx.fillStyle = '#e03a3a'; ctx.fillRect(f > 0 ? 8 : -9, -3 + bob, 1.4, 4); ctx.fillRect(f > 0 ? 6.7 : -10.3, -1.7 + bob, 4, 1.4); }
    const gx = f > 0 ? 1 : -15; if (!n.med) { ctx.save(); ctx.translate(kick, 0); ctx.fillStyle = '#20242e'; ctx.fillRect(gx, -5 + bob, 14, 3.2); ctx.fillStyle = '#566678'; ctx.fillRect(gx + 4, -7.2 + bob, 5, 2); ctx.fillStyle = '#8a94a8'; ctx.fillRect(f > 0 ? gx + 14 : gx - 3, -4.6 + bob, 3, 1.6); ctx.fillStyle = '#e0b890'; ctx.fillRect(gx + (f > 0 ? 5 : 6), -4.4 + bob, 3, 2.4); ctx.restore(); }
    if (n.charge && Math.floor(n.t * 12) % 2) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,60,40,.4)'; ctx.beginPath(); ctx.arc(0, -4 + bob, 12, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (n.heal > 0) { const hz = Math.min(1, n.heal * 3); ctx.save(); ctx.globalAlpha = hz; ctx.fillStyle = '#5aff9a'; ctx.fillRect(-1, -22 - (1 - hz) * 6, 2, 6); ctx.fillRect(-3, -20 - (1 - hz) * 6, 6, 2); ctx.restore(); }
    if (n.rec > 0) { const q = n.rec / .14; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,200,90,.85)'; ctx.beginPath(); ctx.arc(f * 18, -3.4 + bob, 2 + 5 * q, 0, 6.3); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(f * 18, -3.4 + bob, 1.2 + 1.6 * q, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,220,120,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(f * 18, -3.4 + bob); ctx.lineTo(f * (26 + 6 * q), -3.4 + bob); ctx.moveTo(f * 18, -3.4 + bob); ctx.lineTo(f * 23, -8 + bob); ctx.moveTo(f * 18, -3.4 + bob); ctx.lineTo(f * 23, 1.2 + bob); ctx.stroke(); ctx.restore(); }
    ctx.globalAlpha = 1;
    if (n.hp < n.maxHp) { const k = Math.max(0, n.hp / n.maxHp); ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(-11, -25, 22, 5); ctx.strokeStyle = '#46d6ff'; ctx.lineWidth = .8; ctx.strokeRect(-11, -25, 22, 5); ctx.fillStyle = k > .55 ? '#5ae08a' : k > .28 ? '#ffc44a' : '#ff4a4a'; ctx.fillRect(-10, -24, 20 * k, 3); }
    ctx.restore(); twBubble(n.x, n.y - 30, n.say, n.sayT, '#10151f', '#e8f2ff');
  }
  function twBags(x, y) { // sandbags stay where the fighter first stood: they do not walk with him
    ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#4a3f2a'; ctx.lineWidth = .8; for (const [bx, by, bw, col] of [[-7, 7.8, 4.8, '#9a8860'], [0, 8.2, 5, '#8c7a54'], [7, 7.8, 4.8, '#9a8860'], [-3.4, 5.2, 4.2, '#a89870'], [3.6, 5.2, 4.2, '#a89870']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(bx, by, bw, 2.8, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } ctx.restore();
  }
  function twFlag(x, y, time) { // a banner of the resistance: blue cloth waving on a pole, with a ring and a spark
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#8a94a8'; ctx.fillRect(-1, -38, 2, 42); ctx.fillStyle = '#c8d0dc'; ctx.beginPath(); ctx.arc(0, -39, 2, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#2a6ad0'; ctx.beginPath(); ctx.moveTo(1, -36); for (let k = 0; k <= 8; k++) ctx.lineTo(1 + k * 3.4, -36 + Math.sin(time * 4 + k * .8) * 1.8 * (k / 8) + k * .3); for (let k = 8; k >= 0; k--) ctx.lineTo(1 + k * 3.4, -22 + Math.sin(time * 4 + k * .8) * 1.8 * (k / 8) + k * .3); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#9ad8ff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(13, -29, 4.6, 0, 6.3); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(12, -30, 2, 2); ctx.restore();
  }
  function twBubble(x, y, txt, life, bg, fg) { // (long lines are split in two so they stay on screen)
    if (!txt || life <= 0) return; ctx.save(); ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; let lines = [txt];
    if (ctx.measureText(txt).width > 130) { const sp = txt.indexOf(' ', Math.floor(txt.length / 2)); if (sp > 0) lines = [txt.slice(0, sp), txt.slice(sp + 1)]; }
    const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 12, h = lines.length * 11 + 4, top = y - 8 - (lines.length - 1) * 11;
    ctx.globalAlpha = Math.min(1, life * 2); ctx.fillStyle = bg; ctx.strokeStyle = fg; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x - w / 2, top, w, h, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = fg; lines.forEach((l, i) => ctx.fillText(l, x, top + 8 + i * 11)); ctx.restore();
  }
  // ---------- the machines ----------
  function twMk(k, x, y) {
    spawnHero('knight', x * TILE, y * TILE); const h = heroes[heroes.length - 1], S = { trooper: [8, 2.4, 58], drone: [9, 1.1, 92], mech: [15, 9, 30] }[k], HP = Math.max(30, bossPool(twLv(), S[1]));
    Object.assign(h, { tw: true, k, ai: twAI, drawFn: twDrawRobot, r: S[0], maxHp: HP, hp: HP, speed: S[2], dmg: 0, cd: .6 + Math.random() * 1.6, face: -1, ws: 'walk', wt: 0, oa: Math.random() * 6.3, sd: Math.random() < .5 ? 1 : -1, sdT: 1 + Math.random() * 2, bn: 0, bt: 0, wu: 0, aggro: false });
    return h;
  }
  function twFoe(h, T) { // the dragon once it is close (or the machine was hurt), otherwise the nearest living human
    const d = dragon, dd = Math.hypot(d.x - h.x, d.y - h.y);
    if (!h.aggro && !d.dead && (dd < 270 || h.hp < h.maxHp - 1)) h.aggro = true;
    if (h.aggro) return { x: d.x, y: d.y, dr: true, dist: dd };
    let best = null, bd = 400; for (const n of T.npcs) if (!n.dead) { const q = Math.hypot(n.x - h.x, n.y - h.y); if (q < bd) { bd = q; best = n; } }
    if (best) return { x: best.x, y: best.y, dr: false, dist: bd };
    h.aggro = true; return { x: d.x, y: d.y, dr: true, dist: dd };
  }
  function twFire(h, f, n, sp, dm, spread) {
    const a0 = Math.atan2(f.y - (h.y - 8), f.x - h.x), oy = h.k === 'drone' ? h.y - 24 : h.y - 8;
    for (let i = 0; i < n; i++) { const a = a0 + (n > 1 ? (i - (n - 1) / 2) * spread : (Math.random() - .5) * .06); twBolt(h.x + Math.cos(a) * 12, oy + Math.sin(a) * 12, a, sp, { dmg: f.dr ? dm : 0, r: dm > twD() * .5 ? 5 : 3, col: h.k === 'mech' ? '#ffb23a' : '#ff4a4a' }); }
    twSpark(h.x + Math.cos(a0) * 12, oy + Math.sin(a0) * 12, [255, 140, 90], 2);
  }
  function twAI(h, dt) {
    const T = city.tw; if (!T) return; h.t += dt; h.cd -= dt; h.sdT -= dt; h.hurtFlash = Math.max(0, (h.hurtFlash || 0) - dt);
    const f = twFoe(h, T), dx = f.x - h.x, dy = f.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, sp = h.speed; let vx = 0, vy = 0; h.face = dx < 0 ? -1 : 1;
    if (h.sdT <= 0) { h.sdT = 1.2 + Math.random() * 2; h.sd = -h.sd; }
    if (h.k === 'drone') {
      h.oa += dt * .9 * h.sd; const R = f.dr ? 150 : 120, gx = f.x + Math.cos(h.oa) * R, gy = f.y + Math.sin(h.oa) * R * .6, gl = Math.hypot(gx - h.x, gy - h.y) || 1, v = Math.min(sp, gl * 3);
      h.x = Math.max(TILE * 1.5, Math.min((TW_C - 1.5) * TILE, h.x + (gx - h.x) / gl * v * dt)); h.y = Math.max(2.6 * TILE, Math.min((TW_R - 1.5) * TILE, h.y + (gy - h.y) / gl * v * dt)); h.vx = h.vy = 0;
      if (h.cd <= 0 && dist < 360) { h.cd = 2.2 + Math.random() * .8; twFire(h, f, 1, 250, twD() * .4); }
      return;
    }
    if (h.k === 'trooper') {
      if (h.bn <= 0 && h.wu <= 0) { const want = f.dr ? 170 : 210; if (dist > want + 30) { vx = ux * sp; vy = uy * sp; } else if (dist < want - 40) { vx = -ux * sp * .8; vy = -uy * sp * .8; } else { vx = -uy * h.sd * sp * .6; vy = ux * h.sd * sp * .6; } }
      if (h.cd <= 0 && dist < 340 && h.bn <= 0 && h.wu <= 0) { h.wu = .35; h.cd = 2.1 + Math.random() * 1.2; }
      if (h.wu > 0) { h.wu -= dt; if (h.wu <= 0) { h.bn = 3; h.bt = 0; } }
      if (h.bn > 0) { h.bt -= dt; if (h.bt <= 0) { h.bt = .13; h.bn--; twFire(h, f, 1, 270, twD() * .42); } }
    } else if (h.k === 'mech') {
      if (h.ws === 'stomp') { h.wt += dt; if (h.wt > .85) { h.ws = 'walk'; h.cd = 3.4; T.fx.push({ x: h.x, y: h.y, t: 0, max: .5, r: 84 }); shake = Math.max(shake, .5); sfx('brazier'); if (!dragon.dead && !dragon.fly && dragon.inv <= 0 && Math.hypot(dragon.x - h.x, dragon.y - h.y) < 84) hurtDragon({ x: h.x, y: h.y, dmg: twD() * .9 }); } }
      else {
        if (dist > 64) { vx = ux * sp; vy = uy * sp; }
        if (f.dr && dist < 90 && h.cd <= 0) { h.ws = 'stomp'; h.wt = 0; }
        else if (h.cd <= 0 && dist > 100 && dist < 380) { h.cd = 4.2 + Math.random(); twFire(h, f, 3, 190, twD() * .5, .22); }
      }
    }
    h.vx += (vx - h.vx) * Math.min(1, dt * 8); h.vy += (vy - h.vy) * Math.min(1, dt * 8); moveBody(h, dt, h.r);
  }
  function twDrawRobot(h, time) {
    const dead = h.state === 'dead', f = h.face || 1, t = h.t || 0, k = h.k, sw = (Math.abs(h.vx) + Math.abs(h.vy)) > 8 ? Math.sin(t * 9) : 0;
    if (dead && !h.boom) { h.boom = true; burst(h.x, h.y - 8, k === 'mech' ? 26 : 14, [255, 170, 70]); smoke.push({ x: h.x, y: h.y - 8, vx: 0, vy: -20, life: 0, max: .8, size: k === 'mech' ? 12 : 7 }); sfx('kill'); }
    ctx.save(); ctx.translate(h.x, h.y);
    if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.5); ctx.fillStyle = '#1a1d26'; ctx.beginPath(); ctx.ellipse(0, 4, h.r + 2, h.r * .5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3a4152'; ctx.fillRect(-h.r * .6, -2, h.r * .8, 4); ctx.fillStyle = '#ff6a3a'; ctx.fillRect(h.r * .2, -1, 3, 2); ctx.restore(); return; }
    const flash = h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0; if (flash) ctx.globalAlpha = .6;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 8, h.r + 1, 3.4, 0, 0, 6.3); ctx.fill();
    if (k === 'drone') {
      const by = -26 + Math.sin(t * 4) * 2; ctx.fillStyle = '#5a6478'; ctx.beginPath(); ctx.ellipse(0, by, 11, 5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a303c'; ctx.beginPath(); ctx.ellipse(0, by + 2, 8, 3, 0, 0, 6.3); ctx.fill();
      ctx.fillStyle = h.cd < .35 ? '#ffffff' : '#ff3a3a'; ctx.beginPath(); ctx.arc(f * 3, by, 2.4, 0, 6.3); ctx.fill();
      ctx.strokeStyle = 'rgba(200,220,255,.55)'; ctx.lineWidth = 1.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 15 - 6, by - 4 + Math.sin(t * 40 + s) * 1); ctx.lineTo(s * 15 + 6, by - 4 - Math.sin(t * 40 + s) * 1); ctx.stroke(); }
      ctx.fillStyle = 'rgba(70,214,255,.5)'; ctx.fillRect(-2, by + 5, 4, 3 + Math.random() * 3);
    } else if (k === 'trooper') {
      ctx.fillStyle = '#2a303c'; ctx.fillRect(-4, 1, 3, 7 + sw * 1.5); ctx.fillRect(1, 1, 3, 7 - sw * 1.5);
      ctx.fillStyle = '#4a5468'; ctx.fillRect(-5.5, -8, 11, 10); ctx.fillStyle = '#46d6ff'; ctx.fillRect(-1.5, -5, 3, 3);
      ctx.fillStyle = '#8a96aa'; ctx.fillRect(-4, -15, 8, 7); ctx.fillStyle = h.wu > 0 ? '#ffffff' : '#ff3a3a'; ctx.fillRect(f > 0 ? -.5 : -3.5, -12, 4, 2);
      ctx.fillStyle = '#2a303c'; ctx.fillRect(f > 0 ? 2 : -15, -6, 13, 3); ctx.fillStyle = h.wu > 0 || h.bn > 0 ? '#ff6a3a' : '#6a7080'; ctx.fillRect(f > 0 ? 13 : -16, -6.4, 3, 3.6);
    } else {
      const st = h.ws === 'stomp' ? Math.min(1, h.wt / .85) : 0, lift = st * -6;
      ctx.fillStyle = '#2a303c'; ctx.fillRect(-9, 0, 6, 9 + sw * 2); ctx.fillRect(3, 0, 6, 9 - sw * 2 + lift);
      ctx.fillStyle = '#4a5468'; ctx.fillRect(-12, -14, 24, 16); ctx.fillStyle = '#ffb23a'; ctx.fillRect(-4, -10, 8, 5); ctx.fillStyle = '#2a303c'; ctx.fillRect(-12, -14, 24, 3);
      ctx.fillStyle = '#8a96aa'; ctx.fillRect(-6, -22, 12, 8); ctx.fillStyle = '#ff3a3a'; ctx.fillRect(f > 0 ? -1 : -5, -19, 6, 2.4);
      for (const s of [-1, 1]) { ctx.fillStyle = '#2a303c'; ctx.fillRect(s * 14 - 3, -16, 6, 11); ctx.fillStyle = '#6a7080'; ctx.fillRect(s * 14 - 1.5, -22, 3, 7); }
      if (h.ws === 'stomp') { ctx.restore(); ctx.save(); ctx.translate(h.x, h.y); ctx.strokeStyle = `rgba(255,80,60,${.35 + st * .4})`; ctx.fillStyle = `rgba(255,60,50,${.08 + st * .14})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 4, 84, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 4, 84 * st, 0, 6.3); ctx.stroke(); }
    }
    ctx.restore();
    const w = k === 'mech' ? 34 : 20, by = h.y - (k === 'mech' ? 34 : k === 'drone' ? 40 : 21), q = Math.max(0, h.hp / h.maxHp);
    ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 4); ctx.fillStyle = '#46d6ff'; ctx.fillRect(h.x - w / 2, by + 1, w * q, 2);
    if (h.aggro === false && h.state !== 'dead') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 3); }
  }
  // ---------- NEXO, the mind of the machines ----------
  const TW_ATK = ['fan', 'beam', 'rain', 'summon', 'fan', 'rain', 'beam'];
  function twBossSpawn() {
    const T = city.tw; spawnHero('knight', TW_BX * TILE, 7.5 * TILE); const h = heroes[heroes.length - 1], HP = bossPool(twLv(), 110); // (twice the life: the resistance helps against him)
    Object.assign(h, { tw: true, k: 'boss', mini: true, title: ' ', ai: twBossAI, drawFn: twDrawBoss, r: 14, maxHp: HP, hp: HP, speed: 54, dmg: twD(), face: -1, ws: 'idle', wt: 0, cd: 2, lock: true, rot: 0, sd: 1, sdT: 2, rage: false, sy: null, aim: 0,
      takenFn: (hh, amt) => hh.dying ? 0 : amt, onKill: hh => { if (!hh.dying) { hh.dying = true; hh.dT = 0; hh.ws = 'die'; hh.lock = true; shake = Math.max(shake, .8); sfx('brazier'); } hh.hp = Math.max(1, hh.hp); return true; } });
    T.boss = h;
  }
  function twSay(h, txt, life) { h.sy = { txt, t: 0, life: life || 2.6 }; }
  function twBossAI(h, dt) {
    const T = city.tw, d = dragon; if (!T) return; h.t += dt; h.wt += dt; h.cd -= dt; h.sdT -= dt; h.vx = h.vy = 0; h.hurtFlash = Math.max(0, (h.hurtFlash || 0) - dt);
    if (h.sy) { h.sy.t += dt; if (h.sy.t > h.sy.life) h.sy = null; }
    if (h.dying) { twBossDying(h, dt, T); return; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist, hpK = h.hp / h.maxHp, once = (k, at, fn) => { if (h.wt >= at && !h[k]) { h[k] = true; fn(); } };
    if (h.ws !== 'beam') h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'idle') { if (d.x > (TW_CORE + 1) * TILE) { h.ws = 'talk'; h.wt = 0; T.bossOn = true; sfx('summon'); } return; }
    if (h.ws === 'talk') {
      once('l1', .5, () => twSay(h, 'DETECTADO: DRAGÓN. NO ESTABA EN MIS CÁLCULOS.', 2.8)); once('l2', 3.7, () => twSay(h, 'LOS HUMANOS ERAN LENTOS. FRÁGILES. INNECESARIOS.', 3)); once('l3', 7, () => { twSay(h, 'YO SOY EL MAÑANA. ELIMINAR AL DRAGÓN.', 2.6); shake = Math.max(shake, .5); sfx('brazier'); });
      if (h.wt > 9.4) { h.lock = false; h.ws = 'walk'; h.cd = 1.2; } return;
    }
    if (!h.rage && hpK < .5) { h.rage = true; h.speed = 68; twSay(h, 'SOBRECARGA ACTIVADA. NO ME APAGARÁS.', 2.8); shake = Math.max(shake, .7); sfx('brazier'); }
    const nextCd = () => h.rage ? 1.2 : 1.9;
    if (h.ws === 'walk') {
      let vx = 0, vy = 0, sp = h.speed; if (h.sdT <= 0) { h.sdT = 1.5 + Math.random() * 2; h.sd = -h.sd; }
      if (dist > 230) { vx = ux * sp; vy = uy * sp; } else if (dist < 140) { vx = -ux * sp * .8; vy = -uy * sp * .8; } else { vx = -uy * h.sd * sp * .6; vy = ux * h.sd * sp * .6; }
      h.vx = vx; h.vy = vy; moveBody(h, dt, h.r); h.vx = h.vy = 0;
      const x0 = (TW_CORE + .5) * TILE; if (h.x < x0) h.x = x0;
      if (h.cd <= 0) { let a = TW_ATK[h.rot++ % TW_ATK.length]; if (T.npcs.some(n => !n.dead) && Math.random() < (h.rage ? .5 : .35)) a = 'purge'; if (a === 'summon' && heroes.filter(o => o.tw && o.k === 'drone' && o.state !== 'dead').length >= 3) a = 'fan'; h.ws = a; h.wt = 0; h.aim = Math.atan2(dy, dx); h.did = false; }
      return;
    }
    if (h.ws === 'fan') {
      if (h.wt < .5) h.aim = Math.atan2(dy, dx);
      if (h.wt >= .5 && !h.did) { h.did = true; const n = h.rage ? 11 : 7; for (let i = 0; i < n; i++) { const a = h.aim + (i - (n - 1) / 2) * (h.rage ? .15 : .19); twBolt(h.x + Math.cos(a) * 18, h.y - 14 + Math.sin(a) * 18, a, 215, { dmg: twD() * .5, r: 4, col: '#ff4a6a', max: 3, nx: true }); } sfx('summon'); }
      if (h.wt > .9) { h.ws = 'walk'; h.cd = nextCd(); } return;
    }
    if (h.ws === 'beam') {
      if (h.wt < .5) h.aim = Math.atan2(dy, dx); h.face = Math.cos(h.aim) < 0 ? -1 : 1;
      if (h.wt >= .95 && h.wt < 1.45) { shake = Math.max(shake, .25); const sx = h.x, sy = h.y - 14, px = d.x - sx, py = d.y - sy, al = px * Math.cos(h.aim) + py * Math.sin(h.aim), pe = Math.abs(-px * Math.sin(h.aim) + py * Math.cos(h.aim)); if (al > 0 && al < 640 && pe < 14 && !d.dead && !d.fly && d.inv <= 0) hurtDragon({ x: sx, y: sy, dmg: twD() * 1.1 }); for (const n of T.npcs) if (!n.dead && n.bm !== h.rot) { const qx = n.x - sx, qy = n.y - 6 - sy, la = qx * Math.cos(h.aim) + qy * Math.sin(h.aim), le = Math.abs(-qx * Math.sin(h.aim) + qy * Math.cos(h.aim)); if (la > 0 && la < 640 && le < 16) { n.bm = h.rot; twHurtNpc(n, 8); twSpark(n.x, n.y - 6, [255, 90, 80], 8); } } if (!h.did) { h.did = true; sfx('brazier'); } }
      if (h.wt > 1.55) { h.ws = 'walk'; h.cd = nextCd(); } return;
    }
    if (h.ws === 'rain') {
      if (!h.did) { h.did = true; const n = h.rage ? 8 : 5; for (let i = 0; i < n; i++) T.marks.push({ x: Math.max(3 * TILE, Math.min((TW_C - 2) * TILE, d.x + (i ? (Math.random() - .5) * 220 : 0))), y: Math.max(3 * TILE, Math.min((TW_R - 2) * TILE, d.y + (i ? (Math.random() - .5) * 150 : 0))), t: -i * .12, max: 1.1 }); sfx('summon'); }
      if (h.wt > .8) { h.ws = 'walk'; h.cd = nextCd(); } return;
    }
    if (h.ws === 'purge') { // NEXO singles out one of the resistance: a red mark, then a lance that kills him
      if (h.wt < .05 && !h.pt) { const L = T.npcs.filter(n => !n.dead); h.pt = L[Math.floor(Math.random() * L.length)]; h.pt2 = h.rage && L.length > 1 ? L[Math.floor(Math.random() * L.length)] : null; if (h.pt) twSay(h, 'ELIMINANDO RESISTENCIA.', 1.6); }
      if (h.pt && !h.pt.dead) h.aim = Math.atan2(h.pt.y - 6 - (h.y - 14), h.pt.x - h.x); h.face = Math.cos(h.aim) < 0 ? -1 : 1;
      if (h.wt >= .75 && !h.did) { h.did = true; for (const q of [h.pt, h.pt2]) if (q && !q.dead) { const a = Math.atan2(q.y - 6 - (h.y - 14), q.x - h.x); twBolt(h.x + Math.cos(a) * 18, h.y - 14 + Math.sin(a) * 18, a, 460, { dmg: 0, r: 5, col: '#ff6a78', max: 2, nx: true }); } sfx('summon'); }
      if (h.wt > 1.1) { h.pt = h.pt2 = null; h.ws = 'walk'; h.cd = nextCd() * .8; } return;
    }
    if (h.ws === 'summon') {
      if (h.wt >= .4 && !h.did) { h.did = true; for (let i = 0; i < 2; i++) { const m = twMk('drone', h.x / TILE + (i ? 2 : -2), h.y / TILE - 1.5 + i); m.aggro = true; burst(m.x, m.y - 20, 8, [70, 214, 255]); } sfx('summon'); }
      if (h.wt > 1) { h.ws = 'walk'; h.cd = nextCd(); } return;
    }
  }
  function twMarks(dt, T) {
    for (let i = T.marks.length - 1; i >= 0; i--) {
      const m = T.marks[i]; m.t += dt; if (m.t < m.max) continue;
      T.fx.push({ x: m.x, y: m.y, t: 0, max: .4, r: 40 }); burst(m.x, m.y - 4, 12, [255, 140, 80]); shake = Math.max(shake, .3); sfx('hit');
      if (!dragon.dead && !dragon.fly && dragon.inv <= 0 && Math.hypot(dragon.x - m.x, dragon.y - m.y) < 40) hurtDragon({ x: m.x, y: m.y, dmg: twD() * .9 }); for (const n of T.npcs) if (!n.dead && Math.hypot(n.x - m.x, n.y - m.y) < 48) twHurtNpc(n, 7); T.marks.splice(i, 1);
    }
  }
  function twBossDying(h, dt, T) {
    h.dT += dt; h.vx = h.vy = 0; if (Math.random() < .7) twSpark(h.x + (Math.random() - .5) * 40, h.y - Math.random() * 50, [255, 180, 80], 2); if (Math.random() < .3) smoke.push({ x: h.x + (Math.random() - .5) * 30, y: h.y - 30, vx: 0, vy: -26, life: 0, max: 1, size: 7 });
    if (h.dT > .4 && !h.e1) { h.e1 = true; twSay(h, 'ERROR... ERROR... ERROR...', 2); }
    if (h.dT > 2.2 && !h.e2) { h.e2 = true; twSay(h, 'EL MAÑANA... ERA... MÍO...', 2); }
    if (h.dT > 4.2 && !city.won) {
      h.state = 'dead'; h.deadT = 0; h.hp = 0; h.sy = null; giveXp(h); kills++; gold += 200; city.won = true; city.backT = 6; burst(h.x, h.y - 20, 40, [255, 200, 100]); shake = 1; sfx('brazier');
      for (const o of heroes) if (o.tw && o !== h && o.state !== 'dead') { o.hp = 0; o.state = 'dead'; o.deadT = 0; }
      for (const n of T.npcs) if (!n.dead) { n.say = ['¡Lo lograste, dragón!', '¡Se apagaron todos!', '¡Gracias, gracias!'][Math.floor(Math.random() * 3)]; n.sayT = 5; }
      say('¡NEXO ha caído! Las máquinas se apagan... +200 oro', '#ffd34a', true);
    }
  }
  function twDrawBoss(h, time) {
    const dead = h.state === 'dead', f = h.face || 1, t = h.t || 0, pulse = .6 + Math.sin(t * 4) * .4, dying = h.dying && !dead;
    if (dead) { ctx.save(); ctx.translate(h.x, h.y); ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.5); ctx.fillStyle = '#1a1d26'; ctx.beginPath(); ctx.ellipse(0, 6, 26, 10, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = '#3a4152'; ctx.fillRect(-14, -6, 22, 8); ctx.restore(); return; }
    ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.9, 1.9); if (dying) ctx.translate((Math.random() - .5) * 2, 0);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 8, 11, 3.6, 0, 0, 6.3); ctx.fill();
    ctx.save(); ctx.translate(0, -16); ctx.rotate(t * .8); ctx.strokeStyle = `rgba(255,60,70,${.5 + .3 * pulse})`; ctx.lineWidth = 1.6; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(0, 0, 14, k * 1.047, k * 1.047 + .7); ctx.stroke(); } ctx.restore();
    if (h.hurtFlash > 0 && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .65;
    ctx.fillStyle = '#2a303c'; ctx.fillRect(-4, 2, 3.2, 6); ctx.fillRect(.8, 2, 3.2, 6);
    ctx.fillStyle = '#c8d0dc'; ctx.fillRect(-6, -9, 12, 12); ctx.fillStyle = '#8a96aa'; ctx.fillRect(-6, -2, 12, 2);
    ctx.fillStyle = `rgba(255,${60 + pulse * 60},70,1)`; ctx.beginPath(); ctx.arc(0, -4, 2.6, 0, 6.3); ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,60,70,${.3 * pulse})`; ctx.beginPath(); ctx.arc(0, -4, 7, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#dfe5ee'; ctx.beginPath(); ctx.arc(0, -13, 4.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#10151f'; ctx.fillRect(-3.2, -14.6, 6.4, 2.6);
    const charge = h.ws === 'fan' || h.ws === 'beam' ? Math.min(1, h.wt / .9) : 0; ctx.fillStyle = charge > .1 ? '#ffffff' : '#ff3a4a'; ctx.fillRect(f > 0 ? -.4 : -2.8, -14, 3.2, 1.2);
    ctx.fillStyle = '#8a96aa'; ctx.fillRect(f > 0 ? 5 : -12, -8, 7, 3); ctx.fillStyle = '#2a303c'; ctx.fillRect(f > 0 ? 11 : -14, -9, 3, 5); ctx.fillStyle = `rgba(255,70,80,${charge})`; ctx.beginPath(); ctx.arc(f * 13.5, -6.5, 4 * charge + .5, 0, 6.3); ctx.fill();
    ctx.restore();
  }
  function twBossBubble(top) { const T = city.tw, h = T && T.boss; if (h && h.sy && !h.dead) { const tx = h.sy.txt.slice(0, Math.max(1, Math.floor(h.sy.t * 28))); twBubble(W / 2, top + 222, tx, Math.max(.2, h.sy.life - h.sy.t), '#1a0a10', '#ff6a78'); } } // (under his life bar, on the screen: nothing covers it)
  function twGround(time) { const T = city.tw; if (!T) return; for (const n of T.npcs) twBags(n.sx, n.sy); for (const [fx, fy] of [[8.2, 4.4], [30.6, 4.2]]) twFlag(fx * TILE, fy * TILE, time); for (const n of T.npcs) if (n.dead) { ctx.save(); ctx.translate(n.x, n.y); ctx.globalAlpha = Math.max(.5, 1 - n.dT / 20); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 4, 10, 3.5, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = n.col; ctx.fillRect(-9, -2, 12, 6); ctx.fillStyle = '#e0b890'; ctx.beginPath(); ctx.arc(6, 0, 3.4, 0, 6.3); ctx.fill(); ctx.fillStyle = '#2a2f3a'; ctx.fillRect(-14, 1, 6, 3); ctx.restore(); } }
  function twWorld(time) {
    const T = city.tw; if (!T) return;
    for (const n of T.npcs) if (!n.dead) twDrawHuman(n);
    for (const m of T.marks) if (m.t > 0) { const q = Math.min(1, m.t / m.max); ctx.strokeStyle = `rgba(255,70,60,${.4 + .4 * q})`; ctx.fillStyle = `rgba(255,60,50,${.08 + .16 * q})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(m.x, m.y, 40, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(m.x, m.y, 40 * q, 0, 6.3); ctx.stroke(); }
    for (const e of T.fx) { const q = e.t / e.max; ctx.strokeStyle = `rgba(255,170,90,${1 - q})`; ctx.lineWidth = 4 * (1 - q) + 1; ctx.beginPath(); ctx.arc(e.x, e.y + 4, e.r * q, 0, 6.3); ctx.stroke(); }
    { const Bp = T.boss; if (Bp && Bp.ws === 'purge') for (const q of [Bp.pt, Bp.pt2]) if (q && !q.dead) { const pu = .5 + .5 * Math.sin(T.t * 22); ctx.save(); ctx.strokeStyle = `rgba(255,70,80,${.35 + .4 * pu})`; ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(Bp.x, Bp.y - 14); ctx.lineTo(q.x, q.y - 6); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(q.x, q.y - 6, 14 + 3 * pu, 0, 6.3); ctx.stroke(); ctx.fillStyle = '#ff4a5a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', q.x, q.y - 28); ctx.restore(); } }
    const B = T.boss; if (B && B.state !== 'dead' && B.ws === 'beam') {
      const sx = B.x, sy = B.y - 14, a = B.aim, ex = sx + Math.cos(a) * 640, ey = sy + Math.sin(a) * 640;
      if (B.wt < .95) { ctx.strokeStyle = `rgba(255,70,80,${.25 + .35 * (B.wt / .95)})`; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]); }
      else if (B.wt < 1.45) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [w, c] of [[20, 'rgba(255,50,70,.35)'], [9, 'rgba(255,140,150,.7)'], [3, '#ffffff']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); } ctx.restore(); }
    }
    for (const b of T.bolts) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = b.own === 'h' ? 'rgba(255,224,138,.75)' : 'rgba(255,80,80,.55)'; ctx.lineWidth = b.own === 'h' ? 2.6 : 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(b.x - b.vx * (b.own === 'h' ? .06 : .04), b.y - b.vy * (b.own === 'h' ? .06 : .04)); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.fillStyle = b.col; ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 3, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(b.x, b.y, b.r * .6, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function twHud(top) {
    const T = city && city.tw, B = T && T.boss; if (!B || !T.bossOn || B.state === 'dead') return;
    const bw = Math.min(W - 70, 250), x = W / 2 - bw / 2, y = top + 182, k = Math.max(0, B.hp / B.maxHp);
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 13px system-ui'; ctx.fillStyle = '#000'; ctx.fillText('N E X O', W / 2 + 1, top + 161); ctx.fillStyle = '#ff6a78'; ctx.fillText('N E X O', W / 2, top + 160);
    ctx.font = '9px system-ui'; ctx.fillStyle = '#9ad8ff'; ctx.fillText('LA MENTE DE LAS MÁQUINAS', W / 2, top + 172);
    ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.beginPath(); ctx.roundRect(x - 4, y - 3, bw + 8, 15, 4); ctx.fill(); ctx.strokeStyle = '#ff4a5a'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = B.rage ? '#ff3a3a' : '#46d6ff'; ctx.fillRect(x, y, bw * k, 9); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x + bw * .5 - .5, y, 1, 9); ctx.restore(); twBossBubble(top);
  }
  function twEnter() {
    const T = city.tw = { t: 0, bolts: [], marks: [], fx: [], npcs: [], boss: null, bossOn: false };
    T.front = 0; [[7, 5.2], [8.5, 9], [10, 6.8], [6, 7.6], [30, 5.2], [29.5, 9.4], [31, 7.4], [5.5, 10.2], [11.2, 8.6], [31.8, 5.8], [28.4, 7.4], [32, 9.4]].forEach(([x, y], i) => T.npcs.push(twHuman(x, y, i))); T.npcs[3].med = true; T.npcs[1].kami = true; T.npcs[5].kami = true; // (a medic and two who throw themselves at a machine when they are nearly dead)
    for (const [k, x, y] of [['trooper', 20, 5], ['trooper', 21.5, 7.5], ['trooper', 20, 10], ['drone', 22, 6.5], ['trooper', 38, 4.5], ['trooper', 38.5, 9.8], ['trooper', 40, 7], ['trooper', 41.5, 5.5], ['drone', 40, 5], ['drone', 41, 9.5], ['mech', 43.5, 7.5], ['trooper', 54, 5], ['trooper', 55, 9.5], ['trooper', 58.5, 7.5], ['trooper', 60.5, 4.5], ['drone', 57, 5.5], ['drone', 60.5, 10], ['trooper', 70, 6.5], ['trooper', 71, 10.5], ['trooper', 74.5, 4.5], ['trooper', 76, 9.5], ['drone', 73.5, 6], ['drone', 78, 5], ['mech', 80, 7.5], ['trooper', 88.5, 4.5], ['trooper', 89.5, 10], ['trooper', 92, 8], ['trooper', 94.5, 5], ['trooper', 95.5, 10], ['drone', 90, 6.5], ['drone', 93, 9], ['drone', 96, 4.5], ['trooper', 103, 5], ['trooper', 104, 10], ['trooper', 107.5, 7.5], ['trooper', 109.5, 4.5], ['trooper', 110, 10.5], ['drone', 105.5, 7], ['drone', 112.5, 6], ['mech', 113.5, 7.5], ['mech', 112.5, 10.5]]) twMk(k, x, y);
    T.cps = [24, 50, 74, 96].map((x, k) => ({ x, k, done: false }));
    twBossSpawn();
  }
  function twUpdate(dt) {
    const T = city.tw; if (!T) return; T.t += dt; twBolts(dt); twNpcs(dt, T); twMarks(dt, T);
    for (const c of T.cps) if (!c.done && dragon.x > c.x * TILE) { c.done = true; if (dragon.x < (c.x + 14) * TILE) twReinforce(T, c.k, c.x); }
    for (let i = T.fx.length - 1; i >= 0; i--) if ((T.fx[i].t += dt) > T.fx[i].max) T.fx.splice(i, 1);
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); }
  }
  // ---------- music: a cold synth march, faster and angrier near NEXO ----------
  const TW_B = .3, TW_BASS = [33, 33, 29, 31], TW_ARP = [[57, 60, 64, 67], [57, 60, 64, 69], [53, 57, 60, 64], [55, 59, 62, 67]];
  function twBar(n, t) {
    const T = city && city.tw, k = n % 4, boss = !!(T && T.bossOn), ch = TW_ARP[k];
    for (let b = 0; b < 4; b++) jmTimpani(t + b * TW_B, b % 2 ? .08 : .22);
    for (let i = 0; i < 8; i++) jmTone('sawtooth', MF(TW_BASS[k] + (i % 4 === 3 ? 12 : 0)), t + i * TW_B / 2, TW_B * .4, boss ? .1 : .07, { lp: 380, a: .01 });
    for (let i = 0; i < 8; i++) jmTone('square', MF(ch[i % 4] + 12), t + i * TW_B / 2, TW_B * .35, boss ? .04 : .028, { lp: 1800, a: .005 });
    if (boss) for (const m of ch) jmTone('sawtooth', MF(m), t, TW_B * 4.2, .03, { lp: 700, a: .3 });
  }
  registerMap({ id: 'tomorrow', name: 'El mañana', label: 'El mañana', ico: '🤖', boss: 'NEXO, la mente de las máquinas', region: 'El reino del hombre', level: 400, xp: 3200, wave: 60,
    grid: () => TOMORROW, paint: m => drawTomorrowTiles(m), fights: [], citizens: 0, start: { x: 2.6, y: 7.5 }, testStart: { x: 114, y: 7.5 }, greeting: 'El mañana: las máquinas se alzan',
    bg: '#0b0f1a', light: () => 'rgba(20,50,110,0.16)', wide: () => !!(city && city.tw && city.tw.bossOn && !city.won),
    onEnter: () => twEnter(), update: dt => twUpdate(dt), drawGround: time => twGround(time), drawWorld: time => twWorld(time), drawHud: top => twHud(top), theme: { bar: TW_B * 4, play: (n, t) => twBar(n, t) } });
