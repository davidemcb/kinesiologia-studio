# Schede informative dopo la seduta

Una scheda semplice da dare al paziente: che cos'è il problema, i consigli (freddo, caldo, fasciatura), il piano di movimento con i tempi, quando farsi ritrattare, i segnali di allarme. Colori e grafica di Che Postura!, formato A4 verticale.

| File | Cosa fa |
|---|---|
| `index.html` | La grafica e il motore: legge la scheda dal parametro `?s=` e costruisce i fogli A4 |
| `<nome>.js` | I dati di una persona. Uno per paziente |
| `_modello.js` | Il modello vuoto da copiare |

## Nuova scheda

1. Copia `_modello.js` in `<nome>.js` (solo minuscole, numeri e trattini, senza accenti).
2. Compila le sezioni. Ogni gruppo dentro `fogli` è una pagina A4: se una pagina è troppo piena, sposta una sezione nella pagina dopo.
3. Apri `schede/?s=<nome>` e controlla. Con **Salva in PDF** (o Ctrl+P) esce il PDF in A4.
4. Manda al paziente il PDF o il link su WhatsApp.

Uno schema si richiama con `schema: "cartilagine-costale"`. Gli schemi stanno in `index.html`, nell'elenco `SCHEMI`.

Gli esercizi con il disegno stilizzato si mettono in una sezione con `esercizi: [ { figura: "ponte", nome: "…", dose: "…", come: "…" } ]` (vedi `stefania.js`). Le figure stanno in `index.html`, nell'elenco `FIGURE`: fino a 9 esercizi per pagina A4.

## Regole

- Senza diagnosi medica si scrive sempre "quadro compatibile con", mai "hai".
- Nessun farmaco, nessun dosaggio, nessuna indicazione su terapie mediche.
- Tempi sempre come intervalli indicativi, verificati su fonti sanitarie pubbliche; se le fonti non concordano, l'intervallo più prudente.
- Le tre frasi di tutela in fondo (`tutele`) restano sempre.

## Privacy

La pagina è pubblica per chi ha il link, non è indicizzata dai motori di ricerca (`noindex`) e non va collegata dal sito. Nel file dati solo il nome di battesimo: niente cognome, età, farmaci o referti.
