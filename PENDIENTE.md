# Pendiente

Cosas que no se han podido hacer o comprobar sin Diego.

## Hace falta una persona o aparatos reales

- **Voz con micrófonos y altavoces de verdad.** La conexión, el volumen según la distancia, las paredes, los silencios y la reconexión se probaron con 8 navegadores y micrófonos simulados. Falta comprobar el eco y el ruido con cascos y altavoces reales, y en redes móviles.
- **Móviles reales.** Los controles táctiles se probaron con toques simulados a tamaño de móvil en Chrome. No se ha podido probar en un iPhone con Safari ni medir la velocidad en un Android.
- **Fotogramas por segundo con el juego a la vista.** El tiempo de dibujo ya está medido en el PC de Diego, pero con la ventana oculta el navegador limita los fotogramas. En Ajustes, «Mostrar FPS» enseña los fotogramas por segundo y la resolución.
- **Mando.** Está programado con la distribución estándar, pero no se ha probado con uno físico.

- **Programa de Windows en un PC normal.** Se ha instalado y abierto en un Windows de GitHub, que no tiene tarjeta gráfica. Falta verlo en un ordenador de verdad: velocidad, mando y sonido.

## Permisos que no se dieron

- **Carpeta en el PC.** El permiso para Documentos y para el Escritorio salió rechazado. El código está en GitHub y en el ZIP.

## Opcional

- **Servidor siempre encendido.** El plan gratuito de Render se duerme tras 15 minutos sin nadie, y la primera conexión tarda cerca de un minuto. Quitarlo cuesta dinero, así que se ha dejado así.
- **Servidor TURN propio** para la voz. No hace falta: si la conexión directa falla, la voz va por el servidor del juego.
- **Que la web se actualice sola.** El servicio de Render se creó con la dirección pública del repositorio, y así Render no actualiza solo. Diego puede arreglarlo una vez, gratis: en Render, Account Settings, Account Security, Git Deployment Credentials, «Add credential», GitHub. Después, en el servicio, Settings, Build & Deploy: elegir su cuenta como credencial de Git y dejar Auto-Deploy en «On Commit».
- **Límite de datos de Render.** El plan gratuito incluye 5 GB al mes. Entrar en la web y empezar gasta de 32 a 47 MB por persona, y jugar en grupo unos 23 MB por persona y hora. Propuesto a Diego: poner la web en GitHub Pages y reducir los datos del juego en grupo.
- **Texto de «Así se juega» en «Último en pie».** Sale el de Supervivencia. Hay que ponerle el suyo.
- **Último en pie con muchas personas.** Probado con dos navegadores y con rivales del ordenador. Falta ver si el daño, el tamaño de la zona y los tiempos quedan bien con amigos de verdad.
