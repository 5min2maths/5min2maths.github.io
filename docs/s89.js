
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{

derivregles:[
()=>{
let a1,a2,m,d0;do{a1=ri(-4,2);a2=ri(a1+2,5);m=R.nz(-6,6);d0=R.nz(-9,9);}while((a1+a2)%2!==0||3*a1*a2+m===0||a1+a2===0||a1*a2===0||m===3*((a2-a1)/ 2)**2);
const B=-1.5*(a1+a2),C=3*a1*a2+m,f=(x)=>x**3+B*x*x+C*x+d0,mn=m-3*((a2-a1)/ 2)**2,n2=f(a2)-m*a2;
return P("Soit "+M("f(x) = "+poly([1,B,C,d0]))+".",
[["a) Abscisses des points où la tangente est parallèle à la droite "+M("y = "+poly([m,0]))+" (séparées par « ; »)",SET([a1,a2])],
["b) Ordonnée à l'origine de la tangente au point d'abscisse "+M(a2),n2],["c) Plus petite pente possible d'une tangente au graphe de "+M("f"),mn]],
["Deux droites parallèles ont la même pente : résous \\(f'(x) = "+m+"\\), avec \\(f'(x) = 3x^2\\) "+(2*B<0?"− "+-2*B:"+ "+2*B)+"x "+(C<0?"− "+-C:"+ "+C)+".",
"b) Tangente : \\(y = f'("+a2+")(x - "+tT(a2)+") + f("+a2+")\\), puis \\(x = 0\\). c) \\(f'(x)\\) est un trinôme tourné vers le haut : sa plus petite valeur est à son sommet."],
"a) "+M(poly([3,2*B,C])+" = "+m+" \\iff "+poly([3,2*B,3*a1*a2])+" = 0 \\iff 3("+xm(a1)+")("+xm(a2)+") = 0")+" : "+M("x = "+a1)+" et "+M("x = "+a2)+". b) "+M("f("+a2+") = "+f(a2))+", "+M("y = "+m+"("+xm(a2)+")"+sg(f(a2))+" = "+poly([m,n2]))+" : "+M(n2)+". c) Sommet de "+M("f'")+" en "+M("x = "+D((a1+a2)/ 2))+" : "+M("f'("+D((a1+a2)/ 2)+") = "+D(mn))+".");
},
],
derivcomp:[
()=>{
let a,b,xs;
do{a=ri(2,6);b=R.nz(-9,9);xs=[];for(let x=-4;x<=20;x++){const v=a*x+b,s=Math.round(Math.sqrt(Math.max(v,0)));if(v>0&&s*s===v&&x!==0)xs.push([x,s]);}}while(xs.length<2);
let i,j;do{i=ri(0,xs.length-1);j=ri(0,xs.length-1);}while(i===j||2*xs[i][1]**2===a*xs[i][0]||a===2*xs[i][1]);
const[x0,q]=xs[i],[x1,m]=xs[j],n0=q-(a*x0)/(2*q);
return P("Soit "+M("f(x) = \\sqrt{"+poly([a,b])+"}")+".",
[["a) "+M("f'("+x0+")")+" (fraction acceptée)",a/(2*q)],["b) Ordonnée à l'origine de la tangente au point d'abscisse "+M(x0)+" (fraction acceptée)",n0],
["c) Abscisse du point où la tangente a une pente de "+M(frac(a,2*m)),x1]],
["Dérivée d'une composée : \\((\\sqrt{u})' = u' \\div (2\\sqrt{u})\\), avec u = "+pT([a,b])+" et \\(u' = "+a+"\\).",
"b) Tangente : y = f'("+x0+")(x − "+tT(x0)+") + f("+x0+"), puis \\(x = 0\\). c) Résous "+a+" ÷ (2√("+pT([a,b])+")) = "+a/ gcd(a,2*m)+"/"+(2*m)/ gcd(a,2*m)+" : d'abord √(…) = "+m+"."],
M("f'(x) = \\frac{"+a+"}{2\\sqrt{"+poly([a,b])+"}}")+". a) "+M("f("+x0+") = \\sqrt{"+q*q+"} = "+q)+", "+M("f'("+x0+") = \\frac{"+a+"}{"+2*q+"}"+(gcd(a,2*q)>1?" = "+frac(a,2*q):""))+". b) "+M("y = "+frac(a,2*q)+"("+xm(x0)+") + "+q)+" : en "+M("x = 0")+", "+M("y = "+frac(2*q*q-a*x0,2*q))+". c) "+M("\\sqrt{"+poly([a,b])+"} = "+m+" \\iff "+poly([a,b])+" = "+m*m+" \\iff x = "+x1)+".");
},
],
derivprodquot:[
()=>{
let a1,a2;do{a1=ri(-5,3);a2=ri(a1+2,7);}while((a1+a2)%2!==0||a1*a2===0||a1+a2===0);
const p=(a1+a2)/ 2,c=-a1*a2;
return P("Soit "+M("f(x) = \\frac{x^2"+sg(c)+"}{"+xm(p)+"}")+", pour "+M("x \\neq "+p)+".",
[["a) Abscisses où "+M("f'(x) = 0")+" (séparées par « ; »)",SET([a1,a2])],["b) Valeur du maximum local",2*a1],["c) Valeur du minimum local",2*a2]],
["Dérivée d'un quotient : (u ÷ v)' = (u'v − uv') ÷ v². Le dénominateur ("+xmT(p)+")² est positif : le signe de f' est celui du numérateur.",
"Numérateur : 2x("+xmT(p)+") − (x² "+(c<0?"− "+-c:"+ "+c)+") = x² "+(p>0?"− "+2*p:"+ "+-2*p)+"x "+(c>0?"− "+c:"+ "+-c)+". Tableau de signes, sans oublier la valeur interdite "+p+"."],
M("f'(x) = \\frac{"+poly([1,-2*p,-c])+"}{("+xm(p)+")^2} = \\frac{("+xm(a1)+")("+xm(a2)+")}{("+xm(p)+")^2}")+". a) "+M(a1)+" et "+M(a2)+". "+M("f'")+" est positive, négative, (valeur interdite "+M(p)+"), négative, positive. b) Maximum local "+M("f("+a1+") = \\frac{"+(a1*a1+c)+"}{"+(a1-p)+"} = "+2*a1)+". c) Minimum local "+M("f("+a2+") = \\frac{"+(a2*a2+c)+"}{"+(a2-p)+"} = "+2*a2)+" : le maximum local est plus petit que le minimum local (deux branches séparées par la valeur interdite).");
},
()=>{
const[b,t1,t2]=pk([[6,4,9],[6,3,12],[6,2,18],[4,2,8],[10,5,20],[10,4,25],[12,8,18],[12,9,16],[12,6,24],[8,4,16],[9,3,27]]),k=ri(2,6);
const a=k*(t1+t2),Cm=a/(2*b);
return P("Après une prise de médicament, la concentration dans le sang vaut "+M("C(t) = \\frac{"+a+"t}{t^2 + "+b*b+"}")+" (mg/L, "+M("t")+" en heures). Le traitement est efficace tant que "+M("C(t) \\geq "+k)+" mg/L.",
[["a) Instant où la concentration est maximale (h)",b],["b) Concentration maximale (mg/L, au centième)",Cm,0.01],["c) Pendant combien d'heures le traitement est-il efficace ?",t2-t1]],
["Dérivée d'un quotient : le numérateur de \\(C'(t)\\) vaut \\("+a+"(t^2 + "+b*b+") - "+a+"t \\cdot 2t = "+a+"("+b*b+" - t^2)\\).",
"c) Le dénominateur est positif : \\(C(t) \\ge "+k+" \\iff "+a+"t \\ge "+k+"(t^2 + "+b*b+")\\). Ramène tout d'un côté, divise par "+k+", factorise."],
"a) "+M("C'(t) = \\frac{"+a+"("+b*b+" - t^2)}{(t^2 + "+b*b+")^2}")+" s'annule en "+M("t = "+b)+" (positive avant, négative après). b) "+M("C("+b+") = \\frac{"+a*b+"}{"+2*b*b+"} \\approx "+D(r2c(Cm)))+" mg/L. c) "+M("t^2 - "+(t1+t2)+"t + "+b*b+" \\leq 0 \\iff (t - "+t1+")(t - "+t2+") \\leq 0")+" : de "+M(t1)+" h à "+M(t2)+" h, soit "+M(t2-t1)+" h.");
},
],
derivref:[
()=>{
let b,m,n;do{b=ri(1,4);m=ri(2,6);n=ri(1,7);}while(n===m);
const a=2*b*m;
return P("Le bénéfice d'une petite entreprise (milliers de CHF) dépend de son budget de publicité "+M("x")+" (milliers de CHF) : "+M("B(x) = "+a+"\\sqrt{x}"+(b===1?" - x":" - "+b+"x"))+".",
[["a) Budget qui donne le plus grand bénéfice",m*m],["b) Bénéfice maximal",b*m*m],["c) "+M("B'("+n*n+")")+" (fraction acceptée)",(b*(m-n))/ n],["d) Budget non nul pour lequel le bénéfice est nul",4*m*m]],
["\\((\\sqrt{x})' = 1 \\div (2\\sqrt{x})\\), donc \\(B'(x) = "+a+" \\div (2\\sqrt{x}) - "+b+" = "+a/ 2+" \\div \\sqrt{x} - "+b+"\\).",
"\\(B'(x) = 0 \\iff \\sqrt{x} = "+a/ 2+" \\div "+b+"\\). d) "+a+"√x = "+(b===1?"":b)+"x : divise par \\(\\sqrt{x}\\) (x ≠ 0)."],
M("B'(x) = \\frac{"+a/ 2+"}{\\sqrt{x}} - "+b)+". a) "+M("\\sqrt{x} = "+m)+", "+M("x = "+m*m)+" (B' positive avant, négative après). b) "+M("B("+m*m+") = "+a+" \\cdot "+m+" - "+b*m*m+" = "+b*m*m)+". c) "+M("\\frac{"+a/ 2+"}{"+n+"} - "+b+" = "+frac(b*(m-n),n))+". d) "+M("\\sqrt{x} = "+2*m)+", "+M("x = "+4*m*m)+".");
},
],
tangente:[
()=>{
let a,b,c,x0,s,n;
do{a=pk([1,-1,2,-2,0.5]);b=R.nz(-6,6);c=R.nz(-8,8);x0=R.nz(-3,3);s=2*a*x0+b;n=c-a*x0*x0;}while(s===0||n===0);
const y0=a*x0*x0+b*x0+c,A=(n*n)/(2*Math.abs(s));
return P("On trace la tangente à la courbe de "+M("f(x) = "+poly([a,b,c]))+" au point d'abscisse "+M(x0)+".",
[["a) Pente de la tangente",s],["b) Ordonnée à l'origine de la tangente",n],["c) Aire du triangle formé par la tangente et les deux axes (fraction acceptée)",A]],
["Pente = f'("+x0+"). Tangente : y = f'("+x0+")(x − "+tT(x0)+") + f("+x0+").",
"c) La tangente coupe l'axe vertical en son ordonnée à l'origine et l'axe horizontal là où \\(y = 0\\) : triangle rectangle, aire = ½ · base · hauteur (longueurs positives)."],
"a) "+M("f'(x) = "+poly([2*a,b])+"")+", "+M("f'("+x0+") = "+s)+". b) "+M("f("+x0+") = "+D(y0))+", "+M("y = "+s+"("+xm(x0)+")"+sgD(y0)+" = "+poly([s,n]))+". c) Zéro : "+M("x = \\frac{"+D(-n)+"}{"+s+"}")+" ; aire "+M("\\frac{1}{2} \\cdot "+D(Math.abs(n))+" \\cdot \\frac{"+D(Math.abs(n))+"}{"+Math.abs(s)+"} = \\frac{"+D(n*n)+"}{"+2*Math.abs(s)+"}"+(Number.isInteger(n*n)&&gcd(n*n,2*Math.abs(s))>1?" = "+frac(n*n,2*Math.abs(s)):""))+".");
},
()=>{
let a,c,t1,t2;do{a=pk([1,2,-1,0.5]);c=ri(-5,5);t1=ri(-4,2);t2=ri(t1+1,5);}while(false);
const p=(t1+t2)/ 2,q=c+a*t1*t2,s1=2*a*t1,s2=2*a*t2;
let ang=Math.abs(deg(Math.atan(s1))-deg(Math.atan(s2)));if(ang>90)ang=180-ang;
return P("Par le point "+M("P("+D(p)+" \\,;\\, "+D(q)+")")+", on mène les deux tangentes à la courbe de "+M("f(x) = "+poly([a,0,c]))+".",
[["a) Abscisses des points de contact (séparées par « ; »)",SET([t1,t2])],["b) Pente de la tangente au point de contact le plus à droite",s2],["c) Angle aigu entre les deux tangentes (°, au dixième)",ang,0.1]],
["Appelle t l'abscisse du point de contact : la tangente a pour équation \\(y = f'(t)(x - t) + f(t)\\). Elle doit passer par P.",
"Remplace x et y par les coordonnées de P : équation du 2e degré en t. c) L'angle d'une droite de pente s avec l'axe horizontal vaut arctan s ; fais la différence."],
"Tangente en "+M("t")+" : "+M("y = "+cfD(2*a)+"t(x - t)"+(a<0?" - ":" + ")+cfD(Math.abs(a))+"t^2"+(c?sg(c):""))+". Par "+M("P")+" : "+M(poly([a,-2*a*p,a*t1*t2],"t")+" = 0")+", a) "+M("t = "+t1)+" ou "+M("t = "+t2)+". b) "+M("f'("+t2+") = "+s2)+". c) Pentes "+M(D(s1))+" et "+M(D(s2))+" : "+M("|\\arctan("+D(s1)+") - \\arctan("+D(s2)+")|")+", angle aigu "+M("\\approx "+D(r1(ang))+"°")+".");
},
],
variations:[
()=>{
let a1,a2,sgn,d0;do{a1=ri(-4,2);a2=ri(a1+2,4);sgn=pk([1,-1]);d0=R.nz(-9,9);}while((a1+a2)%2!==0);
const cs=[sgn,-1.5*sgn*(a1+a2),3*sgn*a1*a2,d0],f=(x)=>cs[0]*x**3+cs[1]*x*x+cs[2]*x+cs[3];
const xM=sgn>0?a1:a2,xm_=sgn>0?a2:a1,vM=f(xM),vm=f(xm_);
return P("Soit "+M("f(x) = "+poly(cs))+".",
[["a) Abscisse du maximum local",xM],["b) Valeur du maximum local",vM],["c) Pour combien de nombres entiers "+M("k")+" l'équation "+M("f(x) = k")+" a-t-elle trois solutions ?",vM-vm-1]],
["f'(x) = "+pT([3*cs[0],2*cs[1],cs[2]])+" : factorise, puis tableau de signes de \\(f'\\) et des variations de \\(f\\).",
"c) Une droite horizontale \\(y = k\\) coupe la courbe trois fois quand k est strictement entre le minimum local et le maximum local."],
M("f'(x) = "+poly([3*cs[0],2*cs[1],cs[2]])+" = "+(sgn>0?"":"-")+"3("+xm(a1)+")("+xm(a2)+")")+". a) Maximum local en "+M("x = "+xM)+". b) "+M("f("+xM+") = "+vM)+". c) Minimum local "+M("f("+xm_+") = "+vm)+" : trois solutions pour "+M(vm+" < k < "+vM)+", soit "+M(vM-vm-1)+" entiers.");
},
],
nbderive:[
()=>{
let a,b,c,x0,h1,h2;do{a=pk([1,2,3,-1,-2]);b=R.nz(-6,6);c=ri(-5,5);x0=R.nz(-3,4);h1=pk([0.1,0.2,0.5,-0.1]);h2=pk([0.25,0.5,2,3,-0.5]);}while(2*a*x0+b===0);
const fp=2*a*x0+b,Qt=fp+a*h2;
return P("On étudie "+M("f(x) = "+poly([a,b,c]))+" au point d'abscisse "+M(x0)+", avec le quotient "+M("Q(h) = \\frac{f("+x0+" + h) - f("+x0+")}{h}")+".",
[["a) "+M("Q("+D(h1)+")"),fp+a*h1],["b) "+M("f'("+x0+")")+" (limite de "+M("Q(h)")+" quand "+M("h \\to 0")+")",fp],["c) Pour quelle valeur de "+M("h")+" a-t-on "+M("Q(h) = "+D(Qt))+" ?",h2]],
["Développe \\(f("+x0+" + h) - f("+x0+")\\) : tous les termes sans h s'éliminent. Divise par h (h ≠ 0).",
"Tu dois obtenir Q(h) = "+fp+(a<0?" − ":" + ")+(Math.abs(a)===1?"":Math.abs(a))+"h. b) Fais tendre h vers 0. c) Résous Q(h) = "+T(Qt)+"."],
M("f("+x0+" + h) - f("+x0+") = "+poly([a,fp,0],"h"))+", donc "+M("Q(h) = "+poly([a,fp],"h"))+". a) "+M(D(fp+a*h1))+". b) "+M(fp)+". c) "+M(poly([a,fp],"h")+" = "+D(Qt)+" \\iff h = "+D(h2))+".");
},
()=>{
let k,x0,h1,N;do{k=ri(2,12);x0=ri(1,5);h1=ri(1,3);N=x0+ri(2,7);}while(N===x0+h1);
return P("On étudie "+M("f(x) = \\frac{"+k+"}{x}")+" au point d'abscisse "+M(x0)+", avec le quotient "+M("Q(h) = \\frac{f("+x0+" + h) - f("+x0+")}{h}")+". (fractions acceptées)",
[["a) "+M("Q("+h1+")"),-k/(x0*(x0+h1))],["b) "+M("f'("+x0+")"),-k/(x0*x0)],["c) Pour quelle valeur de "+M("h")+" a-t-on "+M("Q(h) = "+frac(-k,x0*N))+" ?",N-x0]],
["Mets "+k+" ÷ ("+x0+" + h) − "+k+" ÷ "+x0+" au même dénominateur, puis divise par h.",
"\\(Q(h) = -"+k+" \\div ("+x0+" \\cdot ("+x0+" + h))\\). b) Fais tendre h vers 0. c) Compare les dénominateurs : \\("+x0+"("+x0+" + h) = "+x0*N+"\\)."],
M("\\frac{"+k+"}{"+x0+" + h} - \\frac{"+k+"}{"+x0+"} = \\frac{-"+k+"h}{"+x0+"("+x0+" + h)}")+", donc "+M("Q(h) = \\frac{-"+k+"}{"+x0+"("+x0+" + h)}")+". a) "+M(frac(-k,x0*(x0+h1)))+". b) "+M(frac(-k,x0*x0))+". c) "+M(x0+" + h = "+N)+", "+M("h = "+(N-x0))+".");
},
],
tauxvar:[
()=>{


let a,b,t1,t2,Tm;do{a=pk([0.5,1,1.5]);b=ri(1,9);t1=ri(1,5);t2=t1+ri(2,7);Tm=ri(5,15);}while(Tm===t2||Tm===t1||a*Tm+b>20||2*a*Math.max(t2,Tm)+b>35);
const vm=a*(t1+t2)+b,V=a*Tm+b,d=(t)=>a*t*t+b*t;
return P("Une voiture accélère ; depuis l'instant "+M("t = 0")+", elle a parcouru "+M("d(t) = "+poly([a,b,0],"t"))+" mètres après "+M("t")+" secondes.",
[["a) Vitesse moyenne entre "+M(t1)+" s et "+M(t2)+" s (m/s)",vm],["b) À quel instant la vitesse instantanée est-elle égale à cette vitesse moyenne ? (s)",(t1+t2)/ 2],
["c) Après combien de secondes la vitesse moyenne depuis le départ atteint-elle "+M(D(V))+" m/s ?",Tm]],
["Vitesse moyenne = (d("+t2+") − d("+t1+")) ÷ ("+t2+" − "+t1+"). Vitesse instantanée = \\(d'(t)\\).",
"b) Résous \\(d'(t)\\) = vitesse moyenne trouvée. c) Vitesse moyenne entre 0 et T : \\(d(T) \\div T\\) ; simplifie par T, puis résous."],
"a) "+M("\\frac{"+D(d(t2))+" - "+D(d(t1))+"}{"+(t2-t1)+"} = "+D(vm))+" m/s. b) "+M("d'(t) = "+poly([2*a,b],"t")+" = "+D(vm)+" \\iff t = "+D((t1+t2)/ 2))+" s, le milieu de l'intervalle. c) "+M("\\frac{d(T)}{T} = "+poly([a,b],"T")+" = "+D(V)+" \\iff T = "+Tm)+" s.");
},
],


optimderiv:[
()=>{
const L=[];
for(let a=10;a<=40;a++)for(let b=6;b<a;b++){
const dd=16*(a+b)**2-48*a*b,r=Math.round(Math.sqrt(dd));
if(r*r!==dd)continue;const x=(4*(a+b)-r)/ 24;if(Number.isInteger(x)&&x>0&&2*x<b&&(a+b)%2===0)L.push([a,b,x]);
}
const[a,b,x]=pk(L),V=x*(a-2*x)*(b-2*x),c=(a+b)/ 2,Vc=(2*c**3)/ 27;
return Object.assign(P("Dans une feuille de "+M(a)+" cm sur "+M(b)+" cm, on découpe un carré de côté "+M("x")+" à chaque coin et on replie pour faire une boîte sans couvercle.",
[["a) Valeur de "+M("x")+" qui rend le volume maximal (cm)",x],["b) Volume maximal (cm³)",V],["c) Avec une feuille CARRÉE de même périmètre, volume maximal (cm³, au dixième)",Vc,0.1]],
["\\(V(x) = x("+a+" - 2x)("+b+" - 2x)\\), pour \\(0 < x < "+D(b/ 2)+"\\). Développe, puis dérive.",
"V'(x) = 12x² − "+4*(a+b)+"x + "+a*b+" ; résous \\(V'(x) = 0\\) et garde la solution comprise entre 0 et "+T(b/ 2)+". Feuille carrée de côté "+T(c)+" : V(x) = x("+T(c)+" − 2x)²."],
M("V(x) = "+poly([4,-2*(a+b),a*b,0])+", \\; V'(x) = "+poly([12,-4*(a+b),a*b]))+", zéros "+M(x)+" et "+M(fx((4*(a+b))/ 12-x))+" (hors domaine). a) "+M("x = "+x)+" cm. b) "+M(x+" \\cdot "+(a-2*x)+" \\cdot "+(b-2*x)+" = "+nb(V))+" cm³. c) Côté "+M(D(c))+", "+M("x = "+fx(c/ 6))+", "+M("V = \\frac{2 \\cdot "+D(c)+"^3}{27} \\approx "+D(r1(Vc)))+" cm³"+(Vc>V?" : la feuille carrée donne une boîte plus grande.":".")),{ctx:"boite"});
},
()=>{
const V=pk([250,330,400,500,600,750,850,1000,1500,2000]),r=Math.cbrt(V/(2*Math.PI)),h=V/(Math.PI*r*r),S=2*Math.PI*r*r+2*V/ r;
return Object.assign(P("Une boîte de conserve cylindrique doit contenir "+M(nb(V)+" \\text{ cm}^3")+". On veut utiliser le moins de métal possible (surface totale minimale).",
[["a) Rayon optimal (cm, au dixième)",r,0.1],["b) Hauteur correspondante (cm, au dixième)",h,0.1],["c) Surface minimale (cm², à l'unité)",S,1]],
["h = "+nbT(V)+" ÷ (πr²), donc S(r) = 2πr² + 2πrh = 2πr² + "+2*V+"/r. Dérive S.",
"S'(r) = 4πr − "+2*V+"/r² = 0 donne \\(r^3 = "+V+" \\div (2\\pi)\\). Calcule h avec le r non arrondi : tu trouveras \\(h = 2r\\)."],
M("S(r) = 2\\pi r^2 + \\frac{"+2*V+"}{r}, \\; S'(r) = 4\\pi r - \\frac{"+2*V+"}{r^2} = 0 \\iff r = \\sqrt[3]{\\frac{"+V+"}{2\\pi}}")+". a) "+M("r \\approx "+D(r1(r)))+" cm. b) "+M("h = \\frac{"+V+"}{\\pi r^2} = 2r \\approx "+D(r1(h)))+" cm. c) "+M("S \\approx "+nb(Math.round(S)))+" cm²."),{ctx:"conserve"});
},
()=>{
const L=pk([24,30,36,40,48,50,60]),x=L/ 4,A=(L*L)/ 8,obj=pk(["un potager","un enclos pour des poules","une terrasse"]);
return Object.assign(P("Avec "+M(L)+" m de clôture, on délimite "+obj+" rectangulaire le long d'un mur : la clôture ne fait que trois côtés. On note "+M("x")+" la largeur (les deux côtés perpendiculaires au mur, en m).",
[["a) Valeur de "+M("x")+" qui rend l'aire maximale (m)",x],["b) Longueur du côté parallèle au mur (m)",L-2*x],["c) Aire maximale (m²)",A]],
["\\(A(x) = x("+L+" - 2x)\\) pour \\(0 < x < "+L/ 2+"\\).","\\(A'(x) = "+L+" - 4x\\) : il s'annule en \\(x = "+D(x)+"\\) (+ puis −)."],
M("A(x) = "+L+"x - 2x^2, \\; A'(x) = "+L+" - 4x = 0 \\iff x = "+D(x))+". a) "+M(D(x))+" m. b) "+M(L+" - 2 \\cdot "+D(x)+" = "+D(L-2*x))+" m. c) "+M(D(x)+" \\cdot "+D(L-2*x)+" = "+D(A))+" m²."),{ctx:"potager"});
},
]
});

