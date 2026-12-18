












(function(){
if(typeof NOTIONS==="undefined"||typeof GEN==="undefined"||typeof TRX==="undefined")return;
const{pk,nz,QN,QX,GR,GX,TR,TX,P,reg,W,toi}=TRX;
const shuf=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const NOMS=["Lina","Noé","Inès","Yanis","Mia","Sam","Léo","Zoé","Elio","Maé"];

const QC=(q,opts,sol,o)=>{
const ord=shuf(opts.map((_,i)=>i)),k=ord.indexOf(0)+1;
const list=ord.map((i,j)=>"<br><b>"+(j+1)+")</b>&nbsp; "+opts[i][0]).join("");
const traps=ord.map((i,j)=>(i?TR(j+1,opts[i][1]):null)).filter(Boolean);

const quoi=o.quoi||"la bonne proposition",oo=Object.assign({},o);delete oo.quoi;
const guide=(o.guide||[]).concat([GR("Numéro de "+quoi+" ?",k,"La proposition "+k+" : "+opts[0][0]+(/[.!?…]\s*$/.test(String(opts[0][0]).replace(/<[^>]+>/g,""))?"":"."))]);
const x=QN(q+list+"<br>Tape le numéro de "+quoi+".",k,sol+" C'est la proposition "+k+".",Object.assign(oo,{guide,traps}));
x.choix=opts.length;x.shownOk=true;
return x;
};
const F=(t)=>"\\("+t+"\\)";
const red=(q)=>{if(q)q.spec.form="reduced";return q;};

const lits=(L)=>L.filter(([,e])=>e).sort((a,b)=>a[0].localeCompare(b[0]));
const lT=(L)=>lits(L).map(([v,e])=>v+(e>1?"^{"+e+"}":"")).join("");
const mT=(c,L)=>(c===-1?"-":c===1?"":dec(c))+lT(L);
const mP=(c,L)=>(c===1?[]:[String(c)]).concat(lits(L).map(([v,e])=>v+(e>1?"^"+e:""))).join("*");
const fac=(f)=>(typeof f==="number"?(f<0?"("+dec(f)+")":dec(f)):f);
const prodT=(L)=>L.map(fac).join(" \\cdot ");
const sg=(c)=>(c<0?" - "+-c:" + "+c);
const mono=(c,v)=>(c===1?v:c===-1?"-"+v:c+v);


const EC={
1:[
()=>{const v=pk(["x","a","y","n"]),w=pk(["b","z","c"]),c1=R.int(2,5),c2=nz(-5,5),k=R.int(2,3),useW=R.rand()<0.6;
if(Math.abs(c2)<2)return null;
const c=c1*c2,L=[[v,k]].concat(useW?[[w,1]]:[]),f=shuf([c1,c2].concat(Array(k).fill(v),useW?[w]:[]));
return red(QX("Écris le plus simplement possible, sans signe de multiplication : "+F(prodT(f))+".",mP(c,L),
"On multiplie les nombres : "+F(fac(c1)+" \\cdot "+fac(c2)+" = "+c)+" ; la lettre "+F(v)+" apparaît "+k+" fois : "+F(v+"^{"+k+"}")+". Résultat : "+F(mT(c,L))+" (le nombre devant, puis les lettres dans l'ordre alphabétique).",
{ctx:"ecrire-court",guide:[GR("Produit des nombres "+F(fac(c1)+" \\cdot "+fac(c2))+" ?",c,F(c)+"."),GR("Combien de fois la lettre "+F(v)+" apparaît-elle ?",k,k+" fois : "+F(v+"^{"+k+"}")+"."),GX("Écris le monôme :",mP(c,L),F(mT(c,L))+".")],
traps:[TX(mP(c,[[v,1]].concat(useW?[[w,1]]:[])),F(v+" \\cdot "+v)+" = "+F(v+"^2")+" : un produit de lettres égales s'écrit avec un exposant."),TX(mP(c*k,[[v,1]].concat(useW?[[w,1]]:[])),F(v+" \\cdot "+v+(k===3?" \\cdot "+v:""))+" = "+F(v+"^{"+k+"}")+", pas "+F(k+v)+" : on multiplie, on n'additionne pas."),TX(mP(-c,L),"Tu t'es trompé de signe : compte les facteurs négatifs du produit."),TX(mP(c1+c2,L),"On multiplie les nombres entre eux, on ne les additionne pas.")]}));},
()=>{const[v,w]=pk([["a","b"],["x","y"],["m","n"]]),p=R.int(2,3),q=R.int(1,3),c=pk([2,3,4,5,6,7,-2,-3,-4,-5]),extra=R.rand()<0.5;
const ev=p+1,ew=q+(extra?1:0),D=ev+ew;
if([Math.abs(c),p,q].includes(D))return null;
const f=shuf([c,v+"^{"+p+"}",q>1?w+"^{"+q+"}":w,v].concat(extra?[w]:[]));
return QN("Quel est le degré du monôme "+F(prodT(f))+" ?",D,
"Écrit de façon conventionnelle, ce monôme est "+F(mT(c,[[v,ev],[w,ew]]))+". Son degré est la somme des exposants des lettres : "+F(ev+" + "+ew+" = "+D)+" (le coefficient ne compte pas).",
{ctx:"degre",guide:[GR("Exposant de "+F(v)+" dans le monôme écrit simplement ? ("+F(v)+" seul = "+F(v+"^1")+")",ev,F(v+"^{"+p+"} \\cdot "+v+" = "+v+"^{"+ev+"}")+"."),GR("Exposant de "+F(w)+" ?",ew,F(w+"^{"+ew+"}")+"."),GR("Degré (somme des exposants) ?",D,F(ev+" + "+ew+" = "+D)+".")],
traps:[TR(p+q,"Une lettre écrite sans exposant compte pour 1 : "+F(v+" = "+v+"^1")+"."),TR(2,"Le degré n'est pas le nombre de lettres : c'est la somme de leurs exposants."),TR(D+Math.abs(c),"Le coefficient ne compte pas dans le degré.")]});},
()=>{const[A,B,C]=pk([["a","b","c"],["x","y","z"],["d","h","j"]]),c=pk([-0.3,0.5,-1.5,2.5,-0.7,1.2,-4,6]),e=R.int(2,3);
const L=[[A,e],[B,1],[C,1]],f=shuf([c].concat(Array(e).fill(A),[C,B]));
return QX("Quelle est la partie littérale du monôme "+F(prodT(f))+" ? (Écris seulement les lettres.)",mP(1,L),
"Écrit de façon conventionnelle : "+F(mT(c,L))+". Le coefficient est "+F(dec(c))+" ; la partie littérale est "+F(lT(L))+".",
{ctx:"partie-litterale",guide:[GR("Combien de fois "+F(A)+" apparaît-il ?",e,e+" fois : "+F(A+"^{"+e+"}")+"."),GX("Partie littérale :",mP(1,L),F(lT(L))+".")],
traps:[TX(A+"*"+B+"*"+C,F(A)+" apparaît "+e+" fois : "+F(A+"^{"+e+"}")+"."),TX(mP(c,L),"La partie littérale, ce sont les lettres seulement ; "+F(dec(c))+" est le coefficient."),TX(e+"*"+A+"*"+B+"*"+C,F(A+" \\cdot "+A)+" = "+F(A+"^2")+", pas "+F("2"+A)+".")]});},
()=>{const v=pk(["x","a","y"]),a=R.int(2,5),b=R.int(2,5);if(a===b)return null;
const T=pk([
["(-"+v+") \\cdot (-"+v+") \\cdot (-"+v+")","-"+v+"^3",[[v+"^3","Trois facteurs négatifs : le produit est négatif."],["-3"+v,F(v+" \\cdot "+v+" \\cdot "+v)+" = "+F(v+"^3")+" : on multiplie, on n'additionne pas."],["-3"+v+"^3","Il n'y a pas de coefficient 3 : l'exposant 3 compte déjà les facteurs."]],"cube-moins"],
[v+" \\cdot "+v+" + "+v+" \\cdot "+v+" + "+v+" \\cdot "+v,"3"+v+"^2",[[v+"^6","On additionne trois fois "+F(v+"^2")+" : "+F("3"+v+"^2")+". L'exposant ne change pas quand on additionne."],["3"+v,F(v+" \\cdot "+v+" = "+v+"^2")+", pas "+F(v)+"."],["6"+v,F(v+" \\cdot "+v+" = "+v+"^2")+", pas "+F("2"+v)+"."]],"somme-carres"],
[a+v+" \\cdot "+b+v,a*b+v+"^2",[[a*b+v,F(v+" \\cdot "+v+" = "+v+"^2")+"."],[(a+b)+v+"^2","Tu as additionné les coefficients : dans un produit, on les multiplie."],["("+a*b+v+")^2","Le carré ne porte que sur "+F(v)+" : "+F("("+a*b+v+")^2 = "+a*a*b*b+v+"^2")+"."]],"produit-court"],
["(-"+(a+1)+v+")^2",(a+1)**2+v+"^2",[["-"+(a+1)**2+v+"^2","Un carré est positif : "+F("(-"+(a+1)+")^2 = "+(a+1)**2)+"."],["-"+(a+1)+v+"^2","Le carré porte sur toute la parenthèse, "+F("-"+(a+1))+" compris."],[2*(a+1)+v+"^2",F("(-"+(a+1)+")^2 = (-"+(a+1)+") \\cdot (-"+(a+1)+") = "+(a+1)**2)+", pas "+F(2*(a+1))+"."]],"carre-paren"],
]);
return QC("Laquelle de ces écritures est égale à "+F(T[0])+" ?",[[F(T[1]),""]].concat(T[2].map(([e,m])=>[F(e),m])),
"Conventions : un produit de facteurs égaux s'écrit avec un exposant, le coefficient se place devant : "+F(T[0]+" = "+T[1])+".",{ctx:"choix-ecriture"});},
],
2:[
()=>{const[v,w]=pk([["a","b"],["x","y"],["m","n"]]),c1=nz(-5,5),c2=nz(-5,5),p=R.int(1,2),q=R.int(2,3),r=R.int(1,2);
if(Math.abs(c1)<2||Math.abs(c2)<2)return null;
const c=c1*c2,ev=p+1,ew=q+r,L=[[v,ev],[w,ew]];
const f=shuf([c1,c2,p>1?v+"^{"+p+"}":v,v,w+"^{"+q+"}",r>1?w+"^{"+r+"}":w]);
return red(QX("Écris le plus simplement possible : "+F(prodT(f))+".",mP(c,L),
"Nombres : "+F(fac(c1)+" \\cdot "+fac(c2)+" = "+c)+". Lettres : on additionne les exposants de chaque lettre, "+F(v+"^{"+ev+"}")+" et "+F(w+"^{"+ew+"}")+". Résultat : "+F(mT(c,L))+".",
{ctx:"ecrire-long",guide:[GR("Coefficient (produit des nombres, avec son signe) ?",c,F(c)+"."),GR("Exposant de "+F(v)+" ?",ev,F(p+" + 1 = "+ev)+"."),GR("Exposant de "+F(w)+" ?",ew,F(q+" + "+r+" = "+ew)+"."),GX("Écris le monôme :",mP(c,L),F(mT(c,L))+".")],
traps:[TX(mP(c,[[v,ev],[w,q*r]]),"Pour un produit, on additionne les exposants de "+F(w)+" : "+F(q+" + "+r+" = "+ew)+"."),TX(mP(-c,L),"Tu t'es trompé de signe : compte les facteurs négatifs du produit."),TX(mP(c,[[v,p],[w,ew]]),F(v)+" écrit seul vaut "+F(v+"^1")+" : il faut l'ajouter à l'exposant de "+F(v)+".")]}));},
()=>{const[A,B,C]=pk([["a","b","c"],["d","h","j"],["x","y","z"]]),L=[[A,R.int(1,2)],[B,R.int(2,4)],[C,R.int(2,3)]],c0=nz(-9,9),op=R.rand()<0.4,c1=op?-c0:nz(-9,9);
if(Math.abs(c0)<2||Math.abs(c1)<2||c1===c0)return null;
const Lf=L.map(([v,e],i)=>[v,i===1?e+1:e]);
return QX("Écris le monôme semblable à "+F(mT(c0,L))+(op?" dont le coefficient est l'opposé du sien.":" dont le coefficient est "+F(c1)+"."),mP(c1,L),
"Deux monômes semblables ont la même partie littérale ("+F(lT(L))+") ; seul le coefficient change : "+F(mT(c1,L))+".",
{ctx:op?"semblable-oppose":"semblable",guide:[GX("Partie littérale de "+F(mT(c0,L))+" (les lettres seulement) :",mP(1,L),F(lT(L))+"."),GX("Écris le monôme avec le coefficient "+F(c1)+" :",mP(c1,L),F(mT(c1,L))+".")],
traps:[TX(mP(c0*c1,L),"Semblable : on garde la partie littérale et on remplace le coefficient, on ne multiplie pas."),TX(mP(c1,Lf),"La partie littérale doit être exactement la même : mêmes lettres, mêmes exposants."),TX(mP(-c1,L),"Attention au signe du coefficient.")]});},
()=>{const v=pk(["x","a","y"]),t=-R.int(2,4),c=R.int(2,4),k=pk(["mc2","c3","pc2","mix"]);
const T={mc2:["-"+c+v+"^2",-c*t*t,[[(c*t)**2,"Tu as élevé tout le produit au carré : le carré ne porte que sur "+F(v)+"."],[c*t*t,"Tu as perdu le signe − devant "+F(c+v+"^2")+" : il reste après le calcul du carré."],[-((c*t)**2),"Seul "+F(v)+" est au carré, pas "+F(c+v)+"."]],["Carré de "+F("("+t+")")+" ?",t*t]],
c3:[c+v+"^3",c*t**3,[[-c*t**3,"Tu t'es trompé de signe : un nombre négatif au cube reste négatif."],[(c*t)**3,"Le cube ne porte que sur "+F(v)+"."],[c*3*t,F(v+"^3 = "+v+" \\cdot "+v+" \\cdot "+v)+", pas "+F("3"+v)+"."]],["Cube de "+F("("+t+")")+" ?",t**3]],
pc2:["(-"+c+v+")^2",(c*t)**2,[[-c*t*t,"Le carré porte sur toute la parenthèse."],[-((c*t)**2),"Un carré n'est jamais négatif."],[c*c*t,"Le carré porte aussi sur "+F(v)+"."]],["Valeur de "+F("-"+c+v)+" ?",-c*t]],
mix:["-"+v+"^2 + "+c+v,-t*t+c*t,[[t*t+c*t,"Tu as élevé le signe − au carré : "+F("-"+v+"^2 = -("+v+"^2)")+", on prend l'opposé du carré."],[-t*t-c*t,"Tu t'es trompé de signe sur "+F(c+v)+" : remplace "+F(v)+" avec son signe."],[2*t+c*t,F(v+"^2 = "+v+" \\cdot "+v)+", pas "+F("2"+v)+"."]],["Valeur de "+F("-"+v+"^2")+" ?",-t*t]]}[k];
if(Math.abs(T[1])<2)return null;

const CAL={mc2:"-"+c+" \\cdot ("+t+")^2 = -"+c+" \\cdot "+t*t+" = "+T[1],c3:c+" \\cdot ("+t+")^3 = "+c+" \\cdot ("+t**3+") = "+T[1],
pc2:"(-"+c+" \\cdot ("+t+"))^2 = "+(-c*t)+"^2 = "+T[1],mix:"-("+t+")^2 + "+c+" \\cdot ("+t+") = -"+t*t+" "+(c*t<0?"- "+-c*t:"+ "+c*t)+" = "+T[1]}[k];
return QN("Calcule "+F(T[0])+" pour "+F(v+" = "+t)+".",T[1],
"On remplace "+F(v)+" par "+F("("+t+")")+" ; l'exposant ne porte que sur ce qui le précède immédiatement : "+F(CAL)+".",
{ctx:"lire-"+k,guide:[GR(T[3][0],T[3][1],F(T[3][1])+"."),GR("Valeur de l'expression ?",T[1],F(CAL)+".")],traps:T[2].map(([x,m])=>TR(x,m))});},
()=>{const a=R.int(2,6),b=R.int(2,6),m=R.int(2,4),n=R.int(2,3);if(a===b)return null;
const VR=[["x \\cdot y \\cdot x = x^2y","deux \\(x\\) : \\(x^2y\\)."],[a+"x \\cdot "+b+"x = "+a*b+"x^2","coefficients multipliés, \\(x \\cdot x = x^2\\)."],["-1 \\cdot a \\cdot b = -ab","le coefficient −1 s'écrit seulement « − »."],["(-x)^2 = x^2","\\((-x)(-x) = x^2\\)."],["x^{"+m+"} \\cdot x^{"+n+"} = x^{"+(m+n)+"}","on additionne les exposants."],[a+"x^2 + "+b+"x^2 = "+(a+b)+"x^2","termes semblables : on additionne les coefficients."]];
const FX=[[a+"x \\cdot "+b+"x = "+a*b+"x",F("x \\cdot x = x^2")+" : "+F(a+"x \\cdot "+b+"x = "+a*b+"x^2")+"."],["x + x = x^2",F("x + x = 2x")+" ; c'est "+F("x \\cdot x")+" qui vaut "+F("x^2")+"."],["x^{"+m+"} \\cdot x^{"+n+"} = x^{"+m*n+"}","Pour un produit, on additionne les exposants : "+F("x^{"+(m+n)+"}")+"."],[a+"x^2 + "+b+"x^2 = "+(a+b)+"x^4","Quand on additionne, l'exposant ne change pas : "+F((a+b)+"x^2")+"."],["(-x)^2 = -x^2",F("(-x)^2 = (-x) \\cdot (-x) = x^2")+"."],["("+a+"x)^2 = "+a+"x^2","Le carré porte sur "+a+" aussi : "+F("("+a+"x)^2 = "+a*a+"x^2")+"."]];
const i=R.int(0,FX.length-1),conf={0:1,2:4,3:5,4:3}[i],tru=shuf(VR.filter((_,j)=>j!==conf)).slice(0,3);
if(i===2&&m*n===m+n)return null;
return QC("Une seule de ces égalités est fausse. Laquelle ?",[[F(FX[i][0]),""]].concat(tru.map(([e,m])=>[F(e),"Celle-ci est juste : "+m])),
"L'égalité fausse est "+F(FX[i][0])+". "+FX[i][1],{ctx:"erreur",quoi:"l'égalité fausse"});},
],
3:[
()=>{const T=pk(["pave","cube-aire","triangle","cube-vol"]),k1=R.int(2,5),k2=R.int(2,5),k3=R.int(2,4);
const D={pave:["le volume d'un pavé droit de dimensions "+F(k1+"a")+", "+F(k2+"a")+" et "+F(k3+"b"),k1*k2*k3,[["a",2],["b",1]],[[mP(k1*k2*k3,[["a",1],["b",1]]),F("a \\cdot a = a^2")+"."],[mP(k1+k2+k3,[["a",2],["b",1]]),"Volume = produit des trois dimensions : on multiplie les coefficients."]],"Volume = "+F(k1+"a \\cdot "+k2+"a \\cdot "+k3+"b")],
"cube-aire":["l'aire totale des faces d'un cube d'arête "+F(k1+"z"),6*k1*k1,[["z",2]],[[mP(6*k1,[["z",2]]),"L'aire d'une face est "+F("("+k1+"z)^2 = "+k1+"z \\cdot "+k1+"z")+" : le coefficient aussi est au carré."],[mP(k1*k1,[["z",2]]),"Un cube a 6 faces."],[mP(6*k1,[["z",1]]),"Une face est un carré : son aire est "+F("("+k1+"z)^2")+"."]],"Aire = "+F("6 \\cdot ("+k1+"z)^2")],
triangle:["l'aire d'un triangle de base "+F(2*k1+"x")+" et de hauteur "+F(k2+"x"),k1*k2,[["x",2]],[[mP(2*k1*k2,[["x",2]]),"Aire d'un triangle = base · hauteur ÷ 2."],[mP(k1*k2,[["x",1]]),F("x \\cdot x = x^2")+"."]],"Aire = "+F("\\frac{"+2*k1+"x \\cdot "+k2+"x}{2}")],
"cube-vol":["le volume d'un cube d'arête "+F(k1+"y"),k1**3,[["y",3]],[[mP(k1,[["y",3]]),"Tu n'as mis au cube que la lettre : le coefficient aussi est au cube."],[mP(3*k1,[["y",3]]),F(k1+"^3 = "+k1+" \\cdot "+k1+" \\cdot "+k1)+", pas "+F("3 \\cdot "+k1)+"."]],"Volume = "+F("("+k1+"y)^3")]}[T];
return red(QX("Exprime par un monôme, écrit le plus simplement possible, "+D[0]+".",mP(D[1],D[2]),
D[4]+" "+F("= "+mT(D[1],D[2]))+".",
{ctx:"monome-"+T,guide:[GR({pave:"Coefficient : "+F(k1+" \\cdot "+k2+" \\cdot "+k3)+" = ?","cube-aire":"Coefficient : "+F("6 \\cdot "+k1+"^2")+" = ?",triangle:"Coefficient : "+F(2*k1+" \\cdot "+k2+" \\div 2")+" = ?","cube-vol":"Coefficient : "+F(k1+"^3")+" = ?"}[T],D[1],F(D[1])+"."),GX("Écris le monôme :",mP(D[1],D[2]),F(mT(D[1],D[2]))+".")],traps:D[3].map(([e,m])=>TX(e,m))}));},
()=>{
const c=[nz(-9,9),nz(-9,9),nz(-9,9)],p=R.int(1,3),q=R.int(2,3),D=p+q,a=R.int(2,D-1),b=R.int(1,D-1);
if(c.some((x)=>Math.abs(x)<2)||a>=D||b>=D)return null;
const terms=shuf([[c[0],[["x",p],["y",q]]],[c[1],[["x",a]]],[c[2],[["x",1],["y",b]]]]);
const shown=[p,q,a,b].concat(c.map(Math.abs));
if(shown.includes(D)||1+b===D)return null;
const tex=terms.map(([k,L],i)=>(i?(k<0?" - "+mT(-k,L):" + "+mT(k,L)):mT(k,L))).join("");
return QN("Quel est le degré du polynôme "+F(tex)+" ?",D,
"Degré de chaque terme : "+terms.map(([k,L])=>F(mT(k,L))+" → "+L.reduce((s,[,e])=>s+e,0)).join(" ; ")+". Le degré du polynôme est le plus grand : "+F(D)+".",
{ctx:"degre-poly",guide:[GR("Degré du terme "+F(mT(c[0],[["x",p],["y",q]]))+" (somme des exposants) ?",D,F(p+" + "+q+" = "+D)+"."),GR("Degré du polynôme (le plus grand degré des termes) ?",D,F(D)+".")],
traps:[TR(Math.max(p,q,a,b),"Dans un terme à deux lettres, le degré est la somme des exposants de toutes ses lettres."),TR(3,"Le degré n'est pas le nombre de termes."),TR(a,"Le terme "+F(mT(c[0],[["x",p],["y",q]]))+" a un degré plus grand.")]});},
()=>{const t=R.int(2,5),c=R.int(2,4),v=pk(["x","a"]);
const E=[["-"+c+v+"^2",-c*t*t],["(-"+c+v+")^2",c*c*t*t],["-("+c+v+")^2",-c*c*t*t],[c+v+"^2",c*t*t]];
const i=R.int(0,3),V=E[i][1];
return QC("Pour "+F(v+" = "+t)+", laquelle de ces expressions vaut "+F(V)+" ?",[[F(E[i][0]),""]].concat(E.filter((_,j)=>j!==i).map(([e,x])=>[F(e),"Pour "+F(v+" = "+t)+", "+F(e)+" vaut "+F(x)+". "+(e.startsWith("(")?"Le carré porte sur toute la parenthèse, le signe compris.":e.startsWith("-(")?"On calcule le carré de "+F(c+v)+", puis on prend l'opposé.":e.startsWith("-")?"Le carré ne porte que sur "+F(v)+", et le signe − reste devant.":"Le carré ne porte que sur "+F(v)+".")])),
"Le carré ne porte que sur ce qui le précède immédiatement : "+E.map(([e,x])=>F(e)+" vaut "+F(x)).join(", ")+".",
{ctx:"quelle-vaut",guide:[GR("Valeur de "+F(E[i][0])+" pour "+F(v+" = "+t)+" ?",V,F(V)+".")]});},
],
};
const ECP=[
()=>{const k1=R.int(2,4),k2=R.int(2,5),k3=R.int(2,4),a=R.int(2,4),b=R.int(2,6),c=k1*k2*k3;
return P("Un pavé droit a pour dimensions "+F(k1+"a")+", "+F(k2+"a")+" et "+F(k3+"b")+" (en cm).",[["a) Coefficient du monôme qui exprime son volume",c],["b) Degré de ce monôme",3],["c) Volume (en cm³) pour "+M("a = "+a)+" et "+M("b = "+b),c*a*a*b]],
["Volume = longueur · largeur · hauteur ; on multiplie les coefficients, puis les lettres.","Le degré est la somme des exposants : "+M("a^2 \\cdot b")+"."],
"a) "+F(k1+"a \\cdot "+k2+"a \\cdot "+k3+"b = "+c+"a^2b")+" ; b) degré "+F("2 + 1 = 3")+" ; c) "+F(c+" \\cdot "+a+"^2 \\cdot "+b+" = "+c*a*a*b)+" cm³.");},
()=>{const k=R.int(2,5),t=R.int(2,4),A=6*k*k;
return P("Un cube a une arête de "+F(k+"x")+" cm.",[["a) Coefficient du monôme qui exprime l'aire totale de ses faces",A],["b) Coefficient du monôme qui exprime son volume",k**3],["c) Aire totale (en cm²) pour "+M("x = "+t),A*t*t]],
["Une face : "+F("("+k+"x)^2")+" ; le cube a 6 faces.","Volume : "+F("("+k+"x)^3")+" ; le coefficient aussi est au cube."],
"a) "+F("6 \\cdot ("+k+"x)^2 = "+A+"x^2")+" ; b) "+F("("+k+"x)^3 = "+k**3+"x^3")+" ; c) "+F(A+" \\cdot "+t+"^2 = "+A*t*t)+" cm².");},
];


const SIT={
rect:["Un rectangle a pour longueur "+F("L")+" et pour largeur "+F("l")+" (en cm).",[["2L + 2l","son périmètre"],["L \\cdot l","son aire"],["L - l","de combien sa longueur dépasse sa largeur"],["L + l","la moitié de son périmètre"]],[["L^2 + l^2","le carré de la longueur de sa diagonale"]]],
cube:["Un cube a pour arête "+F("a")+" (en cm).",[["6a^2","l'aire totale de ses faces"],["a^3","son volume"],["12a","la somme des longueurs de toutes ses arêtes"],["a^2","l'aire d'une de ses faces"]],[["4a^2","l'aire de ses quatre faces latérales"]]],
cercle:["Un cercle a pour rayon "+F("r")+" (en cm).",[["2\\pi r","la longueur du cercle (son périmètre)"],["\\pi r^2","l'aire du disque"],["2r","son diamètre"],["\\pi r","la longueur d'un demi-cercle"]],[["\\frac{\\pi r^2}{4}","l'aire d'un quart de disque"]]],
cyl:["Un cylindre a pour rayon "+F("r")+" et pour hauteur "+F("h")+" (en cm).",[["2\\pi r h","son aire latérale"],["\\pi r^2 h","son volume"],["\\pi r^2","l'aire d'une de ses bases"],["2\\pi r^2 + 2\\pi r h","son aire totale"]],[]],
};
const sens=(key,n3)=>{const S=SIT[key],items=S[1].concat(S[2]),pool=n3?(S[2].length?S[2]:S[1]):S[1],T=pk(pool),oth=shuf(items.filter((x)=>x!==T)).slice(0,3);
return QC(S[0]+" Que représente l'expression "+F(T[0])+" ?",[[T[1][0].toUpperCase()+T[1].slice(1),""]].concat(oth.map(([e,m])=>[m[0].toUpperCase()+m.slice(1),"Ça, c'est "+F(e)+"."])),
F(T[0])+" représente "+T[1]+".",{ctx:"sens-"+key+(n3?"3":"")});};
const IN={
1:[
()=>sens(pk(["rect","cube","cercle"]),false),
()=>{const[o1,o2]=pk([["pommes","poires"],["cerises","abricots"],["tomates","carottes"]]),k1=R.int(2,5),k2=R.int(2,4),k=R.int(2,6),B=pk([20,50]),j=R.int(2,4);if(k1===k2)return null;
const it=[[k1+"p + "+k2+"q","le prix de "+k1+" kg de "+o1+" et de "+k2+" kg de "+o2],[k+"(p + q)","le prix de "+k+" kg de "+o1+" et de "+k+" kg de "+o2],["q - p","de combien un kilo de "+o2+" coûte plus cher qu'un kilo de "+o1],[B+" - "+j+"p","la monnaie rendue sur un billet de "+B+" CHF pour "+j+" kg de "+o1]];
const T=pk(it);
return QC("Au marché, un kilo de "+o1+" coûte "+F("p")+" CHF et un kilo de "+o2+" coûte "+F("q")+" CHF. Que représente l'expression "+F(T[0])+" ?",[[T[1][0].toUpperCase()+T[1].slice(1)+".",""]].concat(it.filter((x)=>x!==T).map(([e,m])=>[m[0].toUpperCase()+m.slice(1)+".","Ça, c'est "+F(e)+"."])),
F(T[0])+" représente "+T[1]+".",{ctx:"sens-prix"});},
()=>{const w=pk(NOMS),k=R.int(3,9),j=R.int(4,12),c=R.int(2,3);


const D=c===2?"le double":"le triple",it=[[c+"(n + "+k+")",D+" de l'âge de "+w+" dans "+k+" ans"],[c+"n + "+k,D+" de l'âge de "+w+" aujourd'hui, augmenté de "+k+" ans"],["n + m + "+2*k,"la somme de leurs âges dans "+k+" ans"],["m - "+c+"n","de combien l'âge de sa mère dépasse "+D+" de l'âge de "+w],[c+"(m - "+j+")",D+" de l'âge de sa mère il y a "+j+" ans"]];
const T=pk(it),oth=shuf(it.filter((x)=>x!==T)).slice(0,3);
return QC("Aujourd'hui, "+w+" a "+F("n")+" ans et sa mère a "+F("m")+" ans. Que représente l'expression "+F(T[0])+" ?",[[T[1][0].toUpperCase()+T[1].slice(1)+".",""]].concat(oth.map(([e,m])=>[m[0].toUpperCase()+m.slice(1)+".","Ça, c'est "+F(e)+"."])),
F(T[0])+" représente "+T[1]+".",{ctx:"sens-age"});},
],
2:[
()=>{const T=pk(["cinema","entiers","rectangle","taxi"]);let S;
if(T==="cinema"){const k1=R.int(2,4),k2=R.int(2,5),B=pk([5,8,10]);if(k1===k2)return null;
S=["Au cinéma, un billet adulte coûte "+F("a")+" CHF et un billet enfant "+F("e")+" CHF. Quelle expression donne le prix payé pour "+k1+" adultes et "+k2+" enfants, avec un bon de "+B+" CHF sur le total ?",
[k1+"a + "+k2+"e - "+B,[[k1+"a + "+k2+"e + "+B,"Un bon fait baisser le prix : on soustrait "+B+"."],["("+k1+" + "+k2+")(a + e) - "+B,"Chaque adulte paie "+F("a")+" et chaque enfant "+F("e")+" : on ne mélange pas les deux prix."],[k1+"(a + "+k2+"e) - "+B,"Les billets d'enfant ne sont pas multipliés par "+k1+"."]]]];}
if(T==="entiers"){const k=R.int(2,4),up=R.rand()<0.5,nom=["","","le double","le triple","le quadruple"][k],s=up?" + 1":" - 1";
S=["Avec "+F("n")+" un nombre entier, quelle expression donne "+nom+" du nombre entier qui "+(up?"suit":"précède")+" "+F("n")+" ?",
[k+"(n"+s+")",[[k+"n"+s,"Ça, c'est le nombre qui "+(up?"suit":"précède")+" "+nom+" de "+F("n")+" : il faut des parenthèses."],["n"+(up?" + ":" - ")+k,"Ça, c'est "+F("n")+(up?" augmenté":" diminué")+" de "+k+"."],[k+"(n"+(up?" - 1":" + 1")+")","Ça, c'est "+nom+" du nombre qui "+(up?"précède":"suit")+" "+F("n")+"."]]]];}
if(T==="rectangle"){const k=R.int(2,9);
S=["Un rectangle a une largeur de "+F("x")+" cm ; sa longueur mesure "+k+" cm de plus que le double de sa largeur. Quelle expression donne son périmètre ?",
["6x + "+2*k,[["3x + "+k,"Ça, c'est la moitié du périmètre (une largeur et une longueur)."],["6x + "+k,"Tu n'as compté les "+k+" cm qu'une fois : il y a deux longueurs."],["x(2x + "+k+")","Ça, c'est l'aire."]]]];}
if(T==="taxi"){const pc=pk([5,6,7,8]),pu=pk([2.5,3.5,2.8,3.2]);
S=["Un taxi demande "+pc+" CHF de prise en charge, puis "+dec(pu).replace("{,}",",")+" CHF par kilomètre. Quelle expression donne le prix d'une course de "+F("k")+" km ?",
[pc+" + "+dec(pu)+"k",[["("+pc+" + "+dec(pu)+")k","La prise en charge n'est payée qu'une fois : elle n'est pas multipliée par "+F("k")+"."],[pc+"k + "+dec(pu),"C'est le prix par kilomètre qui est multiplié par le nombre de kilomètres."],[dec(pu)+"(k + "+pc+")","Ça reviendrait à payer "+pc+" kilomètres de plus."]]]];}
return QC(S[0],[[F(S[1][0]),""]].concat(S[1][1].map(([e,m])=>[F(e),m])),"La bonne expression est "+F(S[1][0])+".",{ctx:"quelle-expr-"+T});},
()=>{const C=pk([["fitness","Le prix d'un abonnement de fitness","m","mois",80,70],["telephone","Le prix total d'un forfait de téléphone","m","mois",15,35],["velo","Le prix de la location d'un vélo électrique","h","heures",15,15],["electricite","Le montant d'une facture d'électricité","k","kWh",0,0]]);
const el=C[0]==="electricite",a=el?pk([0.2,0.25,0.3]):R.int(Math.round(C[4]/ 2),C[4]),b=el?pk([12,15,18]):C[0]==="velo"?R.int(10,20):R.int(C[5]-10,C[5]+30);
const m1=el?pk([150,200,250]):R.int(2,6),m2=el?m1+pk([100,150,200]):m1+R.int(3,7),d=+(a*(m2-m1)).toFixed(2);
if([a,b,m1,m2].includes(d))return null;
return QN(C[1]+" (en CHF) est donné par "+F("P = "+dec(a)+C[2]+" + "+b)+", où "+F(C[2])+" est le nombre de "+C[3]+". De combien de francs le prix augmente-t-il quand on passe de "+m1+" à "+m2+" "+C[3]+" ?",d,
"Chaque "+({mois:"mois",heures:"heure",kWh:"kWh"})[C[3]]+" de plus coûte "+F(dec(a))+" CHF (le coefficient de "+F(C[2])+") ; le terme "+b+" est payé une seule fois. "+F((m2-m1)+" \\cdot "+dec(a)+" = "+dec(d))+" CHF.",
{ctx:"coef-"+C[0],guide:[GR("Combien de "+C[3]+" de plus ?",m2-m1,F(m2+" - "+m1+" = "+(m2-m1))+"."),GR("Augmentation du prix (CHF) ?",d,F((m2-m1)+" \\cdot "+dec(a)+" = "+dec(d))+".")],
traps:[TR(+(a*m2+b).toFixed(2),"Ça, c'est le prix pour "+m2+" "+C[3]+" ; on demande l'augmentation."),TR(+(d+b).toFixed(2),"Le terme "+b+" (montant fixe) ne change pas : il disparaît dans la différence."),TR(+(a*m2).toFixed(2),"L'augmentation vient des "+(m2-m1)+" "+C[3]+" de plus seulement.")]});},
()=>{const it=[["2n + 1","un nombre impair"],["n(n + 1)","le produit de deux nombres entiers consécutifs"],["n + (n + 1) + (n + 2)","la somme de trois nombres entiers consécutifs"],["2n + 2","le nombre pair qui suit "+F("2n")],["(n + 1)^2","le carré du nombre entier qui suit "+F("n")],["n^2 + 1","le nombre entier qui suit le carré de "+F("n")]];
const T=pk(it),oth=shuf(it.filter((x)=>x!==T)).slice(0,3);
return QC("Avec "+F("n")+" un nombre entier, que représente l'expression "+F(T[0])+" ?",[[T[1][0].toUpperCase()+T[1].slice(1)+".",""]].concat(oth.map(([e,m])=>[m[0].toUpperCase()+m.slice(1)+".","Ça, c'est "+F(e)+"."])),
F(T[0])+" représente "+T[1]+". Pour vérifier, essaie avec "+F("n = 5")+".",{ctx:"sens-entiers"});},
],
3:[
()=>sens(pk(["rect","cube","cercle","cyl"]),true),
()=>{const k=R.int(2,5),T=pk([
["le périmètre d'un rectangle de longueur "+F("L")+" et de largeur "+F("l"),["2L + 2l","2(L + l)","L + l + L + l","(L + l) \\cdot 2"],["2L + l","L \\cdot l","4(L + l)","L + l"],"rect","avec \\(L = 5\\) et \\(l = 3\\), le périmètre vaut 16"],
["l'aire totale des faces d'un cube d'arête "+F("a"),["6a^2","6 \\cdot a \\cdot a","2a^2 + 4a^2","a^2 + a^2 + a^2 + a^2 + a^2 + a^2"],["(6a)^2","6a","a^6","6 + a^2"],"cube","avec \\(a = 2\\), l'aire vaut 24"],
["la somme de trois nombres entiers consécutifs, le plus petit étant "+F("n"),["n + (n + 1) + (n + 2)","3n + 3","3(n + 1)","(n + 1) \\cdot 3"],["3n + 1","n + 1 + 2","3n","n^3 + 3"],"entiers","avec \\(n = 4\\), la somme vaut \\(4 + 5 + 6 = 15\\)"],
["le prix de "+k+" cahiers à "+F("c")+" CHF et de "+k+" stylos à "+F("s")+" CHF",[k+"c + "+k+"s",k+"(c + s)","(c + s) \\cdot "+k,k+"s + "+k+"c"],[k+"c + s","c + "+k+"s",k+"cs",k+" + c + s"],"prix","avec \\(c = 3\\) et \\(s = 2\\), le prix vaut "+5*k+" CHF"]]);
const nOk=R.int(2,4),L=shuf(shuf(T[1]).slice(0,nOk).concat(shuf(T[2]).slice(0,5-nOk)));
const x=QN("Parmi ces expressions, combien donnent "+T[0]+" ?"+L.map((e)=>"<br>• "+F(e)).join(""),nOk,
"Les expressions justes sont "+L.filter((e)=>T[1].includes(e)).map(F).join(", ")+" ("+nOk+" expressions) : elles sont équivalentes. Vérification "+T[4]+".",
{ctx:"compte-justes-"+T[3],guide:[GR("Teste chaque expression avec des valeurs simples ("+T[4]+") : combien donnent le bon résultat ?",nOk,nOk+" expressions.")],
traps:[TR(5-nOk,"Tu as compté les expressions fausses."),TR(1,"Plusieurs écritures différentes peuvent être justes : elles sont équivalentes."),TR(nOk===4?3:nOk+1,"Une des expressions comptées ne donne pas le bon résultat : teste-la avec des valeurs.")]});
x.shownOk=true;x.compte=true;return x;},
()=>{const a=R.int(2,6),b=R.int(2,9),c=R.int(2,5);if(a===c)return null;
if(R.rand()<0.5)return QC("Programme de calcul : choisis un nombre "+F("n")+" ; multiplie-le par "+a+" ; ajoute "+b+" ; multiplie le résultat par "+c+". Quelle expression donne le résultat ?",
[[F(c+"("+a+"n + "+b+")"),""],[F(a+"n + "+b+" \\cdot "+c),"Sans parenthèses, seul "+b+" serait multiplié par "+c+"."],[F(c+" \\cdot "+a+"n + "+b),"On ajoute "+b+" AVANT de multiplier par "+c+" : il faut des parenthèses."],[F(a+"(n + "+b+") \\cdot "+c),"On multiplie "+F("n")+" par "+a+" avant d'ajouter "+b+"."]],
"Le résultat de « "+M(a+"n + "+b)+" » est multiplié en entier par "+c+" : "+F(c+"("+a+"n + "+b+")")+".",{ctx:"programme"});
return QC("Quel programme de calcul correspond à l'expression "+F(c+"(n + "+b+") - "+a)+" ?",
[["Choisis "+F("n")+", ajoute "+b+", multiplie par "+c+", soustrais "+a+".",""],["Choisis "+F("n")+", multiplie par "+c+", ajoute "+b+", soustrais "+a+".","Ça, c'est "+F(c+"n + "+b+" - "+a)+" : l'addition doit venir avant la multiplication (parenthèses)."],["Choisis "+F("n")+", ajoute "+b+", soustrais "+a+", multiplie par "+c+".","Ça, c'est "+F(c+"(n + "+b+" - "+a+")")+" : le "+a+" n'est pas multiplié."],["Choisis "+F("n")+", soustrais "+a+", ajoute "+b+", multiplie par "+c+".","Ça, c'est "+F(c+"(n - "+a+" + "+b+")")+"."]],
"Les parenthèses se calculent d'abord : on ajoute "+b+", puis on multiplie par "+c+", et on soustrait "+a+" à la fin.",{ctx:"programme-inverse"});},
],
};
const INP=[
()=>{const a=R.int(12,18),b=pk([30,40,50]),c=a+R.int(5,8),m=R.int(3,5),n0=Math.floor(b/(c-a))+1;
return P("Une salle de sport propose deux formules (prix en CHF, "+F("m")+" = nombre de mois) : formule A, "+F(a+"m + "+b)+" ; formule B, "+F(c+"m")+".",[["a) Prix de la formule A pour "+m+" mois",a*m+b],["b) Prix de la formule B pour "+m+" mois",c*m],["c) Combien de francs coûte un mois de plus avec la formule B ?",c],["d) À partir de combien de mois la formule A est-elle moins chère ?",n0]],
["Remplace m par "+m+".",F(b)+" est payé une seule fois (inscription) ; chaque mois coûte "+a+" CHF avec A et "+c+" CHF avec B.","Chaque mois, B coûte "+(c-a)+" CHF de plus que A : il faut rattraper les "+b+" CHF d'inscription."],
"a) "+F(a+" \\cdot "+m+" + "+b+" = "+(a*m+b))+" ; b) "+F(c+" \\cdot "+m+" = "+c*m)+" ; c) "+c+" CHF (le coefficient de m) ; d) "+F(b+" \\div "+(c-a)+" \\approx "+dec(+(b/(c-a)).toFixed(2)))+" : dès "+n0+" mois.");},
];


const VF=(lvl)=>{
const k=R.int(2,6),a=R.int(2,5),b=R.int(2,6),m=R.int(2,4),n=m===2?3:R.int(2,3);
const P2=[
["(a - b)^2 = (b - a)^2",true,"les deux membres se développent en "+F("a^2 - 2ab + b^2")],
["-(x - "+k+") = "+k+" - x",true,"le signe − change le signe de chaque terme : "+F("-x + "+k)],
["(x + "+k+")(x - "+k+") = x^2 - "+k*k,true,"c'est la 3e identité remarquable"],
["(x + "+k+")^2 = x^2 + "+k*k,false,"",0,1,[(1+k)**2,1+k*k],[k*k,k*k]],
["("+a+"x)^2 = "+a+"x^2",false,"",0,1,[a*a,a],[0,0]],
["x^{"+m+"} \\cdot x^{"+n+"} = x^{"+m*n+"}",false,"",1,2,[2**(m+n),2**(m*n)],[1,1]],
["(x - "+k+")^2 = x^2 - "+k*k,false,"",k,0,[k*k,-k*k],[0,0]],
];
const P3=[
["(x + "+k+")^2 - (x - "+k+")^2 = "+4*k+"x",true,"en développant : "+F("x^2 + "+2*k+"x + "+k*k+" - x^2 + "+2*k+"x - "+k*k+" = "+4*k+"x")],
["x(x + "+k+") - "+k+"(x + "+k+") = x^2 - "+k*k,true,"en développant : "+F("x^2 + "+k+"x - "+k+"x - "+k*k+" = x^2 - "+k*k)],
["(x + "+a+")(x + "+b+") = x^2 + "+(a+b)+"x + "+a*b,true,"en développant : "+F("x^2 + "+b+"x + "+a+"x + "+a*b)],
["(x + "+k+")^3 = x^3 + "+k**3,false,"",0,1,[(1+k)**3,1+k**3],[k**3,k**3]],
["(x + "+a+")(x + "+b+") = x^2 + "+a*b+"x + "+(a+b),false,"",1,2,[(2+a)*(2+b),4+2*a*b+a+b],[(1+a)*(1+b),1+a*b+a+b]],
["(2x + "+k+")^2 = 4x^2 + "+k*k,false,"",0,1,[(2+k)**2,4+k*k],[k*k,k*k]],
].filter((s)=>!(s[0].includes("(x + "+a+")(x + "+b+")")&&a===b));
const S=pk(lvl===3?P3:P2);
if(S[0].includes("(x + "+a+")(x + "+b+")")&&(a+b===a*b))return null;
const ok=S[1]?"Vrai : "+S[2]+".":"Faux : pour "+F("x = "+S[4])+", le membre de gauche vaut "+F(S[5][0])+" et celui de droite "+F(S[5][1])+".";
const essai=S[1]?"Vrai : on a essayé avec un exemple, et les deux membres donnent le même résultat.":"Vrai : pour "+F("x = "+S[3])+", les deux membres valent "+F(S[6][0])+".";
const opts=[[ok,""],[essai,S[1]?"La conclusion est juste, mais un essai ne prouve rien : il faut le montrer pour toutes les valeurs (en développant).":"Un essai qui marche ne prouve rien : pour "+F("x = "+S[4])+", on trouve "+F(S[5][0])+" et "+F(S[5][1])+"."],
[(S[1]?"Faux":"Faux")+" : les deux membres ne s'écrivent pas de la même façon.",S[1]?"Deux écritures différentes peuvent être équivalentes : "+S[2]+".":"La conclusion est juste, mais pas la raison : deux écritures différentes peuvent être équivalentes. Il faut un contre-exemple."],
["On ne peut pas savoir : il faudrait essayer toutes les valeurs.",S[1]?"Le calcul littéral (développer) le montre pour toutes les valeurs à la fois.":"Un seul contre-exemple suffit pour montrer que c'est faux."]];
return QC("Vrai ou faux ? "+F(S[0])+" pour toutes les valeurs de "+(S[0].includes("a - b")?F("a")+" et de "+F("b"):F("x"))+". Choisis la réponse correctement justifiée.",opts,
S[1]?"C'est vrai : "+S[2]+". Un essai ne suffit pas pour le prouver.":"C'est faux : un seul contre-exemple suffit. Pour "+F("x = "+S[4])+" : "+F(S[5][0])+" et "+F(S[5][1])+". Attention : pour "+F("x = "+S[3])+", les deux membres sont égaux, mais un essai qui marche ne prouve rien.",
{ctx:lvl===3?"vrai-faux-3":"vrai-faux"});};
const compte=(lvl)=>{
const p=lvl===3?R.int(2,4):1,q=R.int(2,7),plus=R.rand()<0.5,s=plus?" + ":" - ",o=plus?" - ":" + ";
const px=(p===1?"":p)+"x",p2=(p===1?"":p*p)+"x^2";
const cible="("+px+s+q+")^2";
const ok=[p2+s+2*p*q+"x + "+q*q,plus?"("+q+" + "+px+")^2":"("+q+" - "+px+")^2",q*q+s+2*p*q+"x + "+p2,"("+px+o+q+")^2"+s+4*p*q+"x"];
const ko=[p2+" - "+q*q,p2+" + "+q*q,p2+s+p*q+"x + "+q*q,"("+px+" - "+q+")("+px+" + "+q+")",p2+s+2*p*q+"x - "+q*q].concat(p>1?[p+"x^2"+s+2*p*q+"x + "+q*q]:[]);
const nOk=R.int(2,4),L=shuf(shuf(ok).slice(0,nOk).concat(shuf(ko).slice(0,5-nOk)));
const x=QN("Parmi ces expressions, combien sont égales à "+F(cible)+" pour toutes les valeurs de "+F("x")+" ?"+L.map((e)=>"<br>• "+F(e)).join(""),nOk,
F(cible+" = "+p2+s+2*p*q+"x + "+q*q)+". Les expressions équivalentes sont celles qui se développent en cette forme : "+L.filter((e)=>ok.includes(e)).map(F).join(", ")+", soit "+nOk+" expressions.",
{ctx:lvl===3?"compte-carre3":"compte-carre",guide:[GR("Développe "+F(cible)+" : terme constant ?",q*q,F(q+"^2 = "+q*q)+"."),GR("Coefficient de "+F("x")+" ?",plus?2*p*q:-2*p*q,F((plus?"":"-")+"2 \\cdot "+(p===1?"":p+" \\cdot ")+q+" = "+(plus?2*p*q:-2*p*q))+"."),GR("Combien d'expressions se développent en "+F(p2+s+2*p*q+"x + "+q*q)+" ?",nOk,nOk+".")],
traps:[TR(5-nOk,"Tu as compté celles qui ne sont pas équivalentes."),TR(nOk-1,"Il en manque une. Une expression écrite dans un autre ordre, ou un carré dont on a changé le signe de ce qui est dedans, peut être équivalente : développe chaque expression avant de l'écarter."),TR(nOk===4?3:nOk+1,"Une des expressions comptées n'est pas équivalente : développe-la, ou teste-la avec "+F("x = 1")+".")]});
x.shownOk=true;x.compte=true;return x;};
const EQ={
1:[
()=>{const v=pk(["x","a","n"]),k=R.int(3,7),m=R.int(2,9)*pk([1,-1]),up=R.rand()<0.5;if(k===Math.abs(m))return null;
const K=up?k+1:k-1,km=k*m,e=k+"("+v+sg(m)+")"+(up?" + ":" - ")+v;
return QC("Laquelle de ces expressions est égale à "+F(e)+" pour toutes les valeurs de "+F(v)+" ?",
[[F(mono(K,v)+sg(km)),""],[F(mono(K,v)+sg(m)),F(k)+" multiplie aussi "+F(m)+" : "+F(k+" \\cdot ("+m+") = "+km)+"."],[F(mono(k,v)+sg(km)),"N'oublie pas le terme "+F((up?"+ ":"- ")+v)+" : il se regroupe avec "+F(k+v)+"."],[F(mono(K,v)+sg(-km)),"Attention au signe : "+F(k+" \\cdot ("+m+") = "+km)+"."]],
"On développe et on réduit : "+F(e+" = "+k+v+sg(km)+(up?" + ":" - ")+v+" = "+mono(K,v)+sg(km))+".",
{ctx:"egale-a",guide:[GR("Coefficient de "+F(v)+" après réduction ?",K,F(k+(up?" + 1":" - 1")+" = "+K)+"."),GR("Terme constant ?",km,F(k+" \\cdot ("+m+") = "+km)+".")]});},
()=>{const a=R.int(2,6),t=R.int(2,5),T=pk([["(x + "+a+")^2","x^2 + "+a*a,(t+a)**2,t*t+a*a],["(2x)^2","2x^2",4*t*t,2*t*t],["(x - "+a+")^2","x^2 - "+a*a,(t-a)**2,t*t-a*a],["x^3","3x",t**3,3*t],[a+"(x + "+(a+1)+")",a+"x + "+(a+1),a*(t+a+1),a*t+a+1]]);
const d=T[2]-T[3];if(Math.abs(d)<2)return null;
return QN("Les expressions "+F("A = "+T[0])+" et "+F("B = "+T[1])+" ne sont pas équivalentes. Calcule-les pour "+F("x = "+t)+", puis tape "+F("A - B")+".",d,
"Pour "+F("x = "+t)+" : "+F("A = "+T[2])+" et "+F("B = "+T[3])+", donc "+F("A - B = "+d)+". Ce n'est pas 0 : ce seul contre-exemple suffit pour montrer que A et B ne sont pas équivalentes.",
{ctx:"contre-exemple",guide:[GR("Valeur de "+F("A")+" pour "+F("x = "+t)+" ?",T[2],F(T[2])+"."),GR("Valeur de "+F("B")+" ?",T[3],F(T[3])+"."),GR(F("A - B")+" ?",d,F(T[2]+" - "+(T[3]<0?"("+T[3]+")":T[3])+" = "+d)+".")],
traps:[TR(0,"Calcule vraiment les deux expressions : elles ne donnent pas la même valeur."),TR(-d,"On calcule A moins B."),TR(T[2]+T[3],"On demande la différence "+M("A - B")+", pas la somme.")]});},
()=>{const w=pk(NOMS),a=R.int(2,6),same=R.rand()<0.5;
const S=pk([["(x + "+a+")^2","x^2 + "+a*a,0,(x)=>(x+a)**2,(x)=>x*x+a*a],["x^2",a+"x",a,(x)=>x*x,(x)=>a*x],["(x + "+a+")(x - "+a+")","x^2 - "+a+"x",a,(x)=>(x+a)*(x-a),(x)=>x*x-a*x]]);
const t=same?S[2]:R.int(1,4)+(S[2]===0?0:S[2]),vA=S[3](t),vB=S[4](t);
if(!same&&vA===vB)return null;
const intro=F("A = "+S[0])+" et "+F("B = "+S[1])+" sont-elles équivalentes, c'est-à-dire égales pour toutes les valeurs de "+F("x")+" ? "+w+" essaie "+F("x = "+t)+" : "+(same?"les deux valent "+F(vA)+".":"on trouve "+F("A = "+vA)+" et "+F("B = "+vB)+".")+(same?" Cet essai suffit-il à conclure ?":" Que peut-on conclure ?");



const opts=same?[["Non : un essai qui donne la même valeur ne permet pas de conclure.",""],["Oui : cet essai prouve que A et B sont équivalentes.","Un essai réussi ne prouve rien : il faudrait la même valeur pour TOUTES les valeurs de "+F("x")+"."],["Oui : cet essai prouve que A et B ne sont pas équivalentes.","Cet essai donne deux valeurs égales : il ne montre aucune différence. Pour montrer « pas équivalentes », il faut une valeur qui donne deux résultats différents."]]
:[["A et B ne sont pas équivalentes : un seul contre-exemple suffit.",""],["On ne peut pas conclure : il faut essayer d'autres valeurs.","Deux expressions équivalentes ont la même valeur pour TOUS les "+F("x")+" : une seule valeur qui donne deux résultats différents suffit."],["A et B sont équivalentes.","Pour "+F("x = "+t)+", elles ne donnent pas la même valeur : elles ne peuvent pas être équivalentes."]];
return QC(intro,opts,same?"On ne peut rien conclure de cet essai : deux expressions qui ne sont pas équivalentes peuvent donner la même valeur pour un "+F("x")+". Pour trancher, on développe, ou on essaie d'autres valeurs. (Ici, un deuxième essai, "+F("x = "+(S[2]+1))+", donne "+F("A = "+S[3](S[2]+1))+" et "+F("B = "+S[4](S[2]+1))+" : c'est ce deuxième essai qui montre qu'elles ne sont pas équivalentes.)":"Deux valeurs différentes pour un même "+F("x")+" : c'est un contre-exemple, A et B ne sont pas équivalentes.",
{ctx:same?"un-essai":"conclure"});},
],
2:[
()=>compte(2),
()=>{const a=R.int(2,7),k=R.int(2,6),m=R.int(2,8),K=k+1,km=k*m;
const Fm=pk([


[["(x + "+a+")(x - "+a+")","("+a+" - x)(-"+a+" - x)","x(x + "+a+") - "+a+"(x + "+a+")","(x - "+a+")^2 + "+2*a+"x - "+2*a*a,"-"+a*a+" + x^2"],[["(x - "+a+")^2","Elle se développe en "+F("x^2 - "+2*a+"x + "+a*a)+"."],["("+a+" - x)("+a+" + x)","Elle vaut "+F(a*a+" - x^2")+" : c'est l'opposé des autres."],["x^2 + "+2*a+"x - "+a*a,"Elle n'est égale à aucune des autres : pour "+F("x = 1")+", elle vaut "+F(1+2*a-a*a)+" et les autres "+F(1-a*a)+"."]],"x^2 - "+a*a],
[["(x + "+a+")^2","x^2 + "+2*a+"x + "+a*a,"(-"+a+" - x)^2","x(x + "+2*a+") + "+a*a,"(x + "+2*a+")^2 - "+2*a+"x - "+3*a*a],[["x^2 + "+a*a,"Il manque le terme "+F(2*a+"x")+" : "+F("(x + "+a+")^2 = x^2 + "+2*a+"x + "+a*a)+"."],["x^2 + "+a+"x + "+a*a,"Le terme du milieu est "+F("2 \\cdot "+a+"x = "+2*a+"x")+"."],["(x + "+a+")(x - "+a+")","Elle vaut "+F("x^2 - "+a*a)+"."]],"x^2 + "+2*a+"x + "+a*a],
[[k+"(x - "+m+") + x",K+"x - "+km,"x - "+km+" + "+k+"x",K+"(x - "+m+") + "+m],[[K+"x - "+m,F(k)+" multiplie aussi "+F(m)+"."],[K+"x - "+K*m,"Elle vaut "+F(K+"(x - "+m+")")+", sans le "+F("+ "+m)+"."],[k+"x - "+km,"Il manque le terme "+F("+ x")+"."]],K+"x - "+km],
]);
const eqv=shuf(Fm[0]).slice(0,3),[intr,why]=pk(Fm[1]);
return QC("Trois de ces expressions sont équivalentes. Laquelle est l'intrus ?",[[F(intr),""]].concat(eqv.map((e)=>[F(e),"Celle-ci est équivalente aux autres : elle se développe en "+F(Fm[2])+"."])),
"Les trois autres se développent en "+F(Fm[2])+". L'intrus est "+F(intr)+" : "+why,{ctx:"intrus"});},
()=>VF(2),
],
3:[
()=>compte(3),



()=>{const a=R.int(2,6),p=R.int(2,3),T=pk(["diff","cst","cstp","lin"]);
if(T==="diff"){const k=4*a,E="(x+"+a+")^2-(x-"+a+")^2";
return QN("Deux carrés ont pour côtés "+F("(x + "+a+")")+" cm"+" et "+F("(x - "+a+")")+" cm"+", avec "+F("x > "+a)+". Quel que soit "+F("x")+", l'aire du grand carré dépasse celle du petit de "+F("k \\cdot x")+" cm². Trouve "+F("k")+".",k,
"Différence des aires : "+F("(x + "+a+")^2 - (x - "+a+")^2 = x^2 + "+2*a+"x + "+a*a+" - (x^2 - "+2*a+"x + "+a*a+") = "+k+"x")+". Donc "+F("k = "+k)+".",
{ctx:"trouve-k-diff",guide:[GX("Plan : aire du grand carré moins aire du petit. Écris cette différence, sans développer :",E,F("(x + "+a+")^2 - (x - "+a+")^2")+"."),
GX("Développe l'aire du petit carré "+F("(x - "+a+")^2")+" :","x^2-"+2*a+"*x+"+a*a,F("x^2 - 2 \\cdot "+a+" \\cdot x + "+a+"^2 = x^2 - "+2*a+"x + "+a*a)+"."),
GR("Soustrais-la de "+F("x^2 + "+2*a+"x + "+a*a)+" (le « − » change chaque signe) et réduis. Que vaut "+F("k")+" ?",k,F("x^2 + "+2*a+"x + "+a*a+" - x^2 + "+2*a+"x - "+a*a+" = "+k+"x")+", donc "+F("k = "+k)+".")],
traps:[TR(2*a,"Tu n'as compté que le double produit du grand carré : celui du petit carré est soustrait, il compte aussi."),TR(0,"Tu as gardé le signe du double produit du petit carré en soustrayant : le « − » devant son aire change le signe de chacun de ses termes."),TR(2*a*a,"Tu as additionné les derniers termes des deux carrés au lieu de les annuler : ce sont les termes en "+F("x")+" qui restent.")]});}
if(T==="lin"){const k=2*a;
return QN("Un rectangle mesure "+F("(x + "+a+")")+" cm"+" sur "+F("(x - "+a+")")+" cm"+" ; un carré a pour côté "+F("(x - "+a+")")+" cm"+", avec "+F("x > "+a)+". L'aire du rectangle dépasse celle du carré de "+F("(k \\cdot x - "+2*a*a+")")+" cm². Trouve "+F("k")+".",k,
"Rectangle : "+F("(x + "+a+")(x - "+a+") = x^2 - "+a*a)+" ; carré : "+F("(x - "+a+")^2 = x^2 - "+2*a+"x + "+a*a)+". Écart : "+F("x^2 - "+a*a+" - (x^2 - "+2*a+"x + "+a*a+") = "+k+"x - "+2*a*a)+". Donc "+F("k = "+k)+".",
{ctx:"trouve-k-lin",guide:[GX("Plan : aire du rectangle moins aire du carré. Écris cette différence, sans développer :","(x+"+a+")*(x-"+a+")-(x-"+a+")^2",F("(x + "+a+")(x - "+a+") - (x - "+a+")^2")+"."),
GX("Aire du rectangle, développée (identité remarquable) :","x^2-"+a*a,F("(x + "+a+")(x - "+a+") = x^2 - "+a*a)+"."),
GX("Aire du carré, développée :","x^2-"+2*a+"*x+"+a*a,F("(x - "+a+")^2 = x^2 - "+2*a+"x + "+a*a)+"."),
GR("Soustrais (le « − » change chaque signe) et réduis. Que vaut "+F("k")+" ?",k,F("x^2 - "+a*a+" - x^2 + "+2*a+"x - "+a*a+" = "+k+"x - "+2*a*a)+", donc "+F("k = "+k)+".")],
traps:[TR(-k,"Tu as gardé le signe du double produit du carré : le « − » devant l'aire du carré change le signe de chacun de ses termes."),TR(0,"Les "+F("x^2")+" s'annulent, mais pas les termes en "+F("x")+" : "+F("(x - "+a+")^2")+" a un double produit."),TR(a,"Tu as oublié le 2 du double produit de "+F("(x - "+a+")^2")+".")]});}
const q=T==="cstp"?p:1,side=(q>1?q:"")+"x + "+a,sx=(q>1?q:"")+"x",L2=(q>1?q:"")+"x + "+2*a,c=a*a;
if(T==="cstp"&&[a,2*a,p].includes(c))return null;
return QN("Un carré a pour côté "+F("("+side+")")+" cm"+" ; un rectangle mesure "+F(sx)+" cm"+" sur "+F("("+L2+")")+" cm"+". L'écart entre leurs aires ne dépend pas de "+F("x")+" : de combien de cm² l'aire du carré dépasse-t-elle celle du rectangle ?",c,
"Carré : "+F("("+side+")^2 = "+(q>1?q*q:"")+"x^2 + "+2*q*a+"x + "+c)+" ; rectangle : "+F(sx+"("+L2+") = "+(q>1?q*q:"")+"x^2 + "+2*q*a+"x")+". Les "+F("x^2")+" et les termes en "+F("x")+" s'annulent : l'écart vaut toujours "+F(c)+" cm².",
{ctx:"trouve-k-"+T,guide:[GX("Plan : aire du carré moins aire du rectangle. Écris cette différence, sans développer :","("+side.replace(/(\d)x/,"$1*x")+")^2-"+sx.replace(/(\d)x/,"$1*x")+"*("+L2.replace(/(\d)x/,"$1*x")+")",F("("+side+")^2 - "+sx+"("+L2+")")+"."),
GX("Aire du carré, développée :",(q>1?q*q+"*":"")+"x^2+"+2*q*a+"*x+"+c,F("("+side+")^2 = "+(q>1?q*q:"")+"x^2 + "+2*q*a+"x + "+c)+"."),
GR("Retire l'aire du rectangle, "+F((q>1?q*q:"")+"x^2 + "+2*q*a+"x")+". Que reste-t-il ?",c,F((q>1?q*q:"")+"x^2 + "+2*q*a+"x + "+c+" - "+(q>1?q*q:"")+"x^2 - "+2*q*a+"x = "+c)+".")],
traps:[TR(-c,"Tu as changé le signe du dernier terme du carré : seule l'aire du rectangle est soustraite."),TR(2*q*a,"Tu as gardé le coefficient de "+F("x")+" : les termes en "+F("x")+" s'annulent, cherche ce qui reste."),TR(0,"Tu as oublié le dernier terme de "+F("("+side+")^2")+", le carré de "+F(a)+".")]});},
()=>{const[a,d]=pk([[4,2],[6,4],[4,8],[6,9],[6,3],[6,12],[8,16],[6,18]]),x0=(a*a)/ d,minus=R.rand()<0.5,b=2*a+d,ans=minus?-x0:x0,sm=minus?"-":"";
if([a,b,2,1].includes(x0))return null;
const A="(x "+(minus?"-":"+")+" "+a+")^2",B="x^2 "+(minus?"-":"+")+" "+b+"x";
return QN("Les expressions "+F("A = "+A)+" et "+F("B = "+B)+" ne sont pas équivalentes. Pour quelle valeur de "+F("x")+" prennent-elles pourtant la même valeur ?",ans,
F("A = x^2 "+(minus?"-":"+")+" "+2*a+"x + "+a*a)+". "+F("A = B")+" : les "+F("x^2")+" s'annulent, il reste "+F(sm+2*a+"x + "+a*a+" = "+sm+b+"x")+", donc "+F(a*a+" = "+sm+d+"x")+" et "+F("x = "+ans)+". Vérification : "+F("A = B = "+(ans+(minus?-a:a))**2)+".",
{ctx:"meme-valeur",guide:[GR("Développe "+F("A")+" : coefficient de "+F("x")+" ?",minus?-2*a:2*a,F(sm+"2 \\cdot "+a+" = "+sm+2*a)+"."),GR("Il reste "+F(a*a+" = "+sm+d+"x")+" : "+F("x")+" ?",ans,F("x = "+ans)+".")],
traps:[TR(-ans,"Attention au signe en isolant "+F("x")+"."),TR(minus?-a*a/ b:a*a/ b,"Tu as oublié le double produit en développant "+F(A)+" : il y a un terme en "+F("x")+"."),TR(a,"Ce n'est pas la valeur qui annule une parenthèse : il faut résoudre "+F("A = B")+".")]});},
()=>VF(3),
],
};
const EQP=[
()=>{const a=R.int(2,6),t=R.int(2,5),A=(t+a)**2-t*t;
return P("On compare "+F("A = (x + "+a+")^2 - x^2")+" et "+F("B = "+a+"(2x + "+a+")")+".",[["a) Valeur de A pour "+M("x = "+t),A],["b) Valeur de B pour "+M("x = "+t),a*(2*t+a)],["c) Coefficient de "+M("x")+" dans A réduite",2*a],["d) Terme constant de A réduite",a*a]],
["Remplace x par "+t+" (parenthèse d'abord).",F("(x + "+a+")^2 = x^2 + "+2*a+"x + "+a*a)+"."],
"a) "+F((t+a)+"^2 - "+t+"^2 = "+A)+" ; b) "+F(a+" \\cdot "+(2*t+a)+" = "+a*(2*t+a))+" ; c), d) "+F("A = "+2*a+"x + "+a*a+" = B")+" : A et B sont équivalentes (le calcul le prouve, l'essai seul ne suffisait pas).");},
()=>{const k=R.int(2,5),t=R.int(2,4),A=(t+k)**2,B=t*t+k*k;
return P(pk(NOMS)+" affirme que "+F("(x + "+k+")^2 = x^2 + "+k*k)+" pour tout "+F("x")+".",[["a) Valeur de (x + "+k+")² pour x = 0",k*k],["b) Valeur de x² + "+k*k+" pour x = 0",k*k],["c) Valeur de (x + "+k+")² pour x = "+t,A],["d) Valeur de x² + "+k*k+" pour x = "+t,B]],
["Pour x = 0, les deux valent "+k*k+" : est-ce une preuve ?","Un seul contre-exemple suffit pour montrer que c'est faux."],
"a) et b) "+F(k*k)+" : l'essai marche, mais ne prouve rien ; c) "+F(A)+" ; d) "+F(B)+" : c'est un contre-exemple, l'affirmation est fausse (il manque "+F(2*k+"x")+").");},
];

reg([
{id:"litecr",theme:"fa",label:"Règles et conventions d'écriture",ex:"3 \\cdot x \\cdot x \\cdot y = 3x^2y",CH:[11],lv:EC,probs:ECP,
hint:"On n'écrit pas le signe · devant une lettre ; le nombre se place devant, les lettres ensuite (ordre alphabétique) ; des lettres égales multipliées s'écrivent avec un exposant : x · x · x = x³. L'exposant ne porte que sur ce qui le précède : 3x² = 3 · x · x, mais (3x)² = 9x².",
lesson:["Règles et conventions d'écriture","Une expression littérale s'écrit de façon courte, avec des règles que tout le monde suit.",
"On n'écrit pas le signe de multiplication devant une lettre ou une parenthèse : \\(3 \\cdot x = 3x\\), \\(2 \\cdot (x + 1) = 2(x + 1)\\). Le coefficient (le nombre) se place devant, puis les lettres dans l'ordre alphabétique : \\(y \\cdot 4 \\cdot x = 4xy\\). Un produit de lettres égales s'écrit avec un exposant : \\(x \\cdot x \\cdot x = x^3\\). On n'écrit ni le coefficient 1 ni l'exposant 1 : \\(1x = x\\), \\(-1x = -x\\). Un exposant ne porte que sur ce qui le précède immédiatement : \\(3x^2 = 3 \\cdot x \\cdot x\\), alors que \\((3x)^2 = 9x^2\\) et \\(-x^2 = -(x^2)\\). Vocabulaire du monôme \\(-5a^2b\\) : coefficient \\(-5\\), partie littérale \\(a^2b\\), degré \\(2 + 1 = 3\\) ; deux monômes semblables ont la même partie littérale.",
["\\(2 \\cdot a \\cdot (-3) \\cdot b \\cdot a = -6a^2b\\) : coefficient \\(-6\\), degré 3.","Pour \\(x = -2\\) : \\(-3x^2 = -3 \\cdot 4 = -12\\), mais \\((-3x)^2 = 36\\)."],
"\\(x \\cdot x = x^2\\) mais \\(x + x = 2x\\) : on multiplie ou on additionne, ce n'est pas la même écriture."],
comps:["Écrire un produit sous forme conventionnelle ; coefficient, partie littérale, degré, monômes semblables","Lire une expression (où porte l'exposant, le signe −) ; exprimer une grandeur par un monôme ; degré d'un polynôme","Calculer en plusieurs étapes : aire d'un pavé, valeur à deux lettres, problème inverse"],
act:{retiens:{regle:"Coefficient devant, lettres ensuite dans l'ordre alphabétique ; \\(x \\cdot x = x^2\\) ; pas de 1 inutile. L'exposant ne porte que sur ce qui le précède : \\(3x^2 = 3 \\cdot x \\cdot x\\).",exemple:["\\(2 \\cdot a \\cdot (-3) \\cdot b \\cdot a = -6a^2b\\).","Degré de \\(-6a^2b\\) : \\(2 + 1 = 3\\) (somme des exposants).","Monôme manquant : \\(\\ldots \\cdot 3ab^2 = 24a^4b^3\\) : \\(24 \\div 3 = 8\\), exposants \\(4 - 1 = 3\\) et \\(3 - 2 = 1\\), c'est \\(8a^3b\\).","Quotient : \\(18a^3b^2 \\div 6ab = 3a^2b\\) (on divise les coefficients, on soustrait les exposants).","Valeur de \\(-3a^2\\) pour \\(a = -5\\) : le carré ne porte que sur \\(a\\), \\(-3 \\cdot (-5)^2 = -3 \\cdot 25 = -75\\)."],piege:"\\(x + x = 2x\\), mais \\(x \\cdot x = x^2\\)."},

plus:[{d:"Par quel monôme faut-il multiplier \\(6a^2b\\) pour obtenir \\(-42a^3b^4\\) ? Il s'écrit \\(k a b^3\\) : tape \\(k\\).",ans:-7,ok:"\\(-42 \\div 6 = -7\\) ; pour chaque lettre, on soustrait les exposants : \\(a^3 \\div a^2 = a\\), \\(b^4 \\div b = b^3\\). C'est \\(-7ab^3\\).",no:"Divise les coefficients : \\((-42) \\div 6\\). Attention au signe."}],
predict:{q:"\\(2x \\cdot 3x\\) s'écrit…",choices:["\\(6x^2\\)","\\(6x\\)","\\(5x^2\\)"],good:0,why:"On multiplie les coefficients (\\(2 \\cdot 3 = 6\\)) et les lettres (\\(x \\cdot x = x^2\\))."},
defis:["Écris \\(4 \\cdot y \\cdot (-2) \\cdot y \\cdot y\\) sous la forme \\(k y^3\\) : tape \\(k\\).","Tape le degré du monôme \\(5a^2 \\cdot b \\cdot a\\)."],
play:toi(["Multiplie les nombres : 4 · (−2).","Écris d'abord le monôme : a² · a = a³, puis ajoute l'exposant de b."],[W(-8,"4 · (−2) = −8 : \\(-8y^3\\)."),W(4,"5a³b : degré 3 + 1 = 4.")])}},
{id:"litinterp",theme:"fa",label:"Interpréter une expression littérale",ex:"2L + 2l \\to \\text{périmètre}",CH:[11],lv:IN,probs:INP,
hint:"Remplace les lettres par ce qu'elles représentent et lis l'expression comme une phrase : 2L + 2l, c'est deux longueurs et deux largeurs, donc le tour du rectangle. Pour vérifier, essaie avec des nombres simples.",
lesson:["Interpréter une expression littérale","Une expression littérale raconte un calcul : on peut la lire dans la situation.",
"Chaque lettre représente une grandeur (une longueur, un prix, un âge, un nombre entier). Pour interpréter une expression, on lit chaque morceau dans la situation : dans un rectangle de longueur \\(L\\) et de largeur \\(l\\), \\(2L + 2l\\) additionne deux longueurs et deux largeurs (le périmètre), \\(L \\cdot l\\) est l'aire. Dans une formule comme \\(P = 2{,}5k + 6\\), le coefficient \\(2{,}5\\) dit de combien \\(P\\) augmente quand \\(k\\) augmente de 1, et \\(6\\) est la part fixe. Pour choisir la bonne expression, on vérifie avec des valeurs simples, et on fait attention aux parenthèses : « le double de \\(n + 1\\) » s'écrit \\(2(n + 1)\\).",
["Avec \\(n\\) entier : \\(2n + 1\\) est un nombre impair ; \\(n(n + 1)\\) est le produit de deux entiers consécutifs.","\\(P = 2{,}5k + 6\\) : passer de 10 à 14 km fait augmenter le prix de \\(4 \\cdot 2{,}5 = 10\\) CHF."],
"Une partie fixe (inscription, prise en charge) n'est payée qu'une fois : elle n'est pas multipliée."],
comps:["Dire ce que représente une expression (figure, nombre entier)","Interpréter une expression (prix, âges) ; choisir l'expression d'une situation ; sens d'un coefficient","Traduire un programme ou une situation en expression ; compter les expressions justes"],
act:{retiens:{regle:"On lit l'expression dans la situation, morceau par morceau. Un coefficient dit de combien le résultat change quand la lettre augmente de 1 ; un terme seul est une part fixe.",exemple:["Rectangle : \\(2L + 2l\\) = périmètre, \\(L \\cdot l\\) = aire.","\\(P = 2{,}5k + 6\\) : chaque km coûte 2,50 CHF, la prise en charge 6 CHF.","Deux valeurs : 4 jours → 62 CHF, 9 jours → 122 CHF ; \\(a = 60 \\div 5 = 12\\), puis \\(b = 62 - 4 \\cdot 12 = 14\\).","Si \\(n\\) est un entier, alors \\(n - 1\\) le précède et \\(n + 1\\) le suit : \\((n - 1) + n + (n + 1) = 3n\\) est la somme de trois entiers consécutifs.","Deux programmes : \\(3x - 5 = 2(x + 1)\\) donne \\(x = 7\\)."],piege:"\\(2n + 1\\) (le nombre qui suit le double) n'est pas \\(2(n + 1)\\) (le double du nombre qui suit)."},
predict:{q:"Un rectangle a pour longueur L et pour largeur l. Que représente \\(L \\cdot l\\) ?",choices:["son aire","son périmètre","sa diagonale"],good:0,why:"Longueur fois largeur : c'est l'aire. Le périmètre est \\(2L + 2l\\)."},
defis:["Un taxi coûte \\(P = 2{,}5k + 6\\) CHF pour \\(k\\) km. Tape de combien le prix augmente quand on passe de 10 km à 14 km.","Avec \\(n = 7\\), tape la valeur de \\(n(n + 1)\\) (le produit de deux entiers consécutifs)."],
play:toi(["4 km de plus, à 2,50 CHF chacun ; les 6 CHF ne changent pas.","7 · 8."],[W(10,"4 · 2,5 = 10 CHF : la prise en charge ne compte qu'une fois."),W(56,"7 · 8 = 56.")]),

plus:[{d:"Location de kayak : \\(P = a \\cdot h + b\\). Pour 3 h, on paie 47 CHF ; pour 7 h, 87 CHF. Tape \\(a\\), le prix d'une heure.",ans:10,ok:"4 h de plus coûtent \\(87 - 47 = 40\\) CHF : \\(a = 40 \\div 4 = 10\\). Puis \\(b = 47 - 3 \\cdot 10 = 17\\).",no:"De 3 h à 7 h : combien d'heures de plus, et combien de CHF de plus ?"},
{d:"Programme A : « × 3, puis − 5 ». Programme B : « + 1, puis × 2 ». Pour quel nombre donnent-ils le même résultat ?",ans:7,ok:"\\(3x - 5 = 2(x + 1) = 2x + 2\\), donc \\(x = 7\\) : \\(3 \\cdot 7 - 5 = 16\\) et \\(2 \\cdot 8 = 16\\).",no:"Écris les deux expressions, \\(3x - 5\\) et \\(2(x + 1)\\), puis cherche quand elles sont égales."}]}},
{id:"litequiv",theme:"fa",label:"Reconnaître des expressions équivalentes",ex:"(x - 3)^2 = (3 - x)^2",CH:[11],lv:EQ,probs:EQP,
hint:"Deux expressions sont équivalentes si elles ont la même valeur pour TOUTES les valeurs des lettres : on le montre en développant et en réduisant les deux. Pour montrer qu'elles ne le sont pas, un seul contre-exemple suffit. Un essai qui marche ne prouve rien.",
lesson:["Reconnaître des expressions équivalentes","Deux expressions sont équivalentes si elles donnent la même valeur pour toutes les valeurs de \\(x\\).",
"Pour montrer que deux expressions sont équivalentes, on les développe et on les réduit : si on obtient la même forme réduite, elles sont égales pour toutes les valeurs. Exemple : \\((x - 3)^2 = x^2 - 6x + 9\\) et \\((3 - x)^2 = 9 - 6x + x^2\\) : équivalentes. Pour montrer que deux expressions ne sont pas équivalentes, il suffit d'UNE valeur qui donne deux résultats différents (un contre-exemple) : pour \\(x = 1\\), \\((x + 3)^2 = 16\\) mais \\(x^2 + 9 = 10\\). Attention : un essai qui donne la même valeur ne prouve rien (pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent toutes deux 9).",
["\\(2(x + 3) - x\\), \\(x + 6\\) et \\(3x - (2x - 6)\\) sont équivalentes : toutes se réduisent à \\(x + 6\\).","\\(2x + 3\\) et \\(5x\\) : pour \\(x = 0\\), 3 et 0. Pas équivalentes."],
"\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque le terme \\(6x\\)."],
comps:["Reconnaître une expression équivalente ; un essai réussi ne prouve rien","Contre-exemple numérique ; trouver l'intrus ; vrai ou faux justifié","Compter les expressions équivalentes ; trouver une forme équivalente"],
act:{retiens:{regle:"Équivalentes : égales pour toutes les valeurs de \\(x\\), donc même forme réduite (on développe et on réduit). Pas équivalentes : un seul contre-exemple suffit. Un essai qui marche ne prouve rien.",exemple:["\\((x - 3)^2\\) et \\((3 - x)^2\\) : toutes deux \\(x^2 - 6x + 9\\).","\\((x + 3)^2\\) et \\(x^2 + 9\\) pour \\(x = 1\\) : 16 et 10.","« Pour quelle valeur \\(A = B\\) ? » : on développe et on résout, \\((x + 3)^2 = x^2 + 15\\) donne \\(6x + 9 = 15\\), \\(x = 1\\).","Trouver \\(k\\) : on développe et on réduit, \\((x + 4)^2 - x(x + 8) = 16\\)."],piege:"Pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent 9 : ça ne prouve pas qu'elles sont équivalentes."},

predict:{q:"Pour \\(x = 0\\), \\((x + 3)^2\\) et \\(x^2 + 9\\) valent toutes deux 9. Sont-elles équivalentes, c'est-à-dire égales pour toutes les valeurs de \\(x\\) ?",choices:["non","oui"],good:0,why:"Essaie \\(x = 1\\) : 16 et 10. Un seul contre-exemple suffit pour dire « non ». L'essai \\(x = 0\\), lui, ne prouvait rien."},


defis:["Tape la valeur de \\((x + 2)^2 - (x^2 + 4)\\) pour \\(x = 3\\).","\\((x + 5)^2 - (x - 5)^2\\) est équivalente à \\(k \\cdot x\\). Tape \\(k\\)."],
play:toi(["(3 + 2)² = 25 et 3² + 4 = 13.","Développe : (x² + 10x + 25) − (x² − 10x + 25)."],[W(12,"25 − 13 = 12, pas 0 : elles ne sont pas équivalentes."),W(20,"10x + 10x = 20x : k = 20.")]),
plus:[{d:"\\(A = (x + 3)^2\\) et \\(B = x^2 + 15\\) ne sont pas équivalentes. Pour quelle valeur de \\(x\\) ont-elles pourtant la même valeur ?",ans:1,ok:"\\(A = x^2 + 6x + 9\\). \\(A = B\\) : les \\(x^2\\) s'annulent, \\(6x + 9 = 15\\), \\(x = 1\\) (\\(A = B = 16\\)).",no:"Développe A, écris \\(A = B\\) : les \\(x^2\\) s'annulent ; résous."},
{d:"\\((x + 4)^2 - x(x + 8)\\) ne dépend pas de \\(x\\) : elle vaut un nombre \\(k\\). Tape \\(k\\).",ans:16,ok:"\\(x^2 + 8x + 16 - (x^2 + 8x) = 16\\).",no:"Développe les deux morceaux ; le « − » change les signes de \\(x(x + 8)\\) développé."}]}},
]);
if(typeof ORDRE!=="undefined"&&ORDRE.CO)Object.assign(ORDRE.CO,{litecr:42.2,litinterp:42.4,litequiv:42.6});
if(typeof ORDRE_THEME!=="undefined"&&ORDRE_THEME.CO_BY)Object.assign(ORDRE_THEME.CO_BY,{litecr:{11:"11C05"},litinterp:{11:"11C05"},litequiv:{11:"11C05"}});
const JS=globalThis.JJ_SUB&&globalThis.JJ_SUB["CO.11C05"];
if(JS&&JS[0]&&!JS[0].ids.includes("litecr"))JS[0].ids.splice(1,0,"litecr","litinterp","litequiv");



if(typeof VARX!=="undefined"){
const hit=(ctxs)=>(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
const old=(id,lv,ctxs)=>()=>{const h=hit(ctxs);for(let t=0;t<150;t++){let q=null;try{q=GEN[id](lv);}catch(e){q=null;}if(q&&h(q.ctx))return q;}return null;};
const add11=(id,lv,fns)=>{const f=()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q){q.co=[11];return q;}}return GEN[id](lv);};
f.co=[11];f.only=true;f.lv11=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).filter((g)=>!(g.only&&g.co&&g.co.includes(11))).concat([f]);};

