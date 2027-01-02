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

## Añadido a última hora (25 de diciembre por la tarde)

- **Rascacielos.** El centro financiero sube hasta 52 plantas (187 m) con cuerpos escalonados, dos fachadas nuevas y remates. Por encima de la segunda planta las fachadas usan menos geometría para que no pese. Solo se visitan las plantas bajas de las torres nuevas.
- **Noche.** Se veía demasiado negra. Ahora hay luz de luna y un ajuste de brillo.
- **Coches.** Hay 18 que funcionan, de tres tipos (turismo, todoterreno y furgoneta), y 4 gasolineras. La física la calcula quien conduce y el servidor rechaza saltos imposibles. Los pasajeros pueden disparar; quien conduce, no.
- **Heridas.** Los números buscan que pasen cosas sin agobiar: en una historia completa salen unos 15 rasguños, 10 hemorragias, 3 fracturas y 1 o 2 mordeduras. En solitario son algo menos frecuentes.
- **Paredes.** El pico abre huecos en tabiques y muros finos con suelo al otro lado. No rompe pilares gruesos, plantas macizas ni los muros del refugio, para que nadie deje sin protección al equipo. Los zombies cruzan los huecos si les conviene.
- **Armas.** Cada personaje empieza con un arma de mano distinta y ninguna de fuego. Se consiguen saqueando, matando zombies o en la mesa. Si aún no llevas ninguna de fuego, la segunda caja que registres trae una pistola, para no llegar a la primera noche sin nada.
- **Descarga.** Al principio era solo una aplicación web instalable. Desde el 26 de diciembre hay también un programa para Windows, porque Diego lo pidió.
- **Cielo.** Nubarrones siempre, resplandor de incendios en el horizonte y rayos cada pocos segundos, con el trueno retrasado según la distancia. En Ajustes se pueden apagar los destellos, por si a alguien le molestan.

## Mejoras del 26 de diciembre

- **Mandos del móvil.** Quedan tres botones fijos (atacar, saltar y poder) y «Más». Los demás aparecen solo cuando sirven para algo.
- **Coches.** Se sabe si uno funciona por su aspecto: limpio y con luces, o hecho chatarra. No hay mensaje de «no arranca».
- **Choques.** Lo ligero sale volando, las farolas, postes y vallas se tumban, y las barreras y los coches rotos se empujan. Muros, autobuses y camiones sí paran el coche. Lo tumbado se guarda con la partida y lo ven todos.
- **Salto.** Se puede pasar por encima de cualquier cosa de hasta 1,75 m y trepar hasta 2,1 m (2,4 m la atleta). Las vallas de 2,2 m siguen cerrando el paso, para que haga falta buscar la entrada.
- **Los zombies no saltan barreras**, pero te alcanzan si te subes a algo de menos de 2 m. Más arriba solo llega el Trepador.
- **Lugares.** Nueve sitios nuevos con premio y cinco supervivientes. No hacen falta para acabar la historia.
- **Una misión a la vez.** Antes se veían cuatro objetivos juntos y confundía. Ahora hay uno, con flechas en el suelo hasta él. Se puede cambiar de misión cuando se quiera.
- **Consejos.** Cada uno sale una sola vez, cuando pasa lo que explica.
- **Retos.** Siempre hay dos. Dan material y, cada tres, 5 de vida máxima (25 como mucho).
- **Fluidez.** Cada píxel se calculaba entre dos y tres veces; ahora casi siempre una. La resolución interna baja sola si la tarjeta gráfica no llega a 60 fotogramas por segundo, y un filtro devuelve la nitidez. En Ajustes se puede desactivar. En Baja y Media el filtro es ligero, porque el de más calidad (FSR) costaba 4 ms en la gráfica de Diego.
- **Nitidez en móviles.** La resolución automática del móvil va aparte (`src/client/gfx/nitidez.ts`). Solo mira los fotogramas por segundo, baja si va mal varios segundos seguidos, no pasa de 384 líneas (320 si va a tirones) y vuelve a subir en cuanto hay margen. Antes podía quedarse en 238 líneas, borroso, aunque sobraran fotogramas, y ese valor se guardaba para la siguiente partida.
- **Coche fluido.** Las sombras se dibujan en todos los fotogramas (antes, en el móvil, uno sí y otro no: la sombra del coche iba a saltos). La lista de objetos cercanos se reparte en varios fotogramas. La cámara ya no vibra con la velocidad ni salta con las farolas. Quien conduce manda su hora y los demás dibujan el coche a ritmo constante. En coche se buscan 60 fotogramas constantes, aunque baje un poco la resolución, y en móviles con pantalla de 120 Hz se dibuja a 60.
- **Sonido en móviles.** Más margen para que no se corte, eco corto, menos sonidos a la vez y muchas menos órdenes por segundo. El capturador del micrófono va aparte y solo se enciende si la voz pasa por el servidor.
- **Quitar barricadas y rendirse.** Las dos cosas piden dos toques para no hacerlas sin querer. Quitar devuelve la mitad del material. Rendirse lleva al refugio como una muerte normal: la mochila se queda donde se cayó.
- **Torres caídas.** El Bloque Vencido y la torre que da a la Meridiano tienen tierra y escombros en el pie, y la fachada rota donde golpean. El paso al tejado es una losa.
- **Marcas del mapa.** Una por persona y sin límite de tiempo. Se quita al llegar (si antes se estuvo lejos), al marcar otro sitio o al volver a pulsarla. Si alguien se desconecta, su marca se esconde y vuelve con él. En Último en pie los rivales ya no ven tus marcas.
- **Nombre obligatorio.** Para crear o entrar en una sala hay que escribir un nombre; en solitario no se pide.
- **Memoria.** Los móviles usan texturas de objetos más pequeñas, para que el navegador no cierre la página.

