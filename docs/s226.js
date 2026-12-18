
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10,nature10,deuxPts10,penteLue10,paraSec10,aligne10,CL,clTab,classesMoy,classeMed,freq10,FUS,cap,freqFus,pInt,pContraire,pSomme,pCard,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));

if(typeof PROBX!=="undefined"&&typeof FIG!=="undefined")(function(){
const G=10,{ri:ri2,pk:pk2,N:N2,X,NP:NP2,SET,PB,PX}=frDefis(G);
const lin=(a,b)=>(a===1?"":a===-1?"-":a)+"x"+(b?(b<0?" - "+-b:" + "+b):"");


const ETOILE=[["Proxima du Centaure",4.0,13],["Sirius",8.1,13],["Véga",2.4,14],["Arcturus",3.5,14]];
PX("ordgr",()=>{const[e,m,x]=pk2(ETOILE),AL=3e5*365*86400,d=m*Math.pow(10,x),an=Math.round((d/ AL)*10)/ 10;
return PB("annee-lumiere10","La lumière parcourt environ "+M("3 \\times 10^{5}")+" km par seconde. L'étoile "+e+" est à environ "+M(N2(m)+" \\times 10^{"+x+"}")+" km de la Terre.",
[["a) Nombre de secondes dans une année de 365 jours",365*86400],["b) Distance parcourue par la lumière en un an (km) : écris-la "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+", tape "+M("n"),12],["c) Combien d'années la lumière de "+e+" met-elle à nous parvenir ? (au dixième, calculatrice permise)",an,0.1]],
["a) 365 × 24 × 3 600. b) 3 × 10⁵ × 3,15 × 10⁷ : additionne les exposants.","c) Divise la distance de l'étoile par la distance parcourue en un an."],
"a) "+M("365 \\times 86\\,400 = 31\\,536\\,000")+" s. b) "+M("3 \\times 10^{5} \\times 3{,}1536 \\times 10^{7} \\approx 9{,}46 \\times 10^{12}")+" km : "+M("n = 12")+". c) "+M("\\dfrac{"+N2(m)+" \\times 10^{"+x+"}}{9{,}46 \\times 10^{12}} \\approx "+N2(an))+" ans.");
});
PX("ordgr",()=>{const P=pk2([[1.2,5],[2.5,5],[5,5],[8,5]]),h=P[0]*Math.pow(10,P[1]),l=pk2([140,150,160]),jour=h*l,an=(jour/ 1000)*365,pis=an/ 2500,nOf2=(v)=>Math.floor(Math.log10(v)+1e-9);
return PB("eau-ville10","Une ville compte environ "+M(N2(P[0])+" \\times 10^{"+P[1]+"}")+" habitants ; chaque habitant utilise en moyenne "+l+" L d'eau par jour. Pour chaque question, écris le résultat "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+" et tape "+M("n")+".",
[["a) Volume d'eau utilisé par la ville en un jour (L)",nOf2(jour)],["b) Volume utilisé en un an (365 jours), en m³ (1 m³ = 1 000 L)",nOf2(an)],["c) Une piscine olympique contient 2 500 m³. Combien de piscines olympiques la ville remplirait-elle en un an ?",nOf2(pis)]],
["a) Multiplie le nombre d'habitants par "+l+".","b) Divise par 1 000, puis multiplie par 365. c) Divise par 2 500 = 2,5 × 10³."],
"a) "+M(N2(P[0])+" \\times 10^{"+P[1]+"} \\times "+l+" \\approx "+N2(Number((jour/ Math.pow(10,nOf2(jour))).toPrecision(3)))+" \\times 10^{"+nOf2(jour)+"}")+" L. b) "+M("\\approx "+N2(Number((an/ Math.pow(10,nOf2(an))).toPrecision(3)))+" \\times 10^{"+nOf2(an)+"}")+" m³. c) "+M("\\approx "+N2(Number((pis/ Math.pow(10,nOf2(pis))).toPrecision(3)))+" \\times 10^{"+nOf2(pis)+"}")+" piscines.");
});
PX("valnum",()=>{const kmh=pk2([216,252,288,324]),v=kmh/ 3.6,E=0.5*4e5*v*v,n=Math.floor(Math.log10(E)+1e-9);
return PB("tgv-energie10","Une rame de TGV a une masse d'environ "+M("m = 4 \\times 10^{5}")+" kg et roule à "+kmh+" km/h. Son énergie cinétique est "+M("E = \\frac{1}{2} m v^2")+" (E en J, v en m/s).",
[["a) Vitesse en m/s",v],["b) Énergie cinétique : écris-la "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+", tape "+M("n"),n],["c) Par combien l'énergie est-elle multipliée si la vitesse double ?",4]],
["a) Divise par 3,6.","b) "+M("\\frac{1}{2} \\times 4 \\times 10^{5} = 2 \\times 10^{5}")+". c) La vitesse est au carré."],
"a) "+M(kmh+" \\div 3{,}6 = "+v)+" m/s. b) "+M("E = 2 \\times 10^{5} \\times "+v+"^2 = "+N2(E/ Math.pow(10,n))+" \\times 10^{"+n+"}")+" J. c) "+M("(2v)^2 = 4v^2")+" : l'énergie est multipliée par 4.");
});
PX("valnum",()=>{const a=pk2([1,2,3]),b=pk2([2,3,5,7]),c=a*a-b,X=a+" - \\sqrt{"+b+"}";
return PB("racine-solution10","On pose "+M("x = "+X)+" et "+M("E = x^2 - "+2*a+"x"+(c<0?" - "+-c:" + "+c))+".",
[["a) "+M("x^2 = p - q\\sqrt{"+b+"}")+" : que vaut "+M("p")+" ?",a*a+b],["b) Que vaut "+M("q")+" ?",2*a],["c) Valeur exacte de "+M("E"),0]],
["a) Identité "+M("(u - v)^2 = u^2 - 2uv + v^2")+".","c) Remplace "+M("x^2")+" et "+M(2*a+"x")+" : les radicaux s'éliminent. Que peut-on dire de "+M("x")+" ?"],
"a) "+M("("+X+")^2 = "+a*a+" - "+2*a+"\\sqrt{"+b+"} + "+b+" = "+(a*a+b)+" - "+2*a+"\\sqrt{"+b+"}")+". c) "+M("E = "+(a*a+b)+" - "+2*a+"\\sqrt{"+b+"} - "+2*a*a+" + "+2*a+"\\sqrt{"+b+"}"+(c<0?" - "+-c:" + "+c)+" = 0")+" : "+M(X)+" est solution de l'équation "+M("E = 0")+".");
});
PX("fimg",()=>{
const a=ri2(1,5),b=R.nz(-6,6),c=ri2(2,3),d=R.nz(-5,5);if(b===0||d===0||c*(-b)===-d*1)return null;
const f=(x)=>(x-a)*(c*x+d),A=c,B=d-a*c,C0=-a*d;
if(B===0)return null;const z2=-d/ c,y=C0;
return PB("formes10","On considère "+M("f(x) = (x - "+a+")("+lin(c,d)+")")+".",
[["a) Développe "+M("f(x)")+" : coefficient de "+M("x"),B],["b) Antécédents de 0 par "+M("f")+" (sépare par « ; », fraction acceptée)",SET([a,z2])],["c) Image de 0 par "+M("f"),C0],["d) Antécédents de "+M(y)+" par "+M("f")+" (sépare par « ; », fraction acceptée)",SET([0,-B/ A])]],
["b) Utilise la forme factorisée : un produit est nul si l'un de ses facteurs est nul.","d) Utilise la forme développée : "+M(A+"x^2"+(B<0?" - "+(B===-1?"":-B):" + "+(B===1?"":B))+"x"+(C0<0?" - "+-C0:" + "+C0)+" = "+C0)+" donne "+M(A+"x^2"+(B<0?" - "+(B===-1?"":-B):" + "+(B===1?"":B))+"x = 0")+", puis factorise par \\(x\\)."],
"a) "+M("f(x) = "+A+"x^2"+(B<0?" - "+-B:" + "+B)+"x"+(C0<0?" - "+-C0:" + "+C0))+" : "+X(B)+". b) "+M("x - "+a+" = 0")+" ou "+M(lin(c,d)+" = 0")+" : "+M(a)+" et "+M(z2===Math.round(z2)?String(z2):(z2<0?"-":"")+"\\frac{"+Math.abs(d)+"}{"+c+"}")+". c) "+M("f(0) = "+C0)+". d) "+M(A+"x^2"+(B<0?" - "+-B:" + "+B)+"x = 0 \\iff x("+lin(A,B)+") = 0")+" : 0 et "+M(Number.isInteger(-B/ A)?String(-B/ A):(-B/ A<0?"-":"")+"\\frac{"+Math.abs(B)/ gcd(Math.abs(B),A)+"}{"+A/ gcd(Math.abs(B),A)+"}")+".");
});
PX("fimg",()=>{
const k=R.nz(-5,5),cc=R.nz(-6,6),x1=R.nz(-3,3);if(k===0)return null;
const f=(x)=>x*x+cc,g=(x)=>k*x+cc;
return PB("intersection10","On considère "+M("f(x) = x^2"+(cc<0?" - "+-cc:" + "+cc))+" et "+M("g(x) = "+lin(k,cc))+", de courbes "+M("\\mathcal{C}_f")+" et "+M("\\mathcal{C}_g")+".",
[["a) Ordonnée du point de "+M("\\mathcal{C}_f")+" d'abscisse "+M(x1),f(x1)],["b) Le point "+M("A("+x1+" \\,;\\, "+g(x1)+")")+" est-il sur "+M("\\mathcal{C}_f")+" ? Tape 1 pour oui, 0 pour non.",f(x1)===g(x1)?1:0],["c) Abscisses des points d'intersection de "+M("\\mathcal{C}_f")+" et "+M("\\mathcal{C}_g")+" (sépare par « ; »)",SET([0,k])]],
["a) Calcule "+M("f("+x1+")")+". b) Compare "+M("f("+x1+")")+" avec l'ordonnée de A.","c) Résous \\(f(x) = g(x)\\) : "+M("x^2 = "+k+"x")+", puis factorise par \\(x\\)."],
"a) "+M("f("+x1+") = "+f(x1))+". b) "+(f(x1)===g(x1)?"Oui : "+M("f("+x1+") = "+g(x1))+".":"Non : "+M("f("+x1+") = "+f(x1)+" \\neq "+g(x1))+".")+" c) "+M("x^2"+(cc<0?" - "+-cc:" + "+cc)+" = "+lin(k,cc)+" \\iff x(x"+(k<0?" + "+-k:" - "+k)+") = 0")+" : 0 et "+M(k)+".");
});
PX("lectgraph",()=>{
const a=pk2([1,-1]),h=ri2(-2,2),kk=a>0?ri2(-4,-1):ri2(1,4),f=(x)=>a*(x-h)**2+kk;
const m=R.nz(-2,2),p0=ri2(-3,3),g=(x)=>m*x+p0,ints=[];for(let x=-6;x<=6;x++)if(f(x)===g(x))ints.push(x);
if(ints.length!==2||ints.some((x)=>Math.abs(g(x))>5))return null;const[p,q]=ints,x1=pk2([h-1,h+1,h+2].filter((x)=>Math.abs(f(x))<=5));if(x1===undefined)return null;
const op=pk2(["\\le","\\ge"]),below=op==="\\le",ivs=(a>0)===below?[[p,true,q,true]]:[[-Infinity,false,p,true],[q,true,Infinity,false]];
return PB("lecture-ineq10","Le graphique montre la courbe d'une fonction "+M("f")+" et la droite d'une fonction affine "+M("g")+". Les points utiles sont sur le quadrillage.",
[["a) Lis "+M("f("+x1+")"),f(x1)],["b) Lis "+M("g(0)")+", puis donne le coefficient directeur de "+M("g")+" : tape le coefficient directeur.",m],["c) Solutions de "+M("f(x) = g(x)")+" (sépare par « ; »)",SET([p,q])],["d) Solutions de "+M("f(x) "+op+" g(x)")+" (intervalle ou réunion d'intervalles)",{kind:"solset",ivs}]],
["a) Pars de "+x1+" sur l'axe des abscisses jusqu'à la courbe. b) La droite passe par (0 ; "+p0+") ; quand x augmente de 1, de combien varie y ?","c) Abscisses des points d'intersection. d) f(x) "+(below?"≤":"≥")+" g(x) là où la courbe est "+(below?"sous":"au-dessus de")+" la droite (bornes comprises)."],
"a) "+M("f("+x1+") = "+f(x1))+". b) "+M("g(0) = "+p0)+", coefficient directeur "+M(m)+". c) "+M(p)+" et "+M(q)+". d) "+M(SolSet.show(ivs,true))+".",
FIG.plot([{f},{f:g}],[],{numbers:true,xr:[-6,6],yr:[-6,6],label:"courbe et droite"}));
});
})();



