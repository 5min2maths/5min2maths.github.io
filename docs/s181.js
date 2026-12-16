


(function(){
const R2={
utemps:["Durées : on compte par 60","Une heure n'a pas 100 minutes : le temps se compte par 60.",
"\\(1\\ \\text{h} = 60\\ \\text{min}\\) et \\(1\\ \\text{min} = 60\\ \\text{s}\\), donc \\(1\\ \\text{h} = 3600\\ \\text{s}\\). Pour passer des minutes aux heures décimales, on divise par 60. Pour passer des heures décimales aux minutes, on multiplie la partie décimale par 60. Pour une durée entre deux horaires, on complète jusqu'à l'heure pleine, puis on ajoute.",
["\\(45\\ \\text{min} = \\frac{45}{60}\\ \\text{h} = 0{,}75\\ \\text{h}\\).","\\(2{,}4\\ \\text{h} = 2\\ \\text{h} + 0{,}4 \\cdot 60\\ \\text{min} = 2\\ \\text{h}\\ 24\\ \\text{min}\\).","\\(7\\text{'}274\\ \\text{s}\\) : 2 h (7'200 s), reste 74 s = 1 min 14 s. Donc 2 h 01 min 14 s."],
"\\(1\\ \\text{h}\\ 30\\ \\text{min}\\) s'écrit \\(1{,}5\\ \\text{h}\\), pas \\(1{,}3\\ \\text{h}\\) ; et \\(1{,}5\\ \\text{h}\\) n'est pas 1 h 50 min."],
ucomp:["Unités composées","Une vitesse en km/h dit combien de kilomètres on parcourt en une heure : on convertit chaque unité séparément.",
"En une heure (3600 s), on parcourt 3600 fois la distance d'une seconde. Comme 1 km = 1000 m, \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des m/s vers les km/h, on multiplie par 3,6. Des km/h vers les m/s, on divise par 3,6. Pour les masses volumiques : \\(1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3\\), car un m³ contient un million de cm³.",
["\\(108\\ \\text{km/h}\\) : en 1 h, 108'000 m ; en 1 s, \\(108\\text{'}000 : 3600 = 30\\ \\text{m/s}\\).","\\(12\\ \\text{m/s} = 12 \\cdot 3{,}6 = 43{,}2\\ \\text{km/h}\\).","Débit \\(12\\ \\text{L/min}\\) : en une heure, \\(720\\ \\text{L} = 0{,}72\\ \\text{m}^3\\), donc \\(0{,}72\\ \\text{m}^3\\text{/h}\\)."],
"Vérifie le sens : le même mouvement s'écrit avec un plus grand nombre en km/h qu'en m/s."],
vitesse:["Vitesse, distance, durée","La vitesse moyenne, c'est la distance parcourue en une unité de temps.",
"\\(v = \\frac{d}{t}\\), donc \\(d = v \\cdot t\\) et \\(t = \\frac{d}{v}\\). Les unités doivent aller ensemble : des km et des heures donnent des km/h. Une durée en heures et minutes s'écrit d'abord en heures décimales. Sur un graphe distance-temps, la vitesse est la pente : plus la droite est raide, plus on va vite. Sur un trajet en plusieurs parties, la vitesse moyenne est la distance totale divisée par la durée totale.",
["42 km en 1 h 45 min : \\(1{,}75\\ \\text{h}\\), donc \\(v = 42 : 1{,}75 = 24\\ \\text{km/h}\\).","À 72 km/h pendant 25 min : \\(72 : 60 = 1{,}2\\) km par minute, donc \\(d = 1{,}2 \\cdot 25 = 30\\ \\text{km}\\).","Aller 120 km à 60 km/h (2 h), retour à 40 km/h (3 h) : \\(v = 240 : 5 = 48\\ \\text{km/h}\\)."],
"On ne fait jamais la moyenne de deux vitesses : on roule plus longtemps à la vitesse la plus lente."],
gquot:["Masse volumique et débit","La masse volumique dit combien pèse une unité de volume d'une matière. Le débit dit quel volume coule par unité de temps.",
"Masse volumique : \\(\\rho = \\frac{m}{V}\\), donc \\(m = \\rho \\cdot V\\) et \\(V = \\frac{m}{\\rho}\\). Débit : \\(\\text{débit} = \\frac{V}{t}\\), donc \\(V = \\text{débit} \\cdot t\\) et \\(t = \\frac{V}{\\text{débit}}\\). Avant de calculer, on met les unités d'accord (g et cm³, kg et m³, L et min).",
["Or : \\(19{,}3\\ \\text{g/cm}^3\\). Un lingot de \\(50\\ \\text{cm}^3\\) pèse \\(19{,}3 \\cdot 50 = 965\\ \\text{g}\\).","Air : \\(1{,}2\\ \\text{kg/m}^3\\). Une salle de \\(200\\ \\text{m}^3\\) contient \\(240\\ \\text{kg}\\) d'air.","Piscine de \\(2{,}4\\ \\text{m}^3 = 2\\text{'}400\\ \\text{L}\\) à \\(15\\ \\text{L/min}\\) : \\(2\\text{'}400 : 15 = 160\\ \\text{min}\\)."],
"Un kilo de plomb et un kilo de plumes ont la même masse : c'est leur volume qui change."],
};
for(const[id,v]of Object.entries(R2))LESSONS[id]=L_(...v);

const dec=(v,k=2)=>String(+(+v).toFixed(k)).replace(".",",");
const two=(n)=>(n<10?"0":"")+n;
const svgW=320;

Object.assign(ACTIVE,{


ucomp:{

retiens:{regle:"En une heure (3600 s), on parcourt 3600 fois la distance d'une seconde. Comme 1 km = 1000 m, \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des m/s vers les km/h, on multiplie par 3,6. Des km/h vers les m/s, on divise par 3,6. Même méthode pour un débit ou une masse volumique : on convertit chaque unité séparément.",exemple:["\\(30\\ \\text{m/s}\\) : en 1 h, 108'000 m, soit \\(108\\ \\text{km/h}\\).","\\(90\\ \\text{km/h} = 90 : 3{,}6 = 25\\ \\text{m/s}\\).","\\(12\\ \\text{L/min}\\) : en 1 h, 720 L, soit \\(0{,}72\\ \\text{m}^3\\text{/h}\\).","\\(920\\ \\text{kg/m}^3 = 920'000\\ \\text{g}\\) pour \\(1'000'000\\ \\text{cm}^3\\), soit \\(0{,}92\\ \\text{g/cm}^3\\)."]},

plus:[{d:"Un robinet a un débit de 12 L/min. Exprime ce débit en \\(\\text{m}^3\\text{/h}\\) (\\(1\\ \\text{m}^3 = 1'000\\ \\text{L}\\)).",ans:0.72,ok:"En une heure : 12 · 60 = 720 L ; 720 L = 0,72 m³. Débit : 0,72 m³/h.",no:"D'abord le temps : en une heure, 60 fois plus de litres. Puis le volume : divise par 1000 pour des m³."},
{d:"La glace a une masse volumique de \\(920\\ \\text{kg/m}^3\\). Exprime-la en \\(\\text{g/cm}^3\\).",ans:0.92,ok:"920 kg = 920'000 g, et 1 m³ = 1'000'000 cm³ : 920'000 ÷ 1'000'000 = 0,92 g/cm³.",no:"Convertis séparément : les kg en g (× 1000), le m³ en cm³ (1 m³ = 1'000'000 cm³), puis divise."}],
predict:{q:"Un guépard court à 30 m/s. Va-t-il plus vite qu'une voiture à 100 km/h ?",choices:["Oui","Non"],good:0,
why:"En une heure (3600 s), il parcourrait 30 · 3600 = 108'000 m = 108 km : 30 m/s = 108 km/h, plus que 100 km/h."},
defis:["Trouve la vitesse en m/s qui fait exactement 36 km/h.","Une voiture roule à 90 km/h : combien de m/s ?","Quelle est la plus petite vitesse en m/s (nombre entier) qui dépasse 100 km/h ?"],


play:(()=>{
const X=(v)=>20+v*6.2;
const o={W:320,H:98,aria:"barre à double échelle : mètres par seconde et kilomètres par heure",
note:"Tire le bout rouge de la barre (ou flèches du clavier, 1 m/s par appui). En haut les m/s, en bas les km/h.",
init:()=>({v:5}),
handles:(st)=>[{x:X(st.v),y:50,label:st.v+" mètres par seconde",role:"slider",svg:'<rect x="-7" y="-22" width="14" height="44" rx="7" fill="var(--margin)" stroke="var(--paper)" stroke-width="2"/>',hit:{x:-22,y:-30,w:44,h:60}}],
move:(st,k,p)=>{st.v=MANIP.clamp(Math.round((p.x-20)/ 6.2),1,45);},
nudge:(st,k,dx,dy)=>{st.v=MANIP.clamp(st.v+dx+dy,1,45);},
draw:(st)=>{let g=`<rect x="20" y="36" width="${45*6.2}" height="28" rx="6" fill="var(--grid)" stroke="var(--ink)" stroke-width="1.2"/><rect x="20" y="36" width="${(st.v*6.2).toFixed(1)}" height="28" rx="6" fill="var(--blue)"/>`;
for(let v=0;v<=45;v+=5)g+=`<line x1="${X(v)}" y1="${v%10?28:24}" x2="${X(v)}" y2="36" stroke="var(--ink)"/>`+(v%10?"":`<text x="${X(v)}" y="18" text-anchor="middle" class="f-txt" font-size="10">${v} m/s</text>`);
for(let k=0;k<=150;k+=10)g+=`<line x1="${X(k/ 3.6).toFixed(1)}" y1="64" x2="${X(k/ 3.6).toFixed(1)}" y2="${k%50?70:76}" stroke="var(--warn)"/>`+(k%50?"":`<text x="${X(k/ 3.6).toFixed(1)}" y="90" text-anchor="middle" class="f-txt" font-size="10" style="fill:var(--warn)">${k} km/h</text>`);
return g;},
out:(st)=>`<b>${st.v} m/s</b> = ${st.v} · 3600 m par heure = <b>${dec(st.v*3.6,1)} km/h</b>`,
hint:(st,s)=>(s<2&&st.v===[36,90][s]?st.v+" m/s, c'est "+dec(st.v*3.6,1)+" km/h : lis l'échelle du bas (en orange).":s===2&&st.v>28?st.v+" m/s = "+dec(st.v*3.6,1)+" km/h dépasse bien 100 km/h… mais y a-t-il plus petit ?":""),
goal:[(st)=>(st.v===10?"10 m/s : 36'000 m en une heure, soit 36 km/h. C'est le « × 3,6 ».":""),(st)=>(st.v===25?"90 km/h = 90 ÷ 3,6 = 25 m/s. Des km/h vers les m/s, on divise par 3,6.":""),
(st)=>(st.v===28?"27 m/s = 97,2 km/h, mais 28 m/s = 100,8 km/h : c'est 28 m/s.":"")],
ask:[{q:"Un cycliste roule à 15 m/s. Combien de km/h ?",ans:54,ok:"15 · 3,6 = 54 km/h.",no:"Des m/s vers les km/h, on multiplie par 3,6."},
{q:"Une voiture roule à 72 km/h. Combien de m/s ?",ans:20,ok:"72 ÷ 3,6 = 20 m/s.",no:"Des km/h vers les m/s, on divise par 3,6."},null]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},







vitesse:{
predict:{q:"Une voiture fait l'aller à 60 km/h et le retour à 40 km/h (même route). Sa vitesse moyenne est…",choices:["50 km/h","moins de 50 km/h","plus de 50 km/h"],good:1,
why:"Elle roule plus longtemps à 40 km/h qu'à 60 km/h : la moyenne penche vers 40. Avec 120 km : 2 h + 3 h, donc 240 km en 5 h = 48 km/h."},
defis:["Un scooter parcourt 150 km en 2 h 30 min. Place son point d'arrivée sur le graphe.","Une voiture roule à 80 km/h (droite pointillée). Glisse le point sur sa droite jusqu'à 100 km.","Un train roule à 120 km/h pendant 45 min. Place son point d'arrivée."],
play:(()=>{
const X=(t)=>44+t*88,Y=(d)=>232-d*0.8,Ro=(d)=>26+d*1.4;
const tx=(x,y,s,a,c)=>`<text x="${x}" y="${y}" class="f-txt" text-anchor="${a||"middle"}" font-size="11"${c?` style="fill:${c}"`:""}>${s}</text>`;
const L=(x1,y1,x2,y2,c,w,da)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:""}/>`;
const hm=(t)=>Math.floor(t)+" h "+two(Math.round((t%1)*60))+" min";
const dr=(v,c,lab)=>{const t=Math.min(3,200/ v);return L(X(0),Y(0),X(t),Y(v*t),c,2,"6 4")+tx(X(t)-4,Y(v*t)-6,lab,"end",c);};
const G=[[2.5,150],[1.25,100],[0.75,90]];

const o={W:320,H:252,aria:"graphe distance-temps : point d'arrivée à glisser",
note:"Glisse le point d'arrivée (ou flèches du clavier : 15 min, 10 km). La route, en haut, suit.",
init:()=>({t:1,d:30}),
handles:(st)=>[{x:X(st.t),y:Y(st.d),label:"arrivée : "+hm(st.t)+", "+st.d+" km",role:"slider",color:"var(--margin)"}],
move:(st,k,p)=>{st.t=MANIP.snap((p.x-44)/ 88,0.25,0,3);st.d=MANIP.snap((232-p.y)/ 0.8,10,0,200);},
nudge:(st,k,dx,dy)=>{st.t=MANIP.clamp(st.t+dx/ 4,0,3);st.d=MANIP.clamp(st.d+10*dy,0,200);},
draw:(st,s)=>{
let g="";
for(let t=0;t<=3;t+=0.25)g+=L(X(t),Y(0),X(t),Y(200),"var(--line)",t%1?0.5:1)+(t%1?"":tx(X(t),246,t+" h"));
for(let d=20;d<=200;d+=20)g+=L(X(0),Y(d),X(3),Y(d),"var(--line)",d%40?0.5:1)+(d%40?"":tx(X(0)-5,Y(d)+4,d,"end"));
g+=L(X(0),Y(0),X(3),Y(0),"var(--ink)",1.3)+L(X(0),Y(0),X(0),Y(204),"var(--ink)",1.3)+tx(X(0)+5,Y(200)-4,"km","start");
if(s===0)g+=dr(40,"var(--warn)","bus : 40 km/h");
if(s===1)g+=dr(80,"var(--blue)","80 km/h");
g+=L(X(st.t),Y(0),X(st.t),Y(st.d),"var(--margin)",1,"3 3")+L(X(0),Y(st.d),X(st.t),Y(st.d),"var(--margin)",1,"3 3")+L(X(0),Y(0),X(st.t),Y(st.d),"var(--margin)",3);
return g+L(Ro(0),18,Ro(200),18,"var(--ink-soft)",6)+tx(Ro(0),38,"0")+tx(Ro(200),38,"200 km","end")+`<rect x="${Ro(st.d)-10}" y="5" width="20" height="11" rx="3" fill="var(--margin)"/>`;},
out:(st)=>`Arrivée : <b>${hm(st.t)}</b> = ${dec(st.t)} h · distance <b>${st.d} km</b>`,
hint:(st,s)=>{const[t,d]=G[s];
if(s===1)return st.d===80*st.t?"Tu es sur la droite des 80 km/h : continue jusqu'à 100 km.":"Reste sur la droite pointillée : à 80 km/h, 80 km en 1 h, 160 km en 2 h.";
return st.t===t?(s?"45 min = 0,75 h, c'est juste. En 1 h, 120 km : et en 0,75 h ?":"La durée est juste : monte jusqu'à 150 km.")
:st.d===d?(s?"90 km, oui ; mais en 45 min, soit 0,75 h (trois quarts d'heure).":"150 km, oui. 2 h 30 min = 2,5 h : au milieu, entre 2 h et 3 h.")
:s?"45 min = 0,75 h ; la distance : d = v · t.":"La durée en abscisse (2 h 30 min), la distance en ordonnée (150 km).";},
goal:[
(st)=>(st.t===2.5&&st.d===150?"Sa droite est plus raide que celle du bus : il va plus vite. Sur un graphe distance-temps, la vitesse est la pente.":""),
(st)=>(st.t===1.25&&st.d===100?"t = d ÷ v = 100 ÷ 80 = 1,25 h = 1 h 15 min : la durée se lit sous le point.":""),
(st)=>(st.t===0.75&&st.d===90?"d = v · t = 120 · 0,75 = 90 km. La droite du train est la plus raide : c'est le plus rapide.":"")],
ask:[{q:"Quelle est la vitesse du scooter, en km/h ?",ans:60,ok:"v = d ÷ t = 150 ÷ 2,5 = 60 km/h : en 1 h, sa droite monte de 60 km.",no:"Divise la distance par la durée en heures : 2 h 30 min = 2,5 h."},
{q:"À 80 km/h, combien de minutes faut-il pour 140 km ?",ans:105,ok:"t = 140 ÷ 80 = 1,75 h = 1 h 45 min = 105 min.",no:"t = d ÷ v donne des heures ; puis 0,75 h = 45 min."},
{q:"À 120 km/h, combien de km en 1 h 15 min ?",ans:150,ok:"1 h 15 min = 1,25 h ; d = 120 · 1,25 = 150 km.",no:"Écris d'abord la durée en heures (15 min = 0,25 h), puis d = v · t."}]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},


gquot:{

retiens:{regle:"Masse volumique : \\(\\rho = \\frac{m}{V}\\), donc \\(m = \\rho \\cdot V\\) et \\(V = \\frac{m}{\\rho}\\). Avant de calculer, on met les unités d'accord (g et cm³).",exemple:["Or : \\(19{,}3\\ \\text{g/cm}^3\\). 6 cm³ pèsent \\(19{,}3 \\cdot 6 = 115{,}8\\ \\text{g}\\).","Glace : \\(0{,}92\\ \\text{g/cm}^3\\). Un glaçon de 46 g : \\(V = 46 : 0{,}92 = 50\\ \\text{cm}^3\\)."]},
predict:{q:"Qu'est-ce qui pèse le plus : 1 kg de plomb ou 1 kg de plumes ?",choices:["Le plomb","Les plumes","C'est pareil"],good:2,
why:"Les deux pèsent 1 kg ! Les plumes prennent beaucoup plus de place : leur masse volumique est bien plus petite."},
defis:["Fabrique un bloc d'or de plus de 100 g avec le moins de cm³ possible.","Avec de l'aluminium, approche au mieux la masse d'un seul cm³ d'or (19,3 g).","Un glaçon pèse 46 g : trouve son volume."],
play(box,onWin){
const MAT=[["or",19.3],["fer",7.9],["aluminium",2.7],["glace",0.92],["bois",0.6]];
let mi=0,V=3,step=0;
const draw=()=>{
const[nom,rho]=MAT[mi],m=+(rho*V).toFixed(2),c=10,cols=12,sz=22;
let g="";
for(let i=0;i<Math.min(V,60);i++){const r=Math.floor(i/ cols),q=i%cols;g+='<rect x="'+(12+q*(sz+3))+'" y="'+(6+r*(sz+3))+'" width="'+sz+'" height="'+sz+'" rx="3" class="f-fill" opacity="'+Math.min(1,0.25+rho/ 20).toFixed(2)+'"/>';}
const H=12+Math.ceil(Math.min(V,60)/ cols)*(sz+3);
box.innerHTML=`<div class="seg act-mat">${MAT.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===mi}">${x[0]}</button>`).join("")}</div>
            <div class="small muted">1 cm³ ${nom==="or"?"d'":"de "}${nom} pèse ${dec(rho)} g · chaque carré = 1 cm³</div>
            <svg class="fig" viewBox="0 0 ${svgW} ${H}" role="img" aria-label="${V} centimètres cubes">${g}</svg>
            ${actStepper("Volume (cm³)",V,"V")}
            <div class="act-out">m = ρ · V = ${dec(rho)} · ${V} = <b>${dec(m)} g</b></div>`;
box.querySelectorAll(".act-mat button").forEach((b)=>(b.onclick=()=>{mi=+b.dataset.i;draw();check();}));
actBindStepper(box,"V",()=>V,(x)=>{V=x;draw();check();},1,60);
};
const check=()=>{
const[nom,rho]=MAT[mi],m=rho*V;
if(step===0&&nom==="or"&&V===6){onWin(0,"5 cm³ d'or pèsent 96,5 g, 6 cm³ pèsent 115,8 g : il faut 6 cm³.");step=1;}
else if(step===0&&nom==="or"&&V>6)$hint(box,"Plus de 100 g, oui… mais avec moins de cm³ ?");
else if(step===1&&nom==="aluminium"&&V===7){onWin(1,"7 cm³ d'aluminium pèsent 18,9 g : il faut environ 7 fois plus d'aluminium que d'or pour la même masse.");step=2;}
else if(step===2&&nom==="glace"&&Math.abs(m-46)<1e-9){onWin(2,"V = m ÷ ρ = 46 ÷ 0,92 = 50 cm³.");step=3;}
};
draw();
},
},
});


})();




(function(){
const R2={
litelab:["Écrire une expression littérale","Une lettre remplace un nombre qu'on ne connaît pas, ou n'importe quel nombre.",
"Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » commence par « le triple de » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » commence par « la somme » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\). Avec \\(n\\) entier : \\(2n\\) est pair, \\(2n + 1\\) est impair, \\(n\\) et \\(n + 1\\) sont consécutifs.",
["Le double de \\(x\\), diminué de 7 : \\(2x - 7\\).","Le carré de la somme de \\(a\\) et \\(b\\) : \\((a + b)^2\\).","Périmètre d'un rectangle \\(x\\) sur \\(x + 3\\) : \\(2x + 2(x + 3) = 4x + 6\\)."],
"Sans parenthèses, la multiplication passe avant l'addition : \\(3x + 5\\) n'est pas \\(3(x + 5)\\)."],
valnum:["Calculer la valeur d'une expression","Remplacer une lettre par un nombre, c'est substituer.",
"On remplace chaque lettre par sa valeur, entre parenthèses si elle est négative. Puis on respecte les priorités : puissances, puis multiplications et divisions, puis additions et soustractions.",
["\\(3x^2 - 2x\\) pour \\(x = -2\\) : \\(3 \\cdot (-2)^2 - 2 \\cdot (-2) = 12 + 4 = 16\\).","\\(a^2 - 3ab\\) pour \\(a = -1\\), \\(b = 2\\) : \\(1 + 6 = 7\\)."],
"\\((-2)^2 = 4\\), mais \\(-2^2 = -4\\) : sans parenthèses, le carré ne porte que sur 2."],
reduire:["Réduire une expression","Réduire, c'est regrouper les termes semblables.",
"Deux termes sont semblables s'ils ont exactement la même partie littérale (mêmes lettres, mêmes exposants). On additionne leurs coefficients. On ordonne ensuite du plus grand exposant au plus petit.",
["\\(5x + 3 - 2x + 7 = 3x + 10\\).","\\(3x^2 - 5x + 2x^2 + 7x = 5x^2 + 2x\\).","\\(2xy + 3x - xy = xy + 3x\\)."],
"\\(x\\) et \\(x^2\\) ne sont pas semblables : \\(3x + 2x^2\\) ne se réduit pas, et \\(x^2 + x^2 = 2x^2\\) (pas \\(x^4\\))."],
monomes:["Multiplier des monômes","Un monôme est un produit d'un nombre (le coefficient) et de lettres.",
"Pour multiplier des monômes, on multiplie les coefficients entre eux, puis les lettres entre elles : pour une même lettre, on additionne les exposants. Une lettre sans exposant a l'exposant 1. Pour une puissance, chaque facteur est élevé à cette puissance.",
["\\(3x \\cdot 4x = 12x^2\\).","\\(2x^3 \\cdot 5x^2 = 10x^5\\).","\\((-3x^2)^2 = 9x^4\\)."],
"On additionne les exposants quand on multiplie : \\(x^2 \\cdot x^3 = x^5\\), pas \\(x^6\\)."],
parenth:["Supprimer des parenthèses","Le signe devant une parenthèse décide de ce qui arrive aux termes à l'intérieur.",
"Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe. Avec des crochets, on commence par l'intérieur.",
["\\(x + (3 - 2x) = x + 3 - 2x = -x + 3\\).","\\(x - (3 - 2x) = x - 3 + 2x = 3x - 3\\).","\\(-(4x - 7 + y) = -4x + 7 - y\\)."],
"Le « − » change le signe de <b>tous</b> les termes, pas seulement du premier."],
distrib:["Développer","Développer, c'est transformer un produit en somme.",
"Simple distributivité : \\(k(a + b) = ka + kb\\). Double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la deuxième, \\((a + b)(c + d) = ac + ad + bc + bd\\). On réduit ensuite.",
["\\(3(2x - 5) = 6x - 15\\).","\\((x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10\\).","\\(2x(4x^2 + x - 3) = 8x^3 + 2x^2 - 6x\\)."],
"Dans \\((x + 2)(x - 5)\\), il y a 4 produits : n'oublie pas les produits « croisés »."],
idrem:["Identités remarquables","Trois produits reviennent si souvent qu'on les connaît par cœur.",
"\\((a + b)^2 = a^2 + 2ab + b^2\\). \\((a - b)^2 = a^2 - 2ab + b^2\\). \\((a + b)(a - b) = a^2 - b^2\\). Le terme du milieu, \\(2ab\\), s'appelle le double produit.",
["\\((x + 3)^2 = x^2 + 6x + 9\\).","\\((2x - 5)^2 = 4x^2 - 20x + 25\\).","\\((x + 4)(x - 4) = x^2 - 16\\)."],
"\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque le double produit \\(6x\\)."],
factor:["Factoriser","Factoriser, c'est transformer une somme en produit : le contraire de développer.",
"Mise en évidence : on cherche le facteur commun (nombre, lettre ou parenthèse) et on l'écrit devant, \\(ka + kb = k(a + b)\\). Sinon, on reconnaît une identité : \\(a^2 - b^2 = (a - b)(a + b)\\), \\(a^2 + 2ab + b^2 = (a + b)^2\\). Factoriser au maximum : on continue tant qu'un facteur se factorise encore. On vérifie toujours en développant.",
["\\(6x + 9 = 3(2x + 3)\\).","\\(x^2 - 25 = (x - 5)(x + 5)\\).","\\(2x^2 - 8 = 2(x^2 - 4) = 2(x - 2)(x + 2)\\)."],
"Dans \\(3x(2x + 1) - (2x + 1)\\), le deuxième terme vaut \\(-1 \\cdot (2x + 1)\\) : il reste \\(-1\\), donc \\((2x + 1)(3x - 1)\\)."],
};
for(const[id,v]of Object.entries(R2))LESSONS[id]=L_(...v);

const SUP="⁰¹²³⁴⁵⁶⁷⁸⁹",sup=(n)=>String(n).split("").map((d)=>SUP[+d]).join("");
const nb=(v)=>String(+(+v).toFixed(3)).replace(".",",").replace("-","−");
const term=(c,l,first)=>{const s=c<0?(first?"−":" − "):first?"":" + ";const a=Math.abs(c);return s+(l?(a===1?"":a)+l:a);};
const g11=()=>typeof state!=="undefined"&&!!state&&!!state.profile&&+state.profile.grade>=11;
const poly=(ts)=>{const f=ts.filter(([c])=>c!==0);return f.length?f.map(([c,l],i)=>term(c,l,i===0)).join(""):"0";};

Object.assign(ACTIVE,{

litelab:{

retiens:()=>{const r={regle:"Le début de la phrase donne l'opération qu'on fait en dernier, donc la forme de l'expression. « Le triple de la somme de x et 5 » : on fait d'abord la somme, puis on la triple, c'est \\(3(x + 5)\\). « La somme du triple de x et de 5 » : on triple d'abord x, puis on ajoute 5, c'est \\(3x + 5\\).",exemple:["Machine A « × 3, puis + 5 » : \\(3x + 5\\) ; 5 donne 20.","Machine B « + 5, puis × 3 » : \\(3(x + 5) = 3x + 15\\) ; 5 donne 30.","Toujours \\(B - A = 3x + 15 - (3x + 5) = 10\\)."]};if(g11())r.exemple=r.exemple.concat(["Rectangle de largeur \\(x\\) et de longueur \\(x + 3\\) : aire \\(x(x + 3) = x^2 + 3x\\), périmètre \\(2x + 2(x + 3) = 4x + 6\\).","Les deux entiers qui précèdent \\(n\\) : \\(n - 1\\) et \\(n - 2\\) ; \\((n - 1)(n - 2) = n^2 - 3n + 2\\).","Trois courses à \\(2k + 5\\) CHF : \\(3(2k + 5) = 6k + 15\\), chaque course a sa prise en charge."]);return r;},

get plus(){return g11()?[{d:"Un rectangle a une largeur \\(x\\) et une longueur \\(x + 3\\). Son aire développée s'écrit \\(x^2 + kx\\). Tape \\(k\\).",ans:3,ok:"Aire = largeur · longueur = x(x + 3) = x² + 3x : toute la longueur x + 3 est multipliée par x.",no:"Aire = largeur · longueur : x · (x + 3), avec des parenthèses."},

{d:"Soit \\(n\\) un entier. Le produit des deux entiers qui précèdent \\(n\\) se développe en \\(n^2 - 3n + c\\). Tape \\(c\\).",ans:2,ok:"Les deux entiers avant n : n − 1 et n − 2. (n − 1)(n − 2) = n² − 2n − n + 2 = n² − 3n + 2.",no:"Les deux entiers qui précèdent n s'écrivent n − 1 et n − 2 : développe leur produit (quatre produits)."},
{d:"Une course de taxi coûte \\(2k + 5\\) CHF pour \\(k\\) km. Trois courses identiques coûtent \\(6k + b\\) CHF. Tape \\(b\\).",ans:15,ok:"3(2k + 5) = 6k + 15 : chaque course a sa prise en charge de 5 CHF.",no:"Multiplie TOUTE la course par 3 : 3(2k + 5)."}]:undefined;},
predict:{q:"« Le triple de la somme de x et 5 » s'écrit…",choices:["3x + 5","3(x + 5)"],good:1,why:"La phrase commence par « le triple de… » : c'est l'opération qu'on fait en dernier. On calcule d'abord la somme x + 5, puis on la triple. Il faut des parenthèses."},
defis:["Voici la machine A : « × 3, puis + 5 ». Trouve le nombre qui donne 20.","Voici la machine B : « + 5, puis × 3 ». Trouve le nombre qui donne 30.","Compare les deux machines : essaie trois nombres. Que vaut toujours B − A ?"],
play(box,onWin){
let n=2,step=0;const seen=new Set();

const draw=()=>{
const A=3*n+5,B=3*(n+5);
const mA=`<div class="act-out"><b>Machine A</b> <span class="small muted">(× 3, puis + 5)</span><br>3 · ${nb(n)} + 5 = <b>${nb(A)}</b></div>`;
const mB=`<div class="act-out"><b>Machine B</b> <span class="small muted">(+ 5, puis × 3)</span><br>(${nb(n)} + 5) · 3 = <b>${nb(B)}</b></div>`;
const body=step===0?mA+'<div class="small muted">La machine A s\'écrit 3n + 5.</div>'
:step===1?mB+'<div class="small muted">Nouvelle machine : on ajoute 5 <b>d\'abord</b>. Elle s\'écrit 3(n + 5).</div>'
:mA+mB+`<div class="act-out">B − A = ${nb(B)} − ${nb(A)} = <b>${nb(B-A)}</b></div><div class="small muted">Essais : ${seen.size} sur 3</div>`;
box.innerHTML=actStepper("Nombre choisi",n,"n")+body;
actBindStepper(box,"n",()=>n,(v)=>{n=v;seen.add(v);draw();check();},-10,20);
};
const check=()=>{
if(step===0&&3*n+5===20){onWin(0,"n = 5 : 3 · 5 + 5 = 20.");step=1;seen.clear();draw();}
else if(step===1&&3*(n+5)===30){onWin(1,"n = 5 : (5 + 5) · 3 = 30. Même nombre de départ que pour A, mais pas le même résultat : l'ordre des opérations compte.");step=2;seen.clear();draw();}
else if(step===2&&seen.size>=3){onWin(2,"B − A vaut toujours 10 : 3(n + 5) − (3n + 5) = 3n + 15 − 3n − 5 = 10. Le calcul littéral le prouve pour tous les nombres.");step=3;}
};
draw();
},
},

valnum:{



retiens:()=>({exemple:g11()?["\\(2x^2 - 3x\\) pour \\(x = 3\\) : \\(2 \\cdot 9 - 9 = 9\\).","Pour \\(x = -2\\) : \\(2 \\cdot (-2)^2 - 3 \\cdot (-2) = 8 + 6 = 14\\).","Pour \\(x = -\\frac{2}{3}\\) : \\(x^2 = \\frac{4}{9}\\) (le carré d'un nombre négatif est positif).","Deux lettres : \\(a^2 - 3ab\\) pour \\(a = -1\\) et \\(b = 2\\) : \\(1 + 6 = 7\\).","\\(ax + b\\) vaut 7 pour \\(x = 1\\) et 13 pour \\(x = 3\\) : \\(a = (13 - 7) \\div 2 = 3\\), puis \\(b = 7 - 3 = 4\\).","Formule à l'envers : \\(\\left(\\frac{v}{10}\\right)^2 = 49\\) donne \\(\\frac{v}{10} = 7\\), donc \\(v = 70\\)."]:["\\(2x^2 - 3x\\) pour \\(x = 3\\) : \\(2 \\cdot 9 - 9 = 9\\).","Pour \\(x = -2\\) : \\(2 \\cdot (-2)^2 - 3 \\cdot (-2) = 8 + 6 = 14\\).","Pour \\(x = 1{,}5\\) : \\(2 \\cdot 2{,}25 - 4{,}5 = 0\\)."]}),
get plus(){return g11()?[{d:"Pour \\(x = -\\frac{2}{3}\\), tape la valeur de \\(x^2\\) (fraction acceptée).",ans:4/ 9,ok:"(−2/3)² = (−2/3) · (−2/3) = 4/9 : positif.",no:"Multiplie la fraction par elle-même : numérateurs entre eux, dénominateurs entre eux."},
{d:"Calcule \\(a^2 - 3ab\\) pour \\(a = -1\\) et \\(b = 2\\).",ans:7,ok:"(−1)² − 3 · (−1) · 2 = 1 + 6 = 7.",no:"Remplace chaque lettre par sa valeur entre parenthèses : (−1)² − 3 · (−1) · 2."},

{d:"Une expression \\(ax + b\\) vaut 7 pour \\(x = 1\\) et 13 pour \\(x = 3\\). Tape \\(a\\).",ans:3,ok:"x augmente de 2 et la valeur de 13 − 7 = 6 : a = 6 ÷ 2 = 3 (et b = 7 − 3 = 4).",no:"De combien x augmente-t-il ? Et la valeur ? Divise l'un par l'autre."},
{d:"Distance de freinage : \\(d = \\left(\\frac{v}{10}\\right)^2\\) (\\(d\\) en m, \\(v\\) en km/h). Pour \\(d = 49\\) m, tape \\(v\\).",ans:70,ok:"(v ÷ 10)² = 49, donc v ÷ 10 = 7 et v = 70 km/h.",no:"Quel nombre positif a pour carré 49 ? C'est v ÷ 10."}]:undefined;},
predict:{q:"Combien vaut x² pour x = −3 ?",choices:["−9","9","−6"],good:1,why:"(−3)² = (−3) · (−3) = 9 : le carré d'un nombre négatif est positif."},
defis:["Trouve un nombre x qui donne 9 pour 2x² − 3x.","Trouve un nombre négatif x qui donne 14.","Trouve un nombre x non nul qui donne 0."],
play(box,onWin){
let k=2,step=0;const x=()=>k/ 2;
const draw=()=>{
const v=2*x()*x()-3*x();
box.innerHTML=actStepper("x",nb(x()),"x")+`<div class="act-out">2 · (${nb(x())})² − 3 · (${nb(x())}) = 2 · ${nb(x()*x())} ${-3*x()<0?"−":"+"} ${nb(Math.abs(3*x()))} = <b>${nb(v)}</b></div>`;
box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{k=Math.max(-8,Math.min(8,k+ +b.dataset.d));draw();check();}));
$hint(box,"Chaque clic change x de 0,5.");
};
const check=()=>{
const v=2*x()*x()-3*x();
if(step===0&&v===9){onWin(0,"x = "+nb(x())+" : 2 · "+nb(x()*x())+" − "+nb(3*x()).replace("−","(−")+(x()<0?")":"")+" = 9.");step=1;}
else if(step===1&&v===14&&x()<0){onWin(1,"x = −2 : 2 · 4 + 6 = 14. Le carré de −2 est positif, et −3 · (−2) = +6.");step=2;}
else if(step===2&&v===0&&x()!==0){onWin(2,"x = 1,5 : 2 · 2,25 − 4,5 = 0.");step=3;}
};
draw();
},
},



monomes:{

retiens:{regle:"Pour multiplier des puissances d'une même lettre, on additionne les exposants : \\(x^m \\cdot x^n = x^{m + n}\\), car on compte les facteurs \\(x\\).",exemple:["\\(x^2 \\cdot x^3 = (x \\cdot x) \\cdot (x \\cdot x \\cdot x) = x^5\\).","\\(x^3 \\cdot x^4 = x^7\\).","\\(x^4 \\cdot x^4 = x^8\\)."]},
predict:{q:"x² · x³ = ?",choices:["x⁶","x⁵","2x⁵"],good:1,why:"x² · x³ = (x · x) · (x · x · x) : cinq facteurs x, donc x⁵. On additionne les exposants."},
defis:["Obtiens x⁷ avec xᵐ · xⁿ, où m = 3.","Obtiens x⁵ avec m = n + 1.","Obtiens x⁸ avec m = n."],
play:(()=>{
const X0=40,U=34,YR=[32,94];
const o={W:320,H:122,aria:"deux rangées de facteurs x",
note:"Tire le bout de chaque rangée (ou flèches du clavier) : chaque case est un facteur x.",
init:()=>({m:2,n:2}),
handles:(st)=>[st.m,st.n].map((v,k)=>({x:X0+v*U+6,y:YR[k],label:(k?"n = ":"m = ")+v,role:"slider",svg:'<rect x="-5" y="-20" width="10" height="40" rx="5" fill="var(--margin)" stroke="var(--paper)" stroke-width="2"/>',hit:{x:-26,y:-28,w:52,h:56}})),
move:(st,k,p)=>{st[k?"n":"m"]=MANIP.clamp(Math.round((p.x-6-X0)/ U),1,8);},
nudge:(st,k,dx,dy)=>{const c=k?"n":"m";st[c]=MANIP.clamp(st[c]+dx+dy,1,8);},
draw:(st)=>{let g="";[st.m,st.n].forEach((v,k)=>{const y=YR[k];g+=`<text x="${X0-6}" y="${y+6}" text-anchor="end" class="f-txt" font-size="16" font-weight="700">x${sup(v)}</text>`;
for(let i=0;i<v;i++)g+=`<rect x="${X0+i*U+2}" y="${y-15}" width="${U-4}" height="30" rx="5" fill="var(--blue-soft)" stroke="var(--blue)"/><text x="${X0+i*U+U/ 2}" y="${y+5}" text-anchor="middle" class="f-txt" font-size="15" font-weight="700">x</text>`;});
return g;},
out:(st)=>`x${sup(st.m)} · x${sup(st.n)} = x${sup(st.m+st.n)} &nbsp;(${st.m} + ${st.n} = ${st.m+st.n} facteurs x)`,
hint:(st,s)=>(s===0?(st.m!==3?"m = 3 : la première rangée a 3 facteurs x.":"Il faut 7 facteurs x en tout."):s===1?(st.m+st.n===5?"5 facteurs, oui ; mais m = n + 1 : une case de plus en haut.":"Il faut 5 facteurs x en tout."):st.m+st.n===8?"8 facteurs, oui ; mais m = n : deux rangées égales.":"Il faut 8 facteurs x en tout."),
goal:[(st)=>(st.m===3&&st.n===4?"x³ · x⁴ = x⁷ : 3 + 4 = 7 facteurs x.":""),(st)=>(st.m===3&&st.n===2?"x³ · x² = x⁵.":""),(st)=>(st.m===4&&st.n===4?"x⁴ · x⁴ = x⁸, c'est aussi (x⁴)².":"")],
ask:[{q:"x² · x⁶ = xᵏ. Tape k.",ans:8,ok:"2 + 6 = 8 facteurs x : x⁸.",no:"Compte les facteurs x : 2 dans x², 6 dans x⁶."},null,
{q:"x⁵ · x = xᵏ. Tape k.",ans:6,ok:"x, c'est x¹ : 5 + 1 = 6, donc x⁶.",no:"x tout seul est un facteur x : x = x¹."}]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},

parenth:{

retiens:()=>({regle:"Précédée de « + », une parenthèse disparaît sans rien changer. Précédée de « − », elle disparaît et chaque terme à l'intérieur change de signe.",exemple:["\\(7 - (2x - 5 + y) = 7 - 2x + 5 - y\\).","\\(4x + (3 - x) = 4x + 3 - x = 3x + 3\\).","\\(-(-a + 2b - 6) = a - 2b + 6\\)."].concat(g11()?["De l'intérieur vers l'extérieur : \\(x - (x - (x - 7))\\) \\(= x - (x - x + 7) = x - 7\\).","Parenthèse à trouver : \\(5x - (\\ldots) = 2x + 3\\), donc \\((\\ldots) = 5x - (2x + 3) = 3x - 3\\)."]:[])}),

get plus(){return g11()?[{d:"Simplifie \\(x - (x - (x - 7))\\) en commençant par l'intérieur. Le résultat s'écrit \\(x + c\\) : tape \\(c\\).",ans:-7,ok:"x − (x − 7) = x − x + 7 = 7, puis x − 7 : de l'intérieur vers l'extérieur.",no:"Simplifie d'abord x − (x − 7) : le « − » change les deux signes."},
{d:"\\(5x - (\\ldots) = 2x + 3\\) pour tout \\(x\\). La parenthèse s'écrit \\(3x + b\\) : tape \\(b\\).",ans:-3,ok:"La parenthèse vaut 5x − (2x + 3) = 3x − 3. Contrôle : 5x − (3x − 3) = 2x + 3.",no:"La parenthèse, c'est ce qu'on enlève à 5x pour obtenir 2x + 3 : calcule 5x − (2x + 3)."}]:undefined;},
predict:{q:"x − (3 − 2x) = ?",choices:["x − 3 − 2x","x − 3 + 2x"],good:1,why:"Le « − » devant la parenthèse change le signe de chaque terme : −(3 − 2x) = −3 + 2x."},
defis:["Enlève la parenthèse de 7 − (2x − 5 + y) : touche les termes dont le signe change.","Même chose avec 4x + (3 − x).","Et avec −(−a + 2b − 6)."],
play(box,onWin){
const E=[{head:"7 − (",terms:[2,-5,1],lit:["x","","y"],minus:true},{head:"4x + (",terms:[3,-1],lit:["","x"],minus:false},{head:"−(",terms:[-1,2,-6],lit:["a","b",""],minus:true}];
let step=0,flip=[];
const draw=()=>{
if(step>=E.length)return;
const e=E[step];if(flip.length!==e.terms.length)flip=e.terms.map(()=>false);
const shown=e.terms.map((c,i)=>(flip[i]?-c:c)),pre=e.head.replace(/[−+]\s*\($/,"").trim();
box.innerHTML=`<div class="act-out">${e.head}${poly(e.terms.map((c,i)=>[c,e.lit[i]]))})</div>
            <div class="small muted">Sans parenthèse : touche un terme pour changer son signe.</div>
            <div class="act-expr">${pre?`<span class="act-op">${pre}</span>`:""}${shown.map((c,i)=>`<button type="button" class="act-num" data-i="${i}">${term(c,e.lit[i],i===0&&!pre).trim()}</button>`).join("")}</div>
            <button type="button" class="btn-primary small" id="actok">C'est bon</button>`;
box.querySelectorAll(".act-num").forEach((b)=>(b.onclick=()=>{flip[+b.dataset.i]=!flip[+b.dataset.i];draw();}));
box.querySelector("#actok").onclick=check;
};
const check=()=>{
const e=E[step],ok=flip.every((f)=>f===e.minus);
if(ok){onWin(step,e.minus?"Précédée de « − », la parenthèse change le signe de <b>tous</b> les termes.":"Précédée de « + », rien ne change : on enlève simplement la parenthèse.");step++;flip=[];draw();}
else $hint(box,e.minus?"Un « − » devant la parenthèse change le signe de chaque terme : vérifie-les tous.":"Un « + » devant la parenthèse ne change aucun signe.");
};
draw();
},
},


});
})();





(function(){
const R2={
fracadd:["Additionner des fractions","On n'additionne que des parts de même taille : il faut un dénominateur commun.",
"On cherche le plus petit multiple commun des dénominateurs. On écrit chaque fraction avec ce dénominateur (en multipliant numérateur <b>et</b> dénominateur par le même nombre), on additionne les numérateurs, puis on simplifie. Un nombre entier s'écrit aussi comme une fraction : \\(2 = \\frac{6}{3}\\).",
["\\(\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}\\).","\\(\\frac{5}{6} - \\frac{3}{4} = \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12}\\).","\\(2 - \\frac{3}{5} = \\frac{10}{5} - \\frac{3}{5} = \\frac{7}{5}\\)."],
"On n'additionne jamais les dénominateurs : \\(\\frac{1}{4} + \\frac{1}{6}\\) n'est pas \\(\\frac{2}{10}\\)."],
fracmul:["Multiplier et diviser des fractions","Prendre une fraction d'une fraction, c'est multiplier.",
"On multiplie les numérateurs entre eux et les dénominateurs entre eux ; on simplifie avant si possible. Diviser par une fraction, c'est multiplier par son inverse : \\(\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}\\). Les fractions d’un nombre se calculent : \\(\\frac{3}{4}\\) de 28, c'est \\(28 : 4 \\cdot 3 = 21\\).",
["\\(\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}\\).","\\(\\frac{4}{9} \\cdot \\frac{15}{8} = \\frac{1 \\cdot 5}{3 \\cdot 2} = \\frac{5}{6}\\) (simplifié avant).","\\(\\frac{3}{4} : \\frac{3}{8} = \\frac{3}{4} \\cdot \\frac{8}{3} = 2\\) : il y a deux fois \\(\\frac{3}{8}\\) dans \\(\\frac{3}{4}\\)."],
"Pour multiplier, pas de dénominateur commun ; pour diviser, on inverse la <b>deuxième</b> fraction."],
fracconv:["Fraction, décimal, pourcentage","Un même nombre a plusieurs écritures.",
"Fraction → décimal : on divise le numérateur par le dénominateur. Décimal → fraction : sur 10, 100, 1000…, puis on simplifie. Pourcentage : « pour cent », donc sur 100. Un nombre périodique s'écrit aussi en fraction : avec \\(x = 0{,}\\overline{3}\\), \\(10x - x = 3\\), donc \\(x = \\frac{3}{9} = \\frac{1}{3}\\).",
["\\(\\frac{3}{8} = 3 : 8 = 0{,}375 = 37{,}5\\,\\%\\).","\\(0{,}35 = \\frac{35}{100} = \\frac{7}{20}\\).","\\(0{,}\\overline{27} = \\frac{27}{99} = \\frac{3}{11}\\) (période de 2 chiffres : sur 99)."],
"Deux baisses successives de 20 % ne font pas 40 % : la deuxième porte sur le prix déjà baissé (\\(0{,}8 \\cdot 0{,}8 = 0{,}64\\), soit 36 %)."],
puiss:["Puissances","\\(a^n\\) est un raccourci pour \\(n\\) facteurs \\(a\\).",
"Même base : \\(a^m \\cdot a^n = a^{m+n}\\), \\(\\frac{a^m}{a^n} = a^{m-n}\\), \\((a^m)^n = a^{m \\cdot n}\\). Exposant nul ou négatif : \\(a^0 = 1\\) et \\(a^{-n} = \\frac{1}{a^n}\\) (chaque marche vers le bas divise par \\(a\\)). Sans parenthèses, la puissance ne porte que sur le nombre : \\(-3^2 = -9\\), mais \\((-3)^2 = 9\\).",
["\\(2^3 \\cdot 2^4 = 2^7 = 128\\).","\\(\\frac{5^2}{5^5} = 5^{-3} = \\frac{1}{125}\\).","\\(2^5 \\cdot 5^5 = 10^5\\) : même exposant, on regroupe les bases."],
"Un exposant négatif ne rend pas le nombre négatif : \\(2^{-3} = \\frac{1}{8}\\), pas \\(-8\\)."],
sci:["Notation scientifique","Un nombre très grand ou très petit s'écrit \\(a \\cdot 10^n\\), avec \\(1 \\le a < 10\\).",
"On place la virgule après le premier chiffre non nul : c'est \\(a\\). L'exposant \\(n\\) compte de combien de rangs on a déplacé la virgule : positif pour un nombre plus grand que 10, négatif pour un nombre plus petit que 1. Pour comparer, on regarde d'abord l'exposant.",
["\\(4\\text{'}500\\text{'}000 = 4{,}5 \\cdot 10^6\\).","\\(0{,}00045 = 4{,}5 \\cdot 10^{-4}\\).","\\(34 \\cdot 10^5 = 3{,}4 \\cdot 10^1 \\cdot 10^5 = 3{,}4 \\cdot 10^6\\)."],
"\\(52 \\cdot 10^{-5}\\) n'est pas en notation scientifique : 52 n'est pas entre 1 et 10."],
scicalc:["Calculer en notation scientifique","On traite séparément les nombres devant et les puissances de 10.",
"Produit : on multiplie les nombres devant et on additionne les exposants. Quotient : on divise les nombres et on soustrait les exposants. À la fin, on remet le nombre devant entre 1 et 10, en corrigeant l'exposant.",
["\\((3 \\cdot 10^4) \\cdot (2 \\cdot 10^5) = 6 \\cdot 10^9\\).","\\((5 \\cdot 10^6) \\cdot (4 \\cdot 10^2) = 20 \\cdot 10^8 = 2 \\cdot 10^9\\).","\\(\\frac{4 \\cdot 10^3}{8 \\cdot 10^{-2}} = 0{,}5 \\cdot 10^5 = 5 \\cdot 10^4\\)."],
"Si le nombre devant grandit (20 au lieu de 2), l'exposant diminue d'autant, et inversement."],
pyth:["Théorème de Pythagore","Dans un triangle rectangle, le carré de l'hypoténuse vaut la somme des carrés des deux autres côtés.",
"L'hypoténuse est le plus grand côté, en face de l'angle droit. Pour la trouver : on additionne les carrés des cathètes, puis on prend la racine. Pour trouver une cathète : on soustrait les carrés. La réponse exacte s'écrit souvent \\(a\\sqrt{b}\\).",
["Cathètes 6 et 8 : \\(c^2 = 36 + 64 = 100\\), \\(c = 10\\).","Hypoténuse 13, cathète 5 : \\(b^2 = 169 - 25 = 144\\), \\(b = 12\\).","Cathètes 2 et 4 : \\(c = \\sqrt{20} = 2\\sqrt{5}\\)."],
"On additionne les carrés, pas les côtés : \\(6 + 8 = 14\\) n'est pas l'hypoténuse."],
pythfig:["Pythagore dans les figures","Le triangle rectangle est souvent caché.",
"Diagonale d'un rectangle : les deux côtés et la diagonale. Hauteur d'un triangle isocèle : elle coupe la base en son milieu. Grande diagonale d'un pavé : \\(d^2 = a^2 + b^2 + c^2\\). Pyramide : la hauteur, le demi-côté et l'apothème (ou la demi-diagonale et l'arête) forment un triangle rectangle.",
["Rectangle 9 × 12 : \\(d = \\sqrt{81 + 144} = 15\\).","Isocèle 10, 10, base 12 : \\(h = \\sqrt{100 - 36} = 8\\).","Pavé 2 × 3 × 6 : \\(d = \\sqrt{4 + 9 + 36} = 7\\)."],
"Dans le triangle isocèle, on prend la <b>demi</b>-base."],
pythrec:["La réciproque de Pythagore","Pythagore sert aussi à savoir si un triangle est rectangle.",
"On calcule le carré du plus grand côté et la somme des carrés des deux autres. S'ils sont égaux, le triangle est rectangle (réciproque) ; sinon, il ne l'est pas. C'est le principe de l'équerre des maçons : 3, 4, 5 (ou 60, 80, 100 cm).",
["5, 12, 13 : \\(25 + 144 = 169 = 13^2\\), rectangle.","5, 7, 9 : \\(25 + 49 = 74 \\neq 81\\), pas rectangle.","1,5 ; 2 ; 2,5 : \\(2{,}25 + 4 = 6{,}25\\), rectangle."],
"Une égalité « presque » vraie ne suffit pas : 10, 11, 15 donne 221 et 225, ce n'est pas égal."],
vol:["Volumes des prismes et cylindres","Volume = aire de la base × hauteur.",
"On empile des couches identiques à la base. Pavé : \\(a \\cdot b \\cdot c\\). Prisme : aire du triangle (ou du trapèze) de base × longueur. Cylindre : \\(\\pi r^2 h\\). Contenances : \\(1\\ \\text{L} = 1\\ \\text{dm}^3 = 1000\\ \\text{cm}^3\\), \\(1\\ \\text{cL} = 10\\ \\text{cm}^3\\).",
["Pavé 4 × 3 × 3 : 12 cubes par couche, 3 couches, \\(36\\ \\text{cm}^3\\).","Prisme de base triangulaire (base 6, hauteur 4), long de 10 : \\(12 \\cdot 10 = 120\\).","Cylindre \\(r = 3\\), \\(h = 5\\) : \\(45\\pi \\approx 141{,}4\\)."],
"\\(2\\pi r h\\) est l'aire latérale du cylindre, pas son volume."],
volcone:["Pyramide, cône, boule","Une pyramide vaut le tiers du prisme de même base et même hauteur.",
"Pyramide et cône : \\(V = \\frac{1}{3} \\cdot A_{\\text{base}} \\cdot h\\). Boule : \\(V = \\frac{4}{3}\\pi r^3\\). Sphère (la surface) : \\(A = 4\\pi r^2\\). Si toutes les longueurs sont multipliées par \\(k\\), le volume est multiplié par \\(k^3\\).",
["Pyramide base 6 × 6, hauteur 5 : \\(\\frac{36 \\cdot 5}{3} = 60\\).","Cône \\(r = 3\\), \\(h = 4\\) : \\(12\\pi\\).","Boule \\(r = 3\\) : \\(36\\pi\\)."],
"Avec un diamètre, on prend d'abord la moitié pour avoir le rayon."],
airepyr:["Aire d'une pyramide","Les faces latérales sont des triangles ; leur hauteur est l'apothème.",
"Pyramide régulière à base carrée de côté \\(c\\) et d'apothème \\(a\\) : aire latérale \\(4 \\cdot \\frac{c \\cdot a}{2} = 2ca\\) ; aire totale \\(c^2 + 2ca\\). L'apothème se calcule avec Pythagore : \\(a^2 = h^2 + \\left(\\frac{c}{2}\\right)^2\\).",
["\\(c = 6\\), \\(h = 4\\) : \\(a = 5\\), aire latérale \\(60\\).","\\(c = 10\\), \\(h = 12\\) : \\(a = 13\\), aire totale \\(100 + 260 = 360\\)."],
"La hauteur des faces est l'apothème, pas la hauteur de la pyramide."],
volcomp:["Solides composés","On découpe en solides simples.",
"On repère les solides (cube, pyramide, cylindre, cône, demi-boule), on calcule chaque volume avec ses propres dimensions, puis on additionne (ou on soustrait un trou). On garde \\(\\pi\\) en facteur jusqu'au bout.",
["Cube de 3 cm d'arête + pyramide de hauteur 3 : \\(27 + 9 = 36\\).","Silo : cylindre \\(r = 3\\), \\(h = 10\\) et demi-boule : \\(90\\pi + 18\\pi = 108\\pi\\).","Cube de 10 cm d'arête percé d'un trou \\(r = 2\\) : \\(1000 - 40\\pi\\)."],
"Dans une gélule, la partie cylindrique est plus courte que la gélule : on retire deux rayons."],
volmanq:["Retrouver une dimension","Une formule de volume est une équation.",
"On écrit la formule, on remplace ce qu'on connaît, puis on isole la dimension cherchée. Pour un cône ou une pyramide, n'oublie pas le facteur 3 ; pour un rayon, on termine par une racine (carrée ou cubique).",
["Cylindre \\(r = 3\\), \\(V = 36\\pi\\) : \\(9h = 36\\), \\(h = 4\\).","Cône \\(r = 3\\), \\(V = 18\\pi\\) : \\(\\frac{9h}{3} = 18\\), \\(h = 6\\).","Boule \\(V = 36\\pi\\) : \\(r^3 = 27\\), \\(r = 3\\)."],
"Convertis d'abord : 1 L = 1000 cm³."],
};
for(const[id,v]of Object.entries(R2))LESSONS[id]=L_(...v);


const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const fr=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n).replace("-","−"):String(n).replace("-","−")+"/"+d;};
const SUP={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};
const sup=(n)=>String(n).split("").map((c)=>SUP[c]||c).join("");
const ok=(good,low)=>(good?'<b class="act-ok">✓ égalité</b>':low?"trop petit":"trop grand");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;





const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.ask?null:o.start,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
const ctl=o.ask?(actAnswerHtml(o.label||"Ta réponse"))
:actStepper(o.label||"x",nb(x),"x");
box.innerHTML=fig+ctl+(o.note?`<div class="small muted">${o.note}</div>`:"");
if(o.ask){
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/\s/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(s,u,w)=>String(u/ w)));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,o.miss||(box.querySelector("svg.fig")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis les calculs affichés, puis recalcule."));};
actAnswerBind(box,go);
}else box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;if(o.ask)x=null;draw();return true;}return false;};
draw();
};

