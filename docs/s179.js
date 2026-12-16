


(function(){
const R2={
eq1:["Équations du 1er degré","Résoudre, c'est trouver tous les nombres qui rendent l'égalité vraie.",
"Une équation est une balance : on peut faire la même opération des deux côtés (ajouter, soustraire, multiplier ou diviser par un nombre non nul) sans changer ses solutions. On regroupe les \\(x\\) d'un côté et les nombres de l'autre, puis on divise par le coefficient de \\(x\\), avec son signe. On contrôle en remplaçant \\(x\\) dans l'équation de départ.",
["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).","\\(7 - 2x = 15\\), \\(-2x = 8\\), \\(x = -4\\).","\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction."],
"Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés."],
eqfrac:["Parenthèses et fractions","On se ramène à une équation sans parenthèses ni fractions.",
"Parenthèses : on développe (ou on divise d'abord les deux membres, si c'est plus simple). Un « − » devant une parenthèse change le signe de chaque terme. Fractions : on multiplie <b>chaque terme</b> des deux membres par le plus petit dénominateur commun ; un « − » devant une fraction porte sur tout son numérateur. Deux fractions égales : produit en croix.",
["\\(\\frac{x}{2} + \\frac{x}{3} = 5\\) ; fois 6 : \\(3x + 2x = 30\\), \\(x = 6\\).","\\(\\frac{x + 1}{2} - \\frac{x - 3}{3} = 2\\) ; fois 6 : \\(3(x + 1) - 2(x - 3) = 12\\), \\(x = 3\\).","\\(\\frac{2x - 1}{3} = \\frac{x + 4}{2}\\) ; en croix : \\(2(2x - 1) = 3(x + 4)\\), \\(x = 14\\)."],
"Quand on multiplie par 6, le nombre seul du membre de droite est aussi multiplié par 6."],
eqspec:["Aucune solution, tous les nombres","Une équation du 1er degré n'a pas toujours une seule solution.",
"Si, en regroupant, les \\(x\\) disparaissent, il reste une égalité entre deux nombres. Fausse (\\(3 = 5\\)) : aucun nombre ne convient, \\(S = \\varnothing\\). Vraie (\\(0 = 0\\)) : tous les nombres conviennent, \\(S = \\mathbb{R}\\). Si les \\(x\\) ne disparaissent pas, il y a une seule solution, qui peut être \\(0\\).",
["\\(2x + 3 = 2x + 5\\) donne \\(3 = 5\\) : faux, aucune solution.","\\(3(x + 2) = 3x + 6\\) donne \\(0 = 0\\) : vrai, tous les nombres.","\\(5x + 2 = 3x + 2\\) donne \\(2x = 0\\), \\(x = 0\\) : une solution."],
"« \\(x = 0\\) » est une solution ; « aucune solution » est tout autre chose."],
formule:["Transformer une formule","Isoler une lettre, c'est résoudre une équation dont cette lettre est l'inconnue.",
"Les autres lettres se traitent comme des nombres. On défait les opérations qui entourent la lettre cherchée, de l'extérieur vers l'intérieur, en faisant la même opération des deux côtés. Si la lettre est au carré et représente une grandeur positive, on termine par une racine carrée.",
["\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).","\\(A = \\frac{(B + b)h}{2}\\), \\(B + b = \\frac{2A}{h}\\), \\(B = \\frac{2A}{h} - b\\).","\\(A = \\pi r^2\\), \\(r^2 = \\frac{A}{\\pi}\\), \\(r = \\sqrt{\\frac{A}{\\pi}}\\)."],
"Dans \\(v = u + at\\), on soustrait \\(u\\) <b>avant</b> de diviser par \\(a\\) : \\(t = \\frac{v - u}{a}\\)."],
probeq:["Mettre un problème en équation","L'algèbre traduit un énoncé en une équation qu'on sait résoudre.",
"1. Lire et repérer ce qu'on cherche. 2. Choisir l'inconnue et écrire ce qu'elle représente. 3. Traduire l'énoncé en équation (un dessin ou un tableau aide). 4. Résoudre. 5. Vérifier dans l'énoncé, pas seulement dans l'équation. 6. Répondre par une phrase.",
["Trois entiers consécutifs de somme 48 : \\(n + (n + 1) + (n + 2) = 48\\), \\(n = 15\\).","Prix après 20 % de réduction : 300 CHF, donc \\(0{,}8x = 300\\), \\(x = 375\\) CHF.","Notes 4 ; 4,5 ; 5 : pour 5 de moyenne avec une 4e note, \\(\\frac{13{,}5 + x}{4} = 5\\), \\(x = 6{,}5\\) : impossible !"],
"Une solution de l'équation peut ne pas convenir au problème (note supérieure à 6, nombre d'objets non entier, âge négatif)."],
eq2fact:["Résoudre en factorisant","Beaucoup d'équations du 2e degré se résolvent sans formule.",
"Méthode directe : \\(x^2 = a\\) a deux solutions \\(\\pm\\sqrt{a}\\) si \\(a > 0\\), une (0) si \\(a = 0\\), aucune si \\(a < 0\\). Pour les autres équations : on ramène tout à gauche (\\(\\ldots = 0\\)), on factorise (mise en évidence, identité remarquable, trinôme) et on annule chaque facteur.",
["\\(4x^2 = 9\\), \\(x = \\pm\\frac{3}{2}\\).","\\(x^2 = 5x\\), \\(x(x - 5) = 0\\) : \\(x = 0\\) ou \\(x = 5\\).","\\(x^2 + 4x = 21\\), \\((x + 7)(x - 3) = 0\\) : \\(x = -7\\) ou \\(x = 3\\)."],
"Ne divise jamais par \\(x\\) : tu perdrais la solution \\(x = 0\\)."],
eq2:["Le produit nul","Un produit vaut zéro si et seulement si l'un de ses facteurs vaut zéro.",
"\\(A \\cdot B = 0 \\iff A = 0\\) ou \\(B = 0\\). On écrit l'équation sous forme « produit \\(= 0\\) », puis on résout chaque facteur \\(= 0\\). Un facteur qui ne s'annule jamais (\\(3\\), \\(x^2 + 1\\)) ne donne pas de solution.",
["\\((x - 2)(x + 5) = 0\\) : \\(x = 2\\) ou \\(x = -5\\).","\\((3x - 1)(x + 4)x = 0\\) : trois solutions, \\(\\frac{1}{3}\\), \\(-4\\) et \\(0\\).","\\((x - 2)(x + 3) = 6\\) : on développe d'abord, \\(x^2 + x - 12 = 0\\), puis \\((x + 4)(x - 3) = 0\\)."],
"Seul 0 a cette propriété : \\((x - 2)(x + 3) = 6\\) ne dit pas que \\(x - 2 = 6\\)."],
eq2disc:["La formule du 2e degré","Une méthode qui marche pour toute équation \\(ax^2 + bx + c = 0\\).",
"On calcule le discriminant \\(\\Delta = b^2 - 4ac\\). Si \\(\\Delta > 0\\) : deux solutions \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\). Si \\(\\Delta = 0\\) : une solution \\(x = \\frac{-b}{2a}\\). Si \\(\\Delta < 0\\) : aucune solution réelle. La somme des solutions vaut \\(-\\frac{b}{a}\\), leur produit \\(\\frac{c}{a}\\).",
["\\(5x^2 - 4x - 1 = 0\\) : \\(\\Delta = 36\\), \\(x = \\frac{4 \\pm 6}{10}\\), soit \\(1\\) ou \\(-\\frac{1}{5}\\).","\\(x^2 - 2x + 1 = 0\\) : \\(\\Delta = 0\\), \\(x = 1\\).","\\(x^2 - 2x - 1 = 0\\) : \\(\\Delta = 8\\), \\(x = 1 \\pm \\sqrt{2}\\)."],
"On divise par \\(2a\\), et le numérateur commence par \\(-b\\) : si \\(b = -4\\), \\(-b = 4\\)."],
probeq2:["Problèmes du 2e degré","Certains problèmes mènent à une équation qui contient \\(x^2\\).",
"On pose l'inconnue, on écrit l'équation (aire, Pythagore, produit…), on la ramène à \\(ax^2 + bx + c = 0\\) et on la résout. Puis on garde seulement les solutions qui ont un sens : une longueur ou une durée est positive, une largeur d'allée ne dépasse pas le jardin.",
["Rectangle de largeur \\(x\\), longueur \\(x + 3\\), aire 40 : \\(x^2 + 3x - 40 = 0\\), \\(x = 5\\) (on écarte \\(-8\\)).","Deux entiers consécutifs de produit 72 : \\(n(n + 1) = 72\\), \\(n = 8\\)."],
"L'équation a souvent deux solutions ; le problème n'en garde parfois qu'une."],
eq3:["Équations de degré 3","On se ramène à un produit nul.",
"On ramène tout à gauche, on met en évidence \\(x\\) (ou \\(x^2\\), ou un groupe), on factorise ce qui reste, puis on annule chaque facteur. Une équation de degré 3 a au plus trois solutions.",
["\\(x^3 - 9x = 0\\), \\(x(x - 3)(x + 3) = 0\\) : \\(-3\\), \\(0\\), \\(3\\).","\\(x^3 - 7x^2 + 12x = 0\\), \\(x(x - 3)(x - 4) = 0\\).","\\(x^3 + 2x^2 - 9x - 18 = (x + 2)(x^2 - 9)\\) : \\(-3\\), \\(-2\\), \\(3\\)."],
"Diviser par \\(x\\) fait perdre la solution \\(x = 0\\)."],
bicarre:["Équations bicarrées","Une équation en \\(x^4\\) et \\(x^2\\) est du 2e degré « déguisée ».",
"On pose \\(X = x^2\\), on résout \\(aX^2 + bX + c = 0\\), puis on revient à \\(x\\) : chaque \\(X > 0\\) donne deux solutions \\(\\pm\\sqrt{X}\\), \\(X = 0\\) donne \\(0\\), et \\(X < 0\\) n'en donne aucune.",
["\\(x^4 - 5x^2 + 4 = 0\\) : \\(X = 1\\) ou \\(X = 4\\), donc \\(x = \\pm 1\\) ou \\(x = \\pm 2\\).","\\(x^4 + 3x^2 - 4 = 0\\) : \\(X = 1\\) ou \\(X = -4\\), donc \\(x = \\pm 1\\)."],
"Les solutions sont les valeurs de \\(x\\), pas celles de \\(X\\) : il faut revenir à \\(x\\)."],
eqirr:["Équations irrationnelles","L'inconnue est sous une racine carrée.",
"On isole la racine, on élève les deux membres au carré, on résout, puis on <b>vérifie</b> chaque valeur dans l'équation de départ. Élever au carré peut ajouter des solutions « parasites » : si \\(A^2 = B^2\\), on a \\(A = B\\) ou \\(A = -B\\). Une racine carrée n'est jamais négative.",
["\\(\\sqrt{x + 3} = 4\\), \\(x + 3 = 16\\), \\(x = 13\\).","\\(\\sqrt{x + 7} = x + 1\\), au carré \\(x^2 + x - 6 = 0\\) : \\(2\\) convient, \\(-3\\) est parasite (\\(x + 1 = -2 < 0\\))."],
"\\(\\sqrt{x + 1} = -2\\) n'a aucune solution : une racine n'est jamais négative."],
};
for(const[id,v]of Object.entries(R2))LESSONS[id]=L_(...v);


const fr=(v)=>{if(Math.abs(v-Math.round(v))<1e-9)return String(Math.round(v)).replace("-","−");for(let d=2;d<=60;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return(v<0?"−":"")+Math.abs(Math.round(v*d))+"/"+d;return String(+v.toFixed(3)).replace(".",",").replace("-","−");};
const nb=(v)=>String(+(+v).toFixed(3)).replace(".",",").replace("-","−");
const cx=(a)=>{const s=fr(Math.abs(a));return(a<0?"−":"")+(s==="1"?"x":s.includes("/")?s.replace("/","x/"):s+"x");};
const side=(a,b)=>{if(Math.abs(a)<1e-9&&Math.abs(b)<1e-9)return"0";let t=Math.abs(a)>1e-9?cx(a):"";if(Math.abs(b)>1e-9)t+=t?(b<0?" − ":" + ")+fr(Math.abs(b)):fr(b);return t;};
const near=(u,v)=>Math.abs(u-v)<1e-9;


const balance=(E,opts={})=>(box,onWin)=>{
let step=0,k=1,st,hist;
const load=()=>{if(step>=E.length)return;st=E[step].slice(0,4);hist=[E[step][4]||side(st[0],st[1])+" = "+side(st[2],st[3])];k=1;};
load();
const ops=[["+","+ k"],["-","− k"],["+x","+ kx"],["-x","− kx"],["*","× k"],["/","÷ k"]];
const draw=()=>{
if(step>=E.length)return;
const[a,b,c,d]=st,gone=near(a,0)&&near(c,0);
box.innerHTML=`<div class="act-out">${hist.map((h,i)=>(i?"⇔ ":"")+h).join("<br>")}</div>
        ${gone?`<div class="small muted">Plus de x : l'égalité ${fr(b)} = ${fr(d)} est ${near(b,d)?"vraie":"fausse"}. Que conclus-tu ?</div><div class="seg"><button type="button" data-c="none">Aucune solution</button><button type="button" data-c="all">Tous les nombres</button></div>`
:`${actStepper("k",fr(k),"k")}<div class="seg act-ops">${ops.map(([o,l])=>`<button type="button" data-o="${o}">${l.replace("kx",Math.abs(k)===1?(k<0?"(−x)":"x"):(k<0?"("+fr(k)+"x)":fr(k)+"x")).replace("k",k<0?"("+fr(k)+")":fr(k))}</button>`).join("")}</div><div class="small muted">La même opération s'applique aux deux membres.</div>`}`;
if(!gone){
actBindStepper(box,"k",()=>k,(v)=>{k=v===0?(k>0?-1:1):v;draw();},-12,12);
box.querySelectorAll("[data-o]").forEach((el)=>(el.onclick=()=>{
const o=el.dataset.o;
if(o==="+"){st[1]+=k;st[3]+=k;}else if(o==="-"){st[1]-=k;st[3]-=k;}
else if(o==="+x"){st[0]+=k;st[2]+=k;}else if(o==="-x"){st[0]-=k;st[2]-=k;}
else if(o==="*")st=st.map((v)=>v*k);else st=st.map((v)=>v/ k);
st=st.map((v)=>(Math.abs(v-Math.round(v))<1e-9?Math.round(v):v));
hist.push(side(st[0],st[1])+" = "+side(st[2],st[3]));if(hist.length>6)hist.splice(1,1);check();
}));
}else box.querySelectorAll("[data-c]").forEach((el)=>(el.onclick=()=>{
const ok=(el.dataset.c==="all")===near(st[1],st[3]);
if(!ok){$hint(box,"Relis l'égalité qui reste : est-elle vraie ou fausse ?");return;}
onWin(step,E[step][5]||(near(st[1],st[3])?"0 = 0 est toujours vrai : tous les nombres sont solutions.":"L'égalité est fausse quel que soit x : aucune solution."));step++;load();draw();
}));
};
const check=()=>{
const[a,b,c,d]=st;
const sol=(near(a,1)&&near(b,0)&&near(c,0))?d:(near(c,1)&&near(d,0)&&near(a,0))?b:null;
if(sol!==null){onWin(step,E[step][5]||"Solution : x = "+fr(sol)+".<br>Contrôle-la dans l'équation de départ.");step++;load();}
draw();
};
draw();
};



const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.start,step=0;const seen=new Set();
const draw=()=>{
box.innerHTML=actStepper(o.label||"x",nb(x),"x")+o.show(x,step)+(o.note?`<div class="small muted">${o.note}</div>`:"");
box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return;const m=o.wins[step](x,seen);if(m){onWin(step,m);step++;check();}};
draw();
};


const chooser=(D)=>(box,onWin)=>{
let step=0,j=0;
const draw=()=>{
if(step>=D.length)return;
const S=D[step],cur=S[j];
box.innerHTML=`<div class="act-out">${S.slice(0,j+1).map((s)=>s.f).join("<br>⇔ ")}</div><div class="small muted">${cur.ask}</div>
        <div class="seg">${cur.ch.map((c,i)=>`<button type="button" data-ch="${i}">${c}</button>`).join("")}</div>`;
box.querySelectorAll("[data-ch]").forEach((el)=>(el.onclick=()=>{
if(+el.dataset.ch!==cur.good){$hint(box,cur.no);return;}
j++;
if(j>=S.length-1){onWin(step,S[S.length-1].f+". "+S[S.length-1].why);step++;j=0;}
draw();
}));
};
draw();
};

const sq=(v)=>nb(v*v);
Object.assign(ACTIVE,{
eq1:{
predict:{q:"Dans 3x + 5 = 20, on « fait passer » le 5 de l'autre côté. Que fait-on vraiment ?",choices:["On soustrait 5 des deux côtés","On efface le 5","On divise par 5"],good:0,why:"Une équation est une balance : on retire 5 des deux plateaux, 3x = 15. Le 5 ne « saute » pas : il est soustrait des deux côtés."},
defis:["Résous 3x + 5 = 20 en choisissant k et l'opération.","Résous 5x − 3 = 2x + 9 : commence par les x.","Résous 7 − 2x = 15 (attention au signe de −2x)."],
play:balance([[3,5,0,20],[5,-3,2,9],[-2,7,0,15]]),
},
eqfrac:{

retiens:{regle:"Fractions : on multiplie chaque terme des deux membres par le plus petit dénominateur commun (un multiple de tous les dénominateurs). Un nombre seul est lui aussi multiplié. Il reste une équation sans fraction, qu'on résout.",exemple:["\\(\\frac{x}{2} + \\frac{x}{3} = 5\\) ; fois 6 : \\(3x + 2x = 30\\), \\(x = 6\\).","\\(\\frac{x}{4} - 1 = \\frac{x}{6}\\) ; fois 12 : \\(3x - 12 = 2x\\), \\(x = 12\\).","\\(\\frac{x + 1}{2} = \\frac{x - 3}{3} + 2\\) ; fois 6 : \\(3(x + 1) = 2(x - 3) + 12\\), \\(x = 3\\)."]},
predict:{q:"Pour faire disparaître les fractions de x/2 + x/3 = 5, on multiplie les deux membres par…",choices:["5","6","2 + 3"],good:1,why:"6 est un multiple de 2 et de 3 : 6 · x/2 = 3x et 6 · x/3 = 2x. Et le 5 devient 30."},
defis:["Résous x/2 + x/3 = 5 : multiplie d'abord par 6.","Résous x/4 − 1 = x/6.","Résous (x + 1)/2 = (x − 3)/3 + 2."],
play:balance([[1/ 2+1/ 3,0,0,5,"x/2 + x/3 = 5"],[1/ 4,-1,1/ 6,0,"x/4 − 1 = x/6"],[1/ 2,1/ 2,1/ 3,1,"(x + 1)/2 = (x − 3)/3 + 2"]]),
},
eqspec:{
predict:{q:"3x + 1 = 3x + 4 : combien de solutions ?",choices:["Une : x = 0","Aucune","Une infinité"],good:1,why:"Quel que soit x, le membre de droite vaut 3 de plus que celui de gauche : jamais égaux. Aucune solution."},
defis:["Résous 2x + 3 = 2x + 5.","Résous 3(x + 1) = 3x + 3.","Résous 4x + 1 = x + 1 (attention : les x ne disparaissent pas)."],
play:balance([[2,3,2,5],[3,3,3,3,"3(x + 1) = 3x + 3"],[4,1,1,1,"4x + 1 = x + 1","x = 0 : c'est une vraie solution, pas « aucune solution »."]]),
},
formule:{

retiens:{regle:"Les autres lettres se traitent comme des nombres. On défait les opérations qui entourent la lettre cherchée, de l'extérieur vers l'intérieur, en faisant la même opération des deux côtés.",exemple:["\\(P = 4c\\), \\(c = \\frac{P}{4}\\).","\\(v = \\frac{d}{t}\\), \\(vt = d\\), \\(t = \\frac{d}{v}\\).","\\(A = \\frac{(B + b)h}{2}\\), \\(B + b = \\frac{2A}{h}\\), \\(B = \\frac{2A}{h} - b\\)."],piege:"Dans \\(A = \\frac{(B + b)h}{2}\\), on défait d'abord \\(: 2\\) et \\(\\cdot h\\), puis on soustrait \\(b\\) en dernier."},
predict:{q:"Dans v = d/t, pour isoler t, la première opération est…",choices:["× t des deux côtés","÷ v des deux côtés","− d des deux côtés"],good:0,why:"t est au dénominateur : on le fait remonter en multipliant par t, v · t = d ; puis on divise par v."},
defis:["Isole c dans P = 4c.","Isole t dans v = d/t.","Isole B dans A = (B + b) · h / 2."],
play:chooser([
[{f:"P = 4c",ask:"Que fais-tu des deux côtés ?",ch:["÷ 4","− 4","× 4"],good:0,no:"c est multiplié par 4 : on défait une multiplication par une division."},{f:"c = P/4",why:"On a défait « × 4 »."}],
[{f:"v = d/t",ask:"Première opération ?",ch:["÷ t","× t","− d"],good:1,no:"t est au dénominateur : on multiplie par t pour le faire remonter."},{f:"v · t = d",ask:"Et maintenant ?",ch:["÷ v","× v","− v"],good:0,no:"t est multiplié par v : on divise par v."},{f:"t = d/v",why:"On défait de l'extérieur vers l'intérieur."}],
[{f:"A = (B + b) · h / 2",ask:"Première opération ?",ch:["− b","× 2","÷ h"],good:1,no:"Commence par l'extérieur : la division par 2."},{f:"2A = (B + b) · h",ask:"Ensuite ?",ch:["÷ h","− b","÷ 2"],good:0,no:"La parenthèse est multipliée par h : divise par h."},{f:"2A/h = B + b",ask:"Enfin ?",ch:["+ b","− b","÷ b"],good:1,no:"On a B + b : on retire b."},{f:"B = 2A/h − b",why:"Trois opérations défaites, dans l'ordre inverse."}],
]),
},
probeq:{

retiens:{exemple:["Trois entiers consécutifs de somme 48 : \\(n + (n + 1) + (n + 2) = 48\\), \\(n = 15\\).","Somme 75 : \\(3n + 3 = 75\\), \\(n = 24\\) (24, 25, 26).","Quatre consécutifs de somme 98 : \\(4n + 6 = 98\\), \\(n = 23\\)."],piege:"Écris ce que représente l'inconnue : ici \\(n\\) est le plus petit, celui du milieu est \\(n + 1\\)."},
predict:{q:"Trois entiers consécutifs ont pour somme 36. Le plus petit est…",choices:["12","11","10"],good:1,why:"n + (n + 1) + (n + 2) = 3n + 3 = 36, donc n = 11 : 11 + 12 + 13 = 36. 12 est celui du milieu."},
defis:["Trouve trois entiers consécutifs de somme 48.","Trouve trois entiers consécutifs de somme 75.","Avec 4 nombres : trouve quatre entiers consécutifs de somme 98."],
play(box,onWin){
let n=10,k=3,step=0;
const draw=()=>{
const L=Array.from({length:k},(_,i)=>n+i),S=L.reduce((a,b)=>a+b,0);
box.innerHTML=`<div class="seg">${[3,4].map((v)=>`<button type="button" data-k="${v}" aria-pressed="${v===k}">${v} nombres</button>`).join("")}</div>${actStepper("n (le plus petit)",n,"n")}
            <div class="act-out">${L.join(" + ")} = <b>${S}</b><br><span class="small muted">en écriture littérale : ${k}n + ${k===3?3:6} = ${k} · ${n} + ${k===3?3:6}</span></div>`;
actBindStepper(box,"n",()=>n,(v)=>{n=v;draw();check();},1,60);
box.querySelectorAll("[data-k]").forEach((el)=>(el.onclick=()=>{k=+el.dataset.k;draw();check();}));
};
const T=[[3,48,"3n + 3 = 48 ⇔ 3n = 45 ⇔ n = 15."],[3,75,"3n + 3 = 75 ⇔ n = 24 : l'équation évite de tâtonner."],[4,98,"4n + 6 = 98 ⇔ 4n = 92 ⇔ n = 23."]];
const check=()=>{if(step<3){const[kk,S,m]=T[step];if(k===kk&&kk*n+(kk===3?3:6)===S){onWin(step,m);step++;}}};
draw();
},
},
eq2fact:{

retiens:{regle:"Méthode directe : \\(x^2 = a\\) a deux solutions \\(\\pm\\sqrt{a}\\) si \\(a > 0\\), une seule (0) si \\(a = 0\\), aucune si \\(a < 0\\). Pour les autres équations : on ramène tout à gauche (\\(\\ldots = 0\\)), on met en évidence et on annule chaque facteur.",exemple:["\\(x^2 = 16\\), \\(x = 4\\) ou \\(x = -4\\).","\\(x^2 = 3x\\), \\(x(x - 3) = 0\\) : \\(x = 0\\) ou \\(x = 3\\)."]},
predict:{q:"x² = 3x : combien de solutions ?",choices:["Une : x = 3","Deux : 0 et 3","Aucune"],good:1,why:"0² = 3 · 0 = 0 et 3² = 3 · 3 = 9 : deux solutions. Diviser par x aurait fait perdre x = 0."},
defis:["Trouve un nombre x tel que x² = 3x.","Trouves-en un autre !","Mode x² = 16 : trouve la solution négative."],
play:hunt({start:1,min:-6,max:6,show:(x,st)=>st<2
?`<div class="act-out">Équation : x² = 3x<br>Membre de gauche : x² = (${nb(x)})² = <b>${sq(x)}</b><br>Membre de droite : 3x = 3 · (${nb(x)}) = <b>${nb(3*x)}</b><br>${x*x===3*x?"<b>Égaux ✓</b>":"Pas égaux"}</div>`
:`<div class="act-out">Nouvelle équation : x² = 16<br>x² = (${nb(x)})² = <b>${sq(x)}</b><br>${x*x===16?"<b>Égal à 16 ✓</b>":"Pas égal à 16"}</div>`,note:"Change x avec − et + ; compare les deux membres.",
wins:[(x,s)=>(x*x===3*x?(s.add(x),"x = "+nb(x)+" : "+sq(x)+" = "+nb(3*x)+"."):null),(x,s)=>(x*x===3*x&&!s.has(x)?"Deux solutions : 0 et 3. x(x − 3) = 0.":null),(x)=>(x===-4?"x = −4 : (−4)² = 16. x² = 16 a deux solutions, ±4.":null)]}),
},
eq2:{

retiens:{regle:"\\(A \\cdot B = 0 \\iff A = 0\\) ou \\(B = 0\\). On écrit l'équation sous forme « produit \\(= 0\\) », puis on résout chaque facteur \\(= 0\\).",exemple:["\\((x - 2)(x + 5) = 0\\) : \\(x = 2\\) ou \\(x = -5\\).","\\((x - 2)(x + 5) = -6\\) : on développe d'abord, \\(x^2 + 3x - 4 = 0\\), puis \\((x + 4)(x - 1) = 0\\)."]},
predict:{q:"(x − 2)(x + 5) = 0. Une solution est…",choices:["x = −2","x = 2","x = 5"],good:1,why:"Si x = 2, le premier facteur vaut 0, donc le produit vaut 0. L'autre solution est x = −5."},
defis:["Trouve un x qui rend (x − 2)(x + 5) nul.","Trouve l'autre.","Trouve un x tel que (x − 2)(x + 5) = −6."],
play:hunt({start:0,min:-8,max:6,show:(x)=>`<div class="act-out">(${nb(x)} − 2) · (${nb(x)} + 5) = ${nb(x-2)} · ${nb(x+5)} = <b>${nb((x-2)*(x+5))}</b></div>`,
wins:[(x,s)=>((x-2)*(x+5)===0?(s.add(x),"x = "+nb(x)+" : un facteur vaut 0, donc le produit aussi."):null),(x,s)=>((x-2)*(x+5)===0&&!s.has(x)?"Les deux solutions : 2 et −5, une par facteur.":null),(x)=>((x-2)*(x+5)===-6?"x = "+nb(x)+" convient, mais ni x − 2 ni x + 5 ne vaut −6 : le produit nul ne marche qu'avec 0. Il faut développer : x² + 3x − 4 = 0, soit x = 1 ou x = −4.":null)]}),
},
eq2disc:{

plus:[{d:"\\(x^2 - 4x - 12 = 0\\) : \\(\\Delta = 16 + 48 = 64\\). Avec \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\), tape la plus grande solution.",ans:6,ok:"x = (4 + 8) ÷ 2 = 6. Ici b = −4, donc −b = 4, et √64 = 8.",no:"−b = 4, √Δ = 8 et 2a = 2."},
{d:"Et la plus petite solution ?",ans:-2,ok:"x = (4 − 8) ÷ 2 = −2. Vérification : 4 + 8 − 12 = 0.",no:"Prends le signe − devant √Δ."}],

retiens:{regle:"Pour \\(ax^2 + bx + c = 0\\), on calcule le discriminant \\(\\Delta = b^2 - 4ac\\). Si \\(\\Delta > 0\\) : deux solutions. Si \\(\\Delta = 0\\) : une solution. Si \\(\\Delta < 0\\) : aucune solution réelle (la parabole ne touche pas l'axe des x). Si \\(\\Delta \\ge 0\\), les solutions sont \\(x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}\\).",exemple:["\\(x^2 - 4x + c = 0\\) : \\(\\Delta = 16 - 4c\\).","\\(c = 4\\) : \\(\\Delta = 0\\), une solution ; \\(c > 4\\) : aucune ; \\(c < 0\\) : deux.","\\(x^2 - 4x - 12 = 0\\) : \\(\\Delta = 16 + 48 = 64\\), \\(x = \\frac{4 \\pm 8}{2}\\), donc \\(x = 6\\) ou \\(x = -2\\)."],piege:"Dans \\(\\Delta = b^2 - 4ac\\), \\(b^2\\) est toujours positif : avec \\(b = -4\\), \\(b^2 = 16\\)."},
predict:{q:"x² − 4x + c = 0. Si c devient très grand, le nombre de solutions…",choices:["augmente","devient 0","reste 2"],good:1,why:"La parabole monte : elle ne touche plus l'axe des x. Δ = 16 − 4c devient négatif dès que c > 4."},



defis:["Glisse la parabole pour que l'équation ait exactement une solution.","Glisse-la pour qu'elle n'en ait aucune.","Place-la avec c négatif : combien de solutions ?"],
play:(()=>{
const gx=(x)=>160+(x-2)*34,gy=(y)=>90-y*7;
const o={W:320,H:182,aria:"parabole y = x² − 4x + c à glisser par son sommet",
note:"Glisse le sommet de la parabole vers le haut ou le bas (ou flèches du clavier) : c change de 1 à chaque cran.",
init:(s,p)=>({c:p?p.c:1}),
handles:(st)=>[{x:gx(2),y:gy(st.c-4),label:"sommet, c = "+st.c,role:"slider",color:"var(--margin)"}],
move:(st,k,p)=>{st.c=MANIP.clamp(Math.round((90-p.y)/ 7+4),-8,10);},
nudge:(st,k,dx,dy)=>{st.c=MANIP.clamp(st.c+dy+dx,-8,10);},
draw:(st)=>{const c=st.c,D=16-4*c;let p="";
for(let x=-2.6;x<=6.61;x+=0.1)p+=(p?" L":"M")+gx(x).toFixed(1)+","+MANIP.clamp(gy(x*x-4*x+c),-10,192).toFixed(1);
const sols=D>0?[2-Math.sqrt(D)/ 2,2+Math.sqrt(D)/ 2]:D===0?[2]:[];
return`<line x1="0" y1="${gy(0)}" x2="320" y2="${gy(0)}" stroke="var(--ink)" stroke-width="1.3"/><text x="314" y="${gy(0)-5}" text-anchor="end" class="f-txt" font-size="11">x</text><path d="${p}" fill="none" stroke="var(--blue)" stroke-width="2.4"/>`
+sols.map((x)=>`<circle cx="${gx(x).toFixed(1)}" cy="${gy(0)}" r="5.5" fill="var(--ok)" stroke="var(--paper)" stroke-width="1.5"/>`).join("")
+`<text x="8" y="176" class="f-txt" font-size="13" font-weight="700">y = x² − 4x ${c<0?"− "+-c:"+ "+c}</text>`;},
out:(st)=>{const D=16-4*st.c,n=D>0?2:D===0?1:0;return`Δ = 16 − 4 · ${nb(st.c)} = <b>${nb(D)}</b> · nombre de solutions : <b>${n}</b>`;},
goal:[(st)=>(st.c===4?"c = 4 : Δ = 0, la parabole touche l'axe en x = 2 ; x² − 4x + 4 = (x − 2)².":""),
(st)=>(16-4*st.c<0?"c = "+st.c+" : Δ < 0, la parabole ne coupe pas l'axe : aucune solution réelle.":""),
(st)=>(st.c<0?"Si c < 0, −4c > 0 donc Δ > 0 : toujours deux solutions.":"")],
ask:[{q:"x² − 6x + c = 0 : quelle valeur de c donne exactement une solution ?",ans:9,ok:"Δ = 36 − 4c = 0 pour c = 9 : x² − 6x + 9 = (x − 3)².",no:"Δ = b² − 4ac = 36 − 4c doit valoir 0."},null,
{q:"Calcule Δ pour x² − 4x − 5 = 0.",ans:36,ok:"Δ = 16 − 4 · (−5) = 16 + 20 = 36 > 0 : deux solutions (5 et −1).",no:"Δ = b² − 4ac avec a = 1, b = −4, c = −5 : attention, −4 · (−5) = +20."}]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},
probeq2:{



retiens:{regle:"Méthode en 4 étapes : <b>1.</b> choisis l'inconnue (ici la largeur \\(x\\)) ; <b>2.</b> traduis l'énoncé en équation (aire = largeur · longueur : \\(x(x + 3) = 40\\)) ; <b>3.</b> ramène à « … = 0 » et résous (factorisation ou \\(\\Delta\\)) ; <b>4.</b> garde seulement les solutions qui ont un sens : une longueur est positive.",
exemple:["Aire 40 : \\(x(x + 3) = 40\\), donc \\(x^2 + 3x - 40 = 0\\), soit \\((x - 5)(x + 8) = 0\\) : \\(x = 5\\) ou \\(x = -8\\). Une largeur est positive : \\(x = 5\\), le rectangle mesure 5 sur 8.","Aire 70 : \\(x^2 + 3x - 70 = 0\\), soit \\((x - 7)(x + 10) = 0\\) : on garde \\(x = 7\\) (rectangle 7 sur 10) et on écarte \\(-10\\)."]},
predict:{q:"Un rectangle a une longueur égale à sa largeur + 3 et une aire de 40. Sa largeur est…",choices:["5","8","10"],good:0,why:"5 · 8 = 40. L'équation x(x + 3) = 40 a aussi la solution −8, qu'on écarte : une largeur est positive."},
defis:["Trouve la largeur pour une aire de 40.","Trouve la largeur pour une aire de 70.","Et pour une aire de 28 ?"],


play:(()=>{
const K=18,R=(x)=>[42+(x+3)*K,22+x*K];
const o={W:320,H:190,aria:"rectangle de largeur x et de longueur x + 3",
note:"Tire le coin rouge du rectangle (ou flèches du clavier) : la longueur reste la largeur + 3.",
init:()=>({x:2}),
handles:(st)=>{const[hx,hy]=R(st.x);return[{x:hx,y:hy,label:"largeur "+st.x,role:"slider",color:"var(--margin)"}];},
move:(st,k,p)=>{st.x=MANIP.clamp(Math.round(((p.x-42)/ K-3+(p.y-22)/ K)/ 2),1,9);},
nudge:(st,k,dx,dy)=>{st.x=MANIP.clamp(st.x+dx-dy,1,9);},
draw:(st)=>{const[hx,hy]=R(st.x);return`<rect x="42" y="22" width="${hx-42}" height="${hy-22}" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>`
+`<text x="${(42+hx)/ 2}" y="16" text-anchor="middle" class="f-txt" font-size="12">x + 3 = ${st.x+3}</text><text x="36" y="${(22+hy)/ 2+4}" text-anchor="end" class="f-txt" font-size="11">x = ${st.x}</text>`;},
out:(st)=>`Largeur ${st.x}, longueur ${st.x+3} · aire : ${st.x} · ${st.x+3} = <b>${st.x*(st.x+3)}</b>`,
goal:[(st)=>(st.x===5?"x = 5 : 5 · 8 = 40. L'équation x(x + 3) = 40 s'écrit x² + 3x − 40 = 0, soit (x − 5)(x + 8) = 0.":""),
(st)=>(st.x===7?"x = 7 : 7 · 10 = 70. Équation : x² + 3x − 70 = 0, soit (x − 7)(x + 10) = 0 ; on écarte −10.":""),
(st)=>(st.x===4?"x = 4 : x² + 3x − 28 = 0, soit (x − 4)(x + 7) = 0 ; on écarte −7.":"")],
ask:[{q:"L'équation x² + 3x − 40 = 0 a une autre solution, qu'on écarte. Laquelle ?",ans:-8,ok:"(x − 5)(x + 8) = 0 : x = −8, impossible pour une largeur (une longueur est positive).",no:"(x − 5)(x + 8) = 0 : annule le second facteur."},null,
{q:"Un autre rectangle : longueur = largeur + 2, aire 35. Sa largeur ?",ans:5,ok:"x(x + 2) = 35 : x² + 2x − 35 = 0, (x − 5)(x + 7) = 0 ; on garde 5 (rectangle 5 sur 7).",no:"Écris x(x + 2) = 35, ramène à « … = 0 » et factorise."}]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},
eq3:{

retiens:{regle:"On ramène tout à gauche, on met en évidence \\(x\\), on factorise ce qui reste, puis on annule chaque facteur. Une équation de degré 3 a au plus trois solutions.",exemple:["\\(x^3 - 4x = 0\\), \\(x(x - 2)(x + 2) = 0\\) : \\(-2\\), \\(0\\), \\(2\\).","\\(x^3 - 9x = 0\\), \\(x(x - 3)(x + 3) = 0\\) : \\(-3\\), \\(0\\), \\(3\\)."]},
predict:{q:"x³ − 4x = 0 : combien de solutions au plus ?",choices:["1","2","3"],good:2,why:"x(x − 2)(x + 2) = 0 : trois facteurs, trois solutions : −2, 0 et 2."},
defis:["Trouve une solution positive de x³ − 4x = 0.","Trouve une solution négative.","Trouve la troisième."],
play:hunt({start:1,min:-4,max:4,show:(x)=>`<div class="act-out">${nb(x)}³ − 4 · ${nb(x)} = ${nb(x**3)} − ${nb(4*x).replace("−","(−")+(x<0?")":"")} = <b>${nb(x**3-4*x)}</b></div>`,
wins:[(x)=>(x>0&&x**3===4*x?"x = 2 : 8 − 8 = 0.":null),(x)=>(x<0&&x**3===4*x?"x = −2 : −8 + 8 = 0.":null),(x)=>(x===0?"x = 0 : x(x − 2)(x + 2) = 0 a trois solutions.":null)]}),
},
bicarre:{
predict:{q:"x⁴ − 5x² + 4 = 0. Si l'on pose X = x², l'équation devient…",choices:["X² − 5X + 4 = 0","X⁴ − 5X + 4 = 0","X − 5X + 4 = 0"],good:0,why:"x⁴ = (x²)² = X². C'est une équation du 2e degré en X : X = 1 ou X = 4."},
defis:["Trouve une solution x de x⁴ − 5x² + 4 = 0.","Trouve une solution x de valeur absolue différente.","Trouve les quatre solutions."],
play:hunt({start:0,min:-3,max:3,show:(x)=>`<div class="act-out">X = x² = <b>${sq(x)}</b><br>X² − 5X + 4 = ${sq(x*x)} − ${nb(5*x*x)} + 4 = <b>${nb(x**4-5*x*x+4)}</b><br>${x**4-5*x*x+4===0?"<b>Solution ✓</b>":"Pas une solution"}</div>`,note:"Chaque valeur de X positive donne deux x opposés.",
wins:[(x,s)=>(x**4-5*x*x+4===0?(s.add(x),"x = "+nb(x)+" : X = "+sq(x)+"."):null),(x,s)=>{if(x**4-5*x*x+4===0)s.add(x);return[...s].some((u)=>Math.abs(u)!==Math.abs(x))&&x**4-5*x*x+4===0?"Deux valeurs de X : 1 et 4.":null;},(x,s)=>{if(x**4-5*x*x+4===0)s.add(x);return s.size===4?"Quatre solutions : −2, −1, 1, 2 (X = 1 et X = 4 en donnent deux chacune).":null;}]}),
},
eqirr:{
predict:{q:"√(x + 3) = x − 3. En élevant au carré, on trouve x = 6 ou x = 1. Les deux conviennent-elles ?",choices:["Oui","Non, seulement 6","Non, seulement 1"],good:1,why:"Pour 1 : √4 = 2, mais x − 3 = −2. Une racine n'est jamais négative : 1 est une solution « parasite »."},
defis:["Trouve x tel que √(x + 7) = x + 1.","Trouve un x tel que les carrés soient égaux mais pas les deux membres.","Trouve x tel que √(x + 7) = 4."],
play:hunt({start:0,min:-7,max:12,show:(x)=>`<div class="act-out">Membre de gauche : √(x + 7) = <b>${nb(+Math.sqrt(x+7).toFixed(3))}</b><br>Membre de droite : x + 1 = <b>${nb(x+1)}</b><br><span class="small muted">Au carré, à gauche : x + 7 = ${nb(x+7)}<br>Au carré, à droite : (x + 1)² = ${sq(x+1)}</span></div>`,
wins:[(x)=>(Math.sqrt(x+7)===x+1?"x = 2 : √9 = 3 = 2 + 1.":null),(x)=>(x+7===(x+1)**2&&Math.sqrt(x+7)!==x+1?"x = −3 : 4 = 4 au carré, mais √4 = 2 ≠ −2. Le carré a « oublié » le signe : on vérifie toujours.":null),(x)=>(Math.sqrt(x+7)===4?"x = 9 : x + 7 = 16.":null)]}),
},
});
})();




(function(){
const R2={
sys2:["Systèmes de deux équations","Résoudre un système, c'est trouver le couple \\((x \\,;\\, y)\\) qui vérifie les deux équations à la fois.",
"Substitution : on isole une inconnue dans une équation et on la remplace dans l'autre. Combinaison : on multiplie les équations pour que l'addition (ou la soustraction) fasse disparaître une inconnue. On termine en calculant l'autre inconnue et en vérifiant dans les <b>deux</b> équations.",
["\\(\\begin{cases} x + y = 10 \\\\ x - y = 2 \\end{cases}\\) : en additionnant, \\(2x = 12\\), \\(x = 6\\), \\(y = 4\\).","\\(\\begin{cases} y = 2x + 1 \\\\ 3x + y = 11 \\end{cases}\\) : \\(3x + 2x + 1 = 11\\), \\(x = 2\\), \\(y = 5\\)."],
"La réponse est un couple : x d'abord, puis y."],
sysprob:["Problèmes à deux inconnues","Deux informations, deux inconnues : un système.",
"1. Nommer les deux inconnues (et écrire ce qu'elles représentent). 2. Écrire une équation par information. 3. Résoudre. 4. Vérifier dans l'énoncé et répondre par une phrase.",
["35 têtes et 94 pattes : \\(p + \\ell = 35\\), \\(2p + 4\\ell = 94\\), donc 12 lapins et 23 poules.","Avec le courant : \\(v + c = 20\\) ; contre : \\(v - c = 14\\) ; donc \\(v = 17\\), \\(c = 3\\)."],
"Vérifie que la solution a un sens : un nombre d'animaux est entier et positif."],
sysgraph:["Systèmes et droites","Chaque équation d'un système 2 × 2 est une droite ; la solution est leur point commun.",
"Droites sécantes (pentes différentes) : une solution. Droites parallèles distinctes (même pente, ordonnées à l'origine différentes) : aucune solution. Droites confondues (équations proportionnelles) : une infinité de solutions.",
["\\(y = 2x + 1\\) et \\(y = 2x - 3\\) : parallèles, aucune solution.","\\(2x + 3y = 6\\) et \\(4x + 6y = 12\\) : confondues, une infinité.","\\(y = x + 1\\) et \\(y = -x + 5\\) : sécantes en \\((2 \\,;\\, 3)\\)."],
"Compare les pentes après avoir isolé y dans chaque équation."],
sys3:["Systèmes de trois équations","On ramène le système à un système 2 × 2, puis à une équation.",
"On élimine une inconnue en combinant deux paires de lignes ; on résout le système 2 × 2 obtenu ; on remonte pour trouver la troisième inconnue. Un système « en escalier » (triangulaire) se résout directement de bas en haut.",
["\\(\\begin{cases} x + y + z = 6 \\\\ y + z = 5 \\\\ z = 2 \\end{cases}\\) : \\(z = 2\\), \\(y = 3\\), \\(x = 1\\).","Astuce quand chaque ligne est la somme de deux inconnues : \\(\\begin{cases} x + y = 7 \\\\ y + z = 9 \\\\ x + z = 8 \\end{cases}\\). On additionne les trois lignes : \\(2x + 2y + 2z = 24\\), donc \\(x + y + z = 12\\). On retranche chaque ligne de 12 : \\(z = 12 - 7 = 5\\), \\(x = 12 - 9 = 3\\), \\(y = 12 - 8 = 4\\)."],
"Garde l'ordre (x ; y ; z) dans la réponse."],
affine:["Fonctions affines","\\(f(x) = ax + b\\) : une droite de pente \\(a\\) et d'ordonnée à l'origine \\(b\\).",
"La pente se calcule avec deux points : \\(a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}\\). L'ordonnée à l'origine est \\(b = f(0)\\), ou \\(b = f(x_1) - a x_1\\). Deux droites parallèles ont la même pente.",
["\\(f(1) = 5\\), \\(f(3) = 9\\) : \\(a = \\frac{4}{2} = 2\\), \\(b = 3\\), \\(f(x) = 2x + 3\\).","Taxi : 6 CHF + 3 CHF/km : \\(f(x) = 3x + 6\\)."],
"La pente est (différence des images) ÷ (différence des x), dans le même ordre en haut et en bas."],
affzero:["Zéro et signe","Une fonction affine change de signe une seule fois, en son zéro.",
"Zéro : on résout \\(ax + b = 0\\), \\(x = -\\frac{b}{a}\\). Si \\(a > 0\\), la fonction est négative avant le zéro et positive après ; si \\(a < 0\\), c'est l'inverse. Pour \\(f(x) > g(x)\\), on étudie le signe de \\(f(x) - g(x)\\).",
["\\(f(x) = 2x - 6\\) : zéro 3, \\(f(x) > 0\\) pour \\(x > 3\\).","\\(f(x) = -3x + 12\\) : zéro 4, \\(f(x) > 0\\) pour \\(x < 4\\)."],
"En divisant par un nombre négatif, on retourne le sens de l'inégalité."],
sysineq:["Systèmes d'inéquations","Toutes les conditions doivent être vraies en même temps.",
"On résout chaque inéquation, on représente les solutions sur une même droite graduée et on garde la partie commune (l'intersection). Crochet fermé pour ≤ et ≥ (borne comprise), ouvert pour < et >. Si les parties ne se chevauchent pas : aucune solution.",
["\\(x > 2\\) et \\(x \\le 5\\) : \\(S = \\,]2 \\,;\\, 5]\\).","\\(-2x > 4\\) donne \\(x < -2\\) (sens retourné).","\\(x < 1\\) et \\(x > 4\\) : \\(S = \\varnothing\\)."],
"On garde la partie commune, pas la réunion des deux."],
};
for(const[id,v]of Object.entries(R2))LESSONS[id]=L_(...v);

const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;




const hunt=(o)=>{const o2=Object.assign({ask:true},o);return Object.assign(hunt0(o2),{o:o2,mk:hunt0});};
const hunt0=(o)=>(box,onWin)=>{
let x=null,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1);
box.innerHTML=(actAnswerHtml(o.label||"Ta réponse"))+o.show(x,s);
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/\s/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(s,u,w)=>String(u/ w)));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,box.querySelector("svg.fig")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis les calculs affichés, puis recalcule.");};
actAnswerBind(box,go);
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(x!==null&&Math.abs(x-target)<1e-9?msg:"");

const plot=(fs,v,opts={})=>{const X=(x)=>160+x*18,Y=(y)=>110-y*12;let g="";
for(let k=-8;k<=8;k++)g+=`<line x1="${X(k)}" y1="10" x2="${X(k)}" y2="210" class="f-grid"/>`;
for(let k=-8;k<=8;k++)g+=`<line x1="16" y1="${Y(k)}" x2="304" y2="${Y(k)}" class="f-grid"/>`;
g+=`<line x1="16" y1="${Y(0)}" x2="304" y2="${Y(0)}" class="f-line"/><line x1="${X(0)}" y1="10" x2="${X(0)}" y2="210" class="f-line"/>`;
fs.forEach((f,i)=>{g+=`<line x1="${X(-8)}" y1="${Y(f(-8))}" x2="${X(8)}" y2="${Y(f(8))}" class="${i?"f-line":"f-accent"}" stroke-width="2.4" clip-path="inset(0)"/>`;});
if(v!==null&&v!==undefined&&Math.abs(v)<=8){g+=`<line x1="${X(v)}" y1="10" x2="${X(v)}" y2="210" class="f-line" stroke-dasharray="4 4"/>`;fs.forEach((f)=>{const y=f(v);if(Math.abs(y)<=8.5)g+=`<circle cx="${X(v)}" cy="${Y(y)}" r="4.5" class="f-dot"/>`;});}
(opts.pts||[]).forEach(([a,b])=>(g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="4" class="f-dot"/>`));
return svg(320,220,`<clipPath id="pcs"><rect x="16" y="10" width="288" height="200"/></clipPath><g clip-path="url(#pcs)">${g}</g>`,"repère");};

Object.assign(ACTIVE,{
sys2:{
predict:{q:"x + y = 8 et x − y = 2. Que vaut x ?",choices:["5","4","3"],good:0,why:"En additionnant les deux équations, les y disparaissent : 2x = 10, donc x = 5 (et y = 3). 4 et 4 font bien 8, mais 4 − 4 ne fait pas 2."},
defis:["y = −x + 10 et y = x − 2 : quelle valeur de x rend les deux y égaux ?","y = 2x + 1 et y = −x + 7 : trouve x.","y = x + 3 et y = −2x − 3 : trouve x."],
play:hunt({label:"x =",
show:(x,s)=>{const F=[[(t)=>-t+10,(t)=>t-2],[(t)=>2*t+1,(t)=>-t+7],[(t)=>t+3,(t)=>-2*t-3]][s];
return plot(F,x)+(x===null?`<div class="small muted">Les deux droites représentent les deux équations. Calcule x par substitution ou par combinaison.</div>`:`<div class="act-out">En x = ${nb(x)} : 1re droite y = ${nb(F[0](x))}, 2e droite y = ${nb(F[1](x))} → ${Math.abs(F[0](x)-F[1](x))<1e-9?'<b class="act-ok">même point : c\'est la solution</b>':"écart "+nb(Math.abs(F[0](x)-F[1](x)))}</div>`);},
wins:[W(6,"−x + 10 = x − 2, 2x = 12, x = 6 ; y = 4. Solution (6 ; 4)."),W(2,"2x + 1 = −x + 7, 3x = 6, x = 2 ; y = 5. Solution (2 ; 5)."),W(-2,"x + 3 = −2x − 3, 3x = −6, x = −2 ; y = 1. Solution (−2 ; 1).")]}),
},
sysprob:{

retiens:{exemple:["10 têtes et 28 pattes : si tout était des poules, 20 pattes ; il en manque 8, soit 4 lapins.","35 têtes et 94 pattes : \\(p + \\ell = 35\\), \\(2p + 4\\ell = 94\\), donc 12 lapins et 23 poules."]},
predict:{q:"Dans une ferme : 8 têtes et 22 pattes (poules et lapins). Combien de lapins ?",choices:["3","5","4"],good:0,why:"Si tous étaient des poules : 16 pattes. Il en manque 6, et chaque lapin ajoute 2 pattes : 3 lapins (et 5 poules)."},
defis:["10 têtes, 28 pattes : combien de lapins ?","20 têtes, 56 pattes : combien de lapins ?","35 têtes, 94 pattes : combien de lapins ?"],
play:hunt({label:"Lapins :",
show:(x,s)=>{const[n,p]=[[10,28],[20,56],[35,94]][s];if(x===null)return`<div class="small muted">${n} têtes, ${p} pattes. Écris le système p + ℓ = ${n}, 2p + 4ℓ = ${p}, ou raisonne « si tous étaient des poules… ».</div>`;
const l=Math.max(0,Math.min(n,Math.round(x))),po=n-l,legs=2*po+4*l;let g="";
for(let k=0;k<n;k++)g+=`<circle cx="${20+(k%18)*16}" cy="${20+Math.floor(k/ 18)*22}" r="6" class="${k<l?"f-fill":"f-fill2"}"/>`;
return svg(320,20+Math.ceil(n/ 18)*22,g,l+" lapins")+`<div class="act-out">${l} lapins et ${po} poules : ${4*l} + ${2*po} = <b>${legs} pattes</b> (il en faut ${p}) → ${legs===p?'<b class="act-ok">✓</b>':legs<p?"pas assez":"trop"}</div>`;},
wins:[W(4,"4 lapins, 6 poules : 16 + 12 = 28."),W(8,"8 lapins, 12 poules : 32 + 24 = 56."),W(12,"Si tout était des poules : 70 pattes ; il en manque 24, soit 12 lapins.")]}),
},
sysgraph:{

retiens:{exemple:["\\(y = 2x + 1\\) et \\(y = 2x - 3\\) : parallèles, aucune solution.","\\(x + y = 4\\) et \\(y = -x + 4\\) : confondues, une infinité.","\\(y = x + 1\\) et \\(y = -x + 5\\) : sécantes en \\((2 \\,;\\, 3)\\)."]},
predict:{q:"Le système y = 2x + 1 et y = 2x − 3 a…",choices:["une solution","aucune solution","une infinité de solutions"],good:1,why:"Même pente 2, ordonnées à l'origine différentes : droites parallèles, jamais de point commun."},
defis:["Quelle pente m rend y = mx + 1 parallèle à y = 3x − 2 ?","Quelle valeur de b rend y = −x + b confondue avec la droite x + y = 4 ?","Quelle pente m fait couper y = mx et y = 2x + 4 en x = 2 ?"],
play:hunt({label:"Valeur :",
show:(v,s)=>{const base=[(t)=>3*t-2,(t)=>4-t,(t)=>2*t+4][s],mine=v===null?null:[(t)=>v*t+1,(t)=>-t+v,(t)=>v*t][s];
const out=v===null?`<div class="small muted">${["Deux droites parallèles ont la même pente.","Isole y dans x + y = 4.","Au point d'intersection, les deux droites ont le même y."][s]}</div>`
:`<div class="act-out">${["pentes : "+nb(v)+" et 3 → "+(v===3?'<b class="act-ok">parallèles : aucune solution</b>':"sécantes : une solution"),"y = −x + "+nb(v)+" et y = −x + 4 → "+(v===4?'<b class="act-ok">confondues : une infinité de solutions</b>':"parallèles distinctes : aucune"),"en x = 2 : "+nb(2*v)+" et 8 → "+(v===4?'<b class="act-ok">elles se coupent en (2 ; 8)</b>':"pas encore")][s]}</div>`;
return plot(mine?[base,mine]:[base],s===2?2:null)+out;},
wins:[W(3,"Même pente 3 : parallèles (ordonnées 1 et −2 différentes), aucune solution."),W(4,"x + y = 4 s'écrit y = −x + 4 : avec b = 4, les droites sont confondues."),W(4,"2m = 2 · 2 + 4 = 8, donc m = 4.")]}),
},
sys3:{

retiens:{regle:"Un système « en escalier » (triangulaire) se résout de bas en haut : on trouve \\(z\\), puis on remonte pour \\(y\\), puis pour \\(x\\). Quand chaque ligne est la somme de deux inconnues, on additionne les trois lignes : on obtient \\(2(x + y + z)\\).",exemple:["\\(\\begin{cases} x + y + z = 9 \\\\ y + z = 7 \\\\ z = 3 \\end{cases}\\) : \\(z = 3\\), \\(y = 4\\), \\(x = 2\\).","\\(\\begin{cases} x + y = 7 \\\\ y + z = 9 \\\\ x + z = 8 \\end{cases}\\) : la somme des lignes donne \\(2x + 2y + 2z = 24\\), donc \\(x + y + z = 12\\)."]},
predict:{q:"x + y + z = 6, y + z = 5 et z = 2. Que vaut x ?",choices:["1","3","4"],good:0,why:"On remonte : z = 2, puis y = 5 − 2 = 3, puis x = 6 − 3 − 2 = 1."},
defis:["Système x + y + z = 9, y + z = 7, z = 3 : que vaut y ?","Même système : que vaut x ?","x + y = 7, y + z = 9, x + z = 8 : additionne les trois lignes. Que vaut x + y + z ?"],
play:hunt({label:"Ta réponse :",
show:(v,s)=>`<div class="act-out" style="text-align:left">${["x + y + z = 9<br>y + z = 7<br>z = 3","x + y + z = 9<br>y + z = 7 (donc y = 4)<br>z = 3","x + y = 7<br>y + z = 9<br>x + z = 8"][s]}</div>`+(v===null?"":`<div class="act-out">${[v===4?"✓ y = 7 − 3 = 4":"Avec z = 3 : y + 3 = 7…",v===2?"✓ x = 9 − 4 − 3 = 2":"x + 4 + 3 = 9…",v===12?"✓ 2(x + y + z) = 24, donc 12":"La somme des trois lignes vaut 24 = 2(x + y + z)…"][s]}</div>`),
wins:[W(4,"z = 3, donc y = 7 − 3 = 4."),W(2,"x = 9 − 4 − 3 = 2 : solution (2 ; 4 ; 3)."),W(12,"2(x + y + z) = 24, donc x + y + z = 12 ; puis z = 12 − 7 = 5, x = 3, y = 4.")]}),
},
affine:{
predict:{q:"f(x) = 2x + 3. Que vaut f(0) ?",choices:["2","3","5"],good:1,why:"f(0) = 2 · 0 + 3 = 3 : c'est l'ordonnée à l'origine b, là où la droite coupe l'axe vertical."},
defis:["Pente de la droite qui passe par (0 ; 1) et (2 ; 5) ?","Ordonnée à l'origine de la droite de pente 3 passant par (1 ; 1) ?","Pente de la droite qui passe par (−2 ; 4) et (2 ; 2) ?"],
play:hunt({label:"Ta réponse :",
show:(v,s)=>{const P=[[[0,1],[2,5]],[[1,1]],[[-2,4],[2,2]]][s],f=v===null?null:[(t)=>v*t+1,(t)=>3*t+v,(t)=>v*(t+2)+4][s];
const ok=v!==null&&[v===2,v===-2,v===-0.5][s];
return plot(f?[f]:[],null,{pts:P})+(v===null?`<div class="small muted">${["Pente = (différence des y) ÷ (différence des x).","b = y − a · x avec le point donné.","Attention : la droite descend."][s]}</div>`:`<div class="act-out">${ok?'<b class="act-ok">La droite passe par les points.</b>':"La droite ne passe pas par tous les points."}</div>`);},
wins:[W(2,"a = (5 − 1) ÷ (2 − 0) = 2."),W(-2,"b = 1 − 3 · 1 = −2 : f(x) = 3x − 2."),W(-0.5,"a = (2 − 4) ÷ (2 − (−2)) = −2 ÷ 4 = −0,5 : la droite descend.")]}),
},
affzero:{

retiens:{regle:"Zéro : on résout \\(ax + b = 0\\), \\(x = -\\frac{b}{a}\\). Si \\(a > 0\\), la fonction est négative avant le zéro et positive après ; si \\(a < 0\\), c'est l'inverse."},
predict:{q:"f(x) = 3x − 12. Son zéro est…",choices:["−12","4","12"],good:1,why:"3x − 12 = 0 donne x = 4 : la droite coupe l'axe horizontal en 4. −12 est l'ordonnée à l'origine."},
defis:["Zéro de f(x) = 2x − 6 ?","Zéro de f(x) = −3x + 12 ?","Zéro de f(x) = 0,5x + 2 ?"],
play:hunt({label:"x =",
show:(v,s)=>{const f=[(t)=>2*t-6,(t)=>-3*t+12,(t)=>0.5*t+2][s];
return plot([f],v)+(v===null?`<div class="small muted">Le zéro est l'abscisse où la droite coupe l'axe horizontal.</div>`:`<div class="act-out">f(${nb(v)}) = <b>${nb(f(v))}</b> → ${Math.abs(f(v))<1e-9?'<b class="act-ok">zéro !</b>':f(v)>0?"positif":"négatif"}</div>`);},
wins:[W(3,"2x = 6, x = 3. Avant 3, f est négative ; après, positive (pente positive)."),W(4,"−3x = −12, x = 4. Pente négative : f est positive avant 4."),W(-4,"0,5x = −2, x = −4.")]}),
},
sysineq:{
predict:{q:"x > 2 et x ≤ 5. Le nombre 5 est-il solution ?",choices:["Oui","Non"],good:0,why:"5 > 2 et 5 ≤ 5 : les deux conditions sont vraies. S = ]2 ; 5], crochet fermé en 5."},
defis:["x > 2 et x ≤ 5 : le plus grand entier solution ?","2x − 1 > 3 et x + 4 ≤ 9 : le plus petit entier solution ?","−2x > 4 et x > −5 : le plus grand entier solution ?"],
play:hunt({label:"Entier :",
show:(v,s)=>{const[lo,li,hi,hc]=[[2,false,5,true],[2,false,5,true],[-5,false,-2,false]][s],X=(t)=>160+t*20;
let g=`<line x1="10" y1="40" x2="310" y2="40" class="f-line"/>`;for(let k=-7;k<=7;k++)g+=`<line x1="${X(k)}" y1="35" x2="${X(k)}" y2="45" class="f-line"/><text x="${X(k)}" y="60" class="f-txt" text-anchor="middle" font-size="10">${k}</text>`;
g+=`<line x1="${X(lo)}" y1="40" x2="${X(hi)}" y2="40" class="f-accent" stroke-width="5"/><text x="${X(lo)}" y="30" class="f-txt" text-anchor="middle">${li?"[":"]"}</text><text x="${X(hi)}" y="30" class="f-txt" text-anchor="middle">${hc?"]":"["}</text>`;
const inside=v!==null&&(v>lo||(li&&v===lo))&&(v<hi||(hc&&v===hi));
if(v!==null&&Math.abs(v)<=7)g+=`<circle cx="${X(v)}" cy="40" r="6" class="${inside?"f-dot":"f-soft"}" stroke="var(--ink)"/>`;
return(v===null?`<div class="small muted">${["Lis directement les deux conditions.","Résous chaque ligne : 2x > 4 et x ≤ 5.","−2x > 4 : on divise par −2, le sens change."][s]}</div>`:svg(320,70,g,"droite graduée")+`<div class="act-out">${nb(v)} ${inside?"vérifie les deux conditions":"ne vérifie pas les deux conditions"}</div>`);},
wins:[W(5,"5 est compris (≤) : S = ]2 ; 5]."),W(3,"x > 2 et x ≤ 5 : le plus petit entier est 3 (2 est exclu)."),W(-3,"−2x > 4 donne x < −2 ; avec x > −5 : S = ]−5 ; −2[, le plus grand entier est −3.")]}),
},
});
})();





