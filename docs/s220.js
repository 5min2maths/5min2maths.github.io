
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));
const ogErr=(lv)=>()=>{const a=pk([2,3,4]),b=pk([2,3]),p=lv===1?ri(2,6):-ri(2,7),q=ri(3,8),e=p+q,nom=pk(["Léa","Hugo","Inès","Tom","Jade"]);
if(p*q===e)return null;
return V(nom+" estime "+M(a+" \\times "+P10(p)+" \\times "+b+" \\times "+P10(q))+" et écrit "+M(a*b+" \\times "+P10(p*q))+". Trouve l'erreur, puis donne "+M("n")+" tel que le produit vaut "+M(a*b+" \\times "+P10("n"))+".",e,
M(P10(p)+" \\times "+P10(q)+" = "+P10(p+" + "+NP(q))+" = "+P10(e))+" : on ADDITIONNE les exposants ("+nom+" les a multipliés). Le produit vaut "+M(a*b+" \\times "+P10(e))+".","og-erreur",
[GR("Pour multiplier "+M(P10(p))+" par "+M(P10(q))+", que fait-on des exposants ? Calcule "+M(p+" + "+NP(q))+".",e,M(p+" + "+NP(q)+" = "+e)+".")],[TR(p*q,"C'est l'erreur à corriger : on additionne les exposants, on ne les multiplie pas.")]);};
const OGQ={2:[[4,3,6],[6,4,8],[8,3,4],[9,2,6],[6,3,9],[8,4,2],[3,3,9]],3:[[5,8,4],[6,5,2],[9,4,3],[8,5,2],[7,6,3],[4,3,6],[9,2,6]]};
const near=(k)=>r6(k+pk([-0.3,-0.2,-0.1,0.1,0.2,0.3,0.4]));
const ogQuot=(lv)=>()=>{const[ka,kb,kc]=pk(OGQ[lv]),a=near(ka),b=near(kb),c=near(kc),p=ri(2,7),q=-ri(2,6),r=lv===2?ri(2,5):-ri(2,5),e=p+q-r,k=(ka*kb)/ kc,n=e+(k>=10?1:0);
if(a===ka||b===kb||c===kc)return null;
const traps=[TR(p+q+r,"Diviser par "+M(P10(r))+", c'est SOUSTRAIRE son exposant : "+M(p+" + "+NP(q)+" - "+NP(r))+".")];
if(k>=10)traps.push(TR(e,"On obtient "+M(k+" \\times "+P10(e))+" : ramène le nombre devant la puissance de 10 entre 1 et 10."));
return V("Sans calculatrice, donne un ordre de grandeur de "+M("A = \\dfrac{"+N(a)+" \\times "+P10(p)+" \\times "+N(b)+" \\times "+P10(q)+"}{"+N(c)+" \\times "+P10(r)+"}")+" en arrondissant "+M(N(a))+", "+M(N(b))+" et "+M(N(c))+" à l'unité. Écris-le "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+" : que vaut "+M("n")+" ?",n,
M("A \\approx \\dfrac{"+ka+" \\times "+kb+"}{"+kc+"} \\times 10^{"+p+" + "+NP(q)+" - "+NP(r)+"} = "+N(k)+" \\times "+P10(e)+(k>=10?" = "+N(k/ 10)+" \\times "+P10(n):""))+", donc "+M("n = "+n)+".","og-quot",
[GR("Arrondis à l'unité et calcule "+M("\\dfrac{"+ka+" \\times "+kb+"}{"+kc+"}")+".",k,M("\\dfrac{"+ka*kb+"}{"+kc+"} = "+N(k))+"."),GR("Exposant de 10 : "+M(p+" + "+NP(q)+" - "+NP(r))+" = ?",e,M(P10(p)+" \\times "+P10(q)+" \\div "+P10(r)+" = "+P10(e))+".")],traps);};

const TAILLE={2:[["le diamètre d'un atome",1,-10],["la taille d'un virus",1,-7],["la longueur d'une bactérie",2,-6],["le diamètre d'un globule rouge",7,-6],["l'épaisseur d'un cheveu",8,-5],["la taille d'un grain de sable",5,-4],["la longueur d'une fourmi",5,-3]],
3:[["la hauteur de la tour Eiffel",3.3,2],["l'altitude du mont Blanc",4.8,3],["la distance Paris–Marseille à vol d'oiseau",6.6,5],["le diamètre de la Terre",1.3,7],["la distance Terre–Lune",3.8,8],["la distance Terre–Soleil",1.5,11]]};
const ogRatio=(lv)=>()=>{const T=TAILLE[lv],P=[];for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)if(T[j][2]-T[i][2]>=2)P.push([i,j]);
const[i,j]=pk(P),[ns,ms,es]=T[i],[nb,mb,eb]=T[j];
const v=(mb/ ms)*Math.pow(10,eb-es),n=nOf(v),ok=mb/ ms<1;
return V("Ordres de grandeur (en m) : "+ns+" ≈ "+M(N(ms)+" \\times "+P10(es))+" ; "+nb+" ≈ "+M(N(mb)+" \\times "+P10(eb))+". Calcule le rapport « "+nb+" ÷ "+ns+" » (combien de fois plus grand) et écris-le "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+" : que vaut "+M("n")+" ?",n,
M("\\dfrac{"+N(mb)+" \\times "+P10(eb)+"}{"+N(ms)+" \\times "+P10(es)+"} \\approx "+N(r6(Math.round((mb/ ms)*100)/ 100))+" \\times "+P10(eb-es)+(ok?" = "+SCIT(r6(Number(v.toPrecision(3)))):""))+", donc "+M("n = "+n)+".","og-ratio",
[GR("Exposant : "+M(eb+" - "+NP(es))+" = ?",eb-es,M(P10(eb)+" \\div "+P10(es)+" = "+P10(eb-es))+"."),GR("Le nombre devant vaut "+M(N(mb)+" \\div "+N(ms)+" \\approx "+N(r6(Math.round((mb/ ms)*100)/ 100)))+(ok?" (plus petit que 1)":"")+" : écris le rapport "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+". Que vaut "+M("n")+" ?",n,M(SCIT(v))+".")],
[TR(eb+es,"Diviser des puissances de 10 : on SOUSTRAIT les exposants."),ok?TR(eb-es,"Le nombre devant est inférieur à 1 : "+M(N(r6(mb/ ms))+" = "+N(r6((mb/ ms)*10))+" \\times 10^{-1}")+"."):null].filter((t)=>t&&t.v!==n));};

