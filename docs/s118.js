










(function(){
if(typeof VARX==="undefined"||typeof solsetSpec==="undefined"||typeof signSet==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const nz=(a,b)=>R.nz(a,b);
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const par=(v)=>(v<0?"("+v+")":String(v));
const rT=(v)=>ratT(v);
const ASK=" Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
const uniq=(vs)=>{const m=new Map();for(const v of vs){const k=Math.round(v*1e9);if(!m.has(k))m.set(k,v);}return[...m.values()].sort((a,b)=>a-b);};
const setT=(vs)=>(vs.length?M("S = \\{"+uniq(vs).map(rT).join(" \\,;\\, ")+"\\}"):M("S = \\emptyset"));
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>(traps||[]).filter((t)=>t&&(t.spec||t.e||(isFinite(t.v)&&Math.abs(t.v-value)>1e-9)));
const Qv=(q,value,sol,o={})=>({q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[12],fig:o.fig});
const QSet=(q,vals,sol,o={})=>({q:q+(o.noask?"":ASK),spec:{kind:"set",values:uniq(vals)},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],fig:o.fig});
const QS=(q,ivs,sol,o={})=>({q,spec:solsetSpec(ivs),sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:SolSet.show(ivs,false)});
const QP=(q,vals,sol,o={})=>({q,spec:{kind:"pair",values:vals},sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:vals.map(rT).join(" ; ")});
const QX=(q,expr,sol,o={})=>({q,spec:Object.assign({kind:"expr",expr},o.form?{form:o.form}:{}),sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:o.canon||expr});
const GSet=(ask,vals,sol)=>({ask,spec:{kind:"set",values:uniq(vals)},sol});
const GX=(ask,expr,sol,form)=>({ask,spec:Object.assign({kind:"expr",expr},form?{form}:{}),sol});
const TSet=(vals,m)=>({spec:{kind:"set",values:uniq(vals)},m});
const pE=(cs)=>cs.map((c,i)=>"("+c+")"+(cs.length-1-i?"*x"+(cs.length-1-i>1?"^"+(cs.length-1-i):""):"")).join("+");
const mul=(p,q)=>{const r=Array(p.length+q.length-1).fill(0);p.forEach((a,i)=>q.forEach((b,j)=>(r[i+j]+=a*b)));return r;};
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};
const L12={},T12={},C12L={};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q){q.co=[12];return q;}}return GEN[id](lv);};};

const O=(id,lv,...ctxs)=>ctxs.map((c)=>old(id,lv,[c]));


const quotientNul=()=>{for(let t=0;t<40;t++){const r=ri(2,6),p=ri(2,4),q=nz(-5,5),s=pk([-1,1])*r;if(g2(p,q)!==1||Math.abs(Math.abs(q/ p)-r)<1e-9)continue;

const all=uniq([r,-r,-q/ p]),S=all.filter((x)=>Math.abs(x- -s)>1e-9);
return QSet("Résous : "+M("\\frac{(x^2 - "+r*r+")("+lin(p,q)+")}{"+xm(-s)+"} = 0")+".",S,
"Un quotient est nul si son numérateur est nul ET son dénominateur non nul. Numérateur : "+M("(x - "+r+")(x + "+r+")("+lin(p,q)+") = 0")+", d'où "+M("x = "+r)+", "+M("x = -"+r)+", "+M("x = "+rT(-q/ p))+" ; mais "+M("x = "+-s)+" annule le dénominateur : on le rejette. "+setT(S)+".",
{ctx:"quotient-nul",guide:[GSet("Zéros du numérateur ?",all,setT(all)+"."),GS("Valeur interdite (dénominateur nul) ?",-s,M("x = "+-s)+"."),GSet("Solutions ?",S,setT(S)+".")],traps:[TSet(all,"La valeur "+-s+" annule le dénominateur : elle est interdite.")]});}return null;};
const carreFacteur=()=>{for(let t=0;t<40;t++){const a=ri(1,3),b=nz(-5,5),c=ri(1,3),d=nz(-6,6);if(a===c||g2(a,b)!==1)continue;

const x1=-b/ a,x2=(d-b)/(a-c);if(Math.abs(x1-x2)<1e-9||!Number.isInteger(x2*2))continue;const S=[x1,x2];
return QSet("Résous : "+M("("+lin(a,b)+")^2 = ("+lin(a,b)+")("+lin(c,d)+")")+".",S,
"Tout d'un côté, puis facteur commun "+M("("+lin(a,b)+")")+" : "+M("("+lin(a,b)+")\\left[("+lin(a,b)+") - ("+lin(c,d)+")\\right] = ("+lin(a,b)+")("+lin(a-c,b-d)+") = 0")+". "+setT(S)+".",
{ctx:"carre-facteur",guide:[GX("Second facteur, réduit, après la mise en évidence de "+M("("+lin(a,b)+")"),pE([a-c,b-d]),M(lin(a-c,b-d))+"."),GSet("Solutions ?",S,setT(S)+".")],
traps:[TSet([x2],"On ne divise pas par "+M("("+lin(a,b)+")")+" : il peut être nul, et on perd la solution "+M("x = "+rT(x1))+".")]});}return null;};
const construireFrac=()=>{for(let t=0;t<40;t++){const[p,q]=[nz(-5,5),ri(2,4)],[u,v]=[nz(-5,5),ri(2,5)];if(g2(p,q)!==1||g2(u,v)!==1||q===v&&p===u)continue;

const A=q*v,B=-(q*u+p*v),C=p*u;if(!B)continue;
return QP("Trouve "+M("b")+" et "+M("c")+" pour que l'équation "+M(A+"x^2 + bx + c = 0")+" ait pour solutions "+M(rT(p/ q))+" et "+M(rT(u/ v))+". Réponds « b ; c ».",[B,C],
M("x = "+rT(p/ q))+" vient du facteur "+M("("+lin(q,-p)+")")+", "+M("x = "+rT(u/ v))+" de "+M("("+lin(v,-u)+")")+" : "+M("("+lin(q,-p)+")("+lin(v,-u)+") = "+poly([A,B,C]))+", donc "+M("b = "+B)+" et "+M("c = "+C)+".",
{ctx:"construire-frac",guide:[GX("Facteur du 1er degré à coefficients entiers qui s'annule en "+M(rT(p/ q)),q+"*x-("+p+")",M(lin(q,-p))+"."),GS(M("c")+" (produit des termes constants) ?",C,M(par(-p)+" \\cdot "+par(-u)+" = "+C)+"."),{ask:"Réponse « b ; c » ?",spec:{kind:"pair",values:[B,C]},sol:M(B+" ; "+C)+"."}],
traps:[{spec:{kind:"pair",values:[-B,C]},m:"Le facteur qui s'annule en "+M(rT(p/ q))+" est "+M(lin(q,-p))+" : attention au signe."}]});}return null;};
add("eq2",1,O("eq2",2,"carre-nul","trois-facteurs","facteur-positif","difference-carres","ramener-x","erreur","construire-eq"));
add("eq2",2,O("eq2",3,"carre-ramener","pas-zero","trois-mix","construire").concat(O("eq2",2,"erreur")));
add("eq2",3,[old("eq2",3,["simplifier-interdit"]),quotientNul,carreFacteur,construireFrac]);
T12.eq2=[["Produit nul : facteurs du 1er degré, quotient nul",["carre-nul","trois-facteurs","quotient-nul","frac-produit","frac-xfacteur","frac-trois"]],["Facteurs du 2e degré (différence de carrés, facteur sans zéro)",["facteur-positif","difference-carres","trois-mix"]],["Ramener à un produit nul (tout d'un côté, facteur commun)",["ramener-x","erreur","carre-ramener","pas-zero","simplifier-interdit","carre-facteur","frac-ramener","frac-facteurcommun","frac-carrefacteur"]],["Construire une équation à partir de ses solutions",["construire-eq","construire","construire-frac"]]];
C12L.eq2=["Produit nul, facteurs du 2e degré, ramener à 0, construire","Ramener à 0, produit ≠ 0, trois facteurs, construire","Facteur commun, quotient nul, solutions fractionnaires"];


add("eq2disc",1,O("eq2disc",1,"formule-entiers","ramener1","nb-solutions","delta","delta-negatif"));
add("eq2disc",2,O("eq2disc",2,"ramener","parametre-b","formule-a","delta-nul"));
add("eq2disc",3,O("eq2disc",3,"autre-solution","racines","parametre","developper","racines-a","parametre-a","viete"));
T12.eq2disc=[["Formule de Viète (Δ > 0)",["formule-entiers","ramener1","ramener","formule-a","developper"]],["Discriminant : nombre de solutions",["nb-solutions","delta"]],["Δ ≤ 0 : aucune ou une seule solution",["delta-negatif","delta-nul"]],["Solutions avec racines",["racines","racines-a"]],["Paramètre pour une solution unique",["parametre-b","parametre","parametre-a"]],["Somme et produit des solutions",["autre-solution","viete"]]];
C12L.eq2disc=["Formule, discriminant, nombre de solutions","Ramener à 0, a ≠ 1, Δ = 0, paramètre b","Racines, paramètre, développer, somme et produit"];
add("eq2fact",1,O("eq2fact",1,"direct-plus","evidence","trinome-simple","direct-frac","diffcarres1","direct"));
add("eq2fact",2,O("eq2fact",2,"ramener-zero","methode","carre-parfait","trinome","evidence-frac","carre-egal"));
add("eq2fact",3,O("eq2fact",3,"carre-desordre","frac-coef","erreur","carres-egaux","facteur-num","facteur-commun"));
T12.eq2fact=[["x² = k, (x + a)² = k",["direct-plus","direct-frac","direct","carre-egal","frac-coef","frac-carre","frac-carreegal"]],["Mise en évidence",["evidence","evidence-frac","facteur-commun","frac-evidence"]],["Identités (différence de carrés, carré parfait)",["diffcarres1","carre-parfait","carre-desordre","carres-egaux","frac-carresegaux"]],["Trinôme (somme et produit)",["trinome-simple","trinome","ramener-zero","facteur-num","frac-trinome","frac-ramener"]],["Choisir la méthode, trouver l'erreur",["methode","erreur"]]];
C12L.eq2fact=["x² = k, mise en évidence, différence de carrés, trinôme","Ramener à 0, carré parfait, (x + a)² = k, méthode","Désordre, fractions, carrés égaux, facteur commun, erreur"];
add("probeq2",1,O("probeq2",1,"bordure","consecutifs","pense-nombre","chute","nombres","carre-agrandi","rectangle"));
add("probeq2",2,O("probeq2",2,"aire-perimetre","pythagore","trois-carres","somme-produit","balle","cartes","cadre"));
add("probeq2",3,O("probeq2",3,"car-prix","jardin","carre-double","inverse","velo","boite","balle-formule"));
T12.probeq2=[["Problèmes de nombres",["consecutifs","pense-nombre","nombres","trois-carres","somme-produit","cartes","inverse"]],["Problèmes de géométrie (aires, Pythagore)",["bordure","carre-agrandi","rectangle","aire-perimetre","pythagore","cadre","jardin","carre-double","boite"]],["Mouvement (chute, lancer)",["chute","balle","balle-formule"]],["Partages et vitesses (équation à fractions)",["car-prix","velo"]]];
C12L.probeq2=["Nombres, bordure, chute, rectangle","Aire et périmètre, Pythagore, balle, poignées de main","Partage, allées, vitesse, boîte, inverse"];



const PLN=(f,good,b1,b2,sol)=>()=>{const q=f();if(!q)return null;const o=[good,b1,b2].map((t)=>[R.rand(),t]).sort((u,v)=>u[0]-v[0]).map((u)=>u[1]),k=o.indexOf(good)+1;
q.guide=[{ask:"Plan ? Tape "+o.map((t,i)=>(i+1)+" pour « "+t+" »").join(", ")+".",spec:{kind:"value",value:k},sol:sol||"On "+good+"."}].concat(q.guide||[]);return q;};
const TP=(vals,m)=>({spec:{kind:"pair",values:vals},m}),keepP=(ans,ts)=>ts.filter((t)=>t&&!t.spec.values.every((v,i)=>Math.abs(v-ans[i])<1e-9));

const bicRect=()=>{const[p,q,d,u]=pk([[6,8,10,"m"],[9,12,15,"m"],[5,12,13,"m"],[2.5,6,6.5,"m"],[4.5,6,7.5,"m"],[3.5,12,12.5,"m"],[1.5,2,2.5,"m"],[12,16,20,"cm"],[8,15,17,"cm"],[15,20,25,"cm"]]);
const A=p*q,obj=u==="m"?pk(["Un potager rectangulaire","Une bâche rectangulaire","Un terrain de pétanque rectangulaire"]):pk(["L'écran rectangulaire d'une tablette","Un cadre photo rectangulaire","Un set de table rectangulaire"]),lg=R.rand()<0.5,v=lg?q:p;
return Qv(obj+" a une aire de "+M(nb(A)+"\\ \\text{"+u+"}^2")+" et une diagonale de "+M(nb(d)+"\\ \\text{"+u+"}")+". Quelle est sa "+(lg?"longueur (le plus grand côté)":"largeur (le plus petit côté)")+", en "+u+" ?",v,
"Avec "+M("x")+" un côté, l'autre vaut "+M("\\frac{"+nb(A)+"}{x}")+" ; Pythagore : "+M("x^2 + \\frac{"+nb(A*A)+"}{x^2} = "+nb(d*d))+", soit "+M("x^4 - "+nb(d*d)+"x^2 + "+nb(A*A)+" = 0")+". Avec "+M("X = x^2")+" : "+M("X = "+nb(p*p))+" ou "+M("X = "+nb(q*q))+", d'où les côtés "+M(nb(p))+" et "+M(nb(q))+" "+u+" ; "+(lg?"longueur":"largeur")+" "+M(nb(v))+" "+u+".",
{ctx:"bic-rectangle",guide:[GS("Avec "+M("x")+" un côté, Pythagore donne "+M("x^4 - "+nb(d*d)+"x^2 + c = 0")+". Que vaut "+M("c")+" ?",A*A,M(nb(A)+"^2 = "+nb(A*A))+" (l'autre côté vaut "+M("\\frac{"+nb(A)+"}{x}")+")."),GSet("Valeurs de "+M("X = x^2")+" ?",[p*p,q*q],M(nb(p*p)+" \\,;\\, "+nb(q*q))+"."),GS((lg?"Longueur":"Largeur")+" ("+u+") ?",v,M(nb(v))+".")],
traps:[TR(lg?q*q:p*p,"C'est "+M("x^2")+", pas "+M("x")+" : prends la racine."),TR(lg?p:q,"C'est l'autre côté : on demande "+(lg?"le plus grand.":"le plus petit.")),TR(Math.sqrt(A),"Les côtés ne sont pas égaux : ce n'est pas un carré.")]});};

