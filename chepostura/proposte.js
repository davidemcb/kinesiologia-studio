// Che Postura · proposte scritte con l'assistente AI e riviste dallo studio.
// Due tipi: "percorso" (il percorso Che Postura dopo la prima seduta di Davide) e "morena" (pacchetto di sedute con Morena).
// Qui stanno: le istruzioni per l'assistente (ricavate dai prompt di Davide e Morena), lo schema della risposta,
// la raccolta dei dati dalla scheda, l'impaginazione (proposta.html) e un esempio per la versione dimostrativa.
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const longDate = iso => { if (!iso) return ''; const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number); return `${d} ${MESI[m - 1]} ${y}`; };
  const firstName = full => String(full || '').trim().split(/\s+/)[0] || 'cliente';

  const DISC1 = 'Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica.';
  const DISC2 = 'Trattamenti e attività motoria non sostituiscono le terapie del medico.';
  const HOME_NOTICE = 'Dalle prossime sedute, in base a quello che emerge e a come rispondi, aggiungeremo insieme esercizi muscolari mirati per rinforzare quello che non sta lavorando bene.';
  const CONTACTS = 'Morena 371 368 2776 (WhatsApp) · Davide 348 151 4382, Via Capilupi 21, Modena · davidemcb.github.io/che-postura';
  const CONTACTS_DAVIDE = 'Dott. Davide Scuderi · 348 151 4382 (WhatsApp) · Via Capilupi 21, Modena · davidemcb.github.io/che-postura';

  const KINDS = {
    percorso: { name: 'Percorso Che Postura', who: 'Davide', footer: 'Che Postura! · Il tuo percorso', desc: 'Dopo la prima seduta di Davide: profilo, sedute con le date, mantenimento, attenzioni a casa, costo.' },
    morena: { name: 'Sedute con Morena', who: 'Morena', footer: 'Che Postura! · Sedute con Morena', desc: 'Proposta di 3 o 5 sedute di movimento con Morena, senza esercizi (8 pagine).' },
    scheda: { name: 'Scheda esercizi', who: 'Morena', footer: 'Che Postura! · Scheda esercizi', desc: 'La scheda di esercizi di Morena rifatta in A4 con un disegno accanto a ogni esercizio: testi e dosi restano identici.' }
  };

  /* ---------------- schema della risposta ---------------- */
  const str = { type: 'string' };
  const strArr = { type: 'array', items: str };
  const SCHEMA = {
    type: 'object', additionalProperties: false,
    required: ['brief', 'title', 'subtitle', 'footer', 'pages'],
    properties: {
      brief: {
        type: 'object', additionalProperties: false,
        required: ['profile', 'plan', 'why', 'red_flags', 'questions', 'choices'],
        properties: {
          profile: { ...str, description: 'Profilo assegnato (acuto, semplice, moderato, cronico strutturale, ricorrente) o, per le sedute con Morena, il punto di partenza in una riga' },
          plan: { ...str, description: 'Quante sedute, con che ritmo, e il mantenimento proposto' },
          why: { ...str, description: 'Perché proprio questo per questa persona, in poche righe' },
          red_flags: { ...strArr, description: 'Segnali da far vedere al medico; vuoto se nessuno' },
          questions: { ...strArr, description: 'Cose che non tornano nel questionario o nelle note e che chiederesti a Davide o Morena prima di mandare la proposta; vuoto se tutto chiaro' },
          choices: { ...strArr, description: 'Scelte fatte da solo che lo studio dovrebbe confermare (date, prezzi, interpretazioni)' }
        }
      },
      title: str, subtitle: str,
      footer: { ...str, description: 'Testo del piè di pagina, es. "Che Postura! · Sedute con Morena · Proposta per Marco"' },
      pages: {
        type: 'array',
        items: {
          type: 'object', additionalProperties: false,
          required: ['layout', 'kicker', 'title', 'blocks'],
          properties: {
            layout: { type: 'string', enum: ['cover', 'page'] },
            kicker: { ...str, description: 'Occhiello sopra il titolo, breve, maiuscolo lo mette la grafica' },
            title: str,
            blocks: {
              type: 'array',
              items: {
                type: 'object', additionalProperties: false,
                required: ['type', 'label', 'text', 'items', 'columns', 'rows'],
                properties: {
                  type: { type: 'string', enum: ['text', 'boxes', 'columns', 'table', 'list', 'note', 'signature', 'photos', 'measures', 'movement'] },
                  label: { ...str, description: 'Titoletto del blocco; vuoto se non serve' },
                  text: { ...str, description: 'Per text e note; per gli altri tipi lascia vuoto' },
                  items: { type: 'array', description: 'Per boxes, columns e list: riquadri o voci', items: { type: 'object', additionalProperties: false, required: ['label', 'text'], properties: { label: str, text: str } } },
                  columns: { ...strArr, description: 'Per table: intestazioni' },
                  rows: { type: 'array', description: 'Per table: righe, una cella per colonna', items: strArr }
                }
              }
            }
          }
        }
      }
    }
  };

  /* ---------------- istruzioni per l'assistente ---------------- */
  const FIG = { type: 'object', additionalProperties: false, required: ['start', 'end', 'arrow', 'label'], properties: {
    start: { ...str, description: 'Codice della figura di partenza, dalla libreria' }, end: { ...str, description: 'Codice della figura di arrivo se c\'e\' un movimento; altrimenti stringa vuota' },
    arrow: { type: 'string', enum: ['', 'right', 'up', 'down', 'back', 'rotate'], description: 'Direzione del movimento; vuoto se non c\'e\' movimento' }, label: { ...str, description: 'Scritta brevissima dentro il disegno, solo se serve' } } };
  const SCHEMA_SCHEDA = {
    type: 'object', additionalProperties: false,
    required: ['brief', 'title', 'subtitle', 'footer', 'author', 'date', 'intro', 'sections', 'notes'],
    properties: {
      brief: SCHEMA.properties.brief,
      title: str, subtitle: str, footer: str,
      author: { ...str, description: 'Chi firma la scheda, es. "Dott.ssa Morena Anastasi"' },
      date: { ...str, description: 'Data della scheda per esteso, se c\'e\'; altrimenti vuota' },
      intro: { type: 'array', description: 'Riquadri introduttivi della scheda originale (es. come usarla, frequenza, avvertenze)', items: { type: 'object', additionalProperties: false, required: ['label', 'text'], properties: { label: str, text: str } } },
      sections: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['title', 'exercises'], properties: {
        title: str,
        exercises: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['name', 'dose', 'description', 'figure'], properties: {
          name: str, dose: { ...str, description: 'Serie, ripetizioni, tempi, come scritti nell\'originale' }, description: str, figure: FIG } } }
      } } },
      notes: { ...str, description: 'Note finali della scheda, se ci sono; altrimenti vuota' }
    }
  };

  function systemPrompt(kind) {
    const common = `Scrivi proposte per i clienti di "Che Postura!", il progetto del Dott. Davide Scuderi (valutazione posturale e trattamento, massoterapista posturologo, Via Capilupi 21, Modena) e della Dott.ssa Morena Anastasi (movimento, chinesiologa laureata in Scienze Motorie). Rispondi solo con il JSON richiesto, in italiano.

COME SI SCRIVE
- Dai del tu alla persona. Frasi brevi e concrete. Parole semplici: ogni termine tecnico va spiegato subito dopo, tra parentesi o con "cioè".
- Tono di chi spiega, non di chi vende. La persona deve capire da dove parte il suo problema e perché le sedute sono quelle.
- Tutto parte dai suoi dati: quello che ha scritto nel questionario, quello che e' stato trovato e misurato in studio, il tempo che ha davvero. Niente frasi generiche che andrebbero bene per chiunque.
- Non promettere date di rientro allo sport ne' guarigioni: si procede per gradi, sulle misure.
- Non inventare misure, test o fatti che non sono nei dati. Se un dato manca, scrivilo tra le "questions" del brief e nella proposta resta sul generale.
- Riporta sempre, in una nota in una pagina centrale e in quella finale, le due frasi di tutela, testuali: "${DISC1}" e "${DISC2}"

PRIVACY
- Nella proposta usa solo il nome di battesimo. Mai il cognome, mai farmaci, diagnosi mediche o referti. ${kind === 'percorso' ? 'Non scrivere l\'età.' : 'L\'età e l\'altezza si possono scrivere se servono al punto di partenza.'}

FORMATO
- La risposta e' un JSON con: brief (per lo studio, non per il cliente), title, subtitle, footer, pages.
- Ogni pagina ha layout ("cover" solo la prima), kicker (occhiello breve), title e blocks.
- Tipi di blocco: "text" (paragrafo in text), "boxes" (riquadri: items con label e text, da 2 a 4), "columns" (tre colonne: items con label e text), "table" (columns e rows), "list" (items con label breve e text), "note" (riquadro in evidenza, text), "signature" (riquadro finale con i contatti in text).
- Blocchi speciali che il sistema riempie da solo (tu li metti vuoti, al massimo con un label): "photos" (le foto della valutazione con le linee tracciate; se ci sono due visite, prima e dopo), "measures" (la tabella delle misure prese dalle foto: cosa abbiamo misurato, valore, nota; con due visite anche la colonna "prima"), "movement" (i fotogrammi e i numeri dei video del movimento).
- Se nei dati c'e' la riga "FOTO DISPONIBILI", aggiungi subito dopo la pagina "Da dove partiamo" (o "Il tuo punto di partenza") una pagina con kicker "Le tue foto", titolo tipo "Cosa si vede nelle foto", un text di 2-3 frasi che dice cosa guardare (allineamenti, differenze tra i due lati, senza diagnosi) e perche' le rifacciamo ai controlli per confrontare, poi un blocco "photos" e un blocco "measures". Se nei dati c'e' "FOTO DI DUE VISITE", scrivi che si vedono prima e dopo e cosa e' cambiato (dai numeri). Se c'e' "VIDEO DEL MOVIMENTO" con fotogrammi, aggiungi nella stessa pagina o nella successiva un blocco "movement" con una frase. Se non ci sono foto, non creare questa pagina e non parlare di foto.
- Nella pagina del mantenimento, se ci sono le foto, di' che ai controlli (circa a 3 e a 6 mesi) le foto e le misure si rifanno e si confrontano con queste.
- Nei blocchi lascia vuoti i campi che non usi (stringa vuota o lista vuota).
- Il brief e' la tua nota per lo studio: profilo o punto di partenza, piano, perche', segnali per il medico, domande, scelte fatte da solo da confermare. Sii schietto e concreto.`;

    if (kind === 'percorso') return common + `

IL PERCORSO CHE POSTURA (dopo la prima seduta di Davide)
Il percorso ha fasi: 1 Sblocco (una o due sedute ravvicinate con Davide, a 4-10 giorni), 2 Ripristino (Davide ogni 15 giorni, 4-8 settimane), 3 Consolidamento (Davide ogni mese, 2-4 mesi), 4 Mantenimento (Davide ogni 3 mesi come tagliando). Si passa di fase quando lo dicono i test e il dolore, non il calendario.
Il parametro "con_movimento" dice se nel percorso c'e' anche il movimento con Morena. Se e' vero: nel Ripristino Morena 1-2 volte a settimana, nel Consolidamento Morena dirada e introduce il carico, nel Mantenimento i corsi di gruppo di Morena; i contatti finali sono: ${CONTACTS}. Se e' falso: il percorso e' solo con Davide, non nominare Morena ne' il movimento con lei da nessuna parte (ne' nel piano, ne' nel mantenimento, ne' nella firma), e i contatti finali sono solo: ${CONTACTS_DAVIDE}.
Profili, con durate di partenza: Acuto (dolore sopra 6/10, da meno di 2 settimane, dopo un movimento o un trauma: 2 sedute di sblocco a 4-7 giorni, poi ogni 15 giorni per 8 settimane, poi mensile per 3 mesi, mantenimento ogni 3 mesi). Semplice (un distretto, 1-3 mesi, dolore 3-5/10: 1 seduta di sblocco, ogni 15 giorni per 4 settimane, mensile per 2 mesi). Moderato (piu' distretti, 3-12 mesi, lavoro seduto o sforzi: 2 sedute di sblocco, ogni 15 giorni per 6 settimane, mensile per 2-3 mesi). Cronico strutturale (artrosi, ernie, discopatie, scoliosi strutturata, oltre un anno: 2 sedute di sblocco, ogni 15 giorni per 8 settimane, mensile per 4 mesi, mantenimento che non si chiude: ogni 1-2 mesi il primo anno, poi ogni 3). Ricorrente ("gia' passato e tornato", "da sempre a fasi alterne": come il profilo di base piu' un mese, e si cerca cosa lo fa tornare). Prima il medico: se un test di sicurezza e' positivo si rimanda al medico e si riparte dopo.

PAGINE DA SCRIVERE, in quest'ordine
1. Copertina (layout cover): titolo "Il tuo percorso", sottotitolo con l'obiettivo della persona nelle sue parole, un blocco text di due righe su cosa c'e' dentro, un blocco note "Proposta riservata a [nome]" con la data della prima seduta.
2. Da dove partiamo: blocco columns con tre colonne "Quello che ci hai raccontato", "Quello che abbiamo misurato", "Cosa significa".
3. Come si legano le cose: tabella delle correlazioni con colonne "Cosa abbiamo visto", "Con cosa si lega", "Perché conta per te".
4. La prima seduta: text o list su cosa e' stato fatto, il ritest a fine seduta e cosa e' cambiato.
5. Il percorso: tabella con colonne "Seduta", "Quando (indicativo)", "Cosa facciamo", "Perché": sedute numerate, date indicative calcolate dalla data della prima seduta, dal ritmo del profilo e dai giorni liberi della persona (scegli il giorno libero piu' vicino). Sotto, un text che dice che le date si aggiustano sui test.
6. Il mantenimento: text con ogni quanto e perche' per questa persona, piu' una list con i segnali per cui si torna prima.
7. Le attenzioni a casa: list con le attenzioni date (se "nessuna", dillo con una frase) e sempre questo note testuale: "${HOME_NOTICE}"
8. Le regole di ogni seduta: list con come si svolge una seduta (ritest all'inizio, trattamento, ritest alla fine, cosa scrivere nella scheda) e un note con i segnali per cui ci si ferma e si sente il medico.
9. Il costo: boxes con tre riquadri: "Seduta per seduta" (prezzo pieno), "Tutte insieme" (prezzo ridotto se paga in anticipo tutte le sedute che restano prima della seconda: scrivi quante sedute comprende, il totale e il risparmio rispetto al prezzo pieno), "Mantenimento" (prezzo pieno a seduta). Usa i prezzi forniti nei parametri, fai bene i conti: le sedute che restano sono quelle del percorso dopo la prima.
10. Come si prosegue: text con il prossimo passo concreto (la seconda seduta si fissa adesso), un note con le due frasi di tutela e un blocco signature con i contatti (quelli indicati sopra in base a con_movimento).`;

    if (kind === 'morena') return common + `

LE SEDUTE CON MORENA
Pacchetto di sedute di movimento da un'ora con Morena, una a settimana. Morena parte dai dati della valutazione di Davide se c'e' stata, altrimenti dalla valutazione della prima seduta. Si valuta con misure semplici (muro, metro, bastone, cronometro), uguali all'inizio e alla fine, scelte sui fastidi della persona. Gli esercizi si innestano su quello che la persona gia' fa e stanno nel tempo che ha. Tutto viene registrato nella scheda Che Postura.
Questa proposta e' SENZA esercizi: non scrivere la settimana tipo, gli esercizi per fronti, la pagina delle attenzioni ne' la pagina "dopo le sedute" (gli esercizi stanno nella scheda a parte).

PAGINE DA SCRIVERE, in quest'ordine
1. Copertina (layout cover): titolo "Sedute con Morena", sottotitolo sull'obiettivo della persona, un text di due righe con sede e prezzi, un note "Proposta riservata a [nome]", un signature con "Dott. Davide Scuderi · Dott.ssa Morena Anastasi".
2. Il tuo punto di partenza: boxes con quattro riquadri sui suoi dati (lavoro, fastidi, sport e attività, tempo e attrezzi), poi columns con "Cosa dicono i tuoi dati", "Cosa ottieni", "Come funziona".
3. Chi ti segue: text con il profilo di Morena (chinesiologa laureata in Scienze Motorie, Pilates a terra e sui macchinari, corpo libero, allenamento funzionale, respiro; empatica e motivante, anche con chi parte da zero) e un note "Con cosa lavora".
4. Come valutiamo: table con colonne "Cosa guardiamo", "Come", "Cosa ci dice", solo misure semplici, scelte sui suoi fastidi; poi un note con le due frasi di tutela.
5. Le sedute: table con colonne "Seduta", "Cosa si fa", "Perché": una riga per seduta con un nome breve (per esempio 1 Calmare, 2 Sostenere, 3 Portare sotto carico); se il pacchetto e' da 5, una riga in piu' per le sedute 4-5.
${'6'}. Dove ci si allena: boxes con due riquadri, "Si parte qui" (la sede di adesso: attrezzi, orari da concordare, nessun costo in piu') e "Da gennaio" o la seconda sede (tre punti soltanto: le sedute si spostano li' appena e' pronto, il percorso non cambia, le sedute che restano si fanno li'). Non scrivere che indirizzo e data verranno comunicati.
7. Il costo: boxes con tre riquadri (il pacchetto base, il pacchetto piu' lungo, cosa e' compreso e nessun costo in piu'). Usa i prezzi dei parametri.
8. I tuoi riferimenti: solo contatti e riepilogo, senza inviti a scrivere o chiamare perche' vi siete gia' sentiti: un note "Proposta riservata" con nome e prezzi, un note con le due frasi di tutela, un signature con: ${CONTACTS}
`;

    return common + `

LA SCHEDA ESERCIZI DI MORENA
Ricevi il testo di una scheda di esercizi scritta da Morena (incollato o dettato). Devi solo riorganizzarlo nella struttura richiesta e scegliere il disegno per ogni esercizio.
- Mantieni IDENTICI testi, dosi (serie, ripetizioni, tempi), ordine degli esercizi, sezioni e riquadri introduttivi. Non aggiungere, togliere o riscrivere nulla; correggi solo evidenti errori di battitura della dettatura. Se il testo non ha sezioni, mettine una sola col titolo "Esercizi".
- Se un esercizio compare piu' volte, usa la stessa figura.
- Per ogni esercizio scegli le figure dalla libreria qui sotto (usa solo questi codici): "start" e' la posizione di partenza; "end" la posizione di arrivo quando c'e' un movimento (altrimenti lascia "end" vuoto); "arrow" la direzione (right, up, down, back, rotate); "label" una scritta brevissima dentro il disegno solo se serve (es. "su avambracci", "senza sederti"), altrimenti vuota.
- Vista di profilo come regola; vista frontale (figure front_*, lateral_*, wall_angel_*, side_*, sumo_squat, overhead_stick, jumping_jack_open, hip_abduction) per i movimenti laterali; la vista dall'alto (top_rotation) solo per le rotazioni che di lato non si capiscono.
- Rispetta i dettagli della descrizione (su avambracci, senza sederti, in piedi e non da seduta, con elastico, con sedia, con manubri, al muro, sul gradino): la libreria ha figure con questi attrezzi.
- Nel brief metti in "choices" l'elenco degli esercizi in cui hai dovuto interpretare la posizione perche' il testo non bastava, e in "questions" cio' che chiederesti a Morena.
- title: il titolo della scheda (se non c'e', "Scheda esercizi"); subtitle: per chi e' e a cosa serve, in una riga (solo nome di battesimo); intro: i riquadri introduttivi della scheda originale (se non ci sono, lascia la lista vuota); notes: eventuali note finali della scheda; footer: "Che Postura! · Scheda esercizi · [nome]".

LIBRERIA DELLE FIGURE (codice: descrizione)
${window.CPScheda ? CPScheda.poseList() : ''}`;
  }

  /* ---------------- dati dalla scheda ---------------- */
  const VIEW_LABELS = { frontale: 'Di fronte', posteriore: 'Da dietro', lat_dx: 'Lato destro', lat_sx: 'Lato sinistro', talloni: 'Talloni', bocca: 'Bocca' };
  const viewLabel = k => VIEW_LABELS[k] || (k.startsWith('mob_') ? 'Mobilità: ' + k.slice(4).replace(/_/g, ' ') : k.replace(/_/g, ' '));
  // Foto e misure da allegare alla proposta: ultima visita e, se c'e', la prima (per il prima/dopo); video del movimento con fotogramma.
  function media(vs, ms) {
    const list = (vs || []).filter(v => v && v.photos && Object.keys(v.photos).length);
    const last = list[0], first = list.length > 1 ? list[list.length - 1] : null;
    const pick = v => Object.entries(v.photos).filter(([k]) => !k.startsWith('mob_')).slice(0, 6).map(([k, path]) => ({ key: k, label: viewLabel(k), path }));
    const out = { visit_id: last ? last.id : null, date: last ? last.date : null, photos: last ? pick(last) : [], auto: last ? (last.auto || []) : [], prev: null, movements: [] };
    if (first) out.prev = { visit_id: first.id, date: first.date, photos: pick(first), auto: first.auto || [] };
    out.movements = (ms || []).filter(m => m.thumb_path).slice(0, 3).map(m => ({ id: m.id, date: m.date, test: m.test, thumb_path: m.thumb_path, line: window.CPMov ? CPMov.oneLine(m.analysis) : '', name: window.CPMov && CPMov.TESTS[m.test] ? CPMov.TESTS[m.test].name : m.test }));
    return out;
  }
  // Risolve gli indirizzi firmati delle immagini (valgono un'ora): { path: url }
  async function resolveMedia(c) {
    const urls = {}, m = c && c.media; if (!m || !window.Api) return urls;
    const paths = [...(m.photos || []), ...((m.prev && m.prev.photos) || [])].map(x => x.path).concat((m.movements || []).map(x => x.thumb_path)).filter(Boolean);
    await Promise.all(paths.map(async p => { try { urls[p] = await Api.fileUrl(p); } catch (e) {} }));
    return urls;
  }
  function gather(p, vs, ss, ms) {
    const L = [];
    L.push(`Nome di battesimo: ${firstName(p.full_name)}`);
    if (p.birth) { const age = Math.floor((Date.now() - new Date(p.birth)) / 31557600000); L.push(`Età: ${age} anni`); }
    if (p.profile) L.push(`Profilo già scelto nella scheda: ${p.profile}`);
    if (p.referral || p.referral_who) L.push(`Come ci ha conosciuto: ${[(window.REFERRALS || {})[p.referral] || p.referral, p.referral_who].filter(Boolean).join(' · ')}`);
    if (p.phase != null) L.push(`Fase attuale del percorso: ${p.phase}`);
    const iss = Array.isArray(p.issues) ? p.issues : [];
    if (iss.length) L.push(`\nPROBLEMATICHE PRINCIPALI (segnate dallo studio)\n${iss.map(i => `- ${i.text} [${i.status || 'aperta'}${i.since ? ', dal ' + longDate(i.since) : ''}]${i.note ? ' · ' + i.note : ''}`).join('\n')}`);
    if (p.notes) L.push(`\nNOTE DELLO STUDIO E QUESTIONARIO\n${p.notes}`);
    const v = (vs || [])[0];
    if (v) {
      const copy = { ...v }; delete copy.photos; delete copy.pdf_path; delete copy.id; delete copy.patient_id; delete copy.created_by; delete copy.created_at;
      L.push(`\nULTIMA VISITA (${longDate(v.date)})\n${JSON.stringify(copy).slice(0, 6000)}`);
      const m = media(vs, ms);
      if (m.photos.length) {
        L.push(`\nFOTO DISPONIBILI: ${m.photos.map(x => x.label).join(', ')} (con le linee e gli angoli tracciati)`);
        if (m.prev) L.push(`FOTO DI DUE VISITE: prima del ${longDate(m.prev.date)}, oggi del ${longDate(m.date)}. Misure della prima visita: ${JSON.stringify((m.prev.auto || []).map(a => [a.label, a.val]))}`);
      }
    }
    const sess = (ss || []).slice(0, 8);
    if (sess.length) {
      L.push('\nSEDUTE (dalla più recente)');
      for (const s of sess) {
        const zones = (s.zones || []).filter(z => z.zone).map(z => z.zone + (z.side ? ' ' + z.side : '') + ((z.tech || []).length ? ': ' + z.tech.join(', ') : '')).join('; ');
        const tests = (s.tests || []).filter(t => t.name).map(t => `${t.name}${t.side ? ' ' + t.side : ''}${t.result ? ' = ' + t.result : ''}${t.note ? ' (' + t.note + ')' : ''}`).join('; ');
        const ex = (s.exercises || []).filter(e => e.name).map(e => `${e.name}${e.dose ? ' ' + e.dose : ''}${e.load ? ' ' + e.load : ''}`).join('; ');
        L.push(`- ${longDate(s.date)} · ${s.kind}${s.author_name ? ' · ' + s.author_name : ''}${zones ? '\n  Zone: ' + zones : ''}${tests ? '\n  Test: ' + tests : ''}${ex ? '\n  Esercizi: ' + ex : ''}${s.text ? '\n  Note: ' + s.text : ''}${s.next_step ? '\n  Prossima volta: ' + s.next_step : ''}`);
      }
    }
    const mov = (ms || []).slice(0, 4);
    if (mov.length && window.CPMov) {
      L.push('\nVIDEO DEL MOVIMENTO');
      for (const m of mov) L.push(`- ${longDate(m.date)} · ${(CPMov.TESTS[m.test] || {}).name || m.test}: ${CPMov.oneLine(m.analysis)}${m.notes ? ' · ' + m.notes : ''}`);
    }
    return L.join('\n');
  }

  function userPrompt(kind, params, data) {
    const P = params || {};
    const L = [`Oggi è ${longDate(new Date().toISOString())}.`, '', 'DATI DELLA PERSONA (dalla scheda)', data, ''];
    if (kind === 'percorso') {
      L.push('PARAMETRI');
      L.push(`- Data della prima seduta: ${longDate(P.first_date) || 'oggi'}`);
      L.push(`- Giorni liberi della persona: ${P.free_days || 'non indicati'}`);
      L.push(`- Prezzo a seduta: ${P.price || 90} €; se paga in anticipo tutte le sedute che restano, prima della seconda: ${P.price_prepaid || 70} € a seduta; mantenimento ${P.price_maint || P.price || 90} € a seduta`);
      L.push(`- Attenzioni date da fare a casa: ${P.home || 'nessuna'}`);
      L.push(`- Numero di sedute con Davide in tutto, compresa la prima: ${P.sessions ? P.sessions + ' (richiesto da Davide: usa esattamente questo numero e distribuisci le fasi di conseguenza)' : 'decidi tu dal profilo'}`);
      L.push(`- con_movimento: ${P.with_morena ? 'vero (nel percorso c\'e\' anche il movimento con Morena)' : 'falso (solo sedute con Davide: non nominare Morena)'}`);
      if (P.notes) L.push(`\nNOTE DELLA PRIMA SEDUTA (cosa ho trovato ai test, cosa ho trattato, il ritest, cosa ho consigliato, eventuali invii al medico)\n${P.notes}`);
    } else if (kind === 'scheda') {
      L.push('PARAMETRI');
      if (P.title) L.push(`- Titolo della scheda: ${P.title}`);
      L.push(`- Firma: ${P.author || 'Dott.ssa Morena Anastasi'}`);
      if (P.notes) L.push(`- Note particolari: ${P.notes}`);
      L.push(`\nTESTO DELLA SCHEDA (da riprodurre identico)\n${P.text || '(vuoto)'}`);
    } else {
      L.push('PARAMETRI');
      L.push(`- Pacchetto: ${P.sessions || 3} sedute da un'ora con Morena, una a settimana${P.sessions_alt ? `; in alternativa ${P.sessions_alt} sedute` : ''}`);
      L.push(`- Prezzi: ${P.price_text || '3 sedute 200 €; oppure 5 sedute a 60 € l\'una, 300 € in tutto'}`);
      L.push(`- Sede di adesso: ${P.venue || 'a casa di Morena, a Modena, indirizzo via WhatsApp, nessuna iscrizione'}`);
      L.push(`- Seconda sede o da quando cambia: ${P.venue_next || 'da gennaio contiamo di avere lo studio e le sedute si spostano lì'}`);
      L.push(`- Pagamento: ${P.payment || 'seduta per seduta o in un\'unica soluzione'}`);
      L.push('- Proposta senza esercizi (gli esercizi vanno nella scheda a parte)');
      L.push(`- Disponibilità della persona: ${P.free_days || 'non indicate'}`);
      if (P.notes) L.push(`\nNOTE DI MORENA O DI DAVIDE\n${P.notes}`);
    }
    if (P.extra) L.push(`\nINDICAZIONI IN PIÙ PER QUESTA PROPOSTA\n${P.extra}`);
    L.push('', kind === 'scheda' ? 'Scrivi ora il JSON della scheda.' : 'Scrivi ora il JSON della proposta.');
    return L.join('\n');
  }

  /* ---------------- chiamata al servizio ---------------- */
  async function generate(kind, params, data, custom) {
    const cfg = window.AREA_CONFIG || {};
    const body = custom || { system: systemPrompt(kind), user: userPrompt(kind, params, data), schema: kind === 'scheda' ? SCHEMA_SCHEDA : SCHEMA, effort: 'high' };
    if (window.Api && Api.mode === 'demo') { await new Promise(r => setTimeout(r, 600)); return { result: sample(kind, params, data), demo: true }; }
    if (!cfg.aiEndpoint) throw Object.assign(new Error('Il servizio dell\'assistente non è ancora attivo: vedi chepostura/worker/LEGGIMI.md.'), { userMessage: 'Il servizio dell\'assistente non è ancora attivo: manca l\'indirizzo in config.js (aiEndpoint). Le istruzioni sono in chepostura/worker/LEGGIMI.md.' });
    const token = await Api.accessToken();
    const r = await fetch(cfg.aiEndpoint, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw Object.assign(new Error(d.error || 'Errore del servizio'), { userMessage: d.error || `Il servizio non risponde (${r.status}).` });
    return d;
  }

  /* ---------------- impaginazione ---------------- */
  // Ogni testo porta data-p = percorso nel JSON (es. pages.2.blocks.1.items.0.text), cosi' la pagina si puo' correggere a mano e risalvare.
  const dp = path => ` data-p="${path}"`;
  let MEDIA = null, URLS = {};
  function mediaBlock(b, lab) {
    const m = MEDIA || {}; const img = x => URLS[x.path] ? `<img src="${esc(URLS[x.path])}" alt="${esc(x.label)}">` : `<div class="noimg">${esc(x.label)}</div>`;
    if (b.type === 'photos') {
      if (!(m.photos || []).length) return '';
      if (m.prev && m.prev.photos.length) {
        const row = (set, cap) => `<div class="prow"><span class="pcap">${esc(cap)}</span>${set.map(x => `<figure>${img(x)}<figcaption>${esc(x.label)}</figcaption></figure>`).join('')}</div>`;
        return `${lab}<div class="photos two">${row(m.prev.photos, 'Prima · ' + longDate(m.prev.date))}${row(m.photos, 'Oggi · ' + longDate(m.date))}</div>`;
      }
      return `${lab}<div class="photos n${Math.min(6, m.photos.length)}">${m.photos.map(x => `<figure>${img(x)}<figcaption>${esc(x.label)}</figcaption></figure>`).join('')}</div>`;
    }
    if (b.type === 'measures') {
      const auto = (m.auto || []).filter(a => a && a.label); if (!auto.length) return '';
      const prev = m.prev ? m.prev.auto || [] : null;
      const cols = ['Cosa abbiamo misurato', ...(prev ? ['Prima', 'Oggi'] : ['Valore']), 'Cosa vuol dire'];
      const rows = auto.map(a => { const pa = prev ? (prev.find(x => x.label === a.label) || {}).val || '—' : null; return `<tr><td class="first">${esc(a.label)}</td>${prev ? `<td>${esc(pa)}</td>` : ''}<td>${esc(a.val || '')}</td><td>${esc(a.desc || '')}</td></tr>`; }).join('');
      return `${lab}<table class="measures"><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
    }
    if (b.type === 'movement') {
      const mv = m.movements || []; if (!mv.length) return '';
      return `${lab}<div class="movs">${mv.map(x => `<figure>${img({ path: x.thumb_path, label: x.name })}<figcaption><b>${esc(x.name)}</b> · ${esc(longDate(x.date))}<br>${esc(x.line)}</figcaption></figure>`).join('')}</div>`;
    }
    return '';
  }
  function blockHtml(b, bp) {
    if (b.type === 'photos' || b.type === 'measures' || b.type === 'movement') return mediaBlock(b, b.label ? `<h3${dp(bp + '.label')}>${esc(b.label)}</h3>` : '');
    const items = (b.items || []).map((it, k) => ({ ...it, _k: k })).filter(i => i && (i.label || i.text));
    const lab = b.label ? `<h3${dp(bp + '.label')}>${esc(b.label)}</h3>` : '';
    const ip = (i, f) => dp(`${bp}.items.${i._k}.${f}`);
    switch (b.type) {
      case 'boxes': return `${lab}<div class="boxes n${Math.min(4, Math.max(2, items.length))}">${items.map(i => `<div class="box">${i.label ? `<b${ip(i, 'label')}>${esc(i.label)}</b>` : ''}<p${ip(i, 'text')}>${esc(i.text)}</p></div>`).join('')}</div>`;
      case 'columns': return `${lab}<div class="cols">${items.map(i => `<div class="col"><h4${ip(i, 'label')}>${esc(i.label)}</h4><p${ip(i, 'text')}>${esc(i.text)}</p></div>`).join('')}</div>`;
      case 'table': return `${lab}<table><thead><tr>${(b.columns || []).map((c, k) => `<th${dp(`${bp}.columns.${k}`)}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${(b.rows || []).map((r, ri) => `<tr>${(r || []).map((c, i) => `<td${i === 0 ? ' class="first"' : ''}${dp(`${bp}.rows.${ri}.${i}`)}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      case 'list': return `${lab}<ul>${items.map(i => `<li>${i.label ? `<b${ip(i, 'label')}>${esc(i.label)}</b> ` : ''}<span${ip(i, 'text')}>${esc(i.text)}</span></li>`).join('')}</ul>`;
      case 'note': return `${lab}<div class="note"${dp(bp + '.text')}>${esc(b.text)}</div>`;
      case 'signature': return `${lab}<div class="sig"${dp(bp + '.text')}>${esc(b.text)}</div>`;
      default: return `${lab}<div class="txt"${dp(bp + '.text')}>${String(b.text || '').split(/\n{2,}/).map(t => `<p>${esc(t)}</p>`).join('')}</div>`;
    }
  }
  function renderHtml(c, urls) {
    MEDIA = c.media || null; URLS = urls || {};
    const pages = c.pages || [];
    return pages.map((pg, i) => {
      const cover = pg.layout === 'cover' || (i === 0 && pg.layout !== 'page');
      const pp = `pages.${i}`;
      return `<section class="pg${cover ? ' cover' : ''}">
        <div class="in">${cover ? `<p class="kick"${dp(pp + '.kicker')}>${esc(pg.kicker || 'Che Postura!')}</p><h1${dp(pg.title ? pp + '.title' : 'title')}>${esc(pg.title || c.title)}</h1>${c.subtitle ? `<p class="sub"${dp('subtitle')}>${esc(c.subtitle)}</p>` : ''}` : `<p class="kick"${dp(pp + '.kicker')}>${esc(pg.kicker)}</p><h2${dp(pp + '.title')}>${esc(pg.title)}</h2>`}
          ${(pg.blocks || []).map((b, k) => blockHtml(b, `${pp}.blocks.${k}`)).join('')}
        </div>
        <footer><span${dp('footer')}>${esc(c.footer || '')}</span><span>${i + 1} / ${pages.length}</span></footer>
      </section>`;
    }).join('');
  }
  // Riporta nel JSON i testi modificati a mano nella pagina (elementi con data-p).
  function applyEdits(c, root) {
    const out = JSON.parse(JSON.stringify(c || {}));
    for (const el of root.querySelectorAll('[data-p]')) {
      const ps = el.querySelectorAll(':scope > p');
      const val = (ps.length ? Array.from(ps).map(p => p.innerText) : [el.innerText]).map(t => t.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').trim()).filter(Boolean).join('\n\n');
      const path = el.dataset.p.split('.'); let o = out;
      for (let i = 0; i < path.length - 1; i++) { const k = /^\d+$/.test(path[i]) ? +path[i] : path[i]; if (o[k] == null) o[k] = /^\d+$/.test(path[i + 1]) ? [] : {}; o = o[k]; }
      const last = path[path.length - 1]; o[/^\d+$/.test(last) ? +last : last] = val;
    }
    return out;
  }
  const CSS = `
    .deck { --g: #1f4034; --peach: #e9a56e; --cream: #f8f6ef; --beige: #ece8d8; --rust: #b24f2a; font-family: 'DM Sans', 'Instrument Sans', -apple-system, sans-serif; color: #22302B; }
    .deck .pg { background: var(--cream); position: relative; display: flex; flex-direction: column; break-after: page; page-break-after: always; overflow: hidden; }
    .deck .pg:last-child { break-after: auto; page-break-after: auto; }
    .deck .in { flex: 1; padding: 11mm 13mm 8mm; display: flex; flex-direction: column; gap: 4mm; }
    .deck.editing [data-p] { outline: 1px dashed rgba(178,79,42,.55); outline-offset: 2px; border-radius: 3px; cursor: text; min-width: 2em; }
    .deck.editing [data-p]:hover, .deck.editing [data-p]:focus { outline: 2px solid var(--rust); background: rgba(233,165,110,.14); }
    .deck footer { display: flex; justify-content: space-between; padding: 0 13mm 6mm; font-size: 9pt; color: #6b6f66; }
    .deck .kick { margin: 0; color: var(--rust); text-transform: uppercase; letter-spacing: .16em; font-size: 9pt; font-weight: 700; }
    .deck h1, .deck h2 { font-family: 'Fraunces', Georgia, serif; color: var(--g); margin: 0 0 1mm; font-weight: 700; line-height: 1.1; }
    .deck h1 { font-size: 30pt; } .deck h2 { font-size: 21pt; } .deck h3 { font-family: 'Fraunces', Georgia, serif; color: var(--g); font-size: 13pt; margin: 2mm 0 0; }
    .deck p { margin: 0; font-size: 11pt; line-height: 1.45; }
    .deck .sub { font-size: 14pt; color: var(--g); }
    .deck .boxes { display: grid; gap: 4mm; } .deck .boxes.n2 { grid-template-columns: 1fr 1fr; } .deck .boxes.n3 { grid-template-columns: repeat(3, 1fr); } .deck .boxes.n4 { grid-template-columns: repeat(4, 1fr); }
    .deck .box { background: var(--beige); border-radius: 5mm; padding: 5mm; display: grid; gap: 2mm; align-content: start; } .deck .box b { color: var(--g); font-size: 10.5pt; }
    .deck .cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; } .deck .col h4 { margin: 0 0 1.5mm; font-family: 'Fraunces', Georgia, serif; color: var(--g); font-size: 13pt; }
    .deck table { width: 100%; border-collapse: collapse; font-size: 10.5pt; } .deck th { text-align: left; color: var(--rust); text-transform: uppercase; letter-spacing: .1em; font-size: 8.5pt; padding: 2mm 3mm; border-bottom: 1.5px solid var(--g); }
    .deck td { padding: 2.5mm 3mm; border-bottom: 1px solid #d9d4c4; vertical-align: top; line-height: 1.35; } .deck td.first { font-weight: 700; color: var(--g); white-space: nowrap; }
    .deck ul { margin: 0; padding-left: 5mm; display: grid; gap: 1.5mm; font-size: 11pt; line-height: 1.4; } .deck li b { color: var(--g); }
    .deck .note { background: var(--beige); border-left: 2mm solid var(--peach); border-radius: 3mm; padding: 4mm 5mm; font-size: 10.5pt; line-height: 1.45; }
    .deck .photos { display: grid; gap: 3mm; } .deck .photos.n1, .deck .photos.n2 { grid-template-columns: repeat(2, 1fr); } .deck .photos.n3 { grid-template-columns: repeat(3, 1fr); } .deck .photos.n4, .deck .photos.n5, .deck .photos.n6 { grid-template-columns: repeat(4, 1fr); }
    .deck .photos figure { margin: 0; display: flex; flex-direction: column; gap: 1mm; min-width: 0; } .deck .photos img, .deck .movs img { width: 100%; height: 58mm; object-fit: contain; background: #fff; border-radius: 2.5mm; border: 1px solid #e3dfd2; }
    .deck .photos figcaption, .deck .movs figcaption { font-size: 8.5pt; color: #4a5650; text-align: center; } .deck .noimg { height: 58mm; border-radius: 2.5mm; background: var(--beige); display: flex; align-items: center; justify-content: center; font-size: 9pt; color: #6b6f66; }
    .deck .photos.two { grid-template-columns: 1fr; gap: 2mm; } .deck .prow { display: grid; grid-template-columns: 18mm repeat(4, 1fr); gap: 2mm; align-items: center; } .deck .prow .pcap { font-size: 8.5pt; font-weight: 600; color: var(--rust); } .deck .photos.two img, .deck .photos.two .noimg { height: 32mm; }
    .deck .movs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; } .deck .movs figure { margin: 0; } .deck .movs img { height: 40mm; } .deck .movs figcaption { text-align: left; }
    .deck table.measures { font-size: 9pt; } .deck table.measures td { padding: 1.2mm 2mm; }
    .deck.port .photos img, .deck.port .noimg { height: 70mm; } .deck.port .photos.n4, .deck.port .photos.n5, .deck.port .photos.n6 { grid-template-columns: repeat(2, 1fr); } .deck.port .prow { grid-template-columns: repeat(4, 1fr); } .deck.port .prow .pcap { grid-column: 1 / -1; } .deck.port .photos.two img, .deck.port .photos.two .noimg { height: 42mm; } .deck.port .photos.n4 img, .deck.port .photos.n4 .noimg { height: 62mm; }
    .deck .sig { font-family: 'Fraunces', Georgia, serif; color: var(--g); font-size: 12pt; border-top: 1px solid var(--g); padding-top: 3mm; margin-top: auto; }
    .deck .cover { background: var(--g); color: #fff; } .deck .cover .kick { color: var(--peach); } .deck .cover h1 { color: #fff; font-size: 40pt; } .deck .cover .sub { color: #fff; font-size: 16pt; }
    .deck .cover .note { background: rgba(255,255,255,.08); border-left-color: var(--peach); color: #fff; } .deck .cover .sig { color: var(--peach); border-top-color: var(--peach); } .deck .cover footer { color: rgba(255,255,255,.7); }
    .deck .cover .in { justify-content: center; }
    .deck.land .pg { width: 297mm; min-height: 167mm; } .deck.land .in { padding: 10mm 14mm 6mm; }
    .deck.port .pg { width: 210mm; min-height: 297mm; } .deck.port .in { padding: 16mm 16mm 10mm; gap: 6mm; }
    .deck.port p, .deck.port ul, .deck.port .note { font-size: 12pt; } .deck.port .boxes.n3, .deck.port .boxes.n4 { grid-template-columns: 1fr 1fr; } .deck.port .cols { grid-template-columns: 1fr; } .deck.port table { font-size: 11pt; }
    .deck.port .cover h1 { font-size: 44pt; }
    @media screen { .deck .pg { margin: 0 auto 10mm; box-shadow: 0 6px 24px rgba(0,0,0,.12); } .deck.land .pg { max-width: 100%; } }
    @media print { .deck .pg { margin: 0; box-shadow: none; } }
  `;

  /* ---------------- esempio per la versione dimostrativa ---------------- */
  function sample(kind, params, data) {
    const P = params || {};
    const name = (String(data || '').match(/Nome di battesimo: (\S+)/) || [])[1] || 'Maria';
    const note = { type: 'note', label: '', text: DISC1 + ' ' + DISC2, items: [], columns: [], rows: [] };
    const blk = (type, o) => ({ type, label: '', text: '', items: [], columns: [], rows: [], ...o });
    if (kind === 'scheda') return {
      brief: { profile: `Scheda di ${name}: 6 esercizi in 2 sezioni, come scritti da Morena.`, plan: 'Testi e dosi riprodotti identici; un disegno per esercizio.', why: 'Esempio della versione dimostrativa.', red_flags: [], questions: [], choices: ['Ponte: ho interpretato la posizione delle braccia lungo i fianchi.'] },
      title: 'Scheda esercizi', subtitle: `Per ${name}: 3 volte a settimana, 20 minuti.`, footer: `Che Postura! · Scheda esercizi · ${name}`, author: 'Dott.ssa Morena Anastasi', date: longDate(new Date().toISOString()),
      intro: [{ label: 'Come usarla', text: 'Fai gli esercizi nell\'ordine scritto, senza fretta. Respira sempre.' }, { label: 'Quando fermarsi', text: 'Se un esercizio dà dolore acuto o formicolio, fermati e scrivimi.' }],
      sections: [
        { title: 'Riscaldamento', exercises: [
          { name: 'Gatto e mucca', dose: '2 x 8', description: 'A quattro zampe, arrotonda la schiena verso l\'alto espirando, poi inarcala dolcemente inspirando.', figure: { start: 'cat', end: 'cow', arrow: 'right', label: '' } },
          { name: 'Ponte', dose: '3 x 10, tieni 3 secondi', description: 'Supino con le ginocchia piegate, solleva il bacino fino ad avere spalle, anche e ginocchia in linea. Scendi lento.', figure: { start: 'bridge_down', end: 'bridge_up', arrow: 'up', label: '' } },
          { name: 'Bird dog', dose: '2 x 6 per lato', description: 'A quattro zampe, allunga un braccio avanti e la gamba opposta indietro senza muovere il bacino.', figure: { start: 'quadruped', end: 'bird_dog', arrow: 'right', label: '' } }
        ] },
        { title: 'Forza', exercises: [
          { name: 'Squat alla sedia', dose: '3 x 10', description: 'Davanti alla sedia, scendi come per sederti sfiorando la seduta senza sederti, poi risali spingendo coi talloni.', figure: { start: 'sit_to_stand_up', end: 'chair_stand', arrow: 'down', label: 'senza sederti' } },
          { name: 'Rematore con elastico', dose: '3 x 12', description: 'Elastico agganciato davanti all\'altezza del petto. Tira i gomiti indietro stringendo le scapole, torna lento.', figure: { start: 'row_start', end: 'row_end', arrow: 'back', label: '' } },
          { name: 'Plank su avambracci', dose: '3 x 20-30 secondi', description: 'Gomiti sotto le spalle, corpo in linea, pancia attiva. Non lasciar cadere il bacino.', figure: { start: 'plank_forearms', end: '', arrow: '', label: 'su avambracci' } }
        ] }
      ],
      notes: 'Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica. Trattamenti e attività motoria non sostituiscono le terapie del medico.'
    };
    if (kind === 'morena') return {
      brief: { profile: 'Impiegata, lombalgia saltuaria, nessun infortunio; 3 giorni a settimana da 30 minuti.', plan: '3 sedute da un\'ora, una a settimana; poi si decide se proseguire con altre 2.', why: 'Il fastidio si lega alle ore da seduta e a poca forza di sostegno: tre sedute bastano per calmare, insegnare a sostenersi e caricare.', red_flags: [], questions: ['Ha davvero manubri a casa o solo il tappetino?'], choices: ['Ho ipotizzato le sedute al martedì, il primo giorno libero indicato.'] },
      title: 'Sedute con Morena', subtitle: `Per stare seduta senza fastidio e sentirti più forte, ${name}.`, footer: `Che Postura! · Sedute con Morena · Proposta per ${name}`,
      pages: [
        { layout: 'cover', kicker: 'Che Postura!', title: 'Sedute con Morena', blocks: [blk('text', { text: 'Tre sedute da un\'ora, una a settimana, a casa di Morena a Modena. 200 € in tutto, oppure 5 sedute a 300 €.' }), blk('note', { text: `Proposta riservata a ${name}` }), blk('signature', { text: 'Dott. Davide Scuderi · Dott.ssa Morena Anastasi' })] },
        { layout: 'page', kicker: 'Da dove partiamo', title: 'Il tuo punto di partenza', blocks: [blk('boxes', { items: [{ label: 'Lavoro', text: 'Impiegata, molte ore al computer.' }, { label: 'Fastidi', text: 'Lombare basso, a fine giornata.' }, { label: 'Attività', text: 'Camminate nel fine settimana.' }, { label: 'Tempo e attrezzi', text: '3 giorni da 30 minuti; tappetino e manubri.' }] }), blk('columns', { items: [{ label: 'Cosa dicono i tuoi dati', text: 'Il fastidio arriva quando stai ferma a lungo: la schiena regge da sola quello che dovrebbero reggere anche addome e glutei.' }, { label: 'Cosa ottieni', text: 'Sapere come sederti e alzarti senza caricare la lombare, e tre esercizi che ti sostengono.' }, { label: 'Come funziona', text: 'Misuriamo all\'inizio, lavoriamo tre settimane, rimisuriamo alla fine.' }] })] },
        { layout: 'page', kicker: 'Come valutiamo', title: 'Misure semplici, uguali all\'inizio e alla fine', blocks: [blk('table', { columns: ['Cosa guardiamo', 'Come', 'Cosa ci dice'], rows: [['Flessione in avanti', 'Metro da terra alle dita', 'Quanto si muove la catena dietro'], ['Tenuta del tronco', 'Cronometro, posizione a tavola', 'Quanto reggi senza schiena'], ['Seduta e rialzata', 'Sedia e conteggio in 30 secondi', 'Come usi gambe e glutei']] }), note] },
        { layout: 'page', kicker: 'Le sedute', title: 'Tre sedute, tre passi', blocks: [blk('table', { columns: ['Seduta', 'Cosa si fa', 'Perché'], rows: [['1 Calmare', 'Respiro, mobilità del bacino, allungamenti dolci', 'Togliere la tensione prima di chiedere forza'], ['2 Sostenere', 'Addome profondo e glutei da seduta e in piedi', 'Dare alla schiena chi la aiuti'], ['3 Portare sotto carico', 'Gli stessi gesti con i manubri e nei tuoi orari', 'Farli durare nella tua giornata']] })] },
        { layout: 'page', kicker: 'Il costo', title: 'Chiaro e senza sorprese', blocks: [blk('boxes', { items: [{ label: '3 sedute', text: '200 € in tutto.' }, { label: '5 sedute', text: '60 € l\'una, 300 € in tutto.' }, { label: 'Compreso', text: 'Valutazione, sedute, scheda Che Postura. Nessun costo in più.' }] })] },
        { layout: 'page', kicker: 'I tuoi riferimenti', title: 'Per quando vuoi partire', blocks: [blk('note', { text: `Proposta riservata a ${name} · 3 sedute 200 € · 5 sedute 300 €` }), note, blk('signature', { text: CONTACTS })] }
      ]
    };
    return {
      brief: { profile: 'Moderato', plan: '2 sedute di sblocco a una settimana, poi ogni 15 giorni per 6 settimane, poi una al mese per 2 mesi; mantenimento ogni 3 mesi.', why: 'Più distretti coinvolti e lavoro da seduta da mesi: serve tempo per cambiare le abitudini, non solo sbloccare.', red_flags: [], questions: [], choices: ['Date ipotizzate il giovedì, il giorno libero indicato.'] },
      title: 'Il tuo percorso', subtitle: `Tornare a stare seduta e a camminare senza pensare alla schiena, ${name}.`, footer: `Che Postura! · Il tuo percorso · Proposta per ${name}`,
      pages: [
        { layout: 'cover', kicker: 'Che Postura!', title: 'Il tuo percorso', blocks: [blk('text', { text: 'Da dove parti, cosa abbiamo trovato, le sedute con le date e come si mantiene il risultato.' }), blk('note', { text: `Proposta riservata a ${name} · prima seduta del ${longDate(new Date().toISOString())}` })] },
        { layout: 'page', kicker: 'Da dove partiamo', title: 'Quello che ci hai detto e quello che abbiamo misurato', blocks: [blk('columns', { items: [{ label: 'Quello che ci hai raccontato', text: 'Dolore lombare a fine giornata, da qualche mese, peggio da seduta.' }, { label: 'Quello che abbiamo misurato', text: 'Bacino più alto a destra, anca destra più rigida, respiro alto.' }, { label: 'Cosa significa', text: 'La schiena compensa un\'anca che non si muove e un respiro che non scende: lavoriamo lì.' }] })] },
        ...(String(data || '').includes('FOTO DISPONIBILI') ? [{ layout: 'page', kicker: 'Le tue foto', title: 'Cosa si vede nelle foto', blocks: [blk('text', { text: 'Le linee mostrano come stanno spalle, bacino e testa rispetto al filo a piombo: sono misure, non diagnosi. Le rifaremo ai controlli per confrontarle con queste.' }), blk('photos'), blk('measures'), blk('movement')] }] : []),
        { layout: 'page', kicker: 'Il percorso', title: 'Le sedute, con le date indicative', blocks: [blk('table', { columns: ['Seduta', 'Quando (indicativo)', 'Cosa facciamo', 'Perché'], rows: [['1', 'fatta', 'Valutazione e primo trattamento', 'Capire da dove parti'], ['2', 'giovedì prossimo', 'Sblocco anca e diaframma', 'Togliere il freno principale'], ['3', 'tra 2 settimane', P.with_morena ? 'Ritest e trattamento, inizio con Morena' : 'Ritest e trattamento', 'Consolidare e far lavorare i muscoli']] }), blk('text', { text: 'Le date si aggiustano sui test, non sul calendario.' })] },
        { layout: 'page', kicker: 'Il costo', title: 'Come preferisci', blocks: [blk('boxes', { items: [{ label: 'Seduta per seduta', text: '90 € a seduta.' }, { label: 'Tutte insieme', text: 'Le 6 sedute che restano a 70 €: 420 € invece di 540 €, risparmi 120 €.' }, { label: 'Mantenimento', text: '90 € a seduta, ogni 3 mesi.' }] })] },
        { layout: 'page', kicker: 'Come si prosegue', title: 'Il prossimo passo', blocks: [blk('text', { text: 'La seconda seduta la fissiamo adesso, prima che tu esca dallo studio.' }), note, blk('signature', { text: P.with_morena ? CONTACTS : CONTACTS_DAVIDE })] }
      ]
    };
  }

  /* ---------------- problematiche principali: ricavate da questionario, visite e sedute ---------------- */
  const SCHEMA_ISSUES = {
    type: 'object', additionalProperties: false, required: ['issues'],
    properties: { issues: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['text', 'status', 'note', 'source'], properties: {
      text: { type: 'string', description: 'La problematica, in 3-10 parole, come la direbbe la persona: cosa fa male o cosa non riesce a fare, dove, quando' },
      status: { type: 'string', enum: ['aperta', 'meglio', 'risolta'] },
      note: { type: 'string', description: 'Com\'è adesso, in una riga (es. "dopo la 2ª seduta 3/10, resta al mattino"); vuota se non si sa' },
      source: { type: 'string', description: 'Da dove viene: questionario, visita del …, seduta del …' } } } } }
  };
  const ISSUES_SYSTEM = `Lavori per lo studio "Che Postura!" (Dott. Davide Scuderi, kinesiologo e massoterapista posturologo, e Morena Anastasi, movimento).
Dai dati della scheda di una persona ricavi le sue PROBLEMATICHE PRINCIPALI: le 2-5 cose per cui è venuta e su cui lo studio lavora.
Regole:
- Una problematica = una frase corta in italiano semplice (3-10 parole), senza termini tecnici: "Dolore lombare a fine giornata", "Non riesce a stare seduta più di 30 minuti", "Formicolio alla mano destra di notte". Niente diagnosi, niente nomi di muscoli.
- Prendile dal questionario e dalle note dello studio ("cosa ti porta", dolori, limitazioni, obiettivi), poi dalla visita e dalle sedute. Non inventare.
- Lo stato: "aperta" se non ci sono notizie di miglioramento; "meglio" se dalle sedute più recenti risulta che va meglio; "risolta" solo se è scritto chiaramente che non c'è più.
- Se nella scheda ci sono già problematiche segnate dallo studio, NON riscriverle: ripetile con lo stesso identico testo e aggiorna solo stato e nota se le sedute dicono qualcosa di nuovo; aggiungi solo quelle che mancano davvero.
- Ordina dalla più importante.`;
  async function suggestIssues(p, vs, ss, ms) {
    const data = gather(p, vs, ss, ms);
    if (window.Api && Api.mode === 'demo') {
      await new Promise(r => setTimeout(r, 500));
      const out = [];
      const m = /cosa ti porta[^:]*:\s*([^\n]+)/i.exec(p.notes || ''); if (m) out.push({ text: m[1].trim().replace(/\.$/, '').slice(0, 80), status: 'aperta', note: '', source: 'questionario' });
      for (const f of ((vs || [])[0] || {}).findings || []) if (f.title) out.push({ text: f.title, status: 'aperta', note: '', source: 'visita del ' + longDate(vs[0].date) });
      if (!out.length) out.push({ text: 'Dolore lombare a fine giornata', status: 'aperta', note: '', source: 'esempio' });
      return out;
    }
    const d = await generate('issues', null, data, { system: ISSUES_SYSTEM, user: `Oggi è ${longDate(new Date().toISOString())}.\n\nDATI DELLA PERSONA (dalla scheda)\n${data}\n\nRicava le problematiche principali.`, schema: SCHEMA_ISSUES, effort: 'medium' });
    return (d.result && d.result.issues) || [];
  }

  window.CPProp = { KINDS, SCHEMA, SCHEMA_SCHEDA, systemPrompt, userPrompt, gather, generate, suggestIssues, renderHtml, applyEdits, media, resolveMedia, CSS, sample, firstName };
})();
