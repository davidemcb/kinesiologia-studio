// Che Postura · analisi del movimento dai video.
// Calcoli condivisi tra movimento.html (ripresa e analisi) e index.html (scheda del cliente e area del cliente):
// dai punti del corpo riconosciuti in ogni fotogramma ricava angoli, simmetrie e un riepilogo leggibile.
// Sono misure e indizi, non diagnosi.
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r1 = x => Math.round(x * 10) / 10;

  // Tipi di prova: cosa guardare per prima cosa
  const TESTS = {
    squat: { name: 'Squat', hint: 'Di fronte o di lato, tre o quattro ripetizioni lente, tutto il corpo nell\'inquadratura.', first: ['knee', 'knee_diff', 'trunk', 'valgus', 'pelvis'] },
    cammino: { name: 'Camminata', hint: 'Di fronte o da dietro mentre si avvicina e si allontana, almeno sei passi.', first: ['pelvis', 'shoulders', 'trunk', 'knee', 'knee_diff'] },
    flessione: { name: 'Flessione in avanti', hint: 'Di lato, piega in avanti lentamente e torna su, due volte.', first: ['trunk', 'hip', 'hip_diff', 'knee'] },
    monopodalico: { name: 'Equilibrio su una gamba', hint: 'Di fronte, dieci secondi per gamba.', first: ['pelvis', 'trunk', 'valgus', 'shoulders'] },
    altro: { name: 'Altro movimento', hint: 'Riprendi tutto il corpo, telefono fermo, luce davanti alla persona.', first: ['trunk', 'pelvis', 'knee', 'knee_diff', 'hip', 'valgus', 'shoulders'] }
  };

  // Indici dei punti del corpo (MediaPipe Pose): sinistra e destra sono quelle della persona
  const P = { nose: 0, ls: 11, rs: 12, lh: 23, rh: 24, lk: 25, rk: 26, la: 27, ra: 28 };

  // Angolo in gradi nel vertice b, tra i segmenti b-a e b-c
  function angle(a, b, c) {
    const v1 = [a[0] - b[0], a[1] - b[1]], v2 = [c[0] - b[0], c[1] - b[1]];
    const d = Math.hypot(...v1) * Math.hypot(...v2);
    if (!d) return null;
    return Math.acos(Math.max(-1, Math.min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / d))) * 180 / Math.PI;
  }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

  // Misure di un fotogramma. lm = 33 punti {x, y, visibility} normalizzati; aspect = larghezza/altezza del video
  function frameMetrics(lm, aspect) {
    const ok = i => lm[i] && (lm[i].visibility == null || lm[i].visibility >= 0.5);
    const pt = i => [lm[i].x * aspect, lm[i].y];
    const need = [P.ls, P.rs, P.lh, P.rh, P.lk, P.rk, P.la, P.ra];
    if (!need.every(ok)) return null;
    const ls = pt(P.ls), rs = pt(P.rs), lh = pt(P.lh), rh = pt(P.rh), lk = pt(P.lk), rk = pt(P.rk), la = pt(P.la), ra = pt(P.ra);
    const sm = mid(ls, rs), hm = mid(lh, rh);
    // tronco rispetto alla verticale (gradi, con segno: positivo = tronco spostato verso destra dell'immagine)
    const trunk = Math.atan2(sm[0] - hm[0], hm[1] - sm[1]) * 180 / Math.PI;
    // bacino e spalle rispetto all'orizzontale (positivo = lato destro della persona più basso nell'immagine)
    const tilt = (l, r) => Math.atan2(r[1] - l[1], Math.abs(l[0] - r[0]) || 1e-6) * 180 / Math.PI;
    const legL = Math.hypot(lh[0] - la[0], lh[1] - la[1]) || 1e-6, legR = Math.hypot(rh[0] - ra[0], rh[1] - ra[1]) || 1e-6;
    // ginocchio rispetto alla linea anca-caviglia, in % della lunghezza della gamba; positivo = verso l'interno (valgo), in vista frontale
    const dev = (h, k, a, leg, inward) => {
      const t = ((k[0] - h[0]) * (a[0] - h[0]) + (k[1] - h[1]) * (a[1] - h[1])) / (leg * leg);
      const px = h[0] + (a[0] - h[0]) * t;
      return (k[0] - px) * inward / leg * 100;
    };
    const inL = Math.sign(hm[0] - lh[0]) || 1, inR = Math.sign(hm[0] - rh[0]) || -1;
    // di fronte le spalle sono larghe rispetto al tronco, di lato quasi sovrapposte
    const front = Math.abs(ls[0] - rs[0]) / (Math.hypot(sm[0] - hm[0], sm[1] - hm[1]) || 1e-6);
    return {
      front,
      kneeL: 180 - angle(lh, lk, la), kneeR: 180 - angle(rh, rk, ra),
      hipL: 180 - angle(ls, lh, lk), hipR: 180 - angle(rs, rh, rk),
      trunk, pelvis: tilt(lh, rh), shoulders: tilt(ls, rs),
      valgusL: dev(lh, lk, la, legL, inL), valgusR: dev(rh, rk, ra, legR, inR)
    };
  }

  // Da tutti i fotogrammi al riepilogo. samples = [{t, lm}] con t in secondi
  function analyze(samples, aspect, test) {
    const rows = [];
    for (const s of samples) { const m = s.lm ? frameMetrics(s.lm, aspect) : null; if (m) rows.push({ t: s.t, ...m }); }
    const valid = samples.length ? rows.length / samples.length : 0;
    if (rows.length < 5) return { ok: false, valid, reason: 'La persona non si vede abbastanza: serve tutto il corpo nell\'inquadratura, con buona luce.' };
    const col = k => rows.map(r => r[k]);
    const max = a => Math.max(...a), min = a => Math.min(...a), mean = a => a.reduce((t, x) => t + x, 0) / a.length;
    const maxAbs = a => a.reduce((b, x) => (Math.abs(x) > Math.abs(b) ? x : b), 0);
    const sm = {};
    sm.kneeL = max(col('kneeL')); sm.kneeR = max(col('kneeR')); sm.knee_diff = sm.kneeL - sm.kneeR;
    sm.hipL = max(col('hipL')); sm.hipR = max(col('hipR')); sm.hip_diff = sm.hipL - sm.hipR;
    sm.trunk_max = maxAbs(col('trunk')); sm.trunk_mean = mean(col('trunk'));
    sm.pelvis_max = maxAbs(col('pelvis')); sm.pelvis_mean = mean(col('pelvis')); sm.pelvis_range = max(col('pelvis')) - min(col('pelvis'));
    sm.shoulders_max = maxAbs(col('shoulders')); sm.shoulders_mean = mean(col('shoulders'));
    sm.valgusL = max(col('valgusL')); sm.valgusR = max(col('valgusR'));
    const view = mean(col('front')) > 0.45 ? 'fronte' : 'lato';
    // serie per il grafico, al massimo 240 punti
    const step = Math.max(1, Math.ceil(rows.length / 240));
    const series = rows.filter((_, i) => i % step === 0).map(r => ({ t: r1(r.t), kneeL: r1(r.kneeL), kneeR: r1(r.kneeR), trunk: r1(r.trunk), pelvis: r1(r.pelvis) }));
    return { ok: true, view, valid: Math.round(valid * 100) / 100, duration: r1(rows[rows.length - 1].t), frames: rows.length, test: TESTS[test] ? test : 'altro', summary: Object.fromEntries(Object.entries(sm).map(([k, v]) => [k, r1(v)])), series };
  }

  const side = v => (v > 0 ? 'destro' : 'sinistro');
  const lower = v => (v > 0 ? 'destra' : 'sinistra');
  // Righe del riepilogo: [titolo, valore, nota, livello]  livello: '' | 'note' | 'flag'
  const lowerOrPari = v => (Math.abs(v) < 1 ? 'pari' : lower(v) + ' più bassa');
  function rowsFor(a) {
    const s = a.summary, R = {}, lato = a.view === 'lato';
    const NA = (n) => [n, '—', 'Non si misura in una ripresa di lato: serve il video di fronte.', ''];
    R.knee = ['Flessione massima del ginocchio', `sx ${s.kneeL}° · dx ${s.kneeR}°`, 'Quanto si piega il ginocchio nel punto piu\' basso.', ''];
    const kd = Math.abs(s.knee_diff);
    R.knee_diff = ['Differenza tra i due ginocchi', `${r1(kd)}°`, kd >= 10 ? `Il ginocchio ${s.knee_diff > 0 ? 'sinistro' : 'destro'} si piega di più: da guardare.` : kd >= 5 ? 'Piccola differenza, nella norma.' : 'Simmetrico.', kd >= 10 ? 'flag' : kd >= 5 ? 'note' : ''];
    R.hip = ['Flessione massima dell\'anca', `sx ${s.hipL}° · dx ${s.hipR}°`, 'Quanto si chiude l\'anca.', ''];
    const hd = Math.abs(s.hip_diff);
    R.hip_diff = ['Differenza tra le due anche', `${r1(hd)}°`, hd >= 10 ? `L'anca ${s.hip_diff > 0 ? 'sinistra' : 'destra'} lavora di più.` : 'Simmetrico.', hd >= 10 ? 'flag' : hd >= 5 ? 'note' : ''];
    const tm = Math.abs(s.trunk_max);
    R.trunk = ['Inclinazione massima del tronco', `${r1(tm)}°`, lato ? 'Flessione in avanti rispetto alla verticale.' : 'Sbandamento laterale rispetto alla verticale.' + (tm >= 8 ? ' Il tronco compensa molto: da guardare.' : ''), !lato && tm >= 8 ? 'flag' : ''];
    if (lato) { R.pelvis = NA('Inclinazione del bacino'); R.shoulders = NA('Inclinazione delle spalle'); R.valgus = NA('Ginocchio verso l\'interno'); return R; }
    const pm = Math.abs(s.pelvis_max);
    R.pelvis = ['Inclinazione del bacino', `fino a ${r1(pm)}° · in media ${r1(Math.abs(s.pelvis_mean))}° (${lowerOrPari(s.pelvis_mean)})`, pm >= 8 ? 'Il bacino cede molto da un lato: da guardare.' : pm >= 4 ? 'Oscillazione da tenere d\'occhio.' : 'Bacino stabile.', pm >= 8 ? 'flag' : pm >= 4 ? 'note' : ''];
    const shm = Math.abs(s.shoulders_max);
    R.shoulders = ['Inclinazione delle spalle', `fino a ${r1(shm)}° (${lowerOrPari(s.shoulders_mean)})`, shm >= 8 ? 'Le spalle compensano molto.' : 'Nella norma.', shm >= 8 ? 'flag' : shm >= 4 ? 'note' : ''];
    const vg = Math.max(s.valgusL, s.valgusR);
    R.valgus = ['Ginocchio verso l\'interno', `sx ${s.valgusL}% · dx ${s.valgusR}%`, vg >= 10 ? `Il ginocchio ${s.valgusL >= s.valgusR ? 'sinistro' : 'destro'} cede verso l'interno (valgo dinamico): da guardare. Vale per le riprese di fronte.` : 'Allineamento buono (vale per le riprese di fronte).', vg >= 10 ? 'flag' : vg >= 6 ? 'note' : ''];
    return R;
  }
  function tableHtml(a) {
    if (!a || !a.ok) return `<p class="empty">${esc(a && a.reason || 'Analisi non disponibile.')}</p>`;
    const R = rowsFor(a), t = TESTS[a.test] || TESTS.altro;
    const order = [...t.first, ...Object.keys(R).filter(k => !t.first.includes(k))];
    return `<div class="tablewrap"><table><thead><tr><th>Cosa misuriamo</th><th>Valore</th><th>Lettura</th></tr></thead><tbody>${order.map(k => { const [n, v, note, lv] = R[k]; return `<tr class="${lv}"><td>${esc(n)}</td><td><b>${esc(v)}</b></td><td>${lv === 'flag' ? '⚑ ' : ''}${esc(note)}</td></tr>`; }).join('')}</tbody></table></div>
      <p class="hint">Ripresa ${a.view === 'lato' ? 'di lato' : 'di fronte'} · ${esc(a.frames)} fotogrammi analizzati su ${esc(a.duration)} secondi, persona riconosciuta nel ${Math.round(a.valid * 100)}% delle immagini. Sono misure e indizi, non diagnosi.</p>`;
  }
  // Frase breve per l'elenco nella scheda
  function oneLine(a) {
    if (!a || !a.ok) return 'Analisi non riuscita';
    const R = rowsFor(a), flags = Object.values(R).filter(r => r[3] === 'flag').map(r => r[0].toLowerCase());
    const s = a.summary;
    return `${a.view === 'lato' ? 'Di lato' : 'Di fronte'} · ginocchia sx ${s.kneeL}° · dx ${s.kneeR}°, tronco fino a ${r1(Math.abs(s.trunk_max))}°` + (a.view === 'lato' ? '' : `, bacino fino a ${r1(Math.abs(s.pelvis_max))}°`) + (flags.length ? ` · da guardare: ${flags.join(', ')}` : '');
  }
  // Grafico SVG: ginocchia e tronco nel tempo
  function chartSvg(a) {
    if (!a || !a.ok || !a.series || a.series.length < 2) return '';
    const W = 640, H = 220, L = 36, R = 10, T = 12, B = 28;
    const S = a.series, t0 = S[0].t, t1 = S[S.length - 1].t || 1;
    const keys = [['kneeL', 'Ginocchio sx', 'var(--brand, #2F5D51)'], ['kneeR', 'Ginocchio dx', 'var(--accent, #C98632)'], ['trunk', 'Tronco', '#7a6f9b'], ['pelvis', 'Bacino', '#b45a5a']];
    let vmin = 0, vmax = 10;
    for (const [k] of keys) for (const p of S) { vmin = Math.min(vmin, p[k]); vmax = Math.max(vmax, p[k]); }
    vmax = Math.ceil(vmax / 10) * 10; vmin = Math.floor(vmin / 10) * 10;
    const x = t => L + (t - t0) / (t1 - t0 || 1) * (W - L - R), y = v => T + (vmax - v) / (vmax - vmin || 1) * (H - T - B);
    let g = '';
    for (let v = vmin; v <= vmax; v += (vmax - vmin) / 4) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".12"/><text x="${L - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="currentColor" fill-opacity=".7">${Math.round(v)}°</text>`;
    for (let t = Math.ceil(t0); t <= t1; t += Math.max(1, Math.round((t1 - t0) / 8))) g += `<text x="${x(t)}" y="${H - 8}" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity=".7">${t}s</text>`;
    const lines = keys.map(([k, , c]) => `<polyline fill="none" stroke="${c}" stroke-width="2" points="${S.map(p => `${x(p.t).toFixed(1)},${y(p[k]).toFixed(1)}`).join(' ')}"/>`).join('');
    const legend = keys.map(([, n, c], i) => `<g transform="translate(${L + i * 120},${T - 2})"><line x1="0" x2="16" y1="0" y2="0" stroke="${c}" stroke-width="3"/><text x="20" y="4" font-size="11" fill="currentColor">${esc(n)}</text></g>`).join('');
    return `<svg class="movchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Andamento degli angoli nel tempo">${g}${lines}${legend}</svg>`;
  }

  window.CPMov = { TESTS, frameMetrics, analyze, rowsFor, tableHtml, oneLine, chartSvg, angle };
})();
