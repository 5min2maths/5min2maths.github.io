






(function(){
if(typeof VARX==="undefined"||typeof solsetSpec==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const F=(n,d=1)=>{if(d<0){n=-n;d=-d;}const g=g2(n,d)||1;return[n/ g,d/ g];};
const fT=(x)=>(x[0]<0?"-":"")+(x[1]===1?Math.abs(x[0]):"\\frac{"+Math.abs(x[0])+"}{"+x[1]+"}");
const fC=(x)=>(x[1]===1?String(x[0]):x[0]+"/"+x[1]);
const fv=(x)=>x[0]/ x[1];
const sg=(v)=>(v<0?" - "+-v:" + "+v);
const lin=(a,b)=>(a===1?"":a===-1?"-":a)+"x"+(b?sg(b):"");
const D=(v)=>String(Math.round(v*1e6)/ 1e6).replace(".","{,}").replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");
const TR=(v,m)=>({v,m});
const Qv=(q,value,sol,o={})=>{const x={q,spec:{kind:"value",value},sol,guide:o.guide,traps:(o.traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9),ctx:o.ctx,co:[12]};if(o.canon)x.canon=o.canon;if(o.shownOk)x.shownOk=true;return x;};
const QS=(q,ivs,sol,o={})=>({q,spec:solsetSpec(ivs),sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:SolSet.show(ivs,false)});
const QX=(q,expr,sol,o={})=>({q,spec:{kind:"expr",expr},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:o.canon||expr});
const GSS=(ask,ivs,sol)=>({ask,spec:solsetSpec(ivs),sol});
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};
const L12={},T12={},C12L={};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q){q.co=[12];return q;}}return GEN[id](lv);};};


