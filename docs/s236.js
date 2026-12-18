
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3,plus,rt,opt,mon,poly,pX,redSom,supMoins,valExpr,arbreLu,derQcm,tauxH,tanQcm,natUV2,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));









{
const F=FRX.F,SC="Sans calculatrice : ",PC=(t)=>M(N(t)+"\\,\\%"),fr=(n,d)=>F(n/ d),lcm=(a,b)=>(a*b)/ FRX.g2(a,b);
const Fq=(n,d)=>"\\frac{"+n+"}{"+d+"}";
const Fi=(v)=>{const d=FRX.den(v);if(d<=1)return N(v);const n=Math.round(v*d);return(n<0?"-":"")+Fq(Math.abs(n),d);};
const lc=(t)=>t.charAt(0).toLowerCase()+t.slice(1);
const pw=(b,e)=>b+"^{"+e+"}";
const okDen=(v,mx)=>{const d=FRX.den(v);return d>1&&d<=mx;};
const AE={
1:[

rt(()=>{const D=[2,3,4,5,6,8,10,12],b=pk(D),d=pk(D),a=ri(1,2*b-1),c=ri(1,2*d-1),op=pk(["+","-","÷"]);if(FRX.g2(a,b)!==1||FRX.g2(c,d)!==1||a===b||c===d)return null;
const v=op==="+"?a/ b+c/ d:op==="-"?a/ b-c/ d:(a/ b)/(c/ d);if(!okDen(v,60)||Math.abs(v)<1e-9)return null;const L=lcm(b,d);
const tex=Fq(a,b)+(op==="÷"?" \\div ":" "+op+" ")+Fq(c,d);
const traps=op==="÷"?[TR((a*c)/(b*d),"Diviser par une fraction, c'est multiplier par son inverse : on retourne la deuxième fraction."),TR((b*c)/(a*d),"C'est la deuxième fraction qu'on retourne, pas la première.")]
:[b!==d?TR(op==="+"?(a+c)/(b+d):(a-c)/(b-d),"On n'ajoute pas les dénominateurs : on réduit d'abord au même dénominateur."):null,TR(op==="+"?(a+c)/(b*d):(a-c)/(b*d),"Au même dénominateur, il faut aussi multiplier les numérateurs.")].filter(Boolean);
return VF(SC+"calcule "+M(tex)+". Donne le résultat sous forme de fraction irréductible.",v,
(()=>{const nu=op==="÷"?a*d:op==="+"?a*(L/ b)+c*(L/ d):a*(L/ b)-c*(L/ d),de=op==="÷"?b*c:L,red=FRX.g2(Math.abs(nu),de)>1;
return M((op==="÷"?Fq(a,b)+" \\times "+Fq(d,c):Fq(a*(L/ b),L)+" "+op+" "+Fq(c*(L/ d),L))+" = "+(nu<0?"-":"")+Fq(Math.abs(nu),de)+(red?" = "+Fi(v):""))+(red?" (on simplifie).":".");})(),
"ea-fraction",op==="÷"?[GR("Inverse de "+M(Fq(c,d))+" : son dénominateur ?",c,M(Fq(d,c))+".")]:[GR("Plus petit dénominateur commun ?",L,M(L)+".")],traps);}),

rt(()=>{const b=pk([10,10,2,3,5]),p=R.nz(-5,7),q=R.nz(-6,6),r=R.nz(-4,5),n=p+q-r;if([0,1].includes(n)||(p>0&&q>0&&r>0)||[p,q,r].includes(n))return null;
return V(SC+M("\\frac{"+pw(b,p)+" \\times "+pw(b,q)+"}{"+pw(b,r)+"} = "+b+"^{n}")+". Quelle est la valeur de "+M("n")+" ?",n,
"Même base : on ajoute les exposants du produit, puis on soustrait celui du dénominateur : "+M(p+" + "+NP(q)+" - "+NP(r)+" = "+n)+".","ea-puissance",
[GR("Exposant du numérateur "+M(pw(b,p)+" \\times "+pw(b,q))+" ?",p+q,M(b+"^{"+(p+q)+"}")+".")],
[TR(p*q-r,"Pour un produit de puissances de même base, on ADDITIONNE les exposants."),TR(p+q+r,"Diviser par "+M(pw(b,r))+" : on SOUSTRAIT son exposant."),TR(p-q-r,"Attention au signe de l'exposant "+q+".")]);}),

rt(()=>{const[t,mul]=pk([[15,20],[35,20],[45,20],[12,25],[24,25],[65,20],[8,25],[75,4]]),T=mul*ri(12,90),v=(T*t)/ 100;if(!Number.isInteger(v))return null;
const cx=pk([["Un lycée compte","élèves ;","sont demi-pensionnaires","demi-pensionnaires"],["Une salle de concert a vendu","billets ;","sont des billets à tarif réduit","billets à tarif réduit"],["Une commune compte","foyers ;","sont équipés de panneaux solaires","foyers équipés"]]);
return V(SC+lc(cx[0])+" "+M(N(T))+" "+cx[1]+" "+PC(t)+" d'entre eux "+cx[2]+". Combien de "+cx[3]+" cela représente-t-il ?",v,
PC(t)+" de "+M(N(T))+" : "+M(N(T)+" \\times \\frac{"+t+"}{100} = "+N(v))+".","ea-proportion",
[GR("Combien font "+PC(10)+" de "+M(N(T))+" ?",T/ 10,M(N(T/ 10))+".")],
[TR(T-v,"C'est le reste ; on demande les "+PC(t)+"."),TR(T*t/ 10,"Diviser par 100, pas par 10."),TR(T+v,"On calcule "+PC(t)+" du total, sans l'ajouter.")]);}),

rt(()=>{const t=pk([3,4,7,8,12,15,18,22,35,40]),up=R.rand()<0.5,k=r6(1+(up?t:-t)/ 100),dir=R.rand()<0.6;
if(dir)return V(SC+(up?"augmenter":"diminuer")+" une quantité de "+PC(t)+" revient à la multiplier par quel nombre ?",k,(up?M("1 + \\frac{"+t+"}{100} = "+N(k)):M("1 - \\frac{"+t+"}{100} = "+N(k)))+".","ea-coef",
[GR("Que vaut "+M("\\frac{"+t+"}{100}")+" ?",t/ 100,M(N(t/ 100))+".")],
[TR(t/ 100,"Ce nombre donne la "+(up?"hausse":"baisse")+" seule ; on garde la quantité de départ : "+M("1 "+(up?"+":"-")+" "+N(t/ 100))+"."),TR(r6(1+(up?-t:t)/ 100),up?"Augmenter : on ajoute à 1.":"Diminuer : on retranche de 1."),TR(r6(1+(up?t:-t)/ 10),"Un pourcentage se divise par 100.")]);
return V(SC+"multiplier un prix par "+M(N(k))+" revient à "+(up?"l'augmenter":"le diminuer")+" de combien de pourcents ?",t,M(N(k)+(up?" = 1 + ":" = 1 - ")+N(t/ 100))+" : "+(up?"hausse":"baisse")+" de "+PC(t)+".","ea-coef",
[GR("Écart entre "+M(N(k))+" et 1 ?",t/ 100,M(N(t/ 100))+".")],
[TR(r6(k*100),"Le coefficient "+N(k).replace("{,}",",")+" correspond à "+(up?"une hausse":"une baisse")+" de "+t+" %, pas à "+r6(k*100)+" %."),TR(t/ 100,"On demande un pourcentage : multiplie par 100.")]);}),

rt(()=>{const c=ri(0,4);
if(c===0){const v=pk([18,36,54,72,90,108,126]);return V(SC+"convertis "+M(v+"\\text{ km/h}")+" en m/s.",v/ 3.6,M(v+"\\text{ km/h} = \\frac{"+N(v*1000)+"\\text{ m}}{3\\,600\\text{ s}} = "+N(v/ 3.6)+"\\text{ m/s}")+".","ea-conversion",
[GR("Combien de mètres en "+M(v+"\\text{ km}")+" ?",v*1000,M(N(v*1000))+" m.")],[TR(v*3.6,"Des km/h aux m/s, on divise par 3,6."),TR(v/ 60,"Une heure dure 3 600 s, pas 60 s."),TR(v*1000/ 60,"Une heure dure 3 600 s.")]);}
if(c===1){const v=pk([5,12,15,25,30,35]);return V(SC+"convertis "+M(v+"\\text{ m/s}")+" en km/h.",r6(v*3.6),M(v+"\\text{ m/s} = "+v+" \\times 3{,}6\\text{ km/h} = "+N(r6(v*3.6))+"\\text{ km/h}")+".","ea-conversion",
[GR("Combien de mètres en une heure (3 600 s) ?",v*3600,M(N(v*3600))+" m.")],[TR(r6(v/ 3.6),"Des m/s aux km/h, on multiplie par 3,6."),TR(v*60,"Une heure dure 3 600 s : "+M(v+" \\times 3\\,600")+" m.")]);}
if(c===2){const a=pk([250,1500,2500,4200,750,12500]);return V(SC+"convertis "+M(N(a)+"\\text{ cm}^2")+" en m².",r6(a/ 10000),"1 m² = 100 cm × 100 cm = 10 000 cm² : "+M(N(a)+" \\div 10\\,000 = "+N(r6(a/ 10000)))+" m².","ea-conversion",
[GR("Combien de cm² dans 1 m² ?",10000,M("10\\,000")+".")],[TR(r6(a/ 100),"1 m = 100 cm, mais 1 m² = 10 000 cm²."),TR(r6(a/ 1000),"1 m² = 10 000 cm².")]);}
if(c===3){const l=pk([0.75,1.5,2.5,0.33,1.2,0.25]);return V(SC+"convertis "+M(N(l)+"\\text{ L}")+" en cm³.",r6(l*1000),"1 L = 1 dm³ = 1 000 cm³ : "+M(N(l)+" \\times 1\\,000 = "+N(r6(l*1000)))+" cm³.","ea-conversion",
[GR("Combien de cm³ dans 1 L ?",1000,M("1\\,000")+".")],[TR(r6(l*100),"1 L = 1 dm³ = 1 000 cm³ (et non 100)."),TR(r6(l*10),"1 L = 1 000 cm³.")]);}
const[m,h]=pk([[45,0.75],[12,0.2],[36,0.6],[15,0.25],[48,0.8],[54,0.9],[6,0.1]]),H=ri(1,3);
return V(SC+"écris "+M(H+"\\text{ h }"+m+"\\text{ min}")+" en heures, sous forme décimale.",r6(H+h),M(m+"\\text{ min} = \\frac{"+m+"}{60}\\text{ h} = "+N(h)+"\\text{ h}")+", donc "+M(N(r6(H+h))+"\\text{ h}")+".","ea-conversion",
[GR("Combien d'heures font "+M(m+"\\text{ min}")+" ?",h,M(N(h))+" h.")],[TR(r6(H+m/ 100),"Une heure fait 60 min, pas 100 : "+m+" min = "+N(h).replace("{,}",",")+" h.")]);}),

rt(()=>{if(R.rand()<0.5){const r=ri(2,9),b=ri(2,9),v=ri(1,6),n=r+b+v,col=pk([["rouges",r],["bleues",b],["vertes",v]]);
return VF(SC+"une urne contient "+r+" boules rouges, "+b+" bleues et "+v+" vertes, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle ne soit pas "+col[0].slice(0,-1)+" ?",(n-col[1])/ n,
"Il y a "+n+" boules dont "+col[1]+" "+col[0]+" : "+M("1 - "+Fq(col[1],n)+" = "+Fi((n-col[1])/ n))+".","ea-proba",
[GR("Nombre total de boules ?",n,M(n)+".")],[TR(col[1]/ n,"C'est la probabilité qu'elle soit "+col[0].slice(0,-1)+" ; on demande l'événement contraire."),TR(n-col[1],"Une probabilité est un nombre entre 0 et 1 : on divise par le nombre total de boules.")]);}
const f=pk([6,8,10,12,20]),ev=pk([["un multiple de 3",(k)=>k%3===0],["un nombre premier",(k)=>k>1&&[2,3,5,7,11,13,17,19].includes(k)],["un diviseur de "+f,(k)=>f%k===0],["un nombre supérieur ou égal à 5",(k)=>k>=5]]);
const nf=Array.from({length:f},(_,i)=>i+1).filter(ev[1]).length;if(nf<2||nf===f)return null;
return VF(SC+"on lance un dé équilibré à "+f+" faces numérotées de 1 à "+f+". Quelle est la probabilité d'obtenir "+ev[0]+" ?",nf/ f,
"Issues favorables : "+Array.from({length:f},(_,i)=>i+1).filter(ev[1]).join(", ")+", soit "+nf+" sur "+f+" : "+M(Fq(nf,f)+(FRX.g2(nf,f)>1?" = "+Fi(nf/ f):""))+".","ea-proba",
[GR("Nombre d'issues favorables ?",nf,M(nf)+".")],[TR(nf,"Une probabilité est un nombre entre 0 et 1 : on divise par "+f+"."),TR((f-nf)/ f,"C'est la probabilité du contraire.")]);}),
],
2:[

rt(()=>{const[a,na]=pk([[0.49,0.5],[0.51,0.5],[0.26,0.25],[19.8,20],[51.2,50],[0.098,0.1],[9.97,10],[3.02,3]]),[b,nb2]=pk([[2013,2000],[398,400],[61.4,60],[8012,8000],[1196,1200],[41.7,40]]),e=r6(na*nb2);
const L=sh([opt(true,M(N(e))),opt(false,M(N(r6(e*10))),"Trop grand : vérifie l'ordre de grandeur de chaque facteur."),opt(false,M(N(r6(e/ 10))),"Trop petit : "+N(a).replace("{,}",",")+" ≈ "+N(na).replace("{,}",",")+"."),opt(false,M(N(r6(e*100))),"Beaucoup trop grand.")]);
return choose(SC+"un ordre de grandeur de "+M(N(a)+" \\times "+N(b))+" est :",L,M(N(a)+" \\approx "+N(na))+" et "+M(N(b)+" \\approx "+N(nb2))+", donc le produit vaut environ "+M(N(na)+" \\times "+N(nb2)+" = "+N(e))+".","ea-ordre",
[GR("Arrondi simple de "+M(N(b))+" ?",nb2,M(N(nb2))+".")]);}),

rt(()=>{const t1=pk([10,20,25,30,40,50]),t2=pk([10,20,25,30,40,50]),s1=pk([1,-1]),s2=pk([1,-1]);if(s1===s2&&R.rand()<0.5)return null;const g=r6(((1+(s1*t1)/ 100)*(1+(s2*t2)/ 100)-1)*100);if(g===0||g===s1*t1+s2*t2)return null;
const w=(s,t)=>(s>0?"augmente":"baisse")+" de "+PC(t);
return V(SC+"un prix "+w(s1,t1)+", puis "+w(s2,t2)+". Quel est le taux d'évolution global, en % (négatif pour une baisse) ?",g,
"Coefficients : "+M(N(r6(1+(s1*t1)/ 100))+" \\times "+N(r6(1+(s2*t2)/ 100))+" = "+N(r6(1+g/ 100)))+", soit "+(g>0?"+":"")+N(g).replace("{,}",",")+" %.","ea-evol2",
[GR("Produit des deux coefficients multiplicateurs ?",r6(1+g/ 100),M(N(r6(1+g/ 100)))+".")],
[TR(s1*t1+s2*t2,"Les pourcentages ne s'additionnent pas : on multiplie les coefficients."),TR(r6(1+g/ 100),"C'est le coefficient global ; le taux est ce coefficient moins 1, en %.")]);}),

rt(()=>{const t=pk([15,20,25,30,35,40,45,60,75,12,24]),T=ri(4,40)*(100/ FRX.g2(100,t)),v=(T*t)/ 100;if(!Number.isInteger(v)||T>2000||v<6||v===t)return null;
const cx=pk([["Dans un club de sport, ","adhérents ont moins de 18 ans","Combien le club compte-t-il d'adhérents ?"],["Dans un lycée, ","élèves viennent à vélo","Combien le lycée compte-t-il d'élèves ?"],["Lors d'un sondage, ","personnes ont répondu « oui »","Combien de personnes ont été interrogées ?"]]);
return V(SC+lc(cx[0])+M(N(v))+" "+cx[1]+", soit "+PC(t)+" du total. "+cx[2],T,
"Si "+PC(t)+" du total valent "+M(N(v))+", alors le total vaut "+M(N(v)+" \\div "+N(t/ 100)+" = "+N(T))+" (ou "+M(N(v)+" \\times \\frac{100}{"+t+"}")+").","ea-partie-tout",
[GR("Combien font "+PC(1)+" du total ?",v/ t,M(N(r6(v/ t)))+".")],
[TR(r6((v*t)/ 100),"On ne calcule pas "+t+" % de "+v+" : "+v+" est déjà "+t+" % du total."),TR(r6(v+(v*t)/ 100),"Le total est plus grand que la partie : on divise par "+N(t/ 100).replace("{,}",",")+".")]);}),

rt(()=>{const a=R.nz(-7,9),c=R.nz(-6,6),b=R.nz(-12,12),d=ri(-12,12);if(a===c||b===d)return null;const v=(d-b)/(a-c);if(!okDen(v,9)&&!Number.isInteger(v))return null;if([0,1].includes(v))return null;
const lhs=poly(0,a,b),rhs=poly(0,c,d);
return VF(SC+"résous "+M(lhs+" = "+rhs)+". Donne la solution (fraction acceptée).",v,
M(poly(0,a,0)+(c<0?" + "+poly(0,-c,0):" - "+poly(0,c,0))+" = "+N(d)+(b<0?" + "+N(-b):" - "+N(b)))+", soit "+M(poly(0,a-c,0)+" = "+N(d-b))+" et "+M("x = "+Fi(v))+".","ea-equation",
[GR("Après regroupement, coefficient de "+M("x")+" ?",a-c,M(N(a-c))+".")],
[TR((d+b)/(a-c),"En passant "+M(N(b))+" de l'autre côté, on change son signe."),TR((d-b)/(a+c),"En passant "+M(N(c)+"x")+" de l'autre côté, on change son signe."),TR((a-c)/(d-b),"On divise par le coefficient de x, pas l'inverse.")]);}),

rt(()=>{const c=ri(0,3);
if(c===0){const d=pk([150,240,180,300,90]),t=pk([1.25,1.5,2.5,0.75]),v=r6(d/ t);if(!Number.isInteger(v))return null;return V(SC+"la vitesse moyenne est "+M("v = \\frac{d}{t}")+". Un train parcourt "+M(d+"\\text{ km}")+" en "+M(N(t)+"\\text{ h}")+". Calcule "+M("v")+" (en km/h).",v,M("v = \\frac{"+d+"}{"+N(t)+"} = "+N(v))+" km/h.","ea-formule",
[GR("Valeur de "+M("d")+" ?",d,M(d)+" km.")],[TR(r6(d*t),"Une vitesse est un quotient : "+M("d \\div t")+"."),TR(r6(t/ d),"C'est "+M("d \\div t")+", pas "+M("t \\div d")+".")]);}
if(c===1){const U=230,I=pk([2,4,5,8,10]);return V(SC+"en électricité, "+M("P = U \\times I")+". Un appareil de puissance "+M(N(U*I)+"\\text{ W}")+" est branché sous "+M(U+"\\text{ V}")+". Calcule l'intensité "+M("I")+" (en A).",I,M("I = \\frac{P}{U} = \\frac{"+N(U*I)+"}{230} = "+I)+" A.","ea-formule",
[GR("On isole "+M("I")+" : par quoi divise-t-on "+M("P")+" ?",U,M("U = 230")+".")],[TR(U*I*U,"On isole I : on divise P par U."),TR(r6(U/(U*I)),"C'est P ÷ U, pas U ÷ P.")]);}
if(c===2){const m=pk([2,4,6,800,1200]),v=m>=800?pk([10,20,30]):pk([3,4,5,6]),E=(m*v*v)/ 2;return V(SC+"l'énergie cinétique est "+M("E = \\frac{1}{2} m v^2")+". Calcule "+M("E")+" (en J) pour "+M("m = "+N(m)+"\\text{ kg}")+" et "+M("v = "+v+"\\text{ m/s}")+".",E,
M("E = \\frac{1}{2} \\times "+N(m)+" \\times "+v+"^2 = \\frac{1}{2} \\times "+N(m)+" \\times "+v*v+" = "+N(E))+" J.","ea-formule",
[GR("Que vaut "+M(v+"^2")+" ?",v*v,M(v*v)+".")],[TR((m*v)/ 2,"La vitesse est au carré."),TR(m*v*v,"N'oublie pas le facteur 1/2."),TR(((m*v)/ 2)**2,"Seule la vitesse est au carré.")]);}
const m=pk([540,270,1350,810]),V0=pk([200,100,500,300]),rho=r6(m/ V0);if(!Number.isInteger(rho*10))return null;
return V(SC+"la masse volumique est "+M("\\rho = \\frac{m}{V}")+". Un objet de "+M(N(m)+"\\text{ g}")+" a un volume de "+M(N(V0)+"\\text{ cm}^3")+". Calcule "+M("\\rho")+" (en g/cm³).",rho,M("\\rho = \\frac{"+N(m)+"}{"+N(V0)+"} = "+N(rho))+" g/cm³.","ea-formule",
[GR("Valeur de "+M("V")+" (cm³) ?",V0,M(N(V0))+".")],[TR(r6(V0/ m),"C'est la masse divisée par le volume."),TR(m*V0,"On divise, on ne multiplie pas.")]);}),

rt(()=>{const a=R.nz(-3,3),b=R.nz(-6,6),c=R.nz(-9,9),x=R.nz(-4,4),y=a*x*x+b*x+c;if(x===1||Math.abs(y)>60||y===0)return null;
return V(SC+"le point "+M("A("+N(x)+" \\,;\\, y)")+" appartient à la courbe d'équation "+M("y = "+poly(a,b,c))+". Quelle est son ordonnée "+M("y")+" ?",y,
"On remplace "+M("x")+" par "+M(NP(x))+" : "+M(N(a)+" \\times "+NP(x)+"^2 "+(b<0?"- "+N(-b):"+ "+N(b))+" \\times "+NP(x)+(c<0?" - "+N(-c):" + "+N(c))+" = "+N(y))+".","ea-courbe",
[GR("Que vaut "+M(NP(x)+"^2")+" ?",x*x,M(x*x)+".")],
[x<0?TR(-a*x*x+b*x+c,"Le carré d'un nombre négatif est positif : "+M(NP(x)+"^2 = "+x*x)+"."):null,TR(a*2*x+b*x+c,"x² est x × x, pas 2x.")].filter(Boolean));}),

rt(()=>{const a=pk([1,-1]),h=ri(-2,2),k=ri(-3,3),f=(x)=>a*(x-h)**2+k,dd=pk([1,2]),cval=f(h+dd);if(Math.abs(cval)>5)return null;
const fig=FIG.plot([{f,from:-6,to:6}],[],{numbers:true,xr:[-6,6],yr:[-6,6],label:"courbe de f"});
if(R.rand()<0.5){const x1=pk([h-2,h-1,h+1,h+2].filter((x)=>Math.abs(f(x))<=5&&x!==0&&f(x)!==0&&f(x)!==x));if(x1===undefined)return null;
return Object.assign(V("On a tracé la courbe d'une fonction "+M("f")+" ; les points utiles sont sur le quadrillage. Lis l'image de "+M(N(x1))+" par "+M("f")+".",f(x1),
"On part de "+M(N(x1))+" sur l'axe des abscisses, on va jusqu'à la courbe et on lit l'ordonnée : "+M("f("+N(x1)+") = "+N(f(x1)))+".","ea-lecture",
[GR("Abscisse de départ, sur l'axe horizontal ?",x1,M(N(x1))+".")],[TR(x1,"L'image se lit sur l'axe des ordonnées (vertical).")]),{fig});}
return Object.assign(V("On a tracé la courbe d'une fonction "+M("f")+" ; les points utiles sont sur le quadrillage. L'équation "+M("f(x) = "+N(cval))+" a deux solutions : quelle est la plus grande ?",h+dd,
"On trace la droite horizontale d'ordonnée "+M(N(cval))+" : elle coupe la courbe aux points d'abscisses "+M(N(h-dd))+" et "+M(N(h+dd))+". La plus grande : "+M(N(h+dd))+".","ea-lecture",
[GR("La plus petite solution ?",h-dd,M(N(h-dd))+".")],[TR(h-dd,"C'est la plus petite des deux solutions."),TR(cval,"Les solutions se lisent sur l'axe des abscisses (horizontal).")]),{fig});}),

rt(()=>{const n=ri(3,4),V0=Array.from({length:n},()=>ri(6,19)),C=Array.from({length:n},()=>ri(1,4)),S=V0.reduce((s,v,i)=>s+v*C[i],0),W=C.reduce((s,c)=>s+c,0),m=S/ W;if(!Number.isInteger(m*10)||C.every((c)=>c===C[0]))return null;
const tm=V0.reduce((s,v)=>s+v,0)/ n;
return V(SC+"un élève a obtenu les notes "+V0.map((v,i)=>M(v)+" (coefficient "+C[i]+")").join(", ")+". Quelle est sa moyenne ?",r6(m),
M("\\frac{"+V0.map((v,i)=>v+" \\times "+C[i]).join(" + ")+"}{"+C.join(" + ")+"} = \\frac{"+S+"}{"+W+"} = "+N(r6(m)))+".","ea-moyenne",
[GR("Somme des produits note × coefficient ?",S,M(S)+"."),GR("Somme des coefficients ?",W,M(W)+".")],
[Math.abs(tm-m)>0.05?TR(r6(tm),"C'est la moyenne sans les coefficients ; chaque note compte autant de fois que son coefficient."):null,TR(r6(S/ n),"On divise par la somme des coefficients ("+W+"), pas par le nombre de notes.")].filter(Boolean));}),
],
3:[

rt(()=>{const a=pk([2,3,4,5,6,8,1.5,2.5]),b=pk([2,3,4,5,6,8,1.2,2.5]),p=R.nz(-9,9),q=R.nz(-9,9),div=R.rand()<0.4,m0=div?a/ b:a*b,e0=div?p-q:p+q;if(!Number.isInteger(r6(m0*100))||m0<0.1)return null;
const sh10=m0>=10?1:m0<1?-1:0,n=e0+sh10,man=r6(m0/ 10**sh10);if(sh10===0||[0,1].includes(n))return null;
const tex=div?"\\frac{"+N(a)+" \\times 10^{"+p+"}}{"+N(b)+" \\times 10^{"+q+"}}":"("+N(a)+" \\times 10^{"+p+"}) \\times ("+N(b)+" \\times 10^{"+q+"})";
return V(SC+"l'écriture scientifique de "+M(tex)+" est "+M(N(man)+" \\times 10^{n}")+". Quelle est la valeur de "+M("n")+" ?",n,
M(tex+" = "+N(r6(m0))+" \\times 10^{"+e0+"} = "+N(man)+" \\times 10^{"+n+"}")+" : "+(sh10>0?"la mantisse "+N(r6(m0)).replace("{,}",",")+" dépasse 10, on gagne 1 à l'exposant.":"la mantisse "+N(r6(m0)).replace("{,}",",")+" est inférieure à 1, on perd 1 à l'exposant."),
"ea-sci",[GR("Exposant avant d'ajuster la mantisse ?",e0,M(e0)+".")],
[TR(e0,"La mantisse doit être entre 1 et 10 : "+N(r6(m0)).replace("{,}",",")+(sh10>0?" = "+N(man).replace("{,}",",")+" × 10.":" = "+N(man).replace("{,}",",")+" × 0,1.")),TR(div?p+q:p*q,div?"Pour un quotient, on SOUSTRAIT les exposants.":"Pour un produit, on ADDITIONNE les exposants."),TR(e0-sh10,"Dans quel sens ajuster ? "+(sh10>0?"24 × 10ⁿ = 2,4 × 10ⁿ⁺¹.":"0,4 × 10ⁿ = 4 × 10ⁿ⁻¹."))]);}),

rt(()=>{const b=pk([2,3,5]),p=ri(2,7),q=R.nz(-4,3),r=ri(3,9),n=p+q-r;if(n>=0||n<-4||b**-n>130)return null;const v=b**n;
return VF(SC+"donne la valeur de "+M("\\frac{"+pw(b,p)+" \\times "+pw(b,q)+"}{"+pw(b,r)+"}")+" sous forme de fraction.",v,
M("\\frac{"+pw(b,p)+" \\times "+pw(b,q)+"}{"+pw(b,r)+"} = "+b+"^{"+p+" + "+NP(q)+" - "+r+"} = "+b+"^{"+n+"} = \\frac{1}{"+b**-n+"}")+".","ea-puiss3",
[GR("Exposant final "+M("n")+" ("+M(b+"^{n}")+") ?",n,M(n)+".")],
[TR(-(b**-n),"Un exposant négatif ne rend pas le nombre négatif : "+M(b+"^{"+n+"} = \\frac{1}{"+b**-n+"}")+"."),TR(b*n,"Une puissance n'est pas un produit : "+M(b+"^{"+n+"}")+" ≠ "+b+" × ("+n+")."),TR(b**-n,M(b+"^{"+n+"}")+" est l'inverse de "+M(b+"^{"+-n+"}")+".")]);}),

rt(()=>{const[h,bs]=pk([[25,20],[60,37.5],[100,50]]);const up=R.rand()<0.5,t=up?h:bs,w=up?bs:h;
return V(SC+(up?"après une hausse":"après une baisse")+" de "+PC(t)+", de combien de pourcents faut-il "+(up?"diminuer":"augmenter")+" le prix pour revenir au prix de départ ?",w,
"Coefficient "+M(N(r6(1+(up?t:-t)/ 100)))+" ; son inverse : "+M("\\frac{1}{"+N(r6(1+(up?t:-t)/ 100))+"} = "+N(r6(1+(up?-w:w)/ 100)))+", soit "+(up?"une baisse":"une hausse")+" de "+PC(w)+".","ea-reciproque",
[GR("Coefficient multiplicateur de l'évolution réciproque ?",r6(1+(up?-w:w)/ 100),"L'inverse de "+M(N(r6(1+(up?t:-t)/ 100)))+".")],
[TR(t,"Une "+(up?"baisse":"hausse")+" de "+t+" % ne compense pas : elle s'applique à un prix "+(up?"plus grand":"plus petit")+"."),TR(r6(1+(up?-w:w)/ 100),"C'est le coefficient ; on demande le pourcentage.")]);}),

rt(()=>{const p1=pk([20,25,40,50,60,75,80]),p2=pk([10,20,25,30,40,50,60]),v=(p1*p2)/ 100;if(!Number.isInteger(v*2)||p1===p2)return null;
const cx=pk([["Dans une entreprise, ","des salariés sont des femmes","d'entre elles travaillent à temps partiel","des salariés sont des femmes à temps partiel"],["Dans un lycée, ","des élèves sont en 1re","d'entre eux ont choisi la spécialité mathématiques","des élèves du lycée sont en 1re avec la spécialité mathématiques"],["Dans une ville, ","des habitants ont un vélo","d'entre eux l'utilisent pour aller travailler","des habitants vont travailler à vélo"]]);
return V(SC+lc(cx[0])+PC(p1)+" "+cx[1]+" ; "+PC(p2)+" "+cx[2]+". Quel pourcentage "+cx[3]+" ?",v,
"Proportion de proportion : on multiplie, "+M(N(p1/ 100)+" \\times "+N(p2/ 100)+" = "+N(r6(v/ 100)))+", soit "+PC(v)+".","ea-propprop",
[GR("Écriture décimale de "+PC(p1)+" ?",p1/ 100,M(N(p1/ 100))+".")],
[TR(p1+p2,"On n'additionne pas : c'est "+p2+" % de "+p1+" %."),TR(p2,"C'est la proportion parmi le sous-groupe seulement."),TR(r6(v/ 100),"On demande un pourcentage : multiplie par 100.")]);}),

rt(()=>{const v=pk([12,15,18,20,24,30,36,45,60,72,90]),[mn,hf]=pk([[15,0.25],[20,1/ 3],[30,0.5],[40,2/ 3],[45,0.75],[12,0.2],[36,0.6]]),H=ri(0,2),t=H+hf,d=r6(v*t);if(!Number.isInteger(r6(d*10))||(H===0&&mn<20))return null;
const who=v<=20?pk(["Une cycliste","Un cycliste"]):v<=45?pk(["Un bus","Un cyclomoteur"]):pk(["Une voiture","Un car"]);
return V(SC+who.toLowerCase()+" roule à "+M(v+"\\text{ km/h}")+" de moyenne pendant "+(H?M(H+"\\text{ h }"+mn+"\\text{ min}"):M(mn+"\\text{ min}"))+". Quelle distance parcourt-"+(/^Une/.test(who)?"elle":"il")+" (en km) ?",d,
M(mn+"\\text{ min} = "+F(hf)+"\\text{ h}")+", donc "+M("d = "+v+" \\times "+(H?"\\left("+H+" + "+F(hf)+"\\right)":F(hf))+" = "+N(d))+" km.","ea-vitesse",
[GR("Durée en heures (fraction acceptée) ?",r6(t),M(F(t))+" h.")],
[TR(r6(v*(H+mn/ 100)),"Une heure fait 60 minutes : "+mn+" min ≠ 0,"+mn+" h."),TR(r6(v*(H*60+mn)),"La vitesse est en km/h : convertis la durée en heures.")]);}),

rt(()=>{const pr=ri(10,45)/ 100,pv=ri(10,40)/ 100,pb=r6(1-pr-pv);if(pb<=0.05||pb===pr||pb===pv)return null;const two=R.rand()<0.5;
if(two)return V(SC+"dans une urne, on tire une boule au hasard ; elle est rouge avec la probabilité "+M(N(pr))+", verte avec la probabilité "+M(N(pv))+", et sinon bleue. Quelle est la probabilité de tirer au hasard une boule qui n'est pas verte ?",r6(1-pv),
"Événement contraire : "+M("1 - "+N(pv)+" = "+N(r6(1-pv)))+" (c'est aussi "+M(N(pr)+" + "+N(pb))+").","ea-proba2",
[GR("Probabilité de tirer au hasard une boule bleue ?",pb,M("1 - "+N(pr)+" - "+N(pv)+" = "+N(pb))+".")],[TR(pv,"C'est la probabilité de tirer au hasard une verte ; on veut le contraire."),TR(pb,"Les rouges aussi ne sont pas vertes.")]);
return V(SC+"dans une urne, on tire une boule au hasard ; elle est rouge avec la probabilité "+M(N(pr))+", verte avec la probabilité "+M(N(pv))+", et sinon bleue. Quelle est la probabilité de tirer au hasard une boule bleue ?",pb,
"La somme des probabilités des issues vaut 1 : "+M("1 - "+N(pr)+" - "+N(pv)+" = "+N(pb))+".","ea-proba2",
[GR("Probabilité de tirer au hasard une rouge ou une verte ?",r6(pr+pv),M(N(pr)+" + "+N(pv)+" = "+N(r6(pr+pv)))+".")],[TR(r6(pr+pv),"C'est la probabilité de « rouge ou verte » ; il reste à prendre le contraire."),TR(r6(1-pr*pv),"Les issues s'ajoutent, elles ne se multiplient pas.")]);}),
],
};

const AEP=[()=>{const p=pk([20,25,40]),T=ri(6,30)*20,k=pk([[45,0.75],[30,0.5],[12,0.2]]),v=pk([60,90,120]),n=pk([8,10,12,20]),m=ri(2,n-3);
const P0=(q,parts,hints,sol)=>Object.assign(FRX.P(q,parts,hints,sol),{ctx:"ea-serie"});
return P0("Série express d'automatismes, sans calculatrice. Un article coûte "+T+" € ; un trajet de "+k[0]+" min se fait à "+v+" km/h ; une urne contient "+n+" boules dont "+m+" gagnantes.",
[["a) Prix de l'article après une baisse de "+p+" % (en €)",r6(T*(1-p/ 100))],["b) Longueur du trajet (en km)",r6(v*k[1])],["c) Probabilité de tirer au hasard une boule perdante (fraction acceptée)",(n-m)/ n]],
["a) Baisser de "+p+" %, c'est multiplier par "+String(r6(1-p/ 100)).replace(".",",")+". b) "+k[0]+" min = "+String(k[1]).replace(".",",")+" h.","c) Événement contraire : 1 − "+m+"/"+n+"."],
"a) "+M(T+" \\times "+N(r6(1-p/ 100))+" = "+N(r6(T*(1-p/ 100))))+" € ; b) "+M(v+" \\times "+N(k[1])+" = "+N(r6(v*k[1])))+" km ; c) "+M("1 - "+Fq(m,n)+" = "+Fi((n-m)/ n))+".");}];
FRX.reg([{id:"autoea",theme:"no",label:"Automatismes de l'épreuve anticipée",ex:"\\frac{2}{3} \\div \\frac{4}{9} = \\frac{3}{2}",FR:[11,0],g:AE,
hint:"Sans calculatrice. Fractions : même dénominateur pour + et −, diviser = multiplier par l'inverse. Puissances : on ajoute les exposants d'un produit. Évolution de t % : coefficient \\(1 \\pm \\frac{t}{100}\\), deux évolutions : on multiplie. 1 h = 60 min = 3 600 s.",
comps:["Fractions, puissances, proportions, coefficients, conversions, probabilités","Ordre de grandeur, évolutions successives, le tout d'une partie, équations, formules, courbes","Écriture scientifique, évolution réciproque, proportion de proportion, vitesse, probabilités"],
lesson:["Automatismes de l'épreuve anticipée","L'épreuve anticipée de 1re commence par des automatismes sans calculatrice : ceux de seconde, entretenus en 1re.",
"Fractions : \\(\\frac{a}{b} + \\frac{c}{d}\\) se calcule au même dénominateur ; \\(\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}\\). Puissances : \\(a^m \\times a^n = a^{m + n}\\), \\(\\frac{a^m}{a^n} = a^{m - n}\\), \\(a^{-n} = \\frac{1}{a^n}\\). Proportion : partie \\(=\\) proportion \\(\\times\\) tout ; proportion d'une proportion : on multiplie. Évolution de \\(t\\,\\%\\) : on multiplie par \\(1 + \\frac{t}{100}\\) (hausse) ou \\(1 - \\frac{t}{100}\\) (baisse) ; deux évolutions : on multiplie les coefficients ; évolution réciproque : coefficient inverse. Conversions : \\(1\\text{ m/s} = 3{,}6\\text{ km/h}\\), \\(1\\text{ m}^2 = 10\\,000\\text{ cm}^2\\), \\(1\\text{ L} = 1\\,000\\text{ cm}^3\\), \\(45\\text{ min} = 0{,}75\\text{ h}\\). Probabilités : \\(P(\\bar{A}) = 1 - P(A)\\) ; en équiprobabilité, issues favorables sur issues possibles.",
["\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) : \\(1{,}2 \\times 0{,}8 = 0{,}96\\), soit \\(-4\\,\\%\\).","\\((3 \\times 10^{5}) \\times (4 \\times 10^{-8}) = 12 \\times 10^{-3} = 1{,}2 \\times 10^{-2}\\).","\\(60\\,\\%\\) des salariés sont des femmes, \\(30\\,\\%\\) d'entre elles à temps partiel : \\(0{,}6 \\times 0{,}3 = 0{,}18\\), soit \\(18\\,\\%\\)."],
"Les pourcentages successifs ne s'additionnent pas, et une baisse de 20 % ne compense pas une hausse de 20 %."],
probs:AEP}]);

if(typeof LESSONS!=="undefined"&&typeof L_==="function"&&LESSONS_EXTRA.autoea)LESSONS.autoea=L_(...LESSONS_EXTRA.autoea);
own("autoea",AE,
[["Calcul numérique : fractions, puissances, ordres de grandeur",["ea-fraction","ea-puissance","ea-ordre","ea-sci","ea-puiss3"]],["Proportions, pourcentages et évolutions",["ea-proportion","ea-coef","ea-evol2","ea-partie-tout","ea-reciproque","ea-propprop"]],
["Conversions, formules et équations",["ea-conversion","ea-formule","ea-equation","ea-vitesse"]],["Courbes, lecture graphique, statistiques et probabilités",["ea-proba","ea-courbe","ea-lecture","ea-moyenne","ea-proba2"]]],
["Fractions, puissances, proportions, coefficients multiplicateurs, conversions, probabilités","Ordre de grandeur, évolutions successives, le tout d'une partie, équations, formules, courbes, moyenne","Écriture scientifique, puissances, évolution réciproque, proportion de proportion, vitesse, probabilités"]);


if(typeof REF_FR!=="undefined"){
const AU={"2nde.AU.02":["ea-fraction"],"2nde.AU.03":["ea-puissance","ea-puiss3","ea-sci"],"2nde.AU.05":["ea-ordre"],"2nde.AU.07":["ea-conversion","ea-vitesse"],"2nde.AU.10":["ea-equation"],"2nde.AU.12":["ea-formule"],
"2nde.AU.13":["ea-proportion","ea-propprop"],"2nde.AU.14":["ea-partie-tout"],"2nde.AU.15":["ea-coef","ea-evol2"],"2nde.AU.16":["ea-lecture"],"2nde.AU.17":["ea-courbe"],"2nde.AU.25":["ea-moyenne"],"2nde.AU.28":["ea-proba","ea-proba2"],"2nde.AU.29":["ea-proba2"],"2nde.AU.30":["ea-proba"],
"1re.AU.03":["ea-evol2"],"1re.AU.04":["ea-reciproque"]};
REF_FR.f=REF_FR.f||{};
for(const[c,fs]of Object.entries(AU)){if(!REF_FR.c.some((r)=>r[0]===c))continue;REF_FR.q[c]=(REF_FR.q[c]||[]).filter((x)=>x!=="autoea").concat(["autoea"]);REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},{autoea:fs});}
}
ORDRE.FR=ORDRE.FR||{};ORDRE_THEME.FR=ORDRE_THEME.FR||{};ORDRE.FR.autoea=999;ORDRE_THEME.FR.autoea="2AU";
}
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

