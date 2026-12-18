
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,GX12,plus,opt,PL,cf,tabX,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));

const tviQcm=()=>{const a=ri(-3,1),b=a+ri(2,5),k=pk([0,0,ri(-5,5)]),same=R.rand()<0.35,p=k-ri(1,6),q=k+ri(1,6),[fa,fb]=same?(R.rand()<0.5?[k+ri(1,4),k+ri(1,5)]:[k-ri(1,4),k-ri(1,5)]):R.rand()<0.5?[p,q]:[q,p];
const eq="f(x) = "+N(k),opts=sh([opt(!same,"L'équation "+M(eq)+" admet au moins une solution dans "+M("["+N(a)+" \\,;\\, "+N(b)+"]")+".","Les valeurs "+PL(fa)+" et "+PL(fb)+" sont du même côté de "+PL(k)+" : le théorème ne s'applique pas."),
opt(false,"L'équation "+M(eq)+" admet exactement une solution dans "+M("["+N(a)+" \\,;\\, "+N(b)+"]")+".","Sans stricte monotonie, on ne sait pas s'il y a une seule solution."),
opt(false,"L'équation "+M(eq)+" n'a aucune solution dans "+M("["+N(a)+" \\,;\\, "+N(b)+"]")+".",same?"Le théorème ne permet pas de conclure qu'il n'y en a pas : une courbe continue peut descendre puis remonter.":PL(k)+" est entre f(a) et f(b) : il y a au moins une solution."),
opt(same,"On ne peut pas conclure avec le théorème des valeurs intermédiaires.","Ici "+PL(k)+" est compris entre f(a) et f(b) : le théorème s'applique.")]);
return choose("La fonction "+M("f")+" est continue sur "+M("["+N(a)+" \\,;\\, "+N(b)+"]")+", avec "+M("f("+N(a)+") = "+N(fa))+" et "+M("f("+N(b)+") = "+N(fb))+". Que peut-on affirmer ?",opts,
same?M(N(k))+" n'est pas compris entre "+M(N(fa))+" et "+M(N(fb))+" : le théorème des valeurs intermédiaires ne dit rien (il peut y avoir des solutions ou non).":"f est continue et "+M(N(k))+" est compris entre "+M(N(fa))+" et "+M(N(fb))+" : d'après le théorème des valeurs intermédiaires, l'équation a au moins une solution (une seule si f est en plus strictement monotone).",same?"tvi-qcm-rien":"tvi-qcm-au-moins",
[GR(M(N(k))+" est-il compris entre "+M("f("+N(a)+")")+" et "+M("f("+N(b)+")")+" ? Tape 1 pour oui, 2 pour non.",same?2:1,same?"Non.":"Oui.")]);};
const tviFams=[[(x)=>x**3+x,"x^3 + x",[3,4,5,6,7,9,11]],[(x)=>Math.exp(x)+x,"\\mathrm{e}^{x} + x",[2,3,4,5,6]],[(x)=>x**3+2*x,"x^3 + 2x",[4,5,7,8,10,13]]];
const solveInc=(f,c)=>{let lo=-5,hi=5;for(let i=0;i<80;i++){const m=(lo+hi)/ 2;if(f(m)<c)lo=m;else hi=m;}return(lo+hi)/ 2;};
const tviTable=()=>{const[f,tx,cs]=pk(tviFams),c=pk(cs),al=solveInc(f,c),m=Math.floor(al*10+1e-9)/ 10;if(Math.abs(al*10-Math.round(al*10))<0.08)return null;
const x0=r6(m-0.1*ri(1,3)),xs=[0,1,2,3,4,5].map((i)=>r6(x0+0.1*i)),ys=xs.map((x)=>r6(Math.round((f(x)-c)*100)/ 100));if(!xs.includes(r6(m))||!xs.includes(r6(m+0.1))||ys.some((y)=>y===0))return null;
return V("La fonction "+M("g(x) = "+tx+" - "+c)+" est continue et strictement croissante sur "+M("\\mathbb{R}")+" ; l'équation "+M("g(x) = 0")+" a une unique solution "+M("\\alpha")+". La calculatrice donne (valeurs arrondies au centième) : "+tabX(xs,ys,"g(x)")+" On a "+M("m < \\alpha < m + 0{,}1")+". Que vaut "+M("m")+" ?",r6(m),
M("g("+N(r6(m))+") \\approx "+N(ys[xs.indexOf(r6(m))])+" < 0")+" et "+M("g("+N(r6(m+0.1))+") \\approx "+N(ys[xs.indexOf(r6(m+0.1))])+" > 0")+" : g change de signe, donc "+M(N(r6(m))+" < \\alpha < "+N(r6(m+0.1)))+" (TVI, g strictement croissante).","tvi-tableau",
[GR("Dernière valeur de "+M("x")+" du tableau où "+M("g(x) < 0")+" ?",r6(m),M(N(r6(m)))+".")],[TR(r6(m+0.1),"C'est la borne de droite : α est juste avant, là où g change de signe."),TR(r6(m-0.1),"Regarde où g passe du négatif au positif.")]);};
const tviArr=()=>{const[f,tx,cs]=pk(tviFams),c=pk(cs),al=solveInc(f,c),fr=Math.abs(al*100-Math.floor(al*100)-0.5);if(fr<0.12)return null;
return VR("La fonction "+M("x \\mapsto "+tx)+" est continue et strictement croissante sur "+M("\\mathbb{R}")+". L'équation "+M(tx+" = "+c)+" admet une unique solution "+M("\\alpha")+". Par balayage ou dichotomie à la calculatrice, donne l'arrondi de "+M("\\alpha")+" au centième.",al,0.01,
"Fonction continue strictement croissante qui passe d'une valeur inférieure à "+c+" à une valeur supérieure : une seule solution. Balayage au pas de 0,01 : "+M("\\alpha \\approx "+N(Math.round(al*100)/ 100))+".","tvi-arrondi",
[GR("Entier "+M("n")+" tel que "+M("n < \\alpha < n + 1")+" ?",Math.floor(al),M(Math.floor(al))+"."),GR("Valeur au dixième par défaut ?",Math.floor(al*10)/ 10,M(N(Math.floor(al*10)/ 10))+".")],
[TR(r6(Math.floor(al*10)/ 10),"Au centième : deux chiffres après la virgule.")]);};
plus("tvi",1,[rt(tviQcm)],["Conclure avec le théorème des valeurs intermédiaires (QCM)",["tvi-qcm-au-moins","tvi-qcm-rien"]]);
plus("tvi",2,[rt(tviTable)],["Encadrer une solution à l'aide d'un tableau de valeurs",["tvi-tableau"]]);
plus("tvi",3,[rt(tviArr)],["Valeur approchée d'une solution (balayage, dichotomie)",["tvi-arrondi"]]);

