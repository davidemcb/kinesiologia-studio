// MODELLO: copia questo file come percorso/piani/<nome>.js (solo lettere minuscole, numeri e trattini)
// e apri percorso/?p=<nome>. Ogni blocco (trovato, correlazioni, ...) si può togliere: la pagina salta quella slide.
// Nei testi: **grassetto** e "\n" per andare a capo. Nella prima colonna delle tabelle, "\n" separa titolo e riga piccola.
window.PIANO = {
  etichetta: "Che Postura! · Il tuo percorso",
  titolo: "Il percorso di NOME",
  sottotitolo: "Una frase che dice il senso del percorso",
  intro: "Due righe di introduzione, rivolte alla persona.",
  bollino: "N sedute\nN mesi",
  firma: "Dott. Davide Scuderi · Kinesiologia Studio · Modena · DATA",
  pie: "Che Postura! · Il percorso di NOME",

  trovato: { etichetta: "Cosa abbiamo trovato", titolo: "…", colonne: [
    { titolo: "Cosa hai raccontato", punti: ["…"] },
    { titolo: "Cosa abbiamo misurato", punti: ["…"] },
    { titolo: "Cosa significa", punti: ["…"], accento: "Frase in evidenza" }
  ], nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica." },

  correlazioni: { etichetta: "Le correlazioni", titolo: "…", intestazione: ["Segnale", "Cosa c'entra", "Cosa facciamo"], righe: [
    ["…", "…", "…"]
  ], nota: "" },

  seduta1: { etichetta: "La prima seduta · DATA", titolo: "…", colonne: [
    { titolo: "…", punti: ["…"] }, { titolo: "…", punti: ["…"] }, { titolo: "Il ritest", punti: ["…"], accento: "…" }
  ] },

  percorso: { etichetta: "Il percorso", titolo: "…", intestazione: ["Seduta", "Quando", "Cosa si fa", "Perché"], righe: [
    ["1 · Sblocco\nDATA, fatta", "Fatta", "…", "…"],
    ["2 · Sblocco\nentro 10 giorni", "…", "…", "…"]
  ], nota: "Il passaggio da una seduta all'altra lo decidono i test e il dolore, non il calendario." },

  mantenimento: { etichetta: "Dopo il percorso", titolo: "…", colonne: [
    { titolo: "Ogni quanto", punti: ["…"] }, { titolo: "Perché per te", punti: ["…"] }, { titolo: "Cosa si fa", punti: ["…"] }
  ], nota: "" },

  casa: { etichetta: "Da fare a casa", titolo: "…", colonne: [
    { titolo: "…", punti: ["…"] }
  ], avviso: "**Dalle prossime sedute**, in base a quello che emerge, aggiungeremo esercizi muscolari mirati." },

  attenzioni: { etichetta: "Le attenzioni che teniamo sempre", titolo: "Regole che valgono in ogni seduta", colonne: [
    { titolo: "Cosa non si fa", punti: ["…"] }, { titolo: "Cosa si fa sempre", punti: ["…"] }
  ], avviso: "**Ci fermiamo e ti mandiamo dal medico se compaiono:** …", nota: "" },

  costo: { etichetta: "Il costo", titolo: "Un prezzo per seduta, uno per il percorso", riquadri: [
    { etichetta: "A seduta", valore: "90 €", testo: "Una seduta alla volta, si paga quando vieni." },
    { etichetta: "Il percorso", valore: "N €", sotto: "70 € a seduta invece di 90", testo: "Le N sedute che restano, pagate in anticipo prima della seconda.", evidenza: true },
    { etichetta: "Mantenimento", valore: "90 €", testo: "Il tagliando ogni N mesi." }
  ], nota: "" },

  contatti: { etichetta: "Come si prosegue", titolo: "…", punti: ["…"],
    persone: [ { ruolo: "Valutazione e trattamento", nome: "Dott. Davide Scuderi", riga: "348 151 4382 · Via Capilupi 21, Modena" } ],
    qr: { img: "../chepostura/qr-che-postura.png", link: "https://davidemcb.github.io/che-postura", testo: "La tua scheda Che Postura", etichetta: "davidemcb.github.io/che-postura" },
    nota: "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica." }
};
