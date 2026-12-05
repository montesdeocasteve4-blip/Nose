# TIERRA TITÁN
Aventura 2D vista desde arriba, móvil vertical. Archivo: `titan/index.html`. Comando: `.claude/commands/titan.md`.

## Artifact (actualizar siempre este)
- URL: https://claude.ai/artifact/AzTkuiZ55qynzwYrT7tYmi
- slug: 50e821e8-1ac2-4f20-bb7a-4ec17ff023d5

## Paleta fija (no cambiar)
- Contorno #1b1f2a · contorno hierba #1f4a2a
- Hierba #2f6b3a #3f8f4a #63b85a #9be07a · tierra #6b4a2e #8a6440
- Explorador: piel #f2c19a, sombrero #d9552b/#f58a4e, túnica #2f6fb3/#5fa3e0, mochila #8a5a2b/#b07a40, botas #4a3320
- Escarabajo normal: #4a2373 #7a3fb0 #a566e0 #d6a8ff, cuerno #f2e6c4 · brillante: #8a6a00 #d9a800 #ffd23a #fff1a0
- Aviso rojo #e5484d · aviso claro #ff9a8a · amarillo UI #ffd75e · blanco #f4f1e8 · cansada: #3a3a55 #66668a #8a8ab0 #b4b4d4
- Roca: #5b6070 #8b8f9a #b4b8c2 #d8dbe2

## Tamaños (no cambiar)
- Vista lógica: escala entera S=max(2,floor(ancho/150)), canvas de baja resolución escalado con pixelated.
- Explorador ≈10×17 px · bola de rodar 12×12 · Escarabajo 72×46 px (≈3× el explorador) · mundo 1280×1280
- Hierba 16–38 px de alto, flores 24–34, setas 6–11 de radio, rocas 7–17.

## Progreso
- [x] Fase 1: joystick flotante (mitad inferior izquierda), rodar (botón derecho, 0,32 s de invulnerabilidad), pradera, Escarabajo con ataques avisados (embestida con carril rojo, pisotón con onda), 3 fallos = cansada, círculo con el dedo la atrapa, respawn con 1/8 de brillante. Teclado: WASD/flechas + espacio.
- [ ] Fase 2: montura, 5 especies, álbum, guardado
- [ ] Fase 3: mapa con 3 biomas y minimapa
- [ ] Fase 4: biomas restantes y titanes
- [ ] Fase 5: mejoras, sonido, campamento
- [ ] Fase 6: islas infinitas y balance

## Notas técnicas
- Sin guardado todavía (fase 2). `window.__t` expone estado para pruebas.
- Círculo válido: ≥5,3 rad de giro alrededor de la bestia, radio medio 26–200 px (escalado por S/2), sin pasar por el centro.
