---
name: arena-realismo
description: Criterio de coherencia para los personajes de Arena del Prado (arena-prado/index.html). Úsala siempre que se añada, cambie o ajuste un personaje, arma, vida, daño o velocidad, para que todo salga de datos reales y los resultados tengan sentido.
---

# Arena del Prado: criterio de realismo

Esta skill no guarda stats. Los valores viven en `SPECIES` dentro de `arena-prado/index.html`. Aquí queda **el razonamiento** que debe seguir cualquier número nuevo.

## Principio

El juego parte de **datos reales** y todo lo demás se deduce de ahí. Si un número nuevo no se puede explicar desde algo real (o desde las hazañas de un mito), no se pone.

- Unidades reales: metros, segundos, m/s.
- Vida y daño son **energía en megatones de TNT** (1 Mt = 4.184 × 10¹⁵ J). Así cualquier personaje se compara con cualquier otro.
- La referencia de escala es el **humano de 1.80 m**. Los demás se dibujan a su altura real respecto a él.

## Stats básicas

Solo 5 datos por personaje. El detalle (armas, munición, recarga, etc.) está en `SPECIES`. Si cambias un valor del juego, actualiza esta tabla.

**NUNCA DE LOS NUNCAS leas la tabla completa.** Lee como máximo **3 filas**, las más cercanas al personaje que vas a crear o ajustar, y úsalas solo como referencia. Los dioses (Ares) nunca cuentan como referencia: se calculan aparte desde sus hazañas.

| Personaje | Altura | Vida (Mt) | Daño por impacto (Mt) | Velocidad | Alcance |
|---|---|---|---|---|---|
| Humano | 1.80 m | 0.0000000000003 | 0.00000000000003 | 7 m/s (ataque 4) | 0.75 a 1 m |
| Peak (boxeador de élite) | 1.95 m | 0.0000000000009 | 0.0000000000001 | 8 m/s (ataque 6) | 0.9 m |
| Soldado | 1.80 m | 0.0000000000015 | 0.00000000000048 | 6 m/s (ataque 4.5) | 60 m |
| Lanzacohetes (RPG-7) | 1.80 m | 0.0000000000015 | 0.000000003 (3 impactos derriban un tanque) | 5.5 m/s (ataque 4) | 500 m (3 cohetes, recarga 7 s) |
| Ares | 2.10 m | 0.00000001 (se regenera) | 0.0000000002 | 7 m/s, persecución 12, ataque 20 | 2.3 m (lanza arrojada: 1.5 km) |
| Tanque | 3.20 m | 0.0000000075 | 0.0000000025 | 20 m/s (combate 12) | 3 km |
| Apache (helicóptero) | 3.9 m | 0.0000000045 | 0.000000005 (Hellfire) | 80 m/s (ataque 40) | 8 km |
| F-22 | 5.08 m | 0.000000015 | 0.000000022 (AIM-120; JDAM 0.00000008) | 670 m/s | 160 km |

La vida se calcula **desde el arma que lo mata en la realidad**: un tanque cae con ~3 proyectiles de 120 mm o 1 bomba de 1,000 lb, un caza con 1 misil de largo alcance, un soldado con chaleco con ~4 balas. Los aviones llevan cargas reales según la misión (superioridad aérea: 6 AIM-120 + 2 AIM-9X; ataque: 2 JDAM o 8 SDB + 2 AIM-120 + 2 AIM-9X) y el piloto elige según el enemigo.

## Coherencia: lo que debe cumplirse siempre

