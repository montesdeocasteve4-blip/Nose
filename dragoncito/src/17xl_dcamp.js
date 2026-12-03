  // ===== Job of the board: the bandit camp outside the town. A short rank F assault, harder than the baker's because there are many more bandits (they come in groups: sentries on the road, bandits sleeping in the tents and the captain at the back) =====
  const DK_COLS = 38;
  const DK_AMB = [{ x: 16, s: 't' }, { x: 21, s: 'b' }, { x: 26, s: 't' }, { x: 26, s: 'b' }, { x: 31, s: 'b' }]; // the tents where bandits sleep (3 wide)
  Object.assign(DQ_TALK, {
    camp: [['bold', '¡Un campamento de bandidos! A por ellos.'], ['careful', 'Son muchos. Vamos en grupo y sin separarnos.'], ['kind', 'Si hay alguien secuestrado, hay que sacarlo.'], ['greedy', 'Seguro que guardan botín en esas tiendas.']],
    campMid: [['careful', '¿Oís eso? Hay más gente en las tiendas.'], ['bold', 'Mejor: más para vencer.'], ['curious', 'Esa bandera... ¿de qué banda será?']],
    campBoss: [['bold', 'Ahí está el capitán. Vamos con todo.'], ['careful', 'Cuidado: no viene solo.'], ['kind', 'Cuando acabemos, volvemos todos juntos.']],
  });
  const DK_CFG = { amb: DK_AMB, events: [{ x: 3, k: 'fn', f: () => dqSay('camp') }, { x: 6, k: 'front', n: 3 }, { x: 11.5, k: 'front', n: 3 }, { x: 13, k: 'amb', a: [0] }, { x: 17.5, k: 'amb', a: [1] }, { x: 21.5, k: 'front', n: 3 }, { x: 23, k: 'amb', a: [2, 3] }, { x: 27, k: 'fn', f: () => dqSay('campMid') }, { x: 28, k: 'amb', a: [4] }, { x: 30, k: 'fn', f: () => dqSay('campBoss') }, { x: 31, k: 'boss' }],
    stage: true, stageN: 2, ambT: .5, lvl: 13, k: 1.15, boss: 'cp', bossName: 'Garfio · Capitán de los bandidos', title: '⛺ Encargo: El campamento de bandidos', mission: 'campamento', reward: 25, xpMul: 1.5, front: 'bd', endX: 36.5,
    win: 'Garfio cae y los bandidos que quedan huyen al bosque. El campamento queda vacío: las tiendas, la hoguera y algunas cajas de botín. El pueblo respirará tranquilo... y nadie sospecha del detective.' };
  const DK_MAP = (() => {
    const g = []; for (let y = 0; y < DG_ROWS; y++) g.push(new Array(DK_COLS).fill('#'));
    const put = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = '.'; };
    put(0, 3, 0, 5); put(1, 2, 11, 6); put(12, 1, 36, 7);
    for (const [x, y] of [[5, 2], [8, 6], [14, 4], [19, 3], [24, 5], [29, 3], [34, 6]]) g[y][x] = 'o'; // (crates and logs: seen, not solid)
    return g.map(r => r.join(''));
  })();
  function dkPaint(m) {
    const T = 32;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const px = x * T, py = y * T, h = hash(x, y), open = grid[y][x] === 0;
      if (open) { const b = 78 + Math.floor(h * 16), camp = x >= 12; m.fillStyle = camp ? `rgb(${b + 40},${b + 10},${b - 24})` : `rgb(${b - 4},${b + 24},${b - 24})`; m.fillRect(px, py, T, T);
        for (let k = 0; k < 6; k++) { m.fillStyle = hash(k, x * 3 + y) > .5 ? 'rgba(60,40,20,.28)' : 'rgba(220,190,130,.2)'; m.beginPath(); m.ellipse(px + hash(k, y * 5 + x) * T, py + hash(x * 7, y + k) * T, 1.6 + h * 2, 1.1, 0, 0, 6.3); m.fill(); }
        if (!camp && y >= 3 && y <= 5) { m.fillStyle = `rgba(170,134,84,${.66 + h * .18})`; m.fillRect(px, py + 3, T, T - 6); m.fillStyle = 'rgba(90,60,30,.4)'; m.fillRect(px, py + 11, T, 2); m.fillRect(px, py + 20, T, 2); } }
      else { m.fillStyle = '#12301a'; m.fillRect(px, py, T, T); for (let k = 0; k < 4; k++) { const q = hash(x * 5 + k, y * 3); m.fillStyle = q < .5 ? '#1a4a24' : '#0e2a16'; m.beginPath(); m.arc(px + hash(k, x + y) * T, py + hash(k + 3, y) * T, 8 + q * 8, 0, 6.3); m.fill(); } if (y > 0 && grid[y + 1] && grid[y + 1][x] === 0) { m.fillStyle = '#4a3220'; m.fillRect(px + 10 + h * 6, py + 18, 7, 14); } } }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'o') { const px = x * T, py = y * T, crate = hash(x, y) > .45; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px + 5, py + 24, 24, 5); if (crate) { m.fillStyle = '#7a5a30'; m.strokeStyle = '#2a1608'; m.lineWidth = 1.4; m.fillRect(px + 6, py + 8, 20, 18); m.strokeRect(px + 6, py + 8, 20, 18); m.beginPath(); m.moveTo(px + 6, py + 17); m.lineTo(px + 26, py + 17); m.moveTo(px + 16, py + 8); m.lineTo(px + 16, py + 26); m.stroke(); } else { m.fillStyle = '#5a3c1e'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.3; m.beginPath(); m.roundRect(px + 3, py + 16, 26, 10, 5); m.fill(); m.stroke(); m.fillStyle = '#c8a070'; m.beginPath(); m.ellipse(px + 28, py + 21, 2.4, 4.6, 0, 0, 6.3); m.fill(); } }
    // the palisade at the camp entrance: sharpened stakes with a gap for the road
    for (const y0 of [1.0, 6.0]) for (let k = 0; k < 4; k++) { const px = 11.5 * T, sy = (y0 + k * .42) * T; m.fillStyle = '#5a3a1c'; m.strokeStyle = '#1e1208'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(px, sy + 14); m.lineTo(px, sy + 3); m.lineTo(px + 4, sy - 4); m.lineTo(px + 8, sy + 3); m.lineTo(px + 8, sy + 14); m.closePath(); m.fill(); m.stroke(); }
    // the campfire with its log seats, the flag and the skulls
    m.fillStyle = '#2a1a10'; m.beginPath(); m.ellipse(22 * T, 4.5 * T, 18, 8, 0, 0, 6.3); m.fill(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; m.fillStyle = '#6a6a64'; m.beginPath(); m.ellipse(22 * T + Math.cos(a) * 22, 4.5 * T + Math.sin(a) * 10, 3.6, 2.6, 0, 0, 6.3); m.fill(); }
    m.fillStyle = '#e8e0cc'; m.strokeStyle = '#2a2418'; m.lineWidth = 1; for (const [sx, sy] of [[12.2, 2.3], [12.2, 6.4]]) { m.beginPath(); m.arc(sx * T, sy * T, 4.5, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#1a1612'; m.fillRect(sx * T - 2.4, sy * T - 1, 1.8, 2.4); m.fillRect(sx * T + .8, sy * T - 1, 1.8, 2.4); m.fillStyle = '#e8e0cc'; }
    m.strokeStyle = '#4a3220'; m.lineWidth = 2.4; m.beginPath(); m.moveTo(35.2 * T, 3 * T); m.lineTo(35.2 * T, .9 * T); m.stroke(); m.fillStyle = '#1a1a22'; m.beginPath(); m.moveTo(35.2 * T, .9 * T); m.lineTo(36.8 * T, 1.2 * T); m.lineTo(35.2 * T, 1.7 * T); m.closePath(); m.fill(); m.fillStyle = '#e8e0cc'; m.beginPath(); m.arc(35.9 * T, 1.3 * T, 3, 0, 6.3); m.fill();
    m.fillStyle = '#d8c08a'; m.strokeStyle = '#4a2c12'; m.lineWidth = 1.2; m.beginPath(); m.roundRect(2 * T, 1.4 * T, 3.6 * T, 12, 3); m.fill(); m.stroke(); m.fillStyle = '#3a2208'; m.font = 'bold 8px Georgia, serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText('¡CAMPAMENTO BANDIDO!', 3.8 * T, 1.4 * T + 6);
  }
  function dkGround(time) { // the tents where the bandits sleep: they shake when they are about to come out, and are left open
    const G = city && city.gb; if (!G) return;
    for (const a of G.amb) { const px = (a.x + 1.5) * 32, top = a.s === 't', py = (top ? 1.5 : 7.5) * 32; ctx.save();
      if (a.st !== 'open') { ctx.translate(a.st === 'warn' ? (Math.random() - .5) * 3 : 0, 0); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(px, py + 14, 40, 8, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = top ? '#8a3a2a' : '#7a5a3a'; ctx.strokeStyle = '#2a0e08'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px - 38, py + 14); ctx.lineTo(px, py - 24); ctx.lineTo(px + 38, py + 14); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(px, py - 24); ctx.lineTo(px - 10, py + 14); ctx.moveTo(px, py - 24); ctx.lineTo(px + 12, py + 14); ctx.stroke(); ctx.fillStyle = '#1a0a06'; ctx.beginPath(); ctx.moveTo(px - 7, py + 14); ctx.lineTo(px, py - 4); ctx.lineTo(px + 7, py + 14); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = '#1a0a06'; ctx.beginPath(); ctx.ellipse(px, py + 6, 30, 9, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (const [ox, oy] of [[-26, 10], [-8, 14], [12, 12], [28, 8]]) { ctx.beginPath(); ctx.moveTo(px + ox - 7, py + oy); ctx.lineTo(px + ox + 7, py + oy - 4); ctx.stroke(); } }
      ctx.restore(); }
    // the fire of the camp
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const fx = 22 * 32, fy = 4.5 * 32, g = ctx.createRadialGradient(fx, fy - 8, 3, fx, fy - 8, 90); g.addColorStop(0, `rgba(255,170,70,${.4 + .08 * Math.sin(time * 9)})`); g.addColorStop(1, 'rgba(255,120,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy - 8, 90, 0, 6.3); ctx.fill(); ctx.restore();
    for (let i = 0; i < 4; i++) { const f = .75 + .25 * Math.sin(time * 11 + i * 2), ox = (i - 1.5) * 4; ctx.fillStyle = i % 2 ? 'rgba(255,200,70,.95)' : 'rgba(255,120,30,.95)'; ctx.beginPath(); ctx.moveTo(fx + ox - 4, fy); ctx.quadraticCurveTo(fx + ox - 3, fy - 12 * f - i, fx + ox, fy - 18 * f - i * 1.5); ctx.quadraticCurveTo(fx + ox + 3, fy - 10 * f, fx + ox + 4, fy); ctx.closePath(); ctx.fill(); }
  }
  function dkBossStart() { const G = city.gb, bx = 35 * 32, h = dqBossSpawn('wl', bx, 4.5 * 32, 0, '⛺ ¡Garfio, el capitán de los bandidos!'); if (!h) return; h.skin = 'gf'; h.maxHp = h.hp = Math.round(h.hp * 1.25); for (let i = 0; i < 8; i++) dgSpawn('bd', bx - 36 - (i % 4) * 22, (2.4 + Math.floor(i / 4) * 1.6 + Math.random() * 1.4) * 32, false); }
  registerMap({ id: 'dcamp', challenge: true, hidden: true, name: 'El campamento bandido', label: 'El campamento bandido', ico: '⛺', boss: 'Garfio', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DK_MAP, paint: m => dkPaint(m), fights: [], citizens: 0, start: { x: 2.6, y: 4.5 }, testStart: { x: 2.6, y: 4.5 }, greeting: '⛺ El campamento bandido', bg: '#06100a',
    torches: () => [[4, 2.1], [10, 6.1], [14, 1.8], [19, 6.9], [30, 1.8], [34, 6.9]].map(([c, r], i) => ({ x: c * 32, y: r * 32, lit: true, t: i * 1.7, lantern: true })),
    light: () => 'rgba(10,12,22,.42)', onEnter: () => { dgEnter(); city.gb.dq = { path: null, q: [], t: 0, next: 0, chest: null, trav: null }; cine = null; setTimeout(() => say('⛺ Encargo: acabar con el campamento de bandidos', '#ffe9b0', true), 500); }, update: dt => { dgUpdate(dt); dqUpdate(dt); }, drawGround: t => dkGround(t), drawWorld: t => dgWorld(t), drawHud: top => dgHud(top) });