(function(){

const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const fr=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n).replace("-","−"):String(n).replace("-","−")+"/"+d;};
const SUP={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};
const sup=(n)=>String(n).split("").map((c)=>SUP[c]||c).join("");
const ok=(good,low)=>(good?'<b class="act-ok">✓ égalité</b>':low?"trop petit":"trop grand");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;





const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.ask?null:o.start,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
const ctl=o.ask?(actAnswerHtml(o.label||"Ta réponse"))
:actStepper(o.label||"x",nb(x),"x");
box.innerHTML=fig+ctl+(o.note?`<div class="small muted">${o.note}</div>`:"");
if(o.ask){
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/\s/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(s,u,w)=>String(u/ w)));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,o.miss||(box.querySelector("svg.fig")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis les calculs affichés, puis recalcule."));};
actAnswerBind(box,go);
}else box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;if(o.ask)x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-9?msg:"");

const bar=(a,b,n,y,cls)=>{const x0=20,w=280;let g=`<rect x="${x0}" y="${y}" width="${w}" height="18" class="f-soft" stroke="var(--ink)" stroke-width="1"/><rect x="${x0}" y="${y}" width="${(w*a)/ b}" height="18" class="${cls}"/>`;
if(n&&n<=60)for(let k=1;k<n;k++)g+=`<line x1="${x0+(w*k)/ n}" y1="${y}" x2="${x0+(w*k)/ n}" y2="${y+18}" class="f-line" stroke-width="0.6"/>`;
return g;};
const T=(x,y,s,a="middle",sz=12,cls="f-txt")=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L=(x1,y1,x2,y2,cls="f-line",w=1.6)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;

