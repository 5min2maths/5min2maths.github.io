
(function(){
const X=globalThis.N9;if(!X||typeof indicesForme==="undefined")return;
const{V,P1,TR,more,tech,pk,r6,D,Dc,F,Mi,Ni,gcd9,shf}=X,I=(id,m)=>indicesForme(id,m,{seul:9});
const hm9=(m)=>Math.floor(m/ 60)+" h "+(m%60<10?"0":"")+(m%60);
const tournoi=()=>{const[o,m,fe]=pk([["de volley","matchs",""],["d'unihockey","matchs",""],["d'échecs rapides","parties","e"]]),x=pk([0.3,0.4,0.45,0.6,0.75]),xm=Math.round(x*60),n=R.int(4,7),p=pk([5,8,10,12]),h0=13*60+pk([0,15,30]),T=n*xm+(n-1)*p,f=17*60+pk([0,30]),v=f-h0-T;if(v<10)return null;
return V("tournoi","Un tournoi "+o+" compte "+M(n)+" "+m+" de "+M(D(x))+" h chacun"+fe+", joué"+fe+"s l'un"+fe+" après l'autre, avec "+M(p)+" min de pause entre deux "+m+". "+(fe?"La première":"Le premier")+" commence à "+hm9(h0)+" et la salle ferme à "+hm9(f)+". Combien de minutes reste-t-il entre la fin du dernier"+fe+" et la fermeture ?",v,
M(D(x)+" \\cdot 60 = "+xm)+" min par "+m.slice(0,-1)+" ; "+M(n-1)+" pauses : "+M(n+" \\cdot "+xm+" + "+(n-1)+" \\cdot "+p+" = "+T)+" min ; de "+hm9(h0)+" à "+hm9(f)+" : "+M(f-h0)+" min ; reste "+M((f-h0)+" - "+T+" = "+v)+" min.",
[GS("Durée d'un"+fe+" "+m.slice(0,-1)+" en minutes ?",xm,M(D(x)+" \\cdot 60 = "+xm)+"."),GS("Durée du tournoi, pauses comprises (min) ?",T,M(n-1)+" pauses entre "+M(n)+" "+m+" : "+M(n+" \\cdot "+xm+" + "+(n-1)+" \\cdot "+p+" = "+T)+" min."),GS("Minutes de "+hm9(h0)+" à "+hm9(f)+" ?",f-h0,M(f-h0)+"."),GS("Minutes qui restent ?",v,M((f-h0)+" - "+T+" = "+v)+".")],
[TR(f-h0-n*xm-n*p,"Entre "+n+" "+m+", il y a une pause de moins que de "+m+"."),TR(f-h0-n*Math.round(x*100)-(n-1)*p,"Une heure n'est pas cent minutes : convertis la partie décimale."),TR(T,"C'est la durée du tournoi ; on demande ce qui reste avant la fermeture.")]);};
const differe=()=>{const[o,il]=pk([["Le lave-linge","il"],["Le lave-vaisselle","il"],["La machine à pain","elle"]]),d=pk([1.25,1.4,1.75,2.25,2.6,3.5]),dm=Math.round(d*60),f=60*R.int(17,20)+pk([10,20,40,50]),t0=60*R.int(11,14)+pk([5,25,35,55]),s=f-dm,v=s-t0;if(v<30)return null;
return V("depart-differe",o+" a un programme de "+M(D(d))+" h et doit avoir fini à "+hm9(f)+". Il est "+hm9(t0)+" : dans combien de minutes doit-"+il+" démarrer ?",v,
M(D(d)+" \\cdot 60 = "+dm)+" min ; démarrage à "+hm9(f)+" moins "+hm9(dm)+", soit "+hm9(s)+" ; de "+hm9(t0)+" à "+hm9(s)+" : "+M(v)+" min.",
[GS("Durée du programme en minutes ?",dm,M(D(d)+" \\cdot 60 = "+dm)+"."),GS("Heure de démarrage : nombre de minutes après "+Math.floor(s/ 60)+" h ?",s%60,hm9(s)+"."),GS("Dans combien de minutes ?",v,"De "+hm9(t0)+" à "+hm9(s)+" : "+M(v)+" min.")],
[TR(f-t0,"C'est le temps jusqu'à la FIN ; il faut d'abord retirer la durée du programme."),TR(f-Math.round(d*100)-t0,"Une heure n'est pas cent minutes : convertis la partie décimale."),TR(dm,"C'est la durée du programme.")]);};
more("utemps",3,P1(tournoi,"convertir une partie, compter les pauses, temps disponible, puis soustraire","additionner toutes les durées données","soustraire les deux horaires seulement"),
P1(differe,"convertir la durée, trouver l'heure de démarrage, puis l'attente","soustraire la durée de l'heure actuelle","convertir l'heure de fin en minutes seulement"));
tech("utemps",2,"tournoi","depart-differe");
const domaine=()=>{const L=pk([240,180,320,150,260]),l=pk([85,65,120,75,95]),pre=pk([1.8,2.4,0.95,1.35]),s=pk([35,48,62,120]),c=r6((L*l)/ 1e4),T=r6(c+pre),v=r6(T-s/ 100);if(v<=0.5)return null;
return V("domaine-ha","Un agriculteur possède un champ rectangulaire de "+M(L)+" m sur "+M(l)+" m et un pré de "+M(D(pre))+" ha. Il vend "+M(s)+" a de terrain. Quelle surface lui reste-t-il (en ha) ?",v,
"Champ : "+M(L+" \\cdot "+l+" = "+Ni(L*l))+" m² "+M("= "+D(c))+" ha ; total "+M(D(c)+" + "+D(pre)+" = "+D(T))+" ha ; "+M(s+"\\text{ a} = "+D(s/ 100)+"\\text{ ha}")+" ; reste "+M(D(T)+" - "+D(s/ 100)+" = "+D(v))+" ha.",
[GS("Aire du champ en ha ?",c,M(Ni(L*l))+" m², et 1 ha = 10'000 m² : "+M(D(c))+" ha."),GS("Surface totale (ha) ?",T,M(D(c)+" + "+D(pre)+" = "+D(T))+"."),GS("Surface vendue en ha ?",s/ 100,M(D(s/ 100))+" ha."),GS("Surface restante (ha) ?",v,M(D(v))+".")],
[TR(r6(T-s/ 10),"Un hectare vaut 100 ares."),TR(r6((L*l)/ 1000+pre-s/ 100),"Un hectare vaut 10'000 m²."),TR(T,"Retire la surface vendue.")]);};
more("uaire",3,P1(domaine,"convertir le champ en ha, additionner, puis retirer les ares convertis","additionner les trois nombres","convertir le pré en m² seulement"));
tech("uaire",1,"domaine-ha");
const bobine=()=>{const o=pk(["cadeaux","paquets","boîtes"]),n=R.int(8,16),r=pk([0.85,1.15,1.35,1.2,0.95]),k=pk([20,25,30,35]),u=r6(r+k/ 100),B0=pk([15,20,25,30]),t=r6(n*u),v=Math.round((B0-t)*100);if(v<30||v===100)return null;
return V("bobine","Pour emballer "+M(n)+" "+o+", il faut pour chaque emballage "+M(D(r))+" m de ruban, plus "+M(k)+" cm pour le nœud. La bobine contient "+M(B0)+" m de ruban. Combien de centimètres en restera-t-il ?",v,
"Pour un emballage : "+M(D(r)+" + "+D(k/ 100)+" = "+D(u))+" m ; tous : "+M(n+" \\cdot "+D(u)+" = "+D(t))+" m ; reste "+M(B0+" - "+D(t)+" = "+D(r6(B0-t)))+" m, soit "+M(v)+" cm.",
[GS("Ruban pour un seul, en m ?",u,M(D(r)+" + "+D(k/ 100)+" = "+D(u))+"."),GS("Ruban pour tous (m) ?",t,M(n+" \\cdot "+D(u)+" = "+D(t))+"."),GS("Reste en cm ?",v,M(D(r6(B0-t))+"\\text{ m} = "+v+"\\text{ cm}")+".")],
[TR(r6(B0-t),"C'est en mètres ; on demande des centimètres."),TR(Math.round((B0-n*r)*100),"Compte aussi le nœud de chaque emballage."),TR(Math.round((B0-n*(r+k/ 10))*100),"Un mètre vaut 100 cm.")]);};
more("ulong",3,P1(bobine,"ruban pour un emballage, pour tous, puis le reste converti","diviser la bobine par le nombre d'emballages","additionner mètres et centimètres sans convertir"));
tech("ulong",2,"bobine");
const citerne=()=>{const Vm=pk([1.2,1.5,2.4,3]),n=R.int(12,45),a=pk([8,10,11,12]),m=4*R.int(10,40),b=pk([50,75,150]),VL=Vm*1000,A=n*a,Bt=r6((m*b)/ 100),v=r6(VL-A-Bt);if(v<101||v===1000)return null;
return V("citerne","Une citerne de "+M(D(Vm))+" m³ est pleine d'eau de pluie. On en remplit "+M(n)+" arrosoirs de "+M(a)+" L et "+M(m)+" bouteilles de "+M(b)+" cL. Combien de litres d'eau reste-t-il dans la citerne ?",v,
M(D(Vm)+"\\text{ m}^3 = "+Ni(VL)+"\\text{ L}")+" ; arrosoirs "+M(n+" \\cdot "+a+" = "+A)+" L ; bouteilles "+M(m+" \\cdot "+b+" = "+Ni(m*b))+" cL "+M("= "+D(Bt))+" L ; reste "+M(Ni(VL)+" - "+A+" - "+D(Bt)+" = "+D(v))+" L.",
[GS("Contenance de la citerne en L ?",VL,"1 m³ = 1000 L : "+M(Ni(VL))+"."),GS("Eau des arrosoirs (L) ?",A,M(n+" \\cdot "+a+" = "+A)+"."),GS("Eau des bouteilles en L ?",Bt,M(Ni(m*b))+" cL = "+M(D(Bt))+" L."),GS("Reste (L) ?",v,M(D(v))+".")],
[TR(r6(VL-A-m*b),"Les bouteilles sont en cL : convertis-les en litres."),TR(r6(VL-A-Bt*10),"Un litre vaut 100 cL."),TR(r6(Vm*100-A-Bt),"Un mètre cube vaut 1000 litres.")]);};
more("uvol",3,P1(citerne,"convertir la citerne en L, l'eau des arrosoirs et des bouteilles en L, puis le reste","soustraire tous les nombres de l'énoncé","convertir la citerne en cL"));
tech("uvol",3,"citerne");
I("ulong",{"bobine":"Ruban d'un emballage en mètres (nœud compris), pour tous, puis le reste en centimètres."});
I("uaire",{"domaine-ha":"Mets tout en hectares : 1 ha = 100 a = 10'000 m²."});
I("uvol",{"citerne":"Mets tout en litres : 1 m³ = 1000 L, 100 cL = 1 L."});
I("utemps",{"tournoi":"Convertis une durée en minutes ; compte les pauses : une de moins que de parties.","depart-differe":"Remonte de l'heure de fin la durée du programme : à quelle heure démarre-t-il ?"});


const{hors}=X,dec2=X.A9.utemps[3][1];
hors("uaire",1,"terrain");hors("uaire",2,"intrus");
hors("uaire",3,"terrain","erreur","comparer");
hors("uvol",3,"somme-cap","intrus");hors("ulong",3,"mixte");
hors("utemps",1,"match","cuisine");
hors("utemps",3,"car-h","avion-h","train-h","marathon-s","film-s","concert-s","geneve-dec","serie-dec","rando-dec");
const largeur=()=>{const[L,l]=pk([[160,150],[200,120],[250,96],[240,125],[150,80],[300,75],[180,125],[320,75]]),A=L*l,h=r6(A/ 1e4),c=pk(["champ","verger","pré"]);
return V("largeur-ha","Un "+c+" rectangulaire a une aire de "+M(D(h))+" ha et une longueur de "+M(L)+" m. Quelle est sa largeur (en m) ?",l,
M(D(h)+"\\text{ ha} = "+Ni(A)+"\\text{ m}^2")+" ; largeur "+M(Ni(A)+" \\div "+L+" = "+l)+" m.",
[GS("Aire en m² ?",A,"1 ha = 10'000 m² : "+M(Ni(A))+" m²."),GS("Largeur (m) ?",l,M(Ni(A)+" \\div "+L+" = "+l)+".")],
[TR(r6((h*100)/ L),"Un hectare vaut 10'000 m², pas 100 m²."),TR(r6((h*1000)/ L),"Un hectare vaut 10'000 m², pas 1000 m²."),TR(r6(h/ L),"Convertis d'abord les hectares en m².")]);};
more("uaire",3,P1(largeur,"convertir l'aire en m², puis la diviser par la longueur","diviser l'aire en ha par la longueur","multiplier l'aire par la longueur"));
tech("uaire",1,"largeur-ha");
if(dec2)more("utemps",2,()=>{const q=dec2();return q&&/-dec$/.test(q.ctx)?q:null;});
I("ulong",{"monte-charge":"Masse disponible pour les cartons (en kg), puis combien de fois un carton y entre : on garde la partie entière.",
"camion":"Mets toutes les masses en tonnes (1 t = 1000 kg, 1 kg = 1000 g), sans oublier le camion vide.","pas":"Distance en cm (longueur d'un pas fois nombre de pas), puis en m, puis en km.",
"colis":"Mets les deux masses en grammes avant de soustraire.","piste":"Mets la distance en mètres, puis divise par la longueur d'un tour.","calc-m":"Mets les deux longueurs en mètres avant d'additionner.",
"comparer":"Convertis toutes les mesures dans la même unité, puis compare.","intrus":"Convertis les quatre mesures dans la même unité, puis cherche celle qui diffère.","mixte":"Convertis la petite unité dans la grande, puis ajoute."});
I("uaire",{"terrain":"Aire en m² (longueur fois largeur), puis en ares : 1 a = 100 m² (carré de 10 m de côté).","conv-ha":"1 a = 100 m² (carré de 10 m de côté) ; 1 ha = 100 a = 10'000 m² ; 1 km² = 100 ha.",
"rendement":"Mets la récolte en kg et le champ en ares (1 ha = 100 a), puis divise.","carrelage":"Mets les deux aires en cm² : 1 m² = 10'000 cm².","largeur-ha":"Mets l'aire en m² (1 ha = 10'000 m²), puis divise par la longueur.",
"intrus":"Convertis les quatre aires dans la même unité (×100 à chaque rang ; 1 a = 100 m², 1 ha = 10'000 m²), puis cherche celle qui diffère.","comparer":"Convertis les trois aires en dm² (×100 à chaque rang), puis compare."});
I("uvol",{"somme-cap":"Mets les trois capacités en cL (1 L = 100 cL, 1 dL = 10 cL), puis additionne.","intrus":"Convertis les quatre capacités dans la même unité (×10 à chaque rang), puis cherche celle qui diffère.",
"vidange":"Mets le volume en litres (1 m³ = 1000 L), puis divise par le débit.","aquarium":"Mets le volume en litres (1 L = 1000 cm³), puis divise par la contenance d'un bidon.",
"bouteilles":"Mets le vin en dL (1 kL = 1000 L = 10'000 dL) : nombre de bouteilles pleines, puis de caisses.","doses":"Mets le flacon en mL (1 cL = 10 mL) : nombre de doses, puis de jours complets.","verres":"Mets la bouteille en cL (1 L = 100 cL), puis divise par un verre."});
I("utemps",{"match":"Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes.","cuisine":"Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes.","train":"Écris d'abord les heures en minutes (1 h = 60 min), puis ajoute les minutes."});
})();

