
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10,nature10,deuxPts10,penteLue10,paraSec10,aligne10,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));


const CL=(lv)=>{const b=pk([[0,10],[10,5],[150,10],[0,20]]),n=4,e=Array.from({length:n},()=>ri(2,12)),cls=e.map((x,i)=>[b[0]+i*b[1],b[0]+(i+1)*b[1]]);return{e,cls,N:e.reduce((a,c)=>a+c,0)};};


const clTab=(C,lab)=>M("\\begin{array}{c|c} \\text{"+lab+"} & \\text{effectif} \\\\ \\hline "+C.cls.map(([a,b],i)=>"["+a+" \\,;\\, "+b+"[ & "+C.e[i]).join(" \\\\ ")+" \\end{array}");
const classesMoy=(lv)=>()=>{const C=CL(lv),ctr=C.cls.map(([a,b])=>(a+b)/ 2),S=C.e.reduce((a,x,i)=>a+x*ctr[i],0),m=r6(S/ C.N);if(String(m).split(".")[1]&&String(m).split(".")[1].length>2)return null;
return V("Une série est regroupée en classes : "+clTab(C,"classe")+". Calcule la moyenne en prenant le centre de chaque classe.",m,"Centres : "+ctr.join(" ; ")+". Moyenne "+M("\\frac{"+C.e.map((x,i)=>x+" \\times "+N(ctr[i])).join(" + ")+"}{"+C.N+"} = "+N(m))+".","classes-moy",[GR("Effectif total ?",C.N,C.N+".")],[TR(r6(ctr.reduce((a,b)=>a+b,0)/ ctr.length),"Pondère chaque centre par l'effectif de sa classe.")]);};
const classeMed=(lv)=>()=>{const C=CL(lv),half=C.N/ 2;let c=0,k=0;for(;k<C.e.length;k++){c+=C.e[k];if(c>=half)break;}if(c===half)return null;
return Object.assign(V("Série regroupée en classes : "+clTab(C,"classe")+". Quelle est la borne inférieure de la classe médiane ?",C.cls[k][0],"Effectif total "+C.N+", la moitié vaut "+N(half)+". Effectifs cumulés : "+C.e.map((x,i)=>C.e.slice(0,i+1).reduce((a,b)=>a+b,0)).join(" ; ")+" : la médiane est dans la classe "+M("["+C.cls[k][0]+" \\,;\\, "+C.cls[k][1]+"[")+".","classe-mediane",[],[]),{shownOk:true});};

own("stats",{1:[old("stats",1,["moyenne"]),old("stats",1,["mode"]),old("stats",1,["ponderee"]),old("stats",2,["mediane-impair"]),old("stats",3,["decalage-moyenne"])],
2:[old("stats",2,["mediane-impair","mediane-pair"]),old("stats",2,["mediane-tableau"]),old("stats",2,["valeur-manquante"]),classesMoy(2),classeMed(2)],
3:[old("stats",3,["ecart-type"]),old("stats",3,["transformation","decalage-sigma","decalage-moyenne"]),classesMoy(3),old("stats",2,["valeur-manquante"])]},
[["Moyenne (simple, pondérée, valeur manquante)",["moyenne","ponderee","ponderee-20","valeur-manquante","note-manquante-20"]],["Médiane, mode",["mode","mode-20","mediane-impair","mediane-pair","mediane-tableau"]],["Écart type ; effet d'une transformation",["ecart-type","decalage-moyenne","transformation","decalage-sigma"]],["Séries regroupées en classes",["classes-moy","classe-mediane"]]],
["Moyenne, mode, moyenne pondérée, note manquante, médiane, + 10 à toutes les valeurs","Médiane (pair, impair, tableau), moyenne pondérée, moyenne d'une série en classes, classe médiane","Écart type, transformation d'une série, moyenne en classes, note à obtenir"]);

const freq10=(lv)=>()=>{const T=pk([25,40,50,80,120,200]),p=pk(lv===1?[20,40,60,75]:[12,35,45,64,85]),x=r6((p*T)/ 100);if(!Number.isInteger(x))return null;const t=lv===3?1:0;
if(t===0)return V("Sur "+M(T)+" personnes interrogées, "+M(x)+" préfèrent le cinéma. Quelle est la fréquence de cette réponse (en %) ?",p,"Fréquence "+M("\\frac{"+x+"}{"+T+"} = "+N(p/ 100)+" = "+PC(p))+".","freq10",[GR("Fréquence en écriture décimale : "+M(x+" \\div "+T)+" = ?",p/ 100,M(N(p/ 100))+".")],[TR(p/ 100,"Donne la fréquence en %."),TR(r6((T/ x)*100),"Effectif ÷ effectif total.")]);
const f=pk([0.15,0.24,0.32,0.45]),N0=pk([250,400,500,1200]);return V("Dans une enquête, la réponse « vélo » a une fréquence de "+M(N(f))+". "+M(N(r6(f*N0)))+" personnes ont donné cette réponse. Combien de personnes ont été interrogées ?",N0,M("N = "+N(r6(f*N0))+" \\div "+N(f)+" = "+N0)+".","freq10",[GR("Effectif total = effectif ÷ fréquence : "+M(N(r6(f*N0))+" \\div "+N(f))+" = ?",N0,M(N(N0))+".")],[TR(r6(f*f*N0),"Effectif = fréquence × effectif total, donc effectif total = effectif ÷ fréquence.")]);};