TAGS("limitinf","perfusion");
ADDX("limitinf",
()=>{
const F=100*ri(20,150),c=pk([2.5,4,6,8,12,15,18]),x1=50*ri(2,20),e=pk([0.5,1,2]),obj=pk(["casques de vélo","gourdes isothermes","lampes frontales","coques de téléphone"]);
const M1=(F+c*x1)/ x1,nmin=Math.ceil(F/ e-1e-9);
return CXP("coutmoyen",P("Une petite entreprise fabrique des "+obj+". Les frais fixes valent "+M(nb(F))+" CHF et chaque objet coûte "+M(D(c))+" CHF de matière. Le coût moyen d'un objet, pour "+M("x")+" objets, vaut "+M("C(x) = \\frac{"+nb(F)+" + "+D(c)+"x}{x}")+".",
[["a) "+M("C("+x1+")")+" (CHF, au centime)",r2c(M1),0.01],["b) "+M("\\lim_{x \\to +\\infty} C(x)")+" (CHF)",c],["c) Nombre minimal d'objets pour que le coût moyen soit au plus "+M(D(c+e))+" CHF",nmin]],
["C(x) = "+nbT(F)+" ÷ x + "+T(c)+" : que devient "+nbT(F)+" ÷ x quand x devient très grand ?","c) Résous "+nbT(F)+" ÷ x + "+T(c)+" ≤ "+T(c+e)+" (x > 0)."],
"a) "+M("\\frac{"+nb(F)+" + "+D(c)+" \\cdot "+x1+"}{"+x1+"} "+eqa(M1,r2c(M1))+D(r2c(M1)))+" CHF. b) "+M("C(x) = \\frac{"+nb(F)+"}{x} + "+D(c)+" \\to "+D(c))+" CHF (les frais fixes se répartissent sur de plus en plus d'objets). c) "+M("\\frac{"+nb(F)+"}{x} \\leq "+D(e)+" \\iff x \\geq "+nb(F/ e))+" : "+M(nb(nmin))+" objets."));
},
()=>{
let p,q,x0,y;do{p=R.nz(-6,9);q=R.nz(-9,9);x0=ri(2,6);y=(p*x0*x0+q)/(x0*x0+1);}while(p===q||!Number.isInteger(y)||y===p||y===q);
return CXP("rationnelle",P("Soit "+M("f(x) = \\frac{"+poly([p,0,q])+"}{x^2 + 1}")+".",
[["a) "+M("f(0)"),q],["b) "+M("\\lim_{x \\to +\\infty} f(x)"),p],["c) Solution positive de "+M("f(x) = "+y),x0]],
["À l'infini : divise numérateur et dénominateur par \\(x^2\\) (ou garde les termes de plus haut degré).","c) Multiplie par \\(x^2 + 1\\) (jamais nul), puis isole \\(x^2\\)."],
"a) "+M("f(0) = \\frac{"+q+"}{1} = "+q)+". b) "+M("\\frac{"+p+"x^2}{x^2} \\to "+p)+". c) "+M(poly([p,0,q])+" = "+y+"(x^2 + 1) \\iff "+(p-y)+"x^2 = "+(y-q)+" \\iff x^2 = "+x0*x0)+", "+M("x = "+x0)+"."));
});
TAGS("continuite","parking");
ADDX("continuite",
()=>{
let a,h,b,t2,S,t3;do{a=pk([0.5,1.5,2,2.5,3]);h=pk([4,5,6,8,10]);b=pk([5,8,10,12,15,20]);t2=h+ri(2,8);t3=h+ri(1,10);S=a*h*h+b*(t3-h);}while(t2===t3||b<=a*h*0.5||!Number.isInteger(a*h*h));
const k=a*h*h-b*h;
return CXP("cuve",P("Une cuve de récupération d'eau se remplit. Son volume vaut "+M("V(t) = "+D(a)+"t^2")+" (L) pour "+M("0 \\leq t \\leq "+h)+" (minutes), puis "+M("V(t) = "+b+"t + k")+" pour "+M("t > "+h)+". Le volume ne fait pas de saut.",
[["a) Valeur de "+M("k"),k],["b) Volume à "+M("t = "+t2)+" min (L)",a*h*h+b*(t2-h)],["c) Instant où la cuve contient "+M(nb(S))+" L (min)",t3]],
["Continuité en \\(t = "+h+"\\) : les deux formules donnent le même volume.","c) "+nbT(S)+" L dépasse V("+h+") = "+T(a*h*h)+" L : utilise la 2e formule."],
"a) "+M(D(a)+" \\cdot "+h+"^2 = "+b+" \\cdot "+h+" + k \\iff k = "+k)+". b) "+M(b+" \\cdot "+t2+" "+(k<0?"- "+-k:"+ "+k)+" = "+(b*t2+k))+" L. c) "+M(b+"t "+(k<0?"- "+-k:"+ "+k)+" = "+nb(S)+" \\iff t = "+t3)+" min."));
},
()=>{
let a,p,c,m,x1,xz;do{a=R.nz(-4,4);p=ri(-3,4);c=ri(1,20);m=p*p-c-a*p;x1=p+ri(1,4);xz=-m/ a;}while(m===0||!Number.isInteger(xz)||xz>=p||p*p===c);
return CXP("parametre",P("Soit "+M("f(x) = "+cfD(a)+"x + m")+" pour "+M("x < "+p)+" et "+M("f(x) = x^2 - "+c)+" pour "+M("x \\geq "+p)+".",
[["a) Valeur de "+M("m")+" pour que "+M("f")+" soit continue en "+M(p),m],["b) Avec cette valeur, "+M("f("+x1+")"),x1*x1-c],["c) Avec cette valeur, solution de "+M("f(x) = 0")+" située avant "+M(p),xz]],
["Continuité en "+p+" : la limite à gauche ("+(a===1?"":a===-1?"−":tT(a)+" · ")+tT(p)+" + m) doit valoir f("+p+") = "+p*p+" − "+c+".","c) Pour x < "+p+", résous "+(a===1?"":a===-1?"−":T(a))+"x + m = 0."],
"a) "+M(pr(a)+" \\cdot "+pr(p)+" + m = "+p*p+" - "+c+" \\iff m = "+m)+". b) "+M(x1+"^2 - "+c+" = "+(x1*x1-c))+". c) "+M(cfD(a)+"x "+(m<0?"- "+-m:"+ "+m)+" = 0 \\iff x = "+xz)+" (bien plus petit que "+M(p)+")."));
});
TAGS("combi","comite");
ADDX("combi",
()=>{
const k=pk([3,4,5]),d=pk([7,3,9,5]),obj=pk(["Un cadenas à molettes","Le digicode d'un local à vélos","Une valise à code"]);
return CXP("code",P(obj+" s'ouvre avec un code de "+M(k)+" chiffres (de 0 à 9, répétitions permises).",
[["a) Nombre de codes possibles",10**k],["b) Nombre de codes dont les chiffres sont tous différents",Cb2(10,k)*[1,1,2,6,24,120][k]],["c) Nombre de codes qui contiennent au moins une fois le chiffre "+d,10**k-9**k]],
["a) "+k+" positions, 10 choix pour chacune. b) 10 choix pour le premier, 9 pour le deuxième…","c) Passe par le contraire : les codes SANS le chiffre "+d+" (9 choix par position)."],
"a) "+M("10^{"+k+"} = "+nb(10**k))+". b) "+M(Array.from({length:k},(_,i)=>10-i).join(" \\cdot ")+" = "+nb(Cb2(10,k)*[1,1,2,6,24,120][k]))+". c) "+M("10^{"+k+"} - 9^{"+k+"} = "+nb(10**k)+" - "+nb(9**k)+" = "+nb(10**k-9**k))+"."));
},
()=>{
const n=ri(8,16),nm=NOM(),sp=pk(["une course de ski de fond","une finale de 400 m","un cross de l'école","une course de VTT"]);
return CXP("podium",P(M(n)+" concurrents, dont "+nm+", prennent part à "+sp+" (pas d'ex æquo).",
[["a) Nombre de podiums possibles (or, argent, bronze)",n*(n-1)*(n-2)],["b) Nombre de podiums où "+nm+" gagne l'or",(n-1)*(n-2)],["c) Les 3 premiers sont qualifiés pour l'étape suivante : nombre de groupes de qualifiés possibles (sans ordre)",Cb2(n,3)]],
["a) L'ordre compte : "+n+" choix pour l'or, puis "+(n-1)+" pour l'argent, puis "+(n-2)+" pour le bronze.","c) L'ordre ne compte plus : chaque groupe de 3 correspond à 3! = 6 podiums."],
"a) "+M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2)+" = "+nb(n*(n-1)*(n-2)))+". b) "+M((n-1)+" \\cdot "+(n-2)+" = "+(n-1)*(n-2))+". c) "+M("\\binom{"+n+"}{3} = \\frac{"+nb(n*(n-1)*(n-2))+"}{6} = "+nb(Cb2(n,3)))+"."));
});
TAGS("vect3d","points");
ADDX("vect3d",
()=>{
let L,Dd;do{L=[ri(10,70)/ 10,ri(10,50)/ 10,ri(22,28)/ 10];Dd=[ri(0,80)/ 10,ri(0,60)/ 10,3];}while(Math.hypot(L[0]-Dd[0],L[1]-Dd[1])<1.5);
const d1=Math.hypot(L[0]-Dd[0],L[1]-Dd[1],L[2]-Dd[2]),Mi=L.map((v,i)=>(v+Dd[i])/ 2),dO=Math.hypot(...L);
return CXP("salle",P("Dans une salle, on place un repère d'origine "+M("O")+" dans un coin du sol (axes le long des murs, "+M("z")+" vers le haut, en m). Une lampe pend en "+M("L"+P3(L))+" et un détecteur de fumée est fixé au plafond en "+M("F"+P3(Dd))+".",
[["a) Distance entre la lampe et le détecteur (m, au centième)",r2c(d1),0.01],["b) Hauteur (cote) du milieu de "+M("[LF]")+" (m)",Mi[2]],["c) Distance du coin "+M("O")+" à la lampe (m, au centième)",r2c(dO),0.01]],
["Vecteur LF = F − L, puis norme : √(x² + y² + z²).","Milieu : moyenne des coordonnées."],
"a) "+M("\\overrightarrow{LF} = "+P3(Dd.map((v,i)=>r6(v-L[i])))+", LF \\approx "+D(r2c(d1)))+" m. b) "+M("\\frac{"+D(L[2])+" + 3}{2} = "+D(Mi[2]))+" m. c) "+M("\\sqrt{"+D(L[0])+"^2 + "+D(L[1])+"^2 + "+D(L[2])+"^2} \\approx "+D(r2c(dO)))+" m."));
},
()=>{
let A,u,v;do{A=[ri(-5,5),ri(-5,5),0];u=[R.nz(-6,6),R.nz(-6,6),ri(2,8)];v=[R.nz(-6,6),R.nz(-6,6),ri(-3,4)];}while(u[2]+v[2]<=0||v[2]===0);
const B=[A[0]+u[0]+v[0],A[1]+u[1]+v[1],u[2]+v[2]],tot=N3(u)+N3(v),dd=N3(SUB3(B,A));
return CXP("drone",P("Un drone décolle du point "+M("A"+V3(A))+" (en m, "+M("z")+" = altitude). Il se déplace selon "+M("\\vec{u} = "+V3(u))+", puis selon "+M("\\vec{v} = "+V3(v))+".",
[["a) Altitude finale du drone (m)",B[2]],["b) Longueur totale du trajet (m, au dixième)",r1(tot),0.1],["c) Distance entre le point de départ et le point d'arrivée (m, au dixième)",r1(dd),0.1]],
["Point d'arrivée : \\(A + u + v\\) (on additionne les composantes).","b) ‖u‖ + ‖v‖. c) ‖u + v‖ : c'est plus court que b) (inégalité triangulaire)."],
"Arrivée "+M(V3(B))+". a) "+M(B[2])+" m. b) "+M("\\sqrt{"+DOT3(u,u)+"} + \\sqrt{"+DOT3(v,v)+"} \\approx "+D(r1(tot)))+" m. c) "+M("\\sqrt{"+DOT3(SUB3(B,A),SUB3(B,A))+"} \\approx "+D(r1(dd)))+" m."));
});
TAGS("droite3d","parametrique");
ADDX("droite3d",
()=>{
let A,u,t;do{A=[ri(-20,0),ri(-10,10),ri(3,9)];u=[ri(4,12),R.nz(-4,4),-pk([0.5,1])];t=A[2]/-u[2];}while(!Number.isInteger(t));
const G=[A[0]+t*u[0],A[1]+t*u[1],0],dh=t*Math.hypot(u[0],u[1]);
return CXP("avion",P("Un avion en approche est au point "+M("A"+P3(A))+" (en km, "+M("z")+" = altitude) et descend en ligne droite dans la direction "+M("\\vec{u} = "+P3(u))+" : sa position est "+M("A + t\\vec{u}")+".",
[["a) Altitude de l'avion pour "+M("t = 2")+" (km)",A[2]+2*u[2]],["b) Valeur de "+M("t")+" quand il touche la piste ("+M("z = 0")+")",t],["c) Distance horizontale parcourue jusqu'à la piste (km, au dixième)",r1(dh),0.1]],
["Point pour t : A + t · u, composante par composante.","b) Au sol, la cote est nulle : "+T(A[2])+" − "+(u[2]===-1?"":T(-u[2]))+"t = 0. c) Déplacement horizontal : \\(t · √(u_x^2 + u_y^2)\\)."],
"a) "+M(A[2]+" + 2 \\cdot "+pr(D(u[2]))+" = "+D(A[2]+2*u[2]))+" km. b) "+M(A[2]+" - "+D(-u[2])+"t = 0 \\iff t = "+t)+". c) Point de contact "+M(P3(G))+", "+M(t+" \\cdot \\sqrt{"+u[0]**2+" + "+u[1]**2+"} \\approx "+D(r1(dh)))+" km."));
},
()=>{
let S,u,t;do{S=[ri(-3,3),ri(-3,3),ri(4,12)];u=[R.nz(-4,4),R.nz(-4,4),-pk([1,2,3])];t=S[2]/-u[2];}while(!Number.isInteger(2*t));
const O=[S[0]+t*u[0],S[1]+t*u[1],0],Ls=t*Math.hypot(u[0],u[1]);
return CXP("ombre",P("Le sommet d'un mât vertical est en "+M("S"+P3(S))+" (en m, le sol est le plan "+M("z = 0")+"). Les rayons du soleil ont la direction "+M("\\vec{u} = "+P3(u))+". L'ombre du sommet est le point du sol sur la droite "+M("S + t\\vec{u}")+".",
[["a) Valeur de "+M("t")+" pour l'ombre du sommet (fraction acceptée)",t],["b) Abscisse de l'ombre du sommet (fraction acceptée)",O[0]],["c) Longueur de l'ombre du mât sur le sol (m, au dixième)",r1(Ls),0.1]],
["Le point \\(S + t \\cdot u\\) est au sol quand sa cote vaut 0.","c) Le pied du mât est en ("+S[0]+" ; "+S[1]+" ; 0) : distance entre ce pied et l'ombre du sommet."],
"a) "+M(S[2]+" "+(u[2]<0?"- "+-u[2]:"+ "+u[2])+"t = 0 \\iff t = "+fx(t))+". b) "+M(S[0]+" + "+fx(t)+" \\cdot "+pr(u[0])+" = "+fx(O[0]))+". c) Ombre "+M(P3(O))+" ; "+M(fx(t)+" \\cdot \\sqrt{"+u[0]**2+" + "+u[1]**2+"} \\approx "+D(r1(Ls)))+" m."));
});
TAGS("plans","normal");
ADDX("plans",
()=>{
let A,B,C,n,d;do{A=[ri(-3,3),ri(-3,3),ri(-3,3)];B=[ri(-4,4),ri(-4,4),ri(-4,4)];C=[ri(-4,4),ri(-4,4),ri(-4,4)];n=X3(SUB3(B,A),SUB3(C,A));d=-DOT3(n,A);}while(n.some((c)=>c===0)||d===0);
const x0=ri(-3,3),y0=ri(-3,3),z0=-(n[0]*x0+n[1]*y0+d)/ n[2];
return CXP("troispoints",P("Le plan "+M("\\pi")+" passe par "+M("A"+V3(A))+", "+M("B"+V3(B))+" et "+M("C"+V3(C))+".",
[["a) Cote du point où "+M("\\pi")+" coupe l'axe "+M("Oz")+" (fraction acceptée)",-d/ n[2]],["b) Abscisse du point où "+M("\\pi")+" coupe l'axe "+M("Ox")+" (fraction acceptée)",-d/ n[0]],["c) Cote "+M("m")+" du point "+M("P("+x0+" \\,;\\, "+y0+" \\,;\\, m)")+" de "+M("\\pi")+" (fraction acceptée)",z0]],
["Un vecteur normal : \\(n = AB \\times AC\\) (produit vectoriel). Puis d avec A : \\(ax + by + cz + d = 0\\).","Axe Oz : \\(x = y = 0\\). Axe Ox : \\(y = z = 0\\)."],
M("\\vec{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC} = "+V3(n))+", "+M("\\pi : "+poly3(n,d)+" = 0")+". a) "+M("z = "+fx(-d/ n[2]))+". b) "+M("x = "+fx(-d/ n[0]))+". c) "+M("m = "+fx(z0))+"."));
},
()=>{
let a,b,c,k;do{a=ri(1,6);b=ri(1,6);c=ri(1,6);const l1=(a*b)/ gcd(a,b);k=((l1*c)/ gcd(l1,c))*ri(1,3);}while(new Set([a,b,c]).size<2||k>60||k<6);
const X=k/ a,Y=k/ b,Z=k/ c;
return CXP("traces",P("On donne le plan "+M("\\pi : "+a+"x + "+b+"y + "+c+"z = "+k)+".",
[["a) Abscisse du point où "+M("\\pi")+" coupe l'axe "+M("Ox"),X],["b) Cote du point où "+M("\\pi")+" coupe l'axe "+M("Oz"),Z],["c) Volume du tétraèdre formé par "+M("\\pi")+" et les trois plans de coordonnées (fraction acceptée)",(X*Y*Z)/ 6]],
["Sur l'axe Ox : \\(y = z = 0\\). Sur l'axe Oz : \\(x = y = 0\\).","Le tétraèdre a pour sommets O et les trois points sur les axes : volume = (base · hauteur) ÷ 3, base = triangle rectangle d'aire \\(X \\cdot Y \\div 2\\)."],
"a) "+M(a+"x = "+k+" \\iff x = "+X)+". b) "+M(c+"z = "+k+" \\iff z = "+Z)+". Sur Oy : "+M("y = "+Y)+". c) "+M("\\frac{1}{3} \\cdot \\frac{"+X+" \\cdot "+Y+"}{2} \\cdot "+Z+" = "+fx((X*Y*Z)/ 6))+"."));
});
TAGS("pscal3d","triangle");
ADDX("pscal3d",
()=>{
let l,w,h;do{l=ri(3,12);w=ri(2,9);h=ri(2,9);}while(new Set([l,w,h]).size<3);
const ps=l*l+w*w,AG=Math.hypot(l,w,h),AC=Math.hypot(l,w),ang=deg(Math.acos(ps/(AG*AC))),obj=pk(["Une boîte de rangement","Un aquarium","Un carton de déménagement"]);
return CXP("pave",P(obj+" a la forme d'un pavé "+M("ABCDEFGH")+" : "+M("A(0 \\,;\\, 0 \\,;\\, 0)")+", "+M("C("+l+" \\,;\\, "+w+" \\,;\\, 0)")+" (coin opposé du fond) et "+M("G("+l+" \\,;\\, "+w+" \\,;\\, "+h+")")+" (en dm).",
[["a) "+M("\\overrightarrow{AG} \\cdot \\overrightarrow{AC}"),ps],["b) Longueur de la grande diagonale "+M("AG")+" (dm, au centième)",r2c(AG),0.01],["c) Angle entre "+M("[AG]")+" et la diagonale du fond "+M("[AC]")+" (°, au dixième)",r1(ang),0.1]],
["AG = ("+l+" ; "+w+" ; "+h+"), AC = ("+l+" ; "+w+" ; 0) : produit scalaire composante par composante.","cos θ = (AG · AC) ÷ (AG · AC) (produit des longueurs)."],
"a) "+M(l+" \\cdot "+l+" + "+w+" \\cdot "+w+" + "+h+" \\cdot 0 = "+ps)+". b) "+M("\\sqrt{"+(l*l+w*w+h*h)+"} \\approx "+D(r2c(AG)))+" dm. c) "+M("\\cos\\theta = \\frac{"+ps+"}{\\sqrt{"+(l*l+w*w+h*h)+"} \\cdot \\sqrt{"+ps+"}}")+", "+M("\\theta \\approx "+D(r1(ang))+"°")+"."));
},
()=>{
let h,Pp,Q;do{h=ri(6,15);Pp=[R.nz(-8,8),R.nz(-8,8),0];Q=[R.nz(-8,8),R.nz(-8,8),0];}while(N3(X3(SUB3(Pp,[0,0,h]),SUB3(Q,[0,0,h])))===0||Math.hypot(Pp[0]-Q[0],Pp[1]-Q[1])<4);
const S=[0,0,h],u=SUB3(Pp,S),v=SUB3(Q,S),ps=DOT3(u,v),ang=deg(Math.acos(ps/(N3(u)*N3(v))));
return CXP("cables",P("Un mât vertical va du sol "+M("O(0 \\,;\\, 0 \\,;\\, 0)")+" à son sommet "+M("S(0 \\,;\\, 0 \\,;\\, "+h+")")+" (en m). Deux câbles le tiennent, fixés au sol en "+M("P"+V3(Pp))+" et "+M("Q"+V3(Q))+".",
[["a) "+M("\\overrightarrow{SP} \\cdot \\overrightarrow{SQ}"),ps],["b) Longueur du câble "+M("SP")+" (m, au centième)",r2c(N3(u)),0.01],["c) Angle "+M("\\widehat{PSQ}")+" entre les deux câbles (°, au dixième)",r1(ang),0.1]],
["SP = P − S et SQ = Q − S (composantes).","cos θ = (SP · SQ) ÷ (SP · SQ) (produit des longueurs)."],
M("\\overrightarrow{SP} = "+V3(u)+", \\overrightarrow{SQ} = "+V3(v))+". a) "+M(ps)+". b) "+M("\\sqrt{"+DOT3(u,u)+"} \\approx "+D(r2c(N3(u))))+" m. c) "+M("\\cos\\theta = \\frac{"+ps+"}{\\sqrt{"+DOT3(u,u)+"} \\cdot \\sqrt{"+DOT3(v,v)+"}}")+", "+M("\\theta \\approx "+D(r1(ang))+"°")+"."));
});

