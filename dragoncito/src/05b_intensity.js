  // ---------- Fire intensity: from level 100 you can turn your stamina into damage. The most it gives grows with your level (+500% at level 1000), and the fire time drops sharply ----------
  const INT_LV = 100;
  let intens = 0; // 0 .. 1 of the maximum your level allows
  try { intens = Math.max(0, Math.min(1, parseFloat(localStorage.getItem(SK('intens2'))) || 0)); } catch (e) {}
  const intensOn = () => PROFILE === 'test' || (up.lv || 1) >= INT_LV;
  const intensS = () => (intensOn() ? intens : 0);
  const intensCap = () => 5 * Math.min(LV_MAX, Math.max(1, up.lv || 1)) / LV_MAX; // +50% at level 100 ... +500% at level 1000
  const intensDmg = () => 1 + intensCap() * intensS();
  const fireSecs = () => { const base = 0.9 + 0.45 * up.stamina, s = intensS(); return s > 0 ? Math.max(Math.min(base, 1.2), base * (1 - .95 * s)) : base; };
  const intensEl = document.createElement('div'); intensEl.hidden = true;
  intensEl.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(6,4,14,.72);display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif';
  intensEl.innerHTML = `<div style="width:min(340px,90vw);padding:16px 16px 14px;border-radius:16px;background:#1d1230;border:2px solid #ffb35a;color:#fff3e0;box-shadow:0 8px 40px rgba(0,0,0,.6)">
    <div style="font-size:19px;font-weight:bold;margin-bottom:4px">🔥 Intensidad del fuego</div>
    <div style="font-size:12px;opacity:.8;margin-bottom:12px">Convierte tu stamina en daño: cuanto más daño, mucho menos tiempo de fuego. Cuanto más nivel, más daño puedes ganar.</div>
    <input id="intRange" type="range" min="0" max="100" step="5" value="0" style="width:100%;accent-color:#ff9a3a">
    <div style="display:flex;justify-content:space-between;font-size:11px;opacity:.7;margin:2px 0 10px"><span>Normal</span><span id="intMax">Máx.</span></div>
    <div id="intInfo" style="font-size:13px;line-height:1.7;background:rgba(255,255,255,.06);border-radius:10px;padding:8px 10px"></div>
    <div style="display:flex;gap:8px;margin-top:12px"><button id="intReset" style="flex:1;padding:9px;border-radius:10px;border:1.5px solid #9a86c8;background:#2a1d44;color:#e8dcff;font:inherit">Restablecer</button><button id="intClose" style="flex:1;padding:9px;border-radius:10px;border:1.5px solid #ffcf6b;background:#6a3a12;color:#fff3e0;font:inherit;font-weight:bold">Listo</button></div></div>`;
  document.body.appendChild(intensEl);
  const intRange = intensEl.querySelector('#intRange'), intInfo = intensEl.querySelector('#intInfo'), intMax = intensEl.querySelector('#intMax');
  function intensRefresh() { const s = intens, cap = intensCap(), base = 0.9 + 0.45 * (up.stamina || 0), now = s > 0 ? Math.max(Math.min(base, 1.2), base * (1 - .95 * s)) : base; intRange.value = Math.round(s * 100); intMax.textContent = `Máx. +${Math.round(cap * 100)}%`; intInfo.innerHTML = `⚔️ Daño extra: <b style="color:#9fffb4">+${Math.round(cap * s * 100)}%</b> <span style="opacity:.6">(tu nivel permite hasta +${Math.round(cap * 100)}%)</span><br>🔥 Fuego continuo: <b style="color:#ffb0a0">${now.toFixed(1)} s</b> <span style="opacity:.6">(antes ${base.toFixed(1)} s)</span>`; }
  function intensSet(s) { intens = Math.max(0, Math.min(1, s)); try { localStorage.setItem(SK('intens2'), String(intens)); } catch (e) {} intensRefresh(); }
  intRange.addEventListener('input', () => intensSet(intRange.value / 100));
  intensEl.querySelector('#intReset').addEventListener('click', () => intensSet(0));
  intensEl.querySelector('#intClose').addEventListener('click', () => { intensEl.hidden = true; });
  intensEl.addEventListener('click', e => { if (e.target === intensEl) intensEl.hidden = true; });
  const intensBtn = document.createElement('button'); intensBtn.id = 'intBtn'; intensBtn.hidden = true; intensBtn.innerHTML = '🔥<small>Intensidad</small>';
  intensBtn.style.cssText = 'border:2px solid #ffb35a;background:#4a2a12;color:#ffe6c8';
  document.getElementById('panelBtns').appendChild(intensBtn);
  intensBtn.addEventListener('click', () => { intensRefresh(); intensEl.hidden = false; });
  const intensCss = document.createElement('style'); intensCss.textContent = '#intBtn[hidden]{display:none}'; document.head.appendChild(intensCss);
  let intensSeen = false; try { intensSeen = localStorage.getItem(SK('intensSeen2')) === '1'; } catch (e) {}
  // the button only exists in the main dungeon, while it is calm: not in boss fights, travels or the other modes
  setInterval(() => { const here = mode === 'dungeon' && calm && !cine, on = intensOn() && here; intensBtn.hidden = !on; if (intensOn() && !intensSeen && typeof say === 'function') { intensSeen = true; try { localStorage.setItem(SK('intensSeen2'), '1'); } catch (e) {} say('🔥 ¡Nivel 100! Desbloqueaste la Intensidad del fuego en la mazmorra', '#ffb35a', true); } if (!on && !intensEl.hidden) intensEl.hidden = true; }, 400);
