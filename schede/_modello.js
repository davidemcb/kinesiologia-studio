// MODELLO: copia questo file come schede/<nome>.js (minuscole, numeri e trattini) e apri schede/?s=<nome>
// Nei testi: **grassetto** e "\n" per andare a capo. Ogni gruppo dentro "fogli" è una pagina A4.
window.SCHEDA = {
  etichetta: "Che Postura! · Scheda dopo la seduta",
  titolo: "La scheda di NOME",
  problema: "Quadro compatibile con …",
  firma: "Dott. Davide Scuderi · Kinesiologia Studio · Modena · DATA",
  bollino: "Ci rivediamo\ntra N giorni",
  pie: "Che Postura! · La scheda di NOME",

  fogli: [
    [
      { etichetta: "Che cos'è", titolo: "…", schema: "", didascalia: "", colonne: [
        { titolo: "La struttura", testo: "…" },
        { titolo: "Cosa le può succedere", testo: "…" },
        { titolo: "Perché ci mette tempo", testo: "…" }
      ] },
      { etichetta: "I consigli", titolo: "Freddo, caldo e fasciatura", colonne: [
        { tipo: "si", etichetta: "Sì", titolo: "Freddo", punti: ["…"] },
        { tipo: "attesa", etichetta: "Dopo i primi giorni", titolo: "Caldo", punti: ["…"] },
        { tipo: "no", etichetta: "No", titolo: "Fasciatura", punti: ["…"] }
      ], nota: "" }
    ],
    [
      { etichetta: "Il piano di movimento", titolo: "Cosa fare, cosa aspettare, cosa non fare", colonne: [
        { tipo: "si", titolo: "Da subito", punti: [ { cosa: "…", perche: "…" } ] },
        { tipo: "attesa", titolo: "Aspetta", punti: [ { cosa: "…", quando: "dopo N settimane", perche: "…" } ] },
        { tipo: "no", titolo: "Non fare", punti: [ { cosa: "…", perche: "…" } ] }
      ] },
      { etichetta: "I tempi", titolo: "In quanto tempo si recupera",
        intestazione: ["Fase", "Quando, più o meno", "Cosa è normale sentire", "Cosa fai"],
        righe: [ ["Prime giornate\n…", "…", "…", "…"] ],
        nota: "Sono intervalli indicativi, non date certe." }
    ],
    [
      { etichetta: "I trattamenti", titolo: "Quando farti ritrattare, e per quanto",
        intestazione: ["Seduta", "Quando", "Cosa facciamo", "Perché"],
        righe: [ ["Controllo", "Dopo N giorni", "…", "…"] ], nota: "" },
      { etichetta: "Segnali di allarme", titolo: "Quando non aspettare la prossima seduta", colonne: [
        { titolo: "Senti il tuo medico se", punti: ["…"] },
        { tipo: "urgente", titolo: "Pronto soccorso o 112 se", punti: ["…"] }
      ] }
    ]
  ],

  chiusura: {
    titolo: "Come si prosegue",
    punti: ["…"],
    persone: [
      { ruolo: "Valutazione e trattamento", nome: "Dott. Davide Scuderi", riga: "348 151 4382 · Via Capilupi 21, Modena" },
      { ruolo: "Movimento e respiro", nome: "Dott.ssa Morena Anastasi", riga: "371 368 2776 · Morena's Gym" }
    ],
    qr: { img: "../chepostura/qr-che-postura.png", testo: "Che Postura!" }
  },

  tutele: [
    "Questa scheda raccoglie quello che è emerso in seduta: è una valutazione funzionale, non una diagnosi. La diagnosi è di competenza medica.",
    "Le misure posturali sono misure, non diagnosi: la diagnosi è di competenza medica.",
    "Trattamenti e attività motoria non sostituiscono le terapie del medico."
  ]
};
