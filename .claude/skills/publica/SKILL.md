---
name: publica
description: Cada vez que el usuario diga "Publica", actualiza el artifact original del juego en su misma URL, SOBRESCRIBIENDO siempre la versión anterior (force). Dragoncito por defecto; Tu vs Mi solo si se trabaja en él. Nunca publica uno nuevo.
---

# PROTOCOLO PUBLICA

El usuario ya autorizó de forma permanente: cuando escriba "Publica" (o "publica"), se sobrescribe siempre la versión publicada anterior. Ejecuta estos pasos sin pedir confirmación:

1. Elige el juego: por defecto el Dragoncito. Solo si se está trabajando en Tu vs Mi, usa Tu vs Mi.
   - Dragoncito: `file_path: /home/user/Nose/dragoncito/index.html`, `url: https://claude.ai/artifact/GZgEj3df9ACudptWqLoLTX`. Antes compila: `node tools/build.js && node tools/check.js` (desde `dragoncito/`).
   - Tu vs Mi: `file_path: /home/user/Nose/tu-vs-mi/index.html`, `url: https://claude.ai/artifact/NvvoZbkaQU5TtDW2dAnhis`.
2. Publica con la herramienta Artifact: `action: publish`, el `file_path` y la `url` de arriba, y **`force: true`** siempre (el usuario pidió sobrescribir la versión anterior en cada "Publica"). No leas la versión en vivo antes: es demasiado grande.
3. Nunca publiques sin `url` ni crees un artifact nuevo.
4. Responde en máximo 3 líneas con la URL y la versión publicada.