const bicParam=()=>{for(let t=0;t<30;t++){const d=pk([2,3]),m=pk(d===2?[1,3,5]:[1,2,4,5]),q=ri(1,3),r=m/ d;if(Math.abs(r-q)<1e-9)continue;
const B=m*m+d*d*q*q,c=m*m*q*q,s0=pk([q,-q]),all=[-q,q,-r,r];
return QSet("L'équation "+M(d*d+"x^4 - "+B+"x^2 + c = 0")+" admet la solution "+M("x = "+s0)+". Trouve "+M("c")+", puis toutes les solutions (fractions acceptées).",all,
"On remplace "+M("x")+" par "+M(s0)+" : "+M(d*d+" \\cdot "+q**4+" - "+B+" \\cdot "+q*q+" + c = 0")+", donc "+M("c = "+c)+". Avec "+M("X = x^2")+" : "+M(d*d+"X^2 - "+B+"X + "+c+" = 0")+", "+M("X = "+q*q)+" ou "+M("X = "+rT(r*r))+". "+setT(all)+".",
{ctx:"bic-param",noask:true,guide:[GS(M("c")+" = ?",c,M("c = "+B*q*q+" - "+d*d*q**4+" = "+c)+"."),GSet("Valeurs de "+M("X = x^2")+" ? (fractions acceptées)",[q*q,r*r],M(q*q+" \\,;\\, "+rT(r*r))+"."),GSet("Toutes les solutions en "+M("x")+" ?",all,setT(all)+".")],
traps:[TSet([q,r],"Chaque valeur positive de "+M("X = x^2")+" donne deux solutions opposées."),TSet([q*q,r*r],"Ce sont les valeurs de "+M("X = x^2")+" ; reviens à "+M("x")+"."),TSet([-q,q],"L'autre valeur de X donne aussi deux solutions.")]});}return null;};

const eq3Param=()=>{for(let t=0;t<40;t++){const a=pk([2,3,4]),p=nz(-7,7),r2=nz(-4,4);if(g2(p,a)!==1||Math.abs(p)===1&&a===1)continue;const r1=p/ a,mm=-(p+a*r2),C=p*r2;if(!mm||Math.abs(mm)>20)continue;
const all=[0,r2,r1],eq=a+"x^3 + mx^2"+sg(C)+"x = 0";
return QSet("L'équation "+M(eq)+" admet la solution "+M("x = "+r2)+". Trouve "+M("m")+", puis toutes les solutions (fractions acceptées).",all,
"On remplace "+M("x")+" par "+M(r2)+" : "+M(a+" \\cdot "+par(r2**3)+" + m \\cdot "+r2*r2+sg(C*r2)+" = 0")+", donc "+M("m = "+mm)+". "+M("x("+poly([a,mm,C])+") = 0")+" ; le trinôme s'annule en "+M(r2)+" et "+M(rT(r1))+" (produit des solutions "+M(rT(C/ a))+"). "+setT(all)+".",
{ctx:"eq3-param",noask:true,guide:[GS(M("m")+" = ?",mm,M("m = "+mm)+"."),GSet("Solutions du trinôme "+M(poly([a,mm,C]))+" ? (fractions acceptées)",[r2,r1],M(r2+" \\,;\\, "+rT(r1))+"."),GSet("Toutes les solutions ?",all,setT(all)+".")],
traps:[TSet([r2,r1],"Le facteur "+M("x")+" donne aussi une solution."),TSet([0,r2],"Le trinôme a une deuxième solution : cherche-la."),TSet([0,r2,-r1],"Vérifie le signe de la solution fractionnaire en la remplaçant.")]});}return null;};

const eq3Grouper=()=>{for(let t=0;t<40;t++){const a=pk([2,3,4]),s=nz(-9,9),k=ri(1,3);if(g2(s,a)!==1||Math.abs(s/ a)===k)continue;const r=s/ a,all=[-k,k,r];
const L=a+"x^3"+sg(s*k*k),Rt=(s===1?"":s===-1?"-":s)+"x^2"+sg(a*k*k)+"x";
return QSet("Résous : "+M(L+" = "+Rt)+" (fractions acceptées).",all,
"On ramène à 0 : "+M(poly([a,-s,-a*k*k,s*k*k])+" = 0")+". Groupements : "+M("x^2("+poly([a,-s])+")"+" - "+k*k+"("+poly([a,-s])+") = ("+poly([a,-s])+")(x^2 - "+k*k+") = ("+poly([a,-s])+")(x - "+k+")(x + "+k+")")+". "+setT(all)+".",
{ctx:"eq3-grouper",noask:true,guide:[GS("Ramène à 0 et groupe les termes deux par deux : le facteur commun s'annule en "+M("x")+" = ? (fraction)",r,M("x = "+rT(r))+"."),GSet("Le facteur qui reste s'annule en ?",[-k,k],M("x^2 = "+k*k)+" : "+M("\\pm "+k)+"."),GSet("Toutes les solutions ?",all,setT(all)+".")],
traps:[TSet([r],"Le second facteur donne aussi des solutions."),TSet([r,k],M("x^2 = "+k*k)+" a deux solutions opposées."),TSet([-r,-k,k],"Vérifie le signe : remplace la solution fractionnaire dans le facteur commun.")]});}return null;};

const f2Arche=()=>{for(let t=0;t<40;t++){const L=pk([8,10,12,16,20]),H=pk([4,5,6,7.5,8,9]),w=pk([2.5,3,3.5,4,5]);if(w>0.6*L)continue;const e=w/ 2,a=-H/((L/ 2)**2),v=H+a*e*e;if(Math.abs(v*1000-Math.round(v*1000))>1e-6||Math.abs(v-Math.round(v))<1e-9&&R.rand()<0.6)continue;
const[obj,x]=pk([["Une arche de pont","au-dessus de la route"],["L'entrée d'un tunnel","au-dessus de la chaussée"],["Le portail d'un hangar","au-dessus du sol"]]);
return Qv(obj+" a la forme d'une parabole : elle mesure "+M(nb(L)+"\\ \\text{m}")+" de large au sol et "+M(nb(H)+"\\ \\text{m}")+" de haut en son milieu. Un camion de "+M(nb(w)+"\\ \\text{m}")+" de large passe exactement au milieu. Quelle hauteur maximale (en m) peut-il avoir, sans toucher l'arche avec ses coins ?",v,
"Origine au milieu, au sol : "+M("f(x) = ax^2 + "+nb(H))+" et "+M("f("+nb(L/ 2)+") = 0")+", donc "+M("a = -\\frac{"+nb(H)+"}{"+nb((L/ 2)**2)+"}")+". Les coins du camion sont à "+M(nb(e))+" m du milieu : "+M("f("+nb(e)+") = "+nb(H)+" - \\frac{"+nb(H)+" \\cdot "+nb(e*e)+"}{"+nb((L/ 2)**2)+"} = "+nb(v))+" m.",
{ctx:"f2-arche",guide:[GS("Origine au milieu, au sol : "+M("f(x) = ax^2 + "+nb(H))+". Coefficient "+M("a")+" ? (fraction acceptée)",a,M("a = -\\frac{"+nb(H)+"}{"+nb((L/ 2)**2)+"}")+" (l'arche touche le sol à "+M(nb(L/ 2))+" m du milieu)."),GS("Distance d'un coin du camion au milieu (m) ?",e,M(nb(e))+"."),GS("Hauteur maximale (m) ?",v,M(nb(v))+".")],
traps:[TR(H,"C'est la hauteur au milieu ; le camion touche l'arche par ses coins."),TR(H+a*w*w,"Le camion est centré : ses coins sont à la moitié de sa largeur du milieu."),TR(H*(1-w/ L),"L'arche n'est pas un triangle : la hauteur suit une parabole.")]});}return null;};

const f2Jet=()=>{for(let t=0;t<60;t++){const L=pk([6,8,10,12]),x1=pk([0.5,1,1.5,2,2.5,3]),H=pk([2,2.5,3,4,5,6]);if(x1>=L/ 2)continue;const a=-4*H/(L*L),y=-a*x1*(L-x1);if(Math.abs(y*100-Math.round(y*100))>1e-6||y<0.5)continue;
const[obj,dep]=pk([["Le jet d'eau d'un arrosage automatique part du sol","du point de départ"],["Un dauphin sort de l'eau et y retombe : sa trajectoire est une parabole qui part de la surface","du point où il sort de l'eau"],["Une balle frappée depuis le sol suit une parabole","du point de frappe"]]);
const all=[x1,L-x1];
return QSet(obj+", retombe à "+M(nb(L)+"\\ \\text{m}")+" et monte jusqu'à "+M(nb(H)+"\\ \\text{m}")+". À quelles distances "+dep+" (horizontalement) est-il à "+M(nb(y)+"\\ \\text{m}")+" de haut ? Sépare les deux distances par « ; ».",all,
M("f(x) = ax(x - "+L+")")+" ; sommet en "+M("x = "+nb(L/ 2))+" : "+M("a \\cdot "+nb(L/ 2)+" \\cdot ("+nb(-L/ 2)+") = "+nb(H))+", "+M("a = "+rT(a))+". "+M("f(x) = "+nb(y))+" donne "+M("x^2 - "+L+"x + "+nb(x1*(L-x1))+" = 0")+" : "+M("x = "+nb(x1))+" ou "+M("x = "+nb(L-x1))+" m.",
{ctx:"f2-jet",noask:true,guide:[GS("Avec "+M("f(x) = ax(x - "+L+")")+" : "+M("a")+" = ? (fraction acceptée)",a,M("a = "+rT(a))+" (le sommet est à "+M(nb(H))+" m, au milieu)."),GS("L'équation "+M("f(x) = "+nb(y))+" s'écrit "+M("x^2 - "+L+"x + c = 0")+" : "+M("c")+" = ?",x1*(L-x1),M(nb(x1*(L-x1)))+"."),GSet("Distances (m) ?",all,M(nb(x1)+" \\,;\\, "+nb(L-x1))+".")],
traps:[TSet([x1],"La trajectoire est symétrique : il y a une seconde distance, en redescendant."),TSet([L/ 2],"C'est le sommet ; il y est à "+M(nb(H))+" m."),TSet([0,L],"Ce sont les points au sol (hauteur 0).")]});}return null;};

const canonZerosF0=()=>{for(let t=0;t<60;t++){const p=nz(-6,5),q=p+pk([1,3,5,7]),a=pk([-2,-1,1,2,-0.5,0.5]),c=a*p*q;if(!q||!Number.isInteger(c)||!c||Math.abs(c)>30)continue;const h=(p+q)/ 2,k=a*(h-p)*(h-q);
return QP("Une parabole coupe l'axe des "+M("x")+" en "+M(p)+" et "+M(q)+", et l'axe des "+M("y")+" en "+M(c)+". Quel est son sommet ? Réponds « x ; y » (fractions acceptées).",[h,k],
M("f(x) = a("+xm(p)+")("+xm(q)+")")+" et "+M("f(0) = a \\cdot "+par(-p)+" \\cdot "+par(-q)+" = "+c)+", donc "+M("a = "+rT(a))+". "+M("h = \\frac{"+p+" + "+par(q)+"}{2} = "+rT(h))+", "+M("k = f("+rT(h)+") = "+rT(k))+" : sommet "+M("\\left("+rT(h)+" \\,;\\, "+rT(k)+"\\right)")+".",
{ctx:"canon-zeros-f0",guide:[GS(M("a")+" = ? (fraction acceptée)",a,M("a = \\frac{"+c+"}{"+p*q+"} = "+rT(a))+"."),GS("Abscisse du sommet ? (fraction)",h,M(rT(h))+" (milieu des zéros)."),GS("Ordonnée du sommet ? (fraction)",k,M(rT(k))+".")],
traps:keepP([h,k],[TP([h,(h-p)*(h-q)],"Le coefficient "+M("a")+" n'est pas 1 : calcule-le avec l'ordonnée à l'origine."),TP([h,c],"C'est "+M("f(0)")+", pas l'ordonnée du sommet."),TP([k,h],"D'abord x, puis y.")])});}return null;};

