
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));


const FF=[(a,b)=>["x^2"+sg(a),(x)=>x*x+a],(a,b)=>[a+"x^2"+sg(b),(x)=>a*x*x+b],(a,b)=>["(x"+sg(a)+")(x"+sg(b)+")",(x)=>(x+a)*(x+b)],(a,b)=>[a+"x"+sg(b),(x)=>a*x+b]];
const appartient10=(lv)=>()=>{const a=R.nz(-5,5),b=R.nz(-4,4),[e,f]=pk(lv===1?FF.slice(0,1).concat(FF.slice(3)):FF)(a,b),x=R.nz(-4,4),ok=pk([true,false]),y=ok?f(x):f(x)+R.nz(-3,3);
return choose("On note "+M("\\mathcal{C}")+" la courbe représentative de la fonction "+M("f(x) = "+e)+". Le point "+M("A("+x+" \\,;\\, "+y+")")+" appartient-il à "+M("\\mathcal{C}")+" ?",[["Oui",ok,"Calcule f("+x+") et compare avec l'ordonnée de A."],["Non",!ok,"Calcule f("+x+") et compare avec l'ordonnée de A."]],M("f("+x+") = "+f(x))+(ok?" : c'est l'ordonnée de A, donc A est sur la courbe.":" ≠ "+y+" : A n'est pas sur la courbe."),"appartient10");};
const coord10=(lv)=>()=>{const a=R.nz(-5,5),b=R.nz(-4,4),[e,f]=pk(lv===1?FF.slice(0,2):FF)(a,b);
if(lv<3){const x=R.nz(-4,4);return V("Le point "+M("B")+" d'abscisse "+M(x)+" est sur la courbe de "+M("f(x) = "+e)+". Quelle est son ordonnée ?",f(x),M("y_B = f("+x+") = "+f(x))+".","coord10",[],[TR(-f(x),"Attention aux signes : mets "+x+" entre parenthèses.")]);}
const m=ri(2,5),p=R.nz(-6,6),y0=R.nz(-9,9),x0=r6((y0-p)/ m);if(!Number.isInteger(x0))return null;
return V("Le point "+M("C")+" d'ordonnée "+M(y0)+" est sur la droite d'équation "+M("y = "+m+"x"+sg(p))+". Quelle est son abscisse ?",x0,M(m+"x"+sg(p)+" = "+y0)+", donc "+M("x = "+x0)+".","coord10",[],[TR(m*y0+p,"On connaît l'ordonnée : on résout une équation.")]);};
own("fimg",{1:[old("fimg",1,["lire-image"]),old("fimg",1,["preimage-aff"]),old("fimg",1,["image-poly","ordonnee-origine"]),appartient10(1),coord10(1),old("fimg",2,["preimage-carre"])],
2:[old("fimg",2,["erreur"]),old("fimg",2,["preimage-carre"]),appartient10(2),coord10(2),old("fimg",2,["lire-preimages","image-racine"])],
3:[old("fimg",3,["compose"]),old("fimg",3,["parametre"]),appartient10(3),coord10(3),old("fimg",2,["preimage-carre"])]},
[["Calculer ou lire une image",["image-racine","erreur","compose","image-poly","ordonnee-origine","lire-image"]],["Antécédents par le calcul ou sur le graphique",["preimage-carre","lire-preimages","preimage-aff"]],["Exploiter l'équation d'une courbe (appartenance, coordonnées)",["appartient10","coord10","parametre"]]],
["Lire f(1), antécédent par f(x) = −x + 6, f(−4), A sur la courbe ?, ordonnée d'un point","Erreur de signe, antécédents, appartenance, coordonnées","f(f(−2)), paramètre, appartenance, abscisse d'un point d'une droite"]);

