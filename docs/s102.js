
(function(){
globalThis.CO_X=globalThis.CO_X||{hors:{},txt:{}};
Object.assign((CO_X.txt[11]=CO_X.txt[11]||{}),{
simil:{label:"Homothéties et similitudes",hint:"Homothétie de centre O et de rapport k : OA' = |k| · OA, A' du même côté que A si k > 0, de l'autre côté si k < 0. Longueurs × |k|, aires × k².",
lesson:{regle:"L'homothétie \\(H(O \\,;\\, k)\\) envoie \\(A\\) sur \\(A'\\) : \\(O\\), \\(A\\), \\(A'\\) sont alignés et \\(OA' = |k| \\cdot OA\\) ; si \\(k > 0\\), \\(A'\\) est sur la demi-droite \\([OA)\\), si \\(k < 0\\), de l'autre côté de \\(O\\). Elle conserve les angles et les directions ; les longueurs sont multipliées par \\(|k|\\), les aires par \\(k^2\\). Le centre est à l'intersection des droites \\((AA')\\) et \\((BB')\\). Une similitude est une homothétie suivie d'une isométrie (translation, symétrie, rotation) : elle donne une figure semblable.",
exemple:["Centre à l'origine : \\(H(O \\,;\\, -2)\\) envoie \\(A(3 \\,;\\, -1)\\) sur \\(A'(-6 \\,;\\, 2)\\).","\\(OA = 4\\), \\(OA' = 6\\), \\(O\\) entre \\(A\\) et \\(A'\\) : \\(k = -\\frac{6}{4} = -1{,}5\\).","Deux homothéties de même centre, de rapports 2 et −3 : une seule homothétie de rapport \\(-6\\)."],
piege:"Une longueur est multipliée par \\(|k|\\) (jamais négative) ; une aire par \\(k^2\\) (\\((-2)^2 = 4\\)). Le rapport, c'est image ÷ départ."}}});
})();

















(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const sh=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const F=(a,b)=>{const g=gcd(a,b)||1,p=a/ g,q=b/ g;return q===1?String(p):"\\frac{"+p+"}{"+q+"}";};
const FS=(a,b)=>(gcd(a,b)>1&&b/ gcd(a,b)!==b?"\\frac{"+a+"}{"+b+"} = "+F(a,b):F(a,b));
const fT=(a,b)=>{const g=gcd(a,b)||1;return b/ g===1?String(a/ g):a/ g+"/"+b/ g;};
const dT=(v)=>String(r6(v)).replace(".","{,}");
const W=["zéro","une","deux","trois","quatre","cinq","six"];
const who=()=>pk(["Léa","Noé","Inès","Yanis","Mia","Sam","Lina","Maël","Zoé"]);
const TR=(v,m)=>({v,m});
const FA=" (fraction acceptée)";
const base=(q,spec,sol,o)=>{const x={q,spec,sol,guide:o.guide,ctx:o.ctx,co:[11]};for(const f of["fig","canon","shownOk"])if(o[f]!==undefined)x[f]=o[f];return x;};
const vis=(x)=>(x&&typeof answerShown==="function"&&(answerShown(x)||trivialQ(x,0))?null:x);
const QvR=(q,v,sol,o={})=>{const seen=new Set();
return Object.assign(base(q,{kind:"value",value:v},sol,o),{traps:(o.traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-v)>1e-7&&!seen.has(r6(t.v))&&seen.add(r6(t.v)))});};
const Qv=(q,v,sol,o={})=>vis(QvR(q,v,sol,o));

