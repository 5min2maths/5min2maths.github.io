
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{
racprop:[
()=>{
const k=pk([2,3,5,6,7]),a=ri(2,6),A=a*a*k,s=a*Math.sqrt(k);
const dg=k===2?String(2*a):k===6?2*a+"\\sqrt{3}":a+"\\sqrt{"+2*k+"}";
return P("Un carré a une aire de "+M(A)+" cm². Donne les réponses en valeur exacte simplifiée (par exemple "+M("3\\sqrt{5}")+").",
[["a) Côté (cm)",RAD(s)],["b) Diagonale (cm)",RAD(s*Math.SQRT2)],["c) Périmètre (cm)",RAD(4*s)]],
["Côté = √"+A+" ; décompose "+A+" = "+a*a+" · "+k+" pour sortir le carré de la racine.",
"Diagonale = côté · √2 (Pythagore). Simplifie √"+2*k+" si possible."],
"a) "+M("\\sqrt{"+A+"} = \\sqrt{"+a*a+"}\\sqrt{"+k+"} = "+a+"\\sqrt{"+k+"}")+" cm. b) "+M(a+"\\sqrt{"+k+"} \\cdot \\sqrt{2} = "+a+"\\sqrt{"+2*k+"}"+(k===2||k===6?" = "+dg:""))+" cm. c) "+M("4 \\cdot "+a+"\\sqrt{"+k+"} = "+4*a+"\\sqrt{"+k+"}")+" cm.");
},
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[6,8,10]]),s=pk([2,3,5,7]),hgt=(p*q*Math.sqrt(s))/ r;
return P("Un triangle rectangle a des cathètes de "+M(p+"\\sqrt{"+s+"}")+" cm et "+M(q+"\\sqrt{"+s+"}")+" cm. Réponses en valeur exacte simplifiée.",
[["a) Hypoténuse (cm)",RAD(r*Math.sqrt(s))],["b) Aire (cm²)",(p*q*s)/ 2],["c) Hauteur relative à l'hypoténuse (cm, par exemple "+M("\\frac{12\\sqrt{3}}{5}")+")",RAD(hgt)]],
["Pythagore : "+M("("+p+"\\sqrt{"+s+"})^2 = "+p*p+" \\cdot "+s+" = "+p*p*s)+".","c) L'aire vaut aussi ½ · hypoténuse · hauteur : hauteur = 2 · aire ÷ hypoténuse ; puis rends le dénominateur entier."],
"a) "+M("\\sqrt{"+p*p*s+" + "+q*q*s+"} = \\sqrt{"+r*r*s+"} = "+r+"\\sqrt{"+s+"}")+". b) "+M("\\frac{"+p+"\\sqrt{"+s+"} \\cdot "+q+"\\sqrt{"+s+"}}{2} = "+fx((p*q*s)/ 2))+" cm². c) "+M("\\frac{"+p*q*s+"}{"+r+"\\sqrt{"+s+"}} = "+(Number.isInteger((p*q)/ r)?(p*q)/ r+"\\sqrt{"+s+"}":"\\frac{"+(p*q)/ gcd(p*q,r)+"\\sqrt{"+s+"}}{"+r/ gcd(p*q,r)+"}"))+" cm.");
},
],

