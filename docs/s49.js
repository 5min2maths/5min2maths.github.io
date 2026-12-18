



(function(){
if(typeof TRX==="undefined")return;
const{actReg,W,toi}=TRX;
actReg({
tradalg:{
retiens:{regle:"Avec un entier \\(n\\) : un nombre pair s'écrit \\(2n\\), un impair \\(2n + 1\\), trois entiers consécutifs \\(n\\), \\(n + 1\\), \\(n + 2\\), un multiple de 5 \\(5n\\).",
exemple:["Somme de trois entiers consécutifs : \\(n + (n + 1) + (n + 2) = 3n + 3\\).","Deux impairs consécutifs : \\(2n + 1\\) et \\(2n + 3\\)."],
piege:"Deux impairs consécutifs ne s'écrivent pas \\(2n + 1\\) et \\(2n + 2\\) : d'un impair au suivant, on ajoute 2."},
predict:{q:"Comment écrire « un nombre impair » avec un entier \\(n\\) ?",choices:["\\(2n + 1\\)","\\(n + 1\\)","\\(2n\\)"],good:0,
why:"\\(2n\\) est toujours pair ; en ajoutant 1, on obtient un impair. \\(n + 1\\) peut être pair (si \\(n\\) est impair)."},
defis:["Trois entiers consécutifs \\(n\\), \\(n + 1\\), \\(n + 2\\) : avec \\(n = 7\\), que vaut leur somme ?","Deux impairs consécutifs \\(2n + 1\\) et \\(2n + 3\\) : avec \\(n = 4\\), que vaut leur somme ?"],
play:toi(["7 + 8 + 9","2 · 4 + 1 = 9 et 2 · 4 + 3 = 11"],[W(24,"7 + 8 + 9 = 24, et la formule donne bien 3 · 7 + 3 = 24."),W(20,"9 + 11 = 20 : (2n + 1) + (2n + 3) = 4n + 4, ici 4 · 4 + 4 = 20.")])},
contrex:{
retiens:{regle:"Un seul contre-exemple suffit à prouver qu'une affirmation « pour tout… » est fausse ; des exemples, même nombreux, ne prouvent pas qu'elle est vraie.",
exemple:["« \\(n^2 + n + 41\\) est toujours premier » : faux pour \\(n = 40\\), car \\(40^2 + 40 + 41 = 1681 = 41^2\\).","« Tout nombre premier est impair » : faux, 2 est premier et pair."],
piege:"Vérifier sur quelques cas ne démontre rien : il faut une démonstration, ou un contre-exemple pour réfuter."},
predict:{q:"« Pour tout entier \\(n \\ge 0\\), \\(n^2 + n + 41\\) est premier. » C'est vrai de \\(n = 0\\) à \\(n = 10\\). Est-ce démontré ?",
choices:["non : il faut une démonstration, et un contre-exemple existe peut-être","oui : onze cas suffisent","oui, si on vérifie jusqu'à 20"],good:0,
why:"C'est vrai jusqu'à \\(n = 39\\), puis faux pour \\(n = 40\\). Des exemples ne prouvent jamais un « pour tout »."},
defis:["Pour \\(n = 40\\), \\(n^2 + n + 41 = 1681\\). Ce nombre est le carré de quel entier ?","« Tout nombre premier est impair. » Tape le contre-exemple."],
play:toi(["1681 = 1600 + 81 : essaie 41 · 41","cherche un nombre premier qui est pair"],[W(41,"1681 = 41 · 41 : ce n'est pas un nombre premier. L'affirmation est fausse."),W(2,"2 est premier (diviseurs 1 et 2) et pair : un seul contre-exemple suffit.")])},
demoalg:{



retiens:{regle:"Pour démontrer « pour tout entier » : écrire les nombres avec une lettre, développer et réduire, puis reconnaître la forme voulue (\\(2 \\cdot\\) un entier, \\(3 \\cdot\\) un entier, un carré…).",
exemple:["\\(n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)\\) : la somme de trois entiers consécutifs est un multiple de 3.","\\(2n + (2n + 2) = 4n + 2 = 2(2n + 1)\\) : la somme de deux pairs consécutifs est le double d'un entier.","\\(n(n + 10) + 25 = n^2 + 10n + 25 = (n + 5)^2\\) : toujours un carré.","\\(\\frac{(x + 10)^2 - (x - 10)^2}{x} = \\frac{40x}{x} = 40\\) : le résultat ne dépend pas de \\(x\\)."],
piege:"Un exemple illustre, il ne démontre pas ; la forme \\(3(n + 1)\\), elle, vaut pour tous les \\(n\\)."},
predict:{q:"La somme de trois entiers consécutifs est toujours…",choices:["un multiple de 3","un nombre pair","un multiple de 6"],good:0,
why:"\\(n + (n + 1) + (n + 2) = 3(n + 1)\\). Elle n'est pas toujours paire : \\(1 + 2 + 3 = 6\\), mais \\(2 + 3 + 4 = 9\\)."},
defis:["Deux pairs consécutifs : \\(2n + (2n + 2) = 2(2n + c)\\). Tape \\(c\\).","\\(n(n + 10) + 25 = (n + c)^2\\) pour tout \\(n\\). Tape \\(c\\)."],
play:toi(["Réduis d'abord : 4n + 2. Puis mets 2 en évidence.","Développe : n² + 10n + 25. Quel carré a pour double produit 10n ?"],[W(1,"4n + 2 = 2(2n + 1) : la parenthèse est un entier, la somme est paire."),W(5,"n² + 10n + 25 = (n + 5)² : le double produit 2 · 5 · n = 10n, le dernier terme 5² = 25.")]),

plus:[{d:"Pour \\(x \\neq 0\\), le résultat de \\(\\frac{(x + 11)^2 - (x - 11)^2}{x}\\) ne dépend pas de \\(x\\). Tape-le.",ans:44,ok:"\\((x^2 + 22x + 121) - (x^2 - 22x + 121) = 44x\\), et \\(44x \\div x = 44\\) pour tout \\(x \\ne 0\\).",no:"Développe les deux carrés et soustrais : les \\(x^2\\) et les 121 s'annulent. Puis divise par \\(x\\)."}]},
implication:{
retiens:{regle:"« Si P, alors Q ». Réciproque : « si Q, alors P » (elle peut être fausse). Contraposée : « si non Q, alors non P » (elle dit la même chose que l'implication).",
exemple:["« Si \\(n\\) est multiple de 4, alors \\(n\\) est pair » : vrai. Réciproque « si \\(n\\) est pair, alors multiple de 4 » : fausse (6).","Contraposée : « si \\(n\\) est impair, alors \\(n\\) n'est pas multiple de 4 » : vraie."],
piege:"Une implication vraie n'a pas forcément une réciproque vraie : il faut la vérifier à part."},
predict:{q:"« Si \\(n\\) est multiple de 4, alors \\(n\\) est pair. » Sa réciproque est…",
choices:["« si \\(n\\) est pair, alors \\(n\\) est multiple de 4 », qui est fausse","« si \\(n\\) est impair, alors \\(n\\) n'est pas multiple de 4 »","toujours vraie, comme l'implication"],good:0,
why:"La réciproque échange les deux parties ; 6 est pair sans être multiple de 4. La 2e proposition est la contraposée."},
defis:["Réciproque fausse : donne un entier entre 5 et 9 qui est pair sans être multiple de 4.","« Si un triangle est rectangle en C, alors \\(c^2 = a^2 + b^2\\). » Avec \\(a = 5\\), \\(b = 12\\), \\(c = 14\\) : tape \\(c^2 - (a^2 + b^2)\\)."],
play:toi(["6 ou 8 : lequel n'est pas multiple de 4 ?","14² = 196 et 5² + 12² = 169"],[W(6,"6 est pair, mais 6 ÷ 4 n'est pas entier : la réciproque est fausse."),W(27,"196 − 169 = 27 ≠ 0 : c² ≠ a² + b², donc (contraposée) le triangle n'est pas rectangle en C.")])},
});
})();





