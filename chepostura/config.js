/* Collegamento a Supabase. Finche' i due valori sono vuoti l'Area riservata gira
   in versione dimostrativa, con clienti di esempio salvati solo in questo browser.
   Dove trovarli: Supabase > Project Settings > API.
   La "anon public key" e' fatta per stare in una pagina pubblica: la sicurezza la
   fanno le regole del database. La chiave "service_role" NON va mai messa qui. */
window.AREA_CONFIG = {
  supabaseUrl: 'https://prhwszarghqfyxzlplkw.supabase.co',
  supabaseAnonKey: 'sb_publishable_8uL1V43vNuOz-rQr72W6HQ_Y22XBIum',
  /* Indirizzo del servizio che scrive le proposte con l'assistente AI (Cloudflare Worker, vedi worker/).
     Finche' e' vuoto il pulsante "Prepara la proposta" spiega come attivarlo. */
  aiEndpoint: 'https://chepostura-ai.davidescuderi1981.workers.dev'
};
