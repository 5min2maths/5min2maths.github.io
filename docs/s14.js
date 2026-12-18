
(function(){
const H=globalThis.LIT11_H;if(!H)return;
const{pk,nz,gcd2,norm,mulP,addP,neg,tex,plain,X1,lin,raw,par,Qx,Qn,GX,TX,red,prod}=H;
if(typeof VARX!=="undefined"){
const pool11=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co||f.co.includes(11)),
((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.only&&!f.lv11&&(!f.co||f.co.includes(11))));
const old=(id,lv,ctxs)=>()=>{const fs=pool11(id,lv);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return q;}return null;};
const add11=(id,lv,fns)=>{const f=()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q){q.co=[11];return q;}}return GEN[id](lv);};
f.co=[11];f.only=true;f.lv11=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).filter((g)=>!(g.only&&g.co&&g.co.includes(11))).concat([f]);};
const sx=(c)=>(c<0?" - "+-c:" + "+c);

const parTrou=()=>{const a=R.int(5,9),b=R.int(2,a-2),c=nz(-9,9),L=lin(a-b,-c),B=lin(b,c);
return Qx("Quelle expression faut-il écrire dans la parenthèse pour que l'égalité soit vraie pour tout "+M("x")+" ? "+M(a+"x - (\\ldots) = "+tex(B)),L,
"La parenthèse vaut "+M(a+"x - ("+tex(B)+")")+" : "+M(a+"x - "+b+"x"+sx(-c)+" = "+tex(L))+". Contrôle : "+M(a+"x - ("+tex(L)+") = "+a+"x - "+(a-b)+"x"+sx(c)+" = "+tex(B))+".",
{...red,ctx:"trou",guide:[GX("La parenthèse vaut "+M(a+"x - ("+tex(B)+")")+". Enlève cette parenthèse (sans réduire) :",a+"*x-"+b+"*x"+(c<0?"+"+-c:"-"+c),M(a+"x - "+b+"x"+sx(-c))+"."),
GX("Réduis : la parenthèse cherchée est…",L,M(tex(L))+".","reduced"),GX("Contrôle : "+M(a+"x - ("+tex(L)+")")+" = ?",B,M(tex(B))+" : c'est bien le membre de droite.","reduced")],
traps:[TX(lin(a-b,c),"Contrôle : remplace les points par ta réponse, puis enlève la parenthèse en changeant le signe de chaque terme. Retrouves-tu le membre de droite ?"),TX(lin(b-a,c),"C'est l'opposé de la bonne parenthèse : contrôle en l'écrivant dans l'égalité.")]});};
const parPerim=()=>{const a=R.int(2,4),b=R.int(2,9),c=R.int(2,5),d=R.int(1,6),e=R.int(2,4),f=nz(-5,8),p=a+c+e,k=b-d+f;
if(k===0)return null;const L=lin(e,f),P=lin(p,k);
return Qx("Le périmètre d'un triangle mesure "+M(tex(P))+" cm. Deux de ses côtés mesurent "+M("("+a+"x + "+b+")")+" cm et "+M("("+c+"x - "+d+")")+" cm. Exprime la longueur du troisième côté, réduite.",L,
"Troisième côté = périmètre − les deux côtés : "+M(tex(P)+" - ("+a+"x + "+b+") - ("+c+"x - "+d+") = "+tex(P)+" - "+a+"x - "+b+" - "+c+"x + "+d+" = "+tex(L))+" (cm).",
{...red,ctx:"perim",guide:[GX("Écris le calcul : périmètre − premier côté − deuxième côté, sans parenthèses (sans réduire) :",plain(P)+"-"+a+"*x-"+b+"-"+c+"*x+"+d,M(tex(P)+" - "+a+"x - "+b+" - "+c+"x + "+d)+"."),
GS("Termes en "+M("x")+" : "+M(p+"x - "+a+"x - "+c+"x")+" = ? "+M("x"),e,M(e+"x")+"."),GX("Le troisième côté, réduit :",L,M(tex(L))+" cm.","reduced")],
traps:[TX(lin(e,f-2*d),"Le côté "+M("("+c+"x - "+d+")")+" est soustrait en entier : "+M("-(-"+d+") = +"+d)+"."),TX(lin(p+a+c,k+b-d),"On cherche ce qui reste : on soustrait les deux côtés connus du périmètre.")]});};
const parVal=()=>{const a=R.int(2,5),b=R.int(2,9),c=R.int(2,9),d=R.int(2,4),k=R.int(2,4),A=lin(-a-1-d,7+b+c),v=(a+1+d)*k+7+b+c;
return Qn("On considère "+M("A = 7 - ("+a+"x - "+b+") - [x - ("+c+" - "+d+"x)]")+". Réduis "+M("A")+", puis calcule sa valeur pour "+M("x = -"+k)+".",v,
"Parenthèse intérieure du crochet : "+M("x - ("+c+" - "+d+"x) = "+(1+d)+"x - "+c)+". Donc "+M("A = 7 - "+a+"x + "+b+" - "+(1+d)+"x + "+c+" = "+tex(A))+". Pour "+M("x = -"+k)+" : "+M(tex(A).replace("x"," \\cdot (-"+k+")")+" = "+v)+".",
{ctx:"valeur",guide:[GX("Réduis le crochet "+M("[x - ("+c+" - "+d+"x)]")+" :",lin(1+d,-c),M((1+d)+"x - "+c)+".","reduced"),GX("Réduis "+M("A")+" :",A,M("A = "+tex(A))+".","reduced"),
GS("Valeur de "+M("A")+" pour "+M("x = -"+k)+" ?",v,M(v)+".")],
traps:[{v:(a-1-d)*k+7+b-c,m:"Le crochet est précédé d'un « − » : tous ses termes changent de signe, après avoir réduit l'intérieur."},{v:-(a+1+d)*k+7+b+c,m:"Remplace "+M("x")+" par "+M("(-"+k+")")+" : moins par moins donne plus."}]});};
add11("parenth",2,[old("parenth",1,["deux"]),old("parenth",2,["trois"]),old("parenth",2,["opposes"]),old("parenth",3,["emboite"]),old("parenth",3,["erreur"]),old("parenth",3,["crochets"]),parVal]);





const facPar=()=>{const a=R.int(1,7),b=R.int(2,5),c=R.int(1,7),s=R.rand()<0.5,F=lin(1,-a),G=s?lin(b-1,c+a):lin(b+1,c-a);
if(G.length<2||gcd2(G[0][0],G[1][0])!==1)return null;const L=mulP(F,G),B=tex(lin(b,c));
const E=M("(x - "+a+")("+B+") "+(s?"-":"+")+" (x - "+a+")^2");
const q=s?"Dans un rectangle de "+M("(x - "+a+")")+" cm sur "+M("("+B+")")+" cm, on découpe un carré de côté "+M("(x - "+a+")")+" cm le long d'un des petits côtés ("+M("x > "+a)+"). Il reste un rectangle. Écris son aire sous la forme d'un produit de deux facteurs, chacun réduit."
:"Un rectangle de "+M("(x - "+a+")")+" cm sur "+M("("+B+")")+" cm et un carré de côté "+M("(x - "+a+")")+" cm sont accolés le long d'un côté de "+M("(x - "+a+")")+" cm ("+M("x > "+a)+") : ils forment un grand rectangle. Écris son aire sous la forme d'un produit de deux facteurs, chacun réduit.";
return Qx(q,plain(L),
"Aire : "+E+". Le facteur commun est "+M("(x - "+a+")")+" : "+M("(x - "+a+")[("+B+") "+(s?"-":"+")+" (x - "+a+")] = (x - "+a+")("+tex(G)+")")+" (cm²) : les dimensions du rectangle "+(s?"qui reste":"formé")+".",
{form:"product",minFactors:2,canon:"(x-"+a+")("+plain(G)+")",ctx:"commun-par",guide:[GX("Plan : écris l'aire "+(s?"qui reste (rectangle moins carré)":"totale (rectangle plus carré)")+", sans développer :","(x-"+a+")*("+plain(lin(b,c))+")"+(s?"-":"+")+"(x-"+a+")^2",E+"."),
GX("Quel est le facteur commun aux deux termes ?",F,M("x - "+a)+" : "+M("(x - "+a+")^2 = (x - "+a+")(x - "+a+")")+"."),
GX("Écris ce qui reste dans le crochet, réduit : "+M("("+B+") "+(s?"-":"+")+" (x - "+a+")")+" = ?",G,M(tex(G))+".","reduced"),
GX("L'aire sous forme de produit :",plain(L),M("(x - "+a+")("+tex(G)+")")+".","product")],
traps:[TX(plain(mulP(F,s?lin(b-1,c-a):lin(b+1,c+a))),s?"Tu as retiré le carré sans changer le signe de "+M("-"+a)+" : "+M("-(x - "+a+") = -x + "+a)+".":"Tu as changé le signe de "+M("-"+a)+" en recopiant le carré : "+M("+(x - "+a+") = x - "+a)+"."),
TX(plain(mulP(F,lin(b,c))),"Tu as gardé les dimensions du rectangle de départ : "+(s?"le carré retiré":"le carré ajouté")+" change l'autre dimension.")]});};