const FUS=[["deux classes de seconde","la classe A","la classe B","élèves","ont une calculatrice graphique"],["deux lycées","le lycée A","le lycée B","élèves","mangent à la cantine"],["deux salles de cinéma","la salle A","la salle B","spectateurs","ont moins de 25 ans"]];
const cap=(t)=>t.charAt(0).toUpperCase()+t.slice(1);
const freqFus=(lv)=>()=>{const[what,A,B,w,act]=pk(FUS),big=/lycée/.test(what);let nA,nB,fA,fB,xA,xB,f,ok=false;
for(let t=0;t<200&&!ok;t++){nA=pk(big?[400,600,800,1000]:[20,24,25,28,30,32,36,40]);nB=pk(big?[500,900,1200]:[20,24,25,28,30,32,36,40]);fA=pk([20,25,40,50,60,75]);fB=pk([20,25,40,50,60,75]);
xA=(nA*fA)/ 100;xB=(nB*fB)/ 100;f=r6(((xA+xB)/(nA+nB))*100);ok=fA!==fB&&nA!==nB&&Number.isInteger(xA)&&Number.isInteger(xB)&&(lv===2||Number.isInteger(r6(f*10)));}
if(!ok)return null;if(lv===2)f=Math.round(f*10)/ 10;
if(lv===2)return V("On réunit les résultats de "+what+". "+cap(A)+" : "+nA+" "+w+", dont "+M(PC(fA))+" "+act+". "+cap(B)+" : "+nB+" "+w+", dont "+M(PC(fB))+". Quelle est la fréquence (en %, au dixième) de ceux qui "+act+" sur l'ensemble ?",f,
M("\\dfrac{"+xA+" + "+xB+"}{"+nA+" + "+nB+"} = \\dfrac{"+(xA+xB)+"}{"+(nA+nB)+"} \\approx "+PC(f))+".","freq-fusion",
[GR("Effectif concerné dans "+A+" ?",xA,M(PC(fA)+" \\times "+nA+" = "+xA)+"."),GR("Effectif concerné dans "+B+" ?",xB,M(PC(fB)+" \\times "+nB+" = "+xB)+".")],
[TR(r6((fA+fB)/ 2),"Les deux séries n'ont pas le même effectif : on ne fait pas la moyenne des fréquences.")]);
return V("On réunit les résultats de "+what+" : "+(nA+nB)+" "+w+" en tout, dont "+M(PC(f))+" "+act+". "+cap(A)+" compte "+nA+" "+w+", dont "+M(PC(fA))+" "+act+". Quelle est la fréquence (en %) de ceux qui "+act+" dans "+B+" ?",fB,
"Effectif total concerné : "+M(PC(f)+" \\times "+(nA+nB)+" = "+(xA+xB))+" ; dans "+A+" : "+M(xA)+" ; dans "+B+" : "+M((xA+xB)-xA+" \\div "+nB+" = "+N(fB/ 100)+" = "+PC(fB))+".","freq-fusion-inv",
[GR("Effectif total qui "+act+" ?",xA+xB,M(PC(f)+" \\times "+(nA+nB)+" = "+(xA+xB))+"."),GR("Dont dans "+A+" ?",xA,M(PC(fA)+" \\times "+nA+" = "+xA)+"."),GR("Effectif concerné dans "+B+" ?",xB,M((xA+xB)+" - "+xA+" = "+xB)+".")],
[TR(r6(2*f-fA),"On ne fait pas la moyenne des fréquences : passe par les effectifs."),TR(xB,"C'est un effectif : divise par "+nB+" pour la fréquence.")]);};
own("statfreq",{1:[freq10(1),old("statfreq",1,["frequence","effectif"]),old("statfreq",1,["tableau"]),old("statfreq",2,["frequence-cumulee","cumule"]),old("statfreq",3,["angle"])],
2:[freq10(2),freqFus(2),old("statfreq",2,["frequence-cumulee"]),old("statfreq",3,["angle-vers-effectif"]),old("statfreq",2,["cumule"])],
3:[freqFus(3),freqFus(2),old("statfreq",3,["angle-vers-effectif"]),freq10(3),old("statfreq",2,["frequence-cumulee"])]},
[["Effectifs, fréquences, mode",["freq10","mode-20","frequence","effectif","tableau"]],["Réunir deux séries, fréquence manquante",["freq-fusion","freq-fusion-inv"]],["Effectifs et fréquences cumulés",["frequence-cumulee","cumul-20","cumule"]],["Diagramme circulaire",["angle","angle-vers-pourcent","angle-vers-effectif"]]],
["Fréquence en %, fréquence cumulée, effectif cumulé, mode, angle d'un secteur","Fréquence, réunion de deux séries, fréquences cumulées, effectif d'un secteur","Fréquence manquante d'une série, réunion de deux séries, effectif total connaissant une fréquence"]);

