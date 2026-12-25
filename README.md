# Apocalipsis Zombie

Juego 3D cooperativo de supervivencia zombie en una ciudad en ruinas. Se juega en el navegador, sin instalar nada, solo o con hasta 9 amigos.

**Jugar: <https://apocalipsis-zombie-f9g5.onrender.com>**

El servidor es gratuito y se duerme cuando nadie juega. Si tarda en abrir la primera vez, espera un minuto.

![Ciudad](capturas/humo.jpg)

| | |
| --- | --- |
| ![Vestíbulo](capturas/vestibulo.jpg) | ![Móvil](capturas/movil.jpg) |
| ![Azotea](capturas/azotea.jpg) | ![Puerto](capturas/puerto.jpg) |

## Cómo se juega

De día saqueas edificios y haces misiones. De noche defiendes el refugio. Hay dos modos:

- **Historia: escapar de la ciudad.** Repara la antena de la torre inclinada, trae medicinas del hospital, enciende el generador del metro y reúne gasolina en el puerto. Luego llama a la lancha y aguanta la última noche.
- **Supervivencia: refugio sin fin.** Noches cada vez más duras hasta que caigáis. Se guarda el récord.

Para jugar con amigos: «Jugar con amigos», crea una sala y comparte el enlace o el código de 4 letras.

| Acción | Teclado y ratón | Móvil |
| --- | --- | --- |
| Moverse y mirar | WASD y ratón | Pulgar izquierdo y derecho |
| Correr | Mayús | Empujar la palanca más allá del borde |
| Saltar, agacharse, rodar | Espacio, C, X | Botones |
| Disparar o golpear, apuntar | Clic, clic derecho | Botones |
| Recargar | R | Botón |
| Usar, registrar, reparar | Mantener E | Mantener «Usar» |
| Habilidad del personaje | Q | «Poder» |
| Linterna, cóctel, curarse | F, G, H | Botones |
| Construir, inventario, mapa | B, Tab, M | «Obra», «Bolsa», tocar el minimapa |
| Hablar (si eliges «pulsar para hablar») | V | «Voz» |
| Mensajes rápidos, marcar un punto | T, Z o rueda | «Avisar», tocar el mapa |
| Cambiar de arma | 1, 2, 3 o rueda | «Arma» |

Las teclas se cambian en Ajustes. También funciona un mando estándar.

## Ejecutarlo en tu ordenador

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
git clone https://github.com/Diego-Parra08/apocalipsis-zombie
cd apocalipsis-zombie
npm start
```

Abre <http://localhost:8080>. No hace falta instalar nada más: la carpeta `deploy/` lleva el juego ya preparado.

## Cambiar cosas

```bash
npm install
npm run restaurar   # descomprime la ciudad en public/w
npm run dev         # juego en http://localhost:5173 (en solitario)
npm run build       # vuelve a preparar deploy/
```

| Carpeta | Qué hay |
| --- | --- |
| `src/shared` | Reglas del juego, zombies, choques y datos de armas y personajes |
| `src/client` | Gráficos, sonido, controles, menús y voz |
| `src/server` | Servidor de salas |
| `tools/world` | Generador de la ciudad |
| `tools/test` | Pruebas automáticas |
| `deploy` | Lo que se publica |

## Publicar una versión nueva en Render

1. Ejecuta `npm run build`, haz *commit* y *push*.
2. Entra en [dashboard.render.com](https://dashboard.render.com), abre `apocalipsis-zombie` y pulsa **Manual Deploy → Deploy latest commit**.

Si algún día hay que crear el servicio desde cero: *New → Web Service → Public Git Repository*, pega la dirección de este repositorio, *Build Command* `npm run render-build`, *Start Command* `npm start`, plan **Free**.

## Pruebas

| Prueba | Orden |
| --- | --- |
| Historia completa con jugador automático | `npm run prueba:historia` |
| 10 noches de supervivencia | `npm run prueba:noches` |
| 10 jugadores, desconexión y reconexión | `npm run prueba:multi` (con `npm start` abierto) |

Más información: [DECISIONES.md](DECISIONES.md), [PENDIENTE.md](PENDIENTE.md), [PROGRESO.md](PROGRESO.md) y [CREDITOS.md](CREDITOS.md).
