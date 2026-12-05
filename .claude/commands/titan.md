---
description: Construye TIERRA TITÁN por fases y lo publica como artifact
---
Fase pedida: $ARGUMENTS (si está vacío, la siguiente pendiente según titan/NOTAS.md).

## Juego
Aventura 2D de exploración y captura, vista desde arriba, para teléfono en vertical. Un solo titan/index.html con canvas y JS puro, sin librerías ni archivos externos. Textos en español, pocos y con humor. Debe entenderse jugando, no leyendo.

Soy un explorador diminuto en una Tierra gigante.

## Control
- Pulgar en la mitad inferior izquierda: joystick.
- Botón derecho: rodar para esquivar.
- Dibujar un círculo alrededor de una bestia cansada: atraparla.

## Capturas
- Cada bestia avisa sus ataques de forma visible.
- Se cansa tras fallar ataques; ahí se dibuja el círculo.
- Montarla da un poder: cruzar agua, romper rocas, trepar, volar, resistir lava.
- Álbum de especies con variantes raras y brillantes.

## Mapa
- Grande, con cámara que me sigue y minimapa con niebla.
- Biomas: pradera de hierba enorme, selva, desierto, nieve, volcán, océano.
- Secretos, atajos y zonas visibles pero inalcanzables hasta tener cierta montura.
- Ruinas de objetos colosales que sirven de paisaje y acertijo.
- Un titán por bioma, tan grande que no cabe en pantalla; se captura por partes.

## Progresión
- Materiales para mejorar equipo y campamento.
- Después del mapa principal, islas generadas sin fin, cada vez más difíciles y con mutaciones.
- Siempre hay un objetivo cercano marcado en el mapa.

## Calidad visual
- Pixel art dibujado por código, nítido, con paleta fija.
- Personajes y bestias animados, sombras, partículas, temblor de cámara.
- Nada de emojis ni rectángulos como arte final.
- La diferencia de tamaño debe impresionar.
- Anota paleta y tamaños de sprites en titan/NOTAS.md y no los cambies.

## Fases
1. Moverse, rodar, pradera y una bestia atrapable, ya con buen arte.
2. Montura, 5 especies, álbum y guardado.
3. Mapa con 3 biomas y minimapa.
4. Biomas restantes y titanes.
5. Mejoras, sonido y campamento.
6. Islas infinitas y balance.

## Publicación
- Publica titan/index.html como artifact una sola vez al final de cada fase, siempre en la misma URL (anótala en titan/NOTAS.md).
- Si no se puede publicar, avisa y no reintentes.
- Las actualizaciones no deben borrar el guardado.

## Reglas
- Una fase por ejecución y para.
- Sin subagentes. Lee solo lo necesario y edita sin reescribir todo.
- Antes de publicar, prueba que no haya errores y, si es posible, revisa una captura de pantalla.
- Al terminar, actualiza titan/NOTAS.md, haz commit si hay repositorio y dime en 3 líneas qué probar.