own("lectgraph",{1:[old("lectgraph",1,["lire-image","ordonnee"]),old("lectgraph",1,["lire-antecedent"]),old("lectgraph",1,["zero","nb-zeros"]),old("lectgraph",2,["valeur-max","valeur-min"]),old("lectgraph",3,["signe-graph"])],
2:[old("lectgraph",2,["nb-solutions","symetrie"]),old("lectgraph",2,["max-intervalle","min-intervalle"]),old("lectgraph",2,["decroissance","max-local"]),old("lectgraph",2,["valeur-min","valeur-max"]),old("lectgraph",3,["f-egal-g"])],
3:[old("lectgraph",3,["signe-graph"]),old("lectgraph",3,["f-de-f"]),old("lectgraph",3,["f-sup-g"]),old("lectgraph",3,["f-egal-g"]),old("lectgraph",3,["variations"])]},
[["Lire des images et des antécédents",["lire-image","lire-antecedent","ordonnee","zero","nb-zeros","nb-solutions","symetrie","f-de-f"]],["Variations, extremums",["max-intervalle","valeur-min","min-intervalle","valeur-max","decroissance","max-local","variations"]],["Résoudre graphiquement (f(x) = g(x), f(x) > g(x), signe)",["signe-graph","f-sup-g","f-egal-g"]]],
["Lire f(2), f(0), résoudre f(x) = −3, racines, maximum, signe","Nombre de solutions, maximum sur un intervalle, décroissance, f(x) = g(x)","f(x) < 0, f(f(1)), f(x) > g(x), f(x) = g(x), intervalle où f croît"]);

const reconnaitre10=(lv)=>()=>{const a=R.nz(-6,6),b=R.nz(-9,9),c=ri(2,7),lin=lv===2&&pk([0,1]);
const good=lin?[M("f(x) = "+(a===1?"":a===-1?"-":a)+"x"),"linéaire"]:pk([[M("f(x) = \\frac{"+a+"x"+sg(b)+"}{"+c+"}"),"affine"],[M("f(x) = "+b+sg(a)+"x"),"affine"],[M("f(x) = "+c+"(x"+sg(b)+")"),"affine"]]);
const bad=sh([[M("g(x) = "+a+"x^2"+sg(b)),false,"x est au carré : la courbe n'est pas une droite."],[M("h(x) = \\frac{"+c+"}{x}"+sg(b)),false,"x est au dénominateur : ce n'est pas une fonction affine."],[M("k(x) = \\sqrt{x}"+sg(b)),false,"Racine de x : pas une fonction affine."]]).slice(0,2);
return choose("Laquelle de ces fonctions est "+(lin?"linéaire":"affine")+" (représentée par une droite"+(lin?" qui passe par l'origine":"")+") ?",sh([[good[0],true]].concat(bad)),"Une fonction affine s'écrit "+M("ax + b")+(lin?" ; elle est linéaire si "+M("b = 0"):"")+" : "+good[0]+".","reconnaitre10");};
own("affine",{1:[reconnaitre10(1),old("affine",1,["image","image-lue"]),old("affine",1,["b-lu"]),old("affine",1,["pente"]),old("affine",2,["antecedent"])],
2:[old("affine",2,["expression"]),old("affine",2,["antecedent"]),old("affine",2,["pente-fraction"]),reconnaitre10(2),old("affine",3,["forfaits"])],
3:[old("affine",3,["parallele"]),old("affine",3,["f-sup-g-droites"]),old("affine",3,["temperature","forfaits"]),old("affine",3,["expression-fraction"]),old("affine",2,["antecedent"])]},
[["Reconnaître une fonction affine ou linéaire",["reconnaitre10"]],["Expression à partir de deux points ou du graphique",["pente","b-lu","expression","expression-lue","graphe","pente-fraction","expression-fraction","parallele"]],["Images, antécédents",["antecedent","image","image-lue"]],["Problèmes (comparer deux tarifs, conversions)",["forfaits","temperature","f-sup-g-droites"]]],
["Reconnaître une fonction affine, f(4), lire f(−4), lire b, pente par deux images, antécédent","f(x) à partir de deux images, antécédent, pente fractionnaire, linéaire, forfaits","Droite parallèle, f(x) ≤ g(x) lu, Fahrenheit, ordonnée à l'origine fractionnaire"]);
const sens10=(lv)=>()=>{const t=lv===3?1:0;
if(t===0){const k=pk([2,3]),m=pk([4,5,7]),sgn=pk([1,-1]),a=lv===1?R.nz(-5,5):(sgn*k)/ m,b=R.nz(-9,9),A=lv===1?String(a):FrS(sgn*k,m);
return choose("La fonction "+M("f(x) = "+A+"x"+sg(b))+" est…",[["croissante sur ℝ",a>0],["décroissante sur ℝ",a<0],["constante sur ℝ",false,"Le coefficient de x n'est pas nul."]],"Le coefficient directeur "+M(A)+" est "+(a>0?"positif : f est croissante.":"négatif : f est décroissante."),"sens10");}
const x1=ri(-5,0),x2=x1+ri(2,6),y1=R.nz(-9,9),y2=y1+R.nz(-8,8);
return choose("Une fonction affine "+M("f")+" vérifie "+M("f("+x1+") = "+y1)+" et "+M("f("+x2+") = "+y2)+". Elle est…",[["croissante",y2>y1],["décroissante",y2<y1]],"De "+x1+" à "+x2+", l'image passe de "+y1+" à "+y2+" : f est "+(y2>y1?"croissante":"décroissante")+" (coefficient "+M(FrS(y2-y1,x2-x1))+").","sens10");};
own("affzero",{1:[old("affzero",1,["signe+"]),old("affzero",1,["zero"]),old("affzero",1,["bougie","reservoir"]),sens10(1)],
2:[old("affzero",2,["signe-"]),old("affzero",2,["zerofrac"]),old("affzero",2,["large"]),sens10(2)],
3:[old("affzero",3,["trottinette"]),old("affzero",3,["develop"]),old("affzero",3,["fg"]),sens10(3)]},
[["Racine d'une fonction affine",["zero","zerofrac","bougie","reservoir"]],["Signe ; inéquation",["signe+","signe-","large","develop","fg"]],["Sens de variation",["sens10"]],["Problèmes",["trottinette"]]],
["f(x) > 0, racine, bougie qui raccourcit, croissante ou décroissante","Signe avec coefficient négatif, racine fractionnaire, inéquation large, sens de variation","Deux formules, développer puis résoudre, f(x) > g(x), sens d'après deux valeurs"]);

