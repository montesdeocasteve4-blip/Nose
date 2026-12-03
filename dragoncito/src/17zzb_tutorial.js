  // ---------- Tutorial (Configuración → Tutorial): a weak but tough practice knight while the 4 basic attacks are explained ----------
  let TUT = null;
  const TUT_STEPS = [
    { ico: '🛡️', col: '#8ab4ff', t: 'Caballero de práctica', d: 'Es muy débil y aguanta mucho: <b>no puede vencerte</b> ni morir hasta el final. Te enseño tus 4 ataques básicos, uno por uno.', next: true },
    { ico: '🕹️', col: '#9be28a', t: 'Moverte', d: 'Usa el <b>joystick</b> <span class="k">WASD</span> <span class="k">flechas</span> y acércate al caballero.', done: T => T.walk > 160, prog: T => T.walk / 160 },
    { ico: '🔥', col: '#ff9a3c', b: 'fire', t: 'Fuego', d: 'Mantén pulsado el botón <b>🔥</b> <span class="k">Espacio</span>. Gasta combustible y se recarga solo.', done: T => T.fireT > 1, prog: T => T.fireT / 1 },
    { ico: '🐾', col: '#b9a0f0', b: 'claw', t: 'Rasguño', d: 'Toca <b>🐾</b> <span class="k">X</span>. Zarpazo rápido de daño 22, se recarga en 1 s. Hazlo <b>2 veces</b>.', done: T => T.claws >= 2, prog: T => T.claws / 2 },
    { ico: '🪽', col: '#7cc4f4', b: 'fly', t: 'Vuelo', d: 'Toca <b>🪽</b> <span class="k">V</span>. Saltas, no te pueden golpear en el aire y haces un golpe al caer. Se recarga en 6 s.', done: T => T.flew, prog: T => T.flew ? 1 : 0 },
    { ico: '🐉', col: '#ffcf6b', b: 'awake', t: 'Despertar', d: 'Tu ulti: se carga golpeando (30 golpes). Te la dejé <b>cargada gratis</b>. Toca <b>🐉</b> <span class="k">C</span>.', done: T => T.sawAwake && !awake, prog: T => T.sawAwake ? 1 : 0 },
    { ico: '⚔️', col: '#ff6a6a', b: 'fire claw fly awake', t: 'A acabar con él', d: 'Ahora sí puede caer. Usa lo que aprendiste y <b>derrótalo</b>.', done: T => T.hero.state === 'dead' },
    { ico: '🏆', col: '#ff6a6a', b: 'fire claw fly awake', t: 'Combate real', d: 'Ahora un <b>caballero de verdad</b>: pega y no se deja. Derrótalo para ganar <b>experiencia</b> y subir al nivel 2.', done: T => T.real && T.hero.state === 'dead' },
    { ico: '🎓', col: '#ffd34a', t: '¡Tutorial completo!', d: T => (T.grant ? '¡Subiste al <b>nivel 2</b>! ' : '¡Ganaste el combate! ') + 'En la mazmorra te esperan oleadas de héroes, el brasero y la tienda.', next: true, last: true },
  ];
  function tutBox() {
    let b = document.getElementById('tutBox');
    if (!b) {
      if (!document.getElementById('tutCss')) { const st = document.createElement('style'); st.id = 'tutCss'; st.textContent = `
        #tutBox { position:fixed; top:8px; left:50%; transform:translateX(-50%); width:min(440px,94vw); z-index:8; box-sizing:border-box; padding:12px; border-radius:18px; background:linear-gradient(180deg,rgba(38,24,56,.96),rgba(20,12,32,.96)); border:2px solid var(--c,#ffd34a); color:#f3e6c8; font:15px/1.4 system-ui,sans-serif; box-shadow:0 6px 22px rgba(0,0,0,.55),0 0 18px -4px var(--c,#ffd34a); display:flex; gap:12px; align-items:flex-start }
        #tutBox[hidden] { display:none }
        #tutBox .tutIco { flex:none; width:54px; height:54px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:30px; background:radial-gradient(circle at 40% 35%,rgba(255,255,255,.22),rgba(0,0,0,.35)); border:3px solid var(--c,#ffd34a) }
        #tutBox .tutMain { flex:1; min-width:0 }
        #tutBox .tutStep { font-size:11px; letter-spacing:.08em; text-transform:uppercase; opacity:.65 }
        #tutBox .tutT { font-size:19px; font-weight:700; color:var(--c,#ffd34a); margin:1px 0 4px }
        #tutBox b { color:#fff }
        #tutBox .k { display:inline-block; padding:0 6px; margin:0 1px; border-radius:6px; background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.3); font-size:12px; font-weight:600 }
        #tutBox .tutBar { height:8px; border-radius:5px; background:rgba(255,255,255,.12); margin-top:9px; overflow:hidden }
        #tutBox .tutBar i { display:block; height:100%; width:0; background:var(--c,#ffd34a); border-radius:5px; transition:width .15s }
        #tutBox .tutRow { display:flex; gap:8px; justify-content:flex-end; margin-top:10px }
        #tutBox button { font:inherit; font-size:14px; font-weight:600; padding:7px 14px; border-radius:11px; border:2px solid #ffe3a0; background:linear-gradient(180deg,#ffb04a,#d4691a); color:#3a1a08; cursor:pointer }
        #tutBox button:disabled { opacity:.4; cursor:default }
        #tutBox button.ghost { background:rgba(255,255,255,.08); color:#e9d8b8; border-color:rgba(255,220,170,.3); font-weight:400 }
        body.tut #panelBtns, body.tut #quickSum, body.tut #edBtn, body.tut #intBtn, body.tut #lvPanel, body.tut #dsPill, body.tut #rest { display:none !important }
        body.tut #fireBtn, body.tut #clawBtn, body.tut #flyBtn, body.tut #awakeBtn { visibility:hidden !important }
        body.tut[data-b~="fire"] #fireBtn, body.tut[data-b~="claw"] #clawBtn, body.tut[data-b~="fly"] #flyBtn, body.tut[data-b~="awake"] #awakeBtn { visibility:visible !important; animation:tutGlow 1s ease-in-out infinite }
        @keyframes tutGlow { 50% { filter:drop-shadow(0 0 14px #ffd34a) brightness(1.25) } }`; document.head.appendChild(st); }
      b = document.createElement('div'); b.id = 'tutBox'; document.body.appendChild(b);
    }
    return b;
  }
  function tutRender() {
    const T = TUT, S = TUT_STEPS[T.step], b = tutBox(); b.hidden = false; b.style.setProperty('--c', S.col);
    document.body.dataset.b = S.b || '';
    b.innerHTML = `<div class="tutIco">${S.ico}</div><div class="tutMain"><div class="tutStep">Paso ${T.step + 1} de ${TUT_STEPS.length}</div><div class="tutT">${S.t}</div><div>${typeof S.d === 'function' ? S.d(T) : S.d}</div>${S.prog ? '<div class="tutBar"><i id="tutBarI"></i></div>' : ''}<div class="tutRow"></div></div>`;
    const row = b.querySelector('.tutRow'), lock = btn => { btn.disabled = true; setTimeout(() => { btn.disabled = false; }, 1200); }; // (a short wait so a double tap can't skip two steps)
    if (!S.last) { const q = document.createElement('button'); q.className = 'ghost'; q.textContent = 'Salir'; q.addEventListener('click', tutExit); row.appendChild(q); }
    if (S.next) { const n = document.createElement('button'); n.textContent = S.last ? 'Volver a la mazmorra' : 'Siguiente ▶'; n.addEventListener('click', () => S.last ? tutExit() : tutGo(T.step + 1)); lock(n); row.appendChild(n); }
    if (!row.children.length) row.remove();
  }
  function tutGo(i) {
    const T = TUT; T.step = i; const d = dragon;
    if (i === 2) T.fireT = 0;
    if (i === 3) T.claws = 0;
    if (i === 4) T.flew = false;
    if (i === 7) { d.hp = d.maxHp; T.real = false; T.spawnIn = 1.5; } // (the real knight comes in a moment, after an ultimate has ended)
    if (i === 8) { T.grant = T.lv0 < 2; if (T.grant) { realBackup = null; addXp(Math.max(0, lvNeed(1) - (up.xp || 0))); } } // (the reward is real: it is saved)
    if (i === 5) { d.hits = awakeHits(); T.sawAwake = false; }
    tutRender();
  }
  function startTutorial() {
    closeShop(); reset();
    const T = TUT = { step: 0, lo: { ...LO }, gold, walk: 0, fireT: 0, claws: 0, flew: false, sawAwake: false, lv0: up.lv || 1, px: dragon.x, py: dragon.y, pcc: 0, hero: null };
    realBackup = { up: { ...up }, maxHp: dragon.maxHp }; for (const k in up) up[k] = 0; setLevel(1); // (the practice runs at level 1, so the dummy knight survives; your real level comes back on exit)
    Object.assign(LO, { s1: 'fire', s2: 'claw', s3: 'fly' });
    calm = false; brazier.lit = true; brazier.heat = 1; waveActive = true; nextHeroIn = 1e9;
    wave = 1; spawnHero('knight', BIG_CX, (BIG_HALL.y0 + 3) * TILE); wave = 0;
    const h = T.hero = heroes[heroes.length - 1];
    Object.assign(h, { hp: 1500, maxHp: 1500, dmg: 1, speed: 30, xpAmt: 0 });
    h.onKill = k => { if (!TUT || TUT.step >= 6) return false; k.hp = k.maxHp; say('¡Se recupera! Sigue practicando', '#9ad8ff'); return true; };
    document.body.classList.add('tut');
    tutRender();
  }
  function tutExit() {
    const T = TUT; if (!T) return; TUT = null;
    if (realBackup) { Object.assign(up, realBackup.up); dragon.maxHp = realBackup.maxHp; dragon.hp = Math.min(dragon.hp, dragon.maxHp); realBackup = null; }
    tutBox().hidden = true; document.body.classList.remove('tut'); delete document.body.dataset.b; Object.assign(LO, T.lo);
    try { localStorage.setItem(SK('gold'), String(Math.max(0, Math.floor(T.gold)))); } catch (e) {}
    reset();
  }
  function tutUpdate(dt) {
    const T = TUT, d = dragon; if (!T || T.step < 0) return;
    T.walk += Math.hypot(d.x - T.px, d.y - T.py); T.px = d.x; T.py = d.y;
    if (d.firing) T.fireT += dt;
    if (d.clawCd > T.pcc + .01) T.claws++;
    T.pcc = d.clawCd;
    if (d.fly) T.flew = true;
    if (awake) T.sawAwake = true;
    if (T.step === 5 && !awake && !T.sawAwake) d.hits = Math.max(d.hits, awakeHits());
    if (!d.dead) d.hp = Math.max(d.hp, d.maxHp * (T.step >= 7 ? .35 : .5));
    if (T.step === 7 && !T.real && !awake && (T.spawnIn -= dt) <= 0) { T.real = true; wave = 1; spawnHero('knight', BIG_CX, (BIG_HALL.y0 + 3) * TILE); wave = 0; T.hero = heroes[heroes.length - 1]; waveActive = true; }
    if (T.hero.state === 'dead' && T.step < 8 && (T.step < 7 || T.real)) { waveActive = false; nextHeroIn = 1e9; }
    const S = TUT_STEPS[T.step], bar = S.prog && document.getElementById('tutBarI'); if (bar) bar.style.width = Math.round(Math.max(0, Math.min(1, S.prog(T))) * 100) + '%';
    if (S.done && S.done(T)) tutGo(T.step + 1);
  }