const pyrFig=(c,h,a)=>{
const A=[40,190],B=[210,190],C=[270,140],D=[100,140],O=[155,165],S=[155,40],Mx=[125,190];
const L=(p,q,cls,ex="")=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" class="${cls}" ${ex}/>`;
const T=(x,y,t,ex="")=>`<text x="${x}" y="${y}" class="f-txt" font-size="13" ${ex}>${t}</text>`;
let g=`<path d="M${A} L${B} L${C} L${D} Z" class="f-soft"/>`;
g+=L(A,D,"f-line",'stroke-dasharray="4 3"')+L(D,C,"f-line",'stroke-dasharray="4 3"')+L(S,D,"f-line",'stroke-dasharray="4 3"');
g+=L(A,B,"f-line")+L(B,C,"f-line")+L(S,A,"f-line")+L(S,B,"f-line")+L(S,C,"f-line");
g+=L(S,O,"f-line",'stroke-dasharray="5 3" style="stroke:var(--margin)" stroke-width="2"')+L(O,Mx,"f-line",'style="stroke:var(--margin)" stroke-width="2"')+L(S,Mx,"f-line",'style="stroke:var(--blue)" stroke-width="3"');
g+=`<path d="M${O[0]},${O[1]-9} L${O[0]-5},${O[1]-6} L${O[0]-5},${O[1]+3}" fill="none" class="f-line" stroke-width="1"/>`;
g+=T(161,128,"h = "+h,'style="fill:var(--margin)"')+T(146,186,c/ 2,'text-anchor="middle" font-size="12" style="fill:var(--margin)"')+T(133,120,"a = "+(a==null?"?":a),'text-anchor="end" style="fill:var(--blue)" font-weight="700"')+T(125,210,"côté "+c+" cm",'text-anchor="middle"');
return svg(300,220,g,"pyramide à base carrée : hauteur "+h+", demi-côté "+c/ 2+", apothème "+(a==null?"inconnu":a));
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-9?msg:"");

const bar=(a,b,n,y,cls)=>{const x0=20,w=280;let g=`<rect x="${x0}" y="${y}" width="${w}" height="18" class="f-soft" stroke="var(--ink)" stroke-width="1"/><rect x="${x0}" y="${y}" width="${(w*a)/ b}" height="18" class="${cls}"/>`;
if(n&&n<=60)for(let k=1;k<n;k++)g+=`<line x1="${x0+(w*k)/ n}" y1="${y}" x2="${x0+(w*k)/ n}" y2="${y+18}" class="f-line" stroke-width="0.6"/>`;
return g;};

