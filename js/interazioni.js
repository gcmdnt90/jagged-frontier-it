/* ============================================================
   Interazioni d'aula · Edizione G
   1. Contatori alzate di mano + barre proporzionali + ponte live al radar 01
   2. Switcher del radar 02 (Mappa generale ↔ Le 3 prove di oggi)
   3. Dialog Permessi del connettore (Cap. 05)
   4. Semaforo interattivo della delega (Cap. 07)
   5. Selezione interattiva nella Prova finale
   ============================================================ */
(function () {

  /* ---------- 1. Voto per alzata di mano + barre live ---------- */
  function aggiornaBarreMani(contenitore) {
    var bottoni = contenitore.querySelectorAll('[data-voto-btn]');
    var valori = [];
    var max = 0;
    bottoni.forEach(function (b) {
      var v = parseInt(b.querySelector('output').value, 10) || 0;
      valori.push(v);
      if (v > max) max = v;
    });
    bottoni.forEach(function (b, idx) {
      var barra = b.querySelector('.voto-barra');
      if (barra) {
        var pct = max > 0 ? Math.round((valori[idx] / max) * 100) : 0;
        barra.style.setProperty('--fill', pct + '%');
      }
    });
    if (contenitore.id === 'mappa-mani') {
      aggiornaRadarSala(valori, max);
    }
  }

  document.addEventListener('click', function (ev) {
    var azzera = ev.target.closest('[data-voto-azzera]');
    if (azzera) {
      var box = azzera.closest('[data-voto]');
      box.querySelectorAll('output').forEach(function (o) { o.value = '0'; });
      aggiornaBarreMani(box);
      return;
    }
    var btn = ev.target.closest('[data-voto-btn]');
    if (!btn) return;
    var out = btn.querySelector('output');
    var n = parseInt(out.value, 10) || 0;
    out.value = String(Math.max(0, n + (ev.shiftKey ? -1 : 1)));
    aggiornaBarreMani(btn.closest('[data-voto]'));
  });

  /* ---------- 1b. Ponte live: Mappa delle mani → Radar 01 ---------- */
  var radar01PersonaSvg = document.getElementById('radar01-persona');
  var radar01SalaSvg = document.getElementById('radar01-sala');
  var radar01SalaPoly = document.getElementById('radar01-sala-poly');
  var radar01Nota = document.getElementById('radar01-nota');
  var radar01DefaultSala = '300,98 468,203 402,359 300,362 214,350 156,217';
  var radar01HaDati = false;

  var ASSI_01 = [
    [0, -1],
    [0.866, -0.5],
    [0.866, 0.5],
    [0, 1],
    [-0.866, 0.5],
    [-0.866, -0.5]
  ];

  function aggiornaRadarSala(valori, max) {
    if (!radar01SalaPoly) return;
    if (max <= 0) {
      radar01HaDati = false;
      radar01SalaPoly.setAttribute('points', radar01DefaultSala);
      return;
    }
    radar01HaDati = true;
    var pts = valori.slice(0, 6).map(function (v, idx) {
      var ratio = 0.22 + (v / max) * 0.78;
      var r = 210 * ratio;
      var x = Math.round(300 + ASSI_01[idx][0] * r);
      var y = Math.round(300 + ASSI_01[idx][1] * r);
      return x + ',' + y;
    });
    radar01SalaPoly.setAttribute('points', pts.join(' '));
  }

  document.querySelectorAll('[data-radar01]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modo = btn.getAttribute('data-radar01');
      document.querySelectorAll('[data-radar01]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (radar01PersonaSvg && radar01SalaSvg) {
        radar01PersonaSvg.hidden = modo !== 'persona';
        radar01SalaSvg.hidden = modo !== 'sala';
      }
      if (radar01Nota) {
        if (modo === 'sala') {
          radar01Nota.textContent = radar01HaDati
            ? 'Profilo costruito dalle alzate di mano appena raccolte in sala.'
            : 'Nessuna mano contata prima: profilo indicativo sulle 6 voci della sala.';
        } else {
          radar01Nota.textContent = 'Schema illustrativo, non misurato.';
        }
      }
    });
  });

  /* ---------- 2. Switcher del Radar 02 (Mappa generale ↔ Le 3 prove) ---------- */
  document.querySelectorAll('[data-radar02]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modo = btn.getAttribute('data-radar02');
      document.querySelectorAll('[data-radar02]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      var svgGen = document.getElementById('radar02-generale');
      var svg3 = document.getElementById('radar02-prove');
      if (svgGen && svg3) {
        svgGen.hidden = modo !== 'generale';
        svg3.hidden = modo !== 'prove';
      }
    });
  });

  /* ---------- 3. Permessi del connettore (Cap. 05) ---------- */
  var pannello = document.getElementById('permessi-connettore');
  var apri = document.querySelector('[data-apri-connettore]');
  if (pannello && apri) {
    var esito = pannello.querySelector('output');
    var prova = pannello.querySelector('[data-prova-pagamento]');
    var conferma = pannello.querySelector('[data-conferma-pagamento]');
    var permessoPagamento = pannello.querySelector('[name="paga"]');
    var descrizioni = {
      auto: 'Automatico: l’agente esegue l’azione senza fermarsi.',
      manuale: 'Manuale: l’agente si ferma e chiede la vostra conferma.',
      bloccato: 'Bloccato: lo strumento non è accessibile all’agente.'
    };
    var risultati = {
      auto: '⚠ Pagamento eseguito automaticamente senza conferma.',
      manuale: '✋ Richiesta di conferma per 36,00 € — decide la persona.',
      bloccato: '⛔ Pagamento bloccato: l’agente non ha il permesso.'
    };

    apri.addEventListener('click', function () { pannello.showModal(); });
    pannello.addEventListener('close', function () { apri.focus(); });

    pannello.addEventListener('change', function (evento) {
      conferma.hidden = true;
      var riga = evento.target.closest('.connettore-riga');
      if (riga) riga.setAttribute('data-livello', evento.target.value);
      esito.value = descrizioni[evento.target.value] || '';
    });

    prova.addEventListener('click', function () {
      var modalita = permessoPagamento.value;
      esito.value = risultati[modalita];
      conferma.hidden = modalita !== 'manuale';
    });

    function chiudiConferma(msg) {
      esito.value = msg;
      conferma.hidden = true;
      prova.focus();
    }
    conferma.querySelector('[data-conferma]').addEventListener('click', function () {
      chiudiConferma('✓ Conferma registrata nella simulazione.');
    });
    conferma.querySelector('[data-annulla]').addEventListener('click', function () {
      chiudiConferma('✕ Pagamento annullato dalla persona.');
    });
  }

  /* ---------- 4. Semaforo della delega (Cap. 07) ---------- */
  var STATI_DELEGA = [
    { key: '', label: 'Da decidere' },
    { key: 'si', label: 'Sì, con controllo' },
    { key: 'dipende', label: 'Solo preparazione' },
    { key: 'mai', label: 'Mai' }
  ];
  document.querySelectorAll('[data-delega-card]').forEach(function (card) {
    card.addEventListener('click', function () {
      var curr = parseInt(card.getAttribute('data-idx') || '0', 10);
      var next = (curr + 1) % STATI_DELEGA.length;
      card.setAttribute('data-idx', String(next));
      card.setAttribute('data-stato', STATI_DELEGA[next].key);
      var badge = card.querySelector('.delega-stato');
      if (badge) badge.textContent = STATI_DELEGA[next].label;
    });
  });

  /* ---------- 5. Prova finale: scelta interattiva ---------- */
  document.querySelectorAll('.prova-finale-opzione').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var gruppo = btn.closest('.prova-finale-opzioni');
      if (!gruppo) return;
      gruppo.querySelectorAll('.prova-finale-opzione').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  /* ---------- 6. Pannello inline Permessi del connettore (Cap. 05) ---------- */
  var permPanel = document.querySelector('[data-permessi]');
  if (permPanel) {
    var permEsito = permPanel.querySelector('[data-esito]');
    var permConferma = permPanel.querySelector('[data-perm-conferma]');
    var permTesti = {
      auto: '⚠ Ha pagato 36,00 € senza chiedere niente a nessuno.',
      chiedi: '✋ Si ferma: «Confermi il pagamento di 36,00 €?» Decidete voi.',
      blocca: '⛔ Non può pagare: l\'impostazione glielo impedisce.'
    };

    permPanel.addEventListener('keydown', function (ev) {
      if (ev.key === ' ' || ev.key === 'Enter') ev.stopPropagation();
    });

    permPanel.addEventListener('click', function (ev) {
      var scelta = ev.target.closest('.perm-scelte button');
      if (scelta) {
        var val = scelta.getAttribute('data-v');
        scelta.parentElement.querySelectorAll('button').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === scelta));
        });
        var riga = scelta.closest('.perm-riga');
        if (riga && val) riga.setAttribute('data-livello', val);
        if (permEsito) {
          permEsito.value = '';
          permEsito.removeAttribute('data-stato');
        }
        if (permConferma) permConferma.hidden = true;
        return;
      }
      if (ev.target.closest('[data-simula]')) {
        var attivo = permPanel.querySelector('[data-azione="pagare"] [aria-pressed="true"]');
        var v = attivo ? attivo.getAttribute('data-v') : 'chiedi';
        if (permEsito) {
          permEsito.value = permTesti[v];
          permEsito.setAttribute('data-stato', v);
        }
        if (permConferma) permConferma.hidden = v !== 'chiedi';
        return;
      }
      if (ev.target.closest('[data-perm-ok]')) {
        if (permEsito) {
          permEsito.value = '✓ Pagamento confermato da voi nella simulazione.';
          permEsito.setAttribute('data-stato', 'ok');
        }
        if (permConferma) permConferma.hidden = true;
        return;
      }
      if (ev.target.closest('[data-perm-no]')) {
        if (permEsito) {
          permEsito.value = '✕ Pagamento annullato da voi.';
          permEsito.setAttribute('data-stato', 'blocca');
        }
        if (permConferma) permConferma.hidden = true;
      }
    });
  }
})();