const idSomme=()=>{const a=R.int(2,7),b=R.int(2,7);if(a===b)return null;const L=addP(mulP(lin(1,a),lin(1,a)),mulP(lin(1,-b),lin(1,b)),[[-2,{x:2}]]);
return Qx("Développe et réduis : "+M("(x + "+a+")^2 + (x - "+b+")(x + "+b+") - 2x^2")+".",L,
M("x^2 + "+2*a+"x + "+a*a+" + x^2 - "+b*b+" - 2x^2 = "+tex(L))+".",
{...red,ctx:"somme3",guide:[GX("Développe "+M("(x + "+a+")^2")+" :",mulP(lin(1,a),lin(1,a)),M(tex(mulP(lin(1,a),lin(1,a))))+".","reduced"),
GX("Développe "+M("(x - "+b+")(x + "+b+")")+" :",mulP(lin(1,-b),lin(1,b)),M("x^2 - "+b*b)+".","reduced"),GX("Additionne, retire "+M("2x^2")+" et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(L,[[-2*a,{x:1}]]),M("(x + "+a+")^2")+" a un double produit : "+M("2 \\cdot x \\cdot "+a+" = "+2*a+"x")+"."),TX(addP(L,[[2*b*b,{}]]),M("(x - "+b+")(x + "+b+") = x^2 - "+b*b)+" : le carré de "+b+" est soustrait.")]});};
const idAgrandi=()=>{const a=R.int(2,9),L=norm([[2*a,{x:1}],[a*a,{}]]);
return Qx("On allonge de "+M(a)+" cm chaque côté d'un carré de côté "+M("x")+" cm. De combien son aire augmente-t-elle ? Écris l'expression réduite (en cm²).",L,
"Nouvelle aire : "+M("(x + "+a+")^2 = x^2 + "+2*a+"x + "+a*a)+". Augmentation : "+M("x^2 + "+2*a+"x + "+a*a+" - x^2 = "+tex(L))+" (cm²).",
{...red,ctx:"agrandi",guide:[GX("Nouvelle aire (expression) :","(x+"+a+")^2",M("(x + "+a+")^2")+"."),GX("Développe-la :",mulP(lin(1,a),lin(1,a)),M(tex(mulP(lin(1,a),lin(1,a))))+".","reduced"),
GX("Retire l'ancienne aire "+M("x^2")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(String(a*a),"Ce n'est que le petit carré du coin : il manque les bandes le long des côtés."),TX(norm([[a,{x:1}],[a*a,{}]]),"Tu as compté une seule bande : regarde le long de chaque côté du carré."),TX(norm([[1,{x:2}],[2*a,{x:1}],[a*a,{}]]),"C'est la nouvelle aire ; on demande de combien elle augmente.")]});};
add11("idrem",1,[old("idrem",1,["plus"]),old("idrem",1,["moins"]),old("idrem",1,["diff"]),old("idrem",1,["v27-idrem-trou"])]);

const progConsec=()=>{const k=pk([1,3,5]),e=k===1?"n+1":"n+"+(k+1)/ 2,aj=(k+1)/ 2;
return Qx("Programme : « Choisis un entier "+M("n")+". Calcule le carré de l'entier qui le suit, soustrais le carré de "+M("n")+", ajoute "+M(k)+", puis divise par 2. » Écris le résultat en fonction de "+M("n")+", réduit.",e,
M("\\frac{(n + 1)^2 - n^2 + "+k+"}{2} = \\frac{2n + 1 + "+k+"}{2} = \\frac{2n + "+(k+1)+"}{2} = "+(aj===1?"n + 1":"n + "+aj))+" : le résultat est toujours un entier.",
{...red,ctx:"prog-consec",guide:[GX("Développe et réduis "+M("(n + 1)^2 - n^2")+" :","2*n+1",M("n^2 + 2n + 1 - n^2 = 2n + 1")+".","reduced"),GX("Ajoute "+M(k)+" :","2*n+"+(k+1),M("2n + "+(k+1))+".","reduced"),GX("Divise par 2 :",e,M(e.replace("*",""))+".","reduced")],
traps:[TX("2*n+"+(k+1),"Il reste à diviser par 2 : chaque terme est divisé."),TX("n+"+(k+1),"Divise aussi le nombre seul par 2.")]});};
const carresConsec=()=>{if(R.rand()<0.5){const e2="n^2+1";
return Qx("Démontre que la somme des carrés de deux entiers qui encadrent "+M("n")+" ("+M("n - 1")+" et "+M("n + 1")+") est toujours un nombre pair. Écris-la sous la forme "+M("2 \\cdot (\\ldots)")+" : que vaut la parenthèse ?",e2,
M("(n - 1)^2 + (n + 1)^2 = n^2 - 2n + 1 + n^2 + 2n + 1 = 2n^2 + 2 = 2(n^2 + 1)")+". Comme "+M("n^2 + 1")+" est un entier, la somme est paire.",
{...red,ctx:"carres-consec",guide:[GX("Développe "+M("(n - 1)^2")+" :","n^2-2*n+1",M("n^2 - 2n + 1")+".","reduced"),GX("Additionne "+M("(n + 1)^2")+" et réduis :","2*n^2+2",M("2n^2 + 2")+" : les termes en "+M("n")+" s'annulent.","reduced"),GX("Mets 2 en évidence : la parenthèse ?",e2,M("2(n^2 + 1)")+".")],
traps:[TX("2*n^2+2","Il reste à mettre 2 en évidence."),TX("n^2","Tu as oublié de diviser le deuxième terme : en mettant 2 en évidence, chaque terme est divisé par 2.")]});}
const e="n^2+n";
return Qx("Démontre que la somme des carrés de deux entiers consécutifs, diminuée de 1, est toujours un nombre pair. Avec "+M("n")+" et "+M("n + 1")+", écris-la sous la forme "+M("2 \\cdot (\\ldots)")+" : que vaut la parenthèse ?",e,
M("n^2 + (n + 1)^2 - 1 = n^2 + n^2 + 2n + 1 - 1 = 2n^2 + 2n = 2(n^2 + n)")+". Comme "+M("n^2 + n")+" est un entier, le nombre est pair.",
{...red,ctx:"carres-consec",guide:[GX("Écris la somme diminuée de 1, avec "+M("n")+" :","n^2+(n+1)^2-1",M("n^2 + (n + 1)^2 - 1")+"."),GX("Développe et réduis :","2*n^2+2*n",M("2n^2 + 2n")+".","reduced"),GX("Mets 2 en évidence : la parenthèse ?",e,M("2(n^2 + n)")+".")],
traps:[TX("2*n^2+2*n","Il reste à mettre 2 en évidence."),TX("n^2+1",M("(n + 1)^2 = n^2 + 2n + 1")+" : n'oublie pas le double produit.")]});};
add11("demoalg",3,[old("demoalg",3,["prog-carres"]),old("demoalg",2,["diff-carres-a"]),progConsec,carresConsec]);







const valPoly=()=>{const a=R.int(2,4),b=R.int(2,6),x=R.int(2,5),v=a*x*x+b*x;
return Qn("Calcule "+M(a+"x^2 + "+b+"x")+" pour "+M("x = "+x)+".",v,M(a+" \\cdot "+x+"^2 + "+b+" \\cdot "+x+" = "+a*x*x+" + "+b*x+" = "+v)+".",
{ctx:"pos-poly",guide:[GS("Remplace "+M("x")+" par "+x+" (le carré d'abord) : "+M(a+" \\cdot "+x*x+" + "+b+" \\cdot "+x)+" = ?",v,M(a*x*x+" + "+b*x+" = "+v)+".")],
traps:[{v:(a*x)**2+b*x,m:"Seul "+M("x")+" est au carré : "+M(a+" \\cdot "+x+"^2 = "+a+" \\cdot "+x*x)+"."},{v:2*a*x+b*x,m:M(x+"^2 = "+x+" \\cdot "+x)+", pas "+M("2 \\cdot "+x)+"."}]});};
const valDeux=()=>{const a=R.int(2,6),b=R.int(2,9),k=R.int(2,5),v=a*a+k*b;
return Qn("Calcule "+M("a^2 + "+k+"b")+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",v,M(a+"^2 + "+k+" \\cdot "+b+" = "+a*a+" + "+k*b+" = "+v)+".",
{ctx:"pos-deux",guide:[GS("Remplace "+M("a")+" et "+M("b")+" : "+M(a+"^2 + "+k+" \\cdot "+b)+" = ?",v,M(a*a+" + "+k*b+" = "+v)+".")],
traps:[{v:2*a+k*b,m:M(a+"^2 = "+a+" \\cdot "+a)+", pas "+M("2 \\cdot "+a)+"."},{v:a*a+k+b,m:M(k+"b")+" veut dire "+M(k+" \\cdot b")+"."}]});};
const valParen=()=>{const k=R.int(2,5),m=R.int(2,4),x=R.int(3,6),c=R.int(1,m*x-1),v=k*(m*x-c);
return Qn("Calcule "+M(k+"("+m+"x - "+c+")")+" pour "+M("x = "+x)+".",v,M(k+"("+m+" \\cdot "+x+" - "+c+") = "+k+" \\cdot "+(m*x-c)+" = "+v)+".",
{ctx:"pos-paren",guide:[GS("La parenthèse d'abord : "+M(m+" \\cdot "+x+" - "+c)+" = ?",m*x-c,M(m*x-c)+"."),GS("Multiplie par "+k+" :",v,M(v)+".")],
traps:[{v:k*m*x-c,m:"Le "+k+" multiplie toute la parenthèse, donc aussi le "+c+"."}]});};
const valCarre=()=>{const x=R.int(2,6),c=R.int(2,5),v=(x+c)**2;if(x===c)return null;
return Qn("Calcule "+M("(x + "+c+")^2")+" pour "+M("x = "+x)+".",v,M("("+x+" + "+c+")^2 = "+(x+c)+"^2 = "+v)+".",
{ctx:"pos-carre",guide:[GS("La parenthèse d'abord : "+M(x+" + "+c)+" = ?",x+c,M(x+c)+"."),GS("Élève au carré :",v,M((x+c)+"^2 = "+v)+".")],
traps:[{v:x*x+c*c,m:"On calcule la parenthèse, puis on élève au carré : "+M("("+x+" + "+c+")^2 \\neq "+x+"^2 + "+c+"^2")+"."},{v:2*(x+c),m:"Tu as multiplié par 2 : au carré, on multiplie le nombre par lui-même."}]});};
const pn=(v)=>(v<0?"("+v+")":String(v));
const valK=()=>{const a=R.int(2,4),b=R.int(2,7),x=pk([2,3,-2]),k=nz(-9,9),s=a*x*x-b*x,V=s+k,px=x<0?"("+x+")":String(x);
return Qn("L'expression "+M(a+"x^2 - "+b+"x + k")+" vaut "+M(V)+" pour "+M("x = "+x)+" ("+M("k")+" est un nombre). Trouve "+M("k")+".",k,
"Pour "+M("x = "+x)+" : "+M(a+" \\cdot "+px+"^2 - "+b+" \\cdot "+px+" = "+s)+", donc "+M(s+" + k = "+V)+" et "+M("k = "+V+" - "+pn(s)+" = "+k)+".",
{ctx:"trouve-k",guide:[GS("Que vaut "+M(a+"x^2 - "+b+"x")+" pour "+M("x = "+x)+" ?",s,M(a+" \\cdot "+x*x+" - "+pn(b*x)+" = "+s)+"."),GS("Il manque "+M("k")+" pour arriver à "+M(V)+" : "+M("k")+" = ?",k,M(V+" - "+pn(s)+" = "+k)+".")],
traps:[{v:V+s,m:"On cherche ce qu'il faut ajouter à "+M(s)+" pour obtenir "+M(V)+" : on soustrait."},{v:V-(a*x*x+b*x),m:"Tu t'es trompé de signe sur le terme en "+M("x")+" : remplace "+M("x")+" avec son signe, entre parenthèses."}]});};
const valImages=()=>{const a=R.int(2,6),b=nz(-8,8),x1=1,x2=pk([3,4]),P=a*x1+b,Q=a*x2+b,X=pk([10,20]),v=a*X+b;
return Qn("Une expression de la forme "+M("ax + b")+" vaut "+M(P)+" pour "+M("x = "+x1)+" et "+M(Q)+" pour "+M("x = "+x2)+". Que vaut-elle pour "+M("x = "+X)+" ?",v,
"Quand "+M("x")+" augmente de "+(x2-x1)+", l'expression augmente de "+M(Q+" - "+pn(P)+" = "+(Q-P))+", donc "+M("a = "+(Q-P)+" : "+(x2-x1)+" = "+a)+" ; puis "+M("b = "+P+" - "+a+" = "+b)+". Pour "+M("x = "+X)+" : "+M(a+" \\cdot "+X+(b<0?" - "+-b:" + "+b)+" = "+v)+".",
{ctx:"deux-images",guide:[GS("Plan : trouver d'abord "+M("a")+". Quand "+M("x")+" passe de "+x1+" à "+x2+", de combien l'expression augmente-t-elle ?",Q-P,M(Q-P)+"."),GS("Donc "+M("a")+" = ?",a,M((Q-P)+" : "+(x2-x1)+" = "+a)+"."),GS("Et "+M("b")+" (avec "+M("x = 1")+") ?",b,M(P+" - "+a+" = "+b)+"."),GS("Valeur pour "+M("x = "+X)+" ?",v,M(v)+".")],
traps:[{v:P*X,m:"L'expression n'est pas proportionnelle à "+M("x")+" (il y a le nombre "+M("b")+") : trouve "+M("a")+" et "+M("b")+"."},{v:(Q-P)*X+b,m:M(Q-P)+" est l'augmentation pour "+(x2-x1)+" unités : divise par "+(x2-x1)+" pour trouver "+M("a")+"."}]});};
add11("valnum",1,[valPoly,valDeux,valParen,valCarre]);
add11("valnum",2,[old("valnum",1,["poly"]),old("valnum",1,["lin"]),old("valnum",2,["dec"]),old("valnum",2,["deux"]),old("valnum",3,["cube"]),old("valnum",3,["frac"]),old("valnum",3,["carre"])]);


const redPos=(kind)=>()=>{const a=R.int(2,7),b=R.int(2,9),c=R.int(2,7),d=R.int(2,9);
const K={lin:[["x",""],"x",""],ab:[["a","b"],"a","b"],x2:[["x^2","x"],"x^2","x"],xy:[["xy","x"],"xy","x"]}[kind],[u,w]=K[0];
const L=norm([[a+c,kind==="x2"?{x:2}:kind==="xy"?{x:1,y:1}:kind==="ab"?{a:1}:{x:1}],[b+d,kind==="lin"?{}:kind==="ab"?{b:1}:{x:1}]]);
const disp=raw([[a,u],[b,w],[c,u],[d,w]]);
return Qx((kind==="x2"?"Réduis et ordonne : ":"Réduis : ")+M(disp)+".",L,M(disp+" = "+tex(L))+" : on additionne les termes semblables.",
{...red,ctx:"pos-"+kind,guide:[GX("Additionne les termes en "+M(u)+" :",X1(a+c,L[0][1]),M(a+u+" + "+c+u+" = "+(a+c)+u)+".","reduced"),GX("Puis les termes "+(w?"en "+M(w):"sans lettre")+", et écris le tout :",L,M(tex(L))+".","reduced")],
traps:kind==="lin"?[TX((a+b+c+d)+"*x","On n'additionne que des termes semblables : les termes en "+M("x")+" ensemble, les nombres ensemble.")]:kind==="x2"?[TX((a+b+c+d)+"*x^3",M("x^2")+" et "+M("x")+" ne sont pas semblables : on ne les additionne pas.")]:[]});};
const redTrou=()=>{const a=R.int(2,5),b=R.int(2,7),c=R.int(1,8),d=R.int(a+1,9),e=nz(-6,6),f=R.int(2,9),A=norm([[a,{x:2}],[-b,{x:1}],[c,{}]]),B=norm([[d,{x:2}],[e,{x:1}],[-f,{}]]),L=addP(B,neg(A));
if(L.length<3)return null;
return Qx("Quel polynôme faut-il ajouter à "+M(tex(A))+" pour obtenir "+M(tex(B))+" ? Écris-le réduit.",L,
"On cherche "+M("("+tex(B)+") - ("+tex(A)+") = "+tex(L))+". Contrôle : "+M("("+tex(A)+") + ("+tex(L)+") = "+tex(B))+".",
{...red,ctx:"red-trou",guide:[GX("Plan : le polynôme cherché est « ce qu'on veut obtenir − ce qu'on a ». Écris-le avec des parenthèses :","("+plain(B)+")-("+plain(A)+")",M("("+tex(B)+") - ("+tex(A)+")")+"."),GX("Supprime les parenthèses et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(addP(B,A)),"On cherche ce qu'il faut AJOUTER : c'est la différence, pas la somme."),TX(plain(addP(B,[[-a,{x:2}],[-b,{x:1}],[-c,{}]])),"Le « − » devant la parenthèse change le signe de CHAQUE terme : "+M("-(-"+b+"x) = +"+b+"x")+".")]});};
const redPerim=()=>{const a=R.int(2,5),b=R.int(1,6),c=R.int(2,9);if(c===b||2*c===4*b)return null;
const l=lin(a,-b),Lg=lin(a+1,c-b),P=lin(4*a+2,2*c-4*b);
return Qx("La largeur d'un rectangle mesure "+M("("+tex(l)+")")+" cm. Sa longueur dépasse sa largeur de "+M("(x + "+c+")")+" cm. Exprime son périmètre, réduit.",P,
"Longueur : "+M("("+tex(l)+") + (x + "+c+") = "+tex(Lg))+". Périmètre : "+M("2("+tex(l)+") + 2("+tex(Lg)+") = "+tex(P))+" (cm).",
{...red,ctx:"red-perim",guide:[GX("Plan : longueur d'abord. Longueur = largeur + "+M("(x + "+c+")")+", réduite :",Lg,M(tex(Lg))+".","reduced"),GX("Périmètre = 2 · largeur + 2 · longueur, réduit :",P,M(tex(P))+".","reduced")],
traps:[TX(plain(addP(l,Lg)),"Ça, c'est un demi-périmètre (une largeur et une longueur) : multiplie par 2."),TX(plain(lin(2*a+2,2*c-2*b)),"La longueur est la largeur PLUS "+M("(x + "+c+")")+" : ajoute-les avant de doubler.")]});};
add11("reduire",1,[redPos("lin"),redPos("ab"),redPos("x2"),redPos("xy")]);
add11("reduire",2,[old("reduire",1,["trois"]),old("reduire",1,["lin"]),old("reduire",1,["ab"]),old("reduire",2,["x2"]),old("reduire",2,["desordre"]),old("reduire",2,["xy"]),old("reduire",3,["erreur"]),old("reduire",3,["a2b"]),old("reduire",3,["fractions"]),old("reduire",3,["fractions-binomes"])]);


const distSimple3=()=>{const a=R.int(2,5),b=R.int(2,5),c=R.int(2,7),d=R.int(2,9),L=norm([[a*b,{x:2}],[a*c,{x:1}],[a*d,{}]]);
return Qx("Développe : "+M(a+"("+b+"x^2 + "+c+"x + "+d+")")+".",L,M(a+" \\cdot "+b+"x^2 + "+a+" \\cdot "+c+"x + "+a+" \\cdot "+d+" = "+tex(L))+" : le facteur multiplie chacun des trois termes.",
{...red,ctx:"simple3",guide:[GX(M(a)+" multiplie chacun des trois termes. Écris le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(norm([[a*b,{x:2}],[c,{x:1}],[d,{}]])),"Le "+a+" multiplie TOUS les termes de la parenthèse, pas seulement le premier.")]});};
const distCadre=()=>{const a=R.int(3,8),b=R.int(2,6),c=R.int(1,a-1),L=norm([[1,{x:2}],[2*b+a-c,{x:1}],[a*b,{}]]);
return Qx("Un cadre photo rectangulaire mesure "+M("(2x + "+a+")")+" cm sur "+M("(x + "+b+")")+" cm. La photo, au centre, mesure "+M("(x + "+c+")")+" cm sur "+M("x")+" cm. Exprime l'aire du cadre seul (sans la photo), réduite.",L,
"Aire totale : "+M("(2x + "+a+")(x + "+b+") = 2x^2 + "+(2*b+a)+"x + "+a*b)+" ; photo : "+M("x(x + "+c+") = x^2 + "+c+"x")+" ; cadre : "+M("2x^2 + "+(2*b+a)+"x + "+a*b+" - x^2 - "+c+"x = "+tex(L))+" (cm²).",
{...red,ctx:"aire-cadre",guide:[GX("Plan : aire du grand rectangle − aire de la photo. Aire du grand rectangle, développée :",plain(mulP(lin(2,a),lin(1,b))),M(tex(mulP(lin(2,a),lin(1,b))))+".","reduced"),GX("Aire de la photo, développée :",plain(mulP(X1(1),lin(1,c))),M("x^2 + "+c+"x")+".","reduced"),GX("Aire du cadre, réduite :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(addP(mulP(lin(2,a),lin(1,b)),[[-1,{x:2}],[c,{x:1}]])),"Le « − » devant l'aire de la photo change le signe de ses DEUX termes."),TX(plain(mulP(lin(2,a),lin(1,b))),"C'est l'aire du cadre AVEC la photo : retire l'aire de la photo.")]});};
const distProg=()=>{const a=R.int(2,9),b=R.int(2,9);if(a===b)return null;const L=lin(a-b,-a*b);
return Qx("Programme de calcul : « Choisis un nombre "+M("x")+". Ajoute-lui "+a+". Multiplie le résultat par le nombre de départ diminué de "+b+". Soustrais le carré du nombre de départ. » Écris le résultat en fonction de "+M("x")+", réduit.",L,
M("(x + "+a+")(x - "+b+") - x^2 = x^2 - "+b+"x + "+a+"x - "+a*b+" - x^2 = "+tex(L))+".",
{...red,ctx:"prog-dist",guide:[GX("Plan : traduis le programme en une expression (avec les parenthèses) :","(x+"+a+")*(x-"+b+")-x^2",M("(x + "+a+")(x - "+b+") - x^2")+"."),GX("Développe le produit :",plain(mulP(lin(1,a),lin(1,-b))),M(tex(mulP(lin(1,a),lin(1,-b))))+".","reduced"),GX("Retire "+M("x^2")+" et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(lin(a+b,-a*b)),"Attention au signe : "+M(a+" \\cdot (-"+b+")")+" et "+M("x \\cdot (-"+b+") = -"+b+"x")+"."),TX(plain(addP(mulP(lin(1,a),lin(1,-b)))),"Il reste à soustraire le carré du nombre de départ, "+M("x^2")+".")]});};


const distAireX=()=>{const k=R.int(2,5),a=R.int(2,6),b=R.int(2,9),L=norm([[k*a,{x:2}],[k*b,{x:1}]]);
return Qx("Un rectangle mesure "+M(k+"x")+" cm de large et "+M("("+a+"x + "+b+")")+" cm de long. Écris son aire (en cm²) sous forme développée.",L,
"Aire = largeur · longueur : "+M(k+"x("+a+"x + "+b+") = "+k+"x \\cdot "+a+"x + "+k+"x \\cdot "+b+" = "+tex(L))+" (cm²).",
{form:"expanded",ctx:"aire-kx",guide:[GX("Plan : aire = largeur · longueur. Écris-la avec les parenthèses, sans développer :",k+"*x*("+a+"*x+"+b+")",M(k+"x("+a+"x + "+b+")")+"."),
GX("Développe : "+M(k+"x")+" multiplie chacun des deux termes :",L,M(k+"x \\cdot "+a+"x = "+k*a+"x^2")+" et "+M(k+"x \\cdot "+b+" = "+k*b+"x")+" : "+M(tex(L))+".","expanded")],
traps:[TX(plain(norm([[k*a,{x:2}],[b,{}]])),"Tu n'as multiplié que le premier terme : "+M(k+"x")+" multiplie aussi "+M(b)+"."),TX(plain(norm([[k*a,{x:1}],[k*b,{x:1}]])),"Tu as oublié que "+M("x \\cdot x = x^2")+"."),TX("2*("+k+"*x+"+a+"*x+"+b+")","Ça, c'est le périmètre. L'aire est largeur · longueur.")]});};
add11("distrib",1,[old("distrib",1,["simple"]),old("distrib",1,["lettre"]),old("distrib",1,["double1"]),distSimple3]);

add11("distrib",2,[old("distrib",1,["negatif"]),distAireX,old("distrib",2,["double"]),old("distrib",2,["trinome"]),old("distrib",2,["erreur"]),old("distrib",2,["double2"]),old("distrib",3,["difference"]),old("distrib",3,["degre3"])]);

if(typeof TECH!=="undefined"&&TECH.distrib){TECH.distrib[0][1].push("simple3","aire-kx");TECH.distrib[2][1].push("aire-cadre","prog-dist");}

const litAireFig=()=>{const k=R.int(2,9),e="x*(x+"+k+")";
return Qx("Écris l'aire de ce rectangle.",e,M("A = x(x + "+k+")")+" (ou, développé, "+M("x^2 + "+k+"x")+").",
{ctx:"aire-fig",fig:FIG.rectFig(9,5,"x + "+k,"x"),guide:[GX("Aire = longueur · largeur (mets la longueur entre parenthèses) :",e,M("x(x + "+k+")")+".")],
traps:[TX("4*x+"+2*k,"Ça, c'est le périmètre. L'aire est le produit longueur · largeur."),TX("x*x+"+k,"Tu as oublié les parenthèses : c'est toute la longueur qu'on multiplie par "+M("x")+".")]});};
const litBordure=()=>{const a=R.int(2,6),b=pk([1,2]),L=lin(4*b,2*a*b+4*b*b);
return Qx("Un bassin rectangulaire mesure "+M("x")+" m sur "+M("(x + "+a+")")+" m. Il est entouré d'une allée de "+b+" m de large. Exprime l'aire de l'allée (en m²), réduite.",L,
"Avec l'allée, le rectangle mesure "+M("(x + "+2*b+")")+" m sur "+M("(x + "+(a+2*b)+")")+" m. Aire de l'allée : "+M("(x + "+2*b+")(x + "+(a+2*b)+") - x(x + "+a+") = "+tex(mulP(lin(1,2*b),lin(1,a+2*b)))+" - x^2 - "+a+"x = "+tex(L))+" (m²).",
{...red,ctx:"bordure",guide:[GX("Plan : grand rectangle (bassin + allée) − bassin. Longueur du grand rectangle (l'allée est des DEUX côtés) :","x+"+(a+2*b),M("x + "+a+" + 2 \\cdot "+b+" = x + "+(a+2*b))+"."),
GX("Aire du grand rectangle, développée :",plain(mulP(lin(1,2*b),lin(1,a+2*b))),M(tex(mulP(lin(1,2*b),lin(1,a+2*b))))+".","reduced"),GX("Retire l'aire du bassin et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(lin(2*b,a*b+b*b)),"L'allée fait le tour : elle ajoute "+2*b+" m à chaque dimension ("+b+" m de chaque côté)."),TX(plain(mulP(lin(1,2*b),lin(1,a+2*b))),"C'est l'aire du bassin AVEC l'allée : retire l'aire du bassin.")]});};
const litConsec=()=>{const suit=R.rand()<0.5,L=suit?lin(3,2,"n"):lin(-3,2,"n"),e=suit?"(n+1)*(n+2)-n^2":"(n-1)*(n-2)-n^2";
return Qx("Soit "+M("n")+" un nombre entier. Écris, sous forme réduite, la différence entre le produit des deux nombres entiers qui "+(suit?"suivent":"précèdent")+" "+M("n")+" et le carré de "+M("n")+".",L,
M((suit?"\\((n + 1)(n + 2)\\)":"(n - 1)(n - 2)")+" - n^2 = "+(suit?"n^2 + 3n + 2":"n^2 - 3n + 2")+" - n^2 = "+tex(L))+". Contrôle avec "+M("n = 5")+" : "+(suit?"6 · 7 − 25 = 17":"4 · 3 − 25 = −13")+".",
{...red,ctx:"consec-prod",guide:[GX("Plan : écris d'abord les deux entiers qui "+(suit?"suivent":"précèdent")+" "+M("n")+", puis l'expression complète :",e,M(e.replace(/\*/g,"").replace("^2","^2"))+"."),GX("Développe le produit "+M(suit?"\\((n + 1)(n + 2)\\)":"(n - 1)(n - 2)")+" :",suit?"n^2+3*n+2":"n^2-3*n+2",M(suit?"n^2 + 3n + 2":"n^2 - 3n + 2")+".","reduced"),GX("Soustrais "+M("n^2")+" et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(suit?"n^2+3*n+2":"n^2-3*n+2","Il reste à soustraire le carré de "+M("n")+"."),TX(suit?"2*n+2":"-2*n+2","Développe "+M(suit?"\\((n + 1)(n + 2)\\)":"(n - 1)(n - 2)")+" : quatre produits (double distributivité), chacun avec son signe.")]});};
add11("litelab",1,[old("litelab",1,["phrase"]),old("litelab",1,["phrase-somme"]),old("litelab",1,["carre"]),litAireFig]);
add11("litelab",2,[old("litelab",2,["aire"]),old("litelab",2,["perim"]),old("litelab",2,["entiers"]),old("litelab",3,["age"]),old("litelab",3,["prix"]),old("litelab",3,["decoupe"])]);
add11("litelab",3,[old("litelab",3,["magie"]),old("litelab",3,["taxi"]),litBordure,litConsec]);

const parSans=()=>{const b=R.int(2,9),c=R.int(2,9),d=R.int(2,9),a=R.int(2,9),s1=R.rand()<0.5,e=a+"*a-("+b+"*b"+(s1?"-":"+")+c+"*c+"+d+")";
return Qx("Supprime les parenthèses (sans réduire) : "+M(a+"a - ("+b+"b "+(s1?"-":"+")+" "+c+"c + "+d+")")+".",e,
M(a+"a - "+b+"b "+(s1?"+":"-")+" "+c+"c - "+d)+" : le « − » devant la parenthèse change le signe de chaque terme.",
{ctx:"moins-sans",guide:[GX("Change le signe de CHAQUE terme de la parenthèse et écris le résultat :",e,M(a+"a - "+b+"b "+(s1?"+":"-")+" "+c+"c - "+d)+".")],
traps:[TX(a+"*a-"+b+"*b"+(s1?"-":"+")+c+"*c+"+d,"Le « − » change le signe de TOUS les termes de la parenthèse, pas seulement du premier.")]});};
add11("parenth",1,[old("parenth",1,["moins"]),old("parenth",1,["moins2"]),old("parenth",2,["oppose"]),parSans]);

add11("idrem",2,[old("idrem",2,["coef"]),old("idrem",2,["deuxlettres"]),old("idrem",2,["diff2"]),old("idrem",2,["erreur"]),old("idrem",1,["v27-idrem-carre"]),old("idrem",3,["completer"]),old("idrem",3,["mental"]),old("idrem",3,["racines"]),old("idrem",3,["diffcarres"]),idSomme]);


const dit=(f,txt)=>()=>{const q=f();if(q&&typeof q.q==="string")q.q=q.q.replace(/^Factorise[^:]*:\s*/,txt+" : ");return q;};
add11("factor",1,[dit(old("factor",1,["nombre"]),"Factorise en mettant le facteur commun en évidence"),dit(old("factor",1,["lettre"]),"Factorise en mettant le plus grand facteur commun en évidence"),
dit(old("factor",1,["diffcarres"]),"Factorise avec l'identité "+M("a^2 - b^2 = (a - b)(a + b)")),dit(old("factor",1,["carre"]),"Factorise ce carré parfait (de la forme "+M("(a + b)^2")+" ou "+M("(a - b)^2")+")")]);
add11("factor",2,[old("factor",2,["parenthese"]),old("factor",2,["trinome-pos","trinome"]),old("factor",2,["diffcarres2","diffcarres-inv"]),old("factor",2,["erreur-mise"]),old("factor",1,["erreur-id"]),
old("factor",1,["maximal1"]),old("factor",3,["trinome-complete"]),old("factor",2,["methode"]),old("factor",2,["lettre2","carre2"]),old("factor",3,["erreur"]),old("factor",3,["binome-identite"])]);


const facAireL=()=>{let b,c;do{b=R.int(3,9);c=R.int(1,b-1);}while((b-c)%2===0);const F1=lin(2,b-c),F2=lin(2,b+c),e="("+plain(F1)+")*("+plain(F2)+")";
return Qx("Dans un carré de côté "+M("(2x + "+b+")")+" cm, on découpe un carré de "+M(c)+" cm de côté dans un coin. Écris l'aire de la figure restante sous la forme d'un produit de deux facteurs du premier degré.",e,
"Aire restante : "+M("(2x + "+b+")^2 - "+c+"^2")+", une différence de deux carrés : "+M("(2x + "+b+" - "+c+")(2x + "+b+" + "+c+") = ("+tex(F1)+")("+tex(F2)+")")+" (cm²).",
{form:"product",minFactors:2,canon:e,ctx:"aire-l",guide:[GX("Plan : aire du grand carré moins aire du petit, puis factoriser. Écris l'aire restante (sans développer) :","(2*x+"+b+")^2-"+c*c,M("(2x + "+b+")^2 - "+c*c)+"."),
GS("C'est "+M("A^2 - B^2")+" avec "+M("A = 2x + "+b)+" : que vaut "+M("B")+" ?",c,M(c*c+" = "+c+"^2")+", donc "+M("B = "+c)+"."),GX("La forme factorisée (facteurs réduits) :",e,M("("+tex(F1)+")("+tex(F2)+")")+".","product")],
traps:[TX("(2*x+"+b+"-"+c*c+")*(2*x+"+b+"+"+c*c+")",M(c*c)+" est le carré de "+M(c)+" : dans "+M("A^2 - B^2")+", "+M("B = "+c)+"."),TX("(2*x+"+(b-c)+")^2",M("A^2 - B^2 = (A - B)(A + B)")+" : les deux facteurs sont différents.")]});};
const facRectPer=()=>{let p,q;do{p=R.int(1,6);q=R.int(1,7);}while(p===q);const k=pk([1,2,3]),A=mulP(mulP([[k,{}]],lin(1,p)),lin(1,q)),P=lin(2+2*k,2*p+2*k*q),Lg=mulP([[k,{}]],lin(1,q));
return Qx("Un rectangle a pour aire "+M(tex(A))+" (en cm²) et pour largeur "+M("(x + "+p+")")+" cm. Exprime son périmètre en fonction de "+M("x")+", réduit.",P,
"On factorise l'aire"+(k>1?" ("+M(k)+" en évidence, puis le trinôme)":"")+" : "+M(tex(A)+" = "+(k>1?k:"")+"(x + "+p+")(x + "+q+")")+". La longueur est donc "+M(tex(Lg))+" cm. Périmètre : "+M("2(x + "+p+") + 2("+tex(Lg)+") = "+tex(P))+" (cm).",
{...red,ctx:"rect-perimetre",guide:[GX("Plan : factoriser l'aire pour faire apparaître la largeur ; l'autre facteur est la longueur. Factorise l'aire :",k+"*(x+"+p+")*(x+"+q+")",M((k>1?k:"")+"(x + "+p+")(x + "+q+")")+".","product"),
GX("Longueur du rectangle (en cm) ?",Lg,M(tex(Lg))+" cm.","reduced"),GX("Périmètre, réduit :",P,M("2(x + "+p+") + 2("+tex(Lg)+") = "+tex(P))+".","reduced")],
traps:[TX(lin(4,2*p+2*q),k>1?"Le facteur "+M(k)+" fait partie de la longueur : "+M(tex(Lg))+".":"Vérifie la factorisation en développant."),TX(lin(1+k,p+k*q),"Le périmètre compte chaque côté deux fois : 2 · (largeur + longueur)."),TX(lin(1,q),"C'est l'autre facteur ; on demande le périmètre.")]});};
const facPreuve=()=>{let a,b;do{a=R.int(2,9);b=R.int(1,9);}while(a===b||(a-b)%2);const m=2*(a+b),h=(a-b)/ 2,F=lin(1,h,"n");
return Qx("Montre que "+M("(n + "+a+")^2 - (n - "+b+")^2")+" est un multiple de "+M(m)+" pour tout entier "+M("n")+" : écris cette expression sous la forme "+M(m+" \\cdot (\\ldots)")+". Que mets-tu dans la parenthèse ?",F,
M("A^2 - B^2 = (A - B)(A + B)")+" : "+M("[(n + "+a+") - (n - "+b+")][(n + "+a+") + (n - "+b+")] = "+(a+b)+"(2n "+(a-b<0?"- "+(b-a):"+ "+(a-b))+") = "+m+"("+tex(F)+")")+". Pour tout entier "+M("n")+", "+M(tex(F))+" est un entier : c'est un multiple de "+M(m)+".",
{...red,ctx:"preuve-multiple",guide:[GS("Plan : c'est une différence de deux carrés. Premier facteur, "+M("(n + "+a+") - (n - "+b+")")+" = ?",a+b,M(a+b)+" (les "+M("n")+" s'éliminent ; attention au « − » devant la parenthèse)."),
GX("Second facteur, "+M("(n + "+a+") + (n - "+b+")")+" réduit ?",lin(2,a-b,"n"),M(tex(lin(2,a-b,"n")))+".","reduced"),GX("Mets "+M(2)+" en évidence dans le second facteur : "+M(m+" \\cdot (\\ldots)")+", la parenthèse ?",F,M(tex(F))+".","reduced")],
traps:[TX(lin(2,a-b,"n"),"Le facteur "+M(a+b)+" ne suffit pas : mets aussi "+M(2)+" en évidence dans "+M(tex(lin(2,a-b,"n")))+"."),TX(lin(1,(a+b)/ 2,"n"),"Attention au « − » devant "+M("(n - "+b+")")+" : "+M("-(n - "+b+") = -n + "+b)+".")]});};

add11("factor",3,[old("factor",3,["trinome-max"]),old("factor",3,["maximal-carre"]),old("factor",3,["cube"]),facPar,facAireL,facRectPer,facPreuve]);

add11("demoalg",1,[old("demoalg",1,["somme-consecutifs"]),old("demoalg",1,["multiples-somme"]),old("demoalg",1,["pair-carre"]),old("demoalg",2,["impairs-somme"]),old("demoalg",2,["impairs-trois"]),old("demoalg",3,["critere-11"])]);
add11("demoalg",2,[old("demoalg",1,["produit-pairs"]),old("demoalg",1,["impair-carre","produit-impairs"]),old("demoalg",2,["carre-b","carre-exemple"]),old("demoalg",3,["carre-produit"]),
old("demoalg",3,["prog-constant"]),old("demoalg",2,["carres-ecart"])]);






const valFrein=()=>{const v=10*R.int(4,12),d=(v/ 10)**2;
if(R.rand()<0.5)return Qn("Sur route sèche, la distance de freinage d'une voiture vaut environ "+M("d = \\left(\\frac{v}{10}\\right)^2")+" ("+M("d")+" en m, "+M("v")+" en km/h). Après un freinage, on mesure une distance de "+M(d)+" m. À quelle vitesse (en km/h) la voiture roulait-elle ?",v,
M("\\left(\\frac{v}{10}\\right)^2 = "+d)+", donc "+M("\\frac{v}{10} = "+v/ 10)+" (une vitesse est positive) et "+M("v = "+v)+" km/h. Contrôle : "+M("("+v+" \\div 10)^2 = "+d)+".",
{ctx:"frein-inverse",guide:[GS("Plan : on connaît "+M("d")+", on remonte la formule. Quel nombre positif, élevé au carré, donne "+M(d)+" ?",v/ 10,M((v/ 10)+"^2 = "+d)+", donc "+M("\\frac{v}{10} = "+v/ 10)+"."),GS("Donc "+M("v")+" = ? (km/h)",v,M(v/ 10+" \\cdot 10 = "+v)+".")],
traps:[{v:d*10,m:"On ne multiplie pas "+M(d)+" par 10 : d'abord, quel nombre au carré donne "+M(d)+" ?"},{v:v/ 10,m:"C'est "+M("\\frac{v}{10}")+" : la vitesse est 10 fois plus grande."},{v:d/ 10,m:"La formule élève "+M("\\frac{v}{10}")+" au carré : il faut défaire le carré."}]});
const k=pk([2,3]),v1=10*R.int(3,6),d1=(v1/ 10)**2,d2=(k*v1/ 10)**2;
return Qn("Sur route sèche, la distance de freinage vaut environ "+M("d = \\left(\\frac{v}{10}\\right)^2")+" ("+M("d")+" en m, "+M("v")+" en km/h). Une voiture roule "+(k===2?"deux":"trois")+" fois plus vite que l'autre. Par combien sa distance de freinage est-elle multipliée ?",k*k,
"Avec la vitesse "+M(k+"v")+" : "+M("\\left(\\frac{"+k+"v}{10}\\right)^2 = "+k*k+" \\cdot \\left(\\frac{v}{10}\\right)^2")+". La distance est multipliée par "+M(k*k)+". Exemple : "+v1+" km/h → "+d1+" m, "+k*v1+" km/h → "+d2+" m.",
{ctx:"frein-facteur",guide:[GS("Plan : essaie avec une vitesse. Distance pour "+M(v1)+" km/h ?",d1,M("("+v1+" \\div 10)^2 = "+d1)+" m."),GS("Distance pour "+M(k*v1)+" km/h ?",d2,M("("+k*v1+" \\div 10)^2 = "+d2)+" m."),GS("Par combien la distance est-elle multipliée ?",k*k,M(d2+" \\div "+d1+" = "+k*k)+" : c'est "+M(k+"^2")+", pour toutes les vitesses.")],
traps:[{v:k,m:"Essaie avec deux vitesses : la distance augmente plus vite que la vitesse, car la vitesse est au carré."},{v:2*k,m:"Le carré de "+k+" n'est pas "+M("2 \\cdot "+k)+"."}]});};
const valTrapeze=()=>{for(let t=0;t<60;t++){const B=R.int(6,14),b=R.int(2,B-2),h=R.int(3,8),A2=(B+b)*h;if(A2%2)continue;const A=A2/ 2;
if([B,h,A].includes(b))continue;
return Qn("L'aire d'un trapèze vaut "+M("A = \\frac{(B + b) \\cdot h}{2}")+", où "+M("B")+" et "+M("b")+" sont les deux bases et "+M("h")+" la hauteur. Un trapèze a une aire de "+M(A)+" cm², une grande base de "+M(B)+" cm et une hauteur de "+M(h)+" cm. Combien mesure sa petite base (en cm) ?",b,
M("\\frac{("+B+" + b) \\cdot "+h+"}{2} = "+A)+" : "+M("("+B+" + b) \\cdot "+h+" = "+A2)+", "+M(B+" + b = "+(B+b))+", "+M("b = "+b)+" cm. Contrôle : "+M("\\frac{"+(B+b)+" \\cdot "+h+"}{2} = "+A)+".",
{ctx:"trapeze-inverse",guide:[GS("Plan : on défait les opérations de la formule en partant de la fin. Que vaut "+M("(B + b) \\cdot h")+" ?",A2,M(A+" \\cdot 2 = "+A2)+"."),GS("Que vaut "+M("B + b")+" ?",B+b,M(A2+" \\div "+h+" = "+(B+b))+"."),GS("Petite base "+M("b")+" ? (cm)",b,M((B+b)+" - "+B+" = "+b)+" cm.")],
traps:[{v:B+b,m:"C'est la somme des deux bases : retire la grande base."},{v:A/ h-B,m:"On a divisé par 2 au lieu de multiplier : la formule DIVISE par 2, donc on remonte en multipliant."},{v:A-B,m:"Défais les opérations dans l'ordre inverse : d'abord le « ÷ 2 », puis le « · h », puis le « + b »."}]});}return null;};

const redPyramide=()=>{const a=R.int(1,9),b=R.int(1,9),c=R.int(1,9),p=R.int(2,3);const L=lin(2+2*p,a-2*b+c);if(L.length<2)return null;
const M1=lin(1+p,a-b),M2=lin(p+1,c-b);

const box=(x,y,t,hi)=>"<rect x=\""+x+"\" y=\""+y+"\" width=\"88\" height=\"34\" class=\""+(hi?"f-fill2":"f-shape2")+"\"/><text x=\""+(x+44)+"\" y=\""+(y+23)+"\" class=\""+(hi?"f-accent f-txt":"f-txt")+"\" text-anchor=\"middle\" font-size=\"15\">"+t+"</text>";
const fig="<svg class=\"fig\" viewBox=\"0 0 300 124\" role=\"img\" aria-label=\"pyramide de nombres\" xmlns=\"http://www.w3.org/2000/svg\">"+box(18,84,"x + "+a)+box(106,84,p+"x \u2212 "+b)+box(194,84,"x + "+c)+box(62,46,"")+box(150,46,"")+box(106,8,"?",1)+"</svg>";
return Qx("Dans cette pyramide de nombres, chaque case est la somme des deux cases sur lesquelles elle repose. La rangée du bas contient, de gauche à droite, "+M("x + "+a)+", "+M(p+"x - "+b)+" et "+M("x + "+c)+". Écris l'expression de la case du sommet, réduite.",L,
"Rangée du milieu : "+M("(x + "+a+") + ("+p+"x - "+b+") = "+tex(M1))+" et "+M("("+p+"x - "+b+") + (x + "+c+") = "+tex(M2))+". Sommet : "+M("("+tex(M1)+") + ("+tex(M2)+") = "+tex(L))+". La case du milieu du bas compte deux fois.",
{...red,ctx:"pyramide",fig,guide:[GX("Plan : on remplit d'abord la rangée du milieu. Case de gauche, réduite :",M1,M(tex(M1))+".","reduced"),GX("Case de droite, réduite :",M2,M(tex(M2))+".","reduced"),GX("Sommet = somme des deux cases du milieu, réduite :",L,M(tex(L))+".","reduced")],
traps:[TX(lin(2+p,a-b+c),"Le sommet repose sur la rangée du MILIEU, pas sur celle du bas : la case centrale du bas compte deux fois."),TX(lin(2+2*p,a+2*b+c),"Le terme "+M("-"+b)+" garde son signe : "+M("-"+b+" - "+b+" = -"+2*b)+".")]});};
const redIsocele=()=>{for(let t=0;t<60;t++){const s=R.int(2,5),r=R.int(2,9),b=R.int(1,4),c=R.int(1,6);if(2*r-c<=0&&false)continue;
const P=lin(2*s+b,2*r-c),base=lin(b,-c),S=lin(s,r);if(P.length<2||2*r-c===0)continue;
return Qx("Le périmètre d'un triangle isocèle mesure "+M("("+tex(P)+")")+" cm et sa base "+M("("+tex(base)+")")+" cm. Exprime la longueur de chacun des deux autres côtés, réduite.",S,
"Les deux côtés égaux mesurent ensemble "+M("("+tex(P)+") - ("+tex(base)+") = "+tex(lin(2*s,2*r))+"")+" ; chacun mesure la moitié : "+M(tex(S))+" cm.",
{...red,ctx:"isocele",guide:[GX("Plan : périmètre − base = les deux côtés égaux ensemble. Écris cette longueur, réduite :",lin(2*s,2*r),M("("+tex(P)+") - ("+tex(base)+") = "+tex(lin(2*s,2*r)))+".","reduced"),GX("Un seul de ces côtés, réduit :",S,M(tex(S))+" cm.","reduced")],
traps:[TX(lin(2*s,2*r),"C'est la longueur des DEUX côtés égaux ensemble : partage en deux."),TX(lin(s,r-c),"Le « − » devant la base change aussi le signe de "+M("-"+c)+" : "+M("-(-"+c+") = +"+c)+"."),TX(lin(s,2*r),"Partage TOUTE l'expression en deux : le nombre aussi.")]});}return null;};

const parBenef=()=>{const p=R.int(5,9),a=R.int(2,3),f=R.int(15,40),r=R.int(2,9),K=p-a-1,L=lin(K,r-f);
return Qx("Une classe vend "+M("x")+" gâteaux à "+p+" CHF pièce. Les ingrédients ont coûté "+M("("+a+"x + "+f+")")+" CHF et les emballages "+M("(x - "+r+")")+" CHF (avec un rabais de "+r+" CHF). Exprime le bénéfice de la classe (en CHF), réduit.",L,
"Bénéfice = recette − dépenses : "+M(p+"x - ("+a+"x + "+f+") - (x - "+r+") = "+p+"x - "+a+"x - "+f+" - x + "+r+" = "+tex(L))+" (CHF).",
{...red,ctx:"benefice",guide:[GX("Plan : bénéfice = recette − dépenses. Écris-le avec les parenthèses (sans réduire) :",p+"*x-("+a+"*x+"+f+")-(x-"+r+")",M(p+"x - ("+a+"x + "+f+") - (x - "+r+")")+"."),GX("Supprime les parenthèses (chaque « − » change tous les signes) et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(lin(K,-r-f),"Le « − » devant "+M("(x - "+r+")")+" change aussi le signe de "+M("-"+r)+" : "+M("+"+r)+"."),TX(lin(p-a+1,r-f),"Le « − » devant "+M("(x - "+r+")")+" change le signe de "+M("x")+" : "+M("-x")+"."),TX(lin(p+a+1,f-r),"Les dépenses se SOUSTRAIENT de la recette.")]});};
const parEcart=()=>{for(let t=0;t<60;t++){const a=R.int(3,5),d=R.int(1,a-1),b=R.int(1,9),c=R.int(1,9),e=R.int(1,9),g=R.int(1,5);
const PA=lin(2*(a+1),2*(b+c)),PB=lin(2*(d+1),2*(e-g)),D=addP(PA,neg(PB));if(D.length<2||e===g)continue;
return Qx("Le rectangle A mesure "+M("("+a+"x + "+b+")")+" cm sur "+M("(x + "+c+")")+" cm ; le rectangle B mesure "+M("("+d+"x + "+e+")")+" cm sur "+M("(x - "+g+")")+" cm. De combien le périmètre de A dépasse-t-il celui de B ? Écris l'écart (en cm), réduit.",D,
"Périmètre de A : "+M("2("+a+"x + "+b+") + 2(x + "+c+") = "+tex(PA))+" ; de B : "+M("2("+d+"x + "+e+") + 2(x - "+g+") = "+tex(PB))+". Écart : "+M("("+tex(PA)+") - ("+tex(PB)+") = "+tex(D))+" (cm).",
{...red,ctx:"ecart-perim",guide:[GX("Plan : les deux périmètres, puis leur différence. Périmètre de A, réduit :",PA,M(tex(PA))+".","reduced"),GX("Périmètre de B, réduit :",PB,M(tex(PB))+".","reduced"),GX("Écart : périmètre de A − (périmètre de B), réduit :",D,M(tex(D))+".","reduced")],
traps:[TX(addP(PA,neg(X1(2*(d+1))),[[2*(e-g),{}]]),"Le périmètre de B est soustrait EN ENTIER : mets-le entre parenthèses, son nombre change aussi de signe."),TX(addP(lin(a+1,b+c),neg(lin(d+1,e-g))),"Le périmètre compte chaque côté deux fois : 2 · (longueur + largeur).")]});}return null;};

const distAllees=()=>{const a=R.int(3,9),b=R.int(2,8);if(a===b)return null;const L=mulP(lin(1,a-1),lin(1,b-1));
return Qx("Un jardin rectangulaire mesure "+M("(x + "+a+")")+" m sur "+M("(x + "+b+")")+" m. Deux allées de 1 m de large le traversent, l'une parallèle à la longueur, l'autre parallèle à la largeur. Exprime l'aire du jardin sans les allées (en m²), réduite.",L,
"On pousse les allées contre les bords : il reste un rectangle de "+M("(x + "+(a-1)+")")+" m sur "+M("(x + "+(b-1)+")")+" m. Aire : "+M("(x + "+(a-1)+")(x + "+(b-1)+") = "+tex(L))+" (m²).",
{...red,ctx:"allees",guide:[GX("Plan : on pousse les deux allées contre les bords ; il reste un rectangle. Le côté de "+M("(x + "+a+")")+" m perd la largeur d'une allée : il mesure (en m) ?",lin(1,a-1),M("x + "+a+" - 1 = x + "+(a-1))+"."),GX("Et l'autre côté, de "+M("(x + "+b+")")+" m (en m) ?",lin(1,b-1),M("x + "+b+" - 1 = x + "+(b-1))+"."),GX("Aire de ce rectangle, développée et réduite :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(mulP(lin(1,a),lin(1,b)),neg(lin(1,a)),neg(lin(1,b))),"Le petit carré où les deux allées se croisent a été retiré deux fois : il faut le rajouter une fois."),TX(mulP(lin(1,a-2),lin(1,b-2)),"Chaque allée fait 1 m de large : elle retire 1 m à UNE seule dimension.")]});};
const distBoite=()=>{const c=pk([2,3]),p=R.int(1,8);if(p===2*c)return null;const Lg=lin(1,p-2*c),lg=lin(1,-2*c),V=mulP([[c,{}]],mulP(Lg,lg));
return Qx("Dans une plaque rectangulaire de "+M("(x + "+p+")")+" cm sur "+M("x")+" cm, on découpe aux quatre coins un carré de "+c+" cm de côté, puis on replie les bords pour former une boîte sans couvercle. Exprime le volume de la boîte (en cm³), développé et réduit.",V,
"La boîte a pour hauteur "+c+" cm ; on retire "+c+" cm à chaque bout : longueur "+M("x + "+p+" - "+2*c+" = "+tex(Lg))+", largeur "+M("x - "+2*c)+". Volume : "+M(c+"("+tex(Lg)+")(x - "+2*c+") = "+tex(V))+" (cm³).",
{...red,ctx:"boite",guide:[GX("Plan : les trois dimensions de la boîte, puis leur produit. La hauteur vaut "+c+" cm ; longueur du fond (on retire un carré à chaque bout) ?",Lg,M("x + "+p+" - 2 \\cdot "+c+" = "+tex(Lg))+"."),GX("Largeur du fond ?",lg,M("x - "+2*c)+"."),GX("Volume = hauteur · longueur · largeur, développé et réduit :",V,M(tex(V))+".","reduced")],
traps:[TX(mulP([[c,{}]],mulP(lin(1,p-c),lin(1,-c))),"On découpe un carré à CHAQUE bout : chaque dimension perd "+M("2 \\cdot "+c)+" cm."),TX(mulP(Lg,lg),"C'est l'aire du fond : multiplie encore par la hauteur, "+c+" cm.")]});};

const idAgrandiInv=()=>{const a=R.int(2,6),x=R.int(3,15),A=2*a*x+a*a;if([a,A].includes(x))return null;
return Qn("On allonge de "+a+" cm chaque côté d'un carré : son aire augmente de "+A+" cm². Combien mesurait le côté du carré de départ (en cm) ?",x,
"Avec un côté de "+M("x")+" cm : "+M("(x + "+a+")^2 - x^2 = "+2*a+"x + "+a*a)+". Donc "+M(2*a+"x + "+a*a+" = "+A)+", "+M(2*a+"x = "+(A-a*a))+" et "+M("x = "+x)+" cm. Contrôle : "+M((x+a)+"^2 - "+x+"^2 = "+((x+a)**2-x*x))+".",
{ctx:"agrandi-inverse",guide:[GX("Plan : on note "+M("x")+" le côté de départ et on écrit l'augmentation d'aire avec "+M("x")+", réduite :",lin(2*a,a*a),M("(x + "+a+")^2 - x^2 = "+2*a+"x + "+a*a)+".","reduced"),GS("Elle vaut "+A+" : que vaut "+M(2*a+"x")+" ?",A-a*a,M(A+" - "+a*a+" = "+(A-a*a))+"."),GS("Côté de départ "+M("x")+" ? (cm)",x,M((A-a*a)+" \\div "+2*a+" = "+x)+" cm.")],
traps:[{v:A/(2*a),m:"L'augmentation contient aussi le petit carré du coin, "+M(a+"^2 = "+a*a)+" cm² : retire-le d'abord."},{v:(A-a*a)/ a,m:"Tu as compté une seule bande : regarde le long de chaque côté du carré."}]});};
const idAstuce=()=>{const d=R.int(2,9)+(R.rand()<0.5?10:20),S=pk([100,100,1000]),h=S/ 2,A=h+d,B=h-d,v=2*d*S;
return Qn("Sans calculatrice, calcule "+M(A+"^2 - "+B+"^2")+".",v,
"C'est une différence de deux carrés : "+M(A+"^2 - "+B+"^2 = ("+A+" - "+B+")("+A+" + "+B+") = "+2*d+" \\cdot "+S+" = "+v)+".",
{ctx:"astuce-diff",guide:[GS("Plan : reconnaître une identité. "+M("a^2 - b^2 = (a - b)(a + b)")+" : que vaut "+M(A+" + "+B)+" ?",S,M(S)+" : un nombre rond, le calcul devient facile."),GS("Et "+M(A+" - "+B)+" ?",2*d,M(2*d)+"."),GS("Résultat ?",v,M(2*d+" \\cdot "+S+" = "+v)+".")],
traps:[{v:(2*d)**2,m:M("a^2 - b^2")+" n'est pas "+M("(a - b)^2")+" : c'est "+M("(a - b)(a + b)")+"."},{v:2*d*S/ 2,m:"Erreur dans la différence "+M(A+" - "+B)+" : refais-la."}]});};
const idCarreRect=()=>{const a=R.int(2,9),L=[[a*a,{}]];
return Qx("On transforme un carré de côté "+M("x")+" cm en rectangle : un côté est allongé de "+a+" cm, l'autre est raccourci de "+a+" cm. L'aire a-t-elle changé ? Écris la différence « aire du carré − aire du rectangle » (en cm²), réduite.",L,
"Rectangle : "+M("(x + "+a+")(x - "+a+") = x^2 - "+a*a)+" (3e identité). Différence : "+M("x^2 - (x^2 - "+a*a+") = "+a*a)+" cm² : l'aire diminue toujours de "+M(a*a)+" cm², quel que soit "+M("x")+".",
{...red,ctx:"carre-rect",guide:[GX("Plan : aire du rectangle, puis différence. Aire du rectangle, développée :",norm([[1,{x:2}],[-a*a,{}]]),M("(x + "+a+")(x - "+a+") = x^2 - "+a*a)+".","reduced"),GX("Aire du carré − aire du rectangle, réduite :",L,M("x^2 - (x^2 - "+a*a+") = "+a*a)+".","reduced")],
traps:[TX("0","Le rectangle n'a pas la même aire : développe "+M("(x + "+a+")(x - "+a+")")+"."),TX(String(-a*a),"Tu as soustrait dans le mauvais sens : on demande aire du carré MOINS aire du rectangle."),TX(String(2*a),"Tu as pris un double produit : dans "+M("(x + "+a+")(x - "+a+")")+", les termes en "+M("x")+" s'annulent ; développe-le.")]});};
add11("valnum",3,[valK,valImages,valFrein,valTrapeze]);
add11("reduire",3,[redTrou,redPerim,redPyramide,redIsocele]);
add11("parenth",3,[parTrou,parPerim,parBenef,parEcart]);
add11("distrib",3,[distCadre,distProg,distAllees,distBoite]);
add11("idrem",3,[idAgrandi,idAgrandiInv,idAstuce,idCarreRect]);
if(typeof TECH!=="undefined"&&TECH.distrib)TECH.distrib[2][1].push("allees","boite");
}
})();

