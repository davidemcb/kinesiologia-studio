// Che Postura · servizio "proposte" su Cloudflare Workers.
// Sta in mezzo tra l'Area riservata e l'API di Anthropic, cosi' la chiave API non finisce mai nel sito.
// Fa tre cose: controlla che chi chiama sia entrato nell'Area riservata come amministratore (token Supabase),
// manda la richiesta a Claude chiedendo una risposta nel formato JSON della proposta, e la rimanda al sito.
//
// Variabili da impostare nel Worker (Settings > Variables and Secrets):
//   ANTHROPIC_API_KEY   (secret)  la chiave API di Anthropic, nell'account di Davide
//   SUPABASE_URL                  es. https://prhwszarghqfyxzlplkw.supabase.co
//   SUPABASE_ANON_KEY             la publishable key, la stessa di config.js
//   ALLOWED_ORIGIN                https://davidemcb.github.io
//   MODEL                (facolt.) claude-opus-5-5
//
// E' un file unico senza librerie, cosi' si incolla com'e' nell'editor del Worker.

const ANTHROPIC = 'https://api.anthropic.com/v1/messages';

export default {
  async fetch(request, env) {
    const cors = corsHeaders(env, request);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json({ error: 'Solo POST' }, 405, cors);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'Manca la chiave API nel Worker (ANTHROPIC_API_KEY).' }, 500, cors);

    // 1. chi chiama deve essere un amministratore dell'Area riservata
    const auth = request.headers.get('Authorization') || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
    if (!token) return json({ error: 'Devi essere entrato nell\'Area riservata.' }, 401, cors);
    const who = await adminUser(env, token);
    if (!who) return json({ error: 'Solo Davide e Morena possono generare proposte.' }, 403, cors);

    // 2. la richiesta: istruzioni, dati del cliente, schema della risposta
    let body;
    try { body = await request.json(); } catch (e) { return json({ error: 'Richiesta non valida.' }, 400, cors); }
    const { system, user, schema, effort } = body || {};
    if (!system || !user || !schema) return json({ error: 'Mancano system, user o schema.' }, 400, cors);
    if (String(system).length + String(user).length > 200000) return json({ error: 'Testo troppo lungo.' }, 413, cors);

    const req = {
      model: env.MODEL || 'claude-opus-5-5',
      max_tokens: 16000,
      system: [{ type: 'text', text: String(system), cache_control: { type: 'ephemeral' } }],
      messages: [{ role: 'user', content: String(user) }],
      output_config: { effort: ['low', 'medium', 'high'].includes(effort) ? effort : 'high', format: { type: 'json_schema', schema } },
      fallbacks: 'default'
    };
    const r = await fetch(ANTHROPIC, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify(req)
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return json({ error: (data.error && data.error.message) || `Errore dall'assistente (${r.status}).` }, 502, cors);
    if (data.stop_reason === 'refusal') return json({ error: 'L\'assistente non ha voluto scrivere questa proposta: ' + ((data.stop_details && data.stop_details.explanation) || 'riprova cambiando le note.') }, 422, cors);
    if (data.stop_reason === 'max_tokens') return json({ error: 'La risposta era troppo lunga ed e\' stata tagliata: riprova chiedendo una proposta piu\' breve.' }, 502, cors);
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    let out;
    try { out = JSON.parse(text); } catch (e) { return json({ error: 'Risposta non leggibile dall\'assistente, riprova.' }, 502, cors); }
    const u = data.usage || {};
    return json({ ok: true, result: out, model: data.model, usage: { input: u.input_tokens, output: u.output_tokens, cache_read: u.cache_read_input_tokens }, by: who.email }, 200, cors);
  }
};

// Token Supabase -> utente -> ruolo nella tabella profiles (le regole del database lasciano leggere solo la propria riga)
async function adminUser(env, token) {
  try {
    const h = { apikey: env.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + token };
    const u = await fetch(env.SUPABASE_URL + '/auth/v1/user', { headers: h });
    if (!u.ok) return null;
    const user = await u.json();
    const p = await fetch(`${env.SUPABASE_URL}/rest/v1/profiles?select=role,full_name&id=eq.${user.id}`, { headers: { ...h, Accept: 'application/json' } });
    if (!p.ok) return null;
    const rows = await p.json();
    return rows[0] && rows[0].role === 'admin' ? { id: user.id, email: user.email, name: rows[0].full_name } : null;
  } catch (e) { return null; }
}

function corsHeaders(env, request) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = !allowed.length || allowed.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin || '*' : allowed[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}
const json = (o, status, h) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...h } });
