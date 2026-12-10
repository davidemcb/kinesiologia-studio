// Piano di Laura · proposta in abbonamento annuale (due formule), 11 dicembre 2026
// Si apre con: percorso/?p=laura
// Nota: qui i blocchi del modello sono usati per una proposta annuale, non per un percorso dopo la prima seduta.
window.PIANO = {
  etichetta: "Che Postura! · Il tuo percorso",
  titolo: "Il percorso di Laura",
  sottotitolo: "Un anno di lavoro, uno strato alla volta",
  intro: "Laura, questa è la proposta che ho pensato per te: un percorso lungo un anno, con un appuntamento fisso ogni mese. Ogni tappa lavora su uno strato del corpo, lo consolida e poi passa a quello successivo. Puoi sceglierlo in due formule: qui trovi come funzionano, cosa si fa mese per mese e quanto costano.",
  bollino: "12 mesi\n2 formule",
  firma: "Dott. Davide Scuderi · Kinesiologia Studio · Modena · 11 dicembre 2026",
  pie: "Che Postura! · Il percorso di Laura",

  trovato: {
    etichetta: "L'idea",
    titolo: "Non una seduta quando fa male, ma un lavoro che va avanti.",
    colonne: [
      { titolo: "Da dove si parte", punti: [
        "Il corpo è fatto a strati: sotto la pelle c'è un tessuto che avvolge tutto, sotto ci sono i muscoli, sotto ancora le articolazioni.",
        "Una tensione che dura da tempo non sta in uno strato solo: li attraversa tutti.",
        "Con una seduta ogni tanto si lavora su quello che fa male quel giorno, e poi si ricomincia da capo."
      ]},
      { titolo: "Come si lavora", punti: [
        "Ogni tappa ha uno strato su cui lavorare.",
        "Prima lo si tratta, poi lo si consolida: si controlla che il risultato tenga.",
        "Solo quando tiene si passa al livello successivo, più in profondità.",
        "Si parte dall'esterno e si scende: così non c'è mai bisogno di forzare."
      ]},
      { titolo: "Dove si arriva", punti: [
        "Un corpo che si muove più libero e che si stanca meno.",
        "Un benessere che riguarda il corpo e la testa insieme: quando il corpo molla, anche il resto respira.",
        "Poi il risultato si mantiene, e alla fine si lavora per migliorare ancora."
      ], accento: "Il ritmo fisso è quello che fa la differenza: il corpo cambia con la regolarità, non con la seduta fatta ogni tanto." }
    ],
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica."
  },

  correlazioni: {
    etichetta: "Gli strati",
    titolo: "Dalla superficie alla profondità: su cosa mettiamo le mani",
    intestazione: ["Strato", "Che cos'è", "Cosa succede se resta teso", "Cosa facciamo"],
    righe: [
      ["Fascia superficiale", "La fascia è un tessuto sottile e resistente. Quella superficiale sta appena sotto la pelle e avvolge tutto il corpo, come una tuta aderente.", "La pelle scorre male sui muscoli, ci si sente rigidi e \"stretti\", e ogni lavoro più profondo diventa faticoso.", "Lavoro lento e ampio per ridarle morbidezza e scorrimento."],
      ["Fascia profonda", "Sono le guaine che avvolgono ogni muscolo e li collegano tra loro, dalla testa ai piedi.", "Una tensione in un punto tira su un altro, anche lontano: per questo a volte fa male dove il problema non c'è.", "Si seguono le linee di tensione e si liberano i punti in cui i tessuti sono incollati."],
      ["Muscoli", "La parte che si contrae e ti fa muovere.", "Alcuni restano corti e sempre accesi, altri smettono di lavorare. Il corpo si muove, ma compensando.", "Si rilasciano quelli troppo tesi e si risvegliano quelli che lavorano poco."],
      ["Articolazioni", "I punti in cui le ossa si incontrano e si muovono una sull'altra.", "Perdono una parte del loro movimento, e quel movimento lo deve fare qualcun altro al posto loro.", "Si ridà loro il movimento che manca, con manovre dolci e senza scatti."]
    ],
    nota: "L'ordine non è casuale: un'articolazione si muove bene solo se i muscoli e la fascia che le stanno attorno la lasciano libera."
  },

  seduta1: {
    etichetta: "Come funziona ogni tappa",
    titolo: "Tre tempi che si ripetono: lavoro, consolido, passo oltre",
    colonne: [
      { titolo: "1 · Si lavora", punti: [
        "Controllo all'inizio della seduta: da dove partiamo oggi",
        "Trattamento sullo strato della tappa",
        "Controllo alla fine, sulle stesse cose: cosa è cambiato"
      ]},
      { titolo: "2 · Si consolida", punti: [
        "Alla seduta dopo si guarda se il risultato ha tenuto",
        "Si ripassa quello che si è richiuso",
        "Si aggiusta quello che fai tu tra una seduta e l'altra"
      ]},
      { titolo: "3 · Si passa al livello successivo", punti: [
        "Quando lo strato tiene, si scende a quello sotto",
        "Se non tiene ancora, ci si ferma lì una seduta in più",
        "Ogni seduta finisce con l'appuntamento successivo già fissato"
      ], accento: "Il passaggio da uno strato all'altro lo decidono i controlli, non il calendario." }
    ]
  },

  percorso: {
    etichetta: "Il percorso · dodici mesi",
    titolo: "Sei tappe da due mesi, dalla fascia al miglioramento",
    intestazione: ["Tappa", "Su cosa lavoriamo", "Perché adesso", "Si passa oltre quando"],
    righe: [
      ["1 · Fascia superficiale\nmesi 1 e 2", "Il tessuto appena sotto la pelle, su tutto il corpo.", "È lo strato più esterno: finché è teso, non si arriva sotto senza forzare.", "I tessuti scorrono e il tocco non dà più fastidio."],
      ["2 · Fascia profonda\nmesi 3 e 4", "Le guaine dei muscoli e le linee di tensione che attraversano il corpo.", "Qui stanno i collegamenti: si libera quello che tira da lontano.", "Le tensioni non si spostano più da un punto all'altro."],
      ["3 · Muscoli\nmesi 5 e 6", "I muscoli troppo tesi si rilasciano, quelli che lavorano poco si risvegliano.", "Con la fascia libera il muscolo risponde, e il risultato dura.", "I muscoli lavorano in modo più simile tra destra e sinistra."],
      ["4 · Articolazioni\nmesi 7 e 8", "Si ridà movimento alle articolazioni che ne hanno perso.", "È lo strato più profondo: si muove bene solo se quello che ha attorno è libero.", "I movimenti sono più ampi e non danno fastidio."],
      ["5 · Mantenimento\nmesi 9 e 10", "Controllo di tutti gli strati. Si tratta solo quello che si è richiuso.", "Il corpo tende a tornare al vecchio schema: qui gli si dà il tempo di fare suo quello nuovo.", "Due sedute di fila non trovano più nulla da sbloccare."],
      ["6 · Miglioramento\nmesi 11 e 12", "Si lavora su quello che vuoi fare meglio: un movimento, un'attività, più energia nelle giornate.", "Da un corpo che sta bene si può chiedere di più.", "Facciamo il bilancio dell'anno e decidiamo insieme come proseguire."]
    ],
    nota: "Con una seduta al mese ogni tappa ha due sedute: una per lavorare e una per consolidare. Con due sedute al mese ne ha quattro: più tempo su ogni strato e un controllo più ravvicinato."
  },

  mantenimento: {
    etichetta: "Le due formule",
    titolo: "Lo stesso percorso, con due ritmi diversi",
    colonne: [
      { titolo: "Abbonamento", sottotitolo: "Una seduta al mese", punti: [
        "12 sedute in un anno",
        "60 € al mese, invece di 90 € a seduta",
        "L'impegno è uno solo: venire una volta al mese",
        "Dura 12 mesi e si rinnova di anno in anno"
      ]},
      { titolo: "Ambassador", sottotitolo: "Due sedute al mese", punti: [
        "24 sedute in un anno",
        "50 € a seduta, invece di 90: 100 € al mese",
        "L'impegno è venire due volte al mese e aiutarci a far conoscere Che Postura!",
        "Dura 12 mesi e si rinnova di anno in anno"
      ]},
      { titolo: "Cosa ti chiediamo da Ambassador", punti: [
        "Ricondividere le storie e i post che pubblichiamo io e Morena",
        "Essere presente agli eventi di Che Postura!",
        "Fare qualche video insieme a noi",
        "Raccontare la tua esperienza con una testimonianza"
      ], accento: "Il prezzo più basso è il nostro grazie per l'aiuto: lo diciamo in modo chiaro anche quando racconti di noi." }
    ],
    nota: "Che Postura! è il progetto che porto avanti con Morena: valutazione, trattamento e movimento in un solo percorso. Quello che racconti resta sempre la tua esperienza, con parole tue."
  },

  casa: {
    etichetta: "Da fare a casa",
    titolo: "Poche cose, legate alla tappa in cui sei",
    colonne: [
      { titolo: "Tra una seduta e l'altra", punti: [
        "A ogni tappa ti lascio una sola attenzione da tenere a casa, breve, legata allo strato su cui stiamo lavorando.",
        "Te la mostro in seduta e la proviamo insieme prima che tu esca."
      ]},
      { titolo: "Cosa osservare", punti: [
        "Come stai nei due o tre giorni dopo la seduta: più sciolta, più stanca, indolenzita.",
        "Se c'è un movimento o un momento della giornata in cui ti accorgi di una differenza.",
        "Me lo racconti la volta dopo: mi serve per decidere se si passa oltre."
      ]},
      { titolo: "Se dopo la seduta ti senti indolenzita", punti: [
        "Per un giorno o due può succedere, soprattutto quando si scende di uno strato.",
        "Se dura di più o se il fastidio è forte, scrivimi senza aspettare la seduta successiva."
      ]}
    ],
    avviso: "**Dalle prossime sedute**, in base a quello che emerge e a come rispondi, aggiungeremo insieme esercizi muscolari mirati per rinforzare quello che non sta lavorando bene."
  },

  attenzioni: {
    etichetta: "Le attenzioni che teniamo sempre",
    titolo: "Regole che valgono in ogni seduta",
    colonne: [
      { titolo: "Cosa non si fa", punti: [
        "Nessuna manovra brusca, in nessuna tappa.",
        "Nessun lavoro dentro il dolore: si resta sempre sotto la soglia.",
        "Nessun cambiamento alle terapie che segui: quelle sono del tuo medico, e ogni modifica la decide lui."
      ]},
      { titolo: "Cosa si fa sempre", punti: [
        "Controllo a inizio e fine seduta, sulle stesse cose.",
        "Si scende di uno strato solo quando quello sopra tiene.",
        "Se qualcosa torna, si risale di uno strato per una seduta, senza ricominciare da capo.",
        "L'appuntamento successivo si fissa prima di uscire."
      ]}
    ],
    avviso: "**Ci fermiamo e ti mandiamo dal medico se compaiono:** formicolii o perdita di forza a un braccio o a una gamba, un dolore forte e nuovo, un dolore che non cambia con la posizione o che ti sveglia di notte, vertigini, oppure un fastidio che peggiora da una seduta all'altra invece di migliorare.",
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico."
  },

  costo: {
    etichetta: "Il costo",
    titolo: "Due abbonamenti, e la seduta singola come confronto",
    riquadri: [
      { etichetta: "Seduta singola", valore: "90 €", testo: "Il prezzo di una seduta fuori abbonamento. Dodici sedute così sarebbero 1.080 €." },
      { etichetta: "Abbonamento · 1 seduta al mese", valore: "60 €", sotto: "al mese · 720 € in un anno", testo: "12 sedute a 60 € invece di 90. In un anno risparmi 360 €.", evidenza: true },
      { etichetta: "Ambassador · 2 sedute al mese", valore: "100 €", sotto: "al mese · 50 € a seduta · 1.200 € in un anno", testo: "24 sedute a 50 € invece di 90. In un anno risparmi 960 € rispetto a 2.160 €.", evidenza: true }
    ],
    nota: "Tutti e due gli abbonamenti durano 12 mesi, si pagano mese per mese e si rinnovano di anno in anno."
  },

  contatti: {
    etichetta: "Come si prosegue",
    titolo: "Scegli la formula e fissiamo la prima seduta del percorso",
    punti: [
      "Leggi con calma e scrivimi quale formula senti più tua",
      "Se hai dubbi sul ritmo o sull'impegno da Ambassador, ne parliamo prima di decidere",
      "Scrivimi i giorni e gli orari in cui sei libera: il primo mese parte dalla prima seduta"
    ],
    persone: [
      { ruolo: "Valutazione e trattamento", nome: "Dott. Davide Scuderi", riga: "348 151 4382 · Via Capilupi 21, Modena" }
    ],
    qr: { img: "../chepostura/qr-che-postura.png", link: "https://davidemcb.github.io/che-postura", testo: "La tua scheda Che Postura", etichetta: "davidemcb.github.io/che-postura" },
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico."
  }
};
