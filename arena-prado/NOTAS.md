# Arena del Prado: notas para retomar con pocos tokens

**Qué es:** simulador de combates para teléfono, un solo archivo `arena-prado/index.html` (~2,600 líneas, sin dependencias). Artifact publicado: https://claude.ai/artifact/HjkQ973p9bzvL5yQTqHUez (se actualiza en la misma URL). Rama de trabajo: `ccr-5cece583-tmrbgc`.

**Antes de tocar nada:** lee `.claude/skills/arena-realismo/SKILL.md` (criterio de realismo y tabla de stats; máximo 3 filas de la tabla).

## Dónde está cada cosa (busca con `grep -n`, no leas el archivo entero)
| Qué | Buscar |
|---|---|
| Personajes y armas (vida, daño, velocidad) | `const SPECIES` (human, peak, soldier, ares, tank, apache, f22) |
| Bucle de simulación y IA de infantería | `function update(` |
| Daño, explosiones, retroceso | `function applyHit(`, `function explode(` |
| Tanque | `function thinkTank(` |
| Aviones (F-22): vuelo, misiles, esquiva, señuelos | `function updateAir(`, `function thinkJet(`, `function stepMissile(` |
| Helicóptero (Apache) | `function thinkHeli(`, `function heliRearm(` |
| Cargas y rearme | `function pickLoadout(`, `function rearmStep(`, `const BASES` |
| Mapa fijo "Valle de la Frontera" (bosque, granjas, río y ciudad, nieve, desierto) | `function buildWorld(`, `function placeBases(` |
| Vida de edificios, vehículos y árboles; daños colaterales | `const DMG`, `function collateral(`, `function repairWorld(` |
| Colisión con edificios, cubierta y recarga a cubierto | `function pushOut(`, `function findCover(`, `function startReload(`, `function losClear(` |
| Navegación (A* local, esquiva de aeronaves) | `function planPath(`, `function navPoint(`, `function steer(`, `function steerArc(`, `function clearanceAhead(` |
| Visión y línea de visión (cada unidad ve por separado; disparo aparte por arma) | `function canSee(`, `function losClear(`, `sight`/`sightAir` en `SPECIES` |
| Dibujo del mapa y bases | `function drawField(`, `function drawBase(`, `function drawDecor(`, `function buildOverview(` |
| Sprites | `function drawHuman(`, `drawBoxer(`, `drawSoldier(`, `drawAres(`, `drawTank(`, `drawJetShape(`, `drawHeliShape(`, `drawAir(` |
| Interfaz de teléfono (dock, hoja inferior, radar) | `function renderRoster(`, `function drawRadar(`, `function setSpeed(`, `function newMap(` |

## Reglas del juego que ya están decididas
- Vida y daño en **megatones de TNT**; humano de 1.80 m como escala.
- Cada arma declara a quién alcanza (`targets`: tierra o aire). Un avión posado cuenta como blanco de tierra, y uno que vuelve a la base sigue siendo blanco.
- Los jets nunca salen del mapa (prioridad de no salir). Un solo mapa fijo: Base Azul en la llanura del suroeste, Base Roja en el desierto del sureste.
- Cada unidad solo ataca lo que ve: `sight` (tierra, campo abierto) y `sightAir` (aviones). Edificios, bosque y montañas tapan según su altura; si no ve a nadie, avanza hacia el enemigo sin disparar.
- Los edificios en pie son sólidos para quien camina o rueda (los escombros no) y cubren: cubrirse es romper la línea de visión. Un soldado sin munición corre al edificio que lo tape del enemigo, recarga detrás y sale. Las balas en vuelo se clavan en el muro si el blanco se oculta.
- Navegación: quien camina o rueda va recto si el camino está libre; si no, A* en rejilla de 2 m (ventana ≤150 m, alisado, replanifica cada 2 s o si se atasca). El Apache sube sobre edificios (hasta 90 m) y rodea turbinas/montañas; el F-22 vira antes de los picos simulando su radio de giro real y sin salir del mapa.
- Lanzacohetes (`rpg`): RPG-7, 3 cohetes en total, guarda los cohetes para vehículos (infantería solo a menos de 100 m).
- El campo empieza intacto. Casi todo se destruye por explosiones (rocas y montañas no); reiniciar, vaciar o "Reconstruir" lo deja como nuevo.
- Interfaz solo para teléfono. Sin cartel de victoria. Registro con mensajes repetidos agrupados (×N).
- Ares se calcula desde sus hazañas del mito, no entra como referencia de la tabla.

## Cómo trabajar gastando pocos tokens
1. Busca con `grep -n` y lee solo con `sed -n 'a,bp'` el trozo que vas a cambiar.
2. Cambios pequeños: usa `edits` en la llamada a Artifact (old_str/new_str) o un script de Python con `assert` en el scratchpad; no reescribas el archivo.
3. Prueba con **una** simulación corta en Playwright (sin capturas salvo cambio visual) y revisa solo la salida de texto.
4. Si hace falta una captura, una sola, reducida (`resize`), y no repitas la lectura.
5. Publica en el mismo enlace, haz commit y push a la rama, y responde en pocas líneas.
