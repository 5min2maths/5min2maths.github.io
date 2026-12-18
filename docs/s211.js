
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));



const bin=(a,b)=>(a===1?"":a===-1?"-":a)+"x"+(b<0?" - "+-b:" + "+b);
const tri=(a,b,c)=>{const t=(k,x,first)=>(k===0?"":(first?(k<0?"-":""):k<0?" - ":" + ")+(Math.abs(k)===1&&x?"":Math.abs(k))+x);return(t(a,"x^2",true)+t(b,"x",!a)+t(c,"",!a&&!b))||"0";};
const coefDbl=()=>{const a=pk([1,2,3]),c=pk([1,2,3,5]),b=pk([1,-1])*ri(2,9),d=pk([1,-1])*ri(2,9),k=a*d+b*c,cst=R.rand()<0.35;
if(k===0||Math.abs(k)===1||a*c===1&&cst||[a,b,c,d].includes(k))return null;
const v=cst?b*d:k,E="("+bin(a,b)+")("+bin(c,d)+")";
return V("Quand on développe et réduit "+M(E)+", quel est "+(cst?"le terme constant (sans "+M("x")+")":"le coefficient de "+M("x"))+" ?",v,
M(E+" = "+tri(a*c,k,b*d))+(cst?" : le terme constant est "+M(NP(b)+" \\times "+NP(d)+" = "+N(v))+".":" : le terme en "+M("x")+" vient de "+M((a===1?"":a)+"x \\times "+NP(d))+" et de "+M(NP(b)+" \\times "+(c===1?"":c)+"x")+", soit "+M(N(a*d)+" + "+NP(b*c)+" = "+N(k))+"."),
"coef-double-distrib",[],cst?[TR(b+d,"Le terme constant est un produit, pas une somme.")]:[TR(b+d,"N'oublie pas les coefficients devant x."),TR(b*d,"C'est le terme constant.")].filter((t)=>t.v!==v));};
const qcmDev=()=>{const b=pk([1,-1])*ri(2,9),d=pk([1,-1])*ri(2,9);if(b+d===0||Math.abs(b)===Math.abs(d))return null;
const E="(x"+(b<0?" - "+-b:" + "+b)+")(x"+(d<0?" - "+-d:" + "+d)+")",ok=tri(1,b+d,b*d);
const ko=[[tri(1,0,b*d),"Il manque les deux produits « en croix » (termes en x)."],[tri(1,b+d,-(b*d)),"Erreur de signe sur le terme constant : "+M(NP(b)+" \\times "+NP(d))+"."],[tri(1,b*d,b+d),"Termes en x et constant échangés."]].filter((x,i,A)=>x[0]!==ok&&A.findIndex((y)=>y[0]===x[0])===i);
if(ko.length<3)return null;
const ops=sh([[M(ok),true]].concat(ko.map(([t,m])=>[M(t),false,m])));
return choose("Quel est le développement réduit de "+M(E)+" ?",ops,M(E+" = x^2 "+(d<0?"- "+-d:"+ "+d)+"x "+(b<0?"- "+-b:"+ "+b)+"x "+(b*d<0?"- "+-(b*d):"+ "+b*d)+" = "+ok)+".","qcm-developpement");};
reprise("distrib",{1:[old("distrib",1,["double1","double"]),old("distrib",2,["deuxsimples"]),old("distrib",1,["v27-dist-aire"]),old("distrib",1,["negatif","v27-dist-moins"]),coefDbl,qcmDev],
2:[old("distrib",2,["double2","trinome"]),old("distrib",2,["erreur"]),old("distrib",3,["difference","deuxdev"]),old("distrib",2,["deuxsimples"])],
3:[old("distrib",3,["difference","deuxdev"]),old("distrib",3,["dec-deux","troisdev"]),old("distrib",3,["deuxlettres"]),old("distrib",2,["trinome"])]},
[["Double distributivité (a + b)(c + d)",["double","double1","double2","trinome","deuxlettres","dec-deux","coef-double-distrib","qcm-developpement"]],["Développer et réduire une somme ou une différence de produits",["deuxsimples","difference","deuxdev","troisdev"]],["Simple distributivité (facteur négatif, aire d'un rectangle)",["negatif","v27-dist-moins","v27-dist-aire"]]],
["k(a + b), −(a + b), double distributivité (x + 3)(x + 5), coefficient de x, bon développement, aire d'un rectangle","(2x − 3)(5x + 7), binôme × trinôme réduit, erreur, 3(2x + 1) − (6 − x)","Différence de produits, décimaux, deux lettres, trois développements"]);
reprise("factor",{1:[old("factor",1,["diffcarres"]),old("factor",1,["maximal1"]),old("factor",2,["parenthese"])],
2:[old("factor",2,["diffcarres2","diffcarres-inv"]),old("factor",2,["parenthese"]),old("factor",2,["lettre2","erreur-mise"]),old("factor",1,["maximal1"])],
3:[old("factor",3,["maximal"]),old("factor",3,["binome-identite"]),old("factor",2,["diffcarres2","diffcarres-inv"]),old("factor",2,["parenthese"])]},
[["Factoriser a² − b² (x² − 64, 4x² − 49, 16x² − 144)",["diffcarres","diffcarres2","diffcarres-inv","binome-identite"]],["Facteur commun entre parenthèses ; factoriser au maximum",["parenthese","maximal","maximal1","cube"]]],
["Facteur commun, x² − 64, 5a + 15b, (x + 1)(…) + (x + 1)(…)","4x² − 49, 16x² − 144, facteur commun entre parenthèses, erreurs","Factoriser au maximum, a² − b² avec des binômes, facteur commun"]);
own("idrem",{1:[old("idrem",1,["diff"]),old("idrem",1,["plus","moins","v27-idrem-carre"]),old("idrem",1,["v27-idrem-trou"]),dblProd3x],
2:[old("idrem",2,["diff2"]),old("idrem",2,["deuxlettres","coef"]),old("idrem",2,["erreur"]),old("idrem",3,["diffcarres"])],
3:[old("idrem",3,["mental"]),old("idrem",3,["completer","diffcarres"]),old("idrem",2,["deuxlettres","coef"]),old("idrem",2,["diff2"])]},
[["Développer (a + b)(a − b)",["diff","diff2","mental"]],["Développer un carré (a + b)², (a − b)² (double distributivité)",["plus","moins","v27-idrem-carre","double-produit","deuxlettres","coef","erreur"]],["Compléter une égalité ; différence de deux carrés",["v27-idrem-trou","completer","diffcarres"]]],
["(x + 3)(x − 3), (x + 6)², aire d'un carré de côté x + 2, égalité à compléter","(4x − 5)(4x + 5), (5x + 7)², erreur (2x + 9)² ≠ 4x² + 81, (x + 4)² − (x − 2)²","71² et 102 × 98 mentalement, compléter, carrés à deux lettres"]);
own("parenth",{1:[old("parenth",1,["moins","moins2"]),old("parenth",1,["deux"]),old("parenth",2,["oppose"]),old("parenth",3,["erreur"])],
2:[old("parenth",2,["opposes","trois"]),old("parenth",2,["oppose"]),old("parenth",3,["erreur"]),old("parenth",1,["deux"])],
3:[old("parenth",3,["crochets","emboite"]),old("parenth",3,["erreur"]),old("parenth",2,["opposes","trois"]),old("parenth",2,["oppose"])]},
[["Opposé d'une expression : −(3x − 7) = −3x + 7",["oppose","moins","moins2"]],["Supprimer des parenthèses précédées de − et réduire",["deux","trois","opposes"]],["Crochets, parenthèses emboîtées, erreurs de signe",["crochets","emboite","erreur"]]],
["Opposé de 4x + 6y − 3, 6 − (4x + 5), (3x − 3) − (8x − 9), erreur","−(4x − 7) − (8 − x) + 4x, trois parenthèses, erreur de signe","Crochets, x − (x − (x − 5)), erreurs, sommes de parenthèses"]);

