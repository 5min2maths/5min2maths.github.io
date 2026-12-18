
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,GX12,plus,opt,PL,cf,tabX,tviQcm,tviFams,solveInc,tviTable,tviArr,convSigne,convIneg,edQcm,edConst,priQcm,priU,ippChoix,lnIneq,trigPar,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));



const agLim=()=>{const[a,as]=pk([[0.5,"0{,}5"],[0.2,"0{,}2"],[0.8,"0{,}8"],[0.25,"0{,}25"],[0.75,"0{,}75"],[0.6,"0{,}6"]]),l=pk([1,-1])*ri(2,12),b=r6(l*(1-a));
if(!Number.isInteger(b*10)||Math.abs(b)<1||l===b)return null;const u0=l+pk([-1,1])*ri(2,6);if(u0===0||Math.abs(u0)===Math.abs(l))return null;
return Object.assign(V("La suite "+M("(u_n)")+" est définie par "+M("u_0 = "+N(u0))+" et, pour tout entier naturel "+M("n")+", "+M("u_{n+1} = "+as+"\\,u_n "+(b<0?"- "+N(-b):"+ "+N(b)))+". On admet qu'elle converge vers un réel "+M("\\ell")+". Que vaut "+M("\\ell")+" ?",l,
"Si "+M("u_n \\to \\ell")+", alors "+M("u_{n+1} \\to \\ell")+" aussi, et la relation donne "+M("\\ell = "+as+"\\,\\ell "+(b<0?"- "+N(-b):"+ "+N(b)))+", soit "+M(N(r6(1-a))+"\\,\\ell = "+N(b))+", donc "+M("\\ell = "+N(l))+".","point-fixe-ag",
[GR("Équation vérifiée par "+M("\\ell")+" : "+M("\\ell = "+as+"\\,\\ell "+(b<0?"- "+N(-b):"+ "+N(b)))+". Que vaut "+M("(1 - "+as+")\\,\\ell")+" ?",b,M(N(b))+"."),GR(M("\\ell")+" ?",l,M(N(l))+".")],
[{e:u0,m:"La limite ne dépend pas du premier terme : on résout ℓ = aℓ + b."},{e:b,m:"On divise encore par 1 − a."}]),{shownOk:true});};
const monoQcm=()=>{const t=ri(0,2),m=pk([1,-1])*ri(2,9);
const D=[["croissante et majorée par "+M(N(m)),1],["décroissante et minorée par "+M(N(m)),2],["croissante et non majorée",3]][t];
const O=[opt(t===0,"Elle converge vers une limite "+M("\\ell \\leqslant "+N(m))+".",t===1?"Décroissante minorée : la limite est supérieure ou égale au minorant.":"Une suite non majorée ne peut pas converger."),
opt(t===1,"Elle converge vers une limite "+M("\\ell \\geqslant "+N(m))+".",t===0?"Croissante majorée : la limite est inférieure ou égale au majorant.":"Une suite non majorée ne peut pas converger."),
opt(t===2,"Elle tend vers "+M("+\\infty")+".",t===2?"":"Une suite monotone et bornée de ce côté converge (théorème de convergence monotone)."),
opt(false,"Elle converge forcément vers "+M(t===2?"0":N(m))+".",t===2?"Croissante non majorée : elle dépasse tout réel.":"Le majorant (ou minorant) n'est pas forcément la limite : il y en a une infinité.")];
return choose("Une suite "+M("(u_n)")+" est "+D[0]+". Que peut-on affirmer ?",sh(O),
t===2?"Une suite croissante non majorée tend vers "+M("+\\infty")+".":"Théorème de convergence monotone : une suite "+(t===0?"croissante majorée":"décroissante minorée")+" converge, et sa limite est "+(t===0?"inférieure":"supérieure")+" ou égale à tout "+(t===0?"majorant":"minorant")+" (mais pas forcément égale).",
["convergence-monotone-maj","convergence-monotone-min","croissante-non-majoree"][t],
[GR("La suite est-elle "+(t===1?"minorée":"majorée")+" ? Tape 1 pour oui, 2 pour non.",t===2?2:1,t===2?"Non.":"Oui.")]);};
plus("suitelim",1,[rt(agLim),rt(monoQcm)],["Limite d'une suite arithmético-géométrique ; théorème de convergence monotone",["point-fixe-ag","convergence-monotone-maj","convergence-monotone-min","croissante-non-majoree"]]);

