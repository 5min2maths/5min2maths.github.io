






(function(){
if(typeof VARX==="undefined"||typeof solsetSpec==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const sh=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const inf=(v)=>(v===Infinity?"+\\infty":v===-Infinity?"-\\infty":String(v));
const IT=(ivs)=>ivs.map(([a,ac,b,bc])=>(ac?"[":"]")+inf(a)+" \\,;\\, "+inf(b)+(bc?"]":"[")).join(" \\cup ");
const TR=(v,m)=>({v,m});
const Qv=(q,value,sol,o={})=>{const x={q,spec:{kind:"value",value},sol,guide:o.guide,traps:(o.traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9),ctx:o.ctx,co:[12]};if(o.shownOk)x.shownOk=true;return x;};
const QS=(q,ivs,sol,o={})=>({q,spec:solsetSpec(ivs),sol,guide:o.guide,traps:o.traps||[],ctx:o.ctx,co:[12],canon:SolSet.show(ivs,false)});
const GSS=(ask,ivs,sol)=>({ask,spec:solsetSpec(ivs),sol});
const TS=(ivs,m)=>({spec:solsetSpec(ivs),m});
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
const hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return Object.assign(q,{co:[12]});}return null;};
const L12={},T12={},C12L={};
const add=(id,lv,fns)=>{(L12[id]=L12[id]||{})[lv]=()=>{for(let t=0;t<14;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q){q.co=[12];return q;}}return GEN[id](lv);};};