Object.assign(ACTIVE,{
fracadd:{
predict:{q:"Combien font 1/3 + 1/4 ?",choices:["2/7","7/12","2/12"],good:1,why:"Un tiers et un quart ne sont pas des parts de même taille : on les découpe en douzièmes, 4/12 + 3/12 = 7/12. Additionner les dénominateurs donnerait 2/7, moins qu'un tiers seul !"},
defis:["Trouve le plus petit dénominateur commun de 1/4 et 1/6.","Même chose pour 2/3 et 3/5.","Et pour 3/8 et 5/12."],
play:hunt({ask:true,label:"Dénominateur commun",start:2,min:2,max:60,
show:(x,s)=>{const[a,b,c,d]=[[1,4,1,6],[2,3,3,5],[3,8,5,12]][s],okb=x%b===0,okd=x%d===0;
return svg(320,70,bar(a,b,okb?x:0,8,"f-fill")+bar(c,d,okd?x:0,40,"f-fill2"),"deux barres de fraction")+
`<div class="act-out">${a}/${b} ${okb?"= <b>"+(a*x)/ b+"/"+x+"</b>":": "+x+" n'est pas un multiple de "+b}<br>${c}/${d} ${okd?"= <b>"+(c*x)/ d+"/"+x+"</b>":": "+x+" n'est pas un multiple de "+d}${okb&&okd?"<br>Somme : "+((a*x)/ b+(c*x)/ d)+"/"+x+" = <b>"+fr((a*x)/ b+(c*x)/ d,x)+"</b>":""}</div>`;},
wins:[W(12,"12 : 3/12 + 2/12 = 5/12. 24 marcherait aussi, mais 12 est le plus petit."),W(15,"15 : 10/15 + 9/15 = 19/15."),W(24,"24 : 9/24 + 10/24 = 19/24. Inutile d'aller jusqu'à 8 · 12 = 96.")]}),
},
fracmul:{

plus:[{d:"Calcule \\(\\frac{3}{4} \\div \\frac{1}{8}\\) : combien de huitièmes dans trois quarts ?",ans:6,ok:"Diviser par 1/8, c'est multiplier par 8 (son inverse) : 3/4 · 8 = 24/4 = 6. Il y a 6 huitièmes dans 3/4.",no:"3/4 = 6/8 : compte les huitièmes."},
{d:"\\(\\frac{2}{3} \\div \\frac{4}{9} = \\frac{a}{2}\\). Tape \\(a\\).",ans:3,ok:"On multiplie par l'inverse 9/4 : 2/3 · 9/4 = 18/12 = 3/2.",no:"Multiplie 2/3 par l'inverse de 4/9, puis simplifie."}],

retiens:{regle:"On multiplie les numérateurs entre eux et les dénominateurs entre eux. Prendre une fraction d'une fraction, c'est multiplier : « de » veut dire « fois ». Diviser par une fraction, c'est multiplier par son inverse.",exemple:["Les \\(\\frac{2}{3}\\) de \\(\\frac{3}{4}\\) : \\(\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}\\).","La moitié de \\(\\frac{4}{5}\\) : \\(\\frac{1}{2} \\cdot \\frac{4}{5} = \\frac{4}{10} = \\frac{2}{5}\\).","Les \\(\\frac{3}{4}\\) de \\(\\frac{2}{5}\\) : \\(\\frac{6}{20} = \\frac{3}{10}\\).","\\(\\frac{3}{4} \\div \\frac{1}{8} = \\frac{3}{4} \\cdot \\frac{8}{1} = 6\\) ; \\(\\frac{2}{3} \\div \\frac{4}{9} = \\frac{2}{3} \\cdot \\frac{9}{4} = \\frac{3}{2}\\)."],piege:"Pour multiplier, pas de dénominateur commun : on multiplie en haut et en bas."},
predict:{q:"Les 3/4 de 2/5 d'une tablette de chocolat, c'est…",choices:["5/9 de la tablette","3/10 de la tablette","5/20 de la tablette"],good:1,why:"On prend 3 quarts d'une part de 2 cinquièmes : 3/4 · 2/5 = 6/20 = 3/10. « De » veut dire « fois »."},
defis:["Colorie les 2/3 de 3/4 du carré (règle les lignes).","Colorie la moitié de 4/5.","Colorie les 3/4 de 2/5."],
play:hunt({label:"Lignes coloriées",start:0,min:0,max:4,
show:(x,s)=>{const[a,b,c,e]=[[3,4,2,3],[4,5,1,2],[2,5,3,4]][s],r=Math.min(x,e),cw=240/ b,rh=120/ e;let g="";
for(let i=0;i<b;i++)for(let j=0;j<e;j++)g+=`<rect x="${40+i*cw}" y="${10+j*rh}" width="${cw}" height="${rh}" class="${i<a&&j<r?"f-fill":i<a?"f-fill2":"f-soft"}" stroke="var(--ink)" stroke-width="0.8"/>`;
return svg(320,140,g,"carré découpé")+`<div class="act-out">${r}/${e} de ${a}/${b} = ${r*a}/${e*b}${r?" = <b>"+fr(r*a,e*b)+"</b>":""} du carré<br><span class="small muted">colonnes coloriées : ${a}/${b} ; cases doublement coloriées : ${r*a} sur ${e*b}</span></div>`;},
wins:[W(2,"2/3 · 3/4 = 6/12 = 1/2 : numérateurs entre eux, dénominateurs entre eux."),W(1,"1/2 · 4/5 = 4/10 = 2/5."),W(3,"3/4 · 2/5 = 6/20 = 3/10.")]}),
},
fracconv:{
predict:{q:"3/4 s'écrit en nombre décimal…",choices:["0,34","0,75","3,4"],good:1,why:"3/4, c'est 3 ÷ 4 = 0,75, soit 75 %. La barre de fraction n'est pas une virgule."},
defis:["Trouve le pourcentage égal à 3/4.","Trouve le pourcentage égal à 1/5.","Trouve le pourcentage qui s'écrit 7/20."],
play:hunt({ask:true,label:"Pourcentage",start:50,min:0,max:100,step:5,
show:(x)=>{let g="";for(let k=0;k<100;k++)g+=`<rect x="${60+(k%10)*20}" y="${4+Math.floor(k/ 10)*13}" width="19" height="12" class="${k<x?"f-fill":"f-soft"}"/>`;
return svg(320,136,g,x+" cases sur 100")+`<div class="act-out">${x} % = ${x}/100 = <b>${fr(x,100)}</b> = ${nb(x/ 100)}</div>`;},
wins:[W(75,"75 % = 75/100 = 3/4 = 0,75."),W(20,"20 % = 20/100 = 1/5 = 0,2."),W(35,"35 % = 35/100 = 7/20 = 0,35 (on simplifie par 5).")]}),
},
puiss:{

retiens:{regle:"Chaque fois que l'exposant baisse de 1, on divise par \\(a\\). Ainsi \\(a^0 = 1\\) et \\(a^{-n} = \\frac{1}{a^n}\\). Même base : \\(a^m \\cdot a^n = a^{m + n}\\), \\(a^m \\div a^n = a^{m - n}\\) et \\((a^m)^n = a^{m \\cdot n}\\). Même exposant : \\(a^n \\cdot b^n = (a \\cdot b)^n\\).",exemple:["\\(2^3 = 8\\), \\(2^2 = 4\\), \\(2^1 = 2\\), \\(2^0 = 1\\)","\\(2^{-1} = \\frac{1}{2}\\), \\(2^{-3} = \\frac{1}{8}\\)","\\(2^5 \\cdot 2^3 = 2^8\\), \\(7^9 \\div 7^4 = 7^5\\), \\((5^3)^4 = 5^{12}\\)","\\(2^6 \\cdot 5^6 = (2 \\cdot 5)^6 = 10^6\\)"],piege:"\\(-3^2 = -9\\) : le carré ne porte que sur 3. Mais \\((-3)^2 = 9\\)."},

plus:[{d:"\\(2^5 \\cdot 2^3 = 2^n\\). Tape \\(n\\).",ans:8,ok:"5 facteurs 2, puis 3 autres : 8 facteurs. On garde la base et on additionne les exposants : 2⁸.",no:"Compte les facteurs 2 : 5, puis encore 3."},
{d:"\\(7^9 \\div 7^4 = 7^n\\). Tape \\(n\\).",ans:5,ok:"4 facteurs 7 se simplifient : il en reste 9 − 4 = 5. On soustrait les exposants : 7⁵.",no:"Diviser par 7⁴ enlève 4 facteurs 7."},
{d:"\\((5^3)^4 = 5^n\\). Tape \\(n\\).",ans:12,ok:"(5³)⁴ = 5³ · 5³ · 5³ · 5³ : 4 fois 3 facteurs, soit 5¹². On multiplie les exposants.",no:"C'est 5³ écrit 4 fois."},
{d:"\\(2^6 \\cdot 5^6 = 10^n\\). Tape \\(n\\).",ans:6,ok:"Même exposant : on regroupe les bases. 2⁶ · 5⁶ = (2 · 5)⁶ = 10⁶.",no:"Écris 2⁶ · 5⁶ comme six fois (2 · 5)."},
{d:"Calcule \\(-3^2\\).",ans:-9,ok:"Le carré ne porte que sur 3 : −3² = −(3 · 3) = −9. Avec des parenthèses, (−3)² = 9.",no:"Sans parenthèses, l'exposant ne s'applique pas au signe −."}],
predict:{q:"Que vaut 2⁻³ ?",choices:["−8","1/8","−6"],good:1,why:"Chaque fois que l'exposant baisse de 1, on divise par 2 : 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4, 2⁻³ = 1/8."},
defis:["Descends l'escalier jusqu'à 2⁰. Que vaut-il ?","Trouve l'exposant qui donne 1/2.","Trouve l'exposant qui donne 1/8."],
play:hunt({label:"Exposant",start:4,min:-4,max:6,
show:(x)=>{let rows="";for(let n=6;n>=-4;n--){const v=n>=0?String(2**n):"1/"+2**-n;rows+=`<div style="padding-left:${(6-n)*10}px;${n===x?"font-weight:700;color:var(--blue)":"opacity:.55"}">2${sup(n)} = ${v}${n>-4?' <span class="small muted">÷ 2 ↓</span>':""}</div>`;}
return`<div class="act-out" style="text-align:left">${rows}</div>`;},
wins:[W(0,"2⁰ = 1 : c'est 2¹ ÷ 2. Toute puissance d'exposant 0 vaut 1."),W(-1,"2⁻¹ = 1 ÷ 2 = 1/2 : un exposant négatif donne l'inverse."),W(-3,"2⁻³ = 1/2³ = 1/8 : positif, mais plus petit que 1.")]}),
},
sci:{

retiens:{regle:"On place la virgule après le premier chiffre non nul : c'est \\(a\\), entre 1 et 10. L'exposant \\(n\\) compte de combien de rangs on a déplacé la virgule : positif pour un nombre plus grand que 10, négatif pour un nombre plus petit que 1. Pour convertir, on multiplie par une puissance de 10 : \\(1\\ \\text{km} = 10^3\\ \\text{m}\\), \\(1\\ \\text{nm} = 10^{-9}\\ \\text{m}\\) ; pour des aires l'exposant double, pour des volumes il triple.",exemple:["\\(4\\text{'}500\\text{'}000 = 4{,}5 \\cdot 10^6\\).","\\(450 = 4{,}5 \\cdot 10^2\\).","\\(0{,}00052 = 5{,}2 \\cdot 10^{-4}\\).","\\(680\\ \\text{nm} = 680 \\cdot 10^{-9}\\ \\text{m} = 6{,}8 \\cdot 10^{-7}\\ \\text{m}\\).","\\(1\\ \\text{km}^2 = (10^3\\ \\text{m})^2 = 10^6\\ \\text{m}^2\\)."]},

plus:[{d:"\\(1\\ \\text{km} = 10^n\\ \\text{m}\\). Tape \\(n\\).",ans:3,ok:"1 km = 1000 m = 10³ m.",no:"Combien de mètres dans un kilomètre ? Compte les zéros."},
{d:"\\(1\\ \\text{km}^2 = 10^n\\ \\text{m}^2\\). Tape \\(n\\).",ans:6,ok:"Un carré de 1 km de côté : 10³ m · 10³ m = 10⁶ m². Pour une aire, l'exposant double.",no:"1 km² est un carré de 1000 m sur 1000 m."},
{d:"\\(680\\ \\text{nm} = 6{,}8 \\cdot 10^n\\ \\text{m}\\) (\\(1\\ \\text{nm} = 10^{-9}\\ \\text{m}\\)). Tape \\(n\\).",ans:-7,ok:"680 · 10⁻⁹ = 6,8 · 10² · 10⁻⁹ = 6,8 · 10⁻⁷ m.",no:"Écris d'abord 680 = 6,8 · 10², puis additionne les exposants."}],
predict:{q:"0,00052 en notation scientifique, c'est…",choices:["5,2 · 10⁴","5,2 · 10⁻⁴","52 · 10⁻⁵"],good:1,why:"La virgule recule de 4 rangs pour arriver à 5,2 : le nombre est plus petit que 1, l'exposant est négatif, −4. 52 · 10⁻⁵ est juste en valeur, mais 52 n'est pas entre 1 et 10."},
defis:["Écris 4'500'000 sous la forme 4,5 · 10ⁿ.","Écris 0,00045 sous la forme 4,5 · 10ⁿ.","Écris 450 sous la forme 4,5 · 10ⁿ."],
play:hunt({ask:true,label:"Exposant n",start:0,min:-8,max:9,
show:(x,s)=>{const t=[4500000,0.00045,450][s],v=4.5*10**x,txt=(y)=>(y>=1?String(Math.round(y)).replace(/\B(?=(\d{3})+(?!\d))/g,"'"):y.toFixed(12).replace(/0+$/,"")).replace(".",",");
return`<div class="act-out">4,5 · 10${sup(x)} = <b>${txt(v)}</b><br>cible : ${txt(t)} → ${ok(Math.abs(v-t)<1e-12*t,v<t)}</div>`;},
note:"Compte de combien de rangs la virgule se déplace.",
wins:[W(6,"4'500'000 = 4,5 · 10⁶ : la virgule avance de 6 rangs."),W(-4,"0,00045 = 4,5 · 10⁻⁴ : plus petit que 1, exposant négatif."),W(2,"450 = 4,5 · 10² : deux rangs.")]}),
},
scicalc:{

retiens:{regle:"Produit : on multiplie les nombres devant et on additionne les exposants. Quotient : on divise les nombres devant et on soustrait les exposants. À la fin, on remet le nombre devant entre 1 et 10, en corrigeant l'exposant.",exemple:["\\((3 \\cdot 10^4) \\cdot (2 \\cdot 10^5) = 6 \\cdot 10^9\\).","\\((5 \\cdot 10^6) \\cdot (4 \\cdot 10^2) = 20 \\cdot 10^8 = 2 \\cdot 10^9\\).","\\((4 \\cdot 10^3) \\div (8 \\cdot 10^{-2}) = 0{,}5 \\cdot 10^5 = 5 \\cdot 10^4\\)."]},
predict:{q:"(2 · 10³) · (4 · 10⁵) = ?",choices:["8 · 10⁸","8 · 10¹⁵","6 · 10⁸"],good:0,why:"On multiplie les nombres (2 · 4 = 8) et on additionne les exposants (3 + 5 = 8) : 10³ · 10⁵, c'est 3 + 5 facteurs 10."},
defis:["(3 · 10⁴) · (2 · 10⁵) = 6 · 10ⁿ : trouve n.","(4 · 10³) ÷ (8 · 10⁻²) = 5 · 10ⁿ : trouve n.","(5 · 10⁶) · (4 · 10²) = 2 · 10ⁿ : trouve n."],
play:hunt({ask:true,label:"n",start:5,min:-4,max:14,
show:(x,s)=>{const[lab,m,t]=[["(3 · 10⁴) · (2 · 10⁵)",6,6e9],["(4 · 10³) ÷ (8 · 10⁻²)",5,5e4],["(5 · 10⁶) · (4 · 10²)",2,2e9]][s],v=m*10**x;
return`<div class="act-out">${lab} = ${m} · 10${sup(x)} ? → ${ok(Math.abs(v-t)<1e-6*t,v<t)}</div>`;},
note:"Calcule d'abord avec les nombres, puis avec les exposants ; remets le nombre devant entre 1 et 10.",
wins:[W(9,"6 · 10⁹ : 3 · 2 = 6 et 4 + 5 = 9."),W(4,"4 ÷ 8 = 0,5 et 3 − (−2) = 5 : 0,5 · 10⁵ = 5 · 10⁴."),W(9,"5 · 4 = 20 et 6 + 2 = 8 : 20 · 10⁸ = 2 · 10⁹.")]}),
},
pyth:{
predict:{q:"Un triangle rectangle a des cathètes de 6 cm et 8 cm. Son hypoténuse mesure…",choices:["14 cm","10 cm","48 cm"],good:1,why:"6² + 8² = 36 + 64 = 100, et √100 = 10. On additionne les carrés, pas les côtés."},
defis:["Cathètes 6 et 8 : calcule l'hypoténuse.","Cathètes 5 et 12 : calcule l'hypoténuse.","Hypoténuse 15 et cathète 9 : calcule l'autre cathète."],
play:hunt({ask:true,label:"Longueur",start:7,min:1,max:20,
show:(x,s)=>{const[a,b,unk]=[[8,6,"c"],[12,5,"c"],[9,x,"b"]][s],k=11,A=[40,185],B=[40+a*k,185];
const C=[40,185-Math.min(unk==="b"?x:b,16)*k],hyp=unk==="c"?x:15,real=Math.hypot(B[0]-C[0],B[1]-C[1])/ k,ang=Math.atan2(B[1]-C[1],B[0]-C[0]),tip=[C[0]+Math.cos(ang)*hyp*k,C[1]+Math.sin(ang)*hyp*k];
const g=`<polyline points="${B.join(",")} ${A.join(",")} ${C.join(",")}" class="f-line" fill="none" stroke-width="2"/><rect x="40" y="173" width="12" height="12" class="f-line" fill="none"/><line x1="${C[0]}" y1="${C[1]}" x2="${tip[0].toFixed(1)}" y2="${tip[1].toFixed(1)}" class="f-accent" stroke-width="3"/>`;
const lhs=unk==="c"?a*a+b*b:81+x*x,rhs=hyp*hyp;
return svg(320,195,g,"triangle rectangle")+`<div class="act-out">${unk==="c"?a+"² + "+b+"² = "+lhs+" ; "+x+"² = "+rhs:"9² + "+x+"² = "+lhs+" ; 15² = 225"} → ${ok(lhs===rhs,unk==="c"?rhs<lhs:lhs<rhs)}</div>`;},
note:"Le trait coloré doit fermer exactement le triangle.",
wins:[W(10,"6² + 8² = 100 = 10² : l'hypoténuse mesure 10."),W(13,"5² + 12² = 169 = 13²."),W(12,"15² − 9² = 225 − 81 = 144 = 12² : pour une cathète, on soustrait.")]}),
},
pythfig:{



garde:[1,2],
retiens:{regle:"Diagonale d'un rectangle : les deux côtés et la diagonale forment un triangle rectangle. Hauteur d'un triangle isocèle : elle coupe la base en son milieu, et le côté est l'hypoténuse : \\(h^2 = \\text{côté}^2 - (\\text{demi-base})^2\\) (on soustrait). Grande diagonale d'un pavé : \\(d^2 = a^2 + b^2 + c^2\\).",exemple:["Rectangle 9 × 12 : \\(d = \\sqrt{81 + 144} = 15\\).","Isocèle 10, 10, base 12 : \\(h = \\sqrt{100 - 36} = 8\\).","Pavé 2 × 3 × 6 : \\(d = \\sqrt{4 + 9 + 36} = 7\\)."],piege:"Repère l'hypoténuse (en face de l'angle droit) : si on la cherche, on additionne les carrés ; si on la connaît, on soustrait."},
predict:{q:"Un rectangle mesure 6 cm sur 8 cm. Sa diagonale mesure…",choices:["14 cm","10 cm","48 cm"],good:1,why:"La diagonale coupe le rectangle en deux triangles rectangles : √(36 + 64) = √100 = 10. Ni 6 + 8 = 14, ni 6 · 8 = 48 (c'est l'aire du rectangle, pas une longueur)."},
defis:["Rectangle 9 × 12 : trouve la diagonale.","Triangle isocèle de côtés 10, 10 et de base 12 : trouve la hauteur.","Pavé 2 × 3 × 6 : trouve la grande diagonale."],
play:hunt({ask:true,label:"Longueur",start:5,min:1,max:20,
show:(x,s)=>{const L=[["Triangle (9 ; 12 ; diagonale) : 9² + 12² = 225",225,x*x,"diagonale² = "+x*x],["Triangle (demi-base 6 ; hauteur ; côté 10) : 6² + h² = "+(36+x*x),100,36+x*x,"côté² = 100"],["Pavé : 2² + 3² + 6² = 49",49,x*x,"diagonale² = "+x*x]][s];
return`<div class="act-out">${L[0]}<br>${L[3]} → ${ok(L[1]===L[2],L[2]<L[1])}</div>`;},
wins:[W(15,"√225 = 15."),W(8,"La hauteur coupe la base en deux : 10² − 6² = 64, h = 8."),W(7,"4 + 9 + 36 = 49 = 7² : d = 7.")]}),
},
pythrec:{



garde:[0],
plus:[{d:"Côtés 10, 11 et 15 : le triangle est-il rectangle ? Tape 1 pour oui, 0 pour non.",ans:0,ok:"10² + 11² = 100 + 121 = 221, et 15² = 225 : presque, mais pas égal, donc pas rectangle.",no:"Compare 15² à 10² + 11², exactement."},
{d:"Triangle \\(ABC\\) : \\(AB = 5\\), \\(BC = 5\\), \\(AC = \\sqrt{50}\\). Calcule \\(AB^2 + BC^2\\).",ans:50,ok:"25 + 25 = 50 = (√50)² : rectangle. L'angle droit est en B, en face du plus grand côté [AC].",no:"AB² = 25 et BC² = 25 : additionne-les, puis compare à AC² = (√50)² = 50."}],
retiens:{regle:"On calcule le carré du plus grand côté et la somme des carrés des deux autres. S'ils sont égaux, le triangle est rectangle (réciproque), et l'angle droit est en face du plus grand côté ; sinon, il ne l'est pas.",exemple:["6, 8, 10 : \\(36 + 64 = 100 = 10^2\\), rectangle.","\\(AB = 5\\), \\(BC = 5\\), \\(AC = \\sqrt{50}\\) : \\(25 + 25 = 50\\), rectangle en \\(B\\) (en face de \\([AC]\\)).","10, 11, 15 : \\(100 + 121 = 221 \\neq 225\\), pas rectangle."],piege:"Une égalité « presque » vraie ne suffit pas : 221 et 225, ce n'est pas égal."},
predict:{q:"Un triangle de côtés 5, 7 et 9 est-il rectangle ?",choices:["Oui","Non","On ne peut pas savoir"],good:1,why:"5² + 7² = 25 + 49 = 74, mais 9² = 81. Pas d'égalité : il n'est pas rectangle."},
defis:["Côtés 6, 8 et x (le plus grand) : trouve x pour que le triangle soit rectangle.","Côtés 7, x et 25 (25 le plus grand) : trouve x.","Côtés 20, 21 et x (le plus grand) : trouve x."],
play:hunt({ask:true,label:"x",start:10,min:1,max:40,
show:(x,s)=>{const[l,r,txt]=[[100,x*x,"6² + 8² = 100 ; x² = "+x*x],[49+x*x,625,"7² + x² = "+(49+x*x)+" ; 25² = 625"],[841,x*x,"20² + 21² = 841 ; x² = "+x*x]][s];
return`<div class="act-out">${txt} → ${l===r?'<b class="act-ok">égalité : rectangle</b>':"pas d'égalité : pas rectangle"}</div>`;},
wins:[W(10,"6, 8, 10 : rectangle (le double de 3, 4, 5)."),W(24,"7² + 24² = 625 = 25²."),W(29,"20² + 21² = 841 = 29².")]}),
},
vol:{
predict:{q:"Combien de cubes de 1 cm³ faut-il pour remplir un pavé de 4 cm × 3 cm × 2 cm ?",choices:["9","24","14"],good:1,why:"Une couche de 4 · 3 = 12 cubes, et 2 couches : 24 cm³. Volume = aire de la base × hauteur."},
defis:["Base 4 × 3 : combien de couches pour 36 cm³ ?","Base 5 × 2 : combien de couches pour 70 cm³ ?","Prisme de base triangulaire d'aire 6 cm² : quelle longueur pour 48 cm³ ?"],
play:hunt({ask:true,label:"Couches (hauteur en cm)",start:1,min:1,max:12,
show:(x,s)=>{const[base,lab,t]=[[12,"4 × 3",36],[10,"5 × 2",70],[6,"triangle de 6 cm²",48]][s];let g="";
for(let k=0;k<x;k++)g+=`<rect x="${60+k*3}" y="${118-k*9}" width="160" height="9" class="${k%2?"f-fill2":"f-fill"}" stroke="var(--ink)" stroke-width="0.6"/>`;
return svg(320,132,g,x+" couches")+`<div class="act-out">base ${lab} = ${base} cm² ; ${base} · ${x} = <b>${base*x} cm³</b> (cible ${t}) → ${ok(base*x===t,base*x<t)}</div>`;},
wins:[W(3,"12 · 3 = 36 cm³."),W(7,"10 · 7 = 70 cm³."),W(8,"6 · 8 = 48 cm³ : même règle pour un prisme, aire de la base × longueur.")]}),
},
volcone:{

retiens:{regle:"Pyramide et cône : \\(V = \\frac{1}{3} \\cdot A_{\\text{base}} \\cdot h\\) : il en faut 3 pour remplir le prisme (ou le cylindre) de même base et de même hauteur. Deux fois moins haut : deux fois moins de volume. Boule de rayon \\(r\\) : \\(V = \\frac{4}{3}\\pi r^3\\) ; aire de la sphère : \\(4\\pi r^2\\). Toutes les longueurs multipliées par \\(k\\) : le volume est multiplié par \\(k^3\\).",exemple:["Pyramide base 6 × 6, hauteur 5 : \\(\\frac{36 \\cdot 5}{3} = 60\\).","Cône \\(r = 3\\), \\(h = 4\\) : \\(\\frac{9\\pi \\cdot 4}{3} = 12\\pi\\).","Cônes deux fois moins hauts : 6 pour remplir le cylindre.","Boule de rayon 3 : \\(V = \\frac{4}{3}\\pi \\cdot 27 = 36\\pi\\).","Apothème 17, demi-côté 8 : hauteur \\(\\sqrt{17^2 - 8^2} = 15\\).","Aires × k², volumes × k³ ; rayon seul × 3 : volume × 9."],piege:"N'oublie pas le facteur \\(\\frac{1}{3}\\) (et \\(\\frac{4}{3}\\) pour la boule)."},


plus:[{d:"Une boule de rayon 3 cm a pour volume \\(V = \\frac{4}{3}\\pi r^3 = k\\pi\\ \\text{cm}^3\\). Tape \\(k\\).",ans:36,ok:"r³ = 27, et 4/3 · 27 = 36 : V = 36π cm³, environ 113 cm³.",no:"Calcule d'abord r³ = 3 · 3 · 3, puis multiplie par 4/3."},
{d:"Une pyramide à base carrée de côté 9 cm a une hauteur de 4 cm. Calcule son volume (en cm³).",ans:108,ok:"Base : 9 · 9 = 81 cm² ; V = ⅓ · 81 · 4 = 108 cm³.",no:"Aire de la base (un carré), puis ⅓ · base · hauteur."},
{d:"On multiplie toutes les longueurs d'un cône par 2. Par combien son volume est-il multiplié ?",ans:8,ok:"Le volume dépend de trois longueurs : 2 · 2 · 2 = 8. Longueurs × k : volume × k³ (et aire × k²).",no:"Pense à un cube d'arête 1 dont on double l'arête : combien de petits cubes d'arête 1 contient-il ?"},

{d:"On multiplie seulement le rayon d'un cône par 3. Par combien son volume est-il multiplié ?",ans:9,ok:"V = ⅓πr²h : r² est multiplié par 9.",no:"Le rayon est au carré dans la formule."}],
predict:{q:"Combien de pyramides (même base, même hauteur) faut-il pour remplir un prisme ?",choices:["2","3","4"],good:1,why:"Une pyramide vaut exactement le tiers du prisme de même base et même hauteur : V = ⅓ · base · hauteur."},
defis:["Combien de cônes (même base, même hauteur) pour remplir le cylindre ?","Combien de pyramides (même base, même hauteur) pour remplir le pavé ?","Des cônes de même base, mais deux fois moins hauts : combien pour le cylindre ?"],
play:hunt({ask:true,label:"Nombre de solides versés",start:1,min:1,max:8,
show:(x,s)=>{const d=s===2?6:3,pyr=s===1,H=100,hc=s===2?H/ 2:H,lvl=Math.min(x/ d,1)*H,over=x>d,y0=125;
let g=`<text x="70" y="14" class="f-txt" text-anchor="middle" font-size="12">1 ${pyr?"pyramide":"cône"}</text>`;
g+=pyr?`<polygon points="30,${y0} 110,${y0} 70,${y0-hc}" class="f-fill"/><polygon points="30,${y0} 110,${y0} 125,${y0-12} 70,${y0-hc}" class="f-shape2" fill-opacity=".35"/>`:`<ellipse cx="70" cy="${y0}" rx="40" ry="9" class="f-fill"/><polygon points="30,${y0} 110,${y0} 70,${y0-hc}" class="f-fill"/>`;
g+=`<text x="225" y="14" class="f-txt" text-anchor="middle" font-size="12">${pyr?"pavé":"cylindre"} (même base, hauteur ${s===2?"double":"égale"})</text>`;
g+=pyr?`<rect x="185" y="${y0-H}" width="80" height="${H}" class="f-soft" stroke="var(--ink)"/><rect x="185" y="${(y0-lvl).toFixed(1)}" width="80" height="${lvl.toFixed(1)}" class="f-fill" fill-opacity=".8"/>`
:`<rect x="185" y="${y0-H}" width="80" height="${H}" class="f-soft"/><rect x="185" y="${(y0-lvl).toFixed(1)}" width="80" height="${lvl.toFixed(1)}" class="f-fill" fill-opacity=".8"/><ellipse cx="225" cy="${y0-H}" rx="40" ry="8" class="f-shape2"/><path d="M185 ${y0-H} V${y0} A40 8 0 0 0 265 ${y0} V${y0-H}" class="f-line" fill="none"/>`;
for(let k=1;k<d;k++)g+=`<line x1="180" y1="${y0-(k*H)/ d}" x2="270" y2="${y0-(k*H)/ d}" class="f-line" stroke-dasharray="3 3" stroke-width=".6"/>`;
return svg(320,140,g,"solide versé dans le récipient")+`<div class="act-out">${x} ${pyr?"pyramide":"cône"}${x>1?"s":""} versé${x>1?"s":""} : ${fr(Math.min(x,99),d)} du ${pyr?"pavé":"cylindre"} → ${x===d?'<b class="act-ok">plein exactement</b>':over?"ça déborde":"pas encore plein"}</div>`;},
blank:(s)=>`<div class="small muted">${["Imagine qu'on remplit un cône d'eau et qu'on le verse dans le cylindre.","Même expérience avec une pyramide et un pavé.","Cette fois, les cônes sont deux fois moins hauts que le cylindre."][s]}</div>`,
wins:[W(3,"3 cônes : un cône vaut le tiers du cylindre, V = ⅓ π r² h."),W(3,"3 pyramides : V = ⅓ · base · hauteur."),W(6,"Deux fois moins haut, deux fois moins de volume : chaque cône vaut 1/6 du cylindre.")]}),
},
airepyr:{

retiens:{regle:"Pyramide régulière à base carrée de côté \\(c\\) : la hauteur \\(h\\), le demi-côté \\(\\frac{c}{2}\\) et l'apothème \\(a\\) (la hauteur d'une face) forment un triangle rectangle : \\(a^2 = h^2 + \\left(\\frac{c}{2}\\right)^2\\). Aire latérale : 4 triangles de base \\(c\\) et de hauteur \\(a\\) ; aire totale : on ajoute la base \\(c^2\\).",exemple:["\\(c = 6\\), \\(h = 4\\) : \\(a = \\sqrt{16 + 9} = 5\\).","\\(c = 10\\), \\(h = 12\\) : \\(a = \\sqrt{144 + 25} = 13\\).","\\(c = 6\\), \\(a = 5\\) : aire latérale \\(4 \\cdot \\frac{6 \\cdot 5}{2} = 60\\), aire totale \\(60 + 36 = 96\\).","Dans une face : arête² = apothème² + demi-côté² ; arête 13, demi-côté 5 : apothème \\(\\sqrt{13^2 - 5^2} = 12\\)."]},



plus:[{d:"Un toit en forme de pyramide régulière à base carrée de 12 m a une hauteur de 8 m. Combien de m² de tuiles pour couvrir ses 4 faces ?",ans:240,ok:"Apothème : √(8² + 6²) = 10 m (pas la hauteur 8 !). Une face : 12 · 10 ÷ 2 = 60 m² ; quatre faces : 240 m². Pas de base : un toit n'a pas de plancher à couvrir.",no:"La hauteur d'une face est l'apothème, pas la hauteur 8 du toit : calcule d'abord l'apothème avec Pythagore (8 et la moitié de 12)."},

{d:"Arêtes latérales de 10 cm, base de 12 cm : tape l'apothème (en cm).",ans:8,ok:"√(10² − 6²) = 8.",no:"Dans une face : arête² = apothème² + demi-côté²."}],
predict:{q:"Une pyramide à base carrée de 6 cm a une hauteur de 4 cm. Son apothème a (la hauteur d'une face triangulaire, en bleu) mesure…",fig:pyrFig(6,4),choices:["4 cm","5 cm","7 cm"],good:1,why:"Hauteur, demi-côté et apothème forment un triangle rectangle : √(4² + 3²) = √25 = 5. L'apothème est plus long que la hauteur."},
defis:["Nouvelle pyramide : base 10 cm, hauteur 12 cm. Tape l'apothème (en cm).","Base 16 cm, apothème 10 cm. Tape l'aire latérale : les 4 faces triangulaires (en cm²).","Base 8 cm, hauteur 3 cm. Tape l'aire totale : les 4 faces et la base (en cm²)."],
play:hunt({ask:true,label:"Ta réponse",start:3,min:1,max:400,
blank:(s)=>{const[c,h,a]=[[10,12],[16,6,10],[8,3]][s];return pyrFig(c,h,a);},
show:(x,s)=>{const[c,h]=[[10,12],[16,6],[8,3]][s],t=h*h+(c/ 2)**2,a=Math.sqrt(t),lat=2*c*a,tot=lat+c*c;
if(s===0)return pyrFig(c,h,x)+`<div class="act-out">hauteur² + demi-côté² = ${h}² + ${c/ 2}² = ${t} ; apothème² = ${x}² = ${x*x} → ${ok(t===x*x,x*x<t)}${t===x*x?`<br>aire latérale : 4 · (${c} · ${x}) ÷ 2 = <b>${lat} cm²</b>`:""}</div>`;
if(s===1)return pyrFig(c,h,a)+`<div class="act-out">aire latérale ${x} cm² → ${ok(x===lat,x<lat)}${x===lat?`<br>une face : ${c} · ${a} ÷ 2 = ${lat/ 4} cm² ; quatre faces : <b>${lat} cm²</b>`:x===lat/ 4?"<br>ça, c'est une seule face":x===2*lat?"<br>une face est un triangle : base · hauteur ÷ 2":""}</div>`;
return pyrFig(c,h,x===tot?a:null)+`<div class="act-out">aire totale ${x} cm² → ${ok(x===tot,x<tot)}${x===tot?`<br>apothème ${a} ; 4 faces : ${lat} cm² ; base : ${c*c} cm² ; total <b>${tot} cm²</b>`:x===lat?"<br>ça, ce sont les 4 faces : ajoute la base":x===2*c*h+c*c?"<br>la hauteur d'une face est l'apothème, pas la hauteur de la pyramide":""}</div>`;},
note:"Sous l'apothème, il y a le demi-côté de la base. Une face est un triangle de base le côté et de hauteur l'apothème.",
wins:[W(13,"√(144 + 25) = 13 : l'apothème est plus long que la hauteur."),W(320,"Une face : 16 · 10 ÷ 2 = 80 cm² ; quatre faces : 320 cm²."),W(144,"Apothème √(9 + 16) = 5 ; 4 faces : 4 · 8 · 5 ÷ 2 = 80 cm² ; base 64 cm² ; total 144 cm².")]}),
},
volcomp:{

retiens:{regle:"On repère les solides, on calcule chaque volume avec ses propres dimensions, puis on additionne. On garde \\(\\pi\\) en facteur jusqu'au bout.",exemple:["Cube de 3 cm d'arête + pyramide de hauteur 3 : \\(27 + 9 = 36\\).","Pour 39 en tout : pyramide de \\(39 - 27 = 12\\), donc \\(\\frac{9h}{3} = 12\\), \\(h = 4\\).","Cylindre \\(r = 1\\), \\(h = 4\\) (\\(4\\pi\\)) + cône : \\(\\frac{\\pi h}{3} = 2\\pi\\), \\(h = 6\\).","Cube de 10 cm percé d'un trou de rayon 3 : on soustrait, \\(1\\text{'}000 - 90\\pi \\approx 717\\ \\text{cm}^3\\)."],piege:"Le cône ou la pyramide n'a que le tiers du volume d'un cylindre ou d'un prisme de même base et de même hauteur."},
predict:{q:"Un cube de 3 cm d'arête est surmonté d'une pyramide de même base, haute de 3 cm. Volume total du solide ?",choices:["36 cm³","54 cm³","30 cm³"],good:0,why:"Cube : 3 · 3 · 3 = 27. Pyramide : ⅓ · 9 · 3 = 9. Total : 36 cm³. On additionne les volumes des parties."},
defis:["On change la hauteur de la pyramide (même cube de 3 cm d'arête). Quelle hauteur donne 39 cm³ en tout ?","Même cube : quelle hauteur de pyramide donne 45 cm³ en tout ?","Cylindre (r = 1, h = 4) et cône de même base : quelle hauteur de cône pour 6π en tout ?"],
play:hunt({ask:true,label:"Hauteur du toit",start:1,min:1,max:12,
show:(x,s)=>{if(s<2){const v=27+3*x,t=s?45:39;return`<div class="act-out">cube 27 + pyramide ⅓ · 9 · ${x} = 27 + ${3*x} = <b>${v} cm³</b> (cible ${t}) → ${ok(v===t,v<t)}</div>`;}
const v=4+x/ 3;return`<div class="act-out">cylindre 4π + cône ⅓ · π · 1² · ${x} = <b>${nb(v)}π</b> (cible 6π) → ${ok(Math.abs(v-6)<1e-9,v<6)}</div>`;},
wins:[W(4,"27 + ⅓ · 9 · 4 = 27 + 12 = 39."),W(6,"27 + 18 = 45 : chaque cm de pyramide ajoute 3 cm³."),W(6,"4π + 2π = 6π : le cône de hauteur 6 vaut un cylindre de hauteur 2.")]}),
},
volmanq:{

retiens:{regle:"On écrit la formule, on remplace ce qu'on connaît, puis on isole la dimension cherchée.",exemple:["Cylindre \\(r = 3\\), \\(V = 36\\pi\\) : \\(9\\pi h = 36\\pi\\), \\(h = 4\\).","Pavé de base 5 × 4, \\(V = 140\\) : \\(20h = 140\\), \\(h = 7\\).","Cylindre \\(h = 9\\), \\(V = 300\\) : \\(9\\pi r^2 = 300\\), \\(r = \\sqrt{\\frac{300}{9\\pi}} \\approx 3{,}3\\) (racine carrée à la fin).","Cône : V × 3 avant de diviser ; \\(h = 4\\), \\(V = 12\\pi\\) : \\(4r^2 = 36\\), \\(r = 3\\)."],piege:"\\(\\pi \\cdot 3^2 \\cdot h = 36\\pi\\) : on divise par \\(9\\pi\\), pas par 3."},

plus:[{d:"Cône de hauteur 4 et de volume 12π : calcule le rayon.",ans:3,ok:"4r² = 36, r² = 9, r = 3.",no:"V × 3, ÷ h, puis la racine."}],
predict:{q:"Un cylindre de rayon 2 cm a un volume de 20π cm³. Sa hauteur mesure…",choices:["5 cm","10 cm","4 cm"],good:0,why:"π · 2² · h = 20π, donc 4h = 20 et h = 5. On remplace ce qu'on connaît, puis on isole h."},
defis:["Cylindre de rayon 3 et de volume 36π : calcule la hauteur.","Cône de rayon 3 et de volume 18π : calcule la hauteur.","Pavé de base 5 × 4 et de volume 140 cm³ : calcule la hauteur."],
play:hunt({ask:true,label:"Hauteur",start:1,min:1,max:12,
show:(x,s)=>{const[lab,v,t]=[["π · 3² · "+x,9*x,36],["⅓ · π · 3² · "+x,3*x,18],["5 · 4 · "+x,20*x,140]][s];
return`<div class="act-out">${lab} = <b>${v}${s<2?"π":""}</b> (cible ${t}${s<2?"π":""}) → ${ok(v===t,v<t)}</div>`;},
wins:[W(4,"9h = 36, h = 4."),W(6,"3h = 18, h = 6 : le facteur ⅓ du cône compte."),W(7,"20h = 140, h = 7.")]}),
},
});
})();