const convSigne=()=>{const r=ri(-4,4),a=pk([1,2,3,6,-1,-2,-3,-6]),pos=a>0,I1="["+N(r)+" \\,;\\, +\\infty[",I2="]-\\infty \\,;\\, "+N(r)+"]";
return choose("Pour tout réel "+M("x")+", "+M("f''(x) = "+(a===1?"":a===-1?"-":N(a))+"(x"+sg(-r)+")")+". Quel est le plus grand intervalle sur lequel "+M("f")+" est convexe ?",sh([opt(true,M(pos?I1:I2)),opt(false,M(pos?I2:I1),"f est convexe là où f'' est positive : regarde le signe de "+PL(a)+"."),opt(false,M("\\mathbb{R}"),"f'' change de signe en "+PL(r)+"."),opt(false,M(r?"["+N(-r)+" \\,;\\, +\\infty[":"[1 \\,;\\, +\\infty["),"La convexité se lit sur le signe de f'' : cherche où elle s'annule.")]),
"f est convexe là où "+M("f'' \\geq 0")+" : "+M(N(a)+"(x"+sg(-r)+") \\geq 0")+" pour "+M(pos?"x \\geq "+N(r):"x \\leq "+N(r))+". f'' change de signe en "+M(N(r))+" : la courbe a un point d'inflexion d'abscisse "+M(N(r))+".","convexite-signe",
[GR("Valeur de "+M("x")+" où "+M("f''")+" s'annule ?",r,M(N(r))+".")]);};
const convIneg=()=>{const t=ri(0,3),a=ri(2,4);
const D=[["\\mathrm{e}^{x}","convexe","y = x + 1","\\mathrm{e}^{x} \\geq x + 1","\\mathrm{e}^{x} \\leq x + 1","\\mathrm{e}^{x} \\geq x + 2","tout réel "+M("x")],
["\\ln x","concave","y = x - 1","\\ln x \\leq x - 1","\\ln x \\geq x - 1","\\ln x \\leq x - 2","tout réel "+M("x > 0")],
["x^2","convexe","y = "+2*a+"x - "+a*a,"x^2 \\geq "+2*a+"x - "+a*a,"x^2 \\leq "+2*a+"x - "+a*a,"x^2 \\geq "+2*a+"x","tout réel "+M("x")],
["\\sqrt{x}","concave","y = \\frac{x + 1}{2}","\\sqrt{x} \\leq \\frac{x + 1}{2}","\\sqrt{x} \\geq \\frac{x + 1}{2}","\\sqrt{x} \\leq \\frac{x}{2}","tout réel "+M("x \\geq 0")]][t],at=t===2?a:t===0?0:1;
return choose("La fonction "+M("x \\mapsto "+D[0])+" est "+D[1]+" ; sa tangente au point d'abscisse "+M(at)+" a pour équation "+M(D[2])+". Quelle inégalité est vraie pour "+D[6]+" ?",sh([opt(true,M(D[3])),opt(false,M(D[4]),"Une fonction "+D[1]+" a sa courbe "+(D[1]==="convexe"?"au-dessus":"au-dessous")+" de ses tangentes."),opt(false,M(D[5]),"C'est la tangente elle-même qui sert de minorant ou de majorant.")]),
"Une fonction convexe a sa courbe au-dessus de ses tangentes, une fonction concave au-dessous : "+M(D[3])+" (égalité au point de contact).","inegalite-convexite-"+["exp","ln","carre","racine"][t],
[GR("La courbe d'une fonction "+D[1]+" est-elle au-dessus (tape 1) ou au-dessous (tape 2) de ses tangentes ?",D[1]==="convexe"?1:2,D[1]==="convexe"?"Au-dessus.":"Au-dessous.")]);};
plus("derivseconde",1,[rt(convSigne)],["Convexité et point d'inflexion à partir du signe de f''",["convexite-signe"]]);
plus("derivseconde",3,[rt(convIneg)],["Inégalité de convexité (position par rapport à une tangente)",["inegalite-convexite-exp","inegalite-convexite-ln","inegalite-convexite-carre","inegalite-convexite-racine"]]);