## Segunda tanda del 26 de diciembre

- **Caída al vacío.** Al salir de un hundimiento por el lateral, el coche atravesaba la pared de tierra. Ahora la tierra empinada frena el coche y las cuestas normales se suben. Si aun así algo cayera fuera del mundo, vuelve al último sitio bueno. En 4000 viajes automáticos por toda la ciudad (345 km) no cae ninguno; antes caían 64 de 1500.
- **El suelo que se ve es el que se pisa.** Se dibujaba con menos detalle del que tenía, y en los hundimientos se diferenciaban hasta 2 metros. Por eso había coches y bidones flotando.
- **Furgoneta y ambulancia.** El modelo estaba puesto al revés.
- **Movimiento.** Se midió cuánto avanza cada animación para que los pies no patinen. Sin apuntar, el cuerpo gira hacia donde camina; al apuntar o golpear, mira al frente. Los pies se apoyan en cuestas y escalones, y con la pierna rota se cojea.
- **Menús.** Ninguno se desplaza: las casillas se encogen hasta que cabe todo. Se comprueba en cinco tamaños de pantalla, de 667 × 375 a 1920 × 1080. Los dibujos salen de los modelos 3D del juego.
- **Progreso.** Las ventajas son pequeñas (como mucho, un 25 a 50 % en una sola cosa) para que un jugador nuevo pueda jugar con uno veterano. Todos los personajes siguen disponibles desde el principio: no se bloquea nada que ya se podía usar.
- **Dónde se guarda.** En el dispositivo. El servidor gratuito borra sus archivos al reiniciarse, así que no sirve para guardar cuentas. A cambio hay copias en un archivo. El programa de Windows guarda además una copia propia en su carpeta de datos.
- **Programa de Windows.** Usa Electron, que lleva su propio navegador, para que el juego vaya igual en todos los ordenadores. Pesa más, pero no depende de lo que haya instalado. Al abrirse mira en GitHub si hay archivos nuevos, baja solo los que cambian y los usa la próxima vez.
- **Sin firma.** Firmar un programa cuesta dinero cada año, así que Windows avisa la primera vez. Está explicado junto al botón de descarga.

- **Manos en los vehículos.** El que lleva la moto agarra los dos puños y mueve los brazos al girar; el de atrás se coge a su cintura. En la barca se lleva el timón del motor. Los coches tienen un volante de verdad, que gira con las manos. Al todoterreno se le han quitado dos paredes interiores del modelo que tapaban a los ocupantes.

## Tercera tanda del 26 de diciembre