const troisFractions=()=>{for(let t=0;t<60;t++){const[d1,d2,d3]=pk([[2,3,4],[3,4,6],[2,5,10],[4,6,3],[2,3,6],[3,5,15]]),b=ri(1,4),c=R.nz(-3,3),e=ri(1,3),k=ri(1,2);

const L=(d1*d2*d3)/ g2(d1*d2,d3)/(g2(d1,d2)||1),m=[d1,d2,d3].reduce((a,x)=>(a*x)/ g2(a,x));const A=m/ d1-m/ d2-(e*m)/ d3,B=k*m+(c*m)/ d3-(b*m)/ d2;void L;if(A===0)continue;const x=F(B,A);if(x[1]>12||Math.abs(x[0])>40||x[1]===1&&R.rand()<0.5)continue;
return Qv("Résous : "+M("\\frac{x}{"+d1+"} - \\frac{x - "+b+"}{"+d2+"} = "+k+" + \\frac{"+lin(e,c)+"}{"+d3+"}")+" (valeur exacte).",fv(x),
"Dénominateur commun "+M(m)+" : "+M((m/ d1)+"x - "+(m/ d2)+"(x - "+b+") = "+k*m+" + "+(m/ d3)+"("+lin(e,c)+")")+" ; "+M((m/ d1-m/ d2)+"x + "+(b*m)/ d2+" = "+(k*m+(c*m)/ d3)+sg((e*m)/ d3).replace(/^ \+ /," + ")+"x")+" ; "+M(A+"x = "+B)+", "+M("x = "+fT(x))+".",
{ctx:"trois-fractions",canon:fC(x),guide:[GS("Dénominateur commun ?",m,M(m)+"."),GS("Après multiplication par "+M(m)+" et réduction : coefficient de "+M("x")+" (tout à gauche) ?",A,M(A)+"."),GS("Solution ?",fv(x),M(fT(x))+".")],
traps:[TR(fv(F(B+2*(b*m)/ d2,A)),"Le « − » devant la fraction porte sur tout le numérateur : "+M("-(x - "+b+") = -x + "+b)+"."),TR(fv(F(B-k*m+k,A)),"Le "+k+" est aussi multiplié par "+m+".")]});}return null;};
const reservoirFrac=()=>{for(let t=0;t<40;t++){const[p,q]=pk([[3,4],[2,3],[3,5],[5,8],[1,2]]),[r,s]=pk([[7,8],[5,6],[4,5],[9,10],[3,4]]);const d=F(r*q-p*s,q*s);if(d[0]<=0)continue;const V=d[1]*ri(2,12)*10,add=(V*d[0])/ d[1];if(!Number.isInteger(add)||V>2000)continue;
const[obj,u]=pk([["Une citerne","L"],["Un réservoir de mazout","L"],["Une cuve à vin","L"]]);
return Qv(obj+" est remplie aux "+M("\\frac{"+p+"}{"+q+"}")+". On y ajoute "+M(D(add))+" "+u+" : elle est alors remplie aux "+M("\\frac{"+r+"}{"+s+"}")+". Quelle est sa contenance (en "+u+") ?",V,
"Avec "+M("x")+" la contenance : "+M("\\frac{"+p+"}{"+q+"}x + "+add+" = \\frac{"+r+"}{"+s+"}x")+", donc "+M(fT(d)+"x = "+add)+" et "+M("x = "+D(V))+" "+u+".",
{ctx:"reservoir-frac",guide:[GS("Fraction de la cuve que représentent les "+D(add)+" "+u+" ajoutés ("+M("\\frac{"+r+"}{"+s+"} - \\frac{"+p+"}{"+q+"}")+") ?",fv(d),M(fT(d))+"."),GS("Contenance ?",V,M(add+" : "+fT(d)+" = "+D(V))+" "+u+".")],
traps:[TR(add*s/ r,"Les "+add+" "+u+" ne remplissent que la DIFFÉRENCE des deux fractions.")]});}return null;};
const echangePieces=()=>{for(let t=0;t<40;t++){const[a,b]=pk([[2,5],[1,2],[2,5],[1,5],[5,10]]),n=ri(20,150),S=(n*a*b)/(b-a);if(!Number.isInteger(S)||S%b||S>2000)continue;
return Qv("On échange une somme d'argent en pièces de "+M(a)+" CHF contre des pièces de "+M(b)+" CHF. On a alors "+M(n)+" pièces de moins. Quelle est cette somme (en CHF) ?",S,
"Avec "+M("x")+" la somme : "+M((a===1?"x":"\\frac{x}{"+a+"}")+" - \\frac{x}{"+b+"} = "+n)+", soit "+M("\\frac{"+(b-a)+"x}{"+a*b+"} = "+n)+" et "+M("x = "+D(S))+" CHF ("+S/ a+" pièces de "+a+", "+S/ b+" pièces de "+b+").",
{ctx:"echange-pieces",guide:[GS("Équation "+M((a===1?"x":"\\frac{x}{"+a+"}")+" - \\frac{x}{"+b+"} = "+n)+" : coefficient de "+M("x")+" (fraction) ?",(b-a)/(a*b),M("\\frac{1}{"+a+"} - \\frac{1}{"+b+"} = \\frac{"+(b-a)+"}{"+a*b+"}")+"."),GS("Somme ?",S,M(D(S))+" CHF.")],
traps:[TR(n*(b-a),"Chaque pièce de "+b+" CHF remplace "+b/ a+" pièces de "+a+" CHF : pose une équation."),TR(n*a*b,"On divise par "+(b-a)+".")]});}return null;};
const perpendiculaire=()=>{for(let t=0;t<40;t++){const m=pk([2,-2,3,-3,4,-4,F(1,2),F(-1,2),F(2,3),F(-2,3),F(3,2),F(-3,2)].map((x)=>(Array.isArray(x)?x:F(x)))),h=R.nz(-5,5),P=[R.nz(-6,6),R.nz(-5,5)],mp=F(-m[1],m[0]);
const bb=F(P[1]*mp[1]-mp[0]*P[0],mp[1]);if(Math.abs(bb[0]/ bb[1])>12||bb[1]>3)continue;
const mT=fT(m),mpT=fT(mp),e="("+mp[0]+"/"+mp[1]+")*x+("+bb[0]+"/"+bb[1]+")",show=(mpT==="1"?"":mpT==="-1"?"-":mpT)+"x"+(bb[0]?(bb[0]<0?" - "+fT([-bb[0],bb[1]]):" + "+fT(bb)):"");
return QX("Écris l'expression de la fonction affine dont la droite est perpendiculaire à celle de "+M("g(x) = "+(mT==="1"?"":mT==="-1"?"-":mT)+"x"+sg(h))+" et passe par "+M("P("+P[0]+" \\,;\\, "+P[1]+")")+".",e,
"Droites perpendiculaires : pentes de produit "+M("-1")+", donc "+M("m = "+mpT)+". "+M(P[1]+" = "+mpT+" \\cdot ("+P[0]+") + h")+" donne "+M("h = "+fT(bb))+" : "+M("f(x) = "+show)+".",
{ctx:"perpendiculaire",canon:show.replace(/\\frac\{(\d+)\}\{(\d+)\}/g,"$1/$2"),guide:[GS("Pente de la perpendiculaire ?",fv(mp),M(mpT)+" ("+M(mT+" \\cdot "+(mp[0]<0?"\\left("+mpT+"\\right)":mpT)+" = -1")+")."),GS("Ordonnée à l'origine ?",fv(bb),M(fT(bb))+"."),{ask:"Expression de "+M("f(x)"),spec:{kind:"expr",expr:e},sol:M(show)+"."}],
traps:[{e:"("+m[0]+"/"+m[1]+")*x+("+(P[1]*m[1]-m[0]*P[0])+"/"+m[1]+")",m:"Ça, c'est la PARALLÈLE (même pente) ; la perpendiculaire a la pente "+M("-\\frac{1}{m}")+"."}]});}return null;};
const trapezeFormule=()=>{const[f,v,e,sol,c]=pk([["S = \\frac{(a + c) \\cdot h}{2}","c","2*s/h-a","c = \\frac{2S}{h} - a","trapeze-formule"],["S = \\frac{(a + c) \\cdot h}{2}","h","2*s/(a+c)","h = \\frac{2S}{a + c}","trapeze-formule"],["E = m g h + \\frac{m v^2}{2}","h","(e-m*v^2/2)/(m*g)","h = \\frac{E - \\frac{mv^2}{2}}{mg}","energie-formule"],["C = k(1 + t)^2","t","sqrt(c/k)-1","t = \\sqrt{\\frac{C}{k}} - 1","interets-formule"]]);
return Object.assign(QX("Dans la formule "+M(f)+", exprime "+M(v)+" en fonction des autres lettres. (Écris par exemple « "+v+" = … » ou seulement l'expression ; toutes les grandeurs sont positives.)",e,M(sol)+".",
{ctx:c,guide:[{ask:"Expression de "+M(v),spec:{kind:"expr",expr:e,pos:true},sol:M(sol)+"."}]}),{spec:{kind:"expr",expr:e,pos:true}});};
const chiffres3=()=>{for(let t=0;t<40;t++){const u=ri(1,9),k=ri(2,3),dd=ri(-1,2),d=k*u+dd;if(d<1||d>9||d===u)continue;const N=10*d+u,diff=9*(d-u);
return Qv("Un nombre de deux chiffres est tel que son chiffre des dizaines vaut "+(k===1?"celui des unités":(k===2?"le double de":"le triple de")+" celui des unités")+(dd?(dd>0?" augmenté de "+dd:" diminué de "+-dd):"")+". Si on permute ses deux chiffres, le nombre "+(diff>0?"diminue":"augmente")+" de "+M(Math.abs(diff))+". Quel est ce nombre ?",N,
"Avec "+M("d")+" et "+M("u")+" : "+M("d = "+(k===1?"":k)+"u"+(dd?sg(dd):""))+" et "+M("(10d + u) - (10u + d) = 9(d - u) = "+diff)+", donc "+M("d - u = "+(d-u))+" ; "+M("u = "+u)+", "+M("d = "+d)+" : le nombre est "+M(N)+".",
{ctx:"chiffres3",guide:[GS("Que vaut "+M("d - u")+" ?",d-u,M(diff+" : 9 = "+(d-u))+"."),GS("Chiffre des unités ?",u,M(u)+"."),GS("Nombre ?",N,M(N)+".")],traps:[TR(10*u+d,"C'est le nombre permuté.")]});}return null;};
const ineqFrac2=()=>{for(let t=0;t<60;t++){const[d1,d2]=pk([[3,4],[2,3],[4,6],[3,5],[2,5]]),b=R.nz(-4,4),c=ri(1,3),e=R.nz(-4,4),r=F(R.nz(-3,3),pk([1,2])),m=(d1*d2)/ g2(d1,d2),A=m/ d1-(c*m)/ d2,Bn=r[0]*m-b*(m/ d1)*r[1]+e*(m/ d2)*r[1];if(A===0||Math.abs(A)===1&&R.rand()<0.3)continue;
const x=F(Bn,A*r[1]),op=pk(["\\ge","<"]),flip=A<0,finalOp=(op==="<")!==flip?"<":">",strict=op==="<",ivs=finalOp==="<"?[[-Infinity,false,fv(x),!strict]]:[[fv(x),!strict,Infinity,false]];if(x[1]>12||Math.abs(x[0])>40)continue;
return QS("Résous "+M("\\frac{"+lin(1,b)+"}{"+d1+"} - \\frac{"+lin(c,e)+"}{"+d2+"} "+op+" "+fT(r))+". Donne l'ensemble des solutions (intervalle ; fraction acceptée).",ivs,
"On multiplie par "+M(m)+" (positif, le sens ne change pas) : "+M((m/ d1)+"("+lin(1,b)+") - "+(m/ d2)+"("+lin(c,e)+") "+op+" "+fT(F(r[0]*m,r[1])))+", donc "+M(A+"x "+op+" "+fT(F(Bn,r[1])))+(flip?" ; on divise par "+M(A)+", négatif : le sens change":"")+" : "+M(SolSet.show(ivs,true))+".",
{ctx:"ineq-frac2",guide:[GS("Dénominateur commun ?",m,M(m)+"."),GS("Coefficient de "+M("x")+" après réduction ?",A,M(A)+"."),GSS("Solutions ?",ivs,M(SolSet.show(ivs,true))+".")],
traps:[{spec:solsetSpec(finalOp==="<"?[[fv(x),!strict,Infinity,false]]:[[-Infinity,false,fv(x),!strict]]),m:flip?"On divise par un nombre négatif : le sens de l'inégalité change.":"Le sens ne change que si on multiplie ou divise par un nombre négatif."}]});}return null;};
const zeroFrac2=()=>{for(let t=0;t<40;t++){const[d1,d2]=pk([[5,2],[3,4],[6,4],[3,2],[5,3]]),a=ri(1,4),b=R.nz(-5,5),c=ri(1,3),e=R.nz(-4,4),s0=pk([1,-1]),m=(d1*d2)/ g2(d1,d2),A=(a*m)/ d1+(s0*c*m)/ d2,B=(b*m)/ d1+(s0*e*m)/ d2;if(A===0)continue;const z=F(-B,A);if(z[1]===1&&R.rand()<0.6||z[1]>15)continue;
return Qv("Détermine le zéro de "+M("f(x) = \\frac{"+lin(a,b)+"}{"+d1+"} "+(s0>0?"+":"-")+" \\frac{"+lin(c,e)+"}{"+d2+"}")+" (fraction acceptée).",fv(z),
M("f(x) = 0 \\iff "+(m/ d1)+"("+lin(a,b)+") "+(s0>0?"+":"-")+" "+(m/ d2)+"("+lin(c,e)+") = 0 \\iff "+A+"x"+sg(B)+" = 0 \\iff x = "+fT(z))+".",
{ctx:"zero-frac2",canon:fC(z),guide:[GS("On multiplie par le dénominateur commun : lequel ?",m,M(m)+"."),GS("Coefficient de "+M("x")+" ?",A,M(A)+"."),GS("Zéro ?",fv(z),M(fT(z))+".")],traps:[TR(fv(F(B,A)),"Le zéro de "+M("Ax + B")+" est "+M("-\\frac{B}{A}")+".")]});}return null;};
const doubleFrac=()=>{for(let t=0;t<40;t++){const a=ri(2,5),b=pk([-1,-2,-3,2,3]),d=pk([2,3,4,5]),lo=R.nz(-3,2),hi=lo+ri(1,3);
const x1=F(lo*d-a,b),x2=F(hi*d-a,b);if(x1[1]>6||x2[1]>6)continue;const neg=b<0,ivs=neg?[[fv(x2),false,fv(x1),true]]:[[fv(x1),true,fv(x2),false]];
return QS("Résous "+M(lo+" \\le \\dfrac{"+a+sg(b).replace(/ ([+-]) (\d+)$/," $1 $2x").replace(/x$/,"x")+"}{"+d+"} < "+hi)+". Donne l'ensemble des solutions (intervalle ; fraction acceptée).",ivs,
"On multiplie par "+M(d)+" : "+M(lo*d+" \\le "+a+sg(b)+"x < "+hi*d)+" ; on soustrait "+M(a)+" : "+M((lo*d-a)+" \\le "+b+"x < "+(hi*d-a))+" ; on divise par "+M(b)+(neg?" (négatif : les sens changent)":"")+" : "+M(SolSet.show(ivs,true))+".",
{ctx:"double-frac",guide:[GS("Borne de gauche pour "+M(b+"x")+" ?",lo*d-a,M(lo*d-a)+"."),GSS("Solutions ?",ivs,M(SolSet.show(ivs,true))+".")],traps:neg?[{spec:solsetSpec([[fv(x2),true,fv(x1),false]]),m:"On divise par un nombre négatif : les sens des inégalités changent, la borne comprise passe de l'autre côté."}]:[]});}return null;};


