

(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>+(+v).toFixed(6);
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));

const F=(a,b)=>{const g=gcd(a,b),p=a/ g,q=b/ g;return q===1?String(p):"\\frac{"+p+"}{"+q+"}";};
const FS=(a,b)=>(gcd(a,b)>1?"\\frac{"+a+"}{"+b+"} = "+F(a,b):F(a,b));
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:{kind:"value",value},sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx};if(o.fig)x.fig=o.fig;if(o.hint)x.hint=o.hint;return x;};
const TR=TRAP;
const P=(q,parts,hints,sol,fig)=>({fig,q,parts:parts.map(([label,value])=>({label,spec:{kind:"value",value}})),hints,sol});
const FA=" (fraction acceptée)";


const tree=(a,b,la,lb)=>{
const W=300,H=30+Math.min(a*b,12)*13,sa=Math.min(a,4),sb=Math.min(b,3);
let g='<circle cx="20" cy="'+H/ 2+'" r="4" class="f-dot"/>',y=0;
const tot=sa*sb,step=(H-20)/ tot;
for(let i=0;i<sa;i++){
const yi=10+step*(i*sb+(sb-1)/ 2)+step/ 2;
g+='<line x1="20" y1="'+H/ 2+'" x2="120" y2="'+yi+'" class="f-line"/><circle cx="120" cy="'+yi+'" r="3" class="f-dot"/>';
for(let j=0;j<sb;j++){y=10+step*(i*sb+j)+step/ 2;g+='<line x1="120" y1="'+yi+'" x2="220" y2="'+y+'" class="f-line"/><circle cx="220" cy="'+y+'" r="3" class="f-dot"/>';}
}
const txt=(x,yy,s)=>'<text x="'+x+'" y="'+yy+'" class="f-txt" text-anchor="middle" font-size="11">'+s+"</text>";
g+=txt(120,H-2,la+(a>sa?" (…)":""))+txt(222,H-2,lb+(b>sb?" (…)":""));
return'<svg viewBox="0 0 '+W+" "+(H+6)+'" role="img" aria-label="arbre de choix" class="fig">'+g+"</svg>";
};


const DN={
1:[
()=>{const x=pk([["Un restaurant propose","entrées","plats","desserts","menus différents (entrée, plat, dessert)","menu"],["Pour t'habiller, tu as","pantalons","t-shirts","paires de baskets","tenues différentes (un de chaque)","tenue"],["Une pizzeria propose","pâtes","sauces","garnitures","pizzas différentes (une pâte, une sauce, une garniture)","pizza"]]),
a=R.int(2,5),b=R.int(3,6),c=R.int(2,4),n=a*b*c;
return Qv(x[0]+" "+M(a)+" "+x[1]+", "+M(b)+" "+x[2]+" et "+M(c)+" "+x[3]+". Combien de "+x[4]+" peut-on composer ?",n,
"Arbre : "+M(a+" \\cdot "+b+" \\cdot "+c+" = "+n)+".",
{ctx:x[5],guide:[GS("Nombre de choix pour les deux premiers éléments ("+x[1]+" et "+x[2]+") ?",a*b,M(a+" \\cdot "+b+" = "+a*b)+"."),GS("Avec les "+x[3]+" ?",n,M(a*b+" \\cdot "+c+" = "+n)+".")],
traps:[TR(a+b+c,"On ne les additionne pas : chaque choix se combine avec tous les autres (arbre), on multiplie."),TR(a*b,"N'oublie pas le 3e choix ("+x[3]+").")]});},
()=>{const n=pk([4,5,6,10]),k=pk([3,4]),v=n**k,x=pk([["Un cadenas a "+M(k)+" molettes portant chacune les chiffres de "+M(1)+" à "+M(n),"cadenas"],["Un code secret est formé de "+M(k)+" symboles, chacun choisi parmi "+M(n)+" (on peut répéter)","code"]]);
if(n===10&&k===4)return null;
return Qv(x[0]+". Combien de codes différents existe-t-il ?",v,M(Array(k).fill(n).join(" \\cdot ")+" = "+n+"^"+k+" = "+v)+" codes.",
{ctx:x[1],guide:[GS("Nombre de choix pour chaque position ?",n,M(n)+" (on peut répéter)."),GS("Nombre de codes : "+M(n+"^"+k)+" = ?",v,M(v)+".")],
traps:[TR(n*k,"On ne multiplie pas par le nombre de molettes : chaque molette multiplie les possibilités par "+n+"."),TR(k**n,"C'est \\("+n+"^{"+k+"}\\) : "+k+" positions, "+n+" choix chacune.")]});},
()=>{const a=R.int(2,4),b=R.int(3,5),x=pk([["Pour aller de A à B, il y a "+M(a)+" chemins ; de B à C, il y a "+M(b)+" chemins. Combien de trajets différents de A à C passant par B ?","chemins","A → B","B → C","trajet"],["Une glace : on choisit un cornet parmi "+M(a)+" et un parfum parmi "+M(b)+". Combien de glaces différentes ?","glaces","cornet","parfum","glace"]]);
return Qv(x[0],a*b,M(a+" \\cdot "+b+" = "+a*b)+" "+x[1]+".",
{ctx:x[4],guide:[GS("Chaque choix de la 1re étape se combine avec chaque choix de la 2e : on multiplie. "+M(a+" \\cdot "+b)+" = ?",a*b,M(a*b)+".")],traps:[TR(a+b,"Chaque choix de la 1re étape se combine avec chaque choix de la 2e : on multiplie.")]});},
],
2:[
()=>{const n=R.int(6,12),v=n*(n-1)*(n-2);
return Qv(M(n)+" coureurs participent à une course. Combien de podiums différents (or, argent, bronze) sont possibles ?",v,M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2)+" = "+v)+" (un coureur ne peut pas avoir deux médailles).",
{ctx:"podium",guide:[GS("Choix pour l'or ?",n,M(n)+"."),GS("Pour l'argent (l'or est déjà pris) ?",n-1,M(n-1)+"."),GS("Podiums : "+M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2))+" = ?",v,M(v)+".")],
traps:[TR(n**3,"Sans répétition : un coureur déjà médaillé ne peut plus l'être, le nombre de choix diminue."),TR(3*n,"On multiplie les choix à chaque étape.")]});},
()=>{const n=R.int(18,26),v=n*(n-1);
return Qv("Une classe de "+M(n)+" élèves élit un délégué et un suppléant (deux personnes différentes). Combien de choix sont possibles ?",v,M(n+" \\cdot "+(n-1)+" = "+v)+".",
{ctx:"election",guide:[GS("Choix du délégué ?",n,M(n)+"."),GS("Choix du suppléant ?",n-1,M(n-1)+"."),GS("Total ?",v,M(v)+".")],
traps:[TR(n*n,"Tu as compté la même personne deux fois : le suppléant est une autre personne que le délégué."),TR(v/ 2,"Délégué et suppléant sont des rôles différents : l'ordre compte, on ne divise pas par 2.")]});},
()=>{const k=R.int(4,6),f=[1,1,2,6,24,120,720][k],x=pk([["livres différents sur une étagère","livres"],["amis dans une file d'attente","file"],["coureurs d'un relais (ordre de passage)","relais"]]);
return Qv("De combien de façons peut-on ranger "+M(k)+" "+x[0]+" ?",f,M(Array.from({length:k},(_,i)=>k-i).join(" \\cdot ")+" = "+f)+".",
{ctx:x[1],guide:[GS("Choix pour la 1re place ?",k,M(k)+"."),GS("Pour la 2e place ?",k-1,M(k-1)+"."),GS("Total "+M(Array.from({length:k},(_,i)=>k-i).join(" \\cdot "))+" = ?",f,M(f)+".")],
traps:[TR(k*k,"À chaque place, il reste une possibilité de moins."),TR(k**k,"Un même objet ne peut pas occuper deux places.")]});},
()=>{const n=pk([5,6,7,8,9]),v=n*(n-1)*(n-2);
return Qv("Un code de "+M(3)+" chiffres utilise les chiffres de "+M(1)+" à "+M(n)+", tous différents. Combien de codes sont possibles ?",v,M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2)+" = "+v)+".",
{ctx:"code-diff",guide:[GS("Choix du 1er chiffre ?",n,M(n)+"."),GS("Du 2e (différent du 1er) ?",n-1,M(n-1)+"."),GS("Total ?",v,M(v)+".")],
traps:[TR(n**3,"Les chiffres sont tous différents : le nombre de choix diminue."),TR(v/ 6,"Ici, l'ordre compte (123 et 321 sont deux codes différents).")]});},
],
3:[
()=>{const n=R.int(6,15),v=(n*(n-1))/ 2;
return Qv(M(n)+" personnes se serrent toutes la main une fois. Combien de poignées de main y a-t-il ?",v,"Chacun serre "+M(n-1)+" mains ; chaque poignée est comptée deux fois : "+M("\\frac{"+n+" \\cdot "+(n-1)+"}{2} = "+v)+".",
{ctx:"poignees",guide:[GS("Combien de mains serre chaque personne ?",n-1,M(n-1)+"."),GS(M(n+" \\cdot "+(n-1))+" compte chaque poignée deux fois. Total ?",v,M(v)+".")],
traps:[TR(n*(n-1),"Une poignée entre A et B est la même que entre B et A : divise par 2."),TR(n*n,"On ne se serre pas la main à soi-même.")]});},
()=>{const n=R.int(6,12),v=(n*(n-3))/ 2;
return Qv("Combien de diagonales a un polygone convexe à "+M(n)+" côtés ?",v,"De chaque sommet partent "+M(n-3)+" diagonales ; chacune est comptée deux fois : "+M("\\frac{"+n+" \\cdot "+(n-3)+"}{2} = "+v)+".",
{ctx:"diagonales",guide:[GS("Depuis un sommet, combien de diagonales (pas vers lui-même ni ses 2 voisins) ?",n-3,M(n-3)+"."),GS("Total (chaque diagonale comptée deux fois) ?",v,M(v)+".")],
traps:[TR(n*(n-3),"Chaque diagonale a deux extrémités : elle est comptée deux fois."),TR((n*(n-1))/ 2,"Les côtés ne sont pas des diagonales.")]});},
()=>{const n=R.int(5,12),ar=R.rand()<0.5,v=ar?n*(n-1):(n*(n-1))/ 2;
return Qv("Un tournoi réunit "+M(n)+" équipes. Chaque équipe rencontre chacune des autres "+(ar?"deux fois (match aller et match retour)":"une seule fois")+". Combien de matchs faut-il organiser ?",v,
M("\\frac{"+n+" \\cdot "+(n-1)+"}{2} = "+(n*(n-1))/ 2)+" paires d'équipes"+(ar?", deux matchs chacune : "+M(v):"")+".",
{ctx:ar?"tournoi-ar":"tournoi",guide:[GS("Nombre de paires d'équipes ?",(n*(n-1))/ 2,M("\\frac{"+n+" \\cdot "+(n-1)+"}{2} = "+(n*(n-1))/ 2)+"."),GS("Nombre de matchs ?",v,M(v)+".")],
traps:[TR(ar?(n*(n-1))/ 2:n*(n-1),ar?"Chaque paire joue deux fois.":"Le match A contre B est le même que B contre A."),TR(n*n,"Une équipe ne joue pas contre elle-même.")]});},
()=>{const n=pk([5,6,8,10]),all=n**3,diff=n*(n-1)*(n-2),v=all-diff;
return Qv("Codes de "+M(3)+" chiffres choisis parmi "+M(n)+" (répétition permise). Combien de codes contiennent au moins deux chiffres identiques ?",v,
"Tous : "+M(n+"^3 = "+all)+" ; tous différents : "+M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2)+" = "+diff)+" ; au moins une répétition : "+M(all+" - "+diff+" = "+v)+".",
{ctx:"complement",guide:[GS("Nombre total de codes ?",all,M(n+"^3 = "+all)+"."),GS("Codes aux chiffres tous différents ?",diff,M(diff)+"."),GS("Au moins une répétition (le reste) ?",v,M(v)+".")],
traps:[TR(diff,"Ça, ce sont les codes sans répétition ; on demande le reste."),TR(all,"Il faut retirer les codes aux chiffres tous différents.")]});},
],
};


