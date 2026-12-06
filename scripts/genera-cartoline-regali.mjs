// Disegna una cartolina per ogni idea regalo (da pubblicare sui social) e la
// paginetta di condivisione che, aperta dal link, porta dentro l'app proprio
// su quel regalo (?vai=regalo-<id>).
//
// Per ogni regalo nascono, in condividi/:
//   cartoline/regalo-<id>.png           1080x1080, la cartolina per Instagram e Facebook
//   cartoline/regalo-<id>-anteprima.png 1200x630, l'anteprima che i social mostrano sotto il link
//   regalo-<id>.html                    la pagina del link, con l'anteprima, che apre l'app
// e una pagina sola, condividi/regali.html, da cui scaricare le cartoline e
// copiare i link.
//
// Si lancia a mano dopo aver cambiato un regalo in scripts/regali.mjs (e in
// index.html, GIFTS): node scripts/genera-cartoline-regali.mjs
// Con uno o piu' id dopo il comando rifa' solo quelle cartoline (la pagina
// regali.html viene comunque riscritta tutta).
// Un regalo con natale: true (e era: prezzo pieno, pagina: dove porta il link)
// esce con i due nomi e il prezzo barrato; oggi i percorsi di Natale vivono sul sito Che Postura!.
// Servono Playwright (con Chromium) e il pacchetto qrcode; se qrcode non e'
// installato accanto al progetto si puo' indicare dove sta con
// QRCODE_DIR=/cartella/con/node_modules
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { REGALI, SITE } from './regali.mjs';

const require = createRequire(import.meta.url);
function carica(nome) {
  try { return require(nome); } catch (e) {}
  if (process.env.QRCODE_DIR) {
    try { return createRequire(join(process.env.QRCODE_DIR, 'x.js'))(nome); } catch (e) {}
  }
  console.error(`Manca il pacchetto "${nome}": npm install ${nome} (oppure QRCODE_DIR=... se e' altrove).`);
  process.exit(1);
}
const { chromium } = carica('playwright');
const QRCode = carica('qrcode');

const DIR = 'condividi';
const CART = join(DIR, 'cartoline');
mkdirSync(CART, { recursive: true });

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const linkDi = r => `${SITE}${DIR}/regalo-${r.id}.html`;
// dove porta il link: nell'app su quel regalo, oppure alla pagina indicata
const destinazione = r => r.pagina ? `${SITE}${r.pagina}` : `${SITE}?vai=regalo-${r.id}`;
const occhiello = r => r.natale ? 'Regalo di Natale · Che Postura!' : 'Idea regalo';
const studio = r => r.natale ? 'Davide Scuderi e Morena Anastasi · Kinesiologia Studio · Modena' : 'Kinesiologia Studio · Dott. Davide Scuderi · Modena';
// nella banda stretta dell'anteprima il testo deve restare su poche righe, sopra il QR
const occhielloBreve = r => r.natale ? 'Regalo di Natale' : 'Idea regalo';
const studioRighe = r => r.natale ? 'Che Postura!<br>Davide Scuderi<br>Morena Anastasi' : 'Kinesiologia Studio<br>Dott. Davide Scuderi<br>Modena';
const prezzo = r => `<div class="prezzi"><span class="price">${esc(r.p)}</span>${r.era ? `<span class="was">anziché ${esc(r.era)}</span>` : ''}</div>`;
const comeQuadrata = r => r.natale
  ? '<strong>Si regala con un messaggio a Davide.</strong> Inquadra il codice o apri il link: il voucher arriva su WhatsApp, da stampare o mettere sotto l’albero.'
  : '<strong>Si regala online in un minuto.</strong> Inquadra il codice o apri il link: il voucher arriva subito, da stampare o mandare su WhatsApp.';
const comeBreve = r => r.natale
  ? '<strong>Si regala con un messaggio a Davide:</strong> il voucher arriva su WhatsApp.'
  : '<strong>Si regala online in un minuto:</strong> il voucher arriva subito.';
// nella cartolina il link va a capo solo dopo / e -, mai in mezzo a una parola
const linkLeggibile = r => esc(linkDi(r).replace('https://', '')).replace(/([\/-])/g, '$1<wbr>');

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Instrument+Sans:wght@400;500;600;700&display=swap">`;