const line=(from,to)=>{const X=(v)=>160+v*12;let g=L(10,30,310,30);for(let v=-12;v<=12;v++)g+=L(X(v),26,X(v),34,"f-line",v%5?0.6:1.2)+(v%5?"":T(X(v),50,String(v).replace("-","−"),"middle",10));
if(from!==null)g+=`<circle cx="${X(from)}" cy="30" r="5" class="f-dot"/>`;if(to!==null&&Math.abs(to)<=12)g+=`<path d="M${X(from)},22 Q${(X(from)+X(to))/ 2},2 ${X(to)},22" class="f-accent" fill="none" stroke-width="2"/><circle cx="${X(to)}" cy="30" r="5" class="f-accent"/>`;
return svg(320,58,g,"droite graduée");};

const thal=(k,labs)=>{const A=[30,120],B=[290,140],C=[230,20],D=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k],E=[A[0]+(C[0]-A[0])*k,A[1]+(C[1]-A[1])*k];
let g=`<polygon points="${A} ${B} ${C}" class="f-shape"/>`+L(D[0],D[1],E[0],E[1],"f-accent",2.4)+T(A[0]-10,A[1]+4,"A")+T(B[0]+8,B[1]+4,"B")+T(C[0]+8,C[1],"C")+T(D[0],D[1]+16,"D")+T(E[0]-8,E[1]-6,"E");
const mid=(P,Q,dy)=>[(P[0]+Q[0])/ 2,(P[1]+Q[1])/ 2+dy];
for(const[k2,P,Q,dy]of[["AD",A,D,16],["DB",D,B,16],["AE",A,E,-8],["EC",E,C,-8],["DE",D,E,0],["BC",B,C,0]])if(labs[k2]){const[x,y]=mid(P,Q,dy);g+=T(x+(k2==="DE"||k2==="BC"?14:0),y,labs[k2],"middle",12,/\?/.test(labs[k2])?"f-txt f-accent":"f-txt");}
return svg(320,160,g,"configuration de Thalès");};
const plain=(html)=>`<div class="act-out">${html}</div>`;

