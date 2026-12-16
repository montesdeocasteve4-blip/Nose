// Vive dentro de la página. Mueve el dragón con eventos de teclado reales y avanza el juego con update(dt).
(() => {
  const G = window.__G, DT = 1 / 30;
  const held = new Set();
  const kd = k => { if (!held.has(k)) { held.add(k); window.dispatchEvent(new KeyboardEvent('keydown', { key: k })); } };
  const ku = k => { if (held.has(k)) { held.delete(k); window.dispatchEvent(new KeyboardEvent('keyup', { key: k })); } };
  const tap = k => { window.dispatchEvent(new KeyboardEvent('keydown', { key: k })); window.dispatchEvent(new KeyboardEvent('keyup', { key: k })); };
  const release = () => { for (const k of [...held]) ku(k); };
  const stop = () => { for (const k of ['w','a','s','d']) ku(k); };
  function steer(dx, dy) { // 8 direcciones como el teclado
    const l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    (ux > .38 ? kd : ku)('d'); (ux < -.38 ? kd : ku)('a'); (uy > .38 ? kd : ku)('s'); (uy < -.38 ? kd : ku)('w');
  }
  const foes = () => G.heroes.filter(h => h.state !== "dead" && (h.type === "olyGate" ? !!(G.city && G.city.gateVuln) : (!h.watcher && !h.dormant && !h.static && !h.untouchable && !h.clone && (!h.fake || h.type === "shinobi"))) && h.type !== "cannon" && !h.ally);
  let wl = [0, 0], wn = 0;
  function wsteer(dx, dy) { const d = G.dragon; if (Math.hypot(d.x - wl[0], d.y - wl[1]) < .4) wn++; else wn = 0; wl = [d.x, d.y]; const major = Math.abs(dx) >= Math.abs(dy); if (wn > 6 && wn < 40 && Math.abs(major ? dy : dx) > 3) { if (major) dx = 0; else dy = 0; } else if (major) dy = Math.abs(dy) < 20 ? 0 : dy * 0; else dx = Math.abs(dx) < 20 ? 0 : dx * 0; steer(dx, dy); }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  let flip = 0;
  // Un tick de combate/exploración genérico. Devuelve nada; el llamador avanza el reloj.
  function fightTick() {
    const d = G.dragon, F = foes();
    if (!F.length) { release(); ku(' '); return false; }
    let t = F[0], bd = 1e9; for (const h of F) { const q = dist(d, h); if (q < bd) { bd = q; t = h; } }
    const dx = t.x - d.x, dy = t.y - d.y; bd = dist(d, t);
    // acércate a ~55 px y dispara; si hay mucho fuego en contra y poca vida, vuela
    const near = bd < 140;
    if (bd > 90 && window.__bot.path) { const T = G.TILE, p = window.__bot.path(Math.floor(t.x / T), Math.floor(t.y / T)); if (p && p.length > 1) { const w = p[Math.min(p.length - 1, 2)]; wsteer((w[0] + .5) * T - d.x, (w[1] + .5) * T - d.y); } else steer(dx, dy); } else if (bd > 48) steer(dx, dy); else { // a distancia corta: pégale con zarpazo y rodea un poco
      flip++; steer(dx + (flip % 40 < 20 ? 10 : -10), dy + (flip % 50 < 25 ? 8 : -8)); }
    if (near && G.fuel > 0.05 && G.overheat <= 0) kd(' '); else ku(' ');
    if (bd < 46 && d.clawCd <= 0) tap('x');
    if (d.hp < d.maxHp * .35 && !d.fly && d.flyCd <= 0 && near) tap('v');
    if (d.hits >= 30 && near) tap('c');
    return true;
  }
  function step(n) { for (let i = 0; i < n; i++) G.update(DT); }
  window.__bot = { G, DT, kd, ku, tap, release, stop, steer, foes, dist, fightTick, step, wsteer };
})();
// ---- capa de alto nivel ----
(() => {
  const B = window.__bot, G = B.G;
  const $ = id => document.getElementById(id);
  B.log = []; B.t = 0; B.deaths = 0;
  B.adv = 0; B.tick = n => { for (let i = 0; i < n; i++) { if (G.cine && G.cine.len > 9999 && ++B.adv % 25 === 0) { for (const k of ['Enter', 'e']) { document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })); document.dispatchEvent(new KeyboardEvent('keyup', { key: k, bubbles: true })); } } G.update(B.DT); B.t += B.DT; window.__vadv(B.DT * 1000); } };
  B.isOver = () => getComputedStyle($('over')).display !== 'none' && $('over').style.display !== 'none';
  B.afterDeath = () => { // botón real: seguir desde el último punto de control si existe, si no, volver a casa
    B.release(); B.ku(' ');
    const fc = $('fromCheck'); B.deaths++;
    if (fc && !fc.hidden) fc.click(); else $('again').click();
    B.tick(5);
  };
  B.panels = [];
  B.vis = () => [...document.querySelectorAll('body *')].filter(e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden' && c.position === 'fixed' && e.offsetWidth > 150 && e.offsetHeight > 100 && !['cv'].includes(e.id) && c.pointerEvents !== 'none'; });
  B.dismiss = () => { // lo que haría una persona: leer el cartel y pulsar el botón de continuar
    const ov = B.vis().filter(e => e.querySelector('button') || e.tagName === 'BUTTON'); if (!ov.length) return false;
    const e = ov[ov.length - 1], bs = [...e.querySelectorAll('button')].filter(b => b.offsetWidth > 0 && !b.disabled && !b.hidden);
    const pick = bs.find(b => /genial|continu|entend|vale|aceptar|siguiente|listo|ok|cerrar|salir|gracias|seguir/i.test(b.textContent)) || bs[bs.length - 1];
    B.panels.push({ w: G.wave, t: Math.round(B.t), id: e.id || e.className, txt: e.textContent.replace(/\s+/g, ' ').slice(0, 90), btn: pick ? pick.textContent.trim().slice(0, 20) : null });
    if (pick) { pick.click(); B.tick(3); return true; } return false;
  };
  B.lightBrazier = (maxS = 20) => {
    const d = G.dragon; for (let i = 0; i < maxS * 30 && G.calm && !G.brazier.lit; i++) {
      const [bx, by] = G.BRAZ(), sx = bx, sy = by + 36, L = Math.hypot(sx - d.x, sy - d.y);
      if (L > 14) { B.ku(' '); B.steer(sx - d.x, sy - d.y); }
      else { B.kd(' '); if (d.y > sy + 6) B.steer(0, -1); else if (d.y < sy - 6) B.steer(0, 1); else if (i % 2 === 0) B.steer(0, -1); else B.stop(); }
      B.tick(1);
    }
    B.release(); B.ku(' ');
    return !G.calm;
  };
  // Juega la mazmorra hasta llegar a la oleada `target` (wave) o agotar `maxS` segundos de juego.
  B.dungeon = (target, maxS) => {
    const t0 = B.t, per = {}; let lastW = G.wave, wt = B.t;
    while (B.t - t0 < maxS && !(G.wave >= target && !G.waveActive && G.calm)) {
      if (G.shopOpen && B.dismiss()) continue;
      if (G.dragon.dead && !B.isOver()) { B.release(); B.ku(' '); B.tick(15); continue; }
      if (B.t - wt > 240) { B.stall = { wave: G.wave, calm: G.calm, lit: G.brazier.lit, d: [Math.round(G.dragon.x), Math.round(G.dragon.y), G.dragon.dead, G.dragon.hp], heat: G.brazier.heat, shop: G.shopOpen, cine: !!G.cine, trans: !!G.trans, heroes: G.heroes.filter(h => h.state !== 'dead').map(h => [h.type, Math.round(h.x), Math.round(h.y), h.dormant, h.static, h.watcher, h.untouchable]), sq: G.spawnQueue.length, portals: G.portals.length, wa: G.waveActive, state: G.state }; break; }
      if (B.isOver()) { (per[G.wave] = per[G.wave] || {}).deaths = ((per[G.wave] || {}).deaths || 0) + 1; B.afterDeath(); continue; }
      if (G.calm) { if (!B.lightBrazier(15)) { B.tick(30); } continue; }
      if (G.wave !== lastW) { per[lastW] = Object.assign(per[lastW] || {}, { secs: +(B.t - wt).toFixed(0) }); lastW = G.wave; wt = B.t; }
      B.fightTick(); B.tick(1);
    }
    B.release(); B.ku(' ');
    return { panels: B.panels.splice(0), stall: B.stall, wave: G.wave, lv: G.up.lv, xp: Math.round(G.up.xp), gold: Math.round(G.gold), hp: Math.round(G.dragon.hp), deaths: B.deaths, secs: Math.round(B.t - t0), per, calm: G.calm };
  };
})();

