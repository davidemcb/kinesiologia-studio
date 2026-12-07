// Scheda di Gianna · 7 dicembre 2026 · preparata da Morena
// Si apre con: schede/?p=gianna
// Le tabelle hanno tre colonne come nella scheda di Morena: la terza (campo "respiro") porta serie e recupero.
window.SCHEDA = {
  nome: 'Gianna',
  data: '7 dicembre 2026',
  etichetta: 'Che Postura! · Programma Intensivo Multifunzione',
  titolo: 'La scheda\ndi Gianna',
  sottotitolo: 'Allenamento completo con stazione multifunzione, elastici e corpo libero in sicurezza',
  intro: 'La scheda ha tre parti, da fare una dopo l\'altra: l\'attivazione, la parte alta alla stazione multifunzione, la parte bassa con il core. Alla fine trovi il defaticamento.',
  firma: 'Dott.ssa Morena Anastasi · Chinesiologa · Che Postura! · Modena',
  pie: 'Che Postura! · La scheda di Gianna',
  righePerSlideVerticale: 8,   // in verticale (?f=v) i sei esercizi della parte alta stanno in una pagina
  righePerSlide: 3,   // la parte alta (6 esercizi) non sta in una slide sola: va su due, tre esercizi per slide

  regoleEtichetta: 'Le regole che valgono sempre',
  regoleTitolo: 'Come si lavora, in ogni esercizio',
  regole: [
    { t: 'Indicazioni tecniche per i carichi e il polso:', testo: 'usa carichi leggeri-moderati che ti permettano di controllare la discesa in 3 secondi senza irrigidire il collo. Mantieni sempre il **polso dritto e allineato all\'avambraccio** (evita che si pieghi all\'indietro durante le spinte o verso l\'interno nelle tirate); preferisci prese neutre (palmi che si guardano) o con la corda quando disponibili.' },
    { t: 'Frequenza consigliata:', testo: 'esegui questa scheda **2 volte a settimana** nei giorni in cui hai più energia, alternandola alla scheda posturale dolce e alla routine quotidiana da 5 minuti.' }
  ],

  sezioni: [
    {
      etichetta: 'Parte 1 · Attivazione',
      titolo: 'Attivazione: piedi, core profondo e mobilità (8 minuti)',
      intro: ['Prepara le articolazioni, risveglia l\'appoggio del piede e attiva trasverso e pavimento pelvico prima di usare i pesi.'],
      blocchi: [
        {
          colonne: ['Esercizio', 'Esecuzione e focus', 'Serie / Recupero'],
          righe: [
            { nome: 'Attivazione piedi + Rullata', esecuzione: 'A piedi nudi: 1 min di pallina sotto ciascun piede, poi 10 sollevamenti lenti sui talloni spingendo bene sull\'alluce senza perdere l\'allineamento della caviglia.', respiro: '**2 min + 1 × 10**' },
            { nome: 'Respiro 90/90 + Dead Bug', esecuzione: '6 respiri profondi attivando pavimento pelvico e trasverso in espirazione, seguiti da Dead Bug alternato mantenendo la schiena neutra e stabile a terra.', respiro: '**2 × 8 alternati**\nRec. 30 sec' },
            { nome: 'Mobilità scapole e polsi', esecuzione: 'Libro aperto (6 per lato), scivolamenti a parete (8) e circonduzioni attive lente dei polsi (10 per verso) per lubrificare le articolazioni prima dei carichi.', respiro: '**1 giro fluido**' }
          ]
        }
      ]
    },
    {
      etichetta: 'Parte 2 · Parte alta',
      titolo: 'Parte alta: stazione multifunzione (20–25 minuti)',
      intro: ['Alterna movimenti di tirata (prioritari per aprire le spalle) e spinta controllata, mantenendo sempre le scapole basse e lontane dalle orecchie.'],
      blocchi: [
        {
          colonne: ['Esercizio', 'Esecuzione e focus', 'Serie / Recupero'],
          righe: [
            { nome: 'Lat Machine presa neutra o larga', esecuzione: 'Seduta con petto aperto e sguardo avanti. Prima abbassa le scapole, poi tira la barra o la triangolare verso la parte alta dello sterno senza dondolare con la schiena. Polsi dritti, risalita lenta in 3 secondi.', respiro: '**3 × 10–12**\nRec. 60 sec' },
            { nome: 'Pulley basso (Rematore seduta)', esecuzione: 'Schiena lunga, ginocchia morbide. Tira la maniglia verso l\'ombelico chiudendo bene le scapole indietro e tenendo i gomiti vicini ai fianchi; evita di alzare le spalle.', respiro: '**3 × 12**\nRec. 60 sec' },
            { nome: 'Chest Press (Spinte petto seduta)', esecuzione: 'Regola il sedile in modo che le impugnature siano all\'altezza del centro del petto. Scapole appoggiate allo schienale, spingi in avanti espirando e attivando il trasverso; **polso rigorosamente dritto** in linea con l\'avambraccio.', respiro: '**3 × 10**\nRec. 60 sec' },
            { nome: 'Pec Deck (Aperture petto)', esecuzione: 'Gomiti leggermente flessi e appoggiati ai cuscinetti (o impugnature con polsi neutri). Chiudi le braccia davanti al petto senza incurvare le spalle in avanti; torna aprendo solo fino a sentire un allungamento dolce, mai doloroso.', respiro: '**2 × 12**\nRec. 45–60 sec' },
            { nome: 'Curl Bicipiti al cavo basso', esecuzione: 'In piedi, gomiti fermi ai fianchi, usa la corda (presa a martello, molto delicata sul polso) o la barra dritta con carico leggero. Fletti i gomiti espirando, scendi in 3 secondi.', respiro: '**2 × 12**\nRec. 45 sec' },
            { nome: 'Pushdown Tricipiti al cavo alto', esecuzione: 'In piedi con schiena lunga e core attivo, impugna la corda con polsi neutri. Distendi completamente le braccia verso il basso aprendo leggermente le estremità della corda alla fine, tenendo i gomiti fermi ai fianchi.', respiro: '**2 × 12**\nRec. 45 sec' }
          ]
        }
      ]
    },
    {
      etichetta: 'Parte 3 · Parte bassa e core',
      titolo: 'Parte bassa e core anti-rotazione (12–15 minuti)',
      intro: ['Completa il lavoro tonificando glutei, gambe e stabilità profonda del tronco senza sovraccaricare le mani.'],
      blocchi: [
        {
          colonne: ['Esercizio', 'Esecuzione e focus', 'Serie / Recupero'],
          righe: [
            { nome: 'Squat con elastico alle ginocchia', esecuzione: 'Elastico sopra le ginocchia che spinge verso l\'esterno. Inspira scendendo verso una sedia con schiena lunga; espira, attiva pavimento pelvico e trasverso e risali spingendo dai talloni e dall\'alluce.', respiro: '**3 × 12**\nRec. 60 sec' },
            { nome: 'Stacco (Hip Hinge) con elastico', esecuzione: 'Piedi sull\'elastico, impugna le estremità con polsi dritti. Porta il bacino indietro mantenendo la schiena piatta e le scapole attive, poi risali contraendo i glutei.', respiro: '**3 × 10–12**\nRec. 60 sec' },
            { nome: 'Pallof Press al cavo o elastico', esecuzione: 'In piedi di fianco alla macchina (cavo ad altezza sterno). Impugna la maniglia con entrambe le mani al centro del petto, espira attivando il trasverso e stendi le braccia in avanti resistendo alla rotazione del busto.', respiro: '**2 × 8 per lato**\nRec. 45 sec' }
          ],
          avviso: '**Defaticamento · Chiusura (3 minuti):** 2 × 30 sec di Child\'s Pose con braccia lunghe (o mani appoggiate sulla seduta della macchina) + 5 respiri profondi in scarico.'
        }
      ]
    }
  ],

  chiusura: {
    etichetta: 'Prima di iniziare',
    titolo: 'Ascolta il corpo, ogni volta',
    punti: [
      'Segui l\'ordine della scheda: attivazione, parte alta, parte bassa, defaticamento.',
      'Se un esercizio ti dà dolore, fermati e scrivi a Morena.',
      'Dopo le prime settimane la scheda si aggiorna insieme, in base a come rispondi.'
    ],
    persone: [
      { ruolo: 'Movimento', nome: 'Dott.ssa Morena Anastasi', riga: '371 368 2776 · WhatsApp' }
    ],
    riquadro: { etichetta: 'Scheda personale', titolo: 'Gianna', testo: 'Stazione multifunzione, elastici e corpo libero · 7 dicembre 2026' },
    nota: 'Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico.'
  }
};
