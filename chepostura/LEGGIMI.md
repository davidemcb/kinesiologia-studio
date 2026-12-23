# Che Postura

Area riservata dello studio, online all'indirizzo `/chepostura/` del sito.


Gestionale posturale dello studio: Davide e Morena vedono tutti i pazienti, ogni paziente entra con email e password e vede solo le sue visite, foto, esercizi e referti.

| File | Cosa fa |
|---|---|
| `index.html` | Accesso, elenco pazienti (con fase e filtro), vista Richiami, scheda paziente con il percorso in fasi, area del paziente |
| `analisi.html` | Nuova visita: foto, analisi automatica, consulto, esercizi, PDF, salvataggio nella scheda |
| `movimento.html` + `movimento.js` | Video del movimento: squat, camminata, flessione, equilibrio. Il corpo viene riconosciuto in ogni fotogramma nel browser (MediaPipe, gratis); escono angoli di ginocchia e anche, inclinazione di tronco, bacino e spalle, ginocchio verso l'interno, con grafico e video ridotto con lo scheletro sopra. Si salva nella scheda, anche visibile al cliente |
| `api.js` | Collegamento ai dati: Supabase online, oppure demo nel browser |
| `config.js` | Indirizzo e chiave pubblica di Supabase (vuoti = demo) |
| `supabase.sql` | Tabelle, regole di sicurezza e archivio foto da creare su Supabase |
| `PERCORSO.md` | Il percorso in cinque fasi: chi guida, ritmo, profili, richiami. È la base del campo fase e della vista Richiami |
| `../questionario/` | Questionario prima della valutazione: le risposte arrivano su WhatsApp a Davide, le domande stanno in `questionario/domande.txt`. Link e condivisione dall'elenco clienti. Con **Crea scheda dalle risposte** si incolla il messaggio WhatsApp e la scheda nasce in fase 0, con le risposte nelle note dello studio |

L'area è collegata al progetto Supabase dello studio (regione Irlanda, Unione Europea). Se `config.js` viene svuotato, torna in **versione dimostrativa**, con pazienti inventati salvati solo nel browser.

## Attivarla (piano gratuito, senza carta di credito)