// ---- navegación (BFS sobre la rejilla, como seguir un camino) ----
(() => {
  const B = window.__bot, G = B.G, T = G.TILE;
  B.path = (tx, ty) => { // casillas libres (por solidAt en el centro y bordes cercanos)
    const C = G.COLS, R = G.ROWS, free = (x, y) => x >= 0 && y >= 0 && x < C && y < R && G.fits(x * T + T / 2, y * T + T / 2, 15);
    const d = G.dragon, sx = Math.floor(d.x / T), sy = Math.floor(d.y / T); if (!free(tx, ty)) return null;
    const prev = new Map(), key = (x, y) => y * 1000 + x, q = [[sx, sy]]; prev.set(key(sx, sy), null);
    for (let i = 0; i < q.length; i++) { const [x, y] = q[i]; if (x === tx && y === ty) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = key(nx, ny); if (prev.has(k) || !free(nx, ny)) continue; prev.set(k, [x, y]); q.push([nx, ny]); } }
    if (!prev.has(key(tx, ty))) return null; const out = []; for (let c = [tx, ty]; c; c = prev.get(key(c[0], c[1]))) out.push(c); return out.reverse();
  };
  B.walkTo = (px, py, maxS = 20, stopIf) => { // avanza por el camino hasta estar a < 10 px
    const tx = Math.floor(px / T), ty = Math.floor(py / T); let p = null, pi = 0, re = 0;
    for (let i = 0; i < maxS * 30; i++) {
      const d = G.dragon; if (Math.hypot(px - d.x, py - d.y) < 9) { B.stop(); return true; }
      if (stopIf && stopIf()) { B.stop(); return false; }
      if (!p || re++ % 45 === 0) { p = B.path(tx, ty); pi = 1; }
      let gx = px, gy = py; if (p) { while (pi < p.length - 1 && Math.hypot((p[pi][0] + .5) * T - d.x, (p[pi][1] + .5) * T - d.y) < 14) pi++; if (pi < p.length) { gx = (p[pi][0] + .5) * T; gy = (p[pi][1] + .5) * T; if (pi === p.length - 1) { gx = px; gy = py; } } }
      B.steer(gx - d.x, gy - d.y); B.tick(1);
    }
    B.stop(); return false;
  };
})();

