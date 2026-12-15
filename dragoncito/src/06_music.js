  // ---------- Background music: a small dungeon tune played with WebAudio ----------
  const music = { ac: null, out: null, next: 0, step: 0, timer: null };
  const MF = n => 440 * Math.pow(2, (n - 69) / 12);
  const M_BASS = [45, 41, 48, 43];
  const M_ARP = [[57, 60, 64, 69], [53, 57, 60, 65], [55, 60, 64, 67], [55, 59, 62, 67]];
  const M_MEL = [
    69, 0, 72, 71, 69, 0, 64, 0, 65, 0, 69, 72, 71, 69, 0, 0, 67, 0, 72, 0, 76, 74, 72, 0, 71, 0, 67, 0, 74, 0, 71, 0,
    76, 0, 74, 72, 71, 0, 69, 0, 72, 0, 69, 0, 65, 67, 69, 0, 67, 72, 0, 76, 74, 72, 71, 0, 71, 0, 74, 0, 67, 0, 0, 0];
  function mNote(type, f, t, dur, vol) {
    const o = music.ac.createOscillator(), g = music.ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(music.out); o.start(t); o.stop(t + dur + 0.05);
  }
  function mNoise(t, dur, vol, hi) {
    const ac = music.ac, b = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = b; f.type = hi ? 'highpass' : 'lowpass'; f.frequency.value = hi ? 6000 : 400; g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(music.out); src.start(t);
  }
  // the boss theme: D minor, faster, driving bass, brass-like stabs, a choir pad, war drums and a heroic melody
  const B_ROOT = [38, 34, 36, 33];
  const B_PAD = [[62, 65, 69], [58, 62, 65], [60, 64, 67], [61, 64, 69]];
  const B_MEL = [
    74, 0, 74, 76, 77, 0, 76, 74, 74, 0, 72, 70, 72, 0, 0, 0, 72, 0, 72, 74, 76, 0, 74, 72, 73, 0, 76, 0, 81, 0, 0, 0,
    81, 0, 79, 77, 76, 0, 77, 79, 77, 0, 74, 0, 70, 72, 74, 0, 76, 0, 79, 0, 77, 76, 74, 72, 73, 0, 69, 0, 76, 0, 0, 0];
  function mSaw(f, t, dur, vol, cut) {
    const ac = music.ac, o = ac.createOscillator(), fl = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = cut;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(fl); fl.connect(g); g.connect(music.out); o.start(t); o.stop(t + dur + 0.05);
  }
  function mDrum(t, f0, f1, dur, vol) {
    const ac = music.ac, o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(music.out); o.start(t); o.stop(t + dur + 0.05);
  }
  function bossTheme(t, i, E) {
    const bar = Math.floor(i / 8) % 4, b8 = i % 8, root = B_ROOT[bar];
    mSaw(MF(root + ([0, 0, 12, 0, 0, 0, 12, 0][b8])), t, E * .9, .2, 700);
    if (b8 === 0 || b8 === 3 || b8 === 6) for (const iv of [12, 19, 24]) mSaw(MF(root + iv), t, E * 1.4, .045, 1900);
    if (b8 === 0) for (const n of B_PAD[bar]) { mNote('triangle', MF(n), t, E * 7.8, .035); mNote('triangle', MF(n) * 1.004, t, E * 7.8, .025); }
    const m = B_MEL[i % 64];
    if (m) { mNote('square', MF(m), t, E * 1.6, .07); mNote('triangle', MF(m - 12), t, E * 1.6, .07); }
    if (b8 === 0 || b8 === 4) { mDrum(t, 110, 40, .32, .7); mNoise(t, .06, .14, false); }
    if (b8 === 2 || b8 === 6) { mNoise(t, .14, .16, true); mDrum(t, 220, 140, .1, .25); }
    mNoise(t, .03, .04, true);
    if (bar === 3 && b8 >= 5) mDrum(t, 150 - (b8 - 5) * 20, 90, .2, .45); // war drums roll into the next round
  }
  // Ignaroth's theme: C# phrygian, slow and heavy: a low drone with a tritone, taiko drums, dissonant brass, a dark choir, a low horn melody and a heartbeat
  const ELD_PAD = [[61, 64, 68], [62, 66, 69], [61, 64, 68], [58, 61, 64], [61, 64, 68], [62, 65, 69], [60, 63, 67], [61, 64, 67]];
  const ELD_MEL = [
    49, 0, 0, 0, 50, 0, 49, 0, 0, 0, 52, 0, 50, 0, 49, 0, 49, 0, 0, 0, 50, 0, 52, 0, 54, 0, 52, 0, 50, 0, 49, 0,
    56, 0, 0, 55, 56, 0, 57, 0, 56, 0, 52, 0, 50, 0, 49, 0, 61, 0, 0, 0, 62, 0, 61, 0, 57, 0, 56, 0, 55, 0, 49, 0];
  function elderTheme(t, i, E) {
    const bar = Math.floor(i / 8) % 8, b8 = i % 8, half = i >= 32;
    if (i % 32 === 0) { mSaw(MF(25), t, E * 32, .14, 200); mSaw(MF(31), t, E * 32, .05, 260); } // the drone, with its tritone
    if (b8 === 0 || b8 === 3 || b8 === 4 || (half && b8 === 6)) { mDrum(t, b8 === 0 ? 70 : 90, 28, b8 === 0 ? .8 : .5, b8 === 0 ? .9 : .6); mNoise(t, .1, .12, false); } // taiko
    if (!half && (b8 === 0 || b8 === 1)) mDrum(t, 55, 35, .22, b8 ? .3 : .45); // a heartbeat
    if (half && b8 % 2 === 1) mNoise(t, .05, .06, true);
    if (b8 === 0) for (const n of ELD_PAD[bar]) { mNote('triangle', MF(n - 12), t, E * 7.8, .03); mNote('triangle', MF(n - 12) * 1.005, t, E * 7.8, .022); if (half) mNote('sine', MF(n), t, E * 7.8, .018); } // a dark choir
    if ((bar % 2 === 1 && b8 === 0) || (half && b8 === 4)) { const r = ELD_PAD[bar][0] - 24; for (const iv of [0, 1, 7, 12]) mSaw(MF(r + iv), t, E * 2.6, .045, 1300); } // dissonant brass stabs
    const m = ELD_MEL[i % 64]; if (m) { mSaw(MF(m), t, E * 3.4, .07, 900); mNote('triangle', MF(m - 12), t, E * 3.4, .06); } // the low horn
    if (i % 64 === 60) mNoise(t, .9, .07, true); // a distant shriek
  }
  // Olympus: a divine, epic and moving theme in D major: a slow choir of pads, harp arpeggios, bells, timpani, and a soaring brass melody
  const O_ROOT = [50, 45, 47, 43, 50, 45, 43, 45], O_MIN = [0, 0, 1, 0, 0, 0, 0, 0];
  const O_MEL = [
    74, 0, 0, 78, 81, 0, 0, 0, 81, 0, 0, 78, 76, 0, 73, 0, 74, 0, 78, 0, 83, 0, 81, 0, 79, 0, 83, 0, 81, 0, 79, 0,
    78, 0, 81, 0, 86, 0, 0, 0, 85, 0, 81, 0, 0, 0, 83, 85, 86, 0, 83, 0, 79, 0, 83, 0, 81, 0, 83, 0, 85, 0, 0, 0];
  function mPad(f, t, dur, vol) { const ac = music.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * .4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(music.out); o.start(t); o.stop(t + dur + .05); }
  function olyTheme(t, i, E) {
    const bar = Math.floor(i / 8) % 8, b8 = i % 8, root = O_ROOT[bar], third = O_MIN[bar] ? 3 : 4;
    if (b8 === 0) { for (const iv of [0, third, 7]) { mPad(MF(root + 12 + iv), t, E * 8.4, .05); mPad(MF(root + 12 + iv) * 1.003, t, E * 8.4, .035); } mPad(MF(root + 24), t, E * 8.4, .03); mNote('triangle', MF(root - 12), t, E * 7, .22); mNote('sine', MF(root + 36), t, E * 5, .035); } // the choir swells; a deep bass; a bell
    if (b8 === 4) mNote('triangle', MF(root - 12), t, E * 3, .16);
    const arp = [0, third, 7, 12, 12 + third][[0, 1, 2, 3, 4, 3, 2, 1][b8]]; mNote('sine', MF(root + 12 + arp + 12), t, E * 2.2, .075); mNote('triangle', MF(root + 12 + arp + 12), t, E * 1.2, .03); // a harp rolling up and down the chord
    if (b8 === 0) mDrum(t, 100, 42, .5, bar % 4 === 0 ? .6 : .38); // timpani on the downbeat
    if (bar % 4 === 3 && b8 >= 5) mDrum(t, 150 - (b8 - 5) * 15, 80, .14, .22 + (b8 - 5) * .06); // a roll that lifts into the next phrase
    if (bar === 7 && b8 === 7) mNoise(t, .5, .05, true);
    const m = O_MEL[i % 64]; if (m) { mSaw(MF(m), t, E * 3.2, .055, 1500); mNote('triangle', MF(m - 12), t, E * 3.2, .06); mNote('sine', MF(m + 12), t, E * 2, .02); } // the brass melody, doubled low and high
  }
  // Olympus battle theme: a Greek, Phrygian-dominant war dance (D, with the Eb and the major third): plucked bouzouki-like runs, a 3+3+2 frame-drum pulse, brass stabs, a choir and a driving melody
  const OB_ROOT = [50, 51, 50, 48, 50, 51, 48, 50];
  const OB_MEL = [
    74, 75, 74, 0, 78, 0, 81, 0, 82, 0, 81, 78, 79, 0, 78, 0, 74, 75, 78, 79, 81, 0, 79, 78, 79, 0, 78, 75, 74, 0, 0, 0,
    81, 0, 82, 81, 78, 0, 75, 74, 75, 0, 78, 0, 81, 82, 81, 0, 84, 0, 82, 81, 79, 0, 78, 0, 74, 0, 75, 74, 0, 0, 0, 0];
  function olyBattle(t, i, E) {
    const bar = Math.floor(i / 8) % 8, b8 = i % 8, root = OB_ROOT[bar], acc = b8 === 0 || b8 === 3 || b8 === 6;
    mNote('sawtooth', MF(root + 24 + [0, 7, 12, 7, 0, 7, 12, 16][b8]), t, E * .75, .028); mSaw(MF(root + 24 + [0, 7, 12, 7, 0, 7, 12, 16][b8]), t, E * .7, .04, 2600); // plucked strings running up and down the chord
    if (acc) { mSaw(MF(root - 12), t, E * 1.6, .17, 520); mDrum(t, b8 === 0 ? 120 : 160, 45, b8 === 0 ? .4 : .22, b8 === 0 ? .7 : .45); mNoise(t, .05, .1, false); } // 3 + 3 + 2: the frame drums
    if (b8 === 4 || b8 === 7) { mDrum(t, 240, 150, .08, .2); mNoise(t, .04, .08, true); }
    if (b8 === 0) { for (const iv of [0, 4, 7]) { mPad(MF(root + 12 + iv), t, E * 8.2, .05); mSaw(MF(root + 24 + iv), t, E * 2.6, .035, 1800); } mNoise(t, 1, .04, true); } // a choir swells, brass stabs on the bar
    const m = OB_MEL[i % 64]; if (m) { mSaw(MF(m), t, E * 1.9, .06, 1700); mNote('square', MF(m - 12), t, E * 1.6, .04); mNote('triangle', MF(m + 12), t, E * 1.2, .025); }
    if (bar % 4 === 3 && b8 >= 5) mDrum(t, 170 - (b8 - 5) * 20, 80, .13, .3); // a drum roll into the next phrase
  }
  function musicTick() {
    const ac = music.ac; if (!ac || ac.state !== 'running') return;
    if (cfg.music === false) { music.next = ac.currentTime + 0.1; return; }
    const bossOn = typeof heroes !== 'undefined' && heroes && (!!(city && (city.godFight || city.athFight || city.zFight || (cine && (cine.godsIn && cine.t > 8.8 || cine.athTaunt || cine.athPower)))) || !!(cine && (cine.arena || heroes.some(h => h.boss) || portals.some(p => p.big) || cine.dark || cine.tide || cine.sage || cine.gold || (cine.elder && cine.t > 3.6))) || heroes.some(h => (h.boss || h.type === 'golden' || h.type === 'goblinElite') && h.state !== 'dead'));
    const now = ac.currentTime, gn = music.out.gain;
    if (bossOn && (!music.boss || music.fadeTo)) { // a boss appears: the epic theme bursts in at once
      const fresh = !music.boss;
      music.fadeTo = null; gn.cancelScheduledValues(now); gn.setValueAtTime(Math.max(gn.value, 0.0001), now); gn.linearRampToValueAtTime(0.35, now + (fresh ? 0.05 : 0.6));
      if (fresh) { music.boss = true; music.step = 0; music.next = now + 0.05; mNoise(music.next, 1.4, .12, true); mDrum(music.next, 90, 35, .9, .8); }
    } else if (!bossOn && music.boss && !music.fadeTo) { // the boss fell: its theme slowly fades away...
      music.fadeTo = now + 2.6; gn.cancelScheduledValues(now); gn.setValueAtTime(Math.max(gn.value, 0.0001), now); gn.linearRampToValueAtTime(0.0001, now + 2.6);
    }
    if (music.fadeTo && now >= music.fadeTo) { // ...and the previous song comes back, from quiet to its usual volume
      music.fadeTo = null; music.boss = false; music.step = 0; music.next = now + 0.05;
      gn.cancelScheduledValues(now); gn.setValueAtTime(0.0001, now); gn.linearRampToValueAtTime(0.35, now + 3.5);
    }
    if (music.boss) {
      const eld = mode === 'rival' && city && (city.elder ? city.elder.state !== 'dead' : cine && cine.elder), E = eld ? 60 / 84 / 2 : 60 / 140 / 2;
      const ob = mode === 'olympus' && !!city; if (eld !== !!music.eld || ob !== !!music.olyB) { music.eld = eld; music.olyB = ob; music.step = 0; }
      while (music.next < ac.currentTime + 0.3) { (ob ? olyBattle : eld ? elderTheme : bossTheme)(music.next, music.step % 64, E); music.next += E; music.step++; }
      return;
    }
    const TH = tmap() && city ? tmap().theme : null, thk = TH ? mode : ''; if (thk !== (music.th || '')) { music.th = thk; music.step = 0; music.next = now + .1; gn.cancelScheduledValues(now); gn.setValueAtTime(.0001, now); gn.linearRampToValueAtTime(TH ? (TH.vol || .35) : .35, now + 3); } // a map's own theme (its definition's "theme") fades in softly, and out again when you leave
    if (TH) { const JE = TH.bar / 8; while (music.next < ac.currentTime + .3) { if (music.step % 8 === 0) TH.play(music.step / 8, music.next); music.next += JE; music.step++; } return; }
    const oly = mode === 'olympus' && !!city; if (oly !== !!music.oly) { music.oly = oly; music.step = 0; music.next = Math.max(music.next, ac.currentTime + .05); }
    const E = oly ? 60 / 80 / 2 : 60 / 100 / 2; // eighth notes at 100 bpm (80 in Olympus)
    const boss = typeof heroes !== 'undefined' && heroes && heroes.some(h => (h.boss || h.mini) && h.state !== 'dead');
    const fight = !calm || arena;
    while (music.next < ac.currentTime + 0.3) {
      const t = music.next, i = music.step % 64, bar = Math.floor(i / 8) % 4, b8 = i % 8;
      if (oly) { olyTheme(t, i, E); music.next += E; music.step++; continue; }
      if (b8 % 4 === 0) mNote('triangle', MF(M_BASS[bar]), t, E * 3.6, .32);
      if (b8 === 6 && fight) mNote('triangle', MF(M_BASS[bar] + 7), t, E * 1.6, .2);
      mNote('square', MF(M_ARP[bar][[0, 1, 2, 3, 2, 1, 2, 1][b8]]), t, E * .8, fight ? .045 : .03);
      if (M_MEL[i]) mNote(boss ? 'sawtooth' : 'triangle', MF(M_MEL[i] + (boss ? -12 : 0)), t, E * 1.7, boss ? .07 : .14);
      if (fight) {
        if (b8 % 2 === 1) mNoise(t, .04, .05, true);
        if (b8 === 0 || b8 === 4 || (boss && b8 === 6)) { mNote('sine', 70, t, .18, .5); mNoise(t, .08, .12, false); }
      }
      music.next += E; music.step++;
    }
  }
  function musicStart() { // one audio context for music and sound effects, opened on the first touch
    try {
      if (!music.ac) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        music.ac = new AC(); music.out = music.ac.createGain(); music.out.gain.value = cfg.music === false ? 0 : 0.35; music.mv = music.ac.createGain(); music.mv.gain.value = cfg.musV === undefined ? 1 : cfg.musV; music.out.connect(music.mv); music.mv.connect(music.ac.destination);
        music.fx = music.ac.createGain(); music.fx.gain.value = 0.6 * (cfg.sfxV === undefined ? 1 : cfg.sfxV); music.fx.connect(music.ac.destination);
        music.next = music.ac.currentTime + 0.1; music.timer = setInterval(musicTick, 120);
      }
      if (music.ac.state === 'suspended') music.ac.resume();
    } catch (e) {}
  }
  function musicStop() { try { if (music.ac) music.ac.suspend(); } catch (e) {} }
  for (const ev of ['pointerdown', 'keydown', 'touchstart']) window.addEventListener(ev, () => { if ((!music.ac || music.ac.state !== 'running') && !document.hidden) musicStart(); }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) musicStop(); else if (music.ac) { music.ac.resume(); music.next = music.ac.currentTime + 0.1; } });