const PB={
1:[
()=>{const c={rouges:R.int(2,6),bleues:R.int(2,6),vertes:R.int(1,4)},n=c.rouges+c.bleues+c.vertes,col=pk(["rouges","bleues","vertes"]),f=c[col];
return Qv("Une urne contient "+M(c.rouges)+" boules rouges, "+M(c.bleues)+" bleues et "+M(c.vertes)+" vertes. On tire une boule au hasard. Quelle est la probabilité qu'elle soit "+col.slice(0,-1)+" ?"+FA,f/ n,
"Cas favorables sur cas possibles : "+M(FS(f,n))+".",
{ctx:"urne",guide:[GS("Nombre de boules en tout (cas possibles) ?",n,M(n)+"."),GS("Probabilité"+FA+" ?",f/ n,M(FS(f,n))+".")],
traps:[TR(f/(n-f),"On divise par le nombre TOTAL de boules, pas par les autres."),TR(1/ 3,"Les couleurs n'ont pas la même chance : il y a plus de boules de certaines couleurs.")]});},
()=>{const fc=pk([6,8,12,20]),ev=pk([["un nombre pair",(k)=>k%2===0,"pair"],["un multiple de 3",(k)=>k%3===0,"mult3"],["un nombre premier",(k)=>[2,3,5,7,11,13,17,19].includes(k),"premier"],["un nombre supérieur à 4",(k)=>k>4,"sup4"]]);
const fav=Array.from({length:fc},(_,i)=>i+1).filter(ev[1]),f=fav.length;
if(f*2===fc&&ev[2]==="pair"&&fc===6)return null;
return Qv("On lance un dé équilibré à "+M(fc)+" faces numérotées de "+M(1)+" à "+M(fc)+". Quelle est la probabilité d'obtenir "+ev[0]+" ?"+FA,f/ fc,
"Cas favorables : "+fav.join(", ")+" ("+f+") sur "+fc+" : "+M(FS(f,fc))+".",
{ctx:"de-"+ev[2],guide:[GS("Combien de faces conviennent ?",f,fav.join(", ")+" : "+M(f)+"."),GS("Probabilité"+FA+" ?",f/ fc,M(FS(f,fc))+".")],
traps:[TR(f/ 6,"Ce dé a "+fc+" faces, pas 6."),TR(1/ fc,"Plusieurs faces conviennent : compte-les toutes.")]});},
()=>{const w=pk(["MATHEMATIQUES","PROBABILITE",typeof Engine!=="undefined"&&Engine.curProf&&Engine.curProf.system==="FR"?"FRANCE":"GENEVE","STATISTIQUE","ALGEBRE","GEOMETRIE"]),voy=[...w].filter((c)=>"AEIOUY".includes(c)).length,n=w.length;
return Qv("On écrit chaque lettre du mot "+w+" sur un carton, et on tire un carton au hasard. Quelle est la probabilité de tirer au hasard une voyelle ?"+FA,voy/ n,
M(voy)+" voyelles sur "+M(n)+" lettres : "+M(FS(voy,n))+".",
{ctx:"mot",guide:[GS("Nombre de cartons ?",n,M(n)+"."),GS("Nombre de voyelles (avec les répétitions) ?",voy,M(voy)+"."),GS("Probabilité"+FA+" ?",voy/ n,M(FS(voy,n))+".")],
traps:[TR(6/ 26,"On tire parmi les lettres du mot, pas parmi l'alphabet."),TR(voy/(n-voy),"Favorables sur TOUS les cas possibles.")]});},
()=>{const n=pk([20,25,40,50,100,200]),g=R.int(2,Math.floor(n/ 4)),x=pk([["Une tombola compte "+M(n)+" billets, dont "+M(g)+" gagnants. Tu achètes un billet. Quelle est la probabilité de ne PAS gagner ?","tombola"],["Dans un lot de "+M(n)+" ampoules, "+M(g)+" sont défectueuses. On en prend une au hasard. Quelle est la probabilité qu'elle fonctionne ?","ampoules"]]);
return Qv(x[0]+FA,(n-g)/ n,"Événement contraire : "+M("1 - "+F(g,n)+" = "+F(n-g,n))+".",
{ctx:x[1],guide:[GS("Probabilité de l'événement contraire"+FA+" ?",g/ n,M(FS(g,n))+"."),GS("Donc la probabilité cherchée "+M("1 - p")+" ?",(n-g)/ n,M(F(n-g,n))+".")],
traps:[TR(g/ n,"Ça, c'est la probabilité de l'événement contraire ; on demande l'autre."),TR(1-1/ g,"Utilise 1 − (cas contraires ÷ total).")]});},
],
2:[
()=>{const s=pk([3,4,5,6,8,9,10,11]),c=6-Math.abs(7-s);
return Qv("On lance deux dés équilibrés et on additionne les points. Quelle est la probabilité d'obtenir "+M(s)+" ?"+FA,c/ 36,
"Tableau 6 × 6 : "+M(c)+" cases donnent "+M(s)+" sur 36 : "+M(FS(c,36))+".",
{ctx:"somme",guide:[GS("Nombre d'issues (tableau 6 × 6) ?",36,M(36)+"."),GS("Nombre de couples de somme "+s+" ?",c,M(c)+"."),GS("Probabilité"+FA+" ?",c/ 36,M(FS(c,36))+".")],
traps:[TR(1/ 11,"Les sommes 2 à 12 n'ont pas toutes la même chance (7 se fait de 6 façons, 2 d'une seule)."),TR(Math.ceil(c/ 2)/ 36,"(1 ; 2) et (2 ; 1) sont deux issues différentes.")]});},
()=>{const[p,c]=pk([[6,4],[12,4],[4,3],[8,2],[24,2],[18,2],[10,2]]);
return Qv("On lance deux dés équilibrés et on multiplie les points. Quelle est la probabilité que le produit vaille "+M(p)+" ?"+FA,c/ 36,
M(c)+" cases sur 36 donnent "+M(p)+" : "+M(FS(c,36))+".",
{ctx:"produit",guide:[GS("Nombre de couples (dé 1 ; dé 2) de produit "+p+" ?",c,M(c)+"."),GS("Probabilité"+FA+" ?",c/ 36,M(FS(c,36))+".")],
traps:[TR(Math.ceil(c/ 2)/ 36,"Compte (a ; b) et (b ; a) séparément."),TR(c/ 12,"Il y a 36 issues, pas 12.")]});},
()=>{const k=pk([3,4]),m=R.int(1,k-1),C=[1,k,(k*(k-1))/ 2,k===3?1:4,1][m],tot=2**k;
return Qv("On lance "+M(k)+" pièces équilibrées. Quelle est la probabilité d'obtenir exactement "+M(m)+" fois pile ?"+FA,C/ tot,
M(tot)+" issues (arbre) ; "+M(C)+" contiennent exactement "+m+" pile : "+M(FS(C,tot))+".",
{ctx:"pieces",guide:[GS("Nombre d'issues ("+M("2^"+k)+") ?",tot,M(tot)+"."),GS("Combien d'issues ont exactement "+m+" pile ?",C,M(C)+"."),GS("Probabilité"+FA+" ?",C/ tot,M(FS(C,tot))+".")],
traps:[TR(1/(k+1),"Les nombres de piles (0 à "+k+") ne sont pas équiprobables."),TR(1/ tot,"Plusieurs issues conviennent (la position des piles varie).")]});},
()=>{const r=R.int(2,5),b=R.int(2,6),n=r+b;
return Qv("Une urne contient "+M(r)+" boules rouges et "+M(b)+" bleues. On tire au hasard une boule, on la remet, puis on en tire une deuxième. Quelle est la probabilité d'obtenir deux rouges ?"+FA,(r*r)/(n*n),
"Avec remise : "+M("\\frac{"+r+"}{"+n+"} \\cdot \\frac{"+r+"}{"+n+"} = "+FS(r*r,n*n))+".",
{ctx:"remise",guide:[GS("Probabilité d'une rouge au 1er tirage"+FA+" ?",r/ n,M(FS(r,n))+"."),GS("Deux rouges (on multiplie sur l'arbre)"+FA+" ?",(r*r)/(n*n),M(FS(r*r,n*n))+".")],
traps:[TR((2*r)/ n,"Sur un arbre, on multiplie les probabilités le long d'un chemin."),TR((r*(r-1))/(n*(n-1)),"La boule est remise : le 2e tirage se fait avec la même urne.")]});},
],
3:[
()=>{const r=R.int(3,6),b=R.int(2,5),n=r+b;
return Qv("Une urne contient "+M(r)+" boules rouges et "+M(b)+" vertes. On tire au hasard deux boules sans remise. Quelle est la probabilité d'obtenir deux boules rouges ?"+FA,(r*(r-1))/(n*(n-1)),
M("\\frac{"+r+"}{"+n+"} \\cdot \\frac{"+(r-1)+"}{"+(n-1)+"} = "+FS(r*(r-1),n*(n-1)))+".",
{ctx:"sans-remise-rr",guide:[GS("1re rouge"+FA+" ?",r/ n,M(FS(r,n))+"."),GS("2e rouge sachant la 1re rouge (il reste "+(n-1)+" boules)"+FA+" ?",(r-1)/(n-1),M(FS(r-1,n-1))+"."),GS("Deux rouges"+FA+" ?",(r*(r-1))/(n*(n-1)),M(FS(r*(r-1),n*(n-1)))+".")],
traps:[TR((r*r)/(n*n),"Sans remise : au 2e tirage, il reste une rouge et une boule de moins."),TR((r/ n)+((r-1)/(n-1)),"Le long d'un chemin de l'arbre, on multiplie.")]});},
()=>{const r=R.int(2,6),b=R.int(2,5),n=r+b,v=(2*r*b)/(n*(n-1));
return Qv("Une urne contient "+M(r)+" boules rouges et "+M(b)+" vertes. On tire au hasard deux boules sans remise. Quelle est la probabilité d'obtenir une boule de chaque couleur ?"+FA,v,
"Rouge puis verte ou verte puis rouge : "+M("2 \\cdot \\frac{"+r+" \\cdot "+b+"}{"+n+" \\cdot "+(n-1)+"} = "+FS(2*r*b,n*(n-1)))+".",
{ctx:"sans-remise-rv",guide:[GS("Rouge puis verte"+FA+" ?",(r*b)/(n*(n-1)),M("\\frac{"+r+"}{"+n+"} \\cdot \\frac{"+b+"}{"+(n-1)+"} = "+FS(r*b,n*(n-1)))+"."),GS("Verte puis rouge : même valeur. Total"+FA+" ?",v,M(FS(2*r*b,n*(n-1)))+".")],
traps:[TR((r*b)/(n*(n-1)),"Il y a deux chemins : rouge-verte ET verte-rouge."),TR((2*r*b)/(n*n),"Sans remise : le 2e tirage se fait parmi "+(n-1)+" boules.")]});},
()=>{const r=R.int(3,6),b=R.int(2,5),n=r+b,num=r*(r-1)+b*(b-1),den=n*(n-1);
if(r===b)return null;
return Qv("Une urne contient "+M(r)+" boules rouges et "+M(b)+" bleues. On tire au hasard deux boules sans remise. Quelle est la probabilité d'obtenir deux boules de la même couleur ?"+FA,num/ den,
"Deux rouges ou deux bleues : "+M("\\frac{"+r*(r-1)+" + "+b*(b-1)+"}{"+den+"} = "+FS(num,den))+".",
{ctx:"meme-couleur",guide:[GS("Deux rouges"+FA+" ?",(r*(r-1))/ den,M(FS(r*(r-1),den))+"."),GS("Deux bleues"+FA+" ?",(b*(b-1))/ den,M(FS(b*(b-1),den))+"."),GS("Total"+FA+" ?",num/ den,M(FS(num,den))+".")],
traps:[TR((r*(r-1))/ den,"N'oublie pas le cas « deux bleues »."),TR((r*r+b*b)/(n*n),"Sans remise : le dénominateur est "+n+" · "+(n-1)+".")]});},
()=>{const x=pk([["On lance deux dés équilibrés. Quelle est la probabilité d'obtenir au moins un 6 ?",25,36,"aucun 6 : "+M("\\frac{5}{6} \\cdot \\frac{5}{6} = \\frac{25}{36}"),"de2"],["On lance trois pièces équilibrées. Quelle est la probabilité d'obtenir au moins une fois pile ?",1,8,"aucun pile : "+M("\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}"),"pieces3"],["On lance trois dés équilibrés. Quelle est la probabilité d'obtenir au moins un 6 ?",125,216,"aucun 6 : "+M("\\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216}"),"de3"]]);
const v=1-x[1]/ x[2];
return Qv(x[0]+FA,v,"Contraire de « au moins un » = « aucun » ; "+x[3]+", donc "+M("1 - "+F(x[1],x[2])+" = "+F(x[2]-x[1],x[2]))+".",
{ctx:"au-moins-"+x[4],guide:[GS("Probabilité de l'événement contraire (« aucun »)"+FA+" ?",x[1]/ x[2],x[3]+"."),GS("Au moins un : "+M("1 - p")+FA+" ?",v,M(F(x[2]-x[1],x[2]))+".")],
traps:[TR(x[1]/ x[2],"Ça, c'est « aucun » ; on demande le contraire."),TR(x[4]==="de2"?2/ 6:x[4]==="de3"?3/ 6:1/ 2,"On n'additionne pas les probabilités de chaque lancer : passe par le contraire.")]});},
],
};

const PROBS={
denombr:[
()=>P("Un digicode a 4 touches (A, B, C, D) ; le code a 3 lettres.",[["a) Nombre de codes (répétition permise)",64],["b) Nombre de codes aux lettres toutes différentes",24],["c) Nombre de codes avec au moins une lettre répétée",40]],["Chaque position : 4 choix.","Sans répétition : 4 · 3 · 2 ; puis le reste."],"a) "+M("4^3 = 64")+" ; b) "+M("4 \\cdot 3 \\cdot 2 = 24")+" ; c) "+M("64 - 24 = 40")+"."),
()=>P("Un club de 10 membres organise son assemblée.",[["a) Nombre de façons d'élire un président et un secrétaire",90],["b) Nombre de poignées de main si chacun salue tout le monde",45],["c) Nombre de matchs d'un tournoi aller-retour entre les membres",90]],["Rôles différents : l'ordre compte.","Poignées : chaque paire une fois, on divise par 2."],"a) "+M("10 \\cdot 9 = 90")+" ; b) "+M("\\frac{10 \\cdot 9}{2} = 45")+" ; c) "+M("45 \\cdot 2 = 90")+"."),
],
proba:[
()=>P("Une urne contient 5 boules rouges et 3 vertes. On tire au hasard deux boules sans remise."+FA,[["a) P(deux rouges)",20/ 56],["b) P(deux vertes)",6/ 56],["c) P(une de chaque couleur)",30/ 56]],["Arbre : 5/8 puis 4/7 pour deux rouges.","c) = 1 − a) − b)."],"a) "+M("\\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}")+" ; b) "+M("\\frac{3}{8} \\cdot \\frac{2}{7} = \\frac{3}{28}")+" ; c) "+M("1 - \\frac{5}{14} - \\frac{3}{28} = \\frac{15}{28}")+"."),
()=>P("On lance deux dés équilibrés et on additionne les points."+FA,[["a) P(somme = 7)",6/ 36],["b) P(somme ≥ 10)",6/ 36],["c) P(somme ≠ 7)",30/ 36]],["Tableau 6 × 6 : 36 issues.","c) contraire de a)."],"a) "+M("\\frac{6}{36} = \\frac{1}{6}")+" ; b) 10 : 3, 11 : 2, 12 : 1, soit "+M("\\frac{6}{36} = \\frac{1}{6}")+" ; c) "+M("1 - \\frac{1}{6} = \\frac{5}{6}")+"."),
],
};


PB[2].push(()=>{const s=R.pick([4,5]),w=R.pick(["Sam","Lina","Noé","Inès","Yanis","Léa"]),A=[2,4,6],Bv=[1,2,3,4,5,6].filter((x)=>x>=s),U=[...new Set([...A,...Bv])].sort((x,y)=>x-y);
return Qv("On lance un dé équilibré à 6 faces. "+w+" calcule la probabilité d'obtenir un nombre pair <b>ou</b> au moins "+s+" : « "+M("\\frac{3}{6} + \\frac{"+Bv.length+"}{6} = \\frac{"+(3+Bv.length)+"}{6}")+" ». Trouve l'erreur, puis donne la bonne probabilité (fraction).",U.length/ 6,
"Erreur : "+A.filter((x)=>x>=s).join(" et ")+(A.filter((x)=>x>=s).length>1?" sont":" est")+" à la fois pair"+(A.filter((x)=>x>=s).length>1?"s":"")+" et au moins "+s+" : "+w+" les a comptés deux fois. Issues favorables : "+U.join(", ")+", soit "+M("\\frac{"+U.length+"}{6} = "+frac(U.length,6))+".",
{ctx:"erreur",guide:[GS("Liste les issues paires ou au moins "+s+", sans répéter : combien y en a-t-il ?",U.length,U.join(", ")+"."),GS("Probabilité ?",U.length/ 6,M(frac(U.length,6))+".")],
traps:[TRAP((3+Bv.length)/ 6,"C'est le calcul de "+w+" : les issues communes aux deux événements sont comptées deux fois.")]});});
const ALL={denombr:DN,proba:PB};
globalThis.PRB_BASE=ALL;
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickForm(lv[Math.min(Math.max(d,1),3)]);
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}
Object.assign(HINTS_EXTRA,{
denombr:"Fais un arbre : on multiplie le nombre de choix à chaque étape. Sans répétition, le nombre de choix diminue ; pour des paires (poignées de main), on divise par 2.",
proba:"P = cas favorables ÷ cas possibles. Sur un arbre, on multiplie le long d'un chemin et on additionne les chemins. « Au moins un » : passe par le contraire.",
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
denombr:["Dénombrer avec un arbre, codes","Dénombrer sans répétition","Paires, diagonales, complément"],
proba:["Probabilité simple, contraire","Deux dés, pièces, avec remise","Sans remise, au moins un"],
});
})();


(function(){
if(typeof VARX==="undefined")return;
for(const id of["denombr","proba"])for(const lv of[1,2,3]){
const f=()=>(typeof PRB11==="function"?PRB11(id,lv):null);f.co=[11];f.only=true;
VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);
}
})();




(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>+(+v).toFixed(6);
const N=(v)=>String(r6(v)).replace(".","{,}");
const T=(v)=>M(N(v));
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx};if(o.fig)x.fig=o.fig;if(o.shownOk)x.shownOk=true;return x;};
const TR=TRAP;
const P=(q,parts,hints,sol,fig)=>({fig,q,parts:parts.map(([label,value,round])=>({label,spec:Object.assign({kind:"value",value},round?{round}:{})})),hints,sol});
const cfg=M("D \\in [AB]")+", "+M("E \\in [AC]")+" et "+M("(DE) \\parallel (BC)");
const L=(v)=>N(v).replace("{,}",",");


const tri=(a,b,c)=>a<b+c&&b<a+c&&c<a+b;


