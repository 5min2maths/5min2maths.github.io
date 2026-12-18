
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun,HIST,histo,enfants,urne2,stab,freqEst,notation,antEq,antProd,aireFn,allure,linea,phen,propGeo,debit1,reaction,uniteRes,errConv,fourNo,yo3,fnAire,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));

reprise("volcone",{1:[old("volcone",1,["boule","sphere-boule"]),old("volcone",1,["revolution","revol-diametre"])],2:[old("volcone",2,["demiboule"]),old("volcone",2,["section-forme","section-rayon"]),old("volcone",3,["boule","boule3"])],3:[old("volcone",3,["boule3"]),old("volcone",3,["section-distance"]),old("volcone",2,["demiboule"]),old("volcone",3,["coupe-axiale"])]},
[["Volume d'une boule, d'une demi-boule (3e)",["boule","boule3","sphere","sphere-boule","demiboule"]],["Sections planes d'une boule, d'un cylindre, d'un cône",["section-*","coupe-axiale"]]],
["Volume d'une boule, pyramide, cône, solides de révolution","Demi-boule, section d'une boule par un plan, volume d'un cône","Boule et sphère, distance d'une section au centre, coupe axiale, demi-boule"]);
const paveEv=()=>{const a=ri(8,14),b=ri(5,9),c=ri(4,8),k=ri(2,3);
return V("Dans un pavé droit de "+M(a+U("cm"))+" sur "+M(b+U("cm"))+" sur "+M(c+U("cm"))+", on creuse un trou en forme de cube d'arête "+M(k+U("cm"))+". Quel est le volume du solide obtenu (en cm³) ?",a*b*c-k*k*k,M(a+" \\times "+b+" \\times "+c+" - "+k+"^3 = "+a*b*c+" - "+k*k*k+" = "+(a*b*c-k*k*k))+" cm³.","pave-evide",[GR("Volume du pavé (cm³) ?",a*b*c,M(a*b*c)+".")],[TR(a*b*c-3*k,"Le volume du cube est \\(k^3\\), pas \\(3k\\).")]);};
const boulesBoite=()=>{const r=pk([3,4,5]),n=3,h=2*r*n;
return VR("Une boîte cylindrique de rayon "+M(r+U("cm"))+" et de hauteur "+M(h+U("cm"))+" contient "+n+" boules identiques de rayon "+M(r+U("cm"))+", empilées. Quel est le volume (en cm³, à l'unité) de l'espace libre dans la boîte ?",Math.round(Math.PI*r*r*h-n*(4/ 3)*Math.PI*r*r*r),1,"Cylindre : "+M("\\pi \\times "+r+"^2 \\times "+h+" = "+r*r*h+"\\pi")+" ; boules : "+M(n+" \\times \\frac{4}{3}\\pi \\times "+r+"^3 = "+4*r*r*r+"\\pi")+" ; espace libre : "+M((r*r*h-4*r*r*r)+"\\pi \\approx "+Math.round(Math.PI*r*r*h-n*(4/ 3)*Math.PI*r*r*r))+" cm³.","boules-boite",[GR("Volume de la boîte (cm³, à l'unité) ?",Math.round(Math.PI*r*r*h),Math.round(Math.PI*r*r*h)+".",1)],[TR(Math.round(n*(4/ 3)*Math.PI*r*r*r),"C'est le volume des boules ; on cherche l'espace libre.")]);};
own("volcomp",{1:[old("volcomp",1,["cubepyr","maison"]),old("volcomp",1,["cylcone"]),old("volcomp",2,["silo"]),paveEv],
2:[old("volcomp",2,["silo","gelule"]),old("volcomp",2,["cubetrou"]),old("volcomp",3,["tente"]),paveEv,boulesBoite],
3:[old("volcomp",3,["decoupe"]),old("volcomp",3,["tente"]),old("volcomp",3,["glace"]),boulesBoite]},
[["Prisme ou cylindre surmonté d'une pyramide, d'un cône ; prismes",["cubepyr","maison","cylcone","tente"]],["Solides avec une boule ou une demi-boule",["silo","gelule","glace"]],["Solides évidés, découpés (différence de volumes)",["cubetrou","decoupe","pave-evide","boules-boite"]]],
["Cube surmonté d'une pyramide, maison, cylindre et cône, silo, pavé évidé","Gélule, silo, cube percé, tente, boîte de trois boules","Pyramide découpée dans un cube, tente, glace, boîte de trois boules"]);
const section3=(lv)=>()=>{const S=[["un pavé droit","parallèle à une face","un rectangle de mêmes dimensions que cette face",["un triangle","un disque"]],["un cylindre","parallèle à ses bases","un disque de même rayon que les bases",["un rectangle","un disque plus petit que les bases"]],["un cylindre","parallèle à son axe","un rectangle",["un disque","un triangle"]],["un cône","parallèle à sa base","un disque, réduction de la base",["un triangle","un rectangle"]],["une pyramide","parallèle à sa base","une réduction de la base",["un agrandissement de la base","toujours un triangle"]],["une boule","quelconque","un disque",["un carré","un rectangle"]]],[s,p,ok,no]=pk(S);
return choose("On coupe "+s+" par un plan "+p+". Quelle est la nature de la section ?",sh([[ok,true]].concat(no.map((x)=>[x,false,"Imagine la coupe : la section garde la forme de la face ou de la base."]))),"La section "+s.replace(/^un /,"d'un ").replace(/^une /,"d'une ")+" par un plan "+p+" est "+ok+".","section");};
reprise("solides",{1:[section3(1)],2:[section3(2)],3:[section3(3)]},[["Sections planes de solides",["section"]]]);
reprise("agrand",{1:[four("agrand",2),kVol3x]},[["Volumes : × k³",["volume-coef"]]]);

