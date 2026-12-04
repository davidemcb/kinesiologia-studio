// Piano di Sara · prima seduta 3 dicembre 2026
// Si apre con: percorso/?p=sara
window.PIANO = {
  etichetta: "Che Postura! · Il tuo percorso",
  titolo: "Il percorso di Sara",
  sottotitolo: "Una catena da sciogliere, non tre dolori da curare",
  intro: "Hai scritto di una schiena che fa male al mattino e di una coscia che tira. Nella prima seduta abbiamo trovato da dove partono. Qui c'è quello che abbiamo visto, quello che ho fatto, e come andiamo avanti insieme.",
  bollino: "5 sedute\n3 mesi",
  firma: "Dott. Davide Scuderi · Kinesiologia Studio · Modena · 3 dicembre 2026",
  pie: "Che Postura! · Il percorso di Sara",

  trovato: {
    etichetta: "Cosa abbiamo trovato",
    titolo: "La schiena fa male, ma il problema non parte da lì.",
    colonne: [
      { titolo: "Cosa hai raccontato", punti: [
        "Dolore lombare al centro da un paio di mesi, 6 su 10 nei momenti peggiori, al risveglio e di notte. Muovendoti passa.",
        "Coscia sinistra che tira senza nessun trauma, come prima succedeva a destra.",
        "Serri i denti e porti il bite. Hai reflusso e un fischio all'orecchio destro.",
        "Neuroma di Morton a sinistra, metatarso destro spesso dolente.",
        "Tante ore seduta, dormi a pancia in giù, Ashtanga tre volte a settimana."
      ]},
      { titolo: "Cosa abbiamo misurato", punti: [
        "L'anca destra ruotava verso l'interno solo 45°. La sinistra 90°.",
        "Con un piccolo spessore tra i denti di destra, l'anca destra è arrivata a 90°.",
        "Piegandoti in avanti a gamba tesa, con lo spessore tra i denti la coscia tirava molto più tardi.",
        "I muscoli masticatori erano più tesi a destra: lo stesso lato del fischio all'orecchio."
      ]},
      { titolo: "Cosa significa", punti: [
        "I recettori della bocca mandano al corpo un'informazione sbagliata, e il corpo si organizza intorno a quella.",
        "L'anca destra \"frena\". La sinistra e la schiena lavorano per due.",
        "Il lombare è l'ultimo anello della catena, non la causa. Per questo l'osteopatia ti ha dato sollievo senza chiudere il problema."
      ], accento: "Finché l'informazione che parte dalla bocca non cambia, il corpo torna sempre allo stesso schema." }
    ],
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica."
  },

  correlazioni: {
    etichetta: "Le correlazioni",
    titolo: "Una catena sola, dalla mandibola al piede",
    intestazione: ["Segnale", "Cosa c'entra con la schiena", "Cosa facciamo"],
    righe: [
      ["Mandibola e denti serrati", "È il punto di partenza: con lo spessore tra i denti l'anca si libera all'istante. Il bite va rivalutato.", "Rilascio dei muscoli masticatori in ogni seduta. Visita dal Dott. Del Grosso per controllare il bite."],
      ["Fischio all'orecchio destro", "Sta dal lato della mandibola più bloccata. Spesso nasce dai muscoli masticatori, non dall'orecchio.", "Lo usiamo come termometro: se cambia quando lavoriamo sulla mandibola, è il nostro. Se non cambia, visita dall'otorino."],
      ["Reflusso e dormire a pancia in giù", "Di notte il reflusso fa deglutire e serrare. A pancia in giù la testa resta ruotata otto ore sulla mandibola e sul collo.", "Diaframma in ogni seduta. Dormire sul fianco sinistro con la testa un po' rialzata."],
      ["Piede sinistro e metatarso destro", "Ogni passo e ogni posizione dello yoga partono da un appoggio che cambia. La catena si altera anche dal basso.", "Piede trattato nella prima seduta e ritestato ogni volta."],
      ["Ore seduta e poca lordosi", "Seduta la colonna perde la curva che ammortizza, e al risveglio è rigida.", "Accosciata profonda a casa, decompressione in seduta."],
      ["Coscia sinistra che tira", "Se l'anca destra non ruota, la sinistra lavora per due. È un sovraccarico, non uno strappo.", "Rotatori d'anca, massaggio sul femorale, rilascio in allungamento."],
      ["Lombare", "Riceve il carico di tutto quello che sta sopra e sotto.", "Decompressione di sacro e L5. Migliora da solo quando la catena si libera."]
    ],
    nota: "Per questo il lavoro non si ferma alla schiena: si parte da dove nasce il segnale."
  },

  seduta1: {
    etichetta: "La prima seduta · 3 dicembre",
    titolo: "Ho aperto la catena dall'alto in basso",
    colonne: [
      { titolo: "Dalla testa al bacino", punti: [
        "Rilascio di tutta la muscolatura masticatoria",
        "Decompressione del collo",
        "Rilascio del diaframma",
        "Rilascio della muscolatura del dorso",
        "Decompressione del sacro e di L5"
      ]},
      { titolo: "Dal bacino ai piedi", punti: [
        "Rotatori dell'anca, verso l'interno e verso l'esterno",
        "Massaggio sul femorale sinistro",
        "Massaggio in allungamento",
        "Trattamento del piede"
      ]},
      { titolo: "Il ritest a fine seduta", punti: [
        "L'anca destra torna vicina ai 90°",
        "La coscia sinistra tira più tardi",
        "Accosciata profonda provata in studio: colonna lunga, peso dietro, nessun dolore"
      ], accento: "Il trattamento libera. Quello che resta libero lo decidono le prossime settimane: per questo serve un percorso." }
    ]
  },

  percorso: {
    etichetta: "Il percorso",
    titolo: "Cinque sedute in tre mesi, poi il mantenimento",
    intestazione: ["Seduta", "Quando", "Cosa si fa", "Perché"],
    righe: [
      ["1 · Sblocco\n3 dicembre, fatta", "Fatta", "Valutazione, test con lo spessore tra i denti, trattamento di tutta la catena, accosciata provata in studio.", "Prima si libera lo spazio e si capisce da dove parte il problema."],
      ["2 · Sblocco\nentro 10 giorni", "Venerdì 12 o lunedì 15 dicembre", "Ritest di anca, mandibola e piede. Trattamento di quello che è tornato. Fischio all'orecchio da 0 a 10.", "Due sedute vicine fissano il risultato prima che il corpo torni al vecchio schema."],
      ["3 · Dopo il dentista\n3-4 settimane dopo", "Metà gennaio, dopo la visita dal Dott. Del Grosso", "Ritest con il bite controllato. Trattamento.", "Se cambia il bite, cambia l'informazione che arriva al corpo: vale la pena misurare da capo."],
      ["4 · Ripristino\n15 giorni dopo", "Fine gennaio", "Trattamento su quello che frena ancora. Prima verifica sotto carico con lo yoga. Esercizi mirati, se servono.", "Il risultato deve reggere le tue tre lezioni a settimana, non solo il lettino."],
      ["5 · Verifica\n15 giorni dopo", "Metà febbraio", "Ritest completo, confronto con le misure dell'inizio, decisione sul mantenimento.", "Il percorso si chiude quando due sedute di fila non trovano più nulla da sbloccare."]
    ],
    nota: "Il passaggio da una seduta all'altra lo decidono i test e il dolore, non il calendario. Se qualcosa torna si accorcia, se tutto tiene si allunga."
  },

  mantenimento: {
    etichetta: "Dopo il percorso",
    titolo: "Un tagliando ogni tre mesi, perché il tuo corpo lo chiede",
    colonne: [
      { titolo: "Ogni quanto", punti: [
        "Una seduta ogni 3 mesi",
        "Ogni 2 mesi finché il bite non è sistemato",
        "Prima, se l'accosciata \"non viene\" o se torna il dolore di notte"
      ]},
      { titolo: "Perché per te", punti: [
        "Scoliosi e una spalla più alta: una struttura che tende a tornare al suo schema",
        "Denti e mandibola che lavorano ogni notte",
        "Yoga tre volte a settimana: sollecitazioni continue",
        "Nessun programma di esercizi quotidiano: il risultato lo tiene il trattamento"
      ]},
      { titolo: "Cosa si fa", punti: [
        "Ritest delle stesse misure dell'inizio",
        "Si tratta solo quello che si è ribloccato",
        "Si aggiorna la tua scheda Che Postura"
      ], accento: "Il tagliando si fissa prima di chiudere il percorso, non si lascia al caso." }
    ],
    nota: "Il mantenimento non è un extra: con la tua struttura è la parte del percorso che fa durare il risultato."
  },

  casa: {
    etichetta: "Da fare a casa · tre attenzioni, nessun esercizio",
    titolo: "Piccole cose che lavorano al posto mio tra una seduta e l'altra",
    colonne: [
      { titolo: "La mandibola", punti: [
        "Denti staccati, lingua appoggiata sul palato, respiro dal naso.",
        "Controllalo ogni volta che ti accorgi di serrare: al computer, in auto, nello yoga.",
        "Di notte sul fianco sinistro, con la testa un po' rialzata: fa bene alla mandibola e al reflusso."
      ]},
      { titolo: "L'accosciata profonda", punti: [
        "Dopo ogni blocco lungo seduta, due o tre minuti.",
        "Talloni a terra, peso dietro, colonna che si allunga. Respira lento, denti staccati.",
        "Risali piano, in due tempi, mani sulle cosce.",
        "Non subito dopo i pasti."
      ]},
      { titolo: "Il trasverso da seduta", punti: [
        "Seduta, piedi a terra. Espira lentamente dal naso e senti l'ombelico che si avvicina alla colonna.",
        "Spalle morbide, senza trattenere il fiato. Cinque respiri, tre o quattro volte in un'ora di lavoro.",
        "È il muscolo che sostiene la schiena da dentro mentre stai seduta."
      ]}
    ],
    avviso: "**Dalle prossime sedute**, in base a quello che emerge e a come rispondi, aggiungeremo insieme esercizi muscolari mirati per rinforzare quello che non sta lavorando bene."
  },

  attenzioni: {
    etichetta: "Le attenzioni che teniamo sempre",
    titolo: "Regole che valgono in ogni seduta",
    colonne: [
      { titolo: "Cosa non si fa", punti: [
        "Nello yoga, niente flessioni profonde forzate finché la schiena è dolente al mattino: si resta sotto la soglia del dolore.",
        "Niente allungamenti a strappo sulla coscia sinistra.",
        "Non rimandare la visita dal dentista: è il pezzo del percorso che non posso fare io."
      ]},
      { titolo: "Cosa si fa sempre", punti: [
        "Ritest a inizio e fine seduta, sulle stesse misure.",
        "Fischio all'orecchio e dolore da 0 a 10, per vedere se si muovono insieme.",
        "Aggiornamento della scheda Che Postura."
      ]}
    ],
    avviso: "**Ci fermiamo e ti mandiamo dal medico se compaiono:** formicolio o debolezza che aumentano, perdita di sensibilità, cambiamenti nel controllo di urina o intestino, oppure un dolore notturno che non cambia dopo la terza seduta.",
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. I trattamenti non sostituiscono le terapie del medico."
  },

  costo: {
    etichetta: "Il costo",
    titolo: "Un prezzo per seduta, uno per il percorso",
    riquadri: [
      { etichetta: "A seduta", valore: "90 €", testo: "Una seduta alla volta, si paga quando vieni." },
      { etichetta: "Il percorso", valore: "280 €", sotto: "70 € a seduta invece di 90", testo: "Le 4 sedute che restano, pagate in anticipo prima della seconda. Risparmi 80 €.", evidenza: true },
      { etichetta: "Mantenimento", valore: "90 €", testo: "Il tagliando ogni 3 mesi, come una seduta singola. Si fissa prima di chiudere il percorso." }
    ],
    nota: "Se il percorso si chiude prima del previsto, le sedute pagate e non fatte restano come tagliandi."
  },

  contatti: {
    etichetta: "Come si prosegue",
    titolo: "Fissiamo la seconda seduta prima di Natale",
    punti: [
      "Lunedì o venerdì mattina presto, come preferisci",
      "Porta il bite",
      "Prenota la visita dal Dott. Del Grosso e dimmi la data: la terza seduta la mettiamo dopo"
    ],
    persone: [
      { ruolo: "Valutazione e trattamento", nome: "Dott. Davide Scuderi", riga: "348 151 4382 · Via Capilupi 21, Modena" }
    ],
    qr: { img: "../chepostura/qr-che-postura.png", link: "https://davidemcb.github.io/che-postura", testo: "La tua scheda Che Postura", etichetta: "davidemcb.github.io/che-postura" },
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico."
  }
};
