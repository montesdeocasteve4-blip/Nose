  // ===== Edit mode (the great dungeon): put things in the hall, pick them up, move the brazier (it can never be taken away) =====
  const DECO_DEF = {
    statue: { name: 'Estatua de dragón', solid: true },
    chest: { name: 'Cofre de oro', solid: true },
    rug: { name: 'Tapete rojo', solid: false },
    horse: { name: 'Montura del Caballero', solid: true },
    rankE: { name: 'Estatua de la E', solid: true, w: 2 }, // two tiles wide
    trophy: { name: 'Trofeo del campeón', solid: true },
    horseTrophy: { name: 'Trofeo del hipódromo', solid: true },
    table: { name: 'Mesa', solid: false }, // joins its neighbours into one big table
    xrug: { name: 'Tapete navideño', solid: false }, // joins its neighbours like the red rug
    tree: { name: 'Árbol navideño', solid: true, w: 2, h: 2 }, // a 2x2 square of tiles
  };
  // everything stands on ONE floor tile (a cell of the hall) and no two things share a tile
  const decoCell = (x, y) => [Math.floor(x / TILE), Math.floor(y / TILE)], decoMid = c => (c + .5) * TILE;
  const decoW = k => (DECO_DEF[k] && DECO_DEF[k].w) || 1, decoH = k => (DECO_DEF[k] && DECO_DEF[k].h) || 1;
  const decoCellsOf = (k, x, y) => { const w = decoW(k), h = decoH(k), c0 = Math.round(x / TILE - w / 2), r0 = Math.round(y / TILE - h / 2), out = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) out.push([c0 + i, r0 + j]); return out; }; // the tiles a thing covers (x, y: the middle of its footprint)
  let deco = { placed: [], own: { rug: 0, xrug: 0, table: 0, tree: 0, horse: 0, rankE: 0, trophy: 0, horseTrophy: 0 }, brazier: null }; // placed: [{ k, x, y }] (the middle of its tile); own.rug: how many rugs you bought (the statue and the chest are always yours)
  const decoInHall = (cx, cy) => cx >= BIG_HALL.x0 && cx <= BIG_HALL.x1 && cy >= BIG_HALL.y0 && cy <= BIG_HALL.y1 && !(cy === BIG_HALL.y0 && ((cx >= MC_C0 && cx <= MC_C1) || (cx >= WB_C0 && cx <= WB_C1))); // (the first row is free, except the 3 tiles in front of the merchant and the 3 of the repair bench)
  let decoLoaded = false; // (the saved game is read on first use: WB_C0 and the other hall constants do not exist yet while this file loads)
  function decoLoad() { if (decoLoaded) return; decoLoaded = true; try {
    const o = JSON.parse(localStorage.getItem(SK('deco')) || 'null');
    if (o) { // (the first versions saved free positions and { statue, chest })
      const list = Array.isArray(o.placed) ? o.placed : ['statue', 'chest'].filter(k => o[k]).map(k => ({ k, x: o[k].x, y: o[k].y }));
      const used = new Set(), tabs = new Set(), onTab = k => k === 'trophy' || k === 'horseTrophy';
      for (const p of list) if (p && DECO_DEF[p.k] && isFinite(p.x) && isFinite(p.y)) { const cells = decoCellsOf(p.k, p.x, p.y); if (cells.every(([cx, cy]) => decoInHall(cx, cy) && !used.has(cx + ',' + cy) && (onTab(p.k) || !tabs.has(cx + ',' + cy))) && (p.k === 'rug' || p.k === 'xrug' || p.k === 'table' || p.k === 'tree' || !deco.placed.some(q => q.k === p.k))) { for (const [cx, cy] of cells) (p.k === 'table' ? tabs : used).add(cx + ',' + cy); deco.placed.push({ k: p.k, x: (cells[0][0] + decoW(p.k) / 2) * TILE, y: (cells[0][1] + decoH(p.k) / 2) * TILE }); } }
      if (o.own && isFinite(o.own.xrug)) deco.own.xrug = Math.max(0, o.own.xrug | 0);
      if (o.own && isFinite(o.own.rug)) deco.own.rug = Math.max(0, o.own.rug | 0);
      if (o.own && isFinite(o.own.tree)) deco.own.tree = Math.max(0, o.own.tree | 0);
      if (o.own && isFinite(o.own.table)) deco.own.table = Math.max(0, o.own.table | 0);
      if (o.own && o.own.horse) deco.own.horse = 1;
      if (o.own && o.own.rankE) deco.own.rankE = 1;
      if (o.own && o.own.trophy) deco.own.trophy = 1;
      if (o.own && o.own.horseTrophy) deco.own.horseTrophy = 1;
      if (o.brazier && isFinite(o.brazier.x)) { const [cx, cy] = decoCell(o.brazier.x, o.brazier.y); if (decoInHall(cx, cy) && !used.has(cx + ',' + cy)) deco.brazier = { x: decoMid(cx), y: decoMid(cy) }; }
    }
  } catch (e) {} if (PROFILE === 'test') { deco.own.trophy = 1; deco.own.horseTrophy = 1; } } // the test game holds both trophies
  const decoSave = () => { decoLoad(); try { localStorage.setItem(SK('deco'), JSON.stringify(deco)); } catch (e) {} };
  const decoHave = k => (k === 'rug' ? deco.own.rug : k === 'xrug' ? deco.own.xrug : k === 'table' ? deco.own.table : k === 'tree' ? deco.own.tree : k === 'horse' ? deco.own.horse : k === 'rankE' ? deco.own.rankE : k === 'trophy' ? deco.own.trophy : k === 'horseTrophy' ? deco.own.horseTrophy : 1) - deco.placed.filter(p => p.k === k).length; // in the chest, not placed
  const decoChest = () => deco.placed.find(p => p.k === 'chest') || null;
  let editOn = false, carry = null; // carry: { k, orig } (k may be 'brazier')
  const decoCss = document.createElement('style');
  decoCss.textContent = `
    body.bigd #almBtn, body.bigd #atkBtn, body.bigd #intBtn { display: none !important } /* (in the great dungeon those live at the repair bench) */
    #edBtn { border: 2px solid #8fd0ff; background: linear-gradient(180deg, #2f5287, #14264a); color: #e6f4ff; box-shadow: 0 0 12px rgba(110,190,255,.35), inset 0 1px 0 rgba(255,255,255,.25); overflow: hidden }
    #edBtn::after { content: ''; position: absolute; inset: 3px; border: 1px dashed rgba(170,220,255,.45); border-radius: 9px; pointer-events: none }
    #edBtn.on { border-color: #ffe08a; background: linear-gradient(180deg, #8a6a1c, #4a3408); color: #fff6d0; box-shadow: 0 0 14px rgba(255,210,100,.55), inset 0 1px 0 rgba(255,255,255,.3) } #edBtn.on::after { border-color: rgba(255,230,150,.55) }
    #edBtn.dis { opacity: .5; filter: grayscale(.5) } #edBtn[hidden] { display: none }
    body.editing #fireBtn, body.editing #clawBtn, body.editing #flyBtn, body.editing #awakeBtn, body.editing #almBtn, body.editing #atkBtn, body.editing #intBtn, body.editing #exitBtn { display: none !important }
    #edBar { position: fixed; left: 50%; bottom: calc(158px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 41; display: none; gap: 7px; align-items: center; padding: 7px 9px; border-radius: 16px; background: rgba(22,12,40,.93); border: 2px solid #c8962e; color: #f6e6c0; font: 13px Georgia, serif; white-space: nowrap; box-shadow: 0 4px 14px rgba(0,0,0,.45) }
    #edBar button { border-radius: 10px; border: 1.5px solid #c8962e; background: linear-gradient(180deg, #4b3478, #2a1a4e); color: #fff1d6; padding: 7px 11px; font: bold 12.5px system-ui; cursor: pointer } #edBar button:disabled { opacity: .4 } #edBar .go { border-color: #9fe3c0; background: linear-gradient(180deg, #2f8a5a, #1a5a3a) } #edBar .no { border-color: #d89a8a; background: linear-gradient(180deg, #8a3a30, #5a2018) }
    #edTray { position: fixed; left: 0; right: 0; bottom: 0; z-index: 41; display: none; padding: 14px 10px calc(8px + env(safe-area-inset-bottom)); pointer-events: none; font-family: Georgia, 'Times New Roman', serif; user-select: none; -webkit-user-select: none } /* (it lets every touch through, except on the cards: the joystick keeps working underneath) */
    #edTray .hd { display: flex; align-items: center; justify-content: center; gap: 9px; margin: 0 0 4px; color: #e8b84a; font-size: 10.5px; letter-spacing: .24em; text-transform: uppercase; text-shadow: 0 1px 2px #000, 0 0 6px #000 } #edTray .hd::before, #edTray .hd::after { content: ''; flex: 1; max-width: 70px; height: 1px; background: linear-gradient(90deg, transparent, #c8962e) } #edTray .hd::after { transform: scaleX(-1) }
    #edTray .row { display: flex; gap: 9px; justify-content: center; padding: 6px 4px 4px } #edTray .none { color: #e8d8ff; font: italic 12.5px Georgia, serif; text-align: center; padding: 6px 0 4px; text-shadow: 0 1px 3px #000, 0 0 6px #000 }
    .edCard { position: relative; flex: 0 0 auto; pointer-events: auto; width: 76px; padding: 6px 4px 6px; border-radius: 15px; text-align: center; color: #fff1d6; cursor: pointer; background: linear-gradient(180deg, rgba(74,53,120,.96), rgba(36,23,67,.96)); border: 2px solid #b98a2c; box-shadow: 0 4px 0 #120a22, inset 0 0 12px rgba(255,210,120,.14); touch-action: manipulation }
    .edCard.on { border-color: #ffe08a; box-shadow: 0 4px 0 #120a22, 0 0 0 2px rgba(255,224,138,.5), 0 0 18px rgba(255,200,90,.55); transform: translateY(-3px) }
    .edCard canvas { display: block; width: 56px; height: 56px; margin: 0 auto } .edCard b { display: block; margin-top: 2px; font: 10.5px Georgia, serif; line-height: 1.15 }
    .edCard i { position: absolute; top: -8px; right: -6px; min-width: 22px; height: 22px; padding: 0 3px; box-sizing: border-box; border-radius: 11px; background: #d23a2a; border: 2px solid #fff; color: #fff; font: bold 11.5px/18px system-ui; font-style: normal }
  `;
  document.head.appendChild(decoCss);
  const edBtn = document.createElement('button'); edBtn.id = 'edBtn'; edBtn.hidden = true; edBtn.innerHTML = '🛠️<small>Editar</small>';
  document.getElementById('panelBtns').appendChild(edBtn);
  const edBar = document.createElement('div'); edBar.id = 'edBar'; document.body.appendChild(edBar);
  const edTray = document.createElement('div'); edTray.id = 'edTray'; document.body.appendChild(edTray);
  for (const t of [edBar, edTray]) for (const ev of ['touchstart', 'pointerdown', 'mousedown']) t.addEventListener(ev, e => e.stopPropagation());
  const decoName = k => k === 'brazier' ? 'Brasero' : DECO_DEF[k].name;
  const decoGhost = k => { // the tile in front of you (for a wide thing, where its left end goes)
    let dx = dragon.dirX || 0, dy = dragon.dirY || 0; if (Math.hypot(dx, dy) < .3) { dx = dragon.face || 1; dy = 0; } const l = Math.hypot(dx, dy) || 1, w = decoW(k || (carry && carry.k)), h = decoH(k || (carry && carry.k));
    const [cx, cy] = decoCell(dragon.x + dx / l * 34, dragon.y + 6 + dy / l * 34); return { cx, cy, w, h, x: (cx + w / 2) * TILE, y: (cy + h / 2) * TILE };
  };
  const decoAtK = (cx, cy, k) => deco.placed.find(p => p.k === k && decoCellsOf(p.k, p.x, p.y).some(c => c[0] === cx && c[1] === cy)) || null;
  const decoAt = (cx, cy) => deco.placed.find(p => p.k !== 'table' && decoCellsOf(p.k, p.x, p.y).some(c => c[0] === cx && c[1] === cy)) || decoAtK(cx, cy, 'table'); // (what sits on a table is picked up before the table)
  const decoLift = (k, x, y) => { if (k !== 'trophy' && k !== 'horseTrophy') return 0; const [cx, cy] = decoCell(x, y); return decoAtK(cx, cy, 'table') ? -10 : 0; }; // (a trophy on a table stands on the top of it)
  function decoOk(g, k) { // free tiles of the hall (the brazier takes one too)
    for (const [cx, cy] of decoCellsOf(k, g.x, g.y)) { if (!decoInHall(cx, cy)) return false; const at = decoAt(cx, cy); if (at && !((k === 'trophy' || k === 'horseTrophy') && at.k === 'table')) return false; if (k !== 'brazier') { const [bx, by] = decoCell(BRAZ_X, BRAZ_Y); if (bx === cx && by === cy) return false; } }
    return true;
  }
  function decoNear() { // the thing you stand next to, if any
    let best = null, bd = 44;
    for (const p of deco.placed) { const d = Math.hypot(dragon.x - p.x, dragon.y - p.y) + (p.k === 'table' ? 6 : 0); if (d < bd) { bd = d; best = { k: p.k, p }; } }
    if (Math.hypot(dragon.x - BRAZ_X, dragon.y - BRAZ_Y) < bd) best = { k: 'brazier' };
    return best;
  }
  function decoDrop(c) { // a carried thing goes back where it came from
    if (!c || !c.orig || c.k === 'brazier') return;
    deco.placed.push({ k: c.k, x: c.orig.x, y: c.orig.y });
  }
  function editExit() { if (!editOn) return; decoDrop(carry); carry = null; editOn = false; decoSave(); document.body.classList.remove('editing'); decoUi(true); }
  function editEnter() {
    if (!bigD || mode !== 'dungeon' || cine || trans || shopOpen) return;
    if (!calm) { say('🛠️ Solo puedes editar cuando no hay pelea', '#ffd34a', false); return; }
    resetJoy(); fireHeld = false; fireBtn.classList.remove('on'); editOn = true; carry = null; document.body.classList.add('editing'); decoUi(true);
  }
  edBtn.addEventListener('click', e => { e.stopPropagation(); if (editOn) editExit(); else editEnter(); });
  function decoPlaceHere() {
    if (!carry) return; const g = decoGhost(carry.k); if (!decoOk(g, carry.k)) return;
    if (carry.k === 'brazier') deco.brazier = { x: g.x, y: g.y }; else deco.placed.push({ k: carry.k, x: g.x, y: g.y });
    carry = null; decoSave(); sfx('portal'); decoUi(true);
  }
  // ---- what each thing looks like: the real sprites, also in the chest ----
  function drawRugTile(x, y, n) { // one tile of rug; it joins its neighbours (n: which sides have another rug), so a few of them make one big carpet
    n = n || {}; const h = TILE / 2, L = x - h, T = y - h;
    ctx.save(); ctx.beginPath(); ctx.rect(L, T, TILE, TILE); ctx.clip();
    ctx.fillStyle = '#a81e26'; ctx.fillRect(L, T, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < TILE; i += 4) ctx.fillRect(L, T + i, TILE, 1); // woven threads
    ctx.fillStyle = '#c4323a'; ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x + 9, y); ctx.lineTo(x, y + 9); ctx.lineTo(x - 9, y); ctx.closePath(); ctx.fill(); // a diamond in every tile: together they make a lattice
    ctx.strokeStyle = '#e8c050'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x + 5, y); ctx.lineTo(x, y + 5); ctx.lineTo(x - 5, y); ctx.closePath(); ctx.stroke();
    ctx.strokeStyle = '#6a0e16'; ctx.lineWidth = 3; // the dark edge, only where the rug ends
    ctx.beginPath(); if (!n.n) { ctx.moveTo(L, T + 1.5); ctx.lineTo(L + TILE, T + 1.5); } if (!n.s) { ctx.moveTo(L, T + TILE - 1.5); ctx.lineTo(L + TILE, T + TILE - 1.5); } if (!n.w) { ctx.moveTo(L + 1.5, T); ctx.lineTo(L + 1.5, T + TILE); } if (!n.e) { ctx.moveTo(L + TILE - 1.5, T); ctx.lineTo(L + TILE - 1.5, T + TILE); } ctx.stroke();
    ctx.strokeStyle = '#e8c050'; ctx.lineWidth = 1.2; ctx.beginPath(); // the golden line just inside it
    if (!n.n) { ctx.moveTo(L + (n.w ? 0 : 4), T + 4); ctx.lineTo(L + TILE - (n.e ? 0 : 4), T + 4); } if (!n.s) { ctx.moveTo(L + (n.w ? 0 : 4), T + TILE - 4); ctx.lineTo(L + TILE - (n.e ? 0 : 4), T + TILE - 4); }
    if (!n.w) { ctx.moveTo(L + 4, T + (n.n ? 0 : 4)); ctx.lineTo(L + 4, T + TILE - (n.s ? 0 : 4)); } if (!n.e) { ctx.moveTo(L + TILE - 4, T + (n.n ? 0 : 4)); ctx.lineTo(L + TILE - 4, T + TILE - (n.s ? 0 : 4)); } ctx.stroke();
    if (n.n && n.w && !n.nw) { ctx.beginPath(); ctx.moveTo(L + 4, T); ctx.lineTo(L + 4, T + 4); ctx.lineTo(L, T + 4); ctx.stroke(); } if (n.n && n.e && !n.ne) { ctx.beginPath(); ctx.moveTo(L + TILE - 4, T); ctx.lineTo(L + TILE - 4, T + 4); ctx.lineTo(L + TILE, T + 4); ctx.stroke(); } // an inner corner
    if (n.s && n.w && !n.sw) { ctx.beginPath(); ctx.moveTo(L + 4, T + TILE); ctx.lineTo(L + 4, T + TILE - 4); ctx.lineTo(L, T + TILE - 4); ctx.stroke(); } if (n.s && n.e && !n.se) { ctx.beginPath(); ctx.moveTo(L + TILE - 4, T + TILE); ctx.lineTo(L + TILE - 4, T + TILE - 4); ctx.lineTo(L + TILE, T + TILE - 4); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#e8c050'; ctx.lineWidth = 1; for (let i = 3; i < TILE - 1; i += 4) { if (!n.w) { ctx.beginPath(); ctx.moveTo(L - 3, T + i); ctx.lineTo(L, T + i); ctx.stroke(); } if (!n.e) { ctx.beginPath(); ctx.moveTo(L + TILE, T + i); ctx.lineTo(L + TILE + 3, T + i); ctx.stroke(); } } // fringe on the two short ends
  }
  function drawXrugTile(x, y, n) { // a Christmas rug: green with red edges, white snowflakes and gold; joins its neighbours
    n = n || {}; const h = TILE / 2, L = x - h, T = y - h;
    ctx.save(); ctx.beginPath(); ctx.rect(L, T, TILE, TILE); ctx.clip();
    ctx.fillStyle = '#1f6a34'; ctx.fillRect(L, T, TILE, TILE);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let i = 0; i < TILE; i += 4) ctx.fillRect(L, T + i, TILE, 1);
    ctx.strokeStyle = '#2f9a48'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x + 10, y); ctx.lineTo(x, y + 10); ctx.lineTo(x - 10, y); ctx.closePath(); ctx.stroke(); // a diamond lattice
    ctx.strokeStyle = '#f4f8ff'; ctx.lineWidth = 1.3; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < 3; i++) { const a = i * 1.0472, dx = Math.cos(a) * 6, dy = Math.sin(a) * 6; ctx.moveTo(x - dx, y - dy); ctx.lineTo(x + dx, y + dy); } ctx.stroke(); ctx.lineCap = 'butt'; // a snowflake in every tile
    ctx.fillStyle = '#f4f8ff'; for (const [dx, dy] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, 1.2, 0, 6.3); ctx.fill(); }
    ctx.fillStyle = '#b8222a'; const e = 5; // the red edge, only where the rug ends
    if (!n.n) ctx.fillRect(L, T, TILE, e); if (!n.s) ctx.fillRect(L, T + TILE - e, TILE, e); if (!n.w) ctx.fillRect(L, T, e, TILE); if (!n.e) ctx.fillRect(L + TILE - e, T, e, TILE);
    ctx.strokeStyle = '#f2d060'; ctx.lineWidth = 1; ctx.beginPath();
    if (!n.n) { ctx.moveTo(L, T + e); ctx.lineTo(L + TILE, T + e); } if (!n.s) { ctx.moveTo(L, T + TILE - e); ctx.lineTo(L + TILE, T + TILE - e); } if (!n.w) { ctx.moveTo(L + e, T); ctx.lineTo(L + e, T + TILE); } if (!n.e) { ctx.moveTo(L + TILE - e, T); ctx.lineTo(L + TILE - e, T + TILE); } ctx.stroke();
    ctx.fillStyle = '#fff'; for (let i = 4; i < TILE - 2; i += 8) { if (!n.n) { ctx.beginPath(); ctx.arc(L + i, T + e / 2, 1, 0, 6.3); ctx.fill(); } if (!n.s) { ctx.beginPath(); ctx.arc(L + i, T + TILE - e / 2, 1, 0, 6.3); ctx.fill(); } if (!n.w) { ctx.beginPath(); ctx.arc(L + e / 2, T + i, 1, 0, 6.3); ctx.fill(); } if (!n.e) { ctx.beginPath(); ctx.arc(L + TILE - e / 2, T + i, 1, 0, 6.3); ctx.fill(); } } // white dots on the red edge
    ctx.restore();
    ctx.fillStyle = '#f4f8ff'; for (let i = 3; i < TILE - 1; i += 4) { if (!n.w) ctx.fillRect(L - 3, T + i, 3, 2); if (!n.e) ctx.fillRect(L + TILE, T + i, 3, 2); } // white fringe on the two short ends
  }
  function drawTableTile(x, y, n) { // one tile of table (seen from the front); it joins its neighbours into one big table
    n = n || {}; const h = TILE / 2, L = x - h, T = y - h, B = T + TILE, ap = n.s ? 0 : 9; // ap: the front board under the top
    if (!n.s) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(L + (n.w ? 0 : 2), B - 1, TILE - (n.w ? 0 : 2) - (n.e ? 0 : 2), 3); } // floor shadow
    const tg = ctx.createLinearGradient(0, T, 0, B - ap); tg.addColorStop(0, '#c68a4c'); tg.addColorStop(1, '#a8703a');
    ctx.fillStyle = tg; ctx.fillRect(L, T, TILE, TILE - ap); // the top
    ctx.fillStyle = 'rgba(70,35,10,.22)'; for (let i = 7; i < TILE - ap; i += 8) ctx.fillRect(L, T + i, TILE, 1); // planks
    ctx.fillStyle = 'rgba(255,230,180,.28)'; if (!n.n) ctx.fillRect(L + (n.w ? 0 : 1), T + 1, TILE - (n.w ? 0 : 1), 2); // lit back edge
    if (!n.s) { // the thick front board and its legs
      ctx.fillStyle = '#7a4a22'; ctx.fillRect(L, B - ap, TILE, ap - 2); ctx.fillStyle = '#5a3414'; ctx.fillRect(L, B - 4, TILE, 2); ctx.fillStyle = 'rgba(255,220,160,.35)'; ctx.fillRect(L, B - ap, TILE, 1);
      ctx.fillStyle = '#4a2a10'; if (!n.w) ctx.fillRect(L + 1, B - ap, 6, ap + 1); if (!n.e) ctx.fillRect(L + TILE - 7, B - ap, 6, ap + 1); // a leg at each front corner
      ctx.fillStyle = '#6a4220'; if (!n.w) ctx.fillRect(L + 1, B - ap, 2, ap + 1); if (!n.e) ctx.fillRect(L + TILE - 7, B - ap, 2, ap + 1);
    }
    ctx.strokeStyle = '#3a2210'; ctx.lineWidth = 1.5; ctx.beginPath(); // dark outline only on the free sides
    if (!n.n) { ctx.moveTo(L, T + .75); ctx.lineTo(L + TILE, T + .75); } if (!n.s) { ctx.moveTo(L, B - .75); ctx.lineTo(L + TILE, B - .75); } if (!n.w) { ctx.moveTo(L + .75, T); ctx.lineTo(L + .75, B); } if (!n.e) { ctx.moveTo(L + TILE - .75, T); ctx.lineTo(L + TILE - .75, B); } ctx.stroke();
  }
  function drawXmasTree(x, y, time) { // a Christmas tree on a 2x2 square (x, y: the middle of its footprint)
    const t = time || 0; ctx.save(); ctx.translate(x, y + 26);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(0, 4, 30, 8, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#5a3414'; ctx.fillRect(-5, -14, 10, 14); ctx.fillStyle = '#7a4a22'; ctx.fillRect(-5, -14, 3, 14); // trunk
    ctx.fillStyle = '#b02a2a'; ctx.strokeStyle = '#4a0e0e'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-10, -9, 20, 11, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8c050'; ctx.fillRect(-10, -5, 20, 2); // pot with a gold band
    const tiers = [[-14, 28, 22], [-34, 22, 19], [-52, 16, 17], [-67, 10, 15]]; // [bottom y, half width, height]
    for (const [by, hw, ht] of tiers) { const gr = ctx.createLinearGradient(-hw, by, hw, by); gr.addColorStop(0, '#1d6a2c'); gr.addColorStop(.45, '#2f9a42'); gr.addColorStop(1, '#16511f'); ctx.fillStyle = gr; ctx.strokeStyle = '#0e3a16'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, by - ht); ctx.lineTo(hw, by); ctx.quadraticCurveTo(0, by + 4, -hw, by); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    ctx.strokeStyle = '#f2d060'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (const [by, hw] of tiers) { ctx.beginPath(); ctx.moveTo(-hw * .72, by - 5); ctx.quadraticCurveTo(0, by + 2, hw * .72, by - 8); ctx.stroke(); } ctx.lineCap = 'butt'; // gold garlands
    const orn = [[-14, -19, '#e03a3a'], [10, -22, '#4a8ae8'], [-4, -38, '#f2d060'], [13, -37, '#e03a3a'], [-12, -45, '#4a8ae8'], [3, -55, '#e03a3a'], [-5, -61, '#f2d060'], [9, -6, '#f2d060'], [-20, -8, '#4a8ae8'], [20, -10, '#e03a3a']]; // baubles
    for (const [ox, oy, c] of orn) { ctx.fillStyle = c; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(ox, oy, 3.4, 0, 6.3); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(ox - 1, oy - 1.2, 1, 0, 6.3); ctx.fill(); }
    const lights = [[-18, -26], [18, -27], [-8, -30], [0, -45], [-10, -52], [12, -48], [0, -66], [-24, -16], [24, -17]]; // blinking lights
    lights.forEach(([lx, ly], i) => { const on = Math.sin(t * 3 + i * 1.7) > -.2; ctx.fillStyle = on ? ['#fff3a0', '#ff9a9a', '#9ad0ff'][i % 3] : 'rgba(120,120,80,.6)'; ctx.beginPath(); ctx.arc(lx, ly, 1.8, 0, 6.3); ctx.fill(); if (on) { ctx.fillStyle = 'rgba(255,240,160,.25)'; ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, 6.3); ctx.fill(); } });
    ctx.fillStyle = '#ffd84a'; ctx.strokeStyle = '#8a5a08'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 3.4 : 8, a = -1.5708 + i * .6283; ctx.lineTo(Math.cos(a) * r, -76 + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke(); // the star
    const gift = (gx, c1, c2, w) => { ctx.fillStyle = c1; ctx.strokeStyle = 'rgba(0,0,0,.5)'; ctx.lineWidth = 1; ctx.fillRect(gx, -9, w, 10); ctx.strokeRect(gx, -9, w, 10); ctx.fillStyle = c2; ctx.fillRect(gx + w / 2 - 1, -9, 2, 10); ctx.fillRect(gx, -5, w, 2); };
    gift(-28, '#3a7ad8', '#f2d060', 11); gift(17, '#d83a3a', '#fff', 12); // presents at the foot
    ctx.restore();
  }
  function tableSides(cx, cy, extra) { const has = (a, b) => !!decoAtK(a, b, 'table') || (extra && extra[0] === a && extra[1] === b); return { n: has(cx, cy - 1), s: has(cx, cy + 1), w: has(cx - 1, cy), e: has(cx + 1, cy) }; }
  function rugSides(cx, cy, extra, kind) { const has = (a, b) => !!decoAtK(a, b, kind || 'rug') || (extra && extra[0] === a && extra[1] === b); return { n: has(cx, cy - 1), s: has(cx, cy + 1), w: has(cx - 1, cy), e: has(cx + 1, cy), nw: has(cx - 1, cy - 1), ne: has(cx + 1, cy - 1), sw: has(cx - 1, cy + 1), se: has(cx + 1, cy + 1) }; }
  function drawDecoSprite(k, x, y, time) { // x, y: the middle of its tile
    if (k === 'rug') drawRugTile(x, y); else if (k === 'xrug') drawXrugTile(x, y); else if (k === 'table') drawTableTile(x, y); else if (k === 'tree') drawXmasTree(x, y, time); else if (k === 'statue') drawStatue(x, y + 6); else if (k === 'horse') drawHorseDeco(x, y, time); else if (k === 'rankE') drawRankStatue('E', x, y, time); else if (k === 'trophy') drawTrophy(x, y, time); else if (k === 'horseTrophy') drawHorseTrophy(x, y, time);
    else if (k === 'chest') { const sx = GOLD_X, sy = GOLD_Y; GOLD_X = x; GOLD_Y = y + 4; drawChest(time || 0); GOLD_X = sx; GOLD_Y = sy; }
    else { const sx = BRAZ_X, sy = BRAZ_Y; BRAZ_X = x; BRAZ_Y = y + 4; drawBrazier(time || 0); BRAZ_X = sx; BRAZ_Y = sy; }
  }
  function decoPreview(cv, k) { // a card of the chest shows exactly the sprite you will place
    const real = ctx, c2 = cv.getContext('2d'); ctx = c2;
    try { c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, cv.width, cv.height); const s = cv.width / 56 * (k === 'rug' || k === 'xrug' || k === 'table' ? 1.45 : k === 'tree' ? .62 : k === 'statue' ? 1.15 : k === 'rankE' ? .78 : k === 'trophy' || k === 'horseTrophy' ? 1.3 : 1.5); c2.setTransform(s, 0, 0, s, cv.width / 2, cv.height / 2 + (k === 'statue' ? 8 * s : k === 'rankE' ? 10 * s : k === 'tree' ? 18 * s : k === 'trophy' || k === 'horseTrophy' ? 4 * s : 0)); drawDecoSprite(k, 0, 0, 0); } finally { ctx = real; }
  }
  let decoSig = '';
  function decoUi(force) {
    if (!editOn) { if (edBar.style.display !== 'none') { edBar.style.display = 'none'; edTray.style.display = 'none'; } decoSig = ''; return; }
    const g = decoGhost(carry && carry.k), near = carry ? null : decoNear(), ok = carry ? decoOk(g, carry.k) : false;
    const sig = [carry ? carry.k : '-', ok, near ? near.k : '-', deco.own.rug, deco.own.xrug, deco.placed.length].join('|');
    if (!force && sig === decoSig) return; decoSig = sig;
    // the bar: what you can do right now
    if (carry) edBar.innerHTML = `<span>${decoName(carry.k)}</span><button class="go" id="edYes" ${ok ? '' : 'disabled'}>✔ Aquí</button><button class="no" id="edNo">✖</button>`;
    else edBar.innerHTML = `<span>🛠️ Editando</span>${near ? (near.k === 'brazier' ? '<button id="edMove">✥ Mover brasero</button>' : '<button id="edMove">✥ Mover</button><button class="no" id="edTake">↩ Recoger</button>') : ''}`;
    edBar.style.display = 'flex';
    const $ = id => edBar.querySelector(id);
    if ($('#edYes')) $('#edYes').onclick = decoPlaceHere;
    if ($('#edNo')) $('#edNo').onclick = () => { decoDrop(carry); carry = null; decoSave(); decoUi(true); };
    if ($('#edMove')) $('#edMove').onclick = () => { if (near.k === 'brazier') carry = { k: 'brazier', orig: null }; else { deco.placed.splice(deco.placed.indexOf(near.p), 1); carry = { k: near.k, orig: { x: near.p.x, y: near.p.y } }; } decoSave(); decoUi(true); };
    if ($('#edTake')) $('#edTake').onclick = () => { deco.placed.splice(deco.placed.indexOf(near.p), 1); decoSave(); decoUi(true); };
    // the tray: everything that is in your chest, not placed yet
    const cards = ['statue', 'chest', 'horse', 'rankE', 'trophy', 'horseTrophy', 'rug', 'xrug', 'table', 'tree'].map(k => [k, decoHave(k)]).filter(([, n]) => n > 0);
    edTray.innerHTML = `<div class="hd">Tu baúl</div>` + (cards.length ? `<div class="row">${cards.map(([k, n]) => `<div class="edCard${carry && carry.k === k ? ' on' : ''}" data-k="${k}">${k === 'rug' || k === 'xrug' || k === 'table' || k === 'tree' ? `<i>${n}</i>` : ''}<canvas width="112" height="112"></canvas><b>${decoName(k)}</b></div>`).join('')}</div>` : '<div class="none">Tu baúl está vacío. El mercader vende tapetes, mesas y árboles.</div>');
    edTray.style.display = 'block';
    for (const c of edTray.querySelectorAll('.edCard')) { decoPreview(c.querySelector('canvas'), c.dataset.k); c.onclick = () => { decoDrop(carry); const k = c.dataset.k; carry = carry && carry.k === k && !carry.orig ? null : { k, orig: null }; decoUi(true); }; }
  }
  function decoGrant(k) { // something that fell from a boss, once
    if (k === 'horse' && !deco.own.horse) { deco.own.horse = 1; decoSave(); say('🐎 ¡El Caballero soltó su montura! +1% de daño para siempre. Colócala con Editar', '#ffd34a', true); }
  }
  function decoGrantTrophy() { // the boxing champion's belt-cup, once
    if (deco.own.trophy) return; deco.own.trophy = 1; decoSave(); say('🏆 ¡Ganaste el Trofeo del campeón! Colócalo con Editar en la Gran Mazmorra', '#ffd34a', true);
  }
  function decoGrantHorseTrophy() { // the racetrack's golden horse, once
    if (deco.own.horseTrophy) return false; deco.own.horseTrophy = 1; decoSave(); say('🏇 ¡Ganaste el Trofeo del hipódromo! Colócalo con Editar en la Gran Mazmorra', '#ffd34a', true); return true;
  }
  function drawHorseTrophy(x, y, time) { // a golden horse on a small plinth (x, y: the middle of its tile)
    const g = Math.sin((time || 0) * 2.5) * .15; ctx.save(); ctx.translate(x, y + 6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 9, 13, 4, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#5a4a30'; ctx.strokeStyle = '#2a2010'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-11, 2, 22, 8, 2); ctx.fill(); ctx.stroke();
    const gr = ctx.createLinearGradient(-10, -26, 10, 2); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(.5, '#e8b030'); gr.addColorStop(1, '#9a6a14'); ctx.fillStyle = gr; ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = 1.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.ellipse(0, -9, 9, 5.5, 0, 0, 6.3); ctx.fill(); ctx.stroke(); // body
    ctx.beginPath(); ctx.moveTo(5, -11); ctx.lineTo(9, -22); ctx.lineTo(14, -20); ctx.lineTo(10, -9); ctx.closePath(); ctx.fill(); ctx.stroke(); // neck
    ctx.beginPath(); ctx.ellipse(14, -20.5, 4.6, 2.6, .5, 0, 6.3); ctx.fill(); ctx.stroke(); // head
    ctx.beginPath(); ctx.moveTo(9, -22); ctx.lineTo(10, -26); ctx.lineTo(12, -22); ctx.fill(); ctx.stroke(); // ear
    ctx.beginPath(); ctx.moveTo(-8, -10); ctx.quadraticCurveTo(-14, -8, -13, -1); ctx.stroke(); // tail
    ctx.lineWidth = 2.4; ctx.strokeStyle = '#c8901c'; for (const [lx, a] of [[-6, -.5], [-3, .3], [4, -.3], [7, .5]]) { ctx.beginPath(); ctx.moveTo(lx, -5); ctx.lineTo(lx + a * 4, 2); ctx.stroke(); } // legs
    ctx.fillStyle = `rgba(255,255,255,${.4 + g})`; ctx.fillRect(-3, -13, 2, 3); ctx.restore();
  }
  function drawTrophy(x, y, time) { // a pair of golden boxing gloves on a small plinth (x, y: the middle of its tile)
    const g = 1 + Math.sin((time || 0) * 2.5) * .6; ctx.save(); ctx.translate(x, y + 6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 9, 13, 4, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#5a4a30'; ctx.strokeStyle = '#2a2010'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(-11, 2, 22, 8, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8b030'; ctx.fillRect(-4, 4, 8, 4); // a little gold plaque
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) { // one glove each side, leaning together
      ctx.save(); ctx.translate(sd * 6.5, -8); ctx.rotate(sd * .12);
      ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = 1.2;
      ctx.fillStyle = '#c8901c'; ctx.beginPath(); ctx.roundRect(-4, 4, 8, 6, 1.5); ctx.fill(); ctx.stroke(); // the cuff
      const gr = ctx.createRadialGradient(-2, -8, 1, 0, -4, 12); gr.addColorStop(0, '#fff6c0'); gr.addColorStop(.5, '#e8b030'); gr.addColorStop(1, '#9a6a14'); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(-5, 5); ctx.bezierCurveTo(-8, -3, -7, -14, 0, -15); ctx.bezierCurveTo(7, -15, 8, -4, 5, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); // the fist
      ctx.beginPath(); ctx.ellipse(sd * -5, -3, 2.6, 4.2, sd * .3, 0, 6.3); ctx.fillStyle = '#d8a024'; ctx.fill(); ctx.stroke(); // the thumb
      ctx.strokeStyle = 'rgba(90,58,8,.55)'; ctx.beginPath(); ctx.moveTo(-3, -10); ctx.lineTo(3, -10); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${.35 + g * .1})`; ctx.fillRect(-3, -13, 2, 5); // shine
      ctx.restore();
    }
    ctx.restore();
  }
  function decoUpdate(dt) { // every frame in the great dungeon
    decoLoad();
    if (BR.pend && !waveActive && !heroes.some(h => h.state !== 'dead') && !spawnQueue.length && !portals.length) rkShow(); // (the rank-up panel waits for the wave to end)
    if (editOn && (!calm || cine || trans)) editExit();
    if (editOn) decoUi(false);
    if (deco.brazier) { BRAZ_X = deco.brazier.x; BRAZ_Y = deco.brazier.y; }
    const c = decoChest(); if (c) { GOLD_X = c.x; GOLD_Y = c.y + 4; } else { GOLD_X = dragon.x; GOLD_Y = dragon.y; } // coins fly to the chest, or straight to you when there is none
    wbUpdate(dt);
  }
  function decoObjs(objs, time) { // rugs lie on the floor; the rest stands (and sorts) with everyone else
    for (const p of deco.placed) {
      if (p.k === 'xrug') { const [cx, cy] = decoCell(p.x, p.y); objs.push({ y: -1e8 + 8, draw: () => drawXrugTile(p.x, p.y, rugSides(cx, cy, null, 'xrug')) }); }
      else if (p.k === 'rug') { const [cx, cy] = decoCell(p.x, p.y); objs.push({ y: -1e8 + 8, draw: () => drawRugTile(p.x, p.y, rugSides(cx, cy)) }); }
      else if (p.k === 'table') { const [cx, cy] = decoCell(p.x, p.y); objs.push({ y: -1e8 + 9, draw: () => drawTableTile(p.x, p.y, tableSides(cx, cy)) }); }
      else if (p.k === 'tree') objs.push({ y: p.y + 16, draw: () => drawXmasTree(p.x, p.y, time) });
      else if (p.k === 'statue') objs.push({ y: p.y, draw: () => drawStatue(p.x, p.y + 6) });
      else if (p.k === 'horse') objs.push({ y: p.y, draw: () => drawHorseDeco(p.x, p.y, time) });
      else if (p.k === 'rankE') objs.push({ y: p.y, draw: () => drawRankStatue('E', p.x, p.y, time) });
      else if (p.k === 'trophy') objs.push({ y: p.y, draw: () => drawTrophy(p.x, p.y + decoLift(p.k, p.x, p.y), time) });
      else if (p.k === 'horseTrophy') objs.push({ y: p.y, draw: () => drawHorseTrophy(p.x, p.y + decoLift(p.k, p.x, p.y), time) });
    }
    if (editOn) {
      const near = carry ? null : decoNear();
      if (near) objs.push({ y: 2e9, draw: () => { const x = near.p ? near.p.x : BRAZ_X, y = near.p ? near.p.y : BRAZ_Y; ctx.strokeStyle = 'rgba(255,224,138,.95)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); const ww = near.p ? decoW(near.k) : 1, hh = near.p ? decoH(near.k) : 1; ctx.strokeRect(Math.round(x / TILE - ww / 2) * TILE + 1, Math.round(y / TILE - hh / 2) * TILE + 1, ww * TILE - 2, hh * TILE - 2); ctx.setLineDash([]); } });
      if (carry) objs.push({ y: 2e9, draw: () => {
        const g = decoGhost(carry.k), ok = decoOk(g, carry.k); ctx.globalAlpha = .62 + Math.sin(time * 6) * .1;
        if (carry.k === 'xrug') drawXrugTile(g.x, g.y, rugSides(g.cx, g.cy, [g.cx, g.cy], 'xrug')); else if (carry.k === 'rug') drawRugTile(g.x, g.y, rugSides(g.cx, g.cy, [g.cx, g.cy])); else if (carry.k === 'table') drawTableTile(g.x, g.y, tableSides(g.cx, g.cy, [g.cx, g.cy])); else drawDecoSprite(carry.k, g.x, g.y + decoLift(carry.k, g.x, g.y), time);
        ctx.globalAlpha = 1; ctx.strokeStyle = ok ? 'rgba(120,255,150,.95)' : 'rgba(255,90,90,.95)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.strokeRect(g.cx * TILE + 1, g.cy * TILE + 1, g.w * TILE - 2, TILE - 2); ctx.setLineDash([]);
      } });
    }
  }
  setInterval(() => {
    const show = bigD && mode === 'dungeon' && !cine && !trans; if (edBtn.hidden === show) edBtn.hidden = !show;
    edBtn.classList.toggle('dis', !calm && !editOn); edBtn.classList.toggle('on', editOn);
    const lbl = editOn ? '✔<small>Listo</small>' : '🛠️<small>Editar</small>'; if (edBtn.dataset.l !== lbl) { edBtn.dataset.l = lbl; edBtn.innerHTML = lbl; }
    if (!bigD && editOn) editExit();
  }, 150);
  function drawRankStatue(letter, x, y, time) { // a big statue of a rank's letter, on a two-tile plinth (x, y: the middle of its footprint)
    const g = 2 + Math.sin((time || 0) * 2) * 1.2;
    ctx.save(); ctx.translate(x, y + 6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 9, 30, 6, 0, 0, 6.3); ctx.fill();
    ctx.fillStyle = '#6e6878'; ctx.strokeStyle = '#3a3444'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(-29, 0, 58, 11, 2); ctx.fill(); ctx.stroke(); // the plinth, in two steps
    ctx.fillStyle = '#8a8496'; ctx.beginPath(); ctx.roundRect(-24, -6, 48, 7, 2); ctx.fill(); ctx.stroke();
    const rg = ctx.createRadialGradient(0, -28, 3, 0, -28, 38); rg.addColorStop(0, 'rgba(255,215,120,.35)'); rg.addColorStop(1, 'rgba(255,215,120,0)'); ctx.fillStyle = rg; ctx.fillRect(-40, -70, 80, 80); // a soft glow behind
    const bar = (bx, by, bw, bh) => { const gr = ctx.createLinearGradient(bx, by, bx + bw, by + bh); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(.45, '#e8b030'); gr.addColorStop(1, '#9a6a14'); ctx.fillStyle = gr; ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(bx + 1.5, by + 1.2, bw - 3, 1.6); };
    ctx.fillStyle = 'rgba(60,30,0,.45)'; ctx.beginPath(); ctx.roundRect(-13, -52, 30, 54, 2); ctx.fill(); // the letter's shadow
    bar(-16, -54, 11, 52); bar(-16, -54, 30, 10); bar(-16, -33, 24, 10); bar(-16, -12, 30, 10); // an E
    ctx.fillStyle = `rgba(255,240,180,${.35 + g * .08})`; for (const [sx, sy] of [[-10, -48], [8, -28], [10, -7]]) { ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, 6.3); ctx.fill(); } // glints
    ctx.restore();
  }