const VILLES=[["Paris",49,"N",2,"E"],["Sydney",34,"S",151,"E"],["Dakar",15,"N",17,"O"],["Le Cap",34,"S",18,"E"],["Rio de Janeiro",23,"S",43,"O"],["Montréal",46,"N",74,"O"],["Tokyo",36,"N",140,"E"],["Lima",12,"S",77,"O"]];
const sphere3=(lv)=>()=>{const t=pk(lv===1?[0,1]:lv===2?[1,2,3]:[2,3]),[v,la,ns,lo,eo]=pk(VILLES);
if(t===0)return choose(v+" a pour coordonnées géographiques environ ("+la+"° "+ns+" ; "+lo+"° "+eo+"). Dans quel hémisphère se trouve cette ville ?",[["hémisphère Nord",ns==="N"],["hémisphère Sud",ns==="S"]],"La latitude ("+la+"° "+ns+") indique la position par rapport à l'équateur : hémisphère "+(ns==="N"?"Nord":"Sud")+".","sphere-geo");
if(t===1)return choose("Sur le globe terrestre, quelle ligne a pour latitude 0° ?",sh([["l'équateur",true],["le méridien de Greenwich",false,"Le méridien de Greenwich a pour longitude 0°."],["le pôle Nord",false,"Le pôle Nord a pour latitude 90° N."]]),"L'équateur est le grand cercle de latitude 0° ; le méridien de Greenwich est la référence des longitudes.","sphere-geo");
const a=ri(20,60),b=ri(5,50),sud=R.rand()<0.5,ec=sud?a+b:Math.abs(a-b);if(!ec||a===b)return null;
if(t===2)return V("Deux villes sont sur le même méridien. La première a pour latitude "+a+"° N, la seconde "+b+"° "+(sud?"S":"N")+". Quel angle (en degrés) font les rayons de la Terre qui passent par ces deux villes ?",ec,sud?"L'équateur les sépare : "+M(a+" + "+b+" = "+ec)+"°.":"Même hémisphère : "+M(Math.max(a,b)+" - "+Math.min(a,b)+" = "+ec)+"°.","sphere-ecart",[],[TR(sud?Math.abs(a-b):a+b,sud?"Les villes sont de part et d'autre de l'équateur : on additionne.":"Même hémisphère : on soustrait.")]);
const R0=6370,d=(2*Math.PI*R0*ec)/ 360;return VR("La Terre est assimilée à une boule de rayon "+M("6\\,370"+U("km"))+". Deux villes sont sur le même méridien, à "+a+"° N et "+b+"° "+(sud?"S":"N")+". Quelle distance (en km, à l'unité) les sépare en suivant le méridien ?",Math.round(d),1,"Écart de latitude "+ec+"° ; le méridien est un grand cercle de périmètre "+M("2\\pi \\times 6\\,370")+" km : "+M(Fr(ec,360)+" \\times 2\\pi \\times 6\\,370 \\approx "+N(Math.round(d)))+" km.","sphere-meridien",[GR("Écart de latitude (degrés) ?",ec,ec+".")],[TR(Math.round((Math.PI*R0*ec)/ 360),"Le périmètre du méridien est 2πR.")]);};
reprise("repere",{1:[sphere3(1)],2:[sphere3(2),sphere3(2)],3:[sphere3(3),sphere3(3)]},[["Se repérer sur une sphère (latitude, longitude)",["sphere-*"]]]);

