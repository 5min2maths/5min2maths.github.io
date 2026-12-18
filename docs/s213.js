
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun,HIST,histo,enfants,urne2,stab,freqEst,notation,antEq,antProd,aireFn,allure,linea,phen,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));

const propGeo=()=>{const t=pk([0,1,2]);
if(t===0)return choose("Le périmètre d'un cercle est-il proportionnel à son rayon ?",[["Oui : "+M("P = 2\\pi r")+", coefficient "+M("2\\pi"),true],["Non, car "+M("\\pi")+" n'est pas un nombre décimal",false,"Le coefficient peut être un nombre quelconque."],["Non : quand le rayon double, le périmètre quadruple",false,"C'est l'aire qui est multipliée par 4."]],"Le périmètre se calcule en multipliant le rayon par "+M("2\\pi")+" : c'est une situation de proportionnalité.","prop-geo");
if(t===1)return choose("L'aire d'un carré est-elle proportionnelle à la longueur de son côté ?",[["Non : quand le côté double, l'aire est multipliée par 4",true],["Oui, coefficient 4",false,"4 est le coefficient du périmètre, pas de l'aire."],["Oui, coefficient 2",false,"Teste : côté 1 → aire 1 ; côté 2 → aire 4."]],"Côté 1 → aire 1 ; côté 2 → aire 4 : on ne multiplie pas par un même nombre. L'aire n'est pas proportionnelle au côté (le périmètre, si).","prop-geo");
const r=ri(2,9),k=pk([2,3,4]);return V("Le périmètre d'un cercle de rayon "+M(r+U("cm"))+" vaut environ "+M(N(r6(2*Math.PI*r).toFixed(1))+U("cm"))+". Sans calculatrice, quel est le périmètre (au dixième) d'un cercle de rayon "+M(r*k+U("cm"))+" ?",+(2*Math.PI*r).toFixed(1)*k,"Le périmètre est proportionnel au rayon : le rayon est multiplié par "+k+", le périmètre aussi : "+M(N(+(2*Math.PI*r).toFixed(1))+" \\times "+k+" = "+N(r6(+(2*Math.PI*r).toFixed(1)*k)))+" cm.","prop-geo",[],[TR(+(2*Math.PI*r).toFixed(1)*k*k,"Le périmètre est proportionnel au rayon (pas comme l'aire).")]);};
reprise("prop",{2:[propGeo],3:[propGeo]},[["Proportionnalité en géométrie (périmètre, aire)",["prop-geo"]]]);
const debit1=(lv)=>()=>{const t=lv===1?0:1;
if(t===0){const d=pk([12,15,18,8,25]),m=ri(3,9);return V("Un robinet a un débit de "+M(d+U("L/min"))+". Combien de litres coulent en "+m+" minutes ?",d*m,M(d+" \\times "+m+" = "+d*m)+" L.","debit-simple",[],[TR(r6(d/ m),"Volume = débit × durée.")]);}
const d=pk([328,250,410,180]),m=pk([2,3,5]);return V("Le débit moyen d'un fleuve est de "+M(d+U("m³/s"))+". Combien de litres d'eau passent en "+m+" min ? (donne la valeur exacte)",d*m*60*1000,m+" min = "+m*60+" s ; "+M(d+" \\times "+m*60+" = "+N(d*m*60))+" m³, et 1 m³ = 1 000 L : "+M(N(d*m*60*1000))+" L.","debit-fleuve",[GR("Volume en m³ ?",d*m*60,M(N(d*m*60))+" m³.")],[TR(d*m*60,"Convertis les m³ en litres."),TR(d*m*1000,"Convertis les minutes en secondes.")]);};


