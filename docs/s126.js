
(function(){
if(typeof C2C13==="undefined")return;
const{r6,fT,fS,QN,QX,QSet,QP,QS,GR,GX,GSet,GP,TX,pk,ri,nz,TR,TP,g2,pt,par,tm,lin,red,exS,cerT,devT,TRIP,choose,L13,T13,C13L,C13,add,pool,old,oldT,perimetre,nature,distParam,TSt,gravite,interAxes,deuxPoints,vectDirCart,perpCart,concours,cr,equationC,posPoint,interAxeX,centreDev,paramC,posDroite,interDev,troisPoints,tangentAxe,interRed,interFrac,mediane,paraParam,triInt,orthocentre,circCentre,tanPtsHoriz,REPS,centreAxe,tanEquation,tanOblique,deuxAxes,pmul,prod,padd,ptrim,pval,pT,pS,pdiv,xm,plusP,xmS,DIVS,racineTest,divX2,quotReste,divDeg2Reste,restePuiss,resteDeux,horner2x,zerosT,evidenceZeros,produitNul,bicSimple,factComplet,deg4Rat,tricarree,factDeg4,comportement,signeIntervalle,zerosPointVal,deuxConditions,boite,OPS,OPT,NEG,ssT,evidence2,diffCarres,produit4,QF,fr,lnT,lnS,produitSimple,sommeMemeDen,quotientFrac,sommeDeux,xKsurX,memeDen,deg2Simple,etrangere,SS,GSSv,TSv,comparerSimple,domaineRacine,quotientTrinomes,hom,zeroHomog,den0,formeRedK,axesHomog,centreHomog,formeRed,ahParam,interDroiteH,paramAsym,formeAsym,paramInterdite,sommeTrinome,quotientFractions,paramAucune,etageInverse,etageProduit,continue1,etageQuotient,continue2,etageDouble,continue3,PR,vidange,allerRetour,melange,courant,concentration2,moyInverse,travailEcart,prixUnitaire,tempsGagne,imageInterdite,pointFixe,recipGeneral,__reg}=C2C13;
const __L0=new Set(Object.keys(L13)),__T0=new Set(Object.keys(T13));

const{QR}=TRX;
const pw=(b,e)=>b+"^{"+e+"}";

const puissNeg=()=>{const b=pk([2,3,5,10]),n=pk(b===2?[2,3,4,5]:b===3?[2,3,4]:[2,3]),D=b**n;
return QN("Résous "+M(pw(b,"x")+" = "+fr(1,D))+".",-n,M(fr(1,D)+" = "+fr(1,pw(b,n))+" = "+pw(b,-n))+", donc "+M("x = "+-n)+".",
{ctx:"puissance-negative",guide:[GR("Exposant de "+M(b)+" pour obtenir "+M(D)+" ?",n,M(D+" = "+pw(b,n))+".")],traps:[TR(n,M(fr(1,pw(b,n))+" = "+pw(b,-n))+" : exposant négatif.")]});};
const coefPuiss=()=>{const b=pk([2,3,5]),n=pk(b===2?[3,4,5,6]:b===3?[2,3,4]:[2,3]),k=pk([2,3,4,5,6].filter((v)=>v!==b)),R0=k*b**n;
return QN("Résous "+M(k+" \\cdot "+pw(b,"x")+" = "+nb(R0))+".",n,"On divise par "+M(k)+" : "+M(pw(b,"x")+" = "+b**n+" = "+pw(b,n))+", donc "+M("x = "+n)+".",
{ctx:"coef-puissance",guide:[GR(M(pw(b,"x"))+" = ?",b**n,M(b**n)+".")],traps:[TR(Math.log(R0)/ Math.log(k*b),M(k+" \\cdot "+pw(b,"x"))+" n'est pas "+M(pw("("+k*b+")","x"))+" : la puissance passe avant le produit.")]});};
const lectureFn=()=>{const a=pk([2,3,4,5]),b=pk([2,3,4]),x1=pk([2,3]),y1=a*b**x1;
return QN("La fonction "+M("f(x) = a \\cdot "+pw("b","x"))+" (avec "+M("b > 0")+") vérifie "+M("f(0) = "+a)+" et "+M("f("+x1+") = "+y1)+". Que vaut "+M("b")+" ?",b,
M("f(0) = a = "+a)+" ; "+M(a+" \\cdot "+pw("b",x1)+" = "+y1)+", "+M(pw("b",x1)+" = "+b**x1)+", donc "+M("b = "+b)+" ("+M("b > 0")+").",
{ctx:"lecture-fonction",guide:[GR(M(pw("b",x1))+" = ?",b**x1,M(b**x1)+".")],traps:[TR(b**x1,"C'est "+M(pw("b",x1))+" : prends la racine "+(x1===2?"carrée":"cubique")+"."),TR(y1/ x1,"Le modèle est exponentiel, pas linéaire.")]});};
const baseFraction=()=>{const[b,k]=pk([[2,2],[2,3],[3,2]]),m=pk([3,5,7]),B=b**k,x=-m/ k;
return QN("Résous "+M(pw("\\left("+fr(1,B)+"\\right)","x")+" = "+b**m)+" (fraction acceptée).",x,
M(fr(1,B)+" = "+pw(b,-k))+" : "+M(pw(b,-k+"x")+" = "+pw(b,m))+", donc "+M(-k+"x = "+m)+" et "+M("x = "+fT(x))+".",
{ctx:"base-fraction",guide:[GR("Exposant de "+M(b)+" dans "+M(fr(1,B))+" ?",-k,M(fr(1,B)+" = "+pw(b,-k))+".")],traps:[TR(-x,M(fr(1,B)+" = "+pw(b,-k))+" : l'exposant est négatif."),TR(m/ k,"Attention au signe.")]});};
const comparerExp=()=>{const[b,q]=pk([[2,"0{,}5"],[3,"\\left("+fr(1,3)+"\\right)"],[4,"0{,}25"],[5,"0{,}2"]]),n=pk([2,3]),op=pk([">",">=","<","<="]),K=b**n;
const flip={">":"<",">=":"<=","<":">","<=":">="}[op],ivs=signSet((x)=>(flip[0]==="<"?-n-x:x+n),[-n],[],flip.length===2?">=":">");
return QS("Résous "+M(pw(q,"x")+" "+OPT[op]+" "+K)+". Donne l'ensemble des solutions (intervalles).",ivs,
M(q+" = "+pw(b,-1))+" et "+M(K+" = "+pw(b,n))+" : "+M(pw(b,"-x")+" "+OPT[op]+" "+pw(b,n))+" ; "+M("t \\mapsto "+pw(b,"t"))+" est croissante, donc "+M("-x "+OPT[op]+" "+n)+", "+M("x "+OPT[flip]+" "+-n)+" : "+M("S = "+ssT(ivs))+".",
{ctx:"comparer",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M(ssT(ivs))+"."}],traps:[{spec:solsetSpec(signSet((x)=>(flip[0]==="<"?x+n:-n-x),[-n],[],flip.length===2?">=":">")),m:"Diviser par −1 (ou une base < 1) retourne l'inégalité."}]});};
const deuxBases=()=>{for(let t=0;t<30;t++){const a=ri(1,4),b=ri(1,3),c=pk([2,3,4,5]);const x=(-c-a-2*b)/ 3;if(!Number.isInteger(r6(x*3)))continue;
return QN("Résous "+M(pw(2,a+" - x")+" \\cdot "+pw(4,"2x + "+b)+" = "+fr(1,2**c))+" (fraction acceptée).",x,
"Tout en base 2 : "+M(pw(4,"2x + "+b)+" = "+pw(2,"4x + "+2*b))+" et "+M(fr(1,2**c)+" = "+pw(2,-c))+". "+M(a+" - x + 4x + "+2*b+" = "+-c)+", "+M("3x = "+(-c-a-2*b))+", "+M("x = "+fT(x))+".",
{ctx:"deux-bases",guide:[GX("Exposant de 2 du membre de gauche ?","3x + "+(a+2*b),M("3x + "+(a+2*b))+"."),GR(M("x")+" ?",x,M(fT(x))+".")],traps:[TR((c-a-2*b)/ 3,M(fr(1,2**c)+" = "+pw(2,-c))+" : exposant négatif."),TR((-c-a-b)/ 3,M(pw(4,"2x + "+b)+" = "+pw(2,"2(2x + "+b+")"))+".")]});}return null;};
const sommePuiss=()=>{const b=pk([2,3]),k=pk([1,2,3]),n=pk([2,3,4]),c=b**k+1,R0=c*b**n;
return QN("Résous "+M(pw(b,"x + "+k)+" + "+pw(b,"x")+" = "+R0)+".",n,"Mise en évidence : "+M(pw(b,"x")+"("+pw(b,k)+" + 1) = "+c+" \\cdot "+pw(b,"x")+" = "+R0)+", "+M(pw(b,"x")+" = "+b**n)+", "+M("x = "+n)+".",
{ctx:"somme-puissances",guide:[GR("Coefficient de "+M(pw(b,"x"))+" après mise en évidence ?",c,M(c)+"."),GR(M(pw(b,"x"))+" ?",b**n,M(b**n)+".")],traps:[TR(Math.log(R0)/ Math.log(b)-k,"On ne peut pas additionner les exposants d'une SOMME : mets "+M(pw(b,"x"))+" en évidence.")]});};
const changeVar=()=>{for(let t=0;t<30;t++){const b=pk([2,3]),n=pk([1,2,3]),T=b**n,s=-pk([1,2,3,4]);const B=-(T+s),C=T*s;
return QN("Résous "+M(pw(b*b,"x")+(B===-1?" - ":B===1?" + ":tm(B,"",false)+" \\cdot ")+pw(b,"x")+tm(C,"",false)+" = 0")+".",n,
"On pose "+M("t = "+pw(b,"x")+" > 0")+" : "+M("t^2"+tm(B,"t",false)+tm(C,"",false)+" = 0")+", "+M("t = "+T)+" ou "+M("t = "+s)+" (impossible, "+M("t > 0")+"). "+M(pw(b,"x")+" = "+T)+", "+M("x = "+n)+".",
{ctx:"changement-variable",guide:[GSet("Solutions en "+M("t")+" ?",[T,s],M(zerosT([T,s]))+"."),GR(M("x")+" ?",n,M(n)+".")],traps:[TR(T,"C'est "+M("t = "+pw(b,"x"))+" ; il reste à trouver "+M("x")+".")]});}return null;};
add("expo",1,[oldT("expo",1,/Résous/,"meme-base-simple"),puissNeg,coefPuiss,lectureFn]);
add("expo",2,[oldT("expo",2,/Résous/,"meme-base-affine"),baseFraction,old("expo",2,["erreur"]),comparerExp]);
add("expo",3,[deuxBases,sommePuiss,changeVar,oldT("expo",3,/capital|doubl/,"doublement")]);
T13.expo=[["Même base (équations exponentielles)",["meme-base-simple","puissance-negative","meme-base-affine","base-fraction","deux-bases"]],["Facteur, somme de puissances, changement de variable",["coef-puissance","erreur","somme-puissances","changement-variable"]],
["Fonction exponentielle (modèle, croissance, inéquation)",["lecture-fonction","comparer","doublement"]]];
C13L.expo=["Même base, exposant négatif, coefficient, modèle a·bˣ","Exposant affine, base fractionnaire, erreur, inéquation","Deux bases, somme de puissances, changement de variable, doublement"];