const rotPoly=(lv)=>()=>{const n=pk(lv===1?[4,6,8,5,3]:[5,6,8,9,10,12]),k=lv===1?1:ri(1,n-1);
return V("Un polygone régulier à "+n+" côtés tourne autour de son centre. Quel est le plus petit angle de rotation (en degrés, strictement positif) qui le ramène sur lui-même"+(k>1?", en faisant passer un sommet "+k+" places plus loin":"")+" ?",(360/ n)*k,"Les "+n+" sommets sont régulièrement espacés : "+M("360 \\div "+n+" = "+N(360/ n))+"°"+(k>1?", et "+k+" places : "+M(N(360/ n)+" \\times "+k+" = "+N((360/ n)*k))+"°":"")+".","rot-polygone",[],[TR(180,"Le demi-tour n'est pas le plus petit angle."),TR(360,"Un tour complet le ramène sur lui-même, mais ce n'est pas le plus petit angle.")]);};
const rotCons=(lv)=>SO(()=>{const t=pk(lv===1?[0,1,2,3]:[1,2,3]),a=ri(3,12),b=ri(25,140),ang=pk([60,90,120,45]);
if(t===0)return V("Par une rotation de centre O et d'angle "+ang+"°, le segment "+M("[AB]")+" de longueur "+M(a+U("cm"))+" a pour image "+M("[A'B']")+". Quelle est la longueur de "+M("[A'B']")+" (en cm) ?",a,"Une rotation conserve les longueurs : "+M("A'B' = AB = "+a)+" cm.","rot-conserve",[],[TR(r6((a*ang)/ 90),"Une rotation ne change pas les longueurs.")]);
if(t===1)return V("Par une rotation de centre O et d'angle "+ang+"°, le triangle "+M("ABC")+" a pour image "+M("A'B'C'")+". On sait que "+M("\\widehat{ABC} = "+b+"°")+". Combien mesure "+M("\\widehat{A'B'C'}")+" (en degrés) ?",b,"Une rotation conserve les angles : "+M(b+"°")+".","rot-conserve",[],[TR(b+ang,"Une rotation conserve les angles de la figure.")]);
if(t===2)return V("On fait tourner un triangle d'aire "+M(a+U("cm²"))+" autour d'un de ses sommets "+(ang===60?5:3)+" fois de suite d'un angle de "+(ang===60?60:90)+"° ; les "+(ang===60?6:4)+" triangles ne se chevauchent pas et forment une rosace. Quelle est l'aire de la rosace (en cm²) ?",a*(ang===60?6:4),"Une rotation conserve les aires : "+(ang===60?6:4)+" triangles d'aire "+a+" cm², soit "+M(a*(ang===60?6:4))+" cm².","rot-rosace",[],[TR(a*(ang===60?5:3),"Compte aussi le triangle de départ.")]);
return V("La rotation de centre "+M("A")+" et d'angle "+M("60°")+" transforme "+M("B")+" en "+M("C")+". On sait que "+M("AB = "+a+U("cm"))+". Quel est le périmètre du triangle "+M("ABC")+" (en cm) ?",3*a,M("AC = AB = "+a)+" (la rotation conserve les longueurs) et "+M("\\widehat{BAC} = 60°")+" : le triangle isocèle "+M("ABC")+" a un angle de 60°, il est équilatéral ; périmètre "+M("3 \\times "+a+" = "+3*a)+" cm.","rot-equilateral",[GR("Longueur AC (cm) ?",a,M(a)+".")],[TR(2*a,"Le triangle est équilatéral : BC = "+a+" aussi.")]);});


