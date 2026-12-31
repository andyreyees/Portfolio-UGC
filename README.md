# Portafolio UGC · Andy Reyes

Página estática, solo HTML, CSS y JS. No hay nada que instalar.

Para verla en VS Code: abrir la carpeta, instalar la extensión Live Server y darle clic derecho a `index.html` > Open with Live Server. Hay que verla así y no abriendo el archivo con doble clic, porque los videos de YouTube no cargan desde `file://`.

## Carpetas

- `index.html`: la estructura y los textos que casi nunca cambian (aquí está la bio)
- `css/styles.css`: todo el diseño
- `js/data.js`: videos, números, marcas y contactos (casi siempre solo toco este)
- `js/main.js`: arma las secciones, el reproductor, los filtros y las animaciones
- `assets/img/`: mi foto, el PNG sin fondo, el favicon, `thumbs/` y `logos/`
- `assets/video/`: videos míos en mp4

## Para agregar cosas

**Mi foto sin fondo.** Guardarla como `assets/img/andy-png.png`. Mejor vertical, de la cintura o del pecho para arriba. Mientras no esté se ve un aviso.

**Videos.** Pegar el link o la ruta en `url` dentro de data.js y se reproduce dentro de la página. Sirve un mp4 mío (`assets/video/vlog-1.mp4`), YouTube, TikTok, Instagram o Google Drive.

**Miniaturas.** Guardarlas en `assets/img/thumbs/` con el nombre de la categoría y el número: `vlogs-1.jpg`, `universidad-2.jpg`, `comida-3.jpg`, etc. Verticales 9:16 y livianas. Si el video es un mp4 mío y no hay miniatura, se usa su primer cuadro.

**Un video más en una categoría.** Copiar una línea de `videos`; la miniatura sería, por ejemplo, `vlogs-4.jpg`.

**Números.** Llenar `numeros` en data.js y aparece la franja amarilla. Si está vacío no se ve.

**Íconos.** Son de pixel y están dibujados en el sprite al inicio de `index.html` (no hay emojis ni librerías). Se usan con el nombre: `icono: "pizza"` en data.js. Hay: bolt, camara, mic, caja, telefono, laptop, pizza, ticket, lata, video, gamepad, floppy, chispa, play, insta, nota, yt, sobre, chat.

**Marcas.** Copiar una línea de `marcas`. El logo va en `assets/img/logos/` y su ruta en `logo`.

## Pendiente

- Mi PNG sin fondo
- Links y miniaturas de los videos
- Números (seguidores, vistas)
- Logos, con permiso de cada marca
- Imagen para compartir el link (1200×630) y descomentar la línea `og:image` en index.html
- Publicarla: GitHub Pages o Netlify (en Netlify se arrastra la carpeta)
