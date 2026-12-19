# Servizio "assistente" per le proposte

Il gestionale non parla mai direttamente con Anthropic: passa da un piccolo
servizio su Cloudflare (un *Worker*), che controlla che chi chiede sia un
amministratore del gestionale e tiene la chiave API al sicuro.

File: `chepostura-ai.js` (un solo file, da incollare così com'è).

Stato: pubblicato il 19/12/2026 all'indirizzo
`https://chepostura-ai.davidescuderi1981.workers.dev` (già in `config.js`).
Manca solo il segreto `ANTHROPIC_API_KEY`, da inserire a mano nella dashboard
Cloudflare (vedi sotto, punto 3).

## Cosa serve

1. **Chiave API Anthropic**: da https://console.anthropic.com → API Keys →
   Create key. Si vede una volta sola: copiarla subito.
2. **Account Cloudflare** (gratuito): https://dash.cloudflare.com

## Pubblicare il Worker (una volta sola)

1. Cloudflare → **Workers & Pages** → **Create** → **Create Worker** →
   nome `chepostura-ai` → **Deploy**.
2. **Edit code**: cancellare tutto, incollare il contenuto di
   `chepostura-ai.js`, **Deploy**.
3. **Settings** → **Variables and Secrets** → aggiungere:

   | Nome | Tipo | Valore |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | Secret | la chiave Anthropic |
   | `SUPABASE_URL` | Text | `https://prhwszarghqfyxzlplkw.supabase.co` |
   | `SUPABASE_ANON_KEY` | Text | la chiave pubblica (publishable) di Supabase, la stessa di `config.js` |
   | `ALLOWED_ORIGIN` | Text | `https://davidemcb.github.io` |
   | `MODEL` | Text | facoltativo, predefinito `claude-opus-5-5` |

4. Copiare l'indirizzo del Worker (tipo
   `https://chepostura-ai.<account>.workers.dev`) e metterlo in
   `chepostura/config.js` alla voce `aiEndpoint`.

## Costi

Ogni proposta legge tutta la scheda e scrive 5–12 pagine: circa 10–20
centesimi a proposta con il modello predefinito. Si paga ad Anthropic, in
base all'uso, dal credito caricato sulla console.

## Controllo

Dal gestionale, scheda di un cliente → **Prepara la proposta** → **Scrivi la
bozza con l'assistente**. Se `aiEndpoint` è vuoto il gestionale lo dice.
Se il Worker risponde "Non autorizzato", l'utente non è amministratore o il
token è scaduto: uscire e rientrare.
