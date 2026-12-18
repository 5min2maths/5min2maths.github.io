
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3,plus,rt,opt,mon,poly,pX,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));

const redSom=()=>{const a1=pk([2,3,4,5,-2]),a2=pk([-1,1,-3,2]),b1=pk([1,-1])*ri(2,8),b2=pk([1,-1])*ri(2,9),c1=pk([1,-1])*ri(2,9),c2=pk([1,-1])*ri(2,9);
const A=a1+a2,B=b1+b2,C=c1+c2;if(A===0||B===0||C===0||Math.abs(A)===1&&Math.abs(B)===1)return null;
const ex=poly(a1,b1,c1)+mon(a2,2)+mon(b2,1)+mon(c2,0);
return QX("Réduis l'expression "+M("A = "+ex)+".",pX(A,B,C),"On regroupe les termes de même degré : "+M("x^2")+" : "+M(N(a1)+sg(a2)+" = "+N(A))+" ; "+M("x")+" : "+M(N(b1)+sg(b2)+" = "+N(B))+" ; constantes : "+M(N(c1)+sg(c2)+" = "+N(C))+". "+M("A = "+poly(A,B,C))+".",
{ctx:"reduire-somme",guide:[GR("Coefficient de "+M("x^2")+" ?",A,M(N(A))+"."),GR("Coefficient de "+M("x")+" ?",B,M(N(B))+"."),GR("Terme constant ?",C,M(N(C))+".")],
traps:[{e:pX(a1+a2,b1-b2,C),m:"Garde le signe placé devant chaque terme."},{e:pX(0,A+B,C),m:"On n'additionne pas des x² et des x : ce ne sont pas des termes semblables."}]});};
const supMoins=()=>{const a=pk([2,3,4,5]),b=pk([1,-1])*ri(2,9),k=pk([2,3,4,-2]),d=pk([1,-1])*ri(2,7),c=ri(2,12);
const B=-a+k,C=c-b+k*d;if(B===0||C===0||Math.abs(B)===1&&Math.abs(C)===1)return null;
return QX("Développe et réduis "+M("B = "+c+" - ("+a+"x"+sg(b)+") "+(k<0?"- "+-k:"+ "+k)+"(x"+sg(d)+")")+".",pX(0,B,C),
"Un signe « − » devant une parenthèse change tous les signes : "+M("-("+a+"x"+sg(b)+") = -"+a+"x"+sg(-b))+" ; "+M((k<0?"-"+-k:k)+"(x"+sg(d)+") = "+poly(0,k,k*d))+". "+M("B = "+poly(0,B,C))+".",
{ctx:"parenthese-moins",guide:[GR("Coefficient de "+M("x")+" ?",B,M(N(-a)+sg(k)+" = "+N(B))+"."),GR("Terme constant ?",C,M(N(c)+sg(-b)+sg(k*d)+" = "+N(C))+".")],
traps:[{e:pX(0,B,c+b+k*d),m:"Le signe « − » change aussi le signe du deuxième terme de la parenthèse."},{e:pX(0,-a+k,c-b+d),m:"Multiplie chaque terme de la parenthèse par "+k+"."}]});};
const valExpr=()=>{const a=pk([2,3,-2,4]),b=pk([1,-1])*ri(2,7),c=pk([1,-1])*ri(1,9),x=pk([-2,-3,-4,-1]),v=a*x*x+b*x+c;if(Math.abs(v)<2||v===c||x===-1&&Math.abs(b)===1)return null;
return V("Calcule la valeur de "+M(poly(a,b,c))+" pour "+M("x = "+x)+".",v,
"On remplace "+M("x")+" par "+M("("+x+")")+", avec des parenthèses : "+M(N(a)+" \\times ("+x+")^2"+(b<0?" - "+-b:" + "+b)+" \\times ("+x+")"+sg(c))+" "+M("= "+N(a*x*x)+sg(b*x)+sg(c)+" = "+N(v))+".","valeur-x-negatif",
[GR(M("("+x+")^2")+" ?",x*x,M(String(x*x))+" (un carré est positif)."),GR(M(N(a)+" \\times ("+x+")^2")+" ?",a*x*x,M(N(a*x*x))+"."),GR("Valeur de l'expression ?",v,M(N(v))+".")],
[{e:-a*x*x+b*x+c,m:"("+x+")² est positif : le carré porte aussi sur le signe −."},{e:a*x*x-b*x+c,m:"Attention au produit de deux nombres négatifs."}]);};
plus("distrib",1,[rt(redSom),rt(supMoins),rt(valExpr)],["Réduire, supprimer des parenthèses, calculer une valeur",["reduire-somme","parenthese-moins","valeur-x-negatif"]]);