const difference=()=>{for(let t=0;t<30;t++){const a=ri(-9,-2),b=a+ri(5,10),c=a+ri(1,4),d=c+ri(1,3),ac=R.rand()<0.5,bc=R.rand()<0.5,cc=R.rand()<0.5,dc=R.rand()<0.5;if(d>=b)continue;
const A=[a,ac,b,bc],B=[c,cc,d,dc],res=[[a,ac,c,!cc],[d,!dc,b,bc]];
return QS("On donne "+M("A = "+IT([A]))+" et "+M("B = "+IT([B]))+". Écris "+M("A \\setminus B")+" (les éléments de "+M("A")+" qui ne sont pas dans "+M("B")+") à l'aide d'intervalles.",res,
"On enlève "+M("B")+" du milieu de "+M("A")+" : il reste deux morceaux, "+M(IT(res))+" ; les bornes de "+M("B")+" changent de crochet.",
{ctx:"difference",guide:[GSS("Morceau de gauche ?",[res[0]],M(IT([res[0]]))+"."),GSS("Réponse (les deux morceaux, avec ∪) ?",res,M(IT(res))+".")],traps:[TS([B],"Ça, c'est "+M("B")+" (ou "+M("A \\cap B")+") : on veut ce qui RESTE de "+M("A")+"."),TS([[a,ac,c,cc],[d,dc,b,bc]],"Les bornes de "+M("B")+" appartiennent à "+M("B")+" : elles sont retirées de "+M("A")+" (crochet tourné vers l'extérieur) si "+M("B")+" les contient.")]});}return null;};
const NOMBRES=[["-3","Z"],["0{,}5","Q"],["\\sqrt{16}","N"],["\\frac{2}{3}","Q"],["\\sqrt{2}","R"],["\\pi","R"],["-\\frac{12}{4}","Z"],["0{,}\\overline{3}","Q"],["\\sqrt{7}","R"],["-\\sqrt{9}","Z"],["\\frac{22}{7}","Q"],["1{,}414","Q"],["\\sqrt{0{,}25}","Q"],["\\frac{\\sqrt{8}}{\\sqrt{2}}","N"],["2\\pi","R"],["-0{,}\\overline{12}","Q"],["\\sqrt{50}","R"],["\\frac{18}{6}","N"],["1 + \\sqrt{3}","R"],["-\\frac{7}{2}","Q"]];
const RANG={N:0,Z:1,Q:2,R:3},NOMSET={N:"\\mathbb{N}",Z:"\\mathbb{Z}",Q:"\\mathbb{Q}"};
const classer=(lv)=>()=>{const L=sh(NOMBRES).slice(0,lv===1?5:6),set=lv===1?pk(["N","Z"]):pk(["Q","Z"]),ins=L.filter((x)=>RANG[x[1]]<=RANG[set]),irr=L.filter((x)=>x[1]==="R");
const ask=lv===1?"appartiennent à "+M(NOMSET[set]):pk([0,1])?"appartiennent à "+M(NOMSET[set]):"sont irrationnels (dans "+M("\\mathbb{R} \\setminus \\mathbb{Q}")+")",irrQ=/irrationnels/.test(ask),v=irrQ?irr.length:ins.length;
if(v<1||v===L.length)return null;
return Qv("Parmi les nombres "+L.map((x)=>M(x[0])).join(" ; ")+", combien "+ask+" ?",v,(irrQ?"Irrationnels : "+(irr.map((x)=>M(x[0])).join(", ")||"aucun"):"Dans "+M(NOMSET[set])+" : "+ins.map((x)=>M(x[0])).join(", "))+", soit "+M(v)+" nombre"+(v>1?"s":"")+". Simplifie d'abord ("+M("\\sqrt{16} = 4")+", "+M("-\\frac{12}{4} = -3")+"…) ; un nombre périodique est rationnel ; "+M("\\sqrt{2}")+", "+M("\\pi")+" ne le sont pas.",
{ctx:lv===1?"classer":"classer2",shownOk:true,guide:[Qv("Combien ?",v,M(v)+".")].map((g)=>({ask:"Combien ?",spec:g.spec,sol:g.sol})),
traps:[TR(irrQ?irr.length+L.filter((x)=>/overline/.test(x[0])).length:L.filter((x)=>RANG[x[1]]<=RANG[set]&&!/sqrt|frac/.test(x[0])).length,irrQ?"Un nombre périodique est rationnel (c'est une fraction).":"Simplifie d'abord : "+M("\\sqrt{16}")+" ou "+M("\\frac{18}{6}")+" sont des entiers.")]});};
const VENN=[[20,30,(n)=>"Dans une classe de "+n+" élèves","font du football","font du ski","font les deux","ne font ni l'un ni l'autre","ne font ni football ni ski"],
[30,80,(n)=>"Un club de musique compte "+n+" membres","jouent du piano","chantent dans le chœur","font les deux","ne font ni l'un ni l'autre","ne font ni piano ni chant"],
[80,200,(n)=>"On a interrogé "+n+" personnes","parlent anglais","parlent allemand","parlent les deux langues","ne parlent aucune des deux","ne parlent ni anglais ni allemand"],
[120,400,(n)=>"Dans un collège de "+n+" élèves","ont un vélo","ont une trottinette","ont les deux","n'ont ni l'un ni l'autre","n'ont ni vélo ni trottinette"]];
const venn=(lv)=>()=>{for(let t=0;t<40;t++){const[lo,hi,intro,A,B,both,none2,none3]=pk(VENN);
const n=ri(lo,hi),a=ri(Math.ceil(n/ 4),Math.floor(n*0.7)),b=ri(Math.ceil(n/ 5),Math.floor(n*0.6)),x=ri(2,Math.min(a,b)-2),none=n-(a+b-x);if(none<1||x>=Math.min(a,b)||a===b)continue;
if(lv===2)return Qv(intro(n)+" : "+a+" "+A+", "+b+" "+B+" et "+x+" "+both+". Combien "+none2+" ?",none,
"Au moins l'un des deux : "+M(a+" + "+b+" - "+x+" = "+(a+b-x))+" (les "+x+" sont comptés deux fois dans "+M(a+" + "+b)+") ; "+M(n+" - "+(a+b-x)+" = "+none)+".",
{ctx:"venn",guide:[GS("Combien seulement dans le premier groupe ?",a-x,M(a+" - "+x+" = "+(a-x))+"."),GS("Combien dans au moins un des deux groupes ?",a+b-x,M((a-x)+" + "+b+" = "+(a+b-x))+"."),GS("Ni l'un ni l'autre ?",none,M(none)+".")],
traps:[TR(n-a-b,"Les "+x+" qui sont dans les deux groupes ont été retirés deux fois."),TR(n-a-b-x,"On AJOUTE l'intersection, comptée deux fois dans "+a+" + "+b+".")]});
return Qv(intro(n)+" : "+a+" "+A+", "+b+" "+B+" et "+none+" "+none3+". Combien "+both+" ?",x,
"Au moins l'un des deux : "+M(n+" - "+none+" = "+(n-none))+" ; "+M("|A \\cup B| = |A| + |B| - |A \\cap B|")+" donne "+M("|A \\cap B| = "+a+" + "+b+" - "+(n-none)+" = "+x)+".",
{ctx:"venn-deux",guide:[GS("Combien dans au moins un des deux groupes ?",n-none,M(n+" - "+none+" = "+(n-none))+"."),GS("Dans les deux ?",x,M(a+" + "+b+" - "+(n-none)+" = "+x)+".")],
traps:[TR(a+b-n,"Il faut d'abord retirer ceux qui ne sont dans aucun groupe."),TR(n-none-a,"On cherche l'intersection : "+M("|A| + |B| - |A \\cup B|")+".")]});}return null;};
add("ensembles",1,[old("ensembles",1,["ecrire-int"]),old("ensembles",1,["compte-ferme","compte-ouvert"]),old("ensembles",1,["plus-grand-entier","plus-petit-entier"]),old("ensembles",2,["inter"]),classer(1),old("ensembles",2,["union","complement"])]);
add("ensembles",2,[old("ensembles",2,["inter-compte"]),difference,classer(2),old("ensembles",3,["double-ineq"])]);

