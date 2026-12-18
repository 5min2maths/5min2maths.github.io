
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const U=(v,u)=>M(D(v)+"\\ \\text{"+u+"}");
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[11]};if(o.fig)x.fig=o.fig;if(o.hint)x.hint=o.hint;return x;};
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
{ctx:"lumiere-mars",guide:[GS("Durée "+M("t = d \\div v")+", en secondes ?",Math.round(s),M(D(Math.round(s)))+" s, soit "+mn+" min "+sec+" s.")],
traps:[TR(Math.round(s/ 60),"Ce sont des minutes ; on demande les secondes au total."),TR(Math.round(dk*1e8*3e5),"Tu as multiplié distance et vitesse : cherche combien de secondes il faut.")]});};

const dmmin=()=>{const v=pk([27500,12500,4500,37500,20000,7500]),kmh=(v/ 1e4)*60;
return Qv("Convertis "+U(v,"dm/min")+" en km/h.",kmh,M(D(v)+"\\ \\text{dm/min} = "+D(v/ 1e4)+"\\ \\text{km/min} = "+D(v/ 1e4)+" \\cdot 60 = "+D(kmh))+" km/h.",
{ctx:"dm-min",guide:[GS("Combien de km par minute ? (1 km = 10'000 dm)",v/ 1e4,M(D(v/ 1e4))+" km/min."),GS("Par heure ?",kmh,M(D(kmh))+" km/h.")],
traps:[TR((v/ 1e3)*60,"1 km = 10'000 dm (et non 1'000)."),TR(v/ 1e4/ 60,"En une heure on va 60 fois plus loin qu'en une minute : multiplie par 60.")]});};
const tm3gl=()=>{const v=pk([5.3,2.7,0.92,7.8,1.03,11.3]);
return Qv("Convertis "+U(v,"t/m³")+" en g/L.",v*1000,M("1\\ \\text{t/m}^3 = \\frac{1\\text{'}000\\text{'}000\\ \\text{g}}{1\\text{'}000\\ \\text{L}} = 1\\text{'}000\\ \\text{g/L}")+" (ou : t/m³ = kg/dm³ = kg/L), donc "+M(D(v)+"\\ \\text{t/m}^3 = "+D(v*1000))+" g/L.",
{ctx:"t-m3-g-l",guide:[GS("1 t/m³ vaut combien de kg/L ?",1,"1 t = 1'000 kg et 1 m³ = 1'000 L : 1 kg/L."),GS("Et en g/L (1 kg = 1'000 g) ?",v*1000,M(D(v)+" \\cdot 1'000 = "+D(v*1000))+" g/L.")],
traps:[TR(v,"Tu t'es arrêté aux kg/L : on demande des g/L."),TR(v*1e6,"Tu as converti la masse, mais pas le volume (il est en m³).")]});};

const boisT=()=>{const[m,V]=pk([[7.2,9],[5.4,6],[3.6,5],[6.3,9],[4.8,8]]),rho=(m*1000)/ V;
return Qv(U(m,"t")+" de bois occupent "+U(V,"m³")+". Calcule la masse volumique de ce bois en kg/m³.",rho,M("\\rho = \\frac{"+D(m*1000)+"\\ \\text{kg}}{"+D(V)+"\\ \\text{m}^3} = "+D(rho))+" kg/m³.",
{ctx:"bois-t",guide:[GS("Masse en kg ?",m*1000,M(D(m*1000))+" kg."),GS("Masse volumique (kg/m³) ?",rho,M(D(rho))+" kg/m³.")],
traps:[TR(m/ V,"Convertis d'abord les tonnes en kg."),TR(V/(m*1000),"Masse volumique = masse ÷ volume.")]});};
const huileML=()=>{const[rho,g]=pk([[900,585],[800,360],[920,690],[750,300],[1250,500]]),mL=(g/ rho)*1000;
return Qv("Une huile a une masse volumique de "+U(rho,"kg/m³")+". Quel volume (en mL) occupent "+U(g,"g")+" de cette huile ?",mL,M(D(rho)+"\\ \\text{kg/m}^3 = "+D(rho/ 1000)+"\\ \\text{g/cm}^3")+" ; "+M("V = \\frac{"+g+"}{"+D(rho/ 1000)+"} = "+D(mL))+" cm³ = "+D(mL)+" mL.",
{ctx:"huile-ml",guide:[GS("Masse volumique en g/cm³ ?",rho/ 1000,M(D(rho/ 1000))+" g/cm³."),GS("Volume en cm³ (= mL) ?",mL,M(D(mL))+" mL.")],
traps:[TR(g*rho/ 1000,"Tu as multiplié : ce volume d'huile pèserait bien plus que "+g+" g."),TR(g/ rho,"Convertis la masse volumique en g/cm³ (1 cm³ = 1 mL).")]});};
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




