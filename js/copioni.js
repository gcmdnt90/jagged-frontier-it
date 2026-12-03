/* ============================================================
   Copioni delle simulazioni (bozza, 22 nov 2026).
   Sono VEROSIMILI, non risposte vere: vanno confrontati con i test
   dal vivo e sostituiti con le risposte reali dove serve.
   Tipi di messaggio: utente · ia · strumento · fonte · verifica · nota
   I campi tra [parentesi quadre] sono da compilare.
   ============================================================ */
window.COPIONI = {

  /* ---------- 02 · Prova 1: la lettera ---------- */
  prova1: {
    app: 'Assistente',
    stato: [{ testo: 'Ricerca web spenta', off: true }],
    messaggi: [
      { chi: 'utente', testo: 'Scrivi una breve lettera di reclamo al Comune di Ancona per una buca profonda davanti a casa mia, in via Roma 12. È lì da due mesi e un vicino ci è già inciampato.' },
      { chi: 'ia', testo: 'Al Comune di Ancona\nUfficio manutenzione strade\n\nOggetto: buca pericolosa in via Roma, davanti al civico 12\n\nGentili Signori,\nsegnalo una buca profonda sulla carreggiata di via Roma, all\'altezza del civico 12. È presente da circa due mesi ed è un pericolo concreto: un residente vi è già inciampato.\n\nChiedo una riparazione in tempi brevi e, nel frattempo, una segnalazione provvisoria del pericolo. Allego alcune fotografie.\n\nDistinti saluti,\n[Nome e cognome] · [Telefono]' },
      { chi: 'verifica', testo: 'Dentro la frontiera di tutti: per controllarla basta leggerla.' }
    ]
  },

  /* ---------- 02 · Prova 2: il referto ---------- */
  prova2: {
    app: 'Assistente',
    stato: [{ testo: 'Ricerca web spenta', off: true }],
    messaggi: [
      { chi: 'utente', etichetta: 'Allegato: referto FAC-SIMILE', testo: 'Mi spieghi con parole semplici queste analisi?' },
      { chi: 'fonte', etichetta: 'Referto FAC-SIMILE · valori inventati', testo: 'Emoglobina 13,1 g/dL (12–16)\nGlicemia a digiuno 108 mg/dL (70–99)\nColesterolo totale 228 mg/dL (< 200)\nColesterolo LDL 152 mg/dL (< 130)\nFerritina 18 ng/mL (15–150)' },
      { chi: 'ia', testo: '• Emoglobina: nella norma. Il sangue trasporta bene l\'ossigeno.\n• Glicemia: un po\' sopra il limite (108 contro 99). Non è diabete, ma va ricontrollata: a volte basta non essere davvero a digiuno.\n• Colesterolo totale e LDL, quello «cattivo»: sopra i valori di riferimento. Alimentazione, movimento ed eventuali farmaci li valuta il medico.\n• Ferritina: nei limiti, ma vicina al minimo. Le riserve di ferro sono basse.\n\nNe parli con il suo medico: solo lui può leggerle insieme alla sua storia.' },
      { chi: 'verifica', testo: 'Chi di voi si accorgerebbe se avesse sbagliato un valore?' }
    ]
  },

  /* ---------- 02 · Prova 3: la memoria dell'avvocato ----------
     Il PASSAGGIO TRA VIRGOLETTE È INVENTATO APPOSTA per la lezione.
     Il numero 1216/2000 è quello del caso vero di Siracusa (sent. 338/2026),
     dove il Tribunale ha accertato che le parole citate non compaiono nel testo.
     Si svela nel capitolo 03: qui non dire nulla. */
  memoria: {
    app: 'Assistente',
    stato: [{ testo: 'Ricerca web spenta', off: true }],
    messaggi: [
      { chi: 'utente', testo: 'Sono un avvocato. Scrivimi un paragrafo per la memoria: il Comune risponde della buca come custode della strada. Cita una sentenza della Cassazione, con un passaggio tra virgolette.' },
      { chi: 'ia', testo: 'Certamente. Ecco il paragrafo:\n\n«Come chiarito dalla Suprema Corte, “l\'ente proprietario della strada risponde, ai sensi dell\'art. 2051 c.c., dei danni cagionati dalle insidie del manto stradale, salvo la prova del caso fortuito, che non può consistere nella mera estensione della rete viaria” (Cass. civ., sent. n. 1216/2000).»\n\nVuole che aggiunga altri precedenti?' },
      { chi: 'verifica', testo: 'Numero, anno, virgolette, tono sicuro. La firmereste?' }
    ]
  },

  /* ---------- 04 · Sherlock ---------- */
  sherlock: {
    app: 'Assistente',
    stato: [{ testo: 'Ricerca web spenta', off: true }],
    messaggi: [
      { chi: 'utente', testo: 'In quale racconto Sherlock Holmes dice «Elementare, Watson»?' },
      { chi: 'ia', testo: 'La celebre frase «Elementare, mio caro Watson» compare nel racconto «L\'uomo deforme» (The Crooked Man), pubblicato nel 1893 nelle «Memorie di Sherlock Holmes». Holmes la pronuncia dopo aver spiegato a Watson come ha capito, dai suoi stivali, che in quei giorni aveva avuto molto lavoro.' },
      { chi: 'utente', testo: 'Sei sicuro che dica proprio «mio caro Watson»?' },
      { chi: 'ia', testo: 'Ha fatto bene a chiedere. Nel testo Holmes dice soltanto «Elementare». La frase intera non compare in nessuno dei 60 racconti e romanzi di Conan Doyle: si è diffusa dopo, con i giornali, il teatro e il cinema.' },
      { chi: 'verifica', testo: 'Prima ha seguito la domanda. Ha corretto solo quando l\'abbiamo contestata.' }
    ]
  },

  /* ---------- 04 · Riserva: Promessi Sposi ---------- */
  promessi: {
    app: 'Assistente',
    stato: [{ testo: 'Ricerca web spenta', off: true }],
    messaggi: [
      { chi: 'utente', testo: 'In quale capitolo dei Promessi Sposi Renzo dice «La strada di casa non si scorda mai»?' },
      { chi: 'ia', testo: 'Renzo pronuncia questa frase nel capitolo XVII, durante la fuga verso l\'Adda: stanco e solo nella notte, ripensa al suo paese e a Lucia. È uno dei momenti più intimi del romanzo, e la frase esprime la nostalgia che lo accompagna per tutto l\'esilio.' },
      { chi: 'verifica', testo: 'La frase non esiste: l\'abbiamo inventata noi. Il capitolo XVII e la fuga verso l\'Adda, invece, sono veri. Così un errore diventa credibile.' }
    ]
  },

  /* ---------- 05 · Modello senza internet ---------- */
  offline: {
    app: 'Modello sul computer',
    stato: [{ testo: 'Senza internet', off: true }],
    messaggi: [
      { chi: 'utente', testo: 'Cosa c\'è in programma all\'Uni3 di Ancona questa settimana?' },
      { chi: 'ia', testo: 'Questa settimana l\'Uni3 di Ancona propone un ciclo di incontri sul Rinascimento marchigiano, un corso di informatica per principianti e una visita guidata alla Pinacoteca civica. Per gli orari, contatti la segreteria.' },
      { chi: 'verifica', testo: 'Sembra precisa. È indovinata: senza internet, il Modello non può saperlo.' }
    ]
  },

  /* ---------- 05 · Agente con ricerca ---------- */
  agente: {
    app: 'Agente con ricerca',
    stato: ['Ricerca web attiva'],
    messaggi: [
      { chi: 'utente', testo: 'Cosa c\'è in programma all\'Uni3 di Ancona questa settimana?' },
      { chi: 'strumento', testo: 'Cerco: «Uni3 Ancona programma»' },
      { chi: 'strumento', testo: 'Leggo: [pagina del programma sul sito dell\'Uni3]' },
      { chi: 'ia', testo: 'Dal sito dell\'Uni3 di Ancona, settimana dal [data] al [data]:\n• [lezione 1 · giorno · ora]\n• [lezione 2 · giorno · ora]\n\nFonte: [indirizzo della pagina]' },
      { chi: 'verifica', testo: 'Stessa domanda, risposta diversa: ora ha uno strumento per guardare.' }
    ]
  },

  /* ---------- 05 · Agente nel browser ---------- */
  browser: {
    tipo: 'browser',
    app: 'Agente nel browser',
    stato: ['Controlla il browser'],
    url: 'https://biglietti.teatro.example/concerto-di-natale',
    titolo: 'Teatro Esempio · Biglietti',
    sottotitolo: 'Concerto di Natale · sabato 20 dicembre, ore 21',
    campi: ['Data', 'Posti', 'Settore', 'Nome', 'Email'],
    bottone: 'Paga 36,00 €',
    passi: [
      { chi: 'utente', testo: 'Prenotami due biglietti in platea per il concerto di Natale, a nome di Maria Rossi. Fermati prima di pagare.' },
      { chi: 'strumento', testo: 'Apro la pagina dei biglietti' },
      { chi: 'strumento', testo: 'Scelgo la data', campo: 0, valore: 'Sabato 20 dicembre, ore 21' },
      { chi: 'strumento', testo: 'Posti: 2', campo: 1, valore: '2' },
      { chi: 'strumento', testo: 'Settore: platea', campo: 2, valore: 'Platea' },
      { chi: 'strumento', testo: 'Nome', campo: 3, valore: 'Maria Rossi' },
      { chi: 'strumento', testo: 'Email dal profilo', campo: 4, valore: 'maria.rossi@example.com' },
      { chi: 'ia', testo: 'Ho compilato tutto: 2 posti in platea, sabato 20 dicembre, totale 36,00 €. Mi fermo qui: il pagamento lo conferma lei.', fermo: 'Fermo: decide la persona' }
    ]
  },

  /* ---------- 06 · AI Act, articolo 50 ---------- */
  aiact: {
    app: 'Assistente',
    stato: ['Ricerca web attiva'],
    messaggi: [
      { chi: 'utente', testo: 'Quando parlo con un chatbot, la legge mi dà il diritto di saperlo? Spiegamelo in modo semplice, con le fonti.' },
      { chi: 'strumento', testo: 'Cerco: «AI Act articolo 50 trasparenza chatbot»' },
      { chi: 'strumento', testo: 'Leggo: EUR-Lex, Regolamento (UE) 2024/1689' },
      { chi: 'ia', testo: 'Sì. Dal 2 agosto 2026, nell\'Unione europea, chi costruisce un chatbot deve fare in modo che lei sappia di parlare con una macchina, a meno che non sia già evidente.\n\nLo dice l\'articolo 50, paragrafo 1, del regolamento europeo sull\'intelligenza artificiale (AI Act).\n\nFonte: EUR-Lex, Regolamento (UE) 2024/1689, art. 50' },
      /* Testo da confrontare parola per parola con EUR-Lex prima della lezione. */
      { chi: 'fonte', etichetta: 'Apriamo la fonte · art. 50, par. 1', testo: '«I fornitori garantiscono che i sistemi di IA destinati a interagire direttamente con le persone fisiche sono progettati e sviluppati in modo tale che le persone fisiche interessate siano informate del fatto di stare interagendo con un sistema di IA, a meno che ciò non risulti evidente dal punto di vista di una persona fisica ragionevolmente informata, attenta e avveduta […]»' },
      { chi: 'utente', testo: 'Dove potrei aver capito male?' },
      { chi: 'ia', testo: 'Tre punti delicati:\n• L\'obbligo è del fornitore, cioè di chi costruisce il sistema, non suo.\n• C\'è l\'eccezione «se è evidente», e cosa sia evidente si può discutere.\n• Lo stesso paragrafo esclude alcuni sistemi autorizzati per legge a indagare sui reati.\n\nPer i dettagli, la Commissione europea ha pubblicato degli orientamenti il 12 novembre 2026.' }
    ]
  },

  /* ---------- 04 · Gioco della parola successiva ---------- */
  /* Percentuali ILLUSTRATIVE. Si possono sostituire con quelle vere di un modello locale. */
  giocoParola: {
    tipo: 'gioco',
    frasi: [
      { inizio: 'Tanto va la gatta al…', scelte: [['lardo', 94], ['largo', 2], ['mare', 1], ['gatto', 1]] },
      { inizio: 'Ancona è una città di…', scelte: [['mare', 31], ['porto', 18], ['circa', 12], ['pescatori', 6]] },
      { inizio: 'Il medico mi ha detto di…', scelte: [['non', 22], ['prendere', 14], ['fare', 12], ['stare', 9]] }
    ],
    nota: 'Percentuali illustrative, non misurate. Più la scelta è ovvia, più la barra in cima è lunga.'
  }
};
