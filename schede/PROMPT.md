# Prompt per una nuova scheda dopo la seduta

Da incollare in una sessione di Claude sul repository `kinesiologia-studio`, branch di lavoro. Sostituire le parti tra parentesi quadre.

---

Crea una scheda informativa per un paziente, seguendo il modello già pronto in `schede/`.

Leggi prima `schede/LEGGIMI.md`, `schede/_modello.js` e `schede/fabio.js` come esempio compilato.

**Nome di battesimo:** [nome]

**Problematica (la mia ipotesi di lavoro):** [esempio: lesione dei muscoli tra le coste]

**Dove e come:** [esempio: dietro, in alto, tra una costa e l'altra, lontano dalla colonna. Caduta sì/no, da quanti giorni]

**Cosa ho sentito in seduta:** [note libere, anche due righe]

**Visto da un medico?** [sì/no, e cosa ha detto]

**Cosa voglio:**

1. Una scheda semplice in A4, con i colori e la grafica di Che Postura!, in tre pagine come quella di Fabio:
   - che cos'è, con uno schema della zona;
   - i consigli: freddo, caldo, fasciatura (sì, no, quando);
   - il piano di movimento: cosa fare da subito, cosa aspettare e quando, cosa non fare, con il perché in una riga;
   - i tempi di recupero in tabella, a intervalli indicativi;
   - quando farsi ritrattare e per quanto tempo;
   - i segnali per cui sentire il medico o andare al pronto soccorso;
   - contatti e le tre frasi di tutela.
2. Se la mia ipotesi non torna con la zona o con quello che ho sentito, dimmelo subito in due righe e proponi quella giusta. Se serve un controllo medico prima di trattare, dimmelo.
3. Tempi e indicazioni verificati su fonti sanitarie affidabili. Se non concordano, l'intervallo più prudente.
4. Scrittura: seconda persona, parole semplici, "quadro compatibile con" e mai "hai". Nessun farmaco, nessun dosaggio.
5. Privacy: solo il nome di battesimo. File `schede/[nome].js` in minuscolo, senza accenti.
6. Controlla la pagina `schede/?s=[nome]` da computer e da telefono, poi mandami subito il PDF in A4.
7. Fai il commit con messaggio "Scheda informativa: [nome]" e spingi.

Alla fine dimmi in poche righe solo le scelte che hai fatto da solo e che devo confermare.

---

## Prompt breve, per quando ho fretta

> Nuova scheda in `schede/`: segui `schede/PROMPT.md`. Nome: [nome]. Problematica: [ipotesi]. Dove e come: [zona, caduta sì/no, da quanti giorni]. Visto da un medico: [sì/no]. Mandami il PDF e fai il commit.
