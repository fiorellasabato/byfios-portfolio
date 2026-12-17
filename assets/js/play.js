/* Play / pausa: recorre el proyecto solo, con scroll a velocidad tranquila.
   Se frena al tocar pausa, cuando la persona scrollea por su cuenta o al llegar al final.
   En el final, play vuelve a arrancar desde arriba.                                         */
(function () {
  // velocidad en pantallas por segundo: lento donde hay texto para leer, rápido en el resto
  const LEER = .13, PASAR = +(document.body.dataset.playVel || 1.2);   // cada proyecto puede pedir su velocidad con data-play-vel en el body
  const TEXTOS = ".txt, p, h2, h3, li, blockquote, figcaption, dd, .escribe, [data-leer]";
  const visible = el => { for (let n = el, k = 0; n && k < 6; n = n.parentElement, k++) { const c = getComputedStyle(n); if (c.visibility === "hidden" || c.display === "none" || +c.opacity < .4) return false; } return true; };
  // cada texto tiene un tiempo de lectura según su largo; una vez leído, ya no frena
  const leido = new Map();
  let hayTexto = false, revisado = 0;
  const tapado = (el, r) => { const x = r.left + r.width / 2, y = r.top + r.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return true;
    const h = document.elementFromPoint(x, y); return !h || !(el.contains(h) || h.contains(el) || (el.parentElement && el.parentElement.contains(h))); };
  function revisar(dt) {
    const H = innerHeight;
    hayTexto = false;
    document.querySelectorAll(TEXTOS).forEach(el => {
      if (el.closest(".barra, .guia-tag, .play-proy, nav, [data-sin-leer]")) return;   // data-sin-leer: epígrafes que no hace falta frenar a leer
      const largo = (el.textContent || "").trim().length; if (largo < 12) return;
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.bottom > H * .12 && r.top < H * .88 && visible(el) && !tapado(el, r))) return;
      // no frenar a leer con la sección a medio entrar: primero que la sección llegue arriba (o que sea el final)
      const sec = el.closest("section, .modulo"); if (sec && !fin()) { const q = sec.getBoundingClientRect(); if (q.height < H * .95 ? q.top + q.height / 2 > H * .56 : q.top > H * .15) return; }
      const ya = leido.get(el) || 0, tope = Math.min(7000, 1600 + largo * 45);
      if (ya < tope) { leido.set(el, ya + dt); hayTexto = true; }
    });
  }
  const ICON = {
    play: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.8v12.4L16 10z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    pausa: `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="4" width="3.4" height="12" rx=".6" fill="currentColor"/><rect x="11.6" y="4" width="3.4" height="12" rx=".6" fill="currentColor"/></svg>`
  };
  const b = document.createElement("button");
  b.type = "button"; b.className = "play-proy";
  document.body.appendChild(b);

  let anda = false, ult = 0, resto = 0, propio = false, vel = .3, quieto = 0;
  const parados = new Set();
  const fin = () => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2;
  function pintar() { document.documentElement.classList.toggle("play-anda", anda); b.innerHTML = anda ? ICON.pausa : ICON.play; b.setAttribute("aria-label", anda ? "Pausar el recorrido" : "Recorrer el proyecto solo"); b.classList.toggle("anda", anda); }
  function paso(t) {
    if (!anda) return;
    const dt = Math.min(64, t - (ult || t)); ult = t;
    // paradas: un módulo con data-pausa="ms" se queda quieto ese tiempo cuando llega al centro de la pantalla (una vez por recorrido)
    if (!quieto) { const H = innerHeight; for (const el of document.querySelectorAll("[data-pausa]")) { if (parados.has(el)) continue;
      const r = el.getBoundingClientRect();
      // data-pausa-en="fin": se frena cuando termina el módulo (su animación ya está completa); si no, cuando ocupa la pantalla
      // algo más bajo que la pantalla se frena centrado (o donde quede, si ya es el final de la página)
      const centrado = Math.abs(r.top + r.height / 2 - H / 2) < H * .05 || (fin() && r.top >= -4 && r.bottom <= H + 4);
      const llega = r.height < H * .95 ? centrado
        : el.dataset.pausaEn === "fin" ? (r.bottom <= H + 6 && r.bottom >= H * .8) : (r.top <= H * .12 && r.bottom >= H * .88);
      if (llega) { parados.add(el); const ms = +el.dataset.pausa || 3000; quieto = t + ms;
        el.dispatchEvent(new CustomEvent("play-pausa", { detail: { ms }, bubbles: true }));   // el proyecto puede mostrar algo mientras está quieto
        break; } } }
    if (quieto) { if (t < quieto) { ult = t; requestAnimationFrame(paso); return; } quieto = 0; }
    if (t - revisado > 180) { revisar(revisado ? t - revisado : 0); revisado = t; }
    let pasar = PASAR;   // data-vel en una sección: su propia velocidad (pantallas por segundo) mientras ocupa el centro
    for (const el of document.querySelectorAll("[data-vel]")) { const r = el.getBoundingClientRect(); if (r.top < innerHeight / 2 && r.bottom > innerHeight / 2) { pasar = +el.dataset.vel; break; } }
    vel += ((hayTexto ? Math.min(LEER, pasar) : pasar) - vel) * Math.min(1, dt / 350);   // cambia de velocidad suave, sin saltos
    resto += innerHeight * vel * dt / 1000;
    const px = Math.floor(resto);
    if (px) { resto -= px; propio = true; scrollBy(0, px); }
    // al final: si el proyecto tiene algo más para mostrar (p. ej. la siguiente colección), sigue
    if (fin()) {
      // al final: si queda alguna parada a la vista sin hacer, primero esa
      const H = innerHeight; if ([...document.querySelectorAll("[data-pausa]")].some(el => { if (parados.has(el)) return false; const r = el.getBoundingClientRect(); return r.top >= -4 && r.bottom <= H + 4 && r.height > 0; })) { requestAnimationFrame(paso); return; }
      if (window.PlaySiguiente && window.PlaySiguiente()) { resto = 0; setTimeout(() => { ult = 0; if (anda) requestAnimationFrame(paso); }, 1300); return; } parar(); return; }
    requestAnimationFrame(paso);
  }
  function arrancar() {
    if (fin()) scrollTo(0, 0);
    const espera = window.PlayInicio && window.PlayInicio() ? 1300 : 0;   // si el proyecto se acomoda al arrancar, le da tiempo
    if (scrollY < 10) { parados.clear();   // la portada ya la estuviste mirando: no se queda quieta al arrancar
      document.querySelectorAll("[data-pausa]").forEach(el => { if (el.getBoundingClientRect().top < innerHeight * .12) parados.add(el); }); }
    anda = true; ult = 0; resto = 0; revisado = 0; quieto = 0; pintar(); setTimeout(() => requestAnimationFrame(paso), espera);
  }
  function parar() { anda = false; quieto = 0; pintar(); document.dispatchEvent(new Event("play-corta")); }
  b.addEventListener("click", () => anda ? parar() : arrancar());
  // si la persona toma el control, se pausa
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, e => { if (anda && !(ev === "keydown" && e.target === b)) parar(); }, { passive: true }));
  b.addEventListener("touchstart", e => e.stopPropagation(), { passive: true });
  pintar();
  // la manito señala el play hasta que lo tocan (o hasta que la persona ya bajó una pantalla por su cuenta)
  if (window.Guia) {
    const m = Guia.mano({ clase: "pulsa guia-play" });
    // compu: debajo del botón, apuntando hacia arriba · celu (botón abajo a la derecha): a su izquierda, apuntando hacia él
    const ubicar = () => { const r = b.getBoundingClientRect(), celu = innerWidth < 760; m.el.classList.toggle("lado", celu);
      celu ? m.a(r.left - 3, r.top + r.height / 2) : m.a(r.left + r.width / 2, r.bottom - 3); };
    ubicar(); addEventListener("resize", ubicar);
    const sacar = () => { if (!m.el.isConnected) return; m.ir(); removeEventListener("scroll", alBajar); };
    const alBajar = () => { if (scrollY > innerHeight && !anda) sacar(); };
    b.addEventListener("click", sacar); addEventListener("scroll", alBajar, { passive: true });
  }
  window.PlayProyecto = { arrancar, parar };
})();
