  // ===== The dungeon's rank (taken from Dungeon Story): the great dungeon starts at rank F, and the climb is steep: only heroes beaten in waves count =====
  const BR_NEED = [300, 900, 2700, 8100, 24300, 72900]; // heroes to rise from each rank to the next (x3 every time)
  let BR = { kills: 0, wave: 0, top: 0, pend: null }; // kills: heroes beaten in its waves; wave: where its last save point was; top: the furthest wave you have cleared (it opens the portals)
  try { const o = JSON.parse(localStorage.getItem(SK('bigrank')) || 'null'); if (o) { if (isFinite(o.kills)) BR.kills = Math.max(0, o.kills | 0); if (isFinite(o.wave)) BR.wave = Math.max(0, o.wave | 0); if (isFinite(o.top)) BR.top = Math.max(0, o.top | 0); BR.top = Math.max(BR.top, BR.wave); if (typeof o.pend === 'string') BR.pend = o.pend; } } catch (e) {}
  const brSave = () => { try { localStorage.setItem(SK('bigrank'), JSON.stringify(BR)); } catch (e) {} };
  const brSaveWave = () => { BR.wave = wave; brSave(); };
  if (BR.top > bestWave) bestWave = BR.top; // (your cleared waves count for the attack upgrades)
  const portalOpen = p => PROFILE === 'test' || (p.need || 0) <= BR.top, roomOpen = () => true; // (the whole room of portals stays walled up until you have cleared wave 10)
  function brTop(w) { // a cleared wave may open a new portal
    if (!bigD || w <= BR.top) return; const before = BIG_PORTALS.filter(portalOpen); BR.top = w; brSave();
    for (const p of BIG_PORTALS) if (!before.includes(p) && portalOpen(p)) say('🔓 ¡Se abrió un portal: ' + p.label.replace(/^\S+\s/, '') + '!', '#9fffb4', true);
  }
  function brAddKill(h) {
    if (!bigD || mode !== 'dungeon' || !waveActive || h.counted || h.watcher || h.fake || h.clone || h.mclone || h.boss || h.mini || h.static) return; h.counted = true;
    const before = dsRankInfo(BR.kills, BR_NEED).letter; BR.kills++; if (BR.kills % 5 === 0) brSave(); const after = dsRankInfo(BR.kills, BR_NEED).letter;
    if (after !== before) { BR.pend = after; brSave(); say('🏷️ ¡Tu mazmorra subió a rango ' + after + '!', '#ffb27a', true); } // (the panel comes when the wave is over)
  }
  function bigPillUi() { // the same pill as in Dungeon Story, over the great dungeon
    const on = bigD && mode === 'dungeon' && !cine && !trans && !editOn && !shopOpen && !TUT; if (dsPill.hidden === on) dsPill.hidden = !on; if (!on) return;
    const ri = dsRankInfo(BR.kills, BR_NEED), t1 = '🏷️ Mazmorra · Rango ' + ri.letter, n1 = ri.max ? 'MÁXIMO' : ri.have + ' / ' + ri.need + ' héroes', w = ri.max ? 100 : Math.round(ri.have / ri.need * 100);
    const [te, be, ne] = [dsPill.querySelector('.t'), dsPill.querySelector('.bar i'), dsPill.querySelector('.n')];
    if (te.textContent !== t1) te.textContent = t1; if (ne.textContent !== n1) ne.textContent = n1; be.style.width = w + '%';
  }
  addEventListener('pagehide', brSave); document.addEventListener('visibilitychange', () => { if (document.hidden) brSave(); });
  setInterval(() => { if (shopOpen && !dsPill.hidden) dsPill.hidden = true; }, 80); // (the game is paused behind a panel, so the pill hides itself; the next frame shows it again)
  // ---- what the rank statue gives: +10% life while you are in the dungeon, placed or not ----
  const rankHpMul = () => bigD && deco.own.rankE ? 1.1 : 1;
  function rankHpSync() { // the life bar follows (the dragon keeps the same share of its life)
    const base = ((typeof cfg !== 'undefined' && cfg.bigHp) ? BIG_HP : 100) + 20 * up.hp, nm = Math.round(base * rankHpMul()); if (nm === dragon.maxHp) return;
    const r = dragon.maxHp > 0 ? dragon.hp / dragon.maxHp : 1; dragon.maxHp = nm; dragon.hp = Math.max(1, Math.min(nm, Math.round(r * nm)));
  }
  // ---- the rank-up panel ----
  const rkCss = document.createElement('style');
  rkCss.textContent = `
    #rkPanel { position: fixed; inset: 0; z-index: 72; display: none; align-items: center; justify-content: center; background: radial-gradient(ellipse at 50% 38%, rgba(70,40,110,.88), rgba(6,3,12,.96)); font-family: Georgia, 'Times New Roman', serif; animation: rkIn .35s both }
    @keyframes rkIn { from { opacity: 0 } to { opacity: 1 } } @keyframes rkPop { 0% { transform: scale(.3) rotate(-10deg); opacity: 0 } 60% { transform: scale(1.15) rotate(3deg); opacity: 1 } 100% { transform: none } } @keyframes rkGlow { 0%, 100% { box-shadow: 0 0 22px rgba(255,200,90,.5) } 50% { box-shadow: 0 0 44px rgba(255,220,120,.9) } }
    #rkBox { position: relative; width: min(340px, 92vw); padding: 22px 16px 16px; border-radius: 20px; text-align: center; color: #f6ead0; background: linear-gradient(180deg, #34244e, #1a1030 60%, #120a24); border: 3px solid #d8a63c; box-shadow: 0 14px 50px rgba(0,0,0,.65) }
    #rkBox .up { margin: 0; font-size: 11px; letter-spacing: .3em; text-transform: uppercase; color: #e8c870 } #rkBox h2 { margin: 4px 0 12px; font-size: 22px; font-style: italic; color: #fff2c8; text-shadow: 0 2px 0 #000 }
    #rkLet { width: 84px; height: 84px; margin: 0 auto 12px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font: bold 52px Georgia, serif; color: #fff2c0; background: radial-gradient(circle at 38% 32%, #f6d27a, #b8821e 70%, #6a4010); border: 4px solid #fff0b0; text-shadow: 0 3px 0 #6a3a08, 0 0 16px rgba(255,220,120,.8); animation: rkPop .7s both, rkGlow 2.2s infinite .7s }
    #rkBox p { margin: 0 0 12px; font-size: 13.5px; line-height: 1.45; opacity: .92 }
    #rkGift { display: flex; align-items: center; gap: 12px; text-align: left; padding: 10px 12px; margin-bottom: 14px; border-radius: 14px; background: rgba(255,255,255,.07); border: 1.5px solid #c8962e }
    #rkGift canvas { width: 64px; height: 64px; flex: none } #rkGift b { display: block; font-size: 14px; color: #ffe08a } #rkGift small { display: block; font-size: 11.5px; line-height: 1.35; opacity: .85; margin-top: 2px }
    #rkOk { width: 100%; padding: 12px; border-radius: 13px; border: 2px solid #ffe3a0; background: linear-gradient(180deg, #ffb04a, #d4691a); color: #3a1a08; font: bold 16px Georgia, serif; cursor: pointer; box-shadow: 0 4px 0 #8a4410 }
  `;
  document.head.appendChild(rkCss);
  const rkEl = document.createElement('div'); rkEl.id = 'rkPanel'; document.body.appendChild(rkEl);
  function rkShow() { // when a rank was reached: a congratulation, and a gift
    if (!BR.pend || shopOpen || cine || trans) return; const L = BR.pend; let gift = null;
    if (L === 'E' && !deco.own.rankE) { deco.own.rankE = 1; decoSave(); rankHpSync(); gift = { k: 'rankE', name: 'Estatua de la E', desc: '+10% de vida en las oleadas, aunque no la coloques. Ocupa 2 casillas: ponla con Editar.' }; }
    resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); shopOpen = true;
    rkEl.innerHTML = `<div id="rkBox"><p class="up">¡Felicidades!</p><h2>Tu mazmorra subió a rango ${L}</h2><div id="rkLet">${L}</div><p>${BR.kills} héroes han caído en tus oleadas. Tu mazmorra ya impone respeto.</p>${gift ? `<div id="rkGift"><canvas width="128" height="128"></canvas><div><b>🎁 ${gift.name}</b><small>${gift.desc}</small></div></div>` : ''}<button id="rkOk">¡Genial!</button></div>`;
    if (gift) decoPreview(rkEl.querySelector('canvas'), gift.k);
    rkEl.style.display = 'flex'; rkEl.querySelector('#rkOk').addEventListener('click', () => { rkEl.style.display = 'none'; shopOpen = false; BR.pend = null; brSave(); });
  }