(function(){


const nb=(v)=>{const s=String(+(+v).toFixed(6));const[i,d]=s.replace("-","").split(".");return(+v<0?"−":"")+i.replace(/\B(?=(\d{3})+(?!\d))/g,"'")+(d?","+d:"");};
const n2=(v)=>(+v).toFixed(2).replace(".",",");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T=(x,y,s,a="middle",sz=12,cls="f-txt")=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L=(x1,y1,x2,y2,cls="f-line",w=1.6)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;
const P=(pts,cls="f-shape")=>`<polygon points="${pts.map((p)=>p.join(",")).join(" ")}" class="${cls}"/>`;
const plain=(html)=>`<div class="act-out">${html}</div>`;
const prop=(x,u="")=>" ; tu proposes <b>"+nb(x)+(u?" "+u:"")+"</b>";


const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.ask?null:o.start,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
const ctl=o.ask?actAnswerHtml(o.label||"Ta réponse"):actStepper(o.label||"x",o.fmt?o.fmt(x):nb(x),"x");
box.innerHTML=fig+ctl+(o.note?`<div class="small muted">${o.note}</div>`:"");
if(o.ask){
const inp=box.querySelector(".act-in");if(x!==null)inp.value=String(+x.toFixed(6)).replace(".",",");
const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/[\s'’]/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(s,u,w)=>String(u/ w)));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,o.miss||(box.querySelector("svg.fig, table")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis les calculs affichés, puis recalcule."));};
actAnswerBind(box,go);
}else box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;if(o.ask)x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-9?msg:"");


const digs=(v,n,u)=>{const[ip,dp=""]=String(+Math.abs(v).toFixed(6)).split(".");
return Array.from({length:n},(_,j)=>(j<=u?ip[ip.length-1-(u-j)]??"":dp[j-u-1]??""));};
const tab=(heads,v,u,cap)=>{const c=v===null?heads.map(()=>""):digs(v,heads.length,u),bd=(j)=>(j===u?";border-right:3px solid var(--ink)":"");
return`<div class="act-out"><table style="margin:auto;border-collapse:collapse;font-size:13px"><tr>${heads.map((hd,j)=>`<th style="padding:2px 4px;border:1px solid var(--line);font-weight:400;font-size:11px${bd(j)}">${hd}</th>`).join("")}</tr><tr>${c.map((d,j)=>`<td style="padding:3px 4px;border:1px solid var(--line);text-align:center;min-width:18px;height:20px${bd(j)}"><b>${d}</b></td>`).join("")}</tr></table>${cap?`<div style="text-align:center;margin-top:4px">${cap}</div>`:""}</div>`;};
const NUM=["D","U","d","c","m"];

const zl=(lo,hi,st,labs,pts=[])=>{const X=(v)=>(20+((v-lo)/(hi-lo))*280).toFixed(1);let g=L(12,34,308,34);
const n=Math.round((hi-lo)/ st);for(let k=0;k<=n;k++)g+=L(X(lo+k*st),29,X(lo+k*st),39,"f-line",0.8);
for(const v of labs)g+=L(X(v),25,X(v),43,"f-line",1.6)+T(X(v),58,nb(v),"middle",11);
for(const[v,cls,lab]of pts)if(v>=lo-1e-9&&v<=hi+1e-9)g+=`<circle cx="${X(v)}" cy="34" r="5" class="${cls}"/>`+(lab?T(X(v),17,lab,"middle",11,cls==="f-dot"?"f-txt f-accent":"f-txt"):"");
return svg(320,64,g,"droite graduée");};

const line=(from,to)=>{const X=(v)=>160+v*12;let g=L(10,34,310,34);for(let v=-12;v<=12;v++)g+=L(X(v),30,X(v),38,"f-line",v%5?0.6:1.2)+(v%5?"":T(X(v),54,nb(v),"middle",10));
g+=`<circle cx="${X(from)}" cy="34" r="5" class="f-fill"/>`;if(to!==null&&Math.abs(to)<=12)g+=`<path d="M${X(from)},26 Q${(X(from)+X(to))/ 2},4 ${X(to)},26" class="f-accent" fill="none" stroke-width="2"/><circle cx="${X(to)}" cy="34" r="5" class="f-dot"/>`;
return svg(320,62,g,"droite graduée");};

const col=(a,op,b,r)=>`<div class="act-out" style="text-align:center"><table style="margin:auto;font-family:monospace;font-size:16px;border-collapse:collapse">
    <tr><td></td><td style="text-align:right">${n2(a)}</td></tr><tr><td>${op}</td><td style="text-align:right">${n2(b)}</td></tr>
    <tr><td></td><td style="text-align:right;border-top:2px solid var(--ink)"><b>${r===null?"?":nb(r)}</b></td></tr></table></div>`;

const bar=(tot,p,lab,showN)=>{const n=Math.round(tot/ p),w=280;let g=`<rect x="20" y="20" width="${w}" height="24" class="f-soft" stroke="var(--ink)" stroke-width="1.2"/>`;
if(showN)for(let k=0;k<n;k++)g+=`<rect x="${20+(k*w)/ n}" y="20" width="${w/ n}" height="24" class="${k%2?"f-fill2":"f-fill"}" stroke="var(--ink)" stroke-width="0.4"/>`;
else g+=`<rect x="20" y="20" width="${(w*p)/ tot}" height="24" class="f-fill"/>`;
return svg(320,62,g+T(160,14,lab,"middle",11)+T(20+(w*p)/ tot/ 2,58,nb(p),"middle",10),"barre");};

Object.assign(ACTIVE,{

decread:{
predict:{q:"Dans 4,357, que vaut le chiffre 5 ?",choices:["5 dixièmes","5 centièmes","5 unités"],good:1,why:"Après la virgule : dixièmes, puis centièmes, puis millièmes. 5 est au 2e rang : 5 centièmes, soit 0,05."},
defis:["Écris en nombre décimal : \\(3 + \\frac{4}{10} + \\frac{7}{1000}\\).","Combien y a-t-il de centièmes en tout dans 5,28 ?","Écris \\(\\frac{2391}{100}\\) en nombre décimal."],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>s===1?tab(NUM,5.28,1,"5,28 dans le tableau"):tab(NUM,null,1,"D dizaines · U unités · d dixièmes · c centièmes · m millièmes"),
show:(x,s)=>s===1?tab(NUM,5.28,1,"5 unités = 500 centièmes"+prop(x)):tab(NUM,x,1,(s?"2'391 centièmes":"3 unités, 4 dixièmes, 7 millièmes")+prop(x)),
wins:[W(3.407,"3,407 : pas de centièmes, on écrit un 0 à leur place."),W(528,"5,28 = 528/100 : 528 centièmes en tout (le chiffre des centièmes, lui, est 8)."),W(23.91,"2'391 centièmes = 23 unités et 91 centièmes : 23,91.")]}),
},
deccomp:{
predict:{q:"Quel est le plus grand nombre ?",choices:["4,5","4,12","ils sont égaux"],good:0,why:"4,5 = 4,50 : 50 centièmes, c'est plus que 12 centièmes. Le nombre le plus long n'est pas forcément le plus grand."},
defis:["Écris un nombre compris entre 2,7 et 2,8.","Écris un nombre compris entre 0,09 et 0,1.","Range 3,07 ; 3,7 ; 3,17 ; 3,071 du plus petit au plus grand. Lequel est 2e ?"],
play:hunt({ask:true,label:"Un nombre",
blank:(s)=>[zl(2.7,2.8,0.01,[2.7,2.8]),zl(0.09,0.1,0.001,[0.09,0.1]),zl(3,3.8,0.1,[3,3.8])][s],
show:(x,s)=>[zl(2.7,2.8,0.01,[2.7,2.8],[[x,"f-dot",nb(x)]]),zl(0.09,0.1,0.001,[0.09,0.1],[[x,"f-dot",nb(x)]]),zl(3,3.8,0.1,[3,3.8],[[x,"f-dot",nb(x)]])][s]+plain(["2,7 = 2,70 et 2,8 = 2,80 : que mettre entre 70 et 80 centièmes ?","0,1 = 0,100 et 0,09 = 0,090 : compare en millièmes","complète avec des zéros : 3,070 ; 3,700 ; 3,170 ; 3,071"][s]+prop(x)),
wins:[(x)=>(x>2.7&&x<2.8?nb(x)+" convient : entre 2,70 et 2,80, il y a 2,71 ; 2,75 ; 2,799… une infinité de nombres.":""),
(x)=>(x>0.09&&x<0.1?nb(x)+" convient : 0,09 = 0,090 et 0,1 = 0,100, on intercale en millièmes.":""),
W(3.071,"3,070 < 3,071 < 3,170 < 3,700 : le 2e est 3,071.")]}),
},
decarr:{
predict:{q:"Arrondi au dixième, 7,96 devient…",choices:["7,9","8,0","7,10"],good:1,why:"Après les dixièmes vient 6 (de 5 à 9) : 9 dixièmes + 1 = 10 dixièmes = 1 unité. La retenue donne 8,0."},
defis:["Arrondis 3,476 au centième.","Encadre 12,738 entre deux dixièmes qui se suivent : tape le plus petit.","Arrondis 59,97 au dixième."],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[zl(3.4,3.5,0.01,[3.4,3.5],[[3.476,"f-fill","3,476"]]),zl(12,13,0.1,[12,13],[[12.738,"f-fill","12,738"]]),zl(59.5,60.5,0.1,[59.5,60,60.5],[[59.97,"f-fill","59,97"]])][s],
show:(x,s)=>[zl(3.4,3.5,0.01,[3.4,3.5],[[3.476,"f-fill",""],[x,"f-dot",nb(x)]]),zl(12,13,0.1,[12,13],[[12.738,"f-fill",""],[x,"f-dot",nb(x)]]),zl(59.5,60.5,0.1,[59.5,60,60.5],[[59.97,"f-fill",""],[x,"f-dot",nb(x)]])][s]+plain(["chiffre après les centièmes : 6","12,738 est entre 12,7… et 12,8…","chiffre après les dixièmes : 7 ; 9 dixièmes + 1 ?"][s]+prop(x)),
wins:[W(3.48,"Le chiffre suivant est 6 : on augmente les centièmes, 3,476 ≈ 3,48."),W(12.7,"12,7 < 12,738 < 12,8."),W(60,"9 dixièmes + 1 = 10 dixièmes : la retenue passe aux unités, 59,97 ≈ 60,0.")]}),
},
ordgr:{
predict:{q:"Sans calculer exactement : 48,7 · 21,2 vaut environ…",choices:["100","1'000","10'000"],good:1,why:"48,7 ≈ 50 et 21,2 ≈ 20 : 50 · 20 = 1'000. (Le résultat exact est 1'032,44.)"},
defis:["Arrondis chaque terme à la centaine, puis calcule : 687 + 214 ≈ ?","Arrondis chaque facteur à la dizaine, puis calcule : 39,6 · 51,3 ≈ ?","Un camarade annonce 6,12 · 29,8 = 18,2376. Arrondis 6,12 à l'unité et 29,8 à la dizaine : ordre de grandeur ?"],
play:hunt({ask:true,label:"Ordre de grandeur",
show:(x,s)=>plain(["687 ≈ 700 et 214 ≈ 200","39,6 ≈ 40 et 51,3 ≈ 50","6,12 ≈ 6 et 29,8 ≈ 30"][s]+prop(x)),
wins:[W(900,"700 + 200 = 900 (valeur exacte 901)."),W(2000,"40 · 50 = 2'000 (valeur exacte 2'031,48)."),W(180,"6 · 30 = 180 : 18,2376 est 10 fois trop petit, la virgule est mal placée (valeur exacte 182,376).")]}),
},
decadd:{
predict:{q:"2,5 + 1,25 = ?",choices:["3,30","3,75","1,50"],good:1,why:"On additionne des chiffres de même rang : 2,50 + 1,25 = 3,75 (5 dixièmes + 2 dixièmes, 0 + 5 centièmes)."},
defis:["Un sandwich à 6,80 CHF et une boisson à 2,45 CHF. Total (en CHF) ?","Une planche de 2,4 m ; on en scie 0,75 m. Longueur restante (en m) ?","Tu paies 15,35 CHF avec un billet de 20 CHF. Monnaie rendue (en CHF) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[col(6.8,"+",2.45,null),col(2.4,"−",0.75,null),col(20,"−",15.35,null)][s],
show:(x,s)=>[col(6.8,"+",2.45,x),col(2.4,"−",0.75,x),col(20,"−",15.35,x)][s]+plain(["virgules alignées, on commence par les centièmes","2,4 = 2,40 : on complète avec un zéro","20 = 20,00"][s]),
wins:[W(9.25,"6,80 + 2,45 = 9,25 CHF."),W(1.65,"2,40 − 0,75 = 1,65 m."),W(4.65,"20,00 − 15,35 = 4,65 CHF. Vérifie : 15,35 + 4,65 = 20.")]}),
},
dec10:{

retiens:{regle:"\\(\\cdot\\,10\\) : la virgule avance d'un rang vers la droite ; \\(: 10\\) : elle recule d'un rang. Avec 100, deux rangs ; avec 1000, trois rangs. On complète avec des zéros si besoin.",exemple:["\\(3{,}47 \\cdot 100 = 347\\)","\\(0{,}806 \\cdot 100 = 80{,}6\\)","\\(52{,}6 : 1000 = 0{,}0526\\)"],piege:"\\(4{,}5 : 100 = 0{,}045\\) : on complète avec un zéro pour reculer de deux rangs."},
predict:{q:"3,47 · 100 = ?",choices:["34,7","347","3,4700"],good:1,why:"Multiplier par 100, c'est rendre chaque chiffre 100 fois plus grand : chaque chiffre avance de deux rangs. 3 unités → 3 centaines."},
defis:["Transforme 0,806 en 80,6.","Transforme 52,6 en 0,0526.","Transforme 4,5 en 0,045."],
play:hunt({label:"Opération",start:0,min:-3,max:3,fmt:(x)=>(x===0?"aucune":x>0?"· "+nb(10**x):"÷ "+nb(10**-x)),
show:(x,s)=>{const N=[0.806,52.6,4.5][s],v=+(N*10**x).toFixed(6);
return tab(["1'000","100","10","1","0,1","0,01","0,001","0,0001"],v,3,nb(N)+(x===0?"":x>0?" · "+nb(10**x):" ÷ "+nb(10**-x))+" = <b>"+nb(v)+"</b>");},
note:"Touche − ou + : les chiffres glissent d'un rang ; la virgule reste en place.",
wins:[W(2,"· 100 : chaque chiffre avance de deux rangs, 0,806 · 100 = 80,6."),W(-3,"÷ 1'000 : chaque chiffre recule de trois rangs, 52,6 ÷ 1'000 = 0,0526."),W(-2,"÷ 100 : 4,5 ÷ 100 = 0,045. C'est aussi 4,5 · 0,01.")]}),
},
decmul:{
predict:{q:"0,5 · 0,5 = ?",choices:["2,5","0,25","1"],good:1,why:"La moitié de 0,5, c'est 0,25. Multiplier par un nombre plus petit que 1 diminue."},
defis:["Le grand carré a une aire de 1. Calcule 0,3 · 0,4 (l'aire colorée).","Calcule 2,3 · 1,4.","Un tissu coûte 12,50 CHF le mètre. Prix de 2,4 m (en CHF) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[grid(3,4),rect4(false),bar(2.4,1,"2,4 m de tissu · 12,50 CHF le mètre")][s],
show:(x,s)=>[grid(3,4)+plain("12 petits carrés sur 100 sont colorés"+prop(x)),rect4(true)+plain("2 + 0,8 + 0,3 + 0,12"+prop(x)),plain("2 m → 25 CHF ; 0,4 m → 0,4 · 12,50"+prop(x,"CHF"))][s],
wins:[W(0.12,"12 centièmes de l'aire : 0,3 · 0,4 = 0,12 (3 · 4 = 12, deux décimales)."),W(3.22,"23 · 14 = 322, une décimale + une décimale = deux : 3,22."),W(30,"12,50 · 2,4 = 30 CHF (25 + 5).")]}),
},
decdiv:{
predict:{q:"6 ÷ 0,5 = ?",choices:["3","12","0,3"],good:1,why:"Combien de demis dans 6 ? 12. Diviser par 0,5, c'est doubler : le quotient est plus grand que 6."},
defis:["Une ficelle de 7,2 m est coupée en 3 morceaux égaux. Longueur d'un morceau (en m) ?","Combien de verres de 0,25 L remplit-on avec une bouteille de 4,5 L ?","Calcule 8,64 ÷ 2,4."],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[bar(7.2,2.4,"ficelle de 7,2 m en 3 morceaux",true).replace(/>2,4</,">?<"),bar(4.5,0.25,"4,5 L · un verre = 0,25 L"),plain("8,64 ÷ 2,4 : rends le diviseur entier")][s],
show:(x,s)=>[plain("7,2 ÷ 3 : 72 dixièmes ÷ 3"+prop(x,"m")),bar(4.5,0.25,"1 L = 4 verres",true)+plain("4,5 ÷ 0,25 = 450 ÷ 25"+prop(x)),plain("8,64 ÷ 2,4 = 86,4 ÷ 24 (les deux · 10)"+prop(x))][s],
wins:[W(2.4,"7,2 ÷ 3 = 2,4 m. Vérifie : 3 · 2,4 = 7,2."),W(18,"4 verres par litre : 4,5 · 4 = 18 verres."),W(3.6,"86,4 ÷ 24 = 3,6. Vérifie : 2,4 · 3,6 = 8,64.")]}),
},
decprob:{
predict:{q:"3 cahiers à 2,40 CHF, payés avec un billet de 10 CHF. Quel calcul donne la monnaie ?",choices:["10 − 3 · 2,40","(10 − 3) · 2,40","10 − 2,40 + 3"],good:0,why:"D'abord le prix des cahiers (3 · 2,40 = 7,20), puis ce qui reste sur 10 : 10 − 7,20 = 2,80 CHF."},
defis:["Un forfait de ski coûte 46,50 CHF par jour. Prix pour 4 jours (en CHF) ?","4 amis partagent une pizza à 27,60 CHF. Part de chacun (en CHF) ?","On coupe 3 morceaux de 1,35 m dans un ruban de 5 m. Longueur restante (en m) ?"],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(["4 · 46,50 ; estime : 4 · 50 = 200","27,60 ÷ 4 ; estime : 28 ÷ 4 = 7","d'abord 3 · 1,35, puis 5 − …"][s]+prop(x)),
wins:[W(186,"4 · 46,50 = 186 CHF."),W(6.9,"27,60 ÷ 4 = 6,90 CHF."),W(0.95,"3 · 1,35 = 4,05 m, puis 5 − 4,05 = 0,95 m.")]}),
},
pow9:{

retiens:{regle:"\\(a^n\\) est le produit de \\(n\\) facteurs égaux à \\(a\\).",exemple:["\\(0{,}3^2 = 0{,}3 \\cdot 0{,}3 = 0{,}09\\)","\\(2^4 + 3^2 = 16 + 9 = 25\\)"]},
predict:{q:"2³ = ?",choices:["6","8","9"],good:1,why:"2³ = 2 · 2 · 2 = 8 : trois facteurs égaux à 2. Ce n'est pas 2 · 3."},
garde:[1,2],
defis:["Calcule 5³.","Calcule 0,3².","Calcule 2⁴ + 3²."],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(["5 · 5 · 5","0,3 · 0,3 : une décimale + une décimale","2 · 2 · 2 · 2, puis 3 · 3, puis la somme"][s]+prop(x)),
wins:[W(125,"5 · 5 · 5 = 125."),W(0.09,"0,3 · 0,3 = 0,09 (3 · 3 = 9, deux décimales)."),W(25,"2⁴ = 16 et 3² = 9 : 16 + 9 = 25. Les puissances passent avant l'addition.")]}),
},