const edQcm=()=>{const k=pk([2,3,-2,-3,0.5,4,-4]),C=pk([2,3,5,-1,4]),kt=k===0.5?"\\frac{x}{2}":N(k)+"x";
return choose("Laquelle de ces fonctions est solution sur "+M("\\mathbb{R}")+" de l'équation différentielle "+M("y' = "+N(k)+"y")+" ?",sh([opt(true,M("x \\mapsto "+N(C)+"\\mathrm{e}^{"+kt+"}")),
opt(false,M("x \\mapsto "+N(k)+"\\mathrm{e}^{x}"),"Sa dérivée est elle-même, pas "+PL(k)+" fois elle-même."),opt(false,M("x \\mapsto \\mathrm{e}^{"+kt+"} + 1"),"Avec le « + 1 », \\(k \\times y\\) a un terme constant en trop que la dérivée n'a pas."),opt(false,M("x \\mapsto \\mathrm{e}^{"+(k===0.5?"2x":"\\frac{x}{"+N(k)+"}")+"}"),"Les solutions de y' = ky sont C × exp(kx) : le nombre k multiplie x, il ne le divise pas.")]),
"Les solutions de "+M("y' = ky")+" sont les fonctions "+M("x \\mapsto C\\mathrm{e}^{kx}")+". Vérification : "+M("("+N(C)+"\\mathrm{e}^{"+kt+"})' = "+N(k)+" \\times "+N(C)+"\\mathrm{e}^{"+kt+"}")+".","solution-qcm",
[GR("Pour "+M("y = C\\mathrm{e}^{kx}")+", par quel nombre multiplie-t-on "+M("y")+" pour obtenir "+M("y'")+" ? (ici)",k,M("k = "+N(k))+".")]);};
const edConst=()=>{const a=pk([2,3,-2,-3,0.5,-0.5,4,-4]),c=pk([-3,-2,2,3,4,5]),b=r6(-a*c);if(!Number.isFinite(b)||b===0)return null;
return VF("On considère l'équation différentielle "+M("y' = "+N(a)+"y"+sg(b))+". Quelle est la solution constante "+M("y = c")+" ? Donne "+M("c")+".",c,
"Une fonction constante a une dérivée nulle : "+M("0 = "+N(a)+"c"+sg(b))+", donc "+M("c = -\\frac{b}{a} = "+N(c))+". Les solutions sont alors "+M("x \\mapsto C\\mathrm{e}^{"+N(a)+"x} "+(c<0?"- "+N(-c):"+ "+N(c)))+".","solution-constante",
[GR("Que vaut "+M("y'")+" si "+M("y")+" est constante ?",0,"0."),GR(M("c")+" ?",c,M(N(c))+".")],[TR(-c,"0 = ac + b donne c = −b/a : attention au signe."),TR(b,"Il faut diviser par a.")]);};
plus("eqdiff",1,[rt(edQcm)],["Reconnaître une solution de y' = ay",["solution-qcm"]]);
plus("eqdiff",2,[rt(edConst)],["Solution constante de y' = ay + b",["solution-constante"]]);

