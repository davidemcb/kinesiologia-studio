# Prompt per la scheda di allenamento di un nuovo cliente

Da incollare in una sessione di Claude Code sul repository `kinesiologia-studio`. Sostituire le parti tra parentesi quadre. La scheda la prepara Morena; qui si fa solo la grafica.

---

Crea la scheda di allenamento a slide per un nuovo cliente, seguendo il modello già pronto in `schede/`.

**Leggi prima** `schede/LEGGIMI.md`, `schede/piani/_modello.js` e `schede/piani/monia.js` come esempio compilato. La grafica è quella di `schede/index.html` (slide Che Postura!: copertina verde scuro, slide crema con tabelle, etichette arancioni) e non va cambiata.

**La scheda scritta da Morena** (testo, PDF o foto della scheda, così come arriva):

[incolla qui la scheda completa: regole guida, routine iniziale, blocchi per casa, moduli palestra, con esercizi, esecuzione, respirazione, serie e ripetizioni]

**Nome del cliente e data:** [solo il nome di battesimo, e la data della scheda]

**Cosa voglio:**

1. Riporta i contenuti di Morena così come sono: stessi esercizi, stesso ordine, stesse serie e ripetizioni, stesse parole nelle esecuzioni. Non inventare esercizi, non cambiare i carichi, non aggiungere consigli tecnici. Se nella scheda manca qualcosa che serve alla pagina (un titolo di blocco, l'attrezzatura, una colonna), chiedimelo prima di scrivere.
2. Crea `schede/piani/[nome].js` con la stessa struttura di `monia.js`: copertina (titolo, sottotitolo, due righe di introduzione, pillola "Casa e palestra" o quello che vale per questa scheda), le regole guida in riquadri, poi una sezione per ogni parte della scheda. Ogni blocco di esercizi è una slide con tabella; le tabelle con tre colonne (senza serie) servono per le routine di respiro o radicamento. Chiusura con i promemoria, il contatto di Morena, il riquadro "Scheda personale" e le frasi di tutela.
3. Nella routine di radicamento o di avviamento non mettere i minuti alle fasi: solo il nome della fase, cosa fare e come respirare.
4. Regole di scrittura per le parti che scrivi tu (copertina e chiusura): in seconda persona, parole semplici, tono di chi spiega e non di chi vende. Tutto il resto resta con le parole di Morena.
5. In copertina e in chiusura compare solo Morena: "Dott.ssa Morena Anastasi · Chinesiologa · Che Postura! · Modena" e il suo WhatsApp 371 368 2776. Nessun altro nome.
6. Privacy: solo il nome di battesimo, mai cognome, età, farmaci, diagnosi mediche o referti. Se nella scheda di Morena ci sono riferimenti a condizioni mediche (per esempio "tutela osteoporosi", "esito chirurgico"), lasciali solo se sono un'indicazione di esecuzione, altrimenti toglili. Il nome del file è il nome in minuscolo, senza accenti.
7. Mantieni sempre le due frasi di tutela: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica" e "Trattamenti e attività motoria non sostituiscono le terapie del medico".
8. Apri la pagina con Playwright a 1440 px e da telefono, controlla che non ci siano errori in console, esporta il PDF con `page.pdf({ preferCSSPageSize: true, printBackground: true })`, verifica che nessuna slide sbordi e guarda almeno le slide con le tabelle. Salva il PDF in `schede/pdf/[nome].pdf` e mandamelo.
9. Fai il commit sul branch di lavoro con un messaggio in italiano tipo "Scheda di allenamento: [nome]" e spingi.

Alla fine dimmi: l'indirizzo della pagina (`davidemcb.github.io/kinesiologia-studio/schede/?p=[nome]`), le scelte che hai fatto da solo e che dovrei confermare, e se qualcosa della scheda di Morena non è entrato nel modello e come l'hai sistemato.

---

## Se voglio il PDF in verticale

Stesso prompt, ma il punto 8 diventa questo:

8. Il PDF lo voglio in verticale (A4). Apri la pagina con Playwright a 1440 px e da telefono e controlla che non ci siano errori in console. Poi apri `schede/?p=[nome]&f=v`, esporta il PDF con `page.pdf({ preferCSSPageSize: true, printBackground: true })`, verifica che nessuna pagina sbordi e guarda almeno le pagine con le tabelle. Se in verticale una tabella può stare in meno pagine, usa `righePerSlideVerticale` nel file dati. Salva il PDF in `schede/pdf/[nome]-verticale.pdf` e mandamelo.

## Prompt breve, per quando ho fretta

> Nuova scheda per `schede/`: segui `schede/PROMPT.md`. La scheda di Morena è qui sotto, cliente [nome], data [data]. Riporta i suoi contenuti senza cambiarli, crea `schede/piani/[nome].js`, controlla la pagina, mandami il PDF e fai il commit.

In verticale:

> Nuova scheda per `schede/`: segui `schede/PROMPT.md`, con il PDF in verticale. La scheda di Morena è qui sotto, cliente [nome], data [data]. Riporta i suoi contenuti senza cambiarli, crea `schede/piani/[nome].js`, controlla la pagina, mandami il PDF verticale e fai il commit.
