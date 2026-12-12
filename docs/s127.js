
(function(){
if(typeof C2C13==="undefined")return;
const{r6,fT,fS,QN,QX,QSet,QP,QS,GR,GX,GSet,GP,TX,pk,ri,nz,TR,TP,g2,pt,par,tm,lin,red,exS,cerT,devT,TRIP,choose,L13,T13,C13L,C13,add,pool,old,oldT,perimetre,nature,distParam,TSt,gravite,interAxes,deuxPoints,vectDirCart,perpCart,concours,cr,equationC,posPoint,interAxeX,centreDev,paramC,posDroite,interDev,troisPoints,tangentAxe,interRed,interFrac,mediane,paraParam,triInt,orthocentre,circCentre,tanPtsHoriz,REPS,centreAxe,tanEquation,tanOblique,deuxAxes,pmul,prod,padd,ptrim,pval,pT,pS,pdiv,xm,plusP,xmS,DIVS,racineTest,divX2,quotReste,divDeg2Reste,restePuiss,resteDeux,horner2x,zerosT,evidenceZeros,produitNul,bicSimple,factComplet,deg4Rat,tricarree,factDeg4,comportement,signeIntervalle,zerosPointVal,deuxConditions,boite,OPS,OPT,NEG,ssT,evidence2,diffCarres,produit4,QF,fr,lnT,lnS,produitSimple,sommeMemeDen,quotientFrac,sommeDeux,xKsurX,memeDen,deg2Simple,etrangere,SS,GSSv,TSv,comparerSimple,domaineRacine,quotientTrinomes,hom,zeroHomog,den0,formeRedK,axesHomog,centreHomog,formeRed,ahParam,interDroiteH,paramAsym,formeAsym,paramInterdite,sommeTrinome,quotientFractions,paramAucune,etageInverse,etageProduit,continue1,etageQuotient,continue2,etageDouble,continue3,PR,vidange,allerRetour,melange,courant,concentration2,moyInverse,travailEcart,prixUnitaire,tempsGagne,imageInterdite,pointFixe,recipGeneral,QR,pw,puissNeg,coefPuiss,lectureFn,baseFraction,comparerExp,deuxBases,sommePuiss,changeVar,tauxDeuxAns,demiVieInv,demiSeuil,demiVieCalc,chf,comparerPlac,puissSimple,racineVersPuiss,xPuiss,produitRacines2,puissFracBase,calculMixte,quotientRacines4,__reg}=C2C13;
const __L0=new Set(Object.keys(L13)),__T0=new Set(Object.keys(T13));

const lg=(b,x)=>"\\log_{"+b+"} "+x;

const logFraction=()=>{const b=pk([2,3,5]),n=pk(b===2?[2,3,4,5]:[2,3]);
return QN("Calcule "+M(lg(b,fr(1,b**n)))+".",-n,M(fr(1,b**n)+" = "+pw(b,-n))+", donc "+M(lg(b,fr(1,b**n))+" = "+-n)+".",{ctx:"log-fraction",guide:[GR("Exposant de "+M(b)+" qui donne "+M(fr(1,b**n))+" ?",-n,M(-n)+".")],traps:[TR(n,M(fr(1,b**n)+" = "+pw(b,-n))+" : exposant négatif.")]});};
const logRacine=()=>{const b=pk([2,3]),n=pk([3,5]),k=pk([2,3].filter((v)=>v!==n)),X="\\sqrt"+(k===2?"":"["+k+"]")+"{"+b**n+"}";
return QN("Calcule "+M(lg(b,X))+" (fraction acceptée).",n/ k,M(X+" = "+pw(b,fr(n,k)))+", donc "+M(lg(b,X)+" = "+fr(n,k))+".",{ctx:"log-racine",guide:[GR("Exposant de "+M(b)+" ?",n/ k,M(fr(n,k))+".")],traps:[TR(n,"La racine divise l'exposant : "+M(fr(n,k))+"."),TR(n*k,"Racine "+M(k)+"-ième : on DIVISE l'exposant par "+M(k)+".")]});};
const propSimple=()=>{const b=pk([2,3,5]),n=pk([2,3,4]),c=pk([3,5,7,11].filter((v)=>v!==b)),A=c*b**n;
return QN("Calcule sans calculatrice "+M(lg(b,A)+" - "+lg(b,c))+".",n,M(lg(b,A)+" - "+lg(b,c)+" = "+lg(b,fr(A,c))+" = "+lg(b,b**n)+" = "+n)+".",{ctx:"prop-simple",guide:[GR("Quotient "+M(fr(A,c))+" ?",b**n,M(b**n)+".")],traps:[TR(A-c,"La différence des logarithmes est le logarithme du QUOTIENT.")]});};
const eqDef=()=>{if(pk([0,1])){const b=pk([2,3,4,5]),n=pk([2,3,4]);return QN("Résous "+M(lg(b,"x")+" = "+n)+".",b**n,"Par définition, "+M("x = "+pw(b,n)+" = "+b**n)+".",{ctx:"eq-def",guide:[GR(M("x")+" ?",b**n,M(b**n)+".")],traps:[TR(b*n,M(lg(b,"x")+" = "+n)+" signifie "+M("x = "+pw(b,n))+".")]});}
const b=pk([2,3,4,5]),n=pk([2,3,4]),X=b**n;return QN("Résous "+M(lg("x",X)+" = "+n)+" (avec "+M("x > 0")+").",b,M(pw("x",n)+" = "+X)+", donc "+M("x = "+b)+" (base positive).",{ctx:"eq-def",guide:[GR(M(pw("x",n))+" = ?",X,M(X)+".")],traps:[TR(X/ n,M(pw("x",n)+" = "+X)+" : racine "+M(n)+"-ième.")]});};
const logBaseInv=()=>{const[b,B]=pk([[2,"0{,}5"],[2,fr(1,2)],[3,fr(1,3)],[5,"0{,}2"]]),n=pk([2,3,4]),X=b**n;
return QN("Calcule "+M(lg(B,X))+".",-n,M(B+" = "+pw(b,-1))+" : "+M(pw("("+pw(b,-1)+")","y")+" = "+pw(b,n))+", "+M("-y = "+n)+", "+M("y = "+-n)+".",{ctx:"log-base-inverse",guide:[GR(M("y")+" tel que "+M(pw(b,"-y")+" = "+X)+" ?",-n,M(-n)+".")],traps:[TR(n,"La base est inférieure à 1 : le logarithme d'un nombre > 1 est négatif.")]});};
const exprimer=()=>{const p=pk([2,3]),q=pk([1,2,3]),u=pk([2,3,4]),v=pk([2,3]),r=pk([2,3]),V=u*p-(q*v)/ r;
return QN("On sait que "+M("\\log a = "+p)+" et "+M("\\log b = "+q)+". Calcule "+M("\\log\\left("+fr(pw("a",u),"\\sqrt"+(r===2?"":"["+r+"]")+"{"+pw("b",v)+"}")+"\\right)")+" (fraction acceptée).",V,
M(u+"\\log a - "+fr(v,r)+"\\log b = "+u*p+" - "+fT((q*v)/ r)+" = "+fT(V))+".",{ctx:"exprimer",guide:[GR(M("\\log("+pw("a",u)+")")+" ?",u*p,M(u*p)+"."),GR("Logarithme du dénominateur ?",(q*v)/ r,M(fT((q*v)/ r))+".")],traps:[TR(u*p+(q*v)/ r,"Le logarithme d'un quotient est une DIFFÉRENCE."),TR(u*p-q*v*r,"La racine "+M(r)+"-ième divise par "+M(r)+".")]});};
const eqLogSimple=()=>{const b=pk([2,3,5]),n=pk([2,3,4]),c=nz(-6,6),x=b**n+c;
return QN("Résous "+M(lg(b,"(x"+tm(-c,"",false)+")")+" = "+n)+".",x,M("x"+tm(-c,"",false)+" = "+pw(b,n)+" = "+b**n)+", donc "+M("x = "+x)+" (on vérifie que "+M("x"+tm(-c,"",false)+" > 0")+").",{ctx:"eq-log-simple",guide:[GR(M("x"+tm(-c,"",false))+" = ?",b**n,M(b**n)+".")],traps:[TR(b*n+c,M(lg(b,"(\\ldots)")+" = "+n)+" signifie "+M("(\\ldots) = "+pw(b,n))+".")]});};
const eqLog=()=>{for(let t=0;t<40;t++){const b=pk([2,3]),r1=ri(-6,1),r2=ri(3,9);const S=r1+r2,P=r1*r2,p=(S-b)/ 2;if(!Number.isInteger(p)||r1>=p||r2<=p)continue;const q=(p*p-P)/ b;if(!Number.isInteger(q)||r1+q<=0||q===0)continue;
return QN("Résous "+M("2"+lg(b,"("+p+" - x)")+" = "+lg(b,"(x"+tm(q,"",false)+")")+" + 1")+".",r1,
"Conditions : "+M(p+" - x > 0")+" et "+M("x"+tm(q,"",false)+" > 0")+". "+M(lg(b,"("+p+" - x)^2")+" = "+lg(b,"\\big("+b+"(x"+tm(q,"",false)+")\\big)"))+" : "+M(pw("("+p+" - x)",2)+" = "+b+"(x"+tm(q,"",false)+")")+", "+M(pT([1,-(2*p+b),p*p-b*q])+" = 0")+", solutions "+M(r1)+" et "+M(r2)+" ; "+M(r2)+" est exclue ("+M(p+" - "+r2+" < 0")+") : "+M("x = "+r1)+".",
{ctx:"eq-log",guide:[GSet("Solutions de l'équation du 2e degré ?",[r1,r2],M(zerosT([r1,r2]))+"."),GR("Solution qui respecte les conditions ?",r1,M(r1)+".")],traps:[TR(r2,M("x = "+r2)+" rend "+M(p+" - x")+" négatif : le logarithme n'existe pas.")]});}return null;};
const eqExpLog=()=>{const[a,b]=pk([[3,5],[2,3],[5,7],[2,5]]),k=pk([1,2]),x=(k*Math.log(a))/(Math.log(b)-Math.log(a));
return QR("Résous "+M(pw(a,"x + "+k)+" = "+pw(b,"x"))+" (au centième).",x,0.01,"On prend le logarithme : "+M("(x + "+k+")\\log "+a+" = x\\log "+b)+", "+M("x(\\log "+b+" - \\log "+a+") = "+k+"\\log "+a)+", "+M("x = "+fr(k+"\\log "+a,"\\log "+b+" - \\log "+a)+" \\approx "+nb(Math.round(x*100)/ 100))+".",
{ctx:"eq-exp-log",guide:[GR("Valeur de "+M(fr("\\log "+a,"\\log "+b+" - \\log "+a))+" (au centième) ?",Math.log(a)/(Math.log(b)-Math.log(a)),M(nb(Math.round((Math.log(a)/(Math.log(b)-Math.log(a)))*100)/ 100))+".",0.01)],traps:[TR((k*Math.log(a))/ Math.log(b),"Regroupe les termes en "+M("x")+" d'un côté.")]});};
add("log",1,[oldT("log",1,/Calcule/,"calcul"),logFraction,logRacine,propSimple,eqDef]);
add("log",2,[oldT("log",2,/Résous/,"resoudre-10x"),old("log",2,["erreur"]),exprimer,eqLogSimple,logBaseInv]);
add("log",3,[oldT("log",3,/Calcule/,"proprietes"),old("log",3,["v27-log-puiss"]),old("log",3,["v27-log-base"]),eqLog,eqExpLog]);
T13.log=[["Calculer un logarithme (définition)",["calcul","log-fraction","log-racine","log-base-inverse","v27-log-base"]],["Propriétés (produit, quotient, puissance)",["prop-simple","erreur","exprimer","proprietes","v27-log-puiss"]],
["Équations exponentielles et logarithmiques",["eq-def","resoudre-10x","eq-log-simple","eq-log","eq-exp-log"]]];
C13L.log=["log_b de puissances, fractions, racines ; quotient ; log_b x = n","10ˣ = a, propriétés, log(a²/√b), log_b(x − c) = n","Propriétés, changement de base, équation logarithmique, aˣ⁺ᵏ = bˣ"];


const calcLog2=()=>{const b=pk([2,3,5]),X=pk([10,20,50,100,7,12].filter((v)=>v!==b)),v=Math.log(X)/ Math.log(b);
return QR("Calcule "+M(lg(b,X))+" (au centième).",v,0.01,"Changement de base : "+M(lg(b,X)+" = "+fr("\\ln "+X,"\\ln "+b)+" \\approx "+nb(Math.round(v*100)/ 100))+".",{ctx:"calc-log2",guide:[GR("Valeur (au centième) ?",v,M(nb(Math.round(v*100)/ 100))+".",0.01)],traps:[TR(Math.log(b)/ Math.log(X),"C'est "+M(fr("\\ln "+X,"\\ln "+b))+", pas l'inverse."),TR(Math.log10(X),"C'est "+M("\\log "+X)+" en base 10 : change de base.")]});};
const inverseLog=()=>{const k=pk([2,3,4,5,-2,-3]);
return QN("On sait que "+M(lg("a","b")+" = "+k)+". Que vaut "+M(lg("b","a"))+" ? (fraction acceptée)",1/ k,M(lg("b","a")+" = "+fr("\\ln a","\\ln b")+" = "+fr(1,lg("a","b"))+" = "+fT(1/ k))+".",{ctx:"inverse",guide:[GR(M(lg("b","a"))+" ?",1/ k,M(fT(1/ k))+".")],traps:[TR(-k,"Échanger base et argument donne l'INVERSE."),TR(k,"Ce n'est pas le même logarithme : base et argument échangés.")]});};
const exacteInv=()=>{const[b,n]=pk([[2,3],[2,4],[3,2],[3,3],[2,5],[5,2]]),B=b**n;
return QN("Calcule "+M(lg(B,b))+" (fraction acceptée).",1/ n,M(b+" = "+pw(B,fr(1,n)))+" (car "+M(B+" = "+pw(b,n))+"), donc "+M(lg(B,b)+" = "+fr(1,n))+".",{ctx:"exacte-inverse",guide:[GR(M(lg(b,B))+" ?",n,M(n)+".")],traps:[TR(n,"C'est "+M(lg(b,B))+" ; ici la base est "+M(B)+".")]});};
const baseRacine=()=>{const[b,n]=pk([[2,3],[2,5],[3,2],[3,4],[5,2]]),X=b**n;
return QN("Calcule "+M(lg("\\sqrt{"+b+"}",X))+".",2*n,M("\\sqrt{"+b+"} = "+pw(b,fr(1,2)))+" : "+M(lg("\\sqrt{"+b+"}",X)+" = "+fr(lg(b,X),fr(1,2))+" = 2 \\cdot "+n+" = "+2*n)+".",{ctx:"base-racine",guide:[GR(M(lg(b,X))+" ?",n,M(n)+".")],traps:[TR(n/ 2,"Diviser par "+M(fr(1,2))+", c'est multiplier par 2.")]});};
const produitChaine=()=>{const[a,b,c]=pk([[2,3,8],[3,5,9],[2,7,16],[5,2,25],[3,4,27]]),v=Math.log(c)/ Math.log(a);
return QN("Calcule sans calculatrice "+M(lg(a,b)+" \\cdot "+lg(b,c))+".",v,M(fr("\\ln "+b,"\\ln "+a)+" \\cdot "+fr("\\ln "+c,"\\ln "+b)+" = "+fr("\\ln "+c,"\\ln "+a)+" = "+lg(a,c)+" = "+fT(v))+".",{ctx:"produit-chaine",guide:[GR(M(lg(a,c))+" ?",v,M(fT(v))+".")],traps:[TR(Math.log(b)/ Math.log(a)+Math.log(c)/ Math.log(b),"Un produit, pas une somme : simplifie par "+M("\\ln "+b)+".")]});};
const calcBaseFrac=()=>{const b=pk([0.5,0.2,0.25]),X=pk([20,30,50,12]),v=Math.log(X)/ Math.log(b);
return QR("Calcule "+M(lg(nb(b),X))+" (au centième).",v,0.01,M(lg(nb(b),X)+" = "+fr("\\ln "+X,"\\ln "+nb(b))+" \\approx "+nb(Math.round(v*100)/ 100))+" (négatif : la base est inférieure à 1).",{ctx:"calc-base-frac",guide:[GR("Valeur (au centième) ?",v,M(nb(Math.round(v*100)/ 100))+".",0.01)],traps:[TR(-v,M("\\ln "+nb(b)+" < 0")+" : le résultat est négatif.")]});};
const equationBase=()=>{const[a,b]=pk([[2,3],[3,5],[2,5],[5,7]]),k=pk([1,2]),x=(k*Math.log(b))/(Math.log(b)-Math.log(a));
return QR("Résous "+M(pw(a,"x")+" = "+pw(b,"x - "+k))+" (au centième).",x,0.01,M("x\\ln "+a+" = (x - "+k+")\\ln "+b)+", "+M("x(\\ln "+b+" - \\ln "+a+") = "+k+"\\ln "+b)+", "+M("x \\approx "+nb(Math.round(x*100)/ 100))+".",{ctx:"equation-base",guide:[GR("Coefficient de "+M("x")+" : "+M("\\ln "+b+" - \\ln "+a)+" (au centième) ?",Math.log(b)-Math.log(a),M(nb(Math.round((Math.log(b)-Math.log(a))*100)/ 100))+".",0.01)],traps:[TR((k*Math.log(b))/ Math.log(a),"Regroupe les termes en "+M("x")+".")]});};
const sommeBases=()=>{const[b,m]=pk([[2,2],[3,2],[2,3]]),n=pk([2,3,4]),X=b**(m*n),K=n+m*n;
return QN("Résous "+M(lg(b**m,"x")+" + "+lg(b,"x")+" = "+K)+".",X,
M(lg(b**m,"x")+" = "+fr(lg(b,"x"),m))+" : "+M(fr(m+1,m)+lg(b,"x")+" = "+K)+", "+M(lg(b,"x")+" = "+m*n)+", "+M("x = "+pw(b,m*n)+" = "+nb(X))+".",
{ctx:"somme-bases",guide:[GR(M(lg(b,"x"))+" ?",m*n,M(m*n)+".")],traps:[TR(m*n,"C'est "+M(lg(b,"x"))+" ; il reste à trouver "+M("x")+"."),TR(b**K,M(lg(b**m,"x"))+" n'est pas égal à "+M(lg(b,"x"))+".")]});};
const exacteComp=()=>{const[B,X,p,eB,eX]=pk([[8,"\\sqrt{2}",2,3,fr(1,2)],[27,fr(1,9),3,3,"-2"],[4,"\\sqrt[3]{2}",2,2,fr(1,3)],[9,"\\sqrt{27}",3,2,fr(3,2)],[16,fr(1,8),2,4,"-3"]]),v={"\\sqrt{2}":1/ 6,"\\sqrt[3]{2}":1/ 6,"\\sqrt{27}":3/ 4}[X]||(B===27?-2/ 3:-3/ 4);
return QN("Calcule "+M(lg(B,X))+" (fraction acceptée).",v,"Tout en base "+M(p)+" : "+M(B+" = "+pw(p,eB))+" et "+M(X+" = "+pw(p,eX))+" ; "+M(lg(B,X)+" = "+fr(eX,eB)+" = "+fT(v))+".",
{ctx:"exacte-composee",guide:[GR("Exposant de "+M(p)+" dans "+M(X)+" ?",v*eB,M(eX)+".")],traps:[TR(1/ v,"Divise l'exposant de l'argument par celui de la base (pas l'inverse)."),TR(-v,"Attention au signe.")]});};
add("logbase",1,[oldT("logbase",1,/Calcule/,"exacte"),calcLog2,inverseLog,exacteInv]);
add("logbase",2,[oldT("logbase",2,/puissance/,"calculatrice"),produitChaine,baseRacine,calcBaseFrac]);
add("logbase",3,[oldT("logbase",3,/Calcule/,"quotient"),sommeBases,equationBase,exacteComp]);
T13.logbase=[["Changer de base : valeur exacte",["exacte","exacte-inverse","base-racine","exacte-composee"]],["Changer de base à la calculatrice",["calc-log2","calculatrice","calc-base-frac","equation-base"]],
["Enchaîner (inverse, produits, quotients, sommes de logarithmes)",["inverse","produit-chaine","quotient","somme-bases"]]];
C13L.logbase=["Valeurs exactes, calculatrice, log_b a = 1/log_a b","Base √b, chaîne de logarithmes, base < 1","Quotient, somme de bases, aˣ = bˣ⁻ᵏ, puissances fractionnaires"];

Object.assign(C2C13,{lg,logFraction,logRacine,propSimple,eqDef,logBaseInv,exprimer,eqLogSimple,eqLog,eqExpLog,calcLog2,inverseLog,exacteInv,baseRacine,produitChaine,calcBaseFrac,equationBase,sommeBases,exacteComp});

{const G=globalThis.C2C13.grille13;
G("log",{1:["1:log-fraction","1:prop-simple","1:calcul","1:eq-def"],2:["1:log-racine","2:eq-log-simple","2:log-base-inverse","2:resoudre-10x","2:exprimer","2:erreur","3:proprietes"],3:["3:v27-log-base","3:eq-exp-log","3:eq-log","3:v27-log-puiss"]});
G("logbase",{1:["1:calc-log2","1:inverse","1:exacte-inverse","1:exacte"],2:["2:calculatrice","2:base-racine","2:calc-base-frac","3:exacte-composee"],3:["3:equation-base","3:somme-bases","3:quotient","2:produit-chaine"]});}
__reg(Object.keys(L13).filter((k)=>!__L0.has(k)),Object.keys(T13).filter((k)=>!__T0.has(k)));
})();