const TH={
1:[
()=>{const k=pk([2,3,4]),ad=R.int(2,6),de=R.int(2,7),ab=ad*k,bc=de*k;
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". On sait que "+M("AD = "+ad)+", "+M("AB = "+ab)+" et "+M("BC = "+bc)+" (en cm). Calcule "+M("DE")+".",de,
M("\\frac{AD}{AB} = \\frac{DE}{BC}")+", donc "+M("DE = "+bc+" \\cdot \\frac{"+ad+"}{"+ab+"} = "+de)+" cm.",
{ctx:"DE",fig:GF.thales(1/ k,{AD:ad+"",DE:"?",BC:bc+""}),guide:[GS("Rapport d'agrandissement du petit triangle "+M("ADE")+" au grand "+M("ABC")+" : "+M("AB : AD")+" = ?",k,M(ab+" : "+ad+" = "+k)+"."),GS(M("DE = BC : "+k)+" = ?",de,M(bc+" : "+k+" = "+de)+" cm.")],
traps:[TR(bc*k,"Le petit côté DE est plus court que BC : on divise par "+k+"."),TR(bc-(ab-ad),"Thalès conserve les rapports, pas les différences.")]});},
()=>{const k=pk([2,3,4,5]),ad=R.int(2,6),ae=R.int(2,7),ab=ad*k,ac=ae*k;if(ad===ae)return null;
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". "+M("AD = "+ad)+", "+M("AB = "+ab)+" et "+M("AC = "+ac)+" (en cm). Calcule "+M("AE")+".",ae,
M("\\frac{AE}{AC} = \\frac{AD}{AB}")+", donc "+M("AE = "+ac+" \\cdot \\frac{"+ad+"}{"+ab+"} = "+ae)+" cm.",
{ctx:"AE",fig:GF.thales(1/ k,{AD:ad+"",AE:"?"}),guide:[GS("Rapport "+M("\\frac{AD}{AB}")+" (fraction ou décimal) ?",ad/ ab,M("\\frac{"+ad+"}{"+ab+"} = \\frac{1}{"+k+"}")+"."),GS(M("AE = AC \\cdot \\frac{1}{"+k+"}")+" = ?",ae,M(ae)+" cm.")],
traps:[TR(ac*k,"AE est une partie de AC : il est plus court."),TR(ac-(ab-ad),"Les longueurs ne diminuent pas de la même quantité, mais dans le même rapport.")]});},
()=>{const b=pk([1,1.2,1.5,2]),o=pk([1.5,2,2.5]),m=R.int(4,12),O=m*o,H=r6(b*m),x=pk([["un arbre","arbre"],["un immeuble","immeuble"],["un mât","mat"]]);
return Qv("Un bâton vertical de "+T(b)+" m a une ombre de "+T(o)+" m. Au même moment, l'ombre d'"+x[0]+" mesure "+T(O)+" m. Quelle est la hauteur d'"+x[0]+" (en m) ?",H,
"Les rayons du soleil sont parallèles : "+M("\\frac{H}{"+N(b)+"} = \\frac{"+N(O)+"}{"+N(o)+"} = "+m)+", donc "+M("H = "+N(H))+" m.",
{ctx:x[1],fig:GF.shadows(b,o,O,{h:L(b)+" m",s:L(o)+" m",S:L(O)+" m",H:"?"}),guide:[GS("Combien de fois l'ombre de l'objet est-elle plus longue que celle du bâton ?",m,M(N(O)+" : "+N(o)+" = "+m)+"."),GS("Hauteur ?",H,M(m+" \\cdot "+N(b)+" = "+N(H))+" m.")],
traps:[TR(r6(O*o/ b),"Le rapport se calcule sur les ombres ("+L(O)+" ÷ "+L(o)+"), puis s'applique au bâton."),TR(r6(b+O-o),"Thalès conserve les rapports, pas les différences.")]});},
],
2:[
()=>{const k=pk([2,3,4]),ad=R.int(2,6),db=ad*(k-1),ae=R.int(2,8),ac=ae*k;if(ad===ae)return null;
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". "+M("AD = "+ad)+", "+M("DB = "+db)+" et "+M("AE = "+ae)+" (en cm). Calcule "+M("AC")+".",ac,
M("AB = "+ad+" + "+db+" = "+ad*k)+" ; "+M("\\frac{AC}{AE} = \\frac{AB}{AD} = "+k)+", donc "+M("AC = "+ac)+" cm.",
{ctx:"DB",fig:GF.thales(1/ k,{AD:ad+"",DB:db+"",AE:ae+""}),guide:[GS("D'abord "+M("AB = AD + DB")+" = ?",ad*k,M(ad*k)+" cm."),GS("Rapport "+M("AB : AD")+" ?",k,M(k)+"."),GS(M("AC = AE \\cdot "+k)+" = ?",ac,M(ac)+" cm.")],
traps:[TR(ae*(k-1),"Ça, c'est EC ; on demande AC = AE + EC.")]});},
()=>{const k=pk([1.5,2.5]),ad=2*R.int(1,5),de=2*R.int(1,6),ab=r6(ad*k),bc=r6(de*k);
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". "+M("AD = "+ad)+", "+M("AB = "+N(ab))+" et "+M("DE = "+de)+" (en cm). Calcule "+M("BC")+".",bc,
M("\\frac{BC}{DE} = \\frac{AB}{AD} = \\frac{"+N(ab)+"}{"+ad+"} = "+N(k))+", donc "+M("BC = "+de+" \\cdot "+N(k)+" = "+N(bc))+" cm.",
{ctx:"decimal",fig:GF.thales(1/ k,{AD:ad+"",DE:de+"",BC:"?"}),guide:[GS("Rapport "+M("AB : AD")+" ?",k,M(N(ab)+" : "+ad+" = "+N(k))+"."),GS(M("BC")+" = ?",bc,M(N(bc))+" cm.")],
traps:[TR(r6(de/ k),"BC est le grand côté : on multiplie par le rapport."),TR(r6(de+ab-ad),"Rapports, pas différences.")]});},
],
3:[
()=>{const k=pk([2,3]),ad=R.int(2,5),ae=R.int(2,6),de=R.int(2,6),ab=ad*k,ac=ae*k,bc=de*k;if(ad===ae||ae===de||!tri(ad,ae,de))return null;
const per=(ab-ad)+bc+(ac-ae)+de;
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". "+M("AD = "+ad)+", "+M("AB = "+ab)+", "+M("AE = "+ae)+" et "+M("DE = "+de)+" (en cm). Calcule le périmètre du trapèze "+M("DECB")+".",per,
M("BC = "+de+" \\cdot "+k+" = "+bc)+", "+M("AC = "+ac)+" ; "+M("DB = "+(ab-ad))+", "+M("EC = "+(ac-ae))+" ; périmètre "+M((ab-ad)+" + "+bc+" + "+(ac-ae)+" + "+de+" = "+per)+" cm.",
{ctx:"trapeze",fig:GF.thales(1/ k,{AD:ad+"",AE:ae+"",DE:de+""}),guide:[GS("Rapport "+M("AB : AD")+" ?",k,M(k)+"."),GS(M("BC")+" = ?",bc,M(bc)+" cm."),GS(M("EC = AC - AE")+" = ?",ac-ae,M(ac-ae)+" cm."),GS("Périmètre "+M("DB + BC + CE + ED")+" ?",per,M(per)+" cm.")],
traps:[TR(ab+bc+ac,"C'est le périmètre du grand triangle ; le trapèze a pour côtés DB, BC, CE et ED."),TR(per-de,"N'oublie pas le côté DE.")]});},
()=>{const x=pk([["Pour mesurer la largeur d'une rivière, on plante des piquets","riviere"],["Pour estimer la largeur d'un étang, on construit une figure au sol","etang"]]),ad=pk([4,5,6]),db=pk([10,12,15,20]),de=pk([3,4,5]),bc=r6(de*(ad+db)/ ad);
return Qv(x[0]+" : "+M("A")+", "+M("D")+", "+M("B")+" alignés, "+M("(DE) \\parallel (BC)")+", avec "+M("AD = "+ad)+" m, "+M("DB = "+db)+" m (la largeur cherchée est "+M("BC")+") et "+M("DE = "+de)+" m. Calcule "+M("BC")+" (au dixième).",bc,
M("AB = "+(ad+db))+" ; "+M("BC = "+de+" \\cdot \\frac{"+(ad+db)+"}{"+ad+"} \\approx "+N(Math.round(bc*10)/ 10))+" m.",
{ctx:x[1],round:0.1,fig:GF.thales(ad/(ad+db),{AD:ad+" m",DB:db+" m",DE:de+" m",BC:"?"}),guide:[GS(M("AB")+" = ?",ad+db,M(ad+db)+" m."),GS(M("BC = DE \\cdot \\frac{AB}{AD}")+" (au dixième) ?",bc,M(N(Math.round(bc*10)/ 10))+" m.",0.1)],traps:[TR(r6(de*db/ ad),"Le rapport est AB / AD (AB = AD + DB), pas DB / AD.")]});},
()=>{const ad=R.int(2,9),k=pk([2,3,4]),db=ad*(k-1),ae=R.int(2,9),ec=ae*(k-1);if(ad===ae)return null;
return Qv("Dans un triangle "+M("ABC")+", "+cfg+". "+M("AD = x")+", "+M("DB = "+db)+", "+M("AE = "+ae)+" et "+M("EC = "+ec)+". Que vaut "+M("x")+" ?",ad,
M("\\frac{AD}{DB} = \\frac{AE}{EC}")+" : "+M("\\frac{x}{"+db+"} = \\frac{"+ae+"}{"+ec+"}")+", donc "+M("x = "+db+" \\cdot \\frac{"+ae+"}{"+ec+"} = "+ad)+".",
{ctx:"equation",fig:GF.thales(1/ k,{AD:"x",DB:db+"",AE:ae+"",EC:ec+""}),guide:[GS("Rapport "+M("\\frac{AE}{EC}")+" (fraction ou décimal) ?",ae/ ec,M("\\frac{"+ae+"}{"+ec+"}")+"."),GS(M("x = "+db+" \\cdot \\frac{AE}{EC}")+" = ?",ad,M("x = "+ad)+".")],traps:[TR(r6(db*ec/ ae),"Même ordre dans les deux rapports : AD/DB = AE/EC.")]});},
],
};