const sommetCoefs=()=>{for(let t=0;t<60;t++){const a=pk([1,2,-1,-2,3]),b=nz(-9,9),c=nz(-9,9),h=-b/(2*a),k=c-(b*b)/(4*a);if(Number.isInteger(h)||Math.abs(k*8-Math.round(k*8))>1e-9)continue;
return QP("La parabole d'équation "+M("y = "+(a===1?"":a===-1?"-":a)+"x^2 + bx + c")+" a pour sommet "+M("S\\left("+rT(h)+" \\,;\\, "+rT(k)+"\\right)")+". Trouve "+M("b")+" et "+M("c")+" : réponds « b ; c ».",[b,c],
M("y = "+(a===1?"":a===-1?"-":a)+"\\left(x "+(h<0?"+ "+rT(-h):"- "+rT(h))+"\\right)^2 "+(k<0?"- "+rT(-k):"+ "+rT(k)))+" ; on développe : "+M("b = -2 \\cdot "+par(a)+" \\cdot "+(h<0?"\\left("+rT(h)+"\\right)":rT(h))+" = "+b)+", "+M("c = "+par(a)+" \\cdot \\left("+rT(h)+"\\right)^2 "+(k<0?"- "+rT(-k):"+ "+rT(k))+" = "+c)+".",
{ctx:"sommet-coefs",guide:[GS(M("b")+" = ?",b,M("b = -2ah = "+b)+"."),GS(M("c")+" = ?",c,M("c = ah^2 + k = "+c)+".")],
traps:keepP([b,c],[TP([-b,c],"En développant "+M("(x - h)^2")+", le terme en "+M("x")+" est "+M("-2hx")+" : attention au signe."),TP([b,k],M("c")+" n'est pas "+M("k")+" : il faut ajouter "+M("ah^2")+"."),a!==1?TP([b,h*h+k],"Le coefficient "+M("a")+" multiplie aussi "+M("h^2")+"."):null])});}return null;};
add("eq3",1,O("eq3",1,"evidence","x2-evidence","produit","ramener"));
add("eq3",2,O("eq3",2,"x2-ramener","carre-parfait","trinome","facteur-positif"));
add("eq3",3,O("eq3",3,"erreur","racines","facteur-num","groupements").concat([PLN(eq3Param,"remplacer "+M("x")+" par la solution connue pour trouver "+M("m")+", puis mettre "+M("x")+" en évidence","diviser l'équation par "+M("x"),"appliquer la formule du discriminant à l'équation de degré 3"),
PLN(eq3Grouper,"tout ramener à 0, grouper les termes deux par deux, puis factoriser","diviser les deux membres par "+M("x"),"développer puis isoler "+M("x^3"))]));
T12.eq3=[["Mettre x en évidence",["evidence","x2-evidence","facteur-positif","facteur-num","eq3-param"]],["Ramener à 0 avant de factoriser (ne pas diviser par x)",["ramener","x2-ramener","erreur"]],["Produit de facteurs",["produit","racines"]],["Mise en évidence puis trinôme ou identité",["carre-parfait","trinome"]],["Groupements",["groupements","eq3-grouper"]]];
C12L.eq3=["Mise en évidence, ramener à 0, produit","x³ = kx², carré parfait, trinôme, facteur sans zéro","Erreur (division par x), racines, facteur numérique, groupements"];
add("f2",1,O("f2",1,"sommet-canon","zeros-lus","sommet-lu","ordonnee"));
add("f2",2,O("f2",1,"zeros").concat(O("f2",2,"equation-a","sommet-dev","axe-sym","min","max","canonique-lue")));
add("f2",3,O("f2",3,"sommet-frac","a-sommet-point","tangent-axe","zeros-sommet","a-zeros-f0").concat([PLN(f2Arche,"placer un repère, trouver "+M("a")+" avec le sommet et un zéro, puis calculer l'image au coin du camion","faire une règle de trois entre la largeur et la hauteur","soustraire la largeur du camion à la hauteur"),
PLN(f2Jet,"écrire "+M("f")+" avec ses zéros, trouver "+M("a")+" avec le sommet, puis résoudre "+M("f(x) = h"),"diviser la hauteur par la distance","calculer l'image de la hauteur donnée")]));
T12.f2=[["Zéros (calcul ou lecture)",["zeros-lus","zeros","equation-a","zeros-sommet","f2-jet"]],["Sommet et axe de symétrie",["sommet-canon","sommet-lu","sommet-dev","axe-sym","sommet-frac"]],["Extremum, ordonnée à l'origine, contact avec l'axe",["ordonnee","min","max","tangent-axe"]],["Retrouver l'expression sur un graphique",["canonique-lue","a-sommet-point","a-zeros-f0","f2-arche"]]];
C12L.f2=["Sommet, zéros lus, ordonnée à l'origine","Zéros calculés, sommet par la formule, axe, extremum, expression lue","Sommet fractionnaire, a par un point, tangence, zéros"];


const sommetAf=()=>{for(let t=0;t<30;t++){const h=nz(-4,4),k=nz(-6,6),a=pk([-3,-2,-1,2,3]),u=h+nz(-3,3),v=a*(u-h)**2+k;
return Qv("Une parabole a pour sommet "+M("S("+h+" \\,;\\, "+k+")")+" et pour coefficient dominant "+M("a = "+a)+". Calcule "+M("f("+u+")")+".",v,
"Forme canonique : "+M("f(x) = "+(a===-1?"-":a)+"("+xm(h)+")^2"+sg(k))+" ; "+M("f("+u+") = "+a+" \\cdot "+par(u-h)+"^2"+sg(k)+" = "+v)+".",
{ctx:"sommet-a-f",guide:[{ask:"Forme canonique "+M("f(x) = a(x - h)^2 + k")+" :",spec:{kind:"expr",expr:a+"*(x-("+h+"))^2+("+k+")"},sol:M((a===-1?"-":a)+"("+xm(h)+")^2"+sg(k))+"."},GS(M("f("+u+")")+" = ?",v,M(v)+".")],
traps:[TR(a*(u+h)**2+k,"Sommet "+M("S("+h+" ; "+k+")")+" : on écrit "+M("(x - "+par(h)+")^2")+".")]});}return null;};
const zerosFrac=()=>{for(let t=0;t<30;t++){const p=nz(-5,5),q=2,r=nz(-5,5),a=pk([2,4,-2,6]);if(g2(p,q)!==1||a%q)continue;
const cs=mul([a/ q],mul([q,-p],[1,-r]));if(cs.some((c)=>!Number.isInteger(c))||Math.abs(p/ q-r)<1e-9)continue;
return QX("Une fonction du 2e degré a pour zéros "+M(rT(p/ q))+" et "+M(r)+", et pour coefficient dominant "+M(a)+". Donne son expression développée.",pE(cs),
"Forme factorisée : "+M("f(x) = "+a+"\\left(x - "+(p<0?"\\left("+rT(p/ q)+"\\right)":rT(p/ q))+"\\right)("+xm(r)+") = "+a/ q+"("+lin(q,-p)+")("+xm(r)+") = "+poly(cs))+".",
{ctx:"zeros-frac",form:"expanded",canon:poly(cs),guide:[GX("Produit "+M("("+lin(q,-p)+")("+xm(r)+")")+" développé",pE(mul([q,-p],[1,-r])),M(poly(mul([q,-p],[1,-r])))+"."),GX("Expression développée de "+M("f(x)"),pE(cs),M(poly(cs))+".","expanded")],
traps:[{e:pE(mul([a],mul([q,-p],[1,-r]))),m:"Le facteur "+M("x - "+rT(p/ q))+" vaut "+M("\\frac{1}{"+q+"}("+lin(q,-p)+")")+" : il reste "+M(a+" : "+q+" = "+a/ q)+" devant."}]});}return null;};
const sommetZero=()=>{for(let t=0;t<30;t++){const h=nz(-4,4),d=ri(1,4),a=pk([-2,-1,1,2,3]),k=-a*d*d,z=h+pk([-1,1])*d;const cs=[a,-2*a*h,a*h*h+k];
return QX("Une parabole a pour sommet "+M("S("+h+" \\,;\\, "+k+")")+" et coupe l'axe des "+M("x")+" en "+M(z)+". Donne l'expression développée de "+M("f(x)")+".",pE(cs),
M("f(x) = a("+xm(h)+")^2"+sg(k))+" et "+M("f("+z+") = 0")+" : "+M("a \\cdot "+par(z-h)+"^2"+sg(k)+" = 0")+", "+M("a = "+a)+". Donc "+M("f(x) = "+poly(cs))+" (l'autre zéro est "+M(2*h-z)+", symétrique par rapport à l'axe).",
{ctx:"sommet-zero",form:"expanded",canon:poly(cs),guide:[GS(M("a")+" (utilise "+M("f("+z+") = 0")+") ?",a,M(d*d+"a"+sg(k)+" = 0")+", "+M("a = "+a)+"."),GX("Expression développée",pE(cs),M(poly(cs))+".","expanded")],
traps:[{e:pE([-a,2*a*h,-a*h*h+k]),m:"Vérifie le signe de "+M("a")+" : le sommet est "+(k<0?"sous":"au-dessus de")+" l'axe et la parabole le coupe, donc elle est tournée vers le "+(k<0?"haut":"bas")+"."}]});}return null;};
const canonDonne=()=>{const h=nz(-5,5),k=nz(-6,6),a=pk([-3,-2,-1,2,3,4]),e=a+"*(x-("+h+"))^2+("+k+")",t=(a===1?"":a===-1?"-":a)+"("+xm(h)+")^2"+(k<0?" - "+-k:" + "+k);
return QX("La parabole de "+M("f")+" a pour sommet "+M("S("+h+" \\,;\\, "+k+")")+" et "+M("a = "+a)+". Écris "+M("f(x)")+" sous forme canonique.",e,
"Forme canonique "+M("f(x) = a(x - h)^2 + k")+" avec "+M("h = "+h)+" et "+M("k = "+k)+" : "+M("f(x) = "+t)+".",
{ctx:"canon-donne",canon:t.replace(/\s/g,""),guide:[GX("Forme canonique ?",e,M(t)+".")],traps:[{e:a+"*(x+("+h+"))^2+("+k+")",m:"Dans "+M("(x - h)^2")+", on SOUSTRAIT l'abscisse du sommet."}]});};
const factDonne=()=>{for(let t=0;t<30;t++){const p=nz(-6,6),q=nz(-6,6),a=pk([-2,-1,2,3]);if(p>=q)continue;const e=a+"*(x-("+p+"))*(x-("+q+"))",tt=(a===-1?"-":a)+"("+xm(p)+")("+xm(q)+")";
return QX("Une parabole coupe l'axe des "+M("x")+" en "+M(p)+" et en "+M(q)+", et "+M("a = "+a)+". Écris "+M("f(x)")+" sous forme factorisée.",e,
"Forme factorisée "+M("f(x) = a(x - x_1)(x - x_2)")+" : "+M("f(x) = "+tt)+".",
{ctx:"fact-donne",canon:tt.replace(/\s/g,""),guide:[GX("Forme factorisée ?",e,M(tt)+".")],traps:[{e:a+"*(x+("+p+"))*(x+("+q+"))",m:"Un zéro "+M("x_1")+" donne le facteur "+M("(x - x_1)")+" : attention au signe."}]});}return null;};
const zeroDouble=()=>{const r=nz(-5,5),a=pk([-2,-1,2,3]),e=a+"*(x-("+r+"))^2",tt=(a===-1?"-":a)+"("+xm(r)+")^2";
return QX("Une parabole touche l'axe des "+M("x")+" en un seul point, d'abscisse "+M(r)+" (zéro double), et "+M("a = "+a)+". Écris "+M("f(x)")+".",e,
"Zéro double "+M(r)+" : "+M("f(x) = a(x - "+par(r)+")^2 = "+tt)+" (le sommet est sur l'axe).",
{ctx:"zero-double",canon:tt.replace(/\s/g,""),guide:[GX(M("f(x)")+" ?",e,M(tt)+".")],traps:[{e:a+"*(x+("+r+"))^2",m:"Le zéro "+M(r)+" donne le facteur "+M("("+xm(r)+")")+"."}]});};
add("f2expr",1,[canonDonne,factDonne,zeroDouble]);
add("f2expr",2,[old("f2expr",2,["sommet-point"]),old("f2expr",2,["zeros-point"]),old("f2expr",2,["graph-sommet"]),zerosFrac,old("f2expr",1,["sommet-a"]),sommetAf,old("f2expr",1,["zeros-a"]),old("f2expr",1,["zeros-ordonnee"])]);
add("f2expr",3,[old("f2expr",3,["trois-points"]),old("f2expr",3,["axe-point"]),old("f2expr",3,["zeros-extremum"]),sommetZero]);
T12.f2expr=[["Expression à partir du sommet (forme canonique)",["canon-donne","sommet-a","sommet-a-f","graph-sommet"]],["Expression à partir des zéros (forme factorisée)",["fact-donne","zero-double","zeros-a","zeros-frac","zeros-extremum"]],["Trouver a grâce à un point",["zeros-ordonnee","sommet-point","zeros-point","sommet-zero"]],["Trois points, axe de symétrie (système)",["trois-points","axe-point"]]];
C12L.f2expr=["Écrire la forme : sommet et a, zéros et a, zéro double","Sommet et point, zéros et point, sommet lu, zéro fractionnaire, forme développée (sommet et a, zéros et a, zéros et ordonnée)","Trois points, axe et point, zéros et extremum, sommet et zéro"];




