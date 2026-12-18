
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{

croissexp:[
()=>{
const C0=500*ri(4,30),r=pk([1.5,2,2.5,3,3.5,4]),n=ri(5,15),N=pk([10,12,15,20,25]);
const Vn=C0*(1+r/ 100)**n,nd=Math.ceil(Math.log(2)/ Math.log(1+r/ 100)),rN=(Math.pow(2,1/ N)-1)*100;
return P("Un capital de "+M(nb(C0))+" CHF est placé à "+M(D(r)+"\\,\\%")+" d'intérêts composés par an.",
[["a) Valeur après "+n+" ans (CHF, au centime)",Vn,0.01],["b) Nombre d'années entières pour que le capital double",nd],["c) Taux annuel qu'il faudrait pour doubler en "+N+" ans (%, au centième)",rN,0.01]],
["Capital après n années : C₀ · "+T(1+r/ 100)+"ⁿ. Doubler : "+T(1+r/ 100)+"ⁿ ≥ 2 (logarithme), puis l'entier supérieur.","c) Cherche \\(q\\) tel que \\(q^{"+N+"} = 2\\) : \\(q = 2^{1/"+N+"}\\), taux = \\((q - 1) \\cdot 100\\)."],
"a) "+M(nb(C0)+" \\cdot "+D(1+r/ 100)+"^{"+n+"} \\approx "+nb(r2c(Vn)))+" CHF. b) "+M("n \\geq \\frac{\\log 2}{\\log "+D(1+r/ 100)+"} \\approx "+D(r2c(Math.log(2)/ Math.log(1+r/ 100))))+" : "+M(nd)+" ans. c) "+M("2^{1/"+N+"} \\approx "+D(+Math.pow(2,1/ N).toFixed(5)))+" : "+M(D(r2c(rN))+"\\,\\%")+".");
},
],
eqexp:[
()=>{
let a,X2;do{a=ri(1,4);X2=pk([-3,-2,-1,3,5,6,7]);}while(X2===2**a||X2===-(2**a));
const X1=2**a,s=X1+X2,p=X1*X2,sols=X2>0?[a,Math.log2(X2)]:[a];
return P("On résout "+M("4^x "+(s<0?"+ "+-s:"- "+s)+" \\cdot 2^x "+(p<0?"- "+-p:"+ "+p)+" = 0")+" en posant "+M("X = 2^x")+".",
[["a) Nombre de solutions x",sols.length],["b) Plus grande solution x (au centième)",Math.max(...sols),0.01]],
["\\(4^x = (2^x)^2 = X^2\\) : l'équation devient \\(X^2\\) "+(s<0?"+ "+-s:"− "+s)+"X "+(p<0?"− "+-p:"+ "+p)+" = 0.","Résous en X, puis \\(2^x = X\\) : impossible si \\(X \\le 0\\) ; sinon \\(x = \\log X \\div \\log 2\\)."],
M("X^2 "+(s<0?"+ "+-s:"- "+s)+"X "+(p<0?"- "+-p:"+ "+p)+" = (X - "+X1+")(X "+(X2<0?"+ "+-X2:"- "+X2)+") = 0")+". "+M("2^x = "+X1)+" donne "+M("x = "+a)+(X2>0?" ; "+M("2^x = "+X2)+" donne "+M("x = \\frac{\\log "+X2+"}{\\log 2} \\approx "+D(r2c(Math.log2(X2))))+" : 2 solutions.":" ; "+M("2^x = "+X2)+" est impossible ("+M("2^x > 0")+") : une seule solution."));
},
],

eqlog:[
()=>{
const B=pk([2,2,3]);let i,j;do{i=ri(2,B===2?5:3);j=ri(1,i-1);}while(false);
const n=i+j,r=B**i,a=r-B**j,rej=-(B**j);
return Object.assign(P("On résout "+M("\\log_"+B+" x + \\log_"+B+"(x - "+a+") = "+n)+".",
[["a) Domaine : x doit être plus grand que",a],["b) Solution retenue",r],["c) Combien de solutions a l'équation "+M("\\log_"+B+"\\big(x(x - "+a+")\\big) = "+n)+" ?",2]],
["Domaine : les deux logarithmes doivent exister. Puis \\(\\log_{"+B+"} u + \\log_{"+B+"} v = \\log_{"+B+"}(uv)\\), et \\(\\log_{"+B+"} w = "+n+"\\) ⇔ \\(w = "+B+"^{"+n+"} = "+B**n+"\\).",
"x(x − "+a+") = "+B**n+" ⇔ x² − "+a+"x − "+B**n+" = 0. Vérifie chaque solution dans le domaine. c) Ici seul le produit doit être positif : le domaine est plus grand."],
"a) "+M("x > 0")+" et "+M("x > "+a)+". b) "+M("x^2 - "+a+"x - "+B**n+" = (x - "+r+")(x + "+-rej+") = 0")+" : "+M(r)+" convient, "+M(rej)+" est rejetée. c) "+M("x(x - "+a+") > 0")+" aussi pour "+M("x = "+rej)+" : 2 solutions (les deux équations ne sont pas équivalentes)."),{ctx:"base"+B});
},
()=>{
let x0,a,b,k;do{k=ri(1,3);a=ri(1,6);x0=a+ri(1,4);b=2**k*(x0-a)-x0;}while(b<=0||b>30);
return Object.assign(P("On résout "+M("\\log_2(x + "+b+") - \\log_2(x - "+a+") = "+k)+".",
[["a) Domaine : x doit être plus grand que",a],["b) Solution",x0],["c) Valeur de "+M("\\frac{x + "+b+"}{x - "+a+"}")+" pour cette solution",2**k]],
["Domaine : \\(x + "+b+" > 0\\) et \\(x - "+a+" > 0\\). Puis log₂ u − log₂ v = log₂\\(\\left(\\frac{u}{v}\\right)\\).","\\((x + "+b+") ÷ (x − "+a+") = 2^{"+k+"} = "+2**k+"\\) : produit en croix."],
"a) "+M("x > "+a)+" (alors "+M("x + "+b+" > 0")+" aussi). b) "+M("x + "+b+" = "+2**k+"(x - "+a+") \\iff "+(2**k-1===1?"":2**k-1)+"x = "+(b+2**k*a))+", "+M("x = "+x0)+" (dans le domaine). c) "+M("\\frac{"+(x0+b)+"}{"+(x0-a)+"} = "+2**k)+"."),{ctx:"quotient"});
},
],
scalmp:[
()=>{
let A,B,C,u,v;do{A=[ri(-4,3),ri(-4,3)];B=[ri(-5,6),ri(-5,6)];C=[ri(-5,6),ri(-5,6)];u=[B[0]-A[0],B[1]-A[1]];v=[C[0]-A[0],C[1]-A[1]];}
while(u[0]*v[1]-u[1]*v[0]===0||Math.hypot(...u)<3||Math.hypot(...v)<3||u[0]*v[0]+u[1]*v[1]===0);
const ps=u[0]*v[0]+u[1]*v[1],ang=deg(Math.acos(ps/(Math.hypot(...u)*Math.hypot(...v)))),aire=Math.abs(u[0]*v[1]-u[1]*v[0])/ 2;
return P("Triangle "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+", "+M("B("+B[0]+" \\,;\\, "+B[1]+")")+", "+M("C("+C[0]+" \\,;\\, "+C[1]+")")+".",
[["a) "+M("\\overrightarrow{AB} \\cdot \\overrightarrow{AC}"),ps],["b) Angle du triangle en A (°, au dixième)",ang,0.1],["c) Aire du triangle",aire]],
["Composantes de AB et AC, puis produit scalaire ; cos Â = (AB · AC) ÷ (‖AB‖ · ‖AC‖).","Aire = ½ · ‖AB‖ · ‖AC‖ · sin Â, ou ½ · |déterminant de AB et AC|."],
M("\\overrightarrow{AB} = ("+u[0]+" \\,;\\, "+u[1]+")")+", "+M("\\overrightarrow{AC} = ("+v[0]+" \\,;\\, "+v[1]+")")+". a) "+M(ps)+". b) "+M("\\cos \\hat{A} = \\frac{"+ps+"}{\\sqrt{"+(u[0]**2+u[1]**2)+"} \\sqrt{"+(v[0]**2+v[1]**2)+"}}")+", "+M("\\hat{A} \\approx "+D(r1(ang))+"°")+(ps<0?" (obtus : produit scalaire négatif)":"")+". c) "+M("\\frac{1}{2}|"+u[0]+" \\cdot "+pr(v[1])+" - "+pr(u[1])+" \\cdot "+pr(v[0])+"| = "+D(aire))+".");
},
],
polymp:[
()=>{
let r0,p,q;do{r0=pk([1,-1,2,-2]);p=R.nz(-6,6);q=R.nz(-6,6);}while(new Set([r0,p,q]).size<3||Math.abs(p)<=2&&Math.abs(q)<=2);
const cs=[1,-(r0+p+q),r0*p+r0*q+p*q,-r0*p*q],E=(x)=>(x-r0)*(x-p)*(x-q),neg=cntInt((x)=>E(x)<0);
return P("Soit "+M("P(x) = "+poly(cs))+".",
[["a) Plus petit zéro de P",Math.min(r0,p,q)],["b) Plus grand zéro de P",Math.max(r0,p,q)],["c) Combien d'entiers x de −10 à 10 vérifient "+M("P(x) < 0")+" ?",neg]],
["Cherche un zéro « évident » parmi ±1, ±2 (diviseurs du terme constant), puis divise P par (x − ce zéro) (Horner).","Le quotient est un trinôme : factorise-le. Pour b) : tableau de signes avec les trois zéros."],
M("P("+r0+") = 0")+", "+M("P(x) = ("+xm(r0)+")("+poly([1,-(p+q),p*q])+") = ("+xm(r0)+")("+xm(p)+")("+xm(q)+")")+". a) et b) Zéros "+M([r0,p,q].sort((u,v)=>u-v).join(" \\,;\\, "))+". c) "+M("P(x) < 0")+" à gauche du plus petit zéro et entre les deux autres : "+M(neg)+" entiers.");
},
],

eqabs:[
()=>{
let a,c,s1,s2,b,d,ok;
do{a=pk([2,3,4]);c=pk([1,-1,2,-2]);s1=ri(-6,6);s2=ri(-6,6);
d=((a-c)*s1-(a+c)*s2)/ 2;b=(-(a-c)*s1-(a+c)*s2)/ 2;ok=[s1,s2].filter((x)=>c*x+d>=0);
}while(Math.abs(c)===a||s1===s2||!Number.isInteger(d)||!Number.isInteger(b)||b===0||d===0||ok.length===0);
const lim=-d/ c;
return P("On résout "+M("|"+poly([a,b])+"| = "+poly([c,d]))+".",
[["a) Une valeur absolue n'est jamais négative : il faut "+M(poly([c,d])+" \\geq 0")+", c'est-à-dire "+M("x "+(c>0?"\\geq":"\\leq")+" \\ldots")+" Donne la borne (fraction acceptée).",lim],
["b) Solution(s) de l'équation (séparées par « ; »)",SET(ok)]],
["|A| = B ⇔ (\\(A = B\\) ou \\(A = -B\\)), à condition que \\(B \\ge 0\\). Résous les deux équations du 1er degré.",
"Puis garde seulement les solutions qui vérifient la condition de a) (le membre de droite positif ou nul)."],
"a) "+M(poly([c,d])+" \\geq 0 \\iff x "+(c>0?"\\geq ":"\\leq ")+fx(lim))+". b) "+M(poly([a,b])+" = "+poly([c,d]))+" donne "+M("x = "+s1)+(ok.includes(s1)?" (convient)":" (rejeté)")+" ; "+M(poly([a,b])+" = "+poly([-c,-d]))+" donne "+M("x = "+s2)+(ok.includes(s2)?" (convient)":" (rejeté)")+".");
},
()=>{
let p,q,L;do{p=ri(0,15);q=p+ri(3,12);L=q-p+ri(1,12);}while(false);
const xs=[(p+q-L)/ 2,(p+q+L)/ 2];
return P("Sur une route rectiligne, le village A est au km "+M(p)+" et le village B au km "+M(q)+". On veut construire une station au km "+M("x")+" de sorte que "+M("|x - "+p+"| + |x - "+q+"| = "+L)+" (somme des distances aux deux villages).",
[["a) Plus petite somme possible des deux distances (km)",q-p],["b) Positions "+M("x")+" possibles (séparées par « ; »)",SET(xs)]],
["Entre les deux villages, la somme vaut toujours "+(q-p)+" km. Pour "+L+" km, la station est donc à l'extérieur de ["+p+" ; "+q+"].",
"À droite de B : \\((x - "+p+") + (x - "+q+") = "+L+"\\). À gauche de A : \\(("+p+" - x) + ("+q+" - x) = "+L+"\\)."],
"a) Si "+M(p+" \\leq x \\leq "+q)+", "+M("(x - "+p+") + ("+q+" - x) = "+(q-p))+". b) "+M("2x - "+(p+q)+" = "+L)+" : "+M("x = "+D(xs[1]))+" ; "+M((p+q)+" - 2x = "+L)+" : "+M("x = "+D(xs[0]))+".");
},
],
logprop:[
()=>{
const n=pk([3,5,6,7]);let i,j;do{i=ri(0,4);j=ri(0,4);}while(i===j||i+j<2);
const m1=n*2**i,k1=n*2**j;
const pairs=[];for(let u=2;u<=40;u++)for(let v=u+1;v<=40;v++)if((u*v)%(u+v)===0)pairs.push([u,v]);
const[x1,x2]=pk(pairs),a=(x1*x2)/(x1+x2),b=x1+x2;
return P("Deux calculs avec les propriétés des logarithmes.",
[["a) "+M("A = \\log_2 "+m1+" + \\log_2 "+k1+" - 2\\log_2 "+n)+" (sans calculatrice)",i+j],
["b) On résout "+M("2\\log x - \\log(x - "+a+") = \\log "+b)+". Domaine : "+M("x")+" doit être plus grand que",a],
["c) Solutions de cette équation (séparées par « ; »)",SET([x1,x2])]],
["log u + log v = log(uv), log u − log v = log(u ÷ v), k · log u = log(uᵏ). a) Regroupe tout en un seul log₂.",
"b) Les deux logarithmes doivent exister. c) log(x² ÷ (x − "+a+")) = log "+b+" ⇔ x² = "+b+"(x − "+a+"). Équation du 2e degré ; vérifie ensuite le domaine."],
"a) "+M("A = \\log_2 \\frac{"+m1+" \\cdot "+k1+"}{"+n*n+"} = \\log_2 "+2**(i+j)+" = "+(i+j))+". b) "+M("x > 0")+" et "+M("x > "+a)+". c) "+M("x^2 = "+b+"x - "+a*b+" \\iff (x - "+x1+")(x - "+x2+") = 0")+" : les deux sont plus grandes que "+M(a)+", "+M("S = \\{"+x1+" \\,;\\, "+x2+"\\}")+".");
},
],
logdef:[
()=>{
let L1,N,dl,j;do{L1=ri(50,85);N=ri(3,12);dl=pk([4,6,7,8,9,12,13,14]);j=ri(2,4);}while(N===10);
const LN=L1+10*Math.log10(N),Nreq=Math.ceil(10**(dl/ 10));
return P("Le niveau sonore vaut "+M("L = 10\\log\\frac{I}{I_0}")+" (en dB), où "+M("I")+" est l'intensité du son. Une machine produit "+M(L1)+" dB ; des machines identiques ajoutent leurs intensités.",
[["a) Niveau sonore de "+M(N)+" machines (dB, au dixième)",LN,0.1],["b) Nombre minimal de machines pour atteindre "+M(L1+dl)+" dB",Nreq],
["c) Un son de "+M(L1+10*j)+" dB est combien de fois plus intense qu'une machine ?",10**j]],
["N machines : intensité \\(N \\cdot I\\), donc \\(L = 10\\log(N \\cdot I \\div I_0) = "+L1+" + 10\\log N\\).",
"b) \\("+L1+" + 10\\log N \\ge "+(L1+dl)+" \\iff \\log N \\ge "+D(dl/ 10)+" \\iff N \\ge 10^{"+D(dl/ 10)+"}\\) ; prends l'entier supérieur. c) +10 dB = intensité × 10."],
"a) "+M(L1+" + 10\\log "+N+" \\approx "+D(r1(LN)))+" dB. b) "+M("N \\geq 10^{"+D(dl/ 10)+"} \\approx "+D(r2c(10**(dl/ 10))))+" : "+M(Nreq)+" machines. c) "+M("10\\log k = "+10*j+" \\iff k = 10^{"+j+"} = "+nb(10**j))+".");
},
()=>{
let c,n,F,dp;do{c=pk([2,3,4,5,6,8]);n=ri(2,6);F=pk([4,20,50,200]);dp=pk([0.5,1.5,2.5]);}while(false);
const ph=n-Math.log10(c),ph2=ph+Math.log10(F);
return P("Le pH d'une solution vaut "+M("\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]")+" (concentration en mol/L). Une solution contient "+M(c+" \\cdot 10^{-"+n+"}")+" mol/L d'ions "+M("\\text{H}_3\\text{O}^+")+".",
[["a) pH de la solution (au centième)",ph,0.01],["b) pH après l'avoir diluée "+M(F)+" fois (au centième)",ph2,0.01],
["c) Une solution est plus acide de "+M(D(dp))+" unité"+(dp>=2?"s":"")+" de pH : sa concentration est combien de fois plus grande ? (au dixième)",10**dp,0.1]],
["\\(\\log(a \\cdot 10^{-n}) = \\log a - n\\). Diluer "+F+" fois divise la concentration par "+F+".",
"b) \\(-\\log(c \\div "+F+") = -\\log c + \\log "+F+"\\) : le pH augmente de \\(\\log "+F+"\\). c) pH plus petit de "+T(dp)+" : concentration multipliée par \\(10^{"+D(dp)+"}\\)."],
"a) "+M("-\\log("+c+" \\cdot 10^{-"+n+"}) = "+n+" - \\log "+c+" \\approx "+D(r2c(ph)))+". b) "+M(D(r2c(ph))+" + \\log "+F+" \\approx "+D(r2c(ph2)))+". c) "+M("10^{"+D(dp)+"} \\approx "+D(r1(10**dp)))+".");
},
],
vectmp:[
()=>{
let A,B,C,u,v,q0;
do{A=[ri(-5,5),ri(-5,5)];B=[ri(-5,6),ri(-5,6)];C=[ri(-5,6),ri(-5,6)];u=[B[0]-A[0],B[1]-A[1]];v=[C[0]-B[0],C[1]-B[1]];q0=R.nz(-6,6);}
while(u[0]*v[1]-u[1]*v[0]===0||u[0]===0||u[1]===0||Math.hypot(...u)<3||Math.hypot(...v)<3||Math.abs(q0)===Math.abs(u[1]));
const Dp=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]],Ct=[(A[0]+C[0])/ 2,(A[1]+C[1])/ 2],BD=Math.hypot(Dp[0]-B[0],Dp[1]-B[1]),k=(q0*u[0])/ u[1];
return P("On donne "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+", "+M("B("+B[0]+" \\,;\\, "+B[1]+")")+" et "+M("C("+C[0]+" \\,;\\, "+C[1]+")")+". On veut que "+M("ABCD")+" soit un parallélogramme.",
[["a) Coordonnées de "+M("D")+" (« x ; y »)",PAIR(Dp[0],Dp[1])],["b) Coordonnées du centre du parallélogramme (« x ; y »)",PAIR(Ct[0],Ct[1])],
["c) Longueur de la diagonale "+M("BD")+" (au centième)",BD,0.01],["d) Pour quelle valeur de "+M("k")+" le vecteur "+M("\\vec{w} = \\begin{pmatrix} k \\\\ "+q0+" \\end{pmatrix}")+" est-il colinéaire à "+M("\\overrightarrow{AB}")+" ? (fraction acceptée)",k]],
["ABCD parallélogramme ⇔ vecteur AD = vecteur BC (attention à l'ordre des sommets). Le centre est le milieu des diagonales.",
"c) Norme du vecteur BD. d) Deux vecteurs (a ; b) et (a' ; b') sont colinéaires ⇔ ab' − ba' = 0."],
M("\\overrightarrow{BC} = \\begin{pmatrix} "+v[0]+" \\\\ "+v[1]+" \\end{pmatrix}")+", a) "+M("D = A + \\overrightarrow{BC} = ("+Dp[0]+" \\,;\\, "+Dp[1]+")")+". b) Milieu de "+M("[AC]")+" : "+M("("+D(Ct[0])+" \\,;\\, "+D(Ct[1])+")")+". c) "+M("\\sqrt{"+(Dp[0]-B[0])**2+" + "+(Dp[1]-B[1])**2+"} \\approx "+D(r2c(BD)))+". d) "+M("\\overrightarrow{AB} = \\begin{pmatrix} "+u[0]+" \\\\ "+u[1]+" \\end{pmatrix}")+" : "+M(u[1]+"k - "+pr(u[0])+" \\cdot "+pr(q0)+" = 0")+", "+M("k = "+fx(k))+".");
},
],
droiteparam:[
()=>{
let I,u,v,t0,s0;
do{I=[ri(-4,4),ri(-4,4)];u=[R.nz(-3,3),R.nz(-3,3)];v=[R.nz(-3,3),ri(-3,3)];t0=R.nz(-3,3);s0=R.nz(-3,3);}while(u[0]*v[1]-u[1]*v[0]===0);
const A=[I[0]-t0*u[0],I[1]-t0*u[1]],B=[I[0]-s0*v[0],I[1]-s0*v[1]];
const ang=deg(Math.acos(Math.abs(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v))));
const lt=(P0,w,t)=>{const tt=(Math.abs(w)===1?"":Math.abs(w))+t;if(w===0)return String(P0);if(P0===0)return(w<0?"-":"")+tt;return P0+(w<0?" - ":" + ")+tt;};
const eqp=(P0,w,t)=>M("\\begin{cases} x = "+lt(P0[0],w[0],t)+" \\\\ y = "+lt(P0[1],w[1],t)+" \\end{cases}");
return P("On donne les droites "+M("d_1")+" : "+eqp(A,u,"t")+" et "+M("d_2")+" : "+eqp(B,v,"s")+".",
[["a) Valeur de "+M("t")+" au point d'intersection",t0],["b) Point d'intersection (« x ; y »)",PAIR(I[0],I[1])],["c) Angle aigu entre les deux droites (°, au dixième)",ang,0.1]],
["Un point commun a les mêmes x et y sur les deux droites : égale les x, puis les y. Système de deux équations en t et s.",
"b) Remplace t dans \\(d_1\\). c) L'angle entre les droites est celui de leurs vecteurs directeurs : \\(\\cos \\theta = |\\vec{u} \\cdot \\vec{v}| \\div (\\|\\vec{u}\\| \\cdot \\|\\vec{v}\\|)\\)."],
M(lt(A[0],u[0],"t")+" = "+lt(B[0],v[0],"s"))+" et "+M(lt(A[1],u[1],"t")+" = "+lt(B[1],v[1],"s"))+" : a) "+M("t = "+t0)+" (et "+M("s = "+s0)+"). b) "+M("("+I[0]+" \\,;\\, "+I[1]+")")+". c) "+M("\\cos\\theta = \\frac{|"+(u[0]*v[0]+u[1]*v[1])+"|}{\\sqrt{"+(u[0]**2+u[1]**2)+"}\\sqrt{"+(v[0]**2+v[1]**2)+"}}")+", "+M("\\theta \\approx "+D(r1(ang))+"°")+".");
},
],
sinusmp:[
()=>{
let Tn,Tx,mo,x1,S;do{Tn=ri(-8,6);Tx=Tn+ri(12,26);mo=pk([7,8]);x1=ri(1,12);S=ri(Tn+3,Tx-3);}while((((x1-mo)%3)+3)%3===0||Math.abs(S-(Tx+Tn)/ 2)<1);
const A=(Tx-Tn)/ 2,d=(Tx+Tn)/ 2,Tv=d+A*Math.cos((Math.PI*(x1-mo))/ 6),dur=(12/ Math.PI)*Math.acos((S-d)/ A);
const MO=["","janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
return P("Dans une ville, la température moyenne varie entre "+M(Tn+"\\,°\\text{C}")+" et "+M(Tx+"\\,°\\text{C}")+", avec le maximum en "+MO[mo]+" (mois "+M(mo)+"). On modélise par "+M("T(x) = d + A\\cos\\left(\\frac{\\pi}{6}(x - "+mo+")\\right)")+", "+M("x")+" en mois (radians).",
[["a) Amplitude "+M("A"),A],["b) Température prévue au mois "+M(x1)+" ("+MO[x1]+", °C, au dixième)",Tv,0.1],["c) Pendant combien de mois par an la température dépasse-t-elle "+M(S+"\\,°\\text{C}")+" ? (au dixième)",dur,0.1]],
["A = la moitié de l'écart entre maximum et minimum ; d = la moyenne des deux.",
"c) "+M("T(x) \\ge "+D(S)+" \\iff \\cos\\left(\\frac{\\pi(x - "+mo+")}{6}\\right) \\ge ("+D(S)+" - d) \\div A")+". Avec "+M("\\theta = \\arccos(\\ldots)")+", il faut "+M("-\\theta \\le \\frac{\\pi(x - "+mo+")}{6} \\le \\theta")+" : la durée vaut "+M("\\frac{12\\theta}{\\pi}")+"."],
"a) "+M("A = \\frac{"+Tx+" - "+pr(Tn)+"}{2} = "+D(A))+", "+M("d = "+D(d))+". b) "+M("T("+x1+") = "+D(d)+" + "+D(A)+"\\cos\\left(\\frac{\\pi}{6} \\cdot "+pr(x1-mo)+"\\right) \\approx "+D(r1(Tv)))+" °C. c) "+M("\\cos\\theta = \\frac{"+S+" - "+D(d)+"}{"+D(A)+"}")+", "+M("\\theta \\approx "+D(+Math.acos((S-d)/ A).toFixed(3)))+" : "+M("\\frac{12\\theta}{\\pi} \\approx "+D(r1(dur)))+" mois.");
},
],
explogfn:[
()=>{
let a,b,x1,x2,Y,xY;do{a=pk([2,3,5,1.5,4]);b=pk([2,3,1.5,0.5]);x1=ri(1,3);x2=x1+ri(1,3);Y=ri(5,300);xY=Math.log(Y/ a)/ Math.log(b);}while(Math.abs(xY-Math.round(xY))<0.05||Math.abs(xY)>15||(a*b**x2)*1000%1!==0);
const y1=a*b**x1,y2=a*b**x2;
return P("Une fonction "+M("f(x) = a \\cdot b^x")+" passe par les points "+M("("+x1+" \\,;\\, "+D(y1)+")")+" et "+M("("+x2+" \\,;\\, "+D(y2)+")")+".",
[["a) "+M("b"),b],["b) "+M("a"),a],["c) Solution de "+M("f(x) = "+Y)+" (au centième)",xY,0.01]],
["Divise les deux égalités : a s'élimine et \\(b^{"+(x2-x1)+"} = "+D(y2)+" ÷ "+D(y1)+"\\).",
"b) \\(a = "+D(y1)+" ÷ b^{"+x1+"}\\). c) \\(a · b^x = "+Y+"\\) ⇔ \\(b^x = "+Y+" ÷ a\\) ⇔ x = log("+Y+" ÷ a) ÷ log b."],
"a) "+M("b^{"+(x2-x1)+"} = \\frac{"+D(y2)+"}{"+D(y1)+"} = "+D(b**(x2-x1)))+", "+M("b = "+D(b))+". b) "+M("a = \\frac{"+D(y1)+"}{"+D(b)+"^{"+x1+"}} = "+D(a))+". c) "+M(D(b)+"^x = \\frac{"+Y+"}{"+D(a)+"}")+", "+M("x = \\frac{\\log("+Y+" \\div "+D(a)+")}{\\log "+D(b)+"} \\approx "+D(r2c(xY)))+".");
},
],

eqbic:[
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]),k=r<20?ri(1,3):1;
const dg=k*r,A=k*k*p*q;
return Object.assign(P("Un écran rectangulaire a une diagonale de "+M(dg)+" cm et une aire de "+M(nb(A))+" cm². On note "+M("x")+" un de ses côtés (en cm).",
[["a) En posant "+M("X = x^2")+", solutions de l'équation en "+M("X")+" (séparées par « ; »)",SET([(k*p)**2,(k*q)**2])],["b) Longueur (le plus grand côté, cm)",k*q],["c) Périmètre de l'écran (cm)",2*k*(p+q)]],
["L'autre côté vaut \\("+D(A)+" \\div x\\). Pythagore : \\(x^2 + ("+D(A)+" \\div x)^2 = "+dg+"^2\\). Multiplie par \\(x^2\\).",
"\\(x^4 - "+D(dg*dg)+"x^2 + "+D(A*A)+" = 0\\) : équation bicarrée. Avec \\(X = x^2\\), trouve \\(X\\), puis \\(x = \\sqrt{X}\\) \\((x > 0)\\) : les deux valeurs sont les deux côtés."],
M("x^4 - "+nb(dg*dg)+"x^2 + "+nb(A*A)+" = 0")+", a) "+M("X^2 - "+nb(dg*dg)+"X + "+nb(A*A)+" = 0")+" : "+M("X = "+nb((k*p)**2))+" ou "+M("X = "+nb((k*q)**2))+". b) "+M("x = "+k*p)+" ou "+M(k*q)+" : les côtés mesurent "+M(k*p)+" et "+M(k*q)+" cm. c) "+M("2("+k*p+" + "+k*q+") = "+2*k*(p+q))+" cm."),{ctx:"ecran"});
},
()=>{
let p,q;do{p=ri(2,9);q=ri(3,12);}while(p>=q);
return Object.assign(P("Deux nombres positifs ont pour produit "+M(p*q)+" et la somme de leurs carrés vaut "+M(p*p+q*q)+". On note "+M("x")+" l'un d'eux.",
[["a) En posant "+M("X = x^2")+", solutions de l'équation en "+M("X")+" (séparées par « ; »)",SET([p*p,q*q])],["b) Le plus grand des deux nombres",q],["c) Leur somme",p+q]],
["L'autre nombre vaut "+M(p*q+" \\div x")+" : "+M("x^2 + ("+p*q+" \\div x)^2 = "+(p*p+q*q))+". Multiplie par "+M("x^2")+".",M("x^4 - "+(p*p+q*q)+"x^2 + "+p*p*q*q+" = 0")+" : pose "+M("X = x^2")+"."],
M("X^2 - "+(p*p+q*q)+"X + "+nb(p*p*q*q)+" = 0")+" : a) "+M("X = "+p*p)+" ou "+M("X = "+q*q)+". b) "+M(q)+" (et l'autre vaut "+M(p)+"). c) "+M(p+" + "+q+" = "+(p+q))+"."),{ctx:"nombres"});
},
()=>{
const[p,q,r]=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]),A=(p*q)/ 2;
return Object.assign(P("Un triangle rectangle a une hypoténuse de "+M(r)+" cm et une aire de "+M(D(A))+" cm². On note "+M("x")+" un des côtés de l'angle droit.",
[["a) En posant "+M("X = x^2")+", solutions de l'équation en "+M("X")+" (séparées par « ; »)",SET([p*p,q*q])],["b) Le plus long côté de l'angle droit (cm)",q],["c) Périmètre du triangle (cm)",p+q+r]],
["L'autre côté vaut \\("+2*A+" \\div x\\) (aire = produit des côtés ÷ 2). Pythagore : \\(x^2 + ("+2*A+" \\div x)^2 = "+r*r+"\\).","\\(x^4 - "+r*r+"x^2 + "+nb(4*A*A)+" = 0\\) : pose \\(X = x^2\\)."],
M("X^2 - "+r*r+"X + "+nb(4*A*A)+" = 0")+" : a) "+M("X = "+p*p)+" ou "+M("X = "+q*q)+". b) "+M(q)+" cm (l'autre côté : "+M(p)+" cm). c) "+M(p+" + "+q+" + "+r+" = "+(p+q+r))+" cm."),{ctx:"triangle"});
},
],
eqirrmp:[
()=>{
let m,x0,a,b,c,x1,okF;
const chk=(x)=>2*x+a>=0&&x+b>=0&&Math.abs(Math.sqrt(2*x+a)-1-Math.sqrt(x+b))<1e-9;
do{m=ri(2,7);x0=ri(-3,10);a=m*m-2*x0;b=(m-1)**2-x0;c=a-b-1;x1=4-2*c-x0;}while(a===0||b===0||x1===x0||c===0||Math.abs(x1)>40);
okF=[x0,x1].filter(chk);
return P("On résout "+M("\\sqrt{2x"+sg(a)+"} = 1 + \\sqrt{x"+sg(b)+"}")+".",
[["a) Après une première élévation au carré, l'équation s'écrit "+M("x + c = 2\\sqrt{x"+sg(b)+"}")+". Que vaut "+M("c")+" ?",c],
["b) Solutions de l'équation du 2e degré obtenue après la seconde élévation au carré (séparées par « ; »)",SET([x0,x1])],
["c) Solution(s) de l'équation de départ",SET(okF)]],
["(1 + √u)² = 1 + 2√u + u. Isole la racine qui reste, puis élève à nouveau au carré.",
"Élever au carré peut ajouter des solutions : remplace chaque solution dans l'équation de DÉPART (les deux racines doivent exister, et l'égalité doit être vraie)."],
M("2x"+sg(a)+" = 1 + 2\\sqrt{x"+sg(b)+"} + x"+sg(b))+", a) "+M(poly([1,c])+" = 2\\sqrt{x"+sg(b)+"}")+", donc "+M("c = "+c)+". b) "+M("("+poly([1,c])+")^2 = 4(x"+sg(b)+") \\iff "+poly([1,2*c-4,c*c-4*b])+" = 0")+" : "+M(Math.min(x0,x1))+" et "+M(Math.max(x0,x1))+". c) "+[x0,x1].map((x)=>M("x = "+x)+(chk(x)?" convient":" ne convient pas")).join(", ")+".");
},
],
eqratmp:[
()=>{
const L=[];for(let x=2;x<=12;x++)for(let d=1;d<=10;d++){const t=(x*(x+d))/(2*x+d);if(Math.abs(t*10-Math.round(t*10))<1e-9)L.push([x,d,t]);}
const[x,d,Tt]=pk(L);
return P("Deux robinets remplissent ensemble une cuve en "+M(D(Tt))+" h. Seul, le premier robinet met "+M(d)+" h de moins que le second.",
[["a) Temps du premier robinet seul (h)",x],["b) Temps du second robinet seul (h)",x+d],["c) Quelle fraction de la cuve le premier robinet a-t-il remplie, quand ils travaillent ensemble ?",(x+d)/(2*x+d)]],
["Avec \\(x\\) le temps du premier : en 1 h, il remplit \\(\\frac{1}{x}\\) de la cuve, le second \\(\\frac{1}{x + "+d+"}\\), les deux \\(\\frac{1}{"+D(Tt)+"}\\).",
"\\(\\frac{1}{x} + \\frac{1}{x + "+d+"} = \\frac{1}{"+D(Tt)+"}\\) : multiplie par \\(x(x + "+d+") \\cdot "+D(Tt)+"\\), garde la solution positive. c) Le premier travaille "+T(Tt)+" h à la vitesse \\(\\frac{1}{x}\\)."],
M("\\frac{1}{x} + \\frac{1}{x + "+d+"} = \\frac{1}{"+D(Tt)+"} \\iff "+D(Tt)+"(2x + "+d+") = x(x + "+d+") \\iff x^2"+(d-2*Tt?sgD(d-2*Tt)+"x":"")+sgD(-d*Tt)+" = 0")+" : a) "+M("x = "+x)+" h (l'autre solution est négative). b) "+M(x+d)+" h. c) "+M("\\frac{"+D(Tt)+"}{"+x+"} = "+frac(x+d,2*x+d))+".");
},
],
ineqmp:[
()=>{
let a,k,p,z,b,op;
do{a=ri(1,5);k=ri(1,4);p=R.nz(-5,5);z=ri(-6,6);op=pk([">=","<="]);b=-(a-k)*z-k*p;}while(a===k||z===p||b===0);
const al=a-k,lo=Math.min(z,p),hi=Math.max(z,p),pos=op===">=",outside=(al>0)===pos;
const ivs=outside?[[-Infinity,false,lo,lo===z],[hi,hi===z,Infinity,false]]:[[lo,lo===z,hi,hi===z]];
return P("On résout "+M("\\frac{"+poly([a,b])+"}{"+xm(p)+"} "+(pos?"\\geq ":"\\leq ")+k)+".",
[["a) Valeur interdite",p],["b) En ramenant tout d'un côté : "+M("\\frac{"+"\\ldots"+"}{"+xm(p)+"} "+(pos?"\\geq":"\\leq")+" 0")+". Zéro du nouveau numérateur",z],["c) Ensemble des solutions (intervalles)",SOLS(ivs)]],
["Ne multiplie pas par \\(("+xmT(p)+")\\) : son signe change ! Soustrais "+k+" et mets au même dénominateur.",
"Numérateur : \\("+poly([a,b])+" - "+k+"("+xm(p)+")\\). Puis tableau de signes du quotient ; la valeur interdite est toujours exclue."],
M("\\frac{"+poly([a,b])+" - "+k+"("+xm(p)+")}{"+xm(p)+"} = \\frac{"+poly([al,-al*z])+"}{"+xm(p)+"} "+(pos?"\\geq":"\\leq")+" 0")+". a) "+M(p)+". b) "+M(z)+". c) "+M("S = "+SolSet.show(ivs,true))+".");
},
],
puisrat:[
()=>{
const[B,e1,e2]=pk([[2,2,3],[3,2,3],[2,3,4],[5,2,3],[2,2,5],[3,3,2],[2,4,3]]);
let a,b,aU,T0;do{a=R.nz(-5,5);b=R.nz(-5,5);aU=ri(11,96)/ 10;T0=ri(2,30);}while(e1*a+e2*b===0||[8,27].includes(T0)||Math.abs(aU-Math.round(aU))<1e-9&&[1,4,9].includes(Math.round(aU)));
const xs=(e1*a+e2*b)/(e2-e1),Tp=aU**1.5,ap=T0**(2/ 3);
return P("Exposants fractionnaires. D'après la 3e loi de Kepler, une planète à la distance moyenne "+M("a")+" du Soleil (en unités astronomiques) en fait le tour en "+M("T = a^{3/2}")+" années.",
[["a) Solution de "+M(B**e1+"^{x"+sg(a)+"} = "+B**e2+"^{x"+sg(-b)+"}")+" (fraction acceptée)",xs],
["b) Durée de révolution d'une planète à "+M(D(aU))+" UA (années, au centième)",Tp,0.01],["c) Distance d'une planète qui fait le tour du Soleil en "+M(T0)+" ans (UA, au centième)",ap,0.01]],
["a) \\("+B**e1+" = "+B+"^{"+e1+"}\\) et \\("+B**e2+" = "+B+"^{"+e2+"}\\) : écris tout en base "+B+", puis égale les exposants.",
"b) \\(a^{3/2} = (√a)^3\\). c) \\(T = a^{3/2}\\) ⇔ \\(a = T^{2/3}\\) (élève les deux membres à la puissance 2/3)."],
"a) "+M(B+"^{"+e1+"(x"+sg(a)+")} = "+B+"^{"+e2+"(x"+sg(-b)+")} \\iff "+e1+"x"+sg(e1*a)+" = "+e2+"x"+sg(-e2*b)+" \\iff x = "+fx(xs))+". b) "+M(D(aU)+"^{3/2} \\approx "+D(r2c(Tp)))+" ans. c) "+M(T0+"^{2/3} \\approx "+D(r2c(ap)))+" UA.");
},
],

