
(() => {
const { nb, T, L, P, calme, ctlHtml, anime } = VISU._h;

const debit = (box) => {
const a = 2, b = 0.5, TM = 8, d = (t) => a + b * t, V = (t) => a * t + (b * t * t) / 2, CAP = 40;
const st = { t: calme() ? 4 : 0 };

const X = (t) => 34 + t * 23.5, Yd = (v) => 166 - v * 20, Yv = (v) => 330 - v * 3.4;
const cx0 = 248, cx1 = 308, cy0 = 54, cy1 = 166, Yc = (v) => cy1 - (v / CAP) * (cy1 - cy0);
box.innerHTML = `<p class="vz-sens">L'aire sous le débit, c'est le volume.</p><svg class="fig vz-fig" viewBox="0 0 320 352" role="img" aria-label="débit d'un robinet, aire sous la courbe et volume dans la cuve"></svg>
      ${ctlHtml({ lab: "Temps t (min)", min: 0, max: TM, step: 0.1, val: st.t })}<div class="vz-out" aria-live="off"></div>`;
const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
const draw = () => {
const t = st.t, dt = d(t), vt = V(t);
let g = "";

for (let k = 0; k <= TM; k++) g += L(X(k), Yd(0), X(k), Yd(7), "f-grid", 0.6);
for (let k = 0; k <= 7; k++) g += L(X(0), Yd(k), X(TM), Yd(k), "f-grid", 0.6);
g += L(X(0), Yd(0), X(TM) + 4, Yd(0)) + L(X(0), Yd(0), X(0), Yd(7) - 4);
for (let k = 0; k <= TM; k += 2) g += T(X(k), Yd(0) + 13, k);
for (let k = 2; k <= 6; k += 2) g += T(X(0) - 5, Yd(k) + 4, k, "end");
g += T(X(0) + 4, 14, "débit d (L/min)", "start", 11, "f-txt vz-lab");

if (t > 0) g += `<polygon class="f-fill2 vz-trap" data-pts="0,0 0,${a} ${t},${dt} ${t},0" points="${P([[X(0), Yd(0)], [X(0), Yd(a)], [X(t), Yd(dt)], [X(t), Yd(0)]])}"/>`;
if (t > 1.2) g += T((X(0) + X(t)) / 2, Yd(0) - 10, "aire = " + nb(vt, 1), "middle", 11, "f-txt f-blue");

g += L(X(0), Yd(a), X(t), Yd(dt), "f-accent", 2.6);
g += `<circle cx="${X(t)}" cy="${Yd(dt)}" r="4" class="f-dot"/>`;
g += L(X(t), Yd(dt), X(t), Yv(0), "f-grid", 1.2, "3 3");

g += `<rect x="${cx0}" y="${Yc(vt).toFixed(1)}" width="${cx1 - cx0}" height="${(cy1 - Yc(vt)).toFixed(1)}" class="vz-eau"/>`;
g += `<path d="M${cx0} ${cy0 - 6} V${cy1} H${cx1} V${cy0 - 6}" class="f-line" stroke-width="2" fill="none"/>`;
for (let k = 10; k <= CAP; k += 10) g += L(cx1 - 8, Yc(k), cx1, Yc(k), "f-line", 1) + T(cx1 + 2, Yc(k) + 4, k, "start", 9);
g += T((cx0 + cx1) / 2, cy1 + 14, "cuve (L)", "middle", 10);
g += `<path d="M316 18 H282 V30" class="f-line" stroke-width="6" fill="none" stroke-linecap="round"/>`;
if (t < TM) g += `<rect x="${(282 - dt * 0.7).toFixed(1)}" y="33" width="${(dt * 1.4).toFixed(1)}" height="${(Yc(vt) - 33).toFixed(1)}" class="vz-filet"/>`;

for (let k = 0; k <= TM; k++) g += L(X(k), Yv(0), X(k), Yv(35), "f-grid", 0.6);
for (let k = 0; k <= 30; k += 10) g += L(X(0), Yv(k), X(TM), Yv(k), "f-grid", 0.6) + (k ? T(X(0) - 5, Yv(k) + 4, k, "end") : "");
g += L(X(0), Yv(0), X(TM) + 4, Yv(0)) + L(X(0), Yv(0), X(0), Yv(35) - 4);
for (let k = 0; k <= TM; k += 2) g += T(X(k), Yv(0) + 13, k);
g += T(X(TM) + 2, Yv(0) - 4, "t", "end", 11, "f-txt vz-lab") + T(X(TM) + 2, Yd(0) - 4, "t", "end", 11, "f-txt vz-lab");
g += T(X(0) + 4, Yv(35) + 2, "volume V (L)", "start", 11, "f-txt vz-lab");
const pts = []; for (let i = 0; i <= 40; i++) { const s = (t * i) / 40; pts.push([X(s), Yv(V(s))]); }
if (t > 0) g += `<polyline points="${P(pts)}" class="f-line vz-prim" fill="none" stroke-width="2.4"/>`;
g += `<circle cx="${X(t)}" cy="${Yv(vt)}" r="4" class="f-dot"/>`;
svg.innerHTML = g;
out.innerHTML = `<div>t = <b>${nb(t)}</b> min · débit d(${nb(t)}) = <b>${nb(dt)}</b> L/min</div>
        <div>aire du trapèze = (${nb(a)} + ${nb(dt)}) ÷ 2 · ${nb(t)} ${Math.abs(vt - +vt.toFixed(2)) < 1e-9 ? "=" : "≈"} <b class="vz-v">${nb(vt)}</b> → V(${nb(t)}) = <b>${nb(vt)} L</b> dans la cuve</div>
        ${t >= TM - 1e-9 ? `<div class="small vz-fin">La courbe du bas monte de plus en plus vite : sa pente à chaque instant, c'est le débit. V est une primitive de d : on l'obtient en accumulant l'aire sous d.</div>` : `<div class="small muted">la courbe du bas : V(t), le volume accumulé depuis t = 0</div>`}`;
if (+rg.value !== +t.toFixed(1)) rg.value = t;
};
const set = (v) => { st.t = Math.max(0, Math.min(TM, +v)); draw(); };
draw(); anime(box, { min: 0, max: TM, dur: 7, pas: 0.1 }, () => st.t, set);
const ctl = { st, set, d, V, kind: "debit" }; box.__visu = ctl; return ctl;
};


const revol = (box) => {
const H = 4, MODES = { cyl: { f: () => 2, lab: "f(x) = 2", nom: "cylindre" }, cone: { f: (x) => x / 2, lab: "f(x) = x ÷ 2", nom: "cône" } };
const st = { a: calme() ? 270 : 0, m: "cyl", disks: false, n: 4 };
const s = 38, k = 0.34, X = (x) => 46 + x * s, Y0 = 112;

const Q = (x, r, ph) => { const p = (ph * Math.PI) / 180; return [X(x) - k * s * r * Math.sin(p), Y0 - s * r * Math.cos(p)]; };
const arc = (x, r, p0, p1, cls, w, dash) => { if (p1 <= p0 || r <= 0) return ""; const pts = []; for (let p = p0; p < p1; p += 5) pts.push(Q(x, r, p)); pts.push(Q(x, r, p1));
return `<polyline points="${P(pts)}" class="${cls}" fill="none" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`; };
box.innerHTML = `<p class="vz-sens">Le graphe tourne autour de l'axe des x : il dessine un solide.</p>
      <div class="seg vz-mode" role="group" aria-label="fonction"><button type="button" data-m="cyl" aria-pressed="true">f(x) = 2</button><button type="button" data-m="cone" aria-pressed="false">f(x) = x ÷ 2</button></div>
      <svg class="fig vz-fig" viewBox="0 0 320 228" role="img" aria-label="rotation du graphe de f autour de l'axe des x"></svg>
      ${ctlHtml({ lab: "Angle de rotation (°)", min: 0, max: 360, step: 5, val: st.a })}
      <label class="vz-chk"><input type="checkbox" class="vz-disks"> voir les disques</label>
      <div class="vz-nd" hidden>${'<div class="act-stepper"><button type="button" data-n="-1" aria-label="moins de disques">−</button><b class="vz-n"></b><button type="button" data-n="1" aria-label="plus de disques">+</button></div>'}</div>
      <div class="vz-out"></div>`;
const svg = box.querySelector("svg"), out = box.querySelector(".vz-out"), rg = box.querySelector(".vz-ctl input");
const draw = () => {
const M = MODES[st.m], f = M.f, a = st.a, r = f(H);
let g = L(X(-0.6), Y0, X(H + 1.6), Y0, "f-line", 1.4) + `<path d="M${X(H + 1.6)} ${Y0} l-7 -4 v8 z" class="f-txt"/>` + T(X(H + 1.6), Y0 + 16, "x", "end", 12, "f-txt vz-lab");

const NX = st.m === "cyl" ? 1 : 8;
if (!st.disks) for (let p = 0; p < a; p += 10) { const p1 = Math.min(a, p + 10);
for (let i = 0; i < NX; i++) { const x0 = (H * i) / NX, x1 = (H * (i + 1)) / NX; g += `<polygon points="${P([Q(x0, f(x0), p), Q(x1, f(x1), p), Q(x1, f(x1), p1), Q(x0, f(x0), p1)])}" class="vz-surf"/>`; } }

const cerc = (x) => { const rr = f(x); return arc(x, rr, 0, Math.min(a, 180), "vz-cercle", 1.6) + arc(x, rr, 180, Math.max(180, a), "vz-cercle", 1.3, x < H ? "4 3" : ""); };
if (st.disks) {
const n = st.n, dx = H / n; let v = 0;
for (let i = 0; i < n; i++) { const x0 = i * dx, x1 = x0 + dx, rr = f(x0 + dx / 2); v += rr * rr * dx;
g += `<polygon points="${P([Q(x0, rr, 0), Q(x1, rr, 0), Q(x1, rr, 180), Q(x0, rr, 180)])}" class="vz-disque"/>` + arc(x0, rr, 0, 180, "vz-cercle", 1.2);
g += `<ellipse cx="${X(x1)}" cy="${Y0}" rx="${(k * s * rr).toFixed(1)}" ry="${(s * rr).toFixed(1)}" class="vz-disque vz-face"/>`; }
st.somme = v;
} else { g += cerc(H); if (st.m === "cyl") g += cerc(0); }

if (!st.disks) for (let p = 45; p < a; p += 45) g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), p)))}" class="vz-gen" fill="none"/>`;
g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), 0)))}" class="f-line" fill="none" stroke-width="2"/>`;
g += `<polyline points="${P([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => Q((H * i) / 8, f((H * i) / 8), a)))}" class="f-accent vz-profil" fill="none" stroke-width="3"/>`;
if (st.m === "cyl") g += L(...Q(0, 0, 0), ...Q(0, f(0), a), "f-accent", 2) + L(...Q(H, 0, 0), ...Q(H, r, a), "f-accent", 2);
else g += L(...Q(H, 0, 0), ...Q(H, r, a), "f-accent", 2);