own("modaff",{1:[old("modaff",1,["piscine","musique"]),old("modaff",1,["taxi"]),old("modaff",1,["velos","cartes"]),old("modaff",1,["forfait"])],
2:[old("modaff",2,["location"]),old("modaff",2,["expr-seance","expr-km"]),old("modaff",2,["abonnement"]),old("modaff",1,["velos","cartes"]),old("modaff",3,["reservoir"])],
3:[old("modaff",3,["benefice"]),old("modaff",3,["bougie"]),old("modaff",3,["reservoir"]),old("modaff",2,["location"])]},
[["Calculer avec un modèle affine",["piscine","musique","forfait"]],["Retrouver la part fixe et le prix unitaire",["velos","cartes","bougie"]],["Écrire le modèle, comparer deux offres",["expr-seance","expr-km","location","abonnement"]],["Seuil, rentabilité",["taxi","benefice","reservoir"]]],
["Coût d'un abonnement, km possibles en taxi, part fixe et prix unitaire","Comparer deux offres, écrire C(x), seuil de rentabilité d'un abonnement","Bénéfice, bougie, réservoir, deux offres de location"]);

own("absval",{1:[old("absval",1,["image","calcul"]),old("absval",1,["eq-simple"]),old("absval",1,["droite","altitude","temperature"]),old("absval",3,["distance-inf"])],
2:[old("absval",2,["isoler","impossible"]),old("absval",2,["preimage","eq-lin"]),old("absval",3,["distance-inf"]),old("absval",1,["droite","altitude","temperature"])],
3:[old("absval",3,["plus-proche"]),old("absval",3,["distance-sup","inequation"]),old("absval",3,["milieu","verif"]),old("absval",1,["image"])]},
[["Valeur absolue, distance, image",["calcul","droite","altitude","temperature","image"]],["Équations avec une valeur absolue",["eq-simple","isoler","impossible","preimage","eq-lin","milieu","verif"]],["Inéquations (distance à un nombre)",["plus-proche","distance-sup","distance-inf","inequation"]]],
["|−4| − |1 − 3|, distance sur une droite graduée, |x − 6| = 3, |x − 4| < 5","3|x − 2| − 8 = 7, pas de solution, antécédents, distance","|x − 4| ≤ |x − 2|, |3x + 5| ≥ 3, |x + 1| = |x − 1|, image"]);