const linVA=()=>{const t=ri(0,2),a=pk([2,3,4,5,-2,-3]),b=pk([1,-1])*ri(2,15),E=pk([1,-1])*ri(2,12),Vx=ri(2,9),sx=ri(2,6);
const C=pk([["le gain (en euros) d'un joueur à un jeu de hasard","Y = "+a+"X "+(b<0?"- "+-b:"+ "+b)],["le nombre de points marqués à un quiz","Y = "+a+"X "+(b<0?"- "+-b:"+ "+b)],["la température relevée (en °C) par un capteur","Y = "+a+"X "+(b<0?"- "+-b:"+ "+b)]]);
if(t===0)return V("Une variable aléatoire "+M("X")+" modélise "+C[0]+", avec "+M("E(X) = "+N(E))+". On pose "+M(C[1])+". Calcule "+M("E(Y)")+".",a*E+b,
"Linéarité de l'espérance : "+M("E(aX + b) = aE(X) + b = "+a+" \\times "+(E<0?"("+E+")":E)+" "+(b<0?"- "+-b:"+ "+b)+" = "+N(a*E+b))+".","lineaire-esperance",
[GR(M("a \\times E(X)")+" ?",a*E,M(N(a*E))+"."),GR(M("E(Y)")+" ?",a*E+b,M(N(a*E+b))+".")],[{e:a*E,m:"N'oublie pas d'ajouter b."},{e:E+b,m:"L'espérance est aussi multipliée par a."}]);
if(t===1)return V("Une variable aléatoire "+M("X")+" modélise "+C[0]+", avec "+M("V(X) = "+Vx)+". On pose "+M(C[1])+". Calcule "+M("V(Y)")+".",a*a*Vx,
M("V(aX + b) = a^2 V(X)")+" : ajouter une constante ne change pas la dispersion. "+M("V(Y) = "+(a<0?"("+a+")":a)+"^2 \\times "+Vx+" = "+N(a*a*Vx))+".","lineaire-variance",
[GR("Effet de "+M(String(b))+" sur la variance ? Tape 0 si aucun.",0,"Aucun."),GR(M("a^2")+" ?",a*a,M(String(a*a))+"."),GR(M("V(Y)")+" ?",a*a*Vx,M(N(a*a*Vx))+".")],
[{e:a*Vx,m:"La variance est multipliée par a², pas par a."},{e:a*a*Vx+b,m:"Ajouter b ne change pas la variance."},{e:a*Vx+b,m:"\\(V(a X + b) = a^2V(X)\\)."}]);
return V("Une variable aléatoire "+M("X")+" modélise "+C[0]+", avec un écart-type "+M("\\sigma(X) = "+sx)+". On pose "+M(C[1])+". Calcule "+M("\\sigma(Y)")+".",Math.abs(a)*sx,
M("\\sigma(aX + b) = |a|\\,\\sigma(X)")+" (racine de "+M("a^2V(X)")+") : "+M("\\sigma(Y) = "+Math.abs(a)+" \\times "+sx+" = "+Math.abs(a)*sx)+".","lineaire-ecart-type",
[GR("Valeur absolue de "+M("a")+" ?",Math.abs(a),M(String(Math.abs(a)))+"."),GR(M("\\sigma(Y)")+" ?",Math.abs(a)*sx,M(String(Math.abs(a)*sx))+".")],
[{e:a*a*sx,m:"C'est la variance qui est multipliée par a² ; l'écart-type, par |a|."},{e:a*sx,m:"Un écart-type est positif : |a|."},{e:Math.abs(a)*sx+b,m:"b ne change pas la dispersion."}]);};
plus("sommeva",1,[rt(linVA)],["Linéarité : E(aX + b), V(aX + b), σ(aX + b)",["lineaire-esperance","lineaire-variance","lineaire-ecart-type"]]);