const rentable=(lv)=>()=>{const f=ri(40,70)*10+5,e=ri(4,8)*10+5*ri(0,1),c=ri(15,30)*10-1,m=ri(1,3)*5+ri(0,4),n=Math.floor(c/(e-m))+1;if(e<=m||c/(e-m)===Math.floor(c/(e-m)))return null;
return V("La facture d'eau d'un jardinier s'élève à "+M(f+U("€"))+" par an. Il prévoit d'économiser "+M(e+U("€"))+" par an en installant un récupérateur d'eau de pluie. Le récupérateur coûte "+M(c+U("€"))+" à l'achat et "+M(m+U("€"))+" d'entretien chaque année. Au bout de combien d'années (nombre entier) l'installation sera-t-elle rentable ?",n,"Gain net par an : "+M(e+" - "+m+" = "+(e-m))+" €. On veut "+M((e-m)+"n > "+c)+", soit "+M("n > \\frac{"+c+"}{"+(e-m)+"} \\approx "+N(+(c/(e-m)).toFixed(2)))+" : il faut "+n+" ans.","rentable",[GR("Gain net par an (€) ?",e-m,M(e-m)+" €.")],[TR(Math.ceil(c/ e),"N'oublie pas l'entretien annuel."),TR(n-1,"Au bout de "+(n-1)+" ans, le gain ne couvre pas encore l'achat.")]);};
reprise("probeq",{2:[rentable(2)],3:[rentable(3),old("probeq",3,["tarifs","salaire"])]},[["Problèmes de rentabilité, de tarifs (mise en équation)",["rentable","tarifs","salaire"]]]);