fctmp:[
()=>{
let a,b,c,s,y0,K,xs;
do{a=pk([-3,-2,2,3,4,5]);b=R.nz(-8,8);c=R.nz(-9,9);s=ri(2,9);K=s*s+c;y0=ri(-12,12);xs=[(s-b)/ a,(-s-b)/ a];}
while(!xs.every(Number.isInteger)||Number.isInteger((y0-b)/ a)||y0===b);
const x0=R.nz(-4,4),fg=a*(x0*x0+c)+b;
return P("On donne "+M("f(x) = "+poly([a,b]))+" et "+M("g(x) = x^2"+sgD(c))+".",
[["a) "+M("(f \\circ g)("+x0+")"),fg],["b) "+M("f^{-1}("+y0+")")+" (fraction)",(y0-b)/ a],["c) Solutions de "+M("(g \\circ f)(x) = "+K)+" (séparées par « ; »)",SET(xs)]],
["(f ∘ g)(x) = f(g(x)) : on calcule d'abord g, puis f. \\(f^{-1}("+y0+")\\) est le nombre x tel que \\(f(x) = "+y0+"\\).",
"c) g(f(x)) = ("+pT([a,b])+")² "+(c<0?"− "+-c:"+ "+c)+" = "+K+" donne ("+pT([a,b])+")² = "+s*s+" : deux cas, ± "+s+"."],
"a) "+M("g("+x0+") = "+(x0*x0+c)+", \\; f("+(x0*x0+c)+") = "+fg)+". b) "+M(poly([a,b])+" = "+y0+" \\iff x = "+fx((y0-b)/ a))+". c) "+M("("+poly([a,b])+")^2 = "+s*s+" \\iff "+poly([a,b])+" = \\pm "+s)+" : "+M("x = "+xs[0])+" ou "+M("x = "+xs[1])+".");
},
],