ADD("derivref","benefice",
()=>{
const a=pk([1.5,2,2.5,3,3.5,4]),t1=ri(3,9),v=a*2*ri(3,8),tv=v/(2*a);
return CXP("voiture",P("Au démarrage, une voiture parcourt "+M("d(t) = "+D(a)+"t^2")+" mètres en "+M("t")+" secondes (pendant les 10 premières secondes).",
[["a) Vitesse instantanée à "+M("t = "+t1)+" s (m/s)",2*a*t1],["b) Vitesse moyenne entre "+M("t = 0")+" et "+M("t = "+t1)+" s (m/s)",a*t1],["c) Instant où la vitesse vaut "+M(D(v))+" m/s (s)",tv]],
["La vitesse instantanée est la dérivée : d'(t) = "+T(2*a)+"t.","Vitesse moyenne = distance ÷ durée = d("+t1+") ÷ "+t1+"."],
"a) "+M("d'(t) = "+D(2*a)+"t")+", "+M("d'("+t1+") = "+D(2*a*t1))+" m/s. b) "+M("\\frac{"+D(a*t1*t1)+"}{"+t1+"} = "+D(a*t1))+" m/s. c) "+M(D(2*a)+"t = "+D(v)+" \\iff t = "+D(tv))+" s."));
},
()=>{
const k=pk([2,3,4,6,8,12]),a=pk([1,2,3,4].filter((x)=>x*x!==k)),m=-k/(a*a),p=(2*k)/ a;
return CXP("hyperbole",P("Soit "+M("f(x) = \\frac{"+k+"}{x}")+" pour "+M("x > 0")+", et "+M("t")+" la tangente au graphe de "+M("f")+" au point d'abscisse "+M(a)+".",
[["a) "+M("f'("+a+")")+" (fraction acceptée)",m],["b) Ordonnée à l'origine de "+M("t")+" (fraction acceptée)",p],["c) Aire du triangle formé par "+M("t")+" et les deux axes",2*k]],
["\\(\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}\\), donc \\(f'(x) = -\\frac{"+k+"}{x^2}\\).","Tangente : \\(y = f'("+a+")(x - "+a+") + f("+a+")\\). c) Elle coupe l'axe des abscisses en \\(y = 0\\)."],
"a) "+M("f'("+a+") = -\\frac{"+k+"}{"+a*a+"} = "+fx(m))+". b) "+M("y = "+fx(m)+"(x - "+a+") + "+fx(k/ a))+" : "+M("p = "+fx(p))+". c) "+M("y = 0")+" pour "+M("x = "+2*a)+" : aire "+M("\\frac{"+2*a+" \\cdot "+fx(p)+"}{2} = "+2*k)+"."));
});
TAGS("etudefct","cubique");
ADDX("etudefct",
()=>{
const a=ri(1,3),c=pk([-(a**4)-ri(1,6),0,ri(1,Math.max(1,a**4-1)),a**4+ri(1,8)]),mn=c-a**4;
const nz=c<0?2:c===0?3:mn<0?4:mn===0?2:0;
return CXP("bicarre",P("Soit "+M("f(x) = x^4 - "+2*a*a+"x^2"+(c===0?"":c<0?" - "+-c:" + "+c))+".",
[["a) Plus grande abscisse d'un minimum local",a],["b) Valeur minimale de "+M("f"),mn],["c) Nombre de solutions de "+M("f(x) = 0"),nz]],
["f'(x) = 4x³ − "+4*a*a+"x = 4x(x² − "+a*a+") : trois zéros. Tableau de signes de f'.","f est paire (graphe symétrique). c) Compare le minimum "+mn+" et le maximum local f(0) = "+c+" à 0."],
M("f'(x) = 4x(x - "+a+")(x + "+a+")")+" : minimums en "+M("\\pm "+a)+", maximum local en 0. a) "+M(a)+". b) "+M("f("+a+") = "+a**4+" - "+2*a**4+(c===0?"":c<0?" - "+-c:" + "+c)+" = "+mn)+". c) "+M(nz)+" solution"+(nz>1?"s":"")+" (maximum local "+M(c)+", minimum "+M(mn)+")."));
},
()=>{
const L=pk([4,5,6,8]),H=pk([1,1.5,2,2.5,3]),x1=ri(1,L-1),h=(x)=>H*(3*(x/ L)**2-2*(x/ L)**3),sm=(1.5*H)/ L;
return CXP("rampe",P("Le profil d'une rampe de skate est "+M("h(x) = "+D(H)+"\\left(\\frac{3x^2}{"+L*L+"} - \\frac{2x^3}{"+L**3+"}\\right)")+" (en m) pour "+M("0 \\leq x \\leq "+L)+" : la rampe part du sol à plat et arrive à plat en haut.",
[["a) Hauteur de la rampe en haut, "+M("h("+L+")")+" (m)",H],["b) Abscisse où la pente est la plus forte (point d'inflexion, m)",L/ 2],["c) Pente la plus forte (au centième)",r2c(sm),0.01],["d) Hauteur à "+M("x = "+x1)+" m (m, au centième)",r2c(h(x1)),0.01]],
["h'(x) = "+T(H)+" · (6x/"+L*L+" − 6x²/"+L**3+") : vérifie \\(h'(0) = h'("+L+") = 0\\) (départ et arrivée à plat).","La pente \\(h'\\) est maximale où h''(x) s'annule : "+T(H)+" · (6/"+L*L+" − 12x/"+L**3+") = 0."],
"a) "+M("h("+L+") = "+D(H))+" m. b) "+M("h''(x) = "+D(H)+"\\left(\\frac{6}{"+L*L+"} - \\frac{12x}{"+L**3+"}\\right) = 0 \\iff x = "+D(L/ 2))+" m. c) "+M("h'("+D(L/ 2)+") = "+D(r2c(sm)))+". d) "+M("h("+x1+") \\approx "+D(r2c(h(x1))))+" m."));
});

for(const id of["limitinf","continuite","combi","vect3d","droite3d","plans","pscal3d","derivref","etudefct"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}
})();

