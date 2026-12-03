/* Pannello dimostrativo dei permessi di un connettore. Nessun servizio collegato. */
(function () {
  var pannello = document.querySelector('[data-permessi]');
  if (!pannello) return;
  var esito = pannello.querySelector('[data-esito]');
  var testi = {
    auto: 'Ha pagato 36,00 € senza chiedere niente a nessuno.',
    chiedi: 'Si ferma: «Confermi il pagamento di 36,00 €?» Decidete voi.',
    blocca: 'Non può pagare: l\'impostazione glielo impedisce.'
  };

  pannello.addEventListener('keydown', function (ev) {
    // Spazio e Invio premono il pulsante senza far avanzare la presentazione.
    if (ev.key === ' ' || ev.key === 'Enter') ev.stopPropagation();
  });

  pannello.addEventListener('click', function (ev) {
    var scelta = ev.target.closest('.perm-scelte button');
    if (scelta) {
      scelta.parentElement.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === scelta));
      });
      esito.value = '';
      esito.removeAttribute('data-stato');
      return;
    }
    if (ev.target.closest('[data-simula]')) {
      var attivo = pannello.querySelector('[data-azione="pagare"] [aria-pressed="true"]');
      var v = attivo ? attivo.getAttribute('data-v') : 'chiedi';
      esito.value = testi[v];
      esito.setAttribute('data-stato', v);
    }
  });
})();
