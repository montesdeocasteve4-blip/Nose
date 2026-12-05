# TIERRA TITÁN
Aventura 2D vista desde arriba, móvil vertical. Archivo único: `titan/index.html`. Comandos: `.claude/commands/titan.md` y `.claude/commands/titan-hora.md`.

## Artifact (actualizar siempre este)
- URL: https://claude.ai/artifact/AzTkuiZ55qynzwYrT7tYmi
- slug: 50e821e8-1ac2-4f20-bb7a-4ec17ff023d5

## Paleta fija (no cambiar; solo se añadieron colores nuevos por bioma)
- Contorno #1b1f2a · contorno hierba #1f4a2a · hierba #2f6b3a #3f8f4a #63b85a #9be07a · tierra #6b4a2e #8a6440
- Explorador: piel #f2c19a, sombrero #d9552b/#f58a4e, túnica #2f6fb3/#5fa3e0, mochila #8a5a2b/#b07a40, botas #4a3320
- Aviso rojo #e5484d · claro #ff9a8a · amarillo UI #ffd75e · blanco #f4f1e8 · cansada #3a3a55 #66668a #8a8ab0 #b4b4d4 · brillante #8a6a00 #d9a800 #ffd23a #fff1a0
- Terrenos (3 tonos): selva #1f5a35 #2a7a44 #3a9a55 · arena #d9b873 #e6c98a #f0d9a3 · agua #1e5fa0 #2670b5 #3180c8 · somero #3aa6c8 #4fbad8 #7fd6ec · nieve #dde8f2 #eef4fa #fff · hielo #9fd0e8 #b6e0f2 #cdeefa · ceniza #3a3036 #4a3e44 #5a4c52 · lava #b3261e #e0521e #ffb02e · risco #4a4f5c #6b7080 #8b8f9a

## Tamaños de sprites (no cambiar)
- Vista lógica con escala entera S=max(2,floor(ancho/150)). Explorador ≈10×17. Bestias de 56×40 a 72×48 (escala 1) y ×1,15 para el oso. Monturas a escala 0,4. Titanes a escala 2,2 a 2,4 (≈160×110). Mundo 2560×3840.

## Mundo (de abajo a arriba)
Pradera y>3100 · Selva 2300–3100 · Desierto 1560–2300 · Océano 700–1560 (islas) · Nieve (x<1280) y Volcán (x≥1280) y<700. Muros con portón en y=3100, 2300 y 1572. Camp. c0..c5.
- Portones: d1 = 4 especies + 4 reliquias de la pradera; d2 = Rey Cornamenta + 4 reliquias de selva; d3 = Escorpión Faraón + 4 reliquias del desierto.
- Poderes: veloz (Escarabajo), rocas (Cerdo), agua (Tortuga), volar (Búho: cruza agua, risco y lava), lava (Salamandra). Agua profunda, risco y lava bloquean sin poder.
- Secretos: 6 cofres en parches de agua/risco/lava que exigen una montura posterior.
- Puzle del desierto: pilares Sol (derecha) → Luna (izquierda) → Estrellas (arriba) abren el sello de las ruinas del Escorpión.
- Tormentas de arena en el desierto (28 s cada 100 s): viento y visión reducida.

## Bestias y ataques
- 22 especies (4 pradera, 4 selva, 4 desierto, 4 océano, 3 nieve, 3 volcán) + 4 titanes (3 partes cada uno). Variante brillante 1/10.
- Ataques: embestida (carril), pisotón (onda), escupitajo (círculo), cono (3 rayos), excavar (anillo que persigue), charco de lava. Todos avisan en rojo.
- Cansancio tras 3 (pradera/selva), 4 (desierto/océano) o 5 (nieve/volcán) ataques fallados; titanes 2 por parte.
- Volando se esquivan los ataques de suelo (embestida, pisotón, excavar, charcos).

## Progreso del plan titan-hora
- [x] Bloque 1: núcleo nuevo (chunks de terreno, 6 biomas, sprites parametrizados, monturas, misiones, reliquias, niebla y minimapa, menú con álbum/misiones/campamento/mapa, guardado `titan_v2`, islas infinitas con mutaciones).
- [x] Bloques 2-5: selva, desierto, océano, nieve y volcán con sus especies, titanes, puzles y secretos (todos en el mismo archivo; probados por script, sin errores).
- [ ] Pendiente: sonido (fase 5 original), pulir equilibrio con partidas reales, más variedad visual de agua/lava animada.

## Comodidad visual y lógica (ajustes posteriores)
- Sin destellos rápidos: la captura ya no parpadea (brillo suave), el aviso de ataque usa tinte rojo estable y los parpadeos van a ≤2,5 Hz. "Modo calmado" en Camp. quita el temblor de pantalla.
- El lazo muestra su progreso en un arco verde; el cansancio tiene barra de tiempo; el tutorial no repite escarabajos; no se puede cambiar de montura donde quedarías atrapado (agua, lava, risco).

## Estimación de duración
`node titan/estimar.js` → unos 63 min (muy aproximado: modelo de ciclo de ataque 3,6 s, 22 especies, 4 titanes, 24 reliquias, 6 cofres, puzle y mejoras).

## Notas técnicas
- Guardado `titan_v2` en localStorage (sobrevive a las actualizaciones): especies, materiales, mejoras, portones, rocas rotas, cofres, reliquias, corazones de titán, niebla, posición.
- `window.__t` expone estado y utilidades de prueba (tp, give, mkBeast…).
