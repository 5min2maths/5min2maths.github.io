
Object.assign(VISU.lesson, { idrem: "identites", pyth: "pyth" });




Object.assign(VISU.lesson, { valnum: "tuyaux", reduire: "tuyaux", progcalc: "tuyaux", uaire: "unites", uvol: "unites", fracconv: "restes" });


Object.assign(VISU.lesson, { fracper: "restes", varalea: "equilibre" });
Object.defineProperty(VISU.lesson, "distrib", { enumerable: true, configurable: true,
get: () => { const p = typeof state !== "undefined" && state && state.profile; return !p || +p.grade >= (p.system === "FR" ? 9 : 11) ? "rectangle4" : undefined; } });






Object.assign(VISU.lesson, { arith: "pommier", premiers: "pommier", racprop: ["pommier", "prison"] });

VISU.lesson.premiers = ["pommier", "diviseurs"];


VISU.lesson.arith = ["pommier", "venn", "euclide"];
Object.assign(VISU.lesson, { reladd: "corde", rel: "corde" });

Object.assign(VISU.lesson, { angles: "paralleles", rel: ["corde", "film"], fracmul: "rubans", stats: ["equilibre", "mediane"], quartiles: "mediane", angtri: ["coins", "batons"], fracadd: "parts", fracsimp: "parts", pct: ["cent", "pctsucc"], deccomp: "graduee", decarr: "graduee", symetries: "pliage", puiss: "echiquier", perim: "enclos", solides: "patron", volpave: "patron", echelle: "carte" });

VISU.lesson.aire2 = "decoupe";

Object.assign(VISU.lesson, { eq2: "produit", eq2fact: "produit" });

VISU.lesson.cercthales = "equerre";

VISU.lesson.pythrec = "charniere";

VISU.lesson.denombr = "tenues";

VISU.lesson.airepyr = "apotheme";

VISU.lesson.quadri = "diagonales";

VISU.lesson.polyreg = "pizza";

VISU.lesson.airelat = "deroule";

VISU.lesson.cercle6 = "compas";

VISU.lesson.hauteurs5 = "hauteurs";

VISU.lesson.statfreq = "camembert";
Object.defineProperty(VISU.lesson, "rac", { enumerable: true, configurable: true,
get: () => (typeof state !== "undefined" && state && state.profile && +state.profile.grade >= 11 ? ["pommier", "prison"] : "prison") });

Object.defineProperty(VISU.lesson, "angles", { enumerable: true, configurable: true,
get: () => (typeof state !== "undefined" && state && state.profile && state.profile.system === "FR" ? "paralleles" : ["paralleles", "inscrit"]) });
VISU.lesson.quartiles = ["mediane", "boite"];


