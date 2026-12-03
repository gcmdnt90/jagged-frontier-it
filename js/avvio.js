/* Avvio della presentazione: Reveal, modalità bozza, indice cliccabile. */
(function () {
  var config = {};
  try { config = JSON.parse(document.getElementById('config').textContent); } catch (e) {}

  var radice = document.documentElement;
  if (config.bozza) radice.classList.add('bozza-attiva');

  function alternaBozza() { radice.classList.toggle('bozza-attiva'); }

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
    keyboard: { 86: alternaBozza }, // V = mostra/nasconde i segni di bozza
    plugins: window.RevealNotes ? [window.RevealNotes] : []
  });

  // Indice: ogni voce porta alla prima diapositiva del capitolo.
  document.addEventListener('click', function (ev) {
    var voce = ev.target.closest('[data-vai]');
    if (!voce) return;
    var meta = document.getElementById(voce.getAttribute('data-vai'));
    if (!meta) return;
    var i = Reveal.getIndices(meta);
    Reveal.slide(i.h, i.v);
  });
})();
