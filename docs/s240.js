
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));


const limRefInf=()=>{const a=pk([1,-1])*ri(1,5),k=pk([1,-1])*ri(1,9),sq=R.rand()<0.4,right=R.rand()<0.5;
const den=sq?"(x"+sg(-a)+")^2":"x"+sg(-a),side=sq?"":",\\; x "+(right?"\\gt":"\\lt")+" "+a;
const sDen=sq?1:right?1:-1,pos=k*sDen>0;
const opts=[["\\(+\\infty\\)",pos,"Regarde le signe du dénominateur près de "+a+" ("+(sq?"un carré est positif":"x "+(right?"&gt;":"&lt;")+" "+a+", donc x"+sg(-a)+(right?" &gt; 0":" &lt; 0"))+") et celui de "+k+"."],
["\\(-\\infty\\)",!pos,"Regarde le signe du dénominateur près de "+a+" et celui de "+k+"."],["\\(0\\)",false,"Le dénominateur tend vers 0 : le quotient ne tend pas vers 0, il devient très grand en valeur absolue."],["\\("+k+"\\)",false,"Le dénominateur ne tend pas vers 1 : il tend vers 0."]];
return choose("Que vaut "+M("\\lim_{x \\to "+a+side+"} \\frac{"+k+"}{"+den+"}")+" ?",opts,
"Le numérateur vaut "+M(k)+" et le dénominateur tend vers 0 en restant "+(sDen>0?"positif":"négatif")+" : la limite est "+M(pos?"+\\infty":"-\\infty")+".","reference-inf",
[GR("Le dénominateur tend vers 0 par valeurs positives (tape 1) ou négatives (tape −1) ?",sDen,sq?"Un carré est positif.":(right?"x &gt; ":"x &lt; ")+a+", donc "+M("x"+sg(-a))+(right?" &gt; 0.":" &lt; 0."))]);};
const limRefSomme=()=>{const a=pk([1,-1])*ri(1,9),b=pk([1,-1])*ri(2,9),t=ri(0,2),B=Math.abs(b);
const eB=["\\frac{"+B+"}{x}",B+"\\mathrm{e}^{-x}","\\frac{"+B+"}{\\sqrt{x}}"][t],why=["\\frac{1}{x}","\\mathrm{e}^{-x}","\\frac{1}{\\sqrt{x}}"][t];
return V("Calcule "+M("\\lim_{x \\to +\\infty} \\left("+a+(b<0?" - ":" + ")+eB+"\\right)")+".",a,
M(why)+" tend vers 0 quand "+M("x \\to +\\infty")+", donc "+M(eB)+" aussi : la limite est "+M(a)+".","reference-somme",
[GR("Vers quoi tend "+M(eB)+" ?",0,M(why+" \\to 0")+", donc "+M(eB+" \\to 0")+".")],[TR(a+b,"Le second terme ne tend pas vers "+b+" : il tend vers 0."),TR(b,"C'est la constante "+a+" qui reste.")]);};


const limTaux=()=>{const q=limTaux0();return q?Object.assign(q,{shownOk:true}):q;};
const limTaux0=()=>{const t=ri(0,2);
if(t===0){const k=pk([2,3,4,5,-2,-3,0.5]);return V("Calcule "+M("\\lim_{x \\to 0} \\frac{\\mathrm{e}^{"+(k===0.5?"\\frac{x}{2}":N(k)+"x")+"} - 1}{x}")+".",k,
"On sait que "+M("\\lim_{X \\to 0} \\frac{\\mathrm{e}^{X} - 1}{X} = 1")+" (nombre dérivé de exp en 0). Avec "+M("X = "+(k===0.5?"\\frac{x}{2}":N(k)+"x"))+" : "+M("\\frac{\\mathrm{e}^{X} - 1}{x} = "+N(k)+" \\times \\frac{\\mathrm{e}^{X} - 1}{X} \\to "+N(k))+".","taux-exp",
[GR("Que vaut "+M("\\lim_{X \\to 0} \\frac{\\mathrm{e}^{X} - 1}{X}")+" ?",1,M("1")+" : c'est le nombre dérivé de exp en 0."),GR("Limite cherchée ?",k,M(N(k))+".")],
[TR(1,"Il faut faire apparaître X = "+N(k)+"x au dénominateur : on multiplie par "+N(k)+"."),TR(0,"Forme 0/0 : ce n'est pas 0, on reconnaît un taux d'accroissement."),TR(r6(1/ k),"On multiplie par "+N(k)+", on ne divise pas.")]);}
if(t===1){const a=pk([2,3,4,5,-2,-3]);return V("Calcule "+M("\\lim_{h \\to 0} \\frac{("+N(a)+" + h)^2 - "+NP(a)+"^2}{h}")+".",2*a,
M("("+N(a)+" + h)^2 - "+NP(a)+"^2 = "+N(2*a)+"h + h^2")+", donc "+M("\\frac{"+N(2*a)+"h + h^2}{h} = "+N(2*a)+" + h \\to "+N(2*a))+" (c'est le nombre dérivé de "+M("x \\mapsto x^2")+" en "+M(N(a))+").","taux-carre",
[GR("Après développement, coefficient de "+M("h")+" au numérateur ?",2*a,M(N(2*a))+"."),GR("Limite ?",2*a,M(N(2*a))+".")],
[TR(a*a,"On cherche la limite du taux d'accroissement, pas la valeur de x² en "+N(a)+"."),TR(a,"La dérivée de \\(x^2\\) est \\(2x\\)."),TR(0,"Forme 0/0 : développe et simplifie par h.")]);}
const k=pk([2,3,4,5]);return V("Calcule "+M("\\lim_{x \\to 0} \\frac{\\ln(1 + "+k+"x)}{x}")+".",k,
"On sait que "+M("\\lim_{X \\to 0} \\frac{\\ln(1 + X)}{X} = 1")+" (nombre dérivé de ln en 1). Avec "+M("X = "+k+"x")+" : "+M("\\frac{\\ln(1 + "+k+"x)}{x} = "+k+" \\times \\frac{\\ln(1 + X)}{X} \\to "+k)+".","taux-ln",
[GR("Que vaut "+M("\\lim_{X \\to 0} \\frac{\\ln(1 + X)}{X}")+" ?",1,M("1")+"."),GR("Limite cherchée ?",k,M(k)+".")],
[TR(1,"Fais apparaître X = "+k+"x : on multiplie par "+k+"."),TR(0,"Forme 0/0 : on reconnaît un taux d'accroissement."),TR(r6(1/ k),"On multiplie par "+k+", on ne divise pas.")]);};