// ---- viajes ----
(() => {
  const B = window.__bot, G = B.G, T = G.TILE;
  B.openMapPanel = () => { // camina al portal 'Viajes' (o v2) y lo pisa
    return true; };
  B.hubGo = (portalId) => { // desde la sala de la mazmorra en calma: baja por el pasillo hasta el portal
    if (G.mode !== 'dungeon') return false; if (!G.calm) return false;
    const p = G.BIG_PORTALS().find(p => p.id === portalId); if (!p) return false;
    G.hubLock; B.walkTo(p.x * T, p.y * T + 40, 40); // primero un punto cercano para no pisar otros portales
    B.walkTo(p.x * T, p.y * T, 12, () => G.shopOpen || G.trans); B.tick(2); return true;
  };
  B.V2N = { v2valdoria: 'Capital', v2torreon: 'Torreón', v2bosque: 'Bosque de Valdoria', v2faro: 'Puerto', v2pirata: 'Barco pirata', v2abismo: 'Abismo', v2montana: 'Montaña', v2templo: 'Templo Shaolin', v2volcan: 'Volcán', v2tren: 'Expreso' };
  B.clickGo = id => { let b = document.querySelector('[data-go="' + id + '"]'); if (!b && B.V2N[id]) b = [...document.querySelectorAll('button')].find(x => x.offsetWidth > 0 && x.innerText.includes(B.V2N[id])); if (!b) return false; b.click(); B.tick(3); for (let i = 0; i < 300 && G.trans; i++) B.tick(1); return true; };
  B.travelTo = (id) => { // jugada completa: desde la mazmorra en calma, abre Viajes y elige el mapa
    if (G.mode !== 'dungeon') return 'no-dungeon:' + G.mode;
    if (!G.calm && !B.lightedOk) { }
    const portal = id.startsWith('v2') ? 'v2' : 'map'; const goVis = () => [...document.querySelectorAll('[data-go]')].some(b => b.offsetWidth > 0) || (portal === 'v2' && [...document.querySelectorAll('button')].some(x => x.offsetWidth > 0 && x.innerText.includes('Capital'))); if (G.shopOpen && !goVis()) { G.closeShop(); B.tick(2); }
    for (let k = 0; k < 5; k++) { while (G.shopOpen && !goVis() && B.dismiss()) { } B.hubGo(portal); B.tick(3); if (goVis()) break; if (G.shopOpen) B.dismiss(); B.walkTo(G.dragon.x, G.dragon.y - 70, 4); }
    if (!goVis()) return 'portal-no-abre:' + JSON.stringify(B.info()) + B.vis().map(e => (e.id || e.className) + ':' + e.innerText.slice(0, 60)).join('~');
    if (!B.clickGo(id)) return 'sin-boton:' + id; return 'ok';
  };
  B.info = () => ({ mode: G.mode, wave: G.wave, lv: G.up.lv, hp: Math.round(G.dragon.hp), x: Math.round(G.dragon.x), y: Math.round(G.dragon.y), foes: B.foes().length, cine: !!G.cine, trans: !!G.trans, shop: G.shopOpen, beaten: Object.keys(G.beaten).join(',') });
})();