const litPave=()=>{const k1=R.int(2,5),k2=R.int(2,5),k3=R.int(2,6);if(k1===k2)return null;
const A=2*k1*k2,B=2*(k1+k2)*k3,e=A+"*a^2+"+B+"*a*b";
return red(QX("Un pavé droit a pour dimensions "+F(k1+"a")+", "+F(k2+"a")+" et "+F(k3+"b")+". Exprime l'aire totale de ses six faces, réduite.",e,
"Faces : "+F(k1+"a \\cdot "+k2+"a = "+k1*k2+"a^2")+", "+F(k1+"a \\cdot "+k3+"b = "+k1*k3+"ab")+", "+F(k2+"a \\cdot "+k3+"b = "+k2*k3+"ab")+", chacune deux fois : "+F("2("+k1*k2+"a^2 + "+k1*k3+"ab + "+k2*k3+"ab) = "+A+"a^2 + "+B+"ab")+".",
{ctx:"aire-pave",guide:[GX("Aire de la face "+F(k1+"a")+" sur "+F(k2+"a")+" (un monôme) :",k1*k2+"*a^2",F(k1*k2+"a^2")+"."),GX("Aires des faces "+F(k1+"a")+" sur "+F(k3+"b")+" et "+F(k2+"a")+" sur "+F(k3+"b")+", additionnées et réduites :",(k1+k2)*k3+"*a*b",F(k1*k3+"ab + "+k2*k3+"ab = "+(k1+k2)*k3+"ab")+"."),
GX("Aire totale (chaque face compte deux fois), réduite :",e,F(A+"a^2 + "+B+"ab")+".")],
traps:[TX(k1*k2+"*a^2+"+(k1+k2)*k3+"*a*b","Ce sont trois faces : chaque face a sa face opposée, de même aire."),TX(k1*k2*k3+"*a^2*b","C'est le volume ; on demande l'aire des faces.")]}));};
const litVal2=()=>{const a=R.int(2,3),b=R.int(2,4),t1=-a*a*b,t2=-2*a*b*b,t3=-a*a*b*b,v=t1+t2+t3;
return QN("Calcule "+F("-x^2y + 2xy^2 - (xy)^2")+" pour "+F("x = -"+a)+" et "+F("y = "+b)+".",v,
F("-(-"+a+")^2 \\cdot "+b+" + 2 \\cdot (-"+a+") \\cdot "+b+"^2 - ((-"+a+") \\cdot "+b+")^2 = "+t1+" "+(t2<0?"- "+-t2:"+ "+t2)+" - "+-t3+" = "+v)+".",
{ctx:"valeur-2l",guide:[GR("Premier terme "+F("-x^2y")+" : l'exposant porte seulement sur "+F("x")+". Valeur ?",t1,F("-("+a*a+") \\cdot "+b+" = "+t1)+"."),
GR("Deuxième terme "+F("2xy^2")+" ?",t2,F("2 \\cdot (-"+a+") \\cdot "+b*b+" = "+t2)+"."),GR("Troisième terme "+F("-(xy)^2")+" ?",t3,F("-("+-a*b+")^2 = "+t3)+"."),GR("Total ?",v,F(v)+".")],
traps:[TR(v-2*t1,F("-x^2")+" : on élève "+F("x")+" au carré, puis on prend l'opposé ; "+F("-(-"+a+")^2 = -"+a*a)+"."),TR(v-2*t3,"Le carré de "+F("xy")+" est positif ; le « − » devant le change en négatif.")]});};
const litInv=()=>{const k=R.int(2,4),m=R.int(1,3),v=pk(["a","b","y"]),e=k**3+"*"+v+"^"+3*m,ar=k+"*"+v+(m>1?"^"+m:"");
const vm=(c,p)=>F(c+v+(p>1?"^{"+p+"}":""));
return red(QX("L'aire d'une face d'un cube vaut "+vm(k*k,2*m)+". Exprime le volume de ce cube par un monôme, écrit le plus simplement possible.",e,
"La face est un carré : "+F("("+k+v+(m>1?"^{"+m+"}":"")+")^2 = "+k*k+v+"^{"+2*m+"}")+", donc l'arête mesure "+vm(k,m)+". Volume : "+F("("+k+v+(m>1?"^{"+m+"}":"")+")^3 = "+k**3+v+"^{"+3*m+"}")+".",
{ctx:"cube-inverse",guide:[GR("Quel nombre, élevé au carré, donne "+F(k*k)+" ?",k,F(k+"^2 = "+k*k)+"."),GX("L'arête du cube (le monôme dont le carré est "+vm(k*k,2*m)+") :",ar,vm(k,m)+" : en élevant au carré, on double l'exposant."),
GX("Le volume (arête au cube) :",e,vm(k**3,3*m)+".")],
traps:[TX(k**3+"*"+v+"^"+(m+2),"Au cube, on multiplie l'exposant par 3 ("+F("("+v+"^{"+m+"})^3 = "+v+"^{"+3*m+"}")+"), on ne lui ajoute pas 2."),TX(3*k+"*"+v+"^"+3*m,"Tu as multiplié le coefficient par 3 : il est au cube (multiplié trois fois par lui-même)."),TX(k**3*6+"*"+v+"^"+3*m,"C'est un volume, pas une aire totale.")]}));};
add11("litecr",1,[old("litecr",1,["choix-ecriture"]),old("litecr",1,["partie-litterale"]),old("litecr",1,["ecrire-court"]),old("litecr",1,["degre"]),old("litecr",2,["semblable","semblable-oppose"])]);
add11("litecr",2,[old("litecr",2,["erreur"]),old("litecr",2,["ecrire-long"]),old("litecr",2,["lire-*"]),old("litecr",3,["degre-poly"]),old("litecr",3,["monome-*"]),old("litecr",3,["quelle-vaut"]),()=>litVal2()]);
add11("litinterp",1,[old("litinterp",1,["sens-cercle","sens-cube"]),old("litinterp",1,["sens-rect"]),old("litinterp",2,["sens-entiers"])]);