ulong:{
predict:{q:"2,4 km = … m ?",choices:["24 m","240 m","2'400 m"],good:2,why:"1 km = 1'000 m : 2,4 km = 2,4 · 1'000 = 2'400 m. Vers une unité plus petite, le nombre grandit."},
defis:["Un sentier mesure 3,25 km. Combien de mètres ?","Une fourmi mesure 8 mm. Combien de centimètres ?","Un camion porte 2,3 t de sable et 850 kg de gravier. Masse totale (en kg) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>s<2?tab(LEN,null,s?5:3,s?"réponse en cm":"réponse en m"):tab(MAS,null,3,"réponse en kg"),
show:(x,s)=>[tab(LEN,x,3,"3,25 km = 3 km + 250 m"+prop(x,"m")),tab(LEN,x,5,"1 cm = 10 mm"+prop(x,"cm")),tab(MAS,x,3,"2,3 t = 2'300 kg, puis + 850"+prop(x,"kg"))][s],
wins:[W(3250,"3,25 · 1'000 = 3'250 m."),W(0.8,"8 mm = 8 ÷ 10 = 0,8 cm : vers une unité plus grande, on divise."),W(3150,"2300 + 850 = 3'150 kg : on additionne dans la même unité.")]}),
},
uaire:{

retiens:{regle:"D'une unité d'aire à la suivante : \\(\\cdot\\,100\\). \\(1\\ \\text{m}^2 = 100\\ \\text{dm}^2 = 10'000\\ \\text{cm}^2\\). \\(1\\ \\text{ha} = 10'000\\ \\text{m}^2\\)."},
predict:{q:"1 m² = … cm² ?",choices:["100 cm²","1'000 cm²","10'000 cm²"],good:2,why:"Un carré de 1 m de côté, c'est 100 cm sur 100 cm : 100 · 100 = 10'000 carrés de 1 cm²."},
defis:["Une feuille A4 mesure environ 6,2 dm². Combien de cm² ?","Un appartement mesure 85 m². Combien de dm² ?","Un champ mesure 3,5 ha. Combien de m² ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:()=>sq10(),
show:(x,s)=>sq10()+plain(["1 dm² = 10 · 10 cm²","1 m² = 10 · 10 dm²","1 ha = carré de 100 m sur 100 m"][s]+prop(x)),
wins:[W(620,"6,2 · 100 = 620 cm² : d'une unité d'aire à la suivante, · 100."),W(8500,"85 · 100 = 8'500 dm²."),W(35000,"3,5 · 10'000 = 35'000 m².")]}),
},
uvol:{

retiens:{regle:"Capacités : \\(1\\ \\text{L} = 10\\ \\text{dL} = 100\\ \\text{cL} = 1000\\ \\text{mL}\\). Un cube de 1 dm de côté contient 1 L : \\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\).",exemple:["\\(75\\ \\text{cL} = 750\\ \\text{mL}\\)","\\(4{,}5\\ \\text{L} = 450\\ \\text{cL}\\), et \\(450 : 15 = 30\\) verres"],piege:"Mets les deux mesures dans la même unité avant de diviser : \\(4{,}5\\ \\text{L} = 450\\ \\text{cL}\\)."},
predict:{q:"Un cube de 1 dm de côté, rempli d'eau, contient…",choices:["1 L","1 dL","10 L"],good:0,why:"1 dm³ = 1 L : c'est la définition du litre. Une brique de lait de 1 L est presque un cube de 1 dm de côté."},
defis:["Une bouteille contient 75 cL. Combien de mL ?","Un aquarium a un volume de 0,12 m³. Combien de litres ?","Combien de verres de 15 cL remplit-on avec un bidon de 4,5 L ?"],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(["1 cL = 10 mL","1 m³ = 1'000 dm³ = 1'000 L","4,5 L = 450 cL, puis ÷ 15"][s]+prop(x)),
wins:[W(750,"75 · 10 = 750 mL."),W(120,"0,12 · 1'000 = 120 L."),W(30,"4,5 L = 450 cL ; 450 ÷ 15 = 30 verres.")]}),
},


angtype:{
predict:{q:"Un angle de 200°, c'est un angle…",choices:["obtus","rentrant","plat"],good:1,why:"Obtus : entre 90° et 180°. Plat : 180°. Au-delà de 180° (et avant 360°), l'angle est rentrant."},
defis:["Les deux angles forment un angle plat. L'un mesure 65°. Combien mesure l'autre ?","Trois angles autour d'un point : 140°, 95° et ?","Quel angle forment les aiguilles d'une montre à 4 h ?"],
play:hunt({ask:true,label:"Mesure (en degrés)",
blank:(s)=>[plat(),autour(),montre()][s],
show:(x,s)=>[plat(),autour(),montre()][s]+plain(["angle plat : 180°","angle plein : 360°","12 intervalles de même angle sur le cadran ; de 12 h à 4 h : 4 intervalles"][s]+prop(x,"°")),
wins:[W(115,"65° + 115° = 180° : l'angle plat."),W(125,"140° + 95° + 125° = 360° : l'angle plein."),W(120,"360° ÷ 12 = 30° par heure ; 4 · 30° = 120°, un angle obtus.")]}),
},
quadri:{

retiens:{regle:"Parallélogramme : côtés opposés parallèles et égaux, angles consécutifs de somme \\(180°\\), diagonales qui se coupent en leur milieu. Losange : 4 côtés égaux. Rectangle : 4 angles droits, diagonales égales. Carré : losange et rectangle.",exemple:["Losange de périmètre 36 cm : côté 9 cm","Parallélogramme : un angle de 70°, le suivant de 110°","Rectangle, \\(AC = 13\\) cm : \\(OB = 6{,}5\\) cm"]},
predict:{q:"Un carré est-il un losange ?",choices:["Oui","Non"],good:0,why:"Un losange a 4 côtés égaux : le carré aussi. Le carré est à la fois un losange et un rectangle."},
defis:["Un losange a un périmètre de 36 cm. Longueur d'un côté (en cm) ?","Dans un parallélogramme, un angle mesure 70°. Combien mesure l'angle voisin (consécutif) ?","Les diagonales du rectangle ABCD se coupent en O ; AC = 13 cm. Longueur OB (en cm) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[losange(),para(),rectDiag()][s],
show:(x,s)=>[losange(),para(),rectDiag()][s]+plain(["4 côtés égaux","deux angles consécutifs : somme 180°","diagonales du rectangle : même longueur, coupées en leur milieu"][s]+prop(x)),
wins:[W(9,"36 ÷ 4 = 9 cm : les 4 côtés du losange sont égaux."),W(110,"70° + 110° = 180° : angles consécutifs supplémentaires."),W(6.5,"BD = AC = 13 cm et O est le milieu : OB = 6,5 cm.")]}),
},


perim:{
predict:{q:"On découpe un coin rectangulaire dans un rectangle. Le périmètre…",fig:svg(320,110,P([[60,10],[180,10],[180,45],[260,45],[260,100],[60,100]])+`<rect x="180" y="10" width="80" height="35" fill="none" stroke="var(--margin)" stroke-dasharray="4 3"/>`,"rectangle dont on a découpé un coin"),
choices:["diminue","ne change pas","augmente"],good:1,why:"Les deux bords du découpage remplacent exactement les deux bords enlevés (même longueur horizontale, même longueur verticale) : le périmètre ne change pas. L'aire, elle, diminue."},
defis:["Rectangle de 7,5 cm sur 4 cm : périmètre (en cm) ?","Un carré a un périmètre de 34 cm. Longueur de son côté (en cm) ?","On pose une bordure autour de ce jardin en L. Longueur de la bordure (en m) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[rect("7,5 cm","4 cm"),rect("?","",true),jardinL()][s],
show:(x,s)=>[rect("7,5 cm","4 cm"),rect(nb(x)+" cm","",true),jardinL()][s]+plain(["2 longueurs + 2 largeurs","4 côtés égaux : 4 · côté = 34","deux côtés ne sont pas marqués : 10 − 4 = 6 et 6 − 3 = 3"][s]+prop(x)),
wins:[W(23,"2 · (7,5 + 4) = 23 cm."),W(8.5,"34 ÷ 4 = 8,5 cm."),W(32,"6 + 3 + 4 + 3 + 10 + 6 = 32 m : autant que le rectangle de 10 m sur 6 m.")]}),
},
aire1:{
predict:{q:"Un triangle et un rectangle ont la même base et la même hauteur. L'aire du triangle est…",fig:svg(320,100,`<rect x="70" y="10" width="180" height="80" class="f-soft" stroke="var(--ink)"/>`+P([[70,90],[250,90],[140,10]]),"triangle dans un rectangle"),
choices:["la même","la moitié","le double"],good:1,why:"La hauteur coupe le rectangle en deux rectangles ; le triangle prend la moitié de chacun. Aire du triangle = base · hauteur ÷ 2."},
defis:["Rectangle de 8 cm sur 3,5 cm : aire (en cm²) ?","Triangle de base 9 cm et de hauteur 6 cm : aire (en cm²) ?","Triangle rectangle : côtés de l'angle droit 5 cm et 12 cm, grand côté 13 cm. Aire (en cm²) ?"],
play:hunt({ask:true,label:"Aire",
blank:(s)=>[rect("8 cm","3,5 cm"),triH(),triR()][s],
show:(x,s)=>[rect("8 cm","3,5 cm"),triH(),triR()][s]+plain(["longueur · largeur","base · hauteur ÷ 2","la hauteur sur la base 12 est le côté 5 ; 13 ne sert pas"][s]+prop(x,"cm²")),
wins:[W(28,"8 · 3,5 = 28 cm²."),W(27,"9 · 6 ÷ 2 = 27 cm²."),W(30,"5 · 12 ÷ 2 = 30 cm² : les deux côtés de l'angle droit sont base et hauteur.")]}),
},
aire2:{
predict:{q:"On découpe le triangle de gauche du parallélogramme et on le recolle à droite. On obtient…",fig:svg(320,100,P([[50,85],[210,85],[270,15],[110,15]])+L(110,15,110,85,"f-accent",2)+`<polygon points="210,85 270,85 270,15" fill="none" stroke="var(--margin)" stroke-dasharray="4 3"/>`,"parallélogramme découpé"),
choices:["un rectangle","un losange","un triangle"],good:0,why:"Le morceau recollé complète un rectangle de même base et de même hauteur : aire du parallélogramme = base · hauteur."},
defis:["Parallélogramme : base 8 cm, côté oblique 6 cm, hauteur 5 cm. Aire (en cm²) ?","Losange de diagonales 10 cm et 7 cm. Aire (en cm²) ?","Un parallélogramme a une aire de 54 cm² et une base de 9 cm. Sa hauteur (en cm) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[paraH("8 cm","5 cm","6 cm"),losD(),paraH("9 cm","?","")][s],
show:(x,s)=>[paraH("8 cm","5 cm","6 cm"),losD(),paraH("9 cm",nb(x)+" cm","")][s]+plain(["base · hauteur ; le côté oblique ne sert pas","le losange est la moitié du rectangle 10 sur 7","base · hauteur = 54"][s]+prop(x)),
wins:[W(40,"8 · 5 = 40 cm² (et non 8 · 6)."),W(35,"10 · 7 ÷ 2 = 35 cm²."),W(6,"9 · 6 = 54 : la hauteur mesure 6 cm.")]}),
},
aire3:{
predict:{q:"Façade : rectangle de 6 m sur 4 m, surmonté d'un toit triangulaire de hauteur 3 m. Aire ?",fig:maison(6,4,3),choices:["24 m²","33 m²","42 m²"],good:1,why:"On découpe : rectangle 6 · 4 = 24, triangle 6 · 3 ÷ 2 = 9. Total 24 + 9 = 33 m²."},
defis:["Façade carrée de 5 m de côté, toit triangulaire de hauteur 2 m. Aire (en m²) ?","Cadre photo : extérieur 20 cm sur 15 cm, intérieur 16 cm sur 11 cm. Aire du cadre (en cm²) ?","Terrain : un rectangle de 8 m sur 5 m et un triangle de base 3 m et de hauteur 5 m. Aire (en m²) ?"],
play:hunt({ask:true,label:"Aire",
blank:(s)=>[maison(5,5,2),cadre(),terrain()][s],
show:(x,s)=>[maison(5,5,2),cadre(),terrain()][s]+plain(["carré + triangle","grand rectangle − petit rectangle","rectangle + triangle"][s]+prop(x)),
wins:[W(30,"25 + 5 · 2 ÷ 2 = 25 + 5 = 30 m²."),W(124,"20 · 15 − 16 · 11 = 300 − 176 = 124 cm²."),W(47.5,"8 · 5 + 3 · 5 ÷ 2 = 40 + 7,5 = 47,5 m².")]}),
},


relrep:{
predict:{q:"Quel est le plus petit nombre ?",choices:["−7","−3"],good:0,why:"Sur la droite graduée, −7 est plus à gauche que −3 : −7 < −3, même si 7 > 3."},
defis:["Quel nombre est repéré par le point A ?","Il fait −8 °C le matin et 5 °C l'après-midi. De combien de degrés la température a-t-elle monté ?","Range −2,5 ; 1 ; −3 ; −0,5 du plus petit au plus grand. Lequel est 2e ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[zl(-10,5,1,[0,5],[[-6,"f-fill","A"]]),zl(-10,10,1,[-10,-5,0,5,10],[[-8,"f-fill","matin"],[5,"f-fill","après-midi"]]),zl(-4,2,0.5,[-4,-2,0,2])][s],
show:(x,s)=>[zl(-10,5,1,[0,5],[[-6,"f-fill","A"],[x,"f-dot",nb(x)]]),zl(-10,10,1,[-10,-5,0,5,10],[[-8,"f-fill",""],[5,"f-fill",""]]),zl(-4,2,0.5,[-4,-2,0,2],[[-2.5,"f-fill",""],[1,"f-fill",""],[-3,"f-fill",""],[-0.5,"f-fill",""],[x,"f-dot",nb(x)]])][s]
+plain(["une graduation = 1 ; compte depuis 0","de −8 à 0, puis de 0 à 5","le plus à gauche est le plus petit"][s]+prop(x)),
wins:[W(-6,"A est 6 graduations à gauche de 0 : −6."),W(13,"8 degrés jusqu'à 0, puis 5 : 8 + 5 = 13 °C."),W(-2.5,"−3 < −2,5 < −0,5 < 1 : le 2e est −2,5.")]}),
},
reladd:{
predict:{q:"Il fait −3 °C. La température baisse de 5 °C. Il fait…",choices:["−8 °C","2 °C","−2 °C"],good:0,why:"On part de −3 et on recule encore de 5 : −3 − 5 = −8."},
defis:["Calcule (−6) + 9.","Calcule (−4) + (−7).","Calcule 4 − (−6)."],
play:hunt({ask:true,label:"Résultat",
blank:(s)=>line([-6,-4,4][s],null),
show:(x,s)=>line([-6,-4,4][s],x)+plain(["on part de −6 et on avance de 9","on part de −4 et on recule de 7","soustraire −6, c'est ajouter 6"][s]+prop(x)),
wins:[W(3,"Signes contraires : 9 − 6 = 3, signe du plus éloigné de zéro (9) : +3."),W(-11,"Même signe : 4 + 7 = 11, on garde le signe − : −11."),W(10,"4 − (−6) = 4 + 6 = 10.")]}),
},
});


const LEN=["km","hm","dam","m","dm","cm","mm"];
const MAS=["t","","","kg","","","g"];

function grid(a,b){const u=12;let g="";for(let i=0;i<10;i++)for(let j=0;j<10;j++)g+=`<rect x="${100+i*u}" y="${8+j*u}" width="${u}" height="${u}" class="${i<a&&j<b?"f-fill":"f-soft"}" stroke="var(--line)" stroke-width="0.5"/>`;
return svg(320,140,g+T(100+(a*u)/ 2,6+10*u+14,"0,3","middle",11)+T(96,8+(b*u)/ 2+4,"0,4","end",11)+T(230,70,"côté 1","start",11),"carré d'aire 1");}

function rect4(full){const k=90,x0=40,y0=10,a=2*k,b=0.3*k,c=1*k,d=0.4*k;let g=`<rect x="${x0}" y="${y0}" width="${a}" height="${c}" class="f-fill2"/><rect x="${x0+a}" y="${y0}" width="${b}" height="${c}" class="f-soft" stroke="var(--ink)"/><rect x="${x0}" y="${y0+c}" width="${a}" height="${d}" class="f-soft" stroke="var(--ink)"/><rect x="${x0+a}" y="${y0+c}" width="${b}" height="${d}" class="f-fill2"/>`;
g+=T(x0+a/ 2,y0+c+d+14,"2","middle",11)+T(x0+a+b/ 2,y0+c+d+14,"0,3","middle",11)+T(x0-4,y0+c/ 2,"1","end",11)+T(x0-4,y0+c+d/ 2+4,"0,4","end",11);
if(full)g+=T(x0+a/ 2,y0+c/ 2+4,"2","middle",12)+T(x0+a+b/ 2,y0+c/ 2+4,"0,3","middle",10)+T(x0+a/ 2,y0+c+d/ 2+4,"0,8","middle",12)+T(x0+a+b/ 2+22,y0+c+d/ 2+4,"0,12","start",10);
return svg(320,160,g,"rectangle 2,3 sur 1,4 découpé");}

function sq10(){const u=10;let g="";for(let i=0;i<10;i++)for(let j=0;j<10;j++)g+=`<rect x="${110+i*u}" y="${6+j*u}" width="${u}" height="${u}" class="${i||j?"f-soft":"f-fill"}" stroke="var(--line)" stroke-width="0.5"/>`;
return svg(320,128,g+`<rect x="110" y="6" width="100" height="100" fill="none" stroke="var(--ink)" stroke-width="2"/>`+T(160,122,"1 dm = 10 cm","middle",11)+T(222,14,"1 cm²","start",11,"f-txt f-accent"),"carré de 1 dm découpé en carrés de 1 cm");}
function plat(){return svg(320,110,L(30,95,290,95)+L(160,95,160+90*Math.cos(65*Math.PI/ 180),95-90*Math.sin(65*Math.PI/ 180),"f-accent",2.4)+T(205,80,"65°","middle",12)+T(120,80,"?","middle",13,"f-txt f-accent"),"angle plat partagé");}
function autour(){const O=[160,65],r=55,ray=(a)=>L(O[0],O[1],O[0]+r*Math.cos(a*Math.PI/ 180),O[1]-r*Math.sin(a*Math.PI/ 180),"f-line",2),lab=(a,s,c)=>T(O[0]+32*Math.cos(a*Math.PI/ 180),O[1]-32*Math.sin(a*Math.PI/ 180)+4,s,"middle",11,c);
return svg(320,130,ray(0)+ray(140)+ray(235)+lab(70,"140°")+lab(187.5,"95°")+lab(297.5,"?","f-txt f-accent"),"trois angles autour d'un point");}
function montre(){const O=[160,66],r=56;let g=`<circle cx="${O[0]}" cy="${O[1]}" r="${r}" class="f-soft" stroke="var(--ink)" stroke-width="1.6"/>`;
for(let k=0;k<12;k++){const a=(k*30*Math.PI)/ 180;g+=L(O[0]+48*Math.sin(a),O[1]-48*Math.cos(a),O[0]+r*Math.sin(a),O[1]-r*Math.cos(a),"f-line",k%3?1:2.2);}
return svg(320,130,g+L(O[0],O[1],O[0],O[1]-46,"f-line",2.4)+L(O[0],O[1],O[0]+34*Math.sin(Math.PI*2/ 3),O[1]-34*Math.cos(Math.PI*2/ 3),"f-accent",3.2)+`<circle cx="${O[0]}" cy="${O[1]}" r="3" class="f-dot"/>`+T(O[0],O[1]-60+22,"12","middle",10)+T(O[0]+40*Math.sin(Math.PI*2/ 3)-8,O[1]-40*Math.cos(Math.PI*2/ 3)+2,"4","middle",10),"montre à 4 heures");}
function losange(){return svg(320,130,P([[160,8],[250,65],[160,122],[70,65]])+T(214,30,"?","start",13,"f-txt f-accent")+T(160,70,"périmètre 36 cm","middle",11),"losange");}
function para(){return svg(320,120,P([[50,105],[220,105],[280,20],[110,20]])+T(78,98,"70°","start",12)+T(206,98,"?","end",13,"f-txt f-accent"),"parallélogramme");}
function rectDiag(){return svg(320,130,`<rect x="50" y="15" width="220" height="100" class="f-shape"/>`+L(50,15,270,115,"f-line",1.4)+L(270,15,50,115,"f-accent",2)+`<circle cx="160" cy="65" r="3" class="f-dot"/>`+T(42,12,"A","end")+T(278,12,"B","start")+T(278,126,"C","start")+T(42,126,"D","end")+T(160,86,"O")+T(220,104,"AC = 13 cm","middle",10),"rectangle et ses diagonales");}
function rect(lw,lh,sq){const w=sq?100:200,hh=sq?100:90;return svg(320,130,`<rect x="${160-w/ 2}" y="10" width="${w}" height="${hh}" class="f-shape"/>`+T(160,10+hh+16,lw,"middle",12,/\?/.test(lw)?"f-txt f-accent":"f-txt")+(lh?T(160+w/ 2+6,10+hh/ 2+4,lh,"start",12):"")+(sq?T(160,10+hh/ 2+4,"carré","middle",11):""),"rectangle");}
function jardinL(){const k=20,X=(u)=>60+u*k,Y=(v)=>10+v*k;
return svg(320,145,P([[X(0),Y(0)],[X(6),Y(0)],[X(6),Y(3)],[X(10),Y(3)],[X(10),Y(6)],[X(0),Y(6)]])+T(X(5),Y(6)+16,"10 m")+T(X(0)-6,Y(3)+4,"6 m","end")+T(X(8),Y(3)-6,"4 m")+T(X(6)-6,Y(1.5)+4,"3 m","end"),"jardin en L");}
function triH(){return svg(320,120,P([[60,100],[240,100],[110,15]])+L(110,15,110,100,"f-accent",2)+`<rect x="110" y="92" width="8" height="8" fill="none" stroke="var(--margin)"/>`+T(150,116,"9 cm")+T(104,62,"6 cm","end"),"triangle, base et hauteur");}
function triR(){return svg(320,120,P([[80,100],[260,100],[80,25]])+`<rect x="80" y="92" width="8" height="8" fill="none" stroke="var(--ink)"/>`+T(170,116,"12 cm")+T(74,66,"5 cm","end")+T(178,56,"13 cm","start"),"triangle rectangle");}
function paraH(b,h,c){return svg(320,120,P([[50,100],[230,100],[280,20],[100,20]])+L(100,20,100,100,"f-accent",2)+`<rect x="100" y="92" width="8" height="8" fill="none" stroke="var(--margin)"/>`+T(140,116,b)+T(94,64,h,"end",12,/\?/.test(h)?"f-txt f-accent":"f-txt")+(c?T(264,64,c,"start"):""),"parallélogramme et sa hauteur");}
function losD(){return svg(320,130,P([[160,8],[260,65],[160,122],[60,65]])+L(60,65,260,65,"f-accent",1.6)+L(160,8,160,122,"f-accent",1.6)+`<rect x="60" y="8" width="200" height="114" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>`+T(205,60,"10 cm","middle",11)+T(166,100,"7 cm","start",11),"losange et ses diagonales");}
function maison(a,b,hh){const k=22,x0=160-(a*k)/ 2,yb=10+(b+hh)*k;
return svg(320,yb+22,P([[x0,yb],[x0+a*k,yb],[x0+a*k,yb-b*k],[x0,yb-b*k]],"f-fill2")+P([[x0,yb-b*k],[x0+a*k,yb-b*k],[160,10]])+L(160,10,160,yb-b*k,"f-accent",1.4)+T(160,yb+16,a+" m")+T(x0+a*k+6,yb-(b*k)/ 2,b+" m","start")+T(166,yb-b*k-6,hh+" m","start",11),"façade de maison");}
function cadre(){return svg(320,140,`<rect x="60" y="10" width="200" height="110" class="f-fill2"/><rect x="80" y="25" width="160" height="80" class="f-soft" stroke="var(--ink)"/>`+T(160,134,"20 cm (extérieur)")+T(266,68,"15 cm","start")+T(160,70,"16 cm sur 11 cm","middle",11),"cadre photo");}
function terrain(){const k=22;return svg(320,140,`<rect x="60" y="10" width="${8*k}" height="${5*k}" class="f-shape"/>`+P([[60+8*k,10],[60+11*k,10+5*k],[60+8*k,10+5*k]],"f-fill2")+T(60+4*k,10+5*k+16,"8 m")+T(54,10+2.5*k+4,"5 m","end")+T(60+9.5*k,10+5*k+16,"3 m"),"terrain : rectangle et triangle");}
})();