fratmp:[
()=>{
let a,b,p,k,xk;
do{a=R.nz(-4,4);b=R.nz(-9,9);p=R.nz(-5,5);k=R.nz(-6,6);xk=(-k*p-b)/(a-k);}while(a===k||b+a*p===0||!Number.isInteger(xk)||xk===p||xk===0||Number.isInteger(-b/ a)||Math.abs(xk)>12);
const num=b+a*p,cnt=cntInt((x)=>x!==p&&(a*x+b)/(x-p)>a);
return P("On étudie "+M("f(x) = \\frac{"+poly([a,b])+"}{"+xm(p)+"}")+".",
[["a) Zéro de "+M("f")+" (fraction)",-b/ a],["b) Solution de "+M("f(x) = "+k),xk],["c) Asymptote horizontale : "+M("y = a")+". Combien d'entiers "+M("x")+" de "+M("-10")+" à "+M("10")+" vérifient "+M("f(x) > "+a)+" ?",cnt]],
["b) Multiplie par \\(("+xm(p)+")\\) \\((x \\neq "+p+")\\), ce qui donne \\("+poly([a,b])+" = "+k+"("+xm(p)+")\\). c) L'asymptote horizontale est \\(y = "+a+"\\) (rapport des coefficients de \\(x\\)).",
"c) \\(f(x) - "+a+" = ("+poly([a,b])+" - "+a+"("+xm(p)+")) \\div ("+xm(p)+") = "+num+" \\div ("+xm(p)+")\\) : son signe ne dépend que du dénominateur."],
"a) "+M(poly([a,b])+" = 0 \\iff x = "+fx(-b/ a))+". b) "+M(poly([a,b])+" = "+cfD(k)+"("+xm(p)+") \\iff "+cfD(a-k)+"x = "+(-k*p-b)+" \\iff x = "+xk)+". c) "+M("f(x) - "+pr(a)+" = \\frac{"+num+"}{"+xm(p)+"} > 0 \\iff x "+(num>0?">":"<")+" "+p)+" : "+M(cnt)+" entiers.");
},
],

