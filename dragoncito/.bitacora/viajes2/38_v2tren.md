# 38 · Viajes 2.0: El Expreso Real · tren antiguo de noche con historia y peligros
Estado: 🟡 Jugable de principio a fin (té → apagón → puentes/sombra → caldera → Estación del Alba); sin publicar esta versión; sin probar a mano
Código: src/33am_v2tren.js (prefijo tn; id 'v2tren'); entrada, vía en el atlas y viñeta en src/33c_viajes2.js; prueba en tests/modes.js
Hecho:
- Tren viejo visto de lado (estilo Valdoria). Techos filas 7-9, pasillos filas 12-15 (más anchos). Se sube/baja por escaleras entre vagones, la del balcón y escotillas en el centro de cada vagón (cols 14, 40, 62, 94).
- Al entrar, el techo sigue visible y solo se abre el costado (casa de muñecas), sin transparencias.
- Sonidos: traqueteo, chu-chu cada ~9-16 s, silbato o campana cada ~22-38 s, truenos.
- Historia: pasajeros tomando té (miran al dragón); al pasar la col 37 parpadean las luces, apagón, solo quedan sus ojos y luego sus tazas humeando.
- Peligros alternos con letrero esmaltado y 3.2 s de aviso: ¡PUENTE! (golpea en el techo: baja) y ¡LA SOMBRA! (llena vagones y huecos: sube). 3 faroles = vidas; al perderlas vuelves a la última escalera pasada.
- Final en la cabina: la caldera se apaga; el dragón echa fuego mirando a la caldera (col 125) para mantener la presión (manómetro) y quema sombras que bajan del ténder (mirando a la izquierda). Barra de ruta hasta la Estación del Alba (~42 s): amanece, +150 oro, city.won, vuelve a la mazmorra.
- Música propia: suspenso (pad grave, reloj, caja de música, latido cuando hay peligro) y épica en el final (metales, timbales, cuerdas).
Falta / a revisar:
- Probar a mano en el celular: ritmo de peligros, dificultad del final, rendimiento.