const eqTest3x=()=>{const r=pk([1,2,3,4,5])*pk([1,-1]),s=pk([1,2,3,4,5,6])*pk([1,-1]);if(r===s)return null;const ok=R.rand()<0.5,x=ok?r:pk([1,-1])*ri(1,6);if(!ok&&(x===r||x===s))return null;
const b=-(r+s),c=r*s,E="x^2"+(b?(b>0?" + ":" - ")+(Math.abs(b)===1?"":Math.abs(b))+"x":"")+(c>0?" + ":" - ")+Math.abs(c),val=x*x+b*x+c;
return choose("Le nombre "+M(N(x))+" est-il solution de l'équation "+M(E+" = 0")+" ?",[["oui",ok,"Remplace x par "+x+" et calcule."],["non",!ok,"Remplace x par "+x+" et calcule."]],
"Pour "+M("x = "+N(x))+" : "+M(NP(x)+"^2"+(b?(b>0?" + ":" - ")+Math.abs(b)+" \\times "+NP(x):"")+(c>0?" + ":" - ")+Math.abs(c)+" = "+N(val))+(ok?" : on obtient 0, donc "+M(N(x))+" est solution.":" : on n'obtient pas 0, donc "+M(N(x))+" n'est pas solution."),"tester-solution");};
const eqNeg3x=()=>{const x=pk([1,-1])*ri(1,9),a=-ri(2,9),b=pk([1,-1])*ri(1,15),c=a*x+b;
return V("Résous : "+M(a+"x "+(b<0?"- "+-b:"+ "+b)+" = "+c)+".",x,M(a+"x = "+c+(b<0?" + "+-b:" - "+b)+" = "+(c-b))+", puis "+M("x = "+(c-b)+" \\div ("+a+") = "+x)+".","eq-neg",
[GR(M(a+"x")+" = ?",c-b,M(a+"x = "+(c-b))+".")],[TR(-x,"On divise par "+a+" : attention au signe."),TR(r6((c+b)/ a),(b<0?"On ajoute "+-b:"On enlève "+b)+" des deux côtés.")].filter((t)=>t.v!==x));};
const penseNombre3x=()=>{const x=ri(2,15)*pk([1,1,-1]),a=ri(2,6),b=ri(2,20),t=pk([0,1]),r=t?a*(x+b):a*x+b;
return V("Je pense à un nombre. "+(t?"Je lui ajoute "+b+", puis je multiplie le résultat par "+a:"Je le multiplie par "+a+", puis j'ajoute "+b)+". J'obtiens "+M(N(r))+". Quel est le nombre de départ ?",x,
"Avec "+M("x")+" le nombre de départ : "+M((t?a+"(x + "+b+")":a+"x + "+b)+" = "+N(r))+" ; "+(t?M("x + "+b+" = "+N(r/ a)):M(a+"x = "+N(r-b)))+", donc "+M("x = "+N(x))+".","pense-nombre",[],
[TR(r6(t?r/ a+b:(r+b)/ a),"On remonte le programme avec les opérations inverses."),TR(r6(t?(r-b)/ a:r/ a-b),"Les opérations inverses se font dans l'ordre inverse.")].filter((q)=>q.v!==x));};
reprise("eq1",{1:[old("eq1",2,["decimaux"]),old("eq1",2,["moins-paren"]),eqTest3x,eqNeg3x,penseNombre3x],2:[old("eq1",2,["carres-elimines","carres-simples"]),old("eq1",3,["decparen"]),old("eq1",2,["moins-paren","decimaux"])],3:[old("eq1",3,["decparen","dec-deuxparen"]),old("eq1",3,["paren3"]),old("eq1",3,["carres-deux"]),old("eq1",2,["carres-elimines"])]},
[["Tester une solution ; ax + b = c ; « je pense à un nombre »",["tester-solution","eq-neg","pense-nombre"]],["Équations à parenthèses et décimaux (5(7 − 2,2x) = 9 − 6x)",["decparen","dec-deuxparen","paren3","moins-paren"]],["Équations où les x² s'éliminent",["carres-elimines","carres-simples","carres-deux"]]],
["4x − 8 = 7x + 4, x + 9 = 5, 7x = 5, décimaux, −(…)","Les x² s'éliminent, 5(7 − 2,2x) = 9 − 6x, parenthèses précédées de −","Parenthèses et décimaux des deux côtés, (x + 2)² = x(x + 1), x² qui s'éliminent"]);
const eqOwn=(id,T)=>{const P={};for(const lv of[1,2,3])P[lv]=T[lv].map((cs)=>old(id,lv,cs));return P;};