(function(){

const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T=(x,y,s,a="middle",sz=12,cls="f-txt")=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;

const L=(x1,y1,x2,y2,cls="f-line",w=1.6,dash)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls==="grid"?"f-line":cls}" style="stroke-width:${w}${cls==="grid"?";stroke:var(--line)":""}"${dash?' stroke-dasharray="4 3"':""}/>`;
const plain=(html)=>`<div class="act-out">${html}</div>`;



const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=null,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
box.innerHTML=fig+actAnswerHtml(o.label||"Ta réponse")+(o.note?`<div class="small muted">${o.note}</div>`:"");
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");
const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/[\s']/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(m,u,w)=>String(u/ w)));
if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}
x=v;const s0=step;draw();
if(!check()){const m=typeof o.miss==="function"?o.miss(x,s0):o.miss;$hint(box,m||(box.querySelector("svg.fig")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis le coup de pouce, puis recalcule."));}};
actAnswerBind(box,go);
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-6?msg:"");
const tdS="padding:4px 10px;border:1px solid var(--line);text-align:center";

const table=(h1,h2,r1,r2)=>`<div class="act-out" style="overflow-x:auto"><table style="margin:auto;border-collapse:collapse"><tr><th style="${tdS}">${h1}</th>${r1.map((c)=>`<td style="${tdS}">${c}</td>`).join("")}</tr><tr><th style="${tdS}">${h2}</th>${r2.map((c)=>`<td style="${tdS}">${c}</td>`).join("")}</tr></table></div>`;
const q=(x)=>(x===null||x===undefined?'<b style="color:var(--margin)">?</b>':`<b style="color:var(--margin)">${nb(x)}</b>`);



const prism=(n,lab)=>{
const cx=160,rx=78,ry=22,yb=140,yt=52,off=n%2?0:Math.PI/ n;
const P=[...Array(n).keys()].map((k)=>{const a=Math.PI/ 2+(2*Math.PI*k)/ n+off;return[cx+rx*Math.cos(a),ry*Math.sin(a)];});
const xs=P.map((p)=>p[0]),xmin=Math.min(...xs),xmax=Math.max(...xs);
const back=(p)=>p[1]<-0.5&&p[0]>xmin+0.5&&p[0]<xmax-0.5;
let g=`<polygon points="${P.map((p)=>p[0]+","+(yt+p[1])).join(" ")}" class="f-fill2"/>`;
for(let k=0;k<n;k++){
const p=P[k],r=P[(k+1)%n],hid=(p[1]+r[1])/ 2<-0.5;
g+=L(p[0],yb+p[1],r[0],yb+r[1],"f-line",1.6,hid);
g+=L(p[0],yt+p[1],p[0],yb+p[1],"f-line",1.6,back(p));
}
for(const p of P)g+=`<circle cx="${p[0]}" cy="${yt+p[1]}" r="2.6" class="f-dot"/><circle cx="${p[0]}" cy="${yb+p[1]}" r="2.6" class="f-dot"/>`;
return svg(320,172,g+(lab?T(160,18,lab,"middle",12):""),"prisme droit à base de "+n+" côtés");
};

const cuboid=(a,b,c,grid,labs)=>{
const u=Math.min(26,230/(a+b*0.5),120/(c+b*0.5)),dx=u*0.5,dy=u*0.5,x0=44,y0=20+c*u+b*dy;
const pt=(i,j,k)=>[x0+i*u+j*dx,y0-k*u-j*dy];
const poly=(ps,cls)=>`<polygon points="${ps.map((p)=>p.join(",")).join(" ")}" class="${cls}" stroke="var(--ink)" stroke-width="1.4"/>`;
let g=poly([pt(0,0,0),pt(a,0,0),pt(a,0,c),pt(0,0,c)],"f-fill2")+poly([pt(0,0,c),pt(a,0,c),pt(a,b,c),pt(0,b,c)],"f-soft")+poly([pt(a,0,0),pt(a,b,0),pt(a,b,c),pt(a,0,c)],"f-shape");
const seg=(p,r)=>L(p[0],p[1],r[0],r[1],"f-line",0.7);
if(grid){
for(let i=1;i<a;i++)g+=seg(pt(i,0,0),pt(i,0,c))+seg(pt(i,0,c),pt(i,b,c));
for(let k=1;k<c;k++)g+=seg(pt(0,0,k),pt(a,0,k))+seg(pt(a,0,k),pt(a,b,k));
for(let j=1;j<b;j++)g+=seg(pt(0,j,c),pt(a,j,c))+seg(pt(a,j,0),pt(a,j,c));
}
if(labs){const[la,lb,lc]=labs,A=pt(a/ 2,0,0),B=pt(a,b/ 2,0),C=pt(0,0,c/ 2);
g+=T(A[0],A[1]+16,la)+T(B[0]+8,B[1]+8,lb,"start")+T(C[0]-6,C[1]+4,lc,"end");}
return svg(320,y0+26,g,"pavé droit "+a+" sur "+b+" sur "+c);
};

const cubeNet=(lab)=>{const s=42,x0=76,y0=6;let g="";
for(const[i,j]of[[0,1],[1,0],[1,1],[1,2],[1,3],[2,1]])g+=`<rect x="${x0+j*s}" y="${y0+i*s}" width="${s}" height="${s}" class="f-fill2" stroke="var(--ink)" stroke-width="1.4"/>`;
g+=T(x0+1.5*s,y0+s*3+16,lab);
return svg(320,y0+3*s+24,g,"patron d'un cube");};

const flow=(rows,opsL,opsR,hi=-1)=>{let g="";const Y=[26,76,126];
rows.forEach(([l,r],i)=>{if(!l)return;g+=`<rect x="52" y="${Y[i]-16}" width="92" height="26" rx="5" class="f-soft"/><rect x="176" y="${Y[i]-16}" width="92" height="26" rx="5" class="f-soft"/>`+T(98,Y[i]+2,l,"middle",13)+T(222,Y[i]+2,r,"middle",13,i===hi||r.includes("?")?"f-txt f-accent":"f-txt")+T(160,Y[i]+2,"→","middle",13);});
for(let i=0;i<2;i++){if(opsL[i])g+=`<path d="M50,${Y[i]+2} Q28,${(Y[i]+Y[i+1])/ 2} 50,${Y[i+1]-6}" class="f-blue" fill="none" stroke-width="1.6"/>`+T(22,(Y[i]+Y[i+1])/ 2+4,opsL[i],"middle",12,"f-txt f-blue");
if(opsR[i])g+=`<path d="M270,${Y[i]+2} Q292,${(Y[i]+Y[i+1])/ 2} 270,${Y[i+1]-6}" class="f-blue" fill="none" stroke-width="1.6"/>`+T(300,(Y[i]+Y[i+1])/ 2+4,opsR[i],"middle",12,"f-txt f-blue");}
return svg(320,rows[2][0]?146:96,g,"passage par l'unité");};

const change2=(eur,chf,hi)=>{const M=Math.max(eur||0,chf||0,100)*1.1,X=(v)=>46+(v*256)/ M;
let g=L(42,44,308,44)+L(42,104,308,104)+T(4,48,"EUR","start",11,"f-txt f-blue")+T(4,108,"CHF","start",11,"f-txt f-blue");
g+=L(X(0),38,X(0),50)+L(X(0),98,X(0),110)+T(X(0),32,"0","middle",11)+T(X(0),124,"0","middle",11);
g+=L(X(100),44,X(95),104,"f-line",1,true)+`<circle cx="${X(100)}" cy="44" r="3.5" class="f-line"/><circle cx="${X(95)}" cy="104" r="3.5" class="f-line"/>`+T(X(100),32,"100","middle",11)+T(X(95),124,"95","middle",11);
if(eur!==null&&chf!==null)g+=L(X(eur),44,X(chf),104,"f-accent",1.6,true);
if(eur!==null)g+=`<circle cx="${X(eur)}" cy="44" r="5" class="f-dot"/>`+T(X(eur),22,nb(eur),"middle",13,hi==="e"?"f-txt f-accent":"f-txt");
if(chf!==null)g+=`<circle cx="${X(chf)}" cy="104" r="5" class="f-dot"/>`+T(X(chf),140,nb(chf),"middle",13,hi==="c"?"f-txt f-accent":"f-txt");
else if(eur!==null)g+=T(X(eur*0.95),140,"?","middle",14,"f-txt f-accent");
if(eur===null&&chf!==null)g+=T(X(chf/ 0.95),22,"?","middle",14,"f-txt f-accent");
return svg(320,146,g,"double droite graduée euros et francs");};
const chg=(e,c,hi)=>{const ok=(v)=>v!==null&&isFinite(v)&&v>0&&v<2000;return change2(ok(e)?e:null,ok(c)?c:null,hi);};

const rects=(w1,h1,w2,h2,labs,u)=>{const x1=52,x2=x1+w1*u+56;
let g=`<rect x="${x1}" y="${150-h1*u}" width="${w1*u}" height="${h1*u}" class="f-fill2" stroke="var(--ink)" stroke-width="1.4"/>`+T(x1+(w1*u)/ 2,166,labs[0])+T(x1-4,154-(h1*u)/ 2,labs[1],"end");
if(h2>0&&w2*u<200&&h2*u<146)g+=`<rect x="${x2}" y="${150-h2*u}" width="${w2*u}" height="${h2*u}" class="f-shape"/>`+T(x2-4,154-(h2*u)/ 2,labs[3],"end",12,"f-txt f-accent");
else g+=L(x2,150,x2+Math.min(w2*u,312-x2),150,"f-accent",3)+(labs[3]?T(x2+6,120,labs[3],"start",14,"f-txt f-accent"):"");
g+=T(x2+Math.min(w2*u,312-x2)/ 2,166,labs[2]);
return svg(320,172,g,"rectangle et son agrandissement");};

const tri=(k,labs)=>{const pts=(s,x0)=>{const a=12*s,b=10*s,c=8*s,xa=(a*a+c*c-b*b)/(2*a),ya=Math.sqrt(Math.max(0,c*c-xa*xa));return[[x0,100],[x0+a,100],[x0+xa,100-ya]];};
const draw=(P,cls,lb)=>`<polygon points="${P.map((p)=>p.join(",")).join(" ")}" class="${cls}"/>`+T((P[0][0]+P[1][0])/ 2,116,lb[0])+T((P[0][0]+P[2][0])/ 2-6,(P[0][1]+P[2][1])/ 2,lb[1],"end",12,/\?/.test(lb[1])?"f-txt f-accent":"f-txt")+T((P[1][0]+P[2][0])/ 2+6,(P[1][1]+P[2][1])/ 2,lb[2],"start");
let g=draw(pts(8.5,20),"f-fill2",["12 cm","8 cm","10 cm"]);
if(k>0&&k<1.15)g+=draw(pts(8.5*k,190),"f-shape",labs);
else g+=L(190,100,190+9*8.5,100,"f-accent",3)+T(190+4.5*8.5,116,"9 cm")+T(190+3*8.5,76,"?","middle",14,"f-txt f-accent");
return svg(320,124,g,"triangle et sa réduction");};

const bars=(xs,ys,yl,xl,hi)=>{const M=Math.max(...ys),H=110,bw=Math.min(46,220/ xs.length),x0=60;let g=L(x0,130,310,130)+L(x0,130,x0,10);
for(let v=0;v<=M;v+=M>12?5:1)g+=L(x0-4,130-(v*H)/ M,x0,130-(v*H)/ M,"f-line",1)+T(x0-7,134-(v*H)/ M,v,"end",10);
xs.forEach((x,i)=>{const xc=x0+20+i*(bw+14);g+=`<rect x="${xc}" y="${130-(ys[i]*H)/ M}" width="${bw}" height="${(ys[i]*H)/ M}" class="${hi===i?"f-fill":"f-fill2"}"/>`+T(xc+bw/ 2,146,x,"middle",11);});
return svg(320,176,g+T(x0,6+2,yl,"start",10,"f-txt f-blue")+T(310,166,xl,"end",10,"f-txt f-blue"),"diagramme en colonnes");};

const pie=(a,lab)=>{const r=62,cx=160,cy=76;let g=`<circle cx="${cx}" cy="${cy}" r="${r}" class="f-soft" stroke="var(--ink)" stroke-width="1.4"/>`;
if(a>0&&a<360){const t=((a-90)*Math.PI)/ 180,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);g+=`<path d="M${cx},${cy} L${cx},${cy-r} A${r},${r} 0 ${a>180?1:0} 1 ${x.toFixed(1)},${y.toFixed(1)} Z" class="f-fill"/>`;}
return svg(320,156,g+T(cx,152,lab,"middle",12),"diagramme circulaire");};

Object.assign(ACTIVE,{

solides:{

retiens:{regle:"Prisme droit de base à \\(n\\) côtés : \\(n + 2\\) faces (dont les 2 bases), \\(2n\\) sommets, \\(3n\\) arêtes.",exemple:["Prisme à base triangulaire : 5 faces, 6 sommets, 9 arêtes","Base à 5 côtés : 10 sommets ; 30 arêtes : base à 10 côtés"]},
predict:{q:"Une tente a la forme d'un prisme couché, à base triangulaire. Combien de faces a ce solide ?",choices:["3","5","6"],good:1,
why:"3 faces rectangulaires (les deux pans du toit et le sol), plus les 2 bases triangulaires (l'avant et l'arrière) : 5 faces. On oublie souvent les bases."},
defis:["Ce prisme droit a une base à 5 côtés (un pentagone). Combien a-t-il de sommets ?","Ce prisme droit a une base à 6 côtés (un hexagone). Combien a-t-il d'arêtes ?","Un prisme droit a 30 arêtes. Combien de côtés a sa base ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>(s<2?prism(s?6:5):plain("Un prisme droit, des arêtes de trois sortes : celles de la base du bas, celles de la base du haut, et les arêtes verticales.")),
show:(x,s)=>(s<2?prism(s?6:5)+plain("tu proposes <b>"+nb(x)+"</b>"):(Number.isInteger(x)&&x>=3&&x<=12?prism(x,"base à "+x+" côtés : "+3*x+" arêtes"):"")+plain("base à "+nb(x)+" côtés → "+nb(x)+" + "+nb(x)+" + "+nb(x)+" = <b>"+nb(3*x)+"</b> arêtes (il en faut 30)")),
miss:(x,s)=>(s===0&&x===5?"5, c'est la base du haut : compte aussi les sommets du bas.":s===1&&x===12?"Tu as compté les deux bases : il manque les arêtes verticales.":s===2&&x===15?"Avec 15 côtés, la base du haut aurait déjà 15 arêtes, celle du bas 15 aussi…":""),
wins:[W(10,"5 sommets en haut, 5 en bas : 10 sommets (2 · 5)."),W(18,"6 arêtes en haut, 6 en bas, 6 verticales : 18 arêtes (3 · 6)."),W(10,"30 = 3 · 10 : la base a 10 côtés (10 en haut, 10 en bas, 10 verticales).")]}),
},
volpave:{

retiens:{regle:"Pavé : \\(V = a \\cdot b \\cdot c\\) (le nombre de cubes-unités). Cube : \\(V = a^3\\), aire totale \\(6a^2\\) (6 faces carrées).",exemple:["Pavé 8 × 5 × 3 cm : \\(V = 120\\ \\text{cm}^3\\)","Cube d'arête 5 cm : aire \\(6 \\cdot 25 = 150\\ \\text{cm}^2\\)"]},
predict:{q:"Combien de petits cubes de 1 cm d'arête faut-il pour construire un cube de 2 cm d'arête ?",choices:["4","6","8"],good:2,
why:"Deux étages de 2 · 2 = 4 cubes : 2 · 2 · 2 = 8. Le cube a 6 faces, mais il est fait de 8 petits cubes."},
defis:["Combien de cubes-unités forment ce pavé ?","Un pavé mesure 8 cm × 5 cm × 3 cm. Quel est son volume (en cm³) ?","Un cube a des arêtes de 5 cm. Quelle est l'aire totale de ses 6 faces (en cm²) ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[cuboid(4,3,2,true),cuboid(8,5,3,false,["8 cm","5 cm","3 cm"]),cubeNet("chaque arête : 5 cm")][s],
show:(x,s)=>[cuboid(4,3,2,true)+plain("un étage : 4 · 3 cubes ; il y a 2 étages · tu proposes <b>"+nb(x)+"</b>"),cuboid(8,5,3,true,["8 cm","5 cm","3 cm"])+plain("tu proposes <b>"+nb(x)+" cm³</b>"),cubeNet("chaque arête : 5 cm")+plain("6 faces carrées · tu proposes <b>"+nb(x)+" cm²</b>")][s],
miss:(x,s)=>(s===1&&x===16?"8 + 5 + 3 : on n'additionne pas, on compte des cubes : longueur · largeur · hauteur.":s===2&&x===125?"125 cm³, c'est le volume. Ici on veut l'aire : la surface des 6 faces.":s===2&&x===25?"25 cm², c'est une seule face. Combien de faces ?":""),
wins:[W(24,"4 · 3 = 12 cubes par étage, 2 étages : 24 cubes, donc 24 cm³ si les cubes ont 1 cm d'arête."),W(120,"8 · 5 · 3 = 120 cm³ : 40 cubes par étage, 3 étages."),W(150,"Une face : 5 · 5 = 25 cm² ; 6 faces : 150 cm². Une aire se mesure en cm², un volume en cm³.")]}),
},


fracrep:{

retiens:{regle:"Même dénominateur : la plus grande a le plus grand numérateur. Dénominateurs différents : on amplifie pour avoir le même dénominateur.",exemple:["\\(\\frac{2}{3} = \\frac{4}{6}\\)","\\(\\frac{3}{4} = \\frac{9}{12} < \\frac{10}{12} = \\frac{5}{6}\\)"]},
predict:{q:"Quelle fraction est la plus grande : 1/3 ou 1/4 ?",choices:["1/3","1/4","elles sont égales"],good:0,
why:"Partager en 3 donne de plus grosses parts que partager en 4 : 1/3 > 1/4, même si 4 est plus grand que 3."},
defis:["Place \\(\\frac{7}{4}\\) sur la droite graduée.","La droite est maintenant graduée en sixièmes. Place \\(\\frac{2}{3}\\).","En douzièmes, place la plus grande des deux fractions \\(\\frac{3}{4}\\) et \\(\\frac{5}{6}\\)."],
play(box,onWin){
const D=[4,6,12];
let step=0,k=1;
const draw=()=>{
const d=D[Math.min(step,2)],X=(v)=>20+(v*280)/ 2;
let g=L(14,50,306,50);
for(let i=0;i<=2*d;i++){const big=i%d===0;g+=L(X(i/ d),big?40:45,X(i/ d),big?60:55,"f-line",big?1.8:1);if(big)g+=T(X(i/ d),78,i/ d,"middle",13);}
g+=`<circle cx="${X(k/ d)}" cy="50" r="7" class="f-dot"/>`+T(X(k/ d),26,k+"/"+d,"middle",13,"f-txt f-accent");
const ent=k%d===0?" = "+k/ d:"",enc=k%d?" · entre "+Math.floor(k/ d)+" et "+(Math.floor(k/ d)+1):"";
box.innerHTML=svg(320,88,g,"droite graduée de 0 à 2 en "+d+"es")+`<label class="dyn-ctl"><input type="range" min="0" max="${2*d}" step="1" value="${k}" aria-label="déplacer le point"><span class="small muted">Fais glisser le point sur la droite.</span></label>
            <div class="act-out">Le point est sur <b>${k}/${d}</b>${ent}${enc}</div>`;
const inp=box.querySelector("input");
inp.oninput=()=>{k=+inp.value;draw();box.querySelector("input").focus();check();};
};
const check=()=>{
if(step===0&&k===7){onWin(0,"7/4 = 4/4 + 3/4 = 1 + 3/4 : entre 1 et 2.");step=1;k=1;draw();}
else if(step===1&&k===4){onWin(1,"2/3 = 4/6 : on a coupé chaque tiers en 2. Même point, autre écriture.");step=2;k=1;draw();}
else if(step===2&&k===10){onWin(2,"5/6 = 10/12 et 3/4 = 9/12 : avec le même dénominateur, on compare les numérateurs. 5/6 > 3/4.");step=3;}
else if(step===2&&k===9)$hint(box,"9/12 = 3/4. Et 5/6, c'est combien de douzièmes ?");
else if(step===0&&k===4)$hint(box,"4/4, c'est 1. Il faut 7 quarts.");
};
draw();
},
},
fracsimp:{

retiens:{exemple:["\\(\\frac{3}{4} = \\frac{9}{12}\\) (amplifiée par 3)","\\(\\frac{12}{18} = \\frac{2}{3}\\) (simplifiée par 6)"],piege:"\\(\\frac{12}{18} = \\frac{6}{9}\\) est simplifiée, mais pas encore irréductible."},
predict:{q:"Compare 2/3 et 4/6.",choices:["2/3 est plus grand","elles sont égales","4/6 est plus grand"],good:1,
fig:svg(320,64,(()=>{let g="";for(const[a,b,y]of[[2,3,6],[4,6,36]])for(let i=0;i<b;i++)g+=`<rect x="${20+(i*280)/ b}" y="${y}" width="${280/ b}" height="22" class="${i<a?"f-fill":"f-soft"}" style="stroke:var(--ink);stroke-width:1.2"/>`;return g;})(),"barres 2 sur 3 et 4 sur 6"),
why:"Si on coupe chaque tiers en 2, on obtient des sixièmes : 2 tiers = 4 sixièmes. Même quantité, autre écriture."},
defis:["Découpe les parts pour écrire \\(\\frac{3}{4}\\) avec le dénominateur 12.","Regroupe les parts pour rendre \\(\\frac{12}{18}\\) irréductible.","Passe de \\(\\frac{6}{8}\\) à \\(\\frac{9}{12}\\)."],
play(box,onWin){
const S=[[3,4],[12,18],[6,8]];
let step=0,a=3,b=4,hist=["3/4"];
const reset=()=>{[a,b]=S[Math.min(step,2)];hist=[a+"/"+b];};
const draw=(msg)=>{
let g="";
for(let i=0;i<b;i++)g+=`<rect x="${20+(i*280)/ b}" y="8" width="${280/ b}" height="34" class="${i<a?"f-fill":"f-soft"}" style="stroke:var(--ink);stroke-width:${b>24?0.6:1.2}"/>`;
box.innerHTML=svg(320,50,g,a+" parts coloriées sur "+b)+`<div class="act-out" style="text-align:center"><b>${hist.join(" = ")}</b></div>
            <div class="small muted">Découpe chaque part en</div><div class="seg">${[2,3,4,5].map((k)=>`<button type="button" data-cut="${k}"${b*k>48?" disabled":""}>${k}</button>`).join("")}</div>
            <div class="small muted">Regroupe les parts par</div><div class="seg">${[2,3,5].map((k)=>`<button type="button" data-grp="${k}">${k}</button>`).join("")}</div>
            <button type="button" class="btn-ghost small" data-reset>Recommencer</button>`;
box.querySelectorAll("[data-cut]").forEach((el)=>(el.onclick=()=>{const k=+el.dataset.cut;a*=k;b*=k;hist.push(a+"/"+b);draw();check();}));
box.querySelectorAll("[data-grp]").forEach((el)=>(el.onclick=()=>{const k=+el.dataset.grp;
if(a%k||b%k){draw();$hint(box,"Impossible : il faut pouvoir regrouper les "+a+" parts coloriées ET les "+b+" parts en paquets de "+k+".");return;}
a/=k;b/=k;hist.push(a+"/"+b);draw();check();}));
box.querySelector("[data-reset]").onclick=()=>{reset();draw();};
if(msg)$hint(box,msg);
};
const check=()=>{
if(step===0){if(a===9&&b===12){onWin(0,"3/4 = 9/12 : on a multiplié le numérateur ET le dénominateur par 3 (amplifier).");step=1;reset();draw();}else if(12%b)draw(b+" ne divise pas 12 : en découpant encore, tu n'arriveras jamais à 12 parts. Recommence.");}
else if(step===1){if(gcd(a,b)===1){onWin(1,"12/18 = 2/3 : on a divisé par 2 puis par 3, donc par 6 (le PGDC de 12 et 18). On ne peut plus simplifier.");step=2;reset();draw();}else if(b<18)draw(a+"/"+b+" est simplifiée, mais on peut encore regrouper.");}
else if(step===2&&a===9&&b===12){onWin(2,"6/8 = 3/4 = 9/12 : on simplifie par 2, puis on amplifie par 3. Les trois fractions sont égales.");step=3;}
};
draw();
},
},
fracper:{

retiens:{exemple:["\\(\\frac{8}{3} = 2{,}666\\ldots\\)","\\(1{,}222\\ldots = 1 + \\frac{2}{9} = \\frac{11}{9}\\)"]},
garde:[0,2],
predict:{q:"Combien vaut 1 ÷ 3 ?",choices:["0,3","0,33","0,333… (des 3 sans fin)"],good:2,
why:"En posant 1 ÷ 3, le reste 1 revient à chaque étape : le chiffre 3 se répète sans fin. 0,33 = 33/100 est un peu plus petit que 1/3."},
defis:["Calcule 8 ÷ 3. Quel chiffre se répète sans fin après la virgule ?","Calcule 5 ÷ 11. Quel groupe de deux chiffres se répète ? (écris-le comme un nombre)","On sait que \\(0{,}111\\ldots = \\frac{1}{9}\\). Écris \\(1{,}222\\ldots\\) comme une fraction de dénominateur 9 : quel est son numérateur ?"],
play:hunt({ask:true,label:"Ta réponse",
show:(x,s)=>plain(["8 ÷ 3 = 2, reste 2. On ajoute un 0 : 20 ÷ 3 = ? reste ? Le même reste revient-il ?","5 ÷ 11 = 0, reste 5. 50 ÷ 11 = 4, reste 6. Puis 60 ÷ 11 = ? reste ? … jusqu'à retrouver le reste 5.","1,222… = 1 + 0,222… ; et 0,222… = 2 · 0,111… = 2/9. Combien de neuvièmes dans 1 ?"][s]),

miss:(x,s)=>([0,2][s]===2&&x===12?"1,222… n'est pas 12/9 : 12/9 = 1,333…":[0,2][s]===2&&x===2?"2/9 = 0,222… : il manque l'unité, 1 = 9/9.":""),
wins:[W(6,"8 ÷ 3 = 2,666… : le reste 2 revient sans cesse, le 6 se répète."),W(45,"5 ÷ 11 = 0,454545… : les restes 5 et 6 alternent, la période est 45."),W(11,"1,222… = 9/9 + 2/9 = 11/9.")]}),
},


proptab:{
predict:{q:"Un taxi coûte 6 CHF au départ, puis 2 CHF par km. Le prix est-il proportionnel au nombre de km ?",choices:["Oui","Non"],good:1,
why:"1 km coûte 6 + 2 = 8 CHF ; 2 km coûtent 6 + 4 = 10 CHF, pas le double (16 CHF). Il n'y a pas un nombre fixe par lequel multiplier : ce n'est pas proportionnel."},
defis:["Le tableau est proportionnel. Par quel nombre multiplie-t-on la 1re ligne pour obtenir la 2e ?","Une piste mesure 0,4 km : complète le tableau.","Sans chercher le coefficient : 6 cahiers coûtent 15 CHF et 4 cahiers 10 CHF. Combien coûtent 10 cahiers ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[table("Masse (kg)","Prix (CHF)",[4,6,10],[14,21,35])+plain("4 · "+q()+" = 14"),table("Tours","Distance (km)",[1,5,8],["0,4",2,q()]),table("Cahiers","Prix (CHF)",[6,4,10],[15,10,q()])][s],
show:(x,s)=>[table("Masse (kg)","Prix (CHF)",[4,6,10],[14,21,35])+plain("4 · "+q(x)+" = "+nb(4*x)+" ; 6 · "+q(x)+" = "+nb(6*x)),table("Tours","Distance (km)",[1,5,8],["0,4",2,q(x)])+plain("1 tour → 0,4 km"),table("Cahiers","Prix (CHF)",[6,4,10],[15,10,q(x)])+plain("Regarde la 1re ligne : 6 + 4 = 10.")][s],
miss:(x,s)=>(s===0&&x===10?"14 − 4 = 10 est une différence. On cherche un facteur : 14 ÷ 4.":s===1&&x===5?"On n'ajoute pas 3 : on multiplie par 0,4.":""),
wins:[W(3.5,"14 ÷ 4 = 3,5 ; vérifie : 6 · 3,5 = 21 et 10 · 3,5 = 35. Le coefficient est 3,5."),W(3.2,"8 · 0,4 = 3,2 km (et 5 · 0,4 = 2 km)."),W(25,"6 + 4 = 10 cahiers, donc 15 + 10 = 25 CHF : dans un tableau proportionnel, on peut additionner des colonnes.")]}),
},
prop:{

retiens:{piege:"Deux croissants de plus ne coûtent pas 2 CHF de plus : passe par le prix d'un croissant."},
predict:{q:"4 croissants coûtent 6 CHF. Combien coûtent 6 croissants ?",choices:["8 CHF","9 CHF","12 CHF"],good:1,
why:"1 croissant coûte 6 ÷ 4 = 1,50 CHF, donc 6 croissants : 6 · 1,50 = 9 CHF. Deux croissants de plus ne coûtent pas 2 CHF de plus."},
defis:["5 m de tissu coûtent 42 CHF. Combien coûte 1 m ?","Combien coûtent 8 m de ce tissu ?","Une voiture consomme 6,3 L d'essence pour 90 km. Combien pour 250 km ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[flow([["5 m","42 CHF"],["1 m","? CHF"],["",""]],["÷ 5",""],["÷ 5",""]),flow([["5 m","42 CHF"],["1 m","8,4 CHF"],["8 m","? CHF"]],["÷ 5","· 8"],["÷ 5","· 8"]),flow([["90 km","6,3 L"],["10 km","…"],["250 km","? L"]],["÷ 9","· 25"],["÷ 9","· 25"])][s],
show:(x,s)=>[flow([["5 m","42 CHF"],["1 m",nb(x)+" CHF"],["",""]],["÷ 5",""],["÷ 5",""],1)+plain("vérifie : 5 · "+nb(x)+" = "+nb(5*x)+" (il faut 42)"),flow([["5 m","42 CHF"],["1 m","8,4 CHF"],["8 m",nb(x)+" CHF"]],["÷ 5","· 8"],["÷ 5","· 8"],2),flow([["90 km","6,3 L"],["10 km","…"],["250 km",nb(x)+" L"]],["÷ 9","· 25"],["÷ 9","· 25"],2)+plain("pour 10 km : 6,3 ÷ 9 = ?")][s],
miss:(x,s)=>(s===1&&x===45?"On n'ajoute pas 3 m → 3 CHF : 8 m, c'est 8 fois 1 m.":s===2&&Math.abs(x-166.3)<1e-6?"On n'ajoute pas 160 : on passe par 10 km, puis on multiplie.":""),
wins:[W(8.4,"42 ÷ 5 = 8,40 CHF le mètre : on passe par l'unité."),W(67.2,"8 · 8,40 = 67,20 CHF."),W(17.5,"6,3 ÷ 9 = 0,7 L pour 10 km, puis 0,7 · 25 = 17,5 L. On peut passer par 10 km au lieu de 1 km.")]}),
},
change:{
predict:{q:"Ce jour-là, 1 EUR vaut 0,95 CHF. Tu changes 100 EUR. Tu reçois…",choices:["plus de 100 CHF","moins de 100 CHF","exactement 100 CHF"],good:1,
why:"Chaque euro vaut 0,95 CHF, un peu moins qu'un franc : 100 EUR = 100 · 0,95 = 95 CHF."},
defis:["Avec 1 EUR = 0,95 CHF : combien de francs reçois-tu pour 60 EUR ?","Combien d'euros reçois-tu pour 76 CHF ?","Un vélo coûte 420 EUR en France et 410 CHF en Suisse. Combien coûte le vélo français en francs ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[chg(60,null),chg(null,76),chg(420,null)][s],
show:(x,s)=>[chg(60,x,"c")+plain("60 EUR → "+nb(x)+" CHF"),chg(x,76,"e")+plain(nb(x)+" EUR → 76 CHF ; vérifie : "+nb(x)+" · 0,95 = "+nb(x*0.95)),chg(420,x,"c")+plain("420 EUR → "+nb(x)+" CHF")][s],
miss:(x,s)=>(s===0&&Math.abs(x-60/ 0.95)<0.01?"Tu as divisé : des euros vers les francs, on multiplie par 0,95.":s===1&&Math.abs(x-72.2)<1e-6?"Tu as multiplié : des francs vers les euros, on divise par 0,95.":s===2&&Math.abs(x-420/ 0.95)<0.01?"Des euros vers les francs : on multiplie par 0,95.":""),
wins:[W(57,"60 · 0,95 = 57 CHF : moins de francs que d'euros, car l'euro vaut moins d'un franc."),W(80,"76 ÷ 0,95 = 80 EUR ; vérifie : 80 · 0,95 = 76."),W(399,"420 · 0,95 = 399 CHF : 11 CHF de moins qu'en Suisse (410 CHF).")]}),
},
agrand:{
predict:{q:"On agrandit un rectangle de 4 cm sur 2 cm. Sa longueur passe de 4 cm à 6 cm. Sa largeur devient…",choices:["4 cm","3 cm","2,5 cm"],good:1,
why:"La longueur est multipliée par 6 ÷ 4 = 1,5 ; la largeur aussi : 2 · 1,5 = 3 cm. Ajouter 2 cm partout (largeur 4 cm) déformerait le rectangle."},
defis:["Une photo de 10 cm sur 15 cm est agrandie : le côté de 10 cm devient 25 cm. Quel est le facteur d'agrandissement ?","Avec ce facteur, que devient le côté de 15 cm ?","Un triangle de côtés 12 cm, 10 cm et 8 cm est réduit : le côté de 12 cm devient 9 cm. Que devient le côté de 8 cm ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[rects(10,15,25,0,["10 cm","15 cm","25 cm",""],3.8),rects(10,15,25,0,["10 cm","15 cm","25 cm","?"],3.8),tri(0,[])][s],
show:(x,s)=>[rects(10,15,10*x,15*x,["10 cm","15 cm",nb(10*x)+" cm",""],3.8)+plain("10 · "+nb(x)+" = "+nb(10*x)+" cm (il faut 25 cm)"),rects(10,15,25,x,["10 cm","15 cm","25 cm",nb(x)+" cm"],3.8)+plain("la photo est-elle déformée ?"),tri(x/ 8,["9 cm",nb(x)+" cm",""])+plain("12 cm → 9 cm : facteur 9 ÷ 12 = ?")][s],
miss:(x,s)=>(s===0&&x===15?"25 − 10 = 15 est une différence : un agrandissement multiplie.":s===1&&x===30?"On n'ajoute pas 15 cm : on multiplie par le facteur.":s===2&&x===5?"On n'enlève pas 3 cm : on multiplie par le facteur 9 ÷ 12.":""),
wins:[W(2.5,"25 ÷ 10 = 2,5 : plus grand que 1, c'est un agrandissement."),W(37.5,"15 · 2,5 = 37,5 cm : la photo garde sa forme."),W(6,"Facteur 9 ÷ 12 = 0,75 (plus petit que 1 : réduction) ; 8 · 0,75 = 6 cm.")]}),
},


