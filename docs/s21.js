
indicesForme("sys2",{
"verif":"Remplace x et y par chaque couple dans les DEUX équations : un seul couple les vérifie toutes les deux.",
"verif-oui-non":"Remplace x et y par le couple dans chaque équation, une à la fois.",
"subst-x":"x est déjà isolé : remplace-le dans l'autre équation pour trouver y.",
"addition":"Additionne les deux équations membre à membre : une inconnue disparaît.",
"lecture-graphe":"La solution est le point où les deux droites se coupent : lis ses coordonnées.",
"verif-frac":"Remplace x et y par chaque couple dans les deux équations ; attention à l'ordre (x ; y).",
"fraction":"Choisis l'inconnue à éliminer, puis multiplie chaque équation pour que ses coefficients soient opposés.",
"verif-param":"Remplace x et y par le couple dans chaque équation : il reste une équation en a et une en m.",
"ordonner":"Écris d'abord chaque équation sous la forme ax + by = c (les inconnues à gauche).",
"special":"Compare les deux équations : l'une est-elle un multiple de l'autre ?",
"combin":"Choisis l'inconnue à éliminer, puis multiplie chaque équation pour que ses coefficients soient opposés.",
"couple-complet":"Remplace y par sa valeur dans une équation pour trouver x, puis vérifie dans l'autre.",
"piscine":"Appelle a et e les deux prix et écris une équation par phrase.",
"subst":"y est déjà isolé : remplace-le dans l'autre équation pour trouver x.",
"subst-isoler":"Isole d'abord l'inconnue qui n'a pas de coefficient, puis remplace-la dans l'autre équation.",
"erreur":"En additionnant deux équations, on additionne aussi les membres de droite.",
"cinema":"Appelle a et e les deux prix et écris une équation par phrase.",
"verif-param2":"Une des équations ne contient qu'une inconnue après avoir remplacé x : commence par elle.",
"abonnement":"Appelle a l'abonnement et s le prix d'une séance ; écris une équation par personne.",
"fracsys":"Multiplie chaque équation par le dénominateur commun de ses fractions pour les enlever.",
"verif-contexte":"Remplace les prix affirmés dans les deux situations et vérifie les montants.",
"droite":"Remplace x et y par les coordonnées de chaque point dans y = ax + b : deux équations en a et b.",
},{des:11});
indicesForme("sysprob",{
"tirelire":(q)=>/begin\{cases\}/.test(q.q)?"Le système est donné : élimine une inconnue (par exemple, multiplie la première équation pour faire disparaître x).":"Appelle x et y les nombres de pièces de chaque sorte : une équation pour le nombre de pièces, une pour la somme.",
"ages":(q)=>/begin\{cases\}/.test(q.q)?"Le système est donné : remplace y par son expression dans la première équation.":"Appelle x et y les deux âges : une équation pour la somme, une pour l'écart.",
"rectangle":(q)=>/begin\{cases\}/.test(q.q)?"Le système est donné : la deuxième équation donne L avec ℓ ; remplace-le dans la première.":"Appelle L la longueur et ℓ la largeur : une équation pour le périmètre, une pour l'écart.",
"somme-diff":(q)=>/begin\{cases\}/.test(q.q)?"Le système est donné : additionne les deux équations pour éliminer y.":"Appelle x et y les deux nombres : une équation pour la somme, une pour la différence.",
"nombres":"Appelle x et y les deux nombres et écris une équation par phrase.",
"melange":"Une équation pour la masse totale, une pour le prix total.",
"fete":"Une équation pour le nombre de boissons, une pour la somme dépensée.",
"billets":"Une équation pour le nombre de billets, une pour le montant total.",
"iso-perim":"Appelle c le côté égal et b la base : une équation pour le périmètre, une pour l'écart entre eux.",
"chiffres":"Appelle \\(d\\) le chiffre des dizaines et \\(u\\) celui des unités : le nombre vaut \\(10d + u\\), et le nombre permuté \\(10u + d\\).",
"ages-futur":"Une équation pour aujourd'hui, une pour le futur : chacun aura alors le même nombre d'années de plus.",
"trains":"Les distances parcourues par les deux trains s'additionnent pour faire la distance totale au moment du croisement.",
"echange":"Appelle p et c les deux prix : une équation par commande ; la deuxième coûte la somme rendue de moins que la première.",
"concentration":"Une équation pour le volume total, une pour la quantité de sucre (pourcentage fois volume).",
"courant":"En descendant, les vitesses du bateau et du courant s'additionnent ; en remontant, elles se soustraient.",
"poches":"Une équation pour l'écart entre les deux sommes, une pour la situation après le don (les deux sommes changent).",
"trad-tirelire":"Traduis chaque phrase : une équation pour le nombre de pièces, une pour la somme d'argent.",
"trad-cinema":"Traduis chaque achat : le nombre de billets adulte va devant le prix adulte.",
"trad-ages":"Traduis chaque phrase : une équation pour la somme des âges, une pour l'écart. Qui est le plus âgé ?",
"trad-rectangle":"Traduis chaque phrase : le périmètre compte combien de longueurs et de largeurs ?",
},{des:11});







