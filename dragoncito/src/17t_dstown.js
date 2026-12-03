  // ===== The town in the cavern (Dungeon Story): bounty hunters, and you in a detective's hat and coat so that nobody knows who you are =====
  const DT_COLS = 32, DT_ROWS = 13;
  const DT_BUILD = [{ n: 'TABERNA', x0: 2, x1: 6, y0: 1, y1: 3, wall: ['#8a5a30', '#6a4220'], roof: '#5a2a22', door: 4 }, { n: 'GREMIO', x0: 9, x1: 14, y0: 1, y1: 3, wall: ['#7a6a58', '#5a4c3e'], roof: '#2a3a5a', door: 11.5 }, { n: 'CUARTEL', x0: 17, x1: 21, y0: 1, y1: 3, wall: ['#6a6a58', '#4a4a3a'], roof: '#3a5a3a', door: 19 }, { n: 'TIENDA', x0: 24, x1: 29, y0: 1, y1: 3, wall: ['#7a5a7a', '#5a3a5a'], roof: '#6a2a6a', door: 26.5 }];
  const DT_FX = 11.5 * 32 + 0, DT_FY = 6.9 * 32; // the campfire
  const DT_MAP = (() => {
    const g = []; for (let y = 0; y < DT_ROWS; y++) { const r = []; for (let x = 0; x < DT_COLS; x++) r.push((y === 0 || y === DT_ROWS - 1 || x === DT_COLS - 1 || (x === 0 && !(y >= 9 && y <= 11))) ? '#' : '.'); g.push(r); }
    const put = (x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = ch; };
    for (const b of DT_BUILD) put(b.x0, b.y0, b.x1, b.y1, 'H');
    put(3, 8, 4, 8, '#'); put(19, 9, 20, 9, '#'); put(11, 6, 12, 6, '#'); put(22, 5, 22, 7, '#'); put(1, 1, 1, 2, '#'); put(7, 11, 8, 11, '#'); put(14, 11, 14, 11, '#'); put(22, 11, 22, 11, '#'); put(25, 8, 26, 8, '#'); put(29, 10, 30, 10, '#'); put(27, 12, 27, 12, '#');
    return g.map(r => r.join(''));
  })();
  function dsCaveTiles(m) { // slate floor and rough rock (with a few crystals), shared by the cave places of this mode
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * T, py = y * T, h = hash(x, y);
      if (grid[y][x] === 0 || MAP[y][x] === 'H') {
        const b = 46 + Math.floor(h * 14); m.fillStyle = `rgb(${b + 8},${b + 3},${b + 10})`; m.fillRect(px, py, T, T);
        m.fillStyle = 'rgba(0,0,0,.14)'; m.fillRect(px, py + T - 1, T, 1); m.fillRect(px + T - 1, py, 1, T);
        for (let k = 0; k < 3; k++) { const q = hash(x * 3 + k, y); m.fillStyle = `rgba(${q < .5 ? '90,84,100' : '30,26,38'},.35)`; m.beginPath(); m.ellipse(px + 4 + hash(k, y * 5 + x) * 24, py + 4 + hash(x * 7, y + k) * 24, 1.5 + q * 2, 1 + q, 0, 0, 6.3); m.fill(); }
        if (h > .86) { m.strokeStyle = 'rgba(20,16,26,.5)'; m.lineWidth = 1; m.beginPath(); m.moveTo(px + 4, py + 8); m.lineTo(px + 14, py + 14); m.lineTo(px + 20, py + 12); m.lineTo(px + 28, py + 22); m.stroke(); }
        if (h < .06) { m.fillStyle = 'rgba(70,110,70,.35)'; m.beginPath(); m.ellipse(px + 16, py + 18, 9, 5, 0, 0, 6.3); m.fill(); }
      } else {
        m.fillStyle = '#1a1520'; m.fillRect(px, py, T, T);
        for (let k = 0; k < 5; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#272031' : '#14101a'; m.beginPath(); m.moveTo(px + hash(k, x + y) * T, py + hash(k + 3, y) * T); m.lineTo(px + hash(k + 1, x) * T, py + hash(k, y + 4) * T); m.lineTo(px + hash(k + 2, y) * T, py + hash(k + 5, x) * T); m.closePath(); m.fill(); }
        if (hash(x, y * 9) > .9) { const cx = px + 16, cy = py + 20; for (const [ox, oy, hh, col] of [[-5, 0, 11, '#6a8aff'], [0, -2, 15, '#9a7aff'], [5, 1, 9, '#6ad2ff']]) { m.fillStyle = col; m.strokeStyle = 'rgba(255,255,255,.5)'; m.lineWidth = .8; m.beginPath(); m.moveTo(cx + ox - 3, cy + oy); m.lineTo(cx + ox, cy + oy - hh); m.lineTo(cx + ox + 3, cy + oy); m.closePath(); m.fill(); m.stroke(); } }
      }
    }
  }
  function dtPaint(m) { // the cavern: slate floor, rough rock, three wooden fronts and a board of notices
    const T = 32; dsCaveTiles(m);
    for (const B of DT_BUILD) dtBuildArt(m, B); // (see 17xe_dbuild.js)
    // the board of bounties (with your wanted poster)
    { const bx = 15.1 * T, by = 5.3 * T; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(bx + 4, by + 40, 66, 8); m.fillStyle = '#5a3a1c'; m.fillRect(bx + 6, by + 30, 6, 18); m.fillRect(bx + 58, by + 30, 6, 18); const g = m.createLinearGradient(0, by, 0, by + 36); g.addColorStop(0, '#9a6a36'); g.addColorStop(1, '#7a4c24'); m.fillStyle = g; m.fillRect(bx, by, 70, 36); m.strokeStyle = '#3e240e'; m.lineWidth = 3; m.strokeRect(bx + 1.5, by + 1.5, 67, 33);
      for (const [px, py, w, h, c] of [[bx + 6, by + 6, 16, 22, '#cdb27a'], [bx + 26, by + 5, 18, 26, '#f0e2b8'], [bx + 48, by + 8, 16, 20, '#cdb27a']]) { m.fillStyle = c; m.fillRect(px, py, w, h); m.fillStyle = 'rgba(80,50,20,.4)'; m.fillRect(px + 2, py + h - 7, w - 4, 1.3); m.fillRect(px + 2, py + h - 4, w - 7, 1.3); m.fillStyle = '#7a1a10'; m.beginPath(); m.arc(px + w / 2, py + 2.5, 1.2, 0, 6.3); m.fill(); }
      m.fillStyle = '#a82a1a'; m.font = 'bold 5px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'alphabetic'; m.fillText('SE BUSCA', bx + 35, by + 11); m.fillStyle = '#4fbf5a'; m.strokeStyle = '#2f8a3f'; m.lineWidth = .8; m.beginPath(); m.arc(bx + 35, by + 20, 5, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#fff'; m.beginPath(); m.arc(bx + 37, by + 19, 1.5, 0, 6.3); m.fill(); m.fillStyle = '#1b1b1b'; m.beginPath(); m.arc(bx + 37.4, by + 19, .8, 0, 6.3); m.fill(); m.fillStyle = '#f1e6c8'; m.beginPath(); m.moveTo(bx + 32, by + 16); m.lineTo(bx + 31, by + 12.5); m.lineTo(bx + 34, by + 15); m.fill();
      m.fillStyle = '#3a2208'; m.font = 'bold 4.2px Georgia, serif'; m.fillText('DRAGÓN · RANGO F', bx + 35, by + 29); }
    // barrels and crates near the buildings, benches around the fire
    const barrel = (x, y) => { m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x, y + 9, 8, 3, 0, 0, 6.3); m.fill(); m.fillStyle = '#7a4a24'; m.fillRect(x - 6, y - 8, 12, 16); m.strokeStyle = '#2a1608'; m.lineWidth = 1; m.strokeRect(x - 6, y - 8, 12, 16); m.fillStyle = '#4a4a56'; m.fillRect(x - 6, y - 4, 12, 1.6); m.fillRect(x - 6, y + 3, 12, 1.6); m.fillStyle = '#a07040'; m.beginPath(); m.ellipse(x, y - 8, 6, 2.4, 0, 0, 6.3); m.fill(); m.stroke(); };
    for (const [x, y] of [[1.7, 4.4], [7.2, 4.5], [8.0, 4.6], [16.3, 4.3], [21.9, 4.5], [20.6, 4.6], [23.4, 4.4], [29.8, 4.5]]) barrel(x * T, y * T);
    for (const [bx, by, bw] of [[9.7 * T, 8.2 * T, 44], [13.5 * T, 7.7 * T, 12]]) { m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(bx, by + 12, bw, 4); m.fillStyle = '#6a4220'; m.fillRect(bx, by, bw, 11); m.strokeStyle = '#2a1608'; m.lineWidth = 1; m.strokeRect(bx, by, bw, 11); }
    // the ring of stones of the campfire
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, sx = DT_FX + Math.cos(a) * 17, sy = DT_FY + 4 + Math.sin(a) * 9; m.fillStyle = '#4a4650'; m.strokeStyle = '#1a1620'; m.lineWidth = 1; m.beginPath(); m.ellipse(sx, sy, 4.2, 3, 0, 0, 6.3); m.fill(); m.stroke(); }
    m.fillStyle = '#2a1a10'; m.beginPath(); m.ellipse(DT_FX, DT_FY + 4, 12, 5, 0, 0, 6.3); m.fill();
  }
  // ---------- the people of the town ----------
  const DT_LINES_NEAR = ['Buenas tardes, detective.', 'Bonito sombrero, detective.', 'Usted no es de por aquí, ¿verdad?', 'Cuidado, detective: dicen que hay un dragón suelto.', 'Me recuerda a alguien... qué va.', '¿Investigando algo, detective?', 'Ese traje le queda muy bien.', 'Qué sombrero tan elegante, detective.', '¿Ha probado el estofado de Tiburcio? Es famoso.', 'Si busca pistas, pregunte en la taberna.', 'Hoy no hay mucho que investigar, detective.', 'Ojo con los goblins, que roban de todo.', 'Mi abuelo decía que los detectives dan buena suerte.', '¿Viene de la capital? Se le nota el porte.', 'Le recomiendo el tablón de encargos, detective.', 'Si ve al dragón, avíseme... de lejos.', 'Qué ojos tan atentos tiene usted.'];
  const DT_LINES_AMB = ['Apareció una mazmorra en las afueras de Valdoro...', '¿Rango F? La limpia cualquier novato.', 'El gremio paga bien por la cabeza del dragón.', 'Dicen que el dragón es solo una cría.', 'Yo vi a un novato entrar con una espada de madera...', 'Otra ronda, por favor.', 'Esta noche me toca la guardia.', '¿Alguien ha visto a ese dragón de cerca?', 'Dicen que Mirta vende botellas de experiencia.', 'El estofado de Tiburcio te da fuerzas para la misión.', 'Mi primo se hizo aventurero y ahora presume mucho.', 'Hoy hace buen día para no hacer nada.', 'Los goblins robaron mi gallina otra vez...', 'Elena en el gremio sabe de todas las misiones.', 'Entrené con la espada y me caí al primer golpe.', 'Con tanto dragón, los precios del pan suben.', 'Escuché ruidos raros en el túnel anoche.', 'En mi época, los novatos entraban con un palo.', 'Dicen que en el cuartel entrenan de madrugada.', 'Los héroes de rango alto ni nos saludan.', 'Esa rana del pantano es enorme, no se acerquen.', 'La caravana llegará pronto, eso espero.'];
  const DT_NPC = [ // [x, y, how he behaves, shirt, pants, hair, hat, weapon, path]
    [10.2, 7.9, 'sit', '#7a4a3a', '#3a3a4a', '#2a1a10', 'hood', 'sword'], [13.4, 7.7, 'sit', '#3a5a4a', '#4a3a2a', '#c8a050', 'hat', 'bow'], [11.9, 9.1, 'sit', '#8a3a3a', '#2a2a3a', '#1a1a1a', 'none', 'axe'],
    [6.2, 6.0, 'patrol', '#4a4a6a', '#3a2a2a', '#6a3a1a', 'hat', 'sword', [[6.2, 6.0], [9.2, 10.2]]], [16.5, 7.4, 'patrol', '#6a5a3a', '#2a2a2a', '#3a2a1a', 'hood', 'bow', [[16.5, 7.4], [20.6, 6.2]]],
    [15.6, 6.6, 'read', '#5a5a5a', '#3a3a3a', '#8a6a3a', 'bandana', 'sword'], [26.8, 6.6, 'stand', '#6a4a8a', '#3a2a3a', '#2a1a10', 'hood', 'none'], [28.6, 8.4, 'patrol', '#8a6a3a', '#2a2a2a', '#6a3a1a', 'hat', 'axe', [[28.6, 8.4], [24.4, 6.4]]], [5.2, 5.3, 'stand', '#a87a3a', '#4a3a2a', '#2a1a10', 'hat', 'none'],
  ];
  function dtEnter() { // the base dragon, in disguise
    dsRankSync();
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(false); dragon.dead = false;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    if (dtSpawnAt) { dragon.x = dtSpawnAt.x; dragon.y = dtSpawnAt.y; dtSpawnAt = null; } else { dragon.x = 1.6 * 32; dragon.y = 10.4 * 32; } dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 1; dragon.dirY = 0;
    city.dt = { t: 0, npcs: DT_NPC.map(([x, y, kind, shirt, pants, hair, hat, wp, path], i) => ({ x: x * 32, y: y * 32, kind, shirt, pants, hair, hat, wp, path: (path || []).map(([a, b]) => [a * 32, b * 32]), pi: 1, face: kind === 'sit' ? (x < 11.5 ? 1 : -1) : -1, t: i * 1.3, say: null, cool: 2 + i, walk: false })), amb: 4 };
    setTimeout(() => say('🕵️ Con el sombrero y el traje de detective, nadie te reconoce', '#cfe0ff', true), 900);
  }
  function dtSay(n, txt) { n.say = { txt, t: 0, life: Math.max(2.4, txt.length * .06) }; }
  function dtUpdate(dt) {
    const T = city && city.dt; if (!T) return; T.t += dt; fireHeld = false; const d = dragon;
    for (const n of T.npcs) {
      n.t += dt; n.cool -= dt; n.walk = false; if (n.say) { n.say.t += dt; if (n.say.t > n.say.life) n.say = null; }
      if (n.kind === 'patrol' && n.path.length > 1 && !n.stop) { const [tx, ty] = n.path[n.pi], dx = tx - n.x, dy = ty - n.y, L = Math.hypot(dx, dy); if (L < 4) { n.pi = (n.pi + 1) % n.path.length; n.stop = 1.2 + Math.random() * 1.5; } else { const nx = n.x + dx / L * 26 * dt, ny = n.y + dy / L * 26 * dt; if (!solidAt(nx, n.y)) n.x = nx; if (!solidAt(n.x, ny)) n.y = ny; n.face = dx < 0 ? -1 : 1; n.walk = true; } }
      if (n.stop > 0) n.stop -= dt; if (n.stop <= 0) n.stop = 0;
      const near = Math.hypot(d.x - n.x, d.y - n.y) < 58; if (near && n.cool <= 0 && !n.say) { dtSay(n, DT_LINES_NEAR[Math.floor(Math.random() * DT_LINES_NEAR.length)]); n.cool = 9 + Math.random() * 5; if (n.kind !== 'sit') n.face = d.x < n.x ? -1 : 1; }
    }
    T.amb -= dt; if (T.amb <= 0) { T.amb = 5 + Math.random() * 6; const n = T.npcs[Math.floor(Math.random() * T.npcs.length)]; if (!n.say && Math.hypot(d.x - n.x, d.y - n.y) < 260) dtSay(n, DT_LINES_AMB[Math.floor(Math.random() * DT_LINES_AMB.length)]); }
  }
  function dsStaff(x, y, sc, face, t) { // the healers' staff, with a soft glowing tip
    ctx.save(); ctx.translate(x, y); ctx.scale(face * sc, sc); ctx.strokeStyle = '#6a4220'; ctx.lineWidth = 1.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(5.6, 8); ctx.lineTo(5.4, -9); ctx.stroke(); ctx.fillStyle = '#8affb8'; ctx.beginPath(); ctx.arc(5.4, -10.6, 2.2, 0, 6.3); ctx.fill(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(5.4, -10.6, 0, 5.4, -10.6, 7 + Math.sin(t * 3) * 1); g.addColorStop(0, 'rgba(140,255,190,.55)'); g.addColorStop(1, 'rgba(80,255,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(5.4, -10.6, 8, 0, 6.3); ctx.fill(); ctx.restore();
  }
  function dsFemBack(x, y, sc, face, n) { // long hair or a ponytail, behind the body
    ctx.save(); ctx.translate(x, y); ctx.scale(face * sc, sc); ctx.fillStyle = n.hair || '#5a3a1e'; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = .6;
    if (n.hs === 'long') { ctx.beginPath(); ctx.moveTo(-4.8, -12); ctx.quadraticCurveTo(-8, -6, -6, -.5); ctx.lineTo(-.6, -1.4); ctx.lineTo(.2, -12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (n.hs === 'pony') { ctx.beginPath(); ctx.moveTo(-3.4, -11.6); ctx.quadraticCurveTo(-10.4, -11.4, -8.6, -2.6); ctx.quadraticCurveTo(-6.6, -7.6, -3.4, -8.4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (n.hs === 'bob') { ctx.beginPath(); ctx.ellipse(-3.4, -8, 2.8, 4.6, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  function dsFemFront(x, y, sc, face, n) { // a skirt, a ribbon and eyelashes
    ctx.save(); ctx.translate(x, y); ctx.scale(face * sc, sc);
    ctx.fillStyle = n.skirt || n.pants; ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-4.4, 2); ctx.lineTo(4.4, 2); ctx.lineTo(7, 7.6); ctx.quadraticCurveTo(0, 9.2, -7, 7.6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-4.4, 1.8, 8.8, 1.2); ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(-2, 3.4); ctx.lineTo(-3.4, 8); ctx.moveTo(1.4, 3.4); ctx.lineTo(2.6, 8.2); ctx.stroke();
    ctx.fillStyle = '#e85a8a'; ctx.beginPath(); ctx.moveTo(-1.2, -13.6); ctx.lineTo(-3.8, -15); ctx.lineTo(-3.8, -12.4); ctx.closePath(); ctx.moveTo(-1.2, -13.6); ctx.lineTo(1.4, -15); ctx.lineTo(1.4, -12.4); ctx.closePath(); ctx.fill(); // a bow on the hair
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = .55; ctx.beginPath(); ctx.moveTo(2.8, -10.3); ctx.lineTo(3.9, -11.1); ctx.moveTo(2.5, -10); ctx.lineTo(3.5, -10.6); ctx.stroke(); ctx.fillStyle = 'rgba(220,90,110,.7)'; ctx.fillRect(2, -6.8, 1.8, .8); // lashes and lips
    ctx.restore();
  }
  function dtDrawNpc(n) {
    const x = n.x, y = n.y, sit = n.kind === 'sit', by = sit ? 4 : 0, ev = n.id && n.kind !== 'sleep' ? evoStageOf(n.id) : 0;
    if (n.kind === 'sleep' && n.id && evoStageOf(n.id)) { ctx.save(); ctx.translate(x + 19, y - 2); ctx.rotate(-Math.PI / 2); evoDraw(n.id, evoStageOf(n.id), 0, 0, 1.12, 1, 0, false, -1, false); ctx.restore(); ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 2; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; const zy2 = y - 22 - ((n.t * 8) % 12); ctx.strokeText('z', x + 8, zy2); ctx.fillText('z', x + 8, zy2); ctx.strokeText('Z', x + 14, zy2 - 6); ctx.fillText('Z', x + 14, zy2 - 6); ctx.restore(); return; } // (an evolved one keeps her look while she sleeps)
    if (n.kind === 'sleep') { ctx.save(); drawGuy(x, y - 2, 1.12, { face: 1, walk: false, t: 0, shirt: n.shirt, pants: n.pants, hair: n.hair, sword: false, real: undefined, lying: true }); ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 2; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; const zy = y - 16 - ((n.t * 8) % 12); ctx.strokeText('z', x + 8, zy); ctx.fillText('z', x + 8, zy); ctx.strokeText('Z', x + 14, zy - 6); ctx.fillText('Z', x + 14, zy - 6); ctx.restore(); return; }
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 7, 2.6, 0, 0, 6.3); ctx.fill(); ctx.restore();
    if (ev) { ctx.save(); if (sit) { ctx.beginPath(); ctx.rect(x - 16, y - 44, 32, 52); ctx.clip(); } evoDraw(n.id, ev, x, y + by, 1.12, n.face, n.t * 1.3, n.walk, n.ws === 'swing' ? (n.wt || 0) : n.sw ? (n.sw + 1.1) / 2.2 * .22 : -1, false); ctx.restore(); } else {
    ctx.save(); if (sit) { ctx.beginPath(); ctx.rect(x - 14, y - 34, 28, 41.5); ctx.clip(); }
    if (n.fem) dsFemBack(x, y + by, 1.12, n.face, n); drawGuy(x, y + by, 1.12, { face: n.face, walk: n.walk, t: n.t * 1.3, shirt: n.shirt, pants: n.pants, hair: n.hair, arms: false, sword: !!n.sword, real: n.sword ? 0 : undefined, swingAng: .2 + (n.sw || 0) }); if (n.fem) dsFemFront(x, y + by, 1.12, n.face, n); ctx.restore();
    ctx.save(); ctx.translate(x, y + by); ctx.scale(n.face * 1.12, 1.12);
    if (n.hat === 'hat') { ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.ellipse(.4, -13.4, 6.4, 1.6, 0, 0, 6.3); ctx.fill(); ctx.fillRect(-3, -17.4, 6.8, 4.4); ctx.fillStyle = '#2a1a10'; ctx.fillRect(-3, -14.6, 6.8, 1.2); }
    else if (n.hat === 'hood') { ctx.fillStyle = '#3a3a48'; ctx.beginPath(); ctx.arc(.2, -12.6, 5.4, Math.PI * .95, Math.PI * 2.05); ctx.fill(); ctx.fillRect(-5.4, -13, 1.6, 5.2); ctx.fillRect(3.9, -13, 1.6, 5.2); } // (the hood frames the face: it no longer covers half of it)
    else if (n.hat === 'bandana') { ctx.fillStyle = '#b03030'; ctx.fillRect(-4.4, -13.4, 9.2, 2.6); ctx.beginPath(); ctx.moveTo(-4.4, -12); ctx.lineTo(-8, -10.5); ctx.lineTo(-4.4, -10.5); ctx.fill(); }
    if (n.wp === 'staff') { ctx.restore(); dsStaff(x, y + by, 1.12, n.face, n.t); ctx.save(); ctx.translate(x, y + by); ctx.scale(n.face * 1.12, 1.12); }
    else if (n.wp === 'sword') { ctx.fillStyle = '#9aa6b2'; ctx.fillRect(4.2, -3, 1.3, 11); ctx.fillStyle = '#6a4220'; ctx.fillRect(3.2, -3.6, 3.4, 1.2); }
    else if (n.wp === 'bow') { ctx.strokeStyle = '#6a4220'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(-6, -2, 8, -1.1, 1.1); ctx.stroke(); }
    else if (n.wp === 'axe') { ctx.fillStyle = '#6a4220'; ctx.fillRect(5, -6, 1.4, 14); ctx.fillStyle = '#aab0ba'; ctx.beginPath(); ctx.moveTo(6.4, -6); ctx.lineTo(10, -4); ctx.lineTo(6.4, -1.5); ctx.fill(); }
    ctx.restore(); }
    if (n.say) dtBubble(x, y - 24 - ev * 4 + by, n.say.txt);
    if (n.label) { const g = DS.guild.find(q => q.id === n.id), pt = DT_PATRONS.find(q => q.id === n.id); if (g && pt) { const S = dtAllyStats(pt.role, g.lv, pt.mod), rk = DT_RANKS_M[dtRankIdx(g.lv)]; ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(0,0,0,.65)'; ctx.font = 'bold 8px Georgia, serif'; ctx.fillStyle = '#e8f4ff'; ctx.strokeText(n.name + ' · ' + rk + ' · Nv ' + g.lv, x, y - 33 - ev * 4 + by); ctx.fillText(n.name + ' · ' + rk + ' · Nv ' + g.lv, x, y - 33 - ev * 4 + by); ctx.font = '7px system-ui'; ctx.fillStyle = '#ffd9a0'; const st = '❤' + S.maxHp + '  ' + (pt.role === 'healer' ? '💚' + S.heal : '⚔' + S.dmg); ctx.strokeText(st, x, y - 26 - ev * 4 + by); ctx.fillText(st, x, y - 26 - ev * 4 + by); ctx.restore(); } }
  }
  function dtBubble(x, y, txt) { dsBubble(x, y, txt); }
  function dtWorld(time) { // the campfire
    const T = city && city.dt; if (!T) return; const x = DT_FX, y = DT_FY;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 3, x, y, 70); g.addColorStop(0, 'rgba(255,170,70,.4)'); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 70, 0, 6.3); ctx.fill(); ctx.restore();
    for (let i = 0; i < 4; i++) { const f = .75 + .25 * Math.sin(time * 11 + i * 2), ox = (i - 1.5) * 4; ctx.fillStyle = i % 2 ? 'rgba(255,200,70,.95)' : 'rgba(255,120,30,.95)'; ctx.beginPath(); ctx.moveTo(x + ox - 4, y + 2); ctx.quadraticCurveTo(x + ox - 3, y - 12 * f - i, x + ox, y - 17 * f - i * 1.5); ctx.quadraticCurveTo(x + ox + 3, y - 10 * f, x + ox + 4, y + 2); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,240,180,.9)'; ctx.beginPath(); ctx.ellipse(x, y - 3, 2.6, 5, 0, 0, 6.3); ctx.fill();
    for (let i = 0; i < 5; i++) { const ph = (time * .7 + i * .37) % 1; ctx.fillStyle = `rgba(255,${180 - ph * 80},60,${1 - ph})`; ctx.fillRect(x + Math.sin(i * 5 + time * 2) * 7 - .7, y - 10 - ph * 34, 1.5, 1.5); }
  }
  function dtGround(time) { // the crystals breathe a little
    const m = time; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (grid[y][x] === 1 && MAP[y][x] === '#' && hash(x, y * 9) > .9) { const g = ctx.createRadialGradient(x * 32 + 16, y * 32 + 12, 1, x * 32 + 16, y * 32 + 12, 26); g.addColorStop(0, `rgba(130,120,255,${.28 + .12 * Math.sin(m * 2 + x)})`); g.addColorStop(1, 'rgba(100,90,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x * 32 + 16, y * 32 + 12, 26, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  // the disguise: a black detective's suit and a fedora, worn by the dragon (drawn in the dragon's own coordinates, see drawDragon): the coat wraps the body, the sleeve covers the arm, the tail comes out of the back and the feet show under the hem
  function dsDisguiseBody(d) {
    const c = ctx, hx = 9, hy = -8, mv = Math.hypot(d.vx || 0, d.vy || 0) > 10, sw = mv ? Math.sin(d.t * 9) : Math.sin(d.t * 2.5) * .35, br = Math.sin(d.t * 2.5) * .6;
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    // the coat: black wool, a little wider at the hem, swaying when he walks
    const coat = () => { c.beginPath(); c.moveTo(-9, -7); c.quadraticCurveTo(-14.5, -4, -14.6, 3); c.quadraticCurveTo(-15.4, 8, -16.4 + sw * .9, 10.4); c.quadraticCurveTo(-7, 12.4 + sw * .4, 0, 11 - sw * .4); c.quadraticCurveTo(7, 12.2, 15.2 - sw * .9, 10.2); c.quadraticCurveTo(14.6, 5, 13.2, 0); c.quadraticCurveTo(12.6, -5, 8, -7.4); c.quadraticCurveTo(0, -10, -9, -7); c.closePath(); };
    coat(); const cg = c.createLinearGradient(-15, 0, 15, 0); cg.addColorStop(0, '#1e1e26'); cg.addColorStop(.45, '#101015'); cg.addColorStop(1, '#262630'); c.fillStyle = cg; c.fill(); c.strokeStyle = '#050508'; c.lineWidth = 1.5; c.stroke();
    c.save(); coat(); c.clip();
    c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 1.1; for (const [x0, x1] of [[-10, -11.5], [-5, -5.6], [5.4, 6.4], [10, 11.6]]) { c.beginPath(); c.moveTo(x0, 6); c.quadraticCurveTo((x0 + x1) / 2 + 1, 9, x1, 13); c.stroke(); }
    c.strokeStyle = 'rgba(150,160,200,.16)'; c.lineWidth = .9; for (const [x0, x1] of [[-9, -10.5], [-4, -4.6], [6.4, 7.4], [11, 12.6]]) { c.beginPath(); c.moveTo(x0, 6); c.quadraticCurveTo((x0 + x1) / 2 + 1, 9, x1, 13); c.stroke(); }
    c.fillStyle = 'rgba(160,170,210,.16)'; c.beginPath(); c.ellipse(-8, -3, 5, 2.2, -.5, 0, 6.3); c.fill();
    c.restore();
    // belt, with its buckle
    c.save(); coat(); c.clip(); c.fillStyle = '#0a0a0e'; c.fillRect(-16, 3.4, 32, 3.2); c.fillStyle = 'rgba(160,170,210,.18)'; c.fillRect(-16, 3.4, 32, .8); c.restore();
    c.fillStyle = '#b8b8c4'; c.strokeStyle = '#2a2a32'; c.lineWidth = .8; c.beginPath(); c.roundRect(1.6, 3.2, 4.4, 3.6, .8); c.fill(); c.stroke(); c.fillStyle = '#0a0a0e'; c.fillRect(2.8, 4.2, 2, 1.6);
    // the opening of the jacket: white shirt, a dark red tie and the lapels
    c.fillStyle = '#e6e6ee'; c.beginPath(); c.moveTo(-.4, -8); c.lineTo(5.6, -8); c.lineTo(3.4, 3.4); c.lineTo(1.8, 3.4); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = .8; c.stroke();
    c.fillStyle = '#7a1520'; c.beginPath(); c.moveTo(1.6, -6.4); c.lineTo(3.6, -6.4); c.lineTo(4, -4); c.lineTo(3.4, 2.6); c.lineTo(2.6, 3.4); c.lineTo(1.8, 2.6); c.lineTo(1.2, -4); c.closePath(); c.fill(); c.fillStyle = '#5a0e16'; c.beginPath(); c.moveTo(1.6, -6.4); c.lineTo(3.6, -6.4); c.lineTo(3.2, -5); c.lineTo(2, -5); c.closePath(); c.fill();
    for (const [pts, fl] of [[[[-.4, -8], [1.8, 3.4], [-6, -3], [-5.6, -8.4]], '#22222c'], [[[5.6, -8], [3.4, 3.4], [10.6, -3], [9.6, -8.2]], '#2a2a36']]) { c.fillStyle = fl; c.strokeStyle = '#050508'; c.lineWidth = 1.2; c.beginPath(); pts.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); c.stroke(); c.save(); c.setLineDash([1.4, 1.6]); c.strokeStyle = 'rgba(170,180,220,.4)'; c.lineWidth = .7; c.beginPath(); pts.slice(0, 2).forEach(([x, y], k) => k ? c.lineTo(x + (x > 0 ? 1 : -1) * 0, y) : c.moveTo(x, y)); c.stroke(); c.restore(); }
    c.fillStyle = '#34343e'; for (const by of [-1.2, 9]) { c.beginPath(); c.arc(-3.6, by, 1, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(-3.9, by - .3, .35, 0, 6.3); c.fill(); c.fillStyle = '#34343e'; }
    c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = .9; c.beginPath(); c.moveTo(-12, 6.4); c.lineTo(-7, 6.4); c.moveTo(-12, 6.4); c.lineTo(-12, 8.4); c.stroke(); // pocket
    // the collar, turned up behind the neck
    c.fillStyle = '#16161c'; c.strokeStyle = '#050508'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-5.4, -8.2); c.quadraticCurveTo(-4, -12.6, 1.2, -11.4); c.quadraticCurveTo(5, -10.2, 7.4, -7.6); c.lineTo(5.6, -7.8); c.quadraticCurveTo(1, -9.6, -2.4, -7.6); c.closePath(); c.fill(); c.stroke();
    // the sleeve over the front arm, with a cuff and the little green hand
    const sg = c.createLinearGradient(5, 0, 14, 0); sg.addColorStop(0, '#16161c'); sg.addColorStop(1, '#2a2a34'); c.fillStyle = sg; c.strokeStyle = '#050508'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(7, -4.2); c.quadraticCurveTo(13.4, -2.4, 13.6, 3.2); c.lineTo(12.6, 6.6); c.lineTo(7.8, 7); c.quadraticCurveTo(5.6, 2, 7, -4.2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2e2e38'; c.beginPath(); c.moveTo(7.8, 6); c.lineTo(12.8, 5.6); c.lineTo(12.6, 7.4); c.lineTo(7.9, 7.8); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e6e6ee'; c.fillRect(8.4, 7.2, 4, .8);
    c.fillStyle = '#4fbf5a'; c.strokeStyle = '#2f8a3f'; c.lineWidth = 1; c.beginPath(); c.ellipse(10.4, 9.2, 2.6, 2.1, .2, 0, 6.3); c.fill(); c.stroke(); c.fillStyle = '#fff'; for (const ox of [-1.4, 0, 1.4]) c.fillRect(10.4 + ox - .4, 10.6, .8, 1.1);
    // a thin shadow of the coat over the legs
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 11.4, 12, 1.5, 0, 0, 6.3); c.fill();
    c.restore();
  }
  function dsDisguiseHat(d) { // the fedora, drawn after the head: black felt with a crease and a grey band, sitting between the horns so the eye stays in sight
    const c = ctx, hx = 9, hy = -8; c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = 'rgba(0,0,0,.26)'; c.beginPath(); c.ellipse(hx + .8, hy - 5.8, 9.2, 2.6, -.04, 0, 6.3); c.fill(); // the brim's shadow over the head
    const bg = c.createLinearGradient(0, hy - 12, 0, hy - 6), by = hy - 9.4; bg.addColorStop(0, '#26262e'); bg.addColorStop(1, '#0c0c10'); c.fillStyle = bg; c.strokeStyle = '#030306'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(hx + .4, by, 11.2, 3, -.06, 0, 6.3); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(hx - 6, by - .6); c.quadraticCurveTo(hx - 7, by - 8.4, hx - 2.6, by - 9.2); c.quadraticCurveTo(hx - .4, by - 7.2, hx + 1.4, by - 7.6); c.quadraticCurveTo(hx + 3, by - 7.2, hx + 3.8, by - 9.2); c.quadraticCurveTo(hx + 8, by - 8.4, hx + 7, by - .6); c.closePath(); const hg = c.createLinearGradient(hx - 7, 0, hx + 7, 0); hg.addColorStop(0, '#1a1a20'); hg.addColorStop(.5, '#2e2e38'); hg.addColorStop(1, '#16161c'); c.fillStyle = hg; c.fill(); c.stroke();
    c.fillStyle = '#4a4a58'; c.strokeStyle = '#0c0c10'; c.lineWidth = .8; c.beginPath(); c.moveTo(hx - 6.3, by - 2.4); c.quadraticCurveTo(hx + .4, by - 1.4, hx + 7.2, by - 2.4); c.lineTo(hx + 7.1, by - .8); c.quadraticCurveTo(hx + .4, by + .2, hx - 6.1, by - .8); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(190,200,230,.22)'; c.beginPath(); c.ellipse(hx - 3.2, by - 6.4, 2.2, 1, -.3, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(hx + 5.2, by - .2, 3.2, .7, -.06, 0, 6.3); c.fill();
    c.restore();
  }
  // ---------- the guild of the town: register as a hero (with a rank like everybody else) and take missions ----------
  const DT_RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
  const DT_MISSIONS = [
    { id: 'goblin', name: 'Madriguera de goblins', ico: '👺', rank: 'F', desc: 'Una mazmorra pequeña y ruidosa, ideal para empezar.', rew: '◆ 15 de energía', need: 2, lv: 1, map: 'dgoblin' },
    { id: 'valdoro', name: 'La mazmorra abandonada de Valdoro', ico: '🏚️', rank: 'F', desc: 'Dicen que quedó vacía... ¿o no?', rew: '◆ 20 de energía', need: 3, lv: 5, map: 'dhouse' },
    { id: 'tunel', name: 'El túnel de las Raíces', ico: '🐍', rank: 'F', desc: 'Un largo túnel de tierra lleno de lobos con cuernos. Algo grande se arrastra al fondo.', rew: '◆ 30 de energía', need: 3, lv: 10, map: 'dtunnel' },
    { id: 'cripta', name: 'La cripta del sapo', ico: '🐸', rank: 'E', desc: 'Un pantano subterráneo con ranas enormes y un Rey Sapo con corona. Mucho más duro que las mazmorras F.', rew: '◆ 60 de energía y un arma', need: 3, lv: 15, map: 'dfrog' },
    { id: 'forja', name: 'La forja de los golems', ico: '🌋', rank: 'E', desc: 'Una forja de piedra negra con ríos de lava. Golems de roca y un gólem de hierro con un martillo enorme.', rew: '◆ 80 de energía y un arma', need: 3, lv: 20, map: 'dforge' },
    { id: 'slime', name: 'La gruta de los slimes', ico: '🟢', rank: 'E', desc: 'Una gruta húmeda llena de slimes. A veces se funden en uno enorme... y al fondo reina King Slime.', rew: '◆ 85 de energía y un arma', need: 3, lv: 25, map: 'dslime' },
    { id: 'topos', name: 'Las madrigueras de los topos', ico: '⛏️', rank: 'D', desc: 'Túneles de tierra llenos de topos con garras afiladas. Al fondo, un Super Topo que se esconde bajo tierra. Mucho más duro que las mazmorras E.', rew: '◆ 160 de energía y un arma', need: 3, lv: 30, map: 'dmole' },
  ];
  function dtReq(m) { // the dungeon asks for a number of members in your guild (any kind)
    const have = DS.guild.length, ok = have >= m.need;
    return { ok, parts: [{ label: m.need + ' miembros en tu gremio (tienes ' + have + ')', ok }] };
  }
  const dtGuild = document.createElement('div'); dtGuild.id = 'dtGuild'; document.body.appendChild(dtGuild);
  const dtGuildBtn = document.createElement('button'); dtGuildBtn.id = 'dtGuildBtn'; dtGuildBtn.hidden = true; dtGuildBtn.innerHTML = '📜 Entrar al gremio'; document.body.appendChild(dtGuildBtn);
  const dtHeroPill = document.createElement('div'); dtHeroPill.id = 'dtHeroPill'; dtHeroPill.hidden = true; document.body.appendChild(dtHeroPill);
  { const css = document.createElement('style'); css.textContent = `#dtGuildBtn { position: fixed; left: 50%; bottom: calc(120px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 11px 20px; border-radius: 999px; border: 2px solid #ffe0a0; background: linear-gradient(180deg, #c8861e, #7a4a0a); color: #fff6dc; font: bold 15px system-ui, sans-serif; box-shadow: 0 4px 0 #3a2006, 0 0 18px rgba(255,190,90,.6) } #dtGuildBtn[hidden] { display: none }
    #dtHeroPill { position: fixed; top: calc(38px + env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); z-index: 39; padding: 3px 12px; border-radius: 12px; background: rgba(14,24,48,.76); border: 1.5px solid #6ab0ff; color: #cfe6ff; font: bold 11px Georgia, serif; white-space: nowrap } #dtHeroPill[hidden] { display: none }
    #dtGuild { position: fixed; inset: 0; z-index: 68; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(40,24,12,.85), rgba(4,2,8,.95)); font-family: Georgia, 'Times New Roman', serif; animation: dsAnnIn .3s both }
    .dtBox { position: relative; width: min(94vw, 380px); max-height: 92vh; overflow-y: auto; padding: 16px 14px 14px; border-radius: 16px; background: linear-gradient(180deg, #f2e6c6, #dccba0); color: #2a1a0a; border: 3px solid #8a5a2a; box-shadow: 0 12px 40px rgba(0,0,0,.7), inset 0 0 0 2px rgba(255,255,255,.35) }
    .dtBox h3 { margin: 0; text-align: center; font-size: 17px; color: #5a2a0a } .dtBox .sub { text-align: center; margin: 1px 0 8px; font-size: 11px; color: #7a5a3a; font-style: italic }
    .dtBox .clerk { display: flex; gap: 8px; align-items: flex-start; margin-bottom: 8px } .dtBox .clerk i { font-style: normal; font-size: 26px; line-height: 1 } .dtBox .clerk p { margin: 0; padding: 6px 9px; border-radius: 10px; background: #fff8e4; border: 1.5px solid #8a6a3a; font-size: 12.5px; line-height: 1.35 }
    .dtBox .lic { position: relative; display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 10px; background: linear-gradient(135deg, #f6efd8, #e6d6a8); border: 2px solid #8a6a3a; margin-bottom: 8px; box-shadow: inset 0 0 0 1px rgba(255,255,255,.5) }
    .dtBox .lic .badge { flex: none; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; font: bold 30px Georgia, serif; color: #fff; background: radial-gradient(circle at 35% 30%, #ff8a6a, #b8281a); border: 3px solid #5a140a; box-shadow: 0 3px 6px rgba(0,0,0,.4) } .dtBox .lic.off .badge { background: radial-gradient(circle at 35% 30%, #cfc6b0, #8a8270); border-color: #5a5444; font-size: 26px }
    .dtBox .lic b { display: block; font-size: 14px } .dtBox .lic small { display: block; font-size: 11px; color: #6a4a2a; line-height: 1.35 } .dtBox .lic .stamp { position: absolute; right: 8px; top: 6px; transform: rotate(-12deg); border: 2px solid #c0301c; color: #c0301c; font: bold 11px Georgia, serif; padding: 1px 6px; border-radius: 3px; animation: dtStamp .45s cubic-bezier(.2,1.6,.4,1) both } @keyframes dtStamp { from { transform: rotate(-12deg) scale(3); opacity: 0 } to { transform: rotate(-12deg) scale(1); opacity: 1 } }
    .dtBox .btn { display: block; width: 100%; padding: 9px 12px; border-radius: 999px; border: 2px solid #1f5a1a; background: linear-gradient(180deg, #5ab84a, #2f7a2a); color: #fff; font: bold 13px system-ui, sans-serif; cursor: pointer }
    .dtBox .btn.alt { border-color: #8a5a2a; background: #e8d6a8; color: #4a2a10 } .dtBox .btn:disabled { opacity: .5; filter: grayscale(.6); cursor: default }
    .dtBox h4 { margin: 10px 0 5px; font-size: 13px; color: #5a2a0a; letter-spacing: .04em } .dtBox .ms { display: flex; gap: 8px; padding: 8px; border-radius: 10px; background: #fbf3dc; border: 1.5px solid #9a7a4a; margin-bottom: 6px } .dtBox .ms.on { border-color: #2f7a2a; background: #eef6dc }
    .dtBox .ms .ic { flex: none; font-size: 26px; line-height: 1.1 } .dtBox .ms .tx { flex: 1; min-width: 0 } .dtBox .ms b { font-size: 12.5px } .dtBox .ms .rk { display: inline-block; margin-left: 4px; padding: 0 6px; border-radius: 8px; background: #7a1d1d; color: #fff2d8; font: bold 10px system-ui, sans-serif } .dtBox .ms p { margin: 2px 0 4px; font-size: 11.5px; line-height: 1.3; color: #4a3220 } .dtBox .ms small { display: block; font-size: 10.5px; color: #6a4a2a } .dtBox .ms .btn { width: auto; padding: 5px 12px; font-size: 11.5px; margin-top: 4px }
    .dtBox .foot { text-align: center; margin-top: 6px; font-size: 11px; color: #7a5a3a; font-style: italic }
    .dtX { position: absolute; top: 6px; right: 6px; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #fff; background: #d23a2a; color: #fff; font: bold 17px/1 system-ui, sans-serif; box-shadow: 0 3px 8px rgba(0,0,0,.5) }`; document.head.appendChild(css); }
  let dtJustReg = false;
  function dtGuildRender() { // (the scroll stays where you were: the panel is redrawn on every tap)
    const sBox = dtGuild.querySelector('.dtBox'), sKeep = sBox ? sBox.scrollTop : 0, sKeepG = dtGuild.scrollTop;
    const hero = DS.hero, rk = DS.hrank || 'F', ri = DT_RANKS.indexOf(rk);
    const talk = !hero ? 'Bienvenido al gremio. Para tomar misiones necesitas una <b>licencia de héroe</b>. ¿Nombre? ...«Detective», qué original. Firme aquí.' : dtJustReg ? 'Listo: ficha registrada, <b>rango F</b>. Para empezar a hacer misiones debe <b>reclutar al menos a un miembro</b> y pasar el <b>Examen del gremio</b>.' : DS.exam !== 'passed' ? (DS.guild.length ? 'Ya tiene compañero, detective. Cuando quiera, el <b>Examen del gremio</b>.' : 'Su ficha está registrada, pero antes de las misiones necesita <b>un miembro en su gremio</b>. Pruebe en la taberna.') : 'Detective. ¿Qué misión va a tomar hoy?';
    const promo = hero && DS.exam !== 'passed' ? dgiExamBlock() : '', skl = hero ? dtSkillsOf('balanced', DS.dl || 1).map(x => x.n).concat((DS.dl || 1) >= 5 ? ['Arañazo'] : []).join(', ') : '';
    const lic = hero
      ? `<div class="lic"><div class="badge">${rk}</div><div><b>Licencia de Héroe</b><small>Nombre: «El Detective»<br>Rango: ${rk} · Misiones completadas: ${DS.mdone | 0}${skl ? '<br>Habilidades: ' + skl : ''}</small></div>${dtJustReg ? '<div class="stamp">REGISTRADO</div>' : ''}</div>`
      : `<div class="lic off"><div class="badge">?</div><div><b>Sin licencia</b><small>Regístrate para recibir un rango de héroe, igual que el resto.</small></div></div><button class="btn" id="dtReg">📝 Registrarme como héroe</button>`;
    const ms = DT_MISSIONS.map(m => { const rq = dtReq(m), rqTxt = '<small>Requisitos: ' + rq.parts.map(p => (p.ok ? '✔ ' : '✘ ') + p.label).join(' · ') + '</small>'; const on = DS.miss.includes(m.id), lock = !hero ? 'Regístrate primero' : DS.exam !== 'passed' ? 'Aprueba primero el Examen del gremio' : DT_RANKS.indexOf(m.rank) > ri ? 'Requiere rango ' + m.rank + ' de héroe (sube de nivel: rango E a nivel 15)' : '';
      return `<div class="ms${on ? ' on' : ''}"><div class="ic">${m.ico}</div><div class="tx"><b>${m.name}</b><span class="rk">Mazmorra ${m.rank}</span><p>${m.desc}</p><small>Misión: atacar la mazmorra · Recompensa: ${m.rew}</small><small>👥 Equipo recomendado: 3 miembros de nivel ${m.lv || '?'}</small>${rqTxt}${on ? '<small style="color:#2f7a2a"><b>✔ Misión aceptada.</b>' + (m.map ? '</small>' + (rq.ok ? '<button class="btn" data-go="' + m.map + '">▶ Entrar a la mazmorra</button>' : '<button class="btn" disabled>🔒 Te falta: ' + rq.parts.filter(p => !p.ok).map(p => p.label).join(', ') + '</button>') : ' Podrás iniciarla cuando se abran más mazmorras.</small>') + '<button class="btn alt" data-drop="' + m.id + '">Abandonar</button>' : lock ? '<button class="btn" disabled>🔒 ' + lock + '</button>' : '<button class="btn" data-take="' + m.id + '">Aceptar misión</button>'}</div></div>`; }).join('');
    dtGuild.innerHTML = `<div class="dtBox"><button class="dtX" aria-label="Cerrar">✕</button><h3>📜 Recepción del Gremio</h3><div class="sub">Elena, la recepcionista</div><div class="clerk"><i>👩</i><p>${talk}</p></div>${lic}${promo}${DS.exam === 'passed' ? '<h4>🗺️ TABLÓN DE MISIONES</h4>' + ms + '<div class="foot">Más mazmorras y misiones, próximamente.</div>' : (hero ? '' : '')}</div>`;
    dtGuild.querySelector('.dtX').addEventListener('click', dtGuildClose);
    const reg = dtGuild.querySelector('#dtReg'); if (reg) reg.addEventListener('click', () => { DS.hero = true; skGrant('detective'); DS.hrank = DT_RANKS_M[dtRankIdx(DS.dl || 1)]; dsSave(); dtJustReg = true; dsSnd('chirp'); dsSnd('thud'); dtGuildRender(); say('🛡️ Eres héroe de rango F', '#9ad0ff', true); });
    const ex = dtGuild.querySelector('#dtExam'); if (ex) ex.addEventListener('click', () => dgiExamStart());
    for (const b of dtGuild.querySelectorAll('[data-take]')) b.addEventListener('click', () => { if (!DS.miss.includes(b.dataset.take)) DS.miss.push(b.dataset.take); dsSave(); dsSnd('chirp'); dtJustReg = false; dtGuildRender(); });
    for (const b of dtGuild.querySelectorAll('[data-go]')) b.addEventListener('click', () => { dtGuildClose(); travel(b.dataset.go); });
    for (const b of dtGuild.querySelectorAll('[data-drop]')) b.addEventListener('click', () => { DS.miss = DS.miss.filter(x => x !== b.dataset.drop); dsSave(); dtJustReg = false; dtGuildRender(); });
    const nBox = dtGuild.querySelector('.dtBox'); if (nBox) nBox.scrollTop = sKeep; dtGuild.scrollTop = sKeepG;
  }
  function dtGuildOpen() { if (shopOpen) return; resetJoy(); fireHeld = false; shopOpen = true; dtJustReg = false; dtGuildRender(); dtGuild.style.display = 'flex'; }
  function dtGuildClose() { dtGuild.style.display = 'none'; shopOpen = false; dtJustReg = false; }
  dtGuildBtn.addEventListener('click', e => { e.stopPropagation(); if (mode === 'dstown' && dtNearGuild() && !shopOpen && !trans) travel('dguild'); });
  // ---------- the tavern: join a party of adventurers; they grow stronger as you go on missions together ----------
  const DT_ROLE = { healer: { hp: .8, dmg: .5, sp: 1, tag: '✚ Curandero' }, tank: { hp: 1.5, dmg: .8, sp: 1, tag: '🛡️ Defensor' }, striker: { hp: .8, dmg: 1.4, sp: 1.08, tag: '⚔️ Atacante' }, balanced: { hp: 1, dmg: 1, sp: 1, tag: '⚖️ Equilibrado' } };
  const DT_MAXLV = 100, dtNeed = lv => Math.round(14 + 5 * lv + .3 * lv * lv); // xp to go from level lv to lv + 1 (max level 100): it gets steeper with every level; higher dungeons pay more (see each mission's xpMul)
  const dtG = lv => lv <= 10 ? lv : 10 + (lv - 10) * .45; // what a level is worth in stats: it flattens out after level 10
  function dtAllyStats(role, lv, mod) { // a healer's "damage" is his healing: it grows with his level
    const R = DT_ROLE[role] || DT_ROLE.balanced, M = mod || {}, g = dtG(lv), heal = role === 'healer' ? +((.8 + .25 * g) * (M.dmg || 1)).toFixed(1) : 0, rk = dtRankIdx(lv), tr = rk >= 1 && role === 'balanced' ? 1.1 : 1; // (balanced ones get "Entrenado" at rank E)
    return { maxHp: Math.max(3, Math.round((6 + 2 * g) * R.hp * (M.hp || 1) * tr)), dmg: role === 'healer' ? heal : +((1.4 + .4 * g) * R.dmg * (M.dmg || 1) * tr).toFixed(1), heal, sp: R.sp * (1 + .02 * Math.min(lv, 25)) * (M.sp || 1), cdm: M.cdm || 1, regen: M.regen || 0, dodge: M.dodge || 0 };
  }
  // ---- speed is now the speed of the blows (everybody walks the same); every blow takes a good while ----
  const DT_ATK_MIN = 2.1, DT_ATK_RND = .8, DT_ATK_AVG = DT_ATK_MIN + DT_ATK_RND / 2; // seconds between blows at speed 1
  // ---- trust (Confianza): it grows with every mission you do together; at each level the member shares 10% of his best stat with the whole party (you too) ----
  const DT_TR_STEPS = [3, 8, 16, 28, 45], DT_TR_NAMES = ['Desconocido', 'Conocido', 'Amigo', 'Compañero', 'Camarada', 'Hermano de armas'];
  const dtTrustLv = pts => { let l = 0; while (l < DT_TR_STEPS.length && pts >= DT_TR_STEPS[l]) l++; return l; };
  function dtBestKey(st, role, lv) { // his strongest stat, compared with a plain adventurer of the same level
    const b = dtAllyStats('balanced', lv, null), r = { hp: st.maxHp / b.maxHp, dmg: (role === 'healer' ? st.heal / Math.max(.1, dtAllyStats('healer', lv, null).heal) : st.dmg / b.dmg), sp: st.sp / b.sp };
    return Object.keys(r).sort((p, q) => r[q] - r[p])[0];
  }
  // ---- the weapons of the bosses: each one comes from a dungeon boss, lives in the chest of the barracks and can be carried by you or by one member ----
  const DT_WEAPONS = [
    { id: 'gruk', boss: 'Gruk', name: 'Garras de Gruk', d: 'Las dos hojas curvas y astilladas del jefe goblin: golpes más rápidos.', fx: '+25% vel. de ataque', sp: .25, dmg: 0, hp: 0, from: 'Madriguera de goblins', chance: .9 },
    { id: 'maldric', boss: 'Maldric', name: 'Cuchilla de Maldric', d: 'El cuchillo de carnicero del anfitrión maldito: pesado y brutal.', fx: '+30% de daño · −10% de vida', sp: 0, dmg: .3, hp: -.1, from: 'La casa abandonada de Valdoro', chance: .89 },
    { id: 'ofidia', boss: 'Ofidia', name: 'Colmillo de Ofidia', d: 'Un colmillo de la serpiente de las raíces, todavía con veneno.', fx: '+15% de daño · +10% vel. de ataque', sp: .1, dmg: .15, hp: 0, from: 'El túnel de las Raíces', chance: .85 },
    { id: 'crown', boss: 'Rey Sapo', name: 'La corona del rey', d: 'La corona dorada del Rey Sapo: el arma de rango E más poderosa, muy por encima de las de rango F.', fx: '+45% de daño · +20% de vida · +15% vel. de ataque', sp: .15, dmg: .45, hp: .2, from: 'La cripta del sapo', chance: .8, rank: 'E' },
    { id: 'maillo', boss: 'Ferrox', name: 'El martillo de Ferrox', d: 'El martillo de hierro de la forja: pesado, lento y devastador.', fx: '+55% de daño · +15% de vida · +10% vel. de ataque', sp: .1, dmg: .55, hp: .15, from: 'La forja de los golems', chance: .75, rank: 'E' },
    { id: 'gota', boss: 'King Slime', name: 'La gota del rey', d: 'Una gelatina dorada que no se deshace: blanda, resistente y pegajosa.', fx: '+40% de daño · +30% de vida · +5% vel. de ataque', sp: .05, dmg: .4, hp: .3, from: 'La gruta de los slimes', chance: .75, rank: 'E' },
    { id: 'garras', boss: 'Super Topo', name: 'Garras del Super Topo', d: 'Las enormes garras del rey de las madrigueras: cavan, rasgan y no se detienen.', fx: '+65% de daño · +20% de vida · +20% vel. de ataque', sp: .2, dmg: .65, hp: .2, from: 'Las madrigueras de los topos', chance: .75, rank: 'D' },
  ];
  const DT_WP_MAX = 20; // the chest has room for many more bosses to come
  function dtApplyWeapon(S, wid, role) { // the stats of someone carrying a weapon
    const W = DT_WEAPONS.find(w => w.id === wid); if (!W || !DS.wp[wid]) return S;
    return { ...S, maxHp: Math.max(3, Math.round(S.maxHp * (1 + W.hp))), dmg: +(S.dmg * (1 + W.dmg)).toFixed(1), heal: role === 'healer' ? +(S.heal * (1 + W.dmg)).toFixed(1) : S.heal, sp: +(S.sp * (1 + W.sp)).toFixed(3) };
  }
  function dtPartyStats(list) { // the stats of each member of a party (and of the dragon) once the trust of the party is counted
    const mem = list.map(m => dtAllyStats(m.role, m.lv, m.mod)), dr = dtAllyStats('balanced', DS.dl || 1, null);
    list.forEach((g, gi) => { const tl = g.tl | 0; if (!tl) return; const st = mem[gi], k = dtBestKey(st, g.role, g.lv), amt = (k === 'hp' ? st.maxHp : k === 'dmg' ? st.dmg : st.sp) * .1 * tl;
      const give = (R, role) => { if (k === 'hp') R.maxHp = Math.round(R.maxHp + amt); else if (k === 'sp') R.sp = +(R.sp + amt).toFixed(3); else { R.dmg = +(R.dmg + amt).toFixed(1); if (role === 'healer') R.heal = +(R.heal + amt).toFixed(1); } };
      list.forEach((o, oi) => { if (oi !== gi) give(mem[oi], o.role); }); give(dr, 'balanced'); });
    return { members: mem.map((s, i) => dtApplySkills(dtApplyWeapon(s, DS.eq[list[i].id], list[i].role), list[i], list[i].lv)), dragon: dtApplyWeapon(dr, DS.eq.dragon, 'balanced') };
  }
  let DSD = { maxHp: 8, dmg: 1.8, sp: 1 }; // the dragon's stats in Dungeon Story: a plain rank F adventurer, and it levels up by itself
  function dsRankSync() {
    if ((DS.dl || 1) >= 5 && !DS.clawSeen) { DS.clawSeen = true; dsSave(); setTimeout(() => say('🐾 ¡Aprendes Arañazo! Botón de garra: un zarpazo cercano (recarga 3 s)', '#ffe08a', true), 500); } // your rank rises with your level, like everybody else's, and each rank brings a skill of the ladder of the balanced ones
    if (!DS.hero) return; const ri = dtRankIdx(DS.dl || 1), r = DT_RANKS_M[ri]; if (r === DS.hrank) return; DS.hrank = r; const sk = ri > 0 ? DT_LADDER.balanced[ri - 1] : null; dsSave();
    setTimeout(() => say('⭐ ¡Subes a rango ' + r + (sk ? ' y aprendes ' + sk.n + '!' : '!'), '#ffe08a', true), 900);
  }
  function dsDragonApply(full) { DSD = dtPartyStats(dgPartyList()).dragon; dragon.maxHp = DSD.maxHp; dragon.hp = full ? DSD.maxHp : Math.min(DSD.maxHp, Math.max(1, dragon.hp)); }
  const dsFireMul = () => DSD.dmg * DSD.sp / DT_ATK_AVG * 1.7 / 45 * // (the flame is a continuous stream of damage: see dgFlame)
     (city && city.gb && city.gb.pbuff > 0 ? 1.2 : 1) * dgTeamMul(); // the dragon's fire does, each second, what a blow of an adventurer like it does in the time between his blows
  // the rank of a member rises every few levels, and each rank brings a stronger skill (the same ladder for everyone of the same role)
  const DT_RANKS_M = ['F', 'E', 'D', 'C', 'B', 'A', 'S'], DT_RANK_LV = [1, 15, 30, 45, 60, 75, 90]; // a new rank every 15 levels // the levels where the rank rises
  const dtRankIdx = lv => Math.min(6, Math.floor(lv / 15));
  const DT_LADDER = {
    striker: [{ k: 'edge', n: 'Filo afilado', d: '+15% de daño' }, { k: 'frenzy', n: 'Frenesí', d: 'Los golpes seguidos suman +10% de daño (hasta +30%)' }, { k: 'exec', n: 'Ejecutor', d: '+50% de daño a enemigos con menos del 30% de vida' }],
    tank: [{ k: 'tough', n: 'Piel dura', d: 'Recibe un 15% menos de daño' }, { k: 'wall', n: 'Muro de acero', d: 'Con menos de la mitad de vida recibe un 30% menos de daño' }, { k: 'bastion', n: 'Bastión', d: 'Absorbe un golpe completo (enfriamiento 6 s)', cd: 6 }],
    balanced: [{ k: 'trained', n: 'Entrenado', d: '+10% de vida y de daño' }, { k: 'second', n: 'Segundo aire', d: 'Al bajar del 25% de vida se cura un 40% (una vez por misión)' }, { k: 'discipline', n: 'Disciplina', d: 'Los aliados cercanos pegan un 10% más fuerte' }],
    healer: [{ k: 'aura', n: 'Atención', d: 'Cura un 50% más a quien tiene menos del 40% de vida' }, { k: 'splash', n: 'Cura en cadena', d: 'Cada cura también cura la mitad a otro aliado herido cercano' }, { k: 'revive', n: 'Último aliento', d: 'Revive a un aliado caído con el 30% de vida (una vez por misión)' }],
  };
  const dtSkillsOf = (role, lv) => (DT_LADDER[role] || []).slice(0, dtRankIdx(lv));
  const dtStatTxt = (role, S) => '❤ ' + S.maxHp + (role === 'healer' ? '  ·  💚 ' + S.heal : '  ·  ⚔ ' + S.dmg);
  const dtTavBtn = document.createElement('button'); dtTavBtn.id = 'dtTavBtn'; dtTavBtn.hidden = true; dtTavBtn.innerHTML = '🍺 Entrar a la taberna'; document.body.appendChild(dtTavBtn);
  { const css = document.createElement('style'); css.textContent = `#dtTavBtn { position: fixed; left: 50%; bottom: calc(120px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 11px 20px; border-radius: 999px; border: 2px solid #ffe0a0; background: linear-gradient(180deg, #b8641e, #6a300a); color: #fff6dc; font: bold 15px system-ui, sans-serif; box-shadow: 0 4px 0 #3a1806, 0 0 18px rgba(255,160,70,.6) } #dtTavBtn[hidden] { display: none }`; document.head.appendChild(css); }
  let dtSpawnAt = null; // where you appear in town (after leaving the tavern: at its door)
  dtTavBtn.addEventListener('click', e => { e.stopPropagation(); if (mode === 'dstown' && dtNearTav() && !shopOpen) travel('dtavern'); });
  const dtBarBtn = document.createElement('button'); dtBarBtn.id = 'dtBarBtn'; dtBarBtn.hidden = true; dtBarBtn.innerHTML = '🛡️ Entrar al cuartel'; document.body.appendChild(dtBarBtn);
  { const css = document.createElement('style'); css.textContent = `#dtBarBtn { position: fixed; left: 50%; bottom: calc(120px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; padding: 11px 20px; border-radius: 999px; border: 2px solid #c8f0c0; background: linear-gradient(180deg, #3a8a4a, #1a4a24); color: #f0fff0; font: bold 15px system-ui, sans-serif; box-shadow: 0 4px 0 #0a2a10, 0 0 18px rgba(120,230,140,.55) } #dtBarBtn[hidden] { display: none }`; document.head.appendChild(css); }
  dtBarBtn.addEventListener('click', e => { e.stopPropagation(); if (mode === 'dstown' && dtNearBar() && !shopOpen) travel('dbarracks'); });
  const dtNearShop = () => !!city && Math.hypot(dragon.x - 26.5 * 32, dragon.y - 4.45 * 32) < 44;
  const dtNearBar = () => !!city && Math.hypot(dragon.x - 19 * 32, dragon.y - 4.45 * 32) < 44;
  const dtNearTav = () => !!city && Math.hypot(dragon.x - 4 * 32, dragon.y - 4.45 * 32) < 44;
  const dtNearGuild = () => !!city && Math.hypot(dragon.x - 11.5 * 32, dragon.y - 4.45 * 32) < 44;
  function dtUi() { const town = mode === 'dstown' && !!city && !!city.dt; const gb = town && !shopOpen && !trans && !cine && dtNearGuild(); if (dtGuildBtn.hidden === gb) dtGuildBtn.hidden = !gb; const tb = town && !shopOpen && !trans && !cine && dtNearTav(); if (dtTavBtn.hidden === tb) dtTavBtn.hidden = !tb; const sb = town && !shopOpen && !trans && !cine && dtNearShop(); if (dtShopBtn.hidden === sb) dtShopBtn.hidden = !sb; const bb = town && !shopOpen && !trans && !cine && dtNearBar(); if (dtBarBtn.hidden === bb) dtBarBtn.hidden = !bb; const hp = town && DS.hero && !trans; if (dtHeroPill.hidden === hp) dtHeroPill.hidden = !hp; if (hp) { const tx = '🛡️ Héroe · Rango ' + (DS.hrank || 'F') + (DS.guild.length ? ' · 👥 ' + DS.guild.length + '/3' : '') + (DS.beers ? ' · 🍺 ' + DS.beers : ''); if (dtHeroPill.textContent !== tx) dtHeroPill.textContent = tx; } if (!town && dtGuild.style.display === 'flex') { dtGuild.style.display = 'none'; shopOpen = false; } }
  registerMap({ id: 'dstown', challenge: true, hidden: true, name: 'El pueblo de la caverna', label: 'El pueblo', ico: '🏘️', boss: '—', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DT_MAP, paint: m => dtPaint(m), fights: [], citizens: 0, start: { x: 1.6, y: 10.4 }, testStart: { x: 1.6, y: 10.4 }, greeting: '🏘️ El pueblo de la caverna', bg: '#08060c',
    torches: () => [[3.2, 4.3], [6.1, 4.3], [10.1, 4.3], [13.1, 4.3], [18.1, 4.3], [20.9, 4.3], [16.5, 5.2], [9.0, 8.6], [14.5, 8.8], [24.3, 4.3], [29.0, 4.3], [27.5, 7.5]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7 })),
    light: () => 'rgba(8,5,18,.6)', onEnter: () => dtEnter(), update: dt => dtUpdate(dt), drawGround: t => dtGround(t), drawWorld: t => dtWorld(t) });
