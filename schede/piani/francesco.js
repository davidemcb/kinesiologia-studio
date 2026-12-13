// Scheda di Francesco · 13 dicembre 2026 · preparata da Morena
// Si apre con: schede/?p=francesco
// Le tabelle hanno tre colonne: la scheda di Morena non ha serie e ripetizioni, ma posizione di partenza, esecuzione e respiro.
window.SCHEDA = {
  nome: 'Francesco',
  data: '13 dicembre 2026',
  etichetta: 'Che Postura! · Percorso con Dott.ssa Morena Anastasi',
  titolo: 'La scheda\ndi Francesco',
  sottotitolo: 'Routine a casa: scaricare e mobilitare',
  intro: 'Tre parti da fare una dopo l\'altra, a terra e su una sedia: lo scarico con il respiro, la mobilità dolce di bacino, colonna e anche, poi il ponte e l\'attivazione. Per ogni esercizio trovi la posizione di partenza, l\'esecuzione e come abbinare il respiro. Alla fine, i promemoria per la giornata.',
  bollino: 'Routine\na casa',
  firma: 'Dott.ssa Morena Anastasi · Chinesiologa · Che Postura! · Modena',
  pie: 'Che Postura! · La scheda di Francesco',
  righePerSlideVerticale: 3,   // in verticale (?f=v) ogni parte sta in una pagina: al massimo tre esercizi

  regoleEtichetta: 'Le regole che valgono sempre',
  regoleTitolo: 'Come si lavora, in ogni esercizio',
  regole: [
    { t: 'Regola d\'oro per iniziare:', testo: 'muoviti sempre entro una soglia senza dolore. Se compare fastidio all\'inguine, al gluteo o nella zona lombare, riduci l\'ampiezza del movimento oppure fermati.' },
    { t: 'Come gestire il respiro:', testo: 'inspira (prendi aria) con calma ed espira (butta fuori aria) in modo lento e naturale, senza trattenere il fiato e senza irrigidire collo o spalle.' }
  ],

  sezioni: [
    {
      etichetta: 'Parte 1 · A terra',
      titolo: 'Scarico e mobilità dolce a terra (supino)',
      blocchi: [
        {
          colonne: ['Esercizio', 'Posizione di partenza ed esecuzione', 'Abbinamento al respiro'],
          righe: [
            { nome: '1.1 Respiro e scarico a terra con i piedi appoggiati',
              esecuzione: '**Posizione di partenza:** sdraiati a pancia in su sul tappetino con le ginocchia piegate e i piedi appoggiati a terra circa alla larghezza delle anche. Braccia lungo i fianchi, spalle rilassate lontane dalle orecchie e testa comodamente appoggiata.\n**Esecuzione:** non schiacciare con forza la schiena contro il pavimento. Lascia semplicemente che il bacino e la zona lombare si appoggino e si rilassino sul tappetino.',
              respiro: '**Inspira** dolcemente dal naso lasciando espandere un po\' le costole e i fianchi, senza gonfiare a forza la pancia né inarcare la schiena; **espira** lentamente dalla bocca o dal naso lasciando che il peso del corpo scenda verso il tappetino e le tensioni calino. Ripeti per alcuni respiri tranquilli.' },
            { nome: '1.2 Tavolino dolce (punta giù e piccoli cerchi)',
              esecuzione: '**Posizione di partenza:** sdraiato a pancia in su, solleva una gamba alla volta con anca e ginocchio piegati a circa 90° («a tavolino»), solo se questa posizione resta completamente priva di fastidio all\'inguine o alla schiena.\n**Esecuzione:** nella variante punta giù, accompagna la punta del piede verso il basso per un piccolo tratto mantenendo stabile l\'angolo del ginocchio, poi torna su. Nella variante piccoli cerchi, disegna cerchi piccoli e lenti nell\'aria senza far tirare l\'inguine né muovere a scatti il bacino.',
              respiro: '**Inspira** mentre prepari il movimento o riporti la gamba alla posizione iniziale; **espira** lentamente mentre abbassi la punta del piede oppure mentre compi il piccolo cerchio, mantenendo l\'addome presente ma mai rigido.' }
          ]
        }
      ]
    },
    {
      etichetta: 'Parte 2 · Bacino, colonna e anche',
      titolo: 'Mobilità dolce di bacino, colonna e anche',
      blocchi: [
        {
          colonne: ['Esercizio', 'Posizione di partenza ed esecuzione', 'Abbinamento al respiro'],
          righe: [
            { nome: '2.1 Gatto-mucca «libero» (senza forzare la retroversione)',
              esecuzione: '**Posizione di partenza:** mettiti in quadrupedia con le mani sotto le spalle e le ginocchia sotto le anche, sguardo rivolto al tappetino per mantenere il collo allineato.\n**Esecuzione:** muovi la colonna vertebrale in modo morbido e continuo tra un leggero inarcamento e un leggero arrotondamento della schiena. **Non forzare** la retroversione lombare se senti che il bacino si blocca o non scorre: fermati dove il movimento resta fluido e comodo.',
              respiro: '**Inspira** accompagnando con dolcezza l\'apertura/estensione della colonna senza schiacciare la zona lombare; **espira** arrotondando con calma la schiena verso l\'alto e fermandoti prima di avvertire resistenza o fastidio.' },
            { nome: '2.2 Allungamento del flessore dell\'anca da seduto',
              esecuzione: '**Posizione di partenza:** siediti sul bordo di una sedia stabile con la schiena comoda ma non crollata. Fai scivolare leggermente indietro una gamba fino a percepire una tensione leggera nella parte anteriore dell\'anca e dell\'inguine, senza inarcare bruscamente la zona lombare.\n**Esecuzione:** mantieni la posizione ferma e tranquilla, senza molleggi né spinte brusche con il bacino. L\'allungamento deve rimanere dolce e ben tollerabile.',
              respiro: '**Inspira** con calma mantenendo le spalle basse; **espira** lentamente e in modo continuo lasciando ammorbidire la tensione davanti all\'anca a ogni espirazione.' },
            { nome: '2.3 Allungamento del piriforme da seduto',
              esecuzione: '**Posizione di partenza:** siediti su una sedia con un piede ben appoggiato a terra e porta la caviglia dell\'altra gamba sopra il ginocchio opposto (oppure mantieni un appoggio più basso se l\'anca tira troppo), con il busto in assetto neutro.\n**Esecuzione:** resta fermo nella posizione se senti già lavorare il gluteo; se serve un leggero allungamento in più, inclina appena il busto in avanti mantenendo la schiena neutra e senza arrotondare la zona lombare né forzare l\'anca.',
              respiro: '**Inspira** normalmente senza irrigidirti; **espira** con calma mentre mantieni la postura o inclini leggermente il busto, lasciando sciogliere la tensione sul gluteo.' }
          ]
        }
      ]
    },
    {
      etichetta: 'Parte 3 · Ponte e attivazione',
      titolo: 'Attivazione controllata e lavoro sul ponte',
      blocchi: [
        {
          colonne: ['Esercizio', 'Posizione di partenza ed esecuzione', 'Abbinamento al respiro'],
          righe: [
            { nome: '3.1 Ponte glutei (due modalità di respiro)',
              esecuzione: '**Posizione di partenza:** sdraiati a pancia in su con le ginocchia piegate, i piedi appoggiati a terra alla larghezza delle anche e le braccia distese lungo i fianchi.\n**1ª serie — Espiro quando salgo:** inspira da fermo in basso per prepararti; espira mentre spingi sui piedi e sollevi il bacino fino a formare una linea comoda tra spalle, anche e ginocchia, attivando i glutei senza inarcare la zona lombare. Poi torna giù con controllo.\n**2ª serie — Espiro quando scendo (allungamento della colonna):** inspira per salire nel ponte con controllo attivando bene i glutei; espira lentamente per tutta la discesa mentre accompagni la colonna vertebra dopo vertebra verso il tappetino, cercando una discesa lunga e distesa che allunga la colonna, riduce il fastidio e mantiene una buona attivazione dei glutei.',
              respiro: '**1ª serie:** espiro quando salgo.\n**2ª serie:** espiro quando scendo (allungamento della colonna).\nIl dettaglio del respiro di ogni serie è nella colonna accanto.' },
            { nome: '3.2 Attivazione dolce pavimento pelvico e glutei',
              esecuzione: '**Posizione di partenza:** sdraiato a pancia in su con ginocchia piegate e piedi appoggiati a terra, in una posizione rilassata e stabile.\n**Esecuzione:** attiva in modo leggero e consapevole il pavimento pelvico e i glutei, come un richiamo dolce verso l\'interno e verso l\'alto, senza stringere i denti, senza spingere in fuori l\'addome e senza irrigidire la schiena. Poi rilascia completamente.',
              respiro: '**Inspira** dolcemente lasciando il corpo rilassato; **espira** con calma mentre attivi con delicatezza pavimento pelvico e glutei, poi lascia andare del tutto all\'inspirazione successiva.' }
          ]
        }
      ]
    }
  ],

  chiusura: {
    etichetta: 'Parte 4 · Promemoria',
    titolo: 'Promemoria pratici per la giornata e cose da evitare ora',
    punti: [
      '**Alla scrivania:** alzati spesso per fare qualche passo o cambiare postura: restare seduto a lungo aumenta il fastidio, mentre alzarti lo alleggerisce.',
      '**In piedi e su una gamba:** tieni sempre il ginocchio leggermente piegato («sbloccato»), evitando di bloccare le gambe in estensione completa, con particolare attenzione al ginocchio destro.',
      '**Piegamento in avanti:** non cercare di toccare il pavimento (la soglia di fastidio rilevata oggi è intorno a 62 cm da terra): lavora solo entro un\'ampiezza comoda.',
      '**Movimenti da evitare per ora:** evita di tirare le ginocchia al petto a fine corsa, di forzare la retroversione lombare quando blocca e di restare in posizioni di scarico che evocano fastidio a gluteo, inguine o parte posteriore della coscia.',
      'Se un esercizio dà fastidio che non passa riducendo l\'ampiezza, fermati e scrivi a Morena.'
    ],
    persone: [
      { ruolo: 'Movimento', nome: 'Dott.ssa Morena Anastasi', riga: '371 368 2776 · WhatsApp' }
    ],
    riquadro: { etichetta: 'Scheda personale', titolo: 'Francesco', testo: 'Routine a casa · scaricare e mobilitare · 13 dicembre 2026' },
    nota: 'Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico.'
  }
};