(function(){
if(typeof EQ1C==="undefined"||typeof SYS1C==="undefined")return;
const{Qv,Qs,GSet,TV,TS,L,P,sgn,tn}=EQ1C,{QP,QT,GP,GT,GN,TP,TT,sys,lhs,fT,pairT}=SYS1C;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],nz=(a,b)=>{let v;do v=R.int(a,b);while(v===0);return v;};
const G=(a,b)=>(b?G(b,a%b):Math.abs(a)),lcm=(a,b)=>(a*b)/ G(a,b);
const isI=(v)=>Math.abs(v-Math.round(v))<1e-9;
const den=(v)=>{for(let d=1;d<=60;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return d;return 0;};
const simple=(v,D=9,N=40)=>{const d=den(v);return d>=1&&d<=D&&Math.abs(v*d)<=N;};
const fr=(v)=>simple(v)&&!isI(v);
const ASK=" Donne toutes les solutions, séparées par « ; » (valeurs exactes).",EX=" (valeur exacte).";

const INV=(a,b)=>"Fraction à l'envers : pour isoler "+M("x")+" dans « "+M("a \\cdot x = b")+" », on divise "+M("b")+" par le coefficient "+M("a")+" de "+M("x")+", pas "+M("a")+" par "+M("b")+".";
const inv=(v)=>1/ v,invS=(vs)=>vs.map((v)=>(isI(v)||v===0?v:1/ v));
const T=(f)=>()=>{for(let t=0;t<60;t++){const q=f();if(q){q.co=[11,12];return q;}}return null;};
const xs=(m,n)=>M(L(m,0)+" = "+n);


const EQ1={
1:[()=>{const a=pk([2,3,4,5,6,7,8,9,-2,-3,-4,-5]),b=nz(-12,12),n=nz(-30,30),c=b+n,s=n/ a;if(!fr(s))return null;
return Qv("Résous : "+M(L(a,b)+" = "+c)+EX,s,"On "+(b>0?"soustrait "+b:"ajoute "+-b)+" des deux côtés : "+xs(a,n)+", puis on divise par "+M(P(a))+" : "+M("x = "+frac(n,a))+".",
{ctx:"frac-direct",guide:[GS("Isole le terme en "+M("x")+" : "+M(L(a,0)+" = \\ ?"),n,xs(a,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,a))+".")],
traps:[TV(inv(s),INV(a,n)),TV((c+b)/ a,"Pour enlever "+M(b)+", on "+(b>0?"soustrait "+b:"ajoute "+-b)+" des <b>deux</b> côtés.")]});},
()=>{const a=R.int(2,9),k=R.int(3,20),n=nz(-30,30),c=k+n,s=-n/ a;if(!fr(s))return null;
return Qv("Résous : "+M(k+" - "+a+"x = "+c)+EX,s,M("-"+a+"x = "+c+" - "+k+" = "+n)+", donc "+M("x = "+frac(n,-a))+".",
{ctx:"frac-negatif",guide:[GS("Isole le terme en "+M("x")+" : "+M("-"+a+"x = \\ ?"),n,M("-"+a+"x = "+n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,-a))+".")],
traps:[TV(inv(s),INV(-a,n)),TV(n/ a,"Le coefficient de "+M("x")+" est "+M("-"+a)+" : on divise par "+M("-"+a)+", avec son signe.")]});}],
2:[()=>{const a=R.int(2,9),c=R.int(1,9),b=nz(-12,12),d=nz(-12,12),m=a-c,n=d-b,s=n/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M(L(a,b)+" = "+L(c,d))+EX,s,"Les "+M("x")+" d'un côté, les nombres de l'autre : "+xs(m,n)+", donc "+M("x = "+frac(n,m))+".",
{ctx:"frac-deuxcotes",guide:[GS("Regroupe les "+M("x")+" à gauche, les nombres à droite. Coefficient de "+M("x")+" ?",m,xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((d+b)/ m,"Le nombre "+M(b)+" change de membre : on "+(b>0?"soustrait "+b:"ajoute "+-b)+" des deux côtés."),TV(n/(a+c),"Pour regrouper les "+M("x")+", on <b>soustrait</b> "+M(L(c,0))+" des deux côtés.")]});},
()=>{const a=R.int(2,7),c=nz(-6,9),b=nz(-8,8),d=nz(-15,15),m=a-c,n=d-a*b,s=n/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M(a+"("+L(1,b)+") = "+L(c,d))+EX,s,"On développe : "+M(L(a,a*b)+" = "+L(c,d))+", donc "+xs(m,n)+" et "+M("x = "+frac(n,m))+".",
{ctx:"frac-paren",guide:[GS("Développe le membre de gauche. Terme constant ?",a*b,M(a+"("+L(1,b)+") = "+L(a,a*b))+"."),GS("Regroupe : coefficient de "+M("x")+" ?",m,xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((d-b)/ m,"Tu n'as multiplié que le premier terme : on multiplie <b>chaque</b> terme de la parenthèse.")]});}],
3:[()=>{const a=R.int(2,6),c=R.int(2,6),e=nz(-5,5),b=nz(-7,7),d=nz(-7,7),f=nz(-20,20),m=a-c-e,n=f-a*b-c*d,s=n/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M(a+"("+L(1,b)+") - "+c+"("+L(1,-d)+") = "+L(e,f))+EX,s,"On développe : "+M(L(a,a*b)+" - "+c+"x + "+c*d+" = "+L(e,f))+", donc "+xs(m,n)+" et "+M("x = "+frac(n,m))+".",
{ctx:"frac-paren2",guide:[GS("Développe le membre de gauche. Terme constant ?",a*b+c*d,M(a*b+sgn(c*d)+" = "+(a*b+c*d))+" : "+M("-"+c+" \\cdot ("+-d+") = "+c*d)+"."),GS("Regroupe : coefficient de "+M("x")+" ?",m,xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((f-a*b+c*d)/ m,"Le « − » devant "+M(c+"("+L(1,-d)+")")+" change les deux signes : "+M("-"+c+" \\cdot ("+-d+") = "+c*d)+".")]});},
()=>{const a=R.int(1,7),b=R.int(1,7),c=nz(-30,30),m=2*(a+b),n=c-a*a+b*b,s=n/ m;if(!fr(s))return null;
return Qv("Résous : "+M("("+L(1,a)+")^2 - ("+L(1,-b)+")^2 = "+c)+EX,s,M("("+L(1,a)+")^2 = "+poly([1,2*a,a*a]))+" et "+M("("+L(1,-b)+")^2 = "+poly([1,-2*b,b*b]))+" : les "+M("x^2")+" s'éliminent, "+xs(m,n)+", donc "+M("x = "+frac(n,m))+".",
{ctx:"frac-identites",guide:[GS("Développe les deux carrés et réduis : coefficient de "+M("x")+" ?",m,M(L(m,a*a-b*b)+" = "+c)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((c-a*a-b*b)/ m,"Le « − » devant le 2e carré change tous les signes de son développement : "+M("-"+"("+poly([1,-2*b,b*b])+")")+".")]});}],
};

const EQF={
1:[()=>{const a=R.int(2,9),b=R.int(2,9),c=nz(-9,9),s=(b*c)/ a;if(G(a,b)!==1||!fr(s))return null;
return Qv("Résous : "+M("\\frac{"+a+"x}{"+b+"} = "+c)+EX,s,"On multiplie par "+b+" : "+xs(a,b*c)+", donc "+M("x = "+frac(b*c,a))+".",
{ctx:"frac-coef",guide:[GS("Multiplie les deux membres par "+b+" : "+M(L(a,0)+" = \\ ?"),b*c,xs(a,b*c)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(b*c,a))+".")],
traps:[TV(inv(s),INV(a,b*c)),TV((a*c)/ b,"Pour défaire « divisé par "+b+" », on multiplie par "+b+" ; puis on divise par "+a+".")]});},
()=>{const[a,b]=pk([[2,3],[2,5],[3,4],[2,7],[3,5],[4,5],[3,2],[5,2]]),c=nz(-6,6),Lc=lcm(a,b),m=Lc/ a+Lc/ b,s=(Lc*c)/ m;if(!fr(s))return null;
return Qv("Résous : "+M("\\frac{x}{"+a+"} + \\frac{x}{"+b+"} = "+c)+EX,s,"On multiplie par "+Lc+" : "+M(Lc/ a+"x + "+Lc/ b+"x = "+Lc*c)+", donc "+xs(m,Lc*c)+" et "+M("x = "+frac(Lc*c,m))+".",
{ctx:"frac-somme",guide:[GS("Multiplie chaque terme par le plus petit dénominateur commun et réduis : coefficient de "+M("x")+" ?",m,M(Lc/ a+"x + "+Lc/ b+"x = "+Lc*c)+", soit "+xs(m,Lc*c)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(Lc*c,m))+".")],
traps:[TV(inv(s),INV(m,Lc*c)),TV(c*(a+b),"On n'additionne pas les dénominateurs : "+M("\\frac{x}{"+a+"} + \\frac{x}{"+b+"} \\neq \\frac{x}{"+(a+b)+"}")+".")]});}],
2:[()=>{const b=R.int(2,7),d=R.int(2,7),a=nz(-8,8),c=nz(-8,8),m=d-b,n=b*c-d*a,s=n/ m;if(!m||G(b,d)===Math.min(b,d)||!fr(s))return null;
return Qv("Résous : "+M("\\frac{"+L(1,a)+"}{"+b+"} = \\frac{"+L(1,c)+"}{"+d+"}")+EX,s,"Produit en croix : "+M(d+"("+L(1,a)+") = "+b+"("+L(1,c)+")")+", soit "+M(L(d,d*a)+" = "+L(b,b*c))+", donc "+xs(m,n)+" et "+M("x = "+frac(n,m))+".",
{ctx:"frac-croix",guide:[GS("Produit en croix puis regroupe les "+M("x")+" à gauche : coefficient de "+M("x")+" ?",m,M(d+"("+L(1,a)+") = "+b+"("+L(1,c)+")")+" donne "+xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((d*c-b*a)/(b-d),"Produit en croix : le dénominateur de droite multiplie le numérateur de gauche, "+M(d+"("+L(1,a)+")")+".")]});},
()=>{const[a,c]=pk([[2,3],[3,2],[2,5],[4,3],[3,4],[5,2],[6,4],[4,6]]),b=nz(-7,7),d=nz(-5,5),Lc=lcm(a,c),p=Lc/ a,r=Lc/ c,m=p-r,n=Lc*d+r*b,s=n/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M("\\frac{x}{"+a+"} - \\frac{"+L(1,b)+"}{"+c+"} = "+d)+EX,s,"On multiplie par "+Lc+" : "+M(L(p,0)+" - "+r+"("+L(1,b)+") = "+Lc*d)+", soit "+M(L(p-r,-r*b)+" = "+Lc*d)+", donc "+M("x = "+frac(n,m))+".",
{ctx:"frac-moins",guide:[GS("Multiplie chaque terme par "+Lc+" et développe. Terme constant du membre de gauche ?",-r*b,M("-"+r+"("+L(1,b)+") = "+L(-r,-r*b))+" : le « − » porte sur tout le numérateur."),GS("Coefficient de "+M("x")+" ?",m,xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((Lc*d-r*b)/ m,"Le « − » devant la fraction porte sur <b>tout</b> le numérateur : tu n'as changé le signe que du premier terme.")]});}],
3:[()=>{const[c,f]=pk([[2,3],[3,4],[2,5],[4,6],[3,5],[6,4],[4,3]]),a=R.int(1,5),b=nz(-7,7),d=R.int(1,5),e=nz(-7,7),g=nz(-4,4),Lc=lcm(c,f),p=Lc/ c,r=Lc/ f,m=p*a-r*d,n=Lc*g-p*b-r*e,s=n/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M("\\frac{"+L(a,b)+"}{"+c+"} - \\frac{"+L(d,-e)+"}{"+f+"} = "+g)+EX,s,"On multiplie par "+Lc+" : "+M(p+"("+L(a,b)+") - "+r+"("+L(d,-e)+") = "+Lc*g)+", soit "+M(L(m,p*b+r*e)+" = "+Lc*g)+", donc "+M("x = "+frac(n,m))+".",
{ctx:"frac-deuxnum",guide:[GS("Multiplie chaque terme par le dénominateur commun et développe. Terme constant du membre de gauche ?",p*b+r*e,M(p*b+sgn(r*e)+" = "+(p*b+r*e))+" : "+M("-"+r+" \\cdot ("+-e+") = "+r*e)+"."),GS("Coefficient de "+M("x")+" ?",m,xs(m,n)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(n,m))+".")],
traps:[TV(inv(s),INV(m,n)),TV((Lc*g-p*b+r*e)/ m,"Le « − » devant la 2e fraction porte sur tout son numérateur : tu n'as changé le signe que du premier terme.")]});},
()=>{const[a,b,c]=pk([[2,3,4],[2,3,6],[3,4,6],[2,5,10],[2,4,5],[3,4,12],[4,6,3]]),d=nz(-5,5),Lc=lcm(lcm(a,b),c),m=Lc/ a+Lc/ b-Lc/ c,s=(Lc*d)/ m;if(!m||!fr(s))return null;
return Qv("Résous : "+M("\\frac{x}{"+a+"} + \\frac{x}{"+b+"} - \\frac{x}{"+c+"} = "+d)+EX,s,"On multiplie par "+Lc+" : "+M(Lc/ a+"x + "+Lc/ b+"x - "+Lc/ c+"x = "+Lc*d)+", donc "+xs(m,Lc*d)+" et "+M("x = "+frac(Lc*d,m))+".",
{ctx:"frac-trois",guide:[GS("Plus petit dénominateur commun ?",Lc,M(Lc)+"."),GS("Coefficient de "+M("x")+" après réduction ?",m,xs(m,Lc*d)+"."),GS(M("x")+" = ? (fraction irréductible)",s,M("x = "+frac(Lc*d,m))+".")],
traps:[TV(inv(s),INV(m,Lc*d)),TV((Lc*d)/(Lc/ a+Lc/ b+Lc/ c),"Attention au signe devant "+M("\\frac{x}{"+c+"}")+" : on soustrait.")]});}],
};