const litMonManq=()=>{const k=R.int(2,5),p=R.int(1,3),q=R.int(1,2),r=R.int(1,3),t=R.int(0,2),m=nz(-5,5);if(Math.abs(m)<2)return null;
const A=[["a",p],["b",q]],Mm=[["a",r],["b",t]],C=[["a",p+r],["b",q+t]],e=mP(m,Mm);
return red(QX("Par quel monôme faut-il multiplier "+F(mT(-k,A))+" pour obtenir "+F(mT(-k*m,C))+" ?",e,
"Coefficient : "+F(dec(-k*m)+" : ("+-k+") = "+m)+" ; exposants : on soustrait ("+F("a^{"+(p+r)+"} : a^{"+p+"} = a^{"+r+"}")+(t?", "+F("b^{"+(q+t)+"} : b^{"+q+"} = b^{"+t+"}"):", "+F("b")+" a déjà le bon exposant")+"). Le monôme cherché est "+F(mT(m,Mm))+".",
{ctx:"monome-manquant",guide:[GR("Plan : coefficient, puis chaque lettre. Par quel nombre multiplier "+F(-k)+" pour obtenir "+F(-k*m)+" ?",m,F(m)+"."),GX("Le monôme cherché (exposants : on soustrait) :",e,F(mT(m,Mm))+".")],
traps:[TX(mP(-m,Mm),"Attention au signe : "+F("("+-k+") \\cdot ("+m+") = "+-k*m)+"."),TX(mP(m,[["a",p+r+p],["b",q+t+q]]),"En multipliant, on ADDITIONNE les exposants : pour trouver le monôme manquant, on les soustrait.")]}));};
const interpProg=()=>{const a=R.int(2,5),b=R.int(2,9),c=R.int(2,4),d=R.int(1,12);if(c*b===d)return null;const e=a*c+"*n"+(c*b-d>0?"+":"")+(c*b-d);
return red(QX("Programme de calcul : « Choisis un nombre "+F("n")+". Multiplie-le par "+a+". Ajoute "+b+". Multiplie le résultat par "+c+". Soustrais "+d+". » Écris le résultat en fonction de "+F("n")+", réduit.",e,
F(c+"("+a+"n + "+b+") - "+d+" = "+a*c+"n + "+c*b+" - "+d+" = "+a*c+"n"+sg(c*b-d))+".",
{ctx:"programme-red",guide:[GX("Plan : traduis le programme dans l'ordre ; le résultat qu'on multiplie va entre parenthèses :",c+"*("+a+"*n+"+b+")-"+d,F(c+"("+a+"n + "+b+") - "+d)+"."),GX("Développe et réduis :",e,F(a*c+"n"+sg(c*b-d))+".")],
traps:[TX(a*c+"*n+"+(b-d),"On multiplie TOUT le résultat par "+c+" : le "+b+" aussi."),TX(a+"*n+"+(c*b-d),"Le "+c+" multiplie aussi "+F(a+"n")+".")]}));};
const interpRect=()=>{const k=pk([2,3]),b=R.int(2,9),e=(2*k+2)+"*x+"+2*b;
return red(QX("Un rectangle a une largeur de "+F("x")+" cm ; sa longueur mesure "+b+" cm de plus que "+(k===2?"le double":"le triple")+" de sa largeur. Écris son périmètre (en cm), réduit.",e,
"Longueur : "+F(k+"x + "+b)+" ; périmètre : "+F("2(x + "+k+"x + "+b+") = "+(2*k+2)+"x + "+2*b)+".",
{ctx:"perim-rel",guide:[GX("Plan : la longueur d'abord. Longueur ?",k+"*x+"+b,F(k+"x + "+b)+"."),GX("Périmètre = 2 · (largeur + longueur), réduit :",e,F((2*k+2)+"x + "+2*b)+".")],
traps:[TX((k+1)+"*x+"+b,"Ça, c'est un demi-périmètre : multiplie par 2."),TX("x*("+k+"*x+"+b+")","Ça, c'est l'aire. Le périmètre est la longueur du tour.")]}));};
const interpInv=()=>{const[nom,u,v,a,b,x1,x2]=pk([["un forfait de téléphone","m","mois",R.int(9,25),10*R.int(2,8),3,6],["la location d'un vélo électrique","h","heures",R.int(12,18),R.int(10,20),2,5],["un abonnement de fitness","m","mois",R.int(35,60),10*R.int(5,9),2,4]]);
const P1=a*x1+b,P2=a*x2+b,e=a+"*"+u+"+"+b;
return red(QX("Le prix de "+nom+" est de la forme "+F("P = a \\cdot "+u+" + b")+" (en CHF ; "+F(u)+" = nombre de "+v+", "+F("b")+" = frais fixes). Pour "+x1+" "+v+", on paie "+P1+" CHF ; pour "+x2+" "+v+", "+P2+" CHF. Écris "+F("P")+" en fonction de "+F(u)+".",e,
"En "+(x2-x1)+" "+v+" de plus, on paie "+F(P2+" - "+P1+" = "+(P2-P1))+" CHF de plus, donc "+F("a = "+(P2-P1)+" : "+(x2-x1)+" = "+a)+" ; "+F("b = "+P1+" - "+a+" \\cdot "+x1+" = "+b)+". Donc "+F("P = "+a+u+" + "+b)+".",
{ctx:"coef-inverse",guide:[GR("Plan : "+F("a")+" (prix par unité) d'abord. De combien le prix augmente-t-il entre "+x1+" et "+x2+" "+v+" ?",P2-P1,F(P2-P1)+" CHF."),GR(F("a")+" = ?",a,F((P2-P1)+" : "+(x2-x1)+" = "+a)+"."),GR("Pour "+x1+" "+v+", que vaut la partie "+F("a \\cdot "+u)+" (sans les frais fixes) ?",a*x1,F(a+" \\cdot "+x1+" = "+a*x1)+" CHF."),GR(F("b")+" = ?",b,F(P1+" - "+a*x1+" = "+b)+"."),GX(F("P")+" en fonction de "+F(u)+" :",e,F(a+u+" + "+b)+".")],
traps:[TX((P2-P1)+"*"+u+"+"+b,F(P2-P1)+" CHF, c'est pour "+(x2-x1)+" "+v+" de plus : divise pour avoir le prix d'une unité."),TX(P1/ x1+"*"+u,"Il y a des frais fixes : le prix n'est pas proportionnel au nombre de "+v+".")]}));};


