// Contrôle automatique des figures (30.11, /contenu figures). Commentaires de l'auteur du 29.11 : « cône mal dessiné »
// (h = 8, r = 15 : une galette, « r = 15 » qui flotte sous la base), « angle pas propre » (cercle trigonométrique à 60° :
// étiquette coupée par le pointillé, axes cachés sous le disque). La galerie ne montrait qu'UN tirage par figure, alors
// que l'app dessine à l'échelle des valeurs tirées : ce fichier dessine les cas extrêmes et repère les défauts sans l'œil
// de l'enseignant.
// Utilisé par tests/bot.html (robot de nuit), tests/questions.html (section figs_extremes) et tests/_galerie.js
// (planche des cas suspects : python3 tools/galerie.py --suspects).
//
// FigCheck.check(svg) → [{ type, detail }] pour un <svg> AFFICHÉ (getBBox, getScreenCTM) :
//   « figure cassée (NaN) », « étiquette hors du cadre », « étiquettes superposées »,
//   « étiquette coupée par un trait » (trait ou point qui passe sur le corps des lettres ; quadrillage et chiffres d'axe
//   à halo exceptés), « trait masqué » (trait recouvert par une surface opaque dessinée après lui : les axes sous le disque),
//   « étiquette loin de son trait » (cote « r = 15 », « 8 cm » à plus de 18 px de tout trait),
//   « proportions » (solides : cône, cylindre, pavé… galette ou aiguille).
// FigCheck.extreme(salt, fn) : exécute fn avec un tirage poussé aux bornes (R.rand renvoie souvent 0 ou presque 1 :
//   valeurs min et max des générateurs, premières et dernières formes), puis rend le hasard normal.
const FigCheck = (() => {
  const SOLIDE = /cône|cylindre|pavé|pyramide|prisme|boule|sphère|cube|cornet|gélule/i;
  const MESURE = /(?:^|\s)[a-zA-Zα-ω]\s*=\s*[\d?]|^\d+(?:[.,]\d+)?\s*(?:mm|cm|dm|m|km)$/; // cote : « r = 15 », « h = ? », « 8 cm »
  const geomSel = "line, polyline, polygon, path, circle, ellipse, rect";
  const inDefs = (el) => !!el.closest("defs, marker, clipPath, mask, pattern, symbol");
  // Point (x, y) de l'élément el → coordonnées du repère du svg.
  const toSvg = (svg, el) => { const a = el.getScreenCTM(), b = svg.getScreenCTM(); if (!a || !b) return null; const m = b.inverse().multiply(a); return (x, y) => { const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; }; };
  const toEl = (svg, el) => { const a = el.getScreenCTM(), b = svg.getScreenCTM(); if (!a || !b) return null; const m = a.inverse().multiply(b); return (x, y) => new DOMPoint(x, y).matrixTransform(m); };
  const visible = (el) => { const cs = getComputedStyle(el); return cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity > 0.05; };
  const stroked = (el) => { const cs = getComputedStyle(el); return cs.stroke && cs.stroke !== "none" && parseFloat(cs.strokeWidth) > 0 && +cs.strokeOpacity > 0.15; };
  const opaqueFill = (el) => { const cs = getComputedStyle(el); return cs.fill && cs.fill !== "none" && !/rgba\([^)]*,\s*0(\.\d+)?\)$/.test(cs.fill) && +cs.fillOpacity * +cs.opacity >= 0.9; };
  // Boîte d'une étiquette (repère du svg) ; core = corps des lettres (sans l'interligne ni les jambages).
  function labels(svg) {
    return [...svg.querySelectorAll("text")].filter((t) => t.textContent.trim() && !inDefs(t) && visible(t)).map((t) => {
      let b; try { b = t.getBBox(); } catch (e) { return null; } if (!b || !b.width) return null;
      const f = toSvg(svg, t); if (!f) return null;
      const c = [f(b.x, b.y), f(b.x + b.width, b.y + b.height)], x0 = Math.min(c[0][0], c[1][0]), x1 = Math.max(c[0][0], c[1][0]), y0 = Math.min(c[0][1], c[1][1]), y1 = Math.max(c[0][1], c[1][1]), h = y1 - y0;
      return { el: t, t: t.textContent.trim(), box: [x0, y0, x1, y1], core: [x0 + 1.5, y0 + 0.28 * h, x1 - 1.5, y0 + 0.82 * h], halo: getComputedStyle(t).paintOrder.startsWith("stroke") || t.classList.contains("f-tick") };
    }).filter(Boolean);
  }
  // Points le long des traits (pas ≈ 1,5 px), dans le repère du svg.
  function strokes(svg) {
    const out = [];
    for (const el of svg.querySelectorAll(geomSel)) {
      if (inDefs(el) || !visible(el)) continue;
      if (el.classList.contains("f-grid")) continue; // quadrillage : les chiffres posés dessus sont voulus
      const small = el.tagName === "circle" && +el.getAttribute("r") <= 6.5 && opaqueFill(el); // point marqué
      if (!small && !stroked(el)) continue;
      const f = toSvg(svg, el); if (!f) continue;
      let len = 0; try { len = el.getTotalLength(); } catch (e) { continue; }
      if (!isFinite(len) || len <= 0) continue;
      const pts = [], n = Math.min(600, Math.max(2, Math.ceil(len / 1.5)));
      for (let i = 0; i <= n; i++) { const p = el.getPointAtLength((len * i) / n); pts.push(f(p.x, p.y)); }
      if (small) { const b = el.getBBox(), c = [f(b.x, b.y), f(b.x + b.width, b.y + b.height)]; pts.push(...[0.25, 0.5, 0.75].flatMap((u) => [0.25, 0.5, 0.75].map((v) => [c[0][0] + u * (c[1][0] - c[0][0]), c[0][1] + v * (c[1][1] - c[0][1])]))); }
      out.push({ el, pts, dash: getComputedStyle(el).strokeDasharray !== "none", small });
    }
    return out;
  }
  const inBox = (p, b) => p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3];
  const boxDist = (p, b) => Math.hypot(Math.max(b[0] - p[0], 0, p[0] - b[2]), Math.max(b[1] - p[1], 0, p[1] - b[3]));
  const short = (s) => "« " + s.slice(0, 22) + " »";
  const nums = (s) => (String(s || "").match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

  function check(svg) {
    const P = [];
    const add = (type, detail) => { if (!P.some((p) => p.type === type)) P.push({ type, detail }); };
    if (/NaN|Infinity/.test(svg.innerHTML)) add("figure cassée (NaN)", (svg.getAttribute("aria-label") || "svg").slice(0, 60));
    const vb = svg.viewBox && svg.viewBox.baseVal; if (!vb || !vb.width) return P;
    const T = labels(svg), S = strokes(svg), aria = svg.getAttribute("aria-label") || "";
    const all = [...svg.querySelectorAll(geomSel)].filter((e) => !inDefs(e)), laterCache = new Map();
    const laterOf = (el) => { if (!laterCache.has(el)) laterCache.set(el, all.slice(all.indexOf(el) + 1).filter((e) => e.isPointInFill && opaqueFill(e) && visible(e) && !(e.tagName === "circle" && +e.getAttribute("r") <= 6.5)).map((e) => [e, toEl(svg, e)]).filter((x) => x[1])); return laterCache.get(el); };
    const covered = (s, p) => laterOf(s.el).some(([e, g]) => e.isPointInFill(g(p[0], p[1])));
    // 1. Hors du cadre.
    for (const x of T) { const b = x.box; if (b[0] < vb.x - 2 || b[1] < vb.y - 2 || b[2] > vb.x + vb.width + 2 || b[3] > vb.y + vb.height + 2) { add("étiquette hors du cadre", short(x.t)); break; } }
    // 2. Superposées (boîtes réduites au corps des lettres).
    outer: for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
      const a = T[i].core, b = T[j].core, w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]);
      if (w > 1 && h > 1) { add("étiquettes superposées", short(T[i].t) + " et " + short(T[j].t)); break outer; }
    }
    // 3. Coupée par un trait (ou posée sur un point).
    for (const x of T) {
      if (x.halo) continue;
      // Points du trait cachés par une surface opaque dessinée après lui (arête cachée d'un solide) : pas vus, pas comptés.
      const hit = S.find((s) => s.pts.filter((p) => inBox(p, x.core) && !covered(s, p)).length >= (s.small ? 1 : 2));
      if (hit) { add("étiquette coupée par un trait", short(x.t) + " par " + (hit.small ? "un point" : (hit.dash ? "un pointillé " : "un trait ") + hit.el.tagName)); break; }
    }
    // 4. Trait masqué : un trait ouvert (ligne, chemin non fermé) dont au moins 70 % est sous une surface opaque dessinée
    //    APRÈS lui (les axes sous le disque du cercle trigonométrique). Les contours fermés (faces, bases) peuvent être en
    //    partie cachés : c'est la perspective.
    for (const s of S) {
      if (s.small || s.pts.length < 4) continue;
      const tag = s.el.tagName; if (!(tag === "line" || tag === "polyline" || (tag === "path" && !/z\s*$/i.test(s.el.getAttribute("d") || "")))) continue;
      if (!laterOf(s.el).length) continue;
      const samp = s.pts.filter((_, i) => i % Math.max(1, Math.floor(s.pts.length / 16)) === 0);
      const cov = samp.filter((p) => covered(s, p)).length;
      if (cov >= 0.7 * samp.length) { add("trait masqué", tag + " (" + Math.round((100 * cov) / samp.length) + " % sous " + laterOf(s.el)[0][0].tagName + ")"); break; }
    }
    // 5. Cote loin de son trait : une cote en couleur (rouge, bleu) doit toucher un trait de sa couleur ; une cote à l'encre,
    //    un trait quelconque (« r = 15 » rouge posé sous l'ellipse noire, à 38 px du rayon rouge : signalé).
    const lines = S.filter((s) => !s.small);
    for (const x of T) {
      if (!MESURE.test(x.t) || /[²³]/.test(x.t)) continue;
      /* 30.11 (lot figures 2) : une inconnue « a = ? » est en couleur d'accent parce qu'elle est DEMANDÉE, pas parce qu'un
         trait de cette couleur lui correspond (« a = ? » posé contre la cathète noire [BC] signalé loin du pointillé rouge) :
         elle suit la règle des cotes à l'encre (un trait quelconque à moins de 18 px). */
      const col = getComputedStyle(x.el).fill, ink = /\?/.test(x.t) || !(x.el.matches(".f-accent, .f-blue") || x.el.hasAttribute("fill") || /fill/.test(x.el.getAttribute("style") || ""));
      const mine = ink ? lines : lines.filter((s) => getComputedStyle(s.el).stroke === col);
      let d = Infinity; for (const s of mine.length ? mine : lines) for (const p of s.pts) { const v = boxDist(p, x.box); if (v < d) d = v; }
      if (d > (ink ? 18 : 14)) { add("étiquette loin de son trait", short(x.t) + " à " + Math.round(d) + " px" + (ink ? "" : " de son trait de couleur")); break; }
    }
    // 6. Proportions des solides (schéma lisible : ni galette ni aiguille).
    if (SOLIDE.test(aria)) {
      if (/cône/i.test(aria)) for (const pg of svg.querySelectorAll("polygon")) {
        const n = nums(pg.getAttribute("points")); if (n.length !== 6) continue;
        const ys = [n[1], n[3], n[5]], xs = [n[0], n[2], n[4]], k = ys.findIndex((y, i) => ys.filter((z) => Math.abs(z - y) < 0.6).length === 1); if (k < 0) continue;
        const o = [0, 1, 2].filter((i) => i !== k), R = Math.abs(xs[o[0]] - xs[o[1]]) / 2, H = Math.abs(ys[k] - ys[o[0]]);
        if (R > 0 && (H / R < 0.6 || H / R > 2.8)) add("proportions", "cône h/r = " + (H / R).toFixed(2).replace(".", ","));
        break;
      }
      if (/cylindre/i.test(aria)) { const e = svg.querySelector("ellipse"), v = [...svg.querySelectorAll("line")].map((l) => [+l.getAttribute("x1"), +l.getAttribute("y1"), +l.getAttribute("x2"), +l.getAttribute("y2")]).filter((l) => Math.abs(l[0] - l[2]) < 0.5);
        if (e && v.length) { const R = +e.getAttribute("rx"), H = Math.max(...v.map((l) => Math.abs(l[3] - l[1]))); if (R > 0 && (H / R < 0.5 || H / R > 3.2)) add("proportions", "cylindre h/r = " + (H / R).toFixed(2).replace(".", ",")); } }
      // Toute pièce du solide plus fine que 10 px alors que la figure en fait plus de 120 : « écrasée ».
      const bb = all.filter((e) => /polygon|rect|ellipse|path/.test(e.tagName) && opaqueFill(e)).map((e) => { try { return e.getBBox(); } catch (x) { return null; } }).filter((b) => b && b.width * b.height > 0);
      for (const b of bb) if (Math.min(b.width, b.height) < 9 && Math.max(b.width, b.height) > 120) { add("proportions", "pièce écrasée " + Math.round(b.width) + " × " + Math.round(b.height) + " px"); break; }
    }
    return P;
  }

  // Tirage aux bornes : 5 appels sur 8 renvoient 0 ou 0,999999 (min / max, première / dernière forme), les autres le hasard
  // normal ; au-delà de 400 appels (boucles de rejet), hasard normal seul.
  function extreme(salt, fn) {
    const orig = R.rand; let n = 0, s = (salt * 2654435761) >>> 0 || 7;
    const bit = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s; };
    R.rand = function () { n++; if (n > 400) return orig.call(R); const b = bit(); if ((b & 7) < 5) return b & 8 ? 0.999999 : 0; return orig.call(R); };
    try { return fn(); } finally { R.rand = orig; }
  }

  // Une figure (HTML d'un ou plusieurs <svg>) : affichée dans une carte de 360 px (largeur téléphone), contrôlée, retirée.
  let host = null;
  function checkHTML(html) {
    if (!host) { host = document.createElement("div"); host.style.cssText = "position:absolute;left:0;top:0;width:340px;visibility:visible"; host.className = "figwrap"; document.body.appendChild(host); }
    host.innerHTML = html; const out = [];
    for (const svg of host.querySelectorAll("svg")) { if (svg.closest("button, .keypad")) continue; try { out.push(...check(svg)); } catch (e) { out.push({ type: "contrôle impossible", detail: String(e).slice(0, 80) }); } }
    host.innerHTML = ""; return out;
  }

  // Balayage direct des figures paramétrées des solides et des angles (cas extrêmes : rapports h/r, angles particuliers).
  function sweeps() {
    const S = [], add = (n, f) => S.push([n, f]);
    for (const a of [0, 15, 30, 45, 60, 75, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360]) { add("FIG.unitCircle(" + a + ")", () => FIG.unitCircle(a)); add("FIG.unitCircle(" + a + ", ?)", () => FIG.unitCircle(a, "?")); }
    for (const [r, h] of [[15, 8], [20, 3], [2, 30], [1, 12], [9, 12], [6, 8], [12, 5]]) { add("FIG.cone(r = " + r + ", h = " + h + ")", () => FIG.cone("r = " + r, "h = " + h)); add("FIG.cone(d = " + 2 * r + ", h = " + h + " cm)", () => FIG.cone("d = " + 2 * r + " cm", "h = " + h + " cm")); add("FIG.cone(r = " + r + ", g = " + (h + r) + ")", () => FIG.cone("r = " + r, "g = " + (h + r))); add("FIG.cylinder(r = " + r + ", h = " + h + ")", () => FIG.cylinder("r = " + r + " cm", "h = " + h + " cm")); add("FIG.iceCone(" + r + ", " + h + ")", () => FIG.iceCone("r = " + r + " cm", "h = " + h + " cm", r, h)); }
    for (const [a, b, c] of [[1, 1, 30], [30, 1, 1], [1, 30, 1], [10, 10, 10], [2, 3, 50]]) add("FIG.box(" + [a, b, c] + ")", () => FIG.box(a + " cm", b + " cm", c + " cm"));
    for (const a of [12, 20, 30, 45, 60, 70, 78]) { add("FIG.trigTriangle(" + a + "°)", () => FIG.trigTriangle(["adj", "opp", "hyp"], a + "°")); add("FIG.trigTriangle(α ?, " + a + "°)", () => FIG.trigTriangle(["100", "15", ""], "α ?", a)); }
    for (const a of [30, 60, 90, 120, 150, 170]) add("FIG.circleAngles(" + a + "°)", () => FIG.circleAngles(a + "°", "?"));
    for (const a of [10, 30, 45, 90, 150, 270]) add("FIG.sector(" + a + "°)", () => FIG.sector("r = 12", a, a + "°"));
    for (const v of [-1, -0.87, -0.5, 0, 0.5, 0.71, 0.87, 1]) { add("FIG.unitLine(y, " + v + ")", () => FIG.unitLine("y", v, "y = " + v)); add("FIG.unitLine(x, " + v + ")", () => FIG.unitLine("x", v, "x = " + v)); }
    for (const r of ["1", "3", "25", "2,5"]) { add("FIG.sphere(r = " + r + ")", () => FIG.sphere("r = " + r + " cm")); add("FIG.halfBall(r = " + r + ")", () => FIG.halfBall("r = " + r + " cm")); }
    add("FIG.pyramid(apo)", () => FIG.pyramid("12 cm", "", { apo: "15 cm" })); add("FIG.pyramid(h)", () => FIG.pyramid("12 cm", "h = 12")); add("FIG.pyramid(h, apo)", () => FIG.pyramid("12 cm", "h = 8", { apo: "a" }));
    return S;
  }
  // Famille corrigée le 30.11 (solides, cercle trigonométrique, angles) : un défaut y fait échouer la section figs_extremes.
  const FAMILLE = /cône|cylindre|boule|cornet|cercle trigonométrique|triangle rectangle et angle|secteur|pyramide|pavé|cube|\bangles?\b/i;
  return { check, checkHTML, extreme, sweeps, SOLIDE, FAMILLE };
})();
if (typeof module !== "undefined") module.exports = FigCheck;
