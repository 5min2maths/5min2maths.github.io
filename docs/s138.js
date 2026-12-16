
(function(){
if(typeof C2C13==="undefined")return;
const{r6,fT,fS,QN,QX,QSet,QP,QS,GR,GX,GSet,GP,TX,pk,ri,nz,TR,TP,g2,pt,par,tm,lin,red,exS,cerT,devT,TRIP,choose,L13,T13,C13L,C13,add,pool,old,oldT,perimetre,nature,distParam,TSt,gravite,interAxes,deuxPoints,vectDirCart,perpCart,concours,cr,equationC,posPoint,interAxeX,centreDev,paramC,posDroite,interDev,troisPoints,tangentAxe,interRed,interFrac,mediane,paraParam,triInt,orthocentre,circCentre,tanPtsHoriz,REPS,centreAxe,tanEquation,tanOblique,deuxAxes,pmul,prod,padd,ptrim,pval,pT,pS,pdiv,xm,plusP,xmS,DIVS,racineTest,divX2,quotReste,divDeg2Reste,restePuiss,resteDeux,horner2x,zerosT,evidenceZeros,produitNul,bicSimple,factComplet,deg4Rat,tricarree,factDeg4,comportement,signeIntervalle,zerosPointVal,deuxConditions,boite,OPS,OPT,NEG,ssT,evidence2,diffCarres,produit4,QF,fr,lnT,lnS,produitSimple,sommeMemeDen,quotientFrac,sommeDeux,xKsurX,memeDen,deg2Simple,etrangere,SS,GSSv,TSv,comparerSimple,domaineRacine,quotientTrinomes,hom,zeroHomog,den0,formeRedK,axesHomog,centreHomog,formeRed,ahParam,interDroiteH,paramAsym,formeAsym,paramInterdite,sommeTrinome,quotientFractions,paramAucune,etageInverse,etageProduit,continue1,etageQuotient,continue2,etageDouble,continue3,PR,vidange,allerRetour,melange,courant,concentration2,moyInverse,travailEcart,prixUnitaire,tempsGagne,imageInterdite,pointFixe,recipGeneral,QR,pw,puissNeg,coefPuiss,lectureFn,baseFraction,comparerExp,deuxBases,sommePuiss,changeVar,tauxDeuxAns,demiVieInv,demiSeuil,demiVieCalc,chf,comparerPlac,puissSimple,racineVersPuiss,xPuiss,produitRacines2,puissFracBase,calculMixte,quotientRacines4,lg,logFraction,logRacine,propSimple,eqDef,logBaseInv,exprimer,eqLogSimple,eqLog,eqExpLog,calcLog2,inverseLog,exacteInv,baseRacine,produitChaine,calcBaseFrac,equationBase,sommeBases,exacteComp,cubeSimple,pointSym,recipAffFrac,racineVal,verifRecip,compoRecip,recipPoints,recipInter,sansAbs,absCarre,absSommeEq,absDeux,contParam2,troisMorceaux,domaineSimple,compoFracVal,compoEq,compoParam,injChoix,imageIntervalle,restreindreNeg,preimageNeg,restreindreNegFrac,decOrdre,decTrois,decFFrac,decMax,__reg}=C2C13;
const __L0=new Set(Object.keys(L13)),__T0=new Set(Object.keys(T13));

const DG=Math.PI/ 180,sn=(a)=>Math.sin(a*DG),cs=(a)=>Math.cos(a*DG),dg=(v)=>nb(v)+"°";

const cosExact=()=>{const[a,b,c]=pk([[5,8,7],[3,8,7],[8,15,13],[5,3,7],[16,10,14],[6,10,14]]),g=a*a+b*b-c*c===a*b?60:120;
return QN("Dans le triangle "+M("ABC")+", "+M("a = "+a)+", "+M("b = "+b)+" et l'angle compris "+M("\\gamma = "+g+"°")+". Calcule "+M("c")+" (valeur exacte).",c,
"Théorème du cosinus : "+M("c^2 = "+a+"^2 + "+b+"^2 - 2 \\cdot "+a+" \\cdot "+b+" \\cdot \\cos "+g+"° = "+(a*a+b*b)+(g===60?" - "+a*b:" + "+a*b)+" = "+c*c)+", "+M("c = "+c)+".",
{ctx:"cosinus-exact",guide:[GR(M("c^2")+" ?",c*c,M(c*c)+".")],traps:[TR(Math.sqrt(a*a+b*b),"Pythagore ne vaut que pour un angle droit : il manque "+M("-2ab\\cos\\gamma")+"."),TR(c*c,"C'est "+M("c^2")+".")]});};
const angleExact=()=>{const[a,b,c,g]=pk([[5,8,7,60],[3,8,7,60],[8,15,13,60],[3,5,7,120],[5,16,19,120]]);const C=(a*a+b*b-c*c)/(2*a*b);
return QN("Un triangle a pour côtés "+M("a = "+a)+", "+M("b = "+b)+" et "+M("c = "+c)+". Calcule l'angle "+M("\\gamma")+" opposé à "+M("c")+" (en degrés, valeur exacte).",g,
M("\\cos\\gamma = "+fr("a^2 + b^2 - c^2","2ab")+" = "+fr(a*a+b*b-c*c,2*a*b)+" = "+fT(C))+", donc "+M("\\gamma = "+g+"°")+".",
{ctx:"angle-exact",guide:[GR(M("\\cos\\gamma")+" ?",C,M(fT(C))+".")],traps:[TR(180-g,"Le signe de "+M("\\cos\\gamma")+" décide : "+(C>0?"positif, angle aigu.":"négatif, angle obtus."))]});};
const ambigu=()=>{for(let t=0;t<40;t++){const al=pk([30,35,40,42,45,50]),a=ri(5,9),b=a+ri(1,4);const s=(b*sn(al))/ a;if(s>=0.97)continue;const b1=Math.asin(s)/ DG,b2=180-b1;if(al+b2>=179)continue;
return QR("Dans le triangle "+M("ABC")+", "+M("a = "+a)+", "+M("b = "+b)+" et "+M("\\alpha = "+al+"°")+". Deux triangles conviennent (cas ambigu). Donne la plus grande valeur possible de "+M("\\beta")+" (au dixième de degré).",b2,0.1,
"Théorème du sinus : "+M("\\sin\\beta = "+fr(b+" \\sin "+al+"°",a)+" \\approx "+nb(Math.round(s*1000)/ 1000))+" ; "+M("\\beta \\approx "+dg(Math.round(b1*10)/ 10))+" ou "+M("\\beta \\approx 180° - "+dg(Math.round(b1*10)/ 10)+" = "+dg(Math.round(b2*10)/ 10))+" (possible, car "+M(al+"° + "+dg(Math.round(b2*10)/ 10)+" < 180°")+").",
{ctx:"ambigu",guide:[GR("Valeur aiguë de "+M("\\beta")+" (au dixième) ?",b1,M(dg(Math.round(b1*10)/ 10))+".",0.1)],traps:[TR(b1,"C'est la solution aiguë ; l'angle obtus "+M("180° - \\beta")+" convient aussi.")]});}return null;};
const angleObtus=()=>{for(let t=0;t<30;t++){const a=ri(4,9),b=ri(4,9),c=ri(Math.max(a,b)+2,a+b-1);const C=(a*a+b*b-c*c)/(2*a*b);if(C>=-0.05)continue;const g=Math.acos(C)/ DG;
return QR("Un triangle a pour côtés "+M("a = "+a)+" cm, "+M("b = "+b)+" cm et "+M("c = "+c)+" cm. Calcule son plus grand angle "+M("\\gamma")+" (au dixième de degré).",g,0.1,
"Le plus grand angle est opposé au plus grand côté "+M("c")+" : "+M("\\cos\\gamma = "+fr(a*a+b*b-c*c,2*a*b)+" \\approx "+nb(Math.round(C*1000)/ 1000))+" (négatif : angle obtus), "+M("\\gamma \\approx "+dg(Math.round(g*10)/ 10))+".",
{ctx:"angle-obtus",guide:[GR(M("\\cos\\gamma")+" (au millième) ?",C,M(nb(Math.round(C*1000)/ 1000))+".",0.001)],traps:[TR(180-g,M("\\cos\\gamma < 0")+" : l'angle est obtus."),TR(Math.acos(Math.abs(C))/ DG,"Garde le signe moins de "+M("\\cos\\gamma")+".")]});}return null;};
const deuxVisees=()=>{const d=pk([50,80,100,120,150]),al=pk([25,28,30,32,35]),be=al+pk([10,15,20,25]);const h=(d*sn(al)*sn(be))/ sn(be-al);
return QR("Pour mesurer la hauteur d'une tour, on vise son sommet depuis un point "+M("A")+" (angle d'élévation "+M(al+"°")+"), puis on avance de "+M(d)+" m vers la tour jusqu'en "+M("B")+" (angle d'élévation "+M(be+"°")+"). Quelle est la hauteur de la tour (en m, au dixième) ?",h,0.1,
"Dans le triangle "+M("ABS")+" ("+M("S")+" désigne le sommet de la tour), l'angle en "+M("S")+" vaut "+M(be+"° - "+al+"° = "+(be-al)+"°")+". Sinus : "+M("BS = "+fr(d+" \\sin "+al+"°","\\sin "+(be-al)+"°")+" \\approx "+nb(Math.round((d*sn(al))/ sn(be-al)*10)/ 10))+" m ; hauteur "+M("BS \\sin "+be+"° \\approx "+nb(Math.round(h*10)/ 10))+" m.",
{ctx:"deux-visees",guide:[GR("Angle au sommet du triangle "+M("ABS")+" (en degrés) ?",be-al,M(be-al)+"°."),GR(M("BS")+" (au dixième) ?",(d*sn(al))/ sn(be-al),M(nb(Math.round((d*sn(al))/ sn(be-al)*10)/ 10))+" m.",0.1)],traps:[TR(d*Math.tan(al*DG),"On ne connaît pas la distance de "+M("A")+" au pied de la tour : passe par le triangle "+M("ABS")+".")]});};
const medianeCos=()=>{for(let t=0;t<30;t++){const a=ri(5,12),b=ri(5,12),c=ri(Math.abs(a-b)+2,a+b-2);const m=Math.sqrt((2*a*a+2*b*b-c*c)/ 4);
return QR("Dans le triangle "+M("ABC")+", "+M("a = BC = "+a)+", "+M("b = AC = "+b)+" et "+M("c = AB = "+c)+". Calcule la longueur de la médiane issue de "+M("C")+" (au centième).",m,0.01,
"Angle "+M("\\alpha")+" par le cosinus : "+M("\\cos\\alpha = "+fr(b*b+c*c-a*a,2*b*c))+" ; dans le triangle "+M("AMC")+" ("+M("M")+" milieu de "+M("[AB]")+", "+M("AM = "+nb(c/ 2))+") : "+M("CM^2 = "+b*b+" + "+nb((c*c)/ 4)+" - 2 \\cdot "+b+" \\cdot "+nb(c/ 2)+" \\cos\\alpha")+", "+M("CM \\approx "+nb(Math.round(m*100)/ 100))+".",
{ctx:"mediane-cos",guide:[GR(M("\\cos\\alpha")+" (au millième) ?",(b*b+c*c-a*a)/(2*b*c),M(nb(Math.round(((b*b+c*c-a*a)/(2*b*c))*1000)/ 1000))+".",0.001)],traps:[TR((a+b)/ 2,"La médiane n'est pas la moyenne des deux côtés.")]});}return null;};
add("sinlaw",1,[old("sinlaw",1,["sinus-cote"]),old("sinlaw",1,["sinus-angle"]),old("sinlaw",1,["troisieme-angle","v27-sin-ballon"]),cosExact,angleExact]);
add("sinlaw",2,[ambigu,old("sinlaw",2,["cosinus-cote"]),old("sinlaw",2,["bateaux","sentiers","parallelogramme"]),old("sinlaw",2,["erreur"]),angleObtus]);
add("sinlaw",3,[old("sinlaw",3,["cosinus-angle"]),old("sinlaw",3,["cosinus-puis-sinus"]),old("sinlaw",3,["resolution"]),old("sinlaw",3,["bouee"]),deuxVisees,medianeCos]);
T13.sinlaw=[["Théorème du sinus (côté, angle, cas ambigu, distance inaccessible)",["sinus-cote","sinus-angle","troisieme-angle","v27-sin-ballon","ambigu","bouee","deux-visees"]],["Théorème du cosinus : un côté",["cosinus-exact","cosinus-cote","bateaux","sentiers","parallelogramme","erreur","mediane-cos"]],
["Théorème du cosinus : un angle, résolution complète",["angle-exact","angle-obtus","cosinus-angle","cosinus-puis-sinus","resolution"]]];
C13L.sinlaw=["Sinus : côté, angle ; cosinus : côté, angle exacts","Cas ambigu, cosinus, distances, erreur, angle obtus","Angle par le cosinus, cosinus puis sinus, résolution, deux visées, médiane"];


const coteAire=()=>{const[g,sg]=pk([[30,0.5],[150,0.5],[90,1]]),a=pk([6,8,10,12]),b=pk([5,7,9,11,14]),A=0.5*a*b*sg;
return QN("Un triangle a une aire de "+M(nb(A))+" cm². Deux de ses côtés forment un angle de "+M(g+"°")+" ; l'un mesure "+M(a)+" cm. Combien mesure l'autre (en cm) ?",b,
M(nb(A)+" = "+fr(1,2)+" \\cdot "+a+" \\cdot b \\cdot \\sin "+g+"°")+" avec "+M("\\sin "+g+"° = "+(sg===1?"1":fr(1,2)))+" : "+M("b = "+b)+" cm.",{ctx:"cote-depuis-aire",guide:[GR(M("\\sin "+g+"°")+" ?",sg,M(sg===1?"1":fr(1,2))+".")],traps:[TR((2*A)/ a,"N'oublie pas le facteur "+M("\\sin "+g+"°")+".")]});};
const aireIsocele=()=>{const l=pk([6,8,10,12]),g=pk([40,50,70,80,100]),A=0.5*l*l*sn(g);
return QR("Un triangle isocèle a deux côtés égaux de "+M(l)+" cm qui forment un angle de "+M(g+"°")+". Calcule son aire (en cm², au centième).",A,0.01,M("\\mathcal{A} = "+fr(1,2)+" \\cdot "+l+"^2 \\cdot \\sin "+g+"° \\approx "+nb(Math.round(A*100)/ 100))+" cm².",
{ctx:"aire-isocele",fig:FIG.anyTriangle(["a = "+l,"b = "+l,"","γ = "+g+"°","C"]),guide:[GR("Aire (au centième) ?",A,M(nb(Math.round(A*100)/ 100))+".",0.01)],traps:[TR(l*l*sn(g),"Ne pas oublier le "+M(fr(1,2))+"."),TR(0.5*l*l*Math.sin(g),"Calculatrice en degrés !")]});};
const losange=()=>{const a=pk([5,6,8,10]),g=pk([40,50,60,70,110]),A=a*a*sn(g);
return QR("Un losange a des côtés de "+M(a)+" cm et un angle de "+M(g+"°")+". Calcule son aire (en cm², au centième).",A,0.01,"Deux triangles égaux : "+M("\\mathcal{A} = 2 \\cdot "+fr(1,2)+" \\cdot "+a+"^2 \\cdot \\sin "+g+"° \\approx "+nb(Math.round(A*100)/ 100))+" cm².",
{ctx:"losange",guide:[GR("Aire d'un des deux triangles (au centième) ?",A/ 2,M(nb(Math.round((A/ 2)*100)/ 100))+".",0.01)],traps:[TR(A/ 2,"Le losange contient DEUX triangles.")]});};
const aireTroisCotes=()=>{for(let t=0;t<30;t++){const a=ri(5,12),b=ri(5,12),c=ri(Math.abs(a-b)+2,a+b-2);const C=(a*a+b*b-c*c)/(2*a*b),A=0.5*a*b*Math.sqrt(1-C*C);
return QR("Un triangle a des côtés de "+M(a)+" cm, "+M(b)+" cm et "+M(c)+" cm. Calcule son aire (en cm², au centième).",A,0.01,
"Angle "+M("\\gamma")+" (opposé à "+M(c)+") par le cosinus : "+M("\\cos\\gamma = "+fr(a*a+b*b-c*c,2*a*b))+", "+M("\\gamma \\approx "+dg(Math.round((Math.acos(C)/ DG)*10)/ 10))+" ; puis "+M("\\mathcal{A} = "+fr(1,2)+" \\cdot "+a+" \\cdot "+b+" \\cdot \\sin\\gamma \\approx "+nb(Math.round(A*100)/ 100))+" cm².",
{ctx:"aire-trois-cotes",guide:[GR(M("\\gamma")+" (au dixième de degré) ?",Math.acos(C)/ DG,M(dg(Math.round((Math.acos(C)/ DG)*10)/ 10))+".",0.1)],traps:[TR((a*b)/ 2,"Ce serait l'aire d'un triangle rectangle : multiplie par "+M("\\sin\\gamma")+".")]});}return null;};
add("triaire",1,[old("triaire",1,["exact"]),old("triaire",1,["calculatrice"]),old("triaire",1,["parallelogramme"]),coteAire,aireIsocele]);
add("triaire",2,[old("triaire",2,["terrain"]),old("triaire",2,["equilateral"]),old("triaire",2,["angle-depuis-aire"]),losange]);
add("triaire",3,[old("triaire",3,["hexagone"]),old("triaire",3,["randonneurs"]),old("triaire",3,["hauteur"]),aireTroisCotes]);
T13.triaire=[["Aire ½ab sin γ (exacte ou à la calculatrice)",["exact","calculatrice","aire-isocele","terrain","aire-trois-cotes"]],["Figures (parallélogramme, losange, triangle équilatéral, hexagone)",["parallelogramme","losange","equilateral","hexagone"]],
["Problème inverse ou combiné (côté, angle, hauteur, distance)",["cote-depuis-aire","angle-depuis-aire","randonneurs","hauteur"]]];
C13L.triaire=["½ab sin γ exact ou calculé, parallélogramme, côté depuis l'aire","Terrain, triangle équilatéral, angle depuis l'aire, losange","Hexagone, randonneurs, hauteur, aire par trois côtés"];

Object.assign(C2C13,{DG,sn,cs,dg,cosExact,angleExact,ambigu,angleObtus,deuxVisees,medianeCos,coteAire,aireIsocele,losange,aireTroisCotes});

{const G=globalThis.C2C13.grille13;
G("sinlaw",{1:["1:sinus-cote","1:sinus-angle","2:cosinus-cote","1:troisieme-angle"],2:["1:cosinus-exact","1:angle-exact","1:v27-sin-ballon","2:angle-obtus","2:erreur","2:bateaux","2:ambigu","2:parallelogramme","2:sentiers","3:cosinus-angle"],3:["3:resolution","3:cosinus-puis-sinus","3:deux-visees","3:bouee","3:mediane-cos"]},true);
G("triaire",{1:["1:calculatrice","1:exact","1:aire-isocele","1:parallelogramme"],2:["1:cote-depuis-aire","2:angle-depuis-aire","2:equilateral","2:losange","2:terrain"],3:["3:randonneurs","3:aire-trois-cotes","3:hauteur","3:hexagone"]},true);}
__reg(Object.keys(L13).filter((k)=>!__L0.has(k)),Object.keys(T13).filter((k)=>!__T0.has(k)));
})();