const priQcm=()=>{const a=pk([3,6,9,-3]),b=pk([2,4,-2,-4,6]),c=R.nz(-5,5),K=R.nz(-7,7);
const F=(A,B,C,k)=>M(A+"x^3"+sg(B)+"x^2"+sg(C)+"x"+sg(k));
return choose("Laquelle de ces fonctions est une primitive sur "+M("\\mathbb{R}")+" de "+M("f(x) = "+N(a)+"x^2"+sg(b)+"x"+sg(c))+" ?",sh([opt(true,F(N(a/ 3),r6(b/ 2),c,K)),opt(false,M(N(2*a)+"x"+sg(b)),"C'est la dérivée de f, pas une primitive."),opt(false,F(N(a),b,c,K),"Il faut diviser par l'exposant augmenté : x² a pour primitive x³/3."),opt(false,F(N(a/ 3),b,c,K),"x a pour primitive \\(\\frac{x^2}{2}\\).")]),
"On vérifie que "+M("F' = f")+" : "+M("("+N(a/ 3)+"x^3)' = "+N(a)+"x^2")+", "+M("("+N(r6(b/ 2))+"x^2)' = "+N(b)+"x")+", "+M("("+N(c)+"x)' = "+N(c))+" ; la constante "+M(N(K))+" a une dérivée nulle.","primitive-qcm",
[GR("Coefficient de "+M("x^3")+" dans une primitive ?",r6(a/ 3),M(N(a))+" ÷ 3 = "+M(N(r6(a/ 3)))+".")]);};
const priU=()=>{const t=ri(0,1),k=t===0?pk([4,6,3,5,-4]):pk([2,4,6,-2,3]),c=pk([1,2,3,4,5]);
if(t===0)return QX("Donne une primitive "+M("F")+" de "+M("f(x) = "+N(k)+"x\\,\\mathrm{e}^{x^2}")+" sur "+M("\\mathbb{R}")+" (tape « exp(…) »).",cf(r6(k/ 2),"exp(x^2)"),"On reconnaît "+M("u'\\mathrm{e}^{u}")+" avec "+M("u(x) = x^2")+", "+M("u'(x) = 2x")+" : "+M("f(x) = "+N(r6(k/ 2))+" \\times 2x\\,\\mathrm{e}^{x^2}")+", donc "+M("F(x) = "+N(r6(k/ 2))+"\\mathrm{e}^{x^2}")+" (à une constante près).",
{ctx:"primitive-u-exp",guide:[GR("Par quel nombre multiplie-t-on "+M("u'(x) = 2x")+" pour obtenir "+M(N(k)+"x")+" ?",r6(k/ 2),M(N(r6(k/ 2)))+"."),GX12("Primitive ?",cf(r6(k/ 2),"exp(x^2)"),M(N(r6(k/ 2))+"\\mathrm{e}^{x^2}")+".")],traps:[{e:cf(k,"exp(x^2)"),m:"La dérivée de e^(x²) est 2x e^(x²) : il faut diviser par 2."},{e:cf(r6(k/ 2),"x^2*exp(x^2)"),m:"On reconnaît u'e^u : une primitive est e^u, sans facteur x²."}]});
return QX("Donne une primitive "+M("F")+" de "+M("f(x) = \\frac{"+N(2*k)+"x}{x^2 + "+c+"}")+" sur "+M("\\mathbb{R}")+" (tape « ln(…) »).",cf(k,"ln(x^2+"+c+")"),"On reconnaît "+M("\\frac{u'}{u}")+" avec "+M("u(x) = x^2 + "+c+" > 0")+", "+M("u'(x) = 2x")+" : "+M("f = "+N(k)+" \\times \\frac{u'}{u}")+", donc "+M("F(x) = "+N(k)+"\\ln(x^2 + "+c+")")+".",
{ctx:"primitive-u-ln",guide:[GR("Par quel nombre multiplie-t-on "+M("\\frac{2x}{x^2 + "+c+"}")+" pour obtenir f ?",k,M(N(k))+"."),GX12("Primitive ?",cf(k,"ln(x^2+"+c+")"),M(N(k)+"\\ln(x^2 + "+c+")")+".")],traps:[{e:cf(2*k,"ln(x^2+"+c+")"),m:"f = "+PL(k)+" × u'/u : le facteur 2x est déjà dans u'."}]});};
plus("primitives",1,[rt(priQcm)],["Reconnaître une primitive (dériver pour vérifier)",["primitive-qcm"]]);
plus("primitives",2,[rt(priU)],["Primitives de u'e^u et u'/u",["primitive-u-exp","primitive-u-ln"]]);