const limComparaison=()=>{let a,b,c,d;do{a=ri(2,9);c=ri(2,7);b=pk([1,-1])*ri(2,6);d=pk([1,-1])*ri(1,9);}while(a%c===0||c%a===0||Math.abs(b)===a);
const v=a/ c,B=Math.abs(b),s=b<0?" - ":" + ",t=(b<0?"-":"")+"\\frac{"+B+"\\cos x}{x}",f="\\frac{"+a+"x"+s+B+"\\cos x}{"+c+"x"+sg(d)+"}";
return VF("Calcule "+M("\\lim_{x \\to +\\infty} "+f)+" (fraction acceptée).",v,
"Pour "+M("x > 0")+", "+M("-1 \\le \\cos x \\le 1")+" donne "+M("-\\frac{"+B+"}{x} \\le "+t+" \\le \\frac{"+B+"}{x}")+" ; par encadrement (gendarmes), "+M(t+" \\to 0")+". En divisant numérateur et dénominateur par "+M("x")+" : "+M("\\frac{"+a+s+"\\frac{"+B+"\\cos x}{x}}{"+c+(d<0?" - ":" + ")+"\\frac{"+Math.abs(d)+"}{x}} \\to \\frac{"+a+"}{"+c+"}")+".","comparaison-cos",
[GR("Vers quoi tend "+M(t)+" quand "+M("x \\to +\\infty")+" ? (encadre "+M("\\cos x")+" entre −1 et 1)",0,"Encadré entre "+M("-\\frac{"+B+"}{x}")+" et "+M("\\frac{"+B+"}{x}")+", qui tendent vers 0 : il tend vers 0."),
GR("Limite du quotient ? (fraction acceptée)",v,M("\\frac{"+a+"}{"+c+"}")+".")],
[TR((a+b)/ c,"Le cosinus n'a pas de limite en +∞ : on ne le remplace pas par 1, on l'encadre."),TR((a-b)/ c,"Le cosinus ne tend vers aucune valeur : encadre-le, le terme en cos x / x tend vers 0."),TR(c/ a,"C'est le coefficient du numérateur sur celui du dénominateur, dans cet ordre.")]);};

const asParam=()=>{let a,c,b,y0;do{a=pk([1,-1])*ri(2,6);c=pk([1,-1])*ri(2,6);b=pk([1,-1])*ri(1,9)*Math.abs(c);y0=b/-c;}while(b===-a*c||!Number.isInteger(y0)||y0===0||y0===a||y0===b||b===a);

return V("La fonction "+M("f(x) = \\frac{ax + b}{x + k}")+" a pour asymptotes les droites d'équations "+M("x = "+c)+" et "+M("y = "+a)+", et sa courbe coupe l'axe des ordonnées au point "+M("(0\\,;\\,"+y0+")")+". Que vaut "+M("b")+" ?",b,
"Asymptote verticale "+M("x = "+c)+" : le dénominateur s'annule en "+c+", donc "+M("k = "+-c)+". Asymptote horizontale "+M("y = "+a)+" : en l'infini, "+M("f(x) \\to a")+", donc "+M("a = "+a)+". Enfin "+M("f(0) = \\frac{b}{"+-c+"} = "+y0)+", donc "+M("b = "+b)+".","parametres-asymptotes",
[GR("Que vaut "+M("k")+" ? (le dénominateur s'annule en "+c+")",-c,M(c+sg(-c)+" = 0")+", donc "+M("k = "+-c)+"."),GR("Que vaut "+M("a")+" ? (limite de f en l'infini)",a,M("\\frac{ax + b}{x + k} \\to a")+", donc "+M("a = "+a)+"."),GR("Que vaut "+M("b")+" ? (utilise "+M("f(0) = "+y0)+")",b,M("\\frac{b}{"+-c+"} = "+y0)+", "+M("b = "+b)+".")],
[TR(y0,"C'est \\(f(0)\\) ; on cherche \\(b\\), avec \\(f(0) = \\frac{b}{k}\\)."),TR(y0*c,"Le dénominateur vaut \\(k = "+-c+"\\) en 0, pas "+c+"."),TR(a,"a est le coefficient de x ; b est le terme constant.")]);};

