// Il catalogo delle idee regalo, lo stesso che l'app mostra nella scheda
// Prenota (index.html, GIFTS). Se cambia un regalo, va cambiato in tutti e
// due i posti e poi rigenerate le cartoline: node scripts/genera-cartoline-regali.mjs
// L'id e' quello che finisce nel link: ?vai=regalo-<id>
// Si possono rigenerare solo alcune cartoline: node scripts/genera-cartoline-regali.mjs natale-percorso ...

export const SITE = 'https://davidemcb.github.io/kinesiologia-studio/';

// I tre percorsi di Natale di Che Postura! (natale.html): si regalano scrivendo
// a Davide, non con il pagamento online, e il link della cartolina porta alla
// pagina di Natale. "era" e' il prezzo pieno, barrato sulla cartolina.
export const REGALI = [
  {
    id: 'natale-primo-passo',
    n: 'Primo passo',
    p: '269 €',
    era: '370 €',
    d: 'Valutazione posturale completa con trattamento con Davide e 3 sedute di movimento con Morena. Per chi si trascina un fastidio e non ha mai capito da dove viene.',
    natale: true,
    pagina: 'natale.html#primo-passo'
  },
  {
    id: 'natale-percorso',
    n: 'Percorso',
    p: '549 €',
    era: '730 €',
    d: '2 trattamenti con Davide, 5 sedute di movimento con Morena, scheda degli esercizi e app con i consigli quotidiani. Per chi vuole risolvere, non solo capire.',
    natale: true,
    pagina: 'natale.html#percorso'
  },
  {
    id: 'natale-percorso-completo',
    n: 'Percorso completo',
    p: '999 €',
    era: '1.540 €',
    d: '4 trattamenti con Davide + 1 in omaggio, 10 sedute con Morena + 1 in omaggio, scheda, app e rivalutazione a tre mesi. Per chi ha un problema di vecchia data.',
    natale: true,
    pagina: 'natale.html#percorso-completo'
  },
  {
    id: 'mezzora-per-te',
    n: 'Mezz’ora per te',
    p: '47 €',
    d: 'Il regalo sicuro: 30 minuti di trattamento mirato. Costa come un mazzo di fiori, se lo ricordano per mesi.',
    sumup: 'https://pay.sumup.com/b2c/Q84C0NZ5'
  },
  {
    id: 'unora-tutta-sua',
    n: 'Un’ora tutta sua',
    p: '90 €',
    d: 'Il trattamento completo: valutazione, test muscolari, trattamento ed esercizi personalizzati. Il regalo di compleanno che nessun altro fa.',
    sumup: 'https://pay.sumup.com/b2c/QQCVILTM'
  },
  {
    id: 'kit-rinascita',
    n: 'Kit Rinascita',
    p: '97 €',
    d: 'Trattamento completo da 60 minuti + il libro «Vestirsi di Sé» di Davide Scuderi: l’esperienza in studio e qualcosa da scartare subito.',
    sumup: 'https://pay.sumup.com/b2c/Q5E5UIKK'
  },
  {
    id: 'benessere-in-due',
    n: 'Benessere in Due',
    p: '87 €',
    d: 'Due trattamenti da 30 minuti per due persone: un’esperienza da condividere con chi vuoi bene.',
    sumup: 'https://pay.sumup.com/b2c/Q235U8U0'
  },
  {
    id: 'percorso-reset',
    n: 'Percorso Reset',
    p: '249 €',
    d: 'Tre trattamenti da 60 minuti per chi si trascina un problema vero. Tre incontri sono il minimo per un cambiamento stabile — ed è onesto dirlo.',
    sumup: 'https://pay.sumup.com/b2c/QKAIRU5H'
  },
  {
    id: 'anno-di-prevenzione',
    n: 'Un Anno di Prevenzione',
    p: '297 €',
    d: 'Quattro check-up, uno a stagione. Il regalo per chi ami e vuoi vedere in piedi a lungo: la sua schiena ha un tagliando per tutto l’anno.',
    sumup: 'https://pay.sumup.com/b2c/Q2N2HO1G'
  },
  {
    id: 'percorso-trasformazione',
    n: 'Percorso Trasformazione',
    p: '399 €',
    d: 'Cinque trattamenti più ri-test finale: il prima e il dopo, misurati. Un trattamento è praticamente in omaggio.',
    sumup: 'https://pay.sumup.com/b2c/QBXFL47P'
  }
];