own("quartiles",{1:[old("quartiles",1,["q1"]),old("quartiles",1,["mediane-5","mediane-triee","etendue","max","temperature"]),old("quartiles",2,["lecture-boite","boite"]),old("quartiles",3,["valeur-extreme"])],
2:[old("quartiles",2,["quartile-Q1","quartile-Q3"]),old("quartiles",2,["lecture-boite","boite"]),old("quartiles",2,["salaires"]),old("quartiles",3,["eiq"]),old("quartiles",3,["valeur-extreme"])],
3:[old("quartiles",3,["eiq-15"]),old("quartiles",3,["eiq"]),old("quartiles",3,["valeur-extreme"]),old("quartiles",2,["lecture-boite"])]},
[["Médiane, quartiles, étendue d'une série",["quartile-Q1","quartile-Q3","eiq-15","eiq","q1","mediane-5","mediane-triee","etendue","max","temperature"]],["Lire une boîte à moustaches ; écart interquartile",["lecture-boite","boite","salaires"]],["Interpréter (valeur extrême)",["valeur-extreme"]]],
["Q1 d'une série triée, médiane, étendue, lire une boîte à moustaches, valeur extrême","Quartiles, boîte, salaires, écart interquartile","Écart interquartile de 15 valeurs, valeur extrême, boîte"]);

const pInt=()=>{const ok=pk(["0","1","0{,}999","\\frac{3}{7}","37\\,\\%"]),bad=pk(["1{,}2","-0{,}3","\\frac{7}{5}","120\\,\\%"]);
const o=sh([[M(ok),false],[M(bad),true,"Une probabilité est comprise entre 0 et 1."],[M(pk(["0{,}5","\\frac{1}{3}","0{,}05"])),false]]);
return choose("Lequel de ces nombres ne peut PAS être la probabilité d'un évènement ?",o,"Une probabilité est un nombre entre 0 et 1 (de 0 % à 100 %) : "+M(bad)+" ne convient pas.","p-intervalle");};
const pContraire=(lv)=>()=>{if(lv===3){const n=ri(2,4),d=pk([6,2]),Pn=Math.pow(d===6?5/ 6:1/ 2,n);return VF("On lance "+n+" fois "+(d===6?"un dé équilibré à 6 faces":"une pièce équilibrée")+". Quelle est la probabilité d'obtenir au moins une fois "+(d===6?"un 6":"« pile »")+" ? (fraction)",1-Pn,"Évènement contraire : « jamais "+(d===6?"de 6":"pile")+" », de probabilité "+M(FrS(Math.round(Pn*Math.pow(d,n)),Math.pow(d,n)))+" ; donc "+M("1 - "+FrS(Math.round(Pn*Math.pow(d,n)),Math.pow(d,n))+" = "+FrS(Math.round((1-Pn)*Math.pow(d,n)),Math.pow(d,n)))+".","p-contraire",[],[TR(Pn,"C'est la probabilité du contraire.")]);}
const p=lv===1?ri(5,95)/ 100:ri(11,89)/ 100;return V("La probabilité qu'un évènement "+M("A")+" se réalise est "+M(N(p))+". Quelle est la probabilité de l'évènement contraire "+M("\\overline{A}")+" ?",r6(1-p),M("P(\\overline{A}) = 1 - P(A) = 1 - "+N(p)+" = "+N(r6(1-p)))+".","p-contraire",[],[TR(p,"C'est P(A) ; on demande l'évènement contraire.")]);};
const pSomme=(lv)=>()=>{const u=lv===1?0.05:0.01,ps=Array.from({length:5},()=>r6(ri(lv===1?1:4,lv===1?4:19)*u));if(ps.reduce((a,b)=>a+b,0)>0.92)return null;const last=r6(1-ps.reduce((a,b)=>a+b,0)),t=lv===1?0:pk([0,1]);
const tab=M("\\begin{array}{c|cccccc} \\text{face} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline P & "+ps.map(N).join(" & ")+" & ? \\end{array}");
if(t===0)return V("Un dé truqué a la loi de probabilité suivante : "+tab+". Quelle est la probabilité d'obtenir 6 ?",last,"La somme des probabilités vaut 1 : "+M("1 - ("+ps.map(N).join(" + ")+") = "+N(last))+".","p-somme",[],[TR(r6(1/ 6),"Le dé est truqué : utilise la somme des probabilités.")]);
const pp=r6(ps[1]+ps[3]+last);return V("Un dé truqué a la loi de probabilité suivante : "+tab+". Quelle est la probabilité d'obtenir un nombre pair ?",pp,"P(6) = "+M(N(last))+" ; "+M("P(\\text{pair}) = P(2) + P(4) + P(6) = "+N(ps[1])+" + "+N(ps[3])+" + "+N(last)+" = "+N(pp))+".","p-somme",[GR("P(6) ?",last,M(N(last))+".")],[TR(0.5,"Le dé est truqué : additionne les probabilités des issues.")]);};
const pCard=(lv)=>()=>{const r=ri(2,9),v=ri(2,9),b=ri(1,6),T=r+v+b,t=lv===1?0:1;
if(t===0)return VF("Une urne contient "+r+" boules rouges, "+v+" vertes et "+b+" bleues, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit verte ? (fraction)",v/ T,"Équiprobabilité : "+M("P = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)} = \\frac{"+v+"}{"+T+"}"+(gcd(v,T)>1?" = "+FrS(v,T):""))+".","p-card",[],[TR(v/(T-v),"On divise par le nombre TOTAL de boules.")]);
const n=pk([20,30,40,50]),k=pk([3,4,5]),m=Math.floor(n/ k);return VF("On tire au hasard une carte parmi "+n+" cartes numérotées de 1 à "+n+". Quelle est la probabilité d'obtenir un multiple de "+k+" ? (fraction)",m/ n,"Il y a "+m+" multiples de "+k+" entre 1 et "+n+" : "+M("P = \\frac{"+m+"}{"+n+"} = "+FrS(m,n))+".","p-card",[],[TR(1/ k,"Compte les multiples de "+k+" entre 1 et "+n+".")]);};


