# 11 · Configuración
Estado: 🟢 Rediseñada (pestañas estilo videojuego); revisada con capturas
Código: src/07_sfx.js (renderConfig, cfgTab), estilos en src/00_head.html (#shop.cfgmode, .cfg-*), volumen en src/06_music.js (music.mv, music.fx)
Hecho:
- Pestañas: Partida (tarjeta del dragón con nivel y barra de XP, experiencia, oleada guardada, ranuras de partida con "ACTIVA"), Sonido (interruptores + volumen de música y de efectos, se guardan en cfg.musV / cfg.sfxV), Teclas (teclas dibujadas), Extras (Tutorial, Modo Arena), Datos (zona de peligro en rojo), Trucos (solo perfil test).
- Botones grandes debajo del texto; el panel tiene alto fijo para que no salte al cambiar de pestaña.
Falta / ideas:
- El Modo Arena vive aquí solo porque no tiene otro sitio; cuando se ordene el juego, moverlo (o fusionarlo con la Boss Arena).
