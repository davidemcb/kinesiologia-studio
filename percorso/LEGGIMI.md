# Il percorso, pagina per il cliente

Pagina da mandare al cliente dopo la prima seduta: cosa abbiamo trovato, le correlazioni, cosa ho fatto, le sedute proposte, il mantenimento, le attenzioni da tenere a casa, il costo. Stessa impostazione grafica del PDF "Tre sedute con Morena", a slide.

| File | Cosa fa |
|---|---|
| `index.html` | La grafica e il motore: legge il piano dal parametro `?p=` e costruisce le slide |
| `piani/<nome>.js` | I dati di una persona. Uno per cliente |
| `piani/_modello.js` | Il modello vuoto da copiare |

## Nuovo cliente

1. Copia `piani/_modello.js` in `piani/<nome>.js` (solo minuscole, numeri e trattini).
2. Compila i blocchi. Un blocco che non serve si cancella: la slide sparisce.
3. Apri `percorso/?p=<nome>` e controlla. Con **Salva in PDF** (o Ctrl+P) esce un PDF a slide 16:9 come il modello.
4. Manda al cliente il link o il PDF su WhatsApp.

## Privacy

La pagina è pubblica per chi ha il link, non è indicizzata dai motori di ricerca (`noindex`) e non compare nel sito. Nel file dati usare **solo il nome di battesimo**, niente cognome, data di nascita, farmaci o referti: quelli restano nella scheda Che Postura, che è protetta da accesso.
