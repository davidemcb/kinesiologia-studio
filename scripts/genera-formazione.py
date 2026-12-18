#!/usr/bin/env python3
"""Genera le pagine dei corsi di formazione.

Sorgente dei contenuti: scripts/formazione/corsi.html (un blocco <details class="corso"> per ogni data).
Cosa produce:
  - formazione/corsi/<slug>/index.html   una pagina per ogni corso, con la sua anteprima di condivisione
  - formazione/corsi/<slug>/anteprima.png la scheda che compare quando si condivide il link
  - in formazione/index.html aggiorna il calendario e i reindirizzamenti dei vecchi link (#corso-AAAA-MM-GG)

Per aggiungere o cambiare un corso: modifica scripts/formazione/corsi.html e rilancia
    python3 scripts/genera-formazione.py
Le testimonianze e i video legati a un corso stanno nel dizionario PROVE qui sotto.
"""
import html, os, re, shutil, sys
from pathlib import Path

RADICE = Path(__file__).resolve().parent.parent
FORM = RADICE / 'formazione'
SORGENTE = RADICE / 'scripts' / 'formazione' / 'corsi.html'
BASE = 'https://davidemcb.github.io/kinesiologia-studio/formazione/'
MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
MESI_BREVI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']
VERSIONE_CSS = '4'

# ---------------------------------------------------------------- testimonianze e video, corso per corso
VIDEO_POSTURALE = '''<div class="prova">
      <div class="media"><video controls playsinline preload="none" poster="../../video/posturale-esperienza.jpg" aria-label="Video: l'esperienza di due allieve con il Trattamento Kinesiologico Posturale, 1° livello"><source src="../../video/posturale-esperienza.mp4" type="video/mp4"></video></div>
      <div class="testo">
        <h3>Raccontato da chi l'ha fatto</h3>
        <p class="lead">Due parole a caldo sul Trattamento Kinesiologico Posturale, 1° livello, girate in studio a fine giornata.</p>
        <p>Parole loro, senza copione.</p>
      </div>
    </div>'''
VIDEO_VISCERALE = '''<div class="prova">
      <div class="media"><video controls playsinline preload="none" poster="../../video/viscerale-manovre.jpg" aria-label="Video: le manovre del massaggio viscerale"><source src="../../video/viscerale-manovre.mp4" type="video/mp4"></video></div>
      <div class="testo">
        <h3>Il massaggio viscerale, in un minuto</h3>
        <p class="lead">Le manovre che si vedono nei corsi di Massaggio Viscerale.</p>
        <p>Ascolto e palpazione, calore dei pinda, pressioni lente, lavoro per quadranti, coppette, fianchi e zona lombare.</p>
      </div>
    </div>'''
MESSAGGIO_VISCERALE = '''<div class="prova">
      <div class="media"><img src="../../img/testimonianza-viscerale.jpg" width="640" height="1080" loading="lazy" alt="Conversazione WhatsApp tra un'allieva del corso di Massaggio Viscerale e la persona che ha trattato: «Va molto meglio la pancia, se provo a premere come facevi tu ieri non mi fa più male». «Sei stata brava! Puoi dirlo al tuo insegnante: hai imparato bene»."></div>
      <div class="testo">
        <h3>Finisci il corso e lo metti in pratica: il risultato lo sente subito il tuo cliente</h3>
        <p class="lead">Questo è il messaggio che una persona ha scritto a una mia allieva del corso di Massaggio Viscerale, 1° livello, il giorno dopo essere stata trattata da lei.</p>
        <blockquote>
          <p>«Devo dire che va molto meglio la pancia: se provo a premere come facevi tu ieri non mi fa più male.»</p>
          <p>«Sei stata brava! Puoi dirlo al tuo insegnante: hai imparato bene.»</p>
        </blockquote>
        <p>Il metodo di insegnamento è fatto per questo: già dopo il corso metti in pratica quello che hai imparato e fai ottenere un risultato immediato ai tuoi clienti.</p>
        <p class="nota">Messaggio reale, pubblicato senza nomi.</p>
      </div>
    </div>'''