const FERMI={2:[
()=>{const f=pk([60,70,80]);return["Un cœur bat environ "+f+" fois par minute. Combien de fois bat-il en un an (365 jours) ?",f*60*24*365,[["battements par jour",f*60*24,f+" × 60 × 24"]]];},
()=>{const r=pk([12,15,18]);return["Au repos, on respire environ "+r+" fois par minute. Combien de respirations fait-on en une journée ?",r*60*24,[["respirations par heure",r*60,r+" × 60"]]];},
()=>{const a=pk([15,16,17]);return["Combien de minutes a vécu une personne de "+a+" ans (années de 365 jours) ?",a*365*24*60,[["minutes par jour",24*60,"24 × 60"]]];},
()=>["Combien de secondes y a-t-il dans une année de 365 jours ?",365*24*3600,[["secondes par jour",86400,"24 × 3 600"]]]],
3:[
()=>{const g=pk([1,2,3]);return["Un robinet qui fuit perd "+g+" goutte"+(g>1?"s":"")+" par seconde ; une goutte fait environ 0,05 mL. Quel volume perd-il en un an (365 jours), en litres ?",(g*0.05*365*86400)/ 1000,[["secondes dans un an",365*86400,"365 × 86 400"],["volume perdu en mL",g*0.05*365*86400,g+" × 0,05 × 31 536 000"]]];},
()=>{const p=pk([6000,8000,10000,12000]);return["Une personne fait environ "+D(p)+" pas par jour, et un pas mesure environ 0,7 m. Quelle distance parcourt-elle en un an (365 jours), en kilomètres ?",(p*0.7*365)/ 1000,[["distance par jour en m",p*0.7,D(p)+" × 0,7"],["distance en un an en m",p*0.7*365,D(p*0.7)+" × 365"]]];},
()=>{const v=pk([0.3,0.4,0.5]);return["Un cheveu pousse d'environ "+D(v)+" mm par jour. De combien pousse-t-il en un an (365 jours), en mètres ?",(v*365)/ 1000,[["pousse en un an en mm",v*365,D(v)+" × 365"]]];},
()=>["La lumière parcourt environ 300 000 km par seconde. Quelle distance parcourt-elle en un an (365 jours), en kilomètres ? (c'est une année-lumière)",3e5*365*86400,[["secondes dans un an",365*86400,"365 × 86 400"]]],
()=>{const d=pk([20,25,30]);return["Un élève passe environ "+d+" minutes par jour dans les transports scolaires, 180 jours par an, pendant ses 7 années de collège et de lycée. Combien de secondes cela fait-il en tout ?",d*60*180*7,[["minutes en tout",d*180*7,d+" × 180 × 7"]]];}]};
const ogFermi=(lv)=>()=>{const[txt,v,steps]=pk(FERMI[lv])(),n=nOf(v);
return V(txt+" Donne l'ordre de grandeur du résultat : écris-le "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+", que vaut "+M("n")+" ?",n,
steps.map(([lab,x,calc])=>lab+" : "+calc+" = "+D(r6(x))).join(" ; ")+" ; résultat "+M("\\approx "+SCIT(r6(Number(v.toPrecision(3)))))+", donc "+M("n = "+n)+".","og-fermi",
steps.map(([lab,x,calc])=>GR("Calcule : "+lab+" ("+calc+").",r6(x),D(r6(x))+".")),[TR(n+1,"Compte les rangs : "+M(SCIT(r6(Number(v.toPrecision(3)))))),TR(n-1,"Compte les rangs : "+M(SCIT(r6(Number(v.toPrecision(3))))))]);};

