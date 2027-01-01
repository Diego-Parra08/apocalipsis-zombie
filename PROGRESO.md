# Progreso

Última actualización: 27 de diciembre de 2026. **El juego está completo y publicado** en <https://apocalipsis-zombie-f9g5.onrender.com>.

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

Peticiones añadidas después: nombre «Apocalipsis Zombie», gráficos bajos para móviles, vestíbulo con la gente de la sala, 10 personajes con habilidades, minimapa ampliable, muertes realistas, zombies que corren si te ven, 10 jugadores, río, edificios visitables, rascacielos, vestíbulo con personajes grandes que se giran, descarga, pantalla completa, coches con gasolina, daño de caída, heridas, paredes que se rompen con pico, arma inicial por personaje, armas en el botín y los zombies, y cielo de apocalipsis con rayos.

## Mejoras del 26 de diciembre

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Móvil con menos controles | Hecha | Guion táctil completo a 844 × 390 |
| Coches reconocibles a simple vista | Hecha | Capturas y guion de coche |
| Más cosas en el mapa: 9 lugares, 5 supervivientes, avión, hordas, moto, ambulancia y barcas | Hecha | Los 5 supervivientes llegan al refugio; se llega andando a 2280 de 2327 cajas |
| Coches que no se paran con cualquier objeto | Hecha | Bidones, farolas, postes, vallas, barreras y coches rotos, también en cooperativo |
| Salto realista | Hecha | 13 000 intentos en toda la ciudad: el 98 % de los objetos bajos y el 99 % de las barreras se pasan |
| Más fluidez con la misma imagen | Hecha, faltan los fotogramas por segundo con el juego a la vista | Comparación de capturas antes y después, y coste por fotograma |
| Fácil de entender y divertido | Hecha | Guion de interfaz, historia completa y 10 noches con jugadores automáticos |
| Imagen en la pantalla de inicio | Hecha | Capturas en ordenador y móvil |

## Segunda tanda del 26 de diciembre

| Qué | Estado | Cómo se ha comprobado |
| --- | --- | --- |
| Coches que no se caen al vacío | Hecho | `tools/test/caidas.ts`: 4000 viajes, 345 km |
| Terreno dibujado igual que se pisa | Hecho | Comparando alturas y capturas |
| Furgoneta y ambulancia del derecho | Hecho | Capturas por delante y por detrás |
| Movimiento del personaje | Hecho | Midiendo cuánto resbala el pie: al trotar, 9 % de la velocidad; antes, cerca del 90 % |
| Menús que caben enteros | Hecho | `guiones/menus.js` en cinco tamaños |
| Progreso, ventajas, logros y tres partidas | Hecho | `guiones/progreso.js`: 18 comprobaciones |
| Programa de Windows | Hecho | Se fabrica y se prueba en un Windows de GitHub |
| Manos en el manillar, el volante y el timón | Hecho | Capturas de la moto, los coches y la barca, y `coche-multi.mjs` |

## Tercera tanda del 26 de diciembre

| Qué | Estado | Cómo se ha comprobado |
| --- | --- | --- |
| Fallos: arma del pasajero, textos en móvil y del jefe, jugar otra vez | Hecho | Capturas y guiones |
| Dificultad, horas del día más distintas, zombie antidisturbios e hinchado | Hecho | Capturas y diez noches con jugadores automáticos |
| Nombres sobre los compañeros y en el mapa, dar objetos, gestos | Hecho | Dos navegadores en la misma sala |
| Ropa: siete conjuntos por personaje, accesorios y cuatro mochilas, sin niveles | Hecho | Capturas de los diez personajes, en la sala y en partida |
| Refugio que crece (6 obras), encargos de los 5 supervivientes, pelea final | Hecho | Capturas, guion del final e historia completa automática |
| «Último en pie» | Hecho | Solo contra el ordenador y con dos navegadores en parejas: disparar, caer, levantar, mochila, mirar a otros, ganar y volver a la sala |
| Manual en el inventario | Hecho | `guiones/menus.js` abre todas sus páginas y mira que quepan y se lean, en ordenador y móvil |
| Interiores con más muebles | Hecho | `tools/test/botin.ts`: se llega a las mismas cajas que antes. Un 4 % más de triángulos en calidad Alta |
| Pintadas y carteles en inglés | Hecho | Capturas |

## Cuarta tanda, 26 y 27 de diciembre