projmp:[
()=>{
let p,q,ax,ay,wx,wy,L,dot,cr;
do{[p,q]=pk([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5]]).map((v)=>v*pk([1,-1]));ax=ri(-5,5);ay=ri(-5,5);wx=R.nz(-8,8);wy=R.nz(-8,8);L=Math.hypot(p,q);dot=p*wx+q*wy;cr=Math.abs(p*wy-q*wx);}while(dot===0||cr===0);
const B=[ax+p,ay+q],C=[ax+wx,ay+wy];
return P("On donne "+M("A("+ax+" ; "+ay+")")+", "+M("B("+B[0]+" ; "+B[1]+")")+" et "+M("C("+C[0]+" ; "+C[1]+")")+". "+M("H")+" est le projeté orthogonal de "+M("C")+" sur la droite "+M("(AB)")+".",
[["a) "+M("\\vec{AB} \\cdot \\vec{AC}"),dot],["b) Distance "+M("AH")+" (projection scalaire, en valeur absolue, au centième)",Math.abs(dot)/ L,0.01],["c) Distance "+M("CH")+" de "+M("C")+" à la droite "+M("(AB)")+" (au centième)",cr/ L,0.01],["d) Aire du triangle "+M("ABC"),cr/ 2]],
["AB→ = ("+p+" ; "+q+"), AC→ = ("+wx+" ; "+wy+"), ‖AB→‖ = "+L+". AH = |AB→ · AC→| ÷ ‖AB→‖.",
"CH par Pythagore dans ACH : CH² = AC² − AH². Aire = AB · CH ÷ 2."],
"a) "+M(pr(p)+" \\cdot "+pr(wx)+" + "+pr(q)+" \\cdot "+pr(wy)+" = "+dot)+". b) "+M("AH = \\frac{"+Math.abs(dot)+"}{"+L+"} \\approx "+D(r2c(Math.abs(dot)/ L)))+". c) "+M("CH = \\sqrt{"+(wx*wx+wy*wy)+" - "+D(r2c((dot/ L)**2))+"} \\approx "+D(r2c(cr/ L)))+" (ou "+M("\\frac{"+cr+"}{"+L+"}")+"). d) "+M("\\frac{"+L+" \\cdot \\frac{"+cr+"}{"+L+"}}{2} = "+D(cr/ 2))+".");
},
],

posdroites:[
()=>{
let u,v,P0,t0,s0;
do{u=[R.nz(-3,3),R.nz(-3,3),R.nz(-3,3)];v=[R.nz(-3,3),R.nz(-3,3),R.nz(-3,3)];t0=R.nz(-4,4);s0=R.nz(-4,4);P0=[ri(-5,5),ri(-5,5),ri(-5,5)];}
while(u[0]*v[1]-u[1]*v[0]===0||t0===s0);
const I=P0.map((c,i)=>c+t0*u[i]),Q=I.map((c,i)=>c-s0*v[i]),m=Q[2];
const lin=(c,w,t)=>(c===0?(w<0?"-":""):c+(w<0?" - ":" + "))+(Math.abs(w)===1?"":Math.abs(w))+t;
return P("On donne "+M("d : x = "+lin(P0[0],u[0],"t")+", \\; y = "+lin(P0[1],u[1],"t")+", \\; z = "+lin(P0[2],u[2],"t"))+" et "+M("g : x = "+lin(Q[0],v[0],"s")+", \\; y = "+lin(Q[1],v[1],"s")+", \\; z = m "+(v[2]<0?"- "+(v[2]===-1?"":-v[2]):"+ "+(v[2]===1?"":v[2]))+"s")+".",
[["a) Valeur de "+M("t")+" donnée par les équations en "+M("x")+" et "+M("y"),t0],["b) Valeur de "+M("s"),s0],["c) "+M("m")+" pour que les droites soient sécantes",m],["d) Cote "+M("z")+" du point d'intersection",I[2]]],
["Égalise les x et les y des deux droites : système de deux équations en t et s (combinaison ou substitution).",
"Pour que les droites se coupent, la 3e équation (en z) doit aussi être vérifiée avec ces t et s : elle donne m."],
"Système : "+M(lin(P0[0],u[0],"t")+" = "+lin(Q[0],v[0],"s"))+" et "+M(lin(P0[1],u[1],"t")+" = "+lin(Q[1],v[1],"s"))+". a) "+M("t = "+t0)+". b) "+M("s = "+s0)+". c) "+M(lin(P0[2],u[2],"t")+" = m "+(v[2]<0?"- ":"+ ")+(Math.abs(v[2])===1?"":Math.abs(v[2]))+"s")+" avec ces valeurs : "+M(I[2]+" = m "+(v[2]*s0<0?"- "+-v[2]*s0:"+ "+v[2]*s0))+", "+M("m = "+m)+". d) Point commun "+M("("+I.join(" ; ")+")")+" ; pour une autre valeur de "+M("m")+" les droites sont gauches.");
},
],

