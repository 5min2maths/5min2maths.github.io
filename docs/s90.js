
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{

integrale:[
()=>{
let k,Tt;do{k=pk([1,2,3,0.5]);Tt=pk([3,6,9,12]);}while(k*Tt**3/ 6>900);
const V=(k*Tt**3)/ 6,dm=V/ Tt,t1=Tt/ 2-(Tt*Math.sqrt(3))/ 6;
return P("Pendant un orage, un ruisseau a un débit de "+M("r(t) = "+poly([-k,k*Tt,0],"t"))+" litres par minute, pour "+M("t")+" de "+M(0)+" à "+M(Tt)+" min.",
[["a) Volume d'eau écoulé pendant ces "+Tt+" minutes (L)",V],["b) Débit moyen (L/min)",dm],["c) Premier instant où le débit est égal au débit moyen (min, au centième)",t1,0.01]],
["Volume = intégrale du débit de 0 à "+Tt+". Primitive de "+pT([-k,k*Tt,0]).replace(/x/g,"t")+" : "+fxT(-k/ 3)+" t³ + "+fxT((k*Tt)/ 2)+" t².",
"Débit moyen = volume ÷ durée. c) Résous r(t) = débit moyen : équation du 2e degré, garde la plus petite solution."],
"a) "+M("\\int_0^{"+Tt+"} r(t)\\,dt = \\Big[-"+(k===3?"":fx(k/ 3))+"t^3 + "+fx((k*Tt)/ 2)+"t^2\\Big]_0^{"+Tt+"} = "+D(V))+" L. b) "+M(D(V)+" \\div "+Tt+" = "+D(dm))+" L/min. c) "+M(poly([-k,k*Tt,-dm],"t")+" = 0")+" : "+M("t = \\frac{"+Tt+"}{2} - \\frac{"+Tt+"\\sqrt{3}}{6} \\approx "+D(r2c(t1)))+" min.");
},
()=>{
let v0,a,a2,D2;do{v0=ri(12,30);a=pk([4,5,6,8]);a2=pk([3,3.5,4,4.5,5,6,6.5,7,7.5,9]);D2=(v0*v0)/(2*a2);}while(a2===a||Math.abs(D2*100-Math.round(D2*100))>1e-9);
const tf=v0/ a,dist=(v0*v0)/(2*a);


const ex=(v)=>Math.abs(v*100-Math.round(v*100))<1e-9,PT=(lab,u,v)=>ex(v)?[lab+" ("+u+")",v]:[lab+" ("+u+", au centième)",v,0.01];
return P("Une voiture roule à "+M(v0)+" m/s et freine : sa vitesse vaut "+M("v(t) = "+v0+" - "+a+"t")+" (m/s) jusqu'à l'arrêt.",
[PT("a) Durée du freinage","s",tf),PT("b) Distance de freinage","m",dist),["c) Quelle décélération (m/s²) faudrait-il pour s'arrêter en "+M(D(D2))+" m ?",a2]],
["Arrêt : \\(v(t) = 0\\). Distance = intégrale de la vitesse, de 0 jusqu'à l'arrêt.",
"c) Avec \\(v(t) = "+v0+" - ct\\) : arrêt en \\("+v0+" \\div c\\), distance \\("+v0+"^2 \\div (2c)\\). Résous \\("+v0*v0+" \\div (2c) = "+D(D2)+"\\)."],
"a) "+M(v0+" - "+a+"t = 0 \\iff t = "+fx(tf))+" s. b) "+M("\\int_0^{"+fx(tf)+"} ("+v0+" - "+a+"t)\\,dt = \\Big["+v0+"t - "+fx(a/ 2)+"t^2\\Big]_0^{"+fx(tf)+"} = "+(ex(dist)?D(dist):frac(v0*v0,2*a)+" \\approx "+D(r2c(dist))))+" m. c) "+M("\\frac{"+v0*v0+"}{2c} = "+D(D2)+" \\iff c = "+D(a2))+" m/s².");
},
],
primitives:[
()=>{
const m=ri(1,3),v0=3*m*m+ri(2,12),Tt=pk([m+1,m+3,m+4].filter((t)=>t!==2*m));
const vT=3*Tt*Tt-6*m*Tt+v0,xT=Tt**3-3*m*Tt*Tt+v0*Tt;
return P("Au labo de physique, un petit chariot roule sur un rail rectiligne. Son accélération vaut "+M("a(t) = 6t - "+6*m)+" (cm/s²), sa vitesse au départ "+M(v0)+" cm/s ; il part de la position "+M(0)+".",
[["a) Vitesse à "+M("t = "+Tt)+" s (cm/s)",vT],["b) Position à "+M("t = "+Tt)+" s (cm)",xT],["c) Vitesse minimale du chariot (cm/s)",v0-3*m*m]],
["La vitesse est une primitive de l'accélération, avec \\(v(0) = "+v0+"\\). La position est une primitive de la vitesse, avec \\(x(0) = 0\\).",
"v(t) = 3t² − "+6*m+"t + "+v0+". c) La vitesse est minimale quand sa dérivée, \\(a(t)\\), s'annule."],
M("v(t) = 3t^2 - "+6*m+"t + "+v0)+", "+M("x(t) = t^3 - "+3*m+"t^2 + "+v0+"t")+". a) "+M("v("+Tt+") = "+vT)+" cm/s. b) "+M("x("+Tt+") = "+xT)+" cm. c) "+M("a(t) = 0")+" pour "+M("t = "+m)+" : "+M("v("+m+") = "+(v0-3*m*m))+" cm/s.");
},
],
aireint:[
()=>{
let R0,x1,x2;do{R0=ri(3,5);x1=ri(-R0+1,R0-4);x2=ri(x1+3,R0-1);}while(false);
const A=(x2-x1)**3/ 6,Atot=(4*R0**3)/ 3,pc=(100*A)/ Atot;
return P("On donne "+M("f(x) = "+R0*R0+" - x^2")+" et "+M("g(x) = "+poly([-(x1+x2),R0*R0+x1*x2]))+".",
[["a) Abscisses des points d'intersection (séparées par « ; »)",SET([x1,x2])],["b) Aire du domaine compris entre les deux courbes (fraction acceptée)",A],
["c) Quel pourcentage de l'aire comprise entre la parabole et l'axe des abscisses cela représente-t-il ? (%, au dixième)",pc,0.1]],
["\\(f(x) = g(x)\\) : ramène à un trinôme et factorise. Entre les deux abscisses, la parabole est au-dessus de la droite.",
"b) Intègre f(x) − g(x) entre les deux abscisses. c) La parabole coupe l'axe en ±"+R0+" : intègre f de −"+R0+" à "+R0+"."],
"a) "+M(poly([1,-(x1+x2),x1*x2])+" = 0 \\iff ("+xm(x1)+")("+xm(x2)+") = 0")+" : "+M("x = "+x1)+" et "+M("x = "+x2)+". b) "+M("\\int_{"+x1+"}^{"+x2+"} \\big("+poly([-1,x1+x2,-x1*x2])+"\\big)\\,dx = "+fx(A))+". c) "+M("\\int_{-"+R0+"}^{"+R0+"} ("+R0*R0+" - x^2)\\,dx = "+frac(4*R0**3,3))+" ; "+M(fx(A)+" \\div "+frac(4*R0**3,3)+" \\approx "+D(r1(pc))+"\\,\\%")+".");
},
],

binomiale:[
()=>{
const m=ri(8,18),n=m+2,p=pk([0.75,0.8,0.85,0.9,0.95]),q=1-p;
const pn=p**n,pn1=n*p**(n-1)*q,risk=100*(pn+pn1);
return P("Une compagnie vend "+M(n)+" billets pour un vol de "+M(m)+" places. Chaque passager se présente avec la probabilité "+M(D(p))+", indépendamment des autres. "+M("X")+" = nombre de passagers présents.",
[["a) "+M("E(X)"),n*p],["b) "+M("P(X = "+n+")")+" en % (au dixième)",100*pn,0.1],["c) Probabilité que des passagers restent au sol, en % (au dixième)",risk,0.1]],
["X suit une loi binomiale B("+n+" ; "+T(p)+") : \\(E(X) = n \\cdot p\\). P(X = k) = C(n ; k) · pᵏ · (1 − p)ⁿ⁻ᵏ.",
"c) Des passagers restent au sol si \\(X > "+m+"\\), c'est-à-dire \\(X = "+(n-1)+"\\) ou \\(X = "+n+"\\) : additionne les deux probabilités (C("+n+" ; "+(n-1)+") = "+n+")."],
"a) "+M(n+" \\cdot "+D(p)+" = "+D(n*p))+". b) "+M(D(p)+"^{"+n+"} \\approx "+D(r1(100*pn))+"\\,\\%")+". c) "+M("P(X = "+(n-1)+") = "+n+" \\cdot "+D(p)+"^{"+(n-1)+"} \\cdot "+D(r2c(q))+" \\approx "+D(r1(100*pn1))+"\\,\\%")+", donc "+M("P(X > "+m+") \\approx "+D(r1(risk))+"\\,\\%")+".");
},
],

condbayes:[
()=>{
const pi=pk([0.005,0.01,0.02,0.04]),se=pk([0.9,0.95,0.98]),fp=pk([0.02,0.03,0.05,0.08]);
const pT=pi*se+(1-pi)*fp,b1=(pi*se)/ pT,pTT=pi*se*se+(1-pi)*fp*fp,b2=(pi*se*se)/ pTT;
return P("Une maladie touche "+M(D(100*pi)+"\\,\\%")+" de la population. Un test est positif chez "+M(D(100*se)+"\\,\\%")+" des malades et chez "+M(D(100*fp)+"\\,\\%")+" des personnes saines.",
[["a) Probabilité qu'un test soit positif, en % (au centième)",100*pT,0.01],["b) Probabilité d'être malade sachant que le test est positif, en % (au dixième)",100*b1,0.1],["c) On refait un second test (indépendant) qui est aussi positif. Probabilité d'être malade, en % (au dixième)",100*b2,0.1]],
["Arbre : malade / sain, puis positif / négatif. P(positif) = P(M) · P(+ | M) + P(S) · P(+ | S).",
"Bayes : P(M | +) = P(M et +) ÷ P(+). c) Deux tests positifs : multiplie les probabilités sur chaque branche ("+T(se)+"² et "+T(fp)+"²)."],
"a) "+M(D(pi)+" \\cdot "+D(se)+" + "+D(1-pi)+" \\cdot "+D(fp)+" \\approx "+D(+(100*pT).toFixed(2))+"\\,\\%")+". b) "+M("\\frac{"+D(+(pi*se).toFixed(6))+"}{"+D(+pT.toFixed(6))+"} \\approx "+D(r1(100*b1))+"\\,\\%")+" : la plupart des positifs sont sains ! c) "+M("\\frac{"+D(pi)+" \\cdot "+D(se)+"^2}{"+D(pi)+" \\cdot "+D(se)+"^2 + "+D(1-pi)+" \\cdot "+D(fp)+"^2} \\approx "+D(r1(100*b2))+"\\,\\%")+".");
},
],

varalea:[
()=>{
let G1,G2,e,EG;
do{G1=ri(8,20);G2=ri(2,6);e=ri(3,8);EG=(G1+2*G2)/ 6-e;}while(EG===0||Math.abs(EG)>3||6*e-2*G2<=G2);
const fair=6*e-2*G2;
return P("Un jeu de fête foraine : on paie "+M(e)+" CHF, puis on lance un dé équilibré. Avec un 6, on reçoit "+M(G1)+" CHF ; avec un 4 ou un 5, "+M(G2)+" CHF ; sinon rien. "+M("G")+" = gain net (somme reçue moins la mise).",
[["a) "+M("P(G > 0)"),(G1>e?1/ 6:0)+(G2>e?2/ 6:0)],["b) "+M("E(G)")+" (CHF, au centime)",EG,0.01],["c) Somme à rendre pour un 6 (au lieu de "+G1+" CHF, le reste inchangé) pour que le jeu soit équitable (CHF)",fair]],
["G vaut "+(G1-e)+", "+(G2-e)+" ou −"+e+" CHF, avec les probabilités 1/6, 2/6 et 3/6. Un gain net est positif si la somme reçue dépasse la mise.",
"E(G) = somme des (valeur · probabilité). Équitable : \\(E(G) = 0\\), soit \\(\\frac{s}{6} + 2 \\cdot \\frac{"+G2+"}{6} = "+e+"\\) (s = somme rendue pour un 6)."],
"a) "+(G2>e?"Avec un 4, 5 ou 6 : "+M("\\frac{3}{6} = \\frac{1}{2}"):"Seulement avec un 6 : "+M("\\frac{1}{6}"))+". b) "+M("E(G) = \\frac{"+(G1-e)+"}{6} + \\frac{2 \\cdot "+pr(G2-e)+"}{6} + \\frac{3 \\cdot (-"+e+")}{6} \\approx "+D(r2c(EG)))+" CHF. c) "+M("\\frac{s}{6} + \\frac{"+2*G2+"}{6} = "+e+" \\iff s = "+6*e+" - "+2*G2+" = "+fair)+" CHF.");
},
],

croissance:[
()=>{
const N0=50*ri(4,20),k=pk([0.15,0.2,0.25,0.3,0.35,0.4]),t1=ri(5,12),M_=N0*pk([10,20,50]);
const Td=Math.log(2)/ k,N1=N0*Math.exp(k*t1),tM=Math.log(M_/ N0)/ k;
return P("Une population de bactéries suit "+M("N(t) = "+N0+" \\cdot e^{"+D(k)+"t}")+" ("+M("t")+" en heures).",
[["a) Temps de doublement (h, au centième)",Td,0.01],["b) Population après "+t1+" heures (à l'unité)",N1,1],["c) Après combien d'heures dépasse-t-elle "+nbT(M_)+" bactéries ? (h, au centième)",tM,0.01]],
["Doublement : N(T) = 2 · "+N0+", donc \\(e^{"+D(k)+"T} = 2\\), puis applique ln aux deux membres.",
"c) \\("+N0+" · e^{"+D(k)+"t} = "+nb(M_)+"\\) donne \\(e^{"+D(k)+"t} = "+M_/ N0+"\\), puis t = ln("+M_/ N0+") ÷ "+T(k)+"."],
"a) "+M("T = \\frac{\\ln 2}{"+D(k)+"} \\approx "+D(r2c(Td)))+" h. b) "+M(N0+" \\cdot e^{"+D(r2c(k*t1))+"} \\approx "+nb(Math.round(N1)))+". c) "+M("t = \\frac{\\ln "+M_/ N0+"}{"+D(k)+"} \\approx "+D(r2c(tM)))+" h.");
},
],

lnexp:[
()=>{
const a=pk([2,3,4,5,6]),b=pk([1,2,3]);
const f=(x)=>b*x-a*Math.log(x),mn=f(a/ b),x1=pk([2,3,4,5,6,8].filter((v)=>v*b!==a));
return P("Soit "+M("f(x) = "+(b===1?"":b)+"x - "+a+"\\ln x")+" pour "+M("x > 0")+".",
[["a) "+M("f'("+x1+")")+" (fraction)",b-a/ x1],["b) Abscisse du minimum (fraction)",a/ b],["c) Valeur du minimum (au centième)",mn,0.01],["d) Équation de la tangente en "+M("x = 1")+" : "+M("y = mx + p")+". Que vaut "+M("p")+" ?",f(1)-(b-a)]],
["\\((\\ln x)' = \\frac{1}{x}\\), donc \\(f'(x) = "+b+" - \\frac{"+a+"}{x}\\). Le minimum est atteint où f' s'annule (\\(f'\\) négative avant, positive après).",
"d) La tangente en 1 a pour équation \\(y = f'(1)(x - 1) + f(1)\\), avec \\(f(1) = "+b+"\\) \\((\\ln 1 = 0)\\)."],
M("f'(x) = "+b+" - \\frac{"+a+"}{x}")+". a) "+M("f'("+x1+") = "+fx(b-a/ x1))+". b) "+M("f'(x) = 0 \\iff x = "+fx(a/ b))+". c) "+M("f\\left("+fx(a/ b)+"\\right) = "+a+" - "+a+"\\ln "+fx(a/ b)+" \\approx "+D(r2c(mn)))+". d) "+M("f'(1) = "+(b-a)+", \\; f(1) = "+b+", \\; y = "+(b-a)+"(x - 1) + "+b)+" : "+M("p = "+(f(1)-(b-a)))+".");
},
]
});