const IV=(I)=>(I[1]?"[":"]")+I[0]+" \\,;\\, "+I[2]+(I[3]?"]":"[");
const inI=(x,I)=>(x>I[0]||(x===I[0]&&I[1]))&&(x<I[2]||(x===I[2]&&I[3]));
const subI=(I,J)=>(I[0]>J[0]||(I[0]===J[0]&&(J[1]||!I[1])))&&(I[2]<J[2]||(I[2]===J[2]&&(J[3]||!I[3])));
const inclusion=(lv)=>()=>{const rI=()=>{const a=ri(-6,4),b=a+ri(2,7);return[a,lv===1?true:R.rand()<0.5,b,lv===1?true:R.rand()<0.5];};
for(let t=0;t<200;t++){const S=[];
for(let k=0;k<4;k++){if(lv===2&&R.rand()<0.35){const J=rI(),x=pk([J[0],J[2],ri(J[0]-1,J[2]+1)]);S.push([M(x+" \\in "+IV(J)),inI(x,J)]);}
else{const J=rI(),I=R.rand()<0.6?[J[0]+pk([0,0,1,-1]),lv===1?true:R.rand()<0.5,J[2]+pk([0,0,-1,1]),lv===1?true:R.rand()<0.5]:rI();if(I[0]>=I[2]){k--;continue;}S.push([M(IV(I)+" \\subset "+IV(J)),subI(I,J)]);}}
if(S.filter((s)=>s[1]).length!==1||new Set(S.map((s)=>s[0])).size<4)continue;
const ok=S.find((s)=>s[1])[0];
const q=choose("Une seule de ces affirmations est vraie. Laquelle ?",S.map(([t0,v])=>[t0,v,"Compare les bornes une à une, sans oublier les crochets : une borne exclue (crochet tourné vers l'extérieur) n'appartient pas à l'intervalle."]),
ok+(/\\in /.test(ok)?" : le nombre est entre les bornes (une borne n'appartient à l'intervalle que si le crochet est tourné vers elle).":" : chaque nombre de l'intervalle de gauche est dans celui de droite (bornes comparées, crochets compris).")+" Les autres affirmations sont fausses.","inclusion");
return Object.assign(q,{guide:[GR("Pour "+M("I \\subset J")+", faut-il que la borne gauche de "+M("I")+" soit supérieure ou égale à celle de "+M("J")+" ? (1 oui, 0 non)",1,"Oui : et la borne droite de I inférieure ou égale à celle de J (crochets compris).")]});}
return null;};

