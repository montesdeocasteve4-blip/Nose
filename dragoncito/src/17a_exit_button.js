  // ===== The way out of a travel map: a button (two taps, so a thumb cannot leave by accident) =====
  const exitBtnEl = document.getElementById('exitBtn');
  let exitAsk = 0, dsFromBig = false; // (the town of Dungeon Story: if you came from the great dungeon, the way out leads back there)
  exitBtnEl.addEventListener('click', () => {
    if (!city || !TRAVEL[mode] || trans) return;
    if (exitAsk > 0) { exitAsk = 0; exitBtnEl.classList.remove('ask'); exitBtnEl.querySelector('small').textContent = 'Salir'; if (mode === 'dtavern') dtSpawnAt = { x: 4 * 32, y: 4.7 * 32 }; if (mode === 'dbarracks') dtSpawnAt = { x: 19 * 32, y: 4.7 * 32 }; if (mode === 'dguild') dtSpawnAt = { x: 11.5 * 32, y: 4.7 * 32 }; if (mode === 'dshop') dtSpawnAt = { x: 26.5 * 32, y: 4.7 * 32 }; travel(mode === 'dgoblin' || mode === 'dhouse' || mode === 'dtunnel' || mode === 'dfrog' || mode === 'dforge' || mode === 'dslime' || mode === 'dmole' || mode === 'dquest' || mode === 'dexam' || mode === 'dcaravan' || mode === 'drescue' || mode === 'dcamp' || mode === 'dshop' || mode === 'dtavern' || mode === 'dbarracks' || mode === 'dguild' ? 'dstown' : mode === 'dstown' ? (dsFromBig ? (dsFromBig = false, 'dungeon') : 'dstory') : 'dungeon'); return; }
    exitAsk = 1; exitBtnEl.classList.add('ask'); exitBtnEl.querySelector('small').textContent = '¿Seguro?';
    setTimeout(() => { exitAsk = 0; exitBtnEl.classList.remove('ask'); exitBtnEl.querySelector('small').textContent = 'Salir'; }, 2500);
  });
