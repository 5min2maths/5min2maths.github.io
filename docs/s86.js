














const VISU = (() => {
const nb = (v, d = 2) => String(+(+v).toFixed(d)).replace(".", ",").replace("-", "−");
const T = (x, y, s, a = "middle", sz = 11, cls = "f-txt") => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L = (x1, y1, x2, y2, cls = "f-line", w = 1.5, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const P = (pts) => pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
const calme = () => { try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } };


const ctlHtml = (o) => `<div class="vz-ctl">${calme() ? "" : `<button type="button" class="vz-play" aria-label="Lancer l'animation">▶</button>`}
    <label class="vz-range"><span class="small muted">${o.lab}</span><input type="range" min="${o.min}" max="${o.max}" step="${o.step}" value="${o.val}" aria-label="${o.lab}"></label></div>`;

const anime = (box, o, get, set) => {
const btn = box.querySelector(".vz-play"), rg = box.querySelector(".vz-ctl input");
let on = false, last = 0, cur = 0;
const snap = (v) => Math.round(v / o.pas) * o.pas;
const stop = () => { on = false; if (btn) { btn.textContent = "▶"; btn.setAttribute("aria-label", "Lancer l'animation"); } };
const tick = (now) => {
if (!on) return;
if (!box.isConnected) { stop(); return; }
const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
cur += (dt * (o.max - o.min)) / o.dur;
if (cur >= o.max) { set(o.max); stop(); return; }
set(+snap(cur).toFixed(6)); requestAnimationFrame(tick);
};
if (btn) btn.onclick = () => {
if (on) { stop(); return; }
if (get() >= o.max - 1e-9) set(o.min);
cur = get(); on = true; last = 0; btn.textContent = "❚❚"; btn.setAttribute("aria-label", "Mettre en pause"); requestAnimationFrame(tick);
};
rg.addEventListener("input", () => { stop(); set(+rg.value); });
return { stop };
};

return { _h: { nb, T, L, P, calme, ctlHtml, anime }, lesson: {}, TITRES: {} };
})();