add("eq1",1,[old("eq1",2,["moins-paren","parentheses","erreur"]),old("eq1",2,["decimaux"]),old("eq1",2,["carres-simples"]),old("eq1",2,["impossible","indeterminee"])]);
add("eq1",2,[old("eq1",3,["paren3"]),old("eq1",3,["decparen"]),old("eq1",2,["carres-elimines"]),old("eq1",3,["lit-a","lit-b"])]);
add("eq1",3,[old("eq1",3,["dec-deuxparen"]),old("eq1",3,["carres-deux","identites"]),old("eq1",3,["lit-c","lit-d","lit-e"]),old("eq1",3,["parametre"])]);
T12.eq1=[["Parenthèses, « − » devant une parenthèse (ax + b = cx + d)",["moins-paren","parentheses","paren3","erreur","frac-direct","frac-negatif","frac-deuxcotes","frac-paren","frac-paren2"]],["Coefficients décimaux",["decimaux","decparen","dec-deuxparen"]],["Carrés qui s'éliminent, identités",["carres-simples","carres-elimines","carres-deux","identites","frac-identites"]],["Équation impossible ou indéterminée",["impossible","indeterminee"]],["Équations littérales, paramètre",["lit-a","lit-b","lit-c","lit-d","lit-e","parametre"]]];
C12L.eq1=["Parenthèses, décimaux, carrés qui s'éliminent","Trois parenthèses, décimaux, littérales simples","Deux parenthèses décimales, identités, littérales, paramètre"];
add("eqfrac",1,[old("eqfrac",2,["croix","xdeuxcotes"]),old("eqfrac",2,["deuxfractions"]),old("eqfrac",2,["troupeau"])]);
add("eqfrac",2,[old("eqfrac",3,["deuxnumerateurs","sommefractions"]),reservoirFrac,old("eqfrac",3,["erreur"])]);
add("eqfrac",3,[troisFractions,old("eqfrac",3,["sommefractions"]),reservoirFrac,old("eqfrac",3,["erreur"])]);
T12.eqfrac=[["Une fraction de chaque côté (produit en croix)",["croix","xdeuxcotes","frac-croix","frac-coef"]],["Plusieurs fractions : dénominateur commun",["deuxfractions","deuxnumerateurs","sommefractions","trois-fractions","frac-somme","frac-moins","frac-deuxnum","frac-trois"]],["Problèmes (fractions d'un tout)",["troupeau","reservoir-frac"]],["Trouver l'erreur",["erreur"]]];
C12L.eqfrac=["Produit en croix, deux fractions, berger","Numérateurs à parenthèses, réservoir, erreur","Trois fractions (épreuve), réservoir, erreur"];
add("probeq",1,[old("probeq",2,["ferme","entrees","tirelire"]),old("probeq",2,["angles-rect","angles"]),old("probeq",2,["fractions","reduction"])]);
add("probeq",2,[old("probeq",2,["trapeze"]),old("probeq",2,["suite"]),old("probeq",3,["ages-capitaine","tarifs"]),old("probeq",3,["billets"])]);
add("probeq",3,[old("probeq",3,["partage"]),old("probeq",3,["poursuite","salaire"]),old("probeq",3,["restaurant"]),echangePieces]);
T12.probeq=[["Totaux (têtes et pattes, pièces, entrées, billets)",["ferme","entrees","tirelire","billets","restaurant","echange-pieces"]],["Géométrie (angles, aires)",["angles-rect","angles","trapeze"]],["Fractions et pourcentages",["fractions","reduction","partage"]],["Âges, suites, tarifs, poursuites",["suite","ages-capitaine","tarifs","poursuite","salaire"]]];
C12L.probeq=["Têtes et pattes, angles, fractions d'un tout","Trapèze, suite, âges, tarifs, billets","Partage, poursuite, salaire, échange de pièces"];
add("affine",1,[old("affine",2,["graphe","pente-fraction"]),old("affine",2,["expression"]),old("affine",2,["antecedent"])]);
add("affine",2,[old("affine",2,["expression-lue"]),old("affine",3,["parallele"]),old("affine",3,["f-sup-g-droites"]),old("affine",3,["forfaits"])]);
add("affine",3,[old("affine",3,["expression-fraction"]),perpendiculaire,old("affine",3,["temperature"]),old("affine",3,["f-sup-g-droites"])]);
T12.affine=[["Lire pente et ordonnée à l'origine sur le graphe",["graphe","pente-fraction","expression-lue","expression-fraction"]],["Expression par deux points, parallèle, perpendiculaire",["expression","parallele","perpendiculaire"]],["Préimage, comparer deux fonctions (f(x) ≤ g(x))",["antecedent","f-sup-g-droites"]],["Modéliser (températures, forfaits)",["temperature","forfaits"]]];
C12L.affine=["Pente lue, expression par deux points, préimage","Expression lue, parallèle, f(x) ≤ g(x), forfaits","Ordonnée fractionnaire, perpendiculaire, °C → °F"];
add("formule",1,[old("formule",2,["triangle","milieu","rectangle","acceleration"]),old("formule",2,["vitesse"]),old("formule",2,["temperature"])]);
add("formule",2,[old("formule",2,["gaz"]),old("formule",3,["cone"]),old("formule",2,["chaleur"]),old("formule",3,["disque","puissance"]),old("formule",2,["erreur"])]);
add("formule",3,[old("formule",3,["sphere","cinetique","chute","pythagore"]),old("formule",3,["lentille"]),trapezeFormule]);
T12.formule=[["Isoler une lettre (produits, quotients, sommes)",["triangle","milieu","rectangle","acceleration","gaz","cone"]],["Lettre dans une parenthèse, formules à deux termes",["chaleur","temperature","trapeze-formule","energie-formule","interets-formule"]],["Lettre au carré (racine carrée)",["sphere","cinetique","puissance","pythagore","chute","disque"]],["Lettre au dénominateur, inverses",["vitesse","lentille"]],["Trouver l'erreur",["erreur"]]];
C12L.formule=["Isoler en une ou deux opérations, d/t, °C","Gaz parfait, cône, chaleur, disque, erreur","Carrés et racines, lentille, trapèze, énergie"];
add("sys2",1,[old("sys2",1,["verif"]),old("sys2",1,["subst","subst-x","cinema","piscine"]),old("sys2",1,["addition"])]);
add("sys2",2,[old("sys2",2,["special"]),old("sys2",2,["subst-isoler"]),old("sys2",2,["combin","fraction","ordonner","erreur"])]);
add("sys2",3,[old("sys2",3,["verif-param"]),old("sys2",3,["droite"]),old("sys2",3,["fracsys","abonnement"])]);
T12.sys2=[["Vérifier un couple, nombre de solutions, paramètre",["verif","special","verif-param"]],["Résoudre par substitution",["subst","subst-x","subst-isoler","cinema","piscine","droite"]],["Résoudre par combinaison (addition, multiplication)",["addition","combin","fraction","ordonner","erreur","fracsys","abonnement","frac-addition","frac-combin","frac-desordre"]]];
add("sysprob",1,[old("sysprob",2,["echange"]),old("sysprob",2,["melange"]),old("sysprob",2,["chiffres"]),old("sysprob",2,["courant"])]);
add("sysprob",2,[old("sysprob",3,["poches"]),old("sysprob",3,["fete"]),old("sysprob",3,["nombres"]),old("sysprob",3,["concentration"])]);
add("sysprob",3,[old("sysprob",3,["trains"]),old("sysprob",3,["concentration"]),chiffres3,old("sysprob",3,["poches"])]);
T12.sysprob=[["Nombres (chiffres, sommes et différences)",["chiffres","nombres","chiffres3"]],["Quantités et prix (mélanges, concentrations, achats)",["melange","echange","concentration","fete"]],["Situations qui changent (argent donné, vitesses)",["courant","trains","poches"]]];
C12L.sysprob=["Commande inversée, mélange, chiffres, courant","Argent donné, fête, nombres, concentrations","Trains, concentrations, chiffres permutés"];