const interDelta=()=>{const sg=(v)=>(v<0?" - "+-v:" + "+v),m=pk([-4,-2,2,4]),c=ri(-4,4),dl=pk([-12,-8,-4,4,8,16,20,24]),kv=c-(m*m-dl)/ 4,n=dl>0?2:0;
return Qv("On cherche le nombre de points communs à la parabole "+M("y = x^2"+(c?sg(c):""))+" et à la droite "+M("y = "+poly([m,kv]))+". Calcule le discriminant "+M("\\Delta")+" de l'équation obtenue en égalant les deux expressions.",dl,
M("x^2"+sg(-m)+"x"+(c-kv?sg(c-kv):"")+" = 0")+" : "+M("\\Delta = "+par(-m)+"^2 - 4 \\cdot "+par(c-kv)+" = "+dl)+(n===2?" > 0 : deux points communs.":" < 0 : aucun point commun."),
{ctx:"delta",traps:[TR(-dl,"Δ = b² − 4ac : attention aux signes."),TR(m*m+4*(c-kv),"Δ = b² − 4ac : on soustrait 4ac.")]});};
const interFrac=()=>{for(let t=0;t<40;t++){const a=pk([2,3]),p=nz(-4,4),r=nz(-4,4),q=a;if(g2(p,q)!==1)continue;
const D=mul([q,-p],[1,-r]),m=nz(-4,4),c=ri(-5,5),f=[D[0],D[1]+m,D[2]+c];
return QSet("Détermine les abscisses des points d'intersection de "+M("f(x) = "+poly(f))+" et "+M("g(x) = "+poly([m,c]))+" (valeurs exactes).",[p/ q,r],
M("f(x) = g(x) \\iff "+poly(D)+" = 0")+" ; "+M("\\Delta = "+(D[1]**2-4*D[0]*D[2]))+" : "+setT([p/ q,r])+".",{ctx:"inter-frac",noask:true,
guide:[GX("Équation ramenée à 0 : membre de gauche réduit",pE(D),M(poly(D)+" = 0")+"."),GSet("Abscisses ?",[p/ q,r],setT([p/ q,r])+".")],traps:[TSet([-p/ q,-r],"Vérifie les signes dans la formule : "+M("x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}")+".")]});}return null;};
const milieuInter=()=>{for(let t=0;t<40;t++){const p=nz(-5,5),r=nz(-5,5),m=nz(-3,3),c=ri(-6,6);if(p===r)continue;const D=[1,-(p+r),p*r],f=[1,D[1]+m,D[2]+c],X=(p+r)/ 2,Y=m*X+c;
return QP("La parabole "+M("y = "+poly(f))+" et la droite "+M("y = "+poly([m,c]))+" se coupent en deux points "+M("A")+" et "+M("B")+". Donne les coordonnées du milieu du segment "+M("[AB]")+". Réponds « x ; y ».",[X,Y],
M(poly(f)+" = "+poly([m,c])+" \\iff "+poly(D)+" = 0")+", d'où "+M("x = "+p)+" et "+M("x = "+r)+". Points "+M("("+p+" \\,;\\, "+(m*p+c)+")")+" et "+M("("+r+" \\,;\\, "+(m*r+c)+")")+" ; milieu "+M("\\left("+rT(X)+" \\,;\\, "+rT(Y)+"\\right)")+".",
{ctx:"milieu-inter",guide:[GSet("Abscisses des points communs ?",[p,r],setT([p,r])+"."),GS("Abscisse du milieu ?",X,M("\\frac{"+p+" + "+par(r)+"}{2} = "+rT(X))+"."),GS("Ordonnée du milieu (sur la droite) ?",Y,M(rT(Y))+".")],
traps:[{spec:{kind:"pair",values:[X,X*X+f[1]*X+f[2]]},m:"Le milieu est sur la droite, pas sur la parabole : moyenne des ordonnées des deux points."}]});}return null;};


const verifCommun=()=>{for(let t=0;t<30;t++){const m=nz(-3,4),a=pk([1,-1,2]),b=ri(-4,4),c=ri(-5,5),y1=a*m*m+b*m+c,k=nz(-4,4),ok=pk([true,false]),d=ok?y1-k*m:y1-k*m+pk([1,-1,2]);
const y2=k*m+d;if(y2===y1&&!ok)continue;
return Object.assign(Qv("Le point "+M("P("+m+" \\,;\\, "+y1+")")+" est-il un point commun à la parabole "+M("y = "+poly([a,b,c]))+" et à la droite "+M("y = "+poly([k,d]))+" ?<br>(1) oui<br>(2) non<br>Écris son numéro.",y2===y1?1:2,
"Parabole : "+M("y("+m+") = "+y1)+" ; droite : "+M(k+" \\cdot "+par(m)+sg(d)+" = "+y2)+". "+(y2===y1?"Les deux donnent "+M(y1)+" : oui.":M(y2+" \\ne "+y1)+" : P n'est pas sur la droite, non."),
{ctx:"verif-commun",traps:[TR(y2===y1?2:1,"Un point commun doit vérifier LES DEUX équations.")]}),{choix:2,shownOk:true});}return null;};
const quelleEquation=()=>{const a=pk([1,2,-1]),a2=pk([-1,1,3,-2]),b=ri(-5,5),c=ri(-6,6),k=ri(-4,4),d=ri(-6,6);if(a===a2)return null;const P1=poly([a,b,c]),P2=poly([a2,k,d]),lhs=poly([a-a2,b-k,c-d]);
const opts=[[M(lhs+" = 0"),true],[M(poly([a+a2,b+k,c+d])+" = 0"),false,"On soustrait les termes de la deuxième parabole, on ne les ajoute pas."],[M(P1+" = 0"),false,"Ce sont les zéros de la première parabole, pas les points communs."],[M(poly([a-a2,b+k,c+d])+" = 0"),false,"Tous les termes changent de signe en passant à gauche."]];
for(let i=opts.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[opts[i],opts[j]]=[opts[j],opts[i]];}
const kk=opts.findIndex((o)=>o[1])+1;
return Object.assign(Qv("Pour trouver les abscisses des points communs aux paraboles "+M("y = "+P1)+" et "+M("y = "+P2)+", quelle équation résout-on ?"+opts.map((o,i)=>"<br>("+(i+1)+") "+o[0]).join("")+"<br>Écris son numéro.",kk,
"On égalise : "+M(P1+" = "+P2)+", puis on ramène tout à gauche : "+M(lhs+" = 0")+".",
{ctx:"quelle-equation",traps:opts.map((o,i)=>(o[1]?null:TR(i+1,o[2]))).filter(Boolean)}),{choix:4,shownOk:true});};
add("inter",1,O("inter",1,"deux-droites-graphe","x2-droite").concat([verifCommun]));
add("inter",2,O("inter",2,"general","point-droite").concat([interDelta,interFrac],O("inter",1,"point","deux-droites")));

const autrePoint=()=>{for(let t=0;t<30;t++){const x1=R.nz(-4,4),x2=R.nz(-4,4);if(x1===x2||-x1===x2)continue;
const m=x1+x2;if(m===0)continue;
return Qv("La droite "+M("y = "+(m===1?"":m===-1?"-":m)+"x + p")+" coupe la parabole "+M("y = x^2")+" au point d'abscisse "+M(x1)+". Quelle est l'abscisse de l'autre point d'intersection ?",x2,
"Le point d'abscisse "+M(x1)+" est sur la parabole : "+M("y = "+x1*x1)+". Sur la droite : "+M(x1*x1+" = "+m+" \\cdot "+(x1<0?"("+x1+")":x1)+" + p")+", donc "+M("p = "+(x1*x1-m*x1))+". "+M("x^2 = "+m+"x"+sg(x1*x1-m*x1))+" : "+M("x^2"+sg(-m)+"x"+sg(-(x1*x1-m*x1))+" = 0")+", solutions "+M(x1)+" et "+M(x2)+".",
{ctx:"autre-point",guide:[GS("Plan : trouver "+M("p")+" avec le point connu, puis résoudre l'équation d'intersection. "+M("p")+" = ?",x1*x1-m*x1,M("p = "+(x1*x1-m*x1))+"."),GS("Autre abscisse ?",x2,M(x2)+" (le produit des solutions vaut "+M(-(x1*x1-m*x1))+").")],
traps:[TR(-x1,"La parabole est symétrique, mais la droite ne l'est pas : résous l'équation."),TR(x1,"C'est le point donné ; on demande l'autre.")]});}return null;};
add("inter",3,O("inter",3,"tangente-h","distance","coef-a").concat([milieuInter,autrePoint]));
T12.inter=[["Deux droites",["deux-droites","deux-droites-graphe"]],["Parabole et droite : abscisses des points communs",["x2-droite","general","coef-a","inter-frac","distance"]],["Coordonnées des points communs",["verif-commun","point","point-droite","milieu-inter","autre-point"]],["Nombre de points communs, tangence (Δ)",["delta","tangente-h"]]];
C12L.inter=["Deux droites (graphe, calcul), x² et une droite, point","Cas général, abscisses fractionnaires, point, Δ","Tangence, distance, coefficient a, milieu des points communs"];


const OPS=["<","<=",">",">="];
const trinomeSimple=()=>{for(let t=0;t<30;t++){const p=nz(-6,6),q=nz(-6,6),op=pk(OPS);if(p>=q)continue;const f=(x)=>(x-p)*(x-q),ivs=signSet(f,[p,q],[],op);
return QS("Résous "+M(poly([1,-(p+q),p*q])+" "+OPT[op]+" 0")+".",ivs,"Zéros "+M(p)+" et "+M(q)+" (somme "+M(p+q)+", produit "+M(p*q)+") ; "+M("a = 1 > 0")+" : négatif entre les zéros, positif à l'extérieur. "+M("S = "+SolSet.show(ivs))+".",
{ctx:"trinome-simple",guide:[GSet("Zéros du trinôme ?",[p,q],setT([p,q])+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec(signSet((x)=>-f(x),[p,q],[],op)),m:"Avec "+M("a > 0")+", le trinôme est NÉGATIF entre ses zéros."}]});}return null;};
const produitSigne=()=>{for(let t=0;t<30;t++){const k=pk([-2,-3,2,3]),r=nz(-4,4),op=pk(OPS);

const f=(x)=>k*(1-2*x)*(x-r)**2,ivs=signSet(f,[0.5,r],[],op);if(r===0)continue;
return QS("Résous "+M(k+"(1 - 2x)("+xm(r)+")^2 "+OPT[op]+" 0")+".",ivs,
"Zéros "+M("\\frac{1}{2}")+" et "+M(r)+" (double : "+M("("+xm(r)+")^2 \\ge 0")+" ne change pas de signe). Tableau de signes de "+M(k)+", "+M("1 - 2x")+" et "+M("("+xm(r)+")^2")+" : "+M("S = "+SolSet.show(ivs))+".",
{ctx:"produit-signe",guide:[GSet("Zéros ?",[0.5,r],setT([0.5,r])+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet((x)=>k*(1-2*x),[0.5],[],op)),m:"Le carré "+M("("+xm(r)+")^2")+" s'annule en "+r+" : ce point compte (inclus pour ≤ ou ≥, exclu pour < ou >)."}]});}return null;};
const toujoursVrai=()=>{const c=pk([1,4,9,16,25]),s=Math.sqrt(c),a=pk([1,-1]),ivs=[[-2*s,false,2*s,false]];
return QS("Pour quelles valeurs de "+M("k")+" l'inéquation "+M((a<0?"-x^2 + kx - "+c+" < 0":"x^2 + kx + "+c+" > 0"))+" est-elle vraie pour TOUT nombre réel "+M("x")+" ? Donne un intervalle.",ivs,
"Le trinôme garde le signe de "+M("a")+" partout si et seulement si "+M("\\Delta < 0")+" : "+M("\\Delta = k^2 - "+4*c+" < 0 \\iff -"+2*s+" < k < "+2*s)+". "+M("S = "+SolSet.show(ivs))+".",
{ctx:"toujours-vrai",guide:[{ask:"Discriminant en fonction de "+M("k")+" :",spec:{kind:"expr",expr:"k^2-"+4*c},sol:M("\\Delta = k^2 - "+4*c)+"."},GS("Plus grande valeur de "+M("k")+" (exclue) ?",2*s,M("k^2 < "+4*c+" \\iff |k| < "+2*s)+".")],
traps:[{spec:solsetSpec([[-2*s,true,2*s,true]]),m:"Si "+M("\\Delta = 0")+", le trinôme s'annule en un point : l'inégalité stricte n'est plus vraie pour tout x."}]});};