| Qué | Estado | Cómo se ha comprobado |
| --- | --- | --- |
| Las 49 cajas inalcanzables | Hecho | `tools/test/botin.ts`: se llega a las 2327 |
| Puertas que se abren, se cierran y se atrancan | Hecho | `tools/test/puertas.ts` y capturas |
| Silenciador, mira y cargador grande | Hecho | Capturas y simulación |
| Un jefe distinto cada cinco noches | Hecho | `tools/test/jefes.ts`, y diez noches automáticas con dos jefes vencidos |
| Elegir dónde empezar y series en «Último en pie» | Hecho | `tools/test/ultimo-multi.mjs`: 8 jugadores, 2 del ordenador, 90 ms de retraso, uno se cae y vuelve, serie entera |
| Rufo, el perro | Hecho | `tools/test/perro.ts` y capturas |
| Valla eléctrica, trampa de fuego y tirolinas | Hecho | Capturas y simulación |
| Apagón, niebla y tormenta | Hecho | Capturas y simulación |
| Voces y subtítulos de los 10 personajes | Hecho | 220 frases, pasadas por un reconocedor de voz: 95 % de acierto |
| Bajar del coche, curarse y pantalla del almacén | Hecho | Capturas en ordenador y móvil |
| Linterna en la mano | Hecho | Capturas del gesto paso a paso, y con porra, pistola, rifle, corriendo, agachado y dentro de casas |
| Manual: jefes y página de Trucos | Hecho | `guiones/menus.js` en siete tamaños |

Rendimiento frente a la versión anterior, en la misma máquina: entre un 0 y un 3 % más de dibujos por fotograma y hasta un 2 % más de triángulos en Alta. El trabajo del procesador es el mismo. Jugar en grupo gasta lo mismo: unos 6 KB por segundo y jugador.

## Quinta tanda, 27 de diciembre

| Qué | Estado | Cómo se ha comprobado |
| --- | --- | --- |
| Rufo con el mando, y mensajes y gestos | Hecho | Mando simulado |
| Voces más claras | Hecho | `tools/voces_revisa.py`: del 94 al 98 % de parecido |
| Personaje de más en la sala | Arreglado | Capturas en solitario y en grupo |
| Avisos de heridas encima de la misión en el móvil | Arreglado | Capturas a 844 × 390 |
| Aros y luces que salían blancos (grúa, mochilas, linterna apagada) | Arreglado | Capturas de día y de noche |
| Ciervos y cuervos | Hecho | `tools/test/vida.ts` y capturas |
| Hambre, cocina, huerto y pesca | Hecho | `tools/test/vida.ts`, capturas, y dos navegadores en la misma sala |
| Pilas en Difícil | Hecho | `tools/test/vida.ts` y capturas |
| Contrarreloj | Hecho | `tools/test/contra.ts`, `tools/test/contra-multi.mjs` y dos navegadores |
| Tablón con fotos y récords | Hecho | Dos navegadores: la foto llega a los dos |
| Coste de dibujo en el PC de Diego, ya con todo | Igual que antes | Media, 998 × 748: 23,9 ms por fotograma en la salida de Contrarreloj |
| Pulsar al azar en todos los modos | Sin fallos | 5 pruebas de 100 segundos, en ordenador y móvil |

## Lista del apartado 9

| Punto | Resultado | Cómo se comprobó |
| --- | --- | --- |
| La historia se completa | Sí | Jugador automático de principio a fin: 1 jugador (unos 77 minutos de juego yendo directo) y 4 jugadores |
| Supervivencia, 10 noches | Sí | Equipos automáticos de 3, 6 y 10 jugadores. Un jugador automático solo y sin esquivar aguanta unas 4 |
| 5 barrios con interiores y ruinas escalables | Sí | 100 de 123 edificios visitables; se llega andando a todas las misiones y a 2339 de 2340 cajas |
| 5 zombies y el jefe, sin atascarse | Sí | Si alguno se queda parado 7 segundos, se recoloca solo |
| Fabricar, mejorar, construir y reparar | Sí | Recorrido automático pulsando las teclas y botones reales |
| 10 jugadores a la vez, corte y reconexión | Sí | 10 conexiones contra el servidor publicado: 10 actualizaciones por segundo, 131 MB. Tres navegadores y 7 jugadores simulados en local |
| Voz por proximidad | Sí, simulada | 8 navegadores con micrófono simulado: 56 de 56 conexiones, volumen según distancia, paredes, silencios, reconexión y paso por servidor |
| Ordenador y móvil táctil | Sí, simulado | Toques simulados en pantalla de 844 × 390 |
| Rendimiento medido | Sí | Tabla de abajo |
| Sin errores en la consola | Sí | Guiones de interfaz, móvil, combate, final y paseo por la ciudad |
| Coches | Sí | Subir, conducir, chocar, atropellar, repostar, reparar, explotar y bajar. En cooperativo, con pasajero, desconexión y un tercero que lo ve |
| Heridas | Sí | Cada una aparece, no se cura sin su remedio y se cura con él. La mordedura mata y se cura con suero |
| Paredes | Sí | 14 huecos en edificios distintos: los zombies cruzaron los 14 |
| Descarga | Sí | Descargar, cortar la red, cargar y jugar en Chrome |
| Publicado con enlace | Sí | Render, plan gratuito |