Object.assign(ACTIVE,{
rel:{
predict:{q:"Combien font (−5) − (−8) ?",choices:["−13","3","−3"],good:1,why:"Soustraire −8, c'est ajouter 8 : −5 + 8 = 3. Sur la droite, on part de −5 et on avance de 8."},
defis:["Calcule (−5) − (−8).","Calcule −7 + 4.","Calcule (−3) · (−4)."],
play:hunt({ask:true,label:"Résultat",
blank:(s)=>line([-5,-7,-3][s],null),
show:(x,s)=>line([-5,-7,-3][s],x)+plain(["−5 − (−8) = −5 + 8","−7 + 4 : signes contraires, 7 − 4 = 3, signe de −7","(−3) · (−4) : même signe → positif, 3 · 4"][s]+" → tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"Soustraire un négatif, c'est ajouter son opposé : −5 + 8 = 3."),W(-3,"On recule de 7 puis on avance de 4 : on arrive à −3."),W(12,"Moins fois moins donne plus : (−3) · (−4) = 12.")]}),
},
fracops:{

retiens:{regle:"On détermine le signe, puis on calcule. Un nombre pair de signes − donne un résultat positif, un nombre impair un résultat négatif. Multiplier : numérateurs entre eux, dénominateurs entre eux. Diviser : multiplier par l'inverse.",exemple:["\\(\\left(-\\frac{3}{4}\\right) \\cdot 8 = -6\\)","\\(\\left(-\\frac{6}{5}\\right) : \\left(-\\frac{3}{10}\\right) = \\frac{6}{5} \\cdot \\frac{10}{3} = 4\\)"],piege:"Trois facteurs négatifs donnent un résultat négatif : \\(\\left(-\\frac{2}{3}\\right) \\cdot \\left(-\\frac{3}{4}\\right) \\cdot \\left(-\\frac{1}{2}\\right) = -\\frac{1}{4}\\)."},
predict:{q:"Quel est le signe de (−2/3) · (−3/4) · (−1/2) ?",choices:["positif","négatif"],good:1,why:"Trois facteurs négatifs : un nombre impair de signes − donne un résultat négatif (ici −1/4)."},
defis:["Calcule (−3/4) · 8.","Calcule 1/2 − 3/4 · 2/3.","Calcule (−6/5) : (−3/10)."],
play:hunt({ask:true,label:"Résultat (entier)",
show:(x,s)=>plain(["(−3/4) · 8 = −(3 · 8)/4 = −24/4","3/4 · 2/3 d'abord (priorité) = 6/12 = 1/2, puis 1/2 − 1/2","(−6/5) · (−10/3) (on multiplie par l'inverse) = 60/15"][s]+"<br>tu proposes <b>"+nb(x)+"</b>"),
wins:[W(-6,"−24/4 = −6 : négatif fois positif donne négatif."),W(0,"La multiplication passe avant : 1/2 − 1/2 = 0."),W(4,"Diviser, c'est multiplier par l'inverse : (−6/5) · (−10/3) = 60/15 = 4, positif.")]}),
},

angles:{
predict:{q:"Deux droites parallèles sont coupées par une sécante ; un angle mesure 70°. L'angle alterne-interne mesure…",choices:["70°","110°","20°"],good:0,why:"Avec des parallèles, les angles alternes-internes sont égaux : 70°. Les angles entre les parallèles, du même côté de la sécante, sont supplémentaires : 70° + 110° = 180°."},
defis:["Angle alterne-interne de 70° : sa mesure ?","Deux angles entre les parallèles, du même côté de la sécante : l'un mesure 70°, et l'autre ?","Un triangle a des angles de 48° et 75° : le troisième ?"],
play:hunt({ask:true,label:"Mesure (en degrés)",
blank:(s)=>s<2?svg(320,120,L(20,30,300,30)+L(20,90,300,90)+L(110,120,210,0,"f-accent",2)+T(200,26,"70°","start"),"parallèles et sécante"):svg(320,120,`<polygon points="40,100 280,100 150,15" class="f-shape"/>`+T(60,95,"48°","start")+T(262,95,"75°","end")+T(150,40,"?","middle",13,"f-txt f-accent"),"triangle"),
show:(x,s)=>plain("tu proposes <b>"+nb(x)+"°</b>"+(s===2?" ; somme : 48 + 75 + "+nb(x)+" = "+nb(123+x)+"°":"")),
wins:[W(70,"Alternes-internes et parallèles : angles égaux."),W(110,"Entre les parallèles, du même côté de la sécante : 70° + 110° = 180°."),W(57,"La somme des angles d'un triangle vaut 180° : 180 − 48 − 75 = 57.")]}),
},
cercthales:{
predict:{q:"Le triangle ABC est inscrit dans un cercle de diamètre [AB]. L'angle en C mesure…",choices:["90°","60°","ça dépend de C"],good:0,why:"C'est le cercle de Thalès : où que soit C sur le cercle, l'angle ACB est droit."},
defis:["L'angle en A mesure 35° : combien mesure l'angle en B ?","Diamètre AB = 10, AC = 6 : calcule BC.","Un angle au centre mesure 100° : l'angle inscrit qui intercepte le même arc ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:()=>svg(320,150,`<circle cx="160" cy="80" r="62" class="f-soft" stroke="var(--ink)"/><polygon points="98,80 222,80 130,25" class="f-shape"/>`+T(90,84,"A","end")+T(230,84,"B","start")+T(126,18,"C"),"cercle de Thalès"),
show:(x,s)=>plain(["90 + 35 + "+nb(x)+" = "+nb(125+x)+"°","6² + "+nb(x)+"² = "+nb(36+x*x)+" (il faut 10² = 100)","angle inscrit = moitié de l'angle au centre ; tu proposes "+nb(x)+"°"][s]),
wins:[W(55,"Angle droit en C : 180 − 90 − 35 = 55°."),W(8,"Pythagore dans le triangle rectangle en C : 36 + 64 = 100."),W(50,"L'angle inscrit vaut la moitié de l'angle au centre : 50°.")]}),
},
thales:{
predict:{q:"(DE) ∥ (BC), AD = 2, AB = 6, BC = 9. Combien mesure DE ?",choices:["3","5","4,5"],good:0,why:"Le grand triangle est 3 fois plus grand (6 ÷ 2 = 3) : DE = 9 ÷ 3 = 3. On compare des rapports, pas des différences."},
defis:["AD = 2, AB = 6, BC = 9 : calcule DE.","Même figure, AC = 12 : calcule AE.","Un bâton de 2 m a une ombre de 3 m ; l'ombre d'un arbre mesure 15 m. Hauteur de l'arbre ?"],
play:hunt({ask:true,label:"Longueur",
blank:(s)=>s<2?thal(1/ 3,s===0?{AD:"2",DB:"4",BC:"9",DE:"?"}:{AD:"2",DB:"4",AE:"?",EC:"AC = 12"}):plain("bâton 2 m ↔ ombre 3 m ; arbre ? ↔ ombre 15 m"),
show:(x,s)=>(s<2?thal(1/ 3,s===0?{AD:"2",DB:"4",BC:"9",DE:nb(x)}:{AD:"2",DB:"4",AE:nb(x),EC:"AC = 12"}):"")+plain(["DE/BC = "+nb(x)+"/9 ; AD/AB = 2/6","AE/AC = "+nb(x)+"/12 ; AD/AB = 2/6","hauteur/ombre : "+nb(x)+"/15 ; bâton : 2/3"][s]),
wins:[W(3,"2/6 = 3/9 : DE = 3."),W(4,"AE = 12 ÷ 3 = 4."),W(10,"Ombre 5 fois plus longue (15 ÷ 3) : arbre 5 fois plus haut, 10 m.")]}),
},
thalesrec:{
predict:{q:"AD = 3, AB = 9, AE = 4, AC = 12. Les droites (DE) et (BC) sont-elles parallèles ?",choices:["Oui","Non"],good:0,why:"AD/AB = 3/9 = 1/3 et AE/AC = 4/12 = 1/3 : les rapports sont égaux, donc (DE) ∥ (BC) (réciproque de Thalès)."},
defis:["AD = 4, AB = 10, AE = 6 : quelle longueur AC rend (DE) ∥ (BC) ?","AD = 5, AB = 15, AC = 21 : quelle longueur AE ?","AD = 6, AC = 20, AE = 8 : quelle longueur AB ?"],
play:hunt({ask:true,label:"Longueur",
blank:(s)=>thal(0.4,[{AD:"4",AE:"6",EC:"AC = ?"},{AD:"5",DB:"AB = 15",AE:"?"},{AD:"6",DB:"AB = ?",AE:"8"}][s]),
show:(x,s)=>plain(["AD/AB = 4/10 ; AE/AC = 6/"+nb(x),"AD/AB = 5/15 ; AE/AC = "+nb(x)+"/21","produits en croix : AD · AC = 120 ; AE · AB = 8 · "+nb(x)+" = "+nb(8*x)][s]),
wins:[W(15,"4/10 = 6/15 = 0,4 : parallèles."),W(7,"5/15 = 7/21 = 1/3."),W(15,"6 · 20 = 8 · 15 = 120 : produits en croix égaux.")]}),
},
repere:{
predict:{q:"Où se trouve le point (−3 ; 2) ?",choices:["en haut à gauche","en bas à droite","en haut à droite"],good:0,why:"La 1re coordonnée (abscisse) se lit horizontalement : −3, à gauche. La 2e (ordonnée) verticalement : 2, en haut."},
defis:["A(−4 ; 2) et B(6 ; 2) : abscisse du milieu de [AB] ?","Distance entre C(1 ; 1) et D(1 ; −6) ?","Symétrique de P(3 ; −5) par rapport à l'axe des abscisses : son ordonnée ?","Pour f(x) = 2x − 1, la colonne x = 3 du tableau de valeurs donne le couple (3 ; y) : que vaut y ? Le point (3 ; y) est sur la droite de f."],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>{const X=(v)=>160+v*20,Y=(v)=>80-v*10;let g=L(20,80,300,80)+L(160,5,160,155);const pts=[[[-4,2,"A"],[6,2,"B"]],[[1,1,"C"],[1,-6,"D"]],[[3,-5,"P"]],[[0,-1,"E"],[1,1,"F"]]][s];for(const[a,b,n]of pts)g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="4" class="f-dot"/>`+(X(a)>230?T(X(a)-8,Y(b)-6,(n+"("+a+" ; "+b+")").replace(/-/g,"−"),"end",11):T(X(a)+8,Y(b)-6,(n+"("+a+" ; "+b+")").replace(/-/g,"−"),"start",11));return svg(320,160,g,"repère");},
show:(x,s)=>plain(["milieu : (−4 + 6) ÷ 2","même abscisse : on compte de 1 à −6","symétrie par rapport à l'axe horizontal : l'abscisse reste, l'ordonnée change de signe","f(3) = 2 · 3 − 1 (E et F sont deux autres points de la droite)"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(1,"(−4 + 6) ÷ 2 = 1."),W(7,"1 − (−6) = 7."),W(5,"Le symétrique est (3 ; 5)."),W(5,"f(3) = 2 · 3 − 1 = 5 : le couple (3 ; 5) du tableau est le point à placer.")]}),
},
tabval:{
predict:{q:"f(x) = 2x − 3. Combien vaut f(−1) ?",choices:["−5","−1","5"],good:0,why:"On remplace x par −1 : 2 · (−1) − 3 = −2 − 3 = −5."},
defis:["Complète : f(4) = ?","Complète : f(0) = ?","Pour quel x a-t-on f(x) = 7 ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>tab([-1,0,1,4],s),
show:(x,s)=>tab([-1,0,1,4],s,x),
wins:[W(5,"2 · 4 − 3 = 5."),W(-3,"2 · 0 − 3 = −3 : c'est l'ordonnée à l'origine."),W(5,"2x − 3 = 7 ⇔ 2x = 10 ⇔ x = 5 (on remonte le calcul).")]}),
},
simil:{
predict:{q:"On double tous les côtés d'un carré. Son aire est multipliée par…",choices:["2","4","8"],good:1,why:"Longueurs × 2, donc aire × 2 · 2 = 4 : on voit 4 copies du petit carré dans le grand."},
defis:["Trouve le rapport k qui multiplie l'aire par 9.","Puis l'aire par 16.","Pour un cube, quel rapport multiplie le volume par 8 ?"],
play:hunt({label:"Rapport k",start:1,min:1,max:5,
show:(x,s)=>{const u=22;let g="";for(let i=0;i<x;i++)for(let j=0;j<x;j++)g+=`<rect x="${40+i*u}" y="${8+j*u}" width="${u}" height="${u}" class="${i||j?"f-fill2":"f-fill"}" stroke="var(--ink)" stroke-width="0.6"/>`;
return svg(320,124,g,"agrandissement de rapport "+x)+plain("k = "+x+" → longueurs × "+x+", aire × "+x+"² = <b>"+x*x+"</b>, volume × "+x+"³ = <b>"+x**3+"</b>");},
wins:[W(3,"k = 3 : aire × 9 (k²)."),W(4,"k = 4 : aire × 16."),(x)=>(x===2?"k = 2 : volume × 2³ = 8 (k³).":"")]}),
},
denombr:{

retiens:{regle:"Si on choisit d'abord parmi \\(a\\) possibilités, puis parmi \\(b\\), il y a \\(a \\cdot b\\) possibilités (c'est un arbre) : on multiplie, on n'additionne pas.",exemple:["3 t-shirts et 4 pantalons : \\(3 \\cdot 4 = 12\\) tenues.","6 personnes : \\(\\frac{6 \\cdot 5}{2} = 15\\) poignées de main."]},
predict:{q:"2 casquettes et 5 t-shirts : combien de tenues différentes ?",choices:["7","10","25"],good:1,why:"Chaque casquette se combine avec chacun des 5 t-shirts : 2 · 5 = 10 (arbre). On multiplie, on n'additionne pas."},
defis:["3 t-shirts, 4 pantalons : nombre de tenues ?","5 coureurs : nombre de podiums (or, argent, bronze) ?","6 personnes se serrent toutes la main : nombre de poignées ?"],
play:hunt({ask:true,label:"Nombre",
show:(x,s)=>plain(["arbre : 3 branches, puis 4 sur chacune","or : 5 choix, argent : 4, bronze : 3","chacun serre 5 mains ; chaque poignée est comptée deux fois"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(12,"3 · 4 = 12."),W(60,"5 · 4 · 3 = 60 : sans répétition."),W(15,"6 · 5 ÷ 2 = 15.")]}),
},
proba:{
predict:{q:"On lance deux dés équilibrés et on additionne. Quelle somme sort le plus souvent ?",choices:["12","7","elles ont toutes la même chance"],good:1,why:"7 s'obtient de 6 façons (1+6, 2+5, …, 6+1) sur 36, 12 d'une seule (6+6) : les sommes ne sont pas équiprobables."},
defis:["Combien d'issues pour deux dés ?","De combien de façons obtient-on 7 ?","Et 10 ?"],
play:hunt({ask:true,label:"Nombre",
blank:(s)=>grid(s===1?7:s===2?10:0),
show:(x,s)=>grid(s===1?7:s===2?10:0)+plain(s?"cases coloriées : la somme vaut "+(s===1?7:10)+" ; tu proposes <b>"+nb(x)+"</b>":"tableau 6 × 6 ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(36,"6 · 6 = 36 issues."),W(6,"6 façons sur 36 : P(7) = 6/36 = 1/6."),W(3,"4+6, 5+5, 6+4 : 3 façons, P(10) = 3/36 = 1/12.")]}),
},
carres:{

retiens:{regle:"Élever au carré, c'est multiplier un nombre par lui-même. Carrés à connaître : \\(11^2 = 121\\), \\(12^2 = 144\\), \\(13^2 = 169\\), \\(14^2 = 196\\), \\(15^2 = 225\\). Sous une racine, on calcule d'abord ce qui est dessous. Cube : \\(a^3 = a \\cdot a \\cdot a\\), et la racine cubique le défait.",exemple:["\\(\\sqrt{144} = 12\\)","\\(0{,}3^2 = 0{,}09\\)","\\(14^2 = 196 < 200 < 225 = 15^2\\)","\\(\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\), pas \\(6 + 8\\)","\\(\\sqrt[3]{64} = 4\\) car \\(4 \\cdot 4 \\cdot 4 = 64\\)"]},

plus:[{d:"Calcule \\(\\sqrt{6^2 + 8^2}\\).",ans:10,ok:"6² + 8² = 36 + 64 = 100, et √100 = 10. Ce n'est pas 6 + 8 = 14 : on calcule d'abord sous la racine.",no:"Calcule d'abord ce qui est sous la racine : 6² + 8², puis prends la racine."},
{d:"Calcule \\(\\sqrt[3]{64}\\) : quel nombre, multiplié trois fois par lui-même, donne 64 ?",ans:4,ok:"4 · 4 · 4 = 64 : la racine cubique de 64 vaut 4.",no:"Essaie 2 · 2 · 2, puis 3 · 3 · 3, puis 4 · 4 · 4…"},
{d:"Un dé cubique a un volume de \\(64\\ \\text{cm}^3\\). Quelle est l'aire totale de ses six faces (en cm²) ?",ans:96,ok:"Arête : 4 cm (4 · 4 · 4 = 64, la question d'avant) ; une face : 16 cm² ; six faces : 96 cm².",no:"Trouve d'abord l'arête (quel nombre au cube donne 64 ?), puis l'aire d'une face, puis multiplie par 6."}],
predict:{q:"Combien vaut 0,3² ?",choices:["0,9","0,09","0,6"],good:1,why:"0,3 · 0,3 = 0,09 : deux chiffres après la virgule. Élever au carré, c'est multiplier par lui-même, pas par 2 ni par 3."},
defis:["Quel nombre positif a pour carré 144 ?","Quel nombre positif a pour carré 121 ?","Quel est le plus grand entier dont le carré est inférieur à 200 ?"],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(nb(x)+"² = <b>"+nb(x*x)+"</b>"+(s===2?(x*x<200?" (sous 200)":" (dépasse 200)"):"")),
wins:[W(12,"12² = 144 : √144 = 12."),W(11,"11² = 121 : √121 = 11."),W(14,"14² = 196 < 200 < 225 = 15².")]}),
},
pctvar:{
predict:{q:"Un prix augmente de 10 %, puis baisse de 10 %. À la fin, il est…",choices:["revenu au prix de départ","plus bas qu'au départ","plus haut qu'au départ"],good:1,why:"100 → 110 (× 1,1) → 99 (× 0,9) : la baisse de 10 % porte sur 110, un montant plus grand. × 1,1 × 0,9 = × 0,99."},
defis:["Un article à 80 CHF augmente de 25 %. Nouveau prix ?","Un article à 50 CHF baisse de 20 %. Nouveau prix ?","Un prix passe de 40 à 50 CHF. Augmentation en % ?"],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(["80 · 1,25 (coefficient d'une hausse de 25 %)","50 · 0,8 (coefficient d'une baisse de 20 %)","hausse 10 CHF sur 40 CHF : 10/40"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(100,"80 · 1,25 = 100 CHF."),W(40,"50 · 0,8 = 40 CHF."),W(25,"10/40 = 0,25 = 25 % : on divise par le prix de DÉPART.")]}),
},
});

function tab(xs,s,x){const f=(t)=>2*t-3;const cells=s===2?[[x??"?",7]]:xs.map((t)=>[t,(s===0&&t===4)||(s===1&&t===0)?(x??"?"):f(t)]);
return`<div class="act-out"><table style="margin:auto;border-collapse:collapse"><tr><th style="padding:4px 10px;border:1px solid var(--line)">x</th>${cells.map((c)=>`<td style="padding:4px 10px;border:1px solid var(--line)">${nb(c[0])==="NaN"?c[0]:String(c[0]).replace("-","−")}</td>`).join("")}</tr><tr><th style="padding:4px 10px;border:1px solid var(--line)">f(x) = 2x − 3</th>${cells.map((c)=>`<td style="padding:4px 10px;border:1px solid var(--line)">${String(c[1]).replace("-","−")}</td>`).join("")}</tr></table></div>`;}

function grid(t){const u=22;let g="";for(let i=1;i<=6;i++){g+=T(70+i*u,14,i)+T(56,28+i*u-6,i);for(let j=1;j<=6;j++)g+=`<rect x="${59+i*u}" y="${10+j*u-6}" width="${u}" height="${u}" class="${i+j===t?"f-fill":"f-soft"}" stroke="var(--ink)" stroke-width="0.4"/>`+T(70+i*u,26+j*u-6+1,i+j,"middle",9);}
return svg(320,160,g,"tableau des sommes de deux dés");}
})();

