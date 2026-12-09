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