## Rendimiento

### Versión del 26 de diciembre

Medida en el PC de Diego (gráfica integrada AMD Radeon, de gama baja), con la ventana del juego oculta. Es el tiempo de dibujar un fotograma en calidad Media.

| | Versión del 25 | Versión del 26 |
| --- | --- | --- |
| 942 × 706, según el sitio | 23,3 a 27,0 ms | 18,8 a 22,4 ms |

Los puntos de medida no son exactamente los mismos, así que la comparación es aproximada: cerca de un 20 % menos. Además, el juego baja la resolución interna hasta que la gráfica llega a unos 14 ms, y un filtro recupera la nitidez. Los fotogramas por segundo reales no se han podido medir, porque el navegador frena las ventanas ocultas.

### Versión del 25 de diciembre

Tiempo de dibujar un fotograma en el PC de Diego (gráfica integrada AMD Radeon, de gama baja), con la pestaña oculta. Son datos prudentes: con el juego a la vista la gráfica suele ir más rápida.

| Calidad | Resolución | Refugio | Río | Centro 1 | Centro 2 | Fotogramas por segundo aproximados |
| --- | --- | --- | --- | --- | --- | --- |
| Baja | 836 × 628 | 11,4 ms | 13,9 ms | 16,3 ms | 15,4 ms | 61 a 88 |
| Media | 942 × 706 | 24,4 ms | 23,3 ms | 26,9 ms | 27,0 ms | 37 a 43 |
| Alta | 1076 × 806 | 49,1 ms | 51,5 ms | 65,9 ms | 54,1 ms | 15 a 20 |
| Ultra | 1178 × 884 | 66,1 ms | 75,4 ms | 89,2 ms | 80,2 ms | 11 a 15 |

Alta y Ultra están pensadas para una tarjeta gráfica dedicada. No se han podido medir en una.

La calidad «Auto» elige sola y baja la resolución si hace falta.

## Segunda tanda del 27 de diciembre

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Zombies que se comen el cuerpo, 40, 35 o 30 segundos para salvar la mochila, tiempo y sitio en el mapa de todos | Hecha | 24 comprobaciones de la simulación, dos navegadores en la misma sala y móvil |
| Soltar cosas para que las recoja otro | Hecha | Simulación y pantalla |
| Trueque con los supervivientes | Hecha | Simulación: pagos, existencias y tratos de cada día |
| Seis platos con ventajas distintas | Hecha | Cada ventaja medida en la simulación |
| Pesca en barca, con peces de hasta 38 kg | Hecha | 120 lances automáticos y prueba en pantalla |
| Segunda parte de la historia | Hecha | 47 comprobaciones de principio a fin, dos navegadores y pulsaciones al azar. Falta jugarla con amigos |