const varFp=()=>{const a=pk([1,-1])*ri(1,5),k=pk([2,3,5,-2,-3]),ex=pk(["\\mathrm{e}^{x}","\\mathrm{e}^{-x}","\\mathrm{e}^{2x}"]),I1="]-\\infty \\,;\\, "+a+"]",I2="["+a+" \\,;\\, +\\infty[";
const ok=k>0?I2:I1;
return choose("Une fonction "+M("f")+" est dérivable sur "+M("\\mathbb{R}")+", avec "+M("f'(x) = "+k+"(x "+sg(-a)+")\\,"+ex)+". Sur quel intervalle "+M("f")+" est-elle croissante ?",
sh([opt(true,M(ok)),opt(false,M(k>0?I1:I2),"Regarde le signe de "+k+"(x − a) : l'exponentielle est toujours positive."),opt(false,M("["+-a+" \\,;\\, +\\infty[")),opt(false,M("\\mathbb{R}"),"f' change de signe en "+a+".")]),
"Une exponentielle est strictement positive : "+M("f'(x)")+" a le signe de "+M(k+"(x "+sg(-a)+")")+", positif pour "+M("x "+(k>0?"\\geqslant":"\\leqslant")+" "+a)+". Donc "+M("f")+" est croissante sur "+M(ok)+".","variation-fprime-exp",
[GR("Valeur de x où f' s'annule ?",a,M(String(a))+"."),GR("Signe de "+M(ex)+" : tape 1 pour toujours positif, 2 sinon.",1,"Toujours strictement positif.")]);};
const extFp=()=>{const a=ri(-6,2),b=a+ri(2,6),k=pk([1,1,2,3,-1,-2]),mx=R.rand()<0.5;if(a===0||b===0||Math.abs(a)===1&&Math.abs(b)===1)return null;
const ans=k>0?(mx?a:b):(mx?b:a);
return Object.assign(V("Une fonction "+M("f")+" est dérivable sur "+M("\\mathbb{R}")+", avec "+M("f'(x) = "+(k===1?"":k===-1?"-":k)+"(x "+sg(-a)+")(x "+sg(-b)+")")+". En quelle abscisse "+M("f")+" admet-elle un "+(mx?"maximum":"minimum")+" local ?",ans,
M("f'")+" est un trinôme de racines "+M(a+"")+" et "+M(b+"")+", du signe de son coefficient dominant ("+M(String(k))+") à l'extérieur des racines. "+(k>0?"f croît, décroît, puis croît : maximum local en "+M(String(a))+", minimum local en "+M(String(b)):"f décroît, croît, puis décroît : minimum local en "+M(String(a))+", maximum local en "+M(String(b)))+". Réponse : "+M(String(ans))+".","extremum-fprime",
[GR("Plus petite racine de f' ?",a,M(String(a))+"."),GR("Signe de f' entre les racines : tape 1 pour positif, 2 pour négatif.",k>0?2:1,k>0?"Négatif (signe contraire du coefficient de x²).":"Positif (signe contraire du coefficient de x²).")],
[{e:ans===a?b:a,m:"Dresse le tableau de signes de f' : un maximum est là où f' passe de + à −."}]),{shownOk:true});};
plus("etudefct",1,[rt(varFp),rt(extFp)],["Variations et extremums lus sur f' factorisée",["variation-fprime-exp","extremum-fprime"]]);

const natUV=()=>{const t=ri(0,2),u=[ri(-4,4),ri(-4,4),ri(-4,4)];if(u.filter((x)=>x===0).length>1)return null;let v;
if(t===0){const k=pk([2,3,-2,-1]);v=u.map((x)=>k*x);}
else if(t===1){for(let i=0;i<40&&!v;i++){const w=[ri(-5,5),ri(-5,5),ri(-5,5)];if(dot3(u,w)===0&&w.filter((x)=>x===0).length<2&&!colin3(u,w))v=w;}if(!v)return null;}
else{for(let i=0;i<40&&!v;i++){const w=[ri(-5,5),ri(-5,5),ri(-5,5)];if(dot3(u,w)!==0&&!colin3(u,w)&&w.filter((x)=>x===0).length<2)v=w;}if(!v)return null;}
const ps=dot3(u,v);
return choose("Dans un repère orthonormé de l'espace, "+M("\\vec{u}"+V3c(u))+" et "+M("\\vec{v}"+V3c(v))+". Les vecteurs "+M("\\vec{u}")+" et "+M("\\vec{v}")+" sont :",
[opt(t===0,"colinéaires","Cherche un réel k tel que v = k·u : les rapports des coordonnées doivent être égaux."),opt(t===1,"orthogonaux","Calcule le produit scalaire : il vaut "+ps+"."),opt(t===2,"ni colinéaires ni orthogonaux")],
"Produit scalaire : "+M("\\vec{u}\\cdot\\vec{v} = "+ps)+(t===0?" ; et "+M("\\vec{v} = "+(v[0]/ u[0]||v[1]/ u[1]||v[2]/ u[2])+"\\,\\vec{u}")+" : colinéaires.":t===1?" : orthogonaux (et non colinéaires, les coordonnées ne sont pas proportionnelles).":" ≠ 0, et les coordonnées ne sont pas proportionnelles : ni l'un ni l'autre."),"nature-uv",
[GR("Produit scalaire "+M("\\vec{u}\\cdot\\vec{v}")+" ?",ps,M(String(ps))+".")]);};
plus("pscal3d",1,[rt(natUV)],["Reconnaître deux vecteurs orthogonaux ou colinéaires",["nature-uv"]]);