(() => {
const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;
const cl = (v) => Math.max(0, Math.min(1, v));
const R = (X, Y, x0, y0, x1, y1, cls, op = 1) => `<rect x="${X(x0).toFixed(1)}" y="${Y(y1).toFixed(1)}" width="${(X(x1) - X(x0)).toFixed(1)}" height="${(Y(y0) - Y(y1)).toFixed(1)}" class="${cls}"${op < 1 ? ` opacity="${op.toFixed(2)}"` : ""}/>`;
const seg = (box, sel, cb) => box.querySelectorAll(sel + " button").forEach((b) => (b.onclick = () => { box.querySelectorAll(sel + " button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); cb(b.dataset.m); }));


const idrem = (box) => {
const a = 5, b = 2, u = 25, X = (x) => 58 + x * u, Y = (y) => 198 - y * u;
const MODES = { plus: "(a + b)²", moins: "(a − b)²", diff: "(a + b)(a − b)" };
const st = { p: calme() ? 100 : 0, m: "plus" };
box.innerHTML = `<p class="vz-sens">Un produit, c'est une aire : regarde les morceaux du carré.</p>
      <div class="seg vz-mode" role="group" aria-label="identité">${Object.entries(MODES).map(([k, v], i) => `<button type="button" data-m="${k}" aria-pressed="${!i}">${v}</button>`).join("")}</div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="aires des morceaux d'un carré de côté a + b ou a − b"></svg>
      ${ctlHtml({ lab: "Construction (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
const lab = (x, y, t, sz = 13, cls = "f-txt vz-lab") => T(X(x), Y(y) + sz * 0.35, t, "middle", sz, cls);
const cote = (x0, x1, y, t) => L(X(x0) + 1, Y(y), X(x1) - 1, Y(y), "f-grid", 1.2) + L(X(x0), Y(y) - 4, X(x0), Y(y) + 4, "f-grid", 1.2) + L(X(x1), Y(y) - 4, X(x1), Y(y) + 4, "f-grid", 1.2) + T((X(x0) + X(x1)) / 2, Y(y) + 14, t, "middle", 11);
const coteV = (y0, y1, x, t) => L(X(x), Y(y0) - 1, X(x), Y(y1) + 1, "f-grid", 1.2) + L(X(x) - 4, Y(y0), X(x) + 4, Y(y0), "f-grid", 1.2) + L(X(x) - 4, Y(y1), X(x) + 4, Y(y1), "f-grid", 1.2) + T(X(x) - 6, (Y(y0) + Y(y1)) / 2 + 4, t, "end", 11);
const draw = () => {
const p = st.p / 100; let g = "", txt = "";
if (st.m === "plus") {
const s1 = cl(p * 4), s2 = cl(p * 4 - 1), s3 = cl(p * 4 - 2), s4 = cl(p * 4 - 3);
g += R(X, Y, 0, 0, a + b, a + b, "vz-cadre");
if (s1 > 0) g += R(X, Y, 0, 0, a, a, "vz-a", s1) + (s1 > 0.6 ? lab(a / 2, a / 2, "a²") + lab(a / 2, a / 2 - 0.8, "25", 11, "f-txt") : "");
if (s2 > 0) g += `<g transform="translate(${((1 - s2) * 40).toFixed(1)} 0)">` + R(X, Y, a, 0, a + b, a, "vz-ab", s2) + (s2 > 0.6 ? lab(a + b / 2, a / 2, "ab") + lab(a + b / 2, a / 2 - 0.8, "10", 11, "f-txt") : "") + "</g>";
if (s3 > 0) g += `<g transform="translate(0 ${(-(1 - s3) * 30).toFixed(1)})">` + R(X, Y, 0, a, a, a + b, "vz-ab", s3) + (s3 > 0.6 ? lab(a / 2, a + b / 2 + 0.25, "ab") + lab(a / 2 + 1.3, a + b / 2 + 0.25, "10", 11, "f-txt") : "") + "</g>";
if (s4 > 0) g += R(X, Y, a + b / 2 - (b / 2) * s4, a + b / 2 - (b / 2) * s4, a + b / 2 + (b / 2) * s4, a + b / 2 + (b / 2) * s4, "vz-b") + (s4 > 0.6 ? lab(a + b / 2, a + b / 2 + 0.25, "b²") + lab(a + b / 2, a + b / 2 - 0.6, "4", 11, "f-txt") : "");
g += cote(0, a, -0.6, "a = 5") + cote(a, a + b, -0.6, "b = 2") + coteV(0, a, -0.4, "a") + coteV(a, a + b, -0.4, "b");
const t = [s1 >= 1 && "a² = 25", s2 >= 1 && "ab = 10", s3 >= 1 && "ab = 10", s4 >= 1 && "b² = 4"].filter(Boolean);
txt = `<div>côté a + b = 7 : aire (a + b)² = 7² = <b>49</b></div><div>morceaux : ${t.length ? t.join(" + ") : "…"}</div>`
+ (p >= 1 ? `<div><b class="vz-v">(a + b)² = a² + 2ab + b²</b> : 25 + 10 + 10 + 4 = 49</div><div class="small vz-fin">Piège : a² + b² = 25 + 4 = 29, pas 49. Il manque les deux rectangles ab.</div>` : "");
} else if (st.m === "moins") {
const s1 = cl(p * 3), s2 = cl(p * 3 - 1), s3 = cl(p * 3 - 2);
g += R(X, Y, 0, 0, a, a, "vz-a");
if (s1 > 0) g += R(X, Y, a - b, 0, a, a, "vz-moins", s1) + (s1 > 0.6 ? lab(a - b / 2, a / 2 + 0.6, "− ab") : "");
if (s2 > 0) g += R(X, Y, 0, 0, a, b, "vz-moins", s2) + (s2 > 0.6 ? lab((a - b) / 2, b / 2, "− ab") : "");
if (s2 > 0.6 && s3 < 1) g += lab(a - b / 2, b / 2 + 0.2, "2 fois", 10, "f-txt");
if (s3 > 0) g += R(X, Y, a - b, 0, a, b, "vz-b", s3) + (s3 > 0.6 ? lab(a - b / 2, b / 2, "+ b²", 12) : "");
g += `<rect x="${X(0).toFixed(1)}" y="${Y(a).toFixed(1)}" width="${((a - b) * u).toFixed(1)}" height="${((a - b) * u).toFixed(1)}" class="vz-reste"${p >= 1 ? "" : ' opacity="0"'}/>` + (p >= 1 ? lab((a - b) / 2, b + (a - b) / 2, "(a − b)²", 12) : "");
g += cote(0, a - b, -0.6, "a − b = 3") + cote(a - b, a, -0.6, "b = 2") + coteV(0, a, -0.4, "a = 5");
txt = `<div>on part du carré a² = 25</div><div>${s1 >= 1 ? "− ab = 10" : ""}${s2 >= 1 ? " ; − ab = 10 : le coin b² est retiré deux fois" : ""}${s3 >= 1 ? " ; on le rend : + b² = 4" : ""}</div>`
+ (p >= 1 ? `<div><b class="vz-v">(a − b)² = a² − 2ab + b²</b> : 25 − 10 − 10 + 4 = 9 = 3²</div>` : "");
} else {
const s1 = cl(p / 0.3), s2 = cl((p - 0.35) / 0.65);

g += R(X, Y, 0, 0, a - b, a, "vz-a");
if (s1 < 1) g += R(X, Y, a - b, a - b, a, a, "vz-a", 1 - s1) + R(X, Y, a - b, a - b, a, a, "vz-moins", s1) + (s1 > 0.4 ? lab(a - b / 2, a - b / 2, "− b²", 12) : "");
const c0 = [a - b / 2, (a - b) / 2], c1 = [(a - b) / 2, a + b / 2], c = [c0[0] + (c1[0] - c0[0]) * s2, c0[1] + (c1[1] - c0[1]) * s2], th = (-Math.PI / 2) * s2;
const pts = [[-b / 2, -(a - b) / 2], [b / 2, -(a - b) / 2], [b / 2, (a - b) / 2], [-b / 2, (a - b) / 2]].map(([x, y]) => [X(c[0] + x * Math.cos(th) - y * Math.sin(th)), Y(c[1] + x * Math.sin(th) + y * Math.cos(th))]);
g += `<polygon points="${P(pts)}" class="vz-ab"/>` + (s2 > 0 && s2 < 1 ? "" : lab(c[0], c[1], s2 >= 1 ? "b(a − b)" : "", 11));
if (s2 >= 1) g += `<rect x="${X(0).toFixed(1)}" y="${Y(a + b).toFixed(1)}" width="${((a - b) * u).toFixed(1)}" height="${((a + b) * u).toFixed(1)}" class="vz-reste"/>` + coteV(0, a + b, -0.4, "a + b = 7");
else g += coteV(0, a, -0.4, "a = 5");
g += cote(0, a - b, -0.6, "a − b = 3") + (s2 < 1 ? cote(a - b, a, -0.6, "b") : "");
txt = `<div>a² − b² = 25 − 4 = <b>21</b> : le carré sans son coin</div>`
+ (p >= 1 ? `<div>on déplace la bande : un rectangle 3 × 7 = 21</div><div><b class="vz-v">(a + b)(a − b) = a² − b²</b></div>` : `<div class="small muted">${s1 >= 1 ? "la bande de droite tourne et se pose en haut…" : "on enlève le coin b²…"}</div>`);
}
svg.innerHTML = g; out.innerHTML = txt;
if (+rg.value !== st.p) rg.value = st.p;
};
const set = (v) => { st.p = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
seg(box, ".vz-mode", (m) => { st.m = m; set(calme() ? 100 : 0); });
draw(); anime(box, { min: 0, max: 100, dur: 6, pas: 1 }, () => st.p, set);
const ctl = { st, set, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), kind: "idrem" }; box.__visu = ctl; return ctl;
};


const pyth = (box) => {
const FORMES = { t34: [3, 4], t25: [2, 5] };
const st = { p: calme() ? 100 : 0, m: "t34" };
box.innerHTML = `<p class="vz-sens">Même grand carré, mêmes quatre triangles : la place libre garde la même aire.</p>
      <div class="seg vz-mode" role="group" aria-label="triangle"><button type="button" data-m="t34" aria-pressed="true">a = 3, b = 4</button><button type="button" data-m="t25" aria-pressed="false">a = 2, b = 5</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 236" role="img" aria-label="quatre triangles rectangles déplacés dans un carré de côté a + b"></svg>
      ${ctlHtml({ lab: "Déplacement des triangles (%)", min: 0, max: 100, step: 1, val: st.p })}<div class="vz-out" aria-live="off"></div>`;
const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
const draw = () => {
const [a, b] = FORMES[st.m], s = a + b, u = 182 / s, X = (x) => 69 + x * u, Y = (y) => 210 - y * u, p = st.p / 100;
const k1 = cl(p * 3), k3 = cl(p * 3 - 1), k4 = cl(p * 3 - 2);

const tri = (pts, dx, dy) => `<polygon points="${P(pts.map(([x, y]) => [X(x + dx), Y(y + dy)]))}" class="vz-tri"/>`;
let g = R(X, Y, 0, 0, s, s, "vz-cadre");

const f0 = 1 - cl(p * 1.5), f1 = cl(p * 3 - 2);
if (f0 > 0) g += `<polygon points="${P([[a, 0], [s, a], [b, s], [0, b]].map(([x, y]) => [X(x), Y(y)]))}" class="vz-c" opacity="${f0.toFixed(2)}"/>` + T(X(s / 2), Y(s / 2) + 5, "c²", "middle", 15, "f-txt vz-lab");
if (f1 > 0) g += R(X, Y, 0, 0, a, a, "vz-a", f1) + R(X, Y, a, a, s, s, "vz-b", f1) + (f1 > 0.7 ? T(X(a / 2), Y(a / 2) + 5, "a²", "middle", 14, "f-txt vz-lab") + T(X(a + b / 2), Y(a + b / 2) + 5, "b²", "middle", 14, "f-txt vz-lab") : "");
g += tri([[a, 0], [s, 0], [s, a]], 0, 0) + tri([[0, 0], [a, 0], [0, b]], 0, a * k1) + tri([[s, a], [s, s], [b, s]], -b * k3, 0) + tri([[b, s], [0, s], [0, b]], a * k4, -b * k4);
if (f0 > 0.5) g += T(X(a / 2), Y(0) + 14, "a", "middle", 11) + T(X(a + b / 2), Y(0) + 14, "b", "middle", 11) + T((X(a) + X(s)) / 2 + 8, (Y(0) + Y(a)) / 2 + 4, "c", "start", 12, "f-txt vz-lab");
else g += T(X(a / 2), Y(0) + 14, "a", "middle", 11) + T(X(a + b / 2), Y(0) + 14, "b", "middle", 11);
svg.innerHTML = g;
const c2 = a * a + b * b, c = Math.sqrt(c2);
out.innerHTML = `<div>grand carré : côté a + b = ${s}, aire ${s * s} ; quatre triangles : 4 · ${a} · ${b} ÷ 2 = ${2 * a * b}</div>`
+ `<div>place libre : ${s * s} − ${2 * a * b} = <b>${c2}</b>${p <= 0 ? " = c² (le carré incliné)" : p >= 1 ? ` = a² + b² = ${a * a} + ${b * b}` : " (elle change de forme, pas d'aire)"}</div>`
+ (p >= 1 ? `<div><b class="vz-v">c² = a² + b²</b> : c² = ${c2}, c = ${Number.isInteger(c) ? c : "√" + c2 + " ≈ " + nb(c, 2)}</div>` : "");
if (+rg.value !== st.p) rg.value = st.p;
};
const set = (v) => { st.p = Math.max(0, Math.min(100, Math.round(+v))); draw(); };
seg(box, ".vz-mode", (m) => { st.m = m; set(calme() ? 100 : 0); });
draw(); anime(box, { min: 0, max: 100, dur: 6, pas: 1 }, () => st.p, set);
const ctl = { st, set, mode: (m) => box.querySelector('.vz-mode button[data-m="' + m + '"]').click(), kind: "pyth" }; box.__visu = ctl; return ctl;
};

Object.assign(VISU, { idrem, pyth });
Object.assign(VISU.lesson, { idrem: "idrem", pyth: "pyth" });
Object.assign(VISU.TITRES, { idrem: "Identités remarquables en aires", pyth: "Pythagore en déplaçant des triangles" });
})();