const ippChoix=()=>{const t=ri(0,2),k=pk([2,3,4]);
const D=[["x\\,\\mathrm{e}^{"+k+"x}","u(x) = x","v'(x) = \\mathrm{e}^{"+k+"x}","u(x) = \\mathrm{e}^{"+k+"x}","v'(x) = x","x-exp"],["x\\ln x","u(x) = \\ln x","v'(x) = x","u(x) = x","v'(x) = \\ln x","x-ln"],["x\\cos("+k+"x)","u(x) = x","v'(x) = \\cos("+k+"x)","u(x) = \\cos("+k+"x)","v'(x) = x","x-cos"]][t];
return choose("On veut calculer "+M("\\int_1^2 "+D[0]+"\\,\\mathrm{d}x")+" par une intégration par parties "+M("\\int u v' = [uv] - \\int u'v")+". Quel choix est adapté ?",sh([opt(true,M(D[1])+" et "+M(D[2])),opt(false,M(D[3])+" et "+M(D[4]),t===1?"Il faudrait une primitive de ln x : on dérive plutôt ln x (sa dérivée 1/x simplifie).":"On dérive x (il devient 1) : l'intégrale restante est plus simple."),opt(false,M("u(x) = "+D[0])+" et "+M("v'(x) = 1"),"On ne gagne rien : u' serait plus compliquée que u.")]),
t===1?"On dérive "+M("\\ln x")+" ("+M("u' = \\frac{1}{x}")+") et on intègre "+M("x")+" ("+M("v = \\frac{x^2}{2}")+") : il reste "+M("\\int \\frac{x}{2}\\,\\mathrm{d}x")+", immédiate.":"On dérive "+M("x")+" ("+M("u' = 1")+") et on intègre l'autre facteur : l'intégrale restante n'a plus de "+M("x")+" en facteur.","choix-uv-"+D[5],
[GR("Avec le bon choix, que vaut "+M("u'(2)")+" ?",t===1?0.5:1,t===1?M("u'(x) = \\frac{1}{x}")+", "+M("u'(2) = \\frac{1}{2}")+".":M("u'(x) = 1")+".")]);};
plus("intparties",1,[rt(ippChoix)],["Choisir u et v' dans une intégration par parties",["choix-uv-x-exp","choix-uv-x-ln","choix-uv-x-cos"]]);

