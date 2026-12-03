# 34 · Panel de Viajes 2.0 (mapa de atlas del portal)
Estado: 🟡 Publicado v531 (con cordillera, volcán y su punto de viaje); sin probar a mano
Código: src/33c_viajes2.js (mapa, puntos, fichas); src/00_head.html (estilos #shop.v2mode, .v2m-*); src/07_sfx.js (openShop: modo v2)
Hecho:
- Mapa de atlas generado en canvas: relieve, costas, mar profundo, Mar de las Brumas, Fosa del Leviatán.
- Puntos en orden del viaje: Capital, Torreón, Bosque, Puerto (islote del faro), Barco pirata, Abismo, Montaña, Templo.
- Capital como pueblo de casitas con iglesia y muralla; Torreón como castillito con torres.
- Montaña del Abominable y Templo dibujados como una sola cordillera "Montes del Este" (cueva en un pico, templo en la cima); siguen siendo dos puntos de viaje.
- Volcán dibujado al norte de la cordillera (cráter, lava, humo), con sendero punteado desde el templo; es el próximo mapa, aún sin punto de viaje.
- Tocar un punto abre una ficha con viñeta, nivel y descripción (sin el jefe) y botón Viajar.
- Panel con estilo épico (oscuro, dorado, Cinzel + Cormorant Garamond), sin scroll.
Falta / a revisar:
- Ver la cordillera y el volcán en captura o a mano (nunca se han visto renderizados).
- Probar a mano el panel en el celular: que la ficha no tape el punto elegido.
- Volcán con punto de viaje, ficha y viñeta (sin ver renderizado).