const Q3=(q,vals,sol,o)=>({q,spec:{kind:"pair",values:vals},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:vals.join(" ; ")});
const nombre3=()=>{for(let t=0;t<40;t++){const c=ri(3,9),u=ri(1,c-1),d=c-u;if(d>9||d===u)continue;const S=c+d+u,N=100*c+10*d+u,Dm=99*(c-u);
return Qv("Un nombre de trois chiffres a pour somme des chiffres "+M(S)+". Son chiffre des centaines est égal à la somme des deux autres. Si on échange le chiffre des centaines et celui des unités, le nombre diminue de "+M(Dm)+". Quel est ce nombre ?",N,
"Chiffres "+M("c, d, u")+" : "+M("\\begin{cases} c + d + u = "+S+" \\\\ c = d + u \\\\ (100c + 10d + u) - (100u + 10d + c) = "+Dm+" \\end{cases}")+". Les deux premières donnent "+M("2c = "+S+", c = "+c)+" ; la troisième "+M("99(c - u) = "+Dm+", c - u = "+(c-u)+", u = "+u)+" ; puis "+M("d = "+d)+". Nombre : "+M(N)+".",
{ctx:"nombre3",guide:[GS("Chiffre des centaines "+M("c")+" (remplace "+M("d + u")+" par "+M("c")+" dans la somme) ?",c,M("2c = "+S+", c = "+c)+"."),GS("Après l'échange, la différence vaut "+M("99(c - u)")+". Chiffre des unités "+M("u")+" ?",u,M("c - u = "+Dm+" : 99 = "+(c-u)+", u = "+u)+"."),GS("Le nombre ?",N,M("d = "+c+" - "+u+" = "+d)+" : "+M(N)+".")],
traps:[TR(100*u+10*d+c,"C'est le nombre APRÈS l'échange (il est plus petit).")]});}return null;};
const placements=()=>{for(let t=0;t<40;t++){const x=1000*ri(2,8),y=1000*ri(1,12),z=2*x,C=x+y+z,I=0.02*x+0.03*y+0.05*z;if(y===x||y===z)continue;
return Q3("Un capital de "+M(D(C))+" CHF est placé en trois parts, à "+M("2 \\,\\%")+", "+M("3 \\,\\%")+" et "+M("5 \\,\\%")+" d'intérêt annuel. Les intérêts d'une année valent "+M(D(I))+" CHF, et la part placée à "+M("5 \\,\\%")+" est le double de celle placée à "+M("2 \\,\\%")+". Montant de chaque part ? Réponds « part à 2 % ; part à 3 % ; part à 5 % » (en CHF).",[x,y,z],
M("\\begin{cases} x + y + z = "+D(C)+" \\\\ 0{,}02x + 0{,}03y + 0{,}05z = "+D(I)+" \\\\ z = 2x \\end{cases}")+" ; avec "+M("z = 2x")+" : "+M("3x + y = "+D(C))+" et "+M("0{,}12x + 0{,}03y = "+D(I))+", soit "+M("4x + y = "+D(I/ 0.03))+" ; donc "+M("x = "+D(x))+", "+M("y = "+D(y))+", "+M("z = "+D(z))+".",
{ctx:"placements",guide:[GS("Avec "+M("z = 2x")+", la 1re équation devient "+M("3x + y = "+D(C))+" et la 2e "+M("0{,}12x + 0{,}03y = "+D(I))+". Part à 2 % ?",x,M("x = "+D(x))+" CHF."),GS("Part à 3 % ?",y,M("y = "+D(C)+" - 3 \\cdot "+D(x)+" = "+D(y))+" CHF."),{ask:"Réponse « 2 % ; 3 % ; 5 % » ?",spec:{kind:"pair",values:[x,y,z]},sol:M(D(x)+" ; "+D(y)+" ; "+D(z))+"."}],
traps:[{spec:{kind:"pair",values:[z,y,x]},m:"La part à 5 % est le DOUBLE de celle à 2 % : l'ordre est 2 %, 3 %, 5 %."}]});}return null;};
const parabole3=()=>{for(let t=0;t<60;t++){const X=pk([[-2,1,3],[-1,2,4],[-3,-1,2],[-2,2,3]]),a=R.nz(-3,3),b=R.nz(-5,5),c=R.nz(-6,6),Y=X.map((x)=>a*x*x+b*x+c);if(Y.some((y)=>Math.abs(y)>50))continue;
const row=(x,y)=>(x*x===1?"":x*x)+"a"+(x===1?" + b":x===-1?" - b":x<0?" - "+-x+"b":" + "+x+"b")+" + c = "+y;
return Q3("Trouve "+M("a")+", "+M("b")+" et "+M("c")+" pour que la parabole "+M("y = ax^2 + bx + c")+" passe par "+X.map((x,i)=>M("("+x+" \\,;\\, "+Y[i]+")")).join(", ")+". Réponds « a ; b ; c ».",[a,b,c],
M("\\begin{cases} "+X.map((x,i)=>row(x,Y[i])).join(" \\\\ ")+" \\end{cases}")+" ; en soustrayant les équations deux à deux, on élimine "+M("c")+", puis "+M("b")+" : "+M("a = "+a)+", "+M("b = "+b)+", "+M("c = "+c)+".",
{ctx:"parabole3",guide:[GS("Soustrais la 1re équation de la 2e, puis la 2e de la 3e, et élimine "+M("b")+" : "+M("a")+" = ?",a,M("a = "+a)+"."),GS(M("b")+" = ?",b,M("b = "+b)+"."),{ask:"Réponse « a ; b ; c » ?",spec:{kind:"pair",values:[a,b,c]},sol:M(a+" ; "+b+" ; "+c)+"."}],
traps:[{spec:{kind:"pair",values:[c,b,a]},m:"Dans l'ordre \\(a\\) (coefficient de \\(x^2\\)), \\(b\\), \\(c\\)."}]});}return null;};