const FIOCCO = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<rect x="6" y="20" width="36" height="22" rx="3"/><path d="M4 13h40v7H4z"/><path d="M24 13v29"/>
<path d="M24 13c-6 0-11-3-11-7 0-3 3-4 5-3 3 1 5 6 6 10z"/><path d="M24 13c6 0 11-3 11-7 0-3-3-4-5-3-3 1-5 6-6 10z"/></svg>`;

// la stessa grafica dell'app: crema, verde dello studio, oro dei buoni
const STILE = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { background: #F4F3EC; color: #22302B; font-family: 'Instrument Sans', -apple-system, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; }
  .card { position: relative; overflow: hidden; background: #F4F3EC; display: flex; flex-direction: column; }
  .band { background: #2F5D51; color: #F2F7F3; display: flex; align-items: center; justify-content: space-between; }
  .eyebrow { font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #E8B86D; }
  .studio { font-family: 'Fraunces', Georgia, serif; font-weight: 600; letter-spacing: 0.01em; }
  .icon { color: #E8B86D; }
  .prezzi { display: flex; align-items: center; gap: 22px; flex-wrap: wrap; }
  .price { display: inline-block; background: #C98632; color: #26190A; border-radius: 999px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .was { color: #5C6B64; font-weight: 600; text-decoration: line-through; font-variant-numeric: tabular-nums; }
  h1 { font-family: 'Fraunces', Georgia, serif; font-weight: 600; line-height: 1.05; letter-spacing: -0.01em; color: #22302B; }
  .desc { color: #3F4D47; line-height: 1.45; }
  .line { height: 3px; background: #C98632; border-radius: 2px; }
  .foot { display: flex; align-items: center; }
  .qr { background: #fff; border: 3px solid #DDE0D2; border-radius: 18px; display: flex; align-items: center; justify-content: center; flex: 0 0 auto; }
  .qr img { display: block; }
  .how { color: #22302B; line-height: 1.4; }
  .how strong { color: #2F5D51; }
  .link { color: #5C6B64; font-weight: 600; letter-spacing: 0.01em; }
`;

// 1080x1080: la cartolina da pubblicare
function quadrata(r, qr) {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8">${FONTS}<style>${STILE}
  body { width: 1080px; height: 1080px; }
  .card { width: 1080px; height: 1080px; }
  .band { padding: 44px 72px; }
  .band .l { display: flex; align-items: center; gap: 22px; }
  .icon { width: 58px; height: 58px; }
  .eyebrow { font-size: 22px; }
  .studio { font-size: 26px; margin-top: 6px; color: #F2F7F3; }
  .main { flex: 1; padding: 64px 72px 0; display: flex; flex-direction: column; justify-content: center; }
  .price { font-size: 40px; padding: 10px 30px; }
  .was { font-size: 30px; }
  h1 { font-size: 92px; margin-top: 30px; }
  .desc { font-size: 36px; margin-top: 34px; max-width: 920px; }
  .line { width: 120px; margin: 0 72px; }
  .foot { padding: 40px 72px 56px; gap: 40px; }
  .qr { width: 236px; height: 236px; }
  .qr img { width: 196px; height: 196px; }
  .how { font-size: 27px; }
  .link { font-size: 22px; margin-top: 12px; }
  </style><!-- Cloudflare Web Analytics: statistiche di visita anonime, senza cookie -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "41707bf035604efe8dce0b233f7348a5"}'></script>
</head><body><div class="card">
  <div class="band"><div class="l"><span class="icon">${FIOCCO}</span><div><div class="eyebrow">${occhiello(r)}</div><div class="studio">${studio(r)}</div></div></div></div>
  <div class="main">${prezzo(r)}<h1>${esc(r.n)}</h1><p class="desc">${esc(r.d)}</p></div>
  <div class="line"></div>
  <div class="foot"><div class="qr"><img src="${qr}" alt=""></div>
  <div><div class="how">${comeQuadrata(r)}</div><div class="link">${linkLeggibile(r)}</div></div></div>
  </div></body></html>`;
}

// 1200x630: l'anteprima sotto il link, quando lo si incolla su Facebook o WhatsApp
function orizzontale(r, qr) {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8">${FONTS}<style>${STILE}
  body { width: 1200px; height: 630px; }
  .card { width: 1200px; height: 630px; flex-direction: row; }
  .band { flex-direction: column; align-items: flex-start; justify-content: space-between; width: 300px; padding: 44px 36px; }
  .icon { width: 64px; height: 64px; }
  .eyebrow { font-size: 18px; margin-top: 26px; }
  .studio { font-size: 22px; margin-top: 8px; line-height: 1.25; }
  .main { flex: 1; padding: 52px 56px; display: flex; flex-direction: column; justify-content: center; }
  .price { font-size: 30px; padding: 7px 22px; }
  .was { font-size: 22px; }
  h1 { font-size: 64px; margin-top: 22px; }
  .desc { font-size: 26px; margin-top: 22px; }
  .how { font-size: 19px; margin-top: 30px; color: #5C6B64; }
  .qr { width: 170px; height: 170px; align-self: flex-end; margin-top: auto; }
  .qr img { width: 140px; height: 140px; }
  </style><!-- Cloudflare Web Analytics: statistiche di visita anonime, senza cookie -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "41707bf035604efe8dce0b233f7348a5"}'></script>
</head><body><div class="card">
  <div class="band"><div><span class="icon">${FIOCCO}</span><div class="eyebrow">${occhielloBreve(r)}</div><div class="studio">${studioRighe(r)}</div></div><div class="qr"><img src="${qr}" alt=""></div></div>
  <div class="main">${prezzo(r)}<h1>${esc(r.n)}</h1><p class="desc">${esc(r.d)}</p><p class="how">${comeBreve(r)}</p></div>
  </div></body></html>`;
}

