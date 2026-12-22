/* =========================================================================
   LANDING — el cuarto
   Posiciones en píxeles del diseño original (lienzo 1920×1080).
   ========================================================================= */
(() => {
  const S = window.SITIO;
  const IMG = "assets/img/room/";
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- objetos (orden = profundidad, el último queda adelante) ---------- */
  const OBJETOS = [
    { id: "marco-fios", src: "marco-fios.webp", x: 148,  y: 77,  w: 358, h: 421, giro: "2deg",
      accion: { tipo: "link", url: S.links.linkedin, nueva: true }, alt: "Marco con la firma by fioS — LinkedIn" },
    { id: "galeria", x: 1300, y: 116, w: 465, h: 341, giro: "-2deg", alt: "Marco en la pared — galería de ilustraciones",
      capas: [ { src: "galeria-foto.webp", x: 24, y: 30, w: 422, h: 281 }, { src: "marco-galeria.webp", x: 0, y: 0, w: 465, h: 341 } ],
      accion: { tipo: "link", url: "labs.html" } },
    { id: "escritorio", src: "escritorio.webp", x: 545, y: 360, w: 734, h: 587, grupo: "escritorio", estatico: true },
    { id: "lampara",  src: "lampara.webp",  x: 675,  y: 286, w: 198, h: 151, grupo: "escritorio", accion: { tipo: "luz" }, alt: "Lámpara hongo: prender o apagar la luz" },
    { id: "maquina",  src: "maquina.webp",  x: 724,  y: 414, w: 209, h: 147, grupo: "escritorio", accion: { tipo: "link", url: "cv.html" }, alt: "Máquina de escribir — CV" },
    { id: "cuaderno", src: "cuaderno.webp", x: 871,  y: 506, w: 157, h: 107, grupo: "escritorio", giro: "3deg", accion: { tipo: "link", url: "works.html" }, alt: "Cuaderno — proyectos" },
    { id: "instax",   src: "instax.webp",   x: 912,  y: 374, w: 78,  h: 95,  grupo: "escritorio", giro: "-6deg", accion: { tipo: "link", url: "fotos.html" }, alt: "Cámara instantánea — labs, fotografía" },
    { id: "florero",  src: "florero.webp",  x: 1038, y: 168, w: 284, h: 385, grupo: "escritorio", giro: "1.5deg", accion: { tipo: "nota", clave: "florero" }, alt: "Florero con flores blancas" },
    // la lata (packaging) y el teléfono (postfolio) intercambiaron lugares
    { id: "packaging", src: "lata.webp", x: 999, y: 408, w: 124, h: 133, grupo: "escritorio", giro: "0deg", accion: { tipo: "link", url: "portfolio.html" }, alt: "Lata de galletitas by fiorellaS — packaging" },
    { id: "telefono", src: "telefono.webp", x: 1025, y: 518, w: 122, h: 92,  grupo: "escritorio", giro: "-3deg", accion: { tipo: "link", url: "postfolio.html" }, alt: "Teléfono — postfolio" },
    { id: "silla",    src: "silla.webp",    x: 602,  y: 433, w: 308, h: 502, grupo: "escritorio", giro: "-2.5deg", accion: { tipo: "nota", clave: "silla" }, alt: "Silla" }
  ];
  const CAMA = { x: 1145, y: 789, w: 265, h: 176 };

  /* Disposición vertical (celulares): mueve grupos enteros */
  const LAYOUTS = {
    horizontal: { W: 1920, H: 1080, horizonte: 590, mover: {} , cama: { x: 1145, y: 789 } },
    vertical:   { W: 900, H: 1600, horizonte: 1010,
      mover: { escritorio: [-462, 420], "marco-fios": [22 - 148, 170 - 77], galeria: [418 - 1300, 215 - 116] },
      cama: { x: 600, y: 1375 } }
  };

  /* ---------- cuadros de la gata (relativos a la cama) ---------- */
  const C = "assets/img/cat/";
  const CUADROS = {
    zira: {
      entra0: [295, -79, 266, 223], entra1: [234, -83, 275, 229], entra2: [200, -56, 269, 202],
      entra3: [141, -81, 294, 173], entra4: [63, -24, 240, 145],  entra5: [32, 3, 211, 116],
      sale0:  [81, -12, 211, 130],  sale1:  [20, -133, 307, 266], sale2:  [64, -77, 263, 193],
      sale3:  [143, -68, 341, 214], sale4:  [220, -80, 315, 227], sale5:  [256, -89, 299, 237]
    },
    lenu: {
      entra0: [261, -112, 302, 257], entra1: [213, -108, 319, 254], entra2: [205, -62, 316, 209],
      entra3: [125, -96, 315, 184],  entra4: [1, -38, 269, 154],    entra5: [22, -17, 232, 136],
      sale0:  [45, -19, 226, 138],   sale1:  [14, -141, 311, 274],  sale2:  [57, -84, 282, 201],
      sale3:  [126, -88, 350, 228],  sale4:  [209, -97, 329, 245],  sale5:  [244, -105, 311, 248]
    },
    lia: {
      entra0: [249, -115, 318, 261], entra1: [212, -99, 338, 247],  entra2: [217, -75, 330, 221],
      entra3: [122, -116, 350, 205], entra4: [18, -45, 262, 162],   entra5: [8, -31, 261, 150],
      sale0:  [24, -32, 258, 159],   sale1:  [13, -137, 330, 271],  sale2:  [60, -101, 309, 222],
      sale3:  [101, -113, 369, 261], sale4:  [144, -120, 377, 269], sale5:  [222, -119, 342, 267]
    }
  };
  const GATAS = S.gatas.filter(g => CUADROS[g.id]);
  const EN_CAMA = new Set(["entra4", "entra5", "sale0", "sale1", "sale2"]);

  /* ---------- DOM ---------- */
  const escena = document.getElementById("escena");
  const raiz = document.documentElement;
  const etiqueta = document.createElement("div");
  etiqueta.className = "etiqueta"; document.body.appendChild(etiqueta);
  let L, escala = 1, origen = [0, 0];
  let elems = [];           // {def, el, x, y, alfa}
  let gataEl, frenteEl, grupoCama;

  /* ---------- fotos que van rotando en el marco de la galería ---------- */
  // el marco de la pared muestra las ilustraciones de labs (solo las apaisadas, que entran en el marco)
  const FOTOS_MARCO = (S.labs || []).filter(l => l.w > l.h * 1.15).map(l => l.src);
  if (!FOTOS_MARCO.length) FOTOS_MARCO.push(IMG + "galeria-foto.webp");
  let rotador = null, iFoto = 0;
  setInterval(() => {
    if (!rotador || FOTOS_MARCO.length < 2) return;
    iFoto = (iFoto + 1) % FOTOS_MARCO.length;
    const [a, b] = rotador.querySelectorAll("img");
    const visible = a.classList.contains("oculta") ? b : a, siguiente = visible === a ? b : a;
    const pre = new Image();
    pre.onload = () => { siguiente.src = pre.src; siguiente.classList.remove("oculta"); visible.classList.add("oculta"); };
    pre.src = FOTOS_MARCO[iFoto];
  }, 6000);

  function elegirLayout() { return innerWidth / innerHeight < 0.85 ? LAYOUTS.vertical : LAYOUTS.horizontal; }

  function construir() {
    L = elegirLayout();
    escena.innerHTML = ""; elems = [];
    escena.style.width = L.W + "px"; escena.style.height = L.H + "px";

    for (const d of OBJETOS) {
      const off = L.mover[d.grupo] || L.mover[d.id] || [0, 0];
      const x = d.x + off[0], y = d.y + off[1];
      const el = document.createElement(d.estatico ? "div" : (d.accion.tipo === "link" ? "a" : "button"));
      el.className = "obj" + (d.estatico ? " estatico" : "");
      el.dataset.id = d.id;
      const item = { def: d, el, x, y };
      Object.assign(el.style, { left: x + "px", top: y + "px", width: d.w + "px", height: d.h + "px" });
      if (d.giro) el.style.setProperty("--giro", d.giro);
      if (!d.estatico) {
        el.setAttribute("aria-label", d.alt);
        if (d.accion.tipo === "link") { el.href = d.accion.url; if (d.accion.nueva) { el.target = "_blank"; el.rel = "noopener"; } }
        else if (d.accion.tipo === "luz") el.addEventListener("click", e => { e.preventDefault(); cambiarLuz(); marcar(null); });
        else el.addEventListener("click", e => { e.preventDefault(); abrirNota(S.notas[d.accion.clave], el); });
        el.addEventListener("focus", () => marcar(item));
        el.addEventListener("blur", () => marcar(null));
      } else el.setAttribute("aria-hidden", "true");

      if (d.capas) {
        d.capas.forEach((c, ci) => {
          if (d.id === "galeria" && ci === 0) {
            // la foto del marco va cambiando por las fotos de la galería
            const r = document.createElement("div"); r.className = "foto-marco rotador";
            Object.assign(r.style, { left: c.x + "px", top: c.y + "px", width: c.w + "px", height: c.h + "px" });
            for (let k = 0; k < 2; k++) { const im = new Image(); im.alt = ""; if (k) im.className = "oculta"; r.appendChild(im); }
            r.firstChild.src = FOTOS_MARCO[iFoto % FOTOS_MARCO.length];
            el.appendChild(r); rotador = r;
            return;
          }
          const im = new Image(); im.src = IMG + c.src; im.alt = ""; im.className = "foto-marco";
          Object.assign(im.style, { left: c.x + "px", top: c.y + "px", width: c.w + "px", height: c.h + "px" });
          el.appendChild(im);
        });
      } else {
        const im = new Image(); im.src = IMG + d.src; im.alt = ""; el.appendChild(im);
        if (!d.estatico) cargarAlfa(im, d);
      }
      escena.appendChild(el);
      elems.push(item);
    }

    // cama + gata + frente de la cama
    grupoCama = document.createElement("div");
    Object.assign(grupoCama.style, { position: "absolute", left: L.cama.x + "px", top: L.cama.y + "px", width: CAMA.w + "px", height: CAMA.h + "px" });
    const cama = new Image(); cama.src = IMG + "cama.webp"; cama.alt = "";
    cama.className = "obj estatico"; Object.assign(cama.style, { left: 0, top: 0, width: "100%", height: "100%" });
    gataEl = new Image(); gataEl.alt = ""; gataEl.className = "gata"; gataEl.style.display = "none";
    frenteEl = new Image(); frenteEl.src = IMG + "cama-frente.webp"; frenteEl.alt = "";
    Object.assign(frenteEl.style, { position: "absolute", left: 0, top: 0, width: "100%", height: "100%", pointerEvents: "none", display: "none" });
    grupoCama.append(cama, gataEl, frenteEl);
    escena.appendChild(grupoCama);

    const botonGata = document.createElement("button");
    botonGata.className = "sr-only"; botonGata.textContent = "La gata que está en la cama";
    botonGata.addEventListener("click", () => abrirNota(gataActual().nota, botonGata));
    escena.appendChild(botonGata);

    ajustar();
  }

  function ajustar() {
    const vw = innerWidth, vh = innerHeight;
    escala = Math.min(vw / L.W, vh / L.H);
    origen = [(vw - L.W * escala) / 2, (vh - L.H * escala) / 2];
    escena.style.transform = `translate(${origen[0]}px, ${origen[1]}px) scale(${escala})`;
    raiz.style.setProperty("--s", escala);
    raiz.style.setProperty("--ox", origen[0] + "px");
    raiz.style.setProperty("--horizonte", (origen[1] + L.horizonte * escala) + "px");
    ubicarOn(); ubicarTinta();
    // cono de luz de la lámpara (de noche)
    const lam = elems.find(e => e.def.id === "lampara");
    if (lam) {
      const fondoY = (innerHeight - origen[1]) / escala + 20;          // hasta el borde de la pantalla
      const abre = 0.52;                                                  // apertura del cono
      const baseY = lam.y + 88, cx = lam.x + 99;
      const ext = (fondoY - baseY) * abre;
      const pts = [[lam.x + 42, lam.y + 6], [lam.x + 156, lam.y + 6], [lam.x + 192, lam.y + 40], [lam.x + 182, baseY],
                   [cx + 83 + ext, fondoY], [cx - 83 - ext, fondoY], [lam.x + 16, baseY], [lam.x + 6, lam.y + 40]]
        .map(([x, y]) => [origen[0] + x * escala, origen[1] + y * escala]);
      const poli = pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(", ");
      const W = innerWidth, H = innerHeight;
      const camino = `M0 0H${W}V${H}H0Z M` + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + "Z";
      const luz = document.querySelector(".resplandor"), sombra = document.querySelector(".penumbra");
      if (luz) luz.style.clipPath = `polygon(${poli})`;
      if (sombra) sombra.style.clipPath = `path(evenodd, "${camino}")`;
      const halo = document.querySelector(".halo"); if (halo) halo.style.clipPath = `path(evenodd, "${camino}")`;   // el halo no se suma adentro del cono
    }
  }

  /* ---------- detección precisa por transparencia ---------- */
  const alfas = new Map();
  function cargarAlfa(im, d) {
    const leer = () => {
      try {
        const c = document.createElement("canvas");
        c.width = im.naturalWidth; c.height = im.naturalHeight;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(im, 0, 0);
        alfas.set(d.id, { data: ctx.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height });
      } catch (e) { /* sin acceso a píxeles (abierto como archivo local): se usa el rectángulo */ }
    };
    im.complete && im.naturalWidth ? leer() : im.addEventListener("load", leer, { once: true });
  }
  function tocaObjeto(it, px, py) {
    const d = it.def, lx = px - it.x, ly = py - it.y;
    if (lx < 0 || ly < 0 || lx >= d.w || ly >= d.h) return false;
    const a = alfas.get(d.id);
    if (!a) return true;
    const ix = Math.floor(lx * a.w / d.w), iy = Math.floor(ly * a.h / d.h);
    return a.data[(iy * a.w + ix) * 4 + 3] > 40;
  }
  function tocaGata(cx, cy) {
    if (gataEl.style.display === "none") return false;
    const r = gataEl.getBoundingClientRect();
    return cx >= r.left + r.width * .1 && cx <= r.right - r.width * .1 && cy >= r.top + r.height * .15 && cy <= r.bottom;
  }

  let actual = null, etiquetaT;
  function marcar(it) {
    if (actual === it) return;
    if (actual && actual.el) actual.el.classList.remove("activo");
    actual = it;
    if (it && it.el) it.el.classList.add("activo");
    escena.classList.toggle("puntero", !!it);
    document.body.style.cursor = it ? "pointer" : "";
    let txt = it ? (it.cama ? "nota" : it.gata ? gataActual().nombre.toLowerCase() : S.etiquetas[it.def.id]) : "";
    if (it && it.def && it.def.id === "lampara") txt = raiz.classList.contains("noche") ? "apagá la luz" : "prendé la luz";
    // mientras se muestra la etiqueta de la lámpara, el "on" fijo se esconde para no encimarse
    etiquetaOn.style.visibility = it && it.def && it.def.id === "lampara" ? "hidden" : "";
    if (txt) {
      let sx, sy;
      if (it.gata || it.cama) { const r = (it.gata ? gataEl : grupoCama).getBoundingClientRect(); sx = r.left + r.width / 2; sy = r.top - 4; }
      else { sx = origen[0] + (it.x + it.def.w / 2) * escala; sy = origen[1] + it.y * escala - 6; }
      // celular: debajo del nombre, "entrar"; si no entra, el nombre se va a los pocos segundos
      if (Guia.tactil && it !== GATA_ITEM && !(it.def && it.def.id === "lampara")) {
        etiqueta.innerHTML = ""; etiqueta.append(txt); const en = document.createElement("span"); en.className = "entrar"; en.textContent = "entrar →"; etiqueta.append(en);
        etiqueta.classList.add("con-entrar");
        clearTimeout(etiquetaT); etiquetaT = setTimeout(() => marcar(null), 3500);
      } else { etiqueta.textContent = txt; etiqueta.classList.remove("con-entrar"); if (Guia.tactil) { clearTimeout(etiquetaT); etiquetaT = setTimeout(() => marcar(null), 3500); } }
      etiqueta.style.left = sx + "px"; etiqueta.style.top = Math.max(30, sy) + "px";
      etiqueta.classList.add("visible");
    } else etiqueta.classList.remove("visible");
  }
  const GATA_ITEM = { gata: true }, CAMA_ITEM = { cama: true };
  function tocaCama(cx, cy) {
    if (!grupoCama) return false;
    const r = grupoCama.getBoundingClientRect();
    return cx >= r.left + r.width * .05 && cx <= r.right - r.width * .05 && cy >= r.top + r.height * .2 && cy <= r.bottom - r.height * .05;
  }

  function buscar(e) {
    const px = (e.clientX - origen[0]) / escala, py = (e.clientY - origen[1]) / escala;
    if (tocaGata(e.clientX, e.clientY)) return GATA_ITEM;
    if (tocaCama(e.clientX, e.clientY)) return CAMA_ITEM;
    for (let i = elems.length - 1; i >= 0; i--) {
      const it = elems[i];
      if (!it.def.estatico && tocaObjeto(it, px, py)) return it;
    }
    return null;
  }
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") marcar(buscar(e)); });   // pasar el mouse no saca el tag: solo tocar un objeto
  escena.parentElement.addEventListener("click", e => {
    if (!document.getElementById("nota").hidden || e.target.closest("#nota")) return;
    if (Date.now() - cerradaEn < 400) return;
    const it = buscar(e);
    if (!it) { if (Guia.tactil) marcar(null); return; }
    if (!(it.def && it.def.id === "lampara")) ocultarPista();   // prender o apagar la luz no cuenta
    entrarEn(it, e);
  });
  function entrarEn(it, e) {
    // celular: el primer toque muestra el nombre del objeto (lo que en la compu hace el mouse); el segundo entra.
    // la lámpara no espera: prender o apagar la luz no te saca del cuarto
    const esLampara = it.def && it.def.id === "lampara";
    if (Guia.tactil && !esLampara && actual !== it && !e.desdeEtiqueta) { marcar(it); return; }
    clearTimeout(etiquetaT);
    if (it.cama) abrirNota(S.notas.cama, null);
    else if (it.gata) abrirNota(gataActual().nota, null);
    else it.el.click();
  }
  // tocar la etiqueta (o su "entrar") también entra
  etiqueta.addEventListener("click", e => { e.stopPropagation(); if (actual) entrarEn(actual, { desdeEtiqueta: true }); });
  addEventListener("pointerleave", () => marcar(null));

  /* ---------- notas a máquina ---------- */
  const velo = document.getElementById("nota"), textoEl = document.getElementById("nota-texto");
  let tipeo, volverA;
  function abrirNota(texto, origenEl) {
    volverA = origenEl; marcar(null);
    velo.hidden = false;
    clearInterval(tipeo);
    textoEl.textContent = "";
    const cursor = document.createElement("span"); cursor.className = "cursor";
    const nodo = document.createTextNode(""); textoEl.append(nodo, cursor);
    let i = 0;
    const completar = () => { clearInterval(tipeo); nodo.data = texto; };
    if (reducido) completar();
    else tipeo = setInterval(() => {
      nodo.data = texto.slice(0, ++i);
      if (i >= texto.length) clearInterval(tipeo);
    }, texto[i] === "\n" ? 260 : 42);
    velo.onclick = e => {
      e.stopPropagation();   // que el clic no llegue al cuarto que está detrás
      if (e.target === velo || e.target.classList.contains("nota-cerrar")) cerrarNota();
      else completar();
    };
    velo.querySelector(".nota-cerrar").focus({ preventScroll: true });
  }
  let cerradaEn = 0;
  function cerrarNota() { clearInterval(tipeo); velo.hidden = true; cerradaEn = Date.now(); if (volverA) volverA.focus({ preventScroll: true }); }
  addEventListener("keydown", e => { if (e.key === "Escape" && !velo.hidden) cerrarNota(); });

  /* ---------- pista ---------- */
  // tag de entrada: se va recién cuando la persona toca (hace clic en) un objeto
  let pista = null;
  // aparece cada vez que se entra (o se vuelve) al estudio, y se va recién al tocar un objeto que no sea la lámpara
  let tocado = false;
  setTimeout(() => { if (!tocado) pista = Guia.tag("tocá los objetos", { clase: "guia-cuarto" }); }, 1200);
  function ocultarPista() { tocado = true; if (pista) pista.ir(); }

  /* ---------- animación de la gata ---------- */
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const azar = (a, b) => a + Math.random() * (b - a);
  let nombre = GATAS.length ? GATAS[0].id : null;
  const gataActual = () => GATAS.find(g => g.id === nombre) || { nombre: "", nota: "" };

  // precarga
  // cada gata viene en una sola imagen con sus 12 cuadros; se recortan acá y se guardan como imagen suelta
  const HOJA = {"zira":{"entra0":[0,0,266,223],"entra1":[268,0,275,229],"entra2":[545,0,269,202],"entra3":[816,0,294,173],"entra4":[1112,0,240,145],"entra5":[1354,0,211,116],"sale0":[1567,0,211,130],"sale1":[1780,0,307,266],"sale2":[2089,0,263,193],"sale3":[2354,0,341,214],"sale4":[2697,0,315,227],"sale5":[3014,0,299,237]},"lenu":{"entra0":[0,0,302,257],"entra1":[304,0,319,254],"entra2":[625,0,316,209],"entra3":[943,0,315,184],"entra4":[1260,0,269,154],"entra5":[1531,0,232,136],"sale0":[1765,0,226,138],"sale1":[1993,0,311,274],"sale2":[2306,0,282,201],"sale3":[2590,0,350,228],"sale4":[2942,0,329,245],"sale5":[3273,0,311,248]},"lia":{"entra0":[0,0,318,261],"entra1":[320,0,338,247],"entra2":[660,0,330,221],"entra3":[992,0,350,205],"entra4":[1344,0,262,162],"entra5":[1608,0,261,150],"sale0":[1871,0,258,159],"sale1":[2131,0,330,271],"sale2":[2463,0,309,222],"sale3":[2774,0,369,261],"sale4":[3145,0,377,269],"sale5":[3524,0,342,267]}};
  const RECORTE = {};
  const recortes = GATAS.map(g => new Promise(ok => {
    const hoja = new Image(); hoja.crossOrigin = "anonymous";
    hoja.onload = () => {
      for (const k in HOJA[g.id]) {
        const [x, y, w, h] = HOJA[g.id][k], c = document.createElement("canvas"); c.width = w; c.height = h;
        c.getContext("2d").drawImage(hoja, x, y, w, h, 0, 0, w, h);
        try { RECORTE[`${g.id}-${k}`] = c.toDataURL("image/png"); } catch (e) {}
      }
      ok();
    };
    hoja.onerror = ok; hoja.src = `${C}${g.id}-cuadros.webp`;
  }));

  function mostrar(k, dx = 0, dy = 0) {
    const [x, y, w, h] = CUADROS[nombre][k];
    gataEl.src = RECORTE[`${nombre}-${k}`] || "";
    Object.assign(gataEl.style, { display: "block", left: (x + dx) + "px", top: (y + dy) + "px", width: w + "px", height: h + "px" });
    frenteEl.style.display = EN_CAMA.has(k) ? "block" : "none";
    gataEl.classList.toggle("dormida", k === "entra5");
  }
  const centro = k => { const [x, , w] = CUADROS[nombre][k]; return x + w / 2; };

  async function caminar(cuadros, desde, hasta) {
    // desde/hasta: centro horizontal relativo a la cama
    const vel = 0.24; // px de diseño por ms
    const dur = Math.abs(hasta - desde) / vel;
    const t0 = performance.now();
    let paso = 0, ultimo = 0;
    return new Promise(res => {
      const tick = ahora => {
        const t = Math.min(1, (ahora - t0) / dur);
        const cx = desde + (hasta - desde) * t;
        if (ahora - ultimo > 210) { paso++; ultimo = ahora; }
        const k = cuadros[paso % cuadros.length];
        mostrar(k, cx - centro(k), paso % 2 ? -3 : 0);
        t < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
  }

  async function ciclo() {
    if (!GATAS.length) return;
    if (reducido) { mostrar("entra5"); return; }
    // las gatas siguen su ronda entre visitas: al volver al estudio entra la siguiente, no siempre la primera
    const CLAVE_G = "fios-gata", guardaG = v => { try { localStorage.setItem(CLAVE_G, v); } catch (e) {} };
    let n = 0; try { n = +(localStorage.getItem(CLAVE_G) || 0) || 0; } catch (e) {}
    while (true) {
      nombre = GATAS[n % GATAS.length].id; n++; guardaG(n % GATAS.length);
      gataEl.style.display = "none"; frenteEl.style.display = "none";
      await espera(azar(2500, 5000));
      const fuera = L.W - L.cama.x + 200;   // fuera de cuadro, a la derecha
      await caminar(["entra0", "entra1"], fuera, centro("entra1"));
      mostrar("entra2"); await espera(650);
      mostrar("entra3"); await espera(260);
      mostrar("entra4"); await espera(900);
      mostrar("entra5"); await espera(azar(14000, 20000));   // dormida: máximo 20 segundos
      mostrar("sale0");  await espera(2600);
      mostrar("sale1");  await espera(1300);
      mostrar("sale2");  await espera(500);
      mostrar("sale3");  await espera(280);
      await caminar(["sale4", "sale5"], centro("sale4"), fuera);
    }
  }

  /* ---------- halo: de noche, el puntero ilumina alrededor ----------
     compu: sigue al mouse y se apaga si sale de la ventana. celular: aparece donde tocás y se apaga solo. */
  (function () {
    let apagarT;
    const mover = (x, y) => { raiz.style.setProperty("--mx", x + "px"); raiz.style.setProperty("--my", y + "px"); raiz.classList.add("con-halo"); };
    addEventListener("pointermove", e => { if (e.pointerType === "mouse") mover(e.clientX, e.clientY); }, { passive: true });
    addEventListener("pointerdown", e => { mover(e.clientX, e.clientY);
      if (e.pointerType !== "mouse") { clearTimeout(apagarT); apagarT = setTimeout(() => raiz.classList.remove("con-halo"), 1600); } }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => raiz.classList.remove("con-halo"));
    raiz.style.setProperty("--halo-r", Math.round(Math.max(110, Math.min(190, innerWidth * .11))) + "px");
    addEventListener("resize", () => raiz.style.setProperty("--halo-r", Math.round(Math.max(110, Math.min(190, innerWidth * .11))) + "px"));
  })();

  /* ---------- día y noche ----------
     Noche: entre las 19 y las 7 (hora del visitante) o si su dispositivo está en modo oscuro.
     Para probar: agregá #noche o #dia al final de la dirección.                          */
  const oscuro = matchMedia("(prefers-color-scheme: dark)");
  // al tocar la lámpara, la elección del visitante manda mientras dure la visita:
  // se mantiene al ir a otra sección y volver; al recargar o en una visita nueva,
  // la lámpara vuelve a decidir sola según la hora
  const CLAVE_LUZ = "fios-lampara";
  const leerLuz = () => { try { const v = sessionStorage.getItem(CLAVE_LUZ); return v === "on" ? true : v === "off" ? false : null; } catch (e) { return null; } };
  const guardarLuz = v => { try { v === null ? sessionStorage.removeItem(CLAVE_LUZ) : sessionStorage.setItem(CLAVE_LUZ, v ? "on" : "off"); } catch (e) {} };
  try { const nav = performance.getEntriesByType("navigation")[0]; if (nav && nav.type === "reload") guardarLuz(null); } catch (e) {}
  let manual = leerLuz();
  const etiquetaOn = document.createElement("button");
  etiquetaOn.className = "etiqueta etiqueta-on"; etiquetaOn.textContent = "on"; etiquetaOn.setAttribute("aria-label", "Apagar la lámpara");
  etiquetaOn.addEventListener("click", e => { e.stopPropagation(); cambiarLuz(); });
  document.body.appendChild(etiquetaOn);

  /* datos de contacto escritos con "tinta invisible": solo aparecen con la lámpara prendida */
  const CONTACTO = S.contacto || {};
  const tinta = document.createElement("div");
  tinta.className = "tinta-invisible";
  tinta.innerHTML = `
    <a data-k="email"></a>
    <a data-k="celular"></a>
    <a data-k="behance" target="_blank" rel="noopener"></a>`;
  const ponerLink = (k, texto, href) => { const a = tinta.querySelector(`[data-k="${k}"]`); if (!texto) { a.remove(); return; } a.textContent = texto; a.href = href; };
  ponerLink("email", CONTACTO.email, "mailto:" + CONTACTO.email);
  ponerLink("celular", CONTACTO.celular, "https://wa.me/" + String(CONTACTO.celular || "").replace(/\D/g, ""));
  ponerLink("behance", CONTACTO.behance && CONTACTO.behance.replace(/^https?:\/\/(www\.)?/, ""), CONTACTO.behance);
  tinta.addEventListener("click", e => e.stopPropagation());
  tinta.addEventListener("pointermove", e => { e.stopPropagation(); marcar(null); });
  document.body.appendChild(tinta);
  function ubicarTinta() {
    const gal = elems.find(e => e.def.id === "galeria");
    if (!gal) return;
    tinta.style.left = (origen[0] + gal.x * escala) + "px";
    if (L === LAYOUTS.vertical) {           // celular: arriba del marco de la galería
      tinta.style.top = (origen[1] + (gal.y - 150) * escala) + "px";
      tinta.classList.remove("centrada");
    } else {                                // escritorio: en la pared, entre los dos marcos, arriba de la lámpara
      const izq = 960 - 330, der = 960 + 330;    // centrada en la pared
      tinta.style.left = (origen[0] + izq * escala) + "px";
      tinta.style.width = ((der - izq) * escala) + "px";
      tinta.style.top = (origen[1] + 38 * escala) + "px";
      tinta.classList.add("centrada");
    }
    tinta.style.width = (gal.def.w * escala) + "px";
    tinta.style.fontSize = Math.max(11, 22 * escala) + "px";
  }
  function ubicarOn() {
    const lam = elems.find(e => e.def.id === "lampara");
    if (!lam) return;
    etiquetaOn.style.left = (origen[0] + (lam.x + lam.def.w / 2) * escala) + "px";
    etiquetaOn.style.top = Math.max(30, origen[1] + lam.y * escala - 6) + "px";
  }
  function actualizarLuz() {
    const h = new Date().getHours();
    let noche = oscuro.matches || h >= 19 || h < 7;
    if (location.hash === "#noche") noche = true;
    if (location.hash === "#dia") noche = false;
    if (manual !== null) noche = manual;
    raiz.classList.toggle("noche", noche);
    ubicarOn(); ubicarTinta();
    etiquetaOn.classList.toggle("visible", noche);
    tinta.classList.toggle("visible", noche);
  }
  function cambiarLuz() {
    Guia.listo("lampara"); raiz.classList.remove("lampara-espera");
    manual = !raiz.classList.contains("noche");
    guardarLuz(manual);
    actualizarLuz();
  }
  actualizarLuz();
  oscuro.addEventListener("change", actualizarLuz);
  addEventListener("hashchange", () => { manual = null; guardarLuz(null); actualizarLuz(); });
  // al volver con "atrás" el navegador puede reusar la página: releer la elección por las dudas
  addEventListener("pageshow", () => { manual = leerLuz(); actualizarLuz(); });
  setInterval(actualizarLuz, 60000);

  /* ---------- arranque ---------- */
  if (!Guia.ya("lampara")) raiz.classList.add("lampara-espera");
  construir();
  let tam;
  addEventListener("resize", () => {
    clearTimeout(tam);
    tam = setTimeout(() => { const nuevo = elegirLayout(); nuevo !== L ? (construir()) : ajustar(); }, 120);
  });
  Promise.all(recortes).then(ciclo);
})();