const arbreLu=()=>{const p=pk([0.2,0.3,0.4,0.6,0.7,0.35,0.45]),q=pk([0.1,0.15,0.25,0.8,0.65,0.9]),r=pk([0.05,0.12,0.3,0.55,0.75]);if(q===r)return null;
const C=pk([["A","B","un client achète l'abonnement A","il est satisfait (événement B)"],["M","T","un patient est malade (M)","son test est positif (T)"],["F","R","une pièce vient de l'usine F","elle est défectueuse (événement R)"]]),[A,B]=C,t=ri(0,2);
const ask=[["P_{"+A+"}("+B+")",q,"la probabilité portée par la branche de "+M(A)+" vers "+M(B)],["P("+A+" \\cap "+B+")",r6(p*q),"le produit des probabilités le long du chemin "+M(A)+" puis "+M(B)],["P_{\\overline{"+A+"}}("+B+")",r,"la probabilité portée par la branche de "+M("\\overline{"+A+"}")+" vers "+M(B)]][t];
return choose("Dans un arbre pondéré, la première branche porte "+M("P("+A+") = "+N(p))+" ; de "+M(A)+" vers "+M(B)+" la branche porte "+M(N(q))+" ; de "+M("\\overline{"+A+"}")+" vers "+M(B)+", "+M(N(r))+". Que vaut "+M(ask[0])+" ?",
sh([opt(true,M(N(ask[1]))),...[q,r6(p*q),r,r6(1-q),r6(p+q)].filter((v,i,L)=>v!==ask[1]&&L.indexOf(v)===i&&v>0&&v<1).slice(0,3).map((v)=>opt(false,M(N(v)),v===r6(p*q)?"Ça, c'est P(A ∩ B) : le produit le long du chemin.":v===q?"Ça, c'est "+M("P_A(B)")+", la probabilité sur la branche, sachant A.":v===r6(1-q)?"C'est la probabilité de l'événement contraire.":"Relis où se trouve chaque probabilité sur l'arbre."))]),
M(ask[0])+" est "+ask[2]+" : "+M(ask[0]+" = "+N(ask[1]))+".",["arbre-conditionnelle","arbre-intersection","arbre-contraire-conditionnelle"][t],
[GR("Une probabilité inscrite sur une branche de deuxième niveau est-elle conditionnelle ? Tape 1 pour oui, 2 pour non.",1,"Oui : elle est conditionnée par l'événement d'où part la branche.")]);};
plus("probcond",1,[rt(arbreLu)],["Lire un arbre pondéré : P_A(B), P(A ∩ B)",["arbre-conditionnelle","arbre-intersection","arbre-contraire-conditionnelle"]]);