const interParam=()=>{for(let t=0;t<30;t++){const b=R.int(8,14),c=R.int(-3,3),n=R.int(4,7),a=b-n+1,d=b+R.int(3,8);if(a<=c+1)continue;
return Qv("Pour quel entier "+M("a")+" (avec "+M("a > "+(c+1))+") l'ensemble "+M("[a \\,;\\, "+b+"] \\cap \\,]"+c+" \\,;\\, "+d+"[")+" contient-il exactement "+M(n)+" nombres entiers ?",a,
"Comme "+M("a > "+(c+1))+", l'intersection est "+M("[a \\,;\\, "+b+"]")+" ("+M(b+" < "+d)+"). Elle contient les entiers de "+M("a")+" à "+M(b)+", soit "+M(b+" - a + 1")+" entiers : "+M(b+" - a + 1 = "+n)+", donc "+M("a = "+a)+".",
{ctx:"inter-param",guide:[GS("Plan : écrire l'intersection, puis compter ses entiers en fonction de "+M("a")+". Borne de droite de l'intersection ?",b,M(b)+" (car "+M(b+" < "+d)+")."),GS("Nombre d'entiers de "+M("a")+" à "+M(b)+" : "+M(b+" - a + 1 = "+n)+". "+M("a")+" = ?",a,M("a = "+a)+".")],
traps:[TR(b-n,"De a à "+b+" compris, il y a "+b+" − a + 1 entiers (les deux bornes comptent)."),TR(d-n,"La borne de droite de l'intersection est "+b+", pas "+d+".")]});}return null;};
add("ensembles",3,[old("ensembles",3,["distance"]),old("ensembles",3,["inter-infini"]),venn(3),venn(2),interParam]);
T12.ensembles=[["Intervalles : écrire, lire, compter les entiers",["ecrire-int","compte-ferme","compte-ouvert","plus-grand-entier","plus-petit-entier"]],["Intersection, réunion, différence, complémentaire",["inter","inter-compte","union","complement","difference","inter-infini","inter-param"]],["Inégalités et distance → intervalle",["double-ineq","distance"]],["Ensembles de nombres ℕ, ℤ, ℚ, ℝ",["classer","classer2"]],["Diagrammes de Venn (dénombrer)",["venn","venn-deux"]]];
C12L.ensembles=["Intervalles, intersection, ℕ et ℤ","Réunion, différence A \\ B, ℚ et irrationnels, Venn","Distance, inégalités doubles, intersection de Venn"];


add("demoalg",1,[old("demoalg",2,["impairs-somme","impairs-trois","carres-ecart","diff-carres-a"]),old("demoalg",2,["carre-b","carre-exemple"]),old("demoalg",2,["divbank-*"])]);
add("demoalg",2,[old("demoalg",3,["critere-11"]),old("demoalg",3,["carre-produit","prog-constant"]),old("demoalg",3,["critere-9"]),old("demoalg",2,["divbank-*"])]);
add("demoalg",3,[old("demoalg",3,["absurde-*"]),old("demoalg",3,["critere-7"]),old("demoalg",3,["prog-carres"]),old("demoalg",2,["divbank-*"])]);
T12.demoalg=[["Démontrer une divisibilité en mettant en évidence",["impairs-somme","impairs-trois","carres-ecart","diff-carres-a","critere-11"]],["Démontrer avec une identité (carré, programme de calcul)",["carre-b","carre-exemple","carre-produit","prog-carres","prog-constant"]],["Trouver et démontrer un diviseur toujours présent",["divbank-*"]],["Démontrer un critère de divisibilité, raisonner par l'absurde",["critere-7","critere-9","absurde-*"]]];
C12L.demoalg=["Mise en évidence, identités, diviseur toujours présent","Critères par 9 et 11, programmes de calcul","Irrationalité par l'absurde, critère par 7"];



const TA=["consecutifs-petit","consecutifs-grand","consecutifs-milieu","carre-impair","double-impair","pair-impair","produit-pairs","impairs-consecutifs","carre-pair"];
add("tradalg",1,[old("tradalg",1,TA.filter((c)=>!["carre-impair","produit-pairs"].includes(c))),old("tradalg",2,["diff-carres"])]);
add("tradalg",2,[old("tradalg",2,["moyenne-consecutifs","multiples-consecutifs"]),old("tradalg",2,["reste-double"]),old("tradalg",1,["carre-impair","produit-pairs"]),old("tradalg",1,["reste"]),old("tradalg",1,["unites"])]);
add("tradalg",3,[old("tradalg",3,["quotient-reste-max","quotient-reste-nb"]),old("tradalg",3,["diff-renverse2","diff-renverse3","somme-renverse"]),old("tradalg",3,["impairs-somme","trois-chiffres"])]);