const REC={
1:[
()=>{const k=pk([2,3]),ad=R.int(2,6),ae=R.int(2,6);if(ad===ae)return null;
return Qv("Configuration « papillon » : "+M("(BD)")+" et "+M("(CE)")+" se coupent en "+M("A")+", avec "+M("AD = "+ad)+", "+M("AB = "+ad*k)+" et "+M("AE = "+ae)+". Quelle longueur "+M("AC")+" faut-il pour que "+M("(DE) \\parallel (BC)")+" ?",ae*k,
M("\\frac{AC}{AE} = \\frac{AB}{AD} = "+k)+" : "+M("AC = "+ae*k)+".",{ctx:"papillon",fig:thf(["A","D","B","E","C"],1/ k,true,{XY:ad+"",XZ:ad*k+"",XW:ae+"",XV:"?"}),guide:[GS("Rapport ?",k,M(k)+"."),GS(M("AC")+" = ?",ae*k,M(ae*k)+".")],traps:[TR(ae/ k,"AB est plus long que AD, donc AC plus long que AE.")]});},
()=>{const k=pk([2,3,4,1.5,2.5]),ad=2*R.int(1,5),ae=2*R.int(1,5),ab=r6(ad*k);if(ad===ae)return null;
return Qv(M("A")+", "+M("D")+", "+M("B")+" et "+M("A")+", "+M("E")+", "+M("C")+" sont alignés dans cet ordre. "+M("AD = "+ad)+", "+M("AB = "+N(ab))+" et "+M("AE = "+ae)+". Quelle longueur "+M("AC")+" faut-il pour que "+M("(DE) \\parallel (BC)")+" ?",r6(ae*k),
"Il faut "+M("\\frac{AE}{AC} = \\frac{AD}{AB}")+", donc "+M("AC = "+ae+" \\cdot \\frac{"+N(ab)+"}{"+ad+"} = "+N(ae*k))+" (réciproque de Thalès).",
{ctx:"AC",fig:GF.thales(ad/ ab,{AD:ad+"",AB:N(ab),AE:ae+"",AC:"?"}),guide:[GS("Rapport "+M("AB : AD")+" ?",k,M(N(k))+"."),GS(M("AC = AE \\cdot")+" ce rapport = ?",r6(ae*k),M(N(ae*k))+".")],traps:[TR(r6(ae/ k),"AC est plus long que AE : on multiplie.")]});},
()=>{const cs=[0,1,2,3].map(()=>{const k=pk([2,3,1.5,2.5]),a=2*R.int(1,5),b=2*R.int(1,5),ok=R.rand()<0.5;return[a,r6(a*k),b,r6(b*k)+(ok?0:pk([-1,1])),ok];}),n=cs.filter((c)=>c[4]).length;
return Qv("Dans chaque cas, "+M("D \\in [AB]")+" et "+M("E \\in [AC]")+". Combien de cas donnent "+M("(DE) \\parallel (BC)")+" ? "+cs.map((c,i)=>"("+(i+1)+") "+M("AD = "+c[0]+", AB = "+N(c[1])+", AE = "+c[2]+", AC = "+N(c[3]))).join(" ; "),n,
cs.map((c,i)=>"("+(i+1)+") "+M("\\frac{"+c[0]+"}{"+N(c[1])+"}"+(c[4]?" = ":" \\neq ")+"\\frac{"+c[2]+"}{"+N(c[3])+"}")).join(" ; ")+" : "+n+" cas.",
{ctx:"compter",shownOk:true,guide:[GS("Cas (1) : "+M("\\frac{AD}{AB}")+" en décimal ?",r6(cs[0][0]/ cs[0][1]),M(N(Math.round(cs[0][0]/ cs[0][1]*1e4)/ 1e4))+".",0.001),GS("Compare avec "+M("\\frac{AE}{AC}")+" dans chaque cas. Nombre de cas parallèles ?",n,n+".")],
traps:[TR(4,"Un écart, même petit, entre les rapports suffit : les droites ne sont pas parallèles."),TR(n===0?1:n-1,"Vérifie chaque égalité de rapports.")]});},
()=>{const k=pk([2,3,4]),ad=R.int(2,6),ae=R.int(2,6),ac=ae*k;if(ad===ae)return null;
return Qv(M("D \\in [AB]")+", "+M("E \\in [AC]")+", "+M("AD = "+ad)+", "+M("AE = "+ae)+" et "+M("AC = "+ac)+". Quelle longueur "+M("AB")+" faut-il pour que "+M("(DE) \\parallel (BC)")+" ?",ad*k,
M("\\frac{AB}{AD} = \\frac{AC}{AE} = "+k)+" : "+M("AB = "+ad*k)+".",{ctx:"AB",fig:GF.thales(1/ k,{AD:ad+"",AE:ae+"",AC:ac+"",AB:"?"}),guide:[GS("Rapport "+M("AC : AE")+" ?",k,M(k)+"."),GS(M("AB")+" = ?",ad*k,M(ad*k)+".")],traps:[TR(ad+ac-ae,"Rapports égaux, pas différences égales.")]});},
()=>{const[ad,ab,ae,ac,ok]=pk([[1.2,3,1.6,4,1],[0.9,3,1.2,4,1],[1.5,4,2,5,0],[0.8,2,1.4,3.5,1],[1.1,2.5,1.5,3,0]]),x=pk([["Sur la charpente d'un toit, ","toit"],["Sur une étagère vue de profil, ","etagere"]]);
return Qv(x[0]+"on mesure "+M("AD = "+N(ad))+" m et "+M("AB = "+N(ab))+" m sur un montant, "+M("AE = "+N(ae))+" m et "+M("AC = "+N(ac))+" m sur l'autre. Calcule le rapport "+M("\\frac{AD}{AB}")+" en nombre décimal : si "+M("\\frac{AE}{AC}")+" a la même valeur, la traverse "+M("(DE)")+" est parallèle à "+M("(BC)")+".",r6(ad/ ab),
M("\\frac{"+N(ad)+"}{"+N(ab)+"} = "+N(ad/ ab))+" et "+M("\\frac{"+N(ae)+"}{"+N(ac)+"} = "+N(ae/ ac))+(ok?" : égaux, la traverse est parallèle (réciproque de Thalès).":" : différents, la traverse n'est pas parallèle."),
{ctx:x[1],fig:GF.thales(ad/ ab,{AD:N(ad),AB:N(ab),AE:N(ae),AC:N(ac),kE:ae/ ac}),guide:[GS(M("\\frac{AE}{AC}")+" (décimal) ?",r6(ae/ ac),M(N(ae/ ac))+"."),GS(M("\\frac{AD}{AB}")+" (décimal) ?",r6(ad/ ab),M(N(ad/ ab))+(ok?" : même valeur, la traverse est parallèle.":" : valeur différente, la traverse n'est pas parallèle."))],traps:[TR(r6(ab/ ad),"On divise AD par AB (le petit par le grand)."),TR(r6(ad/ ae),"Le rapport compare deux longueurs du MÊME côté : AD et AB.")]});},
],
2:[
()=>{const[ad,ab,ae]=pk([[2.4,6,3],[1.8,4.5,2],[3.2,8,2.5],[1.5,6,2.2]]),ac=r6(ae*ab/ ad);
return Qv(M("D \\in [AB]")+", "+M("E \\in [AC]")+", "+M("AD = "+N(ad))+", "+M("AB = "+N(ab))+" et "+M("AE = "+N(ae))+" (en cm). Quelle doit être "+M("AC")+" pour que "+M("(DE) \\parallel (BC)")+" ?",ac,
M("\\frac{AD}{AB} = \\frac{"+N(ad)+"}{"+N(ab)+"} = "+N(ad/ ab))+" ; "+M("AC = "+N(ae)+" : "+N(ad/ ab)+" = "+N(ac))+" cm.",
{ctx:"decimaux",fig:GF.thales(ad/ ab,{AD:N(ad),AB:N(ab),AE:N(ae),AC:"?"}),guide:[GS("Rapport "+M("\\frac{AD}{AB}")+" en décimal ?",r6(ad/ ab),M(N(ad/ ab))+"."),GS(M("AC = AE :")+" ce rapport = ?",ac,M(N(ac))+" cm.")],traps:[TR(r6(ae*ad/ ab),"AC est plus long que AE : on divise par le rapport (plus petit que 1).")]});},
()=>{const[a,b,c,d]=pk([[3,7,4,10],[4,9,5,12],[2,5,3,9],[5,12,3,8],[4,11,3,9]]);
return Qv(M("D \\in [AB]")+" et "+M("E \\in [AC]")+" avec "+M("AD = "+a)+", "+M("AB = "+b)+", "+M("AE = "+c)+", "+M("AC = "+d)+". Calcule "+M("AD \\cdot AC - AE \\cdot AB")+". (Si ce n'est pas 0, les droites "+M("(DE)")+" et "+M("(BC)")+" ne sont pas parallèles.)",a*d-c*b,
M(a+" \\cdot "+d+" - "+c+" \\cdot "+b+" = "+(a*d-c*b))+" ≠ 0 : les rapports sont différents, "+M("(DE)")+" et "+M("(BC)")+" ne sont pas parallèles (contraposée de Thalès).",
{ctx:"contraposee",fig:GF.thales(a/ b,{AD:a+"",AB:b+"",AE:c+"",AC:d+"",kE:c/ d}),guide:[GS(M("AD \\cdot AC")+" = ?",a*d,M(a*d)+"."),GS(M("AE \\cdot AB")+" = ?",c*b,M(c*b)+"."),GS("Différence ?",a*d-c*b,M(a*d-c*b)+".")],traps:[TR(c*b-a*d,"Dans l'ordre demandé : AD · AC − AE · AB.")]});},
],
3:[
()=>{const k=pk([2,3,4]),ad=R.int(2,5),ae=R.int(2,6),bc=2*R.int(3,9);if(ad===ae||!tri(ad*k,ae*k,bc))return null;
return Qv(M("D \\in [AB]")+", "+M("E \\in [AC]")+", "+M("AD = "+ad)+", "+M("AB = "+ad*k)+", "+M("AE = "+ae)+", "+M("AC = "+ae*k)+" et "+M("BC = "+bc)+". Montre que "+M("(DE) \\parallel (BC)")+", puis calcule "+M("DE")+".",bc/ k,
M("\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{1}{"+k+"}")+" : parallèles (réciproque). Puis "+M("DE = "+bc+" : "+k+" = "+(Number.isInteger(bc/ k)?bc/ k:"\\frac{"+bc+"}{"+k+"} \\approx "+N(Math.round((bc/ k)*100)/ 100)))+".",
{ctx:"prouver-calculer",fig:GF.thales(1/ k,{AD:ad+"",AE:ae+"",BC:bc+"",DE:"?"}),guide:[GS(M("\\frac{AD}{AB}")+" = ? (fraction)",1/ k,M("\\frac{1}{"+k+"}")+"."),GS(M("\\frac{AE}{AC}")+" = ? (même valeur : parallèles)",1/ k,M("\\frac{1}{"+k+"}")+"."),GS(M("DE")+" = ?",bc/ k,M(Number.isInteger(bc/ k)?bc/ k:"\\frac{"+bc+"}{"+k+"}")+".")],traps:[TR(bc*k,"DE est le petit côté : on divise.")]});},
()=>{const ad=R.int(2,6),db=R.int(3,9),ae=R.int(2,6);if(ad===ae)return null;const ec=ae*db/ ad,gd=((u,v)=>{while(v)[u,v]=[v,u%v];return u;})(ae*db,ad),ecT=Math.abs(ec*1e4-Math.round(ec*1e4))<1e-6?N(ec):"\\frac{"+(ae*db)/ gd+"}{"+ad/ gd+"} \\approx "+N(Math.round(ec*100)/ 100);
return Qv(M("D \\in [AB]")+", "+M("E \\in [AC]")+", "+M("AD = "+ad)+", "+M("DB = "+db)+", "+M("AE = "+ae)+". Quelle longueur "+M("EC")+" faut-il pour que "+M("(DE) \\parallel (BC)")+" ? (fraction ou décimal)",ec,
M("\\frac{EC}{AE} = \\frac{DB}{AD}")+" : "+M("EC = "+ae+" \\cdot \\frac{"+db+"}{"+ad+"} = "+ecT)+".",{ctx:"EC",fig:GF.thales(ad/(ad+db),{AD:ad+"",DB:db+"",AE:ae+"",EC:"?"}),guide:[GS("Rapport "+M("\\frac{DB}{AD}")+" ?",db/ ad,M("\\frac{"+db+"}{"+ad+"}")+"."),GS(M("EC")+" = ?",ec,M(ecT)+".")],traps:[TR(r6(ae*ad/ db),"Même ordre : DB/AD = EC/AE.")]});},
()=>{const cs=[0,1,2,3].map(()=>{const k=pk([1.25,1.5,2.5,0.8].filter((x)=>x>1)),a=R.int(2,9),b=R.int(2,9),ok=R.rand()<0.5;return[a,r6(a*k),b,r6(b*k+(ok?0:pk([-0.1,0.1,0.2]))),ok];}),n=cs.filter((c)=>c[4]).length;
return Qv("Combien de ces configurations donnent "+M("(DE) \\parallel (BC)")+" ? "+cs.map((c,i)=>"("+(i+1)+") "+M("AD = "+c[0]+", AB = "+N(c[1])+", AE = "+c[2]+", AC = "+N(c[3]))).join(" ; "),n,
cs.map((c,i)=>"("+(i+1)+") "+M(c[0]+" \\cdot "+N(c[3])+(c[4]?" = ":" \\neq ")+c[2]+" \\cdot "+N(c[1]))).join(" ; ")+" (produits en croix) : "+n+".",
{ctx:"compter-decimaux",shownOk:true,fig:GF.thales(0.45,{AD:"AD",AE:"AE"}),guide:[GS("Astuce : compare les produits en croix "+M("AD \\cdot AC")+" et "+M("AE \\cdot AB")+". Cas (1) : "+M("AD \\cdot AC")+" = ?",r6(cs[0][0]*cs[0][3]),M(N(cs[0][0]*cs[0][3]))+"."),GS("Nombre de cas parallèles ?",n,n+".")],traps:[TR(4,"Un petit écart suffit : pas parallèles."),TR(n===0?1:n-1,"Vérifie chaque cas.")]});},
()=>{const k=pk([1.5,2.5,2,3]),ad=R.int(2,6),ae=R.int(2,6),de=R.int(2,7);if(ad===ae)return null;if(!tri(ad,ae,de))return null;const ab=r6(ad*k),ac=r6(ae*k),bc=r6(de*k);
return Qv("Configuration « papillon » : "+M("(BD)")+" et "+M("(CE)")+" se coupent en "+M("A")+". "+M("AD = "+ad)+", "+M("AB = "+N(ab))+", "+M("AE = "+ae)+", "+M("AC = "+N(ac))+" et "+M("DE = "+de)+". Vérifie que "+M("(DE) \\parallel (BC)")+", puis calcule "+M("BC")+".",bc,
M("\\frac{AB}{AD} = \\frac{AC}{AE} = "+N(k))+" : parallèles (réciproque). "+M("BC = "+de+" \\cdot "+N(k)+" = "+N(bc))+".",
{ctx:"papillon-BC",fig:thf(["A","D","B","E","C"],1/ k,true,{XY:ad+"",XZ:L(ab),XW:ae+"",XV:L(ac),YW:de+"",ZV:"?"}),guide:[GS(M("\\frac{AB}{AD}")+" (décimal) ?",k,M(N(k))+"."),GS(M("\\frac{AC}{AE}")+" (même valeur : parallèles) ?",k,M(N(k))+"."),GS(M("BC")+" = ?",bc,M(N(bc))+".")],traps:[TR(r6(de/ k),"BC est du côté des grandes longueurs (AB, AC) : on multiplie."),TR(r6(de+ab-ad),"Thalès conserve les rapports, pas les différences.")]});}
],
};


const SIM={
1:[
()=>{
const k=pk([1.5,2,2.5,3]);let a,b,c;do{a=R.int(2,8);b=R.int(3,9);c=R.int(3,9);}while(!tri(a,b,c)||new Set([a,b,c]).size<3||a+b<c+2||a+c<b+2||b+c<a+2);
return Qv("Deux triangles sont semblables. Les côtés du petit mesurent "+M(a)+", "+M(b)+" et "+M(c)+" cm. Le côté du grand qui correspond à "+M(a)+" cm mesure "+T(a*k)+" cm. Combien mesure le côté du grand qui correspond à "+M(b)+" cm ?",r6(b*k),
"Rapport "+M(N(a*k)+" : "+a+" = "+N(k))+" ; "+M(b+" \\cdot "+N(k)+" = "+N(b*k))+" cm.",
{ctx:"cote",fig:FIG.simTri([a,b,c].map((v)=>v+""),[L(a*k),"?",""]),guide:[GS("Rapport d'agrandissement ?",k,M(N(k))+"."),GS("Côté cherché ?",r6(b*k),M(N(b*k))+" cm.")],traps:[TR(b+a*k-a,"On multiplie par le rapport, on n'ajoute pas la différence.")]});},
()=>{const a=R.int(2,9),k=pk([2,3,1.5,2.5,4]);
return Qv("Un triangle est agrandi : un côté de "+M(a)+" cm devient "+T(a*k)+" cm. Quel est le rapport d'agrandissement ?",k,M(N(a*k)+" : "+a+" = "+N(k))+".",
{ctx:"rapport",guide:[GS("Le rapport, c'est nouvelle longueur ÷ ancienne : "+M(N(a*k)+" : "+a)+" = ?",k,M(N(k))+".")],traps:[TR(r6(1/ k),"Grande ÷ petite pour un agrandissement."),TR(r6(a*k-a),"C'est l'augmentation de longueur, pas le rapport.")]});},
()=>{const e=pk([25000,50000,10000,20000]),c=pk([3,4,6,8,2.5]),m=r6(c*e/ 100);
return Qv("Sur une carte à l'échelle "+M("1\\,:\\,"+String(e).replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}"))+", deux villages sont à "+T(c)+" cm. Quelle est la distance réelle, en m ?",m,
M(N(c)+" \\cdot "+e+" = "+N(c*e))+" cm, soit "+M(N(m))+" m.",{ctx:"carte",guide:[GS("Distance réelle en cm ?",r6(c*e),M(N(c*e))+" cm."),GS("En m (÷ 100) ?",m,M(N(m))+" m.")],traps:[TR(r6(c*e),"Convertis les cm en m."),TR(r6(c*e/ 100000),"Ça, ce sont des km ; on demande des m.")]});},
],
2:[
()=>{const k=pk([1.5,2,2.5,3,4]),A=R.int(3,20);
return Qv("On agrandit une figure de rapport "+T(k)+". Son aire était de "+M(A)+" cm². Quelle est la nouvelle aire (en cm²) ?",r6(A*k*k),"Les aires sont multipliées par "+M(N(k)+"^2 = "+N(k*k))+" : "+M(A+" \\cdot "+N(k*k)+" = "+N(A*k*k))+" cm².",
{ctx:"aire",guide:[GS("Les aires sont multipliées par "+M("k^2")+". "+M(N(k)+"^2")+" = ?",r6(k*k),M(N(k*k))+"."),GS("Nouvelle aire ?",r6(A*k*k),M(N(A*k*k))+" cm².")],traps:[TR(r6(A*k),"Les aires ne sont pas multipliées par k, mais par k²."),TR(r6(A*k*k*k),"k³, c'est pour les volumes.")]});},
()=>{const k=pk([2,3,4,5]),A=R.int(2,12);
return Qv("Deux figures semblables ont pour aires "+M(A)+" cm² et "+M(A*k*k)+" cm². Quel est le rapport d'agrandissement des longueurs ?",k,"Rapport des aires "+M(A*k*k+" : "+A+" = "+k*k)+" = "+M("k^2")+", donc "+M("k = "+k)+".",
{ctx:"kdepuisaire",guide:[GS("Rapport des aires ?",k*k,M(k*k)+"."),GS("Les longueurs : racine carrée. "+M("k")+" = ?",k,M("\\sqrt{"+k*k+"} = "+k)+".")],traps:[TR(k*k,"C'est le rapport des aires ; celui des longueurs est sa racine carrée.")]});},
()=>{const k=pk([1.5,2,2.5,3]),p=R.int(12,40);
return Qv("Un polygone de périmètre "+M(p)+" cm est agrandi de rapport "+T(k)+". Quel est le nouveau périmètre (en cm) ?",r6(p*k),"Les longueurs (et donc le périmètre) sont multipliées par "+M(N(k))+" : "+M(N(p*k))+" cm.",
{ctx:"perimetre",guide:[GS("Le périmètre est une longueur : multiplié par "+M("k")+" ou "+M("k^2")+" ? Tape le facteur.",k,M(N(k))+"."),GS("Nouveau périmètre ?",r6(p*k),M(N(p*k))+" cm.")],traps:[TR(r6(p*k*k),"\\(k^2\\), c'est pour les aires ; le périmètre est une longueur.")]});},
],
3:[
()=>{
const[e,V,obj]=pk([[50,R.int(2,12),"d'une citerne"],[20,R.int(10,40),"d'un aquarium"],[50,R.int(4,16),"d'une cuve à vin"]]);
return Qv("La maquette "+obj+" est à l'échelle "+M("1\\,:\\,"+e)+". Son volume est de "+M(V)+" cm³. Quel est le volume réel, en litres ?",(V*e**3)/ 1000,"Les volumes sont multipliés par "+M(e+"^3 = "+N(e**3))+" : "+M(V+" \\cdot "+N(e**3)+" = "+N(V*e**3))+" cm³ "+M("= "+N((V*e**3)/ 1000))+" L.",
{ctx:"maquette",guide:[GS("Facteur des volumes "+M(e+"^3")+" ?",e**3,M(N(e**3))+"."),GS("Volume réel en cm³ ?",V*e**3,M(N(V*e**3))+" cm³."),GS("En litres (÷ 1000) ?",(V*e**3)/ 1000,M(N((V*e**3)/ 1000))+" L.")],traps:[TR((V*e*e)/ 1000,"Les volumes sont multipliés par \\(k^3\\)."),TR(V*e**3,"Convertis en litres (1 L = 1000 cm³).")]});},
()=>{const k=pk([2,3,4]),A=R.int(2,12),p=A+R.int(5,9);
return Qv("Deux figures semblables ont pour aires "+M(A)+" cm² et "+M(A*k*k)+" cm². Le périmètre de la petite est "+M(p)+" cm. Quel est le périmètre de la grande (en cm) ?",p*k,
M("k^2 = "+k*k)+", donc "+M("k = "+k)+" ; périmètre "+M(p+" \\cdot "+k+" = "+p*k)+" cm.",{ctx:"aire-perimetre",guide:[GS("Rapport des aires ?",k*k,M(k*k)+"."),GS(M("k")+" ?",k,M(k)+"."),GS("Périmètre de la grande ?",p*k,M(p*k)+" cm.")],traps:[TR(p*k*k,"Le périmètre est une longueur : × k, pas × k².")]});},
()=>{const oa=R.int(2,6),k=pk([2,2.5,3,1.5]),ab=R.int(3,8);
return Qv("L'homothétie de centre "+M("O")+" et de rapport "+T(k)+" envoie "+M("A")+" sur "+M("A'")+" et "+M("B")+" sur "+M("B'")+". "+M("OA = "+oa)+" cm et "+M("AB = "+ab)+" cm. Calcule "+M("AA'")+" (en cm).",r6(oa*(k-1)),
M("OA' = "+N(k)+" \\cdot "+oa+" = "+N(oa*k))+", donc "+M("AA' = OA' - OA = "+N(oa*(k-1)))+" cm ("+M("A")+" et "+M("A'")+" sont du même côté de "+M("O")+").",
{ctx:"homothetie",guide:[GS(M("OA'")+" = ?",r6(oa*k),M(N(oa*k))+" cm."),GS(M("AA' = OA' - OA")+" = ?",r6(oa*(k-1)),M(N(oa*(k-1)))+" cm.")],traps:[TR(r6(oa*k),"C'est OA' ; on demande la distance AA'."),TR(r6(ab*k),"AB n'intervient pas ici.")]});},
],
};

