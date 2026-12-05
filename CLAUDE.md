# GIRO IMPOSIBLE
Juego móvil vertical en `giro/index.html` (HTML/CSS/JS puro). Comando: `.claude/commands/giro.md`.

## Colores fijos (no cambiar)
- Fondo: #050a1a
- Cian neón: #00f0ff
- Magenta neón: #ff2bd6
- Ámbar: #ffd24a
- Violeta: #8a5cff
- Líneas tenues/cuadrícula: #1a2a55

## Artifact (siempre actualizar este mismo)
- URL: https://claude.ai/artifact/4EbzUf7z8R2n7keNSh7oPU
- slug: 1a31a621-6f36-4dc6-bd17-bed9a234505f

## Progreso
- [x] Fase 1: giro y lanzamiento, 3 anclas de prueba (círculos aceleran, soltar lanza en tangente con guía punteada, captura con la punta, fallo reinicia en 0,7 s).
- [ ] Fase 2: combo y mundo 1
- [ ] Fase 3: mundos 2-5
- [ ] Fase 4: jefe
- [ ] Fase 5: cartas, sonido, guardado

## Notas técnicas
- Estado en `S` (modos: held, fly, dead, win). Anclas en fracciones de pantalla (`FR`).
- Varilla en vuelo se alinea con la tangente; captura si la punta queda a <30 px de un ancla.
