/* Scheda esercizi con i disegni: omini stilizzati disegnati in SVG dal codice.
   Ogni esercizio sceglie una o due figure dalla libreria (POSES): posizione di partenza e di arrivo,
   con la freccia della direzione. Colori: corpo blu scuro, arto lontano blu chiaro, attrezzi e frecce arancio, pavimento grigio.
   Espone window.CPScheda = { POSES, FRONT, figureSvg, renderHtml, CSS, poseList }. */
(() => {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const C = { body: '#1f3a5f', far: '#8fb3d9', tool: '#e07a2f', ground: '#9a9a9a', text: '#22302B' };
  const L = { torso: 30, head: 6, neck: 3, ua: 15, fa: 14, thigh: 20, shin: 20, foot: 8 };
  const rad = d => d * Math.PI / 180;
  const pt = (p, ang, len) => [p[0] + Math.cos(rad(ang)) * len, p[1] + Math.sin(rad(ang)) * len];

  /* ---- libreria delle pose di profilo (la figura guarda a destra; angoli nel mondo: 0 = avanti, 90 = su) ----
     torso: anca→spalla · ua/fa: braccio e avambraccio vicini · thigh/shin/foot: gamba vicina · *2: arto lontano (se diverso)
     arch: curvatura della schiena (+ in su) · headShift: testa avanti (+) o indietro · tools: attrezzi disegnati */
  const S = (o) => ({ view: 'side', torso: 90, ua: 270, fa: 270, thigh: 270, shin: 270, foot: 0, ...o });
  const POSES = {
    stand: S({ d: 'in piedi, braccia lungo i fianchi' }),
    stand_arms_up: S({ ua: 80, fa: 80, d: 'in piedi, braccia tese in alto' }),
    stand_arms_forward: S({ ua: 0, fa: 0, d: 'in piedi, braccia tese avanti' }),
    stand_hands_hips: S({ ua: 300, fa: 150, d: 'in piedi, mani sui fianchi' }),
    stand_hands_head: S({ ua: 60, fa: 170, d: 'in piedi, mani dietro la testa' }),
    chin_tuck_start: S({ headShift: 5, d: 'in piedi, testa in avanti' }),
    chin_tuck_end: S({ headShift: -1, d: 'in piedi, mento rientrato e nuca indietro' }),
    march: S({ thigh: 0, shin: 270, d: 'in piedi, ginocchio vicino alzato' }),
    single_leg: S({ thigh2: 235, shin2: 235, ua: 0, fa: 0, d: 'su una gamba, l\'altra tesa dietro, braccia avanti' }),
    calf_raise_down: S({ d: 'in piedi, talloni a terra' }),
    calf_raise_up: S({ foot: 330, d: 'in piedi sulle punte' }),
    half_squat: S({ torso: 72, thigh: 320, shin: 262, ua: 0, fa: 0, d: 'mezzo squat, braccia avanti' }),
    squat: S({ torso: 65, thigh: 345, shin: 255, ua: 0, fa: 0, d: 'squat completo, cosce quasi parallele, braccia avanti' }),
    hinge: S({ torso: 25, thigh: 278, shin: 272, ua: 270, fa: 270, d: 'piegamento in avanti dalle anche, schiena dritta, braccia pendenti' }),
    hinge_stick: S({ torso: 30, thigh: 278, shin: 272, ua: 60, fa: 170, ua2: 330, fa2: 150, tools: ['stick_back'], d: 'piegamento con il bastone lungo la schiena' }),
    deadlift_top: S({ ua: 270, fa: 270, tools: ['dumbbells'], d: 'in piedi con i manubri lungo i fianchi' }),
    lunge: S({ thigh: 330, shin: 270, thigh2: 240, shin2: 195, d: 'affondo: gamba davanti piegata, ginocchio dietro verso terra' }),
    kneeling_lunge: S({ thigh: 330, shin: 270, thigh2: 250, shin2: 180, foot2: 180, ua: 300, fa: 0, d: 'affondo in ginocchio: ginocchio dietro a terra, mani sulla coscia davanti' }),
    step_up_start: S({ thigh: 330, shin: 270, tools: ['step_front'], d: 'piede vicino sul gradino, l\'altro a terra' }),
    step_up_end: S({ thigh2: 0, shin2: 270, tools: ['step_both'], d: 'in piedi sul gradino, ginocchio lontano alzato' }),
    hamstring_step: S({ torso: 55, thigh: 340, shin: 340, foot: 90, ua: 320, fa: 320, tools: ['step_front'], d: 'tallone sul gradino, gamba tesa, busto inclinato avanti' }),
    chair_sit: S({ thigh: 0, shin: 270, ua: 300, fa: 0, tools: ['chair'], d: 'seduto su una sedia, mani sulle cosce' }),
    chair_sit_arms_forward: S({ thigh: 0, shin: 270, ua: 0, fa: 0, tools: ['chair'], d: 'seduto, braccia tese avanti' }),
    chair_stand: S({ torso: 60, thigh: 330, shin: 262, ua: 0, fa: 0, tools: ['chair_back'], d: 'alzarsi dalla sedia: busto avanti, ginocchia piegate' }),
    sit_to_stand_up: S({ ua: 0, fa: 0, tools: ['chair_back'], d: 'in piedi davanti alla sedia, braccia avanti' }),
    wall_sit: S({ thigh: 0, shin: 270, ua: 270, fa: 270, tools: ['wall_back'], d: 'seduto contro il muro senza sedia, ginocchia a 90°' }),
    wall_push_start: S({ torso: 80, ua: 0, fa: 0, tools: ['wall_front'], d: 'in piedi, mani al muro, braccia tese' }),
    wall_push_end: S({ torso: 75, ua: 20, fa: 335, tools: ['wall_front'], d: 'piegamento al muro: gomiti piegati, petto verso il muro' }),
    wall_slide: S({ ua: 100, fa: 100, tools: ['wall_back'], d: 'schiena e braccia al muro, braccia in alto' }),
    row_start: S({ torso: 85, ua: 355, fa: 0, tools: ['band_front_high'], d: 'in piedi, elastico davanti, braccia tese' }),
    row_end: S({ torso: 88, ua: 235, fa: 10, tools: ['band_front_high'], d: 'rematore: gomiti indietro, mani vicino al busto' }),
    band_pull_apart: S({ ua: 0, fa: 0, tools: ['band_hands'], d: 'in piedi, elastico teso tra le mani davanti' }),
    press_start: S({ ua: 300, fa: 95, tools: ['dumbbells'], d: 'manubri all\'altezza delle spalle, gomiti piegati' }),
    press_end: S({ ua: 82, fa: 82, tools: ['dumbbells'], d: 'manubri spinti sopra la testa, braccia tese' }),
    curl_start: S({ ua: 270, fa: 270, tools: ['dumbbells'], d: 'manubri lungo i fianchi, braccia tese' }),
    curl_end: S({ ua: 275, fa: 100, tools: ['dumbbells'], d: 'curl: avambracci piegati, manubri alle spalle' }),
    external_rotation_start: S({ ua: 270, fa: 0, tools: ['band_front_low'], d: 'gomito al fianco a 90°, elastico davanti' }),
    external_rotation_end: S({ ua: 270, fa: 30, tools: ['band_front_low'], d: 'rotazione esterna: avambraccio ruotato in fuori' }),
    plank_hands: S({ torso: 8, ua: 270, fa: 270, thigh: 186, shin: 186, foot: 270, d: 'plank sulle mani, corpo in linea' }),
    plank_forearms: S({ torso: 8, ua: 275, fa: 0, thigh: 186, shin: 186, foot: 270, d: 'plank sugli avambracci, corpo in linea' }),
    plank_knees: S({ torso: 15, ua: 275, fa: 0, thigh: 200, shin: 150, foot: 100, d: 'plank sugli avambracci con le ginocchia a terra' }),
    side_plank: S({ torso: 12, ua: 270, fa: 180, ua2: 90, fa2: 90, thigh: 190, shin: 190, foot: 270, d: 'side plank: su un avambraccio, corpo in linea, braccio libero in alto' }),
    quadruped: S({ torso: 0, ua: 270, fa: 270, thigh: 270, shin: 180, foot: 180, d: 'a quattro zampe, mani sotto le spalle e ginocchia sotto le anche' }),
    bird_dog: S({ torso: 0, ua: 0, fa: 0, ua2: 270, fa2: 270, thigh2: 180, shin2: 180, foot2: 180, thigh: 270, shin: 180, foot: 180, d: 'bird dog: braccio vicino avanti e gamba lontana tesa dietro' }),
    cat: S({ torso: 0, arch: 7, ua: 270, fa: 270, thigh: 270, shin: 180, foot: 180, headShift: -4, d: 'a quattro zampe con la schiena arrotondata in su (gatto)' }),
    cow: S({ torso: 0, arch: -6, ua: 270, fa: 270, thigh: 270, shin: 180, foot: 180, headShift: 3, d: 'a quattro zampe con la schiena inarcata in giù e sguardo avanti (mucca)' }),
    child_pose: S({ torso: 335, ua: 355, fa: 355, thigh: 250, shin: 180, foot: 180, headShift: 2, d: 'posizione del bambino: seduto sui talloni, braccia tese avanti a terra' }),
    thoracic_rotation: S({ torso: 0, ua: 90, fa: 170, ua2: 270, fa2: 270, thigh: 270, shin: 180, foot: 180, d: 'a quattro zampe, mano vicina dietro la nuca e gomito ruotato verso l\'alto' }),
    bridge_down: S({ torso: 180, ua: 180, fa: 180, thigh: 60, shin: 290, foot: 0, d: 'supino, ginocchia piegate, piedi a terra, braccia lungo il corpo' }),
    bridge_up: S({ torso: 200, ua: 185, fa: 185, thigh: 55, shin: 285, foot: 0, d: 'ponte: bacino sollevato, corpo in linea da spalle a ginocchia' }),
    dead_bug_start: S({ torso: 180, ua: 90, fa: 90, thigh: 90, shin: 0, foot: 0, d: 'supino, braccia in alto, ginocchia a 90° sopra le anche' }),
    dead_bug_end: S({ torso: 180, ua: 90, fa: 90, ua2: 170, fa2: 170, thigh: 15, shin: 15, foot: 0, thigh2: 90, shin2: 0, d: 'dead bug: gamba vicina distesa avanti e braccio lontano dietro, schiena a terra' }),
    knee_hug: S({ torso: 180, ua: 100, fa: 20, thigh: 100, shin: 300, foot: 0, thigh2: 15, shin2: 15, d: 'supino, un ginocchio abbracciato al petto, l\'altra gamba distesa' }),
    supine_legs_bent: S({ torso: 180, ua: 180, fa: 180, thigh: 60, shin: 290, foot: 0, d: 'supino con le ginocchia piegate, respiro' }),
    supine_arms_up: S({ torso: 180, ua: 90, fa: 90, thigh: 60, shin: 290, foot: 0, d: 'supino, ginocchia piegate, braccia tese verso il soffitto' }),
    clamshell_closed: S({ torso: 180, ua: 160, fa: 300, thigh: 330, shin: 205, foot: 200, d: 'sdraiato su un fianco, ginocchia piegate e unite' }),
    clamshell_open: S({ torso: 180, ua: 160, fa: 300, thigh: 330, shin: 205, foot: 200, thigh2: 20, shin2: 250, d: 'conchiglia: ginocchio sopra aperto verso l\'alto, piedi uniti' }),
    seated_floor: S({ torso: 92, thigh: 0, shin: 0, foot: 90, ua: 330, fa: 330, d: 'seduto a terra, gambe distese, mani verso i piedi' }),
    prone_lying: S({ torso: 180, ua: 0, fa: 0, thigh: 0, shin: 0, foot: 290, headShift: 0, flip: true, d: 'prono, braccia distese avanti' }),
    prone_extension: S({ torso: 165, ua: 10, fa: 10, thigh: 0, shin: 0, foot: 290, flip: true, d: 'prono: petto e braccia sollevate da terra' }),
    cable_row_start: S({ thigh: 0, shin: 270, ua: 0, fa: 0, tools: ['cable_front'], d: 'seduto al cavo, braccia tese avanti' }),
    cable_row_end: S({ thigh: 0, shin: 270, ua: 230, fa: 10, tools: ['cable_front'], d: 'rematore al cavo: gomiti indietro' }),
    farmer_carry: S({ ua: 270, fa: 270, thigh: 300, shin: 270, thigh2: 240, shin2: 270, tools: ['dumbbells'], d: 'camminata con i manubri in mano' }),
    heel_raise_wall: S({ ua: 0, fa: 0, foot: 330, tools: ['wall_front'], d: 'sulle punte con le mani al muro' }),
    standing_hip_ext: S({ ua: 0, fa: 0, thigh2: 230, shin2: 230, tools: ['wall_front'], d: 'in piedi con le mani al muro, gamba lontana tesa indietro' }),
    hip_flexor_stretch_tall: S({ torso: 95, thigh: 330, shin: 270, thigh2: 250, shin2: 180, foot2: 180, ua: 270, fa: 270, d: 'affondo in ginocchio alto: bacino in avanti, busto dritto' }),
    toe_touch: S({ torso: 300, thigh: 272, shin: 270, ua: 270, fa: 270, headShift: 0, d: 'flessione in avanti verso i piedi, gambe tese' }),
    /* ---- viste frontali: arm = apertura delle braccia dal basso (0 = lungo i fianchi, 90 = orizzontali, 180 = in alto); elbow = piega del gomito verso l'alto; leg = apertura delle gambe; knee = piega ---- */
    front_stand: { view: 'front', arm: 10, elbow: 0, leg: 8, knee: 0, d: 'in piedi, visto di fronte' },
    lateral_raise_down: { view: 'front', arm: 15, elbow: 0, leg: 8, knee: 0, tools: ['dumbbells'], d: 'di fronte, manubri lungo i fianchi' },
    lateral_raise_up: { view: 'front', arm: 90, elbow: 0, leg: 8, knee: 0, tools: ['dumbbells'], d: 'alzate laterali: braccia orizzontali' },
    wall_angel_down: { view: 'front', arm: 90, elbow: 90, leg: 8, knee: 0, d: 'angeli al muro: gomiti a 90°, braccia a candelabro' },
    wall_angel_up: { view: 'front', arm: 160, elbow: 15, leg: 8, knee: 0, d: 'angeli al muro: braccia scivolate verso l\'alto' },
    side_step_start: { view: 'front', arm: 15, elbow: 0, leg: 10, knee: 15, tools: ['band_ankles'], d: 'di fronte, elastico alle caviglie, piedi vicini' },
    side_step_end: { view: 'front', arm: 15, elbow: 0, leg: 30, knee: 15, tools: ['band_ankles'], d: 'passo laterale: gambe aperte, elastico in tensione' },
    sumo_squat: { view: 'front', arm: 0, elbow: 120, leg: 32, knee: 35, d: 'squat sumo: gambe larghe, ginocchia in fuori' },
    side_bend_left: { view: 'front', arm: 170, elbow: 0, arm2: 10, leg: 10, knee: 0, tilt: 15, d: 'inclinazione laterale del busto con un braccio in alto' },
    overhead_stick: { view: 'front', arm: 165, elbow: 0, leg: 10, knee: 0, tools: ['stick_hands'], d: 'di fronte, bastone sopra la testa a braccia tese' },
    jumping_jack_open: { view: 'front', arm: 150, elbow: 0, leg: 30, knee: 0, d: 'braccia e gambe aperte' },
    hip_abduction: { view: 'front', arm: 10, elbow: 0, leg: 5, leg2: 35, knee: 0, tools: ['wall_side'], d: 'in piedi, una gamba aperta di lato' },
    /* ---- vista dall'alto ---- */
    top_rotation: { view: 'top', d: 'rotazione del busto vista dall\'alto' }
  };

  /* ---- disegno di una figura di profilo: restituisce {lines, far, circles, tools, bbox} in coordinate matematiche (y in su) ---- */
  function sideFigure(p) {
    const hip = [0, 0];
    const torsoEnd = pt(hip, p.torso, L.torso);
    const g = (k, k2) => (p[k2] != null ? p[k2] : p[k]);
    const far = [], near = [];
    const limb = (list, start, a1, l1, a2, l2) => { const m = pt(start, a1, l1); const e = pt(m, a2, l2); list.push([start, m], [m, e]); return [m, e]; };
    const farArm = limb(far, torsoEnd, g('ua', 'ua2'), L.ua, g('fa', 'fa2'), L.fa);
    const farLeg = limb(far, hip, g('thigh', 'thigh2'), L.thigh, g('shin', 'shin2'), L.shin);
    const farFoot = pt(farLeg[1], g('foot', 'foot2'), L.foot); far.push([farLeg[1], farFoot]);
    const nearArm = limb(near, torsoEnd, p.ua, L.ua, p.fa, L.fa);
    const nearLeg = limb(near, hip, p.thigh, L.thigh, p.shin, L.shin);
    const nearFoot = pt(nearLeg[1], p.foot, L.foot); near.push([nearLeg[1], nearFoot]);
    // testa lungo la direzione del busto, con spostamento avanti/indietro lungo la perpendicolare
    const dir = p.torso, perp = dir - 90;
    let headC = pt(pt(torsoEnd, dir, L.neck + L.head), perp, p.headShift || 0);
    const neckEnd = pt(torsoEnd, dir, L.neck);
    const torsoPath = p.arch ? { q: true, a: hip, c: pt(pt(hip, dir, L.torso / 2), dir + 90, p.arch * 2), b: torsoEnd } : { a: hip, b: torsoEnd };
    const pts = [hip, torsoEnd, headC, ...near.flat(), ...far.flat()];
    const hands = { near: nearArm[1], far: farArm[1] }, feet = { near: nearLeg[1], far: farLeg[1], nearToe: nearFoot, farToe: farFoot };
    return { torsoPath, neck: [torsoEnd, neckEnd], headC, near, far, pts, hands, feet, hip, shoulder: torsoEnd };
  }

  function frontFigure(p) {
    const hip = [0, 0], shW = 7, hipW = 5;
    const tilt = p.tilt || 0;
    const top = pt(hip, 90 + tilt, L.torso);
    const shL = pt(top, 180 + tilt, shW), shR = pt(top, 0 + tilt, shW);
    const hipL = pt(hip, 180, hipW), hipR = pt(hip, 0, hipW);
    const lines = [[hipL, hipR], [hipL, shL], [hipR, shR], [shL, shR], [hip, top]];
    const armL = p.arm != null ? p.arm : 10, armR = p.arm2 != null ? p.arm2 : armL;
    const elb = p.elbow || 0;
    const arm = (sh, a, sign) => { const e = pt(sh, 270 + sign * a, L.ua); const w = pt(e, 270 + sign * a + sign * (a <= 90 ? 1 : -1) * elb * (a <= 90 ? 1 : 1), L.fa); lines.push([sh, e], [e, w]); return w; };
    // gomito: piega verso l'alto (a candelabro) per arm<=90, verso l'interno per arm>90
    const armP = (sh, a, sign) => { const base = 270 + sign * a; const e = pt(sh, base, L.ua); const fold = a <= 90 ? 180 - 0 : 0; const w = pt(e, base + sign * (a <= 90 ? -1 : 1) * elb, L.fa); lines.push([sh, e], [e, w]); return w; };
    const wL = armP(shL, armL, -1), wR = armP(shR, armR, 1);
    const legA = p.leg || 8, legB = p.leg2 != null ? p.leg2 : legA, kn = p.knee || 0;
    const leg = (h, a, sign) => { const k = pt(h, 270 + sign * (a + kn), L.thigh); const an = pt(k, 270 + sign * (a - kn * 0.6), L.shin); lines.push([h, k], [k, an]); lines.push([an, pt(an, 180 + (sign > 0 ? 180 : 0), 4)]); return an; };
    const aL = leg(hipL, legA, -1), aR = leg(hipR, legB, 1);
    const headC = pt(top, 90 + tilt, L.neck + L.head);
    const pts = [hip, top, headC, wL, wR, aL, aR, shL, shR];
    return { lines, neck: [top, pt(top, 90 + tilt, L.neck)], headC, pts, hands: { near: wR, far: wL }, feet: { near: aR, far: aL }, hip, shoulder: top, shL, shR };
  }

  /* ---- attrezzi ---- */
  function toolShapes(p, F, ground) {
    const out = [];
    const line = (a, b, w = 1.6) => out.push({ t: 'line', a, b, w });
    const rect = (x, y, w, h, fill) => out.push({ t: 'rect', x, y, w, h, fill });
    const dumbbell = h => { const [x, y] = h; const perpA = 90 + (p.view === 'front' ? 0 : 90 * 0); line([x - 3, y], [x + 3, y], 2.2); rect(x - 4, y - 2, 1.6, 4, true); rect(x + 2.4, y - 2, 1.6, 4, true); };
    for (const t of p.tools || []) {
      if (t === 'dumbbells') { dumbbell(F.hands.near); if (p.view === 'front') dumbbell(F.hands.far); else if (Math.hypot(F.hands.near[0] - F.hands.far[0], F.hands.near[1] - F.hands.far[1]) > 3) dumbbell(F.hands.far); }
      else if (t === 'chair' || t === 'chair_back') {
        const hx = F.hip[0], hy = F.hip[1]; const seatY = hy - 1.5, back = t === 'chair_back' ? -10 : 0;
        if (t === 'chair') { line([hx - 9, seatY], [hx + 8, seatY], 2); line([hx - 9, seatY], [hx - 9, ground], 1.4); line([hx + 8, seatY], [hx + 8, ground], 1.4); line([hx - 9, seatY], [hx - 9, seatY + 22], 2); }
        else { const sx = hx - 14; line([sx - 8, seatY], [sx + 8, seatY], 2); line([sx - 8, seatY], [sx - 8, ground], 1.4); line([sx + 8, seatY], [sx + 8, ground], 1.4); line([sx - 8, seatY], [sx - 8, seatY + 22], 2); }
      }
      else if (t === 'wall_back' || t === 'wall_front' || t === 'wall_side') {
        let x; if (t === 'wall_front') x = Math.max(F.hands.near[0], F.hands.far[0]) + 0.5; else if (t === 'wall_back') x = Math.min(...F.pts.map(q => q[0])) - 0.5; else x = Math.min(...F.pts.map(q => q[0])) - 6;
        out.push({ t: 'wall', x, y1: ground, y2: ground + 70 });
      }
      else if (t === 'step_front' || t === 'step_both') {
        const feet = t === 'step_front' ? [F.feet.near, F.feet.nearToe] : [F.feet.near, F.feet.far, F.feet.nearToe, F.feet.farToe];
        const ys = feet.map(q => q[1]); const top = Math.min(...ys); const xs = feet.map(q => q[0]);
        rect(Math.min(...xs) - 4, ground, Math.max(...xs) - Math.min(...xs) + 10, Math.max(2, top - ground), false);
      }
      else if (t === 'band_front_high' || t === 'band_front_low' || t === 'cable_front') {
        const h = F.hands.near; const ax = Math.max(F.hands.near[0], F.hands.far[0]) + 22; const ay = t === 'band_front_low' ? h[1] : h[1];
        out.push({ t: 'band', a: h, b: [ax, ay] }); if (t === 'cable_front') { line([ax, ground], [ax, ground + 60], 2.4); out.push({ t: 'dot', c: [ax, ay] }); } else out.push({ t: 'anchor', c: [ax, ay] });
      }
      else if (t === 'band_hands') { out.push({ t: 'band', a: F.hands.near, b: pt(F.hands.near, 0, 10) }); }
      else if (t === 'band_ankles') { out.push({ t: 'band', a: [F.feet.near[0], F.feet.near[1] + 3], b: [F.feet.far[0], F.feet.far[1] + 3] }); }
      else if (t === 'stick_hands') { line([F.hands.far[0] - 6, F.hands.far[1]], [F.hands.near[0] + 6, F.hands.near[1]], 2); }
      else if (t === 'stick_back') { const a = F.hip, b = F.headC; const d = Math.atan2(b[1] - a[1], b[0] - a[0]); const ext = q => [q[0] + Math.cos(d) * 8, q[1] + Math.sin(d) * 8]; line([a[0] - Math.cos(d) * 10, a[1] - Math.sin(d) * 10], ext(b), 2); }
    }
    return out;
  }

  /* ---- una figura in SVG (gruppo), con pavimento ---- */
  function figureGroup(poseId, ox, w) {
    const p = POSES[poseId] || POSES.stand;
    if (p.view === 'top') return { svg: topView(ox), width: 60 };
    const F = p.view === 'front' ? frontFigure(p) : sideFigure(p);
    const minY = Math.min(...F.pts.map(q => q[1]), F.headC[1] - L.head);
    const ground = minY - 0.5;
    const tools = toolShapes(p, F, ground);
    const xs = F.pts.map(q => q[0]); tools.forEach(t => { if (t.t === 'wall') xs.push(t.x); if (t.t === 'band' || t.t === 'line') { xs.push(t.a[0], t.b[0]); } if (t.t === 'rect') { xs.push(t.x, t.x + t.w); } if (t.t === 'anchor' || t.t === 'dot') xs.push(t.c[0]); });
    const minX = Math.min(...xs) - 4, maxX = Math.max(...xs) + 4;
    const maxY = Math.max(...F.pts.map(q => q[1]), F.headC[1] + L.head) + 2;
    const H = 80; // altezza del riquadro in unità
    const scale = Math.min(1, (H - 6) / (maxY - ground + 4));
    const X = x => ((x - minX) * scale + ox + 3).toFixed(1), Y = y => ((H - 4) - (y - ground) * scale).toFixed(1);
    const ln = (a, b, col, wd = 2.6) => `<line x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}" stroke="${col}" stroke-width="${wd * scale}" stroke-linecap="round"/>`;
    let s = '';
    if (p.view === 'side') { for (const [a, b] of F.far) s += ln(a, b, C.far); } else { /* fronte: arto lontano non esiste */ }
    if (F.torsoPath) {
      const t = F.torsoPath;
      s += t.q ? `<path d="M${X(t.a[0])} ${Y(t.a[1])} Q${X(t.c[0])} ${Y(t.c[1])} ${X(t.b[0])} ${Y(t.b[1])}" fill="none" stroke="${C.body}" stroke-width="${3 * scale}" stroke-linecap="round"/>` : ln(t.a, t.b, C.body, 3);
    }
    if (F.lines) for (const [a, b] of F.lines) s += ln(a, b, C.body);
    if (F.near) for (const [a, b] of F.near) s += ln(a, b, C.body);
    s += ln(F.neck[0], F.neck[1], C.body, 2);
    s += `<circle cx="${X(F.headC[0])}" cy="${Y(F.headC[1])}" r="${(L.head * scale).toFixed(1)}" fill="${C.body}"/>`;
    for (const t of tools) {
      if (t.t === 'line') s += ln(t.a, t.b, C.tool, t.w);
      else if (t.t === 'rect') s += `<rect x="${X(t.x)}" y="${Y(t.y + t.h)}" width="${(t.w * scale).toFixed(1)}" height="${(t.h * scale).toFixed(1)}" fill="${t.fill ? C.tool : 'none'}" stroke="${C.tool}" stroke-width="${1.4 * scale}" rx="${1 * scale}"/>`;
      else if (t.t === 'wall') s += `<line x1="${X(t.x)}" y1="${Y(t.y1)}" x2="${X(t.x)}" y2="${Y(t.y2)}" stroke="${C.ground}" stroke-width="${2.4 * scale}"/>`;
      else if (t.t === 'band') s += `<line x1="${X(t.a[0])}" y1="${Y(t.a[1])}" x2="${X(t.b[0])}" y2="${Y(t.b[1])}" stroke="${C.tool}" stroke-width="${1.6 * scale}" stroke-dasharray="${3 * scale} ${1.5 * scale}"/>`;
      else if (t.t === 'anchor') s += `<rect x="${(+X(t.c[0]) - 1.5 * scale).toFixed(1)}" y="${(+Y(t.c[1]) - 3 * scale).toFixed(1)}" width="${3 * scale}" height="${6 * scale}" fill="${C.ground}"/>`;
      else if (t.t === 'dot') s += `<circle cx="${X(t.c[0])}" cy="${Y(t.c[1])}" r="${2 * scale}" fill="${C.tool}"/>`;
    }
    // pavimento
    s += `<line x1="${X(minX)}" y1="${Y(ground)}" x2="${X(maxX)}" y2="${Y(ground)}" stroke="${C.ground}" stroke-width="${1.2 * scale}"/>`;
    const width = (maxX - minX) * scale + 6;
    return { svg: s, width };
  }
  function topView(ox) {
    const cx = ox + 30, cy = 40;
    return `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="7" fill="none" stroke="${C.body}" stroke-width="2.6"/><circle cx="${cx}" cy="${cy}" r="6" fill="${C.body}"/>
      <path d="M${cx - 26} ${cy + 16} A 30 30 0 0 0 ${cx + 26} ${cy + 16}" fill="none" stroke="${C.tool}" stroke-width="2" marker-end="url(#arrow-sched)"/>
      <text x="${cx}" y="${cy + 30}" font-size="7" text-anchor="middle" fill="${C.text}" font-family="DM Sans, sans-serif">vista dall'alto</text>`;
  }

  const ARROWS = { right: 'M0 0 L12 0', forward: 'M0 0 L12 0', up: 'M6 10 L6 -2', down: 'M6 -2 L6 10', back: 'M12 0 L0 0', left: 'M12 0 L0 0', rotate: 'M2 6 A 5 5 0 1 1 10 6' };
  /* ---- riquadro completo dell'esercizio: una o due figure, freccia e scritta ---- */
  function figureSvg(fig) {
    fig = fig || {}; const start = POSES[fig.start] ? fig.start : 'stand';
    const end = fig.end && POSES[fig.end] && fig.end !== start ? fig.end : null;
    const W = 150, H = 80;
    const a = figureGroup(start, 0, W);
    let inner = `<g>${a.svg}</g>`, x = a.width + 4;
    if (end) {
      const arrow = fig.arrow && ARROWS[fig.arrow] ? fig.arrow : 'right';
      inner += `<g transform="translate(${x.toFixed(1)}, 38)"><path d="${ARROWS[arrow]}" fill="none" stroke="${C.tool}" stroke-width="2" stroke-linecap="round" marker-end="url(#arrow-sched)"/></g>`;
      x += 18;
      const b = figureGroup(end, x, W); inner += `<g>${b.svg}</g>`; x += b.width;
    }
    const used = Math.max(x + 2, 40);
    const scale = Math.min(1, (W - 4) / used); const dx = (W - used * scale) / 2;
    const label = fig.label ? `<text x="${W / 2}" y="7" font-size="6.5" text-anchor="middle" fill="${C.text}" font-family="DM Sans, sans-serif">${esc(fig.label)}</text>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc((POSES[start].d || '') + (end ? ', poi ' + POSES[end].d : ''))}"><defs><marker id="arrow-sched" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" fill="${C.tool}"/></marker></defs><g transform="translate(${dx.toFixed(1)},0) scale(${scale.toFixed(3)})">${inner}</g>${label}</svg>`;
  }

  /* ---- impaginazione della scheda (A4 verticale); la divisione in pagine la fa la pagina con paginate() ---- */
  const dp = path => ` data-p="${path}"`;
  function renderHtml(c) {
    c = c || {};
    const head = `<header class="shead"><div><p class="kick">${esc(c.kicker || 'Che Postura!')}</p><h1${dp('title')}>${esc(c.title || 'Scheda esercizi')}</h1>${c.subtitle ? `<p class="sub"${dp('subtitle')}>${esc(c.subtitle)}</p>` : ''}</div><div class="who"><span${dp('author')}>${esc(c.author || 'Dott.ssa Morena Anastasi')}</span><span${dp('date')}>${esc(c.date || '')}</span></div></header>`;
    const intro = (c.intro || []).filter(i => i && (i.label || i.text)).map((i, k) => `<div class="ibox">${i.label ? `<b${dp(`intro.${k}.label`)}>${esc(i.label)}</b>` : ''}<p${dp(`intro.${k}.text`)}>${esc(i.text)}</p></div>`).join('');
    const rows = [];
    (c.sections || []).forEach((sec, si) => {
      rows.push({ kind: 'title', html: `<h2 class="sect"${dp(`sections.${si}.title`)}>${esc(sec.title || '')}</h2>`, title: sec.title || '' });
      (sec.exercises || []).forEach((e, ei) => {
        const bp = `sections.${si}.exercises.${ei}`;
        rows.push({ kind: 'ex', html: `<div class="ex"><div class="fig">${figureSvg(e.figure)}</div><div class="body"><div class="top"><b${dp(bp + '.name')}>${esc(e.name)}</b><span class="dose"${dp(bp + '.dose')}>${esc(e.dose || '')}</span></div><p${dp(bp + '.description')}>${esc(e.description || '')}</p></div></div>` });
      });
    });
    const notes = c.notes ? `<div class="snote"${dp('notes')}>${esc(c.notes)}</div>` : '';
    const foot = `<footer><span${dp('footer')}>${esc(c.footer || 'Che Postura! · Scheda esercizi')}</span><span class="pn"></span></footer>`;
    return { head, intro: intro ? `<div class="intro">${intro}</div>` : '', rows, notes, foot };
  }
  const CSS = `
    .sched { --g: #1f4034; --peach: #e9a56e; --cream: #f8f6ef; --beige: #ece8d8; --rust: #b24f2a; font-family: 'DM Sans', 'Instrument Sans', -apple-system, sans-serif; color: #22302B; }
    .sched .pg { background: #fff; width: 210mm; min-height: 297mm; height: 297mm; box-sizing: border-box; padding: 14mm 14mm 12mm; position: relative; display: flex; flex-direction: column; break-after: page; page-break-after: always; overflow: hidden; }
    .sched .pg:last-child { break-after: auto; page-break-after: auto; }
    .sched .pg { margin: 0 auto 10mm; box-shadow: 0 6px 24px rgba(0,0,0,.12); }
    @media print { .sched .pg { margin: 0; } }
    .sched .shead { display: flex; justify-content: space-between; align-items: flex-end; gap: 8mm; border-bottom: 2px solid var(--g); padding-bottom: 4mm; margin-bottom: 5mm; }
    .sched .kick { font-size: 8pt; letter-spacing: .18em; text-transform: uppercase; color: var(--rust); font-weight: 600; margin: 0 0 1mm; }
    .sched h1 { font-family: 'Fraunces', Georgia, serif; font-size: 22pt; color: var(--g); margin: 0; line-height: 1.1; }
    .sched .sub { margin: 1.5mm 0 0; font-size: 10.5pt; color: #4a5650; }
    .sched .who { text-align: right; font-size: 9pt; color: #4a5650; display: flex; flex-direction: column; gap: 1mm; }
    .sched .intro { display: grid; grid-template-columns: repeat(auto-fit, minmax(50mm, 1fr)); gap: 3mm; margin-bottom: 4mm; }
    .sched .ibox { background: var(--beige); border-radius: 3mm; padding: 3mm 4mm; font-size: 9pt; } .sched .ibox b { display: block; color: var(--g); margin-bottom: 1mm; } .sched .ibox p { margin: 0; }
    .sched .sect { font-family: 'Fraunces', Georgia, serif; font-size: 13.5pt; color: var(--g); margin: 4mm 0 2mm; padding-top: 1mm; }
    .sched .sect.cont::after { content: ' (segue)'; font-size: 9pt; color: #6b6f66; font-family: 'DM Sans', sans-serif; font-weight: 400; }
    .sched .ex { display: flex; gap: 4mm; align-items: flex-start; padding: 2.2mm 0; border-top: 1px solid #e3dfd2; break-inside: avoid; page-break-inside: avoid; }
    .sched .fig { flex: 0 0 50mm; width: 50mm; height: 26mm; background: #f3f6f9; border-radius: 2.5mm; display: flex; align-items: center; justify-content: center; overflow: hidden; }
    .sched .fig svg { width: 48mm; height: 25mm; display: block; }
    .sched .body { flex: 1; min-width: 0; font-size: 9.5pt; } .sched .body .top { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; } .sched .body b { color: var(--g); font-size: 10.5pt; }
    .sched .dose { white-space: nowrap; color: var(--rust); font-weight: 600; font-size: 9pt; text-align: right; } .sched .body p { margin: 1mm 0 0; line-height: 1.35; }
    .sched .snote { background: var(--beige); border-left: 3px solid var(--peach); border-radius: 2mm; padding: 3mm 4mm; font-size: 9pt; margin-top: 4mm; }
    .sched footer { margin-top: auto; display: flex; justify-content: space-between; font-size: 8pt; color: #6b6f66; padding-top: 3mm; border-top: 1px solid #e3dfd2; }
    .sched.editing [data-p] { outline: 1px dashed rgba(178,79,42,.55); outline-offset: 2px; border-radius: 3px; cursor: text; min-width: 2em; }
    .sched.editing [data-p]:hover, .sched.editing [data-p]:focus { outline: 2px solid var(--rust); background: rgba(233,165,110,.14); }
    @media print { .sched .pg { box-shadow: none; } }
  `;
  const poseList = () => Object.entries(POSES).map(([k, v]) => `${k}: ${v.d}`).join('\n');
  window.CPScheda = { POSES, figureSvg, renderHtml, CSS, poseList };
})();