const verif3=()=>{const x=ri(-3,5),y=ri(-3,5),z=ri(-3,5),c=[[1,1,1],[pk([1,2]),-1,pk([1,2])],[pk([1,3]),pk([1,2]),-1]];
const rhs=c.map((r)=>r[0]*x+r[1]*y+r[2]*z),bad=pk([0,1,2,-1]),r2=rhs.map((v,i)=>(i===bad?v+pk([1,-1,2]):v)),ok=bad<0;
const eq=(r,v)=>[["x",r[0]],["y",r[1]],["z",r[2]]].map(([l,k],i)=>(i===0?(k===1?"":k===-1?"-":k)+l:(k<0?" - ":" + ")+(Math.abs(k)===1?"":Math.abs(k))+l)).join("")+" = "+v;
return Object.assign(Qv("Le triplet "+M("(x \\,;\\, y \\,;\\, z) = ("+x+" \\,;\\, "+y+" \\,;\\, "+z+")")+" est-il solution du système "+M("\\begin{cases} "+c.map((r,i)=>eq(r,r2[i])).join(" \\\\ ")+" \\end{cases}")+" ?<br>(1) oui<br>(2) non<br>Écris son numéro.",ok?1:2,
"On remplace dans chaque équation : "+c.map((r,i)=>M(rhs[i]+(rhs[i]===r2[i]?" = ":" \\ne ")+r2[i])).join(" ; ")+". "+(ok?"Les trois sont vérifiées : oui.":"Une équation n'est pas vérifiée : non."),
{ctx:"verif3",traps:[TR(ok?2:1,"Le triplet doit vérifier LES TROIS équations.")]}),{choix:2,shownOk:true});};
const remonter=()=>{const z=R.nz(-4,6),y=R.nz(-4,6),x=ri(-4,8),S=x+y+z;if(!S)return null;if(!x||x===y||x===z||x===S||x===-y||x===-z)return null;
return Qv("Dans un système triangulaire, on a déjà trouvé "+M("z = "+z)+" et "+M("y = "+y)+". La première équation est "+M("x + y + z = "+S)+". Calcule "+M("x")+".",x,
"On remplace : "+M("x "+sg(y)+sg(z)+" = "+S)+", donc "+M("x = "+S+sg(-y)+sg(-z)+" = "+x)+".",
{ctx:"remonter",traps:[TR(S+y+z,"On SOUSTRAIT y et z de "+S+".")]});};
add("sys3",1,[old("sys3",1,["triangle"]),verif3,remonter]);
add("sys3",2,[old("sys3",2,["gauss"]),old("sys3",2,["cafeteria"]),old("sys3",3,["parabole"]),old("sys3",2,["somme"]),old("sys3",1,["chaine"]),old("sys3",1,["fratrie"])]);
add("sys3",3,[old("sys3",3,["gauss3"]),old("sys3",3,["basket"]),parabole3,nombre3,placements]);
T12.sys3=[["Système triangulaire ou en chaîne (substitution)",["triangle","remonter","verif3","chaine","frac-triangle"]],["Élimination (Gauss), astuce de la somme",["gauss","gauss3","somme","frac-gauss","frac-gauss3"]],["Problèmes à trois inconnues",["fratrie","cafeteria","basket","nombre3","placements"]],["Parabole par trois points",["parabole","parabole3"]]];
C12L.sys3=["Triangulaire, remonter une substitution, vérifier un triplet","Gauss, cafétéria, parabole, en chaîne, fratrie, somme","Gauss quelconque, basket, nombre à trois chiffres, placements, parabole"];



const OPN={"<":"<","<=":"\\le",">":">",">=":"\\ge"},I=Infinity;
const ivOf=(op,v)=>(op==="<"?[[-I,false,v,false]]:op==="<="?[[-I,false,v,true]]:op===">"?[[v,false,I,false]]:[[v,true,I,false]]);
const ouiNon=(q,oui,sol,ctx,m)=>Object.assign(Qv(q+"<br>(1) oui<br>(2) non<br>Écris son numéro.",oui?1:2,sol,{ctx,traps:[TR(oui?2:1,m)]}),{choix:2,shownOk:true});
const ineqAx=()=>{for(let t=0;t<30;t++){const a=ri(2,9),s=R.nz(-8,8),b=a*s,op=pk(["<","<=",">",">="]),ivs=ivOf(op,s);
return QS("Résous "+M(a+"x "+OPN[op]+" "+b)+".",ivs,"On divise les deux membres par "+M(a)+", positif : le sens ne change pas. "+M("x "+OPN[op]+" "+s)+", "+M("S = "+SolSet.show(ivs))+".",
{ctx:"ax-positif",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec(ivOf(op,b-a)),m:"On divise par "+a+", on ne soustrait pas."}]});}return null;};
const ineqXb=()=>{for(let t=0;t<30;t++){const b=R.nz(-9,9),c=R.nz(-9,9),s=c-b,op=pk(["<","<=",">",">="]),ivs=ivOf(op,s);if(!s)continue;
return QS("Résous "+M("x"+sg(b)+" "+OPN[op]+" "+c)+".",ivs,"On "+(b>0?"soustrait "+b:"ajoute "+-b)+" aux deux membres : "+M("x "+OPN[op]+" "+s)+", "+M("S = "+SolSet.show(ivs))+".",
{ctx:"x-plus-b",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec(ivOf(op,c+b)),m:"Pour isoler x, on fait l'opération contraire : "+(b>0?"on soustrait "+b:"on ajoute "+-b)+"."}]});}return null;};
const ineqVerif=()=>{const a=ri(2,5),b=R.nz(-6,6),c=ri(-5,15),op=pk(["<","<=",">",">="]),m=R.nz(-5,6),v=a*m+b,ok=op==="<"?v<c:op==="<="?v<=c:op===">"?v>c:v>=c;
if(v===c)return null;
return ouiNon("Le nombre "+M(m)+" est-il solution de l'inéquation "+M(lin(a,b)+" "+OPN[op]+" "+c)+" ?",ok,
"Pour "+M("x = "+m)+" : "+M(a+" \\cdot "+(m<0?"("+m+")":m)+sg(b)+" = "+v)+", et "+M(v+" "+OPN[op]+" "+c)+" est "+(ok?"vrai":"faux")+".","verif","Remplace x par "+m+" et compare le résultat à "+c+".");
};
const sysInter=()=>{for(let t=0;t<30;t++){const p=R.nz(-6,6),q=p+ri(2,9),lo=pk([true,false]),hi=pk([true,false]),ivs=[[p,lo,q,hi]];
return QS("Résous le système "+M("x "+(lo?"\\ge":">")+" "+p)+" et "+M("x "+(hi?"\\le":"<")+" "+q)+".",ivs,"Les solutions vérifient les DEUX inéquations : "+M("S = "+SolSet.show(ivs))+".",
{ctx:"inter-donnees",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec([[p,!lo,q,!hi]]),m:"Crochet fermé si l'inégalité est large (≤, ≥), ouvert si elle est stricte (<, >)."}]});}return null;};
const sysVerif=()=>{const b=ri(1,6),c=ri(3,9),a=ri(2,4),d=ri(6,20),m=R.nz(-3,9),ok1=m+b>c,ok2=a*m<d,ok=ok1&&ok2;if(m+b===c||a*m===d)return null;
return ouiNon("Le nombre "+M(m)+" est-il solution du système "+M("x + "+b+" > "+c)+" et "+M(a+"x < "+d)+" ?",ok,
M(m+" + "+b+" = "+(m+b))+" : "+M((m+b)+" > "+c)+" est "+(ok1?"vrai":"faux")+" ; "+M(a+" \\cdot "+(m<0?"("+m+")":m)+" = "+a*m)+" : "+M(a*m+" < "+d)+" est "+(ok2?"vrai":"faux")+". "+(ok?"Les deux sont vraies : oui.":"Il faut que les DEUX soient vraies : non."),"verif-sys","Une solution du système doit vérifier les deux inéquations.");
};
add("ineq",1,[ineqAx,ineqXb,ineqVerif,old("ineq",3,["aucune-tous"])]);
add("ineq",2,[old("ineq",2,["parentheses"]),old("ineq",3,["double-negatif"]),old("ineq",3,["offres"]),old("ineq",2,["erreur"]),old("ineq",2,["deux-membres"]),old("ineq",2,["fractions"])]);