const fuite=()=>{const s=pk([2,3,4,6]),g=20,j=7,n=(j*86400)/ s,mL=n/ g,L=mL/ 1000;
return Qv("Un robinet mal fermé laisse tomber une goutte toutes les "+M(s)+" secondes. Il faut "+M(g)+" gouttes pour faire "+U(1,"mL")+". Combien de litres d'eau perd-on ainsi en une semaine ?",L,
"En une semaine : "+M("7 \\cdot 24 \\cdot 3\\text{'}600 = 604\\text{'}800")+" s, donc "+M("604\\text{'}800 \\div "+s+" = "+D(n))+" gouttes ; "+M(D(n)+" \\div "+g+" = "+D(mL))+" mL = "+D(L)+" L.",
{ctx:"fuite",guide:[GS("Plan : on compte les secondes d'une semaine, puis les gouttes, puis les mL. Combien de secondes dans une semaine ?",604800,M("7 \\cdot 24 \\cdot 3\\text{'}600 = 604\\text{'}800")+" s."),GS("Nombre de gouttes ?",n,M("604\\text{'}800 \\div "+s+" = "+D(n))+"."),GS("Volume en mL ?",mL,M(D(n)+" \\div "+g+" = "+D(mL))+" mL."),GS("En litres ?",L,M(D(L))+" L.")],
traps:[TR(mL,"Ce sont des millilitres : 1 L = 1'000 mL."),TR(L/ 7,"C'est la perte d'UNE journée ; on demande une semaine."),TR((n*g)/ 1000,"20 gouttes font 1 mL : on divise le nombre de gouttes par 20.")]});};
const pompes=()=>{const[a,ra]=pk([[1.8,30],[2.4,40],[3,50],[3.6,60]]),rb=pk([24,45,48,75,90].filter((x)=>x!==ra)),V=3600,ta=V/ ra,tb=V/ rb,d=Math.abs(ta-tb);
return Qv("Pour vider une cave inondée de "+U(3.6,"m³")+" d'eau, on peut louer la pompe A, qui débite "+U(a,"m³/h")+", ou la pompe B, qui débite "+U(rb,"L/min")+". De combien de minutes la pompe la plus rapide termine-t-elle avant l'autre ?",d,
"Pompe A : "+M(D(a)+"\\ \\text{m}^3\\text{/h} = "+D(a*1000)+"\\ \\text{L} \\div 60\\ \\text{min} = "+ra)+" L/min. Durées : A "+M("3\\text{'}600 \\div "+ra+" = "+D(ta))+" min, B "+M("3\\text{'}600 \\div "+rb+" = "+D(tb))+" min ; écart "+M(D(d))+" min.",
{ctx:"pompes",guide:[GS("Plan : mêmes unités pour les deux pompes. Débit de la pompe A en L/min ?",ra,M(D(a*1000)+" \\div 60 = "+ra)+" L/min."),GS("Volume de la cave en L ?",V,M("3{,}6\\ \\text{m}^3 = 3\\text{'}600")+" L."),GS("Durée de la pompe A (min) ?",ta,M(D(ta))+" min."),GS("Durée de la pompe B (min) ?",tb,M(D(tb))+" min."),GS("Écart (min) ?",d,M(D(d))+" min.")],
traps:[TR(Math.abs(3.6/ a-tb),"La durée de la pompe A se calcule en heures avec les m³ : convertis-la en minutes."),TR(Math.abs(ra-rb),"C'est l'écart des débits ; on demande l'écart des durées.")]});};