const derQcm=()=>{const a=pk([2,3,4,-2,5]),b=pk([1,-1])*ri(2,9),c=pk([1,-1])*ri(2,9),k=pk([2,3,5,-3]),t=ri(0,1);
const f=t===0?poly(a,b,c)+" "+(k<0?"- "+-k:"+ "+k)+"\\sqrt{x}":poly(a,b,c)+" "+(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{x}";
const good=poly(0,2*a,b)+" "+(t===0?(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{2\\sqrt{x}}":(k<0?"+ ":"- ")+"\\frac{"+Math.abs(k)+"}{x^2}");
const w1=poly(0,2*a,b)+" "+(t===0?(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{\\sqrt{x}}":(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{x^2}");
const w2=poly(0,2*a,b+c)+" "+(t===0?(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{2\\sqrt{x}}":(k<0?"+ ":"- ")+"\\frac{"+Math.abs(k)+"}{x^2}");
const w3=poly(0,a,b)+" "+(t===0?(k<0?"- ":"+ ")+"\\frac{"+Math.abs(k)+"}{2\\sqrt{x}}":(k<0?"+ ":"- ")+"\\frac{"+Math.abs(k)+"}{x^2}");
return choose("Soit "+M("f(x) = "+f)+" sur "+M("]0 \\,;\\, +\\infty[")+". Quelle est l'expression de "+M("f'(x)")+" ?",
sh([opt(true,M(good)),opt(false,M(w1),t===0?"La dérivée de \\(\\sqrt{x}\\) est \\(\\frac{1}{2\\sqrt{x}}\\).":"La dérivée de 1/x est −1/x² : attention au signe."),opt(false,M(w2),"La dérivée d'une constante est nulle."),opt(false,M(w3),"La dérivée de \\(x^2\\) est \\(2x\\).")]),
"On dérive terme à terme : "+M("(x^2)' = 2x")+", "+M("(x)' = 1")+", constante → 0, "+(t===0?M("(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}"):M("\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}"))+". "+M("f'(x) = "+good)+".",t===0?"derivee-qcm-racine":"derivee-qcm-inverse",
[GR("Coefficient de "+M("x")+" dans "+M("f'(x)")+" ?",2*a,M(String(2*a))+".")]);};
plus("derivregles",1,[rt(derQcm)],["Reconnaître la dérivée d'une somme de fonctions usuelles",["derivee-qcm-racine","derivee-qcm-inverse"]]);

const tauxH=()=>{const a=pk([1,2,3,-1]),b=pk([0,1,-2,3]),x0=pk([1,2,3,-1,-2]),h=pk([0.1,0.01,0.5]);const f=(x)=>a*x*x+b*x,tx=r6((f(x0+h)-f(x0))/ h);
if(Math.abs(tx)<0.5||Math.abs(2*a*x0+b)<2)return null;
return Object.assign(V("Soit "+M("f(x) = "+poly(a,b,0))+". Calcule le taux de variation "+M("\\frac{f("+N(x0)+" + h) - f("+N(x0)+")}{h}")+" pour "+M("h = "+N(h))+".",tx,
M("f("+N(x0)+") = "+N(f(x0)))+", "+M("f("+N(r6(x0+h))+") = "+N(r6(f(x0+h))))+". Taux : "+M("\\frac{"+N(r6(f(x0+h)))+sg(-f(x0))+"}{"+N(h)+"} = "+N(tx))+". Quand "+M("h")+" tend vers 0, il tend vers "+M("f'("+N(x0)+") = "+N(2*a*x0+b))+".","taux-h",
[GR(M("f("+N(x0)+")")+" ?",f(x0),M(N(f(x0)))+"."),GR(M("f("+N(r6(x0+h))+")")+" ?",r6(f(x0+h)),M(N(r6(f(x0+h))))+"."),GR("Taux ?",tx,M(N(tx))+".")],
[{e:2*a*x0+b,m:"C'est la limite quand h tend vers 0 ; ici h vaut "+String(h).replace(".",",")+"."},{e:r6(f(x0+h)-f(x0)),m:"Divise encore par h."}]),{shownOk:true});};
plus("nbderive",1,[rt(tauxH)],["Quotient (f(a + h) − f(a))/h pour un petit h",["taux-h"]]);

const tanQcm=()=>{const a=pk([1,2,3,-1,-2]),fa=pk([1,-1])*ri(2,9),d=pk([1,-1])*ri(2,6),b=fa-d*a;if(b===0||d===fa)return null;
const eq=(m,p)=>"y = "+poly(0,m,p);
return choose("Une fonction "+M("f")+" vérifie "+M("f("+a+") = "+fa)+" et "+M("f'("+a+") = "+d)+". Quelle est l'équation de la tangente à sa courbe au point d'abscisse "+M(String(a))+" ?",
sh([opt(true,M(eq(d,b))),opt(false,M(eq(fa,d-fa*a===0?1:d-fa*a)),"Le coefficient directeur est \\(f'(a)\\), pas \\(f(a)\\)."),opt(false,M(eq(d,fa)),"y = f'(a)(x − a) + f(a) : il faut développer (x − a)."),opt(false,M(eq(d,fa+d*a)),"Attention au signe : (x − a), pas (x + a).")]),
M("y = f'(a)(x - a) + f(a) = "+d+"(x "+sg(-a)+")"+sg(fa))+", soit "+M(eq(d,b))+".","tangente-qcm-formule",
[GR("Coefficient directeur de la tangente ?",d,M("f'("+a+") = "+d)+".")]);};
plus("tangente",1,[rt(tanQcm)],["Équation de la tangente avec f(a) et f'(a)",["tangente-qcm-formule"]]);
const natUV2=()=>{const t=ri(0,2),u=[pk([1,-1])*ri(1,6),pk([1,-1])*ri(1,6)];let v;
if(t===0){const k=pk([2,3,-2,-3]);v=[k*u[0],k*u[1]];}else if(t===1){const k=pk([1,2,-1,-2]);v=[-k*u[1],k*u[0]];}else{v=[u[0]+pk([1,2]),u[1]-pk([1,3])];if(u[0]*v[0]+u[1]*v[1]===0||u[0]*v[1]-u[1]*v[0]===0)return null;}
const ps=u[0]*v[0]+u[1]*v[1],det=u[0]*v[1]-u[1]*v[0];
return choose("Dans un repère orthonormé du plan, "+M("\\vec{u}\\begin{pmatrix} "+u[0]+" \\\\ "+u[1]+" \\end{pmatrix}")+" et "+M("\\vec{v}\\begin{pmatrix} "+v[0]+" \\\\ "+v[1]+" \\end{pmatrix}")+". Les vecteurs "+M("\\vec{u}")+" et "+M("\\vec{v}")+" sont :",
[opt(t===0,"colinéaires","Le déterminant vaut "+det+" : il n'est pas nul."),opt(t===1,"orthogonaux","Le produit scalaire vaut "+ps+" : il n'est pas nul."),opt(t===2,"ni colinéaires ni orthogonaux")],
"Produit scalaire "+M("xx' + yy' = "+ps)+" ; déterminant "+M("xy' - yx' = "+det)+". "+(t===0?"Déterminant nul : colinéaires.":t===1?"Produit scalaire nul : orthogonaux.":"Aucun des deux n'est nul : ni l'un ni l'autre."),"nature-uv-plan",
[GR("Produit scalaire "+M("\\vec{u}\\cdot\\vec{v}")+" ?",ps,M(String(ps))+".")]);};
plus("pscal",1,[rt(natUV2)],["Reconnaître deux vecteurs orthogonaux ou colinéaires",["nature-uv-plan"]]);
Object.assign(FRCH11,{redSom,supMoins,valExpr,arbreLu,derQcm,tauxH,tanQcm,natUV2});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

