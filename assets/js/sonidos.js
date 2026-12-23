/* Sonidos de la web, generados en el momento (sin archivos de audio):
   tecla de máquina de escribir, clic de la lámpara y un clic suave para los carteles.
   El navegador solo deja sonar después de que la persona toca algo, así que antes de eso no suena nada. */
(function () {
  let ctx = null, ruido = null;
  const mudo = () => { try { return localStorage.getItem("fios-mudo") === "1"; } catch (e) { return false; } };
  function abrir() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    // ruido blanco corto, base del golpe de la tecla
    ruido = ctx.createBuffer(1, Math.round(ctx.sampleRate * .06), ctx.sampleRate);
    const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ["pointerdown", "keydown", "touchstart"].forEach(t => addEventListener(t, abrir, { capture: true, passive: true }));
  const listo = () => ctx && ctx.state === "running" && !mudo();

  function tecla(vol = .2) {
    if (!listo()) return;
    const t = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = ruido; s.playbackRate.value = .8 + Math.random() * .5;
    f.type = "highpass"; f.frequency.value = 1400 + Math.random() * 900;
    g.gain.setValueAtTime(vol * (.7 + Math.random() * .5), t); g.gain.exponentialRampToValueAtTime(.0008, t + .035);
    s.connect(f).connect(g).connect(ctx.destination); s.start(t); s.stop(t + .05);
  }
  function tono(frec, caida, vol, t) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = frec;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + caida * 6);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + caida * 6 + .02);
  }
  function clic(vol = .3) { if (!listo()) return; const t = ctx.currentTime; tono(1800, .004, vol, t); tono(420, .012, vol * .6, t); }
  // una ráfaga de teclas durante "ms" (para textos que aparecen escritos de golpe)
  let rafagaHasta = 0;
  function teclas(ms) {
    if (!listo()) return;
    const ahora = performance.now(), seguia = rafagaHasta > ahora; rafagaHasta = Math.max(rafagaHasta, ahora + ms);
    if (seguia) return;
    (function otra() { if (performance.now() > rafagaHasta) return; tecla(.14 + Math.random() * .08); setTimeout(otra, 65 + Math.random() * 65); })();
  }
  window.Sonido = { tecla, clic, teclas, lampara: () => clic(.35), suave: () => clic(.14),
    mudo: v => { try { localStorage.setItem("fios-mudo", v ? "1" : "0"); } catch (e) {} } };
})();