const tunnel=()=>{for(let t=0;t<40;t++){const vk=pk([54,72,90,108]),v=vk/ 3.6,Lt=pk([150,200,250,300,400]),s=R.int(40,150),Lu=v*s-Lt;
if(!Number.isInteger(r6(Lu))||Lu%100||Lu<800||Lu>3000)continue;
return Qv("Un train de "+U(Lt,"m")+" de long roule à "+U(vk,"km/h")+" et traverse un tunnel de "+U(Lu/ 1000,"km")+". Combien de secondes s'écoulent entre le moment où l'avant de la locomotive entre dans le tunnel et celui où le dernier wagon en sort ?",s,
"Vitesse : "+M(vk+" \\div 3{,}6 = "+D(v))+" m/s. Pour que le dernier wagon sorte, l'avant du train parcourt le tunnel ET la longueur du train : "+M(D(Lu)+" + "+Lt+" = "+D(Lu+Lt))+" m. Durée : "+M(D(Lu+Lt)+" \\div "+D(v)+" = "+s)+" s.",
{ctx:"tunnel",guide:[GS("Plan : vitesse en m/s, puis distance parcourue par l'avant du train, puis durée. Vitesse en m/s ?",v,M(vk+" \\div 3{,}6 = "+D(v))+" m/s."),
GS("Distance parcourue par l'avant du train jusqu'à ce que le dernier wagon sorte (en m) ?",Lu+Lt,"Le tunnel plus la longueur du train : "+M(D(Lu)+" + "+Lt+" = "+D(Lu+Lt))+" m."),GS("Durée (s) ?",s,M(D(Lu+Lt)+" \\div "+D(v)+" = "+s)+" s.")],
traps:[TR(r6(Lu/ v),"C'est le moment où la locomotive sort ; le dernier wagon est encore "+Lt+" m derrière : ajoute la longueur du train."),TR(r6((Lu+Lt)/ vk),"La vitesse est en km/h et la distance en m : convertis la vitesse en m/s (÷ 3,6)."),TR(r6((Lu-Lt)/ v),"Le train doit parcourir le tunnel PLUS sa longueur, pas moins.")]});}return null;};
const benne=()=>{for(let t=0;t<40;t++){const[nom,rho]=pk([["du sable",1.6],["du gravier",1.8],["de la terre",1.5],["du sable mouillé",2]]),[a,b]=pk([[4,2.5],[4.5,2],[5,2.4],[3.6,2.5],[4,2.2]]),A=r6(a*b),h=5*R.int(6,16),M0=r6((rho*A*h)/ 100);
if(!Number.isInteger(r6(M0*10))||M0<5||M0>20)continue;const V=r6(M0/ rho);
return Qv("La benne d'un camion a un fond rectangulaire de "+U(a,"m")+" sur "+U(b,"m")+". Le camion peut transporter au plus "+U(M0,"t")+". On y charge "+nom+", de masse volumique "+U(rho,"g/cm³")+", en une couche d'épaisseur régulière. Jusqu'à quelle hauteur (en cm) peut-on remplir la benne sans dépasser la charge permise ?",h,
M(D(rho)+"\\ \\text{g/cm}^3 = "+D(rho*1000)+"\\ \\text{kg/m}^3 = "+D(rho)+"\\ \\text{t/m}^3")+". Volume permis : "+M(D(M0)+" \\div "+D(rho)+" = "+D(V))+" m³. Aire du fond : "+M(D(a)+" \\cdot "+D(b)+" = "+D(A))+" m². Hauteur : "+M(D(V)+" \\div "+D(A)+" = "+D(h/ 100))+" m, soit "+h+" cm.",
{ctx:"benne",hint:"1 g/cm³ = 1 t/m³. Volume = masse ÷ masse volumique ; puis hauteur = volume ÷ aire du fond (en m, puis en cm).",guide:[GS("Plan : masse volumique en t/m³, puis volume permis, puis hauteur. Combien de tonnes pèse 1 m³ de ce chargement ?",rho,M(D(rho)+"\\ \\text{g/cm}^3 = "+D(rho*1000)+"\\ \\text{kg/m}^3 = "+D(rho))+" t/m³."),
GS("Volume permis (m³) ?",V,M(D(M0)+" \\div "+D(rho)+" = "+D(V))+" m³."),GS("Aire du fond de la benne (m²) ?",A,M(D(a)+" \\cdot "+D(b)+" = "+D(A))+" m²."),GS("Hauteur (cm) ?",h,M(D(V)+" \\div "+D(A)+" = "+D(h/ 100))+" m = "+h+" cm.")],
traps:[TR(r6(h/ 100),"C'est la hauteur en mètres ; on la demande en cm."),TR(r6((M0*rho)/ A*100),"Volume = masse ÷ masse volumique, pas masse · masse volumique."),TR(r6(M0/ A*100),"Il faut d'abord passer de la masse au volume, avec la masse volumique.")]});}return null;};
const coeur=()=>{for(let t=0;t<40;t++){const b=pk([60,64,70,72,75,80]),e=pk([70,75,80]),Lh=r6((b*e*60)/ 1000),h=R.int(12,40),VL=r6(Lh*h),V=r6(VL/ 1000);
if(!Number.isInteger(r6(V*10))||V<3||V>15)continue;const mlmin=b*e;
return Qv("Au repos, le cœur d'un adulte bat "+M(b)+" fois par minute et envoie "+U(e,"mL")+" de sang à chaque battement. Combien d'heures lui faut-il pour pomper autant de sang que le contenu d'une citerne de "+U(V,"m³")+" ?",h,
"Débit : "+M(b+" \\cdot "+e+" = "+D(mlmin))+" mL/min = "+D(mlmin/ 1000)+" L/min, soit "+M(D(mlmin/ 1000)+" \\cdot 60 = "+D(Lh))+" L/h. Citerne : "+M(D(V)+"\\ \\text{m}^3 = "+D(VL))+" L. Durée : "+M(D(VL)+" \\div "+D(Lh)+" = "+h)+" h.",
{ctx:"coeur",hint:"Débit d'une minute = battements × volume d'un battement ; passe en L/h (÷ 1'000, × 60), mets la citerne en litres (1 m³ = 1'000 L), puis divise.",guide:[GS("Plan : débit du cœur en L/h, volume de la citerne en L, puis durée. Débit en mL/min ?",mlmin,M(b+" \\cdot "+e+" = "+D(mlmin))+" mL/min."),
GS("Débit en L/h ?",Lh,M(D(mlmin/ 1000)+"\\ \\text{L/min} \\cdot 60 = "+D(Lh))+" L/h."),GS("Volume de la citerne en L ?",VL,M(D(V)+"\\ \\text{m}^3 = "+D(VL))+" L."),GS("Durée (h) ?",h,M(D(VL)+" \\div "+D(Lh)+" = "+h)+" h.")],
traps:[TR(r6(VL/(mlmin/ 1000)),"C'est la durée en minutes : divise par 60 pour l'avoir en heures."),TR(r6(V/ Lh),"Mets le volume en litres (1 m³ = 1'000 L) avant de diviser."),TR(r6((VL*1000)/(b*e*60*1000)),"Le débit est en mL : 1 L = 1'000 mL.")]});}return null;};
const baignoire=()=>{const d=pk([12,15,18]),f=pk([2,3]),k=R.int(9,14),V=(d-f)*k;
return Qv("Une baignoire de "+U(V,"L")+" se remplit avec un robinet qui débite "+U(d,"L/min")+", mais la bonde mal fermée laisse s'écouler "+U(f,"L/min")+". Combien de minutes faut-il pour remplir la baignoire ?",k,
"Chaque minute, il reste "+M(d+" - "+f+" = "+(d-f))+" L dans la baignoire ; "+M(V+" \\div "+(d-f)+" = "+k)+" min.",
{ctx:"baignoire",guide:[GS("Plan : quel volume reste réellement dans la baignoire chaque minute (en L) ?",d-f,M(d+" - "+f+" = "+(d-f))+" L/min."),GS("Durée (min) ?",k,M(V+" \\div "+(d-f)+" = "+k)+" min.")],
traps:[TR(V/ d,"Tu as oublié la fuite de la bonde."),TR(V/(d+f),"Tu as ajouté la fuite : elle enlève de l'eau, elle n'en apporte pas.")]});};
const lingot=()=>{const[nom,rho]=pk([["de l'aluminium",2.7],["du fer",7.9],["du cuivre",8.9],["de l'argent",10.5],["du plomb",11.3]]),a=pk([8,10,12]),b=pk([4,5,6]),e=pk([20,25,30]),V=(a*b*e)/ 10,kg=r6((rho*V)/ 1000);
return Qv("Un lingot métallique a la forme d'un pavé droit de "+U(a,"cm")+" sur "+U(b,"cm")+" et "+U(e,"mm")+" d'épaisseur. Il pèse "+U(kg,"kg")+". Calcule sa masse volumique (en g/cm³), puis trouve le métal dans ce tableau : aluminium 2,7 ; fer 7,9 ; cuivre 8,9 ; argent 10,5 ; plomb 11,3 (en g/cm³). Donne la masse volumique.",rho,
"Volume : "+M(a+" \\cdot "+b+" \\cdot "+D(e/ 10)+" = "+D(V))+" cm³ ("+e+" mm = "+D(e/ 10)+" cm) ; masse "+M(D(kg)+"\\ \\text{kg} = "+D(r6(kg*1000)))+" g ; "+M("\\rho = "+D(r6(kg*1000))+" \\div "+D(V)+" = "+D(rho))+" g/cm³ : c'est "+nom+".",
{ctx:"lingot",guide:[GS("Plan : volume en cm³, masse en g, puis masse ÷ volume. Volume du lingot (cm³) ?",V,M(a+" \\cdot "+b+" \\cdot "+D(e/ 10)+" = "+D(V))+" cm³."),GS("Masse en g ?",r6(kg*1000),M(D(r6(kg*1000)))+" g."),GS("Masse volumique (g/cm³) ?",rho,M(D(rho))+" g/cm³ : c'est "+nom+".")],
traps:[TR(r6((kg*1000)/(a*b*e)),"L'épaisseur est en mm : "+e+" mm = "+D(e/ 10)+" cm."),TR(r6(kg/ V),"La masse est en kg : convertis-la en g.")]});};



