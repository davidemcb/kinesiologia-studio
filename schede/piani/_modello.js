// Modello di una scheda di allenamento. Copia questo file come piani/<nome>.js (nome in minuscolo, senza accenti)
// e apri schede/?p=<nome>. Solo il nome di battesimo: mai cognome, età, farmaci, diagnosi o referti.
// Nei testi si può usare **grassetto**. In "serie" un a capo separa destra e sinistra.
window.SCHEDA = {
  nome: 'Nome',
  ruolo: 'Allieva',                 // oppure 'Allievo'
  data: 'gg/mm/aaaa',
  durata: '15–30 minuti',           // durata dei moduli, può mancare
  autore: 'Dott.ssa Morena Anastasi', // chi firma la scheda (in testa e in piè di pagina)
  // nota: 'frase finale al posto di quella predefinita sull\'attività motoria che non sostituisce le terapie del medico'
  sottotitolo: 'Programma di lavoro personalizzato',
  titolo: 'Scheda di Allenamento e Riequilibrio Posturale',

  // Riquadro in cima: le regole che valgono per tutta la scheda. Ogni voce ha un titolo in grassetto e un testo.
  regole: [
    { t: 'Regole guida del percorso:', testo: 'come va eseguito ogni movimento, respiro, attenzioni personali.' },
    { t: 'Piccola accortezza:', testo: 'un avviso utile per questa persona.' }
  ],

  // Le sezioni vengono numerate da sole. Ogni sezione ha un titolo, un'introduzione in corsivo e uno o più blocchi (tabelle).
  sezioni: [
    {
      titolo: 'Routine di avviamento (5 Minuti)',
      intro: [{ t: 'Obiettivo:', testo: 'a cosa serve questa parte.' }],
      blocchi: [
        {
          // Con tre colonne la tabella non ha la colonna delle serie.
          colonne: ['Fase', 'Esecuzione e Ascolto Corporeo', 'Respiro e Accortezze'],
          righe: [
            { nome: 'Nome della fase', esecuzione: 'Cosa fare.', respiro: 'Come respirare.' }
          ]
        }
      ]
    },
    {
      titolo: 'Blocchi a Corpo Libero ed Elastici (Casa / Studio)',
      intro: [
        { t: 'Attrezzatura richiesta:', testo: 'tappetino, elastici…' },
        { t: 'Come organizzare i blocchi:', testo: 'un blocco al giorno, oppure due nei giorni con più energia.' }
      ],
      blocchi: [
        {
          titolo: 'Blocco A – Nome del blocco (15–18 min)',
          // colonne: se mancano, valgono 'Esercizio e Attrezzo', 'Esecuzione Pratica', 'Respirazione', 'Serie / Reps'
          righe: [
            { nome: '1. Nome esercizio', attrezzo: 'Attrezzo', esecuzione: 'Posizione e movimento.', respiro: 'Inspira …; espira … (sforzo).', serie: '3 x 10 dx\n3 x 12 sx' }
          ]
        }
      ]
    }
  ],

  // Riquadro finale, facoltativo (stesso aspetto delle regole in cima).
  chiusura: []
};
