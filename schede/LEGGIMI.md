# Schede di allenamento

Scheda di allenamento personalizzata per un cliente, con la grafica del sito Che Postura (caratteri Fraunces e Instrument Sans, verde dello studio): foglio A4, regole in cima, sezioni numerate, tabelle con intestazione verde, stampa in PDF.

| File | Cosa fa |
|---|---|
| `index.html` | La pagina: legge `?p=nome` e carica `piani/nome.js`. Pulsante "Scarica in PDF" (stampa del browser) |
| `piani/_modello.js` | Modello vuoto da copiare per un nuovo cliente, con i campi spiegati |
| `piani/monia.js` | Esempio compilato |

## Nuovo cliente

1. Copia `piani/_modello.js` in `piani/<nome>.js` (nome di battesimo in minuscolo, senza accenti).
2. Compila regole, sezioni e blocchi. Nei testi `**parola**` diventa grassetto; in "serie" un a capo separa destra e sinistra. Un blocco con tre `colonne` non ha la colonna delle serie.
3. Apri `schede/?p=<nome>`.

La scheda è firmata da chi la prepara (campo `autore`, di norma la Dott.ssa Morena Anastasi).

Privacy: solo il nome di battesimo. Mai cognome, età, farmaci, diagnosi o referti.

## PDF

Dal browser: "Scarica in PDF" e salvare come PDF (formato A4, sfondi attivi). Con Playwright: `page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true })`, con il piè di pagina "Che Postura · Scheda di Nome · pagina x di y" tramite `displayHeaderFooter`.