coordmp:[
()=>{
const[p,q]=pk([[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[1,4]]),k=pk([2,3])*pk([1,-1]);
const A=[ri(-4,4),ri(-4,4)],B=[A[0]+p,A[1]+q],C=[A[0]-k*q,A[1]+k*p];
const AB2=p*p+q*q,AC2=k*k*AB2,BC2=(B[0]-C[0])**2+(B[1]-C[1])**2,Mx=(B[0]+C[0])/ 2,My=(B[1]+C[1])/ 2;
return P("On donne "+M("A("+A.join(" ; ")+")")+", "+M("B("+B.join(" ; ")+")")+" et "+M("C("+C.join(" ; ")+")")+".",
[["a) "+M("BC^2"),BC2],["b) "+M("AB^2 + AC^2")+" (le triangle est-il rectangle ?)",AB2+AC2],["c) Centre du cercle circonscrit : abscisse",Mx],["d) Aire du triangle",(Math.abs(k)*AB2)/ 2]],
["Distance : \\(AB^2 = (x_B − x_A)^2 + (y_B − y_A)^2\\). Compare BC² et AB² + AC² (réciproque de Pythagore).",
"Triangle rectangle en A : le centre du cercle circonscrit est le milieu de l'hypoténuse [BC]. Aire = AB · AC ÷ 2 (cathètes)."],
"a) "+M("BC^2 = "+pr(B[0]-C[0])+"^2 + "+pr(B[1]-C[1])+"^2 = "+BC2)+". b) "+M("AB^2 = "+AB2+", \\; AC^2 = "+AC2+", \\; "+AB2+" + "+AC2+" = "+(AB2+AC2))+" : rectangle en "+M("A")+". c) Milieu de "+M("[BC]")+" : "+M("("+D(Mx)+" ; "+D(My)+")")+". d) "+M("\\frac{\\sqrt{"+AB2+"} \\cdot \\sqrt{"+AC2+"}}{2} = \\frac{"+Math.abs(k)+" \\cdot "+AB2+"}{2} = "+D((Math.abs(k)*AB2)/ 2))+".");
},
],

volmp:[
()=>{
const r=ri(2,5),H=ri(6,14),hc=ri(2,5),Vcyl=Math.PI*r*r*H,Vcone=(Math.PI*r*r*hc)/ 3,Vb=(2/ 3)*Math.PI*r**3;
let V1;do{V1=10*ri(Math.ceil(0.03*Vcyl),Math.floor(0.09*Vcyl));}while(V1%(r*r)===0);
const lvl=V1/(Math.PI*r*r);
return P("Un silo est formé d'un cylindre de rayon "+M(r+" \\text{ m}")+" et de hauteur "+M(H+" \\text{ m}")+", surmonté d'un toit en forme de cône de même rayon et de hauteur "+M(hc+" \\text{ m}")+".",
[["a) Volume total (m³, au dixième)",Vcyl+Vcone,0.1],["b) On y verse "+M(V1+" \\text{ m}^3")+" de grain. Hauteur du grain (m, au centième)",lvl,0.01],["c) On remplace le cône par une demi-boule de même rayon. Gain de volume (m³, au dixième, négatif si perte)",Vb-Vcone,0.1]],
["Cylindre : \\(\\pi r^2 h\\) ; cône : \\(\\pi r^2 h \\div 3\\) ; boule : \\(4\\pi r^3 \\div 3\\).",
"b) "+V1+" m³ tiennent dans le cylindre : "+V1+" = π · "+r+"² · h, isole h. c) Demi-boule − cône."],
"a) "+M("\\pi \\cdot "+r+"^2 \\cdot "+H+" + \\frac{\\pi \\cdot "+r+"^2 \\cdot "+hc+"}{3} \\approx "+D(r1(Vcyl+Vcone)))+" m³. b) "+M("h = \\frac{"+V1+"}{"+r*r+"\\pi} \\approx "+D(r2c(lvl)))+" m. c) "+M("\\frac{2}{3}\\pi \\cdot "+r+"^3 - \\frac{\\pi \\cdot "+r+"^2 \\cdot "+hc+"}{3} \\approx "+D(r1(Vb-Vcone)))+" m³.");
},
],

similmp:[
()=>{
let H,V,h1;do{H=ri(8,15);V=pk([15,20,25,30,40]);h1=ri(Math.ceil(H/ 2),H-1);}while(h1*2===H);
const k=h1/ H,v1=V*k**3,n=Math.floor(100/ v1),hh=H*Math.cbrt(0.5);
return P("Un verre conique (pointe en bas) a une hauteur de "+M(H+" \\text{ cm}")+" et contient "+M(V+" \\text{ cL}")+" quand il est plein.",
[["a) Volume (cL, au dixième) quand on le remplit jusqu'à "+M(h1+" \\text{ cm}")+" de hauteur",v1,0.1],["b) Combien de verres remplis jusqu'à "+M(h1+" \\text{ cm}")+" peut-on servir avec 1 L ?",n],["c) Hauteur (cm, au dixième) du liquide quand le verre est à moitié plein",hh,0.1]],
["Le liquide forme un petit cône semblable au verre, de rapport "+M("k = "+h1+" \\div "+H)+". Les volumes sont multipliés par \\(k^3\\).",
"b) 1 L = 100 cL. c) On cherche k avec \\(k^3 = 0{,}5\\), donc \\(k = \\sqrt[3]{0{,}5} \\approx 0{,}794\\)."],
"a) "+M("k = \\frac{"+h1+"}{"+H+"}, \\; "+V+" \\cdot k^3 \\approx "+D(r1(v1)))+" cL. b) "+M("100 \\div "+D(r2c(v1))+" \\approx "+D(r2c(100/ v1)))+" : "+M(n)+" verres. c) "+M(H+" \\cdot \\sqrt[3]{0{,}5} \\approx "+D(r1(hh)))+" cm (et non "+M(D(H/ 2))+" cm !).");
},
],

pvectmp:[
()=>{
let u,v,w,cr,vol;
do{u=[ri(-3,3),ri(-3,3),ri(-3,3)];v=[ri(-3,3),ri(-3,3),ri(-3,3)];w=[ri(-3,3),ri(-3,3),R.nz(1,4)];
cr=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];vol=Math.abs(cr[0]*w[0]+cr[1]*w[1]+cr[2]*w[2]);}
while(cr.filter((c)=>c!==0).length<3||vol===0||u.filter((c)=>c===0).length>1||v.filter((c)=>c===0).length>1);
const A=Math.hypot(...cr),vec=(z)=>"("+z.join(" ; ")+")";
return P("On donne "+M("\\vec u = "+vec(u))+", "+M("\\vec v = "+vec(v))+" et "+M("\\vec w = "+vec(w))+".",
[["a) Première composante de "+M("\\vec u \\times \\vec v"),cr[0]],["b) Troisième composante de "+M("\\vec u \\times \\vec v"),cr[2]],["c) Aire du triangle construit sur "+M("\\vec u")+" et "+M("\\vec v")+" (au centième)",A/ 2,0.01],["d) Volume du parallélépipède construit sur "+M("\\vec u")+", "+M("\\vec v")+" et "+M("\\vec w"),vol]],
["u × v = (u₂v₃ − u₃v₂ ; u₃v₁ − u₁v₃ ; u₁v₂ − u₂v₁). Sa norme est l'aire du parallélogramme ; le triangle en est la moitié.",
"c) Volume = \\(|(\\vec{u} \\times \\vec{v}) \\cdot \\vec{w}|\\) (produit mixte)."],
"a) et b) "+M("\\vec u \\times \\vec v = "+vec(cr))+". c) "+M("\\frac{\\sqrt{"+(cr[0]**2+cr[1]**2+cr[2]**2)+"}}{2} \\approx "+D(r2c(A/ 2)))+". d) "+M("|"+pr(cr[0])+" \\cdot "+pr(w[0])+" + "+pr(cr[1])+" \\cdot "+pr(w[1])+" + "+pr(cr[2])+" \\cdot "+pr(w[2])+"| = "+vol)+".");
},
]
});