const zerosDonnes=()=>{for(let t=0;t<30;t++){const p=nz(-6,6),q=nz(-6,6),a=pk([1,1,-1]),op=pk(OPS);if(p>=q)continue;
const f=(x)=>a*(x-p)*(x-q),ivs=signSet(f,[p,q],[],op);
return QS("Le trinôme "+M("f(x) = "+poly([a,-a*(p+q),a*p*q]))+" a pour zéros "+M(p)+" et "+M(q)+". Résous "+M("f(x) "+OPT[op]+" 0")+".",ivs,
M("a = "+a+(a>0?" > 0":" < 0"))+" : le trinôme est "+(a>0?"négatif entre les zéros et positif à l'extérieur":"positif entre les zéros et négatif à l'extérieur")+". "+M("S = "+SolSet.show(ivs))+".",
{ctx:"zeros-donnes",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet((x)=>-f(x),[p,q],[],op)),m:"Avec "+M(a>0?"a > 0":"a < 0")+", le trinôme est "+(a>0?"NÉGATIF":"POSITIF")+" entre ses zéros."}]});}return null;};
const facteursDonnes=()=>{for(let t=0;t<30;t++){const p=nz(-6,6),q=nz(-6,6),op=pk(OPS);if(p>=q)continue;
const f=(x)=>(x-p)*(x-q),ivs=signSet(f,[p,q],[],op);
return QS("Résous "+M("("+xm(p)+")("+xm(q)+") "+OPT[op]+" 0")+" : les zéros sont "+M(p)+" et "+M(q)+", et le coefficient de "+M("x^2")+" vaut 1.",ivs,
M("a = 1 > 0")+" : négatif entre "+M(p)+" et "+M(q)+", positif à l'extérieur. "+M("S = "+SolSet.show(ivs))+".",
{ctx:"facteurs-donnes",guide:[{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet((x)=>-f(x),[p,q],[],op)),m:"Avec "+M("a > 0")+", le produit est NÉGATIF entre les zéros."}]});}return null;};
const signePoint=()=>{for(let t=0;t<30;t++){const p=nz(-6,6),q=nz(-6,6),a=pk([2,3,-1,-2]);if(q-p<3)continue;
const m=pk([ri(p+1,q-1),p-ri(1,4),q+ri(1,4)]),s=a*(m-p)*(m-q)>0?1:2,opts=["positif","négatif"];
return Object.assign(Qv("Un trinôme du 2e degré a pour zéros "+M(p)+" et "+M(q)+", et son coefficient "+M("a = "+a)+". Quel est le signe de "+M("f("+m+")")+" ?<br>(1) positif<br>(2) négatif<br>Écris son numéro.",s,
M(m)+" est "+(m>p&&m<q?"entre":"à l'extérieur des")+" zéros ; avec "+M("a "+(a>0?"> 0":"< 0"))+", "+M("f("+m+")")+" est "+opts[s-1]+".",
{ctx:"signe-point",traps:[TR(3-s,"Entre les zéros, le trinôme a le signe CONTRAIRE de "+M("a")+" ; à l'extérieur, le signe de "+M("a")+".")]}),{choix:2,shownOk:true});}return null;};
add("ineq2",1,[zerosDonnes,facteursDonnes,signePoint]);
add("ineq2",2,O("ineq2",2,"erreur","coef-a","carre-parfait","delta-negatif").concat(O("ineq2",1,"diff-carres","carre-borne","produit"),[trinomeSimple]));
add("ineq2",3,O("ineq2",3,"compte-entiers","rectangle","f-g").concat([produitSigne,toujoursVrai]));
T12.ineq2=[["Produit de facteurs : tableau de signes",["facteurs-donnes","signe-point","produit","compte-entiers","produit-signe"]],["x² comparé à un nombre, différence de carrés",["diff-carres","carre-borne","erreur"]],["Trinôme : zéros et signe de a",["zeros-donnes","trinome-simple","coef-a","rectangle","f-g"]],["Δ ≤ 0 : signe constant",["carre-parfait","delta-negatif","toujours-vrai"]]];
C12L.ineq2=["Zéros donnés : signe de a ; signe en un point","Erreur, coefficient a, carré parfait, Δ < 0, différence de carrés, x² < k, produit, trinôme simple","Entiers, rectangle, f ≥ g, −2(1 − 2x)(x − 3)², vrai pour tout x"];


const evidenceTrinome=()=>{for(let t=0;t<30;t++){const k=pk([2,3,-2,5]),p=nz(-6,6),q=nz(-6,6);if(p===q||p===-q)continue;const cs=[k,-k*(p+q),k*p*q],E=k+"*(x-("+p+"))*(x-("+q+"))";
return QX("Factorise : "+M(poly(cs))+".",E,"Mise en évidence de "+M(k)+" : "+M(k+"("+poly([1,-(p+q),p*q])+")")+" ; somme "+M(p+q)+", produit "+M(p*q)+" : "+M(k+"("+xm(p)+")("+xm(q)+")")+".",
{ctx:"evidence-trinome",form:"product",canon:k+"("+xm(p)+")("+xm(q)+")",guide:[GX("Trinôme après la mise en évidence de "+M(k),pE([1,-(p+q),p*q]),M(poly([1,-(p+q),p*q]))+"."),GX("Factorisation complète",E,M(k+"("+xm(p)+")("+xm(q)+")")+".","product")],
traps:[{e:k+"*("+pE([1,-(p+q),p*q])+")",m:"Le trinôme entre parenthèses se factorise encore (somme et produit)."}]});}return null;};
const carreCoef=()=>{for(let t=0;t<30;t++){const a=ri(2,5),b=nz(-7,7);if(g2(a,b)!==1)continue;const cs=[a*a,2*a*b,b*b],E="("+a+"*x+("+b+"))^2";
return QX("Factorise : "+M(poly(cs))+".",E,M(a*a+"x^2 = ("+a+"x)^2")+", "+M(b*b+" = "+Math.abs(b)+"^2")+" et "+M(Math.abs(2*a*b)+"x = 2 \\cdot "+a+"x \\cdot "+Math.abs(b))+" : carré parfait "+M("("+lin(a,b)+")^2")+".",
{ctx:"carre-coef",form:"product",canon:"("+lin(a,b)+")^2",guide:[GS("Le trinôme est un carré parfait "+M("(ax + b)^2")+" avec "+M("a > 0")+" : "+M("a")+" = ?",a,M(a*a+"x^2 = ("+a+"x)^2")+"."),GX("Factorisation",E,M("("+lin(a,b)+")^2")+".","product")],
traps:[{e:"("+a+"*x+("+-b+"))^2",m:"Le signe du terme en x donne le signe dans la parenthèse."}]});}return null;};
const deuxFracZeros=()=>{for(let t=0;t<40;t++){const p=ri(2,3),q=nz(-5,5),r=ri(2,4),s=nz(-5,5);if(g2(p,q)!==1||g2(r,s)!==1||p===r&&q===s)continue;
const cs=mul([p,q],[r,s]);if(g2(g2(cs[0],cs[1]),cs[2])!==1)continue;const E="("+p+"*x+("+q+"))*("+r+"*x+("+s+"))";
return QX("Factorise : "+M(poly(cs))+" (tu peux chercher ses zéros avec la formule).",E,M("\\Delta = "+(cs[1]**2-4*cs[0]*cs[2]))+", zéros "+M(rT(-q/ p))+" et "+M(rT(-s/ r))+" : "+M(poly(cs)+" = "+cs[0]+"\\left(x - "+(q>0?"\\left("+rT(-q/ p)+"\\right)":rT(-q/ p))+"\\right)\\left(x - "+(s>0?"\\left("+rT(-s/ r)+"\\right)":rT(-s/ r))+"\\right) = ("+lin(p,q)+")("+lin(r,s)+")")+".",
{ctx:"deux-frac-zeros",form:"product",canon:"("+lin(p,q)+")("+lin(r,s)+")",guide:[GSet("Zéros du trinôme ?",[-q/ p,-s/ r],setT([-q/ p,-s/ r])+"."),GX("Factorisation à coefficients entiers",E,M("("+lin(p,q)+")("+lin(r,s)+")")+".","product")],
traps:[{e:"(x+("+q/ p+"))*(x+("+s/ r+"))",m:"N'oublie pas le coefficient dominant "+M(cs[0])+" devant (ou réparti dans les facteurs)."}]});}return null;};
add("trinfact",1,O("trinfact",1,"double","zeros","unitaire").concat([carreCoef]));
add("trinfact",2,O("trinfact",2,"zero-fraction","reconstruire","coef-a").concat([evidenceTrinome]));

const zerosPoint=()=>{for(let t=0;t<30;t++){const z1=R.nz(-5,5),z2=R.nz(-5,5),a=R.nz(-3,3),x0=pk([0,1,-1,2].filter((u)=>u!==z1&&u!==z2));if(z1>=z2)continue;const y0=a*(x0-z1)*(x0-z2);if(y0===0)continue;
return Qv("Le trinôme "+M("f(x) = ax^2 + bx + c")+" a pour zéros "+M(z1)+" et "+M(z2)+", et "+M("f("+x0+") = "+y0)+". Que vaut "+M("a")+" ?",a,
"Forme factorisée : "+M("f(x) = a(x"+sg(-z1)+")(x"+sg(-z2)+")")+". En "+M("x = "+x0)+" : "+M("a \\cdot "+(x0-z1<0?"("+(x0-z1)+")":x0-z1)+" \\cdot "+(x0-z2<0?"("+(x0-z2)+")":x0-z2)+" = "+y0)+", donc "+M("a = "+a)+".",
{ctx:"zeros-point",guide:[GS("Plan : écrire f sous forme factorisée avec les zéros, puis utiliser le point. Produit "+M("("+x0+sg(-z1)+")("+x0+sg(-z2)+")")+" = ?",(x0-z1)*(x0-z2),M((x0-z1)*(x0-z2))+"."),GS(M("a")+" = ?",a,M("a = \\frac{"+y0+"}{"+(x0-z1)*(x0-z2)+"} = "+a)+".")],
traps:[TR(-a,"Les facteurs sont \\((x - \\text{zéro})\\) : attention aux signes."),TR(y0,"C'est "+M("f("+x0+")")+" ; "+M("a = f("+x0+")")+" divisé par le produit.")]});}return null;};

add("trinfact",3,O("trinfact",3,"double-coef","deux-fractions","discriminant").concat([deuxFracZeros,zerosPoint]));
T12.trinfact=[["Somme et produit (a = 1), zéros",["unitaire","zeros"]],["Identités (carré parfait, différence de carrés)",["double","carre-coef","double-coef","deux-fractions"]],["Coefficient a ≠ 1 (mise en évidence, zéros par Δ)",["evidence-trinome","zero-fraction","coef-a","deux-frac-zeros"]],["Reconstruire un trinôme, nombre de zéros",["zeros-point","reconstruire","discriminant"]]];
C12L.trinfact=["Carré parfait, somme et produit, mise en évidence","Zéro fractionnaire, reconstruire, a < 0, (ax + b)²","Carré à coefficient, 4x² − 9, Δ, deux zéros fractionnaires"];




const abscisse=()=>{const fr=R.rand()<1/ 3,a=fr?pk([-1,1]):pk([-3,-2,-1,1,2,3]),h=fr?(2*ri(-5,4)+1)/ 2:nz(-6,6),b=-2*a*h,c=ri(-9,9),mx=a<0;
return Qv("Pour quelle valeur de "+M("x")+" la fonction "+M("f(x) = "+poly([a,b,c]))+" atteint-elle son "+(mx?"maximum":"minimum")+" ?"+(fr?" (fraction acceptée)":""),h,M("x = -\\frac{b}{2a} = -\\frac{"+b+"}{"+2*a+"} = "+rT(h))+" (abscisse du sommet ; "+M("a "+(mx?"< 0":"> 0"))+" : "+(mx?"maximum":"minimum")+").",
{ctx:"abscisse",guide:[GS(M("-\\frac{b}{2a}")+" = ?",h,M(rT(h))+".")],traps:[TR(-h,M("x = -\\frac{b}{2a}")+" : attention au signe."),TR(a*h*h+b*h+c,"C'est la valeur de l'extremum ; on demande où il est atteint.")]});};
const valeurExt=()=>{const a=pk([-3,-2,-1,1,2,3]),h=nz(-5,5),k=ri(-9,12),b=-2*a*h,c=a*h*h+k,mx=a<0;
return Qv("Quelle est la valeur "+(mx?"maximale":"minimale")+" de "+M("f(x) = "+poly([a,b,c]))+" ?",k,"Sommet en "+M("x = -\\frac{b}{2a} = "+h)+" ; "+M("f("+h+") = "+k)+". C'est un "+(mx?"maximum":"minimum")+" car "+M("a "+(mx?"< 0":"> 0"))+".",
{ctx:"valeur-ext",guide:[GS("Abscisse du sommet ?",h,M(h)+"."),GS("Valeur "+(mx?"maximale":"minimale")+" ?",k,M("f("+h+") = "+k)+".")],traps:[TR(h,"C'est l'abscisse du sommet ; on demande la valeur f("+h+")."),TR(c,"C'est f(0), pas l'extremum.")]});};
const hauteurMax=()=>{const v=pk([10,20,30,40,15,25]),h0=pk([0,1,2,5]),tm=v/ 10,H=h0+v*tm-5*tm*tm;
return Qv("On lance une balle vers le haut. Sa hauteur (en m) après "+M("t")+" secondes est "+M("h(t) = -5t^2 + "+v+"t"+(h0?" + "+h0:""))+". Quelle hauteur maximale atteint-elle (en m) ?",H,
"Sommet en "+M("t = -\\frac{"+v+"}{2 \\cdot (-5)} = "+nb(tm))+" s ; "+M("h("+nb(tm)+") = "+nb(H))+" m.",{ctx:"hauteur-max",guide:[GS("Instant du maximum (en s) ?",tm,M("t = "+nb(tm))+"."),GS("Hauteur maximale (en m) ?",H,M(nb(H))+".")],traps:[TR(tm,"C'est l'instant du maximum, pas la hauteur.")]});};
const produitSomme=()=>{const S=R.rand()<0.4?2*ri(6,30)+1:2*ri(6,30);
return Qv("Deux nombres ont pour somme "+M(S)+". Quel est le plus grand produit possible de ces deux nombres ?",(S/ 2)**2,"Si l'un vaut "+M("x")+", l'autre vaut "+M(S+" - x")+" : "+M("P(x) = x("+S+" - x) = -x^2 + "+S+"x")+", maximal au sommet "+M("x = "+nb(S/ 2))+" : "+M("P = "+nb(S/ 2)+" \\cdot "+nb(S/ 2)+" = "+nb((S/ 2)**2))+".",
{ctx:"produit-somme",guide:[{ask:"Produit "+M("P(x)")+" si l'un des nombres vaut "+M("x")+" :",spec:{kind:"expr",expr:"x*("+S+"-x)"},sol:M("x("+S+" - x)")+"."},GS("Valeur de "+M("x")+" au sommet ?",S/ 2,M(nb(S/ 2))+"."),GS("Produit maximal ?",(S/ 2)**2,M(nb((S/ 2)**2))+".")],traps:[TR(S/ 2,"C'est la valeur de chaque nombre, pas le produit.")]});};
const rectMur=()=>{const L=R.rand()<0.4?4*ri(6,30)+2:4*ri(6,30),x=L/ 4,A=x*(L-2*x);
return Qv("On veut clôturer un enclos rectangulaire le long d'un mur (pas de clôture côté mur) avec "+M(L)+" m de grillage. On note "+M("x")+" la largeur (les deux côtés perpendiculaires au mur). Quelle largeur "+M("x")+" (en m) donne l'aire maximale ?",x,
"Côté parallèle au mur : "+M(L+" - 2x")+" ; aire "+M("A(x) = x("+L+" - 2x) = -2x^2 + "+L+"x")+", maximale en "+M("x = -\\frac{"+L+"}{2 \\cdot (-2)} = "+nb(x))+" m (aire "+M(nb(A))+" m²).",{ctx:"rect-mur",
guide:[{ask:"Aire "+M("A(x)")+" :",spec:{kind:"expr",expr:"x*("+L+"-2x)"},sol:M("x("+L+" - 2x)")+"."},GS("Largeur optimale (en m) ?",x,M(nb(x))+".")],traps:[TR(L/ 4*2,"Avec un mur, l'autre côté vaut "+L+" − 2x : la largeur optimale est le quart du grillage."),TR(A,"C'est l'aire maximale ; on demande la largeur.")]});};
const canonParam=()=>{for(let t=0;t<20;t++){const a=pk([-3,-2,-1]),h=nz(-4,4),k=ri(-6,12),b=-2*a*h,c=a*h*h+k;
return QP("La fonction "+M("f(x) = "+(a===-1?"-":a)+"x^2 + bx + c")+" atteint son maximum "+M(k)+" en "+M("x = "+h)+". Trouve "+M("b")+" et "+M("c")+". Réponds « b ; c ».",[b,c],
M("f(x) = "+(a===-1?"-":a)+"("+xm(h)+")^2"+sg(k)+" = "+poly([a,b,c]))+" : "+M("b = "+b)+", "+M("c = "+c)+".",{ctx:"canon-param",
guide:[GS(M("b")+" (avec "+M("-\\frac{b}{2a} = "+h)+") ?",b,M("b = -2a \\cdot "+par(h)+" = "+b)+"."),{ask:"Réponse « b ; c » ?",spec:{kind:"pair",values:[b,c]},sol:M(b+" ; "+c)+"."}],
traps:[{spec:{kind:"pair",values:[-b,c]},m:M("-\\frac{b}{2a} = "+h)+" avec "+M("a = "+a)+" : "+M("b = "+b)+"."}]});}return null;};
const valeurFrac=()=>{for(let t=0;t<30;t++){const a=pk([1,2,3,-1,-2,-3]),b=nz(-7,7),c=ri(-6,6);if(b%(2*a)===0)continue;const h=-b/(2*a),k=c-(b*b)/(4*a),mx=a<0;
return Qv("Quelle est la valeur "+(mx?"maximale":"minimale")+" de "+M("f(x) = "+poly([a,b,c]))+" ? (fraction acceptée)",k,
"Sommet en "+M("x = -\\frac{"+b+"}{"+2*a+"} = "+rT(h))+" ; "+M("f\\left("+rT(h)+"\\right) = "+rT(k))+" (ou "+M("k = -\\frac{\\Delta}{4a} = "+rT(k))+").",{ctx:"valeur-frac",
guide:[GS("Abscisse du sommet ?",h,M(rT(h))+"."),GS("Extremum ?",k,M(rT(k))+".")],traps:[TR(h,"C'est l'abscisse du sommet ; on demande la valeur.")]});}return null;};


