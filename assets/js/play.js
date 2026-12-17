/* Play / pausa: recorre el proyecto solo, con scroll a velocidad tranquila.
   Se frena al tocar pausa, cuando la persona scrollea por su cuenta o al llegar al final.
   En el final, play vuelve a arrancar desde arriba.                                         */
(function () {
  // velocidad en pantallas por segundo: lento donde hay texto para leer, rápido en el resto
  const LEER = .13, PASAR = .75;
  const TEXTOS = ".txt, p, h2, h3, li, blockquote, figcaption, dd, [data-leer]";
  const visible = el => { for (let n = el, k = 0; n && k < 6; n = n.parentElement, k++) { const c = getComputedStyle(n); if (c.visibility === "hidden" || c.display === "none" || +c.opacity < .4) return false; } return true; };
  let hayTexto = false, revisado = 0;
  function revisar() {
    const H = innerHeight;
    hayTexto = [...document.querySelectorAll(TEXTOS)].some(el => {
      if (el.closest(".barra, .guia-tag, .play-proy, nav")) return false;
      if ((el.textContent || "").trim().length < 12) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > H * .12 && r.top < H * .88 && visible(el);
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
  function pintar() { b.innerHTML = anda ? ICON.pausa : ICON.play; b.setAttribute("aria-label", anda ? "Pausar el recorrido" : "Recorrer el proyecto solo"); b.classList.toggle("anda", anda); }
  function paso(t) {
    if (!anda) return;
    const dt = Math.min(64, t - (ult || t)); ult = t;
    if (t - revisado > 180) { revisado = t; revisar(); }
    vel += ((hayTexto ? LEER : PASAR) - vel) * Math.min(1, dt / 350);   // cambia de velocidad suave, sin saltos
    resto += innerHeight * vel * dt / 1000;
    const px = Math.floor(resto);
    if (px) { resto -= px; propio = true; scrollBy(0, px); }
    if (fin()) { parar(); return; }
    requestAnimationFrame(paso);
  }
  function arrancar() {
    if (fin()) scrollTo(0, 0);
    anda = true; ult = 0; resto = 0; pintar(); requestAnimationFrame(paso);
  }
  function parar() { anda = false; pintar(); }
  b.addEventListener("click", () => anda ? parar() : arrancar());
  // si la persona toma el control, se pausa
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, e => { if (anda && !(ev === "keydown" && e.target === b)) parar(); }, { passive: true }));
  b.addEventListener("touchstart", e => e.stopPropagation(), { passive: true });
  pintar();
  window.PlayProyecto = { arrancar, parar };
})();