const repP=(A,u)=>{const c=(a,k)=>(a===0?(k<0?"-":"")+(Math.abs(k)===1?"":Math.abs(k)):a+(k<0?" - ":" + ")+(Math.abs(k)===1?"":Math.abs(k)))+"t";
return"\\begin{cases} x = "+c(A[0],u[0])+" \\\\ y = "+c(A[1],u[1])+" \\\\ z = "+c(A[2],u[2])+" \\end{cases}";};
const dirPts=()=>{const A=[ri(-4,4),ri(-4,4),ri(-4,4)],u=[pk([1,2,3,-1,-2]),pk([1,2,-1,-3,2]),pk([1,3,-2,-1,2])],t=pk([2,-1,3,-2]),P=add3(A,u,t);
const w1=P.slice(),i1=ri(0,2);w1[i1]+=pk([1,-1]);const w2=add3(A,u,t).map((x,i)=>(i===(i1+1)%3?x+2:x));const w3=A.map((x,i)=>x+(i===0?u[1]:i===1?u[0]:u[2])*t);
if(colin3(add3(w3,A,-1),u)||[w1,w2,w3].some((w)=>w.join()===P.join()))return null;
return choose("La droite "+M("d")+" a pour représentation paramétrique "+M(repP(A,u))+" "+M("(t \\in \\mathbb{R})")+". Lequel de ces points appartient à "+M("d")+" ?",
sh([opt(true,M(P3(P))),opt(false,M(P3(w1)),"Une seule valeur de t doit convenir pour les trois coordonnées."),opt(false,M(P3(w2)),"Vérifie la troisième équation avec le t trouvé."),opt(false,M(P3(w3)),"Chaque coordonnée a son propre coefficient de t.")]),
"Avec "+M("t = "+t)+" : "+M("x = "+P[0]+",\\ y = "+P[1]+",\\ z = "+P[2])+". Pour les autres points, la valeur de t tirée de la première équation ne convient pas aux deux autres.","point-appartient",
[GR("Pour le point qui convient, valeur de "+M("t")+" ?",t,M("t = "+t)+".")]);};
const dirVec=()=>{const A=[ri(-4,4),ri(-4,4),ri(-4,4)],u=[pk([1,2,3,-1,-2]),pk([1,2,-1,-3,2]),pk([1,3,-2,-1,2])],k=pk([-1,2,-2]);if(colin3(A,u)||A.every((x)=>x===0))return null;
const ku=u.map((x)=>k*x),sw=[u[1],u[0],u[2]];if(colin3(sw,u))return null;
return choose("La droite "+M("d")+" a pour représentation paramétrique "+M(repP(A,u))+" "+M("(t \\in \\mathbb{R})")+". Lequel de ces vecteurs est un vecteur directeur de "+M("d")+" ?",
sh([opt(true,M("\\vec{w}"+V3c(ku))),opt(false,M("\\vec{w}"+V3c(A)),"Ce sont les coordonnées d'un point de \\(d\\) \\((t = 0)\\), pas d'un vecteur directeur."),opt(false,M("\\vec{w}"+V3c(sw)),"L'ordre des coordonnées compte."),opt(false,M("\\vec{w}"+V3c(add3(A,u,1))),"C'est le point obtenu pour \\(t = 1\\).")]),
"Les coefficients de "+M("t")+" donnent un vecteur directeur "+M("\\vec{u}"+V3c(u))+" ; tout vecteur colinéaire non nul convient : "+M(V3c(ku)+" = "+k+"\\,\\vec{u}")+".","vecteur-directeur-qcm",
[GP("Vecteur directeur lu sur les coefficients de t (« a ; b ; c ») ?",u,M(V3c(u))+".")]);};
plus("droite3d",1,[rt(dirPts),rt(dirVec)],["Lire une représentation paramétrique (point, vecteur directeur)",["point-appartient","vecteur-directeur-qcm"]]);