const metDix=(inv)=>()=>{const[n,r]=pk([["fer",7.9],["aluminium",2.7],["cuivre",8.9],["argent",10.5],["or",19.3]]),v=pk([10,100]),m=r6(r*v);
if(!inv)return V("Un objet en "+n+" a un volume de "+M(v+U("cm³"))+" et une masse de "+M(N(m)+U("g"))+". Quelle est sa masse volumique (en g/cm³) ?",r,"Masse volumique = masse ÷ volume : "+M(N(m)+" \\div "+v+" = "+N(r))+" g/cm³.","rho-dix",
[GR("Masse d'un cm³ : "+M(N(m)+" \\div "+v)+" = ?",r,M(N(r))+" g/cm³.")],[TR(r6(m*v),"On divise la masse par le volume.")]);
return V("Un objet en "+n+" ("+M(N(r)+U("g/cm³"))+") a une masse de "+M(N(m)+U("g"))+". Quel est son volume (en cm³) ?",v,"Volume = masse ÷ masse volumique : "+M(N(m)+" \\div "+N(r)+" = "+v)+" cm³.","vol-dix",
[GR("Combien de fois "+M(N(r))+" g dans "+M(N(m))+" g ?",v,M(N(m)+" \\div "+N(r)+" = "+v)+" cm³.")],[TR(r6(m*r),"On divise la masse par la masse volumique."),TR(r6(r/ m),"Divise la masse de l'objet par celle d'un cm³.")]);};
own("gquot",{1:[metDix(false),metDix(true),old("gquot",1,["essence","huile","lait","miel"]),debit1(1)],
2:[old("gquot",1,["argent","cuivre","plomb","verre","alu","fer","or"]),old("gquot",1,["fer-obj","or-obj","argent-obj","cuivre-obj","verre-obj","plomb-obj","alu-obj"]),old("gquot",2,["fer-bijou","plomb-bijou","alu-bijou","cuivre-bijou","argent-bijou","or-bijou"]),old("gquot",2,["sable","neige","pierre","sapin"]),old("gquot",2,["chambre","classe","musique","estim-air"]),old("gquot",2,["erreur"]),debit1(2),debit1(1)],
3:[old("gquot",3,["cuve","aquarium","piscine"]),old("gquot",3,["arrosoir","bouteille","fontaine"]),old("gquot",3,["jardin","douche","cuisine"]),debit1(2),old("gquot",2,["fer-bijou","plomb-bijou","alu-bijou","cuivre-bijou","argent-bijou","or-bijou"])]},
[["Masse volumique : calculer ρ, m ou V",["rho-dix","vol-dix","argent","cuivre","plomb","verre","alu","fer","or","essence","huile","lait","miel","fer-obj","or-obj","argent-obj","cuivre-obj","verre-obj","plomb-obj","alu-obj","fer-bijou","plomb-bijou","alu-bijou","cuivre-bijou","argent-bijou","or-bijou","erreur"]],["Conversions d'unités composées (kg/m³, g/cm³, t, m³)",["sable","neige","pierre","sapin","chambre","classe","musique","estim-air","debit-fleuve"]],["Débit : volume, durée (L/min, m³)",["debit-simple","cuve","aquarium","piscine","arrosoir","bouteille","fontaine","jardin","douche","cuisine"]]],
["Masse volumique (10 ou 100 cm³), masse d'un liquide, débit d'un robinet","Métaux et objets en décimaux, bijoux (g/cm³ ↔ kg/m³), sable en t/m³, masse de l'air d'une salle, débit d'un fleuve en L","Remplir une cuve, débit en L/min, durées en min et s, fleuve"]);
const reaction=()=>{const v=pk([50,80,90,110,130]),t=pk([1,2]);
return VR("Un conducteur met "+t+" s avant de commencer à freiner quand il voit un obstacle. Quelle distance parcourt-il pendant ce temps s'il roule à "+M(v+U("km/h"))+" ? (en m, au dixième)",+((v/ 3.6)*t).toFixed(1),0.1,M(v+U("km/h"))+" = "+M(N(v*1000)+U("m")+" \\div 3\\,600"+U("s")+" \\approx "+N(+(v/ 3.6).toFixed(2))+U("m/s"))+" ; en "+t+" s : environ "+M(N(+((v/ 3.6)*t).toFixed(1)))+" m.","reaction",[GR("Vitesse en m/s (au centième) ?",+(v/ 3.6).toFixed(2),M(N(+(v/ 3.6).toFixed(2)))+".",0.01)],[TR(v*t,"Convertis d'abord les km/h en m/s.")]);};


const uniteRes=(lv)=>()=>{const C=[["Un cycliste parcourt "+M("45"+U("km"))+" en "+M("1{,}5"+U("h"))+". On calcule "+M("45 \\div 1{,}5 = 30")+".","km/h",["h/km","km","km·h"],"kilomètres divisés par des heures"],
["Un bloc de métal de "+M("540"+U("g"))+" a un volume de "+M("200"+U("cm³"))+". On calcule "+M("540 \\div 200 = 2{,}7")+".","g/cm³",["cm³/g","g·cm³","g"],"grammes divisés par des centimètres cubes"],
["Une baignoire de "+M("180"+U("L"))+" se remplit en "+M("12"+U("min"))+". On calcule "+M("180 \\div 12 = 15")+".","L/min",["min/L","L","L·min"],"litres divisés par des minutes"],
["Un sac de "+M("2{,}5"+U("kg"))+" de pommes coûte "+M("6"+U("€"))+". On calcule "+M("6 \\div 2{,}5 = 2{,}4")+".","€/kg",["kg/€","€","kg"],"euros divisés par des kilogrammes"]],
P=[["Un radiateur de "+M("2"+U("kW"))+" fonctionne pendant "+M("3"+U("h"))+". On calcule "+M("2 \\times 3 = 6")+".","kWh",["kW/h","kW","h/kW"],"kilowatts multipliés par des heures"],
["Une voiture roule à "+M("90"+U("km/h"))+" pendant "+M("2{,}5"+U("h"))+". On calcule "+M("90 \\times 2{,}5 = 225")+".","km",["km/h","km·h²","h"],"(km/h) × h : les heures se simplifient"],
["Un train parcourt "+M("390"+U("km"))+" à la vitesse moyenne de "+M("260"+U("km/h"))+". On calcule "+M("390 \\div 260 = 1{,}5")+".","h",["km/h","km²/h","km"],"km ÷ (km/h) : les kilomètres se simplifient"],
["Un robinet débite "+M("12"+U("L/min"))+" pendant "+M("25"+U("min"))+". On calcule "+M("12 \\times 25 = 300")+".","L",["L/min","L·min²","min"],"(L/min) × min : les minutes se simplifient"]];
const o=pk(lv===1?C:lv===2?C.concat(P):P);
return choose(o[0]+" Quelle est l'unité de ce résultat ?",sh([[o[1],true]].concat(o[2].map((x)=>[x,false,"Écris les unités dans le calcul : "+o[3]+"."]))),"Les unités suivent le calcul ("+o[3]+") : le résultat est en "+o[1]+".","unite-resultat");};

