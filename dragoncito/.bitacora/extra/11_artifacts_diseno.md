# 11 · Artifacts de diseño (dragón y soldado)
Estado: 🟢 publicados y revisados con una captura cada uno; joystick táctil y WASD sin probar a mano
Código: src/33_drawing.js (drawDragon, drawHero, flameColor); no se tocó el juego
Hecho:
- Artifact "Dragoncito": solo el dragón (dibujo copiado de drawDragon), camina y lanza llamas. https://claude.ai/artifact/7Qey1yq2d41bZkSNM99dpx
- Artifact "Soldado Raso": solo el soldado de las oleadas 1/2 (caballero base de drawHero), camina y ataca con espada (windup .25 s, swing .12 s, recover .5 s). https://claude.ai/artifact/Qm9e8toz59WyKSVZUfHcZe
- Controles: flechas/WASD o joystick, espacio o botón de acción; fondo liso, nada más.
- Dos mini videos del dragón (caminando y fuego) generados con Playwright desde el juego.
Falta / a revisar:
- Si se quieren más personajes, repetir el mismo método (copiar su draw*, sin extras).