const aireSig=()=>{const a=ri(-3,2),b=a+ri(2,5),I=ri(3,14),neg=R.rand()<0.6;
return choose("Une fonction "+M("f")+" est continue et "+(neg?"négative":"positive")+" sur "+M("["+a+" \\,;\\, "+b+"]")+", et "+M("\\int_{"+a+"}^{"+b+"} f(x)\\,\\mathrm{d}x = "+(neg?-I:I))+". Quelle est l'aire, en unités d'aire, du domaine compris entre la courbe, l'axe des abscisses et les droites "+M("x = "+a)+" et "+M("x = "+b)+" ?",
sh([opt(true,M(I+"\\ \\text{u.a.}")),opt(false,M(-I+"\\ \\text{u.a.}"),"Une aire est positive."),opt(false,M(I*(b-a)+"\\ \\text{u.a.}"),"L'intégrale donne déjà l'aire (au signe près) : on ne multiplie pas par la longueur."),opt(false,M(Number.isInteger(I/(b-a))?I/(b-a)+"\\ \\text{u.a.}":"\\frac{"+I+"}{"+(b-a)+"}\\ \\text{u.a.}"),"Ça, c'est la valeur moyenne de |f|.")]),
neg?"f est négative : l'aire vaut "+M("-\\int_{"+a+"}^{"+b+"} f(x)\\,\\mathrm{d}x = "+I)+" u.a.":"f est positive : l'aire est égale à l'intégrale, "+M(String(I))+" u.a.",neg?"aire-signe-negative":"aire-signe-positive",
[GR("Une aire peut-elle être négative ? Tape 1 pour oui, 2 pour non.",2,"Non.")]);};
plus("aireint",1,[rt(aireSig)],["Aire toujours positive : signe de la fonction",["aire-signe-negative","aire-signe-positive"]]);

