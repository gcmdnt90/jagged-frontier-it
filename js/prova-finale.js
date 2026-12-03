/* Registra la scelta della sala. La soluzione è un frammento di Reveal. */
(function () {
  var opzioni = document.querySelectorAll('.prova-finale-opzione');
  opzioni.forEach(function (opzione) {
    opzione.addEventListener('keydown', function (evento) {
      // La barra spaziatrice attiva il pulsante senza avanzare in Reveal.
      if (evento.key === ' ' || evento.key === 'Enter') evento.stopPropagation();
    });
    opzione.addEventListener('click', function () {
      var attiva = opzione.getAttribute('aria-pressed') !== 'true';
      opzioni.forEach(function (altra) {
        altra.setAttribute('aria-pressed', String(attiva && altra === opzione));
      });
    });
  });
})();