const Qf=(q,a,b,sol,o={})=>Qv(q,a/ b,sol,Object.assign({canon:fT(a,b)},o));
const GF=(ask,a,b,sol)=>GS(ask,a/ b,sol||M(FS(a,b))+".");
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(QvR(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,fig:o.fig,shownOk:true,guide:(o.guide||[]).concat([GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const tab=(head,rows)=>'<table class="mtab" style="font-size:.9em;margin:.4em auto">'+"<tr>"+head.map((h)=>(String(h).length<=7?"<th style=\"white-space:nowrap;padding:.25em .35em\">":"<th style=\"padding:.25em .35em\">")+h+"</th>").join("")+"</tr>"+rows.map((r)=>"<tr>"+r.map((c,j)=>(j===0?"<th style=\"padding:.25em .35em\">"+c+"</th>":"<td style=\"padding:.25em .35em\">"+(c==="\\ldots"?"…":c)+"</td>")).join("")+"</tr>").join("")+"</table>";


const T=(x,y,s,o="")=>'<text x="'+x+'" y="'+y+'" class="f-txt" text-anchor="middle" font-size="13"'+o+">"+s+"</text>";

const desGrid=(op)=>{const c=28,x0=34,y0=22;let g=T(x0+3.5*c,13,"dé bleu")+T(12,y0+3.5*c,"dé rouge",' transform="rotate(-90 12 '+(y0+3.5*c)+')"');
g+='<rect x="'+x0+'" y="'+y0+'" width="'+c*7+'" height="'+c+'" class="f-soft"/><rect x="'+x0+'" y="'+y0+'" width="'+c+'" height="'+c*7+'" class="f-soft"/>';
for(let i=0;i<=7;i++)g+='<line x1="'+(x0+i*c)+'" y1="'+y0+'" x2="'+(x0+i*c)+'" y2="'+(y0+7*c)+'" class="f-line"/><line x1="'+x0+'" y1="'+(y0+i*c)+'" x2="'+(x0+7*c)+'" y2="'+(y0+i*c)+'" class="f-line"/>';
g+=T(x0+c/ 2,y0+c/ 2+5,op==="+"?"+":"×",' font-weight="700"');
for(let i=1;i<=6;i++)g+=T(x0+(i+0.5)*c,y0+c/ 2+5,i,' font-weight="700"')+T(x0+c/ 2,y0+(i+0.5)*c+5,i,' font-weight="700"');
return'<svg viewBox="0 0 '+(x0+7*c+6)+" "+(y0+7*c+6)+'" role="img" aria-label="tableau des issues de deux dés" class="fig" style="max-width:240px">'+g+"</svg>";};

const venn=(a,b,tot)=>'<svg viewBox="0 0 300 172" role="img" aria-label="diagramme de deux ensembles" class="fig" style="max-width:300px">'
+'<rect x="6" y="6" width="288" height="160" rx="6" class="f-line"/><circle cx="122" cy="104" r="52" class="f-line"/><circle cx="178" cy="104" r="52" class="f-line"/>'
+'<text x="14" y="25" class="f-txt" font-size="12">'+tot+"</text>"+T(70,50,a,' font-weight="700"')+T(230,50,b,' font-weight="700"')+"</svg>";

const arbre=(L,cap)=>{const n=L.length,H=26*n*n+24,step=(H-24)/(n*n);let g="";
const y0=(H-18)/ 2;
L.forEach((a,i)=>{const yi=6+step*(i*n+(n-1)/ 2)+step/ 2;
g+='<line x1="22" y1="'+y0+'" x2="104" y2="'+yi+'" class="f-line"/>'+'<text x="114" y="'+(yi+5)+'" class="f-txt" font-size="14" font-weight="700">'+a+"</text>";
L.forEach((b,j)=>{const y=6+step*(i*n+j)+step/ 2;g+='<line x1="130" y1="'+yi+'" x2="212" y2="'+y+'" class="f-line"/>'+'<text x="220" y="'+(y+5)+'" class="f-txt" font-size="14" font-weight="700">'+b+"</text>";});});
g+='<circle cx="20" cy="'+y0+'" r="3.5" class="f-dot"/>'+T(116,H-4,cap[0],' font-size="11"')+T(222,H-4,cap[1],' font-size="11"');
return'<svg viewBox="0 0 270 '+H+'" role="img" aria-label="arbre des tirages" class="fig" style="max-width:270px">'+g+"</svg>";};


const old=(id,lv,i,fig)=>()=>{const B=globalThis.PRB_BASE;if(!B||!B[id]||!B[id][lv]||!B[id][lv][i])return null;const q=B[id][lv][i]();if(q&&fig){const f=fig(q);if(f){q.fig=f[0];q.q=/\. (Quelle|Combien)/.test(q.q)?q.q.replace(/\. (Quelle|Combien)/,". "+f[1]+" $1"):q.q+" "+f[1];}}return q;};
const treeOf=(q)=>{const m=/boules (rouges)[^.]*? et \\\(\d+\\\) (vertes|bleues)/.exec(q.q);return m?[arbre(["R",m[2]==="vertes"?"V":"B"],["1er tirage","2e tirage"]),"L'arbre ci-dessous montre les tirages possibles."]:null;};


const seqEx=(n)=>Array.from({length:n},()=>pk(["P","F"])).join("");
const sequences=()=>{const n=pk([3,4,5,6]),v=2**n,qf=R.rand()<0.4;
const q=qf?"Un questionnaire compte "+M(n)+" questions, et à chacune on répond « vrai » ou « faux ». De combien de façons différentes peut-on remplir tout le questionnaire ?"
:"On lance "+M(n)+" fois de suite une pièce et on note la séquence obtenue dans l'ordre, par exemple "+seqEx(n)+" (P = pile, F = face). Combien de séquences différentes peut-on obtenir ?";
return Qv(q,v,"Arbre : "+M("2")+" possibilités à chaque étape, donc "+M(Array(n).fill(2).join(" \\cdot ")+" = 2^"+n+" = "+v)+".",
{ctx:qf?"questionnaire":"sequences",guide:[GS("Nombre de possibilités à chaque étape ?",2,M(2)+(qf?" (vrai ou faux).":" (pile ou face).")),GS("Nombre de "+(qf?"façons":"séquences")+" : "+M("2^"+n)+" = ?",v,M(v)+".")],
traps:[TR(2*n,"Chaque étape MULTIPLIE le nombre de possibilités par 2 : "+M("2^"+n)+", pas "+M("2 \\cdot "+n)+"."),TR(n*n,"C'est "+M("2^"+n)+" (2 choix, "+n+" fois), pas "+M(n+"^2")+"."),TR(n+1,qf?"Ça, c'est le nombre de « nombres de bonnes réponses » possibles (0 à "+n+"), pas le nombre de façons de répondre.":"Ça, c'est le nombre de « nombres de piles » possibles (0 à "+n+"), pas le nombre de séquences.")]});};
const COUPLES=(f)=>{const L=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(f(a,b))L.push("("+a+" ; "+b+")");return L;};
const desCompte=()=>{const pr=R.rand()<0.35,s=pr?pk([4,6,12]):pk([4,5,6,8,9,10]),L=COUPLES(pr?(a,b)=>a*b===s:(a,b)=>a+b===s),c=L.length;
return Qv("On lance un dé équilibré rouge et un dé bleu ("+W[6]+" faces chacun) et on "+(pr?"multiplie":"additionne")+" les points ; le tableau ci-dessous a une case par issue. Combien des "+M(36)+" issues donnent "+(pr?"un produit":"une somme")+" égal"+(pr?"":"e")+" à "+M(s)+" ?",c,
"Issues (dé rouge ; dé bleu) : "+L.join(", ")+" : "+M(c)+" issues.",
{ctx:"des-compte",fig:desGrid(pr?"×":"+"),guide:[GS("Combien d'issues avec le dé rouge plus petit que le dé bleu ?",L.filter((x)=>+x[1]<+x[x.length-2]).length,L.filter((x)=>+x[1]<+x[x.length-2]).join(", ")+"."),GS("Total (sans oublier les issues inversées et les doubles) ?",c,L.join(", ")+".")],
traps:[TR(Math.ceil(c/ 2),"(1 ; 3) et (3 ; 1) sont deux issues différentes : le dé rouge et le dé bleu se distinguent."),TR(c+1,"Recompte case par case dans le tableau.")]});};
const PERM=(k,m)=>{let v=1;for(let i=0;i<m;i++)v*=k-i;return v;};
const jetonsListe=()=>{const[k,m]=pk([[3,3],[4,2],[4,3],[5,2],[5,3]]),v=PERM(k,m),ds=sh([1,2,3,4,5,7,8,9].filter((d)=>d!==v)).slice(0,k).sort((a,b)=>a-b);
return Qv("Un sac contient "+W[k]+" jetons portant les chiffres "+ds.slice(0,-1).join(", ")+" et "+ds[k-1]+". On tire "+W[m]+" jetons l'un après l'autre, sans les remettre, et on les écrit dans l'ordre du tirage pour former un nombre (par exemple "+sh(ds).slice(0,m).join("")+"). Combien de nombres différents peut-on former ?",v,
"Sans remise : "+M(Array.from({length:m},(_,i)=>k-i).join(" \\cdot ")+" = "+v)+" (un jeton tiré ne revient pas).",
{ctx:"jetons-liste",guide:[GS("Choix pour le premier chiffre ?",k,M(k)+"."),GS("Pour le deuxième (le premier jeton n'est plus dans le sac) ?",k-1,M(k-1)+".")].concat(m===3?[GS("Total "+M(k+" \\cdot "+(k-1)+" \\cdot "+(k-2))+" ?",v,M(v)+".")]:[GS("Total ?",v,M(v)+".")]),
traps:[TR(k**m,"Sans remise : le nombre de choix diminue à chaque tirage."),TR(k*m,"Tu as multiplié le nombre de jetons par le nombre de tirages : on multiplie entre eux les nombres de choix de chaque tirage.")]});};
const seqK=()=>{const[n,k]=pk([[3,1],[3,2],[4,1],[4,2],[4,3],[5,1],[5,2],[5,3],[5,4]]),C=[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]][n][k],tot=2**n;
const pos=k===1?"la face peut être au 1er, au 2e, … ou au "+n+"e lancer":"on choisit les positions des "+k+" faces";
return Qv("On lance "+W[n]+" fois une pièce et on note la séquence (P ou F à chaque lancer). Combien des séquences possibles contiennent exactement "+M(k)+" fois face ?",C,
"Il y a "+M("2^"+n+" = "+tot)+" séquences ; "+pos+" : "+M(C)+" séquences.",
{ctx:"seq-k",guide:[GS("Nombre de séquences en tout ?",tot,M("2^"+n+" = "+tot)+"."),GS("Combien contiennent exactement "+k+" F (liste-les sur l'arbre) ?",C,M(C)+".")],
traps:[TR(tot,"On ne veut que les séquences avec exactement "+k+" F."),TR(1,"La place des F peut changer : FPP, PFP, PPF… sont différentes.")]});};
const nombresRemise=()=>{const E=pk([["pairs","le chiffre des unités est pair : 2, 4, 6 ou 8, soit 4 choix","9 \\cdot 9 \\cdot 4",324,"unités"],["compris entre 200 et 300","le chiffre des centaines est 2, soit 1 choix","1 \\cdot 9 \\cdot 9",81,"centaines"],["divisibles par 5","le chiffre des unités est 5, soit 1 choix","9 \\cdot 9 \\cdot 1",81,"unités"],["formés uniquement de chiffres impairs","5 choix (1, 3, 5, 7, 9) à chaque position","5 \\cdot 5 \\cdot 5",125,"chaque position"],["supérieurs à 700","le chiffre des centaines est 7, 8 ou 9, soit 3 choix","3 \\cdot 9 \\cdot 9",243,"centaines"]]);
return Qv("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons l'un après l'autre, en remettant chaque fois le jeton dans le sac, et on forme un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Combien de nombres "+E[0]+" peut-on former ?",E[3],
"Avec remise, 9 choix par position, sauf la condition : "+E[1]+". Total : "+M(E[2]+" = "+E[3])+".",
{ctx:"nombres-remise",guide:[GS("Nombre de choix pour la position imposée ("+E[4]+") ?",E[3]===125?5:E[3]===324?4:E[3]===243?3:1,E[1]+"."),GS("Total ?",E[3],M(E[2]+" = "+E[3])+".")],
traps:[TR(729,"Ça, ce sont tous les nombres possibles ; il faut seulement ceux qui sont "+E[0]+"."),TR(E[3]===324?4*8*7:504,"Avec remise : un chiffre peut revenir, il y a toujours 9 choix (sauf la condition).")]});};
const nombresSansRemise=()=>{const E=pk([["pairs","unités : 2, 4, 6 ou 8 (4 choix)",4,"4 \\cdot 8 \\cdot 7",224],["impairs","unités : 1, 3, 5, 7 ou 9 (5 choix)",5,"5 \\cdot 8 \\cdot 7",280],["divisibles par 5","unités : 5 (1 choix)",1,"1 \\cdot 8 \\cdot 7",56],["supérieurs à 700","centaines : 7, 8 ou 9 (3 choix)",3,"3 \\cdot 8 \\cdot 7",168]]);
return Qv("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons l'un après l'autre, SANS les remettre, et on forme un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Combien de nombres "+E[0]+" peut-on former ?",E[4],
"On commence par la position imposée : "+E[1]+" ; il reste 8 jetons, puis 7 : "+M(E[3]+" = "+E[4])+".",
{ctx:"nombres-sans-remise",guide:[GS("Choix pour la position imposée ?",E[2],E[1]+"."),GS("Choix pour les deux autres positions ("+M("8 \\cdot 7")+") ?",56,M(56)+"."),GS("Total ?",E[4],M(E[3]+" = "+E[4])+".")],
traps:[TR(504,"Ça, c'est le nombre de tous les nombres sans répétition ; il faut seulement les "+E[0]+"."),TR(E[2]*81,"Sans remise : il reste 8 jetons, puis 7.")]});};
const menuContrainte=()=>{const a=R.int(2,4),b=R.int(3,5),c=R.int(3,4),w=who(),v=a*b*c-a;
return Qv("La cantine propose "+M(a)+" entrées, "+M(b)+" plats (dont le poisson) et "+M(c)+" desserts (dont la tarte). "+w+" compose un menu (une entrée, un plat, un dessert), mais refuse de prendre le poisson ET la tarte dans le même menu. Combien de menus peut-"+(/^(Léa|Inès|Mia|Lina|Zoé)$/.test(w)?"elle":"il")+" composer ?",v,
"Tous les menus : "+M(a+" \\cdot "+b+" \\cdot "+c+" = "+a*b*c)+" ; menus avec poisson et tarte : "+M(a+" \\cdot 1 \\cdot 1 = "+a)+" (seule l'entrée varie) ; il reste "+M(a*b*c+" - "+a+" = "+v)+".",
{ctx:"menu-contrainte",guide:[GS("Nombre de menus sans contrainte ?",a*b*c,M(a+" \\cdot "+b+" \\cdot "+c+" = "+a*b*c)+"."),GS("Combien de menus contiennent le poisson et la tarte ?",a,M(a)+" (un par entrée)."),GS("Menus possibles ?",v,M(v)+".")],
traps:[TR(a*b*c-1,"Il n'y a pas qu'un seul menu interdit : avec poisson et tarte, on peut prendre n'importe quelle entrée."),TR(a*(b-1)*(c-1),"Là, tu as retiré tous les menus avec poisson OU tarte ; seuls ceux avec les deux sont interdits."),TR(a*b*c,"Il faut retirer les menus interdits.")]});};
const EVD=(s)=>[["une somme d'au moins "+s,(a,b)=>a+b>=s],["un double",(a,b)=>a===b],["au moins un 6",(a,b)=>a===6||b===6],["un produit supérieur à 20",(a,b)=>a*b>20],["une somme paire",(a,b)=>(a+b)%2===0]];
const desOu=()=>{for(let t=0;t<20;t++){const[e1,e2]=sh(EVD(pk([9,10]))).slice(0,2),A=COUPLES(e1[1]),B=COUPLES(e2[1]),U=COUPLES((a,b)=>e1[1](a,b)||e2[1](a,b)),I=A.length+B.length-U.length;
if(!I||U.length>24)continue;
return Qv("On lance un dé équilibré rouge et un dé bleu. Combien des "+M(36)+" issues donnent "+e1[0]+" OU "+e2[0]+" (ou les deux) ?",U.length,
e1[0][0].toUpperCase()+e1[0].slice(1)+" : "+M(A.length)+" issues ; "+e2[0]+" : "+M(B.length)+" ; les deux à la fois : "+M(I)+" (comptées deux fois). Total : "+M(A.length+" + "+B.length+" - "+I+" = "+U.length)+".",
{ctx:"des-ou",guide:[GS("Combien d'issues donnent "+e1[0]+" ?",A.length,A.join(", ")+"."),GS("Combien donnent "+e2[0]+" ?",B.length,B.join(", ")+"."),GS("Combien donnent les deux à la fois ?",I,M(I)+"."),GS("Total (sans compter deux fois) ?",U.length,M(U.length)+".")],
traps:[TR(A.length+B.length,"Les issues qui vérifient les deux conditions sont comptées deux fois : retire-les une fois."),TR(I,"Ça, ce sont les issues qui vérifient les DEUX ; « ou » les compte toutes.")]});}
return null;};


const cartes=()=>{const j=R.rand()<0.45;
const E=j?pk([["un roi",4,"4 rois"],["un cœur",9,"9 cœurs"],["une figure (valet, dame ou roi)",12,"3 figures dans chacune des 4 couleurs : 12"],["un as noir",2,"as de pique et as de trèfle"],["une carte rouge plus petite que 9",6,"6, 7 et 8 de cœur et de carreau : 6"]])
:pk([["un roi",4,"4 rois"],["un cœur",13,"13 cœurs"],["une figure (valet, dame ou roi)",12,"3 figures dans chacune des 4 couleurs : 12"],["un as rouge",2,"as de cœur et as de carreau"],["une figure noire",6,"3 figures de pique et 3 de trèfle : 6"],["une carte qui n'est pas un pique",39,"52 − 13 = 39"]]),N=j?36:52;
return Qf("On tire une carte au hasard dans un jeu de "+M(N)+" cartes bien mélangé ("+(j?"jeu de jass : 4 couleurs, cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur 6, 7, 8, 9, 10, valet, dame, roi, as":"4 couleurs, cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur as, 2 à 10, valet, dame, roi")+"). Quelle est la probabilité de tirer "+E[0]+" ?"+FA,E[1],N,
"Cas favorables : "+E[2]+" ; cas possibles : "+M(N)+". "+M("P = "+FS(E[1],N))+".",
{ctx:"cartes",guide:[GS("Nombre de cas favorables ?",E[1],E[2]+"."),GF("Probabilité"+FA+" ?",E[1],N)],
traps:[TR(1/ N,"Plusieurs cartes conviennent : compte-les toutes."),TR(E[1]/(N-E[1]),"On divise par le nombre TOTAL de cartes."),TR(E[1]/(j?52:36),"Ce jeu a "+N+" cartes.")]});};
const EXPS=()=>pk([
["On lance un dé équilibré à six faces numérotées de 1 à 6.",6,[["obtenir 7",0],["obtenir 0",0],["obtenir un nombre entre 1 et 6",6],["obtenir un nombre plus petit que 10",6],["obtenir 6",1],["obtenir 3",1],["obtenir un nombre pair",3],["obtenir un nombre supérieur à 4",2],["obtenir un multiple de 3",2]]],
["On fait tourner une roue de loterie à dix secteurs égaux numérotés de 1 à 10.",10,[["obtenir 11",0],["obtenir un nombre négatif",0],["obtenir un nombre entre 1 et 10",10],["obtenir un nombre plus petit que 20",10],["obtenir 10",1],["obtenir 7",1],["obtenir un nombre impair",5],["obtenir un multiple de 4",2],["obtenir un nombre premier",4]]],
["On tire au hasard une lettre du mot MATHS (une lettre par carton).",5,[["tirer la lettre E",0],["tirer un chiffre",0],["tirer une lettre du mot MATHS",5],["tirer une lettre de l'alphabet",5],["tirer la lettre M",1],["tirer une voyelle",1],["tirer une consonne",4],["tirer une lettre de MATH",4]]]]);
const vocab=()=>{const[txt,N,L]=EXPS(),kind=pk(["impossible","certain","élémentaire"]),has=(n)=>(kind==="impossible"?n===0:kind==="certain"?n===N:n===1);
const good=pk(L.filter((x)=>has(x[1]))),bad=sh(L.filter((x)=>!has(x[1]))).slice(0,3),why=(x)=>(x[1]===0?"aucune issue ne le réalise : il est impossible":x[1]===N?"toutes les issues le réalisent : il est certain":x[1]===1?"une seule issue : événement élémentaire":x[1]+" issues le réalisent : il n'est ni certain, ni impossible");
const opts=sh([good].concat(bad)).map((x)=>["« "+x[0]+" »",x===good,"« "+x[0]+" » : "+why(x)+"."]);
return choose(txt+" Parmi ces événements, lequel est "+(kind==="élémentaire"?"un événement élémentaire (une seule issue)":kind)+" ?",opts,"« "+good[0]+" » : "+why(good)+".",
{ctx:"vocabulaire",guide:[GS("Combien d'issues (résultats possibles) a l'expérience ?",N,M(N)+".")]});};
const frequence=()=>{for(let t=0;t<30;t++){const n=pk([20,25,40,50,80,100,200,250,400,500]),k=R.int(Math.ceil(n*0.12),Math.floor(n*0.62)),f=k/ n;
if(String(r6(f)).length>5||k*2===n)continue;
const C=pk([["On a lancé une punaise "+n+" fois : elle est retombée "+k+" fois la pointe en l'air.","« pointe en l'air »"],["On a lancé un gobelet "+n+" fois : il est retombé "+k+" fois sur le côté.","« sur le côté »"],["On a lancé un dé "+n+" fois et noté les résultats : le 6 est sorti "+k+" fois.","du 6"],["Sur "+n+" tirages avec remise dans une boîte de jetons, on a obtenu "+k+" jetons rouges.","« jeton rouge »"]]);
return Qv(C[0]+" Quelle est la fréquence d'apparition "+(C[1][0]==="«"?"de ":"")+C[1]+" ? Donne un nombre décimal.",f,
"Fréquence = effectif ÷ nombre d'essais : "+M(k+" \\div "+n+" = "+dT(f))+" (soit "+M(dT(f*100))+" %).",
{ctx:"frequence",guide:[GS("Fréquence = effectif ÷ nombre d'essais. "+M(k+" \\div "+n)+" = ?",f,M(dT(f))+".")],
traps:[TR(k/(n-k),"On divise par le nombre TOTAL d'essais ("+n+")."),TR(n/ k,"Effectif ÷ total, pas l'inverse."),TR((n-k)/ n,"Ça, c'est la fréquence de l'autre résultat.")]});}
return null;};
const VF_V=[["Avec deux dés équilibrés, on a autant de chances d'obtenir une somme de 2 qu'une somme de 12.","une seule issue chacune : (1 ; 1) et (6 ; 6)."],["Dans un jeu de 52 cartes, la probabilité de tirer au hasard un roi est 1/13.","4 rois sur 52 cartes : 4/52 = 1/13."],["Avec 3 entrées, 5 plats et 4 desserts, on peut composer 60 menus différents.","3 · 5 · 4 = 60."],["Si la probabilité de gagner vaut 0,3, celle de ne pas gagner vaut 0,7.","événement contraire : 1 − 0,3 = 0,7."],["Une probabilité est toujours comprise entre 0 et 1.","cas favorables ≤ cas possibles."]];
const VF_F=[["Je viens d'obtenir 6 avec un dé équilibré : au lancer suivant, j'ai plus de chances d'obtenir 5 que 6.","un dé n'a pas de mémoire : 1/6 pour chaque face, à chaque lancer."],["Une pièce est tombée 5 fois de suite sur pile : au prochain lancer, face est plus probable.","chaque lancer est indépendant : 1/2."],["Avec deux dés, la somme 7 a la même chance que la somme 12.","6 issues donnent 7, une seule donne 12."],["Une probabilité peut valoir 1,2.","une probabilité ne dépasse jamais 1."],["Avec 3 entrées et 4 plats, on peut composer 7 menus.","chaque entrée se combine avec chaque plat : 3 · 4 = 12."],["On tire une boule dans une urne de 3 rouges et 1 bleue : rouge et bleue ont la même chance, une sur deux.","3 chances sur 4 pour rouge, 1 sur 4 pour bleue."]];
const vraiFaux=()=>{const vrai=R.rand()<0.6,good=pk(vrai?VF_V:VF_F),bad=sh(vrai?VF_F:VF_V).slice(0,3);
const opts=sh([good].concat(bad)).map((x)=>["« "+x[0]+" »",x===good,(vrai?"faux : ":"vrai : ")+x[1]]);
return choose("Laquelle de ces affirmations est "+(vrai?"VRAIE":"FAUSSE")+" ?",opts,(vrai?"vrai : ":"faux : ")+good[1],{ctx:"vrai-faux"});};
const sommeUn=()=>{for(let t=0;t<30;t++){const L=pk([10,12,20,8]),x=R.int(1,L-2),y=R.int(1,L-x-1),z=L-x-y;if(gcd(x,L)===1&&gcd(y,L)===1)continue;
if(z<1||x===y||z===x||z===y)continue;
const C=pk([["Un sac contient des jetons marqués E, U ou N. On en tire un au hasard.","tirer un U","tirer un N","tirer un E"],["Une boîte contient des billes rouges, bleues et vertes. On en tire une au hasard.","tirer une bille rouge","tirer une bille bleue","tirer une bille verte"],["Une roue de loterie a des secteurs jaunes, rouges et verts. On la fait tourner.","tomber sur le jaune","tomber sur le rouge","tomber sur le vert"]]);
return Qf(C[0]+" La probabilité de "+C[1]+" est "+M(F(x,L))+" et celle de "+C[2]+" est "+M(F(y,L))+". Quelle est la probabilité de "+C[3]+" ?"+FA,z,L,
"Les trois probabilités ont pour somme 1 : "+M("1 - "+F(x,L)+" - "+F(y,L)+" = \\frac{"+L+" - "+x+" - "+y+"}{"+L+"} = "+FS(z,L))+".",
{ctx:"somme-un",guide:[GF("Probabilité de ne pas "+C[1].replace(/^(tirer|tomber)/,"$1")+" (contraire)"+FA+" ?",L-x,L),GF("Probabilité de "+C[3]+FA+" ?",z,L)],
traps:[TR((L-x)/ L,"Il faut enlever les DEUX probabilités données à 1."),TR((x+y)/ L,"Ça, c'est la probabilité d'avoir l'un des deux autres ; on veut le reste."),TR(1/ 3,"Les trois résultats n'ont pas la même chance.")]});}
return null;};

const TCTX=()=>pk([["Filles","Garçons","repas à l'école","repas à la maison","élèves d'une école","une fille","un garçon","qui mange à l'école à midi","qui rentre manger à la maison"],["Filles","Garçons","sport","pas de sport","élèves de 11e","une fille","un garçon","qui fait du sport","qui ne fait pas de sport"],["Adultes","Enfants","abonnés","non abonnés","visiteurs d'un musée","un adulte","un enfant","avec abonnement","sans abonnement"]]);
const tableData=()=>{const a=5*R.int(4,16),b=5*R.int(4,16),c=5*R.int(4,16),d=5*R.int(4,16);return{a,b,c,d,r1:a+b,r2:c+d,c1:a+c,c2:b+d,N:a+b+c+d};};
const tabFull=(C,T)=>tab(["",C[2],C[3],"Total"],[[C[0],T.a,T.b,T.r1],[C[1],T.c,T.d,T.r2],["Total",T.c1,T.c2,T.N]]);
const tableauEt=()=>{const C=TCTX(),T=tableData(),k=pk(["a","b","c","d"]),lab={a:[C[5],C[7]],b:[C[5],C[8]],c:[C[6],C[7]],d:[C[6],C[8]]}[k];
return Qf("Le tableau donne la répartition des "+C[4]+" :"+tabFull(C,T)+"On choisit une personne au hasard. Quelle est la probabilité que ce soit "+lab[0]+" "+lab[1]+" (les deux à la fois) ?"+FA,T[k],T.N,
"Cas favorables : la case « "+lab[0]+", "+lab[1]+" » : "+M(T[k])+" ; cas possibles : "+M(T.N)+". "+M("P = "+FS(T[k],T.N))+".",
{ctx:"tableau-et",guide:[GS("Nombre de personnes qui sont à la fois "+lab[0]+" et "+lab[1]+" ?",T[k],M(T[k])+" (case du tableau)."),GF("Probabilité"+FA+" ?",T[k],T.N)],
traps:[TR(T[k]/(k<"c"?T.r1:T.r2),"On choisit parmi TOUTES les personnes ("+T.N+"), pas seulement une ligne."),TR((k<"c"?T.r1:T.r2)/ T.N,"« ET » : il faut les deux conditions à la fois, c'est une seule case.")]});};
const tableauOu=()=>{const C=TCTX(),T=tableData(),[ri,ci]=[pk([0,1]),pk([0,1])],R1=ri?T.r2:T.r1,C1=ci?T.c2:T.c1,I=[[T.a,T.b],[T.c,T.d]][ri][ci],U=R1+C1-I;
const l1=C[5+ri],l2=C[7+ci];
return Qf("Le tableau donne la répartition des "+C[4]+" :"+tabFull(C,T)+"On choisit une personne au hasard. Quelle est la probabilité que ce soit "+l1+" OU une personne "+l2+" (ou les deux) ?"+FA,U,T.N,
M(R1+" + "+C1+" - "+I+" = "+U)+" personnes (la case commune est comptée une seule fois) ; "+M("P = "+FS(U,T.N))+". Avec la formule : "+M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)")+".",
{ctx:"tableau-ou",guide:[GS("Total de la ligne « "+C[ri]+" » ?",R1,M(R1)+"."),GS("Total de la colonne « "+C[2+ci]+" » ?",C1,M(C1)+"."),GS("Personnes comptées deux fois (case commune) ?",I,M(I)+"."),GF("Probabilité"+FA+" ?",U,T.N)],
traps:[TR((R1+C1)/ T.N,"La case commune est comptée deux fois : retire-la une fois."),TR(I/ T.N,"Ça, c'est « ET » (les deux à la fois) ; « OU » en compte plus.")]});};
const VCTX=()=>pk([["élèves","pratiquent une activité sportive","une activité artistique","Sport","Art","ne pratiquent ni l'une ni l'autre","pratique les deux activités","pratique seulement une activité artistique","pratique une seule des deux activités"],["membres d'un club de jeunes","sont inscrits aux échecs","à la lecture","Échecs","Lecture","ne sont inscrits à aucun des deux","soit inscrite aux deux","soit inscrite seulement à la lecture","soit inscrite à un seul des deux"],["élèves","apprennent l'anglais","l'italien","Anglais","Italien","n'apprennent aucune des deux langues","apprenne les deux langues","apprenne seulement l'italien","apprenne une seule des deux langues"]]);
const vennData=()=>{for(let t=0;t<40;t++){const N=pk([20,24,25,28,30,32]),c=R.int(2,6),u=N-c,i=R.int(2,7),a=R.int(i+2,u-2),b=u+i-a;if(b<i+2||a===b||b>u-2||a===N-c)continue;return{N,c,u,i,a,b};}return null;};
const vennQ=(V,C)=>"Sur "+M(V.N)+" "+C[0]+", "+M(V.a)+" "+C[1]+", "+M(V.b)+" "+C[2]+" et "+M(V.c)+" "+C[5]+". On choisit une personne au hasard.";
const venn2=()=>{const V=vennData(),C=VCTX();if(!V)return null;
return Qf(vennQ(V,C)+" Quelle est la probabilité qu'elle "+C[6]+" ?"+FA,V.i,V.N,
"Au moins une des deux : "+M(V.N+" - "+V.c+" = "+V.u)+" ; "+M(V.a+" + "+V.b+" = "+(V.a+V.b))+" compte deux fois ceux qui font les deux : "+M((V.a+V.b)+" - "+V.u+" = "+V.i)+". "+M("P = "+FS(V.i,V.N))+".",
{ctx:"venn",fig:venn(C[3],C[4],"Univers : "+V.N+" "+C[0]),guide:[GS("Combien en font au moins une des deux ?",V.u,M(V.N+" - "+V.c+" = "+V.u)+"."),GS("Combien font les deux ("+M(V.a+" + "+V.b+" - "+V.u)+") ?",V.i,M(V.i)+"."),GF("Probabilité"+FA+" ?",V.i,V.N)],
traps:[TR(V.u/ V.N,"Ça, c'est « au moins une des deux » ; on veut les deux à la fois."),TR(V.i/ V.u,"On choisit parmi tous les "+C[0]+" ("+V.N+")."),V.a+V.b>V.N?TR((V.a+V.b-V.N)/ V.N,"N'oublie pas ceux qui ne font ni l'une ni l'autre ("+V.c+")."):null]});};
const vennSeul=()=>{const V=vennData(),C=VCTX();if(!V)return null;const un=R.rand()<0.5,f=un?V.u-V.i:V.b-V.i;
return Qf(vennQ(V,C)+" Quelle est la probabilité qu'elle "+(un?C[8]:C[7])+" ?"+FA,f,V.N,
"Les deux : "+M(V.a+" + "+V.b+" - "+V.u+" = "+V.i)+" (avec "+M(V.u+" = "+V.N+" - "+V.c)+"). "+(un?"Une seule : "+M(V.u+" - "+V.i+" = "+f):"Seulement « "+C[4]+" » : "+M(V.b+" - "+V.i+" = "+f))+". "+M("P = "+FS(f,V.N))+".",
{ctx:"venn-seul",guide:[GS("Combien en font au moins une ?",V.u,M(V.u)+"."),GS("Combien font les deux ?",V.i,M(V.i)+"."),GS(un?"Combien en font une seule ?":"Combien seulement « "+C[4]+" » ?",f,M(f)+"."),GF("Probabilité"+FA+" ?",f,V.N)],
traps:[TR((un?V.u:V.b)/ V.N,"Il faut retirer ceux qui font les deux."),TR(V.i/ V.N,"Ça, ce sont ceux qui font les deux.")]});};
const defauts=()=>{for(let t=0;t<30;t++){const C=pk([["Dans un atelier, parmi les pièces produites, ","ont le défaut A","ont le défaut B","n'ont aucun défaut","On choisit une pièce au hasard. Quelle est la probabilité qu'elle ait les deux défauts ? Réponds en %.","pièces"],["Dans une fabrique de lentilles, ","ont un défaut de courbure","ont un défaut de perméabilité","n'ont aucun des deux défauts","On prélève une lentille au hasard. Quelle est la probabilité qu'elle ait les deux défauts ? Réponds en %.","lentilles"],["Dans un magasin de vêtements, parmi les clients, ","achètent un vêtement pour femme","achètent un vêtement pour homme","ressortent sans rien acheter","On choisit un client au hasard. Quelle est la probabilité qu'il achète pour femme ET pour homme ? Réponds en %.","clients"]]);
const big=C[5]==="clients",pa=big?R.int(25,45):R.int(3,9),pb=big?R.int(20,40):R.int(3,9),i=big?R.int(5,15):R.int(1,Math.min(pa,pb)-1),no=100-(pa+pb-i);
if(pa===pb||i>=Math.min(pa,pb)||i<1||[pa,pb,no].includes(i))continue;
return Qv(C[0]+M(pa)+" % "+C[1]+", "+M(pb)+" % "+C[2]+" et "+M(no)+" % "+C[3]+". "+C[4],i,
"Au moins un des deux : "+M("100 - "+no+" = "+(pa+pb-i))+" %. "+M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)")+", donc "+M("P(A \\cap B) = "+pa+" + "+pb+" - "+(pa+pb-i)+" = "+i)+" %.",
{ctx:"defauts",guide:[GS("Probabilité (en %) d'avoir au moins un des deux (contraire de « aucun ») ?",pa+pb-i,M("100 - "+no+" = "+(pa+pb-i))+" %."),GS("Les deux (en %) : "+M(pa+" + "+pb+" - "+(pa+pb-i))+" ?",i,M(i)+" %.")],
traps:[TR(pa+pb,"Ça, c'est la somme ; elle compte deux fois ceux qui ont les deux."),TR(100-no,"Ça, c'est « au moins un des deux » (A ∪ B) ; on veut A ∩ B."),TR(pa*pb/ 100,"On ne multiplie pas : utilise P(A ∪ B) = P(A) + P(B) − P(A ∩ B).")]});}
return null;};
const sansRemise2e=()=>{const r=R.int(3,6),j=pk([3,4,5,6].filter((x)=>x!==r)),n=r+j,first=pk(["jaune","rouge"]),fav=first==="jaune"?r:r-1;
if(r===j)return null;
return Qf("Une urne contient "+M(r)+" boules rouges et "+M(j)+" boules jaunes. On tire au hasard successivement deux boules, sans remettre la première dans l'urne (arbre ci-dessous). La première boule tirée est "+first+". Quelle est la probabilité que la deuxième soit rouge ?"+FA,fav,n-1,
"Après une boule "+first+", il reste "+M(n-1)+" boules dont "+M(fav)+" rouges : "+M("P = "+FS(fav,n-1))+".",
{ctx:"sans-remise-2e",fig:arbre(["R","J"],["1er tirage","2e tirage"]),guide:[GS("Combien de boules reste-t-il dans l'urne ?",n-1,M(n-1)+"."),GS("Combien de rouges parmi elles ?",fav,M(fav)+"."),GF("Probabilité"+FA+" ?",fav,n-1)],
traps:[TR(r/ n,"Tu as gardé le même nombre de boules : sans remise, il y en a une de moins au 2e tirage."),TR(first==="jaune"?(r-1)/(n-1):r/(n-1),first==="jaune"?"La première boule était jaune : toutes les rouges sont encore là.":"La première boule était rouge : il reste une rouge de moins."),TR((first==="jaune"?j:r)/ n*fav/(n-1),"On sait déjà que la première est "+first+" : on ne multiplie pas par sa probabilité.")]});};
const freqAttendue=()=>{const E=pk([["un 6",1,6],["un multiple de 3",2,6],["un nombre premier (2, 3 ou 5)",3,6],["un nombre supérieur à 4",2,6]]),n=pk([300,600,900,1200,1500]),v=n*E[1]/ E[2];
return Qv("On lance "+M(N3(n))+" fois un dé équilibré à six faces. Environ combien de fois peut-on s'attendre à obtenir "+E[0]+" ?",v,
"Probabilité "+M(FS(E[1],E[2]))+" : sur un grand nombre de lancers, la fréquence est proche de la probabilité, environ "+M(N3(n)+" \\cdot "+F(E[1],E[2])+" = "+N3(v))+" fois.",
{ctx:"frequence-attendue",guide:[GF("Probabilité d'obtenir "+E[0]+FA+" ?",E[1],E[2]),GS("Nombre de fois attendu ("+M(N3(n)+" \\cdot "+F(E[1],E[2]))+") ?",v,M(N3(v))+".")],
traps:[TR(n/ 6,"Plusieurs faces conviennent : la probabilité est "+E[1]+"/6."),TR(E[1],"Multiplie la probabilité par le nombre de lancers.")]});};
const N3=(v)=>(Math.abs(v)>=1000?String(v).replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}"):String(v));
const estimer=()=>{const S=pk([20,40]),q=pk([0.25,0.3,0.4,0.6,0.7,0.75,0.8]),T=pk([100,200,400]),k=Math.round(q*T),v=Math.round(q*S),w=who();
return Qv(w+" a mis "+M(S)+" cartes, rouges ou noires, dans un chapeau, sans dire combien de chaque. On tire au hasard une carte, on note sa couleur et on la remet, "+M(T)+" fois de suite : on obtient "+M(k)+" cartes rouges. Combien de cartes rouges y a-t-il probablement dans le chapeau ?",v,
"Fréquence des rouges : "+M(k+" \\div "+T+" = "+dT(q))+" ; c'est une estimation de la probabilité "+M("\\frac{\\text{rouges}}{"+S+"}")+", donc environ "+M(dT(q)+" \\cdot "+S+" = "+v)+" cartes rouges.",
{ctx:"estimer-composition",guide:[GS("Fréquence des cartes rouges (nombre décimal) ?",q,M(dT(q))+"."),GS("Nombre probable de cartes rouges ("+M(dT(q)+" \\cdot "+S)+") ?",v,M(v)+".")],
traps:[TR(S-v,"Ça, ce sont les noires."),TR(k,"C'est le nombre de tirages rouges, pas de cartes dans le chapeau."),TR(S/ 2,"Les tirages montrent que les deux couleurs n'ont pas la même chance.")]});};

const tableauPct=()=>{for(let t=0;t<80;t++){const N=pk([200,300,400,500]),pJ=pk([6,8,10,12]),pM=pk([50,55,60,62,64]),J=N*pJ/ 100,Mm=N*pM/ 100,S=N-J-Mm,F0=N*pk([0.55,0.6,0.7,0.75]),fJ=pk([4,5,8,10]),fM=pk([50,56,60,64]),FJ=F0*fJ/ 100,FM=F0*fM/ 100,FS0=F0-FJ-FM;
if(![J,Mm,F0,FJ,FM].every(Number.isInteger)||FS0<=0||FS0>=S||FJ>=J||FM>=Mm)continue;
const k=pk(["SF","MuF","HsS"]),HS=S-FS0,MuF=Mm+F0-FM;
const ask={SF:["d'une femme de 50 ans ou plus",FS0,N],MuF:["d'une personne de 25 à 49 ans OU d'une femme",MuF,N],HsS:["d'un homme, sachant que c'est une personne de 50 ans ou plus",HS,S]}[k];
const q="Une entreprise compte "+M(N)+" salariés : "+M(J)+" ont de 15 à 24 ans, "+M(pM)+" % ont de 25 à 49 ans, et les autres 50 ans ou plus. "+M(F0)+" salariés sont des femmes ; "+M(fJ)+" % des femmes ont de 15 à 24 ans et "+M(fM)+" % des femmes ont de 25 à 49 ans."
+tab(["âge","15–24","25–49","50 +","Total"],[["Femmes","\\ldots","\\ldots","\\ldots",F0],["Hommes","\\ldots","\\ldots","\\ldots","\\ldots"],["Total",J,"\\ldots","\\ldots",N]])
+"<br>"+(k==="HsS"?"On choisit la fiche d'un salarié de 50 ans ou plus. Quelle est la probabilité que ce soit celle d'un homme ?":"On choisit la fiche d'un salarié au hasard. Quelle est la probabilité que ce soit celle "+ask[0]+" ?")+FA;
const g={SF:[GS("Femmes de 15–24 ans ("+fJ+" % de "+F0+") ?",FJ,M(FJ)+"."),GS("Femmes de 25–49 ans ("+fM+" % de "+F0+") ?",FM,M(FM)+"."),GS("Femmes de 50 ans ou plus ?",FS0,M(F0+" - "+FJ+" - "+FM+" = "+FS0)+".")],
MuF:[GS("Salariés de 25–49 ans ("+pM+" % de "+N+") ?",Mm,M(Mm)+"."),GS("Femmes de 25–49 ans ("+fM+" % de "+F0+") ?",FM,M(FM)+"."),GS("25–49 ans ou femme (sans compter deux fois) ?",MuF,M(Mm+" + "+F0+" - "+FM+" = "+MuF)+".")],
HsS:[GS("Salariés de 50 ans ou plus ?",S,M(N+" - "+J+" - "+Mm+" = "+S)+"."),GS("Femmes de 50 ans ou plus ?",FS0,M(F0+" - "+FJ+" - "+FM+" = "+FS0)+"."),GS("Hommes de 50 ans ou plus ?",HS,M(S+" - "+FS0+" = "+HS)+".")]}[k];
return Qf(q,ask[1],ask[2],"Tableau : femmes "+FJ+" ; "+FM+" ; "+FS0+" — hommes "+(J-FJ)+" ; "+(Mm-FM)+" ; "+HS+" — totaux "+J+" ; "+Mm+" ; "+S+". "+M("P = "+FS(ask[1],ask[2]))+(k==="HsS"?" (on choisit seulement parmi les "+S+" salariés de 50 ans ou plus).":"."),
{ctx:"tableau-pct",guide:g.concat([GF("Probabilité"+FA+" ?",ask[1],ask[2])]),
traps:k==="HsS"?[TR(HS/ N,"On sait que la fiche est celle d'un salarié de 50 ans ou plus : on divise par "+S+"."),TR(FS0/ S,"Ça, ce sont les femmes.")]:k==="MuF"?[TR((Mm+F0)/ N,"Les femmes de 25 à 49 ans sont comptées deux fois."),TR(FM/ N,"« OU » : toutes les personnes de 25–49 ans et toutes les femmes.")]:[TR(FS0/ F0,"On choisit parmi TOUS les salariés ("+N+")."),TR(S/ N,"Il faut aussi que ce soit une femme.")]});}
return null;};
const nombresProba=()=>{const E=pk([["soit pair et compris entre 200 et 300",36,"centaines : 2 (1 choix), dizaines : 9, unités : 2, 4, 6, 8 (4 choix) : "+M("1 \\cdot 9 \\cdot 4 = 36")],["soit formé de trois chiffres identiques",9,"111, 222, …, 999 : "+M(9)+" nombres"],["soit formé uniquement de chiffres impairs",125,M("5 \\cdot 5 \\cdot 5 = 125")],["soit supérieur à 700 et divisible par 5",27,"centaines 7, 8 ou 9 ; unités 5 : "+M("3 \\cdot 9 \\cdot 1 = 27")],["ait le même chiffre des centaines et des unités",81,M("9 \\cdot 9 \\cdot 1 = 81")]]);
return Qf("Un sac contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons successivement, en remettant chaque fois le jeton tiré, pour former un nombre de trois chiffres (1er jeton = centaines, 2e = dizaines, 3e = unités). Quelle est la probabilité que le nombre formé "+E[0]+" ?"+FA,E[1],729,
"Cas possibles : "+M("9 \\cdot 9 \\cdot 9 = 729")+" ; cas favorables : "+E[2]+". "+M("P = "+FS(E[1],729))+".",
{ctx:"nombres-proba",guide:[GS("Nombre de cas possibles ?",729,M("9^3 = 729")+"."),GS("Nombre de cas favorables ?",E[1],E[2]+"."),GF("Probabilité"+FA+" ?",E[1],729)],
traps:[TR(E[1]/ 504,"Tu as compté sans répétition : avec remise, un chiffre peut revenir, le nombre de choix ne diminue pas."),TR(E[1]/ 999,"Tu as compté tous les nombres jusqu'à 999 : ici, aucun chiffre ne vaut 0.")]});};
const urneAjout=()=>{for(let t=0;t<30;t++){const r=R.int(2,6),k=pk([3,4,5]),b=R.int(2,(k-1)*r-2),x=k*r-r-b;if(x<2||b===r||x===b||x===r)continue;
return Qv("Une urne contient "+M(r)+" boules rouges et "+M(b)+" boules bleues. Combien de boules bleues faut-il ajouter pour que la probabilité de tirer au hasard une boule rouge soit égale à "+M(F(1,k))+" ?",x,
"Il faut "+M("\\frac{"+r+"}{\\text{total}} = \\frac{1}{"+k+"}")+", donc un total de "+M(k+" \\cdot "+r+" = "+k*r)+" boules : on ajoute "+M(k*r+" - "+r+" - "+b+" = "+x)+" bleues.",
{ctx:"urne-ajout",guide:[GS("Combien de boules en tout faut-il pour que "+M("P(\\text{rouge}) = "+F(1,k))+" ?",k*r,M(k+" \\cdot "+r+" = "+k*r)+"."),GS("Combien de bleues faut-il ajouter ?",x,M(k*r+" - "+(r+b)+" = "+x)+".")],
traps:[TR(k*r,"Ça, c'est le nombre total de boules à atteindre ; on demande combien en ajouter."),TR(k*r-r,"Ça, c'est le nombre de bleues qu'il faut au total ; il y en a déjà "+b+"."),TR(k-1,"Il faut "+(k-1)+" bleues pour chaque rouge.")]});}
return null;};
const strategie=()=>{const s=pk([3,4,5,6,7,8,9,10]),p1=s<=6?6:0,p2=6-Math.abs(7-s),best=p1>p2?1:2;
const opts=[["lancer un seul dé",best===1,s>6?"avec un seul dé, "+s+" est impossible.":"avec un dé équilibré : 1/6 = 6/36 ; avec deux dés : "+p2+"/36."],["lancer deux dés et additionner",best===2,"avec deux dés : "+p2+"/36, moins que 6/36 avec un seul dé."],["les deux choix donnent la même chance",false,"les probabilités sont différentes : "+(p1?"6/36":"0")+" et "+p2+"/36."]];
return choose("Au jeu de l'oie, pour sortir d'une case piège, il faut obtenir exactement "+M(s)+". On peut choisir : lancer un seul dé (il faut faire "+M(s)+"), ou lancer deux dés et additionner (la somme doit valoir "+M(s)+" ; tableau des issues ci-dessous). Quel choix donne le plus de chances ?",opts,
"un dé : "+M(p1?"\\frac{1}{6} = \\frac{6}{36}":"0")+" ; deux dés : "+M(FS(p2,36))+" ("+p2+" issues sur 36).",
{ctx:"strategie",fig:desGrid("+"),guide:[GF("Probabilité avec un seul dé"+FA+" ?",p1,36,M(p1?"\\frac{1}{6}":"0")+"."),GF("Probabilité avec deux dés"+FA+" ?",p2,36)]});};





const freqPct=()=>{for(let t=0;t<30;t++){const n=pk([50,200,400,500]),C=pk([["Une roue de loterie a quatre couleurs. On l'a fait tourner",["rouge","bleu","vert","jaune"],"le rouge",0],["Un sac contient des jetons de quatre couleurs. On a tiré un jeton (et on l'a remis)",["blanc","noir","gris","orange"],"le noir",1],["Une punaise peut tomber de trois façons. On l'a lancée",["pointe en l'air","sur le côté","sur la tête"],"« sur le côté »",1]]);
const L=C[1].length,eff=Array.from({length:L},()=>R.int(2,9)),s=eff.reduce((a,b)=>a+b,0);if(n%s)continue;
const E=eff.map((v)=>v*n/ s),i=C[3],f=E[i]*100/ n;if(!Number.isInteger(f)||E.some((v,j)=>j!==i&&v===E[i]))continue;
return Qv(C[0]+" "+M(n)+" fois ; voici les résultats."+tab(["résultat"].concat(C[1]),[["effectif"].concat(E)])+"Quelle est la fréquence d'apparition "+deArt(C[2])+", en % ?",f,
"Fréquence = effectif ÷ nombre d'essais : "+M(E[i]+" \\div "+n+" = "+dT(E[i]/ n))+", soit "+M(f)+" %.",
{ctx:"freq-pct",guide:[GS("Fréquence "+deArt(C[2])+" en nombre décimal ("+M(E[i]+" \\div "+n)+") ?",E[i]/ n,M(dT(E[i]/ n))+"."),GS("En % ?",f,M(f)+" %.")],
traps:[TR(E[i],"C'est l'effectif ; on divise par le nombre d'essais ("+n+")."),TR(r6(E[i]/ n),"Écris-la en % : multiplie par 100."),TR(r6(100/ L),"C'est la fréquence si tous les résultats sortaient autant ; lis le tableau.")]});}
return null;};
const freqProche=()=>{const C=pk([["On lance une pièce équilibrée","pile","0,5",["0,8","0,3"],0.5],["On lance un dé équilibré","le 6","0,17",["0,4","0,05"],1/ 6],["On fait tourner une roue partagée en quatre secteurs égaux, dont un seul est rouge","le rouge","0,25",["0,6","0,1"],0.25]]),n0=pk([10,12,20]),fl=pk(C[3]);
const opts=sh([["proche de "+fl+", comme au début",false,"sur 10 000 essais, la fréquence se stabilise près de la probabilité, pas près des premiers résultats."],["proche de "+C[2],true,"sur un grand nombre d'essais, la fréquence se rapproche de la probabilité."],["exactement égale à "+(C[4]===0.5?M("0{,}5"):C[4]===0.25?M("0{,}25"):M("\\frac{1}{6}")),false,"la fréquence varie d'une série à l'autre : proche, mais rarement exactement égale."]]);
return choose(C[0]+". Après "+M(n0)+" essais, la fréquence "+deArt(C[1])+" est "+M(fl.replace(",","{,}"))+". On continue jusqu'à "+M("10\\text{'}000")+" essais. Que peut-on dire de la fréquence "+deArt(C[1])+" à la fin ?",opts,
"la probabilité vaut "+(C[4]===1/ 6?M("\\frac{1}{6} \\approx 0{,}17"):M(C[2].replace(",","{,}")))+" ; sur un grand nombre d'essais, la fréquence observée s'en rapproche (loi des grands nombres).",
{ctx:"freq-proche",guide:[GS("Probabilité "+deArt(C[1])+" (nombre décimal, au centième) ?",Math.round(C[4]*100)/ 100,M(C[2].replace(",","{,}"))+".")]});};
const freqCumul=()=>{for(let t=0;t<40;t++){const n1=pk([20,30,40,50]),n2=pk([60,80,100,150]),k1=R.int(Math.ceil(n1*0.2),Math.floor(n1*0.5)),k2=R.int(Math.ceil(n2*0.2),Math.floor(n2*0.5)),N=n1+n2,K=k1+k2,f=K/ N;
if(String(r6(f)).length>5||Math.abs((k1/ n1+k2/ n2)/ 2-f)<0.005)continue;
const[w1,w2]=sh(["Léa","Noé","Inès","Yanis","Mia","Sam"]).slice(0,2),C=pk([["lance une punaise","pointe en l'air"],["lance un gobelet","sur le côté"],["tire une carte (et la remet)","une figure"]]);
return Qv(w1+" "+C[0]+" "+M(n1)+" fois et obtient "+M(k1)+" fois « "+C[1]+" ». "+w2+" fait la même expérience "+M(n2)+" fois et obtient "+M(k2)+" fois « "+C[1]+" ». Ils réunissent leurs résultats. Quelle est la fréquence de « "+C[1]+" » sur l'ensemble des essais ? Donne un nombre décimal.",f,
"On réunit les essais : "+M(k1+" + "+k2+" = "+K)+" sur "+M(n1+" + "+n2+" = "+N)+" ; fréquence "+M(K+" \\div "+N+" = "+dT(f))+". On ne fait pas la moyenne des deux fréquences : les séries n'ont pas le même nombre d'essais.",
{ctx:"freq-cumul",guide:[GS("Nombre total d'essais ?",N,M(N)+"."),GS("Nombre total de « "+C[1]+" » ?",K,M(K)+"."),GS("Fréquence ?",f,M(dT(f))+".")],
traps:[TR(r6((k1/ n1+k2/ n2)/ 2),"La moyenne des deux fréquences donne autant de poids aux "+n1+" essais qu'aux "+n2+" : réunis les effectifs."),TR(r6(k2/ n2),"C'est la fréquence de "+w2+" seulement."),TR(r6(K/ n2),"Divise par le nombre TOTAL d'essais ("+N+").")]});}
return null;};
const deTruque=()=>{for(let t=0;t<40;t++){const n=pk([300,600,900]),p6=pk([0.25,0.3]),k6=n*p6+pk([-3,0,3]),rest=n-k6,base=Math.floor(rest/ 5),eff=[0,0,0,0,0].map(()=>base);let r=rest-5*base;
for(let i=0;r>0;i=(i+1)%5,r--)eff[i]++;for(let i=0;i<4;i++){const d=R.int(-4,4);eff[i]+=d;eff[4]-=d;}if(eff.some((v)=>v<10))continue;
const N2=pk([200,400,500,1000]),est=Math.round(k6/ n*N2),f=k6/ n;if(Math.abs(f*N2-est)>0.5-1e-9||!Number.isInteger(r6(f*100)))continue;
const w=who();
return Qv(w+" soupçonne son dé d'être truqué. "+(/^(Léa|Inès|Mia|Lina|Zoé)$/.test(w)?"Elle":"Il")+" le lance "+M(n)+" fois :"+tab(["face",1,2,3,4,5,6],[["effectif"].concat(eff,[k6])])+"Avec ce dé, combien de 6 peut-on s'attendre à obtenir sur "+M(N2)+" lancers ?",est,
"Plan : la fréquence observée sur beaucoup de lancers estime la probabilité. Fréquence du 6 : "+M(k6+" \\div "+n+" = "+dT(f))+" (pour un dé équilibré, on attendrait environ "+M("\\frac{1}{6} \\approx 0{,}17")+" : le dé semble bien truqué). Sur "+M(N2)+" lancers : "+M(dT(f)+" \\cdot "+N2+" = "+est)+" six environ.",
{ctx:"de-truque",guide:[GS("Plan : quelle grandeur sert d'estimation de la probabilité du 6 ? Calcule la fréquence du 6 (nombre décimal).",f,M(k6+" \\div "+n+" = "+dT(f))+"."),GS("Nombre de 6 attendu sur "+N2+" lancers ?",est,M(dT(f)+" \\cdot "+N2+" = "+est)+".")],
traps:[TR(Math.round(N2/ 6),"Le dé n'est pas équilibré : utilise la fréquence observée, pas 1/6."),TR(k6,"C'est le nombre de 6 sur "+n+" lancers ; on en veut "+N2+"."),TR(r6(f),"Multiplie la fréquence par le nombre de lancers.")]});}
return null;};
const capture=()=>{for(let t=0;t<60;t++){const[lieu,le,an,pl,fem]=pk([["un étang","l'étang","poissons","pêche",0],["une forêt","la forêt","écureuils","capture",0],["une prairie","la prairie","papillons","capture",0],["un lac","le lac","truites","pêche",1],["une île","l'île","lézards","capture",0]]);
const m=pk([40,50,60,80,100,120]),r=pk([5,6,8,10,12,15]),c=pk([60,75,80,100,120,150,200]),Nt=m*c/ r,e=fem?"es":"s";
if(!Number.isInteger(Nt)||r*4>c||Nt<3*m||Nt>2500||String(r6(r/ c)).length>5)continue;
return Qv("Pour estimer le nombre de "+an+" d"+(lieu[0]==="u"&&/^une? [aeéiîou]/.test(lieu)?"'"+lieu:"'"+lieu)+", des biologistes en capturent "+M(m)+", les marquent et les relâchent. Une semaine plus tard, une nouvelle "+pl+" ramène "+M(c)+" "+an+", dont "+M(r)+" sont marqué"+e+". On suppose que les "+an+" marqué"+e+" se sont bien mélangé"+e+" aux autres. Combien de "+an+" y a-t-il environ dans "+le+" ?",Nt,
"Plan : la fréquence des "+an+" marqué"+e+" dans la 2e "+pl+" estime leur proportion dans toute la population. "+M(r+" \\div "+c+" = "+dT(r/ c))+" ; donc "+M("\\frac{"+m+"}{N} = \\frac{"+r+"}{"+c+"}")+", "+M("N = "+m+" \\cdot "+c+" \\div "+r+" = "+N3(Nt))+" "+an+" environ.",
{ctx:"capture",guide:[GS("Plan : quelle fraction des "+an+" de la 2e "+pl+" sont marqué"+e+" ? Donne-la en nombre décimal.",r6(r/ c),M(r+" \\div "+c+" = "+dT(r/ c))+"."),GS("Les "+m+" marqué"+e+" représentent cette fraction de toute la population. Nombre total estimé ?",Nt,M(m+" \\div "+dT(r/ c)+" = "+N3(Nt))+".")],
traps:[TR(m+c,"On n'additionne pas les deux captures : les "+r+" marqué"+e+" ont été compté"+e+" deux fois, et beaucoup d'animaux n'ont jamais été capturés."),TR(m*r/ c,"La proportion des marqué"+e+" est "+r+" ÷ "+c+" : N = "+m+" · "+c+" ÷ "+r+"."),TR(m+c-r,"Ça, c'est le nombre d'animaux différents capturés, pas la population.")]});}
return null;};
const roueAngle=()=>{for(let t=0;t<60;t++){const T=pk([400,500,800,1000,2000]),a0=pk([45,60,72,90,120,135]),k=Math.round(a0/ 360*T)+R.int(-6,6),f=k/ T,a=f*360,col=pk(["rouge","bleu","vert","jaune"]);
if(Math.abs(a-a0)<1||Math.abs(a-Math.round(a))>0.4||String(r6(f)).length>6)continue;
const q=Qv("Une roue de loterie a un secteur "+col+" ; on ne connaît pas son angle. On fait tourner la roue "+M(N3(T))+" fois : elle s'arrête "+M(k)+" fois sur le "+col+". Combien de degrés mesure environ l'angle du secteur "+col+" ? (au degré près)",a,
"Plan : sur beaucoup d'essais, la fréquence estime la probabilité, et la probabilité de tomber sur un secteur vaut angle ÷ 360°. Fréquence : "+M(k+" \\div "+N3(T)+" = "+dT(f))+", angle "+M("\\approx "+dT(f)+" \\cdot 360° \\approx "+Math.round(a)+"°")+".",
{ctx:"roue-angle",guide:[GS("Plan : la probabilité d'un secteur = angle ÷ 360°. Fréquence observée du "+col+" (nombre décimal) ?",f,M(dT(f))+"."),GS("Angle estimé (au degré près) ?",a,M(dT(f)+" \\cdot 360 = "+dT(a)+" \\approx "+Math.round(a))+".",1)],
traps:[TR(r6(f*100),"Ça, c'est la fréquence en % ; un tour complet fait 360°."),TR(f,"Multiplie la fréquence par 360°."),TR(Math.round(a)+10,"Recalcule la fréquence.")]});
if(q)q.spec.round=1;return q;}
return null;};

const incompat=()=>{for(let t=0;t<40;t++){const n=pk([12,20]),EV=[["un multiple de 5",(x)=>x%5===0],["un nombre premier",(x)=>[2,3,5,7,11,13,17,19].includes(x)],["un multiple de 4",(x)=>x%4===0],["un nombre impair plus grand que "+(n-4),(x)=>x%2&&x>n-4],["un diviseur de "+n,(x)=>n%x===0],["un carré parfait",(x)=>[1,4,9,16].includes(x)]];
const[A,B]=sh(EV).slice(0,2),U=[],I=[];for(let x=1;x<=n;x++){if(A[1](x)||B[1](x))U.push(x);if(A[1](x)&&B[1](x))I.push(x);}
const a=[...Array(n)].map((_,i)=>i+1).filter(A[1]).length,b=[...Array(n)].map((_,i)=>i+1).filter(B[1]).length;if(U.length>n-2||!a||!b)continue;
return Qf("On lance un dé équilibré à "+M(n)+" faces numérotées de 1 à "+n+". On note "+M("A")+" l'événement « obtenir "+A[0]+" » et "+M("B")+" l'événement « obtenir "+B[0]+" ». Calcule "+M("P(A \\text{ ou } B)")+"."+FA,U.length,n,
"Plan : liste les issues de chaque événement. "+M("A")+" : "+a+" issue"+(a>1?"s":"")+", "+M("B")+" : "+b+" issue"+(b>1?"s":"")+(I.length?" ; "+M("A")+" et "+M("B")+" ont "+I.length+" issue"+(I.length>1?"s":"")+" en commun ("+I.join(", ")+") : ils ne sont PAS incompatibles. "+M("P(A \\text{ ou } B) = \\frac{"+a+" + "+b+" - "+I.length+"}{"+n+"} = "+FS(U.length,n)):" ; aucune issue commune : "+M("A")+" et "+M("B")+" sont incompatibles. "+M("P(A \\text{ ou } B) = \\frac{"+a+" + "+b+"}{"+n+"} = "+FS(U.length,n)))+".",
{ctx:"incompatibles",guide:[GS("Plan : liste les issues. Combien d'issues réalisent "+M("A")+" ?",a,M(a)+"."),GS("Et "+M("B")+" ?",b,M(b)+"."),GS("Combien d'issues réalisent "+M("A")+" ET "+M("B")+" (0 si les événements sont incompatibles) ?",I.length,I.length?I.join(", ")+".":"aucune : A et B sont incompatibles."),GF(M("P(A \\text{ ou } B)")+FA+" ?",U.length,n)],
traps:[I.length?TR((a+b)/ n,"A et B ne sont pas incompatibles : les issues communes ("+I.join(", ")+") sont comptées deux fois."):null,TR(I.length/ n,"Ça, c'est « A et B » ; « ou » compte toutes les issues de A et de B."),TR(a*b/(n*n),"On ne multiplie pas : on compte les issues qui réalisent A ou B.")].filter(Boolean)});}
return null;};
const niNi=()=>{for(let t=0;t<40;t++){const C=pk([["À la cantine, chaque élève choisit un seul plat : le menu végétarien, le poisson ou la viande. On choisit un élève au hasard.","qu'il choisisse le menu végétarien","qu'il ne choisisse ni le menu végétarien, ni le poisson","qu'il choisisse le poisson","il choisit la viande"],["Pour venir à l'école, chaque élève prend un seul moyen : à pied, à vélo ou en bus. On choisit un élève au hasard.","qu'il vienne à pied","qu'il ne vienne ni à pied, ni à vélo","qu'il vienne à vélo","il vient en bus"],["Au tir à l'arc, chaque flèche de Noé atteint la zone jaune, la zone rouge, ou manque ces deux zones.","qu'une flèche atteigne la zone jaune","qu'elle n'atteigne ni la zone jaune, ni la zone rouge","qu'elle atteigne la zone rouge","elle manque les deux zones"]]);
const pa=R.int(15,45),pc=R.int(15,45),pb=100-pa-pc;if(pb<10||pa===pc||pb===pa||pb===pc)continue;
return Qv(C[0]+" La probabilité "+C[1]+" vaut "+M(dT(pa/ 100))+" ; la probabilité "+C[2]+" vaut "+M(dT(pc/ 100))+". Quelle est la probabilité "+C[3]+" ? Donne un nombre décimal.",pb/ 100,
"Plan : les trois résultats sont incompatibles et l'un d'eux arrive toujours : leurs probabilités ont pour somme 1. « Ni l'un, ni l'autre » signifie : "+C[4]+" ("+M(dT(pc/ 100))+"). Donc "+M("P = 1 - "+dT(pa/ 100)+" - "+dT(pc/ 100)+" = "+dT(pb/ 100))+".",
{ctx:"ni-ni",guide:[GS("Plan : « ni l'un, ni l'autre » est le contraire de « l'un ou l'autre ». Probabilité de « l'un ou l'autre » (nombre décimal) ?",r6(1-pc/ 100),M("1 - "+dT(pc/ 100)+" = "+dT(1-pc/ 100))+"."),GS("Les deux résultats sont incompatibles : on retire la probabilité connue. Résultat ?",pb/ 100,M(dT(1-pc/ 100)+" - "+dT(pa/ 100)+" = "+dT(pb/ 100))+".")],
traps:[TR(r6(1-pa/ 100),"Il faut aussi retirer la probabilité de « ni l'un, ni l'autre »."),TR(r6(1-pc/ 100),"Ça, c'est « l'un ou l'autre » ; retire encore "+dT(pa/ 100)+"."),TR(r6(pa/ 100+pc/ 100),"La somme des trois probabilités vaut 1.")]});}
return null;};
const contraireEvt=()=>{const E=pk([["un cœur ou une figure (valet, dame, roi)",9,12,3,"ni un cœur, ni une figure"],["un as ou une carte rouge",4,18,2,"ni un as, ni une carte rouge"],["un pique ou un roi",9,4,1,"ni un pique, ni un roi"],["une figure ou un 6",12,4,0,"ni une figure, ni un 6"],["une carte noire ou une dame",18,4,2,"ni une carte noire, ni une dame"]]),u=E[1]+E[2]-E[3],v=36-u;
return Qf("On tire une carte au hasard dans un jeu de jass de "+M(36)+" cartes (4 couleurs : cœur et carreau en rouge, pique et trèfle en noir ; dans chaque couleur 6, 7, 8, 9, 10, valet, dame, roi, as). On note "+M("E")+" l'événement « tirer "+E[0]+" ». Quelle est la probabilité de l'événement contraire de "+M("E")+" ?"+FA,v,36,
"Plan : le contraire de « "+E[0]+" » est « "+E[4]+" ». Cartes de "+M("E")+" : "+M(E[1]+" + "+E[2]+(E[3]?" - "+E[3]:"")+" = "+u)+(E[3]?" ("+E[3]+" carte"+(E[3]>1?"s":"")+" comptée"+(E[3]>1?"s":"")+" deux fois)":" (aucune carte commune)")+". "+M("P(\\overline{E}) = 1 - \\frac{"+u+"}{36} = "+FS(v,36))+".",
{ctx:"contraire-evt",guide:[GS("Plan : décris le contraire de E, puis compte d'abord les cartes de E. Combien de cartes réalisent E ?",u,M(E[1]+" + "+E[2]+(E[3]?" - "+E[3]:"")+" = "+u)+"."),GF("Probabilité du contraire"+FA+" ?",v,36,M("1 - \\frac{"+u+"}{36} = "+FS(v,36))+".")],
traps:[TR(u/ 36,"Ça, c'est P(E) ; on veut son contraire."),E[3]?TR((36-E[1]-E[2])/ 36,"Les cartes communes ("+E[3]+") ont été comptées deux fois."):null,TR((36-E[1])*(36-E[2])/ 1296,"On ne multiplie pas : on compte les cartes qui ne sont ni l'un ni l'autre.")].filter(Boolean)});};

const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};
const L11={denombr:{},proba:{}};
const add=(id,lv,fns)=>{L11[id][lv]=C11(()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q)return q;}return null;});};
globalThis.PRB11=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);
add("denombr",1,[old("denombr",1,0),old("denombr",1,1),sequences,desCompte,old("denombr",1,1)]);
add("denombr",2,[jetonsListe,old("denombr",3,2),old("denombr",2,0),old("denombr",2,3),seqK,nombresRemise,old("denombr",3,0),old("denombr",2,2),old("denombr",2,1)]);
add("denombr",3,[old("denombr",3,3),old("denombr",3,1),nombresSansRemise,menuContrainte,desOu]);
add("proba",1,[old("proba",1,0),old("proba",1,1),old("proba",1,2),cartes,old("proba",1,3),vocab,frequence,freqPct,freqProche]);
add("proba",2,[tableauEt,vraiFaux,sommeUn,old("proba",2,0,()=>[desGrid("+"),"Le tableau ci-dessous a une case par issue."]),old("proba",2,1,()=>[desGrid("×"),"Le tableau ci-dessous a une case par issue."]),old("proba",2,2),old("proba",2,3,treeOf),old("proba",2,4),tableauOu,venn2,sansRemise2e,freqAttendue,estimer,strategie,freqCumul,niNi]);
add("proba",3,[old("proba",3,0),old("proba",3,1),old("proba",3,2),old("proba",3,3),tableauPct,vennSeul,nombresProba,urneAjout,deTruque,capture,roueAngle,incompat,contraireEvt,defauts]);
const T11={
denombr:[
["Principe multiplicatif : arbre, choix successifs (avec répétition)",["menu","tenue","pizza","cadenas","code","sequences","questionnaire","menu-contrainte"]],
["Sans répétition : le nombre de choix diminue",["podium","election","livres","file","relais","code-diff","jetons-liste","nombres-sans-remise"]],
["Lister les issues (tableau, arbre) et compter celles qui conviennent",["des-compte","seq-k","nombres-remise","des-ou"]],
["Paires (diviser par 2) et complément",["poignees","diagonales","tournoi","tournoi-ar","complement"]]],
proba:[
["Cas favorables ÷ cas possibles (urne, dé, cartes, mot)",["urne","de-pair","de-mult3","de-premier","de-sup4","mot","cartes","urne-ajout"]],
["Vocabulaire, propriétés et fréquences (certain, impossible, contraire, somme 1, fréquence observée)",["tombola","ampoules","vocabulaire","vrai-faux","frequence","somme-un","frequence-attendue","estimer-composition","freq-pct","freq-proche","freq-cumul","de-truque","capture","roue-angle","incompatibles","ni-ni","contraire-evt"]],
["Réunion, intersection, contraire : tableaux à double entrée, diagrammes, pourcentages",["tableau-et","tableau-ou","venn","venn-seul","defauts","erreur","tableau-pct"]],
["Expériences à plusieurs étapes : arbre, deux dés, pièces, avec ou sans remise",["somme","produit","pieces","remise","sans-remise-2e","sans-remise-rr","sans-remise-rv","meme-couleur","au-moins-de2","au-moins-pieces3","au-moins-de3","nombres-proba","strategie"]]]};
const C11L={
denombr:["Principe multiplicatif, issues d'un tableau, sans répétition","Sans répétition, séquences, nombres de jetons, paires","Contraintes, complément, « ou » dans un tableau"],
proba:["Cas favorables ÷ cas possibles, vocabulaire, fréquences, lecture d'un tableau (et)","Deux étapes, tableaux et diagrammes (et, ou), fréquences attendues","Sans remise, au moins un, tableaux à compléter, problèmes"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}
globalThis.CO_X=globalThis.CO_X||{hors:{},txt:{}};
Object.assign((CO_X.txt[11]=CO_X.txt[11]||{}),{
denombr:{hint:"Arbre ou tableau : on multiplie le nombre de choix à chaque étape. Sans remise, le nombre de choix diminue ; une contrainte se traite en premier.",
lesson:{regle:"Principe multiplicatif : si une expérience se fait en étapes de \\(a\\), puis \\(b\\), puis \\(c\\) choix, il y a \\(a \\cdot b \\cdot c\\) issues (arbre). Avec remise (ou répétition permise), le nombre de choix reste le même ; sans remise, il diminue de 1 à chaque étape. Deux dés : tableau de \\(6 \\cdot 6 = 36\\) issues.",
exemple:["3 entrées, 5 plats, 4 desserts : \\(3 \\cdot 5 \\cdot 4 = 60\\) menus.","3 lancers d'une pièce : \\(2 \\cdot 2 \\cdot 2 = 8\\) séquences (PPP, PPF, …, FFF).","Jetons 1 à 9, sans remise, nombre pair de 3 chiffres : unités 4 choix, puis \\(8 \\cdot 7\\) : 224."],
piege:"On additionne seulement des cas qui s'excluent ; des choix successifs se MULTIPLIENT. (1 ; 3) et (3 ; 1) sont deux issues différentes."}},
proba:{hint:"P = cas favorables ÷ cas possibles. P(non A) = 1 − P(A). P(A ou B) = P(A) + P(B) − P(A et B). Sans remise, il reste une boule de moins.",
lesson:{regle:"Univers \\(\\Omega\\) : toutes les issues d'une expérience aléatoire ; un événement est une partie de \\(\\Omega\\) (certain : \\(\\Omega\\) ; impossible : aucune issue). Si les issues ont la même chance : \\(P(A) = \\frac{\\text{cas favorables}}{\\text{cas possibles}}\\), entre 0 et 1. Contraire : \\(P(\\overline{A}) = 1 - P(A)\\). Réunion (« ou ») et intersection (« et ») : \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\). Sur un grand nombre d'essais, la fréquence observée se rapproche de la probabilité.",
exemple:["Dé : \\(A\\) = « impair » = {1 ; 3 ; 5}, \\(B\\) = « plus grand que 2 » = {3 ; 4 ; 5 ; 6} : \\(P(A \\cap B) = \\frac{2}{6}\\), \\(P(A \\cup B) = \\frac{5}{6}\\).","Urne 4 rouges, 5 jaunes, deux tirages sans remise : \\(P(RR) = \\frac{4}{9} \\cdot \\frac{3}{8} = \\frac{1}{6}\\).","4 % ont le défaut A, 5 % le défaut B, 93 % aucun : \\(P(A \\cap B) = 4 + 5 - 7 = 2\\) %."],
piege:"Les sommes de deux dés ne sont pas équiprobables (36 issues, pas 11). Un dé n'a pas de mémoire. « Ou » : ne compte pas deux fois les issues communes."}}});





if(typeof RICH==="undefined")return;
const Nn=(v)=>String(r6(v)).replace(".",",");
const pd=(t)=>colonBreak(String(t));
const X=(o)=>Object.assign({pts:Math.max(1,o.parts.reduce((s,p)=>s+p.pts,0))},o,{q:pd(o.q),sol:pd(o.sol),parts:o.parts.map((p)=>({label:pd(p.label),pts:p.pts}))});
const ul=(rows)=>"<ol type=\"a\" class=\"mock-parts\">"+rows.map((r)=>"<li>"+r+"</li>").join("")+"</ol>";
const EXP11=[
()=>{const n=pk([3,4]),k=n===3?2:pk([2,3]),C=n===3?3:k===2?6:4,tot=2**n;
return X({id:"proba",lv:2,titre:"Pile ou face",
q:"On lance "+W[n]+" fois de suite une pièce équilibrée et on note la séquence obtenue, dans l'ordre (par exemple "+seqEx(n)+").",
parts:[{label:"Donne une autre séquence possible.",pts:1},{label:"Combien de séquences différentes peut-on obtenir ?",pts:1},{label:"Quelle est la probabilité d'obtenir exactement "+k+" fois « face » ?",pts:1},{label:"Quelle est la probabilité d'obtenir au moins une fois « pile » ?",pts:1}],
sol:ul(["Par exemple "+seqEx(n)+".",M("2^"+n+" = "+tot)+" (arbre).",M(FS(C,tot))+".","Contraire de « que des faces » (une seule séquence) : "+M("1 - \\frac{1}{"+tot+"} = "+F(tot-1,tot))+"."])});},
()=>{const V=vennData()||{N:24,c:4,u:20,i:8,a:12,b:16},C=VCTX();
return X({id:"proba",lv:3,titre:"Deux activités",fig:venn(C[3],C[4],"Univers : "+V.N+" "+C[0]),
q:vennQ(V,C),
parts:[{label:"Quelle est la probabilité qu'elle soit dans au moins un des deux groupes ("+C[3]+" ou "+C[4]+") ?",pts:1},{label:"Quelle est la probabilité qu'elle "+C[6]+" ?",pts:1},{label:"Quelle est la probabilité qu'elle "+C[7]+" ?",pts:1},{label:"Quelle est la probabilité qu'elle "+C[8]+" ?",pts:1}],
sol:ul([M("\\frac{"+V.N+" - "+V.c+"}{"+V.N+"} = "+F(V.u,V.N))+".",M(V.a+" + "+V.b+" - "+V.u+" = "+V.i)+" : "+M(F(V.i,V.N))+".",M(V.b+" - "+V.i+" = "+(V.b-V.i))+" : "+M(F(V.b-V.i,V.N))+".",M(V.u+" - "+V.i+" = "+(V.u-V.i))+" : "+M(F(V.u-V.i,V.N))+"."])});},
()=>{const r=pk([3,4,5]),j=pk([4,5,6]),n=r+j;
return X({id:"proba",lv:3,titre:"Deux boules sans remise",fig:arbre(["R","J"],["1er tirage","2e tirage"]),
q:"Une urne contient "+r+" boules rouges et "+j+" boules jaunes, indiscernables au toucher. On tire au hasard successivement deux boules, sans remettre la première dans l'urne.",
parts:[{label:"Quelle est la probabilité que la première boule soit rouge ? jaune ?",pts:1},{label:"La première boule est jaune. Quelle est la probabilité que la deuxième soit rouge ?",pts:1},{label:"Quelle est la probabilité de tirer deux boules rouges ?",pts:1},{label:"Quelle est la probabilité de tirer deux boules de la même couleur ?",pts:2}],
sol:ul([M(F(r,n))+" et "+M(F(j,n))+".","Il reste "+(n-1)+" boules dont "+r+" rouges : "+M(F(r,n-1))+".",M("\\frac{"+r+"}{"+n+"} \\cdot \\frac{"+(r-1)+"}{"+(n-1)+"} = "+F(r*(r-1),n*(n-1)))+".",M("\\frac{"+r*(r-1)+" + "+j*(j-1)+"}{"+n*(n-1)+"} = "+F(r*(r-1)+j*(j-1),n*(n-1)))+" (deux rouges ou deux jaunes)."])});},
()=>{const pa=R.int(3,8),pb=R.int(3,8),i=R.int(1,Math.min(pa,pb)-1),no=100-(pa+pb-i);
return X({id:"proba",lv:2,titre:"Les pièces défectueuses",
q:"Dans un atelier, "+pa+" % des pièces produites ont le défaut A, "+pb+" % ont le défaut B et "+no+" % n'ont aucun défaut. On choisit une pièce au hasard ; A = « la pièce a le défaut A », B = « la pièce a le défaut B ».",
parts:[{label:"Calcule "+M("P(A \\cup B)")+" et explique ce que signifie cet événement.",pts:1},{label:"Calcule "+M("P(A \\cap B)")+".",pts:1},{label:"Quelle est la probabilité que la pièce ait seulement le défaut A ?",pts:1}],
sol:ul(["La pièce a au moins un défaut : "+M("100 - "+no+" = "+(pa+pb-i))+" %.",M(pa+" + "+pb+" - "+(pa+pb-i)+" = "+i)+" %.",M(pa+" - "+i+" = "+(pa-i))+" %."])});},
()=>{let D=null;for(let t=0;t<80&&!D;t++){const q=tableauPct();if(q)D=q;}
return X({id:"proba",lv:3,titre:"Le tableau des salariés",
q:D?D.q.replace(/<br>[^<]*$/,""):"",
parts:[{label:"Complète le tableau.",pts:2},{label:"On choisit une fiche au hasard. Quelle est la probabilité que ce soit celle d'une femme de 50 ans ou plus ?",pts:1},{label:"… celle d'une personne de 25 à 49 ans OU d'une femme ?",pts:1},{label:"On choisit la fiche d'un salarié de 50 ans ou plus. Probabilité que ce soit celle d'un homme ?",pts:1}],
sol:D?ul([D.sol.replace(/\. \\\(P = .*$/,"."),"Femmes de 50 ans ou plus ÷ total.","(25–49 ans) + (femmes) − (femmes de 25–49 ans), divisé par le total.","Hommes de 50 ans ou plus ÷ salariés de 50 ans ou plus."]):""});},
()=>{const E=pk([["pair",4,9],["impair",5,9]]);
return X({id:"proba",lv:3,titre:"Les nombres de trois chiffres",
q:"Un sac opaque contient neuf jetons numérotés de 1 à 9. On tire au hasard trois jetons successivement, en remettant chaque fois le jeton dans le sac : le 1er donne le chiffre des centaines, le 2e celui des dizaines, le 3e celui des unités.",
parts:[{label:"Combien de nombres différents peut-on former ?",pts:1},{label:"Quelle est la probabilité que le nombre soit "+E[0]+" ?",pts:1},{label:"Quelle est la probabilité qu'il soit compris entre 200 et 300 ?",pts:1},{label:"Quelle est la probabilité qu'il soit "+E[0]+" ET compris entre 200 et 300 ?",pts:1}],
sol:ul([M("9 \\cdot 9 \\cdot 9 = 729")+".","Seul le chiffre des unités compte : "+M(F(E[1],9))+".","Centaines = 2 : "+M(F(1,9))+".",M("\\frac{1 \\cdot 9 \\cdot "+E[1]+"}{729} = "+F(9*E[1],729))+"."])});},
()=>{const n=pk([50,80,100]),k6=Math.round(n*pk([0.12,0.14,0.2,0.22])),w=who();
return X({id:"proba",lv:2,titre:"Expérience et fréquences",
q:w+" lance un dé équilibré "+n+" fois : le 6 sort "+k6+" fois.",
parts:[{label:"Calcule la fréquence d'apparition du 6.",pts:1},{label:"Quelle est la probabilité d'obtenir 6 avec un dé équilibré ? Compare.",pts:1},{label:w+" pense que son dé est truqué. Que faudrait-il faire pour en être plus sûr ?",pts:1},{label:"Avec un dé équilibré, combien de 6 peut-on attendre sur 600 lancers ?",pts:1}],
sol:ul([M(k6+" \\div "+n+" = "+Nn(k6/ n).replace(",","{,}"))+".",M("\\frac{1}{6} \\approx 0{,}17")+" : "+(k6/ n>1/ 6?"un peu plus":"un peu moins")+", normal sur peu de lancers.","Faire beaucoup plus de lancers : la fréquence se rapproche de la probabilité si le dé est équilibré.",M("600 \\cdot \\frac{1}{6} = 100")+" environ."])});},
()=>{const[a,b,c]=pk([[3,5,4],[4,3,5],[2,6,3]]);
return X({id:"denombr",lv:2,titre:"Le menu et le code",
q:"Au restaurant, un menu comprend une entrée ("+a+" choix), un plat ("+b+" choix) et un dessert ("+c+" choix). Un cadenas a un code de 3 chiffres choisis parmi 1 à 6.",
parts:[{label:"Combien de menus différents peut-on composer ? Fais un arbre (au moins le début).",pts:1},{label:"Combien de codes différents existe-t-il ?",pts:1},{label:"Combien de codes ont trois chiffres différents ?",pts:1},{label:"Quelle est la probabilité qu'un code choisi au hasard ait au moins deux chiffres identiques ?",pts:1}],
sol:ul([M(a+" \\cdot "+b+" \\cdot "+c+" = "+a*b*c)+".",M("6^3 = 216")+".",M("6 \\cdot 5 \\cdot 4 = 120")+".",M("\\frac{216 - 120}{216} = \\frac{96}{216} = \\frac{4}{9}")+"."])});},
];
const RAISON11=[
()=>{const vrai=sh(VF_V).slice(0,2),faux=sh(VF_F).slice(0,2),L=sh(vrai.map((x)=>[x,true]).concat(faux.map((x)=>[x,false])));
return X({id:"proba",lv:1,titre:"Vrai ou faux ? Justifie",q:"Pour chaque situation, dis si elle est vraie ou fausse, et justifie.",
parts:L.map(([x])=>({label:"« "+x[0]+" »",pts:1})),sol:ul(L.map(([x,v])=>"<b>"+(v?"Vrai":"Faux")+"</b> : "+x[1]))});},
()=>X({id:"proba",lv:1,titre:"Trouve l'erreur",q:who()+" dit : « Avec deux dés, la somme peut valoir 2, 3, …, 12 : 11 résultats, donc la probabilité d'avoir 7 est "+M("\\frac{1}{11}")+" ».",
parts:[{label:"Où est l'erreur ?",pts:1},{label:"Donne la bonne probabilité.",pts:1}],
sol:ul(["Les 11 sommes ne sont pas équiprobables : il faut compter les 36 issues du tableau.",M("\\frac{6}{36} = \\frac{1}{6}")+"."])}),
()=>{const w1=who();let w2=who();while(w2===w1)w2=who();
return X({id:"proba",lv:2,titre:"Qui a raison ?",q:"Pour sortir d'une case piège, il faut obtenir 5. "+w1+" dit : « Je lance deux dés équilibrés et j'additionne, j'ai plus de chances. » "+w2+" dit : « Avec un seul dé, c'est mieux. »",
parts:[{label:"Calcule la probabilité de chaque choix et dis qui a raison.",pts:2}],
sol:ul([w2+" : un dé "+M("\\frac{1}{6} = \\frac{6}{36}")+" ; deux dés "+M("\\frac{4}{36}")+" ((1 ; 4), (2 ; 3), (3 ; 2), (4 ; 1))."])});},
];
RICH.prob11={ids:["denombr","proba"],label:"Probabilités",ex:EXP11,raison:RAISON11,minutes:45,grades:[11]};
})();


