/* Guía de uso compartida por toda la web:
   - tag: papelito crema con borde y texto azul (Courier Prime), entra deslizándose desde la izquierda
     y se va deslizando hacia la derecha apenas la persona hace la acción. Nada de fades.
   - flecha: flecha dibujada a mano (azul) que acompaña un tag ("bajá").
   - mano: manito dibujada que señala y "hace clic" sobre algo.
   Cada guía aparece una sola vez por visita (sessionStorage).                                  */
(function () {
  const tactil = matchMedia("(hover: none)").matches;
  const verbo = (celu, compu) => tactil ? celu : compu;
  const clave = k => "fios-guia-" + k;
  const ya = k => { try { return sessionStorage.getItem(clave(k)) === "1"; } catch (e) { return false; } };
  const listo = k => { try { sessionStorage.setItem(clave(k), "1"); } catch (e) {} };

  // flecha a mano, con un borde de papel para que se lea sobre fotos y packs
  const TRAZO = `<path d="M21 4c-2 9 2 17 0 27s-3 18 -1 31"/><path d="M9 50c4 5 8 9 11 13c3-5 7-9 12-13"/>`;
  const FLECHA = `<svg viewBox="0 0 40 70" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g stroke="#fcfbf8" stroke-width="7">${TRAZO}</g><g stroke="currentColor" stroke-width="2.6">${TRAZO}</g></svg>`;
  const MANO = `<svg viewBox="0 0 44 56" aria-hidden="true"><path fill="#fcfbf8" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"
    d="M15 31V7.5c0-2.2 1.6-3.8 3.5-3.8s3.5 1.6 3.5 3.8V23c0-2 1.5-3.3 3.3-3.3s3.3 1.4 3.3 3.3v2c0-1.9 1.5-3.2 3.3-3.2s3.2 1.3 3.2 3.2v2.3c0-1.8 1.4-3 3.1-3s3 1.3 3 3.1V37c0 8-5 15-13.5 15h-3C17 52 13.5 48 10 43l-6-8.5c-1.3-1.9-.9-4 .8-5.1 1.7-1.1 3.8-.6 5.1 1.1z"/>
    <path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M22 23v8M28.6 25v6M35.1 27.3v4"/></svg>`;

  function tag(texto, o = {}) {
    const el = document.createElement("div");
    el.className = "guia-tag" + (o.clase ? " " + o.clase : "");
    el.setAttribute("role", "note");
    el.innerHTML = (o.flecha ? `<span class="guia-flecha">${FLECHA}</span>` : "") + `<span class="guia-txt">${texto}</span>`;
    (o.en || document.body).appendChild(el);
    if (o.estilo) Object.assign(el.style, o.estilo);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add("entra"); if (window.Sonido) Sonido.suave(); }));   // clic suave al aparecer (si la persona ya tocó algo)
    let fuera = false;
    const api = { el, ir() { if (fuera) return; fuera = true; if (o.clave) listo(o.clave); el.classList.add("sale"); setTimeout(() => el.remove(), 700); } };
    return api;
  }

  /* manito: se ubica con la punta del dedo sobre el punto (x, y) de la pantalla y hace clic */
  function mano(o = {}) {
    const el = document.createElement("div");
    el.className = "guia-mano" + (o.clase ? " " + o.clase : "");
    el.innerHTML = MANO;
    (o.en || document.body).appendChild(el);
    const api = {
      el,
      a(x, y) { el.style.left = x + "px"; el.style.top = y + "px"; return api; },
      clic() { el.classList.remove("clic"); void el.offsetWidth; el.classList.add("clic"); return api; },
      ir() { el.classList.add("sale"); setTimeout(() => el.remove(), 700); }
    };
    return api;
  }

  window.Guia = { tactil, verbo, ya, listo, tag, mano, FLECHA, MANO };
})();