const S1=(v)=>M("x = "+tn(v));
const EQ2={
1:[()=>{const a=R.int(2,5),b=nz(-9,9),c=nz(-9,9),r=-b/ a;if(G(a,b)!==1||!fr(r)||Math.abs(r+c)<1e-9)return null;
return Qs("Résous : "+M("("+L(a,b)+")("+L(1,c)+") = 0")+"."+ASK,[r,-c],"Un produit est nul si l'un des facteurs est nul : "+M(L(a,b)+" = 0")+" donne "+S1(r)+" ; "+M(L(1,c)+" = 0")+" donne "+S1(-c)+".",
{ctx:"frac-produit",guide:[GS("Premier facteur nul : "+M(L(a,b)+" = 0")+". "+M("x")+" = ?",r,S1(r)+"."),GSet("Toutes les solutions ?",[r,-c],M(tn(r)+" \\,;\\, "+tn(-c))+".")],
traps:[TS([inv(r),-c],INV(a,-b)),TS([-r,c],"Signes : "+M(L(1,c)+" = 0")+" donne "+S1(-c)+"."),TS([-b,-c],"Il faut encore diviser par "+a+" : "+M(L(a,0)+" = "+-b)+".")]});},
()=>{const a=R.int(2,9),b=nz(-15,15),r=b/ a;if(!fr(r))return null;
return Qs("Résous : "+M("x("+L(a,-b)+") = 0")+"."+ASK,[0,r],M("x = 0")+" ou "+M(L(a,-b)+" = 0")+", soit "+S1(r)+".",
{ctx:"frac-xfacteur",guide:[GS("Le facteur "+M(L(a,-b))+" est nul pour "+M("x")+" = ?",r,S1(r)+"."),GSet("Toutes les solutions ?",[0,r],M("0 \\,;\\, "+tn(r))+".")],
traps:[TS([r],"N'oublie pas le facteur "+M("x")+" : "+M("x = 0")+" est aussi solution."),TS([0,inv(r)],INV(a,b))]});}],
2:[()=>{const a=R.int(2,5),b=nz(-9,9),c=R.int(2,5),d=nz(-9,9),e=nz(-6,6),r1=-b/ a,r2=-d/ c,sol=[r1,r2,-e];if(G(a,b)!==1||G(c,d)!==1||!fr(r1)||!simple(r2)||new Set(sol.map((v)=>v.toFixed(6))).size<3)return null;
return Qs("Résous : "+M("("+L(a,b)+")("+L(c,d)+")("+L(1,e)+") = 0")+"."+ASK,sol,"Chaque facteur peut être nul : "+sol.map(S1).join(", ")+".",
{ctx:"frac-trois",guide:[GS("Premier facteur nul : "+M("x")+" = ?",r1,S1(r1)+"."),GS("Deuxième facteur nul : "+M("x")+" = ?",r2,S1(r2)+"."),GSet("Toutes les solutions ?",sol,M(sol.map(tn).join(" \\,;\\, "))+".")],
traps:[TS(invS(sol),INV(a,-b)),TS([r1,r2],"Il y a trois facteurs, donc trois solutions.")]});},
()=>{const a=R.int(2,7),b=nz(-9,9),c=nz(-9,9),r=(c-b)/ a;if(!fr(r))return null;
return Qs("Résous : "+M("x("+L(a,b)+") = "+L(c,0))+"."+ASK,[0,r],"On ramène à 0 : "+M(poly([a,b-c,0])+" = 0")+", soit "+M("x("+L(a,b-c)+") = 0")+" : "+M("x = 0")+" ou "+S1(r)+".",
{ctx:"frac-ramener",guide:[GS("Ramène à « … = 0 » et mets "+M("x")+" en évidence : "+M("x("+a+"x + \\,?\\,) = 0"),b-c,M("x("+L(a,b-c)+") = 0")+"."),GSet("Toutes les solutions ?",[0,r],M("0 \\,;\\, "+tn(r))+".")],
traps:[TS([r],"Ne divise jamais par "+M("x")+" : tu perds la solution "+M("x = 0")+"."),TS([0,-b/ a],"Le produit n'est nul qu'avec 0 de l'autre côté : ramène d'abord à « … = 0 »."),TS([0,inv(r)],INV(a,c-b))]});}],
3:[()=>{const a=R.int(2,5),b=nz(-9,9),c=nz(-8,8),d=pk([2,3,-1,-2,4]),e=nz(-8,8),r1=-b/ a,r2=(e-c)/(1-d);if(!fr(r1)||!simple(r2)||Math.abs(r1-r2)<1e-9||c===e)return null;
return Qs("Résous : "+M("("+L(a,b)+")("+L(1,c)+") = ("+L(a,b)+")("+L(d,e)+")")+"."+ASK,[r1,r2],"On ramène à 0 et on met "+M("("+L(a,b)+")")+" en évidence : "+M("("+L(a,b)+")("+L(1-d,c-e)+") = 0")+", d'où "+S1(r1)+" ou "+S1(r2)+".",
{ctx:"frac-facteurcommun",guide:[GS("Ramène à 0 et mets le facteur commun en évidence : "+M("("+L(a,b)+")(\\,?\\,x "+(c-e<0?"- "+(e-c):"+ "+(c-e))+") = 0")+". Coefficient manquant ?",1-d,M("("+L(1,c)+") - ("+L(d,e)+") = "+L(1-d,c-e))+"."),GSet("Toutes les solutions ?",[r1,r2],M(tn(r1)+" \\,;\\, "+tn(r2))+".")],
traps:[TS([r2],"Ne simplifie pas par "+M("("+L(a,b)+")")+" : il peut être nul, et tu perds une solution (celle qui l'annule)."),TS(invS([r1,r2]),INV(a,-b))]});},
()=>{const a=R.int(2,5),b=nz(-7,7),c=nz(-9,9),r1=-b/ a,r2=(c-b)/ a;if(!fr(r1)||!simple(r2)||c===0)return null;
return Qs("Résous : "+M("("+L(a,b)+")^2 = "+c+"("+L(a,b)+")")+"."+ASK,[r1,r2],M("("+L(a,b)+")("+L(a,b-c)+") = 0")+" : "+S1(r1)+" ou "+S1(r2)+".",
{ctx:"frac-carrefacteur",guide:[GS("Ramène à 0 et mets "+M("("+L(a,b)+")")+" en évidence : "+M("("+L(a,b)+")("+a+"x + \\,?\\,) = 0"),b-c,M("("+L(a,b)+")("+L(a,b-c)+") = 0")+"."),GSet("Toutes les solutions ?",[r1,r2],M(tn(r1)+" \\,;\\, "+tn(r2))+".")],
traps:[TS([r2],"Ne simplifie pas par "+M("("+L(a,b)+")")+" : il peut être nul, et tu perds une solution (celle qui l'annule)."),TS(invS([r1,r2]),INV(a,-b))]});}],
};