const lnIneq=()=>{const t=ri(0,2),a=pk([2,3,4,0.5,5]),k=pk([2,3,5,7]);
const D=[["\\ln x < "+N(a),"]0 \\,;\\, \\mathrm{e}^{"+N(a)+"}[","]-\\infty \\,;\\, \\mathrm{e}^{"+N(a)+"}[","]\\mathrm{e}^{"+N(a)+"} \\,;\\, +\\infty[","]0 \\,;\\, "+N(a)+"[","ln est définie et croissante sur ]0 ; +∞[ : x < e^a, et x > 0."],
["\\ln x \\geq "+N(a),"[\\mathrm{e}^{"+N(a)+"} \\,;\\, +\\infty[","]0 \\,;\\, \\mathrm{e}^{"+N(a)+"}]","["+N(a)+" \\,;\\, +\\infty[","]-\\infty \\,;\\, \\mathrm{e}^{"+N(a)+"}]","ln est croissante : ln x ≥ a équivaut à x ≥ e^a."],
["\\mathrm{e}^{x} > "+k,"]\\ln "+k+" \\,;\\, +\\infty[","]-\\infty \\,;\\, \\ln "+k+"[","]\\mathrm{e}^{"+k+"} \\,;\\, +\\infty[","]"+k+" \\,;\\, +\\infty[","exp est croissante et ln est sa réciproque : x > ln "+k+"."]][t];
return choose("Quel est l'ensemble des solutions de l'inéquation "+M(D[0])+" ?",sh([opt(true,M(D[1])),opt(false,M(D[2]),"Regarde l'ensemble de définition et le sens de variation."),opt(false,M(D[3]),"Les fonctions ln et exp sont croissantes : le sens de l'inégalité est conservé."),opt(false,M(D[4]),"On applique la fonction réciproque (exp ou ln) aux deux membres.")]),D[5],"ineq-"+["ln-inf","ln-sup","exp-sup"][t],
[GR("La fonction "+M(t===2?"\\ln":"\\exp")+", appliquée aux deux membres, conserve-t-elle l'ordre ? (1 oui, 2 non)",1,"Oui, elle est strictement croissante.")]);};
plus("lnfr",1,[rt(lnIneq)],["Inéquations avec ln ou exp : fonctions strictement croissantes",["ineq-ln-inf","ineq-ln-sup","ineq-exp-sup"]]);

const trigPar=()=>{const k=pk([2,3]),L=[["x\\sin x",1],["x\\cos x",2],["\\sin x\\cos x",2],["\\cos("+k+"x) + x^2",1],["\\sin^2 x",1],["\\sin x + \\cos x",3],["x + \\cos x",3],["\\frac{\\sin x}{x}",1],["x^3 - \\sin x",2]],[f,p]=pk(L),lab=["paire","impaire","ni paire ni impaire"];
return choose("La fonction "+M("f(x) = "+f)+" (définie sur "+M(f.includes("frac")?"\\mathbb{R}^*":"\\mathbb{R}")+") est :",[opt(p===1,"paire","Calcule f(−x) avec cos(−x) = cos x et sin(−x) = −sin x."),opt(p===2,"impaire","Calcule f(−x) avec cos(−x) = cos x et sin(−x) = −sin x."),opt(p===3,"ni paire ni impaire","Compare f(−x) avec f(x) et avec −f(x).")],
M("\\cos(-x) = \\cos x")+", "+M("\\sin(-x) = -\\sin x")+" : "+(p===1?M("f(-x) = f(x)")+", f est paire (courbe symétrique par rapport à l'axe des ordonnées).":p===2?M("f(-x) = -f(x)")+", f est impaire (courbe symétrique par rapport à l'origine).":M("f(-x)")+" n'est égal ni à "+M("f(x)")+" ni à "+M("-f(x)")+" : "+M("f(0) = 1 \\neq 0")+", donc f n'est pas impaire, et "+M("f\\left(-\\frac{\\pi}{2}\\right) \\neq f\\left(\\frac{\\pi}{2}\\right)")+", donc f n'est pas paire.")+(p===3?" Elle n'est ni paire ni impaire.":" Elle est "+lab[p-1]+"."),"parite-"+["paire","impaire","ni"][p-1]);};
plus("trigfr",1,[rt(trigPar)],["Parité d'une fonction trigonométrique",["parite-paire","parite-impaire","parite-ni"]]);
Object.assign(FRCH12,{tviQcm,tviFams,solveInc,tviTable,tviArr,convSigne,convIneg,edQcm,edConst,priQcm,priU,ippChoix,lnIneq,trigPar});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

