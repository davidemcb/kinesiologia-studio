# Prompt per il percorso di un nuovo cliente

Da incollare in una sessione di Claude Code sul repository `kinesiologia-studio`. Sostituire le parti tra parentesi quadre.

---

Crea la pagina del percorso per un nuovo cliente, seguendo il modello già pronto in `percorso/`.

**Leggi prima** `percorso/LEGGIMI.md`, `percorso/piani/_modello.js`, `percorso/piani/sara.js` come esempio compilato, e `chepostura/PERCORSO.md` per il ritmo delle fasi (sblocco, ripristino, consolidamento, mantenimento) e i profili (acuto, semplice, moderato, cronico strutturale, ricorrente).

**Questionario del cliente:**

[incolla qui il questionario completo, così come arriva su WhatsApp]

**Note della prima seduta** (cosa ho trovato ai test, cosa ho trattato, il ritest a fine seduta, cosa ho consigliato, eventuali invii a medici o specialisti):

[scrivi qui le note, anche a voce libera]

**Attenzioni che ho dato da fare a casa:**

[esempio: attenzione alla mandibola, accosciata profonda, trasverso da seduto. Se non ne ho date, scrivi "nessuna"]

**Cosa voglio:**

1. Prima di scrivere, dimmi in poche righe il profilo che assegni (acuto, semplice, moderato, cronico strutturale, ricorrente), quante sedute servono e con che ritmo, il mantenimento proposto e perché per questa persona, ed eventuali segnali da non sottovalutare da far vedere al medico. Se qualcosa nel questionario o nelle note non ti torna, chiedimelo.
2. Poi crea `percorso/piani/[nome].js` con la stessa struttura di `sara.js`: cosa abbiamo trovato (raccontato, misurato, cosa significa), le correlazioni in tabella (segnale, cosa c'entra, cosa facciamo), la prima seduta, il percorso in tabella con le sedute numerate e le date indicative calcolate dalla data della prima seduta e dai giorni liberi del cliente, il mantenimento con ogni quanto e perché per lui, le attenzioni a casa, le regole di ogni seduta con i segnali per cui ci si ferma, il costo, come si prosegue.
3. Regole di scrittura: in seconda persona, parole semplici, niente termini tecnici senza spiegarli, tono di chi spiega e non di chi vende. La persona deve capire da dove parte il suo problema e perché le sedute sono quelle. Ogni blocco deve finire con una frase che dà senso al passo successivo.
4. Nel blocco delle attenzioni a casa metti sempre l'avviso: dalle prossime sedute, in base a quello che emerge e a come risponde, aggiungeremo insieme esercizi muscolari mirati per rinforzare quello che non sta lavorando bene.
5. Costo: 90 € a seduta. Se paga in anticipo tutte le sedute che restano, prima della seconda, 70 € a seduta. Scrivi il totale, il risparmio e quante sedute comprende. Mantenimento a 90 €. [se per questa persona il prezzo è diverso, scrivilo qui]
6. Privacy: solo il nome di battesimo, mai cognome, età, farmaci, diagnosi mediche o referti. Il nome del file è il nome in minuscolo, senza accenti.
7. Mantieni sempre le due frasi di tutela: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica" e "Trattamenti e attività motoria non sostituiscono le terapie del medico".
8. Apri la pagina con Playwright a 1440 px e da telefono, controlla che non ci siano errori in console, esporta il PDF con `page.pdf({ preferCSSPageSize: true, printBackground: true })` e guarda almeno le slide con le tabelle. Mandami il PDF.
9. Fai il commit sul branch di lavoro con un messaggio in italiano tipo "Percorso del cliente: piano di [nome]" e spingi.

Alla fine dimmi: l'indirizzo della pagina (`davidemcb.github.io/kinesiologia-studio/percorso/?p=[nome]`), le scelte che hai fatto da solo e che dovrei confermare, e cosa cambieresti se la visita specialistica o un referto dovessero cambiare il quadro.

---

## Prompt breve, per quando ho fretta

> Nuovo cliente per `percorso/`: segui `percorso/PROMPT.md`. Questionario e note della seduta qui sotto. Prima dimmi profilo, numero di sedute e mantenimento, poi crea `percorso/piani/[nome].js`, controlla la pagina, mandami il PDF e fai il commit.