- **Manual.** Es un librito dentro del inventario (tecla J). Tiene los pasos con una marca al hacerlos, el progreso, los vecinos, las obras, los zombies, las heridas, los lugares, los vehículos y los controles. Sustituye a la ayuda y a la mayoría de los avisos en pantalla.
- **Flechas del suelo.** Ya no están siempre. Salen en los primeros pasos de la primera partida y cuando se pulsa «Llévame» en el manual. En Ajustes se pueden dejar siempre puestas.
- **Último en pie.** Todos contra todos, dos equipos o parejas, con zombies y un gas que se va cerrando. Se rellena con rivales del ordenador, para que se pueda jugar solo o con pocos amigos. Cada caja sirve solo para el primero que llega, y al caer se suelta una mochila. Entre jugadores las armas hacen algo más de la mitad del daño que a los zombies, para que un encuentro no dure un segundo.
- **Refugio.** Seis obras que se quedan toda la partida. Cada una resuelve un problema concreto (luz, curarse, comida, vigilancia, coste de las armas, volver tras caer).
- **Encargos.** Cada superviviente rescatado pide algo y da un premio y una mejora para todos. Son opcionales.
- **Pelea final.** Hay bloques para cubrirse, barriles que explotan y una grúa que suelta un contenedor encima del Coloso.
- **Dificultad.** Fácil, Normal y Difícil. En Difícil se gana más experiencia.
- **Ropa.** No da ventaja. Desde el 30 de diciembre está toda disponible sin niveles.
- **Interiores.** Los muebles nuevos son 82 piezas ligeras que se repiten, no mallas propias en cada habitación: la primera versión añadía 105 MB a la ciudad y esta, 3 MB. Se colocan dejando libres las puertas, los rellanos y el centro. Se comprueba que se sigue llegando a las mismas cajas que antes (2278 de 2327; el resto ya estaba cerrado).
- **Pico.** Al abrir un hueco desaparecen los muebles pegados a ese trozo de pared. Ya no deja abrir donde hay otra pared justo detrás.
- **Carteles en inglés.** Las pintadas y los letreros de la ciudad están en inglés porque Diego lo pidió. Los menús, el manual, las misiones y las notas siguen en español.

## Cuarta tanda, 26 y 27 de diciembre

- **Puertas.** Hay 2908 y un tercio empiezan cerradas. Un toque abre o cierra y mantener pulsado las atranca con 3 de madera. Tapan la vista y el oído de los zombies, que las golpean si te persiguen: unos 8 segundos cerrada y 30 atrancada.
- **Cajas inalcanzables.** Las 49 estaban en sitios a los que no se podía llegar andando. Se han añadido una escalera, tablones y rampas, y el resto se ha movido al sitio pisable más cercano.
- **Accesorios.** Silenciador, mira y cargador grande. Se fabrican o se encuentran, y se ponen en la mesa de trabajo.
- **Jefes.** Cada cinco noches, por turnos: Carnicero, Madre, Sombra y Coloso. Salen en Historia y en Supervivencia. Cada uno tiene un punto débil escrito en el manual. El premio es para todos.
- **Noches especiales.** La tercera noche siempre lo es, para que se conozcan pronto. Después, casi la mitad. Nunca coinciden con un jefe. Se avisa antes de que anochezca.
- **Último en pie, elegir sitio.** Hay 20 segundos y empieza antes si todos están listos. Nadie sale a menos de 17 metros de un rival.
- **Último en pie, series.** Al mejor de 3 o de 5. Los rivales del ordenador son los mismos en toda la serie.
- **Rufo.** No puede morir. Perder al perro sería triste y no aporta nada al juego.
- **Defensas.** La valla eléctrica y la trampa de fuego se gastan. La valla no funciona en un apagón.
- **Tirolinas.** Seis puestas en la ciudad, y una más que se construye en la azotea del refugio.
- **Voces.** Son sintéticas y se generan una vez, al preparar el juego. No se usa la voz de nadie que no lo haya permitido. Cada frase lleva subtítulo, y se pueden quitar en Ajustes. Pesan 1,5 MB en total y se bajan según hacen falta.
- **Versiones distintas en grupo.** El programa de Windows se actualiza solo desde GitHub, pero el servidor de la web hay que actualizarlo a mano. Si el servidor es más antiguo, se puede jugar igual, con las puertas abiertas y un aviso. Si el programa es más antiguo que el servidor, pide cerrarlo y volver a abrirlo.
- **Linterna.** Cuelga del cinturón. Al encenderla, el personaje la saca, hace clic y la lleva en alto junto al hombro izquierdo; la luz sale de ella. Con pistola se junta a la mano que dispara y con un arma de dos manos se engancha al cañón. Si la mano está ocupada, pasa al pecho. Al andar hacia atrás, el personaje no da la espalda a lo que alumbra.
- **Almacén.** Tiene pantalla propia: a la izquierda lo que llevas y a la derecha lo guardado. Antes solo se podía guardar, y lo guardado salía como un número verde que no se entendía.
- **Bajar del coche y curarse.** Se abre la puerta, se sale y se cierra. Cada remedio tiene su gesto y se ve en la mano.
- **Datos.** Diego decidió no cambiar nada del límite de Render: con unas 25 horas de juego en grupo al mes tiene bastante. Los cambios nuevos no gastan más: unos 6 KB por segundo y jugador.