const ARB=[["élèves d'un lycée","D","sont demi-pensionnaires","S","pratiquent un sport en club","est demi-pensionnaire","pratique un sport en club"],["clients d'un magasin","F","ont la carte de fidélité","A","achètent un produit en promotion","a la carte de fidélité","achète un produit en promotion"],
["habitants d'une ville","V","possèdent un vélo","T","prennent les transports en commun","possède un vélo","prend les transports en commun"],["spectateurs d'un festival","R","viennent de la région","B","ont un billet pour deux jours","vient de la région","a un billet pour deux jours"]];
const Pn=(x)=>"P_{"+x+"}",bar=(x)=>"\\overline{"+x+"}";
const arbreTexte=()=>{const[pop,A,a,B,b]=pk(ARB),pA=pk([15,20,25,30,35,40,45,55,60,65,70]),p1=pk([10,20,30,40,60,70,80,90,35,45,85]),p2=pk([10,15,25,30,50,65,75]);if(p1===p2||p1===100-pA||p2===pA)return null;
const txt="Parmi les "+pop+", "+pA+" % "+a+" (évènement "+M(A)+"). Parmi ceux-là, "+p1+" % "+b+" (évènement "+M(B)+") ; parmi les autres, "+p2+" % "+b+". On construit l'arbre pondéré (premier niveau : "+M(A)+" et "+M(bar(A))+").";
const br=pk([["de la racine vers "+M(bar(A)),(100-pA)/ 100,M("1 - "+N(pA/ 100)),"de la racine vers "+M(A),pA/ 100],["de "+M(A)+" vers "+M(bar(B)),(100-p1)/ 100,M("1 - "+N(p1/ 100)),"de "+M(A)+" vers "+M(B),p1/ 100],
["de "+M(bar(A))+" vers "+M(B),p2/ 100,"« parmi les autres » : "+M(Pn(bar(A))+"("+B+") = "+N(p2/ 100)),null,null],["de "+M(bar(A))+" vers "+M(bar(B)),(100-p2)/ 100,M("1 - "+N(p2/ 100)),"de "+M(bar(A))+" vers "+M(B),p2/ 100]]);
if(br[3]&&[pA,p1,p2].some((x)=>Math.abs(x/ 100-br[1])<1e-9))return null;
return V(txt+" Quelle probabilité porte la branche "+br[0]+" ?",r6(br[1]),"Branche "+br[0]+" : "+br[2]+" = "+M(N(r6(br[1])))+". Les branches issues d'un même nœud ont pour somme 1.","arbre-texte",
br[3]?[GR("Probabilité de la branche "+br[3]+" (même nœud de départ, lue dans le texte) ?",br[4],M(N(br[4]))+"."),GR("Les deux branches ont pour somme 1. Branche "+br[0]+" ?",r6(br[1]),M(N(r6(br[1])))+".")]
:[GR("Les « autres » sont les personnes de "+M(bar(A))+". Proportion de "+M(B)+" parmi elles ?",r6(br[1]),M(N(r6(br[1])))+".")],
[TR(p1/ 100,"C'est la proportion parmi les "+M(A)+" ; la branche demandée part d'un autre nœud ou mène à l'évènement contraire."),TR(r6((100-pA)/ 100*p2/ 100),"Ça, c'est la probabilité d'un chemin (produit de deux branches) ; on demande ce que porte une seule branche.")].filter((t)=>Math.abs(t.v-br[1])>1e-9));};
const arbreTraduire=()=>{const[pop,A,a,B,b,a1,b1]=pk(ARB),p=pk([12,18,24,35,42,64]),t=pk([0,1,2]);
const phr=t===0?"Parmi les "+pop+" qui "+a+", "+p+" % "+b+"."
:t===1?p+" % des "+pop+" "+a+" et "+b+".":"Parmi les "+pop+" qui "+b+", "+p+" % "+a+".";
const ok=t===0?Pn(A)+"("+B+")":t===1?"P("+A+" \\cap "+B+")":Pn(B)+"("+A+")";
const all=[Pn(A)+"("+B+")","P("+A+" \\cap "+B+")",Pn(B)+"("+A+")","P("+B+")"];
const why={[Pn(A)+"("+B+")"]:"« parmi les "+A+" » : on se restreint aux "+A+", c'est P_"+A+"("+B+").",["P("+A+" \\cap "+B+")"]:"« "+A+" et "+B+" » parmi TOUS : c'est l'intersection.",[Pn(B)+"("+A+")"]:"La condition est l'évènement après lequel on se restreint (« parmi les … »).",["P("+B+")"]:"P("+B+") porte sur toute la population, sans condition."};
const q=choose(M(A)+" : « la personne "+a1+" » ; "+M(B)+" : « la personne "+b1+" ». On lit : « "+phr+" » Quelle égalité traduit cette phrase ?",sh(all.map((x)=>[M(x+" = "+N(p/ 100)),x===ok,why[x]])),
t===1?"« "+p+" % des "+pop+" "+a+" et "+b+" » : intersection, "+M(ok+" = "+N(p/ 100))+".":"« Parmi les … » : on se restreint à un évènement, c'est une probabilité conditionnelle : "+M(ok+" = "+N(p/ 100))+".","arbre-traduire");
return Object.assign(q,{guide:[GR("La phrase commence-t-elle par « parmi les … » (1 oui, 0 non) ?",t===1?0:1,t===1?"Non : la proportion porte sur toute la population.":"Oui : probabilité conditionnelle.")]});};
const pUnion=(lv)=>()=>{const t=lv===2?pk([0,1]):pk([2,3]);
if(t===0){const a=ri(25,60)/ 100,b=ri(15,45)/ 100,i=ri(5,Math.min(a,b)*100-3)/ 100,u=r6(a+b-i);if(u>0.95)return null;
return V(M("A")+" et "+M("B")+" sont deux évènements avec "+M("P(A) = "+N(a))+", "+M("P(B) = "+N(b))+" et "+M("P(A \\cap B) = "+N(i))+". Calcule "+M("P(A \\cup B)")+".",u,
M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = "+N(a)+" + "+N(b)+" - "+N(i)+" = "+N(u))+".","p-union",[GR(M("P(A) + P(B)")+" ?",r6(a+b),M(N(r6(a+b)))+"."),GR("On retire "+M("P(A \\cap B)")+", comptée deux fois :",u,M(N(u))+".")],
[TR(r6(a+b),"Les issues de A ∩ B sont comptées dans P(A) ET dans P(B) : retire P(A ∩ B) une fois."),TR(r6(a+b-2*i),"On ne retire P(A ∩ B) qu'une seule fois.")]);}
if(t===1){const a=ri(15,45)/ 100,b=ri(15,45)/ 100,u=r6(a+b);
return V(M("A")+" et "+M("B")+" sont deux évènements incompatibles (ils ne peuvent pas se produire en même temps), avec "+M("P(A) = "+N(a))+" et "+M("P(B) = "+N(b))+". Calcule "+M("P(A \\cup B)")+".",u,
"Incompatibles : "+M("P(A \\cap B) = 0")+", donc "+M("P(A \\cup B) = "+N(a)+" + "+N(b)+" = "+N(u))+".","p-incompatibles",[GR("Que vaut "+M("P(A \\cap B)")+" pour des évènements incompatibles ?",0,M(0)+"."),GR(M("P(A \\cup B)")+" ?",u,M(N(u))+".")],
[TR(r6(a*b),"On ne multiplie pas : « ou » avec des évènements incompatibles, on additionne."),TR(r6(1-u),"C'est la probabilité de l'évènement contraire de A ∪ B.")]);}
if(t===2){const a=ri(30,60)/ 100,b=ri(25,50)/ 100,u=ri(Math.max(a,b)*100+5,Math.min(95,(a+b)*100-5))/ 100,i=r6(a+b-u);if(!(i>0))return null;
return V("Pour deux évènements, "+M("P(A) = "+N(a))+", "+M("P(B) = "+N(b))+" et "+M("P(A \\cup B) = "+N(u))+". Calcule "+M("P(A \\cap B)")+".",i,
M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)")+", donc "+M("P(A \\cap B) = "+N(a)+" + "+N(b)+" - "+N(u)+" = "+N(i))+".","p-inter-union",[GR(M("P(A) + P(B)")+" ?",r6(a+b),M(N(r6(a+b)))+"."),GR(M("P(A \\cap B) = P(A) + P(B) - P(A \\cup B)")+" ?",i,M(N(i))+".")],
[TR(r6(a*b),"A et B ne sont pas forcément indépendants : utilise la formule de la réunion."),TR(r6(u-a),"Isole P(A ∩ B) dans P(A ∪ B) = P(A) + P(B) − P(A ∩ B).")]);}
const[nA,cA,nB,cB,cI]=pk([["est un cœur",8,"est une figure (valet, dame ou roi)",12,3],["est rouge",16,"est un as",4,2],["est un pique",8,"est un 7, un 8 ou un 9",12,3],["est noire",16,"est une dame ou un roi",8,4]]),num=cA+cB-cI;
return VF("On tire une carte au hasard dans un jeu de 32 cartes (4 couleurs : cœur, carreau, pique, trèfle ; 8 cartes par couleur : 7, 8, 9, 10, valet, dame, roi, as). "+M("A")+" : « la carte "+nA+" » ; "+M("B")+" : « la carte "+nB+" ». Calcule "+M("P(A \\cup B)")+" (fraction).",num/ 32,
M("P(A) = \\frac{"+cA+"}{32}")+", "+M("P(B) = \\frac{"+cB+"}{32}")+", "+M("P(A \\cap B) = \\frac{"+cI+"}{32}")+" ; "+M("P(A \\cup B) = \\frac{"+cA+" + "+cB+" - "+cI+"}{32} = "+FrS(num,32))+".","p-union-cartes",
[GR("Combien de cartes réalisent à la fois A et B ?",cI,M(cI)+"."),GR("Combien de cartes réalisent A ou B ?",num,M(cA+" + "+cB+" - "+cI+" = "+num)+".")],
[TR((cA+cB)/ 32,"Les "+cI+" cartes communes sont comptées deux fois : retire-les une fois."),TR(cI/ 32,"C'est P(A ∩ B) ; on demande la réunion.")]);};
own("proba",{1:[pInt,pContraire(1),pSomme(1),pCard(1),old("proba",1,["urne","tombola","ampoules","de-*"]),old("proba",2,["somme","produit"])],
2:[pSomme(2),pCard(2),old("proba",2,["pieces","remise"]),old("proba",2,["somme","produit"]),pContraire(2),pUnion(2)],
3:[old("proba",3,["meme-couleur","sans-remise-rv","sans-remise-rr"]),old("proba",3,["au-moins-*"]),pSomme(3),pContraire(3),pUnion(3)]},
[["Probabilité entre 0 et 1 ; évènement contraire",["p-intervalle","p-contraire","erreur"]],["Somme des probabilités des issues ; équiprobabilité",["p-somme","p-card","urne","tombola","ampoules","de-*"]],["Deux épreuves ou plus (tableau, arbre)",["pieces","remise","somme","produit","meme-couleur","au-moins-*","sans-remise-*"]],["Réunion et intersection : P(A ∪ B), P(A ∩ B)",["p-union","p-incompatibles","p-inter-union","p-union-cartes"]]],
["Probabilité entre 0 et 1, évènement contraire, dé truqué, Card(A)/Card(Ω), deux dés","Somme des issues, multiples de k, pièces, tirage avec remise","Tirage sans remise, au moins une fois, dé truqué, contraire"]);

