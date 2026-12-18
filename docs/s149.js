
(function(){
if(typeof C2C13==="undefined")return;
const{r6,fT,fS,QN,QX,QSet,QP,QS,GR,GX,GSet,GP,TX,pk,ri,nz,TR,TP,g2,pt,par,tm,lin,red,exS,cerT,devT,TRIP,choose,L13,T13,C13L,C13,add,pool,old,oldT,perimetre,nature,distParam,TSt,gravite,interAxes,deuxPoints,vectDirCart,perpCart,concours,cr,equationC,posPoint,interAxeX,centreDev,paramC,posDroite,interDev,troisPoints,tangentAxe,interRed,interFrac,mediane,paraParam,triInt,orthocentre,circCentre,tanPtsHoriz,REPS,centreAxe,tanEquation,tanOblique,deuxAxes,pmul,prod,padd,ptrim,pval,pT,pS,pdiv,xm,plusP,xmS,DIVS,racineTest,divX2,quotReste,divDeg2Reste,restePuiss,resteDeux,horner2x,zerosT,evidenceZeros,produitNul,bicSimple,factComplet,deg4Rat,tricarree,factDeg4,comportement,signeIntervalle,zerosPointVal,deuxConditions,boite,OPS,OPT,NEG,ssT,evidence2,diffCarres,produit4,QF,fr,lnT,lnS,produitSimple,sommeMemeDen,quotientFrac,sommeDeux,xKsurX,memeDen,deg2Simple,etrangere,SS,GSSv,TSv,comparerSimple,domaineRacine,quotientTrinomes,hom,zeroHomog,den0,formeRedK,axesHomog,centreHomog,formeRed,ahParam,interDroiteH,paramAsym,formeAsym,paramInterdite,sommeTrinome,quotientFractions,paramAucune,etageInverse,etageProduit,continue1,etageQuotient,continue2,etageDouble,continue3,PR,vidange,allerRetour,melange,courant,concentration2,moyInverse,travailEcart,prixUnitaire,tempsGagne,imageInterdite,pointFixe,recipGeneral,QR,pw,puissNeg,coefPuiss,lectureFn,baseFraction,comparerExp,deuxBases,sommePuiss,changeVar,tauxDeuxAns,demiVieInv,demiSeuil,demiVieCalc,chf,comparerPlac,puissSimple,racineVersPuiss,xPuiss,produitRacines2,puissFracBase,calculMixte,quotientRacines4,lg,logFraction,logRacine,propSimple,eqDef,logBaseInv,exprimer,eqLogSimple,eqLog,eqExpLog,calcLog2,inverseLog,exacteInv,baseRacine,produitChaine,calcBaseFrac,equationBase,sommeBases,exacteComp,cubeSimple,pointSym,recipAffFrac,racineVal,verifRecip,compoRecip,recipPoints,recipInter,sansAbs,absCarre,absSommeEq,absDeux,contParam2,troisMorceaux,domaineSimple,compoFracVal,compoEq,compoParam,injChoix,imageIntervalle,restreindreNeg,preimageNeg,restreindreNegFrac,decOrdre,decTrois,decFFrac,decMax,DG,sn,cs,dg,cosExact,angleExact,ambigu,angleObtus,deuxVisees,medianeCos,coteAire,aireIsocele,losange,aireTroisCotes,amplitudeNeg,zeroRad,periodeParam,EX,exactSimple,coordAxe,arc,radTours,sinXPlus,cosIntervalle,complSimple,assocDeux,assocRad,tripleSin,valeurModele,__reg}=C2C13;
const __L0=new Set(Object.keys(L13)),__T0=new Set(Object.keys(T13));

const vc=(x,y)=>"\\begin{pmatrix} "+fT(x)+" \\\\ "+fT(y)+" \\end{pmatrix}";
const combinaison=()=>{const u=[nz(-5,5),nz(-5,5)],v=[nz(-5,5),nz(-5,5)],p=pk([2,3,-2]),q=pk([2,3,-3]),W=[p*u[0]+q*v[0],p*u[1]+q*v[1]];
return QP("Soit "+M("\\vec{u} = "+vc(u[0],u[1]))+" et "+M("\\vec{v} = "+vc(v[0],v[1]))+". Donne les composantes de "+M(p+"\\vec{u}"+(q<0?" - "+-q:" + "+q)+"\\vec{v}")+". Réponds « x ; y ».",W,
M(p+"\\vec{u} = "+vc(p*u[0],p*u[1]))+", "+M(q+"\\vec{v} = "+vc(q*v[0],q*v[1]))+" ; somme : "+M(vc(W[0],W[1]))+".",{ctx:"combinaison",guide:[GR("Première composante ?",W[0],M(W[0])+".")],traps:[TP([p*u[0]-q*v[0],p*u[1]-q*v[1]],"Attention au signe devant "+M("\\vec{v}")+".")]});};
const orthoK=()=>{const a=nz(-5,5),b=nz(-5,5),k0=nz(-6,6),m=pk([2,3,5,10]);const mp=a*k0%b===0?-(a*k0)/ b:null;if(mp===null||!mp)return null;
return QN("Pour quelle valeur de "+M("k")+" les vecteurs "+M(vc(a,b))+" et "+M("\\begin{pmatrix} k \\\\ "+fT(mp)+" \\end{pmatrix}")+" sont-ils orthogonaux ?",k0,
"Produit scalaire nul : "+M(a+"k + "+par(b)+" \\cdot "+par(mp)+" = 0")+", "+M(a+"k = "+-b*mp)+", "+M("k = "+k0)+".",{ctx:"orthogonal-k",guide:[GR("Produit "+M(par(b)+" \\cdot "+par(mp))+" ?",b*mp,M(b*mp)+".")],traps:[TR(-k0,"Résous "+M(a+"k = "+-b*mp)+" : attention au signe."),TR((mp*a)/ b,"Orthogonaux : produit scalaire NUL (pas colinéaires).")]});};
const normeParam=()=>{const[p,q,r]=pk([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]);
return QSet("Pour quelles valeurs de "+M("k")+" le vecteur "+M("\\begin{pmatrix} k \\\\ "+q+" \\end{pmatrix}")+" a-t-il une norme de "+M(r)+" ?",[p,-p],
M("k^2 + "+q*q+" = "+r*r)+", "+M("k^2 = "+p*p)+", "+M("k = "+-p)+" ou "+M("k = "+p)+".",{ctx:"norme-param",guide:[GR(M("k^2")+" ?",p*p,M(p*p)+".")],traps:[TSt([p],"Deux valeurs opposées conviennent."),TSt([r-q],"La norme n'est pas la somme des composantes.")]});};


const eqv=(A,d)=>M("\\begin{pmatrix} x \\\\ y \\end{pmatrix} = "+vc(A[0],A[1])+" + t"+vc(d[0],d[1]));
const dirP=()=>{let d;do{d=[nz(-5,5),nz(-5,5)];}while(g2(d[0],d[1])!==1);return d;};
const paramPoint=()=>{const A=[ri(-6,6),ri(-6,6)],d=dirP(),t=pk([2,3,-1,-2,4]),P=[A[0]+t*d[0],A[1]+t*d[1]];
return QP("La droite "+M("d")+" a pour équation vectorielle "+eqv(A,d)+". Donne le point de "+M("d")+" obtenu pour "+M("t = "+t)+". Réponds « x ; y ».",P,
M("x = "+A[0]+" + "+par(t)+" \\cdot "+par(d[0])+" = "+P[0])+" et "+M("y = "+A[1]+" + "+par(t)+" \\cdot "+par(d[1])+" = "+P[1])+".",
{ctx:"param-point",guide:[GR(M("x")+" ?",P[0],M(P[0])+"."),GR(M("y")+" ?",P[1],M(P[1])+".")],traps:[TP([A[0]+d[0],A[1]+d[1]],"C'est le point pour "+M("t = 1")+"."),TP([t*d[0],t*d[1]],"On part du point "+M(pt("A",A[0],A[1]))+".")]});};
const paramT=()=>{const A=[ri(-6,6),ri(-6,6)],d=dirP(),t=nz(-4,4),P=[A[0]+t*d[0],A[1]+t*d[1]];
return QN("Le point "+M(pt("P",P[0],P[1]))+" est sur la droite "+eqv(A,d)+". Pour quelle valeur de "+M("t")+" ?",t,
"Première ligne : "+M(P[0]+" = "+A[0]+" + "+par(d[0])+"t")+", donc "+M("t = "+t)+" ; on vérifie avec la deuxième : "+M(A[1]+" + "+par(d[1])+" \\cdot "+par(t)+" = "+P[1])+".",
{ctx:"param-t",guide:[GR("Avec la première ligne, "+M("t")+" ?",t,M("t = \\frac{"+P[0]+" - "+par(A[0])+"}{"+d[0]+"} = "+t)+"."),GR("Vérification : "+M(A[1]+" + "+par(d[1])+" \\cdot "+par(t))+" ?",P[1],M(P[1])+", c'est bien l'ordonnée de "+M("P")+".")],
traps:[TR((P[0]+A[0])/ d[0],"On isole "+M("t")+" : on SOUSTRAIT d'abord "+M(A[0])+"."),TR(P[0]-A[0],"Divise encore par "+M(d[0])+".")]});};
const paramDeuxPoints=()=>{const A=[ri(-6,6),ri(-6,6)],d=[nz(-6,6),nz(-6,6)],B=[A[0]+d[0],A[1]+d[1]];
return QP("On écrit une équation vectorielle de la droite "+M("(AB)")+", avec "+M(pt("A",A[0],A[1]))+" et "+M(pt("B",B[0],B[1]))+", sous la forme "+M("\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\overrightarrow{OA} + t\\,\\overrightarrow{AB}")+". Donne les composantes de "+M("\\overrightarrow{AB}")+" (« x ; y »).",d,
M("\\overrightarrow{AB} = \\begin{pmatrix} "+B[0]+" - "+par(A[0])+" \\\\ "+B[1]+" - "+par(A[1])+" \\end{pmatrix} = "+vc(d[0],d[1]))+", donc "+eqv(A,d)+".",
{ctx:"param-deux-points",guide:[GR(M("x_B - x_A")+" ?",d[0],M(d[0])+"."),GR(M("y_B - y_A")+" ?",d[1],M(d[1])+".")],traps:[TP([-d[0],-d[1]],"C'est "+M("\\overrightarrow{BA}")+" : arrivée moins départ."),TP([A[0]+B[0],A[1]+B[1]],"On soustrait les coordonnées.")]});};
const paramReduite=()=>{const A=[ri(-5,5),ri(-5,5)],d=dirP();if(Math.abs(d[0])===1&&Math.abs(d[1])===1)return null;const m=d[1]/ d[0],h=A[1]-m*A[0];if(!h)return null;
return QX("La droite "+M("d")+" a pour représentation paramétrique "+M("x = "+A[0]+tm(d[0],"t",false)+", \\; y = "+A[1]+tm(d[1],"t",false))+". Donne son équation réduite « y = … » (fractions acceptées).",exS(m,h),
"Vecteur directeur "+M(vc(d[0],d[1]))+" : pente "+M("m = \\frac{"+d[1]+"}{"+d[0]+"} = "+fT(m))+". Elle passe par "+M(pt("A",A[0],A[1]))+" : "+M("h = "+A[1]+" - "+(m<0?"\\left("+fT(m)+"\\right)":fT(m))+" \\cdot "+par(A[0])+" = "+fT(h))+". "+M(red(m,h))+".",
{ctx:"param-reduite",guide:[GR("Pente "+M("m")+" ?",m,M(fT(m))+"."),GR(M("h")+" ?",h,M(fT(h))+".")],traps:[TX(exS(d[0]/ d[1],A[1]-(d[0]/ d[1])*A[0]),"Pente "+M("= \\frac{\\Delta y}{\\Delta x}")+" : composante en "+M("y")+" sur composante en "+M("x")+"."),TX(exS(m,A[1]),M("h")+" n'est pas "+M(A[1])+" : le point de départ n'est pas sur l'axe des ordonnées.")]});};
const paramAxe=()=>{const A=[ri(-6,6),nz(-6,6)],d=dirP(),t=-A[1]/ d[1],x=A[0]+t*d[0];if(!Number.isInteger(r6(t)))return null;
return QN("La droite "+eqv(A,d)+" coupe l'axe des abscisses en un point. Quelle est son abscisse ?",x,
"Sur l'axe des abscisses, "+M("y = 0")+" : "+M(A[1]+tm(d[1],"t",false)+" = 0")+", "+M("t = "+fT(t))+". Alors "+M("x = "+A[0]+" + "+par(d[0])+" \\cdot "+par(fT(t))+" = "+fT(x))+".",
{ctx:"param-axe",guide:[GR(M("t")+" pour lequel "+M("y = 0")+" ?",t,M("t = "+fT(t))+"."),GR(M("x")+" ?",x,M(fT(x))+".")],traps:[TR(t,"C'est la valeur du paramètre ; on demande l'abscisse "+M("x")+"."),TR(A[0],"Le point de départ n'est pas sur l'axe : cherche d'abord "+M("t")+".")]});};


const scalSimple=()=>{const u=[nz(-5,5),nz(-5,5)],v=[nz(-5,5),nz(-5,5)],w=u[0]*v[0]+u[1]*v[1];
return QN("Calcule le produit scalaire "+M("\\vec{u} \\cdot \\vec{v}")+" avec "+M("\\vec{u} = "+vc(u[0],u[1]))+" et "+M("\\vec{v} = "+vc(v[0],v[1]))+".",w,
M("\\vec{u} \\cdot \\vec{v} = "+par(u[0])+" \\cdot "+par(v[0])+" + "+par(u[1])+" \\cdot "+par(v[1])+" = "+w)+".",
{ctx:"scalaire-simple",guide:[GR("Produit scalaire ?",w,M(w)+".")],traps:[TR(u[0]*v[1]+u[1]*v[0],"On multiplie composante par composante : \\(x\\) avec \\(x'\\), \\(y\\) avec \\(y'\\)."),TR(u[0]*v[0]-u[1]*v[1],"C'est une somme : \\(x x' + y y'\\).")]});};
add("vecteurs",1,[oldT("vecteurs",1,/composantes/,"composantes"),old("vecteurs",1,["v27-vec-A","v27-vec-B","v27-vec-jeu"]),combinaison,scalSimple]);
add("vecteurs",2,[()=>(R.rand(),R.rand(),pk([paramPoint,paramDeuxPoints]))(),old("vecteurs",2,["vecteurs-n3-0"]),old("vecteurs",2,["vecteurs-n2-0"]),old("vecteurs",3,["colineaire"]),orthoK,old("vecteurs",3,["angle"]),()=>(R.rand(),R.rand(),pk([paramT,paramReduite]))()]);
add("vecteurs",3,[old("vecteurs",3,["colineaire"]),old("vecteurs",3,["norme-combinaison"]),old("vecteurs",3,["angle"]),normeParam,()=>(R.rand(),R.rand(),pk([paramReduite,paramAxe]))()]);
T13.vecteurs=[["Composantes, points, norme",["composantes","v27-vec-A","v27-vec-B","v27-vec-jeu","vecteurs-n2-0","norme-param"]],["Combinaisons, colinéarité",["combinaison","colineaire","norme-combinaison"]],
["Produit scalaire, orthogonalité, angle",["vecteurs-n3-0","orthogonal-k","angle","scalaire-simple"]],["Équation vectorielle, paramétrique d'une droite",["param-point","param-t","param-deux-points","param-reduite","param-axe"]]];
C13L.vecteurs=["Composantes, points, combinaison, produit scalaire (calcul direct)","Point d'une équation vectorielle, perpendicularité à paramètre, norme, colinéarité, orthogonalité, angle, paramètre d'un point, équation réduite","Colinéarité, norme d'une combinaison, angle, norme donnée, intersection avec un axe"];

Object.assign(C2C13,{vc,combinaison,orthoK,normeParam});

{const G=globalThis.C2C13.grille13;
G("vecteurs",{1:["1:combinaison","1:composantes","1:scalaire-simple","1:v27-vec-B|v27-vec-A|v27-vec-jeu"],2:["2:colineaire","2:vecteurs-n2-0","2:vecteurs-n3-0","2:angle","2:param-deux-points","2:param-reduite","2:param-point","2:param-t","2:orthogonal-k"],3:["3:norme-param","3:norme-combinaison","3:angle","3:param-reduite","3:param-axe"]},true);}
__reg(Object.keys(L13).filter((k)=>!__L0.has(k)),Object.keys(T13).filter((k)=>!__T0.has(k)));
})();

