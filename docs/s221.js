
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));

own("eq2disc",{1:[old("eq2disc",1,["nb-solutions"]),old("eq2disc",1,["delta","delta-negatif"]),old("eq2disc",1,["formule-entiers"]),old("eq2disc",1,["ramener1"])],
2:[old("eq2disc",2,["delta-nul"]),old("eq2disc",2,["formule-a"]),old("eq2disc",2,["parametre-b"]),old("eq2disc",2,["ramener"]),old("eq2disc",3,["viete"])],
3:[old("eq2disc",3,["developper"]),old("eq2disc",3,["parametre-a","parametre"]),old("eq2disc",3,["viete"]),old("eq2disc",3,["racines-a","racines"]),old("eq2disc",3,["autre-solution"])]},
[["Discriminant, nombre de solutions",["nb-solutions","delta","delta-negatif","delta-nul"]],["Résoudre avec les formules (discriminant)",["formule-entiers","formule-a","racines","racines-a"]],["Se ramener à ax² + bx + c = 0",["ramener1","ramener","developper"]],["Paramètre ; somme et produit des racines",["parametre-b","parametre-a","parametre","viete","autre-solution"]]],
["Discriminant, nombre de solutions, résoudre (racines entières), ramener à 0","Racine double, a ≠ 1, paramètre, ramener à 0, somme et produit des racines","Développer d'abord, paramètre, somme et produit, racines non entières, autre racine"]);
own("eq2fact",{1:[old("eq2fact",1,["direct","direct-plus","direct-frac"]),old("eq2fact",1,["evidence"]),old("eq2fact",1,["diffcarres1"]),old("eq2fact",1,["trinome-simple"])],
2:[old("eq2fact",2,["evidence-frac"]),old("eq2fact",2,["ramener-zero"]),old("eq2fact",2,["methode"]),old("eq2fact",2,["carre-egal","carre-parfait"]),old("eq2fact",2,["trinome"])],
3:[old("eq2fact",3,["facteur-num","facteur-commun"]),old("eq2fact",3,["carres-egaux"]),old("eq2fact",3,["carre-desordre"]),old("eq2fact",3,["frac-coef"]),old("eq2fact",3,["erreur"])]},
[["Facteur commun, racine évidente",["direct","direct-plus","direct-frac","evidence","evidence-frac","facteur-commun","facteur-num"]],["Identités remarquables (a² − b², carré parfait)",["diffcarres1","carre-egal","carre-parfait","carres-egaux","carre-desordre"]],["Trinôme : racines par somme et produit",["trinome-simple","trinome","methode","frac-coef"]],["Ramener à 0 ; repérer une erreur",["ramener-zero","erreur"]]],
["Factorisation directe, racine évidente, a² − b², trinôme (somme et produit)","Racine évidente fractionnaire, ramener à 0, méthode, carrés, trinôme","Facteur commun, carrés égaux, carré dans le désordre, coefficients fractionnaires, erreur"]);
own("f2",{1:[old("f2",1,["zeros-lus"]),old("f2",1,["zeros"]),old("f2",1,["sommet-lu","ordonnee"]),old("f2",1,["sommet-canon"]),old("f2",2,["min","max"])],
2:[old("f2",2,["max","min"]),old("f2",2,["canonique-lue"]),old("f2",2,["erreur"]),old("f2",2,["equation-a"]),old("f2",2,["axe-sym"]),old("f2",2,["sommet-dev"])],
3:[old("f2",3,["zeros-sommet"]),old("f2",3,["a-sommet-point"]),old("f2",3,["sommet-frac"]),old("f2",3,["tangent-axe"]),old("f2",3,["a-zeros-f0"])]},
[["Lire racines, sommet, ordonnée à l'origine",["zeros-lus","ordonnee","sommet-lu","canonique-lue"]],["Calculer racines et sommet (forme canonique, −b/2a)",["zeros","sommet-canon","sommet-dev","axe-sym","sommet-frac","zeros-sommet"]],["Extremum et allure selon le signe de a",["max","min","tangent-axe","erreur"]],["Retrouver l'expression (coefficient a)",["equation-a","a-sommet-point","a-zeros-f0"]]],
["Racines lues ou calculées, sommet, ordonnée à l'origine, minimum ou maximum","Extremum, forme canonique lue, axe de symétrie, sommet par −b/2a, coefficient a, erreur","Sommet à partir des racines, a par le sommet et un point, parabole tangente à l'axe"]);
own("f2formes",{1:[old("f2formes",1,["lire-k"]),old("f2formes",1,["lire-h"]),old("f2formes",1,["canon-dev"]),old("f2formes",2,["fact-sommet"]),old("f2",1,["sommet-canon"])],
2:[old("f2formes",2,["fact-k"]),old("f2formes",2,["dev-k-a"]),old("f2formes",2,["fact-sommet"]),old("f2formes",3,["canon-couple"]),old("f2",2,["canonique-lue"]),old("f2",2,["axe-sym"]),old("f2formes",1,["canon-dev"])],
3:[old("f2formes",3,["canon-zeros"]),old("f2formes",3,["fact-dev"]),old("f2formes",3,["canon-couple"]),old("f2formes",2,["dev-k-a"]),old("f2",3,["sommet-frac"]),old("f2formes",2,["fact-sommet"]),old("f2formes",2,["fact-k"])]},
[["Sommet : lire ou calculer la forme canonique",["lire-k","lire-h","sommet-canon","canonique-lue","sommet-frac","axe-sym"]],["Passer d'une forme à l'autre (développer, factoriser)",["canon-dev","dev-k-a","fact-dev","fact-k"]],["Choisir la forme adaptée (racines, sommet)",["fact-sommet","canon-zeros","canon-couple"]]],
["Lire h et k dans a(x − h)² + k, développer, sommet par la forme factorisée","Passer de la forme factorisée à k, forme développée, choisir la forme","Racines à partir de la forme canonique, développer la forme factorisée, sommet fractionnaire"]);
const nbCommuns=(lv)=>()=>{const t=ri(0,2),m=R.nz(-3,3),p=ri(-4,4);let B,C;
if(t===2){const x1=ri(-4,3),x2=x1+ri(1,lv===1?4:6);B=-(x1+x2);C=x1*x2;}else if(t===1){const h=R.nz(-4,4);B=-2*h;C=h*h;}else{const h=R.nz(-3,3);B=-2*h;C=h*h+ri(1,5);}
const b=m+B,c=p+C,D=B*B-4*C;if(b===0||c===0)return null;
const F="x^2"+(b?(b<0?" - ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"x":"")+sg(c),G=(m===1?"":m===-1?"-":m)+"x"+(p?sg(p):"");
return choose("Combien de points communs ont la parabole d'équation "+M("y = "+F)+" et la droite d'équation "+M("y = "+G)+" ?",[["aucun",t===0,"Calcule le discriminant de l'équation obtenue en égalant les deux expressions."],["un seul",t===1,"Le discriminant n'est pas nul."],["deux",t===2,"Le signe du discriminant décide."]],
"On résout "+M(F+" = "+G)+", soit "+M("x^2"+(B?(B<0?" - ":" + ")+(Math.abs(B)===1?"":Math.abs(B))+"x":"")+(C?sg(C):"")+" = 0")+" : "+M("\\Delta = "+D)+(D>0?" > 0, deux points communs.":D===0?", un seul point commun (la droite est tangente).":" < 0, aucun point commun."),"nb-communs",
[GR("Discriminant de l'équation "+M(F+" = "+G)+" ?",D,M("\\Delta = "+D)+".")]);};
own("inter",{1:[old("inter",1,["deux-droites-graphe","point"]),old("inter",1,["x2-droite"]),old("inter",1,["horizontale"]),old("inter",1,["deux-droites"]),nbCommuns(1)],
2:[old("inter",2,["general"]),old("inter",2,["point-droite"]),old("inter",2,["delta"]),nbCommuns(2),old("inter",3,["coef-a"]),old("inter",3,["distance"])],
3:[old("inter",3,["coef-a"]),old("inter",3,["tangente-h"]),old("inter",3,["distance"]),old("inter",2,["general"]),old("inter",2,["point-droite"])]},
[["Lire graphiquement des points d'intersection",["deux-droites-graphe","point"]],["Résoudre f(x) = g(x) par le calcul",["deux-droites","x2-droite","horizontale","general","point-droite"]],["Nombre de points communs, tangence, paramètre",["delta","nb-communs","coef-a","tangente-h"]],["Écart vertical entre deux courbes (optimisation)",["distance"]]],
["Point d'intersection lu, parabole et droite, droite horizontale, nombre de points communs","Parabole et droite (calcul), point commun connu, discriminant, paramètre","Paramètre, tangente horizontale, écart maximal entre deux courbes"]);
own("ineq2",{1:[old("ineq2",1,["diff-carres"]),old("ineq2",1,["produit"]),old("ineq2",1,["carre-borne"]),old("ineq2",2,["coef-a"])],
2:[old("ineq2",2,["carre-parfait"]),old("ineq2",2,["delta-negatif"]),old("ineq2",2,["coef-a"]),old("ineq2",2,["erreur"]),old("ineq2",3,["f-g"])],
3:[old("ineq2",3,["f-g"]),old("ineq2",3,["rectangle"]),old("ineq2",3,["compte-entiers"]),old("ineq2",2,["delta-negatif"]),old("ineq2",2,["carre-parfait"])]},
[["Signe d'un produit, d'une différence de carrés",["produit","diff-carres"]],["Inéquations x² ≤ k, carré parfait",["carre-borne","carre-parfait"]],["ax² + bx + c ≥ 0 : racines puis signe de a",["coef-a","delta-negatif","erreur"]],["Problèmes (comparer deux courbes, aire, entiers)",["f-g","rectangle","compte-entiers"]]],
["Signe d'un produit factorisé, x² − 9 < 0, x² ≥ k, trinôme de coefficient a ≠ 1","Carré parfait, discriminant négatif, signe de a, erreur, comparer deux courbes","Comparer deux courbes, aire d'un rectangle, nombre d'entiers solutions"]);
own("trinfact",{1:[old("trinfact",1,["zeros"]),old("trinfact",1,["double"]),old("trinfact",1,["unitaire"]),old("trinfact",2,["reconstruire"]),old("trinfact",2,["coef-a"])],
2:[old("trinfact",2,["zero-fraction"]),old("trinfact",2,["reconstruire"]),old("trinfact",2,["coef-a"]),old("trinfact",3,["discriminant"])],
3:[old("trinfact",3,["deux-fractions"]),old("trinfact",3,["double-coef"]),old("trinfact",3,["discriminant"]),old("trinfact",2,["reconstruire"])]},
[["Factoriser à partir des racines (a = 1)",["zeros","unitaire","double"]],["Coefficient a ≠ 1, racines fractionnaires",["coef-a","zero-fraction","deux-fractions","double-coef"]],["Trinôme qui s'annule en deux réels donnés",["reconstruire"]],["Factoriser avec le discriminant",["discriminant"]]],
["a(x − x₁)(x − x₂) avec a = 1, racine double, trinôme de racines données, a ≠ 1","Racine fractionnaire, trinôme de racines données, a ≠ 1, discriminant","Deux racines fractionnaires, racine double avec a ≠ 1, discriminant"]);
own("optim",{1:[gen("optim",1,"sommet-x"),old("f2",1,["sommet-canon"]),old("optim",2,["cout"]),old("optim",2,["recette"]),old("optim",3,["rect"])],
2:[old("optim",2,["jet","vertical"]),old("optim",2,["benefice"]),old("optim",2,["cout"]),old("optim",2,["recette"]),old("optim",3,["nombres"]),old("f2",3,["sommet-frac"])],
3:[old("optim",3,["rect"]),old("optim",3,["verger"]),old("optim",3,["nombres"]),old("optim",3,["prix"]),old("optim",2,["benefice"]),old("f2",3,["sommet-frac"])]},
[["Extremum d'un trinôme (abscisse du sommet)",["sommet-x","sommet-canon","sommet-frac"]],["Problèmes concrets : hauteur, coût, recette, bénéfice",["jet","vertical","benefice","cout","recette"]],["Modéliser puis optimiser (aire, produit, prix)",["rect","verger","nombres","prix"]]],
["Abscisse du sommet, coût minimal, recette maximale, enclos","Hauteur maximale, bénéfice, coût, recette, produit minimal","Enclos, rendement d'une serre, produit minimal, prix optimal"]);


own("suitedef",{1:[old("suitedef",1,["explicite"]),old("suitedef",1,["recurrence"]),old("suitedef",1,["puissance","explicite-quotient"]),old("suitedef",2,["difference"]),old("suitedef",2,["motif"])],
2:[old("suitedef",2,["asso","cerfs","mediatheque"]),old("suitedef",2,["difference"]),old("suitedef",2,["motif"]),old("suitedef",2,["recurrence-n"]),old("suitedef",3,["conjecture-limite"])],
3:[old("suitedef",3,["algo-seuil"]),old("suitedef",3,["sens-variation"]),old("suitedef",3,["conjecture-limite"]),old("suitedef",3,["point-fixe"]),old("suitedef",2,["asso","cerfs","mediatheque"])]},
[["Calculer des termes (explicite, récurrence)",["puissance","explicite-quotient","explicite","recurrence","recurrence-n"]],["Modéliser : motif, situation concrète",["motif","asso","cerfs","mediatheque"]],["Sens de variation (signe de u(n + 1) − u(n))",["difference","sens-variation"]],["Algorithme de seuil, limite conjecturée",["algo-seuil","conjecture-limite","point-fixe"]]],
["Terme d'une suite explicite ou récurrente, motif, signe de u(n + 1) − u(n)","Modéliser une situation, motif, sens de variation, terme de rang n, limite conjecturée","Seuil par un algorithme, sens de variation, limite conjecturée, point fixe"]);
own("suitearith",{1:[old("suitearith",1,["u1-r","u0-r"]),old("suitearith",1,["deux-termes"]),old("suitearith",1,["graphique"]),old("suitearith",2,["plante","club","livret"])],
2:[old("suitearith",2,["rang"]),old("suitearith",2,["plante","club","livret"]),old("suitearith",2,["u0-deux-termes"]),old("suitearith",2,["formule-u1","formule-u0"])],
3:[old("suitearith",3,["forfaits","forfait"]),old("suitearith",3,["systeme"]),old("suitearith",3,["stock","citerne"]),old("suitearith",2,["rang"])]},
[["Terme général u(n) = u(0) + nr",["u1-r","u0-r","formule-u1","formule-u0","rang"]],["Retrouver la raison, le premier terme",["deux-termes","u0-deux-termes","systeme","graphique"]],["Modéliser une croissance linéaire",["plante","club","livret","forfaits","forfait","stock","citerne"]]],
["Terme de rang n, raison par deux termes, lecture graphique, modèle linéaire","Rang d'un terme, modèle linéaire, premier terme et raison, formule explicite","Comparer deux forfaits, deux termes donnés, stock qui baisse, rang"]);
own("suitegeo",{1:[old("suitegeo",1,["u1-q","u0-q"]),old("suitegeo",1,["taux-raison"]),old("suitegeo",1,["retour-u0"]),old("suitegeo",2,["capital"])],
2:[old("suitegeo",2,["formule-geo"]),old("suitegeo",2,["q-deux-termes"]),old("suitegeo",2,["medicament","radio"]),old("suitegeo",2,["capital","decote"])],
3:[old("suitegeo",3,["u0-q-positive"]),old("suitegeo",3,["placements"]),old("suitegeo",3,["commune","glacier","lac"]),old("suitegeo",2,["q-deux-termes"]),old("suitegeo",2,["formule-geo"])]},
[["Terme général u(n) = u(0) × qⁿ",["u1-q","u0-q","retour-u0","formule-geo"]],["Raison : taux d'évolution, deux termes",["taux-raison","q-deux-termes","u0-q-positive"]],["Modéliser une croissance ou décroissance à taux constant",["medicament","radio","capital","decote","commune","placements","glacier","lac"]]],
["Terme de rang n, raison à partir d'un taux, retrouver u(0), capital","Formule explicite, raison par deux termes, médicament, décote","Raison positive par deux termes, comparer deux placements, évolution d'une population"]);
own("suitesomme",{1:[old("suitesomme",1,["somme-arith"]),old("suitesomme",1,["gauss"]),old("suitesomme",1,["somme-puissances"]),old("suitesomme",2,["pairs","impairs"])],
2:[old("suitesomme",2,["impairs","pairs"]),old("suitesomme",2,["somme-partielle"]),old("suitesomme",2,["message","chaine"]),old("suitesomme",2,["amphi","canettes"]),old("suitesomme",3,["gauss-inverse"])],
3:[old("suitesomme",3,["echiquier"]),old("suitesomme",3,["gauss-inverse"]),old("suitesomme",3,["versements"]),old("suitesomme",2,["amphi","canettes"])]},
[["Somme 1 + 2 + … + n",["gauss","gauss-inverse"]],["Somme de termes consécutifs d'une suite arithmétique",["somme-arith","pairs","impairs","somme-partielle","amphi","canettes"]],["Somme de termes d'une suite géométrique (1 + q + … + qⁿ)",["somme-puissances","message","chaine","echiquier","versements"]]],
["1 + 2 + … + n, somme de termes arithmétiques, 1 + 2 + 4 + … + 2ⁿ","Nombres pairs ou impairs, somme partielle, chaîne de messages, amphithéâtre","Échiquier, retrouver n, versements"]);

Object.assign(FRCH11,{nbCommuns});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

