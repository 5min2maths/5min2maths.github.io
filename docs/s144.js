








(function () {
if (typeof ACTIVE === "undefined") return;

const nb = (v) => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "−");
const n0 = (v) => String(v).replace("-", "−");
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const svg = (w, h, g, lab) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T = (x, y, s, a = "middle", sz = 12, cls = "f-txt") => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const Tx = (x, y, s, a, sz, ex) => `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" class="f-txt" text-anchor="${a}" font-size="${sz}"${(ex || "").replace(/ fill="([^"]+)"/, ' style="fill:$1"')}>${s}</text>`;
const L = (x1, y1, x2, y2, cls = "f-line", w = 1.6) => `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" class="${cls}" stroke-width="${w}"/>`;
const plain = (html) => `<div class="act-out">${html}</div>`;
const tu = (x) => " ; tu proposes <b>" + nb(x) + "</b>";
const dot = (col, lab) => `<circle r="9" fill="${col}" stroke="var(--paper)" stroke-width="2.5"/>` + (lab ? `<text y="-14" text-anchor="middle" class="f-txt" font-size="13" font-weight="700">${lab}</text>` : "");



const hunt = (o) => Object.assign(hunt0(o), { o, mk: hunt0 });
const hunt0 = (o) => (box, onWin) => {
let x = null, step = 0;
const draw = () => {
const s = Math.min(step, o.wins.length - 1), fig = x === null ? (o.blank ? o.blank(s) : "") : o.show(x, s);
box.innerHTML = fig + actAnswerHtml(o.label || "Ta réponse") + (o.note ? `<div class="small muted">${o.note}</div>` : "");
const inp = box.querySelector(".act-in"); if (x !== null) inp.value = nb(x).replace("−", "-");
const go = () => { const v = Number(String(inp.value).replace(/,/g, ".").replace("−", "-").replace(/\s|'/g, "").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/, (m, u, w) => String(u / w)));
if (inp.value.trim() === "" || !isFinite(v)) { $hint(box, "Tape un nombre."); return; }
x = v; draw(); if (!check()) $hint(box, o.miss || (box.querySelector("svg.fig") ? "Pas encore : regarde la figure, puis recalcule." : "Pas encore : relis le coup de pouce, puis recalcule.")); };
actAnswerBind(box, go);
};
const check = () => { if (step >= o.wins.length) return false; const m = o.wins[step](x); if (m) { onWin(step, m); step++; x = null; draw(); return true; } return false; };
draw();
};
const W = (target, msg) => (x) => (Math.abs(x - target) < 1e-9 ? msg : "");

const guide = (cp, wins) => hunt({ ask: true, label: "Ta réponse", show: (x, s) => plain(cp[s] + tu(x)), wins });


window.AMP34H = { nb, n0, clamp, svg, T, Tx, L, plain, tu, dot, hunt, hunt0, W, guide };
})();