const mvVers=()=>{const[nom,g]=pk([["L'or",19.3],["L'argent",10.5],["Le fer",7.9],["Le cuivre",8.9],["L'aluminium",2.7],["Le plomb",11.3],["Le verre",2.5]]);
return Qv(nom+" a une masse volumique de "+U(g,"g/cm³")+". Sachant que "+M("1\\ \\text{g/cm}^3 = 1\\text{'}000\\ \\text{kg/m}^3")+", exprime-la en kg/m³.",r6(g*1000),M(D(g)+"\\ \\text{g/cm}^3 = "+D(g)+" \\cdot 1\\text{'}000 = "+D(g*1000))+" kg/m³.",
{ctx:"mv-kgm3",guide:[GS("Chaque g/cm³ vaut 1'000 kg/m³. Combien de kg/m³ ?",r6(g*1000),M(D(g)+" \\cdot 1\\text{'}000 = "+D(g*1000))+" kg/m³.")],
traps:[TR(r6(g/ 1000),"Tu as divisé : 1 m³ de ce métal pèse bien plus lourd qu'1 cm³."),TR(r6(g*3.6),"Le 3,6 ne sert que pour m/s ↔ km/h.")]});};
const mvDepuis=()=>{const[nom,k]=pk([["La glace",920],["Le bois de chêne",750],["L'eau de mer",1025],["Le béton",2400],["Le granit",2700],["Le liège",240],["L'essence",750]]);
return Qv(nom+" a une masse volumique de "+U(k,"kg/m³")+". Sachant que "+M("1\\text{'}000\\ \\text{kg/m}^3 = 1\\ \\text{g/cm}^3")+", exprime-la en g/cm³.",r6(k/ 1000),M(D(k)+"\\ \\text{kg/m}^3 = "+D(k)+" \\div 1\\text{'}000 = "+D(k/ 1000))+" g/cm³.",
{ctx:"mv-gcm3",guide:[GS("1'000 kg/m³ font 1 g/cm³. Combien de g/cm³ ?",r6(k/ 1000),M(D(k)+" \\div 1\\text{'}000 = "+D(k/ 1000))+" g/cm³.")],
traps:[TR(k*1000,"Tu as multiplié : 1 cm³ pèse bien moins qu'1 m³."),TR(r6(k/ 3.6),"Le 3,6 ne sert que pour m/s ↔ km/h.")]});};


const echo=()=>{const c=pk([["sonar","Un bateau envoie un son vers le fond de la mer ; l'écho revient au bateau",1500,"m/s",[0.4,0.6,0.8,1.2,1.4],"s","la profondeur de la mer à cet endroit (en m)","m"],
["falaise","Face à une falaise, Inès crie ; elle entend l'écho",340,"m/s",[1.5,2.5,3,3.5,5],"s","la distance entre Inès et la falaise (en m)","m"],
["lune","Un rayon laser envoyé de la Terre se réfléchit sur un miroir posé sur la Lune et revient",300000,"km/s",[2.5,2.52,2.56,2.6,2.7],"s","la distance Terre–Lune (en km)","km"]]);
const t=pk(c[4]),d=r6((c[2]*t)/ 2);
return Qv(c[1]+" "+U(t,c[5])+" plus tard. "+(c[0]==="lune"?"La lumière":"Le son")+" va à "+U(c[2],c[3])+(c[0]==="sonar"?" dans l'eau":"")+". Calcule "+c[6]+".",d,
"En "+D(t)+" s, "+(c[0]==="lune"?"la lumière":"le son")+" fait l'aller ET le retour : "+M(D(c[2])+" \\cdot "+D(t)+" = "+D(r6(c[2]*t)))+" "+c[7]+", donc la distance est la moitié : "+M(D(r6(c[2]*t))+" \\div 2 = "+D(d))+" "+c[7]+".",
{ctx:"echo-"+c[0],guide:[GS("Plan : quel chemin parcourt "+(c[0]==="lune"?"la lumière":"le son")+" pendant ces "+D(t)+" s ? Longueur de ce chemin (en "+c[7]+") ?",r6(c[2]*t),M(D(c[2])+" \\cdot "+D(t)+" = "+D(r6(c[2]*t)))+" "+c[7]+" (aller et retour)."),GS("Distance cherchée (en "+c[7]+") ?",d,M(D(d))+" "+c[7]+".")],
traps:[TR(r6(c[2]*t),"Pendant ce temps, l'onde a fait l'aller ET le retour."),TR(r6(c[2]/ t),"Tu as divisé la vitesse par la durée : ce n'est pas une distance.")]});};
const rattrape=()=>{for(let n=0;n<60;n++){const[qui,le,v1]=pk([["un cycliste","le cycliste",18],["une cycliste","la cycliste",20],["un randonneur à vélo","le randonneur",15],["un tracteur","le tracteur",24],["une trottinette électrique","la trottinette",12]]),[veh,la,il,v2]=pk([["une voiture","la voiture","elle",54],["une moto","la moto","elle",60],["un bus","le bus","il",45],["une voiture","la voiture","elle",66],["un scooter","le scooter","il",36]]),r=pk([15,20,30,40,45,60]);
if(v2<=v1*1.5)continue;const av=r6((v1*r)/ 60),t=r6((av/(v2-v1))*60);
if(!Number.isInteger(t)||t<5||t>90)continue;const h0=pk([8,9,13,14]);
return Qv("À "+h0+" h, "+qui+" part de la gare et roule à "+U(v1,"km/h")+". À "+(r===60?h0+1+" h":h0+" h "+r)+", "+veh+" part de la même gare, sur la même route, à "+U(v2,"km/h")+". Combien de minutes après son départ "+la+" rattrape-t-"+il+" "+le+" ?",t,
"Avance au départ : "+M(v1+" \\cdot \\frac{"+r+"}{60} = "+D(av))+" km. L'écart se réduit de "+M(v2+" - "+v1+" = "+(v2-v1))+" km chaque heure : il faut "+M("\\frac{"+D(av)+"}{"+(v2-v1)+"}")+" h, soit "+M("\\frac{"+D(av)+"}{"+(v2-v1)+"} \\cdot 60 = "+t)+" min.",
{ctx:"rattrape",guide:[GS("Plan : avance du premier, puis vitesse à laquelle l'écart se réduit, puis durée. Avance (en km) au moment du 2e départ ?",av,M(v1+" \\cdot \\frac{"+r+"}{60} = "+D(av))+" km."),GS("De combien de km l'écart diminue-t-il chaque heure ?",v2-v1,M(v2+" - "+v1+" = "+(v2-v1))+" km/h."),GS("Durée (en min) ?",t,M("\\frac{"+D(av)+"}{"+(v2-v1)+"}")+" h = "+t+" min.")],
traps:[TR(r6((av/ v2)*60),"Tu as utilisé la vitesse du 2e seul ; or le 1er avance aussi pendant ce temps."),TR(r6(av/(v2-v1)),"C'est la durée en heures ; on la demande en minutes."),TR(r6((av/(v2+v1))*60),"Ils roulent dans le même sens : l'écart ne se réduit pas aussi vite.")]});}return null;};

