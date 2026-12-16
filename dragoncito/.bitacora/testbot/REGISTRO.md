# Test de jugador (bot sin hacks) — hallazgos para corregir

Bot: teclas reales, sin modo test. Ayuda = salto de nivel tras 2 muertes seguidas. Infinito, Desafíos y mapas de prueba saltados.
Uso: ver testbot/camp.js (necesita lib.js con playwright; copia el HOOK de window.__G).

## Mazmorra (olas 1-40)
Sin ayuda. 2-3 muertes (olas ~13, 15, 20, 30, 39, 40). Nivel final 32-36. Oro sin gastar (tienda no probada).

## Viajes
Sin ayuda: city, temple, forest, school, fairy, ice, desert, prehistoria, tomorrow, jester, cenit, atlantis, rome.
Con ayuda (nivel antes→después):
- ninja: 4 muertes; 71→78, 78→86
- pirate: 7 muertes; 102→112, 112→123, 123→135
- rival: 360→396
- mount (Wukong): el bot genérico no lo pasó (603→663, 685→754). Con tácticas de jugador (huir en fase gigante y sostener la mano de Buda con fuego bajo ella) ganó 2/3 a nivel 800 y murió 3/3 a nivel 484 (recomendado) y 2/2 a nivel 600. Revisar el daño de la fase gigante (~600/s).
- quetzal: ganó en otras corridas; una vez 700 s con un escudero sin recibir daño (posible fallo del bot).

## Bugs / por corregir
1. MODERNA no se puede ganar: si el tiktoker muere durante la fase jets/helicóptero (A.ph 'fight'), tkDone dispara travel('dungeon') sin city.won ni beatMap. 5 de 5 corridas. (17l_modern_air.js ~179-186, mxTkKill)
2. OLIMPO: tras Hércules/Aquiles, Apolo no pierde vida y Ares queda 'down' con hp 1; el bot no resuelve el puzle de la estatua. Revisar si está claro para el jugador.
3. CÉNIT: los diálogos solo avanzan con Enter/E (listener en document); sin esas teclas, cine len 99999 no termina. Comprobar botón táctil.
4. Pirata/ninja muy duros para su nivel recomendado; cañones/brutos quitan mucha vida.
5. Mapa Muerte es "prueba" (nivel 1, xp 0), saltado.

## Viajes 2.0 (todos challenge+hidden)
- Valdoria: llegué al extremo este (x≈111), no apareció ninguna pelea.
- Torreón: bot atascado al inicio.
- Bosque: 14 muertes aun con ayudas.
- Faro, pirata, abismo, montaña, templo, volcán, tren: sin avanzar (el bot solo va al este; son recorridos distintos).
- Castillo de Valdoria no tiene botón en el panel.

## Pueblo
Entra bien (jugador nivel 1, 8 de vida). No llegué al gremio/misiones (botón de hablar dvTalk no aparece junto a Elena).

## No probado
Tierras Salvajes, Incursiones, Arena, Arena de jefes, tienda/compras, Infinito, Desafíos.
