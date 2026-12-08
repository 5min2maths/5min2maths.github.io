
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, cubiqueZ, par, cZ, lieuAxe, lieuArg, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));

add("suitegeom", 1, [old("suitegeom", 1, ["geo-terme", "arith-terme"]), old("suitegeom", 1, ["raison-arith"]), old("suitegeom", 1, ["raison-geo"]), old("suitegeom", 2, ["seuil"])]);
add("suitegeom", 2, [old("suitegeom", 2, ["seuil"]), old("suitegeom", 2, ["somme-geo-*"]), old("suitegeom", 2, ["somme-arith-*"]), old("suitegeom", 3, ["nombre-termes"])]);
add("suitegeom", 3, [old("suitegeom", 3, ["epargne"]), old("suitegeom", 3, ["nombre-termes"]), old("suitegeom", 3, ["arithmetico-geometrique"]), old("suitegeom", 2, ["somme-geo-*"])]);
T15.suitegeom = [["Suite arithmétique (terme, raison, somme)", ["arith-terme", "raison-arith", "somme-arith-*"]], ["Suite géométrique (terme, raison, somme)", ["geo-terme", "raison-geo", "somme-geo-*"]], ["Seuil, nombre de termes", ["seuil", "nombre-termes"]], ["Problèmes (épargne, suite arithmético-géométrique)", ["epargne", "arithmetico-geometrique"]]];
C15L.suitegeom = ["Terme général, raison arithmétique ou géométrique, seuil", "Seuil, sommes géométriques et arithmétiques, nombre de termes", "Épargne, nombre de termes, suite arithmético-géométrique, somme géométrique"];
add("serie", 1, [old("serie", 1, ["somme-infinie", "balle"]), old("serie", 1, ["periodique", "periodique-decale"]), old("serie", 3, ["telescopique", "telescopique-2"]), old("serie", 2, ["parametre"])]);
add("serie", 2, [old("serie", 2, ["rang-precision"]), old("serie", 2, ["dalembert"]), old("serie", 2, ["parametre"]), old("serie", 3, ["flocon"]), old("serie", 3, ["maclaurin-geo"])]);
add("serie", 3, [old("serie", 3, ["carres-imbriques", "flocon"]), old("serie", 3, ["maclaurin-exp", "maclaurin-ln"]), old("serie", 3, ["telescopique", "telescopique-2"]), old("serie", 2, ["dalembert"])]);
T15.serie = [["Série géométrique (somme, rebonds, figures)", ["somme-infinie", "balle", "flocon", "carres-imbriques", "parametre"]], ["Nombre périodique en fraction", ["periodique", "periodique-decale"]], ["Convergence (d'Alembert, séries télescopiques, rang)", ["dalembert", "telescopique", "telescopique-2", "rang-precision"]], ["Développement de Mac-Laurin", ["maclaurin-*"]]];
C15L.serie = ["Somme d'une série géométrique, balle, nombre périodique, série télescopique", "Rang, d'Alembert, paramètre, flocon, Mac-Laurin de 1 ÷ (1 − x)", "Carrés imbriqués, flocon, Mac-Laurin, série télescopique, d'Alembert"];

__reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();