const ineqParam=()=>{for(let t=0;t<30;t++){const k=R.int(1,6),s=R.nz(-5,5),A=-R.int(2,5);
const mm=k+A,rhs=A*s;if(mm===0||rhs===0)continue;
return Qv("Pour quelle valeur de "+M("m")+" l'inéquation "+M("(m - "+k+")x > "+rhs)+" a-t-elle pour solutions exactement les nombres "+M("x < "+s)+" ?",mm,
"Le sens s'inverse : le coefficient "+M("m - "+k)+" est négatif. On divise : "+M("x < \\frac{"+rhs+"}{m - "+k+"}")+", donc "+M("\\frac{"+rhs+"}{m - "+k+"} = "+s)+", "+M("m - "+k+" = "+A)+" et "+M("m = "+mm)+" (bien "+M("m - "+k+" < 0")+").",
{ctx:"ineq-param",guide:[GS("Plan : le sens passe de « > » à « < » : le coefficient "+M("m - "+k)+" est négatif. Il vaut "+M("\\frac{"+rhs+"}{"+s+"}")+" = ?",A,M(A)+"."),GS(M("m")+" = ?",mm,M("m = "+k+sg(A)+" = "+mm)+".")],
traps:[TR(k-A,"Le coefficient doit être NÉGATIF (le sens s'inverse) : "+M("m - "+k+" = "+A)+"."),TR(A,"C'est "+M("m - "+k)+" ; on demande "+M("m")+".")]});}return null;};
add("ineq",3,[ineqFrac2,old("ineq",3,["offres"]),old("ineq",3,["double-negatif"]),old("ineq",2,["parentheses"]),ineqParam]);
T12.ineq=[["Résoudre ax < b, x + b < c, vérifier une solution",["ax-positif","x-plus-b","verif"]],["Résoudre (coefficient négatif : le sens change)",["deux-membres","parentheses","erreur"]],["Inéquations à fractions",["fractions","ineq-frac2"]],["Double inégalité, aucune ou toutes les solutions",["double-negatif","aucune-tous"]],["Problèmes (comparer des offres)",["offres","ineq-param"]]];
C12L.ineq=["ax < b (a > 0), x + b < c, vérifier une solution, aucune ou tous","Parenthèses, double inégalité, offres, deux membres, fraction","Deux fractions, offres, double inégalité"];
T12.sysgraph=[["Lire la solution sur le graphique",["lecture-general","lecture","bougies","trois-droites","demi-unites","concourantes-lues"]],["Calculer le point d'intersection",["egaliser","egaliser-frac","concourantes"]],["Parallèles ou confondues : paramètre, nombre de solutions",["paralleles","pente-lue-parallele","propor","confondues","unique","confondues2"]]];