const extCanon=()=>{for(let t=0;t<30;t++){const a=pk([-3,-2,-1,1,2,3]),h=nz(-4,4),c=ri(-9,9),b=-2*a*h,v=a*h*h+b*h+c,mx=a<0;if([a,b,c,h].includes(v))continue;
return Qv("La fonction "+M("f(x) = "+poly([a,b,c]))+" atteint son "+(mx?"maximum":"minimum")+" en "+M("x = "+h)+". Quelle est la valeur de ce "+(mx?"maximum":"minimum")+" ?",v,
"On calcule l'image de l'abscisse du sommet : "+M("f("+h+") = "+v)+".",
{ctx:"valeur-sommet",traps:[TR(h,"C'est l'abscisse du sommet ; la valeur de l'extremum est "+M("f("+h+")")+"."),TR(c,"C'est "+M("f(0)")+" : remplace x par "+h+".")]});}return null;};
const maxOuMin=()=>{const a=nz(-4,4),b=nz(-8,8),c=ri(-9,9),mx=a<0;
return Object.assign(Qv("La fonction "+M("f(x) = "+poly([a,b,c]))+" admet-elle un maximum ou un minimum ?<br>(1) un maximum<br>(2) un minimum<br>Écris son numéro.",mx?1:2,
M("a = "+a+(mx?" < 0":" > 0"))+" : la parabole est tournée vers le "+(mx?"bas, elle a un maximum":"haut, elle a un minimum")+".",
{ctx:"max-ou-min",traps:[TR(mx?2:1,"C'est le signe de "+M("a")+" (coefficient de "+M("x^2")+") qui décide.")]}),{choix:2,shownOk:true});};
add("optim",1,[abscisse,extCanon,maxOuMin]);
add("optim",2,O("optim",2,"vertical","cout","recette","benefice","jet").concat([rectMur,valeurExt,hauteurMax,produitSomme]));
add("optim",3,O("optim",3,"rect","nombres","verger","prix").concat([canonParam,valeurFrac]));
T12.optim=[["Où l'extremum est atteint (abscisse du sommet)",["abscisse","cout","recette","benefice","canon-param"]],["Valeur de l'extremum",["valeur-sommet","max-ou-min","valeur-ext","hauteur-max","vertical","jet","valeur-frac"]],["Modéliser puis optimiser",["produit-somme","rect-mur","rect","nombres","verger","prix"]]];
C12L.optim=["Abscisse du sommet, valeur en l'abscisse du sommet, maximum ou minimum","Hauteur, coût, recette, bénéfice, jet, enclos contre un mur, valeur de l'extremum, produit maximal","Enclos, produit minimal, rendement, prix, paramètres, extremum fractionnaire"];


const unXneg=()=>{for(let t=0;t<20;t++){const p=ri(2,7),n=ri(1,9);if(p*p===n)continue;
return QSet("Résous : "+M(poly([1,0,-(p*p-n),0,-p*p*n])+" = 0")+".",[p,-p],
"On pose "+M("X = x^2")+" : "+M("X^2"+sg(-(p*p-n))+"X - "+p*p*n+" = (X - "+p*p+")(X + "+n+") = 0")+". "+M("X = "+p*p)+" donne "+M("x = \\pm "+p)+" ; "+M("X = -"+n)+" est impossible (un carré n'est pas négatif). "+setT([p,-p])+".",
{ctx:"un-x-negatif",guide:[GSet("Valeurs de "+M("X = x^2")+" ?",[p*p,-n],M("X = "+p*p+" \\text{ ou } X = -"+n)+"."),GSet("Solutions en "+M("x")+" ?",[p,-p],setT([p,-p])+".")],traps:[TSet([p*p,-n],"Ce sont les valeurs de X = x² : il faut revenir à x."),TSet([p,-p,Math.sqrt(n),-Math.sqrt(n)],M("x^2 = -"+n)+" n'a pas de solution réelle.")]});}return null;};
const evidenceBicarre=()=>{for(let t=0;t<20;t++){const p=ri(1,3),q=ri(p+1,5);const cs=[1,0,-(p*p+q*q),0,p*p*q*q,0];
return QSet("Résous : "+M(poly(cs)+" = 0")+".",[0,p,-p,q,-q],"Mise en évidence de "+M("x")+" : "+M("x("+poly([1,0,-(p*p+q*q),0,p*p*q*q])+") = 0")+" ; bicarrée : "+M("X = x^2")+", "+M("(X - "+p*p+")(X - "+q*q+") = 0")+". "+setT([0,p,-p,q,-q])+".",
{ctx:"evidence-bicarre",guide:[GSet("Valeurs de "+M("X = x^2")+" dans la parenthèse ?",[p*p,q*q],M("X = "+p*p+" \\text{ ou } "+q*q)+"."),GSet("Toutes les solutions ?",[0,p,-p,q,-q],setT([0,p,-p,q,-q])+".")],traps:[TSet([p,-p,q,-q],"Le facteur "+M("x")+" donne aussi la solution 0.")]});}return null;};
add("bicarre",1,O("bicarre",1,"evidence","quatre","puissance4").concat([unXneg]));
add("bicarre",2,O("bicarre",2,"produit","aucune","un-negatif","carre"));
add("bicarre",3,O("bicarre",3,"erreur","fractions","racines","substitution").concat([evidenceBicarre,PLN(bicRect,"exprimer l'autre côté avec l'aire, puis Pythagore : une équation bicarrée","diviser l'aire par la diagonale","prendre la racine carrée de l'aire"),
PLN(bicParam,"remplacer "+M("x")+" par la solution connue pour trouver "+M("c")+", puis poser "+M("X = x^2"),"diviser l'équation par "+M("x^2"),"remplacer "+M("x^2")+" par la solution connue")]));
T12.bicarre=[["x⁴ = k, mise en évidence",["puissance4","evidence","un-negatif","evidence-bicarre"]],["Changement de variable X = x²",["quatre","carre","fractions","racines","substitution","bic-rectangle","bic-param"]],["Écarter les X négatifs",["un-x-negatif","produit","aucune","erreur"]]];
C12L.bicarre=["x⁴ = k, mise en évidence, X = x², X < 0","Produit, aucune solution, x⁴ − 16, carré parfait","Erreur, fractions, racines, substitution, x⁵"];


const factZeros=()=>{const a=pk([-3,-2,2,3,-1]),p=nz(-6,6),q=nz(-6,6);if(p===q)return null;
return QSet("Quels sont les zéros de "+M("f(x) = "+(a===-1?"-":a)+"("+xm(p)+")("+xm(q)+")")+" ?",[p,q],"Forme factorisée : "+M("f(x) = 0 \\iff x = "+p+" \\text{ ou } x = "+q)+". "+setT([p,q])+".",
{ctx:"fact-zeros",noask:true,guide:[GSet("Zéros ?",[p,q],setT([p,q])+".")],traps:[TSet([-p,-q],"Le facteur "+M(xm(p))+" s'annule en "+p+", pas en "+-p+".")]});};
const canonImage=()=>{for(let t=0;t<20;t++){const a=pk([-3,-2,2,3]),h=nz(-5,5),k=ri(-8,8),d=ri(1,4),y=a*d*d+k;
return QSet("Résous "+M((a===-1?"-":a)+"("+xm(h)+")^2"+sg(k)+" = "+y)+" (sans développer).",[h-d,h+d],
M("("+xm(h)+")^2 = \\frac{"+y+sg(-k)+"}{"+a+"} = "+d*d)+", donc "+M(xm(h)+" = \\pm "+d)+". "+setT([h-d,h+d])+".",
{ctx:"canon-image",guide:[GS(M("("+xm(h)+")^2")+" = ?",d*d,M(d*d)+"."),GSet("Solutions ?",[h-d,h+d],setT([h-d,h+d])+".")],traps:[TSet([h+d],"Un carré égal à "+d*d+" : deux possibilités, "+M("\\pm "+d)+"."),TSet([-h-d,-h+d],M("x - "+par(h)+" = \\pm "+d)+" : on ajoute "+h+".")]});}return null;};
const canonFrac=()=>{for(let t=0;t<20;t++){const b=pk([1,3,5,-1,-3,-5,7]),c=ri(-6,6),k=c-(b*b)/ 4;
return Qv("On écrit "+M(poly([1,b,c]))+" sous la forme "+M("(x - h)^2 + k")+". Que vaut "+M("k")+" ? (fraction acceptée)",k,
M(poly([1,b,c])+" = \\left(x "+(b<0?"-":"+")+" \\frac{"+Math.abs(b)+"}{2}\\right)^2 - \\frac{"+b*b+"}{4}"+sg(c)+" = \\left(x "+(b<0?"-":"+")+" \\frac{"+Math.abs(b)+"}{2}\\right)^2 "+(k<0?"- "+rT(-k):"+ "+rT(k)))+", donc "+M("k = "+rT(k))+".",
{ctx:"canon-frac",guide:[GS(M("h")+" = ?",-b/ 2,M("h = "+rT(-b/ 2))+"."),GS(M("k")+" = ?",k,M("k = "+rT(k))+".")],traps:[TR(c+(b*b)/ 4,"En complétant le carré, on SOUSTRAIT "+M("\\left(\\frac{"+Math.abs(b)+"}{2}\\right)^2")+"."),TR(c,"c n'est pas k : il faut compléter le carré.")]});}return null;};
const canonOrd=()=>{const a=pk([-3,-2,2,3,-1]),h=nz(-5,5),k=nz(-8,8),v=a*h*h+k;
return Qv("Quelle est l'ordonnée à l'origine de la parabole "+M("f(x) = "+(a===-1?"-":a)+"("+xm(h)+")^2"+sg(k))+" ?",v,M("f(0) = "+a+" \\cdot "+par(-h)+"^2"+sg(k)+" = "+v)+".",
{ctx:"canon-ordonnee",guide:[GS(M("f(0)")+" = ?",v,M(v)+".")],traps:[TR(k,"C'est l'ordonnée du sommet ; l'ordonnée à l'origine est f(0)."),TR(a*h+k,"Le carré porte sur "+M(par(-h))+" : "+M(par(-h)+"^2 = "+h*h)+".")]});};
add("f2formes",1,O("f2formes",1,"canon-dev","lire-k").concat([factZeros,canonOrd]));
add("f2formes",2,O("f2formes",2,"dev-k-a","fact-k","fact-sommet").concat([canonImage]));
add("f2formes",3,O("f2formes",3,"canon-couple","canon-zeros","fact-dev").concat([canonFrac,PLN(canonZerosF0,"écrire la forme factorisée, trouver "+M("a")+" avec "+M("f(0)")+", puis le sommet (milieu des zéros)","prendre "+M("a = 1")+" et le milieu des zéros","prendre l'ordonnée à l'origine comme ordonnée du sommet"),
PLN(sommetCoefs,"écrire la forme canonique avec le sommet, puis la développer","remplacer "+M("x")+" par l'abscisse du sommet seulement","prendre "+M("b = h")+" et "+M("c = k"))]));
T12.f2formes=[["Exploiter la forme canonique (développer, f(0), résoudre)",["canon-dev","canon-ordonnee","canon-image","canon-zeros"]],["Compléter le carré (développée → canonique)",["lire-k","dev-k-a","canon-couple","canon-frac","sommet-coefs"]],["Forme factorisée (zéros, sommet, développer)",["fact-zeros","fact-k","fact-sommet","fact-dev","canon-zeros-f0"]]];
C12L.f2formes=["Développer, lire k, f(0), zéros de la forme factorisée","Compléter le carré avec a, factorisée → canonique, sommet, résoudre","Couple (h ; k), zéros, développer, k fractionnaire"];