const IMPL=()=>{const a=ri(2,6),p=pk([[4,6,12],[6,9,18],[4,10,20],[6,8,24]]);
return pk([
{t:"Pour tout réel "+M("x")+", si "+M("x^2 > "+a*a)+" alors "+M("x > "+a)+".",P:(x)=>x*x>a*a,Q:(x)=>x>a,c:[-a-1,-a-2,a+1,a+3,0,-1,a-1],vraie:false},
{t:"Pour tout réel "+M("x")+", si "+M("x \\lt "+a)+" alors "+M("x^2 \\lt "+a*a)+".",P:(x)=>x<a,Q:(x)=>x*x<a*a,c:[-a-1,-a-3,a-1,0,a+1,1],vraie:false},
{t:"Pour tout entier "+M("n")+", si "+M("n")+" est pair alors "+M("n")+" est un multiple de 4.",P:(n)=>n%2===0,Q:(n)=>n%4===0,c:[2+4*ri(2,6),4*ri(2,6),2*ri(3,9)+1,4*ri(7,12)],vraie:false},
{t:"Pour tout entier "+M("n")+", si "+M("n")+" est divisible par "+p[0]+" et par "+p[1]+" alors "+M("n")+" est divisible par "+p[0]*p[1]+".",P:(n)=>n%p[0]===0&&n%p[1]===0,Q:(n)=>n%(p[0]*p[1])===0,c:[p[2],3*p[2],p[0]*p[1],p[0]*p[1]*2,p[0]*5,p[1]*7],vraie:false},
{t:"Pour tout réel "+M("x")+", "+M("x^2 \\geqslant x")+".",P:()=>true,Q:(x)=>x*x>=x,c:[0.5,0.2,2,-3,1,0,5],vraie:false},
{t:"Pour tout entier "+M("n")+", si "+M("n")+" est un multiple de 6 alors "+M("n")+" est pair.",P:(n)=>n%6===0,Q:(n)=>n%2===0,c:[12,18,3,9,8,15],vraie:true},
{t:"Pour tout réel "+M("x")+", si "+M("x > "+a)+" alors "+M("x^2 > "+a*a)+".",P:(x)=>x>a,Q:(x)=>x*x>a*a,c:[a+1,-a-1,0,a-1,a+2],vraie:true}]);};
const fx=(v)=>M(N(v));
const implication=()=>{for(let t=0;t<100;t++){const S=IMPL();S.c=[...new Set(S.c)];const cex=S.c.filter((x)=>S.P(x)&&!S.Q(x)),non=S.c.filter((x)=>!(S.P(x)&&!S.Q(x)));
if(S.vraie!==!cex.length||non.length<2)continue;
const o=S.vraie?[["Vraie",true],["Fausse ; contre-exemple : "+fx(non[0]),false,fx(non[0])+" n'est pas un contre-exemple : il faut que l'hypothèse soit vraie et la conclusion fausse."],["Fausse ; contre-exemple : "+fx(non[1]),false,fx(non[1])+" ne vérifie pas « hypothèse vraie et conclusion fausse »."]]
:[["Vraie",false,"Un seul contre-exemple suffit à la rendre fausse."],["Fausse ; contre-exemple : "+fx(cex[0]),true],["Fausse ; contre-exemple : "+fx(non[0]),false,"Pour "+fx(non[0])+", l'hypothèse est fausse ou la conclusion vraie : ce n'est pas un contre-exemple."]];
const q=choose("L'affirmation suivante est-elle vraie ? « "+S.t+" »",sh(o),S.vraie?"L'affirmation est vraie : dès que l'hypothèse est vérifiée, la conclusion l'est aussi.":"Fausse : pour "+fx(cex[0])+", l'hypothèse est vraie et la conclusion fausse ; un contre-exemple suffit.","implication");
return Object.assign(q,{guide:[GR("Un contre-exemple doit-il rendre l'hypothèse vraie ET la conclusion fausse ? (1 oui, 0 non)",1,"Oui : les deux à la fois.")]});}
return null;};
const contreEx=()=>{for(let t=0;t<100;t++){const S=IMPL();if(S.vraie)continue;S.c=[...new Set(S.c)];const cex=sh(S.c.filter((x)=>S.P(x)&&!S.Q(x))),non=sh(S.c.filter((x)=>!(S.P(x)&&!S.Q(x))));
if(!cex.length||non.length<3)continue;const L=sh([[fx(cex[0]),true]].concat(non.slice(0,3).map((x)=>[fx(x),false,S.P(x)?"Pour "+fx(x)+", la conclusion est vraie : pas de contre-exemple.":"Pour "+fx(x)+", l'hypothèse n'est pas vérifiée : ce n'est pas un contre-exemple."])));
const q=choose("On veut prouver que l'affirmation « "+S.t+" » est fausse. Lequel de ces nombres est un contre-exemple ?",L,"Pour "+fx(cex[0])+", l'hypothèse est vraie et la conclusion fausse.","contre-exemple");
return Object.assign(q,{guide:[GR("Un contre-exemple doit-il vérifier l'hypothèse ? (1 oui, 0 non)",1,"Oui, et ne pas vérifier la conclusion.")]});}
return null;};
own("ensembles",{1:[old("ensembles",1,["ecrire-int"]),old("ensembles",1,["compte-ferme","compte-ouvert"]),old("ensembles",1,["plus-grand-entier","plus-petit-entier"]),old("ensembles",2,["union"]),inclusion(1)],
2:[old("ensembles",2,["inter"]),old("ensembles",2,["inter-compte"]),old("ensembles",2,["union"]),old("ensembles",2,["complement"]),old("ensembles",3,["double-ineq"]),inclusion(2),implication],
3:[old("ensembles",3,["double-ineq"]),old("ensembles",3,["distance"]),old("ensembles",3,["inter-infini"]),old("ensembles",2,["inter"]),contreEx,implication]},
[["Écrire un intervalle",["ecrire-int"]],["Entiers d'un intervalle",["compte-ferme","compte-ouvert","plus-grand-entier","plus-petit-entier","inter-compte","inter-infini"]],["Intersection, réunion, complémentaire",["inter","union","complement"]],["Inégalités, distance",["double-ineq","distance"]],["Logique : ∈, ⊂, implication, contre-exemple",["inclusion","implication","contre-exemple"]]],
["−2 ≤ x ≤ 3 en intervalle, entiers de [−4 ; 5], plus grand entier, réunion, inclusion","Intersection, entiers communs, réunion, complémentaire, double inégalité, ∈ et ⊂, implication","−3 < 2x − 1 ≤ 9, distance à −6, intersection infinie, contre-exemple, implication"]);

