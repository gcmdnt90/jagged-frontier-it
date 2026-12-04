/* ============================================================
   Avvio della presentazione · Edizione G ("Scultura di Carta & Pantone")
   Reveal.js + barra e controlli sincronizzati sul Pantone attivo.
   ============================================================ */
(function () {
  var config = {};
  try { config = JSON.parse(document.getElementById('config').textContent); } catch (e) {}

  var radice = document.documentElement;
  if (config.bozza) radice.classList.add('bozza-attiva');

  function alternaBozza() { radice.classList.toggle('bozza-attiva'); }

  var COLORI_PARTE = {
    '0': '#14171f',
    '1': '#1b56c6',
    '2': '#cf3d1a',
    'A': '#187a4b',
    '3': '#693b9e'
  };

  function aggiornaColoreProgresso(slide) {
    if (!slide) return;
    var p = slide.getAttribute('data-parte') || '0';
    radice.style.setProperty('--progress-acc', COLORI_PARTE[p] || COLORI_PARTE['0']);
  }

  Reveal.initialize({
    width: 1280,
    height: 720,
    margin: 0,
    center: false,
    hash: true,
    controls: true,
    progress: true,
    slideNumber: 'c/t',
    transition: 'fade',
    transitionSpeed: 'fast',
    backgroundTransition: 'none',
    autoAnimateDuration: 0.55,
    autoAnimateEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    keyboard: { 86: alternaBozza }, // V = mostra/nasconde i segni di bozza
    keyboardCondition: function () { return !document.querySelector('.connettore[open]'); },
    plugins: window.RevealNotes ? [window.RevealNotes] : []
  });

  Reveal.on('ready', function (ev) { aggiornaColoreProgresso(ev.currentSlide); });
  Reveal.on('slidechanged', function (ev) { aggiornaColoreProgresso(ev.currentSlide); });

  document.addEventListener('click', function (ev) {
    var voce = ev.target.closest('[data-vai]');
    if (!voce) return;
    var meta = document.getElementById(voce.getAttribute('data-vai'));
    if (!meta) return;
    var i = Reveal.getIndices(meta);
    Reveal.slide(i.h, i.v);
  });
})();