const troisB=()=>{for(let t=0;t<20;t++){const a=nz(-3,3),b=nz(-5,5),c=ri(-6,6),ys=[-1,0,1].map((x)=>a*x*x+b*x+c);
return Qv("Une parabole "+M("f(x) = ax^2 + bx + c")+" passe par "+M("(-1 \\,;\\, "+ys[0]+")")+", "+M("(0 \\,;\\, "+ys[1]+")")+" et "+M("(1 \\,;\\, "+ys[2]+")")+". Que vaut "+M("b")+" ?",b,
M("f(1) - f(-1) = (a + b + c) - (a - b + c) = 2b")+" : "+M("2b = "+ys[2]+" - "+par(ys[0])+" = "+2*b)+", "+M("b = "+b)+".",{ctx:"b-0-1",
guide:[GS(M("f(1) - f(-1)")+" = ?",2*b,M(ys[2]+" - "+par(ys[0])+" = "+2*b)+"."),GS(M("b")+" = ?",b,M(b)+".")],traps:[TR(2*b,M("f(1) - f(-1) = 2b")+" : divise par 2."),TR(a,"C'est a.")]});}return null;};
const chiffreAffaires=()=>{const a=pk([-2,-1,1,2])*5,b=ri(4,12)*5,c=ri(20,80)*5,ys=[0,1,2].map((x)=>a*x*x+b*x+c),x4=4,v=a*16+b*4+c;
return Qv("Le nombre d'abonnés d'un club suit une évolution du 2e degré : "+M(ys[0])+" la 1re année ("+M("x = 0")+"), "+M(ys[1])+" la 2e ("+M("x = 1")+"), "+M(ys[2])+" la 3e ("+M("x = 2")+"). Si l'évolution continue, combien d'abonnés y aura-t-il en "+M("x = "+x4)+" ?",v,
M("c = "+c)+" ; "+M("a + b = "+(a+b))+" et "+M("4a + 2b = "+(4*a+2*b))+" : "+M("a = "+a+", b = "+b)+". "+M("f("+x4+") = "+a+" \\cdot 16 + "+b+" \\cdot 4 + "+c+" = "+v)+".",
{ctx:"abonnes",guide:[GS(M("c")+" = ?",c,M("c = f(0) = "+c)+"."),GS(M("a")+" = ?",a,M("a = "+a)+"."),GS(M("f("+x4+")")+" = ?",v,M(v)+".")],traps:[TR(ys[2]+2*(ys[2]-ys[1]),"L'évolution n'est pas linéaire : les écarts changent d'une année à l'autre.")]});};
const troisC=()=>{for(let t=0;t<20;t++){const a=nz(-3,3),b=nz(-5,5),c=nz(-6,6),X=pk([[1,2,3],[-2,-1,1],[1,3,4]]),ys=X.map((x)=>a*x*x+b*x+c);
return Qv("Une parabole "+M("f(x) = ax^2 + bx + c")+" passe par "+X.map((x,i)=>M("("+x+" \\,;\\, "+ys[i]+")")).join(", ")+". Que vaut "+M("c")+" (son ordonnée à l'origine) ?",c,
"Système "+M("\\begin{cases} "+X.map((x,i)=>(x*x===1?"":x*x)+"a "+(x<0?"- "+(x===-1?"":-x):"+ "+(x===1?"":x))+"b + c = "+ys[i]).join(" \\\\ ")+" \\end{cases}")+" : "+M("a = "+a+", b = "+b+", c = "+c)+".",
{ctx:"c-sans-0",guide:[GS(M("a")+" = ?",a,M(a)+"."),GS(M("b")+" = ?",b,M(b)+"."),GS(M("c")+" = ?",c,M(c)+".")],traps:[TR(ys[0],"Aucun des points n'a pour abscisse 0 : il faut résoudre le système.")]});}return null;};


const qcm4=(q,opts,sol,ctx)=>{const o=opts.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[o[i],o[j]]=[o[j],o[i]];}
const k=o.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+o.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,sol,{ctx,traps:o.map((x,i)=>(x[1]?null:TR(i+1,x[2]))).filter(Boolean)}),{choix:o.length,shownOk:true});};
const pointEquation=()=>{const x=pk([-3,-2,2,3,4]),y=nz(-9,15),X2=x*x;
return qcm4("La parabole "+M("y = ax^2 + bx + c")+" passe par le point "+M("("+x+" \\,;\\, "+y+")")+". Quelle équation obtient-on ?",
[[M(X2+"a "+(x<0?"- "+-x:"+ "+x)+"b + c = "+y),true],[M(y+"a "+(x<0?"- "+-x:"+ "+x)+"b + c = "+x),false,"On remplace x par "+x+" et y par "+y+", pas l'inverse."],[M(2*x+"a "+(x<0?"- "+-x:"+ "+x)+"b + c = "+y),false,M("x^2 = "+X2)+", pas "+2*x+"."],[M(X2+"a "+(x<0?"+ "+-x:"- "+x)+"b + c = "+y),false,"Attention au signe : "+M("b \\cdot "+par(x))+"."]],
"On remplace "+M("x")+" par "+M(x)+" et "+M("y")+" par "+M(y)+" : "+M(X2+"a "+(x<0?"- "+-x:"+ "+x)+"b + c = "+y)+".","point-equation");};
const passePar=()=>{const a=pk([1,-1,2,-2]),b=ri(-5,5),c=ri(-6,6),x=nz(-3,3),v=a*x*x+b*x+c,ok=pk([true,false]),y=ok?v:v+pk([1,-1,2,-2]);
return qcm4("La parabole "+M("y = "+poly([a,b,c]))+" passe-t-elle par le point "+M("("+x+" \\,;\\, "+y+")")+" ?",[["oui",ok,"Calcule l'image de "+x+" et compare-la à "+y+"."],["non",!ok,"Calcule l'image de "+x+" et compare-la à "+y+"."]],
"Image de "+M(x)+" : "+M(v+(ok?" = ":" \\ne ")+y)+" : "+(ok?"oui.":"non."),"passe-par");};
const pointAxe=()=>{const c=nz(-9,9);
return qcm4("La parabole "+M("y = ax^2 + bx + c")+" coupe l'axe des "+M("y")+" au point "+M("(0 \\,;\\, "+c+")")+". Qu'en déduit-on ?",
[[M("c = "+c),true],[M("a + b + c = "+c),false,"Pour "+M("x = 0")+", les termes en a et b s'annulent."],[M("a = "+c),false,"Remplace x par 0 : il ne reste que c."],[M("b = "+c),false,"Remplace x par 0 : il ne reste que c."]],
"Pour "+M("x = 0")+" : "+M("y = a \\cdot 0 + b \\cdot 0 + c = c")+", donc "+M("c = "+c)+".","point-axe");};
add("f2trois",1,[pointEquation,passePar,pointAxe]);
add("f2trois",2,O("f2trois",2,"b-0-2","expr-0-2","balle").concat([chiffreAffaires],O("f2trois",1,"a-0-1","expr-0-1","f2-0-1"),[troisB]));
add("f2trois",3,O("f2trois",3,"expr-sans-0","v27-f2-val","sommet-3pts").concat([troisC]));
T12.f2trois=[["Traduire un point, vérifier un point, point sur l'axe des y",["point-equation","passe-par","point-axe"]],["Calculer un coefficient (système)",["a-0-1","b-0-1","b-0-2","c-sans-0"]],["Expression complète",["expr-0-1","expr-0-2","expr-sans-0"]],["Utiliser l'expression trouvée (image, sommet, modèle)",["f2-0-1","balle","abonnes","v27-f2-val","sommet-3pts"]]];
C12L.f2trois=["Un point → une équation, vérifier un point, c lu sur l'axe des y","Abscisses 0, 1, 2 : b, expression, balle, abonnés ; abscisses 0, 1, −1 : a, b, expression, image","Sans abscisse 0 : c, expression, image, sommet"];


const pointSym=()=>{const k=ri(2,6),c=ri(-6,6),d=2*k*k;
return QP("Les paraboles "+M("f(x) = x^2"+sg(c))+" et "+M("g(x) = -x^2"+sg(c+d))+" se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».",[k,k*k+c],
M("x^2"+sg(c)+" = -x^2"+sg(c+d)+" \\iff 2x^2 = "+d+" \\iff x = \\pm "+k)+" ; "+M("f("+k+") = "+(k*k+c))+".",{ctx:"point-sym",
guide:[GS("Abscisse positive ?",k,M("x^2 = "+k*k)+", "+M("x = "+k)+"."),GS("Ordonnée ?",k*k+c,M("f("+k+") = "+(k*k+c))+".")],traps:[{spec:{kind:"pair",values:[k,-(k*k)+c+d+2*k*k]},m:"Calcule l'ordonnée avec f ou g : les deux donnent "+(k*k+c)+"."}]});};
const hyperbolePoint=()=>{for(let t=0;t<30;t++){const p=ri(1,5),q=-ri(1,5);if(p===-q)continue;const k=p*q,m=-(p+q);
return QP("Les graphes de "+M("f(x) = \\frac{"+-k+"}{x}")+" et "+M("g(x) = "+poly([1,m]))+" se coupent en deux points. Donne les coordonnées de celui d'abscisse positive. Réponds « x ; y ».",[p,p+m],
M("\\frac{"+-k+"}{x} = "+poly([1,m]))+" ; on multiplie par "+M("x \\neq 0")+" : "+M(poly([1,m,k])+" = 0")+", "+M("("+xm(p)+")("+xm(q)+") = 0")+". Abscisse positive "+M(p)+", ordonnée "+M("g("+p+") = "+(p+m))+".",{ctx:"hyperbole-point",
guide:[GX("Équation du 2e degré obtenue (membre de gauche, = 0)",pE([1,m,k]),M(poly([1,m,k])+" = 0")+"."),GS("Abscisse positive ?",p,M(p)+"."),GS("Ordonnée ?",p+m,M(-k+" : "+p+" = "+(p+m))+".")],traps:[{spec:{kind:"pair",values:[p,-(p+m)]},m:"Calcule l'ordonnée avec f ou g."}]});}return null;};
const parabolesFrac=()=>{for(let t=0;t<40;t++){const q=pk([2,3]),p=nz(-5,5),r=nz(-4,4);if(g2(p,q)!==1)continue;const D=mul([q,-p],[1,-r]),b2=nz(-4,4),c2=ri(-5,5),f=[D[0]+1,D[1]+b2,D[2]+c2];
return QSet("Détermine les abscisses des points d'intersection des paraboles "+M("f(x) = "+poly(f))+" et "+M("g(x) = "+poly([1,b2,c2]))+" (valeurs exactes).",[p/ q,r],
M("f(x) - g(x) = "+poly(D)+" = 0")+" : "+setT([p/ q,r])+".",{ctx:"paraboles-frac",noask:true,
guide:[GX(M("f(x) - g(x)")+" réduit",pE(D),M(poly(D))+"."),GSet("Abscisses ?",[p/ q,r],setT([p/ q,r])+".")],traps:[TSet([-p/ q,-r],"Attention aux signes dans la formule de Viète.")]});}return null;};
const hyperboleParam=()=>{const c=pk([1,4,9]),s=Math.sqrt(c),K=2*s;
return Qv("Pour quelle valeur positive de "+M("k")+" la droite "+M("y = -x + k")+" est-elle tangente à l'hyperbole "+M("y = \\frac{"+c+"}{x}")+" (un seul point commun) ?",K,
M("\\frac{"+c+"}{x} = -x + k \\iff x^2 - kx + "+c+" = 0")+" ; un seul point commun si "+M("\\Delta = k^2 - "+4*c+" = 0")+", "+M("k = "+K)+" (point de contact "+M("("+s+" \\,;\\, "+s+")")+").",
{ctx:"hyperbole-param",guide:[{ask:"Discriminant de "+M("x^2 - kx + "+c+" = 0")+" en fonction de "+M("k")+" :",spec:{kind:"expr",expr:"k^2-"+4*c},sol:M("k^2 - "+4*c)+"."},GS(M("k")+" > 0 = ?",K,M("k^2 = "+4*c)+", "+M("k = "+K)+".")],traps:[TR(c,"Le discriminant doit être nul : "+M("k^2 = "+4*c)+"."),TR(4*c,"C'est \\(k^2\\), pas \\(k\\).")]});};
add("interpar",1,O("interpar",1,"symetriques").concat(O("interpar",2,"meme-a"),[quelleEquation]));
add("interpar",2,O("interpar",2,"hyperbole").concat([parabolesFrac],O("interpar",1,"opposees","coef2"),[pointSym],O("interpar",2,"hyperbole-droite")));