const PROBS={

thales:[
()=>{const[cx,big,def,Hs]=pk([["tour","d'une tour","de la tour",[30,36,40,45,48,54,60]],["clocher","du clocher du village","du clocher",[24,27,30,36,42]],["sapin","d'un grand sapin","du sapin",[15,16,18,20,24]]]),[ref,h1,rd]=pk([["un panneau de",2,"du panneau"],["un bâton de",1,"du bâton"],["un piquet de",1.5,"du piquet"]]);
let H=30,r=0.75;for(let t=0;t<60;t++){const HH=pk(Hs),rr=pk([0.5,0.75,1.25,1.5,0.8]);if(Number.isInteger(r6((HH*100)/ h1))&&Number.isInteger(r6(HH*rr*100))){H=HH;r=rr;break;}}
const s1=r6(h1*r),S=r6(H*r),h3=pk([4,5,6,8,9,10,12].filter((z)=>z<H)),s3=r6(h3*r);
return Object.assign(P("Au même moment, "+ref+" "+M(N(h1))+" m de haut a une ombre de "+M(N(s1))+" m, et l'ombre "+big+" mesure "+M(N(S))+" m.",
[["a) Combien de fois l'ombre "+def+" est-elle plus longue que celle "+rd+" ?",r6(S/ s1)],["b) Hauteur "+def+" (m)",H],["c) Longueur de l'ombre d'un arbre de "+h3+" m, au même moment (m)",s3]],
["Les rayons du soleil sont parallèles : hauteur et ombre sont proportionnelles.","Hauteur ÷ ombre est la même pour tous : "+L(h1)+" ÷ "+L(s1)+"."],
"a) "+M(N(S)+" : "+N(s1)+" = "+N(r6(S/ s1)))+" ; b) "+M(N(h1)+" \\cdot "+N(r6(S/ s1))+" = "+H)+" m ; c) "+M(h3+" \\cdot \\frac{"+N(s1)+"}{"+N(h1)+"} = "+N(s3))+" m."),{ctx:cx,fig:GF.shadows(h1,s1,S,{h:L(h1)+" m",s:L(s1)+" m",S:L(S)+" m",H:"?"})});},
()=>{let a=4,b=6,c=5,d=3;for(let t=0;t<80;t++){const aa=R.int(2,8),k=pk([1.5,2,2.5,3,4]),bb=r6(aa*(k-1)),cc=R.int(2,9),dd=R.int(2,9);if(Number.isInteger(bb)&&cc!==aa&&tri(aa,cc,dd)&&Number.isInteger(r6(cc*k*10))&&Number.isInteger(r6(dd*k*10))){a=aa;b=bb;c=cc;d=dd;break;}}
const k=(a+b)/ a,AC=r6(c*k),BC=r6(d*k),per=r6(b+BC+(AC-c)+d),[cx,txt,u]=pk([["triangle","Dans un triangle ABC, D ∈ [AB], E ∈ [AC] et (DE) ∥ (BC) ; AD = #a, DB = #b, AE = #c et DE = #d (en cm).","cm"],
["charpente","La ferme d'une charpente est un triangle ABC ; une poutre [DE] est parallèle à la base [BC], avec D ∈ [AB] et E ∈ [AC]. On mesure AD = #a m, DB = #b m, AE = #c m et DE = #d m.","m"],
["voile","Une voile triangulaire ABC est renforcée par une latte [DE] parallèle à son bord [BC], avec D ∈ [AB] et E ∈ [AC] : AD = #a dm, DB = #b dm, AE = #c dm et DE = #d dm.","dm"]]);
return Object.assign(P(txt.replace("#a",L(a)).replace("#b",L(b)).replace("#c",L(c)).replace("#d",L(d)),[["a) AB ("+u+")",a+b],["b) AC ("+u+")",AC],["c) BC ("+u+")",BC],["d) Périmètre du trapèze DECB ("+u+")",per]],
["AB = AD + DB ; rapport d'agrandissement AB ÷ AD = "+L(k)+".","Trapèze : DB + BC + CE + ED, avec CE = AC − AE."],
"a) "+M(a+" + "+L(b)+" = "+(a+b))+" ; rapport "+M(N(a+b)+" : "+a+" = "+N(k))+" ; b) "+M(c+" \\cdot "+N(k)+" = "+N(AC))+" ; c) "+M(d+" \\cdot "+N(k)+" = "+N(BC))+" ; d) "+M(N(b)+" + "+N(BC)+" + "+N(r6(AC-c))+" + "+d+" = "+N(per))+" "+u+"."),{ctx:cx,fig:GF.thales(a/(a+b),{AD:L(a),DB:L(b),AE:L(c),DE:L(d)})});},
()=>{const[cx,what]=pk([["etang","la largeur BC d'un étang"],["riviere","la largeur BC d'une rivière"],["ravin","la largeur BC d'un ravin"]]),ad=R.int(3,8),db=R.int(10,40),de=R.int(4,12),bc=(de*(ad+db))/ ad;
return Object.assign(P("Pour mesurer "+what+", on plante des piquets : "+M("(DE) \\parallel (BC)")+", D sur [AB], E sur [AC], "+M("AD = "+ad)+" m, "+M("DB = "+db)+" m et "+M("DE = "+de)+" m.",
[["a) Longueur AB (m)",ad+db],["b) Largeur BC (m, au centième)",Math.round(r6(bc*100))/ 100,0.01]],
["Thalès : le petit triangle ADE et le grand triangle ABC.","BC ÷ DE = AB ÷ AD."],
"a) "+M(ad+" + "+db+" = "+(ad+db))+" m ; b) "+M("BC = "+de+" \\cdot \\frac{"+(ad+db)+"}{"+ad+"} \\approx "+N(Math.round(bc*100)/ 100))+" m."),{ctx:cx,fig:GF.thales(ad/(ad+db),{AD:ad+" m",DB:db+" m",DE:de+" m",BC:"?"})});},
],
thalesrec:[
()=>P("D ∈ [AB], E ∈ [AC] avec AD = 3, AB = 7,5, AE = 4, AC = 10.",[["a) AD/AB (décimal)",0.4],["b) AE/AC (décimal)",0.4],["c) Si BC = 12, que vaut DE ?",4.8]],["Rapports égaux : parallèles.","DE = BC · 0,4."],"a) et b) 0,4, donc (DE) ∥ (BC) ; c) "+M("4{,}8")+"."),
()=>P("Pour vérifier qu'une étagère est parallèle au sol, on mesure : AD = 30 cm, AB = 75 cm sur un montant, AE = 32 cm, AC = 80 cm sur l'autre.",[["a) AD · AC",2400],["b) AE · AB",2400],["c) Différence (0 si parallèle)",0]],["Produits en croix.","Égaux : réciproque de Thalès."],"Produits égaux (2400) : l'étagère est parallèle."),
],
simil:[
()=>P("Une photo de 10 cm × 15 cm est agrandie en 25 cm de large.",[["a) Rapport d'agrandissement",2.5],["b) Nouvelle longueur (cm)",37.5],["c) Par combien l'aire est-elle multipliée ?",6.25]],["25 ÷ 10.","Aire : k²."],"a) 2,5 ; b) 37,5 cm ; c) 6,25."),
()=>P("Une maquette de voiture est à l'échelle "+M("1\\,:\\,20")+".",[["a) Longueur réelle si la maquette mesure 22 cm (m)",4.4],["b) Une vitre de 30 cm² sur la maquette : aire réelle (m²)",1.2],["c) Un réservoir de 6 cm³ sur la maquette : volume réel (L)",48]],["Longueurs × 20, aires × 400, volumes × 8000.","1 m² = 10'000 cm² ; 1 L = 1000 cm³."],"a) 4,4 m ; b) 12'000 cm² = 1,2 m² ; c) 48'000 cm³ = 48 L."),
],
};


TH[2].push(()=>{const k=R.pick([2,3]),ad=R.int(2,5),ab=ad*k,db=ab-ad,de=R.int(2,6),bc=de*k,w=R.pick(["Sam","Lina","Noé","Inès","Yanis","Léa"]),faux=r6((de*db)/ ad);
return Qv("Dans un triangle "+M("ABC")+", "+cfg+", avec "+M("AD = "+ad)+", "+M("DB = "+db)+" et "+M("DE = "+de)+" (en cm). "+w+" écrit : « "+M("\\frac{AD}{DB} = \\frac{DE}{BC}")+", donc "+M("BC = "+de+" \\cdot \\frac{"+db+"}{"+ad+"}")+" ». Trouve l'erreur, puis calcule "+M("BC")+".",bc,
"Erreur : Thalès compare le petit triangle "+M("ADE")+" au grand "+M("ABC")+" : "+M("\\frac{AD}{AB} = \\frac{DE}{BC}")+", avec "+M("AB = AD + DB = "+ab)+". Donc "+M("BC = "+de+" \\cdot \\frac{"+ab+"}{"+ad+"} = "+bc)+" cm.",
{ctx:"erreur",fig:GF.thales(1/ k,{AD:ad+"",DB:db+"",DE:de+"",BC:"?"}),guide:[GS("Le grand triangle a pour côté "+M("AB = AD + DB")+" = ?",ab,M(ab)+" cm."),GS("Rapport d'agrandissement "+M("AB : AD")+" ?",k,M(k)+"."),GS(M("BC = DE \\cdot "+k)+" = ?",bc,M(bc)+" cm.")],
traps:[TRAP(faux,"C'est le calcul de "+w+" : "+M("DB")+" n'est pas un côté du grand triangle, c'est "+M("AB")+" qu'il faut.")]});});

SIM[2].push(()=>{const k=pk([2,3,1.5,2.5,4]),A=2*R.int(3,15),v=r6(A*k*k),faux=r6(A*k),w=R.pick(["Sam","Lina","Noé","Inès","Yanis","Léa"]),c=pk([["Un logo","logo"],["Une photo","photo"],["Le dessin d'un jardin","jardin"],["Un panneau","panneau"]]);
return Qv(c[0]+" a une aire de "+M(A)+" cm². On l'agrandit : toutes les longueurs sont multipliées par "+M(N(k))+". "+w+" écrit : « nouvelle aire : "+M(A+" \\cdot "+N(k)+" = "+N(faux))+" cm² ». Trouve l'erreur, puis donne la nouvelle aire (en cm²).",v,
"Erreur : une aire est un produit de deux longueurs, et chacune est multipliée par "+M(N(k))+" : l'aire est multipliée par "+M(N(k)+"^2 = "+N(k*k))+". "+M(A+" \\cdot "+N(k*k)+" = "+N(v))+" cm².",
{ctx:"erreur",guide:[GS("Par combien l'aire est-elle multipliée ? ("+M("k^2")+")",k*k,M(N(k)+"^2 = "+N(k*k))+"."),GS("Nouvelle aire ?",v,M(A+" \\cdot "+N(k*k)+" = "+N(v))+" cm².")],
traps:[TR(faux,"C'est le résultat de "+w+" : longueurs × "+N(k).replace("{,}",",")+", mais aires × "+N(k*k).replace("{,}",",")+".")]});});







const NAMES=[["A","D","B","E","C"],["S","M","R","N","T"],["O","E","F","G","H"],["I","J","L","K","N"],["P","U","V","R","S"],["F","E","B","A","C"]].map((n)=>n);


const thf=(nm,k,pap,labs={},kW)=>{
const[X,Y,Z,W,V]=nm,c=(v)=>Math.max(pap?0.6:0.35,Math.min(pap?1.6:0.75,v)),s=c(k),sW=kW?(c(k)*kW)/ k:s,f=pap?-1:1;
const Zp=pap?[6,-3.6]:[6,-4],Vp=pap?[6.4,3.4]:[7.5,1.5],P={X:[0,0],Z:Zp,V:Vp,Y:[Zp[0]*s*f,Zp[1]*s*f],W:[Vp[0]*sW*f,Vp[1]*sW*f]};
const g=GEO();["X","Z","V","Y","W"].forEach((r)=>g.pt(nm["XYZWV".indexOf(r)],...P[r]));
if(pap)g.seg(Y,Z).seg(W,V).seg(Z,V);else g.poly([X,Z,V]);
g.seg(Y,W,{cls:"f-accent",w:2});
for(const[key,lab]of Object.entries(labs))if(lab)g.side(P[key[0]],P[key[1]],lab,{inside:pap&&(key==="XY"||key==="XW")});
return g.svg(pap?"configuration de Thalès (papillon)":"configuration de Thalès");
};
const seg=(nm,r)=>r.split("").map((x)=>nm["XYZWV".indexOf(x)]).join("");
const cfgT=(nm,pap)=>pap?"Les droites "+M("("+seg(nm,"YZ")+")")+" et "+M("("+seg(nm,"WV")+")")+" se coupent en "+M(nm[0])+", et "+M("("+seg(nm,"YW")+") \\parallel ("+seg(nm,"ZV")+")")+"."
:M(nm[1]+" \\in ["+seg(nm,"XZ")+"]")+", "+M(nm[3]+" \\in ["+seg(nm,"XV")+"]")+" et "+M("("+seg(nm,"YW")+") \\parallel ("+seg(nm,"ZV")+")")+".";
const fr=(nm,a,b)=>"\\frac{"+seg(nm,a)+"}{"+seg(nm,b)+"}";
const who=()=>pk(["Lina","Noé","Inès","Yanis","Mia","Sam","Léa"]);
const shuffle=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,fig:o.fig,guide:o.guide||[GS("Numéro de la bonne réponse ?",k,"("+k+").")],traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};