TESTIMONIANZE_VISCERALE_2 = '''<p class="lead narrow">Tre allieve del Massaggio Viscerale, 2° livello, raccontano il corso con parole loro, a fine giornata.</p>
    <div class="prove-video">
      <video controls playsinline preload="none" poster="../../video/viscerale2-testimonianza-1.jpg" aria-label="Video: la testimonianza di un'allieva del corso di Massaggio Viscerale, 2° livello (1 di 3)"><source src="../../video/viscerale2-testimonianza-1.mp4" type="video/mp4"></video>
      <video controls playsinline preload="none" poster="../../video/viscerale2-testimonianza-2.jpg" aria-label="Video: la testimonianza di un'allieva del corso di Massaggio Viscerale, 2° livello (2 di 3)"><source src="../../video/viscerale2-testimonianza-2.mp4" type="video/mp4"></video>
      <video controls playsinline preload="none" poster="../../video/viscerale2-testimonianza-3.jpg" aria-label="Video: la testimonianza di un'allieva del corso di Massaggio Viscerale, 2° livello (3 di 3)"><source src="../../video/viscerale2-testimonianza-3.mp4" type="video/mp4"></video>
    </div>'''
# chiave: id del corso (corso-AAAA-MM-GG) -> (titolo della sezione, [blocchi])
PROVE = {
    'corso-2026-10-17': ('Chi ha fatto questo corso', [VIDEO_POSTURALE]),
    'corso-2027-05-29': ('Chi ha fatto questo corso', [MESSAGGIO_VISCERALE, VIDEO_VISCERALE]),
    'corso-2026-12-12': ('Chi ha fatto questo corso', [TESTIMONIANZE_VISCERALE_2, VIDEO_VISCERALE]),
    'corso-2027-07-24': ('Chi ha fatto questo corso', [TESTIMONIANZE_VISCERALE_2, VIDEO_VISCERALE]),
}

ICO_INDIETRO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
ICO_COND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:1.1rem;height:1.1rem"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>'


def e(s):
    return html.escape(s, quote=True)


def slug(s):
    s = s.lower().replace('°', '').replace('&', 'e')
    for a, b in (('à', 'a'), ('è', 'e'), ('é', 'e'), ('ì', 'i'), ('ò', 'o'), ('ù', 'u')):
        s = s.replace(a, b)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def data_lunga(ini, fin):
    ya, ma, ga = map(int, ini.split('-'))
    yb, mb, gb = map(int, fin.split('-'))
    if ini == fin:
        return f'{ga} {MESI[ma - 1]} {ya}'
    if ma == mb:
        return f'{ga}–{gb} {MESI[mb - 1]} {yb}'
    return f'{ga} {MESI[ma - 1]} – {gb} {MESI[mb - 1]} {yb}'


def data_breve(ini, fin):
    ya, ma, ga = map(int, ini.split('-'))
    yb, mb, gb = map(int, fin.split('-'))
    if ini == fin:
        return f'{ga} {MESI_BREVI[ma - 1]} {ya}'
    return f'{ga}–{gb} {MESI_BREVI[mb - 1]} {yb}'


def leggi_corsi():
    testo = SORGENTE.read_text(encoding='utf-8')
    corsi = []
    for m in re.finditer(r'<details class="corso" id="([^"]+)" data-tipo="([^"]+)" data-inizio="([^"]+)" data-fine="([^"]+)" data-nome="([^"]+)" data-livello="([^"]+)" data-giorni="([^"]+)"([^>]*)>(.*?)</details>', testo, re.S):
        cid, tipo, ini, fin, nome, livello, giorni, extra, corpo = m.groups()
        nome = html.unescape(nome)
        titolo = html.unescape(re.search(r'<div class="titolo"><h3>(.*?)</h3>', corpo, re.S).group(1))
        dett = re.search(r'<div class="dettaglio"><div class="dettaglio-grid">(.*)</div></div>', corpo, re.S).group(1)
        dett = re.sub(r'\s*<div class="cta">.*?</div>\n', '\n', dett, flags=re.S)
        primo = re.search(r'<h4>Di cosa si tratta</h4>\s*<p>(.*?)</p>', dett, re.S)
        descr = html.unescape(re.sub(r'<[^>]+>', '', primo.group(1))) if primo else ''
        if len(descr) > 190:
            descr = descr[:190].rsplit(' ', 1)[0].rstrip(',;:') + '…'
        ref = re.search(r'data-referente="([^"]+)"', extra)
        tel = re.search(r'data-tel="([^"]+)"', extra)
        mese = MESI[int(ini[5:7]) - 1]
        corsi.append(dict(id=cid, tipo=tipo, ini=ini, fin=fin, nome=nome, livello=livello, giorni=giorni, titolo=titolo,
                          dettaglio=dett.strip('\n'), descr=descr, referente=ref.group(1) if ref else '', tel=tel.group(1) if tel else '',
                          famiglia=tipo if tipo != 'altri' else slug(titolo),
                          slug=f'{slug(nome)}-{mese}-{ini[:4]}'))
    corsi.sort(key=lambda c: c['ini'])
    assert len({c['slug'] for c in corsi}) == len(corsi), 'due corsi con lo stesso indirizzo'
    return corsi