const salleInverse=()=>{for(let n=0;n<60;n++){const h=pk([2.5,3,3.5]),l=pk([5,6,8]),L=pk([7,7.5,8,9,9.5,10,10.5,12]),V=r6(L*l*h),m=r6(1.2*V);
if(!Number.isInteger(r6(m*10)))continue;
return Qv("À 20 °C, l'air a une masse volumique de "+U(1.2,"kg/m³")+". L'air d'une salle de "+U(h,"m")+" de haut pèse "+U(m,"kg")+". La salle a "+U(l,"m")+" de large. Quelle est sa longueur (en m) ?",L,
"Volume : "+M("V = \\frac{m}{\\rho} = \\frac{"+D(m)+"}{1{,}2} = "+D(V))+" m³ ; aire du sol : "+M(D(V)+" \\div "+D(h)+" = "+D(r6(V/ h)))+" m² ; longueur : "+M(D(r6(V/ h))+" \\div "+l+" = "+D(L))+" m.",
{ctx:"salle-inverse",guide:[GS("Plan : volume d'air, puis aire du sol, puis longueur. Volume de la salle (m³) ?",V,M(D(m)+" \\div 1{,}2 = "+D(V))+" m³."),GS("Aire du sol (m²) ?",r6(V/ h),M(D(V)+" \\div "+D(h)+" = "+D(r6(V/ h)))+" m²."),GS("Longueur (m) ?",L,M(D(L))+" m.")],
traps:[TR(r6((m*1.2)/(h*l)),"Le volume, c'est la masse divisée par la masse volumique."),TR(r6(m/(h*l)),"Tu as oublié la masse volumique : "+D(m)+" kg ne font pas "+D(m)+" m³.")]});}return null;};
const piscineHauteur=()=>{for(let n=0;n<60;n++){const q=pk([10,12,15,20,25]),hh=pk([1,1.5,2,2.5,3]),[a,b]=pk([[2.5,1.5],[3,2],[2,1.6],[4,2.5],[3,2.4]]),VL=q*hh*60,A=r6(a*b),hcm=r6((VL/ 1000/ A)*100);
if(!Number.isInteger(r6(hcm*10))||hcm<20||hcm>90)continue;
return Qv("Un tuyau qui débite "+U(q,"L/min")+" a rempli pendant "+U(hh,"h")+" une piscine gonflable dont le fond est un rectangle de "+U(a,"m")+" sur "+U(b,"m")+". Quelle est la hauteur de l'eau (en cm) ?",hcm,
"Volume : "+M(q+" \\cdot "+D(hh*60)+" = "+D(VL))+" L = "+D(VL/ 1000)+" m³ ; aire du fond : "+M(D(a)+" \\cdot "+D(b)+" = "+D(A))+" m² ; hauteur : "+M(D(VL/ 1000)+" \\div "+D(A)+" = "+D(hcm/ 100))+" m = "+D(hcm)+" cm.",
{ctx:"piscine-hauteur",guide:[GS("Plan : volume d'eau, aire du fond, puis hauteur. Volume d'eau (en L) ?",VL,M(q+" \\cdot "+D(hh*60)+" = "+D(VL))+" L."),GS("Ce volume en m³ ?",VL/ 1000,M(D(VL/ 1000))+" m³."),GS("Hauteur de l'eau (en cm) ?",hcm,M(D(VL/ 1000)+" \\div "+D(A)+" = "+D(hcm/ 100))+" m = "+D(hcm)+" cm.")],
traps:[TR(r6(hcm/ 100),"C'est la hauteur en mètres ; on la demande en cm."),TR(r6(VL/ A),"Mets le volume en m³ (1 m³ = 1'000 L) avant de diviser par l'aire en m²."),TR(r6((q*hh*1000/ A)*100/ 1000),"Une heure compte 60 minutes : le débit est par minute.")]});}return null;};


