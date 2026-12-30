# Pendiente

Cosas que no se han podido hacer o comprobar sin Diego.

## Hace falta una persona o aparatos reales

- **Voz con micrófonos y altavoces de verdad.** La conexión, el volumen según la distancia, las paredes, los silencios y la reconexión se probaron con 8 navegadores y micrófonos simulados. Falta comprobar el eco y el ruido con cascos y altavoces reales, y en redes móviles.
- **Móviles reales.** Los controles táctiles se probaron con toques simulados a tamaño de móvil en Chrome. No se ha podido probar en un iPhone con Safari ni medir la velocidad en un Android.
- **Sonido a trompicones en un Redmi Note 10 Pro.** Se han quitado las causas más probables, pero no se ha podido oír en ese móvil. Si sigue, probar sin micrófono para saber si es la voz.
- **Coche en móviles reales.** Medido con simulaciones y con dos navegadores (`pasajero.ts`, `pasajero.mjs`). Falta la impresión en los dos móviles.
- **Fotogramas por segundo con el juego a la vista.** El tiempo de dibujo ya está medido en el PC de Diego, pero con la ventana oculta el navegador limita los fotogramas. En Ajustes, «Mostrar FPS» enseña los fotogramas por segundo y la resolución.
- **Mando.** Se ha probado con uno simulado: andar, disparar, menús y elegir sitio en «Último en pie». Falta uno físico.
- **Voces.** Un programa de reconocer voz entiende bien el 98 %, después de volver a grabar las peores. Falta que alguien las oiga y diga si alguna suena rara.

- **Programa de Windows en un PC normal.** Se ha instalado y abierto en un Windows de GitHub, que no tiene tarjeta gráfica. Falta verlo en un ordenador de verdad: velocidad, mando y sonido.

## Permisos que no se dieron

- **Carpeta en el PC.** El permiso para Documentos y para el Escritorio salió rechazado. El código está en GitHub y en el ZIP.

## Opcional

- **Servidor siempre encendido.** El plan gratuito de Render se duerme tras 15 minutos sin nadie, y la primera conexión tarda cerca de un minuto. Quitarlo cuesta dinero, así que se ha dejado así.
- **Servidor TURN propio** para la voz. No hace falta: si la conexión directa falla, la voz va por el servidor del juego.
- **Que la web se actualice sola.** El servicio de Render se creó con la dirección pública del repositorio, y así Render no actualiza solo. Diego puede arreglarlo una vez, gratis: en Render, Account Settings, Account Security, Git Deployment Credentials, «Add credential», GitHub. Después, en el servicio, Settings, Build & Deploy: elegir su cuenta como credencial de Git y dejar Auto-Deploy en «On Commit».
- **Límite de datos de Render.** El plan gratuito incluye 5 GB al mes. Diego ha decidido dejarlo así. Si algún mes no llega, la solución gratis es poner la web en GitHub Pages y dejar en Render solo el juego en grupo.
- **Último en pie con amigos de verdad.** Probado con 8 jugadores simulados y 2 del ordenador, con retraso de red. Falta ver si el daño, la zona y los tiempos gustan jugando de verdad.
- **Contrarreloj con amigos de verdad.** Los tiempos están calculados con jugadores automáticos que no se distraen. Si resulta muy fácil o muy difícil, se cambia en `RITMO`, en `src/shared/contra.ts`.
- **Hambre.** Baja unos 65 puntos por día y noche. Falta ver si jugando de verdad molesta o se queda corta (`src/shared/vida.ts`).
- **La isla con amigos de verdad.** Se ha probado entera con un guion, con 4 conexiones y con pulsaciones al azar. Falta ver si la defensa del laboratorio (60 s), la plataforma (115 s) y el Paciente Cero gustan o hay que ajustarlos. Los números están en `src/shared/parte2.ts`.
- **Sonidos de la isla.** Las olas, la cascada, la selva, el chapoteo y la tos están hechos por ordenador y nadie los ha oído todavía. Si alguno suena raro, se cambia en `tools/sonidos_isla.py`.
- **Velocidad en la isla.** La selva pide hasta un 17 % más de dibujo que la zona más cargada de la ciudad (antes, un 45 %). En un ordenador flojo el ajuste automático baja la calidad, pero falta medirlo en uno de verdad.
- **Tiempo para salvar la mochila.** 40, 35 o 30 segundos según la dificultad (`AGUANTA`, en `src/shared/cuerpos.ts`). Si resulta corto o largo, se cambia ahí.
- **Entrar tarde con el código, en móviles de verdad.** Probado con conexiones simuladas en los cinco modos y con dos navegadores. Falta verlo con vuestros teléfonos.
- **Escondite con amigos de verdad.** Probado con 4 conexiones y con jugadores del ordenador. Falta ver si 25 segundos para esconderse y 2 para volver a golpear son buenos (`src/shared/escon.ts`).
- **Saqueadores.** Falta ver jugando si salen demasiado o si aciertan demasiado. La puntería está en `dispara` y el tiempo entre patrullas en `tick`, en `src/shared/saq.ts`.
- **Ropa y mochilas en móviles de verdad.** Medido en el ordenador: preparar una mochila tarda unas centésimas la primera vez. Falta ver si se nota en un móvil flojo al entrar alguien nuevo.
- **Cortes y mejoras del coche con amigos.** Falta ver jugando si se cortan demasiados brazos y piernas (`FILO`, en `src/shared/sim.ts`) y si la pala con pinchos hace el coche demasiado fuerte (`UPG`, en `src/shared/veh.ts`).
- **Puertas en el móvil.** Un toque de hasta casi un segundo abre la puerta en las 2904 del mapa. Falta confirmarlo con un dedo de verdad.
