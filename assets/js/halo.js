/* halo de luz que sigue al puntero (compu) o aparece donde tocás (celular).
   Deja en <html>: --mx/--my (pantalla), --hx/--hy (página, con el scroll) y --halo-r; y la clase "con-halo" mientras está. */
(function () {
  const raiz = document.documentElement;
  let x = -999, y = -999, apagarT;
  const poner = () => { raiz.style.setProperty("--mx", x + "px"); raiz.style.setProperty("--my", y + "px");
    raiz.style.setProperty("--hx", (x + scrollX) + "px"); raiz.style.setProperty("--hy", (y + scrollY) + "px"); };
  const mover = (cx, cy) => { x = cx; y = cy; poner(); raiz.classList.add("con-halo"); };
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") mover(e.clientX, e.clientY); }, { passive: true });
  addEventListener("pointerdown", e => { mover(e.clientX, e.clientY);
    if (e.pointerType !== "mouse") { clearTimeout(apagarT); apagarT = setTimeout(() => raiz.classList.remove("con-halo"), 1600); } }, { passive: true });
  addEventListener("scroll", poner, { passive: true });
  raiz.addEventListener("mouseleave", () => raiz.classList.remove("con-halo"));
  // puntito de luz en el centro (en compu, donde el halo reemplaza a la flecha del mouse)
  const punto = document.createElement("div"); punto.className = "halo-punto"; punto.setAttribute("aria-hidden", "true"); document.body.appendChild(punto);
  const radio = () => raiz.style.setProperty("--halo-r", Math.round(Math.max(110, Math.min(190, innerWidth * .11))) + "px");
  radio(); addEventListener("resize", radio);
})();