const hypAutre=()=>{for(let t=0;t<30;t++){const k=pk([6,8,12,18,20,24]),x1=pk([1,2,3,4,6].filter((d)=>k%d===0)),b=R.nz(-4,4),y1=k/ x1,a=(y1-b)/ x1;
if(!Number.isInteger(a)||a===0)continue;const D=b*b+4*a*k,sq=Math.sqrt(D);if(!Number.isInteger(sq))continue;const xs=[(-b-sq)/(2*a),(-b+sq)/(2*a)],x2=xs.find((u)=>Math.abs(u-x1)>1e-9);if(x2===undefined||!Number.isInteger(x2))continue;
return Qv("La droite "+M("y = ax "+(b<0?"- "+-b:"+ "+b))+" coupe l'hyperbole "+M("y = \\frac{"+k+"}{x}")+" au point d'abscisse "+M(x1)+". Quelle est l'abscisse de l'autre point d'intersection ?",x2,
"Point de l'hyperbole : "+M("("+x1+" \\,;\\, "+y1+")")+". Sur la droite : "+M(y1+" = "+x1+"a"+sg(b))+", "+M("a = "+a)+". "+M((a===1?"":a===-1?"-":a)+"x"+sg(b)+" = \\frac{"+k+"}{x}")+" : "+M((a===1?"":a===-1?"-":a)+"x^2"+sg(b)+"x - "+k+" = 0")+", solutions "+M(x1)+" et "+M(x2)+".",
{ctx:"hyperbole-autre",guide:[GS("Plan : trouver "+M("a")+" avec le point connu, puis résoudre l'équation d'intersection. "+M("a")+" = ?",a,M("a = "+a)+"."),GS("Autre abscisse ?",x2,M(x2)+".")],
traps:[TR(-x1,"Résous l'équation : l'autre point n'est pas le symétrique."),TR(x1,"C'est le point donné ; on demande l'autre.")]});}return null;};
add("interpar",3,O("interpar",3,"canon-symetrie","delta-paraboles","point-paraboles").concat([hyperboleParam,hyperbolePoint,hypAutre]));
T12.interpar=[["Deux paraboles : abscisses des points communs",["quelle-equation","symetriques","opposees","coef2","paraboles-frac","canon-symetrie"]],["Coordonnées d'un point commun",["point-sym","meme-a","point-paraboles","hyperbole-point"]],["Hyperbole et droite",["hyperbole-droite","hyperbole-autre"]],["Nombre de points communs, tangence (Δ)",["hyperbole","delta-paraboles","hyperbole-param"]]];
C12L.interpar=["Deux paraboles, point commun, hyperbole et droite","Même a, Δ, abscisses fractionnaires, point commun avec une hyperbole","Symétrie, Δ, point commun, tangente à une hyperbole"];


const carreNum=()=>{for(let t=0;t<30;t++){const p=nz(-5,5),q=nz(-5,5),op=pk(OPS);if(p===-q)continue;const f=(x)=>(x-p)**2/(x+q),ivs=signSet(f,[p],[-q],op);
return QS("Résous "+M("\\frac{("+xm(p)+")^2}{"+xm(-q)+"} "+OPT[op]+" 0")+". Donne l'ensemble des solutions (intervalles).",ivs,
"Le carré est positif, nul seulement en "+M(p)+" ; le signe est celui de "+M(xm(-q))+" (valeur interdite "+M(-q)+"). "+M("S = "+SolSet.show(ivs))+".",
{ctx:"carre-num",guide:[GS("Valeur interdite ?",-q,M(-q)+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec(signSet((x)=>1/(x+q),[],[-q],op)),m:"Le numérateur s'annule en "+p+" : ce point compte selon le signe (≤, ≥ : inclus ; <, > : exclu)."}]});}return null;};
const comparer1=()=>{for(let t=0;t<30;t++){const a=nz(-6,6),b=nz(-6,6),op=pk(OPS);if(a===b)continue;
const f=(x)=>(a-b)/(x+b),ivs=signSet(f,[],[-b],op);
return QS("Résous "+M("\\frac{"+poly([1,a])+"}{"+poly([1,b])+"} "+OPT[op]+" 1")+". Donne l'ensemble des solutions (intervalles).",ivs,
"On compare à 0 : "+M("\\frac{"+poly([1,a])+"}{"+poly([1,b])+"} - 1 = \\frac{"+(a-b)+"}{"+poly([1,b])+"}")+" ; le signe est celui de "+M(a-b)+" divisé par "+M(poly([1,b]))+". "+M("S = "+SolSet.show(ivs))+".",
{ctx:"comparer-1",guide:[GS("Numérateur de "+M("\\frac{"+poly([1,a])+"}{"+poly([1,b])+"} - 1")+" (nombre) ?",a-b,M(a-b)+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet((x)=>(b-a)/(x+b),[],[-b],op)),m:"Numérateur : "+M("("+poly([1,a])+") - ("+poly([1,b])+") = "+(a-b))+" ; attention au signe."}]});}return null;};
const quotFrac=()=>{for(let t=0;t<30;t++){const p=pk([2,3,4]),q=nz(-7,7),r=nz(-5,5),op=pk(OPS);if(g2(p,q)!==1||Math.abs(q/ p-r)<1e-9)continue;
const f=(x)=>(p*x-q)/(r-x),ivs=signSet(f,[q/ p],[r],op);
return QS("Résous "+M("\\frac{"+poly([p,-q])+"}{"+r+" - x} "+OPT[op]+" 0")+". Donne l'ensemble des solutions (intervalles).",ivs,
"Zéro du numérateur "+M(rT(q/ p))+", valeur interdite "+M(r)+" ; attention, "+M(r+" - x")+" est positif À GAUCHE de "+M(r)+". "+M("S = "+SolSet.show(ivs))+".",
{ctx:"quot-frac",guide:[GS("Zéro du numérateur ?",q/ p,M(rT(q/ p))+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],traps:[{spec:solsetSpec(signSet((x)=>(p*x-q)/(x-r),[q/ p],[r],op)),m:M(r+" - x")+" est négatif pour x > "+r+" : son signe est l'inverse de celui de x − "+r+"."}]});}return null;};
const trinomeQuot=()=>{for(let t=0;t<30;t++){const p=nz(-4,4),q=nz(-4,4),s=ri(1,4),op=pk(OPS);if(p===q||[p,q].some((z)=>Math.abs(z)===s))continue;
const f=(x)=>((x-p)*(x-q))/(x*x-s*s),ivs=signSet(f,[p,q],[-s,s],op);
return QS("Résous "+M("\\frac{"+poly([1,-(p+q),p*q])+"}{x^2 - "+s*s+"} "+OPT[op]+" 0")+". Donne l'ensemble des solutions (intervalles).",ivs,
"Numérateur "+M("("+xm(p)+")("+xm(q)+")")+", dénominateur "+M("(x - "+s+")(x + "+s+")")+" (valeurs interdites "+M("\\pm "+s)+"). Tableau de signes à quatre facteurs : "+M("S = "+SolSet.show(ivs))+".",
{ctx:"trinome-quot",guide:[GSet("Zéros du numérateur ?",[p,q],setT([p,q])+"."),GSet("Valeurs interdites ?",[-s,s],M("\\pm "+s)+"."),{ask:"Ensemble des solutions ?",spec:solsetSpec(ivs),sol:M("S = "+SolSet.show(ivs))+"."}],
traps:[{spec:solsetSpec(signSet(f,[p,q,-s,s],[],op)),m:"Les valeurs ±"+s+" annulent le dénominateur : toujours exclues."}]});}return null;};
add("ineqfrac",1,O("ineqfrac",1,"numerateur-constant","simple").concat([carreNum,comparer1,quotFrac]));
add("ineqfrac",2,O("ineqfrac",2,"comparer-k","trois-facteurs","diff-carres").concat(O("ineqfrac",1,"coef-negatif")));
add("ineqfrac",3,O("ineqfrac",3,"deux-fractions","cout-moyen","x-et-1sur-x").concat([trinomeQuot]));
T12.ineqfrac=[["Quotient de facteurs du 1er degré (tableau de signes)",["coef-negatif","numerateur-constant","simple","quot-frac"]],["Plusieurs facteurs, carré, trinôme",["carre-num","trois-facteurs","diff-carres","trinome-quot"]],["Se ramener à 0 (comparer à un nombre, deux fractions)",["comparer-1","comparer-k","deux-fractions","x-et-1sur-x"]],["Problème",["cout-moyen"]]];
C12L.ineqfrac=["Quotient simple, numérateur constant, carré, comparer à 1","Comparer à k, trois facteurs, différence de carrés, (px − q)/(r − x)","Deux fractions, coût moyen, x < 9/x, trinôme sur x² − k"];


const parasiteDirect=()=>{for(let t=0;t<20;t++){const r=ri(2,6),s=ri(1,r-1),c=r*s,k=r-s;
return QSet("Résous : "+M("\\sqrt{"+(k===1?"":k)+"x + "+c+"} = x")+".",[r],"On élève au carré : "+M("x^2 = "+(k===1?"":k)+"x + "+c)+", "+M("(x - "+r+")(x + "+s+") = 0")+". Vérification : "+M("x = -"+s)+" est rejeté (une racine carrée n'est pas négative). "+setT([r])+".",
{ctx:"parasite-direct",guide:[GSet("Solutions de l'équation élevée au carré ?",[r,-s],setT([r,-s])+"."),GSet("Solutions après vérification ?",[r],setT([r])+".")],traps:[TSet([r,-s],"Vérifie chaque candidat dans l'équation de départ : "+M("\\sqrt{\\ldots} = x")+" impose "+M("x \\ge 0")+".")]});}return null;};
const aucuneSol=()=>{const a=ri(1,9),b=ri(3,9),c=ri(1,b-1);
return QSet("Résous : "+M("\\sqrt{x - "+a+"} + "+b+" = "+c)+".",[],M("\\sqrt{x - "+a+"} = "+(c-b))+" : une racine carrée n'est jamais négative, donc aucune solution. "+M("S = \\emptyset")+".",
{ctx:"aucune-sol",guide:[GS("Que vaut "+M("\\sqrt{x - "+a+"}")+" après avoir isolé la racine ?",c-b,M(c-b)+" : négatif, impossible.")],traps:[TSet([a+(c-b)**2],"En élevant au carré, on obtient "+(a+(c-b)**2)+", mais une racine ne vaut jamais "+(c-b)+".")]});};
const rhsNegatif=()=>{for(let t=0;t<30;t++){const m=ri(3,8),a=ri(1,4);
const x=(m*m-a)/(2*m);if(x>=m)continue;
return QSet("Résous : "+M("\\sqrt{x^2 + "+a+"} = x - "+m)+".",[],"Au carré : "+M("x^2 + "+a+" = x^2 - "+2*m+"x + "+m*m)+", "+M("x = "+rT(x))+". Mais alors "+M("x - "+m+" = "+rT(x-m)+" < 0")+" : une racine ne peut pas valoir un nombre négatif. "+M("S = \\emptyset")+".",
{ctx:"rhs-negatif",guide:[GS("Candidat obtenu en élevant au carré ?",x,M("x = "+rT(x))+"."),GS("Valeur de "+M("x - "+m)+" pour ce candidat ?",x-m,M(rT(x-m))+" : négatif, candidat rejeté.")],traps:[TSet([x],"Vérifie le candidat : "+M("x - "+m)+" doit être positif ou nul.")]});}return null;};
add("eqirr",1,O("eqirr",1,"coefficient","simple","isoler","negatif"));
add("eqirr",2,O("eqirr",2,"carres-elimines","deux-racines","parasite").concat([aucuneSol,parasiteDirect]));

const eqirrParam=()=>{for(let t=0;t<30;t++){const s=R.int(2,9),b=R.int(1,4),r=s-b,a=r*r-s;if(r<1||a===0||Math.abs(a)>40)continue;
return Qv("Pour quelle valeur de "+M("a")+" l'équation "+M("\\sqrt{x + a} = x - "+b)+" a-t-elle "+M("x = "+s)+" pour solution ?",a,
"On remplace "+M("x")+" par "+M(s)+" : "+M("\\sqrt{"+s+" + a} = "+s+" - "+b+" = "+r)+". Donc "+M(s+" + a = "+r*r)+" et "+M("a = "+a)+". (Vérification : "+M("\\sqrt{"+(s+a)+"} = "+r)+", et "+M(r+" \\ge 0")+".)",
{ctx:"param-solution",guide:[GS("Plan : remplacer "+M("x")+" par "+M(s)+", puis élever au carré. Membre de droite pour "+M("x = "+s)+" ?",r,M(s+" - "+b+" = "+r)+"."),GS(M("a")+" = ?",a,M(r+"^2 - "+s+" = "+a)+".")],
traps:[TR(r-s,"On élève au carré : "+s+" + a = "+r+"², pas "+r+"."),TR(r*r+s,"a = "+r+"² − "+s+".")]});}return null;};
add("eqirr",3,O("eqirr",3,"erreur","coeff-parasite","isoler-parasite","deux-carres").concat([rhsNegatif,eqirrParam]));
T12.eqirr=[["Une racine n'est jamais négative",["negatif","aucune-sol","rhs-negatif"]],["Isoler la racine puis élever au carré",["simple","coefficient","isoler","carres-elimines","deux-racines","deux-carres","param-solution"]],["Vérifier : solutions parasites",["parasite-direct","parasite","erreur","coeff-parasite","isoler-parasite"]]];
C12L.eqirr=["√(…) = nombre, isoler, nombre négatif, √(x + c) = x","√ = expression, deux racines, solution parasite, aucune solution","Erreur, parasites, deux racines, membre de droite négatif"];

globalThis.DEG2_12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>DEG2_12(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};
const getter=(O2,id,v12)=>{if(!O2)return;const d0=Object.getOwnPropertyDescriptor(O2,id),prev=()=>(d0?(d0.get?d0.get.call(O2):d0.value):undefined);
Object.defineProperty(O2,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O2,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined"&&C12L[id])getter(COMPS,id,C12L[id]);}
})();