# ---------------------------------------------------------------- anteprima per la condivisione (1200x630)
def anteprima(c, dest):
    from PIL import Image, ImageDraw, ImageFont
    cart = Path(__file__).resolve().parent / 'formazione'
    F = lambda nome, px: ImageFont.truetype(str(cart / nome), px)
    serif, sans6, sans4 = 'fraunces-latin-600-normal.ttf', 'instrument-sans-latin-600-normal.ttf', 'instrument-sans-latin-400-normal.ttf'
    W, H, M = 1200, 630, 70
    img = Image.new('RGB', (W, H), '#1A2622')
    # alone morbido in alto a destra
    alone = Image.new('RGB', (W, H), '#1A2622')
    da = ImageDraw.Draw(alone)
    for r, col in ((520, '#1F2F2A'), (400, '#243832'), (280, '#2A423A')):
        da.ellipse((W - 180 - r, -160 - r + 200, W - 180 + r, -160 + r + 200), fill=col)
    from PIL import ImageFilter
    img = alone.filter(ImageFilter.GaussianBlur(60))
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 14, H), fill='#C98632')
    d.text((M, 62), 'FORMAZIONE PROFESSIONALE  ·  METODO DAVIDE SCUDERI', font=F(sans6, 25), fill='#9CCDBB')

    # titolo: fino a 3 righe, corpo che si adatta
    def righe(testo, font, larg):
        out, cur = [], ''
        for p in testo.split():
            prova = (cur + ' ' + p).strip()
            if d.textlength(prova, font=font) <= larg:
                cur = prova
            else:
                out.append(cur); cur = p
        out.append(cur)
        return out
    for px in (84, 76, 68, 60, 54):
        f = F(serif, px)
        rr = righe(c['titolo'], f, W - 2 * M)
        if len(rr) <= 2:
            break
    y = 128
    for r in rr:
        d.text((M, y), r, font=f, fill='#F7FAF6'); y += int(px * 1.12)
    y += 14
    d.text((M, y), data_lunga(c['ini'], c['fin']), font=F(serif, 64), fill='#DFA24C')
    y += 104
    # pillole
    x = M
    fp = F(sans6, 28)
    giorni = '1 giornata' if c['giorni'] == '1' else '2 giornate'
    for i, t in enumerate((c['livello'], giorni, 'Modena', 'max 10 allievi')):
        w = d.textlength(t, font=fp) + 44
        if i == 0:
            d.rounded_rectangle((x, y, x + w, y + 54), 27, fill='#C98632')
            d.text((x + 22, y + 9), t, font=fp, fill='#26190A')
        else:
            d.rounded_rectangle((x, y, x + w, y + 54), 27, outline='#5C6B64', width=2)
            d.text((x + 22, y + 9), t, font=fp, fill='#EEF2EC')
        x += w + 14
    d.text((M, H - 86), 'Programma e pre-iscrizione senza acconto  ·  Dott. Davide Scuderi', font=F(sans4, 27), fill='#AEBBB3')
    img.save(dest)