const cube10=(lv)=>()=>{const t=lv===1?0:1,a=R.nz(-5,5);
if(t===0)return V("Résous "+M("x^3 = "+a*a*a)+".",a,"La fonction cube est strictement croissante : une seule solution, "+M("x = "+a)+" car "+M("("+a+")^3 = "+a*a*a)+".","cube10",[],[TR(-a,"Le cube d'un nombre négatif est négatif.")]);
const b=R.nz(-5,5),a2=-Math.abs(a);if(Math.abs(a2)===Math.abs(b))return null;const big=Math.max(a2,b);
return V("Sans calculer, lequel des deux nombres "+M(a2)+" et "+M(b)+" a le plus grand cube ? Donne ce nombre.",big,"La fonction cube est croissante sur ℝ : le plus grand nombre a le plus grand cube, "+M(big)+".","cube10",[],[TR(Math.abs(a2)>Math.abs(b)?a2:b,"Le cube garde l'ordre (contrairement au carré).")]);};
own("fref",{1:[old("fref",1,["carre-egal","carre-negatif"]),old("fref",1,["comparer-carres","carre-lu"]),old("fref",1,["inverse-lu","comparer-inverses","comparer-inverses-neg"]),old("fref",2,["racine-lue"]),cube10(1)],
2:[old("fref",2,["carre-sup","carre-inf"]),old("fref",2,["carre-droite"]),old("fref",2,["racine-droite","racine-lue"]),old("fref",2,["racine-inf","racine-sup"]),old("fref",3,["inverse-inf"]),cube10(2)],
3:[old("fref",3,["encadrer-0","encadrement-carre"]),old("fref",3,["inverse-inf","inverse-sup"]),old("fref",3,["encadrer-inverse","inverse-droite"]),old("fref",2,["racine-sup","racine-inf"])]},
[["Fonction carré",["carre-egal","carre-negatif","comparer-carres","carre-lu","carre-sup","carre-inf","carre-droite","encadrer-0","encadrement-carre"]],["Fonction inverse",["inverse-lu","comparer-inverses","comparer-inverses-neg","inverse-inf","inverse-sup","encadrer-inverse","inverse-droite"]],["Fonctions racine carrée et cube",["racine-droite","racine-lue","racine-inf","racine-sup","cube10"]]],
["x² = 144, x² = −64, comparer des carrés, des inverses, √x lu, x³ = −8","x² > 16, x² ≤ 9, √x ≤ 9, x² = 2x lu, 1/x < 0,5, comparer des cubes","Encadrer x² et 1/x, 1/x > 5, 1/x = x lu, √x ≥ 9"]);