own("probcond",{1:[old("probcond",1,["case-manquante"]),old("probcond",1,["marginale"]),old("probcond",1,["conditionnelle"]),old("probcond",2,["arbre-inter"]),arbreTexte],
2:[old("probcond",2,["pab-tableau"]),old("probcond",2,["arbre-inter"]),old("probcond",1,["case-manquante"]),old("probcond",3,["definition"]),arbreTraduire,arbreTexte],
3:[old("probcond",3,["faux-positifs"]),old("probcond",3,["definition"]),old("probcond",3,["pba-tableau"]),old("probcond",2,["arbre-inter"]),arbreTraduire]},
[["Tableau croisé : compléter, fréquences marginales",["case-manquante","marginale"]],["Probabilité conditionnelle (tableau)",["conditionnelle","pab-tableau","pba-tableau","definition"]],["Arbre pondéré : probabilité d'un chemin",["arbre-inter"]],["Construire un arbre à partir d'un texte (langue ↔ notation)",["arbre-texte","arbre-traduire"]],["Inverser le conditionnement (faux positifs)",["faux-positifs"]]],
["Compléter un tableau croisé, fréquence marginale, fréquence conditionnelle, chemin d'un arbre","P_A(B) dans un tableau, chemin d'un arbre, case manquante, définition","Faux positifs, P(A ∩ B) ÷ P(A), P_B(A) dans un tableau, arbre"]);