const interpDeuxProg=()=>{for(let t=0;t<400;t++){const a=R.int(2,4),b=R.int(1,6),c=R.int(2,3),d=R.int(1,9),f=R.int(2,9),e=R.int(1,9),A1=a*c,A0=c*b-d,num=f*e-A0,den=A1-f;
if(!den||num%den)continue;const n0=num/ den;if(!n0||Math.abs(n0)>12||n0===1||A0===0||[a,b,c,d,e,f].includes(Math.abs(n0)))continue;
const exA=A1+"*n"+(A0>0?"+":"")+A0,exB=f+"*n+"+f*e,sA=A1+"n"+sg(A0),sB=f+"n + "+f*e,dT=den===1?"n":den===-1?"-n":den+"n";
return QN("Programme A : « Choisis un nombre. Multiplie-le par "+a+". Ajoute "+b+". Multiplie le résultat par "+c+". Soustrais "+d+". »<br>Programme B : « Choisis un nombre. Ajoute "+e+". Multiplie le résultat par "+f+". »<br>Quel nombre faut-il choisir au départ pour que les deux programmes donnent le même résultat ?",n0,
"On note "+F("n")+" le nombre de départ. A : "+F(c+"("+a+"n + "+b+") - "+d+" = "+sA)+" ; B : "+F(f+"(n + "+e+") = "+sB)+". Même résultat : "+F(sA+" = "+sB)+(den===1?"":", "+F(dT+" = "+num))+", "+F("n = "+n0)+". Contrôle : A donne "+F(A1*n0+A0)+" et B donne "+F(f*(n0+e))+".",
{ctx:"programmes-egaux",guide:[GX("Plan : on note "+F("n")+" le nombre de départ et on écrit chaque programme en fonction de "+F("n")+". Programme A, réduit :",exA,F(c+"("+a+"n + "+b+") - "+d+" = "+sA)+"."),
GX("Programme B, réduit :",exB,F(f+"(n + "+e+") = "+sB)+"."),GR("Résous "+F(sA+" = "+sB)+" : "+F("n")+" = ?",n0,(den===1?"":F(dT+" = "+num)+", ")+F("n = "+n0)+".")],
traps:[TR(A1*n0+A0,"C'est le résultat commun des deux programmes ; on demande le nombre de départ."),TR((f*e-(b-d))/(A1-f),"« Multiplie le résultat par "+c+" » multiplie tout ce qui précède, le "+b+" ajouté compris : "+F(c+"("+a+"n + "+b+")")+".")],

hint:"Écris chaque programme avec n : « multiplie le résultat » met des parenthèses autour de tout ce qui précède. Puis égale les deux expressions et résous l'équation."});}return null;};

