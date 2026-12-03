  // ===== Incursiones (portal of the great dungeon): the first visit tells a short story. You wake up on a bare office floor, portals open and armed warriors in dark blue come out, their leader scans you ("Anomalía detectada") and they attack. A man in a suit stops a second wave and takes you with them. Your dragon here has the life and damage of level 100 =====
  const INC_C = 24, INC_R = 244, INC_OFF = 48, INC_K = { x: 12 * 32, y: 66 * 32 }, INC_KY0 = 58, INC_KY1 = 76, INC_K3 = { x: 12 * 32, y: 95 * 32 }, INC_K3Y0 = 86, INC_K3Y1 = 106, INC_AST = { x: 12 * 32, y: 128 * 32 }, INC_ASTY0 = 116, INC_ASTY1 = 140, INC_CSY0 = 148, INC_CSY1 = 178, INC_GOL = { x: 12 * 32, y: 196 * 32 }, INC_GY0 = 182, INC_GY1 = 210, INC_FN = { x: 12 * 32, y: 228 * 32 }, INC_FY0 = 214, INC_FY1 = 242, INC_K3SOLID = [[2, 88, 2, 2], [2, 93, 2, 2], [2, 100, 2, 2], [20, 90, 2, 2], [20, 96, 2, 2], [20, 102, 2, 2], [4, 86, 3, 2], [17, 86, 3, 2], [8, 98, 2, 2], [5, 190, 2, 2], [17, 189, 2, 2], [9, 203, 3, 2], [16, 201, 2, 2], [3, 196, 2, 3], [19, 196, 2, 3], [4, 220, 2, 2], [18, 222, 2, 2], [6, 235, 2, 2], [17, 237, 3, 2]], INC_CX = 12 * 32, INC_CY = 11 * 32, INC_Z = { x: 12 * 32, y: 36 * 32 }; // (two zones of the same floor: the first scenes at the top, the anomaly further down)
  const INC_GRID = (() => { const g = []; for (let y = 0; y < INC_R; y++) { const r = []; for (let x = 0; x < INC_C; x++) r.push(x >= 2 && x < INC_C - 2 && ((y >= 2 && y < INC_OFF) || (y >= INC_KY0 && y < INC_KY1) || (y >= INC_K3Y0 && y < INC_K3Y1) || (y >= INC_CSY0 && y < INC_CSY1) || (y >= INC_GY0 && y < INC_GY1) || (y >= INC_FY0 && y < INC_FY1) || (y >= INC_ASTY0 && y < INC_ASTY1 && Math.pow((x + .5 - 12) / 9.8, 2) + Math.pow((y + .5 - 128) / 11.6, 2) < 1)) ? '.' : '#'); g.push(r); } for (const [x0, y0, w, h] of INC_K3SOLID) for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) g[y][x] = '#'; return g.map(r => r.join('')); })(); // (rows 2-47: the office floor; rows 58-75: the planet Keri; rows 86-105: the planet K377)
  let incKeriOn = false, incK3On = false, incAstOn = false, incCmoOn = false, incGolOn = false, incFinOn = false; // (the clamp of the floor depends on the place you are in)
  const incClamp = (x, y) => [Math.max(70, Math.min((INC_C - 2) * 32 - 6, x)), incFinOn ? Math.max(INC_FY0 * 32 + 10, Math.min(INC_FY1 * 32 - 6, y)) : incGolOn ? Math.max(INC_GY0 * 32 + 10, Math.min(INC_GY1 * 32 - 6, y)) : incCmoOn ? Math.max(INC_CSY0 * 32 + 10, Math.min(INC_CSY1 * 32 - 6, y)) : incAstOn ? Math.max(INC_ASTY0 * 32 + 10, Math.min(INC_ASTY1 * 32 - 6, y)) : incK3On ? Math.max(INC_K3Y0 * 32 + 10, Math.min(INC_K3Y1 * 32 - 6, y)) : incKeriOn ? Math.max(INC_KY0 * 32 + 10, Math.min(INC_KY1 * 32 - 6, y)) : Math.max(74, Math.min(INC_OFF * 32 - 6, y))];
  const INC_P1 = [], INC_P2 = [], INC_AGENT = [0, 0], INC_ALL = []; // the portals, laid out around a centre by incRings: 0-5 the first ring, 6-11 the second, 12 the man in the suit
  function incRings(cx, cy) { // the portals open in a ring around (cx, cy): the ring shrinks if you stand near the edge of the floor, so it is always around you
    const k = Math.max(.4, Math.min(1, (cx - 80) / 215, ((INC_C - 2) * 32 - 10 - cx) / 215, (cy - 120) / 255, (INC_OFF * 32 - 14 - cy) / 240));
    const R = (rx, ry, a) => [cx + Math.cos(a * Math.PI / 180) * rx * k, cy + Math.sin(a * Math.PI / 180) * ry * k];
    INC_P1.length = 0; for (const a of [-150, -90, -30, 30, 90, 150]) INC_P1.push(R(150, 175, a));
    INC_P2.length = 0; for (const a of [-160, -110, -70, -20, 20, 160]) INC_P2.push(R(190, 215, a));
    INC_AGENT[0] = cx; INC_AGENT[1] = cy + 215 * k;
    INC_ALL.length = 0; for (const q of INC_P1.concat(INC_P2, [INC_AGENT])) INC_ALL.push(q);
  }
  function incDone() { try { return localStorage.getItem(SK('incursion')) === '1'; } catch (e) { return false; } }
  function incSaveDone() { try { localStorage.setItem(SK('incursion'), '1'); } catch (e) {} }
  function incSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(), s = t + (dl || 0); o.type = type; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), s + dur); g.gain.setValueAtTime(.001, s); g.gain.linearRampToValueAtTime(vol, s + Math.min(.06, dur * .3)); g.gain.exponentialRampToValueAtTime(.001, s + dur); o.connect(g); g.connect(out); o.start(s); o.stop(s + dur + .05); };
      const noise = (dur, vol, f0, f1) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 1.5); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur); g.gain.setValueAtTime(vol, t); n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      if (kind === 'open') { tone('sawtooth', 70, 520, 1.1, .1); tone('sine', 180, 1200, 1.1, .08); noise(.9, .16, 300, 3500); }
      else if (kind === 'laser') { tone('square', 1400, 260, .12, .08); noise(.06, .1, 4200, 1200); }
      else if (kind === 'beep') { tone('square', 880, 880, .12, .08); tone('square', 1320, 1320, .12, .08, .16); tone('square', 880, 880, .12, .08, .32); }
      else if (kind === 'warn') { tone('sine', 220, 440, .5, .1); }
      else if (kind === 'stop') { noise(.35, .3, 900, 120); tone('sine', 90, 30, .4, .4); }
      else if (kind === 'glitch') { noise(.14, .16, 3000, 400); tone('square', 900, 120, .1, .06); tone('sawtooth', 200, 1400, .08, .05, .08); }
      else if (kind === 'whir') { tone('sawtooth', 300, 640, .35, .05); tone('square', 1500, 1500, .05, .04, .1); tone('square', 1800, 1800, .05, .04, .22); }
      else if (kind === 'chirp') { tone('sine', 520, 700, .12, .07); tone('sine', 640, 460, .12, .07, .16); tone('sine', 560, 760, .12, .07, .32); }
      else if (kind === 'enter') { tone('sine', 900, 120, .5, .1); noise(.4, .12, 2000, 200); }
    } catch (e) {}
  }
  // ---------- the floor: a bare office, carpet squares, and nothing else ----------
  function incPaint(m) {
    m.fillStyle = '#05070c'; m.fillRect(0, 0, INC_C * 32, INC_R * 32);
    for (let y = 2; y < INC_OFF; y++) for (let x = 2; x < INC_C - 2; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 5, y + 9), sq = ((x >> 1) + (y >> 1)) % 2;
      const b = (sq ? 104 : 96) + Math.floor(r * 8); m.fillStyle = `rgb(${b - 8},${b + 2},${b + 18})`; m.fillRect(px, py, 32, 32);
      for (let i = 0; i < 5; i++) { const q = hash(x * 7 + i, y * 13 + i * 3); m.fillStyle = q > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,20,.09)'; m.fillRect(px + q * 29, py + hash(x + i * 11, y * 5 + i) * 29, 2, 1); }
    }
    m.strokeStyle = 'rgba(14,20,40,.55)'; m.lineWidth = 1.4; for (let y = 2; y <= INC_OFF; y += 2) { m.beginPath(); m.moveTo(64, y * 32 + .5); m.lineTo((INC_C - 2) * 32, y * 32 + .5); m.stroke(); }
    for (let x = 2; x <= INC_C - 2; x += 2) { m.beginPath(); m.moveTo(x * 32 + .5, 64); m.lineTo(x * 32 + .5, (INC_OFF) * 32); m.stroke(); }
    m.strokeStyle = 'rgba(14,20,40,.18)'; m.lineWidth = 1; for (let y = 3; y < INC_OFF; y += 2) { m.beginPath(); m.moveTo(64, y * 32 + .5); m.lineTo((INC_C - 2) * 32, y * 32 + .5); m.stroke(); }
    for (let x = 3; x < INC_C - 2; x += 2) { m.beginPath(); m.moveTo(x * 32 + .5, 64); m.lineTo(x * 32 + .5, (INC_OFF) * 32); m.stroke(); }
    const edge = (x0, y0, x1, y1, gx0, gy0, gx1, gy1) => { const g = m.createLinearGradient(gx0, gy0, gx1, gy1); g.addColorStop(0, 'rgba(5,7,12,.95)'); g.addColorStop(1, 'rgba(5,7,12,0)'); m.fillStyle = g; m.fillRect(x0, y0, x1 - x0, y1 - y0); };
    edge(64, 64, (INC_C - 2) * 32, 150, 0, 64, 0, 150); edge(64, (INC_OFF) * 32 - 90, (INC_C - 2) * 32, (INC_OFF) * 32, 0, (INC_OFF) * 32, 0, (INC_OFF) * 32 - 90);
    edge(64, 64, 150, (INC_OFF) * 32, 64, 0, 150, 0); edge((INC_C - 2) * 32 - 86, 64, (INC_C - 2) * 32, (INC_OFF) * 32, (INC_C - 2) * 32, 0, (INC_C - 2) * 32 - 86, 0);
    incPaintKeri(m); incPaintK3(m); incPaintAst(m); incPaintCmo(m); incPaintGol(m); incPaintFin(m);
  }
  // ---------- the portals: a tall hexagonal gate of cold light (nothing like the round whirlpools of the dungeon) ----------
  function incPortalDraw(p, time) {
    const k = Math.max(0, Math.min(1, p.k)); if (k <= 0) return;
    const x = p.x, y = p.y, w = 25 * Math.min(1, k * 1.6) * (p.big || 1), h = 40 * Math.min(1, .25 + k * .75) * (p.big || 1), hex = (sx, sy) => { ctx.beginPath(); ctx.moveTo(0, -sy); ctx.lineTo(sx, -sy * .5); ctx.lineTo(sx, sy * .5); ctx.lineTo(0, sy); ctx.lineTo(-sx, sy * .5); ctx.lineTo(-sx, -sy * .5); ctx.closePath(); };
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(0, 4, w * 1.3, 6, 0, 0, 6.3); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const fg = ctx.createRadialGradient(0, 4, 2, 0, 4, w * 2.2); fg.addColorStop(0, 'rgba(120,230,255,.45)'); fg.addColorStop(1, 'rgba(120,230,255,0)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(0, 4, w * 2.2, 11, 0, 0, 6.3); ctx.fill(); ctx.restore();
    ctx.translate(0, -h - 2);
    ctx.fillStyle = '#0d2a3a'; hex(w + 5, h + 5); ctx.fill();
    ctx.save(); hex(w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, -h, 0, h); g.addColorStop(0, '#0a1a30'); g.addColorStop(.5, '#2a8ab8'); g.addColorStop(1, '#0a2438'); ctx.fillStyle = g; ctx.fillRect(-w, -h, w * 2, h * 2);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) { const sx = ((i * 37 + time * 26) % (w * 2)) - w; ctx.fillStyle = `rgba(160,240,255,${.18 + .12 * Math.sin(time * 5 + i)})`; ctx.fillRect(sx, -h, 2, h * 2); }
    for (let i = 0; i < 9; i++) { const yy = ((i * 29 + time * 60) % (h * 2)) - h, xx = Math.sin(i * 2.7 + time * 1.3) * w * .7; ctx.fillStyle = 'rgba(220,252,255,.8)'; ctx.fillRect(xx, h - ((yy + h) % (h * 2)) - h, 2, 2); }
    ctx.fillStyle = `rgba(210,250,255,${.55 * (1 - k) + .1})`; ctx.fillRect(-w, -h, w * 2, h * 2);
    ctx.restore();
    ctx.strokeStyle = '#7ef0ff'; ctx.lineWidth = 2.4; hex(w, h); ctx.stroke(); ctx.strokeStyle = '#13506a'; ctx.lineWidth = 1; hex(w + 5, h + 5); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(160,245,255,.8)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) { const a = time * 3 + i * 2.1, v = Math.floor(a % 6); const px = [[0, -h], [w, -h * .5], [w, h * .5], [0, h], [-w, h * .5], [-w, -h * .5]], A = px[v], B = px[(v + 1) % 6]; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo((A[0] + B[0]) / 2 + Math.sin(time * 40 + i) * 3, (A[1] + B[1]) / 2); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = '#8af4ff'; for (let i = 0; i < 3; i++) { const a = time * 1.6 + i * 2.1; ctx.save(); ctx.translate(Math.cos(a) * (w + 14), Math.sin(a) * 8 + h * .8); ctx.rotate(a * 2); ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(3, 2); ctx.lineTo(-3, 2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  // ---------- the people ----------
  const incLaserDmg = () => Math.max(1, bossDmgAt(100) * .12);
  function incSpawn(x, y, lead, tx, ty, ws, pi) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(30, Math.round(bossPool(100, lead ? 4.2 : 2.1)));
    Object.assign(h, { inc: true, lead: !!lead, mini: true, title: ' ', r: lead ? 10 : 9, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: x > city.inc.cx ? -1 : 1, ws: 'goto', after: ws || 'ready', tx, ty, wt: 0, cd: .8 + Math.random() * 1.2, strafe: Math.random() < .5 ? 1 : -1, ai: incAI, drawFn: incDraw, pi, inEm: 0, flash: 0, n: 0, sc: 0 });
    city.inc.fs.push(h); return h;
  }
  function incAI(h, dt) {
    const I = city && city.inc; if (!I) return; const d = dragon; h.t += dt; h.wt += dt; h.vx = h.vy = 0; if (h.flash > 0) h.flash -= dt;
    h.watcher = h.untouchable = !I.fight; // (only the warriors of the first fight can be hurt: the ones who accompany you cannot)
    if (h.inEm < 1) h.inEm = Math.min(1, h.inEm + dt * 1.6); /* (always fades in, even if its post is very near the portal) */
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; if (h.ws !== 'leave') h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'goto' || h.ws === 'leave') {
      const tx = h.ws === 'leave' ? INC_ALL[h.pi][0] : h.tx, ty = h.ws === 'leave' ? INC_ALL[h.pi][1] : h.ty, ex = tx - h.x, ey = ty - h.y, ed = Math.hypot(ex, ey);
      if (ed > 5) { h.vx = ex / ed * 70; h.vy = ey / ed * 70; if (h.ws === 'leave') h.face = ex < 0 ? -1 : 1; } else if (h.ws === 'goto') { h.ws = h.after; h.wt = 0; }
    } else if (h.ws === 'walk') {
      if (I.fight && !d.dead) {
        const sp = 60; if (dist > 230) { h.vx = ux * sp; h.vy = uy * sp; } else if (dist < 120) { h.vx = -ux * sp * .38; h.vy = -uy * sp * .38; } else { h.vx = -uy * sp * .3 * h.strafe; h.vy = ux * sp * .3 * h.strafe; if (Math.random() < .01) h.strafe *= -1; }
        h.cd -= dt; if (h.cd <= 0 && dist < 420) { h.ws = 'aim'; h.wt = 0; h.n = 0; incSnd('warn'); }
      }
    } else if (h.ws === 'aim') { if (h.wt > (h.lead ? .6 : .5)) { h.ws = 'shoot'; h.wt = 0; h.n = 0; h.sc = 0; } }
    else if (h.ws === 'shoot') {
      h.sc -= dt;
      if (h.sc <= 0) {
        h.sc = .15; h.n++; const a0 = Math.atan2(d.y - 4 - (h.y - 4), d.x - h.x), fan = h.lead ? [-.26, -.13, 0, .13, .26] : [(Math.random() - .5) * .1];
        for (const o of fan) { const a = a0 + o; I.bul.push({ x: h.x + h.face * 12, y: h.y - 5, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, t: 0, dmg: incLaserDmg() * (h.lead ? .8 : 1) * (h.dmgK || 1) }); } h.flash = .08; incSnd('laser');
        if (h.lead) h.n = 3;
      }
      if (h.n >= 3) { h.ws = 'walk'; h.cd = (h.lead ? 1.5 : 1.7) + Math.random() * 1.5; }
    }
    moveBody(h, dt, h.r);
  }
  function incFig(c) { // one warrior (or the leader) at c.x, c.y: dark blue armour, a visor, a laser rifle
    const f = c.f || 1, lead = !!c.lead, t = c.t || 0, mv = !!c.mv, step = mv ? Math.sin(t * 12) * 2 : 0, aim = !!c.aim, col = lead ? '#e8b440' : '#4ad8ff', bare = !!c.bare;
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1.2, 1.2); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 10, 8, 2.6, 0, 0, 6.3); ctx.fill();
    if (c.lie) { ctx.rotate(1.45 * f); ctx.translate(0, 5); } else if (!mv) ctx.translate(0, Math.sin(t * 2.4) * .5);
    if (c.alpha !== undefined) ctx.globalAlpha = c.alpha;
    if (c.hurt && Math.floor(t * 30) % 2 === 0) ctx.globalAlpha = (c.alpha === undefined ? 1 : c.alpha) * .6;
    ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#050a1e'; ctx.lineWidth = 1;
    if (lead) { ctx.fillStyle = '#7a1e22'; ctx.beginPath(); ctx.moveTo(-3, -4); ctx.lineTo(-9, 8 + step * .3); ctx.lineTo(-2, 8); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#121c44'; ctx.fillRect(-3.8 + step, 4, 3.4, 5.6); ctx.fillRect(.6 - step, 4, 3.4, 5.6); ctx.fillStyle = '#080c20'; ctx.fillRect(-4.2 + step, 8.4, 4, 2); ctx.fillRect(.4 - step, 8.4, 4, 2);
    ctx.fillStyle = '#1a2a6a'; ctx.beginPath(); ctx.roundRect(-5.6, -4.6, 11.2, 11.4, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#26409a'; ctx.beginPath(); ctx.roundRect(-3.6, -3.6, 7.2, 5.4, 2); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(-.6, -3.4, 1.4, 8); ctx.fillRect(-4.4, 3.6, 8.8, 1.2);
    ctx.fillStyle = '#0e1640'; ctx.fillRect(-5.8, 3.4, 11.6, 2); ctx.fillStyle = col; ctx.fillRect(-1.2, 3.4, 2.4, 2);
    ctx.fillStyle = lead ? '#b88a1c' : '#101a50'; ctx.beginPath(); ctx.roundRect(-8, -6, 5.4, 6, 2.4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#101a50'; ctx.beginPath(); ctx.roundRect(2.6, -6, 5.4, 6, 2.4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#101a50'; ctx.fillRect(-7.6, -1, 2.6, 5);
    if (bare) { ctx.fillStyle = c.skin || '#f0c8a2'; ctx.beginPath(); ctx.arc(0, -9.2, 4.8, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = c.hair || '#2a1a10'; ctx.beginPath(); ctx.arc(-.4, -10.4, 5, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); ctx.fillRect(-5, -10.6, 2.2, 3.6); ctx.fillStyle = '#1b1b1b'; ctx.fillRect(1.8, -9.4, 1, 1.3); }
    else {
    ctx.fillStyle = '#121c44'; ctx.beginPath(); ctx.arc(0, -9.2, 5.4, 0, 6.3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e2e78'; ctx.beginPath(); ctx.arc(-.4, -10.6, 3.6, Math.PI, 0); ctx.fill();
    ctx.fillStyle = col; ctx.save(); ctx.globalAlpha *= .95; ctx.beginPath(); ctx.roundRect(.2, -10.6, 5, 3.4, 1.6); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#9ab0ff'; ctx.fillRect(-4.4, -9, 1.2, 3.4); ctx.strokeStyle = '#6a82e0'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-4.6, -12); ctx.lineTo(-5.6, -16); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-5.6, -16.4, 1, 0, 6.3); ctx.fill();
    if (lead) { ctx.fillStyle = '#e8b440'; ctx.beginPath(); ctx.moveTo(-1.5, -14.4); ctx.lineTo(0, -19); ctx.lineTo(1.5, -14.4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#050a1e'; ctx.lineWidth = .8; ctx.stroke(); }
    }
    ctx.strokeStyle = '#1a2a6a'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(3, -2); ctx.lineTo(aim ? 9 : 6, aim ? -3 : 1); ctx.stroke();
    if (c.dev) { ctx.fillStyle = '#10203a'; ctx.strokeStyle = '#7ef0ff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(7, -11, 8, 11, 1.6); ctx.fill(); ctx.stroke(); ctx.fillStyle = Math.floor(t * 6) % 2 ? '#ff5a4a' : '#ffd04a'; ctx.fillRect(8.4, -9.4, 5.2, 4); ctx.fillStyle = '#7ef0ff'; ctx.fillRect(8.4, -4.4, 5.2, 1.2); ctx.fillRect(8.4, -2.4, 3.2, 1.2); }
    else if (!c.nogun) {
      ctx.fillStyle = '#10142c'; ctx.fillRect(aim ? 7 : 3, aim ? -4.8 : -.6, 13, 3); ctx.fillRect(aim ? 7 : 3, aim ? -2.4 : 1.6, 2.4, 3.4);
      ctx.fillStyle = col; ctx.fillRect(aim ? 17 : 13, aim ? -4.4 : -.2, 3.4, 2.2); ctx.fillStyle = '#2a3a8a'; ctx.fillRect(aim ? 10 : 6, aim ? -5.6 : -1.4, 4, 1.2);
    }
    if (c.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(22, -3.6, 0, 22, -3.6, 9); g.addColorStop(0, 'rgba(200,250,255,.95)'); g.addColorStop(1, 'rgba(60,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(22, -3.6, 9, 0, 6.3); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  function incDraw(h) {
    const dead = h.state === 'dead', I = city && city.inc, e = h.inEm === undefined ? 1 : h.inEm;
    incFig({ x: h.x, y: h.y, f: h.face || 1, lead: h.lead, t: h.t || 0, mv: Math.hypot(h.vx, h.vy) > 6, aim: h.ws === 'aim' || h.ws === 'shoot' || h.ws === 'hold', flash: h.flash, lie: dead, hurt: h.hurtFlash > 0 && !dead, dev: h.dev, alpha: dead ? Math.max(0, 1 - h.deadT / 1.8) : e < 1 ? e : (h.fadeOut !== undefined ? Math.max(0, h.fadeOut) : undefined) });
    if (!dead && h.ws !== 'goto' && h.ws !== 'leave' && I && I.fight) { const k = Math.max(0, h.hp / h.maxHp), by = h.y - (h.lead ? 28 : 23); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 11, by, 22, 4); ctx.fillStyle = h.lead ? '#ffc94a' : '#4ad8ff'; ctx.fillRect(h.x - 10, by + 1, 20 * k, 2); }
    if (!dead && h.ws === 'aim' && I && I.fight) { ctx.fillStyle = '#ff5a4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 28); ctx.save(); ctx.strokeStyle = 'rgba(255,70,70,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(h.x + h.face * 14, h.y - 5); ctx.lineTo(dragon.x, dragon.y - 4); ctx.stroke(); ctx.restore(); }
  }
  // the man in the suit: dark blue formal suit, dark glasses, hands behind his back
  function incSuitSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1];
    Object.assign(h, { suit: true, mini: true, title: ' ', r: 8, speed: 0, maxHp: 1e9, hp: 1e9, dmg: 0, face: 1, ws: 'goto', after: 'ready', tx: x, ty: y, wt: 0, pi: 12, inEm: 0, look: 0, ai: incSuitAI, drawFn: incSuitDraw, hand: 0 });
    city.inc.suit = h; return h;
  }
  function incSuitAI(h, dt) {
    const I = city && city.inc; if (!I) return; h.t += dt; h.wt += dt; h.vx = h.vy = 0; h.watcher = h.untouchable = true;
    if (h.inEm < 1) h.inEm = Math.min(1, h.inEm + dt * 1.6);
    if (h.ws === 'goto' || h.ws === 'leave') { const tx = h.ws === 'leave' ? INC_AGENT[0] : h.tx, ty = h.ws === 'leave' ? INC_AGENT[1] : h.ty, ex = tx - h.x, ey = ty - h.y, ed = Math.hypot(ex, ey); if (ed > 5) { h.vx = ex / ed * 56; h.vy = ey / ed * 56; h.face = ex < 0 ? -1 : 1; } else if (h.ws === 'goto') { h.ws = 'ready'; h.face = dragon.x < h.x ? -1 : 1; } }
    else if (h.look) h.face = h.look; else h.face = dragon.x < h.x ? -1 : 1;
    moveBody(h, dt, h.r);
  }
  function incSuitDraw(h) {
    const f = h.face || 1, t = h.t || 0, mv = Math.hypot(h.vx, h.vy) > 6, step = mv ? Math.sin(t * 11) * 2 : 0, e = h.inEm === undefined ? 1 : h.inEm;
    ctx.save(); ctx.translate(h.x, h.y); ctx.scale(1.2, 1.2); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 10, 8, 2.6, 0, 0, 6.3); ctx.fill();
    ctx.globalAlpha = h.fadeOut !== undefined ? Math.max(0, h.fadeOut) : e; ctx.scale(f, 1); ctx.lineJoin = 'round'; ctx.strokeStyle = '#04081a'; ctx.lineWidth = 1;
    ctx.fillStyle = '#101c46'; ctx.fillRect(-3.4 + step, 4, 3.2, 6); ctx.fillRect(.4 - step, 4, 3.2, 6); ctx.fillStyle = '#05060c'; ctx.fillRect(-4 + step, 9, 4, 2); ctx.fillRect(0 - step, 9, 4, 2);
    ctx.fillStyle = '#172a66'; ctx.beginPath(); ctx.roundRect(-5.6, -5, 11.2, 11.6, 2.4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8ecf4'; ctx.beginPath(); ctx.moveTo(-1.8, -5); ctx.lineTo(1.8, -5); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#2a58c8'; ctx.beginPath(); ctx.moveTo(-.8, -4.4); ctx.lineTo(.8, -4.4); ctx.lineTo(1, 2); ctx.lineTo(0, 3.4); ctx.lineTo(-1, 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#0a1438'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-2.4, -5); ctx.lineTo(-.2, 1.6); ctx.moveTo(2.4, -5); ctx.lineTo(.2, 1.6); ctx.stroke(); ctx.fillStyle = '#0a1438'; ctx.fillRect(-1.8, 2.4, 1, 1);
    ctx.strokeStyle = '#04081a'; ctx.fillStyle = '#172a66'; ctx.beginPath(); ctx.roundRect(-8.4, -4, 3.4, 9, 1.6); ctx.fill(); ctx.stroke();
    if (h.dev) { ctx.strokeStyle = '#172a66'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(4, -3); ctx.lineTo(8, -6); ctx.stroke(); ctx.fillStyle = '#10203a'; ctx.strokeStyle = '#7ef0ff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(7, -15, 8, 11, 1.6); ctx.fill(); ctx.stroke(); ctx.fillStyle = Math.floor(t * 6) % 2 ? '#ff5a4a' : '#ffd04a'; ctx.fillRect(8.4, -13.4, 5.2, 4); ctx.fillStyle = '#7ef0ff'; ctx.fillRect(8.4, -8.4, 5.2, 1.2); }
    else if (h.hand) { ctx.strokeStyle = '#172a66'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(4, -3); ctx.lineTo(8, -8); ctx.stroke(); ctx.fillStyle = '#f0c8a2'; ctx.beginPath(); ctx.arc(8.4, -8.6, 1.5, 0, 6.3); ctx.fill(); } else { ctx.fillStyle = '#172a66'; ctx.beginPath(); ctx.roundRect(5, -4, 3.4, 9, 1.6); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = '#f0c8a2'; ctx.beginPath(); ctx.arc(0, -9.4, 4.6, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#04081a'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#10121e'; ctx.beginPath(); ctx.arc(-.4, -10.6, 4.9, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); ctx.fillRect(-4.8, -11, 2, 3.4);
    ctx.fillStyle = '#04040a'; ctx.beginPath(); ctx.roundRect(-1.2, -10.4, 3.6, 2.4, .8); ctx.fill(); ctx.beginPath(); ctx.roundRect(2.6, -10.4, 3.2, 2.4, .8); ctx.fill(); ctx.fillRect(2, -9.6, 1, .8); ctx.fillStyle = 'rgba(160,190,255,.5)'; ctx.fillRect(-.6, -10.1, 1.2, .7);
    ctx.fillStyle = '#9a5a40'; ctx.fillRect(2.4, -6.4, 2, .7);
    ctx.restore();
  }
  // ---------- words: little speech balloons that type themselves ----------
  function incLine(who, txt, big) { const I = city.inc; I.bub = { who, txt, t: 0, big: !!big }; return 1.3 + txt.length * .05; }
  function incWrap(txt, maxW) { const w = txt.split(' '), L = []; let cur = ''; for (const s of w) { const t = cur ? cur + ' ' + s : s; if (ctx.measureText(t).width > maxW && cur) { L.push(cur); cur = s; } else cur = t; } if (cur) L.push(cur); return L; }
  function incBubble(B) {
    const w = B.who; if (!w) return; const px = w.x, py = w.y - (w === dragon ? 40 : w.lead ? 30 : w.suit ? 26 : 34), n = Math.min(B.txt.length, Math.floor(B.t * 38)), shown = B.txt.slice(0, n);
    ctx.save(); ctx.font = (B.big ? 'bold 16px ' : 'bold 13px ') + 'Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const L = incWrap(B.txt, 200), lh = B.big ? 20 : 16, bw = Math.min(216, Math.max(...L.map(s => ctx.measureText(s).width)) + 18), bh = L.length * lh + 10, x = Math.max(8, Math.min(COLS * 32 - bw - 8, px - bw / 2)), y = py - bh;
    ctx.fillStyle = 'rgba(8,16,40,.92)'; ctx.strokeStyle = w.suit ? '#cfd8ff' : '#7ef0ff'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px - 4, y + bh - .5); ctx.lineTo(px, y + bh + 8); ctx.lineTo(px + 4, y + bh - .5); ctx.fillStyle = 'rgba(8,16,40,.92)'; ctx.fill();
    ctx.fillStyle = '#eaf6ff'; const vis = B.txt.length ? shown.length / B.txt.length : 1; let used = 0; for (let i = 0; i < L.length; i++) { const seg = L[i], take = Math.max(0, Math.min(seg.length, shown.length - used)); ctx.fillText(seg.slice(0, take), x + 9, y + 5 + lh * (i + .5)); used += seg.length + 1; }
    if (shown.length >= B.txt.length && Math.floor(B.t * 3) % 2) { ctx.fillStyle = '#7ef0ff'; ctx.fillText('▸', x + bw - 16, y + bh - 8); } /* (tap to go on) */
    ctx.restore();
  }
  // ---------- the anomaly: a failure of existence. It makes no sense and keeps glitching: it teleports, and its (physical) attacks jump from far away to right in front of you ----------
  function incAnomSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(60, Math.round(bossPool(100, 36)));
    Object.assign(h, { anom: true, mini: true, title: ' ', r: 18, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, ws: 'idle', wt: 0, cd: 1.4, hop: 1.5, vis: 1, gl: 0, A: null, last: '', ai: incAnomAI, drawFn: incAnomDraw, onKill: incAnomKill, dyT: 0, drop: 0, swing: 0, reach: 0, stun: 0 });
    city.inc.an = h; return h;
  }
  let incDmgK = 1; // (the bosses after the first two hit a bit harder: 25% more; the 25_heroes loop sets it while their code runs)
  const incAnomDmg = mul => Math.max(1, bossDmgAt(100) * mul * incDmgK);
  function incAnomHit(mul, x, y) { const d = dragon; if (d.dead || d.fly || d.inv > 0) return false; hurtDragon({ x, y, dmg: incAnomDmg(mul) }); return true; }
  function incGlitch(x, y) { const I = city.inc; for (let i = 0; i < 5; i++) I.gl.push({ x: x + (Math.random() - .5) * 30, y: y + (Math.random() - .5) * 30, w: 3 + Math.random() * 9, h: 2 + Math.random() * 5, t: 0, c: Math.random() < .5 ? '#ff30e0' : '#30f0ff' }); }
  function incAnomTp(h, x, y) { const q = incClamp(x, y); if (solidAt(q[0], q[1])) return false; incGlitch(h.x, h.y); h.x = q[0]; h.y = q[1]; h.gl = .3; incGlitch(h.x, h.y); incSnd('glitch'); return true; }
  function incAnomNear(h, side) { const d = dragon, s = side || (Math.random() < .5 ? -1 : 1); if (!incAnomTp(h, d.x + s * 40, d.y + (Math.random() - .5) * 10)) incAnomTp(h, d.x - s * 40, d.y); h.face = d.x < h.x ? -1 : 1; }
  function incAnomPick(h) {
    const o = ['lunge', 'longarm', 'slam', 'blink'].filter(k => k !== h.last), k = o[Math.floor(Math.random() * o.length)]; h.last = k; h.A = { k, s: 0, t: 0, n: 0 }; const A = h.A, d = dragon;
    if (k === 'longarm') { A.a = Math.atan2(d.y - h.y, d.x - h.x); }
    if (k === 'slam') { A.mark = { x: d.x, y: d.y }; h.vis = .12; incGlitch(h.x, h.y); incSnd('glitch'); }
    incSnd('warn');
  }
  function incAnomAI(h, dt) {
    const I = city && city.inc; if (!I) return; const d = dragon; h.t += dt; h.vx = h.vy = 0; if (h.gl > 0) h.gl -= dt; if (h.swing > 0) h.swing -= dt;
    if (h.dying) { h.hp = 1; h.dyT += dt; return; } // (it stays down, glitching, until a soldier captures it)
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; if (!h.A) h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'idle') return;
    if (h.stun > 0) { h.stun -= dt; return; }
    const A = h.A, fast = h.hp < h.maxHp * .5 ? .75 : 1;
    if (!A) {
      if (dist > 100) { h.vx = dx / dist * 44; h.vy = dy / dist * 44; } else { h.vx = -dy / dist * 18; h.vy = dx / dist * 18; }
      h.hop -= dt; if (h.hop <= 0) { h.hop = 1.3 + Math.random() * 1.5; const a = Math.random() * 6.3, r = 90 + Math.random() * 60; incAnomTp(h, d.x + Math.cos(a) * r, d.y + Math.sin(a) * r * .8); }
      h.cd -= dt; if (h.cd <= 0 && !d.dead) incAnomPick(h);
      moveBody(h, dt, h.r); return;
    }
    A.t += dt; const t = A.t, done = () => { h.A = null; h.cd = (1 + Math.random() * .9) * fast; h.vis = 1; h.reach = 0; };
    if (A.k === 'lunge') { // it stands far away flickering... and is suddenly next to you
      if (A.s === 0 && t >= .65 * fast) { A.s = 1; A.t = 0; incAnomNear(h); }
      else if (A.s === 1 && t >= .32) { A.s = 2; A.t = 0; h.swing = .2; incSnd('stop'); const dd = Math.hypot(d.x - h.x, d.y - h.y); if (dd < 58) incAnomHit(1.2, h.x, h.y); }
      else if (A.s === 2 && t >= .5) done();
    } else if (A.k === 'longarm') { // from far away an arm stretches out like a bug in the geometry... then it is in front of you hitting
      if (A.s === 0) { if (t < .4) A.a = Math.atan2(d.y - h.y, d.x - h.x); h.face = Math.cos(A.a) < 0 ? -1 : 1; if (t >= .75 * fast) { A.s = 1; A.t = 0; h.reach = 1; incSnd('stop'); const L = 250, ex = Math.cos(A.a), ey = Math.sin(A.a), px = d.x - h.x, py = d.y - h.y, pr = px * ex + py * ey, pd = Math.abs(px * -ey + py * ex); if (pr > 0 && pr < L && pd < 20) incAnomHit(1, d.x, d.y); } }
      else if (A.s === 1 && t >= .35) { A.s = 2; A.t = 0; h.reach = 0; }
      else if (A.s === 2 && t >= .2) { A.s = 3; A.t = 0; incAnomNear(h); }
      else if (A.s === 3 && t >= .28) { A.s = 4; A.t = 0; h.swing = .2; if (Math.hypot(d.x - h.x, d.y - h.y) < 58) incAnomHit(.9, h.x, h.y); }
      else if (A.s === 4 && t >= .5) done();
    } else if (A.k === 'slam') { // it vanishes and drops from nowhere onto the marked spot
      if (A.s === 0 && t >= .85 * fast) { A.s = 1; A.t = 0; h.x = A.mark.x; h.y = A.mark.y; h.vis = 1; h.drop = 110; h.gl = .3; shake = Math.max(shake, .5); incSnd('stop'); if (Math.hypot(d.x - A.mark.x, d.y - A.mark.y) < 54) incAnomHit(1.4, A.mark.x, A.mark.y); }
      else if (A.s === 1) { h.drop = Math.max(0, h.drop - dt * 900); if (t >= .8) { h.stun = .0; done(); } }
    } else if (A.k === 'blink') { // three blinks, three quick physical cuts
      if (A.s === 0) { const a = Math.random() * 6.3; incAnomTp(h, d.x + Math.cos(a) * 74, d.y + Math.sin(a) * 60); h.face = d.x < h.x ? -1 : 1; A.s = 1; A.t = 0; }
      else if (A.s === 1 && t >= .32 * fast) { A.s = 2; A.t = 0; h.swing = .16; incSnd('stop'); if (Math.hypot(d.x - h.x, d.y - h.y) < 60) incAnomHit(.8, h.x, h.y); }
      else if (A.s === 2 && t >= .22) { A.n++; if (A.n >= 3) done(); else { A.s = 0; A.t = 0; } }
    }
  }
  function incAnomKill(h) {
    const I = city.inc; if (h.dying) return true; h.dying = true; h.dyT = 0; h.hp = 1; h.A = null; h.vis = 1; I.fight3 = false; incSnd('glitch'); shake = Math.max(shake, .8); incStartWin(); return true;
  }
  function incAnomDraw(h) {
    const I = city && city.inc, d = dragon, t = h.t || 0, gs = Math.floor(t * 5 + (h.gl > 0 ? 7 : 0)), fs = Math.floor(t * 17), R = i => hash(gs * 7 + i, i * 13 + 3), F = i => hash(fs * 5 + i, i * 3 + 1), dy = h.dying ? h.dyT : 0;
    const vis = h.vis === undefined ? 1 : h.vis; let al = vis * (R(50) > .93 || F(51) > .965 ? .3 : 1); if (dy) al *= F(9) > .3 ? .85 : .35;
    ctx.save(); ctx.translate(h.x, h.y - (h.drop || 0)); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 12 + (h.drop || 0), 20, 5.6, 0, 0, 6.3); ctx.fill();
    const sc = 2.9 * (h.shrink || 1) * (h.capK === undefined ? 1 : h.capK); if (sc <= .03) { ctx.restore(); return; } if (h.capK !== undefined) ctx.rotate(h.capA || 0); ctx.scale(sc * (h.face || 1) * (dy ? 1.1 : 1), sc * (dy ? .6 : 1)); ctx.globalAlpha = al;
    const body = (ox, oy, mode) => {
      ctx.save(); ctx.translate(ox, oy);
      const verts = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, rr = 8 + R(i) * 5; verts.push([Math.cos(a) * rr * .85, Math.sin(a) * rr * 1.15 - 2]); }
      ctx.strokeStyle = mode ? 'rgba(0,0,0,0)' : '#1a0a24'; ctx.lineWidth = 1.2; ctx.lineJoin = 'miter';
      const legs = 1 + Math.floor(R(20) * 4); ctx.fillStyle = mode || '#4a1a66'; ctx.strokeStyle = mode ? mode : '#12041c'; ctx.lineWidth = 2.2 + R(21) * 2; ctx.lineCap = 'butt';
      for (let i = 0; i < legs; i++) { const lx = (R(22 + i) - .5) * 20; ctx.beginPath(); ctx.moveTo(lx * .3, 6); ctx.lineTo(lx, 12 + R(26 + i) * 4); ctx.stroke(); ctx.fillRect(lx - 2, 12 + R(26 + i) * 4, 4 + R(30 + i) * 4, 2); }
      ctx.beginPath(); verts.forEach((v, i) => i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])); ctx.closePath(); ctx.fillStyle = mode || '#7a2a9a'; ctx.fill(); if (!mode) ctx.stroke();
      if (!mode) { ctx.save(); ctx.clip(); for (let y = -16; y < 16; y += 4) for (let x = -16; x < 16; x += 4) { ctx.fillStyle = ((x + y) / 4) % 2 ? '#d020d0' : '#090909'; if (R(40 + ((x + 16) >> 2) + ((y + 16) >> 2) * 8) > .45) ctx.fillRect(x, y, 4, 4); } ctx.fillStyle = '#e8fff0'; ctx.fillRect(-9 + R(60) * 12, -8 + R(61) * 10, 3 + R(62) * 6, 2 + R(63) * 6); ctx.fillStyle = '#20e8d0'; ctx.fillRect(-9 + R(64) * 12, -8 + R(65) * 10, 2 + R(66) * 7, 2 + R(67) * 5); ctx.restore(); }
      const arms = 2 + Math.floor(R(70) * 3); ctx.lineCap = 'round'; ctx.strokeStyle = mode || '#1a0a24'; ctx.fillStyle = mode || '#b050d0';
      for (let i = 0; i < arms; i++) { const a = R(71 + i) * 6.283, L = 10 + R(75 + i) * 14, sx = Math.cos(a) * 6, sy = Math.sin(a) * 7 - 2, ex = sx + Math.cos(a + (R(79 + i) - .5)) * L, ey = sy + Math.sin(a + (R(79 + i) - .5)) * L; ctx.lineWidth = 2 + R(83 + i) * 2.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); const k = Math.floor(R(87 + i) * 3); ctx.beginPath(); if (k === 0) ctx.arc(ex, ey, 2.6, 0, 6.3); else if (k === 1) ctx.rect(ex - 2.4, ey - 2.4, 5, 5); else { ctx.moveTo(ex, ey - 3); ctx.lineTo(ex + 3, ey + 2.4); ctx.lineTo(ex - 3, ey + 2.4); ctx.closePath(); } ctx.fill(); }
      if (h.swing > 0) { ctx.strokeStyle = mode || '#f4d8ff'; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(8, -2, 17, -1.1, 1.1); ctx.stroke(); }
      if (!mode) { ctx.fillStyle = '#9a3ac0'; ctx.beginPath(); ctx.arc((R(90) - .5) * 24, -19 - R(91) * 6, 4.6 + R(92) * 3, 0, 6.3); ctx.fill(); ctx.strokeStyle = '#0a0410'; ctx.lineWidth = 1.2; ctx.stroke(); const eyes = 1 + Math.floor(R(93) * 5), ang = Math.atan2(d.y - h.y, d.x - h.x); for (let i = 0; i < eyes; i++) { const ex = (R(94 + i) - .5) * 30, ey = (R(100 + i) - .5) * 38 - 4, er = 2 + R(106 + i) * 2.4; ctx.fillStyle = '#f8f8ff'; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#05000a'; ctx.beginPath(); ctx.arc(ex + Math.cos(ang) * er * .4 * (h.face || 1), ey + Math.sin(ang) * er * .4, er * .5, 0, 6.3); ctx.fill(); }
        if (R(112) > .45) { const sx = 10 + R(113) * 8, sy = -14 + R(114) * 22; ctx.fillStyle = '#e8e0c0'; ctx.fillRect(sx, sy, 7, 7); ctx.strokeStyle = '#6a5a30'; ctx.lineWidth = 1; ctx.strokeRect(sx, sy, 7, 7); ctx.beginPath(); ctx.moveTo(sx + 3.5, sy + 3.5); ctx.lineTo(sx + 3.5, sy + 1); ctx.moveTo(sx + 3.5, sy + 3.5); ctx.lineTo(sx + 6, sy + 3.5); ctx.stroke(); } }
      ctx.restore();
    };
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; body(-2.4 - F(3) * 2, 0, 'rgba(255,40,90,.55)'); body(2.4 + F(4) * 2, 0, 'rgba(40,230,255,.55)'); ctx.restore();
    body(0, 0, null);
    if (F(7) > .82 || dy) { const y0 = -20 + F(8) * 30, hh = 3 + F(11) * 8; ctx.save(); ctx.beginPath(); ctx.rect(-30, y0, 60, hh); ctx.clip(); ctx.translate((F(12) - .5) * 16, 0); body(0, 0, null); ctx.restore(); }
    if (h.reach) { const A = h.A, ang = A ? A.a : 0; ctx.restore(); ctx.save(); ctx.translate(h.x, h.y - 4); ctx.rotate(ang); ctx.globalAlpha = al; for (let i = 0; i < 9; i++) { const x0 = i * 28, jy = (hash(fs + i, i) - .5) * 5; ctx.fillStyle = i % 2 ? '#d020d0' : '#2a1038'; ctx.fillRect(x0, -5 + jy, 30, 10); } ctx.fillStyle = '#5a2a6a'; ctx.fillRect(250, -9, 14, 18); ctx.strokeStyle = '#0a0410'; ctx.lineWidth = 1.4; ctx.strokeRect(250, -9, 14, 18); }
    ctx.restore();
    if (I && I.fight3 && !h.dying) {
      const k = Math.max(0, h.hp / h.maxHp), A = h.A; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 24, h.y - 66, 48, 5); ctx.fillStyle = Math.floor(t * 10) % 7 === 0 ? '#30f0ff' : '#d020d0'; ctx.fillRect(h.x - 23, h.y - 65, 46 * k, 3); ctx.restore();
      if (A) { ctx.save(); ctx.fillStyle = 'rgba(255,60,60,.28)'; ctx.strokeStyle = 'rgba(255,90,90,.8)'; ctx.lineWidth = 1.4;
        if (A.k === 'longarm' && A.s === 0) { ctx.translate(h.x, h.y - 4); ctx.rotate(A.a); ctx.fillRect(0, -18, 250, 36); ctx.strokeRect(0, -18, 250, 36); }
        else if (A.k === 'slam' && A.s === 0) { ctx.beginPath(); ctx.ellipse(A.mark.x, A.mark.y + 8, 54 * Math.min(1, A.t / .5), 24 * Math.min(1, A.t / .5), 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
        else if ((A.k === 'lunge' && A.s === 0) || (A.k === 'blink' && A.s === 1)) { ctx.fillStyle = '#ff5a4a'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 70); }
        ctx.restore(); }
    }
  }
  // ---------- the prison list (shared with the operations centre): every captured anomaly stays there ----------
  function incPris() { try { const a = JSON.parse(localStorage.getItem(SK('incprison')) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function incPrisAdd(id) { const a = incPris(); if (!a.includes(id)) { a.push(id); try { localStorage.setItem(SK('incprison'), JSON.stringify(a)); } catch (e) {} } }
  // ---------- planet Keri: a strange world of dark violet rock, glowing glyphs and the skyline of a dead futuristic city ----------
  function incGlyph(m, cx, cy, sz, seed, col, lw) { // a made-up futuristic sign: a few strokes inside a box
    m.strokeStyle = col; m.lineWidth = lw || 1.6; m.lineCap = 'round'; m.beginPath();
    for (let i = 0; i < 3 + Math.floor(hash(seed, 1) * 3); i++) { const a = hash(seed, i * 3 + 2), b = hash(seed, i * 3 + 3), c = hash(seed, i * 3 + 4), d = hash(seed, i * 3 + 5); m.moveTo(cx + (a - .5) * sz, cy + (b - .5) * sz); if (c > .6) m.lineTo(cx + (c - .5) * sz, cy + (b - .5) * sz); else m.lineTo(cx + (c - .5) * sz, cy + (d - .5) * sz); if (d > .75) m.lineTo(cx + (a - .5) * sz, cy + (d - .5) * sz); }
    m.stroke(); if (hash(seed, 40) > .5) { m.beginPath(); m.arc(cx + (hash(seed, 41) - .5) * sz * .6, cy + (hash(seed, 42) - .5) * sz * .6, sz * .09 + 1, 0, 6.3); m.stroke(); }
  }
  function incPaintKeri(m) {
    const y0 = 52 * 32, W0 = INC_C * 32;
    const sky = m.createLinearGradient(0, y0, 0, y0 + 6 * 32); sky.addColorStop(0, '#10062a'); sky.addColorStop(.6, '#3a1058'); sky.addColorStop(1, '#0c5a6a'); m.fillStyle = sky; m.fillRect(0, y0, W0, 6 * 32);
    for (let i = 0; i < 40; i++) { m.fillStyle = `rgba(255,255,255,${.2 + hash(i, 3) * .5})`; m.fillRect(hash(i, 1) * W0, y0 + hash(i, 2) * 90, 1.6, 1.6); }
    m.fillStyle = 'rgba(200,120,255,.25)'; m.beginPath(); m.arc(W0 * .78, y0 + 50, 34, 0, 6.3); m.fill(); m.fillStyle = 'rgba(120,230,255,.35)'; m.beginPath(); m.arc(W0 * .78 - 10, y0 + 46, 22, 0, 6.3); m.fill(); // two moons
    for (let i = 0; i < 9; i++) { const tx = 40 + i * 82 + hash(i, 7) * 24, tw = 34 + hash(i, 8) * 34, th = 50 + hash(i, 9) * 80, ty = y0 + 6 * 32 - th;
      m.fillStyle = `rgb(${14 + hash(i, 4) * 12},${8 + hash(i, 5) * 10},${34 + hash(i, 6) * 20})`; m.fillRect(tx, ty, tw, th); m.strokeStyle = 'rgba(120,230,255,.5)'; m.lineWidth = 1.4; m.strokeRect(tx + .5, ty + .5, tw, th);
      for (let wy = ty + 8; wy < ty + th - 6; wy += 9) for (let wx = tx + 5; wx < tx + tw - 5; wx += 8) if (hash(wx, wy) > .55) { m.fillStyle = hash(wx + 1, wy) > .5 ? 'rgba(120,240,255,.8)' : 'rgba(255,110,230,.75)'; m.fillRect(wx, wy, 3.4, 4.4); }
      if (hash(i, 11) > .5) { m.strokeStyle = 'rgba(255,110,230,.8)'; m.lineWidth = 1.6; m.beginPath(); m.moveTo(tx + tw / 2, ty); m.lineTo(tx + tw / 2, ty - 18); m.stroke(); m.fillStyle = '#ff5ae0'; m.beginPath(); m.arc(tx + tw / 2, ty - 19, 2.4, 0, 6.3); m.fill(); } }
    for (let i = 0; i < 4; i++) { const sx = 70 + i * 170, sy = y0 + 18 + hash(i, 21) * 40, sw = 74, sh = 34; m.fillStyle = 'rgba(6,2,22,.9)'; m.strokeStyle = i % 2 ? '#ff5ae0' : '#5aeaff'; m.lineWidth = 2; m.beginPath(); m.roundRect(sx, sy, sw, sh, 4); m.fill(); m.stroke(); for (let g = 0; g < 3; g++) incGlyph(m, sx + 16 + g * 21, sy + sh / 2, 16, i * 10 + g + 1, i % 2 ? '#ff9af0' : '#9af4ff', 1.8); } // neon signs with futuristic signs on them
    m.fillStyle = '#0a0418'; m.fillRect(0, y0 + 6 * 32, W0, 2); 
    for (let y = INC_KY0; y < INC_KY1; y++) for (let x = 2; x < INC_C - 2; x++) {
      const px = x * 32, py = y * 32, r = hash(x + 41, y + 77), b = 24 + r * 14; m.fillStyle = `rgb(${b + 6},${b - 2},${b + 30})`; m.fillRect(px, py, 32, 32);
      if (r > .8) { m.fillStyle = 'rgba(0,0,0,.18)'; m.fillRect(px + r * 12, py + 8 + r * 10, 10, 5); }
      if (r < .1) { m.strokeStyle = 'rgba(90,240,255,.45)'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(px + 4, py + 6); m.lineTo(px + 16, py + 14 + r * 40); m.lineTo(px + 28, py + 10); m.stroke(); }
    }
    for (let y = INC_KY0; y < INC_KY1; y += 2) { m.strokeStyle = 'rgba(160,90,255,.12)'; m.lineWidth = 1; m.beginPath(); m.moveTo(64, y * 32 + .5); m.lineTo((INC_C - 2) * 32, y * 32 + .5); m.stroke(); }
    for (const [gx, gy, gr, gs] of [[6, 64, 44, 1], [17, 71, 40, 2], [14, 61, 36, 3], [6, 73, 30, 4]]) { m.strokeStyle = 'rgba(90,240,255,.55)'; m.lineWidth = 2; m.beginPath(); m.arc(gx * 32, gy * 32, gr, 0, 6.3); m.stroke(); m.strokeStyle = 'rgba(255,100,230,.4)'; m.beginPath(); m.arc(gx * 32, gy * 32, gr * .7, 0, 6.3); m.stroke(); for (let g = 0; g < 6; g++) { const a = g / 6 * 6.283; incGlyph(m, gx * 32 + Math.cos(a) * gr * .85, gy * 32 + Math.sin(a) * gr * .85, 9, gs * 20 + g, 'rgba(160,250,255,.8)', 1.4); } }
    for (let i = 0; i < 16; i++) { const cx = 70 + hash(i, 31) * (W0 - 140), cy = INC_KY0 * 32 + 16 + hash(i, 32) * (INC_KY1 - INC_KY0 - 1) * 32, col = i % 2 ? '#ff5ae0' : '#5aeaff'; if (Math.hypot(cx - INC_K.x, cy - INC_K.y) < 140) continue; m.fillStyle = col; m.globalAlpha = .75; for (let k = 0; k < 3; k++) { m.beginPath(); m.moveTo(cx + k * 6 - 6, cy + 4); m.lineTo(cx + k * 6 - 3, cy - 10 - hash(i, 33 + k) * 10); m.lineTo(cx + k * 6, cy + 4); m.fill(); } m.globalAlpha = 1; }
    const eg = (x0, y0, x1, y1, a0, b0, a1, b1) => { const g = m.createLinearGradient(a0, b0, a1, b1); g.addColorStop(0, 'rgba(4,2,12,.85)'); g.addColorStop(1, 'rgba(4,2,12,0)'); m.fillStyle = g; m.fillRect(x0, y0, x1 - x0, y1 - y0); };
    eg(64, INC_KY1 * 32 - 80, W0 - 64, INC_KY1 * 32, 0, INC_KY1 * 32, 0, INC_KY1 * 32 - 80); eg(64, INC_KY0 * 32, 140, INC_KY1 * 32, 64, 0, 140, 0); eg(W0 - 140, INC_KY0 * 32, W0 - 64, INC_KY1 * 32, W0 - 64, 0, W0 - 140, 0);
  }
  // ---------- capturing a defeated anomaly: a soldier opens a little portal under it with his device and it is pulled in ----------
  function incCapSoldier(pref, an) { // whoever captures: a soldier that is still there, or one who arrives through a portal
    const I = city.inc; if (pref && heroes.includes(pref) && pref.state !== 'dead') return pref;
    const o = I.fs.filter(h => h.state !== 'dead' && heroes.includes(h)).sort((a, b) => Math.hypot(a.x - an.x, a.y - an.y) - Math.hypot(b.x - an.x, b.y - an.y))[0]; if (o) return o;
    const q = incClamp(an.x + 90, an.y + 20); incPort([q[0] + 30, q[1]], 0); incSnd('open'); const h = incSpawn(q[0] + 30, q[1], false, q[0], q[1], 'ready', 12); h.inEm = 0; I.esc = h; return h;
  }
  function incCapStart(an, sol, id, cb) {
    sol = incCapSoldier(sol, an);
    const I = city.inc; I.cap = { s: 0, t: 0, an, sol, id, cb, port: null }; an.capK = 1; const sx = an.x + (sol.x < an.x ? -1 : 1) * 46; const q = incClamp(sx, an.y + 8); for (let n = 0; n < 5 && (solidAt(q[0], q[1] + 10) || solidAt(q[0], q[1] - 6)); n++) q[1] -= 8; sol.ws = 'goto'; sol.after = 'ready'; sol.tx = q[0]; sol.ty = q[1]; /* (clamped: next to a wall he could never get there) */
  }
  function incCapUpdate(dt) {
    const I = city.inc, C = I.cap; if (!C) return; C.t += dt; const an = C.an, sol = C.sol;
    if (!heroes.includes(sol)) { I.cap = null; return; }
    if (C.s === 0) { if (sol.ws === 'ready' && C.t > .6) { C.s = 1; C.t = 0; sol.dev = true; sol.face = an.x < sol.x ? -1 : 1; incSnd('beep'); } }
    else if (C.s === 1 && C.t >= .9) { C.s = 2; C.t = 0; C.port = incPort([an.x, an.y + 14], 0); incSnd('open'); }
    else if (C.s === 2) { an.capK = Math.max(0, 1 - Math.max(0, C.t - .5) / 1.2); an.capA = (an.capA || 0) + dt * 9; if (C.t >= 1.9) { C.s = 3; C.t = 0; C.port.goal = 0; sol.dev = false; if (an === dragon) { dragon.hidden = true; dragon.capK = undefined; } else { const i = heroes.indexOf(an); if (i >= 0) heroes.splice(i, 1); I.an = null; } if (C.id) incPrisAdd(C.id); incSnd('enter'); say('🔒 Anomalía capturada: enviada a la prisión', '#9ae8ff', true); const cb = C.cb; I.cap = null; if (cb) cb(); } }
  }
  // ---------- the second anomaly: a black mass with tentacles that crawls and grabs everything in its way ----------
  function incKeriSpawn(x, y) {
    spawnHero('knight', x, y); const h = heroes[heroes.length - 1], HP = Math.max(60, Math.round(bossPool(100, 40)));
    Object.assign(h, { dmgK: 1.25, keri: true, mini: true, title: ' ', r: 20, speed: 0, maxHp: HP, hp: HP, dmg: 0, face: 1, ws: 'idle', cd: 1.3, A: null, last: '', ai: incKeriAI, drawFn: incKeriDraw, onKill: incKeriKill, dyT: 0, grab: 0, trT: 0, spin: 0, slams: [], reachA: 0, reachL: 0 });
    city.inc.an = h; return h;
  }
  function incKeriAI(h, dt) {
    const I = city && city.inc; if (!I) return; const d = dragon; h.t += dt; h.vx = h.vy = 0;
    if (h.dying) { h.hp = 1; h.dyT += dt; return; }
    const dx = d.x - h.x, dy = d.y - h.y, dist = Math.hypot(dx, dy) || 1; h.face = dx < 0 ? -1 : 1;
    if (h.ws === 'idle') return;
    const fast = h.hp < h.maxHp * .5 ? .78 : 1, A = h.A, hit = m => { if (d.dead || d.fly || d.inv > 0) return false; hurtDragon({ x: h.x, y: h.y, dmg: incAnomDmg(m) }); return true; };
    if (h.grab > 0) { // a tentacle has you: it drags you into the mass
      h.grab -= dt; if (d.fly) h.grab = 0; const ex = h.x - d.x, ey = h.y - d.y, ed = Math.hypot(ex, ey) || 1; if (ed > 40) { d.x += ex / ed * 80 * dt; d.y += ey / ed * 80 * dt; } d.slowT = Math.max(d.slowT || 0, .3);
      h.reachA = Math.atan2(d.y - h.y, d.x - h.x); h.reachL = Math.max(0, ed - 10);
      if (h.grab <= 0 || ed <= 44) { h.grab = 0; h.reachL = 0; hit(1.1); shake = Math.max(shake, .45); incSnd('stop'); h.A = null; h.cd = (1 + Math.random() * .8) * fast; }
      return;
    }
    if (!A) {
      const sp = h.hp < h.maxHp * .5 ? 52 : 40; if (dist > 70) { h.vx = dx / dist * sp; h.vy = dy / dist * sp; moveBody(h, dt, 12); h.trT -= dt; if (h.trT <= 0) { h.trT = .3; I.trail.push({ x: h.x, y: h.y + 8, t: 0 }); if (I.trail.length > 36) I.trail.shift(); } }
      h.cd -= dt; if (h.cd <= 0 && !d.dead) { const o = ['grab', 'slam', 'sweep'].filter(k => k !== h.last), k = o[Math.floor(Math.random() * o.length)]; h.last = k; h.A = { k, s: 0, t: 0, n: 0, a: Math.atan2(dy, dx) }; incSnd('warn'); }
      return;
    }
    A.t += dt; const t = A.t, done = () => { h.A = null; h.cd = (1 + Math.random() * .9) * fast; h.slams = []; h.spin = 0; h.reachL = 0; };
    if (A.k === 'grab') {
      if (A.s === 0) { if (t < .45) A.a = Math.atan2(dy, dx); h.reachA = A.a; if (t >= .8 * fast) { A.s = 1; A.t = 0; h.reachL = 250; incSnd('stop'); const ex = Math.cos(A.a), ey = Math.sin(A.a), pr = (d.x - h.x) * ex + (d.y - h.y) * ey, pd = Math.abs((d.x - h.x) * -ey + (d.y - h.y) * ex); if (pr > 0 && pr < 260 && pd < 22 && !d.dead && !d.fly && d.inv <= 0) { h.grab = 1.4; A.s = 2; } } }
      else if (A.s === 1 && t >= .35) done();
    } else if (A.k === 'slam') { // three tentacles slam the places where you were standing
      if (A.s === 0) { h.slams = h.slams.filter(s => s.t < 1); A.m = { x: d.x, y: d.y, t: 0 }; h.slams.push(A.m); A.s = 1; A.t = 0; }
      else if (A.s === 1 && t >= .6 * fast) { const m = A.m; m.t = 1; incSnd('stop'); shake = Math.max(shake, .3); if (!d.dead && !d.fly && d.inv <= 0 && Math.hypot(d.x - m.x, d.y - m.y) < 46) hurtDragon({ x: m.x, y: m.y, dmg: incAnomDmg(1) }); A.n++; if (A.n >= 3) A.s = 2; else A.s = 0; A.t = 0; }
      else if (A.s === 2 && t >= .4) done();
    } else if (A.k === 'sweep') { // the tentacles whirl all around the body
      if (A.s === 0 && t >= .85 * fast) { A.s = 1; A.t = 0; h.spin = 1; incSnd('stop'); shake = Math.max(shake, .35); if (!d.dead && !d.fly && d.inv <= 0 && dist < 112) hit(1.3); }
      else if (A.s === 1) { h.spin = 1 - t / .6; if (t >= .6) done(); }
    }
  }
  function incKeriKill(h) { const I = city.inc; if (h.dying) return true; h.dying = true; h.dyT = 0; h.hp = 1; h.A = null; h.grab = 0; h.reachL = 0; h.slams = []; I.fight3 = false; incSnd('glitch'); shake = Math.max(shake, .8); incStartKeriWin(); return true; }
  function incKeriBody(x, y, t, o) { // the black mass: a wobbling dark blob with nine tentacles; o: { sc, dying, capK, aim (angle toward you), A, spin, reachA, reachL, face }
    const sc = (o.sc || 1) * (o.capK === undefined ? 1 : o.capK), dy = o.dying ? 1 : 0; if (sc <= .02) return;
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 12 * sc, 30 * sc, 8 * sc, 0, 0, 6.3); ctx.fill();
    ctx.scale(sc * (dy ? 1.15 : 1), sc * (dy ? .6 : 1)); if (o.capK !== undefined) ctx.rotate((o.capA || 0));
    const spin = o.spin || 0;
    const tent = (a0, L, ph, w0) => { const pts = []; for (let k = 0; k <= 9; k++) { const s = k / 9, ang = a0 + Math.sin(t * 2.2 + ph + s * 4) * .5 * s, r = 14 + s * L, px = Math.cos(ang) * r + Math.sin(t * 3 + ph + s * 5) * 3 * s, py = Math.sin(ang) * r * .8 - 6 * Math.sin(s * 3.1) + Math.cos(t * 2.6 + ph + s * 4) * 3 * s; pts.push([px, py]); }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let pass = 0; pass < 2; pass++) for (let k = 0; k < 9; k++) { ctx.strokeStyle = pass ? '#050208' : '#4a2a78'; ctx.lineWidth = Math.max(1, (w0 - k * .9) * (pass ? .8 : 1.3)); ctx.beginPath(); ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(pts[k + 1][0], pts[k + 1][1]); ctx.stroke(); }
      ctx.fillStyle = '#8a4aff'; ctx.beginPath(); ctx.arc(pts[9][0], pts[9][1], 1.6, 0, 6.3); ctx.fill(); };
    for (let i = 0; i < 9; i++) { let a = i / 9 * 6.283 + Math.sin(t * .6 + i) * .15 + spin * t * 12; let L = 30 + (i % 3) * 8; if (o.aim !== undefined && Math.cos(a - o.aim) > .6) L += 12; tent(a, L, i * 1.7, 7); }
    if (o.reachL) { const a = o.reachA || 0, n = 12, pts = []; for (let k = 0; k <= n; k++) { const s = k / n; pts.push([Math.cos(a) * (10 + s * o.reachL) + Math.sin(t * 20 + k) * 2, Math.sin(a) * (10 + s * o.reachL) * .8 + Math.cos(t * 17 + k) * 2]); } for (let pass = 0; pass < 2; pass++) for (let k = 0; k < n; k++) { ctx.strokeStyle = pass ? '#050208' : '#4a2a78'; ctx.lineWidth = (pass ? 3.4 : 5.4) - k * .12; ctx.beginPath(); ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(pts[k + 1][0], pts[k + 1][1]); ctx.stroke(); } ctx.fillStyle = '#9a5aff'; ctx.beginPath(); ctx.arc(pts[n][0], pts[n][1], 4, 0, 6.3); ctx.fill(); }
    const g = ctx.createRadialGradient(-4, -6, 2, 0, 0, 30); g.addColorStop(0, '#2a1448'); g.addColorStop(.55, '#0a0414'); g.addColorStop(1, '#020106'); ctx.fillStyle = g;
    ctx.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.283, r = 20 + Math.sin(t * 3 + i * 1.7) * 2.6 + Math.sin(t * 5.2 + i * 3.1) * 1.6; const px = Math.cos(a) * r * 1.1, py = Math.sin(a) * r * .85; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(140,80,255,.55)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = 'rgba(190,140,255,.35)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-8 + i * 5, -10 + (i % 2) * 6, 2.4, 1.4, .5, 0, 6.3); ctx.fill(); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const ex = Math.cos(o.aim === undefined ? 0 : o.aim) * 2, ey = Math.sin(o.aim === undefined ? 0 : o.aim) * 1.4; for (const [qx, qy, qw] of [[-8, -4, 6], [5, -6, 7], [-1, 4, 5]]) { ctx.fillStyle = 'rgba(160,250,255,.9)'; ctx.beginPath(); ctx.ellipse(qx + ex, qy + ey, qw * .5, 1.6, 0, 0, 6.3); ctx.fill(); } ctx.restore();
    ctx.restore();
  }
  function incKeriDraw(h) {
    const I = city && city.inc, d = dragon, t = h.t || 0, al = h.dying ? .9 : 1;
    ctx.save(); ctx.globalAlpha = al; incKeriBody(h.x, h.y, t, { sc: 1.5, dying: h.dying, capK: h.capK, capA: h.capA, aim: Math.atan2(d.y - h.y, d.x - h.x), spin: h.spin, reachA: h.reachA, reachL: h.reachL }); ctx.restore();
    if (I && I.fight3 && !h.dying) {
      const k = Math.max(0, h.hp / h.maxHp), A = h.A; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillRect(h.x - 26, h.y - 62, 52, 5); ctx.fillStyle = '#9a5aff'; ctx.fillRect(h.x - 25, h.y - 61, 50 * k, 3); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(255,60,60,.26)'; ctx.strokeStyle = 'rgba(255,90,90,.85)'; ctx.lineWidth = 1.4;
      if (A && A.k === 'grab' && A.s === 0) { ctx.translate(h.x, h.y); ctx.rotate(A.a); ctx.fillRect(0, -20, 250, 40); ctx.strokeRect(0, -20, 250, 40); }
      else if (A && A.k === 'sweep' && A.s === 0) { const q = Math.min(1, A.t / .8); ctx.beginPath(); ctx.ellipse(h.x, h.y + 6, 112 * q, 94 * q, 0, 0, 6.3); ctx.fill(); ctx.stroke(); }
      for (const m of h.slams) if (m.t < 1) { ctx.beginPath(); ctx.ellipse(m.x, m.y + 8, 46, 21, 0, 0, 6.3); ctx.fill(); ctx.stroke(); } else if (m.t >= 1) { m.t += .05; if (m.t > 1.5) m.t = 9; }
      ctx.restore();
    }
  }
  // ---------- the story ----------
  let incMode = 'story'; // where the next visit starts: 'story' (the first incursion), 'quick' (the test button: straight at the anomaly fight) or 'keri' (the mission to planet Keri)
  function incResetAll() { // from Configuración: everything of Incursiones is reset (the story starts again from the first animation, with an empty prison)
    try { localStorage.removeItem(SK('incursion')); localStorage.removeItem(SK('incprison')); localStorage.removeItem(SK('inccmonote')); localStorage.removeItem(SK('incfin')); } catch (e) {} incMode = 'story';
  }
  function incSkip() { // a tap during a scene: the line being typed shows complete; another tap goes on to the next one
    const I = city && city.inc, O = city && city.ops;
    if (I && I.bub) { if (I.bub.t * 38 < I.bub.txt.length) I.bub.t = I.bub.txt.length / 38 + .01; else if (I.q.length && I.qw < 60) { I.bub = null; I.qw = 0; } }
    else if (O && O.cry) { if (O.q.length && O.qw < 60) { O.cry = null; O.qw = 0; } }
  }
  document.addEventListener('pointerdown', e => { if (!cine || !city || !(city.inc || city.ops)) return; if (e.target && e.target.closest && e.target.closest('button')) return; incSkip(); });
  function incStartFight() { // test shortcut: the group, the man in the suit and the anomaly already in place, and the fight begins
    const I = city.inc, Z = INC_Z; I.ph = 'fight3'; I.t = 99; cine = null;
    dragon.x = Z.x; dragon.y = Z.y + 20; dragon.fadeIn = undefined; dragon.hidden = false;
    for (const [dx, dy] of [[-110, 30], [-68, 38], [70, 38], [112, 30]]) { const h = incSpawn(Z.x + dx, Z.y + dy, false, Z.x + dx, Z.y + dy, 'ready', 12); h.inEm = 1; }
    incSuitSpawn(Z.x + 30, Z.y + 40); I.suit.inEm = 1; I.suit.ws = 'ready';
    const AN = incAnomSpawn(Z.x, Z.y - 170); AN.ws = 'chase'; AN.cd = 1; I.fight3 = true; incGo(AN); I.flash = 1;
  }
  function incEnter() {
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp }; // (the level is not saved while this lasts; leaving gives yours back)
    setLevel(100); dragon.hp = dragon.maxHp; dragon.dead = false; dragon.slowT = 0; minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = INC_CX; dragon.y = INC_CY; dragon.vx = dragon.vy = 0; dragon.face = 1; dragon.dirX = 0; dragon.dirY = 1; dragon.hidden = false; dragon.fadeIn = 0;
    city.inc = { t: 0, ph: 'wait', fs: [], suit: null, an: null, ports: [], corp: [], bul: [], gl: [], trail: [], cap: null, title: 0, q: [], qw: 0, fight: false, fight3: false, bub: null, scan: 0, holo: 0, fade: 0, fadeTo: 0, flash: 1, cx: INC_CX, cy: INC_CY, talk: 0, dwalk: null };
    torches = [];
    incKeriOn = incMode === 'keri'; incK3On = incMode === 'k377'; incAstOn = incMode === 'ast'; incCmoOn = incMode === 'cmo'; incGolOn = incMode === 'gol'; incFinOn = incMode === 'fin'; const md = incMode; incMode = 'story'; dragon.speedK = 1;
    if (md === 'quick') incStartFight(); else if (md === 'keri') incStartKeri(); else if (md === 'k377') incStartK3(); else if (md === 'ast') incStartAst(); else if (md === 'cmo') incStartCmo(); else if (md === 'gol') incStartGol(); else if (md === 'fin') incStartFin();
  }
  const incPort = (xy, delay) => { const p = { x: xy[0], y: xy[1], k: 0, goal: 1, t: -(delay || 0), keep: xy === INC_AGENT }; city.inc.ports.push(p); return p; };
  const incResume = () => { const I = city.inc; if (I.qw >= 1e8) I.qw = 0; else I.pre = true; }; /* (a scene waits for something to happen: if it already happened it does not wait) */
  function incQueue(list) { const I = city.inc; I.q = list; I.qw = 0; I.pre = false; }
  const incGo = h => { if (h) h.holdT = 1; say('⚔ ¡COMIENZA LA PELEA!', '#ff6a5a', true); incSnd('warn'); shake = Math.max(shake, .3); if (city && city.inc) city.inc.flash = .6; }; // (1 s where the anomaly stands still so it is clear that the fight began)
  const incTalk = secs => { const I = city.inc; I.talk = secs; incSnd('chirp'); };
  function incWalkDragon(x, y, sp, cb) { const I = city.inc; I.dwalk = { x, y, sp: sp || 80, cb }; }
  function incStartP1() {
    const I = city.inc, d = dragon, c = incClamp(d.x, d.y); I.cx = d.x; I.cy = d.y; incRings(I.cx, I.cy);
    cine = { t: 0, x: d.x, y: d.y - 10, len: 99999 }; I.ph = 'p1'; void c;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), P = INC_P1;
    W(.2, () => { for (const p of P) incPort([p[0], p[1]], 0); incSnd('open'); shake = Math.max(shake, .25); });
    P.forEach((p, i) => { const n = i === 1 ? 0 : i % 2 === 0 ? 2 : 1; for (let j = 0; j < n; j++) W(.4, () => { const q = incClamp(p[0] + (I.cx - p[0]) * (.3 + j * .14) + (j ? 24 : 0), p[1] + (I.cy - p[1]) * (.3 + j * .14)); incSpawn(p[0], p[1], false, q[0], q[1], 'ready', i); }); });
    W(1.6, () => { const q = incClamp(P[1][0] + (I.cx - P[1][0]) * .25, P[1][1] + (I.cy - P[1][1]) * .25); I.lead = incSpawn(P[1][0], P[1][1], true, q[0], q[1], 'ready', 1); });
    W(1.0, () => { for (const p of I.ports) p.goal = 0; });
    W(1.4, () => { const L = I.lead; L.ws = 'goto'; L.after = 'ready'; L.tx = d.x + 2; L.ty = d.y - 92; });
    W(2.2, () => { const L = I.lead; L.dev = true; L.ws = 'ready'; I.holo = 0; incSnd('beep'); });
    W(.2, () => { I.holoOn = true; I.holoWho = I.lead; I.holoTgt = dragon; I.scan = 0; });
    W(3.2, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.lead.dev = false; incLine(I.lead, '¡Ataquen!', true); incSnd('stop'); shake = Math.max(shake, .3); });
    W(1.1, () => { cine = null; I.fight = true; I.ph = 'fight1'; for (const h of I.fs) if (h.state !== 'dead') { h.ws = 'walk'; h.cd = .4 + Math.random() * 1.2; } I.bub = null; });
    incQueue(Q);
  }
  function incStartP2() {
    const I = city.inc, d = dragon; cine = { t: 0, x: d.x, y: d.y - 10, len: 99999 }; I.ph = 'p2'; I.fight = false; I.bul.length = 0; I.fs = I.fs.filter(h => h.state !== 'dead');
    for (const p of I.ports) p.goal = 0;
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    const sx = Math.max(264, Math.min(504, d.x)), sy = Math.max(264, Math.min(INC_OFF * 32 - 300, d.y)); // (if the fight left you near an edge, you are first led toward the middle of the floor)
    if (Math.hypot(sx - d.x, sy - d.y) > 8) { W(.1, () => { incWalkDragon(sx, sy, 120, incResume); }); W(1e9, () => {}); }
    W(.1, () => { I.cx = d.x; I.cy = d.y; incRings(I.cx, I.cy); }); /* (the new portals open around where you stand now) */
    W(1.2, () => { for (const p of INC_P2) incPort([p[0], p[1]], 0); incSnd('open'); shake = Math.max(shake, .3); });
    INC_P2.forEach((p, i) => { const n = i === 0 || i === 1 || i === 3 || i === 4 ? 2 : 1; for (let j = 0; j < n; j++) W(.5, () => { const rx = I.cx - p[0], ry = I.cy - p[1], rl = Math.hypot(rx, ry) || 1, side = n === 1 ? 0 : (j ? 1 : -1) * 22, q = incClamp(p[0] + rx * .5 + (-ry / rl) * side, p[1] + ry * .5 + (rx / rl) * side); /* (an orderly line halfway to the dragon, side by side) */ incSpawn(p[0], p[1], false, q[0], q[1], 'hold', 6 + i); }); });
    W(1.4, () => { incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.5, () => { incSuitSpawn(INC_AGENT[0], INC_AGENT[1]); const S = I.suit, q = incClamp(I.cx - 6, I.cy + 84); S.tx = q[0]; S.ty = q[1]; });
    W(2.4, () => { incLine(I.suit, '¡Alto!!!', true); incSnd('stop'); shake = Math.max(shake, .35); for (const h of I.fs) if (h.state !== 'dead') h.ws = 'ready'; });
    ln(() => I.suit, 'Esta no es la anomalía que estamos buscando.', false, .8);
    W(1.1, () => { I.suit.look = I.corp.length ? (I.corp[0].x < I.suit.x ? -1 : 1) : 0; });
    W(1.0, () => { I.suit.look = 0; I.suit.hand = 1; });
    ln(() => I.suit, 'Un dragón acaba de apalizar a la mitad de mi equipo...', false, .5);
    ln(() => I.suit, '...ahora ¿cómo vamos a derrotar a la anomalía por la que vinimos?', false, .7);
    W(.5, () => { I.suit.hand = 0; });
    ln(() => I.suit, '¿Qué dices, dragón? ¿Tú lo harás?', false, .6);
    ln(() => I.suit, '¿Crees que realmente podrás...?', false, 1.2);
    W(2.6, () => incTalk(2.4)); // (no words: the dragon moves as if he spoke to the team)
    ln(() => I.suit, 'Bueno... si tú lo dices... vamos.', false, .5);
    W(.3, () => { I.suit.hand = 0; I.bub = null; for (const h of I.fs) if (h.state !== 'dead') h.ws = 'leave'; I.suit.ws = 'leave'; I.leaving = true; I.dgo = true; }); // (you follow the man right away)
    incQueue(Q);
  }
  function incStartP3() { // the same floor, another place: a portal opens and you come out with the man in the suit and two soldiers at each side. In front of you: the anomaly
    const I = city.inc, Z = INC_Z; heroes = heroes.filter(h => !h.inc && !h.suit); I.fs = []; I.suit = null; I.lead = null; I.corp = []; I.ports = []; I.bul = []; I.leaving = false; I.end = 0; I.dgo = false; I.bub = null; I.holoOn = false; I.ph = 'p3'; I.fadeTo = 0; I.fight = false;
    dragon.hidden = false; dragon.fadeIn = 0; dragon.x = Z.x; dragon.y = Z.y + 120; dragon.face = 1; cine = { t: 0, x: Z.x, y: Z.y - 40, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    const AN = incAnomSpawn(Z.x, Z.y - 200); AN.vis = 1; incGlitch(AN.x, AN.y); I.flash = 1;
    W(1.2, () => { incPort([Z.x, Z.y + 130], 0); incSnd('open'); shake = Math.max(shake, .3); });
    const spots = [[-110, 0], [-68, 0], [70, 0], [112, 0]];
    spots.forEach(([dx], i) => W(.35, () => { const h = incSpawn(Z.x, Z.y + 130, false, Z.x + dx, Z.y + 40 + (i % 2 ? 8 : 0), 'ready', 12); h.face = 1; }));
    W(.4, () => { incWalkDragon(Z.x - 22, Z.y + 44, 70); });
    W(.7, () => { incSuitSpawn(Z.x, Z.y + 130); const S = I.suit; S.tx = Z.x + 26; S.ty = Z.y + 44; S.pi = 12; });
    W(2.6, () => { I.suit.dev = true; I.holoOn = true; I.holoWho = I.suit; I.holoTgt = I.an; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(3.4, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.suit.dev = false; });
    ln(() => I.suit, 'Esa es la anomalía... ¿podrías derrotarla por nosotros?', false, .6);
    W(.2, () => { I.bub = null; incWalkDragon(Z.x, Z.y - 70, 70, incResume); });
    W(1e9, () => {});
    W(.1, () => { cine = null; I.fight3 = true; I.an.ws = 'chase'; I.an.cd = .8; I.ph = 'fight3'; incGo(I.an); });
    incQueue(Q);
  }
  function incStartWin() { // after the anomaly falls: the man in the suit admits it and invites you to join them
    const I = city.inc, Z = INC_Z, d = dragon; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.ph = 'won3'; I.bul.length = 0; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    W(.2, () => { const A = I.an; if (A) incCapStart(A, null, 'glitch'); }); // (a soldier takes the defeated anomaly away with portal technology)
    W(3.0, () => { const S = I.suit; if (S) { S.ws = 'goto'; S.tx = d.x + 34; S.ty = d.y + 6; S.after = 'ready'; } });
    ln(() => I.suit, 'Increíble... lo derrotaste sin dudar un segundo.', false, .5);
    ln(() => I.suit, 'Debo admitirlo: eres un ser muy poderoso, dragón.', false, .6);
    ln(() => I.suit, 'Detectamos anomalías por todo el universo... y las cazamos.', false, .5);
    ln(() => I.suit, 'Nos vendría bien alguien como tú. ¿Quieres trabajar con nosotros?', false, .9);
    W(2.4, () => incTalk(2.2));
    ln(() => I.suit, 'Sabía que dirías que sí. Sígueme: te mostraré el Centro de Operaciones.', false, .6);
    W(.4, () => { I.bub = null; const q = incClamp(d.x, d.y - 120); INC_AGENT[0] = q[0]; INC_AGENT[1] = q[1]; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { for (const h of I.fs) { h.pi = 12; h.ws = 'leave'; } if (I.suit) { I.suit.pi = 12; I.suit.ws = 'leave'; } I.leaving = true; I.dgo = true; });
    incQueue(Q);
  }
  function incStartKeri() { // planet Keri: you arrive through a portal with a soldier; the anomaly waits ahead
    const I = city.inc, K = INC_K; I.ph = 'k0'; I.mode = 'keri'; dragon.hidden = true; dragon.x = K.x; dragon.y = K.y + 120; I.fade = 1; I.fadeTo = 0; I.flash = 0; cine = { t: 0, x: K.x, y: K.y - 40, len: 99999 };
    const Q = [], W = (hold, fn) => Q.push([hold, fn]), ln = (who, txt, big, extra) => W(1.3 + txt.length * .05 + (extra || .5), () => incLine(who(), txt, big));
    const AN = incKeriSpawn(K.x, K.y - 200); AN.ws = 'idle';
    W(.8, () => { I.title = 5; incSnd('warn'); });
    W(1.4, () => { incPort([K.x, K.y + 130], 0); incSnd('open'); shake = Math.max(shake, .3); });
    W(.5, () => { dragon.hidden = false; dragon.fadeIn = 0; dragon.x = K.x; dragon.y = K.y + 120; incWalkDragon(K.x - 26, K.y + 50, 70); });
    W(.5, () => { const h = incSpawn(K.x, K.y + 130, false, K.x + 30, K.y + 54, 'ready', 12); h.inEm = 0; I.esc = h; });
    W(3.4, () => { const E = I.esc; E.dev = true; I.holoOn = true; I.holoWho = E; I.holoTgt = I.an; I.holo = 0; I.scan = 0; incSnd('beep'); });
    W(3.4, () => { incSnd('warn'); });
    W(.2, () => { I.holoOn = false; I.esc.dev = false; });
    ln(() => I.esc, 'Anomalía detectada. Tú derrótala: yo me encargo de capturarla.', false, .6);
    W(.2, () => { I.bub = null; incWalkDragon(K.x, K.y - 60, 70, incResume); });
    W(1e9, () => {});
    W(.1, () => { cine = null; I.fight3 = true; I.an.ws = 'chase'; I.an.cd = 1; I.ph = 'kfight'; incGo(I.an); });
    incQueue(Q);
  }
  function incStartKeriWin() {
    const I = city.inc, d = dragon; cine = { t: 0, x: d.x, y: d.y - 40, len: 99999 }; I.ph = 'kwin'; I.bul.length = 0; incQueue([]);
    const Q = [], W = (hold, fn) => Q.push([hold, fn]);
    W(.8, () => { incCapStart(I.an, I.esc, 'keri', incResume); });
    W(1e9, () => {});
    W(.3, () => { incLine(I.esc, 'Capturada. Buen trabajo, dragón. Volvamos a la base.', false); });
    W(3.4, () => { I.bub = null; const q = incClamp(d.x, d.y + 110); INC_AGENT[0] = q[0]; INC_AGENT[1] = q[1]; INC_ALL[12] = INC_AGENT; incPort(INC_AGENT, 0); incSnd('open'); });
    W(1.2, () => { I.esc.pi = 12; I.esc.ws = 'leave'; I.leaving = true; I.dgo = true; });
    incQueue(Q);
  }
  function incUpdate(dt) {
    const I = city && city.inc; if (!I) return; I.t += dt; const d = dragon;
    if (d.slowT > 0) d.slowT = Math.max(0, d.slowT - dt); /* (the slow of a grab ends: only the ice map used to count it down) */
    if (cine) { for (const h of I.fs) if (h.state !== 'dead' && heroes.includes(h)) incAI(h, dt); if (I.suit && heroes.includes(I.suit)) incSuitAI(I.suit, dt); if (I.an && heroes.includes(I.an)) I.an.ai(I.an, dt); } // (while the camera is held the game does not move the heroes: they are moved here)
    if (d.fadeIn !== undefined && d.fadeIn < 1) { d.fadeIn = Math.min(1, d.fadeIn + dt / 1.2); if (d.fadeIn >= 1) d.fadeIn = undefined; }
    if (I.flash > 0) I.flash -= dt * 1.2;
    if (I.k3) k3Update(dt);
    if (I.ast) astUpdate(dt);
    if (I.cmo) cmoUpdate(dt);
    if (I.gol) golUpdate(dt);
    if (I.fin) finUpdate(dt);
    if (I.title > 0) I.title -= dt; for (const q of I.trail) q.t += dt; if (I.cap) incCapUpdate(dt);
    if (I.fade !== I.fadeTo) { const s = Math.sign(I.fadeTo - I.fade) * dt * .9; I.fade = Math.abs(I.fadeTo - I.fade) < Math.abs(s) ? I.fadeTo : I.fade + s; }
    if (I.talk > 0) { I.talk -= dt; const k = I.talk; d.y += Math.sin(k * 19) * .45; d.x += Math.sin(k * 11) * .25; if (Math.floor(k * 4.5) % 2 === 0) d.face = Math.floor(k * 2.2) % 2 ? 1 : -1; } // the dragon "speaks": he bobs and turns his head toward the team
    if (I.dwalk) { const w = I.dwalk, ex = w.x - d.x, ey = w.y - d.y, ed = Math.hypot(ex, ey); if (ed > 6) { d.x += ex / ed * w.sp * dt; d.y += ey / ed * w.sp * dt; d.face = ex < 0 ? -1 : 1; d.vx = ex / ed * w.sp; d.vy = ey / ed * w.sp; } else { I.dwalk = null; d.vx = d.vy = 0; if (w.cb) w.cb(); } }
    if (I.bub) { I.bub.t += dt; if (I.bub.t > 1.3 + I.bub.txt.length * .05 + .6) I.bub = null; }
    if (I.holoOn) { I.holo += dt; I.scan += dt; }
    for (let i = I.gl.length - 1; i >= 0; i--) { I.gl[i].t += dt; if (I.gl[i].t > .35) I.gl.splice(i, 1); }
    for (let i = I.ports.length - 1; i >= 0; i--) { const p = I.ports[i]; p.t += dt; if (p.t > 0) p.k += (p.goal - p.k) * Math.min(1, dt * 3); if (p.goal === 1 && p.k > .95 && !p.keep) { p.age = (p.age || 0) + dt; if (p.age > 3) p.goal = 0; } /* (a portal that is no longer needed closes by itself after 3 s) */ if (p.goal === 0 && p.k < .02) I.ports.splice(i, 1); }
    if (I.ph === 'wait') { d.x = Math.max(INC_CX - 150, Math.min(INC_CX + 150, d.x)); d.y = Math.max(INC_CY - 150, Math.min(INC_CY + 150, d.y)); } /* (free for only a moment, and never near the edge: the portals and the soldiers always open on the floor) */
    if (I.ph === 'wait' && I.t >= 3) incStartP1();
    if (I.q.length) { I.qw -= dt; if (I.qw <= 0) { const s = I.q.shift(); s[1](); I.qw = s[0] >= 1e8 && I.pre ? (I.pre = false, 0) : s[0]; } }
    for (const h of I.fs) if (h.state === 'dead' && !h.rec) { h.rec = 1; I.corp.push({ x: h.x, y: h.y, f: h.face || 1, lead: h.lead, t: 0 }); }
    for (let i = I.bul.length - 1; i >= 0; i--) {
      const b = I.bul[i]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.t > 1.4 || solidAt(b.x, b.y)) { if (solidAt(b.x, b.y)) sparks.push({ x: b.x, y: b.y, vx: -b.vx * .1, vy: -20, life: 0, max: .25, col: [120, 230, 255] }); I.bul.splice(i, 1); continue; }
      if (!d.dead && !d.fly && Math.hypot(b.x - d.x, b.y - (d.y - 2)) < 12) { if (d.inv <= 0) hurtDragon({ x: b.x, y: b.y, dmg: b.dmg }); I.bul.splice(i, 1); }
    }
    if (I.ph === 'fight1' && !d.dead && I.fs.length && I.fs.every(h => h.state === 'dead')) { I.ph = 'won1'; I.q = []; I.bul.length = 0; incQueue([[1.8, () => {}], [0, () => incStartP2()]]); }
    if (I.leaving) { // everyone goes through their portals; you follow the man in the suit
      for (const h of I.fs.slice()) { if (h.state === 'dead') continue; const T = INC_ALL[h.pi]; if (!T) { heroes.splice(heroes.indexOf(h), 1); I.fs.splice(I.fs.indexOf(h), 1); continue; } const dd = Math.hypot(T[0] - h.x, T[1] - h.y); if (dd < 12) { h.fadeOut = (h.fadeOut === undefined ? 1 : h.fadeOut) - dt * 3; if (h.fadeOut <= 0) { heroes.splice(heroes.indexOf(h), 1); I.fs.splice(I.fs.indexOf(h), 1); incSnd('enter'); } } }
      const S = I.suit;
      if (S && heroes.includes(S)) { const dd = Math.hypot(INC_AGENT[0] - S.x, INC_AGENT[1] - S.y); if (dd < 12) { S.fadeOut = (S.fadeOut === undefined ? 1 : S.fadeOut) - dt * 3; if (S.fadeOut <= 0) { heroes.splice(heroes.indexOf(S), 1); incSnd('enter'); } } }
      if (I.dgo) { const ex = INC_AGENT[0] - d.x, ey = INC_AGENT[1] - d.y, ed = Math.hypot(ex, ey); if (ed > 8) { d.x += ex / ed * 105 * dt; d.y += ey / ed * 105 * dt; d.face = ex < 0 ? -1 : 1; } else { d.hidden = true; if (!I.end) { I.end = 1; incSnd('enter'); } } }
      if (I.end) { I.fadeTo = 1; for (const p of I.ports) p.goal = 0; if (I.fade >= 1) { if (I.ph === 'p2') incStartP3(); else { I.leaving = false; cine = null; incSaveDone(); travel('incops'); } } }
    }
  }
  function incGround(time) { const I = city && city.inc; if (I) { if (I.k3) k3Ground(time); if (I.cmo) cmoGround(time); for (const p of I.ports) incPortalDraw(p, time); } }
  function incWorld(time) {
    const I = city && city.inc; if (!I) return;
    for (const q of I.trail) if (q.t < 12) { ctx.globalAlpha = Math.max(0, .55 - q.t / 12 * .55); ctx.fillStyle = '#05020a'; ctx.beginPath(); ctx.ellipse(q.x, q.y, 22, 8, 0, 0, 6.3); ctx.fill(); ctx.globalAlpha = 1; }
    for (const c of I.corp) incFig({ x: c.x, y: c.y, f: c.f, lead: c.lead, t: time, lie: true, alpha: .92 });
    for (const g of I.gl) { ctx.globalAlpha = 1 - g.t / .35; ctx.fillStyle = g.c; ctx.fillRect(g.x, g.y, g.w, g.h); ctx.globalAlpha = 1; }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const b of I.bul) { const sp = Math.hypot(b.vx, b.vy) || 1, g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, 9); g.addColorStop(0, 'rgba(220,252,255,.9)'); g.addColorStop(1, 'rgba(60,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, 9, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(150,240,255,.95)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx / sp * 14, b.y - b.vy / sp * 14); ctx.stroke(); }
    ctx.restore();
    if (I.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(dragon.x, dragon.y, 4, dragon.x, dragon.y, 70 + (1 - I.flash) * 90); g.addColorStop(0, `rgba(180,240,255,${.5 * I.flash})`); g.addColorStop(1, 'rgba(120,200,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(dragon.x, dragon.y, 160, 0, 6.3); ctx.fill(); ctx.restore(); }
    const L = I.holoWho, T = I.holoTgt; if (I.holoOn && L && T && heroes.includes(L)) { // the device: a red beam and a scan ring around what it is pointed at, and a panel above whoever holds it
      const sx = L.x + L.face * 11, sy = L.y - 6, k = Math.min(1, I.holo * 3), r = 18 + (I.scan * 40) % 46;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,90,70,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(T.x, T.y - 4); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,110,80,.8)'; ctx.beginPath(); ctx.ellipse(T.x, T.y + 6, r, r * .42, 0, 0, 6.3); ctx.stroke(); ctx.beginPath(); ctx.ellipse(T.x, T.y + 6, r * .55, r * .23, 0, 0, 6.3); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = k; ctx.font = 'bold 14px ui-monospace, Menlo, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const clr = !!I.holoTxt, tx = I.holoTxt || 'ANOMALÍA DETECTADA', w = ctx.measureText(tx).width + 28, x = L.x - w / 2, y = L.y - 62; // (I.holoTxt: a scan that finds nothing, in green)
      ctx.fillStyle = clr ? 'rgba(6,30,14,.9)' : 'rgba(30,6,10,.9)'; ctx.strokeStyle = clr ? '#5aff9a' : Math.floor(I.holo * 5) % 2 ? '#ff5a4a' : '#ffb04a'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(x, y, w, 28, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = clr ? '#8affb8' : Math.floor(I.holo * 5) % 2 ? '#ff7a6a' : '#ffd08a'; ctx.fillText((clr ? '✔ ' : '⚠ ') + tx.slice(0, Math.max(0, Math.floor(I.holo * 22))), L.x, y + 14.5); ctx.restore();
    }
    if (I.k3) k3World(time);
    if (I.ast) astWorld(time);
    if (I.cmo) cmoWorld(time);
    if (I.gol) golWorld(time);
    if (I.fin) finWorld(time);
    if (I.bub) incBubble(I.bub);
  }
  function incHud(top) {
    const I = city && city.inc; if (I && I.title > 0) { const k = Math.min(1, I.title / 1, (5 - I.title) / .5), x = W / 2, y = 130; ctx.save(); ctx.globalAlpha = Math.max(0, k); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 26px ui-monospace, Menlo, monospace'; ctx.fillStyle = 'rgba(6,2,22,.75)'; ctx.beginPath(); ctx.roundRect(x - 130, y - 34, 260, 68, 10); ctx.fill(); ctx.strokeStyle = '#c88aff'; ctx.lineWidth = 2; ctx.stroke(); ctx.shadowColor = '#c88aff'; ctx.shadowBlur = 12; ctx.fillStyle = '#f0dcff'; { const tt = I.titleTxt || 'PLANETA KERI'; let fs = 26; ctx.font = 'bold ' + fs + 'px ui-monospace, Menlo, monospace'; while (ctx.measureText(tt).width > 230 && fs > 12) { fs--; ctx.font = 'bold ' + fs + 'px ui-monospace, Menlo, monospace'; } ctx.fillText(tt, x, y - 6); } ctx.shadowBlur = 0; ctx.font = 'bold 14px ui-monospace, Menlo, monospace'; ctx.fillStyle = '#7ef0ff'; ctx.fillText('⟁ ⌬ ⏃ ⍙ ⌖ ⟟ ⏁', x, y + 20); ctx.restore(); }
    if (I && I.k3) k3Hud();
    if (I && I.cmo) cmoHud(top);
    if (I && I.fade > 0) { ctx.save(); ctx.fillStyle = `rgba(190,240,255,${Math.min(1, I.fade) * .9})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  registerMap({ id: 'incursion', challenge: true, hidden: true, onHurt: h => finHurt(h), name: 'Incursiones', label: 'Incursiones', ico: '🌀', boss: '—', region: 'Desafíos', level: 100, xp: 0, wave: 60,
    grid: () => INC_GRID, paint: m => incPaint(m), fights: [], citizens: 0, start: { x: 12, y: 11 }, testStart: { x: 12, y: 11 }, greeting: '', bg: '#05070c', wide: () => true,
    torches: () => [], light: () => 'rgba(14,26,52,0.10)', onEnter: () => incEnter(), update: dt => incUpdate(dt), drawGround: t => incGround(t), drawWorld: t => incWorld(t), drawHud: top => incHud(top) });