const egalite=()=>{const nm=pk(NAMES),pap=R.rand()<0.45,k=pap?pk([0.6,0.8,1.3]):pk([0.4,0.5,0.6]);
const good=M(fr(nm,"XY","XZ")+" = "+fr(nm,"XW","XV")+" = "+fr(nm,"YW","ZV")),opts=shuffle([
[good,true,""],
[M(fr(nm,"XY","YZ")+" = "+fr(nm,"XW","WV")+" = "+fr(nm,"YW","ZV")),false,"on compare des côtés des DEUX triangles ("+seg(nm,"XYW")+" et "+seg(nm,"XZV")+"), pas des morceaux de segment comme "+seg(nm,"YZ")+"."],
[M(fr(nm,"XY","XZ")+" = "+fr(nm,"XV","XW")+" = "+fr(nm,"YW","ZV")),false,"le 2e rapport est à l'envers : chaque rapport met le côté du petit triangle en haut."],
[M(fr(nm,"XY","XZ")+" = "+fr(nm,"XW","XV")+" = "+fr(nm,"ZV","YW")),false,"le 3e rapport est à l'envers : "+seg(nm,"YW")+" (petit triangle) va en haut."]]);
return choose(cfgT(nm,pap)+" Quelle égalité de rapports (théorème de Thalès) est juste ?",opts,
"Les triangles "+M(seg(nm,"XYW"))+" et "+M(seg(nm,"XZV"))+" ont leurs côtés proportionnels : "+good+" (côtés du triangle "+M(seg(nm,"XYW"))+" en haut).",
{ctx:"egalite",fig:thf(nm,k,pap),guide:[GS("Repère les deux triangles : "+M(seg(nm,"XYW"))+" et "+M(seg(nm,"XZV"))+". Chaque rapport = côté du premier ÷ côté correspondant du second. Numéro de la bonne égalité ?",opts.findIndex((x)=>x[1])+1,good+".")]});};

const papillon1=()=>{const nm=pk(NAMES),k=pk([2,3]),xy=R.int(2,6),yw=R.int(2,7),xz=xy*k,zv=yw*k,askBig=R.rand()<0.6;
const q0=cfgT(nm,true)+" "+M(seg(nm,"XY")+" = "+xy)+", "+M(seg(nm,"XZ")+" = "+xz)+" et "+M(askBig?seg(nm,"YW")+" = "+yw:seg(nm,"ZV")+" = "+zv)+" (en cm). Calcule "+M(askBig?seg(nm,"ZV"):seg(nm,"YW"))+".";
const v=askBig?zv:yw;
return Qv(q0,v,"Thalès (papillon) : "+M(fr(nm,"XY","XZ")+" = "+fr(nm,"YW","ZV"))+", rapport "+M(xz+" : "+xy+" = "+k)+", donc "+M((askBig?seg(nm,"ZV")+" = "+yw+" \\cdot "+k:seg(nm,"YW")+" = "+zv+" \\div "+k)+" = "+v)+" cm.",
{ctx:"papillon",fig:thf(nm,1/ k,true,{XY:xy+"",XZ:xz+"",YW:askBig?yw+"":"?",ZV:askBig?"?":zv+""}),
guide:[GS("Rapport "+M(seg(nm,"XZ")+" : "+seg(nm,"XY"))+" ?",k,M(k)+"."),GS(M(askBig?seg(nm,"ZV"):seg(nm,"YW"))+" = ?",v,M(v)+" cm.")],
traps:[TR(askBig?yw/ k:zv*k,askBig?seg(nm,"ZV")+" est en face du plus long côté "+seg(nm,"XZ")+" : il est plus long que "+seg(nm,"YW")+".":seg(nm,"YW")+" est le petit côté : on divise."),TR(askBig?yw+xz-xy:zv-(xz-xy),"Thalès conserve les rapports, pas les différences.")]});};

const papillonDec=()=>{const nm=pk(NAMES),[xy,xz,xw]=pk([[2.4,6,3],[1.5,4.5,2.2],[3.2,8,2.5],[1.8,4.5,2.6],[2,5,3.4],[1.2,3,2.1]]),k=r6(xz/ xy),xv=r6(xw*k);
return Qv(cfgT(nm,true)+" "+M(seg(nm,"XY")+" = "+N(xy))+", "+M(seg(nm,"XZ")+" = "+N(xz))+" et "+M(seg(nm,"XW")+" = "+N(xw))+" (en cm). Calcule "+M(seg(nm,"XV"))+".",xv,
M(fr(nm,"XV","XW")+" = "+fr(nm,"XZ","XY")+" = \\frac{"+N(xz)+"}{"+N(xy)+"} = "+N(k))+", donc "+M(seg(nm,"XV")+" = "+N(xw)+" \\cdot "+N(k)+" = "+N(xv))+" cm.",
{ctx:"papillon-dec",fig:thf(nm,xy/ xz,true,{XY:L(xy),XZ:L(xz),XW:L(xw),XV:"?"}),
guide:[GS("Rapport "+M(fr(nm,"XZ","XY"))+" (décimal) ?",k,M(N(k))+"."),GS(M(seg(nm,"XV"))+" = ?",xv,M(N(xv))+" cm.")],
traps:[TR(r6(xw/ k),"Le grand triangle est du côté de "+seg(nm,"XZ")+" : "+seg(nm,"XV")+" est plus long que "+seg(nm,"XW")+"."),TR(r6(xw+xz-xy),"Rapports, pas différences.")]});};

const papillonSomme=()=>{const nm=pk(NAMES);let xy,xz,xw,xv,k;do{[xy,xz]=pk([[4,6],[2,5],[3,4.5],[4,10],[2.5,4],[6,9]]);xw=pk([3,4.5,2,5,6,3.5]);k=xz/ xy;xv=r6(xw*k);}while(!Number.isInteger(r6(xv*10))||xw===xy);
const wv=r6(xw+xv);
return Qv(cfgT(nm,true)+" "+M(seg(nm,"XY")+" = "+N(xy))+", "+M(seg(nm,"XZ")+" = "+N(xz))+" et "+M(seg(nm,"XW")+" = "+N(xw))+" (en cm). Calcule la longueur "+M(seg(nm,"WV"))+".",wv,
"D'abord "+M(seg(nm,"XV")+" = "+N(xw)+" \\cdot "+fr(nm,"XZ","XY")+" = "+N(xw)+" \\cdot \\frac{"+N(xz)+"}{"+N(xy)+"} = "+N(xv))+" cm. "+M(nm[0])+" est entre "+M(nm[3])+" et "+M(nm[4])+" : "+M(seg(nm,"WV")+" = "+N(xw)+" + "+N(xv)+" = "+N(wv))+" cm.",
{ctx:"papillon-somme",fig:thf(nm,xy/ xz,true,{XY:L(xy),XZ:L(xz),XW:L(xw)}),
guide:[GS(M(seg(nm,"XV"))+" (Thalès) = ?",xv,M(N(xv))+" cm."),GS(M(seg(nm,"WV")+" = "+seg(nm,"WX")+" + "+seg(nm,"XV"))+" = ?",wv,M(N(wv))+" cm.")],
traps:[TR(xv,"C'est "+seg(nm,"XV")+" ; le segment "+seg(nm,"WV")+" va d'un bout à l'autre, en passant par "+nm[0]+"."),TR(r6(xv-xw),"Dans le papillon, "+nm[0]+" est ENTRE "+nm[3]+" et "+nm[4]+" : on additionne.")]});};

const semblables=()=>{let a,b,c,k;do{a=R.int(3,8);b=R.int(3,9);c=R.int(3,9);k=pk([1.5,2,2.5,3]);}while(!tri(a,b,c)||a===b||b===c||a===c||c===b*k);
const[X,Y,Z,U,V,W]=pk([["A","B","C","D","E","F"],["K","L","M","R","S","T"],["P","Q","R","U","V","W"]]);
return Qv("Les triangles "+M(X+Y+Z)+" et "+M(U+V+W)+" ont leurs angles égaux deux à deux : "+M("\\widehat{"+X+"} = \\widehat{"+U+"}")+", "+M("\\widehat{"+Y+"} = \\widehat{"+V+"}")+", "+M("\\widehat{"+Z+"} = \\widehat{"+W+"}")+". "+M(X+Y+" = "+a)+", "+M(X+Z+" = "+b)+" et "+M(U+V+" = "+N(a*k))+" (en cm). Calcule "+M(U+W)+".",r6(b*k),
"Angles égaux : les triangles sont semblables, "+M("k = \\frac{"+U+V+"}{"+X+Y+"} = \\frac{"+N(a*k)+"}{"+a+"} = "+N(k))+". "+M(U+W+" = "+b+" \\cdot "+N(k)+" = "+N(b*k))+" cm.",
{ctx:"semblables",fig:FIG.simTri([a+"",c+"",b+""],[L(a*k),"","?"]),guide:[GS("Rapport de similitude "+M("k = \\frac{"+U+V+"}{"+X+Y+"}")+" ?",k,M(N(k))+"."),GS(M(U+W)+" (côté qui correspond à "+M(X+Z)+") = ?",r6(b*k),M(N(b*k))+" cm.")],
traps:[TR(r6(c*k),"Le côté qui correspond à "+U+W+" est "+X+Z+" (mêmes angles aux extrémités), pas "+Y+Z+"."),TR(r6(b+a*k-a),"Côtés proportionnels : on multiplie par k, on n'ajoute pas.")]});};
const semblablesAire=()=>{const k=pk([1.5,2,2.5,3,0.5]),a=R.int(3,8),A=pk([12,15,18,20,24,30]),big=k>1;
return Qv("Deux triangles semblables : un côté du premier mesure "+M(a)+" cm et le côté correspondant du second "+M(N(a*k))+" cm. L'aire du premier est de "+M(A)+" cm². Quelle est l'aire du second (en cm²) ?",r6(A*k*k),
"Rapport de similitude "+M("k = "+N(k))+" ; les aires sont multipliées par "+M("k^2 = "+N(k*k))+" : "+M(A+" \\cdot "+N(k*k)+" = "+N(A*k*k))+" cm².",
{ctx:"semblables-aire",guide:[GS("Rapport de similitude (second ÷ premier) ?",k,M(N(k))+"."),GS("Les aires sont multipliées par "+M("k^2")+" : "+M("k^2")+" = ?",r6(k*k),M(N(k*k))+"."),GS("Aire du second ?",r6(A*k*k),M(N(A*k*k))+" cm².")],
traps:[TR(r6(A*k),"Une aire est multipliée par \\(k^2\\), pas par \\(k\\)."),TR(r6(A/ k/ k),big?"Le second triangle est plus grand : son aire aussi.":"Le second triangle est plus petit : son aire aussi.")]});};

const hommeOmbre=()=>{const[h,s]=pk([[1.75,2.7],[1.6,2],[1.8,2.4],[1.5,2.5],[1.7,3.4]]),[obj,def,Hs]=pk([["d'une tour","de la tour",[48,60,72,90]],["d'un immeuble","de l'immeuble",[24,30,36,45]],["d'un grand arbre","de l'arbre",[15,18,21,24]]]);
const H0=pk(Hs),D=Math.round((H0*s)/ h),H=Math.round((h*D*10)/ s)/ 10;
return Qv("Une personne de "+M(N(h))+" m se place de sorte que l'extrémité de son ombre coïncide avec celle de l'ombre "+obj+". Son ombre mesure "+M(N(s))+" m, et l'extrémité des ombres est à "+M(D)+" m du pied "+def+". Quelle est la hauteur "+def+" (au dixième, en m) ?",H,
"Les rayons du soleil sont parallèles : configuration de Thalès de sommet l'extrémité des ombres. "+M("\\frac{H}{"+N(h)+"} = \\frac{"+D+"}{"+N(s)+"}")+", donc "+M("H = "+N(h)+" \\cdot \\frac{"+D+"}{"+N(s)+"} \\approx "+N(H))+" m.",
{ctx:"homme-ombre",round:0.1,guide:[GS("Combien de fois la grande ombre ("+D+" m) est-elle plus longue que celle de la personne ? (au centième)",r6(D/ s),M(D+" \\div "+N(s)+" \\approx "+N(Math.round((D/ s)*100)/ 100))+".",0.01),GS("Hauteur (au dixième) ?",H,M("\\approx "+N(H))+" m.",0.1)],
traps:[TR(Math.round((s*D*10)/ h)/ 10,"Le rapport se calcule sur les ombres, puis s'applique à la hauteur de la personne."),TR(Math.round((h+D-s)*10)/ 10,"Thalès conserve les rapports, pas les différences.")]});};

const puits=()=>{let h,d,x,p;do{h=pk([1.5,1.6,1.8]);d=pk([0.8,1,1.2,1.5]);x=pk([0.3,0.4,0.5,0.6]);p=r6((h*d)/ x);}while(p<2||p>8||!Number.isInteger(r6(p*100))||!Number.isInteger(r6((d/ x)*100)));
const w=who(),sx=Math.max(1,(0.55*(p+h))/(x+d)),X=(v)=>v*sx;
const fig=GEO().add([X(-x)-0.5,h+0.3],[X(d)+0.5,-p]).seg([X(-x)-0.5,0],[0,0]).seg([X(d),0],[X(d)+0.5,0]).seg([0,0],[0,-p]).seg([X(d),0],[X(d),-p]).seg([0,-p],[X(d),-p]).seg([X(-x),h],[X(d),-p],{dash:true}).seg([X(-x),h],[X(-x),0]).dot([X(-x),h]).text([X(-x),h],"œil",0,-10)
.side([X(-x),0],[X(-x),h],L(h)+" m").text([X(-x)/ 2,0],L(x)+" m",-15,16).side([0,0],[X(d),0],L(d)+" m",{inside:true}).side([X(d),0],[X(d),-p],"?").svg("puits et ligne de visée",300,220);
return Qv(w+" veut connaître la profondeur d'un puits de "+M(N(d))+" m de diamètre. Son œil est à "+M(N(h))+" m au-dessus du sol, à "+M(N(x))+" m (horizontalement) du bord du puits ; sa ligne de visée passe par ce bord et arrive au pied de la paroi opposée. Quelle est la profondeur du puits (en m) ?",p,
"Deux triangles rectangles semblables (verticales parallèles) : "+M("\\frac{P}{"+N(h)+"} = \\frac{"+N(d)+"}{"+N(x)+"}")+", donc "+M("P = "+N(h)+" \\cdot \\frac{"+N(d)+"}{"+N(x)+"} = "+N(p))+" m.",
{ctx:"puits",fig,guide:[GS("Rapport "+M("\\frac{"+N(d)+"}{"+N(x)+"}")+" (diamètre ÷ distance au bord) ?",r6(d/ x),M(N(r6(d/ x)))+"."),GS("Profondeur "+M("P = "+N(h)+" \\cdot")+" ce rapport = ?",p,M(N(p))+" m.")],
traps:[TR(r6((x*d)/ h),"Les côtés correspondants : la profondeur correspond à la hauteur de l'œil, le diamètre à la distance au bord."),TR(r6((h*x)/ d),"Le rapport est diamètre ÷ distance au bord (le grand triangle est sous le sol).")]});};



