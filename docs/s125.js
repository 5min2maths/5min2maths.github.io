
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, cubiqueZ, par, cZ, lieuAxe, lieuArg, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));

add("geoesp", 1, [old("geoesp", 1, ["diag-pave", "diag-cube"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 1, ["perspective-*"]), old("geoesp", 2, ["section-triangle"])]);
add("geoesp", 2, [old("geoesp", 2, ["angle-arete-base", "angle-diag-base"]), old("geoesp", 2, ["section-triangle", "section-diagonale"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 3, ["tronc-cone"])]);
add("geoesp", 3, [old("geoesp", 3, ["section-parallele-pyr", "section-hexagone"]), old("geoesp", 3, ["tronc-cone"]), old("geoesp", 3, ["angle-faces"]), old("geoesp", 2, ["angle-diag-base"])]);
T15.geoesp = [["Diagonales, aires et volumes", ["diag-pave", "diag-cube", "vol-pyr-apotheme", "tronc-cone"]], ["Perspective cavalière", ["perspective-*"]], ["Angles dans un solide", ["angle-*"]], ["Sections planes", ["section-*"]]];
C15L.geoesp = ["Diagonales, volume d'une pyramide, perspective, section d'un cube", "Angles arête-base et diagonale-base, sections, volume, tronc de cône", "Section parallèle, hexagone, tronc de cône, angle entre deux faces"];

__reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();