(globalThis.JJ_HORS=globalThis.JJ_HORS||{})[11]={codes:["9ES5.01"],ids:["isom"]};








indicesForme("proba",{
"erreur":"Liste les faces qui réalisent l'événement : une face qui remplit les deux conditions ne doit compter qu'une fois.",
"ni-ni":"Les trois choix couvrent toutes les issues et ne se chevauchent pas : leurs probabilités ont pour somme 1.",
"contraire-evt":"Compte les cartes de l'événement sans compter deux fois une carte qui remplit les deux conditions ; l'événement contraire contient toutes les autres.",
"capture":"La proportion d'animaux marqués dans la 2e capture est la même que dans toute la population.",
"incompatibles":"Liste les nombres de A, puis ceux de B ; vérifie s'il y en a dans les deux avant d'additionner.",
"roue-angle":"La fréquence d'arrêt sur le vert estime la part du tour complet (360°) occupée par le secteur.",
},{seul:11});
indicesForme("denombr",{
"questionnaire":"Chaque question a 2 réponses possibles, indépendamment des autres : multiplie les choix.",
"election":"Choisis d'abord le délégué ; il reste un élève de moins pour le suppléant.",
"des-compte":"Compte dans le tableau les cases dont la somme vaut le nombre demandé.",
"sequences":"Chaque lancer a 2 issues possibles : multiplie les choix d'un lancer à l'autre.",
"tenue":"Un choix dans chaque catégorie : multiplie les nombres de choix.",
"livres":"Pour la 1re place, tous les livres ; pour la 2e, un de moins ; et ainsi de suite.",
"menu":"Un choix dans chaque catégorie : multiplie les nombres de choix.",
"file":"Pour la 1re place, toutes les personnes ; pour la 2e, une de moins ; et ainsi de suite.",
"relais":"Pour le 1er relais, tous les coureurs ; pour le 2e, un de moins ; et ainsi de suite.",
"code":"Chaque position peut prendre tous les symboles (répétition permise) : multiplie les choix.",
"pizza":"Un choix dans chaque catégorie : multiplie les nombres de choix.",
"cadenas":"Chaque molette peut prendre tous les chiffres (répétition permise) : multiplie les choix.",
"jetons-liste":"Sans remise, il y a un jeton de moins à chaque tirage : multiplie les choix (ou liste-les avec un arbre).",
"poignees":"Chaque personne serre la main de toutes les autres, mais chaque poignée de main est comptée deux fois ainsi.",
"podium":"Choisis d'abord la médaille d'or, puis l'argent parmi ceux qui restent, puis le bronze.",
"seq-k":"Choisis les places des lancers « face » : combien de façons de les placer ?",
"tournoi-ar":"Compte d'abord les paires d'équipes ; chaque paire joue deux matchs.",
"code-diff":"Chiffres tous différents : un choix de moins pour chaque nouvelle position.",
"tournoi":"Chaque équipe affronte toutes les autres, mais chaque match est compté deux fois si on compte équipe par équipe.",
"nombres-remise":"Avec remise, chaque tirage a autant de choix que le premier : multiplie.",
"menu-contrainte":"Compte tous les menus possibles, puis enlève ceux qui contiennent le poisson ET la tarte.",
"diagonales":"Depuis un sommet, on trace une diagonale vers tous les sommets sauf lui et ses deux voisins ; chaque diagonale est comptée deux fois.",
"complement":"Compte plutôt le contraire (tous les chiffres différents), puis enlève-le du total.",
"des-ou":"Compte les cases de chaque condition dans le tableau, sans compter deux fois celles qui vérifient les deux.",
"nombres-sans-remise":"Sans remise, il reste un jeton de moins à chaque tirage : multiplie les choix.",
},{seul:11});