const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};
const L11={};
const add=(id,lv,fns)=>{(L11[id]=L11[id]||{})[lv]=C11(()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q)return q;}return GEN[id](lv);});};
globalThis.PR11=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);
add("vitesse",1,[old("vitesse",1,["voiture","train"]),old("vitesse",1,["oiseau","avion"]),old("vitesse",1,["orage","rando"]),quelleFormule]);
add("vitesse",2,[old("vitesse",2,["car","aviron","velo"]),old("vitesse",2,["voiture","train","bus","bateau"]),old("vitesse",2,["glacier","escargot","chenille"]),old("vitesse",2,["estim-tgv","estim-car","estim-voiture","estim-camion"]),old("vitesse",3,["erreur"]),old("vitesse",3,["400m","bolt","flojo","1500m"]),old("vitesse",3,["orage","montagne"]),circuit,lumiere]);
add("vitesse",3,[old("vitesse",3,["voiture","moto","velo"],"ar"),old("vitesse",3,["train","car"],"2t"),circuit,echo,rattrape]);



add("ucomp",1,[old("ucomp",1,["cheval","vent","sprint","tram","ski","drone","guepard","oiseau","tgv","velo"]),mvDepuis,uniteMV,old("ucomp",3,["son-air","son-eau","colibri","pingpong"]),mvVers]);
add("ucomp",2,[old("ucomp",1,["nage","marche","escalator"]),old("ucomp",2,["robinet","pompe"]),old("ucomp",2,["erreur"]),old("ucomp",2,["paresseux","coccinelle","fourmi"]),old("ucomp",3,["lavage","cascade","cave","jardin"]),dmmin,tm3gl,old("ucomp",3,["montagne","oiseaux","route","parc"]),old("ucomp",2,["glace","granit","chene","mer"]),old("ucomp",2,["fer","or","argent","cuivre"])]);
add("ucomp",3,[fuite,pompes,tunnel,benne,coeur]);


const debitSimple=()=>{const d=pk([6,8,12,15,20,25]),t=R.int(3,9),inv=R.rand()<0.5,w=pk([["Un robinet","remplit un bac"],["Une pompe","remplit une cuve"],["Un tuyau d'arrosage","remplit un bassin"]]);
if(inv)return Qv(w[0]+" "+w[1]+" de "+U(d*t,"L")+" en "+U(t,"min")+". Quel est son débit (en L/min) ?",d,"Débit = volume ÷ durée : "+M(d*t+" \\div "+t+" = "+d)+" L/min.",
{ctx:"debit-simple",guide:[GS("Litres par minute : "+M(d*t+" \\div "+t)+" = ?",d,M(d)+" L/min.")],traps:[TR(d*t*t,"Débit = volume ÷ durée, pas volume · durée.")]});
return Qv(w[0]+" a un débit de "+U(d,"L/min")+". Combien de litres coulent en "+U(t,"min")+" ?",d*t,"Volume = débit · durée : "+M(d+" \\cdot "+t+" = "+d*t)+" L.",
{ctx:"debit-simple",guide:[GS("Volume = débit · durée = ?",d*t,M(d*t)+" L.")],traps:[TR(d/ t,"Volume = débit · durée : on multiplie.")]});};
const masseDix=()=>{const[nom,rho,u]=pk([["fer",7.9,"g/cm³"],["aluminium",2.7,"g/cm³"],["cuivre",8.9,"g/cm³"],["argent",10.5,"g/cm³"],["verre",2.5,"g/cm³"]]),V=pk([10,100]),inv=R.rand()<0.5;
if(inv)return Qv("Un objet en "+nom+" a un volume de "+U(V,"cm³")+" et une masse de "+U(rho*V,"g")+". Quelle est sa masse volumique (en g/cm³) ?",rho,"Masse volumique = masse ÷ volume : "+M(D(rho*V)+" \\div "+V+" = "+D(rho))+" g/cm³.",
{ctx:"rho-dix",guide:[GS("Masse d'un cm³ : "+M(D(rho*V)+" \\div "+V)+" = ?",rho,M(D(rho))+" g/cm³.")],traps:[TR(rho*V*V,"Tu as multiplié : la masse d'UN seul cm³ peut-elle dépasser celle de tout l'objet ?")]});
return Qv((/^[aeiou]/.test(nom)?"L'":"Le ")+nom+" a une masse volumique de "+U(rho,u)+". Quelle est la masse d'un objet en "+nom+" de "+U(V,"cm³")+" (en g) ?",rho*V,"Masse = masse volumique · volume : "+M(D(rho)+" \\cdot "+V+" = "+D(rho*V))+" g.",
{ctx:"masse-dix",guide:[GS("Masse = "+M(D(rho)+" \\cdot "+V)+" = ?",rho*V,M(D(rho*V))+" g.")],traps:[TR(rho/ V,"Masse = masse volumique · volume : on multiplie.")]});};
add("gquot",1,[debitSimple,masseDix,masseDix,old("gquot",1,["essence","huile","miel","lait"])]);
add("gquot",2,[old("gquot",1,["verre","argent","plomb","cuivre"]),old("gquot",1,["cuivre-obj","fer-obj","plomb-obj","or-obj","alu-obj","argent-obj"]),old("gquot",1,["alu-obj","or-obj"]),old("gquot",3,["douche","cuisine","jardin"]),old("gquot",2,["erreur"]),old("gquot",2,["sable","neige","sapin","pierre"]),old("gquot",2,["classe","chambre","musique"]),old("gquot",2,["plomb-bijou","verre-bijou"]),old("gquot",2,["or-bijou","cuivre-bijou"]),old("gquot",3,["arrosoir","fontaine","bouteille"]),huileML,boisT,old("gquot",3,["cuve","aquarium","piscine"]),old("gquot",2,["estim-air"])]);
add("gquot",3,[poutre,seau,salleInverse,baignoire,lingot,piscineHauteur]);
const T11={
vitesse:[["Calculer une vitesse moyenne",["oiseau","avion","rando","car","aviron","velo","400m","bolt","flojo","1500m"]],["Calculer une distance ou une durée",["voiture","train","bus","bateau","glacier","escargot","chenille","orage","montagne","circuit","lumiere-mars","echo-sonar","echo-falaise","echo-lune"]],["Vitesse moyenne sur plusieurs trajets",["voiture-ar","moto-ar","velo-ar","train-2t","car-2t","rattrape"]],["Estimer, choisir la formule, trouver l'erreur",["estim-tgv","estim-car","estim-voiture","estim-camion","quelle-formule","erreur"]]],
ucomp:[["Convertir une vitesse (km/h, m/s, m/min, dm/min)",["cheval","vent","nage","marche","sprint","tram","escalator","ski","drone","guepard","oiseau","tgv","velo","paresseux","coccinelle","fourmi","montagne","oiseaux","route","parc","tunnel","son-air","son-eau","colibri","pingpong","dm-min"]],["Convertir une masse volumique (g/cm³, kg/m³, t/m³, g/L)",["glace","granit","chene","mer","fer","or","argent","cuivre","t-m3-g-l","unite-mv","benne","mv-kgm3","mv-gcm3"]],["Convertir un débit (L/min, m³/h)",["robinet","pompe","lavage","cascade","cave","jardin","pompes","fuite","coeur"]],["Trouver l'erreur",["erreur"]]],
gquot:[["Calculer une masse volumique",["rho-dix","verre","argent","plomb","cuivre","sable","neige","sapin","pierre","bois-t","lingot"]],["Calculer une masse ou un volume",["masse-dix","essence","huile","miel","lait","cuivre-obj","fer-obj","plomb-obj","or-obj","alu-obj","argent-obj","classe","chambre","musique","plomb-bijou","verre-bijou","or-bijou","cuivre-bijou","estim-air","huile-ml","poutre","salle-inverse"]],["Débit, volume, durée",["debit-simple","douche","cuisine","jardin","arrosoir","fontaine","bouteille","cuve","aquarium","piscine","seau-debit","baignoire","piscine-hauteur"]],["Trouver l'erreur",["erreur"]]]};
const C11L={
vitesse:["Vitesse, distance, durée ; quelle formule ?","Records, circuit, lumière, erreur à trouver","Vitesse moyenne sur plusieurs trajets, problèmes"],
ucomp:["km/h ↔ m/s, son, métaux, masse volumique : un facteur","Deux facteurs : m/min → km/h, débits, t/m³ → g/L, comparer des vitesses","Problèmes : fuite d'eau, deux pompes, train dans un tunnel, benne de camion, débit du cœur"],
gquot:["Masse volumique (liquides), masse, débit (calcul de tête)","Masse volumique et volume en décimaux, débit en min et s, grands volumes, bijoux","Poutre, robinet et piscine, baignoire qui fuit, lingot"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}
})();