## Quinta tanda, 27 de diciembre

- **Hambre.** Baja despacio y no mata: con mucha hambre te cansas antes y, a cero, pierdes vida hasta quedarte en algo menos de la mitad. Solo sale en pantalla cuando importa. En «Último en pie» y «Contrarreloj» no hay.
- **Cocinar.** Dos ingredientes cualesquiera hacen un plato caliente. No hay recetas que aprenderse.
- **Huerto.** Antes daba comida solo. Ahora se planta, se riega y se recoge, y al amanecer está todo maduro.
- **Pesca.** Es un único gesto: tirar cuando pica. En cada sitio pican cinco al día, para que no sustituya a buscar.
- **Ciervos.** Solo de día y lejos del refugio. Huyen del ruido, así que la ballesta y el silenciador sirven para algo más.
- **Cuervos.** Si alguien pasa corriendo, levantan el vuelo y los zombies de alrededor van a mirar. Agachado no se enteran.
- **Pilas.** Solo en Difícil. Cada carga dura 4 minutos y las de repuesto se ponen solas.
- **Contrarreloj.** Diego dudaba entre ir solo a pie o con pocos vehículos: hay cinco, con gasolina para unos 150 metros, y los surtidores están secos. El recorrido cambia en cada partida. Caer no elimina: se vuelve al último punto y se pierden 25 segundos. El reloj no corre hasta que alguien sale, para que dé tiempo a leer la explicación.
- **Tablón.** Cada dispositivo guarda el suyo: hasta 8 fotos y 11 récords. Las fotos de grupo se mandan una vez a todos (unos 30 KB) y no se quedan en el servidor. También van en la copia de «Partidas».
- **Mando.** Mantener la cruceta hacia arriba da órdenes a Rufo; mantenerla a la izquierda abre mensajes y gestos.
- **Voces.** «¡Reagrupaos!» no se entendía en casi ninguna voz. Ahora dicen «¡Venid todos aquí!», y el texto en pantalla no cambia.

## 27 de diciembre, segunda tanda

- **Morir.** Tu mochila se queda con el cuerpo y los zombies van a comérselo. Aguanta 40, 35 o 30 segundos según la dificultad, y 15 más con el dormitorio. El tiempo y el sitio salen en la pantalla y en el mapa de todos, también del que ha muerto. Antes se perdía el 30 % del material sin más.
- **Armas al morir.** En Fácil no se pierden. En Normal tampoco si juegas solo, porque nadie puede ir a por ellas mientras reapareces. En grupo y en Difícil, sí. El arma inicial y las cosas de las misiones no se pierden nunca.
- **La mochila de otro.** Quien la recoge no se queda con nada: la lleva encima y se devuelve sola al acercarse a su dueño. Solo se puede abrir si el dueño ya no está en la partida.
- **Soltar.** Todo lo que se suelta junto va a una sola bolsa, que aguanta diez minutos. El material se elige en la barra de abajo de la mochila.
- **Trueque.** Cada superviviente ofrece tres tratos al día, distintos y con existencias limitadas para todo el grupo. Se paga también con lo del almacén.
- **Platos.** Seis, uno por cada mezcla de dos ingredientes, para que se aprendan solos. Solo cuenta la ventaja del último que se come. Los «platos calientes» de partidas viejas siguen valiendo.
- **Pesca en barca.** El peso depende de la distancia a la orilla. A partir de 8 kilos hay que tirar varias veces, siempre con el mismo gesto. La barca tiene que estar parada, y se pesca con el botón del poder, que dentro de un vehículo no se usaba.
- **Segunda parte.** Seis pasos seguidos. Al principio era en la ciudad; desde el 28 de diciembre es en una isla (más abajo).
- **Lo que se repite si caéis.** La defensa de la máquina y la batalla del estadio empiezan de nuevo. Lo demás se conserva.
- **La doctora.** No puede morir: solo te sigue. Perder una escolta larga por un despiste no era divertido. Tiene voz; por la radio suena filtrada.
- **Paciente Cero.** Salta (con aviso rojo en el suelo), da zarpazos y grita para llamar a otros. El helicóptero no baja mientras siga vivo.