const EQ2F={
1:[()=>{const q=R.int(2,7),p=R.int(1,9),r=p/ q;if(G(p,q)!==1||!fr(r))return null;
return Qs("Résous : "+M(q*q+"x^2 - "+p*p+" = 0")+"."+ASK,[-r,r],M("x^2 = "+frac(p*p,q*q))+", donc "+M("x = \\pm "+frac(p,q))+" (ou "+M("("+L(q,-p)+")("+L(q,p)+") = 0")+").",
{ctx:"frac-carre",guide:[GS(M("x^2")+" = ?",(p*p)/(q*q),M("x^2 = "+frac(p*p,q*q))+"."),GSet("Toutes les solutions ?",[-r,r],M("\\pm "+frac(p,q))+".")],
traps:[TS([-1/ r,1/ r],INV(q,p)),TS([r],"Un carré égal à un nombre positif : deux solutions, "+M("\\pm "+frac(p,q))+"."),TS([-(p*p)/(q*q),(p*p)/(q*q)],"Il manque la racine carrée : "+M("x^2 = "+frac(p*p,q*q))+" donne "+M("x = \\pm "+frac(p,q))+".")]});},
()=>{const a=R.int(2,9),b=nz(-20,20),r=b/ a;if(!fr(r))return null;
return Qs("Résous : "+M(a+"x^2 = "+L(b,0))+"."+ASK,[0,r],"On ramène à 0 et on met "+M("x")+" en évidence : "+M("x("+L(a,-b)+") = 0")+", d'où "+M("x = 0")+" ou "+S1(r)+".",
{ctx:"frac-evidence",guide:[GS("Ramène à 0 et mets "+M("x")+" en évidence : "+M("x("+a+"x + \\,?\\,) = 0"),-b,M("x("+L(a,-b)+") = 0")+"."),GSet("Toutes les solutions ?",[0,r],M("0 \\,;\\, "+tn(r))+".")],
traps:[TS([r],"Ne divise jamais par "+M("x")+" : tu perds la solution "+M("x = 0")+"."),TS([0,inv(r)],INV(a,b))]});}],
2:[()=>{const p=pk([2,3,5]),q=nz(-9,9),r=nz(-6,6),r1=-q/ p,b=p*r+q,c=q*r;if(!fr(r1)||!b||Math.abs(r1+r)<1e-9)return null;
const D=b*b-4*p*c;
return Qs("Résous : "+M(poly([p,b,c])+" = 0")+"."+ASK,[r1,-r],M(poly([p,b,c])+" = ("+L(p,q)+")("+L(1,r)+")")+" (ou "+M("\\Delta = "+D)+") : "+S1(r1)+" ou "+S1(-r)+".",
{ctx:"frac-trinome",guide:[GS("Une méthode au choix (factorisation ou discriminant). "+M("\\Delta = b^2 - 4ac")+" = ?",D,M("\\Delta = "+D+" = "+Math.round(Math.sqrt(D))+"^2")+" : les solutions sont rationnelles."),GSet("Toutes les solutions ?",[r1,-r],M(tn(r1)+" \\,;\\, "+tn(-r))+".")],
traps:[TS([inv(r1),-r],INV(p,-q)),TS([-r1,r],"Tu t'es trompé de signe : un facteur « \\(x + a\\) » s'annule pour l'opposé de \\(a\\).")]});},
()=>{const a=R.int(2,5),b=nz(-7,7),c=R.int(1,9),r1=(c-b)/ a,r2=(-c-b)/ a;if(G(a,b)!==1||(!fr(r1)&&!fr(r2)))return null;if(!simple(r1)||!simple(r2))return null;
return Qs("Résous : "+M("("+L(a,b)+")^2 = "+c*c)+"."+ASK,[r1,r2],M(L(a,b)+" = "+c)+" ou "+M(L(a,b)+" = -"+c)+" : "+S1(r1)+" ou "+S1(r2)+".",
{ctx:"frac-carreegal",guide:[GS("Un carré vaut "+c*c+" : "+M(L(a,b))+" vaut "+c+" ou ? (l'autre valeur)",-c,M(L(a,b)+" = \\pm "+c)+"."),GSet("Toutes les solutions ?",[r1,r2],M(tn(r1)+" \\,;\\, "+tn(r2))+".")],
traps:[TS([r1],"Tu as oublié le cas négatif : un carré égal à "+c*c+" donne deux valeurs possibles pour la base."),TS(invS([r1,r2]),INV(a,c-b))]});}],
3:[()=>{const a=R.int(2,6),b=nz(-8,8),c=R.int(1,5),d=nz(-8,8),r1=(d-b)/(a-c),r2=-(b+d)/(a+c);if(a===c||G(a,b)!==1||G(c,d)!==1||!simple(r1)||!simple(r2)||(!fr(r1)&&!fr(r2))||Math.abs(r1-r2)<1e-9)return null;
return Qs("Résous : "+M("("+L(a,b)+")^2 = ("+L(c,d)+")^2")+"."+ASK,[r1,r2],M("A^2 = B^2")+" donne "+M("A = B")+" ou "+M("A = -B")+" : "+M(L(a,b)+" = "+L(c,d))+" donne "+S1(r1)+" ; "+M(L(a,b)+" = "+L(-c,-d))+" donne "+S1(r2)+".",
{ctx:"frac-carresegaux",guide:[GS("Cas "+M("A = B")+" : "+M("x")+" = ?",r1,S1(r1)+"."),GS("Cas "+M("A = -B")+" : "+M("x")+" = ?",r2,S1(r2)+"."),GSet("Toutes les solutions ?",[r1,r2],M(tn(r1)+" \\,;\\, "+tn(r2))+".")],
traps:[TS([r1],M("A^2 = B^2")+" donne "+M("A = B")+" <b>ou</b> "+M("A = -B")+" : il manque une solution."),TS(invS([r1,r2]),"Fraction à l'envers : on divise par le coefficient de "+M("x")+".")]});},
()=>{const p=pk([2,3,4,5]),q=nz(-9,9),r=nz(-6,6),v=nz(-6,6),w=nz(-12,12),r1=-q/ p,u=p*r+q+v,k=q*r+w;if(!fr(r1)||Math.abs(r1+r)<1e-9)return null;
return Qs("Résous : "+M(poly([p,u,k])+" = "+L(v,w))+"."+ASK,[r1,-r],"On ramène à 0 : "+M(poly([p,u-v,k-w])+" = 0")+", soit "+M("("+L(p,q)+")("+L(1,r)+") = 0")+" : "+S1(r1)+" ou "+S1(-r)+".",
{ctx:"frac-ramener",guide:[GS("Ramène à « … = 0 ». Coefficient de "+M("x")+" ?",u-v,M(poly([p,u-v,k-w])+" = 0")+"."),GSet("Toutes les solutions ?",[r1,-r],M(tn(r1)+" \\,;\\, "+tn(-r))+".")],
traps:[TS([inv(r1),-r],INV(p,-q)),TS([-r1,r],"Vérifie les signes : remplace chaque solution dans l'équation.")]});}],
};