const eqDev=()=>{const k=R.int(2,7),b=R.int(2,9),v=pk(["x","a","y"]);if(k===b)return null;
return QC("Laquelle de ces expressions est égale à "+F(k+"("+b+" - "+v+")")+" pour toutes les valeurs de "+F(v)+" ?",[[F("-"+k+v+" + "+k*b),""],[F(k+v+" - "+k*b),"Tu as inversé les signes : détermine le signe de chaque produit ("+F(k+" \\cdot "+b)+", puis "+F(k+" \\cdot (-"+v+")")+")."],[F(k*b+" - "+v),"Le "+k+" multiplie aussi "+F(v)+"."],[F("-"+k+v+" + "+b),"Le "+k+" multiplie aussi le "+b+"."]],
"On développe : "+F(k+"("+b+" - "+v+") = "+k*b+" - "+k+v)+", qu'on peut écrire "+F("-"+k+v+" + "+k*b)+" (on peut changer l'ordre des termes, chacun avec son signe).",{ctx:"egale-dev",guide:[]});};
const eqRed=()=>{const a=R.int(2,7),b=R.int(2,9),c=R.int(2,6),v=pk(["x","a","n"]);
return QC("Laquelle de ces expressions est égale à "+F(a+v+" + "+b+" + "+c+v)+" ?",[[F((a+c)+v+" + "+b),""],[F((a+b+c)+v),"On n'additionne pas un nombre et un terme en "+F(v)+"."],[F(a+v+" + "+(b+c)),"Le "+c+" est un terme en "+F(v)+" : il va avec "+F(a+v)+"."],[F((a+c)+v+"^2 + "+b),"En additionnant "+F(a+v)+" et "+F(c+v)+", l'exposant ne change pas."]],
"On réduit les termes semblables : "+F(a+v+" + "+c+v+" = "+(a+c)+v)+".",{ctx:"egale-red",guide:[]});};

