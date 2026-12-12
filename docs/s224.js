
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,GX12,plus,opt,PL,cf,tabX,tviQcm,tviFams,solveInc,tviTable,tviArr,convSigne,convIneg,edQcm,edConst,priQcm,priU,ippChoix,lnIneq,trigPar,agLim,monoQcm,linVA,varFp,extFp,natUV,repP,dirPts,dirVec,aireSig,decomp,crComp,derEU,CUBE,cubeC,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));




const recDiv=()=>{const a=pk([3,4,5,6,7,9,11]);
return V("On démontre par récurrence que, pour tout entier naturel "+M("n")+", "+M(a+"^n - 1")+" est un multiple d'un même entier "+M("d")+". À l'étape d'hérédité, on écrit "+M(a+"^{n+1} - 1 = "+a+"\\left("+a+"^n - 1\\right) + k")+". Que vaut "+M("k")+" ? (c'est aussi l'entier "+M("d")+")",a-1,
M(a+"^{n+1} - 1 = "+a+" \\times "+a+"^n - "+a+" + "+a+" - 1 = "+a+"\\left("+a+"^n - 1\\right) + "+(a-1))+" : si "+M(a+"^n - 1")+" est un multiple de "+M(a-1)+", la somme aussi. Donc "+M("k = "+(a-1))+".","divisibilite",
[GR("Développe "+M(a+"\\left("+a+"^n - 1\\right)")+" : quel nombre soustrait-on à "+M(a+"^{n+1}")+" ?",a,M(a+"^{n+1} - "+a)+".")],
[TR(-1,"Développe : "+a+"("+a+"ⁿ − 1) = "+a+"ⁿ⁺¹ − "+a+" ; il faut ajouter "+(a-1)+" pour retrouver "+a+"ⁿ⁺¹ − 1."),TR(a,"On a soustrait "+a+" en développant ; il manque "+a+" − 1."),TR(1,"Compare "+a+"ⁿ⁺¹ − "+a+" et "+a+"ⁿ⁺¹ − 1.")]);};
const recDiv2=()=>{const[a,b]=pk([[7,3],[5,2],[9,5],[8,3],[11,4],[6,1]]),d=a-b;
return V("On démontre par récurrence que "+M(a+"^n - "+(b===1?"1":b+"^n"))+" est un multiple d'un même entier "+M("d")+" pour tout entier naturel "+M("n")+". À l'étape d'hérédité : "+M(a+"^{n+1} - "+(b===1?"1":b+"^{n+1}")+" = "+a+"\\left("+a+"^n - "+(b===1?"1":b+"^n")+"\\right) + k"+(b===1?"":" \\times "+b+"^n"))+". Que vaut "+M("k")+" ? (c'est aussi l'entier "+M("d")+")",d,
M(a+"\\left("+a+"^n - "+(b===1?"1":b+"^n")+"\\right) = "+a+"^{n+1} - "+a+(b===1?"":" \\times "+b+"^n"))+" ; pour retrouver "+M((b===1?"-1":"-"+b+"^{n+1} = -"+b+" \\times "+b+"^n"))+", on ajoute "+M(d+(b===1?"":" \\times "+b+"^n"))+". Donc "+M("k = "+a+" - "+b+" = "+d)+" : chaque terme est un multiple de "+M(d)+".","divisibilite-deux-bases",
[GR("En développant "+M(a+"\\left("+a+"^n - "+(b===1?"1":b+"^n")+"\\right)")+", par quel nombre est multiplié "+M(b===1?"1":b+"^n")+" ?",-a,M("-"+a)+".")],
[TR(-d,"Attention au signe : il faut AJOUTER "+d+(b===1?"":" × "+b+"ⁿ")+"."),TR(a+b,"On passe de −"+a+" à −"+b+" : on ajoute "+a+" − "+b+"."),TR(b,"k = "+a+" − "+b+".")]);};
const recEtape=()=>{const ini=R.rand()<0.5,u0=ri(1,4),a=pk([2,3]),b=ri(1,5);
const opts=sh([["On vérifie que la propriété est vraie au premier rang, ici "+M("u_0 \\geqslant 0")+".",ini,"C'est l'initialisation : elle se fait au premier rang."],
["On suppose "+M("u_n \\geqslant 0")+" pour un entier "+M("n")+" fixé, et on montre "+M("u_{n+1} \\geqslant 0")+".",!ini,"C'est l'hérédité : de P(n), supposée vraie pour un n fixé, on déduit P(n + 1)."],
["On suppose "+M("u_n \\geqslant 0")+" pour tout entier "+M("n")+", et on conclut.",false,"Supposer la propriété vraie pour TOUT n, c'est supposer ce qu'on veut démontrer."],
["On montre que "+M("u_{n+1} \\geqslant 0")+" entraîne "+M("u_n \\geqslant 0")+".",false,"C'est le sens inverse : l'hérédité va de n à n + 1."]]);
return choose("On veut démontrer par récurrence que la suite définie par "+M("u_0 = "+u0)+" et "+M("u_{n+1} = "+a+"u_n + "+b)+" vérifie "+M("u_n \\geqslant 0")+" pour tout "+M("n")+". Laquelle de ces phrases décrit "+(ini?"l'initialisation":"l'hérédité")+" ?",opts,
ini?"L'initialisation vérifie la propriété au premier rang : "+M("u_0 = "+u0+" \\geqslant 0")+".":"L'hérédité : on suppose "+M("u_n \\geqslant 0")+" pour un entier "+M("n")+" fixé ; alors "+M(a+"u_n + "+b+" \\geqslant "+b+" \\gt 0")+", donc "+M("u_{n+1} \\geqslant 0")+".","qcm-etape");};
const recOubli=()=>{const[a,d,r]=pk([[4,3,2],[7,3,2],[5,4,2],[10,3,2],[7,6,2],[9,4,2]]),c=r-1;
const opts=sh([["Vraie pour tout entier naturel "+M("n")+".",false,"L'hérédité seule ne suffit pas : vérifie le premier rang, "+M(a+"^0 + "+c+" = "+r)+"."],
["Vraie à partir d'un certain rang.",false,"Calcule les premiers termes : "+M(a+"^0 + "+c+" = "+r)+", "+M(a+" + "+c+" = "+(a+c))+"… le reste de la division par "+d+" ne change jamais."],
["Fausse pour tout entier naturel "+M("n")+".",true,""],
["L'hérédité est fausse.",false,"L'hérédité est juste : "+M(a+"^{n+1} + "+c+" = "+a+"\\left("+a+"^n + "+c+"\\right) - "+(a*c-c))+", et "+M(a*c-c)+" est un multiple de "+M(d)+"."]]);
return choose("Un élève affirme : « "+M(a+"^n + "+c)+" est divisible par "+M(d)+" ». Il démontre l'hérédité : si "+M(a+"^n + "+c)+" est un multiple de "+M(d)+", alors "+M(a+"^{n+1} + "+c+" = "+a+"\\left("+a+"^n + "+c+"\\right) - "+(a*c-c))+" aussi. Que penser de la propriété ?",opts,
"L'hérédité est juste, mais l'initialisation échoue : "+M(a+"^0 + "+c+" = "+r)+" n'est pas divisible par "+M(d)+". En fait "+M(a+"^n")+" a toujours pour reste "+M(1)+" dans la division par "+M(d)+", donc "+M(a+"^n + "+c)+" a pour reste "+M(r)+" : la propriété est fausse pour tout "+M("n")+". Sans initialisation, une hérédité ne prouve rien.","initialisation-oubliee");};
plus("recurrence",1,[rt(recDiv),rt(recEtape)],["Divisibilité, étapes d'une récurrence",["divisibilite","qcm-etape"]]);
plus("recurrence",2,[rt(recDiv2),rt(recOubli)],["Divisibilité, étapes d'une récurrence",["divisibilite-deux-bases","initialisation-oubliee"]]);
const asExp=()=>{const m=pk([2,3,4,5,-2,-3]),p=pk([2,3,4,5]),k=pk([1,2,3,0.5]),K=k===1?"":k===0.5?"\\frac{1}{2}":k,a=m*p;
if([m,p,k].includes(Math.abs(a)))return null;
return V("La courbe de "+M("f(x) = "+m+"\\left("+p+" - \\mathrm{e}^{-"+K+"x}\\right)")+" admet en "+M("+\\infty")+" une asymptote horizontale d'équation "+M("y = c")+". Que vaut "+M("c")+" ?",a,
M("\\lim_{x \\to +\\infty} \\mathrm{e}^{-"+K+"x} = 0")+", donc "+M("\\lim_{x \\to +\\infty} f(x) = "+m+" \\times "+p+" = "+a)+" : la droite "+M("y = "+a)+" est asymptote horizontale en "+M("+\\infty")+".","exp-horizontale",
[GR("Vers quoi tend "+M("\\mathrm{e}^{-"+K+"x}")+" quand "+M("x \\to +\\infty")+" ?",0,M("0")+".")],[TR(m*(p-1),"\\(e^{-x}\\) tend vers 0, pas vers 1 (c'est en 0 qu'il vaut 1)."),TR(p,"N'oublie pas le facteur "+m+"."),TR(m,"La parenthèse tend vers "+p+".")]);};
const asLn=()=>{const d=pk([1,-1])*ri(2,8),a=pk([2,3,4,5]),c=pk([1,-1])*ri(1,6),k=pk([1,2,3]),b=a*d;
if([a,Math.abs(b),Math.abs(c),k].includes(Math.abs(d)))return null;
return V("La courbe de "+M("f(x) = "+c+" + "+(k===1?"":k)+"\\ln("+a+"x"+(b<0?" + "+-b:" - "+b)+")")+" admet une asymptote verticale d'équation "+M("x = e")+". Que vaut "+M("e")+" ?",d,
M("f")+" est définie pour "+M(a+"x"+(b<0?" + "+-b:" - "+b)+" \\gt 0")+", soit "+M("x \\gt "+d)+". Quand "+M("x \\to "+d)+" avec "+M("x \\gt "+d)+", "+M(a+"x"+(b<0?" + "+-b:" - "+b)+" \\to 0^+")+" et "+M("\\ln")+" tend vers "+M("-\\infty")+" : la droite "+M("x = "+d)+" est asymptote verticale.","ln-verticale",
[GR("En quelle valeur de "+M("x")+" le nombre "+M(a+"x"+(b<0?" + "+-b:" - "+b))+" s'annule-t-il ?",d,M("x = "+d)+".")],[TR(b,"On résout "+a+"x − ("+b+") = 0 : x = "+b+" ÷ "+a+"."),TR(-d,"Attention au signe : "+a+"x = "+b+"."),TR(c,c+" est la constante ajoutée : elle ne crée pas d'asymptote verticale.")]);};
const asQuot=()=>{let a,b;do{a=pk([1,-1])*ri(1,6);b=pk([1,-1])*ri(1,6);}while(a===b);const A=a===1?"":a===-1?"-":a;
return VP("Soit "+M("f(x) = \\frac{"+A+"\\mathrm{e}^{x}"+sg(b)+"}{\\mathrm{e}^{x} + 1}")+". Sa courbe admet deux asymptotes horizontales, d'équations "+M("y = p")+" en "+M("-\\infty")+" et "+M("y = q")+" en "+M("+\\infty")+". Donne « p ; q ».",[b,a],
"En "+M("-\\infty")+", "+M("\\mathrm{e}^{x} \\to 0")+" : "+M("f(x) \\to \\frac{"+b+"}{1} = "+b)+". En "+M("+\\infty")+", on divise par "+M("\\mathrm{e}^{x}")+" : "+M("f(x) = \\frac{"+a+(b<0?" - ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"\\mathrm{e}^{-x}}{1 + \\mathrm{e}^{-x}} \\to "+a)+". Asymptotes : "+M("y = "+b)+" et "+M("y = "+a)+".","exp-quotient",
[GR("Limite en "+M("-\\infty")+" ("+M("\\mathrm{e}^{x} \\to 0")+") ?",b,M(b)+"."),GR("Limite en "+M("+\\infty")+" (divise par "+M("\\mathrm{e}^{x}")+") ?",a,M(a)+".")],[{v:[a,b],m:"Inversé : en −∞, eˣ → 0 et il reste "+b+" ; en +∞, il reste "+a+"."}]);};
const asLues=()=>{let a,p;do{a=pk([1,-1])*ri(1,5);p=pk([1,-1])*ri(1,5);}while(a===p);const t=ri(0,1);
const L=t?[["+\\infty",M(p)],["-\\infty",M("+\\infty")],[a+"^+",M("-\\infty")],[a+"^-",M("+\\infty")]]:[["+\\infty",M("-\\infty")],["-\\infty",M(p)],[a+"^+",M("+\\infty")],[a+"^-",M("+\\infty")]];
const ok="La droite "+M("x = "+a)+" et la droite "+M("y = "+p)+(t?" (en "+M("+\\infty")+")":" (en "+M("-\\infty")+")");
const opts=sh([[ok,true],["La droite "+M("x = "+a)+" seulement",false,"Une limite finie "+p+" en l'infini donne aussi une asymptote horizontale."],["La droite "+M("y = "+p)+" seulement",false,"Une limite infinie en "+a+" donne une asymptote verticale."],["Les droites "+M("x = "+p)+" et "+M("y = "+a),false,"Limite finie en l'infini → asymptote HORIZONTALE (y = …) ; limite infinie en un réel → VERTICALE (x = …)."]]);
return choose("Une fonction "+M("f")+" définie sur "+M("\\mathbb{R} \\setminus \\{"+a+"\\}")+" vérifie : "+L.map(([x,l])=>M("\\lim_{x \\to "+x+"} f(x)")+" = "+l).join(" ; ")+". Quelles asymptotes sa courbe admet-elle ?",opts,
"Limite infinie quand "+M("x \\to "+a)+" : asymptote verticale "+M("x = "+a)+". Limite finie "+M(p)+" en "+(t?M("+\\infty"):M("-\\infty"))+" : asymptote horizontale "+M("y = "+p)+". Une limite infinie en l'infini ne donne pas d'asymptote parallèle aux axes.","limites-lues");};
plus("asymptotes",2,[rt(asExp),rt(asLn)],["Asymptotes avec exp et ln",["exp-horizontale","ln-verticale"]]);
plus("asymptotes",3,[rt(asQuot),rt(asLues)],["Asymptotes lues sur des limites, quotient d'exponentielles",["exp-quotient","limites-lues"]]);
const coExpLn=()=>{const t=ri(0,1);
if(t===0){const a=pk([2,3,4,5]),b=ri(1,9),c=ri(2,6),k=b+1,e=pk([1,2,3]);
return V("Pour quelle valeur de "+M("k")+" la fonction "+M("f(x) = \\begin{cases} k\\,\\mathrm{e}^{"+(e===1?"":e)+"x} - 1 & \\text{si } x \\le 0 \\\\ x^2 + "+c+"x + "+b+" & \\text{si } x \\gt 0 \\end{cases}")+" est-elle continue en "+M("0")+" ?",k,
"À gauche : "+M("f(0) = k\\,\\mathrm{e}^0 - 1 = k - 1")+". À droite : "+M("\\lim_{x \\to 0^+} (x^2 + "+c+"x + "+b+") = "+b)+". Continuité : "+M("k - 1 = "+b)+", donc "+M("k = "+k)+".","exp-ln-morceaux",
[GR("Que vaut "+M("\\mathrm{e}^{0}")+" ?",1,M("1")+"."),GR("Limite à droite en 0 ?",b,M(b)+".")],[TR(b,"k e⁰ − 1 = k − 1 : il faut k − 1 = "+b+"."),TR(b-1,"k − 1 = "+b+" donne k = "+b+" + 1."),TR(b/ e,"e⁰ = 1, quel que soit le coefficient de x.")]);}
const a=pk([2,3,4]),m=ri(1,6),k=1-m;
return V("Pour quelle valeur de "+M("k")+" la fonction "+M("f(x) = \\begin{cases} x^2 - "+m+" & \\text{si } x \\lt 1 \\\\ k + "+a+"\\ln x & \\text{si } x \\geqslant 1 \\end{cases}")+" est-elle continue en "+M("1")+" ?",k,
"À droite : "+M("f(1) = k + "+a+"\\ln 1 = k")+". À gauche : "+M("\\lim_{x \\to 1^-} (x^2 - "+m+") = "+(1-m))+". Continuité : "+M("k = "+k)+".","exp-ln-morceaux",
[GR("Que vaut "+M("\\ln 1")+" ?",0,M("0")+"."),GR("Limite à gauche en 1 ?",1-m,M(1-m)+".")],[TR(1-m-a,"ln 1 = 0 : le terme "+a+" ln x disparaît en 1."),TR(-m,"En x = 1, x² vaut 1 : 1 − "+m+" = "+(1-m)+"."),TR(1+m,"1 − "+m+" = "+(1-m)+".")]);};
const coSuite=()=>{const a=pk([1,2,3,4,-1,-2]),b=pk([1,2,3,5])*pk([1,-1]),t=ri(0,2),F=["x^2 + 1","\\sqrt{x + 12}","\\mathrm{e}^{x - "+a+"} + x"][t],v=[a*a+1,Math.sqrt(a+12),1+a][t];
if(t===1&&!Number.isInteger(v))return null;
return V("La suite "+M("(u_n)")+" est définie par "+M("u_n = "+a+(b<0?" - ":" + ")+"\\frac{"+Math.abs(b)+"}{n + 1}")+" et "+M("f")+" est la fonction continue "+M("f(x) = "+F)+". Que vaut "+M("\\lim_{n \\to +\\infty} f(u_n)")+" ?",v,
M("\\frac{"+Math.abs(b)+"}{n + 1} \\to 0")+", donc "+M("u_n \\to "+a)+". Comme "+M("f")+" est continue en "+M(a)+", "+M("f(u_n) \\to f("+a+") = "+N(v))+".","image-suite",
[GR("Limite de "+M("u_n")+" ?",a,M(a)+"."),GR("Que vaut "+M("f("+a+")")+" ?",v,M(N(v))+".")],[TR(a,"C'est la limite de "+M("u_n")+" ; on demande celle de "+M("f(u_n) = f("+a+")")+"."),TR([a*a+1,Math.sqrt(a+12),1+a][t]+b,"b/(n + 1) tend vers 0 : il ne compte pas.")]);};
const coEnt=()=>{const lo=r6(ri(-4,1)+pk([0.2,0.5,0.7])),hi=r6(lo+ri(3,6)+pk([0.1,0.3,0.6])),n=Math.floor(hi)-Math.ceil(lo)+1;
return V("La fonction partie entière "+M("E")+" associe à tout réel "+M("x")+" le plus grand entier inférieur ou égal à "+M("x")+" ("+M("E(2{,}7) = 2")+", "+M("E(-1{,}3) = -2")+"). En combien de points de l'intervalle "+M("]"+N(lo)+" \\,;\\, "+N(hi)+"[")+" la fonction "+M("E")+" n'est-elle pas continue ?",n,
M("E")+" est constante sur chaque intervalle "+M("[k \\,;\\, k + 1[")+" et fait un saut de 1 en chaque entier : elle est discontinue en chaque entier. Entiers de "+M("]"+N(lo)+" \\,;\\, "+N(hi)+"[")+" : de "+M(Math.ceil(lo))+" à "+M(Math.floor(hi))+", soit "+M(n)+" points.","partie-entiere",
[GR("Plus petit entier de l'intervalle ?",Math.ceil(lo),M(Math.ceil(lo))+"."),GR("Plus grand entier de l'intervalle ?",Math.floor(hi),M(Math.floor(hi))+".")],[TR(n-1,"Compte les entiers de "+Math.ceil(lo)+" à "+Math.floor(hi)+" inclus : "+n+"."),TR(n+1,"Seuls les entiers de l'intervalle comptent.")]);};
plus("continuite",2,[rt(coExpLn),rt(coSuite)],["Continuité avec exp, ln ; image d'une suite convergente",["exp-ln-morceaux","image-suite"]]);
plus("continuite",3,[rt(coEnt),rt(coExpLn)],["Continuité avec exp, ln ; partie entière",["partie-entiere","exp-ln-morceaux"]]);
const CUBEtxt="On considère le cube "+M("ABCDEFGH")+" (face "+M("ABCD")+" en bas, "+M("E")+" au-dessus de "+M("A")+", "+M("F")+" de "+M("B")+", "+M("G")+" de "+M("C")+", "+M("H")+" de "+M("D")+")";
const VEC=(s)=>"\\overrightarrow{"+s+"}",BASE=M(VEC("AB"))+", "+M(VEC("AD"))+", "+M(VEC("AE"));
const decCube=()=>{const ks=Object.keys(CUBE);let P,Q;do{P=pk(ks);Q=pk(ks);}while(P===Q||P==="A");const v=CUBE[Q].map((x,i)=>x-CUBE[P][i]);
if(v.filter((x)=>x!==0).length<2)return null;
return VP(CUBEtxt+". Décompose "+M(VEC(P+Q))+" dans la base ("+BASE+") : "+M(VEC(P+Q)+" = a\\,"+VEC("AB")+" + b\\,"+VEC("AD")+" + c\\,"+VEC("AE"))+". Donne « a ; b ; c ».",v,
"Dans le repère "+M("(A \\,;\\, "+VEC("AB")+", "+VEC("AD")+", "+VEC("AE")+")")+" : "+M(P+P3(CUBE[P]))+" et "+M(Q+P3(CUBE[Q]))+", donc "+M(VEC(P+Q)+P3(v))+" : "+M("a = "+v[0]+",\\ b = "+v[1]+",\\ c = "+v[2])+".","decomposition-cube",
[GP("Coordonnées de "+M(P)+" (« x ; y ; z ») ?",CUBE[P],M(P3(CUBE[P]))+"."),GP("Coordonnées de "+M(Q)+" ?",CUBE[Q],M(P3(CUBE[Q]))+".")],[{v:v.map((x)=>-x),m:"C'est le vecteur de "+P+" vers "+Q+" : extrémité − origine."}]);};
const decMil=()=>{const S=pk([["F","G"],["E","G"],["C","G"],["B","G"],["D","F"],["E","C"],["H","F"],["B","H"]]),I=CUBE[S[0]].map((x,i)=>(x+CUBE[S[1]][i])/ 2),P=pk(["A","B","D","E"]),v=I.map((x,i)=>x-CUBE[P][i]);
if(v.every((x)=>Number.isInteger(x)))return null;
return VP(CUBEtxt+". "+M("I")+" est le milieu de "+M("["+S[0]+S[1]+"]")+". Décompose "+M(VEC(P+"I"))+" dans la base ("+BASE+") : donne ses coefficients « a ; b ; c ».",v,
M(S[0]+P3(CUBE[S[0]]))+", "+M(S[1]+P3(CUBE[S[1]]))+", donc "+M("I"+P3(I))+" (moyennes). "+M(P+P3(CUBE[P]))+" : "+M(VEC(P+"I")+P3(v))+", soit "+M(VEC(P+"I")+" = "+[[v[0],"AB"],[v[1],"AD"],[v[2],"AE"]].filter((x)=>x[0]).map((x,k)=>(k&&x[0]>0?"+ ":"")+(x[0]===1?"":x[0]===-1?"-":N(x[0]))+VEC(x[1])).join(" "))+".","decomposition-milieu",
[GP("Coordonnées de "+M("I")+" ?",I,M(P3(I))+".")],[]);};
const baseQ=()=>{const ks=["B","C","D","E","F","G","H"],T=sh(ks).slice(0,3),U=T.map((k)=>CUBE[k]);
const det=U[0][0]*(U[1][1]*U[2][2]-U[1][2]*U[2][1])-U[0][1]*(U[1][0]*U[2][2]-U[1][2]*U[2][0])+U[0][2]*(U[1][0]*U[2][1]-U[1][1]*U[2][0]),base=det!==0;
const opts=[["Oui : ils ne sont pas coplanaires, ils forment une base.",base,"Les points "+M("A")+", "+T.join(", ")+" sont dans un même plan : les vecteurs sont coplanaires."],["Non : ils sont coplanaires (les points "+M("A")+", "+T.map((k)=>M(k)).join(", ")+" sont dans un même plan).",!base,"Aucun plan ne contient les quatre points "+M("A")+", "+T.join(", ")+"."]];
return choose(CUBEtxt+". Les vecteurs "+T.map((k)=>M(VEC("A"+k))).join(", ")+" forment-ils une base de l'espace ?",opts,
base?"Les points "+M("A")+", "+T.map((k)=>M(k)).join(", ")+" ne sont pas dans un même plan : les trois vecteurs ne sont pas coplanaires, ils forment une base.":"Les points "+M("A")+", "+T.map((k)=>M(k)).join(", ")+" sont dans un même plan (une face ou un plan diagonal du cube) : les vecteurs sont coplanaires, ce n'est pas une base.","base-cube");};
plus("colin",1,[rt(decCube),rt(baseQ)],["Décomposer dans une base du cube ; reconnaître une base",["decomposition-cube","base-cube"]]);
plus("colin",2,[rt(decMil),rt(decCube)],["Décomposer dans une base du cube ; reconnaître une base",["decomposition-milieu","decomposition-cube"]]);
Object.assign(FRCH12,{recDiv,recDiv2,recEtape,recOubli,asExp,asLn,asQuot,asLues,coExpLn,coSuite,coEnt,CUBEtxt,VEC,BASE,decCube,decMil,baseQ});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