# ---------------------------------------------------------------- pagina del corso
def pagina(c, corsi):
    url = f"{BASE}corsi/{c['slug']}/"
    quando = data_lunga(c['ini'], c['fin'])
    giorni = '1 giornata' if c['giorni'] == '1' else '2 giornate'
    titolo_pagina = f"{c['nome']} · {quando} · Modena"
    og_descr = f"{quando}, Modena · {c['livello']} · {giorni} · massimo 10 allievi. {c['descr']}"
    altre = [o for o in corsi if o['famiglia'] == c['famiglia'] and o['id'] != c['id']]
    prove = PROVE.get(c['id'])

    sez_prove = ''
    if prove:
        sez_prove = f'''
<section class="prove-corso" id="testimonianze">
  <div class="wrap">
    <p class="eyebrow">{e(c['nome'])}</p>
    <h2>{e(prove[0])}</h2>
    {(chr(10) + '    ').join(prove[1])}
  </div>
</section>
'''
    sez_altre = ''
    if altre:
        voci = ''.join(f'<li><a href="../{o["slug"]}/" data-fine="{o["fin"]}">{data_breve(o["ini"], o["fin"])} · {e(o["livello"]) if o["titolo"] == c["titolo"] else e(o["nome"])}</a></li>' for o in altre)
        sez_altre = f'''
<section class="altre">
  <div class="wrap">
    <p class="eyebrow">Altre date e livelli</p>
    <h2>{e(c['titolo'] if all(o['titolo'] == c['titolo'] for o in altre) else 'Dello stesso percorso')}</h2>
    <ul class="prog-date">{voci}</ul>
  </div>
</section>
'''
    attr_extra = (f' data-referente="{e(c["referente"])}"' if c['referente'] else '') + (f' data-tel="{e(c["tel"])}"' if c['tel'] else '')
    return f'''<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#2F5D51">
<title>{e(titolo_pagina)} — Formazione Metodo Davide Scuderi</title>
<meta name="description" content="{e(og_descr)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Formazione Professionale · Metodo Davide Scuderi">
<meta property="og:title" content="{e(c['nome'])} · {e(quando)}">
<meta property="og:description" content="{e(og_descr)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{url}anteprima.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="it_IT">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../../../icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="../../../icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Instrument+Sans:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="../../formazione.css?v={VERSIONE_CSS}">
<!-- Cloudflare Web Analytics: statistiche di visita anonime, senza cookie -->
<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "41707bf035604efe8dce0b233f7348a5"}}'></script>
</head>
<body id="corso" data-id="{c['id']}" data-inizio="{c['ini']}" data-fine="{c['fin']}" data-nome="{e(c['nome'])}" data-url="{url}"{attr_extra}>

<header class="top scheda-top">
  <div class="wrap">
    <a class="indietro" href="../../#corsi">{ICO_INDIETRO} Tutti i corsi</a>
    <a class="logo" href="../../">Formazione Professionale<small>Metodo Davide Scuderi</small></a>
  </div>
</header>

<main>

<section class="hero scheda-hero">
  <div class="wrap">
    <p class="eyebrow">Corso di formazione · Metodo Davide Scuderi</p>
    <h1>{e(c['titolo'])}</h1>
    <p class="quando">{e(quando)}</p>
    <p class="dati"><span class="liv">{e(c['livello'])}</span><span>{giorni}</span><span>Modena, via Capilupi 21</span><span>Max 10 allievi</span></p>
    <div class="azioni">
      <a class="btn btn-primario pre" href="#">Pre-iscriviti su WhatsApp</a>
      <a class="btn btn-secondario info" href="#">Chiedi info e prezzo</a>
      <button type="button" class="btn btn-secondario condividi-btn">{ICO_COND} Condividi</button>
    </div>
  </div>
</section>

<section class="scheda-corpo">
  <div class="wrap dettaglio">
    <div class="dettaglio-grid">
{c['dettaglio']}
    </div>
  </div>
</section>
{sez_prove}{sez_altre}
<section id="iscrizione">
  <div class="wrap">
    <div class="box-contatti" style="margin-top:0">
      <div>
        <h3>Prenota il tuo posto</h3>
        <p>La pre-iscrizione è gratuita e senza acconto: ti garantisce la priorità sui 10 posti. L'acconto viene chiesto solo alla conferma, circa 40 giorni prima del corso. Ti rispondo personalmente con prezzo, orari e tutti i dettagli.</p>
        <p class="mini">{e(c['nome'])} · {e(quando)} · Via Capilupi 21, Modena</p>
      </div>
      <div class="azioni">
        <a class="btn btn-primario pre" href="#">Pre-iscriviti su WhatsApp</a>
        <a class="btn btn-secondario info" href="#">Chiedi info e prezzo</a>
      </div>
    </div>
    <div class="condividi-blocco">
      <p class="eyebrow" style="margin-bottom:0">Conosci qualcuno a cui può interessare?</p>
      <div class="condividi" id="condividi"></div>
    </div>
    <div class="fine-scheda">
      <a class="btn btn-brand" href="../../#corsi">{ICO_INDIETRO} Torna a tutti i corsi</a>
      <a class="btn btn-secondario" href="../../#calendario">Calendario</a>
      <a class="btn btn-secondario" href="../../#metodo">Il metodo</a>
    </div>
  </div>
</section>

</main>

<footer class="piede">
  <div class="wrap">
    <p><strong style="color:#F7FAF6">Formazione Professionale · Metodo Davide Scuderi</strong></p>
    <p>Corsi a Modena, Via Capilupi 21</p>
    <p style="margin-top:1rem"><strong style="color:#F7FAF6">Docente e iscrizioni: Dott. Davide Scuderi</strong></p>
    <p>Massoterapista · Chinesiologo · Naturopata · Kinesiologo · Professionista dal 2003</p>
    <p><a href="https://wa.me/393481514382" target="_blank" rel="noopener">WhatsApp 348 151 4382</a> · <a href="tel:+393481514382">chiama</a> · <a href="mailto:infokinesiologia@gmail.com">infokinesiologia@gmail.com</a></p>
    <p style="margin-top:1rem"><a href="../../">Tutti i corsi</a> · <a href="https://kinesiologiastudio.it" target="_blank" rel="noopener">kinesiologiastudio.it</a> · <a href="../../../privacy.html">Privacy</a></p>
    <p class="disclaimer">I corsi sono rivolti a operatori del benessere e professionisti del movimento e della salute. Le tecniche insegnate non sostituiscono diagnosi, cure o terapie mediche: insegno sempre a riconoscere quando una persona va inviata al medico.</p>
  </div>
</footer>

<div class="barra tre" aria-label="Azioni rapide">
  <a class="btn btn-secondario stretto" href="../../#corsi">{ICO_INDIETRO} Corsi</a>
  <a class="btn btn-primario pre" href="#">Pre-iscriviti</a>
  <button type="button" class="btn btn-secondario stretto condividi-btn">{ICO_COND}</button>
</div>

<script src="../../corso.js?v={VERSIONE_CSS}"></script>
</body>
</html>
'''