const litPaveH=()=>{const k=R.int(2,4),m=R.int(2,5),p=R.int(0,1),q=R.int(1,2),H=[["a",p],["b",q]],V=[["a",2+p],["b",q]],c=k*k*m;
return red(QX("Un pavé droit a une base carrée de côté "+F(k+"a")+" et un volume de "+F(mT(c,V))+". Exprime sa hauteur par un monôme, écrit le plus simplement possible.",mP(m,H),
"Aire de la base : "+F("("+k+"a)^2 = "+k*k+"a^2")+". Hauteur = volume ÷ aire de la base : "+F(mT(c,V)+" \\div "+k*k+"a^2 = "+mT(m,H))+" (on divise les coefficients, on soustrait les exposants).",
{ctx:"pave-hauteur",guide:[GX("Plan : volume = aire de la base · hauteur. Aire de la base (un monôme) :",k*k+"*a^2",F("("+k+"a)^2 = "+k*k+"a^2")+"."),GR("Coefficient de la hauteur : "+F(c+" \\div "+k*k)+" = ?",m,F(m)+"."),GX("La hauteur (exposants : on soustrait) :",mP(m,H),F(mT(m,H))+".")],
traps:[TX(mP(k*m,[["a",1+p],["b",q]]),"La base est un CARRÉ : son aire est "+F("("+k+"a)^2")+", pas "+F(k+"a")+"."),TX(mP(m,[["a",4+p],["b",q]]),"On divise : les exposants se soustraient, ils ne s'additionnent pas."),TX(mP(c/ k,[["a",1+p],["b",q]]),"L'aire de la base est "+F(k*k+"a^2")+" : le coefficient aussi est au carré.")]}));};
add11("litecr",3,[litPave,litPaveH,litInv,litMonManq]);
add11("litinterp",2,[old("litinterp",1,["sens-prix","sens-age"]),old("litinterp",2,["coef-*"]),old("litinterp",2,["quelle-expr-entiers","quelle-expr-taxi"]),old("litinterp",3,["sens-*"]),old("litinterp",3,["programme-inverse"]),
old("litinterp",3,["programme"]),old("litinterp",2,["quelle-expr-cinema","quelle-expr-rectangle"]),old("litinterp",3,["compte-justes-*"]),interpProg]);

