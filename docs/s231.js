
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));

own("tauxvar",{1:[old("tauxvar",1,["graphique"]),old("tauxvar",1,["polynome"]),old("tauxvar",1,["vidange","culture","balle"]),old("tauxvar",3,["petit-intervalle"])],
2:[old("tauxvar",2,["inverse"]),old("tauxvar",2,["inconnue"]),old("tauxvar",2,["chute-luge","chute-skieur","chute-bille"]),old("tauxvar",3,["quotient-h"])],
3:[old("tauxvar",3,["quotient-h"]),old("tauxvar",3,["petit-intervalle"]),old("tauxvar",3,["cout"]),old("tauxvar",2,["inverse"])]},
[["Taux de variation, pente d'une sécante",["polynome","graphique","inverse","inconnue"]],["Vitesse moyenne, taux en contexte (coût)",["vidange","culture","balle","chute-luge","chute-skieur","chute-bille","cout"]],["Taux sur un petit intervalle (vers le nombre dérivé)",["petit-intervalle","quotient-h"]]],
["Pente d'une sécante lue ou calculée, vitesse moyenne, petit intervalle","Taux de la fonction inverse, inconnue, vitesse moyenne d'une chute, taux en fonction de h","Taux en fonction de h, petit intervalle, coût moyen d'une unité supplémentaire"]);
own("nbderive",{1:[old("nbderive",1,["tangente-lue"]),old("nbderive",1,["definition-x2"]),old("nbderive",1,["eq-tangente-val","eq-tangente-der"]),old("nbderive",2,["pente-parabole"])],
2:[old("nbderive",2,["definition-inverse"]),old("nbderive",2,["definition-x2b"]),old("nbderive",2,["pente-parabole"]),old("nbderive",2,["derivee-nulle"]),old("nbderive",3,["vitesse-instantanee"])],
3:[old("nbderive",3,["vitesse-instantanee"]),old("nbderive",3,["definition-cube"]),old("nbderive",3,["definition-racine"]),old("nbderive",2,["derivee-nulle"]),old("nbderive",2,["definition-inverse"]),old("nbderive",2,["definition-x2b"]),old("nbderive",2,["pente-parabole"])]},
[["Lire un nombre dérivé (pente de la tangente)",["tangente-lue","eq-tangente-der","eq-tangente-val","derivee-nulle"]],["Nombre dérivé comme limite du taux de variation",["definition-x2","definition-inverse","definition-x2b","definition-cube","definition-racine"]],["Interpréter : vitesse instantanée, pente",["pente-parabole","vitesse-instantanee"]]],
["Nombre dérivé lu sur la tangente, par le taux de variation de x², tangente","Taux de la fonction inverse, de ax², tangente horizontale, vitesse instantanée","Vitesse instantanée, nombre dérivé de x³ et de √x par le taux de variation"]);
const invVal=()=>{const k=pk([2,3,4,5,6,8]),a=pk([-3,-2,2,3,4]);const v=-k/(a*a);
return VF("Soit "+M("f(x) = \\frac{"+k+"}{x}")+" sur "+M(a>0?"]0 \\,;\\, +\\infty[":"]-\\infty \\,;\\, 0[")+". Calcule "+M("f'("+a+")")+" (fraction acceptée).",v,M("f'(x) = -\\frac{"+k+"}{x^2}")+", donc "+M("f'("+a+") = -\\frac{"+k+"}{"+a*a+"}")+".","inverse-valeur",
[GR("Dérivée de 1/x en x = "+a+" ?",-1/(a*a),M("-\\frac{1}{"+a*a+"}")+".")],[TR(k/(a*a),"La dérivée de 1/x est −1/x² : n'oublie pas le signe −."),TR(-k/ a,"On divise par x², pas par x.")]);};
const racVal=()=>{const k=pk([2,3,4,5,6,8,10]),a=pk([4,9,16,25,36]),s=Math.sqrt(a),v=k/(2*s);
return VF("Soit "+M("f(x) = "+k+"\\sqrt{x}")+" sur "+M("]0 \\,;\\, +\\infty[")+". Calcule "+M("f'("+a+")")+" (fraction acceptée).",v,M("f'(x) = "+k+" \\times \\frac{1}{2\\sqrt{x}}")+", donc "+M("f'("+a+") = \\frac{"+k+"}{2 \\times "+s+"} = "+TRX.fT(v))+".","racine-valeur",
[GR("Que vaut √"+a+" ?",s,M("\\sqrt{"+a+"} = "+s)+".")],[TR(k*s/ 2,"La dérivée de \\(\\sqrt{x}\\) est \\(\\frac{1}{2\\sqrt{x}}\\)."),TR(k/ s,"N'oublie pas le facteur 2 du dénominateur.")]);};
const xnNeg=()=>{const n=pk([2,3]),k=pk([1,2,3,4,6]),a=pk([-2,-1,2]),v=-n*k/ Math.pow(a,n+1);
return VF("Soit "+M("f(x) = \\frac{"+k+"}{x^{"+n+"}}")+", c'est-à-dire "+M("f(x) = "+(k===1?"":k)+"x^{-"+n+"}")+". Calcule "+M("f'("+a+")")+" (fraction acceptée).",v,M("f'(x) = "+(k===1?"":k+" \\times ")+"(-"+n+")x^{-"+(n+1)+"} = -\\frac{"+n*k+"}{x^{"+(n+1)+"}}")+", donc "+M("f'("+a+") = -\\frac{"+n*k+"}{"+NP(a)+"^{"+(n+1)+"}} = "+TRX.fT(v))+".","xn-negatif",
[GR("Exposant de \\(x\\) dans \\(f'(x)\\) ?",-(n+1),M("-"+n+" - 1 = -"+(n+1))+".")],[TR(-n*k/ Math.pow(a,n-1),"x⁻ⁿ se dérive en −n x⁻ⁿ⁻¹ : l'exposant diminue de 1."),TR(n*k/ Math.pow(a,n+1),"Attention au signe : \\((x^{-n})' = -n x^{-n-1}\\).")]);};
own("derivref",{1:[old("derivref",1,["multiple"]),old("derivref",1,["puissance"]),old("derivref",1,["valeur-puissance"]),invVal,old("derivref",2,["racine"])],
2:[old("derivref",2,["inverse-puissance"]),old("derivref",2,["racine"]),xnNeg,racVal,old("derivref",3,["coefficient"])],
3:[old("derivref",3,["coefficient"]),xnNeg,racVal,old("derivref",2,["inverse-puissance"]),invVal]},
[["Dérivée de xⁿ (n entier relatif), multiples",["multiple","puissance","xn-negatif"]],["Dérivées de 1/x et de √x",["inverse-puissance","racine"]],["Nombre dérivé en un point avec les formules",["valeur-puissance","inverse-valeur","racine-valeur","coefficient"]]],
["Dérivée de kxⁿ, f'(a) pour une puissance, f'(a) pour k/x, dérivée de √x","Dérivée de 1/xⁿ, de √x, f'(a) pour k√x, coefficient","Coefficient, f'(a) pour k/xⁿ et k√x, 1/xⁿ"]);
own("derivregles",{1:[old("derivregles",1,["degre3"]),old("derivregles",1,["degre2"]),old("derivregles",1,["valeur-poly"]),old("derivregles",2,["puissance-inverse"])],
2:[old("derivregles",2,["puissance-inverse"]),old("derivregles",2,["developper"]),old("derivregles",2,["simplifier-1","simplifier-2"]),old("derivregles",3,["pente-donnee"])],
3:[old("derivregles",3,["parametre"]),old("derivregles",3,["vitesse-max"]),old("derivregles",3,["pente-donnee"]),old("derivregles",2,["simplifier-1","simplifier-2"])]},
[["Dériver un polynôme",["degre3","degre2","developper"]],["Nombre dérivé, tangente de pente donnée, paramètre",["valeur-poly","pente-donnee","parametre"]],["Sommes avec 1/x et √x ; simplifier d'abord",["puissance-inverse","simplifier-1","simplifier-2"]],["Interpréter (vitesse maximale)",["vitesse-max"]]],
["Dérivée d'un polynôme de degré 2 ou 3, f'(a), somme avec 1/x","Somme avec 1/x et √x, développer puis dériver, simplifier, pente donnée","Paramètre, vitesse maximale, point où la pente est donnée, simplifier"]);
own("derivprodquot",{1:[old("derivprodquot",1,["produit-affines"]),old("derivprodquot",1,["inverse-affine"]),old("derivprodquot",1,["produit-valeur"]),old("derivprodquot",2,["quotient-affines"])],
2:[old("derivprodquot",2,["quotient-affines"]),old("derivprodquot",2,["produit-racine"]),old("derivprodquot",2,["quotient-valeur"]),old("derivprodquot",3,["quotient-degre2"])],
3:[old("derivprodquot",3,["tangentes-horizontales"]),old("derivprodquot",3,["quotient-degre2"]),old("derivprodquot",3,["medicament-t","medicament-C"]),old("derivprodquot",2,["produit-racine"])]},
[["Dérivée d'un produit",["produit-affines","produit-racine"]],["Dérivée de 1/v et d'un quotient",["inverse-affine","quotient-affines","quotient-degre2"]],["Nombre dérivé en un point ; exploiter la dérivée",["produit-valeur","quotient-valeur","tangentes-horizontales","medicament-t","medicament-C"]]],
["(ax + b)(cx + d), 1/(ax + b), f'(a) d'un produit, quotient de deux fonctions affines","Quotient, produit avec √x, f'(a) d'un quotient, quotient de degré 2","Tangentes horizontales, quotient de degré 2, concentration d'un médicament, produit avec √x"]);
own("tangente",{1:[old("tangente",1,["donnees"]),old("tangente",1,["parabole"]),old("tangente",1,["ordonnee-origine"]),old("tangente",2,["approx-racine"])],
2:[old("tangente",2,["cubique"]),old("tangente",2,["hyperbole"]),old("tangente",2,["approx-racine"]),old("tangente",3,["point-pente"])],
3:[old("tangente",3,["tangentes-origine"]),old("tangente",3,["point-pente"]),old("tangente",3,["newton"]),old("tangente",2,["hyperbole"]),old("tangente",2,["approx-racine"]),old("tangente",2,["cubique"])]},
[["Équation de la tangente y = f'(a)(x − a) + f(a)",["donnees","parabole","cubique","hyperbole"]],["Exploiter la tangente (ordonnée à l'origine, point de contact)",["ordonnee-origine","point-pente","tangentes-origine"]],["Approximation affine de f(a + h), méthode de Newton",["approx-racine","newton"]]],
["Tangente avec f(a) et f'(a) donnés, tangente à une parabole, ordonnée à l'origine, approximation","Tangente à une cubique, à l'hyperbole, approximation de f(a + h), point de pente donnée","Tangentes passant par l'origine, point de pente donnée, méthode de Newton"]);
own("variations",{1:[old("variations",1,["racine-double"]),old("variations",1,["signe-derivee"]),old("variations",1,["cubique-symetrique"]),old("variations",2,["somme-inverse-val"]),old("variations",2,["decroissance"])],
2:[old("variations",2,["cubique-max"]),old("variations",2,["decroissance"]),old("variations",2,["somme-inverse-val"]),old("variations",2,["somme-inverse-abs"]),old("variations",1,["racine-double"])],
3:[old("variations",3,["degre4"]),old("variations",3,["rationnelle-min"]),old("variations",3,["parametre-extremum"]),old("variations",2,["decroissance"])]},
[["Signe de la dérivée et sens de variation",["signe-derivee","decroissance","racine-double"]],["Extremums d'un polynôme",["cubique-symetrique","cubique-max","degre4","parametre-extremum"]],["Fonctions avec 1/x : minimum, extremum",["somme-inverse-val","somme-inverse-abs","rationnelle-min"]]],
["Signe de f', racine double de f', extremums d'une cubique, x + k/x","Maximum local d'une cubique, intervalle de décroissance, x + k/x","Degré 4, minimum d'une fonction rationnelle, paramètre pour un extremum"]);
own("optimderiv",{1:[old("optimderiv",1,["produit-y","produit-P"]),old("optimderiv",1,["cout-moyen-CM","cout-moyen-q"]),old("optimderiv",1,["boite-surface-V","boite-surface-x"])],
2:[old("optimderiv",2,["rectangle-parabole-A","rectangle-parabole-x"]),old("optimderiv",2,["usine-q","usine-B"]),old("optimderiv",2,["boite-x","boite-V"])],
3:[old("optimderiv",3,["boite-ouverte-x","boite-ouverte-S"]),old("optimderiv",3,["camion"]),old("optimderiv",3,["conserve-h","conserve-r"]),old("optimderiv",2,["rectangle-parabole-A","rectangle-parabole-x"])]},
[["Optimiser un produit, une aire",["produit-y","produit-P","rectangle-parabole-A","rectangle-parabole-x"]],["Coût moyen, bénéfice",["cout-moyen-CM","cout-moyen-q","usine-q","usine-B","camion"]],["Boîtes et volumes",["boite-surface-V","boite-surface-x","boite-x","boite-V","boite-ouverte-x","boite-ouverte-S","conserve-h","conserve-r"]]],
["Produit maximal, coût moyen minimal, boîte de surface donnée","Rectangle sous une parabole, bénéfice d'une usine, boîte de volume maximal","Boîte ouverte, vitesse économique d'un camion, boîte de conserve"]);
own("posrelc",{1:[old("posrelc",1,["intersection"]),old("posrelc",1,["affine-diff"]),old("posrelc",1,["contact"]),old("posrelc",2,["parabole-droite"]),old("inter",1,["x2-droite"])],
2:[old("posrelc",2,["exp-droite"]),old("posrelc",2,["parabole-droite"]),old("posrelc",2,["deux-paraboles"]),old("posrelc",1,["intersection"]),old("posrelc",3,["parametre-m"])],
3:[old("posrelc",3,["tangente-recoupe"]),old("posrelc",3,["cubique-signe"]),old("posrelc",3,["parametre-m"]),old("posrelc",2,["deux-paraboles"])]},
[["Signe de f − g pour deux droites",["affine-diff"]],["Position d'une parabole et d'une droite, de deux paraboles",["parabole-droite","deux-paraboles"]],["Points d'intersection, point de contact",["intersection","contact","tangente-recoupe","x2-droite"]],["Étudier une différence par la dérivée ; paramètre",["exp-droite","cubique-signe","parametre-m"]]],
["Points d'intersection, signe de f − g, contact, parabole et droite, exponentielle et tangente","Exponentielle au-dessus de sa tangente, parabole et droite, deux paraboles","Tangente qui recoupe la courbe, signe d'une cubique, paramètre"]);

Object.assign(FRCH11,{invVal,racVal,xnNeg});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