const decomp=()=>{const a=pk([2,3,5,-2]),b=pk([1,-1])*ri(1,7),t=ri(0,2),g=a+"x"+sg(b);
const F=[["\\sqrt{"+g+"}","\\sqrt{x}","racine"],["\\mathrm{e}^{"+g+"}","\\mathrm{e}^{x}","exp"],["("+g+")^{3}","x^{3}","cube"]][t];
const W=[["\\sqrt{x}","x^{3}","\\mathrm{e}^{x}"],["\\mathrm{e}^{x}","\\sqrt{x}","x^{3}"],["x^{3}","\\sqrt{x}","\\mathrm{e}^{x}"]][t];
return choose("On écrit "+M("h(x) = "+F[0])+" sous la forme "+M("h = f \\circ g")+", avec "+M("g(x) = "+g)+". Quelle est la fonction "+M("f")+" ?",
sh([opt(true,M("f(x) = "+F[1])),opt(false,M("f(x) = "+W[1]),"f est la fonction appliquée en dernier."),opt(false,M("f(x) = "+W[2]),"f est la fonction appliquée en dernier."),opt(false,M("f(x) = "+g),"Ça, c'est g, la fonction appliquée en premier.")]),
M("h(x) = f(g(x))")+" : on calcule d'abord "+M("g(x) = "+g)+", puis on applique "+M("f")+" au résultat, donc "+M("f(x) = "+F[1])+".","decomposer-"+F[2],
[GR("Quelle fonction applique-t-on en premier ? Tape 1 pour g, 2 pour f.",1,"g : on calcule d'abord "+M(g)+".")]);};
plus("compo",1,[rt(decomp)],["Composer : reconnaître f et g dans h = f ∘ g",["decomposer-racine","decomposer-exp","decomposer-cube"]]);
const crComp=()=>{const n=pk([2,3,4]),k=pk([2,3,5]),L=[["\\frac{\\mathrm{e}^{x}}{x^{"+n+"}}","+\\infty","x \\to +\\infty","exp-sur-puissance"],["x^{"+n+"}\\,\\mathrm{e}^{-x}","0","x \\to +\\infty","puissance-exp-moins"],["\\frac{\\ln x}{x^{"+n+"}}","0","x \\to +\\infty","ln-sur-puissance"],["x\\ln x","0","x \\to 0^{+}","x-ln-zero"],["\\frac{"+k+"x}{\\mathrm{e}^{x}}","0","x \\to +\\infty","x-sur-exp"]],[f,v,w,c]=pk(L);
return choose("Que vaut "+M("\\lim\\limits_{"+w+"} "+f)+" ?",sh([opt(v==="0",M("0"),"Ici l'exponentielle est au numérateur : elle l'emporte, la limite est +∞."),opt(v==="+\\infty",M("+\\infty"),"Le terme qui l'emporte (exponentielle, ou puissance de x face à ln) est au dénominateur : la limite est 0."),opt(false,M("1"),"Les deux termes ne « s'équilibrent » pas : l'un l'emporte."),opt(false,M("-\\infty"),"L'un des termes l'emporte : la limite est 0 ou +∞.")]),
"Croissances comparées : "+(c==="exp-sur-puissance"?M("\\frac{\\mathrm{e}^{x}}{x^{n}} \\to +\\infty")+" (l'exponentielle l'emporte sur toute puissance).":c==="ln-sur-puissance"?M("\\frac{\\ln x}{x^{n}} \\to 0")+" (toute puissance de x l'emporte sur ln).":c==="x-ln-zero"?M("x\\ln x \\to 0")+" quand "+M("x \\to 0^{+}")+".":M("x^{n}\\mathrm{e}^{-x} = \\frac{x^{n}}{\\mathrm{e}^{x}} \\to 0")+" (l'exponentielle l'emporte)."),"croissance-comparee-"+c,
[GR("Est-ce une forme indéterminée ? Tape 1 pour oui, 2 pour non.",1,"Oui : on conclut avec les croissances comparées.")]);};
plus("limitinf",1,[rt(crComp)],["Croissances comparées : limite à l'infini (QCM)",["croissance-comparee-exp-sur-puissance","croissance-comparee-puissance-exp-moins","croissance-comparee-ln-sur-puissance","croissance-comparee-x-ln-zero","croissance-comparee-x-sur-exp"]]);
const derEU=()=>{const t=ri(0,1),a=pk([2,3,-2,4]),b=pk([1,-1])*ri(1,7),c=ri(1,9);
if(t===0)return QX("Calcule la dérivée de "+M("f(x) = \\mathrm{e}^{"+a+"x^2"+sg(b)+"}")+" (tape « exp(…) »).",(2*a)+"*x*exp("+a+"*x^2"+(b<0?"-"+-b:"+"+b)+")",
M("(\\mathrm{e}^{u})' = u'\\mathrm{e}^{u}")+" avec "+M("u(x) = "+a+"x^2"+sg(b))+", "+M("u'(x) = "+2*a+"x")+" : "+M("f'(x) = "+2*a+"x\\,\\mathrm{e}^{"+a+"x^2"+sg(b)+"}")+".",
{ctx:"derivee-exp-u",guide:[GR(M("u'(x)")+" : coefficient de "+M("x")+" ?",2*a,M(2*a+"x")+".")],traps:[{e:"exp("+a+"*x^2"+(b<0?"-"+-b:"+"+b)+")",m:"On multiplie par u'."},{e:(2*a)+"*x*exp("+(2*a)+"*x)",m:"L'exposant ne change pas : on garde e^u."}]});
return QX("Calcule la dérivée de "+M("f(x) = \\ln(x^2 + "+c+")")+" sur "+M("\\mathbb{R}")+".","2*x/(x^2+"+c+")",
M("(\\ln u)' = \\frac{u'}{u}")+" avec "+M("u(x) = x^2 + "+c+" > 0")+", "+M("u'(x) = 2x")+" : "+M("f'(x) = \\frac{2x}{x^2 + "+c+"}")+".",
{ctx:"derivee-ln-u",guide:[GR(M("u'(x)")+" : coefficient de "+M("x")+" ?",2,M("2x")+".")],traps:[{e:"1/(x^2+"+c+")",m:"(ln u)' = u'/u : multiplie par u'."},{e:"1/(2*x)",m:"C'est u'/u, pas 1/u'."}]});};
plus("derivcomp",2,[rt(derEU)],["Dériver e^u et ln u",["derivee-exp-u","derivee-ln-u"]]);
Object.assign(FRCH12,{agLim,monoQcm,linVA,varFp,extFp,natUV,repP,dirPts,dirVec,aireSig,decomp,crComp,derEU});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