- **Quién puede dañar a quién.** Un humano a puñetazos no derriba un tanque, y una bala de fusil no derriba un avión. Si el daño de un ataque es ridículo frente a la vida del objetivo, el resultado ya es "no le hace nada" y el juego lo muestra así (sin retroceso, solo un destello). No se arregla subiendo el daño: se acepta.
- **Cuántos golpes caben.** Antes de dar por buenos unos números, calcula cuántos impactos necesita cada atacante para derribar a cada objetivo y comprueba que se parece a la realidad (una persona cae con pocos disparos, un blindado con uno o dos proyectiles pesados, un avión con un misil).
- **Proporciones entre armas.** Una ametralladora pesada, un cañón de tanque, una bomba guiada y un misil se ordenan por energía igual que en la vida real. Ninguna arma pequeña supera a una grande.
- **Velocidad y alcance salen de la máquina real.** Un jet no frena a una velocidad que un jet no puede tener, un tanque no corre como una persona, y un fusil no alcanza lo que alcanza un cañón.
- **Aire y tierra se separan.** Cada arma declara a quién puede alcanzar (`targets`: tierra, aire o ambos). Lo que no vuela no puede dañar lo que vuela, salvo armas hechas para eso.
- **Munición y recarga reales.** El cargador, la cadencia y el tiempo de recarga o rearme se basan en el arma real (con un rearme acelerado si hace falta para poder verlo, y se dice).
- **Peso y retroceso.** Lo pesado (tanques, aviones) no retrocede por impactos pequeños, y el equipo (chaleco, casco) reduce el empuje.

## Personajes míticos

Su fuerza se deduce de lo que el texto cuenta, no de números inflados. Ares, por ejemplo, es herido por mortales (Diomedes), se cura despacio y cae derribado por una piedra: eso da un golpe de orden de un megajulio y una vida de decenas de megajulios con regeneración, no megatones. Se toma de las hazañas y se explica.

## Al añadir o cambiar un personaje

1. Parte de la referencia real (ficha técnica del arma o vehículo, o el texto del mito).
2. Escribe en un comentario junto a los números **de dónde sale cada uno** y su equivalente en julios.
3. Calcula la tabla de "impactos para derribar" contra los demás personajes y revisa que no haya resultados absurdos.
   **Imagina siempre cómo iría esa pelea en la vida real**, contra cada uno de los demás: cuánto duraría, qué haría cada uno, con qué ritmo golpea o dispara, cuántos golpes conectan de verdad y cuánto tarda en cansarse o recargar. Compara esa imagen con lo que sale en la simulación y corrige el **ritmo** (cadencia, descansos), no solo el daño y la vida. Ejemplo: un boxeador de élite tiene el daño y la resistencia correctos, pero 3 golpes por segundo sin fallar un solo golpe durante toda la pelea no ocurre en un ring.
4. Si lo que pide el usuario **no cuadra con lo real**, díselo **antes de editar**, con el motivo y 2 o 3 opciones. Si insiste, hazlo y deja anotado que es una decisión suya.
5. Comprueba que el juego compila y que una simulación corta funciona. Luego publica en el mismo enlace del artifact y sube los cambios a la rama de desarrollo.

## Ahorro de tokens

Para retomar el proyecto lee primero `arena-prado/NOTAS.md`: tiene el mapa del código (qué buscar con `grep`) y las reglas ya decididas. **No leas `index.html` entero** (≈2,600 líneas): busca la función, lee solo ese trozo, edita con un script con `assert` o con `edits` de Artifact, prueba con una simulación corta y responde en pocas líneas.

## Estilo de trabajo con el usuario

- Responde en español, sin repetir frases y sin preguntas personales.
- Respuestas cortas: qué cambió y qué números importan.
- En el juego, los mensajes repetidos se agrupan con ×N y no hay cartel de victoria.

## Visión (va aparte del alcance de disparo)

Cada personaje tiene `sight` (a qué distancia detecta un blanco de tierra en campo abierto) y `sightAir` (a qué distancia detecta un avión), sacados de su sensor real: ojo humano ~1.5 km, mira 4x ~2 km, visor térmico de tanque ~4 km, radar Longbow ~8 km, radar APG-77 ~20 km a tierra y ~190 km a cazas. El arma dispara hasta su `range`, pero solo a lo que su portador ve. La ciudad es la referencia: entre edificios solo se ve a lo largo de la calle; el bosque cerrado deja ver ~100 m; quien vuela por encima de un obstáculo lo ve todo.