symetries:{
predict:{q:"Par la symétrie d'axe Oy (l'axe vertical), le point A(4 ; 1) a pour image…",choices:["(−4 ; 1)","(4 ; −1)","(−4 ; −1)"],good:0,
why:"L'axe vertical joue le rôle d'un miroir : le point passe de l'autre côté, à la même distance (4 carreaux) et à la même hauteur (1). Seule l'abscisse change de signe."},
defis:["Touche l'image de B(−2 ; 3) par la symétrie d'axe Ox (l'axe horizontal).","Touche l'image de C(3 ; 2) par la symétrie de centre O.","Touche l'image de D(−1 ; −2) par la translation « 4 à droite, 3 en haut »."],
play(box,onWin){
const Pts=[[-2,3,"B"],[3,2,"C"],[-1,-2,"D"]],Img=[[-2,-3],[-3,-2],[3,1]];
const Hint=["Le miroir est l'axe horizontal : même abscisse, et la même distance à l'axe, de l'autre côté.","O est le milieu du segment entre le point et son image : même distance à O, à l'opposé.","Compte 4 carreaux vers la droite, puis 3 vers le haut."];
let step=0,tap=null;const done=[];
const draw=()=>{
const s=Math.min(step,2),u=25,X=(v)=>160+v*u,Y=(v)=>150-v*u;
let g="";
for(let v=-5;v<=5;v++)g+=L(X(v),Y(-5),X(v),Y(5),"grid",1)+L(X(-5),Y(v),X(5),Y(v),"grid",1);
g+=L(X(-5.6),Y(0),X(5.6),Y(0),s===0&&step<3?"f-accent":"f-line",s===0&&step<3?2.6:1.4)+L(X(0),Y(5.6),X(0),Y(-5.6),"f-line",1.4)+T(X(5.6),Y(0)-6,"x","end",11)+T(X(0)+6,Y(5.6)+4,"y","start",11)+T(X(0)-5,Y(0)+14,"O","end",11);
if(s===1&&step<3)g+=`<circle cx="${X(0)}" cy="${Y(0)}" r="5" class="f-dot"/>`;
if(s===2&&step<3){const[a,b]=Pts[2];g+=`<path d="M${X(a)},${Y(b)} L${X(a+4)},${Y(b)} L${X(a+4)},${Y(b+3)}" class="f-blue" fill="none" stroke-width="1.4" stroke-dasharray="4 3"/>`;}
for(const[P,Q]of done)g+=L(X(P[0]),Y(P[1]),X(Q[0]),Y(Q[1]),"f-line",1,true)+`<circle cx="${X(P[0])}" cy="${Y(P[1])}" r="4" class="f-fill2"/><circle cx="${X(Q[0])}" cy="${Y(Q[1])}" r="4" class="f-fill2"/>`+T(X(Q[0])+6,Y(Q[1])-6,P[2]+"'","start",11);
if(step<3){const[a,b,n]=Pts[s];g+=`<circle cx="${X(a)}" cy="${Y(b)}" r="6" class="f-fill"/>`+T(X(a)+8,Y(b)-8,n+"("+String(a).replace("-","−")+" ; "+String(b).replace("-","−")+")","start",12,"f-txt f-blue");}
if(tap)g+=`<circle cx="${X(tap[0])}" cy="${Y(tap[1])}" r="6" class="f-dot"/>`;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)g+=`<circle class="act-pt" data-x="${a}" data-y="${b}" cx="${X(a)}" cy="${Y(b)}" r="11" fill="transparent" style="cursor:pointer"/>`;
box.innerHTML=svg(320,300,g,"quadrillage, repère de −5 à 5")+`<div class="act-out">${tap?"Tu as touché ("+String(tap[0]).replace("-","−")+" ; "+String(tap[1]).replace("-","−")+")":"Touche un nœud du quadrillage."}</div>`;
box.querySelectorAll(".act-pt").forEach((el)=>(el.onclick=()=>{tap=[+el.dataset.x,+el.dataset.y];check();}));
};
const check=()=>{
if(step>2)return;
const[a,b]=Img[step];
if(tap[0]===a&&tap[1]===b){
const P=Pts[step];done.push([P,Img[step]]);tap=null;
const m=["B(−2 ; 3) → B'(−2 ; −3) : l'abscisse reste, l'ordonnée change de signe.","C(3 ; 2) → C'(−3 ; −2) : les deux coordonnées changent de signe.","D(−1 ; −2) → D'(3 ; 1) : on ajoute 4 à l'abscisse et 3 à l'ordonnée."][step];
step++;draw();onWin(step-1,m);
}else{draw();$hint(box,Hint[step]);}
};
draw();
},
},


diagr:{
predict:{q:"Trois notes : 6 ; 6 ; 3. Quelle est la moyenne ?",choices:["4,5","5","6"],good:1,
why:"(6 + 6 + 3) ÷ 3 = 15 ÷ 3 = 5. Le 6 compte deux fois : ce n'est pas (6 + 3) ÷ 2 = 4,5."},
defis:["Points marqués par une joueuse de basket en 4 matchs : calcule sa moyenne par match.","Notes d'un test : 3 élèves ont 4, 5 élèves ont 5 et 2 élèves ont 6. Quelle est la moyenne de la classe ?","Sur 24 élèves, 9 viennent à vélo. Quel angle (en degrés) mesure le secteur « vélo » du diagramme circulaire ?"],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[bars(["match 1","match 2","match 3","match 4"],[12,18,9,21],"points",""),bars(["4","5","6"],[3,5,2],"élèves","note"),pie(0,"24 élèves : secteur « vélo » ?")][s],
show:(x,s)=>[bars(["match 1","match 2","match 3","match 4"],[12,18,9,21],"points","")+plain("tu proposes <b>"+nb(x)+"</b> · total des points ÷ nombre de matchs"),bars(["4","5","6"],[3,5,2],"élèves","note")+plain("tu proposes <b>"+nb(x)+"</b> · somme de toutes les notes ÷ nombre d'élèves"),pie(x,"secteur de "+nb(x)+"° · le cercle entier : 360°")][s],
miss:(x,s)=>(s===1&&x===5?"(4 + 5 + 6) ÷ 3 = 5 oublie les effectifs : 3 notes de 4, 5 notes de 5, 2 notes de 6.":s===1&&Math.abs(x-49/ 3)<0.01?"On divise par le nombre d'élèves (10), pas par le nombre de notes différentes (3).":s===2&&x===9?"9 élèves sur 24 : quelle part des 360° ?":""),
wins:[W(15,"12 + 18 + 9 + 21 = 60 points ; 60 ÷ 4 = 15 points par match."),W(4.9,"3 · 4 + 5 · 5 + 2 · 6 = 49 ; 49 ÷ 10 élèves = 4,9."),W(135,"9/24 de 360° : 360 ÷ 24 = 15° par élève, 9 · 15 = 135°.")]}),
},
});
})();








