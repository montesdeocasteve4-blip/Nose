  // ---------- Map ----------
  // The city: a long street of houses that ends at the castle of the Golden Knights
  function buildCity() {
    const C = 64, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    const block = (c0, c1, r0, r1, ch) => { for (let y = r0; y <= r1; y++) for (let x = c0; x <= c1; x++) g[y][x] = ch; };
    for (const [a, b, r0, r1] of [[3, 6, 1, 2], [9, 12, 1, 2], [15, 18, 1, 3], [21, 24, 1, 2], [27, 30, 1, 2], [34, 37, 1, 3], [40, 43, 1, 2], [45, 48, 1, 2]]) block(a, b, r0, r1, 'H');
    for (const [a, b, r0, r1] of [[2, 5, 9, 10], [8, 11, 8, 10], [14, 17, 9, 10], [20, 23, 9, 10], [26, 29, 8, 10], [33, 36, 9, 10], [39, 42, 9, 10], [45, 48, 8, 10]]) block(a, b, r0, r1, 'H');
    block(30, 31, 5, 6, 'F'); // fountain in the plaza
    // castle walls with a gate
    block(52, 62, 1, 2, 'C'); block(52, 62, 9, 10, 'C'); block(62, 62, 1, 10, 'C');
    block(52, 52, 3, 3, 'C'); block(52, 52, 8, 8, 'C');
    return g.map(r => r.join(''));
  }
  const CITY = buildCity();
  // A small island: sandy paths between palms and huts, surrounded by the sea
  function buildIsland() {
    const C = 60, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('W'));
    for (let y = 1; y < R - 1; y++) for (let x = 1; x < C - 1; x++) {
      const edge = y === 1 || y === R - 2 || x === 1 || x === C - 2;
      if (!edge || hash(x * 7, y * 13) > 0.45) g[y][x] = '.';
    }
    for (let y = 2; y <= 9; y++) for (let x = 2; x <= 57; x++) g[y][x] = '.';
    for (const y of [5, 6]) for (const x of [0, 1, 2]) g[y][x] = 'K'; // wooden dock where you arrive
    for (const [x0, x1, y0, y1] of [[8, 10, 2, 3], [14, 16, 8, 9], [20, 22, 2, 3], [27, 29, 8, 9], [33, 35, 2, 3], [39, 41, 8, 9], [44, 46, 2, 3], [55, 57, 2, 3]]) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = 'H';
    for (const [x, y] of [[5, 2], [6, 9], [12, 9], [13, 2], [18, 9], [24, 3], [25, 9], [31, 9], [32, 2], [37, 3], [43, 9], [48, 2], [51, 2], [53, 9], [57, 8]]) g[y][x] = 'P';
    for (let y = 4; y <= 7; y++) for (let x = 50; x <= 54; x++) g[y][x] = 'L'; // the lake by the cabin
    return g.map(r => r.join(''));
  }
  const ISLAND = buildIsland();
  // The school of magic: a long hall of bookshelves and pillars
  function buildSchool() {
    const C = 72, R = 12, G = 16, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (const [x, y] of [[4, 2], [7, 9], [10, 2], [12, 9], [5, 8]]) g[y][x] = 'T'; // trees outside
    for (let y = 1; y <= 10; y++) if (y < 4 || y > 7) g[y][G] = 'C'; // castle front wall with the gate in the middle
    for (const [a, b] of [[19, 22], [26, 29], [33, 36], [40, 43], [47, 50], [54, 57], [61, 64]]) for (let x = a; x <= b; x++) { g[1][x] = 'H'; g[10][x] = 'H'; }
    for (const x of [24, 31, 38, 45, 52, 59]) { g[3][x] = 'O'; g[8][x] = 'O'; }
    return g.map(r => r.join(''));
  }
  const SCHOOL = buildSchool();
  // The temple: a stone courtyard with red pavilions, pillars and cherry trees, ending in a sparring circle
  function buildTemple() {
    const C = 64, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (const [a, b] of [[5, 8], [13, 16], [21, 24], [29, 32], [37, 40], [45, 48]]) for (let x = a; x <= b; x++) { g[1][x] = 'H'; g[2][x] = 'H'; g[9][x] = 'H'; g[10][x] = 'H'; }
    for (const x of [11, 19, 27, 35, 43, 51]) { g[3][x] = 'O'; g[8][x] = 'O'; }
    for (const [x, y] of [[3, 2], [3, 9], [53, 2], [53, 9], [62, 2], [62, 9]]) g[y][x] = 'T';
    return g.map(r => r.join(''));
  }
  const TEMPLE = buildTemple();
  function buildArena() {
    const C = 34, R = 14, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    return g.map(r => r.join(''));
  }
  const ARENA = buildArena();
  // The great dungeon: one big, bright hall. The portals wait in niches along the sides, and the niches seal shut while you fight.
  let bigD = true, bigGateK = 0, bigMask = null, bigNearK = 0, bigEditK = 0, bigDimK = 1, bigNearT = 0; // bigDimK: 1 = the rooms below the hall are dimmed (until you come near); bigNearK: 0..1, how close you are to the portal niches while it is calm (the camera comes closer) // (true while you are in the dungeon: the other places are not it)
  const BIG_HALL = { x0: 4, y0: 5, x1: 16, y1: 16 }; // the floor of the hall (in tiles, both ends included)
  const BIG_CX = (BIG_HALL.x0 + BIG_HALL.x1 + 1) / 2 * TILE, BIG_CY = (BIG_HALL.y0 + BIG_HALL.y1 + 1) / 2 * TILE; // its middle
  // below it, through a door in its bottom wall: a short corridor and the room of portals. Both close (as plain wall) while you fight.
  const BIG_NICHES = [{ x0: 9, y0: 17, x1: 11, y1: 19 }, { x0: 4, y0: 20, x1: 16, y1: 31 }];
  const BIG_PORTALS = [ // in the order they open (the room itself stays hidden until wave 10): `need` is the wave you must have cleared in the dungeon
    { x: 6.5, y: 24.6, id: 'wild', label: '🗺️ Tierras Salvajes', col: '120,220,110', need: 0 },
    { x: 10.5, y: 22.2, id: 'map', label: '🗺️ Viajes', col: '80,255,140', need: 10 },
    { x: 14.5, y: 22.2, id: 'dstown', label: '🏘️ Pueblo', col: '110,170,255', need: 15 },
    { x: 6.5, y: 27.2, id: 'chal', label: '🎯 Desafíos', col: '255,120,130', need: 20 },
    { x: 10.5, y: 24.6, id: 'incursion', label: '🌀 Incursiones', col: '90,200,255', need: 25 },
    { x: 10.5, y: 27.2, id: 'arena', label: '🏟️ Arena', col: '255,200,80', need: 30 },
    { x: 10.5, y: 29.8, id: 'endless', label: '♾️ Infinito', col: '190,120,255', need: 35 },
    { x: 14.5, y: 27.2, id: 'barena', label: '⚔️ Boss Arena', col: '255,140,60', need: 40 },
    { x: 6.5, y: 22.2, id: 'v2', label: '🧭 Viajes 2.0', col: '255,215,120', need: 0 },
  ];
  const BIG = (() => {
    const C = 21, R = 34, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('#'));
    for (let y = BIG_HALL.y0; y <= BIG_HALL.y1; y++) for (let x = BIG_HALL.x0; x <= BIG_HALL.x1; x++) g[y][x] = '.';
    for (const n of BIG_NICHES) for (let y = n.y0; y <= n.y1; y++) for (let x = n.x0; x <= n.x1; x++) g[y][x] = '.';
    return g.map(r => r.join(''));
  })();
  // The dark forest: a path between black trees, bushes with red eyes, and a clearing where the Darkness waits
  function buildForest() {
    const C = 72, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (let x = 1; x < 55; x++) { if (hash(x, 1) > .35) g[1][x] = 'T'; if (hash(x, 10) > .35) g[10][x] = 'T'; }
    for (let x = 4; x < 54; x++) for (const y of [2, 9]) if (hash(x * 7, y * 3) > .8) g[y][x] = 'T';
    for (const [bx, by] of FOREST_BUSHES) g[by][bx] = '.';
    return g.map(r => r.join(''));
  }
  const FOREST_BUSHES = [[8, 3], [13, 8], [18, 3], [23, 8], [28, 3], [33, 8], [37, 3], [42, 8], [47, 3], [51, 8]];
  const FOREST = buildForest();
  const FOREST_FOES = new Set(['wolf', 'shadow', 'darkness']);
  const NINJAS = new Set(['ninja', 'ninjaElite', 'shinobi']);
  // The ninja village: a road between paper houses and bamboo, and a raked-sand courtyard where the master waits
  const NINJA_TOP = [[3, 6, 1, 2], [10, 13, 1, 2], [17, 20, 1, 3], [24, 27, 1, 2], [31, 34, 1, 2], [38, 41, 1, 3], [45, 48, 1, 2]];
  const NINJA_BOT = [[6, 9, 9, 10], [13, 16, 9, 10], [20, 23, 8, 10], [27, 30, 9, 10], [34, 37, 9, 10], [41, 44, 8, 10], [48, 51, 9, 10]];
  function buildNinja() {
    const C = 72, R = 12, g = [];
    for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; }
    for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (const [a, b, r0, r1] of [...NINJA_TOP, ...NINJA_BOT]) for (let y = r0; y <= r1; y++) for (let x = a; x <= b; x++) g[y][x] = 'H';
    for (let x = 1; x < C - 1; x++) for (const y of [1, 10]) if (g[y][x] === '.' && (x > 54 || hash(x * 3, y) > .3)) g[y][x] = 'T';
    for (let x = 57; x < C - 1; x++) for (const y of [2, 9]) if (hash(x * 5, y * 7) > .45) g[y][x] = 'T';
    g[3][56] = 'O'; g[8][56] = 'O'; // the red gate's pillars
    g[5][69] = 'O'; // the master's chair
    return g.map(r => r.join(''));
  }
  const NINJA = buildNinja();
  // The endless mode: a round dungeon
  const EC = { x: 15.5, y: 12.5, r: 11 };
  function buildEndless() {
    const C = 31, R = 25, g = [];
    for (let y = 0; y < R; y++) { const row = []; for (let x = 0; x < C; x++) row.push(Math.hypot(x + .5 - EC.x, (y + .5 - EC.y) * 1.05) < EC.r ? '.' : '#'); g.push(row); }
    for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, x = Math.floor(EC.x + Math.cos(a) * 6.2), y = Math.floor(EC.y + Math.sin(a) * 6.2); g[y][x] = 'O'; }
    return g.map(r => r.join(''));
  }
  const ENDLESS = buildEndless();
  const RIVAL = (() => { const C = 84, R = 16, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = '#'; g[R - 1][x] = '#'; } for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (let x = 1; x < 60; x++) for (const y of [1, 2, 13, 14]) g[y][x] = '#';
    for (let x = 56; x < 60; x++) for (const y of [3, 4, 11, 12]) g[y][x] = '#';
    for (let x = 6; x < 54; x += 6) { g[4][x] = 'C'; g[11][x] = 'C'; }
    return g.map(r => r.join('')); })();
  const ICE = (() => { const C = 102, R = 16, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill('.'));
    for (let x = 0; x < C; x++) { g[0][x] = g[1][x] = '#'; g[R - 1][x] = g[R - 2][x] = '#'; } for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (let x = 1; x < 64; x++) { if (hash(x, 2) > .55) g[2][x] = '#'; if (hash(x, 13) > .55) g[13][x] = '#'; if (x > 4 && hash(x, 3) > .88) g[3][x] = 'T'; if (x > 4 && hash(x, 12) > .88) g[12][x] = 'T'; }
    for (let x = 62; x < 66; x++) for (const y of [2, 3, 4, 5, 10, 11, 12, 13]) g[y][x] = '#'; // a narrow pass into her ledge
    for (let x = 66; x < 85; x++) { g[2][x] = '#'; g[13][x] = '#'; }
    for (let y = 1; y < R - 1; y++) for (let x = 85; x < C; x++) g[y][x] = 'W'; // the abyss
    for (const [x, a, b] of [[85, 5, 10], [86, 6, 9], [87, 7, 8]]) for (let y = a; y <= b; y++) g[y][x] = '.'; // a steep point of snow over it
    return g.map(r => r.join('')); })();
  const DESERT = (() => { const C = 100, R = 19, O = 3, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill('.')); // 3 rows of sky on top (O), then the old layout
    for (let x = 0; x < C; x++) { for (let y = 0; y < 2 + O; y++) g[y][x] = '#'; g[R - 1][x] = g[R - 2][x] = '#'; } for (let y = 0; y < R; y++) { g[y][0] = '#'; g[y][C - 1] = '#'; }
    for (let x = 1; x < 62; x++) { if (hash(x, 2) > .5) g[2 + O][x] = '#'; if (hash(x, 13) > .5) g[13 + O][x] = '#'; if (x > 5 && hash(x, 3) > .9) g[3 + O][x] = 'T'; if (x > 5 && hash(x, 12) > .9) g[12 + O][x] = 'T'; }
    for (let x = 62; x < 66; x++) for (const y of [2, 3, 4, 5, 10, 11, 12, 13]) g[y + O][x] = '#'; // the gate of the temple
    for (let x = 66; x < 96; x++) { g[2 + O][x] = '#'; g[13 + O][x] = '#'; }
    for (let y = 2; y < 14; y++) for (let x = 96; x < C; x++) g[y + O][x] = '#'; // the temple itself
    for (const [x, y] of [[67, 3], [94, 3], [67, 12], [94, 12], [14, 3], [29, 12], [41, 3], [53, 12]]) g[y + O][x] = 'O'; // obelisks
    return g.map(r => r.join('')); })();
  const OLYMPUS = (() => { const C = 172, R = 19, g = []; for (let y = 0; y < R; y++) g.push(new Array(C).fill('W')); // sky and clouds everywhere...
    for (let y = 9; y <= 14; y++) for (let x = 3; x < 13; x++) g[y][x] = '.'; // ...a short marble road (stairs going down on its left)
    g[8][7] = 'O'; g[15][10] = 'O'; // great columns along it
    for (let y = 8; y <= 15; y++) for (let x = 13; x < 27; x++) g[y][x] = '.'; // a little plaza before the gate
    for (let y = 9; y <= 14; y++) for (let x = 26; x < 36; x++) g[y][x] = '.';
    for (let y = 9; y <= 14; y++) g[y][Math.floor(26.5 + (15.4 - (y + .5)) * .45)] = 'D'; g[15][26] = '#'; // the gates of heaven, at a slant across the road
    for (let y = 7; y <= 16; y++) for (let x = 35; x < 58; x++) g[y][x] = '.'; // where the demigods have their tea
    for (const x of [38, 44, 50, 55]) g[7][x] = 'O'; for (const x of [41, 47, 53]) g[16][x] = 'O';
    for (let y = 9; y <= 14; y++) for (let x = 57; x < 71; x++) g[y][x] = '.'; // and the road goes on...
    for (let y = 7; y <= 16; y++) for (let x = 70; x < 97; x++) g[y][x] = '.'; // ...to the greater gods' arena
    for (const x of [74, 80, 86, 92]) g[7][x] = 'O'; for (const x of [77, 83, 89]) g[16][x] = 'O';
    for (let y = 9; y <= 14; y++) for (let x = 96; x < 113; x++) g[y][x] = '.'; // and onward, to Athena's training ground
    for (let y = 7; y <= 16; y++) for (let x = 112; x < 139; x++) g[y][x] = '.';
    for (const x of [116, 122, 128, 134]) g[7][x] = 'O'; for (const x of [119, 125, 131, 137]) g[16][x] = 'O';
    for (let y = 9; y <= 14; y++) for (let x = 138; x < 145; x++) g[y][x] = '.'; // and beyond
    for (let y = 6; y <= 16; y++) for (let x = 144; x < 171; x++) g[y][x] = '.'; for (const x of [148, 152, 156, 160]) g[6][x] = 'O'; for (const x of [150, 154, 158]) g[16][x] = 'O'; // the throne room
    return g.map(r => r.join('')); })();
  const DESERT_FIGHTS = [[7, ['mummy', 'mummy']], [14, ['mummy', 'mummy', 'mummy']], [21, ['mummy', 'mummy']], [28, ['mummyPsy', 'mummy', 'mummy']], [35, ['mummy', 'mummy', 'mummy']], [42, ['mummy', 'mummy', 'mummy', 'mummy']], [49, ['mummyPsy', 'mummy', 'mummy']], [55, ['mummy', 'mummy', 'mummy']]];
  const ICE_PATCHES = [[9, 6, 2.4, 1.2], [13.5, 10.6, 1.6, .8], [17, 8.8, 3.8, 1.7], [24.5, 6.4, 5.2, 2.2], [31, 10.4, 2.2, 1], [36.5, 7.6, 5.6, 2.4], [43, 4.9, 1.8, .9], [46, 9.8, 3.6, 1.6], [51.5, 6.2, 2.6, 1.2], [56, 8.6, 4.2, 1.9], [60, 5.2, 1.5, .7], [28.5, 4.4, 1.4, .7], [5, 9.8, 1.6, .8]];
  function onIce(x, y) { for (const [cx, cy, rx, ry] of ICE_PATCHES) if (((x / TILE - cx) / rx) ** 2 + ((y / TILE - cy) / ry) ** 2 < 1) return true; return false; }
  const ICE_FIGHTS = [[7, ['yeti', 'yeti']], [14, ['yeti', 'archer', 'yeti']], [21, ['polar', 'archer']], [28, ['archer', 'archer', 'yeti', 'yeti']], [35, ['polar', 'yeti', 'archer']], [42, ['yeti', 'yeti', 'archer', 'archer']], [49, ['polar', 'polar', 'archer']], [55, ['yeti', 'archer', 'yeti', 'archer']]];
  const RIVAL_FIGHTS = [[7, ['kobold', 'kobold']], [14, ['kobold', 'archer', 'kobold']], [21, ['drake', 'kobold']], [28, ['archer', 'archer', 'kobold', 'kobold']], [35, ['drake', 'archer', 'kobold']], [42, ['kobold', 'kobold', 'archer', 'drake']], [49, ['drake', 'drake', 'archer']]];
  // The pirate ship: a long deck between two strips of sea, masts, crates, and the captain's quarterdeck at the end
  const SHIP_HW = x => { // half the width of the deck (in tiles) along the ship
    if (x < 1 || x > 72.5) return 0;
    if (x > 60) return 4 * Math.pow(Math.max(0, (72.5 - x) / 12.5), .75); // the bow, narrowing to a point
    if (x < 4) return 4 - Math.pow(4 - x, 1.5) * .45; // the rounded stern
    return 4;
  };
  function buildPirate() {
    const C = 86, R = 12, g = [];
    for (let y = 0; y < R; y++) { const row = []; for (let x = 0; x < C; x++) row.push(Math.abs(y + .5 - 6) < SHIP_HW(x + .5) - .1 ? '.' : '#'); g.push(row); }
    for (const [x, y] of [[14, 5], [30, 6], [46, 5]]) g[y][x] = 'O'; // masts
    for (const [x, y] of [[8, 2], [9, 2], [20, 9], [21, 9], [26, 2], [37, 9], [41, 2], [52, 9], [53, 9]]) g[y][x] = 'T'; // crates and barrels
    return g.map(r => r.join(''));
  }
  const PIRATE = buildPirate();
  const FLOOR_ROWS = () => mode === 'dungeon' ? BIG_HALL.y1 + 1 : ROWS; // in the dungeon, the fights stay in the hall (not in the portal niches)
  let bushes = [], lashes = [], wisps = [];
  let palms = [];
  let houseRects = [];
  let MAP, ROWS, COLS, ROOM_W, grid = [], mode = 'dungeon';
  let torches = [], barrels = [];
  function solidAt(px, py) {
    const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
    if (!(tx >= 0 && ty >= 0 && tx < COLS && ty < ROWS)) return true; // also catches NaN
    return grid[ty][tx] === 1;
  }
  function hash(x, y) { let h = x * 374761393 + y * 668265263; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; }

  const mapCv = document.createElement('canvas');
  function loadMap(which) {
    mode = which; dBan = null;
    const TD = TRAVEL[which]; // the travel maps come from the registry (01b_maps.js)
    MAP = TD ? TD.grid() : which === 'arena' ? ARENA : which === 'barena' ? BARENA : which === 'endless' ? ENDLESS : BIG;
    ROWS = MAP.length; COLS = MAP[0].length; ROOM_W = COLS;
    grid = MAP.map(row => [...row].map(ch => '#DHCFWPLOT'.includes(ch) ? 1 : 0));
    palms = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'P') palms.push({ tx: x, ty: y, x: x * TILE + 16, y: y * TILE + 20, burn: 0, scorch: 0 });
    // every house / hut as one rectangle (they can catch fire)
    houseRects = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'H' && (x === 0 || MAP[y][x - 1] !== 'H') && (y === 0 || MAP[y - 1][x] !== 'H')) {
      let x1 = x; while (MAP[y][x1 + 1] === 'H') x1++;
      let y1 = y; while (MAP[y1 + 1] && MAP[y1 + 1][x] === 'H') y1++;
      houseRects.push({ x0: x, y0: y, x1, y1, burn: 0, scorch: 0 });
    }
    mapCv.width = COLS * TILE; mapCv.height = ROWS * TILE;
    const m = mapCv.getContext('2d');
    if (TD) TD.paint(m); else if (which === 'arena') drawArenaTiles(m); else if (which === 'barena') drawBarenaTiles(m); else if (which === 'endless') drawEndlessTiles(m);  else { drawDungeonTiles(m); bigMask = bigD ? buildBigMask() : null; }
  }
  function paintWallTile(m, px, py, x, y, below) { // a stone wall tile (also used to seal the portal niches)
    m.fillStyle = '#2b2533';
    m.fillRect(px, py, TILE, TILE);
    for (let by = 0; by < 4; by++) {
      const off = (by % 2) * 8;
      for (let bx = -1; bx < 2; bx++) {
        const shade = hash(x * 3 + bx, y * 5 + by);
        m.fillStyle = `rgb(${52 + shade * 18},${45 + shade * 15},${64 + shade * 18})`;
        m.fillRect(px + bx * 16 + off + 1, py + by * 8 + 1, 14, 6);
      }
    }
    if (below) { m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(px, py + TILE, TILE, 6); }
  }
  function buildBigMask() { // the walls that close over the niches, drawn once
    const c = document.createElement('canvas'); c.width = COLS * TILE; c.height = ROWS * TILE; const m = c.getContext('2d');
    for (const n of BIG_NICHES) for (let y = n.y0; y <= n.y1; y++) for (let x = n.x0; x <= n.x1; x++) paintWallTile(m, x * TILE, y * TILE, x, y, MAP[y + 1] && MAP[y + 1][x] === '.');
    return c;
  }
  function drawDungeonTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x, y);
      if (grid[y][x] === 0) {
        const base = 52 + Math.floor(r * 14) + 26;
        m.fillStyle = `rgb(${base},${base - 6},${base + 4})`;
        m.fillRect(px, py, TILE, TILE);
        m.fillStyle = 'rgba(0,0,0,.25)';
        m.fillRect(px, py + TILE - 2, TILE, 2); m.fillRect(px + TILE - 2, py, 2, TILE);
        m.fillStyle = 'rgba(255,255,255,.05)';
        m.fillRect(px, py, TILE, 2); m.fillRect(px, py, 2, TILE);
        if (r > .8) { m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(px + 8 + r * 10, py + 10, 6, 2); m.fillRect(px + 10 + r * 8, py + 12, 2, 5); }
      } else paintWallTile(m, px, py, x, y, y + 1 < ROWS && grid[y + 1][x] === 0);
    }
  }
  function drawCityTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 99, y + 7), ch = MAP[y][x];
      const inCastle = x >= 52;
      // cobblestones everywhere first
      const b = (inCastle ? 96 : 84) + Math.floor(r * 18);
      m.fillStyle = inCastle ? `rgb(${b},${b - 4},${b - 14})` : `rgb(${b},${b - 8},${b - 18})`;
      m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(0,0,0,.18)';
      for (let i = 0; i < 4; i++) { m.fillRect(px + (i % 2) * 16 + ((y + i) % 2) * 8, py + Math.floor(i / 2) * 16, 15, 1); m.fillRect(px + (i % 2) * 16, py + Math.floor(i / 2) * 16, 1, 15); }
      if (ch === '#') { // outer city wall
        m.fillStyle = '#4a4038'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#5c5046'; for (let by = 0; by < 4; by++) m.fillRect(px + (by % 2) * 8 + 1, py + by * 8 + 1, 14, 6), m.fillRect(px + (by % 2) * 8 + 17, py + by * 8 + 1, 14, 6);
      } else if (ch === 'C') { // golden-trimmed castle stone
        m.fillStyle = '#6e6a76'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#86828e'; for (let by = 0; by < 2; by++) m.fillRect(px + (by % 2) * 8 + 1, py + by * 16 + 1, 22, 13);
        m.fillStyle = '#d4a020'; m.fillRect(px, py + TILE - 3, TILE, 2);
      } else if (ch === 'F') { // fountain
        m.fillStyle = '#8a8478'; m.beginPath(); m.arc(px + (x === 30 ? TILE : 0), py + (y === 5 ? TILE : 0), 30, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#3a7ab8'; m.beginPath(); m.arc(px + (x === 30 ? TILE : 0), py + (y === 5 ? TILE : 0), 24, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#9ad0ff'; m.fillRect(px + (x === 30 ? TILE - 3 : -3), py + (y === 5 ? TILE - 10 : -10), 6, 10);
      }
    }
    drawHouses(m, ['#a8442e', '#2f5f8a', '#7a3a6a', '#3d7a3a', '#9a6a2a']);
    // banners on the castle gate
    for (const gy of [3, 8]) { m.fillStyle = '#d4a020'; m.fillRect(52 * TILE + 10, gy * TILE + 4, 12, 22); m.fillStyle = '#a82a2a'; m.fillRect(52 * TILE + 12, gy * TILE + 6, 8, 16); }
  }
  function drawHouses(m, roofs, straw) {
    houseRects.forEach(({ x0, y0, x1, y1 }, i) => {
      const px = x0 * TILE, py = y0 * TILE, w = (x1 - x0 + 1) * TILE, h = (y1 - y0 + 1) * TILE;
      m.fillStyle = straw ? '#c8a878' : '#e8dcc0'; m.fillRect(px, py, w, h);
      m.fillStyle = '#6b4a2a'; for (let k = 0; k <= w; k += 16) m.fillRect(px + k, py + h - 18, 3, 18); m.fillRect(px, py + h - 18, w, 3);
      m.fillStyle = '#4a3020'; m.fillRect(px + w / 2 - 5, py + h - 14, 10, 14); // door
      m.fillStyle = '#ffd98a'; m.fillRect(px + 8, py + h - 13, 7, 6); m.fillRect(px + w - 15, py + h - 13, 7, 6); // lit windows
      m.fillStyle = roofs[i % roofs.length]; m.fillRect(px - 2, py - 2, w + 4, h - 16);
      m.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < h - 18; k += straw ? 3 : 5) m.fillRect(px - 2, py + k, w + 4, 1);
      m.fillStyle = 'rgba(255,255,255,.15)'; m.fillRect(px - 2, py + (h - 18) / 2, w + 4, 2);
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px, py + h, w, 5);
    });
  }
  // A house burnt enough falls down: only ruins are left (and you can walk over them)
  function collapse(r) {
    r.ruined = true; r.burn = 6;
    for (let y = r.y0; y <= r.y1; y++) for (let x = r.x0; x <= r.x1; x++) grid[y][x] = 0;
    const cx = (r.x0 + r.x1 + 1) / 2 * TILE, cy = (r.y0 + r.y1 + 1) / 2 * TILE;
    for (let k = 0; k < 18; k++) smoke.push({ x: cx + (Math.random() - .5) * (r.x1 - r.x0 + 1) * TILE, y: cy + (Math.random() - .5) * 20, vx: (Math.random() - .5) * 40, vy: -20 - Math.random() * 30, life: 0, max: 1.6, size: 9 });
    burst(cx, cy, 30, [200, 160, 110]); shake = Math.max(shake, .45);
  }
  // Stone golem summoned by the students: chunky rocks with glowing purple runes
  function summonGolem(x, y, big) {
    spawnHero('golem', x, y);
    const g = heroes[heroes.length - 1];
    if (big) Object.assign(g, { big: true, r: 14, hp: 1375, maxHp: 1375, dmg: 26, speed: 30, rise: 1.1 });
    for (let k = 0; k < (big ? 30 : 14); k++) sparks.push({ x: x + (Math.random() - .5) * (big ? 34 : 20), y, vx: (Math.random() - .5) * 40, vy: -40 - Math.random() * 40, life: 0, max: .7, col: [190, 140, 255] });
    return g;
  }
  function drawGolem(h) {
    ctx.save(); ctx.translate(h.x, h.y);
    if (h.big) ctx.scale(1.4, 1.4);
    if (h.state === 'dead') ctx.globalAlpha = Math.max(0, 1 - h.deadT / 1.6);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, 12, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    if (h.rise > 0) { ctx.beginPath(); ctx.rect(-24, -44, 48, 56); ctx.clip(); ctx.translate(0, h.rise / 0.8 * 30); }
    ctx.scale(h.face, 1);
    const moving = Math.hypot(h.vx, h.vy) > 6, step = moving ? Math.sin(h.t * 7) * 1.5 : 0;
    ctx.translate(0, moving ? -Math.abs(Math.sin(h.t * 7)) * 1 : 0);
    const flash = h.hurtFlash > 0 && Math.floor(h.t * 30) % 2 === 0, rock = flash ? '#fff' : '#7a7480', dark = '#55505c';
    ctx.fillStyle = dark; ctx.fillRect(-7 + step, 5, 5, 7); ctx.fillRect(2 - step, 5, 5, 7);
    ctx.fillStyle = rock; ctx.beginPath(); ctx.roundRect(-9, -10, 18, 17, 4); ctx.fill();
    ctx.fillStyle = dark; ctx.fillRect(-9, -2, 18, 2); ctx.fillRect(-2, -10, 2, 8);
    // arms: the front one smashes down when attacking
    let ang = 0.3; if (h.state === 'windup') ang = -1.8 * Math.min(1, h.st / 0.3); else if (h.state === 'swing') ang = 1.2; else if (h.state === 'recover') ang = 0.8; else if (h.state === 'throw') ang = -2.6 * Math.min(1, h.st / 0.4);
    ctx.fillStyle = rock; ctx.fillRect(-14, -8, 5, 13);
    ctx.save(); ctx.translate(8, -6); ctx.rotate(ang); ctx.fillRect(-2, -2, 6, 14); ctx.fillStyle = dark; ctx.fillRect(-3, 10, 8, 5); ctx.restore();
    if (h.state === 'throw') { ctx.fillStyle = '#8a8478'; ctx.beginPath(); ctx.arc(6, -22 - Math.min(1, h.st / 0.4) * 4, 5, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#6a6458'; ctx.fillRect(4, -24, 3, 2); }
    ctx.fillStyle = rock; ctx.beginPath(); ctx.roundRect(-5, -18, 11, 9, 2); ctx.fill();
    const glow = .7 + Math.sin(h.t * 5) * .25;
    ctx.fillStyle = `rgba(200,140,255,${glow})`; ctx.fillRect(1, -15, 2, 2); ctx.fillRect(4, -15, 1.6, 2);
    ctx.fillRect(-1, -6, 2, 6); ctx.fillRect(-3, -4, 6, 2);
    ctx.restore();
    if (h.state !== 'dead' && !(h.rise > 0) && !h.icon) {
      const gy = h.y - (h.big ? 38 : 28);
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(h.x - 13, gy, 26, 5);
      ctx.fillStyle = '#e8364f'; ctx.fillRect(h.x - 12, gy + 1, 24 * Math.max(0, h.hp / h.maxHp), 3);
      if (h.state === 'windup') { ctx.fillStyle = '#ffdf4a'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', h.x, h.y - 31); }
    } else if (h.rise > 0) { // summoning circle
      ctx.strokeStyle = 'rgba(200,140,255,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(h.x, h.y + 10, 16, 6, 0, 0, Math.PI * 2); ctx.stroke();
    }
  }
  function drawPalm(p, time) {
    const cx = p.x, cy = p.y, k = p.scorch;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(cx, cy + 8, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = k >= 1 ? '#2a2018' : '#8a6a3a'; ctx.fillRect(cx - 3, cy - 18, 6, 26);
    if (k < 1) { // leaves get darker as they burn
      const g = Math.round(138 - 100 * k), rr = Math.round(61 - 20 * k);
      ctx.fillStyle = `rgb(${rr},${g},${Math.round(58 - 30 * k)})`;
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + Math.sin(time * 1.5 + p.tx) * .05; ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * 10, cy - 20 + Math.sin(a) * 6, 11 * (1 - k * .4), 4, a, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#6a4a20'; ctx.beginPath(); ctx.arc(cx - 2, cy - 18, 2.5, 0, Math.PI * 2); ctx.arc(cx + 3, cy - 17, 2.5, 0, Math.PI * 2); ctx.fill();
    } else { ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, cy - 18); ctx.lineTo(cx - 6, cy - 24); ctx.moveTo(cx, cy - 18); ctx.lineTo(cx + 5, cy - 25); ctx.stroke(); }
    if (p.burn > 0) {
      for (let i = 0; i < 3; i++) {
        const fl = Math.sin(time * 15 + i * 2) * 2, fx = cx - 8 + i * 8, a = Math.min(1, p.burn);
        ctx.fillStyle = `rgba(255,90,26,${.85 * a})`; ctx.beginPath(); ctx.ellipse(fx, cy - 24, 4, 8 + fl, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,211,74,${.9 * a})`; ctx.beginPath(); ctx.ellipse(fx, cy - 22, 2, 4 + fl * .5, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  function drawForestTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 91, y + 13), ch = MAP[y][x];
      const path = y >= 4 && y <= 7 && x < 55;
      const b = 26 + Math.floor(r * 10);
      m.fillStyle = path ? `rgb(${b + 18},${b + 14},${b + 4})` : `rgb(${b - 6},${b + 8},${b - 2})`; m.fillRect(px, py, TILE, TILE);
      if (!path && r > .7) { m.fillStyle = 'rgba(70,90,50,.5)'; m.fillRect(px + r * 20, py + 6 + r * 14, 3, 6); m.fillRect(px + r * 14 + 4, py + 10 + r * 8, 2, 5); }
      if (path && r > .82) { m.fillStyle = 'rgba(90,60,30,.5)'; m.beginPath(); m.ellipse(px + r * 24, py + 12 + r * 10, 3, 1.6, r * 3, 0, Math.PI * 2); m.fill(); } // fallen leaves
      if (r > .965 && ch === '.') { // glowing mushrooms
        m.fillStyle = '#d8d0c0'; m.fillRect(px + 14, py + 18, 2, 5);
        m.fillStyle = r > .985 ? '#b070ff' : '#4ae0d0'; m.beginPath(); m.arc(px + 15, py + 18, 3.5, Math.PI, 0); m.fill();
      }
      if (ch === '#' || ch === 'T') { // black trees
        m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px + 16, py + 28, 14, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#1e1612'; m.fillRect(px + 12, py + 10, 8, 20);
        m.fillStyle = '#0f1a14'; m.beginPath(); m.arc(px + 16, py + 4, 18, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#16261c'; m.beginPath(); m.arc(px + 10, py, 9, 0, Math.PI * 2); m.arc(px + 22, py + 6, 8, 0, Math.PI * 2); m.fill();
      }
    }
    // the clearing: an old circle of stones with faint purple runes
    const cx = 63.5 * TILE, cy = 5.8 * TILE;
    m.fillStyle = '#2c2a30'; m.beginPath(); m.ellipse(cx, cy, 7.4 * TILE, 4.4 * TILE, 0, 0, Math.PI * 2); m.fill();
    m.strokeStyle = 'rgba(150,90,220,.35)'; m.lineWidth = 3; m.beginPath(); m.ellipse(cx, cy, 6 * TILE, 3.4 * TILE, 0, 0, Math.PI * 2); m.stroke();
    m.lineWidth = 1.5; m.beginPath(); m.ellipse(cx, cy, 2.4 * TILE, 1.4 * TILE, 0, 0, Math.PI * 2); m.stroke();
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; m.fillStyle = '#4a4650'; m.beginPath(); m.ellipse(cx + Math.cos(a) * 7 * TILE, cy + Math.sin(a) * 4.1 * TILE, 8, 5, 0, 0, Math.PI * 2); m.fill(); }
  }
  function burnBush(b) { // a burnt bush: an enemy jumps out, or a minion joins you, or the eyes just flee
    b.done = true; b.burn = 1.5;
    burst(b.x, b.y - 8, 24, [255, 150, 60]);
    for (let k = 0; k < 6; k++) smoke.push({ x: b.x + (Math.random() - .5) * 20, y: b.y - 10, vx: (Math.random() - .5) * 20, vy: -25, life: 0, max: 1.2, size: 5 });
    const r = Math.random();
    if (r < 0.45) { spawnHero(Math.random() < .6 ? 'wolf' : 'shadow', b.x, b.y); say('¡Algo salta del arbusto!', '#ff7a6a'); }
    else if (r < 0.75) {
      const locked = ['sword', 'bow', 'heal', 'shield'].filter(k => minionStore[k] <= 0);
      burst(b.x, b.y - 8, 20, [120, 255, 160]);
      gold += 15; say('Del arbusto salen 15 monedas', '#ffd34a');
    } else say('Los ojos huyeron entre los árboles...', '#c8a8a8');
  }
  function drawDarkBush(b, time) {
    const x = b.x, y = b.y;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    if (b.done) { // burnt twigs
      ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 2;
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * 4, y + 2); ctx.lineTo(x + k * 6, y - 10 - Math.abs(k) * -2); ctx.stroke(); }
    } else {
      const sc = Math.min(1, b.heat * 1.4);
      ctx.fillStyle = `rgb(${18 + sc * 30},${40 - sc * 20},${26 - sc * 12})`;
      for (const [ox, oy, r] of [[-9, -6, 9], [0, -11, 10], [9, -6, 9], [-4, -2, 8], [5, -2, 8]]) { ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(70,110,60,.35)'; ctx.beginPath(); ctx.arc(x - 3, y - 13, 4, 0, Math.PI * 2); ctx.fill();
      // red eyes that follow you (and blink now and then)
      const blink = Math.sin(time * 1.3 + b.ph * 3) > .96;
      const dx = dragon.x - x, dy = dragon.y - y, dl = Math.hypot(dx, dy) || 1, lx = dx / dl * 2, ly = dy / dl * 1.2;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (const ex of [-4, 4]) {
        const g = ctx.createRadialGradient(x + ex + lx, y - 7 + ly, 0, x + ex + lx, y - 7 + ly, 5);
        g.addColorStop(0, 'rgba(255,60,40,.9)'); g.addColorStop(1, 'rgba(255,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + ex + lx, y - 7 + ly, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#ff3a2a';
      for (const ex of [-4, 4]) ctx.fillRect(x + ex + lx - 1.3, y - 7 + ly - (blink ? .3 : 1), 2.6, blink ? .6 : 2);
    }
    if (b.burn > 0) for (let i = 0; i < 3; i++) {
      const fl = Math.sin(time * 15 + i * 2) * 2, fx = x - 8 + i * 8, a = Math.min(1, b.burn);
      ctx.fillStyle = `rgba(255,90,26,${.85 * a})`; ctx.beginPath(); ctx.ellipse(fx, y - 14, 4, 8 + fl, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(255,211,74,${.9 * a})`; ctx.beginPath(); ctx.ellipse(fx, y - 12, 2, 4 + fl * .5, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  function grassTiles(m) { for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const r = hash(x + 3, y + 11); m.fillStyle = `rgb(${62 + r * 12 | 0},${104 + r * 16 | 0},${46 + r * 8 | 0})`; m.fillRect(x * TILE, y * TILE, TILE, TILE); }
    for (let k = 0; k < COLS * ROWS * 3; k++) { const px = hash(k, 31) * COLS * TILE, py = hash(k, 32) * ROWS * TILE; m.strokeStyle = hash(k, 33) > .5 ? 'rgba(30,70,25,.5)' : 'rgba(150,200,100,.35)'; m.lineWidth = 1; m.beginPath(); m.moveTo(px, py); m.lineTo(px + (hash(k, 34) - .5) * 3, py - 3 - hash(k, 35) * 3); m.stroke(); } }
  function stoneWall(m, y0, y1) { // big castle stones, with crenellations along the bottom edge
    for (let y = y0; y < y1; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < COLS * TILE; x += 32) { const r = hash(x, y); m.fillStyle = `rgb(${120 + r * 22 | 0},${116 + r * 20 | 0},${112 + r * 18 | 0})`; m.fillRect(x, y, 31, 15); m.fillStyle = 'rgba(255,255,255,.08)'; m.fillRect(x, y, 31, 2); }
    m.fillStyle = 'rgba(0,0,0,.35)'; m.fillRect(0, y1, COLS * TILE, 6); }
  function goldPile(m, x, y, s, r) { // a heap of coins, with jewels and treasures on it
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x + 3, y + 6 * s, 30 * s, 9 * s, 0, 0, Math.PI * 2); m.fill();
    const g = m.createRadialGradient(x - 6 * s, y - 10 * s, 2, x, y, 32 * s); g.addColorStop(0, '#fff2a0'); g.addColorStop(.5, '#e8b030'); g.addColorStop(1, '#9a6a10'); m.fillStyle = g; m.beginPath(); m.ellipse(x, y, 28 * s, 16 * s, 0, Math.PI, 0); m.lineTo(x + 28 * s, y + 4 * s); m.lineTo(x - 28 * s, y + 4 * s); m.fill();
    for (let k = 0; k < 26; k++) { const a = hash(k, r * 97 | 0), b = hash(r * 31 | 0, k), cx = x + (a - .5) * 50 * s, cy = y + 2 - b * 15 * s * (1 - Math.abs(a - .5) * 1.6); m.fillStyle = k % 3 ? '#ffd84a' : '#c8901a'; m.beginPath(); m.ellipse(cx, cy, 3 * s, 1.8 * s, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = 'rgba(255,255,220,.8)'; m.fillRect(cx - 1, cy - 1, 1.5, 1); } // coins
    for (let k = 0; k < 5; k++) { const a = hash(k + 9, r * 13 | 0), cx = x + (a - .5) * 40 * s, cy = y - 4 * s - hash(r * 7 | 0, k + 3) * 8 * s; m.fillStyle = ['#e83a5a', '#3ac8ff', '#4ae86a', '#b85aff', '#ffffff'][k]; m.beginPath(); m.moveTo(cx, cy - 4 * s); m.lineTo(cx + 3 * s, cy); m.lineTo(cx, cy + 4 * s); m.lineTo(cx - 3 * s, cy); m.fill(); m.fillStyle = 'rgba(255,255,255,.7)'; m.fillRect(cx - 1, cy - 2 * s, 1.2, 1.5); } // gems
    if (r > .5) { m.fillStyle = '#d4a020'; m.fillRect(x + 6 * s, y - 20 * s, 8 * s, 2 * s); m.beginPath(); m.moveTo(x + 6 * s, y - 20 * s); m.lineTo(x + 7 * s, y - 25 * s); m.lineTo(x + 10 * s, y - 21 * s); m.lineTo(x + 13 * s, y - 25 * s); m.lineTo(x + 14 * s, y - 20 * s); m.fill(); m.fillStyle = '#e83a5a'; m.fillRect(x + 9 * s, y - 22 * s, 2 * s, 2 * s); } // a crown
    else { m.fillStyle = '#e8c040'; m.beginPath(); m.moveTo(x - 12 * s, y - 24 * s); m.lineTo(x - 4 * s, y - 24 * s); m.lineTo(x - 6 * s, y - 16 * s); m.lineTo(x - 10 * s, y - 16 * s); m.fill(); m.fillRect(x - 9 * s, y - 16 * s, 2 * s, 5 * s); m.fillRect(x - 12 * s, y - 11 * s, 8 * s, 2 * s); } // a chalice
  }
  function drawIceTiles(m) { // snowy mountains: soft snow, ice, snowy pines, rocks, a frozen pond, and the ledge over the abyss
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const px = x * TILE, py = y * TILE, r = hash(x + 3, y + 7); const b = 228 + r * 18 | 0; m.fillStyle = `rgb(${b - 8},${b - 2},${Math.min(255, b + 10)})`; m.fillRect(px, py, TILE, TILE); }
    for (let k = 0; k < COLS * 10; k++) { const px = Math.random() * COLS * TILE, py = Math.random() * ROWS * TILE, r = 8 + hash(k, 3) * 26; m.fillStyle = hash(k, 4) > .5 ? 'rgba(170,195,230,.18)' : 'rgba(255,255,255,.5)'; m.beginPath(); m.ellipse(px, py, r, r * .45, 0, 0, Math.PI * 2); m.fill(); } // drifts and shadows in the snow
    for (let k = 0; k < 140; k++) { const px = Math.random() * 62 * TILE, py = (5 + Math.random() * 6) * TILE; m.fillStyle = 'rgba(140,165,200,.35)'; m.beginPath(); m.ellipse(px, py, 2.2, 1.4, .4, 0, Math.PI * 2); m.fill(); m.beginPath(); m.ellipse(px + 5, py + 3, 2.2, 1.4, .4, 0, Math.PI * 2); m.fill(); } // footprints along the trail
    for (const [cx, cy, rx, ry] of ICE_PATCHES) { const X = cx * TILE, Y = cy * TILE, RX = rx * TILE, RY = ry * TILE; // frozen patches: a snowy rim, clear blue ice, reflections and cracks
      m.fillStyle = 'rgba(255,255,255,.9)'; m.beginPath(); m.ellipse(X, Y, RX + 5, RY + 4, 0, 0, Math.PI * 2); m.fill();
      const g = m.createLinearGradient(X - RX, Y - RY, X + RX, Y + RY); g.addColorStop(0, '#a8d8f8'); g.addColorStop(.5, '#7ab8e8'); g.addColorStop(1, '#5a98d0'); m.fillStyle = g; m.beginPath(); m.ellipse(X, Y, RX, RY, 0, 0, Math.PI * 2); m.fill();
      m.fillStyle = 'rgba(255,255,255,.45)'; m.beginPath(); m.ellipse(X - RX * .35, Y - RY * .35, RX * .35, RY * .18, -.3, 0, Math.PI * 2); m.fill(); m.beginPath(); m.ellipse(X + RX * .3, Y + RY * .1, RX * .15, RY * .08, -.3, 0, Math.PI * 2); m.fill(); // shine
      m.strokeStyle = 'rgba(255,255,255,.7)'; m.lineWidth = 1; for (let k = 0; k < Math.ceil(rx * 2); k++) { const sx = X + (Math.random() - .5) * RX * 1.2, sy = Y + (Math.random() - .5) * RY * 1.2; m.beginPath(); m.moveTo(sx, sy); m.lineTo(sx + (Math.random() - .5) * 26, sy + (Math.random() - .5) * 12); m.lineTo(sx + (Math.random() - .5) * 30, sy + (Math.random() - .5) * 16); m.stroke(); } }
    const offIce = (x, y) => !onIce(x, y) && MAP[Math.floor(y / TILE)] && MAP[Math.floor(y / TILE)][Math.floor(x / TILE)] === '.';
    for (let k = 0; k < 60; k++) { const x = (3 + Math.random() * 58) * TILE, y = (3.4 + Math.random() * 9.2) * TILE; if (!offIce(x, y)) continue; const kind = k % 6, sc = .7 + Math.random() * .6; // things all over the trail, on both sides
      if (kind === 0) { m.fillStyle = 'rgba(0,0,0,.15)'; m.beginPath(); m.ellipse(x + 3, y + 7 * sc, 12 * sc, 3.5 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#7a8496'; m.beginPath(); m.ellipse(x, y, 11 * sc, 8 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(x - 1, y - 4 * sc, 10 * sc, 4.5 * sc, 0, Math.PI, 0); m.fill(); } // a snowy rock
      else if (kind === 1) { m.fillStyle = 'rgba(0,0,0,.12)'; m.beginPath(); m.ellipse(x + 3, y + 5, 14 * sc, 3 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#6a4a30'; m.beginPath(); m.roundRect(x - 14 * sc, y - 4 * sc, 28 * sc, 8 * sc, 4 * sc); m.fill(); m.fillStyle = '#c8a070'; m.beginPath(); m.ellipse(x + 14 * sc, y, 2.4 * sc, 4 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(x, y - 4 * sc, 14 * sc, 3 * sc, 0, Math.PI, 0); m.fill(); } // a fallen log under snow
      else if (kind === 2) { for (const [ox, hh, a] of [[0, 14, 0], [-5, 9, -.4], [5, 10, .35]]) { m.save(); m.translate(x + ox * sc, y); m.rotate(a); m.fillStyle = 'rgba(150,210,255,.9)'; m.beginPath(); m.moveTo(-3 * sc, 0); m.lineTo(0, -hh * sc); m.lineTo(3 * sc, 0); m.fill(); m.fillStyle = 'rgba(255,255,255,.8)'; m.fillRect(-.6, -hh * sc * .8, 1.2, hh * sc * .5); m.restore(); } } // ice crystals
      else if (kind === 3) { m.fillStyle = 'rgba(0,0,0,.12)'; m.beginPath(); m.ellipse(x + 2, y + 6, 11 * sc, 3 * sc, 0, 0, Math.PI * 2); m.fill(); for (const [ox, oy, r] of [[-5, 0, 6], [5, 1, 6], [0, -4, 7]]) { m.fillStyle = '#2e5a46'; m.beginPath(); m.arc(x + ox * sc, y + oy * sc, r * sc, 0, Math.PI * 2); m.fill(); } m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(x, y - 6 * sc, 11 * sc, 5 * sc, 0, Math.PI, 0); m.fill(); } // a bush under snow
      else if (kind === 4) { m.fillStyle = 'rgba(140,165,200,.3)'; for (let j = 0; j < 4; j++) { m.beginPath(); m.ellipse(x + j * 9, y + (j % 2) * 4, 2.4, 1.5, .3, 0, Math.PI * 2); m.fill(); } } // animal tracks
      else { m.fillStyle = 'rgba(0,0,0,.12)'; m.beginPath(); m.ellipse(x + 3, y + 4, 8 * sc, 2.5 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#5a4a3a'; m.fillRect(x - 3 * sc, y - 5 * sc, 6 * sc, 9 * sc); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(x, y - 5 * sc, 5 * sc, 2 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#c8a070'; m.beginPath(); m.ellipse(x, y - 5 * sc, 3 * sc, 1.2 * sc, 0, 0, Math.PI * 2); m.fill(); } } // a frozen stump
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === '#') { const px = x * TILE, py = y * TILE, r = hash(x, y); m.fillStyle = `rgb(${96 + r * 20 | 0},${108 + r * 20 | 0},${128 + r * 20 | 0})`; m.fillRect(px, py, TILE, TILE); m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.moveTo(px + r * 20, py); m.lineTo(px + 6 + r * 20, py + 32); m.lineTo(px + r * 20 - 4, py + 32); m.fill();
      if (!MAP[y - 1] || MAP[y - 1][x] !== '#') { m.fillStyle = '#f6faff'; m.beginPath(); m.moveTo(px - 2, py + 8); m.quadraticCurveTo(px + 8, py - 4, px + 16, py + 4); m.quadraticCurveTo(px + 24, py - 3, px + 34, py + 7); m.lineTo(px + 34, py); m.lineTo(px - 2, py); m.fill(); } } // rock under snow caps
    for (const [x, y] of [[5, 4.2], [11, 11.4], [19, 3.8], [33, 11.6], [39, 4.1], [52, 11.2], [58, 4]]) { const px = x * TILE, py = y * TILE; m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(px + 3, py + 8, 13, 4, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#7a8496'; m.beginPath(); m.ellipse(px, py, 12, 9, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(px - 1, py - 5, 11, 5, 0, Math.PI, 0); m.fill(); } // snowy rocks
    // the ledge: packed snow, ice crystals, and the edge of the abyss
    m.fillStyle = '#eef4fb'; m.fillRect(61.5 * TILE, 3 * TILE, 23.5 * TILE, 10 * TILE); // the whole ledge: the same snow as the point over the abyss
    for (let k = 0; k < 70; k++) { const px = (62 + Math.random() * 23) * TILE, py = (3.2 + Math.random() * 9.6) * TILE, r = 10 + Math.random() * 24; m.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.6)' : 'rgba(170,195,230,.08)'; m.beginPath(); m.ellipse(px, py, r, r * .45, 0, 0, Math.PI * 2); m.fill(); } // soft drifts, barely there
    for (let k = 0; k < 18; k++) { const cx = (66.5 + hash(k, 41) * 18) * TILE, cy = (3.4 + hash(k, 42) * 9.2) * TILE; m.fillStyle = 'rgba(170,220,255,.9)'; m.beginPath(); m.moveTo(cx, cy - 7); m.lineTo(cx + 3, cy); m.lineTo(cx, cy + 2); m.lineTo(cx - 3, cy); m.fill(); m.fillStyle = 'rgba(255,255,255,.9)'; m.fillRect(cx - .6, cy - 5, 1.2, 3); } // ice crystals
    { const ax = 85 * TILE, aw = (COLS - 85) * TILE, g = m.createLinearGradient(ax, 0, ax + aw, 0); g.addColorStop(0, '#3a4660'); g.addColorStop(.25, '#1a2238'); g.addColorStop(1, '#04050c'); m.fillStyle = g; m.fillRect(ax, 0, aw, ROWS * TILE); // the abyss: it only gets darker
      const pts = []; // an uneven, rocky outcrop: jagged edges, a rounded tip
      const edge = (t) => { // t: 0 (top of the cliff) .. 1 (tip) .. 2 (bottom of the cliff)
        const a = t <= 1 ? t : 2 - t, y0 = t <= 1 ? 4 + a * 4 : 12 - a * 4, x0 = 85 + a * a * .2 + a * 3.1 - Math.pow(Math.max(0, a - .82), 2) * 9; return [x0 * TILE + (hash(t * 97 | 0, 3) - .5) * 9, y0 * TILE + (hash(3, t * 97 | 0) - .5) * 7]; };
      for (let i = 0; i <= 40; i++) pts.push(edge(i / 20));
      m.fillStyle = '#3e4658'; m.beginPath(); m.moveTo(ax - 4, pts[0][1] + 6); for (const [x, y] of pts) m.lineTo(x + 2, y + 30 - Math.abs(y - 8 * TILE) * .06); m.lineTo(ax - 4, pts[pts.length - 1][1] + 26); m.closePath(); m.fill(); // the rock face dropping away underneath
      const rg = m.createLinearGradient(0, 4 * TILE, 0, 13 * TILE); rg.addColorStop(0, '#5a6478'); rg.addColorStop(1, '#2a3040'); m.fillStyle = rg; m.beginPath(); m.moveTo(ax - 4, pts[0][1]); for (const [x, y] of pts) m.lineTo(x, y + 14); m.lineTo(ax - 4, pts[pts.length - 1][1] + 14); m.closePath(); m.fill();
      m.strokeStyle = 'rgba(20,24,34,.55)'; m.lineWidth = 1.2; for (let i = 2; i < pts.length - 2; i += 3) { const [x, y] = pts[i]; m.beginPath(); m.moveTo(x, y + 4); m.lineTo(x - 2 + hash(i, 5) * 6, y + 16); m.lineTo(x + hash(i, 6) * 4, y + 26); m.stroke(); } // cracks in the rock
      m.fillStyle = '#eef4fb'; m.beginPath(); m.moveTo(ax - 8, pts[0][1]); for (const [x, y] of pts) m.lineTo(x, y); m.lineTo(ax - 8, pts[pts.length - 1][1]); m.closePath(); m.fill(); // snow on top
      m.fillStyle = 'rgba(160,185,220,.45)'; m.beginPath(); for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i]; i ? m.lineTo(x - 3, y - 2) : m.moveTo(x - 3, y - 2); } for (let i = pts.length - 1; i >= 0; i--) { const [x, y] = pts[i]; m.lineTo(x - 10, y - 4); } m.fill(); // a blue shade along the rim
      for (let i = 1; i < pts.length - 1; i += 2) { const [x, y] = pts[i]; if (y < 7 * TILE) continue; const len = 6 + hash(i, 9) * 12; m.fillStyle = 'rgba(200,230,255,.9)'; m.beginPath(); m.moveTo(x - 3, y + 12); m.lineTo(x, y + 12 + len); m.lineTo(x + 3, y + 12); m.fill(); } // icicles hanging from the edge
      for (const [x, y, r] of [[86.2, 6.6, 5], [85.6, 9.6, 6], [86.9, 8.9, 3.5]]) { m.fillStyle = '#7a8496'; m.beginPath(); m.ellipse(x * TILE, y * TILE, r, r * .7, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(x * TILE - .5, y * TILE - r * .35, r * .9, r * .4, 0, Math.PI, 0); m.fill(); } // pebbles on the point
      m.strokeStyle = '#5a4a3a'; m.lineWidth = 1.4; m.beginPath(); m.moveTo(85.4 * TILE, 5.6 * TILE); m.lineTo(85.8 * TILE, 4.9 * TILE); m.moveTo(85.6 * TILE, 5.2 * TILE); m.lineTo(86.1 * TILE, 5 * TILE); m.moveTo(85.6 * TILE, 5.2 * TILE); m.lineTo(85.3 * TILE, 4.8 * TILE); m.stroke(); } // a dead little shrub
    for (let x = 66; x < 85; x += .7) { const ix = x * TILE, len = 8 + hash(x * 10 | 0, 2) * 18; m.fillStyle = 'rgba(200,230,255,.95)'; m.beginPath(); m.moveTo(ix - 3, 3 * TILE); m.lineTo(ix, 3 * TILE + len); m.lineTo(ix + 3, 3 * TILE); m.fill(); m.fillStyle = 'rgba(255,255,255,.8)'; m.fillRect(ix - 1, 3 * TILE, 1, len * .6); } // icicles under the mountain wall
    for (const [x, y, h2] of [[68.2, 4.2, 40], [70, 11.6, 26], [81.4, 11.8, 34]]) { const px = x * TILE, py = y * TILE; m.fillStyle = 'rgba(0,0,0,.15)'; m.beginPath(); m.ellipse(px + 4, py + 6, 14, 4, 0, 0, Math.PI * 2); m.fill(); const g = m.createLinearGradient(px - 9, 0, px + 9, 0); g.addColorStop(0, '#9aa8bc'); g.addColorStop(.5, '#dce4ee'); g.addColorStop(1, '#8a98ac'); m.fillStyle = g; m.beginPath(); m.moveTo(px - 9, py + 4); m.lineTo(px - 9, py - h2 + 6); m.lineTo(px - 4, py - h2); m.lineTo(px + 2, py - h2 + 8); m.lineTo(px + 9, py - h2 + 3); m.lineTo(px + 9, py + 4); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.ellipse(px, py - h2 + 6, 10, 4, 0, Math.PI, 0); m.fill(); } // broken pillars of an old shrine
    for (const [x, y, sc] of [[67.4, 11.9, 1.2], [83.2, 3.9, 1], [76, 3.7, .8], [73, 12.2, .9]]) { const px = x * TILE, py = y * TILE; for (const [ox, hgt, w2, a] of [[0, 26, 6, 0], [-7, 16, 4, -.35], [7, 18, 4, .3], [3, 11, 3, .6]]) { m.save(); m.translate(px + ox * sc, py); m.rotate(a); const g = m.createLinearGradient(-w2, 0, w2, 0); g.addColorStop(0, 'rgba(120,190,255,.9)'); g.addColorStop(.5, 'rgba(220,245,255,.95)'); g.addColorStop(1, 'rgba(100,170,240,.9)'); m.fillStyle = g; m.beginPath(); m.moveTo(-w2 * sc, 0); m.lineTo(-w2 * .6 * sc, -hgt * sc); m.lineTo(0, -(hgt + 6) * sc); m.lineTo(w2 * .6 * sc, -hgt * sc); m.lineTo(w2 * sc, 0); m.fill(); m.restore(); } } // clusters of ice crystals
    { // the ledge's walls: jagged rock faces under heavy snow, with icicles; and the floor, swept by the wind
      const jag = (x, k) => (hash(x * 7 | 0, k) - .5) * 9 + Math.sin(x * .9 + k) * 4;
      // the mountain wall above her ledge (and the pass): a rock face with cracks, snow piled on top, icicles below
      m.fillStyle = '#4a5468'; m.beginPath(); m.moveTo(61.4 * TILE, 0); for (let x = 61.4 * TILE; x <= 85.2 * TILE; x += 8) { const X = x / TILE, base = X < 66 ? 6 : 3; m.lineTo(x, base * TILE + jag(X, 1) + 6); } m.lineTo(85.2 * TILE, 0); m.closePath(); m.fill();
      const wg = m.createLinearGradient(0, 0, 0, 3.4 * TILE); wg.addColorStop(0, '#7a8498'); wg.addColorStop(1, '#3a4256'); m.fillStyle = wg; m.beginPath(); m.moveTo(61.4 * TILE, 0); for (let x = 61.4 * TILE; x <= 85.2 * TILE; x += 8) { const X = x / TILE, base = X < 66 ? 6 : 3; m.lineTo(x, base * TILE + jag(X, 1) - 2); } m.lineTo(85.2 * TILE, 0); m.closePath(); m.fill();
      m.strokeStyle = 'rgba(20,24,36,.5)'; m.lineWidth = 1.3; for (let x = 62; x < 85; x += 1.3) { const X = x * TILE, base = x < 66 ? 6 : 3; m.beginPath(); m.moveTo(X, (base - .9) * TILE + hash(x * 9 | 0, 2) * 10); m.lineTo(X + 4, (base - .5) * TILE); m.lineTo(X + 1, base * TILE - 2); m.stroke(); } // strata and cracks
      m.fillStyle = '#f2f6fc'; m.beginPath(); m.moveTo(61.4 * TILE, 0); for (let x = 61.4 * TILE; x <= 85.2 * TILE; x += 8) { const X = x / TILE, base = X < 66 ? 4.8 : 1.9; m.lineTo(x, base * TILE + jag(X, 4) * .8 + 6); } m.lineTo(85.2 * TILE, 0); m.closePath(); m.fill(); // the snow on top hangs over the edge
      for (let x = 61.6; x < 85; x += .55) { const X = x * TILE, base = x < 66 ? 6 : 3, len = 5 + hash(x * 10 | 0, 7) * 16; m.fillStyle = 'rgba(205,232,255,.95)'; m.beginPath(); m.moveTo(X - 2.5, base * TILE + jag(x, 1) - 2); m.lineTo(X, base * TILE + jag(x, 1) + len); m.lineTo(X + 2.5, base * TILE + jag(x, 1) - 2); m.fill(); } // icicles
      // the lower wall: a snow bank with its rock showing at the bottom
      m.fillStyle = '#3e4658'; m.beginPath(); m.moveTo(61.4 * TILE, ROWS * TILE); for (let x = 61.4 * TILE; x <= 85.2 * TILE; x += 8) { const X = x / TILE, base = X < 66 ? 10.1 : 13; m.lineTo(x, base * TILE + jag(X, 6) + 10); } m.lineTo(85.2 * TILE, ROWS * TILE); m.closePath(); m.fill();
      const bg2 = m.createLinearGradient(0, 12.6 * TILE, 0, 14 * TILE); bg2.addColorStop(0, '#ffffff'); bg2.addColorStop(1, '#c8d6e8'); m.fillStyle = bg2; m.beginPath(); m.moveTo(61.4 * TILE, ROWS * TILE - 20); for (let x = 61.4 * TILE; x <= 85.2 * TILE; x += 8) { const X = x / TILE, base = X < 66 ? 10.1 : 13; m.lineTo(x, base * TILE + jag(X, 6)); } m.lineTo(85.2 * TILE, ROWS * TILE - 20); m.closePath(); m.fill();
      for (let x = 62; x < 85; x += 2.2) { const X = x * TILE, base = x < 66 ? 10.1 : 13; m.fillStyle = '#7a8496'; m.beginPath(); m.ellipse(X, base * TILE + 16 + hash(x * 3 | 0, 2) * 8, 6 + hash(x | 0, 9) * 5, 4, 0, 0, Math.PI * 2); m.fill(); } // stones poking out
      // the floor: wind streaks, soft blue shadow along the walls, little bare footprints going to the edge
      for (let k = 0; k < 60; k++) { const x = (66.5 + Math.random() * 18) * TILE, y = (3.6 + Math.random() * 9) * TILE; m.strokeStyle = 'rgba(255,255,255,.7)'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(x, y); m.quadraticCurveTo(x + 14, y - 4, x + 30, y + 1); m.stroke(); m.strokeStyle = 'rgba(150,175,215,.25)'; m.beginPath(); m.moveTo(x, y + 3); m.quadraticCurveTo(x + 14, y - 1, x + 30, y + 4); m.stroke(); }
      const sg = m.createLinearGradient(0, 3 * TILE, 0, 5 * TILE); sg.addColorStop(0, 'rgba(110,140,190,.35)'); sg.addColorStop(1, 'rgba(110,140,190,0)'); m.fillStyle = sg; m.fillRect(66 * TILE, 3 * TILE, 19 * TILE, 2 * TILE);
      for (let k = 0; k < 9; k++) { const x = (76 + k * 1.1) * TILE, y = (8.3 + Math.sin(k * 1.3) * .3 + (k % 2 ? .2 : -.2)) * TILE; m.fillStyle = 'rgba(120,150,195,.45)'; m.beginPath(); m.ellipse(x, y, 2.6, 1.6, .2, 0, Math.PI * 2); m.fill(); m.beginPath(); m.ellipse(x + 2.8, y - .8, .8, .6, 0, 0, Math.PI * 2); m.fill(); } // small bare footprints... toward the edge
      // an old stone lantern, and a frozen dead tree
      { const lx = 69.2 * TILE, ly = 9.4 * TILE; m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(lx + 4, ly + 6, 14, 4, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#7a8090'; m.fillRect(lx - 8, ly - 2, 16, 6); m.fillRect(lx - 3, ly - 18, 6, 16); m.fillRect(lx - 9, ly - 30, 18, 12); m.fillStyle = '#1a2030'; m.fillRect(lx - 4, ly - 27, 8, 6); m.fillStyle = '#6a7080'; m.beginPath(); m.moveTo(lx - 13, ly - 30); m.lineTo(lx, ly - 40); m.lineTo(lx + 13, ly - 30); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.moveTo(lx - 13, ly - 30); m.lineTo(lx, ly - 41); m.lineTo(lx + 13, ly - 30); m.lineTo(lx + 8, ly - 32); m.lineTo(lx - 8, ly - 32); m.fill(); }
      { const tx = 80.6 * TILE, ty = 11.8 * TILE; m.strokeStyle = '#3a2e26'; m.lineCap = 'round'; m.lineWidth = 5; m.beginPath(); m.moveTo(tx, ty); m.lineTo(tx + 2, ty - 34); m.stroke(); m.lineWidth = 2.5; for (const [a, b, c2, d2] of [[2, -24, -12, -40], [2, -28, 14, -44], [-6, -34, -14, -46], [8, -38, 12, -52], [1, -34, 4, -54]]) { m.beginPath(); m.moveTo(tx + a, ty + b); m.lineTo(tx + c2, ty + d2); m.stroke(); } m.fillStyle = '#f6faff'; for (const [a, b] of [[-12, -40], [14, -44], [-14, -46], [12, -52], [4, -54]]) { m.beginPath(); m.ellipse(tx + a, ty + b + 1, 4, 1.6, 0, 0, Math.PI * 2); m.fill(); } m.lineCap = 'butt'; }
    }
    const pines = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < 64; x++) if (MAP[y][x] === 'T' || ((y === 2 || y === 13) && hash(x * 7, y) > .62 && MAP[y][x] === '.')) pines.push([x, y]);
    for (let x = 1; x < 64; x += 2) { pines.push([x + .3, 1.4]); pines.push([x + 1.1, 14.4]); }
    pines.sort((a, b) => a[1] - b[1]);
    for (const [x, y] of pines) { const px = x * TILE + 16, py = y * TILE + 18, sc = .8 + hash(x * 5 | 0, y * 3 | 0) * .45; m.fillStyle = 'rgba(0,0,0,.15)'; m.beginPath(); m.ellipse(px + 4, py + 10 * sc, 14 * sc, 4 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#4a3220'; m.fillRect(px - 2, py, 4, 10 * sc);
      for (let k = 0; k < 4; k++) { const ty = py - k * 9 * sc, tw = (17 - k * 3.5) * sc; m.fillStyle = '#1e4a3a'; m.beginPath(); m.moveTo(px - tw, ty); m.lineTo(px, ty - 15 * sc); m.lineTo(px + tw, ty); m.closePath(); m.fill(); m.fillStyle = '#f6faff'; m.beginPath(); m.moveTo(px - tw * .8, ty - 2); m.lineTo(px, ty - 15 * sc); m.lineTo(px + tw * .5, ty - 4); m.quadraticCurveTo(px, ty - 6 * sc, px - tw * .8, ty - 2); m.fill(); } } // snowy pines
  }
  function drawDesertTiles(m) { // the desert at dawn: warm sand, ripples, an old buried road, ruins, obelisks; the temple's plaza and its golden sun
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const r = hash(x + 5, y + 11); m.fillStyle = `rgb(${226 + r * 14 | 0},${190 + r * 14 | 0},${128 + r * 12 | 0})`; m.fillRect(x * TILE, y * TILE, TILE, TILE); }
    for (let k = 0; k < COLS * 9; k++) { const px = Math.random() * COLS * TILE, py = Math.random() * ROWS * TILE, r = 10 + Math.random() * 30; m.fillStyle = Math.random() < .5 ? 'rgba(255,236,190,.35)' : 'rgba(180,130,70,.12)'; m.beginPath(); m.ellipse(px, py, r, r * .4, 0, 0, Math.PI * 2); m.fill(); } // drifts
    for (let y = 5 * TILE; y < 17 * TILE; y += 10) for (const [col, off] of [['rgba(255,244,210,.4)', 0], ['rgba(160,110,55,.16)', 2.5]]) { m.strokeStyle = col; m.lineWidth = 1.2; m.beginPath(); for (let x = 0; x <= 62 * TILE; x += 12) { const yy = y + off + Math.sin(x * .02 + y * .13) * 4 + Math.sin(x * .007 + y) * 6; x ? m.lineTo(x, yy) : m.moveTo(x, yy); } m.stroke(); } // ripples left by the wind
    for (let x = 3; x < 62; x++) for (let y = 9; y <= 12; y++) { if (hash(x, y * 7) < .35) continue; const px = x * TILE + 2, py = y * TILE + 2; m.fillStyle = 'rgba(205,172,118,.75)'; m.beginPath(); m.roundRect(px, py, TILE - 4, TILE - 4, 3); m.fill(); m.strokeStyle = 'rgba(140,100,55,.35)'; m.lineWidth = 1; m.stroke(); m.fillStyle = 'rgba(232,200,140,.85)'; m.beginPath(); m.ellipse(px + hash(x, y) * 28, py + hash(y, x) * 28, 10 + hash(x * 3, y) * 10, 5, 0, 0, Math.PI * 2); m.fill(); } // an old road, half under the sand
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const ch = MAP[y][x], px = x * TILE, py = y * TILE, r = hash(x, y);
      if (ch === '#') { m.fillStyle = `rgb(${172 + r * 22 | 0},${124 + r * 18 | 0},${74 + r * 14 | 0})`; m.fillRect(px, py, TILE, TILE); m.strokeStyle = 'rgba(90,55,25,.35)'; m.lineWidth = 1; for (let k = 1; k < 4; k++) { m.beginPath(); m.moveTo(px, py + k * 8 + r * 3); m.lineTo(px + TILE, py + k * 8 + r * 3 - 1); m.stroke(); }
        if (MAP[y + 1] && MAP[y + 1][x] !== '#' && MAP[y + 1][x] !== undefined) { m.fillStyle = 'rgba(90,50,20,.35)'; m.fillRect(px, py + TILE - 5, TILE, 5); } if (MAP[y - 1] && MAP[y - 1][x] !== '#') { m.fillStyle = 'rgba(255,230,180,.6)'; m.fillRect(px, py, TILE, 3); } }
      else if (ch === 'T') { m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(px + 18, py + 26, 16, 5, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#c89a5c'; m.fillRect(px + 3, py + 6, 26, 20); m.fillStyle = '#e0b878'; m.fillRect(px + 3, py + 4, 26, 5); m.fillStyle = 'rgba(90,55,25,.6)'; for (let k = 0; k < 3; k++) { m.fillRect(px + 7 + k * 7, py + 12, 3, 4); m.beginPath(); m.arc(px + 8.5 + k * 7, py + 20, 1.6, 0, Math.PI * 2); m.fill(); } m.fillStyle = 'rgba(232,200,140,.9)'; m.beginPath(); m.ellipse(px + 16, py + 26, 15, 4, 0, Math.PI, 0); m.fill(); } } // ruined blocks carved with glyphs
    const glyph = (x, y, k) => { m.save(); m.translate(x, y); m.strokeStyle = 'rgba(90,50,20,.7)'; m.fillStyle = 'rgba(90,50,20,.7)'; m.lineWidth = 1.2; const n = k % 5; m.beginPath(); if (n === 0) { m.ellipse(0, 0, 4, 2.4, 0, 0, Math.PI * 2); m.moveTo(1.2, 0); m.arc(0, 0, 1.2, 0, Math.PI * 2); m.moveTo(-1, 2.4); m.lineTo(-2, 5); } else if (n === 1) { m.moveTo(0, -5); m.lineTo(0, 5); m.moveTo(-3, -2); m.arc(0, -2, 3, Math.PI, 0); } else if (n === 2) { m.moveTo(-4, 4); m.lineTo(0, -4); m.lineTo(4, 4); m.closePath(); } else if (n === 3) { m.moveTo(-4, 0); m.quadraticCurveTo(0, -6, 4, 0); m.moveTo(-4, 3); m.lineTo(4, 3); } else { m.arc(0, 0, 3.4, 0, Math.PI * 2); m.moveTo(-5, 0); m.lineTo(5, 0); } m.stroke(); m.restore(); };
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'O') { const px = x * TILE + 16, py = y * TILE + 26; m.fillStyle = 'rgba(0,0,0,.2)'; m.beginPath(); m.ellipse(px + 10, py + 2, 18, 5, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#8a6a44'; m.fillRect(px - 11, py - 6, 22, 8); // an obelisk
      const g = m.createLinearGradient(px - 7, 0, px + 7, 0); g.addColorStop(0, '#d8b070'); g.addColorStop(.5, '#f0d090'); g.addColorStop(1, '#a8804c'); m.fillStyle = g; m.beginPath(); m.moveTo(px - 7, py - 6); m.lineTo(px - 5, py - 74); m.lineTo(px + 5, py - 74); m.lineTo(px + 7, py - 6); m.fill(); m.fillStyle = '#ffd34a'; m.beginPath(); m.moveTo(px - 5, py - 74); m.lineTo(px, py - 84); m.lineTo(px + 5, py - 74); m.fill(); for (let k = 0; k < 5; k++) glyph(px, py - 64 + k * 11, k + x); }
    // along the trail: bones, broken pots, dry bushes, a half-buried colossal head
    for (let k = 0; k < 46; k++) { const x = (3 + Math.random() * 58) * TILE, y = (6.4 + Math.random() * 9.2) * TILE, ty = Math.floor(y / TILE), tx = Math.floor(x / TILE); if (!MAP[ty] || MAP[ty][tx] !== '.' || (ty >= 9 && ty <= 12 && k % 3)) continue; const kind = k % 4, sc = .7 + Math.random() * .5;
      if (kind === 0) { m.fillStyle = '#f4ecd8'; m.beginPath(); m.ellipse(x, y, 7 * sc, 4.5 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#5a4030'; m.beginPath(); m.arc(x - 2 * sc, y - .5, 1.4 * sc, 0, Math.PI * 2); m.arc(x + 2 * sc, y - .5, 1.4 * sc, 0, Math.PI * 2); m.fill(); m.strokeStyle = '#f4ecd8'; m.lineWidth = 2 * sc; m.beginPath(); m.moveTo(x + 6 * sc, y + 2); m.lineTo(x + 16 * sc, y + 4); m.moveTo(x + 9 * sc, y + 5); m.lineTo(x + 15 * sc, y + 9); m.stroke(); } // bones
      else if (kind === 1) { m.fillStyle = 'rgba(0,0,0,.15)'; m.beginPath(); m.ellipse(x + 2, y + 6, 9 * sc, 3 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#b8653a'; m.beginPath(); m.ellipse(x, y, 7 * sc, 8 * sc, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#d88a5a'; m.fillRect(x - 3 * sc, y - 10 * sc, 6 * sc, 4 * sc); m.strokeStyle = '#3a2010'; m.lineWidth = 1; m.beginPath(); m.moveTo(x - 6 * sc, y - 1); m.lineTo(x + 6 * sc, y - 1); m.stroke(); m.fillStyle = '#9a4a2a'; m.beginPath(); m.moveTo(x + 9 * sc, y + 4); m.lineTo(x + 14 * sc, y + 2); m.lineTo(x + 13 * sc, y + 7); m.fill(); } // a clay pot, and a shard
      else if (kind === 2) { m.strokeStyle = '#8a6a3a'; m.lineWidth = 1.2; for (let j = 0; j < 7; j++) { const a = -Math.PI / 2 + (j - 3) * .35; m.beginPath(); m.moveTo(x, y); m.lineTo(x + Math.cos(a) * 9 * sc, y + Math.sin(a) * 9 * sc); m.stroke(); } } // a dry bush
      else { m.fillStyle = 'rgba(120,80,40,.3)'; for (let j = 0; j < 6; j++) { m.beginPath(); m.ellipse(x + j * 6, y + (j % 2) * 3, 1.4, 1, 0, 0, Math.PI * 2); m.fill(); } } } // little tracks
    { const hx = 33 * TILE, hy = 6.6 * TILE; m.fillStyle = 'rgba(0,0,0,.18)'; m.beginPath(); m.ellipse(hx + 6, hy + 14, 40, 9, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#c89a5c'; m.beginPath(); m.ellipse(hx, hy - 6, 26, 22, 0, Math.PI, 0); m.fill(); m.fillStyle = '#3a6aa8'; for (let k = -2; k <= 2; k++) { m.fillRect(hx + k * 9 - 3, hy - 28, 5, 22); } m.fillStyle = '#d8b070'; m.beginPath(); m.ellipse(hx, hy - 6, 14, 14, 0, Math.PI, 0); m.fill(); m.fillStyle = '#3a2010'; m.fillRect(hx - 8, hy - 11, 5, 2); m.fillRect(hx + 3, hy - 11, 5, 2); m.fillStyle = 'rgba(232,200,140,.95)'; m.beginPath(); m.ellipse(hx, hy + 2, 34, 9, 0, 0, Math.PI * 2); m.fill(); } // a pharaoh's stone head, sunk in the sand
    // the gate: two great pylons with the eye of the sun
    for (const [x0, y0, y1] of [[62, 5, 9], [62, 13, 17]]) { const px = x0 * TILE, py = y0 * TILE, w = 4 * TILE, hh = (y1 - y0) * TILE; const g = m.createLinearGradient(px, 0, px + w, 0); g.addColorStop(0, '#b88a54'); g.addColorStop(.5, '#e2bc80'); g.addColorStop(1, '#a07444'); m.fillStyle = g; m.fillRect(px, py, w, hh); m.fillStyle = '#3a6aa8'; m.fillRect(px, y0 === 5 ? py + hh - 10 : py + 4, w, 6); m.fillStyle = '#c03a2a'; m.fillRect(px, y0 === 5 ? py + hh - 4 : py + 10, w, 3); for (let k = 0; k < 6; k++) glyph(px + 12 + (k % 3) * 40, py + 14 + Math.floor(k / 3) * 24, k + y0); }
    { const ex = 64 * TILE, ey = 7.2 * TILE; m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(ex, ey, 9, 0, Math.PI * 2); m.fill(); m.strokeStyle = '#8a4a10'; m.lineWidth = 2; m.beginPath(); m.ellipse(ex, ey + 22, 10, 5, 0, 0, Math.PI * 2); m.stroke(); m.fillStyle = '#1a1a3a'; m.beginPath(); m.arc(ex, ey + 22, 2.6, 0, Math.PI * 2); m.fill(); m.beginPath(); m.moveTo(ex - 2, ey + 27); m.lineTo(ex - 4, ey + 33); m.stroke(); } // the sun and the eye
    // the plaza: great stone slabs, a band of glyphs, and a golden sun set into the floor
    for (let y = 6; y < 16; y += 2) for (let x = 66; x < 96; x += 2) { const r = hash(x, y * 5), px = x * TILE, py = y * TILE; m.fillStyle = `rgb(${214 + r * 18 | 0},${182 + r * 16 | 0},${128 + r * 12 | 0})`; m.fillRect(px + 1, py + 1, 2 * TILE - 2, 2 * TILE - 2); m.fillStyle = 'rgba(255,240,205,.35)'; m.fillRect(px + 1, py + 1, 2 * TILE - 2, 3); m.fillStyle = 'rgba(110,75,35,.22)'; m.fillRect(px + 1, py + 2 * TILE - 4, 2 * TILE - 2, 3); }
    for (let k = 0; k < 40; k++) { const px = (66 + Math.random() * 30) * TILE, py = (Math.random() < .5 ? 6.2 + Math.random() * 1.4 : 14.4 + Math.random() * 1.4) * TILE; m.fillStyle = 'rgba(232,200,140,.7)'; m.beginPath(); m.ellipse(px, py, 14 + Math.random() * 20, 5 + Math.random() * 4, 0, 0, Math.PI * 2); m.fill(); } // sand blown onto the stone
    for (let x = 67; x < 95; x++) for (const y of [6.5, 15.5]) glyph(x * TILE + 16, y * TILE, x * 3 + (y > 8 ? 1 : 0));
    { const cx = 81 * TILE, cy = 11 * TILE; m.save(); m.translate(cx, cy); m.scale(1, .62); m.strokeStyle = '#2a4a8a'; m.lineWidth = 7; m.beginPath(); m.arc(0, 0, 92, 0, Math.PI * 2); m.stroke(); m.strokeStyle = '#d4a020'; m.lineWidth = 4; m.beginPath(); m.arc(0, 0, 84, 0, Math.PI * 2); m.stroke(); m.beginPath(); m.arc(0, 0, 100, 0, Math.PI * 2); m.stroke();
      for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; m.fillStyle = k % 2 ? '#e0b030' : '#f4d060'; m.beginPath(); m.moveTo(Math.cos(a - .1) * 40, Math.sin(a - .1) * 40); m.lineTo(Math.cos(a) * 78, Math.sin(a) * 78); m.lineTo(Math.cos(a + .1) * 40, Math.sin(a + .1) * 40); m.fill(); }
      const g = m.createRadialGradient(-10, -10, 4, 0, 0, 40); g.addColorStop(0, '#fff3b0'); g.addColorStop(.6, '#f0b830'); g.addColorStop(1, '#b07010'); m.fillStyle = g; m.beginPath(); m.arc(0, 0, 38, 0, Math.PI * 2); m.fill(); m.restore(); }
    for (let x = 69; x < 94; x += 4) for (const y of [5, 16]) { const px = x * TILE + 16, py = y * TILE + (y === 5 ? 24 : 18); m.fillStyle = 'rgba(0,0,0,.2)'; m.beginPath(); m.ellipse(px + 6, py + 8, 20, 5, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#c8a064'; m.fillRect(px - 18, py - 4, 36, 10); m.fillStyle = '#e0b878'; m.beginPath(); m.ellipse(px - 4, py - 4, 15, 8, 0, 0, Math.PI * 2); m.fill(); m.beginPath(); m.arc(px + 12, py - 12, 8, 0, Math.PI * 2); m.fill(); m.strokeStyle = '#8a6a3a'; m.lineWidth = 2; m.beginPath(); m.arc(px + 12, py - 12, 5, 1, 5.6); m.stroke(); m.fillStyle = '#3a6aa8'; m.fillRect(px + 7, py - 20, 10, 3); } // ram-headed sphinxes guard the plaza
    { const px = 96 * TILE, w = 4 * TILE; const g = m.createLinearGradient(px, 0, px + w, 0); g.addColorStop(0, '#a07444'); g.addColorStop(1, '#6a4a28'); m.fillStyle = g; m.fillRect(px, 5 * TILE, w, 12 * TILE); // the temple's front: columns, a dark doorway, two seated giants
      for (const y of [6.2, 8.2, 13.2, 15.2]) { m.fillStyle = '#d8b070'; m.fillRect(px + 4, y * TILE - 8, 20, 22); m.fillStyle = '#3a8a6a'; m.beginPath(); m.ellipse(px + 14, y * TILE - 10, 13, 6, 0, 0, Math.PI * 2); m.fill(); }
      m.fillStyle = '#140c06'; m.beginPath(); m.roundRect(px + 2, 9.2 * TILE, 30, 3.6 * TILE, 6); m.fill(); m.fillStyle = '#d4a020'; m.fillRect(px, 9 * TILE, 34, 5); m.fillStyle = '#ffd34a'; m.beginPath(); m.arc(px + 17, 8.7 * TILE, 8, 0, Math.PI * 2); m.fill(); }
  }
  function drawRivalTiles(m) { // the rival's dungeon: polished stone, a red carpet, marble pillars, banners... and the hoard
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const px = x * TILE, py = y * TILE, r = hash(x, y), ch = MAP[y][x];
      if (ch === '#') { m.fillStyle = `rgb(${52 + r * 10 | 0},${44 + r * 8 | 0},${52 + r * 10 | 0})`; m.fillRect(px, py, TILE, TILE); m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; m.strokeRect(px + .5, py + .5, 15, 15); m.strokeRect(px + 16.5, py + .5, 15, 15); m.strokeRect(px + 8.5, py + 16.5, 15, 15); continue; }
      const chamber = x >= 60; const b = chamber ? 78 + r * 12 : 112 + r * 14; m.fillStyle = chamber ? `rgb(${b + 20 | 0},${b | 0},${b - 14 | 0})` : `rgb(${b | 0},${b - 6 | 0},${b - 12 | 0})`; m.fillRect(px, py, TILE, TILE);
      m.strokeStyle = 'rgba(0,0,0,.18)'; m.strokeRect(px + .5, py + .5, 31, 31); if ((x + y) % 2 === 0) { m.fillStyle = 'rgba(255,255,255,.04)'; m.fillRect(px + 2, py + 2, 28, 28); } }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === '#' && MAP[y + 1] && MAP[y + 1][x] !== '#') { m.fillStyle = '#2a2230'; m.fillRect(x * TILE, y * TILE + 26, TILE, 6); m.fillStyle = 'rgba(212,160,32,.6)'; m.fillRect(x * TILE, y * TILE + 26, TILE, 1.5); } // gilded trim at the foot of the walls
    m.fillStyle = '#8a1a24'; m.fillRect(TILE, 6.5 * TILE, 58 * TILE, 3 * TILE); m.fillStyle = '#d4a020'; m.fillRect(TILE, 6.5 * TILE, 58 * TILE, 3); m.fillRect(TILE, 9.5 * TILE - 3, 58 * TILE, 3);
    for (let x = 3; x < 58; x += 4) { m.fillStyle = 'rgba(212,160,32,.5)'; m.beginPath(); m.moveTo(x * TILE, 8 * TILE - 6); m.lineTo(x * TILE + 6, 8 * TILE); m.lineTo(x * TILE, 8 * TILE + 6); m.lineTo(x * TILE - 6, 8 * TILE); m.fill(); } // the red carpet
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (MAP[y][x] === 'C') { const cx = x * TILE + 16, cy = y * TILE + 16; m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(cx + 4, cy + 12, 16, 6, 0, 0, Math.PI * 2); m.fill(); const g = m.createLinearGradient(cx - 12, 0, cx + 12, 0); g.addColorStop(0, '#d8d2c8'); g.addColorStop(.5, '#f8f4ec'); g.addColorStop(1, '#a8a296'); m.fillStyle = g; m.fillRect(cx - 11, cy - 40, 22, 52); m.fillStyle = '#d4a020'; m.fillRect(cx - 13, cy - 42, 26, 5); m.fillRect(cx - 13, cy + 8, 26, 5); m.strokeStyle = 'rgba(0,0,0,.12)'; for (const o of [-5, 0, 5]) { m.beginPath(); m.moveTo(cx + o, cy - 36); m.lineTo(cx + o, cy + 7); m.stroke(); } } // marble pillars
    for (let x = 4; x < 58; x += 8) for (const y of [1, 13]) { const bx = x * TILE, by = y * TILE + 4; m.fillStyle = '#8a1a24'; m.fillRect(bx, by, 20, 40); m.beginPath(); m.moveTo(bx, by + 40); m.lineTo(bx + 10, by + 33); m.lineTo(bx + 20, by + 40); m.fillStyle = '#5a0e16'; m.fill(); m.fillStyle = '#d4a020'; m.fillRect(bx, by, 20, 3); m.beginPath(); m.moveTo(bx + 10, by + 10); m.lineTo(bx + 16, by + 20); m.lineTo(bx + 10, by + 28); m.lineTo(bx + 4, by + 20); m.fill(); } // dragon banners
    for (const [x, y, sc, r] of [[3, 3.6, .6, .2], [17, 12.4, .55, .7], [30, 3.6, .6, .4], [44, 12.4, .6, .9], [52, 3.6, .5, .1]]) goldPile(m, x * TILE, y * TILE, sc, r); // a few heaps along the hall
    { const cx = 71.5 * TILE, cy = 8 * TILE; m.strokeStyle = 'rgba(212,160,32,.35)'; m.lineWidth = 3; m.beginPath(); m.arc(cx, cy, 3 * TILE, 0, Math.PI * 2); m.stroke(); m.beginPath(); m.arc(cx, cy, 2.2 * TILE, 0, Math.PI * 2); m.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; m.beginPath(); m.moveTo(cx + Math.cos(a) * 2.2 * TILE, cy + Math.sin(a) * 2.2 * TILE); m.lineTo(cx + Math.cos(a) * 3 * TILE, cy + Math.sin(a) * 3 * TILE); m.stroke(); } } // an emblem on the chamber floor
    for (let k = 0; k < 220; k++) { const px = (60.5 + hash(k, 3) * 22.5) * TILE, py = (1.2 + hash(k, 4) * 13.6) * TILE; m.fillStyle = hash(k, 5) > .5 ? 'rgba(255,215,80,.8)' : 'rgba(200,150,30,.7)'; m.beginPath(); m.ellipse(px, py, 2.5, 1.5, 0, 0, Math.PI * 2); m.fill(); } // coins scattered everywhere in the hoard
    for (const [x, y, sc, r] of [[62, 2.2, 1.1, .7], [66, 1.8, .9, .2], [72, 1.6, 1, .8], [78, 1.9, 1, .3], [81.5, 3.5, 1.1, .6], [82, 8, .9, .1], [81.5, 13, 1.2, .9], [76, 14.2, 1, .4], [69, 14.3, .9, .6], [63, 14, 1.1, .2], [61.2, 11.5, .8, .5], [61, 4, .7, .8]]) goldPile(m, x * TILE, y * TILE, sc, r); // the hoard around the walls
    for (const [x, y] of [[64.5, 3.2], [79, 12.6], [79.5, 3.4]]) { const cx = x * TILE, cy = y * TILE; m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(cx - 14, cy + 8, 30, 4); m.fillStyle = '#6a3a1a'; m.fillRect(cx - 14, cy - 8, 28, 16); m.fillStyle = '#d4a020'; m.fillRect(cx - 14, cy - 8, 28, 2); m.fillRect(cx - 2, cy - 8, 4, 16); m.fillStyle = '#ffd84a'; m.beginPath(); m.ellipse(cx, cy - 10, 12, 5, 0, Math.PI, 0); m.fill(); m.fillStyle = '#5a2a10'; m.save(); m.translate(cx - 14, cy - 8); m.rotate(-1.1); m.fillRect(0, -16, 28, 16); m.restore(); } // open chests spilling gold
    for (let k = 0; k < 6; k++) { const bx = (63 + k * 3.4) * TILE, by = (k % 2 ? 13.2 : 2.6) * TILE; m.fillStyle = '#e8c040'; m.fillRect(bx, by, 14, 6); m.fillStyle = '#fff2a0'; m.fillRect(bx + 1, by + 1, 12, 1.5); } // gold bars
  }
  function drawTree(m, x, y, s, r) {
    m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(x + 6 * s, y + 10 * s, 22 * s, 8 * s, 0, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#4a3220'; m.beginPath(); m.moveTo(x - 4 * s, y - 6 * s); m.lineTo(x - 5 * s, y + 8 * s); m.lineTo(x - 8 * s, y + 11 * s); m.lineTo(x + 8 * s, y + 11 * s); m.lineTo(x + 5 * s, y + 8 * s); m.lineTo(x + 4 * s, y - 6 * s); m.fill();
    m.fillStyle = 'rgba(255,255,255,.08)'; m.fillRect(x - 3 * s, y - 4 * s, 2 * s, 12 * s);
    if (r < .3) { // a pine
      for (let k = 0; k < 4; k++) { const ty = y - 4 * s - k * 9 * s, tw = (20 - k * 4) * s; m.fillStyle = '#1d4a26'; m.beginPath(); m.moveTo(x - tw, ty); m.lineTo(x, ty - 16 * s); m.lineTo(x + tw, ty); m.closePath(); m.fill(); m.fillStyle = '#2a6234'; m.beginPath(); m.moveTo(x - tw * .9, ty - 1); m.lineTo(x, ty - 15 * s); m.lineTo(x - tw * .1, ty - 1); m.closePath(); m.fill(); }
      return;
    }
    const tone = r > .65 ? ['#24561f', '#2f6e28', '#3f8a33', '#6ab04a'] : ['#2a5a24', '#376f2c', '#4a8a36', '#80b85a'];
    const blobs = [[0, -24, 16], [-12, -16, 12], [12, -15, 12], [-7, -32, 11], [8, -31, 11], [0, -12, 12]];
    for (const [cx, cy, cr] of blobs) { m.fillStyle = tone[0]; m.beginPath(); m.arc(x + cx * s, y + cy * s, cr * s, 0, Math.PI * 2); m.fill(); }
    for (const [cx, cy, cr] of blobs) { m.fillStyle = tone[1]; m.beginPath(); m.arc(x + (cx - 2) * s, y + (cy - 2) * s, cr * .8 * s, 0, Math.PI * 2); m.fill(); }
    for (const [cx, cy, cr] of blobs) { m.fillStyle = tone[2]; m.beginPath(); m.arc(x + (cx - 4) * s, y + (cy - 4) * s, cr * .5 * s, 0, Math.PI * 2); m.fill(); }
    for (const [cx, cy, cr] of blobs.slice(0, 3)) { m.fillStyle = tone[3]; m.globalAlpha = .45; m.beginPath(); m.arc(x + (cx - 6) * s, y + (cy - 6) * s, cr * .22 * s, 0, Math.PI * 2); m.fill(); m.globalAlpha = 1; }
  }
  function drawPirateTiles(m) {
    // the sea everywhere
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 29, y + 5), b = 40 + Math.floor(r * 10);
      m.fillStyle = `rgb(${b - 20},${b + 40},${b + 90})`; m.fillRect(px, py, TILE, TILE);
      m.strokeStyle = 'rgba(200,235,255,.22)'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(px + 4, py + 10 + r * 10); m.quadraticCurveTo(px + 12, py + 6 + r * 10, px + 20, py + 10 + r * 10); m.stroke();
    }
    // the hull's outline: stern on the left, a pointed bow on the right
    const hull = (grow) => { m.beginPath(); m.moveTo(1 * TILE - grow, 6 * TILE);
      for (let x = 1; x <= 72.5; x += .25) m.lineTo(x * TILE, (6 - SHIP_HW(x)) * TILE - grow);
      m.lineTo(72.5 * TILE + grow * 1.6, 6 * TILE);
      for (let x = 72.5; x >= 1; x -= .25) m.lineTo(x * TILE, (6 + SHIP_HW(x)) * TILE + grow);
      m.closePath(); };
    m.save(); m.translate(8, 14); m.fillStyle = 'rgba(0,10,30,.35)'; hull(10); m.fill(); m.restore(); // its shadow on the water
    m.fillStyle = '#2e1a0a'; hull(12); m.fill(); // the hull's sides
    m.fillStyle = '#4a2a12'; hull(7); m.fill();
    m.strokeStyle = 'rgba(0,0,0,.35)'; m.lineWidth = 1; for (let k = 2; k < 12; k += 3) { hull(k); m.stroke(); } // strakes
    m.save(); hull(0); m.clip(); // the deck
    for (let y = 1; y < 11; y++) for (let x = 0; x < 74; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 29, y + 5), qd = x >= 57, b = (qd ? 120 : 132) + Math.floor(r * 14);
      m.fillStyle = `rgb(${b},${b - 40},${b - 82})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(40,20,10,.35)'; for (let k = 0; k < 4; k++) m.fillRect(px, py + k * 8 + 7, TILE, 1);
      m.fillStyle = 'rgba(40,20,10,.25)'; m.fillRect(px + ((x * 7 + y * 3) % 4) * 8, py + ((x + y) % 4) * 8, 1, 8);
      if (r > .8) { m.fillStyle = 'rgba(20,10,5,.5)'; m.fillRect(px + 6, py + 9, 1.5, 1.5); m.fillRect(px + 22, py + 25, 1.5, 1.5); }
    }
    m.fillStyle = '#3a200c'; m.fillRect(56.6 * TILE, 0, 6, 12 * TILE); m.fillStyle = '#6a4220'; for (let y = 1; y < 11; y += .5) m.fillRect(56.4 * TILE, y * TILE, 10, 3); // the step up to the quarterdeck
    m.restore();
    m.strokeStyle = '#6a4220'; m.lineWidth = 5; hull(1); m.stroke(); m.strokeStyle = '#8a5a30'; m.lineWidth = 2; hull(0); m.stroke(); // the railing
    m.fillStyle = '#3a200c'; for (let x = 1.5; x < 72; x += .7) for (const sg of [-1, 1]) { const hw = SHIP_HW(x); if (hw > .3) m.fillRect(x * TILE - 2, (6 + sg * hw) * TILE - 3, 4, 6); }
    m.fillStyle = '#5a3a1a'; m.beginPath(); m.moveTo(72.4 * TILE, 6 * TILE - 3); m.lineTo(75.5 * TILE, 5.6 * TILE); m.lineTo(72.4 * TILE, 6 * TILE + 3); m.fill(); // the bowsprit
    // masts with their ropes, crates and barrels
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, ch = MAP[y][x];
      if (ch === 'O') {
        m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px + 16, py + 26, 14, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#5a3a1e'; m.beginPath(); m.arc(px + 16, py + 16, 12, 0, Math.PI * 2); m.fill(); m.fillStyle = '#7a5230'; m.beginPath(); m.arc(px + 14, py + 14, 8, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#3a2410'; m.fillRect(px + 2, py + 14, 28, 4);
        m.strokeStyle = 'rgba(60,40,20,.55)'; m.lineWidth = 1.5; for (const [ox, sg] of [[-3, -1], [3, -1], [-3, 1], [3, 1]]) { m.beginPath(); m.moveTo(px + 16, py + 16); m.lineTo((x + ox) * TILE, (6 + sg * SHIP_HW(x + ox)) * TILE); m.stroke(); }
      } else if (ch === 'T') {
        m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px + 3, py + 26, 28, 5);
        if ((x + y) % 2) { m.fillStyle = '#8a5a2a'; m.fillRect(px + 3, py + 2, 26, 26); m.strokeStyle = '#5a3a1a'; m.lineWidth = 2; m.strokeRect(px + 4, py + 3, 24, 24); m.beginPath(); m.moveTo(px + 4, py + 3); m.lineTo(px + 28, py + 27); m.stroke(); }
        else { m.fillStyle = '#7a4a22'; m.beginPath(); m.ellipse(px + 16, py + 15, 12, 13, 0, 0, Math.PI * 2); m.fill(); m.fillStyle = '#4a4a52'; m.fillRect(px + 4, py + 8, 24, 2.5); m.fillRect(px + 4, py + 20, 24, 2.5); }
      }
    }
    // the sails' shadows over the deck
    m.fillStyle = 'rgba(0,0,0,.08)'; for (const mx of [14, 30, 46]) { m.beginPath(); m.moveTo((mx - 3) * TILE, 3 * TILE); m.lineTo((mx + 3.5) * TILE, 2.6 * TILE); m.lineTo((mx + 4.5) * TILE, 9.4 * TILE); m.lineTo((mx - 2) * TILE, 9 * TILE); m.closePath(); m.fill(); }
    const T = TILE;
    // the ship's wheel at the stern
    m.fillStyle = '#4a2a12'; m.fillRect(4.5 * T - 3, 6 * T - 2, 6, 18); m.strokeStyle = '#6a4220'; m.lineWidth = 3; m.beginPath(); m.arc(4.5 * T, 6 * T - 4, 11, 0, Math.PI * 2); m.stroke();
    m.lineWidth = 2; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; m.beginPath(); m.moveTo(4.5 * T, 6 * T - 4); m.lineTo(4.5 * T + Math.cos(a) * 15, 6 * T - 4 + Math.sin(a) * 15); m.stroke(); }
    m.fillStyle = '#c89020'; m.beginPath(); m.arc(4.5 * T, 6 * T - 4, 3, 0, Math.PI * 2); m.fill();
    // coils of rope
    for (const [x, y] of [[11.2, 8.6], [35.4, 3.2], [48.2, 8.7], [58.8, 3.4]]) { m.strokeStyle = '#a88a5a'; m.lineWidth = 2.5; for (let r = 3; r < 11; r += 2.6) { m.beginPath(); m.ellipse(x * T, y * T, r, r * .7, 0, 0, Math.PI * 2); m.stroke(); } }
    // piles of cannonballs next to the cannons
    for (const [x, y] of [[12.9, 3.3], [24.9, 8.5], [33.9, 3.3], [40.9, 8.5], [49.9, 3.3], [55.9, 8.5]]) for (const [ox, oy] of [[-5, 0], [0, 0], [5, 0], [-2.5, -4], [2.5, -4], [0, -8]]) { m.fillStyle = '#1e1e24'; m.beginPath(); m.arc(x * T + ox, y * T + oy, 3, 0, Math.PI * 2); m.fill(); m.fillStyle = '#4a4a56'; m.fillRect(x * T + ox - 1.5, y * T + oy - 1.5, 1.2, 1.2); }
    // hatches
    for (const x of [18, 38]) { m.fillStyle = '#3a200c'; m.fillRect(x * T, 5.4 * T, 1.4 * T, 1.2 * T); m.fillStyle = '#1a0e06'; for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) m.fillRect(x * T + 4 + k * 10, 5.4 * T + 4 + j * 12, 6, 8); }
    // a treasure chest, open, with gold spilling out
    m.fillStyle = '#6a3a1a'; m.fillRect(53.6 * T, 3.1 * T, 26, 16); m.fillStyle = '#c89020'; m.fillRect(53.6 * T, 3.1 * T + 6, 26, 2); m.fillStyle = '#4a2a12'; m.fillRect(53.6 * T, 3.1 * T - 10, 26, 10);
    m.fillStyle = '#ffd34a'; for (const [ox, oy] of [[4, 2], [10, 0], [16, 3], [21, 1], [30, 14], [34, 17], [-4, 15]]) { m.beginPath(); m.arc(53.6 * T + ox, 3.1 * T + oy, 2.6, 0, Math.PI * 2); m.fill(); }
    // an anchor, a bucket with a mop, and a skull lantern
    m.strokeStyle = '#4a4a52'; m.lineWidth = 3; m.beginPath(); m.moveTo(7 * T, 8 * T); m.lineTo(7 * T, 9 * T); m.moveTo(6.6 * T, 8.2 * T); m.lineTo(7.4 * T, 8.2 * T); m.stroke(); m.beginPath(); m.arc(7 * T, 8.6 * T, 12, .2, Math.PI - .2); m.stroke();
    m.fillStyle = '#6a4a2a'; m.fillRect(27.6 * T, 8.6 * T, 12, 12); m.fillStyle = '#5a7a9a'; m.fillRect(27.6 * T + 1, 8.6 * T + 1, 10, 3); m.strokeStyle = '#8a6a40'; m.lineWidth = 2; m.beginPath(); m.moveTo(27.6 * T + 6, 8.6 * T); m.lineTo(28.4 * T, 7.6 * T); m.stroke(); m.fillStyle = '#d8d0b8'; m.beginPath(); m.arc(28.4 * T, 7.6 * T, 5, 0, Math.PI * 2); m.fill();
    m.fillStyle = '#e8e0cc'; m.beginPath(); m.arc(44 * T, 3.1 * T, 5, 0, Math.PI * 2); m.fill(); m.fillStyle = '#1a1a1a'; m.fillRect(44 * T - 3, 3.1 * T - 1, 2, 2); m.fillRect(44 * T + 1, 3.1 * T - 1, 2, 2);
    m.fillStyle = '#1a1a1a'; m.fillRect(3 * TILE, 4.2 * TILE, 4, 2.6 * TILE); m.fillRect(3 * TILE + 4, 4.2 * TILE, 40, 26); // the black flag at the stern
    m.fillStyle = '#f2f2f2'; m.beginPath(); m.arc(3 * TILE + 24, 4.2 * TILE + 11, 6, 0, Math.PI * 2); m.fill(); m.fillRect(3 * TILE + 18, 4.2 * TILE + 16, 12, 3);
    m.fillStyle = '#1a1a1a'; m.fillRect(3 * TILE + 21, 4.2 * TILE + 9, 2, 2); m.fillRect(3 * TILE + 25, 4.2 * TILE + 9, 2, 2);
  }
  function drawEndlessTiles(m) {
    const cx = EC.x * TILE, cy = EC.y * TILE;
    m.fillStyle = '#0c0910'; m.fillRect(0, 0, COLS * TILE, ROWS * TILE);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 7, y + 3), ch = MAP[y][x];
      if (ch === '#') { // dark rock with violet cracks near the edge
        const near = Math.hypot(x + .5 - EC.x, (y + .5 - EC.y) * 1.05) < EC.r + 1.3;
        if (!near) continue;
        m.fillStyle = '#2a2232'; m.fillRect(px, py, TILE, TILE); m.fillStyle = '#3a3044'; m.fillRect(px + 2, py + 2, TILE - 8, TILE - 10);
        if (r > .7) { m.strokeStyle = 'rgba(170,90,255,.5)'; m.lineWidth = 1.5; m.beginPath(); m.moveTo(px + 6, py + 4); m.lineTo(px + 14, py + 16); m.lineTo(px + 10, py + 28); m.stroke(); }
        continue;
      }
      const b = 50 + Math.floor(r * 14); m.fillStyle = `rgb(${b},${b - 6},${b + 8})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(0,0,0,.22)'; m.fillRect(px, py + TILE - 2, TILE, 2); m.fillRect(px + TILE - 2, py, 2, TILE);
      if (ch === 'O') { // pillars
        m.fillStyle = 'rgba(0,0,0,.35)'; m.beginPath(); m.ellipse(px + 16, py + 28, 14, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#4a4058'; m.fillRect(px + 6, py - 14, 20, 42); m.fillStyle = '#5c5070'; m.fillRect(px + 8, py - 14, 5, 42); m.fillStyle = '#8a5aff'; m.fillRect(px + 6, py - 16, 20, 3); m.fillRect(px + 6, py + 26, 20, 3);
      }
    }
    // the great rune circle in the middle
    m.strokeStyle = 'rgba(160,90,255,.35)'; m.lineWidth = 3;
    for (const rr of [EC.r * TILE - 10, 4.2 * TILE, 3.4 * TILE]) { m.beginPath(); m.ellipse(cx, cy, rr, rr / 1.05, 0, 0, Math.PI * 2); m.stroke(); }
    m.lineWidth = 1.5; m.beginPath(); for (let k = 0; k <= 6; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 * 2 / 6; const x = cx + Math.cos(a) * 3.4 * TILE, y = cy + Math.sin(a) * 3.4 * TILE / 1.05; if (k) m.lineTo(x, y); else m.moveTo(x, y); } m.stroke();
    m.fillStyle = 'rgba(190,140,255,.4)'; m.font = '14px serif'; m.textAlign = 'center'; m.textBaseline = 'middle';
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; m.fillText('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ'[k], cx + Math.cos(a) * 3.85 * TILE, cy + Math.sin(a) * 3.85 * TILE / 1.05); }
  }
  function drawNinjaTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 13, y + 41), ch = MAP[y][x], yard = x >= 56;
      if (yard) { // raked sand
        const b = 196 + Math.floor(r * 10); m.fillStyle = `rgb(${b},${b - 12},${b - 44})`; m.fillRect(px, py, TILE, TILE);
        m.strokeStyle = 'rgba(120,100,60,.25)'; m.lineWidth = 1;
        for (let k = 4; k < TILE; k += 6) { m.beginPath(); m.moveTo(px, py + k); m.quadraticCurveTo(px + 16, py + k + Math.sin((x + y) * 1.3) * 3, px + TILE, py + k); m.stroke(); }
      } else { // packed earth, a lighter road down the middle
        const road = y >= 4 && y <= 7, b = (road ? 132 : 108) + Math.floor(r * 14);
        m.fillStyle = `rgb(${b},${b - 18},${b - 44})`; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = 'rgba(60,40,20,.18)'; if (r > .6) m.fillRect(px + r * 20, py + (1 - r) * 22, 4, 3);
        if (road && r > .75) { m.fillStyle = 'rgba(255,255,255,.12)'; m.beginPath(); m.ellipse(px + 16, py + 16, 7, 4, 0, 0, Math.PI * 2); m.fill(); } // flat stepping stones
      }
      if (ch === '#') { m.fillStyle = '#3a2a20'; m.fillRect(px, py, TILE, TILE); m.fillStyle = '#4e3a2a'; for (let k = 0; k < 4; k++) m.fillRect(px + k * 8 + 1, py, 6, TILE); m.fillStyle = '#2a1e16'; m.fillRect(px, py + 6, TILE, 3); m.fillRect(px, py + 22, TILE, 3); }
      else if (ch === 'T') { // bamboo
        m.fillStyle = yard ? '#5a6a3a' : '#3d4a2a'; m.fillRect(px, py, TILE, TILE);
        for (let k = 0; k < 3; k++) { const bx = px + 4 + k * 10 + hash(x, y + k) * 3;
          m.fillStyle = k % 2 ? '#7aa04a' : '#8ab85a'; m.fillRect(bx, py - 6, 4, TILE + 6);
          m.fillStyle = '#4a6a2a'; for (let ny = py - 4; ny < py + TILE; ny += 9) m.fillRect(bx - .5, ny, 5, 1.4);
          m.fillStyle = '#5a8a3a'; m.beginPath(); m.moveTo(bx + 4, py + 6 + k * 5); m.lineTo(bx + 12, py + 2 + k * 5); m.lineTo(bx + 5, py + 9 + k * 5); m.fill(); }
      } else if (ch === 'O' && x === 56) { // the red torii pillars
        m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 28, 10, 4, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#c8302a'; m.fillRect(px + 10, py - 14, 12, 42); m.fillStyle = '#e04a3a'; m.fillRect(px + 12, py - 14, 3, 42); m.fillStyle = '#1a1a1a'; m.fillRect(px + 8, py + 22, 16, 6);
      }
    }
    // the courtyard's wooden platform under the chair
    m.fillStyle = 'rgba(0,0,0,.25)'; m.fillRect(66.8 * TILE, 3.6 * TILE + 6, 3.4 * TILE, 4.2 * TILE);
    m.fillStyle = '#6a4a2a'; m.fillRect(66.6 * TILE, 3.6 * TILE, 3.4 * TILE, 4.2 * TILE);
    m.fillStyle = '#7e5a34'; for (let k = 0; k < 9; k++) m.fillRect(66.6 * TILE, 3.6 * TILE + k * 15 + 1, 3.4 * TILE, 12);
    m.fillStyle = '#4a321c'; m.fillRect(66.6 * TILE, 7.8 * TILE - 4, 3.4 * TILE, 4);
    // paper houses with dark tiled roofs
    houseRects.forEach(({ x0, y0, x1, y1 }, i) => {
      const px = x0 * TILE, py = y0 * TILE, w = (x1 - x0 + 1) * TILE, h = (y1 - y0 + 1) * TILE;
      m.fillStyle = '#efe6d0'; m.fillRect(px, py, w, h);
      m.fillStyle = '#4a321e'; m.fillRect(px, py + h - 20, w, 2.5); m.fillRect(px, py + h - 2, w, 2);
      for (let k = 0; k <= w; k += 12) m.fillRect(px + k, py + h - 20, 2, 20);
      m.fillStyle = 'rgba(74,50,30,.45)'; for (let k = 6; k < w; k += 12) m.fillRect(px + k, py + h - 20, 1, 20); m.fillRect(px, py + h - 11, w, 1);
      m.fillStyle = '#3a2618'; m.fillRect(px + w / 2 - 7, py + h - 18, 14, 18); m.fillStyle = '#d8c8a0'; m.fillRect(px + w / 2 - 5, py + h - 16, 4, 14); // sliding door
      m.fillStyle = '#ffd98a'; m.fillRect(px + 7, py + h - 15, 6, 6); m.fillRect(px + w - 13, py + h - 15, 6, 6);
      const rh = h - 18, roof = ['#3b3f4c', '#40343a', '#2f3a48'][i % 3];
      m.fillStyle = roof; m.beginPath(); m.moveTo(px - 8, py + rh); m.lineTo(px - 4, py - 2); m.lineTo(px + w + 4, py - 2); m.lineTo(px + w + 8, py + rh); m.lineTo(px + w + 3, py + rh - 4); m.lineTo(px - 3, py + rh - 4); m.closePath(); m.fill();
      m.fillStyle = 'rgba(255,255,255,.08)'; for (let k = 0; k < rh - 4; k += 4) m.fillRect(px - 4, py + k, w + 8, 1.5);
      m.fillStyle = '#1e2028'; m.fillRect(px - 4, py - 4, w + 8, 4); // ridge
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px, py + h, w, 5);
    });
  }
  function drawArenaTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 41, y + 9);
      if (MAP[y][x] === '#') { // stands full of spectators
        m.fillStyle = '#5a4a3a'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#6e5c48'; m.fillRect(px, py + 14, TILE, 4);
        const cols = ['#c0392b', '#2f7ab8', '#e8c060', '#3d9a5a', '#b0446a', '#f2c8a0'];
        for (let k = 0; k < 4; k++) { m.fillStyle = cols[Math.floor(hash(x * 4 + k, y) * 6)]; m.beginPath(); m.arc(px + 4 + k * 8, py + 8, 3, 0, Math.PI * 2); m.fill(); }
        continue;
      }
      const b = 196 + Math.floor(r * 18);
      m.fillStyle = `rgb(${b},${b - 26},${b - 80})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(120,80,30,.12)'; m.fillRect(px, py + 10 + r * 10, TILE, 1);
    }
    const cx = COLS / 2 * TILE, cy = ROWS / 2 * TILE;
    m.strokeStyle = 'rgba(120,70,30,.45)'; m.lineWidth = 4;
    m.beginPath(); m.ellipse(cx, cy, 9 * TILE, 4.6 * TILE, 0, 0, Math.PI * 2); m.stroke();
    m.lineWidth = 2; m.beginPath(); m.moveTo(cx, cy - 4.6 * TILE); m.lineTo(cx, cy + 4.6 * TILE); m.stroke();
    m.fillStyle = 'rgba(200,40,40,.35)'; m.fillRect(6 * TILE, cy - 4, 2 * TILE, 8);
    m.fillStyle = 'rgba(40,90,200,.35)'; m.fillRect(26 * TILE, cy - 4, 2 * TILE, 8);
  }
  function drawTempleTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 17, y + 3), ch = MAP[y][x];
      const path = y >= 4 && y <= 7;
      const b = (path ? 176 : 146) + Math.floor(r * 16);
      m.fillStyle = `rgb(${b},${b - 14},${b - 34})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(0,0,0,.14)'; m.fillRect(px, py + TILE - 1, TILE, 1); m.fillRect(px + TILE - 1, py, 1, TILE);
      if (!path && r > .86 && ch === '.') { m.fillStyle = '#5a8a3a'; m.fillRect(px + 6 + r * 10, py + 18, 2, 6); m.fillRect(px + 10 + r * 8, py + 20, 2, 5); }
      if (ch === '#') {
        m.fillStyle = '#8a2a22'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#3a3a40'; m.fillRect(px, py, TILE, 8);
        m.fillStyle = '#4e4e56'; for (let k = 0; k < TILE; k += 8) m.fillRect(px + k, py + 2, 6, 4);
      } else if (ch === 'O') { // red lacquered pillar
        m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 28, 13, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#b02a20'; m.fillRect(px + 8, py - 8, 16, 36);
        m.fillStyle = '#d04a3a'; m.fillRect(px + 10, py - 8, 4, 36);
        m.fillStyle = '#d4a020'; m.fillRect(px + 6, py - 10, 20, 4); m.fillRect(px + 6, py + 24, 20, 4);
      } else if (ch === 'T') { // cherry blossom tree
        m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 16, py + 28, 14, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#5a3424'; m.fillRect(px + 13, py + 8, 6, 20);
        m.fillStyle = '#f4a8c8'; m.beginPath(); m.arc(px + 16, py + 4, 16, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#ffd0e4'; m.beginPath(); m.arc(px + 10, py, 7, 0, Math.PI * 2); m.arc(px + 22, py + 6, 6, 0, Math.PI * 2); m.fill();
      }
    }
    // sparring circle at the end
    const cx = 58.5 * TILE, cy = 5.5 * TILE;
    m.fillStyle = '#c8b898'; m.beginPath(); m.arc(cx, cy, 3.4 * TILE, 0, Math.PI * 2); m.fill();
    m.strokeStyle = '#8a6a3a'; m.lineWidth = 4; m.beginPath(); m.arc(cx, cy, 3.4 * TILE, 0, Math.PI * 2); m.stroke();
    m.lineWidth = 2; m.beginPath(); m.arc(cx, cy, 1.4 * TILE, 0, Math.PI * 2); m.stroke();
    drawHouses(m, ['#a82a2a', '#2a5a4a', '#7a1e1e']);
  }
  function drawSchoolTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 5, y + 51), ch = MAP[y][x];
      if (x < 16) { // outside: a grassy path up to the castle
        const gg = 70 + Math.floor(r * 22);
        m.fillStyle = `rgb(${gg - 30},${gg + 20},${gg - 34})`; m.fillRect(px, py, TILE, TILE);
        if (y >= 4 && y <= 7) { m.fillStyle = `rgba(150,130,100,${.55 + r * .2})`; m.fillRect(px, py, TILE, TILE); }
        if (r > .7) { m.fillStyle = r > .9 ? '#e8d84a' : '#d870a0'; m.fillRect(px + r * 20, py + 8 + r * 10, 3, 3); }
        if (ch === '#') { m.fillStyle = '#2d4a24'; m.beginPath(); m.arc(px + 16, py + 16, 18, 0, Math.PI * 2); m.fill(); m.fillStyle = '#3a5e2e'; m.beginPath(); m.arc(px + 12, py + 12, 9, 0, Math.PI * 2); m.fill(); }
        if (ch === 'T') {
          m.fillStyle = 'rgba(0,0,0,.25)'; m.beginPath(); m.ellipse(px + 16, py + 28, 14, 5, 0, 0, Math.PI * 2); m.fill();
          m.fillStyle = '#5a3a20'; m.fillRect(px + 13, py + 10, 6, 18);
          m.fillStyle = '#2f6a2a'; m.beginPath(); m.arc(px + 16, py + 4, 16, 0, Math.PI * 2); m.fill();
          m.fillStyle = '#3f8a36'; m.beginPath(); m.arc(px + 11, py, 8, 0, Math.PI * 2); m.fill();
        }
        continue;
      }
      if (ch === 'C') { // the school's castle wall
        m.fillStyle = '#4a4262'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#5c5478'; for (let by = 0; by < 4; by++) { m.fillRect(px + (by % 2) * 8 + 1, py + by * 8 + 1, 14, 6); m.fillRect(px + (by % 2) * 8 + 17, py + by * 8 + 1, 14, 6); }
        if (y === 3 || y === 8) { m.fillStyle = '#d4a020'; m.fillRect(px - 4, y === 3 ? py + TILE - 6 : py, TILE + 8, 6); }
        if (y === 2 || y === 9) { m.fillStyle = '#6a2aa0'; m.fillRect(px - 10, py, 10, 26); m.fillStyle = '#ffd34a'; m.fillRect(px - 7, py + 8, 4, 4); }
        continue;
      }
      // checkered magic-stone floor with a few glowing runes
      const b = ((x + y) % 2 ? 62 : 70) + Math.floor(r * 8);
      m.fillStyle = `rgb(${b},${b - 8},${b + 18})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(0,0,0,.2)'; m.fillRect(px, py + TILE - 1, TILE, 1); m.fillRect(px + TILE - 1, py, 1, TILE);
      if (r > .92 && ch === '.') { m.strokeStyle = 'rgba(190,140,255,.45)'; m.lineWidth = 1.2; m.beginPath(); m.arc(px + 16, py + 16, 7, 0, Math.PI * 2); m.moveTo(px + 9, py + 16); m.lineTo(px + 23, py + 16); m.stroke(); }
      if (ch === '#') {
        m.fillStyle = '#2e2840'; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = '#3c3454'; for (let by = 0; by < 4; by++) { m.fillRect(px + (by % 2) * 8 + 1, py + by * 8 + 1, 14, 6); m.fillRect(px + (by % 2) * 8 + 17, py + by * 8 + 1, 14, 6); }
        if (y === 0 && x % 6 === 2) { m.fillStyle = '#6a2aa0'; m.fillRect(px + 8, py + 6, 16, 24); m.fillStyle = '#ffd34a'; m.fillRect(px + 14, py + 14, 4, 4); }
      } else if (ch === 'O') { // round stone pillar
        m.fillStyle = 'rgba(0,0,0,.3)'; m.beginPath(); m.ellipse(px + 16, py + 28, 14, 5, 0, 0, Math.PI * 2); m.fill();
        m.fillStyle = '#8a82a0'; m.fillRect(px + 6, py - 6, 20, 34);
        m.fillStyle = '#a49cba'; m.fillRect(px + 8, py - 6, 5, 34);
        m.fillStyle = '#6e6880'; m.fillRect(px + 3, py - 10, 26, 6); m.fillRect(px + 3, py + 24, 26, 5);
      }
    }
    // bookshelves full of colourful books
    houseRects.forEach(({ x0, y0, x1, y1 }) => {
      const px = x0 * TILE, py = y0 * TILE, w = (x1 - x0 + 1) * TILE, h = (y1 - y0 + 1) * TILE;
      m.fillStyle = '#5a3a20'; m.fillRect(px, py, w, h);
      m.fillStyle = '#3a2412'; m.fillRect(px + 2, py + 3, w - 4, h - 6);
      const cols = ['#a82a2a', '#2a5aa8', '#2a8a4a', '#c8a020', '#7a3aa0', '#d06a2a'];
      for (let row = 0; row < 3; row++) {
        let bx = px + 3;
        while (bx < px + w - 5) { const bw = 3 + Math.floor(hash(bx, row + y0) * 3); m.fillStyle = cols[Math.floor(hash(bx * 3, row) * 6)]; m.fillRect(bx, py + 4 + row * 8, bw, 7); bx += bw + 1; }
        m.fillStyle = '#6b4a2a'; m.fillRect(px, py + 11 + row * 8, w, 1);
      }
      m.fillStyle = 'rgba(0,0,0,.3)'; m.fillRect(px, py + h, w, 4);
    });
    cstPaint(m);
  }
  function drawIslandTiles(m) {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x * TILE, py = y * TILE, r = hash(x + 31, y + 17), ch = MAP[y][x];
      if (ch === 'L') { // deep lake water
        m.fillStyle = `rgb(${22 + r * 8},${74 + r * 12},${120 + r * 16})`; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = 'rgba(160,220,255,.16)'; m.fillRect(px + 6 + r * 8, py + 10, 12, 2); m.fillRect(px + 2, py + 24 - r * 6, 9, 2);
        continue;
      }
      if (ch === 'W') {
        m.fillStyle = `rgb(${34 + r * 10},${104 + r * 16},${160 + r * 20})`; m.fillRect(px, py, TILE, TILE);
        m.fillStyle = 'rgba(255,255,255,.18)'; m.fillRect(px + 4 + r * 10, py + 8 + r * 12, 10, 2); m.fillRect(px + 14 - r * 6, py + 22, 8, 2);
        continue;
      }
      const b = 196 + Math.floor(r * 22);
      m.fillStyle = `rgb(${b},${b - 22},${b - 70})`; m.fillRect(px, py, TILE, TILE);
      m.fillStyle = 'rgba(120,90,40,.18)'; m.fillRect(px + r * 20, py + 6 + r * 14, 3, 2); m.fillRect(px + 20 - r * 10, py + 20, 2, 2);
      // white foam where the sand meets the sea
      const wet = (dx, dy) => 'WL'.includes((MAP[y + dy] || '')[x + dx] || '#');
      m.fillStyle = 'rgba(255,255,255,.55)';
      if (wet(0, -1)) m.fillRect(px, py, TILE, 3); if (wet(0, 1)) m.fillRect(px, py + TILE - 3, TILE, 3);
      if (wet(-1, 0)) m.fillRect(px, py, 3, TILE); if (wet(1, 0)) m.fillRect(px + TILE - 3, py, 3, TILE);
      if (ch === 'K') { m.fillStyle = '#8a5a2a'; m.fillRect(px, py, TILE, TILE); m.fillStyle = '#6b4320'; for (let k = 0; k < TILE; k += 8) m.fillRect(px + k, py, 2, TILE); }
    }
    drawHouses(m, ['#b8913a', '#a8823a', '#c49a48'], true);
  }
  loadMap('dungeon');