## 27 y 28 de diciembre: la ciudad, tercera tanda

- **El borde de la ciudad.** Nunca es una pared invisible: muro militar al oeste, torres derrumbadas al norte, autopista hundida al sur, contenedores al nordeste, presa en el río y una barrera flotante con minas en el mar. En el aire, una tormenta de ceniza empuja hacia dentro.
- **Coche por las ruinas.** Los montones de escombros y las torres caídas se pueden subir conduciendo.
- **«Dónde hay».** Está en el manual, y sale una línea al elegir algo en la mochila o en Fabricar. Los datos se sacan de las cajas de verdad con `tools/test/donde.ts`, así que no se quedan viejos.
- **Rascacielos.** Un montacargas por fuera en vez de escaleras de 40 pisos. Arriba, premio y, en cuatro, un arma única. Con paracaídas se baja deprisa.
- **Armas únicas.** Diez, cada una en un sitio distinto. Solo hay una de cada, y nunca hace falta para avanzar.
- **Helicóptero.** Averiado y sin gasolina: cuesta 12 de metal, 6 piezas y encontrar combustible. No está en «Último en pie» ni en «Contrarreloj», porque los rompería.
- **Nidos.** Romperlos baja el número de zombies de la ciudad un 6 % cada uno. Así, limpiar tiene efecto.
- **Historia de cada personaje.** Tres sitios y alguien que conocía. Es opcional y da el arma única «Trueno».
- **Finales.** Son cuatro, y la pantalla del final da una pista de otro que no se ha visto.
- **Rufo.** Con una mochila lleva material al refugio él solo. Tarda más cuanto más lejos esté, y mientras tanto no te acompaña.
- **Apodos.** Cada mañana, cada uno recibe uno distinto según lo que hizo. Los que podrían molestar («Sueño profundo») son de broma, sin insultar.
- **Cámara lenta.** Solo es de imagen: el juego no se frena, porque con amigos no puede.
- **Escondite.** Sin zombies y sin armas, para que se entienda en un minuto. Los objetos de adorno usan los mismos modelos que los disfraces. Golpear un objeto de verdad cuesta 2 segundos, para que no valga romperlo todo. A quien encuentran pasa a buscar: nadie se queda mirando.
- **Saqueadores.** Disparan peor que un zombie muerde: hay tiempo para cubrirse. Desde el primer día completo salen patrullas cada 5 o 7 minutos, solo de día. Una de cada tres va a robar al almacén, y avisa. Si caen, devuelven lo robado.
- **Voces de los saqueadores.** Hechas con el mismo programa que las demás.

## 28 de diciembre: la isla