const tauxDeuxAns=()=>{const[q,n]=pk([[1.1,2],[1.2,2],[0.9,2],[0.8,2],[1.1,3],[1.5,2],[0.5,3]]),V0=pk([100,200,500,1000]),V1=r6(V0*q**n),t=r6((q-1)*100);
return QN("Une grandeur passe de "+M(nb(V0))+" à "+M(nb(V1))+" en "+M(n)+" ans, avec un même taux de variation chaque année. Quel est ce taux (en %, négatif si elle diminue) ?",t,
M(pw("(1 + t)",n)+" = "+fr(nb(V1),nb(V0))+" = "+nb(r6(q**n)))+", donc "+M("1 + t = "+nb(q))+" : taux "+M(nb(t))+" %.",
{ctx:"taux-deux-ans",guide:[GR("Coefficient multiplicateur total ?",r6(q**n),M(nb(r6(q**n)))+"."),GR("Coefficient annuel ?",q,M(nb(q))+".")],traps:[TR(r6(((V1-V0)/ V0/ n)*100),"Le taux ne se divise pas par le nombre d'années : prends la racine "+(n===2?"carrée":"cubique")+".")]});};
const demiVieInv=()=>{const T=pk([2,3,4,5,6,8]),k=pk([2,3,4,5]),D=T*k;
return QN("Après "+M(D)+" jours, il ne reste que "+M(fr(1,2**k))+" d'une substance radioactive. Quelle est sa demi-vie (en jours) ?",T,
M(fr(1,2**k)+" = "+pw("\\left("+fr(1,2)+"\\right)",k))+" : "+M(k)+" demi-vies en "+M(D)+" jours, soit "+M(T)+" jours.",{ctx:"demi-vie-inverse",guide:[GR("Nombre de demi-vies ?",k,M(k)+".")],traps:[TR(D/ 2**k,M(fr(1,2**k))+" correspond à "+M(k)+" demi-vies, pas à "+M(2**k)+".")]});};
const demiSeuil=()=>{const p=pk([5,6,8,10,12,15]),q=1-p/ 100,x=Math.log(0.5)/ Math.log(q),n=Math.ceil(x-1e-9);
return QN("Une population diminue de "+M(p)+" % par an. Au bout de combien d'années complètes aura-t-elle diminué de moitié (au moins) ?",n,
M(pw(nb(q),"n")+" \\le 0{,}5")+" : "+M("n \\ge "+fr("\\log 0{,}5","\\log "+nb(q))+" \\approx "+nb(r6(Math.round(x*100)/ 100)))+" (on divise par un logarithme négatif : l'inégalité change de sens), donc "+M(n)+" ans.",
{ctx:"demi-seuil",guide:[GR("Valeur de "+M(fr("\\log 0{,}5","\\log "+nb(q)))+" (au centième) ?",Math.round(x*100)/ 100,M(nb(Math.round(x*100)/ 100))+".",0.01)],traps:[TR(Math.round(50/ p),"La baisse se calcule sur ce qui reste : ce n'est pas "+M("50 \\div "+p)+"."),TR(n-1,"Arrondis vers le HAUT : on veut au moins la moitié.")]});};
const demiVieCalc=()=>{const T0=pk([3000,5000,5730,8000]),p=pk([30,40,60,70]),t=Math.round((T0*Math.log(p/ 100))/ Math.log(0.5)/ 100)*100,T=(t*Math.log(0.5))/ Math.log(p/ 100);
return QR("Dans un échantillon, il reste "+M(p)+" % du carbone 14 après "+M(nb(t))+" ans. Quelle est la demi-vie du carbone 14 selon cette mesure (en années, à l'unité) ?",T,1,
M(pw("\\left("+fr(1,2)+"\\right)",fr(nb(t),"T"))+" = "+nb(p/ 100))+" ; "+M(fr(nb(t),"T")+" = "+fr("\\log "+nb(p/ 100),"\\log 0{,}5"))+", "+M("T \\approx "+nb(Math.round(T)))+" ans.",
{ctx:"demi-vie-calcul",guide:[GR("Nombre de demi-vies écoulées (au centième) ?",Math.round((Math.log(p/ 100)/ Math.log(0.5))*100)/ 100,M(nb(Math.round((Math.log(p/ 100)/ Math.log(0.5))*100)/ 100))+".",0.01)],traps:[TR((t*p)/ 100,"Le modèle est exponentiel : utilise le logarithme.")]});};
const chf=(v)=>{const[i,f]=(Math.round(v*100)/ 100).toFixed(2).split(".");return(Math.abs(+i)>=10000?i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}"):i)+"{,}"+f;};
const comparerPlac=()=>{const C=pk([5000,10000,20000]),ta=pk([3,4,2.4]),tm0=r6(ta/ 12),n=pk([5,8,10]),A=C*(1+ta/ 100)**n,B=C*(1+tm0/ 100)**(12*n),Dv=B-A;
return QR("On place "+M(nb(C))+" CHF pendant "+M(n)+" ans. Placement A : "+M(nb(ta))+" % par an ; placement B : "+M(nb(tm0))+" % par mois (intérêts composés chaque mois). Combien le placement B rapporte-t-il de plus (au centime) ?",Dv,0.01,
"A : "+M(nb(C)+" \\cdot "+pw(nb(1+ta/ 100),n)+" \\approx "+chf(A))+" ; B : "+M(nb(C)+" \\cdot "+pw(nb(r6(1+tm0/ 100)),12*n)+" \\approx "+chf(B))+". Différence "+M("\\approx "+chf(Dv))+" CHF.",
{ctx:"comparer-placements",guide:[GR("Capital final A (au centime) ?",A,M(nb(Math.round(A*100)/ 100))+".",0.01),GR("Capital final B (au centime) ?",B,M(nb(Math.round(B*100)/ 100))+".",0.01)],traps:[TR(0,"Les intérêts mensuels produisent eux-mêmes des intérêts : B rapporte un peu plus.")]});};
add("modexp",1,[old("modexp",1,["modexp-n2-0","modexp-n2-1","modexp-n2-2"]),old("modexp",1,["modexp-n3-0","modexp-n3-1","modexp-n3-2"]),old("modexp",1,["capital"]),old("modexp",1,["erreur"]),tauxDeuxAns]);
add("modexp",2,[old("modexp",2,["taux-global"]),old("modexp",2,["remonter-le-temps"]),old("modexp",2,["erreur","capital"]),demiVieInv,demiSeuil]);
add("modexp",3,[old("modexp",3,["taux-cible"]),old("modexp",3,["taux-mensuel"]),old("modexp",3,["seuil"]),demiVieCalc,comparerPlac]);
T13.modexp=[["Doublements, triplements, demi-vies",["modexp-n2-0","modexp-n2-1","modexp-n2-2","modexp-n3-0","modexp-n3-1","modexp-n3-2","demi-vie-inverse","demi-vie-calcul"]],["Intérêts composés et taux (valeur, valeur initiale, taux global)",["capital","erreur","taux-global","remonter-le-temps","comparer-placements"]],
["Trouver un taux ou une durée (racine n-ième, logarithme)",["taux-deux-ans","demi-seuil","taux-cible","taux-mensuel","seuil"]]];
C13L.modexp=["Doublements, demi-vies, capital, taux sur deux ans","Taux global, valeur initiale, demi-vie, durée de la moitié","Taux cible, taux mensuel, seuil, demi-vie calculée, deux placements"];


const puissSimple=()=>{const[b,q]=pk([[4,2],[8,3],[9,2],[16,4],[27,3],[25,2],[32,5],[81,4]]),r=Math.round(b**(1/ q)),p=pk([2,3].filter((x)=>x%q!==0&&g2(x,q)===1))||3;const V=r**p;
return QN("Calcule "+M(pw(b,fr(p,q)))+".",V,M(pw(b,fr(p,q))+" = "+pw("\\left(\\sqrt"+(q===2?"":"["+q+"]")+"{"+b+"}\\right)",p)+" = "+pw(r,p)+" = "+V)+".",{ctx:"puiss-simple",guide:[GR(M("\\sqrt"+(q===2?"":"["+q+"]")+"{"+b+"}")+" ?",r,M(r)+".")],traps:[TR((b*p)/ q,M(pw(b,fr(p,q)))+" n'est pas "+M(b+" \\cdot "+fr(p,q))+".")]});};
const racineVersPuiss=()=>{const n=pk([2,3,4,5]),m=pk([1,3,5,7].filter((v)=>g2(v,n)===1&&v!==n)),sq=n===2?"\\sqrt{x^{"+m+"}}":"\\sqrt["+n+"]{x^{"+m+"}}";
return QN("On écrit "+M(sq)+" sous la forme "+M(pw("x","r"))+" (avec "+M("x > 0")+"). Que vaut "+M("r")+" ? (fraction acceptée)",m/ n,M(sq+" = "+pw("x",fr(m,n)))+" : "+M("r = "+fr(m,n))+".",
{ctx:"racine-vers-puiss",guide:[GR(M("r")+" ?",m/ n,M(fr(m,n))+".")],traps:[TR(n/ m,"L'exposant de "+M("x")+" va au numérateur, l'indice de la racine au dénominateur.")]});};
const xPuiss=(k)=>()=>{if(k===1){const q=pk([2,3,4]),a=pk([2,3,4,5]);return QN("Résous "+M(pw("x",fr(1,q))+" = "+a)+" (avec "+M("x > 0")+").",a**q,"On élève à la puissance "+M(q)+" : "+M("x = "+pw(a,q)+" = "+a**q)+".",{ctx:"x-puiss",guide:[GR(M("x")+" ?",a**q,M(a**q)+".")],traps:[TR(a*q,"On élève à la puissance "+M(q)+", on ne multiplie pas.")]});}
if(k===2){const[p,q]=pk([[2,3],[3,2],[3,4],[2,5]]),r=pk([2,3]),x=r**q,rhs=r**p;return QN("Résous "+M(pw("x",fr(p,q))+" = "+rhs)+" (avec "+M("x > 0")+").",x,"On élève à la puissance "+M(fr(q,p))+" : "+M("x = "+pw(rhs,fr(q,p))+" = "+pw(r,q)+" = "+x)+".",{ctx:"x-puiss-23",guide:[GR(M("x")+" ?",x,M(x)+".")],traps:[TR(rhs**(p/ q),"Exposant inverse : "+M(fr(q,p))+", pas "+M(fr(p,q))+".")]});}
const[p,q]=pk([[3,2],[2,3],[3,4]]),r=pk([2,3,4]),x=r**q,rhs=r**p;return QN("Résous "+M(pw("x","-"+fr(p,q))+" = "+fr(1,rhs))+" (avec "+M("x > 0")+").",x,M(pw("x",fr(p,q))+" = "+rhs)+" ; on élève à la puissance "+M(fr(q,p))+" : "+M("x = "+x)+".",{ctx:"x-puiss-neg",guide:[GR(M(pw("x",fr(p,q)))+" = ?",rhs,M(rhs)+".")],traps:[TR(1/ x,"L'exposant négatif renvoie à l'inverse : "+M(pw("x",fr(p,q))+" = "+rhs)+".")]});};
const produitRacines2=()=>{const[m,n]=pk([[2,3],[2,5],[3,4],[2,4]]),r=1/ m+1/ n;
return QN("On écrit "+M("\\sqrt"+(m===2?"":"["+m+"]")+"{x} \\cdot \\sqrt["+n+"]{x}")+" sous la forme "+M(pw("x","r"))+" (avec "+M("x > 0")+"). Que vaut "+M("r")+" ?",r,
M(pw("x",fr(1,m))+" \\cdot "+pw("x",fr(1,n))+" = "+pw("x",fr(1,m)+" + "+fr(1,n))+" = "+pw("x",fT(r)))+".",{ctx:"produit-racines2",guide:[GR(M("r")+" ?",r,M(fT(r))+".")],traps:[TR(1/(m*n),"Pour un produit, on ADDITIONNE les exposants.")]});};
const puissFracBase=()=>{const[a,b,q]=pk([[8,27,3],[4,9,2],[16,81,4],[1,8,3],[25,4,2]]),p=pk([1,2,3].filter((x)=>x%q!==0)),ra=Math.round(a**(1/ q)),rb=Math.round(b**(1/ q)),V=(rb/ ra)**p;
return QN("Calcule "+M(pw("\\left("+fr(a,b)+"\\right)","-"+fr(p,q)))+" (fraction acceptée).",V,M("= "+pw("\\left("+fr(b,a)+"\\right)",fr(p,q))+" = "+pw("\\left("+fr(rb,ra)+"\\right)",p)+" = "+fT(V))+".",
{ctx:"puiss-frac-base",guide:[GR(M("\\sqrt["+q+"]{"+fr(b,a)+"}")+" ?",rb/ ra,M(fT(rb/ ra))+".")],traps:[TR(1/ V,"L'exposant négatif renverse la fraction.")]});};
const calculMixte=()=>{const v=(27**(2/ 3))*(16**(-3/ 4)),w=pk([0,1]);
if(w)return QN("Calcule "+M(pw(27,fr(2,3))+" \\cdot "+pw(16,"-"+fr(3,4)))+" (fraction acceptée).",9/ 8,M("9 \\cdot "+fr(1,8)+" = "+fr(9,8))+" : "+M(pw(27,fr(2,3))+" = 3^2 = 9")+", "+M(pw(16,"-"+fr(3,4))+" = "+fr(1,pw(2,3))+" = "+fr(1,8))+".",{ctx:"calcul-mixte",guide:[GR(M(pw(27,fr(2,3)))+" ?",9,M(9)+"."),GR(M(pw(16,"-"+fr(3,4)))+" ?",1/ 8,M(fr(1,8))+".")],traps:[TR(72,"Exposant négatif : c'est "+M(fr(1,8))+", pas 8.")]});
return QN("Calcule "+M(fr(pw(8,fr(2,3))+" \\cdot "+pw(9,fr(3,2)),pw(81,fr(3,4))))+".",4,M(fr("4 \\cdot 27",27)+" = 4")+" : "+M(pw(8,fr(2,3))+" = 4")+", "+M(pw(9,fr(3,2))+" = 27")+", "+M(pw(81,fr(3,4))+" = 27")+".",{ctx:"calcul-mixte",guide:[GR(M(pw(8,fr(2,3)))+" ?",4,M(4)+"."),GR(M(pw(81,fr(3,4)))+" ?",27,M(27)+".")],traps:[TR(108,"Le dénominateur vaut "+M(pw(81,fr(3,4))+" = 27")+".")]});};
const quotientRacines4=()=>{const[p,q,r]=pk([[5,4,3],[3,4,5],[5,3,1],[7,6,5]]),e=p/ 4+q/ 2-r/ 3-1/ 6;
return QN("Écris "+M(fr("\\sqrt[4]{a^{"+p+"}} \\cdot \\sqrt{a^{"+q+"}}","\\sqrt[3]{a^{"+r+"}} \\cdot \\sqrt[6]{a}"))+" sous la forme "+M(pw("a","e"))+" (avec "+M("a > 0")+"). Que vaut "+M("e")+" ? (fraction acceptée)",e,
M(fr(p,4)+" + "+fr(q,2)+" - "+fr(r,3)+" - "+fr(1,6)+" = "+fT(e))+".",{ctx:"quotient-racines4",guide:[GR("Exposant du numérateur ?",p/ 4+q/ 2,M(fT(p/ 4+q/ 2))+"."),GR("Exposant du dénominateur ?",r/ 3+1/ 6,M(fT(r/ 3+1/ 6))+".")],traps:[TR(p/ 4+q/ 2+r/ 3+1/ 6,"Le dénominateur divise : on SOUSTRAIT ses exposants.")]});};
add("expfrac",1,[oldT("expfrac",1,/Calcule/,"rac-somme"),puissSimple,racineVersPuiss,xPuiss(1)]);
add("expfrac",2,[oldT("expfrac",2,/Calcule/,"puiss-negative-frac"),puissFracBase,produitRacines2,xPuiss(2)]);
add("expfrac",3,[calculMixte,oldT("expfrac",3,/forme/,"produit-racines"),quotientRacines4,xPuiss(3)]);
T13.expfrac=[["Calculer une puissance à exposant rationnel (racine n-ième)",["rac-somme","puiss-simple","puiss-negative-frac","puiss-frac-base","calcul-mixte"]],["Écrire des racines comme une puissance",["racine-vers-puiss","produit-racines2","produit-racines","quotient-racines4"]],
["Équations xʳ = a",["x-puiss","x-puiss-23","x-puiss-neg"]]];
C13L.expfrac=["Racines, a^(p/q), racine en puissance, x^(1/q) = a","Exposants négatifs, fractions, produit de racines, x^(p/q) = a","Calculs mêlés, quotients de racines, exposant négatif"];

Object.assign(C2C13,{QR,pw,puissNeg,coefPuiss,lectureFn,baseFraction,comparerExp,deuxBases,sommePuiss,changeVar,tauxDeuxAns,demiVieInv,demiSeuil,demiVieCalc,chf,comparerPlac,puissSimple,racineVersPuiss,xPuiss,produitRacines2,puissFracBase,calculMixte,quotientRacines4});

{const G=globalThis.C2C13.grille13;
G("modexp",{1:["1:capital","1:modexp-n2-2","1:modexp-n2-0","1:modexp-n2-1"],2:["1:erreur","1:taux-deux-ans","1:modexp-n3-2|modexp-n3-1|modexp-n3-0","2:taux-global","2:demi-vie-inverse","2:demi-seuil"],3:["3:seuil","3:taux-mensuel","3:comparer-placements","3:demi-vie-calcul","3:taux-cible","2:remonter-le-temps"]});

const prodRacH=(()=>{const f=L13.expfrac[3];return()=>{for(let t=0;t<80;t++){let q=null;try{q=f();}catch(e){q=null;}if(q&&q.ctx==="produit-racines"){q.hint="Écris chaque racine comme une puissance : la racine n-ième de x^p vaut x^(p/n) ; puis additionne les exposants.";return q;}}return null;};})();
G("expfrac",{1:["1:x-puiss","1:rac-somme","1:puiss-simple","1:racine-vers-puiss"],2:["2:puiss-negative-frac","2:produit-racines2","2:puiss-frac-base","2:x-puiss-23"],3:[prodRacH,"3:x-puiss-neg","3:quotient-racines4","3:calcul-mixte"]});}
__reg(Object.keys(L13).filter((k)=>!__L0.has(k)),Object.keys(T13).filter((k)=>!__T0.has(k)));
})();