## 28 de diciembre: la ciudad, tercera tanda

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Borde de la ciudad con cosas que se ven | Hecha | Recorrido por los cuatro lados y desde el aire |
| Coche que sube por ruinas | Hecha | Prueba automática en las torres caídas: hasta 32 m |
| «Dónde hay» en manual, mochila y fabricar | Hecha | Los 42 objetos, contra las cajas de verdad; ordenador y móvil |
| Rascacielos, helicóptero, camión, bici y paracaídas | Hecha | Simulación y pantalla |
| Nidos, perros, nadadores, escupidores y dos jefes de zona | Hecha | Simulación y pantalla |
| Dos poderes, trabajos, generador, garaje y muebles | Hecha | Simulación y pantalla |
| Misiones por radio e historia de cada personaje | Hecha | 4 tipos por 3 dificultades y las 10 historias |
| Encargos e historias en la isla, partidas antiguas y defensa del laboratorio | Hecha | `isla-gente.ts` (5 encargos, 10 historias, 6 capítulos antiguos) y `laboratorio.ts` (90 partidas) |
| Móviles nítidos, nombre obligatorio en las salas y marcas del mapa que no caducan | Hecha | `nitidez.ts`, `marcas.ts` y prueba en el navegador a tamaño de móvil |
| Coche fluido, sonido en móviles, quitar barricadas, rendirse, arma que cae al suelo y torres caídas | Hecha | Todas las pruebas de `tools/test`, y `pasajero.mjs` con dos navegadores |
| Cuatro finales, trucos de Rufo, apodos, cámara lenta, 60 frases y tres juegos | Hecha | Simulación, ordenador y móvil |
| Escondite | Hecha | 15 partidas automáticas y 4 conexiones contra el servidor |
| Saqueadores | Hecha | Campamento, patrullas, 24 robos seguidos y pantalla |
| Las pruebas de antes siguen bien | Sí | Historia entera, segunda parte, 10 conexiones (7,3 KB/s), coche, «Último en pie», «Contrarreloj», combate, heridas y menús |

## 28 de diciembre: la isla (segunda parte)

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Otro mapa: isla con selva y ciudad de barcos varados | Hecha | Todos los sitios y las 224 cajas se alcanzan andando; recorrido en pantalla de día y de noche |
| Escena del abordaje, que se puede saltar | Hecha | Vista por partes en pantalla, desde la ciudad y empezando por la isla |
| Perder todo y recuperar la mochila en el poblado | Hecha | Simulación, solo y con 4 conexiones |
| Seis capítulos hasta el helicóptero | Hecha | Guion de principio a fin |
| Marea, nadar, inundación del barco hospital | Hecha | Simulación y pantalla |
| Bordes con cosas que se ven | Hecha | Arrecife, pecios, minas, acantilados y corriente |
| La ciudad sigue igual | Sí | Al generarla de nuevo sale idéntica, archivo por archivo |
| Datos y memoria | Sí | 2 KB/s por jugador en la playa, 6,9 KB/s con 10 jugadores en la ciudad; servidor con los dos mapas: 175 MB |

## 30 de diciembre: espalda, zombies, armario y coches

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Señal de stop bien por detrás y katana sujeta | Hecha | Vistas de cerca en pantalla |
| Hacha y cuerda, escudo, radio y carcaj automático | Hecha | De cerca en pantalla |
| Ojos | Hecha | Los 10 personajes de cerca |
| Zombies con ropa variada | Hecha | Calidad alta y baja |
| Cortar brazos y piernas | Hecha | `tools/test/cortes.ts` y pantalla |
| Armario en el refugio | Hecha | Ordenador, 667×375 y dos jugadores (`tools/test/armario-multi.mjs`) |
| Pala, rejas, ruedas y focos para el coche | Hecha | `tools/test/cortes.ts` y tres coches en pantalla |
| Botón de actualizar en el móvil | Hecha | `tools/test/actualiza.mjs`, en tamaño de móvil |
| Puertas con un toque | Hecha | Las 2904 puertas, con toques de 80, 400 y 900 ms |

## 1 de enero: menús, avisos, reaparición, mochila y vida propia

| Petición | Estado | Cómo se comprobó |
| --- | --- | --- |
| Menús sin botones ni textos cortados | Hecha | `tools/test/menus.js`: 436 pantallas en nueve tamaños |
| Avisos que no tapan | Hecha | En pantalla, con un zombie delante, en ordenador y móvil |
| Reaparecer dentro del refugio | Hecha | `tools/test/cuerpos.ts`, ciudad e isla, diez a la vez |
| Mochila de minuto y medio | Hecha | `tools/test/cuerpos.ts` |
| Ver mi propia vida | Hecha | Barra y número con 115, 60 y 25 de vida |

## Si se retoma el trabajo

1. `npm install`, `npm run restaurar` y `npm run dev`.
2. Lo que falta por comprobar con personas y aparatos reales está en [PENDIENTE.md](PENDIENTE.md).