const escP=(s)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PYc=(lines)=>'<pre class="py">'+escP(lines.join("\n"))+"</pre>";
const TT=(s)=>"<code>"+escP(s)+"</code>";
const typeVar=()=>{const[code,t,why]=pk([
[["a = 7","b = 2","x = a / b"],1,"La division / donne toujours un flottant (3.5)."],[["x = 10 // 4"],0,"// est la division entière : 10 // 4 = 2, un entier."],
[["prix = 4.50","x = prix * 2"],1,"4.50 est un flottant : le produit aussi (9.0)."],[['x = "12"'],2,"Les guillemets font de \"12\" une chaîne de caractères, pas un nombre."],
[["n = 3","x = n * n + 1"],0,"Produit et somme d'entiers : un entier (10)."],[['x = str(4) + "2"'],2,"str(4) est la chaîne \"4\" ; + met les chaînes bout à bout : \"42\"."],
[['x = int("5") + 1'],0,"int(\"5\") convertit la chaîne en entier 5 : x vaut 6, un entier."],[["x = 6 / 3"],1,"Même quand la division tombe juste, / donne un flottant (2.0)."]],);
const L=[["un entier (int)",t===0,"Regarde l'opération : / donne toujours un flottant, les guillemets une chaîne."],["un flottant (float)",t===1,t===0?"// est la division entière : le résultat est un entier.":"Pas de virgule (point) ni de division / : ce n'est pas un flottant."],["une chaîne de caractères (str)",t===2,"Il n'y a pas de guillemets autour de la valeur : ce n'est pas une chaîne."]];
const q=choose("Quel est le type de la variable "+TT("x")+" après ces instructions ?"+PYc(code),L,why,"type-variable");
return Object.assign(q,{guide:[GR("La valeur de "+TT("x")+" contient-elle des guillemets ? (1 oui, 0 non)",t===2?1:0,t===2?"Oui : c'est une chaîne.":"Non.")]});};
const COND=[["note","Le programme affiche « admis » si la note est d'au moins 10, « refusé » sinon.","note >= 10",["note > 10","« au moins 10 » : 10 est admis, il faut >=."],["note = 10","= affecte une valeur ; on compare avec == (et ici il faut >=)."],["note <= 10","Le sens est inversé : 9 serait admis."],["admis","refusé"]],
["age","Le programme affiche « majeur » si l'âge est de 18 ans ou plus, « mineur » sinon.","age >= 18",["age > 18","À 18 ans on est majeur : il faut >=."],["age == 18","== ne teste que l'égalité : 25 ans serait « mineur »."],["age < 18","Le sens est inversé."],["majeur","mineur"]],
["montant","Le programme affiche « livraison offerte » si le montant dépasse 50 € (strictement), « livraison payante » sinon.","montant > 50",["montant >= 50","« dépasse strictement » : 50 € tout juste n'est pas concerné."],["montant = 50","= affecte, il ne compare pas."],["montant < 50","Le sens est inversé."],["livraison offerte","livraison payante"]],
["n","Le programme affiche « pair » si l'entier n est pair, « impair » sinon.","n % 2 == 0",["n / 2 == 0","n / 2 vaut 0 seulement si n = 0 ; le reste de la division par 2 s'écrit n % 2."],["n % 2 = 0","= affecte une valeur ; on compare avec ==."],["n % 2 == 1","Reste 1 : c'est le test d'un nombre impair."],["pair","impair"]],
["temperature","Le programme affiche « gel » si la température est strictement négative, « pas de gel » sinon.","temperature < 0",["temperature <= 0","« strictement négative » : 0 n'est pas concerné."],["temperature > 0","Le sens est inversé."],["temperature == 0","Cela ne teste que 0 °C."],["gel","pas de gel"]]];
const completerTest=()=>{const[v,txt,ok,f1,f2,f3,[a,b]]=pk(COND);
const q=choose(txt+" Quelle condition faut-il écrire à la place des pointillés ?"+PYc(["if ........ :",'    print("'+a+'")',"else:",'    print("'+b+'")']),sh([[TT(ok),true],[TT(f1[0]),false,f1[1]],[TT(f2[0]),false,f2[1]],[TT(f3[0]),false,f3[1]]]),
"La condition "+TT(ok)+" est vraie exactement dans le cas « "+a+" » de l'énoncé.","completer-test");
return Object.assign(q,{guide:[GR("Pour comparer, Python utilise-t-il = (tape 1) ou == (tape 2) ?",2,"== compare ; = affecte une valeur à une variable.")]});};
const completerRange=(lv)=>()=>{const t=lv===2?pk([0,1]):pk([1,2]);
if(t===0){const k=ri(4,12),w=pk(["Bonjour","Bravo","Encore"]);
return V("On veut que ce programme affiche « "+w+" » exactement "+k+" fois. Quel nombre faut-il écrire à la place des pointillés ?"+PYc(["for i in range(......):",'    print("'+w+'")']),k,
TT("range("+k+")")+" parcourt les entiers de 0 à "+(k-1)+" : la boucle tourne "+k+" fois.","completer-range",[GR("Combien de tours fait la boucle "+TT("for i in range(5)")+" ?",5,"5 tours : i vaut 0, 1, 2, 3 puis 4."),GR("Nombre à écrire pour "+k+" tours ?",k,M(k)+".")],[TR(k-1,"range(n) va de 0 à n − 1 : cela fait n tours, pas n − 1."),TR(k+1,"range(n) fait déjà n tours (de 0 à n − 1).")]);}
if(t===1){const n=ri(12,60),S=(n*(n+1))/ 2;
return V("Ce programme doit afficher la somme "+M("1 + 2 + \\dots + "+n)+". Quel nombre faut-il écrire à la place des pointillés ?"+PYc(["s = 0","for i in range(1, ......):","    s = s + i","print(s)"]),n+1,
TT("range(1, b)")+" s'arrête à \\(b - 1\\) : pour que "+TT("i")+" aille jusqu'à "+n+", il faut "+M("b = "+(n+1))+" (le programme affiche alors "+S+").","completer-range",[GR("Avec "+TT("range(1, 6)")+", quelle est la dernière valeur prise par i ?",5,"5 : la borne 6 est exclue."),GR("Nombre à écrire pour que i aille jusqu'à "+n+" ?",n+1,M(n+1)+".")],[TR(n,"range(1, "+n+") s'arrête à "+(n-1)+" : il manquerait "+n+"."),TR(S,"On demande la borne à écrire dans range, pas la somme.")]);}
const p=pk([2,3,5]),n=ri(5,12),last=p*n;
return V("Ce programme doit afficher les "+n+" premiers multiples de "+p+" ("+p+", "+2*p+", …, "+last+"). Quel nombre faut-il écrire à la place des pointillés ?"+PYc(["for k in range(1, ......):","    print("+p+" * k)"]),n+1,
"Il faut k = 1, 2, …, "+n+" : "+TT("range(1, "+(n+1)+")")+" (la borne est exclue).","completer-range",[GR("Dernière valeur de k nécessaire ?",n,M(n)+"."),GR("Borne à écrire (exclue) ?",n+1,M(n+1)+".")],[TR(n,"range(1, "+n+") s'arrête à k = "+(n-1)+"."),TR(last+1,"Le programme affiche "+p+" × k : la borne porte sur k, pas sur le multiple.")]);};
const completerWhile=()=>{const[ctx,u0,m,seuil,mot]=pk([["Un capital de 1 500 € est placé à 4 % par an. On cherche au bout de combien d'années il dépasse strictement 2 000 €.",1500,1.04,2000,"dépasse strictement 2 000"],["Une population de 800 bactéries augmente de 25 % par heure. On cherche au bout de combien d'heures elle dépasse strictement 5 000 bactéries.",800,1.25,5000,"dépasse strictement 5 000"],["Un ordinateur coûte 1 200 € ; sa valeur baisse de 15 % par an. On cherche au bout de combien d'années elle devient strictement inférieure à 500 €.",1200,0.85,500,"devient strictement inférieure à 500"]]);
const up=m>1,ok=up?"c <= "+seuil:"c >= "+seuil;
const opts=up?[[TT(ok),true],[TT("c > "+seuil),false,"Avec c > "+seuil+", la boucle ne tourne pas du tout : la condition d'un while est celle pour CONTINUER."],[TT("c < "+seuil),false,"Si c vaut exactement "+seuil+", on doit continuer (« strictement ») : il faut <=."],[TT("c == "+seuil),false,"La boucle s'arrêterait aussitôt (c ne vaut pas "+seuil+" au départ)."]]
:[[TT(ok),true],[TT("c < "+seuil),false,"Avec c < "+seuil+", la boucle ne tourne pas : la condition d'un while est celle pour CONTINUER."],[TT("c > "+seuil),false,"Si c vaut exactement "+seuil+", on doit continuer (« strictement inférieure ») : il faut >=."],[TT("c != 0"),false,"Le seuil est "+seuil+", pas 0."]];
const q=choose(ctx+" Quelle condition faut-il écrire après "+TT("while")+" ?"+PYc(["c = "+u0,"n = 0","while ........ :","    c = c * "+m,"    n = n + 1","print(n)"]),sh(opts),
"La boucle continue TANT QUE le seuil n'est pas franchi : "+TT(ok)+". Elle s'arrête dès que c "+mot+".","completer-while");
return Object.assign(q,{guide:[GR("La condition d'un while est-elle celle pour continuer (1) ou pour s'arrêter (2) ?",1,"Pour continuer : la boucle tourne tant qu'elle est vraie.")]});};
own("algopy",{1:[old("algopy",1,["affectations"]),old("algopy",1,["fonction"]),old("algopy",1,["remise"]),old("algopy",2,["ecart"]),old("algopy",3,["boucle-for"]),typeVar,completerRange(2)],
2:[old("algopy",2,["si-sinon"]),old("algopy",2,["syracuse"]),old("algopy",2,["ecart"]),old("algopy",1,["fonction"]),old("algopy",3,["suite"]),completerTest,completerRange(2)],
3:[old("algopy",3,["boucle-while"]),old("algopy",3,["boucle-for"]),old("algopy",3,["suite"]),old("algopy",2,["syracuse"]),old("algopy",1,["remise"]),completerWhile,completerRange(3)]},
[["Affectations, formule, fonction ; type d'une variable",["affectations","fonction","remise","type-variable"]],["Instruction conditionnelle",["si-sinon","syracuse","ecart","completer-test"]],["Boucles bornées et non bornées",["boucle-for","boucle-while","suite","completer-range","completer-while"]]],
["Affectations, fonction, remise, si-sinon, boucle for","Si-sinon, Syracuse, écart, fonction, suite","Boucle while, boucle for, suite, Syracuse, remise"]);

Object.assign(FRCH10,{CL,clTab,classesMoy,classeMed,freq10,FUS,cap,freqFus,pInt,pContraire,pSomme,pCard});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