# ---------------------------------------------------------------- calendario dentro formazione/index.html
def aggiorna_indice(corsi):
    p = FORM / 'index.html'
    t = p.read_text(encoding='utf-8')
    righe = []
    for c in corsi:
        giorni = '1 giornata' if c['giorni'] == '1' else '2 giornate'
        righe.append(f'      <li data-id="{c["id"]}" data-inizio="{c["ini"]}" data-fine="{c["fin"]}" data-nome="{e(c["nome"])}" data-url="{BASE}corsi/{c["slug"]}/">'
                     f'<a href="corsi/{c["slug"]}/"><span class="data">{data_breve(c["ini"], c["fin"])}</span><span class="nome">{e(c["titolo"])}</span>'
                     f'<span class="liv-el">{e(c["livello"])} · {giorni}</span></a></li>')
    mappa = ',\n'.join(f"    '{c['id']}':'{c['slug']}'" for c in corsi)

    def tra(t, nome, nuovo):
        a, b = f'<!-- {nome}:inizio -->', f'<!-- {nome}:fine -->'
        assert a in t and b in t, f'manca il segnaposto {nome} in formazione/index.html'
        return t[:t.index(a) + len(a)] + '\n' + nuovo + '\n      ' + t[t.index(b):]
    t = tra(t, 'CALENDARIO', '\n'.join(righe))
    a, b = '/* VECCHI-LINK:inizio */', '/* VECCHI-LINK:fine */'
    assert a in t and b in t
    t = t[:t.index(a) + len(a)] + '\n' + mappa + '\n  ' + t[t.index(b):]
    # i link ai corsi scritti a mano come data-corso="corso-AAAA-MM-GG" prendono l'indirizzo giusto
    per_id = {c['id']: c for c in corsi}
    def link(m):
        c = per_id[m.group(1)]
        return f'href="corsi/{c["slug"]}/" data-corso="{c["id"]}" data-fine="{c["fin"]}"'
    t = re.sub(r'href="[^"]*" data-corso="([^"]+)"(?: data-fine="[^"]*")?', link, t)
    p.write_text(t, encoding='utf-8')


def main():
    corsi = leggi_corsi()
    cart = FORM / 'corsi'
    if cart.exists():
        shutil.rmtree(cart)
    for c in corsi:
        d = cart / c['slug']
        d.mkdir(parents=True)
        (d / 'index.html').write_text(pagina(c, corsi), encoding='utf-8')
        anteprima(c, d / 'anteprima.png')
        print('·', c['ini'], c['slug'])
    aggiorna_indice(corsi)
    print(len(corsi), 'corsi generati')


if __name__ == '__main__':
    main()
