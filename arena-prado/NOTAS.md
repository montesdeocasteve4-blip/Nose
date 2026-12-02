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
| Mapas al azar (6 terrenos) | `const BIOMES`, `function generateMap(`, `function buildWorld(` |
| Dibujo del mapa y bases | `function drawField(`, `function drawBase(`, `function buildOverview(` |
| Sprites | `function drawHuman(`, `drawBoxer(`, `drawSoldier(`, `drawAres(`, `drawTank(`, `drawJetShape(`, `drawHeliShape(`, `drawAir(` |
| Interfaz de teléfono (dock, hoja inferior, radar) | `function renderRoster(`, `function drawRadar(`, `function setSpeed(`, `function newMap(` |

## Reglas del juego que ya están decididas
- Vida y daño en **megatones de TNT**; humano de 1.80 m como escala.
- Cada arma declara a quién alcanza (`targets`: tierra o aire). Un avión posado cuenta como blanco de tierra, y uno que vuelve a la base sigue siendo blanco.
- Los jets nunca salen del mapa (prioridad de no salir); cada bando tiene su base, colocada al azar en cada mapa.
- Interfaz solo para teléfono. Sin cartel de victoria. Registro con mensajes repetidos agrupados (×N).
- Ares se calcula desde sus hazañas del mito, no entra como referencia de la tabla.

## Cómo trabajar gastando pocos tokens
1. Busca con `grep -n` y lee solo con `sed -n 'a,bp'` el trozo que vas a cambiar.
2. Cambios pequeños: usa `edits` en la llamada a Artifact (old_str/new_str) o un script de Python con `assert` en el scratchpad; no reescribas el archivo.
3. Prueba con **una** simulación corta en Playwright (sin capturas salvo cambio visual) y revisa solo la salida de texto.
4. Si hace falta una captura, una sola, reducida (`resize`), y no repitas la lectura.
5. Publica en el mismo enlace, haz commit y push a la rama, y responde en pocas líneas.
