# Progreso

Última actualización: 25 de diciembre de 2026. **El juego está completo y publicado** en <https://apocalipsis-zombie-f9g5.onrender.com>.

## Fases

| Fase | Estado |
| --- | --- |
| 1. Personaje, cámara, controles y aspecto gráfico | Hecha |
| 2. Combate y zombies | Hecha |
| 3. Ciudad con 5 barrios, río e interiores | Hecha |
| 4. Botín, fabricación, refugio, día y noche | Hecha |
| 5. Multijugador (10 jugadores) y voz por proximidad | Hecha |
| 6. Misiones, jefe final y desenlace | Hecha |
| 7. Móvil, sonido, rendimiento y pulido | Hecha |

Peticiones añadidas después: nombre «Apocalipsis Zombie», gráficos bajos para móviles, vestíbulo con la gente de la sala, 10 personajes con habilidades, minimapa ampliable, muertes realistas, zombies que corren si te ven, 10 jugadores, río y edificios visitables.

## Lista del apartado 9

| Punto | Resultado | Cómo se comprobó |
| --- | --- | --- |
| La historia se completa | Sí | Jugador automático de principio a fin: 1 jugador (unos 77 minutos de juego yendo directo) y 4 jugadores |
| Supervivencia, 10 noches | Sí | Equipos automáticos de 3, 6 y 10 jugadores. Un jugador automático solo y sin esquivar aguanta unas 4 |
| 5 barrios con interiores y ruinas escalables | Sí | 103 de 119 edificios visitables; se llega andando a todas las misiones y a 2385 de 2386 cajas |
| 5 zombies y el jefe, sin atascarse | Sí | Si alguno se queda parado 7 segundos, se recoloca solo |
| Fabricar, mejorar, construir y reparar | Sí | Recorrido automático pulsando las teclas y botones reales |
| 10 jugadores a la vez, corte y reconexión | Sí | 10 conexiones contra el servidor publicado: 10 actualizaciones por segundo, 131 MB. Tres navegadores y 7 jugadores simulados en local |
| Voz por proximidad | Sí, simulada | 8 navegadores con micrófono simulado: 56 de 56 conexiones, volumen según distancia, paredes, silencios, reconexión y paso por servidor |
| Ordenador y móvil táctil | Sí, simulado | Toques simulados en pantalla de 844 × 390 |
| Rendimiento medido | Sí | Tabla de abajo |
| Sin errores en la consola | Sí | Guiones de interfaz, móvil, combate, final y paseo por la ciudad |
| Publicado con enlace | Sí | Render, plan gratuito |

## Rendimiento

Tiempo de dibujar un fotograma en el PC de Diego (gráfica integrada AMD Radeon, de gama baja), con la pestaña oculta. Son datos prudentes: con el juego a la vista la gráfica suele ir más rápida.

@@TABLA@@

La calidad «Auto» elige sola y baja la resolución si hace falta.

## Si se retoma el trabajo

1. `npm install`, `npm run restaurar` y `npm run dev`.
2. Lo que falta por comprobar con personas y aparatos reales está en [PENDIENTE.md](PENDIENTE.md).
