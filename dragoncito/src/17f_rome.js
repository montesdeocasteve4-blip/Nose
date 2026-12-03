  // ===== El imperio romano: a Roman town and, ahead, a legion in formation led by two standard-bearers =====
  // The standard-bearers shout the orders (march, testudo, charge) and the soldiers obey as one. Kill both and the soldiers fight alone: no formation, no plan.
  function buildRome() {
    const C = 44, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    const block = (c0, c1, r0, r1, ch) => { for (let y = r0; y <= r1; y++) for (let x = c0; x <= c1; x++) g[y][x] = ch; };
    for (const [a, b, r0, r1] of [[3, 6, 1, 2], [9, 12, 1, 3], [15, 18, 1, 2], [38, 41, 1, 2], [2, 5, 9, 10], [8, 11, 8, 10], [14, 17, 9, 10], [38, 41, 9, 10]]) block(a, b, r0, r1, 'H');
    block(13, 14, 5, 6, 'F'); // fountain
    block(22, 36, 1, 2, 'C'); block(25, 32, 9, 10, 'C'); // the Colosseum's wall and a temple, as landmarks
    for (const [x, y] of [[21, 3], [21, 8]]) g[y][x] = 'O'; // the arch of the forum
    return g.map(r => r.join(''));
  }
  const ROME = buildRome();
  function drawRomeTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x, y), road = y >= 4 && y <= 7;
      if (grid[y][x] === 0 || MAP[y][x] === 'O') {
        const b = road ? 150 + r * 16 : 192 + r * 16; m.fillStyle = `rgb(${b},${b - 10},${b - 30})`; m.fillRect(px, py, TILE, TILE);
        m.strokeStyle = road ? 'rgba(60,45,30,.35)' : 'rgba(90,75,55,.28)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, TILE - 1, TILE - 1);
        if (road) { m.fillStyle = 'rgba(0,0,0,.12)'; m.fillRect(px + ((y * 5 + x * 3) % 2) * 16, py + 16, 16, 1); m.fillRect(px + 8, py, 1, 16); }
        if (r > .86 && !road) { m.fillStyle = 'rgba(90,120,70,.5)'; m.fillRect(px + r * 20, py + 22, 5, 3); } // a tuft of grass between the slabs
      }
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { // walls
      if (MAP[y][x] !== '#') continue; const px = x * TILE, py = y * TILE;
      m.fillStyle = '#8c7e68'; m.fillRect(px, py, TILE, TILE);
      for (let by = 0; by < 4; by++) for (let bx = 0; bx < 2; bx++) { const s = hash(x * 3 + bx, y * 5 + by); m.fillStyle = `rgb(${138 + s * 22},${124 + s * 20},${100 + s * 18})`; m.fillRect(px + bx * 16 + (by % 2) * 8 - 8 + 1, py + by * 8 + 1, 14, 6); }
      if (y === 0 || y === ROWS - 1) { m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(px, y === 0 ? py + TILE - 5 : py, TILE, 5); }
    }
    for (const H of houseRects) { // roman houses: plastered walls, red tiled roofs, an arched door
      const px = H.x0 * TILE, py = H.y0 * TILE, w = (H.x1 - H.x0 + 1) * TILE, h = (H.y1 - H.y0 + 1) * TILE, rh = Math.round(h * .62);
      m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(px + 3, py + h - 2, w, 6);
      m.fillStyle = '#efe6d2'; m.fillRect(px, py, w, h); m.fillStyle = '#d8ccb2'; m.fillRect(px, py + h - 5, w, 5);
      m.fillStyle = '#b5502f'; m.fillRect(px - 2, py, w + 4, rh);
      for (let ry = 0; ry < rh; ry += 6) { m.fillStyle = (ry / 6) % 2 ? '#9a3f22' : '#c25a36'; m.fillRect(px - 2, py + ry, w + 4, 4); }
      for (let rx = 0; rx < w; rx += 10) { m.fillStyle = 'rgba(0,0,0,.14)'; m.fillRect(px + rx, py, 1, rh); }
      m.fillStyle = '#d9a82a'; m.fillRect(px - 2, py + rh - 2, w + 4, 3);
      const dx = px + w / 2 - 7; m.fillStyle = '#4a3020'; m.beginPath(); m.moveTo(dx, py + h - 5); m.lineTo(dx, py + h - 15); m.arc(dx + 7, py + h - 15, 7, Math.PI, 0); m.lineTo(dx + 14, py + h - 5); m.fill();
      m.fillStyle = '#3d5a78'; for (const wx of [px + 6, px + w - 14]) m.fillRect(wx, py + rh + 3, 8, 7);
    }
    { // the Colosseum: three storeys of arches (a facade along the top wall)
      const x0 = 22 * TILE, y0 = 0, w = 15 * TILE, h = 3 * TILE; m.fillStyle = '#d8c8a0'; m.fillRect(x0, y0, w, h); m.fillStyle = '#c4b088'; m.fillRect(x0, y0, w, 6); m.fillRect(x0, y0 + 32, w, 3); m.fillRect(x0, y0 + 64, w, 3);
      for (let k = 0; k < 15; k++) for (const [ry, rh] of [[8, 22], [38, 22], [70, 22]]) { const ax = x0 + k * TILE + 5, aw = 22; m.fillStyle = '#4a3a2a'; m.beginPath(); m.moveTo(ax, y0 + ry + rh); m.lineTo(ax, y0 + ry + 8); m.arc(ax + aw / 2, y0 + ry + 8, aw / 2, Math.PI, 0); m.lineTo(ax + aw, y0 + ry + rh); m.fill(); m.fillStyle = 'rgba(255,255,255,.18)'; m.fillRect(ax - 2, y0 + ry + rh, aw + 4, 2); }
      m.fillStyle = '#7a1a22'; m.fillRect(x0 + 5.5 * TILE, y0 + 3, 4 * TILE, 12); m.fillStyle = '#ffe7a8'; m.font = 'bold 9px serif'; m.textAlign = 'center'; m.fillText('AMPHITHEATRVM FLAVIVM', x0 + 7.5 * TILE, y0 + 12);
    }
    { // a temple with six columns and a pediment
      const x0 = 25 * TILE, y0 = 9 * TILE - 6, w = 8 * TILE, h = 2 * TILE + 6; m.fillStyle = 'rgba(0,0,0,.22)'; m.fillRect(x0 + 3, y0 + h - 2, w, 6); m.fillStyle = '#e8e0d0'; m.fillRect(x0, y0 + 20, w, h - 20);
      m.fillStyle = '#d6ccb4'; m.beginPath(); m.moveTo(x0 - 6, y0 + 22); m.lineTo(x0 + w / 2, y0 - 6); m.lineTo(x0 + w + 6, y0 + 22); m.closePath(); m.fill(); m.fillStyle = '#b5502f'; m.beginPath(); m.moveTo(x0 + 14, y0 + 20); m.lineTo(x0 + w / 2, y0 + 2); m.lineTo(x0 + w - 14, y0 + 20); m.closePath(); m.fill();
      for (let k = 0; k < 6; k++) { const cx = x0 + 12 + k * ((w - 24) / 5); m.fillStyle = '#f4efe2'; m.fillRect(cx - 4, y0 + 22, 8, h - 28); m.fillStyle = '#cfc5b0'; m.fillRect(cx + 1, y0 + 22, 1.5, h - 28); m.fillStyle = '#fff'; m.fillRect(cx - 5.5, y0 + 20, 11, 3); }
      m.fillStyle = '#3a2a20'; m.fillRect(x0 + w / 2 - 8, y0 + 28, 16, h - 34);
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE;
      if (MAP[y][x] === 'O') { m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 18, py + 28, 11, 4, 0, 0, 6.3); m.fill(); m.fillStyle = '#e8e0d0'; m.fillRect(px + 8, py + 6, 16, 22); m.fillStyle = '#cfc5b0'; for (let k = 0; k < 4; k++) m.fillRect(px + 10 + k * 4, py + 6, 1.5, 22); m.fillStyle = '#f4efe2'; m.fillRect(px + 5, py + 2, 22, 5); m.fillRect(px + 5, py + 26, 22, 4); }
      if (MAP[y][x] === 'F' && MAP[y][x - 1] !== 'F' && MAP[y - 1][x] !== 'F') { const cx = px + TILE, cy = py + TILE; m.fillStyle = '#c9bfa8'; m.beginPath(); m.arc(cx, cy, 30, 0, 6.3); m.fill(); m.fillStyle = '#4a9ac4'; m.beginPath(); m.arc(cx, cy, 24, 0, 6.3); m.fill(); m.fillStyle = 'rgba(255,255,255,.35)'; m.beginPath(); m.arc(cx - 6, cy - 6, 8, 0, 6.3); m.fill(); m.fillStyle = '#e8e0d0'; m.fillRect(cx - 3, cy - 12, 6, 14); }
    }
  }
  // the formation: [rank (rows behind the front line), offset across] — B marks the two standard-bearers
  const ROME_SLOTS = [[0, -52], [0, -26, 'B'], [0, 0], [0, 26, 'B'], [0, 52], [1, -39], [1, -13, 'A'], [1, 13, 'A'], [1, 39], [2, -52, 'A'], [2, -26], [2, 0, 'A'], [2, 26], [2, 52, 'A'], [3, -52], [3, -26, 'A'], [3, 0], [3, 26, 'A'], [3, 52], [4, -39, 'A'], [4, -13], [4, 13], [4, 39, 'A'], [5, -52, 'A'], [5, -26], [5, 0, 'A'], [5, 26], [5, 52, 'A'], [6, -26, 'A'], [6, 0], [6, 26, 'A']]; // 'A': the archers, mixed in among the soldiers (10 of them), 'B': the standard-bearers
  const romeSlotXY = (R, s) => [R.cx + s[0] * 26, R.cy + s[1]];
  function romeSpawn() {
    const R = city.rome = { phase: 0, o: 'idle', t: 0, next: 0, cx: 29 * TILE, cy: 5.5 * TILE, cx0: 29 * TILE, chaos: false };
    let bi = 0; for (const s of ROME_SLOTS) {
      const [x, y] = romeSlotXY(R, s); spawnHero('knight', x, y); const h = heroes[heroes.length - 1];
      h.rome = true; h.slot = s; h.face = -1; h.sp0 = s[2] === 'B' ? 40 : 44; // (slower than the castle's soldiers)
      if (s[2] === 'A') { h.ra = true; h.maxHp = h.hp = Math.round(h.maxHp * .6); h.drawn = true; h.volT = 1 + Math.random() * 2; }
      if (s[2] === 'B') { h.rb = true; h.mini = true; h.maxHp = h.hp = Math.round(h.maxHp * 2.4); h.dmg *= .5; h.bi = bi++; h.title = '✦ Legión romana ✦'; }
    }
  }
  function romeUpdate(dt) {
    const R = city.rome; if (!R) return; const d = dragon, L = heroes.filter(h => h.rome && h.state !== 'dead'), B = L.filter(h => h.rb); R.t += dt;
    if (city.won) { city.backT -= dt; if ((city.backT <= 0 && !items.length) || city.backT < -6) travel('dungeon'); return; }
    if (R.phase === 1) { csIntroUpdate(dt); return; }
    if (R.phase === 3) { csEndUpdate(dt); return; }
    if (R.phase === 2) return; // Caesar fights on his own (17g_caesar.js)
    if (!L.length) { csSpawn(); return; } // the legion is gone: now comes its general
    for (const b of B) { b.title = `✦ Legión romana · estandartes ${B.length}/2 ✦`; b.flag = Math.max(0, (b.flag || 0) - dt); }
    if (!R.chaos && !B.length) { R.chaos = true; R.o = 'chaos'; shake = Math.max(shake, .7); say('¡Los estandartes cayeron! La legión ya no tiene mando', '#ffb27a', true); sfx('brazier'); for (const h of L) { h.state = 'walk'; h.st = 0; h.cT = 0; h.shield = 0; } }
    if (R.o === 'idle' && (d.x > R.cx - 12 * TILE || L.some(h => h.hp < h.maxHp - 1))) { R.o = 'speech'; R.sp = 0; cine = { t: 0, x: R.cx - 20, y: R.cy, len: 999, rome: true }; }
    if (R.o === 'speech') { romeSpeech(dt, B); return; }
    if (!R.chaos && R.o !== 'idle') {
      R.next -= dt;
      const order = (o, dur, txt) => { R.o = o; R.next = dur; for (const b of B) { b.flag = 1.3; floatTxt(b.x, b.y - 44, txt); } say(txt, '#ffd34a', false); sfx('summon'); };
      if (R.next <= 0) { if (R.o === 'march') order('testudo', 3.2, '¡TESTUDO!'); else if (R.o === 'testudo') order('charge', 2.6, '¡AL ATAQUE!'); else order('march', 5 + (B.length === 1 ? 2 : 0), '¡Formad filas!'); }
      const goal = Math.max(R.cx0 - 12 * TILE, Math.min(R.cx0, d.x + 80)), sp = R.o === 'testudo' ? 18 : R.o === 'charge' ? 0 : 34; R.cx += Math.max(-sp * dt, Math.min(sp * dt, goal - R.cx));
      const ty = Math.max(5.2 * TILE, Math.min(6.8 * TILE, d.y)); R.cy += (ty - R.cy) * Math.min(1, dt * .5);
    }
    for (const h of L) if (h.ra) { // the archers: they draw their bows when the legion attacks, and let go when it defends (with no orders, each one shoots on its own)
      if (R.chaos) { h.volT -= dt; h.drawn = h.volT < .45; if (h.volT <= 0) { h.volT = 3 + Math.random() * 2; romeShoot(h); } }
      else if (R.o === 'charge') { h.drawn = true; h.shots = 0; } else if (R.o === 'testudo' && h.drawn) { h.volT -= dt; if (h.volT <= 0) { h.drawn = false; h.shots = (h.shots || 0) + 1; if (h.shots < 2) { h.drawn = true; h.volT = .55 + Math.random() * .3; } else { h.shots = 0; h.volT = .1 + Math.random() * .5; } romeShoot(h); } } else if (R.o === 'testudo') { h.volT = h.shots ? h.volT : .1 + Math.random() * .5; } } // two rounds of arrows in each defense (the second a moment after the first)
    for (const h of L) h.speed = h.sp0 * (R.chaos ? 1 : R.o === 'charge' ? 1.3 : R.o === 'testudo' ? .7 : 1);
  }
  function romeSpeech(dt, B) { // before the battle: the standard-bearers tell the dragon who Rome has already beaten
    const R = city.rome, d = dragon; R.sp += dt; const t = R.sp; d.vx = d.vy = 0; d.firing = false; d.inv = Math.max(d.inv || 0, .3); d.face = -1;
    for (const b of B) { b.t += dt; if (b.sy) { b.sy.t += dt; if (b.sy.t > b.sy.life) b.sy = null; } }
    const a = B[0], b = B[1] || B[0], once = (k, at, fn) => { if (t >= at && !R[k]) { R[k] = true; fn(); } };
    once('s0', .2, () => { romeSnd('horn'); shake = Math.max(shake, .4); });
    once('s1', 1.2, () => csSay(a, 'SIVE CARTHAGO, SIVE GALLIA...', 2.6, 'Sea Cartago, sea la Galia...'));
    once('s2', 3.9, () => csSay(b, 'SIVE GRAECIA, SIVE DRACO!', 2.6, '...sea Grecia, o sea un dragón.'));
    once('s3', 6.6, () => { csSay(a, 'ROMA NVNQVAM VINCITVR!', 2.4, '¡Roma nunca es vencida!'); R.cheer = 2.6; for (const o of B) o.flag = 1.5; romeSnd('vici'); shake = Math.max(shake, .8); sfx('brazier'); });
    if (R.cheer > 0) { R.cheer -= dt; if (Math.random() < .5) shake = Math.max(shake, .25); }
    if (cine) { cine.x += (R.cx - 20 - cine.x) * Math.min(1, dt * 2); cine.y += (R.cy - cine.y) * Math.min(1, dt * 2); }
    if (t > 9.4) { cine = null; R.o = 'march'; R.next = 3; R.cheer = 0; say('¡Formad filas!', '#ffd34a', true); }
  }
  function romeShoot(h) { // an arrow towards the dragon (with a little spread)
    const d = dragon, a = Math.atan2(d.y - 10 - (h.y - 8), d.x - h.x) + (Math.random() - .5) * .16; h.face = d.x < h.x ? -1 : 1; h.volF = .25;
    arrows.push({ x: h.x + Math.cos(a) * 10, y: h.y - 8 + Math.sin(a) * 10, vx: Math.cos(a) * 210, vy: Math.sin(a) * 210, life: 0, dmg: h.dmg * (city.rome.chaos ? .64 : 1.12) }); sfx('hit'); // (in formation: 40% stronger)
  }
  // what a soldier does while its state is "walk": returns [vx, vy] (null = the normal chase)
  function romeMove(h, tg, dist, dt) {
    const R = city && city.rome; if (!R || !tg) return null;
    if (h.ra && !R.chaos) { const [sx, sy] = romeSlotXY(R, h.slot), ex = sx - h.x, ey = sy - h.y, el = Math.hypot(ex, ey); if (el > 3) { const v = Math.min(h.speed * 1.2, el * 4); return [ex / el * v, ey / el * v]; } return [0, 0]; } // (they keep their place in the last ranks)
    if (R.chaos) { // no orders: each one does what it wants
      h.cT -= dt; if (h.cT <= 0) { h.cT = .7 + Math.random() * 1.6; const q = Math.random(); h.cM = q < .3 ? 'pause' : q < .45 ? 'wander' : 'chase'; h.wa = Math.random() * 6.3; }
      if (h.ra) { if (dist < 150) return [-(tg.x - h.x) / dist * h.speed * .7, -(tg.y - h.y) / dist * h.speed * .7]; if (dist > 230) return [(tg.x - h.x) / dist * h.speed * .7, (tg.y - h.y) / dist * h.speed * .7]; return [0, 0]; } // alone, an archer keeps its distance
      if (dist < 24) { h.state = 'windup'; h.st = 0; return [0, 0]; }
      if (h.cM === 'pause') return [0, 0]; if (h.cM === 'wander') return [Math.cos(h.wa) * h.speed * .6, Math.sin(h.wa) * h.speed * .6];
      return [(tg.x - h.x) / dist * h.speed * .85, (tg.y - h.y) / dist * h.speed * .85];
    }
    if (R.o === 'charge' && !h.rb) return null; // everybody forward, together
    if (R.o === 'idle' || R.o === 'march' || R.o === 'testudo' || R.o === 'charge') {
      let [sx, sy] = romeSlotXY(R, h.slot); // (the standard-bearers hold the front line)
      const ex = sx - h.x, ey = sy - h.y, el = Math.hypot(ex, ey);
      if (!h.rb && dist < 24 && R.o !== 'idle') { h.state = 'windup'; h.st = 0; return [0, 0]; }
      if (el > 3) { const v = Math.min(h.speed * 1.2, el * 4); return [ex / el * v, ey / el * v]; }
    }
    return [0, 0];
  }
  function romeTaken(h, amt) { const R = city && city.rome; return R && !R.chaos && R.o === 'testudo' && !h.rb ? amt * .45 : null; } // shields up: 55% less damage
  function drawRomanHero(h, time) {
    const R = city && city.rome, dead = h.state === 'dead', f = h.face || -1, t = h.t || 0, walk = (Math.abs(h.vx) + Math.abs(h.vy)) > 8, sw = walk ? Math.sin(t * 9) : 0, up = !dead && R && R.o === 'testudo' && !R.chaos && !h.rb;
    ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.28, 1.28); if (dead) { ctx.globalAlpha = Math.max(0, 1 - h.deadT / 2.5); ctx.rotate(1.5 * f); ctx.translate(0, 2); }
    else { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, 8, 9, 3.2, 0, 0, 6.3); ctx.fill(); }
    if (h.hurtFlash > 0 && !dead && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = .6;
    ctx.fillStyle = '#d9b98a'; ctx.fillRect(-4, 2, 2.6, 6 + sw * 1.5); ctx.fillRect(1.4, 2, 2.6, 6 - sw * 1.5); // legs
    ctx.fillStyle = '#7a4a2a'; ctx.fillRect(-4.5, 7.5 + sw * 1.5, 3.6, 1.6); ctx.fillRect(1, 7.5 - sw * 1.5, 3.6, 1.6);
    ctx.fillStyle = h.rb ? '#b3202a' : '#c0392b'; ctx.fillRect(-5, -6, 10, 10); // tunic
    ctx.fillStyle = '#aeb6bf'; for (let k = 0; k < 3; k++) ctx.fillRect(-5, -6 + k * 3, 10, 1.7); // the armor bands
    ctx.fillStyle = '#d9b98a'; ctx.beginPath(); ctx.arc(0, -10, 4.2, 0, 6.3); ctx.fill();
    if (h.rb) { ctx.fillStyle = '#8a8f96'; ctx.beginPath(); ctx.moveTo(-5, -9); ctx.quadraticCurveTo(0, -19, 5, -9); ctx.lineTo(3, -9); ctx.quadraticCurveTo(0, -13, -3, -9); ctx.fill(); } // wolf pelt
    else { ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(0, -10.5, 4.8, Math.PI, 0); ctx.fill(); ctx.fillRect(-4.8, -10.5, 9.6, 1.6); ctx.fillStyle = '#c0392b'; ctx.fillRect(-1.2, -19, 2.4, 5); ctx.fillRect(-4, -17.5, 8, 2.4); } // helmet with a crest
    ctx.fillStyle = '#1b1b1b'; ctx.fillRect(f * 1.6 - .7, -10.4, 1.5, 1.5);
    if (h.rb) { // the standard: a pole with an eagle and a red banner, waving when he gives an order
      const fl = h.flag > 0 ? Math.sin(t * 22) * 3 * h.flag : Math.sin(t * 3) * 1; ctx.fillStyle = '#6b4a2a'; ctx.fillRect(f * 7 - .8, -30, 1.6, 36);
      ctx.fillStyle = '#e0b030'; ctx.beginPath(); ctx.moveTo(f * 7, -34); ctx.lineTo(f * 7 + 5, -31); ctx.lineTo(f * 7, -29.5); ctx.lineTo(f * 7 - 5, -31); ctx.fill();
      ctx.fillStyle = '#b3202a'; ctx.beginPath(); ctx.moveTo(f * 7, -27); ctx.lineTo(f * 7 + f * 14, -27 + fl); ctx.lineTo(f * 7 + f * 14, -13 + fl); ctx.lineTo(f * 7, -13); ctx.fill(); ctx.fillStyle = '#e0b030'; ctx.fillRect(f * 7 + (f > 0 ? 3 : -11), -22 + fl * .5, 8, 2.2);
      if (h.flag > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,220,120,${.35 * h.flag})`; ctx.beginPath(); ctx.arc(f * 7, -31, 14, 0, 6.3); ctx.fill(); ctx.restore(); }
    } else if (h.ra) { // the archer: a bow, drawn while the legion attacks
      const dr = h.volF > 0 ? 0 : h.drawn ? 1 : 0; if (h.volF > 0) h.volF -= .016; ctx.save(); ctx.translate(f * 3, -5); const bx = f * (-dr * 2); ctx.strokeStyle = '#7a4a22'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(bx, 0, 9, f > 0 ? -1.15 : Math.PI - 1.15, f > 0 ? 1.15 : Math.PI + 1.15); ctx.stroke();
      const tx = f * (-dr * 7 - 1); ctx.strokeStyle = '#e8e0cc'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(bx + f * Math.cos(1.15) * 9, -Math.sin(1.15) * 9); ctx.lineTo(tx, 0); ctx.lineTo(bx + f * Math.cos(1.15) * 9, Math.sin(1.15) * 9); ctx.stroke();
      if (dr) { ctx.strokeStyle = '#d8d0c0'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(tx, 0); ctx.lineTo(f * 14, 0); ctx.stroke(); ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.moveTo(f * 14, -1.6); ctx.lineTo(f * 17, 0); ctx.lineTo(f * 14, 1.6); ctx.fill(); } ctx.restore();
    } else { // the shield (scutum) and the short sword (gladius)
      ctx.save(); ctx.translate(f * (up ? 7 : 5), up ? -6 : -1); ctx.fillStyle = '#b3202a'; ctx.strokeStyle = '#d9a82a'; ctx.lineWidth = 1.2; const sh = up ? 16 : 13, sw2 = up ? 8 : 6; ctx.beginPath(); ctx.roundRect(-sw2 / 2, -sh / 2, sw2, sh, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e0b030'; ctx.fillRect(-.7, -3, 1.4, 6); ctx.restore();
      const ang = R && R.cheer > 0 ? -1.9 + Math.sin(t * 14) * .15 : h.state === 'windup' ? -1.5 * Math.min(1, h.st / .3) : h.state === 'swing' ? -1.5 + 2.8 * Math.min(1, h.st / .12) : .5; ctx.save(); ctx.translate(-f * 4, -2); ctx.scale(f, 1); ctx.rotate(ang); ctx.fillStyle = '#e8eef4'; ctx.fillRect(2, -.8, 11, 1.6); ctx.fillStyle = '#6b4a2a'; ctx.fillRect(0, -1.2, 3, 2.4); ctx.restore();
    }
    ctx.restore();
    if (h.sy) csBubble(h);
    if (!dead) { const w = h.rb ? 30 : 20, k = Math.max(0, h.hp / h.maxHp), by = h.y - (h.rb ? 52 : 31); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - w / 2 - 1, by, w + 2, 4); ctx.fillStyle = h.rb ? '#ffd34a' : '#e8364f'; ctx.fillRect(h.x - w / 2, by + 1, w * k, 2); if (h.state === 'windup') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, by - 2); } }
  }
  // ---------- the music of Rome: a marching legion, brass horns (cornu and tuba) over war drums, a plucked lyre, and an imperial fanfare, in D minor (Dorian) ----------
  const RM_BEAT = 60 / 100, RM_BAR = RM_BEAT * 4;
  const RM_CH = [[50, 57, 65], [50, 57, 65], [46, 53, 62], [48, 55, 64], [50, 57, 65], [43, 55, 62], [45, 52, 61], [50, 57, 65]], RM_BASS = [38, 38, 34, 36, 38, 31, 33, 38];
  const RM_MEL = [ // the fanfare, bar by bar: [beat, midi note, length]
    [[0, 62, .75], [.75, 62, .25], [1, 69, 1.5], [2.5, 67, .5], [3, 65, 1]], [[0, 62, .75], [.75, 62, .25], [1, 70, 1.5], [2.5, 69, .5], [3, 67, 1]], [[0, 65, .75], [.75, 65, .25], [1, 74, 1.5], [2.5, 72, .5], [3, 70, 1]], [[0, 72, 1], [1, 71, .5], [1.5, 72, .5], [2, 67, 2]],
    [[0, 69, .75], [.75, 69, .25], [1, 74, 1.5], [2.5, 72, .5], [3, 69, 1]], [[0, 70, 1], [1, 67, .5], [1.5, 70, .5], [2, 74, 1.5], [3.5, 72, .5]], [[0, 69, .5], [.5, 72, .5], [1, 76, 1], [2, 73, 1], [3, 69, 1]], [[0, 74, 1.5], [1.5, 69, .5], [2, 65, 1], [3, 62, 1]]];
  function romSnare(t, vol) { const ac = music.ac, n = ac.createBufferSource(), nb = ac.createBuffer(1, ac.sampleRate * .12, ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); n.buffer = nb; const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 2200; g.gain.value = vol; n.connect(f); f.connect(g); g.connect(jmBus()); n.start(t); }
  function romeBar(n, t) { // one bar, scheduled a little in advance
    const k = n % 8, ch = RM_CH[k], B = RM_BEAT, rise = Math.min(1, .7 + Math.floor(n / 8) * .15);
    for (const m of ch) for (const det of [-6, 6]) jmTone('sawtooth', MF(m), t, RM_BAR + .3, .045 * rise, { det, lp: 520, lpTo: 900, a: .5 }); // the brass pad
    jmTone('sawtooth', MF(RM_BASS[k]), t, B * 1.6, .13 * rise, { lp: 300 }); jmTone('sawtooth', MF(RM_BASS[k]), t + B * 2, B * 1.6, .11 * rise, { lp: 300 }); // a tuba: "oom ... oom"
    jmTimpani(t, .5 * rise); jmTimpani(t + B * 2, .42 * rise); romSnare(t + B, .22 * rise); romSnare(t + B * 3, .22 * rise); romSnare(t + B * 3.5, .12 * rise); // the march
    if (k === 7) for (let i = 0; i < 4; i++) romSnare(t + B * (3 + i * .25), .1 + i * .03); // a roll that leads into the next phrase
    for (let i = 0; i < 8; i++) jmTone('triangle', MF(ch[i % 3] + 12 + (i % 4 === 3 ? 12 : 0)), t + i * B / 2, B * .5, .05 * rise, { a: .005 }); // the lyre: plucked eighth notes
    if (n >= 2) for (const [b, m, len] of RM_MEL[k]) { jmTone('sawtooth', MF(m), t + b * B, len * B * .95, .09 * rise, { lp: 1500, lpTo: 2400, vib: 6, a: .04 }); jmTone('sawtooth', MF(m - 12), t + b * B, len * B * .95, .05 * rise, { lp: 800, a: .04 }); } // the horn plays the fanfare (from the second bar)
  }
  registerMap({ id: 'rome', name: 'El imperio romano', label: 'El imperio romano', ico: '🦅', boss: 'La Legión Romana', region: 'Reinos antiguos', level: 86, xp: 2600, wave: 54,
    grid: () => ROME, paint: m => drawRomeTiles(m), fights: [], citizens: 8, citizenKind: 'roman', start: { x: 2.6, y: 5.5 }, testStart: { x: 20, y: 5.5 }, greeting: 'El imperio romano: una legión te espera',
    bg: '#3a2f28', light: () => city && city.rome && city.rome.phase >= 1 ? 'rgba(46,18,8,0.24)' : 'rgba(40,24,12,0.10)', dw: () => !!(city && city.rome && (city.rome.phase === 1 || city.rome.phase === 3)), drawGround: time => romeGround(time), torches: () => [10, 21, 27, 33, 38].flatMap((c, i) => [{ x: c * TILE, y: 3.6 * TILE, lit: true, t: i }, { x: c * TILE, y: 8.4 * TILE, lit: true, t: i + .5 }]),
    theme: { bar: RM_BAR, play: (n, t) => romeBar(n, t) }, onEnter: () => romeSpawn(), update: dt => romeUpdate(dt), drawHud: top => romeHud(top) });