const ogCtrl=()=>{const[ka,kb,kc]=pk(OGQ[2]),a=near(ka),b=near(kb),c=near(kc),p=ri(3,7),q=-ri(2,6),r=-ri(2,4),v=(a*b)/ c*Math.pow(10,p+q-r),n=nOf(v),m=r6(Math.round((v/ Math.pow(10,n))*100)/ 100),nom=pk(["Hugo","Léa","Nina","Adam","Lou"]);
if(nOf(((ka*kb)/ kc)*Math.pow(10,p+q-r))!==n)return null;
const S=(e)=>N(m)+" \\times "+P10(e),wrong=[[n+2*r,"Diviser par "+M(P10(r))+", c'est soustraire "+NP(r)+"."],[n-2*q,"Attention au signe de l'exposant "+q+"."],[n-2,"Fais une estimation avec des nombres arrondis."]].filter(([e])=>e!==n);
const o=[[M(S(n)),true]].concat(wrong.slice(0,2).map(([e,t])=>[M(S(e)),false,t]));
if(new Set(o.map((x)=>x[0])).size<3)return null;
return choose(nom+" calcule "+M("\\dfrac{"+N(a)+" \\times "+P10(p)+" \\times "+N(b)+" \\times "+P10(q)+"}{"+N(c)+" \\times "+P10(r)+"}")+" à la calculatrice. Sans refaire le calcul exact, quel affichage est vraisemblable ?",sh(o),
"Ordre de grandeur : "+M("\\dfrac{"+ka+" \\times "+kb+"}{"+kc+"} \\times 10^{"+p+" + "+NP(q)+" - "+NP(r)+"} = "+N((ka*kb)/ kc)+" \\times "+P10(p+q-r))+" : seul "+M(S(n))+" convient.","og-ctrl");};
own("ordgr",{1:[old("ordgr",2,["verifier"]),old("ordgr",2,["produit"]),ogSci(1),vrais,ogErr(1)],
2:[ogQuot(2),ogRatio(2),ogFermi(2),ogErr(2),ogCtrl],
3:[ogQuot(3),ogRatio(3),ogFermi(3),ogCtrl]},
[["Arrondir puis calculer, vérifier un produit",["produit","verifier"]],["Puissances de 10 : produit, quotient, normaliser",["og-sci","og-quot","og-erreur"]],["Estimer en sciences (comparer des tailles, estimations en plusieurs étapes)",["og-ratio","og-fermi"]],["Vraisemblance d'un résultat, affichage de calculatrice",["vraisemblance","og-ctrl"]]],
["Vérifier 89 × 39, estimer 55 × 79, puissances de 10, résultat vraisemblable, erreur d'exposant","Erreur d'exposant, quotient a × 10ⁿ, tailles en sciences, battements de cœur en un an","Quotient à normaliser, distances astronomiques, robinet qui fuit, année-lumière, affichage de calculatrice"]);

const SPEED1=["cheval","vent","nage","marche","sprint","tram","escalator","ski","trott","drone","guepard","oiseau","tgv","velo"],DEBIT=["robinet","pompe","fontaine","lavage","cascade","cave","jardin"],MASSE=["glace","fer","granit","or","argent","chene","mer","cuivre","beton","verre"];
const sansCH=/Genève|Lausanne|\bBerne\b/;
own("ucomp",{1:[old("ucomp",1,SPEED1.concat(["course"])),gen("uvol",1,"conv-vol"),gen("uaire",1,"conv-aire"),old("utemps",2,["conv","conv-s","trajet","gps","batterie","appli"])],
2:[old("ucomp",2,DEBIT),old("ucomp",2,MASSE),old("ucomp",2,["erreur","paresseux","coccinelle","fourmi"]),gen("uaire",2,"conv-aire"),old("utemps",2,["trajet","natation","concert","conv"])],
3:[old("ucomp",3,["lavage","cascade","cave","jardin"]),old("ucomp",3,["montagne","oiseaux","route","parc"]),old("ucomp",3,["son-air","son-eau","colibri","pingpong"]),old("ucomp",2,MASSE)]},
[["Vitesses : km/h, m/s, m/min",SPEED1.concat(["course","son-air","son-eau","colibri","pingpong","paresseux","coccinelle","fourmi"])],["Débits, masses volumiques",DEBIT.concat(MASSE)],["Volumes, contenances, aires",["conv-vol","conv-aire"]],["Durées (heures décimales)",["conv","conv-s","trajet","gps","batterie","appli","natation","concert"]],["Comparer deux vitesses ; repérer une erreur",["erreur","montagne","oiseaux","route","parc"]]],
["km/h ↔ m/s, volumes et contenances, aires, durées","Débits en m³/h, masses volumiques, cm/s en km/h, erreur, durées","Débits en L/min, comparer deux vitesses, m/min en m/s, masses volumiques"]);

const opDiff=()=>{const a=ri(2,9),b=ri(2,9),t=pk([0,1]);
return choose("Laquelle de ces écritures est égale à "+M("-("+(t?a+"x - "+b:a+" - "+b+"x")+")")+" ?",sh([[M(t?b+" - "+a+"x":b+"x - "+a),true],[M(t?"-"+a+"x - "+b:"-"+a+" - "+b+"x"),false,"Le signe − change le signe de CHAQUE terme de la parenthèse."],[M(t?a+"x - "+b:a+" + "+b+"x"),false,"On a oublié de changer les signes."]]),M("-(a - b) = -a + b = b - a")+".","oppose-diff");};
const ecrMult=(lv)=>()=>{const t=lv===1?pk([0,1]):pk([1,2]),a=ri(2,9),b=ri(2,9);
if(t===0)return VF("Complète : "+M("\\frac{x}{"+a+"} = k \\times x")+". Que vaut "+M("k")+" ? (fraction)",1/ a,M("\\frac{x}{"+a+"} = \\frac{1}{"+a+"} \\times x")+".","ecr-mult",[],[TR(a,"Diviser par "+a+", c'est multiplier par 1/"+a+".")]);
if(t===1)return VF("Complète : "+M("\\frac{"+a+"x}{"+b+"} = k \\times x")+". Que vaut "+M("k")+" ? (fraction)",a/ b,M("\\frac{"+a+"x}{"+b+"} = \\frac{"+a+"}{"+b+"} \\times x")+".","ecr-mult",[],[TR(b/ a,"Le coefficient est \\(\\frac{a}{b}\\), pas \\(\\frac{b}{a}\\).")]);
const c=ri(2,6);return VF("Complète : "+M("\\frac{1}{\\frac{"+a+"}{"+c+"}} = k")+". Que vaut "+M("k")+" ? (fraction)",c/ a,"Diviser par une fraction, c'est multiplier par son inverse : "+M("\\frac{1}{\\frac{"+a+"}{"+c+"}} = \\frac{"+c+"}{"+a+"}")+".","ecr-mult",[],[TR(a/ c,"L'inverse de a/b est b/a.")]);};
const divFrac=(lv)=>()=>{const P=lv===1?[[2,3],[3,4],[1,2],[4,5]]:[[5,6],[7,4],[9,10],[3,8],[5,12]],[a,b]=pk(P),[c,d]=pk(P);if(a*d===b*c)return null;
return VF("Calcule "+M("\\frac{"+Fr(a,b)+"}{"+Fr(c,d)+"}")+" (fraction irréductible).",(a*d)/(b*c),M(Fr(a,b)+" \\div "+Fr(c,d)+" = "+Fr(a,b)+" \\times "+Fr(d,c)+" = "+FrS(a*d,b*c))+".","div-frac",[],[TR((a*c)/(b*d),"Diviser par une fraction, c'est multiplier par son INVERSE.")]);};
own("parenth",{1:[old("parenth",1,["opposes","trois"]),old("parenth",1,["oppose"]),opDiff,ecrMult(1),divFrac(1),old("parenth",3,["emboite"])],
2:[old("parenth",2,["opposes"]),old("parenth",2,["trois"]),old("parenth",3,["crochets"]),ecrMult(2),old("parenth",3,["erreur"]),divFrac(2)],
3:[old("parenth",3,["crochets"]),old("parenth",3,["emboite"]),old("parenth",3,["erreur"]),divFrac(2),ecrMult(3)]},
[["Parenthèses précédées d'un signe − : −(a − b) = b − a",["opposes","oppose","trois","oppose-diff"]],["Parenthèses emboîtées, crochets",["crochets","emboite"]],["Écritures multiplicatives : x/a, inverse, quotient de fractions",["ecr-mult","div-frac"]],["Repérer une erreur",["erreur"]]],
["−(5x − 4), opposé d'une somme, −(a − b) = b − a, x/5 = (1/5)x, a/b ÷ c/d","Réduire, crochets, coefficient de 3x/7, erreur de signe, quotient de fractions","Crochets, parenthèses emboîtées, erreur, 1/(a/b), quotient de fractions"]);