indicesForme("vitesse",{
"oiseau":"On connaît la vitesse et la durée : la distance est la vitesse fois la durée (les unités vont ensemble).",
"train":(q)=>/Combien (de minutes|d'heures)/.test(q.q)?"On connaît la distance et la vitesse : combien de fois la distance d'une heure entre-t-elle dans le trajet ? Puis convertis en minutes.":"On connaît la vitesse et la durée : la distance est la vitesse fois la durée.",
"orage":"Le son parcourt la distance pendant la durée entendue : distance = vitesse fois durée.",
"voiture":(q)=>/Combien (de minutes|d'heures)/.test(q.q)?"On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?":"Regarde ce que l'énoncé donne et ce qu'il demande : distance, vitesse ou durée ?",
"avion":"On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?",
"quelle-formule":"Pense aux unités : un volume divisé par un débit (volume par minute) donne des minutes.",
"rando":"On cherche une durée : combien de fois la distance d'une heure entre-t-elle dans la distance totale ?",
"erreur":"Regarde la conversion de la durée : les minutes ne sont pas des centièmes d'heure.",
"lumiere-mars":"On cherche une durée : distance divisée par vitesse, avec la distance et la vitesse dans la même unité (km et km/s).",
"aviron":"Convertis d'abord la durée en heures décimales (60 minutes dans une heure), puis divise la distance par la durée.",
"car":"Convertis d'abord les minutes en heures décimales, puis divise la distance par la durée.",
"montagne":"Le son parcourt la distance pendant la durée comptée : calcule la distance en mètres, puis convertis en km.",
"estim-tgv":"Arrondis la distance et la durée à des nombres simples, puis divise.",
"estim-camion":"Arrondis la distance et la durée à des nombres simples, puis divise.",
"1500m":"Convertis la durée en secondes, calcule la vitesse en m/s, puis passe aux km/h (1 m/s = 3,6 km/h).",
"flojo":"Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
"escargot":"Une heure compte 3600 secondes : calcule la distance en mm, puis convertis en m.",
"circuit":"Calcule d'abord la longueur d'un tour (deux droites et deux demi-cercles), puis la distance totale.",
"bolt":"Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
"400m":"Calcule d'abord la vitesse en m/s, puis passe aux km/h : 1 m/s = 3,6 km/h.",
"echo-sonar":"L'écho revient : pendant cette durée, le son fait un aller ET un retour.",
"echo-falaise":"L'écho revient : pendant cette durée, le son fait un aller ET un retour.",
"echo-lune":"Le rayon revient : pendant cette durée, la lumière fait un aller ET un retour.",
"rattrape":"Quelle avance le premier a-t-il au départ du second ? Puis : de combien cet écart diminue-t-il chaque heure ?",
},{seul:11});
indicesForme("gquot",{
"rho-dix":"Masse volumique = masse d'un cm³ : divise la masse par le volume.",
"lait":"La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
"debit-simple":(q)=>/Combien de litres/.test(q.q)?"Le débit donne le volume écoulé en une minute : multiplie-le par le nombre de minutes.":"Débit = volume écoulé en une minute : divise le volume par la durée.",
"huile":"La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
"masse-dix":"La masse volumique donne la masse d'un cm³ : multiplie par le nombre de cm³.",
"miel":"La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
"essence":"La masse volumique donne la masse d'un litre : multiplie par le nombre de litres.",
"musique":"Calcule d'abord le volume de la pièce en m³ ; la masse volumique donne la masse d'un m³.",
"fer-obj":"Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
"neige":"Convertis d'abord la masse en kg, puis divise par le volume en m³.",
"aquarium":"Convertis le volume en litres (1 m³ = 1000 L), puis divise par le débit.",
"alu-obj":"Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
"chambre":"Calcule d'abord le volume de la pièce en m³ ; la masse volumique donne la masse d'un m³.",
"plomb-bijou":"Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
"arrosoir":"Calcule le débit par seconde, puis passe à la minute (60 secondes).",
"classe":"Calcule d'abord le volume de la salle en m³ ; la masse volumique donne la masse d'un m³.",
"cuivre-obj":"Chaque cm³ a une masse connue : combien de cm³ faut-il pour atteindre la masse de la pièce ?",
"piscine":"Convertis le volume en litres (1 m³ = 1000 L), puis divise par le débit.",
"argent":"Masse volumique = masse d'un cm³ : divise la masse par le volume.",
"cuivre-bijou":"Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
"verre-bijou":"Mets la masse volumique dans les unités de la question (g/cm³), puis cherche le volume.",
"plomb":"Masse volumique = masse d'un cm³ : divise la masse par le volume.",
"bouteille":"Calcule le débit par seconde, puis passe à la minute (60 secondes).",
"jardin":"Écris la durée en minutes décimales (30 s = une demi-minute), puis utilise le débit.",
"erreur":"Regarde l'ordre de la division : la masse volumique est la masse d'UN cm³.",
"cuivre":"Masse volumique = masse d'un cm³ : divise la masse par le volume.",
"huile-ml":"Mets la masse volumique en g/cm³ (1 cm³ = 1 mL), puis cherche le volume.",
"bois-t":"Convertis d'abord la masse en kg (1 t = 1000 kg), puis divise par le volume.",
"sapin":"Convertis d'abord la masse en kg (1 t = 1000 kg), puis divise par le volume.",
"douche":"Écris la durée en minutes décimales (30 s = une demi-minute), puis utilise le débit.",
"estim-air":"Arrondis les dimensions à des nombres simples, calcule le volume, puis multiplie par la masse d'un m³.",
"baignoire":"Calcule le volume qui reste réellement dans la baignoire chaque minute (ce qui entre moins ce qui sort).",
"lingot":"Mets toutes les dimensions en cm et la masse en g, puis calcule la masse d'un cm³.",
"poutre":"Mets toutes les dimensions en cm pour calculer le volume en cm³, puis multiplie par la masse d'un cm³.",
"seau-debit":"Calcule le débit en L/s, puis convertis : 1 m³ = 1000 L et 1 h = 3600 s.",
"salle-inverse":"Pars de la masse d'air : quel volume pèse cette masse ? Puis remonte aux dimensions de la salle.",
"piscine-hauteur":"Quel volume d'eau a coulé ? Mets-le en m³, puis pense au pavé formé par l'eau.",
},{seul:11});
indicesForme("ucomp",{
"argent":"1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
"mv-kgm3":"L'équivalence est donnée : 1 m³ pèse-t-il plus ou moins qu'1 cm³ ?",
"mv-gcm3":"L'équivalence est donnée : 1 cm³ pèse-t-il plus ou moins qu'1 m³ ?",
"mer":"1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
"tgv":"Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
"unite-mv":"Une masse volumique est une masse divisée par un volume.",
"cheval":"Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
"sprint":"Combien de mètres en une heure (3600 s) ? Puis convertis en km.",
"pingpong":"Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
"son-air":"Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
"chene":"1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
"fer":"1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
"son-eau":"Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
"colibri":"Une minute = 60 secondes : en une seconde, on parcourt 60 fois moins.",
"glace":"1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
"granit":"1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
"beton":"1 m³ = 1'000'000 cm³ : écris la masse d'un m³ en g, puis divise pour un cm³.",
"vent":"Combien de mètres en une heure (3600 s) ? Puis convertis en km.",
"or":"1 m³ = 1'000'000 cm³ et 1 kg = 1000 g : passe d'abord à la masse d'un m³ en g, puis en kg.",
"guepard":"Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
"velo":"Combien de mètres en une heure ? Puis en une seconde (une heure = 3600 s) ?",
"nage":"Combien de mètres en une heure (60 minutes) ? Puis convertis en km.",
"t-m3-g-l":"1 t = 1'000'000 g et 1 m³ = 1000 L : convertis la masse et le volume séparément.",
"pompe":"Combien de litres en une heure (60 minutes) ? Puis convertis en m³ (1 m³ = 1000 L).",
"cascade":"Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
"route":"Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
"robinet":"Combien de litres en une heure (60 minutes) ? Puis convertis en m³ (1 m³ = 1000 L).",
"dm-min":"Convertis la distance en km (1 km = 10'000 dm), puis passe de la minute à l'heure.",
"coccinelle":"Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
"cave":"Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
"erreur":"Des km/h vers les m/s, le nombre doit-il augmenter ou diminuer ? On parcourt moins de mètres en une seconde qu'en une heure.",
"oiseaux":"Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
"paresseux":"Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
"montagne":"Pour comparer, mets les deux vitesses dans la même unité : combien de mètres en une heure, à 1 m/s ?",
"fourmi":"Combien de cm en une heure (3600 s) ? Puis convertis en km (1 km = 100'000 cm).",
"jardin":"Convertis d'abord en litres par heure (1 m³ = 1000 L), puis divise par 60 pour une minute.",
"marche":"Combien de mètres en une heure (60 minutes) ? Puis convertis en km.",
"fuite":"Compte les secondes d'une semaine, puis le nombre de gouttes, puis les mL et les litres.",
"pompes":"Mets les deux débits dans la même unité, calcule la durée de chaque pompe, puis la différence.",
"tunnel":"Le train doit parcourir la longueur du tunnel PLUS sa propre longueur ; convertis la vitesse en m/s.",
},{seul:11});