// la pagina del link: anteprima per i social, poi dritti nell'app su quel regalo
function paginaLink(r) {
  const url = linkDi(r);
  const dove = destinazione(r);
  const titolo = r.natale ? `${r.n} — regalo di Natale Che Postura! da ${r.p}` : `${r.n} — idea regalo da ${r.p}`;
  const desc = r.natale
    ? `${r.d} ${r.p} anziché ${r.era}. Si regala con un messaggio a Davide: il voucher arriva su WhatsApp. Che Postura!, Davide Scuderi e Morena Anastasi, Kinesiologia Studio, Modena.`
    : `${r.d} Si regala online in un minuto: il voucher arriva subito. Kinesiologia Studio, Dott. Davide Scuderi, Modena.`;
  const img = `${SITE}${DIR}/cartoline/regalo-${r.id}-anteprima.png`;
  return `<!doctype html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(titolo)} — Kinesiologia Studio</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="Kinesiologia Studio — Dott. Davide Scuderi, Modena">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<style>body{font-family:system-ui,sans-serif;background:#F5F1E8;color:#2A2A25;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px;text-align:center}a{color:#2F5D51;font-weight:700}</style>
<!-- Cloudflare Web Analytics: statistiche di visita anonime, senza cookie -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "41707bf035604efe8dce0b233f7348a5"}'></script>
</head>
<body>
<div><h1 style="font-size:22px">${esc(r.n)} · ${esc(r.p)}</h1><p>${esc(r.d)}</p>
<p>Ti sto portando ${r.natale ? 'alla pagina dei regali di Natale' : 'all’app'}… <a href="${dove}">${r.natale ? 'Apri i regali di Natale' : 'Apri Kinesiologia Studio'}</a></p></div>
<script>location.replace(${JSON.stringify(dove)});</script>
</body>
</html>
`;
}