- **Otro mapa.** Mide lo mismo que la ciudad, 800 por 800 metros. Solo se descarga al llegar (unos 8 MB) y la escena del barco tapa la espera.
- **El abordaje.** Dura unos 34 segundos y se puede saltar. Salen los personajes de verdad de cada jugador, con su ropa. Mientras la ves, nada te puede hacer daño; jugando solo, la partida se para.
- **Se pierde todo.** Las armas y la mochila se las quedan los saqueadores, y se recuperan en su poblado. El nivel, las ventajas y las obras del refugio se conservan. Se empieza con los puños, y por la playa hay cajas con lo básico.
- **La playa es tranquila.** Hasta que te alejas 75 metros casi no aparecen zombies, para que dé tiempo a entender qué ha pasado.
- **El refugio.** Es un ferry varado, con las mismas mesas, almacén, radio y patio que el de la ciudad. Así no hay que aprender nada nuevo.
- **Marea.** De día, el mar está 2 metros más bajo. Al anochecer sube, tapa las pasarelas bajas y los zombies salen del agua. Las altas y las tirolinas siguen sirviendo.
- **Nadar.** No se puede disparar en el agua. Se sale por la arena o por una rampa. Bajo el agua sin aire se aguantan 5 segundos.
- **El borde.** Arrecife con olas, barcos hundidos y minas. Más allá, una corriente empuja hacia la bahía, también a las lanchas. Nunca es una pared invisible.
- **Encargos e historia en la isla.** Los rescatados tienen cinco encargos nuevos y cada personaje sigue su historia en la isla con tres pistas más. Las ventajas ganadas en la ciudad se conservan. La historia da 10 de vida máxima y un lote de cosas; si aún no se tiene el arma «Trueno», también la da. Se activa al hablar por la radio del ferry, para no mezclarla con el principio.
- **Partidas antiguas de la segunda parte.** Si la doctora ya estaba a salvo, la partida sigue en el ferry de la isla con el mismo capítulo, las muestras, la vacuna y las armas. Si no, empieza en la playa.
- **Defensa del laboratorio.** Los zombies salen de rincones del propio barco desde los que se llega andando a la máquina, a unos 17 m y donde no se mira. Si quedan menos de dos, la siguiente oleada se adelanta. Se mide con `tools/test/laboratorio.ts`.
- **Partidas viejas de la segunda parte.** Pasan solas a la isla, al principio del primer paso.
- **Barcos.** Chapa pintada con chorretones de óxido, dibujada por el propio juego, sin texturas nuevas que descargar.
- **Sonidos del mar, la cascada, la selva y la tos.** Hechos con `tools/sonidos_isla.py` a partir de ruido filtrado, sin grabaciones de nadie.

## 30 de diciembre: entrar en la sala

- **Al entrar se empieza de cero.** El juego recordaba el coche de la partida anterior y metía al jugador en un coche que ya no existía. Ahora cada entrada borra todo lo que quedaba de la anterior.
- **Cortes de conexión en el coche.** Si se corta la conexión y se vuelve antes de 45 segundos, el jugador vuelve a su mismo asiento, si sigue libre.
- **Entrar con el código a una partida empezada.** Primero se ve la sala, para elegir personaje, y se pulsa «Entrar en la partida». En «Último en pie» y «Escondite» se espera a la siguiente, porque entrar a mitad no sería justo. El código se ve en el menú del juego.

## 30 de diciembre: ropa, mochilas y barco

- **Conjuntos ya combinados.** Diego eligió conjuntos hechos, de estilo realista y táctico. Hay seis por personaje, además de la ropa original, que no cambia. Cada uno tiñe por separado la parte de arriba, el chaleco, el pantalón y el casco, y conserva arrugas, costuras y cuadros.
- **Sin niveles.** Toda la ropa se puede usar desde el principio. Los niveles siguen dando ventajas.
- **Cada personaje recuerda su ropa.** Al cambiar de personaje no se pierde lo elegido.
- **Cuatro mochilas.** Excursión, militar, urbana y bandolera. Van a la medida de cada cuerpo, con sus correas. Son solo de aspecto.
- **Accesorios.** Quien ya lleva casco o gorro no puede ponerse otro encima. Nadia lleva visera y solo le cabe un pañuelo al cuello.
- **El robo.** En la lancha está la mochila de cada jugador. Los saqueadores se la llevan puesta y no se vuelve a ver hasta recuperarla en el poblado.
- **Leo.** Se llamaba Leo pero salía con el cuerpo de Alba. Ahora tiene cuerpo de hombre.
- **De pie.** Las piernas van menos abiertas cuando el personaje está quieto.
- **Texto de girar el personaje.** Quitado de la sala. Se sigue pudiendo girar arrastrando.

## 30 de diciembre: espalda, zombies con ropa, cortes, armario y coches