const sysS=(...rows)=>M("\\begin{cases} "+rows.join(" \\\\ ")+" \\end{cases}");
const QL12=(q,labs,k,sol,ctx,tr)=>{const x=TRX.QN(q+"<br>Tape "+labs.map((l,i)=>(i+1)+" pour "+l).join(", ")+".",k,sol+" Réponse : "+k+".",{ctx,guide:[TRX.GR("Numéro ?",k,sol)],traps:tr||[]});x.choix=labs.length;x.shownOk=true;x.co=[12];return x;};
const nbSol=()=>{const t=R.int(0,2),a=R.nz(-4,4),b=R.int(-6,6);let c=a,d=b;
if(t===0){do d=R.int(-6,6);while(d===b);}else if(t===1){do c=R.nz(-4,4);while(c===a);d=R.int(-6,6);}
const e2=t===2?"y = "+(b?b+(a<0?" - ":" + ")+(Math.abs(a)===1?"":Math.abs(a))+"x":(a===-1?"-":a===1?"":a)+"x"):"y = "+lin(c,d);
const why=t===0?"même pente "+M(a)+", ordonnées à l'origine différentes : droites parallèles, aucune solution.":t===1?"pentes différentes ("+M(a)+" et "+M(c)+") : droites sécantes, une seule solution.":"c'est la même droite écrite autrement : une infinité de solutions.";
return QL12("Combien de solutions le système "+sysS("y = "+lin(a,b),e2)+" a-t-il ?",["aucune","une seule","une infinité"],t+1,"Compare les pentes et les ordonnées à l'origine : "+why,"nb-sol",
[TR(t===1?1:2,t===1?"Les pentes sont différentes : les droites se coupent.":"Même pente : les droites ne se coupent pas en un seul point.")].filter((x)=>x.v!==t+1));};
const AB=[[2,8,4],[1,9,3],[1,4,2],[3,12,6],[2,18,6],[4,9,6],[3,3,3],[1,16,4],[2,2,2]];
const paramCarre=()=>{const[A,B,k]=pk(AB),sw=R.rand()<0.5?1:-1,p=A*R.nz(-4,5),q=sw*(k/ A)*p,ask0=R.rand()<0.6;if(!Number.isInteger(q)||!p)return null;
const none=-sw*k,inf=sw*k,v=ask0?none:inf;
return Qv("Pour quelle valeur de "+M("m")+" le système "+sysS("mx + "+(A===1?"":A)+"y = "+p,B+"x + my = "+q)+(ask0?" n'a-t-il aucune solution ?":" a-t-il une infinité de solutions ?"),v,
"Pas de solution unique quand les coefficients de "+M("x")+" et de "+M("y")+" sont proportionnels : "+M("\\frac{m}{"+B+"} = \\frac{"+A+"}{m}")+", donc "+M("m^2 = "+A*B)+" et "+M("m = "+k)+" ou "+M("m = -"+k)+". Pour "+M("m = "+inf)+", les membres de droite sont dans le même rapport : droites confondues (infinité) ; pour "+M("m = "+none)+", ils ne le sont pas : droites parallèles (aucune solution).",
{ctx:"param-carre",guide:[GS("Coefficients proportionnels : "+M("m \\cdot m = "+A+" \\cdot "+B)+". Que vaut "+M("m^2")+" ?",A*B,M(A*B)+"."),GS("Valeur positive de "+M("m")+" ?",k,M(k)+" (ou "+M(-k)+")."),GS("Pour "+M("m = "+inf)+", la 2e équation est la 1re multipliée par "+M(fT(F(B,inf)))+", membre de droite compris. Donc, pour "+(ask0?"aucune solution":"une infinité")+", "+M("m")+" = ?",v,M("m = "+v)+".")],
traps:[TR(-v,ask0?"Pour "+M("m = "+inf)+", les deux équations sont proportionnelles en entier : droites confondues, une infinité de solutions.":"Pour "+M("m = "+none)+", les membres de droite ne sont pas dans le même rapport : droites parallèles, aucune solution."),TR(A*B,"C'est "+M("m^2")+" ; prends la racine."),TR(Math.sqrt(A*B)*2,M("m^2 = "+A*B)+" : "+M("m = \\pm "+k)+".")]});};
const QP12=(q,vals,sol,o)=>({q,spec:{kind:"pair",values:vals.map(fv)},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,fig:o.fig,co:[12],canon:vals.map(fC).join(" ; ")});
const lueCalc=()=>{const s=pk([2,-2,3,-1,1,-3,0.5,-0.5]),h=R.int(-3,3),c=R.nz(-3,3),e=R.int(-5,5);if(c===s||h===0&&s===1)return null;
const S=s===0.5?F(1,2):s===-0.5?F(-1,2):F(s,1),num=F((e-h)*S[1],S[0]-c*S[1]),x=num,y=F(S[0]*x[0]+h*S[1]*x[1],S[1]*x[1]);if(x[1]===1||x[1]>7||Math.abs(fv(x))>6||Math.abs(fv(y))>8)return null;
const sT=fT(S),dEq="y = "+(S[1]===1?lin(s,h):(s<0?"-":"")+"\\frac{1}{2}x"+(h?sg(h):""));
return QP12("La droite "+M("(d)")+" est tracée. La droite "+M("(g)")+" a pour équation "+M("y = "+lin(c,e))+". Trouve l'équation de "+M("(d)")+" sur le graphique, puis calcule les coordonnées exactes du point d'intersection de "+M("(d)")+" et "+M("(g)")+" (fractions acceptées). Réponds « x ; y ».",[x,y],
"Sur le graphique : "+M("(d)")+" coupe l'axe vertical en "+M(h)+" et a pour pente "+M(sT)+" : "+M(dEq)+". On égalise : "+M(dEq.slice(4)+" = "+lin(c,e))+", "+M("x = "+fT(x))+" ; "+M("y = "+fT(y))+".",
{ctx:"lue-calculee",fig:FIG.plot([{f:(t)=>s*t+h}],[],{numbers:true,xr:[-6,6],yr:[-6,6],label:"droite (d)"}),
guide:[GS("Ordonnée à l'origine de "+M("(d)")+" (lue) ?",h,M(h)+"."),GS("Pente de "+M("(d)")+" (lue : de combien monte-t-elle quand on avance de 1) ?",s,M(sT)+"."),GS(M("x")+" du point d'intersection (fraction) ?",fv(x),M("x = "+fT(x))+"."),{ask:"Point « x ; y » ?",spec:{kind:"pair",values:[fv(x),fv(y)]},sol:M("("+fT(x)+" \\,;\\, "+fT(y)+")")+"."}],
traps:[{spec:{kind:"pair",values:[fv(y),fv(x)]},m:"x d'abord, puis y."},{spec:{kind:"pair",values:[Math.round(fv(x)),Math.round(fv(y))]},m:"Le point n'est pas sur un nœud du quadrillage : calcule-le exactement."}]});};
const rt12=(f)=>()=>{for(let i=0;i<40;i++){const q=f();if(q)return q;}return null;};


const lecture1=()=>{const x0=R.int(-3,3),y0=R.int(-3,3);if(x0===y0||!x0&&!y0)return null;let a,c;do{a=R.nz(-2,2);c=R.nz(-2,2);}while(a===c);const b=y0-a*x0,d=y0-c*x0;if(Math.abs(b)>6||Math.abs(d)>6)return null;
return QP12("Solution du système formé par les deux droites tracées ? Réponds « x ; y ».",[F(x0),F(y0)],"Les droites se coupent en "+M("("+x0+" \\,;\\, "+y0+")")+" : c'est la solution.",
{ctx:"lecture-1",fig:FIG.plot([{f:(x)=>a*x+b},{f:(x)=>c*x+d,cls:"f-blue"}],[],{numbers:true,xr:[-6,6],yr:[-6,6]}),guide:[{ask:"Solution « x ; y » (point où les droites se coupent) ?",spec:{kind:"pair",values:[x0,y0]},sol:M("("+x0+" \\,;\\, "+y0+")")+"."}],
traps:[{spec:{kind:"pair",values:[y0,x0]},m:"x d'abord, puis y."}]});};
const verifPt=()=>{const x0=R.nz(-4,4),y0=R.nz(-5,5),a=R.nz(-3,3),c=R.nz(-3,3);if(a===c)return null;const ok=R.rand()<0.5,yy=ok?y0:y0+R.nz(-2,2),b=y0-a*x0,d=yy-c*x0;
return QL12("Le point "+M("("+x0+" \\,;\\, "+y0+")")+" est-il la solution du système "+sysS("y = "+lin(a,b),"y = "+lin(c,d))+" ?",["oui","non"],ok?1:2,
"1re équation : "+M(a+" \\cdot ("+x0+")"+(b?sg(b):"")+" = "+y0)+" ✓ ; 2e : "+M(c+" \\cdot ("+x0+")"+(d?sg(d):"")+" = "+(c*x0+d))+(ok?" ✓ : oui.":" ≠ "+y0+" : non."),"verif-point");};
add("sysgraph",1,[rt12(lecture1),old("sysgraph",1,["egaliser"]),nbSol,rt12(verifPt)]);
add("sysgraph",2,[old("sysgraph",1,["lecture"]),old("sysgraph",1,["lecture-general"]),old("sysgraph",1,["bougies"]),old("sysgraph",1,["paralleles"]),old("sysgraph",2,["propor"]),old("sysgraph",2,["confondues"]),old("sysgraph",2,["egaliser-frac"]),old("sysgraph",2,["pente-lue-parallele"]),old("sysgraph",2,["trois-droites"])]);
const PL12=(f,ask,opts,k,sol)=>()=>{const q=f();if(!q)return null;
q.guide=[{ask:ask+" Tape "+opts.map((o,i)=>(i+1)+" pour « "+o+" »").join(", ")+".",spec:{kind:"value",value:k},sol}].concat(q.guide||[]);return q;};
add("sysgraph",3,[PL12(rt12(paramCarre),"Plan ?",["remplacer m par 0","écrire que les coefficients de x et de y sont proportionnels","résoudre par substitution"],2,"Pas de solution unique : coefficients de x et de y proportionnels."),
PL12(rt12(lueCalc),"Plan ?",["lire l'équation de (d), puis égaliser les deux équations","lire le point d'intersection sur le quadrillage","additionner les deux équations"],1,"Le point n'est pas sur un nœud : on lit l'équation de (d), puis on calcule."),old("sysgraph",3,["unique","confondues2"]),old("sysgraph",3,["concourantes","concourantes-lues"]),old("sysgraph",3,["demi-unites"])]);
T12.sysgraph[1][1].push("lue-calculee");T12.sysgraph[0][1].push("lecture-1");T12.sysgraph[1][1].push("verif-point");T12.sysgraph[2][1].push("nb-sol","param-carre");
C12L.sysgraph=["Lire ou calculer un point d'intersection, nombre de solutions","Paramètre (parallèles, confondues), point fractionnaire, trois droites","Paramètre à deux valeurs, droite lue puis calcul exact, droites concourantes, demi-unités"];
add("eqspec",1,[old("eqspec",1,["indeterminee","impossible","xzero"]),old("eqspec",2,["parentheses"])]);
add("eqspec",2,[old("eqspec",2,["identite","produits"]),old("eqspec",1,["unique"]),old("eqspec",3,["param-aucune"])]);