// ---- jugar un mapa de viaje: pelear lo que aparezca y, si no hay nadie, avanzar hacia el este ----
(() => {
  const B = window.__bot, G = B.G, T = G.TILE;
  B.goals = { atlantis: [22, 29] };
  B.eastGoal = () => { // la casilla alcanzable más al este (y más cerca de la línea media)
    if (B.goals[G.mode]) { const g = B.goals[G.mode]; if (B.path(g[0], g[1])) return g; }
    const C = G.COLS, R = G.ROWS, d = G.dragon, free = (x, y) => x >= 0 && y >= 0 && x < C && y < R && G.fits(x * T + T / 2, y * T + T / 2, 15);
    const sx = Math.floor(d.x / T), sy = Math.floor(d.y / T), seen = new Set([sy * 1000 + sx]), q = [[sx, sy]]; let best = [sx, sy];
    for (let i = 0; i < q.length; i++) { const [x, y] = q[i]; if (x > best[0] || (x === best[0] && Math.abs(y - R / 2) < Math.abs(best[1] - R / 2))) best = [x, y];
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, k = ny * 1000 + nx; if (seen.has(k) || !free(nx, ny)) continue; seen.add(k); q.push([nx, ny]); } }
    return best;
  };
  B.mapLog = [];
  // juega hasta vencer el mapa `id`, morir `maxDeaths` veces o agotar `maxS` segundos. Devuelve el resultado.
  B.playMap = (id, maxS = 900, maxDeaths = 3) => {
    const t0 = B.t, r = { id, deaths: 0, won: false, secs: 0, minX: 1e9, maxX: 0, stuck: 0, panels: [] }; let lastX = G.dragon.x, still = 0, idle = 0;
    while (B.t - t0 < maxS) {
      if (G.mode !== id && G.mode !== 'dungeon') { r.other = G.mode; }
      if (G.beaten[id]) { r.won = true; break; }
      if (B.isOver() || (G.dragon.dead && B.t - t0 > 1)) {
        if (!B.isOver()) { B.release(); B.ku(' '); B.tick(15); if (!B.isOver()) { if (G.dragon.dead && ++idle > 20) { r.deadNoOver = true; break; } continue; } }
        r.deaths++; r.lastDeathX = Math.round(G.dragon.x / T); B.afterDeath(); if (r.deaths >= maxDeaths) break; r.respawn = true; break;
      }
      if (G.shopOpen && B.dismiss()) continue;
      if (G.cine || G.trans) { B.release(); B.ku(' '); B.tick(15); continue; }
      const d = G.dragon; r.minX = Math.min(r.minX, d.x); r.maxX = Math.max(r.maxX, d.x);
      if (B.fightTick()) { B.tick(1); still = 0; continue; }
      const [gx, gy] = B.eastGoal(); const p = B.path(gx, gy);
      if (Math.abs(d.x - lastX) < .3) still++; else { still = 0; lastX = d.x; }
      if (p && p.length > 1) { const w = p[Math.min(p.length - 1, 3)]; B.wsteer((w[0] + .5) * T - d.x, (w[1] + .5) * T - d.y); } else B.steer(1, 0);
      B.tick(1);
      if (still > 25 && still % 25 === 0) { const sd = (Math.floor(still / 25) % 2 ? 1 : -1); for (let k = 0; k < 20; k++) { B.steer(0, sd); B.tick(1); } }
      if (still > 200) { r.stuck++; r.stuckAt = [Math.round(d.x / T), Math.round(d.y / T)]; break; }
    }
    B.release(); B.ku(' '); r.secs = Math.round(B.t - t0); r.won = r.won || !!G.beaten[id]; r.lv = G.up.lv; r.panels = B.panels.splice(0); r.maxXt = Math.round(r.maxX / T); if (!r.won && !r.deaths) r.snap = { d: [Math.round(G.dragon.x / T), Math.round(G.dragon.y / T), Math.round(G.dragon.hp)], foes: B.foes().slice(0, 6).map(h => [h.type, Math.round(h.x / T), Math.round(h.y / T), Math.round(h.hp), h.state]), cine: !!G.cine, trans: !!G.trans, shop: G.shopOpen, vis: B.vis().map(e => e.id || e.className).slice(0, 5), calm: G.calm, wave: G.wave, goal: B.eastGoal() }; delete r.minX; delete r.maxX;
    return r;
  };
})();