(function(){

const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const plain=(html)=>`<div class="act-out">${html}</div>`;
const T=(x,y,s,a="middle",sz=12,cls="f-txt")=>`<text x="${+(+x).toFixed(1)}" y="${+(+y).toFixed(1)}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.ask?null:o.start,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
const ctl=o.ask?actAnswerHtml(o.label||"Ta réponse"):actStepper(o.label||"x",nb(x),"x");
box.innerHTML=fig+ctl+(o.note?`<div class="small muted">${o.note}</div>`:"");
if(o.ask){
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");
const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/\s/g,""));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,o.miss||"Pas encore : regarde la figure, puis recalcule.");};
actAnswerBind(box,go);
}else box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;if(o.ask)x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-9?msg:"");
const R=(x,y,w,h,cls,sw=0.8)=>`<rect x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" width="${+w.toFixed(1)}" height="${+h.toFixed(1)}" class="${cls}" stroke="var(--ink)" stroke-width="${sw}"/>`;





const X0=100,YB=142,UQ=15,UC=11;
const square=(n,cls)=>{let g=`<rect x="${X0}" y="${YB-8*UQ}" width="${8*UQ}" height="${8*UQ}" fill="none" stroke="var(--ink-soft)" stroke-dasharray="3 3"/>`;
for(let i=0;i<n;i++)for(let j=0;j<n;j++)g+=`<rect x="${X0+i*UQ}" y="${YB-(j+1)*UQ}" width="${UQ}" height="${UQ}" class="${cls}" stroke="var(--ink)" stroke-width="0.4"/>`;
return g;};
const cube=(n,cls)=>{const u=UC,dx=5.5,dy=-4.4,x0=X0,y0=YB,a=n*u,top=y0-a;
const P=(pts)=>pts.map((p)=>p.map((v)=>+v.toFixed(1)).join(",")).join(" ");
const ln=(x1,y1,x2,y2)=>`<line x1="${+x1.toFixed(1)}" y1="${+y1.toFixed(1)}" x2="${+x2.toFixed(1)}" y2="${+y2.toFixed(1)}" stroke="var(--ink)" stroke-width="0.4"/>`;
let g=`<polygon points="${P([[x0,top],[x0+a,top],[x0+a+n*dx,top+n*dy],[x0+n*dx,top+n*dy]])}" class="${cls}" opacity="0.55" stroke="var(--ink)" stroke-width="0.8"/>`
+`<polygon points="${P([[x0+a,y0],[x0+a,top],[x0+a+n*dx,top+n*dy],[x0+a+n*dx,y0+n*dy]])}" class="${cls}" opacity="0.75" stroke="var(--ink)" stroke-width="0.8"/>`
+R(x0,top,a,a,cls);
for(let i=1;i<n;i++)g+=ln(x0+i*u,top,x0+i*u,y0)+ln(x0,top+i*u,x0+a,top+i*u)
+ln(x0+i*u,top,x0+i*u+n*dx,top+n*dy)+ln(x0+i*dx,top+i*dy,x0+a+i*dx,top+i*dy)
+ln(x0+a+i*dx,y0+i*dy,x0+a+i*dx,top+i*dy)+ln(x0+a,top+i*u,x0+a+n*dx,top+i*u+n*dy);
return g;};



const rect28=(x)=>{const k=34,a=k*Math.SQRT2,b=k*Math.sqrt(8),x0=100,y0=6+b;
return svg(320,172,R(x0-a,y0,a,a,"f-soft")+T(x0-a/ 2,y0+a/ 2+4,"aire 2","middle",11)
+R(x0,y0-b,b,b,"f-soft")+T(x0+b/ 2,y0-b/ 2+4,"aire 8","middle",11)
+R(x0,y0,b,a,"f-fill2",1.4)+T(x0+b/ 2,y0+a/ 2+4,x===null?"aire ?":"aire "+nb(x),"middle",12,"f-txt f-accent")
+T(x0+b+6,y0+a/ 2+4,"√2","start")+T(x0+b/ 2,y0+a+15,"√8"),"rectangle de côtés √2 et √8");};

const sq72=(x)=>{const S=120,u=S/ 6,x0=90,y0=6;let g=R(x0,y0,S,S,"f-soft",1.4);
if(x!==null&&Number.isInteger(x)&&x>=1&&x<=7){
for(let i=0;i<x;i++)for(let j=0;j<x;j++)g+=`<rect x="${x0+i*u}" y="${y0+j*u}" width="${u}" height="${u}" class="f-fill2" stroke-width="1"/>`;
g+=T(x0+u/ 2,y0+u/ 2+4,"2","middle",10);}
return svg(320,166,g+T(x0+S/ 2,y0+S+16,"aire 72")+T(x0+S+22,y0+S/ 2+4,"côté a√2","start",11),"carré d'aire 72");};

const seg3=(x)=>{const k=26,s3=k*Math.sqrt(3),x0=20,l1=k*Math.sqrt(12),l2=k*Math.sqrt(27);
const ln=(a,b,y1,y2,cls,w)=>`<line x1="${+a.toFixed(1)}" y1="${y1}" x2="${+b.toFixed(1)}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;
let g=ln(x0,x0+l1,30,30,"f-line",4)+ln(x0+l1,x0+l1+l2,30,30,"f-accent",4)+T(x0+l1/ 2,20,"√12")+T(x0+l1+l2/ 2,20,"√27");
if(x!==null&&Number.isInteger(x)&&x>=1&&x<=12){const L=Math.min(x*s3,290);g+=ln(x0,x0+L,64,64,"f-line",4);
for(let i=0;i<=x&&i*s3<=290;i++)g+=ln(x0+i*s3,x0+i*s3,57,71,"f-line",1.2);
g+=T(x0,88,nb(x)+" fois √3","start",11);}
return svg(320,96,g,"segments de longueurs √12 et √27");};





const ligne100=(x)=>{const X=(v)=>20+((v+130)/ 130)*280,y=46;
let g=`<line x1="${X(-130)}" y1="${y}" x2="${X(0)}" y2="${y}" class="f-line" stroke-width="1.4"/>`;
for(let v=-130;v<=0;v+=10)g+=`<line x1="${X(v)}" y1="${y-4}" x2="${X(v)}" y2="${y+4}" class="f-line" stroke-width="0.8"/>`;
for(const v of[-120,-80,-40,0])g+=T(X(v),y+18,nb(v),"middle",10);
g+=`<line x1="${X(-100)}" y1="${y-12}" x2="${X(-100)}" y2="${y+4}" class="f-accent" stroke-width="2"/>`+T(X(-100),y-16,"−100","middle",12,"f-txt f-accent");
if(x!==null&&isFinite(x)){const c=x**3;if(c>=-130&&c<=0)g+=`<circle cx="${X(c).toFixed(1)}" cy="${y}" r="5" class="f-fill2" stroke="var(--ink)" stroke-width="0.8"/>`+T(X(c),y+34,"("+nb(x)+")³ = "+nb(+c.toFixed(2)),"middle",11);
else g+=T(160,y+34,"("+nb(x)+")³ = "+nb(+c.toFixed(2))+(c<-130?" : trop loin à gauche":" : à droite de 0"),"middle",11);}
return svg(320,90,g,"droite graduée de −130 à 0, avec −100 marqué");};

Object.assign(ACTIVE,{


rac:{
predict:{q:"Combien vaut \\(\\sqrt{9 + 16}\\) ?",choices:["7","5","25"],good:1,why:"On calcule d'abord sous la racine : \\(\\sqrt{25} = 5\\). Ce n'est pas \\(\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7\\) !"},
defis:["Tire le coin du carré jusqu'à une aire de 49.","Maintenant c'est un cube : tire son coin jusqu'à un volume de 125.","Retour au carré : quel est le plus grand côté entier dont l'aire reste sous 50 ?"],
play:(()=>{
const u=(s)=>(s===1?UC:UQ);
const o={W:320,H:150,aria:"carré ou cube qui grandit",
note:(st,s)=>"Tire le coin rouge du "+(s===1?"cube":"carré")+" (ou flèches du clavier).",
init:(s)=>({n:s===1?2:3}),
handles:(st,s)=>[{x:X0+st.n*u(s),y:YB-st.n*u(s),label:(s===1?"arête ":"côté ")+st.n,role:"slider",color:"var(--margin)"}],
move:(st,k,p,s)=>{st.n=MANIP.clamp(Math.round((p.x-X0+YB-p.y)/(2*u(s))),1,8);},
nudge:(st,k,dx,dy)=>{st.n=MANIP.clamp(st.n+dx+dy,1,8);},
draw:(st,s)=>(s===1?cube(st.n,"f-fill"):square(st.n,s===2&&st.n*st.n>50?"f-fill2":"f-fill")),
out:(st,s)=>{const n=st.n;return s===1?"arête "+n+" → volume "+n+"³ = "+n+" · "+n+" · "+n+" = <b>"+n**3+"</b>"
:"côté "+n+" → aire "+n+"² = <b>"+n*n+"</b>"+(s===2?(n*n<50?" (sous 50)":" (dépasse 50)"):"");},
hint:(st,s)=>(s===2?(st.n*st.n>50?"Trop grand : l'aire dépasse 50.":"L'aire reste sous 50 : peux-tu agrandir encore ?"):""),
goal:[(st)=>(st.n===7?"Côté 7 : 7² = 49, donc √49 = 7. La racine carrée donne le côté du carré.":""),
(st)=>(st.n===5?"Arête 5 : 5 · 5 · 5 = 125, donc ∛125 = 5. La racine cubique donne l'arête du cube.":""),
(st)=>(st.n===7?"7² = 49 < 50 < 64 = 8², donc √50 est entre 7 et 8.":"")],
ask:[{q:"Un carré a une aire de 81. Combien mesure son côté ?",ans:9,ok:"9 · 9 = 81, donc √81 = 9.",no:"Cherche le nombre qui, multiplié par lui-même, donne 81."},
{q:"Un cube a un volume de 64. Combien mesure son arête ?",ans:4,ok:"4 · 4 · 4 = 64, donc ∛64 = 4.",no:"Cherche le nombre qui, multiplié trois fois par lui-même, donne 64."},
{q:"√30 est entre deux entiers consécutifs. Tape le plus petit.",ans:5,ok:"5² = 25 < 30 < 36 = 6² : √30 est entre 5 et 6.",no:"Cherche les carrés parfaits autour de 30."}]};
let f;return(box,onWin)=>(f=f||manipLesson(o))(box,onWin);
})(),
},
racprop:{

retiens:{regle:"\\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\) (\\(a, b\\) positifs). Pour simplifier, on sort le plus grand carré parfait : \\(\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}\\). On additionne seulement des racines semblables : \\(2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\). La racine cubique suit la même règle pour le produit : \\(\\sqrt[3]{a} \\cdot \\sqrt[3]{b} = \\sqrt[3]{ab}\\). Pour encadrer une racine cubique, on cherche les cubes voisins : \\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(-5 < \\sqrt[3]{-100} < -4\\).",exemple:["\\(\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4\\).","\\(\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\).","\\(\\sqrt[3]{2} \\cdot \\sqrt[3]{4} = \\sqrt[3]{8} = 2\\)."]},
predict:{q:"Laquelle de ces égalités est vraie ?",choices:["\\(\\sqrt{9} \\cdot \\sqrt{16} = \\sqrt{9 \\cdot 16}\\)","\\(\\sqrt{9} + \\sqrt{16} = \\sqrt{9 + 16}\\)","les deux"],good:0,
why:"\\(\\sqrt{9} \\cdot \\sqrt{16} = 3 \\cdot 4 = 12\\), et \\(\\sqrt{144} = 12\\) aussi. Mais \\(\\sqrt{9} + \\sqrt{16} = 7\\), alors que \\(\\sqrt{25} = 5\\). La racine d'un produit est le produit des racines ; pour une somme, ça ne marche pas."},
defis:["Le rectangle a pour côtés \\(\\sqrt{2}\\) et \\(\\sqrt{8}\\). Calcule son aire \\(\\sqrt{2} \\cdot \\sqrt{8}\\).","Un carré a une aire de 72. Son côté s'écrit \\(a\\sqrt{2}\\) : trouve \\(a\\).","\\(\\sqrt{12} + \\sqrt{27} = a\\sqrt{3}\\) : trouve \\(a\\).","Encadrer : \\(\\sqrt[3]{-100}\\) est entre deux entiers consécutifs. Essaie des cubes et donne le plus petit des deux."],
play:hunt({ask:true,label:"Ta réponse",
blank:(s)=>[rect28(null),sq72(null),seg3(null),ligne100(null)][s],
show:(x,s)=>[rect28(x)+plain("tu proposes "+nb(x)+" ; "+nb(x)+"² = "+nb(x*x)+" (il faut 2 · 8 = 16)"),
sq72(x)+plain(nb(x)+" × "+nb(x)+" carrés d'aire 2 = "+nb(2*x*x)+" (il faut 72)"),
seg3(x)+plain("√12 + √27 ≈ 8,66 ; "+nb(x)+"√3 ≈ "+nb(+(x*Math.sqrt(3)).toFixed(2))),
ligne100(x)+plain("("+nb(x)+")³ = "+nb(x**3)+(x**3<=-100?" : en dessous de −100":" : au-dessus de −100")+(Number.isInteger(x)&&x<0?" ; et ("+nb(x+1)+")³ = "+nb((x+1)**3):""))][s],
wins:[W(4,"\\(\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{2 \\cdot 8} = \\sqrt{16} = 4\\). Le produit de deux racines est la racine du produit."),
W(6,"\\(72 = 36 \\cdot 2\\), donc \\(\\sqrt{72} = \\sqrt{36} \\cdot \\sqrt{2} = 6\\sqrt{2}\\). On sort le plus grand carré parfait (36 carrés d'aire 2)."),
W(5,"\\(\\sqrt{12} = 2\\sqrt{3}\\) et \\(\\sqrt{27} = 3\\sqrt{3}\\), donc la somme vaut \\(5\\sqrt{3}\\). On n'additionne que des racines semblables."),
W(-5,"\\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(4 < \\sqrt[3]{100} < 5\\). Avec le signe : \\(-5 < \\sqrt[3]{-100} < -4\\) (l'ordre s'inverse). Le plus petit est \\(-5\\).")]}),
},
});
})();



(function(){

const nb=(v)=>String(+(+v).toFixed(4)).replace(".",",").replace("-","−");
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const fr=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n).replace("-","−"):String(n).replace("-","−")+"/"+d;};
const SUP={"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹"};
const sup=(n)=>String(n).split("").map((c)=>SUP[c]||c).join("");
const ok=(good,low)=>(good?'<b class="act-ok">✓ égalité</b>':low?"trop petit":"trop grand");
const svg=(w,h,g,lab)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;





const hunt=(o)=>Object.assign(hunt0(o),{o,mk:hunt0});
const hunt0=(o)=>(box,onWin)=>{
let x=o.ask?null:o.start,step=0;
const draw=()=>{
const s=Math.min(step,o.wins.length-1),fig=x===null?(o.blank?o.blank(s):""):o.show(x,s);
const ctl=o.ask?(actAnswerHtml(o.label||"Ta réponse"))
:actStepper(o.label||"x",nb(x),"x");
box.innerHTML=fig+ctl+(o.note?`<div class="small muted">${o.note}</div>`:"");
if(o.ask){
const inp=box.querySelector(".act-in");if(x!==null)inp.value=nb(x).replace("−","-");const go=()=>{const v=Number(String(inp.value).replace(/,/g,".").replace("−","-").replace(/\s/g,"").replace(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/,(s,u,w)=>String(u/ w)));if(inp.value.trim()===""||!isFinite(v)){$hint(box,"Tape un nombre.");return;}x=v;draw();if(!check())$hint(box,o.miss||(box.querySelector("svg.fig")?"Pas encore : regarde la figure, puis recalcule.":"Pas encore : relis les calculs affichés, puis recalcule."));};
actAnswerBind(box,go);
}else box.querySelectorAll('[data-st="x"]').forEach((b)=>(b.onclick=()=>{x=Math.max(o.min,Math.min(o.max,+(x+ +b.dataset.d*(o.step||1)).toFixed(6)));draw();check();}));
};
const check=()=>{if(step>=o.wins.length)return false;const m=o.wins[step](x);if(m){onWin(step,m);step++;if(o.ask)x=null;draw();return true;}return false;};
draw();
};
const W=(target,msg)=>(x)=>(Math.abs(x-target)<1e-9?msg:"");

const bar=(a,b,n,y,cls)=>{const x0=20,w=280;let g=`<rect x="${x0}" y="${y}" width="${w}" height="18" class="f-soft" stroke="var(--ink)" stroke-width="1"/><rect x="${x0}" y="${y}" width="${(w*a)/ b}" height="18" class="${cls}"/>`;
if(n&&n<=60)for(let k=1;k<n;k++)g+=`<line x1="${x0+(w*k)/ n}" y1="${y}" x2="${x0+(w*k)/ n}" y2="${y+18}" class="f-line" stroke-width="0.6"/>`;
return g;};
const T=(x,y,s,a="middle",sz=12,cls="f-txt")=>`<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}" font-size="${sz}">${s}</text>`;
const L=(x1,y1,x2,y2,cls="f-line",w=1.6)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" stroke-width="${w}"/>`;

const line=(from,to)=>{const X=(v)=>160+v*12;let g=L(10,30,310,30);for(let v=-12;v<=12;v++)g+=L(X(v),26,X(v),34,"f-line",v%5?0.6:1.2)+(v%5?"":T(X(v),50,String(v).replace("-","−"),"middle",10));
if(from!==null)g+=`<circle cx="${X(from)}" cy="30" r="5" class="f-dot"/>`;if(to!==null&&Math.abs(to)<=12)g+=`<path d="M${X(from)},22 Q${(X(from)+X(to))/ 2},2 ${X(to)},22" class="f-accent" fill="none" stroke-width="2"/><circle cx="${X(to)}" cy="30" r="5" class="f-accent"/>`;
return svg(320,58,g,"droite graduée");};

const thal=(k,labs)=>{const A=[30,120],B=[290,140],C=[230,20],D=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k],E=[A[0]+(C[0]-A[0])*k,A[1]+(C[1]-A[1])*k];
let g=`<polygon points="${A} ${B} ${C}" class="f-shape"/>`+L(D[0],D[1],E[0],E[1],"f-accent",2.4)+T(A[0]-10,A[1]+4,"A")+T(B[0]+8,B[1]+4,"B")+T(C[0]+8,C[1],"C")+T(D[0],D[1]+16,"D")+T(E[0]-8,E[1]-6,"E");
const mid=(P,Q,dy)=>[(P[0]+Q[0])/ 2,(P[1]+Q[1])/ 2+dy];
for(const[k2,P,Q,dy]of[["AD",A,D,16],["DB",D,B,16],["AE",A,E,-8],["EC",E,C,-8],["DE",D,E,0],["BC",B,C,0]])if(labs[k2]){const[x,y]=mid(P,Q,dy);g+=T(x+(k2==="DE"||k2==="BC"?14:0),y,labs[k2],"middle",12,/\?/.test(labs[k2])?"f-txt f-accent":"f-txt");}
return svg(320,160,g,"configuration de Thalès");};
const plain=(html)=>`<div class="act-out">${html}</div>`;

Object.assign(ACTIVE,{
pct:{

retiens:{regle:"Une hausse de \\(p\\,\\%\\) multiplie par \\(1 + \\frac{p}{100}\\) ; une baisse de \\(p\\,\\%\\), par \\(1 - \\frac{p}{100}\\). Hausse en % : l'augmentation divisée par le prix de départ. Pour retrouver le prix de départ, on divise par le coefficient.",exemple:["De 50 à 60 CHF : \\(\\frac{10}{50} = 20\\,\\%\\) de hausse.","Après \\(+25\\,\\%\\), 100 CHF : départ \\(100 \\div 1{,}25 = 80\\) CHF.","\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) : \\(\\cdot 1{,}2 \\cdot 0{,}8 = \\cdot 0{,}96\\), soit \\(-4\\,\\%\\)."],piege:"\\(+20\\,\\%\\) puis \\(-20\\,\\%\\) ne ramène pas au prix de départ : la baisse porte sur un prix déjà augmenté."},
predict:{q:"Un prix augmente de 20 %, puis baisse de 20 %. Il est finalement…",choices:["égal au prix de départ","plus bas","plus haut"],good:1,why:"× 1,2 puis × 0,8 = × 0,96 : la baisse porte sur un prix déjà augmenté. Il baisse de 4 %."},
defis:["Prix de départ 100 CHF : prix après +20 % puis −20 % ?","Un prix passe de 50 à 60 CHF : hausse en % ?","Après une hausse de 25 %, un objet coûte 100 CHF. Prix de départ ?"],garde:[1,2],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["100 · 1,2 · 0,8","(60 − 50) ÷ 50","100 ÷ 1,25"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(96,"100 · 1,2 = 120, puis 120 · 0,8 = 96 CHF."),W(20,"10 ÷ 50 = 0,2 = 20 % : on divise par le prix de DÉPART."),W(80,"On divise par le coefficient 1,25 : 80 CHF (et non 100 − 25 % = 75).")]}),
},
racenc:{
predict:{q:"Entre quels entiers se trouve √50 ?",choices:["7 et 8","24 et 26","5 et 6"],good:0,why:"49 < 50 < 64, donc 7 < √50 < 8. La racine n'est pas la moitié !"},
defis:["Plus petit entier au-dessus de √50 ?","Combien d'entiers n vérifient 6 < √n < 7 ?","Plus grand entier n tel que √n < 10 ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["vérifie : "+nb(x)+"² = "+nb(x*x)+" (comparer à 50)","il faut 36 < n < 49 ; tu proposes "+nb(x),"vérifie : √"+nb(x)+" < 10 ⇔ "+nb(x)+" < 100"][s]),
wins:[W(8,"8² = 64 > 50 et 7² = 49 < 50."),W(12,"De 37 à 48 : 12 entiers."),W(99,"n < 100 : le plus grand est 99.")]}),
},
tradexpr:{
predict:{q:"« Le double de la somme de 3 et 4 » vaut…",choices:["10","14","11"],good:1,why:"Le premier mot dit la dernière opération : on double la SOMME, 2 · (3 + 4) = 14. 2 · 3 + 4 = 10 serait « la somme du double de 3 et de 4 »."},
defis:["La somme de 5 et du triple de 4 ?","Le triple de la somme de 5 et 4 ?","Le carré de la différence entre 9 et 4 ?"],
play:hunt({ask:true,label:"Résultat",show:(x,s)=>plain(["5 + 3 · 4","3 · (5 + 4)","(9 − 4)²"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(17,"5 + 12 = 17 : la somme est la dernière opération."),W(27,"3 · 9 = 27 : le triple est la dernière opération."),W(25,"5² = 25 : on calcule la différence d'abord.")]}),
},
fimg:{
predict:{q:"f(x) = x² − 3. Combien de nombres ont pour image 6 ?",choices:["un seul","deux","aucun"],good:1,why:"x² − 3 = 6 ⇔ x² = 9 ⇔ x = 3 ou x = −3 : deux antécédents. Une image est unique, un antécédent pas forcément."},
defis:["f(x) = x² − 3 : calcule f(−4).","Antécédent POSITIF de 6 ?","Antécédent NÉGATIF de 6 ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(s===0?"f(−4) = (−4)² − 3 ; tu proposes <b>"+nb(x)+"</b>":"f("+nb(x)+") = "+nb(x*x-3)),
wins:[W(13,"(−4)² = 16, 16 − 3 = 13."),W(3,"f(3) = 9 − 3 = 6."),W(-3,"f(−3) = 9 − 3 = 6 aussi : deux antécédents.")]}),
},
modaff:{
predict:{q:"Taxi A : 6 CHF + 2 CHF/km. Taxi B : 3 CHF/km. Pour 10 km, le moins cher est…",choices:["A","B","ils coûtent pareil"],good:0,why:"A : 6 + 20 = 26 CHF ; B : 30 CHF. Au-delà de 6 km, la part fixe de A est « remboursée »."},
defis:["Prix de A pour 10 km ?","Pour combien de km les deux taxis coûtent-ils le même prix ?","Prix commun à cette distance ?"],garde:[1,2],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(s===1?"A("+nb(x)+") = "+nb(6+2*x)+" ; B("+nb(x)+") = "+nb(3*x):"tu proposes <b>"+nb(x)+"</b> CHF"),
wins:[W(26,"6 + 2 · 10 = 26 CHF."),W(6,"6 + 2x = 3x ⇔ x = 6 km."),W(18,"6 + 12 = 18 = 3 · 6 CHF.")]}),
},
f2:{
predict:{q:"La parabole f(x) = x² − 4x + 3 a son sommet en x = …",choices:["2","−2","3"],good:0,why:"x_S = −b ÷ (2a) = 4 ÷ 2 = 2 : c'est aussi le milieu des zéros 1 et 3."},
defis:["Abscisse du sommet de x² − 6x + 5 ?","Ordonnée du sommet ?","Plus grand zéro ?"],
play:hunt({ask:true,label:"Ta réponse",blank:()=>FIG.plot([{f:(t)=>t*t-6*t+5}],[],{numbers:true,xr:[-2,8],yr:[-5,8]}),show:(x)=>FIG.plot([{f:(t)=>t*t-6*t+5}],[[x,0,""]],{numbers:true,xr:[-2,8],yr:[-5,8]})+plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"x_S = 6 ÷ 2 = 3."),W(-4,"f(3) = 9 − 18 + 5 = −4."),W(5,"(x − 1)(x − 5) = 0 : zéros 1 et 5.")]}),
},
optim:{

retiens:{exemple:["Rectangle de périmètre 20 : aire \\(x(10 - x)\\), maximale au sommet \\(x = 5\\) : un carré de 25 m²."]},
predict:{q:"Avec 20 m de clôture, quel rectangle a la plus grande aire ?",choices:["2 m × 8 m","5 m × 5 m","1 m × 9 m"],good:1,why:"Aire x(10 − x), maximale au sommet x = 5 : un carré de 25 m²."},
defis:["Règle la largeur pour une aire de 21 m².","Puis pour 24 m².","Trouve l'aire maximale (largeur 5)."],
play:hunt({label:"Largeur (m)",start:1,min:1,max:9,
show:(x)=>{let g=`<rect x="40" y="10" width="${x*24}" height="${(10-x)*12}" class="f-fill" stroke="var(--ink)"/>`;return svg(320,130,g,"rectangle")+plain("largeur "+x+" m, longueur "+(10-x)+" m → aire <b>"+x*(10-x)+" m²</b>");},
wins:[(x)=>(x*(10-x)===21?"3 × 7 = 21 (ou 7 × 3).":""),(x)=>(x*(10-x)===24?"4 × 6 = 24.":""),W(5,"5 × 5 = 25 m² : le sommet de la parabole x(10 − x).")]}),
},
euclide:{

retiens:{regle:"Théorème de la hauteur : dans un triangle rectangle, la hauteur issue de l'angle droit coupe l'hypoténuse en deux segments \\(p\\) et \\(q\\), et \\(h^2 = p \\cdot q\\).",exemple:["\\(p = 4\\) et \\(q = 9\\) : \\(h^2 = 36\\), donc \\(h = 6\\).","\\(p = 2\\) et \\(q = 8\\) : \\(h^2 = 16\\), donc \\(h = 4\\)."],piege:"\\(h^2 = p \\cdot q\\) : la hauteur n'est pas la moyenne des deux segments (6, pas 6,5)."},
predict:{q:"Triangle rectangle : la hauteur coupe l'hypoténuse en 2 cm et 8 cm. La hauteur mesure…",choices:["5 cm","4 cm","10 cm"],good:1,why:"Théorème de la hauteur : h² = 2 · 8 = 16, h = 4 (et non la moyenne 5)."},
defis:["h pour des segments de 4 et 9 ?","Cathète a (projection 4, hypoténuse 13) au carré : a² = ?","h pour des segments de 2 et 8 ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["h² = 4 · 9","a² = p · c = 4 · 13","h² = 2 · 8"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(6,"√36 = 6."),W(52,"a² = 52, a = 2√13."),W(4,"√16 = 4.")]}),
},
angtri:{
predict:{q:"La somme des angles d'un pentagone vaut…",choices:["360°","540°","900°"],good:1,why:"On le découpe en 3 triangles depuis un sommet : 3 · 180° = 540°. En général (n − 2) · 180°."},
defis:["Chaque angle d'un hexagone régulier (en degrés) ?","Nombre de côtés d'un polygone régulier dont chaque angle vaut 108° ?","Un octogone se découpe en combien de triangles depuis un sommet ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["(6 − 2) · 180 = 720, divisé par 6","angle extérieur 180 − 108 = 72° ; 360 ÷ 72","n − 2 triangles"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(120,"720 ÷ 6 = 120°."),W(5,"360 ÷ 72 = 5 : le pentagone régulier."),W(6,"8 − 2 = 6 triangles : 6 · 180° = 1080°.")]}),
},
trigexact:{
predict:{q:"Une route de pente 100 % fait avec l'horizontale un angle de…",choices:["90°","45°","100°"],good:1,why:"Pente = tan(angle) ; 100 % ⇔ tan = 1 ⇔ 45° : on monte de 1 m pour 1 m d'avance."},
defis:["Hypoténuse 12, angle 30° : côté opposé ?","Pente d'une route inclinée à 45° (en %) ?","Hypoténuse 20, angle 60° : côté adjacent ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["12 · sin 30° = 12 · 1/2","tan 45° = 1","20 · cos 60° = 20 · 1/2"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(6,"sin 30° = 1/2 : 6."),W(100,"tan 45° = 1 : 100 %."),W(10,"cos 60° = 1/2 : 10.")]}),
},
ensembles:{

retiens:{regle:"\\([a \\, ; b]\\) : bornes comprises. \\(]a \\, ; b[\\) : bornes exclues. \\([a \\, ; b[\\) : \\(a\\) compris, \\(b\\) exclu. Le crochet tourné vers l'extérieur exclut la borne."},
predict:{q:"Combien de nombres entiers l'intervalle ]2 ; 5] contient-il ?",choices:["4","3","2"],good:1,why:"Crochet tourné vers l'extérieur en 2 : 2 est exclu ; 5 est compris. Il reste 3, 4, 5."},
defis:["Nombre d'entiers de [−3 ; 4] ?","Nombre d'entiers de [−3 ; 4] ∩ ]0 ; 9[ ?","Plus petit entier de ]−2 ; 7] ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["de −3 à 4, bornes comprises","partie commune : ]0 ; 4]","−2 est exclu"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(8,"−3, −2, −1, 0, 1, 2, 3, 4 : 8 entiers."),W(4,"]0 ; 4] : 1, 2, 3, 4."),W(-1,"−2 exclu : le plus petit est −1.")]}),
},
domaine:{
predict:{q:"Pour f(x) = √(x − 3), quel nombre est interdit ?",choices:["3","0","2"],good:2,why:"Sous la racine, il faut x − 3 ≥ 0, donc x ≥ 3 : 2 est interdit, 3 est permis (√0 = 0)."},
defis:["f(x) = 1/(x − 7) : valeur interdite ?","f(x) = √(x + 5) : plus petite valeur permise ?","f(x) = 1/(x² − 16) : valeur interdite positive ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["dénominateur "+nb(x)+" − 7 = "+nb(x-7),"sous la racine : "+nb(x)+" + 5 = "+nb(x+5),"x² − 16 = "+nb(x*x-16)][s]),
wins:[W(7,"x − 7 = 0 pour x = 7."),W(-5,"x + 5 ≥ 0 ⇔ x ≥ −5."),W(4,"x² = 16 : ±4 interdits.")]}),
},
racinv:{

retiens:{regle:"\\(\\sqrt{x}\\) n'existe que pour \\(x \\ge 0\\) ; \\(\\frac{1}{x}\\) n'existe que pour \\(x \\ne 0\\). Avec \\(f(x) = \\frac{12}{x}\\), quand \\(x\\) double, \\(f(x)\\) est divisé par 2. Pour résoudre \\(\\sqrt{x} = a\\) (\\(a \\ge 0\\)), on élève au carré : \\(x = a^2\\).",exemple:["\\(f(x) = \\frac{12}{x}\\) : \\(f(3) = 4\\)","\\(\\sqrt{x} = 9\\) : \\(x = 81\\)"],piege:"\\(\\sqrt{x} = 9\\) donne \\(x = 81\\), pas \\(x = 3\\) : on élève au carré."},
predict:{q:"Quand x double, que devient f(x) = 12/x ?",choices:["il double","il est divisé par 2","il ne change pas"],good:1,why:"12/(2x) = (12/x) ÷ 2 : la fonction inverse « fait l'inverse »."},
defis:["f(x) = 12/x : f(3) ?","Préimage de 4 par f ?","√x = 9 : x ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(s<2?"12 ÷ "+nb(x)+" = "+nb(12/ x):"√"+nb(x)+" ≈ "+nb(Math.sqrt(Math.max(0,x)))),
wins:[W(4,"12 ÷ 3 = 4."),W(3,"12/x = 4 ⇔ x = 3."),W(81,"On élève au carré : x = 81.")]}),
},
transf:{

retiens:{regle:"\\(g(x) = f(x - a) + b\\) : translation de \\(a\\) horizontalement et de \\(b\\) verticalement. Le point \\((p ; q)\\) devient \\((p + a ; q + b)\\) ; le sommet de \\((x - a)^2 + b\\) est \\((a ; b)\\)."},
predict:{q:"Le graphe de (x − 3)² est celui de x² déplacé de…",choices:["3 vers la gauche","3 vers la droite","3 vers le haut"],good:1,why:"(x − 3)² vaut 0 en x = 3 : le sommet passe de 0 à 3, vers la DROITE (signe inversé dans la parenthèse)."},
defis:["g(x) = (x − 3)² + 2 : abscisse du sommet ?","Son ordonnée ?","g(x) = (x + 4)² − 1 : abscisse du sommet ?"],
play:hunt({ask:true,label:"Ta réponse",blank:(s)=>FIG.plot([{f:(t)=>t*t,dash:true},{f:s<2?(t)=>(t-3)**2+2:(t)=>(t+4)**2-1}],[],{numbers:true,xr:[-7,7],yr:[-3,8]}),show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"(x − 3)² : 3 vers la droite."),W(2,"+ 2 : 2 vers le haut."),W(-4,"(x + 4)² = (x − (−4))² : 4 vers la gauche.")]}),
},
absval:{
predict:{q:"Combien de solutions a |x − 2| = 5 ?",choices:["une","deux","aucune"],good:1,why:"x est à distance 5 de 2 : x = 7 ou x = −3."},
defis:["|x − 2| = 5 : plus grande solution ?","Plus petite solution ?","Distance entre −4 et 6 (|−4 − 6|) ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(s<2?"|"+nb(x)+" − 2| = "+nb(Math.abs(x-2)):"tu proposes <b>"+nb(x)+"</b>"),
wins:[W(7,"2 + 5 = 7."),W(-3,"2 − 5 = −3."),W(10,"|−10| = 10.")]}),
},
ineq:{

retiens:{regle:"On résout une inéquation du 1er degré comme une équation, en isolant \\(x\\). En multipliant ou en divisant par un nombre négatif, on retourne le sens de l'inégalité.",exemple:["\\(-2x > 6\\) : on divise par \\(-2\\), donc \\(x < -3\\).","\\(5 - x < 2\\) : \\(-x < -3\\), donc \\(x > 3\\) ; plus petit entier : 4."],piege:"\\(-2x > 6\\) donne \\(x < -3\\), pas \\(x > -3\\) : le sens se retourne."},
predict:{q:"−3x > 12 donne…",choices:["x > −4","x < −4","x > 4"],good:1,why:"En divisant par −3 (négatif), on RETOURNE le sens : x < −4."},
defis:["−2x > 6 : x < … ?","3x − 4 ≤ 11 : x ≤ … ?","Plus petit entier solution de 5 − x < 2 ?"],
play:hunt({ask:true,label:"Borne",show:(x,s)=>plain(["6 ÷ (−2)","3x ≤ 15","−x < −3 ⇔ x > 3"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(-3,"x < −3 (sens retourné)."),W(5,"x ≤ 5."),W(4,"x > 3 : le plus petit entier est 4.")]}),
},
trinfact:{

retiens:{regle:"Si \\(x_1\\) et \\(x_2\\) sont les zéros de \\(x^2 + bx + c\\), alors \\(x^2 + bx + c = (x - x_1)(x - x_2)\\). On cherche deux nombres de somme \\(-b\\) et de produit \\(c\\).",exemple:["\\(x^2 - 5x + 6 = (x - 2)(x - 3)\\)","\\(x^2 - 7x + 10 = (x - 2)(x - 5)\\) : zéros 2 et 5","\\(x^2 + x - 12 = (x + 4)(x - 3)\\) : zéros \\(-4\\) et 3"],piege:"Les zéros ont le signe contraire du nombre dans la parenthèse : \\((x + 4)\\) s'annule en \\(-4\\)."},
predict:{q:"x² − 5x + 6 se factorise en…",choices:["(x − 2)(x − 3)","(x + 2)(x + 3)","(x − 1)(x − 6)"],good:0,why:"Deux nombres de somme 5 et de produit 6 : 2 et 3. Zéros 2 et 3, donc (x − 2)(x − 3)."},
defis:["x² − 7x + 10 : plus petit zéro ?","Plus grand zéro ?","x² + x − 12 : zéro positif ?"],
play:hunt({ask:true,label:"Zéro",show:(x,s)=>plain(s<2?nb(x)+"² − 7·"+nb(x)+" + 10 = "+nb(x*x-7*x+10):nb(x)+"² + "+nb(x)+" − 12 = "+nb(x*x+x-12)),
wins:[W(2,"4 − 14 + 10 = 0."),W(5,"(x − 2)(x − 5)."),W(3,"(x − 3)(x + 4) : zéros 3 et −4.")]}),
},
f2formes:{
predict:{q:"(x − 2)² + 3 a pour sommet…",choices:["(2 ; 3)","(−2 ; 3)","(3 ; 2)"],good:0,why:"Forme canonique a(x − h)² + k : sommet (h ; k) = (2 ; 3)."},
defis:["x² − 8x + 20 = (x − h)² + k : h ?","k ?","Constante de (x + 3)² − 4 développé ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["h = 8 ÷ 2","(x − 4)² = x² − 8x + 16 ; 20 − 16","9 − 4"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(4,"h = 4."),W(4,"k = 20 − 16 = 4."),W(5,"(x + 3)² = x² + 6x + 9 ; 9 − 4 = 5.")]}),
},
f2trois:{
predict:{q:"Une parabole passe par (0 ; 7). Que vaut c dans ax² + bx + c ?",choices:["7","0","on ne peut pas savoir"],good:0,why:"f(0) = c : le point d'abscisse 0 donne directement c."},
defis:["Points (0 ; 1), (1 ; 4), (−1 ; 0) : c ?","a + b = ? (f(1) − c)","a ?"],garde:[0,1,2],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["f(0)","4 − 1","(a + b) + (a − b) = 3 + (−1)"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(1,"c = f(0) = 1."),W(3,"a + b = 3 (et a − b = −1)."),W(1,"2a = 2 : a = 1, b = 2 ; f(x) = x² + 2x + 1.")]}),
},
inter:{
predict:{q:"Combien de points communs ont y = x² et y = −1 ?",choices:["deux","un","aucun"],good:2,why:"x² = −1 n'a pas de solution : un carré n'est jamais négatif. La droite passe sous la parabole."},
defis:["y = x² et y = x + 6 : abscisse positive d'intersection ?","Abscisse négative ?","Ordonnée du point d'abscisse positive ?"],
play:hunt({ask:true,label:"Ta réponse",blank:()=>FIG.plot([{f:(t)=>t*t},{f:(t)=>t+6}],[],{numbers:true,xr:[-4,4],yr:[-1,10],squash:0.6}),show:(x,s)=>plain(s<2?nb(x)+"² = "+nb(x*x)+" ; "+nb(x)+" + 6 = "+nb(x+6):"tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"x² − x − 6 = (x − 3)(x + 2)."),W(-2,"x = −2."),W(9,"3² = 9 = 3 + 6.")]}),
},
geocomb:{

retiens:{regle:"On repère les triangles rectangles cachés dans la figure, puis on applique Pythagore. Losange : les diagonales se coupent en leur milieu à angle droit. Pavé : on calcule d'abord la diagonale d'une face, puis celle du pavé.",exemple:["Losange de diagonales 6 et 8 : côté \\(\\sqrt{3^2 + 4^2} = 5\\).","Pavé \\(2 \\times 3 \\times 6\\) : diagonale \\(\\sqrt{4 + 9 + 36} = 7\\)."]},
predict:{q:"Un losange a des diagonales de 10 et 24 cm. Son côté mesure…",choices:["17 cm","13 cm","26 cm"],good:1,why:"Les diagonales se coupent en leur milieu à angle droit : √(5² + 12²) = 13."},
defis:["Côté du losange de diagonales 6 et 8 ?","Hauteur d'un triangle isocèle de côtés 10, 10 et base 12 ?","Diagonale d'un pavé 2 × 3 × 6 ?"],
play:hunt({ask:true,label:"Longueur",show:(x,s)=>plain(["√(3² + 4²)","√(10² − 6²)","√(4 + 9 + 36)"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(5,"Demi-diagonales 3 et 4 : 5."),W(8,"Demi-base 6 : √64 = 8."),W(7,"√49 = 7.")]}),
},
droitesrem:{

retiens:{regle:"Les médianes (sommet → milieu du côté opposé) se coupent au centre de gravité \\(G\\), situé aux \\(\\frac{2}{3}\\) de chaque médiane depuis le sommet. Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse.",exemple:["Médiane de 12 cm : \\(AG = \\frac{2}{3} \\cdot 12 = 8\\) cm.","Hypoténuse 10 : rayon du cercle circonscrit 5."],piege:"\\(G\\) est aux deux tiers depuis le sommet, pas au milieu de la médiane."},
predict:{q:"Le centre de gravité G partage la médiane [AM] en…",choices:["deux moitiés","AG = 2/3 de AM","AG = 1/3 de AM"],good:1,why:"G est aux deux tiers de chaque médiane en partant du sommet."},
defis:["Médiane de 12 cm : AG ?","GM ?","Triangle rectangle d'hypoténuse 10 : rayon du cercle circonscrit ?"],
play:hunt({ask:true,label:"Longueur",show:(x,s)=>plain(["2/3 de 12","1/3 de 12","milieu de l'hypoténuse"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(8,"AG = 8."),W(4,"GM = 4."),W(5,"Rayon = 10 ÷ 2 = 5.")]}),
},
lectgraph:{

retiens:{regle:"Zéros : abscisses des points sur l'axe des \\(x\\). Les solutions de \\(f(x) = k\\) sont les abscisses des points d'intersection avec la droite horizontale \\(y = k\\)."},
predict:{q:"Pour lire les solutions de f(x) = 2 sur un graphique, on regarde…",choices:["où la courbe coupe l'axe des y","où la courbe croise la droite horizontale y = 2","la valeur f(2)"],good:1,why:"f(x) = 2 : on cherche les x dont l'image vaut 2, donc les points de la courbe à la hauteur 2."},
defis:["f(x) = (x − 1)² − 4 : plus petit zéro ?","Plus grand zéro ?","Nombre de solutions de f(x) = −4 ?"],
play:hunt({ask:true,label:"Ta réponse",blank:()=>FIG.plot([{f:(t)=>(t-1)**2-4}],[],{numbers:true,xr:[-4,6],yr:[-5,6],hlines:[-4]}),show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(-1,"La courbe coupe l'axe en −1."),W(3,"… et en 3."),W(1,"y = −4 touche la courbe au sommet seulement.")]}),
},
morceaux:{
predict:{q:"f(x) = 2x si x < 3, et f(x) = 10 − x si x ≥ 3. Que vaut f(3) ?",choices:["6","7","les deux"],good:1,why:"x = 3 relève du 2e morceau (x ≥ 3) : f(3) = 10 − 3 = 7."},
defis:["f(1) ?","f(5) ?","f(3) ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["1 < 3 : 2 · 1","5 ≥ 3 : 10 − 5","3 ≥ 3 : 10 − 3"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(2,"1er morceau : 2."),W(5,"2e morceau : 5."),W(7,"x = 3 est dans le 2e morceau : 7.")]}),
},
polyop:{

retiens:{regle:"Chaque terme de la première parenthèse multiplie chaque terme de la seconde. \\((a + b)^2 = a^2 + 2ab + b^2\\) : le double produit ne disparaît pas. Pour finir, on réduit.",exemple:["\\((x + 3)^2 = x^2 + 6x + 9\\)","\\((2x + 1)(x - 4) = 2x^2 - 8x + x - 4 = 2x^2 - 7x - 4\\)"],piege:"\\((x + 3)^2\\) n'est pas \\(x^2 + 9\\) : il manque \\(2 \\cdot x \\cdot 3 = 6x\\)."},
predict:{q:"(x + 3)² = …",choices:["x² + 9","x² + 6x + 9","x² + 3x + 9"],good:1,why:"(a + b)² = a² + 2ab + b² : le double produit 2 · x · 3 = 6x ne disparaît pas."},
defis:["Coefficient de x dans (x + 3)² ?","Terme constant de (x − 3)(x + 3) ?","Coefficient de x dans (2x + 1)(x − 4) ?"],
play:hunt({ask:true,label:"Coefficient",show:(x,s)=>plain(["2 · x · 3","−3 · 3","2x · (−4) + 1 · x"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(6,"x² + 6x + 9."),W(-9,"x² − 9."),W(-7,"2x² − 7x − 4.")]}),
},
factor2:{

retiens:{regle:"Étape 1 : mise en évidence d'un facteur commun. Étape 2 : identités remarquables (\\(a^2 - b^2 = (a - b)(a + b)\\), carrés parfaits \\(a^2 + 2ab + b^2 = (a + b)^2\\)). On recommence tant qu'un facteur peut encore se factoriser.",exemple:["\\(2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)\\)","\\(x^2 + 10x + 25 = (x + 5)^2\\)"],piege:"\\(2(x^2 - 9)\\) n'est pas fini : \\(x^2 - 9\\) se factorise encore."},
predict:{q:"3x² − 12 factorisé au maximum, c'est…",choices:["3(x² − 4)","3(x − 2)(x + 2)","(3x − 6)(x + 2)"],good:1,why:"On met 3 en évidence, puis x² − 4 est une différence de carrés : 3(x − 2)(x + 2)."},
defis:["Facteur mis en évidence dans 2x² − 18 ?","Racine du carré parfait 9 ?","x² + 10x + 25 = (x + ?)²"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(2,"2(x² − 9)."),W(3,"(x − 3)(x + 3)."),W(5,"(x + 5)² = x² + 10x + 25.")]}),
},
f2expr:{

retiens:{regle:"Si on connaît les zéros \\(x_1\\) et \\(x_2\\) : \\(f(x) = a(x - x_1)(x - x_2)\\). Un point de plus permet de calculer \\(a\\).",exemple:["Zéros 1 et 5, \\(f(0) = 10\\) : \\(a(0 - 1)(0 - 5) = 5a = 10\\), donc \\(a = 2\\).","Alors \\(f(3) = 2(3 - 1)(3 - 5) = -8\\)."]},
predict:{q:"Une parabole a pour zéros 1 et 5 et passe par (0 ; 10). Son coefficient a vaut…",choices:["1","2","10"],good:1,why:"f(x) = a(x − 1)(x − 5) ; f(0) = 5a = 10, donc a = 2."},
defis:["Produit (0 − 1)(0 − 5) ?","Valeur de a ?","f(3) = a(3 − 1)(3 − 5) ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(5,"(−1)(−5) = 5."),W(2,"5a = 10."),W(-8,"2 · 2 · (−2) = −8 (sommet).")]}),
},
interpar:{

retiens:{regle:"On résout \\(f(x) = g(x)\\). Pour deux paraboles, si les \\(x^2\\) s'annulent, il reste une équation du 1er degré.",exemple:["\\(x^2 + 1 = x^2 + 2x - 5 \\iff 1 = 2x - 5\\), donc \\(x = 3\\)","\\(x^2 = -x^2 + 8 \\iff x^2 = 4\\), donc \\(x = 2\\) ou \\(x = -2\\)"]},
predict:{q:"Deux paraboles y = x² + 1 et y = x² + 2x − 5 se coupent en…",choices:["deux points","un point","aucun"],good:1,why:"Les x² s'annulent : 1 = 2x − 5, une équation du 1er degré, x = 3."},
defis:["Abscisse du point commun ?","Son ordonnée ?","y = x² et y = −x² + 8 : abscisse positive ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"2x = 6."),W(10,"3² + 1 = 10."),W(2,"2x² = 8, x = ±2.")]}),
},
ineq2:{

retiens:{piege:"\\(x^2 \\le 16\\) donne \\(-4 \\le x \\le 4\\), pas seulement \\(x \\le 4\\)."},
predict:{q:"(x − 1)(x − 5) < 0 est vrai…",choices:["entre 1 et 5","en dehors de [1 ; 5]","jamais"],good:0,why:"Parabole tournée vers le haut : négative entre ses zéros."},
defis:["Nombre d'entiers avec (x − 1)(x − 5) < 0 ?","Et avec ≤ 0 ?","x² ≤ 16 : plus grand entier ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x,s)=>plain(["entre 1 et 5 exclus","bornes comprises","−4 ≤ x ≤ 4"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"2, 3, 4."),W(5,"1 à 5."),W(4,"x ∈ [−4 ; 4].")]}),
},
ineqfrac:{

retiens:{exemple:["\\(\\frac{x - 2}{x + 3} \\ge 0\\) : \\(S = \\,]-\\infty ; -3[ \\cup [2 ; +\\infty[\\)"],piege:"Le zéro du dénominateur est toujours exclu, même avec \\(\\ge\\) : \\(-3\\) n'est jamais solution."},
predict:{q:"Pour résoudre \\(\\dfrac{x - 2}{x + 3} \\ge 0\\), \\(x = -3\\) est…",choices:["solution","interdit","la seule solution"],good:1,why:"−3 annule le dénominateur : valeur interdite, jamais dans la solution."},
defis:["Valeur interdite ?","Zéro du numérateur ?","Combien d'entiers de [−5 ; 5] vérifient \\(\\dfrac{x - 2}{x + 3} \\ge 0\\) ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(-3,"x + 3 = 0."),W(2,"x − 2 = 0."),W(6,"x < −3 : −5, −4 ; x ≥ 2 : 2, 3, 4, 5.")]}),
},
exactes:{

retiens:{regle:"Carré de côté \\(a\\) : diagonale \\(a\\sqrt{2}\\). Triangle équilatéral de côté \\(a\\) : hauteur \\(\\frac{a\\sqrt{3}}{2}\\).",exemple:["Carré de côté 5 : diagonale \\(\\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}\\).","Triangle équilatéral de côté 6 : hauteur \\(\\sqrt{36 - 9} = \\sqrt{27} = 3\\sqrt{3}\\)."]},
predict:{q:"La diagonale d'un carré de côté 5 mesure exactement…",choices:["5√2","10","7,07"],good:0,why:"√(25 + 25) = √50 = 5√2. 7,07 n'est qu'une valeur approchée."},
defis:["(5√2)² = ?","Hauteur² d'un équilatéral de côté 6 ?","(3√3)² = ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(50,"25 · 2 = 50."),W(27,"36 − 9 = 27 : h = 3√3."),W(27,"9 · 3 = 27.")]}),
},
trigo:{

retiens:{exemple:["Hypoténuse 10 et angle 30° : côté opposé \\(= 10 \\cdot \\sin 30° = 5\\).","Hypoténuse 50 et \\(\\cos\\alpha = 0{,}6\\) : côté adjacent \\(= 50 \\cdot 0{,}6 = 30\\)."],piege:"Choisis le rapport selon les côtés en jeu : opposé et hypoténuse → sinus (SOH)."},
predict:{q:"Hypoténuse connue, on cherche le côté opposé à l'angle : on utilise…",choices:["le sinus","le cosinus","la tangente"],good:0,why:"SOH : sin = opposé / hypoténuse."},
defis:["Hypoténuse 10, angle 30° : opposé ?","Adjacent 8, angle 45° : opposé ?","Hypoténuse 50, cos α = 0,6 : adjacent ?"],
play:hunt({ask:true,label:"Longueur",show:(x,s)=>plain(["10 · sin 30°","8 · tan 45°","50 · 0,6"][s]+" ; tu proposes <b>"+nb(x)+"</b>"),
wins:[W(5,"sin 30° = 0,5."),W(8,"tan 45° = 1."),W(30,"50 · 0,6 = 30.")]}),
},
trigrel:{
predict:{q:"Si sin α = 0,6 (α aigu), cos α vaut…",choices:["0,4","0,8","0,6"],good:1,why:"sin² + cos² = 1 : cos² = 1 − 0,36 = 0,64, cos = 0,8 (et non 1 − 0,6)."},
defis:["sin α = 3/5 : cos α = 4/? (dénominateur)","tan α = sin/cos = 3/?","100 · (sin² + cos²) = ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(5,"cos = 4/5."),W(4,"tan = (3/5)/(4/5) = 3/4."),W(100,"sin² + cos² = 1.")]}),
},
vabs:{
predict:{q:"|2 − 9| vaut…",choices:["−7","7","11"],good:1,why:"On calcule l'intérieur, 2 − 9 = −7, puis la distance à zéro : 7. Une valeur absolue n'est jamais négative."},
defis:["|3 − 8| ?","Distance entre −4 et 7 ?","|x − 2| = 6 : plus petite solution ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(5,"|−5| = 5."),W(11,"|−4 − 7| = 11."),W(-4,"2 − 6 = −4 (et 8).")]}),
},
ratden:{

retiens:{regle:"\\(\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b}\\) : on multiplie le numérateur et le dénominateur par \\(\\sqrt{b}\\).",exemple:["\\(\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}\\)","\\(\\frac{10}{\\sqrt{5}} = \\frac{10\\sqrt{5}}{5} = 2\\sqrt{5}\\)"]},
predict:{q:"6/√3 s'écrit aussi…",choices:["2√3","6√3","√2"],good:0,why:"On multiplie haut et bas par √3 : 6√3/3 = 2√3."},
defis:["(6/√3)² = ?","(2 + √3)(2 − √3) = ?","(10/√5)² = ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(12,"36/3 = 12."),W(1,"4 − 3 = 1 : le conjugué fait disparaître la racine."),W(20,"100/5 = 20.")]}),
},
fracrat:{

retiens:{regle:"Pour simplifier, on factorise le numérateur et le dénominateur, puis on supprime les facteurs communs. On note les valeurs interdites (dénominateur nul).",exemple:["\\(\\frac{x^2 - 9}{x - 3} = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3\\) (pour \\(x \\ne 3\\)).","\\(\\frac{3 - x}{x - 3} = -1\\) (pour \\(x \\ne 3\\))."]},
predict:{q:"(x² − 9)/(x − 3), pour x ≠ 3, se simplifie en…",choices:["x − 3","x + 3","x² − 3"],good:1,why:"x² − 9 = (x − 3)(x + 3) : on simplifie le FACTEUR x − 3, jamais terme à terme."},
defis:["Valeur de (x² − 9)/(x − 3) pour x = 5 ?","Pour x = 10 ?","(3 − x)/(x − 3) pour x = 7 ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(8,"x + 3 = 8."),W(13,"x + 3 = 13."),W(-1,"Toujours −1 (opposés).")]}),
},
valint:{
predict:{q:"Combien de valeurs interdites a 1/(x² − 4) ?",choices:["une","deux","aucune"],good:1,why:"x² = 4 ⇔ x = 2 ou x = −2."},
defis:["1/(x² − 4) : valeur interdite positive ?","Négative ?","1/(x² + 4) : nombre de valeurs interdites ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(2,"2² − 4 = 0."),W(-2,"(−2)² − 4 = 0."),W(0,"x² + 4 ≥ 4 : jamais nul.")]}),
},
eqparam:{
predict:{q:"(m − 3)x = 5 n'a aucune solution quand…",choices:["m = 3","m = 5","m = −3"],good:0,why:"Pour m = 3 : 0 · x = 5, impossible."},
defis:["m pour aucune solution ?","Pour m = 8, la solution x ?","x² + mx + 9 = 0 : m > 0 pour une seule solution ?"],
play:hunt({ask:true,label:"Ta réponse",show:(x)=>plain("tu proposes <b>"+nb(x)+"</b>"),
wins:[W(3,"0 · x = 5 : impossible."),W(1,"5x = 5."),W(6,"Δ = m² − 36 = 0.")]}),
},
});
})();

