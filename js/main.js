// Arma las secciones con lo que hay en data.js, reproduce los videos
// y le da vida a la página (filtros, menú, animaciones).

const $ = (selector) => document.querySelector(selector);
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function crear(etiqueta, clase, texto) {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  if (texto) nodo.textContent = texto;
  return nodo;
}

// Ícono de pixel del sprite que está en el index.html (ej: icono("play"))
function icono(nombre) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "ico");
  svg.setAttribute("aria-hidden", "true");
  const uso = document.createElementNS("http://www.w3.org/2000/svg", "use");
  uso.setAttribute("href", "#i-" + nombre);
  svg.append(uso);
  return svg;
}

// Un link externo se abre en otra pestaña; mailto: y tel: se abren normal.
function ponerLink(nodo, url) {
  nodo.href = url;
  if (url.startsWith("http")) {
    nodo.target = "_blank";
    nodo.rel = "noopener noreferrer";
  }
}

/* ---------- Videos: qué tipo de link es ---------- */

// Devuelve cómo reproducirlo dentro de la página, o null si no se puede.
function leerVideo(url, formato) {
  if (!url) return null;

  // un archivo mío (mp4, webm...) o una ruta que no es http
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url) || !/^https?:\/\//i.test(url)) {
    return { tipo: "archivo", src: url, formato: formato || "vertical" };
  }

  let m;

  if (/youtube\.com|youtu\.be/.test(url)) {
    m = url.match(/youtu\.be\/([\w-]{6,})/)
     || url.match(/[?&]v=([\w-]{6,})/)
     || url.match(/youtube\.com\/(?:shorts|embed|live)\/([\w-]{6,})/);
    if (m) {
      const esShort = url.includes("/shorts/");
      return {
        tipo: "iframe",
        src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1`,
        formato: formato || (esShort ? "vertical" : "horizontal")
      };
    }
  }

  m = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (m) return { tipo: "iframe", src: `https://www.tiktok.com/embed/v2/${m[1]}`, formato: "vertical" };

  m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/);
  if (m) {
    const clase = m[1] === "reels" ? "reel" : m[1];
    return { tipo: "iframe", src: `https://www.instagram.com/${clase}/${m[2]}/embed`, formato: "vertical" };
  }

  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return { tipo: "iframe", src: `https://drive.google.com/file/d/${m[1]}/preview`, formato: formato || "vertical" };

  return null;
}

/* ---------- Reproductor ---------- */

const visor = $("#visor");
const caja = $("#visor-caja");
const botonPrev = $("#visor-prev");
const botonNext = $("#visor-next");
let cola = [];
let actual = 0;

function mostrarVideo() {
  const v = cola[actual];
  caja.replaceChildren();
  visor.dataset.formato = v.info.formato;

  if (v.info.tipo === "archivo") {
    const video = crear("video");
    video.src = v.info.src;
    video.controls = true;
    video.autoplay = true;
    video.setAttribute("playsinline", "");
    caja.append(video);
  } else {
    const marco = crear("iframe");
    marco.src = v.info.src;
    marco.title = v.categoria;
    marco.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    marco.allowFullscreen = true;
    marco.referrerPolicy = "strict-origin-when-cross-origin";
    caja.append(marco);
  }

  $("#visor-titulo").textContent = `${v.categoria} · ${actual + 1} de ${cola.length}`;
  botonPrev.hidden = cola.length < 2;
  botonNext.hidden = cola.length < 2;
}

function abrirVisor(videos, indice) {
  cola = videos;
  actual = indice;
  mostrarVideo();
  if (!visor.open) visor.showModal();
}

function moverVideo(paso) {
  actual = (actual + paso + cola.length) % cola.length;
  mostrarVideo();
}

$("#visor-cerrar").addEventListener("click", () => visor.close());
botonPrev.addEventListener("click", () => moverVideo(-1));
botonNext.addEventListener("click", () => moverVideo(1));
// al cerrar se vacía la caja, así el video deja de sonar
visor.addEventListener("close", () => caja.replaceChildren());
// clic en lo oscuro de afuera = cerrar
visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
visor.addEventListener("keydown", (e) => {
  if (cola.length < 2) return;
  if (e.key === "ArrowLeft") moverVideo(-1);
  if (e.key === "ArrowRight") moverVideo(1);
});

/* ---------- Sección de videos ---------- */

// Busca la miniatura por nombre. Si no hay, usa el primer cuadro del video
// (solo si es un archivo mío) o se queda el ícono.
function ponerMiniatura(link, slug, numero, info) {
  const base = `assets/img/thumbs/${slug}-${numero}`;
  const formatos = [".jpg", ".png", ".webp"];
  let intento = 0;

  const img = crear("img");
  img.alt = "";
  img.loading = "lazy";

  img.onload = () => link.classList.add("has-image");
  img.onerror = () => {
    intento++;
    if (intento < formatos.length) {
      img.src = base + formatos[intento];
      return;
    }
    img.remove();
    if (info && info.tipo === "archivo") {
      const previo = crear("video");
      previo.src = info.src + "#t=0.5";
      previo.muted = true;
      previo.preload = "metadata";
      previo.setAttribute("playsinline", "");
      previo.onloadeddata = () => link.classList.add("has-image");
      link.prepend(previo);
    }
  };

  img.src = base + formatos[0];
  link.append(img);
}

function pintarVideos() {
  const grid = $("#category-grid");
  const articulos = [];

  DATOS.categorias.forEach((cat) => {
    const tarjeta = crear("article", "category");
    tarjeta.dataset.slug = cat.slug;

    const titulo = crear("div", "category-head");
    const marca = crear("span", "category-icon");
    marca.setAttribute("aria-hidden", "true");
    marca.append(icono(cat.icono));
    titulo.append(crear("h3", "", cat.nombre), marca);

    const fila = crear("div", "thumb-row");

    // los que se pueden reproducir aquí mismo, para pasar de uno a otro
    const reproducibles = cat.videos
      .map((v) => ({ info: leerVideo(v.url, v.formato), categoria: cat.nombre }))
      .filter((v) => v.info);
    let contador = 0;

    cat.videos.forEach((video, i) => {
      const info = leerVideo(video.url, video.formato);
      let link;

      if (info) {
        link = crear("button", "video-thumb");
        link.type = "button";
        link.setAttribute("aria-label", `Reproducir ${cat.nombre}, video ${i + 1}`);
        const posicion = contador++;
        link.addEventListener("click", () => abrirVisor(reproducibles, posicion));
      } else if (video.url) {
        link = crear("a", "video-thumb");
        ponerLink(link, video.url);
        link.setAttribute("aria-label", `${cat.nombre}, video ${i + 1}`);
      } else {
        link = crear("div", "video-thumb");
      }

      const figura = crear("span", "thumb-icono");
      figura.setAttribute("aria-hidden", "true");
      figura.append(icono(video.icono || cat.icono));
      link.append(figura);

      ponerMiniatura(link, cat.slug, i + 1, info);

      const play = crear("span", "play-mark");
      play.setAttribute("aria-hidden", "true");
      play.append(icono("play"));
      link.append(play, crear("span", "thumb-label", info ? "VER VIDEO" : "VER VIDEO →"));

      fila.append(link);
    });

    tarjeta.append(titulo, fila);
    grid.append(tarjeta);
    articulos.push(tarjeta);
  });

  pintarFiltros(grid, articulos);
}

// Botones para ver una sola categoría o todas
function pintarFiltros(grid, articulos) {
  const contenedor = $("#filtros");
  const opciones = [{ nombre: "Todos", slug: "todos" }, ...DATOS.categorias];

  opciones.forEach((op, i) => {
    const boton = crear("button", "filtro", op.nombre);
    boton.type = "button";
    boton.setAttribute("aria-pressed", String(i === 0));

    boton.addEventListener("click", () => {
      contenedor.querySelectorAll(".filtro").forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
      grid.classList.toggle("una", op.slug !== "todos");
      articulos.forEach((a) => { a.hidden = op.slug !== "todos" && a.dataset.slug !== op.slug; });
    });

    contenedor.append(boton);
  });
}

/* ---------- Números ---------- */

function pintarNumeros() {
  if (!DATOS.numeros.length) return;

  const grid = $("#numeros-grid");
  DATOS.numeros.forEach((n) => {
    const caja = crear("div", "numero");
    const cifra = crear("strong");
    const valor = crear("span");
    valor.dataset.valor = n.valor;
    valor.textContent = menosMovimiento ? n.valor : "0";
    cifra.append(valor, document.createTextNode(n.sufijo || ""));
    caja.append(cifra, crear("span", "", n.etiqueta));
    grid.append(caja);
  });

  $("#numeros").hidden = false;

  if (menosMovimiento) return;

  // la cifra sube de 0 al número cuando se ve en pantalla
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      observador.unobserve(e.target);
      const meta = Number(e.target.dataset.valor);
      const inicio = performance.now();
      const duracion = 1300;
      (function paso(ahora) {
        const t = Math.min((ahora - inicio) / duracion, 1);
        e.target.textContent = Math.round(meta * (1 - Math.pow(1 - t, 3)));
        if (t < 1) requestAnimationFrame(paso);
      })(inicio);
    });
  }, { threshold: 0.6 });

  grid.querySelectorAll("[data-valor]").forEach((el) => observador.observe(el));
}