const parN=(v)=>(v<0?"("+v+")":String(v));
const QP2=(q,vals,sol,o)=>({q,spec:{kind:"pair",values:vals},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:vals.join(" ; ")});
const paramAB=()=>{for(let t=0;t<30;t++){const k=R.nz(-6,6),c=R.nz(-5,5);if(Math.abs(k)===1)continue;
return QP2("Pour quelles valeurs de "+M("a")+" et "+M("b")+" l'équation "+M("a(x"+sg(c)+") = "+k+"x + b")+" a-t-elle tous les nombres pour solutions ? Réponds « a ; b ».",[k,k*c],
"Développé : "+M("ax"+sg(c)+"a = "+k+"x + b")+" pour tout "+M("x")+" : il faut les mêmes coefficients, "+M("a = "+k)+" et "+M("b = "+c+" \\cdot "+parN(k)+" = "+k*c)+".",
{ctx:"param-ab",guide:[GS("Plan : développer, puis identifier les coefficients de "+M("x")+" et les constantes. "+M("a")+" = ?",k,M("a = "+k)+" (coefficients de "+M("x")+")."),GS(M("b")+" = ?",k*c,M("b = "+c+"a = "+k*c)+".")],
traps:[{spec:{kind:"pair",values:[k,c]},m:"La constante de gauche est "+c+"a, pas "+c+"."},{spec:{kind:"pair",values:[k,-k*c]},m:"Attention au signe de "+c+"a."}]});}return null;};
const sysParam=()=>{for(let t=0;t<30;t++){const b=R.int(3,12),n=R.int(3,6),a=b-n;
return Qv("Pour quel entier "+M("a")+" le système "+M("\\begin{cases} x > a \\\\ x \\le "+b+" \\end{cases}")+" a-t-il exactement "+M(n)+" solutions entières ?",a,
"Solutions : "+M("]a \\,;\\, "+b+"]")+". Les entiers sont "+M("a + 1, \\ldots, "+b)+", il y en a "+M(b+" - a")+" : "+M(b+" - a = "+n)+", donc "+M("a = "+a)+" (entiers "+(a+1)+" à "+b+").",
{ctx:"sys-param",guide:[GS("Plan : écrire l'ensemble des solutions, puis compter ses entiers. Le plus grand entier solution ?",b,M(b)+" (inclus)."),GS(M("a")+" = ?",a,M(b+" - a = "+n)+" : "+M("a = "+a)+" ("+M("a")+" est exclu).")],
traps:[TR(a+1,"x > a : a est exclu, les entiers vont de a + 1 à "+b+"."),TR(a-1,"Compte les entiers de a + 1 à "+b+" : il y en a "+b+" − a.")]});}return null;};
const zeroParam=()=>{for(let t=0;t<40;t++){const z=R.nz(-4,4),A=R.nz(-3,3),B=R.nz(-4,4);
if(z+B===0)continue;const num=-(z*A+2),mm=num/(z+B);if(!Number.isInteger(mm)||Math.abs(mm)<=1||mm+A===0)continue;
return Qv("Pour quelle valeur de "+M("m")+" la fonction "+M("f(x) = (m"+sg(A)+")x"+(B===1?" + m":B===-1?" - m":sg(B)+"m")+" + 2")+" a-t-elle pour zéro "+M("x = "+z)+" ?",mm,
M("f("+z+") = 0")+" : "+M(parN(z)+"(m"+sg(A)+")"+(B===1?" + m":B===-1?" - m":sg(B)+"m")+" + 2 = 0")+", "+M("("+(z+B)+")m"+sg(z*A+2)+" = 0")+", donc "+M("m = "+mm)+" (et "+M("m"+sg(A)+" = "+(mm+A)+" \\ne 0")+" : f est bien affine).",
{ctx:"zero-param",guide:[GS("Plan : un zéro annule f. On remplace "+M("x")+" par "+M(z)+" : coefficient de "+M("m")+" dans "+M("f("+z+")")+" ?",z+B,M(z+B)+"."),GS(M("m")+" = ?",mm,M("m = "+mm)+".")],
traps:[TR(-mm,"Attention au signe en isolant m."),TR(z,"z est le zéro ; on cherche m.")]});}return null;};
add("eqspec",3,[old("eqspec",3,["produits-unique"]),old("eqspec",3,["param-tous","param-aucune"]),old("eqspec",2,["erreur"]),paramAB]);
T12.eqspec=[["Aucune solution, tous les nombres, x = 0 (cas directs)",["indeterminee","impossible","unique","xzero"]],["Après développement (parenthèses, produits, identités)",["parentheses","identite","produits","produits-unique"]],["Paramètre : aucune ou toutes les solutions",["param-tous","param-aucune","param-ab"]],["Trouver l'erreur",["erreur"]]];
C12L.eqspec=["Aucune, tous, x = 0, parenthèses, erreur","Identités, produits, paramètre","Produits à solution unique, paramètre, erreur"];
add("affzero",1,[old("affzero",1,["zero"]),old("affzero",1,["signe+"]),old("affzero",1,["bougie","reservoir"])]);
add("affzero",2,[old("affzero",2,["zerofrac"]),old("affzero",2,["signe-","large"]),old("affzero",3,["fg"])]);
add("affzero",3,[old("affzero",3,["develop"]),old("affzero",3,["trottinette"]),zeroFrac2,old("affzero",3,["fg"]),zeroParam]);
T12.affzero=[["Zéro d'une fonction affine",["zero","zerofrac","zero-frac2","zero-param"]],["Signe : résoudre f(x) > 0, f(x) ≤ 0",["signe+","signe-","large","develop"]],["Problèmes, comparer f(x) et g(x)",["bougie","reservoir","trottinette","fg"]]];
C12L.affzero=["Zéro, signe, bougie, réservoir","Zéro fractionnaire, coefficient négatif, f(x) > g(x)","Développer, trottinette, zéro d'une somme de fractions"];
add("sysineq",1,[old("sysineq",1,["vide"]),sysInter,sysVerif]);
add("sysineq",2,[old("sysineq",2,["negatif"]),old("sysineq",2,["double"]),old("sysineq",2,["notes"]),old("sysineq",3,["fractions"]),old("sysineq",1,["simple"])]);
add("sysineq",3,[old("sysineq",3,["rectangle"]),old("sysineq",3,["fractions","trois"]),doubleFrac,sysParam]);
T12.sysineq=[["Système de deux inéquations (intersection)",["inter-donnees","verif-sys","simple","vide","negatif","sys-param"]],["Double inégalité",["double","double-frac"]],["Plusieurs inéquations, fractions",["fractions","trois"]],["Problèmes (notes, rectangle)",["notes","rectangle"]]];
C12L.sysineq=["Intersection donnée, vérifier une solution, sans solution","Sens retourné, double, notes, fractions, deux inéquations à résoudre","Rectangle, trois inéquations, double inégalité à fraction"];

globalThis.DEG12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>DEG12(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};
const getter=(O,id,v12)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined"&&C12L[id])getter(COMPS,id,C12L[id]);}
})();

