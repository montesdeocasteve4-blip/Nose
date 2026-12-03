  // ---------- Attacks panel: the buttons as they look in the game, and a small demo of each attack ----------
  let atkSel = 's2', atkPv = null, atkViewLv = 0;
  const atkSkillOf = sl => sl === 's1' ? (atkOwn.storm && LO.s1 === 'storm' ? 'storm' : 'fire') : sl === 's4' ? 'awake' : LO[sl];
  const ATK_ST = { fire: ['radial-gradient(circle at 40% 35%,#ff9a3c,#d23a12 70%)', '#ffcf6b', '255,120,30'], claw: ['radial-gradient(circle at 40% 35%,#9a8cb0,#4a3d63 70%)', '#e9d8b8', '180,160,230'], fly: ['radial-gradient(circle at 40% 35%,#8ac8f0,#2a5a8a 70%)', '#cfe9ff', '120,190,255'], banner: ['radial-gradient(circle at 40% 35%,#f0c060,#8a4a10 70%)', '#ffe3a0', '255,190,80'], bite: ['radial-gradient(circle at 40% 35%,#7fd0ff,#1a4a8a 70%)', '#d8f2ff', '90,180,255'], potion: ['radial-gradient(circle at 40% 35%,#9af0a8,#1a7a4a 70%)', '#d8ffe0', '90,230,140'], tail: ['radial-gradient(circle at 40% 35%,#6ad8b8,#1f7a6a 70%)', '#bff0e0', '110,230,200'], storm: ['radial-gradient(circle at 40% 35%,#bfeaff,#2a6ad8 70%)', '#e8f6ff', '120,200,255'], awake: ['radial-gradient(circle at 40% 35%,#ffb84a,#c2300e 75%)', '#ffcf6b', '255,170,40'] };
  const ATK_META = { fire: ['Base', 'Mantén pulsado', 'Gasta combustible y se recarga'], claw: ['Habilidad', 'Enfriamiento 1 s', 'Daño 22'], fly: ['Habilidad', 'Enfriamiento 6 s', 'Salto con golpe al caer'], banner: ['Habilidad', 'Dura 15 s · enfriamiento 30 s', 'Hasta 3 esqueletos'], bite: ['Habilidad', 'Enfriamiento 12 s', '2 mordidas · daño 60'], potion: ['Habilidad', 'Enfriamiento 25 s', 'Cura 10% de tu vida'], tail: ['Habilidad', 'Enfriamiento 8 s', 'Golpe en círculo · daño 29 · aturde'], storm: ['Base', 'Mantén pulsado', 'Fija hasta 2 enemigos · +30% daño'], awake: ['Ulti', 'Se carga golpeando', '30 golpes'] };
  if (!document.getElementById('atkCss')) { const st = document.createElement('style'); st.id = 'atkCss'; st.textContent = `
    .atkTop { display:flex; gap:10px; align-items:stretch; margin-bottom:10px }
    .atkLegend { flex:1; font-size:12px; line-height:1.35; color:#e9d8b8; display:flex; flex-direction:column; justify-content:center; gap:6px }
    .atkLegend b { color:#ffd34a }
    .atkPad { position:relative; width:206px; height:206px; flex:none; border-radius:18px; background:radial-gradient(circle at 70% 75%,rgba(255,170,60,.18),rgba(0,0,0,.35)); border:2px solid #4a3a28 }
    .atkSlot { position:absolute; transition:transform .15s; cursor:pointer }
    .atkSlot:active { transform:scale(.93) }
    .atkC { border-radius:50%; display:flex; align-items:center; justify-content:center; box-sizing:border-box; color:#fff }
    .atkSlot i { position:absolute; left:-4px; top:-4px; width:20px; height:20px; border-radius:50%; background:#1c1430; border:2px solid #ffd34a; color:#ffd34a; font:bold 11px system-ui; display:flex; align-items:center; justify-content:center }
    .atkSlot.sel .atkC { outline:3px solid #fff; outline-offset:3px; animation:atkPulse 1.1s ease-in-out infinite }
    @keyframes atkPulse { 50% { outline-color:#ffd34a } }
    .atkPv { width:100%; height:200px; border-radius:14px; border:2px solid #6a5a40; display:block; background:#1a1420 }
    .atkInfo { margin:10px 2px 6px }
    .atkInfo .nm { font-size:18px; font-weight:bold; color:#ffd34a }
    .atkTag { display:inline-block; padding:1px 8px; margin-left:6px; border-radius:9px; background:#4a3318; border:1px solid #ffd34a; color:#ffe7a8; font-size:11px; vertical-align:middle }
    .atkChips span { display:inline-block; padding:2px 8px; margin:4px 4px 0 0; border-radius:9px; background:rgba(255,255,255,.08); font-size:11px; color:#e9d8b8 }
    .atkLvRow { display:flex; gap:8px; justify-content:center; margin:10px 0 8px }
    .atkLvChip { flex:1; max-width:92px; text-align:center; padding:6px 4px; border-radius:12px; background:rgba(255,255,255,.07); border:2px solid rgba(255,220,170,.22); color:#ffe7c0; font-size:15px; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px }
    .atkLvChip b { font-family:'Lilita One','Fredoka',system-ui,sans-serif; font-weight:400; font-size:15px }
    .atkLvChip.own { color:#ffd34a }
    .atkLvChip.sel { border-color:#ffd34a; background:rgba(255,211,74,.16) }
    .atkLvTxt { font-size:13px; line-height:1.5; margin:2px 4px 10px; color:#d8c8a8 }
    .atkLvTxt div { padding:1px 8px; border-radius:8px; opacity:.7 }
    .atkLvTxt div.on { background:rgba(255,211,74,.14); opacity:1; color:#fff1c8 }
    .atkLvTxt b { color:#ffd34a; font-weight:600; margin-right:4px }
    .atkUpBtn { width:100%; display:flex; justify-content:space-around; align-items:center; font-family:'Lilita One','Fredoka',system-ui,sans-serif; font-size:19px; padding:12px 10px; border-radius:14px; border:2px solid #ffe3a0; background:linear-gradient(180deg,#ffb04a,#d4691a); color:#3a1a08; box-shadow:0 4px 0 #8a4410; cursor:pointer }
    .atkUpBtn:disabled { filter:grayscale(.7) brightness(.7); box-shadow:none; cursor:default }
    .atkUpBtn.done { background:rgba(255,255,255,.08); border-color:rgba(255,220,170,.3); color:#ffe7c0; box-shadow:none; filter:none; justify-content:center; font-size:16px }
    .atkUpBtn .bad { color:#b02020; text-shadow:0 1px 0 rgba(255,255,255,.3) }
    .atkHave { text-align:center; font-size:12px; opacity:.6; margin-top:6px }
    .atkOpts { display:flex; gap:12px; justify-content:center; margin-top:6px }
    .atkOpt { text-align:center; font-size:11px; color:#e9d8b8; cursor:pointer; width:84px }
    .atkOpt.lock { opacity:.45; cursor:default }
    .atkOpt .atkC { margin:0 auto 4px }
    .atkOpt.cur .atkC { outline:3px solid #ffd34a; outline-offset:2px }
  `; document.head.appendChild(st); }
  function atkCirc(k, size, locked) { const t = ATK_ST[k]; return `<div class="atkC" style="width:${size}px;height:${size}px;background:${locked ? '#3a3a42' : t[0]};border:4px solid ${locked ? '#6a6a72' : t[1]};box-shadow:0 0 14px rgba(${t[2]},.5), inset 0 -5px 0 rgba(0,0,0,.25);font-size:${Math.round(size * .45)}px">${locked ? '🔒' : ATK[k].ico}</div>`; }
  function renderAttacks() {
    shopItems.innerHTML = ''; shopGold.innerHTML = '';
    const sk = atkSkillOf(atkSel), meta = ATK_META[sk], two = atkSel === 's2' || atkSel === 's3' || (atkSel === 's1' && atkOwn.storm), lvled = sk === 'fire' || sk === 'claw' || sk === 'fly' || sk === 'awake' || (sk === 'banner' && atkOwn.banner) || (sk === 'bite' && atkOwn.bite) || (sk === 'potion' && atkOwn.potion) || (sk === 'storm' && atkOwn.storm);
    if (lvled && (!atkViewLv || atkViewLv < 1 || atkViewLv > 3)) atkViewLv = atkLv[sk];
    if (!lvled) atkViewLv = 0;
    const slot = (sl, k, size, pos) => `<div class="atkSlot${atkSel === sl ? ' sel' : ''}" data-sl="${sl}" style="${pos}">${atkCirc(k, size)}<i>${sl[1]}</i></div>`;
    let h = `<div class="atkTop"><div class="atkLegend"><div>Así se ven tus botones en el juego. <b>Toca uno</b> para ver su ataque.</div><div><b>1</b> Ataque base<br><b>2 y 3</b> Habilidades<br><b>4</b> Ulti</div></div>
      <div class="atkPad">${slot('s4', 'awake', 66, 'right:10px;bottom:100px')}${slot('s1', 'fire', 80, 'right:4px;bottom:4px')}${slot('s2', LO.s2, 66, 'right:96px;bottom:10px')}${slot('s3', LO.s3, 56, 'right:98px;bottom:90px')}</div></div>
      <canvas id="atkPv" class="atkPv"></canvas>
      <div class="atkInfo"><div><span class="nm">${ATK[sk].ico} ${ATK[sk].name}</span><span class="atkTag">${meta[0]}</span></div>${lvled ? '' : `<div class="desc" style="margin-top:4px">${ATK[sk].desc}</div><div class="atkChips"><span>${meta[1]}</span><span>${meta[2]}</span></div>`}</div>${lvled ? atkLevelHtml(sk) : ''}`;
    if (two) { h += '<div class="name" style="margin:12px 0 4px;text-align:center;color:#ffe7a8">Cambiar el botón ' + atkSel[1] + ' por:</div><div class="atkOpts">'; for (const k of (atkSel === 's1' ? ['fire', 'storm'] : ['claw', 'fly', 'banner', 'bite', 'potion', 'tail'])) { const lock = (k === 'banner' && !atkOwn.banner) || (k === 'bite' && !atkOwn.bite) || (k === 'potion' && !atkOwn.potion) || (k === 'tail' && !atkOwn.tail); h += `<div class="atkOpt${lock ? ' lock' : ''}${LO[atkSel] === k ? ' cur' : ''}" data-k="${k}">${atkCirc(k, 52, lock)}<div>${ATK[k].name.replace(' del Dragón', '')}</div></div>`; } h += '</div>'; }
    else h += '<div class="desc" style="text-align:center;margin-top:8px;opacity:.7">Este botón no se puede cambiar.</div>';
    const wrap = document.createElement('div'); wrap.style.cssText = 'padding:2px'; wrap.innerHTML = h; shopItems.appendChild(wrap);
    for (const el of wrap.querySelectorAll('.atkSlot')) el.addEventListener('click', () => { atkSel = el.dataset.sl; atkViewLv = 0; renderAttacks(); });
    for (const el of wrap.querySelectorAll('.atkOpt:not(.lock)')) el.addEventListener('click', () => { const k = el.dataset.k, sl = atkSel, other = sl === 's2' ? 's3' : 's2'; if (LO[sl] !== k) { if (sl !== 's1' && LO[other] === k) LO[other] = LO[sl]; LO[sl] = k; saveAtk(); } atkViewLv = 0; renderAttacks(); });
    for (const el of wrap.querySelectorAll('.atkLvChip')) el.addEventListener('click', () => { atkViewLv = +el.dataset.lv; renderAttacks(); });
    const upBtn = wrap.querySelector('#atkUpgrade'); if (upBtn) upBtn.addEventListener('click', () => { if (upBtn.disabled) return; const L = +upBtn.dataset.lv, k = upBtn.dataset.k; if (atkLv[k] + 1 !== L || gold < ATK_LV_COST[k][L] || bestWave < ATK_LV_WAVE[k][L]) return; gold -= ATK_LV_COST[k][L]; atkLv[k] = L; saveAtk(); sfx('pick'); if (navigator.vibrate) navigator.vibrate(30); renderAttacks(); });
    atkPreviewStart(atkSkillOf(atkSel), lvled ? atkViewLv : 1);
  }
  function atkLevelHtml(k) { // three levels: they are shown by the demo, not explained in text
    const own = atkLv[k], view = atkViewLv, L = view, cost = ATK_LV_COST[k][L], wv = ATK_LV_WAVE[k][L];
    let h = '<div class="atkLvRow">'; for (let i = 1; i <= 3; i++) h += `<div class="atkLvChip${view === i ? ' sel' : ''}${i <= own ? ' own' : ''}" data-lv="${i}">${i <= own ? '★' : '🔒'}<b>Nv ${i}</b></div>`; h += '</div><div class="atkLvTxt">'; for (let i = 1; i <= 3; i++) h += `<div class="${view === i ? 'on' : ''}"><b>Nv ${i}</b> ${ATK_LV_TXT[k][i - 1]}</div>`; h += '</div>';
    if (L <= own) h += `<button class="atkUpBtn done" disabled>✔ Nivel ${L}${L === own ? ' · actual' : ''}</button>`;
    else if (L === own + 1) { const okG = gold >= cost, okW = PROFILE === 'test' || bestWave >= wv, ok = okG && okW; h += `<button id="atkUpgrade" class="atkUpBtn" data-lv="${L}" data-k="${k}" ${ok ? '' : 'disabled'}><span>⬆️ Mejorar</span><span class="${okG ? '' : 'bad'}">🪙 ${cost}</span><span class="${okW ? '' : 'bad'}">🌊 ${wv}</span></button><div class="atkHave">Tienes 🪙 ${Math.floor(gold)} · mejor oleada 🌊 ${bestWave}</div>`; }
    else h += `<button class="atkUpBtn done" disabled>🔒 Primero el nivel ${own + 1}</button>`;
    return h;
  }
  function atkPreviewStart(skill, lv) {
    const elecPv = skill === 'storm'; if (elecPv) skill = 'fire';
    const types = ['knight', 'archer', 'squire']; spawnHero(types[Math.floor(Math.random() * types.length)], 0, 0); const foe = heroes.pop();
    const pv = { skill, lv: elecPv ? 1 : lv || 1, t: 0, last: performance.now(), foe, elec: elecPv }; atkPv = pv;
    const loop = () => { if (atkPv !== pv || !shopOpen || panelMode !== 'atk') { if (atkPv === pv) atkPv = null; return; } const cvp = document.getElementById('atkPv'); if (!cvp) { atkPv = null; return; } const now = performance.now(); pv.t += Math.min(.05, (now - pv.last) / 1000); pv.last = now; try { drawAtkPv(cvp, pv); } catch (e) { atkPv = null; return; } requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  function drawAtkPv(cvp, pv) {
    const dp = Math.min(2, window.devicePixelRatio || 1), cw = Math.max(200, cvp.clientWidth), ch = 200;
    if (cvp.width !== Math.round(cw * dp) || cvp.height !== Math.round(ch * dp)) { cvp.width = Math.round(cw * dp); cvp.height = Math.round(ch * dp); }
    const c2 = cvp.getContext('2d'), old = ctx; ctx = c2;
    try {
      c2.setTransform(dp, 0, 0, dp, 0, 0); c2.clearRect(0, 0, cw, ch);
      const bg = c2.createLinearGradient(0, 0, 0, ch); bg.addColorStop(0, '#2a2230'); bg.addColorStop(1, '#3d3040'); c2.fillStyle = bg; c2.fillRect(0, 0, cw, ch);
      c2.strokeStyle = 'rgba(255,255,255,.06)'; c2.lineWidth = 1; for (let x = 0; x < cw; x += 34) { c2.beginPath(); c2.moveTo(x, 90); c2.lineTo(x - 24, ch); c2.stroke(); } for (let y = 100; y < ch; y += 22) { c2.beginPath(); c2.moveTo(0, y); c2.lineTo(cw, y); c2.stroke(); }
      const awk = pv.skill === 'awake', S = awk ? 1.1 : 1.75, ux = cw / S, gy = awk ? 138 : 84; // world units: the scene is ux wide
      c2.save(); c2.scale(S, S);
      const T = { fire: 4.8, claw: 3.6, fly: 4, banner: 6.2, awake: 4.6, bite: 5, potion: 4.2, tail: 3.2 }[pv.skill], tt = pv.t % T, foe = pv.foe, t = pv.t;
      const dx0 = Math.max(48, ux * .2), fx0 = Math.min(ux - 34, ux * .72);
      Object.assign(foe, { x: fx0, y: gy, vx: 0, vy: 0, face: -1, t, state: 'walk', hurtFlash: 0, deadT: 0, hp: 100, maxHp: 100, burn: 0, flyH: 0 });
      const fd = Object.assign({}, dragon, { x: dx0, y: gy, vx: 0, vy: 0, t, face: 1, firing: false, flyH: 0, inv: 0, dead: false, fly: null, claw: 0, lunge: 0, wet: 0, hp: dragon.maxHp, hero: false, foe: false });
      let hpF = 1, foeDead = 0, extra = null, shadow = true, dscale = 1;
      const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
      const flame = (x0, y0, x1, y1, a) => { for (let i = 0; i < 22; i++) { const u = (t * 2.6 + i / 22) % 1, px = x0 + (x1 - x0) * u, py = y0 + (y1 - y0) * u + Math.sin(i * 7 + t * 9) * (2 + u * 7), r = 2 + u * 7; c2.fillStyle = `rgba(${u < .35 ? '255,230,120' : u < .7 ? '255,140,40' : '210,60,25'},${(1 - u) * .85 * a})`; c2.beginPath(); c2.arc(px, py, r, 0, Math.PI * 2); c2.fill(); } };
      const slash = (x, y, k, flip, sc, gold) => { if (k <= 0 || k >= 1) return; sc = sc || 1; c2.save(); c2.translate(x, y); c2.rotate(flip ? .5 : -.5); c2.scale(sc, sc); if (gold) { c2.save(); c2.globalCompositeOperation = 'lighter'; c2.strokeStyle = `rgba(255,190,70,${.7 * (1 - k)})`; c2.lineWidth = 7 * (1 - k) + 2; for (let j = 0; j < 4; j++) { c2.beginPath(); c2.arc(-9 + j * 6, 0, 18 + j * 2, -1.1 + k * .6, 1.0 + k * .4); c2.stroke(); } c2.restore(); } c2.strokeStyle = gold ? `rgba(255,246,200,${1 - k})` : `rgba(255,255,255,${1 - k})`; c2.lineWidth = 3.2 * (1 - k) + 1; for (let j = 0; j < (gold ? 4 : 3); j++) { c2.beginPath(); c2.arc(gold ? -9 + j * 6 : -6 + j * 6, 0, (gold ? 18 : 14) + j * 2, -1.1 + k * .6, 1.0 + k * .4); c2.stroke(); } c2.restore(); };
      const sparks = (x, y, k, n) => { if (k <= 0 || k >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + 1, r = 4 + k * 16; c2.fillStyle = `rgba(255,${200 + (i % 3) * 20},120,${1 - k})`; c2.beginPath(); c2.arc(x + Math.cos(a) * r, y - 8 + Math.sin(a) * r * .8, 2 * (1 - k) + .6, 0, Math.PI * 2); c2.fill(); } };
      const skels = [];
      const dtp = Math.min(.05, Math.max(0, t - (pv.pt === undefined ? t : pv.pt))); pv.pt = t; if (tt < (pv.ptt || 0) || !pv.fire) { pv.fire = []; pv.mets = []; pv.spk = []; pv.fb = false; pv.hits = 0; pv.acc = 0; pv.fdAt = undefined; pv.lastTick = -1; pv.nums = []; pv.cl = []; } pv.ptt = tt;
      pv.nums = pv.nums || []; for (const q of pv.nums) q.age += dtp; pv.nums = pv.nums.filter(q => q.age < 1.1);
      const numAt = (x, y, txt, col) => pv.nums.push({ x, y, txt, col: col || '#fff', age: 0 });
      for (const q of pv.fire) { q.life += dtp; q.x += q.vx * dtp; q.y += q.vy * dtp; } pv.fire = pv.fire.filter(q => q.life < q.max);
      for (const q of pv.spk) { q.life += dtp; q.x += q.vx * dtp; q.y += q.vy * dtp; q.vy += 200 * dtp; } pv.spk = pv.spk.filter(q => q.life < q.max);
      const emit = (n, f) => { pv.acc += n * dtp * 60; while (pv.acc >= 1) { pv.acc -= 1; pv.fire.push(f()); } };
      const burstP = (x, y, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 120; pv.spk.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, life: 0, max: .4 + Math.random() * .5 }); } };
      if (pv.skill === 'fire') {
        const PL = pv.lv || 1, tf = Math.max(0, Math.min(tt, 3.7) - .5), cum = .225 * (PL === 1 ? tf : PL === 2 ? 1.35 * tf : (tf <= 3 ? 1.35 * tf + 1.15 / 6 * tf * tf : 1.35 * tf + 1.15 / 6 * 9 + 1.15 * (tf - 3))); // total damage so far (lv3 keeps growing)
        hpF = Math.max(0, 1 - (tt > .8 ? cum - .15 : 0)); if (hpF <= 0 && pv.fdAt === undefined) pv.fdAt = tt;
        const on = tt > .5 && (pv.fdAt === undefined || tt < pv.fdAt + .25) && tt < 3.7; fd.firing = on;
        if (on) { const kt = Math.floor((tt - .5) / .45); if (kt > pv.lastTick && hpF > 0) { pv.lastTick = kt; const mm = PL === 1 ? 1 : PL === 2 ? 1.35 : 1.35 + Math.min(1.15, (kt + 1) * .45 / 3 * 1.15); numAt(fx0, gy - 34, '-' + Math.round(20 * mm), PL === 1 ? '#ffd9a0' : '#9fd8ff'); }
          emit(3, () => { const ang = (Math.random() - .5) * .45, sp = 170 + Math.random() * 80; return { x: dx0 + 14, y: gy - 4, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, max: .4 + Math.random() * .2, size: 3 + Math.random() * 2, lv: PL }; }); foe.burn = 1; if (Math.floor(tt * 14) % 2) foe.hurtFlash = .1; }
        if (pv.fdAt !== undefined) { foeDead = tt - pv.fdAt; foe.burn = 0; }
      } else if (pv.skill === 'claw') {
        const PL = pv.lv || 1, swings = PL === 1 ? [.5, 1.5, 2.5] : [.5, 1.2, 1.9, 2.6], dmgF = .12 * (PL === 3 ? 1.4 : PL === 2 ? 1.15 : 1), big = PL === 3;
        let off = 0; for (const a of swings) { const k = (tt - a) / .5; if (k > 0 && k < 1) off = Math.max(off, Math.sin(k * Math.PI) * (fx0 - dx0 - (big ? 34 : 26))); }
        fd.x = dx0 + off; fd.lunge = off > 2 ? .1 : 0;
        { const R = big ? 38 : 30, gcol = big ? 'rgba(255,215,120,.55)' : 'rgba(255,255,255,.3)'; c2.save(); c2.setLineDash([4, 4]); c2.strokeStyle = gcol; c2.lineWidth = 1.4; c2.beginPath(); c2.ellipse(fx0 - 6, gy + 8, R, R * .42, 0, 0, Math.PI * 2); c2.stroke(); c2.restore(); // the reach of the claw
          const cad = PL === 1 ? 1 : .7, prog = tt < .5 ? 1 : ((tt - .5) % cad) / cad; c2.fillStyle = 'rgba(0,0,0,.45)'; c2.fillRect(dx0 - 16, gy + 20, 32, 4); c2.fillStyle = PL === 1 ? '#bfa8e8' : '#ffd34a'; c2.fillRect(dx0 - 16, gy + 20, 32 * prog, 4); c2.font = 'bold 9px Fredoka, system-ui, sans-serif'; c2.textAlign = 'left'; c2.fillStyle = '#e9d8b8'; c2.fillText(cad.toFixed(1) + ' s', dx0 + 19, gy + 24.5); }
        swings.forEach((a, i) => { if (tt > a + .22 && !pv.cl[i]) { pv.cl[i] = true; numAt(fx0 - 4, gy - 30, '-' + Math.round(22 * (PL === 3 ? 1.4 : PL === 2 ? 1.15 : 1)), big ? '#ffe28a' : '#fff'); } });
        for (const a of swings) { const k = (tt - a - .22) / .35; slash(fx0 - 6, gy - 12, k, a > 1, big ? 1.35 : 1, big); sparks(fx0 - 4, gy, k, big ? 12 : 7); }
        let hits = 0; for (const a of swings) { if (tt > a + .22) hits++; if (tt > a + .22 && tt < a + .4) { foe.hurtFlash = .1; foe.x += big ? 10 : 7; } }
        hpF = Math.max(.04, 1 - hits * dmgF);
      } else if (pv.skill === 'fly') {
        const k = (tt - .35) / .8; let landed = tt > 1.15;
        if (k > 0 && k < 1) { fd.x = dx0 + (fx0 - 24 - dx0) * ease(k); fd.flyH = Math.sin(k * Math.PI) * 30; }
        if (landed) fd.x = fx0 - 24; if (tt > 2.6) { fd.x = fx0 - 24 + (dx0 - (fx0 - 24)) * ease((tt - 2.6) / .8); }
        if (landed && tt < 1.9) { const kk = (tt - 1.15) / .6; c2.strokeStyle = `rgba(200,230,255,${1 - kk})`; c2.lineWidth = 3 * (1 - kk) + 1; c2.beginPath(); c2.ellipse(fx0 - 24, gy + 8, 6 + kk * 34, 3 + kk * 12, 0, 0, Math.PI * 2); c2.stroke(); sparks(fx0 - 22, gy + 6, kk, 8); if (kk < .25) { foe.hurtFlash = .1; } foe.x += Math.min(1, kk * 2) * 10; hpF = 1 - .45 * Math.min(1, kk * 3); } else if (tt >= 1.9) hpF = .55;
        shadow = false; c2.fillStyle = 'rgba(0,0,0,.3)'; c2.beginPath(); c2.ellipse(fd.x, gy + 12, 12 - fd.flyH * .12, 4, 0, 0, Math.PI * 2); c2.fill();
      } else if (pv.skill === 'banner') {
        const PL = pv.lv || 1, B = { x: dx0 + 26, y: gy + 8, t: Math.min(14, Math.max(0, tt - .2)), life: PL >= 2 ? 17 : 15 };
        if (PL >= 3 && tt > .25 && tt < .8) { const kk = (tt - .25) / .55; c2.strokeStyle = `rgba(255,210,110,${1 - kk})`; c2.lineWidth = 4 * (1 - kk) + 1; c2.beginPath(); c2.ellipse(B.x, B.y + 4, 10 + kk * 62, (10 + kk * 62) * .4, 0, 0, Math.PI * 2); c2.stroke(); }
        const defs = [[1.0, 'sword'], [2.8, 'bow'], [4.2, 'sword']]; let dmgT = 0;
        defs.forEach(([a, kind], i) => { if (tt < a) return; const age = tt - a, sx0 = B.x + 8 + i * 5, y = gy + 2 + (i - 1) * 8; let x = sx0, st = 'walk'; if (kind === 'sword') { x = Math.min(fx0 - 22 + i * 2, sx0 + age * 34); if (x >= fx0 - 24 + i * 2) st = 'att'; } else { x = sx0 + 24; } skels.push({ kind, x, y, st, age, i }); });
        let hits = 0; for (const sk of skels) { if (sk.kind === 'sword' && sk.st === 'att') hits += Math.max(0, tt - 1.2) * .22; if (sk.kind === 'bow') hits += Math.max(0, tt - 3.1) * .18; }
        hpF = Math.max(0, 1 - hits * .55); if (hpF <= 0.02) { hpF = 0; foeDead = Math.max(0, tt - 5.2); } if (tt > 5.9) { /* the banner fades */ }
        c2.save(); if (tt > 5.4) c2.globalAlpha = Math.max(0, 1 - (tt - 5.4) / .6); if (tt > .2) { const g = ease((tt - .2) / .3); c2.translate(B.x, B.y); c2.scale(g, g); c2.translate(-B.x, -B.y); drawBanner(B, t); } c2.restore();
        extra = () => { for (const sk of skels) { c2.save(); if (tt > 5.4 && PL < 3) c2.globalAlpha = Math.max(0, 1 - (tt - 5.4) / .6); if ((sk.kind === 'sword' && PL >= 2) || PL >= 3) { c2.save(); c2.globalCompositeOperation = 'lighter'; const ag = c2.createRadialGradient(sk.x, sk.y - 6, 2, sk.x, sk.y - 6, 16); ag.addColorStop(0, `rgba(255,215,110,${.55 + .15 * Math.sin(t * 5)})`); ag.addColorStop(1, 'rgba(255,170,60,0)'); c2.fillStyle = ag; c2.beginPath(); c2.arc(sk.x, sk.y - 6, 16, 0, Math.PI * 2); c2.fill(); c2.restore(); } const m = { kind: sk.kind, x: sk.x, y: sk.y, vx: sk.st === 'att' || sk.kind === 'bow' ? 0 : 30, vy: 0, face: 1, state: 'walk', st: 0, t: t + sk.i, cd: 0, hurt: 0, hurtFlash: 0, deadT: 0, rise: Math.max(0, .5 - sk.age), level: 1, noGear: true, r: 8, hp: 1, maxHp: 1 }; drawSkeleton(m); c2.restore();
            if (sk.kind === 'bow' && tt < 5.4) { const q = (t * 1.1 + .3) % 1, ax = sk.x + 8 + (fx0 - 10 - sk.x - 8) * q; c2.strokeStyle = '#f6e0a0'; c2.lineWidth = 1.4; c2.beginPath(); c2.moveTo(ax - 5, gy - 12 + (-q * (1 - q)) * 14); c2.lineTo(ax + 2, gy - 12 + (-q * (1 - q)) * 14); c2.stroke(); }
            if (sk.kind === 'sword' && sk.st === 'att' && Math.floor(t * 3 + sk.i) % 2) slash(sk.x + 12, sk.y - 8, (t * 3 + sk.i) % 1, false); } };
      } else if (pv.skill === 'bite') {
        const L3 = (pv.lv || 1) >= 3, nB = L3 ? 3 : 2, fD = L3 ? .3 : .5, dD = L3 ? .45 : .55, bD = L3 ? .3 : .45, per = fD + dD + bD + (L3 ? 0 : .4), tEnd = .4 + (nB - 1) * per + fD + dD + bD; // two bites (three, faster, at level 3): form, dash, chomp
        let ph = 'idle', st = 0, bi = -1; for (let i = 0; i < nB; i++) { const a = .4 + i * per; if (tt >= a && tt < a + fD) { ph = 'form'; st = tt - a; bi = i; } else if (tt >= a + fD && tt < a + fD + dD) { ph = 'dash'; st = tt - a - fD; bi = i; } else if (tt >= a + fD + dD && tt < a + fD + dD + bD) { ph = 'bite'; st = tt - a - fD - dD; bi = i; } }
        const k = ph === 'dash' ? Math.min(1, st / dD) : ph === 'bite' ? 1 : 0; fd.x = dx0 + (fx0 - 30 - dx0) * (ph === 'idle' ? 0 : bi === 0 ? k : .6 + .4 * k); if (ph === 'idle' && tt > tEnd) fd.x = dx0 + (fx0 - 30 - dx0) * (1 - ease((tt - tEnd) / 1)); else if (ph === 'idle' && tt > .4) fd.x = dx0 + (fx0 - 30 - dx0) * .6;
        if (ph !== 'idle') { drawGhostShark({ x: fd.x, y: gy + 4, face: 1, state: ph === 'form' ? 'sharkForm' : ph === 'dash' ? 'sharkDash' : 'sharkBite', st: ph === 'form' && L3 ? st * 1.6 : st, t, sharkK: .55, lv3: L3 }); }
        if (ph === 'bite') { const jx = fx0 - 8, jy = gy - 10, kk = Math.min(1, st / .16), gap = (1 - kk) * 14, f = Math.max(0, 1 - st / bD); c2.save(); c2.translate(jx, jy); c2.scale(.62, .62); for (const dir of [-1, 1]) { c2.fillStyle = L3 ? `rgba(150,225,255,${.9 * f})` : `rgba(110,190,245,${.9 * f})`; c2.strokeStyle = `rgba(15,50,110,${.8 * f})`; c2.lineWidth = 2; c2.beginPath(); c2.ellipse(0, dir * (gap + 12), 34, 13, 0, dir < 0 ? Math.PI : 0, dir < 0 ? Math.PI * 2 : Math.PI); c2.fill(); c2.stroke(); c2.fillStyle = `rgba(255,255,255,${f})`; for (let j = -3; j <= 3; j++) { c2.beginPath(); c2.moveTo(j * 9 - 4, dir * (gap + 2)); c2.lineTo(j * 9, dir * (gap + 2) - dir * 10); c2.lineTo(j * 9 + 4, dir * (gap + 2)); c2.closePath(); c2.fill(); } } c2.restore(); sparks(fx0 - 6, gy, st / bD, 8); if (st < .1) foe.hurtFlash = .1; foe.x += Math.min(1, st * 5) * 8; }
        { let done = 0; for (let i = 0; i < nB; i++) if (tt >= .4 + i * per + fD + dD + .05) done++; hpF = 1 - done / nB; if (done >= nB) foeDead = tt - (.4 + (nB - 1) * per + fD + dD + .05); }
        shadow = ph === 'idle'; if (!shadow) { c2.fillStyle = 'rgba(0,0,0,.3)'; c2.beginPath(); c2.ellipse(fd.x, gy + 12, 12, 4, 0, 0, Math.PI * 2); c2.fill(); }
      } else if (pv.skill === 'tail') {
        const sp = (tt - .6) / .5, hit = tt > .85; hpF = hit ? .72 : 1;
        if (hit && tt < 1.05) { foe.hurtFlash = .1; foe.x += 6; }
        extra = () => { if (sp > 0 && sp < 1) { c2.save(); c2.translate(dx0, gy + 4); c2.scale(1, .55); c2.rotate(sp * 7); c2.strokeStyle = `rgba(255,255,255,${1 - sp})`; c2.lineWidth = 5; c2.beginPath(); c2.arc(0, 0, 44, 0, 3.6); c2.stroke(); c2.strokeStyle = `rgba(110,230,200,${1 - sp})`; c2.lineWidth = 3; c2.beginPath(); c2.arc(0, 0, 39, .4, 4); c2.stroke(); c2.restore(); } };
      } else if (pv.skill === 'potion') {
        const up1 = ease((tt - .3) / .7), tilt = ease((tt - 1) / .5) * 1.6, pour = tt > 1.4 && tt < 2.9; hpF = 1;
        extra = () => { const bx = dx0 + 6, by = gy - 38 - up1 * 12; c2.save(); c2.translate(bx, by); c2.rotate(tilt); c2.fillStyle = '#bff2d0'; c2.strokeStyle = '#1a4a30'; c2.lineWidth = 1.4; c2.beginPath(); c2.roundRect(-5, -4, 10, 12, 3); c2.fill(); c2.stroke(); c2.fillRect(-2.4, -9, 4.8, 5); c2.strokeRect(-2.4, -9, 4.8, 5); c2.fillStyle = '#c8a06a'; c2.fillRect(-3, -11, 6, 3); c2.fillStyle = '#3ad87a'; c2.fillRect(-4, 1, 8, 6); c2.restore();
          if (pour) { for (let i = 0; i < 9; i++) { const u = (t * 2.2 + i / 9) % 1; c2.fillStyle = `rgba(110,255,160,${1 - u})`; c2.beginPath(); c2.arc(dx0 + 6 - 4 * u + Math.sin(i * 3 + t * 8) * 2, by + 6 + u * 30, 1.6 + (1 - u), 0, Math.PI * 2); c2.fill(); } const k = (tt - 1.4) / 1.5; c2.strokeStyle = `rgba(120,255,170,${.8 * (1 - k)})`; c2.lineWidth = 2.4; c2.beginPath(); c2.ellipse(dx0, gy + 10, 8 + k * 26, 3 + k * 9, 0, 0, Math.PI * 2); c2.stroke(); for (let i = 0; i < 5; i++) { const u = (k * 1.2 + i * .18) % 1; c2.fillStyle = `rgba(150,255,190,${1 - u})`; c2.font = 'bold 8px system-ui'; c2.fillText('+', dx0 - 14 + i * 7, gy - 12 - u * 26); } } };
      } else if (pv.skill === 'awake') {
        // the real thing: a fireball rises over the dragon, bursts into 9 small fireballs that fan out and hunt the target
        const rise = Math.min(1, Math.max(0, (tt - .3) / .7)), bx = dx0, by = gy - 12 - 120 * rise;
        if (tt > .3 && tt < 1.05) { emit(3, () => ({ x: bx + (Math.random() - .5) * 8, y: by + 6, vx: (Math.random() - .5) * 30, vy: 40 + Math.random() * 30, life: 0, max: .35, size: 3 })); extra = () => { const r = 8 + rise * 10, g = c2.createRadialGradient(bx, by, 1, bx, by, r * 1.8); g.addColorStop(0, '#fffbe0'); g.addColorStop(.4, '#ffb03a'); g.addColorStop(1, 'rgba(255,80,20,0)'); c2.fillStyle = g; c2.beginPath(); c2.arc(bx, by, r * 1.8, 0, Math.PI * 2); c2.fill(); }; }
        if (tt >= 1.05 && !pv.fb) { pv.fb = true; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .35; pv.mets.push({ x: bx, y: gy - 132, vx: Math.cos(a) * 160, vy: Math.sin(a) * 160, t: 0 }); } burstP(bx, gy - 132, 30); }
        for (let i = pv.mets.length - 1; i >= 0; i--) { const m = pv.mets[i]; m.t += dtp; if (m.t > .25) { const ax = fx0 - m.x, ay = (gy - 6) - m.y, al = Math.hypot(ax, ay) || 1, sp = 240 + m.t * 260; m.vx += (ax / al * sp - m.vx) * Math.min(1, dtp * 6); m.vy += (ay / al * sp - m.vy) * Math.min(1, dtp * 6); } else m.vy += 60 * dtp; m.x += m.vx * dtp; m.y += m.vy * dtp; if (Math.random() < .7) pv.fire.push({ x: m.x, y: m.y, vx: -m.vx * .1, vy: -m.vy * .1, life: 0, max: .3, size: 3 }); if (Math.hypot(fx0 - m.x, gy - 6 - m.y) < 12 || m.t > 2.5) { burstP(m.x, m.y, 14); pv.hits++; foe.hurtFlash = .1; pv.mets.splice(i, 1); } }
        hpF = Math.max(0, 1 - pv.hits / 9); if (pv.hits >= 9) { pv.deadAt = pv.deadAt === undefined ? tt : pv.deadAt; foeDead = tt - pv.deadAt; } else pv.deadAt = undefined;
        const mets = pv.mets, ex0 = extra; extra = () => { if (ex0) ex0(); for (const m of mets) { const g = c2.createRadialGradient(m.x, m.y, 1, m.x, m.y, 9); g.addColorStop(0, '#fff6c0'); g.addColorStop(.45, '#ff9a2a'); g.addColorStop(1, 'rgba(255,60,20,0)'); c2.fillStyle = g; c2.beginPath(); c2.arc(m.x, m.y, 9, 0, Math.PI * 2); c2.fill(); } };
      }
      // the dragon and the soldier
      if (shadow) { c2.fillStyle = 'rgba(0,0,0,.3)'; c2.beginPath(); c2.ellipse(fd.x, gy + 12, 13 * dscale, 4, 0, 0, Math.PI * 2); c2.fill(); }
      drawDragon(fd);
      foe.hp = Math.max(0.01, hpF * 100); if (foeDead > 0) { foe.state = 'dead'; foe.deadT = foeDead; }
      c2.save(); if (foeDead > 0) c2.globalAlpha = Math.max(0, 1 - foeDead / 1.4); drawHero(foe); c2.restore();
      if (foe.burn) { for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; c2.fillStyle = `rgba(255,${120 + i * 15},40,${(1 - q) * .8})`; c2.beginPath(); c2.arc(foe.x + Math.sin(i * 5) * 6, foe.y - 6 - q * 20, 3 * (1 - q) + 1, 0, Math.PI * 2); c2.fill(); } }
      if (extra) extra();
      c2.save(); c2.globalCompositeOperation = 'lighter'; for (const q of pv.fire) { const k = q.life / q.max, c = flameColor(k, q.lv); if (pv.elec) { c2.strokeStyle = `rgba(170,235,255,${.9 * (1 - k * .7)})`; c2.lineWidth = 1.6; c2.beginPath(); c2.moveTo(q.x, q.y); c2.lineTo(q.x - q.vx * .03 + (Math.random() - .5) * 5, q.y - q.vy * .03 + (Math.random() - .5) * 5); c2.lineTo(q.x - q.vx * .06, q.y - q.vy * .06 + (Math.random() - .5) * 6); c2.stroke(); continue; } c2.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${.75 * (1 - k * .8)})`; c2.beginPath(); c2.arc(q.x, q.y, q.size, 0, Math.PI * 2); c2.fill(); } for (const q of pv.spk) { const k = q.life / q.max; c2.fillStyle = `rgba(255,${200 - k * 120},60,${1 - k})`; c2.fillRect(q.x - 1, q.y - 1, 2, 2); } c2.restore();
      for (const q of pv.nums) { c2.globalAlpha = Math.max(0, 1 - q.age / 1.1); c2.font = 'bold 11px Fredoka, system-ui, sans-serif'; c2.textAlign = 'center'; c2.lineWidth = 3; c2.strokeStyle = 'rgba(0,0,0,.75)'; c2.strokeText(q.txt, q.x, q.y - q.age * 18); c2.fillStyle = q.col; c2.fillText(q.txt, q.x, q.y - q.age * 18); } c2.globalAlpha = 1;
      c2.restore();
    } finally { ctx = old; }
  }
  document.getElementById('cfgBtn').addEventListener('click', () => openShop('cfg'));
  document.getElementById('closeShop').addEventListener('click', closeShop);

  // ---------- HUD buttons that get in the way fade out ----------
  const hudA = { me: 1, boss: 1, arena: 1 };
  const HUD_IDS = ['panelBtns', 'cfgBtn', 'fireBtn', 'clawBtn', 'flyBtn', 'awakeBtn', 'quickSum', 'cheerA', 'cheerB'];
  let hudRects = [], hudRectT = 0;
  function hudFade(actors, blocked) {
    if (--hudRectT <= 0) { // the layout barely changes: measure only now and then
      hudRectT = 30;
      hudRects = HUD_IDS.map(id => { const el = document.getElementById(id); if (!el) return null; const r = el.getBoundingClientRect(); return r.width ? { el, r } : null; }).filter(Boolean);
    }
    for (const { el, r } of hudRects) {
      const on = blocked(r.left, r.top, r.right, r.bottom);
      if (el._faded !== on) { el._faded = on; el.style.opacity = on ? '.3' : ''; }
    }
  }