const plus10=(id,lv,fns,tech)=>{const L=FN10[id]&&FN10[id][lv];if(!L)return;L.push(...fns);
const T=(T10[id]=T10[id]||[]),g=T.find((x)=>x[0]===tech[0]);if(g)tech[1].forEach((c)=>g[1].includes(c)||g[1].push(c));else T.push([tech[0],tech[1].slice()]);
if(C10[id]&&typeof C10[id][lv-1]==="string"&&!C10[id][lv-1].includes(tech[0]))C10[id][lv-1]+=" ; "+tech[0];};
const rt10=(f)=>()=>{for(let k=0;k<60;k++){const q=f();if(q)return q;}return null;};
const PF=[[2,3],[2,5],[3,5],[2,7],[3,7],[5,7],[2,11],[3,11]];
const irrDec=()=>{const[p,q]=pk(PF),r=pk([3,5,7,11,13].filter((x)=>x!==p&&x!==q)),e=[ri(1,3),ri(1,2),ri(0,2),ri(1,2)];
const num=Math.pow(p,e[0])*Math.pow(q,e[1])*(e[2]?Math.pow(r,e[2]):1),den=Math.pow(p,e[3])*Math.pow(q,ri(1,2))*(e[2]?1:r);
if(num>3000||den>3000||gcd(num,den)===1)return null;
const pw=(b,k)=>(k===1?String(b):b+"^{"+k+"}"),D=(n)=>{const o=[];for(const b of[2,3,5,7,11,13]){let k=0,m=n;while(m%b===0){m/=b;k++;}if(k)o.push(pw(b,k));}return o.join(" \\times ");};
const g=gcd(num,den);
return VF("On donne "+M(num+" = "+D(num))+" et "+M(den+" = "+D(den))+". Écris "+M(Fr(num,den))+" sous forme irréductible.",num/ den,
"On simplifie par les facteurs communs ("+M(D(g))+", soit "+M(g)+") : "+M(Fr(num,den)+" = "+Fr(D(num),D(den))+" = "+FrS(num,den))+".","irreductible-decomp",
[GR("Produit des facteurs communs ?",g,M(D(g)+" = "+g)+".")],[]);};
const irrQ=()=>{const ok=(()=>{for(let t=0;t<50;t++){const a=ri(7,60),b=ri(7,90);if(a!==b&&gcd(a,b)===1&&a%2+b%2>=1)return[a,b];}return[13,21];})();
const bad=[3,7,11].map((k)=>{const a=k*ri(2,9),b=k*ri(3,12);return a===b||gcd(a,b)===1?null:[a,b];}).filter(Boolean);
if(bad.length<3)return null;
const opts=sh([[M(Fr(ok[0],ok[1])),true,""],...bad.map(([a,b])=>[M(Fr(a,b)),false,"Numérateur et dénominateur sont tous deux divisibles par "+gcd(a,b)+" : "+M(Fr(a,b)+" = "+FrS(a,b))+"."])]);
return choose("Laquelle de ces fractions est irréductible ?",opts,M(Fr(ok[0],ok[1]))+" : "+M(ok[0])+" et "+M(ok[1])+" n'ont aucun diviseur commun autre que 1. Les autres se simplifient.","irreductible-qcm");};
plus10("fracops",1,[rt10(irrDec),rt10(irrQ)],["Forme irréductible (décompositions, reconnaître)",["irreductible-decomp","irreductible-qcm"]]);
plus10("fracops",2,[rt10(irrDec)],["Forme irréductible (décompositions, reconnaître)",["irreductible-decomp"]]);
const encQ=()=>{const[n,d]=pk([[22,7],[10,3],[17,6],[25,7],[11,9],[29,11],[40,13],[5,12]]),k=pk([1,2]),st=Math.pow(10,-k),lo=r6(Math.floor((n/ d)/ st)*st);
return V("Donne l'encadrement de "+M(Fr(n,d))+" par deux décimaux consécutifs d'amplitude "+M(N(st))+" : "+M("a \\lt "+Fr(n,d)+" \\lt a + "+N(st))+". Que vaut "+M("a")+" ?",lo,
M(Fr(n,d)+" \\approx "+N(r6(Math.floor((n/ d)*1e5)/ 1e5)))+"… donc "+M(N(lo)+" \\lt "+Fr(n,d)+" \\lt "+N(r6(lo+st)))+" : "+M("a = "+N(lo))+" (troncature, pas arrondi).","encadrement-quotient",
[GR("Valeur approchée de "+M(Fr(n,d))+" à "+M("10^{-4}")+" près ?",r6(Math.floor((n/ d)*1e4)/ 1e4),M(N(r6(Math.floor((n/ d)*1e4)/ 1e4)))+".")],[TR(r6(Math.round((n/ d)/ st)*st),"On veut a < "+n+"/"+d+" : on tronque, on n'arrondit pas."),TR(r6(lo+st),"C'est la borne supérieure a + "+N(st)+".")]);};
const encR=()=>{const n=pk([2,3,5,6,7,8,10,11,13,15,17,19]),k=pk([1,2]),st=Math.pow(10,-k),lo=r6(Math.floor(Math.sqrt(n)/ st)*st);
return V("Donne l'encadrement de "+M("\\sqrt{"+n+"}")+" par deux décimaux consécutifs d'amplitude "+M(N(st))+" : "+M("a \\lt \\sqrt{"+n+"} \\lt a + "+N(st))+". Que vaut "+M("a")+" ? (vérifie en élevant au carré)",lo,
M(N(lo)+"^2 = "+N(r6(lo*lo))+" \\lt "+n)+" et "+M(N(r6(lo+st))+"^2 = "+N(r6((lo+st)*(lo+st)))+" \\gt "+n)+" : "+M(N(lo)+" \\lt \\sqrt{"+n+"} \\lt "+N(r6(lo+st)))+", donc "+M("a = "+N(lo))+".","encadrement-racine",
[GR("Carré de "+M(N(lo))+" ?",r6(lo*lo),M(N(r6(lo*lo)))+".")],[TR(r6(Math.round(Math.sqrt(n)/ st)*st),"Encadrement : a est la troncature (a² < "+n+"), pas l'arrondi."),TR(r6(lo+st),"C'est la borne supérieure.")]);};
plus10("decarr",1,[rt10(encQ)],["Encadrer un quotient, une racine carrée (amplitude donnée)",["encadrement-quotient"]]);
plus10("decarr",2,[rt10(encR),rt10(encQ)],["Encadrer un quotient, une racine carrée (amplitude donnée)",["encadrement-racine","encadrement-quotient"]]);
const drInter=()=>{const x=ri(-5,6),y=ri(-6,6);let m1,m2;do{m1=pk([1,-1])*ri(1,4);m2=pk([1,-1])*ri(1,4);}while(m1===m2);const p1=y-m1*x,p2=y-m2*x;
const eq=(m,p)=>"y = "+(m===1?"":m===-1?"-":m)+"x"+(p?sg(p):"");
if(!p1||!p2||[Math.abs(m1),Math.abs(m2),Math.abs(p1),Math.abs(p2)].includes(Math.abs(x)))return null;
return V("Les droites "+M("d_1 : "+eq(m1,p1))+" et "+M("d_2 : "+eq(m2,p2))+" sont sécantes. Quelle est l'abscisse de leur point d'intersection ?",x,
"Les coefficients directeurs sont différents ("+M(m1)+" et "+M(m2)+") : les droites sont sécantes. On résout "+M((m1===1?"":m1===-1?"-":m1)+"x"+(p1?sg(p1):"")+" = "+(m2===1?"":m2===-1?"-":m2)+"x"+(p2?sg(p2):""))+" : "+M((m1-m2)+"x = "+(p2-p1))+", "+M("x = "+x)+" (et "+M("y = "+y)+").","secantes-intersection",
[GR("Coefficient de "+M("x")+" après regroupement ("+M((m1)+" - "+NP(m2))+") ?",m1-m2,M(m1-m2)+".")],[TR(y,"C'est l'ordonnée ; on demande l'abscisse x."),TR(-x,"Attention au signe en divisant.")]);};
const drParQ=()=>{const a=pk([1,2,3,-1,-2]),b=pk([1,2,3,-1,-3]),k=pk([2,3,-1,-2]),par=R.rand()<0.5,a2=par?k*a:k*a+pk([1,-1]),b2=k*b,c1=ri(1,9)*pk([1,-1]),c2=ri(1,9)*pk([1,-1]);
if(!par&&a2*b===a*b2)return null;if(par&&c2===k*c1)return null;
const eq=(u,v,w)=>(u===1?"":u===-1?"-":u)+"x"+(v<0?" - "+(v===-1?"":-v):" + "+(v===1?"":v))+"y"+sg(w)+" = 0";
const opts=[["parallèles (et distinctes)",par],["sécantes",!par]];
return choose("Les droites "+M("d_1 : "+eq(a,b,c1))+" et "+M("d_2 : "+eq(a2,b2,c2))+" sont-elles parallèles ou sécantes ?",opts.map((o)=>[o[0],o[1],"Compare les vecteurs directeurs (−b ; a) : colinéaires ↔ parallèles."]),
"Vecteurs directeurs "+M("\\vec{u}("+-b+" \\,;\\, "+a+")")+" et "+M("\\vec{v}("+-b2+" \\,;\\, "+a2+")")+" : "+M(NP(-b)+" \\times "+NP(a2)+" - "+NP(a)+" \\times "+NP(-b2)+" = "+(-b*a2+a*b2))+(par?" : ils sont colinéaires, les droites sont parallèles (et distinctes).":" ≠ 0 : ils ne sont pas colinéaires, les droites sont sécantes."),"parallele-qcm");};
plus10("droites",1,[rt10(drParQ)],["Droites parallèles ou sécantes ; point d'intersection",["parallele-qcm"]]);
plus10("droites",2,[rt10(drInter),rt10(drParQ)],["Droites parallèles ou sécantes ; point d'intersection",["secantes-intersection","parallele-qcm"]]);
const tabPct=()=>{const[G,A,B]=pk([["élèves","filles","demi-pensionnaires"],["salariés","cadres","télétravailleurs"],["clients","adhérents","acheteurs en ligne"],["joueurs","juniors","licenciés"]]),n=pk([200,400,500,800,250]),nA=n*pk([0.4,0.45,0.6,0.55,0.36]),p=pk([20,25,30,40,60,75,80]),nAB=r6(nA*p/ 100);
if(!Number.isInteger(nA)||!Number.isInteger(nAB))return null;const nB=nAB+ri(10,Math.max(11,(n-nA)/ 2)),nnAB=r6(n-nA-(nB-nAB));
if(nnAB<=0)return null;
return V("Parmi "+M(n)+" "+G+", "+M(nA)+" sont des "+A+" ; "+M(p+"\\,\\%")+" des "+A+" sont des "+B+", et il y a "+M(nB)+" "+B+" en tout. Complète le tableau croisé : combien de "+G+" ne sont ni des "+A+" ni des "+B+" ?",nnAB,
A.charAt(0).toUpperCase()+A.slice(1)+" et "+B+" : "+M(p+"\\,\\% \\times "+nA+" = "+nAB)+". "+B.charAt(0).toUpperCase()+B.slice(1)+" qui ne sont pas des "+A+" : "+M(nB+" - "+nAB+" = "+(nB-nAB))+". Ni l'un ni l'autre : "+M(n+" - "+nA+" - "+(nB-nAB)+" = "+nnAB)+".","tableau-completer-pct",
[GR("Combien de "+A+" sont des "+B+" ?",nAB,M(nAB)+"."),GR("Combien de "+B+" ne sont pas des "+A+" ?",nB-nAB,M(nB-nAB)+".")],[TR(n-nA,"Il faut encore retirer les "+B+" qui ne sont pas des "+A+"."),TR(r6(n-nA-nB),"Seuls les "+B+" qui ne sont pas des "+A+" sont à retirer, pas tous.")]);};
plus10("probcond",2,[rt10(tabPct)],["Compléter un tableau croisé à partir de pourcentages",["tableau-completer-pct"]]);
plus10("probcond",3,[rt10(tabPct)],["Compléter un tableau croisé à partir de pourcentages",["tableau-completer-pct"]]);
const AR=()=>{const[A,B]=pk([["le client vient le matin","il achète un gâteau"],["la pièce vient de la machine A","elle est défectueuse"],["l'élève est interne","il fait du sport"],["le jour est pluvieux","le train est en retard"]]),pA=pk([0.2,0.3,0.4,0.6,0.25,0.35]),pB=pk([0.1,0.15,0.2,0.4,0.7,0.05]);
return{A,B,pA,pB,txt:"On note "+M("A")+" l'événement « "+A+" » et "+M("B")+" l'événement « "+B+" ». Dans l'arbre pondéré, la branche de la racine vers "+M("A")+" porte "+M(N(pA))+" et la branche de "+M("A")+" vers "+M("B")+" porte "+M(N(pB))+"."};};
const arBranche=()=>{const{pA,pB,txt}=AR(),t=ri(0,1),v=r6(t?1-pA:1-pB),L=t?"P(\\overline{A})":"P_A(\\overline{B})";
return V(txt+" Quelle probabilité porte la branche "+(t?"de la racine vers "+M("\\overline{A}"):"de "+M("A")+" vers "+M("\\overline{B}"))+" ?",v,
"Les branches issues d'un même nœud ont une somme égale à 1 : "+M(L+" = 1 - "+N(t?pA:pB)+" = "+N(v))+".","arbre-branche",
[GR("Somme des probabilités des branches issues d'un même nœud ?",1,M("1")+".")],[TR(r6(1-(t?pB:pA)),"Regarde la bonne branche : celle qui part du même nœud."),TR(r6(pA*pB),"C'est le produit le long d'un chemin, pas une branche.")]);};
const arRetr=()=>{const{A,B,pA,pB}=AR(),pAB=r6(pA*pB);
return V("On note "+M("A")+" l'événement « "+A+" » et "+M("B")+" l'événement « "+B+" ». On sait que "+M("P(A) = "+N(pA))+" et "+M("P(A \\cap B) = "+N(pAB))+". Quelle probabilité porte, dans l'arbre pondéré, la branche de "+M("A")+" vers "+M("B")+" ?",pB,
"La probabilité d'un chemin est le produit des branches : "+M("P(A \\cap B) = P(A) \\times P_A(B)")+", donc "+M("P_A(B) = \\frac{"+N(pAB)+"}{"+N(pA)+"} = "+N(pB))+".","arbre-retrouver",
[GR("Quelle opération relie "+M("P(A)")+", la branche cherchée et "+M("P(A \\cap B)")+" ? (tape 1 pour produit, 2 pour somme)",1,"Un produit, le long du chemin.")],[TR(r6(pA*pAB),"On divise P(A ∩ B) par P(A), on ne multiplie pas."),TR(r6(pA-pAB),"La branche n'est pas une différence : \\(P(A ∩ B) = P(A) × P_A(B)\\).")]);};
const arLect=()=>{const{pB,txt}=AR();
const opts=sh([[M("P_A(B)")+", la probabilité de "+M("B")+" sachant "+M("A"),true,""],[M("P(B)")+", la probabilité de "+M("B"),false,"Une branche de second niveau porte une probabilité conditionnelle : on est déjà dans A."],[M("P(A \\cap B)")+", la probabilité de "+M("A")+" et "+M("B"),false,"Ça, c'est le produit des deux branches du chemin."],[M("P_B(A)")+", la probabilité de "+M("A")+" sachant "+M("B"),false,"La branche part de A : elle donne B sachant A, pas l'inverse."]]);
return choose(txt+" Que représente le nombre "+M(N(pB))+" ?",opts,"Une branche qui part de "+M("A")+" porte une probabilité conditionnelle : "+M("P_A(B) = "+N(pB))+", probabilité de "+M("B")+" sachant "+M("A")+".","arbre-lecture-qcm");};
plus10("probcond",1,[rt10(arBranche),rt10(arLect)],["Lire et compléter un arbre pondéré ; retrouver une branche",["arbre-branche","arbre-lecture-qcm"]]);
plus10("probcond",2,[rt10(arRetr),rt10(arBranche)],["Lire et compléter un arbre pondéré ; retrouver une branche",["arbre-retrouver","arbre-branche"]]);
Object.assign(FRCH10,{plus10,rt10,PF,irrDec,irrQ,encQ,encR,drInter,drParQ,tabPct,AR,arBranche,arRetr,arLect});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

