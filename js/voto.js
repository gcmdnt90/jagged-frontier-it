/* Voto per alzata di mano: il relatore conta le mani e clicca.
   Clic = +1, Maiusc+clic = −1, "Azzera" riporta a zero. */
(function () {
  document.addEventListener('click', function (ev) {
    var azzera = ev.target.closest('[data-voto-azzera]');
    if (azzera) {
      azzera.closest('[data-voto]').querySelectorAll('output').forEach(function (o) { o.value = '0'; });
      return;
    }
    var btn = ev.target.closest('[data-voto-btn]');
    if (!btn) return;
    var out = btn.querySelector('output');
    var n = parseInt(out.value, 10) || 0;
    out.value = String(Math.max(0, n + (ev.shiftKey ? -1 : 1)));
  });
})();
