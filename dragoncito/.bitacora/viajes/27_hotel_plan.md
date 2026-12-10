# 27 · Hotel del Botones (mapa de EXPLORACIÓN)
Estado: 🟡 Primera parte hecha: entrada principal, vestíbulo y jardines; sin probar a mano
Código: src/17zzq_hotel.js (el Botones dibujado igual que en el Taller + el mapa 'hotel')
Intención del usuario: un mapa de EXPLORACIÓN, NO una línea recta hacia arriba u otro lado: libre, con lugares que recorrer. Primero la entrada principal; el Botones te recibe con amabilidad.
Hecho:
- Mapa 'hotel' (46x44 tiles), registrado como desafío por ahora (aparece en el portal Desafíos; aún no está en los TIERS de la ruta de Viajes). Empiezas en el patio frontal, de noche.
- Patio frontal con fuente, setos, parterres, bancas, árboles y reja con portón; el edificio con marquesina roja "HOTEL · BIENVENIDOS" y la puerta principal abierta.
- Vestíbulo: alfombra roja hasta la recepción, mostrador con tablero de llaves, dos escaleras (cerradas con cuerda), ascensor "fuera de servicio", columnas, salón del piano (piano, sofá, rincón verde) y bar (barra, mesas), plantas, carrito de equipaje, cuadros, chimenea y puertas cerradas (salón de baile, comedor, alas de habitaciones, entrada de servicio).
- Jardines laterales que suben a un jardín trasero (estanque, setos tipo laberinto, dos glorietas): se puede dar la vuelta completa al hotel (un circuito, no una línea).
- El texto de abajo (Hud) dice dónde estás ("Salón del piano", "Jardín lateral"...) y que una puerta está cerrada por ahora.
- El Botones: sale a recibirte, hace una reverencia y te saluda. Te acompaña a tu lado mientras estés cerca y de vez en cuando te invita a explorar. Si intentas atacarlo (fuego cerca de él, garra o mordida) desaparece en humo, reaparece dentro de tu rango de visión, se disculpa ("¿le causé algún inconveniente?") y te invita a explorar. Nunca recibe daño.
Habilidades del Botones (solo en el Taller): 🔔 Campanilla, 🔑 Llave maestra, 🏮 Apagón (Q/W/E).
Falta / a revisar:
- Probar a mano; ajustar tamaño y brillo.
- Música del mapa (candidata: tema 13 "Pasillo del tercer piso", solo piano; ver 26) con el sistema de temas del juego.
- Las puertas cerradas: abrirlas con llaves, y construir las zonas de dentro (pisos, salón de baile, comedor, habitaciones, ascensor).
- Colocar el mapa en la ruta de Viajes (TIERS) cuando el usuario lo decida; enemigos y jefe por decidir (el Botones como guía o jefe final sigue sin decidir).

## Rehecho al estilo Valdoria 2.0 (v2)
- Visual: suelo suave sin juntas, adoquines elipse, fachada con frontón, columnas, cartel HOTEL, reloj, mansarda con buhardillas, ventanas con luz, vestíbulo con mármol, alfombra roja, lámparas que se mecen, capa superior (HT_OV) que tapa al dragón (columnas, copas, dintel), niebla baja en jardines, silueta ocasional en una ventana.
- El Botones aparece en varias zonas (entrada, vestíbulo, recepción, piano, bar, jardines) con humo y frase temática; también al acercarse a puertas cerradas y al azar cada ~45-80 s.
- Globo nuevo: panel vino con marco dorado, placa "BOTONES", texto que se escribe letra a letra.
- Música: tema 13 del Taller (solo piano) portado al juego (theme en el mapa).
- Sigue pendiente: interiores, ubicar en Viajes. Sin publicar.