const PAIRF=" Réponds « x ; y » (fractions acceptées).";
const S2=(lv)=>()=>{const R6=lv===1?5:lv===2?6:8;let a=nz(-R6,R6),b=lv===1?1:nz(-R6,R6),c=nz(-R6,R6),e=lv===1?pk([1,-1]):nz(-R6,R6);
const D=a*e-b*c,r1=nz(-20,20),r2=nz(-20,20);if(!D)return null;const x=(r1*e-r2*b)/ D,y=(a*r2-c*r1)/ D;
if(!simple(x)||!simple(y)||(isI(x)&&isI(y))||x===0||y===0)return null;
const tm=(k,v,first)=>(first?(k<0?"-":""):k<0?" - ":" + ")+(Math.abs(k)===1?"":Math.abs(k))+v;
const rows=lv===3?[tm(a,"x",true)+" = "+r1+tm(-b,"y"),tm(e,"y",true)+tm(c,"x")+" = "+r2]:[lhs([a,b])+" = "+r1,lhs([c,e])+" = "+r2];
const Nx=r1*e-r2*b;
return QP("Résous "+sys(...rows)+"."+PAIRF,[x,y],"On multiplie la 1re équation par "+M(e<0?"("+e+")":e)+", la 2e par "+M(b<0?"("+b+")":b)+" et on soustrait : "+xs(D,Nx)+", donc "+M("x = "+fT(x))+" ; puis "+M("y = "+fT(y))+". Vérifie dans les deux équations.",
{ctx:lv===1?"frac-addition":lv===2?"frac-combin":"frac-desordre",guide:[GN("Élimine "+M("y")+" (combinaison ou substitution). Que vaut "+M("x")+" ? (fraction acceptée)",x,xs(D,Nx)+", "+M("x = "+fT(x))+"."),...(lv===1?[]:[GN("Remplace dans une équation : "+M("y")+" = ?",y,M("y = "+fT(y))+".")]),GP("Solution « x ; y » ?",[x,y],pairT([x,y])+".")],
traps:[TP([y,x],"x d'abord, puis y."),TP([isI(x)?x:1/ x,isI(y)?y:1/ y],"Fraction à l'envers : pour isoler "+M("x")+" dans « "+M("a \\cdot x = b")+" », on divise "+M("b")+" par le coefficient "+M("a")+" de "+M("x")+", pas "+M("a")+" par "+M("b")+"."),TP([Math.round(x),Math.round(y)],"La solution n'est pas entière : garde les fractions.")]});};