const interpQte=()=>{const C=pk([["taxi","Un taxi","k","kilomètres","km"],["velo","La location d'un vélo électrique","h","heures","h"],["fitness","Un abonnement de fitness","m","mois","mois"]]);
const[a,b,n]=C[0]==="taxi"?[pk([2.5,3,3.5]),R.int(5,8),2*R.int(3,10)]:C[0]==="velo"?[R.int(8,15),R.int(10,20),R.int(2,7)]:[R.int(40,80),10*R.int(6,10),R.int(3,11)];
const P=+(a*n+b).toFixed(2),da=dec(a);
return QN(C[1]+" coûte "+F("P = "+da+C[2]+" + "+b)+" CHF, où "+F(C[2])+" est le nombre de "+C[3]+". "+pk(NOMS)+" a payé "+F(dec(P))+" CHF. À combien de "+C[3]+" ce prix correspond-il ?",n,
"Le terme "+b+" est la part fixe, payée une fois : il reste "+F(dec(P)+" - "+b+" = "+dec(+(P-b).toFixed(2)))+" CHF pour les "+C[3]+", à "+da+" CHF chacun : "+F(dec(+(P-b).toFixed(2))+" \\div "+da+" = "+n)+".",
{ctx:"coef-quantite",guide:[GR("Plan : on retire d'abord la part fixe. Combien reste-t-il pour les "+C[3]+" (CHF) ?",+(P-b).toFixed(2),F(dec(P)+" - "+b+" = "+dec(+(P-b).toFixed(2)))+"."),GR("Nombre de "+C[3]+" ?",n,F(dec(+(P-b).toFixed(2))+" \\div "+da+" = "+n)+".")],
traps:[TR(+(P/ a).toFixed(2),"La part fixe de "+b+" CHF n'est payée qu'une fois : retire-la avant de diviser."),TR(+((P+b)/ a).toFixed(2),"La part fixe est déjà comprise dans le prix payé : on la RETIRE.")]});};
add11("litinterp",3,[interpRect,interpInv,interpDeuxProg,interpQte]);
add11("litequiv",1,[old("litequiv",1,["conclure"]),old("litequiv",1,["un-essai"]),eqDev,eqRed]);
add11("litequiv",2,[old("litequiv",1,["contre-exemple"]),old("litequiv",2,["intrus"]),old("litequiv",2,["compte-carre"]),old("litequiv",2,["vrai-faux"]),old("litequiv",1,["egale-a"]),old("litequiv",3,["vrai-faux-3"]),old("litequiv",3,["compte-carre3"])]);
add11("litequiv",3,[old("litequiv",3,["meme-valeur"]),old("litequiv",3,["trouve-k-*"])]);
}
})();



