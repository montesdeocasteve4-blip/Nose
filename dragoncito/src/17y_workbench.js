  // ===== The repair bench (the great dungeon): a second pocket in the top wall, next to the merchant. No shopkeeper: stand on its rug and your tools are here =====
  let WB_AX = 15.5 * 32, WB_C0 = 14, WB_C1 = 16; // (the great dungeon places it: see setDungeonLayout)
  const WB = { on: false, k: 0, wait: 0, open: false, cool: false, puf: [] };
  function wbPuf(n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.random() * 26; WB.puf.push({ x: WB_AX + Math.cos(a) * r, y: MC_AY - 26 + Math.sin(a) * r * .5, vx: Math.cos(a) * 36, vy: -16 - Math.random() * 26, t: 0, life: .6 + Math.random() * .4, r: 3 + Math.random() * 4, c: Math.random() < .5 ? '255,210,120' : '200,200,210' }); } for (let i = 0; i < 10; i++) sparks.push({ x: WB_AX + (Math.random() - .5) * 50, y: MC_AY - 30 + (Math.random() - .5) * 24, vx: (Math.random() - .5) * 80, vy: -30 - Math.random() * 50, life: 0, max: .6, col: [255, 200, 90] }); }
  function wbUpdate(dt) {
    for (let i = WB.puf.length - 1; i >= 0; i--) { const p = WB.puf[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; if (p.t > p.life) WB.puf.splice(i, 1); }
    const want = calm && !cine && !trans && state === 'play';
    if (want && !WB.on) { WB.wait += dt; if (WB.wait > 1.1) { WB.on = true; WB.wait = 0; wbPuf(12); } }
    else if (!want && WB.on) { WB.on = false; WB.wait = 0; wbPuf(14); if (WB.open) wbClose(); } else if (!want) WB.wait = 0;
    WB.k = WB.on ? Math.min(1, WB.k + dt / .8) : Math.max(0, WB.k - dt / .3);
    if (grid[MC_ROW]) { const walk = WB.on && WB.k > .5 ? 0 : 1; for (let c = WB_C0; c <= WB_C1; c++) grid[MC_ROW][c] = walk; }
    if (WB.k < .5 && dragon.y < MC_AY + 30 && dragon.x > WB_AX - 40 && dragon.x < WB_AX + 40) dragon.y = MC_AY + 40;
    const onRug = Math.abs(dragon.x - WB_AX) < 28 && dragon.y < MC_AY + 31;
    if (WB.on && WB.k > .95 && !WB.open && !shopOpen && !restAsk && !editOn) { if (WB.cool) { if (!onRug) WB.cool = false; } else if (onRug && !dragon.dead) wbOpen(); }
  }
  // ---- the pocket ----
  function wbDrawAlcove(time) {
    const k = WB.k; if (k <= .001) return; const ease = k * k * (3 - 2 * k), hw = MC_W / 2 * Math.min(1, ease * 1.12), ax = WB_AX, y0 = -3.5 * 32, yw = 34;
    ctx.save(); ctx.translate(0, MC_AY);
    ctx.beginPath(); ctx.rect(ax - hw - 16, y0 - 8, hw * 2 + 32, yw - y0 + 8); ctx.clip();
    ctx.fillStyle = '#15110f'; ctx.fillRect(ax - hw, y0, hw * 2, yw - y0);
    const wl = ctx.createRadialGradient(ax, y0 + 64, 6, ax, y0 + 64, 110); wl.addColorStop(0, 'rgba(255,190,100,.26)'); wl.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = wl; ctx.fillRect(ax - hw, y0, hw * 2, yw - y0);
    ctx.fillStyle = '#3a2616'; ctx.fillRect(ax - hw, -12, hw * 2, yw + 12); ctx.strokeStyle = 'rgba(0,0,0,.35)'; for (let x = ax - hw; x < ax + hw; x += 14) { ctx.beginPath(); ctx.moveTo(x, -12); ctx.lineTo(x, yw); ctx.stroke(); }
    ctx.fillStyle = '#7a1e2e'; ctx.fillRect(ax - 26, 4, 52, yw - 4); ctx.fillStyle = '#e8b84a'; ctx.fillRect(ax - 26, 4, 52, 2); // the rug you stand on
    const reveal = Math.max(0, Math.min(1, (k - .55) / .45));
    if (reveal > 0) { ctx.globalAlpha = reveal; const t = time;
      // pegboard with hanging tools
      ctx.fillStyle = '#4a3220'; ctx.fillRect(ax - hw + 4, y0 + 26, hw * 2 - 8, 70); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; for (let y = y0 + 36; y < y0 + 96; y += 10) { ctx.beginPath(); ctx.moveTo(ax - hw + 4, y); ctx.lineTo(ax + hw - 4, y); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,.25)'; for (let x = ax - hw + 10; x < ax + hw - 6; x += 9) for (let y = y0 + 32; y < y0 + 94; y += 14) ctx.fillRect(x, y, 1.4, 1.4);
      const hx = ax - hw + 12; ctx.lineCap = 'round';
      ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx, y0 + 40); ctx.lineTo(hx, y0 + 62); ctx.stroke(); ctx.fillStyle = '#9aa4b0'; ctx.strokeStyle = '#2a3038'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(hx - 6, y0 + 36, 12, 7, 1.5); ctx.fill(); ctx.stroke(); // a hammer
      ctx.strokeStyle = '#8a94a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + 18, y0 + 38); ctx.lineTo(hx + 18, y0 + 66); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(hx + 18, y0 + 38, 4, Math.PI * .1, Math.PI * 1.9); ctx.stroke(); // a wrench
      ctx.fillStyle = '#b8c0c8'; ctx.strokeStyle = '#2a3038'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx + 34, y0 + 38); ctx.lineTo(hx + 52, y0 + 40); ctx.lineTo(hx + 52, y0 + 46); ctx.lineTo(hx + 34, y0 + 50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(hx + 28, y0 + 41, 7, 7); // a saw
      ctx.fillStyle = '#e8dcc0'; ctx.strokeStyle = '#5a4a2a'; ctx.beginPath(); ctx.roundRect(hx + 30, y0 + 56, 30, 20, 1.5); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#3a6a9a'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(hx + 34, y0 + 63); ctx.lineTo(hx + 56, y0 + 63); ctx.moveTo(hx + 34, y0 + 68); ctx.lineTo(hx + 50, y0 + 68); ctx.moveTo(hx + 38, y0 + 58); ctx.lineTo(hx + 38, y0 + 74); ctx.stroke(); // a blueprint
      // the bench itself
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(ax - hw + 8, -2, hw * 2 - 10, 8);
      ctx.fillStyle = '#6a4a2a'; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(ax - hw + 6, -24, hw * 2 - 12, 26, 3); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9a6a3c'; ctx.fillRect(ax - hw + 7, -25, hw * 2 - 14, 6);
      ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1; for (let x = ax - hw + 20; x < ax + hw - 8; x += 20) { ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x, 1); ctx.stroke(); }
      ctx.fillStyle = '#b8a070'; ctx.beginPath(); ctx.roundRect(ax - 10, -14, 20, 8, 1.5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a2a14'; ctx.fillRect(ax - 2, -11, 4, 2); // a drawer
      const gear = (gx, gy, r, a, col) => { ctx.fillStyle = col; ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 16; i++) { const rr = i % 2 ? r * .72 : r, aa = a + i * Math.PI / 8; ctx.lineTo(gx + Math.cos(aa) * rr, gy + Math.sin(aa) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a2018'; ctx.beginPath(); ctx.arc(gx, gy, r * .28, 0, 6.3); ctx.fill(); };
      gear(ax - hw + 24, -33, 8, t * .8, '#c8a050'); gear(ax - hw + 36, -29, 5, -t * 1.3 + .3, '#9aa4b0'); // two cogs that turn
      ctx.fillStyle = '#4a4a54'; ctx.strokeStyle = '#1a1a20'; ctx.beginPath(); ctx.moveTo(ax + hw - 34, -25); ctx.lineTo(ax + hw - 10, -25); ctx.lineTo(ax + hw - 13, -32); ctx.lineTo(ax + hw - 28, -32); ctx.lineTo(ax + hw - 31, -29); ctx.closePath(); ctx.fill(); ctx.stroke(); // a small anvil
      if (Math.floor(t * 3) % 4 === 0) { ctx.fillStyle = '#ffd34a'; for (let i = 0; i < 4; i++) ctx.fillRect(ax + hw - 22 + Math.sin(t * 30 + i * 2) * 7, -36 - ((t * 40 + i * 9) % 12), 1.6, 1.6); } // sparks
      ctx.fillStyle = '#e8b030'; ctx.fillRect(ax - 3, -30, 6, 5); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(ax - 1, -34, 2, 4); // a pot of oil
      // sign and lantern
      ctx.fillStyle = '#5a3a22'; ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(ax - 30, y0 + 8, 60, 15, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffe7a8'; ctx.font = 'bold 6.5px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('REPARACIONES', ax, y0 + 15.5);
      const lsw = Math.sin(t * 1.6) * 3, lx = ax + hw - 16 + lsw, ly = y0 + 40; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ax + hw - 16, y0 + 26); ctx.lineTo(lx, ly - 7); ctx.stroke(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 34); lg.addColorStop(0, 'rgba(255,190,90,.6)'); lg.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = lg; ctx.fillRect(lx - 34, ly - 34, 68, 68); ctx.restore(); ctx.fillStyle = '#ffd98a'; ctx.strokeStyle = '#3a2208'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(lx - 4, ly - 7, 8, 11, 2); ctx.fill(); ctx.stroke();
      ctx.globalAlpha = 1; }
    ctx.restore();
    ctx.save(); ctx.translate(0, MC_AY); ctx.lineCap = 'butt'; ctx.strokeStyle = '#2a2236'; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(ax - hw - 7, yw); ctx.lineTo(ax - hw - 7, y0 + 5); ctx.lineTo(ax + hw + 7, y0 + 5); ctx.lineTo(ax + hw + 7, yw); ctx.stroke(); ctx.strokeStyle = '#6a607a'; ctx.lineWidth = 11; ctx.stroke();
    for (const p of WB.puf) { const q = p.t / p.life; ctx.fillStyle = `rgba(${p.c},${(1 - q) * .8})`; ctx.beginPath(); ctx.arc(p.x, p.y - MC_AY, p.r * (.6 + q), 0, 6.3); ctx.fill(); }
    ctx.restore();
  }
  // ---- the panel: the tools that were behind the merchant ----
  const wbCss = document.createElement('style');
  wbCss.textContent = `
    #wbPanel { position: fixed; inset: 0; z-index: 70; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 40%, rgba(70,40,18,.82), rgba(6,4,2,.95)); font-family: Georgia, 'Times New Roman', serif }
    #wbBox { position: relative; width: min(330px, 94vw); padding: 16px 14px 14px; border-radius: 18px; color: #f3e6cc; background: linear-gradient(180deg, #4a3220, #2a1c12 60%, #1c120a); border: 3px solid #9a7a4a; box-shadow: 0 12px 40px rgba(0,0,0,.6), inset 0 0 0 2px rgba(0,0,0,.35) }
    #wbBox h2 { margin: 0; text-align: center; font-size: 19px; font-style: italic; letter-spacing: .06em; color: #f0d090; text-shadow: 0 1px 0 #000 } #wbBox p { margin: 2px 0 12px; text-align: center; font-size: 10px; letter-spacing: .22em; text-transform: uppercase; opacity: .6 }
    #wbGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px } .wbCard { padding: 12px 6px 10px; border-radius: 13px; text-align: center; cursor: pointer; background: linear-gradient(180deg, #6a4a2a, #3a2614); border: 2px solid #b8924a; box-shadow: 0 3px 0 #120a04, inset 0 1px 0 rgba(255,255,255,.12) } .wbCard:active { transform: translateY(2px); box-shadow: 0 1px 0 #120a04 }
    .wbCard .ic { display: block; font-size: 30px; line-height: 1.1 } .wbCard b { display: block; margin-top: 3px; font-size: 13px } .wbCard small { display: block; font-size: 10px; opacity: .7; margin-top: 1px } .wbCard.lock { filter: grayscale(.8) brightness(.7) }
    #wbClose { display: block; width: 100%; margin-top: 11px; padding: 10px; border-radius: 12px; border: 2px solid #b8924a; background: linear-gradient(180deg, #5a3e22, #321f10); color: #f3e6cc; font: bold 14px Georgia, serif; cursor: pointer }
  `;
  document.head.appendChild(wbCss);
  const wbEl = document.createElement('div'); wbEl.id = 'wbPanel'; document.body.appendChild(wbEl);
  function wbRender() {
    const lvOk = PROFILE === 'test' || (up.lv || 1) >= INT_LV;
    const items = [['📖', 'Almanaque', 'Todo lo que sabes', () => openShop('alm'), false], ['⚔️', 'Ataques', 'Tus habilidades', () => openShop('atk'), false], ['🔥', 'Intensidad', lvOk ? 'Fuego y daño' : 'Nivel ' + INT_LV, () => { intensBtn.click(); }, !lvOk], ['🧸', 'Minis', 'Tus compañeros', () => mnOpen(), false], ['🎭', 'Skins', 'Accesorios', () => skOpen(), false]];
    wbEl.innerHTML = '<div id="wbBox"><h2>🔧 Mesa de reparaciones</h2><p>Tus herramientas</p><div id="wbGrid"></div><button id="wbClose">Cerrar</button></div>';
    const grid = wbEl.querySelector('#wbGrid');
    for (const [ico, name, sub, go, locked] of items) { const b = document.createElement('div'); b.className = 'wbCard' + (locked ? ' lock' : ''); b.innerHTML = `<span class="ic">${locked ? '🔒' : ico}</span><b>${name}</b><small>${sub}</small>`; b.addEventListener('click', () => { if (locked) return; wbClose(); go(); }); grid.appendChild(b); }
    wbEl.querySelector('#wbClose').addEventListener('click', wbClose);
  }
  function wbOpen() { if (WB.open) return; resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); WB.open = true; shopOpen = true; wbRender(); wbEl.style.display = 'flex'; }
  function wbClose() { if (!WB.open) return; WB.open = false; wbEl.style.display = 'none'; shopOpen = false; WB.cool = true; }
  wbEl.addEventListener('click', e => { if (e.target === wbEl) wbClose(); });