/* ---------- Marcas y contacto ---------- */

function pintarMarcas() {
  const grid = $("#brands-grid");

  DATOS.marcas.forEach((marca) => {
    const tarjeta = crear("article", "brand-card outline-card");
    const espacio = crear("div", "logo-space");

    if (marca.logo) {
      const img = crear("img");
      img.src = marca.logo;
      img.alt = `Logo de ${marca.nombre}`;
      img.loading = "lazy";
      espacio.classList.add("has-logo");
      espacio.append(img);
    } else {
      espacio.textContent = "ESPACIO PARA LOGO";
    }

    tarjeta.append(espacio, crear("h3", "", marca.nombre));
    grid.append(tarjeta);
  });
}

function pintarContacto() {
  const grid = $("#contact-grid");

  DATOS.contacto.forEach((c) => {
    const link = crear(c.url ? "a" : "div", "contact-link");
    if (c.url) ponerLink(link, c.url);

    const figura = crear("span", "contact-icon");
    figura.setAttribute("aria-hidden", "true");
    figura.append(icono(c.icono));
    link.append(figura, crear("span", "", c.nombre), crear("span", "arrow", "→"));
    grid.append(link);
  });
}

/* ---------- Menú, secciones activas y animaciones ---------- */

function menuCelular() {
  const boton = $("#menu-toggle");
  const menu = $("#main-nav");

  function abrir(si) {
    menu.classList.toggle("open", si);
    boton.setAttribute("aria-expanded", si);
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
  }

  boton.addEventListener("click", () => abrir(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => abrir(false)));
}

