
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{
volrev:[
()=>{
let k,H,V,V0;do{k=pk([2,3,4,5,6]);H=ri(6,12);V=(Math.PI*k*H*H)/ 2;V0=10*ri(Math.ceil(V/ 50),Math.floor((0.85*V)/ 10));}while(Math.abs(V0-V/ 2)<5||k*H>20);
const h0=Math.sqrt((2*V0)/(Math.PI*k)),hm=H/ Math.SQRT2;
return P("Un verre a la forme du solide obtenu en faisant tourner la courbe "+M("y = \\sqrt{"+k+"x}")+" autour de l'axe des abscisses, pour "+M("x")+" de "+M(0)+" (le fond) à "+M(H)+" cm (le bord).",
[["a) Contenance du verre (cm³, à l'unité)",V,1],["b) Hauteur du liquide quand on y verse "+M(V0)+" cm³ (cm, au dixième)",h0,0.1],["c) Hauteur du liquide quand le verre est à moitié plein (cm, au dixième)",hm,0.1]],
["Volume de révolution : V = π ∫ y² dx. Ici \\(y^2 = "+k+"x\\).",
"Rempli jusqu'à la hauteur h : \\(V(h) = \\pi \\cdot "+k+"h^2 \\div 2\\). b) et c) Résous V(h) = le volume voulu (garde \\(h > 0\\))."],
"a) "+M("\\pi \\int_0^{"+H+"} "+k+"x\\,dx = \\pi \\cdot "+fx((k*H*H)/ 2)+" \\approx "+nb(Math.round(V)))+" cm³. b) "+M("\\frac{"+k+"\\pi h^2}{2} = "+V0+" \\iff h = \\sqrt{\\frac{"+2*V0+"}{"+k+"\\pi}} \\approx "+D(r1(h0)))+" cm. c) "+M("h^2 = \\frac{"+H*H+"}{2}")+", "+M("h = \\frac{"+H+"}{\\sqrt{2}} \\approx "+D(r1(hm)))+" cm (et non "+M(D(H/ 2))+" : le verre s'évase).");
},
],

matrices:[
()=>{
let a,b,c,d,x,y,det,m;
do{a=R.nz(-6,6);b=R.nz(-6,6);c=R.nz(-6,6);d=R.nz(-6,6);x=R.nz(-7,7);y=R.nz(-7,7);det=a*d-b*c;m=(b*c)/ a;}
while(Math.abs(det)<2||Math.abs(det)>15||!Number.isInteger(m)||m===d||m===0||x===y||Math.abs(a)===1&&Math.abs(b)===1);
const e=a*x+b*y,f=c*x+d*y;
const sys=M("\\begin{cases} "+poly([a,0]).replace(/x$/,"x")+(b<0?" - "+(b===-1?"":-b):" + "+(b===1?"":b))+"y = "+e+" \\\\ "+poly([c,0]).replace(/x$/,"x")+(d<0?" - "+(d===-1?"":-d):" + "+(d===1?"":d))+"y = "+f+" \\end{cases}");
return P("On résout le système "+sys+" à l'aide de sa matrice "+M("A = \\begin{pmatrix} "+a+" & "+b+" \\\\ "+c+" & "+d+" \\end{pmatrix}")+".",
[["a) "+M("\\det A"),det],["b) "+M("x"),x],["c) "+M("y"),y],["d) On remplace le coefficient "+M(d)+" de "+M("y")+" (2e équation) par "+M("m")+". Pour quelle valeur de "+M("m")+" le système n'a-t-il plus une solution unique ?",m]],
["det A = "+tT(a)+" · "+tT(d)+" − "+tT(b)+" · "+tT(c)+". Cramer : x = det(A remplacée colonne 1 par les seconds membres) ÷ det A, idem pour y avec la colonne 2.",
"d) Il n'y a plus de solution unique quand le déterminant est nul : "+tT(a)+" · m − "+tT(b)+" · "+tT(c)+" = 0."],
"a) "+M(pr(a)+" \\cdot "+pr(d)+" - "+pr(b)+" \\cdot "+pr(c)+" = "+det)+". b) "+M("x = \\frac{"+pr(e)+" \\cdot "+pr(d)+" - "+pr(b)+" \\cdot "+pr(f)+"}{"+det+"} = \\frac{"+(e*d-b*f)+"}{"+det+"} = "+x)+". c) "+M("y = \\frac{"+pr(a)+" \\cdot "+pr(f)+" - "+pr(e)+" \\cdot "+pr(c)+"}{"+det+"} = \\frac{"+(a*f-e*c)+"}{"+det+"} = "+y)+". d) "+M(pr(a)+"m - "+pr(b*c)+" = 0 \\iff m = "+m)+".");
},
],

normale:[
()=>{
const hh={1:34,2:47.5,3:49.85};
const mu=pk([250,500,750,1000]),s=ri(2,8);
let k1,k2;do{k1=pk([1,2,3]);k2=pk([1,2,3]);}while(k1===k2);
const k3=pk([1,2]),pa=hh[k1]+hh[k2],pb=50-hh[k3],N=2000;
return P("Une machine remplit des paquets ; leur masse "+M("X")+" suit une loi normale de moyenne "+M(mu+" \\text{ g}")+" et d'écart-type "+M(s+" \\text{ g}")+".",
[["a) "+M("P("+(mu-k1*s)+" \\leq X \\leq "+(mu+k2*s)+")")+" en %",pa],["b) Sur "+M(nb(N))+" paquets, combien pèsent plus de "+M(mu+k3*s+" \\text{ g}")+" ?",(N*pb)/ 100],["c) On veut que seulement 2,5 % des paquets pèsent moins de "+M(mu-s+" \\text{ g}")+", sans changer l'écart-type. Nouvelle moyenne (g)",mu+s]],
["Exprime chaque borne en écarts-types depuis la moyenne. Règle : 68 % à ±1σ, 95 % à ±2σ, 99,7 % à ±3σ, et la courbe est symétrique (moitiés : 34 %, 47,5 %, 49,85 %).",
"b) Au-dessus de μ + "+k3+"σ : 50 % − "+T(hh[k3])+" %. c) 2,5 % en dessous, c'est μ − 2σ : il faut "+(mu-s)+" = μ' − 2 · "+s+"."],
"a) "+M((mu-k1*s)+" = \\mu - "+k1+"\\sigma")+" et "+M((mu+k2*s)+" = \\mu + "+k2+"\\sigma")+" : "+M(D(hh[k1])+" + "+D(hh[k2])+" = "+D(pa)+"\\,\\%")+". b) "+M(D(pb)+"\\,\\% \\cdot "+nb(N)+" = "+nb((N*pb)/ 100))+" paquets. c) "+M("\\mu' - 2 \\cdot "+s+" = "+(mu-s)+" \\iff \\mu' = "+(mu+s))+" g.");
},
],

translin:[
()=>{
const[nom,fm,df]=pk([["la rotation de 90° autour de O (sens trigonométrique)",(x,y)=>[-y,x],1],["la rotation de −90° autour de O",(x,y)=>[y,-x],1],["la symétrie d'axe Ox",(x,y)=>[x,-y],-1],["la symétrie d'axe \\(y = x\\)",(x,y)=>[y,x],-1]]);
const k=pk([-3,-2,2,3,4]);
let A,B,C,ar;do{A=[ri(-3,3),ri(-3,3)];B=[ri(-4,5),ri(-4,5)];C=[ri(-4,5),ri(-4,5)];ar=Math.abs((B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]))/ 2;}while(ar<2||B[0]===0||B[1]===0||Math.abs(B[0])===Math.abs(B[1]));
const fB=fm(...B),gfB=fB.map((v)=>k*v),det=k*k*df;
return P(M("f")+" est "+nom+", puis "+M("g")+" l'homothétie de centre O et de rapport "+M(k)+". On considère le triangle "+M("A("+A.join(" ; ")+")")+", "+M("B("+B.join(" ; ")+")")+", "+M("C("+C.join(" ; ")+")")+".",
[["a) Abscisse de "+M("(g \\circ f)(B)"),gfB[0]],["b) Déterminant de la matrice de "+M("g \\circ f"),det],["c) Aire de l'image du triangle par "+M("g \\circ f"),Math.abs(det)*ar]],
["Écris la matrice de f (images de (1 ; 0) et (0 ; 1)), celle de g ("+k+" · identité), puis applique f d'abord, g ensuite.",
"\\(\\det(g \\circ f) = \\det g \\cdot \\det f\\). L'aire est multipliée par \\(|\\det|\\) ; aire de \\(ABC\\) : \\(|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})| \\div 2\\)."],
"a) "+M("f(B) = ("+fB.join(" ; ")+")")+", "+M("(g \\circ f)(B) = ("+gfB.join(" ; ")+")")+". b) "+M(k*k+" \\cdot "+pr(df)+" = "+det)+". c) Aire de "+M("ABC")+" : "+M(D(ar))+" ; image : "+M(Math.abs(det)+" \\cdot "+D(ar)+" = "+D(Math.abs(det)*ar))+".");
},
]
});
ADD("volrev","verre",
()=>{
const R0=pk([6,7,8,9,10,12]),h=ri(2,R0-1),Vt=(2/ 3)*Math.PI*R0**3,Vh=(Math.PI*h*h*(3*R0-h))/ 3;
return CXP("bol",P("Un bol est une demi-boule de rayon "+M(R0)+" cm : on l'obtient en faisant tourner "+M("y = \\sqrt{"+R0*R0+" - x^2}")+" autour de l'axe des abscisses, pour "+M("x")+" de "+M(0)+" à "+M(R0)+" (le fond est en "+M("x = "+R0)+").",
[["a) Contenance du bol (cm³, à l'unité)",r0(Vt),1],["b) Volume de soupe quand elle atteint "+M(h)+" cm de hauteur, entre "+M("x = "+(R0-h))+" et "+M("x = "+R0)+" (cm³, à l'unité)",r0(Vh),1],["c) Quel pourcentage du bol est rempli quand la soupe atteint "+M(h)+" cm ? (%, au dixième)",r1((100*Vh)/ Vt),0.1]],
["V = π ∫ y² dx avec y² = "+R0*R0+" − x². Une primitive : "+R0*R0+"x − x³/3.","b) Intègre entre "+(R0-h)+" et "+R0+"."],
"a) "+M("\\pi \\int_0^{"+R0+"} ("+R0*R0+" - x^2)\\,dx = \\pi \\cdot "+fx((2*R0**3)/ 3)+" \\approx "+nb(r0(Vt)))+" cm³. b) "+M("\\pi \\left["+R0*R0+"x - \\frac{x^3}{3}\\right]_{"+(R0-h)+"}^{"+R0+"} \\approx "+nb(r0(Vh)))+" cm³. c) "+M("\\approx "+D(r1((100*Vh)/ Vt))+"\\,\\%")+"."));
},
()=>{
const k=pk([0.4,0.5,0.6,0.75,0.8]),H=ri(8,16),V=(Math.PI*k*k*H**3)/ 3,hm=H/ Math.cbrt(2);
return CXP("entonnoir",P("Un entonnoir est obtenu en faisant tourner la droite "+M("y = "+D(k)+"x")+" autour de l'axe des abscisses, pour "+M("x")+" de "+M(0)+" (la pointe) à "+M(H)+" cm (le bord).",
[["a) Rayon du bord de l'entonnoir (cm)",k*H],["b) Volume de l'entonnoir (cm³, au dixième)",r1(V),0.1],["c) Hauteur du liquide, depuis la pointe, quand l'entonnoir (bouché) est à moitié plein (cm, au dixième)",r1(hm),0.1]],
["\\(V = π \\int_0^{"+H+"} ("+D(k)+"x)^2 dx = π · "+D(+(k*k).toFixed(4))+" · x^3/3\\) entre 0 et "+H+".","c) Jusqu'à la hauteur h, le volume vaut \\(\\pi \\cdot "+D(+(k*k).toFixed(4))+" \\cdot \\frac{h^3}{3}\\) : il faut \\(h^3 = "+H+"^3 \\div 2\\)."],
"a) "+M(D(k)+" \\cdot "+H+" = "+D(k*H))+" cm. b) "+M("\\pi \\cdot "+D(+(k*k).toFixed(4))+" \\cdot \\frac{"+H+"^3}{3} \\approx "+D(r1(V)))+" cm³. c) "+M("h = \\frac{"+H+"}{\\sqrt[3]{2}} \\approx "+D(r1(hm)))+" cm."));
});
TAGS("appllin","noyau");
ADDX("appllin",
()=>{
let a,b,c,d;do{a=R.nz(-4,4);b=ri(-4,4);c=ri(-4,4);d=R.nz(-4,4);}while(a*d-b*c===0||Math.abs(a*d-b*c)===1||b===0&&c===0);
const det=a*d-b*c,S=pk([3,4.5,6,7.5,10]);
return CXP("aire",P("L'application linéaire "+M("f")+" a pour matrice "+M("A = \\begin{pmatrix} "+a+" & "+b+" \\\\ "+c+" & "+d+" \\end{pmatrix}")+". Elle transforme le carré unité "+M("OIKJ")+" ("+M("I(1 \\,;\\, 0)")+", "+M("J(0 \\,;\\, 1)")+") en un parallélogramme.",
[["a) "+M("\\det A"),det],["b) Aire de l'image du carré unité",Math.abs(det)],["c) Aire de l'image d'un triangle d'aire "+M(D(S)),Math.abs(det)*S]],
["\\(\\det A = a \\cdot d - b \\cdot c\\).","Une application linéaire multiplie toutes les aires par |det A|."],
"a) "+M(pr(a)+" \\cdot "+pr(d)+" - "+pr(b)+" \\cdot "+pr(c)+" = "+det)+". b) "+M("|"+det+"| = "+Math.abs(det))+". c) "+M(Math.abs(det)+" \\cdot "+D(S)+" = "+D(Math.abs(det)*S))+"."));
},
()=>{
let a,b,c,d,x,y;do{a=R.nz(-5,5);b=R.nz(-5,5);c=R.nz(-5,5);d=R.nz(-5,5);x=R.nz(-6,6);y=R.nz(-6,6);}while(a*d-b*c===0||Math.abs(a*d-b*c)>20);
const p=a*x+b*y,q=c*x+d*y;
return CXP("antecedent",P("L'application linéaire "+M("f")+" a pour matrice "+M("A = \\begin{pmatrix} "+a+" & "+b+" \\\\ "+c+" & "+d+" \\end{pmatrix}")+". On cherche le vecteur "+M("(x \\,;\\, y)")+" dont l'image est "+M("("+p+" \\,;\\, "+q+")")+".",
[["a) "+M("\\det A"),a*d-b*c],["b) "+M("x"),x],["c) "+M("y"),y]],
["det A ≠ 0 : f est bijective, l'antécédent existe et il est unique.","Résous le système "+pT([a,0])+(b<0?" − ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"y = "+T(p)+" et "+pT([c,0])+(d<0?" − ":" + ")+(Math.abs(d)===1?"":Math.abs(d))+"y = "+T(q)+" (Cramer ou A⁻¹)."],
"a) "+M(pr(a)+" \\cdot "+pr(d)+" - "+pr(b)+" \\cdot "+pr(c)+" = "+(a*d-b*c))+". b) "+M("x = \\frac{"+pr(p)+" \\cdot "+pr(d)+" - "+pr(b)+" \\cdot "+pr(q)+"}{"+(a*d-b*c)+"} = "+x)+". c) "+M("y = \\frac{"+pr(a)+" \\cdot "+pr(q)+" - "+pr(p)+" \\cdot "+pr(c)+"}{"+(a*d-b*c)+"} = "+y)+"."));
});
ADD("normale","paquets",
()=>{
const mu=ri(165,178),s=ri(5,8),N=pk([400,1000,2000]);let k1,k2;do{k1=pk([1,2]);k2=pk([1,2,3]);}while(k1===k2);
return CXP("tailles",P("La taille "+M("X")+" des jeunes de 18 ans d'une région suit une loi normale de moyenne "+M(mu+" \\text{ cm}")+" et d'écart-type "+M(s+" \\text{ cm}")+".",
[["a) "+M("P("+(mu-k1*s)+" \\leq X \\leq "+(mu+k2*s)+")")+" en %",HH[k1]+HH[k2]],["b) Sur "+M(nb(N))+" jeunes, combien mesurent plus de "+M(mu+2*s)+" cm ?",(N*2.5)/ 100],["c) Taille dépassée par 16 % des jeunes (cm)",mu+s]],
["Exprime chaque borne en écarts-types depuis la moyenne. Règle : 68 % à ±1σ, 95 % à ±2σ, 99,7 % à ±3σ ; la courbe est symétrique.","Au-delà de μ + 2σ : (100 − 95) ÷ 2 = 2,5 %. Au-delà de μ + σ : (100 − 68) ÷ 2 = 16 %."],
"a) "+M(D(HH[k1])+" + "+D(HH[k2])+" = "+D(HH[k1]+HH[k2]))+" %. b) "+M(nb(N)+" \\cdot 0{,}025 = "+D((N*2.5)/ 100))+" jeunes. c) "+M("\\mu + \\sigma = "+(mu+s))+" cm."));
},
()=>{
const mu=ri(20,45),s=pk([2,3,4,5]),k=pk([1,2,3]),Nj=pk([160,180,200]),late={1:16,2:2.5,3:0.15}[k];
return CXP("trajet",P("La durée "+M("X")+" du trajet en bus d'un élève suit une loi normale de moyenne "+M(mu)+" min et d'écart-type "+M(s)+" min. Il part "+M(mu+k*s)+" min avant le début des cours.",
[["a) Probabilité d'arriver à l'heure, en %",100-late],["b) Sur "+Nj+" jours d'école, nombre de retards attendus (au dixième)",r1((Nj*late)/ 100),0.1],["c) Combien de minutes avant le début des cours doit-il partir pour être à l'heure 97,5 % du temps ?",mu+2*s]],
[(mu+k*s)+" min = μ + "+k+"σ. Règle : 68 % à ±1σ, 95 % à ±2σ, 99,7 % à ±3σ, et symétrie.","Au-delà de μ + kσ : (100 − pourcentage central) ÷ 2."],
"a) "+M("P(X \\leq \\mu + "+(k===1?"":k)+"\\sigma) = 100 - "+D(late)+" = "+D(100-late))+" %. b) "+M(Nj+" \\cdot "+D(late/ 100)+" = "+D((Nj*late)/ 100))+" retards. c) "+M("\\mu + 2\\sigma = "+(mu+2*s))+" min."));
});

for(const id of["volrev","appllin","normale"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}
})();