ADD("eqratmp","robinets",
()=>{
const L=[];for(let x=8;x<=30;x++)for(let c=2;c<=6;c++)for(let Dk=8;Dk<=40;Dk++){if(x-c<4||x<3*c)continue;const Tt=Dk/(x-c)+Dk/(x+c);if(Math.abs(Tt*100-Math.round(Tt*100))<1e-9&&Tt>=1.5&&Tt<=6)L.push([x,c,Dk,Tt]);}
const[x,c,Dk,Tt]=pk(L),bt=pk(["Un bateau de travail","Un bac à moteur","Une péniche de chantier","Un canot de sauvetage"]);
return CXP("bateau",P(bt+" remonte une rivière sur "+M(Dk)+" km, puis redescend les "+M(Dk)+" km. L'aller-retour dure "+M(D(Tt))+" h. Le courant fait "+M(c)+" km/h.",
[["a) Vitesse du bateau en eau calme (km/h)",x],["b) Durée de la montée (h, au centième)",r2c(Dk/(x-c)),0.01],["c) Durée de la descente (h, au centième)",r2c(Dk/(x+c)),0.01]],
["Avec x la vitesse en eau calme : en montant, le bateau avance à \\(x - "+c+"\\) km/h ; en descendant, à \\(x + "+c+"\\) km/h. Durée = distance ÷ vitesse.",
"\\("+Dk+" \\div (x - "+c+") + "+Dk+" \\div (x + "+c+") = "+D(Tt)+"\\) : multiplie par \\((x - "+c+")(x + "+c+")\\), puis résous l'équation du 2e degré \\((x > "+c+")\\)."],
M("\\frac{"+Dk+"}{x - "+c+"} + \\frac{"+Dk+"}{x + "+c+"} = "+D(Tt)+" \\iff "+D(Tt)+"x^2 - "+2*Dk+"x - "+D(Tt*c*c)+" = 0")+" : a) "+M("x = "+x)+" km/h (l'autre solution est négative). b) "+M("\\frac{"+Dk+"}{"+(x-c)+"} "+eqa(Dk/(x-c),r2c(Dk/(x-c)))+D(r2c(Dk/(x-c))))+" h. c) "+M("\\frac{"+Dk+"}{"+(x+c)+"} "+eqa(Dk/(x+c),r2c(Dk/(x+c)))+D(r2c(Dk/(x+c))))+" h."));
},
()=>{
const L=[];for(let n=6;n<=20;n++)for(let k=1;k<=4;k++)for(let Pp=120;Pp<=900;Pp+=10){const d=Pp/ n-Pp/(n+k);if(Pp%n===0&&Pp%(n+k)===0&&Number.isInteger(d)&&d>=2)L.push([n,k,Pp,d]);}
const[n,k,Pp,d]=pk(L),obj=pk(["un minibus pour aller à un salon des métiers","un minibus pour une sortie d'atelier","une salle pour la fête de fin d'apprentissage","un bus pour visiter une centrale électrique"]);
return CXP("partage",P("Des collègues louent "+obj+" pour "+M(Pp)+" CHF, partagés à parts égales. Si "+(k===1?"une personne de plus était venue":k+" personnes de plus étaient venues")+", chacun aurait payé "+M(d)+" CHF de moins.",
[["a) Nombre de personnes",n],["b) Part de chacun (CHF)",Pp/ n],["c) Part de chacun s'il y avait eu "+k+" personne"+(k>1?"s":"")+" de plus (CHF)",Pp/(n+k)]],
["Avec n personnes, chacun paie "+Pp+" ÷ n ; avec n + "+k+", chacun paie "+Pp+" ÷ (n + "+k+").",Pp+" ÷ n − "+Pp+" ÷ (n + "+k+") = "+d+" : multiplie par n(n + "+k+"), puis résous l'équation du 2e degré (n entier positif)."],
M("\\frac{"+Pp+"}{n} - \\frac{"+Pp+"}{n + "+k+"} = "+d+" \\iff "+d+"n^2 + "+d*k+"n - "+Pp*k+" = 0")+" : a) "+M("n = "+n)+". b) "+M("\\frac{"+Pp+"}{"+n+"} = "+Pp/ n)+" CHF. c) "+M("\\frac{"+Pp+"}{"+(n+k)+"} = "+Pp/(n+k))+" CHF."));
});
ADD("logprop","calculs",
()=>{
const forms=[];for(let i=-3;i<=5;i++)for(let j=-2;j<=3;j++)for(let k=-2;k<=1;k++){const N=2**i*3**j*10**k;if((i||j)&&N>0.05&&N<500&&Math.abs(N*100-Math.round(N*100))<1e-9&&!(i===0&&j===1&&k===0)&&!(i===1&&j===0&&k===0)&&N!==1)forms.push([N,i,j,k]);}
const pick3=shuf(forms).filter((f,ix,a)=>a.findIndex((g)=>g[0]===f[0])===ix).slice(0,3),ap=([,i,j,k])=>+(0.301*i+0.477*j+k).toFixed(3);
const dec=(f)=>{const t=[];if(f[1])t.push(f[1]+" \\cdot 0{,}301");if(f[2])t.push(f[2]+" \\cdot 0{,}477");if(f[3])t.push(String(f[3]));return t.join(" + ").replace(/\+ -/g,"- ");};
return CXP("approx",P("On donne "+M("\\log 2 \\approx 0{,}301")+" et "+M("\\log 3 \\approx 0{,}477")+" (logarithme décimal). Sans calculatrice, avec ces seules valeurs et les propriétés des logarithmes :",
pick3.map((f,ix)=>["abc"[ix]+") "+M("\\log "+D(f[0]))+" (au millième)",ap(f),0.001]),
["Décompose chaque nombre en produit et quotient de 2, de 3 et de 10 (par ex. 0,6 = 2 · 3 ÷ 10).","\\(\\log(uv) = \\log u + \\log v\\), \\(\\log\\left(\\frac{u}{v}\\right) = \\log u - \\log v\\), \\(\\log(u^n) = n \\log u\\), \\(\\log 10 = 1\\)."],
pick3.map((f,ix)=>"abc"[ix]+") "+M("\\log "+D(f[0])+" \\approx "+dec(f)+" = "+D(ap(f)))).join(". ")+"."));
},
()=>{
const b=pk([2,3,7]),n=b===2?ri(40,200):b===3?ri(25,120):ri(15,70),Dd=b===2?10*ri(4,12):10*ri(3,8);
const L=n*Math.log10(b),nd=Math.floor(L)+1,nmin=Math.ceil((Dd-1)/ Math.log10(b));
return CXP("chiffres",P("On veut savoir combien de chiffres a le nombre "+M(b+"^{"+n+"}")+", trop grand pour l'afficher en entier.",
[["a) "+M("\\log\\left("+b+"^{"+n+"}\\right)")+" (au centième)",r2c(L),0.01],["b) Nombre de chiffres de "+M(b+"^{"+n+"}"),nd],["c) Plus petit exposant "+M("k")+" tel que "+M(b+"^k")+" ait au moins "+M(Dd)+" chiffres",nmin]],
["\\(\\log("+b+"^n) = n \\cdot \\log "+b+"\\). Un nombre \\(N \\ge 1\\) a k chiffres quand \\(10^{k−1} ≤ N < 10^k\\), c'est-à-dire \\(k - 1 \\le \\log N < k\\).","c) Il faut \\(\\log("+b+"^k) \\ge "+(Dd-1)+"\\) : \\(k \\cdot \\log "+b+" \\ge "+(Dd-1)+"\\)."],
"a) "+M(n+" \\cdot \\log "+b+" \\approx "+D(r2c(L)))+". b) "+M("10^{"+Math.floor(L)+"} \\leq "+b+"^{"+n+"} < 10^{"+(Math.floor(L)+1)+"}")+" : "+M(nd)+" chiffres. c) "+M("k \\geq \\frac{"+(Dd-1)+"}{\\log "+b+"} \\approx "+D(r2c((Dd-1)/ Math.log10(b))))+" : "+M("k = "+nmin)+"."));
});
ADD("croissexp","capital",
()=>{
const Q0=50*ri(4,20),r=pk([8,10,12,15,18,20,25]),t=ri(3,8),Q1=Q0/ pk([4,5,8,10]),H=pk([3,4,5,6,8]),q=1-r/ 100;
let n=0;while(Q0*q**n>=Q1)n++;
const rH=(1-0.5**(1/ H))*100;
return CXP("medicament",P("Après une injection, un patient a "+M(Q0)+" mg de médicament dans le sang ; chaque heure, cette quantité diminue de "+M(r+"\\,\\%")+".",
[["a) Quantité après "+t+" h (mg, au dixième)",r1(Q0*q**t),0.1],["b) Après combien d'heures entières la quantité est-elle pour la première fois inférieure à "+M(D(Q1))+" mg ?",n],["c) Diminution horaire qui ferait diminuer la quantité de moitié en "+H+" h (%, au centième)",r2c(rH),0.01]],
["Diminuer de "+r+" % = multiplier par "+T(q)+" : \\(Q(t) = "+Q0+" \\cdot "+D(q)+"^t\\).","b) "+T(q)+"ᵗ < "+T(Q1/ Q0)+" : logarithmes (attention, log "+T(q)+" < 0 : le sens change), puis l'entier supérieur. c) \\(q^{"+H+"} = 0{,}5\\)."],
"a) "+M(Q0+" \\cdot "+D(q)+"^{"+t+"} \\approx "+D(r1(Q0*q**t)))+" mg. b) "+M("t > \\frac{\\log "+D(Q1/ Q0)+"}{\\log "+D(q)+"} \\approx "+D(r2c(Math.log(Q1/ Q0)/ Math.log(q))))+" : "+M(n)+" h. c) "+M("q = 0{,}5^{1/"+H+"} \\approx "+D(+(0.5**(1/ H)).toFixed(5)))+" : "+M(D(r2c(rH))+"\\,\\%")+"."));
},
()=>{
const N0=100*ri(20,150),r=pk([0.8,1.2,1.5,1.8,2.2,2.5]),n=ri(5,20),Nb=Math.round((N0*pk([1.2,1.25,1.3,1.5]))/ 100)*100,m=pk([10,15,20]),N2=Math.round((N0*pk([1.1,1.15,1.2,1.3]))/ 100)*100,q=1+r/ 100;
let y=0;while(N0*q**y<Nb)y++;
const rr=((N2/ N0)**(1/ m)-1)*100;
return CXP("population",P("Une commune compte "+M(nb(N0))+" habitants. Sa population augmente de "+M(D(r)+"\\,\\%")+" par an.",
[["a) Population après "+n+" ans (à l'unité)",r0(N0*q**n),1],["b) Après combien d'années entières dépasse-t-elle "+M(nb(Nb))+" habitants ?",y],["c) Taux annuel qu'il faudrait pour atteindre "+M(nb(N2))+" habitants en "+m+" ans (%, au centième)",r2c(rr),0.01]],
["N(n) = "+nbT(N0)+" · "+T(q)+"ⁿ.","b) "+T(q)+"ⁿ > "+T(+(Nb/ N0).toFixed(4))+" : logarithmes, puis l'entier supérieur. c) \\(q^{"+m+"} = "+nb(N2)+" ÷ "+nb(N0)+"\\)."],
"a) "+M(nb(N0)+" \\cdot "+D(q)+"^{"+n+"} \\approx "+nb(r0(N0*q**n)))+". b) "+M("n > \\frac{\\log("+nb(Nb)+" \\div "+nb(N0)+")}{\\log "+D(q)+"} \\approx "+D(r2c(Math.log(Nb/ N0)/ Math.log(q))))+" : "+M(y)+" ans. c) "+M("q = \\left(\\frac{"+nb(N2)+"}{"+nb(N0)+"}\\right)^{1/"+m+"} \\approx "+D(+((N2/ N0)**(1/ m)).toFixed(5)))+" : "+M(D(r2c(rr))+"\\,\\%")+"."));
});
ADD("volmp","silo",
()=>{
const d=pk([1.2,1.5,1.8,2,2.4]),Lc=pk([3,4,5,6]),r=d/ 2,V=Math.PI*r*r*Lc+(4/ 3)*Math.PI*r**3,S=2*Math.PI*r*Lc+4*Math.PI*r*r;
return CXP("citerne",P("Une citerne à mazout est formée d'un cylindre de diamètre "+M(D(d)+" \\text{ m}")+" et de longueur "+M(Lc+" \\text{ m}")+", fermé à chaque bout par une demi-boule de même diamètre.",
[["a) Volume de la citerne (m³, au centième)",r2c(V),0.01],["b) Contenance en litres (à la centaine de litres)",Math.round(+(V*10).toPrecision(12))*100,100],["c) Surface extérieure à peindre (m², au centième)",r2c(S),0.01]],
["Les deux demi-boules forment une boule entière de rayon "+T(r)+" m : \\(V = \\pi r^2 L + \\frac{4}{3} \\pi r^3\\).","1 m³ = 1'000 L. Surface : surface latérale du cylindre (2π r L) + surface d'une boule (4π \\(r^2\\))."],
"a) "+M("\\pi \\cdot "+D(r)+"^2 \\cdot "+Lc+" + \\frac{4}{3}\\pi \\cdot "+D(r)+"^3 \\approx "+D(r2c(V)))+" m³. b) "+M("\\approx "+nb(Math.round(+(V*10).toPrecision(12))*100))+" L. c) "+M("2\\pi \\cdot "+D(r)+" \\cdot "+Lc+" + 4\\pi \\cdot "+D(r)+"^2 \\approx "+D(r2c(S)))+" m²."));
},
()=>{
let Dm,dm,H;do{Dm=2*ri(15,40);dm=2*ri(4,15);H=5*ri(4,24);}while(dm>Dm-16);
const V=(Math.PI*((Dm/ 2)**2-(dm/ 2)**2)*H)/ 1000,m=V*7.85,Kg=pk([20,25,50]),nP=Math.floor((Kg*1000)/ m);
return CXP("piece",P("Une bague en acier est un cylindre de diamètre "+M(Dm+" \\text{ mm}")+" et de hauteur "+M(H+" \\text{ mm}")+", percé sur toute sa hauteur d'un trou cylindrique de diamètre "+M(dm+" \\text{ mm}")+". L'acier a une masse volumique de "+M("7{,}85 \\text{ g/cm}^3")+".",
[["a) Volume d'acier (cm³, au dixième)",r1(V),0.1],["b) Masse d'une bague (g, à l'unité)",r0(m),1],["c) Nombre de bagues complètes qu'on peut fabriquer avec "+Kg+" kg d'acier (sans chute)",nP]],
["Volume = grand cylindre − trou : π (R² − r²) h. Passe en cm (ou divise les mm³ par 1'000).","Masse = volume · masse volumique. c) Divise "+Kg+"'000 g par la masse d'une bague (valeur non arrondie) et garde l'entier inférieur."],
"a) "+M("\\pi("+Dm/ 2+"^2 - "+dm/ 2+"^2) \\cdot "+H+" \\approx "+nb(r0(V*1000)))+" mm³ "+M("\\approx "+D(r1(V)))+" cm³. b) "+M(D(r1(V))+" \\cdot 7{,}85 \\approx "+r0(m))+" g. c) "+M("\\frac{"+Kg+"\\text{'}000}{"+D(r2c(m))+"} \\approx "+D(r2c((Kg*1000)/ m)))+" : "+M(nP)+" bagues."));
});
ADD("similmp","verre",
()=>{



const k=pk([50,100,200]),st=k===200?2:1;
let L,l,h;do{L=st*ri(12/ st,48/ st);l=st*ri(8/ st,20/ st);h=st*ri(6/ st,24/ st);}while(l>=L||h>L);
const c=(x)=>(x*100)/ k,A=c(L)*c(h),V=c(L)*c(l)*c(h),B=L*l,Bm=c(L)*c(l);
return CXP("maquette",P("La maquette d'un bâtiment (un pavé droit à toit plat) est à l'échelle "+M("1\\,:\\,"+k)+". Sur la maquette, la grande façade a une aire de "+M(nb(A)+" \\text{ cm}^2")+" et le bâtiment un volume de "+M(nb(V)+" \\text{ cm}^3")+".",
[["a) Aire réelle de la façade (m²)",L*h],["b) Volume réel du bâtiment (m³)",L*l*h],["c) Le toit réel a une aire de "+M(nb(B)+" \\text{ m}^2")+" : aire du toit sur la maquette (cm²)",Bm]],
["Les longueurs sont multipliées par "+k+" : les aires par "+k+"², les volumes par "+k+"³.","1 m² = 10'000 cm² ; 1 m³ = 1'000'000 cm³."],
"a) "+M(nb(A)+" \\cdot "+k+"^2 = "+nb(A*k*k))+" cm² "+M("= "+nb(L*h))+" m². b) "+M(nb(V)+" \\cdot "+k+"^3 = "+nb(V*k**3))+" cm³ "+M("= "+nb(L*l*h))+" m³. c) "+M(nb(B)+" \\text{ m}^2 = "+nb(B*10000)+" \\text{ cm}^2")+", "+M(nb(B*10000)+" \\div "+k+"^2 = "+nb(Bm))+" cm²."));
},
()=>{
let h,s,S,H;do{h=ri(15,30)/ 10;s=ri(10,40)/ 10;S=ri(40,250)/ 10;H=ri(12,45);}while(Math.abs(h-s)<0.3);
const k=S/ s,ha=h*k;
return CXP("ombre",P("À la même heure, un poteau vertical de "+M(D(h)+" \\text{ m}")+" a une ombre de "+M(D(s)+" \\text{ m}")+" et un arbre une ombre de "+M(D(S)+" \\text{ m}")+".",
[["a) Hauteur de l'arbre (m, au dixième)",r1(ha),0.1],["b) Longueur de l'ombre d'un immeuble de "+H+" m (m, au dixième)",r1((H*s)/ h),0.1],["c) Le triangle arbre-ombre est un agrandissement du triangle poteau-ombre : par combien son aire est-elle multipliée ? (au dixième)",r1(k*k),0.1]],
["Les rayons du soleil sont parallèles : les triangles (objet, ombre, rayon) sont semblables. Rapport k = ombre de l'arbre ÷ ombre du poteau.","Les aires sont multipliées par \\(k^2\\)."],
"a) "+M("k = \\frac{"+D(S)+"}{"+D(s)+"}")+", "+M(D(h)+" \\cdot k \\approx "+D(r1(ha)))+" m. b) "+M(H+" \\cdot \\frac{"+D(s)+"}{"+D(h)+"} \\approx "+D(r1((H*s)/ h)))+" m. c) "+M("k^2 \\approx "+D(r1(k*k)))+"."));
});
ADD("coordmp","triangle",
()=>{
let A,B,C,Dp;do{A=[ri(0,10),ri(0,10)];B=[A[0]+ri(20,50),A[1]+ri(-8,8)];C=[B[0]+ri(-10,6),B[1]+ri(20,45)];Dp=[A[0]+ri(-6,8),C[1]+ri(-8,8)];}while(Dp[0]>=C[0]-10);
const d=(P1,P2)=>Math.hypot(P2[0]-P1[0],P2[1]-P1[1]),per=d(A,B)+d(B,C)+d(C,Dp)+d(Dp,A),AC=d(A,C);
const cr=(P1,P2,P3)=>(P2[0]-P1[0])*(P3[1]-P1[1])-(P2[1]-P1[1])*(P3[0]-P1[0]),Ai=(Math.abs(cr(A,B,C))+Math.abs(cr(A,C,Dp)))/ 2;
return CXP("terrain",P("Le plan d'un terrain (repère orthonormé, unité : 1 m) donne ses quatre coins : "+M("A"+PT(A))+", "+M("B"+PT(B))+", "+M("C"+PT(C))+" et "+M("D"+PT(Dp))+".",
[["a) Longueur de clôture pour faire le tour du terrain (m, au dixième)",r1(per),0.1],["b) Longueur de la diagonale "+M("AC")+" (m, au dixième)",r1(AC),0.1],["c) Aire du terrain (m², au dixième)",r1(Ai),0.1]],
["Périmètre : somme des quatre côtés, chacun par la formule de la distance.","Aire : la diagonale [AC] coupe le terrain en deux triangles ; aire d'un triangle = ½ |x₁y₂ − x₂y₁| avec les composantes de deux de ses côtés."],
"a) "+M("AB + BC + CD + DA \\approx "+D(r1(per)))+" m. b) "+M("AC = \\sqrt{"+(C[0]-A[0])**2+" + "+(C[1]-A[1])**2+"} \\approx "+D(r1(AC)))+" m. c) "+M("\\frac{"+Math.abs(cr(A,B,C))+"}{2} + \\frac{"+Math.abs(cr(A,C,Dp))+"}{2} = "+D(Ai))+" m²."));
},
()=>{
let A,B,C;do{A=[ri(5,30),ri(5,30)];B=[ri(40,90),ri(5,60)];C=[ri(5,90),ri(40,80)];}while((A[0]+C[0])%2||(A[1]+C[1])%2||Math.hypot(B[0]-C[0],B[1]-C[1])<25||Math.abs(C[0]-(A[0]+B[0])/ 2)<3);
const Mi=[(A[0]+C[0])/ 2,(A[1]+C[1])/ 2],N=[(A[0]+B[0])/ 2,(A[1]+B[1])/ 2],dAB=Math.hypot(B[0]-A[0],B[1]-A[1]),dCN=Math.hypot(C[0]-N[0],C[1]-N[1]);
return CXP("percage",P("Sur une plaque d'aluminium, on doit percer trois trous de centres "+M("A"+PT(A))+", "+M("B"+PT(B))+" et "+M("C"+PT(C))+" (coordonnées en mm depuis le coin de la plaque).",
[["a) Entraxe "+M("AB")+" (mm, au dixième)",r1(dAB),0.1],["b) Coordonnées du milieu de "+M("[AC]")+", où l'on perce un quatrième trou (« x ; y »)",PAIR(Mi[0],Mi[1])],["c) Distance de "+M("C")+" au milieu de "+M("[AB]")+" (mm, au dixième)",r1(dCN),0.1]],
["Entraxe = distance entre deux centres : \\(\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).","Milieu : moyenne des coordonnées. c) Calcule d'abord le milieu de [AB]."],
"a) "+M("\\sqrt{"+(B[0]-A[0])**2+" + "+(B[1]-A[1])**2+"} \\approx "+D(r1(dAB)))+" mm. b) "+M(PT(Mi))+". c) Milieu de [AB] : "+M(PT(N))+", distance "+M("\\approx "+D(r1(dCN)))+" mm."));
});
ADD("vectmp","parallelogramme",
()=>{
let u,w,t;do{u=[R.nz(-12,12),R.nz(-12,12)];w=[R.nz(-4,4),R.nz(-4,4)];t=pk([20,30,40,45,90]);}while(Math.hypot(...u)<8||u[0]+w[0]===0||u[1]+w[1]===0);
const v=[u[0]+w[0],u[1]+w[1]],sp=Math.hypot(...v),dist=(sp*t)/ 60;
return CXP("courant",P("Un bateau de patrouille avance à la vitesse "+M("\\vec{u} = "+PT(u))+" par rapport à l'eau ; le courant a la vitesse "+M("\\vec{w} = "+PT(w))+" (composantes est et nord, en km/h).",
[["a) Vitesse réelle "+M("\\vec{u} + \\vec{w}")+" (« x ; y »)",PAIR(v[0],v[1])],["b) Vitesse réelle en km/h (norme, au dixième)",r1(sp),0.1],["c) Distance parcourue en "+t+" min (km, au dixième)",r1(dist),0.1]],
["La vitesse réelle est la somme des deux vecteurs vitesse : on additionne les composantes.","Norme : \\(\\sqrt{x^2 + y^2}\\). c) Distance = vitesse · durée (en heures)."],
"a) "+M(PT(v))+". b) "+M("\\sqrt{"+v[0]**2+" + "+v[1]**2+"} \\approx "+D(r1(sp)))+" km/h. c) "+M("\\sqrt{"+(v[0]**2+v[1]**2)+"} \\cdot \\frac{"+t+"}{60} \\approx "+D(r1(dist)))+" km."));
},
()=>{
let u,v,a,b;do{u=[R.nz(-5,5),R.nz(-5,5)];v=[R.nz(-5,5),R.nz(-5,5)];a=R.nz(-4,4);b=R.nz(-4,4);}while(u[0]*v[1]-u[1]*v[0]===0||Math.abs(a)===1&&Math.abs(b)===1);
const w=[a*u[0]+b*v[0],a*u[1]+b*v[1]],det=u[0]*v[1]-u[1]*v[0];
return CXP("base",P("On donne "+M("\\vec{u} = "+PT(u))+", "+M("\\vec{v} = "+PT(v))+" et "+M("\\vec{w} = "+PT(w))+". On cherche les nombres "+M("a")+" et "+M("b")+" tels que "+M("\\vec{w} = a\\vec{u} + b\\vec{v}")+".",
[["a) Déterminant de "+M("\\vec{u}")+" et "+M("\\vec{v}")+" ("+M("x_u y_v - y_u x_v")+")",det],["b) "+M("a"),a],["c) "+M("b"),b]],
["Déterminant non nul : u et v ne sont pas colinéaires, la décomposition existe et elle est unique.","Composante par composante : "+pT([u[0],0]).replace("x","a")+(v[0]<0?" − ":" + ")+(Math.abs(v[0])===1?"":Math.abs(v[0]))+"b = "+T(w[0])+" et "+pT([u[1],0]).replace("x","a")+(v[1]<0?" − ":" + ")+(Math.abs(v[1])===1?"":Math.abs(v[1]))+"b = "+T(w[1])+" (système)."],
"a) "+M(pr(u[0])+" \\cdot "+pr(v[1])+" - "+pr(u[1])+" \\cdot "+pr(v[0])+" = "+det)+". Système "+M(pr(u[0])+"a + "+pr(v[0])+"b = "+w[0])+", "+M(pr(u[1])+"a + "+pr(v[1])+"b = "+w[1])+" : b) "+M("a = "+a)+". c) "+M("b = "+b)+"."));
});
ADD("scalmp","triangle",
()=>{
let F,d;do{F=[10*R.nz(-8,8),10*R.nz(-8,8)];d=[ri(2,15),R.nz(-6,6)];}while(F[0]*d[0]+F[1]*d[1]<=0||Math.abs(F[0]*d[1]-F[1]*d[0])<1);
const W=F[0]*d[0]+F[1]*d[1],nF=Math.hypot(...F),ang=deg(Math.acos(W/(nF*Math.hypot(...d))));
return CXP("travail",P("Un treuil tire une charge avec la force "+M("\\vec{F} = "+PT(F))+" (N) ; la charge se déplace de "+M("\\vec{d} = "+PT(d))+" (m). Le travail de la force vaut "+M("W = \\vec{F} \\cdot \\vec{d}")+" (en joules).",
[["a) Travail "+M("W")+" (J)",W],["b) Angle entre la force et le déplacement (°, au dixième)",r1(ang),0.1],["c) Intensité de la force (N, au dixième)",r1(nF),0.1]],
["Produit scalaire : \\(x_1x_2 + y_1y_2\\).","\\(\\cos \\alpha = W \\div (\\|\\vec{F}\\| \\cdot \\|\\vec{d}\\|)\\)."],
"a) "+M(F[0]+" \\cdot "+d[0]+" + "+pr(F[1])+" \\cdot "+pr(d[1])+" = "+W)+" J. b) "+M("\\cos\\alpha = \\frac{"+W+"}{\\sqrt{"+(F[0]**2+F[1]**2)+"} \\cdot \\sqrt{"+(d[0]**2+d[1]**2)+"}}")+", "+M("\\alpha \\approx "+D(r1(ang))+"°")+". c) "+M("\\sqrt{"+(F[0]**2+F[1]**2)+"} \\approx "+D(r1(nF)))+" N."));
},
()=>{
let a,b,c,w,k;do{a=R.nz(-6,6);b=R.nz(-6,6);c=R.nz(-6,6);w=[R.nz(-5,5),R.nz(-5,5)];k=(-a*b)/ c;}while(!Number.isInteger(2*k)||k===0||a*w[0]+k*w[1]===0||Math.abs(a)===Math.abs(b)||a*w[1]===k*w[0]);
const u=[a,k],ps=a*w[0]+k*w[1],ang=deg(Math.acos(ps/(Math.hypot(...u)*Math.hypot(...w))));
return CXP("orthogonal",P("On donne "+M("\\vec{u} = ("+a+" \\,;\\, k)")+", "+M("\\vec{v} = "+PT([b,c]))+" et "+M("\\vec{w} = "+PT(w))+".",
[["a) Valeur de "+M("k")+" pour que "+M("\\vec{u}")+" et "+M("\\vec{v}")+" soient orthogonaux (fraction acceptée)",k],["b) Avec cette valeur, "+M("\\vec{u} \\cdot \\vec{w}")+" (fraction acceptée)",ps],["c) Angle entre "+M("\\vec{u}")+" et "+M("\\vec{w}")+" (°, au dixième)",r1(ang),0.1]],
["Orthogonaux ⇔ produit scalaire nul : "+a+" · "+tT(b)+" + k · "+tT(c)+" = 0.","cos θ = (u · w) ÷ (‖u‖ · ‖w‖)."],
"a) "+M(a+" \\cdot "+pr(b)+" + "+pr(c)+"k = 0 \\iff k = "+fx(k))+". b) "+M(a+" \\cdot "+pr(w[0])+" + "+fx(k)+" \\cdot "+pr(w[1])+" = "+fx(ps))+". c) "+M("\\theta \\approx "+D(r1(ang))+"°")+"."));
});
ADD("projmp","projete",
()=>{
let A,B,C,u,cr;do{A=[ri(-20,0),ri(-20,0)];u=[ri(3,8),R.nz(-4,6)];B=[A[0]+10*u[0],A[1]+10*u[1]];C=[ri(-10,60),ri(10,70)];cr=u[0]*(C[1]-A[1])-u[1]*(C[0]-A[0]);}while(Math.abs(cr)/ Math.hypot(...u)<10||Math.abs(cr)/ Math.hypot(...u)>80);
const L=Math.hypot(...u),dist=Math.abs(cr)/ L,AH=(u[0]*(C[0]-A[0])+u[1]*(C[1]-A[1]))/ L,Pm=pk([45,60,80,120]);
return CXP("route",P("Une route rectiligne passe par "+M("A"+PT(A))+" et "+M("B"+PT(B))+" ; une ferme est en "+M("C"+PT(C))+" (repère en m). On construit le chemin le plus court de la ferme à la route ; il la rejoint en "+M("H")+".",
[["a) Longueur du chemin "+M("CH")+" (m, au dixième)",r1(dist),0.1],["b) Distance "+M("AH")+" le long de la route (m, au dixième)",r1(Math.abs(AH)),0.1],["c) Coût du chemin à "+Pm+" CHF le mètre (CHF, à l'unité)",r0(dist*Pm),1]],
["H est le projeté orthogonal de C sur (AB). Avec u = AB : AH = |AB · AC| ÷ ‖AB‖.","CH : Pythagore dans le triangle ACH, ou |déterminant de AB et AC| ÷ ‖AB‖. c) Utilise la longueur non arrondie."],
"a) "+M("CH = \\frac{|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})|}{AB} \\approx "+D(r1(dist)))+" m. b) "+M("AH = \\frac{|\\overrightarrow{AB} \\cdot \\overrightarrow{AC}|}{AB} \\approx "+D(r1(Math.abs(AH))))+" m. c) "+M(D(r2c(dist))+" \\cdot "+Pm+" \\approx "+nb(r0(dist*Pm)))+" CHF."));
},
()=>{
let F,u;do{F=[10*R.nz(-9,9),10*R.nz(-9,9)];u=[R.nz(-4,4),R.nz(-4,4)];}while(F[0]*u[0]+F[1]*u[1]<=0||F[0]*u[1]-F[1]*u[0]===0);
const nu=Math.hypot(...u),par=(F[0]*u[0]+F[1]*u[1])/ nu,perp=Math.abs(F[0]*u[1]-F[1]*u[0])/ nu,s=ri(3,20);
return CXP("rail",P("Un chariot ne peut rouler que le long d'un rail de direction "+M("\\vec{u} = "+PT(u))+". On le tire avec la force "+M("\\vec{F} = "+PT(F))+" (N).",
[["a) Composante utile de la force, le long du rail (N, au dixième)",r1(par),0.1],["b) Composante perpendiculaire au rail (N, au dixième)",r1(perp),0.1],["c) Travail de la force quand le chariot avance de "+s+" m sur le rail (J, à l'unité)",r0(par*s),1]],
["Composante utile = projection scalaire de \\(\\vec{F}\\) sur \\(\\vec{u}\\) : \\((\\vec{F} \\cdot \\vec{u}) \\div \\|\\vec{u}\\|\\).","Composante perpendiculaire : Pythagore avec ‖F‖, ou |déterminant| ÷ ‖u‖. c) Travail = composante utile · distance."],
"a) "+M("\\frac{"+(F[0]*u[0]+F[1]*u[1])+"}{\\sqrt{"+(u[0]**2+u[1]**2)+"}} \\approx "+D(r1(par)))+" N. b) "+M("\\frac{"+Math.abs(F[0]*u[1]-F[1]*u[0])+"}{\\sqrt{"+(u[0]**2+u[1]**2)+"}} \\approx "+D(r1(perp)))+" N. c) "+M(D(r2c(par))+" \\cdot "+s+" \\approx "+nb(r0(par*s)))+" J."));
});
ADD("pvectmp","calcul",
()=>{
let A,B,C,n;do{A=[0,0,ri(3,6)];B=[ri(4,12),0,A[2]];C=[ri(0,12),ri(3,8),A[2]+ri(2,5)];n=X3(SUB3(B,A),SUB3(C,A));}while(n[2]===0);
const Ai=N3(n)/ 2,tu=pk([10,12,14]);
return CXP("toit",P("Un pan de toit triangulaire a pour sommets "+M("A"+V3(A))+", "+M("B"+V3(B))+" et "+M("C"+V3(C))+" (coordonnées en m, "+M("z")+" = hauteur).",
[["a) Troisième composante de "+M("\\overrightarrow{AB} \\times \\overrightarrow{AC}"),n[2]],["b) Aire du pan de toit (m², au centième)",r2c(Ai),0.01],["c) Nombre minimal de tuiles à commander, à raison de "+tu+" tuiles par m²",Math.ceil(+(Ai*tu).toPrecision(12))]],
["\\(AB = B - A\\), \\(AC = C - A\\) ; produit vectoriel composante par composante.","Aire du triangle = ½ ‖AB × AC‖. c) Arrondis vers le haut (valeur non arrondie de l'aire)."],
M("\\overrightarrow{AB} = "+V3(SUB3(B,A))+", \\overrightarrow{AC} = "+V3(SUB3(C,A))+", \\overrightarrow{AB} \\times \\overrightarrow{AC} = "+V3(n))+". a) "+M(n[2])+". b) "+M("\\frac{1}{2}\\sqrt{"+DOT3(n,n)+"} \\approx "+D(r2c(Ai)))+" m². c) "+M(D(r2c(Ai))+" \\cdot "+tu+" \\approx "+D(r2c(Ai*tu)))+" : "+M(Math.ceil(+(Ai*tu).toPrecision(12)))+" tuiles."));
},
()=>{
let u,v,w,n,Vv;do{u=[ri(2,6),R.nz(-2,2),0];v=[R.nz(-2,2),ri(2,6),ri(0,2)];w=[ri(-2,2),ri(-2,2),ri(3,7)];n=X3(u,v);Vv=DOT3(n,w);}while(Vv===0||n.some((c)=>c===0));
return CXP("caisse",P("Une caisse inclinée a la forme d'un parallélépipède construit sur les arêtes "+M("\\vec{u} = "+V3(u))+", "+M("\\vec{v} = "+V3(v))+" et "+M("\\vec{w} = "+V3(w))+" (en dm).",
[["a) Première composante de "+M("\\vec{u} \\times \\vec{v}"),n[0]],["b) Volume de la caisse (dm³)",Math.abs(Vv)],["c) Aire de la face construite sur "+M("\\vec{u}")+" et "+M("\\vec{v}")+" (dm², au centième)",r2c(N3(n)),0.01]],
["Produit vectoriel \\(u \\times v\\) composante par composante.","Volume = |(u × v) · w| (produit mixte). Aire du parallélogramme = ‖\\(u \\times v\\)‖."],
M("\\vec{u} \\times \\vec{v} = "+V3(n))+". a) "+M(n[0])+". b) "+M("|"+V3(n)+" \\cdot "+V3(w)+"| = "+Math.abs(Vv))+" dm³. c) "+M("\\sqrt{"+DOT3(n,n)+"} \\approx "+D(r2c(N3(n))))+" dm²."));
});
ADD("explogfn","points",
()=>{
let T0,T5,tt,Sx,a,b;do{T0=10*ri(15,60);T5=ri(Math.round(T0*0.35),Math.round(T0*0.7));a=T0-20;b=((T5-20)/ a)**(1/ 5);Sx=pk([40,50,60,80]);tt=Math.log((Sx-20)/ a)/ Math.log(b);}while(T5<=Sx+10||tt>120);
const pc=pk(["Une pièce sortie du four de trempe","Une soudure","Une pièce forgée"]);
return CXP("refroidissement",P(pc+" refroidit dans un atelier à 20 °C. Sa température suit "+M("T(t) = 20 + a \\cdot b^t")+" (°C, "+M("t")+" en minutes). On mesure "+M(nb(T0)+"\\,°\\text{C}")+" à "+M("t = 0")+" et "+M(T5+"\\,°\\text{C}")+" à "+M("t = 5")+".",
[["a) "+M("a"),a],["b) "+M("b")+" (au millième)",+b.toFixed(3),0.001],["c) Après combien de minutes la pièce atteint-elle "+Sx+" °C ? (au dixième)",r1(tt),0.1]],
["En \\(t = 0\\) : \\(b^0 = 1\\), donc \\(T(0) = 20 + a\\).","En \\(t = 5\\) : \\(b^5 = ("+T5+" - 20) \\div "+a+"\\). c) Résous \\(20 + a \\cdot b^t = "+Sx+"\\) avec les logarithmes (valeur de b non arrondie)."],
"a) "+M(nb(T0)+" - 20 = "+nb(a))+". b) "+M("b = \\left(\\frac{"+(T5-20)+"}{"+nb(a)+"}\\right)^{1/5} \\approx "+D(+b.toFixed(3)))+". c) "+M("b^t = \\frac{"+(Sx-20)+"}{"+nb(a)+"}")+", "+M("t = \\frac{\\log("+(Sx-20)+" \\div "+nb(a)+")}{\\log b} \\approx "+D(r1(tt)))+" min."));
},
()=>{
const N0=100*ri(5,80),Th=pk([2,3,5,6,8,12]),t1=ri(1,4)*Th+ri(1,Th-1),Nx=N0/ pk([3,5,6,10,20]),b=0.5**(1/ Th),tx=Math.log(Nx/ N0)/ Math.log(b);
return CXP("isotope",P("Un isotope utilisé en radiographie industrielle a une demi-vie de "+M(Th)+" jours. Une source en contient "+M(nb(N0))+" mg ; on écrit "+M("N(t) = "+nb(N0)+" \\cdot b^t")+" ("+M("t")+" en jours).",
[["a) "+M("b")+" (au millième)",+b.toFixed(3),0.001],["b) Masse restante après "+t1+" jours (mg, au dixième)",r1(N0*b**t1),0.1],["c) Après combien de jours reste-t-il "+M(D(r2c(Nx)))+" mg ? (au dixième)",r1(Math.log(r2c(Nx)/ N0)/ Math.log(b)),0.1]],
["Demi-vie : N("+Th+") = "+nbT(N0)+" ÷ 2, donc \\(b^{"+Th+"} = 0{,}5\\).","c) "+nbT(N0)+" · bᵗ = "+T(r2c(Nx))+" : isole bᵗ, puis logarithmes."],
"a) "+M("b = 0{,}5^{1/"+Th+"} \\approx "+D(+b.toFixed(3)))+". b) "+M(nb(N0)+" \\cdot 0{,}5^{"+t1+"/"+Th+"} \\approx "+D(r1(N0*b**t1)))+" mg. c) "+M("t = \\frac{\\log("+D(r2c(Nx))+" \\div "+nb(N0)+")}{\\log b} \\approx "+D(r1(Math.log(r2c(Nx)/ N0)/ Math.log(b))))+" jours."));
});
ADD("eqirrmp","deuxracines",
()=>{
let x1,x2,c,a,b;do{c=ri(-4,6);x1=c+ri(2,9);x2=c-ri(1,6);a=x1+x2-2*c;b=c*c-x1*x2;}while(a<=0||b===0||c===0||x1===0||x2===0);
return CXP("parasite",P("On résout "+M("\\sqrt{"+cfD(a)+"x "+(b<0?"- "+-b:"+ "+b)+"} = x "+(c<0?"+ "+-c:c===0?"":"- "+c))+".",
[["a) Solutions de l'équation obtenue en élevant au carré (séparées par « ; »)",SET([x1,x2])],["b) Solution(s) de l'équation de départ",SET([x1])],["c) Valeur de la racine pour cette solution",x1-c]],
["Élève les deux membres au carré : \\("+(a===1?"":a)+"x "+(b<0?"- "+-b:"+ "+b)+" = (x "+(c<0?"+ "+-c:"- "+c)+")^2\\), puis résous l'équation du 2e degré.","Vérifie chaque solution dans l'équation de départ : une racine carrée n'est jamais négative, il faut x "+(c<0?"+ "+-c:"− "+c)+" ≥ 0."],
"a) "+M(poly([1,-(2*c+a),c*c-b])+" = 0 \\iff ("+xm(x1)+")("+xm(x2)+") = 0")+" : "+M("x = "+x1)+" et "+M("x = "+x2)+". b) "+M("x = "+x2)+" donne "+M("x "+(c<0?"+ "+-c:"- "+c)+" = "+(x2-c)+" < 0")+" : rejetée ; il reste "+M("x = "+x1)+". c) "+M("\\sqrt{"+(a*x1+b)+"} = "+(x1-c))+"."));
},
()=>{
const L1=ri(20,250)/ 100,T2=ri(12,35)/ 10,dT=0.1;
const P1=2*Math.PI*Math.sqrt(L1/ 9.81),L2=9.81*(T2/(2*Math.PI))**2,Lr=9.81*((P1-dT)/(2*Math.PI))**2;
return CXP("pendule",P("Pour un pendule simple de longueur "+M("L")+" (m), la durée d'une oscillation vaut "+M("T = 2\\pi\\sqrt{\\frac{L}{9{,}81}}")+" (s). Un horloger règle le balancier d'une horloge.",
[["a) Durée d'une oscillation pour "+M("L = "+D(L1))+" m (s, au centième)",r2c(P1),0.01],["b) Longueur pour une oscillation de "+M(D(T2))+" s (m, au centième)",r2c(L2),0.01],["c) De combien de cm faut-il raccourcir un pendule de "+M(D(L1))+" m pour que "+M("T")+" diminue de 0,1 s ? (cm, au dixième)",r1((L1-Lr)*100),0.1]],
["b) Isole la racine (divise par \\(2\\pi\\)), puis élève au carré : \\(L = 9{,}81 \\cdot (T \\div 2\\pi)^2\\).","c) Calcule la longueur qui donne \\(T - 0{,}1\\) s (valeur de \\(T\\) non arrondie), puis la différence en cm."],
"a) "+M("2\\pi\\sqrt{\\frac{"+D(L1)+"}{9{,}81}} \\approx "+D(r2c(P1)))+" s. b) "+M("L = 9{,}81 \\cdot \\left(\\frac{"+D(T2)+"}{2\\pi}\\right)^2 \\approx "+D(r2c(L2)))+" m. c) "+M("9{,}81 \\cdot \\left(\\frac{T - 0{,}1}{2\\pi}\\right)^2 \\approx "+D(+Lr.toFixed(4)))+" m : "+M("\\approx "+D(r1((L1-Lr)*100)))+" cm."));
});

for(const id of["eqratmp","logprop","croissexp","volmp","similmp","coordmp","vectmp","scalmp","projmp","pvectmp","explogfn","eqirrmp"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}
})();

