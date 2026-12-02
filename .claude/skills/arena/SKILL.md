---
name: arena
description: Retoma Arena del Prado con un solo comando (/arena). Carga las notas del proyecto y el criterio de realismo con pocos tokens, y sigue con lo que pida el usuario.
---

# /arena

1. Lee `arena-prado/NOTAS.md` y `.claude/skills/arena-realismo/SKILL.md` (de la tabla de stats, máximo 3 filas). No leas `arena-prado/index.html` entero: busca con `grep -n` y lee solo el trozo que vayas a cambiar.
2. Responde en una sola línea: "Listo, Arena del Prado cargada." Si el usuario escribió un pedido después del comando, hazlo directamente.
3. Al terminar un cambio: prueba con una simulación corta, publica en el mismo enlace del artifact (https://claude.ai/artifact/HjkQ973p9bzvL5yQTqHUez), haz commit y push a la rama `ccr-5cece583-tmrbgc`, y responde en pocas líneas.
