
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const U=(v,u)=>M(D(v)+"\\ \\text{"+u+"}");
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[11]};if(o.fig)x.fig=o.fig;return x;};
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,guide:(o.guide||[]).concat([GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const mix=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const old=(id,lv,ctxs,tag)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
for(let t=0;t<40;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return Object.assign(q,{co:[11]},tag?{ctx:q.ctx+"-"+tag}:{});}return null;};
const hm=(h)=>{const t=Math.round(h*60);return Math.floor(t/ 60)+" h "+(t%60)+" min";};


const FORM=[["la distance \\(d\\) en fonction de la vitesse \\(v\\) et du temps \\(t\\)",["d = v \\cdot t","d = \\frac{v}{t}","d = \\frac{t}{v}"],0,"distance = vitesse · temps (km/h · h = km)"],
["le temps \\(t\\) en fonction de la distance \\(d\\) et de la vitesse \\(v\\)",["t = d \\cdot v","t = \\frac{d}{v}","t = \\frac{v}{d}"],1,"temps = distance ÷ vitesse (km ÷ km/h = h)"],
["le volume \\(V\\) en fonction de la masse \\(m\\) et de la masse volumique \\(\\rho\\)",["V = m \\cdot \\rho","V = \\frac{\\rho}{m}","V = \\frac{m}{\\rho}"],2,"volume = masse ÷ masse volumique (g ÷ g/cm³ = cm³)"],
["la masse \\(m\\) en fonction du volume \\(V\\) et de la masse volumique \\(\\rho\\)",["m = \\rho \\cdot V","m = \\frac{V}{\\rho}","m = \\frac{\\rho}{V}"],0,"masse = masse volumique · volume"],
["le débit \\(D\\) en fonction du volume \\(V\\) et du temps \\(t\\)",["D = V \\cdot t","D = \\frac{V}{t}","D = \\frac{t}{V}"],1,"débit = volume ÷ temps (L/min)"],
["le temps \\(t\\) en fonction du volume \\(V\\) et du débit \\(D\\)",["t = V \\cdot D","t = \\frac{D}{V}","t = \\frac{V}{D}"],2,"temps = volume ÷ débit (L ÷ L/min = min)"]];
const quelleFormule=()=>{const[txt,opts,k,why]=pk(FORM);const o=mix(opts.map((f,i)=>[M(f),i===k,"regarde les unités : "+why+"."]));
return choose("Quelle formule donne "+txt+" ?",o,why+".",{ctx:"quelle-formule",guide:[GS("Le résultat s'obtient-il par un produit (1) ou par un quotient (2) ?",k===0?1:2,why+".")]});};

const uniteMV=()=>{const good=pk(["\\text{t/m}^3","\\text{mg/dL}","\\text{g/L}","\\text{kg/dm}^3","\\text{g/cm}^3"]),bad=mix(["\\text{kg/m}^2","\\text{dm}^3\\text{/g}","\\text{g}^3\\text{/L}","\\text{m}^3\\text{/h}","\\text{km/h}"]).slice(0,3);
const o=mix([[M(good),true,""]].concat(bad.map((b)=>[M(b),false,M(b)+" n'est pas une masse divisée par un volume."])));
return choose("Laquelle de ces unités est une unité de masse volumique ?",o,M(good)+" : une masse divisée par un volume.",{ctx:"unite-mv"});};

const circuit=()=>{const L=pk([1,1.2,0.8,1.5]),d=pk([0.5,0.4,0.6]),n=pk([30,40,50,60]),v=pk([120,150,160,180]),tour=2*L+Math.PI*d,tot=n*tour,h=tot/ v,mins=Math.round(h*60);
return Qv("Un circuit est formé de deux lignes droites parallèles de "+U(L,"km")+" et de deux virages en demi-cercle de diamètre "+U(d,"km")+". Un pilote fait "+n+" tours à la vitesse moyenne de "+U(v,"km/h")+". Combien de temps lui faut-il, en minutes (arrondi à la minute) ?",mins,
"Un tour : "+M("2 \\cdot "+D(L)+" + \\pi \\cdot "+D(d)+" \\approx "+D(+tour.toFixed(3)))+" km ; "+n+" tours : "+M("\\approx "+D(+tot.toFixed(2)))+" km ; "+M("t = \\frac{d}{v} \\approx "+D(+h.toFixed(4)))+" h ≈ "+mins+" min ("+hm(h)+").",
{ctx:"circuit",fig:FIG.stadium?FIG.stadium(L,d):undefined,guide:[GS("Longueur d'un tour (deux droites + un cercle entier de diamètre "+D(d)+" km), en km au millième ?",+tour.toFixed(3),M("2 \\cdot "+D(L)+" + \\pi \\cdot "+D(d)+" \\approx "+D(+tour.toFixed(3)))+" km.",0.002),GS("Distance totale (km, au centième) ?",+tot.toFixed(2),M(D(+tot.toFixed(2)))+" km.",0.05),GS("Durée en minutes ?",mins,M(mins)+" min.")],
traps:[TR(Math.round((n*(2*L+2*Math.PI*d))/ v*60),"Deux demi-cercles font UN cercle : périmètre π · d."),TR(Math.round(h*100),"Les heures décimales ne sont pas des minutes : multiplie par 60.")]});};

const lumiere=()=>{const dk=pk([2.25,0.78,1.5,3.6,2.7,1.2]),s=(dk*1e8)/ 3e5,mn=Math.floor(s/ 60),sec=Math.round(s-60*mn);
return Qv("La lumière parcourt "+M("300\\text{'}000")+" km/s. Ce jour-là, la Terre et Mars sont à environ "+M(D(dk)+" \\cdot 10^8")+" km. Combien de temps la lumière met-elle pour aller de l'une à l'autre ? Donne le nombre de secondes (au total).",Math.round(s),
M("t = \\frac{"+D(dk)+" \\cdot 10^8}{3 \\cdot 10^5} = "+D(Math.round(s))+"")+" s, soit "+mn+" min "+sec+" s.",
{ctx:"lumiere-mars",guide:[GS("Durée en minutes (au centième) ?",+(s/ 60).toFixed(2),M("\\approx "+D(+(s/ 60).toFixed(2)))+" min, soit "+mn+" min "+sec+" s.",0.01),GS("Durée totale en secondes ?",Math.round(s),M(D(Math.round(s)))+" s.")],
traps:[TR(Math.round(s/ 60),"On demande les secondes au total."),TR(Math.round(dk*1e8*3e5),"On divise la distance par la vitesse.")]});};

const dmmin=()=>{const v=pk([27500,12500,4500,37500,20000,7500]),kmh=(v/ 1e4)*60;
return Qv("Convertis "+U(v,"dm/min")+" en km/h.",kmh,M(D(v)+"\\ \\text{dm/min} = "+D(v/ 1e4)+"\\ \\text{km/min} = "+D(v/ 1e4)+" \\cdot 60 = "+D(kmh))+" km/h.",
{ctx:"dm-min",guide:[GS("Combien de km par minute ? (1 km = 10'000 dm)",v/ 1e4,M(D(v/ 1e4))+" km/min."),GS("Par heure ?",kmh,M(D(kmh))+" km/h.")],
traps:[TR((v/ 1e3)*60,"1 km = 10'000 dm (et non 1'000)."),TR(v/ 1e4/ 60,"En une heure on va 60 fois plus loin qu'en une minute : multiplie par 60.")]});};
const tm3gl=()=>{const v=pk([5.3,2.7,0.92,7.8,1.03,11.3]);
return Qv("Convertis "+U(v,"t/m³")+" en g/L.",v*1000,M("1\\ \\text{t/m}^3 = \\frac{1\\text{'}000\\text{'}000\\ \\text{g}}{1\\text{'}000\\ \\text{L}} = 1\\text{'}000\\ \\text{g/L}")+" (ou : t/m³ = kg/dm³ = kg/L), donc "+M(D(v)+"\\ \\text{t/m}^3 = "+D(v*1000))+" g/L.",
{ctx:"t-m3-g-l",guide:[GS("1 t/m³ vaut combien de kg/L ?",1,"1 t = 1'000 kg et 1 m³ = 1'000 L : 1 kg/L."),GS("Et en g/L ?",v*1000,M(D(v*1000))+" g/L.")],
traps:[TR(v,"1 kg/L = 1'000 g/L."),TR(v*1e6,"1 m³ = 1'000 L : divise aussi le volume.")]});};

const boisT=()=>{const[m,V]=pk([[7.2,9],[5.4,6],[3.6,5],[6.3,9],[4.8,8]]),rho=(m*1000)/ V;
return Qv(U(m,"t")+" de bois occupent "+U(V,"m³")+". Calcule la masse volumique de ce bois en kg/m³.",rho,M("\\rho = \\frac{"+D(m*1000)+"\\ \\text{kg}}{"+D(V)+"\\ \\text{m}^3} = "+D(rho))+" kg/m³.",
{ctx:"bois-t",guide:[GS("Masse en kg ?",m*1000,M(D(m*1000))+" kg."),GS("Masse volumique (kg/m³) ?",rho,M(D(rho))+" kg/m³.")],
traps:[TR(m/ V,"Convertis d'abord les tonnes en kg."),TR(V/(m*1000),"Masse volumique = masse ÷ volume.")]});};
const huileML=()=>{const[rho,g]=pk([[900,585],[800,360],[920,690],[750,300],[1250,500]]),mL=(g/ rho)*1000;
return Qv("Une huile a une masse volumique de "+U(rho,"kg/m³")+". Quel volume (en mL) occupent "+U(g,"g")+" de cette huile ?",mL,M(D(rho)+"\\ \\text{kg/m}^3 = "+D(rho/ 1000)+"\\ \\text{g/cm}^3")+" ; "+M("V = \\frac{"+g+"}{"+D(rho/ 1000)+"} = "+D(mL))+" cm³ = "+D(mL)+" mL.",
{ctx:"huile-ml",guide:[GS("Masse volumique en g/cm³ ?",rho/ 1000,M(D(rho/ 1000))+" g/cm³."),GS("Volume en cm³ (= mL) ?",mL,M(D(mL))+" mL.")],
traps:[TR(g*rho/ 1000,"Volume = masse ÷ masse volumique."),TR(g/ rho,"Convertis la masse volumique en g/cm³ (1 cm³ = 1 mL).")]});};
const poutre=()=>{const L=pk([4,3,5,2.5]),b=pk([20,15,25]),h=pk([15,12,10]),rho=pk([0.7,0.6,0.8,0.5]),Vc=L*100*b*h,kg=(Vc*rho)/ 1000;
return Qv("Une poutre en bois a la forme d'un pavé droit de "+U(L,"m")+" × "+U(b,"cm")+" × "+U(h,"cm")+". La masse volumique de ce bois est de "+U(rho,"g/cm³")+". Calcule la masse de la poutre en kg.",kg,
"Volume : "+M(D(L*100)+" \\cdot "+b+" \\cdot "+h+" = "+D(Vc))+" cm³ ; masse "+M(D(Vc)+" \\cdot "+D(rho)+" = "+D(Vc*rho))+" g = "+D(kg)+" kg.",
{ctx:"poutre",guide:[GS("Volume en cm³ ("+D(L)+" m = "+D(L*100)+" cm) ?",Vc,M(D(Vc))+" cm³."),GS("Masse en g ?",Vc*rho,M(D(Vc*rho))+" g."),GS("En kg ?",kg,M(D(kg))+" kg.")],
traps:[TR((L*b*h*rho)/ 1000,"Mets toutes les longueurs dans la même unité : "+D(L)+" m = "+D(L*100)+" cm."),TR(Vc*rho,"La masse est demandée en kg : divise par 1'000.")]});};
const seau=()=>{const[V,s]=pk([[18,45],[12,30],[10,40],[15,60],[8,20]]),q=V/ s,m3h=(q*3600)/ 1000,P=pk([36,24,45,18]),hP=P/ m3h;
return Qv("Un robinet remplit un seau de "+U(V,"L")+" en "+U(s,"s")+". Calcule son débit en m³/h, puis le temps (en heures) qu'il faut pour remplir une piscine de "+U(P,"m³")+". Donne ce temps.",hP,
"Débit "+M(D(V)+" : "+s+" = "+D(q))+" L/s = "+M(D(q)+" \\cdot 3\\text{'}600 = "+D(q*3600))+" L/h = "+D(m3h)+" m³/h ; "+M("t = \\frac{"+P+"}{"+D(m3h)+"} = "+D(+hP.toFixed(4)))+" h.",
{ctx:"seau-debit",round:Number.isInteger(r6(hP*100))?undefined:0.01,guide:[GS("Débit en L/s ?",q,M(D(q))+" L/s."),GS("Débit en m³/h ?",m3h,M(D(m3h))+" m³/h."),GS("Temps en heures (au centième si besoin) ?",+hP.toFixed(2),M(D(+hP.toFixed(2)))+" h.",0.01)],
traps:[TR(P/ q,"Mets le débit et le volume dans les mêmes unités (m³ et m³/h)."),TR(P*m3h,"Temps = volume ÷ débit.")]});};


const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};
const L11={};
const add=(id,lv,fns)=>{(L11[id]=L11[id]||{})[lv]=C11(()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q)return q;}return GEN[id](lv);});};
globalThis.PR11=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);
add("vitesse",1,[old("vitesse",1,["voiture","train"]),old("vitesse",1,["oiseau","avion"]),old("vitesse",1,["orage","rando"]),quelleFormule]);
add("vitesse",2,[old("vitesse",2,["car","aviron","velo"]),old("vitesse",2,["voiture","train","bus","bateau"]),old("vitesse",2,["glacier","escargot","chenille"]),old("vitesse",2,["estim-tgv","estim-car","estim-voiture","estim-camion"]),old("vitesse",3,["erreur"]),old("vitesse",3,["400m","bolt","flojo","1500m"]),old("vitesse",3,["orage","montagne"]),circuit,lumiere]);
add("vitesse",3,[old("vitesse",3,["voiture","moto","velo"],"ar"),old("vitesse",3,["train","car"],"2t"),circuit,lumiere,old("vitesse",3,["400m","bolt","flojo","1500m"])]);
add("ucomp",1,[old("ucomp",1,["cheval","vent","nage","marche","sprint","tram","escalator","ski","drone","guepard","oiseau","tgv","velo"]),old("ucomp",2,["robinet","pompe"]),old("ucomp",2,["glace","granit","chene","mer"]),uniteMV]);
add("ucomp",2,[old("ucomp",3,["son-air","son-eau","colibri","pingpong"]),old("ucomp",2,["erreur"]),old("ucomp",2,["paresseux","coccinelle","fourmi"]),old("ucomp",2,["fer","or","argent","cuivre"]),old("ucomp",3,["lavage","cascade","cave","jardin"]),dmmin]);
add("ucomp",3,[dmmin,tm3gl,old("ucomp",3,["montagne","oiseaux","route","parc"]),old("ucomp",3,["lavage","cascade","cave","jardin"])]);


