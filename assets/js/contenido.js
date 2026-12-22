/* =========================================================================
   CONTENIDO DEL SITIO
   Este es el único archivo que necesitás tocar para cambiar textos, links,
   fotos y proyectos. Todo lo marcado con  [COMPLETAR]  es provisorio.
   ========================================================================= */

window.SITIO = {

  nombre: "Fiorella Sabato",
  rol: "Diseñadora gráfica",

  links: {
    linkedin: "https://www.linkedin.com/in/fiorella-sabato/",
    behance:  "https://www.behance.net/fiorellasabato",
    instagram:"https://www.instagram.com/fiorellasabato_/",
    email:    ""                                               // [COMPLETAR] ej: "hola@tudominio.com"
  },

  /* ---- Contacto en "tinta invisible" (aparece en la pared con la lámpara prendida) ----
     Dejá un campo vacío "" para que no aparezca.                             */
  contacto: {
    email: "fiorellasabato@gmail.com",
    celular: "+54 11 6835 6665",            // al tocarlo abre WhatsApp
    behance: "https://www.behance.net/fiorellasabato"
  },

  /* ---- Notas que se escriben a máquina en la landing ---- */
  notas: {
    silla:   "Quien reclama el trono, hereda el peso de la corona.",
    cama:    "Acá duermen tres gatas:\nZira, Lenú y Lía.\nSi la cama está vacía, ya viene alguna.",
    florero: "Percibo en los detalles la sensación de algo entre líneas: el tacto sobre las hojas de un libro, el perfume de los jazmines al inicio de noviembre, el suave sube y baja del pecho del gato mientras duerme.",
  },

  /* ---- LAS GATAS ----
     Entran en este orden. Cada una abre su nota al hacerle clic.
     Lía todavía no tiene cuadros de animación: cuando estén, aparece sola.  */
  gatas: [
    { id: "zira", nombre: "Zira",
      nota: "Zira.\nAtigrada, algunos pecan diciendo que su pelaje es común.\nNada tiene de común la más seria de la casa: compañera incondicional, a veces mal humorada, pero siempre fiel.\nSi te mira fijo, no es nada personal." },
    { id: "lenu", nombre: "Lenú",
      nota: "Lenú.\nLa más chiquita de la casa, calicó de pelo corto.\nLa más loca, la más traviesa y la que más te habla.\nSi se escucha un ¡CRASH! de fondo... seguro fue ella." },
    { id: "lia", nombre: "Lía",
      nota: "Lía.\nLa primogénita, la elegante y reina de la casa.\nMimosa y cariñosa, pero ¡ojo! No la molestes demasiado." }
  ],

  /* ---- Etiquetas que aparecen al pasar el mouse por cada objeto ---- */
  etiquetas: {
    "marco-fios": "linkedin",
    "galeria":    "galería",
    "maquina":    "cv",
    "cuaderno":   "proyectos",
    "telefono":   "postfolio",
    "packaging":  "packaging",
    "instax":     "laboratorio",
    "lampara":    "luz",
    "silla":      "nota",
    "florero":    "nota"
  },

  /* ---- GALERÍA DE FOTOS (marco del pájaro) ----
     Las fotos van en assets/img/fotos/. Título y fecha salen del nombre del archivo;
     lugar y cámara quedan vacíos cuando no los sé: completalos si querés.   */
  fotos: [   // ordenadas de la más nueva a la más vieja. "chica" es la versión liviana para la grilla.
    // foto producto (sin fecha todavía)
    { src: "assets/img/fotos/producto-ositos.webp", chica: "assets/img/fotos/producto-ositos-chica.webp", titulo: "Ositos", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-cuentas.webp", chica: "assets/img/fotos/producto-cuentas-chica.webp", titulo: "Cuentas", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-correas.webp", chica: "assets/img/fotos/producto-correas-chica.webp", titulo: "Correas", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-football-stars.webp", chica: "assets/img/fotos/producto-football-stars-chica.webp", titulo: "Football Stars", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-vasos.webp", chica: "assets/img/fotos/producto-vasos-chica.webp", titulo: "Vasos", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-bolsas.webp", chica: "assets/img/fotos/producto-bolsas-chica.webp", titulo: "Bolsas", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-bolsa-vaso.webp", chica: "assets/img/fotos/producto-bolsa-vaso-chica.webp", titulo: "Bolsa y vaso", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-frutilla.webp", chica: "assets/img/fotos/producto-frutilla-chica.webp", titulo: "Frutilla", lugar: "", fecha: "", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/producto-dos-fundas.webp", chica: "assets/img/fotos/producto-dos-fundas-chica.webp", titulo: "Dos fundas", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-selfie.webp", chica: "assets/img/fotos/producto-selfie-chica.webp", titulo: "Selfie", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-la-foto.webp", chica: "assets/img/fotos/producto-la-foto-chica.webp", titulo: "La foto", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-flores.webp", chica: "assets/img/fotos/producto-flores-chica.webp", titulo: "Flores", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-al-sol.webp", chica: "assets/img/fotos/producto-al-sol-chica.webp", titulo: "Al sol", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-naranja.webp", chica: "assets/img/fotos/producto-naranja-chica.webp", titulo: "Naranja", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/producto-flor.webp", chica: "assets/img/fotos/producto-flor-chica.webp", titulo: "Flor", lugar: "", fecha: "", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/tucuman-2026-05-12.webp", chica: "assets/img/fotos/tucuman-2026-05-12-chica.webp", titulo: "Tucumán", lugar: "", fecha: "12.05.2026", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/lu-2026-01-31.webp", chica: "assets/img/fotos/lu-2026-01-31-chica.webp", titulo: "Lu", lugar: "", fecha: "31.01.2026", camara: "Nikon D3400", formato: "horizontal" },
    { src: "assets/img/fotos/lia-2021-11-09.webp", chica: "assets/img/fotos/lia-2021-11-09-chica.webp", titulo: "Lía", lugar: "", fecha: "09.11.2021", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/aron-2021-10-01-3.webp", chica: "assets/img/fotos/aron-2021-10-01-3-chica.webp", titulo: "Aron", lugar: "", fecha: "01.10.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/aron-2021-10-01-1.webp", chica: "assets/img/fotos/aron-2021-10-01-1-chica.webp", titulo: "Aron", lugar: "", fecha: "01.10.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/valen-2021-09-29.webp", chica: "assets/img/fotos/valen-2021-09-29-chica.webp", titulo: "Valen", lugar: "", fecha: "29.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/2021-09-15-8.webp", chica: "assets/img/fotos/2021-09-15-8-chica.webp", titulo: "Sin título", lugar: "", fecha: "15.09.2021", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/valen-2021-09-15-1.webp", chica: "assets/img/fotos/valen-2021-09-15-1-chica.webp", titulo: "Valen", lugar: "", fecha: "15.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/valen-2021-09-15-2.webp", chica: "assets/img/fotos/valen-2021-09-15-2-chica.webp", titulo: "Valen", lugar: "", fecha: "15.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/2021-09-15-3.webp", chica: "assets/img/fotos/2021-09-15-3-chica.webp", titulo: "Sin título", lugar: "", fecha: "15.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/valen-2021-09-15-5.webp", chica: "assets/img/fotos/valen-2021-09-15-5-chica.webp", titulo: "Valen", lugar: "", fecha: "15.09.2021", camara: "", formato: "vertical" },
    { src: "assets/img/fotos/2021-09-15-6.webp", chica: "assets/img/fotos/2021-09-15-6-chica.webp", titulo: "Sin título", lugar: "", fecha: "15.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/2021-09-15-7.webp", chica: "assets/img/fotos/2021-09-15-7-chica.webp", titulo: "Sin título", lugar: "", fecha: "15.09.2021", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/lia-2020-07-24.webp", chica: "assets/img/fotos/lia-2020-07-24-chica.webp", titulo: "Lía", lugar: "", fecha: "24.07.2020", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/florcha-2019-02-03-43.webp", chica: "assets/img/fotos/florcha-2019-02-03-43-chica.webp", titulo: "Florcha", lugar: "", fecha: "03.02.2019", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/florcha-2019-02-03-49.webp", chica: "assets/img/fotos/florcha-2019-02-03-49-chica.webp", titulo: "Florcha", lugar: "", fecha: "03.02.2019", camara: "", formato: "horizontal" },
    { src: "assets/img/fotos/florcha-2018-07-28.webp", chica: "assets/img/fotos/florcha-2018-07-28-chica.webp", titulo: "Florcha", lugar: "", fecha: "28.07.2018", camara: "", formato: "vertical" }
  ],
  fotosIntro: "Archivo personal de fotografía. Cosas que encuentro cuando no estoy buscando nada.",  // [COMPLETAR]
  fotosEnBlancoYNegro: true,   // true = se ven en B/N y toman color al pasar el mouse

  /* ---- WORKS (cuaderno) ----
     Cada título abre su propia página: proyecto.html#slug
     titulo = texto grande · detalle = texto chico · url = link a Behance
     portada: hoy viene de Behance; cuando guardes la imagen en assets/img/works/, poné esa ruta.
     texto: párrafos del proyecto · imagenes: rutas de las imágenes del proyecto       */
  /* ---- POSTFOLIO (teléfono) ----
     tipo: "historia" | "reel" (9:16) · "post" (se respeta la proporción original)
     imagenes: lista en orden — en un post es el carrusel; en historias, la seguidilla (se pasan solas)
     src: la portada que se ve en el disco (si no se pone, se usa la primera de imagenes)
     llegada: orden de llegada; dentro de cada año, el número más alto va primero. Lo nuevo lleva el máximo + 1.
     url: a dónde lleva "ir a la campaña" */
  postfolio: [
    { tipo: "post", imagenes: ["assets/img/postfolio/post-fundas-1.webp", "assets/img/postfolio/post-fundas-2.webp", "assets/img/postfolio/post-fundas-3.webp"], marca: "TUNE", campania: "A Summer Day · Fundas", anio: 2025, mes: 1, llegada: 8, url: "a-summer-day.html" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-indumentaria-1.webp", "assets/img/postfolio/post-indumentaria-2.webp", "assets/img/postfolio/post-indumentaria-3.webp", "assets/img/postfolio/post-indumentaria-4.webp", "assets/img/postfolio/post-indumentaria-5.webp"], marca: "TUNE", campania: "A Summer Day · Indumentaria", anio: 2025, mes: 1, llegada: 7, url: "a-summer-day.html" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-productos-carteras.webp", "assets/img/postfolio/historias-productos-medias.webp", "assets/img/postfolio/historias-productos-neceser.webp"], marca: "TUNE", campania: "A Summer Day · Productos", anio: 2025, mes: 1, llegada: 6, url: "a-summer-day.html" },
    { tipo: "reel", src: "assets/img/postfolio/reel-new-arrivals-fruit.webp", imagenes: ["assets/img/postfolio/reel-new-arrivals-fruit.mp4"], marca: "TUNE", campania: "New arrivals · Fruit", anio: 2025, mes: 1, llegada: 5, url: "a-summer-day.html" },
    { tipo: "reel", src: "assets/img/postfolio/reel-coleccion-la-angostura.webp", imagenes: ["assets/img/postfolio/reel-coleccion-la-angostura.mp4"], marca: "TUNE", campania: "Colección Fruit · La Angostura", anio: 2025, mes: 1, llegada: 4, url: "a-summer-day.html" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-be-exclusive-1.webp", "assets/img/postfolio/post-be-exclusive-2.webp", "assets/img/postfolio/post-be-exclusive-3.webp", "assets/img/postfolio/post-be-exclusive-4.webp", "assets/img/postfolio/post-be-exclusive-5.webp"], marca: "TUNE", campania: "Be Exclusive · Licencias originales", anio: 2025, llegada: 3, url: "#" },
    { tipo: "historia", src: "assets/img/postfolio/historias-be-exclusive-lacoste.webp", imagenes: ["assets/img/postfolio/historias-be-exclusive-video.mp4", "assets/img/postfolio/historias-be-exclusive-lacoste.webp", "assets/img/postfolio/historias-be-exclusive-1.webp", "assets/img/postfolio/historias-be-exclusive-2.webp", "assets/img/postfolio/historias-be-exclusive-3.webp"], marca: "TUNE", campania: "Be Exclusive · Licencias originales", mudo: true, anio: 2025, llegada: 2, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-be-valentine-1.webp", "assets/img/postfolio/historias-be-valentine-2.webp"], marca: "TUNE", campania: "Be Exclusive · Be Valentine", anio: 2026, mes: 2, llegada: 21, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-tune-lovers-1.webp", "assets/img/postfolio/historias-tune-lovers-2.webp", "assets/img/postfolio/historias-tune-lovers-3.webp", "assets/img/postfolio/historias-tune-lovers-4.webp", "assets/img/postfolio/historias-tune-lovers-5.webp"], marca: "TUNE", campania: "San Valentín · Tune Lovers", anio: 2026, mes: 2, llegada: 20, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-tune-lovers-2x1-1.webp", "assets/img/postfolio/historias-tune-lovers-2x1-2.webp", "assets/img/postfolio/historias-tune-lovers-2x1-3.webp", "assets/img/postfolio/historias-tune-lovers-2x1-4.webp"], marca: "TUNE", campania: "San Valentín · Tune Lovers 2x1", anio: 2026, mes: 2, llegada: 19, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-mood-love-1.webp", "assets/img/postfolio/historias-mood-love-2.webp"], marca: "TUNE", campania: "San Valentín · Mood #Love", anio: 2026, mes: 2, llegada: 18, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-busqueda-tesoro-1.webp", "assets/img/postfolio/historias-busqueda-tesoro-2.webp"], marca: "TUNE", campania: "San Valentín · Búsqueda del tesoro", nota: "ilustración propia", anio: 2026, mes: 2, llegada: 17, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-fundas-opuestos-1.webp", "assets/img/postfolio/historias-fundas-opuestos-2.webp"], marca: "TUNE", campania: "San Valentín · Opuestos que se complementan", anio: 2026, mes: 2, llegada: 16, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-opuestos-1.webp", "assets/img/postfolio/historias-opuestos-2.webp", "assets/img/postfolio/historias-opuestos-3.webp", "assets/img/postfolio/historias-opuestos-4.webp"], marca: "TUNE", campania: "San Valentín · Opuestos que se atraen", anio: 2026, mes: 2, llegada: 15, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-btr-3x2-1.webp"], marca: "TUNE", campania: "Back to the Routine · 3x2 en fundas", anio: 2026, mes: 3, llegada: 26, url: "#" },
    { tipo: "historia", src: "assets/img/postfolio/historias-btr-30off.webp", imagenes: ["assets/img/postfolio/historias-btr-30off-1.mp4", "assets/img/postfolio/historias-btr-30off-2.mp4"], marca: "TUNE", campania: "Back to the Routine · 30% off en fundas", mudo: true, anio: 2026, mes: 3, llegada: 25, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-btr-1.webp", "assets/img/postfolio/historias-btr-2.webp", "assets/img/postfolio/historias-btr-3.webp"], marca: "TUNE", campania: "Back to the Routine", anio: 2026, mes: 3, llegada: 24, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-amis-2x1-1.webp", "assets/img/postfolio/historias-amis-2x1-2.webp", "assets/img/postfolio/historias-amis-2x1-3.webp", "assets/img/postfolio/historias-amis-2x1-4.webp"], marca: "TUNE", campania: "Día del Amigo · Querid♡ amis, 2x1 en fundas", anio: 2026, mes: 7, dia: 20, llegada: 39, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-dia-del-amigo-1.webp"], marca: "TUNE", campania: "Día del Amigo · Feliz día, amis", anio: 2026, mes: 7, dia: 20, llegada: 38, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-finde-largo-julio-1.webp", "assets/img/postfolio/historias-finde-largo-julio-2.webp"], marca: "TUNE", campania: "Finde largo de julio · Colección Argentina", anio: 2026, mes: 7, dia: 9, llegada: 37, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-9-de-julio-1.webp"], marca: "TUNE", campania: "9 de julio · Día de la Independencia", anio: 2026, mes: 7, dia: 9, llegada: 36, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-gol-fundas-1.webp", "assets/img/postfolio/post-gol-fundas-2.webp", "assets/img/postfolio/post-gol-fundas-3.webp"], marca: "TUNE", campania: "Colección Argentina · Un gol que se grita", anio: 2026, mes: 7, llegada: 35, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-mundial-la-4ta.webp", imagenes: ["assets/img/postfolio/reel-mundial-la-4ta.mp4"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE", anio: 2026, mes: 6, dia: 5, llegada: 32, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-mundial-back.webp", imagenes: ["assets/img/postfolio/reel-mundial-back.mp4"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE · Back", anio: 2026, mes: 6, dia: 9, llegada: 33, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-mundial-1.webp", "assets/img/postfolio/historias-mundial-2.webp"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE · Finde XL", anio: 2026, mes: 6, llegada: 31, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-mundial-figus-1.webp", "assets/img/postfolio/post-mundial-figus-2.webp", "assets/img/postfolio/post-mundial-figus-3.webp", "assets/img/postfolio/post-mundial-figus-4.webp", "assets/img/postfolio/post-mundial-figus-5.webp", "assets/img/postfolio/post-mundial-figus-6.webp"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE · ¿Y estas ya te salieron?", anio: 2026, mes: 6, llegada: 30, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-mundial-fundas-1.webp", "assets/img/postfolio/post-mundial-fundas-2.webp", "assets/img/postfolio/post-mundial-fundas-3.webp", "assets/img/postfolio/post-mundial-fundas-4.webp", "assets/img/postfolio/post-mundial-fundas-5.webp"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE · Fundas del Mundial", anio: 2026, mes: 6, llegada: 29, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-mundial-bolsas-1.webp", "assets/img/postfolio/post-mundial-bolsas-2.webp", "assets/img/postfolio/post-mundial-bolsas-3.mp4", "assets/img/postfolio/post-mundial-bolsas-4.webp", "assets/img/postfolio/post-mundial-bolsas-5.mp4", "assets/img/postfolio/post-mundial-bolsas-6.mp4", "assets/img/postfolio/post-mundial-bolsas-7.webp"], marca: "TUNE", campania: "Mundial · La 4ta va por TUNE · Bolsas del Mundial", anio: 2026, mes: 6, dia: 19, llegada: 34, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-dia-del-padre-1.webp"], marca: "TUNE", campania: "Día del Padre · Feliz día, pa", anio: 2026, mes: 6, llegada: 28, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-finde-xxxl-1.webp", "assets/img/postfolio/historias-finde-xxxl-2.webp"], marca: "TUNE", campania: "Finde XXXL", anio: 2026, mes: 4, llegada: 27, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-justin-1.webp", "assets/img/postfolio/historias-justin-2.mp4"], marca: "TUNE", campania: "Justin Bieber by TUNE · Fundas", mudo: true, anio: 2026, llegada: 12, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-hecho-en-casa-1.webp", "assets/img/postfolio/historias-hecho-en-casa-2.webp", "assets/img/postfolio/historias-hecho-en-casa-3.webp"], marca: "TUNE", campania: "Hecho en casa", anio: 2026, llegada: 11, url: "#" },
    { tipo: "post", src: "assets/img/postfolio/post-dafne-2.webp", imagenes: ["assets/img/postfolio/post-dafne-1.mp4", "assets/img/postfolio/post-dafne-2.webp", "assets/img/postfolio/post-dafne-3.mp4", "assets/img/postfolio/post-dafne-4.mp4"], marca: "TUNE", campania: "Dafne", anio: 2026, mes: 8, dia: 27, llegada: 42, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-teclado-zyra-rosa.webp", imagenes: ["assets/img/postfolio/reel-teclado-zyra-rosa.mp4"], marca: "TUNE", campania: "Teclado Zyra rosa", anio: 2026, mes: 8, dia: 31, llegada: 43, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-pop-phone.webp", imagenes: ["assets/img/postfolio/reel-pop-phone.mp4"], marca: "TUNE", campania: "Pop phones", anio: 2026, mes: 8, dia: 21, llegada: 41, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-mini-sticker.webp", imagenes: ["assets/img/postfolio/reel-mini-sticker.mp4"], marca: "TUNE", campania: "Mini stickers", anio: 2026, mes: 8, dia: 12, llegada: 40, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-auris-mini-sticker.webp", imagenes: ["assets/img/postfolio/reel-auris-mini-sticker.mp4"], marca: "TUNE", campania: "Mini stickers para auris", anio: 2026, mes: 9, dia: 9, llegada: 49, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-correas-cortas.webp", imagenes: ["assets/img/postfolio/reel-correas-cortas.mp4"], marca: "TUNE", campania: "Correas cortas de silicona", anio: 2026, mes: 9, dia: 4, llegada: 47, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-protector-pin.webp", imagenes: ["assets/img/postfolio/reel-protector-pin.mp4"], marca: "TUNE", campania: "Protector de pin de carga", anio: 2026, mes: 9, dia: 7, llegada: 48, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-perfumes.webp", imagenes: ["assets/img/postfolio/reel-perfumes.mp4"], marca: "TUNE", campania: "Perfumes", anio: 2026, mes: 9, dia: 18, llegada: 51, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-whimsy-teclados-1.webp", "assets/img/postfolio/post-whimsy-teclados-2.webp", "assets/img/postfolio/post-whimsy-teclados-3.webp", "assets/img/postfolio/post-whimsy-teclados-4.webp"], marca: "TUNE", campania: "Whimsy · Teclados", anio: 2026, mes: 9, llegada: 46, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-spray-limpiador.webp", imagenes: ["assets/img/postfolio/reel-spray-limpiador.mp4"], marca: "TUNE", campania: "Spray limpiador de pantallas", anio: 2026, mes: 9, dia: 14, llegada: 50, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-accesorios-1.webp", "assets/img/postfolio/post-accesorios-2.webp", "assets/img/postfolio/post-accesorios-3.webp", "assets/img/postfolio/post-accesorios-4.webp", "assets/img/postfolio/post-accesorios-5.webp", "assets/img/postfolio/post-accesorios-6.webp"], marca: "TUNE", campania: "Accesorios · ¿Son lindos?", anio: 2026, mes: 9, llegada: 45, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-charms-1.webp", "assets/img/postfolio/post-charms-2.webp", "assets/img/postfolio/post-charms-3.webp", "assets/img/postfolio/post-charms-4.webp", "assets/img/postfolio/post-charms-5.webp"], marca: "TUNE", campania: "Charms", anio: 2026, mes: 9, llegada: 44, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-como-se-ve-1.webp", "assets/img/postfolio/post-como-se-ve-2.webp", "assets/img/postfolio/post-como-se-ve-3.webp", "assets/img/postfolio/post-como-se-ve-4.webp"], marca: "TUNE", campania: "Cómo se ve, cómo se usa", anio: 2026, mes: 10, llegada: 53, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-smartwatch-sm06.webp", imagenes: ["assets/img/postfolio/reel-smartwatch-sm06.mp4"], marca: "TUNE", campania: "Smartwatch SM06", anio: 2026, mes: 10, dia: 9, llegada: 54, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-llaveros.webp", imagenes: ["assets/img/postfolio/reel-llaveros.mp4"], marca: "TUNE", campania: "Llaveros", anio: 2026, mes: 10, dia: 14, llegada: 55, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-regalos-mama-1.webp", "assets/img/postfolio/historias-regalos-mama-2.webp", "assets/img/postfolio/historias-regalos-mama-3.webp"], marca: "TUNE", campania: "Día de la Madre · Regalos para mamá", anio: 2026, mes: 10, llegada: 52, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-ecocase-1.webp"], marca: "TUNE", campania: "Funda Eco-Case · From me to me", anio: 2025, llegada: 1, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-navidad-1.webp", "assets/img/postfolio/historias-navidad-2.webp", "assets/img/postfolio/historias-navidad-3.webp", "assets/img/postfolio/historias-navidad-4.webp"], marca: "No te Límites", campania: "Navidad · Guía del regalo perfecto", anio: 2025, mes: 12, llegada: 9, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-charms-coleccion.webp", imagenes: ["assets/img/postfolio/reel-charms-coleccion.mp4"], marca: "No te Límites", campania: "Colección Charms", anio: 2025, mes: 12, dia: 10, llegada: 10, url: "#" },
    { tipo: "tiktok", src: "assets/img/postfolio/tiktok-funda-snoopy.webp", imagenes: ["assets/img/postfolio/tiktok-funda-snoopy.mp4"], marca: "TUNE", campania: "Funda de Snoopy", anio: 2026, mes: 1, dia: 21, llegada: 14, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-imprimi-tu-funda.webp", imagenes: ["assets/img/postfolio/reel-imprimi-tu-funda.mp4"], marca: "TUNE", campania: "Imprimí tu funda", anio: 2026, mes: 1, dia: 16, llegada: 13, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-auriculares-cable.webp", imagenes: ["assets/img/postfolio/reel-auriculares-cable.mp4"], marca: "TUNE", campania: "Auriculares con cable", anio: 2026, mes: 2, dia: 26, llegada: 23, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-estabilizador-t10.webp", imagenes: ["assets/img/postfolio/reel-estabilizador-t10.mp4"], marca: "TUNE", campania: "Estabilizador T10", anio: 2026, mes: 2, dia: 25, llegada: 22, url: "#" },
    { tipo: "post", imagenes: ["assets/img/postfolio/post-vos-y-yo-1.webp", "assets/img/postfolio/post-vos-y-yo-2.webp", "assets/img/postfolio/post-vos-y-yo-3.webp"], marca: "TUNE", campania: "Vos y yo", anio: 2026, mes: 10, llegada: 56, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-axis.webp", imagenes: ["assets/img/postfolio/reel-axis.mp4"], marca: "TUNE", campania: "Estación de carga Axis", anio: 2026, mes: 10, dia: 23, llegada: 57, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-mini-vlog-octubre.webp", imagenes: ["assets/img/postfolio/reel-mini-vlog-octubre.mp4"], marca: "TUNE", campania: "Mini vlog de octubre", anio: 2026, mes: 10, dia: 23, llegada: 58, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-confio-grip.webp", imagenes: ["assets/img/postfolio/reel-confio-grip.mp4"], marca: "TUNE", campania: "Confío grip", anio: 2026, mes: 10, dia: 29, llegada: 59, url: "#" },
    { tipo: "historia", imagenes: ["assets/img/postfolio/historias-confio-grip-1.webp", "assets/img/postfolio/historias-confio-grip-2.webp"], marca: "TUNE", campania: "Confío grip", anio: 2026, mes: 10, llegada: 60, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-halloween.webp", imagenes: ["assets/img/postfolio/reel-halloween.mp4"], marca: "TUNE", campania: "Halloween", anio: 2026, mes: 10, dia: 28, llegada: 61, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-salvada.webp", imagenes: ["assets/img/postfolio/reel-salvada.mp4"], marca: "TUNE", campania: "Salvada", anio: 2026, mes: 11, dia: 17, llegada: 62, url: "#" },
    { tipo: "reel", src: "assets/img/postfolio/reel-llaveros-2.webp", imagenes: ["assets/img/postfolio/reel-llaveros-2.mp4"], marca: "TUNE", campania: "Llaveros · tune & more", anio: 2026, mes: 11, llegada: 63, url: "#" },
  ],

  works: [
    // orden por gusto de Fiorella (no cronológico)
    { slug: "no-te-limites", titulo: "No te limites", detalle: "Campaña verano 2026 · TUNE", pagina: "no-te-limites.html", portada: "assets/img/works/no-te-limites.webp", texto: [], imagenes: [] },
    { slug: "envolve", titulo: "Envolve", detalle: "Smartwatch packaging line", pagina: "envolve.html", url: "https://www.behance.net/gallery/197912591/Envolve-Smartwatch-Packaging-Line", portada: "assets/img/works/envolve.webp", texto: [], imagenes: [] },
    // oculto por ahora (falta el original):     { slug: "ilusion", titulo: "Ilusión", detalle: "Julieta Venegas · video lyrics animation", url: "https://www.behance.net/gallery/182900917/ilusion-Julieta-venegas-Video-lyrics-animation", portada: "https://mir-s3-cdn-cf.behance.net/projects/404/a59b56182900917.Y3JvcCwzMzY2LDI2MzMsMCww.jpg", texto: [], imagenes: [] },
    { slug: "mes-de-la-ninez", titulo: "Mes de la niñez", detalle: "Campaña 2026 · TUNE", pagina: "mes-de-la-ninez.html", portada: "assets/img/works/mes-de-la-ninez.webp", texto: [], imagenes: [] },
    { slug: "a-summer-day", titulo: "A Summer Day", detalle: "Colección Summer 25 · TUNE", pagina: "a-summer-day.html", url: "https://www.behance.net/gallery/247528941/Coleccion-summer-Campana-2025", portada: "assets/img/works/a-summer-day.webp", texto: [], imagenes: [] },
    { slug: "hot-sale-25", titulo: "Hot Sale 25", detalle: "TUNE en las nubes", pagina: "hot-sale-25.html", url: "https://www.behance.net/gallery/243957607/HOT-SALE-25-TUNE-EN-LAS-NUBES", portada: "assets/img/works/hot-sale-25.webp", texto: [], imagenes: [] },
    // oculto por ahora (falta el original):     { slug: "dis-fruta-con-tune", titulo: "Dis-fruta con TUNE", detalle: "Campaña promoción verano", url: "https://www.behance.net/gallery/190222069/Dis-fruta-con-TUNE-Campana-promocion-Verano", portada: "https://mir-s3-cdn-cf.behance.net/projects/404/460909190222069.Y3JvcCwzMzY2LDI2MzMsMCww.jpg", texto: [], imagenes: [] }
  ],

  /* ---- LABS (Instax) ----
     Tus ilustraciones, guardadas en assets/img/labs/. Para sumar otra, subila ahí y agregá una línea:
     { src: "assets/img/labs/archivo.jpg", titulo: "Nombre", tipo: "experimento", w: 800, h: 1000 }   */
  labs: [
    { src: "assets/img/labs/acuarela-1-chica.webp", grande: "assets/img/labs/acuarela-1.webp", titulo: "Invitación 1", tipo: "acuarela", w: 1600, h: 1134 },
    { src: "assets/img/labs/acuarela-2-chica.webp", grande: "assets/img/labs/acuarela-2.webp", titulo: "Invitación 2", tipo: "acuarela", w: 1030, h: 1600 },
    { src: "assets/img/labs/acuarela-3-chica.webp", grande: "assets/img/labs/acuarela-3.webp", titulo: "Invitación 3", tipo: "acuarela", w: 1165, h: 1600 },
    { src: "assets/img/labs/acuarela-4-chica.webp", grande: "assets/img/labs/acuarela-4.webp", titulo: "Invitación 4", tipo: "acuarela", w: 1134, h: 1600 },
    { src: "assets/img/labs/acuarela-5-chica.webp", grande: "assets/img/labs/acuarela-5.webp", titulo: "Invitación 5", tipo: "acuarela", w: 1148, h: 1600 },
    { src: "assets/img/labs/acuarela-6-chica.webp", grande: "assets/img/labs/acuarela-6.webp", titulo: "Invitación 6", tipo: "acuarela", w: 1115, h: 1600 },
    { src: "assets/img/labs/acuarela-7-chica.webp", grande: "assets/img/labs/acuarela-7.webp", titulo: "Invitación 7", tipo: "acuarela", w: 1600, h: 1133 },
    { src: "assets/img/labs/acuarela-8-chica.webp", grande: "assets/img/labs/acuarela-8.webp", titulo: "Invitación 8", tipo: "acuarela", w: 1133, h: 1600 },
    { src: "assets/img/labs/acuarela-9-chica.webp", grande: "assets/img/labs/acuarela-9.webp", titulo: "Invitación 9", tipo: "acuarela", w: 1133, h: 1600 },
    { src: "assets/img/labs/acuarela-10-chica.webp", grande: "assets/img/labs/acuarela-10.webp", titulo: "Invitación 10", tipo: "acuarela", w: 1600, h: 1133 },
    { src: "assets/img/labs/acuarela-11-chica.webp", grande: "assets/img/labs/acuarela-11.webp", titulo: "Invitación 11", tipo: "acuarela", w: 1600, h: 1141 },
    { src: "assets/img/labs/acuarela-12-chica.webp", grande: "assets/img/labs/acuarela-12.webp", titulo: "Invitación 12", tipo: "acuarela", w: 1600, h: 1141 },
    { src: "assets/img/labs/acuarela-13-chica.webp", grande: "assets/img/labs/acuarela-13.webp", titulo: "Invitación 13", tipo: "acuarela", w: 1162, h: 1600 },
    { src: "assets/img/labs/acuarela-14-chica.webp", grande: "assets/img/labs/acuarela-14.webp", titulo: "Invitación 14", tipo: "acuarela", w: 1600, h: 1123 },
    { src: "assets/img/labs/carbon-4-chica.webp", grande: "assets/img/labs/carbon-4.webp", titulo: "Carbón 4", tipo: "ilustración digital", w: 1080, h: 566 },
    { src: "assets/img/labs/03082021-chica.webp", grande: "assets/img/labs/03082021.webp", titulo: "03.08.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/04102021-chica.webp", grande: "assets/img/labs/04102021.webp", titulo: "04.10.2021", tipo: "ilustración digital", w: 1080, h: 1080 },
    { src: "assets/img/labs/06092021-2-chica.webp", grande: "assets/img/labs/06092021-2.webp", titulo: "06.09.2021 · 2", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/08082021-chica.webp", grande: "assets/img/labs/08082021.webp", titulo: "08.08.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/08082021-1-chica.webp", grande: "assets/img/labs/08082021-1.webp", titulo: "08.08.2021 · 1", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/08082021-2-chica.webp", grande: "assets/img/labs/08082021-2.webp", titulo: "08.08.2021 · 2", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/08092021-chica.webp", grande: "assets/img/labs/08092021.webp", titulo: "08.09.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/08102021-chica.webp", grande: "assets/img/labs/08102021.webp", titulo: "08.10.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/10092021-5-chica.webp", grande: "assets/img/labs/10092021-5.webp", titulo: "10.09.2021 · 5", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/13082021-6-chica.webp", grande: "assets/img/labs/13082021-6.webp", titulo: "13.08.2021 · 6", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/14102021-chica.webp", grande: "assets/img/labs/14102021.webp", titulo: "14.10.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/17052021-chica.webp", grande: "assets/img/labs/17052021.webp", titulo: "17.05.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/17052021-1-chica.webp", grande: "assets/img/labs/17052021-1.webp", titulo: "17.05.2021 · 1", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/17052021-2-chica.webp", grande: "assets/img/labs/17052021-2.webp", titulo: "17.05.2021 · 2", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/18052021-chica.webp", grande: "assets/img/labs/18052021.webp", titulo: "18.05.2021", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/18052021-2-chica.webp", grande: "assets/img/labs/18052021-2.webp", titulo: "18.05.2021 · 2", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/26022018-chica.webp", grande: "assets/img/labs/26022018.webp", titulo: "26.02.2018", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/amapola-3-chica.webp", grande: "assets/img/labs/amapola-3.webp", titulo: "Amapola 3", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/carbon-1-chica.webp", grande: "assets/img/labs/carbon-1.webp", titulo: "Carbón 1", tipo: "ilustración digital", w: 1080, h: 1350 },
    { src: "assets/img/labs/yo-28032021-chica.webp", grande: "assets/img/labs/yo-28032021.webp", titulo: "Yo · 28.03.2021", tipo: "ilustración", w: 1080, h: 1920 },
    { src: "assets/img/labs/carbon-5-chica.webp", grande: "assets/img/labs/carbon-5.webp", titulo: "Carbón 5", tipo: "ilustración", w: 1080, h: 1350 },
    { src: "assets/img/labs/carbon-6-chica.webp", grande: "assets/img/labs/carbon-6.webp", titulo: "Carbón 6", tipo: "ilustración", w: 1080, h: 1350 },
    { src: "assets/img/labs/fc-nico-6-chica.webp", grande: "assets/img/labs/fc-nico-6.webp", titulo: "Nico", tipo: "ilustración", w: 1080, h: 1350 },
    { src: "assets/img/labs/gucci-prefall-2019-1-chica.webp", grande: "assets/img/labs/gucci-prefall-2019-1.webp", titulo: "Gucci Pre-Fall 2019", tipo: "ilustración", w: 1080, h: 1350 },
    { src: "assets/img/labs/ojo-de-lia-chica.webp", grande: "assets/img/labs/ojo-de-lia.webp", titulo: "Ojo de Lía", tipo: "ilustración", w: 1080, h: 566 },
    { src: "assets/img/labs/sueno-chica.webp", grande: "assets/img/labs/sueno.webp", titulo: "Sueño", tipo: "ilustración", w: 1080, h: 1350 },
    { src: "assets/img/labs/violet-evergarden-chica.webp", grande: "assets/img/labs/violet-evergarden.webp", titulo: "Violet Evergarden", tipo: "ilustración", w: 1932, h: 2576 },
    { src: "assets/img/labs/iglesia-gualeguaychu-chica.webp", grande: "assets/img/labs/iglesia-gualeguaychu.webp", titulo: "Iglesia, Gualeguaychú", tipo: "ilustración", w: 1698, h: 1080 },
    { src: "assets/img/labs/simo-fio-3-chica.webp", grande: "assets/img/labs/simo-fio-3.webp", titulo: "Simo y Fio", tipo: "ilustración", w: 1181, h: 1181 },
    { src: "assets/img/labs/meninas-mesa-1-chica.webp", grande: "assets/img/labs/meninas-mesa-1.webp", titulo: "Meninas", tipo: "ilustración", w: 1182, h: 1182 },
    { src: "assets/img/labs/meninas-1-chica.webp", grande: "assets/img/labs/meninas-1.webp", titulo: "Meninas · línea", tipo: "ilustración", w: 567, h: 567 },
    { src: "assets/img/labs/fc-vic-3-chica.webp", grande: "assets/img/labs/fc-vic-3.webp", titulo: "Vic", tipo: "ilustración", w: 2576, h: 1350 },
    { src: "assets/img/labs/santi-2-chica.webp", grande: "assets/img/labs/santi-2.webp", titulo: "Santi", tipo: "ilustración", w: 2061, h: 2576 },
    { src: "assets/img/labs/4-chica.webp", grande: "assets/img/labs/4.webp", titulo: "Sin título 4", tipo: "ilustración", w: 1080, h: 1920 },
    { src: "assets/img/labs/sho-8-chica.webp", grande: "assets/img/labs/sho-8.webp", titulo: "Sho", tipo: "ilustración", w: 1080, h: 1080 },
    { src: "assets/img/labs/sho-3-chica.webp", grande: "assets/img/labs/sho-3.webp", titulo: "Sho 3", tipo: "ilustración", w: 1386, h: 1044 },
    { src: "assets/img/labs/3-chica.webp", grande: "assets/img/labs/3.webp", titulo: "Sin título 3", tipo: "ilustración", w: 1472, h: 1460 },
    { src: "assets/img/labs/fc-may-chica.webp", grande: "assets/img/labs/fc-may.webp", titulo: "May", tipo: "ilustración", w: 1920, h: 1080 }
  ],
  // true = suma también las ilustraciones de DeviantArt (dependen de ese sitio)
  labsDeviantArt: false,
  // ilustraciones que NO querés que aparezcan (por su número de DeviantArt, ej. 904052501)
  labsOcultar: [],

  /* ---- CV (máquina de escribir) ----
     En "puntos", una línea que empieza con "# " se muestra como subtítulo.     */
  cv: {
    saludo: "un placer conocerte!",
    ubicacion: "Florida, Buenos Aires, Argentina",
    email: "fiorellasabato@gmail.com",
    pdf: "assets/cv/fiorella-sabato-cv.pdf",
    // fotos del collage (se tiñen de azul). La primera es la central y más grande.
    fotos: ["assets/img/cv/velo.webp", "assets/img/cv/pinceles-2020.webp", "assets/img/cv/sonrisa.webp", "assets/img/cv/lagrima.webp", "assets/img/cv/camara-2020.webp"],
    resumen: "**Diseñadora gráfica senior** con **5 años de experiencia profesional**, liderando la comunicación visual integral de una marca de tecnología de consumo masivo. **Dirección de arte y campañas 360°**: digital, redes, POP, gran formato, packaging e institucional, con *IA generativa* integrada al proceso. Formación en FADU y docencia activa. Orientada a proyectos con impacto medible en el negocio.",
    experiencia: [
      { rol: "Diseñadora Gráfica Senior", lugar: "TUNE — Accesorios tecnológicos / Retail", periodo: "2022 — Actualidad",
        enlaces: [{ texto: "@tune.arg", url: "https://www.instagram.com/tune.arg/" }],
        detalle: "Responsable principal de toda la producción gráfica de la marca: comunicación digital, punto de venta y materiales institucionales. Gestión simultánea de **más de 40 proyectos creativos**.",
        puntos: [
          "# Dirección de arte y campañas",
          "**Ventas online x5** a partir de key visuals y dirección de arte para campañas digitales y comunicación comercial.",
          "**+80% de tráfico de usuarios** con conceptos creativos para redes sociales y piezas digitales.",
          "Reactivación de la presencia digital de la marca: **flujo promocional multiplicado por 20**.",
          "Dirección de arte de campañas y colecciones (*No te limites*, *Mes de la niñez*, *Hot Sale*, *A Summer Day*): concepto, key visual, fotografía, edición, imágenes con IA y guía para creators UGC.",
          "Contenido audiovisual para redes: reels y stories. Filmo, fotografío y edito en CapCut y After Effects.",
          "IA como herramienta de producción: para producción fotográfica, imágenes base e investigación de campañas, siempre intervenidas y dirigidas a mano. Para dar forma a ideas, automatizar procesos de producción y desarrollar sitios web.",
          "# Material POP y retail",
          "Afiches y videowalls para locales físicos, adaptados a múltiples formatos y soportes de impresión.",
          "Material POP completo: flyers, displays, banners de pequeña y gran escala, piezas para punto de venta.",
          "Brochures institucionales, manuales de producto y newsletter interno y externo.",
          "# Packaging",
          "**124 packagings** basados en investigación de target group (entre ellos, la línea de smartwatches *Envolve*), junto a equipos de marketing, comercial y producto.",
          "# Gestión y coordinación",
          "Coordinación con fotógrafos e imprentas, de la producción a la entrega final.",
          "Manuales de marca, templates y guías mensuales de buenas prácticas de comunicación.",
          "Definición de la dirección visual cuando el equipo de diseño era de dos personas."
        ] },
      { rol: "Profesora Universitaria Asistente", lugar: "Universidad de Buenos Aires — FADU", periodo: "2022 — Actualidad",
        detalle: "",
        // cada cátedra con su Instagram debajo
        puntos: [
          { t: "“Tipografía y Movimiento” — Cátedra Furlino (2025 — Actualidad).", ig: { texto: "@tipomov", url: "https://www.instagram.com/tipomov/" } },
          { t: "“Elementos de Psicología” — Cátedra Meygide (2022 — 2025).", ig: { texto: "@meygidepsicologia_fadu", url: "https://www.instagram.com/meygidepsicologia_fadu/" } }
        ] },
      { rol: "Diseñadora Freelance", lugar: "Proyectos independientes", periodo: "2021 — Actualidad",
        detalle: "",
        puntos: [
          "Adaptación de piezas gráficas para publicidad en Clarín (2024).",
          "Piezas audiovisuales y motion graphics (2022).",
          "Packaging para aceites medicinales: identidad visual desde cero (2021)."
        ] }
    ],
    formacion: [
      { titulo: "Diseño Gráfico", lugar: "FADU — UBA", periodo: "2017 — 2022" },
      { titulo: "Seminario de Packaging", lugar: "UTN eLearning", periodo: "2024" },
      { titulo: "Motion Graphics", lugar: "CoderHouse", periodo: "2023" },
      { titulo: "Retratos digitales en Photoshop", lugar: "Domestika", periodo: "2022" }
    ],
    habilidades: ["Dirección de arte", "Key visuals", "Campañas 360°", "Branding e identidad visual", "Packaging", "Material POP y retail",
      "Gran formato", "Diseño editorial", "Motion graphics", "Redes sociales", "E-commerce", "IA generativa"],
    herramientas: ["Illustrator", "Photoshop", "InDesign", "After Effects", "Lightroom", "Adobe Firefly", "Claude", "ChatGPT", "Figma", "Canva", "CapCut"],
    idiomas: ["Español — nativo", "Inglés"]
  }


};

/* Proyectos en desarrollo: en el sitio publicado (byfios.com) solo se ven los que ya tienen su página propia.
   En la vista previa de Claude se siguen viendo todos, para poder iterarlos. */
(function () {
  const publico = /(^|\.)byfios\.com$|github\.io$/.test(location.hostname);
  if (publico) window.SITIO.works = window.SITIO.works.filter(w => w.pagina);
})();