indicesForme("litecr",{
"monome-triangle":"Aire d'un triangle = base · hauteur ÷ 2 : multiplie les deux monômes, puis divise le coefficient par 2.",
"lire-pc2":"Le carré porte sur toute la parenthèse : calcule d'abord ce qu'il y a dedans (signe compris), puis élève au carré.",
"pave-hauteur":"Volume = aire de la base · hauteur : calcule d'abord l'aire de la base carrée.",
"ecrire-court":"Regroupe les nombres d'un côté (avec leur signe) et les lettres de l'autre ; une lettre répétée devient une puissance.",
"degre":"Écris d'abord le monôme simplement (exposant de chaque lettre), puis additionne les exposants.",
"partie-litterale":"La partie littérale, ce sont seulement les lettres avec leurs exposants : compte combien de fois chaque lettre apparaît.",
"choix-ecriture":"Trois facteurs négatifs : quel est le signe du produit ? Et l'exposant de x ?",
"semblable-oppose":"Un monôme semblable a la même partie littérale ; seul le coefficient change.",
"semblable":"Un monôme semblable a la même partie littérale ; seul le coefficient change.",
"ecrire-long":"Multiplie tous les nombres avec leur signe, puis additionne les exposants de chaque lettre.",
"erreur":"Pour chaque égalité, demande-toi sur quoi porte le carré : sur tout le produit, ou seulement sur la lettre ?",
"degre-poly":"Calcule le degré de chaque terme (somme des exposants de ses lettres) ; le degré du polynôme est le plus grand.",
"lire-mc2":"Le carré porte seulement sur la lettre : calcule le carré du nombre négatif, puis multiplie par le coefficient avec son signe.",
"monome-cube-vol":"Volume d'un cube = arête au cube : le cube porte sur le nombre et sur la lettre.",
"lire-mix":"Dans le terme « −lettre² », le carré porte seulement sur la lettre ; remplace-la par le nombre entre parenthèses.",
"quelle-vaut":"Pour chaque expression, regarde sur quoi porte le carré, puis calcule pour x donné.",
"monome-cube-aire":"Un cube a six faces carrées : aire d'une face = arête au carré.",
"monome-pave":"Volume d'un pavé = produit des trois dimensions : multiplie les nombres, puis les lettres.",
"lire-c3":"Le cube porte seulement sur la lettre : calcule le cube du nombre négatif (son signe reste), puis multiplie.",
"valeur-2l":"Calcule terme par terme ; regarde sur quoi porte chaque exposant avant de remplacer.",
"monome-manquant":"Le monôme cherché est le quotient : divise les coefficients, puis soustrais les exposants lettre par lettre.",
"aire-pave":"Un pavé a trois paires de faces identiques : calcule l'aire de chaque sorte de face, puis additionne-les deux fois.",
"cube-inverse":"Trouve d'abord l'arête : quel monôme, au carré, donne l'aire d'une face ?",
});
indicesForme("litinterp",{
"coef-inverse":"Commence par a, le prix d'une unité : de combien le prix augmente-t-il entre les deux situations, et pour combien d'unités ?",
"coef-quantite":"Retire d'abord la part fixe du prix payé ; ce qui reste correspond aux unités.",
"sens-rect":"Lis l'expression comme une phrase : deux longueurs et deux largeurs, c'est le tour de quoi ?",
"programme-red":"Écris chaque étape avec n ; « multiplie le résultat » met des parenthèses autour de ce qui précède.",
"perim-rel":"Écris d'abord la longueur avec x, puis le périmètre (deux longueurs et deux largeurs).",
});
indicesForme("litequiv",{
"egale-dev":"Le facteur devant la parenthèse multiplie chacun des termes à l'intérieur.",
"un-essai":"Un seul essai où les valeurs sont égales suffit-il à prouver l'égalité pour TOUTES les valeurs de x ?",
"egale-red":"Regroupe les termes qui contiennent la lettre ; le nombre seul ne se mélange pas à eux.",
"conclure":"Une seule valeur de x où les résultats diffèrent suffit à montrer qu'elles ne sont pas équivalentes.",
"contre-exemple":"Remplace x par la valeur donnée dans A et dans B, en respectant les priorités.",
"compte-carre3":"Développe une fois l'expression de départ, puis compare chaque proposition à ce résultat.",
"vrai-faux-3":"Pour prouver « pour toutes les valeurs », il faut un calcul littéral ; vérifie aussi les signes du développement proposé.",
"vrai-faux":"Développe les deux carrés, ou pense que \\((b - a)\\) est l'opposé de \\((a - b)\\).",
"compte-carre":"Développe une fois l'expression de départ, puis compare chaque proposition à ce résultat.",
"egale-a":"Développe et réduis l'expression donnée, puis compare.",
"intrus":"Réduis chaque expression, puis repère celle qui est différente des autres.",
"meme-valeur":"Développe A, puis écris \\(A = B\\) : les \\(x^2\\) s'éliminent et il reste une équation simple.",
"trouve-k-lin":"Écris l'aire du rectangle moins celle du carré, développe chacune, puis réduis : k est le coefficient de x.",
"trouve-k-diff":"Écris la différence des deux aires, développe les deux carrés et réduis : seul un terme en x reste.",
"trouve-k-cst":"Écris l'aire du carré moins celle du rectangle, développe et réduis : les termes en x s'éliminent.",
"trouve-k-cstp":"Écris l'aire du carré moins celle du rectangle, développe et réduis : les termes en x s'éliminent.",
});


