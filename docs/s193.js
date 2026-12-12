
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));


const frCmp=(lv)=>()=>{const P=lv===1?[[2,3],[3,4],[4,5],[5,6],[3,5],[5,8],[7,10]]:[[5,7],[7,9],[8,11],[9,13],[11,15],[13,18]],[a,b]=pk(P);let[c,d]=pk(P);if(a*d===b*c)return null;
const big=a*d>b*c?[a,b]:[c,d];
return VF("Sans calculatrice, quelle est la plus grande des deux fractions "+M(Fr(a,b))+" et "+M(Fr(c,d))+" ? (tape la fraction)",big[0]/ big[1],"On compare "+M(a+" \\times "+d+" = "+a*d)+" et "+M(b+" \\times "+c+" = "+b*c)+" (même dénominateur "+b*d+") : la plus grande est "+M(Fr(big[0],big[1]))+".","comparer-frac",
[GR("Numérateur de "+Fr(a,b)+" sur le dénominateur commun "+b*d+" ?",a*d,M(Fr(a*d,b*d))+".")],[TR(big[0]===a?c/ d:a/ b,"Compare sur un même dénominateur (ou par la différence).")]);};
const irred10=(lv)=>()=>{const g=pk(lv===1?[4,6,8,9,12]:lv===2?[14,18,24,35,45]:[42,56,63,72,105]),ab=pk([[5,7],[7,11],[3,13],[11,4],[13,9],[5,17],[8,15]]),n=ab[0]*g,d=ab[1]*g;
return VF("Écris la fraction "+M(Fr(N(n),N(d)))+" sous forme irréductible.",n/ d,M(N(n)+" = "+fac(n))+" et "+M(N(d)+" = "+fac(d))+" : on simplifie par "+g+" : "+M(Fr(N(n),N(d))+" = "+FrS(n,d))+".","irreductible10",
[GR("Plus grand diviseur commun de "+n+" et "+d+" ?",g,g+".")],[TR(n/ 2/(d/ 2),"Simplifier par 2 ne suffit pas : décompose les deux nombres.")]);};
own("fracops",{1:[old("fracops",1,["diff-negative"]),old("fracops",1,["produit","quotient"]),frCmp(1),irred10(1),old("fracops",2,["priorite"])],
2:[old("fracops",2,["parenthese"]),old("fracops",2,["div-entier","priorite"]),irred10(2),frCmp(2),old("fracops",3,["reservoir"])],
3:[old("fracops",3,["carre"]),old("fracops",3,["fraction-etagee"]),old("fracops",3,["reservoir"]),irred10(3),old("fracmul",3,["heritage"])]},
[["Opérations sur des fractions simples ; comparer",["diff-negative","produit","quotient","comparer-frac"]],["Rendre une fraction irréductible",["irreductible10"]],["Enchaîner les calculs (priorités, parenthèses, carré, fractions étagées)",["parenthese","div-entier","priorite","carre","fraction-etagee"]],["Problèmes de fractions",["reservoir","heritage"]]],
["1/3 − 4/5, produit, quotient, comparer 3/4 et 5/7, irréductible","Parenthèses, priorités, fraction irréductible (décomposition), comparer","Carré, fractions étagées, réservoir, héritage, irréductible"]);