const lequelContre=()=>{const[aff,ok,bad,why]=pk([
["« Tout nombre premier est impair. »",2,[3,5,7,11,13],"2 est premier et pair."],
["« Le carré d'un nombre est toujours plus grand que ce nombre. »","\\frac{1}{2}",[2,3,5,10],"(1/2)² = 1/4, plus petit que 1/2."],
["« Tout multiple de 3 est impair. »",6,[3,9,15,21],"6 est un multiple de 3, et il est pair."],
["« Un nombre divisible par 2 et par 4 est divisible par 8. »",12,[8,16,24,40],"12 est divisible par 2 et par 4, mais pas par 8."],
["« La somme de deux nombres premiers est paire. »","2 + 3",["3 + 5","5 + 7","3 + 7","7 + 11"],"2 + 3 = 5 est impair."]]);
const opts=sh([[ok,true]].concat(sh(bad.slice()).slice(0,3).map((b)=>[b,false])));
const k=opts.findIndex((o)=>o[1])+1;
return Object.assign(Qv("Affirmation : "+aff+" Lequel de ces exemples est un contre-exemple ?"+opts.map((o,i)=>"<br>("+(i+1)+") "+M(String(o[0]))).join("")+"<br>Écris son numéro.",k,
"Un contre-exemple vérifie l'hypothèse mais pas la conclusion : "+why,{ctx:"lequel-contre",traps:opts.map((o,i)=>(o[1]?null:TR(i+1,"Cet exemple vérifie l'affirmation : ce n'est pas un contre-exemple."))).filter(Boolean)}),{choix:4,shownOk:true});};
add("contrex",1,[old("contrex",1,["lequel-pair4"]),old("contrex",1,["lequel-sq"]),lequelContre]);
add("contrex",2,[old("contrex",2,["compter-ce-*"]),old("contrex",2,["si-premier-*"]),old("contrex",2,["lesquelles-fausses"]),old("contrex",1,["premier-*","multiple-produit"])]);
add("contrex",3,[old("contrex",3,["ce-cxx","ce-cx","ce-x3"]),old("contrex",3,["m-consecutifs"]),old("contrex",3,["existe-*"])]);
const TT={
tradalg:[["Écrire un pair, un impair, des consécutifs avec une lettre (et réduire)",TA.concat(["moyenne-consecutifs","multiples-consecutifs","diff-carres"])],
["Restes de divisions euclidiennes en langage algébrique",["reste","reste-double","quotient-reste-max","quotient-reste-nb"]],
["Chiffre des unités, nombres renversés (10k + c, 10a + b)",["unites","diff-renverse2","diff-renverse3","somme-renverse"]],
["Résoudre un problème d'entiers en le traduisant",["impairs-somme","trois-chiffres"]]],
contrex:[["Trouver le plus petit contre-exemple",["premier-*","multiple-produit","si-premier-*"]],["Reconnaître un contre-exemple, des conjectures fausses",["lequel-*","lesquelles-fausses"]],["Compter ou décrire tous les contre-exemples",["compter-ce-*","ce-cxx","ce-cx","ce-x3","m-consecutifs"]],["Existe-t-il ? Prouver ou réfuter",["existe-*"]]],
implication:[["Réciproque et contraposée : les écrire, compter les vraies",["reconnaitre-rec","reconnaitre-contra","compte-*"]],["Quelles implications sont vraies ? (équivalence)",["sens-*","multiples-ab","reels-*"]],["Raisonnements de la vie courante",["vie-*"]],["Nier une proposition (et, ou, si… alors)",["negation-*"]],["Contre-exemple à une réciproque, démontrer par la contraposée",["ce-reciproque","contraposee-*"]]]};
for(const id of Object.keys(TT))T12[id]=TT[id];

globalThis.NO12B=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.PRET12=(globalThis.PRET12||[]).concat(Object.keys(L12));
for(const id of Object.keys(L12))for(const lv of[1,2,3]){const f=()=>NO12B(id,lv);f.co=[12];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}
const prof12=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===12);};
const getter=(O,id,v12)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof12()?v12:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T12)){if(typeof TECH!=="undefined")getter(TECH,id,T12[id]);if(typeof COMPS!=="undefined"&&C12L[id])getter(COMPS,id,C12L[id]);}
})();