own("distrib",{1:[old("distrib",1,["simple","negatif","lettre","v27-dist-moins"]),old("distrib",1,["v27-dist-aire"]),old("distrib",1,["double1"]),old("distrib",2,["double"]),old("distrib",3,["deuxdev"])],
2:[old("distrib",2,["double"]),old("distrib",2,["double2"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["erreur"])],
3:[old("distrib",3,["degre3"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["double2"])]},
[["Simple distributivité, erreur de signe",["trinome","erreur","simple","negatif","lettre","v27-dist-moins","v27-dist-aire"]],["Double distributivité",["double","double1","double2"]],["Développer et réduire une somme de produits",["difference","deuxdev"]],["Produit de degré 3",["degre3"]]],
["5(2x − 2), −2(4x − 6), x(3x − 8), aire d'un rectangle, (x + 3)(x + 5), x(2x − 1) − 3(x² + 2)","Double distributivité, différence de produits, erreur","Degré 3, différence de deux produits, (4x − 3)(4x + 2)"]);
own("idrem",{1:[old("idrem",1,["plus","moins"]),old("idrem",1,["diff"]),old("idrem",1,["v27-idrem-carre","v27-idrem-trou"]),old("idrem",2,["erreur"])],
2:[old("idrem",2,["diff2"]),old("idrem",2,["deuxlettres","coef"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"])],
3:[old("idrem",3,["racines"]),old("idrem",3,["mental"]),old("idrem",3,["diffcarres"]),old("idrem",3,["completer"])]},
[["(a + b)², (a − b)²",["coef","deuxlettres","completer","plus","moins","v27-idrem-carre","v27-idrem-trou"]],["(a + b)(a − b)",["diff","diff2","diffcarres"]],["Repérer une erreur",["erreur"]],["Calcul mental, radicaux",["mental","racines"]]],
["(x + 5)², (x − 4)², (x + 5)(x − 5), aire d'un carré, compléter, erreur","Identités avec coefficients, compléter un carré, erreur","(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
own("factor",{1:[old("factor",1,["carre"]),old("factor",1,["lettre","nombre"]),old("factor",1,["erreur-id"]),old("factor",1,["diffcarres"]),old("factor",1,["maximal1"])],
2:[old("factor",2,["lettre2"]),old("factor",2,["carre2"]),old("factor",2,["parenthese"]),old("factor",2,["erreur-mise"]),old("factor",2,["diffcarres-inv","diffcarres2"])],
3:[old("factor",3,["maximal-carre"]),old("factor",3,["maximal"]),old("factor",3,["binome-identite"]),old("factor",3,["cube"])]},
[["Facteur commun (ax + bx, ax² + bx, facteur entre parenthèses)",["nombre","lettre","lettre2","erreur-mise","parenthese","maximal1","maximal","cube"]],["Identité a² − b²",["diffcarres","diffcarres2","diffcarres-inv","erreur-id","binome-identite"]],["Carré parfait (a ± b)²",["carre","carre2","maximal-carre"]]],
["x² + 2x + 1, 4x² + 8x, x² − 16, erreur, 5x² − 45","10x³ − 15x², 9x² − 6x + 1, facteur entre parenthèses, 36 − x², 9x² − 4","3x² + 6x + 3, 3x² − 12, (x − 5)² − 4, x³ − 4x"]);

const axFrac=(lv)=>()=>{const a=pk(lv===1?[3,4,6,7,9]:[-3,-4,-6,-8,12]),b=R.nz(-20,20);if(b%a===0)return null;
return VF("Résous "+M(a+"x = "+b)+" (solution exacte, fraction acceptée).",b/ a,M("x = \\frac{"+b+"}{"+a+"}"+(FrS(b,a)==="\\frac{"+b+"}{"+a+"}"?"":" = "+FrS(b,a)))+".","ax-frac",[],[TR(a/ b,"On divise par "+M(a)+" : "+M("x = \\frac{"+b+"}{"+a+"}")+"."),TR(b-a,"On divise, on ne soustrait pas.")]);};
const aSurX=(lv)=>()=>{const b=R.nz(-6,6),s=R.nz(-9,9),c=lv===3?R.nz(-5,5):0,a=b*s;if(lv>1&&Math.abs(s)<2)return null;
const X=c?"x"+sg(c):"x";
return V("Résous "+M("\\frac{"+a+"}{"+X+"} = "+b)+(c?" (avec "+M("x \\neq "+-c)+")":" (avec "+M("x \\neq 0")+")")+".",s-c,(c?M(X+" = \\frac{"+a+"}{"+b+"} = "+s)+", donc "+M("x = "+(s-c)):M("x = \\frac{"+a+"}{"+b+"} = "+s))+".","a-sur-x",[],[TR(a*b,"On divise "+a+" par "+b+", on ne multiplie pas."),TR(r6(b/ a),"Tu as calculé "+b+" ÷ "+a+" : c'est "+M(X)+" qui vaut "+a+" ÷ "+(b<0?"("+b+")":b)+".")]);};
own("eq1",{1:[old("eq1",1,["simple","negatif"]),old("eq1",1,["deuxcotes","fraction"]),axFrac(1),aSurX(1),old("eq1",2,["erreur"])],
2:[old("eq1",2,["parentheses"]),old("eq1",2,["carres-elimines"]),old("eq1",2,["decimaux"]),aSurX(2),axFrac(2),old("eq1",2,["erreur"])],
3:[old("eq1",3,["identites"]),old("eq1",3,["lit-*"]),old("eq1",3,["parametre"]),aSurX(3)]},
[["ax + b = cx + d (parenthèses, décimaux, carrés qui s'éliminent)",["simple","negatif","deuxcotes","fraction","decimaux","parentheses","carres-elimines","identites"]],["ax = b, a/x = b (solution exacte)",["ax-frac","a-sur-x"]],["Repérer une erreur",["erreur"]],["Équations littérales ou à paramètre",["parametre","lit-*"]]],
["−2x + 7 = 17, 8x − 3 = 3x − 43, 7x = −12, 42/x = 6, erreur","Parenthèses, carrés qui s'éliminent, décimaux, a/x = b, erreur","Identités, équations littérales, paramètre, a/(x + c) = b"]);
own("eq2fact",{1:[old("eq2fact",1,["direct","direct-plus"]),old("eq2fact",1,["direct-frac"]),old("eq2fact",1,["evidence"]),old("eq2fact",1,["diffcarres1"]),old("eq2fact",2,["carre-egal"])],
2:[old("eq2fact",2,["carre-parfait"]),old("eq2fact",2,["evidence-frac"]),old("eq2fact",2,["carre-egal"]),old("eq2fact",1,["direct-frac"])],
3:[old("eq2fact",3,["carre-desordre"]),old("eq2fact",3,["frac-coef"]),old("eq2fact",3,["facteur-commun"]),old("eq2fact",3,["carres-egaux"])]},
[["x² = a",["direct","direct-plus","direct-frac","frac-coef"]],["Produit nul après factorisation",["evidence","evidence-frac","diffcarres1","facteur-commun","carre-parfait","carre-desordre"]],["(A)² = k, (A)² = (B)²",["carre-egal","carres-egaux"]]],
["x² + 5 = 105, x² + 10 = −6, 9x² = 4, x² = −3x, x² − 25 = 0, (x + 7)² = 64","x² − 4x + 4 = 0, 10t² − 4t = 0, (x + 7)² = 64, 16x² = 9","3x² − 12x + 12 = 0, (x² − 78)/3 = 1, facteur commun, (5x + 18)² = (3x + 6)²"]);
own("ineq1",{1:[old("ineq1",1,["entier"]),old("ineq1",1,["tester"]),old("ineq1",1,["ax-b"]),old("ineq1",2,["droite-graduee"])],
2:[old("ineq1",2,["coef-negatif"]),old("ineq1",2,["droite-graduee"]),old("ineq1",2,["deux-membres"]),old("ineq1",1,["entier"])],
3:[old("ineq1",3,["moyenne"]),old("ineq1",3,["tarifs"]),old("ineq1",3,["budget"]),old("ineq1",2,["deux-membres"]),old("ineq1",2,["droite-graduee"])]},
[["Tester une valeur, solutions entières",["tester","entier"]],["Résoudre (coefficient négatif, deux membres)",["ax-b","coef-negatif","deux-membres"]],["Représenter les solutions (intervalle, droite graduée)",["droite-graduee"]],["Modéliser un problème par une inéquation",["moyenne","tarifs","budget"]]],
["Plus petit entier solution, tester des valeurs, 2x < −4, droite graduée","Coefficient négatif, deux membres, droite graduée, entier","Moyenne visée, deux tarifs, budget"]);

own("formule",{1:[old("formule",1,["duree","force","pression","moyenne","electricite","vitesse","perimetre"]),old("formule",1,["droite"]),old("formule",2,["erreur"]),old("formule",2,["milieu","rectangle"])],
2:[old("formule",2,["acceleration","chaleur","gaz","temperature"]),old("formule",2,["vitesse","triangle"]),old("formule",2,["erreur"]),old("formule",3,["disque","cone"])],
3:[old("formule",3,["sphere","cinetique","puissance"]),old("formule",3,["lentille","pythagore","chute"]),old("formule",2,["gaz","chaleur","temperature"]),old("formule",2,["erreur"])]},
[["Isoler dans un produit ou un quotient (d = vt, U = RI, p = F/S)",["duree","force","pression","moyenne","electricite","vitesse","perimetre","triangle","gaz"]],["Isoler dans une formule à plusieurs termes",["droite","acceleration","chaleur","milieu","rectangle","temperature"]],["Avec un carré ou un inverse (racine, 1/f)",["sphere","cinetique","puissance","lentille","cone","pythagore","chute","disque"]],["Repérer une erreur",["erreur"]]],
["d = vt, U = RI, p = F/S, y = 3x + b, milieu, erreur","v = u + at, Q = mc(f − i), A = bh/2, V = πr²h/3, erreur","A = 4πr², K = mv²/2, 1/f = 1/p + 1/q, c² = a² + b², pV = nRT"]);
const PHYS=[["P = U \\times I","la puissance électrique \\(P\\) (en W) d'un appareil branché sous \\(U = 230\\ \\text{V}\\)",(I)=>230*I,"I","A",[2,3,5,8,10],(I)=>"P = 230 \\times "+N(I)],
["E_c = \\frac{1}{2} m v^2","l'énergie cinétique \\(E_c\\) (en J) d'un objet de masse \\(m = 2\\ \\text{kg}\\)",(v)=>v*v,"v","m/s",[3,4,5,6,10],(v)=>"E_c = \\frac{1}{2} \\times 2 \\times "+N(v)+"^2"],
["d = \\frac{1}{2} \\times 9{,}8 \\times t^2","la distance \\(d\\) (en m) parcourue en chute libre",(t)=>r6(4.9*t*t),"t","s",[1,2,3,4],(t)=>"d = 4{,}9 \\times "+N(t)+"^2"],
["P = m \\times g","le poids \\(P\\) (en N) d'un objet sur Terre, avec \\(g = 9{,}8\\ \\text{N/kg}\\)",(m)=>r6(9.8*m),"m","kg",[2,5,12,50,65],(m)=>"P = "+N(m)+" \\times 9{,}8"],
["R = \\frac{U}{I}","la résistance \\(R\\) (en Ω) d'un conducteur sous \\(U = 12\\ \\text{V}\\)",(I)=>r6(12/ I),"I","A",[0.5,2,3,4],(I)=>"R = \\frac{12}{"+N(I)+"}"]];
const phys10=(lv)=>()=>{const[f,ctx,F,v,u,vals,S]=pk(PHYS),x=pk(vals);return V("On calcule "+ctx+" avec "+M(f)+". Calcule-la pour "+M(v+" = "+N(x)+"\\ \\text{"+u+"}")+".",F(x),M(S(x)+" = "+N(F(x)))+".","phys10",[GR("Remplace "+M(v)+" par "+M(N(x))+" : calcule "+M(S(x))+".",F(x),M(S(x)+" = "+N(F(x)))+".")],[]);};




const vnQuot=(lv)=>()=>{const a=R.nz(-5,5),b=R.nz(-7,7),c=R.nz(-4,4),d=R.nz(-6,6),q=lv===2?1:pk([2,3,4,5]),p=lv===2?R.nz(-6,6):R.nz(-7,7);
if(gcd(p,q)!==1||Math.abs(a)===1&&Math.abs(c)===1)return null;
const num=a*p+b*q,den=c*p+d*q;if(!den||!num||Math.abs(num)===Math.abs(den)||a*d===b*c)return null;
const X=q===1?String(p):(p<0?"-":"")+Fr(Math.abs(p),q),XP=q===1?NP(p):"\\left("+X+"\\right)",Ex=(t)=>(a===1?"":a===-1?"-":a)+t+sg(b),Dx=(t)=>(c===1?"":c===-1?"-":c)+t+sg(d);
return VF("Calcule "+M("A = \\dfrac{"+Ex("x")+"}{"+Dx("x")+"}")+" pour "+M("x = "+X)+" (fraction irréductible).",num/ den,
M("A = \\dfrac{"+a+" \\times "+XP+sg(b)+"}{"+c+" \\times "+XP+sg(d)+"} = \\dfrac{"+FrS(num,q)+"}{"+FrS(den,q)+"} = "+FrS(num,den))+".","vn-quot",
[GR("Numérateur : "+M(a+" \\times "+XP+sg(b))+" = ? (fraction acceptée)",num/ q,M(FrS(num,q))+"."),GR("Dénominateur : "+M(c+" \\times "+XP+sg(d))+" = ? (fraction acceptée)",den/ q,M(FrS(den,q))+".")],
[TR(den/ num,"C'est l'inverse : le numérateur reste en haut."),TR((a*p+b)/(c*p+d),q===1?"Vérifie les signes.":"Multiplie bien "+M(a)+" par la fraction entière.")]);};
const vnRac=(lv)=>()=>{const b=pk([2,3,5,6,7]);
if(lv===2){const a=pk([2,3,4]),k=R.nz(-4,4),c=R.nz(-20,20),v=k*a*a*b+c;if(k===1||!v)return null;
return V("Calcule "+M((k===-1?"-":k)+"x^2"+sg(c))+" pour "+M("x = "+a+"\\sqrt{"+b+"}")+" (valeur exacte).",v,M("x^2 = ("+a+"\\sqrt{"+b+"})^2 = "+a*a+" \\times "+b+" = "+a*a*b)+", donc "+M(k+" \\times "+a*a*b+sg(c)+" = "+v)+".","vn-rac",
[GR("Calcule "+M("("+a+"\\sqrt{"+b+"})^2")+".",a*a*b,M(a+"^2 \\times (\\sqrt{"+b+"})^2 = "+a*a+" \\times "+b+" = "+a*a*b)+".")],[TR(k*a*b+c,"Le carré porte aussi sur "+a+" : "+M("("+a+"\\sqrt{"+b+"})^2 = "+a+"^2 \\times "+b)+"."),TR(k*2*a*b+c,"(a√b)² = a² × b, pas 2a × b.")]);}
const a=R.nz(-3,3),c=R.nz(-9,9),v=b-a*a+c;if(v===0&&R.rand()<0.6)return null;
const X=(a<0?"-":"")+Math.abs(a)+" + \\sqrt{"+b+"}";
return V("Calcule "+M("x^2"+sg(-2*a)+"x"+sg(c))+" pour "+M("x = "+X)+" (valeur exacte).",v,
M("x^2 = ("+X+")^2 = "+(a*a+b)+sg(2*a)+"\\sqrt{"+b+"}")+" et "+M((-2*a)+"x = "+(-2*a*a)+sg(-2*a)+"\\sqrt{"+b+"}")+" : les radicaux s'éliminent, "+M((a*a+b)+sg(-2*a*a)+sg(c)+" = "+v)+".","vn-rac",
[GR("Développe "+M("("+X+")^2 = p"+sg(2*a)+"\\sqrt{"+b+"}")+" : que vaut "+M("p")+" ?",a*a+b,M((a<0?"("+a+")":a)+"^2 + (\\sqrt{"+b+"})^2 = "+(a*a+b))+"."),GR("Développe "+M((-2*a)+"("+X+") = q"+sg(-2*a)+"\\sqrt{"+b+"}")+" : que vaut "+M("q")+" ?",-2*a*a,M(NP(-2*a)+" \\times "+NP(a)+" = "+(-2*a*a))+".")],
[TR(a*a+b-2*a*a+c+2*a*a,"N'oublie pas le terme "+M((-2*a)+"x")+"."),TR(a*a+c-2*a*a,"(√"+b+")² = "+b+" : ce terme compte aussi.")]);};
const vnPi=(lv)=>()=>{const t=lv===2?pk([0,1]):pk([2,3]);
if(t===0){const r=ri(2,6),h=ri(3,10),dia=R.rand()<0.5,k=r*r*h;
return V("Un cylindre a pour "+(dia?"diamètre "+M(2*r+U("cm")):"rayon "+M(r+U("cm")))+" et pour hauteur "+M(h+U("cm"))+". Son volume est "+M("V = \\pi r^2 h")+". Écris-le sous la forme "+M("k\\pi\\ \\text{cm}^3")+" : que vaut "+M("k")+" ?",k,
(dia?"Le rayon vaut "+M(2*r+" \\div 2 = "+r)+" cm ; ":"")+M("V = \\pi \\times "+r+"^2 \\times "+h+" = "+k+"\\pi")+" cm³.","vn-pi",dia?[GR("Rayon (cm) ?",r,M(2*r+" \\div 2 = "+r)+"."),GR("Calcule "+M(r+"^2 \\times "+h)+".",k,k+".")]:[GR("Calcule "+M(r+"^2")+".",r*r,r*r+"."),GR("Calcule "+M(r*r+" \\times "+h)+".",k,k+".")],
[TR(4*k,"Le diamètre n'est pas le rayon : divise-le par 2."),TR(2*r*h,"Le rayon est au carré.")].filter((x)=>dia||x.v!==4*k));}
if(t===1){const r=ri(2,6),h=3*ri(1,4),k=(r*r*h)/ 3;
return V("Un cône a pour rayon "+M(r+U("cm"))+" et pour hauteur "+M(h+U("cm"))+". Son volume est "+M("V = \\frac{1}{3}\\pi r^2 h")+". Écris-le sous la forme "+M("k\\pi\\ \\text{cm}^3")+" : que vaut "+M("k")+" ?",k,
M("V = \\frac{1}{3} \\times \\pi \\times "+r+"^2 \\times "+h+" = \\frac{"+r*r*h+"}{3}\\pi = "+k+"\\pi")+" cm³.","vn-pi",[GR("Calcule "+M(r+"^2 \\times "+h)+".",r*r*h,r*r*h+"."),GR("Divise par 3.",k,M(r*r*h+" \\div 3 = "+k)+".")],[TR(r*r*h,"N'oublie pas le facteur 1/3 du cône."),TR(2*r*h/ 3,"Le rayon est au carré.")]);}
if(t===2){const r=pk([3,6,9]),k=(4*r**3)/ 3;
return V("Une boule a pour rayon "+M(r+U("cm"))+". Son volume est "+M("V = \\frac{4}{3}\\pi r^3")+". Écris-le sous la forme "+M("k\\pi\\ \\text{cm}^3")+" : que vaut "+M("k")+" ?",k,
M("V = \\frac{4}{3} \\times \\pi \\times "+r+"^3 = \\frac{4 \\times "+r**3+"}{3}\\pi = "+k+"\\pi")+" cm³.","vn-pi",[GR("Calcule "+M(r+"^3")+".",r**3,r**3+"."),GR("Calcule "+M("\\frac{4}{3} \\times "+r**3)+".",k,k+".")],[TR(4*r*r/ 3*1,"C'est \\(r^3\\), pas \\(r^2\\)."),TR(r**3,"N'oublie pas le facteur \\(\\frac{4}{3}\\).")].filter((x)=>x.v!==k));}
const r=pk([3,6]),h=ri(2,8),k=r*r*h+(2*r**3)/ 3;
return V("Un silo est formé d'un cylindre de rayon "+M(r+U("m"))+" et de hauteur "+M(h+U("m"))+", surmonté d'une demi-boule de même rayon. Écris son volume sous la forme "+M("k\\pi\\ \\text{m}^3")+" (cylindre : "+M("\\pi r^2 h")+" ; boule : "+M("\\frac{4}{3}\\pi r^3")+") : que vaut "+M("k")+" ?",k,
M("V = \\pi \\times "+r+"^2 \\times "+h+" + \\frac{1}{2} \\times \\frac{4}{3}\\pi \\times "+r+"^3 = "+r*r*h+"\\pi + "+(2*r**3)/ 3+"\\pi = "+k+"\\pi")+" m³.","vn-pi",
[GR("Volume du cylindre : "+M("k_1\\pi")+", que vaut "+M("k_1")+" ?",r*r*h,M(r+"^2 \\times "+h+" = "+r*r*h)+"."),GR("Volume de la demi-boule : "+M("k_2\\pi")+", que vaut "+M("k_2")+" ?",(2*r**3)/ 3,M("\\frac{1}{2} \\times \\frac{4}{3} \\times "+r**3+" = "+(2*r**3)/ 3)+".")],
[TR(r*r*h+(4*r**3)/ 3,"C'est une DEMI-boule : divise le volume de la boule par 2.")]);};
const SCIF=[
(lv)=>{const m=pk([1,2,3,4,5]),e=-ri(1,3);return["L'énergie de masse d'un objet est "+M("E = m c^2")+" (E en J), avec "+M("c = 3 \\times 10^{8}")+" m/s. Calcule-la pour "+M("m = "+m+" \\times "+P10(e))+" kg.",m*9*Math.pow(10,16+e),[["Nombre devant la puissance de 10 : "+M(m+" \\times 9"),m*9],["Exposant de 10 avant de ramener le nombre entre 1 et 10 : "+M("16 + ("+e+")"),16+e]]];},
(lv)=>{const[o,dm,de]=pk([["le Soleil",1.5,11],["la Lune",3.9,8],["Mars (au plus près)",7.8,10],["Jupiter (au plus près)",6.3,11]]);return["La lumière va à "+M("c = 3 \\times 10^{8}")+" m/s. Elle met "+M("t = \\dfrac{d}{c}")+" secondes pour nous venir "+deArt(o)+", à "+M("d = "+N(dm)+" \\times "+P10(de))+" m. Calcule "+M("t")+".",(dm/ 3)*Math.pow(10,de-8),[["Nombre devant la puissance de 10 : "+M(N(dm)+" \\div 3"),r6(dm/ 3)],["Exposant de 10 : "+M(de+" - 8"),de-8]]];},
(lv)=>{const g=pk([150,210,240,300]);return["Un verre contient "+g+" g d'eau ; une molécule d'eau a une masse d'environ "+M("3 \\times 10^{-23}")+" g. Le nombre de molécules est "+M("N = \\dfrac{\\text{masse d'eau}}{\\text{masse d'une molécule}}")+". Calcule "+M("N")+".",(g/ 3)*1e23,[["Nombre devant la puissance de 10 : "+M(g+" \\div 3"),r6(g/ 3)],["Exposant de 10 : "+M("0 - (-23)"),23]]];},
(lv)=>{const d=pk([2,4,5,8]),m=pk([6,7]);return["La masse volumique de l'or est "+M("\\rho = 1{,}9 \\times 10^{4}")+" kg/m³. Une pépite a un volume "+M("V = "+d+" \\times 10^{-"+m+"}")+" m³. Sa masse est "+M("m = \\rho V")+" (en kg). Calcule "+M("m")+".",1.9*d*Math.pow(10,4-m),[["Nombre devant la puissance de 10 : "+M("1{,}9 \\times "+d),r6(1.9*d)],["Exposant de 10 : "+M("4 - "+m),4-m]]];}];
const vnSci=(lv)=>()=>{const f=lv===2?pk(SCIF.slice(0,2)):pk(SCIF.slice(1)),[txt,v,steps]=f(lv),n=nOf(v),S=SCIT(r6(Number(v.toPrecision(4))));
return V(txt+" Écris le résultat "+M("a \\times 10^{n}")+" avec "+M("1 \\le a < 10")+" : que vaut "+M("n")+" ?",n,
steps.map(([lab,x])=>lab+" = "+D(x)).join(" ; ")+" ; donc le résultat vaut "+M(S)+" et "+M("n = "+n)+".","vn-sci",
steps.map(([lab,x])=>GR(lab+" = ?",x,D(x)+".")),[TR(steps[1][1],"Ramène le nombre devant la puissance de 10 entre 1 et 10 : "+M(S)+".")].filter((t)=>t.v!==n));};
own("valnum",{1:[old("valnum",1,["lin","quot-rel","paren-rel"]),old("valnum",1,["poly"]),old("valnum",1,["perim","aire"]),phys10(1)],
2:[old("valnum",3,["frac"]),vnQuot(2),vnRac(2),vnPi(2),vnSci(2)],
3:[vnQuot(3),vnRac(3),vnPi(3),vnSci(3)]},
[["Substituer dans une expression littérale (relatifs, fractions)",["lin","quot-rel","paren-rel","poly","frac","vn-quot"]],["Valeurs exactes avec des radicaux",["vn-rac"]],["Formules de géométrie (valeurs exactes en π)",["perim","aire","vn-pi"]],["Formules d'autres disciplines, puissances de 10",["phys10","vn-sci"]]],
["6 − 2x pour x = −2, 3x² − 6x pour x = −3, périmètre d'un rectangle, P = UI","x = −3/2, quotient pour x entier, x = 2√3, cylindre ou cône en kπ, E = mc²","Quotient pour x fractionnaire, x = 1 + √2, boule et silo en kπ, lumière du Soleil, molécules, pépite d'or"]);

Object.assign(FRCH10,{ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