## v3: suspenso
- El Botones ya no camina: se queda quieto y aparece con humo al alejarte (>270 px), al cambiar de zona, en 10 lugares clave (fuente, estanque, cenadores, estatuas, mostrador, escaleras, sofá) y en puertas cerradas.
- Música del piano más fuerte (vol 1.3 y notas x1.6).
- Suspenso: viñeta oscura que respira con latido, apagones breves de luz, figura alta que cruza el vestíbulo, ojos rojos en los setos, silueta en ventana, niebla baja.
- Mapa: huellas mojadas de la reja a la puerta, charcos, hojas secas, telarañas, manchas, papeles y farolas de hierro.

## v4
- Volumen de música vuelto a .9 (en v3 estaba muy alto). Huellas quitadas.
- Entrada de hotel real: toldo rayado con "Bienvenidos", postes y faroles de latón, alfombra con escalones y cordones, carrito de maletas, topiarios, placas. Al entrar, la fachada/toldo se desvanece y el vestíbulo termina en un muro oscuro.
- Lluvia (rayas y ondas) afuera, menos bajo el toldo; se quita al entrar.

## v5
- Globo del Botones: más pequeño y sobrio (tarjeta vino con línea dorada fina, 11px, sin placa).
- A veces da unos pasos lentos hacia el dragón (24 px/s, cada 12-22 s) y se detiene; el resto se queda quieto.
- Pasada de pintura final (htFinish): setos y copas con hojas, briznas de hierba, grano, luz de farolas, borde oscuro frío.

## v6
- Lag: luces, niebla y viñeta ahora son sprites cacheados (antes gradientes cada frame); las capas grandes se dibujan solo en la parte visible; 12 antorchas en vez de 19.
- Lluvia natural: 3 capas (lejos/medio/cerca) con velocidad y largo propios, viento con ráfagas, intensidad que sube y baja, ondas en el suelo.
- Bar detallado: barra isla con veta pulida, frente con paneles y barandilla de latón, botellas, copas, grifos, caja, taburetes de cuero, lámparas colgantes y estante de copas. Mesas con mantel y copas; sillas con respaldo.

## v7: salón del piano
- Piano de cola nuevo (tapa abierta, cuerdas doradas, teclado de 14 blancas + negras, pedales, candelabro, copa), banco acolchado, arpa, lámpara de pie, alfombra ovalada con borde dorado, partituras en el suelo.
- Tocable: garra o mordida junto al teclado toca una tecla al azar de Sol menor (nunca la misma dos veces seguidas), con descanso de 1.6 s (no se puede spamear). La tecla baja, brilla y sube una nota. A veces el piano responde solo; el Botones comenta la 1ª y la 7ª nota.

## v8: entrada grande, puerta que se cierra, fuente
- Entrada de gran hotel (ya no parece tienda): terraza de piedra con balaustradas y cuatro escalones con alfombra y varillas de latón, urnas con topiario, marquesina de vidrio oscuro y latón sobre dos columnas estriadas con "Grand Hôtel".
- Al cruzar la puerta y entrar al vestíbulo, la puerta principal se cierra de golpe (temblor, apagón, el Botones lo comenta) y queda sólida y cerrada con cadenas y candado rojo. No hay salida dentro del mundo; solo el botón Salir del juego.
- Fuente elegante de dos niveles: base festoneada con rayos de piedra, agua con luces submarinas, pedestal acanalado, segunda taza y dama de mármol con urna; agua animada (chorro, cortina, ondas, destellos).

## v9
- Puerta principal cerrada: puertas de madera normales con paneles y tiradores de latón (sin cadenas ni candado).
- Ala trasera: detrás del vestíbulo hay un edificio con tejado de pizarra y un ático del ascensor (ya no hay patio detrás). El estanque se partió en dos (oeste y este).
- Mostrador de recepción realista (nogal, mármol, paneles con pilastras, campanilla, libro, teléfono, lámpara verde, flores) con armario de llaves y reloj detrás.
- Escaleras de mármol con alfombra roja y varillas de latón, balaustrada tallada y lámpara en el poste; sofá y sillones esmeralda con botones, ribetes dorados y patas talladas.