g += T(X(H / 2), 222, "h = " + H, "middle", 11) + L(X(0), 210, X(H), 210, "f-grid", 1.2) + L(X(0), 205, X(0), 215, "f-grid", 1.2) + L(X(H), 205, X(H), 215, "f-grid", 1.2);
g += L(X(H) + 26, Y0, X(H) + 26, Y0 - s * r, "f-grid", 1.2) + T(X(H) + 30, Y0 - (s * r) / 2 + 4, "r = " + nb(r), "start", 11);
g += T(X(0) - 2, 16, M.lab + (st.m === "cyl" ? "" : " : à x = " + H + ", f = " + nb(r)), "start", 11, "f-txt vz-lab");
svg.innerHTML = g;
const cyl = st.m === "cyl", Vex = cyl ? 4 * H : (H ** 3) / 12;
out.innerHTML = `<div>angle : <b>${a}°</b>${a >= 360 ? ` · un tour complet : un <b>${M.nom}</b>` : ""}</div>`
+ (cyl ? `<div>V = π r² h = π · 2² · ${H} = <b>${nb(Vex)}π</b> ≈ ${nb(Math.PI * Vex)}</div><div>V = π ∫₀⁴ f(x)² dx = π ∫₀⁴ 2² dx = π · 4 · ${H} = ${nb(Vex)}π</div>`
: `<div>V = π ∫₀⁴ (x ÷ 2)² dx = π ∫₀⁴ x²/4 dx = π · 4³/12 = <b>16π/3</b> ≈ ${nb(Math.PI * Vex)}</div><div class="small">le tiers du cylindre de même rayon et de même hauteur (16π) : V = (1/3) π r² h</div>`)
+ (st.disks ? `<div class="small vz-somme">${st.n} disques d'épaisseur ${nb(H / st.n)} : π · somme des f(xᵢ)² · ${nb(H / st.n)} = <b>${nb(st.somme, 3)}π</b>${Math.abs(st.somme - Vex) < 1e-9 ? " (exact : tous les disques ont le rayon 2)" : " ≈ " + nb(Vex, 3) + "π avec plus de disques"}</div>` : `<div class="small muted">chaque tranche fine est un disque d'aire π f(x)² : V = π ∫ f(x)² dx</div>`);
box.querySelector(".vz-n").textContent = st.n + " disques";
if (+rg.value !== a) rg.value = a;
};
const set = (v) => { st.a = Math.max(0, Math.min(360, Math.round(+v))); draw(); };
box.querySelectorAll(".vz-mode button").forEach((b) => (b.onclick = () => { st.m = b.dataset.m; box.querySelectorAll(".vz-mode button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
box.querySelector(".vz-disks").onchange = (e) => { st.disks = e.target.checked; box.querySelector(".vz-nd").hidden = !st.disks; draw(); };
box.querySelectorAll(".vz-nd button").forEach((b) => (b.onclick = () => { st.n = Math.max(2, Math.min(32, +b.dataset.n > 0 ? st.n * 2 : st.n / 2)); draw(); }));
draw(); anime(box, { min: 0, max: 360, dur: 5, pas: 1 }, () => st.a, set);
const ctl = { st, set, mode: (m) => { box.querySelector('.vz-mode button[data-m="' + m + '"]').click(); }, kind: "revol" }; box.__visu = ctl; return ctl;
};

Object.assign(VISU, { debit, revol });
Object.assign(VISU.lesson, { integrale: "debit", primitives: "debit", volrev: "revol" });
Object.assign(VISU.TITRES, { debit: "Débit d'eau et intégrale", revol: "Solide de révolution" });
})();