const paraChoix=(pap,dec,somme)=>()=>{const nm=pk(NAMES),yes=R.rand()<0.5;
let xy,xz,xw,xv;for(let t=0;t<50;t++){xy=dec?pk([1.5,2,2.4,2.5,3,4]):R.int(2,6);const k=pk(dec?[1.5,2.5,3,2]:[2,3,4]);xz=r6(xy*k);xw=dec?pk([1.2,1.8,2,3,3.6]):R.int(2,7);xv=r6(xw*k+(yes?0:pk(dec?[-0.5,0.5,1]:[-1,1,2])));if(xw!==xy&&xv>xw+0.5)break;}
const r1=r6(xy/ xz),r2=r6(xw/ xv),ext=somme?r6(xz-xy):null;
const data=somme?M(seg(nm,"XY")+" = "+N(xy))+", "+M(seg(nm,"YZ")+" = "+N(ext))+", "+M(seg(nm,"XW")+" = "+N(xw))+", "+M(seg(nm,"XV")+" = "+N(xv))
:M(seg(nm,"XY")+" = "+N(xy))+", "+M(seg(nm,"XZ")+" = "+N(xz))+", "+M(seg(nm,"XW")+" = "+N(xw))+", "+M(seg(nm,"XV")+" = "+N(xv));
const lst=(r)=>M(r.split("").map((x)=>nm["XYZWV".indexOf(x)]).join(", ")),al="Les points "+lst(pap?"YXZ":"XYZ")+" sont alignés dans cet ordre, ainsi que "+lst(pap?"WXV":"XWV")+".",ap=(r)=>(Math.abs(r*1e4-Math.round(r*1e4))>1e-6?" \\approx ":" = ")+N(Math.round(r*1e4)/ 1e4);
const opts=[["oui (réciproque du théorème de Thalès)",yes,"les rapports "+M(fr(nm,"XY","XZ"))+" et "+M(fr(nm,"XW","XV"))+" sont différents : ce n'est pas la réciproque qui s'applique."],["non (contraposée du théorème de Thalès)",!yes,"les deux rapports sont égaux : les droites sont parallèles (réciproque)."],["on ne peut pas savoir sans mesurer sur la figure",false,"les longueurs suffisent : on compare les rapports, le dessin peut tromper."]];
return choose(al+" "+data+". Les droites "+M("("+seg(nm,"YW")+")")+" et "+M("("+seg(nm,"ZV")+")")+" sont-elles parallèles ?",opts,
(somme?M(seg(nm,"XZ")+" = "+N(xy)+" + "+N(ext)+" = "+N(xz))+" ; ":"")+M(fr(nm,"XY","XZ")+" = \\frac{"+N(xy)+"}{"+N(xz)+"}"+ap(r1))+" et "+M(fr(nm,"XW","XV")+" = \\frac{"+N(xw)+"}{"+N(xv)+"}"+ap(r2))+(yes?" : égaux, donc les droites sont parallèles (réciproque de Thalès).":" : différents, donc les droites ne sont pas parallèles (contraposée de Thalès)."),
{ctx:pap?"papillon-oui-non":somme?"para-somme":"para-oui-non",fig:thf(nm,r1,pap,{},r2),
guide:[...(somme?[GS(M(seg(nm,"XZ")+" = "+seg(nm,"XY")+" + "+seg(nm,"YZ"))+" = ?",xz,M(N(xz))+".")]:[]),GS(M(fr(nm,"XY","XZ"))+" en décimal (au millième) ?",r1,M("\\approx "+N(Math.round(r1*1000)/ 1000))+".",0.001),GS("Compare avec "+M(fr(nm,"XW","XV"))+". Numéro de la bonne réponse ?",yes?1:2,yes?"Égaux : parallèles.":"Différents : pas parallèles.")]});};

TH[1].push(egalite,papillon1,semblables);
TH[2].push(papillonDec,hommeOmbre,semblablesAire);
TH[3].push(papillonSomme,puits);
REC[1].push(paraChoix(false,false,false));
REC[2].push(paraChoix(false,true,true),paraChoix(true,true,false));

globalThis.TH11={thf,NAMES};
globalThis.SIM11=SIM;
const ALL={thales:TH,thalesrec:REC,simil:SIM};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickForm(lv[Math.min(Math.max(d,1),3)]);
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}
Object.assign(HINTS_EXTRA,{
thales:"Avec (DE) ∥ (BC) : AD/AB = AE/AC = DE/BC. Repère le petit et le grand triangle, puis applique le même rapport.",
thalesrec:"Compare AD/AB et AE/AC (ou les produits en croix) : égaux → parallèles ; différents → pas parallèles.",
simil:"Agrandissement de rapport \\(k\\) : longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\).",
});


if(typeof TECH!=="undefined")Object.assign(TECH,{
thales:[
["Reconnaître une configuration de Thalès ou des triangles semblables, écrire les rapports",["egalite","semblables","semblables-aire","cfg-triangles","cfg-cote","cfg-para","cfg-rapport","cfg-texte","cfg-trapeze","cfg-perimetre"]],
["Calculer une longueur (triangles emboîtés)",["DE","AE","DB","decimal","erreur","trapeze","equation"]],
["Configuration papillon",["papillon","papillon-dec","papillon-somme"]],
["Problèmes : ombres, hauteurs, largeurs, profondeurs",["arbre","immeuble","mat","homme-ombre","riviere","etang","puits","ombre-fig","rampe-fig","etang-fig","visee-piquet","chambre-noire"]],
],
thalesrec:[
["Réciproque : longueur qu'il faut pour avoir des parallèles",["AC","AB","decimaux","EC"]],
["Parallèles ou non ? (réciproque, contraposée)",["para-oui-non","toit","etagere","compter","contraposee","para-somme","compter-decimaux"]],
["Papillon ; montrer le parallélisme, puis calculer",["papillon","papillon-oui-non","prouver-calculer","papillon-BC"]],
],
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{

thales:["Une configuration, un rapport (triangle, papillon, ombre, semblables)","Deux étapes, décimaux, aires de triangles semblables","Plusieurs étapes : trapèze, longueur totale, puits, rivière, équation"],
thalesrec:["Parallèles ou non ? Longueur pour avoir des parallèles","Décimaux, contraposée, point au-delà du sommet, papillon","Prouver puis calculer, produits en croix"],
simil:["Côté, rapport, échelle","Aires et périmètres","Volumes, homothétie"],
});



if(typeof VARX!=="undefined"){
const pool11=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co||f.co.includes(11)),
((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.only&&!f.lv11&&(!f.co||f.co.includes(11))));
const old=(id,lv,ctxs)=>()=>{const fs=pool11(id,lv);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return q;}return null;};
const add11=(id,lv,fns)=>{const f=()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q){q.co=[11];return q;}}return GEN[id](lv);};
f.co=[11];f.only=true;f.lv11=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).filter((g)=>!(g.only&&g.co&&g.co.includes(11))).concat([f]);};



const cfgTri=()=>{const nm=pk(NAMES),pap=R.rand()<0.5,k=pap?pk([0.6,0.8,1.3]):pk([0.4,0.5,0.6]);
const good=M(seg(nm,"XYW"))+" et "+M(seg(nm,"XZV")),opts=shuffle([[M(seg(nm,"XYW"))+" et "+M(seg(nm,"XZV")),true,""],[M(seg(nm,"XYW"))+" et "+M(seg(nm,"YZV")),false,M(seg(nm,"YZV"))+" n'a pas son sommet en "+M(nm[0])+" : les deux triangles de Thalès ont le sommet "+M(nm[0])+" en commun."],[M(seg(nm,"YWZ"))+" et "+M(seg(nm,"WZV")),false,"les côtés parallèles "+M("("+seg(nm,"YW")+")")+" et "+M("("+seg(nm,"ZV")+")")+" doivent être chacun un côté d'un des deux triangles, avec le sommet commun "+M(nm[0])+"."]]);
return choose(cfgT(nm,pap)+" Quels sont les deux triangles dont les côtés sont proportionnels ?",opts,"les deux triangles ont le sommet "+M(nm[0])+" en commun et un côté sur chacune des droites parallèles : "+M(good)+".",
{ctx:"cfg-triangles",fig:thf(nm,k,pap),guide:[GS("Les deux triangles de Thalès ont un sommet commun : le point où se coupent les deux droites. Numéro de la bonne réponse ?",opts.findIndex((x)=>x[1])+1,good+".")]});};
const cfgCote=()=>{const nm=pk(NAMES),pap=R.rand()<0.5,k=pap?pk([0.6,0.8,1.3]):pk([0.4,0.5,0.6]),w=pk([["YW","ZV"],["XY","XZ"],["XW","XV"]]),all=["ZV","XZ","XV"];
const opts=shuffle(all.map((c)=>[M("["+seg(nm,c)+"]"),c===w[1],c===w[1]?"":M("["+seg(nm,c)+"]")+" correspond à "+M("["+seg(nm,["YW","XY","XW"][all.indexOf(c)])+"]")+"."]));
return choose(cfgT(nm,pap)+" Quel côté du triangle "+M(seg(nm,"XZV"))+" correspond au côté "+M("["+seg(nm,w[0])+"]")+" du triangle "+M(seg(nm,"XYW"))+" ?",opts,
M("["+seg(nm,w[0])+"]")+" et "+M("["+seg(nm,w[1])+"]")+" sont à la même place dans les deux triangles ("+(w[0]==="YW"?"côtés parallèles":"sur la même droite, depuis le sommet "+M(nm[0]))+").",
{ctx:"cfg-cote",fig:thf(nm,k,pap)});};
const cfgPara=()=>{const nm=pk(NAMES),pap=R.rand()<0.4,para=R.rand()<0.5,k=pap?pk([0.6,0.8]):pk([0.4,0.5,0.6]),kW=para?undefined:k*pk([0.7,1.35]);
const txt=pap?"Les droites "+M("("+seg(nm,"YZ")+")")+" et "+M("("+seg(nm,"WV")+")")+" se coupent en "+M(nm[0])+".":M(nm[1]+" \\in ["+seg(nm,"XZ")+"]")+" et "+M(nm[3]+" \\in ["+seg(nm,"XV")+"]")+".";
const opts=shuffle([["Oui : on sait que "+M("("+seg(nm,"YW")+") \\parallel ("+seg(nm,"ZV")+")"),para,para?"":"l'énoncé ne dit pas que les droites sont parallèles (et elles ne le sont pas sur la figure)."],["Non : rien ne dit que "+M("("+seg(nm,"YW")+")")+" et "+M("("+seg(nm,"ZV")+")")+" sont parallèles",!para,para?"l'énoncé dit qu'elles sont parallèles.":""],["Oui : il suffit que les points soient alignés",false,"l'alignement ne suffit pas : il faut des droites parallèles."]]);
return choose(txt+(para?" De plus, "+M("("+seg(nm,"YW")+") \\parallel ("+seg(nm,"ZV")+")")+".":" On a mesuré sur la figure les longueurs "+M(seg(nm,"XY"))+", "+M(seg(nm,"XZ"))+" et "+M(seg(nm,"YW"))+".")+" Peut-on utiliser le théorème de Thalès pour calculer "+M(seg(nm,"ZV"))+" ?",opts,
para?"deux droites sécantes en "+M(nm[0])+" coupées par deux droites parallèles : c'est une configuration de Thalès.":"sans droites parallèles, ce n'est pas une configuration de Thalès : les rapports ne sont pas forcément égaux.",
{ctx:"cfg-para",fig:thf(nm,k,pap,{},kW)});};
const cfgRapport=()=>{for(let t=0;t<30;t++){const nm=pk(NAMES),xy=R.int(2,6),yz=pk([xy,2*xy,3*xy,xy/ 2,1.5*xy]),xz=xy+yz,k=xy/ xz;if(!Number.isInteger(yz*2)||String(r6(k)).length>5)continue;
return Qv(cfgT(nm,false)+" "+M(seg(nm,"XY")+" = "+N(xy))+" cm et "+M(seg(nm,"YZ")+" = "+N(yz))+" cm. Calcule le rapport "+M(fr(nm,"XY","XZ"))+" (nombre décimal ou fraction).",k,
M(seg(nm,"XZ")+" = "+seg(nm,"XY")+" + "+seg(nm,"YZ")+" = "+N(xy)+" + "+N(yz)+" = "+N(xz))+" cm, donc "+M(fr(nm,"XY","XZ")+" = \\frac{"+N(xy)+"}{"+N(xz)+"} = "+N(k))+".",
{ctx:"cfg-rapport",fig:thf(nm,k,false),guide:[GS(M(seg(nm,"XZ"))+" = ? ("+M(nm[1])+" est entre "+M(nm[0])+" et "+M(nm[2])+")",xz,M(N(xy)+" + "+N(yz)+" = "+N(xz))+" cm."),GS("Rapport ?",k,M(N(k))+".")],
traps:[TR(r6(xy/ yz),M(seg(nm,"YZ"))+" n'est qu'un morceau : le grand triangle a pour côté "+M(seg(nm,"XZ"))+"."),TR(r6(xz/ xy),"C'est l'inverse.")]});}
return null;};
const cfgTexte=()=>{for(let t=0;t<40;t++){const pap=R.rand()<0.5,[A,D,B,E,C]=pk([["A","D","B","E","C"],["O","M","P","N","Q"],["S","R","T","U","V"]]),ad=pk([2,3,4,5]),k=pk([1.5,2,2.5,3]),db=pap?ad*k:ad*(k-1),de=pk([2,2.4,3,3.6,4]),bc=r6(de*k);
if(!Number.isInteger(r6(db*10))||!Number.isInteger(r6(bc*10)))continue;
const ord=pap?D+", "+A+", "+B:A+", "+D+", "+B,ord2=pap?E+", "+A+", "+C:A+", "+E+", "+C;
return Qv("Les points "+ord+" sont alignés dans cet ordre, ainsi que les points "+ord2+". Les droites "+M("("+D+E+")")+" et "+M("("+B+C+")")+" sont parallèles. "+M(A+D+" = "+N(ad))+" cm, "+M(D+B+" = "+N(db))+" cm et "+M(D+E+" = "+N(de))+" cm. Calcule "+M(B+C)+" (en cm).",bc,
"Plan : faire un croquis. "+(pap?M(A)+" est entre "+M(D)+" et "+M(B)+" : c'est un papillon, de sommet "+M(A)+" ; "+M(A+B+" = "+D+B+" - "+A+D+" = "+N(db)+" - "+N(ad)+" = "+N(db-ad)):M(D)+" est entre "+M(A)+" et "+M(B)+" : triangles emboîtés, de sommet "+M(A)+" ; "+M(A+B+" = "+N(ad)+" + "+N(db)+" = "+N(ad+db)))+" cm. Thalès : "+M("\\frac{"+B+C+"}{"+D+E+"} = \\frac{"+A+B+"}{"+A+D+"} = "+N(k))+", donc "+M(B+C+" = "+N(de)+" \\cdot "+N(k)+" = "+N(bc))+" cm.",
{ctx:"cfg-texte",guide:[GS("Plan : fais un croquis. Quel point est le sommet commun des deux triangles ? Longueur "+M(A+B)+" (en cm) ?",r6(pap?db-ad:ad+db),pap?"Papillon : "+M(A)+" est entre "+M(D)+" et "+M(B)+", "+M(A+B+" = "+N(db-ad))+" cm.":"Emboîtés : "+M(A+B+" = "+N(ad+db))+" cm."),GS("Rapport "+M("\\frac{"+A+B+"}{"+A+D+"}")+" ?",k,M(N(k))+"."),GS(M(B+C)+" = ?",bc,M(N(bc))+" cm.")],
traps:[TR(r6(de*db/ ad),"Le grand triangle a pour côté "+A+B+", pas "+D+B+"."),TR(r6(de*(pap?ad+db:db-ad)/ ad),pap?"Avec cet ordre des points, "+A+" est entre "+D+" et "+B+" : c'est un papillon, "+A+B+" = "+D+B+" − "+A+D+".":D+" est entre "+A+" et "+B+" : "+A+B+" = "+A+D+" + "+D+B+"."),TR(r6(de/ k),B+C+" est le côté du grand triangle : il est plus long que "+D+E+".")]});}
return null;};
const cfgTrapeze=()=>{for(let t=0;t<40;t++){const ab=pk([4,5,6,8]),k=pk([1.5,2,2.5]),cd=r6(ab*k),ao=pk([2,3,3.5,4]),oc=r6(ao*k),ac=r6(ao+oc);if(!Number.isInteger(r6(cd*10))||!Number.isInteger(r6(oc*10)))continue;
return Qv("Dans le trapèze "+M("ABCD")+", les bases "+M("[AB]")+" et "+M("[CD]")+" sont parallèles ; "+M("AB = "+N(ab))+" cm et "+M("CD = "+N(cd))+" cm. Les diagonales "+M("[AC]")+" et "+M("[BD]")+" se coupent en "+M("O")+", et "+M("AO = "+N(ao))+" cm. Calcule la longueur de la diagonale "+M("AC")+" (en cm).",ac,
"Plan : faire un croquis et y chercher une configuration de Thalès. Les droites "+M("(AC)")+" et "+M("(BD)")+" se coupent en "+M("O")+" et "+M("(AB) \\parallel (CD)")+" : c'est un papillon de sommet "+M("O")+". "+M("\\frac{OC}{OA} = \\frac{CD}{AB} = \\frac{"+N(cd)+"}{"+N(ab)+"} = "+N(k))+", donc "+M("OC = "+N(ao)+" \\cdot "+N(k)+" = "+N(oc))+" cm et "+M("AC = "+N(ao)+" + "+N(oc)+" = "+N(ac))+" cm.",
{ctx:"cfg-trapeze",guide:[GS("Plan : quelle configuration de Thalès le trapèze contient-il ? (papillon de sommet O). Rapport "+M("\\frac{CD}{AB}")+" ?",k,M(N(cd)+" \\div "+N(ab)+" = "+N(k))+"."),GS(M("OC")+" = ?",oc,M(N(ao)+" \\cdot "+N(k)+" = "+N(oc))+" cm."),GS(M("AC = AO + OC")+" = ?",ac,M(N(ac))+" cm.")],
traps:[TR(oc,"C'est OC ; la diagonale AC va de A à C en passant par O."),TR(r6(ao+ao/ k),"O est plus près de la petite base [AB] : OC est le plus long morceau."),TR(r6(ao*2),"O n'est pas le milieu de [AC] : les bases n'ont pas la même longueur.")]});}
return null;};
const cfgPerim=()=>{for(let t=0;t<40;t++){const k=pk([2,3,4]),P=pk([18,24,27,30,36,45]),[A,B,C,D,E]=pk([["A","B","C","D","E"],["R","S","T","M","N"]]),ad=R.int(2,6);if(P%k)continue;
return Qv("Dans un triangle "+M(A+B+C)+" de périmètre "+M(P)+" cm, le point "+M(D)+" est sur "+M("["+A+B+"]")+" avec "+M(A+D+" = "+ad)+" cm et "+M(D+B+" = "+ad*(k-1))+" cm. La parallèle à "+M("("+B+C+")")+" passant par "+M(D)+" coupe "+M("["+A+C+"]")+" en "+M(E)+". Quel est le périmètre du triangle "+M(A+D+E)+" (en cm) ?",P/ k,
"Plan : reconnaître la configuration (triangles emboîtés de sommet "+M(A)+", "+M("("+D+E+") \\parallel ("+B+C+")")+"), puis le rapport. "+M(A+B+" = "+ad+" + "+ad*(k-1)+" = "+ad*k)+" ; rapport "+M("\\frac{"+A+D+"}{"+A+B+"} = \\frac{"+ad+"}{"+ad*k+"} = \\frac{1}{"+k+"}")+" : les trois côtés de "+M(A+D+E)+" sont "+k+" fois plus courts, son périmètre aussi : "+M(P+" \\div "+k+" = "+P/ k)+" cm.",
{ctx:"cfg-perimetre",guide:[GS("Plan : quels triangles ont leurs côtés proportionnels ? Longueur "+M(A+B)+" (en cm) ?",ad*k,M(ad+" + "+ad*(k-1)+" = "+ad*k)+" cm."),GS("Le grand triangle est combien de fois plus grand que "+M(A+D+E)+" ?",k,M(ad*k+" \\div "+ad+" = "+k)+"."),GS("Périmètre de "+M(A+D+E)+" ?",P/ k,M(P+" \\div "+k+" = "+P/ k)+" cm.")],
traps:[TR(P/(k-1),"Le rapport est AB ÷ AD, pas DB ÷ AD."),TR(P/(k*k),"Les longueurs (et le périmètre) sont divisées par "+k+" ; ce sont les aires qui sont divisées par "+k*k+"."),TR(P-ad*(k-1),"Thalès conserve les rapports : chaque côté est divisé par "+k+".")]});}
return null;};



