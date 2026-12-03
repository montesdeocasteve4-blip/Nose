  // ===== Centro de operaciones: where the story of Incursiones leaves you. A futuristic room: a big radar screen that keeps searching, consoles with people working, a man in the warrior suit (no helmet) checking the screen, and soldiers wandering with their own lines =====
  const OPS_C = 72, OPS_R = 20, OPS_ROOMW = 30, OPS_DESKS = [[3, 8, 3, 2], [3, 13, 3, 2], [24, 8, 3, 2], [24, 13, 3, 2], [8, 6, 3, 1], [19, 6, 3, 1], [8, 10, 3, 1], [19, 10, 3, 1], [8, 14, 3, 1], [19, 14, 3, 1]], OPS_TABLE = [13, 10, 4, 2]; // desks and the holo table, in tiles: x, y, w, h
  const OPS_TERM = [22, 16, 2, 1]; // the combat simulator: a computer in the corner (tiles x, y, w, h)
  const OPS_CELLS = [[39, 6, 1], [44, 6, 1], [49, 6, 1], [39, 14, 0], [44, 14, 0], [49, 14, 0]]; // the prison cells: x, y of the 4x4 block, and whether it is at the top (bars on its lower side)
  const OPS_PRIS = [{ id: 'glitch', name: 'ANOMALÍA 001 · «ERROR»' }, { id: 'keri', name: 'ANOMALÍA 002 · «MASA DE KERI»' }, { id: 'k377', name: 'ANOMALÍA 003 · «VELOCISTA»' }, { id: 'ast', name: 'ANOMALÍA 004 · «ESPEJO»' }, { id: 'cmo', name: 'ANOMALÍA 005 · «COLOSO CÓSMICO»' }, { id: 'gol', name: 'ANOMALÍA 006 · «GÓLEM MINERAL»' }]; // (the cells fill in the order you capture them)
  const OPS_CELLFX = { glitch: { dur: .55, gap: 4, snd: 'glitch' }, keri: { dur: 1.3, gap: 5, snd: 'stop' }, k377: { dur: 2.0, gap: 4.5, snd: 'whir' }, ast: { dur: 2.6, gap: 5.5, snd: 'chirp' }, cmo: { dur: 2.2, gap: 6, snd: 'warn' }, gol: { dur: 1.5, gap: 5, snd: 'stop' } }; // (how long each prisoner's show lasts, the wait between shows and its sound: every anomaly acts in its own way)
  const OPS_WALL = (() => { const g = []; for (let y = 0; y < OPS_R; y++) g.push(new Array(OPS_C).fill(true)); const open = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = false; }; open(2, 5, 27, 17); open(28, 11, 29, 12); open(30, 10, 37, 13); open(38, 10, 53, 13); for (const x of [14, 15]) g[OPS_R - 2][x] = false; return g; })(); // (the room, a door on its right, a corridor, and the aisle of the prison; the rest is wall)
  const OPS_VAULT = [58, 6, 12, 12]; // the big high-security cell (tiles x, y, w, h): it only exists once the mineral golem is captured, and it stays empty for now
  const OPS_WALL2 = (() => { const g = OPS_WALL.map(r => r.slice()); for (let y = 10; y <= 13; y++) for (let x = 54; x <= 57; x++) g[y][x] = false; return g; })(); // (the aisle grows four tiles toward the vault)
  const opsVaultOn = () => incPris().includes('gol');
  const opsFinOn = () => { try { return localStorage.getItem(SK('incfin')) === '1'; } catch (e) { return false; } }; // (the last story: you were captured and now you are the prisoner of the big cell)
  const OPS_CELLPOS = [2058, 398]; // where you wake up inside the big cell
  const opsGridOf = WL => { const g = WL.map(r => r.map(w => w ? '#' : '.')); for (const [x0, y0, w, h] of OPS_DESKS.concat([OPS_TABLE, OPS_TERM])) for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) g[y][x] = '#'; return g.map(r => r.join('')); };
  const OPS_WALL3 = (() => { const g = OPS_WALL2.map(r => r.slice()); for (let y = 8; y <= 15; y++) for (let x = 60; x <= 67; x++) g[y][x] = false; return g; })(); // (the chamber of the big cell, closed by its gate)
  const OPS_GRID = opsGridOf(OPS_WALL), OPS_GRID2 = opsGridOf(OPS_WALL2), OPS_GRID3 = opsGridOf(OPS_WALL3);
  const OPS_NPCS = [ // x, y in tiles; the workers stand at their consoles
    { x: 6.7, y: 8.9, f: -1, hair: '#3a2410', skin: '#e8b890', work: 1, lines: ['Otra anomalía en el sector 7... siempre en mi turno.', 'Shhh, estoy rastreando algo.'] },
    { x: 6.7, y: 13.9, f: -1, hair: '#b8742a', skin: '#f0c8a2', work: 1, lines: ['Cuarenta y tres anomalías esta semana. Cuarenta y tres.', '¿Alguien vio mi taza? Es material clasificado.'] },
    { x: 23.3, y: 8.9, f: 1, hair: '#1a1a1a', skin: '#a86a44', work: 1, lines: ['No toques ese botón rojo. En serio.', 'Los informes no se escriben solos... y yo escribo muy lento.'] },
    { x: 23.3, y: 13.9, f: 1, hair: '#6a2a1a', skin: '#e8b890', work: 1, lines: ['¿Eres el dragón nuevo? Qué guay.', 'Dicen que venciste a una anomalía tú solo.'] },
    { x: 9.5, y: 7.4, f: 1, hair: '#2a2a3a', skin: '#c88a5a', work: 1, lines: ['El radar lleva horas buscando. Algo grande se acerca.', 'Revisando el sector del Olimpo... mejor no.'] },
    { x: 20.5, y: 7.4, f: -1, hair: '#d8c8a0', skin: '#f0c8a2', work: 1, lines: ['Si suena la alarma roja, corre. Corre en serio.', 'Mi casco me queda chico, por eso no lo uso.'] },
    { x: 9.5, y: 11.5, f: 1, hair: '#4a2a1a', skin: '#e8b890', work: 1, lines: ['Estoy clasificando anomalías por nivel de rareza. Hoy todas son "rarísimas".', 'Mi escritorio es un desastre ordenado.'] },
    { x: 20.5, y: 11.5, f: -1, hair: '#1a1a2a', skin: '#c88a5a', work: 1, lines: ['Esto no es un bug, es una anomalía. Hay diferencia.', 'Llevo tres turnos sin dormir. Estoy bien.'] },
    { x: 9.5, y: 15.5, f: 1, hair: '#c8a060', skin: '#f0c8a2', work: 1, lines: ['Estoy mandando el informe del dragón. Buenas noticias.', '¿Tienes un permiso de acceso? Es broma, pasa.'] },
    { x: 20.5, y: 15.5, f: -1, hair: '#2a1a10', skin: '#a86a44', work: 1, lines: ['Si el radar parpadea en rojo, avísame.', 'Mi teclado tiene tres teclas rotas. Escribo con fe.'] },
    { x: 41, y: 11.3, f: 1, hair: '#2a1a10', skin: '#e8b890', helmet: 1, guard: 1, lines: ['Esa de ahí no deja de parpadear. Me da mareo.', 'Cada celda tiene campo de fuerza. Mira, pero no toques.'] },
    { x: 51, y: 12.6, f: -1, hair: '#1a1a1a', skin: '#a86a44', helmet: 1, guard: 1, lines: ['Ni se te ocurra acercarte a las rejas.', 'Todavía quedan celdas libres... eso es malo y bueno a la vez.'] },
    { x: 15.5, y: 5.9, f: 1, hair: '#1a2a4a', skin: '#f0c8a2', radar: 1, lines: ['Estoy revisando el radar... sigue buscando.', 'Cuando encuentre algo, serán los primeros en saberlo.', 'Una anomalía a la vez, dragón. Una a la vez.'] },
    { x: 11.5, y: 12.2, f: 1, suit: 1, lines: ['Bienvenido al Centro de Operaciones, dragón.', 'Cuando el radar encuentre algo, te llamaremos.', 'Mira a tu alrededor. Esta es tu nueva casa.'] },
    { x: 12.5, y: 16.3, f: 1, hair: '#2a1a10', skin: '#e8b890', helmet: 1, wander: 1, lines: ['¡Bienvenido a la base, dragón!', 'El jefe del traje casi sonrió hoy. Casi.'] },
    { x: 17.5, y: 13.4, f: -1, hair: '#1a1a1a', skin: '#a86a44', wander: 1, lines: ['Entrenamiento a las seis de la mañana. Sí, de la mañana.', 'Yo fui de los que enfrentaste... sin rencores.'] },
    { x: 14.5, y: 13.4, f: 1, hair: '#8a4a1a', skin: '#f0c8a2', helmet: 1, wander: 1, lines: ['¿Es cierto que escupes fuego? ¡Cuidado con los monitores!', 'Aquí hay café. Mucho café.'] },
    { x: 17.5, y: 16.4, f: 1, hair: '#2a2a3a', skin: '#c88a5a', wander: 1, lines: ['Reporte: todo tranquilo. Demasiado tranquilo.', '¿Te perdiste? La salida está abajo.'] },
  ];
  function opsPaint(m) {
    const WL = opsFinOn() ? OPS_WALL3 : opsVaultOn() ? OPS_WALL2 : OPS_WALL;
    m.fillStyle = '#070b16'; m.fillRect(0, 0, OPS_C * 32, OPS_R * 32);
    for (let y = 0; y < OPS_R; y++) for (let x = 0; x < OPS_C; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 3, y + 8);
      if (WL[y][x]) { const b = 16 + Math.floor(r * 8); m.fillStyle = `rgb(${b},${b + 8},${b + 26})`; m.fillRect(px, py, 32, 32); m.fillStyle = 'rgba(120,200,255,.07)'; m.fillRect(px, py + 15, 32, 2); if (r > .78) { m.fillStyle = 'rgba(90,230,255,.5)'; m.fillRect(px + 6 + r * 10, py + 6, 3, 3); } continue; }
      const b = 30 + Math.floor(r * 8) + (((x >> 1) + (y >> 1)) % 2 ? 5 : 0); m.fillStyle = `rgb(${b - 6},${b + 4},${b + 22})`; m.fillRect(px, py, 32, 32);
      m.strokeStyle = 'rgba(70,200,255,.14)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, 31, 31);
    }
    for (let x = 4; x < OPS_ROOMW - 4; x += 4) { m.fillStyle = 'rgba(80,220,255,.1)'; m.fillRect(x * 32 + 14, 5 * 32, 4, (OPS_R - 7) * 32); } // light lanes on the floor
    m.fillStyle = '#04060c'; m.fillRect(14 * 32, (OPS_R - 2) * 32, 64, 32); m.fillStyle = 'rgba(90,230,255,.5)'; m.fillRect(14 * 32, (OPS_R - 2) * 32, 64, 3); m.fillStyle = '#9ae8ff'; m.font = 'bold 9px ui-monospace, monospace'; m.textAlign = 'center'; m.fillText('SALIDA', 15 * 32, (OPS_R - 2) * 32 + 20);
    m.fillStyle = '#04070e'; m.strokeStyle = '#3a8aa8'; m.lineWidth = 3; m.beginPath(); m.roundRect(7 * 32 - 6, 10, 16 * 32 + 12, 5 * 32 - 24, 6); m.fill(); m.stroke(); // the frame of the big screen (its picture moves: see opsGround)
    for (const [x0, y0, w, h] of OPS_DESKS) { const px = x0 * 32, py = y0 * 32, pw = w * 32, ph = h * 32; m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(px + 3, py + 5, pw, ph); m.fillStyle = '#1c2a44'; m.strokeStyle = '#5ac8e8'; m.lineWidth = 1.6; m.beginPath(); m.roundRect(px, py, pw, ph, 4); m.fill(); m.stroke(); m.fillStyle = '#0a1224'; m.fillRect(px + 4, py + 4, pw - 8, Math.min(ph - 8, 12)); for (let i = 0; i < w; i++) { m.fillStyle = 'rgba(90,230,255,.6)'; m.fillRect(px + 8 + i * 32, py + 7, 18, 2); m.fillStyle = 'rgba(255,200,90,.5)'; m.fillRect(px + 8 + i * 32, py + 11, 11, 2); } }
    { const [x0, y0, w, h] = OPS_TABLE, px = x0 * 32, py = y0 * 32; m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px + w * 16, py + h * 16 + 6, w * 16 + 4, h * 16, 0, 0, 6.3); m.fill(); m.fillStyle = '#16243e'; m.strokeStyle = '#5ac8e8'; m.lineWidth = 2; m.beginPath(); m.ellipse(px + w * 16, py + h * 16, w * 16, h * 16, 0, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#0a1a30'; m.beginPath(); m.ellipse(px + w * 16, py + h * 16, w * 11, h * 11, 0, 0, 6.3); m.fill(); }
    { const [x0, y0, w, h] = OPS_TERM, px = x0 * 32, py = y0 * 32; m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(px + 3, py + 6, w * 32, h * 32); m.fillStyle = '#1c2a44'; m.strokeStyle = '#ffd04a'; m.lineWidth = 1.8; m.beginPath(); m.roundRect(px, py, w * 32, h * 32, 4); m.fill(); m.stroke(); m.fillStyle = '#10182a'; m.fillRect(px + 6, py + 4, w * 32 - 12, 16); } // (the screen is animated: see opsWorld)
    for (let y = 10; y <= 13; y++) for (let x = 28; x < 54; x++) { m.fillStyle = 'rgba(255,120,80,.05)'; m.fillRect(x * 32, y * 32, 32, 32); if (x >= 28 && x < 38 && y === 10) { m.fillStyle = 'rgba(255,200,60,.55)'; for (let i = 0; i < 4; i++) m.fillRect(x * 32 + i * 8, y * 32, 4, 4); } }
    for (let x = 30; x < 38; x += 2) { m.fillStyle = 'rgba(255,150,90,.55)'; m.fillRect(x * 32 + 8, 9 * 32 + 22, 16, 3); m.fillRect(x * 32 + 8, 14 * 32 + 4, 16, 3); } // the lights of the corridor
    m.fillStyle = '#10060a'; m.strokeStyle = '#ff7a4a'; m.lineWidth = 2; m.beginPath(); m.roundRect(30.2 * 32, 9 * 32 + 2, 7.6 * 32, 20, 4); m.fill(); m.stroke(); m.fillStyle = '#ffb08a'; m.font = 'bold 12px ui-monospace, monospace'; m.textAlign = 'center'; m.fillText('PRISIÓN DE ANOMALÍAS', 34 * 32, 9 * 32 + 16);
    for (const [cx0, cy0, top] of OPS_CELLS) { const px = cx0 * 32, py = cy0 * 32, w = 4 * 32, h = 4 * 32; m.fillStyle = '#0a0610'; m.fillRect(px, py, w, h); const g = m.createLinearGradient(0, top ? py + h : py, 0, top ? py : py + h); g.addColorStop(0, 'rgba(255,120,80,.22)'); g.addColorStop(1, 'rgba(255,120,80,0)'); m.fillStyle = g; m.fillRect(px, py, w, h); m.strokeStyle = '#6a2a1a'; m.lineWidth = 3; m.strokeRect(px + 1.5, py + 1.5, w - 3, h - 3); for (let i = 1; i < 8; i++) { m.fillStyle = 'rgba(255,255,255,.04)'; m.fillRect(px + i * 16, py, 2, h); }
      const fr = top ? py + h - 10 : py; m.fillStyle = '#3a4458'; m.fillRect(px - 5, py - 2, 7, h + 4); m.fillRect(px + w - 2, py - 2, 7, h + 4); m.fillStyle = '#2a3244'; m.fillRect(px - 5, fr, w + 10, 10); for (let i = 0; i < 16; i++) { m.fillStyle = i % 2 ? '#e8c030' : '#14141a'; m.fillRect(px + i * 8, fr + 1, 8, 4); } m.fillStyle = '#8a97b0'; for (let i = 0; i < 6; i++) { m.fillRect(px - 3, py + 8 + i * 20, 3, 3); m.fillRect(px + w, py + 8 + i * 20, 3, 3); }
      m.fillStyle = '#10161f'; m.fillRect(px + w + 7, py + (top ? h - 44 : 10), 10, 34); m.fillStyle = '#ff5a3a'; m.fillRect(px + w + 9, py + (top ? h - 40 : 14), 6, 6); m.fillStyle = '#5aeaff'; m.fillRect(px + w + 9, py + (top ? h - 30 : 24), 6, 3); m.fillRect(px + w + 9, py + (top ? h - 24 : 30), 6, 3); // the lock panel
      m.fillStyle = '#8a97b0'; m.fillRect(px + 8, fr - 5, 14, 5); m.fillRect(px + w - 22, fr - 5, 14, 5); m.fillStyle = '#5aeaff'; m.fillRect(px + 12, fr - 7, 6, 2); m.fillRect(px + w - 18, fr - 7, 6, 2); } // (the emitters of the force field)
    if (opsVaultOn()) opsPaintVault(m);
  }
  function opsPaintVault(m) { // the big cell: thick steel, a double gate, turrets and cameras. It looks much safer than the other six, and it is empty
    const [vx, vy, vw, vh] = OPS_VAULT, px = vx * 32, py = vy * 32, w = vw * 32, h = vh * 32;
    m.fillStyle = '#05030a'; m.fillRect(px, py, w, h); // the whole block
    m.fillStyle = '#2a3244'; m.fillRect(px, py, w, 14); m.fillRect(px, py + h - 14, w, 14); m.fillRect(px + w - 14, py, 14, h); m.fillRect(px, py, 14, 2 * 32 - 4); m.fillRect(px, py + h - 2 * 32 + 4, 14, 2 * 32 - 4); // (the heavy frame; the front is left open for the gate)
    m.strokeStyle = '#5a6a88'; m.lineWidth = 2; m.strokeRect(px + 1, py + 1, w - 2, h - 2); m.strokeStyle = '#161c2a'; m.lineWidth = 3; m.strokeRect(px + 16, py + 16, w - 32, h - 32);
    for (let i = 0; i < 24; i++) { m.fillStyle = '#8a97b0'; m.fillRect(px + 8 + i * 15.5, py + 4, 3, 3); m.fillRect(px + 8 + i * 15.5, py + h - 10, 3, 3); }
    const ix = px + 22, iy = py + 22, iw = w - 44, ih = h - 44; // the chamber
    m.fillStyle = '#0a0610'; m.fillRect(ix, iy, iw, ih); const g = m.createRadialGradient(ix + iw / 2, iy + ih / 2, 10, ix + iw / 2, iy + ih / 2, iw * .6); g.addColorStop(0, 'rgba(255,60,50,.16)'); g.addColorStop(1, 'rgba(255,60,50,0)'); m.fillStyle = g; m.fillRect(ix, iy, iw, ih);
    m.strokeStyle = 'rgba(255,90,70,.12)'; m.lineWidth = 1; for (let x = ix; x <= ix + iw; x += 32) { m.beginPath(); m.moveTo(x + .5, iy); m.lineTo(x + .5, iy + ih); m.stroke(); } for (let y = iy; y <= iy + ih; y += 32) { m.beginPath(); m.moveTo(ix, y + .5); m.lineTo(ix + iw, y + .5); m.stroke(); }
    const cx = ix + iw / 2 + 10, cy = iy + ih / 2; m.strokeStyle = 'rgba(255,120,80,.5)'; m.lineWidth = 3; m.setLineDash([12, 8]); m.beginPath(); m.ellipse(cx, cy + 20, 96, 30, 0, 0, 6.3); m.stroke(); m.setLineDash([]); m.strokeStyle = 'rgba(90,230,255,.35)'; m.lineWidth = 2; m.beginPath(); m.ellipse(cx, cy + 20, 64, 19, 0, 0, 6.3); m.stroke(); // the suppression rings
    for (const [ax, ay] of [[ix + 8, iy + 8], [ix + iw - 8, iy + 8], [ix + 8, iy + ih - 8], [ix + iw - 8, iy + ih - 8], [cx, iy + 6], [cx, iy + ih - 6]]) { m.strokeStyle = '#6a7690'; m.lineWidth = 3.4; m.setLineDash([6, 3]); m.beginPath(); m.moveTo(ax, ay); m.quadraticCurveTo((ax + cx) / 2, (ay + cy) / 2 + 12, cx, cy + 14); m.stroke(); m.setLineDash([]); m.fillStyle = '#9aa8c4'; m.beginPath(); m.arc(ax, ay, 4, 0, 6.3); m.fill(); } // (six chains waiting for a prisoner)
    for (const [tx, ty] of [[ix + 14, iy + 14], [ix + iw - 14, iy + 14], [ix + 14, iy + ih - 14], [ix + iw - 14, iy + ih - 14]]) { m.fillStyle = '#1c2436'; m.strokeStyle = '#8a97b0'; m.lineWidth = 1.6; m.beginPath(); m.arc(tx, ty, 9, 0, 6.3); m.fill(); m.stroke(); m.fillStyle = '#ff4a3a'; m.beginPath(); m.arc(tx, ty, 3, 0, 6.3); m.fill(); } // the turrets of the corners
    const gx = px, gy0 = py + 2 * 32, gh = h - 4 * 32; // the double gate on the aisle side
    m.fillStyle = '#2a3244'; m.fillRect(gx - 6, gy0 - 8, 22, 10); m.fillRect(gx - 6, gy0 + gh - 2, 22, 10); for (let i = 0; i < gh / 8; i++) { m.fillStyle = i % 2 ? '#e8c030' : '#14141a'; m.fillRect(gx + 4, gy0 + i * 8, 8, 8); }
    for (const dy of [14, gh / 2 - 17, gh - 48]) { m.fillStyle = '#10161f'; m.fillRect(gx - 22, gy0 + dy, 12, 34); m.fillStyle = '#ff5a3a'; m.fillRect(gx - 20, gy0 + dy + 3, 8, 7); m.fillStyle = '#5aeaff'; m.fillRect(gx - 20, gy0 + dy + 15, 8, 3); m.fillRect(gx - 20, gy0 + dy + 22, 8, 3); } // three lock panels
    m.fillStyle = '#10060a'; m.strokeStyle = '#ff4a3a'; m.lineWidth = 2; m.beginPath(); m.roundRect(px + 2 * 32 - 8, py - 22, 7 * 32, 20, 4); m.fill(); m.stroke(); m.fillStyle = '#ff8a6a'; m.font = 'bold 11px ui-monospace, monospace'; m.textAlign = 'center'; m.fillText('MÁXIMA SEGURIDAD', px + 2 * 32 - 8 + 3.5 * 32, py - 8);
    m.fillStyle = 'rgba(255,170,130,.55)'; m.font = 'bold 9px ui-monospace, monospace'; m.fillText(opsFinOn() ? 'CELDA MAYOR · OCUPADA' : 'CELDA MAYOR · VACÍA', cx, iy + ih - 34); m.fillText('NIVEL DE CONTENCIÓN 9', cx, iy + ih - 22);
  }
  function opsVaultWorld(time) { // its force field, its lamps and a laser that sweeps the empty chamber
    const [vx, vy, vw, vh] = OPS_VAULT, px = vx * 32, py = vy * 32, h = vh * 32, gy0 = py + 2 * 32, gh = h - 4 * 32;
    ctx.save(); const gl = ctx.createLinearGradient(px, 0, px + 28, 0); gl.addColorStop(0, 'rgba(120,230,255,.34)'); gl.addColorStop(1, 'rgba(120,230,255,.04)'); ctx.fillStyle = gl; ctx.fillRect(px, gy0, 28, gh);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(150,240,255,${.5 + Math.sin(time * 5) * .12})`; ctx.lineWidth = 1.4; for (let q = 0; q <= gh; q += 8) { ctx.beginPath(); ctx.moveTo(px, gy0 + q); ctx.lineTo(px + 28, gy0 + q); ctx.stroke(); }
    ctx.fillStyle = 'rgba(190,250,255,.6)'; ctx.fillRect(px, gy0, 3, gh); ctx.fillRect(px + 25, gy0, 3, gh);
    const ly = gy0 + 30 + (Math.sin(time * 1.1) * .5 + .5) * (gh - 60); ctx.strokeStyle = 'rgba(255,70,60,.55)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px + 34, ly); ctx.lineTo(px + vw * 32 - 30, ly); ctx.stroke(); ctx.fillStyle = 'rgba(255,70,60,.9)'; ctx.beginPath(); ctx.arc(px + 34, ly, 3, 0, 6.3); ctx.fill(); // the sweeping laser
    ctx.restore();
    if (opsFinOn()) { const ix = px + 22, iy = py + 22, iw = vw * 32 - 44, ih = h - 44, d = dragon; ctx.save(); ctx.lineCap = 'round'; for (const [ax, ay] of [[ix + 8, iy + 8], [ix + iw - 8, iy + 8], [ix + 8, iy + ih - 8], [ix + iw - 8, iy + ih - 8]]) { ctx.strokeStyle = '#6a7690'; ctx.lineWidth = 3.4; ctx.setLineDash([6, 3]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + d.x) / 2, (ay + d.y) / 2 + 14, d.x, d.y - 4); ctx.stroke(); ctx.setLineDash([]); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(110,230,255,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + d.x) / 2, (ay + d.y) / 2 + 14, d.x, d.y - 4); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; } ctx.restore(); }
    if (opsFinOn()) { const O = city.ops, k = O.vk || 0, dm = O.vd || 0;
      ctx.save(); if (k > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(200,120,255,${k * .3})`; ctx.fillRect(px, gy0, 28, gh); ctx.strokeStyle = '#eaffff'; ctx.lineWidth = 1.8; for (let b = 0; b < 4; b++) { let lx = px + 24, ly = gy0 + 20 + b * (gh - 40) / 3; ctx.beginPath(); ctx.moveTo(lx, ly); for (let z = 0; z < 5; z++) { lx -= Math.random() * 6; ly += (Math.random() - .5) * 18; ctx.lineTo(lx, ly); } ctx.stroke(); } }
      if (dm > 0) { ctx.strokeStyle = `rgba(230,250,255,${Math.min(1, dm * 2.4)})`; ctx.lineWidth = 1.2; for (let c = 0; c < 6; c++) { const cy = gy0 + 18 + c * (gh - 36) / 5, L = 6 + dm * 40 * (.6 + (c % 3) * .2); ctx.beginPath(); ctx.moveTo(px + 14, cy); ctx.lineTo(px + 14 + L * .6, cy + 7); ctx.lineTo(px + 14 + L, cy - 4); ctx.stroke(); } }
      const pct = Math.max(60, Math.round(100 - dm * 40 - (k > 0 ? 1 + Math.floor(time * 9) % 3 : 0))); ctx.font = 'bold 9px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillStyle = k > 0 ? '#ff9a7a' : dm > .02 ? '#ffd08a' : '#8affc8'; ctx.fillText('CONTENCIÓN ' + pct + '% · CAMPO ' + (k > 0 ? 'SOBRECARGADO' : dm > .02 ? 'DAÑADO' : 'ESTABLE'), px + vw * 16 + 10, py + h - 30); // (the containment drops while you hit the glass, and it recovers little by little)
      ctx.restore(); }
    ctx.save(); for (let i = 0; i < 4; i++) { ctx.fillStyle = Math.floor(time * 2 + i) % 2 ? '#ff4a3a' : '#5a1a14'; ctx.beginPath(); ctx.arc(px - 16, gy0 + 14 + i * (gh - 28) / 3, 3.2, 0, 6.3); ctx.fill(); } ctx.restore();
  }
  function opsGround(time) { // the big screen: a radar that keeps searching
    const O = city && city.ops; if (!O) return; const cx = 15 * 32, cy = 80, R = 56;
    ctx.save(); ctx.fillStyle = '#031812'; ctx.beginPath(); ctx.roundRect(7 * 32, 14, 16 * 32, 5 * 32 - 32, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(80,255,170,.8)'; ctx.lineWidth = 1.2; for (const r of [R, R * .72, R * .44, R * .18]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.3); ctx.stroke(); } ctx.strokeStyle = 'rgba(80,255,170,.4)'; ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
    const sw = time * 1.5, g = ctx.createConicGradient ? ctx.createConicGradient(sw - 1.1, cx, cy) : null; if (g) { g.addColorStop(0, 'rgba(80,255,170,0)'); g.addColorStop(.17, 'rgba(80,255,170,.5)'); g.addColorStop(.1736, 'rgba(80,255,170,0)'); g.addColorStop(1, 'rgba(80,255,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.3); ctx.fill(); }
    ctx.strokeStyle = 'rgba(160,255,210,.95)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sw) * R, cy + Math.sin(sw) * R); ctx.stroke();
    for (let i = 0; i < 7; i++) { const a = hash(i, 5) * 6.283, r = (.25 + hash(i, 9) * .7) * R, df = ((sw - a) % 6.283 + 6.283) % 6.283, k = Math.max(0, 1 - df / 6.283 * 1.4); if (k > 0) { ctx.fillStyle = `rgba(200,255,220,${k})`; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.4, 0, 6.3); ctx.fill(); } }
    { const ph = time % 11, a = 1.2 + Math.floor(time / 11) * 2.3, r = R * .7; if (ph < 2.2) { const k = ph < .3 ? ph / .3 : Math.max(0, 1 - (ph - .3) / 1.9), bx = cx + Math.cos(a) * r, by = cy + Math.sin(a) * r; ctx.fillStyle = `rgba(255,80,70,${k})`; ctx.beginPath(); ctx.arc(bx, by, 3.4 + Math.sin(time * 20) * .6, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,80,70,${k * .7})`; ctx.beginPath(); ctx.arc(bx, by, 8 + ph * 8, 0, 6.3); ctx.stroke(); } }
    ctx.fillStyle = 'rgba(80,255,170,.9)'; ctx.font = 'bold 9px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.fillText('RADAR DE ANOMALÍAS', 7 * 32 + 12, 32); ctx.textAlign = 'right'; ctx.fillText(Math.floor(time * 3) % 2 ? 'BUSCANDO...' : 'BUSCANDO.. ', 23 * 32 - 12, 32);
    for (let i = 0; i < 5; i++) { const y = 46 + i * 14, w = 30 + hash(i + Math.floor(time * 1.5), 3) * 60; ctx.fillStyle = 'rgba(80,255,170,.45)'; ctx.fillRect(7 * 32 + 12, y, w, 4); ctx.fillRect(23 * 32 - 12 - w, y, w, 4); }
    for (const q of O.ports) incPortalDraw(q, time);
    if (O.alarm) { ctx.save(); ctx.fillStyle = `rgba(255,40,40,${.12 + Math.sin(time * 9) * .08})`; ctx.fillRect(7 * 32, 14, 16 * 32, 4 * 32); const bx = cx + 30, by = cy - 14; ctx.fillStyle = 'rgba(255,70,60,.95)'; ctx.beginPath(); ctx.arc(bx, by, 4 + Math.sin(time * 14), 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,70,60,.8)'; ctx.lineWidth = 1.6; for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(bx, by, 8 + ((time * 22 + i * 12) % 24), 0, 6.3); ctx.stroke(); } if (Math.floor(time * 4) % 2) { ctx.fillStyle = '#ff7a6a'; ctx.font = 'bold 12px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('¡ANOMALÍA!', cx, 140); } ctx.restore(); }
    for (const M of O.mons) { // a burnt monitor: dark, cracked, with flames while it burns
      if (M.st === 0) continue; const x = M.x + 4, y = M.y + 4, w = M.w - 8, h = Math.min(M.h - 8, 12);
      ctx.fillStyle = '#050608'; ctx.fillRect(x, y, w, h); ctx.strokeStyle = 'rgba(160,160,170,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w * .3, y); ctx.lineTo(x + w * .45, y + h * .6); ctx.lineTo(x + w * .6, y + h); ctx.moveTo(x + w * .45, y + h * .6); ctx.lineTo(x + w * .8, y + h * .3); ctx.stroke();
      if (M.st === 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const fx = x + 6 + (w - 12) * ((i + .5) / 5), fh = 8 + Math.sin(time * 14 + i * 2) * 4 + (i % 2) * 3; const g = ctx.createLinearGradient(0, y + 4, 0, y - fh); g.addColorStop(0, 'rgba(255,200,60,.9)'); g.addColorStop(1, 'rgba(255,70,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx - 5, y + 4); ctx.quadraticCurveTo(fx, y - fh, fx + 5, y + 4); ctx.fill(); } ctx.restore(); }
    }
    ctx.restore();
  }
  const OPS_CRIES = ['¡Mi monitor! ¡Tenía un informe de tres horas sin guardar!', '¡Oye! ¡Eso es propiedad de la base! ¡Apaga esa boca!', '¡Otra vez no! Es el tercer monitor que pierdo este mes...'];
  const OPS_BURN_CD = 25; // seconds a monitor cannot be burned again after it is repaired
  function opsMonitors() { return OPS_DESKS.map(([x0, y0, w, h]) => { const x = x0 * 32, y = y0 * 32, cx = x + w * 16; let who = null, bd = 90; for (const n of city.ops.npcs) if (n.work) { const dd = Math.hypot(n.x - cx, n.y - (y + h * 16)); if (dd < bd) { bd = dd; who = n; } } return { x, y, w: w * 32, h: h * 32, st: 0, t: 0, cd: 0, who }; }); }
  function opsBotDraw(b, time) { // the little flying repair robot: a round silver body, two spinning rotors, a visor eye and a repair claw
    const hover = 30 + Math.sin(time * 3 + b.ph) * 2.4, f = b.face || 1;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(b.x, b.y + 6, 7, 2.6, 0, 0, 6.3); ctx.fill();
    ctx.translate(b.x, b.y - hover); ctx.scale(f, 1);
    if (b.fast) { ctx.strokeStyle = 'rgba(150,240,255,.5)'; ctx.lineWidth = 1.4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-9 - i * 4, -3 + i * 3); ctx.lineTo(-19 - i * 4, -3 + i * 3); ctx.stroke(); } }
    ctx.strokeStyle = '#2a3a5a'; ctx.lineWidth = 1.4; ctx.fillStyle = '#c8d6e8';
    ctx.beginPath(); ctx.moveTo(-5, -6); ctx.lineTo(-9, -10); ctx.moveTo(5, -6); ctx.lineTo(9, -10); ctx.stroke();
    for (const rx of [-9, 9]) { ctx.fillStyle = 'rgba(190,230,255,.55)'; ctx.beginPath(); ctx.ellipse(rx, -11, 7 * Math.abs(Math.cos(time * 40 + rx)) + 1.5, 1.6, 0, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = '#d8e4f0'; ctx.beginPath(); ctx.arc(0, 0, 7.4, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8aa0c0'; ctx.beginPath(); ctx.arc(0, 0, 7.4, .25, Math.PI - .25); ctx.fill();
    ctx.fillStyle = '#0a1830'; ctx.beginPath(); ctx.roundRect(-5.4, -3.6, 10.8, 5.6, 2.8); ctx.fill(); ctx.fillStyle = b.fix ? '#8aff9a' : '#4aeaff'; ctx.beginPath(); ctx.arc(2 + (b.fix ? 0 : 1), -.8, 1.7, 0, 6.3); ctx.arc(-2, -.8, 1.7, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#6a7a9a'; ctx.beginPath(); ctx.moveTo(-1, -7.4); ctx.lineTo(-2, -12); ctx.stroke(); ctx.fillStyle = Math.floor(time * 4) % 2 ? '#ff5a4a' : '#7aff9a'; ctx.beginPath(); ctx.arc(-2, -12.6, 1.2, 0, 6.3); ctx.fill();
    ctx.strokeStyle = '#6a7a9a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(4, 5); ctx.lineTo(8, 9); ctx.stroke(); ctx.fillStyle = '#ffd04a'; ctx.beginPath(); ctx.arc(8.4, 9.4, 1.8, 0, 6.3); ctx.fill();
    if (b.fast) { ctx.fillStyle = 'rgba(255,170,80,.8)'; ctx.beginPath(); ctx.moveTo(-3, 7); ctx.lineTo(0, 12 + Math.random() * 3); ctx.lineTo(3, 7); ctx.fill(); }
    ctx.restore();
  }
  function opsEnter() {
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp };
    setLevel(100); dragon.hp = dragon.maxHp; dragon.dead = false; dragon.slowT = 0; minions = []; goblinUnlocked = false; goblinRaid = null; dragon.x = 15 * 32; dragon.y = 16.5 * 32; dragon.vx = dragon.vy = 0; dragon.hidden = false; dragon.fadeIn = 0; dragon.face = 1; torches = [];
    city.ops = { t: 0, sp: null, npcs: OPS_NPCS.map((n, i) => ({ ...n, x: n.x * 32, y: n.y * 32, hx: n.x * 32, hy: n.y * 32, t: i * 1.7, wp: null, wt: 0, li: 0, face: n.f })) };
    city.ops.cells = OPS_CELLS.map((_, i) => ({ next: 2.5 + i * 1.3 + Math.random() * 3, sh: 0 })); city.ops.ports = []; city.ops.q = []; city.ops.qw = 0; city.ops.mis = null; city.ops.fade = 0; city.ops.alarm = 0; city.ops.dwalk = null; city.ops.esc = null; city.ops.pris = incPris(); city.ops.mons = opsMonitors(); city.ops.cry = null; city.ops.lastCry = -1; city.ops.bot = { x: 15 * 32, y: 9 * 32, wp: null, wt: 0, st: 'idle', tg: null, t: 0, ph: 0, face: 1, fast: false, fix: false };
    if (opsFinOn()) { dragon.x = OPS_CELLPOS[0]; dragon.y = OPS_CELLPOS[1]; dragon.face = -1; setTimeout(() => say('🔒 Capturado. Ahora eres tú quien está en la celda mayor.', '#ff9a7a', true), 900); return; }
    setTimeout(opsCmoNote, 2400);
    setTimeout(() => say(city && city.ops && city.ops.pris.length ? '🛰️ Centro de operaciones · anomalías capturadas: ' + city.ops.pris.length : '🛰️ Centro de operaciones', '#9ae8ff', true), 700);
  }
  function opsCmoNote() { // back from the sky: the team admits they did not expect you to be the one who beat the giant
    const O = city && city.ops; if (!O || mode !== 'incops' || cine || O.mis || !O.pris.includes('cmo')) return;
    try { if (localStorage.getItem(SK('inccmonote')) === '1') return; localStorage.setItem(SK('inccmonote'), '1'); } catch (e) {}
    const S = O.npcs.find(n => n.suit), d = dragon; if (!S) return; cine = { t: 0, x: d.x, y: d.y - 20, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (txt, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => opsLine(S, txt, 1.3 + txt.length * .05 + (extra || .5)));
    W(.2, () => { S.face = d.x < S.x ? -1 : 1; });
    ln('Volviste... ¿ya está? ¿Lo derrotaste tú, solo?', .4);
    ln('Sinceramente, no esperábamos que lo derrotaras tú.', .5);
    ln('Los refuerzos iban a ser quienes pelearan. Tú solo ibas a ser una ayuda.', .7);
    ln('Parece que te subestimamos, dragón. No volverá a pasar.', .6);
    W(.2, () => { O.cry = null; cine = null; });
    O.q = Q; O.qw = 0;
  }
  function opsPath(S, tx, ty) { // a path over the free tiles (the desks are solid): breadth-first search, then the way point of each tile
    const sx = Math.floor(S.x / 32), sy = Math.floor(S.y / 32); let gx = Math.floor(tx / 32), gy = Math.floor(ty / 32); const free = (x, y) => y >= 0 && y < grid.length && x >= 0 && x < grid[0].length && !grid[y][x];
    if (!free(gx, gy)) { let best = null, bd = 1e9; for (let y = gy - 3; y <= gy + 3; y++) for (let x = gx - 3; x <= gx + 3; x++) if (free(x, y) && Math.hypot(x - gx, y - gy) < bd) { bd = Math.hypot(x - gx, y - gy); best = [x, y]; } if (!best) return [[tx, ty]]; gx = best[0]; gy = best[1]; }
    const key = (x, y) => y * 1000 + x, prev = new Map([[key(sx, sy), null]]), Qn = [[sx, sy]]; let found = false;
    for (let h = 0; h < Qn.length && !found; h++) { const [x, y] = Qn[h]; for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { const nx = x + ax, ny = y + ay; if (!free(nx, ny) || prev.has(key(nx, ny))) continue; if (ax && ay && (!free(x + ax, y) || !free(x, y + ay))) continue; prev.set(key(nx, ny), [x, y]); Qn.push([nx, ny]); if (nx === gx && ny === gy) { found = true; break; } } }
    if (!found) return [[tx, ty]]; const path = []; let c = [gx, gy]; while (c && !(c[0] === sx && c[1] === sy)) { path.push([c[0] * 32 + 16, c[1] * 32 + 16]); c = prev.get(key(c[0], c[1])); } path.reverse(); path.push([tx, ty]); return path;
  }
  function opsFinStart() { // the next mission: it is not on the radar. The man in the suit comes himself, and the usual soldier does not go with you
    const O = city && city.ops; if (!O || mode !== 'incops' || cine || O.mis || !O.pris.includes('gol') || opsFinOn()) return;
    const S = O.npcs.find(n => n.suit), d = dragon; if (!S) return; O.mis = 'go'; cine = { t: 0, x: d.x, y: d.y - 20, len: 99999 }; S.face = d.x < S.x ? -1 : 1;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (txt, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => opsLine(S, txt, 1.3 + txt.length * .05 + (extra || .5))), P = [15.5 * 32, 8.7 * 32];
    W(.2, () => { O.sgo = { who: S, path: opsPath(S, d.x - 30, d.y - 4) }; }); // (he walks up to you to say it himself)
    W(2.4, () => { S.face = d.x < S.x ? -1 : 1; });
    ln('Dragón. Tenemos otra anomalía.', .5);
    ln('Planeta Ñ9999. Ve ahora, yo abro el portal.', .5);
    W(.3, () => { O.cry = null; O.ports.push({ x: P[0], y: P[1], k: 0, goal: 1, t: 0 }); incSnd('open'); shake = Math.max(shake, .25); });
    W(1.4, () => {});
    W(.05, () => { O.dwalk = { x: P[0], y: P[1], sp: 78, cb: () => { O.dgone = true; d.hidden = true; incSnd('enter'); O.qw = 0; } }; });
    W(1e9, () => {});
    W(1.6, () => { O.fadeTo = 1; });
    W(.1, () => { incMode = 'fin'; cine = null; O.mis = null; travel('incursion'); });
    O.q = Q; O.qw = 0;
  }
  function opsLine(who, txt, dur) { city.ops.cry = { who, txt, t: 0, dur: dur || 3.8 }; }
  const OPS_FIGHTS = [['⚔️', 'Primera incursión completa', 'Los soldados y la anomalía «Error»', 'story'], ['🌀', 'Solo la anomalía «Error»', 'Directo a la pelea', 'quick'], ['🪐', 'Planeta Keri', 'La masa negra con tentáculos', 'keri'], ['⚡', 'Planeta K377', 'El velocista', 'k377'], ['🪨', 'Asteroide #48377899', 'Tú contra ti mismo', 'ast'], ['🌌', 'Atmósfera de la Tierra', 'El coloso cósmico', 'cmo'], ['💎', 'Luna de #YQ57778', 'El gólem mineral', 'gol'], ['🏜️', 'Planeta Ñ9999', 'La última anomalía: tú', 'fin']];
  const opsTermBtn = document.createElement('button'); opsTermBtn.textContent = '💻 Simulador de combates'; opsTermBtn.hidden = true;
  opsTermBtn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:190px;z-index:30;border:2px solid #ffd04a;background:#2a2410;color:#fff2c0;font:bold 13px system-ui;padding:8px 14px;border-radius:16px';
  const opsTermPanel = document.createElement('div'); opsTermPanel.hidden = true;
  opsTermPanel.style.cssText = 'position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(4,8,20,.78);font-family:system-ui';
  function opsTermClose() { opsTermPanel.hidden = true; shopOpen = false; }
  opsTermBtn.addEventListener('click', () => { if (!city || mode !== 'incops' || trans || cine) return; opsTermPanel.innerHTML = ''; const box = document.createElement('div'); box.style.cssText = 'width:min(340px,90vw);background:#10182a;border:2px solid #5ac8e8;border-radius:14px;padding:14px;color:#e8f6ff'; const h = document.createElement('div'); h.textContent = '💻 Simulador de combates'; h.style.cssText = 'font-weight:bold;font-size:16px;margin-bottom:4px'; const sub = document.createElement('div'); sub.textContent = 'Repite cualquier pelea con tu dragón de nivel 100.'; sub.style.cssText = 'font-size:12px;opacity:.75;margin-bottom:10px'; box.append(h, sub);
    for (const [ico, name, desc, md] of OPS_FIGHTS) { const b = document.createElement('button'); b.style.cssText = 'display:block;width:100%;text-align:left;margin:6px 0;padding:9px 11px;border-radius:10px;border:1.5px solid #3a8aa8;background:#16243e;color:#e8f6ff;font:bold 13px system-ui'; b.innerHTML = ico + ' ' + name + '<br><small style="font-weight:normal;opacity:.75">' + desc + '</small>'; b.addEventListener('click', () => { opsTermClose(); opsTermBtn.hidden = true; incMode = md; travel('incursion'); }); box.appendChild(b); }
    const c = document.createElement('button'); c.textContent = 'Cerrar'; c.style.cssText = 'display:block;width:100%;margin-top:8px;padding:8px;border-radius:10px;border:1.5px solid #8a97b0;background:#1c2436;color:#cfd8e8;font:bold 13px system-ui'; c.addEventListener('click', opsTermClose); box.appendChild(c); opsTermPanel.appendChild(box); opsTermPanel.hidden = false; shopOpen = true; });
  document.body.appendChild(opsTermBtn); document.body.appendChild(opsTermPanel);
  function opsNext(O) { return !O.pris.includes('keri') ? 'keri' : !O.pris.includes('k377') ? 'k377' : !O.pris.includes('ast') ? 'ast' : !O.pris.includes('cmo') ? 'cmo' : !O.pris.includes('gol') ? 'gol' : null; }
  function opsMission(kind) { // the man at the radar detects an anomaly when you come to talk: another team is busy, so you go with one soldier who will capture it
    const O = city.ops, d = dragon, R = O.npcs.find(n => n.radar); O.mis = 'go'; cine = { t: 0, x: d.x, y: d.y - 20, len: 99999 }; R.face = d.x < R.x ? -1 : 1;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (txt, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => opsLine(R, txt, 1.3 + txt.length * .05 + (extra || .5))), P = [15.5 * 32, 8.7 * 32];
    W(.4, () => { O.alarm = 1; incSnd('warn'); });
    ln('¡Espera! El radar acaba de captar algo...', .4);
    W(2.4, () => { incSnd('beep'); });
    W(1.2, () => { incSnd('warn'); });
    if (kind === 'keri') { ln('Anomalía detectada. Está en un planeta lejano: Keri.', .5); ln('Mi equipo actual está ocupado con otra anomalía.', .5); ln('Necesito que vayas tú, dragón. Irás con un soldado: él será quien la capture.', .7); ln('Tú solo derrótala. ¡Abriendo el portal!', .4); }
    else if (kind === 'cmo') { ln('¡Espera! Esto es... ¿en la atmósfera de la Tierra?', .5); ln('Es una señal enorme... algo gigantesco está ahí arriba.', .6); ln('Esta vez no estamos seguros de mandarte solo: enviaremos refuerzos.', .7); ln('Aun así, ve por delante y mira qué puedes hacer. Un soldado irá contigo. ¡Abriendo el portal!', .5); }
    else if (kind === 'gol') { ln('Tengo una señal nueva en una de las lunas del planeta #YQ57778.', .5); ln('Hay dos hermanos minando ahí abajo y su máquina no marca nada raro... pero el radar insiste.', .7); ln('Ve tú primero. Un soldado te seguirá para capturarla si es lo que parece. ¡Abriendo el portal!', .6); }
    else if (kind === 'ast') { ln('He detectado algo en el asteroide #48377899.', .5); ln('Es extraño... no siento mucha energía de este ser. No parece tener mucha fuerza.', .7); ln('Aun así, ten cuidado. Un soldado te acompañará con el detector.', .6); ln('¡Abriendo el portal!', .4); }
    else { ln('He detectado algo en el planeta K377.', .5); ln('Noté que te gusta luchar solo, así que irás tú al frente.', .6); ln('Un soldado te acompañará con el detector, y nosotros estaremos vigilando por si necesitas apoyo.', .8); ln('¡Abriendo el portal!', .4); }
    W(.3, () => { O.cry = null; O.panel = 0; O.ports.push({ x: P[0], y: P[1], k: 0, goal: 1, t: 0 }); incSnd('open'); shake = Math.max(shake, .25); });
    W(1.4, () => { O.esc = { x: P[0], y: P[1], face: 1, t: 0, esc: 1, mv: false, tg: { x: d.x + 34, y: d.y + 10 }, fade: 0 }; });
    W(2.2, () => {});
    W(.05, () => { O.esc.tg = { x: P[0], y: P[1], cb: null }; O.dwalk = { x: P[0], y: P[1], sp: 78, cb: () => { O.dgone = true; d.hidden = true; incSnd('enter'); O.qw = 0; } }; });
    W(1e9, () => {});
    W(1.6, () => { O.fadeTo = 1; });
    W(.1, () => { incMode = kind; cine = null; O.mis = null; travel('incursion'); });
    O.q = Q; O.qw = 0;
  }
  function opsUpdate(dt) {
    const O = city && city.ops; if (!O) return; O.t += dt; const d = dragon;
    if (O.q.length) { O.qw -= dt; if (O.qw <= 0) { const st = O.q.shift(); st[1](); O.qw = st[0]; } }
    if (O.fade !== (O.fadeTo || 0)) { const sg = Math.sign((O.fadeTo || 0) - O.fade) * dt * .9; O.fade = Math.abs((O.fadeTo || 0) - O.fade) < Math.abs(sg) ? (O.fadeTo || 0) : O.fade + sg; }
    for (let i = O.ports.length - 1; i >= 0; i--) { const q = O.ports[i]; q.k += (q.goal - q.k) * Math.min(1, dt * 3); if (q.goal === 0 && q.k < .02) O.ports.splice(i, 1); }
    if (O.dwalk) { const w = O.dwalk, ex = w.x - d.x, ey = w.y - d.y, ed = Math.hypot(ex, ey); if (ed > 6) { d.x += ex / ed * w.sp * dt; d.y += ey / ed * w.sp * dt; d.face = ex < 0 ? -1 : 1; d.vx = ex / ed * w.sp; d.vy = ey / ed * w.sp; } else { O.dwalk = null; d.vx = d.vy = 0; if (w.cb) w.cb(); } }
    if (O.esc) { const E = O.esc, T = E.tg; E.t += dt; E.mv = false; if (T) { const ex = T.x - E.x, ey = T.y - E.y, ed = Math.hypot(ex, ey); if (ed > 5) { E.x += ex / ed * 82 * dt; E.y += ey / ed * 82 * dt; E.face = ex < 0 ? -1 : 1; E.mv = true; } else if (O.dgone) E.fade = Math.min(1, E.fade + dt * 3); else E.face = d.x < E.x ? -1 : 1; } }
    for (let i = 0; i < O.cells.length; i++) { const c = O.cells[i]; if (!O.pris[i]) continue; c.next -= dt; if (c.sh > 0) c.sh -= dt; if (c.next <= 0) { const T = OPS_CELLFX[O.pris[i]] || OPS_CELLFX.glitch; c.sh = c.tot = T.dur; c.next = T.gap + Math.random() * 4; const [cx0, cy0] = OPS_CELLS[i]; if (Math.hypot(d.x - (cx0 + 2) * 32, d.y - (cy0 + 2) * 32) < 360) incSnd(T.snd); } }
    if (opsFinOn()) { // you are the prisoner of the big cell: like the others, you can push the glass and burn it a little
      const near = d.x < 62 * 32, burn = d.firing && d.x < 2060; O.vk = O.vk || 0; O.vd = O.vd || 0; O.vs = (O.vs || 0) - dt;
      if (near || burn) { O.vk = Math.min(1, O.vk + dt * 5); O.vd = Math.min(.45, O.vd + dt * (burn ? .08 : .03)); if (O.vs <= 0) { O.vs = .45; incSnd('stop'); shake = Math.max(shake, .12); } } else O.vk = Math.max(0, O.vk - dt * 2.5);
      O.vd = Math.max(0, O.vd - dt * .01);
    }
    { const [tx, ty, tw, th] = OPS_TERM; O.nearTerm = Math.hypot(d.x - (tx + tw / 2) * 32, d.y - (ty + .5) * 32) < 74; }
    const R0 = O.npcs.find(n => n.radar), nx = opsNext(O), avail = !!nx && !O.mis;
    if (avail && !cine && R0 && Math.hypot(d.x - R0.x, d.y - R0.y) < 62) opsMission(nx);
    else if (!nx && !O.mis && !cine && !opsFinOn() && O.pris.includes('gol') && R0 && Math.hypot(d.x - R0.x, d.y - R0.y) < 62) opsFinStart(); // (the last mission starts only when you walk up to the man at the radar)
    if (d.fadeIn !== undefined && d.fadeIn < 1) { d.fadeIn = Math.min(1, d.fadeIn + dt / 1); if (d.fadeIn >= 1) d.fadeIn = undefined; }
    for (const M of O.mons) { // burning the monitors: your flames, a cooldown, a complaint from whoever works there
      if (M.cd > 0) M.cd -= dt;
      if (M.st === 0 && M.cd <= 0) { for (const f of fire) if (f.hot && f.x > M.x - 4 && f.x < M.x + M.w + 4 && f.y > M.y - 4 && f.y < M.y + M.h + 4) { M.st = 1; M.t = 0; M.cd = 0; incSnd('warn'); shake = Math.max(shake, .15); if (M.who) { let k; do { k = Math.floor(Math.random() * 3); } while (k === O.lastCry); O.lastCry = k; O.cry = { who: M.who, txt: OPS_CRIES[k], t: 0 }; M.who.face = d.x < M.who.x ? -1 : 1; } break; } }
      if (M.st === 1) { M.t += dt; if (Math.random() < dt * 8) smoke.push({ x: M.x + 8 + Math.random() * (M.w - 16), y: M.y + 4, vx: (Math.random() - .5) * 8, vy: -26 - Math.random() * 14, life: 0, max: 1.2, size: 3 + Math.random() * 2 }); }
    }
    if (O.cry) { O.cry.t += dt; if (O.cry.t > (O.cry.dur || 3.8)) O.cry = null; }
    { const B = O.bot; B.t += dt; B.ph += dt; B.fast = false; B.fix = false; // the repair robot: it floats around the offices, and rushes to a broken monitor
      if (B.st === 'idle') { const M = O.mons.find(m => m.st === 1 && m.t > .8); if (M) { B.st = 'fly'; B.tg = M; incSnd('beep'); } else { B.wt -= dt; if (!B.wp || B.wt <= 0) { B.wp = [(5 + Math.random() * 20) * 32, (6 + Math.random() * 10) * 32]; B.wt = 4 + Math.random() * 4; } const ex = B.wp[0] - B.x, ey = B.wp[1] - B.y, ed = Math.hypot(ex, ey); if (ed > 4) { B.x += ex / ed * 34 * dt; B.y += ey / ed * 34 * dt; B.face = ex < 0 ? -1 : 1; } } }
      else if (B.st === 'fly') { const M = B.tg, tx = M.x + M.w / 2, ty = M.y + M.h + 22, ex = tx - B.x, ey = ty - B.y, ed = Math.hypot(ex, ey); B.fast = true; if (ed > 8) { const sp = Math.min(380, 140 + ed * 3); B.x += ex / ed * sp * dt; B.y += ey / ed * sp * dt; B.face = ex < 0 ? -1 : 1; } else { B.st = 'fix'; B.t = 0; incSnd('whir'); } }
      else if (B.st === 'fix') { const M = B.tg; B.fix = true; B.face = (M.x + M.w / 2) < B.x ? -1 : 1; if (Math.random() < dt * 14) sparks.push({ x: M.x + M.w / 2 + (Math.random() - .5) * M.w * .6, y: M.y + 6, vx: (Math.random() - .5) * 60, vy: -30 - Math.random() * 40, life: 0, max: .35, col: [120, 240, 255] }); if (B.t > 2.2) { M.st = 0; M.cd = OPS_BURN_CD; B.st = 'idle'; B.tg = null; B.wp = null; incSnd('chirp'); } } }
    let best = null, bd = 90;
    if (O.sgo) { const g = O.sgo, S = g.who; while (g.path.length && Math.hypot(g.path[0][0] - S.x, g.path[0][1] - S.y) < 5) g.path.shift(); if (g.path.length) { const T = g.path[0], ex = T[0] - S.x, ey = T[1] - S.y, ed = Math.hypot(ex, ey) || 1; S.x += ex / ed * 62 * dt; S.y += ey / ed * 62 * dt; S.face = ex < 0 ? -1 : 1; S.sgoMv = true; } else { O.sgo = null; S.sgoMv = false; } } // (he follows a path around the desks)
    for (const n of O.npcs) {
      n.t += dt; n.mv = false;
      if (n.wander) { // soldiers who walk around the room (keeping away from you)
        n.wt -= dt; if (!n.wp || n.wt <= 0) { for (let k = 0; k < 8; k++) { const x = (4 + Math.random() * 22) * 32, y = (8 + Math.random() * 9) * 32; if (!solidAt(x, y) && Math.hypot(x - d.x, y - d.y) > 50) { n.wp = [x, y]; n.wt = 5 + Math.random() * 5; break; } } }
        if (n.wp) { const ex = n.wp[0] - n.x, ey = n.wp[1] - n.y, ed = Math.hypot(ex, ey), near = Math.hypot(d.x - n.x, d.y - n.y); if (ed > 4 && near > 46) { const nx = n.x + ex / ed * 26 * dt, ny = n.y + ey / ed * 26 * dt; if (!solidAt(nx, ny)) { n.x = nx; n.y = ny; n.face = ex < 0 ? -1 : 1; n.mv = true; } else n.wp = null; } }
      }
      const dd = Math.hypot(d.x - n.x, d.y - n.y); if (dd < bd && !(n.radar && avail)) { bd = dd; best = n; }
    }
    if (O.cry) best = null;
    if (best) { if (!O.sp || O.sp.who !== best) { O.sp = { who: best, txt: best.lines[best.li % best.lines.length], t: 0 }; best.li++; } else { O.sp.t += dt; if (O.sp.t > 4.5 + O.sp.txt.length * .04) { O.sp = { who: best, txt: best.lines[best.li % best.lines.length], t: 0 }; best.li++; } } if (!best.work || best.radar) best.face = d.x < best.x ? -1 : 1; } else O.sp = null;
  }
  function opsWorld(time) {
    const O = city && city.ops; if (!O) return;
    for (const n of O.npcs) {
      if (n.suit) { incSuitDraw({ x: n.x, y: n.y, face: n.face, t: n.t, vx: n.sgoMv ? 60 * n.face : 0, vy: 0, inEm: 1 }); continue; }
      incFig({ x: n.x, y: n.y, f: n.face, t: n.t, mv: n.mv, bare: !n.helmet, skin: n.skin, hair: n.hair, nogun: true, aim: false });
      if (n.work) { ctx.save(); ctx.fillStyle = Math.floor(time * 7 + n.x) % 3 ? 'rgba(120,240,255,.9)' : 'rgba(255,220,120,.9)'; ctx.fillRect(n.x + n.face * 13 - 2, n.y - 6 + Math.sin(time * 14 + n.x) * 1.2, 3, 2); ctx.restore(); }
      if (n.radar) { ctx.save(); ctx.globalAlpha = .8; ctx.fillStyle = '#8affc8'; ctx.font = 'bold 9px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('···', n.x, n.y - 26 - Math.sin(time * 3) * 1.4); ctx.restore(); }
    }
    { const [x0, y0, w, h] = OPS_TABLE, cx = (x0 + w / 2) * 32, cy = (y0 + h / 2) * 32 - 16, k = time * 1.2; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(90,230,255,.8)'; ctx.lineWidth = 1.2; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(cx, cy, 24, 24 * Math.abs(Math.cos(k + i * 1.05)), k + i, 0, 6.3); ctx.stroke(); } ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 6.3); ctx.stroke(); ctx.restore(); }
    if (opsVaultOn()) opsVaultWorld(time);
    for (let i = 0; i < OPS_CELLS.length; i++) { // the prison: every anomaly is chained to the wall inside a suppression ring and behind a glass force field that shocks it when it pushes
      const [cx0, cy0, top] = OPS_CELLS[i], id = O.pris[i], c = O.cells[i], px = cx0 * 32, py = cy0 * 32, mx = px + 64, dirY = top ? 1 : -1, my = top ? py + 70 : py + 86, backY = top ? py + 8 : py + 120, fy = top ? py + 128 : py;
      const p = c.sh > 0 ? 1 - c.sh / (c.tot || .55) : -1, ev = p >= 0; // (p: how far its show has gone, 0 to 1)
      let k = c.sh > 0 ? Math.sin(Math.PI * (1 - c.sh / (c.tot || .55))) : 0, ox = k ? Math.sin(time * 70) * 3 : 0, oy = dirY * k * 20;
      if (id === 'keri') { k = ev ? Math.max(0, Math.sin(p * 3 * Math.PI)) : 0; ox = k ? Math.sin(time * 50) * 2 : 0; oy = dirY * k * 7; } // three lashes of its tentacles
      else if (id === 'k377') { k = ev && p >= .7 ? Math.sin(Math.PI * (p - .7) / .3) : 0; ox = ev && p < .7 ? Math.sin(p * 24) * 38 : k ? Math.sin(time * 70) * 3 : 0; oy = dirY * k * 22; } // runs from wall to wall and crashes into the glass
      else if (id === 'ast') { k = 0; ox = 0; oy = ev && p < .15 ? -Math.abs(Math.sin(p / .15 * Math.PI * 3)) * 12 : 0; } // hops, then copies the soldier and you
      else if (id === 'cmo') { k = ev ? Math.sin(Math.PI * p) * .8 : 0; ox = 0; oy = 0; } // collapses and flares like a star
      else if (id === 'gol') { k = ev ? Math.max(0, Math.sin(p * 2 * Math.PI)) : 0; ox = k ? Math.sin(time * 60) * 2 : 0; oy = 0; } // it pounds the glass twice and its crystals flare
      if (id) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${150 + k * 90},90,.75)`; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.lineDashOffset = -time * 14; ctx.beginPath(); ctx.ellipse(mx, my + 16, 50, 15, 0, 0, 6.3); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = 'rgba(90,230,255,.5)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(mx, my + 16, 34, 10, 0, 0, 6.3); ctx.stroke(); ctx.restore(); // the suppression ring on the floor
        const tx = mx + ox, ty = my + oy;
        for (const [ax, ay] of [[px + 12, backY], [px + 116, backY], [mx, backY - dirY * 2]]) { // energy chains from the walls to the prisoner
          const mxp = (ax + tx) / 2, myp = (ay + ty) / 2 + 12; ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#6a7690'; ctx.lineWidth = 3.4; ctx.setLineDash([6, 3]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mxp, myp, tx, ty - 6); ctx.stroke(); ctx.setLineDash([]); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(110,230,255,${.55 + k * .4})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mxp, myp, tx, ty - 6); ctx.stroke(); ctx.fillStyle = '#9aa8c4'; ctx.globalCompositeOperation = 'source-over'; ctx.beginPath(); ctx.arc(ax, ay, 3.6, 0, 6.3); ctx.fill(); ctx.restore();
        }
        if (id === 'glitch') incAnomDraw({ x: tx, y: ty, t: time, face: k ? (dirY > 0 ? 1 : -1) : -1, vis: 1, gl: k ? .3 : 0, A: null, drop: 0, swing: k > .5 ? .1 : 0, reach: 0, hp: 1, maxHp: 1, shrink: .62 });
        else if (id === 'k377') { ctx.save(); if (ev && p < .7) { const rf = Math.cos(p * 24) > 0 ? 1 : -1; for (let g = 3; g >= 1; g--) { const pg = p - g * .012; k3BoyFig(mx + Math.sin(pg * 24) * 38, ty + 6, time - g * .04, { face: Math.cos(pg * 24) > 0 ? 1 : -1, pose: 'run', nohood: true, alpha: .34 - g * .08 }); } ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(150,240,255,.55)'; ctx.lineWidth = 1.6; for (let g = 0; g < 3; g++) { ctx.beginPath(); ctx.moveTo(tx - rf * 16, ty - 4 + g * 6); ctx.lineTo(tx - rf * (34 + g * 8), ty - 4 + g * 6); ctx.stroke(); } ctx.globalCompositeOperation = 'source-over'; k3BoyFig(tx, ty + 6, time, { face: rf, pose: 'run', nohood: true }); } else k3BoyFig(tx, ty + 6, time, { face: k ? (dirY > 0 ? 1 : -1) : -1, pose: k ? 'shock' : 'sit', nohood: true }); ctx.restore(); }
      else if (id === 'ast') { ctx.save();
        if (!ev) astBallFig(tx, ty - 4 + Math.sin(time * 2.2) * 2, time, { sc: 1.5 });
        else { let wb = 0, ws = 0, wd = 0, q; if (p < .15) wb = 1; else if (p < .3) { q = (p - .15) / .15; wb = 1 - q; ws = q; } else if (p < .5) ws = 1; else if (p < .6) { q = (p - .5) / .1; ws = 1 - q; wd = q; } else if (p < .8) wd = 1; else if (p < .95) { q = (p - .8) / .15; wd = 1 - q; wb = q; } else wb = 1; // (ball, soldier, you, ball again)
          const fc = dragon.face ? -dragon.face : 1; if (wb > .02) astBallFig(tx, ty - 4, time, { sc: 1.5, alpha: wb }); if (ws > .02) astTint(() => incFig({ x: tx, y: ty, f: fc, t: time, mv: false, aim: false }), tx, ty, ws, .55);
          if (wd > .02) { const g = Object.assign({}, dragon, { foe: true, x: tx, y: ty, face: fc, inv: 0, claw: 0, fly: null, flyH: 0, air: 0, firing: false, dead: false, hidden: false, fadeIn: undefined, t: time, vx: 0, vy: 0 }); astTint(() => drawDragon(g), tx, ty, wd, .3); } }
        ctx.restore(); }
      else if (id === 'gol') golFig(tx, ty + 18, time, { sc: .6, charge: k, raise: k > 0 ? 1 : 0, calm: 1 });
      else if (id === 'cmo') { ctx.save();
        const sc = ev ? (p < .4 ? 1.6 - p / .4 : p < .6 ? .6 + (p - .4) / .2 * 2.6 : 3.2 - (p - .6) / .4 * 1.6) : 1.6;
        if (ev && p > .3 && p < .85) { const a = Math.sin(Math.PI * (p - .3) / .55) * .6; ctx.save(); ctx.translate(tx, ty - 6); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(255,220,140,1)'; ctx.beginPath(); ctx.moveTo(-54, 0); ctx.quadraticCurveTo(0, -34, 54, 0); ctx.quadraticCurveTo(0, 34, -54, 0); ctx.fill(); ctx.fillStyle = 'rgba(255,90,60,1)'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, 6.3); ctx.fill(); ctx.fillStyle = '#10041c'; ctx.beginPath(); ctx.ellipse(0, 0, 3.4, 14, 0, 0, 6.3); ctx.fill(); ctx.restore(); } // (for a moment the giant's eye looks out of the orb)
        cmoOrbFig(tx, ty - 6, time * (ev ? 2.5 : 1), sc);
        if (ev && p > .4 && p < .75) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(230,180,255,${.7 * Math.sin(Math.PI * (p - .4) / .35)})`; ctx.lineWidth = 2; for (let r = 0; r < 10; r++) { const a = r * .628 + time; ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 12, ty - 6 + Math.sin(a) * 12); ctx.lineTo(tx + Math.cos(a) * (28 + (p - .4) / .35 * 40), ty - 6 + Math.sin(a) * (28 + (p - .4) / .35 * 40)); ctx.stroke(); } }
        ctx.restore(); }
      else if (id === 'keri') { ctx.save(); const off = ev ? [-.7, .7, 0][Math.min(2, Math.floor(p * 3))] : 0, ang = ev ? (dirY > 0 ? 1.57 : -1.57) + off : k ? (dirY > 0 ? 1.57 : -1.57) : Math.atan2(dragon.y - my, dragon.x - mx); incKeriBody(tx, ty, time, { sc: 1.05, aim: ang, reachA: ang, reachL: k ? 20 + Math.abs(fy - my) * k * .9 : 0 }); ctx.restore(); }
      }
      const y0 = top ? fy - 30 : fy, gl = ctx.createLinearGradient(0, y0, 0, y0 + 30); gl.addColorStop(top ? 0 : 1, 'rgba(120,230,255,.05)'); gl.addColorStop(top ? 1 : 0, `rgba(120,230,255,${.22 + k * .4})`);
      ctx.save(); ctx.fillStyle = gl; ctx.fillRect(px, y0, 128, 30); if (id === 'cmo' && k > 0) { ctx.fillStyle = `rgba(200,120,255,${k * .35})`; ctx.fillRect(px, y0, 128, 30); } ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(150,240,255,${.45 + Math.sin(time * 5 + i) * .12 + k * .4})`; ctx.lineWidth = 1.4; for (let q = 0; q <= 16; q++) { ctx.beginPath(); ctx.moveTo(px + q * 8, y0); ctx.lineTo(px + q * 8, y0 + 30); ctx.stroke(); } ctx.fillStyle = `rgba(190,250,255,${.55 + k * .4})`; ctx.fillRect(px, top ? fy - 3 : fy, 128, 3);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); const gx = px + ((time * 30 + i * 40) % 220) - 50; ctx.moveTo(gx, y0 + 30); ctx.lineTo(gx + 14, y0 + 30); ctx.lineTo(gx + 34, y0); ctx.lineTo(gx + 20, y0); ctx.closePath(); ctx.fill(); // a glare running over the glass
      if (k > 0) { ctx.strokeStyle = '#eaffff'; ctx.lineWidth = 1.8; for (let b = 0; b < 3; b++) { let lx = mx - 22 + b * 22, ly = fy; ctx.beginPath(); ctx.moveTo(lx, ly); for (let z = 0; z < 5; z++) { lx += (Math.random() - .5) * 16; ly += dirY * -(Math.random() * 5 + 1); ctx.lineTo(lx, ly); } ctx.stroke(); } }
      ctx.restore();
      ctx.save(); const lampOn = Math.floor(time * 2 + i) % 2 === 0 || k > 0; ctx.fillStyle = lampOn ? '#ff4a3a' : '#5a1a14'; ctx.beginPath(); ctx.arc(px + 128 + 12, py + (top ? 128 - 52 : 4), 3.4, 0, 6.3); ctx.fill(); ctx.restore();
      ctx.save(); ctx.font = 'bold 8px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillStyle = id ? '#ffcaa0' : 'rgba(255,170,130,.4)'; ctx.fillText(id ? (OPS_PRIS.find(q => q.id === id) || { name: '' }).name : 'CELDA ' + (i + 1) + ' · VACÍA', px + 64, top ? fy + 12 : fy - 6); if (id) { ctx.font = 'bold 7px ui-monospace, monospace'; ctx.fillStyle = k ? '#ff9a7a' : '#8affc8'; ctx.fillText('CONTENCIÓN ' + (k ? 93 + Math.floor(time * 9) % 4 : 100) + '% · CAMPO ' + (k ? 'SOBRECARGADO' : 'ESTABLE'), px + 64, top ? fy + 22 : fy - 16); } ctx.restore();
    }
    { const [x0, y0, w] = OPS_TERM, px = x0 * 32, py = y0 * 32; ctx.save(); ctx.fillStyle = 'rgba(255,208,74,.9)'; ctx.font = 'bold 7px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText('SIMULADOR', px + w * 16, py + 14); ctx.fillStyle = `rgba(255,208,74,${.4 + Math.sin(time * 5) * .3})`; ctx.fillRect(px + 8, py + 17, w * 32 - 16, 1.6); if (O.nearTerm) { ctx.fillStyle = '#fff2c0'; ctx.font = 'bold 9px system-ui'; ctx.fillText('💻', px + w * 16, py - 4 - Math.sin(time * 4) * 2); } ctx.restore(); }
    if (O.esc && O.esc.fade < 1) { ctx.save(); ctx.globalAlpha = 1 - O.esc.fade; incFig({ x: O.esc.x, y: O.esc.y, f: O.esc.face, t: O.esc.t, mv: O.esc.mv, aim: false }); ctx.restore(); }
    if (O.panel) { const R = O.npcs.find(n => n.radar); ctx.save(); ctx.font = 'bold 14px ui-monospace, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const tx = 'ANOMALÍA DETECTADA', w = ctx.measureText(tx).width + 28, x = R.x - w / 2, y = R.y + 18, on = Math.floor(time * 5) % 2; ctx.fillStyle = 'rgba(30,6,10,.9)'; ctx.strokeStyle = on ? '#ff5a4a' : '#ffb04a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(x, y, w, 28, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = on ? '#ff7a6a' : '#ffd08a'; ctx.fillText('⚠ ' + tx, R.x, y + 14.5); ctx.restore(); }
    { const B = O.bot; if (B.fix && B.tg) { const M = B.tg, tx = M.x + M.w / 2, ty = M.y + 6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(120,240,255,${.55 + Math.sin(time * 40) * .25})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(B.x + B.face * 8, B.y - 20); ctx.lineTo(tx + Math.sin(time * 30) * 3, ty); ctx.stroke(); ctx.restore(); } opsBotDraw(B, time); }
    if (O.cry) { incBubble({ who: O.cry.who, txt: O.cry.txt, t: O.cry.t + 1, big: false }); }
    if (O.sp) { const B = { who: O.sp.who, txt: O.sp.txt, t: O.sp.t + 1, big: false }; incBubble(B); }
  }
  function opsHud() { const O = city && city.ops; if (O && O.fade > 0) { ctx.save(); ctx.fillStyle = `rgba(190,240,255,${Math.min(1, O.fade) * .9})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  registerMap({ id: 'incops', challenge: true, hidden: true, name: 'Centro de operaciones', label: 'Centro de operaciones', ico: '🛰️', boss: '—', region: 'Desafíos', level: 100, xp: 0, wave: 60,
    grid: () => opsFinOn() ? OPS_GRID3 : opsVaultOn() ? OPS_GRID2 : OPS_GRID, paint: m => opsPaint(m), fights: [], citizens: 0, start: { x: 15, y: 16.5 }, testStart: { x: 15, y: 16.5 }, greeting: '', bg: '#05070c', wide: () => true,
    torches: () => [], light: () => 'rgba(10,24,56,0.06)', onEnter: () => opsEnter(), update: dt => opsUpdate(dt), drawGround: t => opsGround(t), drawWorld: t => opsWorld(t), drawHud: top => opsHud(top) });
