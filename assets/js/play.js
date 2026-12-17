/* Play / pausa: recorre el proyecto solo, con scroll a velocidad tranquila.
   Se frena al tocar pausa, cuando la persona scrollea por su cuenta o al llegar al final.
   En el final, play vuelve a arrancar desde arriba.                                         */
(function () {
  // velocidad en pantallas por segundo: lento donde hay texto para leer, rápido en el resto
  const LEER = .13, PASAR = 1.2;
  const TEXTOS = ".txt, p, h2, h3, li, blockquote, figcaption, dd, [data-leer]";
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
      if (el.closest(".barra, .guia-tag, .play-proy, nav")) return;
      const largo = (el.textContent || "").trim().length; if (largo < 12) return;
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.bottom > H * .12 && r.top < H * .88 && visible(el) && !tapado(el, r))) return;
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

  let anda = false, ult = 0, resto = 0, propio = false, vel = .3;
  const fin = () => Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2;
  function pintar() { document.documentElement.classList.toggle("play-anda", anda); b.innerHTML = anda ? ICON.pausa : ICON.play; b.setAttribute("aria-label", anda ? "Pausar el recorrido" : "Recorrer el proyecto solo"); b.classList.toggle("anda", anda); }
  function paso(t) {
    if (!anda) return;
    const dt = Math.min(64, t - (ult || t)); ult = t;
    if (t - revisado > 180) { revisar(revisado ? t - revisado : 0); revisado = t; }
    vel += ((hayTexto ? LEER : PASAR) - vel) * Math.min(1, dt / 350);   // cambia de velocidad suave, sin saltos
    resto += innerHeight * vel * dt / 1000;
    const px = Math.floor(resto);
    if (px) { resto -= px; propio = true; scrollBy(0, px); }
    // al final: si el proyecto tiene algo más para mostrar (p. ej. la siguiente colección), sigue
    if (fin()) { if (window.PlaySiguiente && window.PlaySiguiente()) { resto = 0; setTimeout(() => { ult = 0; if (anda) requestAnimationFrame(paso); }, 1300); return; } parar(); return; }
    requestAnimationFrame(paso);
  }
  function arrancar() {
    if (fin()) scrollTo(0, 0);
    const espera = window.PlayInicio && window.PlayInicio() ? 1300 : 0;   // si el proyecto se acomoda al arrancar, le da tiempo
    anda = true; ult = 0; resto = 0; revisado = 0; pintar(); setTimeout(() => requestAnimationFrame(paso), espera);
  }
  function parar() { anda = false; pintar(); }
  b.addEventListener("click", () => anda ? parar() : arrancar());
  // si la persona toma el control, se pausa
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, e => { if (anda && !(ev === "keydown" && e.target === b)) parar(); }, { passive: true }));
  b.addEventListener("touchstart", e => e.stopPropagation(), { passive: true });
  pintar();
  window.PlayProyecto = { arrancar, parar };
})();
