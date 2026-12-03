  // ===== The Mysterious Merchant: a pocket that opens in the dungeon wall while it is calm; he pops away when you light the brazier =====
  // Panel: Almanaque, Ataques and Intensidad on his left, the goods on the counter to his right.
  const MC = { on: false, k: 0, wait: 0, cool: false, open: false, puf: [], t: 0 };
  let MC_AX = 7 * 32, MC_W = 128, MC_AY = 0, MC_ROW = 0, MC_C0 = 6, MC_C1 = 7; const MC_TOP = -3.5 * 32; // (the great dungeon moves him: see setDungeonLayout)
  // // the alcove: its centre, its width and how far it goes up past the wall
  const MC_ITEMS = [
    { id: 'bite', ico: '🦈', price: 7000, col: ['#9ae8ff', '#1a78b8'], quip: 'Era del Señor de los Mares. Poseidón lo echó: en el océano solo cabe un señor... y yo me quedé con su mordida.' },
    { id: 'potion', ico: '🧪', price: 2500, col: ['#b8ffd0', '#1a8a4a'], quip: 'Burbujea, huele raro y funciona. No preguntes de qué está hecha.' },
    { id: 'tail', ico: '🌀', price: 5000, col: ['#bff0e0', '#1f7a6a'], quip: 'La cola del Campeón. Vi cómo te llevaste su trofeo... te has ganado el derecho a llevarte también su golpe.' },
    { id: '?', ico: '❔', price: 0, col: ['#e8c8a8', '#8a5a3a'], quip: 'Todo a su tiempo, pequeño. Todo a su tiempo.' }
  ];
  const RUG_PRICE = 120; // gold for one rug
  const MC_RUG = { id: 'rug', deco: true, ico: '🟥', price: RUG_PRICE, col: ['#ff9a9a', '#9a1820'], quip: 'Un tapete rojo, grueso y mullido. Uno por uno, tú los pones donde quieras. Así se decora una mazmorra con estilo.' };
  const MC_TABLE = { id: 'table', deco: true, ico: '🪵', price: 200, col: ['#d8a468', '#6a3e18'], quip: 'Madera maciza. Pon dos juntas y se vuelven una mesa grande. Solo de adorno: no se come en ellas.' };
  const MC_TREE = { id: 'tree', deco: true, ico: '🎄', price: 600, col: ['#7ad88a', '#16511f'], quip: 'Un árbol navideño con luces, adornos y regalos. Ocupa cuatro casillas. Solo de adorno.' };
  const MC_XRUG = { id: 'xrug', deco: true, ico: '🎁', price: 150, col: ['#7ad88a', '#a81e26'], quip: 'Un tapete navideño: verde, con bordes rojos y copos de nieve. Pon varios juntos y se funden en uno grande.' };
  const MC_DECOS = [MC_RUG, MC_XRUG, MC_TABLE, MC_TREE]; // everything for the dungeon's looks; its own tab, apart from the skills
  const mcItems = () => mcTab === 'back' ? MC_DECOS : MC_ITEMS.filter(it => it.id !== 'tail' || deco.own.trophy || PROFILE === 'test'); // (the tail is only for those who hold the champion's trophy)
  const mcInfo = it => it.id === 'xrug' ? { name: 'Tapete navideño', ico: '🎁', desc: `Un tapete verde con bordes rojos, copos de nieve y flecos blancos. Si pones varios juntos se funden en uno solo. Se compran de uno en uno y los colocas con el botón Editar. Tienes ${deco.own.xrug}.` } : it.id === 'tree' ? { name: 'Árbol navideño', ico: '🎄', desc: `Un árbol navideño con luces que parpadean, adornos y regalos al pie. Ocupa un cuadrado de 4 casillas (2×2), solo decorativo. Se compra de uno en uno y lo colocas con el botón Editar. Tienes ${deco.own.tree}.` } : it.id === 'table' ? { name: 'Mesa', ico: '🟫', desc: `Una mesa de madera, solo decorativa. Si pones dos juntas se pegan y forman una sola mesa grande. Se compran de una en una y las colocas con el botón Editar. Tienes ${deco.own.table}.` } : it.deco ? { name: 'Tapete rojo', ico: '🟥', desc: `Un tapete rojo con flecos dorados. Se compran de uno en uno y los colocas donde quieras con el botón Editar. Tienes ${deco.own.rug}.` } : ATK[it.id];
  const MC_OWN = id => !!atkOwn[id];
  function mcSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const noise = (dur, vol, f0, f1) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 1.4); const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; f.type = 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.value = vol; n.connect(f); f.connect(g); g.connect(out); n.start(t); };
      const tone = (f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(f1, t + (dl || 0) + dur); g.gain.setValueAtTime(.001, t + (dl || 0)); g.gain.linearRampToValueAtTime(vol, t + (dl || 0) + .02); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); o.connect(g); g.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      if (kind === 'puf') { noise(.45, .3, 1800, 300); tone(520, 180, .25, .12); }
      else if (kind === 'open') { noise(.7, .22, 400, 140); tone(90, 60, .6, .2); }
      else if (kind === 'coin') { tone(1400, 1900, .12, .14); tone(1900, 2500, .2, .12, .09); }
      else if (kind === 'no') { tone(220, 140, .25, .12); }
      else if (kind === 'hi') { tone(330, 440, .2, .06); tone(440, 330, .25, .05, .18); }
    } catch (e) {}
  }
  // ---------- the merchant himself (drawn on any context: in the dungeon and in the panel) ----------
  function mcDrawMerchant(c, x, y, t, o) { // a shadow in a trench coat and a fedora: detective and merchant, with no mouth and a magnifying glass
    o = o || {}; const s = o.s || 1, talk = o.talk ? Math.abs(Math.sin(t * 12)) : 0, look = Math.sin(t * .75) * 2.4 + Math.sin(t * 2.1) * .5, blink = Math.sin(t * .8 + 1) > .975 ? .15 : 1, bob = Math.sin(t * 1.6) * 1, hatUp = talk * 2;
    c.save(); c.translate(x, y + bob * .4); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
    c.save(); c.globalCompositeOperation = 'lighter'; const au = c.createRadialGradient(0, -36, 6, 0, -36, 54); au.addColorStop(0, 'rgba(170,120,250,.42)'); au.addColorStop(1, 'rgba(120,70,220,0)'); c.fillStyle = au; c.beginPath(); c.arc(0, -36, 54, 0, 6.3); c.fill(); c.restore();
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 6, 27, 6, 0, 0, 6.3); c.fill();
    // the coat: a shadow with a purple rim light
    const g = c.createLinearGradient(0, -52, 0, 4); g.addColorStop(0, '#241a38'); g.addColorStop(1, '#0a0614'); c.fillStyle = g; c.beginPath(); c.moveTo(-20, 4); c.quadraticCurveTo(-26, -30, -15, -50); c.quadraticCurveTo(0, -56, 15, -50); c.quadraticCurveTo(26, -30, 20, 4); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(160,120,230,.55)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-20, 3); c.quadraticCurveTo(-26, -30, -15, -50); c.stroke(); c.strokeStyle = 'rgba(160,120,230,.25)'; c.beginPath(); c.moveTo(20, 3); c.quadraticCurveTo(26, -30, 15, -50); c.stroke();
    c.strokeStyle = 'rgba(120,90,180,.45)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -48); c.lineTo(0, 3); c.stroke(); for (let k = 0; k < 3; k++) { c.fillStyle = 'rgba(190,160,255,.55)'; c.beginPath(); c.arc(-4, -38 + k * 12, 1.4, 0, 6.3); c.fill(); }
    c.strokeStyle = 'rgba(120,90,180,.4)'; c.beginPath(); c.moveTo(-18, -22); c.quadraticCurveTo(0, -17, 18, -22); c.stroke();
    // the collar of the trench coat, up to the ears
    c.fillStyle = '#150e24'; c.strokeStyle = 'rgba(160,120,230,.5)'; c.lineWidth = 1.2; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 3, -48); c.lineTo(sd * 17, -60); c.lineTo(sd * 15, -44); c.lineTo(sd * 8, -40); c.closePath(); c.fill(); c.stroke(); }
    // the head is only a dark shape; two eyes and nothing else (no mouth)
    c.fillStyle = '#0a0614'; c.beginPath(); c.ellipse(0, -57, 12, 12.5, 0, 0, 6.3); c.fill(); c.strokeStyle = 'rgba(160,120,230,.35)'; c.lineWidth = 1; c.beginPath(); c.arc(0, -57, 12.2, .6, 2.5); c.stroke();
    // left eye (the normal one)
    c.fillStyle = '#fff8e0'; c.beginPath(); c.ellipse(-5, -58, 3.4, 4.4 * blink, 0, 0, 6.3); c.fill(); if (blink > .5) { c.fillStyle = '#120a1e'; c.beginPath(); c.arc(-5 + look * .7, -57.4, 1.6, 0, 6.3); c.fill(); }
    // right eye behind the magnifying glass: huge and funny
    c.fillStyle = '#fff8e0'; c.beginPath(); c.ellipse(6.5, -58, 5.4, 6.2 * blink, 0, 0, 6.3); c.fill(); if (blink > .5) { c.fillStyle = '#120a1e'; c.beginPath(); c.arc(6.5 + look * 1.1, -57.2, 2.6, 0, 6.3); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(5.6 + look * 1.1, -58.4, .9, 0, 6.3); c.fill(); }
    c.strokeStyle = '#120a1e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-9, -64 - talk * 1.6); c.lineTo(-2, -62.6 - talk * 1.2); c.stroke(); c.beginPath(); c.moveTo(2, -66 - talk * 2.4); c.lineTo(12, -64.4); c.stroke();
    // the fedora, one size too big, with a price tag tied to the band
    const hy = -66 - hatUp; c.fillStyle = '#16102a'; c.strokeStyle = 'rgba(160,120,230,.6)'; c.lineWidth = 1.3; c.beginPath(); c.ellipse(0, hy, 23, 5.4, -.04, 0, 6.3); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-13, hy - 1); c.quadraticCurveTo(-14, hy - 16, -5, hy - 17); c.quadraticCurveTo(0, hy - 12, 5, hy - 17); c.quadraticCurveTo(14, hy - 16, 13, hy - 1); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#7a3a9a'; c.beginPath(); c.moveTo(-13.2, hy - 1); c.lineTo(13.2, hy - 1); c.lineTo(12.8, hy - 5.4); c.lineTo(-12.8, hy - 5.4); c.closePath(); c.fill(); c.fillStyle = '#e8b84a'; c.fillRect(7, hy - 5.8, 4.4, 5); c.fillStyle = '#16102a'; c.fillRect(8.4, hy - 4.6, 1.6, 2.6);
    const tsw = Math.sin(t * 2.2) * 2; c.strokeStyle = '#e8d9a8'; c.lineWidth = .9; c.beginPath(); c.moveTo(-9, hy + 1); c.lineTo(-13 + tsw, hy + 9); c.stroke(); c.fillStyle = '#f2e6c0'; c.strokeStyle = '#3a2208'; c.lineWidth = .8; c.beginPath(); c.roundRect(-18 + tsw, hy + 8, 10, 7.4, 1.4); c.fill(); c.stroke(); c.fillStyle = '#3a2208'; c.font = 'bold 6px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('¡OFERTA!', -13 + tsw, hy + 11.8);
    // the magnifying glass in front of the big eye
    const mx = 9 + Math.sin(t * 1.3) * .8, my = -55 + Math.cos(t * 1.1) * .6; c.fillStyle = 'rgba(190,235,255,.16)'; c.strokeStyle = '#e8b84a'; c.lineWidth = 2.2; c.beginPath(); c.arc(mx, my, 9.4, 0, 6.3); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.1; c.beginPath(); c.arc(mx, my, 6.6, 3.6, 4.7); c.stroke();
    c.strokeStyle = '#5a3a1c'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(mx + 6.6, my + 6.6); c.lineTo(16, -34); c.stroke(); c.strokeStyle = '#a8784a'; c.lineWidth = 1.6; c.stroke();
    // hands (shadows) on the counter, a ledger under one of them
    for (const sd of [-1, 1]) { const hx = sd * 14 + (sd > 0 ? 2 : 0), hy2 = -3 + (o.talk ? Math.sin(t * 9 + sd) * 1.1 : 0); c.fillStyle = '#0a0614'; c.beginPath(); c.ellipse(hx, hy2, 6.4, 4, sd * .15, 0, 6.3); c.fill(); c.strokeStyle = 'rgba(160,120,230,.4)'; c.lineWidth = 1; c.stroke(); }
    c.fillStyle = '#e8d9a8'; c.strokeStyle = '#3a2208'; c.lineWidth = 1; c.beginPath(); c.roundRect(-30, -9, 13, 9, 1.4); c.fill(); c.stroke(); c.strokeStyle = 'rgba(58,34,8,.6)'; c.beginPath(); c.moveTo(-28, -6); c.lineTo(-19, -6); c.moveTo(-28, -3.4); c.lineTo(-21, -3.4); c.stroke();
    c.restore();
  }
  // ---------- the pocket in the wall ----------
  function mcDrawAlcove(time) {
    const T = 32, k = MC.k; if (k <= .001) return; const ease = k * k * (3 - 2 * k), hw = MC_W / 2 * Math.min(1, ease * 1.12), ax = MC_AX, y0 = MC_TOP, yw = 34; ctx.save(); ctx.translate(0, MC_AY);
    // stone frame: it grows out of the wall (a darker patch where the wall slides away)
    ctx.beginPath(); ctx.rect(ax - hw - 16, y0 - 8, hw * 2 + 32, yw - y0 + 8); ctx.clip();
    ctx.fillStyle = '#12091c'; ctx.fillRect(ax - hw, y0, hw * 2, yw - y0);
    const wl = ctx.createRadialGradient(ax, y0 + 60, 6, ax, y0 + 60, 110); wl.addColorStop(0, 'rgba(255,170,70,.24)'); wl.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = wl; ctx.fillRect(ax - hw, y0, hw * 2, yw - y0);
    ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1; for (let y = y0 + 8; y < yw - 6; y += 12) { ctx.beginPath(); ctx.moveTo(ax - hw, y); ctx.lineTo(ax + hw, y); ctx.stroke(); for (let x = ax - hw + ((Math.floor(y / 12) % 2) * 12); x < ax + hw; x += 24) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.stroke(); } }
    // wooden floor and a red rug in the opening of the wall
    ctx.fillStyle = '#3a2616'; ctx.fillRect(ax - hw, -12, hw * 2, yw + 12); ctx.strokeStyle = 'rgba(0,0,0,.35)'; for (let x = ax - hw; x < ax + hw; x += 14) { ctx.beginPath(); ctx.moveTo(x, -12); ctx.lineTo(x, yw); ctx.stroke(); } ctx.fillStyle = '#7a1e2e'; ctx.fillRect(ax - 26, 4, 52, yw - 4); ctx.fillStyle = '#e8b84a'; ctx.fillRect(ax - 26, 4, 52, 2); ctx.fillRect(ax - 26, yw - 2, 52, 2);
    const reveal = Math.max(0, Math.min(1, (k - .55) / .45));
    if (reveal > 0) { ctx.globalAlpha = reveal;
      const t = time, mx = ax - 6, my = -26; mcDrawMerchant(ctx, mx, my + 6, t, { s: .86, talk: MC.open });
      // the counter in front of him, with goods standing on it
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(ax - hw + 8, -2, hw * 2 - 10, 8);
      ctx.fillStyle = '#5a3a22'; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(ax - hw + 6, -24, hw * 2 - 12, 26, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#8a5a34'; ctx.fillRect(ax - hw + 7, -25, hw * 2 - 14, 6); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; for (let x = ax - hw + 16; x < ax + hw - 8; x += 18) { ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x, 1); ctx.stroke(); }
      ctx.fillStyle = '#6a2a8a'; ctx.beginPath(); ctx.moveTo(ax + 10, -25); ctx.lineTo(ax + hw - 8, -25); ctx.lineTo(ax + hw - 8, -14); ctx.lineTo(ax + 10, -14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#e8b84a'; ctx.lineWidth = 1.2; ctx.stroke(); for (let x = ax + 12; x < ax + hw - 8; x += 5) { ctx.beginPath(); ctx.moveTo(x, -14); ctx.lineTo(x, -10); ctx.stroke(); }
      for (const [ox, it, ph] of [[ax + 22, MC_ITEMS[0], 0], [ax + 38, MC_ITEMS[1], 1.7], [ax + 53, MC_ITEMS[2], 3.1]]) { const by = -34 + Math.sin(t * 2 + ph) * 1.6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const og = ctx.createRadialGradient(ox, by, 1, ox, by, 15); og.addColorStop(0, it.col[0] + 'cc'); og.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = og; ctx.beginPath(); ctx.arc(ox, by, 15, 0, 6.3); ctx.fill(); ctx.restore(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(ox - 4, by + 4, 8, 4); const gg = ctx.createRadialGradient(ox - 2, by - 2, 1, ox, by, 7); gg.addColorStop(0, it.col[0]); gg.addColorStop(1, it.col[1]); ctx.fillStyle = gg; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(ox, by, 6.4, 0, 6.3); ctx.fill(); ctx.stroke(); }
      for (const [jx, col] of [[ax - hw + 20, '#e85a6a'], [ax - hw + 32, '#6ae88a'], [ax - hw + 44, '#7ad0ff']]) { ctx.fillStyle = col; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(jx - 4, -37, 8, 12, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d8c8a0'; ctx.fillRect(jx - 2, -40, 4, 4); }
      // awning, lantern and sign
      ctx.fillStyle = '#4a2a7a'; ctx.strokeStyle = '#1a0e30'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ax - hw - 2, y0 + 8); ctx.lineTo(ax + hw + 2, y0 + 8); ctx.lineTo(ax + hw - 4, y0 + 24); ctx.lineTo(ax - hw + 4, y0 + 24); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let x = ax - hw + 4; x < ax + hw - 6; x += 16) { ctx.fillStyle = '#e8b84a'; ctx.beginPath(); ctx.moveTo(x, y0 + 24); ctx.lineTo(x + 8, y0 + 24); ctx.lineTo(x + 4, y0 + 30); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#6a3aa0'; ctx.beginPath(); ctx.moveTo(x + 8, y0 + 24); ctx.lineTo(x + 16, y0 + 24); ctx.lineTo(x + 12, y0 + 30); ctx.closePath(); ctx.fill(); }
      const lsw = Math.sin(time * 1.6) * 3, lx = ax - hw + 14 + lsw, ly = y0 + 52; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax - hw + 14, y0 + 30); ctx.lineTo(lx, ly - 8); ctx.stroke(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46); lg.addColorStop(0, 'rgba(255,190,80,.55)'); lg.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 46, 0, 6.3); ctx.fill(); ctx.restore(); ctx.fillStyle = '#ffd26a'; ctx.strokeStyle = '#3a2208'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(lx - 4, ly - 7, 8, 12, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a2208'; ctx.fillRect(lx - 5, ly - 9, 10, 3);
      const sx = ax + hw - 22, sy = y0 + 48, sw = Math.sin(time * 1.3 + 1) * 2; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 12, y0 + 30); ctx.lineTo(sx - 12 + sw, sy - 2); ctx.moveTo(sx + 12, y0 + 30); ctx.lineTo(sx + 12 + sw, sy - 2); ctx.stroke(); ctx.fillStyle = '#6a4a2a'; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(sx - 16 + sw, sy - 2, 32, 15, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2dca0'; ctx.font = 'bold 7.5px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MERCADER', sx + sw, sy + 5.5);
      ctx.globalAlpha = 1; }
    ctx.restore();
    // the arch and its columns, outside the clip so they slide with the wall
    ctx.save(); ctx.translate(0, MC_AY); // (the arch and the hint move with the pocket)
    ctx.save(); const aw = hw; ctx.lineCap = 'butt'; ctx.lineJoin = 'miter'; ctx.strokeStyle = '#2a2236'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(ax - aw - 7, yw); ctx.lineTo(ax - aw - 7, y0 + 5); ctx.lineTo(ax + aw + 7, y0 + 5); ctx.lineTo(ax + aw + 7, yw); ctx.stroke(); ctx.strokeStyle = '#6a607a'; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.2; for (let y = yw - 8; y > y0 + 8; y -= 12) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(ax + sd * (aw + 1), y); ctx.lineTo(ax + sd * (aw + 13), y); ctx.stroke(); } } for (let x = ax - aw; x < ax + aw; x += 14) { ctx.beginPath(); ctx.moveTo(x, y0 - 0); ctx.lineTo(x, y0 + 10); ctx.stroke(); }
    ctx.fillStyle = '#e8b84a'; ctx.strokeStyle = '#3a2208'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax - 8, y0 + 12); ctx.lineTo(ax + 8, y0 + 12); ctx.lineTo(ax + 5, y0 - 3); ctx.lineTo(ax - 5, y0 - 3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    if (MC.hint > 0 && MC.k > .9) { const hy = y0 - 6 + Math.sin(time * 5) * 5, a = Math.min(1, MC.hint / 1.5); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#4a2a06'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax - 10, hy - 14); ctx.lineTo(ax + 10, hy - 14); ctx.lineTo(ax, hy + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    for (const p of MC.puf) { const q = p.t / p.life; ctx.fillStyle = `rgba(${p.c},${(1 - q) * .8})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.6 + q), 0, 6.3); ctx.fill(); }
  }
  // ---------- when he comes and goes ----------
  function mcPuf(n) {
    mcSnd('puf'); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.random() * 30; MC.puf.push({ x: MC_AX + Math.cos(a) * r, y: MC_AY - 30 + Math.sin(a) * r * .5, vx: Math.cos(a) * 40, vy: -20 - Math.random() * 30, t: 0, life: .7 + Math.random() * .4, r: 6 + Math.random() * 8, c: i % 3 === 0 ? '200,170,255' : '230,225,240' }); }
    for (let i = 0; i < 12; i++) sparks.push({ x: MC_AX + (Math.random() - .5) * 60, y: MC_AY - 40 + (Math.random() - .5) * 30, vx: (Math.random() - .5) * 80, vy: -30 - Math.random() * 60, life: 0, max: .7, col: [255, 210, 90] });
  }
  function merchUpdate(dt) {
    document.body.classList.toggle('merchOn', mode === 'dungeon' && MC.on);
    if (MC.hint > 0) MC.hint -= dt;
    for (let i = MC.puf.length - 1; i >= 0; i--) { const p = MC.puf[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; if (p.t > p.life) MC.puf.splice(i, 1); }
    const want = mode === 'dungeon' && calm && !cine && !trans && state === 'play' && !arena && !(typeof endless !== 'undefined' && endless);
    if (mode !== 'dungeon') { MC.on = false; MC.k = 0; MC.wait = 0; MC.open = false; return; }
    if (want && !MC.on) { MC.wait += dt; if (MC.wait > 1.1) { MC.on = true; MC.wait = 0; mcPuf(14); mcSnd('open'); } }
    else if (!want && MC.on) { MC.on = false; MC.wait = 0; mcPuf(16); if (MC.open) mcClose(true); } else if (!want) MC.wait = 0;
    MC.k = MC.on ? Math.min(1, MC.k + dt / .8) : Math.max(0, MC.k - dt / .3); MC.t += dt;
    // the carpet is part of the floor (the wall opens): the market opens only while you stand on it
    if (grid[MC_ROW]) { const walk = MC.on && MC.k > .5 ? 0 : 1; for (let c = MC_C0; c <= MC_C1; c++) grid[MC_ROW][c] = walk; }
    if (MC.k < .5 && dragon.y < MC_AY + 30 && dragon.x > MC_AX - 40 && dragon.x < MC_AX + 40) dragon.y = MC_AY + 40;
    const onRug = Math.abs(dragon.x - MC_AX) < 28 && dragon.y < MC_AY + 31 && !editOn;
    if (MC.on && MC.k > .95 && !MC.open && !shopOpen && !restAsk) { if (MC.cool) { if (!onRug) MC.cool = false; } else if (onRug && !dragon.dead) mcOpen(); }
  }
  // ---------- the panel ----------
  const mcCss = document.createElement('style');
  mcCss.textContent = `
    body.merchOn #almBtn, body.merchOn #atkBtn, body.merchOn #intBtn { display: none !important }
    #mcPanel { position: fixed; inset: 0; z-index: 70; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 38%, rgba(60,28,100,.82), rgba(4,2,10,.95)); font-family: Georgia, 'Times New Roman', serif; animation: mcFade .35s both }
    @keyframes mcFade { from { opacity: 0 } to { opacity: 1 } }
    @keyframes mcRise { 0% { transform: translateY(46px) scale(.94); opacity: 0 } 60% { transform: translateY(-4px) scale(1.01); opacity: 1 } 100% { transform: none } }
    @keyframes mcSwing { 0%, 100% { transform: rotate(-2.2deg) } 50% { transform: rotate(2.2deg) } }
    @keyframes mcFlame { 0%, 100% { transform: scale(1, 1) } 40% { transform: scale(.85, 1.18) } 70% { transform: scale(1.1, .92) } }
    @keyframes mcShine { 0% { left: -40% } 55%, 100% { left: 130% } }
    #mcBox { position: relative; width: min(392px, 98vw); max-height: 98vh; overflow: auto; padding: 14px 10px 12px; border-radius: 20px; color: #f3e9d4; background: linear-gradient(180deg, #2f1f52 0%, #1d1236 50%, #120a24 100%); border: 3px solid #c8962e; box-shadow: 0 0 0 2px #3a2208, 0 0 0 6px rgba(200,150,46,.25), 0 14px 60px rgba(0,0,0,.75), inset 0 0 50px rgba(130,90,220,.2); animation: mcRise .5s cubic-bezier(.2,.9,.3,1) both }
    #mcFx { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; border-radius: 17px; z-index: 0 }
    #mcBox > *:not(#mcFx):not(.mcCorner) { position: relative; z-index: 1 }
    .mcCorner { position: absolute; width: 22px; height: 22px; z-index: 2; pointer-events: none; border: 2px solid #e8b84a; opacity: .9 }
    .mcCorner.tl { top: 5px; left: 5px; border-right: 0; border-bottom: 0; border-top-left-radius: 14px } .mcCorner.tr { top: 5px; right: 5px; border-left: 0; border-bottom: 0; border-top-right-radius: 14px }
    .mcCorner.bl { bottom: 5px; left: 5px; border-right: 0; border-top: 0; border-bottom-left-radius: 14px } .mcCorner.br { bottom: 5px; right: 5px; border-left: 0; border-top: 0; border-bottom-right-radius: 14px }
    #mcHead { display: flex; align-items: center; justify-content: center; gap: 10px }
    #mcHead .orn { color: #e8b84a; font-size: 13px; opacity: .85; text-shadow: 0 0 8px rgba(255,180,60,.6) }
    #mcTitle { text-align: center; font-size: 20px; font-style: italic; letter-spacing: .05em; background: linear-gradient(180deg, #fff2c0, #e8b84a 55%, #b8791e); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 3px rgba(0,0,0,.8)) }
    #mcSub { text-align: center; font-size: 9.5px; opacity: .65; margin: 1px 0 4px; letter-spacing: .22em; color: #d8c0ff }
    #mcDiv { height: 10px; margin: 0 22px 8px; background: linear-gradient(90deg, transparent, #c8962e 20%, #c8962e 80%, transparent) center / 100% 1px no-repeat; position: relative }
    #mcDiv::after { content: '◆'; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -52%); font-size: 9px; color: #e8b84a; background: #1d1236; padding: 0 6px }
    #mcX { position: absolute; top: 9px; right: 11px; z-index: 5; width: 26px; height: 26px; border-radius: 50%; border: 1.5px solid #b8892e; background: rgba(20,10,40,.8); color: #ffd98a; font: bold 13px system-ui; cursor: pointer; line-height: 1 }
    #mcSay { position: relative; margin: 2px 8px 13px; padding: 9px 12px; min-height: 38px; border-radius: 14px; background: linear-gradient(180deg, #f2e8cc, #e2d3aa); color: #2a1a0a; font-size: 13px; font-style: italic; line-height: 1.35; box-shadow: 0 4px 12px rgba(0,0,0,.55), inset 0 0 0 1.5px rgba(120,80,20,.35) }
    #mcSay::after { content: ''; position: absolute; left: 50%; bottom: -9px; margin-left: -9px; border: 9px solid transparent; border-top-color: #e2d3aa; border-bottom: 0 }
    #mcRow { display: flex; gap: 6px; align-items: stretch }
    #mcTabs { display: flex; gap: 6px; margin: 0 8px 10px }
    .mcTab { flex: 1; padding: 8px 4px; border-radius: 10px 10px 4px 4px; border: 2px solid #1a0e06; background: linear-gradient(180deg, #6a4220, #3a2210); color: #d8c8a0; font: bold 12px Georgia, serif; cursor: pointer; box-shadow: 0 3px 0 #1a0e06; text-shadow: 0 1px 1px rgba(0,0,0,.8); opacity: .75 }
    .mcTab.on { background: linear-gradient(180deg, #e8b84a, #a8721a); color: #2a1608; opacity: 1; text-shadow: 0 1px 0 rgba(255,255,255,.4); transform: translateY(-1px) }
    #mcBack { flex: 1; display: none; grid-template-columns: 1fr 1fr; gap: 20px 10px; padding: 18px 6px 8px; align-content: start; border-radius: 10px; background: repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 2px, transparent 2px 22px), linear-gradient(180deg, #3a2412, #281608); box-shadow: inset 0 0 22px rgba(0,0,0,.6), 0 0 0 2px #1a0e06 }
    .mcPlaque { position: relative; border: 2px solid #1a0e06; border-radius: 8px; padding: 12px 2px 8px; text-align: center; color: #fff0cc; font-size: 11.5px; font-weight: bold; cursor: pointer; transform-origin: 50% -10px; animation: mcSwing 4.2s ease-in-out infinite;
      background: radial-gradient(circle at 9px 9px, #d8c8a0 0 2px, transparent 3px), radial-gradient(circle at calc(100% - 9px) 9px, #d8c8a0 0 2px, transparent 3px), repeating-linear-gradient(90deg, rgba(0,0,0,.07) 0 2px, transparent 2px 7px), linear-gradient(180deg, #9a6a3a, #6a4220); box-shadow: 0 3px 0 #2a1608, 0 6px 12px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.25), inset 0 -2px 0 rgba(0,0,0,.2); user-select: none; text-shadow: 0 -1px 0 rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.12) }
    .mcPlaque:nth-child(2) { animation-delay: -1.4s } .mcPlaque:nth-child(3) { animation-delay: -2.8s }
    .mcPlaque::before, .mcPlaque::after { content: ''; position: absolute; top: -13px; width: 2px; height: 13px; background: repeating-linear-gradient(180deg, #b8a878 0 3px, #6a5a38 3px 5px) }
    .mcPlaque::before { left: 14px } .mcPlaque::after { right: 14px }
    .mcPlaque:active { animation-play-state: paused; filter: brightness(1.15) }
    .mcPlaque .ic { display: block; font-size: 28px; line-height: 1.15; filter: drop-shadow(0 2px 2px rgba(0,0,0,.7)) }
    .mcPlaque.lock { filter: grayscale(.9) brightness(.62); cursor: default; animation: none }
    .mcPlaque small { display: block; font-size: 8px; opacity: .85; font-weight: normal; margin-top: 1px }
    #mcMid { width: 114px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; border-radius: 10px; overflow: hidden; box-shadow: inset 0 0 14px rgba(0,0,0,.7), 0 0 0 2px #3a2208 }
    #mcCv { width: 114px; height: 152px; display: block }
    #mcRight { flex: 1; position: relative; padding: 6px 5px 0; min-height: 176px }
    #mcCounterTop { position: absolute; inset: 0; border-radius: 8px; border: 2px solid #1a0e06; background: linear-gradient(180deg, #5a2a8a 0 22px, #8a5a30 22px, #5a3a1c 100%); box-shadow: inset 0 0 20px rgba(0,0,0,.5), 0 4px 12px rgba(0,0,0,.55); z-index: 0 }
    #mcCounterTop::before { content: ''; position: absolute; inset: 22px 0 0; border-radius: 0 0 6px 6px; background: repeating-linear-gradient(180deg, rgba(0,0,0,.18) 0 1px, transparent 1px 15px), repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 3px, transparent 3px 9px) }
    #mcCounterTop::after { content: ''; position: absolute; left: 0; right: 0; top: 16px; height: 9px; background: repeating-linear-gradient(90deg, #e8b84a 0 5px, #a8721a 5px 6px, transparent 6px 11px); clip-path: polygon(0 0, 100% 0, 100% 40%, 0 100%); opacity: .9 }
    .mcCandle { position: absolute; right: 9px; top: -8px; width: 8px; height: 17px; border-radius: 2px; background: linear-gradient(90deg, #d8cdb0, #fff2d8, #c8bc9c); z-index: 3; box-shadow: 0 0 16px rgba(255,190,80,.5) }
    .mcCandle::before { content: ''; position: absolute; left: 50%; top: -11px; margin-left: -3.5px; width: 7px; height: 11px; border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%; background: radial-gradient(ellipse at 50% 75%, #fff8c8, #ffb03a 55%, rgba(255,120,20,0)); animation: mcFlame .45s infinite ease-in-out; transform-origin: 50% 100% }
    #mcGoods { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 3px; padding: 24px 4px 12px }
    .mcGood { position: relative; display: flex; align-items: center; gap: 8px; padding: 3px 5px 3px 4px; border-radius: 10px; cursor: pointer; border: 1.5px solid transparent; transition: background .15s, border-color .15s }
    .mcGood.sel { background: linear-gradient(90deg, rgba(255,220,130,.2), rgba(255,220,130,.04)); border-color: rgba(255,220,130,.75); box-shadow: 0 0 14px rgba(255,200,90,.25) }
    .mcOrb { position: relative; flex: none; width: 38px; height: 38px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; margin-bottom: 5px; animation: mcFloat 2.6s ease-in-out infinite }
    .mcOrb::before { content: ''; position: absolute; bottom: -9px; left: -4px; right: -4px; height: 12px; border-radius: 50%; background: radial-gradient(ellipse at 50% 30%, #8a3aaa, #3a1456 70%); border: 1px solid #e8b84a; z-index: -1; box-shadow: 0 3px 4px rgba(0,0,0,.5) }
    .mcOrb::after { content: ''; position: absolute; top: 5px; left: 8px; width: 11px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.45); transform: rotate(-30deg) }
    @keyframes mcFloat { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
    .mcGood .nm { font-size: 11px; font-weight: bold; line-height: 1.15; color: #fff2d0; text-shadow: 0 1px 2px rgba(0,0,0,.9) }
    .mcTag { display: inline-block; margin-top: 3px; padding: 1px 7px 1px 10px; border-radius: 3px 8px 8px 3px; background: linear-gradient(180deg, #f2e6c0, #d8c690); color: #3a2208; font-size: 10.5px; font-weight: bold; font-family: system-ui, sans-serif; position: relative; transform-origin: 0 50%; animation: mcSwing 3.4s ease-in-out infinite; box-shadow: 0 2px 3px rgba(0,0,0,.45) }
    .mcTag::before { content: ''; position: absolute; left: 3px; top: 50%; margin-top: -2px; width: 4px; height: 4px; border-radius: 50%; background: #5a3a1c }
    .mcGood.own { opacity: .62 } .mcGood.mystery .nm { opacity: .75; font-style: italic }
    #mcDetail { margin: 14px 8px 0; padding: 10px 12px; border-radius: 12px; background: linear-gradient(180deg, #f0e4c4, #dccba0); color: #2a1a0a; font-size: 12px; line-height: 1.42; min-height: 78px; box-shadow: 0 4px 14px rgba(0,0,0,.5), inset 0 0 0 1.5px rgba(120,80,20,.4); position: relative }
    #mcDetail::before, #mcDetail::after { content: '✦'; position: absolute; color: rgba(160,100,20,.55); font-size: 10px }
    #mcDetail::before { top: 3px; left: 6px } #mcDetail::after { bottom: 3px; right: 6px }
    #mcDetail b { font-size: 13px; color: #5a2a0a } #mcDetail i { display: block; margin-top: 4px; color: #6a4a2a; font-size: 11px }
    #mcFoot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 11px 8px 0 }
    #mcGold { padding: 5px 11px; border-radius: 999px; background: rgba(0,0,0,.45); border: 1.5px solid #b8892e; font-family: system-ui, sans-serif; font-weight: bold; font-size: 13px; color: #ffe08a; box-shadow: inset 0 0 8px rgba(0,0,0,.6) }
    #mcBuy { position: relative; overflow: hidden; padding: 8px 14px; border-radius: 999px; border: 2px solid #ffd98a; background: linear-gradient(180deg, #e8a030, #a85a10); color: #fff6dc; font: bold 13px system-ui, sans-serif; cursor: pointer; box-shadow: 0 3px 0 #4a2606, 0 6px 14px rgba(0,0,0,.5); text-shadow: 0 1px 2px rgba(0,0,0,.6) }
    #mcBuy::after { content: ''; position: absolute; top: 0; bottom: 0; width: 30%; left: -40%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.5), transparent); animation: mcShine 2.8s infinite }
    #mcBuy:disabled { opacity: .45; filter: grayscale(.7); cursor: default } #mcBuy:disabled::after { display: none }
    #mcClose { padding: 8px 13px; border-radius: 999px; border: 2px solid #9a86c8; background: linear-gradient(180deg, #3a2a5c, #241840); color: #e8dcff; font: bold 13px system-ui, sans-serif; cursor: pointer }`;
  document.head.appendChild(mcCss);
  const mcEl = document.createElement('div'); mcEl.id = 'mcPanel';
  mcEl.innerHTML = `<div id="mcBox"><canvas id="mcFx"></canvas><i class="mcCorner tl"></i><i class="mcCorner tr"></i><i class="mcCorner bl"></i><i class="mcCorner br"></i><button id="mcX">✕</button>
    <div id="mcHead"><span class="orn">❖</span><div id="mcTitle">El Mercader Misterioso</div><span class="orn">❖</span></div><div id="mcSub">LO QUE NO SE VENDE EN OTROS LADOS</div><div id="mcDiv"></div><div id="mcSay"></div>
    <div id="mcTabs"><button class="mcTab on" data-t="shop">⚔️ Habilidades</button><button class="mcTab" data-t="back">🪑 Decoraciones</button></div>
    <div id="mcRow"><div id="mcMid"><canvas id="mcCv" width="228" height="304"></canvas></div><div id="mcRight"><div id="mcCounterTop"></div><div class="mcCandle"></div><div id="mcGoods"></div></div><div id="mcBack"></div></div>
    <div id="mcDetail"></div><div id="mcFoot"><span id="mcGold">🪙 0</span><span style="display:flex;gap:8px"><button id="mcBuy">Comprar</button><button id="mcClose">Cerrar</button></span></div></div>`;
  document.body.appendChild(mcEl);
  const mcSay = mcEl.querySelector('#mcSay'), mcLeft = mcEl.querySelector('#mcBack'), mcBack = mcLeft, mcGoods = mcEl.querySelector('#mcGoods'), mcDetail = mcEl.querySelector('#mcDetail'), mcBuy = mcEl.querySelector('#mcBuy'), mcGold = mcEl.querySelector('#mcGold'), mcCv = mcEl.querySelector('#mcCv'), mcCtx = mcCv.getContext('2d'), mcFx = mcEl.querySelector('#mcFx'), mcFxCtx = mcFx.getContext('2d'), mcBox = mcEl.querySelector('#mcBox'), mcMid = mcEl.querySelector('#mcMid');
  const mcMotes = Array.from({ length: 34 }, (_, i) => ({ x: Math.random(), y: Math.random(), v: .015 + Math.random() * .03, ph: Math.random() * 6.3, r: .8 + Math.random() * 1.8, c: i % 3 === 0 ? '200,170,255' : '255,210,120' }));
  let mcSel = 0, mcTyper = null, mcRaf = 0, mcAsk = 0, mcSpeaking = 0;
  function mcSpeak(txt) { clearInterval(mcTyper); let i = 0; mcSay.textContent = ''; mcSpeaking = Math.min(2.8, txt.length * .035); mcTyper = setInterval(() => { i++; mcSay.textContent = txt.slice(0, i); if (i % 3 === 0) mcSnd('hi'); if (i >= txt.length) clearInterval(mcTyper); }, 26); }
  const MC_HI = ['Psst... acércate, pequeño dragón.', 'Cosas raras para bichos raros... ¿qué buscas?', 'He visto lo que hay allá abajo. Mejor compra antes.', 'Hehehe... un cliente. Qué suerte la mía.'];
  function mcGoodsRender() {
    mcGoods.innerHTML = '';
    mcItems().forEach((it, i) => { const real = it.id !== '?', own = real && !it.deco && MC_OWN(it.id), A = real ? mcInfo(it) : null, d = document.createElement('div'); d.className = 'mcGood' + (i === mcSel ? ' sel' : '') + (own ? ' own' : '') + (real ? '' : ' mystery');
      d.innerHTML = `<div class="mcOrb" style="background:radial-gradient(circle at 38% 32%, ${it.col[0]}, ${it.col[1]} 72%);box-shadow:0 0 14px ${it.col[0]}88, inset 0 -4px 6px rgba(0,0,0,.3);animation-delay:${i * .5}s">${it.ico}</div><div><div class="nm">${real ? A.name : '???'}</div>${real ? (own ? '<span class="mcTag" style="background:#bfe8b8">Tuyo ✓</span>' : `<span class="mcTag">🪙 ${it.price}${it.deco ? ' · tienes ' + deco.own[it.id] : ''}</span>`) : '<span class="mcTag" style="background:#c8b8e8">Pronto...</span>'}</div>`;
      d.addEventListener('click', () => { mcSel = i; mcAsk = 0; mcGoodsRender(); mcDetailRender(); mcSpeak(it.quip); mcSnd('hi'); }); mcGoods.appendChild(d); });
  }
  function mcSetTabQuiet() { for (const b of mcEl.querySelectorAll('.mcTab')) b.classList.toggle('on', b.dataset.t === 'shop'); mcEl.querySelector('#mcRight').style.display = ''; mcBack.style.display = 'none'; mcBuy.style.display = ''; }
  function mcDetailRender() {
    const it = mcItems()[mcSel], real = it.id !== '?', own = real && !it.deco && MC_OWN(it.id); mcGold.textContent = '🪙 ' + Math.floor(gold);
    if (!real) { mcDetail.innerHTML = '<b>???</b><br>Algo se agita bajo la tela. El mercader inclina el sombrero y no dice nada.<i>Vuelve cuando seas más fuerte.</i>'; mcBuy.disabled = true; mcBuy.textContent = 'Comprar'; return; }
    const A = mcInfo(it), parts = A.desc.split('. '), lore = parts.length > 2 ? parts.slice(-2).join('. ') : '', body = lore ? parts.slice(0, -2).join('. ') + '.' : A.desc;
    mcDetail.innerHTML = `<b>${A.ico} ${A.name}</b><br>${body}${lore ? `<i>${lore.replace(/\.?$/, '.')}</i>` : ''}`; mcBuy.disabled = own || gold < it.price; mcBuy.textContent = own ? 'Tuyo ✓' : (mcAsk && !it.deco) ? '¿Seguro? 🪙 ' + it.price : 'Comprar 🪙 ' + it.price;
  }
  mcBuy.addEventListener('click', () => {
    const it = mcItems()[mcSel]; if (it.id === '?') return;
    if (it.deco) { // a rug or table: one at a time, no questions asked
      if (gold < it.price) { mcSpeak('El oro no miente... y a ti te falta.'); mcSnd('no'); return; }
      gold -= it.price; deco.own[it.id]++; decoSave(); mcSnd('coin'); mcSpeak(it.id === 'xrug' ? ['Un tapete navideño. ¡Ho, ho, ho!', 'Verde, rojo y nieve. Muy de temporada.'][Math.floor(Math.random() * 2)] : it.id === 'tree' ? ['¡Felices fiestas! Tu mazmorra lo necesitaba.', 'Un árbol. Los héroes también tienen corazón... creo.'][Math.floor(Math.random() * 2)] : it.id === 'table' ? ['Una mesa más. ¿Para qué? Tú sabrás.', 'Buena madera, mejor precio.'] : ['Un tapete más. Tu suelo te lo agradecerá.', 'Rojo, como debe ser.'][Math.floor(Math.random() * 2)]); mcGoodsRender(); mcDetailRender(); return;
    }
    if (MC_OWN(it.id)) { mcSpeak('Ya la tienes. No seas avaro.'); return; }
    if (gold < it.price) { mcSpeak('El oro no miente... y a ti te falta.'); mcSnd('no'); return; }
    if (!mcAsk) { mcAsk = 1; mcDetailRender(); setTimeout(() => { if (mcAsk) { mcAsk = 0; mcDetailRender(); } }, 2500); return; }
    mcAsk = 0; gold -= it.price; atkOwn[it.id] = true; saveAtk(); mcSnd('coin'); say(`${ATK[it.id].ico} ¡Nueva habilidad: ${ATK[it.id].name}! Equípala en Ataques`, '#ffd34a', true);
    mcSpeak(['Hehehe... excelente elección.', 'Una compra sabia. O muy valiente.'][Math.floor(Math.random() * 2)]); mcGoodsRender(); mcDetailRender();
  });
  let mcLast = 0;
  function mcLoop(ts) {
    if (!MC.open) return; if (ts - mcLast < 30) { mcRaf = requestAnimationFrame(mcLoop); return; } const dtm = Math.min(.1, (ts - mcLast) / 1000); mcLast = ts; const t = ts / 1000; mcSpeaking = Math.max(0, mcSpeaking - dtm); // (the panel is drawn at 30 fps: it is a still scene and the phone has less to do)
    // the little scene behind the merchant: drapes, a shelf of jars and a swinging lantern
    const Hc = Math.max(152, mcMid.clientHeight || 152), s1 = Math.round(Hc * .3), s2 = Math.round(Hc * .55); if (mcCv.height !== Hc * 2) { mcCv.height = Hc * 2; mcCv.style.height = Hc + 'px'; }
    mcCtx.setTransform(2, 0, 0, 2, 0, 0); mcCtx.clearRect(0, 0, 114, Hc); const bg = mcCtx.createLinearGradient(0, 0, 0, Hc); bg.addColorStop(0, '#34205a'); bg.addColorStop(1, '#170d2c'); mcCtx.fillStyle = bg; mcCtx.fillRect(0, 0, 114, Hc);
    mcCtx.strokeStyle = 'rgba(255,255,255,.05)'; mcCtx.lineWidth = 1; for (let y = 8; y < Hc - 2; y += 12) { mcCtx.beginPath(); mcCtx.moveTo(0, y); mcCtx.lineTo(114, y); mcCtx.stroke(); }
    mcCtx.fillStyle = '#5a3a22'; mcCtx.fillRect(14, s1, 86, 4); mcCtx.fillStyle = '#3a2412'; mcCtx.fillRect(14, s1 + 4, 86, 2); mcCtx.fillRect(14, s2, 86, 4);
    for (const [x, y, col, h] of [[22, s1, '#e85a6a', 12], [34, s1, '#6ae88a', 14], [88, s1, '#7ad0ff', 12], [76, s1, '#e8d34a', 10], [24, s2, '#c88aff', 12], [92, s2, '#ff9a5a', 13]]) { mcCtx.fillStyle = col; mcCtx.strokeStyle = '#1a0e06'; mcCtx.lineWidth = 1; mcCtx.beginPath(); mcCtx.roundRect(x - 4, y - h, 8, h, 2.5); mcCtx.fill(); mcCtx.stroke(); mcCtx.fillStyle = '#d8c8a0'; mcCtx.fillRect(x - 2, y - h - 3, 4, 3); }
    for (const sd of [0, 1]) { const x0 = sd ? 114 : 0, dir = sd ? -1 : 1; const dg = mcCtx.createLinearGradient(x0, 0, x0 + dir * 22, 0); dg.addColorStop(0, '#5a1e6a'); dg.addColorStop(1, '#2a0e3a'); mcCtx.fillStyle = dg; mcCtx.beginPath(); mcCtx.moveTo(x0, 0); mcCtx.lineTo(x0 + dir * 24, 0); mcCtx.quadraticCurveTo(x0 + dir * 14, Hc * .4, x0 + dir * 22, Hc); mcCtx.lineTo(x0, Hc); mcCtx.closePath(); mcCtx.fill(); mcCtx.strokeStyle = 'rgba(232,184,74,.55)'; mcCtx.lineWidth = 1.4; mcCtx.stroke(); }
    const sw = Math.sin(t * 1.6) * 3, lx = 57 + sw, ly = 22; mcCtx.strokeStyle = '#2a1a10'; mcCtx.lineWidth = 1; mcCtx.beginPath(); mcCtx.moveTo(57, 0); mcCtx.lineTo(lx, ly - 7); mcCtx.stroke(); const lg = mcCtx.createRadialGradient(lx, ly, 1, lx, ly, 46); lg.addColorStop(0, 'rgba(255,190,90,.55)'); lg.addColorStop(1, 'rgba(255,190,90,0)'); mcCtx.fillStyle = lg; mcCtx.fillRect(0, 0, 114, 100); mcCtx.fillStyle = '#ffd26a'; mcCtx.strokeStyle = '#3a2208'; mcCtx.beginPath(); mcCtx.roundRect(lx - 4, ly - 7, 8, 12, 2); mcCtx.fill(); mcCtx.stroke(); mcCtx.fillStyle = '#3a2208'; mcCtx.fillRect(lx - 5, ly - 9, 10, 3);
    mcDrawMerchant(mcCtx, 57, Hc - 15, t, { s: 1.12, talk: mcSpeaking > 0 }); mcCtx.fillStyle = '#5a3a22'; mcCtx.strokeStyle = '#1a0e06'; mcCtx.lineWidth = 1.5; mcCtx.beginPath(); mcCtx.roundRect(-2, Hc - 17, 118, 20, 3); mcCtx.fill(); mcCtx.stroke(); mcCtx.fillStyle = '#8a5a34'; mcCtx.fillRect(0, Hc - 17, 114, 5);
    // golden dust floating over the whole panel
    const W = mcBox.offsetWidth, H = mcBox.offsetHeight; if (mcFx.width !== W || mcFx.height !== H) { mcFx.width = W; mcFx.height = H; } mcFxCtx.clearRect(0, 0, W, H);
    for (const m of mcMotes) { m.y -= m.v * dtm; if (m.y < -.02) { m.y = 1.02; m.x = Math.random(); } const px = (m.x + Math.sin(t * .6 + m.ph) * .02) * W, py = m.y * H, a = .35 + .35 * Math.sin(t * 2 + m.ph); mcFxCtx.fillStyle = `rgba(${m.c},${a})`; mcFxCtx.beginPath(); mcFxCtx.arc(px, py, m.r, 0, 6.3); mcFxCtx.fill(); }
    mcRaf = requestAnimationFrame(mcLoop);
  }
  let mcTab = 'shop';
  function mcSetTab(t) { mcTab = t; mcSel = 0; mcAsk = 0; for (const b of mcEl.querySelectorAll('.mcTab')) b.classList.toggle('on', b.dataset.t === t); mcGoodsRender(); mcDetailRender(); mcSpeak(t === 'back' ? 'Un toque de estilo para tu guarida... ¿cómo vive un dragón sin alfombra?' : 'Mira, mira, toca. Todo está a la venta... menos yo.'); }
  for (const b of mcEl.querySelectorAll('.mcTab')) b.addEventListener('click', () => { if (mcTab !== b.dataset.t) { mcSnd('hi'); mcSetTab(b.dataset.t); } });
  function mcOpen() { if (MC.open) return;
    resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); MC.open = true; shopOpen = true; mcSel = 0; mcAsk = 0; mcTab = 'shop'; mcGoodsRender(); mcSetTabQuiet(); mcDetailRender(); mcEl.style.display = 'flex'; mcSpeak(MC_HI[Math.floor(Math.random() * MC_HI.length)]); mcRaf = requestAnimationFrame(mcLoop); }
  function mcClose(quiet) { if (!MC.open) return; MC.open = false; mcEl.style.display = 'none'; shopOpen = false; clearInterval(mcTyper); cancelAnimationFrame(mcRaf); MC.cool = true; if (!quiet) say('El mercader susurra: «Vuelve cuando quieras...»', '#c8b8e8', false); }
  mcEl.querySelector('#mcClose').addEventListener('click', () => mcClose(false)); mcEl.querySelector('#mcX').addEventListener('click', () => mcClose(false));
  mcEl.addEventListener('click', e => { if (e.target === mcEl) mcClose(false); });