const errConv=()=>{const w=pk(["Hugo","Chloé","Nathan","Manon","Lucas","Jade"]),t=ri(0,2);
if(t===0){const ms=pk([15,20,25,12.5]),kmh=r6(ms*3.6),bad=+(ms/ 3.6).toFixed(1);
return V(w+" convertit "+M(N(ms)+U("m/s"))+" en km/h : « "+M(N(ms)+" \\div 3{,}6 \\approx "+N(bad))+" km/h ». Trouve l'erreur, puis donne la bonne vitesse en km/h.",kmh,
"Erreur : en une heure, on parcourt bien plus qu'en une seconde ; des m/s vers les km/h, le nombre augmente, on multiplie par 3,6. "+M(N(ms)+" \\times 3{,}6 = "+N(kmh))+" km/h.","erreur",
[GR("Des m/s vers les km/h, le nombre doit augmenter : on multiplie par 3,6. Résultat ?",kmh,M(N(ms)+" \\times 3{,}6 = "+N(kmh))+" km/h.")],[TR(bad,"C'est le résultat de "+w+" : "+D(bad)+" km/h, c'est l'allure d'une tortue !")]);}
if(t===1){const d=pk([12,15,18,24,30]),bad=r6(d/ 60);
return V("Un robinet débite "+M(d+U("L/min"))+". "+w+" convertit en litres par heure : « "+M(d+" \\div 60 = "+N(bad))+" L/h ». Trouve l'erreur, puis donne le bon débit en L/h.",d*60,
"Erreur : en une heure (60 min), il coule 60 fois plus qu'en une minute ; on multiplie par 60. "+M(d+" \\times 60 = "+N(d*60))+" L/h.","erreur",
[GR("En une heure, il y a 60 minutes : combien de litres coulent en une heure ?",d*60,M(d+" \\times 60 = "+N(d*60))+" L.")],[TR(bad,"C'est le résultat de "+w+" : moins d'un litre en une heure, alors qu'il en coule "+d+" chaque minute !")]);}
const m3=pk([1.2,1.8,2.4,3,4.5]),lmin=r6(m3*1000/ 60),bad=r6(m3*1000);
return V("Une pompe débite "+M(N(m3)+U("m³/h"))+". "+w+" convertit en litres par minute : « "+M(N(m3)+" \\times 1\\,000 = "+N(bad))+" L/min ». Trouve l'erreur, puis donne le bon débit en L/min.",lmin,
"Erreur : "+M(N(m3)+U("m³"))+" = "+M(N(bad)+U("L"))+" coulent en une <b>heure</b>, pas en une minute ; il faut encore diviser par 60. "+M(N(bad)+" \\div 60 = "+N(lmin))+" L/min.","erreur",
[GR("Combien de litres en une heure ? (1 m³ = 1 000 L)",bad,M(N(m3)+" \\times 1\\,000 = "+N(bad))+" L."),GR("Et en une minute ?",lmin,M(N(bad)+" \\div 60 = "+N(lmin))+" L/min.")],[TR(bad,"C'est le résultat de "+w+" : ce sont des litres par heure, pas par minute.")]);};
reprise("ucomp",{1:[uniteRes(1)],2:[reaction,uniteRes(2),errConv],3:[reaction,uniteRes(3)]},[["Distance parcourue (km/h → m/s)",["reaction"]],["Unité d'un résultat (cohérence des unités)",["unite-resultat"]]]);
Object.assign(FRCH3,{propGeo,debit1,reaction,uniteRes,errConv});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();

