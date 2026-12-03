# 37 · Viajes 2.0: El Volcán · tras el Templo Shaolin
Estado: 🟡 Rehecho en pixel art (estilo del artifact "Escenario Volcán"); jugable de punta a punta; publicado; sin probar a mano
Código: src/33al_v2volcan.js (prefijo vz; id 'v2volcan'); h.bodyHit en heatAt de src/10_city_chests.js; entrada + viñeta en src/33c_viajes2.js; prueba en tests/modes.js
Hecho:
- Camino corto (~6 s): braseros, puente de piedra sobre río de lava, explanada. Volcán gigante de frente (cono con surcos, cielo estrellado, cráter que humea) y hueco seco a su pie.
- Erupción: temblor, rocas rodando, fisuras, cráter hinchado; columna de lava enorme (cielo sobre el mapa, minCamY -12), costra volando, ceniza con rayos, ceniza cayendo. La mitad de las bombas caen cerca y cada 1.3 s una andanada de 3 apuntada a ti (con marca). Una bomba rompe el puente: bloques que se hunden mientras la lava lo cubre.
- Lava: 8 ríos (VZ_STREAMS) que salen del cráter como lámina, se ramifican y llenan el hueco. Ríos y lago son la misma lava (vzMagma/vzMagNz, sin borde entre ellos). Lago simulado como líquido (vzLake*): se esparce, rodea islotes, se enfría en costra, hace ondas. Brillo al máximo hasta la pelea; luego sigue la potencia.
- Ardán, Dios del Volcán: hombre de obsidiana con venas de lava, cuernos, melena de fuego; sale del lago y levita. Golpes en todo su cuerpo visible (vzBossHit). Sin empujón: pasas por debajo.
- Ataques con charcos (látigo, géiseres, gotas, ola). Potencia baja sola y con cada ataque (daño x2.5 a x0.5); bajo 20% hace estallar el volcán (+8% vida). Vida 0: sigue vivo y tus golpes le quitan potencia.
- Muerte: cae al suelo, se arrodilla, corazón roto, piedra, se desmorona en escombros; su última brasa vuela al cráter. +130 oro.
Falta / a revisar:
- Probar a mano: daño de bombas y ataques (subido), ritmo de potencia, tamaño de Ardán en pantalla, rendimiento del lago en celular.
- Decidir qué pasa tras ganar (ahora vuelve a la mazmorra) y el siguiente mapa.
