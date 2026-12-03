  // ===== Travel maps: one registry, one definition per map =====
  // Every map of the Viajes mode is described by an object that is handed to registerMap(). Only the basic data is required; everything else is an optional
  // HOOK that the game calls when the map defines it, so each map can bring its own mechanics without touching the rest of the game.
  //
  //   registerMap({
  //     id: 'jester',                       // unique name, used by travel('jester')
  //     name: 'La Mazmorra del Bufón', ico: '🃏', boss: '???',        // as shown on the world map
  //     region: 'Tierras de leyenda',       // group on the world map (any text; a new text makes a new group)
  //     level: 80, xp: 2340, wave: 52,      // the level its boss is tuned for (the recommended one is +4), base XP of its boss, the "wave" that sets enemy strength
  //     grid: () => JESTER, paint: m => drawJesterTiles(m),          // the map (rows of text) and the function that draws its floor/walls into a canvas
  //     start: { x: 16, y: 7 },             // where you appear, in tiles (default 2.6, 5.5)
  //     fights: [[col, ['knight', ...]], ...], torches: () => [...],  // groups that jump out as you walk, and the torches
  //     greeting: '...',                    // banner shown on arrival
  //     // --- optional hooks ---
  //     onEnter(), update(dt), drawGround(time), drawWorld(time), drawHud(top),
  //     bg: '#050308', label: 'name in the HUD', light: () => 'rgba(...)',       // background colour, HUD title, darkness drawn over the map
  //     wide: () => bool, dw: () => bool, close: () => bool | zoom, camera: camY => camY, minCamY: -2,       // camera: zoom out, zoom in a bit, move, and how far above the map it may look
  //     theme: { bar: seconds, play: (barNumber, time) => {} },                   // its own music (played in bars)
  //     (the way out is the "Salir" button, the same for every map: there is no portal back)
  //     alsoOpenWith: ['desert'],           // besides the previous map, these also unlock it
  //   });
  // The ORDER of the road is MAP_ORDER (only that list changes to move a map); maps that are not listed go to the end.
  // The road is split into TIERS (escalones). Add a new map by putting its id in a tier's `maps` (or a {p: name, ico} entry for a map that is only planned: it shows locked on the world map and takes no part in the road).
  const TIERS = [
    { name: 'Tierras de mortales', ico: '🏰', sub: 'Humanos y bestias menores', maps: ['city', 'temple', 'forest', 'ninja', 'pirate', 'rome'] },
    { name: 'Magia y secretos', ico: '🔮', sub: 'Lo que se esconde tras el velo', maps: ['school', 'fairy', 'rival'] },
    { name: 'La ira del mundo', ico: '🌋', sub: 'La naturaleza sin freno', maps: ['ice', 'desert', 'prehistoria', { p: 'Guardián del volcán', ico: '🌋' }] },
    { name: 'El reino del hombre', ico: '🏙️', sub: 'Acero, humo y pantallas', maps: ['modern', 'tomorrow'] },
    { name: 'Leyendas vivientes', ico: '🐲', sub: 'Mitos que caminan', maps: ['jester', 'quetzal', 'mount'] },
    { name: 'Una ciudad caída', ico: '🦸', sub: 'Poder sin freno, antes de los dioses', maps: ['cenit'] },
    { name: 'Trono de los dioses', ico: '⚡', sub: 'Mares y cielos divinos', maps: ['atlantis', 'olympus'] },
    { name: 'El fin de todo', ico: '💀', sub: 'Donde acaba el camino', maps: ['death'] },
  ];
  const MAP_ORDER = TIERS.flatMap(t => t.maps.filter(m => typeof m === 'string')); // the order of the road comes from the tiers
  // Power ladder: the level its boss is tuned for (the recommended one is +4). Enemy strength ("wave") follows the level (x0.6) and the boss's base XP is a share of what a level costs, so each boss is worth a few levels.
  const MAP_TUNE = { city: 10, temple: 35, forest: 60, ninja: 85, pirate: 110, rome: 135, school: 170, fairy: 195, rival: 220, ice: 255, desert: 280, prehistoria: 305, modern: 370, tomorrow: 400, jester: 430, quetzal: 455, mount: 480, cenit: 500, atlantis: 515, olympus: 545, death: 640 };
  const WAVE_FIX = { city: 3 }; // (a map whose enemy strength is not simply 0.6 x level)
  const TRAVEL = {}, ROUTE = [], PLACES = {}, BOSS_LV = {}, REC_LV = {};
  function registerMap(def) { if (!def || !def.id) throw new Error('registerMap: a map needs an id'); TRAVEL[def.id] = def; }
  function finishMaps() { // called once, after every map has registered itself
    ROUTE.length = 0; for (const id of MAP_ORDER) if (TRAVEL[id]) ROUTE.push(id); for (const id in TRAVEL) if (!ROUTE.includes(id) && !TRAVEL[id].challenge) ROUTE.push(id); // (a map marked `challenge: true` is not on the road: it is entered from the Desafíos portal)
    for (const t of TIERS) for (const id of t.maps) if (typeof id === 'string' && TRAVEL[id]) { TRAVEL[id].region = t.name; const L = MAP_TUNE[id]; if (L) { TRAVEL[id].level = L; TRAVEL[id].wave = WAVE_FIX[id] || Math.round(L * .6); TRAVEL[id].xp = Math.round(6 * 10 * Math.pow(L, 1.45) / (1 + .12 * (10 * (ROUTE.indexOf(id) + 1) - 1))); } }
    for (const id of ['dgrave', 'dfake']) if (TRAVEL[id] && TRAVEL.death) { TRAVEL[id].level = TRAVEL.death.level; TRAVEL[id].wave = TRAVEL.death.wave; } // (the Death's other rooms have the same level as her map: a realistic dragon is not taken down to level 5 there)
    for (const id in TRAVEL) { const D = TRAVEL[id]; PLACES[id] = { ico: D.ico, name: D.name, boss: D.boss }; BOSS_LV[id] = D.level; REC_LV[id] = D.level + 4; }
  }
  const tmap = () => (typeof mode !== 'undefined' && TRAVEL[mode]) || null; // the definition of the map you are in (or null)