1. Su supabase.com: entra con GitHub, **New project**, regione **Central EU (Frankfurt)**, piano **Free**.
2. **SQL Editor → New query**: incolla tutto `supabase.sql` e premi **Run**.
3. **Authentication → Sign In / Providers → Email**: lascia attivo Email e **disattiva "Confirm email"** (l'accesso alla scheda lo protegge il codice dello studio).
4. **Project Settings → API**: copia **Project URL** e **anon public key** in `config.js`. La chiave `service_role` non va mai nel sito.
5. Davide e Morena si registrano dal sito ("Crea il tuo accesso"), poi in fondo a `supabase.sql` si tolgono i `--` dalle righe AMMINISTRATORI, si mettono le due email e si riesegue.

## Il percorso in fasi e i richiami

Ogni scheda ha una **fase** (0 ingresso, 1 sblocco, 2 ripristino, 3 consolidamento, 4 mantenimento), la data da cui è in quella fase e un **profilo** (acuto, semplice, moderato, cronico strutturale, ricorrente). Le fasi e il ritmo sono spiegati in `PERCORSO.md`.

- Con la prima valutazione salvata da `analisi.html` il cliente entra da solo in fase 1 (sblocco); il profilo segue il piano proposto.
- Nella scheda, il riquadro **Percorso** mostra la fase, da quanti giorni e il ritmo atteso. "Passa a …" manda alla fase successiva da oggi; "Modifica" permette di scegliere fase, data e profilo a mano. Il cliente vede la stessa barra nella sua area.
- Nell'elenco clienti ogni riga ha l'etichetta della fase e si può filtrare per fase.
- **Richiami** (pulsante in alto e riquadro "da richiamare"): chi rischia di perdersi. Regole: in mantenimento senza seduta con Davide (visita o trattamento) da oltre 4 mesi, 2 sul cronico; in fase 2 o 3 senza sedute da oltre 3 settimane; in fase 0 o 1 senza sedute da oltre 2 settimane; valutazione fatta ma fase mai assegnata. Da ogni riga si apre la scheda o si scrive su WhatsApp con un messaggio già pronto. Le soglie stanno in `RECALL_DAYS` in cima allo script di `index.html`.

Se l'area è già attiva su Supabase, rieseguire `supabase.sql` una volta: aggiunge le tre colonne (`phase`, `phase_since`, `profile`) senza toccare i dati.

## Come ci ha conosciuto

In cima alla scheda cliente, sotto il nome: il canale (passaparola, Google,
Instagram/Facebook, medico, Morena Energy, volantino, sito, già cliente,
altro) e un dettaglio libero (da chi). Si cambia con "cambia" o da
"Modifica dati"; dal questionario si compila da solo con la risposta a
"Come ci hai conosciuto?". Colonne `referral` e `referral_who` di
`patients` (in `supabase.sql`).

## Problematiche principali

In cima alla scheda, sotto l'anagrafica: le 2-4 cose per cui la persona è
venuta, ognuna con stato (aperta, in miglioramento, risolta), data, nota.
Si aggiornano seduta dopo seduta. Non vanno scritte a mano per forza:
quando la scheda nasce dal questionario, la risposta a "cosa ti porta"
diventa la prima problematica; **Ricava da questionario e sedute** chiede
all'assistente di leggere questionario, note, visite e sedute e propone
le problematiche (e gli aggiornamenti di stato), da confermare con una
spunta; "Prendi dalla visita" copia i risultati dell'ultima valutazione. Le aperte compaiono anche nell'area del
cliente ("Su cosa stiamo lavorando") e l'assistente le legge per le
proposte. Colonna `issues` di `patients` (in `supabase.sql`).

## Proposte scritte dall'assistente

Dalla scheda del cliente, **Prepara la proposta**. Due tipi:

- **Percorso Che Postura** (dopo la prima seduta di Davide): profilo lieve /
  moderato / complesso, sedute con le date, mantenimento, attenzioni a casa,
  costo (90 € a seduta, 70 € se si paga tutto prima della seconda).
- **Sedute con Morena** (per chi non vuole fare movimento da solo): 3 o 5
  sedute, prezzi, dove si parte. Senza esercizi, 8 pagine.
- **Scheda esercizi**: si incolla o si detta la scheda scritta da Morena e
  l'assistente la impagina in A4 con un omino stilizzato accanto a ogni
  esercizio (disegni in `scheda.js`, libreria di pose), senza cambiare una
  parola. Le righe non si spezzano tra pagine; le sezioni che continuano
  ripetono il titolo con "(segue)".

L'assistente legge questionario, visite, sedute e video del movimento,
scrive la bozza in un formato fisso e aggiunge una **nota per lo studio**
(profilo, piano, perché, segnali per il medico, domande, scelte da
confermare) che il cliente non vede. La proposta si apre in `proposta.html`,
in orizzontale o verticale A4, e si stampa o salva in PDF dal browser.
Resta "solo studio" finché non si preme **Mostra al cliente**. Con **Modifica**
si corregge a mano qualsiasi testo della proposta (date, prezzi, frasi) e si
risalva. Nel modulo si può fissare il numero di sedute e dire se nel percorso
c'è anche il movimento con Morena: se no, Morena non compare da nessuna parte.

Se la scheda ha le foto della valutazione, la proposta aggiunge la pagina
"Le tue foto" con le foto (linee e angoli tracciati), la tabella delle misure
e, se ci sono due visite, il prima/dopo; i video del movimento compaiono col
fotogramma e i numeri. Senza foto la pagina non c'è: per chi non fa il
percorso posturale non servono.

Serve il servizio descritto in `worker/LEGGIMI.md` e l'indirizzo in
`config.js` → `aiEndpoint`. Nella versione dimostrativa esce un esempio
fisso. Tabella `proposals` in `supabase.sql`.

## Video del movimento

Dalla scheda del cliente, "Nuovo video": si riprende dal telefono o si sceglie un video (fino a 30 secondi), si indica il movimento e l'analisi parte da sola. Il video viene ridotto e salvato nell'archivio privato con lo scheletro disegnato sopra: pesa 1-3 MB invece di 100. La pagina capisce da sola se la ripresa e' di fronte o di lato: di lato non misura bacino, spalle e ginocchio verso l'interno. Le soglie "da guardare" (10 gradi tra i due lati, 8 gradi di bacino, 10% di ginocchio verso l'interno) sono un punto di partenza, non una diagnosi.

## Tre studi, un gestionale

Ogni scheda ha uno **studio**: **Che Postura!** (il progetto comune, lo vedono Davide e Morena), **Kinesiologia Studio** (i clienti singoli di Davide) o **Morena Energy** (i clienti singoli di Morena). Si sceglie creando la scheda e si cambia quando si vuole dal menù "Studio" in cima alla scheda: un cliente singolo che entra nel percorso diventa Che Postura!, e viceversa.

- Nell'elenco ogni riga ha l'etichetta dello studio e si può filtrare per studio.
- Chi entra vede Che Postura! più i propri clienti singoli; quelli dell'altro restano nascosti (oggi il filtro è nel programma; se serve, si aggiunge anche una regola nel database). Passare un cliente allo studio dell'altro chiede conferma, perché sparisce dal proprio elenco.
- Per i clienti singoli i richiami usano le stesse soglie di giorni ma senza riferimenti al passaggio tra Davide e Morena.

Se l'area è già attiva su Supabase, rieseguire `supabase.sql` una volta: aggiunge la colonna `studio` (le schede esistenti diventano Che Postura!).

## Come entra un paziente

1. Lo studio crea la scheda: il programma mostra un **codice di accesso** (valido 60 giorni, si usa una volta).
2. Il paziente va sull'Area riservata, crea email e password, inserisce il codice.
3. Da quel momento vede solo la sua scheda.
4. Password: chi e' entrato la cambia dal pulsante "Password" in alto. Chi l'ha persa tocca "Password dimenticata?" nella pagina di accesso e riceve un'email con il link per sceglierne una nuova. Perche' il link riporti al gestionale, in Supabase (Authentication > URL Configuration) il Site URL deve essere l'indirizzo dell'area riservata (es. https://davidemcb.github.io/kinesiologia-studio/chepostura/).

## Limiti del piano gratuito

- 1 GB di archivio: circa 1000 visite con foto e referto.
- Se per 7 giorni nessuno entra il progetto va in pausa: si riattiva dal pannello di Supabase, i dati restano.
- Nessun backup automatico: usare **Scarica backup** dall'elenco pazienti (dati senza foto).

Prima di aprire l'area ai pazienti: modulo di consenso aggiornato (area riservata, Supabase come fornitore) e DPA di Supabase firmato.

## Aggiornamenti e cache del telefono

I file .js sono richiamati con `?v=AAAAMMGGhhmm` nei quattro html: il browser
del telefono tiene in memoria i file per 10 minuti, e senza quel numero dopo
un aggiornamento poteva restare la versione vecchia (errori strani per un
quarto d'ora). A ogni pubblicazione si aggiorna il numero, con:

    sed -i -E 's/\?v=[0-9]+/?v='$(date -u +%Y%m%d%H%M)'/g' chepostura/*.html