(function(){
if(typeof NOTIONS==="undefined"||typeof GEN==="undefined"||typeof TRX==="undefined")return;
const{pk,r6,fT,fS,QN,QP,GR,GP,TR,TP,P,reg,W,toi,solid}=TRX;
const T3=(p)=>"("+p.map(fT).join(" \\,;\\, ")+")",S3=(p)=>p.map(fS).join(" ; ");

const SOM=(a,b,c)=>({O:[0,0,0],A:[a,0,0],B:[a,b,0],C:[0,b,0],D:[0,0,c],E:[a,0,c],F:[a,b,c],G:[0,b,c]});
const fig=(a,b,c,o={})=>{
const S=SOM(a,b,c),tr=(p)=>[p[1],-p[0],p[2]],pts={};
for(const[k,v]of Object.entries(S))pts[k]=tr(v);
pts.x=tr([a+2,0,0]);pts.y=tr([0,b+2,0]);pts.z=tr([0,0,c+1.6]);
for(const[k,v]of Object.entries(o.more||{}))pts[k]=tr(v);
const edges=[["O","x"],["O","y"],["O","z"],["A","B"],["B","C"],["D","E"],["E","F"],["F","G"],["G","D"],["A","E"],["B","F"],["C","G"]];


const marks=o.noDims?[]:[["C","B",String(a),10,6],["A","B",String(b),0,14],["A","E",String(c),-10,0]];


const sep=(k)=>{const R2=Object.values(pts).map((p)=>[p[0]+k*p[1],p[2]+k*p[1]]);let m=Infinity;for(let i=0;i<R2.length;i++)for(let j=i+1;j<R2.length;j++)m=Math.min(m,Math.hypot(R2[i][0]-R2[j][0],R2[i][1]-R2[j][1]));return m;};
const kk=[0.5*Math.SQRT1_2,0.55,0.25].find((k)=>sep(k)>=0.9)||0.5*Math.SQRT1_2;
return solid({k:kk,pts,edges,accent:o.accent||[],marks,dots:o.dots||[],labels:(o.labels||["O","A","B","C","D","E","F","G"]).concat(["x","y","z"]),lab:"pavé dans un repère de l'espace"});
};
const dims=()=>{const a=R.int(2,6),b=R.int(2,7),c=R.int(2,5);return a===b&&b===c?[a,b+1,c]:[a,b,c];};
globalThis.REP3D={fig,dims,T3};
const RP={
1:[
()=>{const[a,b,c]=dims(),S=SOM(a,b,c),n=pk(["B","E","F","G","F"]),p=S[n];
return QP("Un pavé droit est posé dans un repère de l'espace : le sommet "+M("O")+" est l'origine et ses arêtes issues de "+M("O")+" suivent les axes (longueurs sur la figure). Donne les coordonnées du sommet "+M(n)+" (réponds « x ; y ; z »).",p,
"Pour aller de "+M("O")+" à "+M(n)+", on avance de "+M(p[0])+" selon "+M("x")+" (vers l'avant), de "+M(p[1])+" selon "+M("y")+" (vers la droite) et de "+M(p[2])+" selon "+M("z")+" (vers le haut) : "+M(n+T3(p))+".",
{ctx:"sommet",fig:fig(a,b,c,{dots:[n]}),
guide:[GR("Coordonnée "+M("x")+" (vers l'avant) ?",p[0],M(p[0])+"."),GR("Coordonnée "+M("y")+" (vers la droite) ?",p[1],M(p[1])+"."),GR("Coordonnée "+M("z")+" (vers le haut) ?",p[2],M(p[2])+"."),GP("Coordonnées de "+M(n)+" ?",p,M(T3(p))+".")],
traps:[TP([p[1],p[0],p[2]],"L'ordre compte : d'abord x (l'axe vers l'avant), puis y, puis z."),TP([p[2],p[1],p[0]],"z est la hauteur : c'est la dernière coordonnée."),TP([a,b,c],"Ce sont les dimensions du pavé ; regarde de combien on avance sur chaque axe pour atteindre "+n+".")]});},
()=>{const[a,b,c]=dims(),v=a*b*c;
return QN("Un pavé droit a un sommet à l'origine "+M("O(0 \\,;\\, 0 \\,;\\, 0)")+", ses arêtes issues de "+M("O")+" sur les axes, et le sommet opposé en "+M("F"+T3([a,b,c]))+" (unité : le cm). Calcule son volume (en cm³).",v,
"Les coordonnées de "+M("F")+" donnent les trois dimensions : "+M(a+" \\cdot "+b+" \\cdot "+c+" = "+v)+" cm³.",
{ctx:"volume",fig:fig(a,b,c,{noDims:true,dots:["F"]}),
guide:[GR("Longueur de l'arête sur l'axe "+M("x")+" ?",a,M(a)+" cm."),GR("Volume ?",v,M(v)+" cm³.")],
traps:[TR(a+b+c,"Le volume est le produit des trois dimensions, pas leur somme."),TR(a*b,"C'est l'aire de la base ; multiplie encore par la hauteur "+c+"."),TR(2*(a*b+b*c+a*c),"C'est l'aire totale ; on demande le volume.")]});},
()=>{const[a,b,c]=dims(),t=R.int(1,b-1),p=[a,t,c];
return QP("Un pavé droit est posé dans un repère de l'espace (sommet "+M("O")+" à l'origine, longueurs sur la figure). Le point "+M("P")+" est sur l'arête "+M("[EF]")+", à "+M(t)+" unité"+(t>1?"s":"")+" de "+M("E")+". Donne ses coordonnées (« x ; y ; z »).",p,
M("E"+T3([a,0,c]))+" ; de "+M("E")+" vers "+M("F")+", seule la coordonnée "+M("y")+" change : "+M("P"+T3(p))+".",
{ctx:"point-arete",fig:fig(a,b,c,{more:{P:p},dots:["P"],labels:["O","A","B","C","D","E","F","G","P"]}),
guide:[GP("Coordonnées de "+M("E")+" ?",[a,0,c],M(T3([a,0,c]))+"."),GR("Coordonnée "+M("y")+" de "+M("P")+" ?",t,M(t)+"."),GP("Coordonnées de "+M("P")+" ?",p,M(T3(p))+".")],
traps:[TP([t,a,c],"L'arête [EF] est parallèle à l'axe des y : c'est y qui vaut "+t+"."),TP([a,b-t,c],"P est à "+t+" de E (pas de F)."),TP([a,t,0],"Tu as mis P en bas : l'arête [EF] est sur la face du dessus, sa cote z n'est pas 0.")]});},
],
2:[

()=>{const[u,w,k]=pk([["E","F",1],["B","F",2],["A","E",2],["F","G",0],["C","G",2]]),L=dims();L[k]+=L[k]%2;const[a,b,c]=L,S=SOM(a,b,c),p=S[u].map((v,i)=>(v+S[w][i])/ 2);
return QP("Un pavé droit est posé dans un repère de l'espace (sommet "+M("O")+" à l'origine, longueurs sur la figure). Donne les coordonnées du milieu "+M("M")+" de l'arête "+M("["+u+w+"]")+" (« x ; y ; z »).",p,
M(u+T3(S[u]))+" et "+M(w+T3(S[w]))+" ; le milieu a pour coordonnées les moyennes : "+M("M"+T3(p))+".",
{ctx:"milieu-arete",fig:fig(a,b,c,{accent:[[u,w]]}),
guide:[GP("Coordonnées de "+M(u)+" ?",S[u],M(T3(S[u]))+"."),GP("Coordonnées de "+M(w)+" ?",S[w],M(T3(S[w]))+"."),GP("Milieu "+M("M")+" ?",p,M(T3(p))+".")],
traps:[TP(S[u].map((v,i)=>v+S[w][i]),"Le milieu : on fait la moyenne, donc on divise la somme par 2."),TP(S[u].map((v,i)=>(S[w][i]-v)/ 2),"Moyenne des coordonnées : (x₁ + x₂) ÷ 2."),TP(S[w],"C'est l'extrémité "+w+", pas le milieu.")]});},
()=>{let[a,b,c]=dims();if(a%2&&b%2&&c%2)a++;const p=[a/ 2,b/ 2,c/ 2];
return QP("Un pavé droit est posé dans un repère de l'espace (sommet "+M("O")+" à l'origine, longueurs sur la figure). Donne les coordonnées de son centre "+M("K")+", le milieu de la diagonale "+M("[OF]")+" (« x ; y ; z »).",p,
M("O(0 \\,;\\, 0 \\,;\\, 0)")+" et "+M("F"+T3([a,b,c]))+" : "+M("K"+T3(p))+", la moitié de chaque dimension.",
{ctx:"centre",fig:fig(a,b,c,{accent:[["O","F",1]]}),
guide:[GP("Coordonnées de "+M("F")+" ?",[a,b,c],M(T3([a,b,c]))+"."),GP("Centre "+M("K")+" ?",p,M(T3(p))+".")],
traps:[TP([a,b,c],"C'est le sommet F ; le centre est au milieu de [OF]."),TP([a/ 2,b/ 2,c],"Ça, c'est le centre de la face du dessus."),TP([b/ 2,a/ 2,c/ 2],"L'ordre : x (vers l'avant), y, z.")]});},
()=>{const[a,b,c]=dims(),up=R.rand()<0.6,p=up?[a/ 2,b/ 2,c]:[a,b/ 2,c/ 2],fc=up?"du dessus "+M("DEFG"):"avant "+M("ABFE");
return QP("Un pavé droit est posé dans un repère de l'espace (sommet "+M("O")+" à l'origine, longueurs sur la figure). Donne les coordonnées du centre de la face "+fc+" (« x ; y ; z »).",p,
"Le centre d'une face est le milieu d'une de ses diagonales"+(up?" ([DF])":" ([AF])")+" : "+M(T3(p))+". Une coordonnée reste celle de la face ("+(up?M("z = "+c):M("x = "+a))+").",
{ctx:"centre-face",fig:fig(a,b,c,{accent:up?[["D","F"],["E","G"]]:[["A","F"],["B","E"]]}),
guide:[GR(up?"La face du dessus est à quelle hauteur "+M("z")+" ?":"La face avant est à quelle abscisse "+M("x")+" ?",up?c:a,M(up?c:a)+"."),GP("Centre de la face ?",p,M(T3(p))+".")],
traps:[TP([a/ 2,b/ 2,c/ 2],"C'est le centre du pavé ; le centre de la face reste sur la face."),TP(up?[a/ 2,b/ 2,0]:[0,b/ 2,c/ 2],up?"Tu as pris la face du dessous : la face du dessus n'est pas à la hauteur 0.":"Tu as pris la face arrière : la face avant n'est pas en \\(x = 0\\)."),TP(up?[a,b,c]:[a,b,c],"C'est le sommet F.")]});},
],
3:[
()=>{const Q=pk([[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[3,4,12,13]]),ord=pk([[0,1,2],[1,2,0],[2,0,1]]),[a,b,c]=ord.map((i)=>Q[i]),d=Q[3];
return QN("Un pavé droit est posé à l'origine d'un repère de l'espace ; son sommet opposé à "+M("O")+" est "+M("F"+T3([a,b,c]))+". Calcule la distance "+M("OF")+".",d,
"Diagonale de la base : "+M("OB^2 = "+a+"^2 + "+b+"^2 = "+(a*a+b*b))+". Puis, dans le triangle "+M("OBF")+" rectangle en "+M("B")+" : "+M("OF^2 = "+(a*a+b*b)+" + "+c+"^2 = "+d*d)+", "+M("OF = "+d)+".",
{ctx:"diagonale",fig:fig(a,b,c,{noDims:true,accent:[["O","F",1],["O","B",1]]}),
guide:[GR(M("OB^2")+" (diagonale de la base, au carré) ?",a*a+b*b,M(a*a+b*b)+"."),GR(M("OF^2")+" ?",d*d,M(d*d)+"."),GR(M("OF")+" ?",d,M(d)+".")],
traps:[TR(a+b+c,"On n'additionne pas les coordonnées : Pythagore, deux fois."),TR(d*d,"C'est OF² : prends la racine."),TR(Math.sqrt(a*a+b*b),"C'est la diagonale de la base [OB] ; il reste à monter de "+c+".")]});},
()=>{const[u,w,d]=pk([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[4,3,5],[12,5,13]]),c=R.int(2,5),A=[u,0,c],B=[0,w,c];
return QN("Dans un repère de l'espace, calcule la distance entre les points "+M("E"+T3(A))+" et "+M("G"+T3(B))+".",d,
"Les deux points ont la même cote "+M("z = "+c)+" : ils sont dans un même plan horizontal. Écarts : "+M(u)+" selon "+M("x")+", "+M(w)+" selon "+M("y")+" ; "+M("EG = \\sqrt{"+u+"^2 + "+w+"^2} = "+d)+".",
{ctx:"diag-face",fig:fig(u,w,c,{noDims:true,accent:[["E","G"]]}),
guide:[GR("Écart selon "+M("x")+" ?",u,M(u)+"."),GR("Écart selon "+M("y")+" ?",w,M(w)+"."),GR(M("EG")+" ?",d,M("\\sqrt{"+u*u+" + "+w*w+"} = "+d)+".")],
traps:[TR(u+w,"Pythagore : on additionne les carrés, puis on prend la racine."),TR(Math.sqrt(u*u+w*w+c*c),"Les deux points ont la même cote "+c+" : l'écart selon z est nul."),TR(d*d,"C'est EG² : prends la racine.")]});},
()=>{let[a,b,c]=dims();if(a%2)a++;if(b%2)b++;const h=R.int(2,5),p=[a/ 2,b/ 2,c+h];
return QP("Sur un pavé droit posé à l'origine d'un repère de l'espace (longueurs sur la figure), on pose une pyramide dont la base est la face du dessus "+M("DEFG")+" et dont le sommet "+M("S")+" est à "+M(h)+" unités au-dessus du centre de cette face. Donne les coordonnées de "+M("S")+" (« x ; y ; z »).",p,
"Centre de la face du dessus : "+M(T3([a/ 2,b/ 2,c]))+". On monte de "+M(h)+" : "+M("S"+T3(p))+".",
{ctx:"pyramide-sommet",fig:fig(a,b,c,{more:{S:p},accent:[["S","D"],["S","E"],["S","F"],["S","G"]],labels:["O","A","B","C","D","E","F","G","S"]}),
guide:[GP("Centre de la face du dessus ?",[a/ 2,b/ 2,c],M(T3([a/ 2,b/ 2,c]))+"."),GP("Sommet "+M("S")+" ?",p,M(T3(p))+".")],
traps:[TP([a/ 2,b/ 2,h],"S est "+h+" unités au-dessus de la face du dessus, qui est déjà à la hauteur "+c+"."),TP([a,b,c+h],"Le sommet est au-dessus du centre de la face, pas au-dessus de F."),TP([b/ 2,a/ 2,c+h],"L'ordre : x (vers l'avant), y, z.")]});},
],
};
const PROBS={

repere3d:[()=>{const[cx,nm,u,Q]=pk([["boite","Une boîte en forme de pavé droit","dm",[[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[6,6,7,11],[3,4,12,13],[2,4,4,6]]],
["salle","Une salle de sport (un pavé droit)","m",[[6,6,3,9],[10,10,5,15],[9,12,8,17],[12,12,6,18]]],
["aquarium","Un aquarium en forme de pavé droit","dm",[[4,8,8,12],[2,6,3,7],[4,12,6,14],[3,6,6,9],[6,6,3,9]]]]),[a,b,c,d]=pk(Q),k=R.int(0,2),cn=["Abscisse (x)","Ordonnée (y)","Cote (z)"][k],cv=[a,b,c][k]/ 2;
const vol=a*b*c,lab1=cx==="aquarium"?"a) Contenance de l'aquarium (L ; 1 dm³ = 1 L)":"a) Volume ("+u+"³)";
return Object.assign(P(nm+(cx==="aquarium"?" est posé":" est posée")+" à l'origine O d'un repère de l'espace ; le sommet opposé à O est "+M("F"+T3([a,b,c]))+" (en "+u+").",[[lab1,vol],["b) "+cn+" du centre du pavé (milieu de [OF])",cv],["c) Longueur de la diagonale OF ("+u+")",d]],
["Les coordonnées de F sont les dimensions du pavé. Le centre est le milieu de [OF] : moyenne des coordonnées.","Diagonale : Pythagore deux fois, "+M("OF^2 = x^2 + y^2 + z^2")+"."],
"a) "+M(a+" \\cdot "+b+" \\cdot "+c+" = "+vol)+(cx==="aquarium"?" dm³, soit "+vol+" L":" "+u+"³")+" ; b) "+M(fT([a,b,c][k])+" : 2 = "+fT(cv))+" ; c) "+M("\\sqrt{"+a*a+" + "+b*b+" + "+c*c+"} = \\sqrt{"+d*d+"} = "+d)+" "+u+"."),{ctx:cx});}],
};
reg([
{id:"repere3d",theme:"es",label:"Repérer un point dans l'espace",ex:"F(4 \\,;\\, 3 \\,;\\, 2)",CH:[11],lv:RP,probs:PROBS.repere3d,
hint:"Un point de l'espace a trois coordonnées (x ; y ; z) : x vers l'avant, y vers la droite, z vers la hauteur. Pavé posé à l'origine : les coordonnées du sommet opposé sont ses trois dimensions. Milieu : moyenne des coordonnées. Distance : Pythagore deux fois.",
lesson:["Repère de l'espace","Trois nombres pour situer un point : avant, droite, haut.",
"Dans un repère de l'espace, trois axes perpendiculaires partent de l'origine \\(O\\) : l'axe des \\(x\\) (dessiné en fuyante, vers l'avant), l'axe des \\(y\\) (vers la droite) et l'axe des \\(z\\) (vers le haut). Le point \\(P(x \\,;\\, y \\,;\\, z)\\) s'atteint en avançant de \\(x\\), puis de \\(y\\), puis en montant de \\(z\\). Pour un pavé posé à l'origine avec ses arêtes sur les axes, le sommet opposé a pour coordonnées les trois dimensions. Le milieu de deux points a pour coordonnées les moyennes. La distance se calcule avec Pythagore, comme la diagonale d'un pavé.",
["Pavé \\(4 \\times 3 \\times 2\\) : sommet opposé \\(F(4 \\,;\\, 3 \\,;\\, 2)\\), centre \\((2 \\,;\\, 1{,}5 \\,;\\, 1)\\).","\\(OF = \\sqrt{2^2 + 3^2 + 6^2} = 7\\) pour \\(F(2 \\,;\\, 3 \\,;\\, 6)\\)."],
"L'ordre des coordonnées compte : \\((4 \\,;\\, 3 \\,;\\, 2)\\) et \\((3 \\,;\\, 4 \\,;\\, 2)\\) sont deux points différents."],
comps:["Lire les coordonnées d'un point de l'espace","Calculer les coordonnées d'un milieu ou d'un centre","Calculer une distance dans l'espace"],
act:{retiens:{regle:"Un point de l'espace a trois coordonnées \\((x \\,;\\, y \\,;\\, z)\\) ; \\(z\\) est la hauteur. Distance à l'origine : \\(\\sqrt{x^2 + y^2 + z^2}\\).",exemple:["Pavé posé à l'origine, de dimensions 4, 3 et 2 : le sommet opposé est \\(F(4 \\,;\\, 3 \\,;\\, 2)\\).","\\(F(2 \\,;\\, 3 \\,;\\, 6)\\) : \\(OF = \\sqrt{4 + 9 + 36} = 7\\).","Milieu de \\([FG]\\) : moyenne des coordonnées, \\(\\left(\\frac{x_F + x_G}{2} \\,;\\, \\frac{y_F + y_G}{2} \\,;\\, \\frac{z_F + z_G}{2}\\right)\\).","\\(K\\) milieu de \\([PQ]\\) : \\(Q = 2K - P\\) ; \\(P(3 \\,;\\, 0 \\,;\\, 0)\\), \\(K(2 \\,;\\, 1{,}5 \\,;\\, 2)\\) : \\(Q(1 \\,;\\, 3 \\,;\\, 4)\\).","Centre d'une face : une coordonnée reste celle de la face.","\\(AB^2\\) = somme des carrés des écarts en \\(x\\), \\(y\\) et \\(z\\)."],piege:"La distance n'est pas la somme des coordonnées."},

predict:{q:"Pour F(1 ; 4 ; 8), la distance OF vaut…",choices:["13","9","81"],good:1,why:"OF² = 1² + 4² + 8² = 81, donc OF = 9 : on n'additionne pas les coordonnées."},
plus:[{d:"Pour \\(F(4 \\,;\\, 6 \\,;\\, 2)\\), tape la hauteur z du centre de la face du dessus.",ans:2,ok:"Le centre reste sur la face : \\(z = 2\\).",no:"Le centre reste sur la face."},
{d:"Tape la distance de \\(A(1 \\,;\\, 2 \\,;\\, 0)\\) à \\(B(4 \\,;\\, 6 \\,;\\, 12)\\).",ans:13,ok:"\\(\\sqrt{3^2 + 4^2 + 12^2} = 13\\).",no:"Écarts en \\(x\\), \\(y\\) et \\(z\\), puis Pythagore."}],
defis:["Un pavé de dimensions 4 (selon x), 3 (selon y) et 2 (selon z) est posé à l'origine. Tape la hauteur z de son sommet opposé F.","Pour \\(F(2 \\,;\\, 3 \\,;\\, 6)\\), tape la distance \\(OF\\)."],
play:toi(["z est la dimension verticale","OF² = 2² + 3² + 6²"],[W(2,"F(4 ; 3 ; 2) : z = 2, la hauteur du pavé."),W(7,"√(4 + 9 + 36) = √49 = 7.")])}},
]);
})();

indicesForme("repere3d",{
"point-arete":"Lis les coordonnées de l'extrémité de l'arête sur la figure ; P se déplace le long de l'arête : une seule coordonnée change.",
"centre-face":"Le centre d'une face est le milieu de sa diagonale : moyenne des coordonnées de deux sommets opposés de la face.",
"sommet":"Chaque coordonnée du sommet se lit en suivant les arêtes depuis O : longueur, largeur, hauteur.",
"volume":"Les coordonnées du sommet opposé à O donnent les trois dimensions du pavé.",
"milieu-arete":"Lis les coordonnées des deux extrémités de l'arête ; le milieu a pour coordonnées leurs moyennes.",
"diag-face":"Calcule l'écart selon chaque axe, puis utilise Pythagore (dans l'espace : somme des trois carrés).",
"pyramide-sommet":"Le sommet S est au-dessus du centre de la face du dessus : trouve ce centre, puis ajoute la hauteur à z.",
"centre":"Le centre est le milieu de [OF] : moyenne des coordonnées de O et de F.",
"diagonale":"Distance OF : somme des carrés des trois coordonnées de F, puis racine carrée.",
"cote-inverse":"Écris \\(OA^2\\) avec les trois coordonnées : il reste une équation en \\(z^2\\).",
"diag-volume":"Trouve d'abord la hauteur du pavé.",
"dist-centre":"Trouve d'abord les coordonnées du centre (milieu de [OF]), puis sa distance à O.",
});

