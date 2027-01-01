// Todo lo que cambia seguido vive aquí: videos, marcas, números y contacto.
// El HTML y main.js casi no hay que tocarlos.

const DATOS = {

  // ---------- VIDEOS ----------
  // En "url" va una de estas cosas y el video se reproduce dentro de la página:
  //   - un archivo mío:  "assets/video/vlog-1.mp4"
  //   - YouTube (normal o shorts):  "https://www.youtube.com/watch?v=XXXX"
  //   - TikTok:  "https://www.tiktok.com/@andy.reyyes/video/1234567890"
  //   - Instagram (reel o post):  "https://www.instagram.com/reel/XXXX/"
  //   - Google Drive:  "https://drive.google.com/file/d/XXXX/view"
  // Si es un link de otra cosa, se abre en otra pestaña. Sin url no pasa nada al tocarlo.
  //
  // Los videos de YouTube normales son horizontales; si alguno de mis archivos
  // también lo es, le agrego  formato: "horizontal"
  //
  // Cada categoría tiene un ícono de pixel (video, laptop, pizza, ticket, lata, caja).
  // Si un video necesita otro, le pongo  icono: "camara"  (hay: bolt, camara, mic, caja,
  // telefono, laptop, pizza, ticket, lata, video, gamepad, floppy, chispa).
  //
  // MINIATURAS: se buscan solas en assets/img/thumbs/ con el nombre <slug>-<número>
  // (vlogs-1.jpg, comida-2.jpg, etc). Sirve .jpg, .png o .webp.
  // Si no hay imagen y el video es un archivo mío, se usa su primer cuadro.
  // Si no, se queda el ícono.
  categorias: [
        {
      nombre: "MAXXX ENERGY", slug: "maxxx", icono: "lata",
      videos: [
        { url: "https://www.tiktok.com/@maxxxenergy/video/7690995379336170758?is_from_webapp=1&sender_device=pc&web_id=7698951332112287284" },
        { url: "https://www.tiktok.com/@andy.reyyes/video/7588720741026155787?is_from_webapp=1&sender_device=pc&web_id=7698951332112287284" },
        { url: "https://www.tiktok.com/@andy.reyyes/video/7557181742482869515?is_from_webapp=1&sender_device=pc&web_id=7698951332112287284" },
        { url: "https://www.instagram.com/p/DRkPQQxjnhl/" },
        { url: "https://www.instagram.com/p/DRkO1ZujsNZ/" },
        { url: "https://www.instagram.com/p/DSqVj43kqFR/" }
      ]
    },
    {
      nombre: "Experiencias y vlogs", slug: "vlogs", icono: "video",
      videos: [
        { url: "https://www.instagram.com/p/DeLDVBDgAYt/" },
        { url: "https://www.instagram.com/reel/DgrIc0UOtgk/" },
        { url: "https://www.instagram.com/reel/DgLyjd9AXjA/" },
        { url: "https://www.instagram.com/reel/DWkA0FBkthm/" },
        { url: "https://www.instagram.com/reel/Dg26g45Sns9/" },
        { url: "https://www.instagram.com/reel/DSlCRN5ktE3/" }
      ]
    },
    {
      nombre: "Universidad", slug: "universidad", icono: "laptop",
      videos: [
        { url: "https://www.instagram.com/p/DYLa5MHsZHO/" },
        { url: "https://www.instagram.com/p/Df7YQLZMdpD/" },
        { url: "https://www.instagram.com/p/DccTo_FupIC/" },
        { url: "https://www.instagram.com/p/DfAVQG5qRpu/" },
        { url: "https://www.instagram.com/p/Dbj_lxwOMIt/" },
        { url: "https://www.instagram.com/p/DhlFbbWB4EE/" }
      ]
    },
      {
      nombre: "Conciertos", slug: "conciertos", icono: "ticket",
      videos: [
        { url: "https://www.instagram.com/reel/DWct4NcDvxl/" },
        { url: "https://www.instagram.com/reel/DWPZgjUEuUq/" },
        { url: "https://www.instagram.com/reel/DW-IRviDlek/" },
        { url: "https://www.instagram.com/reel/DZS-7Mdq0b0/" },
        { url: "https://www.instagram.com/reel/DfQinHJur7V/" },
        { url: "https://www.instagram.com/reel/DQ2ZulqEoza/" }
      ]
    },
    {
      nombre: "Restaurantes y comida", slug: "comida", icono: "pizza",
      videos: [
        { url: "https://www.instagram.com/reel/DdDJP9SgJql/" },
        { url: "https://www.instagram.com/reel/Dfx0liRqFsY/" },
        { url: "https://www.instagram.com/reel/DgVtpk9ScQ5/" },
        //{ url: "" }

      ]
    },
      {
      nombre: "Unboxings", slug: "unboxings", icono: "caja",
      videos: [
        { url: "https://www.instagram.com/reel/DOhSnbVDi9V/" },
        { url: "https://www.instagram.com/reel/DV9zh4Rjs_P/" },
        { url: "https://www.instagram.com/reel/DhL9cefyvcN/" },
        //{ url: "" },
        //{ url: "" }
      ]
    },
      {
      nombre: "Humor", slug: "humor", icono: "chispa",
      videos: [
        { url: "https://www.instagram.com/p/DaegZhkO1c-/" },
        { url: "https://www.instagram.com/p/DgfWSJ2xogf/" },
        { url: "https://www.instagram.com/p/Dhlufnjya1p/" },
        { url: "https://www.instagram.com/p/DhoHWsCKa8Z/" }
      ]
    },
      {
      nombre: "GRWM", slug: "grwm", icono: "",
      videos: [
        { url: "https://www.tiktok.com/@andy.reyyes/video/7617573274595200276" },
        { url: "" }
      ]
    },
      {
      nombre: "Photoshoots", slug: "photoshoots", icono: "camara",
      videos: [
        { url: "https://www.instagram.com/p/DaMBUFUOFnJ/" },
        { url: "https://www.instagram.com/p/DbWx1qwOF1y/" }
      ]
    },
  ],

  // ---------- NÚMEROS ----------
  // A las marcas les importan. Si la lista está vacía, la franja no aparece.
  // Ejemplo (borrar las // para usarlo):
  //   { valor: 25, sufijo: "K", etiqueta: "seguidores en TikTok" },
  //   { valor: 100, sufijo: "K", etiqueta: "vistas en mi mejor video" },
  numeros: [],

  // ---------- MARCAS ----------
  // El logo es opcional: "assets/img/logos/maxxx.png".
  // Pedir permiso a cada marca antes de poner su logo.
  // Salen 5 por fila en compu, 3 en tablet y 2 en celular; las que agregue se acomodan solas.
  marcas: [
    { nombre: "Maxxx Energy",            logo: "assets/img/logos/maxxx.png" },
    { nombre: "Buenazo Bowls",           logo: "assets/img/logos/buenazo.png" },
    { nombre: "Central of Burgers",      logo: "assets/img/logos/central.png" },
    { nombre: "Centenario Pizza",        logo: "assets/img/logos/centenario.png" },
    { nombre: "ULACIT · Falcon Creator", logo: "assets/img/logos/ULACIT.png" },
    // { nombre: "Fanáticos Sport Bar", logo: "assets/img/logos/fanaticos.png" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
    // { nombre: "Marca",  logo: "" },
  ],


  // ---------- CONTACTO ----------
  contacto: [
    { nombre: "Instagram", icono: "insta", url: "https://www.instagram.com/andy.reyyes/" },
    { nombre: "TikTok",    icono: "nota", url: "https://www.tiktok.com/@andy.reyyes" },
    { nombre: "YouTube",   icono: "yt",  url: "https://www.youtube.com/@andyreyesg" },
    { nombre: "Correo",    icono: "sobre",  url: "mailto:andy.reyes.garcia1@gmail.com" },
    { nombre: "WhatsApp",  icono: "chat", url: "https://wa.me/qr/ZOOKVFELFYN5E1?s=p" }
  ]
};