const facteurCommun=()=>{const a=pk([1,2,3,4,5,6,7,9,-1,-2,-3,-4,-5,-6]),r=pk([1,2,3,4,5,6,-1,-2,-3,-4,-5]);if(r===-a)return null;
const plus=R.rand()<0.5,d=ri(1,4),b=plus?ri(1,3):d+ri(1,3),k=plus?b+d:b-d,e=ri(1,9),c=plus?-k*r-e:e-k*r;if(!c||c===e)return null;
const m=-k*r,F="x "+(a>0?"+ "+a:"- "+-a),L=(u,v)=>(u===1?"":u)+"x "+(v>0?"+ "+v:"- "+-v);
const eq="("+F+")("+L(b,c)+") "+(plus?"+":"-")+" ("+F+")("+L(d,e)+") = 0";
return QSet("Résous : "+M(eq)+". Donne toutes les solutions, séparées par « ; ».",[-a,r],
"Le facteur "+M("("+F+")")+" est commun aux deux termes : "+M("("+F+")\\big[("+L(b,c)+") "+(plus?"+":"-")+" ("+L(d,e)+")\\big] = 0")+", soit "+M("("+F+")("+L(k,m)+") = 0")+". Un produit est nul si l'un de ses facteurs est nul : "+M(F+" = 0")+" ou "+M(L(k,m)+" = 0")+", donc "+M("x = "+-a)+" ou "+M("x = "+r)+".",
{ctx:"facteur-commun",guide:[GR("On factorise par "+M("("+F+")")+" : le second facteur réduit s'écrit "+M((k===1?"":k)+"x + m")+". Que vaut "+M("m")+" ?",m,M((plus?c+" + "+e:c+" - "+(e<0?"("+e+")":e))+" = "+m)+"."),TRX.GSet("Les solutions ?",[-a,r],M((-a)+" \\,;\\, "+r)+".")],
traps:[{s:[a,-r],m:"Attention aux signes : "+M("x + "+Math.abs(a)+" = 0")+" donne "+M("x = -"+Math.abs(a))+"."},{s:[-a],m:"Le second facteur s'annule aussi : il y a deux solutions."},{s:[r],m:"N'oublie pas le facteur commun : il donne une solution."}]});};
{const E2=eqOwn("eq2",{1:[["deux-facteurs","a-moins-x"],["x-facteur"],["carre-nul1","facteur-frac"],["construire1"]],2:[["trois-facteurs","facteur-positif"],["carre-nul","difference-carres"],["erreur","ramener-x"],["construire-eq"]],3:[["trois-mix","carre-ramener"],["simplifier-interdit"],["construire"]]});
E2[3].push(facteurCommun,facteurCommun);

E2[3]=E2[3].map((f)=>()=>{const q=f();if(q&&q.traps)q.traps=q.traps.map((t)=>Object.assign({},t,{m:String(t.m||"").replace(/Tu as perdu \\\(x = [^)]*\\\)\./,"Tu as perdu une solution : celle qui annule ce facteur.")}));return q;});
own("eq2",E2,(TECH.eq2||[]).map((x)=>[x[0],x[1].filter((c)=>c!=="pas-zero")]).concat([["Factoriser par un facteur commun, puis produit nul",["facteur-commun"]]]),COMPS.eq2);}
own("eq2fact",{1:[old("eq2fact",1,["direct","direct-plus"]),old("eq2fact",1,["direct-frac"]),old("eq2fact",1,["evidence"]),old("eq2fact",1,["diffcarres1"])],
2:[old("eq2fact",2,["carre-egal"]),old("eq2fact",2,["evidence-frac"]),old("eq2fact",2,["methode"]),old("eq2fact",1,["diffcarres1"]),old("eq2fact",1,["direct-frac"])],
3:[old("eq2fact",3,["frac-coef"]),old("eq2fact",3,["facteur-commun"]),old("eq2fact",3,["carres-egaux"]),old("eq2fact",2,["carre-egal"]),old("eq2fact",2,["evidence-frac"])]},
[["Équations x² = a (et (x − 3)² = 25)",["direct","direct-plus","direct-frac","carre-egal","frac-coef"]],["Factoriser pour se ramener à un produit nul",["evidence","evidence-frac","facteur-commun"]],["Différence de deux carrés = 0 ; choisir la méthode",["diffcarres1","carres-egaux","methode"]]],
["x² = 49, x² + 1 = −24 (aucune solution), 4x² = 1, y² = 2y, x² − 36 = 0","(x − 3)² = 25, 14t² + 35t = 0, choisir la méthode, x² − 36 = 0","(x² − 58)/3 = 2, facteur commun, (5x − 13)² = (3x − 11)², (x − 3)² = 25"]);

Object.assign(FRCH3,{bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();

