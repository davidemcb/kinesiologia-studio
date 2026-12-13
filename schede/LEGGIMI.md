# Schede di allenamento

Scheda di allenamento personalizzata di un cliente, a slide, con la stessa grafica del PDF "Tre sedute con Morena" e della pagina `percorso/`: copertina verde scuro, slide crema con riquadri e tabelle, etichette arancioni, caratteri Fraunces e Instrument Sans. Le schede le prepara Morena; la grafica è questa pagina.

| File | Cosa fa |
|---|---|
| `index.html` | La grafica e il motore: legge la scheda dal parametro `?p=` e costruisce le slide |
| `piani/<nome>.js` | I dati di una persona. Uno per cliente |
| `piani/_modello.js` | Il modello vuoto da copiare, con i campi spiegati |
| `piani/monia.js` | Esempio compilato |
| `pdf/` | I PDF esportati |
| `PROMPT.md` | Il prompt da incollare a Claude per fare una nuova scheda |

## Nuova scheda

1. Copia `piani/_modello.js` in `piani/<nome>.js` (solo minuscole, numeri e trattini).
2. Compila copertina, regole, sezioni e blocchi. Nei testi `**parola**` diventa grassetto; in "serie" un a capo separa destra e sinistra. Un blocco con tre `colonne` non ha la colonna delle serie. Una tabella con più di 8 righe continua da sola nella slide dopo.
3. Apri `schede/?p=<nome>` e controlla. Con **Salva in PDF** (o Ctrl+P) esce un PDF a slide 16:9 come il modello.

## PDF in verticale

Con `schede/?p=<nome>&f=v` il PDF esce in verticale (A4), una slide per pagina, con la stessa grafica. A schermo la pagina non cambia. Se in verticale una tabella può stare in meno pagine, nel file dati si mette `righePerSlideVerticale`. I PDF verticali si salvano come `pdf/<nome>-verticale.pdf`.

## Privacy

La pagina non è indicizzata (`noindex`) e non compare nel sito. Nel file dati solo il nome di battesimo: niente cognome, età, farmaci, diagnosi o referti.