- **Fuera el extintor, la guitarra y el peluche.** En su lugar: hacha y cuerda, escudo antidisturbios y radio militar. Se quedan la katana y la señal de stop, hechas de nuevo y con su correa cruzada por el pecho.
- **Señal de stop.** Por detrás parpadeaba porque tenía dos caras en el mismo sitio. Ahora la parte de atrás es chapa gris, con dos barras y tornillos.
- **Carcaj.** No se elige: sale solo al usar el arco. Si la espalda está libre va ahí, y si no, en la cadera.
- **Ojos.** Los dibuja el juego: blanco, iris del color de cada personaje, pupila y brillo. Antes tenían una sombra pintada encima.
- **Zombies con ropa variada.** Cada uno sale con colores distintos en la camisa y el pantalón, sin modelos nuevos ni más piezas que dibujar.
- **Cortar.** Solo con cuchillo, machete, hacha o espada, y solo a los caminantes y los corredores. Sin un brazo pegan más flojo. Sin una pierna se arrastran despacio, no trepan y no entran por las ventanas.
- **Puertas.** Un toque, aunque sea lento, siempre abre o cierra. Atrancar es mantener 1,2 segundos, y el aviso de mantener no sale hasta pasado un momento. Si estás mirando la puerta, va antes que lo que haya detrás.
- **Armario del refugio.** Está al lado de la puerta grande, en la ciudad y en el ferry. Es la misma ropa que en la sala, y los demás ven el cambio al momento. El poder no se cambia ahí.
- **Coches.** El blindaje, el motor y el depósito ya existían. Se han añadido la pala con pinchos, las rejas, las ruedas de campo y los focos, con tres niveles cada uno, y se ven en el coche. Se ponen en el taller de la ciudad o en el garaje del refugio. Las motos solo llevan ruedas, motor y depósito.
- **Versión del juego en grupo.** Sube a la 7. Quien tenga abierta la página vieja recibe el aviso de cerrarla y abrirla otra vez.
- **Botón de actualizar en el móvil y en la web.** Al abrir el juego, y al volver a él, se compara lo que se está usando con lo último que hay en el servidor. Si no coincide, sale «Hay una versión nueva» con un botón, igual que en el programa de Windows. Si el juego está descargado, dice cuántos MB va a bajar. Solo sale en la portada, nunca en mitad de una partida.

## 1 de enero: menús, avisos, reaparición, mochila y vida propia

- **Fichas que no se veían enteras.** En las armas, el botón «Equipar» quedaba hasta 28 píxeles por debajo del borde, y en «Dónde hay» se perdía la última fila. Ahora cada ficha encoge la letra lo justo para que quepa todo, botones incluidos (`encaja`, en `src/client/menus.ts`). En pantallas muy bajas, las listas del manual se parten en dos columnas para no dejar la letra diminuta. Con la mochila a rebosar, las casillas se deslizan con el dedo.
- **Avisos.** Van arriba del todo, en el hueco de la hora, con letra más pequeña. «Noche superada», los logros, los niveles y los retos ocupan una o dos líneas. Las cartas y los avisos de jefe, con zombies encima, solo enseñan el título, y el resto sale cuando pasa el peligro.
- **Avisos rojos.** «Te han mordido» o «¡El motor arde!» no se veían nunca: se ocultaban a la vez que la barra de vida del jefe, porque compartían nombre.
- **Mi vida.** La barra propia estaba siempre llena por lo mismo: el juego movía la del jefe en su lugar. Ahora baja, se ve «60/115» y parpadea cuando queda poca.
- **Reaparecer.** En la sala grande del refugio, en diez sitios comprobados uno a uno en la ciudad y en la isla. Si hay algo construido encima o alguien en el sitio, se usa otro. El principio de la partida sigue siendo en la puerta.
- **Mochila.** Aguanta minuto y medio en las tres dificultades, y el tiempo empieza cuando su dueño reaparece. El dormitorio sigue dando 15 segundos más.

## 2 de enero: equipar un arma

- **Equipar no parecía hacer nada.** El arma cambiaba de sitio, pero en la mano seguía la de antes, aunque ya estuviera guardada. Ahora la que se equipa pasa a la mano. Si se llevaba un arma de fuego en la mano, sustituye a esa. El botón «Equipar» sale también en la pestaña Mochila.