const MOTIF3=[[4,4],[34,4],[34,12],[12,12],[12,22],[28,22],[28,30],[12,30],[12,46],[4,46]];
const rosace=(n)=>{const c=[160,112];let b="";
for(let k=0;k<n;k++){const a=(-k*2*Math.PI)/ n,co=Math.cos(a),si=Math.sin(a),R=(x,y)=>[c[0]+x*co-y*si,c[1]+x*si+y*co];
const P=MOTIF3.map(([x,y])=>R(x*0.75-14,y*0.75-84)),L=R(0,-100);
b+='<polygon points="'+P.map((p)=>p.map((v)=>v.toFixed(1)).join(",")).join(" ")+'" class="f-shape"/><text x="'+L[0].toFixed(1)+'" y="'+(L[1]+5).toFixed(1)+'" class="f-txt" text-anchor="middle" font-size="14">'+(k+1)+"</text>";}
return'<svg class="fig" viewBox="40 -8 240 240" role="img" aria-label="rosace de '+n+' motifs numérotés autour du centre O">'+b+'<circle cx="160" cy="112" r="3" class="f-dot"/><text x="170" y="128" class="f-txt" font-size="13">O</text></svg>';};
const rosaceAngle=()=>{const n=pk([4,5,6,8]),i=1,j=ri(2,n),a=((j-i)*360)/ n,v=Math.min(a,360-a);if(v===180&&n===4)return null;
return Object.assign(V("Cette rosace est formée de "+n+" motifs identiques disposés régulièrement autour du point "+M("O")+". Quel est le plus petit angle (en degrés) de la rotation de centre "+M("O")+" qui transforme le motif "+i+" en motif "+j+" ?",v,
"Entre deux motifs voisins : "+M("360° \\div "+n+" = "+360/ n+"°")+". Du motif "+i+" au motif "+j+" : "+(a===v?M((j-i)+" \\times "+360/ n+"° = "+v+"°"):M(360/ n+"° \\times "+(n-j+i)+" = "+v+"°")+" en tournant dans l'autre sens")+".","rosace-angle",
[GR("Angle (en degrés) entre deux motifs voisins ?",360/ n,M("360 \\div "+n+" = "+360/ n)+"."),GR("Plus petit angle du motif "+i+" au motif "+j+" ?",v,M(v+"°")+".")],[TR(360/ n,"C'est l'angle entre deux motifs VOISINS ; compte les pas du motif "+i+" au motif "+j+"."),TR(360-v,"On demande le plus petit des deux angles (l'autre sens de rotation).")].filter((t)=>t.v!==v)),{fig:rosace(n)});};
const rosaceImage=()=>{const n=pk([5,6,8]),i=ri(1,3),st=ri(2,n-2),j=((i-1+st)%n)+1,a=ri(1,n);if(a===i)return null;const v=((a-1+st)%n)+1;
return Object.assign(V("Dans cette rosace de "+n+" motifs (centre "+M("O")+"), la rotation de centre "+M("O")+" qui transforme le motif "+i+" en motif "+j+" (dans le sens de la numérotation) transforme le motif "+a+" en quel motif ?",v,
"Cette rotation fait avancer de "+st+" motifs (angle "+M(st+" \\times "+360/ n+"° = "+(st*360)/ n+"°")+") : le motif "+a+" va sur le motif "+v+".","rosace-image",
[GR("De combien de motifs la rotation fait-elle avancer (du motif "+i+" au motif "+j+") ?",st,M(st)+".")],[TR(a+st,"Après le motif "+n+", on revient au motif 1 : la rosace fait le tour."),TR(j,"On cherche l'image du motif "+a+", pas celle du motif "+i+".")].filter((t)=>t.v!==v&&t.v<=n)),{fig:rosace(n)});};
own("rotation",{1:[gen("rotation",1,"rot-angle",/aiguille|horloge|tourn/,/centre/),rotPoly(1),rotCons(1),gen("rotation",2,"rot-angle",/pales|tourn|roue|régulièrement/,/centre/),rosaceAngle],
2:[gen("rotation",2,"rot-angle",/pales|tourn|roue|régulièrement/,/centre/),rotPoly(2),rotCons(2),rotCons(2),rosaceAngle,rosaceImage],
3:[rotPoly(3),rotCons(3),rotCons(3),gen("rotation",2,"rot-angle",/pales|tourn|roue|régulièrement/,/centre/),rosaceImage]},
[["Angle d'une rotation (horloge, roue, polygone régulier)",["rot-angle","rot-polygone"]],["Propriétés conservées (longueurs, angles, aires)",["rot-conserve","rot-rosace"]],["Rotation et configurations (triangle équilatéral, rosaces)",["rot-equilateral"]],["Identifier une rotation dans une rosace",["rosace-angle","rosace-image"]]],
["Angle d'une horloge, d'une éolienne, d'un polygone régulier ; longueurs conservées","Polygone régulier, angles et aires conservés, rosace, triangle équilatéral","Polygones réguliers (k sommets plus loin), rosaces, triangle équilatéral"]);

