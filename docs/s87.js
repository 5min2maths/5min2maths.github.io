







const RICH={};
(function(){
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const N=(v)=>{let[i,f]=String(r6(v)).split(".");if(i.replace("-","").length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return i+(f?"{,}"+f:"");};

const NQ=(v)=>{for(let d=1;d<=120;d++){const n=Math.round(v*d);if(Math.abs(n/ d-v)<1e-9){let e=d;while(e%2===0)e/=2;while(e%5===0)e/=5;return e===1?N(v):(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}}return N(v);};
const NQa=(v)=>NQ(v)+(/frac/.test(NQ(v))?" \\approx "+N(+v.toFixed(3)):"");
const T=(v)=>M(N(v));
const A=(v,k)=>N(+(+v).toFixed(k));
const u=(s)=>("\\ \\text{"+s.replace(/\^([23])/,"}^$1\\text{")+"}").replace(/\\text\{\}$/,"");
const Q=(v,s)=>M(N(v)+u(s));
const two=(n)=>(n<10?"0":"")+n;
const hor=(m)=>Math.floor(m/ 60)+" h "+two(m%60);
const pk=(a)=>a[Math.floor(R.rand()*a.length)];

const nopts=(s)=>s.replace(/ ?\((?:\d+ pts?(?: \+ \d+ pts?)*)(?: par objet| avec la justification)?\)/g,"").replace(/\(\d+ pts?, /g,"(").replace(/Pas de points : on/g,"On");

const pd=(t)=>colonBreak(String(t).split(/(\\\(.*?\\\))/).map((seg,i)=>(i%2?seg:seg.replace(/\{,\}/g,",").replace(/\\text\{'\}/g,"'"))).join(""));
const X=(o)=>Object.assign({pts:Math.max(1,o.parts.reduce((s,p)=>s+p.pts,0))},o,{q:pd(o.q),sol:pd(nopts(o.sol)),parts:o.parts.map((p)=>({label:pd(p.label),pts:p.pts}))});
const ul=(rows)=>"<ol type=\"a\" class=\"mock-parts\">"+rows.map((r)=>"<li>"+r+"</li>").join("")+"</ol>";


const EX=[

()=>{const dep=7*60+R.int(25,35),marche=R.int(7,11),dm=pk([550,600,650,700,750]),busDep=dep+marche+R.int(2,4),busMin=pk([15,16,18,20]),km=pk([6,6.4,7.2,8]),vb=km/(busMin/ 60),vm=dm/ 1000/(marche/ 60),who=pk(["Lina","Noé","Inès","Yanis"]);
return X({id:"vitesse",lv:1,titre:"Le trajet du matin",
q:who+" part de chez "+(["Lina","Inès"].includes(who)?"elle":"lui")+" à "+hor(dep)+". "+(["Lina","Inès"].includes(who)?"Elle":"Il")+" marche "+Q(dm,"m")+" jusqu'à l'arrêt en "+marche+" min, puis prend le bus de "+hor(busDep)+", qui "+(["Lina","Inès"].includes(who)?"la":"le")+" dépose devant l'école à "+hor(busDep+busMin)+" après "+Q(km,"km")+".",
parts:[{label:"Combien de temps dure le trajet en bus ? Écris-le aussi en heures (nombre décimal).",pts:2},{label:"Calcule la vitesse moyenne du bus en km/h.",pts:1},{label:"Calcule la vitesse de marche en km/h (au dixième).",pts:2},{label:"Le bus a-t-il pu rouler à "+Math.round(vb+15)+" km/h pendant tout le trajet ? Explique.",pts:1}],
sol:ul([""+busMin+" min ; "+M(busMin+" : 60 = "+NQa(busMin/ 60))+" h (1 pt + 1 pt).",M("v = "+N(km)+" : "+NQ(busMin/ 60)+" = "+A(vb,2))+" km/h (1 pt).",M(N(dm)+u("m")+" = "+N(dm/ 1000)+u("km"))+" et "+M(marche+u("min")+" = \\frac{"+marche+"}{60}"+u("h"))+" (1 pt) ; "+M("v \\approx "+A(vm,1))+" km/h (1 pt).","Non : à "+Math.round(vb+15)+" km/h, il aurait mis "+M(N(km)+" : "+Math.round(vb+15)+" \\approx "+A(km/(vb+15)*60,0))+" min, moins que "+busMin+" min. Il roule parfois plus vite, parfois moins vite (arrêts, feux) : "+A(vb,1)+" km/h est une moyenne (1 pt)."])});},

()=>{const lim=pk([50,80]),d=lim===50?pk([20,25]):pk([30,35]),t=pk([1.2,1.25,1.4,1.5]),ms=d/ t,kmh=ms*3.6,ex=kmh>lim;
return X({id:"ucomp",lv:2,titre:"Contrôle radar",
q:"Sur une route limitée à "+Q(lim,"km/h")+", un radar mesure qu'une voiture parcourt "+Q(d,"m")+" en "+Q(t,"s")+". La voiture est rouge et transporte 3 personnes.",
parts:[{label:"Calcule sa vitesse en m/s (au centième).",pts:1},{label:"Exprime cette vitesse en km/h (au dixième).",pts:1},{label:"Le conducteur est-il en excès de vitesse ? Justifie.",pts:1},{label:"Quelle distance parcourt-on en "+Q(1,"s")+" (temps de réaction) à "+Q(lim,"km/h")+" ? (au dixième de mètre)",pts:2}],
sol:ul([M(N(d)+" : "+N(t)+" \\approx "+A(ms,2))+" m/s (1 pt).",M(A(ms,2)+" \\cdot 3{,}6 \\approx "+A(kmh,1))+" km/h (1 pt).",(ex?"Oui : "+A(kmh,1)+" km/h > "+lim+" km/h":"Non : "+A(kmh,1)+" km/h ≤ "+lim+" km/h")+" (1 pt, la comparaison doit être faite dans la même unité). La couleur et le nombre de passagers ne servent à rien.",M(lim+u("km/h")+" = "+lim+" : 3{,}6 \\approx "+A(lim/ 3.6,1)+u("m/s"))+" (1 pt) : environ "+Q(+(lim/ 3.6).toFixed(1),"m")+" parcourus avant même de freiner (1 pt)."])});},

()=>{const t=pk([6,7,9,11,12]),d=340*t;
return X({id:"vitesse",lv:2,titre:"L'orage approche",
q:"Pendant un orage, on compte "+t+" secondes entre l'éclair et le tonnerre. Le son se propage à environ "+Q(340,"m/s")+" ; la lumière, à "+M("300\\text{'}000"+u("km/s"))+".",
parts:[{label:"<b>Sans calculatrice</b> : on dit souvent « 3 secondes par kilomètre ». Estime la distance de l'orage.",pts:1},{label:"Calcule cette distance en km avec la vitesse du son.",pts:1},{label:"Combien de temps la lumière met-elle pour parcourir cette distance ? Pourquoi peut-on la négliger ?",pts:2},{label:"Dix minutes plus tard, on compte "+Math.round(t/ 2)+" s. L'orage s'éloigne-t-il ou se rapproche-t-il ? Explique.",pts:1}],
sol:ul(["Environ "+M(t+" : 3 = "+N(r6(t/ 3)).replace(/(\{,\}\d)\d+/,"$1"))+" km (1 pt).",M("340 \\cdot "+t+" = "+N(d))+" m ≈ "+Q(d/ 1000,"km")+" (1 pt).",M("t = "+N(d/ 1000)+" : 300\\text{'}000 \\approx "+A(d/ 1000/ 300000*1e6,1))+" millionièmes de seconde (1 pt) : c'est négligeable devant "+t+" s (1 pt).","Il se rapproche : le son met moins de temps, donc la distance est plus courte (1 pt)."])});},

()=>{const M3=[["aluminium",2.7],["fer",7.9],["cuivre",8.9],["argent",10.5],["plomb",11.3]],pick=[0,1,2,3,4].sort(()=>R.rand()-0.5).slice(0,3).sort((a,b)=>a-b),objs=["Objet A","Objet B","Objet C"],V=[R.int(8,30),R.int(12,40),R.int(5,25)],ordre=[0,1,2].sort(()=>R.rand()-0.5);
const rows=ordre.map((k,i)=>({nom:objs[i],met:M3[pick[k]],V:V[i],m:r6(M3[pick[k]][1]*V[i]),prix:R.int(12,90)}));
const tab="<table class=\"mtab\"><tr><th></th><th>masse (g)</th><th>volume (cm³)</th><th>prix (CHF)</th></tr>"+rows.map((r)=>"<tr><td>"+r.nom+"</td><td>"+T(r.m)+"</td><td>"+T(r.V)+"</td><td>"+r.prix+"</td></tr>").join("")+"</table>";
const ref="Masses volumiques (g/cm³) : "+M3.map((m)=>m[0]+" "+String(m[1]).replace(".",",")).join(" ; ")+".";
const sorted=rows.slice().sort((a,b)=>a.met[1]-b.met[1]);
return X({id:"gquot",lv:1,titre:"Trois objets métalliques",
q:"Un brocanteur a pesé et mesuré trois objets."+tab+"<p class=\"small\">"+ref+"</p>",
parts:[{label:"Calcule la masse volumique de chaque objet.",pts:3},{label:"En quel métal chaque objet est-il fait ?",pts:1},{label:"Range les objets du plus « lourd pour sa taille » au plus léger. Une colonne du tableau ne sert à rien : laquelle ?",pts:1}],
sol:ul([rows.map((r)=>r.nom+" : "+M(N(r.m)+" : "+r.V+" = "+N(r.met[1]))).join(" ; ")+" g/cm³ (1 pt par objet).",rows.map((r)=>r.nom+" : "+r.met[0]).join(", ")+" (1 pt).",sorted.slice().reverse().map((r)=>r.nom).join(" > ")+" (ordre des masses volumiques) ; le prix ne sert à rien (1 pt)."])});},

()=>{const L=R.int(8,11),l=R.int(6,8),h=pk([3,3.2,3.5]),V=r6(L*l*h),m=r6(1.2*V),e=pk([50,55,60]);
return X({id:"gquot",lv:2,titre:"Combien pèse l'air de la classe ?",
q:"Une salle de classe mesure "+Q(L,"m")+" sur "+Q(l,"m")+" et "+Q(h,"m")+" de haut. À 20 °C, l'air a une masse volumique de "+M("1{,}2"+u("kg/m^3"))+".",
parts:[{label:"<b>Avant de calculer</b> : à ton avis, l'air de la classe pèse-t-il plutôt 1 kg, 30 kg ou 300 kg ?",pts:0},{label:"Calcule le volume de la salle.",pts:1},{label:"Calcule la masse de l'air contenu dans la salle.",pts:1},{label:"Combien d'élèves de "+e+" kg faudrait-il pour avoir la même masse ? (arrondi à l'unité)",pts:1},{label:"Quelle masse d'air y a-t-il dans "+M("1"+u("dm^3"))+" ? Donne la réponse en grammes.",pts:1}],
sol:ul(["Pas de points : on compare avec le résultat. La plupart des élèves sous-estiment !",M("V = "+L+" \\cdot "+l+" \\cdot "+N(h)+" = "+N(V))+" m³ (1 pt).",M("m = 1{,}2 \\cdot "+N(V)+" = "+N(m))+" kg (1 pt).",M(N(m)+" : "+e+" \\approx "+Math.round(m/ e))+" élèves (1 pt).",M("1"+u("m^3")+" = 1000"+u("dm^3"))+" : "+M("1{,}2"+u("kg")+" : 1000 = 1{,}2"+u("g"))+" (1 pt)."])});},

()=>{const B=pk([140,150,160,180]),q=pk([8,9,10,12]),mn=R.int(5,8),V=q*(mn+0.5),an=r6((B-V)*365/ 1000);
return X({id:"gquot",lv:2,titre:"Bain ou douche ?",
q:"Une baignoire contient "+Q(B,"L")+" d'eau. Le pommeau de douche a un débit de "+Q(q,"L/min")+".",
parts:[{label:"Combien de temps peut-on se doucher avec l'eau d'un bain ? (en min et s)",pts:2},{label:"Une douche dure "+mn+" min 30 s. Quel volume d'eau utilise-t-elle ?",pts:1},{label:"Une personne remplace un bain par jour par cette douche pendant un an. Combien de m³ économise-t-elle (au dixième) ?",pts:2}],
sol:ul([M(B+" : "+q+" = "+N(r6(B/ q)))+" min (1 pt), soit "+Math.floor(B/ q)+" min "+Math.round((B/ q-Math.floor(B/ q))*60)+" s (1 pt).",M(mn+u("min")+"\\ 30"+u("s")+" = "+N(mn+0.5)+u("min"))+" ; "+M(q+" \\cdot "+N(mn+0.5)+" = "+N(V))+" L (1 pt).","Par jour : "+M(B+" - "+N(V)+" = "+N(B-V))+" L (1 pt) ; par an : "+M(N(B-V)+" \\cdot 365 = "+N((B-V)*365))+" L ≈ "+Q(+an.toFixed(1),"m^3")+" (1 pt)."])});},

()=>{const c=pk([["Kelvin Kiptum",2,0,35],["Eliud Kipchoge",2,1,9]]),t=3600*c[1]+60*c[2]+c[3],v=42195/ t,vel=pk([18,20,22]);
return X({id:"vitesse",lv:3,titre:"Le record du marathon",
q:"Un marathon mesure "+M("42\\text{'}195"+u("m"))+". "+c[0]+" l'a couru en "+c[1]+" h "+two(c[2])+" min "+two(c[3])+" s.",
parts:[{label:"Écris la durée de la course en secondes.",pts:1},{label:"Calcule sa vitesse moyenne en m/s (au centième), puis en km/h (au dixième).",pts:2},{label:"Un cycliste roule à "+Q(vel,"km/h")+". Qui va le plus vite ? Justifie.",pts:1},{label:"À cette vitesse, combien de temps le coureur met-il pour un 400 m ? (au dixième de seconde)",pts:1}],
sol:ul([M(c[1]+" \\cdot 3600 + "+c[2]+" \\cdot 60 + "+c[3]+" = "+N(t))+" s (1 pt).",M("42\\text{'}195 : "+N(t)+" \\approx "+A(v,2))+" m/s (1 pt) ; "+M(A(v,2)+" \\cdot 3{,}6 \\approx "+A(v*3.6,1))+" km/h (1 pt).",(v*3.6>vel?"Le coureur":"Le cycliste")+" : "+A(v*3.6,1)+" km/h contre "+vel+" km/h (1 pt, même unité).",M("400 : "+A(v,2)+" \\approx "+A(400/ v,1))+" s (1 pt) — plus vite qu'un bon élève sur un seul tour !"])});},

()=>{const d=pk([20,22,24]),e=pk([1.5,2]),V=Math.PI*(d/ 20)**2*(e/ 10),vraie=R.rand()<0.5,rho=vraie?19.3:8.7,m=+(rho*V).toFixed(1);
return X({id:"gquot",lv:3,titre:"Le trésor de Bob le pirate",
q:"Bob a trouvé des pièces dorées. Une pièce est un cylindre de diamètre "+Q(d,"mm")+" et d'épaisseur "+Q(e,"mm")+" ; elle pèse "+Q(m,"g")+". L'or a une masse volumique de "+M("19{,}3"+u("g/cm^3"))+", le laiton (un alliage doré bon marché) de "+M("8{,}7"+u("g/cm^3"))+".",
parts:[{label:"Calcule le volume de la pièce en cm³ (au millième).",pts:2},{label:"Calcule la masse volumique de la pièce (au dixième).",pts:1},{label:"La pièce est-elle en or ? Justifie.",pts:1},{label:"Quelle masse aurait une pièce identique en or massif ?",pts:1}],
sol:ul(["En cm : "+M("r = "+N(d/ 20))+" cm, "+M("h = "+N(e/ 10))+" cm (1 pt) ; "+M("V = \\pi \\cdot "+N(d/ 20)+"^2 \\cdot "+N(e/ 10)+" \\approx "+A(V,3))+" cm³ (1 pt).",M("\\rho = "+N(m)+" : "+A(V,3)+" \\approx "+A(m/ V,1))+" g/cm³ (1 pt).",(vraie?"Oui : environ 19,3 g/cm³, c'est la masse volumique de l'or":"Non : environ 8,7 g/cm³, c'est du laiton")+" (1 pt).",M("19{,}3 \\cdot "+A(V,3)+" \\approx "+A(19.3*V,1))+" g (1 pt)."])});},
];
const RAISON=[

()=>{const[v1,v2,d]=pk([[60,40,120],[90,60,180],[120,80,240]]),vm=2*d/(d/ v1+d/ v2),who=pk(["Sam","Léa","Yanis"]);
return X({id:"vitesse",lv:2,titre:"Trouve l'erreur",
q:"Une voiture fait l'aller de "+Q(d,"km")+" à "+Q(v1,"km/h")+" et le retour à "+Q(v2,"km/h")+". "+who+" écrit : « La vitesse moyenne est "+M("\\frac{"+v1+" + "+v2+"}{2} = "+(v1+v2)/ 2)+" km/h. »",
parts:[{label:"Explique l'erreur de "+who+".",pts:1},{label:"Calcule la vraie vitesse moyenne.",pts:2}],
sol:ul(["On roule plus longtemps à "+v2+" km/h qu'à "+v1+" km/h : on ne fait pas la moyenne des vitesses, on divise la distance totale par la durée totale (1 pt).","Durées "+M(N(d/ v1))+" h et "+M(N(d/ v2))+" h (1 pt) ; "+M("v = "+2*d+" : "+N(d/ v1+d/ v2)+" = "+N(vm))+" km/h (1 pt)."])});},

()=>{const h=1,mn=pk([15,45,20,40]),v=pk([60,72,48]),d=v*(h+mn/ 60),wrong=d/(h+mn/ 100),who=pk(["Inès","Noé","Lina"]);
return X({id:"vitesse",lv:2,titre:"Trouve l'erreur",
q:"Un car parcourt "+Q(d,"km")+" en "+h+" h "+mn+" min. "+who+" calcule : « "+h+" h "+mn+" min "+M("= "+h+"{,}"+mn+u("h"))+", donc "+M("v = "+N(d)+" : "+h+"{,}"+mn+" \\approx "+A(wrong,1))+" km/h. »",
parts:[{label:"À quelle étape est l'erreur ? Explique-la.",pts:1},{label:"Corrige le calcul.",pts:2}],
sol:ul(["Première étape : "+mn+" min ne font pas 0,"+mn+" h. Une heure vaut 60 min, pas 100 (1 pt).",M(mn+" : 60 = "+NQ(mn/ 60))+", donc "+M(NQ(h+mn/ 60)+u("h"))+" (1 pt) ; "+M("v = "+N(d)+" : "+NQ(h+mn/ 60)+" = "+v)+" km/h (1 pt)."])});},

()=>{const S=pk([
[["« "+M("36"+u("km/h")+" = 10"+u("m/s"))+" »",true,M("36 : 3{,}6 = 10")+"."],["« "+M("2{,}5"+u("h"))+" = 2 h 50 min »",false,M("0{,}5 \\cdot 60 = 30")+" : 2,5 h = 2 h 30 min."],["« 1 kg de plomb occupe plus de place que 1 kg de bois »",false,"Même masse ; le plomb a une masse volumique bien plus grande, donc un volume plus petit."]],
[["« "+M("1"+u("g/cm^3")+" = 1\\text{'}000"+u("kg/m^3"))+" »",true,"Un m³ contient 1'000'000 cm³ : 1'000'000 g = 1'000 kg."],["« Si on double la vitesse, la durée d'un trajet est divisée par deux »",true,M("t = \\frac{d}{v}")+" : la distance ne change pas, la durée et la vitesse sont inversement proportionnelles."],["« 90 min = 1,5 h, donc 75 min = 1,25 h »",true,M("75 : 60 = 1{,}25")+"."]],
[["« Une vitesse de 20 m/s est plus grande que 70 km/h »",true,M("20 \\cdot 3{,}6 = 72")+" km/h > 70 km/h."],["« 3 h 20 min = 3,2 h »",false,M("20 : 60 \\approx 0{,}33")+" : 3 h 20 min ≈ 3,33 h."],["« Un débit de 1 L/s, c'est 60 L/min »",true,"En une minute, il coule 60 fois plus qu'en une seconde."]],
]);
return X({id:"ucomp",lv:1,titre:"Vrai ou faux ? Justifie",
q:"Pour chaque affirmation, dis si elle est vraie ou fausse et justifie par un calcul ou une phrase.",
parts:S.map((s)=>({label:s[0],pts:1})),
sol:ul(S.map((s)=>"<b>"+(s[1]?"Vrai":"Faux")+"</b>. "+s[2]+" (1 pt avec la justification)"))});},

()=>{const v=pk([54,72,90,108]);
return X({id:"ucomp",lv:1,titre:"Deux méthodes",
q:"Pour convertir "+Q(v,"km/h")+" en m/s, Yanis écrit "+M(v+" : 3{,}6 = "+v/ 3.6)+". Léa écrit : « en 1 h, "+M(N(v*1000)+u("m"))+" ; en 1 s, "+M(N(v*1000)+" : 3600 = "+v/ 3.6)+" m. »",
parts:[{label:"Explique pourquoi les deux méthodes donnent le même résultat.",pts:2},{label:"Utilise la méthode de ton choix pour convertir "+Q(v/ 3.6+5,"m/s")+" en km/h.",pts:1}],
sol:ul(["Léa multiplie par 1000 puis divise par 3600 : c'est diviser par "+M("3600 : 1000 = 3{,}6")+" (1 pt), ce que fait Yanis en une étape (1 pt).",M(N(v/ 3.6+5)+" \\cdot 3{,}6 = "+N(r6((v/ 3.6+5)*3.6)))+" km/h (1 pt)."])});},
];

const sgn=(v)=>(v<0?"- "+Math.abs(v):"+ "+v);
const EXL=[

()=>{const a=R.int(2,6),b=R.int(2,5),c=R.int(2,4),g=pk([2,3,5]);let p,q;do{p=R.int(2,5);q=pk([1,3,5,7]);}while(q%g===0||[2,3,5,7].some((d)=>p%d===0&&q%d===0));
return X({id:"distrib",lv:1,titre:"Les consignes perdues de Max",
q:"Max a fait trois calculs, mais il n'a pas recopié les consignes."+ul([M(a+"y("+b+"x - "+c+") = "+a*b+"xy - "+a*c+"y"),M("x^2 + 3x - 4 + 2x^2 - x = 3x^2 + 2x - 4"),M(g*p+"x + "+g*q+" = "+g+"("+p+"x + "+q+")")]),
parts:[{label:"Pour chaque calcul, écris la consigne : développer, réduire ou factoriser.",pts:3},{label:"Vérifie le premier calcul en remplaçant "+M("x")+" par 1 et "+M("y")+" par 2 des deux côtés.",pts:1},{label:"Le troisième résultat est-il factorisé au maximum ? Explique.",pts:1}],
sol:ul(["a) développer (distributivité) ; b) réduire (termes semblables) ; c) factoriser (mise en évidence de "+g+").","Gauche : "+M(a+" \\cdot 2 \\cdot ("+b+" - "+c+") = "+2*a*(b-c))+" ; droite : "+M(a*b+" \\cdot 2 - "+a*c+" \\cdot 2 = "+(2*a*b-2*a*c))+" : c'est égal.","Oui : "+M(p)+" et "+M(q)+" n'ont pas de diviseur commun autre que 1, et il n'y a pas de lettre commune."])});},

()=>{const k=R.int(3,9),m=pk([2,3,4]);
return X({id:"litelab",lv:2,titre:"Le tour de magie",
q:"Programme : « Choisis un nombre. Ajoute "+k+". Multiplie le résultat par "+m+". Retire "+m*k+". »",
parts:[{label:"Applique le programme à 5, puis à −2. Que remarques-tu ?",pts:1},{label:"On appelle "+M("n")+" le nombre choisi. Écris le résultat sous forme d'une expression.",pts:1},{label:"Prouve que le résultat est toujours "+(m===2?"le double":m===3?"le triple":"le quadruple")+" du nombre choisi.",pts:2},{label:"Modifie la dernière étape pour retrouver toujours le nombre de départ.",pts:1}],
sol:ul(["5 donne "+m*5+" ; −2 donne "+-2*m+" : on obtient "+m+" fois le nombre choisi.",M(m+"(n + "+k+") - "+m*k)+".",M(m+"(n + "+k+") - "+m*k+" = "+m+"n + "+m*k+" - "+m*k+" = "+m+"n")+", quel que soit "+M("n")+" : c'est une preuve, pas seulement des exemples.","Par exemple : « Retire "+m*k+", puis divise par "+m+" » (ou « Divise par "+m+", puis retire "+k+" »)."])});},

()=>{const a=R.int(2,6),b=R.int(1,5),x=R.int(3,7);
return X({id:"distrib",lv:2,titre:"L'aire du jardin",
q:"Un jardin rectangulaire mesure "+M("(x + "+a+")")+" m sur "+M("(x + "+b+")")+" m. On y installe une terrasse carrée de côté "+M("x")+" m dans un coin. Le reste est du gazon.",
fig:FIG.rectFig(10,7,"x + "+a,"x + "+b),
parts:[{label:"Écris l'aire du gazon sous forme d'une différence.",pts:1},{label:"Développe et réduis cette expression.",pts:2},{label:"Calcule l'aire du gazon pour "+M("x = "+x)+", avec les deux expressions.",pts:1},{label:"Le gazon peut être découpé en deux rectangles. Retrouve l'expression réduite à partir de ce découpage.",pts:1}],
sol:ul([M("(x + "+a+")(x + "+b+") - x^2")+".",M("x^2 + "+(a+b)+"x + "+a*b+" - x^2 = "+(a+b)+"x + "+a*b)+".",M((a+b)+" \\cdot "+x+" + "+a*b+" = "+((a+b)*x+a*b))+" m² ; et "+M((x+a)*(x+b)+" - "+x*x+" = "+((x+a)*(x+b)-x*x))+" m².","Un rectangle "+M(a+" \\cdot (x + "+b+")")+" et un rectangle "+M("x \\cdot "+b)+" : "+M(a+"x + "+a*b+" + "+b+"x = "+(a+b)+"x + "+a*b)+"."])});},

()=>{const k=pk([3,5]);
return X({id:"litelab",lv:2,titre:"Nombres consécutifs",
q:"On s'intéresse à la somme de "+k+" nombres entiers consécutifs. Exemples : "+(k===3?"4 + 5 + 6 = 15, 10 + 11 + 12 = 33.":"1 + 2 + 3 + 4 + 5 = 15, 6 + 7 + 8 + 9 + 10 = 40."),
parts:[{label:"Le plus petit nombre est "+M("n")+". Écris les "+k+" nombres, puis leur somme réduite.",pts:2},{label:"Prouve que cette somme est toujours un multiple de "+k+".",pts:1},{label:"Est-ce vrai pour la somme de 4 nombres consécutifs ? Justifie.",pts:2}],
sol:ul([k===3?M("n + (n + 1) + (n + 2) = 3n + 3"):M("n + (n + 1) + \\ldots + (n + 4) = 5n + 10"),(k===3?M("3n + 3 = 3(n + 1)"):M("5n + 10 = 5(n + 2)"))+" : c'est "+k+" fois un nombre entier.","Non : "+M("4n + 6")+" ; par exemple "+M("1 + 2 + 3 + 4 = 10")+", qui n'est pas un multiple de 4 (un contre-exemple suffit)."])});},

()=>{const a=pk([101,102,201]),b=pk([99,98]),c=pk([53,56,61]);
return X({id:"idrem",lv:2,titre:"Calcul mental",
q:"Sans calculatrice, on peut calculer vite avec les identités remarquables.",
parts:[{label:"Calcule "+M(a+"^2")+" en écrivant "+M(a+" = "+(a-(a%100))+" + "+(a%100))+".",pts:1},{label:"Calcule "+M(b+" \\cdot "+(200-b))+".",pts:1},{label:"Calcule "+M(c+"^2 - "+(100-c)+"^2")+".",pts:1},{label:"Pour chaque calcul, quelle identité as-tu utilisée ?",pts:1}],
sol:ul([M("("+(a-(a%100))+" + "+(a%100)+")^2 = "+(a-(a%100))**2+" + "+2*(a-(a%100))*(a%100)+" + "+(a%100)**2+" = "+a*a)+".",M("(100 - "+(100-b)+")(100 + "+(100-b)+") = 10\\text{'}000 - "+(100-b)**2+" = "+b*(200-b))+".",M("("+c+" - "+(100-c)+")("+c+" + "+(100-c)+") = "+(2*c-100)+" \\cdot 100 = "+(c*c-(100-c)**2))+".",M("(a + b)^2")+" ; "+M("(a - b)(a + b) = a^2 - b^2")+" ; "+M("a^2 - b^2 = (a - b)(a + b)")+"."])});},

()=>X({id:"idrem",lv:3,titre:"Pythagore par les aires",
q:"Dans un grand carré de côté "+M("a + b")+", on place quatre triangles rectangles identiques (cathètes "+M("a")+" et "+M("b")+", hypoténuse "+M("c")+"). Au milieu, il reste un carré de côté "+M("c")+".",
parts:[{label:"Écris l'aire du grand carré à l'aide de "+M("a")+" et "+M("b")+", puis développe-la.",pts:1},{label:"Écris aussi cette aire comme la somme des aires des quatre triangles et du petit carré.",pts:2},{label:"Déduis-en que "+M("a^2 + b^2 = c^2")+".",pts:1}],
sol:ul([M("(a + b)^2 = a^2 + 2ab + b^2")+".",M("4 \\cdot \\frac{ab}{2} + c^2 = 2ab + c^2")+".","Les deux expressions sont égales : "+M("a^2 + 2ab + b^2 = 2ab + c^2")+", donc "+M("a^2 + b^2 = c^2")+" (on retire "+M("2ab")+" des deux côtés)."])}),

()=>{const v=pk([[2,3,1,1],[3,1,1,2],[2,5,1,2]]),[p,q,r,s]=v,A=p*p-r*r,B=2*p*q-2*r*s,C=q*q-s*s,x0=-(q+s)/(p+r);
return X({id:"factor",lv:3,titre:"Développer ou factoriser ?",
q:"On considère "+M("E = ("+p+"x + "+q+")^2 - ("+(r>1?r:"")+"x + "+s+")^2")+".",
parts:[{label:"Développe et réduis "+M("E")+".",pts:2},{label:"Factorise "+M("E")+" (différence de deux carrés).",pts:2},{label:"Vérifie que les deux formes donnent la même valeur pour "+M("x = 1")+".",pts:1},{label:"Quelle forme est la plus pratique pour trouver une valeur de "+M("x")+" qui rend "+M("E")+" nul ? Explique.",pts:1}],
sol:ul([M("E = "+A+"x^2 "+sgn(B)+"x "+sgn(C))+".",M("E = [("+p+"x + "+q+") - ("+(r>1?r:"")+"x + "+s+")][("+p+"x + "+q+") + ("+(r>1?r:"")+"x + "+s+")] = ("+(p-r)+"x "+sgn(q-s)+")("+(p+r)+"x "+sgn(q+s)+")")+".","Les deux donnent "+M(A+B+C)+".","La forme factorisée : un produit est nul si un de ses facteurs est nul, par exemple "+M("x = "+(Number.isInteger(x0)?x0:"-\\frac{"+(q+s)+"}{"+(p+r)+"}"))+"."])});},

()=>{const k=R.int(2,6);
return X({id:"distrib",lv:3,titre:"Deux programmes",
q:"Programme A : « Ajoute "+k+" au nombre, élève au carré, retire "+k*k+". » Programme B : « Multiplie le nombre par le nombre augmenté de "+2*k+". »",
parts:[{label:"Teste les deux programmes avec 3 et avec −1.",pts:1},{label:"Écris chaque programme sous forme d'une expression en "+M("x")+".",pts:1},{label:"Prouve que les deux programmes donnent toujours le même résultat.",pts:2},{label:"Trouve un nombre négatif pour lequel le résultat est 0.",pts:1}],
sol:ul(["3 : A et B donnent "+3*(3+2*k)+" ; −1 : A et B donnent "+-1*(-1+2*k)+".","A : "+M("(x + "+k+")^2 - "+k*k)+" ; B : "+M("x(x + "+2*k+")")+".",M("(x + "+k+")^2 - "+k*k+" = x^2 + "+2*k+"x + "+k*k+" - "+k*k+" = x^2 + "+2*k+"x = x(x + "+2*k+")")+".",M("x = -"+2*k)+" : "+M("-"+2*k+" \\cdot 0 = 0")+"."])});},
];
const RAISONL=[
()=>{const a=R.int(2,7),b=R.int(2,9),who=pk(["Sam","Léa","Noé"]);
return X({id:"parenth",lv:1,titre:"Trouve l'erreur",
q:who+" écrit : "+M("10 - ("+a+"x - "+b+") = 10 - "+a+"x - "+b+" = "+(10-b)+" - "+a+"x")+".",
parts:[{label:"Explique l'erreur de "+who+".",pts:1},{label:"Corrige le calcul.",pts:1},{label:"Vérifie ta correction en remplaçant "+M("x")+" par 2.",pts:1}],
sol:ul(["Le « − » devant la parenthèse change le signe de <b>tous</b> les termes : "+M("-(-"+b+") = +"+b)+".",M("10 - "+a+"x + "+b+" = "+(10+b)+" - "+a+"x")+".","Départ : "+M("10 - ("+2*a+" - "+b+") = "+(10-2*a+b))+" ; correction : "+M((10+b)+" - "+2*a+" = "+(10+b-2*a))+" ✓."])});},
()=>{const a=R.int(2,9),who=pk(["Inès","Yanis","Lina"]);
return X({id:"idrem",lv:2,titre:"Trouve l'erreur",
q:who+" affirme : "+M("(x + "+a+")^2 = x^2 + "+a*a)+".",
parts:[{label:"Teste l'égalité avec "+M("x = 1")+". Conclus.",pts:1},{label:"Écris le bon développement et explique ce qui manque.",pts:2}],
sol:ul(["Gauche : "+M((1+a)+"^2 = "+(1+a)**2)+" ; droite : "+M("1 + "+a*a+" = "+(1+a*a))+" : c'est faux.",M("(x + "+a+")^2 = x^2 + "+2*a+"x + "+a*a)+" : il manque le double produit "+M(2*a+"x")+" ("+M("(x + "+a+")(x + "+a+")")+" donne 4 produits)."])});},
()=>{const S=pk([
[["« "+M("3x + 2x^2 = 5x^3")+" »",false,"On n'additionne pas des termes non semblables ; on ne peut pas réduire."],["« "+M("(x - 3)(x + 3) = x^2 - 9")+" »",true,"Identité "+M("(a - b)(a + b) = a^2 - b^2")+"."],["« Pour "+M("x = -3")+", "+M("-x^2")+" vaut 9 »",false,M("-x^2 = -(-3)^2 = -9")+" : le carré se calcule avant le signe moins."]],
[["« "+M("x^2 \\ge x")+" pour tout nombre "+M("x")+" »",false,"Contre-exemple : "+M("x = 0{,}5")+" donne "+M("0{,}25 < 0{,}5")+"."],["« "+M("2(x + 3) = 2x + 6")+" »",true,"Distributivité : on multiplie les deux termes."],["« "+M("(2x)^3 = 2x^3")+" »",false,M("(2x)^3 = 8x^3")+" : le coefficient aussi est au cube."]],
[["« "+M("-(a - b) = b - a")+" »",true,M("-a + b = b - a")+"."],["« "+M("x^2 + x^2 = x^4")+" »",false,M("x^2 + x^2 = 2x^2")+" ; c'est "+M("x^2 \\cdot x^2")+" qui vaut "+M("x^4")+"."],["« La somme de deux nombres impairs est paire »",true,M("(2n + 1) + (2m + 1) = 2(n + m + 1)")+"."]],
]);
return X({id:"reduire",lv:1,titre:"Vrai ou faux ? Justifie",
q:"Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie (calcul, contre-exemple ou propriété).",
parts:S.map((s)=>({label:s[0],pts:1})),sol:ul(S.map((s)=>"<b>"+(s[1]?"Vrai":"Faux")+"</b>. "+s[2]))});},
()=>{const k=R.int(2,6);
return X({id:"factor",lv:2,titre:"Deux méthodes",
q:"Pour simplifier "+M("3x(x + "+k+") - 2x(x + "+k+")")+", Noé développe tout, puis réduit. Léa met "+M("(x + "+k+")")+" en évidence.",
parts:[{label:"Fais le calcul de Noé.",pts:1},{label:"Fais le calcul de Léa.",pts:1},{label:"Les deux résultats sont-ils égaux ? Quelle méthode préfères-tu, et pourquoi ?",pts:1}],
sol:ul([M("3x^2 + "+3*k+"x - 2x^2 - "+2*k+"x = x^2 + "+k+"x")+".",M("(x + "+k+")(3x - 2x) = x(x + "+k+")")+".","Oui : "+M("x(x + "+k+") = x^2 + "+k+"x")+". La méthode de Léa est plus courte : le facteur commun saute aux yeux."])});},
];



const sE=(v)=>(v<0?" - "+-v:" + "+v),tE=(v)=>{if(Number.isInteger(v))return String(v);for(let d=2;d<=60;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d);return N(v);};
const xE=(r)=>(r===0?"x":"x"+sE(-r));
const SE=(vs)=>M(vs.length?"S = \\{"+vs.slice().sort((a,b)=>a-b).map(tE).join(" \\,;\\, ")+"\\}":"S = \\varnothing");
const EXE=[

()=>{let notes,k,m,x,S;for(let t=0;t<200;t++){notes=Array.from({length:4},()=>pk([3.5,4,4.5,5,5.5]));k=pk([2,3]);m=pk([4.5,5]);S=notes.reduce((a,b)=>a+b,0);x=(m*(4+k)-S)/ k;if(x>=3.5&&x<=6&&Number.isInteger(x*2))break;x=null;}
if(x===null){notes=[4,4.5,5,4];k=2;m=4.5;S=17.5;x=5;}
const m2=m+0.5,x2=(m2*(4+k)-S)/ k;
return X({id:"probeq",lv:1,titre:"Les notes du semestre",
q:"Au premier semestre, Lina a obtenu "+notes.map((v)=>T(v)).join(", ")+". L'examen final compte "+(k===2?"double":"triple")+" (comme "+k+" notes).",
parts:[{label:"Calcule sa moyenne actuelle.",pts:1},{label:"Écris une équation, puis trouve la note qu'il lui faut à l'examen pour obtenir exactement "+T(m)+" de moyenne.",pts:2},{label:"Peut-elle encore obtenir "+T(m2)+" de moyenne ? Explique.",pts:1}],
sol:ul([M(N(S)+" : 4 = "+N(S/ 4))+".",M("\\frac{"+N(S)+" + "+k+"x}{"+(4+k)+"} = "+N(m))+", donc "+M(N(S)+" + "+k+"x = "+N(m*(4+k)))+" et "+M("x = "+N(x))+".",x2<=6?"Oui : il lui faudrait "+M(N(x2))+", ce qui est possible (note maximale 6).":"Non : il lui faudrait "+M(N(+x2.toFixed(2)))+", plus que la note maximale 6."])});},

()=>{const a=pk([12,14,15,16]),b=pk([6,7,8]),x=R.int(8,16),F=(a-b)*x,U=a*(x+R.int(6,12)),n1=x-R.int(3,5),n2=x+R.int(3,6);
return X({id:"probeq",lv:2,titre:"Deux forfaits de fitness",
q:"Formule A : "+Q(a,"CHF")+" la séance. Formule B : un abonnement de "+Q(F,"CHF")+" par an, puis "+Q(b,"CHF")+" la séance. Formule C : "+Q(U,"CHF")+" par an, séances illimitées.",
parts:[{label:"Combien coûtent "+n1+" séances avec A ? avec B ?",pts:1},{label:"Écris une équation et trouve le nombre de séances pour lequel A et B coûtent autant.",pts:2},{label:"Noé prévoit "+n2+" séances. Quelle formule lui conseilles-tu entre A et B ? Justifie.",pts:1},{label:"À partir de combien de séances C est-elle plus avantageuse que A ?",pts:1}],
sol:ul(["A : "+M(n1+" \\cdot "+a+" = "+n1*a)+" CHF ; B : "+M(F+" + "+n1+" \\cdot "+b+" = "+(F+n1*b))+" CHF.",M(a+"x = "+F+" + "+b+"x \\iff "+(a-b)+"x = "+F+" \\iff x = "+x)+" séances.","B : "+M(F+n2*b)+" CHF contre "+M(n2*a)+" CHF avec A ; au-delà de "+x+" séances, B est moins chère.",M(a+"x = "+U+" \\iff x = "+N(U/ a))+" : à partir de "+(Math.floor(U/ a)+1)+" séances, C coûte moins que A."])});},

()=>{const b=pk([2,3,4]),h=pk([1.5,2,2.5]),B=b+pk([2,3,4]),A=((B+b)*h)/ 2,A2=A+pk([1,2,3])*h;
return X({id:"formule",lv:2,titre:"La coupe d'un canal",
q:"La coupe d'un canal est un trapèze de petite base "+M("b")+", de grande base "+M("B")+" et de hauteur "+M("h")+" : son aire est "+M("A = \\frac{(B + b) \\cdot h}{2}")+".",fig:FIG.trapezoid("B","b","h"),
parts:[{label:"Exprime "+M("h")+" en fonction de "+M("A")+", "+M("B")+" et "+M("b")+".",pts:1},{label:"Exprime "+M("B")+" en fonction des autres lettres.",pts:2},{label:"Calcule "+M("B")+" pour "+M("b = "+b)+" m, "+M("h = "+N(h))+" m et "+M("A = "+N(A))+" m².",pts:1},{label:"On veut une aire de "+Q(A2,"m²")+" sans changer "+M("b")+" ni "+M("h")+". De combien faut-il élargir la grande base ?",pts:1}],
sol:ul([M("h = \\frac{2A}{B + b}")+".",M("B + b = \\frac{2A}{h}")+", donc "+M("B = \\frac{2A}{h} - b")+".",M("B = \\frac{2 \\cdot "+N(A)+"}{"+N(h)+"} - "+b+" = "+N(B))+" m.",M("\\frac{2 \\cdot "+N(A2)+"}{"+N(h)+"} - "+b+" = "+N((2*A2)/ h-b))+" m : il faut l'élargir de "+M(N((2*A2)/ h-b-B))+" m."])});},

()=>{const a=R.int(2,6),b=R.int(2,7),c=R.int(2,9),d=R.int(1,9);
return X({id:"eqspec",lv:1,titre:"Équations sous la loupe",
q:"Résous chaque équation et donne l'ensemble des solutions.",
parts:[{label:M(a+"(x - "+b+") + "+a*b+" = "+a+"x"),pts:1},{label:M(c+"x + "+d+" = "+c+"(x + 1)"),pts:1},{label:M(c+2+"x + "+d+" = "+c+"x + "+d),pts:1},{label:"Invente une équation du 1er degré qui n'a aucune solution, et explique pourquoi.",pts:1}],
sol:ul([M(a+"x - "+a*b+" + "+a*b+" = "+a+"x")+" : "+M("0 = 0")+", vrai ; tous les nombres sont solutions, "+M("S = \\mathbb{R}")+".",M(c+"x + "+d+" = "+c+"x + "+c)+" : "+M(d+" = "+c)+(d===c?", vrai : "+M("S = \\mathbb{R}"):", faux : "+M("S = \\varnothing"))+".",M("2x = 0")+", donc "+M("x = 0")+" : "+M("S = \\{0\\}")+" (une solution, ce n'est pas « aucune »).","Par exemple "+M("x + 1 = x + 2")+" : les "+M("x")+" s'éliminent et il reste "+M("1 = 2")+", faux."])});},

()=>{const w=pk([20,24,30]),h=pk([15,16,18]),x=pk([2,3,4,5]),A=(w+2*x)*(h+2*x),c=w*h-A,x2=-(w+h)/ 2-x;
return X({id:"probeq2",lv:2,titre:"Le cadre",
q:"Une affiche de "+Q(w,"cm")+" sur "+Q(h,"cm")+" est entourée d'un cadre de largeur constante "+M("x")+" cm. L'ensemble occupe "+Q(A,"cm^2")+".",fig:FIG.rectFig(10,7,Math.max(w,h)+" + 2x",Math.min(w,h)+" + 2x"),
parts:[{label:"Exprime l'aire de l'ensemble en fonction de "+M("x")+", sous forme développée.",pts:1},{label:"Montre que "+M("x")+" vérifie "+M("4x^2 + "+2*(w+h)+"x "+sE(c).trim()+" = 0")+".",pts:1},{label:"Résous cette équation.",pts:2},{label:"Quelle est la largeur du cadre ? Pourquoi écarte-t-on l'autre solution ?",pts:1}],
sol:ul([M("("+w+" + 2x)("+h+" + 2x) = 4x^2 + "+2*(w+h)+"x + "+w*h)+".",M("4x^2 + "+2*(w+h)+"x + "+w*h+" = "+A)+", on soustrait "+A+".","On divise par 2 : "+M("2x^2 + "+(w+h)+"x "+sE(c/ 2).trim()+" = 0")+" ; "+M("\\Delta = "+((w+h)**2-8*(c/ 2)))+", "+M("x = "+x)+" ou "+M("x = "+tE(x2))+".",x+" cm : une largeur ne peut pas être négative."])});},

()=>{const J=[];for(let Lg=12;Lg<=40;Lg++)for(let l=8;l<Lg;l++)for(let x=1;x<=l/ 2;x++)if(2*(Lg-x)*(l-x)===Lg*l)J.push([Lg,l,x]);
const[Lg,l,x]=pk(J),x2=Lg+l-x;
return X({id:"probeq2",lv:3,titre:"Le jardin et ses allées",
q:"Un jardin rectangulaire de "+Q(Lg,"m")+" sur "+Q(l,"m")+" est traversé par deux allées perpendiculaires de même largeur "+M("x")+" m, parallèles aux côtés. Le reste est du gazon.",
parts:[{label:"Explique pourquoi l'aire du gazon vaut "+M("("+Lg+" - x)("+l+" - x)")+" (tu peux « pousser » les allées contre les bords).",pts:1},{label:"On veut autant d'allées que de gazon. Écris l'équation et ramène-la à la forme "+M("x^2 + bx + c = 0")+".",pts:2},{label:"Résous-la et donne la largeur des allées.",pts:2}],
sol:ul(["En regroupant les allées contre deux bords, le gazon forme un rectangle de "+M("("+Lg+" - x)")+" sur "+M("("+l+" - x)")+".",M("("+Lg+" - x)("+l+" - x) = \\frac{"+Lg*l+"}{2} = "+(Lg*l)/ 2)+", soit "+M("x^2 - "+(Lg+l)+"x + "+(Lg*l)/ 2+" = 0")+".",M("x = "+x)+" ou "+M("x = "+x2)+" ; "+x2+" m est plus large que le jardin : les allées mesurent "+x+" m."])});},

()=>{const T=pk([3,4,5]),h0=5*T*T,t1=T-1,h1=h0-5*t1*t1;
return X({id:"eq2fact",lv:2,titre:"La chute d'une bille",
q:"On lâche une bille du haut d'une tour de "+Q(h0,"m")+". Après "+M("t")+" secondes, elle se trouve à la hauteur "+M("h = "+h0+" - 5t^2")+" (en m).",
parts:[{label:"À quelle hauteur est-elle après 1 s ? après 2 s ? A-t-elle parcouru deux fois plus de chemin pendant les 2 s ?",pts:1},{label:"Quand est-elle à "+Q(h1,"m")+" ?",pts:1},{label:"Quand touche-t-elle le sol ? Pourquoi garde-t-on une seule solution ?",pts:2},{label:"Exprime "+M("t")+" en fonction de "+M("h")+".",pts:1}],
sol:ul([M(h0-5)+" m et "+M(h0-20)+" m : elle a parcouru 5 m, puis 20 m en tout, soit 4 fois plus (la chute s'accélère).",M("5t^2 = "+5*t1*t1+" \\iff t^2 = "+t1*t1)+", "+M("t = "+t1)+" s.",M("5t^2 = "+h0+" \\iff t^2 = "+T*T)+", "+M("t = "+T)+" s ; "+M("t = -"+T)+" est écarté : le temps est positif depuis le lâcher.",M("t = \\sqrt{\\frac{"+h0+" - h}{5}}")+"."])});},

()=>{let p,q;do{p=R.int(1,9)*pk([1,-1]);q=R.int(1,9)*pk([1,-1]);}while(p===q||p===-q);const s=p+q,pr=p*q;
return X({id:"eq2disc",lv:3,titre:"Une équation, trois méthodes",
q:"On veut résoudre "+M(poly([1,-s,pr])+" = 0")+".",
parts:[{label:"Résous-la en factorisant (trouve deux nombres de somme "+M(-s)+" et de produit "+M(pr)+").",pts:2},{label:"Résous-la avec le discriminant.",pts:2},{label:"Vérifie que la somme des solutions vaut "+M("-\\frac{b}{a}")+" et leur produit "+M("\\frac{c}{a}")+".",pts:1},{label:"Quelle méthode préfères-tu ici ? Laquelle marche toujours ?",pts:1}],
sol:ul([M("("+xE(p)+")("+xE(q)+") = 0")+" : "+SE([p,q])+".",M("\\Delta = "+(s*s-4*pr)+" = "+Math.abs(p-q)+"^2")+", "+M("x = \\frac{"+s+" \\pm "+Math.abs(p-q)+"}{2}")+" : mêmes solutions.","Somme "+M(p+" + "+(q<0?"("+q+")":q)+" = "+s+" = -\\frac{"+-s+"}{1}")+" ; produit "+M(pr)+".","La factorisation est rapide quand on voit les deux nombres ; le discriminant marche toujours, même quand les solutions ne sont pas entières."])});},

()=>{const C1=pk([15,20,25,35]),F2=pk([50,59,68,86,95]);
return X({id:"formule",lv:2,titre:"Celsius et Fahrenheit",
q:"Aux États-Unis, on mesure la température en degrés Fahrenheit : "+M("F = \\frac{9}{5}C + 32")+", où "+M("C")+" est la température en degrés Celsius.",
parts:[{label:"Il fait "+C1+" °C à Genève. Combien de degrés Fahrenheit ?",pts:1},{label:"Exprime "+M("C")+" en fonction de "+M("F")+".",pts:2},{label:"Il fait "+F2+" °F à New York. Fait-il plus chaud qu'à Genève ?",pts:1},{label:"Existe-t-il une température qui s'écrit avec le même nombre dans les deux échelles ? Laquelle ?",pts:2}],
sol:ul([M("\\frac{9}{5} \\cdot "+C1+" + 32 = "+N((9*C1)/ 5+32))+" °F.",M("F - 32 = \\frac{9}{5}C")+", donc "+M("C = \\frac{5}{9}(F - 32)")+".",M("\\frac{5}{9}("+F2+" - 32) = "+tE(((F2-32)*5)/ 9))+" °C : "+(((F2-32)*5)/ 9>C1?"oui, plus chaud":((F2-32)*5)/ 9===C1?"la même température":"non, plus froid")+".","Oui : "+M("x = \\frac{9}{5}x + 32 \\iff -\\frac{4}{5}x = 32 \\iff x = -40")+" : "+M("-40")+" °C = "+M("-40")+" °F."])});},

()=>{const p=R.int(1,3),q=p+R.int(1,3),a=p*p+q*q,b=p*p*q*q;
return X({id:"bicarre",lv:3,titre:"Un degré 4 déguisé",
q:"On veut résoudre "+M("x^4 - "+a+"x^2 + "+b+" = 0")+".",
parts:[{label:"On pose "+M("X = x^2")+". Écris l'équation en "+M("X")+".",pts:1},{label:"Résous-la.",pts:1},{label:"Reviens à "+M("x")+" et donne toutes les solutions.",pts:2},{label:"Combien de solutions aurait "+M("x^4 + "+a+"x^2 + "+b+" = 0")+" ? Explique sans calcul.",pts:1}],
sol:ul([M("X^2 - "+a+"X + "+b+" = 0")+".",M("(X - "+p*p+")(X - "+q*q+") = 0")+" : "+M("X = "+p*p)+" ou "+M("X = "+q*q)+".",M("x^2 = "+p*p)+" ou "+M("x^2 = "+q*q)+" : "+SE([-q,-p,p,q])+".","Aucune : pour tout "+M("x")+", "+M("x^4 + "+a+"x^2 + "+b+" \\ge "+b+" > 0")+"."])});},

()=>{let b,r,pp,a;for(let t=0;t<80;t++){b=R.int(-2,3);r=R.int(Math.max(1-b,0),6);pp=1-2*b-r;a=b*b-r*pp;if(pp+b<0&&r!==pp&&pp+a>=0)break;a=null;}
if(a===null){b=1;r=2;pp=-3;a=7;}
return X({id:"eqirr",lv:2,titre:"Racine et vérification",
q:"On veut résoudre "+M("\\sqrt{x"+sE(a)+"} = x"+sE(b))+".",
parts:[{label:"Élève les deux membres au carré et ramène l'équation à la forme "+M("x^2 + px + q = 0")+".",pts:1},{label:"Résous cette équation du 2e degré.",pts:1},{label:"Vérifie chaque valeur dans l'équation de départ. Conclus.",pts:2},{label:"Explique pourquoi élever au carré peut faire apparaître une « fausse » solution.",pts:1}],
sol:ul([M("x"+sE(a)+" = x^2 "+sE(2*b).trim()+"x + "+b*b)+", soit "+M(poly([1,2*b-1,b*b-a])+" = 0")+".",M("x = "+r)+" ou "+M("x = "+pp)+".","Pour "+M(r)+" : "+M("\\sqrt{"+(r+a)+"} = "+Math.sqrt(r+a))+" et "+M(r+b)+" ✓. Pour "+M(pp)+" : "+M("\\sqrt{"+(pp+a)+"} = "+Math.sqrt(pp+a))+" mais "+M(pp+b)+" ✗. "+M("S = \\{"+r+"\\}")+".","Si "+M("A^2 = B^2")+", on a "+M("A = B")+" <b>ou</b> "+M("A = -B")+" : le carré « oublie » le signe, donc il faut vérifier."])});},
];
const RAISONE=[
()=>{const k=R.int(2,9),w=pk(["Sam","Léa","Noé"]);
return X({id:"eq2fact",lv:1,titre:"Trouve l'erreur",
q:w+" résout "+M("x^2 = "+k+"x")+" : « je divise par "+M("x")+", donc "+M("x = "+k)+" ».",
parts:[{label:"Vérifie que "+M("x = 0")+" est aussi solution.",pts:1},{label:"Explique l'erreur de "+w+".",pts:1},{label:"Résous correctement.",pts:1}],
sol:ul([M("0^2 = 0")+" et "+M(k+" \\cdot 0 = 0")+" : oui.","Diviser par "+M("x")+" suppose "+M("x \\ne 0")+" : on perd la solution "+M("x = 0")+". On ne divise jamais par l'inconnue.",M("x^2 - "+k+"x = x(x - "+k+") = 0")+" : "+M("S = \\{0 \\,;\\, "+k+"\\}")+"."])});},
()=>{const[a,b]=pk([[2,3],[3,4],[4,6],[2,5],[3,5]]),L2=(a*b)/ gcd(a,b),c=R.int(1,6),w=pk(["Inès","Yanis","Mia"]),A=L2/ a,B=L2/ b,solx=(-L2*c)/(A-B),wrongX=-c/(A-B);
return X({id:"eqfrac",lv:2,titre:"Trouve l'erreur",
q:w+" résout "+M("\\frac{x}{"+a+"} + "+c+" = \\frac{x}{"+b+"}")+" : « je multiplie par "+L2+" : "+M(A+"x + "+c+" = "+B+"x")+", donc "+M("x = "+tE(wrongX))+" ».",
parts:[{label:"Vérifie la solution de "+w+". Que constates-tu ?",pts:1},{label:"Quelle est l'erreur ? Corrige et résous.",pts:2}],
sol:ul([M("\\frac{"+tE(wrongX)+"}{"+a+"} + "+c+" = "+tE(wrongX/ a+c))+" et "+M("\\frac{"+tE(wrongX)+"}{"+b+"} = "+tE(wrongX/ b))+" : les deux membres diffèrent, la solution est fausse.","Le terme "+c+" n'a pas été multiplié par "+L2+" : on multiplie <b>chaque</b> terme. "+M(A+"x + "+L2*c+" = "+B+"x")+", donc "+M((A-B)+"x = "+-L2*c)+" et "+M("x = "+tE(solx))+"."])});},
()=>{const S=pk([
[["« L'équation "+M("x^2 + 4 = 0")+" a deux solutions, 2 et −2. »",false,M("2^2 + 4 = 8 \\ne 0")+" ; "+M("x^2 = -4")+" n'a pas de solution."],["« "+M("x^2 - 6x + 9 = 0")+" a au moins une solution. »",true,M("(x - 3)^2 = 0")+" : "+M("x = 3")+" ("+M("\\Delta = 0")+")."],["« "+M("(x - 3)(x + 5) = 0")+" et "+M("4(x - 3)(x + 5) = 0")+" ont les mêmes solutions. »",true,"Le facteur 4 ne s'annule jamais : 3 et −5 dans les deux cas."]],
[["« Une équation du 2e degré a toujours deux solutions. »",false,"Contre-exemple : "+M("x^2 + 1 = 0")+" n'en a aucune ; "+M("x^2 = 0")+" n'en a qu'une."],["« "+M("(x - 3)(x + 5) = 4")+" donne "+M("x = 7")+" ou "+M("x = -1")+". »",false,"Le produit nul ne marche qu'avec 0 ; "+M("x = 7")+" donne "+M("4 \\cdot 12 = 48 \\ne 4")+"."],["« Il existe une infinité d'équations de solutions 3 et −5. »",true,M("k(x - 3)(x + 5) = 0")+" pour tout "+M("k \\ne 0")+"."]],
[["« Si "+M("\\Delta < 0")+", l'équation n'a pas de solution réelle. »",true,M("\\sqrt{\\Delta}")+" n'existe pas."],["« "+M("x^3 = 9x")+" a pour solutions 3 et −3. »",false,"Il manque "+M("x = 0")+" : "+M("x(x - 3)(x + 3) = 0")+"."],["« "+M("\\sqrt{x} = -2")+" a pour solution "+M("x = 4")+". »",false,M("\\sqrt{4} = 2 \\ne -2")+" : une racine n'est jamais négative, aucune solution."]],
]);
return X({id:"eq2disc",lv:2,titre:"Vrai ou faux ? Justifie",
q:"Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie (calcul, contre-exemple ou propriété).",
parts:S.map((s)=>({label:s[0],pts:1})),sol:ul(S.map((s)=>"<b>"+(s[1]?"Vrai":"Faux")+"</b>. "+s[2]))});},
()=>{const w=pk(["Noé","Lina","Yanis"]),r=2,p=-3;
return X({id:"eqirr",lv:2,titre:"Deux solutions ?",
q:w+" résout "+M("\\sqrt{x + 7} = x + 1")+" : « au carré, "+M("x + 7 = x^2 + 2x + 1")+", soit "+M("x^2 + x - 6 = 0")+", donc "+M("S = \\{-3 \\,;\\, 2\\}")+" ».",
parts:[{label:"Vérifie les deux valeurs dans l'équation de départ.",pts:1},{label:"Corrige la conclusion de "+w+" et explique ce qui s'est passé.",pts:2}],
sol:ul(["Pour 2 : "+M("\\sqrt{9} = 3 = 2 + 1")+" ✓. Pour −3 : "+M("\\sqrt{4} = 2")+" mais "+M("-3 + 1 = -2")+" ✗.",M("S = \\{2\\}")+". En élevant au carré, on résout aussi "+M("\\sqrt{x + 7} = -(x + 1)")+" : −3 est une solution « parasite » de cette autre équation."])});},
()=>{let p,q;do{p=R.int(1,7);q=-R.int(1,7);}while(p===-q);
return X({id:"eq2",lv:2,titre:"Construis une équation",
q:"On cherche des équations dont on connaît les solutions.",
parts:[{label:"Écris une équation dont les solutions sont exactement "+p+" et "+q+", puis développe-la.",pts:1},{label:"Écris une autre équation, différente, qui a les mêmes solutions.",pts:1},{label:"Écris une équation du 2e degré qui a "+p+" pour seule solution.",pts:1},{label:"Écris une équation du 2e degré qui n'a aucune solution.",pts:1}],
sol:ul([M("("+xE(p)+")("+xE(q)+") = 0")+", soit "+M(poly([1,-(p+q),p*q])+" = 0")+".","Par exemple "+M("2("+xE(p)+")("+xE(q)+") = 0")+" (n'importe quel facteur non nul).",M("("+xE(p)+")^2 = 0")+".",M("x^2 + 1 = 0")+" (un carré plus 1 n'est jamais nul)."])});},
];
RICH.eq1c={ids:["eq1","eqfrac","eqspec","formule","probeq","eq2fact","eq2","eq2disc","probeq2","eq3","bicarre","eqirr"],label:"Équations",ex:EXE,raison:RAISONE,minutes:45};
RICH.litt11={ids:["litelab","valnum","reduire","monomes","parenth","distrib","idrem","factor"],label:"Calcul littéral",ex:EXL,raison:RAISONL,minutes:45,minA:2};
RICH.prop11={ids:["utemps","ucomp","vitesse","gquot"],label:"Proportionnalité, grandeurs quotients et unités",ex:EX,raison:RAISON,minutes:45,minA:2};
})();




function richChapter(ids,profile){
if(profile===undefined)profile=typeof state!=="undefined"&&state&&state.profile;
const tr=profile&&profile.track==="mp"&&profile.grade>=12?"mp":profile&&profile.grade>=12?"col":null;
let best=null,n=0;
for(const[k,c]of Object.entries(RICH)){
if((c.track==="mp"&&tr!=="mp")||(c.track==="col"&&tr==="mp"))continue;



if(c.min&&profile&&profile.system==="CH"&&profile.grade<c.min)continue;
const gOk=c.grades&&profile?profile.system==="CH"&&profile.track!=="mp"&&c.grades.includes(profile.grade):null;
if(gOk===false)continue;
const m=ids.filter((id)=>c.ids.includes(id)).length+(c.track&&c.track===tr?0.5:0)+(gOk?0.5:0);
if(m>n){best=k;n=m;}
}
return best&&Math.floor(n)*2>=ids.length?best:null;
}













const DEFIS={};
const DEFX=(()=>{
const OUT=DEFIS;
const P=(q,parts,hints,sol,fig)=>({fig,q,hints,sol,
parts:parts.map(([label,v,o])=>({label,spec:v&&typeof v==="object"?v:Object.assign({kind:"value",value:v},typeof o==="number"?{round:o}:{})}))});

const SET=(values)=>({kind:"set",values:[...values].sort((a,b)=>a-b)});

const pk=R.pick,ri=R.int;



const grp=(v,sep,dp)=>{const[i,f]=String(+(+v).toFixed(10)).split(".");return(Math.abs(+i)>=1000?i.replace(/\B(?=(\d{3})+(?!\d))/g,sep):i)+(f?dp+f:"");};

const D=(v)=>grp(v,"\\text{'}","{,}"),T=(v)=>grp(v,"'",",").replace(/^-/,"−"),nb=(v)=>grp(+(+v).toFixed(6),"\\text{'}","{,}");

const sgD=(v)=>(v<0?" - "+D(-v):" + "+D(v)),tT=(v)=>(v<0?"("+T(v)+")":T(v));

const PAIR=(x,y)=>({kind:"pair",values:[x,y]}),SOLS=(ivs)=>({kind:"solset",ivs}),RAD=(v)=>({kind:"value",value:v,radical:true});

const cfD=(v)=>(v===1?"":v===-1?"-":D(v));

const pl=(n,w)=>n+" "+w+(n>1?"s":"");



const r1=(v)=>Math.round(+(v*10).toPrecision(12))/ 10,r2c=(v)=>Math.round(+(v*100).toPrecision(12))/ 100;


const fx=(v)=>{if(Number.isInteger(v))return String(v);for(let d=2;d<=12;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d);
for(let d=13;d<=120;d++){let e=d;while(e%2===0)e/=2;while(e%5===0)e/=5;if(e>1&&Math.abs(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d);}return D(v);};

const lnT=(m,h)=>(m===1?"":m===-1?"-":fx(m))+"x"+(h?(h<0?" - "+fx(-h):" + "+fx(h)):"");

const fxT=(v)=>{if(Number.isInteger(v))return String(v);for(let d=2;d<=12;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return(v<0?"−":"")+Math.abs(Math.round(v*d))+"/"+d;return T(v);};

const xm=(p)=>(p===0?"x":p>0?"x - "+p:"x + "+-p);

const xmT=(p)=>(p===0?"x":p>0?"x − "+p:"x + "+-p);

const pr=(v)=>(v<0?"("+v+")":String(v));

const cntInt=(f,a=-10,b=10)=>{let c=0;for(let x=a;x<=b;x++)if(f(x))c++;return c;};

const pT=(cs)=>poly(cs).replace(/\^\{?2\}?/g,"²").replace(/\^\{?3\}?/g,"³").replace(/\\frac\{(\d+)\}\{(\d+)\}/g,"$1/$2").replace(/-/g,"−");

const rad=(d)=>(d*Math.PI)/ 180,deg=(r)=>(r*180)/ Math.PI;


const CHF=(v)=>(Number.isInteger(r2c(v))?D(r2c(v)):grp(Math.trunc(r2c(v)),"\\text{'}","{,}")+"{,}"+Math.abs(r2c(v)).toFixed(2).split(".")[1]);


const eqa=(x,r)=>(Math.abs(x-r)<1e-9?" = ":" \\approx ");

const CHFT=(v)=>(Number.isInteger(r2c(v))?T(r2c(v)):grp(Math.trunc(r2c(v)),"'",",")+","+Math.abs(r2c(v)).toFixed(2).split(".")[1]);





const CXP=(cx,q)=>Object.assign(q,{ctx:cx});

const ADD=(id,cx0,...fns)=>{const c=[].concat(cx0);OUT[id]=[...OUT[id].map((f,i)=>(c[i]?()=>CXP(c[i],f()):f)),...fns];};

const prn=(v)=>(v<0?"("+v+")":String(v));





const TAGX=(fn,cx)=>()=>{const q=fn();if(!q.ctx)q.ctx=cx;return q;};

const RSIMP=(a,n)=>{let o=a,r=n;for(let k=2;k*k<=r;k++)while(r%(k*k)===0){r/=k*k;o*=k;}return r===1?String(o):(o===1?"":o)+"\\sqrt{"+r+"}";};


const TAGR=(fn,L)=>()=>{const q=fn();if(!q.ctx){const t=String(q.q||"");const hit=L.find(([re])=>re.test(t));if(hit)q.ctx=hit[1];}return q;};

const TAGALL=(id,L)=>{for(const S of[PROB_EXTRA,PROBX])if(S&&S[id])S[id]=S[id].map((f)=>TAGR(f,L));};

const ADDX=(id,...fns)=>{if(PROB_EXTRA[id])PROB_EXTRA[id]=PROB_EXTRA[id].concat(fns);};

const sgn=(v)=>(v<0?" - "+-v:" + "+v);

const r6=(v)=>+(+v).toFixed(6);

const ENS=(cx,intro,A,B,un,wA,wB)=>{const[a,b]=A,[c,d]=B,inA=(n)=>n>=a&&n<b,inB=(n)=>n>c&&n<=d,cnt=(f)=>cntInt(f,-50,50);
return CXP(cx,P(intro,[["a) Combien "+un+" "+wA+" ?",cnt(inA)],["b) Combien "+un+" "+wA+" et "+wB+" ?",cnt((n)=>inA(n)&&inB(n))],["c) Combien "+un+" "+wA+" ou "+wB+" ?",cnt((n)=>inA(n)||inB(n))],["d) Combien "+un+" "+wA+" mais pas "+wB+" ?",cnt((n)=>inA(n)&&!inB(n))]],
["Traduis chaque condition par un intervalle : A = ["+a+" ; "+b+"[, B = ]"+c+" ; "+d+"]. Attention aux crochets (borne comprise ou non).","« et » : intersection A ∩ B ; « ou » : réunion A ∪ B ; « mais pas » : A \\ B."],
"A = "+M("["+a+" ; "+b+"[")+", B = "+M("]"+c+" ; "+d+"]")+". a) "+M(cnt(inA))+". b) "+M(cnt((n)=>inA(n)&&inB(n)))+". c) "+M(cnt((n)=>inA(n)||inB(n)))+". d) "+M(cnt((n)=>inA(n)&&!inB(n)))+"."));};

const MODA=(cx,lieu,unite,carte,illim)=>{let pA,pB,n1,FB,FC,s,best;
do{pA=ri(12,25);pB=ri(5,pA-4);n1=ri(6,18);FB=(pA-pB)*n1;FC=10*ri(Math.ceil((FB+pB*(n1+4))/ 10),120);s=(FC-FB)/ pB;best=cntInt((n)=>FB+pB*n<pA*n&&FB+pB*n<FC,1,50);}
while(Number.isInteger(s)||s>45||s<n1+4);
return CXP(cx,P(lieu+". Offre A : "+M(pA)+" CHF "+unite+". Offre B : "+carte+" à "+M(FB)+" CHF, puis "+M(pB)+" CHF "+unite+". Offre C : "+illim+" à "+M(FC)+" CHF par an.",
[["a) Nombre de "+(unite==="la séance"?"séances":"entrées")+" pour lequel A et B coûtent la même chose",n1],["b) À partir de combien de "+(unite==="la séance"?"séances":"entrées")+" C est-elle strictement moins chère que B ?",Math.floor(s)+1],["c) Pour combien de nombres de "+(unite==="la séance"?"séances":"entrées")+" de 1 à 50 l'offre B est-elle strictement la moins chère des trois ?",best]],
["Coûts pour "+M("n")+" : "+M("A(n) = "+pA+"n")+", "+M("B(n) = "+FB+" + "+pB+"n")+", "+M("C(n) = "+FC)+". Pour a) résous "+M("A(n) = B(n)")+".","b) "+M(FB+" + "+pB+"n > "+FC)+". c) B est la moins chère après le croisement avec A et avant le croisement avec C."],
"a) "+M(pA+"n = "+FB+" + "+pB+"n \\iff n = "+n1)+". b) "+M("n > \\frac{"+(FC-FB)+"}{"+pB+"} \\approx "+D(r2c(s)))+" : dès "+M(Math.floor(s)+1)+". c) De "+M(n1+1)+" à "+M(Math.floor(s))+" : "+M(best)+" valeurs."));};

const MORC=(cx,intro,unit)=>{let B,h0,p,Mx,tM,t1,Bud;
do{B=ri(3,8);h0=pk([1,2]);p=pk([1.5,2,2.5,3]);Mx=ri(18,35);tM=Math.ceil(h0+(Mx-B)/ p-1e-9);t1=ri(h0+2,tM-1);Bud=ri(B+4,Mx-2);}
while(tM-h0<4||Number.isInteger((Mx-B)/ p)||Number.isInteger((Bud-B)/ p)||t1<=h0||tM>10);
const pr1=B+p*(t1-h0),hb=h0+Math.floor((Bud-B)/ p+1e-9);
return CXP(cx,P(intro+" coûte "+M(B)+" CHF pour "+(h0===1?"la première heure":"les "+h0+" premières heures")+" (ou moins), puis "+M(CHF(p))+" CHF par heure supplémentaire commencée, avec un maximum de "+M(Mx)+" CHF par "+unit+".",
[["a) Prix pour "+t1+" heures (CHF)",pr1],["b) À partir de combien d'heures paie-t-on le maximum ?",tM],["c) Avec "+Bud+" CHF, combien d'heures entières peut-on garder la location au plus ?",hb]],
["Pour "+M("t")+" heures ("+M("t > "+h0)+") : prix "+M("= "+B+" + "+CHF(p)+" \\cdot (t - "+h0+")")+", sans dépasser "+Mx+" CHF.","b) Résous "+M(B+" + "+CHF(p)+"(t - "+h0+") \\ge "+Mx)+". c) "+M(B+" + "+CHF(p)+"(t - "+h0+") \\le "+Bud)+"."],
"a) "+M(B+" + "+CHF(p)+" \\cdot "+(t1-h0)+" = "+CHF(pr1))+" CHF. b) "+M("t - "+h0+" \\geq \\frac{"+(Mx-B)+"}{"+CHF(p)+"} \\approx "+D(r2c((Mx-B)/ p)))+" : dès "+M(tM)+" h. c) "+M("t - "+h0+" \\leq \\frac{"+(Bud-B)+"}{"+CHF(p)+"} \\approx "+D(r2c((Bud-B)/ p)))+" : "+M(hb)+" h."));};







const r0=(v)=>Math.round(+(+v).toPrecision(12));

const RFIX=(q)=>{for(const p of q.parts||[]){const s=p.spec;if(s&&s.kind==="value"&&typeof s.round==="number"&&s.round>0&&isFinite(s.value))s.value=+(Math.round(+(s.value/ s.round).toPrecision(12))*s.round).toFixed(10);}return q;};

const shuf=(a)=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=ri(0,i);[b[i],b[j]]=[b[j],b[i]];}return b;};

const LST=(a)=>M(a.map(D).join(" \\,;\\, "));

const PT=(p)=>"("+p.map(D).join(" \\,;\\, ")+")";

const sum=(a)=>a.reduce((u,v)=>u+v,0);

const sdev=(a)=>{const m=sum(a)/ a.length;return Math.sqrt(sum(a.map((x)=>(x-m)**2))/ a.length);};

const QS=(s)=>{const n=s.length,h=(n-1)/ 2;return[s[(h-1)/ 2],s[h],s[h+1+(h-1)/ 2]];};

const NOM=()=>pk(["Léa","Noé","Inès","Hugo","Chloé","Nathan","Lina","Elias","Maëlle","Liam"]);


const TAGS=(id,cx)=>{for(const S of[PROB_EXTRA,PROBX])if(S&&S[id])S[id]=S[id].map((f)=>TAGX(f,cx));};

const V3=(p)=>"("+p.join(" \\,;\\, ")+")",X3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],DOT3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],N3=(a)=>Math.hypot(...a),SUB3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];

const Cb2=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=(r*(n-k+i))/ i;return Math.round(r);};

const P3=(p)=>"("+p.map(D).join(" \\,;\\, ")+")";

const poly3=(n,d)=>{let o="";[[n[0],"x"],[n[1],"y"],[n[2],"z"],[d,""]].forEach(([c,v])=>{if(!c)return;const a=Math.abs(c),t=(a===1&&v?"":a)+v;o+=o?(c<0?" - ":" + ")+t:(c<0?"-":"")+t;});return o;};

const Cbn=(n,k)=>Cb2(n,k);

const HH={1:34,2:47.5,3:49.85};
return{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT};
})();
(()=>{
const{P,SET,pk,ri,grp,D,T,nb,sgD,tT,PAIR,SOLS,RAD,cfD,pl,r1,r2c,fx,lnT,fxT,xm,xmT,pr,cntInt,pT,rad,deg,CHF,eqa,CHFT,CXP,ADD,prn,TAGX,RSIMP,TAGR,TAGALL,ADDX,sgn,r6,ENS,MODA,MORC,r0,RFIX,shuf,LST,PT,sum,sdev,QS,NOM,TAGS,V3,X3,DOT3,N3,SUB3,Cb2,P3,poly3,Cbn,HH,OUT}=DEFX;
Object.assign(OUT,{

factor:[
()=>{
let a,b,c,z1,z2;
do{a=pk([2,2,3]);b=R.nz(-9,9);c=ri(3,11);z1=(c-b)/ a;z2=(-b-c)/ a;}
while(!Number.isInteger(z1)||!Number.isInteger(z2)||z1===0||z2===0||b===c||b===-c||Math.abs(z1-z2)<3);
const k=a*a,lo=Math.min(z1,z2),hi=Math.max(z1,z2),neg=hi-lo-1;
const bin=a+"x"+(b<0?" - "+-b:" + "+b);
return P("On considère "+M("E(x) = ("+bin+")^2 - "+c*c)+".",
[["a) Factorisée au maximum, "+M("E(x) = k(x - p)(x - q)")+". Que vaut "+M("k")+" ?",k],
["b) Solutions de "+M("E(x) = 0")+" (séparées par « ; »)",SET([z1,z2])],
["c) Combien d'entiers "+M("x")+" vérifient "+M("E(x) < 0")+" ?",neg]],
["\\(E(x)\\) est une différence de deux carrés : \\(A^2 - B^2 = (A - B)(A + B)\\), avec "+M("A = "+bin)+" et "+M("B = "+c)+". Puis mets "+a+" en évidence dans CHAQUE parenthèse.",
"Produit nul : chaque facteur peut valoir 0. Pour c) : \\(k > 0\\), et un produit \\((x - p)(x - q)\\) est négatif seulement quand \\(x\\) est ENTRE les deux solutions (un facteur positif, l'autre négatif)."],
M("E(x) = ("+bin+" - "+c+")("+bin+" + "+c+") = ("+a+"x"+sg(b-c)+")("+a+"x"+sg(b+c)+") = "+k+"("+xm(z1)+")("+xm(z2)+")")+". a) "+M("k = "+a+" \\cdot "+a+" = "+k)+" (piège : ne garder qu'un seul "+a+"). b) "+M("x = "+z1)+" ou "+M("x = "+z2)+". c) "+M("E(x) < 0")+" entre "+M(lo)+" et "+M(hi)+" (exclus) : "+M(neg)+" entiers.");
},
()=>{
let m,n,p;
do{m=pk([1,2,3]);n=ri(1,7);p=R.nz(-6,6);}while(gcd(m,n)!==1||(m===1&&n<2)||n===Math.abs(p)*m||n%m===0&&Math.abs(n/ m)===Math.abs(p));
const zs=[p,n/ m,-n/ m],cc=m*m*p*p;
const c2=m*m===1?"":m*m;
return P("On considère "+M("E(x) = "+c2+"x^2("+xm(p)+") - "+n*n+"("+xm(p)+")")+".",
[["a) Solutions de "+M("E(x) = 0")+" (séparées par « ; », fractions acceptées)",SET(zs)],
["b) On remplace "+M(n*n)+" par un nombre "+M("c > 0")+" : "+M(c2+"x^2("+xm(p)+") - c("+xm(p)+") = 0")+". Pour quelle valeur de "+M("c")+" cette équation n'a-t-elle plus que deux solutions ?",cc]],
["Mets le facteur commun "+M("("+xmT(p).replace(/−/g,"-")+")")+" en évidence : "+M("E(x) = ("+xmT(p).replace(/−/g,"-")+")("+c2+"x^2 - "+n*n+")")+". Le second facteur est une différence de deux carrés.",
"Trois facteurs du 1er degré, trois solutions (produit nul). Pour b) : les solutions sont "+p+" et "+M("\\pm \\sqrt{c}"+(m===1?"":" \\div "+m))+" ; il n'en reste que deux si l'une d'elles est égale à "+p+"."],
M("E(x) = ("+xm(p)+")("+c2+"x^2 - "+n*n+") = ("+xm(p)+")("+(m===1?"":m)+"x - "+n+")("+(m===1?"":m)+"x + "+n+")")+". a) "+M("x \\in \\{"+[...zs].sort((u,v)=>u-v).map(fx).join(" ; ")+"\\}")+". b) "+M(c2+"x^2 = c")+" donne "+M("x = \\pm"+(m===1?"\\sqrt{c}":"\\frac{\\sqrt{c}}{"+m+"}"))+" ; deux solutions seulement si l'une vaut "+M(p)+" : "+M("c = "+(m===1?"":m*m+" \\cdot ")+pr(p)+"^2 = "+cc)+".");
},
],

factor2:[
()=>{
let p,q;
do{p=R.nz(-7,7);q=ri(2,7);}while(Math.abs(p)===q);
const E=(x)=>(x-p)*(x-q)*(x+q),neg=cntInt((x)=>E(x)<0);
return P("On considère "+M("E(x) = "+poly([1,-p,-q*q,p*q*q]))+".",
[["a) Solutions de "+M("E(x) = 0")+" (séparées par « ; »)",SET([p,q,-q])],
["b) Combien d'entiers "+M("x")+" de "+M("-10")+" à "+M("10")+" vérifient "+M("E(x) < 0")+" ?",neg]],
["Pas de facteur commun aux 4 termes : groupe-les deux par deux, "+M("x^3 "+(p<0?"+ "+-p:"- "+p)+"x^2")+" et les deux derniers. Un facteur commun "+M("("+xm(p)+")")+" apparaît.",
M("E(x) = ("+xm(p)+")(x^2 - "+q*q+") = ("+xm(p)+")(x - "+q+")(x + "+q+")")+". Pour b) : tableau de signes avec les trois solutions."],
M("E(x) = x^2("+xm(p)+") - "+q*q+"("+xm(p)+") = ("+xm(p)+")(x^2 - "+q*q+") = ("+xm(p)+")(x - "+q+")(x + "+q+")")+". a) "+M("x \\in \\{"+[p,q,-q].sort((u,v)=>u-v).join(" ; ")+"\\}")+". b) "+M("E(x) < 0")+" à gauche de la plus petite solution et entre les deux autres : "+M(neg)+" entiers.");
},
()=>{
let k,r1_,r2_;
do{k=pk([-3,-2,2,3,4,5]);r1_=R.nz(-6,6);r2_=R.nz(-6,6);}while(r1_===r2_||r1_===-r2_);
const E=(x)=>k*x*(x-r1_)*(x-r2_),pos=cntInt((x)=>E(x)>0);
return P("On considère "+M("E(x) = "+poly([k,-k*(r1_+r2_),k*r1_*r2_,0]))+".",
[["a) Solutions de "+M("E(x) = 0")+" (séparées par « ; »)",SET([0,r1_,r2_])],
["b) Combien d'entiers "+M("x")+" de "+M("-10")+" à "+M("10")+" vérifient "+M("E(x) > 0")+" ?",pos]],
["Mets "+k+"x en évidence (le signe compris), puis factorise le trinôme qui reste : ses deux zéros ont pour produit "+r1_*r2_+" et pour somme "+(r1_+r2_)+".",
M("E(x) = "+k+"x("+xm(r1_)+")("+xm(r2_)+")")+". Pour b) : tableau de signes, sans oublier le signe de "+M(k)+" devant."],
M("E(x) = "+k+"x("+poly([1,-(r1_+r2_),r1_*r2_])+") = "+k+"x("+xm(r1_)+")("+xm(r2_)+")")+". a) "+M("x \\in \\{"+[0,r1_,r2_].sort((u,v)=>u-v).join(" ; ")+"\\}")+". b) Tableau de signes ("+(k>0?"coefficient positif : "+M("E(x) > 0")+" entre les deux plus petites solutions et à droite de la plus grande":"coefficient négatif : "+M("E(x) > 0")+" à gauche de la plus petite solution et entre les deux plus grandes")+") : "+M(pos)+" entiers.");
},
],

eq2:[
()=>{
const w=ri(4,15),k=ri(2,9),A=w*(w+k),L=w+k,dg=Math.sqrt(w*w+L*L);
return P("Un rectangle a une longueur de "+M(k)+" cm de plus que sa largeur. Son aire vaut "+M(A)+" cm².",
[["a) Largeur (cm)",w],["b) Périmètre (cm)",2*(w+L)],["c) Diagonale (cm, au dixième)",dg,0.1]],
["Appelle "+M("x")+" la largeur : la longueur vaut "+M("x + "+k)+" et "+M("x(x + "+k+") = "+A)+".",
M("x^2 + "+k+"x - "+A+" = 0")+" : deux nombres de produit −"+A+" et de somme "+k+" (ou Δ). Une largeur est positive. Diagonale : Pythagore."],
M("x(x + "+k+") = "+A+" \\iff x^2 + "+k+"x - "+A+" = 0 \\iff (x - "+w+")(x + "+L+") = 0")+". a) "+M("x = "+w)+" cm ("+M(-L)+" est impossible). b) "+M("2("+w+" + "+L+") = "+2*(w+L))+" cm. c) "+M("\\sqrt{"+w+"^2 + "+L+"^2} \\approx "+D(r1(dg)))+" cm.");
},
()=>{
let x,a,b,A,diff;
do{a=ri(2,9);b=ri(2,9);x=ri(b+3,20);A=(x+a)*(x-b);diff=A-x*x;}while(a===b||diff===0);
return P("On allonge un côté d'un carré de "+M(a)+" cm et on raccourcit l'autre de "+M(b)+" cm. Le rectangle obtenu a une aire de "+M(A)+" cm².",
[["a) Côté du carré (cm)",x],["b) Aire du rectangle moins aire du carré (cm², négatif si elle diminue)",diff]],
["Appelle x le côté du carré : (x + "+a+")(x − "+b+") = "+A+". Développe et ramène tout d'un côté.",
"x² "+(a-b<0?"− "+(b-a):"+ "+(a-b))+"x − "+(a*b+A)+" = 0 ; garde la solution positive. Puis compare "+A+" et x²."],
M("(x + "+a+")(x - "+b+") = "+A+" \\iff "+poly([1,a-b,-(a*b+A)])+" = 0 \\iff (x - "+x+")(x + "+(x+a-b)+") = 0")+". a) "+M("x = "+x)+" cm. b) "+M(A+" - "+x*x+" = "+diff)+" cm²"+(diff<0?" : l'aire diminue.":"."));
},
],
eq2fact:[
()=>{
const Tt=pk([2,3,4,5,6]),H=5*Tt*Tt,tm=Tt/ Math.SQRT2;
return P("On lâche une bille du haut d'une tour de "+M(H)+" m. Sa hauteur vaut "+M("h(t) = "+H+" - 5t^2")+" (m, "+M("t")+" en s).",
[["a) Instant où elle touche le sol (s)",Tt],["b) Instant où elle passe à mi-hauteur (s, au centième)",tm,0.01],["c) Durée de la seconde moitié de la chute (s, au centième)",Tt-tm,0.01]],
["Sol : "+M("h(t) = 0")+". Mi-hauteur : "+M("h(t) = "+D(H/ 2))+".",M("5t^2 = "+H)+" donne "+M("t^2 = "+Tt*Tt)+". Puis "+M("5t^2 = "+D(H/ 2))+" donne "+M("t^2 = "+D(Tt*Tt/ 2))+" : garde la solution positive. La seconde moitié dure (temps total − temps à mi-hauteur)."],
"a) "+M("5t^2 = "+H+" \\iff t^2 = "+Tt*Tt)+", "+M("t = "+Tt)+" s. b) "+M("5t^2 = "+D(H/ 2)+" \\iff t = \\sqrt{"+D(Tt*Tt/ 2)+"} \\approx "+D(r2c(tm)))+" s. c) "+M(Tt+" - "+D(r2c(tm))+" \\approx "+D(r2c(Tt-tm)))+" s : la bille accélère, la seconde moitié est plus rapide.");
},
()=>{
let t1,t2;do{t1=ri(1,4);t2=ri(t1+1,6);}while(t1+t2>9);
const v=5*(t1+t2),H1=5*t1*t2,s=(t1+t2)/ 2,hm=-5*s*s+v*s;
return P("On lance une balle vers le haut depuis le sol. Sa hauteur vaut "+M("h(t) = "+v+"t - 5t^2")+" (m, "+M("t")+" en s).",
[["a) Durée du vol, jusqu'au retour au sol (s)",t1+t2],["b) Instants où la balle est à "+H1+" m (séparés par « ; »)",SET([t1,t2])],["c) Hauteur maximale (m)",hm]],
["Sol : h(t) = 0, factorise t("+v+" − 5t). Pour b) : "+v+"t − 5t² = "+H1+", ramène tout d'un côté et divise par 5.",
"t² − "+(t1+t2)+"t + "+t1*t2+" = 0 : deux solutions de produit "+t1*t2+" et de somme "+(t1+t2)+". La hauteur est maximale au milieu des deux instants."],
"a) "+M("t("+v+" - 5t) = 0")+" : "+M("t = "+(t1+t2))+" s. b) "+M("t^2 - "+(t1+t2)+"t + "+t1*t2+" = (t - "+t1+")(t - "+t2+") = 0")+" : "+M(t1)+" s (en montant) et "+M(t2)+" s (en descendant). c) Au milieu, "+M("t = "+D(s))+" s : "+M("h = "+D(hm))+" m.");
},
],
idrem:[
()=>{
const k=ri(2,9),N=pk([1999,2001,2026,3001,5004,997]),n0=ri(6,40);
return P("On étudie "+M("A = (n + "+k+")^2 - (n - "+k+")^2")+".",
[["a) Après réduction, "+M("A = c \\cdot n")+". Que vaut "+M("c")+" ?",4*k],
["b) Calcule "+M("("+N+" + "+k+")^2 - ("+N+" - "+k+")^2")+" sans développer les carrés",4*k*N],
["c) Pour quel nombre "+M("n")+" a-t-on "+M("A = "+4*k*n0)+" ?",n0]],
["Développe les deux carrés avec les identités, en mettant le second entre parenthèses (le signe moins s'applique à tout).",
"A = "+4*k+"n. b) Remplace n par "+N+". c) Résous "+4*k+"n = "+4*k*n0+"."],
"a) "+M("n^2 + "+2*k+"n + "+k*k+" - (n^2 - "+2*k+"n + "+k*k+") = "+4*k+"n")+". b) "+M(4*k+" \\cdot "+N+" = "+nb(4*k*N))+". c) "+M("n = "+n0)+".");
},
()=>{
let k,n,A;do{k=ri(2,8);n=ri(k+4,25);A=n*n-k*k;}while(false);
return P("On transforme un carré en rectangle : un côté est allongé de "+M(k)+" cm, l'autre raccourci de "+M(k)+" cm. Le rectangle a une aire de "+M(A)+" cm².",
[["a) De combien l'aire a-t-elle diminué (cm²) ?",k*k],["b) Côté du carré (cm)",n],["c) Périmètre du rectangle (cm)",4*n]],
["Avec "+M("x")+" le côté du carré : "+M("(x + "+k+")(x - "+k+") = x^2 - "+k*k)+" (identité).","Donc "+M("x^2 = "+A+" + "+k*k)+". Périmètre : 2 · (longueur + largeur)."],
"a) "+M("(x + "+k+")(x - "+k+") = x^2 - "+k*k)+" : l'aire diminue de "+M(k*k)+" cm², quel que soit le carré. b) "+M("x^2 = "+(A+k*k))+", "+M("x = "+n)+" cm. c) "+M("2("+(n+k)+" + "+(n-k)+") = "+4*n)+" cm (le même que le carré).");
},
],

polyop:[
()=>{
let a,b,x0,Tg;do{a=R.nz(-6,6);b=ri(2,7);x0=R.nz(-9,9);Tg=2*a*x0+a*a+b*b;}while(Math.abs(a)===b||Tg===0);
const ap=a<0?"x - "+-a:"x + "+a;
return P("On pose "+M("A(x) = ("+ap+")^2 - (x - "+b+")(x + "+b+")")+".",
[["a) Coefficient de "+M("x")+" dans "+M("A(x)")+" réduit",2*a],["b) Terme constant de "+M("A(x)")+" réduit",a*a+b*b],["c) Solution de "+M("A(x) = "+Tg),x0]],
["Développe chaque produit (identités), puis soustrais en changeant TOUS les signes de la seconde parenthèse.","Les "+M("x^2")+" s'éliminent : "+M("A(x)")+" est du 1er degré, "+M("A(x) = "+Tg)+" est une équation simple."],
M("A(x) = x^2 "+(a<0?"- "+-2*a:"+ "+2*a)+"x + "+a*a+" - (x^2 - "+b*b+") = "+poly([2*a,a*a+b*b]))+". c) "+M(poly([2*a,a*a+b*b])+" = "+Tg+" \\iff x = "+x0)+".");
},
()=>{
let a,b,c,n0,Tg;do{a=ri(1,7);b=ri(2,9);c=ri(2,12);n0=ri(3,30);Tg=(a+b-c)*n0+a*b;}while(a===b||c===a+b||Tg<=0);
return P("On compare les aires de deux rectangles : l'un mesure "+M("(n + "+a+")")+" sur "+M("(n + "+b+")")+", l'autre "+M("n")+" sur "+M("(n + "+c+")")+". On note "+M("D")+" la différence (premier moins second).",
[["a) Coefficient de "+M("n")+" dans "+M("D")+" réduite",a+b-c],["b) Pour quel "+M("n")+" a-t-on "+M("D = "+Tg)+" ?",n0]],
["Développe les deux produits, puis soustrais : les "+M("n^2")+" s'éliminent.",M("D = "+(a+b-c)+"n + "+a*b)+" ; résous "+M("D = "+Tg)+"."],
M("D = n^2 + "+(a+b)+"n + "+a*b+" - (n^2 + "+c+"n) = "+poly([a+b-c,a*b],"n"))+". b) "+M(poly([a+b-c,a*b],"n")+" = "+Tg+" \\iff n = "+n0)+".");
},
],
trinfact:[
()=>{
let k,p,q;do{k=pk([2,3,4,5]);p=ri(1,6);q=ri(p+2,14);}while(false);
const s=(p+q)/ 2,bm=k*((q-p)/ 2)**2;
return P("Une entreprise fabrique "+M("x")+" centaines d'objets. Son bénéfice vaut "+M("B(x) = "+poly([-k,k*(p+q),-k*p*q]))+" (en milliers de CHF).",
[["a) Productions pour lesquelles le bénéfice est nul (séparées par « ; »)",SET([p,q])],["b) Production qui donne le plus grand bénéfice (centaines)",s],["c) Bénéfice maximal (milliers de CHF)",bm]],
["Factorise "+M("B(x)")+" : mets "+M(-k)+" en évidence, puis factorise le trinôme (somme-produit ou Δ).",M("B(x) = "+-k+"(x - "+p+")(x - "+q+")")+". La parabole est symétrique : le sommet est au milieu des deux zéros."],
M("B(x) = -"+k+"("+poly([1,-(p+q),p*q])+") = -"+k+"(x - "+p+")(x - "+q+")")+". a) "+M(p)+" et "+M(q)+" centaines. b) "+M("\\frac{"+p+" + "+q+"}{2} = "+D(s))+". c) "+M("B("+D(s)+") = "+D(bm))+" milliers de CHF.");
},
],
f2:[
()=>{
let b,P0,d;do{b=pk([2,4,5,10]);P0=2*ri(15,40);d=ri(3,P0/ 2-3);}while(false);
const a=b*P0,pm=P0/ 2,Rm=b*pm*pm,p1=pm-d,p2=pm+d,Rv=p1*(a-b*p1);
return P("Un club vend des t-shirts. Au prix de "+M("p")+" CHF, il en vend "+M(a+" - "+b+"p")+". La recette vaut "+M("R(p) = p("+a+" - "+b+"p)")+".",
[["a) Prix qui donne la plus grande recette (CHF)",pm],["b) Recette maximale (CHF)",Rm],["c) Les deux prix qui donnent une recette de "+Rv+" CHF (séparés par « ; »)",SET([p1,p2])]],
[M("R(p) = 0")+" pour "+M("p = 0")+" et "+M("p = "+P0)+" ; le sommet de la parabole est au milieu.","c) Résous "+M(-b+"p^2 + "+a+"p = "+Rv)+" : divise par "+M(-b)+" puis factorise (ou Δ)."],
"a) Zéros "+M("0")+" et "+M(P0)+", sommet au milieu : "+M("p = "+pm)+" CHF. b) "+M("R("+pm+") = "+pm+" \\cdot "+(a-b*pm)+" = "+nb(Rm))+" CHF. c) "+M("p^2 - "+P0+"p + "+p1*p2+" = (p - "+p1+")(p - "+p2+") = 0")+" : "+M(p1)+" CHF ou "+M(p2)+" CHF.");
},
()=>{
const L=8*ri(4,15),xm_=L/ 4,Am=L*L/ 8;let d;do{d=ri(2,L/ 4-2);}while(false);
const x1=xm_-d,x2=xm_+d,A0=x1*(L-2*x1);
return P("Avec "+M(L)+" m de clôture, on entoure un enclos rectangulaire le long d'un mur (pas de clôture côté mur). On note "+M("x")+" la largeur (les deux côtés perpendiculaires au mur).",
[["a) Largeur x qui donne la plus grande aire (m)",xm_],["b) Aire maximale (m²)",Am],["c) Largeurs possibles pour une aire de "+A0+" m² (séparées par « ; »)",SET([x1,x2])]],
["Le côté parallèle au mur mesure "+M(L+" - 2x")+", donc "+M("A(x) = x("+L+" - 2x)")+".",M("A(x) = 0")+" pour "+M("x = 0")+" et "+M("x = "+L/ 2)+" : sommet au milieu. c) Résous "+M("x("+L+" - 2x) = "+A0)+"."],
M("A(x) = x("+L+" - 2x)")+". a) Zéros "+M("0")+" et "+M(L/ 2)+" : "+M("x = "+D(xm_))+" m. b) "+M("A = "+D(xm_)+" \\cdot "+D(L/ 2)+" = "+D(Am))+" m². c) "+M("2x^2 - "+L+"x + "+A0+" = 0 \\iff x^2 - "+L/ 2+"x + "+D(A0/ 2)+" = 0")+" : "+M("x = "+D(x1))+" ou "+M("x = "+D(x2))+" m.");
},
],
f2formes:[
()=>{
let a,h,k,dd;do{a=pk([1,2,-1,-2,3]);h=R.nz(-5,5);k=R.nz(-9,9);dd=ri(1,4);}while(Math.abs(a*dd*dd)>30);
const m=k+a*dd*dd,b=-2*a*h,c=a*h*h+k;
return P("On donne "+M("f(x) = "+poly([a,b,c]))+".",
[["a) Sommet : abscisse "+M("h"),h],["b) Sommet : ordonnée "+M("k"),k],["c) Solutions de "+M("f(x) = "+m)+" (séparées par « ; »)",SET([h-dd,h+dd])]],
["Forme canonique : "+(a===1?"":"mets "+a+" en évidence dans les termes en "+M("x")+", puis ")+"complète le carré, "+M("f(x) = "+(a===1?"":a===-1?"-":a)+"(x - h)^2 + k")+".",
M("f(x) = "+m+" \\iff "+(a===1?"":a+" \\cdot ")+"(x - h)^2 = "+(m-k))+" : isole le carré, puis "+M("x - h = \\pm \\ldots")+"."],
M("f(x) = "+(a===1?"":a===-1?"-":a)+"("+xm(h)+")^2"+sg(k))+". c) "+(a===1?"":M((a===-1?"-":a)+"("+xm(h)+")^2 = "+(m-k))+", ")+M("("+xm(h)+")^2 = "+dd*dd)+", "+M("x = "+h+" \\pm "+dd)+" : "+M(h-dd)+" et "+M(h+dd)+".");
},
],
ineq2:[
()=>{
let r1_,r2_;do{r1_=ri(2,9);r2_=ri(r1_+3,20);}while(false);
const S=r1_+r2_,A=r1_*r2_;
return P("Un rectangle a un périmètre de "+M(2*S)+" m. On note "+M("x")+" la longueur d'un de ses côtés (en m). On veut une aire d'au moins "+M(A)+" m².",
[["a) Plus petite valeur possible de x (m)",r1_],["b) Plus grande valeur possible de x (m)",r2_],["c) Aire maximale possible (m²)",(S/ 2)**2]],
["L'autre côté mesure "+M(S+" - x")+", donc "+M("x("+S+" - x) \\ge "+A)+".",M("x^2 - "+S+"x + "+A+" \\le 0")+" : factorise, puis signe (la parabole est sous l'axe entre ses zéros). L'aire est maximale pour un carré."],
M("x("+S+" - x) \\geq "+A+" \\iff x^2 - "+S+"x + "+A+" \\leq 0 \\iff (x - "+r1_+")(x - "+r2_+") \\leq 0")+" : "+M("x \\in ["+r1_+" ; "+r2_+"]")+". c) Carré de côté "+M(D(S/ 2))+" : "+M(D((S/ 2)**2))+" m².");
},
],

pyth:[
()=>{
const[c,legs]=pk([[25,[7,15]],[50,[14,30]],[65,[16,25,33,39]],[85,[13,36,40,51]]]);
const L=c/ 10;let f1,f2;do{f1=pk(legs);f2=pk(legs);}while(f2<=f1);
const h=(f)=>Math.sqrt(c*c-f*f)/ 10,h1=h(f1),h2=h(f2);
return P("Une échelle de "+M(D(L))+" m est appuyée contre un mur vertical, son pied à "+M(D(f1/ 10))+" m du mur. Le pied glisse et s'arrête à "+M(D(f2/ 10))+" m du mur.",
[["a) Hauteur atteinte au départ (m)",h1,0.01],["b) Hauteur atteinte à la fin (m)",h2,0.01],["c) De combien de cm le haut de l'échelle est-il descendu ?",(h1-h2)*100,1]],
["Deux triangles rectangles : l'échelle ("+T(L)+" m) est toujours l'hypoténuse.","hauteur² = "+T(L)+"² − (distance du pied)². Puis la différence des deux hauteurs, en cm."],
"a) "+M("\\sqrt{"+D(L)+"^2 - "+D(f1/ 10)+"^2} = "+D(h1))+" m. b) "+M("\\sqrt{"+D(L)+"^2 - "+D(f2/ 10)+"^2} = "+D(h2))+" m. c) "+M(D(h1)+" - "+D(h2)+" = "+D(r2c(h1-h2)))+" m, soit "+M(Math.round((h1-h2)*100))+" cm (alors que le pied n'a reculé que de "+M(Math.round(f2*10-f1*10))+" cm).");
},
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=pk([4,5,6,8,10]);
const Lg=k*q,lg=k*p,dg=k*r,gain=Lg+lg-dg,v=pk([1.25,1.5,2]),tg=gain/ v;
return P("Un parc rectangulaire mesure "+M(Lg)+" m sur "+M(lg)+" m. Pour aller d'un coin au coin opposé, Léa le traverse en diagonale ; Noé longe les bords. Ils marchent à "+M(D(v))+" m/s.",
[["a) Longueur de la diagonale (m)",dg],["b) Distance économisée par Léa (m)",gain],["c) Temps gagné par Léa (s, à l'unité)",tg,1]],
["La diagonale est l'hypoténuse d'un triangle rectangle dont les cathètes sont les côtés du parc.","Noé parcourt "+Lg+" + "+lg+" m. Temps = distance ÷ vitesse."],
"a) "+M("\\sqrt{"+Lg+"^2 + "+lg+"^2} = "+dg)+" m. b) "+M(Lg+lg+" - "+dg+" = "+gain)+" m. c) "+M(gain+" \\div "+D(v)+" \\approx "+Math.round(tg))+" s.");
},
],
trigo:[
()=>{
let al,be,d;do{al=ri(20,40);be=al+ri(10,25);d=10*ri(3,12);}while(be>70);
const ta=Math.tan(rad(al)),tb=Math.tan(rad(be)),x=(d*ta)/(tb-ta),H=x*tb;
return P("Pour mesurer la hauteur d'une tour, Inès vise son sommet sous un angle de "+M(be+"°")+". Elle recule de "+M(d)+" m (en ligne droite, en s'éloignant) et le vise alors sous "+M(al+"°")+". On néglige la taille d'Inès.",
[["a) Distance entre la tour et le premier point de visée (m, au dixième)",x,0.1],["b) Hauteur de la tour (m, au dixième)",H,0.1]],
["Appelle "+M("x")+" la distance du premier point au pied de la tour et "+M("H")+" la hauteur : "+M("\\tan "+be+"° = H \\div x")+" et "+M("\\tan "+al+"° = H \\div (x + "+d+")")+".",
M("H = x \\cdot \\tan "+be+"° = (x + "+d+") \\cdot \\tan "+al+"°")+". Résous cette équation en "+M("x")+" (regroupe les "+M("x")+" d'un côté), puis calcule "+M("H")+"."],
M("x \\tan "+be+"° = (x + "+d+")\\tan "+al+"° \\iff x = \\frac{"+d+" \\tan "+al+"°}{\\tan "+be+"° - \\tan "+al+"°} \\approx "+D(r1(x)))+" m. b) "+M("H = x \\tan "+be+"° \\approx "+D(r1(H)))+" m.",GF.elev(al,be,{al:al+"°",be:be+"°",d:d+" m",h:"?"}));
},
()=>{
const h=pk([36,42,48,54,60,75]),pc=pk([6,8,10,12]),Lh=h/ pc,Lr=Math.sqrt(Lh*Lh+(h/ 100)**2),ang=deg(Math.atan(pc/ 100));
return P("Une rampe pour fauteuil roulant doit monter de "+M(h)+" cm. Sa pente vaut "+M(pc+"\\,\\%")+" (elle monte de "+M(pc)+" cm pour 100 cm à l'horizontale).",
[["a) Longueur horizontale nécessaire (m, au centième)",r2c(Lh),0.01],["b) Longueur de la rampe elle-même (m, au centième)",r2c(Lr),0.01],["c) Angle de la rampe avec le sol (°, au dixième)",r1(ang),0.1]],
["Pente = dénivelé ÷ distance horizontale. Attention aux unités : passe tout en mètres.","La rampe est l'hypoténuse (Pythagore). Angle : tan α = "+pc+" ÷ 100."],
"a) "+M("0{,}"+String(h).padStart(2,"0")+" \\div 0{,}"+String(pc).padStart(2,"0")+" = "+D(Lh))+" m. b) "+M("\\sqrt{"+D(Lh)+"^2 + "+D(h/ 100)+"^2} \\approx "+D(r2c(Lr)))+" m. c) "+M("\\tan \\alpha = "+D(pc/ 100))+", "+M("\\alpha \\approx "+D(r1(ang))+"°")+".",GF.slope(ang,{v:h+" cm",h:"?"}));
},
],

trigexact:[
()=>{
const a=pk([6,12,18,24,30]),hq=a/ 2,Aq=a*a/ 4,rq=a/ 6,s3=Math.sqrt(3);
const ex=(k)=>(k===1?"":k)+"√3";
return Object.assign(P("Un panneau a la forme d'un triangle équilatéral de "+M(a)+" cm de côté. On y peint le plus grand disque possible (cercle inscrit, dont le centre est au tiers de la hauteur depuis la base).",
[["a) Hauteur du triangle (cm, valeur exacte, écrite avec √)",hq*s3],["b) Aire du triangle (cm², valeur exacte)",Aq*s3],["c) Rayon du disque (cm, valeur exacte)",rq*s3]],
["La hauteur coupe le côté en deux : triangle rectangle d'angle 60°, "+M("\\sin 60° = \\frac{\\sqrt{3}}{2}")+" (ou Pythagore).","Hauteur "+M("= "+a+" \\cdot \\frac{\\sqrt{3}}{2}")+". Aire = base · hauteur ÷ 2. Rayon = hauteur ÷ 3."],
"a) "+M("h = "+a+" \\cdot \\frac{\\sqrt{3}}{2} = "+(hq===1?"":hq)+"\\sqrt{3}")+" cm. b) "+M("\\frac{"+a+" \\cdot "+hq+"\\sqrt{3}}{2} = "+Aq+"\\sqrt{3}")+" cm². c) "+M("r = \\frac{h}{3} = "+(rq===1?"":rq)+"\\sqrt{3}")+" cm."),{ctx:"panneau"});
},
()=>{
const a=pk([30,40,50,60,80]),s3=Math.sqrt(3),ap=a/ 2,A=(3*a*a)/ 2;
return Object.assign(P("Une table a la forme d'un hexagone régulier de "+M(a)+" cm de côté : elle est formée de six triangles équilatéraux qui se rejoignent au centre.",
[["a) Distance du centre au milieu d'un côté (apothème, cm, valeur exacte, écrite avec √)",ap*s3],["b) Aire de la table (cm², valeur exacte)",A*s3],["c) Distance entre deux sommets opposés (cm)",2*a]],
["L'apothème est la hauteur d'un des triangles équilatéraux : "+M("\\text{côté} \\cdot \\sin 60° = \\text{côté} \\cdot \\frac{\\sqrt{3}}{2}")+".","Aire = 6 · (côté · apothème ÷ 2). Deux sommets opposés : deux côtés bout à bout en passant par le centre."],
"a) "+M(a+" \\cdot \\frac{\\sqrt{3}}{2} = "+ap+"\\sqrt{3}")+" cm. b) "+M("6 \\cdot \\frac{"+a+" \\cdot "+ap+"\\sqrt{3}}{2} = "+D(A)+"\\sqrt{3}")+" cm². c) "+M("2 \\cdot "+a+" = "+2*a)+" cm."),{ctx:"hexagone"});
},
()=>{
const t=pk([30,45,60]),L=pk([4,6,8,10]),r=(t*Math.PI)/ 180,h=L*Math.sin(r),w=L*Math.cos(r),A=(h*w)/ 2;
const ex={30:[L/ 2+"",L/ 2+"\\sqrt{3}","\\frac{1}{2}","\\frac{\\sqrt{3}}{2}"],45:[L/ 2+"\\sqrt{2}",L/ 2+"\\sqrt{2}","\\frac{\\sqrt{2}}{2}","\\frac{\\sqrt{2}}{2}"],60:[L/ 2+"\\sqrt{3}",L/ 2+"","\\frac{\\sqrt{3}}{2}","\\frac{1}{2}"]}[t];
const At=t===45?D((L*L)/ 4):Number.isInteger((L*L)/ 8)?(L*L)/ 8+"\\sqrt{3}":"\\frac{"+(L*L)/ 4+"\\sqrt{3}}{2}";
return Object.assign(P("Un chevron de toit de "+M(L)+" m est incliné à "+M(t+"°")+" par rapport à l'horizontale. Avec le plancher du grenier et un mur vertical, il forme un triangle rectangle.",
[["a) Hauteur du mur (m, valeur exacte)",h],["b) Largeur au sol, de l'angle de "+t+"° au mur (m, valeur exacte)",w],["c) Aire du triangle (m², valeur exacte)",A]],
["Le chevron est l'hypoténuse : hauteur "+M("= "+L+" \\cdot \\sin "+t+"°")+", largeur "+M("= "+L+" \\cdot \\cos "+t+"°")+".",M("\\sin "+t+"°")+" et "+M("\\cos "+t+"°")+" ont des valeurs exactes ("+M("\\frac{\\sqrt{2}}{2}")+", "+M("\\frac{\\sqrt{3}}{2}")+", "+M("\\frac{1}{2}")+"). Aire = hauteur · largeur ÷ 2."],
"a) "+M(L+" \\cdot "+ex[2]+" = "+ex[0])+" m. b) "+M(L+" \\cdot "+ex[3]+" = "+ex[1])+" m. c) "+M("\\frac{"+ex[0]+" \\cdot "+ex[1]+"}{2} = "+At+(t===45?"":" \\approx "+D(r2c(A))))+" m²."),{ctx:"toit"});
},
],
trigrel:[
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=ri(2,6);
return P("Dans un triangle rectangle, un angle aigu "+M("\\alpha")+" vérifie "+M("\\tan \\alpha = "+frac(p,q))+". Le périmètre du triangle vaut "+M(k*(p+q+r))+" cm.",
[["a) "+M("\\sin \\alpha")+" (fraction)",p/ r],["b) Hypoténuse (cm)",k*r],["c) Aire (cm²)",(k*p*k*q)/ 2]],
["tan α = opposé ÷ adjacent : les côtés de l'angle droit sont "+p+"t et "+q+"t pour un certain t. Pythagore donne l'hypoténuse en fonction de t.",
"Hypoténuse = "+r+"t, périmètre = "+(p+q+r)+"t = "+k*(p+q+r)+"."],
"Opposé "+M(p+"t")+", adjacent "+M(q+"t")+", hypoténuse "+M("\\sqrt{"+p*p+" + "+q*q+"}\\,t = "+r+"t")+". a) "+M("\\sin\\alpha = "+frac(p,r))+". b) "+M((p+q+r)+"t = "+k*(p+q+r))+", "+M("t = "+k)+" : "+M(k*r)+" cm. c) "+M("\\frac{"+k*p+" \\cdot "+k*q+"}{2} = "+(k*p*k*q)/ 2)+" cm².");
},
],
sinlaw:[
()=>{
let v1,v2,g,t;do{v1=ri(8,20);v2=ri(8,20);g=5*ri(8,26);t=pk([1.5,2,2.5,3]);}while(v1===v2);
const a=v1*t,b=v2*t,c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(rad(g))),sm=Math.min(a,b);
const angS=deg(Math.asin((sm*Math.sin(rad(g)))/ c)),Dd=10*Math.ceil((c/ t)*1.6/ 10),tD=Dd/(c/ t);
return P("Deux bateaux quittent le port "+M("O")+" en même temps, en ligne droite : "+M("A")+" à "+M(v1)+" km/h, "+M("B")+" à "+M(v2)+" km/h. Leurs routes forment un angle de "+M(g+"°")+".",
[["a) Distance AB après "+T(t)+" h (km, au dixième)",c,0.1],["b) Angle du triangle OAB en "+(a<b?"B":"A")+" (°, au dixième)",angS,0.1],["c) Après combien d'heures seront-ils à "+Dd+" km l'un de l'autre ? (h, au centième)",tD,0.01]],
["Après "+T(t)+" h : OA = "+T(a)+" km, OB = "+T(b)+" km. Théorème du cosinus pour AB.",
"b) Théorème du sinus : l'angle cherché est en face du plus petit côté, il est aigu. c) Le triangle s'agrandit proportionnellement au temps : AB = "+T(r2c(c/ t))+" km par heure."],
"a) "+M("AB^2 = "+D(a)+"^2 + "+D(b)+"^2 - 2 \\cdot "+D(a)+" \\cdot "+D(b)+" \\cos "+g+"°")+", "+M("AB \\approx "+D(r1(c)))+" km. b) "+M("\\sin = \\frac{"+D(sm)+" \\sin "+g+"°}{AB}")+", angle "+M("\\approx "+D(r1(angS))+"°")+". c) "+M(Dd+" \\div "+D(r2c(c/ t))+" \\approx "+D(r2c(tD)))+" h.");
},
()=>{
let a,b;do{a=10*ri(4,11);b=10*ri(5,12);}while(b-a<20);
const g=pk([40,50,60,70,80,100,110]),c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(rad(g))),al=deg(Math.asin((a*Math.sin(rad(g)))/ c)),be=180-g-al,A=0.5*a*b*Math.sin(rad(g));
return P("Un terrain triangulaire "+M("ABC")+" a deux côtés "+M("a = BC = "+a)+" m et "+M("b = AC = "+b)+" m, qui forment l'angle "+M("\\gamma = "+g+"°")+" en "+M("C")+". On veut le résoudre complètement.",
[["a) Côté c = AB (m, au dixième)",c,0.1],["b) Angle α en A (°, au dixième)",al,0.1],["c) Angle β en B (°, au dixième)",be,0.1],["d) Aire du terrain (m², à l'unité)",A,1]],
["Théorème du cosinus pour \\(c\\) ; puis théorème du sinus pour \\(\\alpha\\), en face du plus petit côté \\(a\\) (\\(\\alpha\\) est donc aigu).","c) Somme des angles. d) Aire : \\(\\mathcal{A} = \\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin\\gamma\\)."],
"a) "+M("c^2 = "+a+"^2 + "+b+"^2 - 2 \\cdot "+a+" \\cdot "+b+" \\cos "+g+"°")+", "+M("c \\approx "+D(r1(c)))+" m. b) "+M("\\sin\\alpha = \\frac{"+a+" \\sin "+g+"°}{c}")+", "+M("\\alpha \\approx "+D(r1(al))+"°")+". c) "+M("\\beta = 180° - "+g+"° - \\alpha \\approx "+D(r1(be))+"°")+". d) "+M("\\frac{1}{2} \\cdot "+a+" \\cdot "+b+" \\cdot \\sin "+g+"° \\approx "+nb(Math.round(A)))+" m².");
},
],
triaire:[
()=>{
let a,b,g;do{a=5*ri(4,14);b=5*ri(4,14);g=5*ri(7,26);}while(a===b);
const A=0.5*a*b*Math.sin(rad(g)),c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(rad(g))),h=(2*A)/ c;
return P("Un terrain triangulaire a deux côtés de "+M(a)+" m et "+M(b)+" m qui forment un angle de "+M(g+"°")+".",
[["a) Aire (m², à l'unité)",A,1],["b) Troisième côté (m, au dixième)",c,0.1],["c) Distance du sommet de l'angle de "+g+"° au troisième côté (m, au dixième)",h,0.1]],
["Aire : \\(\\mathcal{A} = \\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin\\gamma\\). Pour c), calcule d'abord le troisième côté (théorème du cosinus).","Cette distance est la hauteur relative au troisième côté : aire = ½ · côté · hauteur, donc hauteur = 2 · aire ÷ côté (valeurs non arrondies)."],
"a) "+M("\\frac{1}{2} \\cdot "+a+" \\cdot "+b+" \\sin "+g+"° \\approx "+nb(Math.round(A)))+" m². b) "+M("c^2 = "+a+"^2 + "+b+"^2 - 2 \\cdot "+a+" \\cdot "+b+" \\cos "+g+"°")+", "+M("c \\approx "+D(r1(c)))+" m. c) Hauteur "+M("\\frac{2 \\cdot "+nb(r1(A))+"}{"+D(r1(c))+"} \\approx "+D(r1(h)))+" m.");
},
],

proba:[
()=>{
let r,v;do{r=ri(3,8);v=ri(2,7);}while(r===v);
const n=r+v,Prr=(r*(r-1))/(n*(n-1)),Pvv=(v*(v-1))/(n*(n-1));
return P("Une urne contient "+M(r)+" boules rouges et "+M(v)+" vertes. On tire au hasard deux boules sans remise. On gagne si elles sont de la même couleur. (fractions acceptées)",
[["a) P(deux rouges)",Prr],["b) P(gagner)",Prr+Pvv],["c) P(au moins une verte)",1-Prr]],
["Arbre à deux étages : après un premier tirage, il reste "+(n-1)+" boules, et une de moins de la couleur tirée.","Gagner = deux rouges OU deux vertes (on additionne). « Au moins une verte » est le contraire de « deux rouges »."],
"a) "+M("\\frac{"+r+"}{"+n+"} \\cdot \\frac{"+(r-1)+"}{"+(n-1)+"} = "+frac(r*(r-1),n*(n-1)))+". b) "+M(frac(r*(r-1),n*(n-1))+" + "+frac(v*(v-1),n*(n-1))+" = "+frac(r*(r-1)+v*(v-1),n*(n-1)))+". c) "+M("1 - "+frac(r*(r-1),n*(n-1))+" = "+frac(n*(n-1)-r*(r-1),n*(n-1)))+".");
},
()=>{
const s=pk([4,5,6,8,9,10]);
let cs=0,both=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){if(i+j===s){cs++;if(i===j)both++;}}
return P("On lance deux dés équilibrés. On gagne si la somme vaut "+M(s)+" OU si on fait un double. (fractions acceptées)",
[["a) P(somme = "+s+")",cs/ 36],["b) P(double)",1/ 6],["c) P(gagner)",(cs+6-both)/ 36]],
["Tableau à double entrée : 36 issues équiprobables. Compte les cases où la somme vaut "+s+".","Gagner : cases « somme "+s+" » plus cases « double », sans compter deux fois une case qui est les deux à la fois."],
"a) "+M(cs)+" cases : "+M(frac(cs,36))+". b) "+M("\\frac{6}{36} = \\frac{1}{6}")+". c) "+(both?"Le double "+M(s/ 2+" + "+s/ 2)+" est compté une seule fois : ":"Aucun double ne fait "+M(s)+" : ")+M("\\frac{"+cs+" + 6"+(both?" - 1":"")+"}{36} = "+frac(cs+6-both,36))+".");
},
],
stats:[
()=>{
let xs,Mg,need;do{
xs=Array.from({length:5},()=>ri(6,11)/ 2);Mg=pk([4.5,5,5.5]);
need=((7*Mg)-xs.reduce((u,v)=>u+v,0))/ 2;}while(need<3.5||need>6||Math.abs(need*10-Math.round(need*10))>1e-9);
const sum=xs.reduce((u,v)=>u+v,0),so=[...xs].sort((u,v)=>u-v);
const[nm,il]=pk([["Yanis","Il"],["Lina","Elle"],["Noé","Il"],["Maëlle","Elle"],["Sacha","Il"]]);
return P("Les notes de "+nm+" : "+M(xs.map(D).join(" \\,;\\, "))+". Le prochain test compte double. "+il+" veut finir avec une moyenne de "+M(D(Mg))+".",
[["a) Moyenne actuelle (au centième)",sum/ 5,0.01],["b) Médiane actuelle",so[2]],["c) Note à obtenir au prochain test",need]],
["Un test qui compte double compte comme deux notes : il y aura 7 notes en tout.","Somme visée = "+M("7 \\cdot "+D(Mg))+" ; la note \\(x\\) vérifie "+M(D(sum)+" + 2x = "+D(7*Mg))+"."],
"a) "+M("\\frac{"+D(sum)+"}{5} \\approx "+D(r2c(sum/ 5)))+". b) Série triée : "+M(so.map(D).join(" \\,;\\, "))+", médiane "+M(D(so[2]))+". c) "+M(D(sum)+" + 2x = 7 \\cdot "+D(Mg)+" = "+D(7*Mg))+", "+M("x = "+D(need))+".");
},
],
pctvar:[
()=>{
const P0=20*ri(10,60);let h,b;do{h=pk([10,15,20,25,30]);b=pk([10,20,25,30,40]);}while(b<=h||(1+h/ 100)*(1-b/ 100)>=1);
const P1=P0*(1+h/ 100),P2=P1*(1-b/ 100),g=(P2/ P0-1)*100,back=(P0/ P2-1)*100;
return P("Un vélo coûte "+M(nb(P0))+" CHF. Son prix augmente de "+M(h+"\\,\\%")+", puis il est soldé à "+M("-"+b+"\\,\\%")+".",
[["a) Prix soldé (CHF)",P2,0.01],["b) Variation globale (%, négatif pour une baisse)",g,0.01],["c) Après les soldes, de quel pourcentage faut-il augmenter le prix pour revenir à "+nb(P0)+" CHF ? (%, au dixième)",back,0.1]],
["Hausse de "+h+" % : multiplier par "+T(1+h/ 100)+". Baisse de "+b+" % : multiplier par "+T(1-b/ 100)+". Les pourcentages ne s'additionnent pas.",
"Variation globale : "+T(1+h/ 100)+" · "+T(1-b/ 100)+" = "+T(r2c((1+h/ 100)*(1-b/ 100)*100)/ 100)+". c) Le pourcentage se calcule sur le prix soldé : "+nbT(P0)+" ÷ prix soldé."],
"a) "+M(nb(P0)+" \\cdot "+D(1+h/ 100)+" \\cdot "+D(1-b/ 100)+" = "+nb(r2c(P2)))+" CHF. b) "+M("\\frac{"+nb(r2c(P2))+"}{"+nb(P0)+"} = "+D(+(P2/ P0).toFixed(4)))+", soit "+M(D(r2c(g))+"\\,\\%")+" (et non "+M((h-b)+"\\,\\%")+"). c) "+M("\\frac{"+nb(P0)+"}{"+nb(r2c(P2))+"} \\approx "+D(+(P0/ P2).toFixed(4)))+" : "+M("+"+D(r1(back))+"\\,\\%")+".");
},
],

affine:[
()=>{
let p,f,d1,d2,B,km;do{p=pk([1.8,2.2,2.5,3.2,3.5]);f=pk([5,6,6.5,7,8]);d1=ri(3,9);d2=d1+ri(4,15);B=10*ri(5,12);km=Math.round(((B-f)/ p)*1e6)/ 1e6;}while(Number.isInteger(km)||km<d2);
const c1=r2c(f+p*d1),c2=r2c(f+p*d2);
return P("Un taxi facture une prise en charge fixe plus un prix par km. Une course de "+M(d1)+" km a coûté "+M(D(c1))+" CHF, une course de "+M(d2)+" km "+M(D(c2))+" CHF.",
[["a) Prix par km (CHF)",p],["b) Prise en charge (CHF)",f],["c) Nombre maximal de km entiers avec "+B+" CHF",Math.floor(km)]],
["La différence de prix correspond à la différence de km : prix par km = ("+T(c2)+" − "+T(c1)+") ÷ ("+d2+" − "+d1+").",
"Prise en charge = "+T(c1)+" − "+d1+" · (prix par km). c) Résous prise en charge + (prix par km) · x ≤ "+B+", puis prends l'entier inférieur."],
"a) "+M("\\frac{"+D(c2)+" - "+D(c1)+"}{"+(d2-d1)+"} = "+D(p))+" CHF/km. b) "+M(D(c1)+" - "+d1+" \\cdot "+D(p)+" = "+D(f))+" CHF. c) "+M(D(f)+" + "+D(p)+"x \\leq "+B+" \\iff x \\leq "+(Number.isInteger(Math.round(km*1e6)/ 1e3)?D(Math.round(km*1e3)/ 1e3):"\\frac{"+D(B-f)+"}{"+D(p)+"} \\approx "+D(r2c(km))))+" : "+M(Math.floor(km))+" km.");
},
],
droites:[
()=>{
let m,F,s1,s2,t;do{m=pk([2,-2,3,-3]);F=[ri(-3,3),ri(-3,3)];s1=ri(1,3);s2=ri(1,2);t=R.nz(-2,2);}while(F[1]-m*F[0]===0);
const A=[F[0]-s1,F[1]-m*s1],B=[F[0]+s2,F[1]+m*s2],C=[F[0]-m*t,F[1]+t],hh=F[1]-m*F[0],dist=Math.abs(t)*Math.sqrt(1+m*m);
return P("On donne "+M("A("+A[0]+" \\,;\\, "+A[1]+")")+", "+M("B("+B[0]+" \\,;\\, "+B[1]+")")+" et "+M("C("+C[0]+" \\,;\\, "+C[1]+")")+". On cherche le point "+M("H")+" de la droite "+M("(AB)")+" le plus proche de "+M("C")+".",
[["a) Pente de (AB)",m],["b) Ordonnée à l'origine de (AB)",hh],["c) Abscisse de H",F[0]],["d) Distance CH (au centième)",dist,0.01]],
["H est le pied de la perpendiculaire à (AB) passant par C : sa pente est −1 ÷ "+m+".",
"Écris l'équation de la perpendiculaire passant par C, puis résous le système des deux droites. CH par la formule de la distance (Pythagore)."],
"a) "+M("m = \\frac{"+B[1]+" - "+pr(A[1])+"}{"+B[0]+" - "+pr(A[0])+"} = "+m)+". b) "+M("y = "+m+"x"+sg(hh))+". c) Perpendiculaire de pente "+M(frac(-1,m))+" par "+M("C")+" ; intersection "+M("H("+F[0]+" \\,;\\, "+F[1]+")")+". d) "+M("CH = \\sqrt{"+(C[0]-F[0])**2+" + "+(C[1]-F[1])**2+"} \\approx "+D(r2c(dist)))+".");
},
],
inter:[
()=>{
const a=R.nz(-4,4),m=2*a,k=-a*a;
return P("La droite "+M("g(x) = "+m+"x + k")+" et la parabole "+M("f(x) = x^2")+". On cherche "+M("k")+" pour que la droite touche la parabole en un seul point (tangente).",
[["a) Valeur de "+M("k"),k],["b) Abscisse du point de contact",a],["c) Pour "+M("k = "+(k+4))+", distance entre les deux points d'intersection (au centième)",4*Math.sqrt(1+m*m),0.01]],
["Points communs : "+M("x^2 = "+poly([m,0])+" + k")+", soit "+M(poly([1,-m,0])+" - k = 0")+". Un seul point "+M("\\iff \\Delta = 0")+".",M("\\Delta = "+m*m+" + 4k")+". c) Résous "+M(poly([1,-m,a*a-4])+" = 0")+" ; les deux points sont sur la droite : distance = Pythagore avec l'écart des "+M("x")+" et l'écart des "+M("y")+"."],
M("\\Delta = "+m*m+" + 4k = 0")+" : a) "+M("k = "+k)+". b) "+M("x = \\frac{"+m+"}{2} = "+a)+". c) "+M(poly([1,-m,a*a-4])+" = 0")+" : "+M("x = "+(a-2))+" ou "+M(a+2)+" ; écart en x "+M(4)+", en y "+M(4*Math.abs(m))+" : "+M("\\sqrt{16 + "+16*m*m+"} \\approx "+D(r2c(4*Math.sqrt(1+m*m))))+".");
},
()=>{
let x1,x2,m,h;do{x1=ri(-5,1);x2=ri(x1+2,5);m=R.nz(-3,3);h=R.nz(-6,6);}while(x1===0||x2===0);
const b=-(x1+x2)+m,c=x1*x2+h,L=(x2-x1)*Math.sqrt(1+m*m);
return P("On donne "+M("f(x) = "+poly([1,b,c]))+" et "+M("g(x) = "+poly([m,h]))+".",
[["a) Abscisses des points d'intersection (séparées par « ; »)",SET([x1,x2])],["b) Longueur du segment qui joint ces deux points (au centième)",L,0.01]],
[M("f(x) = g(x) \\iff "+poly([1,b-m,c-h])+" = 0")+" : factorise ou Δ.","Calcule les ordonnées avec g (c'est plus simple), puis la distance entre les deux points (Pythagore)."],
M("f(x) = g(x) \\iff "+poly([1,b-m,c-h])+" = 0 \\iff ("+xm(x1)+")("+xm(x2)+") = 0")+". b) Points "+M("("+x1+" \\,;\\, "+(m*x1+h)+")")+" et "+M("("+x2+" \\,;\\, "+(m*x2+h)+")")+" : "+M("\\sqrt{"+(x2-x1)**2+" + "+(m*(x2-x1))**2+"} \\approx "+D(r2c(L)))+".");
},
],


f2expr:[
()=>{
let p,q,H,d,d1;
do{p=pk([4,5,6,8,10,12]);q=pk([2,4,5,8,10]);H=(p*p)/ q;d=ri(1,p-2);d1=ri(1,p-1);}while(!Number.isInteger(H)||H<4||H>36||d===d1);
const hd=H-(d*d)/ q,h1=H-(d1*d1)/ q;
return P("Une arche de pont a la forme d'une parabole. Ses deux pieds sont au sol, à "+M(2*p)+" m l'un de l'autre, et son sommet est à "+M(H)+" m de haut. On place l'origine au sol, au milieu des deux pieds.",
[["a) Dans "+M("f(x) = a(x - "+p+")(x + "+p+")")+", que vaut "+M("a")+" ? (fraction acceptée)",-1/ q],
["b) Un camion large de "+M(2*d)+" m passe au milieu. Hauteur de l'arche au-dessus de ses bords (m)",hd],
["c) À quelle distance du milieu l'arche est-elle à "+M(D(h1))+" m de haut ? (m)",d1]],
["Les pieds sont les zéros de f : x = −"+p+" et x = "+p+". Le sommet est sur l'axe de symétrie, au point (0 ; "+H+") : f(0) = "+H+" donne a.",
"b) Les bords du camion sont à "+d+" m du milieu : calcule f("+d+"). c) Résous f(x) = "+T(h1)+" : isole x², puis garde la distance positive."],
M("f(0) = a \\cdot (-"+p+") \\cdot "+p+" = -"+p*p+"a = "+H)+", donc "+M("a = "+frac(-1,q))+". b) "+M("f("+d+") = "+frac(-1,q)+"("+d+" - "+p+")("+d+" + "+p+") = "+D(hd))+" m. c) "+M(frac(-1,q)+"(x^2 - "+p*p+") = "+D(h1)+" \\iff x^2 = "+d1*d1)+" : "+M("x = "+d1)+" m de chaque côté du milieu.");
},
()=>{
let a,h,d,x1;
do{a=pk([2,3,-2,-3,0.5,-0.5]);h=R.nz(-5,5);d=ri(1,4);x1=h+R.nz(-3,3);}while(Math.abs(x1-h)===d||x1===0||Math.abs(h)===d);
const k=-a*d*d,y1=a*(x1-h)**2+k,f0=a*h*h+k;
return P("Une parabole a pour sommet "+M("S("+h+" \\,;\\, "+D(k)+")")+" et passe par le point "+M("("+x1+" \\,;\\, "+D(y1)+")")+".",
[["a) Coefficient "+M("a")+" de "+M("f(x) = a(x - h)^2 + k"),a],
["b) Zéros de "+M("f")+" (séparés par « ; »)",SET([h-d,h+d])],
["c) Ordonnée à l'origine "+M("f(0)"),f0]],
["Forme canonique avec le sommet : "+M("f(x) = a("+xm(h)+")^2 "+(k<0?"- "+D(-k):"+ "+D(k)))+". Remplace "+M("x")+" et "+M("f(x)")+" par les coordonnées du point pour trouver "+M("a")+".",
"b) "+M("f(x) = 0 \\iff ("+xm(h)+")^2 = "+D(-k)+" \\div "+(a<0?"("+D(a)+")":D(a)))+" : isole le carré, puis « ± ». c) Remplace "+M("x")+" par 0."],
"a) "+M("a \\cdot ("+x1+" - "+pr(h)+")^2"+sgD(k)+" = "+D(y1))+", soit "+M(D(a)+" \\cdot "+(x1-h)**2+sgD(k)+" = "+D(y1))+" : "+M("a = "+D(a))+". b) "+M("("+xm(h)+")^2 = "+d*d)+", "+M("x = "+h+" \\pm "+d)+" : "+M(h-d)+" et "+M(h+d)+". c) "+M("f(0) = "+D(a)+" \\cdot "+pr(h)+"^2"+sgD(k)+" = "+D(f0))+".");
},
],
f2trois:[
()=>{
let a,h,k,xs;
do{a=pk([1,2,3,-1,-2,-3]);h=R.nz(-4,4);k=R.nz(-9,9);xs=[...new Set([R.nz(-3,4),R.nz(-3,4),R.nz(-3,4)])];}while(xs.length<3||a*h*h+k===0);
xs.sort((u,v)=>u-v);
const b=-2*a*h,c=a*h*h+k,f=(x)=>a*x*x+b*x+c;
const eq=(x)=>M((x*x===1?"":x*x)+"a"+(x<0?" - "+(x===-1?"":-x):" + "+(x===1?"":x))+"b + c = "+f(x));
return P("Une parabole "+M("f(x) = ax^2 + bx + c")+" passe par les points "+xs.map((x)=>M("("+x+" \\,;\\, "+f(x)+")")).join(", ")+".",
[["a) "+M("a"),a],["b) "+M("b"),b],["c) "+M("c"),c],["d) Ordonnée du sommet (valeur extrême de "+M("f")+")",k]],
["Chaque point donne une équation a · x² + b · x + c = y. Aucune abscisse ne vaut 0 : c ne se lit pas directement. Soustrais les équations deux à deux pour éliminer c.",
"Il reste un système 2 × 2 en a et b. Puis le sommet : x = −b ÷ (2a), et son ordonnée est f(−b ÷ (2a))."],
xs.map(eq).join(" ; ")+". En éliminant "+M("c")+" puis "+M("b")+" : a) "+M("a = "+a)+", b) "+M("b = "+b)+", c) "+M("c = "+c)+" : "+M("f(x) = "+poly([a,b,c]))+". d) Sommet en "+M("x = \\frac{"+-b+"}{"+2*a+"} = "+h)+" : "+M("f("+h+") = "+k)+".");
},
()=>{
const T0=pk([4,5,6]),s=pk([0.2,0.4,0.6,0.8]);
const b=5*(T0-s),c=5*T0*s,h=(t)=>-5*t*t+b*t+c,tm=(T0-s)/ 2,hm=(5*(T0+s)**2)/ 4;
return P("Depuis le haut d'une falaise, on lance une pierre vers le haut ; elle retombe dans la mer. Sa hauteur au-dessus de la mer vaut "+M(D(h(1)))+" m après 1 s, "+M(D(h(2)))+" m après 2 s et "+M(D(h(3)))+" m après 3 s. On modélise par "+M("h(t) = at^2 + bt + c")+".",
[["a) Hauteur de la falaise (m)",c],["b) Instant où la pierre touche la mer (s)",T0],["c) Hauteur maximale atteinte (m, au centième)",hm,0.01]],
["Trois équations : "+M("a + b + c = "+D(h(1)))+", "+M("4a + 2b + c = "+D(h(2)))+", "+M("9a + 3b + c = "+D(h(3)))+". Soustrais-les deux à deux : "+M("c")+" s'élimine, puis "+M("b")+". La hauteur de la falaise est "+M("h(0) = c")+".",
"b) Résous \\(h(t) = 0\\) (Δ) et garde la solution positive. c) Le sommet de la parabole est en \\(t = -b \\div (2a)\\)."],
M("a = -5")+", "+M("b = "+D(b))+", "+M("c = "+D(c))+". a) "+M(D(c))+" m. b) "+M("-5t^2 + "+D(b)+"t + "+D(c)+" = -5(t - "+T0+")(t + "+D(s)+") = 0")+" : "+M("t = "+T0)+" s ("+M("-"+D(s))+" est rejeté). c) "+M("t = \\frac{"+D(b)+"}{10} = "+D(tm))+" s, "+M("h("+D(tm)+") = "+D(hm))+" m.");
},
],
fimg:[
()=>{
let p,q,e,x0,fx0;
do{p=2*R.nz(-4,4);q=R.nz(-9,9);e=ri(2,5);x0=R.nz(-3,3);fx0=x0*x0+p*x0+q;}while(Math.abs(fx0)>12||fx0===x0||fx0===0||q===(p*p)/ 4);
const h=-p/ 2,k=q-(p*p)/ 4,v=k+e*e,f=(x)=>x*x+p*x+q;
return P("Soit "+M("f(x) = "+poly([1,p,q]))+".",
[["a) Préimages de "+M(v)+" (séparées par « ; »)",SET([h-e,h+e])],["b) "+M("f(f("+x0+"))"),f(fx0)],
["c) Quel nombre a exactement une préimage par "+M("f")+" ?",k],["d) Combien de nombres entiers "+M("x")+" ont une image strictement inférieure à "+M(v)+" ?",2*e-1]],
["a) Résous "+M("f(x) = "+v)+" : ramène tout d'un côté, puis factorise (ou Δ). b) Calcule d'abord "+M("f("+x0+")")+", puis l'image de ce résultat.",
"c) Forme canonique "+M("f(x) = ("+xm(h)+")^2 "+(k<0?"- "+-k:"+ "+k))+" : un nombre a une seule préimage s'il est atteint au sommet seulement. d) "+M("f(x) < "+v)+" entre les deux préimages de "+v+" (parabole tournée vers le haut)."],
"a) "+M(poly([1,p,q-v])+" = 0 \\iff ("+xm(h-e)+")("+xm(h+e)+") = 0")+" : "+M(h-e)+" et "+M(h+e)+". b) "+M("f("+x0+") = "+fx0)+", "+M("f("+fx0+") = "+f(fx0))+". c) "+M("f(x) = ("+xm(h)+")^2"+sg(k))+" : le minimum "+M(k)+" n'est atteint qu'en "+M("x = "+h)+". d) Entiers strictement entre "+M(h-e)+" et "+M(h+e)+" : "+M(2*e-1)+".");
},
],

lectgraph:[
()=>{
let a,h,k,p,q,f,m,n0;
do{a=pk([1,-1,0.5,-0.5]);h=ri(-3,3);k=ri(-4,4);p=ri(-5,3);q=ri(p+2,5);
f=(x)=>a*(x-h)**2+k;m=(f(q)-f(p))/(q-p);n0=f(p)-m*p;
}while(Math.abs(f(p))>5||Math.abs(f(q))>5||!Number.isInteger(f(p))||!Number.isInteger(f(q))||Math.abs(m)>4||(p===h&&q===h)||a*k>0&&Math.abs(k)>3);
const[op,cx]=pk([["<","inf"],[">","sup"],["\\le","infeg"],["\\ge","supeg"]]),below=op==="<"||op==="\\le",cl=op.length>1,x1=pk([-9,-8,-7,7,8,9,10]);
const xp=q!==h?q:p,g=(x)=>m*x+n0,f10=f(x1),ivs=(a>0)===below?[[p,cl,q,cl]]:[[-Infinity,false,p,cl],[q,cl,Infinity,false]];
const fig=FIG.plot([{f},{f:g}],[],{numbers:true,xr:[-6,6],yr:[-6,6]});
return Object.assign(P("Le graphique montre une parabole (fonction "+M("f")+") et une droite (fonction "+M("g")+"). Le sommet et les points d'intersection sont sur le quadrillage.",
[["a) "+M("f(x) = a(x - h)^2 + k")+" : que vaut "+M("a")+" ?",a],["b) "+M("f("+x1+")")+" (hors du dessin)",f10],
["c) Solutions de "+M("f(x) = g(x)")+" (séparées par « ; »)",SET([p,q])],["d) Solutions de "+M("f(x) "+op+" g(x)")+" (intervalle"+(a>0===below?"":"s")+")",SOLS(ivs)]],
["Lis le sommet \\(S(h\\,;\\,k)\\), puis un autre point de la parabole sur le quadrillage (par exemple un point d'intersection) : remplace ses coordonnées dans \\(f(x) = a(x - h)^2 + k\\) pour trouver \\(a\\).",
"b) Avec l'expression trouvée, calcule f("+x1+"). c) Lis les abscisses des points d'intersection. d) f(x) "+({"<":"<","\\le":"≤",">":">","\\ge":"≥"}[op]||op)+" g(x) là où la parabole est "+(below?"SOUS":"AU-DESSUS DE")+" la droite (bornes "+(cl?"comprises":"exclues")+")."],
"Sommet "+M("S("+h+" \\,;\\, "+k+")")+", point "+M("("+xp+" \\,;\\, "+f(xp)+")")+" : "+M(f(xp)+" = a \\cdot "+(xp-h)**2+sg(k))+", a) "+M("a = "+D(a))+". b) "+M("f("+x1+") = "+D(a)+" \\cdot "+(x1-h)**2+sg(k)+" = "+D(f10))+". c) "+M(p)+" et "+M(q)+". d) "+M(SolSet.show(ivs,true))+".",fig),{ctx:cx});
},
],
interpar:[
()=>{
let x1,x2,b,c;
do{x1=ri(-5,2);x2=ri(x1+2,5);b=R.nz(-6,6);c=R.nz(-8,8);}while(x1===0||x2===0||b+2*(x1+x2)===0||c-2*x1*x2===0);
const d=b+2*(x1+x2),e=c-2*x1*x2,gap=(x2-x1)**2/ 2;
return P("On donne "+M("f(x) = "+poly([1,b,c]))+" et "+M("g(x) = "+poly([-1,d,e]))+".",
[["a) Abscisses des points d'intersection des deux paraboles (séparées par « ; »)",SET([x1,x2])],
["b) Entre ces deux abscisses, plus grand écart vertical "+M("g(x) - f(x)"),gap],
["c) On décale "+M("g")+" verticalement : "+M("g(x) + t")+". Pour quelle valeur de "+M("t")+" les deux courbes n'ont-elles plus qu'un seul point commun ?",-gap]],
["\\(f(x) = g(x)\\) : ramène tout d'un côté, tu obtiens \\(2x^2 \\ldots = 0\\) ; divise par 2 et factorise (ou Δ).",
"b) "+M("g(x) - f(x) = -2("+xm(x1)+")("+xm(x2)+")")+" : parabole tournée vers le bas, maximum au milieu des deux zéros. c) "+M("f(x) = g(x) + t \\iff 2("+xm(x1)+")("+xm(x2)+") = t")+" : un seul point quand "+M("t")+" est la valeur minimale du membre de gauche ("+M("\\Delta = 0")+")."],
"a) "+M(poly([2,-2*(x1+x2),2*x1*x2])+" = 0 \\iff 2("+xm(x1)+")("+xm(x2)+") = 0")+" : "+M(x1)+" et "+M(x2)+". b) Au milieu, "+M("x = "+D((x1+x2)/ 2))+" : "+M("-2 \\cdot "+pr(D((x1-x2)/ 2))+" \\cdot "+D((x2-x1)/ 2)+" = "+D(gap))+". c) Minimum de "+M("2("+xm(x1)+")("+xm(x2)+")")+" : "+M("-"+D(gap))+", donc "+M("t = -"+D(gap))+".");
},
],
eqirr:[
()=>{
let b,j;do{b=ri(-2,7);j=ri(1,4);}while(b===0||j*j+j-b===0);
const a=j*j+j-b,s1=b-j,s2=b+1+j;
return P("On résout "+M("\\sqrt{x"+sg(a)+"} = "+xm(b))+".",
[["a) Solutions de l'équation obtenue en élevant les deux membres au carré (séparées par « ; »)",SET([s1,s2])],
["b) Solution(s) de l'équation de départ",SET([s2])],
["c) Solution(s) de "+M("\\sqrt{x"+sg(a)+"} = "+b+" - x"),SET([s1])]],
["Élève au carré : "+M("x "+(a<0?"- "+-a:"+ "+a)+" = ("+xm(b)+")^2")+". Développe, ramène tout d'un côté et résous.",
"Une racine carrée n'est jamais négative : il faut "+M(xm(b)+" \\ge 0")+". Vérifie chaque solution dans l'équation de départ. c) Même équation au carré, mais il faut cette fois "+M(b+" - x \\ge 0")+"."],
"a) "+M("x"+sg(a)+" = "+poly([1,-2*b,b*b])+" \\iff "+poly([1,-(2*b+1),b*b-a])+" = 0 \\iff ("+xm(s1)+")("+xm(s2)+") = 0")+". b) En "+M("x = "+s1)+", "+M(s1+" - "+pr(b)+" = "+(s1-b)+" < 0")+" : solution parasite. Seul "+M(s2)+" convient ("+M("\\sqrt{"+(s2+a)+"} = "+(s2-b))+"). c) Cette fois, "+M(s1)+" convient ("+M("\\sqrt{"+(s1+a)+"} = "+(b-s1))+") et "+M(s2)+" est rejeté.");
},
],
sys3:[
()=>{
const d3=(m)=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
let A,E,K,rows;
do{K=ri(12,24)/ 2;E=K+ri(2,8)/ 2;A=E+ri(2,8)/ 2;
rows=[[ri(1,3),ri(1,3),ri(1,4)],[ri(1,3),0,ri(1,4)],[0,ri(1,4),ri(1,4)]];}while(d3(rows)===0);
const tot=rows.map((r)=>r[0]*A+r[1]*E+r[2]*K);
const grp_=(r)=>[r[0]?pl(r[0],"adulte"):"",r[1]?pl(r[1],"étudiant"):"",r[2]?pl(r[2],"enfant"):""].filter(Boolean).join(", ");
return P("Au cinéma, trois groupes ont payé : "+rows.map((r,i)=>grp_(r)+" pour "+M(D(tot[i]))+" CHF").join(" ; ")+". On cherche les prix "+M("a")+" (adulte), "+M("e")+" (étudiant) et "+M("k")+" (enfant).",
[["a) Prix adulte (CHF)",A],["b) Prix étudiant (CHF)",E],["c) Prix enfant (CHF)",K]],
["Écris une équation par groupe. Le 2e groupe n'a pas d'étudiant, le 3e pas d'adulte : exprime a (2e équation) et e (3e équation) en fonction de k.",
"Remplace a et e dans la 1re équation : il ne reste que k. Puis remonte."],
rows.map((r,i)=>M([[r[0],"a"],[r[1],"e"],[r[2],"k"]].filter(([c])=>c).map(([c,v])=>(c===1?"":c)+v).join(" + ")+" = "+D(tot[i]))).join(" ; ")+". On trouve "+M("k = "+D(K))+", puis "+M("a = "+D(A))+" et "+M("e = "+D(E))+" (vérifie dans les trois équations).");
},
()=>{
let a,b,c,k;
do{a=ri(2,9);c=ri(1,a-1);k=ri(1,6);b=a+c-k;}while(b<0||b>9||b===a||b===c);
const s=a+b+c,Dd=99*(a-c),N=100*a+10*b+c;
return P("Un nombre s'écrit avec trois chiffres. La somme de ses chiffres vaut "+M(s)+". Le chiffre des dizaines est égal à la somme des deux autres chiffres diminuée de "+M(k)+". Si on écrit ses chiffres dans l'ordre inverse, le nombre diminue de "+M(Dd)+".",
[["a) Chiffre des centaines",a],["b) Chiffre des dizaines",b],["c) Le nombre",N]],
["Avec c le chiffre des centaines, d celui des dizaines, u celui des unités : le nombre vaut 100c + 10d + u, et le nombre inversé 100u + 10d + c.",
"La différence vaut 99(c − u) = "+Dd+", donc c − u = "+Dd/ 99+". La 2e condition, d = c + u − "+k+", dans la 1re donne c + u."],
M("c + d + u = "+s)+", "+M("d = c + u - "+k)+", "+M("99(c - u) = "+Dd)+". Donc "+M("2(c + u) - "+k+" = "+s)+" : "+M("c + u = "+(a+c))+" et "+M("c - u = "+(a-c))+". a) "+M("c = "+a)+", "+M("u = "+c)+". b) "+M("d = "+b)+". c) "+M(N)+".");
},
],

trigeq:[
()=>{
const V=[0.5,-0.5,1,-1,2,-2,1.5,-1.5];
let u1,u2,fn,sc,cs;
do{u1=pk(V);u2=pk(V);fn=pk(["sin","cos"]);}while(u1===u2||(Math.abs(u1)>1&&Math.abs(u2)>1));
for(sc of[1,2,4]){cs=[sc,-sc*(u1+u2),sc*u1*u2];if(cs.every(Number.isInteger))break;}
const sol=(u)=>(fn==="sin"?{1:[90],"-1":[270],0.5:[30,150],"-0.5":[210,330]}:{1:[0],"-1":[180],0.5:[60,300],"-0.5":[120,240]})[u]||[];
const xs=[...sol(u1),...sol(u2)],F="\\"+fn;
const eqT=(cs[0]===1?"":cs[0])+F+"^2 x"+(cs[1]?(cs[1]<0?" - ":" + ")+(Math.abs(cs[1])===1?"":Math.abs(cs[1]))+F+" x":"")+(cs[2]?sg(cs[2]):"")+" = 0";
return P("On résout "+M(eqT)+" pour "+M("0° \\leq x < 360°")+".",
[["a) Solutions de l'équation en "+M("X = "+F+" x")+" (séparées par « ; », fractions acceptées)",SET([u1,u2])],
["b) Nombre de solutions "+M("x")+" dans "+M("[0° \\,;\\, 360°["),xs.length],
["c) Les solutions "+M("x")+" en degrés (séparées par « ; »)",SET(xs)]],
["Pose "+M("X = \\"+fn+" x")+" : l'équation devient "+M(poly(cs).replace(/x/g,"X")+" = 0")+", du 2e degré. Résous-la (\\(\\Delta\\) ou factorisation).",
"Puis "+M("\\"+fn+" x = X")+" : impossible si \\(X > 1\\) ou \\(X < -1\\). Sinon, cercle trigonométrique : "+M("\\"+fn+" x = X")+" a deux solutions \\(x\\) et "+(fn==="sin"?"\\(180^\\circ - x\\)":"\\(360^\\circ - x\\)")+" (une seule si \\(X = \\pm 1\\))."],
M(poly(cs,"X")+" = 0")+" : "+M("X = "+fx(Math.min(u1,u2)))+" ou "+M("X = "+fx(Math.max(u1,u2)))+". "+[u1,u2].map((u)=>Math.abs(u)>1?M(F+" x = "+fx(u))+" est impossible":M(F+" x = "+fx(u))+" donne "+sol(u).map((x)=>M(x+"°")).join(" et ")).join(" ; ")+". b) "+M(xs.length)+" solution"+(xs.length>1?"s":"")+".");
},
()=>{
const[u1,u2]=pk([[0.5,-2],[0.5,-1],[-0.5,2],[-0.5,1],[1,-1.5],[-1,1.5]]),fn=pk(["sin","cos"]),other=fn==="sin"?"cos":"sin";
const K=2*(u1+u2),m=-2-2*u1*u2;
const sol=(u)=>(fn==="sin"?{1:[90],"-1":[270],0.5:[30,150],"-0.5":[210,330]}:{1:[0],"-1":[180],0.5:[60,300],"-0.5":[120,240]})[u]||[];
const xs=[...sol(u1),...sol(u2)],F="\\"+fn;
const eqT="2\\"+other+"^2 x"+(K<0?" - ":" + ")+(Math.abs(K)===1?"":Math.abs(K))+F+" x"+(m?sg(m):"")+" = 0";
return P("On résout "+M(eqT)+" pour "+M("0° \\leq x < 360°")+".",
[["a) Solutions de l'équation en "+M("X = "+F+" x")+" (séparées par « ; », fractions acceptées)",SET([u1,u2])],
["b) Nombre de solutions "+M("x")+" dans "+M("[0° \\,;\\, 360°["),xs.length],
["c) Les solutions "+M("x")+" en degrés (séparées par « ; »)",SET(xs)]],
["Deux fonctions différentes : remplace "+M("\\"+other+"^2 x")+" par "+M("1 - \\"+fn+"^2 x")+" (car "+M("\\sin^2 x + \\cos^2 x = 1")+"). Il ne reste que "+M("\\"+fn+" x")+".",
"Pose "+M("X = \\"+fn+" x")+" : "+M("2X^2"+(K===0?"":(K>0?" - ":" + ")+(Math.abs(K)===1?"":Math.abs(K))+"X")+" "+(2+m>0?"- "+(2+m):"+ "+-(2+m))+" = 0")+". Une des solutions en \\(X\\) peut être impossible (hors de \\([-1\\,;\\,1]\\))."],
M("2(1 - "+F+"^2 x)"+(K<0?" - ":" + ")+(Math.abs(K)===1?"":Math.abs(K))+F+" x"+(m?sg(m):"")+" = 0 \\iff "+poly([2,-K,-(2+m)],"X")+" = 0")+" : "+M("X = "+fx(u1))+" ou "+M("X = "+fx(u2))+". "+[u1,u2].map((u)=>Math.abs(u)>1?M(F+" x = "+fx(u))+" est impossible":M(F+" x = "+fx(u))+" donne "+sol(u).map((x)=>M(x+"°")).join(" et ")).join(" ; ")+". b) "+M(xs.length)+" solution"+(xs.length>1?"s":"")+".");
},
],
trigeq2:[
()=>{
let r,d,Tp,t0,H2;
do{r=pk([15,20,25,30,40]);d=r+ri(2,6);Tp=pk([6,8,10,12,15,20]);t0=ri(1,Tp-1);H2=ri(d-r+3,d+r-3);}while(((360*t0)/ Tp)%90===0||H2===d);
const w=360/ Tp,ht=d-r*Math.cos(rad(w*t0)),th=deg(Math.acos((d-H2)/ r)),tb=th/ w,dur=(360-2*th)/ w;
return P("Une grande roue a un rayon de "+M(r)+" m ; son axe est à "+M(d)+" m du sol et elle fait un tour en "+M(Tp)+" min. Une cabine part du point le plus bas à "+M("t = 0")+". Sa hauteur vaut "+M("h(t) = "+d+" - "+r+"\\cos(\\omega t)")+" (m, "+M("t")+" en min, angle en degrés).",
[["a) "+M("\\omega")+" (degrés par minute)",w],["b) Hauteur de la cabine à "+M("t = "+t0)+" min (m, au dixième)",ht,0.1],
["c) Premier instant où la cabine atteint "+M(H2)+" m (min, au dixième)",tb,0.1],["d) Pendant un tour, durée passée au-dessus de "+M(H2)+" m (min, au dixième)",dur,0.1]],
["Un tour complet (360°) dure "+Tp+" min : ω = 360 ÷ "+Tp+". Puis remplace t dans h(t).",
"c) h(t) = "+H2+" ⇔ cos(ωt) = ("+d+" − "+H2+") ÷ "+r+" : l'angle vaut arccos(…), puis t = angle ÷ ω. d) La cabine est au-dessus entre les angles θ et 360° − θ."],
"a) "+M("\\omega = 360 \\div "+Tp+" = "+D(w))+". b) "+M("h("+t0+") = "+d+" - "+r+"\\cos("+D(w*t0)+"°) \\approx "+D(r1(ht)))+" m. c) "+M("\\cos\\theta = "+frac(d-H2,r))+", "+M("\\theta \\approx "+D(r2c(th))+"°")+", "+M("t \\approx "+D(r2c(th))+" \\div "+D(w)+" \\approx "+D(r1(tb)))+" min. d) "+M("(360° - 2\\theta) \\div "+D(w)+" \\approx "+D(r1(dur)))+" min.");
},
()=>{
let hn,hm,th,p;
do{hn=ri(4,20)/ 10;hm=hn+ri(20,60)/ 10;th=ri(1,9);p=ri(Math.round(hn*10)+3,Math.round(hm*10)-3)/ 10;}while(Math.abs(p-(hm+hn)/ 2)<0.05);
const d=(hm+hn)/ 2,A=(hm-hn)/ 2,c=(p-d)/ A,ang=deg(Math.acos(c)),dur=(2*ang)/ 30,tq=th+ang/ 30;
return P("Dans un port, la marée haute ("+M(D(hm))+" m d'eau) a lieu à "+M(th)+" h, la marée basse ("+M(D(hn))+" m) six heures plus tard. On modélise la hauteur d'eau par "+M("h(t) = d + A\\cos\\big(30(t - "+th+")\\big)")+" (m, "+M("t")+" en heures, angle en degrés). Un bateau a besoin d'au moins "+M(D(p))+" m d'eau.",
[["a) "+M("d")+" (m)",d],["b) "+M("A")+" (m)",A],["c) Durée (h, au centième) pendant laquelle le bateau peut naviguer, entre deux marées basses",dur,0.01],["d) Heure (au centième) à laquelle il doit être sorti, après la marée haute de "+th+" h",tq,0.01]],
["d est le niveau moyen, A la moitié de l'écart entre marée haute et marée basse.",
M("h(t) \\ge "+D(p)+" \\iff \\cos(30(t - "+D(th)+")) \\ge ("+D(p)+" - d) \\div A")+". Avec "+M("\\theta = \\arccos(\\ldots)")+", il faut "+M("-\\theta \\le 30(t - "+D(th)+") \\le \\theta")+"."],
"a) "+M("d = \\frac{"+D(hm)+" + "+D(hn)+"}{2} = "+D(d))+". b) "+M("A = \\frac{"+D(hm)+" - "+D(hn)+"}{2} = "+D(A))+". c) "+M("\\cos\\theta = \\frac{"+D(p)+" - "+D(d)+"}{"+D(A)+"}")+", "+M("\\theta \\approx "+D(r2c(ang))+"°")+" : durée "+M("\\frac{2\\theta}{30} \\approx "+D(r2c(dur)))+" h. d) "+M(th+" + \\frac{\\theta}{30} \\approx "+D(r2c(tq)))+" h.");
},
],

thalesrec:[
()=>{
let r,AB,AC,dl;do{r=pk([0.25,0.4,0.6,0.75,0.8,0.3,0.7]);AB=20*ri(2,6);AC=20*ri(2,6);dl=R.nz(-4,4);}while(AB===AC);
const AD=r*AB,AEp=r*AC,AE=AEp+dl;
return P("Une étagère "+M("[DE]")+" relie deux montants "+M("[AB]")+" et "+M("[AC]")+" issus du même point "+M("A")+". On mesure "+M("AD = "+AD)+" cm, "+M("AB = "+AB)+" cm, "+M("AE = "+AE)+" cm et "+M("AC = "+AC)+" cm. On voudrait "+M("(DE) \\parallel (BC)")+".",
[["a) "+M("AD \\div AB")+" (décimal)",r],["b) "+M("AE \\div AC")+" (au centième)",r2c(AE/ AC),0.01],["c) Longueur "+M("AE")+" qui rendrait l'étagère parallèle à "+M("(BC)")+" (cm)",AEp],["d) De combien de cm faut-il déplacer "+M("E")+" ?",Math.abs(dl)]],
["Réciproque de Thalès : (DE) ∥ (BC) si et seulement si AD ÷ AB = AE ÷ AC (points dans le même ordre).",
"c) Il faut AE ÷ "+AC+" = "+T(r)+", donc AE = "+T(r)+" · "+AC+". d) Compare avec la mesure actuelle."],
"a) "+M(frac(AD,AB)+" = "+D(r))+". b) "+M(frac(AE,AC)+" \\approx "+D(Math.round((AE/ AC)*10000)/ 10000))+" : rapports différents, l'étagère n'est pas parallèle. c) "+M("AE = "+D(r)+" \\cdot "+AC+" = "+AEp)+" cm. d) "+M("|"+AE+" - "+AEp+"| = "+Math.abs(dl))+" cm ("+(dl>0?"vers A":"vers C")+").",GF.thales(r,{AD:AD+"",AE:AE+"",ABout:"AB = "+AB,AC:"AC = "+AC,kE:AE/ AC}));
},
()=>{
let k,AB,AC,BC;do{k=pk([0.25,0.4,0.6,0.75,0.8]);AB=20*ri(2,7);AC=20*ri(2,7);BC=20*ri(2,8);}while(AB+AC<=BC||AB+BC<=AC||AC+BC<=AB||AB===AC);
const AD=k*AB,AE=k*AC,DE=k*BC,per=(1-k)*AB+BC+(1-k)*AC+DE;
return P("Dans le triangle "+M("ABC")+", "+M("AB = "+AB)+" mm, "+M("AC = "+AC)+" mm et "+M("BC = "+BC)+" mm. "+M("D")+" est sur "+M("[AB]")+" avec "+M("AD = "+AD)+" mm, "+M("E")+" sur "+M("[AC]")+" avec "+M("AE = "+AE)+" mm.",
[["a) "+M("AD \\div AB")+" (décimal)",k],["b) Longueur "+M("DE")+" (mm)",DE],["c) Périmètre du trapèze "+M("DBCE")+" (mm)",per]],
["Compare AD ÷ AB et AE ÷ AC : s'ils sont égaux, (DE) ∥ (BC) (réciproque de Thalès).",
"Puis Thalès : DE ÷ BC = AD ÷ AB. Le trapèze a pour côtés DB, BC, CE et ED, avec DB = AB − AD et CE = AC − AE."],
"a) "+M("\\frac{"+AD+"}{"+AB+"} = \\frac{"+AE+"}{"+AC+"} = "+D(k))+" : "+M("(DE) \\parallel (BC)")+". b) "+M("DE = "+D(k)+" \\cdot "+BC+" = "+D(DE))+" mm. c) "+M((AB-AD)+" + "+BC+" + "+(AC-AE)+" + "+D(DE)+" = "+D(per))+" mm.");
},
],
volcone:[
()=>{
const r=ri(2,4),h=ri(8,14),Vc=(Math.PI*r*r*h)/ 3,Vt=(Math.PI*r*r*(h+2*r))/ 3;
return P("Un cornet de glace est formé d'un cône (rayon "+M(r)+" cm, hauteur "+M(h)+" cm) rempli de glace, surmonté d'une demi-boule de glace de même rayon.",
[["a) Volume du cône (cm³, au dixième)",Vc,0.1],["b) Volume total de glace (cm³, au dixième)",Vt,0.1],["c) Hauteur d'un cône de même rayon qui contiendrait toute cette glace (cm)",h+2*r]],
["Cône : \\(\\pi r^2 h \\div 3\\). Boule : \\(4\\pi r^3 \\div 3\\), donc demi-boule : \\(2\\pi r^3 \\div 3\\).",
"c) "+M("\\pi \\cdot "+r*r+" \\cdot H \\div 3")+" = volume total : divise par "+M("\\pi \\cdot "+r*r+" \\div 3")+" (garde π dans les calculs, sans arrondir)."],
"a) "+M("\\frac{\\pi \\cdot "+r+"^2 \\cdot "+h+"}{3} \\approx "+D(r1(Vc)))+" cm³. b) Demi-boule "+M("\\frac{2\\pi \\cdot "+r+"^3}{3}")+" ; total "+M("\\frac{\\pi \\cdot "+r*r+"("+h+" + "+2*r+")}{3} \\approx "+D(r1(Vt)))+" cm³. c) "+M("H = "+h+" + 2 \\cdot "+r+" = "+(h+2*r))+" cm : la demi-boule vaut un cône de hauteur "+M(2*r)+".",FIG.iceCone("r = "+r+" cm","h = "+h+" cm",r,h));
},
()=>{
let R0,r,h,ratio;do{R0=ri(4,10);r=ri(1,3);h=ri(3,8);ratio=(4*R0**3)/(r*r*h);}while(Number.isInteger(ratio)||ratio>2000);
const Vs=(4*Math.PI*R0**3)/ 3,Vk=(Math.PI*r*r*h)/ 3;
return P("Une boule de pâte à modeler de rayon "+M(R0)+" cm sert à fabriquer de petits cônes pleins de rayon "+M(r)+" cm et de hauteur "+M(h)+" cm.",
[["a) Volume de la boule (cm³, au dixième)",Vs,0.1],["b) Volume d'un cône (cm³, au dixième)",Vk,0.1],["c) Nombre maximal de cônes complets",Math.floor(ratio)]],
["Boule : \\(4\\pi R^3 \\div 3\\). Cône : \\(\\pi r^2 h \\div 3\\).","c) Divise les volumes non arrondis (π se simplifie), puis prends l'entier inférieur."],
"a) "+M("\\frac{4\\pi \\cdot "+R0+"^3}{3} \\approx "+D(r1(Vs)))+" cm³. b) "+M("\\frac{\\pi \\cdot "+r+"^2 \\cdot "+h+"}{3} \\approx "+D(r1(Vk)))+" cm³. c) "+M("\\frac{4 \\cdot "+R0**3+"}{"+r*r*h+"} \\approx "+D(r2c(ratio)))+" : "+M(Math.floor(ratio))+" cônes.");
},
],
volmanq:[
()=>{
let d,V;do{d=pk([6,7,8,10]);V=pk([33,40,50,75,100]);}while(false);
const r=d/ 2,Vc=10*V,h=Vc/(Math.PI*r*r),Al=(2*Vc)/ r;
return P("Une boîte de conserve cylindrique de "+M(d)+" cm de diamètre doit contenir "+M(V)+" cL. Une étiquette recouvre toute sa surface latérale.",
[["a) Contenance en cm³",Vc],["b) Hauteur de la boîte (cm, au dixième)",h,0.1],["c) Aire de l'étiquette (cm², à l'unité)",Al,1]],
["1 cL = 10 cm³. Volume d'un cylindre : "+M("\\pi r^2 h")+" ; ici "+M("r = "+D(r))+" cm.",
"b) Isole h. c) Aire latérale = périmètre du disque × hauteur = 2π r h (avec h non arrondie)."],
"a) "+M(V+" \\cdot 10 = "+Vc)+" cm³. b) "+M("h = \\frac{"+Vc+"}{\\pi \\cdot "+D(r)+"^2} \\approx "+D(r1(h)))+" cm. c) "+M("2\\pi \\cdot "+D(r)+" \\cdot h = \\frac{2 \\cdot "+Vc+"}{"+D(r)+"} \\approx "+nb(Math.round(Al)))+" cm².");
},
()=>{
let h,V;do{h=ri(8,14);V=pk([10,12,15,20]);}while(false);
const rr=Math.sqrt((3*10*V)/(Math.PI*h)),hm=h/ Math.cbrt(2);
return P("Un verre a la forme d'un cône (pointe en bas) de "+M(h)+" cm de profondeur. Plein, il contient "+M(V)+" cL.",
[["a) Rayon de l'ouverture (cm, au dixième)",rr,0.1],["b) Volume (cL) quand le verre est rempli jusqu'à mi-hauteur",V/ 8],["c) Hauteur du liquide quand le verre contient la moitié de "+M(V)+" cL (cm, au dixième)",hm,0.1]],
[M("V = \\pi r^2 h \\div 3")+", avec "+M("V = "+10*V)+" cm³. Isole "+M("r^2")+" puis "+M("r")+".",
"Le liquide forme un petit cône, réduction du grand : si les longueurs sont multipliées par "+M("k")+", le volume l'est par "+M("k^3")+". b) "+M("k = \\frac{1}{2}")+". c) "+M("k^3 = \\frac{1}{2}")+", donc "+M("k = \\sqrt[3]{\\frac{1}{2}}")+"."],
"a) "+M("r = \\sqrt{\\frac{3 \\cdot "+10*V+"}{\\pi \\cdot "+h+"}} \\approx "+D(r1(rr)))+" cm. b) "+M(V+" \\cdot \\left(\\frac{1}{2}\\right)^3 = "+D(V/ 8))+" cL. c) "+M("k = \\sqrt[3]{0{,}5} \\approx 0{,}794")+", "+M("h \\approx "+D(r1(hm)))+" cm (bien plus que la moitié de la profondeur).");
},
],
simil:[
()=>{
const[w,l]=pk([[10,15],[9,13],[13,18],[20,30],[12,16]]),k=pk([1.5,2,2.5,3,4]),Pp=pk([0.6,0.8,1.2,1.5,2.4]);
return P("Une photo de "+M(w)+" cm sur "+M(l)+" cm est agrandie : sa largeur passe à "+M(D(k*w))+" cm. Le prix d'un tirage est proportionnel à son aire ; l'original coûte "+M(D(Pp))+" CHF.",
[["a) Rapport d'agrandissement",k],["b) Nouvelle longueur (cm)",k*l],["c) Prix du tirage agrandi (CHF, au centime)",Pp*k*k,0.01]],
["Rapport = nouvelle longueur ÷ ancienne longueur (même côté). Toutes les longueurs sont multipliées par ce rapport.",
"Les aires sont multipliées par le CARRÉ du rapport : le prix aussi."],
"a) "+M(D(k*w)+" \\div "+w+" = "+D(k))+". b) "+M(D(k)+" \\cdot "+l+" = "+D(k*l))+" cm. c) Aire multipliée par "+M(D(k*k))+" : "+M(D(Pp)+" \\cdot "+D(k*k)+" = "+D(r2c(Pp*k*k)))+" CHF.");
},
()=>{
const n=pk([50,100,200,250]),h=ri(8,40),A=2*ri(10,90),V=Math.max(40,40*Math.round((A*h*pk([0.7,0.8,0.9,1]))/ 40));
return P("La maquette d'un bâtiment est à l'échelle "+M("1 : "+n)+". Sur la maquette : hauteur "+M(h)+" cm, aire au sol "+M(A)+" cm², volume "+M(nb(V))+" cm³.",
[["a) Hauteur réelle (m)",(h*n)/ 100],["b) Aire au sol réelle (m²)",(A*n*n)/ 10000],["c) Volume réel (m³)",(V*n**3)/ 1e6]],
["Les longueurs sont multipliées par "+n+", les aires par "+n+"², les volumes par "+n+"³.",
"Conversions : 1 m = 100 cm, 1 m² = 10'000 cm², 1 m³ = 1'000'000 cm³."],
"a) "+M(h+" \\cdot "+n+" = "+nb(h*n))+" cm "+M("= "+D((h*n)/ 100))+" m. b) "+M(A+" \\cdot "+n+"^2 = "+nb(A*n*n))+" cm² "+M("= "+D((A*n*n)/ 10000))+" m². c) "+M(nb(V)+" \\cdot "+n+"^3 = "+nb(V*n**3))+" cm³ "+M("= "+D((V*n**3)/ 1e6))+" m³.");
},
],
sys2:[
()=>{
let N,pa,pc,na,dl;do{N=10*ri(8,30);pa=pk([12,15,18,20,25]);pc=pk([5,6,8,10]);na=ri(20,N-20);dl=pk([1,2,3,5]);}while(pc>=pa);
const nc=N-na,Rr=na*pa+nc*pc,R2=Rr+na*dl;
return P("Un spectacle a vendu "+M(N)+" billets : des billets adultes à "+M(pa)+" CHF et des billets enfants à "+M(pc)+" CHF. La recette vaut "+M(nb(Rr))+" CHF.",
[["a) Nombre de billets adultes",na],["b) Nombre de billets enfants",nc],["c) Avec la même fréquentation, quel prix adulte aurait donné "+M(nb(R2))+" CHF ?",pa+dl]],
["Deux inconnues (adultes a, enfants e), deux équations : une pour le nombre de billets, une pour la recette.",
"a + e = "+N+" et "+pa+"a + "+pc+"e = "+nbT(Rr)+". Substitution : "+M("e = "+N+" - a")+". c) Les billets enfants rapportent toujours la même somme."],
M("a + e = "+N)+", "+M(pa+"a + "+pc+"e = "+nb(Rr))+" : "+M(pa+"a + "+pc+"("+N+" - a) = "+nb(Rr)+" \\iff "+(pa-pc)+"a = "+nb(Rr-pc*N))+", a) "+M(na)+", b) "+M(nc)+". c) "+M("\\frac{"+nb(R2)+" - "+nb(nc*pc)+"}{"+na+"} = "+(pa+dl))+" CHF.");
},
()=>{
let l,a,b,L;do{l=ri(6,20);a=ri(2,6);b=ri(1,5);L=(a*(l-b))/ b;}while(!Number.isInteger(L)||L<=l||L>60||a===b);
return P("Un rectangle a un périmètre de "+M(2*(L+l))+" cm. Si on allonge sa longueur de "+M(a)+" cm et qu'on raccourcit sa largeur de "+M(b)+" cm, son aire ne change pas.",
[["a) Longueur (cm)",L],["b) Largeur (cm)",l],["c) Aire (cm²)",L*l]],
["Avec "+M("L")+" et "+M("l")+" : "+M("L + l = "+(L+l))+" (demi-périmètre) et "+M("(L + "+a+")(l - "+b+") = L \\cdot l")+".",
"Développe la 2e équation : le produit \\(L \\cdot l\\) s'élimine, il reste une équation du 1er degré. Système de deux équations du 1er degré."],
M("(L + "+a+")(l - "+b+") = Ll \\iff -"+b+"L + "+a+"l = "+a*b)+" et "+M("L + l = "+(L+l))+". Substitution : "+M("-"+b+"("+(L+l)+" - l) + "+a+"l = "+a*b+" \\iff "+(a+b)+"l = "+(a*b+b*(L+l)))+", b) "+M("l = "+l)+", a) "+M("L = "+L)+". c) "+M(L*l)+" cm².");
},
],
formule:[
()=>{
let m,t,I2,m3,I3;do{m=ri(45,95);t=ri(150,195)/ 100;I2=pk([20,22,24,25]);I3=pk([19,21,23]);m3=Math.round(I3*(ri(155,192)/ 100)**2);}while(m/(t*t)<17||m/(t*t)>32);
const I=m/(t*t),m2=I2*t*t,t3=Math.sqrt(m3/ I3);
return P("L'indice de masse corporelle vaut "+M("I = \\frac{m}{t^2}")+" ("+M("m")+" : masse en kg, "+M("t")+" : taille en m).",
[["a) "+M("I")+" pour "+M(m)+" kg et "+M(D(t))+" m (au dixième)",r1(I),0.1],["b) Masse (kg, au dixième) d'une personne de "+M(D(t))+" m dont l'indice vaut "+M(I2),r1(m2),0.1],
["c) Taille (m, au centième) d'une personne de "+M(m3)+" kg dont l'indice vaut "+M(I3),t3,0.01]],
["b) Isole "+M("m")+" : multiplie les deux membres par "+M("t^2")+".","c) Isole "+M("t^2")+" ("+M("t^2 = m \\div I")+"), puis prends la racine carrée ("+M("t > 0")+")."],
"a) "+M("\\frac{"+m+"}{"+D(t)+"^2} \\approx "+D(r1(I)))+". b) "+M("m = I \\cdot t^2 = "+I2+" \\cdot "+D(t)+"^2 \\approx "+D(r1(m2)))+" kg. c) "+M("t = \\sqrt{\\frac{m}{I}} = \\sqrt{\\frac{"+m3+"}{"+I3+"}} \\approx "+D(r2c(t3)))+" m.");
},
()=>{
let m1,v1,m2,v3;do{m1=ri(40,120);v1=ri(4,15);m2=ri(40,120);v3=ri(4,15);}while(m1===m2||v1===v3);
const E=(m1*v1*v1)/ 2,v2=Math.sqrt((2*E)/ m2),m3=(2*E)/(v3*v3);
return P("L'énergie cinétique vaut "+M("E = \\frac{m v^2}{2}")+" (en J, "+M("m")+" en kg, "+M("v")+" en m/s). Un cycliste et son vélo ont une masse de "+M(m1)+" kg et roulent à "+M(v1)+" m/s.",
[["a) Énergie cinétique (J)",E],["b) Vitesse (m/s, au dixième) d'un objet de "+M(m2)+" kg qui a la même énergie",r1(v2),0.1],["c) Masse (kg, au dixième) d'un objet à "+M(v3)+" m/s qui a la même énergie",r1(m3),0.1]],
["b) Isole "+M("v^2")+" : "+M("v^2 = 2E \\div m")+", puis la racine carrée.","c) Isole "+M("m")+" : "+M("m = 2E \\div v^2")+"."],
"a) "+M("\\frac{"+m1+" \\cdot "+v1+"^2}{2} = "+nb(E))+" J. b) "+M("v = \\sqrt{\\frac{2 \\cdot "+nb(E)+"}{"+m2+"}} \\approx "+D(r1(v2)))+" m/s. c) "+M("m = \\frac{2 \\cdot "+nb(E)+"}{"+v3+"^2} \\approx "+D(r1(m3)))+" kg.");
},
],
denombr:[
()=>{
const[s,w]=pk([[10,"chiffres (0 à 9)"],[9,"touches (1 à 9)"],[6,"couleurs"],[8,"symboles"]]),n=pk([3,4,5]);
let arr=1;for(let i=0;i<n;i++)arr*=s-i;
return P("Un code est formé de "+M(n)+" symboles choisis parmi "+s+" "+w+" ; l'ordre compte.",
[["a) Nombre de codes possibles",s**n],["b) Nombre de codes dont tous les symboles sont différents",arr],["c) Nombre de codes avec au moins une répétition",s**n-arr]],
["a) Chaque position a "+s+" possibilités : principe multiplicatif. b) Chaque position a une possibilité de moins que la précédente.",
"c) « Au moins une répétition » est le contraire de « tous différents » : soustrais."],
"a) "+M(s+"^"+n+" = "+nb(s**n))+". b) "+M(Array.from({length:n},(_,i)=>s-i).join(" \\cdot ")+" = "+nb(arr))+". c) "+M(nb(s**n)+" - "+nb(arr)+" = "+nb(s**n-arr))+".");
},
()=>{
let N,N2;do{N=ri(8,20);N2=ri(9,30);}while(N===N2);
const P2=(N2*(N2-1))/ 2;
return P("Un club de "+M(N)+" membres élit son bureau, puis tout le monde se serre la main.",
[["a) Nombre de façons d'élire un président, un secrétaire et un caissier (trois personnes différentes)",N*(N-1)*(N-2)],["b) Nombre de poignées de main (chaque paire une fois)",(N*(N-1))/ 2],
["c) Dans un autre club, on a compté "+M(nb(P2))+" poignées de main. Combien de membres a-t-il ?",N2]],
["a) Les postes sont différents : l'ordre compte. b) Chacun serre "+(N-1)+" mains, mais chaque poignée est comptée deux fois.",
"c) n(n − 1) ÷ 2 = "+nbT(P2)+" ⇔ n(n − 1) = "+nbT(2*P2)+" : cherche deux nombres entiers consécutifs dont le produit vaut "+nbT(2*P2)+"."],
"a) "+M(N+" \\cdot "+(N-1)+" \\cdot "+(N-2)+" = "+nb(N*(N-1)*(N-2)))+". b) "+M("\\frac{"+N+" \\cdot "+(N-1)+"}{2} = "+(N*(N-1))/ 2)+". c) "+M("n(n - 1) = "+nb(2*P2)+" = "+N2+" \\cdot "+(N2-1))+" : "+M(N2)+" membres.");
},
],
cercthales:[
()=>{
const[p,q,c]=pk([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25]]),k=c<=10?ri(1,3):1,sw=R.rand()<0.5;
const r=k*(sw?q:p),PT=k*(sw?p:q),OP=k*c,TT=(2*r*PT)/ OP;
return P("D'un point "+M("P")+" situé à "+M(OP)+" cm du centre "+M("O")+" d'un cercle de rayon "+M(r)+" cm, on trace les deux tangentes "+M("[PT]")+" et "+M("[PT']")+".",
[["a) Longueur "+M("PT")+" (cm)",PT],["b) Aire du quadrilatère "+M("OTPT'")+" (cm²)",r*PT],["c) Longueur de la corde "+M("TT'")+" (cm, au dixième)",TT,0.1]],
["Une tangente est perpendiculaire au rayon au point de contact : le triangle OTP est rectangle en T.",
"b) Le quadrilatère est formé de deux triangles rectangles identiques. c) [TT'] est perpendiculaire à (OP) ; sa moitié est la hauteur du triangle OTP issue de T : aire = ½ · OP · hauteur."],
"a) "+M("PT = \\sqrt{"+OP+"^2 - "+r+"^2} = "+PT)+" cm. b) "+M("2 \\cdot \\frac{"+r+" \\cdot "+PT+"}{2} = "+r*PT)+" cm². c) Hauteur "+M("\\frac{"+r+" \\cdot "+PT+"}{"+OP+"} = "+D(r2c((r*PT)/ OP)))+", "+M("TT' = 2 \\cdot "+D(r2c((r*PT)/ OP))+" \\approx "+D(r1(TT)))+" cm.",GF.tangent(r,OP,{lr:r+" cm",ld:OP+" cm",both:true}));
},
()=>{
const[a,b,c]=pk([[6,8,10],[10,24,26],[12,16,20],[16,30,34],[9,12,15],[5,12,13],[8,15,17]]),k=c<15?ri(1,2):1;
const AB=k*c,AC=k*a,BC=k*b,hh=(AC*BC)/ AB;
return P("Le point "+M("C")+" est sur le cercle de diamètre "+M("[AB]")+", de rayon "+M(D(AB/ 2))+" cm. On sait que "+M("AC = "+AC)+" cm.",
[["a) Longueur "+M("BC")+" (cm)",BC],["b) Aire du triangle "+M("ABC")+" (cm²)",(AC*BC)/ 2],["c) Distance de "+M("C")+" au diamètre "+M("[AB]")+" (cm, au centième)",hh,0.01]],
["Un triangle inscrit dans un demi-cercle (un côté = diamètre) est rectangle : en quel sommet ? Le diamètre mesure "+T(AB)+" cm.",
"b) Aire = ½ · produit des cathètes. c) Cette distance est la hauteur relative à l'hypoténuse [AB] : aire = ½ · AB · hauteur."],
"Triangle rectangle en "+M("C")+", "+M("AB = "+AB)+". a) "+M("BC = \\sqrt{"+AB+"^2 - "+AC+"^2} = "+BC)+" cm. b) "+M("\\frac{"+AC+" \\cdot "+BC+"}{2} = "+(AC*BC)/ 2)+" cm². c) "+M("\\frac{"+AC*BC+"}{"+AB+"} \\approx "+D(r2c(hh)))+" cm.",GF.diam(2*Math.atan2(BC,AC)*180/ Math.PI,{lAC:AC+" cm",center:true}));
},
],
angles:[
()=>{
const n=pk([5,6,8,9,10,12,15,18,20,24,36]),al=180-360/ n;
return P("Chaque angle intérieur d'un polygone régulier mesure "+M(D(al)+"°")+".",
[["a) Nombre de côtés",n],["b) Somme des angles intérieurs (°)",(n-2)*180],["c) Angle entre deux diagonales voisines issues d'un même sommet (°)",180/ n]],
["L'angle extérieur vaut 180° − "+T(al)+"° et les angles extérieurs d'un polygone font un tour complet (360°).",
"c) Le polygone est inscrit dans un cercle : les diagonales issues d'un sommet partagent l'angle intérieur en "+(n-2)+" angles inscrits égaux, qui interceptent chacun un côté."],
"a) Angle extérieur "+M(D(360/ n)+"°")+", "+M("n = 360 \\div "+D(360/ n)+" = "+n)+". b) "+M("("+n+" - 2) \\cdot 180° = "+nb((n-2)*180)+"°")+". c) "+M(D(al)+"° \\div "+(n-2)+" = "+D(180/ n)+"°")+".");
},
()=>{
const al=ri(20,80);
return P("Les points "+M("A")+", "+M("B")+", "+M("C")+" et "+M("D")+" sont sur un cercle de centre "+M("O")+" ; "+M("C")+" et "+M("O")+" sont du même côté de "+M("(AB)")+", "+M("D")+" de l'autre côté. "+M("\\widehat{ACB} = "+al+"°")+".",
[["a) "+M("\\widehat{AOB}")+" (°)",2*al],["b) "+M("\\widehat{OAB}")+" (°)",90-al],["c) "+M("\\widehat{ADB}")+" (°)",180-al]],
["L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc. Le triangle AOB est isocèle (OA = OB = rayon).",
"c) D est sur l'autre arc : ACBD est un quadrilatère inscrit, ses angles opposés sont supplémentaires (somme 180°)."],
"a) "+M("2 \\cdot "+al+"° = "+2*al+"°")+". b) "+M("\\frac{180° - "+2*al+"°}{2} = "+(90-al)+"°")+". c) "+M("180° - "+al+"° = "+(180-al)+"°")+".");
},
],


ineq:[
()=>{
let k,Pm,m,xm_;
do{k=ri(3,12);Pm=2*ri(20,60);m=ri(2,5);xm_=(Pm-2*k)/ 4;}while(Number.isInteger(xm_)||xm_<m+4);
const w=Math.floor(xm_),n=w-m+1,A=w*(w+k);
return P("Un rectangle a une largeur de "+M("x")+" cm et une longueur de "+M("(x + "+k+")")+" cm. Son périmètre ne doit pas dépasser "+M(Pm)+" cm et sa largeur doit valoir au moins "+M(m)+" cm.",
[["a) Largeur maximale (cm)",xm_],["b) Combien de largeurs entières (en cm) sont possibles ?",n],["c) Aire maximale si la largeur est un nombre entier de cm (cm²)",A]],
["Périmètre : "+M("2x + 2(x + "+k+") \\le "+Pm)+". Réduis, puis isole "+M("x")+".",
M("4x + "+2*k+" \\le "+Pm)+" donne "+M("x \\le "+D(xm_))+". Les largeurs entières vont de "+m+" à la partie entière de "+T(xm_)+" ; l'aire "+M("x(x + "+k+")")+" augmente avec "+M("x")+"."],
M("2x + 2(x + "+k+") = 4x + "+2*k+" \\le "+Pm+" \\iff x \\le "+D(xm_))+". a) "+M(D(xm_))+" cm. b) "+M("x \\in \\{"+m+" ; \\ldots ; "+w+"\\}")+" : "+M(n)+" valeurs. c) "+M(w+" \\cdot "+(w+k)+" = "+nb(A))+" cm².");
},
()=>{
let FA,pA,FB,pB,s,Bud,b;
do{pA=ri(6,14);pB=ri(2,pA-2);FA=5*ri(1,6);FB=FA+5*ri(3,16);s=(FB-FA)/(pA-pB);Bud=10*ri(8,30);b=(Bud-FB)/ pB;}
while(Number.isInteger(s)||Number.isInteger(b)||b<s+3||b>60);
const n1=Math.floor(s)+1,n2=Math.floor(b),cnt=n2-n1+1;
return P("Location d'un vélo électrique. Agence A : "+M(FA)+" CHF de prise en charge et "+M(pA)+" CHF par heure. Agence B : "+M(FB)+" CHF de prise en charge et "+M(pB)+" CHF par heure. On loue un nombre entier d'heures.",
[["a) À partir de combien d'heures B est-elle strictement moins chère que A ?",n1],["b) Budget de "+M(Bud)+" CHF chez B : nombre maximal d'heures",n2],["c) Combien de durées (en heures entières) sont à la fois moins chères chez B et dans le budget ?",cnt]],
["a) Écris l'inéquation "+M(FB+" + "+pB+"x < "+FA+" + "+pA+"x")+" et isole "+M("x")+" (attention au sens si tu divises par un négatif).",
"a) "+M("x > "+D(r2c(s))+"\\ldots")+" : prends l'entier suivant. b) "+M(FB+" + "+pB+"x \\le "+Bud)+". c) Compte les entiers entre les deux bornes."],
"a) "+M(FB+" + "+pB+"x < "+FA+" + "+pA+"x \\iff "+(FB-FA)+" < "+(pA-pB)+"x \\iff x > \\frac{"+(FB-FA)+"}{"+(pA-pB)+"} \\approx "+D(r2c(s)))+" : dès "+M(n1)+" h. b) "+M(pB+"x \\le "+(Bud-FB)+" \\iff x \\le "+D(r2c(b)))+" : "+M(n2)+" h. c) De "+M(n1)+" à "+M(n2)+" h : "+M(cnt)+" durées.");
},
],

ineqfrac:[
()=>{
let a,b;do{a=ri(-7,4);b=ri(a+3,8);}while(a===0||b===0);
const ge=pk([true,false]);
const ivs=ge?[[a,false,b,false]]:[[-Infinity,false,a,false],[b,false,Infinity,false]];
const cnt=ge?b-a-1:cntInt((x)=>x<a||x>b);
return P("On résout "+M("\\frac{1}{"+xm(a)+"} "+(ge?"\\geq":"\\leq")+" \\frac{1}{"+xm(b)+"}")+".",
[["a) En ramenant tout à gauche et au même dénominateur, le numérateur est un nombre : lequel ?",a-b],["b) Ensemble des solutions (intervalles)",SOLS(ivs)],["c) Combien d'entiers de "+M("-10")+" à "+M("10")+" sont solutions ?",cnt]],
["Piège : on ne peut pas « croiser » (le signe des dénominateurs change). Soustrais la seconde fraction et mets au dénominateur commun "+M("("+xm(a)+")("+xm(b)+")")+".",
"Le numérateur vaut "+M("("+xm(b)+") - ("+xm(a)+") = "+(a-b)+" < 0")+". Le quotient a donc le signe CONTRAIRE de "+M("("+xm(a)+")("+xm(b)+")")+" : tableau de signes, valeurs interdites exclues."],
M("\\frac{1}{"+xm(a)+"} - \\frac{1}{"+xm(b)+"} = \\frac{("+xm(b)+") - ("+xm(a)+")}{("+xm(a)+")("+xm(b)+")} = \\frac{"+(a-b)+"}{("+xm(a)+")("+xm(b)+")}")+". a) "+M(a-b)+". b) Il faut "+M("("+xm(a)+")("+xm(b)+")"+(ge?" < 0":" > 0"))+" : "+M("S = "+SolSet.show(ivs,true))+". c) "+M(cnt)+" entiers.");
},
()=>{
let F,c,t1,t2,n1,n2;
do{F=50*ri(10,60);c=ri(3,15);t1=c+ri(2,9);t2=t1+ri(1,4);n1=F/(t1-c);n2=F/(t2-c);}while(Number.isInteger(n1)||Number.isInteger(n2)||n1>2000||n1-n2<5);
const m1=Math.ceil(n1),m2=Math.ceil(n2);
return P("Un atelier fabrique des lampes : "+M(nb(F))+" CHF de frais fixes, puis "+M(c)+" CHF par lampe. Le coût moyen d'une lampe est "+M("C(n) = \\frac{"+nb(F)+" + "+c+"n}{n}")+" ("+M("n")+" lampes).",
[["a) Nombre minimal de lampes pour un coût moyen d'au plus "+M(t1)+" CHF",m1],["b) Et pour un coût moyen d'au plus "+M(t2)+" CHF",m2],["c) Coût moyen (CHF, au centième) si l'on fabrique "+m2+" lampes",(F+c*m2)/ m2,0.01]],
["C(n) ≤ "+t1+" : n > 0, donc on peut multiplier les deux membres par n sans changer le sens.",
nbT(F)+" + "+c+"n ≤ "+t1+"n donne "+nbT(F)+" ≤ "+(t1-c)+"n. Le nombre de lampes est entier : arrondis vers le haut."],
"a) "+M(nb(F)+" + "+c+"n \\le "+t1+"n \\iff n \\geq \\frac{"+nb(F)+"}{"+(t1-c)+"} \\approx "+D(r2c(n1)))+" : "+M(nb(m1))+" lampes. b) "+M("n \\geq \\frac{"+nb(F)+"}{"+(t2-c)+"} \\approx "+D(r2c(n2)))+" : "+M(nb(m2))+" lampes. c) "+M("\\frac{"+nb(F+c*m2)+"}{"+m2+"} \\approx "+D(r2c((F+c*m2)/ m2)))+" CHF (au plus "+t2+").");
},
],

exactes:[
()=>{
const a=pk([2,3,4,5,6,7,8,9,10,12]);
return P("Un cube a une arête de "+M(a)+" cm. On le coupe par le plan qui passe par deux arêtes opposées (la section est un rectangle).",
[["a) Diagonale d'une face (cm, valeur exacte)",RAD(a*Math.SQRT2)],["b) Diagonale du cube (cm, valeur exacte)",RAD(a*Math.sqrt(3))],["c) Aire de la section (cm², valeur exacte)",RAD(a*a*Math.SQRT2)]],
["Pythagore dans une face, puis dans le triangle rectangle formé par une arête, une diagonale de face et la diagonale du cube.",
"d² = "+a+"² + "+a+"² ; D² = d² + "+a+"². La section a pour côtés une arête et une diagonale de face. Simplifie √("+2*a*a+") = "+a+"√2."],
"a) "+M("d = \\sqrt{"+a+"^2 + "+a+"^2} = \\sqrt{"+2*a*a+"} = "+a+"\\sqrt{2}")+" cm. b) "+M("D = \\sqrt{"+2*a*a+" + "+a*a+"} = \\sqrt{"+3*a*a+"} = "+a+"\\sqrt{3}")+" cm. c) "+M(a+" \\cdot "+a+"\\sqrt{2} = "+a*a+"\\sqrt{2}")+" cm².");
},
()=>{
const a=pk([2,4,6,8,10,12]),h=(a/ 2)*Math.sqrt(3),Ah=1.5*a*a*Math.sqrt(3);
return P("Un hexagone régulier a des côtés de "+M(a)+" cm (il est formé de six triangles équilatéraux).",
[["a) Distance entre deux côtés opposés (cm, valeur exacte)",RAD(a*Math.sqrt(3))],["b) Aire de l'hexagone (cm², valeur exacte)",RAD(Ah)],["c) Aire du disque inscrit dans l'hexagone (cm², au dixième)",Math.PI*h*h,0.1]],
["Hauteur d'un triangle équilatéral de côté "+a+" : Pythagore avec la moitié du côté, "+a/ 2+".",
M("h = "+(a/ 2===1?"":a/ 2)+"\\sqrt{3}")+". La distance entre deux côtés opposés vaut deux hauteurs ; le rayon du disque inscrit vaut une hauteur."],
M("h = \\sqrt{"+a+"^2 - "+a/ 2+"^2} = \\sqrt{"+0.75*a*a+"} = "+(a/ 2===1?"":a/ 2)+"\\sqrt{3}")+". a) "+M("2h = "+a+"\\sqrt{3}")+" cm. b) "+M("6 \\cdot \\frac{"+a+" \\cdot "+(a/ 2===1?"":a/ 2)+"\\sqrt{3}}{2} = "+1.5*a*a+"\\sqrt{3}")+" cm². c) "+M("\\pi h^2 = "+0.75*a*a+"\\pi \\approx "+D(r1(Math.PI*h*h)))+" cm².");
},
],

modaff:[
()=>{
let pA,pB,n1,FB,FC,s,best;
do{
pA=ri(12,25);pB=ri(5,pA-4);n1=ri(6,18);FB=(pA-pB)*n1;FC=10*ri(Math.ceil((FB+pB*(n1+4))/ 10),120);s=(FC-FB)/ pB;
best=cntInt((n)=>FB+pB*n<pA*n&&FB+pB*n<FC,1,50);
}while(Number.isInteger(s)||s>45||s<n1+4);
return P("Piscine. Offre A : "+M(pA)+" CHF l'entrée. Offre B : carte annuelle à "+M(FB)+" CHF, puis "+M(pB)+" CHF l'entrée. Offre C : abonnement illimité à "+M(FC)+" CHF par an.",
[["a) Nombre d'entrées pour lequel A et B coûtent la même chose",n1],["b) À partir de combien d'entrées C est-elle strictement moins chère que B ?",Math.floor(s)+1],["c) Pour combien de nombres d'entrées de 1 à 50 l'offre B est-elle strictement la moins chère des trois ?",best]],
["Coûts pour "+M("n")+" entrées : "+M("A(n) = "+pA+"n")+", "+M("B(n) = "+FB+" + "+pB+"n")+", "+M("C(n) = "+FC)+". Pour a) résous "+M("A(n) = B(n)")+".",
"b) "+M(FB+" + "+pB+"n > "+FC)+". c) B est la moins chère après le croisement avec A et avant le croisement avec C : compte les entiers entre les deux."],
"a) "+M(pA+"n = "+FB+" + "+pB+"n \\iff "+(pA-pB)+"n = "+FB+" \\iff n = "+n1)+". b) "+M(FB+" + "+pB+"n > "+FC+" \\iff n > \\frac{"+(FC-FB)+"}{"+pB+"} \\approx "+D(r2c(s)))+" : dès "+M(Math.floor(s)+1)+" entrées. c) B est strictement la moins chère de "+M(n1+1)+" à "+M(Math.floor(s))+" entrées : "+M(best)+" valeurs.");
},
],

affzero:[
()=>{
let v1,v2,tc,h2,h1;
do{v2=ri(2,5);v1=v2+ri(1,4);tc=ri(2,6);h2=ri(v2*tc+4,40);h1=h2+(v1-v2)*tc;}while(h1%v1===0||h2%v2===0||h1>45);
const hc=h2-v2*tc,e1=h1/ v1,e2=h2/ v2;
return P("Deux bougies sont allumées en même temps. La première mesure "+M(h1)+" cm et raccourcit de "+M(v1)+" cm par heure ; la seconde mesure "+M(h2)+" cm et raccourcit de "+M(v2)+" cm par heure.",
[["a) Après combien d'heures ont-elles la même hauteur ?",tc],["b) Hauteur commune (cm)",hc],["c) Pendant combien de temps (h, au centième) la seconde brûle-t-elle encore après l'extinction de la première ?",e2-e1,0.01]],
["Hauteurs après t heures : h₁(t) = "+h1+" − "+v1+"t et h₂(t) = "+h2+" − "+v2+"t. Pour a) résous h₁(t) = h₂(t).",
"c) Chaque bougie s'éteint au zéro de sa fonction : h₁(t) = 0 et h₂(t) = 0. Fais la différence des deux instants."],
"a) "+M(h1+" - "+v1+"t = "+h2+" - "+v2+"t \\iff "+(h1-h2)+" = "+(v1-v2)+"t \\iff t = "+tc)+" h. b) "+M(h2+" - "+v2+" \\cdot "+tc+" = "+hc)+" cm. c) Extinctions : "+M("t = \\frac{"+h1+"}{"+v1+"} \\approx "+D(r2c(e1)))+" h et "+M("t = \\frac{"+h2+"}{"+v2+"} \\approx "+D(r2c(e2)))+" h, écart "+M("\\approx "+D(r2c(e2-e1)))+" h.");
},
()=>{
let a,b,c,d,xi,z1,z2;
do{a=R.nz(-5,5);b=R.nz(-9,9);c=R.nz(-5,5);d=R.nz(-9,9);xi=(d-b)/(a-c);z1=-b/ a;z2=-d/ c;}
while(a===c||Math.abs(a)===1||Number.isInteger(z1)||!Number.isInteger(xi)||xi===0||Math.abs(z1)>9||Math.abs(z2)>9||z1===z2||(a>0)===(c>0)||cntInt((x)=>a*x+b>0&&c*x+d>0)<2);
const both=cntInt((x)=>a*x+b>0&&c*x+d>0);
return P("On donne "+M("f(x) = "+poly([a,b]))+" et "+M("g(x) = "+poly([c,d]))+".",
[["a) Zéro de "+M("f")+" (fraction)",z1],["b) Abscisse du point où "+M("f(x) = g(x)"),xi],["c) Combien d'entiers de "+M("-10")+" à "+M("10")+" vérifient à la fois "+M("f(x) > 0")+" et "+M("g(x) > 0")+" ?",both]],
["Le zéro de \\(f\\) est la solution de \\(f(x) = 0\\). Pour c), résous les deux inéquations séparément (attention au sens quand tu divises par un nombre négatif).",
"Une pente est positive, l'autre négative : l'une des inéquations donne x > …, l'autre x < … ; garde les entiers entre les deux bornes."],
"a) "+M(poly([a,b])+" = 0 \\iff x = "+fx(z1))+". b) "+M(poly([a,b])+" = "+poly([c,d])+" \\iff "+(a-c)+"x = "+(d-b)+" \\iff x = "+xi)+". c) "+M("f(x) > 0 \\iff x "+(a>0?">":"<")+" "+fx(z1))+" et "+M("g(x) > 0 \\iff x "+(c>0?">":"<")+" "+fx(z2))+" : "+M(both)+" entiers.");
},
],

quartiles:[
()=>{
let base,s,q1,q3,th,o,ext;
do{
base=Array.from({length:10},()=>ri(8,45)).sort((u,v)=>u-v);
const eiq0=base[8]-base[2];
o=Math.ceil(base[8]+1.5*eiq0)+ri(1,12);
s=[...base,o].sort((u,v)=>u-v);q1=s[2];q3=s[8];th=q3+1.5*(q3-q1);
ext=s.filter((v)=>v>th||v<q1-1.5*(q3-q1)).length;
}while(o<=base[9]||q3-q1<6||o>140||new Set(s).size<9);
const m=s[5],m2=(base[4]+base[5])/ 2;
const shown=[...s];for(let i=shown.length-1;i>0;i--){const j=ri(0,i);[shown[i],shown[j]]=[shown[j],shown[i]];}
return P("Temps de trajet (min) de 11 apprentis, dans l'ordre des réponses : "+shown.join(" ; ")+".",
[["a) Médiane (min)",m],["b) Écart interquartile (min)",q3-q1],["c) Combien de valeurs extrêmes (au-delà de "+M("Q_3 + 1{,}5 \\cdot \\text{EIQ}")+" ou en deçà de "+M("Q_1 - 1{,}5 \\cdot \\text{EIQ}")+") ?",ext],["d) La plus grande valeur était une erreur de saisie : on la retire. Nouvelle médiane (min)",m2]],
["Commence par TRIER la série. 11 valeurs : la médiane est la 6e, Q1 la 3e et Q3 la 9e (médianes des 5 valeurs de chaque côté).",
"Seuils : Q1 − 1,5 · EIQ et Q3 + 1,5 · EIQ. d) Il reste 10 valeurs : la médiane est la moyenne de la 5e et de la 6e."],
"Série triée : "+s.join(" ; ")+". a) "+M(m)+" min. b) "+M("Q_1 = "+q1)+", "+M("Q_3 = "+q3)+", "+M("\\text{EIQ} = "+(q3-q1))+" min. c) Seuils "+M(D(q1-1.5*(q3-q1)))+" et "+M(D(th))+" : "+M(ext)+" valeur"+(ext>1?"s":"")+" extrême"+(ext>1?"s":"")+". d) "+M("\\frac{"+base[4]+" + "+base[5]+"}{2} = "+D(m2))+" min.");
},
],

statfreq:[
()=>{
let n,c,ang,mm,p,ok;
do{
n=pk([40,60,80,120]);c=ri(Math.round(n/ 10),Math.round(n/ 4));ang=(c/ n)*360;
ok=false;
for(let t=0;t<40&&!ok;t++){mm=ri(4,n);p=(100*(c+mm))/(n+mm);ok=Number.isInteger(p);}
}while(!Number.isInteger(ang)||!ok||!Number.isInteger((1000*c)/ n));
const fq=(100*c)/ n;

const fr=typeof Engine!=="undefined"&&Engine.curProf&&Engine.curProf.system==="FR",ap=fr?"élèves":"apprentis";
return P("Sondage auprès de "+M(n)+(fr?" élèves d'un collège":" apprentis")+" sur leur moyen de transport : "+M(c)+" viennent à vélo.",
[["a) Fréquence du vélo (%)",fq],["b) Angle du secteur « vélo » dans un diagramme circulaire (°)",ang],["c) On interroge encore des "+ap+", tous cyclistes. La part du vélo passe alors à "+M(p+"\\,\\%")+". Combien d'"+ap+" a-t-on ajoutés ?",mm]],
["Fréquence = effectif ÷ total. Angle = fréquence · 360°.",
"c) Appelle x le nombre ajouté : ("+c+" + x) ÷ ("+n+" + x) = "+T(p/ 100)+". Multiplie par ("+n+" + x) et isole x."],
"a) "+M("\\frac{"+c+"}{"+n+"} = "+D(fq)+"\\,\\%")+". b) "+M("\\frac{"+c+"}{"+n+"} \\cdot 360° = "+D(ang)+"°")+". c) "+M(c+" + x = "+D(p/ 100)+"("+n+" + x) \\iff "+D(1-p/ 100)+"x = "+D(r2c((p/ 100)*n-c))+" \\iff x = "+mm)+" "+ap+".");
},
],


trigcercle:[
()=>{
const th=pk([120,135,150,210,225,240,300,315,330]),d=th%45===0?4:6,k=(th*d)/ 180;
const ref=th<180?180-th:th<270?th-180:360-th,cq=th>90&&th<270?-1:1;
const cx={30:"\\frac{\\sqrt{3}}{2}",45:"\\frac{\\sqrt{2}}{2}",60:"\\frac{1}{2}"}[ref];
const sameSin=(540-th)%360,sameCos=360-th;
return Object.assign(P("On considère l'angle "+M("\\theta = "+th+"°")+".",
[["a) En radians, "+M("\\theta = \\frac{k\\pi}{"+d+"}")+" : que vaut "+M("k")+" ?",k],["b) "+M("\\cos\\theta")+" (valeur exacte)",RAD(Math.cos(rad(th)))],["c) L'autre angle de "+M("[0° ; 360°[")+" qui a le même sinus (°)",sameSin],["d) L'autre angle de "+M("[0° ; 360°[")+" qui a le même cosinus (°)",sameCos]],
["180° = π rad. Repère le quadrant de θ et son angle de référence (l'écart avec l'axe horizontal), ici "+ref+"°.",
"Même sinus : symétrique par rapport à l'axe vertical (180° − θ, ramené dans [0° ; 360°[). Même cosinus : symétrique par rapport à l'axe horizontal (360° − θ)."],
"a) "+M(th+"° = "+th+" \\cdot \\frac{\\pi}{180} = \\frac{"+k+"\\pi}{"+d+"}")+". b) Angle de référence "+M(ref+"°")+", cosinus "+(cq<0?"négatif":"positif")+" : "+M("\\cos\\theta = "+(cq<0?"-":"")+cx)+". c) "+M("180° - "+th+"° = "+(180-th)+"°")+(180-th<0?", soit "+M(sameSin+"°"):"")+". d) "+M("360° - "+th+"° = "+sameCos+"°")+"."),{ctx:"angle"});
},
()=>{
const th=pk([30,45,60,120,135,150,210,225,240,300,315,330]),d=th%45===0?4:6,k=(th*d)/ 180,R0=pk([10,20,30,40]),c=R0*Math.cos(rad(th)),sn=R0*Math.sin(rad(th));
const ref=th<90?th:th<180?180-th:th<270?th-180:360-th,ex=(f,sg)=>{const v={30:[R0/ 2,""],60:[R0/ 2,"\\sqrt{3}"],45:[R0/ 2,"\\sqrt{2}"]}[f==="cos"?(ref===30?60:ref===60?30:45):ref];return(sg<0?"-":"")+v[0]+v[1];};
const[cx,txt,lx,ly]=pk([["roue","Une grande roue a un rayon de "+R0+" m. Une nacelle est repérée par l'angle "+M("\\theta = "+th+"°")+" (mesuré depuis l'horizontale, dans le sens inverse des aiguilles d'une montre, à partir du centre).","Abscisse de la nacelle dans un repère centré sur l'axe de la roue (m, valeur exacte)","Ordonnée de la nacelle dans ce repère (m, valeur exacte)"],
["arroseur","Un arroseur rotatif a une portée de "+R0+" m. Son jet fait l'angle "+M("\\theta = "+th+"°")+" avec la direction est (sens inverse des aiguilles d'une montre). On repère le point arrosé par ses coordonnées (est ; nord) en mètres.","Coordonnée est du point arrosé (m, valeur exacte)","Coordonnée nord du point arrosé (m, valeur exacte)"]]);
return Object.assign(P(txt,[["a) En radians, "+M("\\theta = \\frac{k\\pi}{"+d+"}")+" : que vaut "+M("k")+" ?",k],["b) "+lx,RAD(c)],["c) "+ly,RAD(sn)]],
["Le point est "+M("(R\\cos\\theta \\,;\\, R\\sin\\theta)")+" avec "+M("R = "+R0)+".","Angle de référence "+ref+"° ; les signes dépendent du quadrant."],
"a) "+M(th+"° = \\frac{"+k+"\\pi}{"+d+"}")+". b) "+M(R0+"\\cos "+th+"° = "+ex("cos",Math.sign(Math.round(c*1e9))))+". c) "+M(R0+"\\sin "+th+"° = "+ex("sin",Math.sign(Math.round(sn*1e9))))+"."),{ctx:cx});
},
],

trigassoc:[
()=>{
const[p,q,h]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
const quad=pk([2,3,4]),sv=(quad===2?1:-1)*p,cv=(quad===4?1:-1)*q;
const zone={2:"]90° ; 180°[",3:"]180° ; 270°[",4:"]270° ; 360°["}[quad];
const fr=(n)=>(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+h+"}";
return P("On sait que "+M("\\sin\\alpha = "+fr(sv))+" et que "+M("\\alpha \\in "+zone)+".",
[["a) "+M("\\cos\\alpha")+" (fraction)",cv/ h],["b) "+M("\\tan\\alpha")+" (fraction)",sv/ cv],["c) "+M("\\sin(180° + \\alpha) + \\cos(180° - \\alpha)")+" (fraction)",(-sv-cv)/ h]],
["sin²α + cos²α = 1 donne cos²α = 1 − "+p*p+"/"+h*h+". Le signe de cos α dépend du quadrant de α.",
"tan α = sin α ÷ cos α. Sur le cercle : 180° + α est le symétrique par rapport à l'origine (sinus opposé), 180° − α le symétrique par rapport à l'axe vertical (cosinus opposé)."],
"a) "+M("\\cos^2\\alpha = 1 - \\frac{"+p*p+"}{"+h*h+"} = \\frac{"+q*q+"}{"+h*h+"}")+" ; dans "+M(zone)+" le cosinus est "+(cv<0?"négatif":"positif")+" : "+M("\\cos\\alpha = "+fr(cv))+". b) "+M("\\tan\\alpha = "+(sv*cv<0?"-":"")+"\\frac{"+p+"}{"+q+"}")+". c) "+M("-\\sin\\alpha - \\cos\\alpha = "+fr(-sv-cv))+".");
},
],

trigfn:[
()=>{
const A=ri(2,6),b=pk([2,3,4,5,6]),d=R.nz(-3,5),per=360/ b,x1=30/ b,x2=150/ b;
return P("On étudie "+M("f(x) = "+A+"\\sin("+b+"x)"+sgD(d))+" ("+M("x")+" en degrés).",
[["a) Période (°)",per],["b) Plus petite solution "+M("x > 0")+" de "+M("f(x) = "+fx(d+A/ 2))+" (°)",x1],["c) Deuxième solution positive (°)",x2],["d) Nombre de solutions de "+M("f(x) = "+fx(d+A/ 2))+" dans "+M("[0° ; 360°["),2*b]],
["Période de sin(bx) : 360° ÷ b. Pour l'équation : isole sin("+b+"x).",
M("\\sin("+b+"x) = \\frac{1}{2}")+" : "+M(b+"x = 30^\\circ")+" ou "+M(b+"x = 150^\\circ")+" (+ un multiple de 360°). Deux solutions par période."],
"a) "+M("360° \\div "+b+" = "+D(per)+"°")+". "+M(A+"\\sin("+b+"x)"+sgD(d)+" = "+fx(d+A/ 2)+" \\iff \\sin("+b+"x) = \\frac{1}{2}")+". b) "+M(b+"x = 30° \\Rightarrow x = "+D(x1)+"°")+". c) "+M(b+"x = 150° \\Rightarrow x = "+D(x2)+"°")+". d) Deux solutions par période, "+M(b)+" périodes dans "+M("[0° ; 360°[")+" : "+M(2*b)+" solutions.");
},
],

euclide:[
()=>{
const[a,b,c]=pk([[3,4,5],[4,3,5],[5,12,13],[8,15,17],[15,8,17]]),k=c===5?pk([1,2,3]):1;
const p=a*a*k,q=b*b*k,h=a*b*k,hyp=c*c*k,cb=b*c*k,ca=a*c*k;
return P("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure "+M(h+" \\text{ cm}")+" et coupe l'hypoténuse en deux segments ; l'un mesure "+M(p+" \\text{ cm}")+".",
[["a) Longueur de l'autre segment (cm)",q],["b) Cathète adjacente à cet autre segment (cm)",cb],["c) Périmètre du triangle (cm)",ca+cb+hyp]],
["Théorème de la hauteur : \\(h^2 = p \\cdot q\\). Puis l'hypoténuse vaut \\(p + q\\).",
"Théorème d'Euclide : cathète² = (sa projection) · hypoténuse. Calcule les deux cathètes."],
"a) "+M("q = \\frac{h^2}{p} = \\frac{"+h*h+"}{"+p+"} = "+q)+" cm. Hypoténuse "+M(p+" + "+q+" = "+hyp)+" cm. b) "+M("\\sqrt{"+q+" \\cdot "+hyp+"} = \\sqrt{"+nb(q*hyp)+"} = "+cb)+" cm. c) Autre cathète "+M("\\sqrt{"+p+" \\cdot "+hyp+"} = "+ca)+" cm ; périmètre "+M(ca+" + "+cb+" + "+hyp+" = "+(ca+cb+hyp))+" cm.");
},
()=>{
const[a,b,c]=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]]),k=c===5?pk([2,3,4]):1;
const p=a*a*k,hyp=c*c*k,ca=a*c*k,cb=b*c*k,h=a*b*k;
return P("Dans un triangle "+M("ABC")+" rectangle en "+M("C")+", la cathète "+M("AC")+" mesure "+M(ca+" \\text{ cm}")+" et sa projection sur l'hypoténuse mesure "+M(p+" \\text{ cm}")+".",
[["a) Hypoténuse (cm)",hyp],["b) Hauteur issue de "+M("C")+" (cm)",h],["c) Cathète "+M("BC")+" (cm)",cb]],
["Théorème d'Euclide : AC² = (projection de AC) · hypoténuse. Isole l'hypoténuse.",
"Hauteur : Pythagore dans le petit triangle (AC est son hypoténuse), ou \\(h^2 = p \\cdot q\\) avec \\(q = \\text{hypoténuse} - p\\)."],
"a) "+M("AB = \\frac{"+ca+"^2}{"+p+"} = \\frac{"+nb(ca*ca)+"}{"+p+"} = "+hyp)+" cm. b) "+M("h = \\sqrt{"+ca+"^2 - "+p+"^2} = "+h)+" cm. c) "+M("BC = \\sqrt{"+hyp+"^2 - "+ca+"^2} = "+cb)+" cm.");
},
],

geocomb:[
()=>{
const[u,v,w]=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,6,10],[6,8,10]]),t=pk([0.2,0.25,0.3]),L=pk([2,2.5,3,3.5,4]);
const hb=r2c(u*t),ht=r2c(v*t),sd=r2c(w*t);
const Af=hb*ht,V=Af*L,S=2*Af+2*sd*L;
return P("Une tente a la forme d'un prisme droit. Sa façade est un triangle isocèle de base "+M(D(2*hb)+" \\text{ m}")+" et de côtés obliques "+M(D(sd)+" \\text{ m}")+" ; la tente est longue de "+M(D(L)+" \\text{ m}")+". Le sol n'est pas en toile.",
[["a) Hauteur de la façade (m)",ht],["b) Volume de la tente (m³, au centième)",r2c(V),0.01],["c) Surface de toile (deux façades et deux pans, m², au centième)",r2c(S),0.01]],
["Hauteur : Pythagore dans le demi-triangle (hypoténuse "+T(sd)+" m, un côté "+T(hb)+" m).",
"Volume du prisme = aire de la façade · longueur. Toile : 2 triangles + 2 rectangles de "+T(sd)+" m sur "+T(L)+" m."],
"a) "+M("\\sqrt{"+D(sd)+"^2 - "+D(hb)+"^2} = "+D(ht))+" m. b) Façade "+M("\\frac{"+D(2*hb)+" \\cdot "+D(ht)+"}{2} = "+D(r2c(Af)))+" m², "+M("V = "+D(r2c(Af))+" \\cdot "+D(L)+" \\approx "+D(r2c(V)))+" m³. c) "+M("2 \\cdot "+D(r2c(Af))+" + 2 \\cdot "+D(sd)+" \\cdot "+D(L)+" \\approx "+D(r2c(S)))+" m².",GF.isoH(2*hb,sd,{lb:T(2*hb)+" m",ls:T(sd)+" m",lh:"h",names:false}));
},
],


droitesrem:[
()=>{
const[cx,u]=pk([["triangle","cm"],["jardin","m"],["equerre","cm"]]),T0=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,12,15],[6,8,10]].filter((t)=>cx==="equerre"?t[2]<=17:t[2]<=30)),k=cx==="equerre"?(T0[2]<=10?2:1):1,[a,b,c]=T0.map((v)=>v*k);
const intro=cx==="jardin"?"Un jardin a la forme d'un triangle "+M("ABC")+" rectangle en "+M("C")+", avec "+M("AC = "+a+" \\text{ m}")+" et "+M("BC = "+b+" \\text{ m}")+". On veut placer un arroseur à égale distance des trois coins."
:cx==="equerre"?"Une équerre de dessin est un triangle "+M("ABC")+" rectangle en "+M("C")+", d'hypoténuse "+M("AB = "+c+" \\text{ cm}")+" et de côté "+M("AC = "+a+" \\text{ cm}")+"."
:"Le triangle "+M("ABC")+" est rectangle en "+M("C")+", avec "+M("AC = "+a+" \\text{ cm}")+" et "+M("BC = "+b+" \\text{ cm}")+".";
return Object.assign(P(intro,
[[cx==="jardin"?"a) Distance de l'arroseur à chaque coin (m)":"a) Rayon du cercle circonscrit ("+u+")",c/ 2],["b) Distance de "+M("C")+" au centre de gravité ("+u+", fraction ou au centième)",c/ 3,0.01],["c) Hauteur issue de "+M("C")+" ("+u+", au centième)",(a*b)/ c,0.01]],
[(cx==="jardin"?"Le point à égale distance des trois coins est le centre du cercle circonscrit. ":"")+"Le centre du cercle circonscrit d'un triangle rectangle est le milieu de l'hypoténuse (cercle de Thalès). La médiane issue de C vaut donc la moitié de l'hypoténuse.",
"Le centre de gravité est aux \\(\\frac{2}{3}\\) de chaque médiane depuis le sommet. Hauteur : l'aire vaut \\(AC \\cdot BC \\div 2 = AB \\cdot h \\div 2\\)."],
(cx==="equerre"?"Côté "+M("BC = \\sqrt{"+c*c+" - "+a*a+"} = "+b)+" cm. ":"Hypoténuse "+M("AB = \\sqrt{"+a*a+" + "+b*b+"} = "+c)+" "+u+". ")+"a) "+M(D(c/ 2))+" "+u+". b) Médiane issue de "+M("C")+" : "+M(D(c/ 2))+" "+u+" ; "+M("\\frac{2}{3} \\cdot "+D(c/ 2)+" = "+fx(c/ 3))+" "+u+". c) "+M("h = \\frac{"+a+" \\cdot "+b+"}{"+c+"} "+(Number.isInteger((a*b*100)/ c)?"= ":"\\approx ")+D(r2c((a*b)/ c)))+" "+u+"."),{ctx:cx});
},
],

droitesinter:[
()=>{
let mA,mB,fA,fB,xi;
do{mA=ri(8,25);mB=ri(4,mA-3);fA=5*ri(2,8);fB=fA+5*ri(2,12);xi=(10*(fB-fA))/(mA-mB);}while(!Number.isInteger(xi)||xi<15||xi>150);
const x1=10*ri(2,5),x2=x1+10*ri(2,6),y1=fA+(mA*x1)/ 10,y2=fA+(mA*x2)/ 10,yi=fA+(mA*xi)/ 10;
return P("Location d'une voiture. Agence A : une course de "+M(x1+" \\text{ km}")+" a coûté "+M(D(y1))+" CHF et une course de "+M(x2+" \\text{ km}")+" a coûté "+M(D(y2))+" CHF (prix affine). Agence B : "+M(fB)+" CHF de base et "+M(D(mB/ 10))+" CHF par km.",
[["a) Prix au km chez A (CHF)",mA/ 10],["b) Prix de base chez A (CHF)",fA],["c) Nombre de km pour lequel les deux agences coûtent la même chose",xi],["d) Prix commun (CHF)",yi]],
["Prix au km de A = (différence des prix) ÷ (différence des km). Puis prix de base = prix − (prix au km) · km.",
"Égalise : "+fA+" + a · x = "+fB+" + "+T(mB/ 10)+"x et isole x."],
"a) "+M("\\frac{"+D(y2)+" - "+D(y1)+"}{"+x2+" - "+x1+"} = "+D(mA/ 10))+" CHF/km. b) "+M(D(y1)+" - "+D(mA/ 10)+" \\cdot "+x1+" = "+fA)+" CHF. c) "+M(fA+" + "+D(mA/ 10)+"x = "+fB+" + "+D(mB/ 10)+"x \\iff "+(mA-mB===10?"":D((mA-mB)/ 10))+"x = "+(fB-fA)+" \\iff x = "+xi)+" km. d) "+M(fA+" + "+D(mA/ 10)+" \\cdot "+xi+" = "+D(yi))+" CHF.");
},
],

angtri:[
()=>{
const n=pk([5,6,8,9,10,12]),S=(n-2)*180,ai=S/ n;
return P("Dans un polygone régulier "+M("ABCD\\ldots")+" à "+M(n)+" côtés, les diagonales "+M("[AC]")+" et "+M("[BD]")+" se coupent en "+M("X")+".",
[["a) Mesure de chaque angle intérieur (°)",ai],["b) "+M("\\widehat{BAC}")+" (°)",180/ n],["c) "+M("\\widehat{AXB}")+" (°)",360/ n]],
["Somme des angles d'un polygone à \\(n\\) côtés : \\((n - 2) \\cdot 180°\\). Le triangle ABC est isocèle en B (\\(AB = BC\\)).",
"c) Le triangle BCD est isocèle en C : il donne l'angle CBD, donc ABD = angle intérieur − CBD. Puis la somme des angles du triangle ABX."],
"a) "+M("\\frac{("+n+" - 2) \\cdot 180°}{"+n+"} = "+D(ai)+"°")+". b) "+M("\\frac{180° - "+D(ai)+"°}{2} = "+D(180/ n)+"°")+". c) "+M("\\widehat{CBD} = "+D(180/ n)+"°")+", donc "+M("\\widehat{ABD} = "+D(ai)+"° - "+D(180/ n)+"° = "+D(ai-180/ n)+"°")+" et "+M("\\widehat{AXB} = 180° - "+D(180/ n)+"° - "+D(ai-180/ n)+"° = "+D(360/ n)+"°")+".");
},
],

carres:[
()=>{
const n=ri(12,29),s=pk([20,25,30,40,50]),k=ri(2,5),side=(n*s)/ 100;
return P("Un carrelage carré est formé de "+M(nb(n*n))+" dalles carrées identiques de "+M(s+" \\text{ cm}")+" de côté.",
[["a) Nombre de dalles sur un côté",n],["b) Aire du carrelage (m²)",side*side],["c) On agrandit le carré en ajoutant "+M(k)+" dalles sur chaque côté. Combien de dalles faut-il en plus ?",(n+k)**2-n*n]],
["Le nombre de dalles est un carré : "+M("n \\cdot n = "+D(n*n))+". Côté du carrelage "+M("= n \\cdot "+s)+" cm.",
"c) Le nouveau carré a "+n+" + "+k+" dalles par côté : nouveau total − ancien total."],
"a) "+M("\\sqrt{"+nb(n*n)+"} = "+n)+". b) Côté "+M(n+" \\cdot "+D(s/ 100)+" = "+D(side))+" m, aire "+M(D(side)+"^2 = "+D(side*side))+" m². c) "+M((n+k)+"^2 - "+n+"^2 = "+nb((n+k)**2)+" - "+nb(n*n)+" = "+nb((n+k)**2-n*n))+" dalles.");
},
],

decdiv:[
()=>{
let n,share,b,B,c;
do{n=ri(3,8);share=0.05*ri(240,700);b=0.1*ri(25,60);B=ri(10,30);c=Math.floor(B/ b+1e-9);}while(Math.abs(B/ b-Math.round(B/ b))<1e-9||c<3);
const tot=n*share;
return P("Un groupe de "+M(n)+" amis paie "+M(CHF(tot))+" CHF au restaurant et partage la note en parts égales. Chacun a pris une boisson à "+M(CHF(b))+" CHF.",
[["a) Part de chacun (CHF)",r2c(share)],["b) Part de chacun sans la boisson (CHF)",r2c(share-b)],["c) Combien de boissons à "+CHF(b)+" CHF peut-on payer avec "+B+" CHF ?",c]],
["a) Divise "+CHFT(tot)+" par "+n+". c) "+B+" ÷ "+CHFT(b)+" : multiplie les deux nombres par 10 pour diviser par un entier.",
"c) Le quotient n'est pas entier : on ne paie que des boissons entières, garde la partie entière."],
"a) "+M(CHF(tot)+" \\div "+n+" = "+CHF(share))+" CHF. b) "+M(CHF(share)+" - "+CHF(b)+" = "+CHF(share-b))+" CHF. c) "+M(B+" \\div "+CHF(b)+" = "+B*10+" \\div "+Math.round(b*10)+" \\approx "+D(r2c(B/ b)))+" : "+M(c)+" boissons.");
},
],

decmul:[
()=>{
const L=ri(31,69)/ 10,l=ri(21,45)/ 10,pu=pk([24.5,32.9,38.5,42.5,29.9,45.8]),A=r2c(L*l),C=r2c(A*pu),C2=r2c(A*1.1*pu);
return P("On carrelle une pièce rectangulaire de "+M(D(L)+" \\text{ m}")+" sur "+M(D(l)+" \\text{ m}")+". Le carrelage coûte "+M(CHF(pu))+" CHF le m².",
[["a) Aire de la pièce (m²)",A],["b) Prix du carrelage (CHF, au centime)",C,0.01],["c) Prix si l'on achète 10 % de plus pour les chutes (CHF, au centime)",C2,0.01]],
["Aire = longueur · largeur : multiplie sans la virgule, puis place-la (autant de décimales qu'au total dans les facteurs).",
"c) 10 % de plus : on achète 1,1 fois l'aire."],
"a) "+M(D(L)+" \\cdot "+D(l)+" = "+D(A))+" m². b) "+M(D(A)+" \\cdot "+CHF(pu)+" \\approx "+CHF(C))+" CHF. c) "+M(D(A)+" \\cdot 1{,}1 \\cdot "+CHF(pu)+" \\approx "+CHF(C2))+" CHF.");
},




()=>{
const f1=pk([["pommes",2.9,4.2],["poires",3.5,4.9],["carottes",1.9,2.9]]),f2=pk([["tomates",3.9,5.9],["courgettes",3.2,4.8],["cerises",9.5,14.5]]);
const p1=ri(f1[1]*10,f1[2]*10)/ 10,p2=ri(f2[1]*10,f2[2]*10)/ 10,m1=ri(12,35)/ 10,m2=ri(4,18)/ 10;
const a=r2c(m1*p1),b=r2c(m2*p2),t=r2c(a+b),B=t<20?20:50,r=r2c(B-t);
return Object.assign(P("Au marché, tu achètes "+M(D(m1)+" \\text{ kg}")+" de "+f1[0]+" à "+M(CHF(p1))+" CHF le kilo et "+M(D(m2)+" \\text{ kg}")+" de "+f2[0]+" à "+M(CHF(p2))+" CHF le kilo.",
[["a) Prix des "+f1[0]+" (CHF, au centime)",a,0.01],["b) Prix total (CHF, au centime)",t,0.01],["c) On paie avec un billet de "+B+" CHF : monnaie rendue (CHF, au centime)",r,0.01]],
["Prix = masse · prix au kilo, pour chaque produit.","c) Billet − prix total."],
"a) "+M(D(m1)+" \\cdot "+CHF(p1)+eqa(m1*p1,a)+CHF(a))+" CHF. b) "+M(D(m2)+" \\cdot "+CHF(p2)+eqa(m2*p2,b)+CHF(b))+" CHF, total "+M(CHF(a)+" + "+CHF(b)+" = "+CHF(t))+" CHF. c) "+M(B+" - "+CHF(t)+" = "+CHF(r))+" CHF."),{ctx:"marche"});
},
()=>{
const ap=pk([["Un radiateur d'appoint",[1.5,2]],["Un sèche-linge",[2.5,2.8]],["Un four",[2.2,2.4]]]),kw=pk(ap[1]),h=pk([0.5,1.5,2.5]),tf=pk([0.24,0.28,0.32]),j=pk([20,30]);
const e=+(kw*h).toFixed(6),c=r2c(e*tf),cj=r2c(e*tf*j);
return Object.assign(P(ap[0]+" a une puissance de "+M(D(kw)+" \\text{ kW}")+". Il fonctionne "+M(D(h)+" \\text{ h}")+" par jour. Le kilowattheure (kWh) coûte "+M(CHF(tf))+" CHF.",
[["a) Énergie consommée par jour (kWh)",e],["b) Coût par jour (CHF, au centime)",c,0.01],["c) Coût sur "+j+" jours (CHF, au centime)",cj,0.01]],
["Énergie (kWh) = puissance (kW) · durée (h).","c) Calcule avec l'énergie de "+j+" jours, puis arrondis à la fin."],
"a) "+M(D(kw)+" \\cdot "+D(h)+" = "+D(e))+" kWh. b) "+M(D(e)+" \\cdot "+CHF(tf)+eqa(e*tf,c)+CHF(c))+" CHF. c) "+M(D(e)+" \\cdot "+j+" = "+D(+(e*j).toFixed(6)))+" kWh, "+M(D(+(e*j).toFixed(6))+" \\cdot "+CHF(tf)+eqa(e*j*tf,cj)+CHF(cj))+" CHF."),{ctx:"electricite"});
},
()=>{
const tx=pk([4.5,5.5,6.5,7.5]),h=pk([1.5,2.5,3.5]),n=ri(2,4),u=r2c(tx*h),t=r2c(u*n),B=t<50?50:t<100?100:200,r=r2c(B-t);
return Object.assign(P("Une famille loue "+M(n)+" vélos pendant "+M(D(h)+" \\text{ h}")+". La location coûte "+M(CHF(tx))+" CHF de l'heure par vélo.",
[["a) Prix pour un vélo (CHF)",u],["b) Prix pour les "+n+" vélos (CHF)",t],["c) Monnaie rendue sur "+B+" CHF (CHF)",r]],
["Un vélo : tarif horaire · nombre d'heures.","b) Multiplie par le nombre de vélos."],
"a) "+M(CHF(tx)+" \\cdot "+D(h)+" = "+CHF(u))+" CHF. b) "+M(CHF(u)+" \\cdot "+n+" = "+CHF(t))+" CHF. c) "+M(B+" - "+CHF(t)+" = "+CHF(r))+" CHF."),{ctx:"location"});
},
()=>{
const frP=typeof Engine!=="undefined"&&Engine.curProf&&Engine.curProf.system==="FR",sh=frP?pk([10.5,11,11.5,12]):pk([13.5,14.5,15.5,16.5,17.5]),hj=pk([3.5,4.5,5.5]),nj=ri(3,5),hs=pk([1.5,2.5]),w=pk([["Lina","elle"],["Noé","il"],["Inès","elle"],["Yanis","il"],["Mia","elle"],["Tom","il"]]);
const g=r2c(sh*hj),gs=r2c(g*nj),gt=r2c(gs+sh*hs);
return Object.assign(P(w[0]+" a un job d'été payé "+M(CHF(sh))+" CHF de l'heure. Pendant "+nj+" jours, "+w[1]+" travaille "+M(D(hj)+" \\text{ h}")+" par jour, puis encore "+M(D(hs)+" \\text{ h}")+" le samedi.",
[["a) Salaire d'une journée (CHF, au centime)",g,0.01],["b) Salaire des "+nj+" journées (CHF, au centime)",gs,0.01],["c) Salaire total avec le samedi (CHF, au centime)",gt,0.01]],
["Salaire = salaire horaire · nombre d'heures.","c) Ajoute le salaire des heures du samedi."],
"a) "+M(CHF(sh)+" \\cdot "+D(hj)+eqa(sh*hj,g)+CHF(g))+" CHF. b) "+M(CHF(g)+" \\cdot "+nj+" = "+CHF(gs))+" CHF. c) "+M(CHF(gs)+" + "+CHF(sh)+" \\cdot "+D(hs)+eqa(gs+sh*hs,gt)+CHF(gt))+" CHF."),{ctx:"salaire"});
},
()=>{
const b=pk([[12,"bouteilles de jus de 1 L",[1.48,1.52,1.55],[1.6,1.8]],[20,"bouteilles d'eau de 0,5 L",[0.82,0.85,0.88],[1.9,2.2]],[24,"bouteilles de 33 cl",[0.53,0.55,0.58],[1.8,2.1]]]),mb=pk(b[2]),mc=pk(b[3]),nc=ri(3,6);
const m1=+(b[0]*mb).toFixed(6),mcs=+(m1+mc).toFixed(6),mt=+(mcs*nc).toFixed(6);
return Object.assign(P("Un casier contient "+M(b[0])+" "+b[1]+". Une bouteille pleine pèse "+M(D(mb)+" \\text{ kg}")+" et le casier vide "+M(D(mc)+" \\text{ kg}")+". On charge "+M(nc)+" casiers pleins dans une voiture.",
[["a) Masse des bouteilles d'un casier (kg)",m1],["b) Masse d'un casier plein (kg)",mcs],["c) Masse des "+nc+" casiers (kg)",mt]],
["a) Masse d'une bouteille · nombre de bouteilles.","c) Masse d'un casier plein · nombre de casiers."],
"a) "+M(b[0]+" \\cdot "+D(mb)+" = "+D(m1))+" kg. b) "+M(D(m1)+" + "+D(mc)+" = "+D(mcs))+" kg. c) "+M(D(mcs)+" \\cdot "+nc+" = "+D(mt))+" kg."),{ctx:"livraison"});
},
()=>{
const l=pk([1.2,1.4,1.5]),h=pk([2.25,2.4,2.6]),n=pk([2,4]),pu=pk([9.9,12.5,14.9,18.5]);
const a=+(l*h).toFixed(6),at=+(a*n).toFixed(6),c=r2c(at*pu);
return Object.assign(P("Pour "+M(n)+" rideaux, il faut pour chacun un rectangle de tissu de "+M(D(l)+" \\text{ m}")+" sur "+M(D(h)+" \\text{ m}")+". Le tissu coûte "+M(CHF(pu))+" CHF le m².",
[["a) Aire de tissu pour un rideau (m²)",a],["b) Aire de tissu pour les "+n+" rideaux (m²)",at],["c) Prix du tissu (CHF, au centime)",c,0.01]],
["Aire = longueur · largeur : place bien la virgule.","c) Aire totale · prix au m²."],
"a) "+M(D(l)+" \\cdot "+D(h)+" = "+D(a))+" m². b) "+M(D(a)+" \\cdot "+n+" = "+D(at))+" m². c) "+M(D(at)+" \\cdot "+CHF(pu)+eqa(at*pu,c)+CHF(c))+" CHF."),{ctx:"rideaux"});
},
],

decadd:[
()=>{
let B,p1,p2,p3;
do{B=pk([50,60,80,100]);p1=0.05*ri(200,500);p2=0.05*ri(40,200);p3=0.05*ri(300,900);}while(p1+p2>=B-2||p3<=B-p1-p2+1);
const t=r2c(p1+p2),r=r2c(B-t),mq=r2c(p3-r);
return P("Léa a "+M(B)+" CHF. Elle achète un livre à "+M(CHF(p1))+" CHF et un stylo à "+M(CHF(p2))+" CHF.",
[["a) Dépense totale (CHF)",t],["b) Argent restant (CHF)",r],["c) Il lui manque combien pour un jeu à "+CHF(p3)+" CHF ?",mq]],
["Aligne les virgules (complète par des 0 : "+B+" = "+B+",00).","c) Prix du jeu − argent restant."],
"a) "+M(CHF(p1)+" + "+CHF(p2)+" = "+CHF(t))+" CHF. b) "+M(B+" - "+CHF(t)+" = "+CHF(r))+" CHF. c) "+M(CHF(p3)+" - "+CHF(r)+" = "+CHF(mq))+" CHF.");
},
],

reladd:[
function DEFIS_RELADD(){
const h0=ri(193,690),u1=5*ri(120,300),d1=5*ri(40,110),u2=5*ri(20,80),d2=5*ri(100,250);
const a1=h0+u1,fin=a1-d1+u2-d2;
if(fin<Math.max(193,h0-200)||fin===h0)return DEFIS_RELADD();
return P("Un randonneur part d'un lac à l'altitude "+M(h0+" \\text{ m}")+". Il monte de "+M(nb(u1)+" \\text{ m}")+", redescend de "+M(d1+" \\text{ m}")+", remonte de "+M(u2+" \\text{ m}")+" puis redescend de "+M(nb(d2)+" \\text{ m}")+".",
[["a) Altitude du point le plus haut (m)",Math.max(a1,a1-d1+u2)],["b) Altitude finale (m)",fin],["c) Dénivelé total à la montée (m)",u1+u2],["d) Variation d'altitude entre le départ et l'arrivée (m, négative si plus bas)",fin-h0]],
["Écris la suite des altitudes : chaque montée s'ajoute, chaque descente se soustrait.",
"d) Variation = altitude finale − altitude de départ (ou somme des montées − somme des descentes)."],
"Altitudes : "+[h0,a1,a1-d1,a1-d1+u2,fin].map(nb).join(" ; ")+" m. a) "+M(nb(Math.max(a1,a1-d1+u2)))+" m. b) "+M(nb(fin))+" m. c) "+M(nb(u1)+" + "+u2+" = "+nb(u1+u2))+" m. d) "+M(nb(u1+u2)+" - "+nb(d1+d2)+" = "+nb(fin-h0))+" m.");
},
],

rel:[
()=>{
let t1,t2,d;do{t1=-ri(3,12);t2=ri(4,15);d=ri(t2+2,t2+12);}while((t1+t2+t2-d)%3===0);
const t3=t2-d,mo=(t1+t2+t3)/ 3;
return P("À La Brévine, la température passe de "+M(t1+" \\text{ °C}")+" à 7 h à "+M(t2+" \\text{ °C}")+" à 14 h, puis baisse de "+M(d+" \\text{ °C}")+" jusqu'à minuit.",
[["a) Hausse entre 7 h et 14 h (°C)",t2-t1],["b) Température à minuit (°C)",t3],["c) Moyenne des trois relevés (°C, fraction)",mo],["d) Écart entre la température de minuit et celle de 7 h (°C, négatif si plus froid)",t3-t1]],
["Hausse = température d'arrivée − température de départ ; soustraire un négatif, c'est additionner son opposé.",
"c) Somme des trois relevés ÷ 3 ; elle n'est pas entière."],
"a) "+M(t2+" - ("+t1+") = "+(t2-t1))+" °C. b) "+M(t2+" - "+d+" = "+t3)+" °C. c) "+M("\\frac{"+t1+" + "+t2+" + ("+t3+")}{3} = "+fx(mo))+" °C. d) "+M(pr(t3)+" - ("+t1+") = "+(t3-t1))+" °C.");
},
],

fracops:[
()=>{
const fxOk=(v)=>{for(let q=1;q<=12;q++)if(Math.abs(v*q-Math.round(v*q))<1e-9)return true;return false;};
let a,b,c,d,e,f,A,B;
do{b=pk([2,3,4,5,6]);a=ri(1,b-1);d=pk([2,3,4,5,6,8]);c=ri(1,d-1);f=pk([2,3,4,5,7]);e=ri(1,f+3);A=a/ b-(c/ d)*(e/ f);B=(a/ b-c/ d)*(e/ f);}
while(gcd(a,b)!==1||gcd(c,d)!==1||gcd(e,f)!==1||e===f||b===d||Math.abs(A)<1e-9||Math.abs(B)<1e-9||Math.abs(A-B)<1e-9||!fxOk((c*e)/(d*f))||!fxOk(a/ b-c/ d)||!fxOk(A)||!fxOk(B)||!fxOk(A-B));
const F=(n,m)=>"\\frac{"+n+"}{"+m+"}";
return P("On pose "+M("A = "+F(a,b)+" - "+F(c,d)+" \\cdot "+F(e,f))+" et "+M("B = \\left("+F(a,b)+" - "+F(c,d)+"\\right) \\cdot "+F(e,f))+" (fractions acceptées).",
[["a) "+M("A"),A],["b) "+M("B"),B],["c) "+M("A - B"),A-B]],
["A : la multiplication passe avant la soustraction. B : la parenthèse d'abord (dénominateur commun).",
"Simplifie avant de multiplier quand c'est possible ; pour c), dénominateur commun."],
"a) "+M("A = "+F(a,b)+" - "+fx((c*e)/(d*f))+" = "+fx(A))+". b) "+M("B = "+fx(a/ b-c/ d)+" \\cdot "+F(e,f)+" = "+fx(B))+". c) "+M(fx(A)+" - \\left("+fx(B)+"\\right) = "+fx(A-B))+".");
},
],

puiss:[
()=>{
const e=pk([0.05,0.08,0.1,0.12,0.2]),n=ri(4,7),m=ri(9,12),[nom,H]=pk([["la hauteur d'une porte (2 m)",2],["le Jet d'eau de Genève (140 m)",140],["la tour Eiffel (330 m)",330],["le Cervin (4'478 m)",4478]]);
let k=0;while(2**k*e<=H*1000)k++;
return P("Une feuille de "+M(D(e)+" \\text{ mm}")+" d'épaisseur double d'épaisseur à chaque pliage (on imagine qu'on peut la plier autant qu'on veut).",
[["a) Nombre de couches après "+n+" pliages",2**n],["b) Épaisseur après "+m+" pliages (mm, au dixième)",2**m*e,0.1],["c) Combien de pliages pour dépasser "+nom+" ?",k]],
["Après n pliages : 2ⁿ couches, donc une épaisseur de 2ⁿ · "+T(e)+" mm.",
"c) Convertis en mm : il faut 2ⁿ · "+T(e)+" > "+nbT(H*1000)+", soit 2ⁿ > "+T(r1((H*1000)/ e))+". Essaie des puissances de 2 (2¹⁰ = 1'024)."],
"a) "+M("2^{"+n+"} = "+2**n)+". b) "+M("2^{"+m+"} \\cdot "+D(e)+" = "+nb(2**m)+" \\cdot "+D(e)+" \\approx "+D(r1(2**m*e)))+" mm. c) "+M("2^{"+(k-1)+"} \\cdot "+D(e)+" \\approx "+nb(r1(2**(k-1)*e))+" \\le "+nb(H*1000))+" mais "+M("2^{"+k+"} \\cdot "+D(e)+" \\approx "+nb(r1(2**k*e))+" > "+nb(H*1000))+" mm : "+M(k)+" pliages.");
},
()=>{
let a,b,c,p,q,r;
do{a=ri(2,9);b=ri(2,6);c=ri(2,6);p=ri(2,7);q=ri(1,5);r=ri(3,12);}while(a+2*b-3*c===0||Math.abs(a+2*b-3*c)===1||2*p+3*q-r===0||Math.abs(2*p+3*q-r)===1||a+2*b-3*c===2*p+3*q-r);
const e1=a+2*b-3*c,e2=2*p+3*q-r;
return P("On écrit chaque nombre comme une puissance d'un nombre premier : "+M("A = \\frac{2^{"+a+"} \\cdot 4^{"+b+"}}{8^{"+c+"}} = 2^m")+" et "+M("B = \\frac{9^{"+p+"} \\cdot 27^{"+q+"}}{3^{"+r+"}} = 3^n")+".",
[["a) "+M("m")+" (négatif possible)",e1],["b) "+M("n"),e2]],
["4 = 2², 8 = 2³, 9 = 3², 27 = 3³. \\((a^p)^q = a^{p·q}\\).",
"Produit : on additionne les exposants ; quotient : on soustrait."],
"a) "+M("\\frac{2^{"+a+"} \\cdot 2^{"+2*b+"}}{2^{"+3*c+"}} = 2^{"+e1+"}")+". b) "+M("\\frac{3^{"+2*p+"} \\cdot 3^{"+3*q+"}}{3^{"+r+"}} = 3^{"+e2+"}")+".");
},
],


sci:[
()=>{
const[pl,man,ex]=pk([["Mars",2.28,8],["Jupiter",7.78,8],["Saturne",1.43,9],["Uranus",2.87,9],["Neptune",4.5,9],["Mercure",5.79,7],["Vénus",1.08,8]]);
const dkm=man*10**ex,t=dkm/ 3e5;
return Object.assign(P("La planète "+pl+" est à environ "+M(D(man)+" \\cdot 10^{"+ex+"} \\text{ km}")+" du Soleil. La lumière parcourt "+M("3 \\cdot 10^5 \\text{ km}")+" par seconde.",
[["a) Cette distance en m s'écrit "+M("a \\cdot 10^n")+" : que vaut "+M("n")+" ?",ex+3],["b) Durée du trajet de la lumière du Soleil à "+pl+" (s, à l'unité)",t,1],["c) Cette durée en minutes (au dixième)",t/ 60,0.1]],
["1 km = 10³ m : multiplie par 10³, donc ajoute 3 à l'exposant.",
"Temps = distance ÷ vitesse : divise les nombres devant ("+T(man)+" ÷ 3) et soustrais les exposants ("+ex+" − 5)."],
"a) "+M(D(man)+" \\cdot 10^{"+ex+"} \\cdot 10^3 = "+D(man)+" \\cdot 10^{"+(ex+3)+"}")+" m. b) "+M("\\frac{"+D(man)+" \\cdot 10^{"+ex+"}}{3 \\cdot 10^5} \\approx "+D(r2c((man/ 3)*10**(ex-5-Math.floor(Math.log10(t)))))+" \\cdot 10^{"+Math.floor(Math.log10(t))+"} \\approx "+nb(Math.round(t)))+" s. c) "+M(nb(Math.round(t))+" \\div 60 \\approx "+D(r1(t/ 60)))+" min."),{ctx:"lumiere"});
},
()=>{
const o=pk([["atome","Un atome d'hydrogène a un diamètre d'environ",[1.06],-10,"nm",-9],["virus","Un virus de la grippe a un diamètre d'environ",[1,1.2,1.4],-7,"nm",-9],
["cellule","Une bactérie mesure environ",[2,3,4],-6,"µm",-6],["cellule","Un globule rouge a un diamètre d'environ",[7,7.5,8],-6,"µm",-6],["cellule","Un grain de pollen de bouleau mesure environ",[2,2.5],-5,"µm",-6]]);
const m=pk(o[2]),sc=(a,e)=>D(a)+" \\cdot 10^{"+e+"}",d=+(m*10**o[3]).toPrecision(12),inU=+(m*10**(o[3]-o[5])).toPrecision(12),n=1e-3/ d,e=Math.floor(Math.log10(n)+1e-9),st=e>=2?10**(e-1):1;
const W={1:"à l'unité",10:"à la dizaine",100:"à la centaine",1000:"au millier",10000:"à la dizaine de milliers",100000:"à la centaine de milliers",1000000:"au million"}[st],ar=Math.round(n/ st)*st;
return Object.assign(P(o[1]+" "+M(sc(m,o[3]))+" m.",
[["a) "+(o[0]==="cellule"?"Cette mesure":"Ce diamètre")+" en "+o[4]+" (1 "+o[4]+" = 10"+(o[5]===-9?"⁻⁹":"⁻⁶")+" m)",inU],["b) Combien de ces objets faut-il aligner pour faire 1 mm ? (arrondi "+W+")",ar,st]],
["a) Divise par "+M("10^{"+o[5]+"}")+" : on soustrait les exposants.","b) "+M("10^{-3} : ("+sc(m,o[3])+")")+"."],
"a) "+M(sc(m,o[3])+" : 10^{"+o[5]+"} = "+D(inU))+" "+o[4]+" ; b) "+M("\\frac{10^{-3}}{"+sc(m,o[3])+"} \\approx "+D(n>=1000?Math.round(n):r1(n)))+", soit environ "+M(D(ar))+"."),{ctx:o[0]});
},
()=>{
const[nm,r]=pk([["la Terre",6.37],["Mars",3.39],["Vénus",6.05],["la Lune",1.74],["Mercure",2.44]]),C=2*Math.PI*r*1000,st=r>=5?1000:100,ar=Math.round(C/ st)*st;
return Object.assign(P("Le rayon de "+nm+" vaut environ "+M(D(r)+" \\cdot 10^3")+" km.",[["a) Ce rayon en m (nombre entier)",Math.round(r*1e6)],["b) Longueur de l'équateur en km (2πr, arrondie "+(st===1000?"au millier":"à la centaine")+")",ar,st]],
["1 km = 10³ m : "+M(D(r)+" \\cdot 10^3 \\cdot 10^3")+".","b) "+M("2 \\cdot \\pi \\cdot "+D(r*1000))+"."],
"a) "+M(D(r)+" \\cdot 10^6 = "+D(Math.round(r*1e6)))+" m ; b) "+M("2\\pi \\cdot "+D(r*1000)+" \\approx "+D(Math.round(C)))+", soit environ "+M(D(ar))+" km."),{ctx:"planete"});
},
],

divcrit:[
()=>{
let a,b;do{a=ri(1,9);b=ri(0,9);}while((a+b)%9===0);
const ok45=[],ok36=[];
for(let x=0;x<=9;x++)for(let y=0;y<=9;y++){const N=1000*a+100*b+10*x+y;if(N%45===0)ok45.push(N);if(N%36===0)ok36.push(N);}
return P("On cherche les nombres de quatre chiffres "+M(a+"\\,"+b+"\\,■\\,■")+" (les deux derniers chiffres sont à trouver).",
[["a) Combien de ces nombres sont divisibles par 45 ?",ok45.length],["b) Le plus grand d'entre eux",Math.max(...ok45)],["c) Combien sont divisibles par 36 ?",ok36.length]],
["45 = 5 · 9 (5 et 9 n'ont pas de diviseur commun) : le nombre doit finir par 0 ou 5 ET la somme de ses chiffres doit être un multiple de 9.",
"36 = 4 · 9 : les deux derniers chiffres forment un multiple de 4, et la somme des chiffres est un multiple de 9. Teste les multiples de 4 de 00 à 96."],
"a) Unités 0 ou 5, puis somme des chiffres multiple de 9 : "+ok45.map(nb).join(" ; ")+", soit "+M(ok45.length)+". b) "+M(nb(Math.max(...ok45)))+". c) "+ok36.map(nb).join(" ; ")+" : "+M(ok36.length)+" nombres.");
},
],

racenc:[
()=>{
let n;do{n=ri(20,300);}while(Number.isInteger(Math.sqrt(n))||Math.abs(Math.sqrt(n)*10-Math.round(Math.sqrt(n)*10)-0.5)<0.05);
const k=Math.floor(Math.sqrt(n)),g=ri(2,4);
return P("On étudie "+M("\\sqrt{"+n+"}")+" sans calculatrice.",
[["a) Entier juste en dessous de "+M("\\sqrt{"+n+"}"),k],["b) "+M("\\sqrt{"+n+"}")+" au dixième (encadre avec les carrés de "+k+",1 ; "+k+",2…)",Math.sqrt(n),0.1],["c) Combien d'entiers "+M("m")+" vérifient "+M(k+" < \\sqrt{m} < "+(k+g))+" ?",(k+g)**2-k*k-1]],
[k+"² = "+k*k+" et "+(k+1)+"² = "+(k+1)**2+". Pour le dixième, calcule les carrés des nombres "+k+",1 ; "+k+",2 ; … jusqu'à dépasser "+n+".",
"Au dixième : compare aussi "+n+" au carré du nombre « du milieu » (…,…5) pour savoir s'il faut arrondir vers le haut. c) Élève au carré : "+M(D(k*k)+" < m < "+D((k+g)**2))+"."],
"a) "+M(k*k+" < "+n+" < "+(k+1)**2)+" : "+M(k)+". b) "+M("\\sqrt{"+n+"} \\approx "+D(r1(Math.sqrt(n))))+" ("+M(D(r1(Math.sqrt(n))-0.05)+"^2 < "+n+" < "+D(r1(Math.sqrt(n))+0.05)+"^2")+"). c) "+M(k*k+" < m < "+(k+g)**2)+" : de "+M(k*k+1)+" à "+M((k+g)**2-1)+", soit "+M((k+g)**2-k*k-1)+" entiers.");
},
],

tradexpr:[
()=>{
let x,a,b;do{x=R.nz(-6,9);a=ri(2,9);b=ri(2,9);}while(x===b||x===a||x===-a||Math.abs(x)===b);
return P("Un nombre "+M("x")+" vaut "+M(x)+".",
[["a) Le double de la somme de "+M("x")+" et "+M(a),2*(x+a)],["b) La somme du double de "+M("x")+" et de "+M(a),2*x+a],["c) Le carré de la différence entre "+M("x")+" et "+M(b),(x-b)**2],["d) La différence entre le carré de "+M("x")+" et le carré de "+M(b),x*x-b*b]],
["Le premier mot de la phrase dit la DERNIÈRE opération : « le double de la somme » = 2 · ( … + … ).",
"« Le carré de la différence » = ( … − … )² ; « la différence des carrés » = …² − …². Attention aux parenthèses autour de "+x+(x<0?" (négatif)":"")+"."],
"a) "+M("2 \\cdot ("+x+" + "+a+") = "+2*(x+a))+". b) "+M("2 \\cdot "+pr(x)+" + "+a+" = "+(2*x+a))+". c) "+M("("+x+" - "+b+")^2 = "+pr(x-b)+"^2 = "+(x-b)**2)+". d) "+M(pr(x)+"^2 - "+b+"^2 = "+x*x+" - "+b*b+" = "+(x*x-b*b))+".");
},
],

vabs:[
()=>{
let a,b,c;do{a=ri(-9,2);b=ri(a+3,12);c=ri(1,6);}while((a+b)%2!==0||a===0||b===0||c>=(b-a)/ 2-1);
const m=(a+b)/ 2,r=(b-a)/ 2;
const cnt=cntInt((x)=>Math.abs(x-m)<=r&&Math.abs(x-m)>c,-20,20);
return P("Sur la droite des nombres, "+M("A = "+a)+" et "+M("B = "+b)+".",
[["a) Distance "+M("AB"),b-a],["b) Les points de "+M("[AB]")+" sont les "+M("x")+" tels que "+M("|x - m| \\leq r")+". Que vaut "+M("m")+" ?",m],["c) Combien d'entiers "+M("x")+" vérifient à la fois "+M("|x - "+pr(m)+"| \\leq "+r)+" et "+M("|x - "+pr(m)+"| > "+c)+" ?",cnt]],
["|x − m| est la distance entre x et m. Le segment [AB] est l'ensemble des points à distance au plus (AB ÷ 2) de son milieu.",
"c) Les entiers à distance au plus "+r+" de "+m+" mais à distance strictement plus grande que "+c+" : deux morceaux, de chaque côté de "+m+"."],
"a) "+M("|"+b+" - ("+a+")| = "+(b-a))+". b) Milieu "+M("m = \\frac{"+a+" + "+b+"}{2} = "+m)+", rayon "+M("r = "+r)+". c) "+(c>=r?"Aucun entier : "+M(c+" \\geq "+r):M("x \\in ["+a+" ; "+(m-c)+"[ \\cup ]"+(m+c)+" ; "+b+"]")+" : "+M(cnt)+" entiers")+".");
},
],

domaine:[
()=>{
let a,r1,r2;do{a=ri(-4,6);r1=ri(-9,6);r2=ri(r1+1,9);}while(r1===-a||r2===-a||r2<-a||r1+r2===0||r1*r2===0);
const s=r1+r2,pp=r1*r2,inter=[r1,r2].filter((r)=>r>=-a),cnt=cntInt((x)=>x>=-a&&x!==r1&&x!==r2);
return P("On étudie "+M("f(x) = \\frac{\\sqrt{"+xm(-a)+"}}{"+poly([1,-s,pp])+"}")+".",
[["a) Plus petite valeur de "+M("x")+" permise par la racine",-a],["b) Combien de valeurs interdites par le dénominateur sont dans cette zone ?",inter.length],["c) Combien d'entiers de "+M("-10")+" à "+M("10")+" sont dans le domaine ?",cnt]],
["Racine : il faut "+M(xm(-a)+" \\ge 0")+". Dénominateur : il ne doit pas s'annuler ; factorise le trinôme (somme "+s+", produit "+pp+").",
"Une valeur interdite par le dénominateur ne compte que si elle est déjà permise par la racine. c) Compte les entiers à partir de "+-a+" jusqu'à 10, sans les valeurs interdites."],
"a) "+M(xm(-a)+" \\geq 0 \\iff x \\geq "+-a)+". b) "+M(poly([1,-s,pp])+" = ("+xm(r1)+")("+xm(r2)+")")+" : valeurs "+M(r1)+" et "+M(r2)+", dont "+M(inter.length)+" dans "+M("["+-a+" ; +\\infty[")+". c) De "+M(-a)+" à "+M(10)+" : "+M(11+a)+" entiers, moins "+M(inter.filter((r)=>r<=10).length)+" : "+M(cnt)+".");
},
],

ensembles:[
()=>{
let a,b,c,d;do{a=ri(-9,0);c=ri(a+2,5);b=ri(c+2,9);d=ri(b+1,14);}while(b-c<2);
const inA=(x)=>x>=a&&x<b,inB=(x)=>x>c&&x<=d;
const nA=cntInt(inA,-20,20),nI=cntInt((x)=>inA(x)&&inB(x),-20,20),nU=cntInt((x)=>inA(x)||inB(x),-20,20),nD=cntInt((x)=>inA(x)&&!inB(x),-20,20);
return P("On donne "+M("A = ["+a+" ; "+b+"[")+" et "+M("B = \\,]"+c+" ; "+d+"]")+".",
[["a) Nombre d'entiers de "+M("A"),nA],["b) Nombre d'entiers de "+M("A \\cap B"),nI],["c) Nombre d'entiers de "+M("A \\cup B"),nU],["d) Nombre d'entiers de "+M("A \\setminus B")+" (dans A mais pas dans B)",nD]],
["Dessine les deux intervalles sur une même droite. Crochet tourné vers l'intérieur : borne comprise ; vers l'extérieur : exclue.",
"A ∩ B = ]"+c+" ; "+b+"[ ; A ∪ B = ["+a+" ; "+d+"] ; A \\ B = ["+a+" ; "+c+"]."],
"a) De "+M(a)+" à "+M(b-1)+" : "+M(nA)+". b) "+M("A \\cap B = \\,]"+c+" ; "+b+"[")+" : de "+M(c+1)+" à "+M(b-1)+", "+M(nI)+". c) "+M("A \\cup B = ["+a+" ; "+d+"]")+" : "+M(nU)+". d) "+M("A \\setminus B = ["+a+" ; "+c+"]")+" : "+M(nD)+".");
},
],

tabval:[
()=>{
let s,c,x0;do{s=2*R.nz(-4,4);c=R.nz(-9,9);x0=R.nz(-5,5);}while(x0===s/ 2||s-x0===x0);
const f=(x)=>x*x-s*x+c;
return P("Soit "+M("f(x) = "+poly([1,-s,c]))+".",
[["a) "+M("f("+x0+")"),f(x0)],["b) Un autre nombre que "+M(x0)+" qui a la même image",s-x0],["c) Plus petite image possible (calcule un tableau de valeurs autour de "+M(s/ 2)+")",f(s/ 2)]],
["Remplace x par "+x0+" (avec des parenthèses s'il est négatif) : les puissances d'abord.",
"Le tableau de valeurs est symétrique autour de "+M("x = "+D(s/ 2))+" : "+M("f("+D(s/ 2)+" - k) = f("+D(s/ 2)+" + k)")+". La plus petite image est au centre."],
"a) "+M("f("+x0+") = "+pr(x0)+"^2"+sgD(-s)+" \\cdot "+pr(x0)+sgD(c)+" = "+f(x0))+". b) Symétrie autour de "+M(s/ 2)+" : "+M("f("+(s-x0)+") = "+f(s-x0))+". c) "+M("f("+s/ 2+") = "+f(s/ 2))+".");
},
],

monomes:[
()=>{
let a,b,c;do{a=ri(1,5);b=ri(2,6);c=ri(2,7);}while(a===b||b===c||a===c);
const v=ri(2,5),V=a*b*c,S=2*(a*b+b*c+a*c);
const cf=(k)=>(k===1?"":k);
return P("Un pavé droit a pour dimensions "+M(cf(a)+"x")+", "+M(b+"x")+" et "+M(c+"x")+" (en cm).",
[["a) Coefficient du volume écrit sous forme de monôme "+M("kx^3"),V],["b) Coefficient de l'aire totale (6 faces) écrite "+M("kx^2"),S],["c) Volume pour "+M("x = "+v)+" (cm³)",V*v**3],["d) Si "+M("x")+" double, le volume est multiplié par…",8]],
["Multiplie les coefficients entre eux et les \\(x\\) entre eux : \\(x \\cdot x \\cdot x = x^3\\).",
"Aire : trois paires de faces, "+M("2("+cf(a)+"x \\cdot "+b+"x + "+b+"x \\cdot "+c+"x + "+cf(a)+"x \\cdot "+c+"x)")+". d) "+M("(2x)^3 = 8x^3")+"."],
"a) "+M(cf(a)+"x \\cdot "+b+"x \\cdot "+c+"x = "+V+"x^3")+". b) "+M("2("+a*b+"x^2 + "+b*c+"x^2 + "+a*c+"x^2) = "+S+"x^2")+". c) "+M(V+" \\cdot "+v+"^3 = "+nb(V*v**3))+" cm³. d) "+M(V+"(2x)^3 = 8 \\cdot "+V+"x^3")+" : multiplié par 8.");
},
],

reduire:[
()=>{
let a1,b1,a2,b2,a3,b3,xi,xp,Pp;
do{a1=ri(1,4);b1=ri(1,9);a2=ri(2,5);b2=ri(1,9);a3=ri(2,6);b3=ri(1,9);xi=(b1+b3)/(a3-a1);xp=ri(3,9);Pp=(a1+a2+a3)*xp+b1+b2-b3;}
while(a3<=a1||!Number.isInteger(xi)||xi<2||xi>12||b1+b2===b3||a3*xp-b3<=0||a3*xi-b3<=0);
const A=a1+a2+a3,B=b1+b2-b3,cf=(k)=>(k===1?"":k);
return P("Un triangle a des côtés de "+M(cf(a1)+"x + "+b1)+", "+M(a2+"x + "+b2)+" et "+M(a3+"x - "+b3)+" (en cm).",
[["a) Coefficient de "+M("x")+" dans le périmètre réduit",A],["b) Terme constant du périmètre réduit",B],["c) Valeur de "+M("x")+" pour un périmètre de "+M(Pp)+" cm",xp],["d) Valeur de "+M("x")+" pour laquelle le premier et le troisième côté sont égaux",xi]],
["Additionne les trois côtés, puis regroupe les termes en x et les nombres (attention au « − "+b3+" »).",
"c) Résous "+M(A+"x "+(B<0?"- "+-B:"+ "+B)+" = "+Pp)+". d) Résous "+M(cf(a1)+"x + "+b1+" = "+a3+"x - "+b3)+"."],
"a) et b) "+M("P = "+poly([A,B]))+". c) "+M(poly([A,B])+" = "+Pp+" \\iff "+A+"x = "+(Pp-B)+" \\iff x = "+xp)+". d) "+M(cf(a1)+"x + "+b1+" = "+a3+"x - "+b3+" \\iff "+(b1+b3)+" = "+cfD(a3-a1)+"x \\iff x = "+xi)+".");
},
],

valnum:[
()=>{
const k=pk([100,150,200,250]),v1=pk([30,40,50,60]),m=pk([2,3]),v3=pk([70,80,90,100,110,120].filter((v)=>v!==v1*m&&Number.isInteger((v*v*100)/ k)));
const d=(v)=>(v*v)/ k,D3=d(v3);
return P("La distance de freinage d'une voiture (en m) vaut environ "+M("d = \\frac{v^2}{"+k+"}")+", avec "+M("v")+" en km/h.",
[["a) "+M("d")+" pour "+M("v = "+v1)+" km/h (m, au dixième)",d(v1),0.1],["b) Si la vitesse est multipliée par "+m+", la distance est multipliée par…",m*m],["c) Vitesse (km/h) pour laquelle la distance de freinage vaut "+M(D(r2c(D3)))+" m",v3]],
["Remplace v par sa valeur, calcule le carré, puis divise par "+k+".",
"b) "+M("("+m+"v)^2 = "+m*m+"v^2")+". c) "+M("v^2 = "+k+" \\cdot "+D(r2c(D3)))+" : cherche le nombre dont le carré vaut ce résultat."],
"a) "+M("\\frac{"+v1+"^2}{"+k+"} = \\frac{"+nb(v1*v1)+"}{"+k+"} "+(Number.isInteger(d(v1)*10)?"= ":"\\approx ")+D(r1(d(v1))))+" m. b) "+M("("+m+"v)^2 = "+m*m+"v^2")+" : multipliée par "+M(m*m)+". c) "+M("v^2 = "+k+" \\cdot "+D(r2c(D3))+" = "+nb(v3*v3))+", "+M("v = "+v3)+" km/h.");
},
],

morceaux:[
()=>{
let B,h0,p,Mx,tM,t1,Bud;
do{B=ri(3,6);h0=pk([1,2]);p=pk([1.5,2,2.5,3]);Mx=ri(15,30);tM=Math.ceil(h0+(Mx-B)/ p-1e-9);t1=ri(h0+2,tM-1);Bud=ri(B+4,Mx-2);}
while(tM-h0<4||Number.isInteger((Mx-B)/ p)||Number.isInteger((Bud-B)/ p)||t1<=h0);
const pr1=B+p*(t1-h0),hb=h0+Math.floor((Bud-B)/ p+1e-9);
return P("Un parking coûte "+M(B)+" CHF pour "+(h0===1?"la première heure":"les "+h0+" premières heures")+" (ou moins), puis "+M(CHF(p))+" CHF par heure supplémentaire commencée, avec un maximum de "+M(Mx)+" CHF par jour.",
[["a) Prix pour "+t1+" heures (CHF)",pr1],["b) À partir de combien d'heures paie-t-on le maximum ?",tM],["c) Avec "+Bud+" CHF, combien d'heures entières peut-on rester au plus ?",hb]],
["Pour "+M("t")+" heures ("+M("t > "+h0)+") : prix "+M("= "+B+" + "+CHF(p)+" \\cdot (t - "+h0+")")+", tant qu'il ne dépasse pas "+Mx+" CHF.",
"b) Résous "+M(B+" + "+CHF(p)+"(t - "+h0+") \\ge "+Mx)+" et prends l'entier suivant. c) "+M(B+" + "+CHF(p)+"(t - "+h0+") \\le "+Bud)+"."],
"a) "+M(B+" + "+CHF(p)+" \\cdot "+(t1-h0)+" = "+CHF(pr1))+" CHF. b) "+M("t - "+h0+" \\geq \\frac{"+(Mx-B)+"}{"+CHF(p)+"} \\approx "+D(r2c((Mx-B)/ p)))+" : dès "+M(tM)+" h. c) "+M("t - "+h0+" \\leq \\frac{"+(Bud-B)+"}{"+CHF(p)+"} \\approx "+D(r2c((Bud-B)/ p)))+" : "+M(hb)+" h.");
},
],

transf:[
()=>{
let a,h,s;do{a=pk([-2,-1,2,3]);h=R.nz(-5,5);s=ri(1,4);}while(h===s||h===-s);
const k=-a*s*s,g=(x)=>a*(x-h)**2+k;
return P("On obtient le graphe de "+M("g")+" à partir de celui de "+M("f(x) = x^2")+" : on le décale de "+M(Math.abs(h))+" vers la "+(h>0?"droite":"gauche")+", on multiplie les ordonnées par "+M(a)+", puis on le décale de "+M(Math.abs(k))+" vers le "+(k>0?"haut":"bas")+".",
[["a) Sommet de "+M("g")+" : ordonnée",k],["b) Plus grand zéro de "+M("g"),h+s],["c) "+M("g(0)"),g(0)]],
["Chaque geste se traduit dans l'expression : décalage horizontal → \\((x - h)^2\\), facteur \\(a\\) devant, décalage vertical → \\(+\\,k\\). Écris \\(g(x) = a(x - h)^2 + k\\).",
"b) "+M("g(x) = 0")+" donne "+M("(x - h)^2 = "+D(-k/ a))+" : deux solutions "+M("h \\pm "+s)+". c) Remplace "+M("x")+" par 0."],
M("g(x) = "+a+"("+xm(h)+")^2"+sgD(k))+". a) "+M(k)+". b) "+M("("+xm(h)+")^2 = "+s*s+" \\iff x = "+h+" \\pm "+s)+" : "+M(h+s)+". c) "+M(a+" \\cdot "+pr(-h)+"^2"+sgD(k)+" = "+g(0))+".");
},
],

racinv:[
()=>{
let r1,r2;do{r1=ri(2,7);r2=-ri(2,8);}while(r1===-r2);
const Pq=-r1*r2,c=-(r1+r2),x0=pk([2,3,4,5,6,8,9].filter((v)=>Pq%v!==0)),yl=[2,3,4,6,7].filter((v)=>Pq%v===0&&Pq/ v!==r1&&Pq/ v!==v),y0=yl.length?pk(yl):1;
return P("On donne "+M("f(x) = \\frac{"+Pq+"}{x}")+" et "+M("g(x) = x"+sgD(c))+".",
[["a) "+M("f("+x0+")")+" (fraction)",Pq/ x0],["b) Préimage de "+M(y0)+" par "+M("f"),Pq/ y0],["c) Plus grande abscisse d'intersection des graphes",r1],["d) Ordonnée de l'autre point d'intersection",r2+c]],
["Préimage de "+y0+" : résous "+Pq+"/x = "+y0+". Intersection : "+Pq+"/x = x"+(c<0?" − "+-c:" + "+c)+", multiplie par x (x ≠ 0).",
"x² "+(c<0?"− "+-c:"+ "+c)+"x − "+Pq+" = 0 : deux nombres de produit −"+Pq+" et de somme "+-c+". L'ordonnée se lit sur g (ou f)."],
"a) "+M(fx(Pq/ x0))+". b) "+M("x = \\frac{"+Pq+"}{"+y0+"} = "+Pq/ y0)+". c) "+M(poly([1,c,-Pq])+" = ("+xm(r1)+")("+xm(r2)+") = 0")+" : "+M("x = "+r1)+" ou "+M("x = "+r2)+". d) "+M("g("+r2+") = "+(r2+c))+".");
},
],

fracrat:[
()=>{
let a,k,x1,xs;do{a=ri(2,9);k=R.nz(-4,4);x1=R.nz(-6,6);xs=a/(1-k);}while(k===1||x1===a||x1===-a||!Number.isInteger(xs)||xs===0||xs===-a||xs===a||x1===xs);
const F=(x)=>(x-a)/ x;
return P("On étudie "+M("F(x) = \\frac{x^2 - "+a*a+"}{x^2 + "+a+"x}")+".",
[["a) Somme des valeurs interdites",-a],["b) "+M("F("+x1+")")+" (fraction)",F(x1)],["c) Solution de "+M("F(x) = "+k),xs]],
["Factorise le numérateur (différence de carrés) et le dénominateur (mise en évidence de x) ; les valeurs interdites annulent le dénominateur de DÉPART.",
"Après simplification, "+M("F(x) = \\frac{x - "+a+"}{x}")+" pour "+M("x \\ne -"+a)+". c) "+M("\\frac{x - "+a+"}{x} = "+k)+" : multiplie par \\(x\\), puis vérifie que la solution n'est pas interdite."],
M("F(x) = \\frac{(x - "+a+")(x + "+a+")}{x(x + "+a+")} = \\frac{x - "+a+"}{x}")+" ("+M("x \\neq 0")+", "+M("x \\neq -"+a)+"). a) "+M("0 + (-"+a+") = -"+a)+". b) "+M("\\frac{"+x1+" - "+a+"}{"+x1+"} = "+fx(F(x1)))+". c) "+M("x - "+a+" = "+cfD(k)+"x \\iff "+(1-k)+"x = "+a+" \\iff x = "+xs)+".");
},
],

eqparam:[
()=>{
let s,t;do{s=R.nz(-6,6);t=R.nz(-8,8);}while(Math.abs(s)<2||t===s||2*s-t===0||t===2*s-t);
const mt=t*(2*s-t);
return P("On étudie l'équation "+M("x^2 "+(s>0?"- "+2*s:"+ "+-2*s)+"x + m = 0")+".",
[["a) Valeur de "+M("m")+" pour une seule solution",s*s],["b) Plus grand entier "+M("m")+" pour lequel il y a deux solutions",s*s-1],["c) Valeur de "+M("m")+" pour que "+M(t)+" soit solution",mt],["d) L'autre solution quand "+M(t)+" est solution",2*s-t]],
["Δ = "+4*s*s+" − 4m. Une solution : Δ = 0 ; deux solutions : Δ > 0.",
"c) Remplace x par "+t+" et résous en m. d) La somme des deux solutions vaut "+2*s+" (ou factorise)."],
M("\\Delta = "+4*s*s+" - 4m")+". a) "+M("\\Delta = 0 \\iff m = "+s*s)+". b) "+M("\\Delta > 0 \\iff m < "+s*s)+" : "+M(s*s-1)+". c) "+M(pr(t)+"^2 "+(s>0?"- "+2*s:"+ "+-2*s)+" \\cdot "+pr(t)+" + m = 0 \\iff m = "+mt)+". d) "+M(2*s+" - "+pr(t)+" = "+(2*s-t))+".");
},
],

valint:[
()=>{
let r1,r2,x0;do{r1=ri(-7,3);r2=ri(r1+2,8);x0=R.nz(-6,6);}while(x0===r1||x0===r2||r1+r2===0||r1*r2===0);
const s=r1+r2,p=r1*r2,f0=1/((x0-r1)*(x0-r2));
return P("On étudie "+M("f(x) = \\frac{1}{"+poly([1,-s,p])+"}")+".",
[["a) Valeurs interdites (séparées par « ; »)",SET([r1,r2])],["b) "+M("f("+x0+")")+" (fraction)",f0],["c) Combien d'entiers "+M("x")+" vérifient "+M("f(x) < 0")+" ?",r2-r1-1]],
["Factorise le dénominateur : deux nombres de produit "+p+" et de somme "+s+".",
"c) Le numérateur 1 est positif : f(x) < 0 quand le dénominateur est négatif, c'est-à-dire strictement entre les deux valeurs interdites."],
M(poly([1,-s,p])+" = ("+xm(r1)+")("+xm(r2)+")")+". a) "+M(r1)+" et "+M(r2)+". b) "+M("\\frac{1}{("+x0+sgD(-r1)+")("+x0+sgD(-r2)+")} = "+(f0<0?"-":"")+"\\frac{1}{"+Math.abs((x0-r1)*(x0-r2))+"}")+". c) Entre "+M(r1)+" et "+M(r2)+" (exclus) : "+M(r2-r1-1)+" entiers.");
},
],

absval:[
()=>{
let p,q,e;do{p=ri(2,30);q=p+ri(6,25);e=ri(2,9);}while(q>60||p-e<1);
const d=q-p,L=d+2*e;
return P("Sur une route droite, deux bornes sont aux kilomètres "+M(p)+" et "+M(q)+". On cherche les points (kilomètre "+M("x")+") dont la somme des distances aux deux bornes vaut "+M(L)+" km : "+M("|x - "+p+"| + |x - "+q+"| = "+L)+".",
[["a) Distance entre les deux bornes (km)",d],["b) Plus petite solution "+M("x"),p-e],["c) Plus grande solution "+M("x"),q+e],["d) Combien de kilomètres entiers "+M("x")+" vérifient "+M("|x - "+p+"| + |x - "+q+"| \\leq "+L)+" ?",d+2*e+1]],
["Entre les deux bornes, la somme des distances vaut toujours "+d+" km : les solutions sont à l'extérieur.",
"À gauche de "+p+" : "+M("("+p+" - x) + ("+q+" - x) = "+L)+". À droite de "+q+" : "+M("(x - "+p+") + (x - "+q+") = "+L)+". d) Les solutions de l'inéquation vont de l'une à l'autre."],
"a) "+M(q+" - "+p+" = "+d)+". b) "+M(p+q+" - 2x = "+L+" \\iff x = "+(p-e))+". c) "+M("2x - "+(p+q)+" = "+L+" \\iff x = "+(q+e))+". d) De "+M(p-e)+" à "+M(q+e)+" : "+M(d+2*e+1)+" valeurs.");
},
],

ratden:[
()=>{
const m=pk([2,3,5,6,7]),t=ri(2,5),[p,q]=pk([[2,3],[3,7],[3,8],[4,13],[4,15],[5,23],[3,5],[5,21]]),r=p*p-q,u=ri(1,3),c=r*u;
return P("On donne "+M("A = \\frac{"+t*m+"}{\\sqrt{"+m+"}}")+" et "+M("B = \\frac{"+c+"}{"+p+" - \\sqrt{"+q+"}}")+".",
[["a) "+M("A^2"),t*t*m],["b) Dénominateur de "+M("B")+" après multiplication par le conjugué "+M(p+" + \\sqrt{"+q+"}"),r],["c) "+M("B - "+(u===1?"":u)+"\\sqrt{"+q+"}"),u*p]],
["A : multiplie le numérateur et le dénominateur par "+M("\\sqrt{"+m+"}")+". B : "+M("(a - \\sqrt{b})(a + \\sqrt{b}) = a^2 - b")+".",
"Le dénominateur de B devient "+p+"² − "+q+" = "+r+" ; simplifie ensuite la fraction."],
"a) "+M("A = \\frac{"+t*m+"\\sqrt{"+m+"}}{"+m+"} = "+t+"\\sqrt{"+m+"}")+", "+M("A^2 = "+t*t+" \\cdot "+m+" = "+t*t*m)+". b) "+M("("+p+" - \\sqrt{"+q+"})("+p+" + \\sqrt{"+q+"}) = "+p*p+" - "+q+" = "+r)+". c) "+M("B = \\frac{"+c+"("+p+" + \\sqrt{"+q+"})}{"+r+"} = "+(u===1?"":u)+"("+p+" + \\sqrt{"+q+"})")+", donc "+M(u*p)+".");
},
],

ordgr:[
()=>{
let n,Cc,e;do{n=ri(17,27);Cc=10*ri(95,160);e=ri(12,28);}while(n%10===0||e%10===0||Cc%100===0);
const n10=Math.round(n/ 10)*10,e10=Math.round(e/ 10)*10,C100=Math.round(Cc/ 100)*100,tot=Cc+n*e,pe=Math.ceil(tot/ n);
return P("Une classe de "+M(n)+" élèves part en course d'école. Le car coûte "+M(nb(Cc))+" CHF et l'entrée au musée "+M(e)+" CHF par élève.",
[["a) Estimation du prix des entrées ("+n10+" élèves à "+e10+" CHF)",n10*e10],["b) Estimation du coût total (car arrondi à la centaine)",C100+n10*e10],["c) Coût exact (CHF)",tot],["d) Participation par élève, arrondie au franc supérieur (CHF)",pe]],
["Arrondis chaque nombre à un nombre « rond » avant de calculer de tête ; puis compare l'estimation au calcul exact.",
"d) Coût exact ÷ "+n+", arrondi vers le haut pour que tout soit payé."],
"a) "+M(n10+" \\cdot "+e10+" = "+nb(n10*e10))+". b) "+M(nb(C100)+" + "+nb(n10*e10)+" = "+nb(C100+n10*e10))+". c) "+M(nb(Cc)+" + "+n+" \\cdot "+e+" = "+nb(tot))+". d) "+M(nb(tot)+" \\div "+n+" \\approx "+D(r2c(tot/ n)))+" : "+M(pe)+" CHF.");
},
]
});
ADD("rel","temperatures",
()=>{
let a,b,c,s;do{a=-ri(2,6);b=ri(1,5);c=-ri(1,7);s=a+b+c;}while(a===c||s%3===0||s>=0);
const tg=s-ri(2,5),nm=pk(["Mia","Lina","Zoé","Nora"]);
return CXP("golf",P("Au golf, on compte les coups par rapport au « par » : −2 veut dire deux coups de moins que prévu. Lors d'un tournoi, "+nm+" termine ses trois premiers tours à "+M(a)+", "+M("+"+b)+" et "+M(c)+".",
[["a) Score total des trois tours",s],["b) Écart entre son moins bon tour et son meilleur tour",b-Math.min(a,c)],["c) Score moyen par tour (fraction)",s/ 3],["d) Quel score doit-elle faire au 4e tour pour terminer à "+T(tg)+" au total ?",tg-s]],
["Additionne des relatifs : regroupe les négatifs, puis ajoute le positif.","d) Score du 4e tour = total visé − total des trois tours."],
"a) "+M(a+" + "+b+" + "+prn(c)+" = "+s)+". b) "+M(b+" - "+prn(Math.min(a,c))+" = "+(b-Math.min(a,c)))+". c) "+M("\\frac{"+s+"}{3}")+". d) "+M(tg+" - "+prn(s)+" = "+(tg-s))+"."));
},
()=>{
let a,b,c;do{a=10*ri(12,48);b=10*ri(20,90);c=10*ri(15,80);}while(b-a===0||b-a-c===0||Math.abs(b-a-c)<30||b<=a||b-a-c>400);
const s1=b-a,s2=s1-c;
return CXP("compte",P("Le compte du club de basket est à découvert : son solde vaut "+M("-"+a)+" CHF le 1er avril. Le club encaisse "+M(nb(b))+" CHF de cotisations, puis paie une facture de "+M(c)+" CHF pour des ballons.",
[["a) Solde après les cotisations (CHF)",s1],["b) Solde final (CHF, négatif si découvert)",s2],["c) Variation du solde entre le 1er avril et la fin (CHF)",s2+a],["d) Combien le club doit-il encore encaisser pour avoir un solde de 500 CHF ?",500-s2]],
["Solde = ancien solde + recettes − dépenses : attention au signe du départ.","c) Variation = solde final − solde de départ."],
"a) "+M("-"+a+" + "+nb(b)+" = "+nb(s1))+" CHF. b) "+M(nb(s1)+" - "+c+" = "+nb(s2))+" CHF. c) "+M(nb(s2)+" - (-"+a+") = "+nb(s2+a))+" CHF. d) "+M("500 - "+prn(s2)+" = "+nb(500-s2))+" CHF."));
});
ADD("reladd","randonnee",
()=>{
let a,b,c,d;do{a=ri(12,30);b=ri(4,10);c=ri(5,15);d=ri(3,9);}while(a-b+c<=a||-a+b-c+d>=-2);
const z=[0,-a,-a+b,-a+b-c,-a+b-c+d];
return CXP("plongee",P("Une plongeuse part de la surface du lac (altitude 0 m). Elle descend de "+M(a+" \\text{ m}")+", remonte de "+M(b+" \\text{ m}")+", redescend de "+M(c+" \\text{ m}")+" puis remonte de "+M(d+" \\text{ m}")+".",
[["a) Altitude la plus basse atteinte (m)",Math.min(...z)],["b) Altitude finale (m)",z[4]],["c) Total des descentes (m)",a+c],["d) De combien de mètres doit-elle encore remonter pour revenir à la surface ?",-z[4]]],
["Écris la suite des altitudes : chaque descente se soustrait, chaque remontée s'ajoute.","d) Distance entre son altitude finale et 0."],
"Altitudes : "+z.join(" ; ")+" m. a) "+M(Math.min(...z))+" m. b) "+M(z[4])+" m. c) "+M(a+" + "+c+" = "+(a+c))+" m. d) "+M("0 - "+prn(z[4])+" = "+-z[4])+" m."));
},
()=>{
let t0,u1,d1,u2,d2;do{t0=-ri(3,12);u1=ri(5,14);d1=ri(2,6);u2=ri(1,4);d2=ri(6,15);}while(t0+u1-d1+u2-d2===t0||t0+u1<=0);
const z=[t0,t0+u1,t0+u1-d1,t0+u1-d1+u2,t0+u1-d1+u2-d2];
return CXP("temperatures",P("Un matin d'hiver en montagne, il fait "+M(t0+" \\text{ °C}")+" à 7 h. La température monte de "+M(u1+" \\text{ °C}")+" jusqu'à midi, baisse de "+M(d1+" \\text{ °C}")+" avec un nuage, remonte de "+M(u2+" \\text{ °C}")+", puis baisse de "+M(d2+" \\text{ °C}")+" jusqu'à la nuit.",
[["a) Température la plus haute de la journée (°C)",Math.max(...z)],["b) Température à la nuit (°C)",z[4]],["c) Total des hausses (°C)",u1+u2],["d) Variation entre 7 h et la nuit (°C, négative si plus froid)",z[4]-t0]],
["Écris la suite des températures : chaque hausse s'ajoute, chaque baisse se soustrait.","d) Variation = température finale − température de départ."],
"Températures : "+z.join(" ; ")+" °C. a) "+M(Math.max(...z))+" °C. b) "+M(z[4])+" °C. c) "+M(u1+" + "+u2+" = "+(u1+u2))+" °C. d) "+M(prn(z[4])+" - "+prn(t0)+" = "+(z[4]-t0))+" °C."));
});
ADD("decadd","achats",
()=>{
let t;do{t=[0,0,0,0].map(()=>ri(1180,1450)/ 100);}while(new Set(t).size<4||t.some((x)=>Math.round(x*100)%10===0)===false);
const S=r2c(t[0]+t[1]+t[2]+t[3]),rec=r2c(S-ri(80,300)/ 100),mx=Math.max(...t),mn=Math.min(...t);
return CXP("relais",P("Au relais 4 × 100 m, les quatre coureurs de la classe réalisent "+t.map((x)=>M(D(x)+" \\text{ s}")).join(", ")+". Le record de l'école est de "+M(D(rec)+" \\text{ s}")+".",
[["a) Temps total de l'équipe (s)",S],["b) Écart avec le record de l'école (s)",r2c(S-rec)],["c) Avance du coureur le plus rapide sur le plus lent (s)",r2c(mx-mn)]],
["Aligne les virgules ; complète par des 0 si besoin.","b) Temps total moins record. c) Temps le plus lent moins temps le plus rapide."],
"a) "+M(t.map(D).join(" + ")+" = "+D(S))+" s. b) "+M(D(S)+" - "+D(rec)+" = "+D(r2c(S-rec)))+" s. c) "+M(D(mx)+" - "+D(mn)+" = "+D(r2c(mx-mn)))+" s."));
},
()=>{
let L,e1,e2,e3;do{L=ri(25,48)/ 2;e1=ri(300,650)/ 100;e2=ri(30,75)/ 10;e3=ri(20,60)/ 10;}while(e1+e2+e3>=L-0.5||Math.round(e1*100)%10===0);
const f=r2c(e1+e2),r=r2c(L-f),r3=r2c(r-e3);
return CXP("randonnee",P("Un sentier de randonnée mesure "+M(D(L)+" \\text{ km}")+". Le matin, un groupe parcourt deux étapes de "+M(D(e1)+" \\text{ km}")+" et "+M(D(e2)+" \\text{ km}")+".",
[["a) Distance parcourue le matin (km)",f],["b) Distance qu'il reste à parcourir (km)",r],["c) L'après-midi, le groupe fait encore "+T(e3)+" km. Distance restante pour finir le sentier (km)",r3]],
["Aligne les virgules ("+T(e2)+" = "+T(e2)+"0).","b) Longueur du sentier − distance parcourue."],
"a) "+M(D(e1)+" + "+D(e2)+" = "+D(f))+" km. b) "+M(D(L)+" - "+D(f)+" = "+D(r))+" km. c) "+M(D(r)+" - "+D(e3)+" = "+D(r3))+" km."));
});
ADD("decdiv","restaurant",
()=>{
let m,u,B,kg;do{m=pk([1.5,2.5,3.5,0.75]);u=pk([6.4,7.2,8.6,9.8,12.4]);B=pk([20,25,30,40]);kg=B/ u;}while(Math.abs(kg*10-Math.round(kg*10)-0.5)<0.02||Math.abs(r2c(m*u)*20-Math.round(r2c(m*u)*20))>1e-6);
const P0=r2c(m*u),fr=pk(["fraises","abricots","cerises","framboises"]);
return CXP("marche",P("Au marché, "+M(D(m)+" \\text{ kg}")+" de "+fr+" coûtent "+M(CHF(P0))+" CHF.",
[["a) Prix d'un kilo (CHF)",u],["b) Combien de kilos peut-on acheter avec "+B+" CHF ? (au dixième de kg)",r1(kg),0.1],["c) Combien de barquettes de 0,25 kg remplit-on avec "+T(m)+" kg ?",m/ 0.25]],
["Prix d'un kilo = prix ÷ masse : multiplie les deux par 10 (ou 100) pour diviser par un entier.","b) Budget ÷ prix d'un kilo, puis arrondis au dixième."],
"a) "+M(CHF(P0)+" \\div "+D(m)+" = "+CHF(u))+" CHF. b) "+M(B+" \\div "+CHF(u)+" \\approx "+D(r2c(kg)))+", soit environ "+M(D(r1(kg)))+" kg. c) "+M(D(m)+" \\div 0{,}25 = "+D(m/ 0.25))+" barquettes."));
},
()=>{
let v,t,d2,tt;do{v=pk([14.4,16.8,18.6,20.4,22.8]);t=pk([1.5,2.5,0.75,1.25]);d2=pk([27,33,45,51]);tt=d2/ v;}while(Math.abs(tt*100-Math.round(tt*100)-0.5)<0.02);
const d=r2c(v*t),Lp=pk([1.2,2.4,3.6]),tours=Math.floor(d/ Lp+1e-9);
return CXP("velo",P("Une cycliste parcourt "+M(D(d)+" \\text{ km}")+" en "+M(D(t)+" \\text{ h}")+", à vitesse constante.",
[["a) Sa vitesse moyenne (km/h)",v],["b) Combien d'heures lui faut-il pour "+d2+" km à cette vitesse ? (au centième)",r2c(tt),0.01],["c) Combien de tours complets d'une boucle de "+T(Lp)+" km fait-elle avec ses "+T(d)+" km ?",tours]],
["Vitesse = distance ÷ durée : multiplie les deux par 10 ou 100 pour diviser par un entier.","c) Distance ÷ longueur d'un tour, puis garde la partie entière."],
"a) "+M(D(d)+" \\div "+D(t)+" = "+D(v))+" km/h. b) "+M(d2+" \\div "+D(v)+" \\approx "+D(r2c(tt)))+" h. c) "+M(D(d)+" \\div "+D(Lp)+" \\approx "+D(r2c(d/ Lp)))+" : "+tours+" tours."));
});
ADD("carres","carrelage",
()=>{
const n=ri(5,14),k=ri(1,3);
return CXP("chorale",P("Pour la photo de fin d'année, "+M(nb(n*n))+" élèves se placent en carré plein : autant de rangées que d'élèves par rangée.",
[["a) Nombre d'élèves par rangée",n],["b) Nombre d'élèves sur le bord du carré (pourtour)",4*n-4],["c) Pour former un carré avec "+k+" élève"+(k>1?"s":"")+" de plus par rangée, combien d'élèves faudrait-il en plus ?",(n+k)**2-n*n]],
["Le nombre d'élèves est un carré : "+M("n \\cdot n = "+D(n*n))+".","b) Quatre côtés de "+n+" élèves, mais les coins sont comptés deux fois."],
"a) "+M("\\sqrt{"+nb(n*n)+"} = "+n)+". b) "+M("4 \\cdot "+n+" - 4 = "+(4*n-4))+". c) "+M((n+k)+"^2 - "+n+"^2 = "+(n+k)**2+" - "+n*n+" = "+((n+k)**2-n*n))+" élèves."));
},
()=>{
const n=ri(8,25),s=pk([4,5,6,8]),k=ri(2,4);
return CXP("verger",P("Un verger compte "+M(nb(n*n))+" pommiers plantés en carré : autant de rangées que d'arbres par rangée, "+M(s+" \\text{ m}")+" entre deux arbres voisins.",
[["a) Nombre d'arbres par rangée",n],["b) Distance entre le premier et le dernier arbre d'une rangée (m)",(n-1)*s],["c) On ajoute "+k+" arbres à chaque rangée et "+k+" rangées. Combien d'arbres plante-t-on en plus ?",(n+k)**2-n*n]],
["Le nombre d'arbres est un carré : n · n = "+nbT(n*n)+".","b) Entre "+n+" arbres alignés, il y a "+(n-1)+" intervalles."],
"a) "+M("\\sqrt{"+nb(n*n)+"} = "+n)+". b) "+M((n-1)+" \\cdot "+s+" = "+(n-1)*s)+" m. c) "+M((n+k)+"^2 - "+n+"^2 = "+nb((n+k)**2)+" - "+nb(n*n)+" = "+nb((n+k)**2-n*n))+" arbres."));
});
ADD("ordgr","course",
()=>{
let n,Cc,e;do{n=ri(17,27);Cc=10*ri(180,360);e=ri(42,78);}while(n%10===0||e%10===0||Cc%100===0||(e%10)===5);
const n10=Math.round(n/ 10)*10,e10=Math.round(e/ 10)*10,C100=Math.round(Cc/ 100)*100,tot=Cc+n*e,pe=Math.ceil(tot/ n);
return CXP("camp",P("Une classe de "+M(n)+" élèves part en camp de ski. Le chalet coûte "+M(nb(Cc))+" CHF pour la semaine et le forfait de ski "+M(e)+" CHF par élève.",
[["a) Estimation du prix des forfaits ("+n10+" élèves à "+e10+" CHF)",n10*e10],["b) Estimation du coût total (chalet arrondi à la centaine)",C100+n10*e10],["c) Coût exact (CHF)",tot],["d) Participation par élève, arrondie au franc supérieur (CHF)",pe]],
["Arrondis chaque nombre à un nombre « rond » avant de calculer de tête ; puis compare l'estimation au calcul exact.","d) Coût exact ÷ "+n+", arrondi vers le haut pour que tout soit payé."],
"a) "+M(n10+" \\cdot "+e10+" = "+nb(n10*e10))+". b) "+M(nb(C100)+" + "+nb(n10*e10)+" = "+nb(C100+n10*e10))+". c) "+M(nb(Cc)+" + "+n+" \\cdot "+e+" = "+nb(tot))+". d) "+M(nb(tot)+" \\div "+n+" \\approx "+D(r2c(tot/ n)))+" : "+M(pe)+" CHF."));
},
()=>{
let n,Cc,e;do{n=ri(31,69);Cc=10*ri(25,75);e=ri(12,38);}while(n%10===0||e%10===0||Cc%100===0||(e%10)===5||(n%10)===5);
const n10=Math.round(n/ 10)*10,e10=Math.round(e/ 10)*10,C100=Math.round(Cc/ 100)*100,tot=Cc+n*e,pe=Math.ceil(tot/ n);
return CXP("tournoi",P("Pour un tournoi de football, "+M(n)+" joueurs s'inscrivent. La location du terrain coûte "+M(nb(Cc))+" CHF et chaque joueur reçoit un maillot à "+M(e)+" CHF.",
[["a) Estimation du prix des maillots ("+n10+" maillots à "+e10+" CHF)",n10*e10],["b) Estimation du coût total (terrain arrondi à la centaine)",C100+n10*e10],["c) Coût exact (CHF)",tot],["d) Inscription par joueur, arrondie au franc supérieur (CHF)",pe]],
["Arrondis chaque nombre à un nombre « rond » avant de calculer de tête ; puis compare l'estimation au calcul exact.","d) Coût exact ÷ "+n+", arrondi vers le haut pour que tout soit payé."],
"a) "+M(n10+" \\cdot "+e10+" = "+nb(n10*e10))+". b) "+M(nb(C100)+" + "+nb(n10*e10)+" = "+nb(C100+n10*e10))+". c) "+M(nb(Cc)+" + "+n+" \\cdot "+e+" = "+nb(tot))+". d) "+M(nb(tot)+" \\div "+n+" \\approx "+D(r2c(tot/ n)))+" : "+M(pe)+" CHF."));
});
ADD("fracops","priorites",
()=>{
const fxOk=(v)=>{for(let q=1;q<=12;q++)if(Math.abs(v*q-Math.round(v*q))<1e-9)return true;return false;};
let a,b,c,d,e,f,A,B;
do{b=pk([2,3,4,5,6]);a=ri(1,b-1);d=pk([2,3,4,5,6]);c=ri(1,d+2);f=pk([2,3,4,5]);e=ri(1,f+2);A=a/ b+(c/ d)/(e/ f);B=(a/ b+c/ d)/(e/ f);}
while(gcd(a,b)!==1||gcd(c,d)!==1||gcd(e,f)!==1||e===f||c===d||b===d||Math.abs(A-B)<1e-9||!fxOk(A)||!fxOk(B)||!fxOk(A-B)||!fxOk((c*f)/(d*e))||!fxOk(a/ b+c/ d));
const F=(n,m)=>"\\frac{"+n+"}{"+m+"}";
return CXP("division",P("On pose "+M("A = "+F(a,b)+" + "+F(c,d)+" \\div "+F(e,f))+" et "+M("B = \\left("+F(a,b)+" + "+F(c,d)+"\\right) \\div "+F(e,f))+" (fractions acceptées).",
[["a) "+M("A"),A],["b) "+M("B"),B],["c) "+M("B - A"),B-A]],
["A : la division passe avant l'addition. Diviser par une fraction, c'est multiplier par son inverse.","B : la parenthèse d'abord (dénominateur commun), puis la division."],
"a) "+M(F(c,d)+" \\div "+F(e,f)+" = "+F(c,d)+" \\cdot "+F(f,e)+" = "+fx((c*f)/(d*e)))+", donc "+M("A = "+fx(A))+". b) "+M(F(a,b)+" + "+F(c,d)+" = "+fx(a/ b+c/ d))+", donc "+M("B = "+fx(B))+". c) "+M(fx(B)+" - "+(A<0?"\\left("+fx(A)+"\\right)":fx(A))+" = "+fx(B-A))+"."));
},
()=>{
let a,b,c,d,e,f,p,T;
do{b=pk([2,3,4,5,6]);a=ri(1,b-1);d=pk([2,3,4]);c=ri(1,d-1);f=pk([3,4,6]);e=ri(1,f-1);p=(a/ b)*(c/ d);T=a/ b+p+e/ f;}
while(gcd(a,b)!==1||gcd(c,d)!==1||gcd(e,f)!==1||!Number.isInteger(+(p*60).toFixed(9))||!Number.isInteger(+(T*60).toFixed(9))||T>=3);
const F=(n,m)=>"\\frac{"+n+"}{"+m+"}",nm=pk(["Lina","Noé","Mia","Tom","Zoé","Sam"]);
return CXP("temps",P("Mercredi, "+nm+" fait ses devoirs pendant "+M(F(a,b))+" h, puis joue du piano pendant "+(c===1?(d===2?"la moitié":"le "+({3:"tiers",4:"quart",5:"cinquième",6:"sixième"}[d]||M(F(c,d)))):"les "+M(F(c,d)))+" de ce temps, et enfin s'entraîne au basket pendant "+M(F(e,f))+" h.",
[["a) Durée du piano (h, fraction)",p],["b) Durée totale des trois activités (h, fraction)",T],["c) Durée totale en minutes",Math.round(T*60)]],
["« "+c+"/"+d+" de ce temps » : une multiplication de fractions.","b) Dénominateur commun pour additionner. c) 1 h = 60 min."],
"a) "+M(F(c,d)+" \\cdot "+F(a,b)+" = "+fx(p))+" h. b) "+M(F(a,b)+" + "+fx(p)+" + "+F(e,f)+" = "+fx(T))+" h. c) "+M(fx(T)+" \\cdot 60 = "+Math.round(T*60))+" min."));
});
ADD("divcrit","45-36",
()=>{
let a,b;do{a=ri(1,9);b=ri(0,9);}while((a+b)%3===0);
const L=Array.from({length:10},(_,y)=>100*a+10*b+y),d3=L.filter((N)=>N%3===0),d9=L.filter((N)=>N%9===0),d6=L.filter((N)=>N%6===0);
if(!d9.length)return OUT.divcrit[1]();
return CXP("casiers",P("Dans un vestiaire, les casiers portent des numéros de trois chiffres. Ceux d'une rangée commencent tous par "+M(a+"\\,"+b+"\\,■")+" (le chiffre des unités varie de 0 à 9).",
[["a) Combien de numéros de cette rangée sont divisibles par 3 ?",d3.length],["b) Le plus grand numéro de la rangée divisible par 9",Math.max(...d9)],["c) Combien de numéros de la rangée sont divisibles par 6 ?",d6.length]],
["Divisible par 3 : la somme des chiffres est un multiple de 3 ; par 9 : un multiple de 9.","6 = 2 · 3 : le numéro doit être pair ET divisible par 3."],
"a) Somme "+(a+b)+" + unités multiple de 3 : "+d3.join(" ; ")+", soit "+M(d3.length)+". b) "+M(Math.max(...d9))+". c) Les pairs parmi eux : "+(d6.join(" ; ")||"aucun")+", soit "+M(d6.length)+"."));
},
()=>{
let a,b;do{a=ri(1,9);b=ri(0,9);}while((a+b)%3===0);
const ok15=[],ok18=[];
for(let x=0;x<=9;x++)for(let y=0;y<=9;y++){const N=1000*a+100*x+10*b+y;if(N%15===0)ok15.push(N);if(N%18===0)ok18.push(N);}
return CXP("15-18",P("On cherche les nombres de quatre chiffres "+M(a+"\\,■\\,"+b+"\\,■")+" (le chiffre des centaines et celui des unités sont à trouver).",
[["a) Combien de ces nombres sont divisibles par 15 ?",ok15.length],["b) Le plus petit d'entre eux",Math.min(...ok15)],["c) Combien sont divisibles par 18 ?",ok18.length]],
["15 = 3 · 5 : le nombre finit par 0 ou 5 ET la somme de ses chiffres est un multiple de 3.","18 = 2 · 9 : le nombre est pair ET la somme de ses chiffres est un multiple de 9."],
"a) "+ok15.map(nb).join(" ; ")+" : "+M(ok15.length)+" nombres. b) "+M(nb(Math.min(...ok15)))+". c) "+ok18.map(nb).join(" ; ")+" : "+M(ok18.length)+" nombres."));
});
ADD("racenc","racine",
()=>{
let A;do{A=ri(30,400);}while(Number.isInteger(Math.sqrt(A))||Math.abs(Math.sqrt(A)*10-Math.round(Math.sqrt(A)*10)-0.5)<0.05||Number.isInteger(4*Math.sqrt(A)));
const k=Math.floor(Math.sqrt(A)),cl=Math.ceil(4*Math.sqrt(A));
return CXP("terrain",P("Un jardin carré a une aire de "+M(A)+" m².",
[["a) Entier juste en dessous de la longueur du côté (m)",k],["b) Longueur du côté au dixième de mètre",Math.sqrt(A),0.1],["c) Longueur de grillage pour en faire le tour, arrondie au mètre supérieur",cl]],
["Côté = racine carrée de l'aire. "+k+"² = "+k*k+" et "+(k+1)+"² = "+(k+1)**2+".","c) Quatre côtés ; on achète un nombre entier de mètres, sans en manquer."],
"a) "+M(k*k+" < "+A+" < "+(k+1)**2)+" : "+M(k)+" m. b) "+M("\\sqrt{"+A+"} \\approx "+D(r1(Math.sqrt(A))))+" m. c) "+M("4 \\cdot \\sqrt{"+A+"} \\approx "+D(r2c(4*Math.sqrt(A))))+" : "+M(cl)+" m."));
},
()=>{
let h;do{h=ri(25,300);}while(Number.isInteger(Math.sqrt(h/ 5))||Math.abs(Math.sqrt(h/ 5)*10-Math.round(Math.sqrt(h/ 5)*10)-0.5)<0.05);
const t=Math.sqrt(h/ 5),k=Math.floor(t),s=ri(3,8);
return CXP("chute",P("Sans frottement de l'air, un caillou lâché d'une hauteur de "+M("h")+" mètres met environ "+M("t = \\sqrt{\\frac{h}{5}}")+" secondes pour tomber. On le lâche du haut d'une falaise de "+M(h+" \\text{ m}")+".",
[["a) Entier juste en dessous de la durée de chute (s)",k],["b) Durée de chute au dixième de seconde",t,0.1],["c) Hauteur d'une falaise (m) d'où la chute dure exactement "+s+" s",5*s*s]],
["Calcule \\(h \\div 5\\), puis encadre sa racine entre deux entiers consécutifs.","c) "+M("t = "+s)+" : élève au carré, "+M(s+"^2 = h \\div 5")+"."],
"a) "+M("\\frac{"+h+"}{5} = "+D(h/ 5))+" et "+M(k+"^2 < "+D(h/ 5)+" < "+(k+1)+"^2")+" : "+M(k)+" s. b) "+M("t \\approx "+D(r1(t)))+" s. c) "+M("h = 5 \\cdot "+s+"^2 = "+5*s*s)+" m."));
});
ADD("tradexpr","phrases",
()=>{
let x1,x2,a,b,V;do{x1=ri(2,9);x2=-ri(2,7);a=ri(2,8);b=ri(2,5);V=b*ri(a+2,a+12);}while(x1===a||V/ b-a===x1||b*(x1+a)-x1*x1===b*(x2+a)-x2*x2);
const f=(x)=>b*(x+a)-x*x;
return CXP("programme",P("Programme de calcul : choisis un nombre, ajoute-lui "+a+", multiplie le résultat par "+b+", puis soustrais le carré du nombre choisi.",
[["a) Résultat avec le nombre "+x1,f(x1)],["b) Résultat avec le nombre "+T(x2),f(x2)],["c) Avant la soustraction (après « multiplie par "+b+" »), on lit "+V+". Quel nombre avait-on choisi ?",V/ b-a]],
["Écris l'expression : "+M(b+" \\cdot (x + "+a+") - x^2")+". Attention aux parenthèses avec un nombre négatif.","c) Remonte le programme : divise par "+b+", puis enlève "+a+"."],
"a) "+M(b+" \\cdot ("+x1+" + "+a+") - "+x1+"^2 = "+b*(x1+a)+" - "+x1*x1+" = "+f(x1))+". b) "+M(b+" \\cdot ("+x2+" + "+a+") - ("+x2+")^2 = "+b*(x2+a)+" - "+x2*x2+" = "+f(x2))+". c) "+M(V+" \\div "+b+" - "+a+" = "+(V/ b-a))+"."));
},
()=>{
let x,a;do{x=ri(3,12);a=ri(2,9);}while(x===a);
return CXP("rectangle",P("Un rectangle a une largeur de "+M("x")+" cm. Sa longueur dépasse le double de sa largeur de "+M(a)+" cm. On prend "+M("x = "+x)+".",
[["a) Longueur (cm)",2*x+a],["b) Périmètre (cm)",2*(3*x+a)],["c) Aire (cm²)",x*(2*x+a)]],
["« Dépasse le double de la largeur de "+a+" » : longueur "+M("= 2x + "+a)+".","Périmètre = 2 · (longueur + largeur) ; aire = longueur · largeur."],
"a) "+M("2 \\cdot "+x+" + "+a+" = "+(2*x+a))+" cm. b) "+M("2 \\cdot ("+(2*x+a)+" + "+x+") = "+2*(3*x+a))+" cm. c) "+M((2*x+a)+" \\cdot "+x+" = "+x*(2*x+a))+" cm²."));
});
ADD("valnum","freinage",
()=>{
const t1=pk([1.5,2.5,3.5,1.2,2.4]),m=pk([2,3]),t3=pk([2,3,4,5,6].filter((v)=>Math.abs(v-t1*m)>1e-9)),d=(t)=>5*t*t;
return CXP("chute",P("Un objet lâché sans vitesse tombe d'environ "+M("d = 5t^2")+" mètres en "+M("t")+" secondes (sans frottement de l'air).",
[["a) "+M("d")+" pour "+M("t = "+D(t1))+" s (m)",+d(t1).toFixed(6)],["b) Si la durée de chute est multipliée par "+m+", la distance est multipliée par…",m*m],["c) Durée (s) pour une chute de "+M(d(t3))+" m",t3]],
["Calcule d'abord le carré, puis multiplie par 5.","b) "+M("("+m+"t)^2 = "+m*m+"t^2")+". c) "+M("t^2 = "+D(d(t3))+" \\div 5")+" : cherche le nombre dont le carré vaut ce résultat."],
"a) "+M("5 \\cdot "+D(t1)+"^2 = 5 \\cdot "+D(+(t1*t1).toFixed(6))+" = "+D(+d(t1).toFixed(6)))+" m. b) "+M("5("+m+"t)^2 = "+m*m+" \\cdot 5t^2")+" : multipliée par "+M(m*m)+". c) "+M("t^2 = "+d(t3)+" \\div 5 = "+t3*t3)+", "+M("t = "+t3)+" s."));
},
()=>{
const c1=-ri(4,25),c2=5*ri(3,8),k=pk([5,15,25,35]),F=(c)=>+(1.8*c+32).toFixed(6);
return CXP("fahrenheit",P("Aux États-Unis, on mesure la température en degrés Fahrenheit : "+M("F = 1{,}8 \\cdot C + 32")+", où "+M("C")+" est la température en degrés Celsius.",
[["a) "+M("F")+" pour "+M("C = "+c1),F(c1)],["b) Température en °C quand le thermomètre américain indique "+M(D(F(c2)))+" °F",c2],["c) Une hausse de "+k+" °C correspond à une hausse de combien de °F ?",+(1.8*k).toFixed(6)]],
["Remplace C par sa valeur ; attention au signe.","b) Résous "+M(D(F(c2))+" = 1{,}8 \\cdot C + 32")+". c) Le 32 ne joue pas pour un écart."],
"a) "+M("1{,}8 \\cdot ("+c1+") + 32 = "+D(+(1.8*c1).toFixed(6))+" + 32 = "+D(F(c1)))+". b) "+M("C = ("+D(F(c2))+" - 32) \\div 1{,}8 = "+c2)+" °C. c) "+M("1{,}8 \\cdot "+k+" = "+D(+(1.8*k).toFixed(6)))+" °F."));
});
ADD("pctvar","velo",
()=>{
let P0,h,b;do{P0=400*ri(5,40);h=pk([10,15,20,25,30]);b=pk([10,20,25,30,40]);}while(b<=h||(1+h/ 100)*(1-b/ 100)>=1);
const P1=Math.round(P0*(1+h/ 100)),P2=Math.round((P1*(100-b))/ 100),g=r2c((P2/ P0-1)*100),back=(P0/ P2-1)*100;
return CXP("abonnes",P("Une chaîne de vidéos compte "+M(nb(P0))+" abonnés au 1er janvier. Leur nombre augmente de "+M(h+"\\,\\%")+" en janvier, puis baisse de "+M(b+"\\,\\%")+" en février.",
[["a) Nombre d'abonnés fin février",P2],["b) Variation globale (%, négatif pour une baisse)",g,0.01],["c) De quel pourcentage doit-il augmenter en mars pour revenir à "+nbT(P0)+" abonnés ? (%, au dixième)",r1(back),0.1]],
["Hausse de "+h+" % : multiplier par "+T(1+h/ 100)+". Baisse de "+b+" % : multiplier par "+T(1-b/ 100)+".","c) Le pourcentage se calcule sur le nombre de fin février."],
"a) "+M(nb(P0)+" \\cdot "+D(1+h/ 100)+" \\cdot "+D(1-b/ 100)+" = "+nb(P2))+". b) "+M(D(1+h/ 100)+" \\cdot "+D(1-b/ 100)+" = "+D(r2c((1+h/ 100)*(1-b/ 100)*100)/ 100))+", soit "+M(D(g)+"\\,\\%")+" (et non "+M((h-b)+"\\,\\%")+"). c) "+M("\\frac{"+nb(P0)+"}{"+nb(P2)+"} \\approx "+D(+(P0/ P2).toFixed(4)))+" : "+M("+"+D(r1(back))+"\\,\\%")+"."));
},
()=>{
let P0,h,b;do{P0=400*ri(4,30);h=pk([10,15,20,25,30]);b=pk([20,25,30,40]);}while(b<=h||(1+h/ 100)*(1-b/ 100)>=1);
const P1=Math.round(P0*(1+h/ 100)),P2=Math.round((P1*(100-b))/ 100),g=r2c((P2/ P0-1)*100),back=(P0/ P2-1)*100;
return CXP("recolte",P("Un verger a produit "+M(nb(P0)+" \\text{ kg}")+" de pommes. L'année suivante, la récolte augmente de "+M(h+"\\,\\%")+" ; l'année d'après, la grêle la fait baisser de "+M(b+"\\,\\%")+".",
[["a) Récolte de la troisième année (kg)",P2],["b) Variation globale sur les deux années (%, négatif pour une baisse)",g,0.01],["c) De quel pourcentage la récolte doit-elle augmenter ensuite pour revenir à "+nbT(P0)+" kg ? (%, au dixième)",r1(back),0.1]],
["Les pourcentages successifs se multiplient : on ne les additionne pas.","c) Le pourcentage se calcule sur la dernière récolte."],
"a) "+M(nb(P0)+" \\cdot "+D(1+h/ 100)+" = "+nb(P1))+" kg, puis "+M(nb(P1)+" \\cdot "+D(1-b/ 100)+" = "+nb(P2))+" kg. b) "+M("\\frac{"+nb(P2)+"}{"+nb(P0)+"} = "+D(+(P2/ P0).toFixed(4)))+", soit "+M(D(g)+"\\,\\%")+". c) "+M("\\frac{"+nb(P0)+"}{"+nb(P2)+"} \\approx "+D(+(P0/ P2).toFixed(4)))+" : "+M("+"+D(r1(back))+"\\,\\%")+"."));
});
ADD("affine","taxi",
()=>{
let p,f,d1,d2,B,hmax;do{p=pk([4.5,5.5,6,7.5,8]);f=pk([10,12,15,18]);d1=ri(1,3);d2=d1+ri(2,5);B=10*ri(6,12);hmax=(B-f)/ p;}while(Number.isInteger(+hmax.toFixed(9))||hmax<d2);
const c1=r2c(f+p*d1),c2=r2c(f+p*d2);
return CXP("velo",P("Une location de vélos électriques facture un forfait fixe plus un prix par heure. Une location de "+M(d1)+" h a coûté "+M(CHF(c1))+" CHF, une location de "+M(d2)+" h "+M(CHF(c2))+" CHF.",
[["a) Prix par heure (CHF)",p],["b) Forfait (CHF)",f],["c) Nombre maximal d'heures entières avec "+B+" CHF",Math.floor(hmax)]],
["La différence de prix correspond à la différence d'heures.","c) Résous "+M("\\text{forfait} + (\\text{prix par heure}) \\cdot x \\le "+D(B))+", puis prends l'entier inférieur."],
"a) "+M("\\frac{"+CHF(c2)+" - "+CHF(c1)+"}{"+(d2-d1)+"} = "+D(p))+" CHF/h. b) "+M(CHF(c1)+" - "+d1+" \\cdot "+D(p)+" = "+D(f))+" CHF. c) "+M(D(f)+" + "+D(p)+"x \\leq "+B+" \\iff x \\leq "+(Number.isInteger(Math.round(hmax*1e6)/ 1e3)?D(Math.round(hmax*1e3)/ 1e3):"\\frac{"+D(B-f)+"}{"+D(p)+"} \\approx "+D(r2c(hmax))))+" : "+M(Math.floor(hmax))+" h."));
},
()=>{
const p=pk([85,95,110,120]),f=pk([40,50,65,80]),[d1,d2]=pk([[1,2.5],[1.5,3],[2,3.5],[1,3]]),t3=pk([0.5,4,4.5,5].filter((t)=>t!==d1&&t!==d2));
const c1=f+p*d1,c2=f+p*d2;
return CXP("plombier",P("Un plombier facture un déplacement fixe plus un tarif horaire. Une intervention de "+M(D(d1))+" h a coûté "+M(CHF(c1))+" CHF, une intervention de "+M(D(d2))+" h "+M(CHF(c2))+" CHF.",
[["a) Tarif horaire (CHF)",p],["b) Prix du déplacement (CHF)",f],["c) Prix d'une intervention de "+T(t3)+" h (CHF)",f+p*t3]],
["La différence de prix correspond à la différence de durée.","b) Prix − durée · tarif horaire."],
"a) "+M("\\frac{"+CHF(c2)+" - "+CHF(c1)+"}{"+D(d2-d1)+"} = "+p)+" CHF/h. b) "+M(CHF(c1)+" - "+D(d1)+" \\cdot "+p+" = "+f)+" CHF. c) "+M(f+" + "+p+" \\cdot "+D(t3)+" = "+CHF(f+p*t3))+" CHF."));
});
ADD("pyth",["echelle","parc"],
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=pk([2,3,4,5]),sw=R.rand()<0.5,L=k*r,d=k*(sw?p:q),h=k*(sw?q:p);
if(L>100)return OUT.pyth[2]();
return CXP("cerfvolant",P("Lina tient la ficelle tendue de son cerf-volant à 1,2 m du sol. La ficelle mesure "+M(L)+" m, et le cerf-volant est à la verticale d'un arbre situé à "+M(d)+" m d'elle (distance horizontale).",
[["a) Hauteur du cerf-volant au-dessus de sa main (m)",h],["b) Hauteur du cerf-volant au-dessus du sol (m)",+(h+1.2).toFixed(6)],["c) Aire du triangle formé par la ficelle, l'horizontale et la verticale (m²)",(d*h)/ 2]],
["La ficelle est l'hypoténuse d'un triangle rectangle : hauteur² = "+L+"² − "+d+"².","b) Ajoute la hauteur de la main. c) Triangle rectangle : côté · côté ÷ 2."],
"a) "+M("\\sqrt{"+L+"^2 - "+d+"^2} = \\sqrt{"+nb(L*L-d*d)+"} = "+h)+" m. b) "+M(h+" + 1{,}2 = "+D(+(h+1.2).toFixed(6)))+" m. c) "+M(d+" \\cdot "+h+" \\div 2 = "+D((d*h)/ 2))+" m²."));
});
ADD("simil",["photo","maquette"],
()=>{
const d1=pk([24,26,28,30,32]),k=pk([1.25,1.5]),d2=d1*k,Pp=pk([12,14,16,18]),g=pk([80,100,120]);
return CXP("pizza",P("Une pizzeria fixe des prix proportionnels à l'aire des pizzas. La petite pizza a un diamètre de "+M(d1)+" cm et coûte "+M(CHF(Pp))+" CHF ; la grande a un diamètre de "+M(D(d2))+" cm.",
[["a) Rapport de similitude (grande ÷ petite)",k],["b) Prix de la grande pizza (CHF, au centime)",r2c(Pp*k*k),0.01],["c) La petite est garnie de "+g+" g de fromage. Masse de fromage sur la grande, à la même épaisseur (g)",+(g*k*k).toFixed(6)]],
["Rapport = diamètre de la grande ÷ diamètre de la petite.","Les aires (donc le prix et le fromage) sont multipliées par le CARRÉ du rapport."],
"a) "+M(D(d2)+" \\div "+d1+" = "+D(k))+". b) "+M(CHF(Pp)+" \\cdot "+D(k)+"^2 = "+CHF(Pp)+" \\cdot "+D(k*k)+eqa(Pp*k*k,r2c(Pp*k*k))+CHF(r2c(Pp*k*k)))+" CHF. c) "+M(g+" \\cdot "+D(k*k)+" = "+D(+(g*k*k).toFixed(6)))+" g."));
});
ADD("monomes","pave",
()=>{
const a=ri(2,6),v=ri(2,5),m=pk([2,3]);
return CXP("cube",P("Un cube a des arêtes de "+M(a+"x")+" cm.",
[["a) Coefficient du volume écrit sous forme de monôme "+M("kx^3"),a**3],["b) Coefficient de l'aire totale (6 faces) écrite "+M("kx^2"),6*a*a],["c) Volume pour "+M("x = "+v)+" (cm³)",a**3*v**3],["d) Si "+M("x")+" est multiplié par "+m+", l'aire totale est multipliée par…",m*m]],
[M("("+a+"x)^3 = "+a+"^3 \\cdot x^3")+" : le coefficient aussi est élevé au cube.","Une face : "+M("("+a+"x)^2")+" ; six faces. d) "+M("("+m+"x)^2 = "+m*m+"x^2")+"."],
"a) "+M("("+a+"x)^3 = "+a**3+"x^3")+". b) "+M("6 \\cdot ("+a+"x)^2 = 6 \\cdot "+a*a+"x^2 = "+6*a*a+"x^2")+". c) "+M(a**3+" \\cdot "+v+"^3 = "+nb(a**3*v**3))+" cm³. d) "+M("("+m+"x)^2 = "+m*m+"x^2")+" : multipliée par "+m*m+"."));
},
()=>{
let a,b,c;do{a=ri(2,6);b=ri(3,9);c=ri(2,5);}while(a===b);
const v=ri(2,6);
return CXP("terrain",P("Un terrain de sport est formé d'un rectangle de "+M(a+"x")+" m sur "+M(b+"x")+" m, accolé à un carré de "+M(c+"x")+" m de côté.",
[["a) Coefficient de l'aire du rectangle écrite "+M("kx^2"),a*b],["b) Coefficient de l'aire totale du terrain écrite "+M("kx^2"),a*b+c*c],["c) Aire totale pour "+M("x = "+v)+" (m²)",(a*b+c*c)*v*v],["d) Si "+M("x")+" est multiplié par 3, l'aire totale est multipliée par…",9]],
["Multiplie les coefficients entre eux et les \\(x\\) entre eux : \\(x \\cdot x = x^2\\).","b) Additionne deux monômes semblables (en \\(x^2\\))."],
"a) "+M(a+"x \\cdot "+b+"x = "+a*b+"x^2")+". b) "+M(a*b+"x^2 + ("+c+"x)^2 = "+a*b+"x^2 + "+c*c+"x^2 = "+(a*b+c*c)+"x^2")+". c) "+M((a*b+c*c)+" \\cdot "+v+"^2 = "+nb((a*b+c*c)*v*v))+" m². d) "+M("(3x)^2 = 9x^2")+" : multipliée par 9."));
});
ADD("reduire","triangle",
()=>{
let a1,b1,a2,b2,xi,xp;do{a1=ri(1,4);b1=ri(1,9);a2=ri(2,6);b2=ri(1,9);xi=(b1+b2)/(a2-a1);xp=ri(3,9);}while(a2<=a1||!Number.isInteger(xi)||xi<2||xi>12||b1===b2||a2*xp-b2<=0||xp===xi);
const A=2*(a1+a2),B=2*(b1-b2),Pp=A*xp+B,cf=(k)=>(k===1?"":k);
return CXP("rectangle",P("Un rectangle a des côtés de "+M(cf(a1)+"x + "+b1)+" et "+M(a2+"x - "+b2)+" (en cm).",
[["a) Coefficient de "+M("x")+" dans le périmètre réduit",A],["b) Terme constant du périmètre réduit",B],["c) Valeur de "+M("x")+" pour un périmètre de "+M(Pp)+" cm",xp],["d) Valeur de "+M("x")+" pour laquelle ce rectangle est un carré",xi]],
["Périmètre = 2 · (longueur + largeur) : réduis la parenthèse, puis distribue le 2.","d) Un carré : les deux côtés sont égaux. Résous "+M(cf(a1)+"x + "+b1+" = "+a2+"x - "+b2)+"."],
"a) et b) "+M("P = 2("+(a1+a2)+"x "+(b1-b2<0?"- "+(b2-b1):"+ "+(b1-b2))+") = "+poly([A,B]))+" ; coefficient de "+M("x")+" : "+M(A)+", terme constant : "+M(B)+". c) "+M(poly([A,B])+" = "+Pp+" \\iff "+A+"x = "+(Pp-B)+" \\iff x = "+xp)+". d) "+M(cf(a1)+"x + "+b1+" = "+a2+"x - "+b2+" \\iff "+(b1+b2)+" = "+cfD(a2-a1)+"x \\iff x = "+xi)+"."));
},
()=>{
let a1,b1,a2,b2,a3,b3,xi,xp;do{a1=ri(2,5);b1=10*ri(1,9);a2=ri(2,6);b2=10*ri(1,9);a3=ri(3,8);b3=10*ri(1,9);xi=(b1+b3)/(a3-a1);xp=10*ri(5,20);}while(a3<=a1||!Number.isInteger(xi)||xi<20||xi>200||b1+b2===b3||a3*xp-b3<=0||xp===xi);
const A=a1+a2+a3,B=b1+b2-b3,Pp=A*xp+B;
return CXP("orientation",P("Une course d'orientation compte trois étapes de "+M(a1+"x + "+b1)+" m, "+M(a2+"x + "+b2)+" m et "+M(a3+"x - "+b3)+" m.",
[["a) Coefficient de "+M("x")+" dans la longueur totale réduite",A],["b) Terme constant de la longueur totale réduite",B],["c) Valeur de "+M("x")+" pour une longueur totale de "+M(nb(Pp))+" m",xp],["d) Valeur de "+M("x")+" pour laquelle la première et la troisième étape ont la même longueur",xi]],
["Additionne les trois étapes, puis regroupe les termes en x et les nombres (attention au « − "+b3+" »).","c) Résous "+M(A+"x "+(B<0?"- "+-B:"+ "+B)+" = "+nb(Pp))+"."],
"a) et b) Longueur totale : "+M(poly([A,B]))+" ; coefficient de "+M("x")+" : "+M(A)+", terme constant : "+M(B)+". c) "+M(poly([A,B])+" = "+nb(Pp)+" \\iff "+A+"x = "+nb(Pp-B)+" \\iff x = "+xp)+". d) "+M(a1+"x + "+b1+" = "+a3+"x - "+b3+" \\iff "+(b1+b3)+" = "+cfD(a3-a1)+"x \\iff x = "+xi)+"."));
});
ADD("eq2",["rectangle","carre"],
()=>{
const n=ri(6,16),Mm=(n*(n-1))/ 2,sp=pk(["volleyball","basket","handball","football","water-polo"]);
return CXP("tournoi",P("Dans un tournoi de "+sp+", chaque équipe rencontre une seule fois chacune des autres. En tout, "+M(Mm)+" matchs ont été joués.",
[["a) Nombre d'équipes",n],["b) Nombre de matchs si chaque rencontre se jouait en aller et retour",n*(n-1)],["c) Nombre de matchs (une rencontre par paire) si une équipe de plus s'était inscrite",(n*(n+1))/ 2]],
["Avec "+M("x")+" équipes, chacune joue "+M("x - 1")+" matchs, mais chaque match est alors compté deux fois : "+M("x(x - 1) \\div 2 = "+Mm)+".",
M("x^2 - x - "+2*Mm+" = 0")+" : cherche deux nombres de produit −"+2*Mm+" et de somme −1 (ou utilise Δ). Un nombre d'équipes est positif."],
M("\\frac{x(x - 1)}{2} = "+Mm+" \\iff x^2 - x - "+2*Mm+" = 0 \\iff (x - "+n+")(x + "+(n-1)+") = 0")+". a) "+M(n)+" équipes ("+M(-(n-1))+" est impossible). b) "+M(n+" \\cdot "+(n-1)+" = "+n*(n-1))+" matchs. c) "+M("\\frac{"+(n+1)+" \\cdot "+n+"}{2} = "+(n*(n+1))/ 2)+" matchs."));
});
ADD("eq2fact",["chute","lancer"],
()=>{
let s,a,x;do{s=10*ri(10,18);a=ri(10,25);x=s-2*a;}while(x<60||a%10===0);
const N=s*s,lab=pk(["la table du salon","la table de la terrasse","la table de la cuisine"]);
return CXP("nappe",P("Une nappe carrée de "+M(nb(N))+" cm² recouvre "+lab+", carrée elle aussi, et dépasse de "+M(a)+" cm de chaque côté. On note "+M("x")+" le côté de la table (cm) : "+M("(x + "+2*a+")^2 = "+nb(N))+".",
[["a) Côté de la table (cm)",x],["b) Aire de la partie de la nappe qui dépasse (cm²)",N-x*x],["c) L'équation a une autre solution, négative : laquelle ?",-s-2*a]],
["Ramène tout d'un côté : "+M("(x + "+2*a+")^2 - "+nb(N)+" = 0")+", puis reconnais une différence de deux carrés ("+M(nb(N)+" = "+s+"^2")+").",
"\\(A^2 - B^2 = (A - B)(A + B)\\) ; produit nul : chaque facteur peut valoir 0. Un côté est positif."],
M("(x + "+2*a+")^2 - "+s+"^2 = (x + "+2*a+" - "+s+")(x + "+2*a+" + "+s+") = (x - "+x+")(x + "+(s+2*a)+") = 0")+". a) "+M(x)+" cm. b) "+M(nb(N)+" - "+x+"^2 = "+nb(N-x*x))+" cm². c) "+M(-s-2*a)+"."));
});
ADD("idrem",["nombre","carre"],
()=>{
const m=10*ri(3,9),d=ri(2,4),u=m+d,v=m-d;
return CXP("calcmental",P("Sans calculatrice, on calcule des carrés et un produit grâce aux identités remarquables, en écrivant "+M(u+" = "+m+" + "+d)+" et "+M(v+" = "+m+" - "+d)+".",
[["a) "+M(u+"^2"),u*u],["b) "+M(v+"^2"),v*v],["c) "+M(u+" \\cdot "+v),u*v],["d) "+M(u+"^2 - "+v+"^2"),4*m*d]],
[M("(a + b)^2 = a^2 + 2ab + b^2")+" et "+M("(a - b)^2 = a^2 - 2ab + b^2")+", avec "+M("a = "+m)+" et "+M("b = "+d)+".",M("(a + b)(a - b) = a^2 - b^2")+". Pour d) : différence de deux carrés, ou soustrais a) et b)."],
"a) "+M("("+m+" + "+d+")^2 = "+nb(m*m)+" + "+2*m*d+" + "+d*d+" = "+nb(u*u))+". b) "+M("("+m+" - "+d+")^2 = "+nb(m*m)+" - "+2*m*d+" + "+d*d+" = "+nb(v*v))+". c) "+M("("+m+" + "+d+")("+m+" - "+d+") = "+nb(m*m)+" - "+d*d+" = "+nb(u*v))+". d) "+M("4 \\cdot "+m+" \\cdot "+d+" = "+4*m*d)+"."));
});
ADD("sys2",["billets","rectangle"],
()=>{
let n,g,p,x,S,g2,p2;do{n=pk([20,24,25,30,40]);[g,p]=pk([[4,1],[3,1],[5,2],[3,2]]);[g2,p2]=pk([[2,1],[4,2],[5,1],[3,1]]);x=ri(Math.ceil(n/ 2),n-2);S=g*x-p*(n-x);}while(S<=0||(g2===g&&p2===p)||g2*x-p2*(n-x)<=0);
const nm=pk(["Noé","Lina","Elias","Maëlle","Liam"]);
return CXP("qcm",P("Un QCM compte "+M(n)+" questions et "+nm+" a répondu à toutes. Une réponse juste rapporte "+M(g)+" points, une réponse fausse en enlève "+M(p)+". "+nm+" obtient "+M(S)+" points.",
[["a) Nombre de réponses justes",x],["b) Nombre de réponses fausses",n-x],["c) Score avec le barème +"+g2+" / −"+p2,g2*x-p2*(n-x)]],
["Deux inconnues : j (justes) et f (fausses). Une équation pour le nombre de questions, une pour le score.",
"j + f = "+n+" et "+g+"j − "+p+"f = "+S+". Substitution : f = "+n+" − j."],
M("j + f = "+n)+", "+M(g+"j - "+p+"f = "+S)+" : "+M(g+"j - "+p+"("+n+" - j) = "+S+" \\iff "+(g+p)+"j = "+(S+p*n))+". a) "+M("j = "+x)+". b) "+M("f = "+(n-x))+". c) "+M(g2+" \\cdot "+x+" - "+p2+" \\cdot "+(n-x)+" = "+(g2*x-p2*(n-x)))+" points."));
});
ADD("angles",["polygone","inscrits"],
()=>{
let n,k;do{n=pk([8,10,12,15,18,20,24,30,36]);k=ri(2,Math.floor((n-1)/ 2));}while((180*k)%n!==0||(360*k)/ n>=170);
const c=(360*k)/ n,i=c/ 2;
return CXP("granderoue",P("Une grande roue porte "+M(n)+" nacelles régulièrement réparties sur un cercle de centre "+M("O")+". Entre les nacelles "+M("A")+" et "+M("B")+", il y a "+M(k)+" intervalles ("+(k-1===1?"une nacelle":k-1+" nacelles")+" entre elles). Une nacelle "+M("C")+" est sur le grand arc "+M("AB")+".",
[["a) "+M("\\widehat{AOB}")+" (°)",c],["b) "+M("\\widehat{ACB}")+" (°)",i],["c) "+M("\\widehat{OAB}")+" (°)",90-i]],
["Les "+n+" nacelles partagent le tour complet (360°) en "+n+" angles au centre égaux.",
"b) Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc. c) Le triangle AOB est isocèle en O (OA = OB = rayon)."],
"a) "+M(k+" \\cdot \\frac{360°}{"+n+"} = "+c+"°")+". b) "+M("\\frac{"+c+"°}{2} = "+i+"°")+". c) "+M("\\frac{180° - "+c+"°}{2} = "+(90-i)+"°")+"."));
});
ADD("angtri","polygone",
()=>{
let a,c;do{a=2*ri(30,60);c=2*ri(20,50);}while(a===c||a+c>220||a+c<120);
const b=(360-a-c)/ 2;
return Object.assign(CXP("cerfvolant",P("L'armature d'un cerf-volant forme un quadrilatère "+M("ABCD")+" avec "+M("AB = AD")+" et "+M("CB = CD")+". On mesure "+M("\\widehat{DAB} = "+a+"°")+" et "+M("\\widehat{BCD} = "+c+"°")+".",
[["a) "+M("\\widehat{ABC}")+" (°)",b],["b) "+M("\\widehat{BAC}")+" (°)",a/ 2],["c) "+M("\\widehat{ABD}")+" (°)",90-a/ 2]],
["Somme des angles d'un quadrilatère : 360°. La diagonale (AC) est un axe de symétrie : les angles en B et en D sont égaux, et (AC) partage les angles en A et en C en deux.",
"c) Le triangle ABD est isocèle en A (AB = AD) : ses angles à la base sont égaux."],
"a) "+M("\\frac{360° - "+a+"° - "+c+"°}{2} = "+b+"°")+". b) "+M("\\frac{"+a+"°}{2} = "+a/ 2+"°")+". c) "+M("\\frac{180° - "+a+"°}{2} = "+(90-a/ 2)+"°")+".")),{co:[9,12]});
});
if(PROBX.angtri)PROBX.angtri=PROBX.angtri.map((f)=>TAGX(f,"bissectrice"));
ADD("volcone",["cornet","boule"],
()=>{
let d,h,c,V;do{d=pk([3,4,5,6]);h=pk([1.2,1.5,1.8,2,2.4]);c=pk([6,8,10]);V=(Math.PI*(d/ 2)**2*h)/ 3;}while(V/ c-Math.floor(V/ c)<0.1||V<c);
const e=pk([5,10]),mat=pk([["sable","Sur un chantier"],["gravier","Sur un chantier"],["compost","Dans un jardin communautaire"]]);
return CXP("tas",P(mat[1]+", un tas de "+mat[0]+" a la forme d'un cône de "+M(d+" \\text{ m}")+" de diamètre et de "+M(D(h)+" \\text{ m}")+" de haut.",
[["a) Volume du tas (m³, au dixième)",V,0.1],["b) Nombre minimal de chargements d'une remorque de "+c+" m³ pour tout transporter",Math.ceil(V/ c)],["c) On l'étale en une couche de "+e+" cm d'épaisseur : aire couverte (m², à l'unité)",V/(e/ 100),1]],
["Cône : \\(\\pi r^2 h \\div 3\\), avec "+M("r = "+D(d/ 2))+" m (la moitié du diamètre).","b) Divise par "+c+" et arrondis vers le HAUT. c) La couche est un pavé : aire = volume ÷ épaisseur (en m : "+T(e/ 100)+" m)."],
"a) "+M("\\frac{\\pi \\cdot "+D(d/ 2)+"^2 \\cdot "+D(h)+"}{3} \\approx "+D(r1(V)))+" m³. b) "+M(D(r1(V))+" \\div "+c+" \\approx "+D(r2c(V/ c)))+" : "+M(Math.ceil(V/ c))+" chargements. c) "+M("V \\div "+D(e/ 100)+" \\approx "+Math.round(V/(e/ 100)))+" m²."));
});
ADD("formule",["imc","energie"],
()=>{
const tie=(v,st)=>Math.abs(v/ st-Math.floor(v/ st)-0.5)<0.05;
let h,Dk,k,pt;do{pt=pk([["d'un phare",2,6],["d'une tour d'observation",2,9],["d'une falaise",5,15]]);h=10*ri(pt[1],pt[2]);Dk=5*ri(6,16);k=pk([2,3]);}while(tie(3.57*Math.sqrt(h),0.1)||tie((Dk/ 3.57)**2,1));
const d=3.57*Math.sqrt(h),hh=(Dk/ 3.57)**2;
return CXP("horizon",P("Par temps clair, on voit jusqu'à l'horizon à une distance "+M("d = 3{,}57\\sqrt{h}")+" ("+M("d")+" en km, "+M("h")+" : hauteur des yeux en m, au-dessus de la mer).",
[["a) Distance de l'horizon depuis le sommet "+pt[0]+" de "+h+" m (km, au dixième)",d,0.1],["b) Hauteur nécessaire pour voir à "+Dk+" km (m, à l'unité)",hh,1],["c) Par combien faut-il multiplier la hauteur pour voir "+(k===2?"deux":"trois")+" fois plus loin ?",k*k]],
["b) Isole "+M("\\sqrt{h}")+" (divise par 3,57), puis élève au carré.","c) Si "+M("h")+" est multipliée par "+M("m")+", "+M("d")+" est multipliée par "+M("\\sqrt{m}")+" : il faut "+M("\\sqrt{m} = "+k)+"."],
"a) "+M("3{,}57\\sqrt{"+h+"} \\approx "+D(r1(d)))+" km. b) "+M("\\sqrt{h} = \\frac{"+Dk+"}{3{,}57}")+", "+M("h = \\left(\\frac{"+Dk+"}{3{,}57}\\right)^2 \\approx "+nb(Math.round(hh)))+" m. c) "+M(k+"^2 = "+k*k)+"."));
});
ADD("proba",["urne","des"],
()=>{
const c=pk([3,4,5]),n=pk([2,3]),nm=pk(["Mia","Tom","Inès","Hugo"]),w=n===2?"deux":"trois";
const all=1/ c**n,one=(n*(c-1)**(n-1))/ c**n,some=1-((c-1)/ c)**n;
return CXP("qcm",P(nm+" n'a pas révisé et répond au hasard aux "+w+" questions d'un QCM ; chaque question propose "+c+" réponses, dont une seule est juste. (fractions acceptées)",
[["a) P(les "+w+" réponses sont justes)",all],["b) P(exactement une réponse juste)",one],["c) P(au moins une réponse juste)",some]],
["Arbre à "+n+" étages : à chaque question, "+M("P(\\text{juste}) = \\frac{1}{"+c+"}")+" et "+M("P(\\text{fausse}) = \\frac{"+(c-1)+"}{"+c+"}")+" ; on multiplie le long d'un chemin.",
"b) Une seule juste : "+n+" chemins (la juste peut être à n'importe quelle question). c) Contraire de « toutes fausses »."],
"a) "+M("\\left(\\frac{1}{"+c+"}\\right)^"+n+" = "+frac(1,c**n))+". b) "+M(n+" \\cdot \\frac{1}{"+c+"} \\cdot \\left(\\frac{"+(c-1)+"}{"+c+"}\\right)^{"+(n-1)+"} = "+frac(n*(c-1)**(n-1),c**n))+". c) "+M("1 - \\left(\\frac{"+(c-1)+"}{"+c+"}\\right)^"+n+" = "+frac(c**n-(c-1)**n,c**n))+"."));
});
ADD("volmanq",["conserve","verre"],
()=>{
let d,V,q,H;do{d=pk([3,3.6,4.2,4.6,5.5]);V=pk([6,8,10,12,15,20]);q=pk([12,15,20,25]);H=(100*V)/(Math.PI*(d/ 2)**2);}while(H<60||H>120);
const A=Math.PI*(d/ 2)**2,t=(1000*V)/ q/ 60;
return CXP("piscine",P("Une piscine ronde hors-sol a un fond de "+M(D(d)+" \\text{ m}")+" de diamètre. On y verse "+M(V+" \\text{ m}^3")+" d'eau avec un tuyau d'arrosage qui débite "+M(q)+" litres par minute.",
[["a) Aire du fond (m², au centième)",A,0.01],["b) Hauteur de l'eau (cm, à l'unité)",H,1],["c) Durée du remplissage (h, au dixième)",r1(t),0.1]],
["Aire du disque : "+M("\\pi r^2")+", avec "+M("r = "+D(d/ 2))+" m. Volume d'un cylindre = aire du fond · hauteur.",
"b) Isole la hauteur (en m), puis convertis en cm. c) 1 m³ = 1'000 L ; durée en minutes, puis en heures."],
"a) "+M("\\pi \\cdot "+D(d/ 2)+"^2 \\approx "+D(r2c(A)))+" m². b) "+M("h = \\frac{"+V+"}{\\pi \\cdot "+D(d/ 2)+"^2} \\approx "+D(+(H/ 100).toFixed(3)))+" m, soit environ "+M(Math.round(H))+" cm. c) "+M(nb(1000*V)+" \\div "+q+" \\approx "+nb(Math.round((1000*V)/ q)))+" min "+M("\\approx "+D(r1(t)))+" h."));
});
ADD("cercthales",["tangentes","demicercle"],
()=>{
const L=[];for(let dd=8;dd<=26;dd++)for(let x=1;2*x<dd;x++){const s=Math.sqrt(x*(dd-x));if(Number.isInteger(s)&&s>=3)L.push([dd,x,s]);}
const[d,x,h]=pk(L),AC=Math.sqrt(x*d),BC=Math.sqrt((d-x)*d);
return CXP("tunnel",P("Un tunnel a une voûte en demi-cercle ; au sol, elle s'appuie sur le diamètre "+M("[AB]")+" de "+M(d)+" m. Un point "+M("C")+" de la voûte est à la verticale du point "+M("H")+" du sol, avec "+M("AH = "+x)+" m.",
[["a) Hauteur "+M("CH")+" (m)",h],["b) Longueur "+M("AC")+" (m, au centième)",AC,0.01],["c) Longueur "+M("BC")+" (m, au centième)",BC,0.01]],
["Le centre O est le milieu de [AB] : OC = "+T(d/ 2)+" m (rayon) et OH = "+T(Math.abs(d/ 2-x))+" m. Pythagore dans le triangle OHC, rectangle en H.",
"b) et c) Pythagore dans AHC puis dans BHC. Contrôle : C est sur le cercle de diamètre [AB], donc le triangle ABC est rectangle en C et AC² + BC² = AB²."],
"a) "+M("CH = \\sqrt{"+D(d/ 2)+"^2 - "+D(Math.abs(d/ 2-x))+"^2} = "+h)+" m. b) "+M("AC = \\sqrt{"+x+"^2 + "+h+"^2} = \\sqrt{"+x*d+"} \\approx "+D(r2c(AC)))+" m. c) "+M("BC = \\sqrt{"+(d-x)+"^2 + "+h+"^2} = \\sqrt{"+(d-x)*d+"} \\approx "+D(r2c(BC)))+" m ; "+M(x*d+" + "+(d-x)*d+" = "+d*d+" = "+d+"^2")+" : angle droit en "+M("C")+"."));
});
ADD("thalesrec",["etagere","triangle"],
()=>{
let L,r,BC,q;do{L=pk([150,160,180,200]);r=pk([0.4,0.6,0.75,0.8]);BC=10*ri(6,11);q=pk([0.3,0.4,0.45,0.6,0.7,0.75,0.8]);}while(q===r||!Number.isInteger(r*L)||!Number.isInteger(q*L)||!Number.isInteger(q*BC)||!Number.isInteger(r*BC));
const AD=r*L,s=q*BC;
return CXP("escabeau",P("Les deux montants "+M("[AB]")+" et "+M("[AC]")+" d'un escabeau mesurent "+M(L)+" cm ; ses pieds "+M("B")+" et "+M("C")+" sont écartés de "+M(BC)+" cm. Une sangle "+M("[DE]")+" est fixée à "+M("AD = AE = "+AD)+" cm du sommet "+M("A")+".",
[["a) "+M("AD \\div AB")+" (décimal)",r],["b) Longueur de la sangle "+M("DE")+" (cm)",r*BC],["c) Une autre sangle mesure "+M(s)+" cm : à quelle distance de "+M("A")+" faut-il la fixer pour qu'elle soit parallèle au sol (cm) ?",q*L]],
["AD ÷ AB = AE ÷ AC : par la réciproque de Thalès, la sangle est parallèle au sol (BC).",
"b) Thalès : "+M("DE \\div BC = AD \\div AB")+". c) Il faut "+M("x \\div "+L+" = "+s+" \\div "+BC)+"."],
"a) "+M(frac(AD,L)+" = "+D(r))+" ; "+M("\\frac{AE}{AC}")+" aussi, donc "+M("(DE) \\parallel (BC)")+". b) "+M(D(r)+" \\cdot "+BC+" = "+D(r*BC))+" cm. c) "+M("x = "+L+" \\cdot \\frac{"+s+"}{"+BC+"} = "+q*L)+" cm."));
});

if(typeof PROB_EXTRA!=="undefined"){
if(PROB_EXTRA.distrib)PROB_EXTRA.distrib=PROB_EXTRA.distrib.map((f)=>TAGX(f,"difference")).concat([
()=>{
let a,b,n;do{a=ri(2,7);b=ri(2,7);n=ri(4,12);}while(a===b);
const obj=pk([["potager","m"],["poulailler","m"],["tapis de jeu","dm"]]),u=obj[1];
return CXP("double",P("Un "+obj[0]+" carré de "+M("x")+" "+u+" de côté est agrandi : on allonge un côté de "+M(a)+" "+u+" et l'autre de "+M(b)+" "+u+". Son aire devient "+M("(x + "+a+")(x + "+b+")")+".",
[["a) Développée et réduite, la nouvelle aire s'écrit "+M("x^2 + \\ldots x + \\ldots")+" : coefficient de "+M("x"),a+b],["b) Terme constant",a*b],["c) Augmentation de l'aire pour "+M("x = "+n)+" ("+u+"²)",(a+b)*n+a*b]],
["Double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la seconde (4 produits), puis regroupe les termes en x.",
"c) Augmentation = nouvelle aire "+M("- x^2 = "+(a+b)+"x + "+a*b)+" ; remplace "+M("x")+" par "+n+"."],
M("(x + "+a+")(x + "+b+") = x^2 + "+b+"x + "+a+"x + "+a*b+" = x^2 + "+(a+b)+"x + "+a*b)+". a) "+M(a+b)+". b) "+M(a*b)+". c) "+M((a+b)+" \\cdot "+n+" + "+a*b+" = "+((a+b)*n+a*b))+" "+u+"²."));
},
()=>{
let k,g,a,v;do{k=ri(17,25);g=pk([2,3]);a=ri(3,9);v=ri(6,18);}while(v===a);
const lieu=pk(["au zoo","à la patinoire","au musée des sciences","au parc d'attractions"]);
return Object.assign(CXP("sortie",P("Une classe de "+M(k)+" élèves part "+lieu+" avec "+g+" accompagnants. Chaque personne paie l'entrée, "+M("x")+" CHF, plus "+M(a)+" CHF de transport. Le coût total s'écrit "+M((k+g)+"(x + "+a+")")+".",
[["a) Développé, le coût total s'écrit "+M("\\ldots x + \\ldots")+" : coefficient de "+M("x"),k+g],["b) Terme constant (CHF)",(k+g)*a],["c) Coût total si l'entrée coûte "+M(v)+" CHF (CHF)",(k+g)*(v+a)]],
["Distributivité : le nombre devant la parenthèse multiplie CHAQUE terme de la parenthèse.","c) Remplace x par "+v+" dans la forme développée (ou dans la forme factorisée : même résultat)."],
M((k+g)+"(x + "+a+") = "+(k+g)+"x + "+(k+g)*a)+". a) "+M(k+g)+". b) "+M((k+g)*a)+" CHF (le transport de tout le monde). c) "+M((k+g)+" \\cdot "+v+" + "+(k+g)*a+" = "+(k+g)*(v+a))+" CHF.")),{co:[10,11]});
}]);
if(PROBX.distrib)PROBX.distrib=PROBX.distrib.map((f)=>TAGX(f,"accoles"));
if(PROB.echelle)PROB.echelle=TAGX(PROB.echelle,"maquette");
if(PROBX.echelle)PROBX.echelle=PROBX.echelle.map((f)=>TAGX(f,"carte"));
if(GEN.echelle)(PROB_EXTRA.echelle=PROB_EXTRA.echelle||[]).push(()=>{
const[E,nmE]=pk([[87,"H0"],[160,"N"],[120,"TT"]]),Lm=ri(Math.ceil(1500/ E),Math.floor(2500/ E)),W=ri(18,27),v=pk([60,80,100,120]);
const Lr=(Lm*E)/ 100,Wm=(W*100)/ E,vm=(v*100000)/ 3600/ E;
return Object.assign(CXP("train",P("Un réseau de trains miniatures est à l'échelle "+nmE+", soit "+M("1\\,:\\,"+E)+".",
[["a) La locomotive miniature mesure "+M(Lm)+" cm : longueur de la vraie locomotive (m)",Lr],["b) Un vrai wagon mesure "+M(W)+" m : longueur de sa maquette (cm, au dixième)",r1(Wm),0.1],
["c) Un vrai train roule à "+M(v)+" km/h. À quelle vitesse la maquette doit-elle rouler pour paraître aussi rapide (cm/s, au dixième) ?",r1(vm),0.1]],
["Longueur réelle = longueur de la maquette · "+E+" ; maquette = longueur réelle ÷ "+E+". Attention aux unités : 1 m = 100 cm.",
"c) Convertis d'abord "+v+" km/h en cm/s (1 km = 100'000 cm, 1 h = 3'600 s), puis divise par "+E+"."],
"a) "+M(Lm+" \\cdot "+E+" = "+nb(Lm*E))+" cm "+M("= "+D(Lr))+" m. b) "+M(nb(W*100)+" \\div "+E+" \\approx "+D(r1(Wm)))+" cm. c) "+M(v+" \\text{ km/h} = \\frac{"+nb(v*100000)+"}{3\\text{'}600} \\approx "+D(r1((v*100000)/ 3600))+" \\text{ cm/s}")+", puis "+M("\\div "+E+" \\approx "+D(r1(vm)))+" cm/s.")),{co:[10]});
});
if(PROB_EXTRA.litconv)PROB_EXTRA.litconv=PROB_EXTRA.litconv.map((f)=>TAGX(f,"comparer")).concat([
()=>{
let k,a,b,v;do{k=pk([2,3]);a=ri(2,9);b=ri(1,6);v=ri(b+2,12);}while(a===b);
const tri=R.rand()<0.5,s1=tri?"x + "+a:k+"x + "+a,s2=tri?"2x - "+b:"x - "+b;
const cx=tri?4:2*k+2,c0=tri?2*a-b:2*(a-b);
const fig=tri?"Un triangle isocèle a deux côtés de "+M(s1)+" cm et une base de "+M(s2)+" cm.":"Un rectangle a une longueur de "+M(s1)+" cm et une largeur de "+M(s2)+" cm.";
const P0=tri?"2("+s1+") + "+s2:"2("+s1+") + 2("+s2+")";
return CXP("perimetre",P(fig+" Léa écrit son périmètre "+M("P = "+P0)+".",
[["a) Écrit selon les conventions et réduit, "+M("P = \\ldots x + \\ldots")+" : coefficient de "+M("x"),cx],["b) Terme constant (négatif s'il est soustrait)",c0],["c) Périmètre pour "+M("x = "+v)+" (cm)",cx*v+c0]],
["Supprime les parenthèses (le facteur 2 multiplie chaque terme), puis regroupe les termes en x et les nombres.","c) Remplace x par "+v+" dans la forme réduite, et vérifie avec l'écriture de Léa : deux expressions équivalentes donnent la même valeur."],
M("P = "+(tri?"2x + "+2*a+" + 2x - "+b:2*k+"x + "+2*a+" + 2x - "+2*b)+" = "+cx+"x"+(c0<0?" - "+-c0:" + "+c0))+". a) "+M(cx)+". b) "+M(c0)+". c) "+M(cx+" \\cdot "+v+(c0<0?" - "+-c0:" + "+c0)+" = "+(cx*v+c0))+" cm."));
},
()=>{
let k,j,m,v;do{k=ri(2,6);j=ri(2,5);m=ri(2,9);v=ri(2,5);}while(k===j||m===k+j);
return CXP("conventions",P("Tom a écrit "+M("C = "+k+" \\cdot x \\cdot x - "+m+" \\cdot x + x \\cdot "+j+" \\cdot x")+", sans les conventions d'écriture.",
[["a) Écrite avec les conventions et réduite, "+M("C = ax^2 + bx")+". Que vaut "+M("a")+" ?",k+j],["b) Que vaut "+M("b")+" ?",-m],["c) Valeur de "+M("C")+" pour "+M("x = "+v),(k+j)*v*v-m*v]],
[M("x \\cdot x")+" s'écrit "+M("x^2")+" ; le nombre se place devant la lettre et le signe · disparaît : "+M(k+" \\cdot x \\cdot x = "+k+"x^2")+", "+M("x \\cdot "+j+" \\cdot x = "+j+"x^2")+".","Regroupe les termes en "+M("x^2")+" ; c) calcule "+M("x^2")+" avant de multiplier."],
M("C = "+k+"x^2 - "+m+"x + "+j+"x^2 = "+(k+j)+"x^2 - "+m+"x")+". a) "+M(k+j)+". b) "+M(-m)+". c) "+M((k+j)+" \\cdot "+v+"^2 - "+m+" \\cdot "+v+" = "+((k+j)*v*v-m*v))+"."));
}]);
}
TAGALL("eq3",[[/x\^3/,"polynome"]]);
ADDX("eq3",
()=>{
let a,k;do{a=pk([2,3,5]);k=ri(2,9);}while(false);
return CXP("evidence",P("On considère "+M(a+"x^3 = "+a*k*k+"x")+".",
[["a) Nombre de solutions",3],["b) Plus grande solution",k],["c) Produit des deux solutions non nulles",-k*k]],
["Ramène tout d'un côté, puis mets "+a+"x en évidence (ne divise pas par x : tu perdrais une solution).","Il reste x² − "+k*k+" : une différence de deux carrés."],
M(a+"x^3 - "+a*k*k+"x = "+a+"x(x^2 - "+k*k+") = "+a+"x(x - "+k+")(x + "+k+") = 0")+" : "+M("S = \\{-"+k+" \\,;\\, 0 \\,;\\, "+k+"\\}")+". a) 3. b) "+M(k)+". c) "+M(k+" \\cdot (-"+k+") = "+-k*k)+"."));
},
()=>{
let a,b;do{a=R.nz(-8,8);b=ri(2,7);}while(Math.abs(a)===b||Math.abs(a)<2);
const S=[-a,-b,b].sort((u,v)=>u-v);
return CXP("groupement",P("On considère "+M("x^3"+sgn(a)+"x^2 - "+b*b+"x"+sgn(-a*b*b)+" = 0")+". Indication : regroupe les termes deux par deux.",
[["a) Plus petite solution",S[0]],["b) Plus grande solution",S[2]],["c) Somme des solutions",-a]],
[M("x^3 "+(a<0?"- "+-a:"+ "+a)+"x^2 = x^2(x "+(a<0?"- "+-a:"+ "+a)+")")+" ; puis "+M("-"+b*b+"x "+(a<0?"+ ":"- ")+Math.abs(a*b*b)+" = -"+b*b+"(x "+(a<0?"- "+-a:"+ "+a)+")")+".","Mets "+M("(x "+(a<0?"- "+-a:"+ "+a)+")")+" en évidence, puis factorise "+M("x^2 - "+b*b)+"."],
M("x^2(x"+sgn(a)+") - "+b*b+"(x"+sgn(a)+") = (x"+sgn(a)+")(x - "+b+")(x + "+b+") = 0")+" : "+M("S = \\{"+S.join(" \\,;\\, ")+"\\}")+". a) "+M(S[0])+". b) "+M(S[2])+". c) "+M(-a)+"."));
});
ADD("absval","route",
()=>{
let L0,e,ms;do{L0=ri(20,80);e=pk([0.2,0.3,0.4,0.5]);ms=Array.from({length:5},()=>r2c(L0+R.nz(-9,9)/ 10));}while(new Set(ms).size<5||ms.some((m)=>Math.abs(Math.abs(m-L0)-e)<1e-9));
const ok=ms.filter((m)=>Math.abs(m-L0)<=e+1e-9).length,obj=pk(["Une vis","Un axe de trottinette","Une tige métallique"]);
return CXP("tolerance",P(obj+" doit mesurer "+M(L0)+" mm avec une tolérance de "+M(D(e))+" mm : sa longueur "+M("x")+" doit vérifier "+M("|x - "+L0+"| \\leq "+D(e))+". On a mesuré cinq pièces : "+ms.map((m)=>M(D(m))).join(" ; ")+" mm.",
[["a) Plus petite longueur acceptée (mm)",r2c(L0-e)],["b) Plus grande longueur acceptée (mm)",r2c(L0+e)],["c) Combien des cinq pièces sont acceptées ?",ok]],
["|x − "+L0+"| est la distance entre x et "+L0+" : elle doit être au plus "+T(e)+".","c) Calcule l'écart de chaque pièce à "+L0+" mm."],
"a) "+M(L0+" - "+D(e)+" = "+D(r2c(L0-e)))+" mm. b) "+M(L0+" + "+D(e)+" = "+D(r2c(L0+e)))+" mm. c) "+M(ok)+" pièce"+(ok>1?"s":"")+" entre ces deux bornes."));
},
()=>{
let a,b;do{a=ri(2,40);b=a+3*ri(2,12);}while(false);
const x1=(a+2*b)/ 3,x2=2*b-a;
return CXP("bus",P("Sur une route droite, l'arrêt de bus A est au kilomètre "+M(a)+" et l'arrêt B au kilomètre "+M(b)+". On cherche les points (kilomètre "+M("x")+") deux fois plus éloignés de A que de B : "+M("|x - "+a+"| = 2|x - "+b+"|")+".",
[["a) Solution située entre A et B (km)",x1],["b) Solution située au-delà de B (km)",x2],["c) Distance entre ces deux points (km)",x2-x1]],
["Entre A et B : "+M("x - "+a+" = 2("+b+" - x)")+". Au-delà de B : "+M("x - "+a+" = 2(x - "+b+")")+".","Avant A, il n'y a pas de solution : on y est toujours plus près de A que de B."],
"a) "+M("x - "+a+" = "+2*b+" - 2x \\iff 3x = "+(a+2*b)+" \\iff x = "+x1)+". b) "+M("x - "+a+" = 2x - "+2*b+" \\iff x = "+x2)+". c) "+M(x2+" - "+x1+" = "+(x2-x1))+" km."));
});
ADD("ineq2","rectangle",
()=>{
let t1,t2;do{t1=ri(1,3);t2=ri(t1+1,6);}while(t1+t2>8);
const v=5*(t1+t2),H=5*t1*t2,s=(t1+t2)/ 2;
return CXP("balle",P("Une balle lancée vers le haut depuis le sol a une hauteur "+M("h(t) = "+v+"t - 5t^2")+" (m, "+M("t")+" en s). Un drone filme la balle quand elle est à au moins "+M(H)+" m.",
[["a) Début de la période filmée (s)",t1],["b) Fin de la période filmée (s)",t2],["c) Hauteur maximale de la balle (m)",v*s-5*s*s]],
["Résous "+v+"t − 5t² ≥ "+H+" : ramène tout d'un côté et divise par −5 (le sens change).","t² − "+(t1+t2)+"t + "+t1*t2+" ≤ 0 : factorise ; un produit est négatif entre ses zéros. La hauteur est maximale au milieu."],
M(v+"t - 5t^2 \\geq "+H+" \\iff t^2 - "+(t1+t2)+"t + "+t1*t2+" \\leq 0 \\iff (t - "+t1+")(t - "+t2+") \\leq 0")+" : "+M("t \\in ["+t1+" ; "+t2+"]")+". c) "+M("h("+D(s)+") = "+D(v*s-5*s*s))+" m."));
},
()=>{
let b,p1,p2;do{b=pk([2,4,5,10]);p1=ri(5,20);p2=ri(p1+4,45);}while((p1+p2)%2!==0);
const N=b*(p1+p2),R0=b*p1*p2,pm=(p1+p2)/ 2,obj=pk(["des gourdes","des billets de tombola","des sweat-shirts"]);
return CXP("recette",P("Un club vend "+obj+". Au prix de "+M("p")+" CHF, il en vend "+M(N+" - "+b+"p")+". Il veut une recette d'au moins "+M(nb(R0))+" CHF.",
[["a) Prix minimal possible (CHF)",p1],["b) Prix maximal possible (CHF)",p2],["c) Recette au prix "+M(pm)+" CHF (la plus grande possible)",pm*(N-b*pm)]],
["Recette : "+M("p("+N+" - "+b+"p) \\ge "+nb(R0))+". Ramène tout d'un côté et divise par "+M(-b)+" (le sens change).",M("p^2 - "+(p1+p2)+"p + "+p1*p2+" \\le 0")+" : factorise ; le produit est négatif entre les zéros."],
M("p("+N+" - "+b+"p) \\geq "+nb(R0)+" \\iff p^2 - "+(p1+p2)+"p + "+p1*p2+" \\leq 0 \\iff (p - "+p1+")(p - "+p2+") \\leq 0")+" : "+M("p \\in ["+p1+" ; "+p2+"]")+". c) "+M(pm+" \\cdot "+(N-b*pm)+" = "+nb(pm*(N-b*pm)))+" CHF."));
});
ADD("ensembles","intervalles",
()=>{let a,b,c,d;do{a=ri(6,10);b=ri(12,17);c=ri(a+1,b-2);d=ri(b+1,22);}while(false);
return ENS("horaires","Un magasin est ouvert de "+a+" h (compris) à "+b+" h (non compris) ; Léo est libre après "+c+" h (non compris) et jusqu'à "+d+" h (compris). On ne considère que les heures pile.",[a,b],[c,d],"d'heures entières","où le magasin est ouvert","où Léo est libre");},
()=>{let a,b,c,d;do{a=ri(6,12);b=ri(15,20);c=ri(a+1,b-2);d=ri(b+1,30);}while(false);

return ENS("ages","Un camp de vacances accepte les jeunes de "+a+" ans (compris) à "+b+" ans (non compris). Le club de voile de la commune, lui, accepte les jeunes de "+c+" ans (non compris) à "+d+" ans (compris).",[a,b],[c,d],"d'âges entiers","acceptés au camp","acceptés au club de voile");});
ADD("trinfact","benefice",
()=>{
let k,p,q;do{k=pk([0.5,1,2]);p=pk([1,2]);q=ri(3,9);}while(k*p*q>3||k*p*q<1);
const s=(q-p)/ 2,hm=k*(s+p)*(q-s);
return CXP("jet",P("Un jet d'eau sort d'un bec placé à "+M(D(k*p*q))+" m du sol. À la distance horizontale "+M("x")+" (m) du bec, sa hauteur vaut "+M("h(x) = "+(k===1?"-":"-"+D(k))+"x^2 + "+D(k*(q-p))+"x + "+D(k*p*q))+" (m).",
[["a) À quelle distance du bec l'eau touche-t-elle le sol (m) ?",q],["b) Distance du bec où le jet est le plus haut (m)",s],["c) Hauteur maximale du jet (m)",hm]],
["Mets "+(k===1?"−1":"−"+T(k))+" en évidence, puis factorise le trinôme x² − "+(q-p)+"x − "+p*q+" (produit −"+p*q+", somme "+(q-p)+").","Garde le zéro positif. Le sommet est au milieu des deux zéros."],
M("h(x) = -"+(k===1?"":D(k))+"(x^2 - "+(q-p)+"x - "+p*q+") = -"+(k===1?"":D(k))+"(x + "+p+")(x - "+q+")")+". a) "+M(q)+" m ("+M(-p)+" est derrière le bec). b) "+M("\\frac{-"+p+" + "+q+"}{2} = "+D(s))+" m. c) "+M("h("+D(s)+") = "+D(hm))+" m."));
},
()=>{
let k,p,q,m;do{k=pk([2,3,4,5]);p=R.nz(-6,4);q=ri(p+2,9);m=R.nz(-8,8);}while(q===0||p+q===0||m===p||m===q);
return CXP("signe",P("On considère "+M("P(x) = "+k+"x^2"+sgn(-k*(p+q))+"x"+sgn(k*p*q))+".",
[["a) Somme des zéros de "+M("P"),p+q],["b) Combien d'entiers "+M("x")+" vérifient "+M("P(x) < 0")+" ?",q-p-1],["c) "+M("P("+m+")"),k*(m-p)*(m-q)]],
["Mets "+k+" en évidence, puis factorise : les deux zéros ont pour produit "+p*q+" et pour somme "+(p+q)+".","k > 0 : P(x) est négatif seulement ENTRE ses zéros (exclus)."],
M("P(x) = "+k+"(x"+sgn(-p)+")(x"+sgn(-q)+")")+". a) "+M(p+" + "+pr(q)+" = "+(p+q))+". b) Entre "+M(p)+" et "+M(q)+" exclus : "+M(q-p-1)+". c) "+M(k+" \\cdot "+pr(m-p)+" \\cdot "+pr(m-q)+" = "+k*(m-p)*(m-q))+"."));
});
ADD("modaff","piscine",
()=>MODA("cinema","Cinéma","la séance","carte de fidélité","abonnement illimité"),
()=>MODA("escalade","Salle d'escalade","l'entrée","carte de membre","abonnement illimité"));
ADD("geocomb","tente",
()=>{
const[u,v,w]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=pk([0.1,0.2]),h=r2c(u*k),Lh=r2c(v*k),Lr=r2c(w*k),l=pk([1.2,1.5,2]);
return CXP("rampe",P("Une rampe de skate pleine a la forme d'un prisme droit couché : sa face latérale est un triangle rectangle de hauteur "+M(D(h)+" \\text{ m}")+" et de longueur au sol "+M(D(Lh)+" \\text{ m}")+". La rampe est large de "+M(D(l)+" \\text{ m}")+".",
[["a) Longueur de la pente (m)",Lr],["b) Volume de la rampe (m³, au centième)",r2c((h*Lh*l)/ 2),0.01],["c) Aire de la surface de roulement (m², au centième)",r2c(Lr*l),0.01]],
["La pente est l'hypoténuse du triangle : Pythagore.","Volume d'un prisme : aire du triangle · largeur. La surface de roulement est un rectangle : pente · largeur."],
"a) "+M("\\sqrt{"+D(h)+"^2 + "+D(Lh)+"^2} = "+D(Lr))+" m. b) "+M("\\frac{"+D(h)+" \\cdot "+D(Lh)+"}{2} \\cdot "+D(l)+" \\approx "+D(r2c((h*Lh*l)/ 2)))+" m³. c) "+M(D(Lr)+" \\cdot "+D(l)+" = "+D(r2c(Lr*l)))+" m².",GF.rightTri(h,Lh,{la:T(h)+" m",lb:T(Lh)+" m",lc:"?",names:false})));
},
()=>{
let u,v,w,k,l;do{[u,v,w]=pk([[3,4,5],[6,8,10],[5,12,13]]);k=pk([0.1,0.2,0.25]);l=r2c(2*v*k);}while(l>3.5||l<1.2);
const hT=r2c(u*k),pan=r2c(w*k),L=pk([2,2.5,3]),H=pk([1.8,2,2.2]);
const V=l*L*H+(l*hT*L)/ 2;
return CXP("abri",P("Un abri de jardin est un pavé de "+M(D(L)+" \\text{ m}")+" de long, "+M(D(l)+" \\text{ m}")+" de large et "+M(D(H)+" \\text{ m}")+" de haut, surmonté d'un toit à deux pans égaux dont le faîte est à "+M(D(hT)+" \\text{ m}")+" au-dessus des murs.",
[["a) Largeur d'un pan du toit (m)",pan],["b) Volume de l'abri (m³, au centième)",r2c(V),0.01],["c) Surface du toit (m², au centième)",r2c(2*pan*L),0.01]],
["La façade du toit est un triangle isocèle : sa hauteur le coupe en deux triangles rectangles de base "+T(l/ 2)+" m.","Volume : pavé + prisme (triangle de base "+T(l)+" m et de hauteur "+T(hT)+" m, sur "+T(L)+" m). Toit : deux rectangles."],
"a) "+M("\\sqrt{"+D(l/ 2)+"^2 + "+D(hT)+"^2} = "+D(pan))+" m. b) "+M(D(l)+" \\cdot "+D(L)+" \\cdot "+D(H)+" + \\frac{"+D(l)+" \\cdot "+D(hT)+"}{2} \\cdot "+D(L)+" \\approx "+D(r2c(V)))+" m³. c) "+M("2 \\cdot "+D(pan)+" \\cdot "+D(L)+" = "+D(r2c(2*pan*L)))+" m².",GF.house(l,H,hT,{a:T(l)+" m",b:T(H)+" m",h:T(hT)+" m"})));
});
ADD("trigrel","perimetre",
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=ri(2,6),sw=R.rand()<0.5,o=sw?q:p,a=sw?p:q;
return CXP("sinus",P("Dans un triangle rectangle d'hypoténuse "+M(k*r)+" cm, un angle aigu "+M("\\alpha")+" vérifie "+M("\\sin\\alpha = \\frac{"+o+"}{"+r+"}")+".",
[["a) "+M("\\cos\\alpha")+" (fraction)",a/ r],["b) "+M("\\tan\\alpha")+" (fraction)",o/ a],["c) Aire du triangle (cm²)",(k*o*k*a)/ 2]],
["sin²α + cos²α = 1, et α est aigu (cosinus positif).","Côté opposé = hypoténuse · sin α ; côté adjacent = hypoténuse · cos α."],
"a) "+M("\\cos\\alpha = \\sqrt{1 - \\frac{"+o*o+"}{"+r*r+"}} = \\frac{"+a+"}{"+r+"}")+". b) "+M("\\tan\\alpha = \\frac{"+o+"}{"+a+"}")+". c) Côtés "+M(k*o)+" et "+M(k*a)+" cm : "+M("\\frac{"+k*o+" \\cdot "+k*a+"}{2} = "+(k*o*k*a)/ 2)+" cm²."));
},
()=>{
const[p,q,r]=pk([[3,4,5],[5,12,13],[8,15,17]]),L=pk([2.5,3,4,5,6]),c=Math.min(p,q),s=Math.max(p,q);
return CXP("echelle",P("Une échelle de "+M(D(L)+" \\text{ m}")+" est appuyée contre un mur vertical. L'angle "+M("\\alpha")+" qu'elle fait avec le sol vérifie "+M("\\cos\\alpha = \\frac{"+c+"}{"+r+"}")+".",
[["a) "+M("\\sin\\alpha")+" (fraction)",s/ r],["b) Distance entre le pied de l'échelle et le mur (m, au centième)",r2c((L*c)/ r),0.01],["c) Hauteur atteinte sur le mur (m, au centième)",r2c((L*s)/ r),0.01]],
["sin²α + cos²α = 1, et α est aigu.","Le pied est le côté adjacent : L · cos α ; la hauteur est le côté opposé : L · sin α."],
"a) "+M("\\sin\\alpha = \\frac{"+s+"}{"+r+"}")+". b) "+M(D(L)+" \\cdot \\frac{"+c+"}{"+r+"} \\approx "+D(r2c((L*c)/ r)))+" m. c) "+M(D(L)+" \\cdot \\frac{"+s+"}{"+r+"} \\approx "+D(r2c((L*s)/ r)))+" m."));
});
ADD("racinv","intersection",
()=>{
let n,k,S;do{n=ri(3,8);k=pk([1,2]);S=10*ri(3,30);}while((S/ n)%1||(S/(n+k))%1||S/ n-S/(n+k)<2);
const d=S/ n-S/(n+k),obj=pk(["la location d'un minibus pour une sortie","une pizza géante et des boissons","un cadeau d'anniversaire"]);
return CXP("partage",P("Des amis se partagent équitablement "+obj+", qui coûte "+M(S)+" CHF. Si "+(k===1?"une personne de plus participait":"deux personnes de plus participaient")+", chacun paierait "+M(d)+" CHF de moins. On note "+M("x")+" le nombre d'amis : "+M("\\frac{"+S+"}{x} - \\frac{"+S+"}{x + "+k+"} = "+d)+".",
[["a) Nombre d'amis",n],["b) Part de chacun (CHF)",S/ n],["c) Part de chacun avec "+(k===1?"une personne":"deux personnes")+" de plus (CHF)",S/(n+k)]],
["Multiplie les deux membres par "+M("x(x + "+k+")")+" ("+M("x > 0")+").","Tu obtiens une équation du 2e degré : garde la solution entière positive."],
M(S+"(x + "+k+") - "+S+"x = "+d+"x(x + "+k+") \\iff "+d+"x^2 + "+d*k+"x - "+S*k+" = 0")+". a) "+M(n)+" amis. b) "+M(S+" \\div "+n+" = "+S/ n)+" CHF. c) "+M(S+" \\div "+(n+k)+" = "+S/(n+k))+" CHF."));
},
()=>{
let w,L;do{w=ri(3,12);L=ri(w+2,25);}while(false);
const A=w*L,Pp=2*(w+L);
return CXP("rectangle",P("Un rectangle a une aire de "+M(A)+" m² et un périmètre de "+M(Pp)+" m. On note "+M("x")+" sa largeur : sa longueur vaut "+M("\\frac{"+A+"}{x}")+".",
[["a) Largeur (m)",w],["b) Longueur (m)",L],["c) Longueur d'un rectangle de même aire et de largeur "+(w+1)+" m (fraction)",A/(w+1)]],
["2x + 2 · "+A+"/x = "+Pp+" : multiplie par x (x > 0).","\\(x^2 - "+Pp/ 2+"x + "+A+" = 0\\) : la largeur est la plus petite solution."],
M("2x + \\frac{"+2*A+"}{x} = "+Pp+" \\iff x^2 - "+Pp/ 2+"x + "+A+" = 0 \\iff (x - "+w+")(x - "+L+") = 0")+". a) "+M(w)+" m. b) "+M(L)+" m. c) "+M(frac(A,w+1))+" m."));
});
ADD("ratden","conjugue",
()=>{
const a=pk([4,6,8,10,12,14]);
return CXP("isocele",P("Un triangle rectangle isocèle a une hypoténuse de "+M(a)+" cm. Ses côtés de l'angle droit mesurent "+M("\\frac{"+a+"}{\\sqrt{2}}")+" cm.",
[["a) Côté de l'angle droit, sans racine au dénominateur : "+M("k\\sqrt{2}")+". Que vaut "+M("k")+" ?",a/ 2],["b) Aire du triangle (cm²)",(a*a)/ 4],["c) Périmètre (cm, au centième)",r2c(a+a*Math.SQRT2),0.01]],
["Multiplie le numérateur et le dénominateur par √2.","Aire = côté · côté ÷ 2 ; périmètre = hypoténuse + deux côtés."],
"a) "+M("\\frac{"+a+"\\sqrt{2}}{2} = "+a/ 2+"\\sqrt{2}")+" : "+M("k = "+a/ 2)+". b) "+M("\\frac{("+a/ 2+"\\sqrt{2})^2}{2} = "+(a*a)/ 4)+" cm². c) "+M(a+" + "+a+"\\sqrt{2} \\approx "+D(r2c(a+a*Math.SQRT2)))+" cm."));
},
()=>{
const[p,q]=pk([[2,3],[3,8],[4,15],[5,24],[6,35]]);
return CXP("inverse",P("On pose "+M("x = "+p+" + \\sqrt{"+q+"}")+".",
[["a) "+M("("+p+" + \\sqrt{"+q+"})("+p+" - \\sqrt{"+q+"})"),p*p-q],["b) "+M("x + \\frac{1}{x}"),2*p],["c) "+M("x^2 + \\frac{1}{x^2}"),4*p*p-2]],
[M("(a + b)(a - b) = a^2 - b^2")+". Donc "+M("\\frac{1}{x} = "+p+" - \\sqrt{"+q+"}")+" : multiplie le numérateur et le dénominateur de "+M("\\frac{1}{x}")+" par le conjugué.","c) Élève "+M("x + \\frac{1}{x}")+" au carré : "+M("\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2}")+"."],
"a) "+M(p*p+" - "+q+" = "+(p*p-q))+", donc "+M("\\frac{1}{x} = "+p+" - \\sqrt{"+q+"}")+". b) "+M(p+" + \\sqrt{"+q+"} + "+p+" - \\sqrt{"+q+"} = "+2*p)+". c) "+M(2*p+"^2 - 2 = "+(4*p*p-2))+"."));
});
ADD("morceaux","parking",
()=>MORC("kayak","La location d'un kayak","jour"),
()=>MORC("velo","La location d'un vélo électrique","jour"));
ADD("f2",["recette","enclos"],
()=>{
const v=5*ri(3,6),h0=pk([0.5,1,1.5]);
const ts=v/ 10,hm=h0+(v*v)/ 20,t1=pk([1,2]);
return CXP("fusee",P("Une fusée à eau est lancée verticalement depuis une rampe de "+M(D(h0)+" \\text{ m}")+". Sa hauteur vaut "+M("h(t) = -5t^2 + "+v+"t + "+D(h0))+" (m, "+M("t")+" en s).",
[["a) Instant où elle est au plus haut (s)",ts],["b) Hauteur maximale (m)",hm],["c) Hauteur après "+t1+" s (m)",-5*t1*t1+v*t1+h0]],
["Le sommet d'une parabole y = at² + bt + c est en t = −b ÷ (2a).","b) Calcule h au sommet. c) Remplace t par "+t1+"."],
"a) "+M("t = \\frac{-"+v+"}{2 \\cdot (-5)} = "+D(ts))+" s. b) "+M("h("+D(ts)+") = "+D(hm))+" m. c) "+M("h("+t1+") = "+D(-5*t1*t1+v*t1+h0))+" m."));
});
ADD("euclide",["hauteur","cathete"],
()=>{
let p,q,k;do{[p,q]=pk([[1,4],[4,9],[1,9],[9,16],[4,25],[1,16]]);k=pk([20,30,40,50]);}while((p+q)*k>1000);
const P1=p*k,Q1=q*k,H=Math.sqrt(p*q)*k,c=(p+q)*k;
return CXP("charpente",P("Dans une charpente, la poutre "+M("[AB]")+" de "+M(nb(c))+" cm est l'hypoténuse d'un triangle "+M("ABC")+" rectangle en "+M("C")+". Le poteau "+M("[CH]")+" est perpendiculaire à "+M("[AB]")+", avec "+M("AH = "+P1)+" cm et "+M("HB = "+Q1)+" cm.",
[["a) Hauteur "+M("CH")+" (cm)",H],["b) Longueur "+M("AC")+" (cm, au dixième)",r1(Math.sqrt(P1*c)),0.1],["c) Longueur "+M("BC")+" (cm, au dixième)",r1(Math.sqrt(Q1*c)),0.1]],
["Théorème de la hauteur : CH² = AH · HB.","Théorème d'Euclide : AC² = AH · AB et BC² = HB · AB."],
"a) "+M("\\sqrt{"+P1+" \\cdot "+Q1+"} = "+H)+" cm. b) "+M("\\sqrt{"+P1+" \\cdot "+nb(c)+"} \\approx "+D(r1(Math.sqrt(P1*c))))+" cm. c) "+M("\\sqrt{"+Q1+" \\cdot "+nb(c)+"} \\approx "+D(r1(Math.sqrt(Q1*c))))+" cm.",GF.altitude(Q1,P1,{lp:Q1+" cm",lq:P1+" cm",lh:"?"})));
});
ADD("trigo",["elevation","rampe"],
()=>{
let L,al,H;do{L=10*ri(3,10);al=ri(25,65);H=ri(10,Math.floor(L*0.9));}while(Math.abs(L*Math.sin(rad(al))-H)<3||H/ L>0.9);
const m=pk([1,1.5]),h=m+L*Math.sin(rad(al)),dx=L*Math.cos(rad(al)),be=deg(Math.asin((H-m)/ L));
return CXP("cerfvolant",P("Lina tient le fil tendu de son cerf-volant à "+M(D(m)+" \\text{ m}")+" du sol. Le fil mesure "+M(L+" \\text{ m}")+" et fait un angle de "+M(al+"°")+" avec l'horizontale.",
[["a) Hauteur du cerf-volant au-dessus du sol (m, au dixième)",r1(h),0.1],["b) Distance horizontale entre Lina et le cerf-volant (m, au dixième)",r1(dx),0.1],["c) Angle nécessaire pour que le cerf-volant soit à "+H+" m du sol, avec le même fil (°, au dixième)",r1(be),0.1]],
["Le fil est l'hypoténuse d'un triangle rectangle : côté vertical "+M("= L \\cdot \\sin(\\text{angle})")+", côté horizontal "+M("= L \\cdot \\cos(\\text{angle})")+". N'oublie pas la hauteur de la main.","c) "+M("\\sin(\\text{angle}) = ("+H+" - "+D(m)+") \\div "+L)+", puis la touche sin⁻¹."],
"a) "+M(D(m)+" + "+L+" \\cdot \\sin("+al+"°) \\approx "+D(r1(h)))+" m. b) "+M(L+" \\cdot \\cos("+al+"°) \\approx "+D(r1(dx)))+" m. c) "+M("\\sin\\beta = \\frac{"+D(H-m)+"}{"+L+"}")+", "+M("\\beta \\approx "+D(r1(be))+"°")+"."));
});
ADD("ineq",["rectangle","tarifs"],
()=>{
let n,m,M0;do{n=ri(4,9);m=ri(8,22);M0=m+ri(1,3);}while((n+1)*M0-n*m>40||((n+2)*M0-n*m)/ 2>35);
const x1=(n+1)*M0-n*m,x2=Math.ceil(((n+2)*M0-n*m)/ 2-1e-9),sp=pk(["Un basketteur","Une basketteuse","Une joueuse de handball","Un joueur de handball"]);
return CXP("moyenne",P(sp+" a marqué en moyenne "+M(m)+" points par match sur ses "+M(n)+" premiers matchs. "+(/^Une/.test(sp)?"Elle":"Il")+" vise une moyenne d'au moins "+M(M0)+" points.",
[["a) Total des points marqués jusqu'ici",n*m],["b) Nombre minimal de points au prochain match pour atteindre l'objectif",x1],["c) S'il reste deux matchs avec le même score, nombre minimal de points par match",x2]],
["Moyenne = total ÷ nombre de matchs. Avec "+M("x")+" points au prochain match : "+M("("+n*m+" + x) \\div "+(n+1)+" \\ge "+M0)+".","c) "+M("("+n*m+" + 2x) \\div "+(n+2)+" \\ge "+M0)+" : un nombre de points est entier, arrondis vers le haut."],
"a) "+M(n+" \\cdot "+m+" = "+n*m)+". b) "+M(n*m+" + x \\geq "+(n+1)*M0+" \\iff x \\geq "+x1)+". c) "+M(n*m+" + 2x \\geq "+(n+2)*M0+" \\iff x \\geq "+D(((n+2)*M0-n*m)/ 2))+" : "+M(x2)+" points."));
});
ADD("f2expr",["arche","sommet"],
()=>{
const d=10*ri(4,15),h0=ri(2,8),H=h0+16*ri(2,5);
const a=(H-h0)/(d*d),x1=d/ 2,y1=r6(h0+a*x1*x1),x2=0.75*d,y2=r6(h0+a*x2*x2);
return CXP("cable",P("Le câble d'un pont suspendu a la forme d'une parabole. Au milieu du pont, il est à "+M(h0+" \\text{ m}")+" au-dessus de la route ; il est fixé au sommet de deux pylônes de "+M(H+" \\text{ m}")+", à "+M(d+" \\text{ m}")+" de part et d'autre du milieu. On place l'origine sur la route, au milieu : "+M("y = ax^2 + "+h0)+".",
[["a) Coefficient "+M("a")+" (fraction)",a],["b) Hauteur du câble à "+M(x1)+" m du milieu (m)",y1],["c) À quelle distance du milieu le câble est-il à "+M(y2)+" m de haut (m) ?",x2]],
["Le point ("+d+" ; "+H+") est sur la parabole : remplace "+M("x")+" et "+M("y")+" pour trouver "+M("a")+".","c) Résous "+M("a x^2 + "+h0)+" = la hauteur donnée, et garde la solution positive."],
"a) "+M(H+" = a \\cdot "+d+"^2 + "+h0+" \\iff a = \\frac{"+(H-h0)+"}{"+nb(d*d)+"}"+" = "+frac(H-h0,d*d))+". b) "+M("y = "+frac(H-h0,d*d)+" \\cdot "+x1+"^2 + "+h0+" = "+D(y1))+" m. c) "+M("x = "+D(0.75*d))+" m."));
});
ADD("exactes",["cube","hexagone"],
()=>{
const a=pk([2,4,6,8,10,12]);
return CXP("equilateral",P("Un panneau de signalisation est un triangle équilatéral de "+M(a+" \\text{ dm}")+" de côté.",
[["a) Hauteur du triangle (dm, valeur exacte)",RAD((a/ 2)*Math.sqrt(3))],["b) Aire du triangle (dm², valeur exacte)",RAD(((a*a)/ 4)*Math.sqrt(3))],["c) Rayon du cercle inscrit, au tiers de la hauteur (dm, valeur exacte)",RAD((a/ 6)*Math.sqrt(3))]],
["La hauteur coupe le triangle en deux triangles rectangles d'hypoténuse "+a+" et de petit côté "+a/ 2+" : Pythagore.","Aire = base · hauteur ÷ 2. Le centre du cercle inscrit est au tiers de la hauteur depuis la base."],
"a) "+M("\\sqrt{"+a+"^2 - "+a/ 2+"^2} = \\sqrt{"+(3*a*a)/ 4+"} = "+RSIMP(a/ 2,3))+" dm. b) "+M("\\frac{"+a+" \\cdot "+RSIMP(a/ 2,3)+"}{2} = "+RSIMP((a*a)/ 4,3))+" dm². c) "+M("\\frac{"+RSIMP(a/ 2,3)+"}{3}"+(a%6===0?" = "+RSIMP(a/ 6,3):""))+" dm."));
});
ADD("f2trois",["points","falaise"],
()=>{
let a,h,k;do{a=-pk([0.005,0.01,0.02]);h=10*ri(2,5);k=ri(4,12);}while(k+a*h*h<1||[10,20,30].some((x)=>a*(x-h)**2+k<=0.5));
const f=(x)=>r6(a*(x-h)**2+k),c=f(0),xs=[10,20,30].map((x)=>[x,f(x)]);
return CXP("fleche",P("Une flèche tirée à l'arc suit une trajectoire parabolique "+M("y = ax^2 + bx + c")+" ("+M("x")+" : distance horizontale, "+M("y")+" : hauteur, en m). On mesure sa hauteur : "+xs.map(([x,y])=>M(D(y)+" \\text{ m}")+" à "+x+" m").join(", ")+".",
[["a) Coefficient "+M("a"),a],["b) Hauteur de départ de la flèche (m)",c],["c) Hauteur maximale (m)",k]],
["Trois points donnent un système de trois équations en \\(a\\), \\(b\\) et \\(c\\). Soustrais les équations deux à deux pour éliminer \\(c\\).","b) La hauteur de départ est \\(y(0) = c\\). c) Sommet en \\(x = -b \\div (2a)\\)."],
M("a = "+D(a)+", \\; b = "+D(r6(-2*a*h))+", \\; c = "+D(c))+". a) "+M(D(a))+". b) "+M(D(c))+" m. c) Sommet en "+M("x = "+h)+" : "+M(k)+" m."));
});

ADD("stats","notes6",
()=>{
let xs,Mg,need;do{xs=Array.from({length:5},()=>ri(16,36)/ 2);Mg=pk([12,13,14,15]);need=(7*Mg-sum(xs))/ 2;}while(need<8||need>20||Math.abs(need*10-Math.round(need*10))>1e-9||new Set(xs).size<4);
const s=sum(xs),so=[...xs].sort((u,v)=>u-v),nm=NOM();
return Object.assign(CXP("notes20",P("Les notes de "+nm+" (sur 20) : "+LST(xs)+". Le prochain contrôle compte double. Objectif : finir le trimestre avec une moyenne de "+M(Mg)+".",
[["a) Moyenne actuelle (au centième)",r2c(s/ 5),0.01],["b) Médiane actuelle",so[2]],["c) Note à obtenir au prochain contrôle",need]],
["Un contrôle qui compte double compte comme deux notes : il y aura 7 notes en tout.","Somme visée = "+M("7 \\cdot "+Mg)+" ; la note \\(x\\) vérifie "+M(D(s)+" + 2x = "+7*Mg)+"."],
"a) "+M("\\frac{"+D(s)+"}{5} "+eqa(s/ 5,r2c(s/ 5))+D(r2c(s/ 5)))+". b) Série triée : "+LST(so)+", médiane "+M(D(so[2]))+". c) "+M(D(s)+" + 2x = 7 \\cdot "+Mg+" = "+7*Mg)+", "+M("x = "+D(need))+".")),{fr:[10,11,12]});
},
()=>{
const[txt,lo,hi,u]=pk([["Un atelier relève le nombre de pièces produites chaque jour pendant une semaine (7 jours)",80,140,"pièces"],["Une boulangerie compte les croissants vendus chaque jour pendant une semaine (7 jours)",60,150,"croissants"],["Un cinéma compte les spectateurs de la séance du soir pendant une semaine (7 jours)",40,120,"spectateurs"]]);
let xs;do xs=Array.from({length:7},()=>ri(lo,hi));while(new Set(xs).size<6);
const m=sum(xs)/ 7,so=[...xs].sort((a,b)=>a-b),sd=sdev(xs);
return CXP("production",P(txt+" : "+LST(xs)+".",
[["a) Moyenne journalière ("+u+", au dixième)",r1(m),0.1],["b) Médiane ("+u+")",so[3]],["c) Écart-type ("+u+", au dixième)",r1(sd),0.1]],
["Moyenne = somme ÷ 7. Médiane : trie la série, c'est la 4e valeur.","Écart-type : racine carrée de la moyenne des carrés des écarts à la moyenne (calculatrice, mode statistique)."],
"a) "+M("\\frac{"+sum(xs)+"}{7} "+eqa(m,r1(m))+D(r1(m)))+". b) Série triée : "+LST(so)+", médiane "+M(so[3])+". c) "+M("\\sigma = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{7}} \\approx "+D(r1(sd)))+"."));
},
()=>{
let xs,Mg,need;do{xs=Array.from({length:7},()=>ri(25,90));Mg=ri(45,75);need=8*Mg-sum(xs);}while(need<30||need>110||new Set(xs).size<6||xs.includes(need));
const m=sum(xs)/ 7,so=[...xs].sort((a,b)=>a-b),nm=pk(["Une cycliste","Un cycliste","Une cyclotouriste","Un cycliste du club"]);
return CXP("velo",P(nm+" note les distances (km) parcourues lors de ses 7 sorties du mois : "+LST(xs)+".",
[["a) Distance moyenne d'une sortie (km, au dixième)",r1(m),0.1],["b) Distance médiane (km)",so[3]],["c) Distance à parcourir lors de la 8e sortie pour une moyenne de "+M(Mg)+" km sur les 8 sorties (km)",need]],
["Moyenne = somme ÷ 7. Médiane : 4e valeur de la série triée.","c) Les 8 sorties doivent totaliser 8 · "+Mg+" = "+8*Mg+" km."],
"a) "+M("\\frac{"+sum(xs)+"}{7} "+eqa(m,r1(m))+D(r1(m)))+" km. b) Série triée : "+LST(so)+", médiane "+M(so[3])+" km. c) "+M("8 \\cdot "+Mg+" - "+sum(xs)+" = "+need)+" km."));
});
ADD("statfreq","transport",
()=>{
const n=pk([50,60,80,100,120]);let e;do{e=Array.from({length:5},()=>ri(Math.round(n/ 9),Math.round(n/ 4.5)));}while(sum(e)>=n-n/ 9||sum(e)<=n-n/ 4.5||new Set(e).size<4);
e.push(n-sum(e));const c3=e[0]+e[1]+e[2],pair=e[1]+e[3]+e[5];
return CXP("de",P("On lance "+M(n)+" fois un dé à six faces. Effectifs des faces 1 à 6 : "+LST(e)+".",
[["a) Fréquence de la face 6 (%, au dixième)",r1((100*e[5])/ n),0.1],["b) Fréquence cumulée des faces 1 à 3 (%, au dixième)",r1((100*c3)/ n),0.1],["c) Nombre de lancers qui ont donné un nombre pair",pair]],
["Fréquence = effectif ÷ total, en % : multiplie par 100.","Fréquence cumulée : additionne les effectifs des faces 1, 2 et 3. Pairs : faces 2, 4 et 6."],
"a) "+M("\\frac{"+e[5]+"}{"+n+"} "+eqa((100*e[5])/ n,r1((100*e[5])/ n))+D(r1((100*e[5])/ n))+"\\,\\%")+". b) "+M("\\frac{"+e[0]+" + "+e[1]+" + "+e[2]+"}{"+n+"} = \\frac{"+c3+"}{"+n+"} "+eqa((100*c3)/ n,r1((100*c3)/ n))+D(r1((100*c3)/ n))+"\\,\\%")+". c) "+M(e[1]+" + "+e[3]+" + "+e[5]+" = "+pair)+"."));
},
()=>{
let n,a,b,c,d;do{n=pk([40,60,72,80,90,120]);a=ri(Math.ceil(n/ 8),Math.floor(n/ 3));b=ri(Math.ceil(n/ 8),Math.floor(n/ 4));c=ri(Math.ceil(n/ 10),Math.floor(n/ 4));d=n-a-b-c;}while(d<n/ 10||!Number.isInteger((c*360)/ n)||new Set([a,b,c,d]).size<4);
const DE={football:"du football",tennis:"du tennis",natation:"de la natation","athlétisme":"de l'athlétisme",basket:"du basket",escalade:"de l'escalade",volleyball:"du volleyball"};
const[sa,sb,sc,sd]=shuf(Object.keys(DE)).slice(0,4),cl=pk(["Un club omnisports","Un centre sportif","Une association sportive"]);
return CXP("sport",P(cl+" compte "+M(n)+" membres, chacun inscrit dans un seul sport : "+sa+" "+M(a)+", "+sb+" "+M(b)+", "+sc+" "+M(c)+", les autres font "+DE[sd]+".",
[["a) Nombre de membres qui font "+DE[sd],d],["b) Fréquence "+DE[sb]+" (%, au dixième)",r1((100*b)/ n),0.1],["c) Angle du secteur « "+sc+" » dans un diagramme circulaire (°)",(c*360)/ n]],
["a) Le total des effectifs vaut "+n+".","Fréquence = effectif ÷ total. Angle = fréquence · 360°."],
"a) "+M(n+" - "+a+" - "+b+" - "+c+" = "+d)+". b) "+M("\\frac{"+b+"}{"+n+"} "+eqa((100*b)/ n,r1((100*b)/ n))+D(r1((100*b)/ n))+"\\,\\%")+". c) "+M("\\frac{"+c+"}{"+n+"} \\cdot 360° = "+(c*360)/ n+"°")+"."));
});
ADD("quartiles","trajet",
()=>{
let s;do s=Array.from({length:15},()=>ri(250,520)).sort((a,b)=>a-b);while(new Set(s).size<14||s[11]-s[3]<40);
const[q1,m,q3]=QS(s);
return CXP("saut",P("Longueurs (cm) du meilleur saut en longueur de 15 élèves, dans l'ordre de passage : "+shuf(s).join(" ; ")+".",
[["a) Médiane (cm)",m],["b) Écart interquartile (cm)",q3-q1],["c) Étendue (cm)",s[14]-s[0]]],
["TRIE d'abord la série. 15 valeurs : la médiane est la 8e ; Q1 est la médiane des 7 premières (4e valeur), Q3 celle des 7 dernières (12e valeur).","Écart interquartile = Q3 − Q1. Étendue = plus grande − plus petite valeur."],
"Série triée : "+s.join(" ; ")+". a) "+M(m)+" cm. b) "+M("Q_1 = "+q1)+", "+M("Q_3 = "+q3)+" : "+M(q3+" - "+q1+" = "+(q3-q1))+" cm. c) "+M(s[14]+" - "+s[0]+" = "+(s[14]-s[0]))+" cm."));
},
()=>{
let s,q1,q3,ext;do{
const b=Array.from({length:10},()=>5*ri(12,50)).sort((x,y)=>x-y),o=b[8]+Math.ceil(1.5*(b[8]-b[2])/ 5)*5+5*ri(1,8);
s=[...b,o].sort((x,y)=>x-y);[q1,,q3]=QS(s);ext=s.filter((v)=>v>q3+1.5*(q3-q1)).length;
}while(new Set(s).size<9||q3-q1<30||s[10]>420);
return CXP("ecran",P("Temps d'écran (minutes) d'une journée, relevé par 11 adolescents : "+shuf(s).join(" ; ")+".",
[["a) Premier quartile "+M("Q_1")+" (min)",q1],["b) Troisième quartile "+M("Q_3")+" (min)",q3],["c) Combien de valeurs dépassent "+M("Q_3 + 1{,}5 \\cdot \\text{EIQ}")+" (valeurs extrêmes) ?",ext]],
["TRIE la série. 11 valeurs : médiane = 6e ; Q1 = médiane des 5 premières (3e valeur) ; Q3 = médiane des 5 dernières (9e valeur).","EIQ = Q3 − Q1 ; seuil = Q3 + 1,5 · EIQ."],
"Série triée : "+s.join(" ; ")+". a) "+M("Q_1 = "+q1)+". b) "+M("Q_3 = "+q3)+". c) "+M("\\text{EIQ} = "+(q3-q1))+", seuil "+M(q3+" + 1{,}5 \\cdot "+(q3-q1)+" = "+D(q3+1.5*(q3-q1)))+" : "+M(ext)+" valeur"+(ext>1?"s":"")+"."));
});
ADD("triaire","terrain",
()=>{
const a=ri(60,140)/ 10,b=ri(30,60)/ 10,g=ri(70,95),A=0.5*a*b*Math.sin(rad(g)),c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(rad(g))),be=deg(Math.acos((b*b+c*c-a*a)/(2*b*c)));
return CXP("voile",P("La grand-voile d'un voilier est un triangle : le long du mât, elle mesure "+M(D(a)+" \\text{ m}")+", le long de la bôme "+M(D(b)+" \\text{ m}")+", et le mât et la bôme forment un angle de "+M(g+"°")+".",
[["a) Aire de la voile (m², au dixième)",r1(A),0.1],["b) Longueur du troisième côté, la chute (m, au centième)",r2c(c),0.01],["c) Angle entre la chute et la bôme (°, au dixième)",r1(be),0.1]],
["Aire : \\(\\mathcal{A} = \\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin\\gamma\\), avec l'angle compris entre les deux côtés connus.","b) Théorème du cosinus. c) Théorème du cosinus encore (ou du sinus) : l'angle cherché est en face du côté du mât."],
"a) "+M("\\frac{1}{2} \\cdot "+D(a)+" \\cdot "+D(b)+" \\cdot \\sin "+g+"° \\approx "+D(r1(A)))+" m². b) "+M("c^2 = "+D(a)+"^2 + "+D(b)+"^2 - 2 \\cdot "+D(a)+" \\cdot "+D(b)+" \\cdot \\cos "+g+"°")+", "+M("c \\approx "+D(r2c(c)))+" m. c) "+M("\\cos\\beta = \\frac{b^2 + c^2 - a^2}{2bc}")+", "+M("\\beta \\approx "+D(r1(be))+"°")+"."));
},
()=>{
let a,b,g;do{a=5*ri(4,16);b=5*ri(4,16);g=ri(35,80);}while(a===b);
const A=a*b*Math.sin(rad(g)),dp=Math.sqrt(a*a+b*b-2*a*b*Math.cos(rad(g))),dg=Math.sqrt(a*a+b*b+2*a*b*Math.cos(rad(g)));
return CXP("plaque",P("Une tôle a la forme d'un parallélogramme de côtés "+M(a+" \\text{ cm}")+" et "+M(b+" \\text{ cm}")+" ; l'angle aigu entre ces côtés mesure "+M(g+"°")+".",
[["a) Aire de la tôle (cm², à l'unité)",r0(A),1],["b) Petite diagonale (cm, au dixième)",r1(dp),0.1],["c) Grande diagonale (cm, au dixième)",r1(dg),0.1]],
["Une diagonale coupe le parallélogramme en deux triangles égaux : aire = 2 · ½ · a · b · sin α.","Petite diagonale : théorème du cosinus avec l'angle aigu ; grande diagonale : avec l'angle obtus, 180° − "+g+"°."],
"a) "+M(a+" \\cdot "+b+" \\cdot \\sin "+g+"° \\approx "+nb(r0(A)))+" cm². b) "+M("\\sqrt{"+a+"^2 + "+b+"^2 - 2 \\cdot "+a+" \\cdot "+b+" \\cos "+g+"°} \\approx "+D(r1(dp)))+" cm. c) "+M("\\sqrt{"+a+"^2 + "+b+"^2 - 2 \\cdot "+a+" \\cdot "+b+" \\cos "+(180-g)+"°} \\approx "+D(r1(dg)))+" cm."));
});

ADD("droites","perpendiculaire",
()=>{
let p,q,A,k,xc,m,h;do{[p,q]=pk([[1,2],[3,2],[-1,2],[-3,2],[2,3],[-2,3],[1,3],[-1,3],[3,4],[-3,4],[2,1],[-3,1]]);A=[ri(-6,4),ri(-5,5)];k=pk([1,2]);xc=ri(-8,9);m=p/ q;h=+(A[1]-m*A[0]).toFixed(10);}while(xc===A[0]||xc===A[0]+k*q||h===0||Math.abs(A[0]+k*q)>9);
const B=[A[0]+k*q,A[1]+k*p],yc=+(m*xc+h).toFixed(10);
return CXP("alignes",P("Un géomètre plante des piquets. Dans un repère (unité : 1 m), "+M("A"+PT(A))+" et "+M("B"+PT(B))+". Un troisième piquet "+M("C")+" a pour abscisse "+M(xc)+".",
[["a) Pente de la droite "+M("(AB)")+" (fraction acceptée)",m],["b) Ordonnée à l'origine de "+M("(AB)")+" (fraction acceptée)",h],["c) Ordonnée de "+M("C")+" pour que "+M("A")+", "+M("B")+" et "+M("C")+" soient alignés (fraction acceptée)",yc]],
["Pente = \\((y_B − y_A) ÷ (x_B − x_A)\\).","Ordonnée à l'origine : remplace les coordonnées de A dans y = mx + h. c) C est sur (AB) : \\(y_C = m · "+tT(xc)+" + h\\)."],
"a) "+M("m = \\frac{"+B[1]+" - "+pr(A[1])+"}{"+B[0]+" - "+pr(A[0])+"} = "+fx(m))+". b) "+M(A[1]+" = "+fx(m)+" \\cdot "+pr(A[0])+" + h")+", "+M("h = "+fx(h))+". c) "+M("y_C = "+fx(m)+" \\cdot "+pr(xc)+" "+(h<0?"- "+fx(-h):"+ "+fx(h))+" = "+fx(yc))+"."));
},
()=>{
let m,A,B,E,he;do{m=pk([1,-1,2,-2,3,-3,0.5,-0.5]);A=[ri(-6,2),ri(-5,5)];const k=m===0.5||m===-0.5?2*ri(2,4):ri(2,5);B=[A[0]+k,A[1]+m*k];E=[ri(-6,7),ri(-6,7)];he=E[1]-m*E[0];}while(he===0||Math.abs(he-(A[1]-m*A[0]))<2||!Number.isInteger(B[1]));
return CXP("plan",P("Sur le plan d'un quartier (unité : 10 m), une route rectiligne passe par "+M("A"+PT(A))+" et "+M("B"+PT(B))+". On trace une piste cyclable parallèle à cette route, qui passe par l'école "+M("E"+PT(E))+".",
[["a) Pente de la route (fraction acceptée)",m],["b) Ordonnée à l'origine de la piste cyclable (fraction acceptée)",he],["c) Abscisse du point où la piste coupe l'axe des abscisses (fraction acceptée)",-he/ m]],
["Deux droites parallèles ont la même pente.","La piste : y = "+(m===-1?"−":m===1?"":fxT(m))+"x + h, et E est dessus. c) Résous "+(m===-1?"−":m===1?"":fxT(m))+"x + h = 0."],
"a) "+M("\\frac{"+B[1]+" - "+pr(A[1])+"}{"+B[0]+" - "+pr(A[0])+"} = "+fx(m))+". b) "+M(E[1]+" = "+fx(m)+" \\cdot "+pr(E[0])+" + h")+" : "+M("h = "+fx(he))+". c) "+M(fx(m)+"x "+(he<0?"- "+fx(-he):"+ "+fx(he))+" = 0 \\iff x = "+fx(-he/ m))+"."));
});
ADD("droitesinter","location",
()=>{
let Dk,v1,v2,d;do{Dk=ri(30,70);v1=ri(14,24);v2=ri(14,24);d=pk([0.25,0.5,0.75]);}while(v1===v2||Dk<v2*d+10);
const t=(Dk+v2*d)/(v1+v2),xr=v1*t,[n1,n2]=shuf(["Léa","Noé","Inès","Hugo","Lina","Elias"]).slice(0,2),mn=d*60;
return CXP("rencontre",P("Deux villages A et B sont reliés par une route de "+M(Dk)+" km. À 9 h, "+n1+" part de A vers B à vélo, à "+M(v1)+" km/h. À 9 h "+mn+", "+n2+" part de B vers A à "+M(v2)+" km/h. On note "+M("t")+" le temps (h) écoulé depuis 9 h.",
[["a) Distance de "+n2+" à A à 10 h (km, au dixième)",r1(Dk-v2*(1-d)),0.1],["b) Instant de la rencontre : valeur de "+M("t")+" (h, au centième)",r2c(t),0.01],["c) Distance du point de rencontre au village A (km, au dixième)",r1(xr),0.1]],
["Distance à A : "+n1+" : "+M("d_1(t) = "+v1+"t")+" ; "+n2+" : "+M("d_2(t) = "+D(Dk)+" - "+v2+"(t - "+D(d)+")")+", pour "+M("t \\ge "+D(d))+".","Ils se rencontrent quand \\(d_1(t) = d_2(t)\\) : intersection de deux droites."],
"a) "+M("d_2(1) = "+Dk+" - "+v2+" \\cdot "+D(1-d)+" = "+D(r1(Dk-v2*(1-d))))+" km. b) "+M(v1+"t = "+Dk+" - "+v2+"(t - "+D(d)+") \\iff "+(v1+v2)+"t = "+D(Dk+v2*d))+", "+M("t "+eqa(t,r2c(t))+D(r2c(t)))+" h. c) "+M(v1+" \\cdot \\frac{"+D(Dk+v2*d)+"}{"+(v1+v2)+"} "+eqa(xr,r1(xr))+D(r1(xr)))+" km."));
},
()=>{
let A,B,m1,m2,h2,xi;do{A=[ri(-5,3),ri(-5,5)];m1=pk([1,-1,2,-2,3,0.5,-0.5]);const k=Math.abs(m1)===0.5?2*ri(1,3):ri(2,4);B=[A[0]+k,A[1]+m1*k];m2=R.nz(-3,3);xi=ri(-6,6);h2=(m1-m2)*xi+(A[1]-m1*A[0]);}while(m2===m1||h2===0||!Number.isInteger(h2)||!Number.isInteger(B[1])||xi===A[0]||xi===B[0]);
const h1=A[1]-m1*A[0],yi=m1*xi+h1;
return CXP("repere",P("La droite "+M("d")+" passe par "+M("A"+PT(A))+" et "+M("B"+PT(B))+" ; la droite "+M("e")+" a pour équation "+M("y = "+cfD(m2)+"x "+(h2<0?"- "+-h2:"+ "+h2))+".",
[["a) Pente de "+M("d")+" (fraction acceptée)",m1],["b) Abscisse du point d'intersection de "+M("d")+" et "+M("e"),xi],["c) Ordonnée de ce point (fraction acceptée)",yi]],
["Pente de d = \\((y_B − y_A) ÷ (x_B − x_A)\\) ; puis h avec A : y = mx + h.","Point d'intersection : égale les deux expressions de y et résous en x."],

"a) "+M("m = "+fx(m1))+", "+M("d : y = "+lnT(m1,h1))+". b) "+M(lnT(m1,h1)+" = "+lnT(m2,h2))+" : "+M("x = "+xi)+". c) "+M("y = "+(m2===1?"":m2===-1?"-":cfD(m2)+" \\cdot ")+pr(xi)+" "+(h2<0?"- "+-h2:"+ "+h2)+" = "+fx(yi))+"."));
});

ADD("trigassoc","sinus",
()=>{
const v=ri(15,92)/ 100,quad=pk([2,3,4]),f=pk(["sin","cos"]),ref=deg(f==="sin"?Math.asin(v):Math.acos(v));
const al=quad===2?180-ref:quad===3?180+ref:360-ref,sv=Math.sin(rad(al)),cv=Math.cos(rad(al)),given=f==="sin"?sv:cv,other=f==="sin"?cv:sv,of=f==="sin"?"cos":"sin";
const zone={2:"]90° ; 180°[",3:"]180° ; 270°[",4:"]270° ; 360°["}[quad];
return CXP("reference",P("On sait que "+M("\\"+f+"\\alpha = "+D(+given.toFixed(2)))+" et que "+M("\\alpha \\in "+zone)+".",
[["a) Angle de référence (aigu, °, au dixième)",r1(ref),0.1],["b) "+M("\\alpha")+" (°, au dixième)",r1(al),0.1],["c) "+M("\\"+of+"\\alpha")+" (au centième)",r2c(other),0.01]],
["L'angle de référence est l'angle aigu dont le "+f+" vaut "+T(v)+" (sans le signe) : arc"+f+" à la calculatrice.","Place α dans le bon quadrant ("+zone+"), puis le signe de "+of+" α dépend de ce quadrant."],
"a) "+M("\\text{arc"+f+"}("+D(v)+") \\approx "+D(r1(ref))+"°")+". b) "+M("\\alpha = "+(quad===2?"180° - ":quad===3?"180° + ":"360° - ")+D(r1(ref))+"° \\approx "+D(r1(al))+"°")+". c) "+M("\\"+of+"\\alpha \\approx "+D(r2c(other)))+"."));
},
()=>{
const[p,q,h]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),s=h<=13?pk([4,5,6,8]):h<=25?pk([2,3]):1,L=h*s,quad=pk([2,3]),sw=pk([true,false]);
const[ps,qs]=sw?[q,p]:[p,q],hy=(quad===2?1:-1)*ps*s,al=quad===2?180-deg(Math.asin(ps/ h)):180+deg(Math.asin(ps/ h));
return CXP("bras",P("Le bras d'un robot de soudure, long de "+M(L)+" cm, tourne autour d'un axe "+M("O")+". La pince est repérée par l'angle "+M("\\alpha")+" compté depuis l'horizontale droite, dans le sens inverse des aiguilles d'une montre. Elle se trouve à gauche de l'axe, "+M(Math.abs(hy))+" cm "+(hy>0?"au-dessus":"au-dessous")+" de "+M("O")+".",
[["a) "+M("\\sin\\alpha")+" (fraction)",hy/ L],["b) "+M("\\cos\\alpha")+" (fraction)",-qs/ h],["c) "+M("\\alpha")+" (°, au dixième)",r1(al),0.1]],
["La pince est au point \\((L\\cos\\alpha\\,;\\,L\\sin\\alpha)\\), avec "+M("L = "+L)+" cm : \\(\\sin\\alpha = \\text{hauteur} \\div L\\).","À gauche de l'axe : \\(\\cos\\alpha < 0\\) (Pythagore pour sa valeur). \\(\\alpha\\) est dans le "+(quad===2?"2e":"3e")+" quadrant."],
"a) "+M("\\sin\\alpha = \\frac{"+hy+"}{"+L+"} = "+(hy<0?"-":"")+frac(ps,h))+". b) "+M("\\cos^2\\alpha = 1 - "+frac(ps*ps,h*h))+", "+M("\\cos\\alpha = -"+frac(qs,h))+". c) "+M("\\alpha = "+(quad===2?"180° - ":"180° + ")+"\\arcsin"+frac(ps,h)+" \\approx "+D(r1(al))+"°")+"."));
});
ADD("trigeq2",["roue","maree"],
()=>{
let Tn,Tx,hm,t1,S;do{Tn=ri(10,20);Tx=Tn+ri(8,16);hm=pk([14,15,16]);t1=ri(6,22);S=ri(Tn+2,Tx-2);}while(Math.abs(S-(Tn+Tx)/ 2)<1||(t1-hm)%6===0);
const d=(Tn+Tx)/ 2,A=(Tx-Tn)/ 2,T1=d+A*Math.cos(rad(15*(t1-hm))),dur=(2*deg(Math.acos((S-d)/ A)))/ 15;
return CXP("temperature",P("Un jour d'été, la température varie entre "+M(Tn+"\\,°\\text{C}")+" et "+M(Tx+"\\,°\\text{C}")+", avec le maximum à "+M(hm)+" h. On modélise par "+M("T(t) = "+D(d)+" + "+D(A)+"\\cos\\big(15(t - "+hm+")\\big)")+" ("+M("t")+" en heures, angle en degrés).",
[["a) Température à "+t1+" h (°C, au dixième)",r1(T1),0.1],["b) Heure du minimum (h, entre 0 et 24)",(hm+12)%24],["c) Pendant combien d'heures la température dépasse-t-elle "+M(S+"\\,°\\text{C}")+" ? (h, au dixième)",r1(dur),0.1]],
["Remplace \\(t\\) par "+M(t1)+". Période : \\(360 \\div 15 = 24\\) h ; le minimum est une demi-période après le maximum.",M("T(t) \\ge "+D(S)+" \\iff \\cos(15(t - "+hm+")) \\ge ("+D(S)+" - "+D(d)+") \\div "+D(A))+". Avec "+M("\\theta = \\arccos(\\ldots)")+", "+M("15(t - "+hm+")")+" est entre \\(-\\theta\\) et \\(\\theta\\)."],
"a) "+M("T("+t1+") = "+D(d)+" + "+D(A)+"\\cos("+15*(t1-hm)+"°) \\approx "+D(r1(T1)))+" °C. b) "+M(hm+" + 12 = "+(hm+12))+(hm+12>=24?", soit "+M((hm+12)%24)+" h":" h")+". c) "+M("\\cos\\theta = \\frac{"+S+" - "+D(d)+"}{"+D(A)+"}")+", "+M("\\theta \\approx "+D(r2c(deg(Math.acos((S-d)/ A))))+"°")+" : durée "+M("\\frac{2\\theta}{15} \\approx "+D(r1(dur)))+" h."));
});

ADD("fracrat","evidence",
()=>{
let k,p,v,ks;do{k=ri(2,7);p=R.nz(-8,8);v=ri(-6,8);ks=pk([1,-1])*k;}while(Math.abs(p)===k||v===ks||v===-ks||v+ks===0||v===k||v===-k||v===p);
const b=-(ks+p),c=ks*p,F=(v-p)/(v+ks);
return CXP("trinome",P("On étudie "+M("F(x) = \\frac{"+poly([1,b,c])+"}{x^2 - "+k*k+"}")+".",
[["a) Produit des deux valeurs interdites",-k*k],["b) "+M("F("+v+")")+" (fraction)",F],["c) Solution de "+M("F(x) = 0"),p]],
["Valeurs interdites : "+M("x^2 - "+k*k+" = 0")+". Le numérateur s'annule aussi en "+M(ks)+" : factorise-le.",M("F(x) = \\frac{("+xm(ks)+")("+xm(p)+")}{("+xm(k)+")("+xm(-k)+")} = \\frac{"+xm(p)+"}{"+xm(-ks)+"}")+" pour "+M("x \\ne "+ks)+". c) "+ks+" est interdit : il ne compte pas."],
"Valeurs interdites "+M("-"+k)+" et "+M(k)+" : a) "+M(-k*k)+". "+M("F(x) = \\frac{("+xm(ks)+")("+xm(p)+")}{("+xm(k)+")("+xm(-k)+")} = \\frac{"+xm(p)+"}{"+xm(-ks)+"}")+" pour "+M("x \\neq "+ks)+". b) "+M("F("+v+") = "+fx(F))+". c) "+M("x = "+p)+"."));
},
()=>{
let a,b,kk,xs;do{a=R.nz(-7,7);b=R.nz(-7,7);kk=pk([2,3,-1,-2,0.5]);xs=a/(1-kk);}while(Math.abs(a)===Math.abs(b)||a===-b||b===0||!Number.isInteger(xs)||xs===0||xs===-b||xs===-a);
const v=pk([1,2,3,4,-3].filter((t)=>t!==0&&t!==-a&&t!==-b)),G=(v-a)/ v;
return CXP("produit",P("On étudie "+M("G(x) = \\frac{x^2 - "+a*a+"}{x^2 "+(b<0?"- "+-b:"+ "+b)+"x} \\cdot \\frac{"+xm(-b)+"}{"+xm(-a)+"}")+".",
[["a) Nombre de valeurs interdites",3],["b) "+M("G("+v+")")+" (fraction)",G],["c) Solution de "+M("G(x) = "+fx(kk)),xs]],
["Valeurs interdites : x² "+(b<0?"− ":"+ ")+(Math.abs(b)===1?"":Math.abs(b))+"x = x("+xmT(-b)+") et "+xmT(-a)+" s'annulent.","x² − "+a*a+" = ("+xmT(a)+")("+xmT(-a)+") : simplifie, G(x) = ("+xmT(a)+") ÷ x. c) Produit en croix, puis vérifie que la solution n'est pas interdite."],
"Valeurs interdites "+M("0")+", "+M(-b)+" et "+M(-a)+" : a) 3. "+M("G(x) = \\frac{("+xm(a)+")("+xm(-a)+")}{x("+xm(-b)+")} \\cdot \\frac{"+xm(-b)+"}{"+xm(-a)+"} = \\frac{"+xm(a)+"}{x}")+". b) "+M("G("+v+") = "+fx(G))+". c) "+M(xm(a)+" = "+fx(kk)+"x \\iff x = "+xs)+" (pas interdite)."));
});

ADD("vabs","droite",
()=>{
const T0=pk([4,6,18,19,20,21,22]),e=pk([0.5,1,1.5,2]),lieu=T0<10?pk(["Une chambre froide","Un local frigorifique"]):pk(["Une serre","Un local de serveurs","Un atelier de peinture"]);
let ms;do ms=Array.from({length:6},()=>r1(T0+(e*R.nz(-25,25))/ 10));while(new Set(ms).size<6||ms.some((m)=>m<=0||Math.abs(Math.abs(m-T0)-e)<1e-9));
const out=ms.filter((m)=>Math.abs(m-T0)>e).length;
return CXP("thermostat",P(lieu+" doit rester à "+M(T0+"\\,°\\text{C}")+" à "+M(D(e))+" °C près : la température "+M("t")+" doit vérifier "+M("|t - "+T0+"| \\leq "+D(e))+". Relevés de la journée : "+LST(ms)+" °C.",
[["a) Température minimale permise (°C)",r1(T0-e)],["b) Température maximale permise (°C)",r1(T0+e)],["c) Combien de relevés sont hors tolérance ?",out]],
["|t − "+T0+"| est la distance entre t et "+T0+" : elle doit valoir au plus "+T(e)+".","c) Pour chaque relevé, calcule l'écart à "+T0+" °C."],
"a) "+M(T0+" - "+D(e)+" = "+D(r1(T0-e)))+" °C. b) "+M(T0+" + "+D(e)+" = "+D(r1(T0+e)))+" °C. c) "+M(out)+" relevé"+(out>1?"s":"")+" en dehors de "+M("["+D(r1(T0-e))+" ; "+D(r1(T0+e))+"]")+"."));
},
()=>{
let a,b,c;do{a=pk([2,3,4,5]);b=R.nz(-12,12);c=ri(2,15);}while(b%a===0&&c%a===0);
const x1=(b-c)/ a,x2=(b+c)/ a,nI=cntInt((x)=>Math.abs(a*x-b)<c,-40,40);
return CXP("equation",P("On étudie "+M("|"+a+"x "+(b<0?"+ "+-b:"- "+b)+"| = "+c)+".",
[["a) Plus petite solution (fraction acceptée)",x1],["b) Plus grande solution (fraction acceptée)",x2],["c) Combien d'entiers "+M("x")+" vérifient "+M("|"+a+"x "+(b<0?"+ "+-b:"- "+b)+"| < "+c)+" ?",nI]],
["\\(|A| = "+c+" \\iff A = "+c+"\\) ou \\(A = -"+c+"\\).","c) \\(|A| < "+c+" \\iff -"+c+" < A < "+c+"\\) : les x sont strictement entre les deux solutions."],
M(a+"x "+(b<0?"+ "+-b:"- "+b)+" = -"+c)+" ou "+M(a+"x "+(b<0?"+ "+-b:"- "+b)+" = "+c)+" : a) "+M("x = "+fx(x1))+". b) "+M("x = "+fx(x2))+". c) Entiers strictement entre "+M(fx(x1))+" et "+M(fx(x2))+" : "+M(nI)+"."));
});
ADD("eqparam","delta",
()=>{
let a,v,w;do{a=R.nz(-6,6);v=R.nz(-8,8);w=R.nz(-10,10);}while(v===a||v===-a||w-a===a||w===2*a||w-a===0||v+a===0);
return CXP("lineaire",P("On étudie l'équation "+M("(m "+(a<0?"+ "+-a:"- "+a)+")x = m^2 - "+a*a)+", d'inconnue "+M("x")+" ("+M("m")+" est un paramètre).",
[["a) Valeur de "+M("m")+" pour laquelle tout nombre "+M("x")+" est solution",a],["b) Solution pour "+M("m = "+v),v+a],["c) Valeur de "+M("m")+" pour que la solution soit "+M("x = "+w),w-a]],
["m² − "+a*a+" = (m "+(a<0?"+ "+-a:"− "+a)+")(m "+(a<0?"− "+-a:"+ "+a)+") : si m "+(a<0?"+ "+-a:"− "+a)+" ≠ 0, on peut diviser.","Si m = "+a+", l'équation devient 0 · x = 0."],
"a) "+M("m = "+a)+" : "+M("0 \\cdot x = 0")+", vrai pour tout x. Sinon "+M("x = m "+(a<0?"- "+-a:"+ "+a))+". b) "+M(v+(a<0?" - "+-a:" + "+a)+" = "+(v+a))+". c) "+M("m "+(a<0?"- "+-a:"+ "+a)+" = "+w+" \\iff m = "+(w-a))+"."));
},
()=>{
let s,d,s3;do{s=2*ri(3,10);d=2*ri(1,4);s3=3*ri(2,6);}while(d>=s);
const m1=(s*s-d*d)/ 4,xg=(s+d)/ 2,m2=(2*s3*s3)/ 9;
return CXP("ecart",P("On étudie l'équation "+M("x^2 - "+s+"x + m = 0")+" ("+M("m")+" est un paramètre). On veut que ses deux solutions diffèrent de "+M(d)+".",
[["a) Valeur de "+M("m"),m1],["b) La plus grande solution dans ce cas",xg],["c) Pour l'équation "+M("x^2 - "+s3+"x + m = 0")+" : valeur de "+M("m")+" pour qu'une solution soit le double de l'autre",m2]],
["Les solutions sont ("+s+" ± √Δ) ÷ 2 : leur écart vaut √Δ, avec Δ = "+s*s+" − 4m.","c) Si les solutions sont x et \\(2x\\) : \\(x + 2x = "+s3+"\\) et \\(x \\cdot 2x = m\\) (somme et produit des solutions)."],
"a) "+M("\\sqrt{"+s*s+" - 4m} = "+d+" \\iff "+s*s+" - 4m = "+d*d+" \\iff m = "+m1)+". b) "+M("\\frac{"+s+" + "+d+"}{2} = "+xg)+". c) "+M("3x = "+s3)+", "+M("x = "+s3/ 3)+", "+M("m = "+s3/ 3+" \\cdot "+(2*s3)/ 3+" = "+m2)+"."));
});
TAGS("cart","triangle");
ADDX("cart",
()=>{
let Rf,L,S;do{Rf=[ri(-9,4),ri(-8,6)];L=[ri(-6,9),ri(-8,8)];S=[ri(-9,9),ri(-8,9)];}while((L[0]-Rf[0])%2||(L[1]-Rf[1])%2||Math.hypot(S[0]-Rf[0],S[1]-Rf[1])<5||Math.hypot(L[0]-Rf[0],L[1]-Rf[1])<5||[Rf,L,S].some((p)=>p[0]===0||p[1]===0));
const Mi=[(Rf[0]+L[0])/ 2,(Rf[1]+L[1])/ 2],dRS=Math.hypot(S[0]-Rf[0],S[1]-Rf[1]),dSM=Math.hypot(S[0]-Mi[0],S[1]-Mi[1]);
return CXP("carte",P("Sur la carte d'une région de montagne (repère orthonormé, unité : 1 km), le refuge est en "+M("R"+PT(Rf))+", le lac en "+M("L"+PT(L))+" et le sommet en "+M("S"+PT(S))+".",
[["a) Distance à vol d'oiseau entre le refuge et le sommet (km, au dixième)",r1(dRS),0.1],["b) Coordonnées du milieu "+M("M")+" de "+M("[RL]")+", où l'on installe un abri (« x ; y »)",PAIR(Mi[0],Mi[1])],["c) Distance de l'abri au sommet (km, au dixième)",r1(dSM),0.1]],
["Distance : \\(\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).","Milieu : moyenne des abscisses, moyenne des ordonnées."],
"a) "+M("\\sqrt{"+(S[0]-Rf[0])**2+" + "+(S[1]-Rf[1])**2+"} \\approx "+D(r1(dRS)))+" km. b) "+M("M"+PT(Mi))+". c) "+M("\\sqrt{"+D((S[0]-Mi[0])**2)+" + "+D((S[1]-Mi[1])**2)+"} \\approx "+D(r1(dSM)))+" km."));
},
()=>{
let Mi,w,t;do{Mi=[ri(-4,4),ri(-4,4)];w=[R.nz(-3,3),R.nz(-3,3)];t=pk([1,2,-1,-2]);}while(Math.abs(w[0])===Math.abs(w[1]));
const B=[Mi[0]+w[0],Mi[1]+w[1]],C=[Mi[0]-w[0],Mi[1]-w[1]],A=[Mi[0]-t*w[1],Mi[1]+t*w[0]];
const AB=Math.hypot(B[0]-A[0],B[1]-A[1]),BC=2*Math.hypot(...w),h=Math.abs(t)*Math.hypot(...w),Ai=Math.abs(t)*(w[0]**2+w[1]**2);
return CXP("isocele",P("On donne "+M("A"+PT(A))+", "+M("B"+PT(B))+" et "+M("C"+PT(C))+".",
[["a) Longueur "+M("AB")+" (au centième)",r2c(AB),0.01],["b) Longueur "+M("AC")+" (au centième)",r2c(AB),0.01],["c) Aire du triangle "+M("ABC"),Ai]],
["Calcule AB et AC : le triangle est isocèle en A. La hauteur issue de A tombe alors au milieu de [BC].","Aire = BC · AH ÷ 2, avec H le milieu de [BC]."],
"a) "+M("AB = \\sqrt{"+(B[0]-A[0])**2+" + "+(B[1]-A[1])**2+"} \\approx "+D(r2c(AB)))+". b) "+M("AC = \\sqrt{"+(C[0]-A[0])**2+" + "+(C[1]-A[1])**2+"} \\approx "+D(r2c(AB)))+" : isocèle en A. c) "+M("H"+PT(Mi))+", "+M("BC = \\sqrt{"+4*(w[0]**2+w[1]**2)+"}")+", "+M("AH = \\sqrt{"+t*t*(w[0]**2+w[1]**2)+"}")+", aire "+M("\\frac{BC \\cdot AH}{2} = "+nb(Ai))+"."));
});
TAGS("expo","demivie");
ADDX("expo",
()=>{
const P0=1000*ri(18,45),r=pk([10,12,15,18,20]),n=ri(3,8),q=1-r/ 100,Vn=P0*q**n;
let nh=1;while(q**nh>=0.5)nh++;
return CXP("depreciation",P("Une voiture neuve coûte "+M(nb(P0))+" CHF. Chaque année, elle perd "+M(r+"\\,\\%")+" de sa valeur.",
[["a) Valeur après "+n+" ans (CHF, à l'unité)",r0(Vn),1],["b) Au bout de combien d'années entières vaut-elle pour la première fois moins de la moitié de son prix neuf ?",nh],["c) Perte totale après "+n+" ans, en % du prix neuf (au dixième)",r1(100*(1-q**n)),0.1]],
["Perdre "+r+" % chaque année, c'est multiplier par "+M(D(q))+" chaque année : "+M("V(n) = "+nb(P0)+" \\cdot "+D(q)+"^n")+".","b) Calcule "+M(D(q)+"^n")+" pour \\(n = 1, 2, 3\\)… jusqu'à passer sous 0,5. c) \\(1 - "+D(q)+"^{"+n+"}\\)."],
"a) "+M(nb(P0)+" \\cdot "+D(q)+"^{"+n+"} \\approx "+nb(r0(Vn)))+" CHF. b) "+M(D(q)+"^{"+(nh-1)+"} \\approx "+D(+(q**(nh-1)).toFixed(3)))+" et "+M(D(q)+"^{"+nh+"} \\approx "+D(+(q**nh).toFixed(3)))+" : "+M(nh)+" ans. c) "+M("1 - "+D(q)+"^{"+n+"} \\approx "+D(r1(100*(1-q**n))/ 100))+", soit "+M(D(r1(100*(1-q**n)))+"\\,\\%")+"."));
},
()=>{
const V0=50*ri(4,40),k=pk([2,3]),d=ri(3,6),Vd=V0*k**d;
let j=0;while(V0*k**j<1e6)j++;
return CXP("vues",P("Une vidéo a "+M(nb(V0))+" vues le jour de sa mise en ligne (jour 0). Pendant les jours qui suivent, le nombre total de vues est multiplié par "+M(D(k))+" chaque jour.",
[["a) Nombre total de vues au jour "+d,Vd],["b) Premier jour où la vidéo dépasse 1 million de vues",j],["c) Par combien le nombre de vues est-il multiplié en une semaine ?",k**7]],
[M("V(n) = "+nb(V0)+" \\cdot "+D(k)+"^n")+", avec \\(n\\) le numéro du jour.","b) Essaie des valeurs de \\(n\\) (ou résous avec les logarithmes) : \\(V(n) > 1\\text{'}000\\text{'}000\\). c) Sept jours : "+M(D(k)+"^7")+"."],
"a) "+M(nb(V0)+" \\cdot "+D(k)+"^{"+d+"} "+eqa(Vd,r0(Vd))+nb(r0(Vd)))+". b) "+M("V("+(j-1)+") \\approx "+nb(r0(V0*k**(j-1))))+" et "+M("V("+j+") \\approx "+nb(r0(V0*k**j)))+" : jour "+M(j)+". c) "+M(D(k)+"^7 "+eqa(k**7,r0(k**7))+nb(r0(k**7)))+"."));
});
if(PROB.log)PROB.log=TAGX(PROB.log,"capital");
TAGS("log","doublement");
ADDX("log",
()=>{
const c=pk([2,3,4,5,6,8]),n=ri(3,6),dm=ri(1,3),m=ri(30,55)/ 10,k=pk([5,20,50,200,500]),Mg=Math.log10(c)+n;
return CXP("seisme",P("La magnitude d'un séisme vaut "+M("M = \\log\\frac{A}{A_0}")+", où "+M("A")+" est l'amplitude mesurée par le sismographe et "+M("A_0")+" une amplitude de référence.",
[["a) Magnitude d'un séisme d'amplitude "+M("A = "+c+" \\cdot 10^{"+n+"} A_0")+" (au dixième)",r1(Mg),0.1],["b) Un séisme a une magnitude plus grande de "+M(dm)+" qu'un autre : son amplitude est combien de fois plus grande ?",10**dm],
["c) Magnitude d'un séisme d'amplitude "+M(k)+" fois plus grande qu'un séisme de magnitude "+M(D(m))+" (au dixième)",r1(m+Math.log10(k)),0.1]],
["\\(\\log(a \\cdot 10^n) = \\log a + n\\).","b) Une magnitude de plus = amplitude multipliée par 10. c) \\(\\log(k \\cdot A) = \\log k + \\log A\\)."],
"a) "+M("\\log("+c+" \\cdot 10^{"+n+"}) = \\log "+c+" + "+n+" \\approx "+D(r1(Mg)))+". b) "+M("10^{"+dm+"} = "+nb(10**dm))+" fois. c) "+M(D(m)+" + \\log "+k+" \\approx "+D(r1(m+Math.log10(k))))+"."));
});

for(const id of["stats","statfreq","quartiles","triaire","droites","droitesinter","trigassoc","trigeq2","fracrat","vabs","eqparam","cart","expo","log"]){
if(OUT[id])OUT[id]=OUT[id].map((f)=>()=>RFIX(f()));
for(const S of[PROB_EXTRA,PROBX])if(S&&S[id]&&!OUT[id])S[id]=S[id].map((f)=>()=>RFIX(f()));
if(PROB[id]&&!OUT[id]){const f0=PROB[id];PROB[id]=()=>RFIX(f0());}
}


if(typeof PROB!=="undefined"&&PROB.pct&&!OUT.pct){
const pct0=PROB.pct;
const PC=(cx,quoi,fin,intro,up,dn,P0)=>{const p1=P0*(1+up/ 100),p2=p1*(1-dn/ 100),glob=(p2/ P0-1)*100;
return CXP(cx,Object.assign(P(intro,[["a) "+quoi+" après la hausse (CHF)",+p1.toFixed(6)],["b) "+quoi+" "+fin+" (CHF)",+p2.toFixed(6)],["c) Variation globale en % (négative si baisse)",+glob.toFixed(6),0.01]],
["Les pourcentages successifs se multiplient : on ne les additionne pas.","Multiplie par "+T(1+up/ 100)+" puis par "+T(1-dn/ 100)+" ; variation globale = (prix final / prix initial − 1) · 100."],
"a) "+M(nb(P0)+" \\cdot "+D(1+up/ 100)+" = "+CHF(p1))+". b) "+M(CHF(p1)+" \\cdot "+D(1-dn/ 100)+" = "+CHF(p2))+". c) "+M(D(+glob.toFixed(2))+"\\,\\%")+" (et non "+(up-dn)+" %)."),{}));};



const remise=()=>{const r=pk([10,20,25,50]),[art,le,a2]=pk([["un ballon de basket","le ballon","un maillot"],["un jeu de société","le jeu","un puzzle"],["une paire de baskets","les baskets","un sac de sport"],["un skateboard","le skateboard","un casque"]]);
let P0,Q0;do{P0=4*ri(5,30);Q0=4*ri(3,20);}while(Q0===P0);
const rem=(P0*r)/ 100,pay=P0-rem,tot=((P0+Q0)*(100-r))/ 100;
return CXP("remise",P("Pendant les soldes, un magasin baisse tous ses prix de "+M(r+"\\,\\%")+". Tu achètes "+art+" affiché à "+M(P0)+" CHF et "+a2+" affiché à "+M(Q0)+" CHF.",
[["a) Montant de la remise sur "+le+" (CHF)",rem],["b) Prix payé pour "+le+" (CHF)",pay],["c) Prix total payé pour les deux articles (CHF)",tot]],
[r+" % de "+P0+" CHF : "+P0+" · "+r+" ÷ 100. Le prix payé est le prix affiché moins la remise.","c) Même calcul pour le deuxième article (ou sur le total "+(P0+Q0)+" CHF), puis additionne les prix payés."],
"a) "+M(P0+" \\cdot \\frac{"+r+"}{100} = "+CHF(rem))+" CHF. b) "+M(P0+" - "+CHF(rem)+" = "+CHF(pay))+" CHF. c) "+M("("+P0+" + "+Q0+") \\cdot \\frac{"+(100-r)+"}{100} = "+(P0+Q0)+" \\cdot \\frac{"+(100-r)+"}{100} = "+CHF(tot))+" CHF."));};
const part=()=>{let N,p,G,esc;do{N=20*ri(6,20);p=pk([10,20,25,30,40,60,75]);esc=(N*p)/ 100;G=pk([4,5,6,8]);}while(!Number.isInteger(esc)||esc%G||esc/ G<3);
return CXP("part-total",P("Pour la journée sportive, les "+M(N)+" élèves d'une école choisissent une activité : "+M(p+"\\,\\%")+" d'entre eux font de l'escalade, les autres une randonnée.",
[["a) Nombre d'élèves qui font de l'escalade",esc],["b) Nombre d'élèves qui font la randonnée",N-esc],["c) Pour l'escalade, on forme des cordées de "+G+" élèves : nombre de cordées",esc/ G]],
[p+" % de "+N+" : "+N+" · "+p+" ÷ 100.","b) Le reste des élèves : "+N+" moins le résultat de a). c) Partage les élèves de a) en groupes de "+G+"."],
"a) "+M(N+" \\cdot \\frac{"+p+"}{100} = "+esc)+" élèves. b) "+M(N+" - "+esc+" = "+(N-esc))+" élèves. c) "+M(esc+" \\div "+G+" = "+esc/ G)+" cordées."));};
const compo=()=>{const[prod,m0,ps,por]=pk([["Un paquet de céréales",500,[10,20,25,30],40],["Une tablette de chocolat au lait",200,[40,50],20],["Un pot de pâte à tartiner",400,[50,60],20]]);
let p,k;do{p=pk(ps);k=ri(2,5);}while((m0*p)%100||(k*por*p)%100);
return CXP("composition",P(prod+" de "+M(m0)+" g contient "+M(p+"\\,\\%")+" de sucre.",
[["a) Masse de sucre dans le paquet entier (g)",(m0*p)/ 100],["b) Masse de tout le reste (g)",m0-(m0*p)/ 100],["c) Masse de sucre dans "+k+" portions de "+por+" g (g)",(k*por*p)/ 100]],
[p+" % de "+m0+" g : "+m0+" · "+p+" ÷ 100.","c) "+k+" portions de "+por+" g font "+k*por+" g ; prends-en "+p+" %."],
"a) "+M(m0+" \\cdot \\frac{"+p+"}{100} = "+(m0*p)/ 100)+" g. b) "+M(m0+" - "+(m0*p)/ 100+" = "+(m0-(m0*p)/ 100))+" g. c) "+M(k+" \\cdot "+por+" = "+k*por)+" g, "+M(k*por+" \\cdot \\frac{"+p+"}{100} = "+(k*por*p)/ 100)+" g."));};
OUT.pct=[remise,part,compo,()=>CXP("succ-velo",pct0()),
()=>{const P0=12*ri(4,9),up=pk([10,20,25]),dn=pk([15,20,30,40]);return PC("succ-fitness","Prix mensuel","final","Un abonnement de fitness coûte "+M(P0)+" CHF par mois. Le prix augmente de "+M(up+"\\,\\%")+" ; puis, avec la carte jeune, il baisse de "+M(dn+"\\,\\%")+".",up,dn,P0);},
()=>{const P0=20*ri(3,40),up=pk([10,20,25,30,50]),dn=pk([10,20,25,40]);return PC("succ-action","Valeur","finale","Une action vaut "+M(nb(P0))+" CHF. En une semaine, sa valeur monte de "+M(up+"\\,\\%")+", puis la semaine suivante elle baisse de "+M(dn+"\\,\\%")+".",up,dn,P0);}];
}
})();

