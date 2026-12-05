# Dragoncito de Mazmorra · reglas del proyecto
**Este chat es única y exclusivamente de Dragoncito** (skill `dragoncito-exclusivo`): nada de Tu vs Mi ni otros proyectos.
(Todo el juego vive en la carpeta `dragoncito/`: `src/`, `tools/`, `tests/`, `.bitacora/`.)

## REGLA OBLIGATORIA: menú de modos (por submenús)
`dragoncito/.bitacora/` tiene 5 subcarpetas. El menú principal es fijo y NO se lee nada para mostrarlo:
1. Mazmorra: mercader, taller, oleadas (incursiones), Arena y sus boss/eventos (`.bitacora/mazmorra/`)
2. Viajes: todos los mapas de viajes (`.bitacora/viajes/`)
3. Viajes 2.0: mapas y panel de Viajes 2.0 (`.bitacora/viajes2/`)
4. Pueblo: compañeros, misiones y mazmorras (`.bitacora/pueblo/`)
5. Extra: lo que ya casi no se edita o está menos trabajado (`.bitacora/extra/`)
Cada vez que el usuario inicie una sesión, o escriba `menu`:
1. Muestra esa lista numerada (nunca tablas con `|`) y pregunta cuál submenú quiere. No leas nada antes. Espera la respuesta.
2. Al elegir, lee ÚNICAMENTE la carpeta de ese submenú (solo la línea `Estado:` de cada archivo, p. ej. `grep -m1 Estado: carpeta/*.md`). Muestra los modos numerados con su estado y una frase de lo que falta, y pregunta cuál avanzar. Espera la respuesta.
3. Al elegir el modo: trabaja solo en él; lee su archivo y únicamente el código que necesites de `src/`. Nunca leas otros submenús.
Si el usuario cambia a otro modo o submenú (o escribe `menu`) después de trabajar en uno, usa primero la skill `guardar` para el modo anterior y luego continúa.
Cuando el usuario escriba `/guardar`, usa la skill `guardar`.
Cuando el usuario escriba `/test` (o `Test`), usa la skill `test`.

## Cómo trabajar (breve)
- Responde en español, corto, sin repetir frases.
- Edita `dragoncito/src/` (nunca `index.html` a mano). Compila y revisa: `node tools/build.js && node tools/check.js`; pruebas de humo: `node tests/run.js` (desde `dragoncito/`).
- Todo `src/*.js` comparte un solo ámbito: ningún nombre repetido, y no uses `let`/`const` antes de declararlos. Cada mapa nuevo con su propio prefijo.
- Nunca termines un comentario `//` en una línea que tenga código después.
- Después de cada cambio: commit y **push siempre** a la rama de la sesión (si no, se pierde al cambiar de contenedor). Termina el mensaje con las líneas de coautoría que indique el sistema.
- NO publiques el juego a menos que el usuario lo pida explícitamente.
- "Publica" = usa la skill `publica`: actualiza el artifact existente del juego (https://claude.ai/artifact/GZgEj3df9ACudptWqLoLTX) con `dragoncito/index.html` y `force: true`, sobrescribiendo SIEMPRE la versión anterior (autorizado por el usuario de forma permanente); nunca crear otro artifact.
- Ahorra tokens: pocas capturas, lectura precisa de código, sin resúmenes largos.
- Lee solo las partes del código que necesitas (búsqueda por nombre de función o rango de líneas, nunca archivos completos) y léelas con atención una sola vez.
- No hagas pruebas innecesarias: revisa el código leyendo y cambia lo puntual. Prueba (o captura) solo cuando el cambio sea difícil de verificar leyendo; basta `node tools/check.js` en cambios pequeños.
- No repitas código ni texto que ya está en la conversación.