// Marca en el menú la sección que se está viendo
function seccionActiva() {
  const enlaces = document.querySelectorAll("#main-nav a");
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      enlaces.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main section[id]").forEach((s) => observador.observe(s));
}

// Las tarjetas y títulos aparecen al hacer scroll
function animarAlScroll() {
  if (menosMovimiento) return;

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      observador.unobserve(e.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section-title, .character-window, .ugc-card, .category, .service-card, .brand-card, .numero")
    .forEach((el) => { el.classList.add("reveal"); observador.observe(el); });
}

// Si el PNG existe se muestra; si no, queda el aviso
function fotoPerfil() {
  const tile = $("#avatar");
  const img = tile.querySelector(".avatar-foto");
  img.addEventListener("load", () => tile.classList.add("tiene-foto"));
  img.addEventListener("error", () => img.remove());
  if (img.complete && img.naturalWidth) tile.classList.add("tiene-foto");
}

// Datos para Google: quién soy y dónde encontrarme
function datosParaBuscadores() {
  const redes = DATOS.contacto.map((c) => c.url).filter((u) => u.startsWith("http"));
  const script = crear("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Andy Reyes",
    jobTitle: "Creador de contenido UGC",
    address: { "@type": "PostalAddress", addressLocality: "San José", addressCountry: "CR" },
    sameAs: redes
  });
  document.head.append(script);
}

pintarVideos();
pintarNumeros();
pintarMarcas();
pintarContacto();
menuCelular();
seccionActiva();
fotoPerfil();
datosParaBuscadores();
animarAlScroll();
