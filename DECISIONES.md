# Decisiones

Diego no estaba delante mientras se hacía el juego, así que aquí queda cada elección y por qué.

## Lo que cambia respecto a lo que se pidió

- **Hasta 10 jugadores** en vez de 8, porque lo pidió después.
- **Colisiones propias en lugar de Rapier.** El servidor gratuito tiene una décima parte de un procesador. Un módulo pequeño de cápsulas contra cajas, el mismo en el navegador y en el servidor, gasta unas 100 veces menos y da el mismo resultado en los dos sitios.
- **La voz, cuando la conexión directa falla, va por el propio servidor del juego** en vez de por un servidor TURN. Los TURN gratuitos exigen registrarse. Si algún día se quiere uno, basta con definir `TURN_URL`, `TURN_USER` y `TURN_PASS` en Render.
- **El juego se entrega por GitHub y en un ZIP**, no en una carpeta del PC, porque el permiso para Documentos y Escritorio salió rechazado.
- **El enlace es apocalipsis-zombie-f9g5.onrender.com.** El nombre sin «-f9g5» ya era de otra persona.

## Mundo

- La ciudad mide 800 × 800 m y se genera con un programa (`tools/world`) siempre igual. Así se pudo corregir y mejorar entera muchas veces.
- El río cruza la ciudad de oeste a este en lugar de la calle central. Hay seis puentes; dos están partidos y se cruzan bajando por los escombros. Se puede andar por el agua, pero frena.
- Se puede entrar en 103 de los 119 edificios. En las torres altas se visitan las primeras plantas y, en cinco sitios, también las de arriba.
- Las paredes y los suelos comparten 39 texturas en un solo paquete, para que cada trozo de ciudad se dibuje de una vez.
- La luz dentro de los edificios sale de un mapa de «cuánto cielo se ve» calculado antes. También sirve para que no llueva bajo techo y para el eco.

## Juego

- El jugador mueve su personaje en su propio ordenador y el servidor comprueba que sea posible; los zombies, el daño, el botín y las misiones los decide siempre el servidor.
- En solitario, el mismo código del servidor funciona dentro del navegador, sin conexión.
- Cada jugador tiene su propio botín en cada caja, así nadie se lo quita a otro. Las cajas se rellenan a los dos días.
- La munición que sale es, tres de cada cuatro veces, de un arma que ya tienes.
- La horda depende de cuántos jugáis: solo, unos 13 zombies a la vez la primera noche; con diez, hasta 54.
- En la batalla final llegan suministros cada 48 segundos, para que nadie se quede sin balas a mitad del jefe.
- Si caéis todos en Historia, volvéis al refugio y no perdéis las misiones hechas. En Supervivencia se acaba la partida y se guarda el récord.
- «Una vez al día» puedes levantarte solo si juegas sin compañeros.

## Gráficos

- La calidad automática elige según la tarjeta gráfica y luego baja la resolución si no se llega a la velocidad buscada.
- De lejos se dibujan versiones ligeras de coches, árboles y muebles, y solo se envían a la gráfica las partes de la ciudad que se ven.
- La sangre se puede desactivar: entonces sale polvo.