const valInterdite10=(lv)=>()=>{const a=ri(1,5),b=R.nz(-9,9),c=ri(2,6),d=R.nz(-12,12);const vi=-d/ c;
return VF("Pour quelle valeur de "+M("x")+" le quotient "+M("\\frac{"+a+"x"+sg(b)+"}{"+c+"x"+sg(d)+"}")+" n'est-il pas défini (valeur interdite) ?",vi,"Le dénominateur s'annule : "+M(c+"x"+sg(d)+" = 0")+", "+M("x = "+FrS(-d,c))+".","valeur-interdite10",[],[TR(-b/ a,"La valeur interdite annule le DÉNOMINATEUR.")]);};
const lireTab10=(lv)=>()=>{const p=R.nz(-6,6),q=p+ri(2,7),quot=pk([0,1]),neg=pk([0,1]),op=pk([">","<"]);
const s=(x)=>(neg?-1:1)*(x-p)*(x-q),mid=s((p+q)/ 2)>0?"+":"-",out=mid==="+"?"-":"+";
const tab="\\begin{array}{c|ccccccc} x & -\\infty & & "+p+" & & "+q+" & & +\\infty \\\\ \\hline \\text{signe} & & "+out+" & 0 & "+mid+" & "+(quot?"\\|":"0")+" & "+out+" & \\end{array}";
const want=op===">"?"+":"-",ivs=mid===want?[[p,false,q,false]]:[[-Infinity,false,p,false],[q,false,Infinity,false]];
return QS("Voici le tableau de signes d'une expression "+M(quot?"Q(x)":"P(x)")+(quot?" (la double barre marque une valeur interdite)":"")+" : "+M(tab)+". Résous "+M((quot?"Q(x) ":"P(x) ")+op+" 0")+". Donne l'ensemble des solutions (intervalle ou réunion d'intervalles).",ivs,"On lit les intervalles où le signe est « "+want+" », bornes exclues (inégalité stricte) : "+M(SolSet.show(ivs,true))+".",{ctx:quot?"lire-tab-quot10":"lire-tab10",guide:[],traps:[]});};
own("tabsignes",{1:[old("tabsignes",1,["valeurs-ligne"]),old("tabsignes",1,["zero-affine","signe-affine"]),valInterdite10(1),lireTab10(1)],
2:[old("tabsignes",2,["factoriser"]),old("tabsignes",2,["produit-negatif","produit"]),old("tabsignes",1,["signe-affine"]),old("tabsignes",3,["quotient"]),lireTab10(2)],
3:[old("tabsignes",3,["quotient-negatif","quotient"]),old("tabsignes",3,["ramener"]),old("tabsignes",2,["produit-negatif"]),lireTab10(3)]},
[["Signe d'une fonction affine ; valeurs à placer ; valeur interdite",["zero-affine","signe-affine","valeurs-ligne","valeur-interdite10"]],["Signe d'un produit",["produit","produit-negatif","factoriser","lire-tab10"]],["Signe d'un quotient",["quotient","quotient-negatif","lire-tab-quot10"]],["Se ramener à une comparaison à 0",["ramener"]]],
["Valeurs à placer dans le tableau, racine d'une fonction affine, valeur interdite, lire un tableau de signes","2x² + 10x > 0, produit, signe affine, quotient, lire un tableau","Quotient négatif, 6/(x − 5) ≤ −2, produit, lire un tableau"]);

const optim10=(lv)=>()=>{const P=pk([20,24,28,36,40]),h=P/ 4,A=h*h;
return Object.assign(V("Un rectangle a un périmètre de "+M(P+"\\text{ cm}")+". Si une de ses dimensions mesure "+M("x")+" cm, son aire vaut "+M("A(x) = x("+P/ 2+" - x)")+". Tableau de variations de "+M("A")+" sur "+M("[0 \\,;\\, "+P/ 2+"]")+" : "+M("\\begin{array}{c|ccccc} x & 0 & & "+h+" & & "+P/ 2+" \\\\ \\hline A(x) & 0 & \\nearrow & "+A+" & \\searrow & 0 \\end{array}")+". Quelle est l'aire maximale (en cm²) ?",A,"Le maximum se lit dans le tableau : "+M(A)+" cm², atteint pour "+M("x = "+h)+" (le rectangle est un carré).","optim10",[],[TR(h,"On demande l'aire maximale, pas la valeur de x.")]),{shownOk:true});};
own("tabvar",{1:[old("tabvar",1,["comparer"]),old("tabvar",1,["decroissante","croissante"]),old("tabvar",1,["maximum","minimum"]),old("tabvar",3,["image-intervalle"])],
2:[old("tabvar",2,["extremum-partiel"]),old("tabvar",2,["nb-solutions"]),old("tabvar",2,["zeros"]),old("tabvar",3,["image-intervalle"]),optim10(2)],
3:[old("tabvar",3,["image-intervalle"]),old("tabvar",3,["nb-solutions-partiel"]),optim10(3),old("tabvar",2,["extremum-partiel"])]},
[["Lire un tableau de variations (sens, extremums)",["decroissante","croissante","maximum","minimum","extremum-partiel"]],["Comparer des images, nombre de solutions",["comparer","nb-solutions","nb-solutions-partiel","zeros"]],["Image d'un intervalle, encadrement",["image-intervalle"]],["Optimisation",["optim10"]]],
["Comparer f(a) et f(b), intervalle où f décroît, maximum, encadrer f(x)","Extremum sur une partie, nombre de solutions, encadrement, aire maximale","Image d'un intervalle, solutions sur une partie, aire maximale, extremum"]);

Object.assign(FRCH10,{FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