const sci10=(lv)=>()=>{const m=pk([1.2,2.5,3.4,4.8,6.1,7.5,9.2]),e=lv===1?pk([5,6,7,-3,-4,-5]):0;
if(lv===1){const x=r6(m*Math.pow(10,e));return V("Écris "+M(N(x))+" en écriture scientifique "+M("a \\times 10^{n}")+" (avec "+M("1 \\le a < 10")+"). Que vaut "+M("n")+" ?",e,M(N(x)+" = "+N(m)+" \\times 10^{"+e+"}")+".","sci10",[],[TR(e>0?e+1:e-1,"La virgule se place après le premier chiffre non nul : compte les rangs.")]);}
const a=pk([2,3,4,5,6,8]),b=pk([2,3,4,5]),p=ri(2,8),q=-ri(3,9);
if(lv===2){const pr=a*b,ee=p+q+(pr>=10?1:0);return V("Calcule "+M("("+a+" \\times 10^{"+p+"}) \\times ("+b+" \\times 10^{"+q+"})")+" et écris le résultat en écriture scientifique "+M("a \\times 10^{n}")+". Que vaut "+M("n")+" ?",ee,M(a+" \\times "+b+" = "+pr)+" et "+M("10^{"+p+"} \\times 10^{"+q+"} = 10^{"+(p+q)+"}")+" ; "+M(pr+" \\times 10^{"+(p+q)+"} = "+N(pr>=10?pr/ 10:pr)+" \\times 10^{"+ee+"}")+".","sci10",[GR("Exposant de 10 avant d'ajuster a ?",p+q,(p+q)+".")],[TR(p+q,"Le produit "+pr+" n'est pas entre 1 et 10 : ajuste l'exposant."),TR(p*q,"On ajoute les exposants.")]);}
const A=a*b,ee=p-q-(b>=1?0:0);return V("Calcule "+M(Fr(N(A)+" \\times 10^{"+p+"}",b+" \\times 10^{"+q+"}"))+" et écris le résultat "+M("a \\times 10^{n}")+" avec "+M("a = "+a)+". Que vaut "+M("n")+" ?",ee,M(Fr(N(A),b)+" = "+a)+" et "+M(Fr("10^{"+p+"}","10^{"+q+"}")+" = 10^{"+p+" - ("+q+")} = 10^{"+(p-q)+"}")+".","sci10",[],[TR(p+q,"Pour un quotient, on soustrait les exposants : "+p+" − ("+q+").")]);};
own("puiss",{1:[old("puiss",1,["prod","quot","pp"]),old("puiss",1,["signe"]),old("puiss",2,["negexp"]),old("puiss",2,["astuce"]),sci10(1)],
2:[old("puiss",2,["dix","quotneg"]),old("puiss",2,["erreur"]),old("puiss",3,["decomp"]),old("puiss",3,["fracneg"]),sci10(2)],
3:[old("puiss",3,["mix"]),old("puiss",3,["sommeneg"]),old("puiss",3,["fracneg"]),old("puiss",3,["decomp"]),sci10(3)]},
[["Règles de calcul (produit, quotient, puissance de puissance, puissance de 10)",["prod","quot","pp","dix","quotneg","mix","erreur"]],["Exposants négatifs, inverses ; signe",["negexp","fracneg","sommeneg","signe"]],["Calcul astucieux, décomposition",["astuce","decomp"]],["Écriture scientifique",["sci10"]]],
["4³ × 4⁵, 5⁶/5⁴, (4³)², −3², 4⁻³, 2³ × 50³, écriture scientifique","Quotient de puissances, 10⁴ ÷ (2³ × 5²), (4/7)⁻³, produit en écriture scientifique","Puissances mêlées, 5⁻¹ + 2⁻², (4/7)⁻³, quotient en écriture scientifique"]);

own("fracconv",{1:[old("fracconv",1,["p2d","f2d"]),old("fracconv",1,["d2f"]),old("fracconv",1,["test","sport","billes"]),old("fracconv",2,["per1"]),old("fracconv",2,["compare"])],
2:[old("fracconv",2,["per1"]),old("fracconv",2,["p2f","f2p"]),old("fracconv",2,["compare"]),old("fracconv",3,["per2"]),old("fracconv",3,["pdefrac"])],
3:[old("fracconv",3,["soldes"]),old("fracconv",3,["permixte"]),old("fracconv",3,["pdefrac"]),old("fracconv",3,["per2"])]},
[["Fraction ↔ pourcentage ↔ décimal",["p2f","f2p","pdefrac","p2d","f2d","d2f","test","sport","billes"]],["Décimal périodique → fraction (nombre rationnel)",["per1","per2","permixte"]],["Comparer des nombres écrits de façons différentes",["compare","soldes"]]],
["2,5 % en décimal, 7/20 en décimal, 0,15 en fraction, pourcentage de réussite, 0,777… en fraction, comparer","0,63 63… en fraction, % d'une fraction, comparer","Baisses successives en fraction et en %, 0,4666…, 60 % de 8/9"]);
Object.assign(FRCH10,{frCmp,irred10,sci10});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

