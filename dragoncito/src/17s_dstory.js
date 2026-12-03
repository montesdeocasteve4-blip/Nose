  // ===== Dungeon Story: the first steps of the dragon. An egg in a dark, empty room... Crack! The base dragon (20 life, a tiny flame, no skills, no minis, no goblin) meets a beginner "player" =====
  const DS_MAP = [
    '#############',
    '#.........###',
    '#.........###',
    '#............',
    '#............',
    '#............',
    '#.........###',
    '#############',
  ];
  const DS_EX = 1.7 * 32, DS_EY = 4.55 * 32, DS_HATCH = 6.6, DS_FOE_X = 12.1 * 32, DS_FOE_Y = 4.55 * 32, DS_PX = 12.15 * 32, DS_PY = 4.5 * 32;
  const DS_CRACKS = [[[0, -4], [-3, -9], [1, -13], [-2, -18]], [[0, -4], [4, -8], [2, -12], [5, -16]], [[-3, -9], [-8, -10], [-11, -6]], [[4, -8], [9, -9], [11, -4]], [[1, -13], [-4, -15], [-7, -12]], [[2, -12], [7, -14], [9, -11]]];
  const DS_THUDS = [1.8, 3.3, 4.5, 5.3, 5.9];
  const DS_SHARDS = Array.from({ length: 9 }, (_, i) => ({ a: i / 9 * 6.283 + hash(i, 4) * .6, r: 14 + hash(i, 5) * 22, s: 3 + hash(i, 6) * 4, rot: hash(i, 7) * 6.283 }));
  const dsPiece = (i) => { const n = 5 + (i % 2), pts = []; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + hash(i, 11 + k) * .5, r = (.6 + hash(i, 21 + k) * .6); pts.push([Math.cos(a) * r, Math.sin(a) * r * .7]); } return pts; };
  function dsShards() { // the moment it breaks: the shell splits into big pieces that fly out (they fade away; the broken shell below stays)
    const out = []; for (let i = 0; i < 7; i++) { const a = -.5 + i / 7 * 6.283 + hash(i, 5) * .4, sp = 60 + hash(i, 6) * 80; out.push({ x: DS_EX + Math.cos(a) * 6, y: DS_EY - 6 + Math.sin(a) * 4, z: 8 + hash(i, 8) * 16, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .55, vz: 110 + hash(i, 9) * 70, rot: hash(i, 10) * 6.283, vr: (hash(i, 12) - .5) * 12, sz: 6 + hash(i, 13) * 5, pts: dsPiece(i), b: 0, age: 0 }); }
    return out; }
  // the cracks of the egg: thin, jagged lines that branch (like a real shell), growing with each knock; each is [x, y, ...] in egg coordinates
  const DS_CRK = (() => { const out = []; const grow = (x, y, a, len, depth, id) => { const pts = [[x, y]]; let cx = x, cy = y, ca = a; const n = Math.max(3, Math.round(len / 3)); for (let k = 0; k < n; k++) { ca += (hash(id, k * 3 + depth) - .5) * 1.1; cx += Math.cos(ca) * 3.2; cy += Math.sin(ca) * 3.2; pts.push([cx, cy]); if (depth < 2 && k > 1 && hash(id, k * 7 + 5) < .28) grow(cx, cy, ca + (hash(id, k) < .5 ? -.9 : .9), len * .5, depth + 1, id * 10 + k); } out.push({ pts, depth }); }; grow(0, -13, -1.7, 22, 0, 1); grow(2, -12, -.45, 20, 0, 2); grow(-2, -13, -2.75, 18, 0, 3); grow(1, -19, -1.15, 12, 0, 4); grow(0, -9, .5, 12, 0, 5); return out; })();
  const dsOn = () => mode === 'dstory';
  const dsAny = () => mode === 'dstory' || mode === 'dstown' || mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp' || mode === 'dtavern' || mode === 'dbarracks' || mode === 'dguild' || mode === 'dshop';
  const dsSmall = () => mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp' || mode === 'dstown' || mode === 'dtavern' || mode === 'dbarracks' || mode === 'dguild'; // the dragon is a bit smaller (a little bigger than the swordsmen) in the town and its dungeons
  const dsDisg = () => mode === 'dstown' || mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp' || mode === 'dtavern' || mode === 'dbarracks' || mode === 'dguild' || mode === 'dshop'; // where the dragon wears the detective's suit // the two places of this mode share the base dragon
  const DS_FIRE_PCT = 25, dsStamina = () => (1 + DS.fire * DS_FIRE_PCT / 100) * (1 + .03 * ((DS.dl || 1) - 1)); // (each level of yours adds 3% stamina too) // each Orbe de fuego: +25% stamina (a first taste of the items to come)
  // what is saved: whether the hero was beaten and the torch picked up, and where the torch hangs
  let DS = { meal: false, clawSeen: false, exam: 'pending', clr: {}, topx: 0, pot: { r: 0, g: 0 }, wp: {}, eq: {}, th: {}, dl: 1, dx: 0, kept: {}, guild: [], drunk: [], beers: 0, kills: 0, mdone: 0, hrank: 'F', hero: false, miss: [], sword: false, sx: -1, sy: -1, fire: 0, orbs: 0, raids: 0, done: false, have: false, tx: -1, ty: -1, ann: false };
  try { const o = JSON.parse(localStorage.getItem(SK('dstory')) || 'null'); if (o) DS = { meal: !!o.meal, clawSeen: !!o.clawSeen, exam: o.exam === 'passed' || (o.hero && o.exam === undefined) ? 'passed' : 'pending', clr: o.clr && typeof o.clr === 'object' ? Object.fromEntries(Object.keys(o.clr).filter(k => o.clr[k]).map(k => [k, true])) : {}, topx: Math.max(0, +o.topx || 0), pot: { r: Math.max(0, Math.min(3, o.pot && o.pot.r | 0)), g: Math.max(0, Math.min(3, o.pot && o.pot.g | 0)) }, wp: o.wp && typeof o.wp === 'object' ? Object.fromEntries(Object.keys(o.wp).filter(k => o.wp[k]).slice(0, 4).map(k => [k, true])) : {}, eq: o.eq && typeof o.eq === 'object' ? Object.fromEntries(Object.entries(o.eq).filter(([k, v]) => typeof v === 'string')) : {}, th: o.th && typeof o.th === 'object' ? Object.fromEntries(Object.entries(o.th).filter(([k, v]) => v && typeof v === 'object').map(([k, v]) => [k, { lv: Math.max(1, Math.min(30, v.lv | 0 || 1)), xp: Math.max(0, +v.xp || 0) }])) : {}, dl: Math.max(1, Math.min(100, o.dl | 0 || 1)), dx: Math.max(0, +o.dx || 0), kept: o.kept && typeof o.kept === 'object' ? Object.fromEntries(Object.entries(o.kept).filter(([k, v]) => v && typeof v === 'object').map(([k, v]) => [k, { lv: Math.max(1, Math.min(100, v.lv | 0 || 1)), xp: Math.max(0, +v.xp || 0), spar: Math.max(0, Math.min(2, v.spar | 0)), tr: Math.max(0, +v.tr || 0) }])) : {}, guild: Array.isArray(o.guild) ? o.guild.slice(0, 3).filter(x => x && typeof x.id === 'string').map(x => ({ id: x.id, lv: Math.max(1, Math.min(100, x.lv | 0 || 1)), xp: Math.max(0, +x.xp || 0), spar: Math.max(0, Math.min(2, x.spar | 0)), tr: Math.max(0, +x.tr || 0) })) : [], drunk: Array.isArray(o.drunk) ? o.drunk.filter(x => typeof x === 'string') : [], beers: Math.max(0, o.beers | 0), kills: Math.max(0, o.kills | 0), mdone: Math.max(0, o.mdone | 0), hrank: typeof o.hrank === 'string' ? o.hrank : 'F', hero: !!o.hero, miss: Array.isArray(o.miss) ? o.miss.filter(x => typeof x === 'string').slice(0, 5) : [], sword: !!o.sword, sx: Number.isInteger(o.sx) ? o.sx : -1, sy: Number.isInteger(o.sy) ? o.sy : -1, fire: Math.max(0, o.fire | 0), orbs: Math.max(0, o.orbs | 0), raids: Math.max(0, o.raids | 0), ann: !!o.ann, done: !!o.done, have: !!o.have, tx: Number.isInteger(o.tx) ? o.tx : -1, ty: Number.isInteger(o.ty) ? o.ty : -1 }; } catch (e) {}
  const dsSave = () => { try { localStorage.setItem(SK('dstory'), JSON.stringify(DS)); } catch (e) {} };
  function dsSnd(kind) {
    try {
      const ac = music.ac; if (!ac || ac.state !== 'running' || cfg.sfx === false) return; const t = ac.currentTime + .005, out = music.fx || ac.destination;
      const tone = (type, f0, f1, dur, vol, dl) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + (dl || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + (dl || 0) + dur); g.gain.setValueAtTime(vol, t + (dl || 0)); g.gain.exponentialRampToValueAtTime(.001, t + (dl || 0) + dur); o.connect(g); g.connect(out); o.start(t + (dl || 0)); o.stop(t + (dl || 0) + dur + .05); };
      const noise = (dur, vol, f0, f1, type) => { const nb = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = nb.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 2); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(out); s.start(t); };
      if (kind === 'thud') { tone('sine', 120, 55, .22, .35); noise(.12, .12, 900, 300, 'lowpass'); }
      else if (kind === 'crack') { noise(.5, .5, 4000, 600); tone('square', 260, 60, .35, .18); tone('sine', 90, 30, .9, .5); }
      else if (kind === 'chirp') { tone('triangle', 700, 1500, .16, .14); tone('triangle', 1100, 1700, .12, .1, .17); }
      else if (kind === 'step') { noise(.06, .08, 500, 200, 'lowpass'); }
      else if (kind === 'swish') { noise(.14, .18, 2500, 700); }
      else if (kind === 'bonk') { tone('square', 200, 90, .12, .12); noise(.08, .1, 1200, 400); }
      else if (kind === 'warn') { tone('sine', 380, 700, .4, .08); }
      else if (kind === 'poof') { noise(.35, .2, 3000, 500); tone('triangle', 900, 200, .3, .08); }
    } catch (e) {}
  }
  function dsWoodSword(c, sc) { // a wooden sword, pointing up (drawn with the hilt at the bottom)
    c.save(); c.scale(sc, sc);
    c.fillStyle = '#6a4220'; c.fillRect(-1.6, 3, 3.2, 8); c.fillStyle = '#4a2c12'; c.fillRect(-1.6, 9, 3.2, 1.6); c.beginPath(); c.arc(0, 11.4, 2, 0, 6.3); c.fill();
    c.fillStyle = '#8a5a30'; c.strokeStyle = '#3a2208'; c.lineWidth = .7; c.beginPath(); c.roundRect(-6, 1.2, 12, 3, 1.2); c.fill(); c.stroke();
    const bg = c.createLinearGradient(-2.4, 0, 2.4, 0); bg.addColorStop(0, '#d8b283'); bg.addColorStop(.5, '#e6c898'); bg.addColorStop(1, '#b8895a'); c.fillStyle = bg; c.beginPath(); c.moveTo(-2.6, 1.2); c.lineTo(-2.4, -12); c.lineTo(0, -15); c.lineTo(2.4, -12); c.lineTo(2.6, 1.2); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(90,55,20,.45)'; c.lineWidth = .5; for (const gy of [-9, -4, 0]) { c.beginPath(); c.moveTo(-1.6, gy); c.lineTo(1.2, gy - 1.6); c.stroke(); } c.restore();
  }
  function dsEnter() { // the base dragon: nothing from the main game follows it in
    if (!realBackup) realBackup = { up: { ...up }, maxHp: dragon.maxHp }; // (also keeps the level from being saved while this lasts; leaving gives it back)
    for (const k in up) up[k] = 0; setLevel(1); dsDragonApply(true); dragon.dead = false;
    minions = []; goblinUnlocked = false; goblinRaid = null;
    dragon.x = DS_EX; dragon.y = DS_EY; dragon.vx = dragon.vy = 0; dragon.fadeIn = undefined; dragon.face = 1; dragon.dirX = 1; dragon.dirY = 0;
    const S = city.ds = { sh: [], pk: 0, t: 0, thud: 0, hatched: false, flash: 0, txt: 0, hs: -1, foe: null, scene: false, fight: false, over: false, place: false, torch: null, won: false, lit: false };
    torches = []; dsRehang();
    if (DS.done) { dragon.x = 6.4 * 32; dragon.y = 4.55 * 32; S.hatched = true; S.t = 99; S.lit = true; S.over = true; dragon.hidden = false; return; } // the story was already told: just the room
    dragon.hidden = true; cine = { t: 0, x: DS_EX + 40, y: DS_EY - 24, len: 999 };
  }
  function dsRehang() { torches = torches.filter(t => !t.ds); if (DS.tx >= 0) torches.push({ x: DS.tx * 32 + 16, y: DS.ty * 32 + 17, lit: true, t: Math.random() * 6, ds: true }); }
  // ---------- the "player": a beginner with a wooden sword, no armor and a torch ----------
  const DS_SCRIPT = [ // [seconds since he appears, what happens]
    [.6, 'say', '¿Cómo se juega este juego?'], [3.4, 'hold'], [4.2, 'swing'], [5.0, 'say', '¡Ah! ¡Este botón sirve para atacar!'], [7.4, 'say', '¿Y este?'], [8.0, 'dash'], [9.4, 'say', '...creo que sirve para correr.'], [11.4, 'go'],
  ];
  function dsSpawnFoe() {
    spawnHero('knight', DS_FOE_X, DS_FOE_Y); const h = heroes[heroes.length - 1], HP = 18;
    Object.assign(h, { dsf: true, noLoot: true, mini: true, title: ' ', r: 8, speed: 0, dmg: 0, maxHp: HP, hp: HP, face: -1, ws: 'script', wt: 0, t: 0, cdA: 1.6, cdD: 3.5, cdU: 8, sc: true, sw: 0, say: null, ex: 0, ai: dsFoeAI, drawFn: dsFoeDraw, takenFn: (hh, a) => (hh.dying || hh.sc ? 0 : a), onKill: dsFoeKill });
    city.ds.foe = h; return h;
  }
  const dsMove = (h, dx, dy) => { if (!solidAt(h.x + dx, h.y)) h.x += dx; if (!solidAt(h.x, h.y + dy)) h.y += dy; };
  function dsSay(h, txt, life) { h.say = { txt, t: 0, life: life || Math.max(1.8, txt.length * .06) }; }
  function dsFoeAI(h, dt) {
    const S = city.ds, d = dragon; h.t += dt; h.cdA -= dt; h.cdD -= dt; h.cdU -= dt; if (h.say) { h.say.t += dt; if (h.say.t > h.say.life) h.say = null; }
    if (h.ex > 0) h.ex -= dt;
    if (h.dying) { dsLoseUpdate(h, dt); return; }
    const dx = d.x - h.x, dy = d.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist;
    if (h.sc) { dsScript(h, dt); return; }
    if (d.dead) { h.sw = 0; return; }
    h.face = dx < 0 ? -1 : 1; h.wt += dt;
    switch (h.ws) {
      case 'walk': { // a beginner: wanders a bit, gets lost, comes closer
        if (h.lost > 0) { h.lost -= dt; if (h.lost <= 0) h.wt = 0; break; }
        const sway = Math.sin(h.t * 2.1) * .55, sp = 36 * (h.dash ? 1 : 1);
        dsMove(h, (ux * Math.cos(sway) - uy * Math.sin(sway)) * sp * dt, (uy * Math.cos(sway) + ux * Math.sin(sway)) * sp * dt);
        if (h.wt > 1.8 && Math.random() < dt * .35) { h.lost = .5 + Math.random() * .5; h.say = { txt: '?', t: 0, life: h.lost }; }
        if (dist < 26 && h.cdA <= 0) { h.ws = 'wind'; h.wt = 0; h.miss = Math.random() < .3; }
        else if (dist < 64 && h.cdU <= 0 && Math.random() < dt * 1.2) { h.ws = 'ultW'; h.wt = 0; dsSnd('warn'); dsSay(h, '¡¡ESTOCADA!!', .9); }
        else if (dist > 70 && h.cdD <= 0 && Math.random() < dt * 1.5) { h.ws = 'dash'; h.wt = 0; h.da = Math.atan2(uy, ux) + (Math.random() - .5) * .9; dsSnd('swish'); }
        break; }
      case 'wind': h.sw = -1.1 * Math.min(1, h.wt / .3); if (h.wt > .38) { h.ws = 'swing'; h.wt = 0; dsSnd('swish'); } break;
      case 'swing': { h.sw = -1.1 + 2.2 * Math.min(1, h.wt / .16); if (!h.hit && h.wt > .08) { h.hit = true; if (!h.miss && Math.hypot(d.x - h.x, d.y - 4 - h.y) < 30 && d.inv <= 0 && !d.fly) { hurtDragon({ x: h.x, y: h.y, dmg: 1 }); dsSnd('bonk'); burst(d.x, d.y - 6, 9, [255, 245, 210]); } } if (h.wt > .3) { h.ws = 'walk'; h.wt = 0; h.hit = false; h.sw = 0; h.cdA = 1.4 + Math.random() * .8; if (h.miss) { h.lost = .45; } } break; }
      case 'dash': { const sp = 250; dsMove(h, Math.cos(h.da) * sp * dt, Math.sin(h.da) * sp * dt); h.sw = .3; if (h.wt > .18) { h.ws = 'walk'; h.wt = 0; h.cdD = 4.5 + Math.random() * 2; h.sw = 0; if (Math.random() < .45) h.cdA = 0; else h.lost = .35; } break; }
      case 'ultW': h.sw = -1.4; if (h.wt > .9) { h.ws = 'ultS'; h.wt = 0; h.ux = ux; h.uy = uy; h.hit = false; dsSnd('swish'); } break;
      case 'ultS': { const sp = 300; dsMove(h, h.ux * sp * dt, h.uy * sp * dt); h.sw = 1.3; if (!h.hit && Math.hypot(d.x - h.x, d.y - 4 - h.y) < 22 && d.inv <= 0 && !d.fly) { h.hit = true; hurtDragon({ x: h.x, y: h.y, dmg: 3 }); dsSnd('bonk'); burst(d.x, d.y - 6, 26, [255, 230, 150]); shake = Math.max(shake, .6); } if (h.wt > .22) { h.ws = 'dizzy'; h.wt = 0; h.sw = 0; h.cdU = 11 + Math.random() * 3; } break; }
      case 'dizzy': h.sw = 0; if (h.wt > 2) { h.ws = 'walk'; h.wt = 0; h.cdA = .8; } break;
    }
  }
  function dsScript(h, dt) { // the opening scene: he is clumsy, learns the buttons one by one and finally sees the dragon
    const S = city.ds, d = dragon; h.hs = (h.hs || 0) + dt; h.face = -1;
    for (const [at, kind, txt] of DS_SCRIPT) if (h.hs >= at && !(h.done || (h.done = {}))[at]) { h.done[at] = true;
      if (kind === 'say') dsSay(h, txt, 2.4);
      else if (kind === 'swing') h.act = { k: 'swing', t: 0 };
      else if (kind === 'dash') { h.act = { k: 'dash', t: 0 }; dsSnd('swish'); }
      else if (kind === 'go') h.go = true;
      else if (kind === 'hold') h.go = false; }
    let sp = h.hs < 3.4 ? 22 : h.go ? 44 : 0; if (h.hs < 3.4 && h.hs > 1.8 && Math.sin(h.hs * 9) > .3) sp = 8; // looking at his hand: he almost stops
    if (h.seen) sp = 0;
    if (h.go && !h.act && !h.seen) { h.stT = (h.stT || 0) + dt; if (h.stT > 2.3) { h.stT = 0; h.act = { k: 'trip', t: 0 }; } }
    if (sp > 0 && !h.act) { h.x -= sp * dt; h.walk = true; if (Math.floor(h.hs * 5) !== Math.floor((h.hs - dt) * 5) && Math.random() < .3) dsSnd('step'); } else h.walk = false;
    if (h.act) { h.act.t += dt; const q = h.act.t;
      if (h.act.k === 'swing') { h.sw = Math.sin(Math.min(1, q / .5) * Math.PI) * -1.4 + (q > .25 ? 1.2 : 0); if (q > .6) { h.act = null; h.sw = 0; } }
      else if (h.act.k === 'dash') { if (q < .2) h.x -= 150 * dt; else h.trip = Math.min(1, (q - .2) / .25) * (q < .65 ? 1 : Math.max(0, (.9 - q) / .25)); if (q >= .9) { h.act = null; h.trip = 0; } }
      else if (h.act.k === 'trip') { h.x -= 20 * dt; h.trip = Math.sin(Math.min(1, q / .6) * Math.PI) * .8; if (q > .6) { h.act = null; h.trip = 0; } } }
    if (h.go && !h.seen && h.x < 5.0 * 32) { h.seen = true; h.seenT = 0; h.ex = 1.1; h.walk = false; dsSnd('warn'); }
    if (h.seen) { h.seenT += dt; if (h.seenT > .9 && !h.said2) { h.said2 = true; dsSay(h, '¡Ese debe ser el jefe de la mazmorra!', 2.6); } if (h.seenT > 3.6) { h.sc = false; h.ws = 'walk'; h.wt = 0; h.lost = 0; S.fight = true; cine = null; say('⚔️ ¡Defiéndete!', '#ffcf6b', true); } }
    if (cine) { cine.x = Math.max(d.x + 130, Math.min(h.x - 50, 260)); cine.y = DS_EY - 24; }
  }
  function dsFoeKill(h) { // he is not simply killed: he complains, drops his torch and disconnects
    if (!h.dying) { dsAddKill(); h.dying = true; h.lt = 0; h.ws = 'lose'; h.sw = 0; h.vx = h.vy = 0; city.ds.won = true; }
    h.hp = 1; return true;
  }
  function dsLoseUpdate(h, dt) {
    const S = city.ds; h.lt += dt; const t = h.lt;
    if (t > .5 && !h.said) { h.said = true; dsSay(h, 'Perdí porque me dio lag...', 3); }
    if (t > 3.2 && !h.dropped) { h.dropped = true; S.torch = { x: h.x, y: h.y, sx: h.x, sy: h.y, t: 0, tx: Math.max(3 * 32, h.x - 40 - Math.random() * 20), ty: Math.min(6 * 32, Math.max(2 * 32, h.y + (Math.random() - .5) * 60)) }; dsSnd('bonk'); }
    if (t > 4.4 && !h.gone) { h.gone = true; h.state = 'dead'; h.deadT = 9; h.hidden = true; burst(h.x, h.y - 8, 26, [150, 220, 255]); dsSnd('poof'); S.pcl = true; say('🔦 Soltó su antorcha. ¡Recógela!', '#ffd34a', true); }
  }
  function dsFoeDraw(h, time) {
    if (h.hidden) return; const x = h.x, y = h.y;
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 7, 2.6, 0, 0, 6.3); ctx.fill(); ctx.restore();
    let rot = 0, lying = false, bow = false;
    if (h.dying) { lying = h.lt > .25; bow = !lying; }
    if (h.trip) rot = .5 * h.trip * h.face;
    if (h.ws === 'dizzy') bow = true;
    const fl = h.hurtFlash > 0, glitch = h.dying && h.lt > 3.4 ? (h.lt - 3.4) : 0;
    ctx.save(); ctx.globalAlpha = Math.min(1, h.t / .6); if (glitch > 0) { ctx.globalAlpha = Math.max(.15, 1 - glitch * .8); if (Math.sin(glitch * 60) > 0) ctx.translate((Math.random() - .5) * 6, 0); }
    drawGuy(x, y - (h.ws === 'swing' ? 0 : 0), 1.15, { face: h.face || -1, walk: !!h.walk || h.ws === 'walk' && !(h.lost > 0), t: h.t * 1.3, shirt: '#e2d6b0', pants: '#6a5238', hair: '#7a4a22', sword: true, swingAng: .2 + (h.sw || 0) * 1, bow, lying, rot, flash: fl });
    // the torch in the other hand
    ctx.save(); ctx.translate(x, y); ctx.scale((h.face || -1) * 1.15, 1.15); if (lying) { ctx.translate(0, 6); ctx.rotate(-Math.PI / 2); ctx.translate(0, -6); }
    if (!h.dropped) { ctx.translate(-4.6, -1.5); ctx.rotate(-.25 + Math.sin(h.t * 3) * .05); ctx.fillStyle = '#5b3a1e'; ctx.fillRect(-.8, -6, 1.8, 7); const f = .8 + Math.sin(time * 14 + h.t) * .2; ctx.fillStyle = 'rgba(255,150,40,.95)'; ctx.beginPath(); ctx.ellipse(0, -8, 2.1 * f, 3.4 * f, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(255,230,140,.95)'; ctx.beginPath(); ctx.ellipse(0, -7.4, 1.1 * f, 1.9 * f, 0, 0, 6.3); ctx.fill(); }
    ctx.restore(); ctx.restore();
    { // the strikes leave a mark: a bright crescent for the sword, ghosts and streaks for the dash, a long streak for the thrust
      const f = h.face || -1, cx = x + f * 4, cy = y - 5;
      if (h.ws === 'swing' && h.wt < .3) { const k = Math.min(1, h.wt / .16), al = h.wt < .16 ? 1 : Math.max(0, 1 - (h.wt - .16) / .14), a0 = f > 0 ? -1.15 : Math.PI - 1.15 + 2.3 * 0, sw = 2.3 * k;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
        for (const [r, w, c] of [[22, 7, `rgba(255,200,90,${.35 * al})`], [20, 4, `rgba(255,240,190,${.8 * al})`], [19, 1.6, `rgba(255,255,255,${al})`]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); if (f > 0) ctx.arc(cx, cy, r, a0, a0 + sw); else ctx.arc(cx, cy, r, a0 + 2.3 - sw + 0, a0 + 2.3); ctx.stroke(); }
        ctx.restore(); }
      if (h.ws === 'dash') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; const ca = Math.cos(h.da), sa = Math.sin(h.da); for (let i = 0; i < 5; i++) { const o = (i - 2) * 3, L = 16 + hash(i, 3) * 14, sx = x - ca * 6 - sa * o, sy = y - 5 - sa * 6 + ca * o; ctx.strokeStyle = `rgba(255,255,255,${.55 - i * .06})`; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - ca * L, sy - sa * L); ctx.stroke(); } ctx.restore();
        ctx.save(); for (const g of [1, 2]) { ctx.globalAlpha = .32 / g; drawGuy(x - Math.cos(h.da) * 9 * g, y - Math.sin(h.da) * 9 * g, 1.15, { face: f, walk: true, t: h.t * 1.3, shirt: '#e2d6b0', pants: '#6a5238', hair: '#7a4a22', sword: true, swingAng: .5 }); } ctx.restore(); }
      if (h.ws === 'ultS') { const L = 44, ex = x + (h.ux || f) * L, ey = y - 5 + (h.uy || 0) * L; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (const [w, c] of [[9, 'rgba(255,170,60,.3)'], [4.5, 'rgba(255,230,150,.75)'], [1.8, 'rgba(255,255,255,1)']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x - (h.ux || f) * 8, y - 5 - (h.uy || 0) * 8); ctx.lineTo(ex, ey); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(ex, ey, 3.2, 0, 6.3); ctx.fill(); ctx.restore(); }
    }
    if (h.ws === 'ultW') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = Math.min(1, h.wt / .9), g = ctx.createRadialGradient(x, y - 6, 1, x, y - 6, 16 + k * 10); g.addColorStop(0, `rgba(255,220,120,${.65 * k})`); g.addColorStop(1, 'rgba(255,160,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 6, 28, 0, 6.3); ctx.fill(); ctx.strokeStyle = `rgba(255,240,170,${.9 * k})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y - 6, 22 - k * 12, 0, 6.3); ctx.stroke(); for (let i = 0; i < 6; i++) { const a = h.t * 6 + i * 1.05, r = 24 - k * 14 + Math.sin(h.t * 9 + i) * 2; ctx.fillStyle = 'rgba(255,240,180,.9)'; ctx.fillRect(x + Math.cos(a) * r - .7, y - 6 + Math.sin(a) * r - .7, 1.5, 1.5); } ctx.restore(); }
    if (h.ws === 'dizzy') { ctx.save(); ctx.fillStyle = '#ffe36a'; for (let i = 0; i < 3; i++) { const a = h.t * 5 + i * 2.1; ctx.font = 'bold 9px system-ui'; ctx.textAlign = 'center'; ctx.fillText('★', x + Math.cos(a) * 9, y - 22 + Math.sin(a) * 3); } ctx.restore(); }
    if (h.burn > 0 && !h.dying) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 6, 9, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (h.ex > 0) { ctx.save(); ctx.fillStyle = '#ffdf5a'; ctx.strokeStyle = '#3a2208'; ctx.lineWidth = 2; ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'center'; ctx.strokeText('!', x, y - 25 - Math.min(4, h.ex * 8)); ctx.fillText('!', x, y - 25 - Math.min(4, h.ex * 8)); ctx.restore(); }
    if (h.say && !h.hidden) dsBubble(x, y - 26, h.say.txt);
    if (!h.sc && !h.dying && h.hp < h.maxHp + 1) { const bw = 22; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 22, bw, 3.4); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 22, bw * Math.max(0, h.hp / h.maxHp), 3.4); }
  }
  let dsBubF = -1, dsBubT = 0, dsBubL = [], dsFrameN = 0; // the bubbles drawn in this frame: when two speak at once, the second one moves aside
  requestAnimationFrame(function dsFrameTick() { dsFrameN++; requestAnimationFrame(dsFrameTick); });
  function dsBubble(x, y, txt) {
    ctx.save(); ctx.font = 'bold 8px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const words = txt.split(' '), lines = []; let cur = ''; for (const w of words) { if (ctx.measureText(cur + ' ' + w).width > 96 && cur) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } lines.push(cur);
    const tw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 10, th = lines.length * 10 + 6, bx = x - tw / 2, by = y - th - 6, now = performance.now();
    if (dsBubF !== dsFrameN || now - dsBubT > 12) { dsBubL = []; dsBubF = dsFrameN; } dsBubT = now;
    const hit = (ax, ay) => dsBubL.some(o => bx + ax < o.x + o.w + 2 && bx + ax + tw + 2 > o.x && by + ay < o.y + o.h + 2 && by + ay + th + 2 > o.y);
    let dx = 0, dy = 0; if (hit(0, 0)) { const up = th + 5; let found = false; for (const [ax, ay] of [[0, -up], [tw * .65, 0], [-tw * .65, 0], [tw * .65, -up], [-tw * .65, -up], [0, -up * 2], [tw * .65, -up * 2], [-tw * .65, -up * 2]]) if (!hit(ax, ay)) { dx = ax; dy = ay; found = true; break; } if (!found) dy = -up * 3; }
    const mx = bx + dx, my = by + dy, moved = dx !== 0 || dy !== 0, tx = moved ? Math.max(mx + 6, Math.min(mx + tw - 6, x)) : x; dsBubL.push({ x: mx, y: my, w: tw, h: th });
    if (moved) { ctx.strokeStyle = 'rgba(58,42,26,.6)'; ctx.lineWidth = 1; ctx.setLineDash([2, 2]); ctx.beginPath(); ctx.moveTo(tx, my + th + 5); ctx.lineTo(x, y - 1); ctx.stroke(); ctx.setLineDash([]); }
    ctx.fillStyle = 'rgba(255,252,240,.96)'; ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(mx, my, tw, th, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx - 3, my + th); ctx.lineTo(tx, my + th + 5); ctx.lineTo(tx + 3, my + th); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(tx - 2.5, my + th - 1, 5, 2);
    ctx.fillStyle = '#2a1a0a'; lines.forEach((l, i) => ctx.fillText(l, mx + tw / 2, my + 8 + i * 10)); ctx.restore();
  }
  // ---------- the scene ----------
  function dsUpdate(dt) {
    const S = city && city.ds; if (!S) return; S.t += dt; const t = S.t;
    for (const q of S.chips || []) { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= 300 * dt; if (q.z < 0) { q.z = 0; q.vx = q.vy = 0; } q.age += dt; } if (S.chips) S.chips = S.chips.filter(q => q.age < 3);
    dsRaidUpdate(dt, S);
    if (S.swd && !S.swd.got) { const T = S.swd; T.t = Math.min(1, T.t + dt * 1.6); T.x = T.sx + (T.tx - T.sx) * T.t; T.y = T.sy + (T.ty - T.sy) * T.t; T.z = Math.sin(T.t * Math.PI) * 12; if (!dragon.dead && T.t >= 1 && Math.hypot(dragon.x - T.x, dragon.y - T.y) < 20) { T.got = true; DS.sword = true; dsSave(); dsSnd('chirp'); burst(T.x, T.y - 8, 14, [230, 200, 150]); say('🗡️ Espada de madera: cuélgala en Decoraciones', '#ffd34a', true); } }
    if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 1.6); if (S.txt > 0) S.txt = Math.max(0, S.txt - dt);
    if (S.torch) { const T = S.torch; if (!T.got) { T.t = Math.min(1, T.t + dt * 1.6); const k = T.t; T.x = T.sx + (T.tx - T.sx) * k; T.y = T.sy + (T.ty - T.sy) * k; T.z = Math.sin(k * Math.PI) * 14; if (!dragon.dead && T.t >= 1 && Math.hypot(dragon.x - T.x, dragon.y - T.y) < 20) { T.got = true; DS.done = true; DS.have = true; dsSave(); dsSnd('chirp'); say('🔦 ¡Tienes una antorcha! Nuevo botón: Decoraciones', '#ffd34a', true); burst(T.x, T.y - 8, 14, [255, 210, 120]); S.over = true; if (!DS.ann) S.annT = 2.6; } } }
    if (!S.hatched) {
      if (S.thud < DS_THUDS.length && t > DS_THUDS[S.thud]) { S.thud++; S.chips = S.chips || []; for (let q = 0; q < 3; q++) S.chips.push({ x: DS_EX + (Math.random() - .5) * 14, y: DS_EY + 2 + Math.random() * 6, z: 4 + Math.random() * 16, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 16, vz: 30 + Math.random() * 50, sz: 1.3 + Math.random() * 1.6, age: 0 }); dsSnd('thud'); shake = Math.max(shake, .12 + S.thud * .03); }
      if (t > DS_HATCH) { S.hatched = true; S.flash = 1; S.txt = 1.8; shake = 1.3; dsSnd('crack'); burst(DS_EX, DS_EY - 8, 16, [250, 245, 225]); burst(DS_EX, DS_EY - 4, 10, [205, 200, 185]); S.sh = dsShards(); S.chips = S.chips || []; dragon.hidden = false; dragon.fadeIn = 0; S.th = 0; cine = null; }
      return;
    }
    if (S.skip) return;
    S.th = (S.th || 0) + dt;
    if (dragon.fadeIn !== undefined && dragon.fadeIn < 1) { dragon.fadeIn = Math.min(1, dragon.fadeIn + dt * 2.2); if (dragon.fadeIn >= 1) dragon.fadeIn = undefined; }
    if (!DS.done && !S.portalOn && S.th > 2.8) { S.portalOn = true; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); dragon.vx = dragon.vy = 0; cine = { t: 0, x: 260, y: DS_EY - 24, len: 999 }; dsSnd('warn'); }
    if (S.portalOn && !S.pcl) S.pk = Math.min(1, S.pk + dt / 1.5); else if (S.pcl) S.pk = Math.max(0, S.pk - dt / 1.1);
    if (!DS.done && !S.scene && S.th > 4.6) { S.scene = true; dsSpawnFoe(); dsSnd('chirp'); }
    S.sh = S.sh.filter(q => (q.age += dt) < 1.5);
    for (const q of S.sh) if (!q.rest) { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= 330 * dt; q.rot += q.vr * dt; if (q.z <= 0) { q.z = 0; if (q.b < 2) { q.b++; q.vz = -q.vz * .38; q.vx *= .6; q.vy *= .6; q.vr *= .5; } else { q.rest = true; q.vx = q.vy = q.vz = q.vr = 0; } } }
    if (S.foe && S.foe.sc && cine) dsFoeAI(S.foe, dt); // (the heroes are frozen during a cutscene: his opening scene is run from here)
    if (S.annT > 0) { S.annT -= dt; if (S.annT <= 0) dsAnnOpen(); }
    if (S.banT > 0) S.banT = Math.max(0, S.banT - dt);
  }
  function dsGround(time) {
    const S = city && city.ds; if (!S) return; const x = DS_EX, y = DS_EY + 6, t = S.t;
    // the portal at the end of the hallway
    if (S.pk > 0.01) { const k = S.pk, e = k * k * (3 - 2 * k), cx = DS_PX, cy = DS_PY, rx = 7 + 15 * e, ry = 6 + 38 * e;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; let g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 84 * e + 10); g.addColorStop(0, `rgba(150,110,255,${.5 * k})`); g.addColorStop(1, 'rgba(60,40,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 84 * e + 10, 0, 6.3); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.3); ctx.clip(); g = ctx.createRadialGradient(cx, cy, 1, cx, cy, ry); g.addColorStop(0, '#f2ecff'); g.addColorStop(.35, '#9a7aff'); g.addColorStop(.8, '#3a1a8a'); g.addColorStop(1, '#14083a'); ctx.fillStyle = g; ctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
      ctx.strokeStyle = 'rgba(230,220,255,.8)'; ctx.lineWidth = 1.6; for (let i = 0; i < 5; i++) { const a = time * (1.6 + i * .35) + i * 1.3; ctx.beginPath(); ctx.ellipse(cx, cy, rx * (.25 + i * .16), ry * (.25 + i * .16), 0, a, a + 2.4); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.strokeStyle = `rgba(200,180,255,${.9 * k})`; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.3); ctx.stroke(); ctx.strokeStyle = `rgba(255,255,255,${.7 * k})`; ctx.lineWidth = .9; ctx.stroke();
      ctx.fillStyle = 'rgba(235,225,255,.9)'; for (let i = 0; i < 8; i++) { const a = time * 2.2 + i * .785, rr = 1 + (i % 3) * .08; ctx.fillRect(cx + Math.cos(a) * rx * rr - .8, cy + Math.sin(a) * ry * rr - .8, 1.8, 1.8); } ctx.restore(); }
    if (S.hatched && !S.rd && DS.ann && !cine) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const pu = .5 + .5 * Math.sin(time * 2.4); ctx.strokeStyle = `rgba(170,130,255,${.25 + .25 * pu})`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(DS_EX, DS_EY + 9, 30, 11, 0, 0, 6.3); ctx.stroke(); ctx.beginPath(); ctx.ellipse(DS_EX, DS_EY + 9, 22, 8, 0, 0, 6.3); ctx.stroke(); for (let i = 0; i < 6; i++) { const a = time * .6 + i * 1.047; ctx.fillStyle = `rgba(200,170,255,${.4 + .3 * pu})`; ctx.fillRect(DS_EX + Math.cos(a) * 26 - 1, DS_EY + 9 + Math.sin(a) * 9.5 - 1, 2, 2); } ctx.restore(); }
    ctx.save();
    if (!S.hatched) {
      const k = Math.max(0, t - 1.4) / 5.2, amp = k * k * .22, wob = Math.sin(t * (7 + k * 14)) * amp * (Math.sin(t * 2.3) > -.2 ? 1 : .2), nc = Math.min(DS_CRACKS.length, Math.floor(S.thud * 1.3)), gl = Math.min(1, k * 1.3);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 15, 6, 0, 0, 6.3); ctx.fill();
      if (gl > 0) { const g = ctx.createRadialGradient(x, y - 6, 2, x, y - 6, 54); g.addColorStop(0, `rgba(255,220,140,${.4 * gl})`); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 56, y - 62, 112, 112); }
      ctx.translate(x, y + 6); ctx.rotate(wob);
      const body = () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(14, 0, 16, -14, 8, -25); ctx.bezierCurveTo(5, -30, -5, -30, -8, -25); ctx.bezierCurveTo(-16, -14, -14, 0, 0, 0); ctx.closePath(); };
      const eg = ctx.createLinearGradient(-12, -28, 12, 0); eg.addColorStop(0, '#d8f0c8'); eg.addColorStop(.55, '#8fcf8a'); eg.addColorStop(1, '#4f8f5a'); body(); ctx.fillStyle = eg; ctx.fill(); ctx.strokeStyle = '#1f3a24'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(40,90,50,.5)'; for (const [sx, sy, sr] of [[-5, -8, 2.6], [5, -14, 2.2], [-3, -19, 1.8], [6, -5, 1.6], [-8, -14, 1.4]]) { ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.3); ctx.fill(); } ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-5, -19, 2.4, 5, -.3, 0, 6.3); ctx.fill(); ctx.restore();
      if (S.thud > 0) { const prog = Math.min(1, S.thud / 5 + Math.max(0, t - DS_THUDS[S.thud - 1]) * .06); ctx.save(); body(); ctx.clip(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (const cr of DS_CRK) { const vis = Math.max(0, Math.min(1, (prog - cr.depth * .16) * 1.3)), n = Math.floor(cr.pts.length * vis); if (n < 2) continue;
          for (const [w, col] of [[2.4, `rgba(255,214,120,${.25 + .4 * gl})`], [.95, '#16260f']]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (let q = 0; q < n; q++) q ? ctx.lineTo(cr.pts[q][0], cr.pts[q][1]) : ctx.moveTo(cr.pts[q][0], cr.pts[q][1]); ctx.stroke(); } }
        ctx.restore(); }
    } else { // the broken shell stays on the floor
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 6, 15, 6, 0, 0, 6.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 12, y); ctx.lineTo(x - 9, y - 7); ctx.lineTo(x - 5, y - 2); ctx.lineTo(x - 1, y - 9); ctx.lineTo(x + 3, y - 2); ctx.lineTo(x + 7, y - 7); ctx.lineTo(x + 12, y); ctx.quadraticCurveTo(x, y + 12, x - 12, y); ctx.closePath(); ctx.fillStyle = '#a8d898'; ctx.fill(); ctx.strokeStyle = '#1f3a24'; ctx.lineWidth = 1.4; ctx.stroke();
      for (const s of DS_SHARDS) { const px = x + Math.cos(s.a) * s.r, py = y + 2 + Math.sin(s.a) * s.r * .5; ctx.save(); ctx.translate(px, py); ctx.rotate(s.rot); ctx.fillStyle = '#b8e0a8'; ctx.strokeStyle = '#1f3a24'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-s.s, s.s * .5); ctx.lineTo(0, -s.s); ctx.lineTo(s.s, s.s * .6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    }
    for (const q of S.chips || []) { ctx.fillStyle = `rgba(225,240,205,${Math.max(0, 1 - q.age / 3)})`; ctx.strokeStyle = 'rgba(40,70,40,.6)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(q.x - q.sz, q.y - q.z); ctx.lineTo(q.x + q.sz * .3, q.y - q.z - q.sz); ctx.lineTo(q.x + q.sz, q.y - q.z + q.sz * .4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    for (const q of S.sh) { const al = Math.max(0, Math.min(1, (1.5 - q.age) / .6)); ctx.save(); ctx.globalAlpha = al; ctx.translate(q.x, q.y - q.z); ctx.rotate(q.rot); ctx.scale(q.sz, q.sz);
      ctx.beginPath(); q.pts.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.fillStyle = '#b5dca0'; ctx.fill(); ctx.lineWidth = .16; ctx.strokeStyle = '#1f3a24'; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.beginPath(); q.pts.forEach(([px, py], j) => j ? ctx.lineTo(px * .6, py * .6) : ctx.moveTo(px * .6, py * .6)); ctx.closePath(); ctx.fillStyle = '#f6efd4'; ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  function dsWorld(time) { // the torch he dropped, and the hatching shell
    
    const S = city && city.ds; if (!S) return;
    dsRaidWorld(time, S);
    if (S.swd && !S.swd.got) { const T = S.swd, y = T.y - (T.z || 0); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(T.x, T.y + 7, 7, 2.2, 0, 0, 6.3); ctx.fill(); ctx.translate(T.x, y); ctx.rotate(T.t < 1 ? T.t * 11 : .7); dsWoodSword(ctx, 1); ctx.restore(); if (T.t >= 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(T.x, y - 4, 1, T.x, y - 4, 26); g.addColorStop(0, 'rgba(255,230,170,.35)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(T.x, y - 4, 26, 0, 6.3); ctx.fill(); ctx.restore(); } }
    if (DS.sx >= 0) { ctx.save(); ctx.translate(DS.sx * 32 + 16, DS.sy * 32 + 17); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-2, -10, 6, 22); ctx.fillStyle = '#4a4a56'; for (const hy of [-8, 7]) { ctx.beginPath(); ctx.arc(0, hy, 1.6, 0, 6.3); ctx.fill(); } ctx.rotate(Math.PI); dsWoodSword(ctx, 1.05); ctx.restore(); }
    if (S.place) { ctx.save(); ctx.strokeStyle = `rgba(255,214,120,${.45 + .25 * Math.sin(time * 5)})`; ctx.lineWidth = 1.5; for (let ty = 0; ty < ROWS; ty++) for (let tx = 0; tx < COLS; tx++) if (grid[ty][tx] === 1 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ox, oy]) => grid[ty + oy] && grid[ty + oy][tx + ox] === 0)) ctx.strokeRect(tx * 32 + 2, ty * 32 + 2, 28, 28); ctx.restore(); }
    if (!S.torch || S.torch.got) return; const T = S.torch, x = T.x, y = T.y - (T.z || 0);
    ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(T.x, T.y + 8, 5, 2, 0, 0, 6.3); ctx.fill();
    ctx.translate(x, y); ctx.rotate(T.t < 1 ? T.t * 9 : .5); ctx.fillStyle = '#5b3a1e'; ctx.fillRect(-1, -6, 2.4, 11); ctx.fillStyle = '#7a7a86'; ctx.fillRect(-2.4, -7, 5, 2.4); const f = .85 + Math.sin(time * 14) * .15; ctx.fillStyle = 'rgba(255,150,40,.95)'; ctx.beginPath(); ctx.ellipse(0, -10, 2.4 * f, 4 * f, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(255,230,140,.95)'; ctx.beginPath(); ctx.ellipse(0, -9.4, 1.2 * f, 2.2 * f, 0, 0, 6.3); ctx.fill(); ctx.restore();
    if (T.t >= 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 6, 1, x, y - 6, 34 + Math.sin(time * 5) * 3); g.addColorStop(0, 'rgba(255,190,90,.55)'); g.addColorStop(1, 'rgba(255,150,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 6, 38, 0, 6.3); ctx.fill(); ctx.restore(); }
  }
  function dsHud(top) {
    const S = city && city.ds; if (!S) return;
    if (S.flash > 0) { ctx.fillStyle = `rgba(255,248,225,${Math.min(1, S.flash) * .85})`; ctx.fillRect(0, 0, W, H); }
    if (S.txt > 0) { const k = 1.8 - S.txt, a = Math.min(1, S.txt / .5), sc = 1 + Math.max(0, .35 - k) * 2.2; ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, H * .3); ctx.scale(sc, sc); ctx.rotate(-.06); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = 'bold 56px Georgia, serif'; ctx.lineWidth = 8; ctx.strokeStyle = '#2a1608'; ctx.strokeText('¡CRACK!', 0, 0); ctx.fillStyle = '#ffe9a0'; ctx.fillText('¡CRACK!', 0, 0); ctx.restore(); }
    if (DS.ann) {
      if (S.banT > 0) { const a = Math.min(1, (4.6 - S.banT) / .45, S.banT / .6), sl = (1 - Math.min(1, (4.6 - S.banT) / .45)) * -24; ctx.save(); ctx.globalAlpha = Math.max(0, a); ctx.translate(W / 2, (top || 0) + 128 + sl); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '13px Georgia, serif'; ctx.lineWidth = 4; ctx.strokeStyle = '#1a0e06'; ctx.strokeText(S.ban1 || 'Tu mazmorra es', 0, -20); ctx.fillStyle = '#f0e4c4'; ctx.fillText(S.ban1 || 'Tu mazmorra es', 0, -20); ctx.font = 'bold 40px Georgia, serif'; ctx.lineWidth = 7; ctx.strokeText(S.ban2 || 'RANGO ' + DS_RANK, 0, 6); ctx.fillStyle = '#ff7a5a'; ctx.fillText(S.ban2 || 'RANGO ' + DS_RANK, 0, 6); ctx.restore(); }
    }
    if (cine) { const bh = H * .08 * Math.min(1, S.t / .8); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, bh); ctx.fillRect(0, H - bh, W, bh); }
  }
  // ---------- the guild's notice: a monkey nails the poster of your dungeon on a big wooden board ----------
  const DS_RANK = 'F'; // the rank the guild gave when it registered the dungeon (the poster)
  const DS_RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'], DS_NEED = [10, 25, 50, 90, 150, 250]; // heroes you must beat to rise from each rank to the next
  function dsRankInfo(k0, nd = DS_NEED) { let k = (k0 === undefined ? DS.kills : k0) | 0, i = 0, acc = 0; while (i < nd.length && k >= acc + nd[i]) { acc += nd[i]; i++; } const max = i >= nd.length; return { i, letter: DS_RANKS[i], max, have: max ? nd[nd.length - 1] : k - acc, need: max ? nd[nd.length - 1] : nd[i] }; }
  function dsAddKill() { const before = dsRankInfo().letter; DS.kills = (DS.kills | 0) + 1; dsSave(); const S = city && city.ds, after = dsRankInfo().letter; if (S && after !== before) { S.ban1 = 'Tu mazmorra subió a'; S.ban2 = 'RANGO ' + after; S.banT = 4.6; dsSnd('chirp'); dsSnd('crack'); say('🏷️ ¡Tu mazmorra subió a rango ' + after + '!', '#ffb27a', true); } }
  const dsAnn = { el: document.createElement('div'), t: 0, raf: 0, last: 0, open: false, said: 0 };
  { const css = document.createElement('style'); css.textContent = `#dsAnn { position: fixed; inset: 0; z-index: 68; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(40,24,12,.85), rgba(4,2,8,.95)); font-family: Georgia, 'Times New Roman', serif; animation: dsAnnIn .35s both }
    @keyframes dsAnnIn { from { opacity: 0; transform: scale(.94) } to { opacity: 1; transform: none } }
    #dsAnnBox { position: relative; width: min(92vw, 360px); padding: 16px 14px 14px; border-radius: 16px; background: linear-gradient(180deg, #f2e6c6, #dccba0); color: #2a1a0a; border: 3px solid #8a5a2a; box-shadow: 0 12px 40px rgba(0,0,0,.7), inset 0 0 0 2px rgba(255,255,255,.35); text-align: center }
    #dsAnnBox h3 { margin: 0 0 6px; font-size: 16px; color: #5a2a0a; letter-spacing: .03em }
    #dsAnnBox p { margin: 0 0 8px; font-size: 13px; line-height: 1.4 }
    #dsAnnCv { display: block; width: 100%; height: auto; aspect-ratio: 300 / 190; border-radius: 10px; border: 2px solid #5a3a1c; background: #1a1220 }
    #dsAnnRank { height: 30px; margin-top: 9px; font: bold 22px Georgia, serif; color: #b8281a; opacity: 0; transition: opacity .4s; letter-spacing: .08em }
    #dsAnnX { position: absolute; top: -13px; right: -4px; width: 34px; height: 34px; border-radius: 50%; border: 2px solid #fff; background: #d23a2a; color: #fff; font: bold 17px/1 system-ui, sans-serif; box-shadow: 0 3px 8px rgba(0,0,0,.5); cursor: pointer }`; document.head.appendChild(css); }
  dsAnn.el.id = 'dsAnn'; dsAnn.el.innerHTML = `<div id="dsAnnBox"><button id="dsAnnX" aria-label="Cerrar">✕</button><h3>📜 Gremio de Aventureros</h3><p>Tras esto, tu mazmorra fue registrada en el gremio de Aventureros...</p><canvas id="dsAnnCv" width="600" height="380"></canvas><div id="dsAnnRank">RANGO ${DS_RANK}</div></div>`; document.body.appendChild(dsAnn.el);
  const dsAnnCv = dsAnn.el.querySelector('#dsAnnCv'), dsAnnX = dsAnn.el.querySelector('#dsAnnX'), dsAnnRank = dsAnn.el.querySelector('#dsAnnRank');
  function dsMonkey(c, x, y, t, o) { // a little monkey: brown fur, a light face, a curly tail
    c.save(); c.translate(x, y); c.scale(o.face || 1, 1); const bob = o.walk ? Math.abs(Math.sin(t * 9)) * 2 : 0, jp = o.jump ? -Math.abs(Math.sin(t * 8)) * 9 : 0; c.translate(0, -bob + jp);
    c.strokeStyle = '#5a3a1e'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-9, -12); c.bezierCurveTo(-24, -10, -22, -30, -12, -26); c.stroke(); // tail
    const lg = o.walk ? Math.sin(t * 9) * 3 : 0; c.fillStyle = '#7a4a22'; c.fillRect(-6 + lg, -8, 4, 8); c.fillRect(2 - lg, -8, 4, 8); c.fillStyle = '#5a3a1e'; c.fillRect(-7 + lg, -1.5, 6, 2.5); c.fillRect(1 - lg, -1.5, 6, 2.5);
    c.fillStyle = '#8a5a2e'; c.beginPath(); c.ellipse(0, -16, 9, 10, 0, 0, 6.3); c.fill(); c.fillStyle = '#d8b080'; c.beginPath(); c.ellipse(1.5, -14, 5.4, 6.6, 0, 0, 6.3); c.fill();
    c.fillStyle = '#7a4a22'; for (const a of [-1, 1]) { c.beginPath(); c.arc(a * 9, -30, 4.4, 0, 6.3); c.fill(); c.fillStyle = '#e8b890'; c.beginPath(); c.arc(a * 9, -30, 2.4, 0, 6.3); c.fill(); c.fillStyle = '#7a4a22'; }
    c.fillStyle = '#8a5a2e'; c.beginPath(); c.arc(0, -29, 10, 0, 6.3); c.fill(); c.fillStyle = '#e8c9a0'; c.beginPath(); c.ellipse(0, -27, 7, 6.4, 0, 0, 6.3); c.fill();
    c.fillStyle = '#1a0e06'; c.beginPath(); c.arc(-3, -29.5, 1.5, 0, 6.3); c.arc(3, -29.5, 1.5, 0, 6.3); c.fill(); c.strokeStyle = '#5a2a10'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -25.5, 3, .15, Math.PI - .15); c.stroke(); c.fillStyle = '#c87a5a'; c.beginPath(); c.arc(0, -27.8, 1, 0, 6.3); c.fill();
    c.strokeStyle = '#7a4a22'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-7, -17); // arms
    if (o.armUp) c.lineTo(-10 - o.armUp * 2, -30 - o.armUp * 10); else c.lineTo(-10, -9); c.stroke();
    c.beginPath(); c.moveTo(7, -17);
    if (o.hammer !== undefined) { const a = -1.9 + o.hammer * 2.2, hx = 7 + Math.cos(a) * 11, hy = -17 + Math.sin(a) * 11; c.lineTo(hx, hy); c.stroke(); c.save(); c.translate(hx, hy); c.rotate(a + 1.57); c.fillStyle = '#6a4220'; c.fillRect(-1, -9, 2, 10); c.fillStyle = '#8a8a96'; c.fillRect(-4.5, -12, 9, 5); c.restore(); }
    else if (o.jump) { c.lineTo(11, -32); c.stroke(); } else { c.lineTo(10, -9); c.stroke(); }
    if (o.roll) { c.save(); c.translate(0, -44); c.rotate(-.15); c.fillStyle = '#e8d8a8'; c.strokeStyle = '#7a5a2a'; c.lineWidth = 1; c.fillRect(-14, -4, 28, 8); c.strokeRect(-14, -4, 28, 8); c.fillStyle = '#c8b078'; c.beginPath(); c.ellipse(-14, 0, 2, 4, 0, 0, 6.3); c.ellipse(14, 0, 2, 4, 0, 0, 6.3); c.fill(); c.restore(); }
    c.restore();
  }
  function dsAnnDraw(t) {
    const c = dsAnnCv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 300, 190); const tm = performance.now() / 1000;
    // the wall of the guild hall, lit by two torches
    const bg = c.createLinearGradient(0, 0, 0, 190); bg.addColorStop(0, '#2e2436'); bg.addColorStop(1, '#17121e'); c.fillStyle = bg; c.fillRect(0, 0, 300, 190);
    for (let y = 0; y < 166; y += 14) for (let x = -((y / 14) % 2) * 13; x < 300; x += 26) { c.fillStyle = `rgba(255,255,255,${.035 + .02 * hash(x, y)})`; c.fillRect(x + 1, y + 1, 24, 12); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + 1, y + 12, 24, 1.5); }
    c.fillStyle = '#2e2014'; c.fillRect(0, 164, 300, 26); for (let x = 0; x < 300; x += 20) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, 164, 1.5, 26); } c.fillStyle = '#4a3624'; c.fillRect(0, 164, 300, 3);
    for (const tx of [22, 278]) { c.fillStyle = '#4a3220'; c.fillRect(tx - 2, 62, 4, 22); c.fillStyle = '#6a6a76'; c.fillRect(tx - 5, 59, 10, 4); const f = .85 + Math.sin(tm * 12 + tx) * .15; c.fillStyle = 'rgba(255,150,40,.95)'; c.beginPath(); c.ellipse(tx, 52, 4 * f, 8 * f, 0, 0, 6.3); c.fill(); c.fillStyle = 'rgba(255,235,150,.95)'; c.beginPath(); c.ellipse(tx, 54, 2 * f, 4.5 * f, 0, 0, 6.3); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(tx, 56, 2, tx, 56, 90); g.addColorStop(0, 'rgba(255,170,70,.28)'); g.addColorStop(1, 'rgba(255,120,30,0)'); c.fillStyle = g; c.fillRect(tx - 90, 0, 180, 190); c.restore(); }
    // the big wooden board with its little roof
    const bx = 62, by = 22, bw = 176, bh = 138; c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(bx + 6, by + 7, bw, bh);
    for (let i = 0; i < 6; i++) { const x0 = bx + i * bw / 6, gr = c.createLinearGradient(x0, 0, x0 + bw / 6, 0); gr.addColorStop(0, i % 2 ? '#94622f' : '#85552a'); gr.addColorStop(1, i % 2 ? '#7c4f25' : '#6e4521'); c.fillStyle = gr; c.fillRect(x0, by, bw / 6 + .5, bh); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x0, by, 1.5, bh); c.strokeStyle = 'rgba(40,20,6,.22)'; c.lineWidth = .8; for (let k = 0; k < 4; k++) { const gx = x0 + 3 + hash(i, k) * (bw / 6 - 6); c.beginPath(); c.moveTo(gx, by + 4); c.bezierCurveTo(gx + 2, by + bh * .35, gx - 2, by + bh * .65, gx + 1, by + bh - 4); c.stroke(); } c.fillStyle = 'rgba(50,28,10,.5)'; c.beginPath(); c.ellipse(x0 + 8 + hash(i, 9) * 8, by + 20 + hash(i, 7) * 90, 2.6, 4, 0, 0, 6.3); c.fill(); }
    c.strokeStyle = '#3e240e'; c.lineWidth = 6; c.strokeRect(bx + 2, by + 2, bw - 4, bh - 4); c.strokeStyle = '#b98348'; c.lineWidth = 1.2; c.strokeRect(bx + 5.5, by + 5.5, bw - 11, bh - 11);
    c.fillStyle = '#5a5a66'; for (const [cx, cy] of [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]]) { c.beginPath(); c.arc(cx + (cx > bx ? -4 : 4), cy + (cy > by ? -4 : 4), 2.6, 0, 6.3); c.fill(); }
    c.fillStyle = '#4a2c12'; c.beginPath(); c.moveTo(bx - 10, by + 1); c.lineTo(bx + bw + 10, by + 1); c.lineTo(bx + bw - 2, by - 14); c.lineTo(bx + 2, by - 14); c.closePath(); c.fill(); c.strokeStyle = '#2a1608'; c.lineWidth = 1.4; c.stroke();
    c.fillStyle = '#d8c08a'; c.beginPath(); c.roundRect(bx + bw / 2 - 48, by - 13, 96, 12, 3); c.fill(); c.strokeStyle = '#5a3a1c'; c.stroke(); c.fillStyle = '#4a2a10'; c.font = 'bold 8px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('AVISOS DEL GREMIO', bx + bw / 2, by - 4);
    c.fillStyle = '#cdb27a'; for (const [sx, sy, w, h, rot] of [[bx + 9, by + 14, 26, 20, -.05], [bx + bw - 35, by + 18, 26, 24, .06], [bx + 10, by + bh - 40, 24, 22, .04], [bx + bw - 34, by + bh - 36, 24, 20, -.05]]) { c.save(); c.translate(sx + w / 2, sy + h / 2); c.rotate(rot); c.fillStyle = '#cdb27a'; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = 'rgba(80,50,20,.4)'; for (let k = 0; k < 3; k++) c.fillRect(-w / 2 + 3, -h / 2 + 4 + k * 5, w - 6 - (k === 2 ? 8 : 0), 1.4); c.fillStyle = '#9a8a8a'; c.beginPath(); c.arc(0, -h / 2 + 2, 1.5, 0, 6.3); c.fill(); c.restore(); }
    // the poster
    const pw = 100, ph = 124, px = bx + bw / 2 - pw / 2, py = by + 7, k = Math.max(0, Math.min(1, (t - 1.2) / .45)), e = k * k * (3 - 2 * k);
    if (k > 0) { c.save(); c.translate(px + pw / 2, py); c.scale(1, e); c.translate(-pw / 2, 0);
      c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(3, 4, pw, ph);
      const pg = c.createLinearGradient(0, 0, pw, ph); pg.addColorStop(0, '#f6ecca'); pg.addColorStop(1, '#e6d4a4'); c.fillStyle = pg; c.beginPath(); c.moveTo(0, 0); c.lineTo(pw, 0); c.lineTo(pw, ph - 4); for (let i = 0; i <= 10; i++) c.lineTo(pw - i * pw / 10, ph - (i % 2 ? 0 : 4)); c.closePath(); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 1.2; c.stroke();
      c.fillStyle = '#a82a1a'; c.beginPath(); c.moveTo(6, 7); c.lineTo(pw - 6, 7); c.lineTo(pw - 2, 15); c.lineTo(pw - 6, 23); c.lineTo(6, 23); c.lineTo(2, 15); c.closePath(); c.fill(); c.strokeStyle = '#5a140a'; c.lineWidth = 1; c.stroke();
      c.fillStyle = '#fff2cc'; c.font = 'bold 10px Georgia, serif'; c.textAlign = 'center'; c.fillText('¡AVISO!', pw / 2, 18.5);
      c.fillStyle = '#3a2208'; c.font = '7.4px Georgia, serif'; c.fillText('Ha aparecido una mazmorra', pw / 2, 36); c.font = 'bold 7.8px Georgia, serif'; c.fillText('en las afueras de Valdoro', pw / 2, 46);
      c.fillStyle = '#6a2a10'; c.fillRect(10, 52, pw - 20, .9);
      // a cave mouth with a violet glow
      c.save(); c.translate(pw / 2, 76); c.scale(.8, .8); c.fillStyle = '#6e6a76'; c.beginPath(); c.moveTo(-30, 20); c.lineTo(-30, -2); c.quadraticCurveTo(-30, -26, 0, -28); c.quadraticCurveTo(30, -26, 30, -2); c.lineTo(30, 20); c.closePath(); c.fill(); c.strokeStyle = '#2a2630'; c.lineWidth = 1.4; c.stroke();
      c.fillStyle = '#8a8694'; for (const [sx, sy] of [[-24, -8], [-20, 6], [22, -6], [24, 8], [-6, -24], [8, -22]]) { c.fillRect(sx - 3, sy - 2, 6, 4); }
      const cg = c.createRadialGradient(0, 8, 2, 0, 8, 22); cg.addColorStop(0, '#c8a8ff'); cg.addColorStop(.5, '#5a2ab0'); cg.addColorStop(1, '#14082a'); c.fillStyle = cg; c.beginPath(); c.moveTo(-20, 20); c.lineTo(-20, 0); c.quadraticCurveTo(-20, -17, 0, -18); c.quadraticCurveTo(20, -17, 20, 0); c.lineTo(20, 20); c.closePath(); c.fill(); c.strokeStyle = '#2a1450'; c.stroke(); c.restore();
      c.fillStyle = '#3a2208'; c.font = '7px Georgia, serif'; c.fillText('Peligro: muy bajo', pw / 2, 100); c.restore(); }
    // nails, and the stamp
    const nails = [[px + 7, py + 5], [px + pw - 7, py + 5], [px + 7, py + ph - 8], [px + pw - 7, py + ph - 8]], taps = [1.75, 2.15, 2.55, 2.95];
    nails.forEach(([nx, ny], i) => { if (t > taps[i] + .12) { c.fillStyle = '#4a4a56'; c.beginPath(); c.arc(nx + .8, ny + 1, 2.7, 0, 6.3); c.fill(); c.fillStyle = '#c8c8d4'; c.beginPath(); c.arc(nx, ny, 2.5, 0, 6.3); c.fill(); c.fillStyle = '#fff'; c.fillRect(nx - 1.2, ny - 1.7, 1.3, 1.3); } if (t > taps[i] && t < taps[i] + .22) { c.fillStyle = `rgba(255,240,180,${1 - (t - taps[i]) / .22})`; for (let q = 0; q < 4; q++) { const a = q * 1.57 + .7; c.fillRect(nx + Math.cos(a) * 5 - .7, ny + Math.sin(a) * 5 - .7, 1.6, 1.6); } } });
    const sk = (t - 3.7) / .22;
    if (sk > 0) { const q = Math.min(1, sk), sc = 1 + (1 - q) * 1.8, al = Math.min(1, q * 1.6), sh = t > 3.92 && t < 4.15 ? (Math.random() - .5) * 3 : 0; c.save(); c.translate(px + pw / 2 + sh, py + ph - 12 + sh); c.rotate(-.13); c.scale(sc, sc); c.globalAlpha = al; c.strokeStyle = '#c0301c'; c.lineWidth = 2.4; c.strokeRect(-34, -11.5, 68, 23); c.lineWidth = .8; c.strokeRect(-31.5, -9, 63, 18); c.fillStyle = '#c0301c'; c.font = 'bold 14.5px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RANGO ' + DS_RANK, 0, .8); c.restore(); }
    // the monkey
    if (t < 1.2) dsMonkey(c, -20 + (t / 1.2) * 98, 164, t, { walk: true, face: 1, roll: true });
    else if (t < 3.3) { const hk = taps.findIndex(v => t >= v && t < v + .28), ph2 = hk >= 0 ? (t - taps[hk]) / .28 : 0; dsMonkey(c, 78, 164, t, { face: 1, hammer: hk >= 0 ? Math.sin(Math.min(1, ph2) * Math.PI) : .1, armUp: 0 }); }
    else dsMonkey(c, 78 - Math.min(1, (t - 3.3) / .5) * 12, 164, t, { face: 1, jump: t < 5.2 });
    if (t > 4.0 && !dsAnn.said) { dsAnn.said = 1; dsAnnRank.style.opacity = 1; }
  }
  function dsAnnLoop(ts) { if (!dsAnn.open) return; if (!dsAnn.last) dsAnn.last = ts; const dtm = Math.min(.1, (ts - dsAnn.last) / 1000); dsAnn.last = ts; const t0 = dsAnn.t; dsAnn.t += dtm; dsAnnDraw(dsAnn.t);
    for (const v of [1.75, 2.15, 2.55, 2.95]) if (t0 < v && dsAnn.t >= v) dsSnd('bonk'); if (t0 < 3.7 && dsAnn.t >= 3.7) dsSnd('thud');
    dsAnn.raf = requestAnimationFrame(dsAnnLoop); }
  function dsAnnOpen() { if (dsAnn.open || !dsOn()) return; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); shopOpen = true; dsAnn.open = true; dsAnn.t = 0; dsAnn.last = 0; dsAnn.said = 0; dsAnnRank.style.opacity = 0; dsAnn.el.style.display = 'flex'; dsAnn.raf = requestAnimationFrame(dsAnnLoop); }
  function dsAnnClose() { if (!dsAnn.open) return; dsAnn.open = false; cancelAnimationFrame(dsAnn.raf); dsAnn.el.style.display = 'none'; shopOpen = false; const first = !DS.ann; DS.ann = true; dsSave(); if (first && city && city.ds) { city.ds.ban1 = 'Tu mazmorra es'; city.ds.ban2 = 'RANGO ' + DS_RANK; city.ds.banT = 4.6; } }
  dsAnnX.addEventListener('click', dsAnnClose);
  // ---------- the raids: the portal opens and the guild's adventurers come in, ranked F (weak, melee) and E (a stronger one that throws a fireball) ----------
  const DS_KINDS = { F: { hp: 6, dmg: 1, sp: 32, orbs: 2, shirt: '#cdc6aa', pants: '#5a4a32', hair: '#6a4a2a', real: 0 }, E: { hp: 16, dmg: 1.5, sp: 36, orbs: 5, shirt: '#5b7ccc', pants: '#34344e', hair: '#22223a', real: 1 } };
  const DS_RAID1 = [['F', 2.7], ['F', 4.6], ['F', 6.5], ['E', 9.2]]; // [rank, seconds after the portal starts to open]
  const dsRaiders = () => heroes.filter(h => h.dsr && h.state !== 'dead' && !h.gone);
  function dsRaidStart() {
    const S = city && city.ds; if (!S || S.rd || cine) return; resetJoy(); fireHeld = false; fireBtn.classList.remove('on');
    S.rd = { t: 0, n: 0, list: DS_RAID1, swordIdx: (!DS.sword && DS.raids === 0) ? [0, 1, 2][Math.floor(Math.random() * 3)] : -1 }; S.pcl = false; S.portalOn = true; S.won = false; cine = { t: 0, x: 260, y: DS_EY - 24, len: 2.6 }; dsSnd('warn'); say('🌀 El portal se abre...', '#c8a8ff', true);
  }
  function dsSpawnRaider(kind) {
    const K = DS_KINDS[kind]; spawnHero('knight', DS_PX - 6, DS_PY + (Math.random() - .5) * 40); const h = heroes[heroes.length - 1];
    Object.assign(h, { dsr: kind, noLoot: true, mini: true, title: ' ', r: 8, speed: 0, dmg: 0, maxHp: K.hp, hp: K.hp, face: -1, ws: 'walk', wt: 0, t: 0, cdA: 1.4 + Math.random() * .9, cdF: 4 + Math.random() * 2, ai: dsRaidAI, drawFn: dsRaidDraw, onKill: dsRaidKill, sw: 0 });
    burst(h.x, h.y - 6, 10, [190, 160, 255]); dsSnd('poof'); return h;
  }
  function dsRaidKill(h) { // they drop orbs of energy (a currency of this mode only)
    const S = city.ds, K = DS_KINDS[h.dsr]; S.orbs = S.orbs || []; for (let i = 0; i < K.orbs; i++) { const a = Math.random() * 6.283, sp = 30 + Math.random() * 50; S.orbs.push({ x: h.x, y: h.y, z: 6 + Math.random() * 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .5, vz: 70 + Math.random() * 60, age: 0, v: 1 }); }
    if (h.dropSword && !DS.sword) S.swd = { x: h.x, y: h.y, sx: h.x, sy: h.y, t: 0, tx: Math.max(3 * 32, h.x - 30 - Math.random() * 30), ty: Math.min(6 * 32, Math.max(2 * 32, h.y + (Math.random() - .5) * 50)) };
    if (h.dsr === 'E') S.orbs.push({ x: h.x, y: h.y, z: 10, vx: 0, vy: 20, vz: 120, age: 0, v: 0, fire: true });
    if (!h.counted) { h.counted = true; dsAddKill(); }
    h.gone = true; return false;
  }
  function dsRaidAI(h, dt) {
    const S = city.ds, d = dragon, K = DS_KINDS[h.dsr]; h.t += dt; h.cdA -= dt; h.cdF -= dt; if (h.cb > 0 && h.ws !== 'charge') h.cb = 0;
    if (d.dead) { h.sw = 0; return; }
    const dx = d.x - h.x, dy = d.y - 4 - h.y, dist = Math.hypot(dx, dy) || 1, ux = dx / dist, uy = dy / dist; h.face = dx < 0 ? -1 : 1; h.wt += dt;
    switch (h.ws) {
      case 'walk': { const sway = Math.sin(h.t * 1.7 + h.cdF) * .35, sp = K.sp; dsMove(h, (ux * Math.cos(sway) - uy * Math.sin(sway)) * sp * dt, (uy * Math.cos(sway) + ux * Math.sin(sway)) * sp * dt);
        if (dist < 24 && h.cdA <= 0) { h.ws = 'wind'; h.wt = 0; h.miss = Math.random() < .3; }
        else if (h.dsr === 'E' && h.cdF <= 0 && dist > 60 && dist < 230) { h.ws = 'charge'; h.wt = 0; h.cb = .01; dsSnd('warn'); }
        break; }
      case 'wind': h.sw = -1.1 * Math.min(1, h.wt / .3); if (h.wt > .55) { h.ws = 'swing'; h.wt = 0; h.hit = false; dsSnd('swish'); } break;
      case 'swing': h.sw = -1.1 + 2.2 * Math.min(1, h.wt / .15); if (!h.hit && h.wt > .07) { h.hit = true; if (!h.miss && Math.hypot(d.x - h.x, d.y - 4 - h.y) < 30 && d.inv <= 0 && !d.fly) { hurtDragon({ x: h.x, y: h.y, dmg: K.dmg }); dsSnd('bonk'); burst(d.x, d.y - 6, 8, [255, 245, 210]); } } if (h.wt > .28) { h.ws = 'walk'; h.wt = 0; h.sw = 0; h.cdA = 2.1 + Math.random() * .8; } break;
      case 'charge': h.cb = h.wt; h.sw = -.6; if (dist < 40) { h.ws = 'walk'; h.cb = 0; h.wt = 0; break; } if (h.wt > 1.9) { const px = h.x + h.face * 9, py = h.y - 9, a = Math.atan2(d.y - 6 - py, d.x - px); (S.fb = S.fb || []).push({ x: px, y: py, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125, t: 0 }); dsSnd('swish'); h.ws = 'walk'; h.cb = 0; h.wt = 0; h.sw = 0; h.cdF = 8 + Math.random() * 3; h.cdA = Math.max(h.cdA, .6); } break;
    }
  }
  function dsRaidUpdate(dt, S) {
    const R = S.rd;
    if (R) { R.t += dt; while (R.n < R.list.length && R.t >= R.list[R.n][1]) { const hh = dsSpawnRaider(R.list[R.n][0]); if (R.n === R.swordIdx) hh.dropSword = true; R.n++; }
      if (R.n >= R.list.length && R.t > 8 && dsRaiders().length === 0 && !dragon.dead) { S.rd = null; S.pcl = true; DS.raids++; dsSave(); dsSnd('chirp'); say('🌀 El portal se cierra. ¡Incursión superada!', '#c8a8ff', true); } }
    for (let i = (S.fb || []).length - 1; i >= 0; i--) { const f = S.fb[i]; f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; const d = dragon; let boom = false;
      if (!d.dead && Math.hypot(d.x - f.x, d.y - 4 - f.y) < 11) { if (d.inv <= 0 && !d.fly) hurtDragon({ x: f.x - f.vx * .1, y: f.y - f.vy * .1, dmg: 3 }); boom = true; } else if (solidAt(f.x, f.y) || f.t > 3.5) boom = true;
      if (boom) { burst(f.x, f.y, 16, [255, 170, 60]); burst(f.x, f.y, 8, [255, 240, 150]); shake = Math.max(shake, .4); dsSnd('bonk'); S.fb.splice(i, 1); } }
    for (let i = (S.orbs || []).length - 1; i >= 0; i--) { const o = S.orbs[i]; o.age += dt; const d = dragon;
      if (o.age < .5 || o.z > 0 || o.vz > 0) { o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vz -= 300 * dt; if (o.z < 0) { o.z = 0; o.vz = Math.abs(o.vz) > 30 ? -o.vz * .4 : 0; o.vx *= .6; o.vy *= .6; } }
      const dist = Math.hypot(d.x - o.x, d.y - 4 - o.y); if (o.age > .6 && dist < 70 && !d.dead) { const k = Math.min(1, dt * 6); o.x += (d.x - o.x) * k; o.y += (d.y - 4 - o.y) * k; o.z *= .9; }
      if (o.age > .5 && dist < 10 && !d.dead) { if (o.fire) { DS.fire++; dsSave(); floatTxt(o.x, o.y - 14, '+' + DS_FIRE_PCT + '% 🔥'); say(`🔥 Orbe de fuego: +${DS_FIRE_PCT}% de stamina (total +${DS.fire * DS_FIRE_PCT}%)`, '#ffb060', true); burst(o.x, o.y - 6, 18, [255, 150, 50]); } else { DS.orbs += o.v; dsSave(); floatTxt(o.x, o.y - 14, '+' + o.v + ' ◆'); } dsSnd('chirp'); S.orbs.splice(i, 1); } }
  }
  function dsRaidWorld(time, S) {
    for (const o of S.orbs || []) { const y = o.y - o.z - 4 + Math.sin(time * 5 + o.x) * 1.2; if (o.fire) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(o.x, y, 0, o.x, y, 17); g.addColorStop(0, 'rgba(255,200,90,.9)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, y, 17, 0, 6.3); ctx.fill(); ctx.restore(); const g2 = ctx.createRadialGradient(o.x - 1.5, y - 1.5, .5, o.x, y, 6); g2.addColorStop(0, '#fff2b0'); g2.addColorStop(.45, '#ff9a30'); g2.addColorStop(1, '#c8300a'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(o.x, y, 5.2, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(255,230,160,.8)'; ctx.lineWidth = .8; ctx.stroke(); continue; } ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(o.x, y, 0, o.x, y, 11); g.addColorStop(0, 'rgba(160,230,255,.85)'); g.addColorStop(1, 'rgba(80,120,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, y, 11, 0, 6.3); ctx.fill(); ctx.restore();
      const g2 = ctx.createRadialGradient(o.x - 1, y - 1.2, .5, o.x, y, 4.2); g2.addColorStop(0, '#f4ffff'); g2.addColorStop(.5, '#6ad2ff'); g2.addColorStop(1, '#2a5ad8'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(o.x, y, 3.6, 0, 6.3); ctx.fill(); }
    for (const f of S.fb || []) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 1; k < 5; k++) { ctx.fillStyle = `rgba(255,${140 - k * 15},40,${.35 - k * .06})`; ctx.beginPath(); ctx.arc(f.x - f.vx * k * .018, f.y - f.vy * k * .018, 7 - k, 0, 6.3); ctx.fill(); } const g = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, 14); g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(.5, 'rgba(255,140,40,.6)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, 14, 0, 6.3); ctx.fill(); ctx.restore(); ctx.fillStyle = '#fff4c0'; ctx.beginPath(); ctx.arc(f.x, f.y, 3.5, 0, 6.3); ctx.fill(); }
  }
  function dsRaidDraw(h, time) {
    const K = DS_KINDS[h.dsr], x = h.x, y = h.y; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 9, 7, 2.6, 0, 0, 6.3); ctx.fill(); ctx.restore();
    const dead = h.state === 'dead', fl = h.hurtFlash > 0; ctx.save(); ctx.globalAlpha = Math.min(1, h.t / .5) * (dead ? Math.max(0, 1 - h.deadT / 1.4) : 1);
    drawGuy(x, y, 1.1, { face: h.face || -1, walk: !dead && h.ws === 'walk', t: h.t * 1.4, shirt: K.shirt, pants: K.pants, hair: K.hair, sword: true, real: K.real, swingAng: .2 + (h.sw || 0), lying: dead, flash: fl });
    ctx.restore();
    if (dead) return;
    if (h.cb > 0) { const k = Math.min(1, h.cb / 1.9), hx = x + (h.face || -1) * 9, hy = y - 9; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 6 + k * 9); g.addColorStop(0, 'rgba(255,240,170,.95)'); g.addColorStop(.5, 'rgba(255,140,40,.7)'); g.addColorStop(1, 'rgba(255,80,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, 6 + k * 9, 0, 6.3); ctx.fill(); ctx.restore(); }
    if (h.burn > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,120,30,.55)'; ctx.beginPath(); ctx.ellipse(x, y - 5, 6, 9, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    // the rank, small and see-through, over his head
    ctx.save(); ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 2.2; ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.fillStyle = h.dsr === 'E' ? 'rgba(255,190,110,.62)' : 'rgba(235,235,235,.58)'; ctx.strokeText(h.dsr, x, y - 24); ctx.fillText(h.dsr, x, y - 24); ctx.restore();
    if (h.hp < h.maxHp) { const bw = 20; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(x - bw / 2, y - 19, bw, 3); ctx.fillStyle = '#ff5a4a'; ctx.fillRect(x - bw / 2, y - 19, bw * Math.max(0, h.hp / h.maxHp), 3); }
  }
  // the energy (orbs) counter and the "open the dungeon" button
  const dsEnergy = document.createElement('div'); dsEnergy.id = 'dsEnergy'; dsEnergy.hidden = true; document.body.appendChild(dsEnergy);
  const dsOpenBtn = document.createElement('button'); dsOpenBtn.id = 'dsOpen'; dsOpenBtn.hidden = true; dsOpenBtn.innerHTML = '<span class="pt"></span><span class="tx">Abrir mazmorra</span>'; document.body.appendChild(dsOpenBtn);
  { const css = document.createElement('style'); css.textContent = `#dsEnergy { position: fixed; top: calc(82px + env(safe-area-inset-top)); left: calc(10px + env(safe-area-inset-left)); z-index: 39; padding: 3px 10px; border-radius: 12px; background: rgba(10,22,48,.72); border: 1.5px solid #6ac8ff; color: #bfeaff; font: bold 12px system-ui, sans-serif } #dsEnergy[hidden] { display: none }
    #dsOpen { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -100%); z-index: 41; display: flex; align-items: center; gap: 9px; padding: 8px 16px 8px 10px; border-radius: 999px; border: 1.5px solid rgba(210,185,255,.95); background: linear-gradient(180deg, rgba(58,34,120,.96), rgba(24,12,62,.96)); color: #f4ecff; font: bold 14px Georgia, 'Times New Roman', serif; letter-spacing: .03em; box-shadow: 0 5px 14px rgba(0,0,0,.55), 0 0 18px rgba(160,120,255,.65), inset 0 1px 0 rgba(255,255,255,.28); animation: dsFloat 1.8s ease-in-out infinite; cursor: pointer; -webkit-tap-highlight-color: transparent }
    #dsOpen::after { content: ''; position: absolute; left: 50%; bottom: -7px; width: 12px; height: 12px; margin-left: -6px; transform: rotate(45deg); background: rgba(24,12,62,.96); border-right: 1.5px solid rgba(210,185,255,.95); border-bottom: 1.5px solid rgba(210,185,255,.95) }
    #dsOpen .pt { flex: none; width: 24px; height: 24px; border-radius: 50%; background: radial-gradient(circle, #14083a 22%, transparent 24%), conic-gradient(from 0deg, #b79cff, #5a2ad8, #e8dcff, #5a2ad8, #b79cff); box-shadow: 0 0 10px rgba(190,150,255,.9); animation: dsSpin 2.4s linear infinite }
    #dsOpen:active { transform: translate(-50%, -96%) scale(.96) } #dsOpen[hidden] { display: none }
    @keyframes dsFloat { 50% { margin-top: -5px } } @keyframes dsSpin { to { transform: rotate(360deg) } }
    @keyframes dsPulse2 { 50% { box-shadow: 0 4px 0 #1e0a5a, 0 0 28px rgba(190,150,255,.95) } }`; document.head.appendChild(css); }
  dsOpenBtn.addEventListener('click', e => { e.stopPropagation(); if (dsCanOpen()) dsRaidStart(); });
  const dsCanOpen = () => dsOn() && !!city && !!city.ds && DS.ann && !city.ds.rd && !cine && !trans && !shopOpen && !city.ds.place && !dragon.dead && !heroes.some(h => (h.dsf || h.dsr) && h.state !== 'dead' && !h.gone) && Math.hypot(dragon.x - DS_EX, dragon.y - DS_EY) < 40;
  function dsOrbsUi() { const on = dsOn() && !!city && !!city.ds && (DS.ann || DS.orbs > 0); if (dsEnergy.hidden === on) dsEnergy.hidden = !on; if (on) { const tx = DS.fire ? '🔥 Stamina +' + DS.fire * DS_FIRE_PCT + '%' : ''; if (dsEnergy.textContent !== tx) dsEnergy.textContent = tx; if (!tx && !dsEnergy.hidden) dsEnergy.hidden = true; } const op = dsCanOpen(); if (dsOpenBtn.hidden === op) dsOpenBtn.hidden = !op; if (op && view) { dsOpenBtn.style.left = Math.max(98, Math.min(W - 98, (DS_EX - view.x) * ZOOM)) + 'px'; dsOpenBtn.style.top = Math.max(70, (DS_EY - 34 - view.y) * ZOOM) + 'px'; } }
  // ---------- decorations: hang the torch on any wall ----------
  const S_UI = { deco: document.createElement('button'), ov: document.createElement('div') };
  { const css = document.createElement('style'); css.textContent = `#dsDeco { position: fixed; top: calc(44px + env(safe-area-inset-top)); right: calc(12px + env(safe-area-inset-right)); z-index: 40; display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 11px; border-radius: 14px; border: 2px solid #ffcf7a; background: #4a3016; color: #ffe9b8; font: bold 12px system-ui, sans-serif; opacity: .95; animation: dsPulse 1.6s ease-in-out infinite }
    @keyframes dsPulse { 50% { box-shadow: 0 0 12px rgba(255,190,90,.7) } }
    #dsPlace { position: fixed; inset: 0; z-index: 66; display: none; flex-direction: column; justify-content: space-between; align-items: center; padding: 14px; touch-action: none; background: rgba(4,2,10,.35); font-family: system-ui, sans-serif }
    #dsPlace .tip { margin-top: calc(40px + env(safe-area-inset-top)); padding: 9px 14px; border-radius: 12px; background: rgba(40,26,12,.92); border: 2px solid #ffcf7a; color: #ffe9b8; font-size: 13px; text-align: center; max-width: 320px }
    #dsPlace .items { display: flex; gap: 8px; justify-content: center; margin-top: 8px } #dsPlace .items button { padding: 7px 12px; font-size: 13px } #dsPlace .items button.on { border-color: #ffcf7a; background: #5a3a14; color: #ffe9b8 }
    #dsPlace .row { display: flex; gap: 10px; margin-bottom: calc(18px + env(safe-area-inset-bottom)) }
    #dsPlace button { padding: 9px 14px; border-radius: 999px; border: 2px solid #9a86c8; background: #241840; color: #e8dcff; font: bold 13px system-ui, sans-serif }`; document.head.appendChild(css); }
  S_UI.deco.id = 'dsDeco'; S_UI.deco.hidden = true; S_UI.deco.innerHTML = '🔦 Decoraciones'; document.body.appendChild(S_UI.deco);
  S_UI.ov.id = 'dsPlace'; S_UI.ov.innerHTML = '<div><div class="tip" id="dsTip"></div><div class="items" id="dsItems"></div></div><div class="row"><button id="dsReplay">🔄 Repetir la introducción</button><button id="dsCancel">Cancelar</button></div>'; document.body.appendChild(S_UI.ov);
  function dsItemsUi() { const S = city && city.ds; if (!S) return; if (!S.sel || (S.sel === 'sword' && !DS.sword)) S.sel = 'torch'; const it = S_UI.ov.querySelector('#dsItems'); it.innerHTML = ''; for (const [k, lb, ok] of [['torch', '🔦 Antorcha', DS.have], ['sword', '🗡️ Espada de madera', DS.sword]]) { if (!ok) continue; const b = document.createElement('button'); b.textContent = lb + (k === 'torch' ? (DS.tx >= 0 ? ' ✔' : '') : (DS.sx >= 0 ? ' ✔' : '')); if (S.sel === k) b.className = 'on'; b.addEventListener('click', e => { e.stopPropagation(); S.sel = k; dsItemsUi(); }); it.appendChild(b); } S_UI.ov.querySelector('#dsTip').innerHTML = (S.sel === 'sword' ? '🗡️ Toca una <b>pared</b> para colgar la espada (boca abajo).' : '🔦 Toca una <b>pared</b> para colgar la antorcha.') + '<br>Toca un objeto colgado para <b>guardarlo</b>.'; }
  function dsPlaceClose() { S_UI.ov.style.display = 'none'; shopOpen = false; if (city && city.ds) city.ds.place = false; }
  S_UI.deco.addEventListener('click', () => { if (!dsOn() || shopOpen || cine) return; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); shopOpen = true; city.ds.place = true; dsItemsUi(); S_UI.ov.style.display = 'flex'; });
  S_UI.ov.querySelector('#dsCancel').addEventListener('click', e => { e.stopPropagation(); dsPlaceClose(); });
  S_UI.ov.querySelector('#dsReplay').addEventListener('click', e => { e.stopPropagation(); DS.done = false; DS.have = false; DS.ann = false; DS.tx = DS.ty = -1; DS.sx = DS.sy = -1; DS.sword = false; dsSave(); dsPlaceClose(); say('Sal y vuelve a entrar para ver la introducción', '#c8b8e8', true); });
  S_UI.ov.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || !view) return; const wx = view.x + e.clientX / ZOOM, wy = view.y + e.clientY / ZOOM, tx = Math.floor(wx / 32), ty = Math.floor(wy / 32);
    if (tx === DS.tx && ty === DS.ty) { DS.tx = DS.ty = -1; dsSave(); dsRehang(); dsSnd('chirp'); burst(tx * 32 + 16, ty * 32 + 18, 10, [255, 200, 110]); say('🔦 Antorcha guardada: cuélgala donde quieras', '#ffd34a', false); dsItemsUi(); return; }
    if (tx === DS.sx && ty === DS.sy) { DS.sx = DS.sy = -1; dsSave(); dsSnd('chirp'); burst(tx * 32 + 16, ty * 32 + 18, 10, [230, 200, 150]); say('🗡️ Espada guardada: cuélgala donde quieras', '#ffd34a', false); dsItemsUi(); return; }
    if (tx < 0 || ty < 0 || ty >= ROWS || tx >= COLS || grid[ty][tx] !== 1) { say('Tiene que ser una pared', '#ffb27a', false); return; }
    let near = false; for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = tx + ox, ny = ty + oy; if (nx >= 0 && ny >= 0 && ny < ROWS && nx < COLS && grid[ny][nx] === 0) near = true; }
    if (!near) { say('Esa pared da a la roca: elige una que se vea', '#ffb27a', false); return; }
    if (city.ds.sel === 'sword') { if ((tx === DS.tx && ty === DS.ty)) { say('Ahí ya está la antorcha', '#ffb27a', false); return; } DS.sx = tx; DS.sy = ty; dsSave(); dsSnd('chirp'); burst(tx * 32 + 16, ty * 32 + 18, 10, [230, 200, 150]); dsPlaceClose(); return; }
    if (tx === DS.sx && ty === DS.sy) { say('Ahí ya está la espada', '#ffb27a', false); return; }
    DS.tx = tx; DS.ty = ty; dsSave(); dsRehang(); dsSnd('chirp'); burst(tx * 32 + 16, ty * 32 + 18, 10, [255, 200, 110]); dsPlaceClose();
  });
  const dsPill = document.createElement('div'); dsPill.id = 'dsPill'; dsPill.hidden = true; dsPill.innerHTML = '<span class="t"></span><span class="bar"><i></i></span><span class="n"></span>'; document.body.appendChild(dsPill);
  { const css = document.createElement('style'); css.textContent = `#dsPill { position: fixed; top: calc(88px + env(safe-area-inset-top)); left: calc(14px + env(safe-area-inset-left)); z-index: 39; display: flex; flex-direction: column; align-items: center; gap: 3px; width: 150px; box-sizing: border-box; padding: 4px 8px 5px; border-radius: 12px; background: rgba(30,18,8,.78); border: 1.5px solid #c98a4a; color: #ffd9a0; font: bold 10.5px Georgia, serif; white-space: nowrap; } #dsPill .bar { width: 100%; height: 6px; border-radius: 3px; background: rgba(0,0,0,.55); overflow: hidden; border: 1px solid rgba(255,200,120,.35) } #dsPill .bar i { display: block; height: 100%; width: 0; border-radius: 3px; background: linear-gradient(90deg, #ff9a5a, #ffd34a); transition: width .5s } #dsPill .n { font: 9px system-ui, sans-serif; color: #e8c898; margin-top: -1px } #dsPill { user-select: none; -webkit-user-select: none; touch-action: manipulation; cursor: pointer } #dsPill[hidden] { display: none }`; document.head.appendChild(css); }
  let dsTapAt = 0; dsPill.addEventListener('pointerup', e => { e.stopPropagation(); const n = performance.now(); if (n - dsTapAt < 450) { dsTapAt = 0; if (dsOn() && !shopOpen && !cine && !(city && city.ds && city.ds.place)) dsAnnOpen(); } else dsTapAt = n; });
  // ---------- the portal's panel (so nobody walks in by accident) and the way to the town ----------
  const dsGate = document.createElement('div'); dsGate.id = 'dsGate';
  dsGate.innerHTML = `<div id="dsGateBox"><button id="dsGateX" aria-label="Cerrar">✕</button><div class="egg">🥚</div><h3>Dungeon Story</h3><p class="sub">Un modo aparte, desde cero</p><ul><li>Naces como un dragón recién salido del huevo: <b>20 de vida</b> y solo tu <b>lanzallamas</b>.</li><li>No cuentan tus <b>mejoras, habilidades, minis</b> ni el duende de tu partida normal.</li><li>Tu progreso de siempre <b>no se toca</b>: al salir todo sigue igual.</li></ul><div class="row"><button id="dsGateGo">Entrar</button><button id="dsGateNo">Ahora no</button></div></div>`;
  document.body.appendChild(dsGate);
  { const css = document.createElement('style'); css.textContent = `#dsGate { position: fixed; inset: 0; z-index: 69; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(40,24,12,.85), rgba(4,2,8,.95)); font-family: Georgia, 'Times New Roman', serif; animation: dsAnnIn .3s both }
    #dsGateBox { position: relative; width: min(90vw, 340px); padding: 18px 16px 16px; border-radius: 16px; background: linear-gradient(180deg, #f2e6c6, #dccba0); color: #2a1a0a; border: 3px solid #8a5a2a; box-shadow: 0 12px 40px rgba(0,0,0,.7), inset 0 0 0 2px rgba(255,255,255,.35); text-align: center }
    #dsGateBox .egg { font-size: 40px; line-height: 1; filter: drop-shadow(0 3px 2px rgba(0,0,0,.3)) } #dsGateBox h3 { margin: 4px 0 0; font-size: 20px; color: #5a2a0a } #dsGateBox .sub { margin: 2px 0 8px; font-size: 12px; color: #7a5a3a; font-style: italic }
    #dsGateBox ul { text-align: left; margin: 0 0 12px; padding-left: 18px; font-size: 13px; line-height: 1.4 } #dsGateBox li { margin-bottom: 4px }
    #dsGateBox .row { display: flex; gap: 10px; justify-content: center } #dsGateBox .row button { padding: 9px 18px; border-radius: 999px; font: bold 14px system-ui, sans-serif; border: 2px solid #8a5a2a; background: #e8d6a8; color: #4a2a10 } #dsGateGo { background: linear-gradient(180deg, #5ab84a, #2f7a2a) !important; border-color: #1f5a1a !important; color: #fff !important }
    #dsGateX { position: absolute; top: -13px; right: -4px; width: 34px; height: 34px; border-radius: 50%; border: 2px solid #fff; background: #d23a2a; color: #fff; font: bold 17px/1 system-ui, sans-serif; box-shadow: 0 3px 8px rgba(0,0,0,.5) }
    #dsTown { position: fixed; top: calc(78px + env(safe-area-inset-top)); right: calc(12px + env(safe-area-inset-right)); z-index: 40; display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 11px; border-radius: 14px; border: 2px solid #9fd0ff; background: #1f3350; color: #dcefff; font: bold 12px system-ui, sans-serif } #dsTown[hidden] { display: none }`; document.head.appendChild(css); }
  function dsGateOpen() { if (shopOpen) return; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); shopOpen = true; dsGate.style.display = 'flex'; }
  function dsGateClose() { dsGate.style.display = 'none'; shopOpen = false; }
  dsGate.querySelector('#dsGateX').addEventListener('click', dsGateClose); dsGate.querySelector('#dsGateNo').addEventListener('click', dsGateClose);
  dsGate.querySelector('#dsGateGo').addEventListener('click', () => { dsGateClose(); travel('dstory'); });
  const dsTownBtn = document.createElement('button'); dsTownBtn.id = 'dsTown'; dsTownBtn.hidden = true; dsTownBtn.innerHTML = '🏘️ Ir al pueblo'; document.body.appendChild(dsTownBtn);
  dsTownBtn.addEventListener('click', e => { e.stopPropagation(); if (dsOn() && city && city.ds && DS.ann && !city.ds.rd && !cine && !trans && !shopOpen && !city.ds.place) travel('dstown'); });
  function dsUi() { dsOrbsUi(); dtUi(); dvUi(); dbUi(); dwUi(); dthUi(); dgPotUi(); dqBoardUi(); dcFixUi(); dshopUi(); bigPillUi(); { const tv = dsOn() && !!city && !!city.ds && DS.ann && !city.ds.rd && !cine && !trans && !shopOpen && !city.ds.place; if (dsTownBtn.hidden === tv) dsTownBtn.hidden = !tv; } if (!bigD) { const pv = dsOn() && !!city && !!city.ds && DS.ann && !cine && !trans && !shopOpen && !(city.ds.banT > 0) && !dsAnn.open; if (dsPill.hidden === pv) dsPill.hidden = !pv; if (pv) { const ri = dsRankInfo(), t1 = '🏷️ Mazmorra · Rango ' + ri.letter, n1 = ri.max ? 'MÁXIMO' : ri.have + ' / ' + ri.need + ' héroes', w = ri.max ? 100 : Math.round(ri.have / ri.need * 100); const [te, be, ne] = [dsPill.querySelector('.t'), dsPill.querySelector('.bar i'), dsPill.querySelector('.n')]; if (te.textContent !== t1) te.textContent = t1; if (ne.textContent !== n1) ne.textContent = n1; be.style.width = w + '%'; } } const on = dsOn() && !!city && !!city.ds && DS.have && !cine && !trans && !shopOpen && !city.ds.place; if (S_UI.deco.hidden === on) S_UI.deco.hidden = !on; if (!dsOn() && S_UI.ov.style.display === 'flex') { S_UI.ov.style.display = 'none'; } }
  registerMap({ id: 'dstory', challenge: true, hidden: true, name: 'Dungeon Story', label: 'Dungeon Story', ico: '🥚', boss: '—', region: 'Desafíos', level: 1, xp: 0, wave: 2,
    grid: () => DS_MAP, paint: m => drawDungeonTiles(m), fights: [], citizens: 0, start: { x: 1.7, y: 4.55 }, testStart: { x: 1.7, y: 4.55 }, greeting: '🥚 Dungeon Story', bg: '#020104', wide: () => !!(city && city.ds && city.ds.portalOn && !city.ds.won),
    torches: () => [], light: () => city && city.ds && city.ds.place ? 'rgba(1,0,4,.62)' : 'rgba(1,0,4,.985)', onEnter: () => dsEnter(), update: dt => dsUpdate(dt), drawGround: t => dsGround(t), drawWorld: t => dsWorld(t), drawHud: top => dsHud(top) });
