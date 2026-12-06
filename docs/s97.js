








(() => {
const FRV = { thales: ["ombre", "agrand"], simil: ["agrand", "homothetie"], agrand: "agrand", rotation: "calque", pctvar: "pctsucc", tabval: "tableau",
sci: ["sci", "unites"], volcone: (g) => (g >= 9 ? ["pyrcube", "archimede"] : "pyrcube"), diagr: "equilibre", vol: "tranches", eq1: "balance", eqverif: "balance",
proba: (g) => (g >= 9 ? ["frequence", "arbre"] : "frequence"), prop: "propor", proptab: "propor", aire1: ["decoupe", "enclos"],
disque: (g) => (g >= 7 ? ["roue", "disque"] : "roue"), echelle6: "carte",

factor: null, affine: null, pente: null, sys2: null, sysprob: null, fctlec: null };
for (const [id, v] of Object.entries(FRV)) {
const d = Object.getOwnPropertyDescriptor(VISU.lesson, id), ch = () => (d ? (d.get ? d.get() : d.value) : undefined);
Object.defineProperty(VISU.lesson, id, { enumerable: true, configurable: true,
get: () => { const p = typeof state !== "undefined" && state && state.profile; return p && p.system === "FR" ? (typeof v === "function" ? v(+p.grade) : v) : ch(); } });
}
})();