ADD("primitives","chariot",
()=>{
const b=pk([0.5,1,1.5,2]),a=b*ri(8,20),V0=10*ri(5,40),t1=ri(2,Math.floor(a/ b)-1),T0=a/ b,Vt=(t)=>V0+a*t-(b*t*t)/ 2;
return CXP("debit",P("On remplit une cuve qui contient déjà "+M(V0)+" L. On ferme peu à peu le robinet : le débit vaut "+M("q(t) = "+D(a)+" - "+D(b)+"t")+" (L/min), jusqu'à ce qu'il s'annule.",
[["a) Volume dans la cuve après "+t1+" min (L)",Vt(t1)],["b) Instant où le débit s'annule (min)",T0],["c) Volume final dans la cuve (L)",Vt(T0)]],
["Le volume est une primitive du débit, avec V(0) = "+V0+" : V(t) = "+V0+" + "+T(a)+"t − "+(b===2?"":T(b/ 2))+"t².","Ensuite, le volume ne change plus : calcule V au moment où q(t) = 0."],
M("V(t) = "+V0+" + "+D(a)+"t - "+(b===2?"":D(b/ 2))+"t^2")+". a) "+M("V("+t1+") = "+D(Vt(t1)))+" L. b) "+M(D(a)+" - "+D(b)+"t = 0 \\iff t = "+D(T0))+" min. c) "+M("V("+D(T0)+") = "+D(Vt(T0)))+" L."));
},
()=>{
const a=pk([0.02,0.04,0.05,0.1]),b=ri(3,15),F=100*ri(5,30),x1=10*ri(5,30),C=(x)=>(a/ 2)*x*x+b*x+F,obj=pk(["planches de skate","sacs à dos","lampes de bureau"]);
return CXP("cout",P("Une entreprise fabrique des "+obj+". Le coût marginal (coût de fabrication d'un objet de plus) vaut "+M("C'(x) = "+D(a)+"x + "+b)+" (CHF), et les frais fixes "+M("C(0) = "+nb(F))+" CHF.",
[["a) Coût total "+M("C("+x1+")")+" (CHF)",C(x1)],["b) Coût moyen d'un objet pour "+x1+" objets (CHF, au centime)",r2c(C(x1)/ x1),0.01],["c) Augmentation du coût total quand on passe de "+x1+" à "+2*x1+" objets (CHF)",C(2*x1)-C(x1)]],
["Le coût total est la primitive de \\(C'\\) qui vaut "+nbT(F)+" en 0 : C(x) = "+T(a/ 2)+"x² + "+b+"x + "+nbT(F)+".","c) C("+2*x1+") − C("+x1+"), c'est aussi l'intégrale de C' entre "+x1+" et "+2*x1+"."],
M("C(x) = "+D(a/ 2)+"x^2 + "+b+"x + "+nb(F))+". a) "+M("C("+x1+") = "+nb(C(x1)))+" CHF. b) "+M("\\frac{"+nb(C(x1))+"}{"+x1+"} "+eqa(C(x1)/ x1,r2c(C(x1)/ x1))+D(r2c(C(x1)/ x1)))+" CHF. c) "+M(nb(C(2*x1))+" - "+nb(C(x1))+" = "+nb(C(2*x1)-C(x1)))+" CHF."));
});
ADD("croissance","bacteries",
()=>{
const a=ri(50,70),k=pk([0.04,0.05,0.06,0.08,0.1]),t1=ri(5,20),S=pk([30,35,40,45,50]),Tt=(t)=>20+a*Math.exp(-k*t),tS=Math.log((S-20)/ a)/-k;
return CXP("cafe",P("Un café refroidit dans une pièce à 20 °C : sa température vaut "+M("T(t) = 20 + "+a+"e^{-"+D(k)+"t}")+" (°C, "+M("t")+" en minutes).",
[["a) Température après "+t1+" min (°C, au dixième)",r1(Tt(t1)),0.1],["b) Après combien de minutes le café est-il à "+S+" °C ? (au dixième)",r1(tS),0.1],["c) Vitesse de refroidissement au départ, "+M("T'(0)")+" (°C/min, au dixième)",r1(-a*k),0.1]],
["b) Isole l'exponentielle : \\(e^{−"+D(k)+"t} = ("+S+" − 20) ÷ "+a+"\\), puis ln.","c) \\((e^{ct})' = c · e^{ct}\\) : \\(T'(t) = −"+D(+(a*k).toFixed(4))+" e^{−"+D(k)+"t}\\)."],
"a) "+M("20 + "+a+"e^{-"+D(+(k*t1).toFixed(4))+"} \\approx "+D(r1(Tt(t1))))+" °C. b) "+M("t = \\frac{\\ln("+(S-20)+" \\div "+a+")}{-"+D(k)+"} \\approx "+D(r1(tS)))+" min. c) "+M("T'(0) = -"+a+" \\cdot "+D(k)+" = "+D(-a*k))+" °C/min."));
},
()=>{
const Q0=50*ri(2,12),k=pk([0.1,0.15,0.2,0.25,0.3]),t1=ri(2,10),S=Q0/ pk([4,5,10,20]),Th=Math.log(2)/ k,tS=Math.log(Q0/ S)/ k;
return CXP("medicament",P("La quantité de médicament dans le sang vaut "+M("Q(t) = "+Q0+"e^{-"+D(k)+"t}")+" (mg, "+M("t")+" en heures après la prise).",
[["a) Demi-vie du médicament (h, au centième)",r2c(Th),0.01],["b) Quantité après "+t1+" h (mg, au dixième)",r1(Q0*Math.exp(-k*t1)),0.1],["c) Après combien d'heures reste-t-il "+M(D(S))+" mg ? (au centième)",r2c(tS),0.01]],
["Demi-vie : "+M("e^{-"+D(k)+"t} = \\frac{1}{2}")+", donc t = ln 2 ÷ "+T(k)+".","c) "+M("e^{-"+D(k)+"t} = "+D(S)+" \\div "+Q0)+" : applique ln."],
"a) "+M("\\frac{\\ln 2}{"+D(k)+"} \\approx "+D(r2c(Th)))+" h. b) "+M(Q0+"e^{-"+D(+(k*t1).toFixed(4))+"} \\approx "+D(r1(Q0*Math.exp(-k*t1))))+" mg. c) "+M("t = \\frac{\\ln("+Q0+" \\div "+D(S)+")}{"+D(k)+"} \\approx "+D(r2c(tS)))+" h."));
});
ADD("condbayes","maladie",
()=>{
const pa=pk([0.4,0.55,0.6,0.65,0.7]),d1=pk([0.01,0.02,0.03,0.04]),d2=pk([0.02,0.05,0.06,0.08]),pD=pa*d1+(1-pa)*d2,pAD=(pa*d1)/ pD,pBn=((1-pa)*(1-d2))/(1-pD);
return CXP("machines",P("Deux machines fabriquent des pièces : la machine A en produit "+M(D(100*pa)+"\\,\\%")+", avec "+M(D(100*d1)+"\\,\\%")+" de pièces défectueuses ; la machine B produit le reste, avec "+M(D(100*d2)+"\\,\\%")+" de pièces défectueuses. On tire une pièce au hasard.",
[["a) Probabilité que la pièce soit défectueuse, en % (au centième)",r2c(100*pD),0.01],["b) Probabilité qu'elle vienne de A sachant qu'elle est défectueuse, en % (au dixième)",r1(100*pAD),0.1],["c) Probabilité qu'elle vienne de B sachant qu'elle est bonne, en % (au dixième)",r1(100*pBn),0.1]],
["Arbre : machine d'abord, puis défectueuse ou non. a) Probabilités totales : additionne les deux chemins « défectueuse ».","Bayes : P(A | défectueuse) = P(A et défectueuse) ÷ P(défectueuse)."],
"a) "+M(D(pa)+" \\cdot "+D(d1)+" + "+D(+(1-pa).toFixed(4))+" \\cdot "+D(d2)+" = "+D(+pD.toFixed(6)))+", soit "+M(D(r2c(100*pD))+"\\,\\%")+". b) "+M("\\frac{"+D(+(pa*d1).toFixed(6))+"}{"+D(+pD.toFixed(6))+"} \\approx "+D(r1(100*pAD))+"\\,\\%")+". c) "+M("\\frac{"+D(+(1-pa).toFixed(4))+" \\cdot "+D(+(1-d2).toFixed(4))+"}{"+D(+(1-pD).toFixed(6))+"} \\approx "+D(r1(100*pBn))+"\\,\\%")+"."));
},
()=>{
const p=pk([0.3,0.4,0.45,0.5,0.6]),s=pk([0.9,0.95,0.98]),f=pk([0.01,0.02,0.03,0.05]),pB=p*s+(1-p)*f,pSB=(p*s)/ pB,pSn=(p*(1-s))/(1-pB);
return CXP("spam",P("Dans une boîte mail, "+M(D(100*p)+"\\,\\%")+" des messages reçus sont des spams. Le filtre bloque "+M(D(100*s)+"\\,\\%")+" des spams, mais aussi "+M(D(100*f)+"\\,\\%")+" des messages normaux.",
[["a) Probabilité qu'un message soit bloqué, en % (au centième)",r2c(100*pB),0.01],["b) Probabilité qu'un message bloqué soit un spam, en % (au dixième)",r1(100*pSB),0.1],["c) Probabilité qu'un message NON bloqué soit un spam, en % (au centième)",r2c(100*pSn),0.01]],
["Arbre : spam ou normal, puis bloqué ou non. a) Additionne les deux chemins « bloqué ».","b) P(spam | bloqué) = P(spam et bloqué) ÷ P(bloqué). c) Même idée avec « non bloqué » : P(non bloqué) = 1 − a)."],
"a) "+M(D(p)+" \\cdot "+D(s)+" + "+D(+(1-p).toFixed(4))+" \\cdot "+D(f)+" = "+D(+pB.toFixed(6)))+", soit "+M(D(r2c(100*pB))+"\\,\\%")+". b) "+M("\\frac{"+D(+(p*s).toFixed(6))+"}{"+D(+pB.toFixed(6))+"} \\approx "+D(r1(100*pSB))+"\\,\\%")+". c) "+M("\\frac{"+D(p)+" \\cdot "+D(+(1-s).toFixed(4))+"}{"+D(+(1-pB).toFixed(6))+"} \\approx "+D(r2c(100*pSn))+"\\,\\%")+"."));
});
ADD("varalea","foire",
()=>{
const N=pk([200,250,300,400,500]),pr0=pk([2,3,5]),L1=10*ri(10,30),k2=ri(3,8),L2=5*ri(4,10),k3=ri(10,30),L3=pk([5,10]);
const tot=L1+k2*L2+k3*L3,EG=tot/ N-pr0,nw=1+k2+k3;
return CXP("tombola",P("Une tombola vend "+M(N)+" billets à "+M(pr0)+" CHF. Les lots : un vélo de "+M(L1)+" CHF, "+M(k2)+" bons de "+M(L2)+" CHF et "+M(k3)+" bons de "+M(L3)+" CHF. "+M("G")+" = gain net d'un billet (valeur du lot moins le prix du billet).",
[["a) Probabilité qu'un billet gagne un lot (fraction acceptée)",nw/ N],["b) "+M("E(G)")+" (CHF, au centime)",r2c(EG),0.01],["c) Prix du billet qui rendrait le jeu équitable (CHF, au centime)",r2c(tot/ N),0.01]],
["a) "+nw+" billets gagnants sur "+N+".","E(G) = (somme des lots ÷ nombre de billets) − prix du billet. Équitable : \\(E(G) = 0\\)."],
"a) "+M(frac(nw,N))+". b) Lots : "+M(L1+" + "+k2+" \\cdot "+L2+" + "+k3+" \\cdot "+L3+" = "+tot)+" CHF ; "+M("E(G) = \\frac{"+tot+"}{"+N+"} - "+pr0+" "+eqa(EG,r2c(EG))+D(r2c(EG)))+" CHF. c) "+M("\\frac{"+tot+"}{"+N+"} "+eqa(tot/ N,r2c(tot/ N))+D(r2c(tot/ N)))+" CHF."));
},
()=>{
const q1=pk([0.02,0.03,0.04,0.05]),V=100*ri(8,20),q2=pk([0.05,0.08,0.1,0.12]),Cc=10*ri(10,40),prime=10*ri(6,15);
const E=q1*V+q2*Cc,E2=q1*V*V+q2*Cc*Cc,sd=Math.sqrt(E2-E*E);
return CXP("assurance",P("Une assurance pour vélo coûte "+M(prime)+" CHF par an. Pendant l'année, le vélo est volé avec la probabilité "+M(D(q1))+" (l'assurance rembourse "+M(nb(V))+" CHF) ou abîmé avec la probabilité "+M(D(q2))+" (elle rembourse "+M(Cc)+" CHF) ; sinon rien. "+M("X")+" = montant remboursé.",
[["a) "+M("E(X)")+" (CHF)",E],["b) Gain moyen de l'assurance par contrat (CHF)",prime-E],["c) Écart-type de "+M("X")+" (CHF, au centime)",r2c(sd),0.01]],
["X vaut "+nbT(V)+", "+Cc+" ou 0 avec les probabilités "+T(q1)+", "+T(q2)+" et "+T(+(1-q1-q2).toFixed(4))+".","V(X) = E(X²) − E(X)², puis la racine carrée."],
"a) "+M(nb(V)+" \\cdot "+D(q1)+" + "+Cc+" \\cdot "+D(q2)+" = "+D(E))+" CHF. b) "+M(prime+" - "+D(E)+" = "+D(prime-E))+" CHF. c) "+M("E(X^2) = "+D(+E2.toFixed(4)))+", "+M("\\sigma = \\sqrt{"+D(+E2.toFixed(4))+" - "+D(E)+"^2} \\approx "+D(r2c(sd)))+" CHF."));
});
ADD("binomiale","avion",
()=>{
const n=pk([6,8,10,12]),p=pk([0.7,0.75,0.8,0.85,0.9]),pn=p**n,pn1=pn+n*p**(n-1)*(1-p),sp=pk(["graines de tomate","graines de basilic","bulbes de tulipe"]);
return CXP("graines",P("Chaque "+(sp==="bulbes de tulipe"?"bulbe":"graine")+" d'un sachet de "+sp+" germe avec la probabilité "+M(D(p))+", indépendamment des autres. On en plante "+M(n)+". "+M("X")+" = nombre de "+(sp==="bulbes de tulipe"?"bulbes":"graines")+" qui germent.",
[["a) "+M("E(X)"),r6(n*p)],["b) "+M("P(X = "+n+")")+" en % (au dixième)",r1(100*pn),0.1],["c) "+M("P(X \\geq "+(n-1)+")")+" en % (au dixième)",r1(100*pn1),0.1]],
["X suit une loi binomiale B("+n+" ; "+T(p)+") : \\(E(X) = n \\cdot p\\).","P(X ≥ "+(n-1)+") = P(X = "+(n-1)+") + P(X = "+n+"), avec \\(P(X = k) = C(n\\,;\\,k) \\cdot p^k \\cdot (1 - p)^{n-k}\\)."],
"a) "+M(n+" \\cdot "+D(p)+" = "+D(r6(n*p)))+". b) "+M(D(p)+"^{"+n+"} \\approx "+D(+pn.toFixed(4)))+", soit "+M(D(r1(100*pn))+"\\,\\%")+". c) "+M(n+" \\cdot "+D(p)+"^{"+(n-1)+"} \\cdot "+D(+(1-p).toFixed(2))+" + "+D(p)+"^{"+n+"} \\approx "+D(+pn1.toFixed(4)))+", soit "+M(D(r1(100*pn1))+"\\,\\%")+"."));
},
()=>{
const n=pk([5,6,8,10]),p=pk([0.6,0.65,0.7,0.75,0.8]),k=ri(2,n-2),pk_=Cbn(n,k)*p**k*(1-p)**(n-k),pn=p**n,pn1=n*p**(n-1)*(1-p),nm=pk(["Une basketteuse","Un basketteur"]);
return CXP("lancers",P(nm+" réussit un lancer franc avec la probabilité "+M(D(p))+", indépendamment d'un lancer à l'autre. "+(nm==="Une basketteuse"?"Elle":"Il")+" tire "+M(n)+" lancers francs.",
[["a) Probabilité d'en réussir exactement "+k+", en % (au dixième)",r1(100*pk_),0.1],["b) Probabilité que tous les lancers soient réussis, en % (au dixième)",r1(100*pn),0.1],["c) Probabilité d'en rater un seul, en % (au dixième)",r1(100*pn1),0.1]],
["Nombre de réussites : loi binomiale B("+n+" ; "+T(p)+"). P(X = k) = C(n ; k) · pᵏ · (1 − p)ⁿ⁻ᵏ.","c) En rater un seul, c'est en réussir exactement "+(n-1)+"."],
"a) "+M("\\binom{"+n+"}{"+k+"} \\cdot "+D(p)+"^{"+k+"} \\cdot "+D(+(1-p).toFixed(2))+"^{"+(n-k)+"} \\approx "+D(+pk_.toFixed(4)))+", soit "+M(D(r1(100*pk_))+"\\,\\%")+". b) "+M(D(p)+"^{"+n+"} \\approx "+D(+pn.toFixed(4)))+", soit "+M(D(r1(100*pn))+"\\,\\%")+". c) "+M(n+" \\cdot "+D(p)+"^{"+(n-1)+"} \\cdot "+D(+(1-p).toFixed(2))+" \\approx "+D(+pn1.toFixed(4)))+", soit "+M(D(r1(100*pn1))+"\\,\\%")+"."));
});
ADD("lnexp","lnmin",
()=>{
const a=ri(4,20),b=pk([0.2,0.25,0.4,0.5]),tm=1/ b,Cm=a/(b*Math.E),t1=ri(1,8),C=(t)=>a*t*Math.exp(-b*t);
return CXP("concentration",P("Après la prise d'un comprimé, la concentration d'un médicament dans le sang vaut "+M("C(t) = "+a+"t\\,e^{-"+D(b)+"t}")+" (mg/L, "+M("t")+" en heures).",
[["a) Instant où la concentration est maximale (h)",tm],["b) Concentration la plus élevée (mg/L, au centième)",r2c(Cm),0.01],["c) Concentration après "+t1+" h (mg/L, au centième)",r2c(C(t1)),0.01]],
["Dérivée d'un produit : \\(C'(t) = "+a+"e^{−"+D(b)+"t} − "+(a*b===1?"":D(+(a*b).toFixed(4)))+"t e^{−"+D(b)+"t} = "+a+"e^{−"+D(b)+"t}(1 − "+D(b)+"t)\\).","\\(e^{…} > 0\\) : C' change de signe en 1 − "+T(b)+"t = 0."],
"a) "+M("1 - "+D(b)+"t = 0 \\iff t = "+D(tm))+" h. b) "+M("C("+D(tm)+") = "+D(a*tm)+"e^{-1} \\approx "+D(r2c(Cm)))+" mg/L. c) "+M("C("+t1+") = "+a*t1+"e^{-"+D(+(b*t1).toFixed(4))+"} \\approx "+D(r2c(C(t1))))+" mg/L."));
},
()=>{
let a,x1;do{a=R.nz(-3,4);x1=ri(-2,3);}while(x1===a-1);
return CXP("xexp",P("Soit "+M("f(x) = ("+xm(a)+")e^x")+".",
[["a) "+M("f'("+x1+")")+" (au centième)",r2c((x1-a+1)*Math.exp(x1)),0.01],["b) Abscisse du minimum de "+M("f"),a-1],["c) Valeur du minimum (au centième)",r2c(-Math.exp(a-1)),0.01]],
["Dérivée d'un produit : (uv)' = u'v + uv', avec (eˣ)' = eˣ.","\\(f'(x) = ("+xmT(a-1)+")e^x\\) : \\(e^x > 0\\), le signe de \\(f'\\) est celui de "+xmT(a-1)+"."],
M("f'(x) = e^x + ("+xm(a)+")e^x = ("+xm(a-1)+")e^x")+". a) "+M("f'("+x1+") = "+(x1-a+1)+"e^{"+x1+"} \\approx "+D(r2c((x1-a+1)*Math.exp(x1))))+". b) "+M("x = "+(a-1))+" (f' passe de − à +). c) "+M("f("+(a-1)+") = -e^{"+(a-1)+"} \\approx "+D(r2c(-Math.exp(a-1))))+"."));
});

for(const id of["primitives","croissance","condbayes","varalea","binomiale","lnexp"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}
})();