// ---- campaña: un mapa tras otro, con registro de ayudas ----
(() => {
  const B = window.__bot, G = B.G;
  B.helps = [];
  B.exitMap = () => { let b = document.getElementById('exitBtn'); for (let i = 0; i < 90 * 30 && b && b.hidden && G.mode !== 'dungeon'; i++) { B.tick(1); if (i % 30 === 0) B.dismiss(); } b = document.getElementById('exitBtn'); if (G.mode === 'dungeon') return true; if (!b || b.hidden) return false; b.click(); B.tick(2); b.click(); B.tick(2); for (let i = 0; i < 400 && (G.trans || G.mode !== 'dungeon'); i++) B.tick(1); return G.mode === 'dungeon'; };
  B.ensureHome = () => { // vuelve a la sala de la mazmorra en calma
    if (G.mode === 'dungeon' && G.calm) return true;
    if (G.mode !== 'dungeon') { if (G.dragon.dead || B.isOver()) { for (let i = 0; i < 20 && !B.isOver(); i++) B.tick(15); if (B.isOver()) B.afterDeath(); } if (G.mode !== 'dungeon') B.exitMap(); }
    B.tick(10); return G.mode === 'dungeon';
  };
  B.help = (map, why, from, to) => { B.helps.push({ map, why, from, to, add: to - from }); G.setLevel(to); };
  // intenta vencer `id`. Si muere `perHelp` veces seguidas pide ayuda: sube niveles (pequeños saltos) y lo registra.
  B.beat = (id, opt = {}) => {
    const rec = { id, tries: [], helps: [], won: false, lvStart: G.up.lv }; const maxTries = opt.maxTries || 14, perHelp = opt.perHelp || 2; let sinceHelp = 0;
    for (let k = 0; k < maxTries && !rec.won; k++) {
      if (!B.ensureHome()) { rec.err = 'no-vuelve-a-casa:' + G.mode; break; }
      if (G.ROUTE.includes(id) && !G.isOpen(id)) { rec.err = 'bloqueado'; break; }
      const tr = B.travelTo(id); if (tr !== 'ok') { rec.err = tr; break; }
      const r = B.playMap(id, opt.maxS || 900, 1); rec.tries.push(r);
      if (r.won) { rec.won = true; break; }
      if (r.stuck) { rec.stuck = r.stuckAt; if (r.stuck && !r.deaths) { rec.err = 'atascado'; break; } }
      if (r.deaths) { sinceHelp++; if (sinceHelp >= perHelp) { const from = G.up.lv, add = Math.max(3, Math.round(from * .10)); B.help(id, 'muertes seguidas (' + sinceHelp + ')', from, from + add); rec.helps.push({ from, to: from + add }); sinceHelp = 0; } }
      else if (r.secs >= (opt.maxS || 900) - 5) { rec.err = 'tiempo'; break; }
    }
    if (rec.won) { rec.exit = B.exitMap(); } rec.lvEnd = G.up.lv; rec.deaths = rec.tries.reduce((a, t) => a + (t.deaths || 0), 0); rec.tries = rec.tries.map(t => ({ deaths: t.deaths, secs: t.secs, lastDeathX: t.lastDeathX, maxXt: t.maxXt, stuckAt: t.stuckAt, snap: t.snap })); return rec;
  };
})();