recipaff:[
()=>{
const m=pk([0.2,0.25,0.4,0.5,0.75,1.5,2.5]),p=2*ri(4,15),x1=4*ri(2,5),x2=x1+4*ri(2,5);
const f=(x)=>m*x+p,y0=f(4*ri(6,15)),fix=p/(1-m);
return P("Un forfait de téléphone est affine : "+M(x1)+" Go coûtent "+M(D(f(x1)))+" CHF et "+M(x2)+" Go coûtent "+M(D(f(x2)))+" CHF. On note "+M("f(x)")+" le prix pour "+M("x")+" Go.",
[["a) Prix d'un Go (CHF)",m],["b) "+M("f^{-1}("+D(y0)+")")+" : nombre de Go pour une facture de "+D(y0)+" CHF",(y0-p)/ m],["c) Abscisse du point où les graphes de "+M("f")+" et de "+M("f^{-1}")+" se coupent",fix]],
["Pente = différence des prix ÷ différence des Go ; ordonnée à l'origine = prix − pente · Go. Puis f⁻¹(y) : résous f(x) = y.",
"c) Les graphes de f et f⁻¹ sont symétriques par rapport à la droite y = x : ils se coupent sur cette droite, donc là où f(x) = x."],
"a) "+M("\\frac{"+D(f(x2))+" - "+D(f(x1))+"}{"+(x2-x1)+"} = "+D(m))+", "+M("f(x) = "+D(m)+"x + "+p)+". b) "+M(D(m)+"x + "+p+" = "+D(y0)+" \\iff x = "+D((y0-p)/ m))+" Go. c) "+M(D(m)+"x + "+p+" = x \\iff "+D(r2c(1-m))+"x = "+p+" \\iff x = "+fx(fix))+".");
},
]
});
ADD("racprop",["carre","triangle"],
()=>{
const k=pk([2,3,5,6,7]),a=ri(2,6),e=a*Math.sqrt(k);
return CXP("cube",P("Un cube a des arêtes de "+M(a+"\\sqrt{"+k+"}")+" cm. Donne les réponses en valeur exacte simplifiée.",
[["a) Diagonale d'une face (cm)",RAD(e*Math.SQRT2)],["b) Diagonale du cube (cm)",RAD(e*Math.sqrt(3))],["c) Aire totale des six faces (cm²)",6*a*a*k]],
["Diagonale d'une face : Pythagore dans un carré, d = arête · √2. Simplifie √"+2*k+" si possible.",
"Diagonale du cube : Pythagore dans le triangle formé d'une arête et d'une diagonale de face, "+M("D = \\text{arête} \\cdot \\sqrt{3}")+". Aire d'une face : "+M("("+a+"\\sqrt{"+k+"})^2 = "+a*a+" \\cdot "+k)+"."],
"a) "+M(a+"\\sqrt{"+k+"} \\cdot \\sqrt{2} = "+a+"\\sqrt{"+2*k+"}"+(RSIMP(a,2*k)!==a+"\\sqrt{"+2*k+"}"?" = "+RSIMP(a,2*k):""))+" cm. b) "+M(a+"\\sqrt{"+k+"} \\cdot \\sqrt{3} = "+a+"\\sqrt{"+3*k+"}"+(RSIMP(a,3*k)!==a+"\\sqrt{"+3*k+"}"?" = "+RSIMP(a,3*k):""))+" cm. c) "+M("6 \\cdot ("+a+"\\sqrt{"+k+"})^2 = 6 \\cdot "+a*a*k+" = "+6*a*a*k)+" cm².",
FIG.cube(a+"√"+k+" cm","diag")));
});
TAGALL("eqspec",[[/Programme/,"programme"]]);
ADDX("eqspec",
()=>{
let F,m,k;do{m=ri(8,15);k=pk([2,3,4]);F=5*ri(4,12);}while(F%k!==0);
const n=ri(3,10),sal=pk(["salle de sport","salle d'escalade","école de danse"]);
return CXP("tarifs",P("Une "+sal+" propose deux formules pour "+M("n")+" mois : formule A, "+M(F+" + "+k*m+"n")+" CHF ; formule B, "+M(k+"("+m+"n + "+F/ k+")")+" CHF.",
[["a) Prix de la formule A pour "+n+" mois (CHF)",F+k*m*n],["b) Prix de la formule B pour "+n+" mois (CHF)",F+k*m*n],["c) Pour combien de durées de 1 à 12 mois les deux formules coûtent-elles autant ?",12]],
["Développe la formule B, puis compare-la à la formule A.","Une égalité vraie pour tout n : toutes les durées conviennent."],
"a) "+M(F+" + "+k*m+" \\cdot "+n+" = "+(F+k*m*n))+" CHF. b) "+M(k+"("+m*n+" + "+F/ k+") = "+(F+k*m*n))+" CHF. c) "+M(k+"("+m+"n + "+F/ k+") = "+F+" + "+k*m+"n")+" pour tout n : les 12 durées."));
},
()=>{
let a,b,c,v;do{a=ri(2,9);b=ri(1,8);c=ri(5,30);v=ri(4,12);}while(c===2*(a+b)||a===b);
return CXP("perimetre",P("Un rectangle a pour côtés "+M("x + "+a)+" cm et "+M("x + "+b)+" cm. Tom affirme que son périmètre peut valoir "+M("4x + "+c)+" cm.",
[["a) Périmètre du rectangle pour "+M("x = "+v)+" (cm)",4*v+2*(a+b)],["b) Valeur de "+M("4x + "+c)+" pour "+M("x = "+v),4*v+c],["c) Combien de valeurs de x donnent "+M("P = 4x + "+c)+" ?",0]],
[M("P = 2(x + "+a+") + 2(x + "+b+")")+" : développe et réduis.","Résous "+M("4x + "+2*(a+b)+" = 4x + "+c)+" : que reste-t-il après avoir soustrait "+M("4x")+" ?"],
"a) "+M("P = 4x + "+2*(a+b))+", pour "+M("x = "+v)+" : "+M(4*v+2*(a+b))+" cm. b) "+M(4*v+c)+". c) "+M(2*(a+b)+" = "+c)+" est faux : aucune valeur, donc 0."));
});
TAGALL("tradalg",[[/impairs consécutifs/,"impairs"],[/laisse un reste/,"reste"]]);
ADDX("tradalg",()=>{
const n=ri(1,23),S=4*n+16,mo=pk(["mars","mai","octobre","décembre"]);
return CXP("calendrier",P("Sur la page de "+mo+" d'un calendrier (7 jours par ligne), on entoure un carré de quatre dates (2 × 2). Leur somme vaut "+M(S)+". On note "+M("n")+" la date en haut à gauche.",
[["a) Coefficient de \\(n\\) dans la somme des quatre dates",4],["b) Terme constant de cette somme",16],["c) Date en haut à gauche",n],["d) Produit des dates de la diagonale \\((n + 1)(n + 7)\\) moins produit de l'autre diagonale \\(n(n + 8)\\)",7]],
["Les quatre dates sont \\(n\\), \\(n + 1\\) (à droite), \\(n + 7\\) (en dessous) et \\(n + 8\\).","d) Développe les deux produits : les termes en \\(n^2\\) et en \\(n\\) s'éliminent."],
"a) et b) "+M("n + (n + 1) + (n + 7) + (n + 8) = 4n + 16")+". c) "+M("4n + 16 = "+S+" \\iff n = "+n)+". d) "+M("(n^2 + 8n + 7) - (n^2 + 8n) = 7")+", quel que soit le carré."));});
TAGALL("contrex",[[/premier/,"premiers"],[/multiple de/,"multiples"]]);
ADDX("contrex",()=>{
const N=ri(30,60);let c=0;for(let n=1;n<=N;n++){const v=2*n+1;let pr=v>1;for(let d=2;d*d<=v;d++)if(v%d===0)pr=false;if(!pr)c++;}
return CXP("impairs",P("Conjecture d'Hugo : « pour tout entier \\(n \\ge 1\\), \\(2n + 1\\) est un nombre premier ». Il l'a vérifiée pour \\(n = 1\\), 2 et 3.",
[["a) Plus petit contre-exemple "+M("n"),4],["b) Combien de contre-exemples pour "+M("n")+" de 1 à "+N+" ?",c],["c) Valeur de "+M("2n + 1")+" pour "+M("n = "+N),2*N+1]],
["Calcule \\(2n + 1\\) pour \\(n = 1\\), 2, 3, 4… et cherche un nombre qui n'est pas premier.","b) \\(2n + 1\\) parcourt les impairs de 3 à "+(2*N+1)+" : compte ceux qui ne sont pas premiers."],
"a) "+M("n = 4")+" : "+M("2 \\cdot 4 + 1 = 9 = 3 \\cdot 3")+" n'est pas premier. b) "+M(c)+" impairs non premiers entre 3 et "+M(2*N+1)+". c) "+M(2*N+1)+". Trois exemples ne prouvent rien ; un seul contre-exemple suffit à réfuter."));});
TAGALL("demoalg",[[/entiers consécutifs/,"consecutifs"],[/E = \(n/,"identite"]]);
ADDX("demoalg",()=>{
let a,b;do{a=ri(1,9);b=ri(1,9);}while(a===b);
const N=10*a+b,Rv=10*b+a;
return CXP("renverse",P("On écrit un nombre à deux chiffres "+M("\\overline{ab} = 10a + b")+" et son renversé "+M("\\overline{ba}")+". Exemple : "+M(N)+" et "+M(Rv)+".",
[["a) "+M(N+" + "+Rv),N+Rv],["b) Plus grand entier qui divise toujours "+M("\\overline{ab} + \\overline{ba}"),11],["c) "+M(Math.max(N,Rv)+" - "+Math.min(N,Rv)),Math.abs(N-Rv)],["d) Plus grand entier qui divise toujours la différence "+M("\\overline{ab} - \\overline{ba}"),9]],
["Écris la somme et la différence avec a et b, puis réduis.","(10a + b) + (10b + a) = 11a + 11b ; (10a + b) − (10b + a) = 9a − 9b."],
"a) "+M(N+Rv)+". b) "+M("11(a + b)")+" : 11. c) "+M(Math.abs(N-Rv))+". d) "+M("9(a - b)")+" : 9."));});
TAGALL("implication",[[/multiple de \d+, alors/,"multiples"],[/si n est pair/,"pair"]]);
ADDX("implication",()=>{
const N=ri(20,50);let c=0,e=0;for(let n=1;n<=N;n++){if(n%2===0)e++;if(n%4===2)c++;}
return CXP("carres",P("Pour n entier de 1 à "+N+", on étudie l'implication « si n² est un multiple de 4, alors n est un multiple de 4 ».",
[["a) Combien de "+M("n")+" de 1 à "+N+" ont un carré multiple de 4 ?",e],["b) Plus petit contre-exemple "+M("n > 0"),2],["c) Combien de contre-exemples de 1 à "+N+" ?",c]],
["(2k)² = 4k² : le carré d'un nombre pair est un multiple de 4 ; (2k + 1)² = 4k² + 4k + 1 ne l'est pas.","Contre-exemple : n² multiple de 4 mais n pas multiple de 4, c'est-à-dire n pair et pas multiple de 4."],
"a) Les "+M(e)+" nombres pairs. b) "+M("n = 2")+" : "+M("2^2 = 4")+", mais 2 n'est pas un multiple de 4. c) Les nombres 2, 6, 10… : "+M(c)+". L'implication est fausse ; sa réciproque est vraie."));});

ADD("recipaff","forfait",
()=>{
let L0,k,m1,m2,Lc;do{L0=ri(8,25);k=pk([0.5,1.5,2,2.5,3,4]);m1=ri(1,4);m2=m1+ri(2,5);Lc=L0+k*ri(1,12)+pk([0,0.5])*k;}while(Lc===L0+k*m1||Lc===L0+k*m2);
const l1=L0+k*m1,l2=L0+k*m2;
return CXP("ressort",P("Un ressort mesure "+M(D(l1))+" cm quand on y suspend "+M(m1)+" kg et "+M(D(l2))+" cm avec "+M(m2)+" kg (allongement proportionnel à la masse). On note "+M("f(m)")+" sa longueur (cm) pour une masse "+M("m")+" (kg).",
[["a) Longueur à vide (cm)",L0],["b) "+M("f^{-1}("+D(Lc)+")")+" : masse suspendue quand le ressort mesure "+D(Lc)+" cm (kg)",(Lc-L0)/ k],["c) Pente de la fonction réciproque "+M("f^{-1}")+" (fraction acceptée)",1/ k]],
["f(m) = L₀ + k · m : k = ("+T(l2)+" − "+T(l1)+") ÷ ("+m2+" − "+m1+").","f⁻¹ fait le chemin inverse : on soustrait L₀, puis on divise par k. Sa pente est 1 ÷ k."],
M("k = \\frac{"+D(l2)+" - "+D(l1)+"}{"+(m2-m1)+"} = "+D(k))+" cm/kg. a) "+M(D(l1)+" - "+D(k)+" \\cdot "+m1+" = "+L0)+" cm. b) "+M("f^{-1}(L) = \\frac{L - "+L0+"}{"+D(k)+"}")+", "+M("f^{-1}("+D(Lc)+") = "+D((Lc-L0)/ k))+" kg. c) "+M(fx(1/ k))+" kg/cm."));
},
()=>{
const k=pk([12,15,16,18,20,25]),t1=ri(3,9),Tc=pk([180,200,220,160]),T0=pk([18,20,22]);
return CXP("four",P("Un four préchauffe : sa température vaut "+M("f(t) = "+T0+" + "+k+"t")+" (°C, "+M("t")+" en minutes) jusqu'à la température choisie.",
[["a) Température du four après "+t1+" min (°C)",T0+k*t1],["b) "+M("f^{-1}("+Tc+")")+" : durée pour que le four atteigne "+Tc+" °C (min, au dixième)",r1((Tc-T0)/ k),0.1],["c) On écrit "+M("f^{-1}(x) = ax + b")+". Que vaut "+M("b")+" ? (fraction acceptée)",-T0/ k]],
["Remplace t par "+t1+".","\\(f^{-1}(x)\\) : résous "+M("x = "+T0+" + "+k+"t")+" en \\(t\\), soit "+M("t = \\frac{x - "+T0+"}{"+k+"} = \\frac{x}{"+k+"} - \\frac{"+T0+"}{"+k+"}")+"."],
"a) "+M(T0+" + "+k+" \\cdot "+t1+" = "+(T0+k*t1))+" °C. b) "+M("\\frac{"+Tc+" - "+T0+"}{"+k+"} "+eqa((Tc-T0)/ k,r1((Tc-T0)/ k))+D(r1((Tc-T0)/ k)))+" min. c) "+M("f^{-1}(x) = \\frac{x - "+T0+"}{"+k+"} = "+frac(1,k)+"x - "+frac(T0,k))+" : "+M("b = "+fx(-T0/ k))+"."));
});
TAGS("vecteurs","parallelogramme");
if(PROBX.vecteurs)PROBX.vecteurs.push(
()=>{
let F1,F2,Rr;do{F1=[10*ri(2,12),10*R.nz(-8,8)];F2=[10*R.nz(-10,10),10*ri(2,12)];Rr=[F1[0]+F2[0],F1[1]+F2[1]];}while(F1[0]*F2[0]+F1[1]*F2[1]===0||Rr[0]===0||Rr[1]===0);
const nR=Math.hypot(...Rr),ang=deg(Math.acos((F1[0]*F2[0]+F1[1]*F2[1])/(Math.hypot(...F1)*Math.hypot(...F2))));
return Object.assign(CXP("forces",P("Deux cordes tirent un anneau posé au sol avec les forces "+M("\\vec{F_1} = "+PT(F1))+" et "+M("\\vec{F_2} = "+PT(F2))+" (composantes en newtons).",
[["a) Composante horizontale de la force résultante "+M("\\vec{F_1} + \\vec{F_2}")+" (N)",Rr[0]],["b) Intensité (norme) de la résultante (N, au dixième)",r1(nR),0.1],["c) Angle entre les deux cordes (°, au dixième)",r1(ang),0.1]],
["Résultante : on additionne les composantes. Norme : \\(\\sqrt{x^2 + y^2}\\).","Angle : \\(\\cos\\alpha = \\dfrac{\\vec{F_1} \\cdot \\vec{F_2}}{\\|\\vec{F_1}\\| \\cdot \\|\\vec{F_2}\\|}\\), avec le produit scalaire \\(x_1x_2 + y_1y_2\\)."],
"a) "+M(F1[0]+" + "+pr(F2[0])+" = "+Rr[0])+" N. b) "+M("\\sqrt{"+Rr[0]+"^2 + "+pr(Rr[1])+"^2} \\approx "+D(r1(nR)))+" N. c) "+M("\\cos\\alpha = \\frac{"+(F1[0]*F2[0]+F1[1]*F2[1])+"}{\\sqrt{"+(F1[0]**2+F1[1]**2)+"} \\cdot \\sqrt{"+(F2[0]**2+F2[1]**2)+"}}")+", "+M("\\alpha \\approx "+D(r1(ang))+"°")+".")),{co:[13,14,15]});
},
()=>{
let u,v,k;do{u=[R.nz(-6,6),R.nz(-6,6)];v=[R.nz(-8,8),R.nz(-8,8)];k=pk([2,3]);}while(u[0]*v[1]-u[1]*v[0]===0||u[0]+v[0]+k*u[0]===0||u[1]+v[1]+k*u[1]===0);
const E=[(1+k)*u[0]+v[0],(1+k)*u[1]+v[1]],dist=Math.hypot(...E),tot=(1+k)*Math.hypot(...u)+Math.hypot(...v);
return Object.assign(CXP("drone",P("Un drone part du point "+M("O(0 \\,;\\, 0)")+" (unité : 10 m). Il se déplace selon "+M("\\vec{u} = "+PT(u))+", puis selon "+M("\\vec{v} = "+PT(v))+", puis selon "+M(k+"\\vec{u}")+".",
[["a) Coordonnées du point d'arrivée (« x ; y »)",PAIR(E[0],E[1])],["b) Distance entre le départ et l'arrivée (unités, au dixième)",r1(dist),0.1],["c) Longueur totale du trajet (unités, au dixième)",r1(tot),0.1]],
["Arrivée : O + u + v + "+k+"u = "+(1+k)+"u + v (on additionne les composantes).","c) Additionne les normes des trois déplacements : ‖u‖ + ‖v‖ + "+k+"‖u‖."],
"a) "+M((1+k)+"\\vec{u} + \\vec{v} = "+PT(E))+". b) "+M("\\sqrt{"+E[0]**2+" + "+E[1]**2+"} \\approx "+D(r1(dist)))+". c) "+M((1+k)+"\\sqrt{"+(u[0]**2+u[1]**2)+"} + \\sqrt{"+(v[0]**2+v[1]**2)+"} \\approx "+D(r1(tot)))+".")),{co:[13,14,15]});
});

for(const id of["recipaff","vecteurs"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}
})();