// la pagina per Davide: tutte le cartoline da scaricare e i link da copiare
function paginaRegali() {
  const voci = REGALI.map(r => {
    const url = linkDi(r);
    const testo = r.natale
      ? `🎄 Regalo di Natale Che Postura!: «${r.n}» (${r.p} anziché ${r.era}) — ${r.d}\n\nSi regala con un messaggio a Davide, il voucher arriva su WhatsApp:`
      : `🎁 Idea regalo: «${r.n}» (${r.p}) — ${r.d}\n\nSi regala online in un minuto, il voucher arriva subito:`;
    return `<article class="regalo" id="regalo-${r.id}">
  <img src="cartoline/regalo-${r.id}.png" alt="Cartolina: ${esc(r.n)}" loading="lazy" width="1080" height="1080">
  <div class="corpo">
    <div class="nome">${r.natale ? '🎄 ' : ''}${esc(r.n)} <span class="prezzo">${esc(r.p)}${r.era ? ` <s>${esc(r.era)}</s>` : ''}</span></div>
    <div class="link"><a href="${url}" target="_blank" rel="noopener">${esc(url.replace('https://', ''))}</a></div>
    <div class="azioni">
      <a class="btn primario" href="cartoline/regalo-${r.id}.png" download="regalo-${r.id}.png">Scarica la cartolina</a>
      <button class="btn" data-copia="${esc(url)}">Copia il link</button>
      <a class="btn" href="https://wa.me/?text=${encodeURIComponent(testo + '\n' + url)}" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook</a>
    </div>
  </div>
</article>`;
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Cartoline dei regali — Kinesiologia Studio</title>
  <link rel="icon" href="../icons/icon-192.png" type="image/png">
  ${FONTS}
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Instrument Sans', -apple-system, 'Segoe UI', sans-serif; background: #F4F3EC; color: #22302B; padding: 24px 16px 60px; }
    .wrap { max-width: 560px; margin: 0 auto; }
    h1 { font-family: 'Fraunces', Georgia, serif; font-size: 26px; font-weight: 600; }
    .intro { color: #5C6B64; font-size: 15px; line-height: 1.5; margin-top: 8px; }
    .intro strong { color: #2F5D51; }
    .regalo { scroll-margin-top: 16px; background: #fff; border: 1px solid #DDE0D2; border-radius: 16px; overflow: hidden; margin-top: 22px; box-shadow: 0 2px 10px rgba(34,48,43,0.07); }
    .regalo img { display: block; width: 100%; height: auto; }
    .corpo { padding: 16px; }
    .nome { font-family: 'Fraunces', Georgia, serif; font-size: 20px; font-weight: 600; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .prezzo { font-family: 'Instrument Sans', sans-serif; background: #2F5D51; color: #F2F7F3; border-radius: 999px; padding: 3px 12px; font-size: 13px; font-weight: 700; white-space: nowrap; }
    .prezzo s { opacity: .7; font-weight: 500; }
    .link { font-size: 13px; margin-top: 8px; word-break: break-all; }
    .link a { color: #5C6B64; }
    .azioni { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
    .btn { flex: 1 1 45%; text-align: center; border: 1.5px solid #2F5D51; color: #2F5D51; background: #fff; border-radius: 10px; padding: 11px 10px; font: 600 14px 'Instrument Sans', sans-serif; text-decoration: none; cursor: pointer; }
    .btn.primario { background: #C98632; border-color: #C98632; color: #26190A; }
    .btn.fatto { background: #E2ECE5; }
    .nota { font-size: 13px; color: #5C6B64; margin-top: 26px; line-height: 1.5; }
  </style>
<!-- Cloudflare Web Analytics: statistiche di visita anonime, senza cookie -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "41707bf035604efe8dce0b233f7348a5"}'></script>
</head>
<body>
<div class="wrap">
  <h1>Cartoline dei regali</h1>
  <p class="intro">Una cartolina per ogni idea regalo, pronta per Instagram, Facebook o WhatsApp. <strong>Nel post metti il link del regalo</strong> (o nella bio): chi lo tocca entra nell’app direttamente su quel regalo, con il tasto per regalarlo online. Sulla cartolina c’è anche il QR, per le storie e per chi la vede stampata. I tre percorsi di Natale di Che Postura! hanno le loro cartoline sul <a href="https://davidemcb.github.io/che-postura/regali/cartoline.html">sito Che Postura!</a>.</p>
${voci}
  <p class="nota">Per cambiare un regalo o una cartolina: scripts/regali.mjs e poi <code>node scripts/genera-cartoline-regali.mjs</code>.</p>
</div>
<script>
document.querySelectorAll('[data-copia]').forEach(function (b) {
  b.addEventListener('click', function () {
    var testo = b.dataset.copia;
    var fatto = function () { b.textContent = 'Copiato ✓'; b.classList.add('fatto'); setTimeout(function () { b.textContent = 'Copia il link'; b.classList.remove('fatto'); }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(testo).then(fatto, function () { prompt('Copia il link:', testo); });
    else prompt('Copia il link:', testo);
  });
});
</script>
</body>
</html>
`;
}

const soli = process.argv.slice(2);
const sconosciuti = soli.filter(id => !REGALI.some(r => r.id === id));
if (sconosciuti.length) { console.error(`Regali sconosciuti: ${sconosciuti.join(', ')}. Gli id stanno in scripts/regali.mjs.`); process.exit(1); }
const daFare = soli.length ? REGALI.filter(r => soli.includes(r.id)) : REGALI;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const r of daFare) {
  const qr = await QRCode.toDataURL(linkDi(r), { margin: 0, width: 400, color: { dark: '#22302B', light: '#FFFFFF' } });
  for (const [nome, html, w, h] of [
    [`regalo-${r.id}.png`, quadrata(r, qr), 1080, 1080],
    [`regalo-${r.id}-anteprima.png`, orizzontale(r, qr), 1200, 630]
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(CART, nome), clip: { x: 0, y: 0, width: w, height: h } });
  }
  writeFileSync(join(DIR, `regalo-${r.id}.html`), paginaLink(r));
  console.log(`· ${r.n}: cartolina, anteprima e pagina del link`);
}
await browser.close();
writeFileSync(join(DIR, 'regali.html'), paginaRegali());
console.log(`Fatto: ${daFare.length} cartoline su ${REGALI.length} regali, pagina ${DIR}/regali.html`);