const debitSimple=()=>{const d=pk([6,8,12,15,20,25]),t=R.int(3,9),inv=R.rand()<0.5,w=pk([["Un robinet","remplit un bac"],["Une pompe","remplit une cuve"],["Un tuyau d'arrosage","remplit un bassin"]]);
if(inv)return Qv(w[0]+" "+w[1]+" de "+U(d*t,"L")+" en "+U(t,"min")+". Quel est son débit (en L/min) ?",d,"Débit = volume ÷ durée : "+M(d*t+" \\div "+t+" = "+d)+" L/min.",
{ctx:"debit-simple",guide:[GS("Litres par minute : "+M(d*t+" \\div "+t)+" = ?",d,M(d)+" L/min.")],traps:[TR(d*t*t,"Débit = volume ÷ durée, pas volume · durée.")]});
return Qv(w[0]+" a un débit de "+U(d,"L/min")+". Combien de litres coulent en "+U(t,"min")+" ?",d*t,"Volume = débit · durée : "+M(d+" \\cdot "+t+" = "+d*t)+" L.",
{ctx:"debit-simple",guide:[GS("Volume = débit · durée = ?",d*t,M(d*t)+" L.")],traps:[TR(d/ t,"Volume = débit · durée : on multiplie.")]});};
const masseDix=()=>{const[nom,rho,u]=pk([["fer",7.9,"g/cm³"],["aluminium",2.7,"g/cm³"],["cuivre",8.9,"g/cm³"],["argent",10.5,"g/cm³"],["verre",2.5,"g/cm³"]]),V=pk([10,100]),inv=R.rand()<0.5;
if(inv)return Qv("Un objet en "+nom+" a un volume de "+U(V,"cm³")+" et une masse de "+U(rho*V,"g")+". Quelle est sa masse volumique (en g/cm³) ?",rho,"Masse volumique = masse ÷ volume : "+M(D(rho*V)+" \\div "+V+" = "+D(rho))+" g/cm³.",
{ctx:"rho-dix",guide:[GS("Masse d'un cm³ : "+M(D(rho*V)+" \\div "+V)+" = ?",rho,M(D(rho))+" g/cm³.")],traps:[TR(rho*V*V,"Masse volumique = masse ÷ volume.")]});
return Qv("Le "+nom+" a une masse volumique de "+U(rho,u)+". Quelle est la masse d'un objet en "+nom+" de "+U(V,"cm³")+" (en g) ?",rho*V,"Masse = masse volumique · volume : "+M(D(rho)+" \\cdot "+V+" = "+D(rho*V))+" g.",
{ctx:"masse-dix",guide:[GS("Masse = "+M(D(rho)+" \\cdot "+V)+" = ?",rho*V,M(D(rho*V))+" g.")],traps:[TR(rho/ V,"Masse = masse volumique · volume : on multiplie.")]});};
add("gquot",1,[debitSimple,masseDix,masseDix,old("gquot",1,["essence","huile","miel","lait"])]);
add("gquot",2,[old("gquot",1,["verre","argent","plomb","cuivre"]),old("gquot",1,["cuivre-obj","fer-obj","plomb-obj","or-obj","alu-obj","argent-obj"]),old("gquot",1,["alu-obj","or-obj"]),old("gquot",3,["douche","cuisine","jardin"]),old("gquot",2,["erreur"]),old("gquot",2,["sable","neige","sapin","pierre"]),old("gquot",2,["classe","chambre","musique","plomb-bijou","verre-bijou","or-bijou","cuivre-bijou"]),old("gquot",3,["arrosoir","fontaine","bouteille"]),huileML]);
add("gquot",3,[poutre,seau,boisT,old("gquot",3,["cuve","aquarium","piscine"]),old("gquot",2,["estim-air"])]);
const T11={
vitesse:[["Calculer une vitesse moyenne",["oiseau","avion","rando","car","aviron","velo","400m","bolt","flojo","1500m"]],["Calculer une distance ou une durée",["voiture","train","bus","bateau","glacier","escargot","chenille","orage","montagne","circuit","lumiere-mars"]],["Vitesse moyenne sur plusieurs trajets",["voiture-ar","moto-ar","velo-ar","train-2t","car-2t"]],["Estimer, choisir la formule, trouver l'erreur",["estim-tgv","estim-car","estim-voiture","estim-camion","quelle-formule","erreur"]]],
ucomp:[["Convertir une vitesse (km/h, m/s, m/min, dm/min)",["cheval","vent","nage","marche","sprint","tram","escalator","ski","drone","guepard","oiseau","tgv","velo","paresseux","coccinelle","fourmi","montagne","oiseaux","route","parc","son-air","son-eau","colibri","pingpong","dm-min"]],["Convertir une masse volumique (g/cm³, kg/m³, t/m³, g/L)",["glace","granit","chene","mer","fer","or","argent","cuivre","t-m3-g-l","unite-mv"]],["Convertir un débit (L/min, m³/h)",["robinet","pompe","lavage","cascade","cave","jardin"]],["Trouver l'erreur",["erreur"]]],
gquot:[["Calculer une masse volumique",["rho-dix","verre","argent","plomb","cuivre","sable","neige","sapin","pierre","bois-t"]],["Calculer une masse ou un volume",["masse-dix","essence","huile","miel","lait","cuivre-obj","fer-obj","plomb-obj","or-obj","alu-obj","argent-obj","classe","chambre","musique","plomb-bijou","verre-bijou","or-bijou","cuivre-bijou","estim-air","huile-ml","poutre"]],["Débit, volume, durée",["debit-simple","douche","cuisine","jardin","arrosoir","fontaine","bouteille","cuve","aquarium","piscine","seau-debit"]],["Trouver l'erreur",["erreur"]]]};
const C11L={
vitesse:["Vitesse, distance, durée ; quelle formule ?","Records, circuit, lumière, erreur à trouver","Vitesse moyenne sur plusieurs trajets, problèmes"],
ucomp:["km/h ↔ m/s, débit, masse volumique, unités","Petites vitesses, métaux, débits","dm/min → km/h, t/m³ → g/L, comparer des vitesses"],
gquot:["Masse volumique (liquides), masse, débit (calcul de tête)","Masse volumique et volume en décimaux, débit en min et s, grands volumes, bijoux","Poutre, robinet et piscine, bois, cuves"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}
})();









