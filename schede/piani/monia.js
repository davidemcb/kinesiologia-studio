// Scheda di Monia – esempio compilato (dal piano del 27/11/2026).
window.SCHEDA = {
  nome: 'Monia',
  ruolo: 'Allieva',
  data: '27/11/2026',
  durata: '15–30 minuti',
  sottotitolo: 'Programma di lavoro personalizzato',
  titolo: 'Scheda di Allenamento e Riequilibrio Posturale',

  regole: [
    { t: 'Regole guida del percorso:', testo: 'ogni movimento va eseguito con colonna neutra e compatta (tutela osteoporosi), senza strappi, senza apnee e ascoltando il corpo con serenità. **L\'espirazione coincide sempre con la fase di sforzo**, lasciando uscire l\'aria a labbra socchiuse con mandibola morbida e denti staccati. Attenzione costante alla centratura del peso (evitando di spostarsi verso sinistra) e al lavoro mirato sul lato sinistro.' },
    { t: 'Piccola accortezza sui formicolii:', testo: 'quando il sistema nervoso è molto carico o i muscoli sono stanchi, è del tutto normale percepire talvolta un leggero pizzicore o formicolio a mani, braccia o piedi. Non è nulla di grave né un segnale d\'allarme: significa solo che quella posizione o pressione in quel momento è un po\' intensa per te. Ti basta cambiare posizione, alleggerire la presa o ridurre l\'ampiezza del movimento per ritrovare subito comodità e leggerezza.' }
  ],

  sezioni: [
    {
      titolo: 'Routine di Radicamento Propriocettiva (5 Minuti)',
      intro: [{ t: 'Obiettivo:', testo: 'affinare la percezione della pianta del piede, ascoltare le oscillazioni del baricentro e sciogliere le tensioni superflue prima dell\'allenamento.' }],
      blocchi: [
        {
          colonne: ['Tempo e Fase', 'Esecuzione e Ascolto Corporeo', 'Respiro e Accortezze', 'Durata'],
          righe: [
            { nome: 'Min 0:00 – 1:00', attrezzo: 'Presa d\'appoggio', esecuzione: 'In piedi a piedi scalzi (o calze antiscivolo), piedi paralleli larghezza bacino, ginocchia morbide, spalle basse. Se ti senti sicura, chiudi gli occhi e porta l\'attenzione alle piante dei piedi.', respiro: '**Inspira** dal naso; **espira** a labbra socchiuse appoggiando il peso su alluce, mignolo e tallone. Se compaiono vertigini, tieni gli occhi aperti.', serie: '1 minuto' },
            { nome: 'Min 1:00 – 2:30', attrezzo: 'Oscillazioni dolci', esecuzione: 'Senza staccare i piedi, esegui micro-oscillazioni avanti-indietro e destra-sinistra. Osserva come cambia la pressione plantare e nota la tendenza a spostarti a sinistra, fermandoti al centro.', respiro: '**Inspira** esplorando lo spostamento; **espira** tornando al centro con controllo ed equilibrio tra i due piedi.', serie: '1,5 minuti' },
            { nome: 'Min 2:30 – 4:00', attrezzo: 'Mappa muscolare', esecuzione: 'Da ferma al centro, fai una scansione dal basso verso l\'alto: senti se lavorano polpacci o cosce, se il gluteo sinistro è poco attivo o se tira l\'anca anteriore; poi controlla costole, spalle e mandibola.', respiro: '**Inspira** portando attenzione alla zona più tesa; **espira** lasciando cedere la tensione superflua senza trattenere il fiato.', serie: '1,5 minuti' },
            { nome: 'Min 4:00 – 5:00', attrezzo: 'Radicamento finale', esecuzione: 'Percepisci entrambi i piedi ben aderenti al suolo, come due appoggi stabili che sostengono il corpo con il minimo sforzo. Riapri gli occhi con calma senza irrigidire collo o sguardo.', respiro: 'Esegui 3 respiri calmi con **espirazione lunga**, poi fai un piccolo passo per sciogliere la postura prima di iniziare.', serie: '1 minuto' }
          ]
        }
      ]
    },
    {
      titolo: 'Blocchi a Corpo Libero ed Elastici (Casa / Studio)',
      intro: [
        { t: 'Attrezzatura richiesta:', testo: 'tappetino, cuscino, elastico lungo aperto ed elastico piccolo chiuso (miniband).' },
        { t: 'Come organizzare i blocchi:', testo: 'puoi scegliere **un solo blocco al giorno** alternandoli tra loro (ad esempio un giorno Parte Alta, un giorno Parte Bassa, un giorno Mix), oppure **abbinare due blocchi insieme** nelle giornate in cui ti senti più energica, riducendo eventualmente a **una sola serie per esercizio** eseguita con calma, presenza e con le giuste attivazioni muscolari.' }
      ],
      blocchi: [
        {
          titolo: 'Blocco A – Parte Alta, Postura e Respiro (15–18 min)',
          righe: [
            { nome: '1. Respiro intercostale', attrezzo: 'Nessuno (o cuscino)', esecuzione: 'In piedi o seduta con piedi ben appoggiati, peso centrato, mani sulle costole basse ai lati. Lingua morbida al palato e denti staccati.', respiro: '**Inspira** allargando le costole lateralmente; **espira** lento abbassando le spalle.', serie: '6 respiri lenti' },
            { nome: '2. Gatto-Mucca controllato', attrezzo: 'Tappetino (+ cuscino ginocchia)', esecuzione: 'In quadrupedia, mani sotto le spalle, ginocchia sotto le anche. Mobilizza in modo fluido il dorso senza forzare collo o curva lombare.', respiro: '**Inspira** aprendo dolcemente il petto; **espira** spingendo a terra e allungando il dorso fino al neutro.', serie: '2 x 6 reps lente' },
            { nome: '3. Rematore seduto a terra', attrezzo: 'Cuscino + elastico aperto', esecuzione: 'Seduta sul cuscino con schiena dritta e gambe piegate, elastico sotto i piedi. Tira i gomiti indietro sfiorando i fianchi e avvicinando le scapole.', respiro: '**Inspira** a braccia distese; **espira** tirando l\'elastico indietro (sforzo).', serie: '3 x 10 reps +\n2–3 extra sx' },
            { nome: '4. Rematore gran dorsale', attrezzo: 'Elastico aperto su maniglia', esecuzione: 'In piedi, ginocchia morbide, busto leggermente inclinato dall\'anca con schiena compatta. Porta le braccia quasi distese verso i fianchi.', respiro: '**Inspira** con braccia avanti; **espira** tirando verso i fianchi con addome attivo.', serie: '3 x 10 reps' },
            { nome: '5. Aperture braccio singolo', attrezzo: 'Elastico aperto su maniglia', esecuzione: 'Di fianco all\'ancoraggio, gomito vicino al fianco, palmo verso l\'alto. Apri verso l\'esterno tenendo petto aperto e spalle basse. Inizia da sinistra.', respiro: '**Inspira** in partenza; **espira** aprendo verso l\'esterno contro resistenza.', serie: '2 x 10 dx\n2 x 12–13 sx' }
          ]
        },
        {
          titolo: 'Blocco B – Parte Bassa, Radicamento e Gluteo Sinistro (15–18 min)',
          righe: [
            { nome: '1. Radicamento plantare', attrezzo: 'Piedi scalzi', esecuzione: 'Piedi larghezza bacino, solleva le dita mantenendo appoggiati alluce, mignolo e tallone, poi riappoggia a ventaglio e centra il peso tra dx e sx.', respiro: '**Inspira** preparando; **espira** premendo tutta la pianta a terra.', serie: '2 minuti' },
            { nome: '2. Slancio diagonale in appoggio', attrezzo: 'Miniband + scrivania', esecuzione: 'Mani appoggiate alla scrivania, petto aperto, busto leggermente inclinato di lato, peso sulla gamba d\'appoggio. Slancia l\'altra gamba indietro e in fuori (diagonale).', respiro: '**Inspira** a gambe vicine; **espira** slanciando in diagonale attivando il medio gluteo.', serie: '3 x 10 dx\n3 x 12–14 sx' },
            { nome: '3. Aperture gambe in piedi', attrezzo: 'Miniband + appoggio', esecuzione: 'Ginocchia morbide e allineate. Una gamba resta ferma in isometria senza far cadere il ginocchio all\'interno, l\'altra apre di lato controllando il ritorno.', respiro: '**Inspira** da ferma; **espira** aprendo la gamba in fuori e spingendo il piede a terra.', serie: '2 x 10 dx\n2 x 12 sx' },
            { nome: '4. Quadrupedia allungo gamba', attrezzo: 'Tappetino (+ cuscino)', esecuzione: 'Quadrupedia neutra, addome attivo. Fai scivolare una gamba indietro fino a distenderla e sollevala di pochi centimetri senza inarcare la schiena.', respiro: '**Inspira** allungando a terra; **espira** sollevando la gamba con il solo gluteo.', serie: '2 x 8 dx\n2 x 10 sx' },
            { nome: '5. Sul fianco: abduzione', attrezzo: 'Tappetino, cuscino, miniband', esecuzione: 'Sul fianco con cuscino sotto la testa, gamba sotto piegata, gamba sopra distesa e 2–3 cm indietro (punta avanti, non in alto). Solleva di lato senza ruotare l\'anca.', respiro: '**Inspira** in partenza; **espira** sollevando la gamba di lato (focus gluteo sx).', serie: '3 x 10 dx\n3 x 12–14 sx' }
          ]
        },
        {
          titolo: 'Blocco C – Mix Posturale Completo (18–20 min)',
          righe: [
            { nome: '1. Mini-radicamento', attrezzo: 'Piedi scalzi', esecuzione: 'Appoggio sui tre punti del piede, micro-oscillazioni di ascolto, scansione tensioni e centratura del peso tra destro e sinistro.', respiro: '**Inspira** dal naso; **espira** centrando il peso e rilassando le spalle.', serie: '3 minuti' },
            { nome: '2. Cerniera d\'anca (Hip Hinge) + apertura elastico', attrezzo: 'Elastico aperto', esecuzione: 'Piedi larghezza bacino, ginocchia sbloccate, busto inclinato dall\'anca con schiena neutra e sguardo in basso-avanti. Afferra l\'elastico larghezza spalle e aprilo verso l\'alto fino all\'altezza confortevole.', respiro: '**Inspira** in partenza; **espira** allungando e portando su l\'elastico con gambe in isometria.', serie: '3 x 8–10 reps' },
            { nome: '3. Mezzo ponte (Bridge)', attrezzo: 'Tappetino, cuscino, miniband', esecuzione: 'Supina, cuscino sottile sotto la testa, miniband sopra le ginocchia in leggera tensione. Solleva il bacino spingendo dai talloni senza inarcare la lombare.', respiro: '**Inspira** a terra; **espira** salendo e attivando i glutei (focus sul sinistro).', serie: '2–3 x 10 + 3 extra sx' },
            { nome: '4. Apertura scapole / Row', attrezzo: 'Elastico aperto', esecuzione: 'In piedi o seduta con colonna neutra, gomiti vicini al busto. Apri le braccia verso l\'esterno/dietro avvicinando dolcemente le scapole senza spingere avanti il collo.', respiro: '**Inspira** al centro; **espira** aprendo e avvicinando le scapole (sforzo).', serie: '2–3 x 10 dx\n2–3 x 12 sx' },
            { nome: '5. Clamshell (Conchiglia)', attrezzo: 'Tappetino, cuscino, miniband', esecuzione: 'Sul fianco con cuscino sotto la testa, ginocchia piegate e piedi uniti. Apri il ginocchio superiore mantenendo i piedi a contatto e il bacino fermo.', respiro: '**Inspira** a ginocchia unite; **espira** aprendo il ginocchio verso l\'alto.', serie: '2 x 10 dx\n2 x 12–13 sx' },
            { nome: '6. Scarico e respiro lungo', attrezzo: 'Tappetino / sedia + cuscino', esecuzione: 'In posizione comoda con schiena o testa sostenuta, mani sulle costole basse, mandibola morbida e fronte rilassata.', respiro: '**Inspira** 4 secondi; **espira** 6–7 secondi a labbra socchiuse.', serie: '2–3 minuti' }
          ]
        }
      ]
    },
    {
      titolo: 'Schede Palestra con Macchinari (Carichi Leggeri)',
      intro: [
        { t: 'Criterio operativo:', testo: 'pesi leggeri, movimenti lenti e controllati, zero apnee, allineamento rigoroso del ginocchio e massima attenzione alla parete toracica e al tratto cervicale.' },
        { t: 'Come organizzare i moduli in palestra:', testo: 'puoi alternare i blocchi in base al tempo e alle energie del giorno: scegliendo **solo un blocco da 15 minuti** (solo Parte Alta oppure solo Parte Bassa), unendo **Parte Alta e Parte Bassa insieme** nella stessa seduta, oppure dedicandoti direttamente al modulo **Total Body**.' }
      ],
      blocchi: [
        {
          titolo: 'Modulo Palestra 1 – Total Body (25–30 min)',
          colonne: ['Macchinario / Fase', 'Esecuzione e Accortezze', 'Respirazione', 'Serie / Reps'],
          righe: [
            { nome: '1. Avviamento e radicamento', esecuzione: 'In piedi su tappetino, piedi larghezza bacino, peso ben centrato (no spostamento a sinistra), spalle basse e denti staccati.', respiro: '**Inspira** allargando le costole; **espira** radicando i piedi a terra.', serie: '3–4 minuti' },
            { nome: '2. Leg Press orizzontale', attrezzo: 'Carico leggero', esecuzione: 'Schiena e bacino neutri ben aderenti allo schienale, piedi larghezza bacino leggermente alti sulla pedana, ginocchia allineate (no collasso interno).', respiro: '**Inspira** piegando le gambe; **espira** spingendo via la pedana (sforzo).', serie: '3 x 10 dx\n3 x 12 sx' },
            { nome: '3. Lat Machine o Pulley', attrezzo: 'Presa comoda, peso leggero', esecuzione: 'Busto eretto e compatto senza inarcare la lombare. Tira verso il petto/fianchi abbassando le spalle lontano dalle orecchie.', respiro: '**Inspira** risalendo; **espira** tirando verso di te (sforzo).', serie: '3 x 10 + 2–3 extra sx' },
            { nome: '4. Abductor Machine', attrezzo: 'Carico leggero', esecuzione: 'Schiena aderente allo schienale, colonna neutra. Apri le gambe attivando il medio gluteo (focus sx) senza inclinare il busto o forzare l\'anca anteriore.', respiro: '**Inspira** chiudendo lento; **espira** aprendo verso l\'esterno (sforzo).', serie: '3 x 10 dx\n3 x 12–14 sx' },
            { nome: '5. Adductor Machine', attrezzo: 'Carico leggero', esecuzione: 'Schiena ben appoggiata allo schienale e bacino neutro, cuscinetti all\'interno delle ginocchia/cosce. Avvicina le gambe con movimento fluido e controllato, stabilizzando il ginocchio mediale senza forzare l\'ampiezza in apertura.', respiro: '**Inspira** lasciando aprire lentamente; **espira** avvicinando le gambe (sforzo).', serie: '2–3 x 10–12 reps' },
            { nome: '6. Chest Press o Pectoral', attrezzo: 'Carico leggero', esecuzione: 'Maniglie all\'altezza del petto, spalle basse, gomito mai bloccato. Rispetta la parete toracica e fermati subito se compaiono tensioni o formicolii.', respiro: '**Inspira** tornando indietro; **espira** spingendo avanti / chiudendo.', serie: '2–3 x 10–12 reps' },
            { nome: '7. Leg Curl (seduta o sdraiata)', attrezzo: 'Carico leggero', esecuzione: 'Rullo sopra caviglie/talloni, bacino ben fermo sull\'appoggio. Fletti le ginocchia portando i talloni verso i glutei senza inarcare la schiena.', respiro: '**Inspira** distendendo; **espira** flettendo le ginocchia (sforzo).', serie: '2 x 10 dx\n2 x 12 sx' },
            { nome: '8. Defaticamento in scarico', esecuzione: 'Seduta comoda o supina con cuscino sotto il capo (evitando posizioni che diano vertigini), denti staccati e spalle morbide.', respiro: '**Inspira** 4 sec dal naso; **espira** 6–7 sec a labbra socchiuse.', serie: '3 minuti' }
          ]
        },
        {
          titolo: 'Modulo Palestra 2 – Parte Alta (15 min)',
          colonne: ['Macchinario / Fase', 'Esecuzione e Accortezze', 'Respirazione', 'Serie / Reps'],
          righe: [
            { nome: '1. Avviamento scapolare', esecuzione: 'Seduta o in piedi con piedi ben radicati, peso centrato, spalle basse, mandibola rilassata.', respiro: '**Inspira** nel torace; **espira** lasciando scendere le spalle.', serie: '1–2 minuti' },
            { nome: '2. Lat Machine o Pulley', attrezzo: 'Carico leggero', esecuzione: 'Colonna neutra e compatta, spalle lontane dalle orecchie. Esegui la trazione fluida e aggiungi 2–3 ripetizioni extra solo per il braccio sinistro.', respiro: '**Inspira** in allungamento; **espira** durante la trazione.', serie: '3 x 10 + 2–3 extra sx' },
            { nome: '3. Chest Press / Pectoral', attrezzo: 'Carico leggero', esecuzione: 'Schiena ben appoggiata e neutra, movimento fluido senza chiudere le spalle in avanti o protendere il collo. Tutela parete toracica.', respiro: '**Inspira** al ritorno; **espira** spingendo / chiudendo.', serie: '2–3 x 10–12 reps' },
            { nome: '4. Aperture / Row ai cavi o manubri leggerissimi', esecuzione: 'Ginocchia morbide, busto stabile. Apri/solleva le braccia fino a un\'altezza confortevole senza superare la linea delle spalle se crea tensione cervicale.', respiro: '**Inspira** in partenza; **espira** sollevando / aprendo le braccia.', serie: '2 x 10 dx\n2 x 12 sx' },
            { nome: '5. Scarico collo e mandibola', esecuzione: 'Seduta con piedi appoggiati, lingua sul palato, denti staccati e spalle rilasciate.', respiro: '**Inspira** 4 sec; **espira** 6–7 sec lungo.', serie: '2 minuti' }
          ]
        },
        {
          titolo: 'Modulo Palestra 3 – Parte Bassa (15 min)',
          colonne: ['Macchinario / Fase', 'Esecuzione e Accortezze', 'Respirazione', 'Serie / Reps'],
          righe: [
            { nome: '1. Radicamento a terra', esecuzione: 'In piedi prima delle macchine: senti i tre punti d\'appoggio plantare e riequilibra la tendenza a caricare verso sinistra.', respiro: '**Inspira** dal naso; **espira** radicando le piante a terra.', serie: '1–2 minuti' },
            { nome: '2. Leg Press orizzontale', attrezzo: 'Carico leggero', esecuzione: 'Bacino e colonna neutri, piedi leggermente alti sulla pedana, ginocchia ben allineate al secondo dito del piede (protezione cartilagine mediale).', respiro: '**Inspira** accompagnando; **espira** spingendo la pedana.', serie: '3 x 10 dx\n3 x 12 sx' },
            { nome: '3. Abductor Machine', attrezzo: 'Carico leggero', esecuzione: 'Schiena aderente allo schienale, colonna neutra. Apri attivando il gluteo esterno (focus sinistro) con 1 sec di pausa in apertura se senti lavorare l\'anca anteriore.', respiro: '**Inspira** chiudendo; **espira** aprendo verso l\'esterno.', serie: '3 x 10 dx\n3 x 12–14 sx' },
            { nome: '4. Adductor Machine', attrezzo: 'Carico leggero', esecuzione: 'Schiena aderente allo schienale, colonna neutra, cuscinetti all\'interno delle ginocchia/cosce. Avvicina le gambe con controllo (stabilità dell\'asse del ginocchio) evitando di aprire oltre il comfort articolare.', respiro: '**Inspira** aprendo lentamente; **espira** avvicinando le gambe (sforzo).', serie: '2–3 x 10–12 reps' },
            { nome: '5. Leg Curl', attrezzo: 'Carico leggero', esecuzione: 'Bacino fermo e aderente all\'appoggio, movimento fluido senza inarcare la bassa schiena.', respiro: '**Inspira** distendendo; **espira** flettendo le ginocchia.', serie: '2 x 10 dx\n2 x 12 sx' },
            { nome: '6. Defaticamento finale', esecuzione: 'Seduta comoda o sdraiata con cuscino sotto il capo, lasciando rilassare gambe, spalle e mandibola.', respiro: '**Inspira** 4 sec; **espira** 6–7 sec lungo.', serie: '2 minuti' }
          ]
        }
      ]
    }
  ],
  chiusura: []
};
