  // ---------- Loop ----------
  let last = performance.now();
  const errSeen = new Set(); function reportErr(e) { const m = String(e && e.message); if (!errSeen.has(m)) { errSeen.add(m); try { console.error(e); } catch (x) {} } }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    try { update(dt); } catch (e) { reportErr(e); } // an error must never stop the game loop (that froze the screen)
    if (arena) { for (const arr of [sparks, fire, smoke]) { for (let i = arr.length - 1; i >= 0; i--) { const q = arr[i]; if (q.y > 13.4 * TILE || q.y < 0 || q.x < 0 || q.x > COLS * TILE) arr.splice(i, 1); } if (arr.length > 260) arr.splice(0, arr.length - 260); } } // arena: no particles outside the sand
    if (!(MC && MC.open)) { try { render(now / 1000); } catch (e) { reportErr(e); } } // (behind the merchant's panel the world stays as it was: drawing it twice made the panel stutter)
    { const ab = document.getElementById('atkBtn'), hide = document.getElementById('almBtn').hidden || !!cine || !!arena || !!endless || (mode === 'dungeon' && !calm) || heroes.some(h => h.state !== 'dead' && !h.watcher && !h.dormant); if (ab.hidden !== hide) ab.hidden = hide; } // the attacks panel button: never during combat
    if (gold !== goldLast) { goldLast = gold; try { localStorage.setItem(SK('gold'), String(Math.max(0, Math.floor(gold)))); } catch (e) {} } // your coins are saved by themselves (also while a panel is open)
    requestAnimationFrame(frame);
  }
  window.addEventListener('resize', resize);
  resize();
  reset();
  clearCheckpoint(); // (the old dungeon's flames are gone: the dungeon keeps its own rest points)
  requestAnimationFrame(frame);
  { const bt = document.getElementById('boot'); if (bt) { bt.classList.add('off'); setTimeout(() => bt.remove(), 500); } }
})();