own("simil",{1:[old("simil",1,["cote","rapport"]),old("simil",1,["hom-OA","hom-k"]),old("simil",2,["aire","perimetre"]),old("simil",1,["carte"])],
2:[old("simil",2,["erreur","kdepuisaire","aire"]),old("simil",2,["hom-longueur"]),old("simil",2,["perimetre"]),old("simil",1,["cote"]),old("simil",3,["hom-kneg"])],
3:[old("simil",3,["hom-aire","maquette","aire-perimetre"]),old("simil",3,["homothetie","hom-kneg"]),old("simil",2,["kdepuisaire"]),old("simil",1,["cote"])]},
[["Triangles semblables, agrandissement : rapport, longueurs",["cote","rapport","carte","perimetre"]],["Homothétie : longueurs, rapport positif ou négatif",["hom-OA","hom-k","hom-longueur","hom-kneg","homothetie"]],["Aires et volumes (× k², × k³)",["aire","kdepuisaire","erreur","hom-aire","maquette","aire-perimetre"]]],
["Côtés de triangles semblables, rapport, homothétie de rapport 4, aire agrandie","Rapport à partir des aires, homothétie de rapport −2, périmètre, erreur sur les aires","Aire par une homothétie de rapport −0,5, maquette (volume), aire et périmètre"]);

const nommer=()=>{const[A,B,C]=pk([["A","B","C"],["E","F","G"],["R","S","T"],["K","L","M"]]),t=pk([0,1,2]),ang=pk([B,C]),oth=ang===B?C:B;
const r=[["cos",A+ang,ang+oth],["sin",A+oth,ang+oth],["tan",A+oth,A+ang]][t];
return Object.assign(choose("Le triangle "+M(A+B+C)+" est rectangle en "+M(A)+". Quel rapport est égal à "+M("\\"+r[0]+" \\widehat{"+ang+"}")+" ?",sh([[M(Fr(r[1],r[2])),true],[M(Fr(r[2],r[1])),false,"Le rapport est inversé."],[M(Fr(t===1?A+ang:A+oth,ang+oth)),false,"Repère le côté opposé et le côté adjacent à l'angle "+ang+"."]]),"Pour l'angle "+M("\\widehat{"+ang+"}")+" : hypoténuse "+M(ang+oth)+", côté adjacent "+M(A+ang)+", côté opposé "+M(A+oth)+". "+M("\\"+r[0]+" \\widehat{"+ang+"} = "+Fr(r[1],r[2]))+".","nommer"),{fig:GF.rightTri(2.6,4.2,{angA:" ",names:[A,oth,ang]})});};
own("trigo",{1:[old("trigo",1,["sin-opp","tan-opp"]),old("trigo",1,["cos-adj"]),nommer,old("trigo",2,["atan"])],
2:[old("trigo",2,["asin","atan"]),old("trigo",2,["erreur"]),old("trigo",2,["hyp"]),nommer,old("trigo",1,["tan-opp"])],
3:[old("trigo",3,["route","echelle"]),old("trigo",3,["immeuble"]),old("trigo",2,["erreur"]),old("trigo",2,["asin"])]},
[["Choisir le bon rapport (cosinus, sinus, tangente)",["nommer","erreur"]],["Calculer une longueur",["sin-opp","tan-opp","cos-adj","hyp"]],["Calculer un angle",["asin","atan"]],["Problèmes (route, échelle, hauteur d'un immeuble)",["route","echelle","immeuble"]]],
["Côté opposé, côté adjacent, quel rapport pour cos, sin, tan, angle par la tangente","Angle par sin ou tan, hypoténuse, erreur de rapport","Pente d'une route, échelle, hauteur d'un immeuble, angle"]);

const TH=TECH.thales||[],TR3=TECH.thalesrec||[];
own("thales",{1:[old("thales",1,["DE","AE"]),old("thales",1,["papillon"]),old("thales",1,["egalite","semblables"]),old("thales",1,["immeuble","mat","arbre"])],
2:[old("thales",2,["decimal","DB"]),old("thales",2,["papillon-dec"]),old("thales",2,["erreur","semblables-aire"]),old("thales",2,["homme-ombre"])],
3:[old("thales",3,["trapeze","equation"]),old("thales",3,["papillon-somme"]),old("thales",3,["puits","etang","riviere"])]},TH,COMPS.thales);
own("thalesrec",{1:[old("thalesrec",1,["AB","AC"]),old("thalesrec",1,["papillon"]),old("thalesrec",1,["para-oui-non","compter"]),old("thalesrec",1,["toit","etagere"])],
2:[old("thalesrec",2,["contraposee"]),old("thalesrec",2,["decimaux"]),old("thalesrec",2,["para-somme"]),old("thalesrec",2,["papillon-oui-non"])],
3:[old("thalesrec",3,["papillon-BC"]),old("thalesrec",3,["compter-decimaux"]),old("thalesrec",3,["EC"]),old("thalesrec",3,["prouver-calculer"])]},TR3,COMPS.thalesrec);

Object.assign(FRCH3,{paveEv,boulesBoite,section3,VILLES,sphere3,rotPoly,rotCons,nommer,TH,TR3});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();