const det3=(m)=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
const S3=(lv)=>()=>{const m=lv===1?[[1,nz(-3,3),nz(-3,3)],[0,1,nz(-3,3)],[0,0,pk([2,3,4,5,-2,-3])]]
:lv===2?[[1,R.int(-2,2),R.int(-2,2)],[R.int(-2,3),nz(-2,3),R.int(-2,2)],[R.int(-2,3),R.int(-2,2),nz(-3,3)]]
:[[nz(1,3),nz(-3,3),nz(-3,3)],[nz(-3,3),nz(-3,3),nz(-3,3)],[nz(-3,3),nz(-3,3),nz(-3,3)]];
const D=det3(m);if(!D)return null;const r=[nz(-12,12),nz(-12,12),nz(-12,12)];
const col=(i)=>m.map((row,k)=>row.map((v,j)=>(j===i?r[k]:v))),v=[0,1,2].map((i)=>det3(col(i))/ D);
if(!v.every((t)=>simple(t,6,30))||v.every(isI)||v.filter(isI).length===0&&lv===1)return null;
const rowT=(k)=>lhs(m[k])+" = "+r[k],vs=v.map(fT);
return QT("Résous "+sys(rowT(0),rowT(1),rowT(2))+". Réponds « x ; y ; z » (fractions acceptées).",v,(lv===1?"Système triangulaire : on trouve "+M("z")+", puis "+M("y")+", puis "+M("x")+" : ":"Par élimination (méthode de Gauss) : ")+M("("+vs.join(" \\,;\\, ")+")")+". Vérifie dans les trois équations.",
{ctx:lv===1?"frac-triangle":lv===2?"frac-gauss":"frac-gauss3",guide:[GN((lv===1?"Dernière ligne : ":"Élimine "+M("x")+", puis "+M("y")+" : ")+M("z")+" = ? (fraction acceptée)",v[2],M("z = "+vs[2])+"."),...(lv===1?[]:[GN("En remontant, "+M("y")+" = ?",v[1],M("y = "+vs[1])+"."),GN(M("x")+" = ?",v[0],M("x = "+vs[0])+".")]),GT("Solution « x ; y ; z » ?",v,M("("+vs.join(" \\,;\\, ")+")")+".")],
traps:[TT(v.map((t)=>(isI(t)?t:1/ t)),"Fraction à l'envers : "+M("az = b")+" donne "+M("z = \\frac{b}{a}")+" (on divise par le coefficient)."),TT(v.map(Math.round),"La solution n'est pas entière : garde les fractions.")]});};
const wrap=(B)=>(lv)=>{const fs=B[lv]||B[Math.min(3,Math.max(1,lv))];return T(pk(fs))();};
globalThis.FRAC_NE={eq1:wrap(EQ1),eqfrac:wrap(EQF),eq2:wrap(EQ2),eq2fact:wrap(EQ2F),
sys2:(lv)=>T(S2(Math.min(3,Math.max(1,lv))))(),sys3:(lv)=>T(S3(Math.min(3,Math.max(1,lv))))()};
})();