const viseePiquet=()=>{for(let t=0;t<40;t++){const e=pk([1.5,1.6,1.7]),dp=pk([0.4,0.5,0.6,0.8]),p=r6(e+dp),d=pk([2,2.5,3,4]),m=pk([5,6,8,10]),D=r6(d*m),up=r6(dp*m),H=r6(e+up),who=pk(["Noé","Léa","Sami","Inès"]),[dx,de,f]=pk([["de l'arbre","l'arbre",""],["de la façade","la façade","e"],["du pylône","le pylône",""]]);
if(!Number.isInteger(r6(H*10))||H>30||H<5)continue;
return Qv(who+", dont les yeux sont à "+T(e)+" m du sol, vise le sommet "+dx+" en passant par le haut d'un piquet vertical de "+T(p)+" m. Le piquet est à "+T(d)+" m de "+who+" et "+de+" à "+T(D)+" m. Quelle est la hauteur "+dx+" (en m) ?",H,
"Plan : croquis, avec une horizontale au niveau des yeux. Au-dessus de cette ligne, le piquet dépasse de "+M(N(p)+" - "+N(e)+" = "+N(dp))+" m ; triangles emboîtés de sommet l'œil : "+de+" est "+M(N(D)+" \\div "+N(d)+" = "+m)+" fois plus loin"+" : ce qui dépasse la ligne des yeux est donc "+m+" fois plus grand, "+M(N(dp)+" \\cdot "+m+" = "+N(up))+" m. Hauteur : "+M(N(e)+" + "+N(up)+" = "+N(H))+" m.",
{ctx:"visee-piquet",guide:[GS("Plan : fais un croquis avec une horizontale au niveau des yeux. De combien le piquet dépasse-t-il cette ligne (en m) ?",dp,M(N(p)+" - "+N(e)+" = "+N(dp))+" m."),GS("Combien de fois "+de+" est-"+(f?"elle":"il")+" plus loin"+f+" que le piquet ?",m,M(N(D)+" \\div "+N(d)+" = "+m)+"."),GS("Hauteur "+dx+" (en m) ?",H,M(N(e)+" + "+N(dp)+" \\cdot "+m+" = "+N(H))+" m.")],
traps:[TR(r6(p*m),"L'œil n'est pas au sol : le sommet commun des triangles est l'œil, il faut travailler au-dessus de la ligne des yeux."),TR(up,"C'est seulement ce qui dépasse la ligne des yeux : il manque la hauteur des yeux.")]});}
return null;};
const chambreNoire=()=>{for(let t=0;t<60;t++){const H=pk([12,15,18,24,30,36,45]),h=pk([1.5,2,2.4,3,4]),d=pk([10,12,15,20]),k=r6(H*100/ h),D=r6(d*H/ h),[x,dx]=pk([["une tour","la tour"],["un immeuble","l'immeuble"],["un clocher","le clocher"]]);
if(!Number.isInteger(k)||!Number.isInteger(r6(D*10))||D<40||D>400)continue;
return Qv("Dans une chambre noire (une boîte percée d'un petit trou), l'image d'un objet se forme à l'envers sur le fond, à "+T(d)+" cm du trou. On vise "+x+" de "+T(H)+" m de haut : son image mesure "+T(h)+" cm. À quelle distance du trou se trouve "+dx+" (en m) ?",D,
"Plan : croquis ; les rayons se croisent dans le trou : papillon de sommet le trou, "+dx+" et son image sont parallèles. Même unité : "+M(N(H)+" \\text{ m} = "+N(H*100))+" cm ; "+dx+" est "+M(N(H*100)+" \\div "+N(h)+" = "+N(k))+" fois plus haut que l'image, elle est donc "+N(k)+" fois plus loin du trou : "+M(N(d)+" \\cdot "+N(k)+" = "+N(r6(d*k)))+" cm, soit "+M(N(D))+" m.",
{ctx:"chambre-noire",guide:[GS("Plan : fais un croquis ; le trou est le sommet commun d'un papillon. Hauteur "+deArt(dx)+" en cm ?",H*100,M(N(H)+" \\cdot 100 = "+N(H*100))+" cm."),GS("Combien de fois "+dx+" est-"+(dx==="la tour"?"elle":"il")+" plus haut"+(dx==="la tour"?"e":"")+" que son image ?",k,M(N(H*100)+" \\div "+N(h)+" = "+N(k))+"."),GS("Distance au trou (en m) ?",D,M(N(d)+" \\cdot "+N(k)+" = "+N(r6(d*k)))+" cm, soit "+M(N(D))+" m.")],
traps:[TR(r6(D/ 100),"Le rapport doit se calculer dans une même unité : la hauteur est en m, l'image en cm."),TR(r6(d*k),"Ce résultat est en cm : la question demande des mètres.")]});}
return null;};

const ombreFig=()=>{const b=pk([1.5,2]),o=pk([1,1.5,2,2.5,3]),m=pk([4,5,6,8]),O=r6(m*o),H=r6(b*m),[x,dx,ii,fe]=pk([["l'arbre","de l'arbre","il",""],["le lampadaire","du lampadaire","il",""],["la tour","de la tour","elle","e"],["le mât","du mât","il",""]]),ask=R.rand()<0.5;
if(ask)return Qv("Ombres au même moment (figure). Quelle est la hauteur "+dx+", en m ?",H,"Les rayons du soleil sont parallèles : l'ombre "+dx+" est "+M(N(O)+" \\div "+N(o)+" = "+m)+" fois plus longue que celle du bâton, sa hauteur aussi : "+M(N(b)+" \\cdot "+m+" = "+N(H))+" m.",
{ctx:"ombre-fig",fig:GF.shadows(b,o,O,{h:L(b)+" m",s:L(o)+" m",S:L(O)+" m",H:"?"}),guide:[GS("Combien de fois l'ombre "+dx+" est-elle plus longue que celle du bâton ?",m,M(N(O)+" \\div "+N(o)+" = "+m)+"."),GS("Hauteur ?",H,M(N(H))+" m.")],traps:[TR(r6(O*o/ b),"Le rapport se calcule sur les ombres, puis s'applique au bâton."),TR(r6(b+O-o),"Thalès conserve les rapports, pas les différences.")]});
return Qv("Ombres au même moment (figure). Quelle est la longueur de l'ombre "+dx+", en m ?",O,"Les rayons du soleil sont parallèles : "+x+" est "+M(N(H)+" \\div "+N(b)+" = "+m)+" fois plus haut"+fe+" que le bâton, son ombre aussi : "+M(N(o)+" \\cdot "+m+" = "+N(O))+" m.",
{ctx:"ombre-fig",fig:GF.shadows(b,o,O,{h:L(b)+" m",s:L(o)+" m",S:"?",H:L(H)+" m"}),guide:[GS("Combien de fois "+x+" est-"+ii+" plus haut"+fe+" que le bâton ?",m,M(N(H)+" \\div "+N(b)+" = "+m)+"."),GS("Ombre ?",O,M(N(O))+" m.")],traps:[TR(r6(H*b/ o),"Le rapport se calcule sur les hauteurs, puis s'applique à l'ombre du bâton."),TR(r6(o+H-b),"Thalès conserve les rapports, pas les différences.")]});};

const rampeSvg=(d1,d2,lh)=>{const W=8,H=3.2,x1=(d1/ d2)*W,g=GEO().pt("A",0,0,false).pt("D",x1,0,false).pt("B",W,0,false).pt("E",x1,(H*d1)/ d2,false).pt("C",W,H,false);
g.seg("A","B").seg("A","C").seg("D","E",{cls:"f-accent",w:2}).seg("B","C",{cls:"f-accent",w:2}).right("D","A","E").right("B","A","C");
g.side("D","E",lh,{inside:true}).side("B","C","?").side("A","D",d1+" m").text([W*0.55,-1.25],"distance au grand poteau : "+d2+" m");
return g.svg("rampe et poteaux");};
const rampeFig=()=>{const d1=pk([2,3,4]),h1=pk([0.2,0.3,0.4,0.5]),m=pk([3,4,5]),d2=d1*m,h2=r6(h1*m),x=pk(["une rampe d'accès","un toboggan droit","une passerelle en pente"]);
return Qv("Le long de "+x+", deux poteaux verticaux la soutiennent (figure). Quelle est la hauteur du grand poteau, en m ?",h2,
"Les poteaux sont verticaux, donc parallèles : configuration de Thalès de sommet le début de la pente. Le grand poteau est "+M(d2+" \\div "+d1+" = "+m)+" fois plus loin, il est "+m+" fois plus haut : "+M(N(h1)+" \\cdot "+m+" = "+N(h2))+" m.",
{ctx:"rampe-fig",fig:rampeSvg(d1,d2,L(h1)+" m"),guide:[GS("Combien de fois le grand poteau est-il plus loin du début de la pente ?",m,M(d2+" \\div "+d1+" = "+m)+"."),GS("Hauteur du grand poteau ?",h2,M(N(h2))+" m.")],traps:[TR(r6(h1+d2-d1),"Thalès conserve les rapports, pas les différences."),TR(r6(h1*d2),"On multiplie par le rapport "+m+", pas par la distance.")]});};
const etangFig=()=>{const nm=pk(NAMES),k=pk([2,3,4]),xy=pk([5,8,10,12]),yw=pk([6,9,12,15]),xz=xy*k,zv=yw*k;
return Qv("Pour mesurer la largeur "+M(seg(nm,"ZV"))+" d'un étang, on a planté des piquets ; "+M("("+seg(nm,"YW")+") \\parallel ("+seg(nm,"ZV")+")")+" (figure, longueurs en m). Quelle est la largeur de l'étang, en m ?",zv,
"Papillon de sommet "+M(nm[0])+" : "+M(fr(nm,"ZV","YW")+" = "+fr(nm,"XZ","XY")+" = \\frac{"+xz+"}{"+xy+"} = "+k)+", donc "+M(seg(nm,"ZV")+" = "+yw+" \\cdot "+k+" = "+zv)+" m.",
{ctx:"etang-fig",fig:thf(nm,1/ k,true,{XY:xy+"",XZ:xz+"",YW:yw+"",ZV:"?"}),guide:[GS("Rapport "+M(seg(nm,"XZ")+" \\div "+seg(nm,"XY"))+" ?",k,M(k)+"."),GS("Largeur ?",zv,M(zv)+" m.")],traps:[TR(r6(yw/ k),seg(nm,"ZV")+" est en face du plus long côté : il est plus long que "+seg(nm,"YW")+"."),TR(yw+xz-xy,"Thalès conserve les rapports, pas les différences.")]});};
add11("thales",1,[old("thales",1,["AE"]),old("thales",1,["DE"]),old("thales",1,["papillon"]),old("thales",1,["egalite"]),old("thales",1,["semblables"]),cfgTri,cfgCote,ombreFig,rampeFig,etangFig]);
add11("thales",2,[old("thales",1,["immeuble","arbre","mat"]),old("thales",2,["semblables-aire"]),old("thales",2,["papillon-dec","decimal"]),old("thales",2,["erreur"]),old("thales",2,["homme-ombre"]),old("thales",2,["DB"]),cfgPara,cfgRapport,old("thales",3,["equation"])]);
add11("thalesrec",1,[old("thalesrec",1,["AB"]),old("thalesrec",1,["papillon"]),old("thalesrec",1,["AC"]),old("thalesrec",1,["para-oui-non"])]);
add11("thalesrec",2,[old("thalesrec",1,["toit","etagere"]),old("thalesrec",2,["decimaux"]),old("thalesrec",2,["para-somme"]),old("thalesrec",2,["papillon-oui-non"]),old("thalesrec",2,["contraposee"])]);

const NF=(f)=>()=>{const q=f();if(q){delete q.fig;q.q=String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/,"");}return q;};
add11("thales",3,[NF(old("thales",3,["trapeze"])),NF(old("thales",3,["puits"])),NF(old("thales",3,["etang","riviere"])),NF(old("thales",3,["papillon-somme"])),cfgTexte,cfgTrapeze,cfgPerim,viseePiquet,chambreNoire]);
add11("thalesrec",3,[old("thalesrec",1,["compter"]),NF(old("thalesrec",3,["prouver-calculer"])),NF(old("thalesrec",3,["EC"])),NF(old("thalesrec",3,["compter-decimaux"])),NF(old("thalesrec",3,["papillon-BC"]))]);
}
})();