const coutMoyen=()=>{const[a,x0]=pk([[0.5,pk([4,6,8,10])],[2,pk([3,4,5,6])],[1,pk([5,6,7,8,9])]]),b=a*x0*x0,c=ri(3,12),m=2*a*x0+c;
const C=N(a)+"x + "+c+" + \\frac{"+N(b)+"}{x}";
return V("Une entreprise fabrique "+M("x")+" centaines d'objets ("+M("1 \\le x \\le 20")+"). Le coût moyen d'un objet, en euros, vaut "+M("C_M(x) = "+C)+". Quel est le coût moyen minimal, en euros ?",m,
M("C_M'(x) = "+N(a)+" - \\frac{"+N(b)+"}{x^2} = \\frac{"+N(a)+"x^2 - "+N(b)+"}{x^2}")+", négative puis positive : elle s'annule en "+M("x = "+x0)+" (car "+M("x^2 = "+x0*x0)+"). Minimum : "+M("C_M("+x0+") = "+N(a*x0)+" + "+c+" + "+N(b/ x0)+" = "+N(m))+" €.","cout-moyen",
[GR("Pour quelle valeur de "+M("x")+" la dérivée "+M("C_M'(x) = "+N(a)+" - \\frac{"+N(b)+"}{x^2}")+" s'annule-t-elle ?",x0,M(N(a)+"x^2 = "+N(b))+", "+M("x^2 = "+x0*x0)+", "+M("x = "+x0)+" (x > 0)."),GR("Que vaut "+M("C_M("+x0+")")+" ?",m,M(N(a*x0)+" + "+c+" + "+N(b/ x0)+" = "+N(m))+".")],
[TR(x0,"C'est la quantité qui rend le coût minimal ; la question demande le coût lui-même, "+M("C_M("+x0+")")+"."),TR(a*x0+c,"Tu as oublié le terme "+N(b)+"/x, qui vaut "+N(b/ x0)+" en x = "+x0+"."),TR(c,"Le terme constant n'est pas le minimum : calcule \\(C_M\\) au point où la dérivée s'annule.")]);};
own("suitelim",{1:[old("suitelim",1,["quotient-puissance"]),old("suitelim",1,["quotient-affine"]),old("suitelim",1,["geo-limite"])],
2:[old("suitelim",2,["quotient-carre"]),old("suitelim",2,["balle"]),old("suitelim",2,["arith-geo"]),old("suitelim",2,["doses"])],
3:[old("suitelim",3,["croissance-comparee"]),old("suitelim",3,["seuil-limite"]),old("suitelim",3,["suite-auxiliaire"])]},
[["Limite d'une suite par opérations (quotients, termes dominants)",["quotient-puissance","quotient-affine","quotient-carre"]],["Limite d'une suite géométrique q^n",["geo-limite","balle","doses"]],["Suite arithmético-géométrique, suite auxiliaire",["arith-geo","suite-auxiliaire"]],["Croissances comparées, seuil",["croissance-comparee","seuil-limite"]]],
["Limite d'une suite par opérations (quotients, termes dominants) ; Limite d'une suite géométrique q^n","Limite d'une suite par opérations (quotients, termes dominants) ; Limite d'une suite géométrique q^n ; Suite arithmético-géométrique, suite auxiliaire","Croissances comparées, seuil ; Suite arithmético-géométrique, suite auxiliaire"]);
own("recurrence",{1:[old("recurrence",1,["heredite-somme-carres"]),old("recurrence",1,["heredite-geometrique"]),old("recurrence",1,["conjecture-formule"]),old("recurrence",1,["heredite-somme-impairs"]),old("recurrence",1,["heredite-somme-entiers"])],
2:[old("recurrence",2,["majorant-racine6"]),old("recurrence",2,["conjecture-arithmetico"]),old("recurrence",2,["majorant-racine10"]),old("recurrence",2,["majorant-racine8"]),old("recurrence",2,["majorant-affine"])],
3:[old("recurrence",3,["borne-minorant"]),old("recurrence",3,["borne-majorant"]),old("recurrence",3,["suite-auxiliaire"]),old("recurrence",3,["rang-initial-2n-n2"]),old("recurrence",3,["rang-initial-3n-n3"]),old("recurrence",3,["rang-initial-2n-n3"]),old("recurrence",3,["rang-initial-fact"])]},
[["Hérédité d'une formule (somme, terme général)",["heredite-geometrique","heredite-somme-carres","heredite-somme-entiers","heredite-somme-impairs"]],["Conjecturer une formule à partir des premiers termes",["conjecture-arithmetico","conjecture-formule"]],["Majorer, minorer une suite par récurrence",["majorant-affine","majorant-racine10","majorant-racine6","majorant-racine8","borne-majorant","borne-minorant"]],["Rang initial, suite auxiliaire",["rang-initial-2n-n2","rang-initial-2n-n3","rang-initial-3n-n3","rang-initial-fact","suite-auxiliaire"]]],
["Hérédité d'une formule (somme, terme général) ; Conjecturer une formule à partir des premiers termes","Majorer, minorer une suite par récurrence ; Conjecturer une formule à partir des premiers termes","Majorer, minorer une suite par récurrence ; Rang initial, suite auxiliaire"]);
own("limites",{1:[old("limites",1,["lecture-gauche"]),old("limites",1,["lecture-droite"]),limRefInf,()=>{const q=limRefSomme();return q&&Object.assign(q,{shownOk:true});}],
2:[old("limites",2,["deux-factorisations"]),rt(limTaux),old("limites",2,["factorisation"])],
3:[old("limites",3,["parametre"]),old("limites",3,["conjuguee"]),old("limites",3,["fractions-etagees"])]},
[["Lire une limite sur un graphique",["lecture-gauche","lecture-droite"]],["Limites des fonctions de référence, opérations",["reference-inf","reference-somme"]],["Lever une forme 0/0 en factorisant",["deux-factorisations","factorisation","fractions-etagees"]],["Limite d'un taux d'accroissement (nombre dérivé)",["taux-exp","taux-carre","taux-ln"]],["Lever une forme indéterminée par la quantité conjuguée",["conjuguee"]],["Limite avec paramètre",["parametre"]]],
["Lire une limite sur un graphique ; Limites des fonctions de référence, opérations","Lever une forme 0/0 en factorisant ; Limite d'un taux d'accroissement (nombre dérivé)","Limite avec paramètre ; Lever une forme indéterminée par la quantité conjuguée ; Lever une forme 0/0 en factorisant"]);
own("limitinf",{1:[old("limitinf",1,["degres-egaux"]),old("limitinf",1,["concentration"]),old("limitinf",1,["parachutiste"]),old("limitinf",1,["tableau-valeurs"]),old("limitinf",1,["abonnes"])],
2:[old("limitinf",2,["produit"]),old("limitinf",2,["carre"]),old("limitinf",2,["difference"])],
3:[old("limitinf",3,["parametre-infini"]),old("limitinf",3,["conjuguee-infini"]),limComparaison]},
[["Limite à l'infini : termes de plus haut degré",["degres-egaux","produit","carre","difference"]],["Limite d'un modèle (concentration, vitesse, abonnés)",["concentration","parachutiste","abonnes","tableau-valeurs"]],["Quantité conjuguée à l'infini",["conjuguee-infini"]],["Paramètre fixé par une limite",["parametre-infini"]],["Théorèmes de comparaison (encadrement)",["comparaison-cos"]]],
["Limite à l'infini : termes de plus haut degré ; Limite d'un modèle (concentration, vitesse, abonnés)","Limite à l'infini : termes de plus haut degré","Paramètre fixé par une limite ; Quantité conjuguée à l'infini ; Théorèmes de comparaison (encadrement)"]);
own("asymptotes",{1:[old("asymptotes",1,["horizontale"]),old("asymptotes",1,["verticale"]),old("asymptotes",1,["lecture-horizontale"]),old("asymptotes",1,["lecture-verticale"])],
2:[old("asymptotes",2,["centre"]),old("asymptotes",2,["trou"]),old("asymptotes",2,["deux-verticales"])],
3:[old("asymptotes",3,["une-seule-verticale"]),old("asymptotes",3,["croise"]),asParam]},
[["Asymptote horizontale",["horizontale","lecture-horizontale","croise"]],["Asymptote verticale",["verticale","lecture-verticale","deux-verticales","une-seule-verticale","trou"]],["Centre de symétrie, intersection des asymptotes",["centre"]],["Retrouver une fonction à partir de ses asymptotes",["parametres-asymptotes"]]],
["Asymptote horizontale ; Asymptote verticale","Centre de symétrie, intersection des asymptotes ; Asymptote verticale","Asymptote verticale ; Asymptote horizontale ; Retrouver une fonction à partir de ses asymptotes"]);
own("continuite",{1:[old("continuite",1,["affine-morceaux"]),old("continuite",1,["prolongement"]),old("continuite",1,["lecture-saut"]),old("continuite",1,["lecture-hauteur"])],
2:[old("continuite",2,["parametre-deux-cotes"]),old("continuite",2,["tarif-Go"]),old("continuite",2,["parabole-droite"]),old("continuite",2,["tarif-kWh"]),old("continuite",2,["tarif-km"]),old("continuite",2,["tarif-h"])],
3:[old("continuite",3,["trois-morceaux"]),old("continuite",3,["prolongement-racine"]),old("continuite",3,["parametre-carres"])]},
[["Continuité lue sur un graphique",["lecture-saut","lecture-hauteur"]],["Fonction définie par morceaux : continuité en un point",["affine-morceaux","parabole-droite","trois-morceaux"]],["Paramètre qui rend la fonction continue (tarifs)",["parametre-deux-cotes","parametre-carres","tarif-Go","tarif-h","tarif-kWh","tarif-km"]],["Prolongement par continuité",["prolongement","prolongement-racine"]]],
["Fonction définie par morceaux : continuité en un point ; Prolongement par continuité ; Continuité lue sur un graphique","Paramètre qui rend la fonction continue (tarifs) ; Fonction définie par morceaux : continuité en un point","Fonction définie par morceaux : continuité en un point ; Prolongement par continuité ; Paramètre qui rend la fonction continue (tarifs)"]);
own("tvi",{1:[old("tvi",1,["entiers-atteints"]),old("tvi",1,["encadrement-cube"]),old("tvi",1,["dichotomie"])],
2:[old("tvi",2,["balayage"]),old("tvi",2,["tableau-limites"]),old("tvi",2,["encadrement-exp"])],
3:[old("tvi",3,["ln-x"]),old("tvi",3,["nb-cubique"]),old("tvi",3,["point-fixe"])]},
[["Théorème des valeurs intermédiaires : valeurs atteintes",["entiers-atteints","tableau-limites"]],["Encadrer une solution (balayage, dichotomie)",["encadrement-cube","dichotomie","balayage","encadrement-exp"]],["Nombre de solutions d'une équation f(x) = k",["nb-cubique","ln-x"]],["Point fixe d'une suite récurrente",["point-fixe"]]],
["Théorème des valeurs intermédiaires : valeurs atteintes ; Encadrer une solution (balayage, dichotomie)","Encadrer une solution (balayage, dichotomie) ; Théorème des valeurs intermédiaires : valeurs atteintes","Nombre de solutions d'une équation f(x) = k ; Point fixe d'une suite récurrente"]);
own("compo",{1:[old("compo",1,["v27-compo-tab"]),gen("compo",1,"compo-image"),old("compo",1,["v27-compo-temp"]),old("compo",1,["v27-compo-expr"])],
2:[old("compo",2,["compo-n3-0"]),old("compo",2,["compo-n2-0"]),old("compo",2,["v27-compo-ff"])],
3:[old("compo",3,["domaine-racine"]),old("compo",3,["domaine-composee"]),old("compo",3,["homographique-affine"])]},
[["Calculer une image par une composée",["v27-compo-tab","v27-compo-temp","compo-image","compo-n3-0"]],["Expression d'une composée",["v27-compo-expr","compo-n2-0","v27-compo-ff","homographique-affine"]],["Ensemble de définition d'une composée",["domaine-racine","domaine-composee"]]],
["Calculer une image par une composée ; Expression d'une composée","Calculer une image par une composée ; Expression d'une composée","Ensemble de définition d'une composée ; Expression d'une composée"]);
own("derivcomp",{1:[old("derivcomp",1,["racine-affine"]),old("derivcomp",1,["trigo-sin"]),old("derivcomp",1,["puissance-affine"]),old("derivcomp",1,["trigo-cos"])],
2:[old("derivcomp",2,["racine-carre"]),old("derivcomp",2,["puissance-carre"]),old("derivcomp",2,["inverse-puissance"])],
3:[old("derivcomp",3,["racine-expression"]),old("derivcomp",3,["produit-composee"]),old("derivcomp",3,["grande-roue"]),old("derivcomp",3,["maree"])]},
[["Dériver √(u), uⁿ avec u affine",["racine-affine","puissance-affine"]],["Dériver cos(u), sin(u)",["trigo-sin","trigo-cos","grande-roue","maree"]],["Dériver √(u), uⁿ, 1/uⁿ dans le cas général",["racine-carre","puissance-carre","inverse-puissance","racine-expression"]],["Produit et composée",["produit-composee"]]],
["Dériver √(u), uⁿ avec u affine ; Dériver cos(u), sin(u)","Dériver √(u), uⁿ, 1/uⁿ dans le cas général","Dériver √(u), uⁿ, 1/uⁿ dans le cas général ; Produit et composée ; Dériver cos(u), sin(u)"]);
own("derivseconde",{1:[old("derivseconde",1,["lecture-seconde"]),old("derivseconde",1,["valeur-seconde"]),old("derivseconde",1,["inflexion-cubique"])],
2:[old("derivseconde",2,["concave-cubique"]),old("derivseconde",2,["point-inflexion"]),old("derivseconde",2,["convexe-cubique"]),old("derivseconde",2,["inflexion-quartique"])],
3:[old("derivseconde",3,["inflexion-cloche"]),old("derivseconde",3,["tangente-inflexion"]),old("derivseconde",3,["parametre-inflexion"])]},
[["Lire, calculer une dérivée seconde",["lecture-seconde","valeur-seconde"]],["Convexité, concavité",["concave-cubique","convexe-cubique","inflexion-cloche"]],["Point d'inflexion",["inflexion-cubique","point-inflexion","inflexion-quartique","parametre-inflexion"]],["Tangente au point d'inflexion, position de la courbe",["tangente-inflexion"]]],
["Lire, calculer une dérivée seconde ; Point d'inflexion","Convexité, concavité ; Point d'inflexion","Convexité, concavité ; Tangente au point d'inflexion, position de la courbe ; Point d'inflexion"]);
own("etudefct",{1:[old("etudefct",1,["domaine"]),old("etudefct",1,["maximum-cubique"]),old("etudefct",1,["zeros-cubique"])],
2:[old("etudefct",2,["bicarree"]),old("etudefct",2,["rationnelle-bosse"]),old("etudefct",2,["x-plus-inverse"])],
3:[old("etudefct",3,["nombre-solutions"]),old("etudefct",3,["quartique-palier"]),coutMoyen]},
[["Ensemble de définition, racines",["domaine","zeros-cubique"]],["Variations, extremums, optimisation",["cout-moyen","maximum-cubique","bicarree","rationnelle-bosse","x-plus-inverse","quartique-palier"]],["Nombre de solutions de f(x) = k",["nombre-solutions"]]],
["Ensemble de définition, racines ; Variations, extremums, optimisation","Variations, extremums, optimisation","Nombre de solutions de f(x) = k ; Variations, extremums, optimisation"]);
own("lnfr",{1:[old("lnfr",1,["proprietes"]),old("lnfr",1,["ln-egal"]),old("lnfr",1,["exp-egal"])],
2:[old("lnfr",2,["puissance"]),old("lnfr",2,["ln-affine"]),old("lnfr",2,["seuil-abonnes"]),old("lnfr",2,["seuil-capital"]),old("lnfr",2,["seuil-population"])],
3:[old("lnfr",3,["changement-variable"]),old("lnfr",3,["domaine-equation"]),old("lnfr",3,["seuil-medicament"]),old("lnfr",3,["seuil-lac"]),old("lnfr",3,["seuil-voiture"])]},
[["Propriétés algébriques du logarithme",["proprietes","puissance"]],["Équations ln(a) = ln(b), eˣ = k",["ln-egal","exp-egal","ln-affine","domaine-equation","changement-variable"]],["Seuil avec le logarithme",["seuil-abonnes","seuil-capital","seuil-lac","seuil-medicament","seuil-population","seuil-voiture"]]],
["Propriétés algébriques du logarithme ; Équations ln(a) = ln(b), eˣ = k","Propriétés algébriques du logarithme ; Équations ln(a) = ln(b), eˣ = k ; Seuil avec le logarithme","Équations ln(a) = ln(b), eˣ = k ; Seuil avec le logarithme"]);
own("lnexp",{1:[old("lnexp",1,["derivee-ln"]),old("lnexp",1,["integrale-inverse"]),old("lnexp",1,["ln-puissance"]),old("lnexp",1,["exp-affine"]),old("lnexp",1,["derivee-exp"]),old("lnexp",1,["exp-simple"]),old("lnexp",1,["ln-affine"]),old("lnexp",1,["integrale-exp"])],
2:[old("lnexp",2,["produit-ln"]),old("lnexp",2,["produit-exp"]),old("lnexp",2,["ln-somme"]),old("lnexp",2,["ln-compose"]),old("lnexp",1,["ln-affine"]),old("lnexp",2,["exp-quadratique"]),old("lnexp",2,["exp-compose"]),old("lnexp",2,["produit-x2ln"])],
3:[old("lnexp",3,["minimum-ln"]),old("lnexp",3,["maximum-exp"]),old("lnexp",3,["tangente-ln"]),old("lnexp",3,["tangente-exp"]),old("lnexp",3,["ln-sur-x"]),old("lnexp",3,["u-prime-exp"]),old("lnexp",3,["u-prime-sur-u"])]},
[["Dériver ln, exp et leurs composées",["derivee-ln","derivee-exp","ln-compose","exp-compose","exp-quadratique","produit-ln","produit-exp","produit-x2ln"]],["Équations et expressions avec ln et exp",["ln-puissance","exp-affine","exp-simple","ln-affine","ln-somme"]],["Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ",["integrale-inverse","integrale-exp","u-prime-exp","u-prime-sur-u"]],["Extremum, tangente",["minimum-ln","maximum-exp","tangente-ln","tangente-exp","ln-sur-x"]]],
["Dériver ln, exp et leurs composées ; Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ ; Équations et expressions avec ln et exp","Dériver ln, exp et leurs composées ; Équations et expressions avec ln et exp","Extremum, tangente ; Primitives et intégrales de 1/x, eˣ, u'/u, u'eᵘ"]);
own("etudelnexp",{1:[old("etudelnexp",1,["lim-ln-x"]),old("etudelnexp",1,["zero-ln"]),old("etudelnexp",1,["lim-exp-puissance"]),old("etudelnexp",1,["domaine-ln"])],
2:[old("etudelnexp",2,["min-affine-exp"]),old("etudelnexp",2,["max-ln-sur-x"]),old("etudelnexp",2,["min-xlnx"])],
3:[old("etudelnexp",3,["min-exp-param"]),old("etudelnexp",3,["zero-ln-quadratique"]),old("etudelnexp",3,["min-xn-ln"])]},
[["Limites avec ln et exp (croissances comparées)",["lim-ln-x","lim-exp-puissance"]],["Ensemble de définition, racine avec ln",["domaine-ln","zero-ln","zero-ln-quadratique"]],["Extremum d'une fonction avec ln ou exp",["min-affine-exp","max-ln-sur-x","min-xlnx","min-exp-param","min-xn-ln"]]],
["Limites avec ln et exp (croissances comparées) ; Ensemble de définition, racine avec ln","Extremum d'une fonction avec ln ou exp","Extremum d'une fonction avec ln ou exp ; Ensemble de définition, racine avec ln"]);
own("croissance",{1:[old("croissance",1,["demi-vie-jours"]),old("croissance",1,["demi-vie-ans"]),old("croissance",1,["vitesse-bacteries"]),old("croissance",1,["vitesse-placement"]),old("croissance",1,["taux-doublement"]),old("croissance",1,["vitesse-ville"]),old("croissance",1,["doublement"]),old("croissance",1,["demi-vie-heures"])],
2:[old("croissance",2,["seuil"]),old("croissance",2,["carbone14"]),old("croissance",2,["taux-bactéries"]),old("croissance",2,["taux-levures"]),old("croissance",2,["taux-abonnés"]),old("croissance",2,["medicament-temps"])],
3:[old("croissance",3,["doublement-annuel"]),old("croissance",3,["limitee-valeur-ventes"]),old("croissance",3,["limitee-ventes"]),old("croissance",3,["taux-continu"]),old("croissance",3,["refroidissement-temperature"]),old("croissance",3,["limitee-rumeur"]),old("croissance",3,["refroidissement-temps"]),old("croissance",3,["limitee-valeur-mots"]),old("croissance",3,["limitee-valeur-rumeur"]),old("croissance",3,["limitee-mots"])]},
[["Demi-vie, temps de doublement",["demi-vie-ans","demi-vie-heures","demi-vie-jours","doublement","taux-doublement","doublement-annuel","carbone14"]],["Taux, vitesse de croissance d'un modèle exponentiel",["vitesse-bacteries","vitesse-placement","vitesse-ville","taux-abonnés","taux-bactéries","taux-continu","taux-levures"]],["Seuil dans un modèle",["seuil","medicament-temps","refroidissement-temps"]],["Croissance limitée, refroidissement",["limitee-mots","limitee-rumeur","limitee-valeur-mots","limitee-valeur-rumeur","limitee-valeur-ventes","limitee-ventes","refroidissement-temperature"]]],
["Demi-vie, temps de doublement ; Taux, vitesse de croissance d'un modèle exponentiel","Seuil dans un modèle ; Demi-vie, temps de doublement ; Taux, vitesse de croissance d'un modèle exponentiel","Demi-vie, temps de doublement ; Croissance limitée, refroidissement ; Taux, vitesse de croissance d'un modèle exponentiel ; Seuil dans un modèle"]);
own("trigfr",{1:[old("trigfr",1,["valeur"]),old("trigfr",1,["derivee"]),old("trigfr",1,["equation-sin"])],
2:[old("trigfr",2,["inequation-sin"]),old("trigfr",2,["derivee-compose-cos"]),old("trigfr",2,["periode-sin"]),old("trigfr",2,["periode-cos"]),old("trigfr",2,["inequation-cos"]),old("trigfr",2,["derivee-compose-sin"])],
3:[old("trigfr",3,["etude"]),old("trigfr",3,["nb-solutions-sin"]),old("trigfr",3,["nb-solutions-cos"]),old("trigfr",3,["limite"])]},
[["Valeurs, périodicité de sin et cos",["valeur","periode-sin","periode-cos","limite"]],["Dériver sin, cos et leurs composées",["derivee","derivee-compose-cos","derivee-compose-sin","etude"]],["Équations, inéquations trigonométriques",["equation-sin","inequation-sin","inequation-cos","nb-solutions-sin","nb-solutions-cos"]]],
["Valeurs, périodicité de sin et cos ; Dériver sin, cos et leurs composées ; Équations, inéquations trigonométriques","Équations, inéquations trigonométriques ; Dériver sin, cos et leurs composées ; Valeurs, périodicité de sin et cos","Dériver sin, cos et leurs composées ; Équations, inéquations trigonométriques ; Valeurs, périodicité de sin et cos"]);
own("primitives",{1:[old("primitives",1,["condition"]),old("primitives",1,["verifier"]),old("primitives",1,["polynome"])],
2:[old("primitives",2,["inverse-carre"]),old("primitives",2,["affine-puissance"]),old("primitives",2,["cosinus"])],
3:[old("primitives",3,["pente-donnee"]),old("primitives",3,["simplifier"]),old("primitives",3,["position-drone"]),old("primitives",3,["cout-marginal"]),old("primitives",3,["position-ascenseur"]),old("primitives",3,["position-chariot"])]},
[["Vérifier qu'une fonction est une primitive",["verifier"]],["Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme",["polynome","affine-puissance","simplifier"]],["Primitives de 1/x², de cos, de sin",["inverse-carre","cosinus"]],["Primitive vérifiant une condition",["condition","pente-donnee"]],["Position à partir de la vitesse, coût marginal",["position-ascenseur","position-chariot","position-drone","cout-marginal"]]],
["Primitive vérifiant une condition ; Vérifier qu'une fonction est une primitive ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme","Primitives de 1/x², de cos, de sin ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme","Primitive vérifiant une condition ; Primitives de xⁿ, de (ax + b)ⁿ, d'un polynôme ; Position à partir de la vitesse, coût marginal"]);
own("eqdiff",{1:[old("eqdiff",1,["y-egal-ky"]),old("eqdiff",1,["verifier"]),old("eqdiff",1,["trouver-k"])],
2:[old("eqdiff",2,["equilibre"]),old("eqdiff",2,["ay-plus-f-donnee"]),old("eqdiff",2,["ay-plus-b"])],
3:[old("eqdiff",3,["chute"]),old("eqdiff",3,["ay-plus-f-affine"]),old("eqdiff",3,["refroidissement"]),old("eqdiff",3,["ay-plus-f-exp"])]},
[["Solutions de y' = ay",["y-egal-ky","trouver-k"]],["Vérifier une solution",["verifier"]],["y' = ay + b : solution constante, solutions",["equilibre","ay-plus-b","chute","refroidissement"]],["y' = ay + f : à partir d'une solution particulière",["ay-plus-f-affine","ay-plus-f-donnee","ay-plus-f-exp"]]],
["Solutions de y' = ay ; Vérifier une solution","y' = ay + b : solution constante, solutions ; y' = ay + f : à partir d'une solution particulière","y' = ay + b : solution constante, solutions ; y' = ay + f : à partir d'une solution particulière"]);
own("integrale",{1:[old("integrale",1,["aire-trapeze"]),old("integrale",1,["polynome"]),old("integrale",1,["chasles"]),old("integrale",1,["bornes-inversees"]),old("integrale",1,["linearite"]),old("integrale",1,["constante"])],
2:[old("integrale",2,["moyenne-temperature"]),old("integrale",2,["racine"]),old("integrale",2,["inverse-carre"]),old("integrale",2,["moyenne"]),old("integrale",2,["cosinus-constante"]),old("integrale",2,["sinus"]),old("integrale",2,["cosinus-2x"])],
3:[old("integrale",3,["freinage"]),old("integrale",3,["debit"]),old("integrale",3,["affine-puissance"]),old("integrale",3,["borne-quadratique"]),old("integrale",3,["borne-cube"])]},
[["Intégrale et aire (figures simples)",["aire-trapeze","constante"]],["Calculer une intégrale avec une primitive",["polynome","racine","inverse-carre","cosinus-constante","sinus","cosinus-2x","affine-puissance"]],["Linéarité, Chasles, bornes",["chasles","bornes-inversees","linearite","borne-quadratique","borne-cube"]],["Valeur moyenne ; intégrale en contexte",["moyenne","moyenne-temperature","freinage","debit"]]],
["Intégrale et aire (figures simples) ; Calculer une intégrale avec une primitive ; Linéarité, Chasles, bornes","Valeur moyenne ; intégrale en contexte ; Calculer une intégrale avec une primitive","Valeur moyenne ; intégrale en contexte ; Calculer une intégrale avec une primitive ; Linéarité, Chasles, bornes"]);
own("aireint",{1:[old("aireint",1,["sous-courbe"]),old("aireint",1,["droite-parabole"]),old("aireint",1,["parabole-axe"])],
2:[old("aireint",2,["changement-signe"]),old("aireint",2,["cubique-impaire"]),old("aireint",2,["deux-paraboles"]),old("aireint",2,["parabole-droite"])],
3:[old("aireint",3,["racine-droite"]),old("aireint",3,["parametre-borne"]),old("aireint",3,["corde"]),old("aireint",3,["parametre-droite"])]},
[["Aire sous une courbe",["sous-courbe","parabole-axe"]],["Aire d'un domaine où la fonction change de signe",["changement-signe","cubique-impaire"]],["Aire entre deux courbes",["droite-parabole","deux-paraboles","parabole-droite","racine-droite","corde"]],["Aire avec paramètre",["parametre-borne","parametre-droite"]]],
["Aire sous une courbe ; Aire entre deux courbes","Aire d'un domaine où la fonction change de signe ; Aire entre deux courbes","Aire entre deux courbes ; Aire avec paramètre"]);
own("intparties",{1:[old("intparties",1,["primitive-x-exp"]),old("intparties",1,["x-exp"]),old("intparties",1,["ln-seul"])],
2:[old("intparties",2,["x-sin"]),old("intparties",2,["x-exp-neg"]),old("intparties",2,["affine-exp"]),old("intparties",2,["x-cos"])],
3:[old("intparties",3,["x2-exp"]),old("intparties",3,["xn-ln"]),old("intparties",3,["exp-sin"])]},
[["Primitive de x·eˣ, de ln",["primitive-x-exp","ln-seul"]],["Une intégration par parties",["x-exp","x-sin","x-cos","x-exp-neg","affine-exp","xn-ln"]],["Deux intégrations par parties",["x2-exp","exp-sin"]]],
["Primitive de x·eˣ, de ln ; Une intégration par parties","Une intégration par parties","Deux intégrations par parties ; Une intégration par parties"]);
own("intmaj",{1:[old("intmaj",1,["encadrement-min"]),old("intmaj",1,["encadrement-max"]),old("intmaj",1,["monotone-rac9"]),old("intmaj",1,["monotone-rac16"]),old("intmaj",1,["valeur-moyenne"]),old("intmaj",1,["monotone-rac25"]),old("intmaj",1,["monotone-rac36"]),old("intmaj",1,["monotone-inverse"])],
2:[old("intmaj",2,["decroissante-max"]),old("intmaj",2,["comparer-ex2"]),old("intmaj",2,["comparer-inv"]),old("intmaj",2,["comparer-ex3"]),old("intmaj",2,["comparer-rac"]),old("intmaj",2,["majorer-exp-sin"]),old("intmaj",2,["decroissante-min"])],
3:[old("intmaj",3,["rectangles-gauche"]),old("intmaj",3,["rectangles-droite"]),old("intmaj",3,["majorant-xn-max"]),old("intmaj",3,["majorant-xn-min"]),old("intmaj",3,["seuil"])]},
[["Encadrer une intégrale par un encadrement de la fonction",["encadrement-min","encadrement-max","monotone-inverse","monotone-rac16","monotone-rac25","monotone-rac36","monotone-rac9","decroissante-max","decroissante-min"]],["Valeur moyenne",["valeur-moyenne"]],["Comparer deux intégrales (positivité)",["comparer-ex2","comparer-ex3","comparer-inv","comparer-rac","majorer-exp-sin","majorant-xn-max","majorant-xn-min"]],["Méthode des rectangles, seuil",["rectangles-gauche","rectangles-droite","seuil"]]],
["Encadrer une intégrale par un encadrement de la fonction ; Valeur moyenne","Encadrer une intégrale par un encadrement de la fonction ; Comparer deux intégrales (positivité)","Méthode des rectangles, seuil ; Comparer deux intégrales (positivité)"]);
own("suiteint",{1:[old("suiteint",1,["difference"]),old("suiteint",1,["puissance"]),old("suiteint",1,["exponentielle"])],
2:[old("suiteint",2,["somme-consecutifs"]),old("suiteint",2,["beta"]),old("suiteint",2,["ipp-recurrence"])],
3:[old("suiteint",3,["seuil-exp"]),old("suiteint",3,["limite-nIn-ex"]),old("suiteint",3,["limite-nIn-inv"]),old("suiteint",3,["wallis"]),old("suiteint",3,["limite-nIn-emx"])]},
[["Calculer les premiers termes",["puissance","exponentielle"]],["Sens de variation par la différence",["difference","seuil-exp"]],["Relation de récurrence (linéarité, parties)",["somme-consecutifs","beta","ipp-recurrence","wallis"]],["Limite d'une suite d'intégrales",["limite-nIn-emx","limite-nIn-ex","limite-nIn-inv"]]],
["Sens de variation par la différence ; Calculer les premiers termes","Relation de récurrence (linéarité, parties)","Sens de variation par la différence ; Limite d'une suite d'intégrales ; Relation de récurrence (linéarité, parties)"]);
Object.assign(FRCH12,{limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

