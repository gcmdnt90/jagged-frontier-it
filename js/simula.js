/* ============================================================
   Motore delle simulazioni.
   Legge window.COPIONI (js/copioni.js) e costruisce, dentro ogni
   elemento con data-copione="nome":
     - una chat            (tipo assente o "chat")
     - un agente nel browser (tipo "browser")
     - il gioco della parola successiva (tipo "gioco")
   Ogni messaggio è un fragment di Reveal: si avanza con le frecce
   (o con il telecomando) e le risposte compaiono una parola alla volta.
   Ordine di caricamento: copioni.js → simula.js → avvio.js.
   ============================================================ */
(function () {
  var COPIONI = window.COPIONI || {};
  var PAUSA_MS = 45; // tempo tra una parola e l'altra

  /* ---------- utilità DOM ---------- */
  function el(tag, classe, testo) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (testo != null) e.textContent = testo;
    return e;
  }
  function frammento(nodo, indice) {
    nodo.classList.add('fragment');
    nodo.setAttribute('data-fragment-index', indice);
    return nodo;
  }

  /* ---------- chat ---------- */
  var SCRIVE = { ia: true, fonte: true }; // tipi di messaggio che "si scrivono"

  function messaggio(m, indice) {
    var chi = m.chi || 'ia';
    var d = frammento(el('div', 'msg m-' + chi), indice);
    if (m.etichetta) d.appendChild(el('span', 'msg-etichetta', m.etichetta));
    var t = el('span', 'msg-testo', m.testo);
    if (SCRIVE[chi]) t.setAttribute('data-scrivi', '');
    d.appendChild(t);
    return d;
  }

  function finestra(cop) {
    var box = el('div', 'sim');
    var testa = el('div', 'sim-testa');
    testa.appendChild(el('span', '', cop.app || 'Assistente'));
    var stato = el('span', 'sim-stato');
    (cop.stato || []).forEach(function (s) {
      var oggetto = typeof s === 'string' ? { testo: s } : s;
      stato.appendChild(el('span', oggetto.off ? 'off' : '', oggetto.testo));
    });
    testa.appendChild(stato);
    box.appendChild(testa);
    var flusso = el('div', 'sim-flusso');
    box.appendChild(flusso);
    return { box: box, flusso: flusso };
  }

  function chat(nodo, cop, contatore) {
    var f = finestra(cop);
    cop.messaggi.forEach(function (m) { f.flusso.appendChild(messaggio(m, contatore.n++)); });
    nodo.appendChild(f.box);
  }

  /* ---------- agente nel browser ---------- */
  function browser(nodo, cop, contatore) {
    nodo.classList.add('sim-browser');

    var area = el('div', 'browser');
    var barra = el('div', 'browser-barra');
    barra.appendChild(el('span', 'punti', '● ● ●'));
    barra.appendChild(el('span', 'url', cop.url));
    area.appendChild(barra);

    var pagina = el('div', 'pagina');
    pagina.appendChild(el('h4', '', cop.titolo));
    if (cop.sottotitolo) pagina.appendChild(el('p', 'pagina-sotto', cop.sottotitolo));
    var valori = cop.campi.map(function (c) {
      var riga = el('div', 'campo');
      riga.appendChild(el('span', '', c));
      var v = el('span', 'valore');
      riga.appendChild(v);
      pagina.appendChild(riga);
      return v;
    });
    var bottoni = el('div', 'bottoni');
    bottoni.appendChild(el('span', 'bottone', cop.bottone || 'Paga'));
    pagina.appendChild(bottoni);
    area.appendChild(pagina);

    var f = finestra(cop);
    cop.passi.forEach(function (p) {
      var i = contatore.n++;
      f.flusso.appendChild(messaggio(p, i));
      if (p.campo != null) {
        var s = frammento(el('span', '', p.valore), i);
        s.setAttribute('data-scrivi', '');
        valori[p.campo].appendChild(s);
      }
      if (p.fermo) bottoni.appendChild(frammento(el('span', 'fermo', p.fermo), i));
    });

    nodo.appendChild(area);
    nodo.appendChild(f.box);
  }

  /* ---------- gioco della parola successiva ---------- */
  function gioco(nodo, cop, contatore) {
    var box = el('div', 'prossima');
    cop.frasi.forEach(function (fr) {
      var riga = el('div', 'pt-riga');
      var frase = el('p', 'pt-frase');
      frase.appendChild(document.createTextNode(fr.inizio + ' '));
      var buco = el('span', 'buco');
      buco.appendChild(frammento(el('span', '', fr.scelte[0][0]), contatore.n + 1));
      frase.appendChild(buco);

      var barre = frammento(el('div', 'pt-barre'), contatore.n);
      fr.scelte.forEach(function (s) {
        var b = el('div', 'pt-barra');
        b.appendChild(el('span', '', s[0]));
        var traccia = el('span', 'pt-traccia');
        var pieno = el('i');
        pieno.style.width = s[1] + '%';
        traccia.appendChild(pieno);
        b.appendChild(traccia);
        b.appendChild(el('span', 'pt-valore', s[1] + '%'));
        barre.appendChild(b);
      });
      contatore.n += 2;

      riga.appendChild(frase);
      riga.appendChild(barre);
      box.appendChild(riga);
    });
    if (cop.nota) box.appendChild(el('p', 'pt-nota', cop.nota));
    nodo.appendChild(box);
  }

  /* ---------- costruzione: un contatore di fragment per diapositiva ---------- */
  var COSTRUTTORI = { chat: chat, browser: browser, gioco: gioco };

  document.querySelectorAll('.reveal .slides section').forEach(function (sezione) {
    var contatore = { n: 0 };
    sezione.querySelectorAll('[data-copione]').forEach(function (nodo) {
      var nome = nodo.getAttribute('data-copione');
      var cop = COPIONI[nome];
      if (!cop) { nodo.appendChild(el('p', 'msg m-nota', '[Copione mancante: ' + nome + ']')); return; }
      (COSTRUTTORI[cop.tipo || 'chat'] || chat)(nodo, cop, contatore);
    });
  });

  /* ---------- testo che si scrive una parola alla volta ---------- */
  var attivi = [];

  function completaTutti() {
    attivi.forEach(function (a) {
      clearInterval(a.timer);
      a.nodo.textContent = a.testo;
      a.nodo.classList.remove('scrivendo');
    });
    attivi = [];
  }

  function scrivi(nodo) {
    var testo = nodo.getAttribute('data-testo');
    if (testo == null) { testo = nodo.textContent; nodo.setAttribute('data-testo', testo); }
    var parti = testo.split(/(\s+)/);
    var i = 0;
    nodo.textContent = '';
    nodo.classList.add('scrivendo');
    var voce = { nodo: nodo, testo: testo, timer: null };
    voce.timer = setInterval(function () {
      if (i >= parti.length) {
        clearInterval(voce.timer);
        nodo.classList.remove('scrivendo');
        attivi = attivi.filter(function (a) { return a !== voce; });
        return;
      }
      nodo.textContent += parti[i] + (parti[i + 1] || '');
      i += 2;
    }, PAUSA_MS);
    attivi.push(voce);
  }

  var radice = document.querySelector('.reveal');
  if (!radice) return;

  radice.addEventListener('fragmentshown', function (ev) {
    completaTutti();
    var lista = ev.fragments || (ev.fragment ? [ev.fragment] : []);
    lista.forEach(function (f) {
      var nodo = f.hasAttribute('data-scrivi') ? f : f.querySelector('[data-scrivi]');
      if (nodo) scrivi(nodo);
    });
  });
  radice.addEventListener('fragmenthidden', completaTutti);
  radice.addEventListener('slidechanged', completaTutti);
})();
