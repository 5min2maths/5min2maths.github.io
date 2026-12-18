
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3,plus,rt,opt,mon,poly,pX,redSom,supMoins,valExpr,arbreLu,derQcm,tauxH,tanQcm,natUV2,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));



const GP11=TRX.GP;
const apCarre=()=>{const a=ri(2,9),h=pk([0.1,0.01,-0.1,0.02,-0.01,0.05]),v=r6(a*a+2*a*h);
return V("Soit "+M("f(x) = x^2")+". En utilisant la tangente en "+M(a)+" (approximation affine "+M("f(a + h) \\approx f(a) + f'(a)\\,h")+"), donne une valeur approchée de "+M("f("+N(r6(a+h))+")")+".",v,
M("f("+a+") = "+a*a)+", "+M("f'(x) = 2x")+", "+M("f'("+a+") = "+2*a)+", "+M("h = "+N(h))+" : "+M("f("+N(r6(a+h))+") \\approx "+a*a+" + "+2*a+" \\times "+NP(h)+" = "+N(v))+" (valeur exacte : "+M(N(r6((a+h)*(a+h))))+").","approx-carre",
[GR("Que vaut "+M("f'("+a+")")+" ?",2*a,M(2*a)+"."),GR("Que vaut "+M("h")+" ?",h,M(N(h))+".")],[TR(r6((a+h)*(a+h)),"C'est la valeur exacte ; on demande l'approximation par la tangente."),TR(r6(a*a+a*h),"f'("+a+") = 2 × "+a+" = "+2*a+"."),TR(r6(a*a+h),"Multiplie h par f'("+a+").")]);};
const apDonnees=()=>{const a=ri(-3,5),fa=pk([1,-1])*ri(2,12),m=pk([1,-1])*ri(2,9),h=pk([0.1,0.2,-0.1,0.05,0.3]),v=r6(fa+m*h);
return V("Une fonction dérivable "+M("f")+" vérifie "+M("f("+a+") = "+fa)+" et "+M("f'("+a+") = "+m)+". Donne une valeur approchée de "+M("f("+N(r6(a+h))+")")+" à l'aide de la tangente en "+M(a)+".",v,
M("f(a + h) \\approx f(a) + f'(a)\\,h")+" avec "+M("h = "+N(h))+" : "+M(fa+(m<0?" - "+-m:" + "+m)+" \\times "+NP(h)+" = "+N(v))+".","approx-donnees",
[GR("Que vaut "+M("h")+" ?",h,M(N(r6(a+h))+" - "+NP(a)+" = "+N(h))+".")],[TR(r6(fa+m*(a+h)),"On multiplie \\(f'(a)\\) par h = "+N(h)+", pas par "+N(r6(a+h))+"."),TR(r6(m+fa*h),"C'est \\(f'(a)\\) qui multiplie h."),TR(r6(fa-m*h),"Attention au signe : \\(+ f'(a) h\\).")]);};
const apInv=()=>{const a=pk([2,4,5,10]),h=pk([0.1,-0.1,0.2,-0.2]),v=r6(1/ a-h/(a*a));
return V("Soit "+M("f(x) = \\frac{1}{x}")+". Donne une valeur approchée de "+M("f("+N(r6(a+h))+")")+" à l'aide de la tangente en "+M(a)+" (valeur décimale).",v,
M("f("+a+") = "+N(1/ a))+", "+M("f'(x) = -\\frac{1}{x^2}")+", "+M("f'("+a+") = "+N(r6(-1/(a*a))))+" : "+M("f("+N(r6(a+h))+") \\approx "+N(1/ a)+" + "+NP(r6(-1/(a*a)))+" \\times "+NP(h)+" = "+N(v))+" (valeur exacte "+M("\\approx "+N(r6(Math.round(1e5/(a+h))/ 1e5)))+").","approx-inverse",
[GR("Que vaut "+M("f'("+a+")")+" ?",r6(-1/(a*a)),M(N(r6(-1/(a*a))))+"."),GR("Que vaut "+M("h")+" ?",h,M(N(h))+".")],[TR(r6(1/ a+h/(a*a)),"\\(f'(x) = -\\frac{1}{x^2}\\) est négative : le signe compte."),TR(r6(1/ a-h),"\\(f'("+a+") = -\\frac{1}{"+a*a+"}\\), pas −1.")]);};
plus("tangente",1,[rt(apCarre),rt(apDonnees)],["Valeur approchée de f(a + h) par la tangente",["approx-carre","approx-donnees"]]);
plus("tangente",2,[rt(apInv),rt(apDonnees)],["Valeur approchée de f(a + h) par la tangente",["approx-inverse","approx-donnees"]]);
const projCart=(dist)=>()=>{const[a,b]=pk([[1,2],[2,1],[1,-1],[3,4],[4,-3],[1,3],[2,-1]]),H=[ri(-4,4),ri(-4,4)],t=pk([1,-1,2,-2]),A=[H[0]+t*a,H[1]+t*b],c=-(a*H[0]+b*H[1]);
if(dist&&(a*a+b*b!==25||Math.abs(t)===1))return null;
const eq=(a===1?"":a===-1?"-":a)+"x"+(b<0?" - "+(b===-1?"":-b):" + "+(b===1?"":b))+"y"+(c?(c<0?" - "+-c:" + "+c):"")+" = 0";
if(!c)return null;
if(dist){const d=Math.abs(t)*5;
return V("Soit la droite "+M("d : "+eq)+" et le point "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+". Calcule la distance du point "+M("A")+" à la droite "+M("d")+" (longueur "+M("AH")+", où "+M("H")+" est le projeté orthogonal de "+M("A")+" sur "+M("d")+").",d,
M("\\vec{n}("+a+" \\,;\\, "+b+")")+" est normal à "+M("d")+" : "+M("H = A + t\\,\\vec{n}")+" avec "+M("H \\in d")+" donne "+M("t = "+-t)+", "+M("H("+H[0]+" \\,;\\, "+H[1]+")")+". "+M("AH = |t|\\,\\|\\vec{n}\\| = "+Math.abs(t)+" \\times 5 = "+d)+".","distance-point-droite",
[GR("Valeur de "+M("t")+" ("+M("H = A + t\\,\\vec{n}")+" sur "+M("d")+") ?",-t,M("t = "+-t)+"."),GP11("Coordonnées de "+M("H")+" (« x ; y ») ?",H,M("H("+H[0]+" \\,;\\, "+H[1]+")")+"."),GR("Norme de "+M("\\vec{n}("+a+" \\,;\\, "+b+")")+" ?",5,M("\\sqrt{"+a*a+" + "+b*b+"} = 5")+"."),GR("Distance "+M("AH = |t|\\,\\|\\vec{n}\\|")+" ?",d,M(Math.abs(t)+" \\times 5 = "+d)+".")],[TR(Math.abs(t),"C'est |t| ; il reste à le multiplier par la norme de "+M("\\vec{n}")+"."),TR(d*d,"AH² = "+d*d+" : il reste la racine.")]);}
return VP("Soit la droite "+M("d : "+eq)+" et le point "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+". Donne les coordonnées du projeté orthogonal "+M("H")+" de "+M("A")+" sur "+M("d")+" (« x ; y »).",H,
M("\\vec{n}("+a+" \\,;\\, "+b+")")+" est normal à "+M("d")+", donc "+M("H = A + t\\,\\vec{n} = ("+A[0]+" + "+a+"t \\,;\\, "+A[1]+(b<0?" - "+-b:" + "+b)+"t)")+". "+M("H \\in d")+" : "+M(a+"("+A[0]+" + "+a+"t)"+(b<0?" - "+-b:" + "+b)+"("+A[1]+(b<0?" - "+-b:" + "+b)+"t)"+(c<0?" - "+-c:" + "+c)+" = 0")+", soit "+M("t = "+-t)+" : "+M("H("+H[0]+" \\,;\\, "+H[1]+")")+".","projete-cartesienne",
[GR("Vecteur normal "+M("\\vec{n}(a \\,;\\, b)")+" : que vaut "+M("a")+" ?",a,M("a = "+a)+"."),GR("Valeur de "+M("t")+" ?",-t,M("t = "+-t)+".")],[{v:A,m:"C'est le point A ; H est sur d."}]);};
plus("droitenorm",2,[rt(projCart(false))],["Projeté orthogonal sur une droite donnée par une équation cartésienne ; distance",["projete-cartesienne"]]);
plus("droitenorm",3,[rt(projCart(true)),rt(projCart(false))],["Projeté orthogonal sur une droite donnée par une équation cartésienne ; distance",["distance-point-droite","projete-cartesienne"]]);
const LOI=()=>{const xs=pk([[-2,0,1,3],[0,1,2,5],[-5,0,2,10],[1,2,3,4],[0,2,4,6]]),ps=pk([[0.1,0.2,0.3,0.4],[0.25,0.25,0.3,0.2],[0.4,0.3,0.2,0.1],[0.15,0.35,0.3,0.2],[0.5,0.1,0.25,0.15]]);
return{xs,ps,tab:M("\\begin{array}{c|cccc} x_i & "+xs.map(N).join(" & ")+" \\\\ \\hline P(X = x_i) & "+ps.map(N).join(" & ")+" \\end{array}")};};
const pxSup=()=>{const{xs,ps,tab}=LOI(),k=ri(1,2),strict=R.rand()<0.5,idx=xs.map((x,i)=>i).filter((i)=>(strict?xs[i]>xs[k]:xs[i]>=xs[k])),v=r6(idx.reduce((s,i)=>s+ps[i],0));
return V("La loi de probabilité d'une variable aléatoire "+M("X")+" est donnée par le tableau : "+tab+" Calcule "+M("P(X "+(strict?"\\gt":"\\geqslant")+" "+xs[k]+")")+".",v,
M("\\{X "+(strict?"\\gt":"\\geqslant")+" "+xs[k]+"\\}")+" = "+idx.map((i)=>M("\\{X = "+xs[i]+"\\}")).join(" ou ")+" : "+M(idx.map((i)=>N(ps[i])).join(" + ")+" = "+N(v))+".","p-x-sup",
[GR("Combien de valeurs de "+M("X")+" conviennent ?",idx.length,M(idx.length)+".")],[TR(r6(strict?v+ps[k]:v-ps[k]),strict?"« > » exclut la valeur "+xs[k]+".":"« ⩾ » inclut la valeur "+xs[k]+"."),TR(r6(1-v),"C'est la probabilité de l'événement contraire.")]);};
const notaQ=()=>{const g=ri(2,6),t=ri(0,2);
const T=[["{X \\geqslant "+g+"}","Le joueur gagne au moins "+g+" €.",["Le joueur gagne au plus "+g+" €.","Le joueur gagne plus de "+g+" € (strictement).","La probabilité de gagner est supérieure à "+g+"."]],
["{X \\lt "+g+"}","Le joueur gagne strictement moins de "+g+" €.",["Le joueur gagne au moins "+g+" €.","Le joueur gagne au plus "+g+" € ("+g+" compris).","La probabilité de gagner est inférieure à "+g+"."]],
["{X \\leqslant "+g+"}","Le joueur gagne au plus "+g+" €.",["Le joueur gagne strictement moins de "+g+" €.","Le joueur gagne au moins "+g+" €.","La probabilité de gagner vaut au plus "+g+"."]]][t];
const opts=sh([[T[1],true],...T[2].map((x)=>[x,false,"Traduis le symbole : ⩾ « au moins », ⩽ « au plus », < « strictement moins », > « strictement plus » ; X est un gain, pas une probabilité."])]);
return choose("À un jeu, "+M("X")+" désigne le gain (en euros) d'un joueur. Que signifie l'événement "+M("\\"+T[0].slice(0,-1)+"\\}")+" ?",opts,M("\\"+T[0].slice(0,-1)+"\\}")+" : "+T[1].charAt(0).toLowerCase()+T[1].slice(1),"notation-qcm");};
plus("vaesp",1,[rt(pxSup),rt(notaQ)],["Notations {X = a}, {X ⩽ a}, P(X ⩽ a)",["p-x-sup","notation-qcm"]]);
plus("vaesp",2,[rt(pxSup)],["Notations {X = a}, {X ⩽ a}, P(X ⩽ a)",["p-x-sup"]]);
const nbExt=()=>{let a,b;do{a=ri(-5,5);b=ri(-5,5);}while(a===b);const t=ri(0,3),k=pk([1,2,-1,3]),K=k===1?"":k===-1?"-":k;
const F=["(x"+sg(-a)+")(x"+sg(-b)+")","(x"+sg(-a)+")(x"+sg(-b)+")^2","(x"+sg(-a)+")^2(x"+sg(-b)+")^2","(x"+sg(-a)+")^2 + "+ri(1,5)][t],n=[2,1,0,0][t];
const why=["f' s'annule et change de signe en "+a+" et en "+b+" : deux extremums locaux.","f' change de signe en "+a+" (facteur simple) mais pas en "+b+" (carré, positif) : un seul extremum local.","f' est un produit de carrés, positive : elle ne change jamais de signe, f est croissante, aucun extremum local.","f' est une somme d'un carré et d'un nombre positif : elle ne s'annule pas, aucun extremum local."][t];
const opts=[0,1,2,3].map((x)=>[x===0?"aucun":x===1?"un seul":x===2?"deux":"trois",x===n,x>n?"Un zéro de f' ne suffit pas : il faut que f' CHANGE de signe (un facteur au carré, ou un carré plus un nombre positif, ne change pas de signe).":"Compte les valeurs où f' change de signe."]);
return choose("La dérivée d'une fonction "+M("f")+" définie sur "+M("\\mathbb{R}")+" est "+M("f'(x) = "+K+F)+". Combien "+M("f")+" a-t-elle d'extremums locaux ?",opts,why.replace(/f'/g,M("f'"))+" Un extremum local correspond à un changement de signe de "+M("f'")+".","nb-extremums");};
const ineqMin=()=>{const a=pk([1,2]),c=ri(3,20),t=ri(0,1),m=t?c-2*a*a*a:c-a*a;
const f=t?"x^3 - "+3*a*a+"x + "+c:"x^2 - "+2*a+"x + "+c,xm=a;
return V("Pour tout réel "+M("x \\geqslant 0")+", on veut montrer que "+M(f+" \\geqslant m")+". Quelle est la plus grande valeur possible de "+M("m")+" ? (étudie les variations)",m,
(t?M("f'(x) = 3x^2 - "+3*a*a+" = 3(x - "+a+")(x + "+a+")"):M("f'(x) = 2x - "+2*a))+" : sur "+M("[0 \\,;\\, +\\infty[")+", "+M("f")+" décroît jusqu'à "+M(xm)+" puis croît. Minimum : "+M("f("+xm+") = "+m)+". Donc "+M(f+" \\geqslant "+m)+", et "+M(m)+" est la meilleure valeur.","inegalite-minimum",
[GR("En quelle valeur de "+M("x \\geqslant 0")+" la dérivée s'annule-t-elle ?",xm,M(xm)+"."),GR("Minimum de "+M("f")+" ?",m,M(m)+".")],[TR(c,"f(0) = "+c+" n'est pas le minimum : f décroît d'abord."),TR(xm,"C'est l'abscisse du minimum ; on demande sa valeur f("+xm+").")]);};
plus("variations",2,[rt(nbExt)],["Extremums et signe de f' ; inégalité par les variations",["nb-extremums"]]);
plus("variations",3,[rt(ineqMin),rt(nbExt)],["Extremums et signe de f' ; inégalité par les variations",["inegalite-minimum","nb-extremums"]]);
const sgTri=()=>{let r1,r2;do{r1=ri(-6,5);r2=ri(-5,7);}while(r2<=r1);const a=pk([1,2,3,-1,-2]),neg=R.rand()<0.5,A=a===1?"":a===-1?"-":a;
const inside=(a>0)===neg;
const I1=M("]"+r1+" \\,;\\, "+r2+"["),I2=M("]-\\infty \\,;\\, "+r1+"[ \\cup ]"+r2+" \\,;\\, +\\infty[");
const opts=sh([[I1,inside,"Le trinôme est du signe de a à l'extérieur des racines, du signe contraire entre elles."],[I2,!inside,"Le trinôme est du signe de a à l'extérieur des racines, du signe contraire entre elles."],[M("]-\\infty \\,;\\, "+r1+"["),false,"Il y a deux racines : regarde les deux côtés."],[M("]"+r1+" \\,;\\, +\\infty["),false,"Le signe change en "+r1+" et en "+r2+"."]]);
return choose("Sur quel ensemble le trinôme "+M(A+"(x"+sg(-r1)+")(x"+sg(-r2)+")")+" est-il strictement "+(neg?"négatif":"positif")+" ?",opts,
"Racines "+M(r1)+" et "+M(r2)+", coefficient "+M("a = "+a)+(a>0?" positif":" négatif")+" : le trinôme est du signe de "+M("a")+" à l'extérieur des racines, du signe contraire entre elles. Il est "+(neg?"négatif":"positif")+" sur "+(inside?I1:I2)+".","signe-trinome-qcm");};
const borneI=()=>{let r1,r2;do{r1=ri(-7,4);r2=ri(-3,9);}while(r2-r1<2);const a=pk([1,2,-1]),b=-a*(r1+r2),c=a*r1*r2,up=R.rand()<0.5,A=a===1?"":a===-1?"-":a;
const ineq=a>0?"\\lt 0":"\\gt 0",v=up?r2:r1;
if([Math.abs(b),Math.abs(c),Math.abs(a)].includes(Math.abs(v)))return null;
return V("L'ensemble des solutions de "+M(A+"x^2"+(b?sg(b)+"x":"")+(c?sg(c):"")+" "+ineq)+" est un intervalle "+M("]\\alpha \\,;\\, \\beta[")+". Donne "+M(up?"\\beta":"\\alpha")+".",v,
M("\\Delta = "+NP(b)+"^2 - 4 \\times "+NP(a)+" \\times "+NP(c)+" = "+(b*b-4*a*c))+" ; racines "+M(r1)+" et "+M(r2)+". Le trinôme est du signe contraire de "+M("a = "+a)+" entre les racines : solutions "+M("]"+r1+" \\,;\\, "+r2+"[")+", donc "+M((up?"\\beta = ":"\\alpha = ")+v)+".","borne-intervalle",
[GR("Que vaut "+M("\\Delta")+" ?",b*b-4*a*c,M(b*b-4*a*c)+"."),GR("Plus petite racine ?",r1,M(r1)+".")],[TR(up?r1:r2,"C'est l'autre borne."),TR(-v,"Racines de a(x − x₁)(x − x₂) : attention aux signes.")]);};
plus("ineq2",1,[rt(sgTri)],["Signe d'un trinôme factorisé ; intervalle des solutions",["signe-trinome-qcm"]]);
plus("ineq2",2,[rt(borneI),rt(sgTri)],["Signe d'un trinôme factorisé ; intervalle des solutions",["borne-intervalle","signe-trinome-qcm"]]);
Object.assign(FRCH11,{GP11,apCarre,apDonnees,apInv,projCart,LOI,pxSup,notaQ,nbExt,ineqMin,sgTri,borneI});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

