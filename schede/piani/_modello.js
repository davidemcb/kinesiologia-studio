// Modello di una scheda di allenamento. Copia questo file come piani/<nome>.js (solo minuscole, numeri e trattini)
// e apri schede/?p=<nome>. Solo il nome di battesimo: mai cognome, età, farmaci, diagnosi o referti.
// Nei testi si può usare **grassetto** e l'a capo (\n). Un blocco che non serve si cancella: la slide sparisce.
window.SCHEDA = {
  nome: 'Nome',
  data: 'gg mese aaaa',
  etichetta: 'Che Postura! · Programma di lavoro personalizzato',   // riga piccola sopra il titolo
  titolo: 'La scheda\ndi Nome',                                      // titolo grande della copertina
  sottotitolo: 'Allenamento e riequilibrio posturale, a casa e in palestra',
  intro: 'Due o tre righe su come è fatta la scheda e come usarla.',
  bollino: 'Casa e\npalestra',                                       // pillola arancione in alto a destra, può mancare
  firma: 'Dott.ssa Morena Anastasi · Chinesiologa · Che Postura! · Modena',
  pie: 'Che Postura! · La scheda di Nome',                           // piè di pagina di ogni slide

  // Slide chiara con le regole: ogni voce diventa un riquadro (titolo + testo).
  regoleEtichetta: 'Le regole che valgono sempre',
  regoleTitolo: 'Come si lavora, in ogni esercizio',
  regole: [
    { t: 'Regole guida del percorso:', testo: 'come va eseguito ogni movimento, respiro, attenzioni personali.' },
    { t: 'Piccola accortezza:', testo: 'un avviso utile per questa persona.' }
  ],

  // Sezioni. Con più blocchi, l'introduzione diventa una slide scura di riquadri; con un blocco solo resta sopra la tabella.
  // Ogni blocco è una slide con tabella; oltre 8 righe (righePerSlide) continua nella slide dopo.
  sezioni: [
    {
      etichetta: 'Prima di iniziare',
      titolo: 'Routine di avviamento (5 minuti)',
      intro: [{ t: 'Obiettivo:', testo: 'a cosa serve questa parte.' }],
      blocchi: [
        {
          // Con tre colonne la tabella non ha la colonna delle serie.
          colonne: ['Fase', 'Esecuzione e ascolto corporeo', 'Respiro e accortezze'],
          righe: [
            { nome: 'Nome della fase', esecuzione: 'Cosa fare.', respiro: 'Come respirare.' }
          ]
        }
      ]
    },
    {
      etichetta: 'A casa o in studio',
      titolo: 'Blocchi a corpo libero ed elastici',
      intro: [
        { t: 'Attrezzatura richiesta:', testo: 'tappetino, elastici…' },
        { t: 'Come organizzare i blocchi:', testo: 'un blocco al giorno, oppure due nei giorni con più energia.' }
      ],
      blocchi: [
        {
          titolo: 'Blocco A – Nome del blocco (15–18 min)',
          // colonne: se mancano, valgono 'Esercizio e attrezzo', 'Esecuzione pratica', 'Respirazione', 'Serie / Reps'
          righe: [
            { nome: '1. Nome esercizio', attrezzo: 'Attrezzo', esecuzione: 'Posizione e movimento.', respiro: '**Inspira** …; **espira** … (sforzo).', serie: '3 x 10 dx\n3 x 12 sx' }
          ],
          avviso: ''   // facoltativo: riquadro con bordo arancione sotto la tabella
        }
      ]
    }
  ],

  // Slide scura finale: punti, contatto, riquadro chiaro, frase di tutela.
  chiusura: {
    etichetta: 'Prima di iniziare',
    titolo: 'Ascolta il corpo, ogni volta',
    punti: ['Un solo blocco al giorno va benissimo.', 'Se un esercizio dà dolore, fermati e scrivi a Morena.'],
    persone: [{ ruolo: 'Movimento', nome: 'Dott.ssa Morena Anastasi', riga: '371 368 2776 · WhatsApp' }],
    riquadro: { etichetta: 'Scheda personale', titolo: 'Nome', testo: 'Casa e palestra · data' },
    nota: 'Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico.'
  }
};
