







const CURIEUX=[];
const CUR_FAM={arnaque:{label:"Vrai ou arnaque ?",ic:"🕵️"},paradoxe:{label:"Ton intuition te trompe ?",ic:"🤯"},fermi:{label:"Estime !",ic:"🔭"},enigme:{label:"Énigme",ic:"🧩"},quotidien:{label:"Maths de tous les jours",ic:"🧭"}};
(function(){
const r6=(v)=>Math.round(v*1e6)/ 1e6;

const N=(v,k)=>{if(k!==undefined)v=+(+v).toFixed(k);let[i,f]=String(r6(v)).split(".");if(i.replace("-","").length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return i+(f?"{,}"+f:"");};
const T=(v,k)=>M(N(v,k));
const chf=(v)=>M(N(v,Number.isInteger(r6(v))?0:2).replace(/\{,\}(\d)$/,"{,}$10")+"\\ \\text{CHF}");
const pc=(v,k)=>M(N(v,k)+"\\,\\%");
const pk=R.pick,add=(o)=>CURIEUX.push(o);


add({key:"soldes",fam:"arnaque",uses:["pct"],outil:"les pourcentages successifs : on multiplie les coefficients (×0,7 puis ×0,8), on n'additionne pas les %.",
make(){
const a=pk([20,30,40]),b=pk([10,20,25]),P=pk([80,120,150,160,200,240]),f=(1-a/ 100)*(1-b/ 100),red=r6(100-100*f);
const obj=pk(["une veste","des baskets","un sac à dos","une trottinette"]);
return{titre:"Double réduction",q:"En vitrine : « "+pc(a)+" sur tout le magasin, et encore "+pc(b)+" à la caisse : "+pc(a+b)+" de réduction ! »",
bet:{q:"Cette publicité dit-elle vrai ?",choices:["Oui : c'est bien "+pc(a+b),"Arnaque : la réduction est plus petite","Arnaque : la réduction est plus grande"],good:1},
calc:{label:"Combien paies-tu "+obj+" affiché"+(obj.startsWith("des")?"s":obj==="une veste"||obj==="une trottinette"?"e":"")+" "+chf(P)+" ? (en CHF)",value:r6(P*f),round:0.01},
reveal:"−"+a+" % : on paie "+pc(100-a)+", donc "+M(N(P)+" \\cdot "+N(1-a/ 100)+" = "+N(P*(1-a/ 100)))+". Puis −"+b+" % <b>sur ce nouveau prix</b> : "+M(N(P*(1-a/ 100))+" \\cdot "+N(1-b/ 100)+" = "+N(P*f))+" CHF. Au total, on paie "+pc(100*f)+" du prix : la réduction est de "+pc(red)+", pas de "+pc(a+b)+"."};
}});
add({key:"yoyo",fam:"arnaque",uses:["pct"],outil:"les pourcentages : une hausse puis une baisse du même pourcentage ne s'annulent pas (×1,2 puis ×0,8 = ×0,96).",
make(){

const w=pk([
{s:"Une action",v:"vaut",P:[40,80,120,250],p:[10,20,25],t:["Lundi","Mardi","mardi soir"],up:"gagne",dn:"perd",pr:"elle"},
{s:"Un jeu vidéo",v:"coûte",P:[40,60,80],p:[10,20,25],t:["Pour sa sortie","Un mois plus tard","après ces deux changements"],up:"augmente de",dn:"baisse de",pr:"il"},
{s:"Un vélo électrique",v:"coûte",P:[2000,2500,3200],p:[10,20],t:["Au printemps","En automne","en automne"],up:"augmente de",dn:"baisse de",pr:"il"},
{s:"Un abonnement de streaming",v:"coûte",P:[15,20,25],p:[20,25],t:["En janvier","En juin","en juin"],up:"augmente de",dn:"baisse de",pr:"il"}]);
const p=pk(w.p),P=pk(w.P),f=(1+p/ 100)*(1-p/ 100),u=w.s.includes("abonnement")?" CHF par mois":" CHF";
return{titre:"Montagnes russes",q:w.s+" "+w.v+" "+T(P)+u+". "+w.t[0]+", son prix "+w.up+" "+pc(p)+". "+w.t[1]+", il "+w.dn+" "+pc(p)+".",
bet:{q:"Finalement, on est revenu…",choices:["au-dessus de "+T(P)+" CHF","exactement à "+T(P)+" CHF","en dessous de "+T(P)+" CHF"],good:2},
calc:{label:(w.v==="vaut"?"Que vaut-"+w.pr:"Combien coûte-t-"+w.pr)+" "+w.t[2]+" ? (en CHF)",value:r6(P*f),round:0.01},
reveal:"D'abord : "+M(N(P)+" \\cdot "+N(1+p/ 100)+" = "+N(P*(1+p/ 100)))+". Ensuite, la baisse de "+p+" % porte sur ce <b>nouveau</b> prix, plus grand : "+M(N(P*(1+p/ 100))+" \\cdot "+N(1-p/ 100)+" = "+N(P*f))+". Au total ×"+N(f).replace("{,}",",")+" : on a perdu "+pc(100-100*f)+"."};
}});
add({key:"format",fam:"arnaque",uses:["prop"],outil:"la proportionnalité : comparer des prix, c'est comparer le prix d'une même quantité (prix au litre).",
make(){
const A=pk([1.8,1.95,2.1,2.4]),pl=A/ 1.5,k=pk([0.9,0.94,1.06,1.1]),B=Math.round((pl*1.98*k)/ 0.05)*0.05,pl2=B/ 1.98,cheap=pl2<pl?1:0;
const drink=pk(["l'eau gazeuse","le thé froid","le jus de pomme"]);
return{titre:"Le grand format",q:"Au magasin, "+drink+" existe en bouteille de "+M("1{,}5\\ \\text{L}")+" à "+chf(A)+", ou en pack de "+M("6")+" canettes de "+M("33\\ \\text{cl}")+" à "+chf(B)+".",
bet:{q:"Lequel est le moins cher, à quantité égale ?",choices:["La bouteille de 1,5 l","Le pack de 6 canettes"],good:cheap},
calc:{label:"Prix d'un litre avec le pack (en CHF, au centime)",value:r6(pl2),round:0.01},
reveal:"Pack : "+M("6 \\cdot 0{,}33 = 1{,}98\\ \\text{L}")+", donc "+M(N(B)+" \\div 1{,}98 \\approx "+N(pl2,2))+" CHF le litre. Bouteille : "+M(N(A)+" \\div 1{,}5 = "+N(pl,2))+" CHF le litre. "+(cheap?"Le pack est moins cher.":"La bouteille est moins chère : le « grand » pack n'est pas toujours la bonne affaire.")};
}});
add({key:"promo",fam:"arnaque",uses:["pct"],outil:"les pourcentages : traduire une offre en réduction, puis comparer.",
make(){
const o=pk([["« 3 pour le prix de 2 »",3,2],["« le 2e à moitié prix »",2,1.5],["« 4 pour le prix de 3 »",4,3]]),D=pk([20,25,30]),eff=r6(100-(100*o[2])/ o[1]);
const good=Math.abs(eff-D)<1e-9?2:eff>D?0:1,it=pk(["pots de confiture","paquets de pâtes","cahiers","tubes de dentifrice"]);
return{titre:"Quelle offre choisir ?",q:"Tu veux acheter "+M(o[1])+" "+it+" identiques. Deux magasins : l'un fait "+o[0]+", l'autre fait −"+pc(D)+" sur chaque article (même prix de départ).",
bet:{q:"Où paies-tu le moins ?",choices:[o[0].replace(/« |»/g,"").trim(),"−"+D+" % sur chaque article","C'est pareil"],good},
calc:{label:"Quelle réduction en % représente "+o[0]+" ? (au dixième)",value:Math.round(eff*10)/ 10,round:0.1},
reveal:"Tu paies "+N(o[2]).replace("{,}",",")+" article"+(o[2]>=2?"s":"")+" sur "+o[1]+" : "+M("\\frac{"+N(o[2])+"}{"+o[1]+"} "+(Number.isInteger((o[2]/ o[1])*1000)?"= ":"\\approx ")+N(o[2]/ o[1],3))+", soit une réduction de "+pc(eff,1)+". "+(good===2?"Exactement autant que −"+D+" %.":good===0?"C'est mieux que −"+D+" %.":"C'est moins bien que −"+D+" %.")};
}});
add({key:"graphe",fam:"arnaque",uses:["pct","diagr"],outil:"la lecture critique d'un graphique : l'axe vertical ne commence pas à 0, les barres exagèrent l'écart. On calcule l'augmentation en %.",
make(){
const v1=R.int(92,97),d=R.int(2,4),v2=v1+d,base=v1-1,k=d+1,who=pk(["clients satisfaits (sur 100)","élèves inscrits","ventes (en milliers)"]);
const Y=(v)=>150-((v-base)/(v2-base))*115;
let g='<line x1="60" y1="150" x2="280" y2="150" class="f-line"/><line x1="60" y1="20" x2="60" y2="150" class="f-line"/>';
for(let v=base;v<=v2;v++)g+='<line x1="55" y1="'+Y(v)+'" x2="60" y2="'+Y(v)+'" class="f-line"/><text x="50" y="'+(Y(v)+4)+'" text-anchor="end" font-size="11" class="f-txt">'+v+"</text>";
g+='<rect x="95" y="'+Y(v1)+'" width="60" height="'+(150-Y(v1))+'" class="f-fill2"/><rect x="185" y="'+Y(v2)+'" width="60" height="'+(150-Y(v2))+'" fill="var(--margin)" fill-opacity="0.75"/>';
g+='<text x="125" y="168" text-anchor="middle" font-size="12" class="f-txt">Avant</text><text x="215" y="168" text-anchor="middle" font-size="12" class="f-txt">Après</text>';
const fig='<svg class="fig" viewBox="0 0 300 176" role="img" aria-label="diagramme en barres dont l\'axe commence à '+base+'">'+g+"</svg>";
return{titre:"Le graphique de la pub",q:"Une publicité montre ce graphique des "+who+" : « Grâce à notre nouvelle méthode, regardez la différence ! »",fig,
bet:{q:"La barre « Après » est "+k+" fois plus haute. Le nombre a-t-il été multiplié par "+k+" ?",choices:["Oui, à peu près ×"+k,"Non : il a augmenté de quelques %","On ne peut pas le savoir"],good:1},
calc:{label:"De combien de % a-t-il augmenté ? (au dixième)",value:Math.round(((v2-v1)/ v1)*1000)/ 10,round:0.1},
reveal:"L'axe commence à "+base+", pas à 0 : les barres ne montrent que ce qui dépasse "+base+". En réalité, de "+v1+" à "+v2+" : "+M("\\frac{"+d+"}{"+v1+"} \\approx "+N(d/ v1,3))+", soit "+pc(((v2-v1)/ v1)*100,1)+" d'augmentation."};
}});
add({key:"pizza",fam:"arnaque",uses:["disque"],outil:"l'aire du disque : π × r². Doubler le nombre de pizzas ne double pas le diamètre !",
make(){
const[D,d]=pk([[40,28],[30,20],[32,22],[36,26],[34,24]]),A1=Math.PI*(D/ 2)**2,A2=2*Math.PI*(d/ 2)**2;
return{titre:"La grande ou les deux petites ?",q:"Même prix : une pizza de "+M(D+"\\ \\text{cm}")+" de diamètre, ou deux pizzas de "+M(d+"\\ \\text{cm}")+".",
bet:{q:"Où y a-t-il le plus à manger ?",choices:["La grande","Les deux petites","C'est pareil"],good:A1>A2?0:1},
calc:{label:"Aire totale des deux petites pizzas (en cm², à l'unité)",value:Math.round(A2),round:1},
reveal:"Grande : "+M("\\pi \\cdot "+D/ 2+"^2 \\approx "+N(A1,0))+" cm². Deux petites : "+M("2 \\cdot \\pi \\cdot "+d/ 2+"^2 \\approx "+N(A2,0))+" cm². "+(A1>A2?"La grande gagne, alors que "+M("2 \\cdot "+d+" = "+2*d)+" cm semble bien plus que "+D+" cm : l'aire dépend du <b>carré</b> du rayon.":"Les deux petites gagnent, de peu : l'aire dépend du <b>carré</b> du rayon, il faut calculer.")};
}});
add({key:"credit",fam:"arnaque",uses:["pct"],outil:"le calcul du coût total et le pourcentage d'augmentation : « seulement … par mois » cache souvent un supplément.",
make(){
const P=pk([799,899,999,1199]),n=pk([24,36]),f=pk([1.12,1.18,1.25]),m=Math.ceil((P*f)/ n),tot=m*n,plus=((tot-P)/ P)*100;
const obj=pk([["Un téléphone","coûte"],["Un ordinateur portable","coûte"],["Une console et deux jeux","coûtent"]]);
return{titre:"« Seulement … par mois »",q:obj[0]+" "+obj[1]+" "+chf(P)+" comptant. La pub propose : « Seulement "+chf(m)+" par mois pendant "+n+" mois ! »",
bet:{q:"Au total, avec les mensualités, tu paies…",choices:["à peu près le même prix","un peu plus (moins de 5 % de plus)","nettement plus (plus de 10 % de plus)"],good:2},
calc:{label:"Combien paies-tu en tout ? (en CHF)",value:tot},
reveal:M(m+" \\cdot "+n+" = "+N(tot))+" CHF, soit "+M(N(tot-P))+" CHF de plus que le prix comptant : "+pc(plus,1)+" de plus."};
}});
add({key:"tva",fam:"arnaque",sys:"CH",uses:["pct"],outil:"les pourcentages : retrouver le prix avant une hausse, c'est diviser par 1,081, pas enlever 8,1 %.",
make(){
const HT=pk([200,250,400,600,1200]),TTC=r6(HT*1.081),wrong=r6(TTC*0.919);
return{titre:"Le prix hors taxe",q:"En Suisse, la TVA est de "+pc(8.1)+" : le prix TTC est le prix hors taxe augmenté de 8,1 %. Un vendeur affiche "+chf(TTC)+" TTC et dit : « Pour le prix hors taxe, j'enlève 8,1 % : "+chf(wrong)+". »",
bet:{q:"A-t-il raison ?",choices:["Oui, c'est le bon prix hors taxe","Non, le vrai prix hors taxe est un peu plus élevé","Non, le vrai prix hors taxe est un peu plus bas"],good:1},
calc:{label:"Quel est le vrai prix hors taxe ? (en CHF)",value:HT,round:0.01},
reveal:"TTC = HT · 1,081, donc HT = "+M(N(TTC)+" \\div 1{,}081 = "+N(HT))+" CHF. Les 8,1 % se calculent sur le prix hors taxe, plus petit : enlever 8,1 % du prix TTC enlève trop ("+chf(r6(TTC-wrong))+" au lieu de "+chf(r6(TTC-HT))+")."};
}});
add({key:"points",fam:"arnaque",uses:["pct"],outil:"la différence entre « points de pourcentage » et pourcentage d'augmentation.",
make(){
const t1=pk([2,4,5]),d=pk([1,2]),t2=t1+d,rel=(d/ t1)*100,what=pk([["Le taux d'intérêt de ton compte épargne","ce taux"],["Le taux de chômage d'une région","ce taux"],["La part d'élèves qui viennent à vélo","cette part"]]);
return{titre:"Le titre du journal",q:what[0]+" passe de "+pc(t1)+" à "+pc(t2)+". Le journal titre : « Hausse de "+d+" % ! »",
bet:{q:"Ce titre décrit-il bien la hausse ?",choices:["Oui, c'est une hausse de "+d+" %","Non : en proportion, la hausse est bien plus forte","Non : la hausse est plus faible"],good:1},
calc:{label:"De combien de % "+what[1]+" a-t-"+(what[1]==="cette part"?"elle":"il")+" augmenté, par rapport à sa valeur de départ ?",value:rel},
reveal:"Il a gagné "+d+" <b>point"+(d>1?"s":"")+"</b> de pourcentage. Mais par rapport au départ : "+M("\\frac{"+d+"}{"+t1+"} = "+N(d/ t1))+", soit une hausse de "+pc(rel)+". Les deux phrases sont différentes ; les journaux les confondent souvent."};
}});
add({key:"gratuit",fam:"arnaque",uses:["pct"],outil:"la proportionnalité et les pourcentages : « +50 % gratuit » baisse le prix unitaire de 33,3 %, pas de 50 %.",
make(){
const[b,red]=pk([[25,20],[50,100/ 3],[100,50]]),D=pk(b===50?[30,35,40]:b===25?[20,25,30]:[40,45,50]),good=Math.abs(red-D)<1e-9?2:red>D?0:1;
const it=pk(["paquet de céréales","flacon de gel douche","sachet de bonbons"]);
return{titre:"Plus de produit ou moins cher ?",q:"Deux offres pour le même "+it+" : « +"+pc(b)+" de produit gratuit » (même prix, plus de contenu), ou « −"+pc(D)+" sur le prix ».",
bet:{q:"Quelle offre baisse le plus le prix de chaque gramme ?",choices:["+"+b+" % gratuit","−"+D+" % sur le prix","C'est pareil"],good},
calc:{label:"« +"+b+" % gratuit » : de combien de % baisse le prix d'un gramme ? (au dixième)",value:Math.round(red*10)/ 10,round:0.1},
reveal:"Pour le même prix, tu as "+M(N(1+b/ 100))+" fois plus : chaque gramme coûte "+M("\\frac{1}{"+N(1+b/ 100)+"} \\approx "+N(1/(1+b/ 100),3))+" du prix, soit "+pc(red,1)+" de moins. "+(good===2?"Exactement comme −"+D+" %.":good===0?"Mieux que −"+D+" %.":"Moins bien que −"+D+" % : « +"+b+" % » impressionne plus qu'il ne rapporte.")};
}});


add({key:"corde",fam:"paradoxe",uses:["disque"],outil:"le périmètre du cercle : P = 2πr. Rallonger le périmètre de L augmente le rayon de L ÷ 2π, quelle que soit la taille du cercle.",
make(){
const L=pk([1,2,3]),h=(100*L)/(2*Math.PI);
return{titre:"La corde autour de la Terre",q:"On tend une corde tout autour de la Terre, le long de l'équateur (environ "+M("40\\text{'}000\\ \\text{km}")+"). Puis on la rallonge de "+M(L+"\\ \\text{m}")+" et on la soulève partout à la même hauteur.",
bet:{q:"À quelle hauteur au-dessus du sol se trouve-t-elle ?",choices:["Moins d'un millimètre","Environ un centimètre","Assez haut pour qu'un chat "+(L===1?"maigre ":"")+"passe dessous"],good:2},
calc:{label:"Calcule cette hauteur (en cm, au dixième)",value:Math.round(h*10)/ 10,round:0.1},
reveal:"Périmètre "+M("P = 2\\pi r")+". Si "+M("P")+" grandit de "+M(L+"\\ \\text{m}")+", "+M("r")+" grandit de "+M("\\frac{"+L+"}{2\\pi} \\approx "+N(h/ 100,3))+" m, soit "+M(N(h,1)+"\\ \\text{cm}")+". Surprise : ce résultat ne dépend pas du rayon de la Terre. Ce serait pareil autour d'un ballon de foot !"};
}});
add({key:"tete",fam:"paradoxe",uses:["disque"],outil:"le périmètre du cercle : la tête décrit un cercle de rayon plus grand (r + ta taille).",
make(){
const t=pk([1.55,1.6,1.65,1.7]),d=2*Math.PI*t;
return{titre:"La tête ou les pieds ?",q:"Imagine que tu fasses le tour de la Terre à pied, le long de l'équateur. Tu mesures "+M(t.toFixed(2).replace(".","{,}")+"\\ \\text{m}")+".",
bet:{q:"Qui parcourt la plus grande distance ?",choices:["Tes pieds","Ta tête, de quelques millimètres","Ta tête, de plusieurs mètres","Les deux, exactement autant"],good:2},
calc:{label:"De combien de mètres la tête parcourt-elle plus que les pieds ? (au dixième)",value:Math.round(d*10)/ 10,round:0.1},
reveal:"Les pieds décrivent un cercle de rayon "+M("r")+", la tête un cercle de rayon "+M("r + "+N(t))+". Différence : "+M("2\\pi (r + "+N(t)+") - 2\\pi r = 2\\pi \\cdot "+N(t)+" \\approx "+N(d,1))+" m. Encore une fois, le rayon de la Terre a disparu du calcul."};
}});
add({key:"vmoy",fam:"paradoxe",uses:["vitesse"],outil:"la vitesse moyenne : distance totale ÷ durée totale (et non la moyenne des deux vitesses).",
make(){
const[v1,v2,d]=pk([[60,40,120],[30,60,60],[60,90,180],[40,120,120],[50,75,150],[80,120,240]]),t1=d/ v1,t2=d/ v2,vm=(2*d)/(t1+t2),veh=pk(["en voiture","en scooter","en bus"]);
return{titre:"L'aller et le retour",q:"Tu fais "+M(d+"\\ \\text{km}")+" "+veh+" à "+M(v1+"\\ \\text{km/h}")+" de moyenne, puis le même trajet au retour à "+M(v2+"\\ \\text{km/h}")+".",
bet:{q:"Ta vitesse moyenne sur l'aller-retour est…",choices:["exactement "+String((v1+v2)/ 2).replace(".",",")+" km/h","moins de "+String((v1+v2)/ 2).replace(".",",")+" km/h","plus de "+String((v1+v2)/ 2).replace(".",",")+" km/h"],good:1},
calc:{label:"Calcule ta vitesse moyenne (en km/h)",value:vm},
reveal:"Aller : "+M(d+" \\div "+v1+" = "+N(t1))+" h ; retour : "+M(d+" \\div "+v2+" = "+N(t2))+" h. Vitesse moyenne : "+M(2*d+" \\div "+N(t1+t2)+" = "+N(vm))+" km/h. Tu passes plus de temps à la vitesse lente : elle pèse plus dans la moyenne."};
}});
add({key:"patates",fam:"paradoxe",uses:["pct"],outil:"les pourcentages : ce qui ne change pas (la matière sèche) sert de point d'appui.",
make(){
const m=pk([50,100,200]),[w1,w2]=pk([[99,98],[99,97],[98,96],[99,96]]),dry=(m*(100-w1))/ 100,F=dry/((100-w2)/ 100),[food,fem]=pk([["pommes de terre",1],["concombres",0],["pastèques",1]]),E=fem?"elles":"ils",fa=fem?"faites":"faits";
return{titre:"Les "+food+" qui sèchent",q:"Tu as "+M(m+"\\ \\text{kg}")+" de "+food+", "+fa+" à "+pc(w1)+" d'eau. Tu les laisses sécher au soleil, et maintenant "+E+" sont "+fa+" à "+pc(w2)+" d'eau.",
bet:{q:"Combien pèsent-"+E+" maintenant ?",choices:["Presque pareil (un peu moins de "+m+" kg)","Environ les trois quarts","Beaucoup moins : la moitié ou moins"],good:2},
calc:{label:"Leur masse maintenant (en kg, au dixième ou en fraction)",value:F,round:Number.isInteger(r6(F*10))?undefined:0.1},
reveal:"La matière sèche ne s'évapore pas : "+pc(100-w1)+" de "+m+" kg = "+M(N(dry))+" kg. Maintenant, elle représente "+pc(100-w2)+" de la masse : "+M(N(dry)+" \\div "+N((100-w2)/ 100)+(Number.isInteger(r6(F*10))?" = "+N(F):" \\approx "+N(Math.round(F*10)/ 10)))+" kg. La part sèche a été multipliée par "+N((100-w2)/(100-w1))+" : la masse est divisée d'autant."};
}});
add({key:"monty",fam:"paradoxe",uses:["proba"],outil:"les probabilités : ton premier choix a 1 chance sur 3 d'être bon ; l'animateur, qui sait, ne change pas cela.",
make(){
const c=pk([
{n:"portes",un:"une porte",lot:"une voiture",vides:"des chèvres",d:"derrière l'une",d2:"derrière les deux autres",v:"ouvre une des deux autres, derrière laquelle il y a une chèvre",ch:"une"},
{n:"gobelets",un:"un gobelet",lot:"une bille",vides:"rien",d:"sous l'un",d2:"sous les deux autres",v:"soulève un des deux autres : il est vide",ch:"un"},
{n:"boîtes",un:"une boîte",lot:"un billet de concert",vides:"des chaussettes",d:"dans l'une",d2:"dans les deux autres",v:"ouvre une des deux autres : des chaussettes",ch:"une"}]);
return{titre:"Garder ou changer ?",q:"Il y a 3 "+c.n+" : "+c.d+" se trouve "+c.lot+", "+c.d2+", "+c.vides+". Tu en choisis "+c.ch+". L'animateur, qui sait où est le lot, "+c.v+". Il te propose de changer pour "+(c.ch==="un"?"le dernier":"la dernière")+".",
bet:{q:"Que fais-tu ?",choices:["Je garde mon choix","Je change","C'est pareil : une chance sur deux"],good:1},
calc:{label:"Probabilité de gagner si tu changes (fraction)",value:2/ 3},
reveal:"Ton premier choix est bon dans 1 cas sur 3 : alors changer fait perdre. Dans les 2 autres cas, tu as choisi "+c.un+" perdant"+(c.ch==="une"?"e":"")+", l'animateur est <b>obligé</b> de montrer l'autre mauvais, et changer fait gagner. Donc "+M("P(\\text{gagner en changeant}) = \\frac{2}{3}")+". Fais l'essai avec 3 cartes et un ami : sur 30 parties, tu verras."};
}});
add({key:"anniv",fam:"paradoxe",uses:["proba"],outil:"le dénombrement : avec n personnes, il y a n(n − 1) ÷ 2 paires possibles, bien plus qu'on ne croit.",
make(){
const n=pk([23,25,28,30]),pairs=(n*(n-1))/ 2;let q=1;for(let k=0;k<n;k++)q*=(365-k)/ 365;const p=(1-q)*100;
return{titre:"Le même anniversaire",q:"Dans une classe de "+M(n)+" élèves, on cherche deux élèves nés le même jour de l'année (pas forcément la même année).",
bet:{q:"La probabilité d'en trouver au moins deux est…",choices:["très petite (moins de 10 %)","environ 1 chance sur 2, ou plus","presque certaine (plus de 99 %)"],good:1},
calc:{label:"Combien de paires d'élèves différentes peut-on former dans cette classe ?",value:pairs},
reveal:"Chaque élève forme une paire avec les "+(n-1)+" autres : "+M("\\frac{"+n+" \\cdot "+(n-1)+"}{2} = "+pairs)+" paires (on divise par 2, car la paire A-B est la même que B-A). Chacune a une petite chance d'être « gagnante », mais il y en a beaucoup : la probabilité vaut environ "+pc(p,0)+". Teste avec ta classe !"};
}});
add({key:"pliage",sys:"CH",fam:"paradoxe",uses:["puiss"],outil:"les puissances : chaque pliage multiplie l'épaisseur par 2, donc k pliages par 2^k.",
make(){
const k=pk([8,10,12]),e=0.01*2**k,lune=(0.1*2**42)/ 1e6;
return{titre:"Plier une feuille",q:"Une feuille de papier a une épaisseur de "+M("0{,}1\\ \\text{mm}")+". À chaque pliage en deux, son épaisseur double. (En vrai, on ne réussit pas plus de 7 ou 8 pliages.)",
bet:{q:"Si on pouvait la plier 42 fois, son épaisseur serait…",choices:["celle d'un immeuble","la hauteur du Cervin","plus que la distance Terre–Lune"],good:2},
calc:{label:"Épaisseur après "+k+" pliages (en cm, au dixième)",value:Math.round(e*10)/ 10,round:0.1},
reveal:"Après "+k+" pliages : "+M("0{,}1 \\cdot 2^{"+k+"} = "+N(0.1*2**k))+" mm, soit "+M(N(e,1))+" cm. Après 42 : "+M("0{,}1 \\cdot 2^{42}")+" mm ≈ "+M(N(Math.round(lune/ 1000)*1000))+" km. La Lune est à environ 384'000 km : on la dépasse !"};
}});
add({key:"centimes",fam:"paradoxe",uses:["puiss"],outil:"les puissances de 2 : une croissance qui double chaque jour finit par exploser (croissance exponentielle).",
make(){
const big=pk([10000,100000,1000000]),j=pk([15,18,20]),vj=2**(j-1)/ 100,v30=2**29/ 100;
return{titre:"Le cadeau qui double",q:"On te propose deux cadeaux. A : "+chf(big)+" tout de suite. B : 1 centime le 1er jour, 2 centimes le 2e, 4 le 3e… le montant double chaque jour, pendant 30 jours (tu reçois le montant du 30e jour).",
bet:{q:"Que choisis-tu ?",choices:["Le cadeau A","Le cadeau B","C'est à peu près pareil"],good:1},
calc:{label:"Combien reçois-tu le "+j+"e jour avec B ? (en CHF)",value:vj,round:0.01},
reveal:"Le jour "+M("n")+", on reçoit "+M("2^{n-1}")+" centimes. Jour "+j+" : "+M("2^{"+(j-1)+"} = "+N(2**(j-1)))+" centimes = "+chf(vj)+". Jour 30 : "+M("2^{29}")+" centimes ≈ "+chf(Math.round(v30))+" !"};
}});
add({key:"cube",fam:"paradoxe",uses:["vol","puiss"],outil:"l'agrandissement : longueurs ×k, aires ×k², volumes ×k³.",
make(){
const k=pk([2,3]),a=pk([2,3,4,5]),obj=pk(["un cube de chocolat","une boîte cubique","un dé en bois"]);
return{titre:"Deux fois plus grand ?",q:"On fabrique "+obj+" d'arête "+M(a+"\\ \\text{cm}")+". Puis un modèle "+(k===2?"deux":"trois")+" fois plus grand : toutes les longueurs sont multipliées par "+M(k)+".",
bet:{q:"Le volume est multiplié par…",choices:[String(k),String(k*k),String(k**3)],good:2},
calc:{label:"Volume du grand modèle (en cm³)",value:(k*a)**3},
reveal:"Petit : "+M(a+"^3 = "+a**3)+" cm³. Grand : arête "+M(k*a)+" cm, "+M((k*a)+"^3 = "+(k*a)**3)+" cm³, soit "+M(k**3)+" fois plus ("+M(k+" \\cdot "+k+" \\cdot "+k)+" : une fois par dimension). C'est pour ça qu'un éléphant a des pattes si épaisses."};
}});
add({key:"des",fam:"paradoxe",uses:["proba"],outil:"les probabilités : on compte les cas favorables parmi les 36 cas également probables.",
make(){
const s=pk([5,6,8,9,10]),fav=6-Math.abs(7-s),g=gcd(fav,36);
return{titre:"La somme des deux dés",q:"On lance deux dés équilibrés et on additionne les points. Ton ami parie sur "+M(s)+", toi sur "+M(12)+".",
bet:{q:"Qui a le plus de chances de gagner ?",choices:["Toi (12)","Ton ami ("+s+")","C'est pareil : toutes les sommes se valent"],good:1},
calc:{label:"Probabilité d'obtenir une somme de "+s+" (fraction)",value:fav/ 36},
reveal:"Il y a "+M("6 \\cdot 6 = 36")+" résultats également probables (dé 1, dé 2). Pour 12, un seul : (6 ; 6). Pour "+s+" : "+fav+" cas, donc "+M("\\frac{"+fav+"}{36}"+(g>1?" = \\frac{"+fav/ g+"}{"+36/ g+"}":""))+". La somme 7 est la plus fréquente (6 cas)."};
}});
add({key:"moyenne",fam:"paradoxe",uses:["diagr"],outil:"la moyenne est sensible aux valeurs extrêmes ; la médiane l'est beaucoup moins.",
make(){
const n=pk([9,19]),s=pk([4500,5000,5500]),boss=pk([40000,60000,80000]),mean=(n*s+boss)/(n+1);
return{titre:"Le salaire moyen",q:"Une petite entreprise : "+M(n)+" employés gagnent "+chf(s)+" par mois, la patronne "+chf(boss)+". L'annonce d'emploi dit : « Salaire moyen chez nous : "+chf(Math.round(mean))+" ! »",
bet:{q:"Ce salaire moyen donne-t-il une bonne idée de ce que tu gagnerais ?",choices:["Oui, c'est ce que gagnent la plupart","Non : il est gonflé par un seul salaire","Non : il est trop bas"],good:1},
calc:{label:"Calcule ce salaire moyen (en CHF, à l'unité)",value:Math.round(mean),round:1},
reveal:"Moyenne : "+M("\\frac{"+n+" \\cdot "+N(s)+" + "+N(boss)+"}{"+(n+1)+"} \\approx "+N(mean,0))+" CHF. Pourtant, "+n+" personnes sur "+(n+1)+" gagnent "+chf(s)+" : c'est la <b>médiane</b>. Une seule valeur extrême tire la moyenne vers le haut."};
}});



const P=(v)=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,"'");
const mag=(v,opts)=>{const good=opts.findIndex((o,i)=>i===opts.length-1||v<Math.sqrt(o*opts[i+1]));return good;};
add({key:"coeur",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de durées (minutes → heures → jours → année).",
make(){
const b=pk([60,70,80]),v=b*60*24*365,opts=[40000,4e6,4e7,4e9];
return{titre:"Boum-boum",q:"Au repos, ton cœur bat environ "+M(b)+" fois par minute.",
bet:{q:"Combien de fois bat-il en une année ?",choices:["environ 40'000 fois","environ 4 millions de fois","environ 40 millions de fois","environ 4 milliards de fois"],good:mag(v,opts)},
calc:{label:"Calcule le nombre de battements en une année (365 jours)",value:v,range:[v*0.95,v*1.05]},
reveal:M(b+" \\cdot 60 \\cdot 24 \\cdot 365 = "+N(v))+" : plus de "+P(Math.floor(v/ 1e6))+" millions de battements par an, sans jamais s'arrêter."};
}});
add({key:"cheveux",fam:"fermi",uses:["decmul"],outil:"la multiplication par un grand nombre et les conversions (mm → m).",
make(){
const n=pk([100000,120000,150000]),g=pk([0.3,0.35,0.4]),v=(n*g)/ 1000;
return{titre:"Tes cheveux poussent",q:"Tu as environ "+M(N(n))+" cheveux sur la tête. Chacun pousse d'environ "+M(N(g)+"\\ \\text{mm}")+" par jour.",
bet:{q:"Mis bout à bout, de combien tes cheveux poussent-ils en tout chaque jour ?",choices:["quelques millimètres","quelques centimètres","quelques mètres","plusieurs dizaines de mètres"],good:3},
calc:{label:"Longueur totale poussée en un jour (en m)",value:r6(v),range:[v*0.95,v*1.05]},
reveal:M(N(n)+" \\cdot "+N(g)+" = "+N(n*g))+" mm, soit "+M(N(v))+" m par jour, à peu près la longueur d'une piscine !"};
}});
add({key:"leman",fam:"fermi",sys:"CH",uses:["decdiv"],outil:"la division et les conversions de longueurs (km → m).",
make(){
const f=pk([200,250]),L=pk([12.5,11]),rl=(f*L)/ 100,v=200000/ rl;
return{titre:"Le tour du Léman en papier toilette",q:"La rive du Léman mesure environ "+M("200\\ \\text{km}")+". Un rouleau de papier toilette a "+M(f)+" feuilles de "+M(N(L)+"\\ \\text{cm}")+".",
bet:{q:"Combien de rouleaux pour faire le tour du lac ?",choices:["environ 80","environ 800","environ 8'000","environ 80'000"],good:mag(v,[80,800,8000,80000])},
calc:{label:"Nombre de rouleaux nécessaires (arrondi)",value:Math.round(v),range:[v*0.95,v*1.05]},
reveal:"Un rouleau : "+M(f+" \\cdot "+N(L)+" = "+N(f*L))+" cm = "+M(N(rl))+" m. "+M("200\\text{'}000 \\div "+N(rl)+" \\approx "+N(Math.round(v)))+" rouleaux."};
}});
add({key:"milliard",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions de durées (secondes → années).",
make(){
const what=pk([["un milliard de secondes",1e9,"ans"],["un million de secondes",1e6,"jours"]]),v=what[2]==="ans"?what[1]/(3600*24*365):what[1]/(3600*24);
const ch=what[2]==="ans"?["environ 3 ans","environ 32 ans","plus de 300 ans"]:["environ 1 jour","environ 12 jours","environ 1 an"];
return{titre:"Un "+what[0].split(" ")[1]+" de secondes",q:"On fête souvent les anniversaires en années. Et si on fêtait "+what[0]+" ?",
bet:{q:what[0].charAt(0).toUpperCase()+what[0].slice(1)+", ça dure…",choices:ch,good:1},
calc:{label:"Combien "+(what[2]==="ans"?"d'années":"de jours")+" ? (au dixième)",value:Math.round(v*10)/ 10,range:[v*0.92,v*1.08]},
reveal:what[2]==="ans"?"Une année : "+M("3600 \\cdot 24 \\cdot 365 = 31\\text{'}536\\text{'}000")+" s. "+M("10^9 \\div 31\\text{'}536\\text{'}000 \\approx "+N(v,1))+" ans. Un milliard, c'est mille fois un million !":"Un jour : "+M("3600 \\cdot 24 = 86\\text{'}400")+" s. "+M("1\\text{'}000\\text{'}000 \\div 86\\text{'}400 \\approx "+N(v,1))+" jours. Et un milliard de secondes ? Environ 32 ans !"};
}});
add({key:"pas",sys:"CH",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions (km → m).",
make(){
const[trip,d]=pk([["de Genève à Lausanne",60],["de Genève à Nyon",25],["de Lausanne à Montreux",28]]),p=pk([0.6,0.7,0.75]),v=(d*1000)/ p;
return{titre:"À pied !",q:"Tu marches "+trip+" (environ "+M(d+"\\ \\text{km}")+"). Un de tes pas mesure environ "+M(N(p)+"\\ \\text{m}")+".",
bet:{q:"Combien de pas fais-tu ?",choices:["moins de 10'000","entre 10'000 et 200'000","plus d'un million"],good:v<1e4?0:v<2e5?1:2},
calc:{label:"Calcule le nombre de pas (arrondi)",value:Math.round(v),range:[v*0.97,v*1.03]},
reveal:M(d+"\\ \\text{km} = "+N(d*1000)+"\\ \\text{m}")+" ; "+M(N(d*1000)+" \\div "+N(p)+" \\approx "+N(Math.round(v)))+" pas. Une montre connectée en compte environ 10'000 par jour chez quelqu'un d'actif."};
}});
add({key:"compter",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions de durées.",
make(){
const n=pk([1e6,1e5]),v=n/ 86400;
return{titre:"Compter jusqu'à "+P(n),q:"Tu comptes à voix haute : un nombre par seconde, sans jamais t'arrêter (ni pour dormir, ni pour manger).",
bet:{q:"Combien de temps pour arriver à "+P(n)+" ?",choices:n===1e6?["environ 3 heures","environ 12 jours","environ 1 an"]:["environ 1 heure","environ un jour","environ un mois"],good:1},
calc:{label:"Combien de jours ? (au dixième)",value:Math.round(v*10)/ 10,range:[v*0.92,v*1.08]},
reveal:"Un jour = "+M("24 \\cdot 3600 = 86\\text{'}400")+" s. "+M(N(n)+" \\div 86\\text{'}400 \\approx "+N(v,1))+" jour"+(v>=2?"s":"")+". En vrai, les grands nombres se disent lentement : « sept cent quatre-vingt-dix-neuf mille… » prend plus d'une seconde !"};
}});
add({key:"douche",fam:"fermi",uses:["decmul"],outil:"la multiplication et la comparaison de volumes (litres).",
make(){
const deb=pk([8,10,12]),m=pk([5,8,10]),v=deb*m*365,bain=150;
return{titre:"L'eau de la douche",q:"Une douche débite environ "+M(deb)+" litres d'eau par minute. Tu prends chaque jour une douche de "+M(m+"\\ \\text{min}")+".",
bet:{q:"En une année, cela fait combien de baignoires pleines ("+bain+" L) ?",choices:["moins de 10","entre 10 et 50","entre 50 et 500","plus de 500"],good:v/ bain<10?0:v/ bain<50?1:v/ bain<500?2:3},
calc:{label:"Litres d'eau en une année",value:v,range:[v*0.97,v*1.03]},
reveal:M(deb+" \\cdot "+m+" \\cdot 365 = "+N(v))+" litres, soit environ "+P(v/ bain)+" baignoires ("+M(N(v)+" \\div "+bain)+")."};
}});


add({key:"poignees",fam:"enigme",uses:[],outil:"le dénombrement : chacun serre n − 1 mains, et chaque poignée est comptée deux fois.",
make(){
const n=R.int(6,14),v=(n*(n-1))/ 2,ctx=pk(["À une fête","Au début d'un match de basket","Pour le dernier jour de l'année"]);
return{titre:"Les poignées de main",q:ctx+", "+M(n)+" personnes se serrent toutes la main, une seule fois par paire.",
bet:{q:"Combien de poignées de main en tout ?",choices:["moins de "+2*n,"entre "+2*n+" et "+n*n,"plus de "+n*n],good:v<2*n?0:v<=n*n?1:2},
calc:{label:"Nombre de poignées de main",value:v},
reveal:"Chacun serre "+M(n-1)+" mains : "+M(n+" \\cdot "+(n-1)+" = "+n*(n-1))+". Mais chaque poignée relie deux personnes : on l'a comptée deux fois. "+M(n*(n-1)+" \\div 2 = "+v)+"."};
}});
add({key:"chaussettes",fam:"enigme",uses:[],outil:"le raisonnement du « pire cas » (principe des tiroirs).",
make(){
const r=R.int(5,12),b=R.int(5,12),two=R.rand()<0.5,v=two?b+2:3;
return{titre:"Dans le noir",q:"Ton tiroir contient "+M(r)+" chaussettes rouges et "+M(b)+" bleues, toutes mélangées. Il fait noir : tu ne vois pas les couleurs.",
bet:{q:two?"Combien dois-tu en prendre, au minimum, pour être <b>sûr</b> d'avoir deux rouges ?":"Combien dois-tu en prendre, au minimum, pour être <b>sûr</b> d'avoir deux chaussettes de la même couleur ?",choices:two?["2",String(b+2),String(r+b)]:["3",String(Math.max(r,b)+1),String(r+b)],good:two?1:0},
calc:{label:"Nombre minimum de chaussettes",value:v},
reveal:two?"Pire cas : tu tires d'abord les "+b+" bleues. Il en faut encore 2, forcément rouges : "+M(b+" + 2 = "+(b+2))+".":"Avec 2 chaussettes, tu peux avoir une rouge et une bleue. La 3e est forcément de la même couleur que l'une des deux : 3 suffisent, quel que soit le nombre de chaussettes !"};
}});
add({key:"gauss",fam:"enigme",uses:[],outil:"l'astuce de Gauss : on additionne la somme avec elle-même à l'envers, chaque paire vaut n + 1.",
make(){


const n=pk([40,50,60,80,120,200]),v=(n*(n+1))/ 2;
return{titre:"L'astuce du petit Gauss",q:"Vers 1785, un maître d'école demande à ses élèves d'additionner tous les nombres de 1 à 100, pour avoir la paix un moment. Le petit Carl Friedrich Gauss, 8 ans, répond "+P(5050)+" au bout d'une minute. À ton tour, avec les nombres de 1 à "+M(n)+".",
bet:{q:"La somme de 1 à "+n+" est environ…",choices:[P(n*10),P(n*n/ 2),P(n*n*5)],good:1},
calc:{label:"Calcule "+M("1 + 2 + 3 + \\dots + "+n),value:v},
reveal:"Écris la somme deux fois, à l'endroit et à l'envers : "+M("(1 + "+n+") + (2 + "+(n-1)+") + \\dots")+". Chaque paire vaut "+M(n+1)+", et il y a "+M(n)+" paires : "+M(n+" \\cdot "+(n+1)+" = "+N(n*(n+1)))+". C'est le double de la somme : "+M(N(n*(n+1))+" \\div 2 = "+N(v))+"."};
}});
add({key:"carres",fam:"enigme",uses:[],outil:"le dénombrement méthodique : on compte les carrés taille par taille (1 × 1, 2 × 2, …).",
make(){
const k=pk([3,4,5]),v=(k*(k+1)*(2*k+1))/ 6,s=150/ k;
let g="";for(let i=0;i<=k;i++)g+='<line x1="'+(75+i*s)+'" y1="10" x2="'+(75+i*s)+'" y2="160" class="f-line"/><line x1="75" y1="'+(10+i*s)+'" x2="225" y2="'+(10+i*s)+'" class="f-line"/>';
const fig='<svg class="fig" viewBox="0 0 300 170" role="img" aria-label="grille de '+k+' sur '+k+'">'+g+"</svg>";
return{titre:"Combien de carrés ?",q:"Voici une grille de "+M(k+" \\times "+k)+" cases.",fig,
bet:{q:"Combien de carrés en tout (de toutes les tailles) ?",choices:[String(k*k),String(k*k+1),"plus de "+(k*k+1)],good:2},
calc:{label:"Nombre total de carrés",value:v},
reveal:Array.from({length:k},(_,i)=>M((i+1)+" \\times "+(i+1))+" : "+(k-i)**2).join(" ; ")+". Total : "+M(Array.from({length:k},(_,i)=>(k-i)**2).join(" + ")+" = "+v)+"."};
}});
add({key:"escargot",fam:"enigme",uses:[],outil:"le raisonnement pas à pas : le dernier jour, l'escargot sort avant de glisser.",
make(){
const[D,a,b]=pk([[10,3,2],[12,4,2],[15,5,3],[20,4,3],[9,3,1]]),v=Math.ceil((D-a)/(a-b))+1,naive=D/(a-b);
return{titre:"L'escargot dans le puits",q:"Un escargot est au fond d'un puits de "+M(D+"\\ \\text{m}")+". Chaque jour, il monte de "+M(a+"\\ \\text{m}")+" ; chaque nuit, il glisse de "+M(b+"\\ \\text{m}")+".",
bet:{q:"Il gagne "+(a-b)+" m par jour… Il sort donc au bout de "+N(naive).replace("{,}",",")+" jours ?",choices:["Oui","Non, il sort avant","Non, il lui faut plus de temps"],good:1},
calc:{label:"Au bout de combien de jours sort-il ?",value:v},
reveal:"Le jour où il part d'au moins "+M(D-a)+" m, il atteint le haut <b>avant</b> la nuit. Pour arriver à "+M(D-a)+" m à raison de "+(a-b)+" m par jour, il faut "+(v-1)+" jour"+(v>2?"s":"")+" ; le jour suivant, il sort : "+M(v)+" jours."};
}});
add({key:"batte",fam:"enigme",uses:[],outil:"la mise en équation : si l'objet le moins cher coûte x, l'autre coûte x + la différence.",
make(){

const[T,d,it]=pk([[110,100,["une batte de baseball","une balle"]],[43,40,["une raquette de badminton","un volant"]],[83,80,["une raquette de tennis","une balle"]],[13,12,["un stylo-plume","une cartouche d'encre"]],[128,120,["une trottinette","une sonnette"]]]),v=r6((T-d)/ 2);
return{titre:"Le piège du prix",q:it[0].charAt(0).toUpperCase()+it[0].slice(1)+" et "+it[1]+" coûtent ensemble "+chf(T)+". "+it[0].charAt(0).toUpperCase()+it[0].slice(1)+" coûte "+chf(d)+" de plus "+(/^une? /.test(it[1])?"qu'":"que ")+it[1]+".",
bet:{q:"Combien coûte "+it[1]+" ?",choices:[(T-d).toFixed(2).replace(".",",")+" CHF",v.toFixed(2).replace(".",",")+" CHF","Impossible à savoir"],good:1},
calc:{label:"Prix "+(/^une? /.test(it[1])?"d'":"de ")+it[1]+" (en CHF)",value:v,round:0.01},
reveal:"Si "+it[1]+" coûtait "+(T-d).toFixed(2).replace(".",",")+" CHF, "+it[0]+" coûterait "+T.toFixed(2).replace(".",",")+" CHF : total "+(2*T-d).toFixed(2).replace(".",",")+" CHF, trop ! Avec "+M("x")+" le prix "+(/^une? /.test(it[1])?"d'":"de ")+it[1]+" : "+M("x + (x + "+N(d)+") = "+N(T))+", donc "+M("2x = "+N(r6(T-d)))+" et "+M("x = "+N(v))+" CHF."};
}});
add({key:"nenuphar",fam:"enigme",uses:[],outil:"le raisonnement à rebours : si la surface double chaque jour, la veille, elle en couvrait la moitié.",
make(){
const n=pk([20,30,40,48,60]);
return{titre:"Les nénuphars",q:"Sur un étang, la surface couverte par les nénuphars double chaque jour. Au bout de "+M(n)+" jours, l'étang est entièrement couvert.",
bet:{q:"Au bout de combien de jours était-il à moitié couvert ?",choices:[String(n/ 2),String(n-1),String(n-2)],good:1},
calc:{label:"Jour où l'étang était à moitié couvert",value:n-1},
reveal:"La surface double chaque jour : la veille du jour "+n+", elle était deux fois plus petite, donc la moitié. Jour "+M(n-1)+". (Et le jour "+(n-5)+", seulement "+M("\\frac{1}{32}")+" de l'étang : on ne voit presque rien venir.)"};
}});
add({key:"machines",fam:"enigme",uses:[],outil:"la proportionnalité bien lue : chaque machine fabrique un objet en n minutes, en même temps que les autres.",
make(){
const n=pk([3,5,6,8]),m=pk([60,100,120]),w=pk([["machines","font","gaufres"],["imprimantes 3D","impriment","porte-clés"],["robots","emballent","colis"]]);
return{titre:"Les "+w[0],q:M(n)+" "+w[0]+" "+w[1]+" "+M(n)+" "+w[2]+" en "+M(n)+" minutes.",
bet:{q:"Combien de temps faut-il à "+m+" "+w[0]+" pour "+m+" "+w[2]+" ?",choices:[m+" minutes",n+" minutes","1 minute"],good:1},
calc:{label:"Durée (en minutes)",value:n},
reveal:"Chaque "+w[0].replace(/s( 3D)?$/,"$1")+" met "+n+" minutes pour un objet. "+m+" "+w[0]+" qui travaillent en même temps font "+m+" objets… en "+M(n)+" minutes."};
}});


add({key:"recette",fam:"quotidien",uses:["prop"],outil:"la proportionnalité (règle de trois) : on passe par une personne.",
make(){
const base=pk([4,6]),p=pk([3,5,7,9].filter((x)=>x!==base)),[ing,q0,u]=pk([["farine",250,"g"],["lait",500,"ml"],["chocolat",200,"g"],["sucre",150,"g"]]),v=(q0*p)/ base,dish=pk(["gâteau","crêpes","cake"]);
return{titre:"La recette",q:"La recette de "+dish+" pour "+M(base)+" personnes demande "+M(q0+"\\ \\text{"+u+"}")+" de "+ing+". Vous serez "+M(p)+".",
bet:{q:"Faut-il plus ou moins que "+(q0+(p-base)*50)+" "+u+" ?",choices:["plus","moins","exactement"],good:v>q0+(p-base)*50+1e-9?0:v<q0+(p-base)*50-1e-9?1:2},
calc:{label:"Quantité de "+ing+" pour "+p+" personnes (en "+u+")",value:r6(v),round:0.1},
reveal:"On passe par une personne : "+M(q0+" \\div "+base+(Number.isInteger(q0/ base)?" = "+q0/ base:" \\approx "+N(q0/ base,2)))+" "+u+" chacune. Pour "+p+" : "+M(q0+" \\div "+base+" \\cdot "+p+" = "+N(v,1))+" "+u+". Le seuil du pari ajoutait 50 "+u+" par personne de plus : ce n'est pas proportionnel !"};
}});
add({key:"pente",fam:"quotidien",uses:["echelle"],outil:"la pente en % : dénivelé ÷ distance horizontale × 100.",
make(){
const p=pk([8,10,12,15]),d=pk([1.5,2,2.5,3]),v=(p/ 100)*d*1000;
return{titre:"Le panneau de montagne",q:"Un panneau annonce une pente de "+pc(p)+" sur "+M(N(d)+"\\ \\text{km}")+" (distance horizontale).",
bet:{q:"Une pente de 100 %, ce serait…",choices:["un mur vertical","une pente à 45°","impossible"],good:1},
calc:{label:"De combien de mètres montes-tu sur ces "+N(d).replace("{,}",",")+" km ?",value:r6(v)},
reveal:p+" % : on monte de "+p+" m pour 100 m à l'horizontale. Sur "+M(N(d*1000)+"\\ \\text{m}")+" : "+M(N(d*1000)+" \\cdot "+N(p/ 100)+" = "+N(v))+" m. À 100 %, on monte autant qu'on avance : c'est une pente à 45°, pas un mur."};
}});
add({key:"forfait",fam:"quotidien",uses:["decmul"],outil:"la comparaison de deux tarifs : prix fixe contre prix proportionnel à la consommation.",
make(){
const A=pk([25,30,35]),b0=pk([5,10]),c=pk([2,2.5,5]),g=pk([4,6,8,10,12]),B=b0+c*g;
if(Math.abs(B-A)<1e-9)return this.make();
return{titre:"Quel abonnement ?",q:"Abonnement A : "+chf(A)+" par mois, données illimitées. Abonnement B : "+chf(b0)+" par mois, plus "+chf(c)+" par Go de données. Tu utilises environ "+M(g+"\\ \\text{Go}")+" par mois.",
bet:{q:"Lequel est le moins cher pour toi ?",choices:["A, l'illimité","B, au Go"],good:B<A?1:0},
calc:{label:"Combien coûterait B pour "+g+" Go ? (en CHF)",value:r6(B),round:0.01},
reveal:"B : "+M(N(b0)+" + "+N(c)+" \\cdot "+g+" = "+N(B))+" CHF, contre "+N(A)+" CHF pour A. "+(B<A?"B est moins cher":"A est moins cher")+". Les deux coûtent pareil à "+M(N(r6((A-b0)/ c)))+" Go : au-delà, l'illimité gagne."};
}});
add({key:"demitarif",fam:"quotidien",uses:["decdiv"],outil:"la division et l'arrondi vers le haut (il faut un nombre entier de trajets).",
make(){
const ab=pk([120,150,190]),t=pk([18.4,22,26.8,31.6,41.2]),save=t/ 2,v=Math.ceil(ab/ save),trip=pk(["un aller-retour chez ta grand-mère","un aller-retour pour ton entraînement","un aller-retour pour voir des amis"]);
return{titre:"L'abonnement demi-tarif",q:"Un abonnement de train, du genre « demi-tarif », coûte "+chf(ab)+" par an (prix inventé pour l'exercice : renseigne-toi pour le vrai). Avec lui, chaque billet coûte la moitié du prix normal. Plein tarif, "+trip+" coûte "+chf(t)+".",
bet:{q:"Combien d'allers-retours faut-il pour qu'il soit rentable ?",choices:["moins de 10","entre 10 et 20","plus de 20"],good:v<10?0:v<=20?1:2},
calc:{label:"Nombre minimum d'allers-retours pour rentabiliser l'abonnement",value:v},
reveal:"Chaque aller-retour fait économiser "+M(N(t)+" \\div 2 = "+N(save))+" CHF. "+M(ab+" \\div "+N(save)+" \\approx "+N(ab/ save,2))+" : il faut "+M(v)+" allers-retours (on arrondit vers le haut)."};
}});
add({key:"essence",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : la consommation est donnée pour 100 km.",
make(){
const c=pk([5.5,6.5,7]),d=pk([160,240,280,320]),pr=pk([1.8,1.85,1.9]),v=(c*d/ 100)*pr,tr=pk([25,35,45]);
return{titre:"Voiture ou train ?",q:"Une voiture consomme "+M(N(c)+"\\ \\text{L}")+" d'essence aux 100 km. Le trajet aller fait "+M(d+"\\ \\text{km}")+", l'essence coûte "+chf(pr)+" le litre. En train, le billet aller coûte "+chf(tr)+" par personne.",
bet:{q:"À quatre, l'essence de la voiture revient-elle moins cher que quatre billets de train ?",choices:["Oui","Non"],good:v<4*tr?0:1},
calc:{label:"Prix de l'essence pour ce trajet aller (en CHF, au centime)",value:r6(v),round:0.01},
reveal:"Litres : "+M(N(c)+" \\cdot "+d+" \\div 100 = "+N(c*d/ 100))+". Prix : "+M(N(c*d/ 100)+" \\cdot "+N(pr)+" \\approx "+N(v,2))+" CHF, contre "+M("4 \\cdot "+tr+" = "+4*tr)+" CHF en train. (Sans compter l'usure, le parking… ni le climat.)"};
}});
add({key:"ecran",fam:"quotidien",uses:["pyth"],outil:"le théorème de Pythagore : la taille d'un écran est sa diagonale.",
make(){
const inch=pk([43,50,55,65]),dcm=inch*2.54,w=dcm*16/ Math.sqrt(337),meuble=Math.round(w/ 10)*10+pk([-5,5]);
return{titre:"L'écran dans le meuble",q:"Ta famille veut acheter un écran de "+M(inch)+" pouces et le poser dans un meuble de "+M(meuble+"\\ \\text{cm}")+" de large. Dans les magasins, la « taille » d'un écran est la longueur de sa <b>diagonale</b>, et un pouce vaut "+M("2{,}54\\ \\text{cm}")+". L'écran est au format 16:9 : sa largeur et sa hauteur sont dans le rapport 16 pour 9.",
bet:{q:"L'écran rentre-t-il dans le meuble ?",choices:["Oui","Non"],good:w<=meuble?0:1},
calc:{label:"Largeur de l'écran (en cm, au dixième)",value:Math.round(w*10)/ 10,round:0.1},
reveal:"Diagonale : "+M(inch+" \\cdot 2{,}54 = "+N(dcm,2))+" cm. Avec une largeur de "+M("16k")+" et une hauteur de "+M("9k")+" : "+M("(16k)^2 + (9k)^2 = "+N(dcm,2)+"^2")+", donc "+M("k = "+N(dcm,2)+" \\div \\sqrt{337} \\approx "+N(dcm/ Math.sqrt(337),3))+" et la largeur vaut "+M("16k \\approx "+N(w,1))+" cm."};
}});


const dc=(v,k=1)=>(+v.toFixed(k)).toString().replace(".",",");
add({key:"petits",fam:"arnaque",uses:["pct"],outil:"les pourcentages sur de petits nombres : +100 % peut ne représenter que quelques cas.",
make(){
const[a,b]=pk([[2,3],[2,4],[3,4],[3,6],[4,5],[4,6]]),rel=((b-a)/ a)*100,n=pk([450,600,800]);
const what=pk(["élèves se sont cassé le bras en gym","vélos ont été volés devant l'école","élèves se sont tordu la cheville à la récréation"]);
return{titre:"Le titre qui fait peur",q:"Dans un établissement de "+M(N(n))+" élèves, "+M(a)+" "+what+" l'an dernier, "+M(b)+" cette année. Le journal local titre : « Hausse de "+dc(rel)+" % ! »",
bet:{q:"Faut-il s'inquiéter ?",choices:["Oui : c'est une hausse énorme","Pas forcément : sur de si petits nombres, le % exagère","Non : c'est en fait une baisse"],good:1},
calc:{label:"Vérifie : de combien de % le nombre a-t-il augmenté ? (au dixième)",value:Math.round(rel*10)/ 10,round:0.1},
reveal:M("\\frac{"+(b-a)+"}{"+a+"} "+(Number.isInteger(rel)?"= ":"\\approx ")+N((b-a)/ a,3))+" : le titre a raison, "+pc(rel,1)+". Mais cela ne fait que "+(b-a)+" cas de plus sur "+N(n).replace("\\text{'}","'")+" élèves : le hasard suffit à l'expliquer. Sur de petits nombres, regarde les nombres, pas seulement le %."};
}});
add({key:"salaire",fam:"arnaque",uses:["pct"],outil:"les pourcentages successifs : ce qui compte, c'est le rapport entre la hausse du salaire et celle des prix.",
make(){
const s=pk([1,2,3]),i=s+pk([0.5,1,1.5]),W=pk([4000,5000,6000]),pa=((1+s/ 100)/(1+i/ 100)-1)*100;
return{titre:"Plus riche ?",q:"Le salaire de Sam augmente de "+pc(s)+". La même année, les prix augmentent en moyenne de "+pc(i)+". Sam dit : « Je gagne plus, je suis plus riche ! »",
bet:{q:"Avec son salaire, Sam peut-il acheter plus de choses qu'avant ?",choices:["Oui, plus qu'avant","Non, un peu moins qu'avant","Exactement autant"],good:1},
calc:{label:"Sam gagnait "+chf(W)+" par mois. Combien gagne-t-il maintenant ? (en CHF)",value:r6(W*(1+s/ 100)),round:0.01},
reveal:"Salaire : "+M(N(W)+" \\cdot "+N(1+s/ 100)+" = "+N(W*(1+s/ 100)))+" CHF. Mais ce qui coûtait 100 CHF en coûte maintenant "+dc(100+i,2)+". Ce que Sam peut acheter est multiplié par "+M("\\frac{"+N(1+s/ 100)+"}{"+N(1+i/ 100)+"} \\approx "+N((1+s/ 100)/(1+i/ 100),4))+" : il perd environ "+pc(-pa,1)+" de pouvoir d'achat."};
}});
add({key:"debit",fam:"arnaque",uses:["decdiv"],outil:"les conversions d'unités : 1 octet = 8 bits ; les débits sont annoncés en bits, les fichiers en octets.",
make(){
const G=pk([3,4.5,6,9]),D=pk([50,80,100]),real=(G*8000)/ D/ 60,naive=real/ 8;
return{titre:"Le téléchargement",q:"Ton abonnement internet annonce « "+M(D+"\\ \\text{Mbit/s}")+" » (mégabits par seconde). Le jeu que tu veux pèse "+M(N(G)+"\\ \\text{Go}")+" (gigaoctets). Rappel : "+M("1\\ \\text{Go} = 1000\\ \\text{Mo}")+" et 1 octet = 8 bits.",
bet:{q:"Le téléchargement durera, au mieux…",choices:["environ "+dc(naive)+" min","environ "+dc(real)+" min","plus d'une heure"],good:1},
calc:{label:"Durée minimale du téléchargement (en minutes, au dixième)",value:Math.round(real*10)/ 10,round:0.1},
reveal:M(N(G)+"\\ \\text{Go} = "+N(G*1000)+"\\ \\text{Mo} = "+N(G*8000)+"\\ \\text{Mbit}")+". "+M(N(G*8000)+" \\div "+D+" = "+N((G*8000)/ D))+" s, soit "+M(N(real,1))+" min. Le piège : oublier le ×8 donne "+dc(naive)+" min, huit fois trop peu. (Et en vrai, le débit réel est souvent plus bas que l'annonce.)"};
}});
add({key:"montee",fam:"paradoxe",uses:["vitesse"],outil:"la vitesse moyenne : durée totale = distance totale ÷ vitesse moyenne.",
make(){
const[d,v]=pk([[1,10],[1,12],[2,12],[2,15],[3,15],[3,20]]),t=(d/ v)*60;
return{titre:"Rattraper le temps perdu",q:"Tu montes une côte de "+M(d+"\\ \\text{km}")+" à vélo, à "+M(v+"\\ \\text{km/h}")+". Puis tu redescends par le même chemin. Tu voudrais une vitesse moyenne de "+M(2*v+"\\ \\text{km/h}")+" sur l'aller-retour.",
bet:{q:"À quelle vitesse faut-il descendre ?",choices:[3*v+" km/h",4*v+" km/h","C'est impossible"],good:2},
calc:{label:"Combien de minutes as-tu mis pour monter ?",value:t},
reveal:"Monter : "+M(d+" \\div "+v+" \\cdot 60 = "+N(t))+" min. Pour une moyenne de "+2*v+" km/h sur "+2*d+" km, il faut au total "+M(2*d+" \\div "+2*v+" \\cdot 60 = "+N(t))+" min : tout ce temps est déjà utilisé ! Il faudrait descendre en 0 minute, même la lumière n'y arrive pas."};
}});
add({key:"depistage",fam:"paradoxe",uses:["proba"],outil:"les probabilités avec des effectifs : on compte les vrais et les faux positifs sur une grande population.",
make(){
const[pr,fp]=pk([[1,10],[1,5],[2,10]]),N0=10000,sick=(N0*pr)/ 100,tp=sick*0.9,fpos=((N0-sick)*fp)/ 100,pos=tp+fpos,p=(tp/ pos)*100;
return{titre:"Test positif",q:"Une maladie touche "+pc(pr)+" de la population. Un test la détecte chez 90 % des malades, mais il est aussi positif, par erreur, chez "+pc(fp)+" des personnes en bonne santé. On teste "+M(N(N0))+" personnes.",
bet:{q:"Ton test est positif. La probabilité que tu sois vraiment malade est…",choices:["environ 90 %","environ 50 %","moins de 20 %"],good:2},
calc:{label:"Sur ces "+"10'000 personnes, combien ont un test positif ?",value:pos},
reveal:"Malades : "+M(N(sick))+", dont "+M(N(tp))+" positifs. En bonne santé : "+M(N(N0-sick))+", dont "+M(N(fpos))+" positifs par erreur. En tout "+M(N(pos))+" positifs, et seulement "+M(N(tp))+" vraiment malades : "+M("\\frac{"+N(tp)+"}{"+N(pos)+"} \\approx")+" "+pc(p,0)+". Quand une maladie est rare, la plupart des positifs sont des erreurs : on refait un 2e test."};
}});
add({key:"pile",fam:"paradoxe",uses:["proba"],outil:"les probabilités : les lancers sont indépendants, la pièce n'a pas de mémoire.",
make(){
const k=pk([4,5,6]),what=pk([["une pièce","pile","face"],["un dé","un nombre pair","un nombre impair"]]);
return{titre:"La série",q:"Tu lances "+what[0]+" équilibré"+(what[0]==="une pièce"?"e":"")+". Tu obtiens "+k+" fois de suite "+what[1]+".",
bet:{q:"Au lancer suivant…",choices:[what[2]+" est plus probable, il « doit » arriver",what[1]+" est plus probable, c'est une série","une chance sur deux, comme toujours"],good:2},
calc:{label:"Probabilité d'obtenir "+k+" fois de suite "+what[1]+" (fraction)",value:1/ 2**k},
reveal:"Chaque lancer a une chance sur deux : "+M("\\left(\\frac{1}{2}\\right)^{"+k+"} = \\frac{1}{"+2**k+"}")+". Une telle série est rare… mais une fois qu'elle a eu lieu, le lancer suivant reste à "+M("\\frac{1}{2}")+" : "+what[0]+" ne se souvient de rien. Croire le contraire, c'est « l'erreur du joueur »."};
}});
add({key:"photo",fam:"paradoxe",uses:[],outil:"l'agrandissement : si chaque côté est multiplié par k, l'aire est multipliée par k × k.",
make(){
const[a,b]=pk([[10,15],[9,13],[13,18]]),k=pk([2,3]);
return{titre:"Le poster",q:"Tu fais agrandir une photo de "+M(a)+" cm sur "+M(b)+" cm pour en faire un poster : chaque côté est multiplié par "+M(k)+".",
bet:{q:"Il faudra combien de fois plus d'encre ?",choices:[k+" fois plus",k*k+" fois plus",k**3+" fois plus"],good:1},
calc:{label:"Aire du poster (en cm²)",value:k*a*k*b},
reveal:"Photo : "+M(a+" \\cdot "+b+" = "+a*b)+" cm². Poster : "+M(k*a+" \\cdot "+k*b+" = "+N(k*a*k*b))+" cm², soit "+M(k*k)+" fois plus : on agrandit dans les deux directions, "+M(k+" \\cdot "+k)+"."};
}});
add({key:"ecrantemps",fam:"fermi",uses:["decdiv"],outil:"la multiplication et les conversions de durées (heures → jours).",
make(){
const h=pk([2.5,3,3.5,4,5]),v=(h*365)/ 24;
return{titre:"Le temps d'écran",q:"Tu passes environ "+M(N(h)+"\\ \\text{h}")+" par jour sur ton téléphone.",
bet:{q:"En une année, cela fait combien de jours complets, 24 heures sur 24 ?",choices:["environ 5 jours","environ 15 jours","plus d'un mois"],good:2},
calc:{label:"Nombre de jours de 24 h (au dixième)",value:Math.round(v*10)/ 10,range:[v*0.95,v*1.05]},
reveal:M(N(h)+" \\cdot 365 = "+N(h*365))+" h, et "+M(N(h*365)+" \\div 24 \\approx "+N(v,1))+" jours : plus d'un mois sans dormir, ni manger, ni aller à l'école."};
}});
add({key:"respire",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de durées (minutes → jour).",
make(){
const r=pk([12,14,15,16]),v=r*0.5*1440;
return{titre:"L'air que tu respires",q:"Au repos, tu respires environ "+M(r)+" fois par minute, et chaque inspiration fait entrer environ "+M("0{,}5\\ \\text{L}")+" d'air.",
bet:{q:"En une journée, tu respires environ…",choices:["100 litres d'air","1'000 litres d'air","10'000 litres d'air"],good:2},
calc:{label:"Litres d'air respirés en un jour",value:v,range:[v*0.95,v*1.05]},
reveal:M(r+" \\cdot 0{,}5 = "+N(r*0.5))+" litre"+(r*0.5>1?"s":"")+" par minute ; une journée a "+M("24 \\cdot 60 = 1\\text{'}440")+" minutes : "+M(N(r*0.5)+" \\cdot 1\\text{'}440 = "+N(v))+" litres chaque jour : de quoi remplir plus de "+M(Math.floor(v/ 1500)*10)+" baignoires de 150 litres."};
}});
add({key:"file",fam:"fermi",uses:["decmul"],outil:"la multiplication et la comparaison de longueurs.",
make(){
const n=pk([200,300,500,800]),t=pk([1.5,1.6]),L=n*t;
return{titre:"La file des élèves",q:"Tous les élèves de ton école ("+M(n)+") s'allongent par terre, l'un derrière l'autre. Chacun mesure environ "+M(N(t)+"\\ \\text{m}")+".",
bet:{q:"La file fait-elle le tour d'une piste d'athlétisme (400 m) ?",choices:["Non, pas en entier","Oui, entre 1 et 2 tours","Oui, plus de 2 tours"],good:L<400?0:L<=800?1:2},
calc:{label:"Longueur de la file (en m)",value:L,range:[L*0.97,L*1.03]},
reveal:M(n+" \\cdot "+N(t)+" = "+N(L))+" m, soit "+dc(L/ 400,2)+" tour"+(L>=800?"s":"")+" de piste."};
}});
add({key:"veloterre",fam:"fermi",uses:["decdiv"],outil:"la division (distance ÷ vitesse) et les conversions de durées.",
make(){
const v=pk([15,16,20,25]),j=40000/ v;
return{titre:"Le tour du monde à vélo",q:"Tu pédales une heure par jour, à "+M(v+"\\ \\text{km/h}")+". Tu veux parcourir la longueur de l'équateur : environ "+M("40\\text{'}000\\ \\text{km}")+".",
bet:{q:"Il te faudra…",choices:["quelques mois","quelques années","plus de 50 ans"],good:1},
calc:{label:"Combien de jours ?",value:Math.round(j),range:[j*0.97,j*1.03]},
reveal:"Chaque jour : "+v+" km. "+M("40\\text{'}000 \\div "+v+" \\approx "+N(Math.round(j)))+" jours, soit environ "+dc(j/ 365)+" ans."};
}});
add({key:"chiffres",fam:"enigme",uses:[],outil:"le dénombrement par paquets : les pages à 1, à 2 et à 3 chiffres.",
make(){
const n=pk([104,105,150,200,250]),v=9+180+3*(n-99);
return{titre:"Numéroter un livre",q:"Pour numéroter les pages d'un livre, de 1 à "+M(n)+", l'imprimeur doit imprimer des chiffres (« 12 », c'est deux chiffres).",
bet:{q:"Faut-il plus ou moins de "+2*n+" chiffres ?",choices:["moins de "+2*n,"plus de "+2*n],good:v>2*n?1:0},
calc:{label:"Nombre total de chiffres imprimés",value:v},
reveal:"Pages 1 à 9 : 9 chiffres. Pages 10 à 99 : "+M("90 \\cdot 2 = 180")+". Pages 100 à "+n+" : "+M((n-99)+" \\cdot 3 = "+3*(n-99))+". Total : "+M("9 + 180 + "+3*(n-99)+" = "+v)+"."};
}});
add({key:"pesees",fam:"enigme",uses:[],outil:"le raisonnement par élimination : chaque pesée partage les suspectes en trois groupes.",
make(){
const n=pk([9,27,81]),k=Math.round(Math.log(n)/ Math.log(3)),obj=pk(["billes","pièces","boules de pétanque"]);
return{titre:"La balance",q:"Parmi "+M(n)+" "+obj+" identiques, une seule est un peu plus lourde. Tu as une balance à deux plateaux (sans poids). Astuce : fais trois groupes de "+M(n/ 3)+", et mets-en deux sur la balance.",
bet:{q:"Combien de pesées faut-il, au minimum, pour être sûr de la trouver ?",choices:[String(k-1),String(k),String(k+2)],good:1},
calc:{label:"Après la 1re pesée, combien de "+obj+" sont encore suspectes ?",value:n/ 3},
reveal:"Si la balance penche, la lourde est dans le plateau du bas ; si elle est à l'équilibre, elle est dans le groupe resté de côté. Il reste "+M(n/ 3)+" suspectes, puis "+(n/ 9>1?M(n/ 9)+", ":"")+"… jusqu'à une seule : "+M(k)+" pesées suffisent ("+M("3^{"+k+"} = "+n)+")."};
}});
add({key:"tournoi",fam:"enigme",uses:[],outil:"le raisonnement malin : chaque match élimine exactement une équipe.",
make(){
const n=pk([16,24,32,48,64]),sp=pk(["de foot","de ping-pong","d'échecs","de jeux vidéo"]);
return{titre:"Le tournoi",q:"Un tournoi "+sp+" à élimination directe réunit "+M(n)+" équipes : chaque match a un perdant, qui est éliminé, et il n'y a pas de match nul. Quand le nombre d'équipes est impair, une équipe est qualifiée d'office pour le tour suivant.",
bet:{q:"Combien de matchs faut-il pour désigner le vainqueur ?",choices:["moins de "+n,"exactement "+n,"plus de "+n],good:0},
calc:{label:"Nombre de matchs joués en tout",value:n-1},
reveal:"Pas besoin de compter tour par tour : chaque match élimine une équipe, et il faut éliminer toutes les équipes sauf le vainqueur. "+M(n+" - 1 = "+(n-1))+" matchs."};
}});
add({key:"franchise",fam:"quotidien",sys:"CH",uses:["prop"],outil:"la comparaison de deux tarifs : coût fixe (primes) + coût variable (franchise).",
make(){
const[pa,fa,pb,fb]=pk([[420,300,330,2500],[380,300,300,2500],[450,500,360,2000]]),F=pk([200,1500,4000]);
const A=12*pa+Math.min(F,fa),B=12*pb+Math.min(F,fb);
return{titre:"L'assurance maladie",q:"Deux formules d'assurance. A : "+chf(pa)+" par mois, franchise de "+chf(fa)+". B : "+chf(pb)+" par mois, franchise de "+chf(fb)+". (La franchise : tu paies toi-même tes frais médicaux jusqu'à ce montant chaque année ; on oublie le reste pour simplifier.) Cette année, tu as "+chf(F)+" de frais médicaux.",
bet:{q:"Quelle formule te coûte le moins cette année ?",choices:["A","B","C'est pareil"],good:A<B?0:A>B?1:2},
calc:{label:"Coût total de B sur l'année (en CHF)",value:B},
reveal:"A : "+M("12 \\cdot "+pa+" + "+Math.min(F,fa)+" = "+N(A))+" CHF. B : "+M("12 \\cdot "+pb+" + "+Math.min(F,fb)+" = "+N(B))+" CHF. "+(A<B?"A est moins chère : avec beaucoup de frais, la petite franchise protège.":"B est moins chère : peu de frais, les primes basses gagnent.")};
}});
add({key:"rando",fam:"quotidien",uses:["echelle"],outil:"l'échelle d'une carte (1:50'000 : 1 cm sur la carte = 50'000 cm = 500 m) puis la vitesse.",
make(){
const d=pk([7,9,11,15,21]),km=d*0.5,h=km/ 4;
return{titre:"La randonnée",q:"Sur ta carte au 1:50'000, le sentier mesure "+M(d+"\\ \\text{cm}")+". Tu marches à environ "+M("4\\ \\text{km/h}")+".",
bet:{q:"Combien de temps dure la marche ?",choices:["moins d'1 h 30","entre 1 h 30 et 2 h 30","plus de 2 h 30"],good:h<1.5?0:h<=2.5?1:2},
calc:{label:"Longueur réelle du sentier (en km)",value:km},
reveal:M(d+" \\cdot 50\\text{'}000 = "+N(d*50000))+" cm = "+M(N(km))+" km. À 4 km/h : "+M(N(km)+" \\div 4 = "+N(h,3))+" h, soit environ "+Math.floor(h)+" h "+String(Math.round((h%1)*60)).padStart(2,"0")+" (sans les pauses ni la montée !)."};
}});
add({key:"addition",fam:"quotidien",uses:["pct"],outil:"les pourcentages et la distributivité : (T × 1,1) ÷ k = (T ÷ k) × 1,1.",
make(){
const T=pk([63.2,87.6,124.8,146.4]),k=pk([3,4,5]),v=(T*1.1)/ k;
return{titre:"Partager l'addition",q:"Au restaurant, l'addition est de "+chf(T)+" pour "+M(k)+" amis. Vous voulez ajouter "+pc(10)+" de pourboire et partager équitablement.",
bet:{q:"Vaut-il mieux ajouter le pourboire avant ou après le partage ?",choices:["Avant : ça coûte moins","Après : ça coûte moins","C'est pareil"],good:2},
calc:{label:"Combien paie chacun ? (en CHF, au centime)",value:r6(v),round:0.01},
reveal:"Avant : "+M(N(T)+" \\cdot 1{,}1 = "+N(T*1.1))+", puis "+M("\\div "+k)+" : "+M(N(v,2))+" CHF. Après : "+M(N(T)+" \\div "+k+" = "+N(T/ k,2))+", puis "+M("\\cdot 1{,}1")+" : le même résultat. Multiplier et diviser, l'ordre n'y change rien."};
}});
add({key:"notes",fam:"quotidien",uses:["diagr"],outil:"la moyenne : la somme des notes doit valoir 3 × la moyenne visée.",
make(){
const c=pk([[3.5,4,4.5],[3,3.5,4],[4,5,5],[5.5,4,5],[4.5,3.5,4.5],[3,4.5,4],[5,3.5,4.5]]),[n1,n2,t]=c,x=r6(3*t-n1-n2);
return{titre:"La note qu'il te faut",q:"Tu as eu "+M(N(n1))+" et "+M(N(n2))+" aux deux premiers tests (même poids). Tu vises une moyenne de "+M(N(t))+" avec le 3e test.",
bet:{q:"Au 3e test, il te faut…",choices:["exactement "+dc(t)+", la note visée","plus que "+dc(t),"moins que "+dc(t)],good:x>t?1:x<t?2:0},
calc:{label:"Note nécessaire au 3e test",value:x},
reveal:"Pour une moyenne de "+N(t).replace("{,}",",")+" sur 3 tests, il faut "+M("3 \\cdot "+N(t)+" = "+N(3*t))+" points en tout. Tu en as "+M(N(n1)+" + "+N(n2)+" = "+N(n1+n2))+". Il manque "+M(N(3*t)+" - "+N(n1+n2)+" = "+N(x))+"."};
}});


add({key:"peinture",fam:"quotidien",uses:["prop"],outil:"l'aire des murs (périmètre × hauteur) et du plafond (longueur × largeur), puis la proportionnalité (litres par m²).",
make(){
const[L,l]=pk([[4,3],[3.5,3],[3,3],[4.5,3.5]]),h=2.5,Sm=2*(L+l)*h,Sp=L*l,S=Sm+Sp,lit=(2*S)/ 10,pots=Math.ceil(lit/ 2.5-1e-9),o=pk([1,2]);
return{titre:"Repeindre ta chambre",q:"Ta chambre mesure "+M(N(L)+"\\ \\text{m} \\times "+N(l)+"\\ \\text{m}")+", avec "+M("2{,}5\\ \\text{m}")+" de hauteur. Tu repeins les quatre murs et le plafond (on oublie la fenêtre et la porte), en deux couches. Un litre de peinture couvre "+M("10\\ \\text{m}^2")+" ; la peinture se vend en pots de "+M("2{,}5\\ \\text{L}")+".",
bet:{q:"Combien de pots faut-il acheter ?",choices:[0,1,2,3].map((i)=>String(pots-o+i)),good:o},
calc:{label:"Aire à peindre, murs et plafond (en m²)",value:S},
reveal:"Les quatre murs, déroulés, forment un rectangle : périmètre × hauteur = "+M(N(2*(L+l))+" \\cdot 2{,}5 = "+N(Sm))+" m². Le plafond : "+M(N(L)+" \\cdot "+N(l)+" = "+N(Sp))+" m², en tout "+M(N(S))+" m². Deux couches : "+M(N(2*S))+" m², donc "+M(N(lit))+" litres, soit "+M(N(lit)+" \\div 2{,}5 = "+N(lit/ 2.5))+" → "+pots+" pots (on arrondit vers le haut)."};
}});




const NF=(v,k)=>N(v,k).replace(/\\text\{'\}/g,"\\,");
const eur=(v)=>M(NF(v,Number.isInteger(r6(v))?0:2).replace(/\{,\}(\d)$/,"{,}$10")+"\\ \\text{€}");
const m2=(v)=>v.toFixed(2).replace(".","{,}");
const PF=(v)=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u202f");
add({key:"pieces",fam:"arnaque",uses:["prop"],outil:"la proportionnalité : comparer deux packs, c'est comparer le prix d'une même quantité (ici 1'000 pièces).",
make(){
const[n1,p1,n2,p2]=pk([[1000,9.9,2800,24.9],[500,4.9,2000,21.9],[1000,8.9,5000,49.9],[600,5.9,2500,22.9]]);
const u1=(p1/ n1)*1000,u2=(p2/ n2)*1000,cheap=u2<u1?1:0;
return{titre:"La « meilleure offre » du jeu",q:"Dans un jeu en ligne, on achète des pièces virtuelles. Petit pack : "+T(n1)+" pièces pour "+chf(p1)+". Grand pack, marqué « Meilleure offre ! » : "+T(n2)+" pièces pour "+chf(p2)+".",
bet:{q:"Lequel est le moins cher, pour la même quantité de pièces ?",choices:["Le petit pack","Le grand pack"],good:cheap},
calc:{label:"Prix de "+T(1000)+" pièces avec le grand pack (en CHF, au centime)",value:r6(u2),round:0.01},
reveal:"Grand pack : "+M(m2(p2)+" \\div "+N(n2)+" \\cdot 1\\text{'}000 \\approx "+m2(u2))+" CHF les 1'000 pièces. Petit pack : "+M(m2(p1)+" \\div "+N(n1)+" \\cdot 1\\text{'}000 \\approx "+m2(u1))+" CHF. "+(cheap?"Le grand pack est bien moins cher.":"Le petit pack est moins cher : l'étiquette « Meilleure offre » ne prouve rien, il faut calculer.")};
}});
add({key:"sucre",fam:"quotidien",uses:["pct"],outil:"les pourcentages (enlever 30 %, c'est garder 70 % : on multiplie par 0,7) et la proportionnalité (grammes pour 100 mL).",
make(){
const s=pk([10,10.6,11]),r=pk([20,25,30]),[V,Vt]=pk([[330,"une canette de 33 cL"],[500,"une bouteille de 50 cL"]]),g=r6((s*(1-r/ 100)*V)/ 100),cubes=g/ 5;
return{titre:"« −"+r+" % de sucre »",q:"Une boisson gazeuse contenait "+M(N(s)+"\\ \\text{g}")+" de sucre pour "+M("100\\ \\text{mL}")+". Sa nouvelle recette annonce « "+pc(r)+" de sucre en moins ». Tu bois "+Vt+". Un morceau de sucre pèse environ "+M("5\\ \\text{g}")+".",
bet:{q:"Avec la nouvelle recette, combien de morceaux de sucre y a-t-il dans "+Vt+" ?",choices:["moins de 5","entre 5 et 10","plus de 10"],good:cubes<5?0:cubes<=10?1:2},
calc:{label:"Masse de sucre dans "+Vt+" avec la nouvelle recette (en g, au dixième)",value:g,round:0.1},
reveal:"Nouvelle recette : "+M(N(s)+" \\cdot "+N(1-r/ 100)+" = "+N(s*(1-r/ 100)))+" g pour 100 mL. Pour "+V+" mL : "+M(N(s*(1-r/ 100))+" \\cdot "+N(V/ 100)+" = "+N(g))+" g, soit environ "+M(N(cubes,1))+" morceaux de sucre. « Moins sucré » ne veut pas dire « peu sucré »."};
}});
add({key:"simpson",fam:"paradoxe",uses:["pct"],outil:"les pourcentages : un pourcentage global dépend aussi de la répartition des essais (c'est le paradoxe de Simpson).",
make(){
let A,B;
for(let t=0;t<400;t++){
const a2=pk([20,30,40]),a3=pk([60,80,100]),b2=pk([80,100,120]),b3=pk([10,20]);
const pa2=pk([56,58,60,62]),pb2=pa2-pk([2,4]),pa3=pk([36,38,40]),pb3=pa3-pk([3,5]);
A={n2:a2,m2:Math.round((a2*pa2)/ 100),n3:a3,m3:Math.round((a3*pa3)/ 100)};
B={n2:b2,m2:Math.round((b2*pb2)/ 100),n3:b3,m3:Math.round((b3*pb3)/ 100)};
if(A.m2/ A.n2>B.m2/ B.n2&&A.m3/ A.n3>B.m3/ B.n3&&(B.m2+B.m3)/(B.n2+B.n3)>(A.m2+A.m3)/(A.n2+A.n3)+0.02)break;
A={n2:30,m2:18,n3:100,m3:38};B={n2:100,m2:56,n3:20,m3:7};
}
const tA=(100*(A.m2+A.m3))/(A.n2+A.n3),tB=(100*(B.m2+B.m3))/(B.n2+B.n3),w=(P,x)=>x+" réussit "+M(P.m2)+" tirs à 2 points sur "+M(P.n2)+" ("+pc((100*P.m2)/ P.n2,1)+") et "+M(P.m3)+" tirs à 3 points sur "+M(P.n3)+" ("+pc((100*P.m3)/ P.n3,1)+")";
return{titre:"Le meilleur tireur",q:"Bilan de la saison de basket. "+w(A,"Alex")+". "+w(B,"Sam")+". Alex est meilleur que Sam aux deux sortes de tirs.",
bet:{q:"Qui a le meilleur pourcentage de réussite sur l'ensemble de ses tirs ?",choices:["Alex, forcément","Sam","Ils sont à égalité"],good:1},
calc:{label:"Pourcentage de réussite de Sam sur tous ses tirs (au dixième)",value:r6(tB),round:0.1},
reveal:"Sam : "+M("\\frac{"+(B.m2+B.m3)+"}{"+(B.n2+B.n3)+"} \\approx "+N(tB,1)+"\\,\\%")+". Alex : "+M("\\frac{"+(A.m2+A.m3)+"}{"+(A.n2+A.n3)+"} \\approx "+N(tA,1)+"\\,\\%")+". Alex tente surtout des tirs à 3 points, les plus difficiles ; Sam surtout des tirs à 2 points. Être meilleur dans chaque catégorie ne suffit pas : la répartition compte."};
}});
add({key:"orange",fam:"paradoxe",uses:["volcone"],outil:"le volume de la boule, V = 4/3 × π × r³ : quand le rayon est multiplié par k, le volume est multiplié par k³.",
make(){
const[f,D,e]=pk([["une orange",7,0.5],["une orange",8,0.7],["un pamplemousse",12,1],["une mandarine",6,0.4]]),R0=D/ 2,ri=R0-e,v=r6(100*(1-(ri/ R0)**3));
return{titre:"L'orange épluchée",q:"Tu épluches "+f+" bien "+(f.startsWith("une")?"ronde":"rond")+" de "+M(N(D)+"\\ \\text{cm}")+" de diamètre. Sa peau a une épaisseur de "+M(N(e)+"\\ \\text{cm}")+".",
bet:{q:"Quelle part du volume du fruit part avec la peau ?",choices:["environ 10 %","environ 20 %","plus de 30 %"],good:v<15?0:v<30?1:2},
calc:{label:"Pourcentage du volume occupé par la peau (au dixième)",value:v,round:0.1},
reveal:"Fruit entier : rayon "+M(N(R0))+" cm ; sans la peau : rayon "+M(N(ri))+" cm. Les volumes sont dans le rapport "+M("\\left(\\frac{"+N(ri)+"}{"+N(R0)+"}\\right)^3 \\approx "+N((ri/ R0)**3,3))+" : il reste environ "+pc(100-v,1)+" du volume, la peau en prend "+pc(v,1)+". Une couche fine, mais tout autour, sur la partie la plus large de la boule."};
}});
add({key:"lumiere",fam:"fermi",uses:["vitesse","sci"],outil:"la vitesse : durée = distance ÷ vitesse, avec de très grands nombres (notation scientifique).",
make(){
const o=pk([{n:"Le Soleil",d:1.5e8,dt:"150 millions de km",ch:["environ 8 secondes","environ 8 minutes","environ 8 heures"],g:1,fin:"Tu vois le Soleil tel qu'il était il y a plus de 8 minutes."},
{n:"La Lune",d:3.84e5,dt:"384'000 km",ch:["environ 1 seconde","environ 1 minute","environ 1 heure"],g:0,fin:"La lumière renvoyée par la Lune arrive en un peu plus d'une seconde."},
{n:"Mars, au plus près,",d:5.6e7,dt:"56 millions de km",ch:["environ 3 secondes","environ 3 minutes","environ 3 heures"],g:1,fin:"Un robot sur Mars ne peut pas être piloté en direct : chaque ordre met plusieurs minutes à arriver."}]);
const v=o.d/ 3e5;
return{titre:"La lumière en route",q:"La lumière va à environ "+M("300\\text{'}000\\ \\text{km/s}")+". "+o.n+" est à environ "+o.dt+" de la Terre.",
bet:{q:"Combien de temps sa lumière met-elle pour arriver jusqu'à nous ?",choices:o.ch,good:o.g},
calc:{label:"Durée du trajet de la lumière (en secondes)",value:r6(v),range:[v*0.95,v*1.05]},
reveal:M("t = \\frac{d}{v} = \\frac{"+N(o.d/ 10**Math.floor(Math.log10(o.d)))+" \\cdot 10^{"+Math.floor(Math.log10(o.d))+"}}{3 \\cdot 10^5} "+(Math.abs(v*(v<10?100:1)-Math.round(v*(v<10?100:1)))<1e-9?"= ":"\\approx ")+N(v,v<10?2:0))+" s. "+o.fin};
}});
add({key:"photos",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions d'unités (1 Go = 1'000 Mo).",
make(){
const G=pk([64,128,256]),p=pk([2.5,3,4]),v=(G*1000)/ p;
return{titre:"Combien de photos ?",q:"Ton téléphone a encore "+M(G+"\\ \\text{Go}")+" de libres ("+M("1\\ \\text{Go} = 1\\text{'}000\\ \\text{Mo}")+"). Une photo pèse environ "+M(N(p)+"\\ \\text{Mo}")+".",
bet:{q:"Combien de photos peux-tu encore prendre ?",choices:["environ 400","environ 4'000","environ 40'000","environ 400'000"],good:mag(v,[400,4000,40000,400000])},
calc:{label:"Nombre de photos (arrondi)",value:Math.round(v),range:[v*0.95,v*1.05]},
reveal:M(G+" \\cdot 1\\text{'}000 = "+N(G*1000))+" Mo, puis "+M(N(G*1000)+" \\div "+N(p)+" \\approx "+N(Math.round(v)))+" photos. Une vidéo, elle, remplit la mémoire bien plus vite."};
}});
add({key:"hirondelle",fam:"enigme",uses:["vitesse"],outil:"la vitesse : inutile de suivre les allers-retours, il suffit de connaître la durée du vol (distance = vitesse × durée).",
make(){
const v=pk([12,20]),D=pk([12,18,24,30,36]),[w,a]=pk([[50,"Une hirondelle"],[30,"Un petit drone"]]),t=D/(2*v),d=r6(w*t);
return{titre:"L'hirondelle et les deux cyclistes",q:"Deux cyclistes sont à "+M(D+"\\ \\text{km}")+" l'un de l'autre et roulent l'un vers l'autre, chacun à "+M(v+"\\ \\text{km/h}")+". "+a+" part du premier, vole à "+M(w+"\\ \\text{km/h}")+" jusqu'au second, fait demi-tour, et ainsi de suite jusqu'à ce que les cyclistes se croisent.",
bet:{q:"Quelle distance parcourt-"+(a.includes("drone")?"il":"elle")+" en tout ?",choices:["moins de "+D+" km","exactement "+D+" km","plus de "+D+" km"],good:d<D?0:d===D?1:2},
calc:{label:"Distance parcourue en vol (en km)",value:d,round:0.1},
reveal:"Les cyclistes se rapprochent de "+M(2*v+"\\ \\text{km/h}")+" : ils se croisent après "+M(D+" \\div "+2*v+" = "+N(t))+" h. Pendant tout ce temps, on vole à "+w+" km/h : "+M(w+" \\cdot "+N(t)+" = "+N(d))+" km. Pas besoin d'additionner une infinité d'allers-retours !"};
}});
add({key:"traversee",fam:"enigme",uses:[],outil:"le raisonnement par étapes : repérer les paires interdites, et oser ramener un passager en arrière.",
make(){
const[L,C,X,xm]=pk([["un loup","une chèvre","un chou","le chou"],["un renard","une poule","un sac de grain","le grain"]]),c=C.replace(/^une? /,"la "),l=L.replace(/^un /,"le "),x=X.replace(/^un /,"le ");
return{titre:"La traversée",q:"Un passeur doit faire traverser une rivière à "+L+", "+C+" et "+X+". Sa barque ne peut porter que lui et un seul passager. Sans lui, "+l+" mange "+c+", et "+c+" mange "+xm+".",
bet:{q:"Combien de traversées (aller ou retour) faut-il au minimum ?",choices:["3","5","7","C'est impossible"],good:2},
calc:{label:"Nombre minimal de traversées",value:7},
reveal:"1. "+c+" passe ; 2. retour à vide ; 3. "+l+" passe ; 4. on <b>ramène</b> "+c+" ; 5. "+x+" passe ; 6. retour à vide ; 7. "+c+" passe. Total : 7 traversées. Cette énigme figure déjà dans un recueil d'Alcuin, un savant de l'époque de Charlemagne, vers l'an 800."};
}});
add({key:"cadenas",fam:"enigme",uses:["puiss"],outil:"le dénombrement : 10 chiffres possibles sur chaque roue, donc 10 × 10 × 10 = 10³ codes pour 3 roues.",
make(){
const n=pk([3,4]),s=pk([2,3,5]),codes=10**n,m=r6((codes*s)/ 60);
return{titre:"Le cadenas à code",q:"Tu as oublié le code de ton cadenas : "+M(n)+" roues, chacune avec les chiffres de 0 à 9. Tu essaies les codes un par un, un toutes les "+M(s)+" secondes.",
bet:{q:"Combien de temps te faut-il, au pire, pour tout essayer ?",choices:["moins de 10 minutes","entre 10 minutes et 1 heure","plus d'une heure"],good:m<10?0:m<=60?1:2},
calc:{label:"Temps maximal pour essayer tous les codes (en minutes, à l'unité)",value:m,round:1},
reveal:M(n)+" roues : "+M("10^{"+n+"} = "+N(codes))+" codes. "+M(N(codes)+" \\cdot "+s+" = "+N(codes*s))+" s, soit "+M(N(codes*s)+" \\div 60 \\approx "+N(Math.round(m)))+" min. Une roue de plus, et c'est 10 fois plus long."};
}});
add({key:"recharge",fam:"quotidien",sys:"CH",uses:["decmul"],outil:"la multiplication et les conversions d'énergie (1 kWh = 1'000 Wh).",
make(){
const E=pk([15,18,20]),kwh=r6((E*365)/ 1000),c=r6(kwh*0.28);
return{titre:"Recharger son téléphone",q:"Une recharge complète de ton téléphone consomme environ "+M(E+"\\ \\text{Wh}")+" (pertes du chargeur comprises). Tu le recharges une fois par jour. En Suisse, le kilowattheure ("+M("1\\ \\text{kWh} = 1\\text{'}000\\ \\text{Wh}")+") coûte environ "+chf(0.28)+" à un ménage.",
bet:{q:"Combien coûte l'électricité pour une année de recharges ?",choices:["moins de 5 CHF","entre 5 et 50 CHF","plus de 50 CHF"],good:c<5?0:c<=50?1:2},
calc:{label:"Coût sur une année (en CHF, au centime)",value:c,round:0.01},
reveal:M(E+" \\cdot 365 = "+N(E*365))+" Wh, soit "+M(N(kwh))+" kWh. "+M(N(kwh)+" \\cdot 0{,}28 \\approx "+N(c,2))+" CHF par an : bien moins qu'un seul câble de rechange !"};
}});
add({key:"rechargefr",fam:"quotidien",sys:"FR",uses:["decmul"],outil:"la multiplication et les conversions d'énergie (1 kWh = 1 000 Wh).",
make(){
const E=pk([15,18,20]),kwh=r6((E*365)/ 1000),c=r6(kwh*0.2);
return{titre:"Recharger son téléphone",q:"Une recharge complète de ton téléphone consomme environ "+M(E+"\\ \\text{Wh}")+" (pertes du chargeur comprises). Tu le recharges une fois par jour. En France, le kilowattheure ("+M("1\\ \\text{kWh} = 1\\,000\\ \\text{Wh}")+") coûte environ "+eur(0.2)+" au tarif réglementé.",
bet:{q:"Combien coûte l'électricité pour une année de recharges ?",choices:["moins de 5 €","entre 5 et 50 €","plus de 50 €"],good:c<5?0:c<=50?1:2},
calc:{label:"Coût sur une année (en €, au centime)",value:c,round:0.01},
reveal:M(E+" \\times 365 = "+NF(E*365))+" Wh, soit "+M(NF(kwh))+" kWh. "+M(NF(kwh)+" \\times 0{,}20 \\approx "+NF(c,2))+" € par an : bien moins qu'un seul câble de rechange !"};
}});
add({key:"tvafr",fam:"arnaque",sys:"FR",uses:["pct"],outil:"les pourcentages : retrouver le prix avant une hausse, c'est diviser par 1,2, pas enlever 20 %.",
make(){
const HT=pk([150,250,400,600,1200]),TTC=r6(HT*1.2),wrong=r6(TTC*0.8);
return{titre:"Le prix hors taxe",q:"En France, le taux normal de TVA est de "+pc(20)+" : le prix TTC est le prix hors taxe augmenté de 20 %. Un vendeur affiche "+eur(TTC)+" TTC et dit : « Pour le prix hors taxe, j'enlève 20 % : "+eur(wrong)+". »",
bet:{q:"A-t-il raison ?",choices:["Oui, c'est le bon prix hors taxe","Non, le vrai prix hors taxe est plus élevé","Non, le vrai prix hors taxe est plus bas"],good:1},
calc:{label:"Quel est le vrai prix hors taxe ? (en €)",value:HT,round:0.01},
reveal:"TTC = HT × 1,2, donc HT = "+M(NF(TTC)+" \\div 1{,}2 = "+NF(HT))+" €. Les 20 % se calculent sur le prix hors taxe, plus petit : enlever 20 % du prix TTC enlève trop ("+eur(r6(TTC-wrong))+" au lieu de "+eur(r6(TTC-HT))+")."};
}});
add({key:"fuseau",fam:"quotidien",uses:["rel"],outil:"les nombres relatifs : le décalage horaire est la différence de deux écarts à l'heure universelle (UTC).",
make(){
const o=pk([{c:"New York",z:-5,e:"un match de basket",H:[20,21]},{c:"Los Angeles",z:-8,e:"une cérémonie de remise de prix",H:[17,18]},
{c:"Tokyo",z:9,e:"un concert",H:[18,19,20]},{c:"Rio de Janeiro",z:-3,e:"un match de football",H:[16,18,19]}]);
const H=pk(o.H),dz=1-o.z,raw=H+dz,v=((raw%24)+24)%24,j=raw>=24?" le lendemain":raw<0?" la veille":"";
const zt=(z)=>"UTC "+(z<0?"− "+-z:"+ "+z);
return{titre:"En direct de "+o.c,q:"En janvier, "+o.e+" commence à "+H+" h, heure de "+o.c+" ("+zt(o.z)+"). Chez toi, on est à l'heure "+zt(1)+".",
bet:{q:"Peux-tu le regarder en direct sans te lever en pleine nuit ?",choices:["Oui","Non"],good:v>=7?0:1},
calc:{label:"À quelle heure commence-t-il chez toi ? (heure de 0 à 23)",value:v},
reveal:"Décalage : "+M("(+1) - ("+(o.z<0?"-":"+")+Math.abs(o.z)+") = "+(dz>0?"+":"")+dz)+" h. "+M(H+" "+(dz<0?"-":"+")+" "+Math.abs(dz)+" = "+raw)+(raw>=24?", et "+M(raw+" - 24 = "+v):"")+" : il commence à "+v+" h"+j+", chez toi."};
}});
add({key:"jetdeau",fam:"fermi",sys:"CH",uses:["decdiv"],outil:"la division et les conversions de longueurs (m → mm).",
make(){
const[nom,ep,val]=pk([["5 francs",2.35,5],["2 francs",2.15,2],["1 franc",1.55,1]]),v=140000/ ep;
return{titre:"Le Jet d'eau en pièces de monnaie",q:"Le Jet d'eau de Genève monte à environ "+M("140\\ \\text{m}")+". Une pièce de "+nom+" a une épaisseur de "+M(m2(ep)+"\\ \\text{mm}")+". On imagine une pile de pièces aussi haute que le jet.",
bet:{q:"Combien de pièces faut-il empiler ?",choices:["environ 600","environ 6'000","environ 60'000","environ 600'000"],good:mag(v,[600,6000,60000,600000])},
calc:{label:"Nombre de pièces (arrondi)",value:Math.round(v),range:[v*0.95,v*1.05]},
reveal:M("140\\ \\text{m} = 140\\text{'}000\\ \\text{mm}")+", puis "+M("140\\text{'}000 \\div "+m2(ep)+" \\approx "+N(Math.round(v)))+" pièces, soit environ "+P(v*val)+" francs."};
}});
add({key:"eiffel",fam:"fermi",sys:"FR",uses:["decdiv"],outil:"la division et les conversions de longueurs (m → mm).",
make(){
const[nom,ep,val]=pk([["2 €",2.2,2],["1 €",2.33,1],["50 centimes",2.38,0.5]]),v=330000/ ep;
return{titre:"La tour Eiffel en pièces de monnaie",q:"La tour Eiffel mesure environ "+M("330\\ \\text{m}")+". Une pièce de "+nom+" a une épaisseur de "+M(m2(ep)+"\\ \\text{mm}")+". On imagine une pile de pièces aussi haute que la tour.",
bet:{q:"Combien de pièces faut-il empiler ?",choices:["environ 1\u202f500","environ 15\u202f000","environ 150\u202f000","environ 1\u202f500\u202f000"],good:mag(v,[1500,15000,150000,1500000])},
calc:{label:"Nombre de pièces (arrondi)",value:Math.round(v),range:[v*0.95,v*1.05]},
reveal:M("330\\ \\text{m} = 330\\,000\\ \\text{mm}")+", puis "+M("330\\,000 \\div "+m2(ep)+" \\approx "+NF(Math.round(v)))+" pièces, soit environ "+PF(v*val)+" €."};
}});
add({key:"doubler",fam:"quotidien",uses:["log"],outil:"les logarithmes : (1 + t/100)ⁿ ≥ 2 donne n ≥ ln 2 ÷ ln(1 + t/100) ; la « règle de 72 » en donne une bonne estimation : environ 72 ÷ t années.",
make(){
const t=pk([2,3,4,6]),f=1+t/ 100,x=Math.log(2)/ Math.log(f),n=Math.ceil(x),C=pk([1000,2000,5000]);
return{titre:"Doubler son argent",q:"Tu places "+chf(C)+" sur un placement qui rapporte "+pc(t)+" par an, intérêts composés (chaque année, les intérêts s'ajoutent au capital et rapportent à leur tour).",
bet:{q:"Au bout de combien d'années ton capital aura-t-il doublé ?",choices:["environ "+Math.round(100/ t)+" ans (100 % ÷ "+t+" %)","environ "+Math.round(72/ t)+" ans","environ "+2*Math.round(100/ t)+" ans"],good:1},
calc:{label:"Nombre entier d'années pour atteindre au moins le double",value:n},
reveal:"Après "+M("n")+" années : "+M(N(C)+" \\cdot "+N(f)+"^n")+". On veut "+M(N(f)+"^n \\geq 2")+", donc "+M("n \\geq \\frac{\\ln 2}{\\ln "+N(f)+"} \\approx "+N(x,2))+" : il faut "+n+" ans, moins que les "+Math.round(100/ t)+" ans qu'on imagine. Les banquiers utilisent la « règle de 72 » : "+M("72 \\div "+t+" = "+N(72/ t))+" ans environ."};
}});





add({key:"logo",fam:"enigme",uses:["decdiv","rac"],outil:"le rapport de deux longueurs (une division) et le nombre d'or φ = (1 + √5) ÷ 2 ≈ 1,618, la solution positive de φ² = φ + 1.",
make(){
const PHI=(1+Math.sqrt(5))/ 2,h=pk([30,35,40,45,50,55,60]),w=Math.round(h*PHI*10)/ 10;
const obj=pk(["un autocollant","la couverture d'un cahier","un badge","une affiche de classe"]);
const inner=typeof LOGO_NUGGET==="string"?LOGO_NUGGET.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<g data-spk[^>]*>[\s\S]*?<\/g>/,"").replace(/ id="pgn/g,' id="pgq').replace(/url\(#pgn/g,"url(#pgq"):"";
const F=typeof LOGO_PHI==="object"&&LOGO_PHI.w?LOGO_PHI:{x:96,y:158.878,w:324,h:200.243,ou:"pepite"},refl=F.ou==="reflet";
const lw=N(w).replace("{,}",",");
const fig=`<svg viewBox="${F.x-14} ${F.y-36} ${F.w+100} ${F.h+76}" width="300" style="max-width:100%;height:auto" role="img" aria-label="La pépite du logo et un rectangle en pointillés de ${lw} mm sur ${h} mm">${inner}`
+`<rect x="${F.x}" y="${F.y}" width="${F.w}" height="${F.h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="9 7"/>`
+`<text x="${F.x+F.w/ 2}" y="${F.y-10}" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor" stroke="var(--card, #fff)" stroke-width="5" paint-order="stroke">${lw} mm</text>`
+`<text x="${refl?F.x-8:F.x+F.w+10}" y="${F.y+F.h/ 2+6}" text-anchor="${refl?"end":"start"}" font-size="17" font-weight="700" fill="currentColor" stroke="var(--card, #fff)" stroke-width="5" paint-order="stroke">${h} mm</text></svg>`;

return{titre:"Le secret du logo",q:"Le logo de "+APP_NAME+" cache un nombre célèbre. Voici sa pépite, dessinée seule, sans le ². Sur "+obj+(refl?", le reflet brillant de la pépite (sa spirale) est tracé exactement dans le rectangle en pointillés : ":", la pépite tient exactement dans le rectangle en pointillés : ")+T(w,1)+" mm de large et "+T(h)+" mm de haut.",
fig,
bet:{q:"Quel nombre célèbre se cache dans ce rectangle ?",choices:["π ≈ 3,14","le nombre d'or ≈ 1,618","√2 ≈ 1,414 (comme une feuille A4)"],good:1},
calc:{label:"Calcule le rapport largeur ÷ hauteur du rectangle (au centième)",value:Math.round((w/ h)*100)/ 100,round:0.01},
reveal:M(N(w,1)+" \\div "+h+" \\approx "+N(w/ h,3))+" : c'est le <b>nombre d'or</b> "+M("\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1{,}618")+". Un rectangle dont la largeur vaut "+M("\\varphi")+" fois la hauteur est un <b>rectangle d'or</b> : si on en retire un carré, il reste un rectangle d'or plus petit. En recommençant, et en traçant un quart de cercle dans chaque carré, on obtient la <b>spirale d'or</b> de ce rectangle… regarde bien le reflet de la pépite : elle s'y enroule !"};
}});




add({key:"carre50",fam:"enigme",uses:["idrem"],outil:"les identités remarquables : (a − b)² = a² − 2ab + b² et (a + b)² = a² + 2ab + b², avec un a « rond ».",
make(){
const a=pk([30,50,70,100]),d=pk([1,2,3]),s=pk([-1,1]),n=a+s*d,v=n*n;
const sg=s<0?"-":"+";
return{titre:"Plus vite que la calculatrice",q:"Ton voisin parie qu'il calcule "+M(n+"^2")+" de tête avant que tu aies sorti ta calculatrice. Son secret : "+M(n+" = "+a+" "+sg+" "+d)+".",
bet:{q:"Quelle astuce utilise-t-il ?",choices:[M("("+a+" "+sg+" "+d+")^2 = "+a+"^2 "+sg+" "+2*d+" \\cdot "+a+" + "+d*d),M("("+a+" "+sg+" "+d+")^2 = "+a+"^2 "+sg+" "+d*d),"Il connaît par cœur tous les carrés jusqu'à "+(a+10)],good:0},
calc:{label:"À toi : calcule "+M(n+"^2")+" avec son astuce",value:v},
reveal:M("("+a+" "+sg+" "+d+")^2 = "+N(a*a)+" "+sg+" "+N(2*d*a)+" + "+d*d+" = "+N(v))+". Le piège : oublier le double produit "+M("2 \\cdot "+a+" \\cdot "+d)+" et écrire "+M(N(a*a)+" "+sg+" "+d*d+" = "+N(a*a+s*d*d))+"."};
}});
add({key:"ballon",fam:"quotidien",uses:["eq2"],outil:"l'équation produit nul : h = t(v − 5t) = 0 donne t = 0 (le départ) ou t = v ÷ 5 (le retour au sol).",
make(){
const v=pk([10,15,20,25]),t=v/ 5,H=(v*v)/ 20,[what,pr]=pk([["un ballon","le"],["une balle de tennis","la"],["une balle de jonglage","la"]]);
return{titre:"Combien de temps en l'air ?",q:"Tu lances "+what+" verticalement vers le haut, à "+M(v+"\\ \\text{m/s}")+". Sans le frottement de l'air, sa hauteur (en m) au-dessus de ta main après "+M("t")+" secondes vaut "+M("h = "+v+"t - 5t^2")+".",
bet:{q:"Si tu "+pr+" lançais deux fois plus vite, "+(pr==="le"?"il":"elle")+" resterait en l'air…",choices:["deux fois plus longtemps","quatre fois plus longtemps","à peine plus longtemps"],good:0},
calc:{label:"Au bout de combien de secondes revient-"+(pr==="le"?"il":"elle")+" à la hauteur de ta main ?",value:t},
reveal:M(v+"t - 5t^2 = t("+v+" - 5t) = 0")+" : produit nul, donc "+M("t = 0")+" (le départ) ou "+M(v+" - 5t = 0")+", soit "+M("t = "+N(t))+" s. Deux fois plus vite : "+M("t = "+N(2*t))+" s, deux fois plus longtemps. Mais "+(pr==="le"?"il":"elle")+" monte <b>quatre</b> fois plus haut ("+M(N(H))+" m, puis "+M(N(4*H))+" m) : la hauteur dépend du carré de la vitesse."};
}});
add({key:"pattes",fam:"enigme",uses:["sys2"],outil:"les systèmes de deux équations : une équation pour les têtes (ou les objets), une pour les pattes (ou les roues).",
make(){
const w=pk([{a:"poules",b:"lapins",ka:2,kb:4,u:"têtes",p:"pattes",lieu:"Dans la cour d'une ferme"},{a:"motos",b:"voitures",ka:2,kb:4,u:"véhicules",p:"roues",lieu:"Sur un parking"},
{a:"tabourets à 3 pieds",b:"chaises à 4 pieds",ka:3,kb:4,u:"sièges",p:"pieds",lieu:"Dans une salle de spectacle"}]);
let A,B;do{A=R.int(8,30);B=R.int(5,25);}while(A===B||Math.abs(A-B)<3);
const H=A+B,P=w.ka*A+w.kb*B;
return{titre:"Têtes et pattes",q:w.lieu+", il y a des "+w.a+" et des "+w.b+". On compte "+M(H)+" "+w.u+" et "+M(P)+" "+w.p+".",
bet:{q:"Y a-t-il plus de "+w.a+" ou de "+w.b+" ?",choices:["Plus de "+w.a,"Plus de "+w.b,"Autant des deux"],good:A>B?0:1},
calc:{label:"Combien y a-t-il de "+w.b+" ?",value:B},
reveal:"Avec "+M("x")+" "+w.a+" et "+M("y")+" "+w.b+" : "+M("x + y = "+H)+" et "+M(w.ka+"x + "+w.kb+"y = "+P)+". On multiplie la première par "+w.ka+" et on soustrait : "+M((w.kb-w.ka===1?"":w.kb-w.ka)+"y = "+P+" - "+w.ka*H+" = "+(P-w.ka*H))+(w.kb-w.ka===1?"":", donc "+M("y = "+B))+" et "+M("x = "+A)+". L'astuce cachée : si tous étaient des "+w.a+", il n'y aurait que "+M(w.ka*H)+" "+w.p+" ; chaque "+w.b.split(" ")[0].replace(/s$/,"")+" en ajoute "+(w.kb-w.ka)+"."};
}});
add({key:"geant",fam:"paradoxe",uses:["simil"],outil:"les similitudes : quand les longueurs sont multipliées par k, les aires le sont par k² et les volumes (donc les masses) par k³.",
make(){
const k=pk([2,3,4,5]),m=pk([50,55,60,65]),t=pk([1.6,1.65,1.7]),Mg=m*k**3;
return{titre:"Pourquoi les géants n'existent pas",q:"Imagine un géant "+M(k)+" fois plus grand que toi, exactement avec tes proportions : toutes ses longueurs sont multipliées par "+M(k)+" (il mesure "+M(N(t*k)+"\\ \\text{m}")+"). Tu pèses "+M(m+"\\ \\text{kg}")+".",
bet:{q:"Sa masse est…",choices:[M(k)+" fois la tienne",M(k*k)+" fois la tienne",M(k**3)+" fois la tienne"],good:2},
calc:{label:"Quelle est la masse du géant (en kg) ?",value:Mg},
reveal:"Le volume est multiplié par "+M(k+"^3 = "+k**3)+" : "+M(m+" \\cdot "+k**3+" = "+N(Mg))+" kg. Mais la section de ses os n'est multipliée que par "+M(k+"^2 = "+k*k)+" : chaque cm² d'os porte "+M(k)+" fois plus de poids que chez toi, et ses jambes se briseraient. Galilée l'a expliqué en 1638 : c'est pour cela que les grands animaux ont des os bien plus épais, en proportion."};
}});
add({key:"equerre",fam:"enigme",uses:["cercthales"],outil:"le cercle de Thalès : si C est sur le cercle de diamètre [AB], l'angle en C est droit ; puis Pythagore dans le triangle ABC.",
make(){
const[d,a,b]=pk([[10,6,8],[13,5,12],[25,7,24],[17,8,15],[15,9,12],[26,10,24],[20,12,16]]),[x,y]=R.int(0,1)?[a,b]:[b,a];
const ctx=pk(["Sur ta feuille, tu traces","Dans la cour, avec une corde et un piquet, tu traces","Sur une planche, tu traces"]),u=ctx.includes("cour")?"m":"cm";
return{titre:"Un angle droit sans équerre",q:ctx+" un cercle de diamètre "+M("AB = "+d+"\\ \\text{"+u+"}")+", puis tu choisis un point "+M("C")+" sur le cercle, à "+M(x+"\\ \\text{"+u+"}")+" de "+M("A")+".",
bet:{q:"L'angle "+M("\\widehat{ACB}")+" mesure…",choices:["cela dépend de l'endroit où l'on met C","toujours 90°","toujours 60°"],good:1},
calc:{label:"Longueur "+M("BC")+" (en "+u+")",value:y},
reveal:"C est sur le cercle de diamètre [AB] : le triangle ABC est rectangle en C (cercle de Thalès), où que soit C. Pythagore : "+M("BC^2 = "+d+"^2 - "+x+"^2 = "+(d*d-x*x))+", donc "+M("BC = "+y)+" "+u+". Un cercle, un diamètre et un point suffisent à faire un angle droit parfait."};
}});
add({key:"mouche",fam:"enigme",uses:["repere3d"],outil:"les coordonnées dans l'espace : la distance de O(0 ; 0 ; 0) à P(x ; y ; z) vaut √(x² + y² + z²) (Pythagore deux fois).",
make(){
let L,l,h,d;do{L=pk([4,4.5,5,5.5,6]);l=pk([3,3.5,4]);h=pk([2.4,2.5,2.6]);d=Math.sqrt(L*L+l*l+h*h);}while(Math.abs(d-6)<0.08||Math.abs(d-7)<0.08);
return{titre:"La mouche dans la chambre",q:"Une chambre en forme de pavé mesure "+M(N(L)+"\\ \\text{m}")+" sur "+M(N(l)+"\\ \\text{m}")+", avec "+M(N(h)+"\\ \\text{m}")+" de hauteur. On place un repère dans un coin du sol : O(0 ; 0 ; 0). Une mouche part de O et vole en ligne droite jusqu'au coin opposé du plafond, "+M("P("+N(L)+"\\,;\\,"+N(l)+"\\,;\\,"+N(h)+")")+".",
bet:{q:"Quelle distance parcourt-elle ?",choices:["moins de 6 m","entre 6 et 7 m","plus de 7 m"],good:d<6?0:d<7?1:2},
calc:{label:"Distance OP (en m, au centième)",value:Math.round(d*100)/ 100,round:0.01},
reveal:"Au sol, la diagonale vaut "+M("\\sqrt{"+N(L)+"^2 + "+N(l)+"^2}")+" ; avec la hauteur, Pythagore une deuxième fois : "+M("OP = \\sqrt{"+N(L)+"^2 + "+N(l)+"^2 + "+N(h)+"^2} = \\sqrt{"+N(L*L+l*l+h*h)+"} \\approx "+N(d,2))+" m. C'est la plus longue ligne droite qui tienne dans la pièce."};
}});
add({key:"magie",fam:"enigme",uses:["idrem","parenth"],outil:"le calcul littéral : avec x à la place du nombre choisi, (x + a)² − x(x + 2a) se réduit à a² : x disparaît.",
make(){
const a=pk([3,4,5,6,7,8]),x=R.int(12,39);

return{titre:"Le tour de magie",q:"Un magicien te dit : « Pense à un nombre entier.<br>① Ajoute-lui "+a+", puis élève le résultat au carré : c'est le nombre A.<br>② Ajoute "+2*a+" à ton nombre de départ, puis multiplie le résultat par ton nombre de départ : c'est le nombre B.<br>③ Calcule A − B. Je devine ton résultat ! »",
bet:{q:"Comment le magicien peut-il deviner ?",choices:["Il ne peut pas : chacun trouve un résultat différent","Tout le monde trouve le même résultat","Il devine seulement si le nombre est pair"],good:1},
calc:{label:"Fais le tour avec le nombre "+x+" : combien vaut A − B ?",value:a*a},
reveal:"A = "+M("("+x+" + "+a+")^2 = "+N((x+a)**2))+" et B = "+M("("+x+" + "+2*a+") \\cdot "+x+" = "+N(x*(x+2*a)))+", donc "+M("A - B = "+a*a)+". Avec "+M("x")+" : "+M("(x + "+a+")^2 - x(x + "+2*a+") = x^2 + "+2*a+"x + "+a*a+" - x^2 - "+2*a+"x = "+a*a)+". Le nombre choisi disparaît : le résultat est toujours "+a*a+"."};
}});
add({key:"cadre",fam:"paradoxe",uses:["probeq2"],outil:"un problème du 2e degré : (L + 2x)(l + 2x) = 2 × L × l, puis la formule (ou la factorisation).",
make(){
const[l,L]=pk([[12,18],[16,24],[20,30],[24,36],[28,42]]),x=l/ 4,b=(L+l)/ 2,c=(L*l)/ 4;
return{titre:"Le cadre aussi grand que la photo",q:"Tu encadres une photo de "+M(l+"\\ \\text{cm}")+" sur "+M(L+"\\ \\text{cm}")+" avec un cadre de même largeur "+M("x")+" tout autour. Tu veux que le cadre seul ait la même aire que la photo.",
bet:{q:"Quelle largeur faut-il ?",choices:["à peu près la moitié du petit côté","le quart du petit côté","un dixième du petit côté"],good:1},
calc:{label:"Largeur "+M("x")+" du cadre (en cm)",value:x},
reveal:"Photo et cadre ensemble : "+M("("+L+" + 2x)("+l+" + 2x) = 2 \\cdot "+L*l)+". En développant : "+M("4x^2 + "+2*(L+l)+"x - "+L*l+" = 0")+", soit "+M("x^2 + "+b+"x - "+c+" = 0")+", donc "+M("(x - "+N(x)+")(x + "+N(b+x)+") = 0")+" : "+M("x = "+N(x))+" cm (l'autre solution est négative). Un cadre étroit suffit, car il fait tout le tour."};
}});
add({key:"cornet",fam:"paradoxe",uses:["volcone","simil"],outil:"le volume du cône, V = π × r² × h ÷ 3, et les similitudes : à mi-hauteur, le petit cône est une réduction de rapport 1/2, donc de volume (1/2)³ = 1/8.",
make(){
const[r,h]=pk([[3,9],[4,12],[4,10],[5,12],[3,10]]),V=(Math.PI*r*r*h)/ 3,v=V/ 8,what=pk(["Un verre à cocktail","Un gobelet conique en papier","Une flûte conique"]);
return{titre:"À moitié plein ?",q:what+" a la forme d'un cône pointe en bas : rayon "+M(r+"\\ \\text{cm}")+" en haut, profondeur "+M(h+"\\ \\text{cm}")+". On le remplit jusqu'à la moitié de sa profondeur.",
bet:{q:"Quelle part du volume est remplie ?",choices:["la moitié","un quart","un huitième"],good:2},
calc:{label:"Volume rempli (en cm³, au dixième)",value:Math.round(v*10)/ 10,round:0.1},
reveal:"Le liquide forme un petit cône de rayon "+M(N(r/ 2))+" cm et de hauteur "+M(N(h/ 2))+" cm : "+M("\\frac{\\pi \\cdot "+N(r/ 2)+"^2 \\cdot "+N(h/ 2)+"}{3} \\approx "+N(v,1))+" cm³, sur "+M(N(V,1))+" cm³ en tout : un huitième ! Toutes les longueurs sont divisées par 2, le volume par "+M("2^3 = 8")+". Rempli « à mi-hauteur », un verre conique est presque vide."};
}});

add({key:"billet",fam:"quotidien",uses:["optim"],outil:"l'optimisation : la recette R(x) = (p + x)(N − kx) est une fonction du 2e degré ; son maximum est au sommet de la parabole.",
make(){
const p=pk([12,15,18,20]),k=pk([8,10,15,20]),x=R.int(3,8),Nn=k*(p+2*x),what=pk(["un concert de l'école","une pièce de théâtre","un festival de cinéma en plein air"]);
return{titre:"Le prix qui rapporte le plus",q:"Pour "+what+", le billet coûte "+chf(p)+" et "+M(N(Nn))+" spectateurs viennent. Une enquête montre que chaque hausse de "+chf(1)+" fait perdre "+M(k)+" spectateurs.",
bet:{q:"Augmenter le prix…",choices:["fait toujours perdre de l'argent","rapporte plus, mais seulement jusqu'à un certain prix","rapporte toujours plus"],good:1},
calc:{label:"Quel prix du billet rapporte la plus grande recette ? (en CHF)",value:p+x},
reveal:"Avec une hausse de "+M("x")+" CHF : "+M("R(x) = ("+p+" + x)("+Nn+" - "+k+"x)")+". Ses zéros sont "+M("x = -"+p)+" et "+M("x = "+(p+2*x))+" ; le sommet est au milieu : "+M("x = "+x)+". Billet à "+chf(p+x)+" : recette "+chf((p+x)*(Nn-k*x))+", contre "+chf(p*Nn)+" au départ."};
}});
add({key:"euler41",fam:"paradoxe",uses:["contrex"],outil:"le contre-exemple : beaucoup d'exemples ne prouvent rien ; un seul contre-exemple suffit à réfuter une affirmation.",
make(){
const[e,n0,s]=pk([["n^2 + n + 41",40,"+"],["n^2 - n + 41",41,"-"]]),k=R.int(2,9),vk=k*k+(s==="+"?k:-k)+41;
return{titre:"La formule à nombres premiers",q:"Euler a signalé en 1772 que "+M(e)+" donne un nombre premier pour "+M("n = 1, 2, 3")+"… Par exemple, pour "+M("n = "+k)+", on obtient "+M(vk)+", qui est premier. On l'a vérifié pour les 30 premières valeurs de "+M("n")+".",
bet:{q:"Cette formule donne-t-elle toujours un nombre premier ?",choices:["Oui, 30 exemples le prouvent","Non, il existe un n pour lequel elle échoue","On ne pourra jamais le savoir"],good:1},
calc:{label:"Calcule la valeur pour "+M("n = "+n0),value:1681},
reveal:"Pour "+M("n = "+n0)+" : "+M(n0+"^2 "+s+" "+n0+" + 41 = 1\\text{'}681 = 41^2")+", qui n'est pas premier. La formule marche pour 40 valeurs de suite, puis échoue : des dizaines d'exemples ne remplacent pas une démonstration."};
}});
add({key:"consecutifs",fam:"enigme",uses:["demoalg"],outil:"la démonstration algébrique : n + (n + 1) + (n + 2) = 3(n + 1), toujours un multiple de 3, et le nombre du milieu vaut la somme ÷ 3.",
make(){
const m=R.int(24,95),S=3*m;
return{titre:"Le calcul de tête de Léa",q:"Léa propose : « Donne-moi la somme de trois nombres entiers consécutifs, je te dis tout de suite les trois nombres. » Tom annonce "+M(S)+".",
bet:{q:"Peut-on obtenir n'importe quelle somme avec trois entiers consécutifs ?",choices:["Oui, n'importe quel entier","Non, seulement des multiples de 3","Non, seulement des nombres pairs"],good:1},
calc:{label:"Quel est le plus petit des trois nombres de Tom ?",value:m-1},
reveal:M("n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)")+" : la somme est toujours un multiple de 3, et "+M("n + 1")+", le nombre du milieu, vaut la somme divisée par 3. Ici "+M(S+" \\div 3 = "+m)+" : les nombres sont "+(m-1)+", "+m+" et "+(m+1)+". Si Tom annonce "+(S+1)+", Léa sait qu'il triche."};
}});
add({key:"rdv",fam:"enigme",uses:["absval"],outil:"la valeur absolue : la distance entre x et a vaut |x − a| ; la somme des distances est la plus petite à la médiane des positions.",
make(){
let p,mean;do{p=[...new Set([...Array(5)].map(()=>R.int(0,24)))].sort((a,b)=>a-b);mean=p.length===5?p.reduce((s,v)=>s+v,0)/ 5:0;}while(p.length<5||Math.abs(mean-p[2])<1.5||Math.abs((p[0]+p[4])/ 2-p[2])<1.5);
const tot=p[4]-p[0]+p[3]-p[1],noms=["Ana","Ben","Chloé","Dario","Emma"];
return{titre:"Le point de rendez-vous",q:"Cinq amis habitent le long d'une même route. Leurs maisons sont aux bornes "+p.map((v,i)=>noms[i]+" "+M(v)).join(", ")+" (en km). Ils veulent se retrouver en un point de la route en marchant le moins possible au total.",
bet:{q:"Où se retrouver ?",choices:["au milieu, entre les deux maisons extrêmes","à la moyenne des cinq positions","chez "+noms[2]+", la maison du milieu"],good:2},
calc:{label:"Distance totale parcourue par les cinq, au meilleur point (en km)",value:tot},
reveal:"En un point "+M("x")+", la marche totale vaut "+M(p.map((v)=>"|x - "+v+"|").join(" + "))+". Si l'on s'éloigne de la maison du milieu, on se rapproche de deux amis mais on s'éloigne de trois : le minimum est en "+M("x = "+p[2])+" (la <b>médiane</b>). Total : "+M((p[4]-p[0])+" + "+(p[3]-p[1])+" + 0 = "+tot)+" km. À la moyenne ("+M(N(mean,1))+"), on marcherait "+M(N(p.reduce((s,v)=>s+Math.abs(mean-v),0),1))+" km."};
}});
add({key:"colline",fam:"quotidien",uses:["inter"],outil:"l'intersection de deux graphes : on égalise les deux expressions, bx − cx² = mx, et on résout.",
make(){
const[b,c,m]=pk([[1,0.05,0.25],[1,0.05,0.2],[1,0.05,0.4],[1,0.04,0.2],[1,0.04,0.4],[0.8,0.04,0.2]]),x=Math.round(((b-m)/ c)*1e6)/ 1e6,xf=Math.round((b/ c)*1e6)/ 1e6;
const who=pk(["Un footballeur","Une joueuse de rugby","Un gardien de but"]);
return{titre:"Le ballon et la colline",q:who+" tape dans le ballon au pied d'une colline. Sa trajectoire : "+M("y = "+(b===1?"":N(b))+"x - "+N(c)+"x^2")+" ; la pente de la colline : "+M("y = "+N(m)+"x")+" ("+M("x")+" et "+M("y")+" en mètres).",
bet:{q:"Par rapport à un terrain plat, le ballon retombe…",choices:["plus près","au même endroit","plus loin"],good:0},
calc:{label:"À quelle distance horizontale "+M("x")+" (en m) touche-t-il la colline ?",value:x},
reveal:M((b===1?"":N(b))+"x - "+N(c)+"x^2 = "+N(m)+"x")+" donne "+M("x("+N(r6(b-m))+" - "+N(c)+"x) = 0")+" : "+M("x = 0")+" (le départ) ou "+M("x = "+N(r6(b-m))+" \\div "+N(c)+" = "+N(x))+" m. Sur terrain plat ("+M("y = 0")+"), il irait jusqu'à "+M(N(xf))+" m : la colline l'arrête plus tôt."};
}});
add({key:"nuages",fam:"fermi",uses:["trigo"],outil:"la trigonométrie du triangle rectangle : hauteur = distance × tan(angle).",
make(){
const d=pk([300,400,500,600]),a=pk([55,60,65,70]),h=d*Math.tan((a*Math.PI)/ 180);
return{titre:"La hauteur des nuages",q:"Avant les appareils laser, on mesurait la nuit la base des nuages sur les aérodromes avec un projecteur : il éclaire verticalement, et la tache de lumière se voit sur les nuages. Un observateur, à "+M(d+"\\ \\text{m}")+" du projecteur, voit la tache sous un angle de "+M(a+"°")+" au-dessus de l'horizontale.",
bet:{q:"La base des nuages est…",choices:["à moins de 500 m","entre 500 m et 2 km","à plus de 2 km"],good:h<500?0:h<=2000?1:2},
calc:{label:"Hauteur de la base des nuages (en m)",value:Math.round(h),range:[h*0.97,h*1.03]},
reveal:"Projecteur, observateur et tache forment un triangle rectangle : "+M("\\tan "+a+"° = \\frac{h}{"+d+"}")+", donc "+M("h = "+d+" \\cdot \\tan "+a+"° \\approx "+N(Math.round(h)))+" m. Une seule distance et un seul angle suffisent."};
}});
add({key:"taxis",fam:"quotidien",uses:["modaff"],outil:"la modélisation par des fonctions du premier degré : prix = prise en charge + prix au km × distance ; les deux droites se coupent au prix égal.",
make(){
const[A0,pA,B0,pB]=pk([[10,3,4,3.5],[9,3.2,5,3.7],[13,2.8,6,3.3],[8,3,5,3.5],[11,2.9,5,3.5]]),d=r6((A0-B0)/(pB-pA));
let D;do D=R.int(3,20);while(Math.abs(D-d)<2);
return{titre:"Deux taxis",q:"Taxi Éclair : "+chf(A0)+" de prise en charge, puis "+chf(pA)+" par km. Taxi Express : "+chf(B0)+" de prise en charge, puis "+chf(pB)+" par km. Tu dois faire "+M(D+"\\ \\text{km}")+".",
bet:{q:"Lequel choisir pour ce trajet ?",choices:["Éclair","Express","C'est le même prix"],good:D>d?0:1},
calc:{label:"À partir de quelle distance (en km) les deux taxis coûtent-ils le même prix ?",value:d},
reveal:"Éclair : "+M("f(x) = "+N(A0)+" + "+N(pA)+"x")+" ; Express : "+M("g(x) = "+N(B0)+" + "+N(pB)+"x")+". Égalité : "+M(N(A0-B0)+" = "+N(r6(pB-pA))+"x")+", donc "+M("x = "+N(d))+" km. En dessous, Express (prise en charge plus basse) gagne ; au-dessus, Éclair (km moins cher). Pour "+D+" km : Éclair "+chf(r6(A0+pA*D))+", Express "+chf(r6(B0+pB*D))+"."};
}});
add({key:"periode",fam:"enigme",uses:["ensembles"],outil:"les nombres rationnels : un développement décimal périodique est une fraction ; avec x = 0,abab…, 100x − x = ab.",
make(){
const ab=pk([18,27,36,45,54,63,72,12,15,21,24,42,51,57]),g=gcd(ab,99),den=99/ g,s=String(ab).padStart(2,"0");
return{titre:"Le nombre qui se répète",q:"En divisant deux entiers, tu obtiens "+M("0{,}"+s+s+s+s+"\\ldots")+" : les chiffres "+s+" se répètent sans fin.",
bet:{q:"Ce nombre est-il une fraction (un quotient de deux entiers) ?",choices:["Non : il a une infinité de décimales","Oui, c'est une fraction","Seulement si on l'arrondit"],good:1},
calc:{label:"Écris-le comme une fraction irréductible : quel est son dénominateur ?",value:den},
reveal:"Avec "+M("x = 0{,}"+s+s+"\\ldots")+" : "+M("100x = "+ab+"{,}"+s+s+"\\ldots")+". En soustrayant, les décimales s'annulent : "+M("99x = "+ab)+", donc "+M("x = \\frac{"+ab+"}{99} = \\frac{"+ab/ g+"}{"+den+"}")+". Tout nombre décimal périodique est rationnel. La même astuce montre que "+M("0{,}999\\ldots = 1")+" !"};
}});

add({key:"chiffres2",fam:"enigme",uses:["log"],outil:"le logarithme décimal : un entier N a ⌊log N⌋ + 1 chiffres, et log 2ⁿ = n × log 2 ≈ n × 0,30103.",
make(){
const[n,ctx]=pk([[64,"le nombre de clés possibles d'un code secret de 64 bits"],[128,"le nombre d'adresses IPv6 possibles sur Internet"],[256,"le nombre de clés d'un chiffrement AES-256"],[100,"le nombre de façons de répondre à un QCM de 100 questions vrai-faux"]]),L=n*Math.log10(2),dg=Math.floor(L)+1;
return{titre:"Combien de chiffres ?",q:M("2^{"+n+"}")+" : c'est "+ctx+". Aucune calculatrice ordinaire ne l'affiche en entier.",
bet:{q:"Écrit en entier, ce nombre a environ…",choices:[Math.round(n/ 10)+" chiffres",Math.round(n/ 3)+" chiffres",Math.round(n/ 2)+" chiffres"],good:1},
calc:{label:"Combien de chiffres a exactement "+M("2^{"+n+"}")+" ?",value:dg},
reveal:M("\\log 2^{"+n+"} = "+n+" \\cdot \\log 2 \\approx "+n+" \\cdot 0{,}30103 \\approx "+N(L,2))+". Donc "+M("10^{"+Math.floor(L)+"} \\leq 2^{"+n+"} < 10^{"+(Math.floor(L)+1)+"}")+" : "+dg+" chiffres. Chaque doublement ajoute environ 0,3 chiffre : 10 doublements ajoutent 3 chiffres ("+M("2^{10} = 1\\text{'}024")+")."};
}});
add({key:"gps",fam:"quotidien",uses:["cercle"],outil:"les équations de cercles : soustraire les équations de deux cercles fait disparaître x² et y², et il reste une équation du premier degré.",
make(){
let P,d,r2;for(let t=0;t<200;t++){P=pk([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5],[9,12],[12,9],[8,15],[15,8]]);d=R.int(5,30);const q=(d-P[0])**2+P[1]**2,s=Math.round(Math.sqrt(q));if(s*s===q&&d!==P[0]){r2=s;break;}}
if(!r2){P=[6,8];d=12;r2=10;}
const r1=Math.hypot(...P);
return{titre:"Se situer comme un GPS",q:"Deux antennes sont placées en A(0 ; 0) et B("+d+" ; 0) (en km). Ton téléphone mesure qu'il est à "+M(r1+"\\ \\text{km}")+" de A et à "+M(r2+"\\ \\text{km}")+" de B. Tu es au nord de la route AB (y > 0).",
bet:{q:"Avec deux distances seulement, sans « au nord », combien de positions seraient possibles ?",choices:["une seule","deux","une infinité"],good:1},
calc:{label:"Abscisse "+M("x")+" de ta position (en km)",value:P[0]},
reveal:"Cercles : "+M("x^2 + y^2 = "+r1*r1)+" et "+M("(x - "+d+")^2 + y^2 = "+r2*r2)+". En soustrayant : "+M(2*d+"x - "+d*d+" = "+(r1*r1-r2*r2))+", donc "+M("x = "+P[0])+", puis "+M("y^2 = "+(r1*r1-P[0]*P[0]))+" et "+M("y = "+P[1])+". Deux cercles se coupent en deux points : il faut une troisième information. Le GPS fait de même avec des sphères autour des satellites (et un satellite de plus pour corriger l'horloge du récepteur)."};
}});
add({key:"cafeine",fam:"quotidien",uses:["expo"],outil:"la décroissance exponentielle : avec une demi-vie de 5 h, la quantité restante vaut m₀ × (1/2)^(t/5).",
make(){
const[D,what]=pk([[80,"un expresso"],[80,"une canette de boisson énergisante (25 cL)"],[160,"deux expressos"],[90,"une grande tasse de café filtre"]]),H=pk([15,16,17]),t=22-H,m=D*0.5**(t/ 5);
return{titre:"Le café de l'après-midi",q:"À "+H+" h, un adulte boit "+what+", soit environ "+M(D+"\\ \\text{mg}")+" de caféine. Le corps en élimine la moitié en 5 heures environ (la demi-vie varie de 3 à 7 heures selon les personnes). Il se couche à 22 h.",
bet:{q:"Au coucher, il lui reste…",choices:["presque rien (moins de 10 %)","entre un tiers et la moitié","presque tout"],good:1},
calc:{label:"Quantité de caféine restante à 22 h (en mg, à l'unité)",value:Math.round(m),round:1},
reveal:M("t = "+t)+" h : "+M(D+" \\cdot \\left(\\frac{1}{2}\\right)^{"+t+"/5} \\approx "+D+" \\cdot "+N(0.5**(t/ 5),3)+" \\approx "+Math.round(m))+" mg, soit "+pc(100*0.5**(t/ 5),0)+" de la dose. Il faut environ 5 demi-vies (25 h) pour en éliminer 97 % : le café de 16 h est encore là à minuit."};
}});




const sig2=(v)=>{const p=10**(Math.floor(Math.log10(v))-1);return Math.round(v/ p)*p;};
add({key:"orage",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : distance = vitesse × durée, avec une conversion (m → km).",
make(){
const t=pk([4,5,6,7,8,9,10,12,15]),d=r6(0.34*t);
return{titre:"Compter après l'éclair",q:"Pendant un orage, tu vois un éclair, puis tu comptes "+t+" secondes avant d'entendre le tonnerre. La lumière arrive presque instantanément ; le son parcourt environ "+M("340\\ \\text{m/s}")+" dans l'air.",
bet:{q:"À quelle distance la foudre est-elle tombée, environ ?",choices:[T(t)+" km","environ "+T(Math.round(t/ 3))+" km",T(3*t)+" km"],good:1},
calc:{label:"Distance de la foudre (en km, au centième)",value:d,round:0.01},
reveal:"Distance = vitesse × durée : "+M("340 \\cdot "+t+" = "+N(340*t))+" m, soit "+T(d)+" km. À retenir : <b>3 secondes ≈ 1 km</b>. Si l'écart diminue d'un éclair à l'autre, l'orage se rapproche."};
}});
const loto=(key,sys,jeu,total,calcul)=>add({key,fam:"paradoxe",sys,uses:["decdiv"],outil:"la division et les ordres de grandeur : une chance sur "+N(total).replace(/\\text\{'\}/g,"'")+", c'est une grille gagnante parmi "+N(total).replace(/\\text\{'\}/g,"'")+" grilles possibles.",
make(){
const k=pk([1,2,3,5]),y=Math.round(total/(52*k)),p60=(100*60*52*k)/ total;
return{titre:"Le gros lot",q:jeu+" Il y a "+T(total)+" grilles possibles, et une seule gagne le gros lot. Une personne joue "+(k===1?"une grille":k+" grilles")+" par semaine, toute l'année.",
bet:{q:"En jouant toute sa vie, a-t-elle de bonnes chances de gagner le gros lot ?",choices:["Oui, si elle joue assez longtemps","Environ une chance sur deux","Presque aucune"],good:2},
calc:{label:"Combien d'années lui faudrait-il pour jouer autant de grilles qu'il y a de possibilités ? (à l'unité)",value:y,round:1},
reveal:"Grilles par an : "+M("52 \\cdot "+k+" = "+52*k)+". Années : "+M(N(total)+" \\div "+52*k+" \\approx "+N(y))+". Même en jouant 60 ans, sa probabilité de gagner reste d'environ "+pc(p60,2)+". "+calcul};
}});
loto("lotoch","CH","Au Swiss Loto, on coche 6 numéros sur 42 et un numéro chance sur 6.",31474716,"On compte : "+M("5\\text{'}245\\text{'}786")+" façons de choisir 6 numéros parmi 42, fois 6 numéros chance.");
loto("lotofr","FR","Au Loto, on coche 5 numéros sur 49 et un numéro chance sur 10.",19068840,"On compte : "+M("1\\text{'}906\\text{'}884")+" façons de choisir 5 numéros parmi 49, fois 10 numéros chance.");
add({key:"galette",fam:"enigme",uses:[],outil:"la recherche d'une régularité : la k-ième coupe ajoute k morceaux, et 1 + 2 + … + n = n(n + 1)/2.",
make(){
const n=R.int(4,9),v=(n*(n+1))/ 2+1;
return{titre:"Couper la galette",q:"Tu coupes une grande galette ronde avec des coupes bien droites, d'un bord à l'autre, sans déplacer les morceaux. Avec 1 coupe : 2 morceaux. Avec 2 coupes : 4 morceaux. Avec 3 coupes : au mieux 7 morceaux.",
bet:{q:"Quand on ajoute une coupe, le nombre de morceaux gagnés…",choices:["reste toujours 2","augmente à chaque coupe","diminue à chaque coupe"],good:1},
calc:{label:"Avec "+n+" coupes, combien de morceaux au plus ?",value:v},
reveal:"La 2e coupe ajoute 2 morceaux, la 3e en ajoute 3 : la k-ième coupe peut croiser les k − 1 coupes précédentes, elle traverse alors k morceaux et coupe chacun en deux. Total : "+M("1 + (1 + 2 + \\ldots + "+n+") = 1 + \\frac{"+n+" \\cdot "+(n+1)+"}{2} = "+v)+" morceaux (à condition que trois coupes ne passent jamais par un même point)."};
}});
add({key:"ombre",fam:"quotidien",uses:["thales"],outil:"les triangles semblables (Thalès) : les rayons du soleil sont parallèles, donc hauteur et ombre sont proportionnelles.",
make(){
const H=pk([1.5,1.6,1.7,1.8]),s1=pk([0.8,1.2,2,2.4,3]),k=pk([4,5,6,8,12]),s2=r6(s1*k),h=r6(H*k);
return{titre:"L'ombre de l'arbre",q:"Au soleil, tu mesures "+M(N(H)+"\\ \\text{m}")+" et ton ombre mesure "+M(N(s1)+"\\ \\text{m}")+". Au même moment, l'ombre d'un arbre mesure "+M(N(s2)+"\\ \\text{m}")+".",
bet:{q:"Peut-on trouver la hauteur de l'arbre sans y grimper ?",choices:["Non, il faut le mesurer","Oui, avec une proportion","Seulement à midi pile"],good:1},
calc:{label:"Hauteur de l'arbre (en m, au dixième)",value:h,round:0.1},
reveal:"Les rayons du soleil sont parallèles : toi et ton ombre, l'arbre et son ombre forment deux triangles semblables. L'ombre de l'arbre est "+M(N(s2)+" \\div "+N(s1)+" = "+k)+" fois plus longue, donc l'arbre est "+k+" fois plus haut : "+M(N(H)+" \\cdot "+k+" = "+N(h))+" m. Selon une légende rapportée par des auteurs grecs, Thalès aurait mesuré ainsi la hauteur d'une pyramide d'Égypte."};
}});
add({key:"sommeil",fam:"fermi",uses:["decmul"],outil:"les fractions et la multiplication : dormir 8 h sur 24, c'est un tiers du temps.",
make(){
const h=pk([7,8,9]),A=pk([75,80,85]),y=r6((A*h)/ 24);
return{titre:"Une vie à dormir",q:"Une personne dort en moyenne "+h+" heures par nuit et vit "+A+" ans.",
bet:{q:"Combien d'années de sa vie passe-t-elle à dormir ?",choices:["environ 5 ans","environ 15 ans","plus de 20 ans"],good:2},
calc:{label:"Années passées à dormir (au dixième)",value:y,round:0.1},
reveal:"Part de la journée passée à dormir : "+M("\\frac{"+h+"}{24}")+". Sur "+A+" ans : "+M(A+" \\cdot \\frac{"+h+"}{24} \\approx "+N(y,1))+" ans, entre un quart et un tiers de la vie. Ce n'est pas du temps perdu : pendant le sommeil, le cerveau consolide ce qu'on a appris dans la journée."};
}});
add({key:"orbite",fam:"fermi",uses:["disque"],outil:"le périmètre du cercle (2πr) et la vitesse (distance ÷ durée).",
make(){
const C=2*Math.PI*150e6,hrs=365.25*24,parS=R.rand()<0.5;
const v=parS?Math.round((C/(hrs*3600))*10)/ 10:Math.round(C/ hrs/ 100)*100;
return{titre:"Assis, mais très rapide",q:"La Terre tourne autour du Soleil sur une orbite presque circulaire d'un rayon d'environ 150 millions de km. Elle en fait le tour en une année, soit 365 jours et un quart.",
bet:{q:"Assis sur ta chaise, tu files avec la Terre autour du Soleil à environ…",choices:["100 km/h","10'000 km/h","100'000 km/h"],good:2},
calc:parS?{label:"Vitesse de la Terre autour du Soleil (en km par seconde, au dixième)",value:v,round:0.1}:{label:"Vitesse de la Terre autour du Soleil (en km/h, à la centaine)",value:v,round:100},
reveal:"Longueur de l'orbite : "+M("2\\pi \\cdot 150 \\approx 942")+" millions de km. Durée : "+M("365{,}25 \\cdot 24 = 8\\text{'}766")+" h. Vitesse : "+M("942\\text{'}000\\text{'}000 \\div 8\\text{'}766 \\approx 107\\text{'}500")+" km/h, soit environ 30 km chaque seconde. On ne sent rien : notre corps ne ressent que les changements de vitesse, et celle-ci varie très peu."};
}});
add({key:"pilebillets",fam:"fermi",uses:["decmul"],outil:"la division et les conversions de longueurs (mm → m), et les ordres de grandeur.",
make(){
let A,b,h;do{A=pk([1e6,1e7,1e9]);b=pk([20,50,100,200]);h=r6((A/ b)*0.0001);}while(h===1);
const nom=A===1e6?"un million":A===1e7?"dix millions":"un milliard";
return{titre:"La pile de billets",q:"Un billet de banque a une épaisseur d'environ "+M("0{,}1\\ \\text{mm}")+". On empile "+nom+" de CHF en billets de "+chf(b)+".",
bet:{q:"La pile est haute…",choices:["de moins de 3 m","de 3 m à 300 m","de plus de 300 m"],good:h<3?0:h<300?1:2},
calc:{label:"Hauteur de la pile (en m, au dixième)",value:h,round:0.1},
reveal:"Nombre de billets : "+M(N(A)+" \\div "+b+" = "+N(A/ b))+". Hauteur : "+M(N(A/ b)+" \\cdot 0{,}1 = "+N(r6((A/ b)*0.1)))+" mm, soit "+T(h)+" m. Un million et un milliard se ressemblent à l'oreille, mais un milliard, c'est mille fois plus : mille piles d'un million."};
}});
add({key:"echglisse",fam:"paradoxe",uses:["pyth"],outil:"le théorème de Pythagore : la hauteur atteinte vaut √(L² − d²), et elle ne varie pas au même rythme que la distance au mur.",
make(){
let L,a,d,h0,h1,drop;
for(let t=0;t<200;t++){L=pk([5,6,8,10,13]);a=r6(pk([0.3,0.4,0.5,0.6,0.7])*L);d=pk([0.5,1,1.5]);if(a+d>=0.95*L)continue;
h0=Math.sqrt(L*L-a*a);h1=Math.sqrt(L*L-(a+d)**2);drop=Math.round((h0-h1)*100)/ 100;if(Math.abs(drop-d)>=0.05&&drop!==1)break;}
return{titre:"L'échelle qui glisse",q:"Une échelle de "+M(N(L)+"\\ \\text{m}")+" est appuyée contre un mur vertical, son pied à "+M(N(a)+"\\ \\text{m}")+" du mur. On tire le pied de "+M(N(d)+"\\ \\text{m}")+" en l'éloignant du mur : le haut glisse le long du mur.",
bet:{q:"Le haut de l'échelle descend…",choices:["de "+T(d)+" m, autant que le pied","de moins de "+T(d)+" m","de plus de "+T(d)+" m"],good:drop<d?1:2},
calc:{label:"De combien le haut descend-il ? (en m, au centième)",value:drop,round:0.01},
reveal:"Avant : "+M("\\sqrt{"+N(L)+"^2 - "+N(a)+"^2} \\approx "+N(h0,3))+" m. Après : "+M("\\sqrt{"+N(L)+"^2 - "+N(r6(a+d))+"^2} \\approx "+N(h1,3))+" m. Le haut descend d'environ "+T(drop)+" m. Quand le pied est près du mur, le haut bouge à peine ; quand il est loin, le haut dégringole. L'échelle garde sa longueur, mais les deux côtés de l'angle droit ne changent pas au même rythme."};
}});
add({key:"croisement",fam:"enigme",uses:["vitesse"],outil:"les vitesses relatives : en sens inverse, les vitesses s'additionnent ; on convertit les km/h en m/s (÷ 3,6).",
make(){
let L,v1,v2,t;
for(let k=0;k<200;k++){L=pk([150,200,300,400]);v1=pk([80,100,120,160,200]);v2=pk([60,80,100,120]);t=Math.round(((2*L)/((v1+v2)/ 3.6))*10)/ 10;if(Math.min(Math.abs(t-5),Math.abs(t-15))>=1)break;}
return{titre:"Deux trains se croisent",q:"Deux trains de "+M(L+"\\ \\text{m}")+" de long se croisent sur deux voies parallèles : l'un roule à "+M(v1+"\\ \\text{km/h}")+", l'autre à "+M(v2+"\\ \\text{km/h}")+" en sens inverse.",
bet:{q:"Entre le moment où les avants se rencontrent et celui où les arrières se quittent, il s'écoule…",choices:["moins de 5 s","entre 5 et 15 s","plus de 15 s"],good:t<5?0:t<15?1:2},
calc:{label:"Durée du croisement (en s, au dixième)",value:t,round:0.1},
reveal:"En sens inverse, les vitesses s'additionnent : "+M(v1+" + "+v2+" = "+(v1+v2))+" km/h, soit "+M(N(v1+v2)+" \\div 3{,}6 \\approx "+N((v1+v2)/ 3.6,2))+" m/s. Pour se quitter, les deux trains doivent « glisser » l'un contre l'autre de toute leur longueur : "+M("2 \\cdot "+L+" = "+2*L)+" m. Durée : "+M(2*L+" \\div "+N((v1+v2)/ 3.6,2)+" \\approx "+N(t))+" s."};
}});
add({key:"rouevelo",fam:"fermi",uses:["disque"],outil:"le périmètre du cercle : à chaque tour, la roue avance de π × d.",
make(){
const D=pk([5,10,20,42.195]),d=pk([0.66,0.7,0.73]),n=(D*1000)/(Math.PI*d),v=Math.round(n/ 10)*10;
return{titre:"La roue du vélo",q:"La roue d'un vélo de route mesure environ "+M(N(d)+"\\ \\text{m}")+" de diamètre, pneu compris. Tu parcours "+(D===42.195?"la distance d'un marathon, "+M("42{,}195\\ \\text{km}"):M(D+"\\ \\text{km}"))+".",
bet:{q:"Combien de tours fait la roue avant ?",choices:["environ "+T(sig2(n/ 10)),"environ "+T(sig2(n)),"environ "+T(sig2(n*10))],good:1},
calc:{label:"Nombre de tours (à la dizaine près)",value:v,round:10},
reveal:"Un tour fait avancer le vélo du périmètre de la roue : "+M("\\pi \\cdot "+N(d)+" \\approx "+N(Math.PI*d,3))+" m. Nombre de tours : "+M(N(D*1000)+" \\div "+N(Math.PI*d,3)+" \\approx "+N(Math.round(n)))+"."};
}});
add({key:"piscine",fam:"fermi",uses:["vol"],outil:"le volume d'un pavé (L × l × h), la conversion 1 m³ = 1'000 L et la division.",
make(){
const q=pk([15,20,25,30]),V=50*25*2,j=Math.round(((V*1000)/ q/ 60/ 24)*10)/ 10;
return{titre:"Remplir la piscine au tuyau",q:"Un bassin olympique mesure 50 m sur 25 m, avec au moins 2 m de profondeur : on compte 2 m. Tu le remplis avec un tuyau d'arrosage qui débite "+M(q+"\\ \\text{L}")+" par minute, jour et nuit.",
bet:{q:"Combien de temps faut-il ?",choices:["environ un jour","environ une semaine","plusieurs semaines, voire des mois"],good:2},
calc:{label:"Durée du remplissage (en jours, au dixième)",value:j,round:0.1},
reveal:"Volume : "+M("50 \\cdot 25 \\cdot 2 = "+N(V))+" m³, soit "+M(N(V*1000))+" L. Minutes : "+M(N(V*1000)+" \\div "+q+" \\approx "+N(Math.round((V*1000)/ q)))+". Jours : on divise par 60 puis par 24, environ "+T(j)+" jours. Les piscines se remplissent avec de grosses conduites, bien plus rapides qu'un tuyau."};
}});



add({key:"marathon",fam:"quotidien",uses:["vitesse"],outil:"la vitesse et les conversions de durées : allure = durée ÷ distance, en minutes et secondes par km.",
make(){
const H=pk([3,3.5,4,4.5,5]),s=Math.round((H*3600)/ 42.195),m=Math.floor(s/ 60),r=s%60;
const ht=H%1?Math.floor(H)+" h 30":H+" h";
return{titre:"Courir un marathon",q:"Un marathon mesure "+M("42{,}195\\ \\text{km}")+". Une coureuse veut le finir en "+ht+", à vitesse constante.",
bet:{q:"Elle doit courir chaque kilomètre en environ…",choices:[Math.max(2,m-2)+" min",m+" min "+r+" s",m+2+" min"],good:1},
calc:{label:"Durée d'un kilomètre, en secondes (à l'unité)",value:s,round:1},
reveal:ht+" = "+M(N(H*3600))+" s. "+M(N(H*3600)+" \\div 42{,}195 \\approx "+s)+" s par km, soit "+m+" min "+r+" s. Les coureurs appellent cela l'« allure ». Le record du monde masculin se court à moins de 3 min par km."};
}});
add({key:"papiera4",fam:"enigme",uses:["rac"],outil:"les racines carrées et les rapports : dans le format A, longueur ÷ largeur = √2, et chaque format est la moitié du précédent.",
make(){
const[a,b]=pk([[0,4],[1,4],[2,5],[0,6],[3,6],[1,5]]),v=2**(b-a);
return{titre:"Le secret de la feuille A4",q:"Une feuille A"+a+" pliée en deux donne deux feuilles A"+(a+1)+", de même forme : le rapport longueur ÷ largeur ne change pas. La feuille A0 a une aire de 1 m².",
bet:{q:"Quel rapport longueur ÷ largeur permet ce miracle ?",choices:["2","√2 ≈ 1,414","1,5"],good:1},
calc:{label:"Combien de feuilles A"+b+" obtient-on en découpant une feuille A"+a+" ?",value:v},
reveal:"Chaque pliage coupe l'aire en deux : de A"+a+" à A"+b+", il y a "+(b-a)+" pliages, soit "+M("2^{"+(b-a)+"} = "+v)+" feuilles. Pour garder la même forme, il faut "+M("\\frac{L}{l} = \\frac{l}{L/2}")+", donc "+M("L^2 = 2l^2")+" et "+M("\\frac{L}{l} = \\sqrt{2}")+". C'est la norme ISO 216 : une feuille A4 mesure 21 cm sur 29,7 cm, et "+M("29{,}7 \\div 21 \\approx 1{,}414")+"."};
}});
add({key:"baignoire",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions de volumes (1 L = 100 cL).",
make(){
const B=pk([120,150,180]),g=pk([20,25,33]),v=Math.round((B*100)/ g);
return{titre:"La baignoire au verre",q:"Une baignoire pleine contient environ "+M(B+"\\ \\text{L}")+" d'eau. Tu la remplis avec un verre de "+M(g+"\\ \\text{cL}")+".",
bet:{q:"Combien de verres faut-il ?",choices:["environ 60","environ 600","environ 6'000"],good:1},
calc:{label:"Nombre de verres (à l'unité)",value:v,round:1},
reveal:M(B+"\\ \\text{L} = "+N(B*100)+"\\ \\text{cL}")+", et "+M(N(B*100)+" \\div "+g+" \\approx "+N(v))+" verres. Un bain consomme autant d'eau que ce que boit une personne en deux à trois mois."};
}});
add({key:"rampe",fam:"quotidien",uses:["pct"],outil:"la pente en % : dénivelé = pente × longueur horizontale, donc longueur = dénivelé ÷ pente.",
make(){
const h=pk([12,15,18,24,30]),p=pk([6,8]),L=Math.round(h/(p/ 100))/ 100;
return{titre:"Une rampe pour une marche",q:"Pour qu'une personne en fauteuil roulant puisse monter une marche de "+M(h+"\\ \\text{cm}")+", on construit une rampe dont la pente ne dépasse pas "+pc(p)+".",
bet:{q:"Quelle longueur horizontale faut-il au moins ?",choices:["moins de 1 m","de 1 m à 2 m","plus de 2 m"],good:L>2?2:1},
calc:{label:"Longueur horizontale minimale (en m, au centième)",value:L,round:0.01},
reveal:"Une pente de "+p+" % : on monte de "+p+" cm pour 100 cm à l'horizontale. "+M(h+" \\div "+N(p/ 100)+" = "+N(h/(p/ 100)))+" cm, soit environ "+T(L)+" m. Une seule marche demande déjà une longue rampe : c'est pourquoi les entrées sans marche comptent tant."};
}});
add({key:"monnaie",fam:"enigme",uses:[],outil:"la recherche systématique : avec deux valeurs a et b sans diviseur commun, le plus grand montant impossible vaut a × b − a − b.",
make(){
const[a,b]=pk([[3,5],[3,7],[4,5],[4,7],[5,7],[5,8],[3,8]]),F=a*b-a-b;
return{titre:"Le distributeur sans monnaie",q:"Un vieux distributeur n'accepte que des jetons de "+a+" et de "+b+" points, et ne rend jamais la monnaie : il faut payer le prix exact.",
bet:{q:"À partir d'un certain prix, peut-on toujours payer exactement ?",choices:["Non, il y aura toujours des trous","Oui, à partir d'un certain prix, tout est possible","Seulement les multiples de "+a],good:1},
calc:{label:"Quel est le plus grand prix (en points) impossible à payer exactement ?",value:F},
reveal:"En essayant : "+F+" est impossible, mais "+(F+1)+", "+(F+2)+", …, "+(F+a)+" sont tous possibles, et en ajoutant des jetons de "+a+", on atteint ensuite tous les prix. La formule "+M("a \\cdot b - a - b = "+a+" \\cdot "+b+" - "+a+" - "+b+" = "+F)+" a été trouvée au XIX<sup>e</sup> siècle par l'Anglais James Joseph Sylvester."};
}});
add({key:"freinage",fam:"paradoxe",uses:["puiss"],outil:"les carrés : la distance de freinage est proportionnelle au carré de la vitesse ; deux fois plus vite, quatre fois plus loin.",
make(){
const v=pk([60,70,80,90,110,120]),d=(v/ 10)**2;
return{titre:"Freiner deux fois plus vite ?",q:"Les auto-écoles donnent une règle simple : sur route sèche, la distance de freinage (en m) vaut environ le carré de la vitesse (en km/h) divisée par 10.",
bet:{q:"En roulant à 100 km/h au lieu de 50 km/h, la distance de freinage est…",choices:["deux fois plus longue","trois fois plus longue","quatre fois plus longue"],good:2},
calc:{label:"Distance de freinage à "+v+" km/h (en m)",value:d},
reveal:M("\\left(\\frac{"+v+"}{10}\\right)^2 = "+v/ 10+"^2 = "+d)+" m. À 50 km/h : "+M("5^2 = 25")+" m ; à 100 km/h : "+M("10^2 = 100")+" m, quatre fois plus. Et il faut encore ajouter la distance parcourue pendant le temps de réaction, avant même de toucher la pédale."};
}});
add({key:"chocolat",fam:"arnaque",uses:["pct"],outil:"les pourcentages et le prix au kilo : même prix pour moins de produit, c'est une hausse cachée, calculée sur la nouvelle masse.",
make(){
const[m0,m1]=pk([[100,90],[200,180],[250,200],[150,125],[500,450],[400,360]]),red=r6(100-(100*m1)/ m0),hausse=r6((100*m0)/ m1-100);
return{titre:"La tablette qui rétrécit",q:"Une tablette de chocolat passe de "+M(m0+"\\ \\text{g}")+" à "+M(m1+"\\ \\text{g}")+", au même prix. L'emballage, lui, n'a presque pas changé.",
bet:{q:"La masse baisse de "+pc(red,1)+". Le prix au kilo augmente…",choices:["de "+pc(red,1)+" aussi","de plus de "+pc(red,1),"de moins de "+pc(red,1)],good:1},
calc:{label:"Hausse du prix au kilo (en %, au dixième)",value:Math.round(hausse*10)/ 10,round:0.1},
reveal:"Pour un prix P, le prix au gramme passe de "+M("\\frac{P}{"+m0+"}")+" à "+M("\\frac{P}{"+m1+"}")+" : il est multiplié par "+M("\\frac{"+m0+"}{"+m1+"} \\approx "+N(m0/ m1,3))+", soit une hausse d'environ "+pc(hausse,1)+". On appelle cela la « réduflation » : la hausse se calcule sur la nouvelle masse, plus petite, donc elle dépasse la baisse."};
}});
add({key:"fahrenheit",fam:"quotidien",uses:["eq1"],outil:"les fonctions du premier degré : °F = 1,8 × °C + 32 ; une équation donne la température égale dans les deux échelles.",
make(){
const C=pk([20,25,30,37,-10,15]),F=r6(1.8*C+32);
return{titre:"Celsius ou Fahrenheit ?",q:"Aux États-Unis, la météo annonce les températures en degrés Fahrenheit : "+M("°F = 1{,}8 \\cdot °C + 32")+". Ici, il fait "+M(C+"\\ °C")+".",
bet:{q:"Existe-t-il une température qui s'écrit avec le même nombre dans les deux échelles ?",choices:["Non, jamais","Oui, une seule","Oui, toutes les températures négatives"],good:1},
calc:{label:"Combien de degrés Fahrenheit font "+C+" °C ?",value:F},
reveal:M("1{,}8 \\cdot "+(C<0?"("+C+")":C)+" + 32 = "+N(F))+" °F. Et le même nombre dans les deux échelles : "+M("x = 1{,}8x + 32")+" donne "+M("-0{,}8x = 32")+", donc "+M("x = -40")+" : −40 °C = −40 °F."};
}});



add({key:"eaudouce",fam:"fermi",uses:["pct"],outil:"les pourcentages et les conversions (1 L = 1'000 mL) : 2,5 % d'un volume, puis une comparaison avec des objets connus.",
make(){
const B=pk([1,1.5,2]),v=r6(B*1000*0.025);
return{titre:"Toute l'eau de la Terre dans une bouteille",q:"Imagine que toute l'eau de la Terre (océans, glaces, lacs, rivières, nappes souterraines) tienne dans une bouteille de "+M(N(B)+"\\ \\text{L}")+". Environ "+pc(2.5,1)+" de l'eau de la Terre est de l'eau douce ; le reste est salé.",
bet:{q:"Dans la bouteille, l'eau douce occuperait environ…",choices:["un demi-litre","deux ou trois cuillères à soupe","une seule goutte"],good:1},
calc:{label:"Volume d'eau douce dans la bouteille (en mL)",value:v,round:0.1},
reveal:M(N(B*1000)+"\\ \\text{mL} \\cdot 0{,}025 = "+N(v))+" mL, soit deux ou trois cuillères à soupe (15 mL chacune). Et l'essentiel de cette eau douce est gelé dans les glaciers ou caché sous terre : l'eau des lacs et des rivières n'en est qu'une toute petite partie."};
}});
add({key:"fourmis",fam:"fermi",uses:["sci"],outil:"la notation scientifique : diviser des puissances de 10, c'est soustraire les exposants.",
make(){
const H=pk([8,8.2]),v=Math.round((2e16/(H*1e9))/ 1e5)/ 10;
return{titre:"Combien de fourmis pour toi ?",q:"En 2022, des chercheurs ont estimé le nombre de fourmis sur Terre à environ "+M("2 \\cdot 10^{16}")+". Il y a environ "+M(N(H)+" \\cdot 10^{9}")+" êtres humains.",
bet:{q:"Combien de fourmis par être humain, environ ?",choices:["environ 2'500","environ 2,5 millions","environ 2,5 milliards"],good:1},
calc:{label:"Fourmis par être humain, en millions (au dixième)",value:v,round:0.1},
reveal:M("\\frac{2 \\cdot 10^{16}}{"+N(H)+" \\cdot 10^{9}} = \\frac{2}{"+N(H)+"} \\cdot 10^{7} \\approx "+N(v)+" \\cdot 10^{6}")+" : environ "+T(v)+" millions de fourmis pour chacun de nous. Leur masse totale dépasserait celle de tous les oiseaux et mammifères sauvages réunis."};
}});
add({key:"rebond",fam:"paradoxe",uses:["suitegeom"],outil:"les suites géométriques : la somme 1 + r + r² + … vaut 1/(1 − r) quand 0 < r < 1 ; une infinité de rebonds, une distance finie.",
make(){
const h=pk([1,2,3,5]),[r,num,den]=pk([[0.5,1,2],[0.6,3,5],[0.75,3,4]]),D=r6((h*(1+r))/(1-r));
return{titre:"La balle qui rebondit sans fin",q:"On lâche une balle d'une hauteur de "+M(h+"\\ \\text{m}")+". À chaque rebond, elle remonte aux "+M("\\frac{"+num+"}{"+den+"}")+" de la hauteur précédente. En théorie, elle rebondit une infinité de fois.",
bet:{q:"La distance totale parcourue (montées et descentes) est…",choices:["infinie, puisqu'il y a une infinité de rebonds","finie","impossible à savoir"],good:1},
calc:{label:"Distance totale parcourue (en m)",value:D},
reveal:"Descente : "+M(h)+" m. Puis chaque rebond fait une montée et une descente : "+M("2 \\cdot ("+N(h*r)+" + "+N(h*r*r)+" + \\ldots) = 2 \\cdot \\frac{"+N(h*r)+"}{1 - "+N(r)+"} = "+N(r6((2*h*r)/(1-r))))+" m. Total : "+T(D)+" m. Une somme d'une infinité de nombres de plus en plus petits peut avoir une valeur finie : c'est ce qui répond au paradoxe d'Achille et de la tortue."};
}});
add({key:"codebarre",fam:"quotidien",uses:["arith"],outil:"le calcul modulo 10 : une somme pondérée (poids 1 et 3) et le complément à la dizaine supérieure.",
make(){
let d,s,c;do{d=[...Array(12)].map(()=>R.int(0,9));s=d.reduce((a,x,i)=>a+x*(i%2?3:1),0);c=(10-(s%10))%10;}while(c<2);
return{titre:"Le dernier chiffre du code-barres",q:"Un code-barres de 13 chiffres commence par "+M(d.join("\\,"))+". Le 13e chiffre est un chiffre de contrôle : on additionne les 12 premiers chiffres en multipliant ceux des rangs pairs (2e, 4e…) par 3, et le chiffre de contrôle complète cette somme jusqu'à la dizaine supérieure.",
bet:{q:"À quoi sert ce dernier chiffre ?",choices:["à identifier le magasin","à détecter une erreur de lecture","à indiquer le prix"],good:1},
calc:{label:"Quel est le chiffre de contrôle ?",value:c},
reveal:"Somme pondérée : "+M(d.map((x,i)=>(i%2?"3 \\cdot "+x:x)).join(" + ")+" = "+s)+". La dizaine supérieure est "+(s+c)+", donc le chiffre de contrôle est "+M(c)+". Si la caisse lit mal un chiffre, la somme ne tombe plus juste : le lecteur bipe une erreur au lieu d'afficher un mauvais article."};
}});
add({key:"aiguilles",fam:"enigme",uses:["angles"],outil:"les angles : la grande aiguille tourne de 6° par minute, la petite de 0,5° par minute (30° par heure).",
make(){
let h,m,a;do{h=R.int(1,11);m=pk([10,15,20,30,40,45,50]);a=Math.abs(30*h-5.5*m);a=Math.min(a,360-a);}while(a<5);
return{titre:"L'angle des aiguilles",q:"Il est "+h+" h "+m+" à une horloge à aiguilles.",
bet:{q:"À 3 h 15, les deux aiguilles sont-elles exactement l'une sur l'autre ?",choices:["oui, exactement","non : la petite a déjà avancé de 7,5°","non : la petite a reculé"],good:1},
calc:{label:"Angle (le plus petit) entre les deux aiguilles à "+h+" h "+m+", en degrés",value:a},
reveal:"Grande aiguille : "+M(m+" \\cdot 6° = "+6*m+"°")+" depuis le 12. Petite aiguille : "+M(h+" \\cdot 30° + "+m+" \\cdot 0{,}5° = "+N(30*h+0.5*m)+"°")+". Écart : "+M(N(Math.abs(30*h-5.5*m))+"°")+(Math.abs(30*h-5.5*m)>180?", soit "+M(N(a)+"°")+" par l'autre côté":"")+". La petite aiguille avance pendant que les minutes passent : à 3 h 15, elle n'est plus pile sur le 3."};
}});
add({key:"dixmillepas",fam:"quotidien",uses:["decmul"],outil:"la multiplication et les conversions de longueurs (m → km).",
make(){
const n=pk([6000,8000,10000,12000]),p=pk([0.6,0.65,0.7,0.75]),v=Math.round((n*p)/ 100)/ 10;
return{titre:"Les 10'000 pas",q:"On conseille souvent de marcher 10'000 pas par jour. Ce chiffre rond vient d'un podomètre japonais vendu en 1965 sous le nom de « compteur de 10'000 pas ». Aujourd'hui, ta montre en compte "+T(n)+", avec des pas d'environ "+M(N(p)+"\\ \\text{m}")+".",
bet:{q:"Quelle distance as-tu parcourue, environ ?",choices:["moins de 2 km","entre 3 et 10 km","plus de 15 km"],good:1},
calc:{label:"Distance parcourue (en km, au dixième)",value:v,round:0.1},
reveal:M(N(n)+" \\cdot "+N(p)+" = "+N(n*p))+" m, soit environ "+T(v)+" km. Des études récentes montrent que les bienfaits de la marche commencent bien avant 10'000 pas : le chiffre rond était surtout un nom commercial."};
}});


add({key:"pluieweekend",fam:"paradoxe",uses:["proba"],outil:"les probabilités : « au moins un » se calcule par l'événement contraire, 1 − P(aucun) ; on n'additionne pas les pourcentages.",
make(){
const p=pk([40,50,60,70]),v=r6(100-(100-p)**2/ 100);
return{titre:"Pluie samedi ou dimanche ?",q:"La météo annonce "+pc(p)+" de risque de pluie samedi, et "+pc(p)+" dimanche. On suppose que la pluie d'un jour ne dépend pas de celle de l'autre.",
bet:{q:"Le risque qu'il pleuve au moins un des deux jours est…",choices:[pc(2*p),pc(p),"entre "+pc(p)+" et "+pc(100)],good:2},
calc:{label:"Probabilité qu'il pleuve au moins un jour (en %)",value:v},
reveal:"Pas de pluie samedi : "+pc(100-p)+", et pas de pluie dimanche non plus : "+M(N((100-p)/ 100)+" \\cdot "+N((100-p)/ 100)+" = "+N(r6(((100-p)/ 100)**2)))+". Au moins un jour de pluie : "+M("1 - "+N(r6(((100-p)/ 100)**2))+" = "+N(v/ 100))+", soit "+pc(v)+". Additionner donnerait "+pc(2*p)+(2*p>100?", plus que 100 % : impossible":"")+"."};
}});
add({key:"sautlune",fam:"quotidien",uses:["prop"],outil:"la proportionnalité inverse : une pesanteur 6 fois plus faible permet de sauter environ 6 fois plus haut.",
make(){
const h=pk([30,40,45,50,60]),v=6*h;
return{titre:"Sauter sur la Lune",q:"Sur la Lune, la pesanteur est environ 6 fois plus faible que sur la Terre. Sur la Terre, tu sautes à "+M(h+"\\ \\text{cm}")+" de hauteur (sans combinaison spatiale !).",
bet:{q:"Sur la Lune, ta masse (en kg)…",choices:["est divisée par 6","ne change pas","augmente"],good:1},
calc:{label:"Hauteur de ton saut sur la Lune, environ (en cm)",value:v},
reveal:"Avec le même élan, on monte environ 6 fois plus haut : "+M("6 \\cdot "+h+" = "+v)+" cm. Ta masse (la quantité de matière) ne change pas ; c'est ton poids, la force qui t'attire vers le sol, qui est divisé par 6. Les astronautes d'Apollo, avec leurs lourdes combinaisons, sautaient beaucoup moins haut."};
}});
add({key:"batons",fam:"enigme",uses:[],outil:"l'inégalité triangulaire : chaque côté d'un triangle est plus petit que la somme des deux autres, et plus grand que leur différence.",
make(){
let a,b;do{a=R.int(4,12);b=R.int(4,12);}while(a===b);
const lo=Math.abs(a-b)+1,hi=a+b-1,v=hi-lo+1;
return{titre:"Le triangle impossible",q:"Tu as deux bâtons de "+M(a+"\\ \\text{cm}")+" et "+M(b+"\\ \\text{cm}")+". Tu cherches un troisième bâton, de longueur entière en cm, pour former un triangle.",
bet:{q:"Peut-on former un triangle avec des bâtons de 3 cm, 4 cm et 9 cm ?",choices:["oui, toujours","non","oui, mais aplati"],good:1},
calc:{label:"Combien de longueurs entières possibles pour le troisième bâton ?",value:v},
reveal:"Le troisième côté doit être plus long que "+M(Math.abs(a-b))+" cm (sinon les deux petits ne se rejoignent pas) et plus court que "+M(a+b)+" cm. Longueurs entières possibles : de "+lo+" à "+hi+", soit "+v+". Avec 3, 4 et 9 cm : "+M("3 + 4 < 9")+", impossible."};
}});
add({key:"pixels",fam:"fermi",uses:["decmul"],outil:"la multiplication et l'aire d'un rectangle : doubler la largeur et la hauteur multiplie le nombre de pixels par 4.",
make(){
const[nom,w,h]=pk([["Full HD",1920,1080],["4K",3840,2160],["HD",1280,720],["QHD",2560,1440]]),v=Math.round((w*h)/ 1e4)/ 100;
return{titre:"Combien de pixels ?",q:"Un écran "+nom+" affiche "+T(w)+" pixels en largeur et "+T(h)+" en hauteur.",
bet:{q:"Un écran 4K (3'840 × 2'160) a combien de fois plus de pixels qu'un écran Full HD (1'920 × 1'080) ?",choices:["2 fois plus","4 fois plus","8 fois plus"],good:1},
calc:{label:"Nombre de pixels de l'écran "+nom+", en millions (au centième)",value:v,round:0.01},
reveal:M(N(w)+" \\cdot "+N(h)+" = "+N(w*h))+" pixels, soit environ "+T(v)+" millions. La 4K double la largeur ET la hauteur du Full HD : "+M("2 \\cdot 2 = 4")+" fois plus de pixels."};
}});
add({key:"robinet",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de durées et de volumes (1 L = 1'000 mL, 1 jour = 86'400 s).",
make(){
const k=pk([1,2,3]),v=Math.round(((86400*k*0.05)/ 1000)*365);
return{titre:"Le robinet qui goutte",q:"Un robinet mal fermé laisse tomber "+(k===1?"une goutte":k+" gouttes")+" par seconde. Une goutte, c'est environ "+M("0{,}05\\ \\text{mL}")+".",
bet:{q:"En un an, ce robinet perd environ…",choices:["un seau d'eau","une baignoire","plusieurs baignoires"],good:2},
calc:{label:"Eau perdue en un an (en L, à l'unité)",value:v,round:1},
reveal:"Par jour : "+M(N(86400*k)+" \\cdot 0{,}05 = "+N(86400*k*0.05))+" mL, soit "+M(N((86400*k*0.05)/ 1000))+" L. Par an : "+M(N((86400*k*0.05)/ 1000)+" \\cdot 365 \\approx "+N(v))+" L, "+(v>300?"plusieurs":"une ou deux")+" baignoires (environ 150 L chacune). Une goutte, ce n'est rien ; des millions de gouttes, c'est beaucoup."};
}});



add({key:"horizon",fam:"paradoxe",uses:["pyth"],outil:"le théorème de Pythagore : la ligne de vue touche la Terre à angle droit, d'où d² + R² = (R + h)².",
make(){
const h=pk([2,10,50,100,300]),v=Math.round(Math.sqrt(2*6371000*h)/ 100)/ 10;
return{titre:"Jusqu'où voit-on ?",q:"Tes yeux sont à "+M(N(h)+"\\ \\text{m}")+" au-dessus de la mer calme. Le rayon de la Terre vaut environ "+M("6\\text{'}371\\ \\text{km}")+".",
bet:{q:"Depuis une hauteur 4 fois plus grande, on voit l'horizon…",choices:["4 fois plus loin","2 fois plus loin","16 fois plus loin"],good:1},
calc:{label:"Distance jusqu'à l'horizon (en km, au dixième)",value:v,round:0.1},
reveal:"Le regard frôle la Terre à angle droit : "+M("d^2 + R^2 = (R + h)^2")+", donc "+M("d^2 = 2Rh + h^2 \\approx 2Rh")+". Avec R et h en mètres : "+M("d \\approx \\sqrt{2 \\cdot 6\\text{'}371\\text{'}000 \\cdot "+h+"}")+" m, soit environ "+T(v)+" km. La distance suit la racine de la hauteur : 4 fois plus haut, 2 fois plus loin."};
}});
add({key:"miles",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : convertir une unité, c'est multiplier par un coefficient fixe (1 mile ≈ 1,609 km).",
make(){
const m=pk([3,5,10,13.1,26.2]),v=Math.round(m*16.09)/ 10;
const nom=m===26.2?" (la distance d'un marathon)":m===13.1?" (un semi-marathon)":"";
return{titre:"Une course en miles",q:"Une course américaine fait "+M(N(m)+"\\ \\text{miles}")+nom+". Un mile vaut environ "+M("1{,}609\\ \\text{km}")+".",
bet:{q:"Une vitesse limite de 60 miles à l'heure, c'est…",choices:["moins de 60 km/h","à peu près 100 km/h","plus de 150 km/h"],good:1},
calc:{label:"Longueur de la course (en km, au dixième)",value:v,round:0.1},
reveal:M(N(m)+" \\cdot 1{,}609 \\approx "+N(v))+" km. Et "+M("60 \\cdot 1{,}609 \\approx 96{,}5")+" : 60 miles à l'heure, c'est presque 100 km/h. Astuce rapide : multiplier par 1,6, ou ajouter 60 % du nombre de miles."};
}});
add({key:"rotation",fam:"fermi",uses:["vitesse"],outil:"la vitesse : distance divisée par durée ; ici la circonférence de la planète divisée par la durée d'un tour.",
make(){
const[nom,c,d]=pk([["la Terre",40075,24],["Mars",21344,24.6],["Jupiter",439264,9.9]]),v=Math.round(c/ d);
return{titre:"Assis, mais très rapide",q:(nom==="Jupiter"?"Jupiter n'a pas de sol : ce sont ses nuages qui tournent. Un nuage de l'équateur de Jupiter":"Un point de l'équateur de "+nom)+" fait un tour complet en "+M(N(d)+"\\ \\text{h}")+". La circonférence à l'équateur vaut environ "+M(N(c)+"\\ \\text{km}")+".",
bet:{q:"Assis à l'équateur sur la Terre, tu tournes avec elle à environ…",choices:["40 km/h","1'670 km/h","300'000 km/h"],good:1},
calc:{label:"Vitesse de ce point (en km/h, à l'unité)",value:v,round:1},
reveal:M("v = \\dfrac{"+N(c)+"}{"+N(d)+"} \\approx "+N(v))+" km/h. On ne le sent pas : on ne perçoit pas une vitesse constante, seulement les changements de vitesse. Plus près des pôles, le cercle est plus petit, donc on tourne moins vite."};
}});
add({key:"bissextile",fam:"enigme",uses:[],outil:"la divisibilité : une année est bissextile si elle est divisible par 4, sauf les fins de siècle non divisibles par 400.",
make(){
const a=pk([1890,1901,1950,1980,2001]),b=pk([2100,2120,2200]);
const bis=(y)=>(y%4===0&&y%100!==0)||y%400===0;
let v=0;for(let y=a;y<=b;y++)if(bis(y))v++;
return{titre:"Les années à 366 jours",q:"Depuis 1582, une année est bissextile si elle est divisible par 4, sauf les années de fin de siècle (1900, 2100…) qui ne le sont que si elles sont divisibles par 400.",
bet:{q:"L'an 2000 était-il bissextile ?",choices:["oui","non, c'est une fin de siècle","on ne sait pas"],good:0},
calc:{label:"Nombre d'années bissextiles de "+a+" à "+b+" (inclus)",value:v},
reveal:"On compte les multiples de 4 entre "+a+" et "+b+", puis on retire les fins de siècle non divisibles par 400 (1900, 2100, 2200 selon l'intervalle). Résultat : "+v+". 2000 est divisible par 400 : elle était bissextile. La règle colle l'année du calendrier à celle du Soleil (environ 365,2425 jours)."};
}});
add({key:"livres",fam:"enigme",uses:[],outil:"le dénombrement : n objets se rangent de n × (n − 1) × … × 2 × 1 façons (on note n!, « factorielle n »).",
make(){
const n=pk([4,5,6,7]);let v=1;for(let i=2;i<=n;i++)v*=i;
const prod=Array.from({length:n},(_,i)=>n-i).join(" \\cdot ");
return{titre:"Ranger ses livres",q:"Tu as "+n+" livres différents à aligner sur une étagère.",
bet:{q:"Et avec 10 livres, combien d'ordres différents ?",choices:["environ 100","environ 1'000","plus de 3 millions"],good:2},
calc:{label:"Nombre d'ordres possibles pour "+n+" livres",value:v},
reveal:"Premier livre : "+n+" choix ; deuxième : "+(n-1)+" ; et ainsi de suite. "+M(prod+" = "+N(v))+". Avec 10 livres : "+M("10! = 3\\text{'}628\\text{'}800")+". À un rangement par minute, il faudrait presque 7 ans pour tous les essayer."};
}});
add({key:"change",fam:"arnaque",sys:"CH",uses:["decdiv"],outil:"la division et la multiplication : l'écart entre le cours d'achat et le cours de vente est le bénéfice du bureau de change.",
make(){
const s=pk([100,200,300,500]),[ach,ven]=pk([[1.02,0.92],[1.0,0.9],[0.98,0.9]]);
const e=Math.round((s/ ach)*100)/ 100,v=Math.round(e*ven*100)/ 100;
return{titre:"L'aller-retour au bureau de change",q:"Avant un voyage, tu changes "+chf(s)+" en euros : le bureau te vend "+"1 €"+" pour "+chf(ach)+". Tu ne pars pas finalement, et tu revends tes euros : il te rachète "+"1 €"+" pour "+chf(ven)+".",
bet:{q:"Après cet aller-retour, tu as perdu environ…",choices:["rien","1 %","10 % ou presque"],good:2},
calc:{label:"Francs récupérés (au centime)",value:v,round:0.01},
reveal:"Aller : "+M(N(s)+" \\div "+N(ach)+" \\approx "+N(e))+" €. Retour : "+M(N(e)+" \\cdot "+N(ven)+" \\approx "+N(v))+" CHF. Perte : "+chf(r6(s-v))+", sans avoir rien acheté. Comparer les cours avant de changer, et ne changer que ce qu'on dépensera."};
}});
add({key:"pin",fam:"quotidien",uses:["proba"],outil:"le dénombrement et les probabilités : avec 3 essais sur N codes équiprobables, la chance de deviner vaut 3 / N.",
make(){
const n=pk([4,5,6]),codes=10**n,v=r6((3/ codes)*100);
return{titre:"Deviner un code",q:"Un téléphone se bloque après 3 essais faux. Son code a "+n+" chiffres (de 0 à 9, répétitions permises).",
bet:{q:"Un code à 6 chiffres est combien de fois plus sûr qu'un code à 4 chiffres ?",choices:["1,5 fois","2 fois","100 fois"],good:2},
calc:{label:"Probabilité de deviner en 3 essais au hasard (en %)",value:v},
reveal:"Codes possibles : "+M("10^{"+n+"} = "+N(codes))+". Trois essais au hasard : "+M("\\dfrac{3}{"+N(codes)+"}")+", soit "+pc(v)+". Deux chiffres de plus multiplient le nombre de codes par 100. Mais un code « 1234 » ou une date de naissance se devine bien plus vite : le hasard ne protège que si on l'utilise."};
}});







add({key:"reduflation",fam:"arnaque",uses:["pct"],outil:"les pourcentages et le prix au kilo : quand la quantité baisse à prix égal, le prix au kilo monte de plus que la quantité perdue.",
make(){
const[obj,m0,m1]=pk([["paquet de biscuits",250,200],["paquet de café",500,450],["lot de yaourts",600,500],["sachet de chips",175,150],["paquet de céréales",750,600]]);
const P=pk([2.5,3.2,3.9,4.5,5.8]),perte=Math.round((1000*(m0-m1))/ m0)/ 10,v=Math.round(1000*(m0/ m1-1))/ 10;
return{titre:"Le paquet qui rétrécit",q:"Un "+obj+" coûte toujours "+chf(P)+", mais il contient maintenant "+M(N(m1)+"\\ \\text{g}")+" au lieu de "+M(N(m0)+"\\ \\text{g}")+". Le fabricant : « Nos prix n'ont pas bougé ! »",
bet:{q:"La quantité baisse de "+N(perte).replace("{,}",",")+" %. Le prix au kilo augmente…",choices:["de moins de "+N(perte).replace("{,}",",")+" %","d'exactement "+N(perte).replace("{,}",",")+" %","de plus de "+N(perte).replace("{,}",",")+" %"],good:2},
calc:{label:"Hausse du prix au kilo (en %, au dixième)",value:v,round:0.1},
reveal:"Prix au kilo avant : "+M(N(P)+" \\div "+N(m0/ 1000)+" \\approx "+N(P/(m0/ 1000),2))+" ; après : "+M(N(P)+" \\div "+N(m1/ 1000)+" \\approx "+N(P/(m1/ 1000),2))+". Rapport : "+M("\\frac{"+m0+"}{"+m1+"} \\approx "+N(m0/ m1,3))+", soit "+pc(v)+" de plus. On appelle cela la « réduflation » : regarder le prix au kilo, toujours affiché en magasin."};
}});
add({key:"inverse",fam:"arnaque",uses:["pct"],outil:"les pourcentages : « p % de plus » et « p % de moins » ne se calculent pas sur la même base.",
make(){
const p=pk([20,25,50,60,100]),B=pk([8,10,12,20]),A=(B*(100+p))/ 100,v=Math.round((1000*p)/(100+p))/ 10;
const obj=pk([["téléphone","d'autonomie","h"],["trottinette","d'autonomie","km"],["casque sans fil","d'autonomie","h"]]);
return{titre:"Plus pour l'un, moins pour l'autre",q:"Le "+obj[0]+" A a "+pc(p)+" "+obj[1]+" de plus que le B : "+M(N(A)+"\\ \\text{"+obj[2]+"}")+" contre "+M(N(B)+"\\ \\text{"+obj[2]+"}")+". Le vendeur : « Donc le B a "+p+" % de moins que le A. »",
bet:{q:"Le vendeur a-t-il raison ?",choices:["Oui, c'est symétrique","Non : le B a moins de "+p+" % de moins","Non : le B a plus de "+p+" % de moins"],good:1},
calc:{label:"De combien de % le B est-il en dessous du A ? (au dixième)",value:v,round:0.1},
reveal:"L'écart vaut "+M(N(A)+" - "+N(B)+" = "+N(A-B))+". Par rapport au B (la base du « de plus ») : "+M(N(A-B)+" \\div "+N(B))+" = "+pc(p)+". Par rapport au A (la base du « de moins ») : "+M(N(A-B)+" \\div "+N(A)+" \\approx "+N((A-B)/ A,3))+", soit "+pc(v)+". Même écart, bases différentes."};
}});
add({key:"moisofferts",fam:"arnaque",uses:["pct"],outil:"les pourcentages : la réduction se calcule sur le total de l'année (12 mois), pas sur 10.",
make(){
const k=pk([1,2,3]),dit=10*k,v=Math.round((1000*k)/ 12)/ 10,m=pk([9.9,12.9,15,19.9]);
return{titre:"Des mois offerts",q:"Un abonnement coûte "+chf(m)+" par mois. La publicité : « Abonnement annuel : "+(k===1?"1 mois offert":k+" mois offerts")+", soit "+dit+" % de réduction ! »",
bet:{q:"Cette publicité dit-elle vrai ?",choices:["Oui, c'est bien "+dit+" %","Arnaque : la réduction est plus petite","Arnaque : la réduction est plus grande"],good:1},
calc:{label:"Réduction réelle (en %, au dixième)",value:v,round:0.1},
reveal:"On paie "+(12-k)+" mois sur 12 : on économise "+M("\\frac{"+k+"}{12} \\approx "+N(k/ 12,3))+" du prix, soit "+pc(v)+", pas "+dit+" %. Concrètement : "+M(N(k)+" \\cdot "+N(m))+" = "+chf(r6(k*m))+" économisés sur "+chf(r6(12*m))+"."};
}});
add({key:"risque",fam:"arnaque",uses:["pct","proba"],outil:"les probabilités : un risque « doublé » peut rester minuscule ; on compare toujours les nombres de cas (risque absolu).",
make(){
const a=pk([2,3,5,8]),n=pk([20000,50000,100000]),v=(n*a)/ 10000;
return{titre:"Risque doublé !",q:"Un article titre : « Ce médicament DOUBLE le risque d'un effet secondaire ! » L'étude dit : cet effet touche "+a+" personnes sur "+M("10\\text{'}000")+" sans le médicament, et "+2*a+" sur "+M("10\\text{'}000")+" avec.",
bet:{q:"« Risque doublé » veut dire ici…",choices:["qu'une personne sur deux sera touchée","que le risque passe de "+N(a/ 100).replace("{,}",",")+" % à "+N(a/ 50).replace("{,}",",")+" %","que le médicament est dangereux pour tout le monde"],good:1},
calc:{label:"Si "+T(n)+" personnes prennent le médicament, combien de cas en plus qu'avant ?",value:v},
reveal:"Avant : "+M(N(n)+" \\cdot \\frac{"+a+"}{10\\text{'}000} = "+N(v))+" cas ; après : "+M(N(2*v))+" cas. Il y a "+M(N(v))+" cas de plus sur "+T(n)+" personnes. Le risque relatif double (+100 %), mais le risque absolu passe de "+N(a/ 100).replace("{,}",",")+" % à "+N(a/ 50).replace("{,}",",")+" % : il faut les deux chiffres pour juger."};
}});
add({key:"testeurs",fam:"arnaque",uses:["pct"],outil:"les pourcentages : un pourcentage calculé sur très peu de personnes change beaucoup dès qu'une seule personne change d'avis.",
make(){
const[n,p]=pk([[5,80],[5,60],[10,70],[10,90],[20,85],[25,92]]),v=(n*p)/ 100,s=Math.round(1000/ n)/ 10;
return{titre:"Recommandé par "+p+" % des testeurs",q:"Sur la boîte : « "+p+" % des testeurs recommandent ce produit ! » En tout petit : « étude menée auprès de "+n+" personnes ».",
bet:{q:"Ce chiffre prouve-t-il que le produit est bon ?",choices:["Oui, "+p+" %, c'est beaucoup","Non : avec si peu de testeurs, le hasard pèse lourd","Non : "+p+" %, c'est trop peu"],good:1},
calc:{label:"Combien de testeurs recommandent le produit ?",value:v},
reveal:M(N(n)+" \\cdot "+N(p/ 100)+" = "+N(v))+" personnes. Si une seule personne avait changé d'avis, le pourcentage aurait bougé de "+M("100 \\div "+n+" = "+N(s))+" points. Un sondage sérieux interroge en général plus de "+M("1\\text{'}000")+" personnes, choisies au hasard."};
}});
add({key:"tapis",fam:"arnaque",uses:["simil"],outil:"l'agrandissement : quand les longueurs sont multipliées par 2, l'aire est multipliée par 4.",
make(){
const[a,b]=pk([[1,1.5],[1.2,1.8],[0.8,1.2],[1.4,2]]),P=pk([60,80,90,120]),v=Math.round((3*P*100)/(4*a*b))/ 100;
return{titre:"Deux fois plus grand, trois fois plus cher",q:"Un tapis de "+M(N(a)+"\\ \\text{m} \\times "+N(b)+"\\ \\text{m}")+" coûte "+chf(P)+". Le modèle « deux fois plus grand », de "+M(N(2*a)+"\\ \\text{m} \\times "+N(2*b)+"\\ \\text{m}")+", coûte "+chf(3*P)+". Un client râle : « 3 fois plus cher pour 2 fois plus grand, c'est du vol ! »",
bet:{q:"Le grand tapis est-il trop cher ?",choices:["Oui : il coûte 3 fois plus pour 2 fois plus de tapis","Non : il a 4 fois plus de surface, son m² est moins cher","C'est exactement le même prix au m²"],good:1},
calc:{label:"Prix d'un m² du grand tapis (en CHF, au centime)",value:v,round:0.01},
reveal:"Petit : "+M(N(a)+" \\cdot "+N(b)+" = "+N(a*b))+" m². Grand : "+M(N(2*a)+" \\cdot "+N(2*b)+" = "+N(4*a*b))+" m², 4 fois plus. Prix du m² : "+M(N(3*P)+" \\div "+N(4*a*b)+" \\approx "+N(v))+" CHF pour le grand, contre "+M(N(P)+" \\div "+N(a*b)+" \\approx "+N(P/(a*b),2))+" CHF pour le petit."};
}});
add({key:"moyclasses",fam:"arnaque",uses:["diagr"],outil:"la moyenne pondérée : la moyenne de deux groupes de tailles différentes n'est pas la moyenne des deux moyennes.",
make(){
const nA=pk([24,22,20]),nB=pk([8,10,12]),mA=pk([28,31,34]),mB=pk([38,41,44]),v=Math.round((100*(nA*mA+nB*mB))/(nA+nB))/ 100,fausse=(mA+mB)/ 2;
return{titre:"La moyenne de l'école",q:"À un concours noté sur 50 points, les "+nA+" élèves de la classe A ont une moyenne de "+M(N(mA))+", les "+nB+" élèves de la classe B une moyenne de "+M(N(mB))+". Le journal de l'école annonce : « Moyenne générale : "+N(fausse).replace("{,}",",")+" ! »",
bet:{q:"La vraie moyenne de tous les élèves est…",choices:["bien "+N(fausse).replace("{,}",",")+", la moyenne des deux moyennes","plus proche de la moyenne de la classe A (la plus nombreuse)","plus proche de la moyenne de la classe B"],good:1},
calc:{label:"Vraie moyenne de tous les élèves (au centième)",value:v,round:0.01},
reveal:"Total des points : "+M(nA+" \\cdot "+mA+" + "+nB+" \\cdot "+mB+" = "+N(nA*mA+nB*mB))+" ; nombre d'élèves : "+(nA+nB)+". Moyenne : "+M(N(nA*mA+nB*mB)+" \\div "+(nA+nB)+" \\approx "+N(v))+". La grande classe pèse plus : chaque élève compte autant, pas chaque classe."};
}});
add({key:"encre",fam:"arnaque",uses:["prop"],outil:"la proportionnalité : le vrai coût d'une imprimante, c'est le coût par page, cartouches comprises, sur toute sa durée de vie.",
make(){
const[Pi,C,n]=pk([[49,25,200],[59,32,250],[39,28,160],[79,35,400]]),pages=pk([1000,1500,2000]),v=Math.round(Pi+(pages/ n)*C);
return{titre:"L'imprimante bon marché",q:"Une imprimante coûte seulement "+chf(Pi)+". Une cartouche d'encre coûte "+chf(C)+" et imprime environ "+M(N(n))+" pages. Tu comptes imprimer "+T(pages)+" pages pendant sa vie.",
bet:{q:"Sur toute la durée, ce qui coûte le plus cher, c'est…",choices:["l'imprimante","l'encre","les deux à peu près autant"],good:1},
calc:{label:"Coût total : imprimante et cartouches (en CHF)",value:v},
reveal:"Cartouches : "+M(N(pages)+" \\div "+n+" = "+N(pages/ n))+", soit "+M(N(pages/ n)+" \\cdot "+C+" = "+N((pages/ n)*C))+" CHF. Total : "+M(Pi+" + "+N((pages/ n)*C)+" = "+N(v))+" CHF, soit environ "+M(N((100*v)/ pages,1))+" centimes par page. L'imprimante est presque donnée : le fabricant se rattrape sur l'encre."};
}});
add({key:"assurance",fam:"arnaque",uses:["pct","proba"],outil:"les probabilités : comparer ce que coûte l'assurance au coût moyen du risque (probabilité × coût de la réparation).",
make(){
const m=pk([7,8,9,10]),mois=24,R0=pk([200,250,300]),p=pk([10,15,20]),v=m*mois,moy=(R0*p)/ 100;
return{titre:"L'assurance du téléphone",q:"Pour ton nouveau téléphone, le vendeur propose une assurance casse à "+chf(m)+" par mois pendant 2 ans. Une réparation d'écran coûte environ "+chf(R0)+", et environ "+pc(p)+" des téléphones ont l'écran cassé en 2 ans.",
bet:{q:"En moyenne, cette assurance est…",choices:["une bonne affaire pour toi","une bonne affaire pour l'assureur","sans gagnant ni perdant"],good:1},
calc:{label:"Prix total de l'assurance sur 2 ans (en CHF)",value:v},
reveal:"Assurance : "+M(m+" \\cdot 24 = "+N(v))+" CHF. Coût moyen d'une casse : "+M(N(p/ 100)+" \\cdot "+R0+" = "+N(moy))+" CHF par téléphone. En moyenne, on paie "+M(N(v/ moy,1))+" fois plus que le risque : c'est ainsi que les assureurs gagnent de l'argent. Une assurance protège d'une perte trop lourde, pas d'une petite réparation."};
}});
add({key:"bus",fam:"paradoxe",uses:["proba"],outil:"la moyenne pondérée par la durée : en arrivant au hasard, on tombe plus souvent dans les longs intervalles (paradoxe de l'inspection).",
make(){
const a=pk([4,5,6,8]),b=20-a,v=Math.round((100*(a*a+b*b))/(2*(a+b)))/ 100;
return{titre:"Le bus en retard",q:"À ton arrêt, il passe un bus toutes les 10 minutes en moyenne, mais irrégulièrement : les écarts entre deux bus valent tour à tour "+M(a+"\\ \\text{min}")+" et "+M(b+"\\ \\text{min}")+". Tu arrives à l'arrêt au hasard.",
bet:{q:"En moyenne, tu attends…",choices:["5 minutes, la moitié de 10","plus de 5 minutes","moins de 5 minutes"],good:1},
calc:{label:"Attente moyenne (en min, au centième)",value:v,round:0.01},
reveal:"Sur 20 minutes, tu tombes dans l'écart de "+b+" min avec la probabilité "+M("\\frac{"+b+"}{20}")+" (attente moyenne "+M(N(b/ 2))+" min), et dans celui de "+a+" min avec la probabilité "+M("\\frac{"+a+"}{20}")+" (attente moyenne "+M(N(a/ 2))+" min). "+M("\\frac{"+b+"}{20} \\cdot "+N(b/ 2)+" + \\frac{"+a+"}{20} \\cdot "+N(a/ 2)+" \\approx "+N(v))+" min. On arrive plus souvent pendant les longs trous : c'est pourquoi on a l'impression que le bus est toujours en retard."};
}});
add({key:"pieceroule",fam:"paradoxe",uses:["disque"],outil:"le périmètre du cercle : le centre de la pièce qui roule parcourt un cercle de rayon (R + r), pas de rayon R.",
make(){
const k=pk([2,3,4,5]),v=k+1;
return{titre:"La pièce qui roule",q:"On fait rouler, sans glisser, une pièce de monnaie tout autour d'une autre pièce identique, posée à plat, jusqu'à revenir au départ.",
bet:{q:"Combien de tours sur elle-même la pièce qui roule a-t-elle faits ?",choices:["1 tour","2 tours","un demi-tour"],good:1},
calc:{label:"Et autour d'un disque de rayon "+k+" fois plus grand que la pièce : combien de tours ?",value:v},
reveal:"Le centre de la pièce (rayon r) tourne autour du disque (rayon "+k+"r) sur un cercle de rayon "+M(k+"r + r = "+v+"r")+". Il parcourt "+M("2\\pi \\cdot "+v+"r")+", et chaque tour de la pièce correspond à "+M("2\\pi r")+" : "+M(v)+" tours, un de plus qu'on ne le croit. En 1982, une question de ce type dans l'examen américain SAT n'avait pas la bonne réponse parmi les choix proposés : un élève l'a remarqué."};
}});
add({key:"escalier",fam:"paradoxe",uses:["pyth"],outil:"le théorème de Pythagore, et une mise en garde : une ligne en escalier, même très fine, garde sa longueur ; elle ne tend pas vers la diagonale.",
make(){
const[a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),n=pk([10,100,1000]);
return{titre:"L'escalier infini",q:"Un chemin descend d'un coin à l'autre d'un pré rectangulaire de "+M(a+"\\ \\text{m} \\times "+b+"\\ \\text{m}")+" en "+M(N(n))+" petites marches (un bout horizontal, un bout vertical, et ainsi de suite).",
bet:{q:"Avec des marches de plus en plus petites, la longueur du chemin…",choices:["se rapproche de la diagonale","reste toujours égale à "+(a+b)+" m","devient infinie"],good:1},
calc:{label:"Longueur de la diagonale du pré (en m)",value:c},
reveal:"Tous les bouts horizontaux ensemble font "+a+" m, tous les bouts verticaux "+b+" m : le chemin mesure "+M(a+" + "+b+" = "+(a+b))+" m, quel que soit le nombre de marches. La diagonale mesure "+M("\\sqrt{"+a+"^2 + "+b+"^2} = "+c)+" m. L'escalier ressemble de plus en plus à la diagonale, mais sa longueur ne change pas : « ressembler » ne suffit pas en maths."};
}});
add({key:"mere",fam:"paradoxe",uses:["proba","puiss"],outil:"les probabilités : « au moins une fois » se calcule par l'événement contraire, 1 − (probabilité de ne jamais réussir).",
make(){
const two=R.rand()<0.5,v=two?Math.round(1000*(1-(35/ 36)**24))/ 10:Math.round(1000*(1-(5/ 6)**4))/ 10;
return{titre:"Le pari du chevalier de Méré",q:"Au XVII<sup>e</sup> siècle, le chevalier de Méré, joueur passionné, pose deux paris : obtenir au moins un 6 en lançant 4 fois un dé, ou obtenir au moins un double 6 en lançant 24 fois deux dés. Il pense que c'est la même chose. Pascal et Fermat lui répondent en 1654.",


bet:{q:two?"Obtenir au moins un double 6 en 24 lancers de deux dés : quelle chance a-t-il ?":"Obtenir au moins un 6 en 4 lancers d'un dé : quelle chance a-t-il ?",choices:["nettement plus d'une chance sur deux","environ une chance sur deux","nettement moins d'une chance sur deux"],good:1},
calc:{label:(two?"Probabilité d'au moins un double 6 en 24 lancers":"Probabilité d'au moins un 6 en 4 lancers")+" (en %, au dixième)",value:v,round:0.1},
reveal:two?"Pas de double 6 en un lancer : "+M("\\frac{35}{36}")+" ; en 24 lancers : "+M("\\left(\\frac{35}{36}\\right)^{24} \\approx 0{,}509")+". Au moins un double 6 : "+M("1 - 0{,}509 \\approx 0{,}491")+", soit "+pc(v)+" : un peu moins d'une chance sur deux, alors que l'autre pari (un 6 en 4 lancers) gagne dans 51,8 % des cas.":"Pas de 6 en un lancer : "+M("\\frac{5}{6}")+" ; en 4 lancers : "+M("\\left(\\frac{5}{6}\\right)^{4} \\approx 0{,}482")+". Au moins un 6 : "+M("1 - 0{,}482 \\approx 0{,}518")+", soit "+pc(v)+" : un peu plus d'une chance sur deux, alors que l'autre pari (un double 6 en 24 lancers) ne gagne que dans 49,1 % des cas."};
}});
add({key:"trainlong",fam:"paradoxe",uses:["vitesse"],outil:"la vitesse : pour sortir entièrement, l'arrière du train doit parcourir la longueur du tunnel PLUS la longueur du train.",
make(){
const L=pk([200,300,400]),Tu=pk([1000,1500,2000]),v=pk([72,90,108]),ms=v/ 3.6,t=Math.round((10*(L+Tu))/ ms)/ 10;
return{titre:"Le train dans le tunnel",q:"Un train de "+M(L+"\\ \\text{m}")+" roule à "+M(v+"\\ \\text{km/h}")+" (soit "+M(N(ms)+"\\ \\text{m/s}")+") et traverse un tunnel de "+M(N(Tu)+"\\ \\text{m}")+".",
bet:{q:"Entre l'entrée de la locomotive dans le tunnel et la sortie du dernier wagon, le train parcourt…",choices:[N(Tu).replace("\\text{'}","'")+" m",N(Tu+L).replace("\\text{'}","'")+" m",N(Tu-L).replace("\\text{'}","'")+" m"],good:1},
calc:{label:"Durée de la traversée complète (en s, au dixième)",value:t,round:0.1},
reveal:"La locomotive parcourt le tunnel ("+T(Tu)+" m), puis le train doit encore en sortir entièrement ("+L+" m) : "+M(N(Tu)+" + "+L+" = "+N(Tu+L))+" m. Durée : "+M(N(Tu+L)+" \\div "+N(ms)+" \\approx "+N(t))+" s."};
}});
add({key:"pontbombe",fam:"paradoxe",uses:["pyth"],outil:"le théorème de Pythagore : un tout petit allongement de l'hypoténuse peut produire une grande hauteur.",
make(){
const d=pk([0.5,1,2]),h=Math.round(10*Math.sqrt((500+d/ 2)**2-500**2))/ 10;
return{titre:"Le rail qui se bombe",q:"Un rail de "+M("1\\ \\text{km}")+", fixé à ses deux bouts, s'allonge de "+M(N(d*100)+"\\ \\text{cm}")+" sous l'effet de la chaleur. On imagine qu'il se soulève en son milieu en formant deux segments droits.",
bet:{q:"De combien le milieu du rail se soulève-t-il ?",choices:["de quelques centimètres","d'environ un mètre","de plus de 10 mètres"],good:2},
calc:{label:"Hauteur du milieu (en m, au dixième)",value:h,round:0.1},
reveal:"Chaque moitié est l'hypoténuse d'un triangle rectangle : base "+M("500\\ \\text{m}")+", hypoténuse "+M(N(500+d/ 2)+"\\ \\text{m}")+". "+M("h = \\sqrt{"+N(500+d/ 2)+"^2 - 500^2} \\approx "+N(h))+" m ! C'est pourquoi on laisse des joints de dilatation entre les rails et dans les ponts."};
}});
add({key:"pente100",fam:"paradoxe",uses:["trigo"],outil:"la trigonométrie : une pente en % est la tangente de l'angle (montée ÷ distance horizontale), pas une fraction d'angle droit.",
make(){
const p=pk([10,15,25,35,50,100]),v=Math.round((10*Math.atan(p/ 100)*180)/ Math.PI)/ 10;
return{titre:"Une pente à 100 %",q:"Sur les panneaux routiers, une pente de "+pc(p)+" veut dire qu'on monte de "+M(p+"\\ \\text{m}")+" pour "+M("100\\ \\text{m}")+" parcourus à l'horizontale.",
bet:{q:"Une pente de 100 %, c'est…",choices:["un mur vertical (90°)","un angle de 45°","un angle de 60°"],good:1},
calc:{label:"Angle d'une pente de "+p+" % avec l'horizontale (en degrés, au dixième)",value:v,round:0.1},
reveal:M("\\tan \\alpha = \\frac{"+p+"}{100}")+", donc "+M("\\alpha \\approx "+N(v))+"°. Une pente de 100 % monte de 100 m pour 100 m : c'est 45°, pas un mur. La rue la plus raide du monde, au pays de Galles, fait environ 37 %, soit à peine plus de 20°."};
}});
add({key:"cuilleres",fam:"paradoxe",uses:["prop"],outil:"la proportionnalité et un raisonnement de conservation : chaque verre garde son volume, donc ce qui est parti est remplacé par autant de l'autre liquide.",
make(){
const V=pk([200,250,300]),s=pk([10,20,25,50]),v=Math.round((100*s*V)/(V+s))/ 100;
return{titre:"L'eau et le sirop",q:"Un verre contient "+M(V+"\\ \\text{mL}")+" d'eau, un autre "+M(V+"\\ \\text{mL}")+" de sirop pur. On verse une cuillère de "+M(s+"\\ \\text{mL}")+" de sirop dans l'eau, on mélange bien, puis on reverse une cuillère de "+M(s+"\\ \\text{mL}")+" de ce mélange dans le sirop.",
bet:{q:"À la fin, y a-t-il plus de sirop dans l'eau ou plus d'eau dans le sirop ?",choices:["plus de sirop dans l'eau","plus d'eau dans le sirop","exactement autant"],good:2},
calc:{label:"Quantité d'eau dans le verre de sirop à la fin (en mL, au centième)",value:v,round:0.01},
reveal:"La cuillère reprise contient de l'eau dans la proportion "+M("\\frac{"+V+"}{"+(V+s)+"}")+" : "+M(s+" \\cdot \\frac{"+V+"}{"+(V+s)+"} \\approx "+N(v))+" mL d'eau. Le verre d'eau a retrouvé "+M(V+"\\ \\text{mL}")+" : il lui manque donc exactement "+M(N(v))+" mL d'eau, remplacés par autant de sirop. Pas besoin de calcul : chaque verre a gardé son volume."};
}});
add({key:"capital",fam:"paradoxe",uses:["puiss"],outil:"les exponentielles : (1 + 1/n)^n grandit quand n augmente, mais ne dépasse jamais e ≈ 2,718.",
make(){
const[n,lab]=pk([[2,"tous les six mois"],[4,"tous les trois mois"],[12,"tous les mois"],[52,"toutes les semaines"],[365,"tous les jours"]]),v=Math.round(10000*(1+1/ n)**n)/ 100;
return{titre:"Des intérêts de plus en plus souvent",q:"Une banque imaginaire offre 100 % d'intérêts par an : "+chf(100)+" deviennent "+chf(200)+". Une autre propose de verser les intérêts "+lab+" ("+M("\\frac{100}{"+n+"}\\ \\%")+" à chaque fois), en les ajoutant au capital.",
bet:{q:"Si l'on versait les intérêts chaque seconde, au bout d'un an on aurait…",choices:["une somme infinie","moins de 272 CHF","plus de 1 million de CHF"],good:1},
calc:{label:"Capital au bout d'un an avec ce versement (en CHF, au centime)",value:v,round:0.01},
reveal:M("100 \\cdot \\left(1 + \\frac{1}{"+n+"}\\right)^{"+n+"} \\approx "+N(v))+" CHF. Plus les versements sont fréquents, plus on gagne… mais de moins en moins : on ne dépasse jamais "+M("100 \\cdot e \\approx 271{,}83")+" CHF. C'est ainsi que Jacques Bernoulli a découvert le nombre e en 1683."};
}});





add({key:"sable",fam:"fermi",uses:["vol","sci"],outil:"le volume d'un pavé et les puissances de 10 : 1 m³ contient un milliard de mm³.",
make(){
const L=pk([500,1000,2000]),l=pk([20,40,50]),p=2,V=L*l*p;
return{titre:"Les grains d'une plage",q:"Une plage mesure "+M(N(L)+"\\ \\text{m}")+" de long et "+M(l+"\\ \\text{m}")+" de large, avec du sable sur "+M("2\\ \\text{m}")+" de profondeur. Un grain de sable occupe environ "+M("1\\ \\text{mm}^3")+".",
bet:{q:"Combien de grains de sable sur cette plage ?",choices:["environ un million","environ un milliard","environ cent mille milliards","plus qu'il n'y a d'atomes dans l'Univers"],good:2},
calc:{label:"Volume de sable (en m³)",value:V,range:[V*0.95,V*1.05]},
reveal:M(N(L)+" \\cdot "+l+" \\cdot 2 = "+N(V))+" m³. Un mètre cube, c'est "+M("1\\text{'}000 \\cdot 1\\text{'}000 \\cdot 1\\text{'}000 = 10^9")+" mm³ : la plage contient environ "+M(N(V/ 10**Math.floor(Math.log10(V)))+" \\cdot 10^{"+(Math.floor(Math.log10(V))+9)+"}")+" grains, des centaines de milliers de milliards. Mais il y a environ "+M("10^{80}")+" atomes dans l'Univers : beaucoup plus que tous les grains de sable de la Terre."};
}});
add({key:"mots",fam:"fermi",uses:["decmul"],outil:"la multiplication et les ordres de grandeur (mots par jour → par an → sur une vie).",
make(){
const Y=pk([10,20,50,80]),v=Math.round((16000*365*Y)/ 1e6);
return{titre:"Les mots d'une vie",q:"Une étude a enregistré des étudiants pendant plusieurs jours : chacun prononce en moyenne environ "+M("16\\text{'}000")+" mots par jour.",
bet:{q:"En 80 ans à ce rythme, combien de mots une personne prononce-t-elle ?",choices:["environ 5 millions","environ 50 millions","environ 500 millions","environ 5 milliards"],good:2},
calc:{label:"Mots prononcés en "+Y+" ans (en millions, à l'unité)",value:v,range:[v*0.95,v*1.05]},
reveal:M("16\\text{'}000 \\cdot 365 \\cdot "+Y+" = "+N(16000*365*Y))+", environ "+T(v)+" millions de mots. Un roman compte environ "+M("100\\text{'}000")+" mots : en "+Y+" ans, on en « dit » plus de "+T(Math.floor((16000*365*Y)/ 100000))+"."};
}});
add({key:"clignements",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de durées (minutes → heures → jours → années).",
make(){
const b=pk([15,18,20]),v=b*60*16*365;
return{titre:"Un clin d'œil",q:"Au repos, on cligne des yeux environ "+M(b)+" fois par minute, et on est éveillé environ "+M("16\\ \\text{h}")+" par jour. Chaque clignement dure environ "+M("0{,}1\\ \\text{s}")+".",
bet:{q:"Pendant une journée éveillée, tes yeux restent fermés à cause des clignements environ…",choices:["quelques secondes","quelques minutes","plus de 20 minutes"],good:2},
calc:{label:"Nombre de clignements en un an (16 h par jour, 365 jours)",value:v,range:[v*0.95,v*1.05]},
reveal:M(b+" \\cdot 60 \\cdot 16 \\cdot 365 = "+N(v))+" clignements par an. Par jour : "+M(b+" \\cdot 60 \\cdot 16 = "+N(b*960))+" clignements de "+M("0{,}1")+" s, soit "+M(N(b*96))+" s, environ "+M(N(b*1.6))+" minutes les yeux fermés sans t'en rendre compte."};
}});
add({key:"ongles",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de longueurs (mm → m).",
make(){
const Y=pk([10,30,50,80]),v=r6((3.5*12*Y)/ 1000);
return{titre:"Si on ne les coupait jamais",q:"Un ongle de la main pousse d'environ "+M("3{,}5\\ \\text{mm}")+" par mois.",
bet:{q:"En 80 ans, s'il n'était jamais coupé ni cassé, un ongle aurait poussé d'environ…",choices:["30 cm","3 m","30 m"],good:1},
calc:{label:"Longueur poussée en "+Y+" ans (en m)",value:v,range:[v*0.95,v*1.05]},
reveal:M("3{,}5 \\cdot 12 \\cdot "+Y+" = "+N(3.5*12*Y))+" mm, soit "+M(N(v))+" m. En vrai, un ongle très long se casse ou s'enroule bien avant : les records du monde dépassent rarement un mètre par ongle."};
}});
add({key:"airclasse",fam:"fermi",uses:["vol"],outil:"le volume d'un pavé et la masse volumique : masse = volume × masse volumique (air : environ 1,2 kg par m³).",
make(){
const[L,l]=pk([[8,7],[9,6],[10,8],[7,6]]),h=3,V=L*l*h,v=r6(1.2*V);
return{titre:"Le poids de l'air",q:"Ta salle de classe mesure "+M(L+"\\ \\text{m} \\times "+l+"\\ \\text{m}")+", avec "+M("3\\ \\text{m}")+" de hauteur. Un mètre cube d'air a une masse d'environ "+M("1{,}2\\ \\text{kg}")+".",
bet:{q:"L'air de la classe a une masse d'environ…",choices:["moins de 1 kg","à peu près celle d'un élève","celle de trois élèves ou plus"],good:2},
calc:{label:"Masse de l'air de la classe (en kg)",value:v,range:[v*0.95,v*1.05]},
reveal:"Volume : "+M(L+" \\cdot "+l+" \\cdot 3 = "+V)+" m³. Masse : "+M(N(V)+" \\cdot 1{,}2 = "+N(v))+" kg, autant que trois ou quatre élèves ! On ne la sent pas, car l'air pousse de tous les côtés à la fois."};
}});
add({key:"sirop",fam:"quotidien",uses:["prop"],outil:"les proportions : « 1 volume pour k volumes » fait 1 part sur (k + 1) parts au total.",
make(){
const k=pk([5,6,7,9]),V=pk([1.5,2,3]),v=Math.round((1000*V)/(k+1))/ 10;
return{titre:"Le sirop bien dosé",q:"Sur la bouteille de sirop : « 1 volume de sirop pour "+k+" volumes d'eau ». Tu prépares une carafe de "+M(N(V)+"\\ \\text{L}")+" de boisson.",
bet:{q:"Quelle fraction de la carafe est du sirop ?",choices:["un "+["","","","","","cinquième","sixième","septième","","neuvième"][k],"un "+["","","","","","","sixième","septième","huitième","","dixième"][k+1],"on ne peut pas savoir"],good:1},
calc:{label:"Sirop à verser (en cl, au dixième)",value:v,round:0.1},
reveal:"1 part de sirop et "+k+" parts d'eau : "+(k+1)+" parts en tout. Une part : "+M(N(V*100)+" \\div "+(k+1)+" \\approx "+N(v))+" cl de sirop, et le reste d'eau. Le piège : diviser par "+k+" au lieu de "+(k+1)+"."};
}});
add({key:"pointure",fam:"quotidien",uses:["affine"],outil:"les fonctions affines : pointure = 1,5 × (longueur du pied + 1,5) ; quand le pied grandit de 1 cm, la pointure augmente de 1,5.",
make(){
const L=pk([22,23,24,25,26,27,28]),v=1.5*(L+1.5);
return{titre:"D'où vient la pointure ?",q:"En Europe, la pointure se compte en « points de Paris » de "+M("\\frac{2}{3}\\ \\text{cm}")+". Une formule courante : pointure "+M("= 1{,}5 \\cdot (L + 1{,}5)")+", où "+M("L")+" est la longueur du pied en cm (on ajoute un peu de place pour les orteils).",
bet:{q:"Si ton pied s'allonge de 2 cm, ta pointure augmente de…",choices:["2","3","4"],good:1},
calc:{label:"Pointure calculée pour un pied de "+L+" cm (au centième)",value:v,round:0.01},
reveal:M("1{,}5 \\cdot ("+L+" + 1{,}5) = 1{,}5 \\cdot "+N(L+1.5)+" = "+N(v))+", soit une pointure d'environ "+Math.round(v)+". C'est une fonction affine de pente 1,5 : 2 cm de plus donnent "+M("2 \\cdot 1{,}5 = 3")+" pointures de plus (un point de Paris vaut 2/3 cm, donc 3 points pour 2 cm)."};
}});
add({key:"canette",fam:"quotidien",uses:["vol"],outil:"le volume du cylindre, V = π × r² × h (1 cm³ = 1 mL).",
make(){
const[d,h,c]=pk([[6.6,11.5,330],[5.8,14.6,330],[6.6,16.8,500]]),v=Math.round(Math.PI*(d/ 2)**2*h);
return{titre:"Que contient vraiment une canette ?",q:"Une canette de "+M(c+"\\ \\text{mL}")+" a la forme d'un cylindre d'environ "+M(N(d)+"\\ \\text{cm}")+" de diamètre et "+M(N(h)+"\\ \\text{cm}")+" de hauteur.",
bet:{q:"Le cylindre de ces dimensions peut contenir…",choices:["exactement "+c+" mL","nettement plus que "+c+" mL","moins de "+c+" mL"],good:1},
calc:{label:"Volume du cylindre (en cm³, à l'unité)",value:v,round:1},
reveal:"Rayon : "+M(N(d/ 2))+" cm. "+M("V = \\pi \\cdot "+N(d/ 2)+"^2 \\cdot "+N(h)+" \\approx "+N(v))+" cm³, soit "+M(N(v))+" mL. La vraie canette contient moins : ses bords sont arrondis et rétrécis en haut et en bas, et on laisse un peu d'air pour la mousse."};
}});
add({key:"entrees",fam:"quotidien",uses:["sys2"],outil:"un système de deux équations : une pour le nombre de personnes, une pour le montant payé.",
make(){
const[a,b]=pk([[16,10],[15,9],[18,12],[14,8]]);let x,y;do{x=R.int(2,12);y=R.int(2,12);}while(x===y);
const n=x+y,S=a*x+b*y;
return{titre:"Combien d'adultes au cinéma ?",q:"Au cinéma, une place adulte coûte "+chf(a)+" et une place enfant "+chf(b)+". Un groupe de "+n+" personnes paie "+chf(S)+" en tout.",
bet:{q:"Dans ce groupe, il y a…",choices:["plus d'adultes que d'enfants","plus d'enfants que d'adultes"],good:x>y?0:1},
calc:{label:"Nombre d'adultes dans le groupe",value:x},
reveal:M("\\begin{cases} x + y = "+n+" \\\\ "+a+"x + "+b+"y = "+N(S)+" \\end{cases}")+". On remplace "+M("y = "+n+" - x")+" : "+M(a+"x + "+b+"("+n+" - x) = "+N(S))+", donc "+M((a-b)+"x = "+N(S-b*n))+" et "+M("x = "+x)+" adultes, "+y+" enfants. Astuce : si tous étaient des enfants, on paierait "+chf(b*n)+" ; chaque adulte ajoute "+chf(a-b)+"."};
}});
add({key:"riviere",fam:"quotidien",uses:["thales"],outil:"le théorème de Thalès : deux triangles emboîtés ont des côtés proportionnels.",
make(){
const a=pk([30,40,60,80]),b=pk([5,10]),c=pk([4,6,8]),v=(a*c)/ b;
return{titre:"Mesurer une rivière sans la traverser",q:"En face de toi, un arbre A sur l'autre rive. Tu plantes un piquet B au bord de l'eau, juste en face de l'arbre, puis tu longes la rive sur "+M(a+"\\ \\text{m}")+" jusqu'à un piquet C, et encore "+M(b+"\\ \\text{m}")+" jusqu'à un point D. De D, tu t'éloignes de la rivière perpendiculairement, jusqu'au point E où le piquet C cache l'arbre : "+M("DE = "+c+"\\ \\text{m}")+".",
bet:{q:"Peut-on calculer la largeur AB de la rivière avec ces seules mesures ?",choices:["Non, il faut traverser","Oui, avec des triangles semblables","Seulement avec un GPS"],good:1},
calc:{label:"Largeur AB de la rivière (en m)",value:v},
reveal:"Les triangles ABC et EDC sont semblables (angles droits en B et D, angles opposés en C) : "+M("\\frac{AB}{DE} = \\frac{BC}{DC}")+", donc "+M("AB = "+c+" \\cdot \\frac{"+a+"}{"+b+"} = "+N(v))+" m. Les arpenteurs utilisaient ce genre de méthode bien avant les instruments modernes."};
}});
add({key:"cerfvolant",fam:"quotidien",uses:["trigo"],outil:"la trigonométrie : hauteur = longueur de la ficelle × sinus de l'angle avec le sol.",
make(){
const L=pk([30,50,80,100]),a=pk([35,40,50,55,65]),v=Math.round(10*L*Math.sin((a*Math.PI)/ 180))/ 10;
return{titre:"À quelle hauteur vole le cerf-volant ?",q:"La ficelle de ton cerf-volant, bien tendue, mesure "+M(L+"\\ \\text{m}")+" et fait un angle de "+M(a+"°")+" avec le sol.",
bet:{q:"Avec 50 m de ficelle tendue à 30°, le cerf-volant est à combien de mètres au-dessus de ta main ?",choices:["50 m","25 m","40 m"],good:1},
calc:{label:"Hauteur au-dessus de ta main (en m, au dixième)",value:v,round:0.1},
reveal:"La ficelle est l'hypoténuse : "+M("h = "+L+" \\cdot \\sin "+a+"° \\approx "+N(v))+" m. Et à 30° : "+M("\\sin 30° = 0{,}5")+", donc exactement la moitié de la ficelle, 25 m. (En vrai, la ficelle s'incurve un peu : le cerf-volant est un peu plus bas.)"};
}});
add({key:"location",fam:"quotidien",uses:["eq1"],outil:"une équation du 1er degré : on cherche la durée pour laquelle les deux tarifs coûtent autant, puis on compare.",
make(){
let f,p,q;do{f=pk([10,12,15,20,24]);p=pk([2,3]);q=p+pk([2,3,4,5]);}while(f%(q-p)!==0||f/(q-p)<2);
const h=f/(q-p),d=pk([2,8]),good=d<h?1:0;
return{titre:"Louer un vélo",q:"Deux loueurs de vélos : le A demande "+chf(f)+" de frais fixes, puis "+chf(p)+" par heure ; le B ne demande pas de frais fixes, mais "+chf(q)+" par heure.",
bet:{q:"Pour une balade de "+d+" heures, lequel est le moins cher ?",choices:["le loueur A","le loueur B"],good},
calc:{label:"Pour combien d'heures les deux tarifs coûtent-ils autant ?",value:h},
reveal:M(f+" + "+p+"x = "+q+"x")+", donc "+M((q-p)+"x = "+f)+" et "+M("x = "+h)+" heures. En dessous de "+h+" h, le B est moins cher ; au-delà, le A gagne. Pour "+d+" h : A coûte "+chf(f+p*d)+", B coûte "+chf(q*d)+"."};
}});
add({key:"ages",fam:"enigme",uses:["eq1"],outil:"une équation du 1er degré : on écrit les deux âges dans n années et on traduit la phrase.",
make(){
const[k,m]=pk([[4,3],[3,2],[5,3]]);let c;do{c=pk([4,6,8,10,12]);}while(((k-m)*c)%(m-1)!==0);
const n=((k-m)*c)/(m-1);
return{titre:"L'âge de l'enfant",q:"Aujourd'hui, une mère a "+k+" fois l'âge de son enfant. Dans "+n+" ans, elle n'aura plus que "+m+" fois son âge.",
bet:{q:"Avec les années, le rapport « âge de la mère ÷ âge de l'enfant »…",choices:["augmente","diminue","reste le même"],good:1},
calc:{label:"Quel âge a l'enfant aujourd'hui ?",value:c},
reveal:"Enfant : x ans, mère : "+k+"x. Dans "+n+" ans : "+M(k+"x + "+n+" = "+m+"(x + "+n+")")+", donc "+M(k+"x + "+n+" = "+m+"x + "+m*n)+" et "+M("x = "+c)+". La mère a "+k*c+" ans. L'écart d'âge reste fixe ("+(k-1)*c+" ans), donc le rapport des âges diminue et se rapproche de 1."};
}});
add({key:"chemins",fam:"enigme",uses:[],outil:"le dénombrement : le nombre de chemins vers un carrefour est la somme des chemins vers les deux carrefours d'avant (comme dans le triangle de Pascal).",
make(){
let m,n;do{m=R.int(2,5);n=R.int(2,5);}while(m===3&&n===3);
const C=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=(r*(a-b+i))/ i;return r;},v=C(m+n,m);
return{titre:"Les plus courts chemins",q:"Un quartier forme un quadrillage de "+m+" pâtés de maisons vers l'est et "+n+" vers le nord. Tu vas du coin sud-ouest au coin nord-est en n'allant que vers l'est ou vers le nord.",
bet:{q:"Dans un quadrillage de 3 × 3 pâtés, combien de chemins les plus courts ?",choices:["9","20","27"],good:1},
calc:{label:"Nombre de plus courts chemins pour "+m+" × "+n+" pâtés",value:v},
reveal:"Chaque chemin compte "+(m+n)+" déplacements, dont "+m+" vers l'est : il suffit de choisir lesquels. En écrivant à chaque carrefour la somme des nombres du carrefour au sud et de celui à l'ouest, on obtient "+M(N(v))+". Pour 3 × 3, on trouve 20."};
}});
add({key:"dernierchiffre",fam:"enigme",uses:["puiss"],outil:"les puissances : les derniers chiffres des puissances successives se répètent en cycle (ici de longueur 4 au plus).",
make(){
let a,n,v;do{a=pk([2,3,7,8]);n=R.int(20,2026);const cyc=[1,2,3,4].map((e)=>a**e%10);v=cyc[(n-1)%4];}while(v===1);
const cyc=[1,2,3,4].map((e)=>a**e%10);
return{titre:"Le dernier chiffre",q:"Le nombre "+M(a+"^{"+n+"}")+" a des centaines de chiffres. On cherche seulement son dernier chiffre.",
bet:{q:"Pour le trouver, faut-il calculer tout le nombre ?",choices:["Oui, c'est obligatoire","Non : les derniers chiffres se répètent"],good:1},
calc:{label:"Dernier chiffre de "+a+"^"+n,value:v},
reveal:"Derniers chiffres de "+M(a+"^1, "+a+"^2, "+a+"^3, "+a+"^4")+" : "+cyc.join(", ")+", puis le cycle recommence. "+M(n+" = 4 \\cdot "+Math.floor((n-1)/ 4)+" + "+(((n-1)%4)+1))+" : le dernier chiffre est le "+(((n-1)%4)+1)+"<sup>e</sup> du cycle, "+v+"."};
}});
add({key:"diagonales",fam:"enigme",uses:[],outil:"le dénombrement : chaque sommet est relié à n − 3 autres par une diagonale, et chaque diagonale est comptée deux fois.",
make(){
const n=pk([6,7,8,9,10,12,15]),v=(n*(n-3))/ 2;
return{titre:"Combien de diagonales ?",q:"Un polygone convexe a "+n+" côtés. Une diagonale relie deux sommets qui ne sont pas voisins.",
bet:{q:"Un polygone à 20 côtés a combien de diagonales ?",choices:["40","170","400"],good:1},
calc:{label:"Nombre de diagonales du polygone à "+n+" côtés",value:v},
reveal:"Depuis chaque sommet, on peut tracer une diagonale vers tous les sommets sauf lui-même et ses deux voisins : "+(n-3)+" diagonales. "+M("\\frac{"+n+" \\cdot "+(n-3)+"}{2} = "+v)+" (on divise par 2, car chaque diagonale a deux bouts). Pour 20 côtés : "+M("\\frac{20 \\cdot 17}{2} = 170")+"."};
}});






















add({key:"pyramide",sys:"CH",fam:"arnaque",uses:["puiss"],outil:"les puissances : à chaque niveau, le nombre de recrues est multiplié par le même nombre.",
make(){
const k=pk([3,4,5,6]);let n=1;while(k**n<=8.1e9)n++;
return{titre:"Gagne de l'argent en recrutant",q:"Un message promet : « Paie 100 CHF pour entrer, puis recrute "+k+" personnes qui paient aussi : tu récupères leur argent. Elles en recrutent "+k+" chacune, et ainsi de suite. Tout le monde gagne ! » Le fondateur recrute les "+k+" premières (niveau 1), qui en recrutent "+k*k+" (niveau 2)…",
bet:{q:"Ce système peut-il durer longtemps ?",choices:["Oui, s'il y a assez de motivés","Non : il manque très vite de monde","Oui, c'est le principe d'une entreprise"],good:1},
calc:{label:"À quel niveau faudrait-il plus de nouveaux membres qu'il n'y a d'humains sur Terre (8,1 milliards) ?",value:n},
reveal:"Le niveau "+M("n")+" compte "+M(k+"^n")+" nouveaux membres. "+M(k+"^{"+(n-1)+"} \\approx "+N(+(k**(n-1)/ 1e9).toFixed(1))+"\\ \\text{milliards}")+", mais "+M(k+"^{"+n+"} \\approx "+N(+(k**n/ 1e9).toFixed(1))+"\\ \\text{milliards}")+" : au niveau "+n+", il faudrait plus que l'humanité entière. Bien avant, plus personne ne peut être recruté, et les derniers entrés (la grande majorité) perdent leur argent. C'est pour cela que ces systèmes « pyramidaux » sont interdits en Suisse."};
}});
add({key:"lotto",fam:"arnaque",sys:"CH",uses:["proba","sci"],outil:"les probabilités : une chance sur 31'474'716, même jouée chaque semaine, reste minuscule.",
make(){
const t=pk([1,2,4,10]),v=Math.round(31474716/(104*t)/ 1000)*1000;
return{titre:"Le système pour gagner au loto",q:"Au Swiss Loto, on coche 6 numéros sur 42 et un numéro chance sur 6. Le gros lot : une chance sur "+M("31\\text{'}474\\text{'}716")+" par grille. Un site vend une « méthode » : jouer "+(t===1?"une grille":t+" grilles")+" à chaque tirage, sans jamais abandonner. Il y a deux tirages par semaine (mercredi et samedi), donc 104 par an.",
bet:{q:"En jouant ainsi, combien de temps faut-il attendre en moyenne pour gagner le gros lot une fois ?",choices:["Quelques années","Quelques siècles","Des dizaines de milliers d'années, ou plus"],good:2},
calc:{label:"Nombre moyen d'années (au millier près)",value:v,round:1000},
reveal:"Par an : "+M("104 \\cdot "+t+" = "+104*t)+" grilles. En moyenne, il faut jouer "+M("31\\text{'}474\\text{'}716")+" grilles, donc "+M("31\\text{'}474\\text{'}716 \\div "+104*t+" \\approx "+N(v))+" ans. Aucune méthode ne change la probabilité d'un tirage au hasard : chaque grille a exactement la même chance."};
}});
add({key:"eaurobinet",sys:"CH",fam:"arnaque",uses:["prop"],outil:"la proportionnalité : ramener deux prix à la même quantité (le mètre cube) pour les comparer.",
make(){
const P=pk([0.6,0.8,0.95,1.2]),vol=pk([1.5,0.5]),perM3=(P/ vol)*1000,v=Math.round(perM3/ 2/ 10)*10;
return{titre:"L'eau « bon marché »",q:"Une bouteille d'eau de "+M(N(vol)+"\\ \\text{L}")+" coûte "+chf(P)+" au magasin. En Suisse, l'eau du robinet, contrôlée et potable, coûte environ "+chf(2)+" le mètre cube ("+M("1\\text{'}000\\ \\text{L}")+").",
bet:{q:"L'eau en bouteille est plus chère que celle du robinet…",choices:["d'environ 2 fois","d'environ 20 fois","de plusieurs centaines de fois"],good:2},
calc:{label:"Combien de fois plus chère ? (à la dizaine près)",value:v,round:10},
reveal:"Pour "+M("1\\text{'}000\\ \\text{L}")+", il faut "+M("1\\text{'}000 \\div "+N(vol)+" = "+N(1000/ vol))+" bouteilles, soit "+M(N(1000/ vol)+" \\cdot "+N(P,2)+" = "+N(perM3,0))+" CHF. "+M(N(perM3,0)+" \\div 2 \\approx "+N(v))+" : la bouteille coûte des centaines de fois plus cher, pour une eau du même ordre de qualité."};
}});
add({key:"regime",fam:"arnaque",uses:["prop"],outil:"la proportionnalité… qui ne marche pas toujours : prolonger un résultat d'une semaine sur toute une année donne une absurdité.",
make(){
const x=pk([2,3,4,5]),v=52*x;
return{titre:"Le régime miracle",q:"Une publicité : « Avec notre tisane, Léo a perdu "+M(x+"\\ \\text{kg}")+" la première semaine ! Imaginez sur un an ! »",
bet:{q:"Si Léo continuait au même rythme pendant un an, que se passerait-il ?",choices:["Il serait mince","Il aurait perdu plus que son propre poids","Il aurait perdu une dizaine de kilos"],good:1},
calc:{label:"Kilos perdus en 52 semaines au même rythme",value:v},
reveal:M("52 \\cdot "+x+" = "+v)+" kg : plus que le poids d'un adulte (environ 70 kg). Le rythme de la première semaine ne se prolonge pas : on perd surtout de l'eau au début. Une perte raisonnable, c'est 0,5 à 1 kg par semaine. Prolonger une tendance courte sur une longue durée, c'est un piège classique des publicités."};
}});
add({key:"annonce",fam:"arnaque",uses:["echelle"],outil:"l'échelle : les longueurs sont multipliées par le facteur d'échelle, l'aire par son carré.",
make(){
let a,b,s,A;do{s=pk([50,100]);const Lr=R.int(30,50)/ 10,lr=R.int(25,40)/ 10;a=(Lr*100)/ s;b=(lr*100)/ s;A=r6(Lr*lr);}while(A<8||A>15);
const ann=pk([20,22,25]);
return{titre:"La chambre de l'annonce",q:"Annonce d'appartement : « Grande chambre de "+M(ann+"\\ \\text{m}^2")+" ». Sur le plan joint, à l'échelle "+M("1\\,:\\,"+s)+", la chambre est un rectangle de "+M(N(a)+"\\ \\text{cm}")+" sur "+M(N(b)+"\\ \\text{cm}")+".",
bet:{q:"L'annonce dit-elle vrai ?",choices:["Oui, à peu près","Non : la chambre est bien plus petite","Non : elle est plus grande"],good:1},
calc:{label:"Aire réelle de la chambre (en m²)",value:r6(A),round:0.01},
reveal:"Échelle "+M("1\\,:\\,"+s)+" : "+M("1\\ \\text{cm}")+" sur le plan = "+M(s+"\\ \\text{cm}")+" en vrai. Dimensions : "+M(N(a*s/ 100)+"\\ \\text{m}")+" sur "+M(N(b*s/ 100)+"\\ \\text{m}")+", aire "+M(N(a*s/ 100)+" \\cdot "+N(b*s/ 100)+" = "+N(A))+" m², loin des "+ann+" m² annoncés. Le plan à l'échelle est le meilleur moyen de vérifier une annonce."};
}});
add({key:"portion",fam:"arnaque",uses:["prop"],outil:"la proportionnalité : une valeur « par portion » dépend de la taille de la portion choisie par le fabricant.",
make(){
const s=pk([22,25,28,32,35]),por=pk([25,30]),bol=pk([60,75,90]),v=r6((s*bol)/ 100);
const obj=pk(["céréales du petit-déjeuner","granola","flocons au chocolat"]);
return{titre:"Le sucre « par portion »",q:"Sur un paquet de "+obj+" : « Seulement "+M(N((s*por)/ 100)+"\\ \\text{g}")+" de sucre par portion ! » En petit : portion de "+M(por+"\\ \\text{g}")+", "+M(s+"\\ \\text{g}")+" de sucre pour "+M("100\\ \\text{g}")+". Ton bol du matin en contient "+M(bol+"\\ \\text{g}")+".",
bet:{q:"Dans ton bol, il y a…",choices:["autant de sucre que l'étiquette","deux à quatre fois plus","moins, car tu ajoutes du lait"],good:1},
calc:{label:"Sucre dans ton bol (en g)",value:v,round:0.1},
reveal:M(s+"\\ \\text{g}")+" pour "+M("100\\ \\text{g}")+", donc "+M(N(s/ 100)+"\\ \\text{g}")+" par gramme : "+M(bol+" \\cdot "+N(s/ 100)+" = "+N(v))+" g, soit "+N(bol/ por,1).replace("{,}",",")+" fois la « portion ». Une portion petite rend les chiffres rassurants ; compare toujours les valeurs pour 100 g."};
}});
add({key:"menu",fam:"arnaque",uses:["sys2"],outil:"un système de deux équations : additionner les deux tickets donne directement le prix d'un burger et d'une boisson.",
make(){
const b=pk([8.5,9,9.5,10,11.5,12]),d=pk([3.5,4,4.5,5]);
const P1=2*b+d,P2=b+2*d,menu=r6(b+d+pk([0.5,1,1.5])),v=r6(b+d);
return{titre:"Le menu « avantageux »",q:"Au snack, Ana paie "+chf(P1)+" pour 2 burgers et 1 boisson ; Malik paie "+chf(P2)+" pour 1 burger et 2 boissons. Le panneau dit : « Menu burger + boisson : "+chf(menu)+", profitez-en ! »",
bet:{q:"Le menu est-il une bonne affaire ?",choices:["Oui, un menu est toujours moins cher","Non, il coûte plus que les deux à part","On ne peut pas savoir"],good:1},
calc:{label:"Prix d'un burger et d'une boisson achetés séparément (en CHF)",value:v,round:0.01},
reveal:"Avec "+M("b")+" le burger et "+M("d")+" la boisson : "+M("\\begin{cases} 2b + d = "+N(P1)+" \\\\ b + 2d = "+N(P2)+" \\end{cases}")+". On additionne : "+M("3b + 3d = "+N(P1+P2))+", donc "+M("b + d = "+N(v))+" CHF (burger "+chf(b)+", boisson "+chf(d)+"). Le « menu » coûte "+chf(r6(menu-v))+" de plus !"};
}});
add({key:"camembert",fam:"arnaque",uses:["diagr"],outil:"les diagrammes circulaires : les parts d'un camembert représentent un tout, elles totalisent 100 %.",
make(){
const p=[R.int(55,72),R.int(50,68),R.int(45,63)],v=p[0]+p[1]+p[2],th=pk([["candidats","Qui voteriez-vous ?"],["sports préférés","Ton sport préféré"],["destinations","Où partir en vacances ?"]]);
return{titre:"Le camembert de la télé",q:"Une chaîne de télévision montre un diagramme circulaire « "+th[1]+" » avec trois parts : "+pc(p[0])+", "+pc(p[1])+" et "+pc(p[2])+". (En 2009, une chaîne américaine a vraiment diffusé un camembert de ce genre.)",
bet:{q:"Ce diagramme est-il possible ?",choices:["Oui","Non","Oui, si les gens votent plusieurs fois"],good:1},
calc:{label:"Total des parts du camembert (en %)",value:v},
reveal:M(p[0]+" + "+p[1]+" + "+p[2]+" = "+v)+" % : un camembert représente un tout, ses parts font "+pc(100)+". Ici, les personnes interrogées pouvaient sans doute donner plusieurs réponses : il fallait un diagramme en barres, pas un camembert."};
}});


add({key:"tiroirs",fam:"paradoxe",uses:["proba"],outil:"les probabilités conditionnelles : on compte les faces dorées possibles, pas les boîtes.",
make(){
const k=pk([1,2,3]),num=2*k,den=2*k+1,v=Math.round((1000*num)/ den)/ 10;
return{titre:"Les boîtes à pièces",q:"Il y a "+(k+2)+" boîtes fermées : "+(k===1?"une contient deux pièces d'or":k+" contiennent chacune deux pièces d'or")+", une contient deux pièces d'argent, une contient une pièce d'or et une d'argent. Tu choisis une boîte au hasard et tu en tires une pièce au hasard : elle est en or.",
bet:{q:"Quelle est la probabilité que l'autre pièce de la boîte soit aussi en or ?",choices:["Une chance sur deux","Plus d'une chance sur deux","Moins d'une chance sur deux"],good:1},
calc:{label:"Probabilité que l'autre pièce soit en or (en %, au dixième)",value:v,round:0.1},
reveal:"Il y a "+den+" pièces d'or en tout, chacune aussi probable d'être tirée. "+num+" d'entre elles sont dans une boîte « or-or » : "+M("\\frac{"+num+"}{"+den+"} \\approx "+N(v))+" %. L'intuition « une chance sur deux » compte les boîtes, alors qu'il faut compter les pièces (J. Bertrand, 1889)."};
}});
add({key:"efron",fam:"paradoxe",uses:["proba"],outil:"les probabilités : on compte les cas favorables dans le tableau de toutes les paires de faces.",
make(){
const D={A:[4,4,4,4,0,0],B:[3,3,3,3,3,3],C:[6,6,2,2,2,2],D:[5,5,5,1,1,1]};
const[x,y]=pk([["A","B"],["B","C"],["C","D"],["D","A"]]);
let w=0;for(const a of D[x])for(const b of D[y])if(a>b)w++;
const v=Math.round((1000*w)/ 36)/ 10,f=(s)=>s.join(", ");
return{titre:"Les dés de Bradley Efron",q:"Quatre dés spéciaux : A ("+f(D.A)+"), B ("+f(D.B)+"), C ("+f(D.C)+"), D ("+f(D.D)+"). Deux joueurs lancent chacun un dé, le plus grand nombre gagne. A bat B, B bat C, C bat D…",
bet:{q:"Alors le dé D perd-il forcément contre le dé A ?",choices:["Oui : A est le meilleur","Non : D bat A le plus souvent","Ils sont à égalité"],good:1},
calc:{label:"Probabilité que le dé "+x+" batte le dé "+y+" (en %, au dixième)",value:v,round:0.1},
reveal:"Sur les "+M("6 \\cdot 6 = 36")+" paires de faces, "+x+" gagne dans "+w+" cas : "+M("\\frac{"+w+"}{36} \\approx "+N(v))+" %. Chaque dé bat le suivant avec une probabilité de 2 sur 3, et D bat A : il n'y a pas de « meilleur dé ». Choisis toujours ton dé après ton adversaire !"};
}});
add({key:"fileacote",fam:"paradoxe",uses:["proba"],outil:"les probabilités : une file parmi n est la plus rapide avec une probabilité de 1 sur n.",
make(){
const n=pk([3,4,5,6]),v=Math.round((1000*(n-1))/ n)/ 10,lieu=pk(["à la caisse du supermarché","au péage de l'autoroute","au guichet de la gare","au contrôle de l'aéroport"]);
return{titre:"L'autre file avance toujours plus vite",q:"Tu attends "+lieu+" : il y a "+n+" files à peu près pareilles, et tu en choisis une. Tu as l'impression que c'est toujours une autre file qui avance le plus vite.",
bet:{q:"Est-ce de la malchance ?",choices:["Oui, la loi de l'embêtement maximum","Non : c'est le plus probable","Non : ta file est la plus rapide une fois sur deux"],good:1},
calc:{label:"Probabilité qu'une AUTRE file soit la plus rapide (en %, au dixième)",value:v,round:0.1},
reveal:"Chaque file a la même chance d'être la plus rapide : la tienne l'est avec une probabilité "+M("\\frac{1}{"+n+"}")+". Une autre l'est donc avec "+M("\\frac{"+(n-1)+"}{"+n+"} \\approx "+N(v))+" %. Ce n'est pas de la malchance : c'est le plus probable (R. Matthews, 1997)."};
}});
add({key:"lunepois",fam:"paradoxe",uses:["thales"],outil:"le théorème de Thalès : l'objet qui cache la Lune et la Lune elle-même sont dans le même rapport que leurs distances à ton œil.",
make(){
const L=pk([55,60,65,70]),v=Math.round((L*10*3474)/ 384400*10)/ 10;
return{titre:"Cacher la pleine lune",q:"La Lune a un diamètre de "+M("3\\text{'}474\\ \\text{km}")+" et se trouve à environ "+M("384\\text{'}400\\ \\text{km}")+". Tu tends le bras : un objet tenu à "+M(L+"\\ \\text{cm}")+" de ton œil peut la cacher exactement.",
bet:{q:"Que faut-il tenir au bout de ton bras pour cacher la pleine lune ?",choices:["Une assiette","Une grosse pièce de monnaie","Un petit pois"],good:2},
calc:{label:"Diamètre de l'objet (en mm, au dixième)",value:v,round:0.1},
reveal:"Les rayons qui partent de ton œil forment deux triangles emboîtés : "+M("\\frac{d}{3\\text{'}474\\ \\text{km}} = \\frac{"+L*10+"\\ \\text{mm}}{384\\text{'}400\\ \\text{km}}")+". "+M("d = "+L*10+" \\cdot \\frac{3\\text{'}474}{384\\text{'}400} \\approx "+N(v))+" mm : un petit pois suffit. La Lune paraît énorme à l'horizon, mais c'est une illusion du cerveau."};
}});
add({key:"eclipse",fam:"paradoxe",uses:["thales"],outil:"le théorème de Thalès : deux objets de même taille apparente ont un rapport de tailles égal au rapport de leurs distances.",
make(){
const which=pk(["d","D"]),v=which==="d"?Math.round(1392700/ 3474):Math.round(149600000/ 384400);
return{titre:"La coïncidence de l'éclipse",q:"Lors d'une éclipse totale, la Lune cache juste le Soleil. Lune : diamètre "+M("3\\text{'}474\\ \\text{km}")+", distance "+M("384\\text{'}400\\ \\text{km}")+". Soleil : diamètre "+M("1\\text{'}392\\text{'}700\\ \\text{km}")+", distance "+M("149\\text{'}600\\text{'}000\\ \\text{km}")+".",
bet:{q:"Le Soleil est combien de fois plus grand que la Lune ?",choices:["environ 4 fois","environ 40 fois","environ 400 fois"],good:2},
calc:{label:which==="d"?"Rapport des diamètres Soleil / Lune (à l'unité)":"Rapport des distances Soleil / Lune (à l'unité)",value:v,round:1},
reveal:"Diamètres : "+M("1\\text{'}392\\text{'}700 \\div 3\\text{'}474 \\approx 401")+". Distances : "+M("149\\text{'}600\\text{'}000 \\div 384\\text{'}400 \\approx 389")+". Le Soleil est environ 400 fois plus grand, mais aussi environ 400 fois plus loin : par Thalès, ils paraissent de la même taille. Une coïncidence : la Lune s'éloigne de 3,8 cm par an, et dans quelques centaines de millions d'années, plus d'éclipse totale."};
}});
add({key:"ancetres",fam:"paradoxe",uses:["puiss"],outil:"les puissances de 2 : 2 parents, 4 grands-parents, 8 arrière-grands-parents… le nombre double à chaque génération.",
make(){
const g=pk([25,30,32,33]),v=Math.round(2**g/ 1e6),an=2026-25*g;
return{titre:"Plus d'ancêtres que d'humains",q:"Tu as 2 parents, 4 grands-parents, 8 arrière-grands-parents… En comptant 25 ans par génération, remonter de "+g+" générations ramène vers l'an "+an+". La population mondiale était alors d'environ 300 à 400 millions de personnes.",
bet:{q:"Combien d'ancêtres avais-tu à cette génération ?",choices:["quelques milliers","des dizaines de millions","plus que la population de la Terre"],good:g>=30?2:1},
calc:{label:"Nombre d'ancêtres à la "+g+"e génération (en millions, à l'unité)",value:v,round:1},
reveal:M("2^{"+g+"} = "+N(2**g))+", soit environ "+T(v)+" millions de « places » d'ancêtres. "+(g>=30?"C'est plus que tous les humains de l'époque ! ":"")+"L'explication : les mêmes personnes apparaissent de nombreuses fois dans ton arbre (des cousins éloignés se sont mariés entre eux). Tous les Européens d'aujourd'hui ont en grande partie les mêmes ancêtres."};
}});
add({key:"carremanquant",fam:"paradoxe",uses:["echelle"],outil:"la pente : 2/5 et 3/8 ne sont pas égales, donc l'« hypoténuse » n'est pas une droite.",
make(){
const c=pk(["du papier quadrillé","du carton quadrillé","une feuille de papier millimétré"]);
return{titre:"Le carreau qui disparaît",q:"Sur "+c+", on assemble 4 pièces (deux triangles rectangles, de côtés 8 et 3 puis 5 et 2, et deux pièces en L de 7 et 8 carreaux) en un grand « triangle » de 13 carreaux de base sur 5 de haut. En réarrangeant les mêmes pièces, il apparaît un trou d'un carreau !",
bet:{q:"D'où vient le trou ?",choices:["Les pièces se déforment","Le grand « triangle » n'en est pas un","Un carreau est caché sous une pièce"],good:1},
calc:{label:"Aire d'un vrai triangle de 13 sur 5 (en carreaux)",value:32.5,round:0.1},
reveal:"Les pièces font "+M("12 + 5 + 7 + 8 = 32")+" carreaux, mais un vrai triangle de 13 sur 5 aurait "+M("\\frac{13 \\cdot 5}{2} = 32{,}5")+" carreaux. Les pentes des deux petits triangles diffèrent : "+M("\\frac{3}{8} = 0{,}375")+" et "+M("\\frac{2}{5} = 0{,}4")+". Le « grand côté » est légèrement cassé, vers l'intérieur dans une figure, vers l'extérieur dans l'autre : la différence est le carreau manquant (P. Curry, 1953)."};
}});
add({key:"maquetteh0",sys:"CH",fam:"paradoxe",uses:["simil","vol"],outil:"les similitudes : réduire les longueurs d'un rapport k divise les volumes (et les masses) par k au cube.",
make(){
const[nom,s]=pk([["H0",87],["N",160],["0",45]]),Lm=Math.round((18500/ s)*10)/ 10,v=Math.round(84e6/ s**3);
return{titre:"La locomotive miniature",q:"Une locomotive Re 460 des CFF mesure "+M("18{,}5\\ \\text{m}")+" et pèse "+M("84\\ \\text{t}")+". Sa maquette à l'échelle « "+nom+" » ("+M("1\\,:\\,"+s)+") mesure "+M(N(Lm)+"\\ \\text{mm}")+". On imagine la maquette en métal plein, comme la vraie.",
bet:{q:"Combien pèserait-elle ?",choices:["environ "+M(N(Math.round(84000/ s)))+" kg (84 t divisé par "+s+")","quelques dizaines de kilos","moins d'un kilo"],good:2},
calc:{label:"Masse de la maquette en métal plein (en g, à l'unité)",value:v,round:1},
reveal:"Les longueurs sont divisées par "+s+", le volume par "+M(s+"^3 = "+N(s**3))+". "+M("84\\text{'}000\\text{'}000\\ \\text{g} \\div "+N(s**3)+" \\approx "+N(v))+" g. Diviser par "+s+" seulement donnerait "+T(Math.round(84000/ s))+" kg : c'est l'erreur la plus fréquente avec les agrandissements et les réductions."};
}});
add({key:"terrelisse",fam:"paradoxe",uses:["echelle"],outil:"l'échelle : on divise toutes les longueurs par le même nombre, les montagnes comme le diamètre de la Terre.",
make(){
const[obj,D]=pk([["une boule de billard",57.15],["une balle de tennis",67],["une balle de ping-pong",40]]),v=Math.round(((D*8.849)/ 12742)*1000)/ 1000;
return{titre:"La Terre est-elle lisse ?",q:"On réduit la Terre (diamètre "+M("12\\text{'}742\\ \\text{km}")+") à la taille d'"+obj+" de "+M(N(D)+"\\ \\text{mm}")+" de diamètre. L'Everest culmine à "+M("8\\text{'}849\\ \\text{m}")+".",
bet:{q:"Sur cette Terre réduite, sentirait-on l'Everest avec le doigt ?",choices:["Oui, comme une petite bosse","Non, c'est plus fin qu'un cheveu","Oui, comme un grain de sable"],good:1},
calc:{label:"Hauteur de l'Everest réduit (en mm, au millième)",value:v,round:0.001},
reveal:"Rapport de réduction : "+M("12\\text{'}742\\ \\text{km} \\to "+N(D)+"\\ \\text{mm}")+". Everest : "+M(N(D)+" \\cdot \\frac{8{,}849}{12\\text{'}742} \\approx "+N(v))+" mm. Un cheveu fait environ 0,07 mm d'épaisseur : à cette échelle, l'Everest serait plus fin qu'un cheveu, et la Terre aussi lisse qu'une balle. Les montagnes, vues de l'espace, ne sont qu'un très léger relief."};
}});
add({key:"bacteries",fam:"paradoxe",uses:["sci"],outil:"la notation scientifique : pour comparer deux grands nombres, on divise les mantisses et on soustrait les exposants.",
make(){
const[b,c]=pk([[3.8,3.0],[3.9,3.0],[3.8,3.1]]),v=Math.round((b/ c)*10)/ 10;
return{titre:"Plus de bactéries que de cellules ?",q:"Une étude de 2016 estime qu'un adulte compte environ "+M(N(b)+" \\cdot 10^{13}")+" bactéries (surtout dans l'intestin) et "+M(N(c)+" \\cdot 10^{13}")+" cellules humaines. Longtemps, les livres ont affirmé qu'il y avait 10 bactéries pour une cellule.",
bet:{q:"Combien y a-t-il de bactéries pour une cellule humaine ?",choices:["environ 10","à peu près autant","environ 1'000"],good:1},
calc:{label:"Nombre de bactéries par cellule humaine (au dixième)",value:v,round:0.1},
reveal:M("\\frac{"+N(b)+" \\cdot 10^{13}}{"+N(c)+" \\cdot 10^{13}} = \\frac{"+N(b)+"}{"+N(c)+"} \\approx "+N(v))+" : les puissances de 10 s'annulent. À peu près autant de bactéries que de cellules, et non 10 fois plus : le « 10 pour 1 » venait d'une estimation rapide de 1972, recopiée pendant 40 ans."};
}});
add({key:"majorite",fam:"paradoxe",uses:["diagr"],outil:"la moyenne : une seule valeur très basse tire la moyenne vers le bas, sans changer la médiane.",
make(){
const n=pk([8,10,12]);let notes,m,v;
let t=0;do{notes=Array.from({length:n-1},()=>pk([5,5.5,5.5,6]));notes.push(pk([1,1.5]));m=notes.reduce((a,b)=>a+b,0)/ n;v=notes.filter((x)=>x>m).length;}while(v<n-3&&++t<300);
const L=notes.slice().sort((a,b)=>a-b);
return{titre:"Tous au-dessus de la moyenne ?",q:"Notes d'un groupe de "+n+" élèves : "+L.map((x)=>N(x).replace("{,}",",")).join(" ; ")+". Le prof dit : « Bravo, presque tout le monde est au-dessus de la moyenne du groupe ! »",
bet:{q:"Est-ce possible ?",choices:["Non : la moitié est toujours au-dessous","Oui, c'est possible"],good:1},
calc:{label:"Nombre d'élèves au-dessus de la moyenne du groupe",value:v},
reveal:"Moyenne : "+M("\\frac{"+N(notes.reduce((a,b)=>a+b,0))+"}{"+n+"} \\approx "+N(m,2))+". "+v+" élèves sur "+n+" font mieux. La note très basse tire la moyenne vers le bas. C'est la <b>médiane</b> qui partage le groupe en deux moitiés, pas la moyenne."};
}});


add({key:"cubehumains",fam:"fermi",uses:["vol","sci"],outil:"le volume : total = nombre de personnes × volume d'une personne ; l'arête du cube est la racine cubique.",
make(){
const m=pk([60,62,65]),V=(8.1e9*m)/ 1000,c=Math.cbrt(V);
return{titre:"Toute l'humanité dans un cube",q:"Il y a 8,1 milliards d'humains, de "+M(m+"\\ \\text{kg}")+" en moyenne (enfants compris). Le corps humain a à peu près la masse volumique de l'eau : "+M("1\\ \\text{t}")+" par "+M("\\text{m}^3")+". On imagine tous les humains « fondus » dans un cube.",
bet:{q:"Quelle serait l'arête de ce cube ?",choices:["environ 8 m","environ 800 m","environ 80 km"],good:1},
calc:{label:"Arête du cube (en m)",value:Math.round(c),range:[Math.round(c*0.85),Math.round(c*1.15)]},
reveal:"Masse : "+M("8{,}1 \\cdot 10^9 \\cdot "+m+" \\approx "+N(+(8.1*m/ 100).toFixed(2))+" \\cdot 10^{11}\\ \\text{kg}")+", soit environ "+M(N(Math.round(V/ 1e6))+"\\ \\text{millions de m}^3")+". Arête : "+M("\\sqrt[3]{"+N(Math.round(V/ 1e6))+" \\cdot 10^6} \\approx "+N(Math.round(c)))+" m. Toute l'humanité tiendrait dans un cube moins haut que le Burj Khalifa (828 m)."};
}});
add({key:"pluiesuisse",sys:"CH",fam:"fermi",uses:["vol","sci"],outil:"le volume d'une « couche » : surface × hauteur, avec des unités converties en mètres.",
make(){
const h=pk([1.3,1.4,1.5]),V=41285e6*h,v=Math.round(V/ 1e9);
return{titre:"Toute la pluie d'une année",q:"La Suisse a une surface de "+M("41\\text{'}285\\ \\text{km}^2")+". En moyenne, il y tombe chaque année environ "+M(N(h*1000)+"\\ \\text{mm}")+" de pluie et de neige (fondue).",
bet:{q:"Ce volume d'eau, c'est…",choices:["environ un lac de montagne (0,1 km³)","des dizaines de km³","des milliers de km³"],good:1},
calc:{label:"Volume d'eau tombé en un an (en km³)",value:v,range:[Math.round(v*0.85),Math.round(v*1.15)]},
reveal:M(N(h*1000)+"\\ \\text{mm} = "+N(h)+"\\ \\text{m}")+" et "+M("41\\text{'}285\\ \\text{km}^2 = 4{,}1285 \\cdot 10^{10}\\ \\text{m}^2")+". Volume : "+M("4{,}1285 \\cdot 10^{10} \\cdot "+N(h)+" \\approx "+N(+(V/ 1e10).toFixed(2))+" \\cdot 10^{10}\\ \\text{m}^3")+", soit environ "+v+" km³ ("+M("1\\ \\text{km}^3 = 10^9\\ \\text{m}^3")+"). Une bonne partie s'évapore ; le reste part dans le Rhin, le Rhône, le Pô et le Danube : la Suisse est le château d'eau de l'Europe."};
}});
add({key:"riz",fam:"fermi",uses:["decdiv"],outil:"la division par un décimal : nombre de grains = masse totale ÷ masse d'un grain.",
make(){
const g=pk([0.02,0.025,0.03]),M0=pk([500,1000]),v=Math.round(M0/ g),obj=pk(["riz","riz basmati","riz pour risotto"]);
return{titre:"Les grains du paquet",q:"Un paquet de "+obj+" pèse "+M(N(M0)+"\\ \\text{g}")+". Sur une balance de précision, 100 grains pèsent "+M(N(100*g)+"\\ \\text{g}")+".",
bet:{q:"Combien de grains contient le paquet ?",choices:["quelques milliers","des dizaines de milliers","des millions"],good:1},
calc:{label:"Nombre de grains dans le paquet",value:v,range:[Math.round(v*0.9),Math.round(v*1.1)]},
reveal:"Un grain : "+M(N(100*g)+" \\div 100 = "+N(g))+" g. Grains : "+M(N(M0)+" \\div "+N(g)+" = "+N(v))+". Diviser par un nombre plus petit que 1 donne un résultat plus grand que la masse : il faut beaucoup de grains très légers pour faire un paquet."};
}});
add({key:"balles",fam:"fermi",uses:["volcone"],outil:"le volume de la boule (4/3 × π × r³) et la compacité : des boules empilées ne remplissent qu'environ 64 % de l'espace.",
make(){
const[Lr,lr,hr]=pk([[8,7,3],[9,7,3],[10,8,3]]),Vs=Lr*lr*hr,r=0.0335,Vb=(4/ 3)*Math.PI*r**3,v=Math.round((Vs*0.64)/ Vb/ 1000)*1000;
return{titre:"La classe pleine de balles",q:"Ta salle de classe mesure "+M(Lr+"\\ \\text{m}")+" sur "+M(lr+"\\ \\text{m}")+", "+M(hr+"\\ \\text{m}")+" de haut. On la remplit de balles de tennis (diamètre "+M("6{,}7\\ \\text{cm}")+"). Des balles entassées au hasard n'occupent qu'environ "+pc(64)+" de l'espace.",
bet:{q:"Combien de balles faut-il ?",choices:["des dizaines de milliers","des centaines de milliers","des dizaines de millions"],good:1},
calc:{label:"Nombre de balles (estimation)",value:v,range:[Math.round(v*0.8/ 1000)*1000,Math.round(v*1.2/ 1000)*1000]},
reveal:"Salle : "+M(Lr+" \\cdot "+lr+" \\cdot "+hr+" = "+Vs)+" m³. Une balle : "+M("\\frac{4}{3} \\pi \\cdot 0{,}0335^3 \\approx 0{,}000157")+" m³. Balles : "+M(Vs+" \\cdot 0{,}64 \\div 0{,}000157 \\approx "+N(v))+". La compacité de 64 % est celle d'un empilement au hasard ; bien rangées (comme les oranges au marché), on atteint 74 %."};
}});
add({key:"humanitedebout",sys:"CH",fam:"fermi",uses:["sci"],outil:"la notation scientifique et la conversion des aires : 1 km² = 1'000'000 m².",
make(){
const d=pk([2,3,4]),A=8.1e9/ d/ 1e6,v=Math.round(A/ 10)*10;
return{titre:"Toute l'humanité debout",q:"On réunit les 8,1 milliards d'humains debout, serrés comme dans un concert : "+d+" personnes par mètre carré. Le canton de Vaud mesure "+M("3\\text{'}212\\ \\text{km}^2")+", celui de Genève "+M("282\\ \\text{km}^2")+".",
bet:{q:"Quelle surface faut-il ?",choices:["toute l'Europe","un ou deux cantons suisses","toute la Suisse"],good:1},
calc:{label:"Surface nécessaire (en km², à la dizaine)",value:v,round:10},
reveal:M("8{,}1 \\cdot 10^9 \\div "+d+" \\approx "+N(+(8.1/ d).toFixed(2))+" \\cdot 10^9\\ \\text{m}^2")+", et "+M("1\\ \\text{km}^2 = 10^6\\ \\text{m}^2")+" : environ "+M(N(v))+" km². "+(v<=3212?"Toute l'humanité tiendrait dans le canton de Vaud !":"Un peu plus que le canton de Vaud, bien moins que la Suisse (41'285 km²).")+" La Terre n'est pas « pleine » de monde : c'est l'eau, la nourriture et l'énergie qui comptent."};
}});
add({key:"wikipedia",fam:"fermi",uses:["sci"],outil:"la notation scientifique et les conversions de durée : minutes → heures → jours → années.",
make(){
const mo=pk([500,600,700]),vit=pk([200,250]),min=(2.6e6*mo)/ vit,an=min/ 60/ 24/ 365,v=Math.round(an*10)/ 10;
return{titre:"Lire tout Wikipédia",q:"Wikipédia en français compte environ 2,6 millions d'articles. Hypothèse : "+mo+" mots par article en moyenne. Tu lis "+vit+" mots par minute, jour et nuit, sans pause.",
bet:{q:"Combien de temps te faudrait-il ?",choices:["quelques mois","une dizaine d'années","un millénaire"],good:1},
calc:{label:"Durée de lecture (en années)",value:v,range:[Math.round(v*0.85*10)/ 10,Math.round(v*1.15*10)/ 10]},
reveal:"Mots : "+M("2{,}6 \\cdot 10^6 \\cdot "+mo+" \\approx "+N(+(2.6*mo/ 1000).toFixed(2))+" \\cdot 10^9")+". Minutes : "+M("\\div "+vit)+", environ "+M(N(Math.round(min/ 1e5)/ 10)+"\\ \\text{millions}")+". En années : "+M("\\div 60 \\div 24 \\div 365 \\approx "+N(v))+". Et pendant ce temps, des milliers d'articles nouveaux s'écrivent chaque semaine…"};
}});
add({key:"eauvie",sys:"CH",fam:"fermi",uses:["vol"],outil:"les conversions de volume : 1 m³ = 1'000 L.",
make(){
const b=pk([1.5,2]),y=pk([80,85]),Lt=b*365*y,v=Math.round(Lt/ 1000);
return{titre:"Toute l'eau que tu boiras",q:"On boit environ "+M(N(b)+"\\ \\text{L}")+" par jour (boissons et soupes comprises). Une vie dure environ "+y+" ans.",
bet:{q:"Toute cette eau remplirait…",choices:["une baignoire","un camion-citerne","le lac Léman"],good:1},
calc:{label:"Volume bu en une vie (en m³)",value:v,range:[Math.round(v*0.85),Math.round(v*1.15)]},
reveal:M(N(b)+" \\cdot 365 \\cdot "+y+" = "+N(Lt))+" L, soit environ "+M(N(v))+" m³ ("+M("1\\ \\text{m}^3 = 1\\text{'}000\\ \\text{L}")+"). Un grand camion-citerne transporte environ 30 m³ : une vie de boissons tient dans un ou deux camions. Une baignoire, c'est environ "+M("0{,}2")+" m³."};
}});
add({key:"neigetoit",sys:"CH",fam:"fermi",uses:["vol"],outil:"le volume d'une couche (surface × épaisseur) et la masse volumique : masse = volume × masse volumique.",
make(){
const A=pk([80,100,120,150]),h=pk([0.3,0.5,0.8]),[q,rho]=pk([["fraîche et légère",100],["tassée",250],["mouillée",400]]),v=Math.round((A*h*rho)/ 100)/ 10;
return{titre:"Le poids de la neige sur le toit",q:"Un toit de chalet a une surface de "+M(A+"\\ \\text{m}^2")+". Il porte "+M(N(h*100)+"\\ \\text{cm}")+" de neige "+q+", dont un mètre cube pèse environ "+M(rho+"\\ \\text{kg}")+".",
bet:{q:"Quelle masse de neige le toit supporte-t-il ?",choices:["quelques dizaines de kilos","de quelques tonnes à quelques dizaines de tonnes","des milliers de tonnes"],good:1},
calc:{label:"Masse de la neige (en tonnes, au dixième)",value:v,range:[Math.round(v*0.9*10)/ 10,Math.round(v*1.1*10)/ 10]},
reveal:"Volume : "+M(A+" \\cdot "+N(h)+" = "+N(A*h))+" m³. Masse : "+M(N(A*h)+" \\cdot "+rho+" = "+N(A*h*rho))+" kg, soit "+M(N(v))+" t. C'est pour cela que les normes de construction en Suisse (SIA) imposent des charges de neige plus fortes en montagne, et qu'on déneige certains toits après de grosses chutes."};
}});
add({key:"atome",fam:"fermi",uses:["sci"],outil:"la notation scientifique et l'échelle : le noyau est environ 100'000 fois plus petit que l'atome (10^-15 m contre 10^-10 m).",
make(){
const[obj,d]=pk([["d'un petit pois",0.008],["d'une balle de tennis",0.067],["d'un ballon de football",0.22],["d'une pièce de 1 CHF",0.0232]]),v=Math.round(d*1e5/ 100)/ 10;
return{titre:"Un atome agrandi",q:"Un atome mesure environ "+M("10^{-10}\\ \\text{m}")+", son noyau environ "+M("10^{-15}\\ \\text{m}")+". On agrandit l'atome jusqu'à ce que son noyau ait la taille "+obj+" ("+M(N(d*100)+"\\ \\text{cm}")+").",
bet:{q:"Quelle serait alors la taille de l'atome ?",choices:["celle d'une salle de classe","celle d'un stade","celle d'une ville, voire plus"],good:d>=0.02?2:1},
calc:{label:"Diamètre de l'atome agrandi (en km, au dixième)",value:v,range:[Math.round(v*0.9*10)/ 10,Math.round(v*1.1*10)/ 10]},
reveal:"Rapport : "+M("\\frac{10^{-10}}{10^{-15}} = 10^5 = 100\\text{'}000")+". Atome : "+M(N(d)+"\\ \\text{m} \\cdot 10^5 = "+N(d*1e5)+"\\ \\text{m}")+", soit "+N(v).replace("{,}",",")+" km. Entre le noyau et les électrons : du vide. La matière « pleine » est presque entièrement vide."};
}});


add({key:"loupchevre",fam:"enigme",uses:[],outil:"la logique : on liste les états possibles et on évite les situations interdites.",
make(){
const[[a,A],[b,B],[c,C]]=pk([[["un loup","le loup"],["une chèvre","la chèvre"],["un chou","le chou"]],[["un renard","le renard"],["une poule","la poule"],["un sac de grains","les grains"]],[["un chat","le chat"],["une souris","la souris"],["un fromage","le fromage"]]]);
return{titre:"Le passeur et sa barque",q:"Un passeur doit faire traverser une rivière à "+a+", "+b+" et "+c+". Sa barque ne peut porter que lui et un seul passager. S'ils restent seuls sans lui, "+A+" mange "+B+", et "+B+" mange "+C+".",
bet:{q:"Est-ce possible ?",choices:["Non, impossible","Oui, en ramenant parfois un passager","Oui, en 3 traversées"],good:1},
calc:{label:"Nombre minimal de traversées (aller ou retour comptent chacun pour une)",value:7},
reveal:"1) "+B+" à l'aller ; 2) retour à vide ; 3) "+A+" à l'aller ; 4) retour <b>avec "+B+"</b> ; 5) "+C+" à l'aller ; 6) retour à vide ; 7) "+B+" à l'aller. 7 traversées. L'idée : ramener un passager en arrière. Cette énigme a plus de 1'200 ans (Alcuin d'York, vers 800)."};
}});
const gcd2=(a,b)=>(b?gcd2(b,a%b):a);
add({key:"carrelage",fam:"enigme",uses:["arith"],outil:"le PGDC : le plus grand carreau carré qui pave exactement un rectangle a pour côté le PGDC des deux dimensions.",
make(){
let a,b,g;do{g=pk([15,20,25,30,40]);a=g*R.int(4,12);b=g*R.int(3,9);}while(a===b||gcd2(a,b)!==g||a>500||b>400);
const v=(a/ g)*(b/ g);
return{titre:"Le plus grand carreau",q:"Le sol d'une salle de bains est un rectangle de "+M(a+"\\ \\text{cm}")+" sur "+M(b+"\\ \\text{cm}")+". On veut le couvrir de carreaux carrés tous pareils, sans en couper aucun, et les plus grands possible.",
bet:{q:"Le côté du carreau, c'est…",choices:["le PPMC des deux dimensions","le PGDC des deux dimensions","la différence des deux dimensions"],good:1},
calc:{label:"Nombre de carreaux nécessaires",value:v},
reveal:"Le côté doit diviser "+a+" et "+b+" : le plus grand est "+M("\\text{PGDC}("+a+" ; "+b+") = "+g)+" cm. Carreaux : "+M((a/ g)+" \\cdot "+(b/ g)+" = "+v)+"."};
}});
add({key:"nim",fam:"enigme",uses:[],outil:"la stratégie gagnante : se ramener à un multiple de 4, plus 1, à chaque tour.",
make(){
let n;do n=R.int(13,25);while(![2,3].includes((n-1)%4));
const v=(n-1)%4;
return{titre:"Les bâtonnets",q:"Jeu des bâtonnets (comme à Fort Boyard) : il y a "+n+" bâtonnets. Chacun à son tour, on en retire 1, 2 ou 3. Celui qui prend le dernier bâtonnet a perdu. Tu commences.",
bet:{q:"Existe-t-il un coup gagnant à coup sûr dès le départ ?",choices:["Non, c'est de la chance","Oui, si on joue bien ensuite"],good:1},
calc:{label:"Combien de bâtonnets dois-tu retirer au premier coup ?",value:v},
reveal:"Il faut laisser à l'adversaire 1 bâtonnet à la fin, donc 5, 9, 13, 17, 21… (un multiple de 4, plus 1). "+M(n+" - "+v+" = "+(n-v))+" : retire "+v+". Ensuite, s'il en prend "+M("k")+", prends "+M("4 - k")+" : il restera toujours un multiple de 4, plus 1, jusqu'au dernier, pour lui."};
}});
add({key:"cubepeint",fam:"enigme",uses:[],outil:"le dénombrement dans l'espace : sommets (8), arêtes (12), faces (6) et intérieur d'un cube.",
make(){
const n=R.int(3,8),k=n===3?pk([1,2,3]):pk([0,1,2,3]),v=[(n-2)**3,6*(n-2)**2,12*(n-2),8][k];
const lab=["aucune face peinte","exactement une face peinte","exactement deux faces peintes","trois faces peintes"][k];
return{titre:"Le cube peint",q:"On peint en rouge toute la surface d'un grand cube, puis on le découpe en "+M(n+" \\cdot "+n+" \\cdot "+n+" = "+n**3)+" petits cubes identiques.",
bet:{q:"Les petits cubes avec trois faces peintes se trouvent…",choices:["aux sommets","au milieu des arêtes","au centre des faces"],good:0},
calc:{label:"Nombre de petits cubes avec "+lab,value:v},
reveal:"Sommets : 8 cubes à trois faces. Arêtes : "+M("12 \\cdot ("+n+" - 2) = "+12*(n-2))+" cubes à deux faces. Faces : "+M("6 \\cdot ("+n+" - 2)^2 = "+6*(n-2)**2)+" cubes à une face. Intérieur : "+M("("+n+" - 2)^3 = "+(n-2)**3)+" cubes sans peinture. Vérification : "+M("8 + "+12*(n-2)+" + "+6*(n-2)**2+" + "+(n-2)**3+" = "+n**3)+"."};
}});
add({key:"palindromes",fam:"enigme",uses:[],outil:"le dénombrement : un palindrome est fixé par sa première moitié ; on multiplie les choix de chaque chiffre.",
make(){
const d=pk([3,4,5,6]),h=Math.ceil(d/ 2),v=9*10**(h-1),ex={3:"353",4:"2112",5:"12321",6:"456654"}[d];
return{titre:"Les nombres palindromes",q:"Un palindrome se lit pareil dans les deux sens, comme "+ex+" ou « kayak ». On cherche tous les nombres palindromes de "+d+" chiffres (le premier chiffre n'est pas 0).",
bet:{q:"Il y a plus de palindromes à 4 chiffres qu'à 3 chiffres…",choices:["Vrai","Faux : il y en a autant"],good:1},
calc:{label:"Nombre de palindromes à "+d+" chiffres",value:v},
reveal:"Il suffit de choisir les "+h+" premiers chiffres, les autres sont imposés (miroir). Premier chiffre : 9 choix (1 à 9) ; "+(h>1?"les "+(h-1)+" suivants : 10 choix chacun. ":"")+M("9"+" \\cdot 10".repeat(h-1)+" = "+N(v))+". Pour 3 et 4 chiffres, c'est 90 dans les deux cas : le chiffre du milieu « double » ne donne pas de choix supplémentaire."};
}});
add({key:"horlogefausse",fam:"enigme",uses:["prop"],outil:"la proportionnalité : le retard grandit de façon régulière ; une horloge à aiguilles redevient juste avec 12 h de retard.",
make(){
const m=pk([2,3,4,5,6]),v=r6(720/ m/ 24);
return{titre:"L'horloge qui retarde",q:"Une horloge à aiguilles prend "+m+" minutes de retard chaque heure. On la règle à l'heure exacte, puis on ne la touche plus.",
bet:{q:"Montrera-t-elle de nouveau l'heure exacte un jour ?",choices:["Jamais","Oui, quand le retard atteindra 12 heures","Oui, quand le retard atteindra 24 heures"],good:1},
calc:{label:"Au bout de combien de jours ? (au dixième)",value:v,round:0.1},
reveal:"Les aiguilles font le tour du cadran en 12 h : un retard de "+M("12\\ \\text{h} = 720\\ \\text{min}")+" ne se voit pas. "+M("720 \\div "+m+" = "+720/ m)+" heures, soit "+M(720/ m+" \\div 24 = "+N(v))+" jours. Une horloge arrêtée, elle, est juste deux fois par jour !"};
}});
add({key:"casiers",fam:"enigme",uses:[],outil:"les diviseurs : un nombre a un nombre impair de diviseurs seulement s'il est un carré parfait.",
make(){
const n=pk([100,200,300,500,1000]),v=Math.floor(Math.sqrt(n));
return{titre:"Les casiers de l'école",q:"Un couloir compte "+n+" casiers fermés, numérotés de 1 à "+n+". L'élève 1 ouvre tous les casiers. L'élève 2 change l'état (ouvre ou ferme) des casiers 2, 4, 6… L'élève 3 change l'état des casiers 3, 6, 9… et ainsi de suite jusqu'à l'élève "+n+".",
bet:{q:"À la fin, les casiers ouverts sont…",choices:["environ la moitié","les nombres premiers","les carrés parfaits"],good:2},
calc:{label:"Nombre de casiers ouverts à la fin",value:v},
reveal:"Le casier "+M("k")+" change d'état une fois par diviseur de "+M("k")+". Les diviseurs vont par paires "+M("(d ; k \\div d)")+", sauf pour un carré parfait ("+M("6 \\cdot 6 = 36")+") : seuls les carrés ont un nombre impair de diviseurs et restent ouverts. Carrés jusqu'à "+n+" : "+M("1^2, 2^2, \\ldots, "+v+"^2")+", donc "+v+" casiers."};
}});
add({key:"joursemaine",fam:"enigme",uses:[],outil:"la division euclidienne : tous les 7 jours, on retrouve le même jour de la semaine ; seul le reste compte.",
make(){
const J=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];let d0,n,v;
do{d0=R.int(0,6);n=R.int(100,999);v=((d0+n)%7)+1;}while(v===1||n%7===0);
return{titre:"Quel jour dans "+n+" jours ?",q:"Aujourd'hui, c'est "+J[d0]+". Ton correspondant au Japon t'écrit : « Je viens te voir dans exactement "+n+" jours ! »",
bet:{q:"Faut-il un calendrier pour trouver le jour de la semaine ?",choices:["Oui, c'est trop loin","Non, une division suffit"],good:1},
calc:{label:"Jour de son arrivée (1 = lundi, 2 = mardi, …, 7 = dimanche)",value:v},
reveal:M(n+" = 7 \\cdot "+Math.floor(n/ 7)+" + "+(n%7))+" : "+Math.floor(n/ 7)+" semaines entières (on retombe sur un "+J[d0]+"), puis "+(n%7)+" jour"+(n%7>1?"s":"")+" de plus : ce sera un "+J[v-1]+" ("+v+")."};
}});
add({key:"poisson",fam:"enigme",uses:["eq1"],outil:"une équation du premier degré : on nomme l'inconnue (le corps), on traduit chaque phrase, on résout.",
make(){
const h=pk([6,8,9,10,12]),c=4*h,qu=3*h,v=8*h,an=pk(["poisson","lézard","serpent de mer"]);
return{titre:"La longueur du "+an,q:"La tête d'un "+an+" mesure "+M(h+"\\ \\text{cm}")+". Sa queue mesure autant que la tête plus la moitié du corps. Son corps mesure autant que la tête et la queue réunies.",
bet:{q:"Le "+an+" mesure…",choices:["environ 3 fois la tête","environ 5 fois la tête","8 fois la tête"],good:2},
calc:{label:"Longueur totale (en cm)",value:v},
reveal:"Corps "+M("x")+" : queue "+M("= "+h+" + \\frac{x}{2}")+", et "+M("x = "+h+" + "+h+" + \\frac{x}{2}")+", donc "+M("\\frac{x}{2} = "+2*h)+" et "+M("x = "+c)+" cm. Queue : "+M(h+" + "+2*h+" = "+qu)+" cm. Total : "+M(h+" + "+c+" + "+qu+" = "+v)+" cm (énigme de Sam Loyd, 1914)."};
}});
add({key:"fruits",fam:"enigme",uses:["sys2"],outil:"un système de deux équations : en additionnant et en soustrayant les pesées, on isole chaque fruit.",
make(){
let x,y;do{x=pk([150,160,180,200]);y=pk([120,140,220,240,250]);}while(x===y);
const fem=(f)=>["poire","orange","mangue","pomme"].includes(f),A=2*x+y,B=x+2*y,[f1,f2]=pk([["pomme","poire"],["orange","kiwi"],["mangue","avocat"]]);
return{titre:"Les fruits sur la balance",q:"Sur une balance de cuisine : 2 "+f1+"s et 1 "+f2+" pèsent "+M(A+"\\ \\text{g}")+" ; 1 "+f1+" et 2 "+f2+"s pèsent "+M(B+"\\ \\text{g}")+". "+(fem(f1)?"Toutes les ":"Tous les ")+f1+"s ont la même masse, "+(fem(f2)?"toutes les ":"tous les ")+f2+"s aussi.",
bet:{q:"Peut-on trouver la masse d'un seul fruit ?",choices:["Non, il manque une pesée","Oui, avec ces deux pesées"],good:1},
calc:{label:"Masse d'un"+(["poire","orange","mangue","pomme"].includes(f2)?"e ":" ")+f2+" (en g)",value:y},
reveal:"Les deux pesées ensemble : 3 "+f1+"s et 3 "+f2+"s = "+M(A+B)+" g, donc un de chaque : "+M(N((A+B)/ 3))+" g. Pesée 2 moins ce couple : "+M(B+" - "+(A+B)/ 3+" = "+y)+" g pour un"+(["poire","orange","mangue","pomme"].includes(f2)?"e ":" ")+f2+", et "+M(N((A+B)/ 3)+" - "+y+" = "+x)+" g pour "+(["poire","orange","mangue","pomme"].includes(f1)?"une ":"un ")+f1+"."};
}});


add({key:"pise",fam:"quotidien",uses:["trigo"],outil:"la trigonométrie : décalage du sommet = hauteur × sinus de l'angle d'inclinaison.",
make(){
const[t,H,a]=pk([["la tour de Pise en 1990",56,5.5],["la tour de Pise aujourd'hui",56,3.97],["l'église de Suurhusen (Allemagne)",27.37,5.19]]),v=Math.round(H*Math.sin((a*Math.PI)/ 180)*100)/ 100;
return{titre:"La tour qui penche",q:"Pour "+t+" : hauteur "+M(N(H)+"\\ \\text{m}")+", inclinaison de "+M(N(a)+"°")+" par rapport à la verticale.",
bet:{q:"Le sommet est décalé de combien par rapport à la base ?",choices:["quelques centimètres","quelques mètres","une dizaine de mètres"],good:1},
calc:{label:"Décalage horizontal du sommet (en m, au centième)",value:v,round:0.01},
reveal:"Dans le triangle rectangle formé par la tour, la verticale et le sol : "+M("d = "+N(H)+" \\cdot \\sin("+N(a)+"°) \\approx "+N(v))+" m. Entre 1990 et 2001, des ingénieurs ont retiré de la terre sous le côté haut de la tour de Pise : elle s'est redressée d'environ 40 cm au sommet, et elle penche toujours."};
}});
add({key:"pouce",fam:"quotidien",uses:["thales"],outil:"le théorème de Thalès : bras tendu et écart des yeux forment un triangle semblable à celui formé par la distance et le « saut » du pouce.",
make(){
const bras=pk([60,65,70]),yeux=pk([6,6.5,7]),[obj,w,f]=pk([["voitures",4.5,1],["bus",12,0],["maisons",10,1]]),k=pk([2,3,4]),v=Math.round(((k*w*bras)/ yeux)*10)/ 10;
return{titre:"Mesurer une distance avec le pouce",q:"Bras tendu, pouce levé, tu fermes un œil puis l'autre : ton pouce « saute » de "+k+" "+obj+(f?" alignées":" alignés")+" au loin (environ "+M(N(w)+"\\ \\text{m}")+(f?" chacune). ":" chacun). ")+"Ton bras mesure "+M(bras+"\\ \\text{cm}")+" de l'œil au pouce, et tes yeux sont écartés de "+M(N(yeux)+"\\ \\text{cm}")+".",
bet:{q:"Cette méthode permet-elle d'estimer la distance ?",choices:["Non, il faut un télémètre","Oui : distance ≈ 10 fois le saut","Oui : distance ≈ 2 fois le saut"],good:1},
calc:{label:"Distance jusqu'aux "+obj+" (en m, au dixième)",value:v,round:0.1},
reveal:"Saut : "+M(k+" \\cdot "+N(w)+" = "+N(k*w))+" m. Les deux triangles (yeux–pouce et pouce–"+obj+") sont semblables : "+M("\\frac{D}{"+N(k*w)+"} = \\frac{"+bras+"}{"+N(yeux)+"}")+", donc "+M("D \\approx "+N(v))+" m. Le rapport bras / écart des yeux vaut environ 10 chez presque tout le monde : distance ≈ 10 fois le saut."};
}});

add({key:"moule",fam:"quotidien",uses:["disque"],outil:"l'aire du disque : la quantité suit l'aire, donc le carré du diamètre, pas le diamètre lui-même.",
make(){
const a=pk([18,20,22]),b=a+pk([4,6,8]),f=r6((b/ a)**2),v=Math.round((f-1)*100),d=Math.round(((b-a)/ a)*100);
return{titre:"Le grand moule",q:"Une recette de gâteau est prévue pour un moule rond de "+M(N(a)+"\\ \\text{cm}")+" de diamètre. Tu n'as qu'un moule de "+M(N(b)+"\\ \\text{cm}")+", et tu veux la même épaisseur de gâteau.",
bet:{q:"Le diamètre augmente d'environ "+pc(d)+". Les ingrédients doivent augmenter…",choices:["d'environ "+pc(d)+" aussi","de nettement plus que "+pc(d),"de nettement moins que "+pc(d)],good:1},
calc:{label:"Augmentation des ingrédients (en %, à l'unité)",value:v,round:1},
reveal:"La quantité de pâte suit l'aire du disque, "+M("\\pi r^2")+" : elle est multipliée par "+M("\\left(\\frac{"+b+"}{"+a+"}\\right)^2 \\approx "+N(f,2))+", soit environ "+pc(v)+" de plus. Quand les longueurs augmentent d'un facteur k, les aires augmentent de k²."};
}});
add({key:"echelle4",fam:"quotidien",uses:["pyth"],outil:"le théorème de Pythagore : l'échelle est l'hypoténuse, le mur et le sol les deux autres côtés.",
make(){
const L=pk([3,4,5,6,8]),d=L/ 4,h=Math.round(Math.sqrt(L*L-d*d)*100)/ 100;
return{titre:"La règle du quart",q:"Règle de sécurité : le pied d'une échelle doit être à environ un quart de sa longueur du mur. Ton échelle mesure "+M(N(L)+"\\ \\text{m}")+" ; tu poses donc son pied à "+M(N(d)+"\\ \\text{m}")+" du mur.",
bet:{q:"Jusqu'où l'échelle monte-t-elle sur le mur ?",choices:["Environ les trois quarts de sa longueur","Presque toute sa longueur","À peu près la moitié de sa longueur"],good:1},
calc:{label:"Hauteur atteinte sur le mur (en m, au centième)",value:h,round:0.01},
reveal:"Pythagore : "+M("h = \\sqrt{"+N(L)+"^2 - "+N(d)+"^2} = \\sqrt{"+N(L*L-d*d)+"} \\approx "+N(h))+" m, soit environ "+pc(Math.round((h/ L)*100))+" de la longueur de l'échelle. Écarter le pied d'un quart ne fait presque rien perdre en hauteur."};
}});
add({key:"autoroute",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : durée = distance ÷ vitesse ; rouler un peu plus vite fait gagner bien peu de temps sur un trajet court.",
make(){
const d=pk([30,40,45,60]),t1=(d/ 110)*60,t2=(d/ 120)*60,v=Math.round((t1-t2)*10)/ 10;
return{titre:"Rouler plus vite",q:"Sur un trajet de "+M(N(d)+"\\ \\text{km}")+", une conductrice hésite entre rouler à "+M("110\\ \\text{km/h}")+" ou à "+M("120\\ \\text{km/h}")+" (vitesses constantes).",
bet:{q:"En roulant à 120 au lieu de 110, elle gagne environ…",choices:["10 minutes","5 minutes","moins de 3 minutes"],good:2},
calc:{label:"Temps gagné (en minutes, au dixième)",value:v,round:0.1},
reveal:"À 110 : "+M("\\frac{"+d+"}{110} \\cdot 60 \\approx "+N(t1,1))+" min. À 120 : "+M("\\frac{"+d+"}{120} \\cdot 60 = "+N(t2,1))+" min. Gain : environ "+T(v)+" min, alors que la consommation d'essence et le risque d'accident, eux, augmentent nettement."};
}});
add({key:"bougies",fam:"enigme",uses:[],outil:"la somme 1 + 2 + … + n = n(n + 1) ÷ 2, l'astuce du petit Gauss : on associe le premier et le dernier, le deuxième et l'avant-dernier…",
make(){
const n=pk([11,12,13,14,15,16]),v=(n*(n+1))/ 2;
return{titre:"Toutes les bougies",q:"À chaque anniversaire, depuis le premier, on souffle autant de bougies que son âge. Le jour de tes "+n+" ans, tu te demandes combien de bougies tu as soufflées en tout.",
bet:{q:"En tout, depuis tes 1 an, tu as soufflé…",choices:["moins de 100 bougies","entre 100 et 130 bougies","plus de 130 bougies"],good:v<100?0:v<=130?1:2},
calc:{label:"Nombre total de bougies",value:v},
reveal:M("1 + 2 + \\dots + "+n)+" : on associe 1 et "+n+", 2 et "+(n-1)+"… chaque paire vaut "+(n+1)+". Les "+n+" nombres forment "+T(n/ 2)+" paires de ce genre : "+M("\\frac{"+n+" \\cdot "+(n+1)+"}{2} = "+N(v))+" bougies."};
}});
add({key:"batterie",fam:"quotidien",uses:["prop"],outil:"la proportionnalité par morceaux : la charge est régulière jusqu'à 80 %, puis bien plus lente.",
make(){
const a=pk([40,48,60]),b=pk([30,40,45]),m1=(50*a)/ 80,m2=(30*a)/ 80+b,v=Math.round(m2*10)/ 10;
return{titre:"Les derniers 20 %",q:"Un téléphone charge régulièrement de 0 % à 80 % en "+M(N(a)+"\\ \\text{min}")+". Pour protéger la batterie, il ralentit ensuite : de 80 % à 100 %, il met "+M(N(b)+"\\ \\text{min}")+".",
bet:{q:"Passer de 50 % à 100 % prend…",choices:["autant de temps que de 0 % à 50 %","plus de temps que de 0 % à 50 %","moins de temps que de 0 % à 50 %"],good:1},
calc:{label:"Durée de la charge de 50 % à 100 % (en minutes, au dixième)",value:v,round:0.1},
reveal:"Jusqu'à 80 %, chaque % prend "+M("\\frac{"+a+"}{80}")+" min : de 0 % à 50 %, "+M("50 \\cdot \\frac{"+a+"}{80} = "+N(m1,1))+" min. De 50 % à 100 % : "+M("30 \\cdot \\frac{"+a+"}{80} + "+b+" = "+N(v,1))+" min, bien plus. D'où le conseil : un téléphone se recharge vite… jusqu'à 80 %."};
}});
add({key:"film24",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : nombre d'images = images par seconde × durée en secondes (on convertit d'abord les heures).",
make(){
const[f,lab]=pk([[24,"un film de cinéma, à 24 images par seconde"],[25,"un film à la télévision européenne, à 25 images par seconde"],[30,"une vidéo de téléphone, à 30 images par seconde"]]),m=pk([90,100,110,120]),v=f*m*60;
return{titre:"Toutes ces images",q:"Une vidéo n'est qu'une suite d'images fixes qui défilent très vite. Tu regardes "+lab+", qui dure "+M(N(m)+"\\ \\text{min}")+".",
bet:{q:"Combien d'images fixes as-tu vues ?",choices:["Environ "+T(Math.round(v/ 10000)*1000),"Environ "+T(Math.round(v/ 1000)*1000),"Environ "+T(Math.round(v/ 100)*1000)],good:1},
calc:{label:"Nombre d'images",value:v},
reveal:M(N(m)+"\\ \\text{min} = "+N(m*60)+"\\ \\text{s}")+", donc "+M(N(f)+" \\cdot "+N(m*60)+" = "+N(v))+" images. Ton cerveau les fond en un mouvement continu."};
}});
add({key:"mp3",fam:"quotidien",uses:["decmul"],outil:"les unités du numérique : 1 octet = 8 bits, et un débit en kilobits par seconde se multiplie par la durée.",
make(){
const k=pk([128,160,192,256,320]),s=pk([150,180,210,240]),v=Math.round((k*1000*s)/ 8/ 1e6*100)/ 100;
return{titre:"Le poids d'une chanson",q:"Une chanson de "+M(N(Math.floor(s/ 60))+"\\ \\text{min}\\ "+(s%60?N(s%60)+"\\ \\text{s}":""))+" est enregistrée en MP3 à "+M(N(k)+"\\ \\text{kbit/s}")+" (kilobits par seconde). 1 octet = 8 bits ; 1 Mo = "+M("1\\text{'}000\\text{'}000")+" octets.",
bet:{q:"Quelle place prend-elle environ ?",choices:["Quelques dixièmes de Mo","Quelques Mo","Quelques dizaines de Mo"],good:1},
calc:{label:"Taille du fichier (en Mo, au centième)",value:v,round:0.01},
reveal:M(N(k)+"\\ \\text{kbit/s} \\cdot "+N(s)+"\\ \\text{s} = "+N(k*s)+"\\ \\text{kbit}")+", soit "+M(N(k*s*1000)+" \\div 8 = "+N(k*s*125))+" octets, environ "+T(v)+" Mo. Le piège : les bits et les octets, qui diffèrent d'un facteur 8."};
}});
add({key:"montre",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : un petit écart régulier, multiplié par un grand nombre de jours, devient grand.",
make(){
let s,j;do{s=pk([2,3,5,8,10]);j=pk([30,90,365]);}while(s*j<120);const v=Math.round(((s*j)/ 60)*10)/ 10;
return{titre:"La montre qui retarde",q:"Une montre mécanique retarde de "+M(N(s)+"\\ \\text{s}")+" par jour. Personne ne la remet à l'heure pendant "+(j===365?"un an (365 jours)":M(N(j))+" jours")+".",
bet:{q:"À la fin, quel est son retard ?",choices:["Moins d'une minute","Quelques minutes, voire plus","Plus d'une heure"],good:s*j>3600?2:1},
calc:{label:"Retard total (en minutes, au dixième)",value:v,round:0.1},
reveal:M(N(s)+" \\cdot "+N(j)+" = "+N(s*j))+" s, soit "+M(N(s*j)+" \\div 60 \\approx "+N(v))+" min. Les montres certifiées « chronomètre » ne doivent pas s'écarter de plus de quelques secondes par jour."};
}});

add({key:"deuxenfants",fam:"paradoxe",uses:["proba"],outil:"les probabilités : on liste toutes les issues également probables, puis on ne garde que celles qui respectent l'information donnée.",
make(){
const n=pk([2,3]),tot=2**n-1,v=Math.round((1000/ tot))/ 10;
return{titre:"Au moins une fille",q:"Une famille a "+n+" enfants. On sait seulement qu'il y a <b>au moins une fille</b> parmi eux. On suppose que chaque enfant est une fille ou un garçon avec la même probabilité, indépendamment des autres.",
bet:{q:"Quelle est la probabilité que "+(n===2?"les deux soient des filles":"les trois soient des filles")+" ?",choices:[n===2?"Une chance sur deux":"Une chance sur quatre",n===2?"Une chance sur trois":"Une chance sur sept",n===2?"Une chance sur quatre":"Une chance sur huit"],good:1},
calc:{label:"Probabilité (en %, au dixième)",value:v,round:0.1},
reveal:"Il y a "+M("2^{"+n+"} = "+(2**n))+" issues également probables ("+(n===2?"FF, FG, GF, GG":"FFF, FFG, FGF, GFF, FGG, GFG, GGF, GGG")+"). « Au moins une fille » élimine seulement "+(n===2?"GG":"GGG")+" : il en reste "+tot+", dont une seule avec que des filles. Probabilité : "+M("\\frac{1}{"+tot+"} \\approx "+N(v/ 100,3))+", soit "+pc(v)+". L'information « au moins une » change tout."};
}});
add({key:"sangjour",fam:"fermi",uses:["decmul"],outil:"la multiplication : volume par battement × battements par minute × minutes par jour.",
make(){
const ml=pk([60,70,80]),b=pk([60,70,80]),v=Math.round((ml*b*1440)/ 1000);
return{titre:"La pompe infatigable",q:"À chaque battement, ton cœur envoie environ "+M(N(ml)+"\\ \\text{mL}")+" de sang dans ton corps. Au repos, il bat environ "+b+" fois par minute.",
bet:{q:"Combien de sang ton cœur pompe-t-il en une journée ?",choices:["Environ une baignoire (quelques centaines de litres)","Plusieurs milliers de litres","Quelques dizaines de litres"],good:1},
calc:{label:"Volume pompé en 24 h (en litres)",value:v,range:[Math.round(v*0.9),Math.round(v*1.1)]},
reveal:"Par minute : "+M(N(ml)+" \\cdot "+b+" = "+N(ml*b))+" mL. Par jour (1'440 minutes) : "+M(N(ml*b)+" \\cdot 1\\text{'}440 = "+N(ml*b*1440))+" mL, soit environ "+T(v)+" L. Pourtant, ton corps ne contient que 5 litres de sang environ : c'est toujours le même qui tourne, plus de mille fois par jour !"};
}});
add({key:"rectangles",fam:"enigme",uses:[],outil:"le dénombrement : un rectangle est choisi par 2 lignes verticales et 2 lignes horizontales du quadrillage.",
make(){
const[c,l]=pk([[2,2],[3,2],[3,3],[4,2],[4,3]]),C=((c+1)*c)/ 2,L=((l+1)*l)/ 2,v=C*L;
return{titre:"Combien de rectangles ?",q:"On dessine un quadrillage de "+c+" cases de large et "+l+" cases de haut. On compte <b>tous</b> les rectangles qu'on peut voir, petits et grands (une case seule, deux cases côte à côte, le grand rectangle entier…).",
bet:{q:"Combien y en a-t-il ?",choices:["Autant que de cases : "+c*l,"Un peu plus que de cases","Bien plus que le double du nombre de cases"],good:2},
calc:{label:"Nombre total de rectangles",value:v},
reveal:"Un rectangle est déterminé par 2 des "+(c+1)+" lignes verticales ("+C+" choix) et 2 des "+(l+1)+" lignes horizontales ("+L+" choix) : "+M(N(C)+" \\cdot "+N(L)+" = "+N(v))+" rectangles. Les carrés comptent aussi : un carré est un rectangle !"};
}});
add({key:"verreocean",fam:"paradoxe",uses:["sci"],outil:"la notation scientifique : comparer deux nombres gigantesques en comparant leurs exposants.",
make(){
const mL=pk([200,250,300]),mol=(mL/ 18)*6.02e23,e=Math.floor(Math.log10(mol)),verres=1.3e21/(mL/ 1000),ev=Math.floor(Math.log10(verres));
return{titre:"Un verre contre l'océan",q:"Un verre contient "+M(N(mL)+"\\ \\text{mL}")+" d'eau, soit environ "+M(N(mL/ 18,1)+"\\ \\text{moles}")+" de molécules (une mole = "+M("6{,}02 \\cdot 10^{23}")+" molécules). Les océans contiennent environ "+M("1{,}3 \\cdot 10^{21}")+" litres d'eau.",
bet:{q:"Qu'y a-t-il le plus ?",choices:["De verres d'eau dans les océans","De molécules d'eau dans un seul verre","À peu près autant des deux"],good:1},
calc:{label:"Molécules dans le verre : écris-les sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:"Molécules : "+M(N(mL/ 18,1)+" \\cdot 6{,}02 \\cdot 10^{23} \\approx "+N(mol/ 10**e,1)+" \\cdot 10^{"+e+"}")+". Verres dans les océans : "+M("1{,}3 \\cdot 10^{21} \\div "+N(mL/ 1000)+" \\approx "+N(verres/ 10**ev,1)+" \\cdot 10^{"+ev+"}")+". Il y a environ "+(e-ev===3?"mille":"des milliers de")+" fois plus de molécules dans un verre que de verres dans les océans !"};
}});
add({key:"cups",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : convertir une unité de mesure, c'est multiplier par un coefficient fixe (1 cup ≈ 2,4 dL).",
make(){
const[q,ing]=pk([[1.5,"de farine"],[0.75,"de sucre"],[2,"de lait"],[1.25,"de flocons d'avoine"],[0.5,"d'huile"]]),v=Math.round(q*2.4*100)/ 100;
return{titre:"La recette américaine",q:"Une recette américaine de pancakes demande "+M(N(q))+" cup "+ing+". Une « cup » est une tasse de mesure d'environ "+M("2{,}4\\ \\text{dL}")+". Ton verre doseur est gradué en décilitres.",
bet:{q:"Combien de décilitres faut-il mesurer ?",choices:["Le même nombre : "+N(q)+" dL","Environ "+Math.round(q*2.4)+" à "+(Math.round(q*2.4)+1)+" dL","Plus de "+Math.round(q*2.4*4)+" dL"].map((s)=>s.replace("{,}",",")),good:1},
calc:{label:"Quantité à mesurer (en dL, au centième)",value:v,round:0.01},
reveal:M(N(q)+" \\cdot 2{,}4 = "+N(v))+" dL. Attention, en cuisine, la cup mesure un volume, pas une masse : une cup de farine pèse bien moins qu'une cup de sucre."};
}});

add({key:"marches",fam:"enigme",uses:[],outil:"le dénombrement par récurrence : pour arriver à la marche n, on vient de la marche n − 1 ou de la marche n − 2, donc on additionne (suite de Fibonacci).",
make(){
const n=pk([5,6,7,8,9,10]),F=[1,1];for(let i=2;i<=n;i++)F.push(F[i-1]+F[i-2]);const v=F[n];
return{titre:"Une ou deux marches",q:"Pour monter un escalier de "+n+" marches, tu montes à chaque pas <b>une ou deux</b> marches, comme tu veux. Par exemple, pour 3 marches : 1 + 1 + 1, 1 + 2 ou 2 + 1, soit 3 façons.",
bet:{q:"De combien de façons peux-tu monter les "+n+" marches ?",choices:["Moins de "+n*2,"Entre "+n*2+" et "+n*6,"Plus de "+n*6],good:v<n*2?0:v<=n*6?1:2},
calc:{label:"Nombre de façons",value:v},
reveal:"Pour arriver à une marche, on vient de celle juste en dessous ou de celle d'avant : on additionne les deux nombres précédents. 1 marche : 1 ; 2 marches : 2 ; puis "+F.slice(3,n+1).join(", ")+". Ce sont les nombres de Fibonacci !"};
}});
add({key:"rattraper",fam:"paradoxe",sys:"CH",uses:["diagr"],outil:"la moyenne : somme des notes ÷ nombre de notes ; chaque nouvelle note pèse de moins en moins.",
make(){
let k,m,but,S,n;do{k=pk([3,4,5,6]);m=pk([3.5,3.75,4]);but=m+0.5;S=k*m;n=0;while((S+6*n)/(k+n)<but-1e-9)n++;}while(n<2);
return{titre:"Remonter sa moyenne",q:"Après "+k+" évaluations, ta moyenne est de "+T(m)+". Tu veux atteindre "+T(but)+", et tu es sûr d'avoir 6 (la note maximale) à toutes les prochaines.",
bet:{q:"Combien de 6 faut-il au minimum ?",choices:["Un seul suffit","Il en faut plusieurs","C'est impossible"],good:n===1?0:1},
calc:{label:"Nombre minimal de 6",value:n},
reveal:"Somme actuelle : "+M(k+" \\cdot "+N(m)+" = "+N(S))+". Avec "+n+" fois 6 : "+M("\\frac{"+N(S)+" + "+6*n+"}{"+(k+n)+"} = "+N((S+6*n)/(k+n),2))+(n>1?", alors qu'avec "+(n-1)+" seulement : "+M("\\frac{"+N(S)+" + "+6*(n-1)+"}{"+(k+n-1)+"} \\approx "+N((S+6*(n-1))/(k+n-1),2)):"")+". Plus il y a de notes, plus il est difficile de faire bouger la moyenne."};
}});
add({key:"foule",fam:"fermi",uses:["decmul"],outil:"l'aire du rectangle et la densité : nombre de personnes = aire × personnes par m².",
make(){
const[L,l]=pk([[105,68],[100,64],[110,70]]),d=pk([2,3,4]),v=L*l*d;
return{titre:"Un terrain plein à craquer",q:"Pour un concert, une foule debout occupe tout un terrain de football de "+M(N(L)+"\\ \\text{m}")+" sur "+M(N(l)+"\\ \\text{m}")+". Dans une foule serrée, on compte environ "+d+" personnes par mètre carré.",
bet:{q:"Combien de personnes tiennent sur le terrain ?",choices:["Quelques milliers","Quelques dizaines de milliers","Des centaines de milliers"],good:1},
calc:{label:"Nombre de personnes",value:v,range:[Math.round(v*0.9),Math.round(v*1.1)]},
reveal:"Aire : "+M(N(L)+" \\cdot "+N(l)+" = "+N(L*l))+" m². Personnes : "+M(N(L*l)+" \\cdot "+d+" = "+N(v))+". C'est ainsi que les organisateurs et la police estiment la taille d'une foule : aire occupée × densité."};
}});
add({key:"pack6",fam:"arnaque",uses:["pct"],outil:"les pourcentages : « 6 pour le prix de 5 », c'est payer 5/6 du prix, soit une réduction d'environ 16,7 %.",
make(){
const[a,b]=pk([[6,5],[3,2],[4,3],[5,4]]),r=Math.round((1000*(a-b))/ a)/ 10,p=pk([10,15,20,25,30]);
return{titre:"Le lot ou la réduction ?",q:"Deux magasins vendent les mêmes boîtes au même prix de départ. Le premier propose « "+a+" boîtes pour le prix de "+b+" ». Le second fait "+pc(p)+" de réduction sur chaque boîte. Tu as besoin de "+a+" boîtes.",
bet:{q:"Quelle offre est la meilleure ?",choices:["Le lot « "+a+" pour "+b+" »","La réduction de "+p+" %","C'est exactement pareil"],good:r>p?0:r<p?1:2},
calc:{label:"Réduction réelle du lot (en %, au dixième)",value:r,round:0.1},
reveal:"Avec le lot, tu paies "+b+" boîtes sur "+a+" : la réduction vaut "+M("\\frac{"+(a-b)+"}{"+a+"} \\approx "+N(r/ 100,3))+", soit "+pc(r)+". "+(r>p?"C'est mieux que "+pc(p)+".":r<p?"C'est moins bien que "+pc(p)+".":"C'est pareil.")+" Mais attention : un lot n'est intéressant que si tu as vraiment besoin de toutes les boîtes."};
}});
add({key:"lecture",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : durée = nombre de mots ÷ vitesse de lecture.",
make(){
const m=pk([40000,60000,80000,100000]),w=pk([200,250,300]),j=pk([15,20,30]),t=m/ w,v=Math.ceil(t/ j);
return{titre:"Finir le roman",q:"Un roman compte environ "+T(m)+" mots. Tu lis environ "+w+" mots par minute, et tu lis "+j+" minutes chaque soir.",
bet:{q:"En combien de soirs finis-tu le livre ?",choices:["Moins d'une semaine","Entre une et quatre semaines","Plus de quatre semaines"],good:v<7?0:v<=28?1:2},
calc:{label:"Nombre de soirs nécessaires",value:v},
reveal:"Durée de lecture : "+M(N(m)+" \\div "+w+" "+(Number.isInteger(t)?"=":"\\approx")+" "+N(t,1))+" minutes. À "+j+" minutes par soir : "+M(N(t,1)+" \\div "+j+" \\approx "+N(t/ j,2))+", donc "+v+" soirs (on arrondit au-dessus : le dernier soir n'est pas complet)."};
}});

add({key:"feuille",fam:"fermi",uses:["decdiv"],outil:"la division : épaisseur d'une feuille = épaisseur de la pile ÷ nombre de feuilles.",
make(){
const[n,h]=pk([[500,5],[500,4.8],[250,2.5],[400,4.4]]),v=Math.round((h*10*1000)/ n)/ 1000;
return{titre:"L'épaisseur d'une feuille",q:"Une ramette de "+n+" feuilles de papier mesure "+M(N(h)+"\\ \\text{cm}")+" d'épaisseur. Impossible de mesurer une seule feuille à la règle… mais on peut calculer.",
bet:{q:"Quelle est l'épaisseur d'une feuille ?",choices:["Environ 1 mm","Environ un dixième de millimètre","Environ un centième de millimètre"],good:1},
calc:{label:"Épaisseur d'une feuille (en mm, au millième)",value:v,range:[Math.round(v*900)/ 1000,Math.round(v*1100)/ 1000]},
reveal:M(N(h)+"\\ \\text{cm} = "+N(h*10)+"\\ \\text{mm}")+", et "+M(N(h*10)+" \\div "+n+" = "+N(v))+" mm. Pour mesurer une chose trop petite, on en mesure beaucoup à la fois, puis on divise : c'est ainsi qu'on mesure aussi l'épaisseur d'un cheveu ou d'une pièce."};
}});
add({key:"spaghetti",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions : longueur totale = nombre de brins × longueur d'un brin.",
make(){
const g=pk([500,1000]),b=pk([0.8,1,1.2]),L=pk([25,26]),n=Math.round(g/ b),v=Math.round((n*L)/ 100);
return{titre:"Le paquet de spaghettis",q:"Un paquet de spaghettis pèse "+M(N(g)+"\\ \\text{g}")+". Un spaghetti sec pèse environ "+M(N(b)+"\\ \\text{g}")+" et mesure "+M(N(L)+"\\ \\text{cm}")+". On met tous les spaghettis du paquet bout à bout.",
bet:{q:"Quelle longueur obtient-on ?",choices:["Environ 10 m","Une centaine de mètres ou plus","Plus de 10 km"],good:1},
calc:{label:"Longueur totale (en m)",value:v,range:[Math.round(v*0.9),Math.round(v*1.1)]},
reveal:"Nombre de brins : "+M(N(g)+" \\div "+N(b)+" \\approx "+N(n))+". Longueur : "+M(N(n)+" \\cdot "+L+" = "+N(n*L))+" cm, soit environ "+T(v)+" m, la longueur d'un terrain de football ou plus !"};
}});
add({key:"sondage",fam:"arnaque",uses:["rac"],outil:"la racine carrée : la marge d'erreur d'un sondage vaut environ 1 ÷ √n ; pour la diviser par 2, il faut 4 fois plus de personnes.",
make(){
const n=pk([100,400,625,1000,2500]),v=Math.round(1000/ Math.sqrt(n))/ 10,p=pk([51,52,53]);
return{titre:"Le sondage serré",q:"Un sondage interroge "+T(n)+" personnes au hasard. Résultat : "+pc(p)+" pour le oui. Le journal titre : « Le oui va gagner ! » La marge d'erreur d'un tel sondage vaut environ "+M("\\frac{1}{\\sqrt{n}}")+", où n est le nombre de personnes interrogées.",
bet:{q:"Le titre du journal est-il justifié ?",choices:["Oui, "+p+" % c'est plus de la moitié","Non, c'est dans la marge d'erreur","Oui, si la marge est de 1 %"],good:p-v>50?0:1},
calc:{label:"Marge d'erreur (en points de %, au dixième)",value:v,round:0.1},
reveal:M("\\frac{1}{\\sqrt{"+N(n)+"}} = \\frac{1}{"+N(Math.sqrt(n),1)+"} \\approx "+N(v/ 100,3))+", soit environ "+pc(v)+". Le vrai résultat est donc probablement entre "+pc(Math.round((p-v)*10)/ 10)+" et "+pc(Math.round((p+v)*10)/ 10)+" : "+(p-v>50?"le oui reste au-dessus de 50 %, le titre se défend.":"le non pourrait très bien gagner. Le titre est trompeur.")};
}});
add({key:"coupes",fam:"enigme",uses:[],outil:"la régularité : la n-ième coupe droite croise au plus les n − 1 précédentes et ajoute au plus n morceaux.",
make(){
const n=pk([3,4,5,6,7]),v=(n*(n+1))/ 2+1;
return{titre:"Une crêpe en morceaux",q:"Avec "+n+" coupes bien droites (sans déplacer les morceaux), tu veux découper une grande crêpe ronde en un <b>maximum</b> de morceaux, pas forcément égaux.",
bet:{q:"Combien de morceaux au maximum ?",choices:["Le double du nombre de coupes : "+2*n,"Plus que le double","Moins que le double"],good:v>2*n?1:v===2*n?0:2},
calc:{label:"Nombre maximal de morceaux",value:v},
reveal:"1 coupe : 2 morceaux. Chaque nouvelle coupe croise toutes les précédentes et ajoute un morceau de plus que la précédente : 2, 4, 7, 11, 16, 22, 29… Avec "+n+" coupes : "+M("1 + 1 + 2 + \\dots + "+n+" = 1 + \\frac{"+n+" \\cdot "+(n+1)+"}{2} = "+v)+". Les parts sont très inégales : c'est un maximum, pas un partage équitable !"};
}});
add({key:"ampoule",fam:"quotidien",uses:["decmul"],outil:"l'énergie : puissance (W) × durée (h) = énergie (Wh) ; 1 kWh = 1'000 Wh.",
make(){
const P=pk([40,60,75]),L=pk([6,8,10]),h=pk([3,4,5]),v=Math.round(((P-L)*h*365)/ 100)/ 10;
return{titre:"Changer une ampoule",q:"Une ancienne ampoule de "+M(N(P)+"\\ \\text{W}")+" est remplacée par une ampoule LED de "+M(N(L)+"\\ \\text{W}")+" qui éclaire autant. Elle est allumée "+h+" heures par jour, toute l'année.",
bet:{q:"Combien d'énergie économise-t-on en un an ?",choices:["Quelques kWh","Entre 20 et 200 kWh","Plusieurs milliers de kWh"],good:1},
calc:{label:"Énergie économisée en un an (en kWh, au dixième)",value:v,round:0.1},
reveal:"Différence de puissance : "+M(N(P)+" - "+N(L)+" = "+N(P-L))+" W. Par an : "+M(N(P-L)+" \\cdot "+h+" \\cdot 365 = "+N((P-L)*h*365))+" Wh, soit environ "+T(v)+" kWh. Pour une seule ampoule ! Multiplie par le nombre d'ampoules d'un logement."};
}});

add({key:"choc",fam:"paradoxe",uses:["puiss"],outil:"les puissances : l'énergie d'un choc croît comme le carré de la vitesse ; vitesse × k donne énergie × k².",
make(){
const[a,b]=pk([[30,50],[30,60],[50,70],[40,80],[80,120]]),v=Math.round(((b/ a)**2)*100)/ 100;
return{titre:"Un peu plus vite",q:"L'énergie d'une voiture en mouvement (celle qui doit être absorbée en cas de choc) est proportionnelle au <b>carré</b> de sa vitesse. Une voiture roule à "+M(N(b)+"\\ \\text{km/h}")+" au lieu de "+M(N(a)+"\\ \\text{km/h}")+".",
bet:{q:"Son énergie est multipliée par…",choices:["environ "+N(Math.round((b/ a)*10)/ 10).replace("{,}",",")+", comme la vitesse","nettement plus que la vitesse","moins que la vitesse"],good:1},
calc:{label:"Facteur d'énergie (au centième)",value:v,round:0.01},
reveal:"Vitesse multipliée par "+M("\\frac{"+b+"}{"+a+"} \\approx "+N(b/ a,2))+", énergie multipliée par "+M("\\left(\\frac{"+b+"}{"+a+"}\\right)^2 \\approx "+N(v))+". C'est pour cela que quelques km/h de plus rendent un accident bien plus grave, et que les distances de freinage s'allongent si vite."};
}});
add({key:"dalle",fam:"quotidien",uses:["vol"],outil:"le volume du pavé : longueur × largeur × épaisseur, toutes dans la même unité (ici le mètre).",
make(){
const L=pk([4,5,6]),l=pk([3,4]),e=pk([10,12,15]),v=Math.round(L*l*(e/ 100)*100)/ 100;
return{titre:"La dalle de la terrasse",q:"On coule une dalle de béton de "+M(N(L)+"\\ \\text{m}")+" sur "+M(N(l)+"\\ \\text{m}")+", épaisse de "+M(N(e)+"\\ \\text{cm}")+". Un mètre cube de béton pèse environ 2,4 tonnes.",
bet:{q:"Combien de béton faut-il commander ?",choices:["Quelques litres","Un ou quelques mètres cubes","Plus de 10 m³"],good:1},
calc:{label:"Volume de béton (en m³, au centième)",value:v,round:0.01},
reveal:M(N(e)+"\\ \\text{cm} = "+N(e/ 100)+"\\ \\text{m}")+", donc "+M(N(L)+" \\cdot "+N(l)+" \\cdot "+N(e/ 100)+" = "+N(v))+" m³, soit environ "+T(Math.round(v*2.4*10)/ 10)+" tonnes. Le piège classique : oublier de convertir les centimètres en mètres, et commander 100 fois trop."};
}});
add({key:"tourbriques",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions : nombre de briques = hauteur ÷ hauteur d'une brique, dans la même unité.",
make(){
const[H,lab]=pk([[330,"le sommet de la tour Eiffel (330 m)"],[4806,"le sommet du mont Blanc (4'806 m)"],[8849,"le sommet de l'Everest (8'849 m)"],[828,"le sommet de la plus haute tour du monde (828 m)"]]),v=Math.round((H*1000)/ 9.6);
return{titre:"Une tour de briques",q:"Une petite brique de construction en plastique mesure "+M("9{,}6\\ \\text{mm}")+" de haut. On empile des briques jusqu'à atteindre "+lab+".",
bet:{q:"Combien de briques faut-il environ ?",choices:["Quelques milliers","Des dizaines ou des centaines de milliers","Des centaines de millions"],good:1},
calc:{label:"Nombre de briques",value:v,range:[Math.round(v*0.9),Math.round(v*1.1)]},
reveal:M(N(H)+"\\ \\text{m} = "+N(H*1000)+"\\ \\text{mm}")+", et "+M(N(H*1000)+" \\div 9{,}6 \\approx "+N(v))+" briques. Il faut toujours mettre les deux longueurs dans la même unité avant de diviser."};
}});
add({key:"triple",fam:"arnaque",uses:["pct"],outil:"les pourcentages d'évolution : augmentation en % = (nouveau − ancien) ÷ ancien × 100 ; doubler, c'est +100 %.",
make(){
const a=pk([20,40,50,80]),k=pk([2,2.5,3,4]),b=a*k,v=Math.round((k-1)*100);
return{titre:"Le prix qui "+(k===2?"double":k===3?"triple":"s'envole"),q:"Un article coûtait "+T(a)+" unités il y a dix ans. Il en coûte aujourd'hui "+T(b)+". Un journal annonce : « Hausse de "+pc(k*100)+" ! »",
bet:{q:"Le journal a-t-il raison ?",choices:["Oui, le prix est multiplié par "+N(k).replace("{,}",",")+", donc +"+k*100+" %","Non, la hausse est plus petite","Non, la hausse est plus grande"],good:1},
calc:{label:"Hausse réelle (en %)",value:v},
reveal:"Hausse : "+M(N(b)+" - "+N(a)+" = "+N(b-a))+", et "+M("\\frac{"+N(b-a)+"}{"+N(a)+"} = "+N(k-1))+", soit "+pc(v)+". Multiplier par "+N(k).replace("{,}",",")+", c'est ajouter "+pc(v)+" : un prix qui double augmente de 100 %, pas de 200 %."};
}});
add({key:"autonomie",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : énergie = consommation aux 100 km × distance ÷ 100.",
make(){
const c=pk([15,16,18,20]),d=pk([250,300,400,450]),v=(c*d)/ 100;
return{titre:"La batterie de la voiture",q:"Une voiture électrique consomme environ "+M(N(c)+"\\ \\text{kWh}")+" aux 100 km. Son autonomie annoncée est de "+M(N(d)+"\\ \\text{km}")+".",
bet:{q:"Quelle est l'énergie stockée dans sa batterie ?",choices:["Quelques kWh","Plusieurs dizaines de kWh","Des milliers de kWh"],good:1},
calc:{label:"Énergie de la batterie (en kWh)",value:v,round:0.1},
reveal:M("\\frac{"+N(c)+" \\cdot "+N(d)+"}{100} = "+N(v))+" kWh. Par temps froid, la consommation augmente et l'autonomie baisse : avec "+M(N(c*1.3,1)+"\\ \\text{kWh}")+" aux 100 km, la même batterie ne tient plus que "+M(N(Math.round(v/(c*1.3)*100))+"\\ \\text{km}")+" environ."};
}});

add({key:"iceberg",fam:"paradoxe",uses:["pct"],outil:"les pourcentages : la part immergée d'un objet qui flotte = masse volumique de l'objet ÷ masse volumique du liquide.",
make(){
const g=pk([910,917,920]),w=pk([1020,1025,1028]),v=Math.round((1-g/ w)*1000)/ 10;
return{titre:"La pointe de l'iceberg",q:"La glace a une masse volumique d'environ "+M(N(g)+"\\ \\text{kg/m}^3")+", l'eau de mer d'environ "+M(N(w)+"\\ \\text{kg/m}^3")+". Pour un objet qui flotte, la part immergée est égale au quotient de ces deux masses volumiques.",
bet:{q:"Quelle part d'un iceberg dépasse de l'eau ?",choices:["Environ la moitié","Environ un dixième","Environ un tiers"],good:1},
calc:{label:"Part visible (en %, au dixième)",value:v,round:0.1},
reveal:"Part immergée : "+M("\\frac{"+N(g)+"}{"+N(w)+"} \\approx "+N(g/ w,3))+", soit environ "+pc(Math.round(1000*g/ w)/ 10)+". Il ne reste que "+pc(v)+" au-dessus de l'eau : d'où l'expression « la partie visible de l'iceberg »."};
}});
add({key:"anagrammes",fam:"enigme",uses:[],outil:"le dénombrement : n objets différents se rangent de n × (n − 1) × … × 2 × 1 façons (factorielle).",
make(){
const w=pk(["CHAT","LIVRE","MATHS","NOMBRE","PLANTE"]),n=w.length;let v=1;for(let i=2;i<=n;i++)v*=i;
return{titre:"Mélanger les lettres",q:"On écrit les "+n+" lettres du mot <b>"+w+"</b> dans tous les ordres possibles, même ceux qui ne veulent rien dire ("+w.split("").reverse().join("")+", par exemple).",
bet:{q:"Combien de « mots » obtient-on ?",choices:["Moins de 50","Entre 50 et 500","Plus de 500"],good:v<50?0:v<=500?1:2},
calc:{label:"Nombre d'ordres possibles",value:v},
reveal:"Il y a "+n+" choix pour la 1re lettre, "+(n-1)+" pour la 2e, et ainsi de suite : "+M(Array.from({length:n},(_,i)=>n-i).join(" \\cdot ")+" = "+N(v))+". Ajouter une seule lettre multiplie le nombre de mots par la nouvelle longueur !"};
}});
add({key:"melange",fam:"paradoxe",uses:["sci"],outil:"la notation scientifique : n! = 1 × 2 × … × n devient vite gigantesque ; on lit sa taille dans l'exposant de 10.",
make(){
const n=pk([32,36,52]);let L=0;for(let i=2;i<=n;i++)L+=Math.log10(i);const e=Math.floor(L),a=10**(L-e);
return{titre:"Un mélange jamais vu",q:"Un jeu de "+n+" cartes peut être rangé dans "+M(n+"! = 1 \\cdot 2 \\cdot 3 \\cdot \\ldots \\cdot "+n)+" ordres différents. Tu le mélanges bien.",
bet:{q:"Ce nombre d'ordres possibles est…",choices:["de l'ordre du million","plus grand que le nombre de grains de sable de toutes les plages de la Terre","à peu près le nombre d'humains sur Terre"],good:1},
calc:{label:"Écris "+n+"! sous la forme a · 10ⁿ. Que vaut l'exposant ?",value:e},
reveal:M(n+"! \\approx "+N(a,1)+" \\cdot 10^{"+e+"}")+". Les grains de sable des plages, c'est environ "+M("10^{19}")+". Ton mélange est donc très probablement un ordre que personne n'a jamais obtenu dans toute l'histoire des cartes !"};
}});

add({key:"escalator",fam:"enigme",uses:[],outil:"les débits qui s'additionnent : en 1 seconde, on fait 1/a du trajet grâce à l'escalator et 1/b grâce à ses jambes.",
make(){
const[a,b]=pk([[60,30],[60,40],[90,60],[120,60],[40,60]]),v=(a*b)/(a+b);
return{titre:"Marcher sur l'escalator",q:"Immobile sur un escalator, tu montes en "+a+" secondes. À pied, sur le même escalator à l'arrêt, tu montes en "+b+" secondes. Aujourd'hui, l'escalator fonctionne et tu marches dessus.",
bet:{q:"Combien de temps mets-tu ?",choices:["La moyenne : "+(a+b)/ 2+" s","Moins de "+Math.min(a,b)+" s","La somme : "+(a+b)+" s"],good:1},
calc:{label:"Durée de la montée (en s)",value:v},
reveal:"En 1 seconde, l'escalator fait "+M("\\frac{1}{"+a+"}")+" du trajet et tes jambes "+M("\\frac{1}{"+b+"}")+". Ensemble : "+M("\\frac{1}{"+a+"} + \\frac{1}{"+b+"} = \\frac{"+(a+b)+"}{"+a*b+"} = \\frac{1}{"+v+"}")+". Il faut donc "+v+" secondes, moins que chacun des deux seul : les efforts s'additionnent."};
}});
add({key:"miroir",fam:"paradoxe",uses:["thales"],outil:"le théorème de Thalès (ou la droite des milieux) : le rayon qui va de tes pieds au miroir puis à tes yeux touche le miroir à mi-hauteur.",
make(){
const h=pk([150,160,170,180]),y=h-pk([10,12]),v=h/ 2;
return{titre:"Se voir en entier",q:"Tu mesures "+M(N(h)+"\\ \\text{cm}")+" et tes yeux sont à "+M(N(y)+"\\ \\text{cm}")+" du sol. Tu veux te voir des pieds à la tête dans un miroir fixé bien droit au mur.",
bet:{q:"Quelle hauteur de miroir faut-il au minimum ?",choices:["Ta taille entière","La moitié de ta taille","Ça dépend de la distance au miroir"],good:1},
calc:{label:"Hauteur minimale du miroir (en cm)",value:v},
reveal:"Le rayon venu des pieds touche le miroir à mi-hauteur des yeux ("+M(N(y/ 2)+"\\ \\text{cm}")+"), celui venu du sommet du crâne à mi-chemin entre le crâne et les yeux. Hauteur utile : "+M("\\frac{"+N(h)+"}{2} = "+N(v))+" cm, et cela ne dépend pas de la distance au miroir ! Recule : tu ne te verras pas plus grand."};
}});
add({key:"rouleau",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions : longueur = nombre de feuilles × longueur d'une feuille ; 100 cm = 1 m.",
make(){
const f=pk([150,200,250]),l=pk([11,12,13]),r=pk([4,6,8]),v=(f*l*r)/ 100;
return{titre:"Le rouleau qui se déroule",q:"Un rouleau de papier toilette compte "+f+" feuilles de "+M(N(l)+"\\ \\text{cm}")+". Une famille en utilise "+r+" par semaine.",
bet:{q:"Quelle longueur de papier la famille déroule-t-elle chaque semaine ?",choices:["Une dizaine de mètres","Une centaine de mètres ou plus","Plus d'un kilomètre"],good:1},
calc:{label:"Longueur par semaine (en m)",value:v},
reveal:"Un rouleau : "+M(f+" \\cdot "+l+" = "+N(f*l))+" cm, soit "+M(N(f*l/ 100)+"\\ \\text{m}")+". Par semaine : "+M(N(f*l/ 100)+" \\cdot "+r+" = "+N(v))+" m. En un an, plus de "+T(Math.floor(v*52/ 1000))+" km !"};
}});
add({key:"trainavion",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : durée = distance ÷ vitesse, puis on ajoute les temps d'accès et d'attente.",
make(){
const d=pk([400,500,600]),vt=pk([200,250]),ta=Math.round((d/ vt)*60)+20,tv=Math.round((d/ 750)*60)+150;
return{titre:"Le train ou l'avion ?",q:"Deux villes sont à "+M(N(d)+"\\ \\text{km}")+". Le train roule en moyenne à "+M(N(vt)+"\\ \\text{km/h}")+" de centre-ville à centre-ville, avec 20 minutes pour aller à la gare. L'avion vole à "+M("750\\ \\text{km/h}")+", mais il faut compter 2 h 30 pour les trajets vers les aéroports, les contrôles et l'attente.",
bet:{q:"Qui arrive le premier ?",choices:["L'avion, bien plus rapide","Le train","Ils arrivent ensemble"],good:ta<tv?1:ta>tv?0:2},
calc:{label:"Durée totale en train (en minutes)",value:ta},
reveal:"Train : "+M("\\frac{"+d+"}{"+vt+"} = "+N(d/ vt,2))+" h, soit "+(ta-20)+" min, plus 20 : "+ta+" min. Avion : "+(tv-150)+" min de vol plus 150 : "+tv+" min. Sur ces distances, ce sont les temps d'accès qui décident, pas la vitesse de pointe."};
}});

add({key:"tirage",fam:"paradoxe",uses:["proba"],outil:"les probabilités : on compte les tirages où personne ne tombe sur son propre nom, puis on divise par le nombre total de tirages.",
make(){
const n=pk([3,4,5]),D={3:2,4:9,5:44}[n],F={3:6,4:24,5:120}[n],v=Math.round((1000*(F-D))/ F)/ 10;
return{titre:"Le tirage au sort des cadeaux",q:n+" amis écrivent leur prénom sur un papier, mélangent les papiers, puis chacun en tire un au hasard : il offrira un cadeau à la personne tirée.",
bet:{q:"Quelle est la probabilité qu'au moins une personne tire son propre nom ?",choices:["Très faible, moins de 10 %","Plus d'une chance sur deux","Exactement "+pc(Math.round(1000/ n)/ 10)],good:1},
calc:{label:"Probabilité (en %, au dixième)",value:v,round:0.1},
reveal:"Il y a "+M(n+"! = "+F)+" tirages possibles, dont "+D+" seulement où personne ne tombe sur soi. Probabilité qu'au moins un tombe sur lui : "+M("\\frac{"+F+" - "+D+"}{"+F+"} = \\frac{"+(F-D)+"}{"+F+"} \\approx "+N(v/ 100,3))+", soit "+pc(v)+". Et cela reste vers 63 % même avec 100 amis !"};
}});
add({key:"bonhomme",fam:"paradoxe",uses:["puiss"],outil:"les puissances : quand toutes les longueurs sont multipliées par k, le volume (et donc la masse) est multiplié par k³.",
make(){
const[a,b]=pk([[30,60],[20,50],[30,45],[25,50],[20,60]]),v=Math.round(((b/ a)**3)*100)/ 100;
return{titre:"Le bonhomme de neige",q:"La tête d'un bonhomme de neige est une boule de "+M(N(a)+"\\ \\text{cm}")+" de diamètre ; le ventre, une boule de "+M(N(b)+"\\ \\text{cm}")+" de diamètre.",
bet:{q:"Combien de fois le ventre est-il plus lourd que la tête ?",choices:["Autant de fois que le diamètre est plus grand","Bien plus que ça","Un peu moins que ça"],good:1},
calc:{label:"Rapport des masses (au centième)",value:v,round:0.01},
reveal:"Diamètre multiplié par "+M("\\frac{"+b+"}{"+a+"}")+", volume multiplié par "+M("\\left(\\frac{"+b+"}{"+a+"}\\right)^3 \\approx "+N(v))+". Voilà pourquoi la grosse boule du bas est si difficile à soulever !"};
}});
add({key:"etages",fam:"enigme",uses:["prop"],outil:"la proportionnalité… au bon endroit : la durée est proportionnelle au nombre d'étages à monter, pas au numéro de l'étage.",
make(){
const[a,b]=pk([[4,7],[3,9],[5,9],[3,7]]),t=pk([20,30,40]),v=(t*(b-1))/(a-1);
return{titre:"L'escalier de l'immeuble",q:"En montant à pied, tu vas du 1er au "+a+"e étage en "+t+" secondes. Tu continues au même rythme.",
bet:{q:"Combien de temps faut-il pour aller du 1er au "+b+"e étage ?",choices:["Proportionnel aux numéros : "+M("\\frac{"+b+"}{"+a+"} \\cdot "+t)+" s","Plus que ça","Moins que ça"],good:1},
calc:{label:"Durée du 1er au "+b+"e étage (en s)",value:v},
reveal:"Du 1er au "+a+"e, on monte "+(a-1)+" étages, soit "+M(N(t/(a-1),2))+" s par étage. Du 1er au "+b+"e, on en monte "+(b-1)+" : "+M("\\frac{"+t+"}{"+(a-1)+"} \\cdot "+(b-1)+" = "+N(v))+" s. Ce qui compte, ce sont les intervalles, pas les numéros (comme les piquets d'une clôture)."};
}});

add({key:"chute",fam:"paradoxe",uses:["rac"],outil:"la racine carrée : la hauteur de chute vaut environ 5 × t² ; pour une hauteur k fois plus grande, la durée n'est multipliée que par √k.",
make(){
const[t1,k]=pk([[1,4],[2,4],[1,9],[2,9],[1,16]]),h1=5*t1*t1,h2=h1*k,v=t1*Math.sqrt(k);
return{titre:"Une chute "+k+" fois plus haute",q:"Sans frottement de l'air, un caillou lâché tombe d'une hauteur d'environ "+M("5 \\cdot t^2")+" mètres en t secondes. Lâché de "+M(N(h1)+"\\ \\text{m}")+", il touche le sol en "+t1+" s. On le lâche maintenant de "+M(N(h2)+"\\ \\text{m}")+".",
bet:{q:"Combien de temps dure la chute ?",choices:[k+" fois plus : "+t1*k+" s","Bien moins que "+k+" fois plus","Un peu plus que "+k+" fois plus"],good:1},
calc:{label:"Durée de la chute (en s)",value:v},
reveal:M("5 \\cdot t^2 = "+N(h2))+" donne "+M("t^2 = "+N(h2/ 5))+", donc "+M("t = \\sqrt{"+N(h2/ 5)+"} = "+N(v))+" s. Hauteur multipliée par "+k+", durée multipliée par "+M("\\sqrt{"+k+"} = "+Math.sqrt(k))+" seulement : le caillou va de plus en plus vite."};
}});
add({key:"pelouse",fam:"quotidien",uses:["puiss"],outil:"les aires : si les longueurs sont multipliées par k, l'aire (et le temps de tonte) est multipliée par k².",
make(){
const c=pk([10,12,15]),k=pk([2,3]),t=pk([10,15,20]),v=t*k*k;
return{titre:"Tondre la grande pelouse",q:"Il te faut "+t+" minutes pour tondre une pelouse carrée de "+M(N(c)+"\\ \\text{m}")+" de côté. Le voisin te propose de tondre la sienne, carrée aussi, mais de "+M(N(c*k)+"\\ \\text{m}")+" de côté.",
bet:{q:"Combien de temps faut-il prévoir ?",choices:[k+" fois plus : "+t*k+" minutes","Bien plus : "+v+" minutes","Un peu plus que "+t*k+" minutes"],good:1},
calc:{label:"Durée de la tonte (en minutes)",value:v},
reveal:"Aires : "+M(N(c)+"^2 = "+N(c*c))+" m² et "+M(N(c*k)+"^2 = "+N(c*c*k*k))+" m², soit "+M(k+"^2 = "+k*k)+" fois plus. Durée : "+M(t+" \\cdot "+k*k+" = "+v)+" minutes. Négocie le prix en conséquence !"};
}});
add({key:"gel",fam:"quotidien",uses:["pct"],outil:"les pourcentages : en gelant, l'eau augmente son volume d'environ 9 % ; nouveau volume = ancien × 1,09.",
make(){
const m=pk([330,500,750,1000,1500]),v=Math.round(m*1.09);
return{titre:"La bouteille au congélateur",q:"Une bouteille en verre est remplie de "+M(N(m)+"\\ \\text{mL}")+" d'eau, presque jusqu'au bouchon, et oubliée au congélateur. En gelant, l'eau augmente son volume d'environ "+pc(9)+".",
bet:{q:"Que se passe-t-il ?",choices:["Rien, la glace prend la même place","La bouteille risque d'éclater","La glace prend moins de place"],good:1},
calc:{label:"Volume de la glace (en mL)",value:v,range:[v-2,v+2]},
reveal:M(N(m)+" \\cdot 1{,}09 \\approx "+N(v))+" mL : il faudrait "+T(v-m)+" mL de place en plus, et le verre ne s'étire pas. C'est aussi pour cela que la glace flotte et que le gel fait éclater les roches et les conduites d'eau."};
}});

add({key:"colibri",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions de durée : battements = battements par seconde × nombre de secondes.",
make(){
const b=pk([50,60,70]),m=pk([5,10,15]),v=b*m*60;
return{titre:"Les ailes du colibri",q:"En vol stationnaire devant une fleur, un colibri bat des ailes environ "+b+" fois par seconde. Il butine ainsi pendant "+m+" minutes.",
bet:{q:"Combien de battements d'ailes cela fait-il ?",choices:["Quelques centaines","Plusieurs dizaines de milliers","Plusieurs millions"],good:1},
calc:{label:"Nombre de battements",value:v},
reveal:m+" minutes = "+M(m+" \\cdot 60 = "+m*60)+" s, donc "+M(b+" \\cdot "+m*60+" = "+N(v))+" battements. Ton cœur, lui, bat environ "+T(m*70)+" fois pendant ce temps."};
}});
add({key:"couloirs",fam:"paradoxe",uses:["disque"],outil:"le périmètre du cercle : 2πr ; s'éloigner de 1,22 m du centre allonge chaque demi-tour de π × 1,22 m.",
make(){
const k=pk([1,2,3,4,5,7]),v=Math.round(2*Math.PI*1.22*k*10)/ 10;
return{titre:"Le départ décalé",q:"Sur une piste d'athlétisme, chaque couloir mesure "+M("1{,}22\\ \\text{m}")+" de large. Sur un 400 m, chaque coureur fait un tour complet en restant dans son couloir. Ce tour comporte deux virages, qui forment ensemble un cercle. Le coureur du couloir "+(k+1)+" court "+k+" couloir"+(k>1?"s":"")+" plus à l'extérieur que celui du couloir 1.",
bet:{q:"De combien faut-il avancer son départ pour que les deux courent la même distance sur ce tour ?",choices:["De moins d'un mètre","De plusieurs mètres","Pas besoin, les lignes droites sont les mêmes"],good:1},
calc:{label:"Avance au départ (en m, au dixième)",value:v,round:0.1},
reveal:"Seuls les virages changent : le rayon augmente de "+M(N(1.22*k)+"\\ \\text{m}")+", donc la longueur du cercle de "+M("2\\pi \\cdot "+N(1.22*k)+" \\approx "+N(v))+" m. C'est pour cela que les départs du 400 m sont en escalier !"};
}});
add({key:"ruban",fam:"quotidien",uses:["decmul"],outil:"les longueurs du pavé : le ruban fait le tour dans les deux sens, donc 2 × (longueur + hauteur) + 2 × (largeur + hauteur), plus le nœud.",
make(){
const L=pk([30,40,50]),l=pk([20,25]),h=pk([10,15]),n=pk([30,40]),v=2*(L+h)+2*(l+h)+n;
return{titre:"Le ruban du cadeau",q:"Tu emballes une boîte de "+M(L+"\\ \\text{cm}")+" de long, "+M(l+"\\ \\text{cm}")+" de large et "+M(h+"\\ \\text{cm}")+" de haut. Le ruban fait une croix : un tour dans la longueur, un tour dans la largeur, et il faut "+M(n+"\\ \\text{cm}")+" pour le nœud.",
bet:{q:"Quelle longueur de ruban faut-il couper ?",choices:["Moins d'un mètre","Entre 1 et 3 m","Plus de 3 m"],good:v<100?0:v<=300?1:2},
calc:{label:"Longueur de ruban (en cm)",value:v},
reveal:"Tour dans la longueur : "+M("2 \\cdot ("+L+" + "+h+") = "+2*(L+h))+" cm. Tour dans la largeur : "+M("2 \\cdot ("+l+" + "+h+") = "+2*(l+h))+" cm. Avec le nœud : "+M(2*(L+h)+" + "+2*(l+h)+" + "+n+" = "+v)+" cm. La hauteur compte deux fois, une par tour !"};
}});

add({key:"abeilles",fam:"fermi",uses:["decdiv"],outil:"la division : nombre d'abeilles = masse de miel ÷ masse produite par une abeille, dans la même unité.",
make(){
const p=pk([250,500,1000]),a=pk([0.5,0.8]),v=Math.round(p/ a);
return{titre:"Un pot de miel",q:"Pendant toute sa vie, une abeille ouvrière produit environ "+M(N(a)+"\\ \\text{g}")+" de miel. Tu achètes un pot de "+M(N(p)+"\\ \\text{g}")+".",
bet:{q:"Combien d'abeilles ont travaillé toute leur vie pour ce pot ?",choices:["Une dizaine","Plusieurs centaines ou plus","Plus d'un million"],good:1},
calc:{label:"Nombre d'abeilles",value:v},
reveal:M(N(p)+" \\div "+N(a)+(Number.isInteger(p/ a)?" = ":" \\approx ")+N(v))+" abeilles, et chacune visite des centaines de fleurs par jour. Une cuillère à café de miel (environ 7 g), c'est déjà le travail de "+T(Math.round(7/ a))+" abeilles."};
}});
add({key:"bambou",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : croissance par heure = croissance par jour ÷ 24.",
make(){
const d=pk([72,90,96]),v=Math.round((d/ 24)*100)/ 100;
return{titre:"Regarder pousser le bambou",q:"Certains bambous géants poussent d'environ "+M(N(d)+"\\ \\text{cm}")+" par jour, à la saison de croissance. On dit souvent qu'on « ne voit pas l'herbe pousser »…",
bet:{q:"De combien pousse ce bambou en une heure ?",choices:["De quelques millimètres","De quelques centimètres","De plus de 10 cm"],good:1},
calc:{label:"Croissance en une heure (en cm, au centième)",value:v,round:0.01},
reveal:M(N(d)+" \\div 24 = "+N(v))+" cm par heure, soit environ "+M(N(Math.round(d/ 24/ 60*100)/ 10,1)+"\\ \\text{mm}")+" par minute. Avec de la patience et une règle, on le voit vraiment grandir !"};
}});
add({key:"triangles",fam:"enigme",uses:[],outil:"le dénombrement organisé : on compte les triangles pointe en haut, puis pointe en bas, taille par taille.",
make(){
const n=pk([2,3,4]),v=Math.floor((n*(n+2)*(2*n+1))/ 8);
return{titre:"Combien de triangles ?",q:"Un grand triangle équilatéral est découpé en petits triangles équilatéraux : chaque côté est partagé en "+n+" segments égaux, ce qui donne "+n*n+" petits triangles. On compte <b>tous</b> les triangles visibles, petits et grands, pointe en haut ou en bas.",
bet:{q:"Combien y en a-t-il ?",choices:["Exactement "+n*n,"Plus de "+n*n+", mais pas le double","Plus du double de "+n*n],good:v>2*n*n?2:1},
calc:{label:"Nombre total de triangles",value:v},
reveal:"En comptant taille par taille, et sans oublier les triangles pointe en bas, on trouve "+v+" triangles. La formule (pour un côté partagé en n) : "+M("\\frac{n(n+2)(2n+1)}{8}")+", arrondi à l'entier inférieur. Le grand triangle lui-même compte aussi !"};
}});

add({key:"achille",fam:"paradoxe",uses:["vitesse"],outil:"la vitesse relative : l'écart se réduit chaque seconde de la différence des vitesses ; durée = écart ÷ différence.",
make(){
const d=pk([90,100,180]),a=pk([7,10]),v=Math.round((d/(a-1))*10)/ 10;
return{titre:"Achille et la tortue",q:"Un coureur file à "+M(a+"\\ \\text{m/s}")+", une tortue (très rapide) avance à "+M("1\\ \\text{m/s}")+". La tortue part avec "+M(d+"\\ \\text{m}")+" d'avance. Un philosophe grec affirmait : « Quand le coureur arrive où était la tortue, elle a encore avancé ; il ne la rattrapera donc jamais ! »",
bet:{q:"Le coureur rattrape-t-il la tortue ?",choices:["Jamais, le philosophe a raison","Oui, en moins d'une minute","Oui, mais après plusieurs minutes"],good:1},
calc:{label:"Instant où il la rattrape (en s, au dixième)",value:v,round:0.1},
reveal:"Chaque seconde, l'écart diminue de "+M(a+" - 1 = "+(a-1))+" m. Il faut "+M("\\frac{"+d+"}{"+(a-1)+"} "+(Number.isInteger(d/(a-1))?"=":"\\approx")+" "+N(v))+" s. Le raisonnement du philosophe découpe ce temps fini en une infinité de morceaux de plus en plus petits, dont la somme reste finie !"};
}});
add({key:"rumeur",fam:"paradoxe",uses:["puiss"],outil:"les puissances : si chaque personne prévient 3 nouvelles personnes, le nombre de nouveaux informés est multiplié par 3 à chaque étape (3, 9, 27…).",
make(){
const[Nn,lab]=pk([[1e6,"un million"],[1e7,"dix millions"],[1e8,"cent millions"]]),p=pk([3,4]),m=pk([10,15]);let k=0,s=1;while(s<Nn){k++;s=p**k;}const v=k*m;
return{titre:"La rumeur qui galope",q:"Une personne lance une rumeur. Toutes les "+m+" minutes, chaque personne qui vient de l'apprendre la répète à "+p+" personnes qui ne la connaissaient pas.",
bet:{q:"Combien de temps faut-il pour qu'une seule étape touche "+lab+" de nouvelles personnes ?",choices:["Moins d'une journée","Plusieurs semaines","Plusieurs années"],good:0},
calc:{label:"Durée (en minutes)",value:v},
reveal:"Après k étapes, "+M(p+"^k")+" nouvelles personnes l'apprennent. Il faut "+M(p+"^{"+k+"} = "+N(p**k))+" (alors que "+M(p+"^{"+(k-1)+"} = "+N(p**(k-1)))+" ne suffit pas) : "+k+" étapes, soit "+M(k+" \\cdot "+m+" = "+v)+" minutes. La croissance exponentielle est foudroyante."};
}});

add({key:"puzzle",fam:"enigme",uses:[],outil:"le dénombrement sur un rectangle : pièces du bord = 2 × (largeur + hauteur) − 4, car les 4 coins seraient comptés deux fois.",
make(){
const[a,b]=pk([[20,15],[25,20],[40,25],[50,40]]),v=2*(a+b)-4;
return{titre:"Le bord du puzzle",q:"Un puzzle de "+T(a*b)+" pièces forme un rectangle de "+a+" pièces de large et "+b+" pièces de haut. On commence toujours par le bord…",
bet:{q:"Combien de pièces forment le bord ?",choices:["Environ la moitié des pièces","Moins d'une pièce sur quatre","Exactement "+2*(a+b)],good:1},
calc:{label:"Nombre de pièces du bord",value:v},
reveal:"Deux côtés de "+a+" et deux côtés de "+b+" : "+M("2 \\cdot ("+a+" + "+b+") = "+2*(a+b))+", mais les 4 coins ont été comptés deux fois : "+M(2*(a+b)+" - 4 = "+v)+". C'est seulement "+pc(Math.round((1000*v)/(a*b))/ 10)+" du puzzle : le plus dur reste à faire !"};
}});
add({key:"cartable",fam:"quotidien",uses:["pct"],outil:"les pourcentages : part = masse du cartable ÷ masse de l'élève × 100.",
make(){
const m=pk([40,45,50,55]),c=pk([6,7,8,9]),v=Math.round((1000*c)/ m)/ 10;
return{titre:"Le cartable trop lourd",q:"Les médecins recommandent qu'un cartable ne dépasse pas environ "+pc(10)+" de la masse de l'élève. Tu pèses "+M(m+"\\ \\text{kg}")+" et ton cartable, ce matin, "+M(c+"\\ \\text{kg}")+".",
bet:{q:"Ton cartable respecte-t-il la recommandation ?",choices:["Oui","Non, il est trop lourd","Impossible à dire sans calculatrice"],good:v<=10?0:1},
calc:{label:"Part de ta masse (en %, au dixième)",value:v,round:0.1},
reveal:M("\\frac{"+c+"}{"+m+"} \\approx "+N(c/ m,3))+", soit "+pc(v)+". La limite serait "+M(N(m/ 10)+"\\ \\text{kg}")+(v>10?" : il faudrait retirer "+M(N(c-m/ 10)+"\\ \\text{kg}")+" (les livres qui restent à la maison ?).":" : c'est bon !")};
}});
add({key:"hanoi",fam:"enigme",uses:["puiss"],outil:"les puissances de 2 : déplacer n disques demande 2ⁿ − 1 coups (on double le travail et on ajoute un coup à chaque disque).",
make(){
const n=pk([5,6,7,8,10]),v=2**n-1;
return{titre:"La tour de Hanoï",q:"Une tour de "+n+" disques de tailles différentes doit passer d'un piquet à un autre, en utilisant un troisième piquet. On déplace un seul disque à la fois, et jamais un grand disque sur un plus petit.",
bet:{q:"Combien de coups faut-il au minimum ?",choices:["Moins de 50","Entre 50 et 200","Plus de 200"],good:v<50?0:v<=200?1:2},
calc:{label:"Nombre minimal de coups",value:v},
reveal:"Pour déplacer n disques : on déplace les n − 1 du dessus, puis le grand, puis à nouveau les n − 1. Les nombres de coups : 1, 3, 7, 15, 31… soit "+M("2^{"+n+"} - 1 = "+N(v))+". La légende parle de 64 disques : à un coup par seconde, il faudrait des centaines de milliards d'années !"};
}});

add({key:"veille",fam:"quotidien",uses:["decmul"],outil:"l'énergie : puissance (W) × durée (h) = énergie (Wh) ; une année compte 8'760 heures.",
make(){
const n=pk([4,5,6,8]),p=pk([2,3,5]),v=Math.round((n*p*8760)/ 100)/ 10;
return{titre:"Les petites lumières rouges",q:"Dans un logement, "+n+" appareils (télévision, console, box, chargeurs…) restent en veille jour et nuit. Chacun consomme environ "+M(p+"\\ \\text{W}")+" en veille.",
bet:{q:"Quelle énergie ces veilles consomment-elles en un an ?",choices:["Presque rien, moins de 1 kWh","Plusieurs dizaines ou centaines de kWh","Plus de 10'000 kWh"],good:1},
calc:{label:"Énergie consommée en un an (en kWh, au dixième)",value:v,round:0.1},
reveal:"Puissance totale : "+M(n+" \\cdot "+p+" = "+n*p)+" W. Sur une année (8'760 heures) : "+M(n*p+" \\cdot 8\\text{'}760 = "+N(n*p*8760))+" Wh, soit environ "+T(v)+" kWh, pour des appareils que personne n'utilise ! Une multiprise à interrupteur règle le problème."};
}});
add({key:"tourmonde",fam:"fermi",uses:["vitesse"],outil:"la vitesse : durée = distance ÷ vitesse ; le tour de la Terre mesure environ 40'000 km.",
make(){
const[s,lab]=pk([[900,"un avion de ligne"],[100,"une voiture sur autoroute"],[20,"un cycliste entraîné"],[5,"un marcheur"]]),h=40000/ s,v=Math.round(h/ 24*10)/ 10;
return{titre:"Le tour du monde",q:"Le tour de la Terre à l'équateur mesure environ "+M("40\\text{'}000\\ \\text{km}")+". Imagine "+lab+" qui pourrait en faire le tour sans jamais s'arrêter, à "+M(N(s)+"\\ \\text{km/h}")+".",
bet:{q:"Combien de temps lui faudrait-il ?",choices:["Moins de 3 jours","Entre 3 jours et 1 an","Plus d'un an"],good:v<3?0:v<=365?1:2},
calc:{label:"Durée du tour (en jours, au dixième)",value:v,round:0.1},
reveal:M("40\\text{'}000 \\div "+N(s)+(Number.isInteger(h)?" = ":" \\approx ")+N(h,1))+" heures, soit "+M(N(h,1)+" \\div 24 \\approx "+N(v))+" jours. En vrai, il faudrait aussi traverser les océans… à la nage pour le marcheur !"};
}});

add({key:"granderoue",fam:"quotidien",uses:["disque"],outil:"le périmètre du cercle : π × diamètre ; vitesse = distance ÷ durée.",
make(){
const d=pk([50,60,80,120]),t=pk([10,15,20,30]),P=Math.PI*d,v=Math.round((P/ t)*10)/ 10;
return{titre:"La grande roue",q:"Une grande roue de "+M(d+"\\ \\text{m}")+" de diamètre fait un tour complet en "+t+" minutes. Tu es assis dans une nacelle, au bord de la roue.",
bet:{q:"À quelle vitesse ta nacelle se déplace-t-elle ?",choices:["Moins vite qu'une personne qui marche","Comme une voiture en ville","Comme une voiture sur autoroute"],good:0},
calc:{label:"Vitesse de la nacelle (en m par minute, au dixième)",value:v,round:0.1},
reveal:"Un tour : "+M("\\pi \\cdot "+d+" \\approx "+N(P,1))+" m. En "+t+" minutes : "+M(N(P,1)+" \\div "+t+" \\approx "+N(v))+" m par minute, soit environ "+M(N(v*60/ 1000,1)+"\\ \\text{km/h}")+". Un marcheur va à environ 5 km/h : la roue est bien plus lente, et c'est voulu !"};
}});
add({key:"aquarium",fam:"quotidien",uses:["vol"],outil:"le volume du pavé et les conversions : 1 dm³ = 1 L, et un litre d'eau pèse 1 kg.",
make(){
const[L,l,h]=pk([[60,30,35],[80,35,40],[100,40,50],[120,40,50]]),v=(L*l*h)/ 1000;
return{titre:"L'aquarium sur l'étagère",q:"Tu veux poser un aquarium de "+M(L+"\\ \\text{cm}")+" de long, "+M(l+"\\ \\text{cm}")+" de large et "+M(h+"\\ \\text{cm}")+" de haut, rempli d'eau, sur une étagère qui supporte "+M("50\\ \\text{kg}")+".",
bet:{q:"L'étagère va-t-elle tenir ?",choices:["Oui, sans problème","Non, l'eau seule est trop lourde"],good:v<=50?0:1},
calc:{label:"Masse de l'eau (en kg)",value:v},
reveal:"Volume : "+M(L+" \\cdot "+l+" \\cdot "+h+" = "+N(L*l*h))+" cm³, soit "+M(N(v)+"\\ \\text{dm}^3 = "+N(v)+"\\ \\text{L}")+". L'eau pèse donc environ "+M(N(v)+"\\ \\text{kg}")+", sans compter le verre, le sable et les décorations. Un aquarium se pose sur un meuble prévu pour !"};
}});
add({key:"monanniv",fam:"paradoxe",uses:["proba"],outil:"les probabilités : la probabilité que personne ne partage TA date est (364/365)ⁿ ; on prend le contraire.",
make(){
const n=pk([20,25,30]),v=Math.round((1-(364/ 365)**n)*1000)/ 10;
return{titre:"Le même jour que toi",q:"On sait qu'avec "+n+" personnes, il est probable que <b>deux d'entre elles</b> aient le même anniversaire. Mais toi, dans une classe de "+n+" autres élèves, quelle chance as-tu que quelqu'un soit né <b>le même jour que toi</b> ?",
bet:{q:"Cette probabilité est…",choices:["Plus d'une chance sur deux, comme pour deux élèves quelconques","Moins d'une chance sur dix","Environ une chance sur trois"],good:1},
calc:{label:"Probabilité (en %, au dixième)",value:v,round:0.1},
reveal:"Chaque élève a "+M("\\frac{364}{365}")+" de chances de ne pas être né ton jour. Pour les "+n+" : "+M("\\left(\\frac{364}{365}\\right)^{"+n+"} \\approx "+N(1-v/ 100,3))+". Donc quelqu'un partage ta date avec une probabilité d'environ "+pc(v)+" seulement. Le paradoxe des anniversaires vient de toutes les <b>paires</b> possibles, pas d'une date fixée."};
}});

add({key:"sablier",fam:"enigme",uses:[],outil:"la logique des durées : on retourne un sablier dès qu'il est vide, et on compte ce qui reste dans l'autre.",
make(){
const[a,b]=pk([[7,4],[7,3],[5,3],[11,7]]),v=a-b;
return{titre:"Deux sabliers",q:"Tu as un sablier de "+a+" minutes et un sablier de "+b+" minutes. Tu les retournes tous les deux en même temps. Quand celui de "+b+" minutes est vide, combien de minutes reste-t-il dans celui de "+a+" minutes ?",
bet:{q:"Peut-on mesurer exactement "+(2*a-b)+" minutes avec ces deux sabliers ?",choices:["Oui, avec ces deux sabliers","Non, il faudrait un troisième sablier"],good:0},
calc:{label:"Minutes restantes dans le grand sablier",value:v},
reveal:"Quand le petit sablier est vide, "+b+" minutes sont passées : il reste "+M(a+" - "+b+" = "+v)+" minutes dans le grand. En attendant qu'il se vide, on mesure "+v+" minutes ; si on le retourne alors, on obtient "+M(v+" + "+a+" = "+(a+v))+" minutes en tout. Avec deux durées, on fabrique leurs différences et leurs sommes."};
}});
add({key:"glacier",fam:"fermi",uses:["decdiv"],outil:"la division : vitesse moyenne de recul = recul total ÷ nombre d'années.",
make(){
const[d,y]=pk([[1500,50],[2400,60],[1000,40],[1800,100]]),v=d/ y;
return{titre:"Le glacier qui recule",q:"Un glacier alpin a reculé d'environ "+M(N(d)+"\\ \\text{m}")+" en "+y+" ans. On suppose qu'il a reculé au même rythme chaque année.",
bet:{q:"De combien recule-t-il chaque année ?",choices:["De quelques centimètres","De plusieurs dizaines de mètres","De plusieurs kilomètres"],good:1},
calc:{label:"Recul moyen par an (en m)",value:v},
reveal:M(N(d)+" \\div "+y+" = "+N(v))+" m par an, soit environ "+M(N(Math.round(v/ 365*1000)/ 10,1)+"\\ \\text{cm}")+" par jour en moyenne. En réalité, le recul s'accélère depuis quelques décennies."};
}});
add({key:"telephone",sys:"CH",fam:"arnaque",uses:["decmul"],outil:"la multiplication : coût total = mensualité × nombre de mois, puis on compare au prix comptant.",
make(){
const P=chf;
const p=pk([600,800,1000]),m=pk([24,36]),r=pk([30,35,40]),tot=r*m;
return{titre:"Le téléphone « gratuit »",q:"Un forfait annonce un téléphone à "+P(0)+" (au lieu de "+P(p)+" à l'achat), avec un abonnement à "+P(r)+" par mois pendant "+m+" mois. Un forfait sans téléphone, avec les mêmes services, coûte "+P(10)+" par mois.",
bet:{q:"Le téléphone est-il vraiment gratuit ?",choices:["Oui, c'est écrit 0","Non, on le paie dans l'abonnement"],good:1},
calc:{label:"Supplément payé sur toute la durée (abonnement avec téléphone − abonnement sans)",value:(r-10)*m},
reveal:"Sur "+m+" mois : "+M(r+" \\cdot "+m+" = "+N(tot))+" contre "+M("10 \\cdot "+m+" = "+10*m)+". Différence : "+M(N(tot)+" - "+10*m+" = "+N((r-10)*m))+", "+((r-10)*m>p?"plus que le prix du téléphone acheté seul ("+P(p)+") !":"à comparer au prix du téléphone acheté seul ("+P(p)+").")+" Rien n'est gratuit : on paie simplement en plusieurs fois."};
}});
add({key:"telephonefr",sys:"FR",fam:"arnaque",uses:["decmul"],outil:"la multiplication : coût total = mensualité × nombre de mois, puis on compare au prix comptant.",
make(){
const P=(x)=>T(x)+" €";
const p=pk([600,800,1000]),m=pk([24,36]),r=pk([30,35,40]),tot=r*m;
return{titre:"Le téléphone « gratuit »",q:"Un forfait annonce un téléphone à "+P(0)+" (au lieu de "+P(p)+" à l'achat), avec un abonnement à "+P(r)+" par mois pendant "+m+" mois. Un forfait sans téléphone, avec les mêmes services, coûte "+P(10)+" par mois.",
bet:{q:"Le téléphone est-il vraiment gratuit ?",choices:["Oui, c'est écrit 0","Non, on le paie dans l'abonnement"],good:1},
calc:{label:"Supplément payé sur toute la durée (abonnement avec téléphone − abonnement sans)",value:(r-10)*m},
reveal:"Sur "+m+" mois : "+M(r+" \\cdot "+m+" = "+N(tot))+" contre "+M("10 \\cdot "+m+" = "+10*m)+". Différence : "+M(N(tot)+" - "+10*m+" = "+N((r-10)*m))+", "+((r-10)*m>p?"plus que le prix du téléphone acheté seul ("+P(p)+") !":"à comparer au prix du téléphone acheté seul ("+P(p)+").")+" Rien n'est gratuit : on paie simplement en plusieurs fois."};
}});

add({key:"dominos",fam:"enigme",uses:[],outil:"le dénombrement sans répétition des paires : on compte les dominos dont le plus petit nombre vaut 0, puis 1, puis 2…",
make(){
const n=pk([4,6,9,12]),v=((n+1)*(n+2))/ 2;
return{titre:"Le jeu de dominos",q:"Chaque domino porte deux nombres de points, de 0 à "+n+" (les doubles comme "+n+"-"+n+" existent). Un jeu complet contient chaque domino une seule fois : 2-5 et 5-2, c'est le même domino.",
bet:{q:"Combien de dominos contient le jeu complet ?",choices:["Moins de "+(n+1)*2,"Entre "+(n+1)*2+" et "+(n+1)*(n+1),"Exactement "+(n+1)*(n+1)],good:1},
calc:{label:"Nombre de dominos",value:v},
reveal:"Dominos dont le plus petit nombre vaut 0 : "+(n+1)+" ; qui commencent à 1 : "+n+" ; à 2 : "+(n-1)+" ; … ; et enfin le double "+n+"-"+n+". Total : "+M("1 + 2 + \\dots + "+(n+1)+" = "+v)+". Le jeu classique (0 à 6) en compte 28."};
}});
add({key:"sprint",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : distance ÷ durée donne des m/s ; on multiplie par 3,6 pour passer en km/h.",
make(){
const[t,lab]=pk([[9.58,"le record du monde"],[10.5,"un très bon sprinteur"],[13,"un élève rapide"],[15,"un élève qui court tranquillement"]]),v=Math.round((100/ t)*3.6*10)/ 10;
return{titre:"Le 100 mètres",q:"Sur 100 m, "+lab+" correspond à un temps de "+M(N(t)+"\\ \\text{s}")+". Sur une route en ville, la vitesse est souvent limitée à "+M("30\\ \\text{km/h}")+".",
bet:{q:"Ce coureur serait-il en excès de vitesse dans une zone 30 ?",choices:["Oui","Non"],good:v>30?0:1},
calc:{label:"Vitesse moyenne (en km/h, au dixième)",value:v,round:0.1},
reveal:M("100 \\div "+N(t)+" \\approx "+N(100/ t,2))+" m/s, et "+M(N(100/ t,2)+" \\cdot 3{,}6 \\approx "+N(v))+" km/h. "+(v>30?"Plus que 30 km/h en moyenne : et en pointe, le recordman dépasse même 44 km/h !":"Moins de 30 km/h : pas d'amende pour cette fois.")};
}});
add({key:"partsgateau",fam:"quotidien",uses:["angles"],outil:"les angles : un tour complet fait 360° ; pour n parts égales, chaque part fait 360° ÷ n.",
make(){
const n=pk([7,9,11,12]),v=Math.round((360/ n)*10)/ 10;
return{titre:"Couper le gâteau d'anniversaire",q:"Vous êtes "+n+" autour d'un gâteau rond et tout le monde veut une part égale. Tu coupes depuis le centre.",
bet:{q:"Quel angle doit faire chaque part au centre ?",choices:["Un angle droit","Moins de 60°","Plus de 90°"],good:1},
calc:{label:"Angle de chaque part (en degrés, au dixième)",value:v,round:0.1},
reveal:M("360 \\div "+n+(Number.isInteger(360/ n)?" = ":" \\approx ")+N(v))+"°. "+(Number.isInteger(360/ n)?"":"Pas facile à couper à l'œil ! ")+"Astuce : avec "+(n===12?"12, on coupe comme le cadran d'une horloge (une part par heure).":"un nombre de parts qui divise 360 (6, 8, 10, 12…), le partage est plus simple.")};
}});

add({key:"drapeau3",fam:"enigme",uses:[],outil:"le dénombrement par étapes : on multiplie le nombre de choix de chaque bande (principe multiplicatif).",
make(){
const k=pk([3,4,5,6]),v=k*(k-1)*(k-1);
return{titre:"Inventer un drapeau",q:"Tu dessines un drapeau à 3 bandes verticales. Tu disposes de "+k+" couleurs, et deux bandes <b>voisines</b> doivent être de couleurs différentes (la 1re et la 3e peuvent être pareilles).",
bet:{q:"Combien de drapeaux différents peux-tu créer ?",choices:["Moins de "+3*k,"Entre "+3*k+" et "+k*k*k,"Exactement "+k*k*k],good:1},
calc:{label:"Nombre de drapeaux",value:v},
reveal:"1re bande : "+k+" choix. 2e : "+(k-1)+" (pas la même que la 1re). 3e : "+(k-1)+" (pas la même que la 2e). Total : "+M(k+" \\cdot "+(k-1)+" \\cdot "+(k-1)+" = "+v)+". Si les trois couleurs devaient être toutes différentes : "+M(k+" \\cdot "+(k-1)+" \\cdot "+(k-2)+" = "+k*(k-1)*(k-2))+" seulement."};
}});
add({key:"motdepasse",fam:"paradoxe",uses:["sci"],outil:"les puissances et la notation scientifique : avec 26 lettres et n caractères, il y a 26ⁿ mots de passe possibles.",
make(){
const n=pk([6,8,10,12]),L=n*Math.log10(26),e=Math.floor(L),a=10**(L-e),s=10**(L-9),j=s/ 86400;
const dur=s<60?"moins d'une minute":s<86400?"quelques heures au plus":j<365?"environ "+Math.round(j)+" jours":"plus de "+T(Math.floor(j/ 365))+" ans";
return{titre:"Le mot de passe en minuscules",q:"Ton mot de passe est formé de "+n+" lettres minuscules (26 possibilités par caractère). Un pirate fait tester par son ordinateur un milliard de mots de passe par seconde.",
bet:{q:"Combien de temps lui faut-il, au pire, pour tous les essayer ?",choices:["Moins d'une minute","Entre une minute et un an","Plus d'un an"],good:s<60?0:j<=365?1:2},
calc:{label:"Nombre de mots de passe : écris-le sous la forme a · 10ⁿ. Que vaut l'exposant ?",value:e},
reveal:M("26^{"+n+"} \\approx "+N(a,1)+" \\cdot 10^{"+e+"}")+" mots de passe. À "+M("10^9")+" par seconde, il faut au pire "+dur+". Chaque caractère de plus multiplie ce temps par 26 : la longueur protège bien plus qu'un mot compliqué mais court."};
}});
add({key:"autruche",fam:"fermi",uses:["decdiv"],outil:"la division : nombre d'œufs de poule = masse de l'œuf d'autruche ÷ masse d'un œuf de poule, dans la même unité.",
make(){
const A=pk([1.4,1.5,1.8]),p=pk([50,60]),v=Math.round((A*1000)/ p);
return{titre:"L'omelette géante",q:"Un œuf d'autruche pèse environ "+M(N(A)+"\\ \\text{kg}")+", un œuf de poule environ "+M(p+"\\ \\text{g}")+".",
bet:{q:"Un œuf d'autruche équivaut à combien d'œufs de poule ?",choices:["Environ 5","Environ 25 à 35","Plus de 100"],good:1},
calc:{label:"Nombre d'œufs de poule (arrondi)",value:v,range:[v-1,v+1]},
reveal:M(N(A)+"\\ \\text{kg} = "+N(A*1000)+"\\ \\text{g}")+", et "+M(N(A*1000)+" \\div "+p+" \\approx "+N(v))+". Une seule omelette nourrit toute une famille, mais il faut environ une heure pour cuire l'œuf dur !"};
}});
add({key:"recuppluie",fam:"quotidien",uses:["vol"],outil:"le volume : 1 mm de pluie sur 1 m², c'est 1 L ; litres = aire du toit (m²) × hauteur de pluie (mm).",
make(){
const S=pk([80,100,120,150]),h=pk([5,12,20,30]),v=S*h;
return{titre:"Récupérer l'eau du toit",q:"Il tombe "+M(h+"\\ \\text{mm}")+" de pluie sur un toit de "+M(S+"\\ \\text{m}^2")+". Toute l'eau est récupérée dans une citerne.",
bet:{q:"Combien de litres récupère-t-on ?",choices:["Quelques litres","Plusieurs centaines ou milliers de litres","Plus d'un million de litres"],good:1},
calc:{label:"Volume récupéré (en L)",value:v},
reveal:"Volume : "+M(S+"\\ \\text{m}^2 \\cdot "+N(h/ 1000)+"\\ \\text{m} = "+N(v/ 1000)+"\\ \\text{m}^3")+", soit "+M(N(v)+"\\ \\text{L}")+". Assez pour arroser un jardin pendant des semaines : un millimètre de pluie, ça paraît peu, mais sur un toit entier…"};
}});
add({key:"plongee",fam:"quotidien",uses:["affine"],outil:"la fonction affine : pression = 1 bar (l'air) + 1 bar par tranche de 10 m d'eau.",
make(){
const d=pk([15,25,30,35,40]),v=1+d/ 10;
return{titre:"Sous l'eau",q:"À la surface, l'air exerce une pression d'environ 1 bar. Sous l'eau, la pression augmente d'environ 1 bar tous les 10 mètres. Une plongeuse descend à "+M(d+"\\ \\text{m}")+".",
bet:{q:"La pression qu'elle subit est…",choices:["d'environ "+M(N(d/ 10))+" bar","plus que ça","moins que ça"],good:1},
calc:{label:"Pression totale (en bar, au dixième)",value:v,round:0.1},
reveal:M("1 + \\frac{"+d+"}{10} = "+N(v))+" bar. Il ne faut pas oublier l'air au-dessus de l'eau ! À cette pression, l'air de ses poumons occupe environ "+M(N(Math.round(100/ v))+"\\,\\%")+" de son volume à la surface : c'est pourquoi on ne remonte jamais en retenant sa respiration."};
}});

add({key:"allumettes",fam:"enigme",uses:[],outil:"le dénombrement organisé : une grille n × n a n + 1 lignes horizontales de n allumettes, et autant de colonnes verticales.",
make(){
const n=pk([3,4,5,10]),v=2*n*(n+1);
return{titre:"La grille d'allumettes",q:"Avec des allumettes, on forme une grille carrée de "+n+" × "+n+" petits carrés (chaque côté d'un petit carré est une allumette, et deux carrés voisins partagent leur allumette).",
bet:{q:"Combien faut-il d'allumettes ?",choices:["4 par carré : "+4*n*n,"Moins que ça","Plus que ça"],good:1},
calc:{label:"Nombre d'allumettes",value:v},
reveal:"Horizontalement : "+(n+1)+" lignes de "+n+" allumettes ; verticalement, pareil. Total : "+M("2 \\cdot "+(n+1)+" \\cdot "+n+" = "+v)+". Compter 4 allumettes par carré compte deux fois toutes celles de l'intérieur !"};
}});
add({key:"cafe",fam:"paradoxe",uses:["expo"],outil:"la croissance exponentielle décroissante : à chaque minute, l'écart avec la pièce est multiplié par le même nombre (ici 0,9).",
make(){
const t=pk([5,8,10]),v=Math.round((20+70*0.9**t)*10)/ 10;
return{titre:"Le chocolat chaud qui refroidit",q:"Un chocolat chaud à "+M("90\\,°\\text{C}")+" refroidit dans une pièce à "+M("20\\,°\\text{C}")+". Chaque minute, l'écart entre sa température et celle de la pièce diminue de "+pc(10)+". Il a perdu 7 degrés pendant la première minute.",
bet:{q:"Quelle est sa température après "+t+" minutes ?",choices:["Il perd 7 degrés par minute : "+M(N(90-7*t))+" °C","Plus chaud que ça","Plus froid que ça"],good:1},
calc:{label:"Température après "+t+" minutes (en °C, au dixième)",value:v,round:0.1},
reveal:"L'écart vaut d'abord 70 degrés, puis il est multiplié par 0,9 chaque minute : "+M("20 + 70 \\cdot 0{,}9^{"+t+"} \\approx "+N(v))+" °C. Plus il est proche de la température de la pièce, plus il refroidit lentement : il n'arrive jamais tout à fait à 20 °C."};
}});
add({key:"chainealim",fam:"fermi",uses:["puiss"],outil:"les puissances : à chaque niveau de la chaîne alimentaire, environ 10 % seulement de l'énergie passe au niveau suivant ; on multiplie par 0,1 à chaque étape.",
make(){
const[k,lab]=pk([[2,"un herbivore qui mange ces plantes"],[3,"un petit carnivore qui mange ces herbivores"],[4,"un grand prédateur au sommet de la chaîne"]]),E=pk([100000,1000000]),v=E/ 10**(k-1);
return{titre:"La pyramide de l'énergie",q:"Des plantes captent "+T(E)+" unités d'énergie du Soleil. À chaque niveau de la chaîne alimentaire, environ "+pc(10)+" de l'énergie passe au niveau suivant (le reste sert à vivre, bouger, se chauffer).",
bet:{q:"Combien d'unités en reçoit "+lab+" ?",choices:["Environ la moitié","Une toute petite fraction","Presque tout"],good:1},
calc:{label:"Énergie reçue (en unités)",value:v},
reveal:(k===2?"Plantes → herbivore : une étape":k===3?"Plantes → herbivore → petit carnivore : deux étapes":"Plantes → herbivore → petit carnivore → prédateur : trois étapes")+", donc "+M(N(E)+" \\cdot 0{,}1^{"+(k-1)+"} = "+N(E/ 10**(k-1)))+". "+"C'est pourquoi il y a bien moins de prédateurs que d'herbivores."};
}});

add({key:"gateau3d",fam:"enigme",uses:[],outil:"la régularité : en coupant dans l'espace, chaque nouvelle coupe plane traverse les morceaux déjà découpés ; on compte 2, 4, 8, 15, 26…",
make(){
const n=pk([3,4,5]),v=(n**3+5*n+6)/ 6,p=(n*(n+1))/ 2+1;
return{titre:"Couper un gâteau en hauteur aussi",q:"Avec des coupes bien droites, sur une feuille de papier ronde, "+n+" coupes donnent au plus "+p+" morceaux. Mais un gâteau est épais : on peut aussi le couper à l'horizontale ! Avec "+n+" coupes planes (sans déplacer les morceaux)…",
bet:{q:"Combien de morceaux au maximum ?",choices:["Toujours "+p,"Plus de "+p,"Moins de "+p],good:1},
calc:{label:"Nombre maximal de morceaux",value:v},
reveal:"Dans l'espace : 1 coupe → 2, 2 coupes → 4, 3 coupes → 8 (deux coupes verticales en croix et une horizontale), 4 coupes → 15, 5 coupes → 26. Avec "+n+" coupes : "+v+" morceaux. La formule : "+M("\\frac{n^3 + 5n + 6}{6}")+"."};
}});
add({key:"bocal",fam:"fermi",uses:["vol"],outil:"le volume et les pourcentages : les bonbons n'occupent qu'environ 65 % du bocal (il reste des trous) ; nombre = volume occupé ÷ volume d'un bonbon.",
make(){
const V=pk([1,2,3]),b=pk([2,3,4]),v=Math.round((V*1000*0.65)/ b);
return{titre:"Combien de bonbons dans le bocal ?",q:"À la fête de l'école, il faut deviner le nombre de bonbons dans un bocal de "+M(V+"\\ \\text{L}")+". Chaque bonbon occupe environ "+M(b+"\\ \\text{cm}^3")+". Entre des objets ronds, il reste des vides : seuls "+pc(65)+" environ du volume sont remplis.",
bet:{q:"Quelle est la meilleure estimation ?",choices:["Environ "+Math.round(V*1000/ b/ 10)*10+", sans tenir compte des vides","Environ "+Math.round(v/ 10)*10,"Environ "+Math.round(V*100/ b)],good:1},
calc:{label:"Nombre de bonbons estimé",value:v,range:[Math.round(v*0.95),Math.round(v*1.05)]},
reveal:M(V+"\\ \\text{L} = "+N(V*1000)+"\\ \\text{cm}^3")+", dont "+pc(65)+" remplis : "+M(N(V*1000)+" \\cdot 0{,}65 = "+N(V*650))+" cm³. Divisé par "+b+" : environ "+T(v)+" bonbons. Les gagnants de ces concours font exactement ce calcul !"};
}});
add({key:"cible",fam:"paradoxe",uses:["disque"],outil:"l'aire du disque : πr² ; un anneau de rayons r et R a pour aire π(R² − r²) ; la proportion ne dépend pas de π.",
make(){
const n=pk([3,4,5,6]),v=Math.round(((n*n-(n-1)*(n-1))/(n*n))*1000)/ 10;
return{titre:"La cible",q:"Une cible est formée d'un disque central entouré de "+(n-1)+" anneaux de même largeur, soit "+n+" zones en tout (rayons 1, 2, …, "+n+" fois la largeur). Une fléchette lancée au hasard atterrit quelque part sur la cible.",
bet:{q:"Quelle est la probabilité qu'elle tombe dans l'anneau extérieur ?",choices:["Une chance sur "+n+", comme les autres zones","Plus d'une chance sur "+n,"Moins d'une chance sur "+n],good:1},
calc:{label:"Probabilité (en %, au dixième)",value:v,round:0.1},
reveal:"Aire de la cible : "+M("\\pi \\cdot "+n+"^2")+" ; aire de l'anneau extérieur : "+M("\\pi \\cdot ("+n+"^2 - "+(n-1)+"^2) = \\pi \\cdot "+(2*n-1))+". Probabilité : "+M("\\frac{"+(2*n-1)+"}{"+n*n+"} \\approx "+N(v/ 100,3))+", soit "+pc(v)+", contre "+pc(Math.round(1000/(n*n))/ 10)+" seulement pour le centre. Les anneaux extérieurs sont bien plus grands qu'ils n'en ont l'air."};
}});

add({key:"chasse",fam:"quotidien",uses:["decmul"],outil:"la multiplication : litres par chasse × chasses par jour × personnes × jours.",
make(){
const l=pk([6,9]),c=pk([4,5]),p=pk([3,4,5]),v=l*c*p*365;
return{titre:"La chasse d'eau",q:"Une chasse d'eau utilise environ "+M(l+"\\ \\text{L}")+". Dans une famille de "+p+" personnes, chacun tire la chasse environ "+c+" fois par jour.",
bet:{q:"Combien de litres d'eau potable partent ainsi en un an ?",choices:["Quelques centaines","Des dizaines de milliers","Des millions"],good:1},
calc:{label:"Litres par an",value:v},
reveal:"Par jour : "+M(l+" \\cdot "+c+" \\cdot "+p+" = "+l*c*p)+" L. Par an : "+M(l*c*p+" \\cdot 365 = "+N(v))+" L, de quoi remplir "+(v>30000?"plus de "+Math.floor(v/ 150)+" baignoires":"environ "+Math.round(v/ 150)+" baignoires")+". Une chasse à double touche (3 L ou 6 L) en économise une bonne partie."};
}});
add({key:"puce",fam:"fermi",uses:["prop"],outil:"la proportionnalité : on garde le même rapport « saut ÷ taille » en changeant d'échelle.",
make(){
const t=pk([2,3]),s=pk([20,25,30]),h=pk([150,160,170]),r=(s*10)/ t,v=Math.round((r*h)/ 100);
return{titre:"Sauter comme une puce",q:"Une puce mesure environ "+M(t+"\\ \\text{mm}")+" et peut sauter jusqu'à "+M(s+"\\ \\text{cm}")+" de long. Tu mesures "+M(h+"\\ \\text{cm}")+". Si tu sautais aussi loin qu'une puce, en proportion de ta taille…",
bet:{q:"Jusqu'où sauterais-tu ?",choices:["Une dizaine de mètres","Entre 50 et 300 mètres","Plus d'un kilomètre"],good:1},
calc:{label:"Longueur du saut (en m)",value:v,range:[v-2,v+2]},
reveal:M(s+"\\ \\text{cm} = "+s*10+"\\ \\text{mm}")+" : la puce saute "+M(s*10+" \\div "+t+(Number.isInteger(r)?" = ":" \\approx ")+N(r,1))+" fois sa taille. Pour toi : "+M(N(r,1)+" \\cdot "+N(h/ 100)+" \\approx "+v)+" m, la longueur d'un terrain de football ou plus !"};
}});

add({key:"panneau",fam:"quotidien",uses:["decmul"],outil:"l'énergie : puissance (W) × durée (h) = énergie (Wh) ; 1 kWh = 1'000 Wh.",
make(){
const n=pk([6,8,10,12]),P=pk([400,450]),h=pk([3,4]),v=Math.round((n*P*h*365)/ 1000);
return{titre:"Les panneaux sur le toit",q:"Un toit porte "+n+" panneaux solaires de "+M(P+"\\ \\text{W}")+" chacun. Sur l'année, ils produisent en moyenne comme s'ils fonctionnaient à pleine puissance "+h+" heures par jour.",
bet:{q:"Quelle énergie produisent-ils en un an ?",choices:["Quelques centaines de kWh","Plusieurs milliers de kWh","Plus d'un million de kWh"],good:1},
calc:{label:"Énergie par an (en kWh)",value:v,range:[v-2,v+2]},
reveal:"Puissance totale : "+M(n+" \\cdot "+P+" = "+N(n*P))+" W. Par jour : "+M(N(n*P)+" \\cdot "+h+" = "+N(n*P*h))+" Wh. Par an : "+M(N(n*P*h)+" \\cdot 365 \\div 1\\text{'}000 \\approx "+N(v))+" kWh, à peu près la consommation d'électricité d'une famille."};
}});
add({key:"bouchon",fam:"fermi",uses:["decmul"],outil:"la multiplication et la division : longueur du bouchon = nombre de voitures × place occupée par une voiture ÷ nombre de voies.",
make(){
const n=pk([1000,2000,3000,5000]),p=pk([6,7]),w=pk([2,3]),v=Math.round((n*p)/ w/ 100)/ 10;
return{titre:"Le bouchon des vacances",q:"Le jour des départs, "+T(n)+" voitures attendent à l'arrêt avant un tunnel, sur une autoroute à "+w+" voies. À l'arrêt, chaque voiture occupe environ "+M(p+"\\ \\text{m}")+" (sa longueur plus l'espace avec celle de devant).",
bet:{q:"Quelle est la longueur du bouchon ?",choices:["Quelques centaines de mètres","Plusieurs kilomètres","Plus de 100 km"],good:1},
calc:{label:"Longueur du bouchon (en km, au dixième)",value:v,round:0.1},
reveal:"Par voie : "+M(N(n)+" \\div "+w+(Number.isInteger(n/ w)?" = ":" \\approx ")+N(n/ w,1))+" voitures. Longueur : "+M(N(n/ w,1)+" \\cdot "+p+" \\approx "+N((n*p)/ w,0))+" m, soit environ "+M(N(v)+"\\ \\text{km}")+". Les radios trafic font ce calcul à l'envers : longueur du bouchon → nombre de voitures."};
}});
add({key:"adn",fam:"paradoxe",uses:["sci"],outil:"la notation scientifique : (a × 10ⁿ) × (b × 10ᵐ) = (a × b) × 10ⁿ⁺ᵐ ; puis on compare en divisant.",
make(){
const c=pk([3,3.7]),L=c*2e13,e=Math.floor(Math.log10(L)),a=L/ 10**e,v=Math.round(L/ 1.5e11);
return{titre:"Le fil le plus long",q:"Chaque cellule de ton corps contient environ "+M("2\\ \\text{m}")+" d'ADN, très finement enroulé. Ton corps compte environ "+M(N(c)+" \\cdot 10^{13}")+" cellules. La distance de la Terre au Soleil est d'environ "+M("1{,}5 \\cdot 10^{11}\\ \\text{m}")+".",
bet:{q:"Mis bout à bout, ton ADN irait…",choices:["jusqu'au plafond","jusqu'à la Lune, environ","plusieurs centaines de fois jusqu'au Soleil"],good:2},
calc:{label:"Nombre de trajets Terre–Soleil (arrondi)",value:v,range:[Math.round(v*0.95),Math.round(v*1.05)]},
reveal:"Longueur totale : "+M("2 \\cdot "+N(c)+" \\cdot 10^{13} = "+N(a,1)+" \\cdot 10^{"+e+"}")+" m. Divisée par "+M("1{,}5 \\cdot 10^{11}")+" : environ "+T(v)+" trajets Terre–Soleil ! Tout cela tient dans un corps grâce à un enroulement extraordinaire."};
}});

add({key:"douzejours",fam:"enigme",uses:[],outil:"les sommes cumulées : le jour k on reçoit 1 + 2 + … + k cadeaux ; on additionne ces nombres triangulaires.",
make(){
const n=pk([5,8,10,12]),v=(n*(n+1)*(n+2))/ 6,tri=[];for(let k=1;k<=Math.min(n,5);k++)tri.push((k*(k+1))/ 2);
return{titre:"Les "+n+" jours de cadeaux",q:"Une vieille chanson raconte : le 1er jour, on reçoit 1 cadeau ; le 2e jour, 2 nouveaux cadeaux <b>plus</b> encore 1 comme la veille ; le 3e jour, 3 + 2 + 1… et ainsi de suite pendant "+n+" jours.",
bet:{q:"Combien de cadeaux reçoit-on en tout ?",choices:["Moins de 50","Entre 50 et 200","Plus de 200"],good:v<50?0:v<=200?1:2},
calc:{label:"Nombre total de cadeaux",value:v},
reveal:"Par jour : "+tri.join(", ")+(n>5?"…":"")+" (les nombres triangulaires). En tout : "+M("\\frac{"+n+" \\cdot "+(n+1)+" \\cdot "+(n+2)+"}{6} = "+v)+" cadeaux."+(n===12?" Avec 12 jours : 364, presque un par jour de l'année !":"")};
}});
add({key:"brique",fam:"arnaque",uses:["vol"],outil:"le volume du pavé : longueur × largeur × hauteur ; 1 L = 1'000 cm³.",
make(){
const[a,b,c]=pk([[7,7,20.5],[9.5,6.5,16.5],[6,9.5,17.5]]),v=Math.round(a*b*c*10)/ 10;
return{titre:"La brique de lait",q:"Une brique de lait « 1 litre » mesure environ "+M(N(a)+"\\ \\text{cm}")+" × "+M(N(b)+"\\ \\text{cm}")+" × "+M(N(c)+"\\ \\text{cm}")+".",
bet:{q:"La brique peut-elle vraiment contenir un litre ?",choices:["Non, elle est trop petite","Oui, à peu près exactement","Elle pourrait contenir 2 litres"],good:1},
calc:{label:"Volume de la brique (en cm³, au dixième)",value:v,round:0.1},
reveal:M(N(a)+" \\cdot "+N(b)+" \\cdot "+N(c)+" \\approx "+N(v))+" cm³, et "+M("1\\ \\text{L} = 1\\text{'}000\\ \\text{cm}^3")+". Le carton est épais de quelques dixièmes de millimètre et la brique n'est jamais remplie jusqu'en haut : le compte est bon !"};
}});
add({key:"ascenseur",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : durée = distance ÷ vitesse ; 1 km/h ≈ 0,28 m/s, ou 1 m/s = 3,6 km/h.",
make(){
const h=pk([300,450,500]),s=pk([6,10,15]),v=Math.round(h/ s);
return{titre:"L'ascenseur du gratte-ciel",q:"L'ascenseur d'un gratte-ciel monte jusqu'à l'observatoire, à "+M(h+"\\ \\text{m}")+" de hauteur, à la vitesse de "+M(s+"\\ \\text{m/s}")+" (on oublie les phases d'accélération).",
bet:{q:"Combien de temps dure la montée ?",choices:["Moins d'une minute et demie","Environ 5 minutes","Plus de 10 minutes"],good:0},
calc:{label:"Durée de la montée (en s)",value:v},
reveal:M(h+" \\div "+s+(Number.isInteger(h/ s)?" = ":" \\approx ")+v)+" s. Sa vitesse vaut "+M(s+" \\cdot 3{,}6 = "+N(s*3.6))+" km/h : "+(s*3.6>50?"plus vite qu'une voiture en ville, à la verticale !":"comme un vélo rapide, mais à la verticale !")};
}});

add({key:"carremagique",fam:"enigme",uses:[],outil:"la somme des entiers : 1 + 2 + … + m = m(m + 1)/2, répartie également entre les n lignes.",
make(){
const n=pk([3,4,5]),m=n*n,S=(m*(m+1))/ 2,v=S/ n;
return{titre:"Le carré magique",q:"Dans un carré magique de "+n+" × "+n+" cases, on place les nombres de 1 à "+m+", chacun une fois, de façon que chaque ligne, chaque colonne et chaque diagonale ait la même somme.",
bet:{q:"Peut-on connaître cette somme sans construire le carré ?",choices:["Non, elle dépend de la disposition","Oui, elle est toujours la même"],good:1},
calc:{label:"Somme de chaque ligne",value:v},
reveal:"La somme de tous les nombres est "+M("1 + 2 + \\dots + "+m+" = \\frac{"+m+" \\cdot "+(m+1)+"}{2} = "+S)+". Elle se partage également entre les "+n+" lignes : "+M(S+" \\div "+n+" = "+v)+". Pas besoin de trouver le carré pour connaître sa somme magique !"};
}});
add({key:"correspondances",fam:"paradoxe",uses:["proba"],outil:"les probabilités d'événements indépendants : on multiplie ; « tout se passe bien » = 0,9 × 0,9 × …",
make(){
const n=pk([4,5,6]),p=pk([90,95]),v=Math.round(((p/ 100)**n)*1000)/ 10;
return{titre:"Les correspondances",q:"Pour un long voyage, tu prends "+n+" trains et bus à la suite. Chacun est à l'heure avec une probabilité de "+pc(p)+", indépendamment des autres. Il suffit d'un seul retard pour rater une correspondance.",
bet:{q:"Quelle est la probabilité que tout se passe bien ?",choices:["Environ "+pc(p)+", comme chaque trajet","Nettement moins","Plus, car les retards se compensent"],good:1},
calc:{label:"Probabilité que tout soit à l'heure (en %, au dixième)",value:v,round:0.1},
reveal:M(N(p/ 100)+"^{"+n+"} \\approx "+N(v/ 100,3))+", soit "+pc(v)+". Le risque de rater au moins une correspondance est donc d'environ "+pc(Math.round((100-v)*10)/ 10)+". Chaque maillon fiable ne suffit pas : la chaîne entière l'est beaucoup moins."};
}});
add({key:"inflation",fam:"arnaque",uses:["pct","puiss"],outil:"les pourcentages répétés : une hausse de t % par an multiplie le prix par (1 + t/100) chaque année.",
make(){
const t=pk([2,3]),n=pk([10,20,30]),v=Math.round(((1+t/ 100)**n-1)*1000)/ 10;
return{titre:"Les prix qui montent",q:"Les prix augmentent en moyenne de "+pc(t)+" par an. Un ami affirme : « En "+n+" ans, ça ne fait que "+pc(t*n)+" de hausse. »",
bet:{q:"A-t-il raison ?",choices:["Oui, "+t+" × "+n+" = "+t*n,"Non, la hausse est plus grande","Non, la hausse est plus petite"],good:1},
calc:{label:"Hausse totale en "+n+" ans (en %, au dixième)",value:v,round:0.1},
reveal:"Chaque année, les prix sont multipliés par "+M(N(1+t/ 100))+" : en "+n+" ans, par "+M(N(1+t/ 100)+"^{"+n+"} \\approx "+N(1+v/ 100,3))+", soit une hausse de "+pc(v)+" et non "+pc(t*n)+". Les hausses s'appliquent aussi aux hausses précédentes."};
}});

add({key:"cyclistes",fam:"enigme",uses:["vitesse"],outil:"la vitesse : au lieu de suivre chaque aller-retour, on calcule la durée totale, puis distance = vitesse × durée.",
make(){
const d=pk([20,30,40]),c=pk([10,15,20]),m=pk([30,40,50]),t=d/(2*c),v=Math.round(m*t*10)/ 10;
return{titre:"La mouche entre deux vélos",q:"Deux cyclistes, à "+M(d+"\\ \\text{km}")+" l'un de l'autre, roulent l'un vers l'autre, chacun à "+M(c+"\\ \\text{km/h}")+". Une mouche part du premier vélo à "+M(m+"\\ \\text{km/h}")+", touche le second, revient au premier, et ainsi de suite, jusqu'à ce que les vélos se rencontrent.",
bet:{q:"Peut-on calculer la distance totale parcourue par la mouche ?",choices:["Non, il y a une infinité d'allers-retours","Oui, et c'est même facile"],good:1},
calc:{label:"Distance parcourue par la mouche (en km)",value:v,round:0.1},
reveal:"Les vélos se rapprochent de "+M(c+" + "+c+" = "+2*c)+" km par heure : ils se rencontrent après "+M("\\frac{"+d+"}{"+2*c+"} "+(Number.isInteger(t)?"=":"\\approx")+" "+N(t,2))+" h. La mouche vole pendant tout ce temps : "+M(m+" \\cdot "+N(t,2)+(Number.isInteger(m*t)?" = ":" \\approx ")+N(v,1))+" km. Pas besoin d'additionner les allers-retours !"};
}});
add({key:"dentifrice",fam:"fermi",uses:["decdiv"],outil:"la division : durée = quantité totale ÷ consommation par jour.",
make(){
const T0=pk([75,100,125]),g=pk([1,1.5]),b=pk([2,3]),v=Math.floor(T0/(g*b));
return{titre:"Le tube de dentifrice",q:"Un tube contient "+M(T0+"\\ \\text{g}")+" de dentifrice. À chaque brossage, tu en utilises environ "+M(N(g)+"\\ \\text{g}")+", et tu te brosses les dents "+b+" fois par jour.",
bet:{q:"Combien de temps dure le tube ?",choices:["Une semaine environ","Entre deux semaines et deux mois","Environ un an"],good:1},
calc:{label:"Nombre de jours complets",value:v},
reveal:"Par jour : "+M(N(g)+" \\cdot "+b+" = "+N(g*b))+" g. Durée : "+M(T0+" \\div "+N(g*b)+(Number.isInteger(T0/(g*b))?" = ":" \\approx ")+N(T0/(g*b),1))+", soit "+v+" jours complets. Les publicités montrent souvent une bande de dentifrice sur toute la brosse : une noisette suffit, et le tube dure deux fois plus longtemps."};
}});
add({key:"poules",fam:"enigme",uses:["prop"],outil:"la proportionnalité en deux temps : on ramène à 1 poule pendant 1 jour, puis on multiplie par le nombre de poules et par le nombre de jours.",
make(){
const n=pk([6,9,12]),v=(2*n*n)/ 3;
return{titre:"Les poules et les œufs",q:"Une énigme ancienne : « Une poule et demie pond un œuf et demi en un jour et demi. » Combien d'œufs pondent "+n+" poules en "+n+" jours ?",
bet:{q:"Ta première idée ?",choices:[n+" œufs","Plus de "+n*2+" œufs","Moins de "+n+" œufs"],good:1},
calc:{label:"Nombre d'œufs",value:v},
reveal:"Une poule et demie pond un œuf et demi en un jour et demi, donc <b>une</b> poule pond <b>un</b> œuf en un jour et demi, soit "+M("\\frac{2}{3}")+" d'œuf par jour. "+n+" poules pendant "+n+" jours : "+M(n+" \\cdot "+n+" \\cdot \\frac{2}{3} = "+v)+" œufs. Le piège : deux grandeurs changent à la fois."};
}});

add({key:"noeuds",fam:"quotidien",uses:["prop"],outil:"la proportionnalité : 1 nœud = 1 mille marin par heure ≈ 1,852 km/h ; on multiplie par ce coefficient.",
make(){
const k=pk([12,20,25,30]),v=Math.round(k*1.852*10)/ 10;
return{titre:"La vitesse en nœuds",q:"Sur un bateau, la vitesse s'exprime en <b>nœuds</b> : 1 nœud vaut environ "+M("1{,}852\\ \\text{km/h}")+". Un ferry file à "+k+" nœuds.",
bet:{q:"Va-t-il plus vite qu'une voiture qui roule à "+M("50\\ \\text{km/h}")+" ?",choices:["Oui","Non"],good:v>50?0:1},
calc:{label:"Vitesse du ferry (en km/h, au dixième)",value:v,round:0.1},
reveal:M(k+" \\cdot 1{,}852 \\approx "+N(v))+" km/h. Autrefois, on mesurait cette vitesse avec une corde à nœuds réguliers jetée à l'eau : on comptait combien de nœuds filaient pendant un temps donné, d'où le nom !"};
}});
add({key:"echellebateau",fam:"enigme",uses:[],outil:"le bon modèle avant le calcul : un bateau flotte, il monte avec l'eau.",
make(){
const k=pk([5,6,8]),e=pk([20,25,30]),m=pk([2,3,4]);
return{titre:"L'échelle du bateau",q:"Une échelle de corde pend le long d'un bateau amarré au port. "+k+" barreaux sont hors de l'eau, espacés de "+M(e+"\\ \\text{cm}")+". La marée monte de "+M(m*e+"\\ \\text{cm}")+" pendant l'heure suivante.",
bet:{q:"Combien de barreaux seront hors de l'eau après une heure ?",choices:[(k-m)+" barreaux",k+" barreaux",(k+m)+" barreaux"],good:1},
calc:{label:"Barreaux hors de l'eau",value:k},
reveal:"Le piège : "+M(m*e+" \\div "+e+" = "+m)+" barreaux noyés, il en resterait "+(k-m)+"… Mais le bateau flotte : il monte avec la marée, et l'échelle avec lui. Il reste "+k+" barreaux hors de l'eau. Avant de calculer, on vérifie que le calcul a un sens !"};
}});
add({key:"chiffrespuiss",fam:"paradoxe",uses:["log"],outil:"le logarithme décimal : un entier N a ⌊log N⌋ + 1 chiffres, et log(2ⁿ) = n × log 2 ≈ n × 0,301.",
make(){
const n=pk([50,64,100,200]),v=Math.floor(n*Math.log10(2))+1;
return{titre:"Combien de chiffres ?",q:"On calcule "+M("2^{"+n+"}")+" (2 multiplié "+n+" fois par lui-même). On sait que "+M("\\log 2 \\approx 0{,}301")+".",
bet:{q:"Combien de chiffres a ce nombre ?",choices:["Environ "+n,"Environ "+Math.round(n/ 3),"Environ "+Math.round(n/ 10)],good:1},
calc:{label:"Nombre de chiffres de 2^"+n,value:v},
reveal:M("\\log(2^{"+n+"}) = "+n+" \\cdot \\log 2 \\approx "+N(n*Math.log10(2),2))+", donc "+M("2^{"+n+"} \\approx 10^{"+N(n*Math.log10(2),2)+"}")+" : il a "+v+" chiffres. Chaque fois qu'on double 10 fois, on gagne environ 3 chiffres, car "+M("2^{10} = 1\\text{'}024 \\approx 10^3")+"."};
}});

add({key:"pneu",fam:"fermi",uses:["decdiv"],outil:"la division : durée de vie = épaisseur utilisable ÷ usure par kilomètre, dans la même unité.",
make(){
const e0=pk([8,9]),lim=pk([2,3]),u=pk([0.1,0.12,0.15]),v=Math.round((((e0-lim)/ u)*1000)/ 100)*100;
return{titre:"Les pneus s'usent",q:"Un pneu neuf a des rainures de "+M(e0+"\\ \\text{mm}")+" de profondeur. On le change quand il n'en reste plus que "+M(lim+"\\ \\text{mm}")+". Il perd environ "+M(N(u)+"\\ \\text{mm}")+" tous les 1'000 km.",
bet:{q:"Combien de kilomètres peut-on rouler avec ce pneu ?",choices:["Quelques milliers","Plusieurs dizaines de milliers","Plus d'un million"],good:1},
calc:{label:"Distance possible (en km, à la centaine)",value:v,range:[v-200,v+200]},
reveal:"Épaisseur utilisable : "+M(e0+" - "+lim+" = "+(e0-lim))+" mm. Nombre de tranches de 1'000 km : "+M((e0-lim)+" \\div "+N(u)+" \\approx "+N((e0-lim)/ u,1))+", soit environ "+T(v)+" km. À 15'000 km par an, cela fait quelques années."};
}});
add({key:"vague",fam:"paradoxe",uses:["rac"],outil:"la racine carrée : en eau profonde, un tsunami avance à environ √(10 × profondeur) mètres par seconde.",
make(){
const h=pk([1000,2500,4000,6000]),v=Math.round(Math.sqrt(10*h)*3.6);
return{titre:"La vague géante",q:"Au large, dans un océan profond de "+M(N(h)+"\\ \\text{m}")+", un tsunami se déplace à une vitesse d'environ "+M("\\sqrt{10 \\cdot h}")+" mètres par seconde, où h est la profondeur en mètres. Au large, la vague ne mesure que quelques dizaines de centimètres de haut.",
bet:{q:"À quelle vitesse avance-t-elle ?",choices:["Comme un nageur","Comme une voiture en ville","Comme un TGV, voire un avion de ligne"],good:2},
calc:{label:"Vitesse (en km/h, arrondie à l'unité)",value:v,range:[v-3,v+3]},
reveal:M("\\sqrt{10 \\cdot "+N(h)+"} = \\sqrt{"+N(10*h)+"} \\approx "+N(Math.sqrt(10*h),1))+" m/s, et "+M("\\times 3{,}6")+" : environ "+T(v)+" km/h. Près des côtes, la profondeur diminue, la vague ralentit… et monte : elle peut dépasser 10 mètres."};
}});
add({key:"balancoire",fam:"quotidien",uses:["rac"],outil:"la racine carrée : la durée d'un aller-retour d'une balançoire vaut environ 2 × √(longueur des cordes) secondes (longueur en mètres).",
make(){
const L=pk([1.5,2,2.5,3,4]),v=Math.round(2*Math.sqrt(L)*100)/ 100;
return{titre:"Le rythme de la balançoire",q:"La durée d'un aller-retour d'une balançoire vaut environ "+M("2\\sqrt{L}")+" secondes, où L est la longueur des cordes en mètres (on ne tient pas compte de l'élan). Les cordes mesurent "+M(N(L)+"\\ \\text{m}")+".",
bet:{q:"Si l'on prend des cordes 4 fois plus longues, l'aller-retour dure…",choices:["4 fois plus longtemps","2 fois plus longtemps","Pareil"],good:1},
calc:{label:"Durée d'un aller-retour (en s, au centième)",value:v,round:0.01},
reveal:M("2\\sqrt{"+N(L)+"} \\approx "+N(v))+" s. Avec des cordes 4 fois plus longues : "+M("2\\sqrt{4L} = 2 \\cdot 2\\sqrt{L}")+", soit 2 fois plus longtemps. Et la masse de l'enfant n'y change rien !"};
}});

add({key:"ecluse",fam:"fermi",uses:["vol"],outil:"le volume du pavé : longueur × largeur × hauteur ; 1 m³ = 1'000 L.",
make(){
const[L,l]=pk([[100,12],[85,12],[190,24],[40,6]]),h=pk([3,5,8]),v=L*l*h;
return{titre:"Le bateau dans l'écluse",q:"Pour faire descendre un bateau, une écluse vide son bassin de "+M(L+"\\ \\text{m}")+" de long et "+M(l+"\\ \\text{m}")+" de large : l'eau baisse de "+M(h+"\\ \\text{m}")+".",
bet:{q:"Combien d'eau part à chaque passage ?",choices:["L'équivalent de quelques baignoires","Des milliers de mètres cubes","Des milliards de litres"],good:1},
calc:{label:"Volume vidé (en m³)",value:v},
reveal:M(L+" \\cdot "+l+" \\cdot "+h+" = "+N(v))+" m³, soit "+M(N(v*1000))+" litres, à chaque bateau. Et pourtant aucune pompe : l'eau descend toute seule, par gravité."};
}});
add({key:"ballonsonde",fam:"paradoxe",uses:["puiss"],outil:"les puissances : si le volume d'une sphère est multiplié par k, son diamètre est multiplié par ∛k (racine cubique).",
make(){
const k=pk([8,27,64,125]),r=Math.round(Math.cbrt(k)),d=pk([2,3]);
return{titre:"Le ballon-sonde qui gonfle",q:"Un ballon-sonde météo part avec un diamètre de "+M(d+"\\ \\text{m}")+". En montant, l'air autour devient si rare que le volume du ballon est multiplié par "+k+".",
bet:{q:"Son diamètre est multiplié par…",choices:[String(k),"beaucoup moins : "+r,String(Math.round(k/ 2))],good:1},
calc:{label:"Diamètre en altitude (en m)",value:d*r},
reveal:"Le volume d'une sphère est proportionnel au cube du diamètre. Volume × "+k+" donne diamètre × "+M("\\sqrt[3]{"+k+"} = "+r)+", car "+M(r+"^3 = "+k)+". Le ballon passe de "+d+" m à "+M(d+" \\cdot "+r+" = "+d*r)+" m, puis il éclate et l'instrument redescend en parachute."};
}});
add({key:"neurones",fam:"fermi",uses:["sci"],outil:"la notation scientifique et les conversions : nombre ÷ (secondes par an) donne des années.",
make(){
const n=pk([86,100]),r=pk([2,5,10]),v=Math.round((n*1e9)/ r/ 31536000);
return{titre:"Compter ses neurones",q:"Ton cerveau compte environ "+M(n+" \\cdot 10^9")+" neurones. Tu décides de les compter, à raison de "+r+" par seconde, jour et nuit, sans pause. Une année dure environ "+M("3{,}15 \\cdot 10^7")+" secondes.",
bet:{q:"Combien de temps te faudrait-il ?",choices:["Quelques semaines","Une vie entière","Des centaines d'années ou plus"],good:2},
calc:{label:"Durée (en années, arrondie)",value:v,range:[Math.round(v*0.97),Math.round(v*1.03)]},
reveal:"Secondes : "+M(n+" \\cdot 10^9 \\div "+r+(r>1?" = "+N(n/ r,1)+" \\cdot 10^9":""))+". Années : "+M("\\div 3{,}15 \\cdot 10^7 \\approx "+N(v))+". Il faudrait environ "+T(v)+" ans !"};
}});

add({key:"jeude",fam:"arnaque",uses:["proba"],outil:"la moyenne des gains (espérance) : chaque face d'un dé équilibré sort en moyenne 1 fois sur 6 ; gain moyen = (1 + 2 + … + 6) ÷ 6 = 3,5.",
make(){
const m=pk([4,5]),n=pk([20,50,100]),v=(m-3.5)*n;
return{titre:"Le stand du dé",q:"À la kermesse, un stand propose : tu mises "+m+" jetons, tu lances un dé équilibré, et tu récupères autant de jetons que le nombre affiché. « Tu peux gagner jusqu'à 6 jetons ! » Tu joues "+n+" fois.",
bet:{q:"En moyenne, sur toutes ces parties…",choices:["tu gagnes des jetons","tu en perds","c'est équilibré"],good:1},
calc:{label:"Jetons perdus en moyenne sur "+n+" parties",value:v},
reveal:"En moyenne, un lancer rapporte "+M("\\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5")+" jetons, pour une mise de "+m+". Tu perds donc "+M(N(m-3.5))+" jeton par partie en moyenne, soit environ "+M(N(m-3.5)+" \\cdot "+n+" = "+N(v))+" jetons. Le stand gagne toujours à la longue : c'est le principe de tous les jeux d'argent."};
}});
add({key:"attente",fam:"paradoxe",uses:["diagr"],outil:"la moyenne : si tu arrives au hasard, ton attente est répartie entre 0 et l'intervalle ; elle vaut en moyenne la moitié de l'intervalle.",
make(){
const t=pk([8,10,12,15,20]),v=t/ 2;
return{titre:"Attendre le bus",q:"Un bus passe exactement toutes les "+t+" minutes. Tu arrives à l'arrêt à un moment au hasard, sans regarder l'horaire.",
bet:{q:"Combien de temps attends-tu en moyenne ?",choices:[t+" minutes","La moitié : "+M(N(v))+" minutes","Presque rien, il y a souvent un bus"],good:1},
calc:{label:"Attente moyenne (en minutes)",value:v,round:0.1},
reveal:"Selon le moment où tu arrives, tu attends entre 0 et "+t+" minutes, et toutes ces durées sont aussi probables : en moyenne "+M("\\frac{0 + "+t+"}{2} = "+N(v))+" minutes. Si les bus arrivent irrégulièrement (deux collés, puis un long trou), l'attente moyenne s'allonge : tu as plus de chances d'arriver pendant le long trou !"};
}});
add({key:"lampe",fam:"paradoxe",uses:["puiss"],outil:"les puissances : l'éclairage reçu diminue comme le carré de la distance à la lampe ; distance × k donne éclairage ÷ k².",
make(){
const d=pk([1,2]),k=pk([2,3,4]),v=k*k;
return{titre:"Lire plus loin de la lampe",q:"Tu lis à "+M(d+"\\ \\text{m}")+" d'une lampe. Tu t'éloignes jusqu'à "+M(d*k+"\\ \\text{m}")+". La lumière qui arrive sur ta page diminue comme le carré de la distance.",
bet:{q:"Ta page est éclairée…",choices:[k+" fois moins","bien plus que "+k+" fois moins","un peu moins"],good:1},
calc:{label:"Combien de fois moins éclairée ?",value:v},
reveal:"Distance multipliée par "+k+", éclairage divisé par "+M(k+"^2 = "+v)+". La même lumière se répartit sur une surface "+v+" fois plus grande. Pour bien lire, rapproche-toi plutôt que de changer d'ampoule !"};
}});

add({key:"systemesolaire",fam:"fermi",uses:["echelle"],outil:"l'échelle : toutes les longueurs sont divisées par le même nombre ; distance réduite = diamètre réduit × (distance réelle ÷ diamètre réel).",
make(){
const b=pk([20,30,50]),v=Math.round((b*107.6)/ 100);
return{titre:"Le système solaire dans la cour",q:"Le Soleil a un diamètre d'environ "+M("1{,}39\\ \\text{million de km}")+" et la Terre est à environ "+M("150\\ \\text{millions de km}")+" de lui. Dans une maquette, le Soleil est un ballon de "+M(b+"\\ \\text{cm}")+" de diamètre.",
bet:{q:"À quelle distance du ballon faut-il placer la Terre ?",choices:["À environ 1 m","À plusieurs dizaines de mètres","À plusieurs kilomètres"],good:1},
calc:{label:"Distance Soleil–Terre dans la maquette (en m)",value:v,range:[v-1,v+1]},
reveal:"La distance vaut "+M("\\frac{150}{1{,}39} \\approx 108")+" diamètres du Soleil. Dans la maquette : "+M(b+"\\ \\text{cm} \\cdot 108 \\approx "+N(b*108)+"\\ \\text{cm}")+", soit environ "+T(v)+" m. Et la Terre ne serait qu'une bille de "+M(N(Math.round(b*100/ 109)/ 10)+"\\ \\text{mm}")+". L'espace est surtout… vide."};
}});
add({key:"livreaudio",fam:"paradoxe",uses:["prop"],outil:"la proportionnalité inverse : à vitesse multipliée par k, la durée est divisée par k (et non diminuée de k − 1 fois la durée).",
make(){
const h=pk([6,9,12]),[k,lab]=pk([[1.5,"1,5"],[2,"2"],[1.25,"1,25"]]),v=Math.round((h/ k)*100)/ 100;
return{titre:"Le livre audio en accéléré",q:"Un livre audio dure "+h+" heures. Tu l'écoutes à la vitesse « × "+lab+" ».",
bet:{q:"Quel temps gagnes-tu ?",choices:[k===2?"La moitié du temps":"Exactement "+pc(Math.round((k-1)*100))+" du temps",k===2?"Moins de la moitié":"Moins que ça","Plus que ça"],good:k===2?0:1},
calc:{label:"Durée d'écoute (en heures, au centième)",value:v,round:0.01},
reveal:"La durée est divisée par "+lab+" : "+M(h+" \\div "+N(k)+(Number.isInteger(h/ k)?" = ":" \\approx ")+N(v))+" h. Tu gagnes "+M(N(Math.round((h-h/ k)*100)/ 100))+" h, soit "+pc(Math.round((1-1/ k)*1000)/ 10)+" du temps"+(k===2?".":", et non "+pc(Math.round((k-1)*100))+".")};
}});

add({key:"scotch",fam:"fermi",uses:["disque"],outil:"l'aire de l'anneau : π(R² − r²) ; la bande déroulée a la même aire, donc longueur = aire ÷ épaisseur.",
make(){
const[R,r]=pk([[4,3],[5,3.8],[3.5,2.5]]),e=pk([0.05,0.04]),A=Math.PI*(R*R-r*r),v=Math.round(A/(e/ 10)/ 100);
return{titre:"Le rouleau de ruban adhésif",q:"Un rouleau de ruban adhésif a un rayon extérieur de "+M(N(R)+"\\ \\text{cm}")+" et un trou de rayon "+M(N(r)+"\\ \\text{cm}")+". Le ruban est épais de "+M(N(e)+"\\ \\text{mm}")+".",
bet:{q:"Quelle longueur de ruban contient le rouleau ?",choices:["Environ 1 m","Quelques dizaines de mètres","Plusieurs kilomètres"],good:1},
calc:{label:"Longueur du ruban (en m)",value:v,range:[Math.round(v*0.95),Math.round(v*1.05)]},
reveal:"Vu de côté, le ruban occupe un anneau d'aire "+M("\\pi("+N(R)+"^2 - "+N(r)+"^2) \\approx "+N(A,1))+" cm². Déroulé, c'est un long rectangle de même aire et de largeur "+M(N(e)+"\\ \\text{mm} = "+N(e/ 10)+"\\ \\text{cm}")+" : longueur "+M("\\approx "+N(A,1)+" \\div "+N(e/ 10)+" \\approx "+N(Math.round(A/(e/ 10))))+" cm, soit environ "+T(v)+" m."};
}});
add({key:"eolienne",fam:"paradoxe",uses:["puiss"],outil:"les puissances : la puissance d'une éolienne est proportionnelle au cube de la vitesse du vent.",
make(){
const[a,b]=pk([[5,10],[4,8],[6,9],[5,15]]),v=Math.round(((b/ a)**3)*100)/ 100;
return{titre:"Le vent double, l'éolienne…",q:"La puissance d'une éolienne est proportionnelle au <b>cube</b> de la vitesse du vent. Le vent passe de "+M(a+"\\ \\text{m/s}")+" à "+M(b+"\\ \\text{m/s}")+".",
bet:{q:"Sa puissance est multipliée par…",choices:["autant que le vent","beaucoup plus que le vent","un peu plus que le vent"],good:1},
calc:{label:"Facteur de puissance (au centième)",value:v,round:0.01},
reveal:"Vent multiplié par "+M("\\frac{"+b+"}{"+a+"}")+", puissance multipliée par "+M("\\left(\\frac{"+b+"}{"+a+"}\\right)^3 \\approx "+N(v))+". C'est pourquoi on installe les éoliennes là où le vent est le plus fort (en altitude, en mer) : quelques mètres par seconde de plus changent tout."};
}});

add({key:"cernes",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions : âge ≈ rayon du tronc ÷ épaisseur d'un cerne (un cerne par an).",
make(){
const d=pk([40,60,80,120]),e=pk([2,2.5,4]),v=Math.round((d/ 2)*10/ e);
return{titre:"L'âge de l'arbre",q:"Le tronc d'un chêne mesure "+M(d+"\\ \\text{cm}")+" de diamètre. Chaque année, l'arbre ajoute un cerne (un anneau de bois) d'environ "+M(N(e)+"\\ \\text{mm}")+" d'épaisseur.",
bet:{q:"Quel âge a l'arbre, environ ?",choices:["Une dizaine d'années","Plusieurs dizaines d'années ou plus d'un siècle","Plus de mille ans"],good:1},
calc:{label:"Âge estimé (en années)",value:v,range:[v-2,v+2]},
reveal:"Attention, les cernes s'empilent sur le <b>rayon</b> : "+M(d+" \\div 2 = "+d/ 2)+" cm, soit "+M(N(d*5)+"\\ \\text{mm}")+". Âge : "+M(N(d*5)+" \\div "+N(e)+" = "+N(v))+" ans. Diviser le diamètre donnerait le double : un piège classique."};
}});
add({key:"deuxas",fam:"paradoxe",uses:["proba"],outil:"les probabilités successives : après un premier tirage sans remise, il reste une carte de moins et un as de moins ; on multiplie les deux probabilités.",
make(){
const[n,a,lab]=pk([[52,4,"as"],[32,4,"as"],[36,4,"as"],[52,13,"cœurs"]]),v=Math.round(((a/ n)*((a-1)/(n-1)))*10000)/ 100;
return{titre:"Deux "+lab+" d'affilée",q:"Dans un jeu de "+n+" cartes bien mélangé, il y a "+a+" "+lab+". Tu tires deux cartes, l'une après l'autre, sans remettre la première.",
bet:{q:"Quelle est la probabilité que ce soient deux "+lab+" ?",choices:["Environ "+pc(Math.round(200*a/ n)/ 2)+" (deux fois la chance d'un seul)","Beaucoup moins que ça","Exactement "+pc(Math.round(1000*a/ n)/ 10)],good:1},
calc:{label:"Probabilité (en %, au centième)",value:v,round:0.01},
reveal:M("\\frac{"+a+"}{"+n+"} \\cdot \\frac{"+(a-1)+"}{"+(n-1)+"} = \\frac{"+a*(a-1)+"}{"+n*(n-1)+"} \\approx "+N(v/ 100,4))+", soit "+pc(v)+". Deux événements à la suite, c'est un produit : la probabilité diminue, elle ne s'additionne pas."};
}});
add({key:"grenouille",fam:"paradoxe",uses:["suitegeom"],outil:"la suite géométrique : chaque saut couvre la moitié de ce qui reste ; après n sauts, il reste 1/2ⁿ de la distance.",
make(){
const n=pk([5,7,10]),D=pk([2,4,8]),r=D/ 2**n,v=Math.round((1-1/ 2**n)*1000)/ 10;
return{titre:"La grenouille qui n'arrive jamais",q:"Une grenouille est à "+M(D+"\\ \\text{m}")+" de la mare. À chaque saut, elle parcourt exactement la <b>moitié</b> de la distance qui lui reste. Elle fait "+n+" sauts.",
bet:{q:"Où en est-elle ?",choices:["Elle est arrivée depuis longtemps","Presque arrivée, mais pas tout à fait","Encore à mi-chemin environ"],good:1},
calc:{label:"Part du trajet parcourue (en %, au dixième)",value:v,round:0.1},
reveal:"Il reste "+M("\\frac{1}{2^{"+n+"}} = \\frac{1}{"+2**n+"}")+" du trajet, soit "+M(N(r*100,2)+"\\ \\text{cm}")+" : elle a parcouru "+pc(v)+". Elle s'approche aussi près qu'on veut de la mare, sans jamais l'atteindre : la somme "+M("\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots")+" tend vers 1."};
}});

add({key:"pavage",fam:"enigme",uses:["angles"],outil:"les angles : autour d'un sommet, les angles des polygones qui se touchent font 360° ; on divise 360° par l'angle d'un polygone.",
make(){
const[nom,a]=pk([["triangles équilatéraux",60],["carrés",90],["hexagones réguliers",120]]),v=360/ a;
return{titre:"Le carrelage parfait",q:"On carrelle un sol uniquement avec des "+nom+" identiques, sans trou ni chevauchement. Chaque angle de ces polygones mesure "+a+"°.",
bet:{q:"Combien de "+nom+" se rejoignent en chaque sommet ?",choices:["Toujours 4, comme les carrés","Ça dépend du polygone","Toujours 3"],good:1},
calc:{label:"Nombre de polygones autour d'un sommet",value:v},
reveal:"Autour d'un sommet, les angles font un tour complet : "+M("360° \\div "+a+"° = "+v)+". Seuls trois polygones réguliers pavent le plan ainsi : triangle (6 par sommet), carré (4) et hexagone (3). Le pentagone (108°) ne marche pas : "+M("360 \\div 108")+" n'est pas entier. Les abeilles ont choisi l'hexagone !"};
}});
add({key:"kheops",fam:"fermi",uses:["volcone"],outil:"le volume de la pyramide : aire de la base × hauteur ÷ 3 ; puis nombre de blocs = volume ÷ volume d'un bloc.",
make(){
const b=pk([1,1.2,1.5]),V=(230*230*146)/ 3,v=Math.round(V/ b/ 1000)*1000;
return{titre:"Les blocs de la grande pyramide",q:"La grande pyramide de Khéops avait une base carrée d'environ "+M("230\\ \\text{m}")+" de côté et une hauteur d'environ "+M("146\\ \\text{m}")+". On suppose qu'elle est pleine, faite de blocs d'environ "+M(N(b)+"\\ \\text{m}^3")+" chacun.",
bet:{q:"Combien de blocs a-t-il fallu ?",choices:["Quelques milliers","Environ deux millions","Plus d'un milliard"],good:1},
calc:{label:"Nombre de blocs (au millier près)",value:v,range:[Math.round(v*0.97),Math.round(v*1.03)]},
reveal:"Volume : "+M("\\frac{230^2 \\cdot 146}{3} \\approx "+N(Math.round(V)))+" m³. Blocs : "+M(N(Math.round(V))+" \\div "+N(b)+" \\approx "+N(v))+". Construite en une vingtaine d'années, cela fait plusieurs centaines de blocs posés chaque jour !"};
}});

add({key:"selmer",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions : 1 m³ = 1'000 L ; masse de sel = volume en litres × grammes de sel par litre.",
make(){
const g=pk([30,35,38]),V=pk([1,2,5]),v=(g*V*1000)/ 1000;
return{titre:"Le sel de la mer",q:"L'eau de mer contient environ "+M(g+"\\ \\text{g}")+" de sel par litre. Dans un marais salant, on laisse s'évaporer "+M(V+"\\ \\text{m}^3")+" d'eau de mer.",
bet:{q:"Quelle masse de sel récolte-t-on ?",choices:["Quelques grammes","Des dizaines de kilos ou plus","Plusieurs tonnes"],good:1},
calc:{label:"Masse de sel (en kg)",value:v},
reveal:M(V+"\\ \\text{m}^3 = "+N(V*1000)+"\\ \\text{L}")+", et "+M(N(V*1000)+" \\cdot "+g+" = "+N(g*V*1000))+" g, soit "+M(N(v)+"\\ \\text{kg}")+". Le Soleil et le vent font tout le travail."};
}});
add({key:"melangejus",fam:"enigme",uses:["pct"],outil:"la moyenne pondérée : on calcule la quantité de jus pur dans chaque bouteille, on additionne, puis on divise par le volume total.",
make(){
let a,p,b,q,v;do{a=pk([1,2,3]);p=pk([10,20,30]);b=pk([1,2,3]);q=pk([50,60,80]);v=(a*p+b*q)/(a+b);}while(a===b||!Number.isInteger(v*10));
return{titre:"Le mélange de jus",q:"Tu verses "+a+" L de boisson à "+pc(p)+" de jus de fruit et "+b+" L de boisson à "+pc(q)+" de jus dans une grande carafe.",
bet:{q:"Quel pourcentage de jus contient le mélange ?",choices:["La moyenne des deux : "+pc((p+q)/ 2),"Plus proche de "+pc(a>b?p:q),"Plus proche de "+pc(a>b?q:p)],good:1},
calc:{label:"Pourcentage de jus dans le mélange (en %, au dixième)",value:v,round:0.1},
reveal:"Jus pur : "+M(a+" \\cdot "+N(p/ 100)+" + "+b+" \\cdot "+N(q/ 100)+" = "+N((a*p+b*q)/ 100))+" L, dans "+(a+b)+" L de mélange : "+M(N((a*p+b*q)/ 100)+" \\div "+(a+b)+(Number.isInteger(v*10)?" = ":" \\approx ")+N(v/ 100,3))+", soit "+pc(v)+". La bouteille la plus grosse pèse plus lourd dans la moyenne."};
}});

add({key:"vache",fam:"fermi",uses:["decdiv"],outil:"la division : nombre de verres = volume total ÷ volume d'un verre, dans la même unité.",
make(){
const L=pk([20,25,30,35]),c=pk([2,2.5]),v=Math.round((L*10)/ c);
return{titre:"La vache laitière",q:"Une vache laitière donne environ "+M(L+"\\ \\text{L}")+" de lait par jour. Un verre contient "+M(N(c)+"\\ \\text{dL}")+".",
bet:{q:"Combien de verres de lait par jour et par vache ?",choices:["Une dizaine","Une centaine environ","Plus de mille"],good:1},
calc:{label:"Nombre de verres",value:v},
reveal:M(L+"\\ \\text{L} = "+L*10+"\\ \\text{dL}")+", et "+M(L*10+" \\div "+N(c)+" = "+v)+" verres. De quoi servir une grande école chaque jour… avec une seule vache !"};
}});
add({key:"carreenergie",fam:"paradoxe",uses:["decdiv"],outil:"l'énergie : pour monter d'une hauteur h, il faut une énergie masse × 10 × h (en joules, masse en kg, h en m) ; donc h = énergie ÷ (masse × 10).",
make(){
const k=pk([20,25,30]),m=pk([40,50,60]),E=k*4184,v=Math.round(E/(m*10));
return{titre:"Un carré de chocolat pour grimper",q:"Un carré de chocolat apporte environ "+k+" kilocalories, soit "+M(N(E)+"\\ \\text{J}")+". Pour monter de h mètres, une personne de m kilos doit fournir environ "+M("m \\cdot 10 \\cdot h")+" joules. Tu pèses "+m+" kg.",
bet:{q:"En théorie, de combien de mètres un carré te permet-il de monter ?",choices:["De quelques marches","D'un immeuble entier ou plus","D'un sommet des Alpes"],good:1},
calc:{label:"Hauteur (en m)",value:v,range:[v-2,v+2]},
reveal:M("h = \\frac{"+N(E)+"}{"+m+" \\cdot 10} \\approx "+N(v))+" m. En réalité, le corps n'utilise qu'environ un quart de cette énergie pour grimper (le reste chauffe) : environ "+M(N(Math.round(v/ 4)))+" m, ce qui reste une bonne tour !"};
}});

add({key:"vis",fam:"quotidien",uses:["decdiv"],outil:"la division : nombre de tours = longueur à visser ÷ pas de la vis (avance par tour), dans la même unité.",
make(){
const L=pk([2,3,4,5]),p=pk([1,1.25,1.5,2]),v=(L*10)/ p;
return{titre:"Combien de tours de tournevis ?",q:"Une vis avance de "+M(N(p)+"\\ \\text{mm}")+" à chaque tour (c'est son « pas »). Elle doit s'enfoncer de "+M(L+"\\ \\text{cm}")+" dans le bois.",
bet:{q:"Combien de tours faut-il donner ?",choices:["Environ "+L,"Une dizaine ou plus","Plus de cent"],good:1},
calc:{label:"Nombre de tours",value:v,round:0.1},
reveal:M(L+"\\ \\text{cm} = "+L*10+"\\ \\text{mm}")+", et "+M(L*10+" \\div "+N(p)+(Number.isInteger(v)?" = ":" \\approx ")+N(v,1))+" tours. Le piège : comparer des centimètres et des millimètres sans convertir."};
}});
add({key:"petanque",fam:"paradoxe",uses:["volcone"],outil:"le volume de la boule : (4/3) × π × r³ ; masse = volume × masse volumique.",
make(){
const d=pk([7.2,7.5,7.8]),r=d/ 2,V=(4/ 3)*Math.PI*r**3,v=Math.round((V*7.8)/ 10)*10;
return{titre:"La boule de pétanque",q:"Une boule de pétanque mesure "+M(N(d)+"\\ \\text{cm}")+" de diamètre et pèse environ "+M("700\\ \\text{g}")+". Elle est en acier, dont la masse volumique vaut "+M("7{,}8\\ \\text{g/cm}^3")+".",
bet:{q:"Si elle était pleine d'acier, pèserait-elle 700 g ?",choices:["Oui, à peu près","Non, bien plus : elle est donc creuse","Non, bien moins"],good:1},
calc:{label:"Masse d'une boule pleine (en g, à la dizaine)",value:v,range:[v-30,v+30]},
reveal:"Volume : "+M("\\frac{4}{3} \\pi \\cdot "+N(r)+"^3 \\approx "+N(V,1))+" cm³. Masse si elle était pleine : "+M(N(V,1)+" \\cdot 7{,}8 \\approx "+N(v))+" g, plus du double de 700 g. Les boules sont donc creuses : un calcul de volume suffit à le savoir sans la scier !"};
}});

add({key:"pommeeau",fam:"quotidien",uses:["pct"],outil:"les pourcentages : masse d'eau = masse totale × pourcentage d'eau ÷ 100.",
make(){
const[f,p]=pk([["une pomme",85],["une tranche de pastèque",92],["un concombre",95],["une banane",75]]),m=pk([150,200,250]),v=(m*p)/ 100;
return{titre:"Croquer de l'eau",q:"Tu manges "+f+" de "+M(m+"\\ \\text{g}")+". Elle contient environ "+pc(p)+" d'eau.",
bet:{q:"Combien de grammes d'eau bois-tu en la mangeant ?",choices:["Quelques grammes","Plus de la moitié de sa masse","Rien, c'est un aliment solide"],good:1},
calc:{label:"Masse d'eau (en g)",value:v,round:0.1},
reveal:M(m+" \\cdot "+N(p/ 100)+" = "+N(v))+" g d'eau, soit presque un verre. Les fruits et légumes fournissent une bonne partie de l'eau dont le corps a besoin."};
}});
add({key:"parking",fam:"fermi",uses:["decdiv"],outil:"la division : nombre de places = aire disponible ÷ aire occupée par une place (allées comprises) ; 1 hectare = 10'000 m².",
make(){
const ha=pk([1,2]),p=pk([25,30]),v=Math.round((ha*10000)/ p);
return{titre:"Le parking d'un hectare",q:"Un parking couvre "+ha+" hectare"+(ha>1?"s":"")+" (1 ha = "+M("10\\text{'}000\\ \\text{m}^2")+"). Une voiture garée occupe environ "+M(p+"\\ \\text{m}^2")+", en comptant sa part des allées pour circuler.",
bet:{q:"Combien de voitures peut-on y garer ?",choices:["Une cinquantaine","Plusieurs centaines","Plus de dix mille"],good:1},
calc:{label:"Nombre de places",value:v,range:[v-2,v+2]},
reveal:M(N(ha*10000)+" \\div "+p+(Number.isInteger((ha*10000)/ p)?" = ":" \\approx ")+N(v))+" places. Un terrain de football (environ 0,7 ha) garerait donc environ "+T(Math.round(7000/ p))+" voitures."};
}});

add({key:"luneeloigne",fam:"fermi",uses:["decmul"],outil:"la multiplication et les conversions : distance = vitesse par an × nombre d'années ; 100'000 cm = 1 km.",
make(){
const[y,lab]=pk([[66e6,"la disparition des dinosaures (66 millions d'années)"],[1e6,"un million d'années"],[300e6,"les premiers reptiles (300 millions d'années)"]]),v=Math.round((3.8*y)/ 100000);
return{titre:"La Lune s'en va",q:"La Lune s'éloigne de la Terre d'environ "+M("3{,}8\\ \\text{cm}")+" par an (on le mesure au laser, grâce à des miroirs déposés sur la Lune). On suppose que ce rythme est resté le même depuis "+lab+".",
bet:{q:"De combien s'est-elle éloignée depuis ?",choices:["De quelques mètres","De quelques kilomètres ou plus","Elle a doublé sa distance"],good:1},
calc:{label:"Éloignement (en km)",value:v,range:[Math.round(v*0.97),Math.round(v*1.03)]},
reveal:M("3{,}8 \\cdot "+N(y)+" = "+N(3.8*y))+" cm, soit "+M(N(3.8*y)+" \\div 100\\text{'}000 \\approx "+N(v))+" km. C'est peu par rapport aux 384'000 km qui nous séparent de la Lune : elle n'a pas doublé sa distance, loin de là."};
}});
add({key:"airpoids",fam:"paradoxe",uses:["decdiv"],outil:"la pression : force = pression × aire ; une force de 10 newtons correspond environ au poids d'1 kg.",
make(){
const S=pk([1,0.5,2]),v=Math.round((101300*S)/ 10);
return{titre:"Le poids de l'air",q:"La pression de l'air au niveau de la mer vaut environ "+M("101\\text{'}300\\ \\text{Pa}")+", c'est-à-dire "+M("101\\text{'}300")+" newtons sur chaque mètre carré. Un poids de 10 newtons correspond environ à une masse d'1 kg. Pense à une surface de "+M(N(S)+"\\ \\text{m}^2")+".",
bet:{q:"L'air au-dessus de cette surface pèse comme…",choices:["Une plume","Un sac de courses","Plusieurs tonnes"],good:2},
calc:{label:"Masse d'air équivalente (en kg)",value:v,range:[v-20,v+20]},
reveal:M("101\\text{'}300 \\cdot "+N(S)+" \\div 10 \\approx "+N(v))+" kg : plusieurs tonnes ! Si nous ne sommes pas écrasés, c'est que l'air pousse dans toutes les directions, et que notre corps pousse aussi de l'intérieur."};
}});

add({key:"braquet",fam:"quotidien",uses:["prop","disque"],outil:"les rapports et le périmètre du cercle : tours de roue = dents du plateau ÷ dents du pignon ; distance = tours × π × diamètre.",
make(){
const[p,g]=pk([[48,12],[50,25],[52,13],[34,17],[44,11]]),d=pk([0.68,0.7]),t=p/ g,v=Math.round(t*Math.PI*d*100)/ 100;
return{titre:"Un tour de pédale",q:"Sur un vélo, le plateau (à l'avant) a "+p+" dents et le pignon (sur la roue arrière) en a "+g+". La roue mesure "+M(N(d)+"\\ \\text{m}")+" de diamètre, pneu compris. Tu fais <b>un seul</b> tour de pédale.",
bet:{q:"De combien avance le vélo ?",choices:["D'environ un tour de roue","De plusieurs tours de roue","D'une fraction de tour de roue"],good:1},
calc:{label:"Distance parcourue (en m, au centième)",value:v,round:0.01},
reveal:"Quand le plateau fait un tour, "+p+" dents passent dans la chaîne : le pignon fait "+M(N(p)+" \\div "+g+" = "+N(t))+" tours, et la roue avec lui. Un tour de roue : "+M("\\pi \\cdot "+N(d)+" \\approx "+N(Math.PI*d,2))+" m. Donc "+M(N(t)+" \\cdot "+N(Math.PI*d,2)+" \\approx "+N(v))+" m par tour de pédale. Changer de vitesse, c'est changer ce rapport."};
}});
add({key:"blondel",fam:"quotidien",uses:["eq1"],outil:"une équation du premier degré : la règle 2h + g = 63 donne g quand on connaît h.",
make(){
const h=pk([16,17,18,19]),H=pk([270,288,306]),v=63-2*h,n=Math.round(H/ h),hr=Math.round((H/ n)*10)/ 10;
return{titre:"L'escalier confortable",q:"Les architectes utilisent depuis le XVIIe siècle la règle de Blondel : un escalier est confortable si "+M("2h + g \\approx 63\\ \\text{cm}")+", où "+M("h")+" est la hauteur d'une marche et "+M("g")+" sa profondeur (le « giron »). On veut des marches de "+M(N(h)+"\\ \\text{cm}")+" de haut.",
bet:{q:"Quelle profondeur faut-il prévoir ?",choices:["Moins de 20 cm","Entre 20 et 35 cm","Plus de 35 cm"],good:1},
calc:{label:"Profondeur de la marche g (en cm)",value:v},
reveal:M("2 \\cdot "+h+" + g = 63")+", donc "+M("g = 63 - "+2*h+" = "+v)+" cm. La règle vient du pas humain : monter une marche « coûte » deux fois plus qu'avancer. Pour monter "+M(N(H)+"\\ \\text{cm}")+" d'un étage, il faudrait "+M(N(H)+" \\div "+h+" \\approx "+N(H/ h,1))+", soit "+n+" marches (de "+M(N(hr)+"\\ \\text{cm}")+" chacune en réalité)."};
}});

add({key:"briquelait",fam:"quotidien",uses:["vol"],outil:"le volume du pavé : hauteur = volume ÷ aire de la base ; 1 L = 1'000 cm³.",
make(){
const[a,b]=pk([[7,7],[6,9],[7,6],[8,6]]),L=pk([1,0.5,1.5]),v=Math.round(((L*1000)/(a*b))*10)/ 10;
return{titre:"La brique de lait",q:"Une brique de lait de "+M(N(L)+"\\ \\text{L}")+" a une base rectangulaire de "+M(a+"\\ \\text{cm}")+" sur "+M(b+"\\ \\text{cm}")+". On néglige l'épaisseur du carton et l'air au-dessus du lait.",
bet:{q:"Quelle doit être sa hauteur ?",choices:["Moins de 10 cm","Entre 10 et 40 cm","Plus de 40 cm"],good:1},
calc:{label:"Hauteur (en cm, au dixième)",value:v,round:0.1},
reveal:M(N(L)+"\\ \\text{L} = "+N(L*1000)+"\\ \\text{cm}^3")+". Aire de la base : "+M(a+" \\cdot "+b+" = "+a*b)+" cm². Hauteur : "+M(N(L*1000)+" \\div "+a*b+" \\approx "+N(v))+" cm. Les vraies briques sont un peu plus hautes : il faut de la place pour l'air et pour le pli du carton."};
}});
add({key:"lancersfrancs",fam:"arnaque",uses:["pct"],outil:"les pourcentages : pour comparer deux réussites, on ramène chacune à 100 essais (réussites ÷ essais × 100).",
make(){
const[[a,n],[b,m]]=pk([[[7,10],[15,20]],[[9,12],[13,16]],[[11,15],[17,24]],[[8,10],[19,25]],[[12,15],[21,28]]]),pa=Math.round((1000*a)/ n)/ 10,pb=Math.round((1000*b)/ m)/ 10,v=Math.round(Math.abs(pa-pb)*10)/ 10;
return{titre:"Le meilleur tireur",q:"Au basket, Léo a réussi "+a+" lancers francs sur "+n+". Sam en a réussi "+b+" sur "+m+". Léo dit : « J'en ai raté "+(n-a)+", Sam en a raté "+(m-b)+" : je suis "+(n-a<m-b?"meilleur":"aussi bon")+" ! »",
bet:{q:"Qui a le meilleur pourcentage de réussite ?",choices:["Léo","Sam","C'est pareil"],good:pa>pb?0:pa<pb?1:2},
calc:{label:"Écart entre les deux pourcentages (en points, au dixième)",value:v,round:0.1},
reveal:"Léo : "+M("\\frac{"+a+"}{"+n+"} = "+N(pa)+"\\ \\%")+". Sam : "+M("\\frac{"+b+"}{"+m+"} = "+N(pb)+"\\ \\%")+". Écart : "+M(N(v))+" points. Compter les ratés ne suffit pas : il faut tenir compte du nombre d'essais."};
}});

add({key:"altitude",fam:"quotidien",uses:["rel"],outil:"les nombres relatifs : la température baisse d'environ 0,65 °C par 100 m de montée ; on soustrait la baisse.",
make(){
const T0=pk([12,15,18,20,22]),h=pk([2500,3000,3500,4000,4500]),v=Math.round((T0-0.65*h/ 100)*10)/ 10;
return{titre:"Plus haut, plus froid",q:"En montagne, dans un air sec, la température baisse d'environ "+M("0{,}65\\ \\text{°C}")+" chaque fois qu'on monte de 100 m. Au bord de la mer, il fait "+M(T0+"\\ \\text{°C}")+". Un alpiniste est au même moment sur un sommet à "+M(N(h)+"\\ \\text{m}")+" d'altitude.",
bet:{q:"Quelle température y fait-il ?",choices:["Il fait encore plus de 10 °C","Il fait autour de 0 °C, ou en dessous","Il fait la même chose qu'en bas"],good:1},
calc:{label:"Température au sommet (en °C, au dixième)",value:v,round:0.1},
reveal:"Baisse : "+M(N(h)+" \\div 100 \\cdot 0{,}65 = "+N(0.65*h/ 100))+" °C. Au sommet : "+M(T0+" - "+N(0.65*h/ 100)+" = "+N(v))+" °C. "+(v<0?"En dessous de zéro : c'est pour cela que les hauts sommets restent enneigés même en été.":"Juste au-dessus de zéro : la neige n'est pas loin.")};
}});

add({key:"boitepliee",fam:"paradoxe",uses:["vol"],outil:"le volume du pavé : en découpant des carrés de côté x aux coins d'un carré de côté c, la boîte mesure (c − 2x) × (c − 2x) × x.",
make(){
const c=pk([24,30,36]),x=pk([2,3,4,5,6,8].filter((t)=>t!==c/ 6)),v=(c-2*x)**2*x,vb=(c-c/ 3)**2*(c/ 6);
return{titre:"La boîte en carton",q:"Dans un carré de carton de "+M(c+"\\ \\text{cm}")+" de côté, on découpe un petit carré de "+M(x+"\\ \\text{cm}")+" à chaque coin, puis on relève les bords pour faire une boîte sans couvercle.",
bet:{q:"Si on découpait des carrés de "+M(c/ 6+"\\ \\text{cm}")+" à la place, la boîte contiendrait…",choices:["Plus","Moins","Autant"],good:0},
calc:{label:"Volume de la boîte avec des carrés de "+x+" cm (en cm³)",value:v},
reveal:"Le fond mesure "+M(c+" - 2 \\cdot "+x+" = "+(c-2*x))+" cm de côté, et la boîte "+x+" cm de haut : "+M((c-2*x)+" \\cdot "+(c-2*x)+" \\cdot "+x+" = "+N(v))+" cm³. Avec "+c/ 6+" cm : "+M((c-c/ 3)+" \\cdot "+(c-c/ 3)+" \\cdot "+c/ 6+" = "+N(vb))+" cm³, le plus grand volume possible. Trop petit, la boîte est plate ; trop grand, le fond rétrécit : le meilleur est entre les deux (on le trouve avec les fonctions, plus tard)."};
}});
add({key:"arbreco2",fam:"fermi",uses:["decdiv"],outil:"la multiplication et la division avec conversions : 1 kg = 1'000 g ; nombre d'arbres = émissions ÷ absorption d'un arbre.",
make(){
const e=pk([100,120,150]),d=pk([8000,10000,12000,15000]),a=25,kg=(e*d)/ 1000,v=Math.round(kg/ a);
return{titre:"Combien d'arbres ?",q:"Une voiture émet environ "+M(e+"\\ \\text{g}")+" de CO₂ par kilomètre et roule "+M(N(d)+"\\ \\text{km}")+" par an. Un arbre adulte absorbe en moyenne environ "+M(a+"\\ \\text{kg}")+" de CO₂ par an (c'est une estimation : cela dépend beaucoup de l'arbre).",
bet:{q:"Combien d'arbres faudrait-il pour absorber le CO₂ de cette voiture ?",choices:["Un ou deux","Quelques dizaines","Des milliers"],good:1},
calc:{label:"Nombre d'arbres (arrondi à l'unité)",value:v,range:[v-1,v+1]},
reveal:"Émissions : "+M(e+" \\cdot "+N(d)+" = "+N(e*d))+" g, soit "+M(N(kg)+"\\ \\text{kg}")+" par an. Arbres : "+M(N(kg)+" \\div "+a+" \\approx "+v)+". Toute une petite forêt pour une seule voiture !"};
}});

add({key:"octave",fam:"paradoxe",uses:["puiss"],outil:"les puissances : monter d'un demi-ton multiplie la fréquence par le même nombre r, avec r¹² = 2 ; n demi-tons : × rⁿ.",
make(){
const[n,nom]=pk([[3,"le do au-dessus"],[5,"le ré au-dessus"],[7,"le mi au-dessus"],[12,"le la de l'octave suivante"],[19,"le mi de l'octave suivante"]]),v=Math.round(440*2**(n/ 12));
return{titre:"La gamme et les puissances",q:"Le la du diapason vibre à "+M("440\\ \\text{Hz}")+" (440 vibrations par seconde). Sur un piano, chaque touche (blanche ou noire) monte d'un demi-ton, et 12 demi-tons plus haut, la fréquence a exactement doublé. Chaque demi-ton multiplie donc la fréquence par le même nombre "+M("r")+", avec "+M("r^{12} = 2")+", soit "+M("r \\approx 1{,}0595")+". On monte de "+n+" demi-tons, jusqu'à "+nom+".",
bet:{q:"La fréquence augmente-t-elle de "+n+" fois le même nombre de hertz ?",choices:["Oui, on ajoute toujours autant","Non, les écarts grandissent en montant","Non, les écarts diminuent en montant"],good:1},
calc:{label:"Fréquence atteinte (en Hz, arrondie à l'unité)",value:v,range:[v-1,v+1]},
reveal:M("440 \\cdot r^{"+n+"} = 440 \\cdot 2^{"+n+"/12} \\approx "+N(v))+" Hz. On ne monte pas en ajoutant, on monte en multipliant : le premier demi-ton ajoute environ 26 Hz, mais un demi-ton une octave plus haut en ajoute environ 52. C'est pour cela que les cordes graves d'un piano sont bien plus longues que les aiguës."};
}});
add({key:"doigtsbinaire",fam:"enigme",uses:["puiss"],outil:"les puissances de 2 : avec n doigts levés ou baissés, il y a 2ⁿ positions, donc on compte de 0 à 2ⁿ − 1.",
make(){
const n=pk([5,8,10]),v=2**n-1;
return{titre:"Compter sur ses doigts",q:"D'habitude, on compte jusqu'à "+n+" sur "+(n===5?"une main":n+" doigts")+". Mais on peut faire mieux : chaque doigt est <b>levé ou baissé</b>, et chaque position différente des doigts représente un nombre différent (tous baissés = 0). C'est ainsi que comptent les ordinateurs, en binaire.",
bet:{q:"Jusqu'à combien peut-on compter ainsi avec "+n+" doigts ?",choices:["Jusqu'à "+2*n,"Jusqu'à quelques dizaines","Bien plus loin"],good:n===5?1:2},
calc:{label:"Plus grand nombre qu'on peut montrer",value:v},
reveal:"Chaque doigt a 2 positions : "+M("2^{"+n+"} = "+N(2**n))+" positions en tout. Comme on commence à 0, on compte jusqu'à "+M(N(2**n)+" - 1 = "+N(v))+". Le pouce vaut 1, l'index 2, le majeur 4, l'annulaire 8… : chaque doigt vaut le double du précédent."};
}});
add({key:"cesar",fam:"enigme",uses:["sci"],outil:"la notation scientifique et le dénombrement : on multiplie les choix possibles (26 × 25 × 24 × … × 1).",
make(){
const t=pk([1,1000,1e6]),lab=t===1?"une clé par seconde":t===1000?"mille clés par seconde":"un million de clés par seconde",ans=4.03e26/ t/ 31557600,e=Math.floor(Math.log10(ans));
return{titre:"Le code secret de César",q:"Jules César chiffrait ses messages en décalant chaque lettre de 3 rangs (A devient D, B devient E…). Il n'y a que 25 décalages possibles : on les essaie tous en quelques minutes. Un code plus malin remplace chaque lettre par une autre lettre quelconque (toutes différentes) : il y a alors "+M("26 \\times 25 \\times 24 \\times \\dots \\times 1 \\approx 4 \\cdot 10^{26}")+" clés possibles. Un ordinateur essaie "+lab+".",
bet:{q:"Combien de temps lui faut-il pour essayer toutes les clés ?",choices:["Quelques heures","Quelques années","Bien plus que l'âge de l'Univers"],good:2},
calc:{label:"Durée en années : écris-la sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:"Une année compte environ "+M("3{,}16 \\cdot 10^{7}")+" secondes. "+M("4 \\cdot 10^{26} \\div "+(t===1?"1":t===1000?"10^{3}":"10^{6}")+" \\div (3{,}16 \\cdot 10^{7}) \\approx "+N(ans/ 10**e,1)+" \\cdot 10^{"+e+"}")+" ans, alors que l'Univers a environ "+M("1{,}4 \\cdot 10^{10}")+" ans. Pourtant ce code se casse facilement : en français, la lettre la plus fréquente est le E. On compte les lettres du message chiffré, et on devine. Le nombre de clés ne suffit pas à faire un bon code !"};
}});

add({key:"richter",fam:"paradoxe",uses:["puiss"],outil:"les puissances de 10 : sur l'échelle de magnitude, un degré de plus multiplie l'amplitude des secousses par 10.",
make(){
const a=pk([4,5,6]),k=pk([2,3]),v=10**k;
return{titre:"Un séisme de magnitude "+(a+k),q:"La magnitude d'un séisme se mesure sur une échelle où chaque degré de plus multiplie par 10 l'amplitude des secousses enregistrées par les sismographes. Un séisme de magnitude "+a+" est ressenti ; un autre atteint la magnitude "+(a+k)+".",
bet:{q:"Ses secousses sont-elles environ "+String(Math.round((a+k)/ a*10)/ 10).replace(".",",")+" fois plus amples, comme le rapport des magnitudes ?",choices:["Oui","Non, c'est beaucoup plus","Non, c'est moins"],good:1},
calc:{label:"Par combien l'amplitude est-elle multipliée ?",value:v},
reveal:k+" degrés de plus : "+M("10^{"+k+"} = "+N(v))+". L'amplitude est multipliée par "+T(v)+", et l'énergie libérée encore bien plus (environ 32 fois par degré). Une échelle « à puissances de 10 » permet de ranger sur quelques chiffres des séismes minuscules et gigantesques."};
}});
add({key:"decibels",fam:"paradoxe",uses:["puiss"],outil:"les puissances de 10 : 10 décibels de plus, c'est un son 10 fois plus intense ; 20 dB de plus, 10² = 100 fois.",
make(){
const[a,la,b,lb]=pk([[60,"une conversation",80,"une rue très passante"],[60,"une conversation",90,"une tondeuse à gazon"],[70,"un aspirateur",100,"un concert dans la salle"],[40,"une bibliothèque",80,"une rue très passante"],[80,"une rue très passante",110,"le pied d'une enceinte de concert"]]),v=10**((b-a)/ 10);
return{titre:"Les décibels trompent",q:"Le volume sonore se mesure en décibels (dB) : chaque fois qu'on ajoute 10 dB, l'intensité du son est multipliée par 10. "+la[0].toUpperCase()+la.slice(1)+" fait environ "+a+" dB, "+lb+" environ "+b+" dB.",
bet:{q:"Le son le plus fort est-il à peu près "+String(Math.round(b/ a*10)/ 10).replace(".",",")+" fois plus intense que l'autre ?",choices:["Oui, comme le rapport des nombres","Non, bien plus","Non, moins"],good:1},
calc:{label:"Par combien l'intensité est-elle multipliée ?",value:v},
reveal:"Écart : "+(b-a)+" dB, soit "+(b-a)/ 10+" fois 10 dB : "+M("10^{"+(b-a)/ 10+"} = "+N(v))+". L'intensité est multipliée par "+T(v)+" ! C'est pourquoi on protège ses oreilles au-delà de 85 dB : quelques décibels de plus abîment beaucoup plus."};
}});

add({key:"baleine",fam:"fermi",uses:["decdiv"],outil:"la division et les conversions : 1 tonne = 1'000 kg ; nombre d'élèves = masse de la baleine ÷ masse d'un élève.",
make(){
const t=pk([120,150,170]),m=pk([45,50,60]),v=Math.round((t*1000)/ m);
return{titre:"Plus lourd qu'une école",q:"La baleine bleue est le plus gros animal ayant jamais vécu : elle peut mesurer 30 m de long et peser environ "+M(t+"\\ \\text{t}")+" (tonnes). Un élève pèse environ "+M(m+"\\ \\text{kg}")+".",
bet:{q:"Combien d'élèves faudrait-il pour faire le même poids ?",choices:["Une classe (environ 25)","Quelques centaines","Plusieurs milliers"],good:2},
calc:{label:"Nombre d'élèves (arrondi à l'unité)",value:v,range:[v-1,v+1]},
reveal:M(t+"\\ \\text{t} = "+N(t*1000)+"\\ \\text{kg}")+", et "+M(N(t*1000)+" \\div "+m+" \\approx "+N(v))+" élèves : plusieurs écoles entières ! Son cœur seul pèse environ 180 kg, autant que trois ou quatre élèves."};
}});
add({key:"proxima",fam:"fermi",uses:["sci"],outil:"la notation scientifique : une année-lumière vaut environ 9,46 × 10¹² km ; on multiplie les mantisses et on ajoute les exposants.",
make(){
const[d,nom]=pk([[4.24,"Proxima du Centaure, l'étoile la plus proche du Soleil, est"],[8.6,"Sirius, l'étoile la plus brillante de notre ciel, est"],[25,"Véga est"],[11.4,"Procyon est"]]),km=d*9.46e12,e=Math.floor(Math.log10(km)),ans=km/ 900,ea=Math.floor(Math.log10(ans/ 8766));
return{titre:"Un voyage vers les étoiles",q:"La lumière parcourt environ "+M("9{,}46 \\cdot 10^{12}\\ \\text{km}")+" en un an : c'est une année-lumière. "+nom+" à environ "+M(N(d)+"\\ \\text{années-lumière}")+".",
bet:{q:"En avion de ligne (environ 900 km/h), combien de temps durerait le voyage ?",choices:["Quelques années","Quelques siècles","Des millions d'années"],good:2},
calc:{label:"Distance en km : écris-la sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:M(N(d)+" \\cdot 9{,}46 \\cdot 10^{12} \\approx "+N(km/ 10**e,1)+" \\cdot 10^{"+e+"}")+" km. En avion à 900 km/h, il faudrait environ "+M(N(km/ 900/ 8766/ 10**ea,1)+" \\cdot 10^{"+ea+"}")+" années (une année ≈ 8'766 heures). Même la plus proche des étoiles est incroyablement loin."};
}});

add({key:"echiquier",fam:"paradoxe",uses:["puiss","sci"],outil:"les puissances de 2 : la case n reçoit 2ⁿ⁻¹ grains ; le total des n premières cases vaut 2ⁿ − 1.",
make(){
const n=pk([20,30,40,64]),tot=2**n-1,e=Math.floor(Math.log10(tot));
return{titre:"Les grains de l'échiquier",q:"Selon une légende, l'inventeur des échecs demanda au roi : « 1 grain de riz sur la 1re case, 2 sur la 2e, 4 sur la 3e, et ainsi de suite en doublant à chaque case. » Le roi accepta en riant. On compte les grains des "+n+(n===64?" cases de l'échiquier.":" premières cases."),
bet:{q:"Combien de grains en tout ?",choices:["Quelques milliers","Quelques millions","Bien plus que ça"],good:n===20?1:2},
calc:{label:"Nombre total de grains : écris-le sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:"Total : "+M("1 + 2 + 4 + \\dots + 2^{"+(n-1)+"} = 2^{"+n+"} - 1 \\approx "+N(tot/ 10**e,1)+" \\cdot 10^{"+e+"}")+" grains. "+(n===64?"Avec environ 50 grains par gramme, cela fait des centaines de milliards de tonnes : plusieurs siècles de toute la production mondiale de riz !":"Et ce n'est que le début : chaque case de plus double presque le total.")};
}});
add({key:"carats",fam:"quotidien",uses:["fracmul"],outil:"les fractions : un or à k carats contient k/24 d'or pur ; masse d'or = k/24 × masse du bijou.",
make(){
const k=pk([9,14,18,22]),m=pk([4,6,8,12]),v=Math.round((k/ 24)*m*100)/ 100;
return{titre:"L'or à "+k+" carats",q:"L'or pur est trop mou pour faire des bijoux : on le mélange à d'autres métaux. Les bijoutiers mesurent la pureté en carats : l'or pur fait 24 carats, et un or à "+k+" carats contient "+M("\\frac{"+k+"}{24}")+" d'or pur. Une bague en or "+k+" carats pèse "+M(m+"\\ \\text{g}")+".",
bet:{q:"Quelle masse d'or pur contient-elle ?",choices:["Exactement "+m+" g","Moins de "+m+" g","Plus de "+m+" g"],good:1},
calc:{label:"Masse d'or pur (en g, au centième)",value:v,round:0.01},
reveal:M("\\frac{"+k+"}{24} \\cdot "+m+" = "+N(v))+" g, soit "+pc(Math.round((k/ 24)*1000)/ 10)+" de la bague. Attention, le carat des bijoutiers n'a rien à voir avec le carat des diamants, qui est une masse (0,2 g)."};
}});

add({key:"papierpeint",fam:"quotidien",uses:["decdiv"],outil:"la division avec arrondi au-dessus : bandes = périmètre ÷ largeur d'un lé ; rouleaux = bandes ÷ bandes par rouleau, toujours arrondis au nombre entier supérieur.",
make(){
const[L,l]=pk([[4,3],[5,3],[5,4],[3,3]]),h=pk([2.4,2.5,2.6]),P=2*(L+l),b=Math.ceil(P/ 0.53),pr=Math.floor(10/ h),v=Math.ceil(b/ pr);
return{titre:"Combien de rouleaux ?",q:"On tapisse les quatre murs d'une chambre de "+M(L+"\\ \\text{m}")+" sur "+M(l+"\\ \\text{m}")+", haute de "+M(N(h)+"\\ \\text{m}")+" (on ne retire rien pour la porte et la fenêtre). Un rouleau de papier peint mesure "+M("10\\ \\text{m}")+" de long et "+M("53\\ \\text{cm}")+" de large ; on le découpe en bandes verticales de la hauteur du mur.",
bet:{q:"Suffit-il de diviser la surface des murs par la surface d'un rouleau ?",choices:["Oui, c'est exact","Non, il en faut un peu plus","Non, il en faut un peu moins"],good:1},
calc:{label:"Nombre de rouleaux à acheter",value:v},
reveal:"Tour de la pièce : "+M("2 \\cdot ("+L+" + "+l+") = "+P)+" m, soit "+M(P+" \\div 0{,}53 \\approx "+N(P/ 0.53,1))+", donc "+b+" bandes. Un rouleau donne "+M("10 \\div "+N(h)+" \\approx "+N(10/ h,1))+", donc "+pr+" bandes entières (la chute ne sert à rien). Rouleaux : "+M(b+" \\div "+pr+" \\approx "+N(b/ pr,1))+", donc "+v+". Par les surfaces (un rouleau couvre "+M("10 \\cdot 0{,}53 = 5{,}3\\ \\text{m}^2")+"), on trouverait seulement "+M(N(P*h)+" \\div "+N(5.3)+" \\approx "+N(P*h/ 5.3,1))+" : les chutes coûtent cher !"};
}});

add({key:"stationspatiale",fam:"fermi",uses:["disque"],outil:"le périmètre du cercle : 2πr ; vitesse = distance ÷ durée, avec la durée en heures.",
make(){
const h=pk([400,410,420]),P=pk([92,93]),r=6371+h,L=2*Math.PI*r,v=Math.round(L/(P/ 60)/ 100)*100;
return{titre:"Le tour du monde en "+P+" minutes",q:"La Station spatiale internationale tourne autour de la Terre à environ "+M(h+"\\ \\text{km}")+" d'altitude. Elle fait un tour complet en "+P+" minutes. Le rayon de la Terre vaut environ "+M("6\\text{'}371\\ \\text{km}")+".",
bet:{q:"À quelle vitesse va-t-elle ?",choices:["Comme un avion (environ 900 km/h)","Comme une balle de fusil (environ 3'000 km/h)","Bien plus vite que ça"],good:2},
calc:{label:"Vitesse (en km/h, arrondie à la centaine)",value:v,range:[v-200,v+200]},
reveal:"Rayon de l'orbite : "+M("6\\text{'}371 + "+h+" = "+N(r))+" km. Un tour : "+M("2\\pi \\cdot "+N(r)+" \\approx "+N(Math.round(L)))+" km, en "+M("\\frac{"+P+"}{60}")+" h. Vitesse : environ "+T(v)+" km/h ! Les astronautes voient environ 16 levers de soleil par jour."};
}});

add({key:"poussiereespace",fam:"fermi",uses:["sci"],outil:"la notation scientifique : pour comparer deux masses, on divise les mantisses et on soustrait les exposants.",
make(){
const t=pk([40,50,100]),ans=t*365,y=pk([1e6,1e9]),tot=ans*y,ratio=tot/ 6e21,e=Math.floor(Math.log10(ratio));
return{titre:"La Terre grossit",q:"Chaque jour, la Terre reçoit environ "+M(t+"\\ \\text{tonnes}")+" de poussières venues de l'espace (débris de comètes et d'astéroïdes, minuscules pour la plupart). La masse de la Terre vaut environ "+M("6 \\cdot 10^{21}\\ \\text{tonnes}")+". On imagine que cela dure "+(y===1e6?"un million":"un milliard")+" d'années.",
bet:{q:"La Terre aurait-elle grossi de façon visible ?",choices:["Oui, de plusieurs pour cent","Non, c'est une part infime de sa masse","Elle aurait doublé"],good:1},
calc:{label:"Part de la masse de la Terre : écris-la sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:"Par an : "+M(t+" \\cdot 365 = "+N(ans))+" tonnes. En "+(y===1e6?M("10^{6}"):M("10^{9}"))+" ans : environ "+M(N(tot/ 10**Math.floor(Math.log10(tot)),2)+" \\cdot 10^{"+Math.floor(Math.log10(tot))+"}")+" tonnes. Part de la masse de la Terre : "+M("\\approx "+N(ratio/ 10**e,1)+" \\cdot 10^{"+e+"}")+". Même en un milliard d'années, c'est presque rien !"};
}});

add({key:"mersenne",fam:"fermi",uses:["puiss"],outil:"les puissances de 10 et la division : 2ⁿ a environ n × 0,30103 chiffres ; pages = chiffres ÷ chiffres par page.",
make(){
const[n,an]=pk([[136279841,2024],[82589933,2018],[77232917,2017]]),ch=Math.floor(n*Math.log10(2))+1,p=pk([3000,4000,5000]),v=Math.ceil(ch/ p);
return{titre:"Un nombre premier géant",q:"En "+an+", on a découvert le nombre premier "+M("2^{"+N(n)+"} - 1")+" (un « nombre de Mersenne »). Il s'écrit avec "+M(N(ch))+" chiffres. On veut l'imprimer en entier, avec "+M(N(p))+" chiffres par page.",
bet:{q:"Combien de pages faut-il ?",choices:["Quelques pages","Quelques centaines de pages","Des milliers de pages"],good:2},
calc:{label:"Nombre de pages (arrondi au-dessus)",value:v},
reveal:M(N(ch)+" \\div "+N(p)+" \\approx "+N(ch/ p,1))+", donc "+T(v)+" pages : une pile de plusieurs livres épais pour un seul nombre ! Les chiffres d'une puissance de 2 se comptent sans la calculer : "+M("2^{n}")+" a environ "+M("n \\cdot 0{,}30103")+" chiffres, car "+M("2 \\approx 10^{0{,}30103}")+"."};
}});

add({key:"valise",fam:"paradoxe",uses:["pyth"],outil:"le théorème de Pythagore, deux fois : diagonale du fond, puis diagonale de la boîte (√(L² + l² + h²)).",
make(){
const[L,l,h]=pk([[55,40,20],[70,45,25],[60,40,25],[75,50,30]]),d=Math.round(Math.sqrt(L*L+l*l+h*h)*10)/ 10,u=Math.floor((Math.sqrt(L*L+l*l+h*h)-1)/ 5)*5;
return{titre:"Le parapluie dans la valise",q:"Une valise mesure (à l'intérieur) "+M(L+"\\ \\text{cm}")+" de long, "+M(l+"\\ \\text{cm}")+" de large et "+M(h+"\\ \\text{cm}")+" d'épaisseur. Tu veux y glisser un parapluie pliable de "+M(u+"\\ \\text{cm}")+" de long.",
bet:{q:"Le parapluie, plus long que la valise, peut-il y entrer ?",choices:["Non, il est plus long que la valise","Oui, en le mettant en biais d'un coin à l'autre"],good:1},
calc:{label:"Plus grande longueur possible dans la valise (en cm, au dixième)",value:d,round:0.1},
reveal:"Diagonale du fond : "+M("\\sqrt{"+L+"^2 + "+l+"^2} \\approx "+N(Math.sqrt(L*L+l*l),1))+" cm. Puis, de ce coin jusqu'au coin opposé du couvercle : "+M("\\sqrt{"+L+"^2 + "+l+"^2 + "+h+"^2} \\approx "+N(d))+" cm. Un objet de "+u+" cm, plus long que la valise, y entre en biais !"};
}});

add({key:"echelle75",fam:"quotidien",uses:["trigo"],outil:"la trigonométrie dans le triangle rectangle : hauteur atteinte = longueur × sin(angle) ; écart au pied = longueur × cos(angle).",
make(){
const L=pk([3,4,5,6]),a=75,v=Math.round(L*Math.sin((a*Math.PI)/ 180)*100)/ 100,e=Math.round(L*Math.cos((a*Math.PI)/ 180)*100)/ 100;
return{titre:"La règle des 75°",q:"Pour qu'une échelle ne glisse pas et ne bascule pas en arrière, on conseille de l'incliner d'environ "+M("75°")+" par rapport au sol. Tu as une échelle de "+M(L+"\\ \\text{m}")+", posée contre un mur vertical.",
bet:{q:"À quelle hauteur atteint-elle le mur ?",choices:["Exactement "+L+" m","Un peu moins de "+L+" m","Environ la moitié"],good:1},
calc:{label:"Hauteur atteinte (en m, au centième)",value:v,round:0.01},
reveal:M(L+" \\cdot \\sin(75°) \\approx "+N(v))+" m. Et le pied de l'échelle est à "+M(L+" \\cdot \\cos(75°) \\approx "+N(e))+" m du mur : environ le quart de sa longueur, ce que les artisans retiennent comme « un pas pour quatre »."};
}});

add({key:"etoile5",fam:"enigme",uses:["angles"],outil:"les angles : la somme des angles d'un triangle vaut 180° ; un angle extérieur d'un triangle vaut la somme des deux angles intérieurs non adjacents.",
make(){
const reg=pk([true,false]),v=reg?36:180;
return{titre:"Les pointes de l'étoile",q:"On dessine une étoile à 5 branches d'un seul trait, en reliant chaque sommet d'un pentagone au deuxième sommet suivant, comme sur de nombreux drapeaux."+(reg?" Le pentagone est régulier : les 5 pointes sont égales.":" On additionne les angles des 5 pointes."),
bet:{q:"La somme des angles des 5 pointes vaut…",choices:["moins de 360°","exactement 360°","plus de 360°"],good:0},
calc:{label:reg?"Angle d'une pointe (en degrés)":"Somme des angles des 5 pointes (en degrés)",value:v},
reveal:"En regroupant les angles des pointes grâce aux angles extérieurs des petits triangles, on retrouve les trois angles d'un seul triangle : la somme vaut "+M("180°")+", pour <b>toute</b> étoile tracée ainsi, même déformée. "+(reg?"Les 5 pointes étant égales, chacune mesure "+M("180° \\div 5 = 36°")+".":"Dans l'étoile régulière, chaque pointe mesure donc "+M("36°")+".")};
}});

add({key:"rubik",fam:"fermi",uses:["sci"],outil:"la notation scientifique : durée = nombre de positions ÷ positions par seconde ; une année ≈ 3,16 · 10⁷ s.",
make(){
const[r,lab]=pk([[1,"une position par seconde"],[1000,"mille positions par seconde"],[1e6,"un million de positions par seconde"]]),y=4.3e19/ r/ 3.156e7,e=Math.floor(Math.log10(y));
return{titre:"Toutes les positions du cube",q:"Un cube de Rubik classique (3 × 3 × 3) peut prendre environ "+M("4{,}3 \\cdot 10^{19}")+" positions différentes. Tu essaies de les passer toutes en revue, à raison de "+lab+", sans t'arrêter.",
bet:{q:"Combien de temps te faudrait-il ?",choices:["Quelques jours","Toute une vie","Des millions d'années ou plus"],good:2},
calc:{label:"Durée en années : écris-la sous la forme a · 10ⁿ. Que vaut n ?",value:e},
reveal:M("4{,}3 \\cdot 10^{19} \\div "+(r===1?"1":r===1000?"10^{3}":"10^{6}")+" \\div (3{,}16 \\cdot 10^{7}) \\approx "+N(y/ 10**e,1)+" \\cdot 10^{"+e+"}")+" ans"+(e>=10?", plus que l'âge de l'Univers ("+M("1{,}4 \\cdot 10^{10}")+" ans).":e>=9?", environ le dixième de l'âge de l'Univers.":", plus de quatre fois l'âge de notre espèce (environ 300'000 ans).")+" Pourtant, on a démontré qu'on peut toujours résoudre le cube en 20 mouvements au plus !"};
}});

add({key:"deuxrobinets",fam:"paradoxe",uses:["fracadd"],outil:"l'addition de fractions : en une minute, le premier remplit 1/a de la baignoire, le second 1/b ; ensemble 1/a + 1/b.",
make(){
const[a,b]=pk([[6,12],[10,15],[12,24],[20,30],[8,24]]),v=(a*b)/(a+b);
return{titre:"Deux robinets ensemble",q:"Le robinet d'eau chaude remplit une baignoire en "+a+" minutes. Le robinet d'eau froide la remplit en "+b+" minutes. On ouvre les deux en même temps.",
bet:{q:"Combien de temps faut-il ?",choices:["La moyenne : "+String((a+b)/ 2).replace(".",",")+" minutes","Moins de "+a+" minutes","La somme : "+(a+b)+" minutes"],good:1},
calc:{label:"Durée avec les deux robinets (en minutes)",value:v},
reveal:"En une minute, l'eau chaude remplit "+M("\\frac{1}{"+a+"}")+" de la baignoire et l'eau froide "+M("\\frac{1}{"+b+"}")+". Ensemble : "+M("\\frac{1}{"+a+"} + \\frac{1}{"+b+"} = \\frac{"+(a+b)+"}{"+a*b+"} = \\frac{1}{"+v+"}")+" par minute, donc la baignoire est pleine en "+M(N(v))+" minutes. À deux, on va forcément plus vite que le plus rapide des deux seul !"};
}});

add({key:"guepard",fam:"quotidien",uses:["vitesse"],outil:"la vitesse : convertir des km/h en m/s (÷ 3,6), puis distance = vitesse × durée.",
make(){
const V=pk([100,105,110]),t=9.58,ms=V/ 3.6,v=Math.round(ms*t);
return{titre:"Bolt contre le guépard",q:"En 2009, Usain Bolt a couru le 100 m en "+M("9{,}58\\ \\text{s}")+". Un guépard lancé court à environ "+M(V+"\\ \\text{km/h}")+". Imagine qu'il parte en même temps que Bolt, à pleine vitesse, et qu'il court pendant les "+M("9{,}58\\ \\text{s}")+" de la course.",
bet:{q:"Quelle distance le guépard parcourt-il pendant ce temps ?",choices:["Un peu plus de 100 m","Environ 200 m","Près de 300 m"],good:v>250?2:v>150?1:0},
calc:{label:"Distance du guépard (en m, arrondie à l'unité)",value:v,range:[v-2,v+2]},
reveal:M(V+"\\ \\text{km/h} = "+V+" \\div 3{,}6 \\approx "+N(ms,1)+"\\ \\text{m/s}")+". En "+M("9{,}58\\ \\text{s}")+" : "+M(N(ms,1)+" \\cdot 9{,}58 \\approx "+N(v))+" m, presque trois fois la distance de Bolt. Mais le guépard ne tient cette vitesse que quelques secondes ; sur un marathon, l'humain gagnerait !"};
}});

add({key:"sequoia",fam:"fermi",uses:["volcone"],outil:"le volume du cône : V = π × r² × h ÷ 3 ; un tronc qui s'affine ressemble plus à un cône qu'à un cylindre.",
make(){
const forme=pk(["cone","cyl"]),r=3.85,h=84,vc=Math.round((Math.PI*r*r*h)/ 3),vy=Math.round(Math.PI*r*r*h),v=forme==="cone"?vc:vy;
return{titre:"Le plus gros arbre du monde",q:"Le séquoia géant « General Sherman », en Californie, mesure environ "+M("84\\ \\text{m}")+" de haut, et son tronc a environ "+M("7{,}7\\ \\text{m}")+" de diamètre à la base. On estime le volume de son tronc en l'imaginant comme "+(forme==="cone"?"un cône.":"un cylindre (ce qui le surestime, car le tronc s'affine vers le haut)."),
bet:{q:"Avec ce calcul, le tronc dépasse-t-il le volume d'une piscine olympique (environ 2'500 m³) ?",choices:["Oui","Non"],good:v>2500?0:1},
calc:{label:"Volume estimé (en m³, arrondi à l'unité)",value:v,range:[v-5,v+5]},
reveal:"Rayon : "+M("7{,}7 \\div 2 = 3{,}85")+" m. "+(forme==="cone"?"Cône : "+M("\\frac{\\pi \\cdot 3{,}85^2 \\cdot 84}{3} \\approx "+N(vc)):"Cylindre : "+M("\\pi \\cdot 3{,}85^2 \\cdot 84 \\approx "+N(vy)))+" m³. Les botanistes mesurent environ 1'490 m³ : le vrai tronc est entre le cône et le cylindre. C'est l'arbre le plus volumineux connu."};
}});

add({key:"airaltitude",fam:"paradoxe",uses:["puiss"],outil:"les puissances : si une quantité est divisée par 2 tous les 5'500 m, à l'altitude h elle est multipliée par (1/2) puissance (h ÷ 5'500).",
make(){
const[h,lab]=pk([[8849,"au sommet de l'Everest (8'849 m)"],[11000,"à l'altitude d'un avion de ligne (11'000 m)"],[4808,"au sommet du mont Blanc (4'808 m)"]]),f=0.5**(h/ 5500),v=Math.round(f*100);
return{titre:"L'air se raréfie",q:"Plus on monte, moins il y a d'air : la pression de l'air (et la quantité d'oxygène qu'on respire à chaque inspiration) est divisée par 2 environ tous les "+M("5\\text{'}500\\ \\text{m}")+". On compare avec le bord de la mer, "+lab+".",
bet:{q:"Que reste-t-il de l'air du bord de mer ?",choices:["Presque tout (plus de 80 %)","Entre un quart et deux tiers","Presque rien (moins de 5 %)"],good:1},
calc:{label:"Part de l'air du bord de mer (en %, arrondie à l'unité)",value:v,range:[v-1,v+1]},
reveal:M(N(h)+" \\div 5\\text{'}500 \\approx "+N(h/ 5500,2))+" fois la moitié : "+M("\\left(\\frac{1}{2}\\right)^{"+N(h/ 5500,2)+"} \\approx "+N(f,2))+", soit environ "+pc(v)+". "+(h>8000?"C'est pourquoi les alpinistes de l'Everest emportent souvent de l'oxygène, et pourquoi la cabine d'un avion est pressurisée.":"C'est pourquoi on s'essouffle vite en haute montagne.")};
}});

add({key:"fusee",fam:"paradoxe",uses:["pct"],outil:"les pourcentages : part = partie ÷ total × 100.",
make(){
const[nom,tot,util,ou]=pk([["Saturn V (missions Apollo)",2970,45,"vers la Lune"],["Saturn V (missions Apollo)",2970,140,"en orbite autour de la Terre"],["Ariane 5",780,20,"en orbite basse"]]),v=Math.round((util/ tot)*1000)/ 10;
return{titre:"Une fusée, c'est surtout du carburant",q:"Au décollage, la fusée "+nom+" pèse environ "+M(N(tot)+"\\ \\text{t}")+". Elle peut envoyer environ "+M(util+"\\ \\text{t}")+" "+ou+". Tout le reste (carburant, réservoirs, moteurs) est consommé ou largué en route.",
bet:{q:"Quelle part de la masse de départ arrive "+ou+" ?",choices:["Environ la moitié","Environ un quart","Quelques pour cent au plus"],good:2},
calc:{label:"Part de la masse de départ (en %, au dixième)",value:v,round:0.1},
reveal:M("\\frac{"+util+"}{"+N(tot)+"} \\approx "+N(util/ tot,3))+", soit environ "+pc(v)+". Pour emporter un peu de masse, il faut emporter du carburant… pour porter ce carburant, et ainsi de suite : c'est la tyrannie de la fusée."};
}});

add({key:"cyclique",fam:"enigme",uses:["decmul"],outil:"la multiplication posée et l'écriture décimale de 1/7 = 0,142857142857… (la période se répète).",
make(){
const k=pk([2,3,4,5,6]),v=142857*k;
return{titre:"Le nombre qui tourne",q:"Prends le nombre "+M("142\\text{'}857")+" et multiplie-le par "+k+". Observe bien les chiffres du résultat.",
bet:{q:"Que remarques-tu ?",choices:["Ce sont les mêmes chiffres, dans le même ordre circulaire","Les chiffres n'ont rien à voir","Le résultat a deux chiffres de plus"],good:0},
calc:{label:"142'857 × "+k+" = ?",value:v},
reveal:M("142\\text{'}857 \\cdot "+k+" = "+N(v))+" : les chiffres 1, 4, 2, 8, 5, 7 reviennent dans le même ordre, en partant d'ailleurs, comme sur un cercle. Cela marche de 2 à 6. Et "+M("142\\text{'}857 \\cdot 7 = 999\\text{'}999")+" ! Le secret : "+M("\\frac{1}{7} = 0{,}142857\\,142857\\dots")+", et les fractions "+M("\\frac{2}{7}, \\frac{3}{7}, \\dots")+" ont la même période qui tourne."};
}});
add({key:"kaprekar",fam:"enigme",uses:[],outil:"le calcul posé et la régularité : on recommence la même opération jusqu'à tomber sur un nombre qui ne bouge plus.",
make(){
const start=pk([3524,2111,8028,1234,5732,9831]);let x=start,n=0;const steps=[];
while(x!==6174&&n<10){const d=String(x).padStart(4,"0").split("").sort();const a=+d.slice().reverse().join(""),b=+d.join("");steps.push(a+" − "+b+" = "+(a-b));x=a-b;n++;}
return{titre:"Le trou noir 6174",q:"Prends le nombre "+M(String(start))+". Range ses chiffres du plus grand au plus petit, puis du plus petit au plus grand, et soustrais le second du premier. Recommence avec le résultat (en gardant 4 chiffres, avec des zéros devant s'il le faut).",
bet:{q:"Que se passe-t-il quand on recommence encore et encore ?",choices:["Les nombres changent sans fin","On tombe toujours sur le même nombre, qui ne bouge plus","On finit par trouver 0"],good:1},
calc:{label:"Combien d'étapes faut-il pour arriver au nombre qui ne bouge plus ?",value:n},
reveal:steps.join(" ; ")+". On arrive à 6174 en "+n+" étape"+(n>1?"s":"")+" : 7641 − 1467 = 6174, il ne bouge plus. C'est vrai pour tous les nombres à 4 chiffres qui ne sont pas faits d'un seul chiffre répété : au plus 7 étapes (constante de Kaprekar)."};
}});

add({key:"syracuse",fam:"enigme",uses:[],outil:"le calcul et la régularité : nombre pair → on le divise par 2 ; impair → on le multiplie par 3 et on ajoute 1.",
make(){
const s=pk([6,7,9,11,12,15,27]);let x=s,n=0,mx=s;const L=[s];
while(x!==1){x=x%2?3*x+1:x/ 2;n++;mx=Math.max(mx,x);if(L.length<12)L.push(x);}
return{titre:"La suite de Syracuse",q:"Choisis le nombre "+s+". S'il est pair, divise-le par 2 ; s'il est impair, multiplie-le par 3 et ajoute 1. Recommence avec le résultat, jusqu'à tomber sur 1.",
bet:{q:"Combien d'étapes faut-il pour arriver à 1 ?",choices:["Moins de 10","Entre 10 et 30","Plus de 30"],good:n<10?0:n<=30?1:2},
calc:{label:"Nombre d'étapes jusqu'à 1",value:n},
reveal:L.join(" → ")+(n+1>L.length?" → … → 1":"")+" : "+n+" étapes, en montant jusqu'à "+T(mx)+(s===27?" (oui, en partant de 27 !)":"")+". Tous les nombres essayés, jusqu'à des milliards de milliards, finissent par tomber sur 1. Mais personne n'a jamais su le démontrer : c'est un problème ouvert."};
}});
add({key:"nombreparfait",fam:"enigme",uses:["multdiv"],outil:"les diviseurs : on liste tous les diviseurs d'un nombre (sauf lui-même) et on les additionne.",
make(){
const n=pk([28,12,20,496,18,24]),D=[];for(let d=1;d<n;d++)if(n%d===0)D.push(d);const v=D.reduce((a,b)=>a+b,0);
return{titre:"Les nombres parfaits",q:"Les Grecs appelaient « parfait » un nombre égal à la somme de ses diviseurs autres que lui-même. Par exemple, les diviseurs de 6 autres que 6 sont 1, 2 et 3, et "+M("1 + 2 + 3 = 6")+". On regarde le nombre "+N(n).replace("{,}",",")+".",
bet:{q:"Ce nombre est-il parfait ?",choices:["Oui","Non, la somme est plus petite","Non, la somme est plus grande"],good:v===n?0:v<n?1:2},
calc:{label:"Somme de ses diviseurs autres que lui-même",value:v},
reveal:"Diviseurs : "+D.join(", ")+". Somme : "+T(v)+(v===n?" : il est parfait !":v<n?", plus petite que "+n+" (on dit « déficient »).":", plus grande que "+n+" (on dit « abondant »).")+" On ne connaît qu'une cinquantaine de nombres parfaits : 6, 28, 496, 8'128… et on ne sait toujours pas s'il en existe un impair."};
}});

add({key:"goldbach",fam:"enigme",uses:["multdiv"],outil:"les nombres premiers : on essaie chaque premier p ≤ n ÷ 2 et on regarde si n − p est aussi premier.",
make(){
const n=pk([20,24,30,36,40,48,60]),pr=(x)=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;},W=[];
for(let p=2;p<=n/ 2;p++)if(pr(p)&&pr(n-p))W.push(p+" + "+(n-p));const v=W.length;
return{titre:"La conjecture de Goldbach",q:"En 1742, Christian Goldbach écrit à Euler que tout nombre pair plus grand que 2 semble être la somme de deux nombres premiers (par exemple "+M("10 = 3 + 7 = 5 + 5")+"). On cherche toutes les façons d'écrire "+n+" ainsi (sans compter l'ordre : 3 + 7 et 7 + 3, c'est pareil).",
bet:{q:"Combien de façons y a-t-il ?",choices:["Une seule","Quelques-unes (2 à 6)","Plus de 6"],good:v===1?0:v<=6?1:2},
calc:{label:"Nombre de façons d'écrire "+n+" comme somme de deux premiers",value:v},
reveal:n+" = "+W.join(" = ")+" : "+v+" façons. Plus le nombre pair est grand, plus il y a de façons. On l'a vérifié par ordinateur jusqu'à "+M("4 \\cdot 10^{18}")+", mais personne ne l'a démontré : près de trois siècles plus tard, c'est toujours une conjecture !"};
}});
add({key:"nombresamis",fam:"enigme",uses:["multdiv"],outil:"les diviseurs : on cherche tous les nombres qui divisent n sans reste (sauf n lui-même), par paires d et n ÷ d, puis on les additionne.",
make(){
const[a,b]=pk([[220,284],[1184,1210],[2620,2924]]),D=[];for(let d=1;d<a;d++)if(a%d===0)D.push(d);const v=D.reduce((x,y)=>x+y,0);
return{titre:"Des nombres amis",q:"Pythagore aurait dit qu'un ami est « un autre moi-même ». Prends le nombre "+T(a)+" et additionne tous ses diviseurs, sauf "+T(a)+" lui-même.",
bet:{q:"Que vaut cette somme, comparée à "+T(a)+" ?",choices:["Plus petite","Exactement "+T(a),"Plus grande"],good:2},
calc:{label:"Somme des diviseurs de "+T(a)+" (sans "+T(a)+")",value:v},
reveal:"Les diviseurs : "+D.map((d)=>T(d)).join(" ; ")+". Leur somme vaut "+T(v)+". Et si tu additionnes les diviseurs de "+T(b)+" (sans lui-même), tu retombes sur "+T(a)+" ! Ces deux nombres sont <b>amis</b> : chacun est la somme des diviseurs de l'autre. Le couple "+T(220)+" et "+T(284)+" est connu depuis l'Antiquité ; "+T(1184)+" et "+T(1210)+" n'a été trouvé qu'en 1866, par un garçon italien de 16 ans, Niccolò Paganini (pas le violoniste)."};
}});

add({key:"tour1089",fam:"enigme",uses:["arith"],outil:"l'écriture en base dix : abc = 100a + 10b + c ; la différence entre abc et cba vaut 99 × (a − c), toujours un multiple de 99.",
make(){
let a,b,c;do{a=pk([3,4,5,6,7,8,9]);b=pk([0,1,2,3,4,5,6,7,8,9]);c=pk([1,2,3,4,5,6]);}while(a-c<2);
const n=100*a+10*b+c,r=100*c+10*b+a,d=n-r,ds=String(d).padStart(3,"0"),dr=+ds.split("").reverse().join(""),v=d+dr;
return{titre:"Le tour du 1089",q:"Un magicien te demande de choisir un nombre à trois chiffres dont le premier et le dernier chiffre diffèrent d'au moins 2, par exemple "+T(n)+". Retourne-le ("+T(r)+"), puis soustrais le plus petit du plus grand. Retourne le résultat et ajoute-le au résultat lui-même. Le magicien a écrit sa prédiction à l'avance.",
bet:{q:"Comment le magicien peut-il connaître le résultat ?",choices:["Il ne peut pas, ça dépend du nombre choisi","Le résultat est toujours le même","Il a de la chance une fois sur dix"],good:1},
calc:{label:"Résultat final avec "+T(n),value:v},
reveal:M(N(n)+" - "+N(r)+" = "+N(d))+", retourné : "+ds.split("").reverse().join("")+", et "+M(N(d)+" + "+N(dr)+" = "+N(v))+". Avec n'importe quel nombre, on trouve toujours "+T(1089)+" ! La raison : la différence vaut "+M("99 \\cdot "+(a-c))+", donc c'est toujours 198, 297, 396, 495, 594, 693, 792 ou 891, et chacun ajouté à son retourné donne "+T(1089)+"."};
}});
add({key:"tournesol",fam:"paradoxe",uses:[],outil:"la suite de Fibonacci : chaque nombre est la somme des deux précédents (1, 1, 2, 3, 5, 8, 13…).",
make(){
const F=[1,1];while(F.length<14)F.push(F[F.length-1]+F[F.length-2]);
const[x,y]=pk([[21,34],[34,55],[55,89]]),v=x+y,i=F.indexOf(y);
return{titre:"Les spirales du tournesol",q:"Au cœur d'un tournesol, les graines dessinent des spirales. On en compte "+x+" qui tournent dans un sens et "+y+" dans l'autre. Sur une pomme de pin ou un ananas, on trouve d'autres paires, comme 5 et 8 ou 8 et 13.",
bet:{q:"Ces nombres sont-ils le fruit du hasard ?",choices:["Oui, chaque fleur est différente","Non, ils suivent une règle précise","Ils sont toujours pairs"],good:1},
calc:{label:"Nombre de spirales d'un tournesol plus grand (qui suit "+x+" et "+y+")",value:v},
reveal:"Ce sont des nombres de Fibonacci : "+F.slice(0,i+2).join(", ")+"… Chacun est la somme des deux précédents : "+M(x+" + "+y+" = "+v)+". En poussant chaque nouvelle graine d'un angle constant d'environ 137,5° par rapport à la précédente, la plante remplit son cœur sans laisser de trou, et ces nombres apparaissent d'eux-mêmes."};
}});
CURIEUX.forEach((c)=>{const n=(id)=>NOTIONS.find((x)=>x.id===id);c.uses=c.uses.filter(n);});

const ROMC=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
const romC=(n)=>{let s="";for(const[v,r]of ROMC)while(n>=v){s+=r;n-=v;}return s;};
add({key:"romainfacade",fam:"enigme",uses:["decread"],outil:"la numération romaine : on additionne les symboles, sauf quand un petit symbole est placé devant un plus grand (IV = 4, XC = 90, CM = 900).",
make(){
let y;do y=R.int(1640,1990);while(!/[49]/.test(String(y).slice(1)));
const s=romC(y),sub=s.match(/CM|CD|XC|XL|IX|IV/)[0],subV=ROMC.find((x)=>x[1]===sub)[0],subA={CM:1100,CD:600,XC:110,XL:60,IX:11,IV:6}[sub],bld=pk(["la façade d'une gare","le fronton d'une vieille école","la porte d'une église","une fontaine de la vieille ville"]);
return{titre:"Une date en chiffres romains",q:"Sur "+bld+", une date est gravée en chiffres romains : <b>"+s+"</b>. Les symboles valent "+[["M",N(1000)],["D",500],["C",100],["L",50],["X",10],["V",5],["I",1]].map(([r,v])=>M(r+" = "+v)).join(", ")+".",
bet:{q:"Que vaut le groupe « "+sub+" » dans cette date ?",choices:[(subA>999?"1'100":subA)+" : on additionne",subV+" : le "+sub[0]+" placé avant le "+sub[1]+" se soustrait","Ce n'est pas un nombre"],good:1},
calc:{label:"Année gravée",value:y},
reveal:"<b>"+s+"</b> = "+ROMC.reduce((a,[v,r])=>{let n=a.n,t=a.t;while(n>=v){t.push(N(v));n-=v;}return{n,t};},{n:y,t:[]}).t.map((x)=>M(x)).join(" + ")+" = "+M(N(y))+". Les Romains n'avaient pas de zéro ni de positions : on ne peut pas poser une addition en colonnes avec MCMXCIV ! Notre système positionnel, venu d'Inde par les savants arabes, a gagné l'Europe au Moyen Âge."};
}});
add({key:"binaireordi",fam:"paradoxe",uses:["puiss"],outil:"le binaire : en base 2, chaque chiffre vaut le double de celui de droite (1, 2, 4, 8, 16, 32…).",
make(){
const n=R.int(37,61),b=n.toString(2),w=[...b].map((c,i)=>c==="1"?2**(b.length-1-i):0).filter((x)=>x);
return{titre:"Le nombre "+b+" de l'ordinateur",q:"Un ordinateur ne connaît que deux chiffres, 0 et 1 (courant coupé ou pas). Il écrit le nombre <b>"+b+"</b> : en base 2, en partant de la droite, les chiffres valent 1, 2, 4, 8, 16, 32…",
bet:{q:"Le nombre "+b+" écrit en binaire est-il grand ?",choices:["Plus de cent mille","Environ mille","Moins de cent"],good:2},
calc:{label:"Valeur de "+b+" en base 10",value:n},
reveal:M(w.map(N).join(" + ")+" = "+N(n))+". Six chiffres seulement pour "+N(n)+" : en binaire, les nombres s'écrivent longs mais restent petits. Un octet (8 chiffres binaires) va de 0 à 255."};
}});
add({key:"babylone60",fam:"quotidien",uses:["arith"],outil:"les diviseurs : 60 se partage en parts entières de bien des façons (2, 3, 4, 5, 6, 10, 12, 15, 20, 30).",
make(){
const o=pk([100,50,40]),dv=(n)=>{const t=[];for(let k=2;k<n;k++)if(n%k===0)t.push(k);return t;},a=dv(60),d=dv(o);
return{titre:"Pourquoi 60 minutes dans une heure ?",q:"Il y a plus de "+M(N(4000))+" ans, les savants de Babylone comptaient en base 60. On en a gardé les 60 minutes d'une heure et les 60 secondes d'une minute. Un avantage : on partage facilement une heure en parts égales d'un nombre entier de minutes.",
bet:{q:"Avec une heure de "+o+" minutes, aurait-on autant de partages en minutes entières ?",choices:["Oui, autant ou plus","Non, moins"],good:1},
calc:{label:"En combien de parts égales (plus de 1, moins de 60) peut-on partager 60 minutes en minutes entières ?",value:a.length},
reveal:"60 est divisible par "+a.join(", ")+" : "+a.length+" partages. "+o+" ne l'est que par "+d.join(", ")+" : "+d.length+" partages. Un tiers d'heure = 20 min, un quart = 15 min, un cinquième = 12 min : tout tombe juste. Pour la même raison, un cercle compte 360 degrés."};
}});
add({key:"egyptemult",fam:"enigme",uses:["puiss"],outil:"la multiplication égyptienne : on écrit un facteur comme une somme de puissances de 2, puis on double et on additionne.",
make(){
const a=pk([13,19,21,25,27,29]),b=R.int(14,38),p=[];for(let k=1;k<=a;k*=2)if(a&k)p.push(k);
return{titre:"Multiplier comme un scribe égyptien",q:"Un scribe égyptien doit calculer "+M(a+" \\times "+b)+". Il ne connaît pas les tables de multiplication : il sait seulement <b>doubler</b> et <b>additionner</b>. Il écrit "+M("1 \\times "+b)+", "+M("2 \\times "+b)+", "+M("4 \\times "+b)+", "+M("8 \\times "+b)+"… en doublant à chaque ligne.",
bet:{q:"Peut-il trouver le résultat exact sans les tables ?",choices:["Oui, toujours","Seulement si "+a+" est pair","Non, il lui faut une table"],good:0},
calc:{label:"Résultat de "+a+" × "+b,value:a*b},
reveal:M(N(a)+" = "+p.slice().reverse().join(" + "))+", donc il additionne les lignes "+p.slice().reverse().join(", ")+" : "+M(p.slice().reverse().map((k)=>N(k*b)).join(" + ")+" = "+N(a*b))+". C'est le binaire avant l'heure : tout nombre est une somme de puissances de 2 différentes."};
}});
})();

const Curieux={

build(key,seed){
const c=CURIEUX.find((x)=>x.key===key);if(!c)return null;
seed=seed||Math.floor(Math.random()*46655)+1;
R.seed(seed*7919+[...key].reduce((a,ch)=>a+ch.charCodeAt(0),0));
return{...c.make(),key,fam:c.fam,outil:c.outil,code:"cur-"+key+"-"+seed.toString(36)};
},
fromCode(code){const m=/^cur-([a-z0-9]+)-([a-z0-9]+)$/.exec(code);return m?this.build(m[1],parseInt(m[2],36)):null;},

available(state){
const sys=(state&&state.profile&&state.profile.system)||"CH";
return CURIEUX.filter((c)=>(!c.sys||c.sys===sys)&&c.uses.every((id)=>{
if(state&&state.notions&&state.notions[id])return["vu","encours"].includes(state.notions[id].status);
const n=NOTIONS.find((x)=>x.id===id),g=state&&state.profile?state.profile.grade:9;

if(sys==="FR"&&n&&Array.isArray(n.FR))return n.FR[0]<g;
return n&&n.CH&&n.CH[0]<g;
}));
},

pick(state){
const av=this.available(state);if(!av.length)return null;
const seen=(state&&state.curSeen)||[],lastFam=seen.length?(CURIEUX.find((c)=>c.key===seen[seen.length-1])||{}).fam:null;
let pool=av.filter((c)=>!seen.slice(-8).includes(c.key));
if(!pool.length)pool=av.filter((c)=>c.key!==seen[seen.length-1]);
if(!pool.length)pool=av;
const other=pool.filter((c)=>c.fam!==lastFam);
if(other.length)pool=other;
return this.build(pool[Math.floor(Math.random()*pool.length)].key);
},
};






(function(){
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=(a)=>a[Math.floor(Math.random()*a.length)];
const mil=(n)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"'");
const tm=(n)=>mil(n).replace(/'/g,"\\text{'}");
const svg=(w,h,g,lab)=>`<svg class="fig hist-fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${g}</svg>`;
const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" class="f-txt" text-anchor="middle" font-size="13" ${o}>${t}</text>`;
const f1=(v)=>v.toFixed(1);
const dec=(v,k=2)=>String(+v.toFixed(k)).replace(".","{,}");
const r2=(v,k)=>+v.toFixed(k);
const dm=(v,k=2)=>dec(v,k).replace(/^\d+/,(i)=>tm(+i));

const mayaG=(n,y)=>{
const b=Math.floor(n/ 5),d=n%5,H=58;let yy=y+(H-((d?13:0)+b*11))/ 2,g=`<rect x="100" y="${y}" width="100" height="${H}" rx="6" class="f-soft"/>`;
if(d){for(let i=0;i<d;i++)g+=`<circle cx="${150-(d-1)*8+i*16}" cy="${yy+5}" r="5" class="f-head"/>`;yy+=13;}
for(let i=0;i<b;i++){g+=`<rect x="118" y="${yy+1}" width="64" height="8" rx="3" class="f-head"/>`;yy+=11;}
return g;
};
const mayaW=(n)=>{const b=Math.floor(n/ 5),d=n%5;return[b?b+" barre"+(b>1?"s":""):"",d?d+" point"+(d>1?"s":""):""].filter(Boolean).join(" et ");};

const HISTOIRE=[
{t:"Événement",titre:"Le signe « = » a été inventé en 1557",lien:"Équations",need:["eq1"],
txt:"Le Gallois Robert Recorde en avait assez d'écrire « est égal à » dans ses calculs. Dans son livre <i>The Whetstone of Witte</i> (1557), il propose deux traits parallèles de même longueur, « parce que deux choses ne peuvent être plus égales ». Son signe était beaucoup plus long que le nôtre. Sa toute première équation écrite avec ce signe : 14x + 15 = 71.",
fig:()=>svg(300,120,`<rect x="40" y="38" width="220" height="10" rx="3" class="f-fill"/><rect x="40" y="70" width="220" height="10" rx="3" class="f-fill"/>${T(150,108,"« is equalle to » → =",'font-style="italic"')}${T(150,24,"1557")}`,"le long signe égal de Recorde"),
ex:()=>({q:"Résous la toute première équation écrite avec le signe « = » : \\(14x + 15 = 71\\). Que vaut \\(x\\) ?",value:4,sol:"\\(14x = 71 - 15 = 56\\), donc \\(x = 56 \\div 14 = 4\\)."})},
{t:"Portrait",titre:"Al-Khwârizmî, qui a donné son nom à l'algorithme",lien:"Équations",need:["eq2fact","eq2disc"],
txt:"Savant de Bagdad au IX<sup>e</sup> siècle, al-Khwârizmî écrit un traité sur la résolution des équations, sans aucune lettre : tout est en phrases et en figures. Le mot « algèbre » vient du titre de ce livre (<i>al-jabr</i>) et le mot « algorithme » de son nom, déformé en latin. Pour résoudre « un carré et dix racines valent 39 », il complète un carré avec des rectangles.",
fig:()=>svg(300,150,`<rect x="105" y="45" width="60" height="60" class="f-shape"/>${T(135,80,"x²")}<rect x="105" y="20" width="60" height="25" class="f-fill2"/><rect x="105" y="105" width="60" height="25" class="f-fill2"/><rect x="80" y="45" width="25" height="60" class="f-fill2"/><rect x="165" y="45" width="25" height="60" class="f-fill2"/>${T(135,37,"2,5x",'font-size="11"')}${T(135,122,"2,5x",'font-size="11"')}${[[80,20],[165,20],[80,105],[165,105]].map(([x,y])=>`<rect x="${x}" y="${y}" width="25" height="25" class="f-soft" stroke-dasharray="3 2"/>`).join("")}${T(245,70,"39 + 4 · 6,25",'font-size="12"')}${T(245,88,"= 64 = 8²",'font-size="12"')}`,"carré complété d'al-Khwârizmî"),
ex:()=>({q:"Le problème d'al-Khwârizmî : \\(x^2 + 10x = 39\\), avec \\(x\\) positif. Que vaut \\(x\\) ? (Aide : le grand carré complété a une aire de 64.)",value:3,sol:"Le grand carré a pour côté \\(\\sqrt{64} = 8 = x + 2{,}5 + 2{,}5\\), donc \\(x = 3\\). Vérification : \\(9 + 30 = 39\\)."})},
{t:"Anecdote",titre:"Les fractions des scribes égyptiens",lien:"Fractions",
txt:"Il y a plus de 3500 ans, les scribes égyptiens écrivaient presque toutes leurs fractions comme des sommes de fractions de numérateur 1, toutes différentes. Au lieu de 3/4, ils notaient 1/2 + 1/4. Le papyrus Rhind contient des tables entières de ces décompositions.",
fig:()=>svg(300,110,`<rect x="30" y="20" width="240" height="26" class="f-soft"/><rect x="30" y="20" width="180" height="26" class="f-fill2"/>${T(120,38,"3/4")}<rect x="30" y="62" width="120" height="26" class="f-fill2"/><rect x="150" y="62" width="60" height="26" class="f-shape"/><rect x="210" y="62" width="60" height="26" class="f-soft"/>${T(90,80,"1/2")}${T(180,80,"1/4")}`,"trois quarts égale un demi plus un quart"),
ex:()=>{const[a,b,n]=pk([[2,3,6],[5,6,3],[7,12,12],[3,5,10],[5,8,8],[7,10,5]]);
return{q:`Écris comme un scribe : \\(\\dfrac{${a}}{${b}} = \\dfrac{1}{2} + \\dfrac{1}{n}\\). Que vaut \\(n\\) ?`,value:n,sol:`\\(\\dfrac{${a}}{${b}} - \\dfrac{1}{2} = \\dfrac{1}{${n}}\\), donc \\(n = ${n}\\).`};}},
{t:"Événement",titre:"Le zéro devient un nombre",lien:"Nombres relatifs",
txt:"En 628, le mathématicien indien Brahmagupta donne des règles de calcul avec zéro et avec les nombres négatifs, qu'il appelle des « dettes » (les positifs sont des « fortunes ») : une dette moins zéro est une dette, zéro moins une dette est une fortune… Le zéro n'est plus seulement une place vide : c'est un nombre.",
fig:()=>svg(300,90,`<line x1="20" y1="45" x2="280" y2="45" class="f-line"/>${[-4,-3,-2,-1,0,1,2,3,4].map((k)=>`<line x1="${150+k*30}" y1="39" x2="${150+k*30}" y2="51" class="f-line"/>${T(150+k*30,70,k<0?"−"+-k:k)}`).join("")}<circle cx="150" cy="45" r="7" class="f-dot"/>${T(75,24,"dettes",'font-size="12"')}${T(225,24,"fortunes",'font-size="12"')}`,"droite des nombres avec zéro au centre"),
ex:()=>{const a=ri(3,9),b=ri(a+2,15);
return{q:`Une dette de ${a} moins une dette de ${b} : calcule \\(-${a} - (-${b})\\).`,value:b-a,sol:`\\(-${a} - (-${b}) = -${a} + ${b} = ${b-a}\\) : enlever une dette, c'est gagner.`};}},
{t:"Portrait",titre:"Fibonacci et les chiffres « arabes »",lien:"Suites et calcul",
txt:"En 1202, Léonard de Pise, dit Fibonacci, publie le <i>Liber Abaci</i>. Il y montre aux marchands européens comment calculer avec les chiffres indo-arabes (0 à 9) au lieu des chiffres romains. Il a appris ces méthodes en Afrique du Nord, où travaillait son père. Dans ce livre, un problème de lapins donne la célèbre suite 1, 1, 2, 3, 5, 8…",
fig:()=>svg(300,110,`${[1,1,2,3,5,8].map((v,i)=>`<rect x="${18+i*46}" y="30" width="38" height="38" rx="8" class="${i>1?"f-fill2":"f-soft"}"/>${T(37+i*46,55,v,'font-size="15"')}`).join("")}${T(150,96,"chaque nombre = somme des deux précédents",'font-size="12"')}`,"suite de Fibonacci"),
ex:()=>{const n=ri(9,13),f=[1,1];while(f.length<n)f.push(f.at(-1)+f.at(-2));
return{q:`Dans la suite 1, 1, 2, 3, 5, 8, …, chaque nombre est la somme des deux précédents. Quel est le ${n}<sup>e</sup> nombre ?`,value:f[n-1],sol:`La suite : ${f.join(", ")}. Le ${n}<sup>e</sup> nombre est ${f[n-1]}.`};}},
{t:"Anecdote",titre:"Archimède encadre π",lien:"Cercle et disque",
txt:"Vers 250 av. J.-C., Archimède dessine des polygones réguliers à l'intérieur et à l'extérieur d'un cercle, jusqu'à 96 côtés. Il en déduit que π est compris entre 3 + 10/71 et 3 + 1/7, soit environ entre 3,1408 et 3,1429. Sans calculatrice ! Son point de départ : l'hexagone inscrit, dont le périmètre vaut exactement 3 diamètres.",
fig:()=>{const p=[...Array(6)].map((_,k)=>f1(150+55*Math.cos((k*Math.PI)/ 3))+","+f1(70+55*Math.sin((k*Math.PI)/ 3))).join(" ");
return svg(300,140,`<circle cx="150" cy="70" r="55" class="f-line"/><polygon points="${p}" class="f-fill2"/><line x1="150" y1="70" x2="205" y2="70" class="f-accent" stroke-width="2"/>${T(178,64,"r",'class="f-accent f-txt"')}`,"hexagone inscrit dans un cercle");},
ex:()=>{const r=ri(3,12);
return{q:`Un hexagone régulier est inscrit dans un cercle de rayon ${r} cm (ses côtés mesurent aussi ${r} cm). Quel est son périmètre, en cm ?`,value:6*r,sol:`\\(6 \\cdot ${r} = ${6*r}\\) cm, soit 3 diamètres. Le cercle, un peu plus long, mesure \\(2\\pi \\cdot ${r}\\) cm : donc \\(\\pi > 3\\).`};}},
{t:"Événement",titre:"Ératosthène mesure la Terre",lien:"Proportionnalité et angles",
txt:"Vers 240 av. J.-C., Ératosthène apprend qu'à midi, le jour du solstice d'été, le Soleil éclaire le fond des puits à Syène. Au même moment, à Alexandrie, les ombres font un angle d'environ 7,2°, soit 1/50 du tour complet. La distance entre les deux villes vaut donc 1/50 du tour de la Terre : une estimation étonnamment précise pour l'époque.",
fig:()=>svg(300,150,`<circle cx="150" cy="150" r="110" class="f-shape2"/><line x1="150" y1="150" x2="150" y2="40" class="f-line" stroke-dasharray="4 3"/><line x1="150" y1="150" x2="${f1(150+110*Math.sin(0.35))}" y2="${f1(150-110*Math.cos(0.35))}" class="f-line" stroke-dasharray="4 3"/><path d="M150 120 A30 30 0 0 1 ${f1(150+30*Math.sin(0.35))} ${f1(150-30*Math.cos(0.35))}" class="f-accent" stroke-width="2"/>${T(150,32,"Syène")}${T(215,40,"Alexandrie")}<line x1="40" y1="8" x2="40" y2="34" class="f-blue" stroke-width="2"/><line x1="60" y1="8" x2="60" y2="34" class="f-blue" stroke-width="2"/>${T(50,48,"Soleil",'font-size="11"')}`,"deux villes et l'angle au centre de la Terre"),
ex:()=>{const a=pk([6,7.2,9,10,12]),d=pk([700,750,800,850,900]),k=Math.round(360/ a),C=k*d,A=String(a).replace(".",",");
return{q:`Si l'angle valait ${A}° et la distance entre les deux villes ${d} km, combien mesurerait le tour de la Terre, en km ?`,value:C,sol:`\\(360 \\div ${A.replace(",","{,}")} = ${k}\\) : la distance vaut \\(\\tfrac{1}{${k}}\\) du tour. Tour : \\(${k} \\cdot ${d} = ${tm(C)}\\) km.`};}},
{t:"Anecdote",titre:"Thalès et la hauteur de la pyramide",lien:"Théorème de Thalès",
txt:"Selon un récit rapporté par des auteurs grecs, Thalès aurait mesuré la hauteur d'une pyramide d'Égypte grâce à son ombre, en la comparant à l'ombre d'un bâton planté verticalement. C'est sans doute une légende, mais l'idée est exactement celle des triangles semblables : les rayons du Soleil sont parallèles.",
fig:()=>svg(300,130,`<line x1="10" y1="110" x2="290" y2="110" class="f-line"/><polygon points="40,110 110,30 180,110" class="f-shape"/><line x1="110" y1="30" x2="218" y2="110" class="f-accent" stroke-dasharray="4 3"/><line x1="232" y1="110" x2="232" y2="80" class="f-line" stroke-width="3"/><line x1="232" y1="80" x2="277" y2="110" class="f-accent" stroke-dasharray="4 3"/><line x1="110" y1="110" x2="218" y2="110" class="f-blue" stroke-width="3"/><line x1="232" y1="110" x2="277" y2="110" class="f-blue" stroke-width="3"/>${T(165,126,"ombre",'font-size="11"')}${T(232,72,"bâton",'font-size="11"')}`,"pyramide, bâton et leurs ombres"),
ex:()=>{const[h,s]=pk([[2,3],[1,2],[2,5],[3,4]]),S=ri(20,40)*s,H=(S*h)/ s;
return{q:`Un bâton de ${h} m a une ombre de ${s} m. Au même moment, l'ombre de la pyramide (mesurée depuis son centre) fait ${S} m. Quelle est la hauteur de la pyramide, en m ?`,value:H,sol:`Mêmes proportions : \\(\\dfrac{H}{${S}} = \\dfrac{${h}}{${s}}\\), donc \\(H = ${S} \\cdot ${h} \\div ${s} = ${H}\\) m.`};}},
{t:"Anecdote",titre:"Le petit Gauss et la somme de 1 à 100",lien:"Calcul littéral",
txt:"Selon une anecdote célèbre, l'instituteur du jeune Carl Friedrich Gauss aurait demandé à sa classe d'additionner les nombres de 1 à 100. Gauss aurait répondu presque aussitôt 5050 : 1 + 100, 2 + 99, 3 + 98… font 50 paires qui valent chacune 101.",
fig:()=>svg(300,110,`${[1,2,3,4,5,6,7,8,9,10].map((v,i)=>T(25+i*28,80,v,'font-size="15"')).join("")}${[0,1,2,3,4].map((i)=>`<path d="M${25+i*28} 64 Q 151 ${16+i*8} ${277-i*28} 64" class="f-accent" stroke-width="1.6"/>`).join("")}${T(150,104,"5 paires de 11",'font-size="12"')}`,"nombres de 1 à 10 reliés par paires"),
ex:()=>{const n=pk([20,30,40,50,60,80]),v=(n*(n+1))/ 2;
return{q:`Fais comme Gauss : calcule \\(1 + 2 + 3 + \\ldots + ${n}\\).`,value:v,sol:`${n/ 2} paires qui valent chacune \\(${n+1}\\) : \\(${n/ 2} \\cdot ${n+1} = ${tm(v)}\\).`};}},
{t:"Événement",titre:"Une tablette babylonienne et les triangles rectangles",lien:"Théorème de Pythagore",
txt:"La tablette d'argile Plimpton 322, écrite en Mésopotamie vers 1800 av. J.-C., contient des listes de nombres liés aux triangles rectangles, plus de mille ans avant Pythagore. Sa première ligne contient 119 et 169 : avec 120, ils forment un triangle rectangle. Les spécialistes discutent encore de l'usage exact de la tablette.",
fig:()=>svg(300,120,`<rect x="30" y="15" width="240" height="90" rx="12" class="f-shape2"/>${[0,1,2].map((r)=>[0,1,2,3,4,5,6].map((c)=>`<path d="M${55+c*30} ${35+r*25} l9 4 l-9 4 z" class="f-head"/>`).join("")).join("")}`,"tablette d'argile couverte de signes cunéiformes"),
ex:()=>{const[a,b,c]=pk([[45,60,75],[65,72,97],[33,56,65]]);
return{q:`Un triangle rectangle a des côtés de l'angle droit de ${a} et ${b}. Quelle est la longueur de l'hypoténuse ?`,value:c,sol:`\\(${a}^2 + ${b}^2 = ${tm(a*a)} + ${tm(b*b)} = ${tm(c*c)} = ${c}^2\\), donc l'hypoténuse mesure ${c}.`};}},
{t:"Portrait",titre:"Sophie Germain, alias « Monsieur Le Blanc »",lien:"Nombres premiers",
txt:"Au début du XIX<sup>e</sup> siècle, les femmes ne pouvaient pas étudier à l'École polytechnique. Sophie Germain se procure les cours et envoie ses travaux sous le nom d'un ancien élève, « M. Le Blanc ». Elle correspond même ainsi avec Gauss, qui découvre plus tard qui elle est et la félicite. On appelle aujourd'hui « nombre de Sophie Germain » un nombre premier p tel que 2p + 1 est aussi premier.",
fig:()=>svg(300,110,`<rect x="70" y="20" width="160" height="80" rx="6" class="f-shape2"/><path d="M70 20 L150 65 L230 20" class="f-line"/>${T(150,92,"M. Le Blanc",'font-style="italic"')}`,"lettre signée M. Le Blanc"),
ex:()=>{const[m,p]=pk([[20,23],[30,41],[50,53]]);
return{q:`Quel est le plus petit nombre premier \\(p\\) plus grand que ${m} tel que \\(2p + 1\\) soit aussi premier ?`,value:p,sol:m===20?"\\(23\\) : \\(2 \\cdot 23 + 1 = 47\\), premier.":m===30?"\\(31\\) donne 63 et \\(37\\) donne 75 (non premiers) ; \\(41\\) donne \\(83\\), premier.":"\\(53\\) : \\(2 \\cdot 53 + 1 = 107\\), premier."};}},
{t:"Portrait",titre:"Maryam Mirzakhani, médaille Fields 2014",lien:"Géométrie dans l'espace",
txt:"Née à Téhéran, Maryam Mirzakhani est en 2014 la première femme à recevoir la médaille Fields, la plus haute récompense pour les jeunes mathématiciens. Elle étudiait la géométrie des surfaces courbes (sphères, bouées à un ou plusieurs trous…) et aimait réfléchir en dessinant sur de grandes feuilles.",
fig:()=>svg(300,120,`<ellipse cx="150" cy="60" rx="110" ry="42" class="f-shape"/><path d="M105 58 Q150 80 195 58" class="f-line"/><path d="M115 64 Q150 46 185 64" class="f-line"/>`,"surface en forme de bouée"),
ex:()=>{const n=ri(5,9);
return{q:`Un prisme a pour base un polygone à ${n} côtés. Combien a-t-il d'arêtes ?`,value:3*n,sol:`${n} arêtes en bas, ${n} en haut et ${n} verticales : \\(3 \\cdot ${n} = ${3*n}\\).`};}},
{t:"Événement",titre:"Descartes met la géométrie en équations",lien:"Repère et fonctions",
txt:"En 1637, René Descartes publie <i>La Géométrie</i>. Il y décrit les points par des nombres et les courbes par des équations. C'est aussi lui qui popularise l'habitude de noter les inconnues x, y, z et les nombres connus a, b, c.",
fig:()=>svg(300,140,`<line x1="30" y1="120" x2="280" y2="120" class="f-line"/><line x1="50" y1="135" x2="50" y2="10" class="f-line"/><line x1="50" y1="60" x2="170" y2="60" class="f-grid" stroke-dasharray="3 3"/><line x1="170" y1="60" x2="170" y2="120" class="f-grid" stroke-dasharray="3 3"/><circle cx="170" cy="60" r="5" class="f-dot"/>${T(200,52,"P(x ; y)")}${T(275,135,"x")}${T(40,18,"y")}`,"repère avec un point"),
ex:()=>{const[a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]),x=ri(-3,3),y=ri(-3,3);
return{q:`Dans un repère, A(${x} ; ${y}) et B(${x+a} ; ${y+b}). Quelle est la distance AB ?`,value:c,sol:`Écarts : \\(${a}\\) et \\(${b}\\). \\(AB = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c*c}} = ${c}\\).`};}},
{t:"Portrait",titre:"Leonhard Euler, le Bâlois prolifique",lien:"Fonctions",
txt:"Né à Bâle en 1707, Leonhard Euler est l'un des mathématiciens les plus productifs de l'histoire. Devenu presque aveugle, il continue à publier en dictant ses calculs. On lui doit beaucoup de notations encore utilisées, comme f(x) pour une fonction.",
fig:()=>svg(300,110,`<rect x="40" y="35" width="70" height="40" rx="8" class="f-soft"/>${T(75,60,"x")}<line x1="110" y1="55" x2="140" y2="55" class="f-line"/><path d="M140 49 l10 6 l-10 6 z" class="f-head"/><rect x="150" y="30" width="50" height="50" rx="10" class="f-fill"/><text x="175" y="61" class="f-on" text-anchor="middle" font-size="16">f</text><line x1="200" y1="55" x2="222" y2="55" class="f-line"/><path d="M222 49 l10 6 l-10 6 z" class="f-head"/>${T(262,60,"f(x)")}`,"machine fonction"),
ex:()=>{const a=ri(2,5),k=ri(2,6),b=ri(1,Math.min(9,a*k*k-2));
return{q:`Avec la notation d'Euler : \\(f(x) = ${a}x^2 - ${b}\\). Calcule \\(f(${k})\\).`,value:a*k*k-b,sol:`\\(f(${k}) = ${a} \\cdot ${k}^2 - ${b} = ${a*k*k} - ${b} = ${a*k*k-b}\\).`};}},
{t:"Événement",titre:"Les sept ponts de Königsberg",lien:"Raisonnement",
txt:"En 1736, Euler résout une énigme de la ville de Königsberg : peut-on se promener en traversant chacun des sept ponts une seule fois ? Il remplace la carte par des points (les quartiers) et des traits (les ponts), et montre que c'est impossible : trop de quartiers sont reliés par un nombre impair de ponts. C'est la naissance de la théorie des graphes.",
fig:()=>svg(300,140,`<path d="M20 52 Q150 40 280 52 L280 88 Q150 100 20 88 Z" class="f-soft"/><path d="M110 70 Q88 44 110 18 M110 70 Q132 44 110 18 M110 70 Q88 96 110 122 M110 70 Q132 96 110 122 M110 70 L230 70 M110 18 L230 70 M110 122 L230 70" class="f-blue" stroke-width="2"/><circle cx="110" cy="70" r="7" class="f-dot"/><circle cx="110" cy="18" r="7" class="f-dot"/><circle cx="110" cy="122" r="7" class="f-dot"/><circle cx="230" cy="70" r="7" class="f-dot"/>`,"graphe des sept ponts de Königsberg"),
ex:()=>({q:"Sur le graphe, compte les ponts (traits bleus) de chaque quartier (points rouges) : le quartier du milieu en a 5. Combien de quartiers ont un nombre <b>impair</b> de ponts ?",value:4,sol:"Les 4 quartiers ont 5, 3, 3 et 3 ponts. Euler a montré qu'une telle promenade demande au plus 2 quartiers impairs : ici, c'est impossible."})},
{t:"Anecdote",titre:"La Pascaline, une calculatrice de 1642",lien:"Calcul",
txt:"À 19 ans, Blaise Pascal invente une machine à calculer pour aider son père, chargé de collecter les impôts en Normandie, qui passait ses nuits à additionner. Des roues dentées font les additions, et un mécanisme ingénieux reporte automatiquement les retenues d'une roue à la suivante.",
fig:()=>svg(300,110,`<rect x="30" y="20" width="240" height="70" rx="10" class="f-shape2"/>${[0,1,2,3,4].map((i)=>`<circle cx="${70+i*40}" cy="55" r="16" class="f-shape"/><circle cx="${70+i*40}" cy="55" r="3" class="f-head"/>`).join("")}`,"machine à roues de Pascal"),
ex:()=>{
const da=[ri(1,6),ri(2,9),ri(2,9),ri(2,9)],db=[ri(1,2),0,0,0];
for(let i=1;i<4;i++)db[i]=ri(Math.max(1,10-da[i]),9);
const a=+da.join(""),b=+db.join("");
return{q:`Comme la Pascaline, additionne avec les retenues : \\(${tm(a)} + ${tm(b)}\\).`,value:a+b,sol:`\\(${tm(a)} + ${tm(b)} = ${tm(a+b)}\\).`};}},
{t:"Anecdote",titre:"Les Mayas comptaient en base 20",lien:"Numération",
txt:"Les Mayas d'Amérique centrale écrivaient les nombres avec des points (1) et des barres (5), et un coquillage pour zéro : l'une des plus anciennes notations du zéro. Ils comptaient par vingtaines : un chiffre placé un étage plus haut vaut 20 fois plus.",



fig:(E)=>{const[up,low]=(E&&E.maya)||[2,12];
return svg(300,140,mayaG(up,8)+T(240,42,"× 20",'font-size="12"')+mayaG(low,74)+T(240,108,"× 1",'font-size="12"'),"nombre maya sur deux étages : en haut "+up+", en bas "+low);},
ex:()=>{const up=ri(3,19),low=ri(1,19),bu=Math.floor(up/ 5),bl=Math.floor(low/ 5);
return{maya:[up,low],q:`Le nombre maya de la figure : en haut (les vingtaines), ${mayaW(up)} ; en bas (les unités), ${mayaW(low)}. Que vaut-il ?`,value:20*up+low,
sol:`En haut : \\(${bu?bu+" \\cdot 5"+(up%5?" + "+(up%5):"")+" = ":""}${up}\\) vingtaines, soit \\(${up} \\cdot 20 = ${20*up}\\). En bas : \\(${bl?bl+" \\cdot 5"+(low%5?" + "+(low%5):"")+" = ":""}${low}\\). Total : \\(${20*up+low}\\).`};}},
{t:"Événement",titre:"Pourquoi 60 minutes dans une heure ?",lien:"Numération et durées",
txt:"Les Babyloniens comptaient en base 60, il y a plus de 4000 ans. Nous en avons hérité les 60 minutes d'une heure, les 60 secondes d'une minute et les 360 degrés du cercle. Un nombre s'écrivait avec des « chiffres » de 0 à 59 mis côte à côte : nous les séparons ici par une barre, « 1 | 20 », pour une soixantaine et vingt, c'est-à-dire 80 (pas de virgule : ce n'est pas un nombre décimal).",
fig:()=>svg(300,130,`<circle cx="150" cy="65" r="52" class="f-shape2"/>${[...Array(12)].map((_,k)=>{const s=Math.sin((k*Math.PI)/ 6),c=Math.cos((k*Math.PI)/ 6);return`<line x1="${f1(150+44*s)}" y1="${f1(65-44*c)}" x2="${f1(150+52*s)}" y2="${f1(65-52*c)}" class="f-line"/>`;}).join("")}<line x1="150" y1="65" x2="150" y2="25" class="f-line" stroke-width="3"/><line x1="150" y1="65" x2="180" y2="65" class="f-accent" stroke-width="3"/>`,"cadran d'horloge"),
ex:()=>{const a=ri(2,4),b=ri(11,49);
return{q:`Un nombre babylonien s'écrit « ${a} | ${b} » (${a} soixantaines et ${b} unités ; la barre sépare les deux « chiffres »). Que vaut-il ?`,value:60*a+b,sol:`\\(${a} \\cdot 60 + ${b} = ${60*a+b}\\). Comme ${a} h ${b} min = ${60*a+b} min.`};}},
{t:"Anecdote",titre:"Euclide : les nombres premiers ne s'arrêtent jamais",lien:"Nombres premiers",
txt:"Vers 300 av. J.-C., dans ses <i>Éléments</i>, Euclide démontre qu'il existe une infinité de nombres premiers. L'idée : multiplie des nombres premiers et ajoute 1. Le résultat n'est divisible par aucun d'eux, donc il existe forcément un autre nombre premier.",
fig:()=>svg(300,100,`${[2,3,5,7,11,13,17,19,23].map((p,i)=>`<circle cx="${25+i*31}" cy="45" r="13" class="${i%2?"f-fill2":"f-shape"}"/>${T(25+i*31,50,p,'font-size="12"')}`).join("")}${T(150,88,"… et ainsi de suite, sans fin",'font-size="12"')}`,"liste de nombres premiers"),
ex:()=>{const L=pk([[2,3,5],[2,3,5,7],[2,3,5,7,11]]),v=L.reduce((x,y)=>x*y,1)+1;
return{q:`Calcule comme Euclide : \\(${L.join(" \\cdot ")} + 1\\).`,value:v,sol:`\\(${L.join(" \\cdot ")} = ${tm(v-1)}\\), plus 1 : \\(${tm(v)}\\). Divisé par ${L.join(", ")}, il reste toujours 1 (et ici, c'est même un nombre premier).`};}},
{t:"Anecdote",titre:"Ramanujan et le taxi 1729",lien:"Puissances",
txt:"Le mathématicien anglais G. H. Hardy rend visite à l'Indien Srinivasa Ramanujan, malade, et lui dit que le numéro de son taxi, 1729, est bien banal. Ramanujan répond aussitôt que non : c'est le plus petit nombre qui s'écrit de deux façons différentes comme somme de deux cubes.",
fig:()=>svg(300,110,`<path d="M95 40 L115 20 L185 20 L205 40" class="f-shape2"/><rect x="60" y="40" width="180" height="40" rx="10" class="f-fill2"/><circle cx="100" cy="82" r="12" class="f-head"/><circle cx="200" cy="82" r="12" class="f-head"/><rect x="118" y="48" width="64" height="22" rx="4" class="f-soft"/>${T(150,64,"1729",'font-size="15"')}`,"taxi numéro 1729"),

ex:()=>({q:pk(["Calcule \\(2^3 + 16^3\\).","Calcule \\(9^3 + 15^3\\)."]),value:4104,sol:"\\(2^3 + 16^3 = 8 + 4096 = 4104\\) et \\(9^3 + 15^3 = 729 + 3375 = 4104\\) : après 1729, 4104 est le nombre suivant qui s'écrit de deux façons comme somme de deux cubes."})},
{t:"Portrait",titre:"Ada Lovelace, première programmeuse",lien:"Algorithmes",
txt:"En 1843, Ada Lovelace traduit et commente un article sur la « machine analytique » imaginée par Charles Babbage. Dans ses notes, elle décrit pas à pas comment la machine pourrait calculer une suite de nombres compliqués : on considère souvent que c'est le premier programme informatique publié.",
fig:()=>svg(300,110,`${["départ","× 2","+ 1","répète"].map((s,i)=>`<rect x="${12+i*72}" y="35" width="60" height="34" rx="8" class="${i===3?"f-fill2":"f-soft"}"/>${T(42+i*72,57,s,'font-size="12"')}${i<3?`<path d="M${72+i*72} 52 l12 0" class="f-line"/>`:""}`).join("")}<path d="M258 69 Q 186 100 114 69" class="f-accent" stroke-width="1.6"/>`,"programme en étapes"),
ex:()=>{const s=ri(1,3),n=ri(4,6),t=[s];for(let i=0;i<n;i++)t.push(2*t.at(-1)+1);
return{q:`Un programme : pars de ${s}, puis répète ${n} fois « multiplie par 2, puis ajoute 1 ». Quel nombre obtiens-tu ?`,value:t.at(-1),sol:"Les étapes : "+t.join(" → ")+"."};}},


{t:"Anecdote",titre:"L'âge de Diophante",lien:"Équations",
txt:"Diophante d'Alexandrie (III<sup>e</sup> siècle) a écrit l'<i>Arithmétique</i>, un des premiers livres où l'on résout des équations avec des abréviations. On ne sait presque rien de sa vie, mais une énigme grecque, présentée comme son épitaphe, prétend donner son âge : son enfance dura 1/6 de sa vie, sa jeunesse 1/12, puis il se maria et passa encore 1/7 de sa vie avant d'avoir un fils 5 ans plus tard ; ce fils vécut la moitié de l'âge de son père, et Diophante mourut 4 ans après lui.",
fig:()=>svg(300,130,`<path d="M100 120 L100 45 Q100 15 150 15 Q200 15 200 45 L200 120 Z" class="f-shape2"/>${T(150,52,"x/6 + x/12",'font-size="12"')}${T(150,72,"+ x/7 + 5",'font-size="12"')}${T(150,92,"+ x/2 + 4 = x",'font-size="12"')}<line x1="70" y1="120" x2="230" y2="120" class="f-line"/>`,"épitaphe de Diophante"),
ex:()=>({q:"Résous l'énigme : \\(\\dfrac{x}{6} + \\dfrac{x}{12} + \\dfrac{x}{7} + 5 + \\dfrac{x}{2} + 4 = x\\). Quel âge avait Diophante ?",value:84,sol:"Au dénominateur commun 84 : \\(14x + 7x + 12x + 42x = 75x\\), donc \\(75x + 9 \\cdot 84 = 84x\\), \\(9x = 756\\), \\(x = 84\\) ans."})},
{t:"Événement",titre:"Napier transforme les multiplications en additions",lien:"Puissances",
txt:"En 1614, l'Écossais John Napier publie ses tables de logarithmes. L'idée : grâce à une table, une multiplication difficile devient une addition facile. Pendant plus de trois siècles, astronomes, navigateurs et ingénieurs calculent ainsi, puis avec la règle à calcul, jusqu'à l'arrivée des calculatrices.",
fig:()=>svg(300,120,`${[[1,2],[2,4],[3,8],[4,16],[5,32],[6,64]].map(([e,v],i)=>`<rect x="${20+i*44}" y="20" width="40" height="30" class="f-soft"/>${T(40+i*44,40,e,'font-size="12"')}<rect x="${20+i*44}" y="50" width="40" height="30" class="f-fill2"/>${T(40+i*44,70,v,'font-size="12"')}`).join("")}${T(150,105,"4 · 16 = 64 ⟷ 2 + 4 = 6",'font-size="12"')}`,"table des puissances de 2"),
ex:()=>{const a=ri(3,9),b=ri(3,9);
return{q:`Même idée : \\(2^{${a}} \\cdot 2^{${b}} = 2^{n}\\). Que vaut \\(n\\) ?`,value:a+b,sol:`On additionne les exposants : \\(n = ${a} + ${b} = ${a+b}\\).`};}},
{t:"Événement",titre:"Pascal et Fermat inventent les probabilités",lien:"Probabilités",
txt:"En 1654, Blaise Pascal et Pierre de Fermat s'écrivent des lettres à propos de jeux de hasard : comment partager équitablement la mise d'une partie interrompue ? Les questions d'un joueur, le chevalier de Méré, sur les dés, sont aussi au cœur de leurs échanges. Ces lettres sont considérées comme le début du calcul des probabilités.",
fig:()=>svg(300,110,`<rect x="80" y="25" width="60" height="60" rx="10" class="f-shape"/><rect x="160" y="25" width="60" height="60" rx="10" class="f-shape"/>${[[95,40],[125,70],[110,55]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" class="f-head"/>`).join("")}${[[175,40],[205,40],[175,70],[205,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" class="f-head"/>`).join("")}`,"deux dés"),
ex:()=>{const t=ri(4,10),n=6-Math.abs(7-t);
return{q:`On lance deux dés équilibrés (36 résultats possibles, en distinguant les dés). De combien de façons peut-on obtenir une somme de ${t} ?`,value:n,sol:`Les couples : ${[...Array(6)].map((_,i)=>i+1).filter((a)=>t-a>=1&&t-a<=6).map((a)=>"("+a+" ; "+(t-a)+")").join(", ")} : ${n} façons sur 36.`};}},
{t:"Portrait",titre:"Emmy Noether, la symétrie au cœur de la physique",lien:"Symétries",
txt:"Emmy Noether (1882–1935) est une mathématicienne allemande. À Göttingen, elle donne d'abord ses cours sous le nom d'un collègue, car une femme ne peut pas y enseigner officiellement. Son théorème relie chaque symétrie d'un phénomène physique à une grandeur qui se conserve. À sa mort, Einstein la décrit comme un génie mathématique créatif de premier plan.",
fig:()=>{const p=[...Array(6)].map((_,k)=>f1(150+50*Math.cos((k*Math.PI)/ 3))+","+f1(62+50*Math.sin((k*Math.PI)/ 3))).join(" ");
return svg(300,125,`<polygon points="${p}" class="f-fill2"/>${[0,1,2,3,4,5].map((k)=>`<line x1="${f1(150-60*Math.cos((k*Math.PI)/ 6))}" y1="${f1(62-60*Math.sin((k*Math.PI)/ 6))}" x2="${f1(150+60*Math.cos((k*Math.PI)/ 6))}" y2="${f1(62+60*Math.sin((k*Math.PI)/ 6))}" class="f-accent" stroke-dasharray="4 3"/>`).join("")}`,"hexagone régulier et ses axes de symétrie");},
ex:()=>{const P=[[3,"triangle équilatéral"],[4,"carré"],[5,"pentagone régulier"],[6,"hexagone régulier"],[8,"octogone régulier"]],c=[...P].sort(()=>Math.random()-0.5).slice(0,3),s=c.reduce((a,x)=>a+x[0],0);
return{q:`Combien d'axes de symétrie en tout pour un ${c[0][1]}, un ${c[1][1]} et un ${c[2][1]} ?`,value:s,sol:`Un polygone régulier a autant d'axes que de côtés : \\(${c.map((x)=>x[0]).join(" + ")} = ${s}\\).`};}},
{t:"Portrait",titre:"Alan Turing, la machine et le code secret",lien:"Algorithmes",
txt:"En 1936, le Britannique Alan Turing imagine une machine abstraite qui lit et écrit des symboles sur un ruban : c'est le modèle théorique de tous nos ordinateurs. Pendant la Seconde Guerre mondiale, à Bletchley Park, il joue un rôle majeur pour déchiffrer les messages codés par la machine allemande Enigma.",
fig:()=>svg(300,110,`${["1","0","1","1","0","1"].map((b,i)=>`<rect x="${45+i*35}" y="45" width="35" height="35" class="${i===2?"f-fill2":"f-soft"}"/>${T(62+i*35,68,b,'font-size="15"')}`).join("")}<path d="M132 20 l14 18 l14 -18 z" class="f-headacc"/>${T(152,100,"ruban de la machine",'font-size="11"')}`,"ruban d'une machine de Turing"),
ex:()=>{const v=ri(17,31),b=v.toString(2);
return{q:`Les ordinateurs comptent en binaire (base 2). Que vaut le nombre binaire ${b} en base 10 ?`,value:v,sol:`${b.split("").map((d,i)=>d+" · "+2**(b.length-1-i)).join(" + ")} = ${v}.`};}},
{t:"Portrait",titre:"Katherine Johnson, la calculatrice de la NASA",lien:"Vitesse et proportionnalité",
txt:"Mathématicienne afro-américaine, Katherine Johnson calcule des trajectoires pour la NASA. En 1962, avant de devenir le premier Américain à faire le tour de la Terre en orbite, l'astronaute John Glenn demande qu'elle vérifie à la main les calculs de l'ordinateur. Son histoire est racontée dans le film <i>Les Figures de l'ombre</i>.",
fig:()=>svg(300,130,`<circle cx="150" cy="65" r="38" class="f-shape"/><ellipse cx="150" cy="65" rx="110" ry="50" class="f-accent" stroke-dasharray="5 4"/><circle cx="260" cy="65" r="6" class="f-dot"/>${T(150,70,"Terre",'font-size="12"')}`,"orbite autour de la Terre"),
ex:()=>{const t=pk([0.5,1.5,2,2.5]),d=28000*t,ts=String(t).replace(".",",");
return{q:`Une capsule en orbite file à environ 28'000 km/h. Quelle distance parcourt-elle en ${ts} h, en km ?`,value:d,sol:`\\(28\\,000 \\cdot ${ts.replace(",","{,}")} = ${tm(d)}\\) km.`};}},
{t:"Événement",titre:"Zu Chongzhi et l'approximation 355/113",lien:"Fractions et π",
txt:"Au V<sup>e</sup> siècle, en Chine, l'astronome Zu Chongzhi montre que π est compris entre 3,1415926 et 3,1415927. Il propose la fraction 355/113, qui donne π avec 6 décimales justes. Il faudra presque mille ans pour faire mieux ailleurs dans le monde.",
fig:()=>svg(300,110,`<rect x="90" y="18" width="120" height="74" rx="10" class="f-shape2"/>${T(150,48,"355",'font-size="20"')}<line x1="115" y1="56" x2="185" y2="56" class="f-line" stroke-width="2"/>${T(150,80,"113",'font-size="20"')}${T(255,60,"≈ π",'font-size="16"')}`,"fraction 355 sur 113"),
ex:()=>({q:"Division euclidienne : \\(355 = 113 \\cdot 3 + r\\). Que vaut le reste \\(r\\) ?",value:16,sol:"\\(113 \\cdot 3 = 339\\) et \\(355 - 339 = 16\\) : \\(\\dfrac{355}{113} = 3 + \\dfrac{16}{113} \\approx 3{,}14159\\)."})},
{t:"Anecdote",titre:"Les pythagoriciens et la musique",lien:"Fractions",
txt:"Les pythagoriciens, en Grèce antique, remarquent que les sons agréables à l'oreille correspondent à des rapports simples de longueurs de cordes : une corde deux fois plus courte sonne à l'octave, une corde aux 2/3 de la longueur sonne à la quinte, aux 3/4 à la quarte. Pour eux, « tout est nombre ».",
fig:()=>svg(300,100,`<rect x="20" y="55" width="260" height="20" rx="4" class="f-shape2"/><line x1="35" y1="50" x2="265" y2="50" class="f-line" stroke-width="2"/><path d="M188 50 l-8 12 l16 0 z" class="f-headacc"/>${T(110,40,"2/3",'font-size="13"')}`,"corde et chevalet aux deux tiers"),
ex:()=>{const L=pk([48,60,72,84,96]),[f,nom]=pk([[[2,3],"la quinte"],[[3,4],"la quarte"]]),r=(L*f[0])/ f[1];
return{q:`Une corde mesure ${L} cm. Pour jouer ${nom}, on la raccourcit aux ${f[0]}/${f[1]} de sa longueur. Quelle longueur, en cm ?`,value:r,sol:`\\(${L} \\cdot \\dfrac{${f[0]}}{${f[1]}} = ${r}\\) cm.`};}},
{t:"Portrait",titre:"Florence Nightingale, infirmière et statisticienne",lien:"Statistiques et pourcentages",
txt:"Pendant la guerre de Crimée (1853–1856), Florence Nightingale constate que bien plus de soldats meurent de maladies évitables, faute d'hygiène, que de leurs blessures. Pour convaincre les autorités, elle invente des diagrammes en forme de rose. En 1858, elle devient la première femme membre de la Société royale de statistique.",
fig:()=>svg(300,130,`${[[0,50],[1,34],[2,56],[3,26],[4,44],[5,30],[6,52],[7,22]].map(([k,r])=>{const a1=(k*Math.PI)/ 4,a2=((k+1)*Math.PI)/ 4;return`<path d="M150 65 L${f1(150+r*Math.cos(a1))} ${f1(65+r*Math.sin(a1))} A${r} ${r} 0 0 1 ${f1(150+r*Math.cos(a2))} ${f1(65+r*Math.sin(a2))} Z" class="${k%2?"f-fill2":"f-shape"}"/>`;}).join("")}`,"diagramme en rose"),
ex:()=>{const N=pk([800,1200,1500,2000]),p=pk([60,70,75,80]),m=(N*p)/ 100;
return{q:`Sur ${mil(N)} décès, ${mil(m)} sont dus à des maladies évitables. Quel pourcentage cela représente-t-il ?`,value:p,sol:`\\(${tm(m)} \\div ${tm(N)} = ${p/ 100}\\)`.replace(".","{,}")+`, soit ${p} %.`};}},
{t:"Événement",titre:"Le mètre, mesuré sur la Terre",lien:"Conversions",
txt:"En 1791, la France révolutionnaire définit le mètre comme la dix-millionième partie du quart de méridien terrestre (du pôle Nord à l'équateur). Pour le mesurer, Delambre et Méchain arpentent de 1792 à 1798 le méridien de Dunkerque à Barcelone, par triangulation. Le système métrique, avec ses unités qui vont de 10 en 10, est aujourd'hui utilisé presque partout.",
fig:()=>svg(300,140,`<path d="M60 125 A110 110 0 0 1 170 15" class="f-accent" stroke-width="3"/><line x1="60" y1="125" x2="170" y2="125" class="f-line" stroke-dasharray="4 3"/><line x1="170" y1="125" x2="170" y2="15" class="f-line" stroke-dasharray="4 3"/>${T(178,12,"pôle",'font-size="11"')}${T(45,138,"équateur",'font-size="11"')}${T(220,70,"10'000 km",'font-size="13"')}`,"quart de méridien"),
ex:()=>{const a=ri(1,9),b=ri(1,9),v=a*1000+b*100;
return{q:`Une étape de triangulation mesure ${a},${b} km. Combien cela fait-il de mètres ?`,value:v,sol:`\\(1\\) km \\(= 1\\,000\\) m : \\(${a}{,}${b} \\cdot 1\\,000 = ${tm(v)}\\) m.`};}},
{t:"Portrait",titre:"Omar Khayyam, poète et calendrier",lien:"Calcul",
txt:"Le Persan Omar Khayyam (XI<sup>e</sup>–XII<sup>e</sup> siècle) est célèbre pour ses poèmes, mais il était aussi mathématicien et astronome. Il résout des équations du troisième degré à l'aide de figures et participe, vers 1079, à la réforme du calendrier persan, plus précis que le calendrier julien utilisé alors en Europe.",
fig:()=>svg(300,120,`<rect x="80" y="15" width="140" height="95" rx="8" class="f-shape2"/><rect x="80" y="15" width="140" height="22" rx="8" class="f-fill"/>${[...Array(4)].map((_,r)=>[...Array(7)].map((_,c)=>`<rect x="${88+c*18}" y="${44+r*16}" width="12" height="10" class="${(r*7+c)%9===0?"f-fill2":"f-soft"}"/>`).join("")).join("")}`,"calendrier"),
ex:()=>{const n=ri(2,5);
return{q:`Dans notre calendrier, sur 4 ans, 3 années ont 365 jours et une en a 366. Combien de jours en ${4*n} ans ?`,value:1461*n,sol:`4 ans : \\(3 \\cdot 365 + 366 = ${tm(1461)}\\) jours. Donc \\(${n} \\cdot ${tm(1461)} = ${tm(1461*n)}\\) jours.`};}},
{t:"Anecdote",titre:"Le dernier théorème de Fermat",lien:"Puissances",
txt:"Vers 1637, Pierre de Fermat écrit dans la marge de son exemplaire de l'<i>Arithmétique</i> de Diophante qu'aucune puissance supérieure à 2 ne peut s'écrire comme somme de deux puissances semblables (par exemple, jamais a³ + b³ = c³ avec des entiers), et qu'il en a une démonstration merveilleuse que la marge est trop étroite pour contenir. Il a fallu attendre Andrew Wiles, en 1994, pour une démonstration complète.",
fig:()=>svg(300,120,`<rect x="70" y="15" width="160" height="95" rx="4" class="f-shape2"/><line x1="185" y1="15" x2="185" y2="110" class="f-line"/>${[0,1,2,3,4].map((i)=>`<line x1="80" y1="${32+i*15}" x2="175" y2="${32+i*15}" class="f-grid"/>`).join("")}${T(207,45,"xⁿ+yⁿ",'font-size="10" class="f-accent f-txt"')}${T(207,62,"≠ zⁿ",'font-size="10" class="f-accent f-txt"')}`,"livre annoté dans la marge"),
ex:()=>({q:"Presque ! Calcule \\(6^3 + 8^3\\) (à comparer avec \\(9^3 = 729\\)).",value:728,sol:"\\(216 + 512 = 728\\) : il manque 1 pour faire \\(9^3\\). Fermat avait raison, ça ne tombe jamais juste."})},
{t:"Anecdote",titre:"Les grains de blé de l'échiquier",lien:"Puissances",
txt:"Selon une légende indienne, l'inventeur des échecs demanda comme récompense un grain de blé sur la première case de l'échiquier, 2 sur la deuxième, 4 sur la troisième, et ainsi de suite en doublant jusqu'à la 64<sup>e</sup> case. Le roi accepta en souriant… avant de découvrir que tout le blé du monde n'y suffirait pas.",
fig:()=>svg(300,130,`${[...Array(4)].map((_,r)=>[...Array(4)].map((_,c)=>`<rect x="${90+c*30}" y="${5+r*30}" width="30" height="30" class="${(r+c)%2?"f-shape2":"f-soft"}"/>`).join("")).join("")}${[1,2,4,8].map((v,c)=>T(105+c*30,115,v,'font-size="12"')).join("")}`,"échiquier et grains qui doublent"),
ex:()=>{const n=ri(8,16);
return{calc:true,q:`Combien de grains sur la ${n}<sup>e</sup> case ?`,value:2**(n-1),sol:`Case \\(n\\) : \\(2^{n-1}\\) grains. \\(2^{${n-1}} = ${tm(2**(n-1))}\\).`};}},
{t:"Anecdote",titre:"Les quipus des Incas",lien:"Numération",
txt:"L'Empire inca n'utilisait pas d'écriture, mais ses fonctionnaires tenaient des comptes très précis avec des quipus : des cordelettes à nœuds. Sur chaque cordelette, les nœuds sont groupés par position, comme nos chiffres : un groupe pour les centaines, un pour les dizaines, un pour les unités. C'est une numération en base 10.",
fig:()=>svg(300,130,`<line x1="30" y1="15" x2="270" y2="15" class="f-line" stroke-width="3"/>${[60,120,180,240].map((x,i)=>`<line x1="${x}" y1="15" x2="${x}" y2="120" class="f-blue" stroke-width="2"/>${[...Array([3,2,4,1][i])].map((_,k)=>`<circle cx="${x}" cy="${35+k*9}" r="4" class="f-head"/>`).join("")}${[...Array([1,5,0,3][i])].map((_,k)=>`<circle cx="${x}" cy="${80+k*8}" r="4" class="f-dot"/>`).join("")}`).join("")}`,"quipu à cordelettes et nœuds"),
ex:()=>{
const nb=(k)=>(k?k+" nœud"+(k>1?"s":""):"aucun nœud"),A=[ri(1,6),ri(0,9),ri(5,9)],Bc=[ri(1,3),ri(3,9),ri(10-A[2],9)];
const va=100*A[0]+10*A[1]+A[2],vb=100*Bc[0]+10*Bc[1]+Bc[2];
return{q:`Un fonctionnaire inca note les lamas de deux villages. Cordelette du village A : ${nb(A[0])} aux centaines, ${nb(A[1])} aux dizaines, ${nb(A[2])} aux unités. Cordelette du village B : ${nb(Bc[0])} aux centaines, ${nb(Bc[1])} aux dizaines, ${nb(Bc[2])} aux unités. Combien de lamas en tout ?`,value:va+vb,sol:`Village A : \\(${va}\\) ; village B : \\(${vb}\\). Total : \\(${va} + ${vb} = ${va+vb}\\). Une cordelette de résumé porterait ce total.`};}},

{t:"Anecdote",titre:"Zénon : Achille ne rattrape jamais la tortue ?",lien:"Fractions et vitesses",
txt:"Vers 450 av. J.-C., le Grec Zénon d'Élée raconte : Achille court dix fois plus vite qu'une tortue partie avant lui. Quand il arrive là où était la tortue, elle a un peu avancé ; quand il y arrive, elle a encore avancé… Il ne la rattraperait donc jamais ? Le paradoxe a intrigué les penseurs pendant des siècles. La réponse : une somme d'une infinité de morceaux de plus en plus petits peut rester finie.",
fig:()=>svg(300,110,`<line x1="20" y1="70" x2="280" y2="70" class="f-line"/>${[0,1,2,3].map((k)=>{const x=30+240*(1-Math.pow(0.5,k));return`<line x1="${x}" y1="62" x2="${x}" y2="78" class="f-line"/>`;}).join("")}<rect x="30" y="40" width="120" height="14" class="f-fill2"/><rect x="150" y="40" width="60" height="14" class="f-shape"/><rect x="210" y="40" width="30" height="14" class="f-fill2"/><rect x="240" y="40" width="15" height="14" class="f-shape"/>${T(90,96,"1/2")}${T(180,96,"1/4")}${T(225,96,"1/8")}${T(262,30,"…")}`,"une longueur découpée en moitiés successives"),
ex:()=>{const n=pk([3,4,5]),v=1-Math.pow(0.5,n);
return{q:`On parcourt la moitié d'un chemin de 1 km, puis la moitié de ce qui reste, et ainsi de suite. Distance parcourue (en km) après ${n} étapes ?`,value:v,sol:`\\(${[...Array(n)].map((_,k)=>"\\frac{1}{"+2**(k+1)+"}").join(" + ")} = ${dec(v,4)}\\) km : il reste \\(\\frac{1}{${2**n}}\\) km.`};}},
{t:"Anecdote",titre:"Le carré magique de Dürer (1514)",lien:"Calcul et équations",
txt:"Dans sa gravure <i>Melencolia I</i>, l'artiste allemand Albrecht Dürer a placé un carré magique de 4 cases sur 4 : chaque ligne, chaque colonne et chaque diagonale a la même somme, 34. Les deux cases du milieu de la dernière ligne indiquent l'année de la gravure : 15 et 14.",
fig:()=>{const M=[[16,3,2,13],[5,10,11,8],[9,6,7,12],[4,15,14,1]];
return svg(300,160,M.map((row,i)=>row.map((v,j)=>`<rect x="${86+j*32}" y="${12+i*34}" width="32" height="34" class="${i===3&&(j===1||j===2)?"f-fill2":"f-soft"}"/>${T(102+j*32,34+i*34,v)}`).join("")).join(""),"le carré magique de Dürer");},
ex:()=>{

const k=pk([2,3,5,6,10]);
return{q:`On ajoute ${k} à chacune des 16 cases du carré de Dürer. Il reste magique. Quelle est alors la somme de chaque ligne ?`,value:34+4*k,sol:`Chaque ligne a 4 cases, chacune augmente de ${k} : la somme augmente de \\(4 \\cdot ${k} = ${4*k}\\), donc \\(34 + ${4*k} = ${34+4*k}\\) (et le carré reste magique : colonnes et diagonales aussi).`};}},
{t:"Événement",titre:"Galilée et la chute des corps",lien:"Fonctions du second degré",
txt:"Vers 1600, Galilée montre qu'un objet qui tombe (sans frottement de l'air) parcourt une distance proportionnelle au carré du temps de chute : deux fois plus de temps, quatre fois plus de distance. Il l'a mesuré avec des billes sur des plans inclinés. L'expérience du haut de la tour de Pise est sans doute une légende. Aujourd'hui on écrit \\(d = 4{,}9\\,t^2\\) (d en m, t en s).",
fig:()=>svg(300,140,`<line x1="60" y1="10" x2="60" y2="130" class="f-line"/>${[0,1,2,3].map((t)=>`<circle cx="60" cy="${14+12*t*t}" r="6" class="f-dot"/><line x1="70" y1="${14+12*t*t}" x2="90" y2="${14+12*t*t+[-4,6,0,0][t]}" class="f-line"/><text x="96" y="${18+12*t*t+[-4,6,0,0][t]}" class="f-txt" font-size="12">t = ${t} s : ${String(+(4.9*t*t).toFixed(1)).replace(".",",")} m</text>`).join("")}`,"une bille qui tombe, positions à 0, 1, 2 et 3 secondes"),
ex:()=>{const t=pk([4,5,6,7]);
return{q:`Avec \\(d = 4{,}9\\,t^2\\), quelle distance (en m) un objet parcourt-il en ${t} secondes de chute ?`,value:r2(4.9*t*t,1),sol:`\\(4{,}9 \\cdot ${t}^2 = 4{,}9 \\cdot ${t*t} = ${dec(4.9*t*t,1)}\\) m.`};}},
{t:"Événement",titre:"Kepler et la musique des planètes",lien:"Puissances et racines",
txt:"En 1619, Johannes Kepler publie sa troisième loi : pour toutes les planètes, le carré de la durée de révolution autour du Soleil, divisé par le cube de la distance moyenne au Soleil, donne le même nombre. Avec les années et l'unité astronomique (UA, distance Terre–Soleil), on obtient simplement \\(T^2 = a^3\\).",
fig:()=>svg(300,150,`<circle cx="150" cy="75" r="12" class="f-fill"/>${[30,50,72].map((r)=>`<ellipse cx="150" cy="75" rx="${r*1.6}" ry="${r}" class="f-line" fill="none"/>`).join("")}<circle cx="198" cy="75" r="5" class="f-dot"/><circle cx="150" cy="25" r="4" class="f-dot"/><circle cx="35" cy="75" r="6" class="f-dot"/>`,"orbites de planètes autour du Soleil"),
ex:()=>{const a=pk([4,9,16]);
return{q:`Une planète (imaginaire) tourne à \\(a = ${a}\\) UA du Soleil. Avec \\(T^2 = a^3\\), quelle est sa durée de révolution \\(T\\) (en années) ?`,value:Math.pow(a,1.5),sol:`\\(T^2 = ${a}^3 = ${a**3}\\), donc \\(T = \\sqrt{${a**3}} = ${Math.pow(a,1.5)}\\) ans.`};}},
{t:"Portrait",titre:"Marie Curie et la radioactivité",lien:"Pourcentages et puissances",
txt:"Marie Skłodowska-Curie découvre avec Pierre Curie le polonium et le radium. Elle est la seule personne à avoir reçu deux prix Nobel dans deux sciences différentes : physique (1903) et chimie (1911). La quantité d'un élément radioactif diminue de moitié pendant une durée fixe, sa « demi-vie » : environ 1600 ans pour le radium, 5730 ans pour le carbone 14.",
fig:()=>svg(300,130,`<line x1="30" y1="110" x2="280" y2="110" class="f-line"/><line x1="30" y1="110" x2="30" y2="10" class="f-line"/><polyline points="${[...Array(26)].map((_,k)=>(30+k*10)+","+(110-90*Math.pow(0.5,k/ 6))).join(" ")}" class="f-blue" fill="none" stroke-width="2"/>${[0,1,2,3].map((k)=>`<circle cx="${30+60*k}" cy="${110-90*Math.pow(0.5,k)}" r="4" class="f-dot"/>`).join("")}${T(90,125,"1 demi-vie",'font-size="11"')}${T(150,125,"2",'font-size="11"')}${T(210,125,"3",'font-size="11"')}`,"décroissance radioactive : la quantité est divisée par deux à chaque demi-vie"),
ex:()=>{const n=pk([2,3,4]),m=pk([32,48,64,80]);
return{q:`Un échantillon contient ${m} mg de radium. Combien en reste-t-il (en mg) après ${n} demi-vies ?`,value:m/ 2**n,sol:`On divise ${n} fois par 2 : \\(${m} \\div ${2**n} = ${dec(m/ 2**n,1)}\\) mg.`};}},
{t:"Événement",titre:"John Snow et la pompe de Broad Street",lien:"Statistiques et proportions",
txt:"Londres, 1854 : une épidémie de choléra tue plus de 500 personnes en dix jours. Le médecin John Snow note sur un plan les maisons des victimes : elles se regroupent autour d'une pompe à eau de Broad Street. On démonte la poignée de la pompe. Snow compare ensuite les décès selon la compagnie qui fournissait l'eau : c'est l'un des débuts de l'épidémiologie.",
fig:()=>svg(300,140,`<rect x="20" y="10" width="260" height="120" class="f-soft"/><line x1="20" y1="70" x2="280" y2="70" class="f-line" stroke-width="6"/><line x1="150" y1="10" x2="150" y2="130" class="f-line" stroke-width="6"/>${[[130,55],[140,85],[165,50],[170,90],[125,80],[160,60],[175,78],[135,45],[185,62],[115,62],[145,100],[190,95]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" class="f-dot"/>`).join("")}<rect x="146" y="66" width="8" height="8" class="f-fill"/><line x1="157" y1="77" x2="196" y2="110" class="f-line" stroke-width="1"/>${T(212,122,"pompe",'font-size="12"')}`,"plan : décès regroupés autour d'une pompe"),
ex:()=>{const N=pk([520,560,600]),p=pk([60,70,75,80,85]);
return{q:`Sur ${N} victimes de cette épidémie, ${p} % habitaient à moins de 250 m de la pompe. Combien de victimes cela représente-t-il ?`,value:N*p/ 100,sol:`\\(${N} \\cdot ${dec(p/ 100)} = ${N*p/ 100}\\) victimes.`};}},


{t:"Portrait",titre:"Évariste Galois, une vie de 20 ans",lien:"Équations du 2e degré",ids:["eq2disc","eq2"],need:["eq2disc"],
txt:"Évariste Galois naît en 1811 à Bourg-la-Reine, près de Paris. Passionné de mathématiques, il échoue deux fois au concours de l'École polytechnique, en 1828 et en 1829. Il envoie ses travaux à l'Académie des sciences : un premier mémoire n'aboutit pas, un deuxième est perdu à la mort de Joseph Fourier, qui devait le lire, et un troisième est refusé en 1831 parce qu'on le juge trop peu clair. Le 30 mai 1832, il se bat en duel ; il meurt le lendemain, à 20 ans. La nuit d'avant, il écrit une longue lettre à son ami Auguste Chevalier pour résumer ses découvertes. En marge d'un manuscrit relu cette nuit-là, on lit : « je n'ai pas le temps ». La légende en a rajouté : ses idées dataient de plusieurs années. Sa question : une équation se résout-elle « avec une formule », comme celle du 2e degré avec la racine du discriminant ? Il existe des formules pour les degrés 3 et 4, mais aucune formule générale à partir du degré 5 (le Norvégien Niels Abel l'avait montré peu avant). Galois explique pourquoi, et comment savoir, équation par équation, si une telle formule existe. Ses travaux ne sont publiés qu'en 1846, par Joseph Liouville.",
fig:()=>svg(300,140,[["degré 2","x = (−b ± √Δ) / 2a","f-fill2"],["degrés 3 et 4","formules (XVIᵉ siècle)","f-fill2"],["degré 5","pas de formule générale","f-soft"]].map(([a,b,c],i)=>`<rect x="10" y="${10+i*42}" width="280" height="34" rx="8" class="${c}"/>${T(60,32+i*42,a,'font-size="12"')}${T(190,32+i*42,b,'font-size="12"')}`).join(""),"formules de résolution selon le degré"),
ex:()=>{let r1,r2;do{r1=ri(-9,-2);r2=ri(2,9);}while(r1+r2===0);
const b=-(r1+r2),c=r1*r2,D=b*b-4*c,s=r2-r1,p=(v)=>(v<0?"("+v+")":v);
const bx=(b>0?" + ":" - ")+(Math.abs(b)===1?"":Math.abs(b))+"x",cc=(c>0?" + ":" - ")+Math.abs(c);
return{q:`Résous avec le discriminant : \\(x^2${bx}${cc} = 0\\). Quelle est la plus grande solution ?`,value:r2,
sol:`\\(\\Delta = ${p(b)}^2 - 4 \\cdot 1 \\cdot ${p(c)} = ${D} = ${s}^2\\), donc \\(x = \\dfrac{${-b} \\pm ${s}}{2}\\) : \\(x_1 = ${r1}\\) et \\(x_2 = ${r2}\\). La plus grande est \\(${r2}\\).`};}},
{t:"Portrait",titre:"Hypatie d'Alexandrie",lien:"Mettre un problème en équation",ids:["eq1","probeq","sys2"],need:["eq1","probeq"],
txt:"Hypatie vit à Alexandrie, en Égypte, vers l'an 400. Fille du mathématicien Théon, elle enseigne les mathématiques, l'astronomie et la philosophie ; des élèves viennent de loin pour l'écouter. Aucun de ses écrits ne nous est parvenu. Selon une encyclopédie byzantine, la Souda, elle a commenté l'<i>Arithmétique</i> de Diophante et les <i>Coniques</i> d'Apollonius. En 415, elle est tuée par une foule, pendant de violents conflits politiques et religieux dans la ville. C'est la plus ancienne mathématicienne dont la vie nous soit assez bien connue.",
fig:()=>svg(300,110,`<rect x="30" y="30" width="168" height="30" class="f-fill2"/><rect x="198" y="30" width="72" height="30" class="f-shape"/>${T(114,50,"grande partie")}${T(234,50,"petite",'font-size="12"')}<path d="M30 72 L270 72" class="f-line"/>${T(150,92,"somme connue, différence connue",'font-size="12"')}`,"un nombre partagé en deux parties"),
ex:()=>{const b=ri(12,40),d=ri(6,30),a=b+d,S=a+b;
return{q:`Le premier problème de l'<i>Arithmétique</i> de Diophante, qu'Hypatie a commentée : partager un nombre en deux parties dont on connaît la différence. Partage ${S} en deux parties dont la différence vaut ${d}. Quelle est la plus grande partie ?`,value:a,
sol:`Si la petite partie vaut \\(x\\), la grande vaut \\(x + ${d}\\) : \\(2x + ${d} = ${S}\\), donc \\(x = ${b}\\) et la grande partie vaut \\(${a}\\). Diophante, lui, partageait 100 avec une différence de 40 : 70 et 30.`};}},
{t:"Événement",titre:"Les Neuf Chapitres et les baguettes à calculer",lien:"Systèmes d'équations",ids:["sys2"],need:["sys2"],
txt:"En Chine, <i>Les Neuf Chapitres sur l'art du calcul</i> rassemblent, il y a environ 2000 ans, 246 problèmes : partages, surfaces, impôts, systèmes d'équations… En 263, le savant Liu Hui en écrit un commentaire célèbre. Pour résoudre un système, on dispose des baguettes à calculer en tableau sur une planche, puis on combine les colonnes : une méthode très proche de celle qu'on enseigne aujourd'hui. Des baguettes rouges et noires distinguent les nombres positifs et les nombres négatifs.",
fig:()=>svg(300,120,`<rect x="40" y="10" width="220" height="100" rx="8" class="f-shape2"/>${[[70,5],[110,2],[190,2],[230,5]].map(([x,n])=>[...Array(n)].map((_,j)=>`<rect x="${x-12+j*6}" y="22" width="3" height="26" class="f-head"/>`).join("")).join("")}${[90,210].map((x)=>`<line x1="${x-18}" y1="70" x2="${x+18}" y2="70" class="f-accent" stroke-width="3"/><line x1="${x-18}" y1="80" x2="${x+18}" y2="80" class="f-accent" stroke-width="3"/>`).join("")}`,"baguettes à calculer disposées en colonnes"),
ex:()=>{const c=ri(4,9),m=ri(2,c-1),A=5*c+2*m,B=2*c+5*m;
return{q:`À la manière des <i>Neuf Chapitres</i> : 5 buffles et 2 moutons valent ${A} pièces ; 2 buffles et 5 moutons valent ${B} pièces. Combien vaut un buffle, en pièces ?`,value:c,
sol:`En additionnant : 7 buffles et 7 moutons valent \\(${A+B}\\), donc un buffle et un mouton valent \\(${A+B} \\div 7 = ${c+m}\\). En soustrayant : 3 buffles valent 3 moutons plus \\(${A-B}\\), donc un buffle vaut un mouton plus \\(${A-B} \\div 3 = ${c-m}\\). Un buffle : \\((${c+m} + ${c-m}) \\div 2 = ${c}\\) pièces.`};}},
{t:"Portrait",titre:"Émilie du Châtelet, traductrice de Newton",lien:"Puissances (le carré)",ids:["puiss"],
txt:"Émilie du Châtelet (1706–1749) est une savante française. Elle traduit en français et commente le grand livre d'Isaac Newton, les <i>Principia</i> ; sa traduction, publiée après sa mort, est encore aujourd'hui la traduction française de référence. Elle défend aussi une idée alors très discutée : l'énergie d'un objet en mouvement est proportionnelle au carré de sa vitesse. Elle s'appuie sur une expérience du Néerlandais Willem 's Gravesande : des billes lâchées dans de l'argile molle s'enfoncent 4 fois plus profond quand leur vitesse double.",
fig:()=>svg(300,120,`<rect x="20" y="80" width="260" height="30" class="f-soft"/><circle cx="90" cy="70" r="10" class="f-head"/><path d="M78 80 Q90 92 102 80" class="f-line"/><circle cx="210" cy="82" r="10" class="f-head"/><path d="M198 80 L198 96 Q210 108 222 96 L222 80" class="f-line"/>${T(90,30,"vitesse v")}${T(210,30,"vitesse 2v")}${T(210,50,"4 fois plus profond",'font-size="11"')}`,"deux billes enfoncées dans l'argile"),
ex:()=>{const d=ri(2,6),k=ri(3,5);
return{q:`Une bille s'enfonce de ${d} mm dans l'argile. Lâchée avec une vitesse ${k} fois plus grande, de combien de millimètres s'enfonce-t-elle ?`,value:d*k*k,
sol:`La profondeur est proportionnelle au carré de la vitesse : \\(${k}^2 = ${k*k}\\) fois plus, soit \\(${d} \\cdot ${k*k} = ${d*k*k}\\) mm.`};}},
{t:"Événement",titre:"L'os d'Ishango, il y a 20'000 ans",lien:"Nombres premiers",ids:["arith"],
txt:"En 1950, le géologue belge Jean de Heinzelin découvre à Ishango, au bord du lac Édouard (aujourd'hui en République démocratique du Congo), un os de babouin couvert d'entailles. Il a environ 20'000 ans. Les entailles sont groupées en trois rangées. Sur l'une d'elles, les groupes comptent 11, 13, 17 et 19 entailles : exactement les nombres premiers entre 10 et 20 ! Hasard ou calcul ? Les spécialistes ne sont pas d'accord, mais c'est l'un des plus anciens objets de comptage connus.",
fig:()=>svg(300,110,`<path d="M20 50 Q30 30 50 40 L250 40 Q270 30 280 50 Q270 70 250 60 L50 60 Q30 70 20 50 Z" class="f-shape2"/>${[11,13,17,19].map((n,g)=>[...Array(n)].map((_,j)=>`<line x1="${58+g*50+j*2.4}" y1="42" x2="${58+g*50+j*2.4}" y2="58" class="f-line" stroke-width="1"/>`).join("")).join("")}${T(150,92,"11 · 13 · 17 · 19",'font-size="13"')}`,"os gravé de groupes d'entailles"),
ex:()=>{const[a,b,L]=pk([[10,20,[11,13,17,19]],[20,40,[23,29,31,37]],[30,50,[31,37,41,43,47]],[40,60,[41,43,47,53,59]]]),v=L.reduce((x,y)=>x+y,0);
return{q:`Et si l'os portait tous les nombres premiers compris entre ${a} et ${b} ? Combien d'entailles cela ferait-il en tout ?`,value:v,
sol:`Les nombres premiers entre ${a} et ${b} : ${L.join(", ")}. Total : \\(${L.join(" + ")} = ${v}\\).`};}},
{t:"Anecdote",titre:"Al-Kashi et les 16 décimales de π",lien:"Puissances et cercle",ids:["puiss","disque"],
txt:"En 1424, à Samarcande (dans l'actuel Ouzbékistan), l'astronome persan Jamshid al-Kashi calcule π avec 16 décimales justes. Ce record tiendra environ 170 ans. Sa méthode prolonge celle d'Archimède : il utilise un polygone régulier de 3 · 2<sup>28</sup> côtés, soit plus de 800 millions de côtés, si proche du cercle qu'on ne pourrait pas les distinguer.",
fig:()=>{const pg=(n,r)=>[...Array(n)].map((_,k)=>f1(150+r*Math.cos((2*k*Math.PI)/ n))+","+f1(62+r*Math.sin((2*k*Math.PI)/ n))).join(" ");
return svg(300,125,`<circle cx="150" cy="62" r="52" class="f-line"/><polygon points="${pg(6,52)}" class="f-soft"/><polygon points="${pg(12,52)}" class="f-fill2"/>${T(150,122,"6 → 12 → 24 → … côtés",'font-size="12"')}`,"polygones à 6 et 12 côtés inscrits dans un cercle");},
ex:()=>{const n=ri(5,10);
return{calc:true,q:`On part d'un triangle (3 côtés) et on double ${n} fois le nombre de côtés. Combien de côtés a le polygone obtenu ?`,value:3*2**n,
sol:`Doubler ${n} fois, c'est multiplier par \\(2^{${n}} = ${tm(2**n)}\\) : \\(3 \\cdot 2^{${n}} = ${tm(3*2**n)}\\) côtés. Al-Kashi est allé jusqu'à \\(3 \\cdot 2^{28}\\).`};}},
{t:"Événement",titre:"La carte Dufour, la Suisse en relief",lien:"Échelles",ids:["echelle"],sys:"CH",
txt:"Le Genevois Guillaume-Henri Dufour, ingénieur et général, dirige la réalisation de la première carte précise de toute la Suisse. Elle paraît de 1845 à 1864, en 25 feuilles, à l'échelle 1:100'000. Les géomètres mesurent le pays par triangulation : un réseau de triangles dont on mesure les angles. Pour le relief, la carte utilise des hachures et un ombrage qui donnent l'impression de voir les montagnes en trois dimensions. Le plus haut sommet de Suisse, la pointe Dufour (4'634 m), porte son nom.",
fig:()=>svg(300,120,`<rect x="20" y="10" width="260" height="100" rx="6" class="f-shape2"/><path d="M40 95 L95 35 L130 70 L175 25 L240 95 Z" class="f-soft"/><polyline points="60,90 120,60 200,80 250,40" class="f-blue" stroke-width="1.6" fill="none"/>${[[60,90],[120,60],[200,80],[250,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" class="f-dot"/>`).join("")}${T(225,104,"1:100'000",'font-size="11"')}`,"carte avec relief et points de triangulation"),
ex:()=>{const d=ri(12,80);
return{q:`Sur la carte Dufour (1:100'000), deux villages sont à ${d} mm l'un de l'autre. Quelle est la distance réelle, à vol d'oiseau, en mètres ?`,value:100*d,
sol:`1 mm sur la carte = \\(100\\text{'}000\\) mm = 100 m en réalité. \\(${d} \\cdot 100 = ${tm(100*d)}\\) m.`};}},
{t:"Événement",titre:"La carte de Cassini, la France mesurée",lien:"Échelles",ids:["echelle"],sys:"FR",
txt:"Au XVIII<sup>e</sup> siècle, quatre générations de la famille Cassini travaillent à la carte de France. En 1747, César-François Cassini de Thury lance la première carte détaillée de tout le royaume, à l'échelle 1:86 400. Elle repose sur une triangulation : un immense réseau de triangles dont on mesure les angles depuis les clochers et les collines. Son fils, Jean-Dominique Cassini, poursuit le travail ; les dernières feuilles paraissent en 1815.",
fig:()=>svg(300,120,`<rect x="20" y="10" width="260" height="100" rx="6" class="f-shape2"/><path d="M60 90 L110 30 L170 80 L230 25 L250 95 Z M110 30 L250 95 M60 90 L170 80 L230 25" class="f-blue" stroke-width="1.4" fill="none"/>${[[60,90],[110,30],[170,80],[230,25],[250,95]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" class="f-dot"/>`).join("")}${T(80,104,"1:86 400",'font-size="11"')}`,"réseau de triangles sur une carte"),
ex:()=>{const d=ri(3,12),v=864*d;
return{q:`Sur la carte de Cassini (1:86 400), deux clochers sont à ${d} cm l'un de l'autre. Quelle est la distance réelle, en mètres ?`,value:v,
sol:`1 cm sur la carte = \\(86\\,400\\) cm = 864 m en réalité. \\(${d} \\times 864 = ${mil(v).replace(/'/g,"\\,")}\\) m.`};}},
{t:"Anecdote",titre:"Le lotus de Bhāskara",lien:"Théorème de Pythagore",ids:["pyth","eq1"],need:["pyth"],
txt:"En 1150, le mathématicien indien Bhāskara II écrit la <i>Līlāvatī</i>, un livre de problèmes en vers. Selon la tradition, il porterait le nom de sa fille. L'un de ses problèmes : une fleur de lotus dépasse d'une demi-coudée la surface d'un lac. Poussée par le vent, la tige se couche et la fleur touche l'eau à deux coudées de là. Quelle est la profondeur du lac ? La tige, le fond et la surface forment un triangle rectangle.",
fig:()=>svg(300,140,`<rect x="20" y="40" width="260" height="90" class="f-soft"/><line x1="100" y1="130" x2="100" y2="22" class="f-line" stroke-width="2"/><circle cx="100" cy="18" r="6" class="f-dot"/><line x1="100" y1="130" x2="220" y2="40" class="f-accent" stroke-width="2" stroke-dasharray="4 3"/><circle cx="220" cy="40" r="6" class="f-dot"/><line x1="100" y1="40" x2="220" y2="40" class="f-blue" stroke-width="2"/>${T(160,34,"s",'font-size="12"')}${T(86,32,"h",'font-size="12"')}${T(86,90,"d",'font-size="12"')}`,"lotus, tige couchée et profondeur du lac"),
ex:()=>{const[h,s]=pk([[1,3],[1,5],[2,4],[2,6],[1,7],[3,9]]),d=(s*s-h*h)/(2*h);
return{q:`Une fleur de lotus dépasse de ${h} dm la surface de l'eau. Couchée par le vent, elle touche l'eau à ${s} dm de l'endroit où sa tige sortait. Quelle est la profondeur du lac, en dm ?`,value:d,
sol:`La tige mesure \\(d + ${h}\\). Pythagore : \\((d + ${h})^2 = d^2 + ${s}^2\\), donc \\(${2*h}d + ${h*h} = ${s*s}\\) et \\(d = ${s*s-h*h} \\div ${2*h} = ${d}\\) dm.`};}},
{t:"Anecdote",titre:"Héron et la racine de 720",lien:"Racines carrées",ids:["rac"],need:["rac"],
txt:"Héron d'Alexandrie (I<sup>er</sup> siècle) explique dans ses <i>Métriques</i> comment calculer une racine carrée à la main. Pour la racine de 720, il part de 27, car 27² = 729 est proche de 720. Il divise 720 par 27, puis il fait la moyenne de 27 et du quotient. Il trouve 26 + 5/6, soit environ 26,83 ; la vraie valeur est 26,8328… Et l'on peut recommencer avec ce nouveau nombre pour être encore plus précis.",
fig:()=>svg(300,110,`<rect x="40" y="20" width="80" height="70" class="f-fill2"/><rect x="170" y="27" width="70" height="63" class="f-shape"/>${T(80,60,"27 × 26,7")}${T(205,63,"carré ?",'font-size="12"')}<path d="M126 55 l36 0" class="f-line"/><path d="M158 49 l8 6 l-8 6 z" class="f-head"/>${T(150,106,"même aire : 720",'font-size="12"')}`,"rectangle transformé en carré de même aire"),
ex:()=>{const[n,a]=pk([[20,5],[30,6],[42,7],[56,8],[72,9],[90,10]]),v=(a+n/ a)/ 2;
return{q:`Fais comme Héron pour \\(\\sqrt{${n}}\\) : pars de ${a}, divise ${n} par ${a}, puis fais la moyenne de ${a} et du quotient. Quel nombre trouves-tu ?`,value:v,
sol:`\\(${n} \\div ${a} = ${n/ a}\\), puis \\((${a} + ${n/ a}) \\div 2 = ${dec(v)}\\). Vérification : \\(${dec(v)}^2 = ${dec(v*v)}\\), tout près de ${n}.`};}},
{t:"Anecdote",titre:"Jacques Bernoulli et le nombre e",lien:"Exponentielles",ids:["expo","pct"],need:["expo","croissance","modexp","expfn","lnexp","croissexp","explogfn"],
txt:"En 1683, Jacques Bernoulli se pose une question d'argent. Un capital placé à 100 % d'intérêt par an double en un an. Et si l'on versait les intérêts deux fois par an (50 % chaque fois), ou chaque mois, ou chaque jour ? Le capital grandit un peu plus à chaque fois, mais il ne dépasse jamais 2,718… fois le capital de départ. Euler appellera plus tard ce nombre e : c'est la base de la fonction exponentielle.",
fig:()=>svg(300,120,`${[[1,2],[2,2.25],[4,2.441],[12,2.613],[365,2.715]].map(([n,v],i)=>`<rect x="${25+i*52}" y="${100-(v-1.6)*70}" width="40" height="${(v-1.6)*70}" class="f-fill2"/>${T(45+i*52,114,n,'font-size="11"')}${T(45+i*52,92-(v-1.6)*70,String(v).replace(".",","),'font-size="10"')}`).join("")}<line x1="20" y1="${100-(Math.E-1.6)*70}" x2="285" y2="${100-(Math.E-1.6)*70}" class="f-accent" stroke-dasharray="4 3"/>`,"capital après un an selon le nombre de versements"),
ex:()=>{const[n,C]=pk([[2,1000],[2,4000],[4,2560],[5,1000],[5,5000]]),v=r2(C*(1+1/ n)**n,6);
return{q:`On place ${mil(C)} CHF à 100 % par an, avec ${n} versements d'intérêts de ${100/ n} % chacun (chaque versement compte dans le suivant). Quel est le capital au bout d'un an, en CHF ?`,value:v,
sol:`\\(${tm(C)} \\cdot ${dec(1+1/ n)}^{${n}} = ${tm(C)} \\cdot ${dec((1+1/ n)**n,5)} = ${dm(v)}\\) CHF : plus que le double, mais moins de \\(${tm(C)} \\cdot e \\approx ${dm(C*Math.E,0)}\\) CHF.`};}},
{t:"Événement",titre:"Al-Bīrūnī mesure la Terre depuis une montagne",lien:"Pythagore et trigonométrie",ids:["pyth","trigo"],need:["pyth"],
txt:"Vers 1020, le savant persan al-Bīrūnī mesure la Terre depuis une montagne, au nord-ouest de l'Inde (dans l'actuel Pakistan). Il mesure d'abord la hauteur de la montagne. Puis, depuis le sommet, il mesure le très petit angle entre l'horizontale et la ligne de l'horizon. Avec la trigonométrie, il en déduit le rayon de la Terre, à moins de 1 % de la valeur actuelle (6'371 km).",
fig:()=>svg(300,140,`<path d="M20 140 A170 170 0 0 1 280 140" class="f-shape2"/><polygon points="120,58 135,30 150,58" class="f-shape"/><line x1="135" y1="30" x2="240" y2="70" class="f-accent" stroke-dasharray="4 3"/><line x1="135" y1="30" x2="260" y2="30" class="f-line" stroke-dasharray="2 3"/><circle cx="240" cy="70" r="4" class="f-dot"/>${T(250,90,"horizon",'font-size="11"')}`,"ligne de visée de la montagne vers l'horizon"),
ex:()=>{const h=pk([0.5,1,2,3]),d=Math.sqrt((6371+h)**2-6371**2),v=Math.round(d);
return{q:`Depuis un sommet à ${String(h).replace(".",",")} km d'altitude, à quelle distance se trouve l'horizon ? Le rayon de la Terre vaut 6'371 km et la ligne de visée touche la Terre à angle droit. Arrondis au km.`,value:v,
sol:`Triangle rectangle : hypoténuse \\(6\\text{'}371 + ${dec(h,1)}\\), côté \\(6\\text{'}371\\). \\(d = \\sqrt{${dec(6371+h,1).replace(/^(\d)(\d{3})/,"$1\\text{'}$2")}^2 - 6\\text{'}371^2} \\approx ${v}\\) km.`};}},
{t:"Événement",titre:"Newton, Leibniz et la querelle de la dérivée",lien:"Dérivées",ids:["derivregles","nbderive","derivref"],need:["derivregles","nbderive","derivref"],
txt:"Vers 1665, le jeune Isaac Newton invente en Angleterre une méthode pour calculer des vitesses qui changent sans cesse : ce que nous appelons la dérivée. Il ne la publie pas. En Allemagne, Gottfried Wilhelm Leibniz trouve la même idée de son côté et la publie le premier, en 1684, avec la notation dx que l'on utilise encore. Une longue querelle éclate. En 1712, un rapport de la Royal Society de Londres donne raison à Newton… mais Newton, président de cette société, l'avait en grande partie rédigé lui-même. On admet aujourd'hui que les deux ont fait la découverte indépendamment.",
fig:()=>svg(300,130,`<line x1="30" y1="115" x2="280" y2="115" class="f-line"/><line x1="40" y1="125" x2="40" y2="10" class="f-line"/><path d="M40 112 Q140 110 260 20" class="f-blue" stroke-width="2" fill="none"/><line x1="110" y1="128" x2="250" y2="40" class="f-accent" stroke-width="1.6"/><circle cx="180" cy="84" r="4" class="f-dot"/>${T(205,110,"pente = f'(x)",'font-size="11"')}`,"courbe et sa tangente"),
ex:()=>{let a,b,k,v;do{a=ri(2,5);b=R.nz(-6,6);k=ri(1,4);v=2*a*k+b;}while(v===0||v===1);
return{q:`Avec \\(f(x) = ${a}x^2 ${b<0?"-":"+"} ${Math.abs(b)===1?"":Math.abs(b)}x\\), calcule le nombre dérivé \\(f'(${k})\\).`,value:v,
sol:`\\(f'(x) = ${2*a}x ${b<0?"-":"+"} ${Math.abs(b)}\\), donc \\(f'(${k}) = ${2*a} \\cdot ${k} ${b<0?"-":"+"} ${Math.abs(b)} = ${v}\\).`};}},
{t:"Portrait",titre:"Maria Gaetana Agnesi et la « sorcière »",lien:"Fonctions",ids:["fimg"],need:["fimg"],
txt:"En 1748, l'Italienne Maria Gaetana Agnesi publie à Milan les <i>Instituzioni analitiche</i>, un grand manuel d'algèbre et d'analyse écrit pour les étudiants. C'est l'un des premiers livres de mathématiques importants écrits par une femme. Elle y étudie une courbe en forme de cloche, qu'on appelle aujourd'hui la « courbe d'Agnesi ». En anglais, on la surnomme « witch of Agnesi » (la sorcière d'Agnesi), à cause d'une erreur de traduction : le mot italien <i>versiera</i> (« qui tourne ») a été confondu avec <i>avversiera</i> (« diablesse »).",
fig:()=>svg(300,120,`<line x1="20" y1="100" x2="280" y2="100" class="f-line"/><line x1="150" y1="110" x2="150" y2="10" class="f-line"/><polyline points="${[...Array(41)].map((_,i)=>{const x=-4+i*0.2;return f1(150+x*30)+","+f1(100-70/(1+x*x));}).join(" ")}" class="f-blue" stroke-width="2" fill="none"/>${T(225,60,"y = a³ / (x² + a²)",'font-size="12"')}`,"courbe d'Agnesi en forme de cloche"),
ex:()=>{const a=pk([4,6,8,10]);
return{q:`La courbe d'Agnesi : \\(f(x) = \\dfrac{${a**3}}{x^2 + ${a*a}}\\) (ici \\(a = ${a}\\)). Calcule \\(f(${a})\\).`,value:a/ 2,
sol:`\\(f(${a}) = \\dfrac{${a**3}}{${a*a} + ${a*a}} = \\dfrac{${a**3}}{${2*a*a}} = ${a/ 2}\\).`};}},


{t:"Événement",titre:"Une équation du 2e degré il y a 3800 ans",lien:"Équations du 2e degré",ids:["eq2disc","eq2fact","eq2"],need:["eq2disc","eq2fact"],
txt:"Une tablette d'argile conservée au British Museum (BM 13901), écrite en Mésopotamie vers 1800 av. J.-C., commence ainsi : « J'ai additionné la surface et le côté de mon carré : 45. » Les scribes comptaient en base 60 : ce « 45 » vaut 45/60, soit 3/4. En langage moderne : x² + x = 3/4. La tablette donne la recette : prends la moitié de 1, soit 1/2 ; multiplie-la par elle-même : 1/4 ; ajoute-la à 3/4 : 1 ; la racine de 1 est 1 ; enlève le 1/2 : le côté vaut 1/2. C'est notre « complétion du carré », plus de 3000 ans avant les lettres de l'algèbre.",
fig:()=>svg(300,130,`<rect x="70" y="20" width="90" height="90" class="f-shape"/>${T(115,70,"x²")}<rect x="160" y="20" width="22" height="90" class="f-fill2"/><rect x="182" y="20" width="22" height="90" class="f-fill2"/>${T(182,124,"x · 1",'font-size="12"')}${T(115,124,"x",'font-size="12"')}${T(250,70,"= 3/4",'font-size="14"')}`,"un carré et une bande de largeur 1 coupée en deux"),
ex:()=>{const x=ri(4,12),c=x*x+x;
return{q:`Applique la recette du scribe à \\(x^2 + x = ${c}\\) (avec \\(x\\) positif) : ajoute \\(\\frac{1}{4}\\), prends la racine, enlève \\(\\frac{1}{2}\\). Que vaut \\(x\\) ?`,value:x,
sol:`\\(${c} + \\frac{1}{4} = ${dec(c+0.25)} = ${dec(x+0.5,1)}^2\\), donc \\(x + \\frac{1}{2} = ${dec(x+0.5,1)}\\) et \\(x = ${x}\\). Vérification : \\(${x*x} + ${x} = ${c}\\).`};}},
{t:"Portrait",titre:"Viète met des lettres dans les calculs",lien:"Transformer une formule",ids:["formule","tradalg"],need:["formule"],
txt:"Jusqu'à la fin du XVI<sup>e</sup> siècle, les problèmes d'algèbre s'écrivaient en phrases, avec des nombres précis. En 1591, dans son <i>Introduction à l'art analytique</i> (<i>In artem analyticem isagoge</i>, publiée à Tours), le Français François Viète, juriste et conseiller du roi, a une idée simple et puissante : désigner les quantités inconnues par des voyelles (A, E…) et les quantités connues par des consonnes (B, C, D…). On peut alors écrire une règle valable pour tous les nombres à la fois : une formule. Viète était aussi un as du déchiffrement : pour le roi Henri IV, il a décodé des lettres secrètes espagnoles.",
fig:()=>svg(300,110,`${[["A","f-fill2"],["E","f-fill2"],["B","f-soft"],["C","f-soft"],["D","f-soft"]].map(([l,c],i)=>`<rect x="${22+i*54}" y="22" width="44" height="44" rx="8" class="${c}"/>${T(44+i*54,51,l,'font-size="20"')}`).join("")}${T(71,92,"inconnues",'font-size="12"')}${T(179,92,"connues",'font-size="12"')}`,"voyelles pour les inconnues, consonnes pour les quantités connues"),
ex:()=>{const B=ri(8,14),b=ri(4,7),h=ri(3,9),A=((B+b)*h)/ 2;
return{q:`L'aire d'un trapèze est donnée par la formule \\(A = \\frac{(B + b) \\cdot h}{2}\\), valable pour tous les trapèzes. Un trapèze a une aire de \\(${dec(A,1)}\\) cm², et ses bases mesurent \\(B = ${B}\\) cm et \\(b = ${b}\\) cm. Quelle est sa hauteur \\(h\\), en cm ?`,value:h,
sol:`On isole \\(h\\) : \\(h = \\frac{2A}{B + b} = \\frac{${dec(2*A,1)}}{${B+b}} = ${h}\\) cm.`};}},
{t:"Anecdote",titre:"La sphère et le cylindre sur la tombe d'Archimède",lien:"Volumes : cône, boule",ids:["volcone"],need:["volcone"],
txt:"Archimède (vers 287–212 av. J.-C.) était si fier d'une de ses découvertes qu'il voulait la voir sur sa tombe : une boule enfermée dans un cylindre qui la touche de partout a exactement les deux tiers du volume de ce cylindre. En 75 av. J.-C., Cicéron, alors questeur en Sicile, cherche cette tombe à Syracuse ; les habitants affirment qu'elle n'existe pas. Il la retrouve dans les broussailles, près d'une porte de la ville, grâce à une petite colonne surmontée d'une sphère et d'un cylindre. Il le raconte dans ses <i>Tusculanes</i>.",
fig:()=>svg(300,140,`<rect x="95" y="15" width="110" height="110" class="f-soft"/><ellipse cx="150" cy="15" rx="55" ry="8" class="f-line" fill="none"/><ellipse cx="150" cy="125" rx="55" ry="8" class="f-line" fill="none"/><circle cx="150" cy="70" r="55" class="f-fill2"/>${T(255,60,"boule",'font-size="12"')}${T(255,78,"= 2/3",'font-size="12"')}${T(255,96,"du cylindre",'font-size="12"')}`,"boule inscrite dans un cylindre"),
ex:()=>{const r=pk([3,6,9]),Vc=2*r**3,Vb=(4*r**3)/ 3;
return{q:`Une boule de rayon ${r} cm est enfermée dans un cylindre de même rayon et de hauteur ${2*r} cm. Le volume du cylindre vaut \\(${tm(Vc)}\\pi\\) cm³. Le volume de la boule vaut \\(k\\pi\\) cm³ : que vaut \\(k\\) ?`,value:Vb,
sol:`Boule : \\(\\frac{4}{3}\\pi \\cdot ${r}^3 = ${tm(Vb)}\\pi\\) cm³. Et \\(${tm(Vb)} \\div ${tm(Vc)} = \\frac{2}{3}\\) : la découverte d'Archimède.`};}},
{t:"Événement",titre:"La planche de Galton",lien:"Probabilités et dénombrement",ids:["proba","denombr"],need:["proba","denombr"],
txt:"En 1873, le savant anglais Francis Galton fait construire une curieuse machine : une planche inclinée, hérissée de clous en quinconce. Des billes tombent du haut ; à chaque clou, elles partent à gauche ou à droite, au hasard. Le trajet de chaque bille est imprévisible, et pourtant le tas de billes en bas prend toujours la même forme de cloche : peu de billes sur les bords, beaucoup au milieu. Galton la décrit en 1889 dans son livre <i>Natural Inheritance</i>, sous le nom de « quincunx ». La raison : beaucoup plus de chemins mènent au milieu qu'aux bords.",
fig:()=>{let g="";for(let r=0;r<5;r++)for(let k=0;k<=r;k++)g+=`<circle cx="${150+(k-r/ 2)*26}" cy="${18+r*17}" r="3.5" class="f-head"/>`;
[1,4,6,4,1].forEach((n,i)=>(g+=`<rect x="${92+i*24}" y="${132-n*6}" width="18" height="${n*6}" class="f-fill2"/>`));
return svg(300,140,g,"planche de Galton : clous en triangle et tas de billes en cloche");},
ex:()=>{const n=pk([4,5,6,7]),c=2**n;
return{q:`Une planche de Galton a ${n} rangées de clous : à chaque rangée, la bille va à gauche ou à droite. Combien de chemins différents une bille peut-elle suivre ?`,value:c,
sol:`2 choix à chacune des ${n} rangées : \\(2^{${n}} = ${c}\\) chemins. Un seul mène tout à gauche : probabilité \\(\\frac{1}{${c}}\\). Bien plus de chemins mènent au milieu.`};}},
{t:"Événement",titre:"Tartaglia, Cardan et le duel du 3e degré",lien:"Équations de degré 3",ids:["eq3"],need:["eq3"],
txt:"Au début du XVI<sup>e</sup> siècle, à Bologne, Scipione del Ferro découvre comment résoudre certaines équations du 3<sup>e</sup> degré, mais garde le secret. Son élève Fior s'en sert pour défier Niccolò Tartaglia en 1535 : chacun propose 30 problèmes à l'autre. Tartaglia trouve une méthode juste avant l'échéance et résout tous les problèmes de Fior, qui ne résout aucun des siens. En 1539, Jérôme Cardan obtient la méthode de Tartaglia en jurant de ne pas la publier. Mais après avoir vu les papiers de del Ferro, il la publie en 1545 dans son <i>Ars magna</i>, en citant del Ferro et Tartaglia. Tartaglia ne le lui pardonnera jamais. Un exemple de l'<i>Ars magna</i> : x³ + 6x = 20.",
fig:()=>svg(300,110,`<rect x="40" y="35" width="50" height="50" class="f-fill2"/><path d="M40 35 l18 -16 h50 l-18 16 z M90 35 l18 -16 v50 l-18 16 z" class="f-soft"/>${T(65,64,"x³")}${T(130,64,"+ 6x",'font-size="15"')}${T(200,64,"= 20",'font-size="15"')}${T(150,104,"Ars magna, 1545",'font-size="12" font-style="italic"')}`,"un cube et l'équation de Cardan"),
ex:()=>{const r=pk([2,3,4,5]),p=pk([3,6,9,12]),q=r**3+p*r;
return{q:`Comme Cardan, cherche une solution entière de \\(x^3 + ${p}x = ${q}\\) (essaie \\(x = 2, 3, 4\\)…). Que vaut \\(x\\) ?`,value:r,
sol:`\\(${r}^3 + ${p} \\cdot ${r} = ${r**3} + ${p*r} = ${q}\\). C'est la seule solution réelle : \\(x^3 + ${p}x\\) augmente toujours quand \\(x\\) augmente.`};}},
{t:"Anecdote",titre:"√2, le nombre qui n'est pas une fraction",lien:"Racines et nombres irrationnels",ids:["ratden","contrex","ensembles"],need:["ratden","ensembles"],
txt:"Pour les pythagoriciens (VI<sup>e</sup>–V<sup>e</sup> siècle av. J.-C.), « tout est nombre » : toute longueur devait pouvoir s'écrire comme un rapport de deux entiers. Or la diagonale d'un carré de côté 1 mesure √2, et l'on démontre que √2 n'est pas une fraction : si √2 = p/q, alors p² = 2q² ; mais p² contient un nombre pair de facteurs 2, et 2q² un nombre impair. Contradiction ! Une légende, rapportée bien plus tard (notamment par Jamblique, vers 300 apr. J.-C.), raconte que le pythagoricien Hippase de Métaponte aurait divulgué ce secret et péri en mer en punition. Rien ne permet de dire si c'est vrai. Aujourd'hui, on préfère écrire 1/√2 sous la forme √2/2, sans racine au dénominateur.",
fig:()=>svg(300,140,`<rect x="95" y="20" width="100" height="100" class="f-fill2"/><line x1="95" y1="120" x2="195" y2="20" class="f-accent" stroke-width="2.5"/>${T(145,136,"1",'font-size="13"')}${T(84,74,"1",'font-size="13"')}${T(160,64,"√2",'font-size="15" class="f-accent f-txt"')}`,"carré de côté 1 et sa diagonale"),
ex:()=>{const a=pk([6,10,14,18,22]);
return{q:`Écris \\(\\dfrac{${a}}{\\sqrt{2}}\\) sans racine au dénominateur, sous la forme \\(k\\sqrt{2}\\). Que vaut \\(k\\) ?`,value:a/ 2,
sol:`On multiplie en haut et en bas par \\(\\sqrt{2}\\) : \\(\\dfrac{${a}\\sqrt{2}}{2} = ${a/ 2}\\sqrt{2}\\).`};}},
{t:"Portrait",titre:"Nicole Oresme dessine le mouvement",lien:"Lire un graphique",ids:["lectgraph","fimg"],need:["lectgraph","fimg"],
txt:"Au milieu du XIV<sup>e</sup> siècle (vers 1350–1360), le Normand Nicole Oresme, maître à l'université de Paris et plus tard évêque de Lisieux, a l'idée de représenter par un dessin une grandeur qui varie : à l'horizontale, le temps (sa « longitude »), à la verticale, la vitesse (sa « latitude »). C'est un des ancêtres de nos graphiques. Il remarque que l'aire de la figure représente la distance parcourue. Pour un mobile dont la vitesse augmente régulièrement, la figure est un trapèze : la distance est la même que s'il avait avancé tout le temps à sa vitesse moyenne.",
fig:()=>svg(300,130,`<line x1="40" y1="110" x2="280" y2="110" class="f-line"/><line x1="40" y1="120" x2="40" y2="10" class="f-line"/><polygon points="60,110 60,80 240,30 240,110" class="f-fill2"/><line x1="60" y1="80" x2="240" y2="30" class="f-blue" stroke-width="2"/>${T(150,124,"temps",'font-size="11"')}${T(25,20,"v",'font-size="12"')}${T(150,92,"aire = distance",'font-size="12"')}`,"vitesse croissante et aire du trapèze"),
ex:()=>{const v1=pk([2,4,6]),v2=pk([10,12,14,16]),t=pk([5,8,10,15]),d=((v1+v2)/ 2)*t;
return{q:`Un vélo accélère régulièrement de ${v1} m/s à ${v2} m/s en ${t} secondes. Sur le graphique d'Oresme (vitesse en fonction du temps), l'aire du trapèze donne la distance. Quelle distance parcourt-il, en m ?`,value:d,
sol:`Vitesse moyenne : \\((${v1} + ${v2}) \\div 2 = ${(v1+v2)/ 2}\\) m/s ; distance : \\(${(v1+v2)/ 2} \\cdot ${t} = ${d}\\) m (l'aire du trapèze).`};}},
{t:"Portrait",titre:"Fermat cherche le maximum",lien:"Optimisation",ids:["optim","f2"],need:["optim"],
txt:"Vers 1636, bien avant l'invention des dérivées, le Toulousain Pierre de Fermat décrit une méthode pour trouver les maximums et les minimums (<i>Methodus ad disquirendam maximam et minimam</i>), qu'il fait circuler par lettres. Son premier exemple : partager un segment en deux parties dont le produit (l'aire du rectangle qu'elles forment) soit le plus grand possible. Il compare le produit obtenu avec une partie x et avec une partie à peine différente : au maximum, les deux produits sont presque égaux. Réponse : couper le segment en son milieu. Pour Fermat, les mathématiques étaient un loisir : il était conseiller au parlement de Toulouse.",
fig:()=>svg(300,120,`<rect x="50" y="20" width="120" height="70" class="f-fill2"/><line x1="50" y1="105" x2="260" y2="105" class="f-line" stroke-width="2"/><line x1="170" y1="99" x2="170" y2="111" class="f-accent" stroke-width="2"/>${T(110,60,"x · (L − x)",'font-size="12"')}${T(110,118,"x",'font-size="12"')}${T(215,118,"L − x",'font-size="12"')}`,"segment coupé en deux et rectangle formé par les parties"),
ex:()=>{const L=pk([10,14,18,22,26]);
return{q:`On coupe un segment de ${L} cm en deux parties \\(x\\) et \\(${L} - x\\). Quelle est la plus grande aire possible du rectangle de côtés \\(x\\) et \\(${L} - x\\), en cm² ?`,value:(L/ 2)**2,
sol:`\\(A(x) = x(${L} - x)\\) : ses zéros sont 0 et ${L}, son sommet est au milieu, en \\(x = ${L/ 2}\\). Aire maximale : \\(${L/ 2} \\cdot ${L/ 2} = ${(L/ 2)**2}\\) cm² (un carré).`};}},
{t:"Portrait",titre:"Hipparque et la première table de trigonométrie",lien:"Trigonométrie",ids:["trigo","trigexact"],need:["trigo"],
txt:"Au II<sup>e</sup> siècle av. J.-C., l'astronome grec Hipparque, qui observait le ciel depuis l'île de Rhodes, veut calculer des longueurs qu'on ne peut pas mesurer, dans des triangles formés par la Terre, la Lune et le Soleil. Il dresse une table des « cordes » : pour chaque angle au centre d'un cercle, la longueur de la corde correspondante. Selon Théon d'Alexandrie, il y consacra un traité en douze livres. Ce traité est perdu : on le connaît surtout par l'<i>Almageste</i> de Ptolémée (II<sup>e</sup> siècle apr. J.-C.), qui donne sa propre table. Une corde, c'est deux fois notre sinus de la moitié de l'angle : corde = 2 · r · sin(α/2).",
fig:()=>{const a=1.2,x1=150+55*Math.cos(-a/ 2-1.57),y1=70+55*Math.sin(-a/ 2-1.57),x2=150+55*Math.cos(a/ 2-1.57),y2=70+55*Math.sin(a/ 2-1.57);
return svg(300,140,`<circle cx="150" cy="70" r="55" class="f-line" fill="none"/><line x1="150" y1="70" x2="${f1(x1)}" y2="${f1(y1)}" class="f-line"/><line x1="150" y1="70" x2="${f1(x2)}" y2="${f1(y2)}" class="f-line"/><line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="f-accent" stroke-width="2.5"/>${T(150,58,"α",'font-size="13"')}${T(150,30,"corde",'font-size="11"')}${T(150,138,"r",'font-size="12"')}`,"angle au centre et corde d'un cercle");},
ex:()=>{const R0=pk([5,8,10,12]),a=pk([40,50,70,80,100]),c=r2(2*R0*Math.sin((a*Math.PI)/ 360),1);
return{q:`Dans un cercle de rayon ${R0} cm, quelle est la longueur de la corde qui correspond à un angle au centre de ${a}° ? Arrondis au dixième.`,value:c,
sol:`Le triangle isocèle se coupe en deux triangles rectangles : demi-corde \\(= ${R0} \\cdot \\sin ${a/ 2}°\\). Corde \\(= 2 \\cdot ${R0} \\cdot \\sin ${a/ 2}° \\approx ${dec(c,1)}\\) cm.`};}},
{t:"Anecdote",titre:"Thalès et le triangle dans le demi-cercle",lien:"Cercle de Thalès",ids:["cercthales"],need:["cercthales"],
txt:"Dans ses <i>Vies des philosophes</i> (III<sup>e</sup> siècle apr. J.-C.), Diogène Laërce rapporte, d'après l'écrivaine Pamphila, que Thalès de Milet (VI<sup>e</sup> siècle av. J.-C.) fut le premier à inscrire un triangle rectangle dans un cercle, et qu'il sacrifia un bœuf pour fêter sa découverte. D'autres auteurs racontent la même histoire de bœuf à propos de Pythagore : c'est une anecdote, pas un fait établi. La propriété, elle, est sûre, et Euclide la démontre vers 300 av. J.-C. (<i>Éléments</i>, livre III) : si C est sur le cercle de diamètre [AB], l'angle en C est droit. D'où le nom de « cercle de Thalès ».",
fig:()=>svg(300,130,`<path d="M60 110 A90 90 0 0 1 240 110" class="f-line" fill="none"/><line x1="60" y1="110" x2="240" y2="110" class="f-line"/><polyline points="60,110 105,32 240,110" class="f-fill2"/><path d="M111 43 l10 6 l-6 10" class="f-accent" fill="none" stroke-width="1.6"/>${T(52,124,"A",'font-size="12"')}${T(248,124,"B",'font-size="12"')}${T(100,24,"C",'font-size="12"')}`,"triangle inscrit dans un demi-cercle, angle droit en C"),
ex:()=>{let a;do a=ri(22,68);while(a===45);
return{q:`Le triangle ABC est inscrit dans un demi-cercle de diamètre [AB]. L'angle en A mesure ${a}°. Combien mesure l'angle en B, en degrés ?`,value:90-a,
sol:`L'angle en C est droit (cercle de Thalès). Somme des angles : \\(180° - 90° - ${a}° = ${90-a}°\\).`};}},
{t:"Événement",titre:"Les identités remarquables d'Euclide",lien:"Identités remarquables",ids:["idrem","factor"],need:["idrem"],
txt:"Vers 300 av. J.-C., à Alexandrie, Euclide rassemble dans les <i>Éléments</i> les mathématiques de son temps. Il n'y a ni lettres ni signe « = » : tout se dit avec des figures. La proposition 4 du livre II affirme : « Si une droite est coupée au hasard, le carré construit sur la droite entière est égal aux carrés construits sur les deux parties, plus deux fois le rectangle formé par les deux parties. » C'est notre identité (a + b)² = a² + 2ab + b², lue sur un dessin : un grand carré découpé en deux carrés et deux rectangles. Pendant près de deux mille ans, on a appris l'algèbre ainsi, par la géométrie.",
fig:()=>svg(300,140,`<rect x="80" y="15" width="80" height="80" class="f-shape"/><rect x="160" y="15" width="35" height="80" class="f-fill2"/><rect x="80" y="95" width="80" height="35" class="f-fill2"/><rect x="160" y="95" width="35" height="35" class="f-soft"/>${T(120,60,"a²")}${T(177,60,"ab",'font-size="12"')}${T(120,117,"ab",'font-size="12"')}${T(177,117,"b²",'font-size="12"')}`,"carré de côté a + b découpé en a², b² et deux rectangles ab"),
ex:()=>{const b=pk([4,5,6,7,8,9]);
return{q:`Quel nombre positif \\(k\\) faut-il choisir pour que \\(x^2 + kx + ${b*b}\\) soit égal au carré \\((x + ${b})^2\\), comme dans la figure d'Euclide ?`,value:2*b,
sol:`\\((x + ${b})^2 = x^2 + 2 \\cdot ${b} \\cdot x + ${b*b}\\) : les deux rectangles valent ensemble \\(${2*b}x\\), donc \\(k = ${2*b}\\).`};}},
{t:"Anecdote",titre:"Euclide construit une racine carrée",lien:"Théorème de la hauteur",ids:["euclide"],need:["euclide"],
txt:"Comment dessiner un segment de longueur √(a · b) avec une règle et un compas ? Euclide l'explique dans les <i>Éléments</i> (livre VI, proposition 13) : on met bout à bout deux segments de longueurs a et b, on trace le demi-cercle qui a leur somme pour diamètre, puis la perpendiculaire au point de jonction. La hauteur h obtenue vérifie h² = a · b : c'est le théorème de la hauteur, qui découle des triangles semblables (livre VI, proposition 8). Avec a = 1, on construit √b ; et les Grecs pouvaient ainsi transformer n'importe quel rectangle en un carré de même aire.",
fig:()=>svg(300,130,`<path d="M50 110 A100 100 0 0 1 250 110" class="f-line" fill="none"/><line x1="50" y1="110" x2="250" y2="110" class="f-line"/><line x1="110" y1="110" x2="110" y2="${f1(110-Math.sqrt(60*140))}" class="f-accent" stroke-width="2.5"/>${T(80,124,"a",'font-size="12"')}${T(180,124,"b",'font-size="12"')}${T(122,70,"h",'font-size="13"')}`,"demi-cercle et hauteur au point de jonction"),
ex:()=>{const[p,q]=pk([[4,9],[2,8],[3,12],[4,16],[5,20],[9,16],[8,18],[2,18]]),h=Math.sqrt(p*q);
return{q:`On met bout à bout deux segments de ${p} cm et ${q} cm, et l'on trace le demi-cercle d'Euclide. Quelle est la hauteur \\(h\\) au point de jonction, en cm ?`,value:h,
sol:`Théorème de la hauteur : \\(h^2 = ${p} \\cdot ${q} = ${p*q}\\), donc \\(h = \\sqrt{${p*q}} = ${h}\\) cm.`};}},
{t:"Portrait",titre:"Henry Briggs et les logarithmes décimaux",lien:"Logarithmes",ids:["log","logbase"],need:["log"],
txt:"En 1614, l'Écossais John Napier publie les premiers logarithmes, qui transforment les multiplications en additions. Henry Briggs, professeur à Londres, est enthousiasmé : il fait le voyage jusqu'en Écosse pour le rencontrer en 1615, et les deux hommes conviennent qu'une base 10 serait bien plus pratique, avec log 1 = 0 et log 10 = 1. Briggs calcule alors à la main les logarithmes décimaux des nombres de 1 à 20'000 et de 90'000 à 100'000, avec 14 décimales, et les publie en 1624 dans son <i>Arithmetica logarithmica</i>. Le Hollandais Adriaan Vlacq comble le trou en 1628. Ces tables ont servi aux astronomes, aux navigateurs et aux ingénieurs pendant plus de trois siècles.",
fig:()=>svg(300,120,`<rect x="70" y="12" width="160" height="96" rx="6" class="f-soft"/>${[["2","0,30103"],["3","0,47712"],["5","0,69897"],["7","0,84510"]].map(([n,l],i)=>T(110,36+i*21,n,'font-size="13"')+T(180,36+i*21,l,'font-size="13"')).join("")}<line x1="140" y1="18" x2="140" y2="102" class="f-line"/>`,"extrait d'une table de logarithmes décimaux"),
ex:()=>{const[a,b,n]=pk([[1,1,6],[2,1,12],[1,2,18],[3,1,24],[2,2,36],[4,1,48]]),v=r2(a*0.30103+b*0.47712,5);
return{q:`Avec la table de Briggs : \\(\\log 2 \\approx 0{,}30103\\) et \\(\\log 3 \\approx 0{,}47712\\). Sans calculatrice, que vaut \\(\\log ${n}\\) (avec ces valeurs, 5 décimales) ?`,value:v,
sol:`\\(${n} = ${[a>1?"2^"+a:"2",b>1?"3^"+b:"3"].join(" \\cdot ")}\\), donc \\(\\log ${n} = ${a>1?a+" \\cdot ":""}\\log 2 + ${b>1?b+" \\cdot ":""}\\log 3 \\approx ${dec(v,5)}\\). Une multiplication devient une addition.`};}},
{t:"Portrait",titre:"Willard Libby date le passé au carbone 14",lien:"Exponentielles",ids:["expo","modexp","log"],need:["expo","modexp"],
txt:"Tous les êtres vivants contiennent un peu de carbone 14, un carbone radioactif. À leur mort, ils cessent d'en absorber, et celui qu'ils contiennent disparaît lentement : la moitié en environ 5'730 ans (sa demi-vie). En mesurant ce qui reste dans un os ou un morceau de bois, on calcule depuis quand l'organisme est mort. Le chimiste américain Willard Libby et son équipe mettent au point cette méthode à l'université de Chicago à la fin des années 1940 (premiers résultats publiés en 1949) et la vérifient sur des objets d'âge connu, comme du bois de tombes égyptiennes. Libby reçoit le prix Nobel de chimie en 1960. Il utilisait une demi-vie de 5'568 ans, corrigée plus tard à 5'730 ans.",
fig:()=>svg(300,120,`${[1,0.5,0.25,0.125,0.0625].map((f,i)=>`<rect x="${30+i*50}" y="${100-f*80}" width="34" height="${f*80}" class="f-fill2"/>${T(47+i*50,114,i===0?"0":i+"×",'font-size="11"')}`).join("")}${T(200,24,"demi-vie : 5'730 ans",'font-size="12"')}`,"carbone 14 restant après 0 à 4 demi-vies"),
ex:()=>{const k=pk([1,2,3,4]),p=100/ 2**k,age=5730*k;
return{q:`Un morceau de bois ancien ne contient plus que ${String(p).replace(".",",")} % du carbone 14 qu'il avait à sa mort. Avec une demi-vie de 5'730 ans, quel est son âge, en années ?`,value:age,
sol:`\\(${dec(p,2)}\\,\\% = 100\\,\\% \\cdot \\left(\\frac{1}{2}\\right)^{${k}}\\) : ${k} demi-vie${k>1?"s":""}, soit \\(${k} \\cdot 5\\text{'}730 = ${tm(age)}\\) ans.`};}},
{t:"Portrait",titre:"Joseph Fourier : tout est somme de sinus",lien:"Fonctions trigonométriques",ids:["trigfn"],need:["trigfn"],
txt:"Joseph Fourier, fils d'un tailleur d'Auxerre, devenu préfet de l'Isère sous Napoléon, étudie à Grenoble la propagation de la chaleur. Le 21 décembre 1807, il présente à l'Institut, à Paris, un mémoire qui affirme une chose étonnante : une fonction, même avec des angles ou des sauts, peut s'écrire comme une somme (infinie) de sinus et de cosinus. Lagrange et Laplace doutent ; le travail n'est publié qu'en 1822, dans sa <i>Théorie analytique de la chaleur</i>. Aujourd'hui, ces « séries de Fourier » et leurs descendantes sont partout : analyse des sons et des vibrations, compression de la musique et des images.",
fig:()=>{const p=(f)=>[...Array(61)].map((_,i)=>{const x=(i/ 60)*2*Math.PI;return f1(30+i*4)+","+f1(60-30*f(x));}).join(" ");
return svg(300,120,`<line x1="30" y1="60" x2="270" y2="60" class="f-line"/><polyline points="${p((x)=>Math.sin(x))}" class="f-line" fill="none" stroke-dasharray="3 3"/><polyline points="${p((x)=>Math.sin(x)+Math.sin(3*x)/ 3+Math.sin(5*x)/ 5)}" class="f-blue" stroke-width="2" fill="none"/>${T(150,112,"sin x + sin 3x / 3 + sin 5x / 5 : presque un créneau",'font-size="11"')}`,"somme de sinus qui approche un signal en créneau");},
ex:()=>{const a=pk([2,4,6,8]),b=ri(2,5);
return{q:`Un son est modélisé par \\(f(x) = ${a}\\sin(x) + ${b}\\sin(3x)\\). Calcule \\(f\\left(\\frac{\\pi}{6}\\right)\\).`,value:a/ 2+b,
sol:`\\(\\sin\\frac{\\pi}{6} = \\frac{1}{2}\\) et \\(\\sin\\left(3 \\cdot \\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{2} = 1\\), donc \\(f\\left(\\frac{\\pi}{6}\\right) = ${a} \\cdot \\frac{1}{2} + ${b} \\cdot 1 = ${a/ 2+b}\\).`};}},




{t:"Événement",titre:"Les signes + et − apparaissent en 1489",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"En 1489, à Leipzig, Johannes Widmann publie un livre d'arithmétique pour les marchands. On y trouve, imprimés pour la première fois, les signes + et −. Chez lui, ils ne servent pas encore à additionner ou à soustraire : ils marquent ce qui est en trop ou en moins, par exemple dans le poids d'une marchandise. Il faudra plus d'un siècle pour qu'ils s'imposent partout comme signes d'opération.",
fig:()=>svg(300,110,`${T(95,70,"+",'font-size="64"')}${T(205,70,"−",'font-size="64"')}${T(150,100,"Leipzig, 1489 : en trop, en moins",'font-size="12"')}`,"les signes plus et moins"),
ex:()=>{let a,b,c,d,v;do{a=ri(2,9);b=ri(2,9);c=ri(2,9);d=ri(2,9);v=a-b+c-d;}while(v===0||v===1);
return{q:`Quatre caisses de marchandise sont pesées. Écarts avec le poids annoncé, en livres : \\(+${a}\\), \\(-${b}\\), \\(+${c}\\), \\(-${d}\\). Quel est l'écart total, en livres ? (Positif s'il y a du poids en trop, négatif s'il en manque.)`,value:v,
sol:`\\(${a} - ${b} + ${c} - ${d} = ${v}\\) : ${v<0?"il manque de la marchandise":"il y a de la marchandise en trop"}.`};}},
{t:"Anecdote",titre:"Le triangle de Pascal, connu bien avant Pascal",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Vers 1654, Blaise Pascal écrit son <i>Traité du triangle arithmétique</i>, publié en 1665, après sa mort : chaque nombre y est la somme des deux nombres placés au-dessus de lui. Mais ce triangle était connu bien avant lui. En Chine, Yang Hui le présente en 1261 et l'attribue à Jia Xian, du XI<sup>e</sup> siècle ; en Perse, al-Karajī le connaissait déjà vers l'an 1000. Il sert à compter des choix et à développer (a + b)<sup>n</sup>. Il cache aussi une régularité simple : la somme d'une ligne double d'une ligne à la suivante.",
fig:()=>svg(300,140,[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1],[1,5,10,10,5,1]].map((L,i)=>L.map((v,j)=>T(150+(j-i/ 2)*36,20+i*22,v,'font-size="13"')).join("")).join(""),"les six premières lignes du triangle de Pascal"),
ex:()=>{const n=ri(6,12);
return{q:`Dans le triangle de Pascal, la ligne 0 est « 1 », la ligne 1 est « 1 1 », la ligne 2 est « 1 2 1 ». Quelle est la somme des nombres de la ligne ${n} ?`,value:2**n,
sol:`Les sommes des lignes valent 1, 2, 4, 8… : chaque nombre sert deux fois pour fabriquer la ligne suivante, donc la somme double. Ligne ${n} : \\(2^{${n}} = ${tm(2**n)}\\).`};}},
{t:"Événement",titre:"La lettre π entre en scène en 1706",lien:"Cercle et disque",ids:["disque"],need:["disque"],
txt:"Pendant des siècles, on décrit par une phrase le rapport entre le tour d'un cercle et son diamètre. En 1706, le Gallois William Jones, professeur de mathématiques à Londres, est le premier à le noter avec la lettre grecque π, l'initiale du mot grec pour « périphérie ». La notation se répand quand Leonhard Euler l'adopte, dans les années 1730 et 1740. Le 14 mars, qui s'écrit 3/14 aux États-Unis, est aujourd'hui la journée de π.",
fig:()=>svg(300,130,`<circle cx="150" cy="62" r="48" class="f-shape"/><line x1="102" y1="62" x2="198" y2="62" class="f-accent" stroke-width="2.5"/>${T(150,56,"d",'font-size="13"')}${T(150,124,"tour du cercle = π · d",'font-size="12"')}`,"cercle et diamètre"),
ex:()=>{const d=pk([20,35,50,64,70]),v=r2(3.14*d,2);
return{q:`Une roue de ${d} cm de diamètre fait un tour complet. De combien de centimètres avance-t-elle ? (Prends π ≈ 3,14.)`,value:v,sol:`\\(3{,}14 \\cdot ${d} = ${dec(v)}\\) cm : un tour, c'est le périmètre de la roue.`};}},
{t:"Anecdote",titre:"Gauss et le polygone à 17 côtés",lien:"Polygones réguliers",ids:["polyreg","angles"],need:["polyreg"],
txt:"Depuis Euclide, on savait construire à la règle et au compas le triangle équilatéral, le carré, le pentagone régulier et ceux qu'on en déduit en doublant les côtés. Plus rien de nouveau pendant deux mille ans. Le 30 mars 1796, Carl Friedrich Gauss, 18 ans, découvre qu'on peut aussi construire le polygone régulier à 17 côtés : c'est la première ligne de son journal mathématique. On raconte que c'est ce jour-là qu'il choisit les mathématiques plutôt que les langues anciennes. Sur le monument qui lui est dédié à Brunswick, sa ville natale, figure une étoile à 17 branches.",
fig:()=>{const p=[...Array(17)].map((_,i)=>{const a=-Math.PI/ 2+(2*Math.PI*i)/ 17;return f1(150+52*Math.cos(a))+","+f1(62+52*Math.sin(a));}).join(" ");
return svg(300,130,`<polygon points="${p}" class="f-shape"/>${T(150,126,"17 côtés égaux, 17 angles égaux",'font-size="12"')}`,"polygone régulier à 17 côtés");},
ex:()=>{const n=pk([7,8,9,10,12,15,17,20]);
return{q:`Quelle est la somme des angles intérieurs d'un polygone à ${n} côtés, en degrés ?`,value:(n-2)*180,
sol:`Depuis un sommet, on le découpe en \\(${n} - 2 = ${n-2}\\) triangles : \\(${n-2} \\cdot 180° = ${tm((n-2)*180)}°\\).`};}},
{t:"Anecdote",titre:"Le nombre d'or, d'Euclide aux légendes",lien:"Racines carrées",ids:["rac","polyreg"],need:["rac"],
txt:"Dans le livre VI des <i>Éléments</i>, Euclide explique comment couper un segment « en extrême et moyenne raison » : le segment entier est à la grande partie ce que la grande partie est à la petite. Ce rapport vaut (1 + √5)/2 ≈ 1,618 ; on l'appelle aujourd'hui le nombre d'or, noté φ. On le trouve vraiment dans le pentagone régulier : la diagonale y est φ fois plus longue que le côté. On lit aussi qu'il serait caché dans les pyramides, le Parthénon ou les tableaux de Léonard de Vinci : la plupart de ces affirmations sont des légendes, sans preuve sérieuse.",
fig:()=>{const p=[0,1,2,3,4].map((i)=>{const a=-Math.PI/ 2+(2*Math.PI*i)/ 5;return[150+50*Math.cos(a),64+50*Math.sin(a)];});
return svg(300,130,`<polygon points="${p.map((q)=>q.map(f1).join(",")).join(" ")}" class="f-shape"/><line x1="${f1(p[1][0])}" y1="${f1(p[1][1])}" x2="${f1(p[4][0])}" y2="${f1(p[4][1])}" class="f-accent" stroke-width="2.5"/>${T(150,126,"diagonale = φ · côté",'font-size="12"')}`,"pentagone régulier et une diagonale");},
ex:()=>{const c=pk([5,8,12,15,20]),v=r2(1.618*c,3);
return{q:`Un pentagone régulier a des côtés de ${c} cm. Quelle est la longueur d'une diagonale, en cm ? (Prends φ ≈ 1,618.)`,value:v,sol:`\\(1{,}618 \\cdot ${c} = ${dec(v,3)}\\) cm.`};}},
{t:"Événement",titre:"1582 : dix jours disparaissent du calendrier",lien:"Divisibilité",ids:["arith"],need:["arith"],
txt:"Le calendrier de Jules César comptait une année bissextile tous les 4 ans : une année moyenne de 365,25 jours, un peu plus longue que l'année des saisons (environ 365,2422 jours). Au fil des siècles, le décalage atteint une dizaine de jours. En 1582, le pape Grégoire XIII fait supprimer dix jours : le jeudi 4 octobre 1582 est suivi du vendredi 15 octobre. Nouvelle règle : une année est bissextile si elle est divisible par 4, sauf les années divisibles par 100 qui ne sont pas divisibles par 400. Ainsi 1900 n'était pas bissextile, mais 2000 l'était. Beaucoup de pays protestants n'adoptent ce calendrier qu'au XVIII<sup>e</sup> siècle.",
fig:()=>svg(300,110,`<rect x="40" y="22" width="90" height="60" rx="6" class="f-soft"/><rect x="170" y="22" width="90" height="60" rx="6" class="f-fill2"/>${T(85,50,"jeudi 4",'font-size="14"')}${T(85,70,"oct. 1582",'font-size="11"')}${T(215,50,"vendredi 15",'font-size="14"')}${T(215,70,"oct. 1582",'font-size="11"')}${T(150,56,"→",'font-size="18"')}${T(150,102,"dix jours sautés",'font-size="12"')}`,"le 4 octobre 1582 est suivi du 15 octobre"),
ex:()=>{const s=pk([1801,1851,1901,1951,2001,2051]),e=s+pk([49,99]),bis=(y)=>y%4===0&&(y%100!==0||y%400===0);
let n=0,m4=0;const sec=[];for(let y=s;y<=e;y++){if(y%4===0)m4++;if(bis(y))n++;else if(y%4===0)sec.push(y);}
return{q:`Combien d'années bissextiles y a-t-il de ${s} à ${e} (les deux comprises) ?`,value:n,
sol:`Multiples de 4 entre ${s} et ${e} : ${m4}.${sec.length?` Mais ${sec.join(", ")} est divisible par 100 sans l'être par 400 : pas bissextile.`:""} Il y en a donc ${n}.`};}},




{t:"Portrait",titre:"Sofia Kovalevskaïa, du doctorat à la chaire de Stockholm",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"Dans la Russie du XIX<sup>e</sup> siècle, les universités sont fermées aux femmes. Sofia Kovalevskaïa part étudier en Allemagne, où elle suit en privé les cours de Karl Weierstrass. En 1874, l'université de Göttingen lui décerne un doctorat : c'est l'une des premières femmes docteures en mathématiques. En 1888, elle remporte à Paris le prix Bordin de l'Académie des sciences pour un travail sur la rotation d'un solide ; le jury le juge si remarquable qu'il porte le prix de 3'000 à 5'000 francs. En 1889, elle devient professeure à l'université de Stockholm.",
fig:()=>svg(300,120,`<ellipse cx="150" cy="60" rx="70" ry="22" class="f-line" fill="none"/><line x1="150" y1="14" x2="150" y2="106" class="f-accent" stroke-width="2.5"/><circle cx="150" cy="60" r="6" class="f-dot"/>${T(150,116,"un solide qui tourne autour d'un point",'font-size="12"')}`,"toupie qui tourne"),
ex:()=>({q:"Le prix Bordin passe de 3'000 à 5'000 francs. De combien de pour cent a-t-il augmenté ? (Arrondis au dixième.)",value:66.7,sol:"Hausse : \\(5\\text{'}000 - 3\\text{'}000 = 2\\text{'}000\\) francs ; \\(\\frac{2\\text{'}000}{3\\text{'}000} \\approx 0{,}667\\), soit environ \\(66{,}7\\,\\%\\)."})},
{t:"Anecdote",titre:"6174, le nombre mystérieux de Kaprekar",lien:"Calcul",ids:["arith"],
txt:"En 1949, l'enseignant indien D. R. Kaprekar découvre un jeu étonnant. Prends un nombre de quatre chiffres qui ne sont pas tous égaux. Range ses chiffres du plus grand au plus petit, puis du plus petit au plus grand, et soustrais. Recommence avec le résultat (en gardant les zéros de tête : 0999). Au bout de sept étapes au plus, tu tombes toujours sur 6174, et tu y restes : 7641 − 1467 = 6174.",
fig:()=>svg(300,110,`${["3524","3087","8352","6174"].map((v,i)=>`<rect x="${12+i*72}" y="30" width="60" height="34" rx="8" class="${i===3?"f-fill2":"f-soft"}"/>${T(42+i*72,53,v,'font-size="14"')}`).join("")}${T(150,92,"3524 → 3087 → 8352 → 6174",'font-size="12"')}`,"étapes du jeu de Kaprekar"),
ex:()=>{let d;do{d=[ri(0,9),ri(0,9),ri(0,9),ri(0,9)];}while(new Set(d).size<3||d.every((x)=>x===0));
const hi=+d.slice().sort((a,b)=>b-a).join(""),lo=+d.slice().sort((a,b)=>a-b).join(""),n=d.join("");
const los=d.slice().sort((a,b)=>a-b).join("");
return{q:`Fais une étape du jeu de Kaprekar avec ${n} : plus grand nombre formé avec ses chiffres moins plus petit. Quel est le résultat ?`,value:hi-lo,
sol:`Chiffres rangés : ${String(hi).padStart(4,"0")} et ${los}. \\(${hi} - ${lo} = ${hi-lo}\\). Continue : tu arriveras à 6174.`};}},
{t:"Événement",titre:"1793 : la journée de dix heures",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Pendant la Révolution française, on veut tout mesurer en base dix : c'est la naissance du système métrique. Un décret de 1793 découpe aussi la journée en 10 heures de 100 minutes, chacune de 100 secondes. Des horlogers fabriquent des montres à double cadran. Mais personne ne veut changer ses habitudes, et l'heure décimale est suspendue dès 1795. Le mètre et le kilogramme, eux, sont restés.",
fig:()=>{const t=[...Array(10)].map((_,i)=>{const a=-Math.PI/ 2+(2*Math.PI*i)/ 10;return T(f1(150+38*Math.cos(a)),f1(64+38*Math.sin(a)+4),i===0?10:i,'font-size="11"');}).join("");
return svg(300,130,`<circle cx="150" cy="62" r="50" class="f-shape"/>${t}<line x1="150" y1="62" x2="150" y2="30" class="f-accent" stroke-width="2.5"/>${T(150,126,"un cadran de 10 heures",'font-size="12"')}`,"cadran d'horloge décimale");},
ex:()=>{const h=pk([6,9,15,18,21]),v=(h*10)/ 24;
return{q:`Il est ${h} h à une montre ordinaire. Quelle heure indique une montre décimale de 1793 (journée de 10 heures) ? Donne un nombre décimal d'heures.`,value:v,
sol:`${h} h, c'est \\(\\frac{${h}}{24}\\) de la journée : \\(\\frac{${h}}{24} \\cdot 10 = ${dec(v)}\\) heures décimales.`};}},
{t:"Événement",titre:"Le flocon de von Koch, un périmètre sans fin",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1904, le Suédois Helge von Koch décrit une courbe étrange. On part d'un triangle équilatéral. Sur chaque côté, on remplace le tiers du milieu par deux segments de même longueur, qui forment une pointe. Puis on recommence sur chaque nouveau segment, sans fin. Le flocon tient dans une feuille, mais son périmètre est multiplié par 4/3 à chaque étape : il devient aussi grand qu'on veut. En 1975, Benoît Mandelbrot invente le mot « fractale » pour ces figures qui se répètent à toutes les échelles.",
fig:()=>{const koch=(a,b,n)=>{if(!n)return[a];const[x1,y1]=a,[x2,y2]=b,dx=(x2-x1)/ 3,dy=(y2-y1)/ 3,p=[x1+dx,y1+dy],q=[x1+2*dx,y1+2*dy],c=[(x1+x2)/ 2+(dy*Math.sqrt(3))/ 2,(y1+y2)/ 2-(dx*Math.sqrt(3))/ 2];return[...koch(a,p,n-1),...koch(p,c,n-1),...koch(c,q,n-1),...koch(q,b,n-1)];};
const A=[100,40],B=[200,40],C=[150,40+50*Math.sqrt(3)],pts=[...koch(A,C,2),...koch(C,B,2),...koch(B,A,2)];
return svg(300,140,`<polygon points="${pts.map((q)=>q.map(f1).join(",")).join(" ")}" class="f-shape" transform="translate(0,-14)"/>`,"flocon de von Koch, deux étapes");},
ex:()=>{const[c,n]=pk([[27,1],[27,2],[27,3],[81,2],[81,3],[81,4]]),v=3*c*(4/ 3)**n,vr=Math.round(v);
return{q:`On part d'un triangle équilatéral de ${c} cm de côté. Quel est le périmètre du flocon de von Koch après ${n} étape${n>1?"s":""}, en cm ?`,value:vr,
sol:`Au départ : \\(3 \\cdot ${c} = ${3*c}\\) cm. Chaque étape multiplie le périmètre par \\(\\frac{4}{3}\\) : \\(${3*c} \\cdot \\left(\\frac{4}{3}\\right)^{${n}} = ${vr}\\) cm.`};}},
{t:"Événement",titre:"1977 : un code secret fondé sur les nombres premiers",lien:"Nombres premiers",ids:["arith"],need:["arith"],
txt:"En 1977, trois chercheurs du MIT, Ronald Rivest, Adi Shamir et Leonard Adleman, publient une méthode de chiffrement, appelée RSA d'après leurs initiales. Son idée : multiplier deux grands nombres premiers est facile, mais retrouver ces deux nombres à partir de leur produit est extrêmement long, même pour un ordinateur. Un Britannique, Clifford Cocks, avait eu la même idée en 1973 dans un service secret ; son travail n'a été rendu public qu'en 1997. Des méthodes de ce type protègent encore aujourd'hui une partie des échanges sur Internet.",
fig:()=>svg(300,110,`<rect x="20" y="34" width="70" height="36" rx="8" class="f-soft"/><rect x="210" y="34" width="70" height="36" rx="8" class="f-fill2"/>${T(55,57,"13 · 17",'font-size="14"')}${T(245,57,"221",'font-size="14"')}${T(150,46,"facile →",'font-size="12"')}${T(150,68,"← difficile",'font-size="12"')}${T(150,100,"multiplier ou défaire le produit",'font-size="12"')}`,"produit de deux nombres premiers"),
ex:()=>{const[p,q]=pk([[11,13],[13,17],[17,19],[19,23],[13,23],[11,29],[17,23]]);
return{q:`Le nombre ${p*q} est le produit de deux nombres premiers. Quel est le plus grand des deux ?`,value:q,
sol:`On essaie les nombres premiers dans l'ordre : 2, 3, 5, 7, 11… ${p*q} se divise par ${p} : \\(${p*q} = ${p} \\cdot ${q}\\). Avec des nombres de plusieurs centaines de chiffres, cette recherche prendrait des milliers d'années.`};}},
{t:"Anecdote",titre:"Quatre couleurs suffisent",lien:"Dénombrement",ids:[],
txt:"En 1852, Francis Guthrie, ancien élève de l'University College de Londres, colorie une carte des comtés d'Angleterre et remarque que quatre couleurs suffisent pour que deux régions voisines n'aient jamais la même couleur. Est-ce vrai pour toutes les cartes ? La question résiste plus d'un siècle. En 1976, Kenneth Appel et Wolfgang Haken la résolvent à l'université de l'Illinois, avec l'aide d'un ordinateur qui vérifie des centaines de cas : c'est l'une des premières grandes démonstrations faites en partie par une machine. En 2005, Georges Gonthier en donne une preuve entièrement vérifiée par ordinateur.",
fig:()=>svg(300,120,`<rect x="40" y="20" width="70" height="80" class="f-fill2"/><rect x="110" y="20" width="80" height="40" class="f-soft"/><rect x="110" y="60" width="80" height="40" class="f-shape"/><rect x="190" y="20" width="70" height="80" class="f-fill2" opacity=".55"/>`,"carte coloriée avec peu de couleurs"),
ex:()=>{const n=ri(3,5),k=pk([3,4]);
return{q:`${n} pays sont alignés : chacun touche seulement le précédent et le suivant. Avec ${k} couleurs, de combien de façons peut-on les colorier pour que deux voisins n'aient jamais la même couleur ?`,value:k*(k-1)**(n-1),

sol:`Premier pays : ${k} choix ; chacun des suivants : \\(${k-1}\\) choix (pas la couleur du voisin précédent). Total : \\(${k} \\cdot ${typeof state!=="undefined"&&state&&state.profile&&state.profile.system==="FR"&&state.profile.grade<=6?Array(n-1).fill(k-1).join(" \\cdot "):(k-1)+"^{"+(n-1)+"}"} = ${k*(k-1)**(n-1)}\\).`};}},




{t:"Événement",titre:"Leibniz compte avec des 0 et des 1",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1703, Gottfried Wilhelm Leibniz publie à Paris une « Explication de l'arithmétique binaire » : tous les nombres peuvent s'écrire avec deux chiffres seulement, 0 et 1, en utilisant les puissances de 2 au lieu des puissances de 10. Ainsi 13 = 8 + 4 + 1 s'écrit 1101. Leibniz s'émerveille d'y retrouver la structure des hexagrammes du <i>Yi Jing</i>, un vieux livre chinois que lui a fait connaître le missionnaire Joachim Bouvet. Deux siècles et demi plus tard, tous les ordinateurs calculent en binaire.",
fig:()=>svg(300,110,`${[8,4,2,1].map((p,i)=>`<rect x="${60+i*48}" y="26" width="40" height="40" rx="8" class="${[1,1,0,1][i]?"f-fill2":"f-soft"}"/>${T(80+i*48,52,[1,1,0,1][i],'font-size="16"')}${T(80+i*48,82,p,'font-size="11"')}`).join("")}${T(150,104,"1101 = 8 + 4 + 1 = 13",'font-size="12"')}`,"le nombre 13 écrit en binaire"),
ex:()=>{let n;do n=ri(18,60);while((n&(n-1))===0);const b=n.toString(2);
return{q:`Leibniz écrit un nombre en binaire : ${b}. Quel est ce nombre en écriture décimale ?`,value:n,
sol:`De droite à gauche, les chiffres valent 1, 2, 4, 8, 16, 32 : \\(${b.split("").map((c,i)=>(c==="1"?2**(b.length-1-i):0)).filter((v)=>v).join(" + ")} = ${n}\\).`};}},
{t:"Anecdote",titre:"Buffon trouve π en lançant des aiguilles",lien:"Probabilités",ids:["proba","disque"],need:["proba"],
txt:"Le naturaliste Georges-Louis Leclerc de Buffon, célèbre pour son <i>Histoire naturelle</i>, s'intéresse aussi au hasard. Dans son <i>Essai d'arithmétique morale</i> (1777), il étudie ce jeu : on lance une aiguille sur un parquet dont les lames ont exactement la largeur de la longueur de l'aiguille. Quelle est la probabilité que l'aiguille tombe à cheval sur une rainure ? Réponse : 2/π, environ 0,64. En comptant les lancers, on peut donc estimer π… avec beaucoup de patience.",
fig:()=>svg(300,120,`${[30,90,150,210,270].map((x)=>`<line x1="${x}" y1="10" x2="${x}" y2="110" class="f-line"/>`).join("")}<line x1="70" y1="30" x2="118" y2="62" class="f-accent" stroke-width="3"/><line x1="160" y1="80" x2="205" y2="100" class="f-blue" stroke-width="3"/><line x1="230" y1="20" x2="250" y2="70" class="f-blue" stroke-width="3"/>`,"aiguilles lancées sur un parquet"),
ex:()=>{const[n,c]=pk([[100,64],[200,125],[500,320],[1000,625],[250,160],[50,32]]);
return{q:`On lance ${n} aiguilles ; ${c} tombent à cheval sur une rainure. Sachant que la proportion attendue est \\(\\frac{2}{\\pi}\\), quelle estimation de π obtient-on ? (\\(\\pi \\approx \\frac{2 \\cdot \\text{lancers}}{\\text{succès}}\\))`,value:(2*n)/ c,
sol:`\\(\\frac{${c}}{${n}} \\approx \\frac{2}{\\pi}\\), donc \\(\\pi \\approx \\frac{2 \\cdot ${n}}{${c}} = ${dec((2*n)/ c,3)}\\). Pour avoir quelques décimales justes, il faudrait des millions de lancers.`};}},
{t:"Portrait",titre:"Simon Stevin et les nombres à virgule",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"En 1585, l'ingénieur flamand Simon Stevin publie <i>De Thiende</i> (« Le dixième »), un petit livre qui explique aux marchands, aux arpenteurs et aux monnayeurs comment calculer avec des dixièmes, des centièmes, des millièmes, aussi facilement qu'avec des entiers. Il réclame même des mesures et des monnaies découpées en dixièmes, deux siècles avant le système métrique. Sa notation est encombrante : il écrit 3,14 sous la forme 3⓪1①4②, avec le rang de chaque chiffre dans un cercle. La virgule (ou le point) s'impose au XVII<sup>e</sup> siècle.",
fig:()=>svg(300,100,`${T(150,50,"3 ⓪  1 ①  4 ②",'font-size="24"')}${T(150,84,"= 3 unités, 1 dixième, 4 centièmes = 3,14",'font-size="12"')}`,"notation décimale de Stevin"),
ex:()=>{const u=ri(12,95),a=ri(1,9),b=ri(1,9),c=ri(1,9),v=r2(u+a/ 10+b/ 100+c/ 1000,3);
return{q:`Stevin écrit ${u}⓪${a}①${b}②${c}③. Quel est ce nombre, écrit avec une virgule ?`,value:v,sol:`${u} unités, ${a} dixième${a>1?"s":""}, ${b} centième${b>1?"s":""}, ${c} millième${c>1?"s":""} : \\(${dec(v,3)}\\).`};}},
{t:"Événement",titre:"Rømer mesure la vitesse de la lumière",lien:"Vitesse",ids:["vitesse","sci"],need:["vitesse"],
txt:"En 1676, à l'Observatoire de Paris, l'astronome danois Ole Rømer remarque que les éclipses de Io, une lune de Jupiter, arrivent en retard quand la Terre s'éloigne de Jupiter, et en avance quand elle s'en rapproche. Il en conclut que la lumière ne va pas infiniment vite : il lui faut du temps pour traverser l'orbite terrestre. À partir de ses mesures, Christiaan Huygens estime sa vitesse à environ 220'000 km/s. On sait aujourd'hui qu'elle vaut presque exactement 300'000 km/s.",
fig:()=>svg(300,120,`<circle cx="60" cy="60" r="14" class="f-fill2"/><ellipse cx="60" cy="60" rx="44" ry="44" class="f-line" fill="none" stroke-dasharray="3 3"/><circle cx="104" cy="60" r="5" class="f-dot"/><circle cx="250" cy="60" r="16" class="f-shape"/><circle cx="222" cy="44" r="4" class="f-dot"/>${T(60,112,"Soleil, Terre",'font-size="11"')}${T(250,104,"Jupiter, Io",'font-size="11"')}`,"la Terre, Jupiter et sa lune Io"),
ex:()=>{const[lab,d,v]=pk([["de la Lune à la Terre (384'000 km)",384000,1.28],["du Soleil à la Terre (150 millions de km)",150e6,500],["de Mars à la Terre, au plus près (54,6 millions de km)",54.6e6,182],["de Jupiter à la Terre, au plus près (588 millions de km)",588e6,1960]]);
return{q:`La lumière va à 300'000 km/s. Combien de secondes lui faut-il pour aller ${lab} ?`,value:v,
sol:`Durée = distance ÷ vitesse : \\(${tm(d)} \\div 300\\text{'}000 = ${dec(v)}\\) s.`};}},
{t:"Anecdote",titre:"Les nombres parfaits",lien:"Diviseurs",ids:["arith"],need:["arith"],
txt:"Les Grecs appelaient « parfait » un nombre égal à la somme de ses diviseurs autres que lui-même : 6 = 1 + 2 + 3, 28 = 1 + 2 + 4 + 7 + 14. Ils en connaissaient quatre : 6, 28, 496 et 8128. Euclide donne une recette dans les <i>Éléments</i> (livre IX) : si 2<sup>p</sup> − 1 est premier, alors 2<sup>p−1</sup> · (2<sup>p</sup> − 1) est parfait. Aujourd'hui, on en connaît une cinquantaine, tous pairs. Existe-t-il un nombre parfait impair ? Personne ne le sait encore.",
fig:()=>svg(300,110,`${[1,2,4,7,14].map((v,i)=>`<rect x="${20+i*46}" y="30" width="38" height="34" rx="8" class="f-soft"/>${T(39+i*46,53,v,'font-size="14"')}`).join("")}<rect x="250" y="30" width="38" height="34" rx="8" class="f-fill2"/>${T(269,53,"28",'font-size="14"')}${T(150,96,"1 + 2 + 4 + 7 + 14 = 28",'font-size="12"')}`,"diviseurs de 28"),
ex:()=>{const n=pk([12,18,20,24,30,36,40,45,50]);const ds=[];for(let k=1;k<n;k++)if(n%k===0)ds.push(k);const s=ds.reduce((a,b)=>a+b,0);
return{q:`Additionne tous les diviseurs de ${n} autres que ${n} lui-même. Quelle somme obtiens-tu ?`,value:s,
sol:`Diviseurs : ${ds.join(", ")}. Somme : ${s}, ${s>n?"plus grand que "+n+" : le nombre est dit « abondant »":s<n?"plus petit que "+n+" : le nombre est dit « déficient »":"égal : il est parfait"}.`};}},
{t:"Événement",titre:"Huygens écrit le premier livre sur le hasard",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"En 1657, trois ans après la correspondance de Pascal et Fermat, le Hollandais Christiaan Huygens publie <i>De ratiociniis in ludo aleae</i> (« Sur les raisonnements dans les jeux de dés ») : c'est le premier livre imprimé consacré au calcul des probabilités. Il y introduit l'idée de ce qu'un joueur peut « espérer » gagner en moyenne, ce que nous appelons l'espérance. Le même Huygens a découvert l'anneau de Saturne et inventé l'horloge à pendule.",
fig:()=>svg(300,110,`${[1,2,3,4,5,6].map((v,i)=>`<rect x="${24+i*44}" y="30" width="36" height="36" rx="7" class="f-soft"/>${T(42+i*44,54,v,'font-size="15"')}`).join("")}${T(150,96,"moyenne d'un dé : (1 + … + 6) ÷ 6 = 3,5",'font-size="12"')}`,"les six faces d'un dé"),
ex:()=>{const k=pk([2,3,4,5,6]);
return{q:`Un jeu : tu lances un dé équilibré et tu gagnes ${k} points par point affiché. Sur un très grand nombre de parties, combien gagnes-tu en moyenne par partie ?`,value:3.5*k,
sol:`Moyenne d'un dé : \\(\\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5\\). Gain moyen : \\(3{,}5 \\cdot ${k} = ${dec(3.5*k,1)}\\) points.`};}},
{t:"Portrait",titre:"Jost Bürgi, l'horloger suisse des logarithmes",lien:"Puissances",ids:["puiss","log"],need:["puiss"],
txt:"Né en 1552 à Lichtensteig, dans le Toggenburg, Jost Bürgi devient l'un des meilleurs horlogers et fabricants d'instruments de son temps, à la cour de Kassel puis auprès de l'empereur Rodolphe II à Prague, où il travaille avec Kepler. Pour aider les astronomes, il invente, en même temps que Napier et sans le connaître, une table qui remplace les multiplications par des additions. Il la publie tard, en 1620, à Prague. Son idée : en mettant côte à côte une suite qui progresse en ajoutant et une suite qui progresse en multipliant, on lit les produits.",
fig:()=>svg(300,110,`${[0,1,2,3,4,5].map((e,i)=>T(40+i*44,40,e,'font-size="14"')+T(40+i*44,76,2**e,'font-size="14"')).join("")}${T(16,40,"+",'font-size="12"')}${T(16,76,"×",'font-size="12"')}${T(150,102,"ajouter en haut = multiplier en bas",'font-size="12"')}`,"table de progressions de Bürgi"),
ex:()=>{const a=ri(3,7),b=ri(4,9);
return{q:`Avec une table des puissances de 2, comme celle de Bürgi : \\(2^{${a}} \\cdot 2^{${b}} = 2^{?}\\). Que vaut ce produit ?`,value:2**(a+b),
sol:`On additionne les exposants : \\(2^{${a}} \\cdot 2^{${b}} = 2^{${a+b}} = ${tm(2**(a+b))}\\). Une multiplication devient une addition.`};}},



{t:"Événement",titre:"2019 : le kilogramme n'est plus un objet",lien:"Notation scientifique",ids:["sci","puiss"],need:["sci"],
txt:"Depuis 1889, le kilogramme était la masse d'un petit cylindre de platine et d'iridium, le « grand K », gardé sous trois cloches près de Paris, à Sèvres. Problème : en un siècle, sa masse s'est écartée d'environ 50 microgrammes de celle de ses copies, sans qu'on sache lequel avait bougé. Le 20 mai 2019, le kilogramme est redéfini à partir d'une constante de la physique, la constante de Planck, qui ne s'use pas. Le grand K est devenu une pièce de musée.",
fig:()=>svg(300,120,`<path d="M110 100 L110 50 Q150 10 190 50 L190 100 Z" class="f-soft"/><rect x="132" y="66" width="36" height="34" rx="4" class="f-fill2"/>${T(150,88,"1 kg",'font-size="12"')}<line x1="96" y1="100" x2="204" y2="100" class="f-line"/>`,"le prototype du kilogramme sous sa cloche"),
ex:()=>{const[lab,n]=pk([["50 microgrammes (0,000 05 g)",-5],["20 milligrammes (0,02 g)",-2],["300 microgrammes (0,000 3 g)",-4],["7 milligrammes (0,007 g)",-3],["4 microgrammes (0,000 004 g)",-6]]);
const a=lab.match(/^\d+/)[0],m=+a/ 10**(a.length-1);
return{q:`Écris ${lab} en notation scientifique, en grammes : \\(a \\cdot 10^{n}\\) g. Que vaut l'exposant \\(n\\) ?`,value:n,
sol:`\\(${lab.match(/\(([^)]*) g\)/)[1].replace(/ /g,"\\,").replace(",","{,}")}\\ \\text{g} = ${m} \\cdot 10^{${n}}\\) g, donc \\(n = ${n}\\).`};}},
{t:"Anecdote",titre:"Fermat se trompe, Euler trouve 641",lien:"Puissances",ids:["puiss","arith"],need:["puiss"],
txt:"En 1640, Pierre de Fermat écrit à un ami que tous les nombres de la forme 2<sup>2<sup>n</sup></sup> + 1 sont premiers : 3, 5, 17, 257, 65'537… Il avoue ne pas savoir le démontrer. En 1732, le jeune Leonhard Euler montre que le suivant, 2<sup>32</sup> + 1 = 4'294'967'297, se divise par 641. Depuis, on n'a trouvé aucun autre nombre premier de cette forme. Même les plus grands mathématiciens peuvent se tromper : c'est pour cela qu'on démontre.",
fig:()=>svg(300,110,`${["3","5","17","257","65 537"].map((v,i)=>`<rect x="${12+i*56}" y="26" width="50" height="32" rx="8" class="f-fill2"/>${T(37+i*56,47,v,'font-size="12"')}`).join("")}${T(150,90,"puis 4 294 967 297 = 641 · ?",'font-size="12"')}`,"nombres de Fermat"),


ex:()=>{if(R.rand()<0.4)return{q:"Vérifie la découverte d'Euler : calcule \\(4\\text{'}294\\text{'}967\\text{'}297 \\div 641\\).",value:6700417,calc:true,sol:"\\(4\\text{'}294\\text{'}967\\text{'}297 \\div 641 = 6\\text{'}700\\text{'}417\\) : la division tombe juste, donc \\(2^{32} + 1\\) n'est pas premier."};
const n=pk([2,3,4]),v=2**(2**n)+1;
return{q:`Le nombre de Fermat \\(${tm(v)}\\) s'écrit \\(2^{2^{n}} + 1\\). Que vaut \\(n\\) ?`,value:n,sol:`\\(2^{${n}} = ${2**n}\\), puis \\(2^{${2**n}} = ${tm(2**(2**n))}\\), et \\(${tm(2**(2**n))} + 1 = ${tm(v)}\\). Celui-ci est premier ; c'est le suivant, \\(2^{32} + 1\\), qui ne l'est pas.`};}},
{t:"Anecdote",titre:"Un futur président démontre Pythagore",lien:"Théorème de Pythagore",ids:["pyth"],need:["pyth"],
txt:"En 1876, James Garfield, alors député au Congrès des États-Unis, trouve, pour se distraire, une nouvelle démonstration du théorème de Pythagore. Il dessine un trapèze formé de deux triangles rectangles identiques et d'un triangle rectangle isocèle, puis calcule son aire de deux façons ; en comparant, il trouve a² + b² = c². Sa démonstration paraît dans le <i>New-England Journal of Education</i>. Cinq ans plus tard, il devient président des États-Unis.",
fig:()=>svg(300,130,`<polygon points="80,70 80,110 170,110" class="f-fill2"/><polygon points="170,110 210,110 210,20" class="f-fill2"/><polygon points="80,70 170,110 210,20" class="f-soft"/><polygon points="80,110 210,110 210,20 80,70" class="f-line" fill="none"/>${T(70,94,"a",'font-size="12"')}${T(125,124,"b",'font-size="12"')}${T(190,124,"a",'font-size="12"')}${T(222,70,"b",'font-size="12"')}${T(118,82,"c",'font-size="12"')}${T(184,58,"c",'font-size="12"')}`,"trapèze de Garfield"),
ex:()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25]]);
return{q:`Dans le trapèze de Garfield, les côtés de l'angle droit mesurent ${a} cm et ${b} cm. Quelle est la longueur de l'hypoténuse \\(c\\), en cm ?`,value:c,
sol:`\\(c^2 = ${a}^2 + ${b}^2 = ${a*a} + ${b*b} = ${c*c}\\), donc \\(c = ${c}\\) cm.`};}},
{t:"Portrait",titre:"Jakob Steiner, du pâturage à l'université de Berlin",lien:"Géométrie",ids:["polyreg","angles"],need:["angles"],
txt:"Né en 1796 à Utzenstorf, dans le canton de Berne, Jakob Steiner garde les bêtes de la ferme familiale et n'apprend à écrire qu'à 14 ans. À 18 ans, il part étudier dans l'école de Pestalozzi à Yverdon, où il découvre la géométrie. Il devient l'un des plus grands géomètres de son siècle, professeur à l'université de Berlin. En 1826, il publie une étude sur le nombre de régions qu'on obtient en découpant un plan par des droites.",
fig:()=>svg(300,120,`<rect x="40" y="10" width="220" height="100" class="f-soft"/><line x1="40" y1="30" x2="260" y2="95" class="f-line"/><line x1="40" y1="100" x2="260" y2="20" class="f-line"/><line x1="120" y1="10" x2="190" y2="110" class="f-line"/>${T(150,118,"3 droites : 7 régions au plus",'font-size="11"')}`,"plan découpé par trois droites"),
ex:()=>{const n=ri(4,8),v=(n*(n+1))/ 2+1;
return{q:`On trace ${n} droites dans un plan, deux jamais parallèles et trois jamais concourantes. En combien de régions le plan est-il découpé ?`,value:v,
sol:`Chaque nouvelle droite coupe toutes les précédentes et ajoute autant de régions que son numéro : \\(1 + 1 + 2 + \\ldots + ${n} = 1 + \\frac{${n} \\cdot ${n+1}}{2} = ${v}\\).`};}},
{t:"Événement",titre:"π à 100'000 milliards de décimales",lien:"Notation scientifique",ids:["sci","disque"],need:["sci"],
txt:"Archimède encadrait π avec deux décimales. En 2022, l'informaticienne japonaise Emma Haruka Iwao et Google annoncent le calcul de 100'000 milliards de décimales, soit 10<sup>14</sup>, après 157 jours de calcul ; le record a été battu depuis. Personne n'en a besoin : pour calculer le tour de l'Univers observable à la taille d'un atome près, une quarantaine de décimales suffiraient. Ces calculs servent surtout à tester les ordinateurs.",
fig:()=>svg(300,100,`${T(150,46,"3,14159 26535 89793 23846 …",'font-size="16"')}${T(150,80,"10¹⁴ décimales",'font-size="13"')}`,"début des décimales de π"),
ex:()=>{const[r,lab]=pk([[1,"une décimale par seconde"],[2,"deux décimales par seconde"],[5,"cinq décimales par seconde"]]),v=r2(1e14/ r/(3600*24*365)/ 1e6,1);
return{q:`Tu lis les \\(10^{14}\\) décimales de π à raison de ${lab}, sans jamais t'arrêter. Combien de millions d'années te faut-il ? (Arrondis au dixième ; 1 an ≈ 365 jours.)`,value:v,
sol:`Secondes : \\(10^{14} \\div ${r} = ${r===1?"10^{14}":dec(1e14/ r/ 1e13,1)+" \\cdot 10^{13}"}\\). En une année : \\(365 \\cdot 24 \\cdot 3\\text{'}600 = 31\\text{'}536\\text{'}000\\) s. Donc environ ${dec(v,1)} millions d'années.`};}},
{t:"Anecdote",titre:"La règle à calcul, l'ordinateur de poche d'avant",lien:"Logarithmes",ids:["log"],need:["log"],
txt:"Vers 1622, le pasteur anglais William Oughtred fait glisser deux règles graduées selon les logarithmes : ajouter deux longueurs revient à multiplier deux nombres. La règle à calcul est née. Pendant plus de trois siècles, ingénieurs, architectes et physiciens l'ont gardée dans leur poche ; les astronautes des missions Apollo en emportaient une. Elle disparaît dans les années 1970, remplacée par la calculatrice électronique.",
fig:()=>svg(300,110,`<rect x="20" y="30" width="260" height="22" class="f-soft"/><rect x="70" y="52" width="210" height="22" class="f-fill2"/>${[1,2,3,4,5,6,8].map((v)=>`<line x1="${f1(20+200*Math.log10(v))}" y1="44" x2="${f1(20+200*Math.log10(v))}" y2="52" class="f-line"/>${T(f1(20+200*Math.log10(v)),42,v,'font-size="10"')}`).join("")}${T(150,100,"log a + log b = log (a · b)",'font-size="12"')}`,"deux règles graduées en logarithmes"),
ex:()=>{const[a,b]=pk([[2,3],[4,5],[2,7],[3,6],[5,8],[4,9]]);
return{q:`Sur une règle à calcul, on place bout à bout les longueurs \\(\\log ${a}\\) et \\(\\log ${b}\\). On lit le nombre dont le logarithme est \\(\\log ${a} + \\log ${b}\\). Lequel ?`,value:a*b,
sol:`\\(\\log ${a} + \\log ${b} = \\log(${a} \\cdot ${b}) = \\log ${a*b}\\) : on lit ${a*b}.`};}},


{t:"Portrait",titre:"Ramanujan écrit à Hardy",lien:"Fractions et racines",ids:["fracadd","rac","puiss"],need:["fracadd"],
txt:"Srinivasa Ramanujan, né en 1887 dans le sud de l'Inde, apprend presque seul les mathématiques dans un vieux recueil de formules sans démonstrations. Employé de bureau au port de Madras, il envoie en janvier 1913 une lettre au mathématicien G. H. Hardy, à Cambridge, avec une centaine de résultats. Certains sont connus, d'autres faux, mais beaucoup sont nouveaux et stupéfiants : « ils doivent être vrais, écrira Hardy, car personne n'aurait eu l'imagination de les inventer ». Ramanujan arrive à Cambridge en 1914 et entre à la Royal Society en 1918. Il meurt en 1920, à 32 ans. En 1914, il publie des formules pour π si efficaces qu'elles servent encore à le calculer par ordinateur ; il donne aussi cette approximation : π ≈ ⁴√(9² + 19²/22), juste à 8 décimales.",
fig:()=>svg(300,110,`<rect x="40" y="16" width="220" height="70" rx="6" class="f-soft"/>${T(150,46,"π ≈ ⁴√(9² + 19²/22)",'font-size="16"')}${T(150,72,"= 3,14159265…",'font-size="13"')}${T(150,104,"Madras → Cambridge, 1913",'font-size="12"')}`,"approximation de π par Ramanujan"),
ex:()=>({q:"Dans l'approximation de Ramanujan, \\(\\pi \\approx \\sqrt[4]{9^2 + \\frac{19^2}{22}}\\), écris \\(9^2 + \\frac{19^2}{22}\\) comme une seule fraction de dénominateur 22. Quel est son numérateur ?",value:2143,
sol:"\\(9^2 = 81 = \\frac{1\\text{'}782}{22}\\) et \\(19^2 = 361\\), donc \\(9^2 + \\frac{19^2}{22} = \\frac{1\\text{'}782 + 361}{22} = \\frac{2\\text{'}143}{22}\\). Avec une calculatrice : \\(\\sqrt[4]{\\frac{2\\text{'}143}{22}} \\approx 3{,}14159265\\), et \\(\\pi = 3{,}14159265\\ldots\\)"})},




{t:"Anecdote",titre:"L'hôtel infini de Hilbert",lien:"L'infini",ids:[],
txt:"Dans une conférence de 1924, David Hilbert imagine un hôtel qui a une infinité de chambres numérotées 1, 2, 3… toutes occupées. Un nouveau client arrive : pas de problème, chacun passe dans la chambre suivante (de n à n + 1), et la chambre 1 se libère. Un car avec une infinité de nouveaux clients arrive : chacun passe de la chambre n à la chambre 2n, et toutes les chambres impaires se libèrent ! L'infini ne se comporte pas comme un très grand nombre.",
fig:()=>svg(300,110,`${[1,2,3,4,5,6].map((n,i)=>`<rect x="${14+i*46}" y="26" width="40" height="44" rx="6" class="${n%2?"f-soft":"f-fill2"}"/>${T(34+i*46,53,n,'font-size="14"')}`).join("")}${T(290,53,"…",'font-size="16"')}${T(150,96,"n → 2n : les chambres impaires se libèrent",'font-size="12"')}`,"chambres de l'hôtel de Hilbert"),
ex:()=>{const j=ri(5,40);
return{q:`Les anciens clients sont passés de la chambre n à la chambre 2n. Les nouveaux arrivants occupent les chambres impaires dans l'ordre : le 1er prend la chambre 1, le 2e la chambre 3… Quelle chambre prend le ${j}e nouveau client ?`,value:2*j-1,
sol:`Les chambres impaires sont 1, 3, 5… : la ${j}e est \\(2 \\cdot ${j} - 1 = ${2*j-1}\\).`};}},
{t:"Événement",titre:"Le Rubik's Cube et le « nombre de Dieu »",lien:"Notation scientifique",ids:["sci","puiss"],need:["sci"],
txt:"En 1974, à Budapest, le professeur d'architecture Ernő Rubik invente un cube dont les faces tournent. Il a 43'252'003'274'489'856'000 positions possibles, environ 4,3 · 10<sup>19</sup>. Combien de mouvements faut-il au plus pour le résoudre depuis n'importe quelle position ? En 2010, une équipe de quatre chercheurs démontre que la réponse est 20 : c'est le « nombre de Dieu ». Il a fallu l'équivalent de 35 années de calcul d'un ordinateur, prêtées par Google.",
fig:()=>svg(300,120,`${[0,1,2].map((i)=>[0,1,2].map((j)=>`<rect x="${105+j*30}" y="${15+i*30}" width="28" height="28" rx="4" class="${(i+j)%2?"f-fill2":"f-soft"}"/>`).join("")).join("")}${T(150,116,"≈ 4,3 · 10¹⁹ positions, 20 coups suffisent",'font-size="12"')}`,"face d'un Rubik's Cube"),
ex:()=>{const s=pk([1,10,1000]),v=r2(4.3e19/ s/(3600*24*365)/ 1e9,1);
return{q:`Il y a environ \\(4{,}3 \\cdot 10^{19}\\) positions. Un robot en essaie ${s===1?"une":tm(s)} par seconde, sans s'arrêter. Combien de milliards d'années lui faut-il pour toutes les essayer ? (Arrondis au dixième ; 1 an ≈ 365 jours.)`,value:v,
sol:`Secondes : \\(4{,}3 \\cdot 10^{19} \\div ${s===1?"1":tm(s)}\\). Une année compte \\(31\\text{'}536\\text{'}000\\) s, donc environ ${dec(v,1)} milliards d'années${s===1?", plus que l'âge de l'Univers (13,8 milliards d'années)":""}.`};}},
{t:"Portrait",titre:"Liu Hui et le polygone à 3072 côtés",lien:"Cercle et disque",ids:["disque","polyreg"],need:["disque"],
txt:"En 263, le mathématicien chinois Liu Hui commente le grand livre des <i>Neuf Chapitres</i>. Pour approcher le tour d'un cercle, il y inscrit un hexagone régulier, puis double sans cesse le nombre de côtés : 12, 24, 48… Plus il y a de côtés, plus le polygone colle au cercle. Avec 3072 côtés, il obtient π ≈ 3,1416. Archimède avait eu une idée semblable cinq siècles plus tôt, mais Liu Hui ne connaissait sans doute pas ses travaux.",
fig:()=>{const hx=[...Array(6)].map((_,i)=>{const a=(Math.PI/ 3)*i;return f1(150+50*Math.cos(a))+","+f1(60+50*Math.sin(a));}).join(" "),dz=[...Array(12)].map((_,i)=>{const a=(Math.PI/ 6)*i;return f1(150+50*Math.cos(a))+","+f1(60+50*Math.sin(a));}).join(" ");
return svg(300,125,`<circle cx="150" cy="60" r="50" class="f-line" fill="none"/><polygon points="${hx}" class="f-soft"/><polygon points="${dz}" class="f-blue" fill="none"/>${T(150,122,"6 côtés, puis 12 : le polygone colle au cercle",'font-size="11"')}`,"hexagone et dodécagone inscrits dans un cercle");},
ex:()=>{const r=pk([3,5,7,8,12,15]);
return{q:`Un hexagone régulier est inscrit dans un cercle de rayon ${r} cm : ses côtés mesurent exactement le rayon. Quel est son périmètre, en cm ?`,value:6*r,
sol:`\\(6 \\cdot ${r} = ${6*r}\\) cm, un peu moins que le tour du cercle, \\(2\\pi \\cdot ${r} \\approx ${dec(2*Math.PI*r,1)}\\) cm. C'est le point de départ de Liu Hui : avec l'hexagone, π ≈ 3.`};}},
{t:"Événement",titre:"Ariane 5 et le nombre trop grand",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Le 4 juin 1996, la première fusée Ariane 5 décolle de Kourou, en Guyane. Environ 37 secondes plus tard, elle se met à dévier et se détruit. La cause : un programme repris d'Ariane 4 convertissait une vitesse en un nombre entier codé sur 16 bits. Ariane 5 allait plus vite qu'Ariane 4 : le nombre était devenu trop grand pour tenir dans 16 bits, et le programme a planté. Un simple dépassement de capacité a coûté une fusée et quatre satellites.",
fig:()=>svg(300,110,`${[...Array(16)].map((_,i)=>`<rect x="${22+i*16}" y="30" width="14" height="24" rx="2" class="${i?"f-fill2":"f-soft"}"/>`).join("")}${T(150,80,"16 bits : de −32 768 à 32 767",'font-size="12"')}`,"seize cases de mémoire"),
ex:()=>{const n=pk([8,12,16]);
return{q:`Un entier signé codé sur ${n} bits va de \\(-2^{${n-1}}\\) à \\(2^{${n-1}} - 1\\). Quel est le plus grand entier qu'on peut y ranger ?`,value:2**(n-1)-1,
sol:`\\(2^{${n-1}} = ${tm(2**(n-1))}\\), donc le plus grand est \\(${tm(2**(n-1))} - 1 = ${tm(2**(n-1)-1)}\\). Une valeur plus grande ne « rentre » pas : c'est ce qui est arrivé à Ariane 5.`};}},
{t:"Portrait",titre:"Grace Hopper et la nanoseconde",lien:"Notation scientifique",ids:["sci","vitesse"],need:["sci"],
txt:"Grace Hopper, mathématicienne et officière de la marine américaine, a programmé l'un des premiers ordinateurs, le Mark I de Harvard, en 1944, puis inventé des langages qui se rapprochent de l'anglais, ancêtres du COBOL. Dans ses conférences, elle distribuait des bouts de fil d'environ 30 cm : la distance que parcourt la lumière en une nanoseconde (un milliardième de seconde). C'était pour expliquer pourquoi les signaux mettent du temps à traverser un ordinateur, et pourquoi il faut faire des machines petites.",
fig:()=>svg(300,100,`<line x1="60" y1="48" x2="240" y2="48" class="f-accent" stroke-width="4"/>${T(150,32,"≈ 30 cm",'font-size="13"')}${T(150,80,"la lumière en 1 nanoseconde = 10⁻⁹ s",'font-size="12"')}`,"fil de 30 centimètres"),
ex:()=>{const n=pk([2,5,10,20,50]);
return{q:`La lumière va à \\(3 \\cdot 10^{8}\\) m/s. Quelle distance parcourt-elle en ${n} nanosecondes (\\(${n} \\cdot 10^{-9}\\) s), en cm ?`,value:30*n,
sol:`\\(3 \\cdot 10^{8} \\cdot ${n} \\cdot 10^{-9} = ${dec(0.3*n,1)}\\) m, soit ${30*n} cm : 30 cm par nanoseconde.`};}},
{t:"Événement",titre:"Le GPS a besoin d'Einstein",lien:"Vitesse",ids:["vitesse","sci"],need:["vitesse"],
txt:"Les satellites GPS tournent à environ 20'000 km d'altitude avec des horloges atomiques très précises. Selon la relativité d'Einstein, ces horloges ne battent pas au même rythme que celles du sol : elles avancent d'environ 38 microsecondes par jour. Cela paraît minuscule, mais ton téléphone calcule ta position à partir du temps de trajet des signaux, qui voyagent à la vitesse de la lumière. Sans correction, l'erreur grandirait d'une dizaine de kilomètres chaque jour. Les horloges des satellites sont donc réglées pour en tenir compte.",
fig:()=>svg(300,120,`<circle cx="150" cy="96" r="40" class="f-fill2"/><circle cx="70" cy="26" r="8" class="f-dot"/><circle cx="230" cy="26" r="8" class="f-dot"/><line x1="70" y1="26" x2="150" y2="60" class="f-line" stroke-dasharray="4 3"/><line x1="230" y1="26" x2="150" y2="60" class="f-line" stroke-dasharray="4 3"/>${T(150,14,"+38 µs par jour",'font-size="12"')}`,"satellites et Terre"),
ex:()=>{const d=pk([2,3,5,7,10]);
return{q:`Un décalage de 38 microsecondes (\\(38 \\cdot 10^{-6}\\) s) chaque jour, multiplié par la vitesse de la lumière (\\(300\\text{'}000\\) km/s), donne l'erreur de position. Quelle erreur, en km, après ${d} jours sans correction ?`,value:r2(11.4*d,1),
sol:`Par jour : \\(38 \\cdot 10^{-6} \\cdot 300\\text{'}000 = 11{,}4\\) km. Après ${d} jours : \\(11{,}4 \\cdot ${d} = ${dec(r2(11.4*d,1),1)}\\) km.`};}},


{t:"Anecdote",titre:"Les nombres figurés des pythagoriciens",lien:"Suites",ids:["prio"],
txt:"Les pythagoriciens, dans la Grèce antique, rangeaient des cailloux pour former des figures. Avec 1, 3, 6, 10 cailloux, on forme des triangles : ce sont les nombres triangulaires. Avec 1, 4, 9, 16, on forme des carrés : c'est l'origine du mot « carré » pour n². Ils remarquent que deux triangles consécutifs, collés ensemble, forment un carré : 6 + 10 = 16. Le n-ième nombre triangulaire vaut n · (n + 1) / 2.",
fig:()=>svg(300,110,`${[[0,0],[-1,1],[1,1],[-2,2],[0,2],[2,2],[-3,3],[-1,3],[1,3],[3,3]].map(([x,y])=>`<circle cx="${80+x*11}" cy="${20+y*20}" r="7" class="f-dot"/>`).join("")}${[0,1,2,3].map((i)=>[0,1,2,3].map((j)=>`<circle cx="${190+j*20}" cy="${20+i*20}" r="7" class="f-fill2"/>`).join("")).join("")}${T(80,104,"10 : triangle",'font-size="11"')}${T(220,104,"16 : carré",'font-size="11"')}`,"nombres triangulaire et carré en cailloux"),
ex:()=>{const n=ri(7,20);
return{q:`Combien de cailloux faut-il pour former le ${n}e nombre triangulaire (un triangle de ${n} rangées : 1, 2, 3, … , ${n} cailloux) ?`,value:(n*(n+1))/ 2,
sol:`\\(1 + 2 + \\ldots + ${n} = \\frac{${n} \\cdot ${n+1}}{2} = ${(n*(n+1))/ 2}\\) : deux triangles identiques, tête-bêche, forment un rectangle de ${n} sur ${n+1}.`};}},
{t:"Anecdote",titre:"Les lunules d'Hippocrate",lien:"Théorème de Pythagore",ids:["pyth","disque"],need:["pyth"],
txt:"Vers 440 av. J.-C., Hippocrate de Chios (à ne pas confondre avec le médecin) découvre une chose surprenante : on peut calculer exactement l'aire de certaines figures limitées par des arcs de cercle, les « lunules », en forme de croissant de lune. Sur un triangle rectangle, dessine un demi-cercle sur chaque côté de l'angle droit, et le demi-cercle de l'hypoténuse qui passe par le sommet de l'angle droit. Les deux croissants qui dépassent ont ensemble exactement la même aire que le triangle ! Le secret : le théorème de Pythagore appliqué aux demi-cercles.",
fig:()=>svg(300,130,`<path d="M90 100 A60 60 0 0 1 210 100" class="f-line" fill="none"/><polygon points="90,100 150,40 210,100" class="f-soft"/><path d="M90 100 A42.4 42.4 0 0 1 150 40 A60 60 0 0 0 90 100" class="f-fill2"/><path d="M150 40 A42.4 42.4 0 0 1 210 100 A60 60 0 0 0 150 40" class="f-fill2"/>${T(150,122,"les deux croissants = le triangle",'font-size="12"')}`,"lunules d'Hippocrate sur un triangle rectangle isocèle"),
ex:()=>{const a=pk([4,6,8,10,12]);
return{q:`Le triangle rectangle isocèle d'Hippocrate a des côtés de l'angle droit de ${a} cm. Quelle est l'aire totale des deux lunules, en cm² ?`,value:(a*a)/ 2,
sol:`Elle est égale à l'aire du triangle : \\(\\frac{${a} \\cdot ${a}}{2} = ${(a*a)/ 2}\\) cm². (Les deux petits demi-disques ont ensemble l'aire du grand, d'après Pythagore ; on retire la même partie de chaque côté.)`};}},
{t:"Anecdote",titre:"Newton et la pomme",lien:"Puissances",ids:["puiss","vitesse"],need:["puiss"],
txt:"En 1666, pendant une épidémie de peste qui a fermé l'université de Cambridge, le jeune Isaac Newton est rentré chez sa mère, à Woolsthorpe. Une pomme qui tombe dans le verger l'aurait fait réfléchir : la force qui fait tomber la pomme est-elle la même que celle qui retient la Lune autour de la Terre ? L'histoire est-elle vraie ? C'est Newton lui-même qui l'a racontée, à 83 ans, à son ami William Stukeley : c'est donc un souvenir de vieillesse, peut-être embelli. Mais la question était la bonne : c'est la gravitation universelle, publiée en 1687.",
fig:()=>svg(300,120,`<circle cx="80" cy="30" r="9" class="f-fill2"/><line x1="80" y1="44" x2="80" y2="96" class="f-line" stroke-dasharray="4 3"/><line x1="40" y1="104" x2="120" y2="104" class="f-line"/><circle cx="220" cy="64" r="22" class="f-soft"/><circle cx="270" cy="30" r="6" class="f-dot"/><path d="M220 64 m-50 0 a50 50 0 0 1 100 0" class="f-line" fill="none" stroke-dasharray="3 3"/>${T(150,116,"même force pour la pomme et la Lune ?",'font-size="12"')}`,"une pomme qui tombe et la Lune autour de la Terre"),
ex:()=>{const t=pk([1,2,3]);
return{q:`Sans frottement, un objet lâché tombe de \\(d = 4{,}9 \\cdot t^2\\) mètres en \\(t\\) secondes. De combien de mètres est-il tombé au bout de ${t} s ?`,value:r2(4.9*t*t,1),
sol:`\\(4{,}9 \\cdot ${t}^2 = 4{,}9 \\cdot ${t*t} = ${dec(r2(4.9*t*t,1),1)}\\) m. En deux fois plus de temps, il tombe quatre fois plus bas.`};}},



{t:"Portrait",titre:"Gabriel Cramer, le Genevois des systèmes",lien:"Systèmes d'équations",ids:["sys2"],need:["sys2"],
txt:"Né à Genève en 1704, Gabriel Cramer devient à 20 ans professeur de mathématiques à l'Académie de Genève, poste qu'il partage avec Jean-Louis Calandrini. Il voyage dans toute l'Europe, rencontre les Bernoulli à Bâle, et publie les œuvres de Jean Bernoulli. En 1750, dans son livre sur les courbes, il donne une règle qui résout d'un coup les systèmes d'équations à plusieurs inconnues, avec des produits croisés de coefficients : on l'appelle toujours la « règle de Cramer ».",
fig:()=>svg(300,100,`${T(150,34,"ax + by = e",'font-size="15"')}${T(150,58,"cx + dy = f",'font-size="15"')}${T(150,88,"x = (ed − bf) ÷ (ad − bc)",'font-size="13"')}`,"règle de Cramer pour deux équations"),
ex:()=>{let a,b,c,d,x,y;do{a=ri(1,6);b=ri(1,6);c=ri(1,6);d=ri(1,6);x=ri(2,9);y=ri(2,9);}while(a*d-b*c===0||x===y);
const e=a*x+b*y,f=c*x+d*y,D=a*d-b*c;
return{q:`Résous le système \\(${a===1?"":a}x + ${b===1?"":b}y = ${e}\\) et \\(${c===1?"":c}x + ${d===1?"":d}y = ${f}\\). Que vaut \\(x\\) ?`,value:x,
sol:`Règle de Cramer : \\(x = \\frac{${e} \\cdot ${d} - ${b} \\cdot ${f}}{${a} \\cdot ${d} - ${b} \\cdot ${c}} = \\frac{${e*d-b*f}}{${D}} = ${x}\\) (et \\(y = ${y}\\)).`};}},
{t:"Anecdote",titre:"Archimède compte les grains de sable",lien:"Puissances",ids:["puiss","sci"],need:["puiss"],
txt:"Certains disaient que les grains de sable sont trop nombreux pour être comptés. Dans <i>L'Arénaire</i>, Archimède montre le contraire : il estime combien de grains il faudrait pour remplir tout l'Univers tel qu'on se le représentait à son époque. Le système de numération grec s'arrêtait à la myriade (10'000) ; Archimède invente des ordres de nombres toujours plus grands, à partir de la « myriade de myriades » (10<sup>8</sup>). Son résultat : moins de 10<sup>63</sup> grains, un nombre immense, mais fini.",
fig:()=>svg(300,100,`${[...Array(40)].map((_,i)=>`<circle cx="${30+(i%20)*12}" cy="${30+Math.floor(i/ 20)*14+((i*7)%5)}" r="3" class="f-dot"/>`).join("")}${T(150,86,"une myriade = 10⁴ ; une myriade de myriades = 10⁸",'font-size="12"')}`,"grains de sable"),
ex:()=>{const k=pk([2,3,4,5]),lab=["","","une myriade de myriades","une myriade de myriades de myriades","une myriade multipliée quatre fois par elle-même","une myriade multipliée cinq fois par elle-même"][k];
return{q:`Une myriade vaut \\(10\\text{'}000 = 10^4\\). Combien de zéros a ${lab}, c'est-à-dire \\((10^4)^{${k}}\\) ?`,value:4*k,
sol:`\\((10^4)^{${k}} = 10^{4 \\cdot ${k}} = 10^{${4*k}}\\) : un 1 suivi de ${4*k} zéros.`};}},
{t:"Portrait",titre:"Hedy Lamarr, actrice et inventrice",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Hedy Lamarr, actrice viennoise devenue star à Hollywood, invente en 1941 avec le compositeur George Antheil un système pour empêcher le brouillage des torpilles radioguidées : l'émetteur et le récepteur sautent ensemble, selon une suite secrète, d'une fréquence à l'autre parmi 88, comme les 88 touches d'un piano. Ils déposent un brevet en 1942. L'armée ne l'utilise pas tout de suite, mais le principe du « saut de fréquence » se retrouve aujourd'hui dans certaines technologies sans fil.",
fig:()=>svg(300,100,`${[...Array(22)].map((_,i)=>`<rect x="${18+i*12}" y="20" width="11" height="50" class="f-soft"/>`).join("")}<polyline points="24,64 60,30 96,52 132,26 168,60 204,38 240,56 276,28" class="f-accent" fill="none" stroke-width="2.5"/>${T(150,92,"sauts de fréquence, comme sur un clavier",'font-size="12"')}`,"sauts de fréquence sur un clavier"),
ex:()=>{const k=pk([2,3]);
return{q:`Avec 88 fréquences possibles à chaque saut, combien de suites différentes de ${k} sauts peut-on former (une fréquence peut revenir) ?`,value:88**k,
sol:`${k} choix successifs de 88 possibilités : \\(88^{${k}} = ${tm(88**k)}\\). Plus la suite est longue, plus elle est difficile à deviner pour l'ennemi.`};}},
{t:"Événement",titre:"Prévoir le temps à la main",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Pendant la Première Guerre mondiale, l'Anglais Lewis Fry Richardson, ambulancier sur le front, calcule à la main une prévision météo à partir des équations de la physique : il lui faut environ six semaines pour prévoir l'évolution du temps sur six heures… et le résultat est faux. Dans son livre de 1922, il imagine une « usine à prévisions » : 64'000 personnes calculant ensemble dans un immense théâtre pour aller aussi vite que le temps réel. Son idée se réalise en 1950, avec les premières prévisions par ordinateur.",
fig:()=>svg(300,110,`<path d="M70 60 a22 22 0 0 1 40 -14 a18 18 0 0 1 34 8 a16 16 0 0 1 -4 32 h-66 a16 16 0 0 1 -4 -26 z" class="f-soft"/>${T(220,46,"6 semaines",'font-size="13"')}${T(220,70,"pour 6 heures",'font-size="13"')}`,"nuage et durées"),
ex:()=>({q:"Richardson a mis environ 6 semaines pour calculer l'évolution du temps sur 6 heures. Combien de fois plus lent que le temps réel était son calcul ?",value:168,
sol:"6 semaines \\(= 6 \\cdot 7 \\cdot 24 = 1\\text{'}008\\) heures ; \\(1\\text{'}008 \\div 6 = 168\\) : son calcul allait 168 fois moins vite que le temps qu'il prévoyait."})},
{t:"Événement",titre:"Le triangle de Sierpiński, plein de trous",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1915, le Polonais Wacław Sierpiński décrit une figure étonnante. On part d'un triangle équilatéral plein. On le découpe en 4 triangles par les milieux des côtés, et on enlève celui du milieu. On recommence avec chacun des 3 triangles restants, puis encore, sans fin. À chaque étape, le nombre de triangles est multiplié par 3 et l'aire restante par 3/4 : à la fin, l'aire tend vers 0, mais la figure contient toujours une infinité de points. C'est une fractale, bien avant que le mot existe.",
fig:()=>{const tri=(x,y,s,n)=>(n?tri(x,y,s/ 2,n-1)+tri(x+s/ 2,y,s/ 2,n-1)+tri(x+s/ 4,y-(s*Math.sqrt(3))/ 4,s/ 2,n-1):`<polygon points="${f1(x)},${f1(y)} ${f1(x+s)},${f1(y)} ${f1(x+s/ 2)},${f1(y-(s*Math.sqrt(3))/ 2)}" class="f-fill2"/>`);
return svg(300,120,tri(90,110,120,3),"triangle de Sierpiński, trois étapes");},
ex:()=>{const n=ri(3,7);
return{q:`Combien de petits triangles pleins reste-t-il après ${n} étapes de construction du triangle de Sierpiński ?`,value:3**n,
sol:`Chaque étape remplace chaque triangle par 3 : \\(3^{${n}} = ${tm(3**n)}\\).`};}},




{t:"Portrait",titre:"Thābit ibn Qurra et les nombres amis",lien:"Diviseurs",ids:["arith"],need:["arith"],
txt:"Les pythagoriciens connaissaient déjà un couple étonnant : 220 et 284. La somme des diviseurs de 220 (sans compter 220) vaut 284, et la somme des diviseurs de 284 (sans compter 284) vaut 220 ! On les appelle des nombres « amis » (ou amiables). Au IX<sup>e</sup> siècle, à Bagdad, le savant Thābit ibn Qurra, traducteur d'Euclide et d'Archimède, trouve une règle qui fabrique de tels couples. Au XVIII<sup>e</sup> siècle, Euler en découvre plus de cinquante.",
fig:()=>svg(300,100,`<circle cx="90" cy="46" r="30" class="f-fill2"/><circle cx="210" cy="46" r="30" class="f-fill2"/>${T(90,51,"220",'font-size="16"')}${T(210,51,"284",'font-size="16"')}<path d="M122 36 Q150 18 178 36" class="f-line" fill="none"/><path d="M178 58 Q150 76 122 58" class="f-line" fill="none"/>${T(150,96,"chacun est la somme des diviseurs de l'autre",'font-size="11"')}`,"les nombres amis 220 et 284"),


ex:()=>{const n=pk([220,284,1184,1210]),ds=[];for(let k=1;k<n;k++)if(n%k===0)ds.push(k);const s=ds.reduce((a,b)=>a+b,0);
if(n<1000)return{q:`Combien ${n} a-t-il de diviseurs autres que ${n} lui-même ?`,value:ds.length,sol:`Diviseurs : ${ds.join(", ")}, soit ${ds.length} diviseurs (leur somme, ${s}, est l'ami de ${n}).`};
return{q:`Additionne tous les diviseurs de ${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,"'")} autres que ${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,"'")} lui-même. Quelle somme trouves-tu ?`,value:s,
sol:`Diviseurs : ${ds.join(", ")}. Somme : ${String(s).replace(/\B(?=(\d{3})+(?!\d))/g,"'")}. 1'184 et 1'210 sont aussi des nombres amis, trouvés en 1866 par un Italien de 16 ans, Niccolò Paganini.`};}},
{t:"Événement",titre:"Euler compte sommets, arêtes et faces",lien:"Solides",ids:["solides"],need:["solides"],
txt:"En 1750, dans une lettre à son ami Christian Goldbach, Leonhard Euler remarque une loi qui avait échappé à tous les géomètres grecs : pour un polyèdre sans trou (cube, pyramide, prisme…), le nombre de sommets S, d'arêtes A et de faces F vérifie toujours S − A + F = 2. Un cube : 8 − 12 + 6 = 2. Cette relation est l'un des points de départ de la topologie, la géométrie des formes qu'on peut déformer sans les déchirer.",
fig:()=>svg(300,120,`<polygon points="100,40 170,40 170,100 100,100" class="f-soft"/><polygon points="100,40 130,18 200,18 170,40" class="f-fill2"/><polygon points="170,40 200,18 200,78 170,100" class="f-fill2" opacity=".7"/>${T(150,116,"8 − 12 + 6 = 2",'font-size="12"')}`,"un cube"),
ex:()=>{const[nom,S,A,F]=pk([["un tétraèdre (pyramide à base triangulaire)",4,6,4],["un octaèdre",6,12,8],["un dodécaèdre",20,30,12],["un icosaèdre",12,30,20],["un prisme à base hexagonale",12,18,8],["une pyramide à base pentagonale",6,10,6]]);
return{q:`${nom[0].toUpperCase()+nom.slice(1)} a ${S} sommets et ${F} faces. Combien a-t-il d'arêtes ? (Utilise S − A + F = 2.)`,value:A,
sol:`\\(${S} - A + ${F} = 2\\), donc \\(A = ${S} + ${F} - 2 = ${A}\\).`};}},
{t:"Anecdote",titre:"Le sudoku, un carré d'Euler",lien:"Dénombrement",ids:[],
txt:"En 1782, Euler étudie des « carrés latins » : des grilles où chaque symbole apparaît une seule fois par ligne et par colonne. Deux siècles plus tard, en 1979, l'Américain Howard Garns publie dans un magazine de jeux une grille 9 × 9 avec en plus des carrés 3 × 3 : c'est le sudoku, baptisé ainsi au Japon en 1984. En 2005, deux chercheurs calculent le nombre de grilles complètes possibles : environ 6,7 · 10<sup>21</sup>.",
fig:()=>svg(300,120,`${[0,1,2,3].map((i)=>[0,1,2,3].map((j)=>`<rect x="${100+j*25}" y="${10+i*25}" width="25" height="25" class="f-soft"/>${T(112.5+j*25,28+i*25,[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]][i][j],'font-size="13"')}`).join("")).join("")}<line x1="150" y1="10" x2="150" y2="110" class="f-line" stroke-width="2.5"/><line x1="100" y1="60" x2="200" y2="60" class="f-line" stroke-width="2.5"/>`,"mini-sudoku 4 sur 4"),
ex:()=>{const n=pk([4,6,9]);let f=1;for(let k=2;k<=n;k++)f*=k;
return{q:`De combien de façons peut-on remplir la première ligne d'une grille de sudoku ${n} × ${n} (les chiffres de 1 à ${n}, chacun une fois) ?`,value:f,
sol:`${n} choix pour la 1re case, ${n-1} pour la 2e… : \\(${[...Array(n)].map((_,i)=>n-i).join(" \\cdot ")} = ${tm(f)}\\).`};}},
{t:"Anecdote",titre:"Le code secret de Jules César",lien:"Calcul",ids:["arith"],
txt:"D'après l'historien romain Suétone, Jules César chiffrait certains messages en remplaçant chaque lettre par celle qui se trouve trois rangs plus loin dans l'alphabet : A devient D, B devient E… et, à la fin, X, Y, Z reviennent à A, B, C. Ce « chiffre de César » est très facile à casser : il n'y a que 25 décalages possibles à essayer. Mais il contient l'idée de tous les codes secrets : une clé (ici, le nombre 3) que seuls l'expéditeur et le destinataire connaissent.",
fig:()=>svg(300,100,`${"ABCDEFGH".split("").map((c,i)=>T(40+i*30,34,c,'font-size="15"')+T(40+i*30,74,"DEFGHIJK"[i],'font-size="15"')).join("")}${[0,1,2,3,4,5,6,7].map((i)=>`<line x1="${40+i*30}" y1="42" x2="${40+i*30}" y2="58" class="f-line"/>`).join("")}`,"alphabet décalé de trois rangs"),
ex:()=>{const k=pk([3,5,7,11]);let p,v;do{p=ri(14,26);v=((p-1+k)%26)+1;}while(v<3);
return{q:`On numérote les lettres de A = 1 à Z = 26 et on décale chaque lettre de ${k} rangs, en revenant à A après Z. Quel numéro prend la lettre n° ${p} ?`,value:v,
sol:`\\(${p} + ${k} = ${p+k}\\)${p+k>26?` ; au-delà de 26, on retire 26 : \\(${p+k} - 26 = ${v}\\)`:""}. La lettre n° ${p} devient la lettre n° ${v}.`};}},
{t:"Événement",titre:"Le plus grand nombre premier connu",lien:"Puissances",ids:["puiss","arith"],need:["puiss"],
txt:"Les plus grands nombres premiers connus sont presque tous de la forme 2<sup>p</sup> − 1, appelés nombres de Mersenne, du nom d'un moine français du XVII<sup>e</sup> siècle. Depuis 1996, des milliers de volontaires prêtent leurs ordinateurs au projet GIMPS pour en chercher de nouveaux. En octobre 2024, un chercheur annonce le record : 2<sup>136'279'841</sup> − 1, un nombre de plus de 41 millions de chiffres. Attention : 2<sup>p</sup> − 1 n'est pas toujours premier, même quand p l'est (2<sup>11</sup> − 1 = 2047 = 23 · 89).",
fig:()=>svg(300,100,`${T(150,44,"2^136 279 841 − 1",'font-size="18"')}${T(150,76,"plus de 41 millions de chiffres",'font-size="13"')}`,"le record de 2024"),
ex:()=>{const p=pk([5,7,13,17]);
return{q:`Calcule le nombre de Mersenne \\(2^{${p}} - 1\\). (Il est premier.)`,value:2**p-1,sol:`\\(2^{${p}} = ${tm(2**p)}\\), donc \\(2^{${p}} - 1 = ${tm(2**p-1)}\\).`};}},







{t:"Portrait",titre:"Maryna Viazovska, une médaille Fields à Lausanne",lien:"Cercle et disque",ids:["disque","pct"],need:["disque"],
txt:"En 2016, l'Ukrainienne Maryna Viazovska résout en quelques pages une question restée ouverte pendant des décennies : quelle est la façon la plus serrée d'empiler des boules… en dimension 8 ? Une semaine plus tard, avec quatre collègues, elle règle aussi la dimension 24. Professeure à l'EPFL, à Lausanne, depuis 2017, elle reçoit la médaille Fields en 2022 : c'est la deuxième femme distinguée, après Maryam Mirzakhani. En dimension 2, la question est plus facile : des pièces posées en nid d'abeilles couvrent environ 90,7 % de la table, mieux que des pièces rangées en carré.",
fig:()=>{let g="";
for(let i=0;i<3;i++)for(let j=0;j<3;j++)g+=`<rect x="${30+j*30}" y="${14+i*30}" width="30" height="30" class="f-soft"/><circle cx="${45+j*30}" cy="${29+i*30}" r="15" class="f-fill2"/>`;
for(let i=0;i<3;i++)for(let j=0;j<3;j++)g+=`<circle cx="${180+j*30+(i%2)*15}" cy="${29+i*26}" r="15" class="f-fill2"/>`;
return svg(300,130,g+T(75,124,"en carré : ?",'font-size="12"')+T(218,124,"en nid d'abeilles : 90,7 %",'font-size="12"'),"pièces rangées en carré et en nid d'abeilles");},
ex:()=>{const r=ri(2,6),C=4*r*r,D=r2(3.14*r*r,2);
return{q:`Des pièces de rayon ${r} cm sont rangées en carré : chacune occupe un carré de ${2*r} cm de côté. Avec \\(\\pi \\approx 3{,}14\\), quel pourcentage de la table est couvert par les pièces ?`,value:78.5,
sol:`Carré : \\(${2*r}^2 = ${C}\\) cm² ; pièce : \\(3{,}14 \\cdot ${r}^2 = ${dec(D)}\\) cm². \\(${dec(D)} \\div ${C} = 0{,}785\\), soit 78,5 %. Le nid d'abeilles fait mieux : 90,7 %.`};}},
{t:"Événement",titre:"Les boulets de Harriot, démontrés en 2014",lien:"Carrés et sommes",ids:["pow9","puiss"],
txt:"À la fin du XVI<sup>e</sup> siècle, l'explorateur anglais Walter Raleigh demande au mathématicien Thomas Harriot comment compter d'un coup d'œil les boulets de canon empilés sur un navire. Harriot en parle à Kepler, qui affirme en 1611 que l'empilement « en pyramide », celui des oranges chez le marchand, est le plus serré possible : il remplit environ 74 % de l'espace. Personne n'arrive à le démontrer pendant près de quatre siècles. L'Américain Thomas Hales y parvient en 1998, avec l'aide d'un ordinateur, et en 2014 un logiciel finit de vérifier toute sa preuve.",
fig:()=>{let g="";for(let i=0;i<4;i++)for(let j=0;j<=i;j++)g+=`<circle cx="${150-i*17+j*34}" cy="${22+i*29}" r="16" class="f-fill2"/>`;
return svg(300,130,g+`<line x1="70" y1="125" x2="230" y2="125" class="f-line"/>`,"boulets empilés en pyramide, vue de face");},
ex:()=>{const n=ri(4,9),L=[];let s=0;for(let k=1;k<=n;k++){s+=k*k;L.push(k*k);}
return{q:`Une pile de boulets a une base carrée de ${n} sur ${n} boulets, puis une couche de ${n-1} sur ${n-1} au-dessus, et ainsi de suite jusqu'à un seul boulet au sommet. Combien de boulets compte la pile ?`,value:s,
sol:`On additionne les carrés : \\(${L.join(" + ")} = ${tm(s)}\\).`};}},
{t:"Portrait",titre:"Karen Uhlenbeck, première femme prix Abel",lien:"Volume de la boule",ids:["volcone"],need:["volcone"],
txt:"En 2019, l'Américaine Karen Uhlenbeck devient la première femme à recevoir le prix Abel, l'une des plus hautes récompenses en mathématiques. Elle a notamment étudié les surfaces minimales, comme celle que forme un film de savon tendu sur un fil de fer : la nature y « choisit » la surface de plus petite aire. C'est aussi pourquoi une bulle de savon est ronde : pour enfermer un volume d'air donné, la sphère est la surface la plus petite possible. Elle s'est beaucoup engagée pour que davantage de femmes fassent de la recherche en mathématiques.",
fig:()=>svg(300,120,`<circle cx="110" cy="60" r="42" class="f-soft"/><ellipse cx="96" cy="44" rx="10" ry="6" class="f-fill2"/><ellipse cx="220" cy="60" rx="18" ry="40" class="f-shape2"/><line x1="220" y1="100" x2="220" y2="116" class="f-line"/>${T(110,116,"bulle",'font-size="12"')}${T(258,64,"film",'font-size="12"')}`,"une bulle de savon et un film de savon sur un anneau"),
ex:()=>{const r=pk([3,6,9]),k=(4*r**3)/ 3;
return{q:`Une bulle de savon sphérique a un rayon de ${r} cm. Son volume s'écrit \\(k\\pi\\) cm³ (formule : \\(V = \\frac{4}{3}\\pi r^3\\)). Que vaut \\(k\\) ?`,value:k,
sol:`\\(\\frac{4}{3} \\cdot ${r}^3 = \\frac{4 \\cdot ${r**3}}{3} = ${k}\\), donc \\(V = ${k}\\pi\\) cm³.`};}},
{t:"Portrait",titre:"Ingrid Daubechies et les ondelettes",lien:"Moyennes et écarts",ids:["rel","valnum"],
txt:"En 1987, la Belge Ingrid Daubechies construit des « ondelettes » : de petites vagues mathématiques qui permettent de décrire une image ou un son avec très peu de nombres. L'idée de départ est simple : au lieu de garder deux pixels voisins, on garde leur moyenne et leur demi-écart, puis on oublie les écarts minuscules que l'œil ne remarque pas. Une famille d'ondelettes qui porte son nom (avec celui de deux collègues) sert dans le format d'images JPEG 2000, utilisé notamment pour les films projetés dans les salles de cinéma numériques. En 2011, elle devient la première femme à présider l'Union mathématique internationale.",
fig:()=>svg(300,110,`<rect x="40" y="24" width="44" height="44" class="f-head"/><rect x="84" y="24" width="44" height="44" class="f-fill2"/><line x1="140" y1="46" x2="170" y2="46" class="f-line"/><polygon points="170,41 178,46 170,51" class="f-head"/>${T(232,40,"moyenne",'font-size="13"')}${T(232,62,"demi-écart",'font-size="13"')}${T(84,92,"deux pixels voisins",'font-size="12"')}`,"deux pixels remplacés par une moyenne et un demi-écart"),
ex:()=>{const m=ri(60,200),d=ri(4,30);
return{q:`Deux pixels voisins ont été gardés sous la forme : moyenne ${m}, demi-écart ${d}. Le premier pixel est le plus grand des deux. Quelle est sa valeur ?`,value:m+d,
sol:`Premier pixel : moyenne + demi-écart \\(= ${m} + ${d} = ${m+d}\\) ; second : \\(${m} - ${d} = ${m-d}\\). Vérification : \\(\\frac{${m+d} + ${m-d}}{2} = ${m}\\).`};}},
{t:"Portrait",titre:"Wang Zhenyi, astronome de la dynastie Qing",lien:"Théorème de Pythagore",ids:["pyth"],need:["pyth"],
txt:"Wang Zhenyi (1768–1797) apprend l'astronomie et les mathématiques dans la bibliothèque de son grand-père, à une époque où l'on décourage les femmes chinoises d'étudier. Pour expliquer les éclipses de Lune, elle installe dans un pavillon une lampe (le Soleil), une table ronde (la Terre) et un miroir rond (la Lune), puis observe les ombres. Elle écrit des traités pour rendre les calculs accessibles, notamment sur le théorème que les Chinois appellent <i>gou-gu</i>, notre théorème de Pythagore. Elle meurt à 29 ans ; un cratère de la planète Vénus porte aujourd'hui son nom.",
fig:()=>svg(300,120,`<polygon points="60,100 220,100 220,20" class="f-fill2"/><rect x="208" y="88" width="12" height="12" class="f-line" fill="none"/>${T(140,116,"gu",'font-size="13"')}${T(244,64,"gou",'font-size="13"')}${T(124,52,"xian",'font-size="13"')}`,"triangle rectangle : gou, gu et xian"),
ex:()=>{const[a0,b0,c0]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=a0===20?1:ri(1,3),a=a0*k,b=b0*k,c=c0*k;
return{q:`Dans un triangle rectangle, le <i>gou</i> (le plus petit côté de l'angle droit) mesure ${a} et le <i>gu</i> (l'autre côté de l'angle droit) ${b}. Combien mesure le <i>xian</i>, l'hypoténuse ?`,value:c,
sol:`\\(\\sqrt{${a}^2 + ${b}^2} = \\sqrt{${tm(a*a)} + ${tm(b*b)}} = \\sqrt{${tm(c*c)}} = ${c}\\).`};}},
{t:"Portrait",titre:"June Huh, du poème à la médaille Fields",lien:"Puissances (le carré)",ids:["puiss"],need:["puiss"],
txt:"Né en Californie et élevé en Corée du Sud, June Huh quitte le lycée pour écrire de la poésie. Il ne se tourne vers les mathématiques qu'à 23 ans, après avoir suivi les cours du grand mathématicien japonais Heisuke Hironaka. En 2012, encore doctorant, il démontre une conjecture posée en 1968 sur des suites de nombres qui montent puis redescendent « sans à-coups ». Il reçoit la médaille Fields en 2022. Les lignes du triangle de Pascal ont cette propriété : chaque nombre au carré est au moins égal au produit de ses deux voisins.",
fig:()=>{const R=[1,6,15,20,15,6,1];return svg(300,110,`${R.map((v,i)=>`<rect x="${10+i*40}" y="${78-v*3}" width="32" height="${v*3}" class="f-fill2"/>${T(26+i*40,98,v,'font-size="13"')}`).join("")}`,"la ligne 1, 6, 15, 20, 15, 6, 1 en barres");},
ex:()=>{const n=ri(5,8),k=ri(2,n-2),R=[1];for(let i=1;i<=n;i++)R.push((R[i-1]*(n-i+1))/ i);const v=R[k]**2-R[k-1]*R[k+1];
return{q:`Voici une ligne du triangle de Pascal : ${R.join(", ")}. Pour le nombre ${R[k]} (en ${k+1}<sup>e</sup> position), calcule son carré moins le produit de ses deux voisins.`,value:v,
sol:`\\(${R[k]}^2 - ${R[k-1]} \\cdot ${R[k+1]} = ${tm(R[k]**2)} - ${tm(R[k-1]*R[k+1])} = ${tm(v)}\\) : positif, comme l'affirme la propriété.`};}},
{t:"Événement",titre:"2013 : Yitang Zhang et les nombres premiers proches",lien:"Nombres premiers",ids:["premiers"],need:["premiers"],
txt:"En avril 2013, un mathématicien presque inconnu de 58 ans, Yitang Zhang, envoie un article qui stupéfie les spécialistes. Né à Shanghai, il n'avait pas trouvé de poste de chercheur après sa thèse aux États-Unis et avait travaillé comme comptable et dans un restaurant, avant d'enseigner à l'Université du New Hampshire. Il démontre qu'il existe une infinité de paires de nombres premiers dont l'écart ne dépasse pas 70 millions. Quelques mois plus tard, un travail collectif en ligne fait descendre cet écart à 246. Reste à atteindre 2 : c'est la célèbre conjecture des nombres premiers jumeaux, comme 11 et 13.",
fig:()=>{const P=[2,3,5,7,11,13,17,19,23,29,31];return svg(300,100,`<line x1="10" y1="50" x2="290" y2="50" class="f-line"/>${P.map((p,i)=>`<circle cx="${10+p*8.5}" cy="50" r="5" class="${P.includes(p+2)||P.includes(p-2)?"f-head":"f-soft"}"/>${T(10+p*8.5,i%2?78:34,p,'font-size="11"')}`).join("")}`,"nombres premiers sur une droite, les jumeaux en couleur");},
ex:()=>{const N=pk([20,40,50,75]),pr=(n)=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;},J=[];
for(let p=2;p+2<=N;p++)if(pr(p)&&pr(p+2))J.push(`(${p} ; ${p+2})`);
return{q:`Les nombres premiers « jumeaux » sont séparés de 2, comme 11 et 13. Combien de paires de jumeaux trouve-t-on parmi les nombres de 1 à ${N} ?`,value:J.length,
sol:`Les paires : ${J.join(", ")}, soit ${J.length} paires.`};}},
{t:"Anecdote",titre:"La conjecture de Goldbach, écrite en 1742",lien:"Nombres premiers",ids:["premiers"],need:["premiers"],
txt:"Le 7 juin 1742, le mathématicien prussien Christian Goldbach écrit à son ami Leonhard Euler qu'il croit que tout nombre entier peut s'écrire comme une somme de nombres premiers. Euler lui répond que cela découlerait d'une affirmation plus simple : tout nombre pair plus grand que 2 est la somme de deux nombres premiers (par exemple 28 = 5 + 23). Les ordinateurs l'ont vérifiée pour tous les nombres pairs jusqu'à 4 milliards de milliards, mais personne n'a jamais réussi à la démontrer. C'est l'un des plus vieux problèmes ouverts des mathématiques.",
fig:()=>svg(300,100,`${T(60,34,"4 = 2 + 2",'font-size="14"')}${T(150,34,"6 = 3 + 3",'font-size="14"')}${T(240,34,"8 = 3 + 5",'font-size="14"')}${T(150,60,"10 = 3 + 7 = 5 + 5",'font-size="14"')}${T(150,86,"28 = 5 + 23 = 11 + 17",'font-size="14"')}`,"nombres pairs écrits comme sommes de deux nombres premiers"),
ex:()=>{const pr=(n)=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};let n,W;
do{n=2*ri(10,30);W=[];for(let p=2;p<=n/ 2;p++)if(pr(p)&&pr(n-p))W.push(`${p} + ${n-p}`);}while(W.length<2);
return{q:`De combien de façons peut-on écrire ${n} comme somme de deux nombres premiers ? (On ne compte pas deux fois la même somme dans un autre ordre.)`,value:W.length,
sol:`${n} = ${W.join(" = ")} : ${W.length} façons.`};}},






{t:"Anecdote",titre:"Le problème des restes de Sunzi",lien:"Multiples et diviseurs",ids:["arith","multdiv"],need:["multdiv","arith"],
txt:"Dans un manuel chinois de calcul, le <i>Sunzi suanjing</i> (écrit entre le III<sup>e</sup> et le V<sup>e</sup> siècle), on lit : « On a des objets dont on ignore le nombre. Comptés par 3, il en reste 2 ; comptés par 5, il en reste 3 ; comptés par 7, il en reste 2. Combien y en a-t-il ? » La réponse est 23. En 1247, Qin Jiushao donne une méthode générale pour tous les problèmes de ce genre, aujourd'hui appelée « théorème des restes chinois ». Elle sert encore en informatique, par exemple pour calculer avec de très grands nombres en cryptographie.",
fig:()=>svg(300,110,`${[[3,2],[5,3],[7,2]].map(([d,r],i)=>`<rect x="${20+i*95}" y="26" width="80" height="44" rx="8" class="f-soft"/>${T(60+i*95,46,"par "+d,'font-size="13"')}${T(60+i*95,64,"reste "+r,'font-size="13"')}`).join("")}${T(150,98,"réponse : 23",'font-size="13"')}`,"trois comptages et leurs restes"),
ex:()=>{const x=ri(10,104),a=x%3,b=x%5,c=x%7,L=[];for(let y=c||7;y<=x;y+=7)L.push(y);
return{q:`Comptés par 3, il en reste ${a} ; comptés par 5, il en reste ${b} ; comptés par 7, il en reste ${c}. Combien d'objets y a-t-il au minimum ?`,value:x,
sol:`Nombres dont le reste par 7 vaut ${c} : ${L.join(", ")}… Le premier qui a aussi le reste ${a} par 3 et le reste ${b} par 5 est ${x}.`};}},
{t:"Anecdote",titre:"Les dessins sona d'Angola",lien:"Diviseurs communs",ids:["arith","premiers"],need:["arith","premiers"],
txt:"Chez les Tchokwé, dans le nord-est de l'Angola, les conteurs dessinent dans le sable des figures appelées <i>sona</i> : ils tracent d'abord une grille de points, puis une ligne qui serpente autour des points, souvent d'un seul geste, pendant qu'ils racontent une histoire. Le mathématicien mozambicain Paulus Gerdes a étudié ces dessins à partir des années 1980. Pour un motif très courant, une ligne qui rebondit en biais sur les bords d'un rectangle de points de m sur n, il a montré qu'il faut autant de lignes fermées que le plus grand diviseur commun de m et n : une seule ligne quand m et n n'ont pas d'autre diviseur commun que 1.",
fig:()=>{const W=10,H=6,s=18,x0=60,y0=8,P=[];let x=1,y=0,dx=1,dy=1;
for(let k=0;k<200;k++){P.push(`${x0+x*s},${y0+y*s}`);let nx=x+dx,ny=y+dy;if(nx<0||nx>W){dx=-dx;nx=x+dx;}if(ny<0||ny>H){dy=-dy;ny=y+dy;}x=nx;y=ny;if(x===1&&y===0&&dx===1&&dy===1)break;}
let g="";for(let i=0;i<5;i++)for(let j=0;j<3;j++)g+=`<circle cx="${x0+(2*i+1)*s}" cy="${y0+(2*j+1)*s}" r="3.5" class="f-head"/>`;
return svg(300,124,`<polyline points="${P.join(" ")}" class="f-line" fill="none"/>${g}`,"dessin sona : une ligne autour d'une grille de 5 sur 3 points");},
ex:()=>{const g=(a,b)=>(b?g(b,a%b):a);let m,n;do{m=ri(2,12);n=ri(2,12);}while(m===n||g(m,n)<2);
const D=(k)=>[...Array(k)].map((_,i)=>i+1).filter((d)=>k%d===0);
return{q:`D'après la règle de Gerdes, combien de lignes fermées faut-il pour un motif de ${m} sur ${n} points ?`,value:g(m,n),
sol:`Diviseurs de ${m} : ${D(m).join(", ")} ; de ${n} : ${D(n).join(", ")}. Le plus grand diviseur commun est ${g(m,n)} : il faut ${g(m,n)} lignes.`};}},
{t:"Anecdote",titre:"Multiplier en doublant : la méthode « éthiopienne »",lien:"Calcul",ids:["prio"],
txt:"Pour multiplier deux nombres sans connaître ses tables, il suffit de savoir diviser par 2 et doubler. On écrit les deux nombres côte à côte. On divise celui de gauche par 2 en oubliant le reste, jusqu'à arriver à 1, et on double celui de droite à chaque ligne. On barre les lignes où le nombre de gauche est pair, puis on additionne ce qui reste à droite. Cette méthode a été observée au XIX<sup>e</sup> siècle en Éthiopie et chez des paysans russes, d'où ses surnoms ; les scribes égyptiens multipliaient déjà par doublements, et les ordinateurs, qui calculent en binaire, font presque la même chose.",
fig:()=>{const R=[[13,7],[6,14],[3,28],[1,56]];return svg(300,130,`${R.map(([a,b],i)=>T(110,24+i*24,a,'font-size="14"')+T(190,24+i*24,b,'font-size="14"')+(a%2?"":`<line x1="90" y1="${19+i*24}" x2="210" y2="${19+i*24}" class="f-line"/>`)).join("")}${T(150,122,"13 × 7 = 7 + 28 + 56 = 91",'font-size="13"')}`,"multiplication de 13 par 7 par doublements");},
ex:()=>{const a=ri(13,40),b=ri(11,40),R=[];let x=a,y=b;while(x>=1){R.push([x,y]);x=Math.floor(x/ 2);y*=2;}const K=R.filter(([u])=>u%2).map(([,v])=>v);
return{q:`Multiplie ${a} par ${b} avec cette méthode (${a} à gauche, ${b} à droite). Quel résultat obtiens-tu ?`,value:a*b,
sol:`Lignes : ${R.map(([u,v])=>(u%2?`${u} | ${v}`:`<s>${u} | ${v}</s>`)).join(" ; ")}. On additionne les lignes gardées : \\(${K.join(" + ")} = ${tm(a*b)}\\).`};}},
{t:"Portrait",titre:"Shakuntala Devi, l'ordinateur humain",lien:"Puissances (le cube)",ids:["puiss","racprop"],need:["puiss"],
txt:"Shakuntala Devi (1929–2013), née à Bangalore, en Inde, donne dès l'enfance des spectacles de calcul mental. Le 18 juin 1980, à l'Imperial College de Londres, elle multiplie de tête deux nombres de 13 chiffres choisis au hasard par un ordinateur et donne le résultat, un nombre de 26 chiffres, en 28 secondes : l'exploit entre dans le livre Guinness des records. Elle extrayait aussi de tête des racines cubiques. Le truc pour le cube d'un nombre de deux chiffres : les milliers donnent le chiffre des dizaines, et le dernier chiffre donne celui des unités, car deux cubes ne finissent jamais par le même chiffre si les nombres ne finissent pas pareil.",
fig:()=>svg(300,110,`${[0,1,2,3,4,5,6,7,8,9].map((u,i)=>T(24+i*28,36,u,'font-size="14"')+T(24+i*28,72,(u**3)%10,'font-size="14" class="f-accent f-txt"')).join("")}${T(150,100,"dernier chiffre de n  →  dernier chiffre de n³",'font-size="12"')}`,"derniers chiffres des cubes"),
ex:()=>{const n=ri(12,99),c=n**3,m=Math.floor(c/ 1000),t=Math.floor(n/ 10);
return{q:`Le nombre \\(${tm(c)}\\) est le cube d'un nombre entier. Lequel ?`,value:n,
sol:`Milliers : ${mil(m)}, et \\(${t}^3 = ${tm(t**3)} \\le ${tm(m)} \\lt ${tm((t+1)**3)} = ${t+1}^3\\) : le chiffre des dizaines est ${t}. Le cube finit par ${c%10}, donc le nombre finit par ${n%10}. Réponse : ${n}, car \\(${n}^3 = ${tm(c)}\\).`};}},
{t:"Portrait",titre:"Āryabhaṭa et π ≈ 3,1416",lien:"Cercle et disque",ids:["disque"],need:["disque"],
txt:"En 499, à 23 ans, l'astronome indien Āryabhaṭa écrit un traité en vers, l'<i>Āryabhaṭīya</i>. On y lit : « Ajoute 4 à 100, multiplie par 8 et ajoute 62'000 : tu obtiens à peu près le tour d'un cercle de diamètre 20'000. » Cela donne π ≈ 62'832 ÷ 20'000 = 3,1416, une valeur remarquable pour l'époque. Le « à peu près » compte : certains historiens pensent qu'il savait que π ne s'écrit pas exactement comme une fraction. Le premier satellite indien, lancé en 1975, porte son nom.",
fig:()=>svg(300,120,`<circle cx="90" cy="60" r="44" class="f-shape2"/><line x1="46" y1="60" x2="134" y2="60" class="f-line"/>${T(90,54,"20'000",'font-size="12"')}${T(220,46,"(100 + 4) · 8 + 62'000",'font-size="13"')}${T(220,74,"= 62'832",'font-size="13"')}`,"cercle de diamètre 20'000 et son tour"),
ex:()=>{const d=pk([10,25,50,100,200]),P=r2(3.1416*d,4);
return{q:`Avec la valeur d'Āryabhaṭa, \\(\\pi \\approx 3{,}1416\\), quel est le périmètre d'un cercle de ${d} m de diamètre (en m) ?`,value:P,
sol:`\\(P = \\pi \\cdot d \\approx 3{,}1416 \\cdot ${d} = ${dec(P,4)}\\) m.`};}},
{t:"Portrait",titre:"Mādhava et la somme infinie qui donne π",lien:"Fractions : additionner",ids:["fracadd"],need:["fracadd"],
txt:"Vers 1400, dans le Kerala, au sud de l'Inde, l'astronome Mādhava de Sangamagrāma découvre que π peut s'obtenir par une somme sans fin : π/4 = 1 − 1/3 + 1/5 − 1/7 + 1/9 − … Ses élèves et successeurs, que l'on appelle l'école du Kerala, transmettent ses résultats dans des textes en vers. En Europe, la même formule est retrouvée plus de deux siècles plus tard par l'Écossais James Gregory et par Leibniz. Cette somme se rapproche de π/4 très lentement ; Mādhava avait aussi trouvé des astuces pour accélérer le calcul.",
fig:()=>{const S=[1];for(let k=1;k<8;k++)S.push(S[k-1]+(k%2?-1:1)/(2*k+1));
return svg(300,120,`<line x1="20" y1="${f1(110-80*Math.PI/ 4)}" x2="290" y2="${f1(110-80*Math.PI/ 4)}" class="f-accent" stroke-dasharray="4 3"/>${T(270,f1(100-80*Math.PI/ 4-2),"π/4",'font-size="12"')}<polyline points="${S.map((v,i)=>`${30+i*32},${f1(110-80*v)}`).join(" ")}" class="f-line" fill="none"/>${S.map((v,i)=>`<circle cx="${30+i*32}" cy="${f1(110-80*v)}" r="3.5" class="f-head"/>`).join("")}`,"les sommes successives oscillent autour de π/4");},
ex:()=>{const[e,d,n,s]=pk([["1 - \\frac{1}{3}",3,2,"\\(1 - \\frac{1}{3} = \\frac{3}{3} - \\frac{1}{3} = \\frac{2}{3}\\) ; fois 4, environ 2,67."],
["1 - \\frac{1}{3} + \\frac{1}{5}",15,13,"\\(\\frac{15}{15} - \\frac{5}{15} + \\frac{3}{15} = \\frac{13}{15}\\) ; fois 4, environ 3,47."],
["1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7}",105,76,"\\(\\frac{105 - 35 + 21 - 15}{105} = \\frac{76}{105}\\) ; fois 4, environ 2,90."]]);
return{q:`Calcule \\(${e}\\) et écris le résultat sous forme d'une fraction de dénominateur ${d}. Quel est le numérateur ?`,value:n,sol:s+" La somme se rapproche lentement de π ≈ 3,14."};}},
{t:"Portrait",titre:"Ibn al-Haytham, le savant de la lumière",lien:"Angles",ids:["angtri"],
txt:"Né à Bassora vers 965, Ibn al-Haytham travaille au Caire, où il écrit un grand <i>Traité d'optique</i>. Contre une idée héritée des Grecs, il défend que l'on voit parce que la lumière entre dans l'œil, et non parce que l'œil envoie des rayons. Il appuie ses idées sur des expériences, avec une chambre noire par exemple, et décrit avec précision la réflexion : sur un miroir, la lumière repart avec le même angle que celui sous lequel elle est arrivée. En 2015, l'UNESCO l'a célébré pendant l'Année internationale de la lumière, mille ans après son traité.",
fig:()=>svg(300,120,`<line x1="30" y1="100" x2="270" y2="100" class="f-line" stroke-width="3"/><line x1="70" y1="20" x2="150" y2="100" class="f-accent" stroke-width="2"/><line x1="150" y1="100" x2="230" y2="20" class="f-accent" stroke-width="2"/>${T(118,94,"α",'font-size="13"')}${T(182,94,"α",'font-size="13"')}${T(150,116,"miroir",'font-size="12"')}`,"rayon réfléchi par un miroir avec deux angles égaux"),
ex:()=>{const a=ri(20,70);
return{q:`Un rayon de lumière arrive sur un miroir plan en faisant un angle de ${a}° avec le miroir. Quel angle, en degrés, forment le rayon qui arrive et le rayon réfléchi ?`,value:180-2*a,
sol:`Le rayon réfléchi fait aussi ${a}° avec le miroir. Le long du miroir, les angles forment un angle plat : \\(${a} + x + ${a} = 180\\), donc \\(x = ${180-2*a}\\)°.`};}},
{t:"Portrait",titre:"Seki Takakazu invente le déterminant",lien:"Systèmes d'équations",ids:["sys2"],need:["sys2"],
txt:"Seki Takakazu (vers 1642–1708) est le plus célèbre mathématicien japonais de l'époque d'Edo, quand le Japon est presque fermé aux échanges avec l'Europe. En 1683, il invente un nombre calculé à partir des coefficients d'un système d'équations, qui dit si le système a une seule solution : nous l'appelons aujourd'hui le déterminant. Leibniz a la même idée en Europe dix ans plus tard, sans rien savoir de Seki. Pour un système de deux équations, ax + by = e et cx + dy = f, le déterminant vaut ad − bc : s'il n'est pas nul, la solution est unique.",
fig:()=>svg(300,110,`<rect x="90" y="18" width="120" height="60" rx="6" class="f-soft"/>${T(125,44,"a",'font-size="16"')}${T(175,44,"b",'font-size="16"')}${T(125,68,"c",'font-size="16"')}${T(175,68,"d",'font-size="16"')}<line x1="133" y1="42" x2="167" y2="62" class="f-accent"/><line x1="167" y1="42" x2="133" y2="62" class="f-line" stroke-dasharray="4 3"/>${T(150,100,"ad − bc",'font-size="14"')}`,"tableau des coefficients et déterminant"),
ex:()=>{let a,b,c,d,D;do{a=ri(1,9);b=ri(1,9);c=ri(1,9);d=ri(1,9);D=a*d-b*c;}while(D===0||D===1);const x=ri(1,6),y=ri(1,6);
return{q:`Calcule le déterminant \\(ad - bc\\) du système \\(\\begin{cases} ${a}x + ${b}y = ${a*x+b*y} \\\\ ${c}x + ${d}y = ${c*x+d*y} \\end{cases}\\).`,value:D,
sol:`\\(${a} \\cdot ${d} - ${b} \\cdot ${c} = ${a*d} - ${b*c} = ${D}\\). Il n'est pas nul : la solution est unique (ici \\(x = ${x}\\), \\(y = ${y}\\)).`};}},
{t:"Anecdote",titre:"Les sangaku, de la géométrie dans les temples",lien:"Théorème de Pythagore",ids:["pyth"],need:["pyth"],
txt:"Pendant l'époque d'Edo (XVII<sup>e</sup>–XIX<sup>e</sup> siècle), des Japonais de tous milieux, samouraïs, marchands ou paysans, suspendent dans les temples et les sanctuaires des tablettes de bois peintes : les <i>sangaku</i>. Chacune présente un beau problème de géométrie, souvent avec des cercles qui se touchent, parfois avec la réponse mais sans la démonstration, comme un défi lancé aux visiteurs. Plusieurs centaines nous sont parvenues. Un classique : deux cercles de rayons r et R, posés sur une droite, se touchent ; la distance entre leurs points de contact avec la droite vaut 2√(rR).",
fig:()=>svg(300,124,`<rect x="8" y="4" width="284" height="116" rx="6" class="f-soft"/><line x1="40" y1="110" x2="260" y2="110" class="f-line"/><circle cx="100" cy="90" r="20" class="f-fill2"/><circle cx="160" cy="65" r="45" class="f-fill2"/><line x1="100" y1="110" x2="160" y2="110" class="f-accent" stroke-width="3"/>`,"tablette : deux cercles tangents posés sur une droite"),
ex:()=>{const[r,R]=pk([[1,4],[4,9],[2,8],[9,16],[4,25],[3,12],[1,9],[2,18]]),d=2*Math.sqrt(r*R);
return{q:`Deux cercles de rayons ${r} cm et ${R} cm sont posés sur une droite et se touchent. Quelle distance, en cm, sépare leurs points de contact avec la droite ?`,value:d,
sol:`Centres distants de \\(${R} + ${r} = ${R+r}\\) ; différence de hauteur \\(${R} - ${r} = ${R-r}\\). Pythagore : \\(\\sqrt{${R+r}^2 - ${R-r}^2} = \\sqrt{${(R+r)**2-(R-r)**2}} = ${d}\\) cm, soit \\(2\\sqrt{${r} \\cdot ${R}}\\).`};}},








{t:"Portrait",titre:"Jean-Robert Argand, le Genevois des nombres imaginaires",lien:"Théorème de Pythagore",ids:["pyth","repere","cplxalg"],need:["pyth"],
txt:"En 1806, un Genevois installé à Paris, Jean-Robert Argand, qui tient une librairie, publie à ses frais, et sans y mettre son nom, un petit livre : <i>Essai sur une manière de représenter les quantités imaginaires dans les constructions géométriques</i>. Son idée : un nombre « imaginaire » comme 3 + 4i peut être vu comme un point du plan, ou comme une flèche partant de l'origine ; multiplier par i revient alors à tourner d'un quart de tour. On ne découvre l'auteur que quelques années plus tard ; on parle aujourd'hui du « plan d'Argand ». La longueur de la flèche se calcule avec Pythagore : pour 3 + 4i, elle vaut 5.",
fig:()=>svg(300,130,`<line x1="60" y1="110" x2="260" y2="110" class="f-line"/><line x1="80" y1="125" x2="80" y2="8" class="f-line"/><line x1="80" y1="110" x2="170" y2="30" class="f-accent" stroke-width="2.5"/><circle cx="170" cy="30" r="4" class="f-head"/>${T(196,26,"3 + 4i",'font-size="13"')}<line x1="170" y1="30" x2="170" y2="110" class="f-line" stroke-dasharray="4 3"/>${T(125,124,"3",'font-size="12"')}${T(182,74,"4",'font-size="12"')}${T(112,64,"5",'font-size="13"')}`,"le nombre 3 + 4i comme une flèche dans le plan"),
ex:()=>{const[a0,b,c]=pk([[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]),a=pk([1,-1])*a0;
return{q:`Dans le plan d'Argand, le nombre \\(${a} + ${b}i\\) est le point de coordonnées \\((${a} ; ${b})\\). À quelle distance de l'origine se trouve-t-il ?`,value:c,
sol:`\\(\\sqrt{(${a})^2 + ${b}^2} = \\sqrt{${a0*a0} + ${b*b}} = \\sqrt{${c*c}} = ${c}\\).`};}},
{t:"Portrait",titre:"Ludwig Schläfli et les solides de la quatrième dimension",lien:"Puissances",ids:["puiss","solides"],need:["puiss"],
txt:"Ludwig Schläfli (1814–1895), né dans le canton de Berne, est d'abord instituteur à Thoune, puis professeur à l'Université de Berne. Vers 1852, il fait l'inventaire complet des solides réguliers en toutes dimensions : en dimension 3, il y en a 5 (dont le cube et le tétraèdre) ; en dimension 4, il en trouve 6 ; à partir de la dimension 5, il n'en reste que 3. Son grand mémoire, jugé trop long par les revues de l'époque, ne paraît qu'en 1901, après sa mort. Le « cube » de dimension 4, l'hypercube, a 16 sommets et 32 arêtes.",
fig:()=>svg(300,130,`<rect x="90" y="20" width="90" height="90" class="f-line" fill="none"/><rect x="125" y="45" width="40" height="40" class="f-line" fill="none"/>${[[90,20,125,45],[180,20,165,45],[90,110,125,85],[180,110,165,85]].map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="f-line"/>`).join("")}${[[90,20],[180,20],[90,110],[180,110],[125,45],[165,45],[125,85],[165,85]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" class="f-head"/>`).join("")}${T(240,60,"cube :",'font-size="12"')}${T(240,78,"8 sommets",'font-size="12"')}`,"un cube dessiné en perspective, première étape vers l'hypercube"),
ex:()=>{const n=ri(4,7),S=2**n,A=(S*n)/ 2;
return{q:`Un segment a 2 sommets, un carré 4, un cube 8 : à chaque dimension, le nombre de sommets double. Le « cube » de dimension ${n} a donc \\(2^{${n}}\\) sommets, et chaque sommet est relié à ${n} arêtes. Combien d'arêtes a-t-il ?`,value:A,
sol:`\\(\\frac{2^{${n}} \\cdot ${n}}{2} = \\frac{${S} \\cdot ${n}}{2} = ${A}\\) (on divise par 2 car chaque arête relie deux sommets). Pour le cube : \\(\\frac{8 \\cdot 3}{2} = 12\\).`};}},
{t:"Portrait",titre:"Rudolf Wolf compte les taches du Soleil",lien:"Expressions littérales",ids:["valnum","prio"],
txt:"En 1848, l'astronome zurichois Rudolf Wolf invente un indice pour mesurer l'activité du Soleil : on compte les groupes de taches, g, et le nombre total de taches, f, puis on calcule R = 10g + f. En rassemblant les observations faites depuis le XVIII<sup>e</sup> siècle, il montre que l'activité du Soleil suit un cycle d'environ 11 ans. Wolf dirige ensuite l'observatoire fédéral de Zurich. Son indice est toujours calculé chaque jour, aujourd'hui par l'Observatoire royal de Belgique, et sert par exemple à prévoir les perturbations des satellites.",
fig:()=>svg(300,120,`<circle cx="150" cy="60" r="50" class="f-fill2"/>${[[125,45],[131,49],[127,54],[170,70],[176,66],[162,35]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" class="f-head"/>`).join("")}${T(150,116,"R = 10 · 3 + 6 = 36",'font-size="12"')}`,"le Soleil avec trois groupes de taches"),
ex:()=>{const g=ri(2,12),f=ri(g+3,90);
return{q:`Ce jour-là, on observe ${g} groupes de taches et ${f} taches en tout. Que vaut l'indice de Wolf, R = 10g + f ?`,value:10*g+f,
sol:`\\(R = 10 \\cdot ${g} + ${f} = ${10*g} + ${f} = ${10*g+f}\\).`};}},
{t:"Anecdote",titre:"L'horloge des gares suisses",lien:"Proportionnalité et angles",ids:["prop","angtri"],sys:"CH",need:["prop"],
txt:"L'horloge des gares suisses a été dessinée en 1944 par Hans Hilfiker, ingénieur aux CFF. En 1953, il y ajoute la trotteuse rouge en forme de palette, comme celle que lève le chef de gare pour donner le départ d'un train. Sa particularité : la trotteuse fait le tour du cadran en environ 58 secondes, puis s'arrête un instant sur le 12 en attendant le signal de l'horloge mère, qui fait avancer d'un coup toutes les aiguilles des minutes du réseau. Toutes les horloges d'une gare indiquent ainsi exactement la même minute.",
fig:()=>{let g=`<circle cx="150" cy="62" r="52" class="f-soft"/>`;for(let k=0;k<12;k++){const a=(k*Math.PI)/ 6;g+=`<line x1="${f1(150+44*Math.sin(a))}" y1="${f1(62-44*Math.cos(a))}" x2="${f1(150+50*Math.sin(a))}" y2="${f1(62-50*Math.cos(a))}" class="f-line" stroke-width="3"/>`;}
return svg(300,124,g+`<line x1="150" y1="62" x2="150" y2="22" class="f-line" stroke-width="4"/><line x1="150" y1="62" x2="176" y2="77" class="f-line" stroke-width="5"/><line x1="150" y1="62" x2="${f1(150-36*Math.sin(1))}" y2="${f1(62+36*Math.cos(1))}" class="f-accent" stroke-width="2"/><circle cx="${f1(150-36*Math.sin(1))}" cy="${f1(62+36*Math.cos(1))}" r="6" class="f-accent"/>`,"cadran d'horloge de gare avec la trotteuse à palette");},
ex:()=>{const h=ri(1,11),m=pk([0,10,20,30,40,50]),H=30*h+m/ 2,M=6*m,e=Math.abs(H-M),v=e>180?360-e:e;
return{q:`À ${h} h ${m?m:"00"}, quel angle (le plus petit, en degrés) forment l'aiguille des heures et celle des minutes ? (En une minute, l'aiguille des minutes tourne de 6° et celle des heures de 0,5° ; à midi, les deux sont sur le 12.)`,value:v,
sol:`Aiguille des minutes : \\(${m} \\cdot 6 = ${M}\\)°. Aiguille des heures : \\(${h} \\cdot 30 + ${m} \\cdot 0{,}5 = ${H}\\)°. Écart : \\(${e}\\)°${e>180?`, plus grand qu'un demi-tour : \\(360 - ${e} = ${v}\\)°`:""}.`};}},
{t:"Événement",titre:"2016 : le tunnel de base du Saint-Gothard",lien:"Vitesse, distance, durée",ids:["vitesse"],sys:"CH",need:["vitesse"],
txt:"Le 1<sup>er</sup> juin 2016, la Suisse inaugure le tunnel de base du Saint-Gothard : 57 km sous les Alpes, le plus long tunnel ferroviaire du monde, avec par endroits plus de 2'000 m de roche au-dessus. Les tubes ont été creusés depuis plusieurs chantiers à la fois, qui devaient se rejoindre exactement au même endroit. Grâce aux mesures des géomètres, lors du percement principal, le 15 octobre 2010, l'écart entre les deux galeries n'était que de 8 cm à l'horizontale et de 1 cm en hauteur. Les trains de voyageurs le traversent en une vingtaine de minutes.",
fig:()=>svg(300,120,`<path d="M10 100 L70 50 L110 70 L160 18 L210 60 L250 40 L290 100 Z" class="f-soft"/><rect x="30" y="92" width="240" height="10" rx="5" class="f-fill2"/>${T(150,116,"57 km",'font-size="13"')}`,"montagne et tunnel de 57 km"),
ex:()=>{const[v,t]=pk([[114,30],[171,20],[190,18],[228,15]]);
return{q:`Un train traverse les 57 km du tunnel à la vitesse moyenne de ${v} km/h. Combien de minutes dure la traversée ?`,value:t,
sol:`\\(t = \\frac{57}{${v}}\\) h \\(= \\frac{57 \\cdot 60}{${v}}\\) min \\(= \\frac{${tm(57*60)}}{${v}} = ${t}\\) min.`};}},
{t:"Événement",titre:"1995 : deux Genevois trouvent une planète autour d'une autre étoile",lien:"Nombres décimaux",ids:["decmul"],
txt:"En octobre 1995, deux astronomes de l'Observatoire de Genève, Michel Mayor et Didier Queloz, annoncent la découverte de la première planète tournant autour d'une étoile semblable au Soleil : 51 Pegasi b. Ils ne la voient pas : depuis l'Observatoire de Haute-Provence, ils mesurent le minuscule va-et-vient de l'étoile, tirée tantôt d'un côté, tantôt de l'autre par sa planète. Surprise : cette planète géante fait le tour de son étoile en 4,23 jours seulement. Ils reçoivent le prix Nobel de physique en 2019 ; on connaît aujourd'hui plus de 5'000 planètes hors du système solaire.",
fig:()=>svg(300,120,`<circle cx="150" cy="60" r="16" class="f-head"/><ellipse cx="150" cy="60" rx="70" ry="26" class="f-line" fill="none" stroke-dasharray="4 3"/><circle cx="220" cy="60" r="7" class="f-fill2"/>${T(150,112,"un tour en 4,23 jours",'font-size="12"')}`,"une planète en orbite serrée autour de son étoile"),
ex:()=>{const k=pk([1,2,3,5]),h=r2(4.23*24*k,2);
return{q:`51 Pegasi b fait le tour de son étoile en 4,23 jours. Combien d'heures lui faut-il pour faire ${k===1?"un tour":k+" tours"} ?`,value:h,
sol:`${k===1?"":`\\(${k} \\cdot 4{,}23 = ${dec(4.23*k)}\\) jours ; `}\\(${dec(4.23*k)} \\cdot 24 = ${dm(h)}\\) heures.`};}},
{t:"Événement",titre:"2012 : le boson de Higgs et les « 5 sigma »",lien:"Notation scientifique",ids:["sci","proba"],need:["sci"],
txt:"Le 4 juillet 2012, au CERN, près de Genève, deux équipes de plusieurs milliers de physiciens annoncent la découverte du boson de Higgs, une particule prédite dès 1964. Pour parler de découverte, les physiciens exigent un signal à « 5 sigma » : la probabilité qu'un tel excès apparaisse par simple hasard doit être d'environ 1 chance sur 3,5 millions. C'est une affaire de statistiques autant que de physique : il a fallu trier des milliards de collisions produites dans l'anneau souterrain de 27 km. François Englert et Peter Higgs reçoivent le prix Nobel de physique en 2013.",
fig:()=>{const B=[30,27,25,22,21,26,34,24,18,16,14];return svg(300,120,`${B.map((h,i)=>`<rect x="${30+i*22}" y="${100-h*2.4}" width="18" height="${f1(h*2.4)}" class="${i===6?"f-accent":"f-fill2"}"/>`).join("")}<line x1="24" y1="100" x2="276" y2="100" class="f-line"/>${T(173,14,"excès",'font-size="12"')}`,"histogramme avec un petit excès au milieu");},
ex:()=>{const[lab,N,n]=pk([["1 chance sur 3,5 millions (5 sigma)",3500000,-7],["1 chance sur 31'600 (4 sigma)",31600,-5],["1 chance sur 740 (3 sigma)",740,-3]]),p=1/ N,a=p/ 10**n;
return{q:`Écris la probabilité « ${lab} » en notation scientifique \\(a \\cdot 10^{n}\\), avec \\(1 \\le a \\lt 10\\). Que vaut l'exposant \\(n\\) ?`,value:n,
sol:`\\(\\frac{1}{${tm(N)}} \\approx ${dec(a,2)} \\cdot 10^{${n}}\\) : la virgule est déplacée de ${-n} rangs. Donc \\(n = ${n}\\).`};}},
{t:"Événement",titre:"2016 : le tour du monde de Solar Impulse",lien:"Vitesse, distance, durée",ids:["vitesse"],need:["vitesse"],
txt:"Le 26 juillet 2016, l'avion solaire Solar Impulse 2 se pose à Abu Dhabi : les Suisses Bertrand Piccard et André Borschberg, qui se sont relayés aux commandes, viennent de faire le tour du monde sans une goutte de carburant, sur plus de 40'000 km. L'avion a l'envergure d'un gros avion de ligne (72 m) mais ne pèse que 2,3 tonnes ; ses 17'248 cellules solaires rechargent les batteries le jour pour pouvoir voler la nuit. Sa plus longue étape, du Japon à Hawaï, a duré près de 118 heures sans escale, avec un seul pilote à bord.",
fig:()=>svg(300,110,`<circle cx="250" cy="26" r="14" class="f-accent"/><rect x="40" y="52" width="200" height="8" rx="3" class="f-fill2"/><rect x="128" y="44" width="24" height="26" rx="6" class="f-head"/>${T(140,92,"72 m d'envergure",'font-size="12"')}`,"avion solaire aux très longues ailes"),
ex:()=>{const v=pk([45,50,60,72]),t=pk([8,10,12,20,25]),d=v*t;
return{q:`Une étape de ${mil(d)} km a duré ${t} heures. Quelle a été la vitesse moyenne de l'avion, en km/h ?`,value:v,
sol:`\\(v = \\frac{d}{t} = \\frac{${tm(d)}}{${t}} = ${v}\\) km/h, à peu près la vitesse d'une voiture sur la route.`};}},
{t:"Portrait",titre:"Hugo Duminil-Copin et le café qui percole",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"Le Français Hugo Duminil-Copin, professeur à l'IHES, près de Paris, et à l'Université de Genève, reçoit la médaille Fields en 2022, à 36 ans. Il étudie la percolation : comment un liquide trouve son chemin à travers un milieu plein de trous, comme l'eau à travers le café moulu. On modélise le milieu par un grand quadrillage dont chaque passage est ouvert au hasard, avec une probabilité p. Il a démontré qu'il existe un seuil très net : en dessous, le liquide reste bloqué ; au-dessus, il traverse tout. Ces modèles servent aussi pour les feux de forêt ou la propagation d'une épidémie.",
fig:()=>{let g="";for(let i=0;i<6;i++)for(let j=0;j<9;j++){const o=(i*7+j*3+i*j)%5<3;if(j<8)g+=`<line x1="${50+j*25}" y1="${16+i*18}" x2="${75+j*25}" y2="${16+i*18}" class="${o?"f-line":"f-soft"}" stroke-width="${o?2.5:1}"/>`;}
return svg(300,120,g,"quadrillage dont certains passages sont ouverts");},
ex:()=>{const[p,n,v]=pk([[0.5,3,0.125],[0.5,4,0.0625],[0.9,2,0.81],[0.8,3,0.512],[0.6,2,0.36],[0.7,2,0.49]]);
return{q:`Chaque passage est ouvert avec une probabilité de ${dec(p,1).replace("{,}",",")}, indépendamment des autres. Quelle est la probabilité qu'un chemin de ${n} passages à la suite soit entièrement ouvert ?`,value:v,proba:true,
sol:`On multiplie : \\(${dec(p,1)}^{${n}} = ${dec(v,4)}\\).`};}},
{t:"Portrait",titre:"Yvonne Choquet-Bruhat et les ondes gravitationnelles",lien:"Vitesse et notation scientifique",ids:["vitesse","sci"],need:["vitesse","sci"],
txt:"En 1952, la Française Yvonne Choquet-Bruhat (1923–2025) démontre que les équations de la relativité générale d'Einstein permettent, en principe, de calculer l'évolution de l'espace-temps à partir de son état à un instant donné : un résultat fondateur pour toute la physique des trous noirs et des ondes gravitationnelles. En 1979, elle est la première femme élue membre de l'Académie des sciences. Le 14 septembre 2015, deux détecteurs américains éloignés d'environ 3'000 km captent une onde gravitationnelle venue de la fusion de deux trous noirs : le signal arrive dans l'un 7 millièmes de seconde avant l'autre, car ces ondes voyagent à la vitesse de la lumière.",
fig:()=>{let g="";for(let k=0;k<4;k++)g+=`<circle cx="150" cy="60" r="${14+k*16}" class="f-line" fill="none" opacity="${1-k*0.2}"/>`;
return svg(300,120,g+`<circle cx="144" cy="60" r="6" class="f-head"/><circle cx="156" cy="60" r="6" class="f-head"/>`,"ondes qui partent de deux trous noirs");},
ex:()=>{const[d,t]=pk([[1500,5],[2100,7],[2400,8],[3000,10],[3300,11]]);
return{q:`La lumière, comme les ondes gravitationnelles, parcourt environ 300'000 km par seconde. Combien de millisecondes (millièmes de seconde) lui faut-il pour parcourir ${mil(d)} km ?`,value:t,
sol:`\\(t = \\frac{${tm(d)}}{300\\text{'}000}\\) s \\(= ${dec(t/ 1000,3)}\\) s \\(= ${t}\\) ms.`};}},









{t:"Portrait",titre:"Nicolas Chuquet nomme les très grands nombres",lien:"Puissances",ids:["puiss","sci"],need:["puiss"],
txt:"En 1484, Nicolas Chuquet, un médecin parisien installé à Lyon, achève un manuscrit d'arithmétique, le <i>Triparty en la science des nombres</i>. Il y propose des noms pour les très grands nombres : un « byllion » vaut un million de millions, un « tryllion » un million de byllions, et ainsi de suite. Il écrit aussi des exposants nuls et négatifs, très en avance sur son temps. En français, on suit toujours son système : un billion vaut 10<sup>12</sup> et un trillion 10<sup>18</sup> ; l'anglais, lui, a pris l'habitude d'appeler <i>billion</i> notre milliard.",
fig:()=>svg(300,110,`${[["million","10⁶"],["billion","10¹²"],["trillion","10¹⁸"]].map(([a,b],i)=>`<rect x="${18+i*92}" y="24" width="84" height="52" rx="8" class="f-soft"/>${T(60+i*92,46,a,'font-size="13"')}${T(60+i*92,66,b,'font-size="14"')}`).join("")}${T(150,100,"chaque nom : un million de fois le précédent",'font-size="12"')}`,"million, billion, trillion et leurs puissances de 10"),


ex:()=>{const[lab,n,s]=pk([["un billiard (mille billions)",15,"10^3 \\cdot 10^{12} = 10^{15}"],["un trilliard (mille trillions)",21,"10^3 \\cdot 10^{18} = 10^{21}"],
["un quadrillion (un million de trillions)",24,"10^6 \\cdot 10^{18} = 10^{24}"],["un quadrilliard (mille quadrillions)",27,"10^3 \\cdot 10^{24} = 10^{27}"]]);
return{q:`Écris ${lab} sous la forme \\(10^n\\). Que vaut \\(n\\) ?`,value:n,sol:`\\(${s}\\) : on additionne les exposants.`};}},
{t:"Anecdote",titre:"La tour d'Hanoï et sa fausse légende",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1883, un certain « N. Claus de Siam » vend un casse-tête : trois tiges et une pile de disques de tailles décroissantes, à déplacer d'une tige à une autre, un disque à la fois, sans jamais poser un disque sur un plus petit. Derrière ce nom se cache le mathématicien français Édouard Lucas (c'est l'anagramme de « Lucas d'Amiens »). Pour vendre son jeu, il invente une légende : dans un temple, des prêtres déplaceraient 64 disques d'or, et le monde finirait quand ils auraient terminé. La légende est inventée, mais le calcul est juste : il faut au minimum 2<sup>64</sup> − 1 déplacements, soit plus de 500 milliards d'années à raison d'un par seconde.",
fig:()=>svg(300,110,`<line x1="20" y1="96" x2="280" y2="96" class="f-line"/>${[60,150,240].map((x)=>`<line x1="${x}" y1="24" x2="${x}" y2="96" class="f-line" stroke-width="3"/>`).join("")}${[70,54,38,22].map((w,i)=>`<rect x="${60-w/ 2}" y="${84-i*12}" width="${w}" height="11" rx="4" class="f-fill2"/>`).join("")}`,"tour d'Hanoï à quatre disques"),
ex:()=>{const n=ri(4,10),L=[1];for(let k=2;k<=n;k++)L.push(2*L[k-2]+1);
return{q:`Il faut 1 déplacement pour 1 disque, 3 pour 2 disques, 7 pour 3 disques : chaque disque de plus double le nombre et ajoute 1. Combien de déplacements faut-il au minimum pour une tour de ${n} disques ?`,value:2**n-1,
sol:`${L.map((v,i)=>`${i+1} disque${i?"s":""} : ${mil(v)}`).join(" ; ")}. C'est \\(2^{${n}} - 1 = ${tm(2**n-1)}\\).`};}},
{t:"Anecdote",titre:"Nicolas Bourbaki, le mathématicien qui n'existe pas",lien:"Ensembles",ids:["ensembles","proba"],
txt:"Nicolas Bourbaki a publié des dizaines de livres de mathématiques… sans jamais exister. Derrière ce nom se cache un groupe de jeunes mathématiciens, surtout français, réunis dès 1934–1935 autour d'André Weil, Henri Cartan ou Jean Dieudonné, pour réécrire toutes les mathématiques à partir de la notion d'ensemble. Le nom est emprunté à un général français du XIX<sup>e</sup> siècle. Les membres restent anonymes et quittent le groupe à 50 ans. On doit à l'un d'eux, André Weil, le symbole ∅ de l'ensemble vide. Le groupe existe toujours et organise un séminaire à Paris.",
fig:()=>svg(300,120,`<circle cx="120" cy="60" r="44" class="f-fill2" opacity=".7"/><circle cx="180" cy="60" r="44" class="f-fill2" opacity=".7"/>${T(100,64,"A",'font-size="15"')}${T(200,64,"B",'font-size="15"')}${T(150,64,"A ∩ B",'font-size="12"')}`,"deux ensembles qui se chevauchent"),
ex:()=>{let N,a,b,c;do{N=ri(20,28);a=ri(8,15);b=ri(6,14);c=ri(2,Math.min(a,b)-1);}while(a+b-c>N);
return{q:`Dans une classe de ${N} élèves, ${a} font du sport en club, ${b} font de la musique et ${c} font les deux. Combien d'élèves font au moins l'une des deux activités ?`,value:a+b-c,
sol:`En additionnant ${a} et ${b}, on compte deux fois les ${c} élèves qui font les deux : \\(${a} + ${b} - ${c} = ${a+b-c}\\). (Les ${N-a-b+c} autres ne font ni l'un ni l'autre.)`};}},
{t:"Anecdote",titre:"La règle de L'Hôpital… trouvée par Bernoulli",lien:"Limites et dérivées",ids:["limites","derivregles"],need:["limites","derivregles","nbderive"],
txt:"En 1691, le jeune Bâlois Jean (Johann) Bernoulli enseigne à Paris le tout nouveau calcul infinitésimal au marquis de L'Hôpital. À partir de 1694, le marquis lui verse une pension en échange du droit d'utiliser ses découvertes comme il le souhaite. En 1696, L'Hôpital publie le premier manuel de calcul différentiel, l'<i>Analyse des infiniment petits</i>, avec une règle pour calculer les limites de la forme « 0/0 », qu'on appelle depuis la règle de L'Hôpital : on remplace le numérateur et le dénominateur par leurs dérivées. Bernoulli s'en plaint après la mort du marquis ; leurs lettres, publiées au XX<sup>e</sup> siècle, lui ont donné raison.",
fig:()=>svg(300,110,`${T(150,40,"lim  f(x) / g(x)  =  lim  f′(x) / g′(x)",'font-size="15"')}${T(150,76,"quand f(a) = g(a) = 0",'font-size="13"')}`,"énoncé de la règle de L'Hôpital"),
ex:()=>{const a=ri(2,9),k=pk([2,3]);
return{q:`Calcule \\(\\displaystyle\\lim_{x \\to ${a}} \\frac{x^${k} - ${tm(a**k)}}{x - ${a}}\\) (forme « 0/0 »).`,value:k*a**(k-1),
sol:`Règle de L'Hôpital : \\(\\frac{${k}x^{${k-1}}}{1}\\) en \\(x = ${a}\\) donne \\(${k} \\cdot ${a}^{${k-1}} = ${k*a**(k-1)}\\). (Ou : \\(x^${k} - ${tm(a**k)} = (x - ${a})(${k===2?`x + ${a}`:`x^2 + ${a}x + ${a*a}`})\\).)`};}},
{t:"Anecdote",titre:"Le paradoxe de Saint-Pétersbourg",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"En 1713, le Bâlois Nicolas Bernoulli propose un jeu étrange. On lance une pièce équilibrée jusqu'à obtenir « pile ». Si pile sort au 1<sup>er</sup> lancer, on gagne 2 écus ; au 2<sup>e</sup>, 4 écus ; au 3<sup>e</sup>, 8 écus, et ainsi de suite en doublant. Combien faudrait-il accepter de payer pour jouer ? Le calcul du gain moyen donne… l'infini, car chaque lancer possible rapporte en moyenne 1 écu. Pourtant, personne ne paierait bien cher. Son cousin Daniel Bernoulli propose une explication en 1738, dans un article publié à Saint-Pétersbourg : 1'000 écus de plus comptent beaucoup moins pour un riche que pour un pauvre.",
fig:()=>svg(300,110,`${[1,2,3,4,5].map((k)=>`<circle cx="${30+k*44}" cy="40" r="17" class="f-soft"/>${T(30+k*44,45,k<5?"F":"P",'font-size="14"')}`).join("")}${T(150,86,"pile au 5e lancer : 2⁵ = 32 écus",'font-size="13"')}`,"quatre faces puis pile"),
ex:()=>{const n=ri(5,30);
return{q:`La banque ne peut pas payer au-delà du ${n}<sup>e</sup> lancer : si pile n'est pas sorti après ${n} lancers, on ne gagne rien. Pile au \\(k\\)<sup>e</sup> lancer (probabilité \\(\\frac{1}{2^k}\\)) rapporte \\(2^k\\) écus. Quel est alors le gain moyen, en écus ?`,value:n,
sol:`Chaque lancer possible apporte \\(\\frac{1}{2^k} \\cdot 2^k = 1\\) écu au gain moyen : \\(1 + 1 + \\dots + 1 = ${n}\\) écus. Sans limite, la somme n'a pas de fin.`};}},
{t:"Portrait",titre:"Benoît Mandelbrot invente les fractales",lien:"Puissances et relatifs",ids:["puiss","rel"],need:["puiss"],
txt:"Benoît Mandelbrot (1924–2010), né à Varsovie et formé en France, fait l'essentiel de sa carrière chez IBM, aux États-Unis. En 1967, il pose une question simple : quelle est la longueur de la côte de la Grande-Bretagne ? Réponse : tout dépend de la règle ; plus elle est petite, plus elle suit les moindres recoins et plus la côte paraît longue. En 1975, il invente le mot « fractale » pour ces formes qui se ressemblent à toutes les échelles. En 1980, il fait dessiner par ordinateur l'ensemble qui porte son nom, obtenu en répétant un calcul tout simple : élever au carré, puis ajouter un nombre c.",
fig:()=>{let g="";for(let i=0;i<60;i++)for(let j=0;j<40;j++){const cr=-2.1+i*0.045,ci=-1.1+j*0.055;let x=0,y=0,k=0;while(k<30&&x*x+y*y<4){[x,y]=[x*x-y*y+cr,2*x*y+ci];k++;}if(k===30)g+=`<rect x="${60+i*3}" y="${4+j*3}" width="3" height="3" class="f-head"/>`;}
return svg(300,128,g,"l'ensemble de Mandelbrot dessiné point par point");},
ex:()=>{const c=pk([1,2,3,-2,-1]),u=[0];for(let k=0;k<3;k++)u.push(u[k]**2+c);
return{q:`On part de \\(u_0 = 0\\) et on répète \\(u_{n+1} = u_n^2 + c\\) avec \\(c = ${c}\\). Que vaut \\(u_3\\) ?`,value:u[3],
sol:`\\(u_1 = 0^2 ${c<0?"- "+-c:"+ "+c} = ${u[1]}\\) ; \\(u_2 = ${u[1]<0?`(${u[1]})`:u[1]}^2 ${c<0?"- "+-c:"+ "+c} = ${u[2]}\\) ; \\(u_3 = ${u[2]<0?`(${u[2]})`:u[2]}^2 ${c<0?"- "+-c:"+ "+c} = ${u[3]}\\).${Math.abs(u[3])>4?" Les valeurs s'envolent : c n'est pas dans l'ensemble.":" Les valeurs restent petites : c est dans l'ensemble."}`};}},
{t:"Événement",titre:"Perelman refuse le million",lien:"Solides",ids:["solides"],need:["solides"],
txt:"En 1904, Henri Poincaré pose une question sur les formes à trois dimensions : si, dans un espace fini et sans bord, tout lasso peut se resserrer jusqu'à un point, cet espace est-il forcément une « sphère » déformée ? En 2000, la question figure parmi les sept « problèmes du millénaire », dotés chacun d'un prix d'un million de dollars. En 2002 et 2003, le Russe Grigori Perelman publie sa solution… simplement sur internet. Il refuse la médaille Fields en 2006, puis le prix d'un million en 2010. C'est à ce jour le seul des sept problèmes qui a été résolu. Sur une bouée (un tore), au contraire, un lasso passé dans le trou ne peut pas se resserrer.",
fig:()=>svg(300,120,`<ellipse cx="150" cy="60" rx="110" ry="46" class="f-fill2"/><ellipse cx="150" cy="56" rx="40" ry="12" class="f-soft"/><ellipse cx="72" cy="60" rx="18" ry="34" class="f-accent" fill="none" stroke-width="2"/>`,"un tore avec un lasso passé dans le trou"),
ex:()=>{const a=ri(3,8),b=ri(3,8);
return{q:`On quadrille une bouée (un tore) avec ${a} anneaux de ${b} cases chacun. Il y a alors ${a*b} sommets et ${a*b} faces. Sur un tore, \\(S - A + F = 0\\) (et non 2 comme pour un cube). Combien y a-t-il d'arêtes ?`,value:2*a*b,
sol:`\\(${a*b} - A + ${a*b} = 0\\), donc \\(A = ${2*a*b}\\). Cette différence avec la sphère est justement ce qu'étudient Poincaré et Perelman.`};}},
{t:"Événement",titre:"2016 : une machine bat un champion de go",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En mars 2016, à Séoul, le programme AlphaGo, de l'entreprise DeepMind, bat par 4 parties à 1 le champion coréen Lee Sedol au jeu de go. Beaucoup de spécialistes pensaient qu'il faudrait encore une dizaine d'années : le go se joue sur 19 × 19 = 361 intersections, et le nombre de positions possibles, environ 2 · 10<sup>170</sup>, dépasse de très loin le nombre d'atomes de l'Univers. Impossible de tout calculer : AlphaGo a appris en jouant des millions de parties, notamment contre lui-même. Son 37<sup>e</sup> coup de la 2<sup>e</sup> partie, jugé d'abord absurde par les commentateurs, est resté célèbre.",
fig:()=>{let g="";for(let k=0;k<7;k++)g+=`<line x1="96" y1="${12+k*16}" x2="192" y2="${12+k*16}" class="f-line"/><line x1="${96+k*16}" y1="12" x2="${96+k*16}" y2="108" class="f-line"/>`;
return svg(300,120,g+[[2,2,1],[3,2,0],[3,3,1],[4,2,1],[2,4,0],[4,4,0]].map(([i,j,n])=>`<circle cx="${96+i*16}" cy="${12+j*16}" r="7" class="${n?"f-head":"f-soft"}" stroke="currentColor"/>`).join(""),"plateau de go avec quelques pierres");},
ex:()=>{const[lab,k]=pk([["2 × 2",4],["2 × 3",6],["3 × 3",9]]);
return{q:`Sur un mini-plateau de ${lab} (${k} intersections), chaque intersection est vide, noire ou blanche. Combien de dispositions différentes peut-on obtenir, au maximum ?`,value:3**k,
sol:`3 possibilités par intersection : \\(3^{${k}} = ${tm(3**k)}\\). Pour 361 intersections : \\(3^{361}\\), un nombre de 173 chiffres.`};}},
{t:"Événement",titre:"2019 : la première image d'un trou noir",lien:"Notation scientifique",ids:["sci","puiss"],need:["sci"],
txt:"Le 10 avril 2019, le réseau de radiotélescopes Event Horizon Telescope dévoile la première image d'un trou noir : celui du centre de la galaxie M87, à 55 millions d'années-lumière, 6,5 milliards de fois plus lourd que le Soleil. Huit observatoires répartis sur la Terre ont observé ensemble, comme un télescope géant de la taille de la planète. Il a fallu des algorithmes pour reconstituer une image à partir de mesures très incomplètes ; l'informaticienne américaine Katie Bouman, qui a contribué à les mettre au point, est devenue le visage de cette prouesse. En 2022, l'équipe publie l'image du trou noir du centre de notre propre galaxie.",
fig:()=>svg(300,120,`<circle cx="150" cy="60" r="44" class="f-accent" fill="none" stroke-width="14" opacity=".8"/><circle cx="150" cy="60" r="30" class="f-head"/>`,"anneau lumineux autour d'une ombre noire"),
ex:()=>{const[lab,a,e,m,n]=pk([["55 millions","5{,}5",7,"5{,}2",20],["27'000","2{,}7",4,"2{,}55",17]]);
return{q:`Une année-lumière vaut environ \\(9{,}46 \\cdot 10^{12}\\) km. Le trou noir est à ${lab} d'années-lumière${lab==="27'000"?" (celui de notre galaxie)":""}. Écris cette distance en km en notation scientifique \\(a \\cdot 10^{n}\\) (avec \\(1 \\le a \\lt 10\\)). Que vaut \\(n\\) ?`.replace("27'000 d'années","27'000 années"),value:n,
sol:`\\(${a} \\cdot 10^{${e}} \\cdot 9{,}46 \\cdot 10^{12} \\approx ${dec(+a.replace("{,}",".")*9.46,1)} \\cdot 10^{${e+12}} \\approx ${m} \\cdot 10^{${n}}\\) km.`};}},
{t:"Événement",titre:"2016 : la plus longue démonstration du monde",lien:"Théorème de Pythagore",ids:["pyth"],need:["pyth"],
txt:"Dans les années 1980, le mathématicien américain Ronald Graham pose une question : peut-on colorier chaque nombre entier en rouge ou en bleu sans qu'aucun triplet de Pythagore (comme 3, 4, 5, avec 3² + 4² = 5²) soit entièrement d'une seule couleur ? En 2016, trois informaticiens, Marijn Heule, Oliver Kullmann et Victor Marek, répondent : c'est possible pour les nombres de 1 à 7'824, mais impossible dès qu'on va jusqu'à 7'825. Leur preuve, produite et vérifiée par ordinateur, occupe 200 téraoctets : aucun humain ne pourra jamais la lire en entier.",
fig:()=>svg(300,110,`${[3,4,5,6,8,10].map((v,i)=>`<circle cx="${40+i*44}" cy="44" r="17" class="${[0,3,5].includes(i)?"f-head":"f-fill2"}"/>${T(40+i*44,49,v,'font-size="14" class="f-accent f-txt"')}`).join("")}${T(150,94,"3² + 4² = 5²   et   6² + 8² = 10²",'font-size="13"')}`,"nombres coloriés en deux couleurs"),
ex:()=>{const[a,b,c]=pk([[20,21,29],[12,35,37],[9,40,41],[28,45,53],[11,60,61],[33,56,65],[16,63,65],[48,55,73],[13,84,85],[36,77,85],[39,80,89],[65,72,97]]);
return{q:`Trouve le nombre \\(c\\) tel que \\(${a}, ${b}, c\\) soit un triplet de Pythagore : \\(${a}^2 + ${b}^2 = c^2\\).`,value:c,
sol:`\\(${a}^2 + ${b}^2 = ${tm(a*a)} + ${tm(b*b)} = ${tm(c*c)} = ${c}^2\\), donc \\(c = ${c}\\).`};}},
{t:"Événement",titre:"2019 : 42, somme de trois cubes",lien:"Puissances et relatifs",ids:["puiss","rel"],need:["puiss"],
txt:"Quels nombres entiers peut-on écrire comme somme de trois cubes, positifs ou négatifs ? Par exemple, 29 = 3³ + 1³ + 1³. On sait que c'est impossible pour certains nombres, comme 4 ou 5 ; pour les autres, il faut trouver les cubes, parfois immenses. En 2019, Andrew Booker et Andrew Sutherland trouvent enfin trois nombres de 17 chiffres dont les cubes ont pour somme 42, le dernier nombre inférieur à 100 qui résistait. Le calcul a utilisé des centaines de milliers d'ordinateurs prêtés par des particuliers. 42 est aussi, dans un célèbre roman de science-fiction, « la réponse à la grande question sur la vie, l'Univers et le reste ».",
fig:()=>svg(300,110,`${T(150,46,"42 = a³ + b³ + c³",'font-size="20"')}${T(150,80,"a, b, c : trois nombres de 17 chiffres",'font-size="12"')}`,"42 égale la somme de trois cubes"),
ex:()=>{const[a,b,c]=pk([[2,2,-1],[3,-2,-2],[4,4,-5],[5,-3,-4],[6,-5,-3],[7,-6,-4],[3,3,-4]]),P=(x)=>(x<0?`(${x})`:x),v=a**3+b**3+c**3;
return{q:`Calcule \\(${P(a)}^3 + ${P(b)}^3 + ${P(c)}^3\\).`,value:v,
sol:`\\(${[a,b,c].map((x)=>P(x**3)).join(" + ")} = ${v}\\).`};}},
{t:"Événement",titre:"2023 : le « chapeau », une tuile qui ne se répète jamais",lien:"Aires et fractions",ids:["fracmul","polyreg"],
txt:"En novembre 2022, David Smith, un retraité anglais passionné de puzzles, découpe dans du carton une forme étrange à 13 côtés, faite de 8 petits cerfs-volants. Il remarque qu'elle recouvre le plan sans trou, mais sans jamais former un motif qui se répète. Avec trois chercheurs, il démontre en mars 2023 que c'est le premier « einstein » (de l'allemand <i>ein Stein</i>, une seule pierre) : une tuile unique qui ne pave le plan que de façon non périodique. On l'a surnommée « le chapeau ». Les mathématiciens cherchaient une telle forme depuis plus de cinquante ans.",
fig:()=>{const H=[...Array(6)].map((_,k)=>[150+50*Math.cos((k*Math.PI)/ 3),60+50*Math.sin((k*Math.PI)/ 3)]);
const M=H.map((p,k)=>[(p[0]+H[(k+1)%6][0])/ 2,(p[1]+H[(k+1)%6][1])/ 2]);
return svg(300,120,`<polygon points="${H.map((p)=>p.map(f1).join(",")).join(" ")}" class="f-fill2"/>${M.map((m)=>`<line x1="150" y1="60" x2="${f1(m[0])}" y2="${f1(m[1])}" class="f-line"/>`).join("")}`,"hexagone découpé en six cerfs-volants");},
ex:()=>{const A=pk([12,18,24,30,36,48,60]);
return{q:`Un hexagone régulier d'aire ${A} cm² est découpé en 6 cerfs-volants identiques. Le « chapeau » est formé de 8 de ces cerfs-volants. Quelle est son aire, en cm² ?`,value:(8*A)/ 6,
sol:`Un cerf-volant : \\(${A} \\div 6 = ${A/ 6}\\) cm². Le chapeau : \\(8 \\cdot ${A/ 6} = ${(8*A)/ 6}\\) cm².`};}},











{t:"Événement",titre:"1994 : le code QR",lien:"Carrés",ids:["pow9","valnum"],
txt:"En 1994, l'ingénieur japonais Masahiro Hara, de l'entreprise Denso Wave, invente le code QR (pour <i>Quick Response</i>, « réponse rapide ») afin de suivre les pièces dans les usines automobiles : il le voulait plus rapide à lire qu'un code-barres et capable de contenir beaucoup plus d'informations. Le plus petit code QR (version 1) est une grille de 21 × 21 modules noirs ou blancs ; chaque version ajoute 4 modules par côté, jusqu'à la version 40 (177 × 177). Grâce à des calculs de correction d'erreurs, un code reste lisible même si jusqu'à 30 % de sa surface est abîmée ou cachée par un logo.",
fig:()=>{let g="";const F=(x,y)=>`<rect x="${x}" y="${y}" width="28" height="28" class="f-head"/><rect x="${x+4}" y="${y+4}" width="20" height="20" class="f-soft"/><rect x="${x+8}" y="${y+8}" width="12" height="12" class="f-head"/>`;
for(let i=0;i<21;i++)for(let j=0;j<21;j++)if((i*7+j*11+i*j)%3===0&&!((i<8&&j<8)||(i<8&&j>12)||(i>12&&j<8)))g+=`<rect x="${87+j*6}" y="${4+i*6}" width="6" height="6" class="f-head"/>`;
return svg(300,134,g+F(87,4)+F(87+13*6+2,4)+F(87,4+13*6+2),"un code QR de 21 sur 21 modules");},
ex:()=>{const v=ri(2,7),c=17+4*v;
return{q:`Combien de modules (petits carrés) compte un code QR de version ${v} ? (Version 1 : 21 × 21 ; chaque version ajoute 4 modules par côté.)`,value:c*c,
sol:`Côté : \\(21 + 4 \\cdot ${v-1} = ${c}\\) modules ; en tout \\(${c}^2 = ${tm(c*c)}\\) modules.`};}},
{t:"Anecdote",titre:"La clé cachée du code-barres",lien:"Calcul",ids:["prio","multdiv"],
txt:"Le 26 juin 1974, dans un supermarché de Troy, dans l'Ohio, un paquet de chewing-gums devient le premier article payé grâce à la lecture automatique d'un code-barres. En Europe, le code EAN à 13 chiffres suit en 1977. Le 13<sup>e</sup> chiffre est une clé de contrôle : on multiplie les 12 premiers chiffres alternativement par 1 et par 3, on additionne, et la clé est le plus petit nombre qu'il faut ajouter pour obtenir un multiple de 10. Si le lecteur se trompe sur un chiffre, le calcul ne tombe plus juste et la caisse refuse le code.",
fig:()=>{let g="",x=50;for(let k=0;k<40;k++){const w=1+((k*7)%3);if(k%2===0)g+=`<rect x="${x}" y="12" width="${w*1.6}" height="70" class="f-head"/>`;x+=w*1.6+1.2;}
return svg(300,110,g+T(150,100,"4 006381 33393 1",'font-size="14"'),"un code-barres");},
ex:()=>{let D,s,k;do{D=[...Array(12)].map(()=>ri(0,9));s=D.reduce((a,d,i)=>a+d*(i%2?3:1),0);k=(10-(s%10))%10;}while(k<2);
return{q:`Les 12 premiers chiffres d'un code EAN sont ${D.join(" ")}. Quel est le 13<sup>e</sup> chiffre, la clé de contrôle ?`,value:k,
sol:`\\(${D.map((d,i)=>(i%2?`3 \\cdot ${d}`:d)).join(" + ")} = ${s}\\). Pour atteindre ${s+k}, multiple de 10, il manque ${k} : la clé est ${k}.`};}},
{t:"Anecdote",titre:"Celsius avait mis son échelle à l'envers",lien:"Fonctions affines",ids:["affine","formule"],need:["affine"],
txt:"En 1742, l'astronome suédois Anders Celsius propose une échelle de température de 100 degrés entre deux repères faciles à reproduire : la glace qui fond et l'eau qui bout. Mais il la met à l'envers : 0 pour l'eau qui bout et 100 pour la glace qui fond ! L'échelle est retournée peu après sa mort, en 1744, pour devenir celle que nous utilisons. Aux États-Unis, on utilise toujours l'échelle de l'Allemand Daniel Fahrenheit (1724), où l'eau gèle à 32 degrés et bout à 212 : on passe de l'une à l'autre par une fonction affine.",
fig:()=>svg(300,130,`<rect x="134" y="10" width="32" height="96" rx="16" class="f-soft"/><circle cx="150" cy="110" r="16" class="f-accent"/><rect x="144" y="46" width="12" height="62" class="f-accent"/>${T(90,24,"100 °C",'font-size="12"')}${T(90,96,"0 °C",'font-size="12"')}${T(214,24,"212 °F",'font-size="12"')}${T(214,96,"32 °F",'font-size="12"')}`,"thermomètre gradué en degrés Celsius et Fahrenheit"),
ex:()=>{const C=5*ri(-4,8);
return{q:`On passe des degrés Celsius aux degrés Fahrenheit par \\(F = 1{,}8 \\cdot C + 32\\). Combien de degrés Fahrenheit font ${C} °C ?`,value:1.8*C+32,
sol:`\\(1{,}8 \\cdot ${C<0?`(${C})`:C} + 32 = ${dec(1.8*C,1)} + 32 = ${dec(1.8*C+32,1)}\\) °F.`};}},
{t:"Événement",titre:"1935 : l'échelle de Richter",lien:"Puissances de 10",ids:["puiss","log"],need:["puiss"],
txt:"En 1935, les sismologues américains Charles Richter et Beno Gutenberg mettent au point une échelle pour comparer les tremblements de terre de Californie. Elle est logarithmique : un séisme de magnitude 6 fait bouger l'aiguille du sismographe 10 fois plus qu'un séisme de magnitude 5, et libère environ 32 fois plus d'énergie. L'échelle n'a pas de maximum ; le plus fort séisme jamais mesuré, au Chili en 1960, a atteint une magnitude de 9,5. Aujourd'hui, les sismologues utilisent surtout une échelle voisine, la magnitude de moment.",
fig:()=>{let p="";for(let x=0;x<=260;x+=4){const a=x>90&&x<190?40*Math.exp(-(((x-120)/ 30)**2))+3:3;p+=`${20+x},${f1(60+a*Math.sin(x*1.3))} `;}
return svg(300,120,`<polyline points="${p}" class="f-line" fill="none"/>`,"tracé d'un sismographe");},
ex:()=>{const m=ri(3,5),d=ri(2,4);
return{q:`Combien de fois l'amplitude enregistrée par le sismographe est-elle plus grande pour un séisme de magnitude ${m+d} que pour un séisme de magnitude ${m} ?`,value:10**d,
sol:`Chaque degré multiplie l'amplitude par 10 : \\(10^{${d}} = ${tm(10**d)}\\).`};}},
{t:"Anecdote",titre:"Le gogol, un nombre inventé par un enfant",lien:"Puissances",ids:["puiss","sci"],need:["puiss"],
txt:"Vers 1920, le mathématicien américain Edward Kasner demande à son neveu Milton, 9 ans, de trouver un nom pour le nombre 1 suivi de 100 zéros. Réponse de l'enfant : un « gogol » (<i>googol</i> en anglais). Kasner raconte l'histoire en 1940 dans un livre et ajoute le « gogolplex », 1 suivi d'un gogol de zéros : on ne pourrait pas l'écrire, même en mettant un zéro sur chaque atome de l'Univers, qui en compte environ 10<sup>80</sup>. Les fondateurs de Google ont choisi le nom de leur moteur de recherche en déformant ce mot, pour évoquer l'immense quantité d'informations du web.",
fig:()=>svg(300,100,`${T(150,40,"10¹⁰⁰ = 1 000…000",'font-size="18"')}${T(150,72,"(100 zéros)",'font-size="13"')}`,"un gogol, 1 suivi de 100 zéros"),
ex:()=>{const[lab,k]=pk([["\\(10^{80}\\), le nombre approximatif d'atomes de l'Univers",80],["\\(10^{50}\\)",50],["un milliard de milliards, \\(10^{18}\\)",18],["\\(10^{64}\\)",64]]);
return{q:`Un gogol vaut \\(10^{100}\\). Combien de fois plus grand est-il que ${lab} ? Réponds sous la forme \\(10^n\\) : que vaut \\(n\\) ?`,value:100-k,
sol:`\\(10^{100} \\div 10^{${k}} = 10^{100 - ${k}} = 10^{${100-k}}\\).`};}},
{t:"Anecdote",titre:"La conjecture de Syracuse",lien:"Calcul",ids:["prio","multdiv"],
txt:"En 1937, l'Allemand Lothar Collatz invente un jeu de calcul : on part d'un nombre entier ; s'il est pair, on le divise par 2 ; s'il est impair, on le multiplie par 3 et on ajoute 1 ; puis on recommence. Il semble qu'on finisse toujours par tomber sur 1. En France, on parle de « conjecture de Syracuse », du nom d'une université américaine où le problème a circulé. Les ordinateurs l'ont vérifiée pour des milliards de milliards de nombres de départ, mais personne ne sait la démontrer. Partir de 27 demande déjà 111 étapes et fait monter jusqu'à 9'232 !",
fig:()=>{const S=[7];while(S.at(-1)!==1){const x=S.at(-1);S.push(x%2?3*x+1:x/ 2);}
return svg(300,120,`<polyline points="${S.map((v,i)=>`${20+i*15},${f1(108-v*1.9)}`).join(" ")}" class="f-line" fill="none"/>${S.map((v,i)=>`<circle cx="${20+i*15}" cy="${f1(108-v*1.9)}" r="3" class="f-head"/>`).join("")}${T(220,20,"départ 7, sommet 52",'font-size="12"')}`,"les valeurs successives en partant de 7");},
ex:()=>{const n=pk([6,7,9,11,12,13,17,15]),S=[n];while(S.at(-1)!==1){const x=S.at(-1);S.push(x%2?3*x+1:x/ 2);}
return{q:`Applique la règle en partant de ${n}. Combien d'étapes faut-il pour arriver à 1 ?`,value:S.length-1,
sol:`${S.join(" → ")} : ${S.length-1} étapes.`};}},
{t:"Anecdote",titre:"Le jeu de la vie de Conway",lien:"Proportionnalité",ids:["prop"],
txt:"En 1970, le mathématicien britannique John Horton Conway invente le « jeu de la vie », popularisé la même année par Martin Gardner dans le magazine <i>Scientific American</i>. Sur un quadrillage, chaque case est vivante ou morte. À chaque génération, une case vivante survit si elle a 2 ou 3 voisines vivantes (parmi ses 8 voisines), sinon elle meurt ; une case morte naît si elle a exactement 3 voisines vivantes. Avec ces règles minuscules apparaissent des formes qui bougent : le « planeur », fait de 5 cases, avance d'une case en diagonale toutes les 4 générations.",
fig:()=>{let g="";for(let i=0;i<6;i++)for(let j=0;j<6;j++)g+=`<rect x="${105+j*15}" y="${12+i*15}" width="15" height="15" class="${[[1,2],[2,3],[3,1],[3,2],[3,3]].some(([a,b])=>a===i&&b===j)?"f-head":"f-soft"}"/>`;
return svg(300,110,g,"un planeur du jeu de la vie");},
ex:()=>{const k=ri(3,25);
return pk([{q:`Le planeur avance d'une case en diagonale toutes les 4 générations. De combien de cases a-t-il avancé après ${4*k} générations ?`,value:k,sol:`\\(${4*k} \\div 4 = ${k}\\) cases.`},
{q:`Le planeur avance d'une case en diagonale toutes les 4 générations. Combien de générations lui faut-il pour avancer de ${k} cases ?`,value:4*k,sol:`\\(${k} \\cdot 4 = ${4*k}\\) générations.`}]);}},
{t:"Anecdote",titre:"Plier une feuille en deux… douze fois",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"On a longtemps répété qu'on ne pouvait pas plier une feuille de papier en deux plus de 7 ou 8 fois. En janvier 2002, Britney Gallivan, une lycéenne californienne, calcule la longueur de papier nécessaire pour aller plus loin, puis plie en deux 12 fois de suite une très longue bande de papier fin, d'environ 1,2 km. La difficulté : à chaque pliage, l'épaisseur double. Une feuille de 0,1 mm pliée 42 fois atteindrait une épaisseur d'environ 440'000 km, plus que la distance de la Terre à la Lune !",
fig:()=>svg(300,110,`${[1,2,4,8,16].map((h,i)=>`<rect x="${24+i*54}" y="${84-h*4}" width="40" height="${h*4}" class="f-fill2"/>${T(44+i*54,100,i+" pli"+(i>1?"s":""),'font-size="11"')}`).join("")}`,"épaisseur qui double à chaque pli"),
ex:()=>{const n=ri(5,12),e=r2(0.1*2**n,1);
return{q:`Une feuille de 0,1 mm d'épaisseur est pliée en deux ${n} fois de suite. Quelle est l'épaisseur obtenue, en mm ?`,value:e,
sol:`\\(0{,}1 \\cdot 2^{${n}} = 0{,}1 \\cdot ${tm(2**n)} = ${dm(e,1)}\\) mm.`};}},
{t:"Événement",titre:"La machine d'Anticythère, un calculateur antique",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"En 1901, des pêcheurs d'éponges remontent d'une épave grecque, près de l'île d'Anticythère, des morceaux de bronze rongés par la mer. On comprend peu à peu qu'il s'agit d'une machine à engrenages, fabriquée il y a plus de 2'000 ans, qui calculait la position du Soleil et de la Lune, les phases de la Lune et les dates des éclipses. À partir de 2005, des scanners à rayons X ont permis de compter les dents de ses roues et de lire des inscriptions cachées. C'est le plus ancien calculateur mécanique connu : rien d'aussi complexe ne réapparaît avant les horloges astronomiques du Moyen Âge.",
fig:()=>{const G=(cx,cy,r,n)=>{let p="";for(let k=0;k<2*n;k++){const a=(k*Math.PI)/ n,R=k%2?r:r+5;p+=`${f1(cx+R*Math.cos(a))},${f1(cy+R*Math.sin(a))} `;}return`<polygon points="${p}" class="f-fill2"/><circle cx="${cx}" cy="${cy}" r="4" class="f-head"/>`;};
return svg(300,120,G(115,60,40,24)+G(187,60,22,12),"deux roues dentées qui s'engrènent");},
ex:()=>{const[a,b]=pk([[64,32],[48,16],[60,15],[72,24],[96,24],[54,18],[45,15]]),k=ri(2,7);
return{q:`Une roue de ${a} dents entraîne une roue de ${b} dents. Quand la grande roue fait ${k} tours, combien de tours fait la petite ?`,value:(k*a)/ b,
sol:`La grande roue fait passer \\(${k} \\cdot ${a} = ${k*a}\\) dents ; la petite fait \\(${k*a} \\div ${b} = ${(k*a)/ b}\\) tours.`};}},
{t:"Anecdote",titre:"Les chiffres romains n'ont pas de zéro",lien:"Numération",ids:["prio"],
txt:"Les Romains écrivaient les nombres avec des lettres : I (1), V (5), X (10), L (50), C (100), D (500) et M (1000). On additionne les symboles, sauf quand un plus petit est placé devant un plus grand : on le soustrait alors (IV = 4, XC = 90). Ce système n'a pas de zéro et se prête très mal aux calculs écrits : les Romains comptaient avec des abaques, des tables à jetons. En Europe, il cède peu à peu la place aux chiffres indo-arabes à partir du XIII<sup>e</sup> siècle, mais on le voit encore sur les cadrans d'horloge, où le 4 est souvent écrit IIII.",
fig:()=>svg(300,100,`${[["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1000]].map(([l,v],i)=>T(30+i*40,42,l,'font-size="20"')+T(30+i*40,72,v,'font-size="12"')).join("")}`,"les sept lettres des chiffres romains"),
ex:()=>{const n=ri(1100,2999),R=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let x=n,s="";const P=[];
for(const[v,l]of R)while(x>=v){s+=l;x-=v;P.push(`${l} = ${v}`);}
return{q:`Quel nombre s'écrit ${s} en chiffres romains ?`,value:n,sol:`${P.join(" ; ")}. Total : ${mil(n)}.`};}},
{t:"Événement",titre:"Le volume d'une pyramide tronquée, il y a 3800 ans",lien:"Volumes : pyramide",ids:["volcone"],need:["volcone"],
txt:"Le papyrus de Moscou, écrit en Égypte vers 1850 av. J.-C., contient 25 problèmes résolus. Le 14<sup>e</sup> calcule le volume d'une pyramide tronquée (une pyramide dont on a coupé la pointe) de hauteur 6, avec une base carrée de côté 4 en bas et de côté 2 en haut. Le scribe calcule 4² = 16, 4 · 2 = 8 et 2² = 4, additionne (28), prend le tiers de 6 (2) et trouve 2 · 28 = 56. C'est exactement la formule juste, V = h/3 · (a² + ab + b²), écrite sans aucune lettre il y a près de 4'000 ans.",
fig:()=>svg(300,120,`<polygon points="80,100 220,100 180,30 120,30" class="f-fill2"/><line x1="150" y1="30" x2="150" y2="100" class="f-line" stroke-dasharray="4 3"/>${T(150,116,"a = 4",'font-size="12"')}${T(150,22,"b = 2",'font-size="12"')}${T(162,70,"6",'font-size="12"')}`,"pyramide tronquée vue de face"),
ex:()=>{const a=ri(4,10),b=ri(1,a-1),h=pk([3,6,9,12]),S=a*a+a*b+b*b;
return{q:`Calcule, comme le scribe, le volume d'une pyramide tronquée de hauteur ${h}, de base carrée de côté ${a} en bas et de côté ${b} en haut : \\(V = \\frac{h}{3}(a^2 + ab + b^2)\\).`,value:(h/ 3)*S,
sol:`\\(${a}^2 + ${a} \\cdot ${b} + ${b}^2 = ${a*a} + ${a*b} + ${b*b} = ${S}\\) ; \\(\\frac{${h}}{3} \\cdot ${S} = ${h/ 3} \\cdot ${S} = ${tm((h/ 3)*S)}\\).`};}},
{t:"Anecdote",titre:"Le chien et le lièvre d'Alcuin",lien:"Mettre un problème en équation",ids:["eq1","vitesse","probeq"],
txt:"Vers 800, Alcuin d'York, savant au service de Charlemagne, aurait réuni des « problèmes pour aiguiser l'esprit des jeunes » : c'est l'un des plus anciens recueils de problèmes en latin. On y trouve le loup, la chèvre et le chou qu'un homme doit faire traverser une rivière sans qu'aucun ne mange l'autre, et une course-poursuite : un chien voit un lièvre 150 pieds devant lui ; à chaque bond, le chien fait 9 pieds et le lièvre 7. En combien de bonds le chien rattrape-t-il le lièvre ? Il gagne 2 pieds par bond : il lui faut donc 75 bonds.",
fig:()=>svg(300,100,`<line x1="20" y1="70" x2="280" y2="70" class="f-line"/><circle cx="50" cy="56" r="12" class="f-head"/><circle cx="210" cy="60" r="8" class="f-fill2"/><line x1="50" y1="86" x2="210" y2="86" class="f-accent"/>${T(130,98,"150 pieds d'avance",'font-size="12"')}${T(50,34,"chien",'font-size="12"')}${T(210,42,"lièvre",'font-size="12"')}`,"un chien poursuit un lièvre"),
ex:()=>{const a=ri(7,12),b=ri(4,a-2),n=ri(15,80),D=n*(a-b);
return{q:`Un chien voit un lièvre ${D} pieds devant lui. À chaque bond, le chien fait ${a} pieds et le lièvre ${b}. En combien de bonds le chien rattrape-t-il le lièvre ?`,value:n,
sol:`Le chien gagne \\(${a} - ${b} = ${a-b}\\) pieds par bond : \\(${D} \\div ${a-b} = ${n}\\) bonds.`};}},
{t:"Anecdote",titre:"Marilyn vos Savant et les trois portes",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"En 1990, dans le magazine américain <i>Parade</i>, Marilyn vos Savant répond à une question inspirée d'un jeu télévisé : derrière l'une de trois portes, une voiture ; derrière les deux autres, des chèvres. Vous choisissez une porte ; l'animateur, qui sait tout, ouvre alors une autre porte, qui cache une chèvre. Faut-il changer de porte ? Elle répond oui : en changeant, on gagne 2 fois sur 3. Elle reçoit des milliers de lettres, dont beaucoup signées par des docteurs en mathématiques, affirmant qu'elle se trompe. Elle avait raison, et des expériences l'ont vite confirmé.",
fig:()=>svg(300,110,`${[0,1,2].map((i)=>`<rect x="${45+i*75}" y="14" width="60" height="80" rx="4" class="${i===1?"f-soft":"f-fill2"}"/>${T(75+i*75,60,i===1?"chèvre":i+1,'font-size="14"')}`).join("")}`,"trois portes, l'une ouverte sur une chèvre"),
ex:()=>{const n=pk([4,5,10,20,100]);
return{q:`Même jeu avec ${n} portes : tu en choisis une, puis l'animateur ouvre ${n-2} autres portes, qui cachent toutes une chèvre. Si tu changes pour la dernière porte fermée, quelle est la probabilité de gagner la voiture ?`,value:(n-1)/ n,proba:true,
sol:`En changeant, tu ne perds que si ton premier choix était la voiture (probabilité \\(\\frac{1}{${n}}\\)). Tu gagnes donc avec la probabilité \\(1 - \\frac{1}{${n}} = \\frac{${n-1}}{${n}} = ${dec((n-1)/ n)}\\).`};}},
{t:"Anecdote",titre:"Les cavaliers prussiens et la loi des événements rares",lien:"Moyennes",ids:["diagr","stats"],need:["diagr","stats"],
txt:"En 1898, le statisticien Ladislaus Bortkiewicz étudie un événement rare : les cavaliers de l'armée prussienne tués par un coup de sabot de cheval. Sur 20 ans et 10 corps d'armée, soit 200 « corps-années », il compte 109 années sans aucun mort, 65 avec un mort, 22 avec deux, 3 avec trois et 1 avec quatre. Ces nombres suivent presque exactement une loi décrite par le Français Siméon Denis Poisson en 1837 pour les événements rares. On l'utilise aujourd'hui pour les appels reçus par un standard téléphonique ou les pannes de machines.",
fig:()=>{const V=[109,65,22,3,1];return svg(300,120,`${V.map((v,i)=>`<rect x="${40+i*48}" y="${96-v*0.75}" width="36" height="${f1(v*0.75)}" class="f-fill2"/>${T(58+i*48,112,i,'font-size="12"')}${T(58+i*48,90-v*0.75,v,'font-size="11"')}`).join("")}`,"diagramme : 109, 65, 22, 3, 1 corps-années selon le nombre de morts");},
ex:()=>pk([{q:"D'après le tableau de Bortkiewicz (109 corps-années sans mort, 65 avec un mort, 22 avec deux, 3 avec trois, 1 avec quatre), combien de cavaliers sont morts en tout ?",value:122,
sol:"\\(0 \\cdot 109 + 1 \\cdot 65 + 2 \\cdot 22 + 3 \\cdot 3 + 4 \\cdot 1 = 65 + 44 + 9 + 4 = 122\\)."},
{q:"D'après le tableau de Bortkiewicz (109 corps-années sans mort, 65 avec un mort, 22 avec deux, 3 avec trois, 1 avec quatre, soit 200 corps-années), quel est le nombre moyen de morts par corps et par année ?",value:0.61,
sol:"Total : \\(65 + 2 \\cdot 22 + 3 \\cdot 3 + 4 \\cdot 1 = 122\\) morts ; moyenne : \\(122 \\div 200 = 0{,}61\\)."}])},
{t:"Portrait",titre:"Thomas Bayes, le pasteur qui renverse les probabilités",lien:"Probabilités",ids:["proba","condbayes"],need:["proba","probarbre"],
txt:"Le pasteur anglais Thomas Bayes (vers 1701–1761) s'intéresse à une question renversée : connaissant un résultat, que peut-on dire de sa cause ? Son texte n'est publié qu'en 1763, après sa mort, par son ami Richard Price. La « formule de Bayes » sert aujourd'hui partout : filtres anti-spam, diagnostics médicaux, intelligence artificielle. Elle explique un piège classique : quand une maladie est rare, la plupart des tests positifs peuvent venir de personnes en bonne santé, même avec un test plutôt fiable.",
fig:()=>svg(300,130,`<line x1="40" y1="65" x2="130" y2="30" class="f-line"/><line x1="40" y1="65" x2="130" y2="100" class="f-line"/><line x1="150" y1="30" x2="240" y2="14" class="f-line"/><line x1="150" y1="30" x2="240" y2="46" class="f-line"/><line x1="150" y1="100" x2="240" y2="84" class="f-line"/><line x1="150" y1="100" x2="240" y2="116" class="f-line"/>${T(140,22,"malade",'font-size="11"')}${T(140,120,"sain",'font-size="11"')}${T(262,18,"+",'font-size="13"')}${T(262,50,"−",'font-size="13"')}${T(262,88,"+",'font-size="13"')}${T(262,120,"−",'font-size="13"')}`,"arbre : malade ou sain, test positif ou négatif"),
ex:()=>{const[N,p,s,f]=pk([[1000,10,90,5],[2000,5,90,10],[1000,2,95,5],[5000,1,90,2]]),M=(N*p)/ 100,V=(M*s)/ 100,F=((N-M)*f)/ 100;
return{q:`Sur ${mil(N)} personnes, ${p} % sont malades. Le test est positif pour ${s} % des malades et, par erreur, pour ${f} % des personnes en bonne santé. Combien de tests positifs y a-t-il en tout ?`,value:V+F,
sol:`Malades : ${M}, dont ${V} positifs. En bonne santé : ${mil(N-M)}, dont ${F} positifs. Total : \\(${V} + ${F} = ${V+F}\\). Seuls ${V} de ces ${V+F} positifs sont malades, environ ${Math.round((100*V)/(V+F))} %.`};}},
{t:"Portrait",titre:"Henrietta Leavitt mesure la distance des étoiles",lien:"Puissances (le carré)",ids:["puiss"],need:["puiss"],
txt:"Au début du XX<sup>e</sup> siècle, l'observatoire de Harvard emploie des femmes, surnommées les « calculatrices », pour mesurer des milliers d'étoiles sur des plaques photographiques. L'une d'elles, Henrietta Swan Leavitt, découvre en 1912 que certaines étoiles variables, les céphéides, brillent d'autant plus que leur période de clignotement est longue. En comparant leur éclat réel à leur éclat vu depuis la Terre, on peut alors calculer leur distance : une étoile deux fois plus loin paraît quatre fois moins lumineuse. Grâce à sa loi, Edwin Hubble montre en 1924 que la galaxie d'Andromède se trouve bien au-delà de la Voie lactée.",
fig:()=>svg(300,110,`<circle cx="40" cy="55" r="10" class="f-accent"/><line x1="50" y1="55" x2="270" y2="55" class="f-line" stroke-dasharray="4 3"/><rect x="120" y="45" width="20" height="20" class="f-fill2"/><rect x="220" y="35" width="40" height="40" class="f-fill2" opacity=".5"/>${T(130,90,"d",'font-size="13"')}${T(240,92,"2d : 4 fois moins",'font-size="12"')}`,"la lumière s'étale sur une surface quatre fois plus grande"),
ex:()=>{const k=ri(2,10);
return{q:`Deux céphéides ont le même éclat réel, mais l'une est ${k} fois plus éloignée que l'autre. Combien de fois moins lumineuse paraît-elle ?`,value:k*k,
sol:`L'éclat diminue comme le carré de la distance : \\(${k}^2 = ${k*k}\\) fois moins lumineuse.`};}},
{t:"Portrait",titre:"Margaret Hamilton et le logiciel d'Apollo",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Au MIT, l'informaticienne américaine Margaret Hamilton dirige l'équipe qui écrit les programmes de l'ordinateur de bord des missions Apollo ; c'est elle qui popularise l'expression « génie logiciel ». Le 20 juillet 1969, quelques minutes avant que le module lunaire d'Apollo 11 se pose, l'ordinateur, surchargé, déclenche des alarmes : grâce à la façon dont le programme a été conçu, il abandonne les tâches les moins urgentes et garde celles qui pilotent l'alunissage. Sur une photo célèbre, elle pose à côté d'une pile de listings aussi haute qu'elle. Cet ordinateur n'avait que 2'048 mots de mémoire vive.",
fig:()=>svg(300,120,`${[...Array(9)].map((_,i)=>`<rect x="${170-(i%2)*3}" y="${100-i*10}" width="60" height="9" class="f-fill2"/>`).join("")}<circle cx="100" cy="24" r="10" class="f-head"/><line x1="100" y1="34" x2="100" y2="74" class="f-line" stroke-width="4"/><line x1="100" y1="74" x2="90" y2="110" class="f-line" stroke-width="4"/><line x1="100" y1="74" x2="110" y2="110" class="f-line" stroke-width="4"/>`,"une personne à côté d'une pile de listings aussi haute qu'elle"),
ex:()=>pk([{q:"La mémoire vive de l'ordinateur d'Apollo comptait 2'048 mots. Écris 2'048 comme une puissance de 2 : \\(2'048 = 2^n\\). Que vaut \\(n\\) ?".replace("2'048 = 2^n","2\\text{'}048 = 2^n"),value:11,
sol:"\\(2^{10} = 1\\text{'}024\\), donc \\(2^{11} = 2\\text{'}048\\) : \\(n = 11\\)."},
{q:"Sa mémoire fixe comptait 36'864 mots. Combien de fois 1'024 mots cela fait-il ?",value:36,sol:"\\(36\\text{'}864 \\div 1\\text{'}024 = 36\\)."}])},
{t:"Portrait",titre:"Julia Robinson et le dixième problème de Hilbert",lien:"Racines carrées",ids:["rac","eq1"],need:["rac"],
txt:"En 1900, David Hilbert propose 23 grands problèmes pour le siècle qui commence. Le 10<sup>e</sup> demande une méthode qui dise, pour toute équation à coefficients entiers, si elle a des solutions entières. L'Américaine Julia Robinson (1919–1985) y travaille pendant vingt ans, avec Martin Davis et Hilary Putnam ; en 1970, le jeune Russe Iouri Matiassevitch achève leur travail : une telle méthode n'existe pas ! En 1983, Julia Robinson devient la première femme à présider la Société mathématique américaine. Certaines de ces équations ont pourtant des solutions faciles à vérifier, comme x² − 2y² = 1 avec x = 3 et y = 2.",
fig:()=>svg(300,100,`${T(150,40,"x² − 2y² = 1",'font-size="20"')}${T(150,76,"(3 ; 2)   (17 ; ?)   (99 ; ?)   …",'font-size="14"')}`,"l'équation x² − 2y² = 1 et des solutions"),
ex:()=>{const[x,y]=pk([[17,12],[99,70],[577,408]]);
return{q:`Dans l'équation \\(x^2 - 2y^2 = 1\\), on prend \\(x = ${x}\\). Quel nombre entier positif \\(y\\) convient ?`,value:y,
sol:`\\(2y^2 = ${x}^2 - 1 = ${tm(x*x-1)}\\), donc \\(y^2 = ${tm((x*x-1)/ 2)}\\) et \\(y = \\sqrt{${tm(y*y)}} = ${y}\\).`};}},
{t:"Portrait",titre:"Claude Shannon invente le bit",lien:"Puissances de 2",ids:["puiss","log"],need:["puiss"],
txt:"En 1948, l'ingénieur américain Claude Shannon publie <i>Une théorie mathématique de la communication</i>. Il y mesure l'information en bits : un bit, c'est la réponse à une question par oui ou par non. Avec n bits, on distingue 2<sup>n</sup> possibilités. Toutes nos communications numériques, du téléphone à la musique en ligne, reposent sur ses idées. Shannon avait aussi le goût du jeu : il traversait les couloirs de son laboratoire en monocycle en jonglant, et il a construit une souris mécanique capable d'apprendre à sortir d'un labyrinthe.",
fig:()=>svg(300,110,`${[0,1,0,1,1,0,1,0].map((b,i)=>`<rect x="${32+i*30}" y="28" width="26" height="34" rx="4" class="${b?"f-head":"f-soft"}"/>${T(45+i*30,50,b,'font-size="14" class="f-accent f-txt"')}`).join("")}${T(150,92,"8 bits : 2⁸ = 256 possibilités",'font-size="13"')}`,"huit bits"),
ex:()=>{const n=ri(5,10);
return{q:`Je pense à un nombre entier entre 1 et ${tm(2**n)}. Combien de questions à réponse oui ou non faut-il au minimum pour être sûr de trouver ce nombre ?`.replace(tm(2**n),mil(2**n)),value:n,
sol:`Chaque question bien choisie (« est-il plus grand que la moitié ? ») divise les possibilités par 2 : \\(2^{${n}} = ${tm(2**n)}\\), donc ${n} questions.`};}},
{t:"Événement",titre:"Le 14 mars, journée internationale des mathématiques",lien:"Cercle et disque",ids:["disque"],need:["disque"],
txt:"En 1988, le physicien Larry Shaw organise au musée Exploratorium de San Francisco la première fête de π, le 14 mars : aux États-Unis, cette date s'écrit 3/14, comme les premiers chiffres de 3,14. En novembre 2019, l'UNESCO proclame le 14 mars « Journée internationale des mathématiques ». Elle est fêtée pour la première fois en 2020, dans le monde entier, avec chaque année un thème différent. Coïncidence : le 14 mars est aussi le jour de naissance d'Albert Einstein, en 1879.",
fig:()=>svg(300,120,`<rect x="90" y="16" width="120" height="92" rx="8" class="f-soft"/><rect x="90" y="16" width="120" height="24" rx="8" class="f-accent"/>${T(150,33,"mars",'font-size="13"')}${T(150,86,"14",'font-size="36"')}`,"page de calendrier du 14 mars"),
ex:()=>{const r=ri(2,12),A=r2(3.14*r*r,2);
return{q:`Pour la fête de π, on fait une tarte ronde de ${r} cm de rayon. Avec \\(\\pi \\approx 3{,}14\\), quelle est son aire, en cm² ?`,value:A,
sol:`\\(A = \\pi r^2 \\approx 3{,}14 \\cdot ${r}^2 = 3{,}14 \\cdot ${r*r} = ${dec(A)}\\) cm².`};}},
{t:"Anecdote",titre:"Les pavages de l'Alhambra",lien:"Polygones réguliers",ids:["polyreg","angtri"],need:["polyreg","angles"],
txt:"L'Alhambra de Grenade, palais construit aux XIII<sup>e</sup> et XIV<sup>e</sup> siècles par les sultans nasrides, est couvert de mosaïques dont les motifs se répètent sans fin. En 1891, le cristallographe russe Evgraf Fedorov démontre qu'il n'existe que 17 types de symétries pour un motif qui se répète dans deux directions, comme un papier peint ; on en trouve beaucoup sur les murs de l'Alhambra. L'artiste néerlandais M. C. Escher, après y avoir copié des mosaïques en 1936, s'en inspire pour ses célèbres pavages d'oiseaux et de poissons. Parmi les polygones réguliers, seuls trois pavent le plan à eux seuls : le triangle équilatéral, le carré et l'hexagone.",
fig:()=>{let g="";for(let i=0;i<4;i++)for(let j=0;j<7;j++){const cx=40+j*36+(i%2)*18,cy=16+i*31;g+=`<polygon points="${[...Array(6)].map((_,k)=>`${f1(cx+20.8*Math.cos(Math.PI/ 6+(k*Math.PI)/ 3))},${f1(cy+20.8*Math.sin(Math.PI/ 6+(k*Math.PI)/ 3))}`).join(" ")}" class="${(i+j)%3?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width=".6"/>`;}
return svg(300,120,g,"pavage d'hexagones réguliers");},
ex:()=>{const n=pk([5,6,8,9,10,12]),a=(180*(n-2))/ n;
return{q:`Quelle est la mesure, en degrés, de chaque angle d'un polygone régulier à ${n} côtés ?`,value:a,
sol:`Somme des angles : \\((${n} - 2) \\cdot 180 = ${tm((n-2)*180)}\\)° ; chaque angle : \\(${tm((n-2)*180)} \\div ${n} = ${a}\\)°. ${360%a===0?`\\(360 \\div ${a} = ${360/ a}\\) : ce polygone pave le plan.`:`\\(360 \\div ${a}\\) n'est pas entier : ce polygone ne pave pas le plan tout seul.`}`};}},








{t:"Événement",titre:"Une tablette d'argile connaît √2",lien:"Racines carrées",ids:["rac","pyth"],need:["pyth"],
txt:"Dans les collections de l'université Yale se trouve une petite tablette d'argile ronde, cataloguée YBC 7289, écrite en Mésopotamie il y a environ 3'700 ans, sans doute par un élève scribe. On y voit un carré et ses deux diagonales. Le long d'une diagonale, en base 60, est écrit le nombre 1;24,51,10, c'est-à-dire environ 1,41421296. La vraie valeur de √2 est 1,41421356… : six décimales justes, des siècles avant Pythagore.",
fig:()=>svg(300,145,`<g transform="rotate(-8 150 58)"><rect x="108" y="16" width="84" height="84" class="f-line" fill="none"/><line x1="108" y1="16" x2="192" y2="100" class="f-accent" stroke-width="2"/><line x1="192" y1="16" x2="108" y2="100" class="f-line"/></g>${T(150,138,"côté 1, diagonale ≈ 1,414…",'style=\"font-size:12px\"')}`,"un carré et ses diagonales, comme sur la tablette"),
ex:()=>{const a=ri(3,14),v=r2(a*Math.SQRT2,2);
return{q:`Comme le scribe, on cherche la diagonale d'un carré de côté ${a} cm. Combien mesure-t-elle, au centième ?`,value:v,
sol:`Par Pythagore, \\(d^2 = ${a}^2 + ${a}^2 = ${2*a*a}\\), donc \\(d = \\sqrt{${2*a*a}} = ${a}\\sqrt{2} \\approx ${dec(v)}\\) cm. La diagonale vaut toujours le côté multiplié par \\(\\sqrt{2}\\).`};}},
{t:"Anecdote",titre:"La tortue au carré magique",lien:"Calcul",ids:["arith"],
txt:"Une légende chinoise raconte qu'il y a plus de 4'000 ans, au temps d'une grande crue, une tortue sortit du fleuve Luo avec sur sa carapace un dessin de points : les nombres de 1 à 9 rangés dans un carré de 3 sur 3. C'est une légende, mais le carré, appelé Lo Shu, est bien réel : chaque ligne, chaque colonne et chaque diagonale a la même somme, 15. C'est le plus ancien carré magique connu.",
fig:()=>svg(300,130,`${[[4,9,2],[3,5,7],[8,1,6]].map((r,i)=>r.map((n,j)=>`<rect x="${105+j*30}" y="${12+i*30}" width="30" height="30" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${T(120+j*30,33+i*30,n,'style=\"font-size:15px\"')}`).join("")).join("")}${T(150,122,"chaque ligne, colonne, diagonale : 15",'style=\"font-size:12px\"')}`,"le carré magique Lo Shu"),
ex:()=>{const k=ri(2,20);
return{q:`On ajoute ${k} à chacune des 9 cases du carré Lo Shu (dont la somme magique est 15). Le carré reste magique. Quelle est sa nouvelle somme magique ?`,value:15+3*k,
sol:`Chaque ligne contient 3 cases, chacune augmentée de ${k} : \\(15 + 3 \\cdot ${k} = ${15+3*k}\\).`};}},
{t:"Anecdote",titre:"La loi de Benford : le 1 est le plus fréquent",lien:"Logarithmes",ids:["log"],need:["log"],
txt:"En 1881, l'astronome Simon Newcomb remarque que dans les tables de logarithmes de sa bibliothèque, les premières pages (les nombres qui commencent par 1) sont bien plus usées que les dernières. En 1938, le physicien Frank Benford vérifie sur plus de 20'000 nombres (surfaces de rivières, populations, constantes) : dans beaucoup de listes de données réelles, environ 30 % des nombres commencent par 1, et moins de 5 % par 9. La proportion pour le chiffre d vaut log(1 + 1/d). Des enquêteurs s'en servent aujourd'hui pour repérer des comptes truqués.",
fig:()=>svg(300,130,`${[1,2,3,4,5,6,7,8,9].map((d)=>{const h=300*Math.log10(1+1/ d);return`<rect x="${32+(d-1)*28}" y="${105-h}" width="20" height="${h}" class="f-fill2"/>${T(42+(d-1)*28,120,d,'style=\"font-size:11px\"')}`;}).join("")}`,"fréquence du premier chiffre selon la loi de Benford"),
ex:()=>{const d=ri(2,9),v=r2(100*Math.log10(1+1/ d),1);
return{q:`Selon la loi de Benford, quelle proportion des nombres commence par le chiffre ${d} ? Donne le pourcentage au dixième (\\(100 \\cdot \\log(1 + \\frac{1}{${d}})\\)).`,value:v,
sol:`\\(\\log\\left(1 + \\frac{1}{${d}}\\right) = \\log\\left(\\frac{${d+1}}{${d}}\\right) \\approx ${dec(v/ 100,4)}\\), soit environ ${String(v).replace(".",",")} %.`};}},
{t:"Événement",titre:"Le Web naît au CERN",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En mars 1989, au CERN près de Genève, l'informaticien Tim Berners-Lee rédige une note : « Information Management: A Proposal ». Il propose de relier les documents des chercheurs par des liens cliquables. Son chef écrit en marge : « vague, mais passionnant ». Fin 1990, le premier site Web tourne sur son ordinateur. Le 30 avril 1993, le CERN met la technologie du Web dans le domaine public, sans brevet : tout le monde peut l'utiliser gratuitement.",
fig:()=>svg(300,120,`${[[60,40],[150,25],[240,45],[100,95],[205,95]].map(([x,y])=>`<rect x="${x-22}" y="${y-13}" width="44" height="26" rx="4" class="f-soft" stroke="currentColor" stroke-width="0.8"/>`).join("")}<path d="M82 40 L128 25 M172 25 L218 45 M60 53 L95 82 M150 38 L110 82 M240 58 L210 82 M122 95 L183 95" class="f-accent" fill="none"/>`,"des pages reliées par des liens"),
ex:()=>{const k=pk([2,3,4]),v=256**k;
return{q:`Sur Internet, les adresses sont faites d'octets : un octet peut prendre 256 valeurs (de 0 à 255). Combien d'adresses différentes peut-on écrire avec ${k} octets ?`,value:v,
sol:`Chaque octet a 256 valeurs : \\(256^{${k}} = ${tm(v)}\\). Les adresses IPv4 en ont 4 : \\(256^4 \\approx 4{,}3\\) milliards, devenu trop peu ; IPv6 en utilise 16.`};}},
{t:"Portrait",titre:"Gladys West, la forme de la Terre et le GPS",lien:"Pythagore",ids:["pyth"],need:["pyth"],
txt:"Gladys West, née en 1930 dans une famille de métayers de Virginie, obtient une bourse grâce à ses notes et devient mathématicienne. En 1956, elle entre au centre naval de Dahlgren, l'une des rares femmes noires du service. Pendant des années, elle programme les ordinateurs qui calculent la forme exacte de la Terre (qui n'est pas une boule parfaite) à partir des mesures des satellites. Ces modèles servent au GPS. Son rôle n'a été reconnu publiquement que très tard : en 2018, l'armée de l'air américaine l'a fait entrer dans son « Hall of Fame ».",
fig:()=>svg(300,120,`<ellipse cx="150" cy="52" rx="50" ry="43" class="f-soft" stroke="currentColor" stroke-width="1"/><circle cx="150" cy="52" r="46.5" fill="none" class="f-line" stroke-dasharray="4 3"/><circle cx="250" cy="14" r="6" class="f-fill2"/><line x1="250" y1="14" x2="192" y2="34" class="f-accent"/>${T(150,114,"la Terre, légèrement aplatie",'style=\"font-size:11px\"')}`,"la Terre légèrement aplatie et un satellite"),
ex:()=>{const[a,b,c]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10]]),k=pk([10,20,100]);
return{q:`Sur une carte quadrillée en km, un récepteur GPS passe du point (0 ; 0) au point (${a*k} ; ${b*k}). Quelle distance a-t-il parcourue en ligne droite, en km ?`,value:c*k,
sol:`\\(d = \\sqrt{${a*k}^2 + ${b*k}^2} = \\sqrt{${tm((c*k)**2)}} = ${c*k}\\) km.`};}},
{t:"Portrait",titre:"Mary Somerville, l'autodidacte des étoiles",lien:"Vitesse",ids:["vitesse","sci"],need:["vitesse"],
txt:"Enfant en Écosse vers 1790, Mary Somerville n'a presque pas d'école : on juge les études dangereuses pour les filles. Elle apprend l'algèbre en cachette, dans les livres de son frère. En 1831, elle publie <i>The Mechanism of the Heavens</i>, une version expliquée de la Mécanique céleste de Laplace, utilisée ensuite à l'université de Cambridge. En 1834, c'est en rendant compte d'un autre de ses livres que William Whewell utilise le mot anglais « scientist ». Elle y évoque aussi l'idée qu'une planète inconnue dérange Uranus : Neptune sera trouvée en 1846.",
fig:()=>svg(300,110,`<circle cx="30" cy="55" r="14" class="f-fill2"/>${[60,100,150,210,270].map((x,i)=>`<circle cx="${x}" cy="55" r="${[3,4,7,6,5][i]}" class="f-soft" stroke="currentColor" stroke-width="0.8"/>`).join("")}${T(210,85,"Uranus",'style=\"font-size:11px\"')}${T(270,85,"Neptune",'style=\"font-size:11px\"')}`,"le Soleil et des planètes jusqu'à Neptune"),
ex:()=>{const[nom,d]=pk([["Jupiter",5.2],["Saturne",9.5],["Uranus",19.2],["Neptune",30.1]]),v=Math.round((d*149.6e6)/ 3e5/ 60);
return{q:`${nom} est à environ ${String(d).replace(".",",")} fois la distance Terre-Soleil, soit \\(${dec(d,1)} \\cdot 149{,}6\\) millions de km du Soleil. La lumière parcourt \\(300\\text{'}000\\) km par seconde. Combien de minutes met la lumière du Soleil pour l'atteindre ? (à l'unité)`,value:v,
sol:`Distance : \\(${dec(d,1)} \\cdot 149{,}6 \\cdot 10^6 \\approx ${dec(d*149.6,1)} \\cdot 10^6\\) km. Durée : \\(\\frac{${dec(d*149.6,1)} \\cdot 10^6}{300\\text{'}000} \\approx ${tm(Math.round((d*149.6e6)/ 3e5))}\\) s, soit environ ${v} minutes.`};}},
{t:"Portrait",titre:"Niels Abel et l'équation impossible",lien:"Équations du 2e degré",ids:["eq2"],need:["eq2"],
txt:"Depuis la Renaissance, on sait résoudre les équations de degré 2, 3 et 4 par des formules avec des racines. Pour le degré 5, tout le monde cherche. En 1824, le jeune Norvégien Niels Henrik Abel démontre qu'une telle formule générale n'existe pas. Pauvre, il fait imprimer sa preuve à ses frais, si résumée pour économiser le papier qu'elle est difficile à lire. Il meurt de la tuberculose en 1829, à 26 ans, deux jours avant qu'arrive une lettre lui offrant un poste à Berlin. Depuis 2003, la Norvège décerne chaque année le prix Abel.",
fig:()=>svg(300,100,`${T(150,30,"ax² + bx + c = 0 : formule ✓",'style=\"font-size:13px\"')}${T(150,55,"degrés 3 et 4 : formules ✓",'style=\"font-size:13px\"')}${T(150,82,"degré 5 : pas de formule générale",'style="font-size:13px;font-weight:bold"')}`,"les équations et leurs formules"),
ex:()=>{let p,q;do{p=ri(2,9);q=-ri(1,9);}while(p+q===0);
const s=p+q,pr=p*q,b=-s;
return{q:`Résous \\(x^2 ${b<0?"-":"+"} ${Math.abs(b)}x - ${Math.abs(pr)} = 0\\). Donne la solution positive.`,value:p,
sol:`\\(\\Delta = ${b}^2 + 4 \\cdot ${Math.abs(pr)} = ${b*b-4*pr}\\), \\(\\sqrt{\\Delta} = ${p-q}\\). Solutions : \\(x = \\frac{${-b} \\pm ${p-q}}{2}\\), soit ${p} et ${q}. La positive est ${p}.`};}},
{t:"Portrait",titre:"Al-Tusi et l'observatoire de Maragha",lien:"Trigonométrie",ids:["trigo"],need:["trigo"],
txt:"Nasir al-Din al-Tusi, savant persan du XIIIe siècle, convainc le souverain mongol Hülegü de construire un grand observatoire à Maragha, dans l'actuel Iran ; il ouvre vers 1259, avec une bibliothèque immense. Dans son <i>Traité du quadrilatère</i>, al-Tusi fait de la trigonométrie une branche des mathématiques à part entière, et plus seulement un outil de l'astronomie. Il imagine aussi un mécanisme de deux cercles qui roulent l'un dans l'autre, le « couple de Tusi », qu'on retrouve plus tard chez Copernic.",
fig:()=>svg(300,120,`<circle cx="150" cy="60" r="50" fill="none" class="f-line"/><circle cx="175" cy="60" r="25" fill="none" class="f-accent"/><circle cx="200" cy="60" r="4" class="f-fill2"/><line x1="100" y1="60" x2="200" y2="60" class="f-line" stroke-dasharray="4 3"/>`,"le couple de Tusi : un petit cercle roule dans un grand"),
ex:()=>{const h=ri(6,20),a=pk([25,30,35,40,50,55,65]),v=r2(h*Math.sin((a*Math.PI)/ 180),1);
return{q:`Un astronome vise une étoile. Dans un triangle rectangle d'hypoténuse ${h} m, l'angle vaut ${a}°. Combien mesure le côté opposé à cet angle ? (au dixième)`,value:v,
sol:`\\(\\text{opposé} = ${h} \\cdot \\sin(${a}^\\circ) \\approx ${dec(v,1)}\\) m.`};}},
{t:"Portrait",titre:"Paul Erdős, le mathématicien sans domicile",lien:"Calcul",ids:["arith"],
txt:"Le Hongrois Paul Erdős (1913–1996) n'a jamais eu de maison ni de poste fixe. Avec une valise à moitié vide, il voyage de collègue en collègue et frappe à la porte en annonçant : « Mon cerveau est ouvert. » Il a écrit environ 1'500 articles avec plus de 500 coauteurs. Les mathématiciens ont inventé le « nombre d'Erdős » : 1 si on a écrit un article avec lui, 2 si on a écrit avec quelqu'un qui a écrit avec lui, etc.",
fig:()=>svg(300,120,`${[0,1,2,3,4,5].map((i)=>{const a=(i*Math.PI)/ 3,x=150+55*Math.cos(a),y=60+42*Math.sin(a);return`<line x1="150" y1="60" x2="${x}" y2="${y}" class="f-line"/><circle cx="${x}" cy="${y}" r="9" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${T(x,y+4,1,'style=\"font-size:10px\"')}`;}).join("")}<circle cx="150" cy="60" r="16" class="f-fill2"/>${T(150,64,"E",'style=\"font-size:13px\"')}`,"Erdős relié à ses coauteurs de nombre 1"),
ex:()=>{const n=ri(5,14),v=(n*(n-1))/ 2;
return{q:`${n} mathématiciens se réunissent. Chacun écrit un article avec chacun des autres, une seule fois par paire. Combien d'articles écrivent-ils en tout ?`,value:v,
sol:`Chacun s'associe à ${n-1} autres, mais chaque paire est comptée deux fois : \\(\\frac{${n} \\cdot ${n-1}}{2} = ${v}\\).`};}},







{t:"Anecdote",titre:"Les lapins de Fibonacci",lien:"Suites",ids:["suitedef"],
txt:"Dans son <i>Liber Abaci</i> de 1202, Léonard de Pise, dit Fibonacci, pose un problème : un couple de lapins donne naissance chaque mois à un nouveau couple, qui devient lui-même fertile au bout d'un mois. Combien de couples au bout d'un an ? Les nombres de couples mois après mois forment la suite 1, 1, 2, 3, 5, 8, 13… : chaque terme est la somme des deux précédents. Les vrais lapins ne se reproduisent pas ainsi, mais la suite, elle, se retrouve partout : spirales des pommes de pin, des tournesols, des ananas.",
fig:()=>svg(300,110,`${[1,1,2,3,5,8,13].map((n,i)=>`<rect x="${18+i*39}" y="${88-n*5.5}" width="28" height="${n*5.5}" class="f-fill2"/>${T(32+i*39,104,n,'style=\"font-size:12px\"')}`).join("")}`,"la suite de Fibonacci en colonnes"),
ex:()=>{const n=ri(7,14);const F=[1,1];while(F.length<n)F.push(F[F.length-1]+F[F.length-2]);
return{q:`La suite de Fibonacci commence par 1, 1, 2, 3, 5, 8… (chaque terme est la somme des deux précédents). Quel est son ${n}e terme ?`,value:F[n-1],
sol:`On prolonge : ${F.join(", ")}. Le ${n}e terme est ${F[n-1]}.`};}},
{t:"Anecdote",titre:"Le crible d'Ératosthène",lien:"Nombres premiers",ids:["premiers"],need:["premiers"],
txt:"Ératosthène, le savant qui mesura la Terre, a aussi laissé une méthode pour trouver les nombres premiers, qu'on appelle encore son « crible ». On écrit les nombres à partir de 2. On garde 2 et on barre tous ses multiples ; le premier nombre non barré, 3, est premier : on barre ses multiples ; puis 5, puis 7… Ce qui reste, ce sont les nombres premiers. Plus de 2'000 ans après, c'est encore une des façons les plus rapides de les lister.",
fig:()=>{const P=[2,3,5,7,11,13,17,19,23,29];
return svg(300,120,`${Array.from({length:29},(_,k)=>k+2).map((n)=>{const i=n-2,x=22+(i%10)*26,y=22+Math.floor(i/ 10)*32;return`${P.includes(n)?`<circle cx="${x}" cy="${y-4}" r="11" class="f-soft" stroke="currentColor" stroke-width="0.8"/>`:""}${T(x,y,n,'style=\"font-size:12px\"')}${P.includes(n)?"":`<line x1="${x-9}" y1="${y-3}" x2="${x+9}" y2="${y-7}" class="f-accent"/>`}`;}).join("")}`,"le crible de 2 à 30");},
ex:()=>{const[n,c]=pk([[40,12],[50,15],[60,17],[70,19],[80,22],[100,25]]);
return{q:`Avec le crible d'Ératosthène, combien de nombres premiers trouve-t-on entre 1 et ${n} ?`,value:c,
sol:`Il suffit de barrer les multiples de 2, 3, 5 et 7 (car \\(11^2 > ${n}\\)). Il reste ${c} nombres premiers jusqu'à ${n}.`};}},
{t:"Événement",titre:"La carte de Mercator agrandit les pôles",lien:"Trigonométrie",ids:["trigo"],need:["trigo"],
txt:"En 1569, le cartographe flamand Gérard Mercator publie une carte du monde très pratique pour les marins : un cap constant y est une ligne droite. Mais pour garder les angles justes, la carte étire les régions loin de l'équateur : à la latitude φ, les distances sont agrandies d'un facteur 1/cos(φ). Sur cette carte, le Groenland paraît presque aussi grand que l'Afrique, alors qu'il est en réalité environ 14 fois plus petit.",
fig:()=>svg(300,120,`${[0,1,2,3,4,5,6].map((i)=>`<line x1="${30+i*33}" y1="6" x2="${30+i*33}" y2="114" class="f-line"/>`).join("")}<line x1="30" y1="60" x2="228" y2="60" class="f-accent" stroke-width="1.5"/>${[11,22,35,53].map((d)=>`<line x1="30" y1="${60-d}" x2="228" y2="${60-d}" class="f-line"/><line x1="30" y1="${60+d}" x2="228" y2="${60+d}" class="f-line"/>`).join("")}${T(262,64,"équateur",'style=\"font-size:11px\"')}`,"les parallèles s'écartent vers les pôles"),
ex:()=>{const a=pk([40,50,55,60,65,70]),v=r2(1/ Math.cos((a*Math.PI)/ 180),2);
return{q:`Sur une carte de Mercator, à la latitude ${a}°, les longueurs sont multipliées par \\(\\frac{1}{\\cos(${a}^\\circ)}\\). Quel est ce facteur, au centième ?`,value:v,
sol:`\\(\\cos(${a}^\\circ) \\approx ${dec(Math.cos((a*Math.PI)/ 180),4)}\\), donc \\(\\frac{1}{\\cos(${a}^\\circ)} \\approx ${dec(v)}\\). Les surfaces, elles, sont multipliées par le carré de ce facteur.`};}},
{t:"Événement",titre:"Le pied suisse mesurait 30 cm",lien:"Proportionnalité",ids:["prop"],sys:"CH",
txt:"Au début du XIXe siècle, chaque canton suisse a ses propres pieds, livres et aunes : un casse-tête pour le commerce. En 1835, plusieurs cantons signent un concordat qui fixe des unités communes, calculées sur le système métrique : le pied suisse vaut exactement 30 cm, la livre 500 g. Une loi fédérale de 1875 va plus loin : à partir du 1er janvier 1877, le mètre et le kilogramme deviennent obligatoires dans toute la Suisse.",
fig:()=>svg(300,90,`<rect x="40" y="35" width="220" height="22" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${Array.from({length:11},(_,i)=>`<line x1="${40+i*22}" y1="35" x2="${40+i*22}" y2="${i%5?44:52}" class="f-line"/>`).join("")}${T(150,25,"1 pied suisse",'style=\"font-size:12px\"')}${T(150,78,"= 30 cm",'style=\"font-size:12px\"')}`,"une règle d'un pied suisse"),
ex:()=>{const p=ri(12,90),v=r2(p*0.3,1);
return{q:`Un vieux plan d'architecte de 1850 indique une façade de ${p} pieds suisses. Combien de mètres cela fait-il ? (1 pied suisse = 30 cm)`,value:v,
sol:`\\(${p} \\cdot 0{,}3 = ${dec(v,1)}\\) m.`};}},
{t:"Événement",titre:"John Venn dessine des cercles qui se croisent",lien:"Ensembles",ids:["ensembles","proba"],need:["ensembles","proba"],
txt:"En 1880, le logicien anglais John Venn publie un article où il représente des raisonnements par des cercles qui se chevauchent : chaque cercle est un ensemble, la partie commune contient ce qui appartient aux deux. Ses diagrammes ont tellement de succès qu'on les utilise aujourd'hui partout, des cours de maths aux présentations d'entreprise. À Cambridge, le collège où il a étudié et enseigné lui rend hommage avec un vitrail en forme de diagramme.",
fig:()=>svg(300,110,`<circle cx="120" cy="55" r="42" class="f-soft" stroke="currentColor" stroke-width="1" fill-opacity="0.6"/><circle cx="180" cy="55" r="42" class="f-soft" stroke="currentColor" stroke-width="1" fill-opacity="0.6"/>${T(100,59,"A")}${T(200,59,"B")}${T(150,59,"A ∩ B",'style=\"font-size:11px\"')}`,"deux ensembles qui se croisent"),
ex:()=>{let n,a,b,c;do{n=ri(22,30);a=ri(8,16);b=ri(8,16);c=ri(2,Math.min(a,b)-2);}while(n-(a+b-c)<2);
const v=n-(a+b-c);
return{q:`Dans une classe de ${n} élèves, ${a} font du football, ${b} de la natation, et ${c} font les deux. Combien d'élèves ne font aucun de ces deux sports ?`,value:v,
sol:`Au moins un des deux sports : \\(${a} + ${b} - ${c} = ${a+b-c}\\) (on retire ceux comptés deux fois). Aucun : \\(${n} - ${a+b-c} = ${v}\\).`};}},
{t:"Portrait",titre:"Dorothy Vaughan apprend le langage des machines",lien:"Proportionnalité",ids:["prop"],
txt:"En 1943, Dorothy Vaughan, professeure de mathématiques, est engagée comme « calculatrice humaine » au centre de recherche aéronautique de Langley, aux États-Unis, dans une équipe de femmes noires tenues à l'écart par la ségrégation. En 1949, elle en devient la cheffe, une première pour une femme noire dans cette agence. Quand arrivent les ordinateurs IBM, elle comprend qu'ils vont remplacer les calculs à la main : elle apprend seule le langage de programmation FORTRAN, puis l'enseigne à son équipe.",
fig:()=>svg(300,100,`${[0,1,2,3].map((i)=>`<rect x="${30+i*40}" y="40" width="30" height="40" rx="4" class="f-soft" stroke="currentColor" stroke-width="0.8"/><circle cx="${45+i*40}" cy="30" r="8" class="f-soft" stroke="currentColor" stroke-width="0.8"/>`).join("")}<rect x="205" y="25" width="70" height="55" rx="4" class="f-fill2"/>${T(240,57,"IBM",'style=\"font-size:13px\"')}<path d="M184 52 L200 52 M194 47 L200 52 L194 57" class="f-accent" fill="none"/>`,"une équipe de calcul et un ordinateur"),
ex:()=>{const n=pk([4,5,6,8]),h=pk([2,3,4,5]),tot=n*h*pk([3,6,9]);
return{q:`Une équipe de ${n} calculatrices humaines effectue une série de calculs en ${tot/ n} heures, chacune travaillant autant. Combien d'heures faudrait-il à une seule d'entre elles pour faire tout le travail ?`,value:tot,
sol:`Le travail vaut \\(${n} \\cdot ${tot/ n} = ${tot}\\) heures de calcul pour une personne. C'est de la proportionnalité inverse : moins de monde, plus de temps.`};}},
{t:"Portrait",titre:"Pierre Bézier dessine des voitures avec des formules",lien:"Repère",ids:["cart"],need:["cart"],
txt:"Dans les années 1960, l'ingénieur Pierre Bézier, chez Renault, cherche à décrire les courbes des carrosseries par des calculs, pour que les machines puissent les découper. Il invente des courbes guidées par quelques « points de contrôle ». Paul de Casteljau, chez Citroën, avait trouvé la même idée dès 1959, mais son entreprise l'avait gardée secrète. Aujourd'hui, les « courbes de Bézier » dessinent les lettres de toutes les polices de caractères de nos écrans.",
fig:()=>svg(300,120,`<path d="M30 100 L110 15 L210 15 L270 100" class="f-line" fill="none" stroke-dasharray="4 3"/><path d="M30 100 C110 15 210 15 270 100" class="f-accent" fill="none" stroke-width="2.5"/>${[[30,100],[110,15],[210,15],[270,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" class="f-fill2"/>`).join("")}`,"une courbe de Bézier et ses points de contrôle"),
ex:()=>{let a,b;do{a=ri(-6,10);b=ri(-6,14);}while((a+b)%2!==0||(a+b)/ 2<2||a===b);
const c=ri(1,9),d=ri(1,9);
return{q:`La méthode de Paul de Casteljau commence par prendre des milieux. Quelle est l'abscisse du milieu de A(${a} ; ${c}) et B(${b} ; ${d}) ?`,value:(a+b)/ 2,
sol:`\\(x_M = \\frac{${a} + ${b<0?"("+b+")":b}}{2} = ${(a+b)/ 2}\\).`};}},
{t:"Anecdote",titre:"La courbe de Gauss sur un billet de banque",lien:"Statistiques",ids:["stats"],need:["stats"],
txt:"De 1991 à 2001, le billet allemand de 10 marks montrait le portrait de Carl Friedrich Gauss, et à côté de lui une courbe en cloche avec sa formule. Cette « courbe de Gauss » (ou loi normale) décrit la façon dont se répartissent beaucoup de mesures : la taille des adultes, les erreurs de mesure d'un astronome… La plupart des valeurs sont près de la moyenne, et plus on s'en éloigne, plus elles sont rares.",
fig:()=>svg(300,110,`<line x1="20" y1="88" x2="280" y2="88" class="f-line"/><path d="${Array.from({length:53},(_,i)=>{const x=20+i*5,z=(x-150)/ 40;return(i?"L":"M")+x+" "+(88-74*Math.exp(-z*z/ 2)).toFixed(1);}).join(" ")}" class="f-accent" fill="none" stroke-width="2"/><line x1="150" y1="14" x2="150" y2="88" class="f-line" stroke-dasharray="3 3"/>${T(150,108,"moyenne",'style=\"font-size:11px\"')}`,"une courbe en cloche"),
ex:()=>{const L=Array.from({length:4},()=>ri(156,188));let l=ri(160,184);l+=(5-((L.reduce((s,x)=>s+x,0)+l)%5))%5;L.push(l);const s=L.reduce((a,x)=>a+x,0);
return{q:`Cinq adultes mesurent ${L.join(" cm, ")} cm. Quelle est leur taille moyenne, en cm ?`,value:s/ 5,
sol:`\\(\\frac{${L.join(" + ")}}{5} = \\frac{${s}}{5} = ${s/ 5}\\) cm.`};}},






{t:"Événement",titre:"Huygens invente l'horloge à pendule",lien:"Racines carrées",ids:["rac"],need:["rac"],
txt:"Au Noël 1656, le savant hollandais Christiaan Huygens fait construire la première horloge réglée par un pendule. Les meilleures horloges d'avant dérivaient d'un quart d'heure par jour ; la sienne, d'à peine quelques dizaines de secondes. Le secret : un pendule met toujours le même temps pour faire un aller-retour, et ce temps ne dépend que de sa longueur. Pour doubler la durée d'une oscillation, il faut un pendule 4 fois plus long.",
fig:()=>svg(300,120,`<line x1="100" y1="10" x2="200" y2="10" class="f-line"/><line x1="150" y1="10" x2="150" y2="95" class="f-line" stroke-dasharray="4 3"/><line x1="150" y1="10" x2="185" y2="88" class="f-accent" stroke-width="2"/><circle cx="185" cy="88" r="9" class="f-fill2"/><path d="M120 92 Q150 110 180 92" class="f-line" fill="none" stroke-dasharray="3 3"/>`,"un pendule qui oscille"),
ex:()=>{const P=pk([1.5,2,3,4]),v=r2((9.81*P*P)/(4*Math.PI*Math.PI),2);
return{q:`La durée d'un aller-retour d'un pendule vaut \\(T = 2\\pi\\sqrt{\\frac{L}{9{,}81}}\\) (L en m, T en s). Quelle longueur faut-il pour que \\(T = ${dec(P,1)}\\) s ? (au centième de mètre)`,value:v,
sol:`On isole L : \\(L = 9{,}81 \\cdot \\left(\\frac{T}{2\\pi}\\right)^2 = 9{,}81 \\cdot \\left(\\frac{${dec(P,1)}}{2\\pi}\\right)^2 \\approx ${dec(v)}\\) m.${P===2?" C'est le « pendule qui bat la seconde » : presque exactement un mètre.":""}`};}},
{t:"Anecdote",titre:"Kepler mesure les tonneaux de son mariage",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"En 1613, pour son second mariage, l'astronome Johannes Kepler achète du vin. Le marchand mesure le contenu des tonneaux en plongeant une simple baguette en biais par le trou de remplissage, quelle que soit leur forme. Kepler doute de la méthode et se met à calculer des volumes de tonneaux. Il en tire un livre en 1615, <i>Nouvelle stéréométrie des tonneaux de vin</i>, où il découpe les solides en une infinité de petites tranches : une idée qui annonce le calcul intégral.",
fig:()=>svg(300,110,`<path d="M90 20 Q150 5 210 20 L210 90 Q150 105 90 90 Z" class="f-soft" stroke="currentColor" stroke-width="1"/>${[40,55,70].map((y)=>`<path d="M90 ${y} Q150 ${y-8} 210 ${y}" class="f-line" fill="none"/>`).join("")}<line x1="150" y1="2" x2="200" y2="95" class="f-accent" stroke-width="2"/>`,"un tonneau et la baguette du marchand"),
ex:()=>{const r=pk([25,30,35,40]),h=pk([80,90,100,120]),v=Math.round((Math.PI*r*r*h)/ 1000);
return{q:`On approche un tonneau par un cylindre de rayon ${r} cm et de hauteur ${h} cm. Quel est son volume, en litres ? (à l'unité ; \\(1\\ \\text{L} = 1\\text{'}000\\ \\text{cm}^3\\))`,value:v,
sol:`\\(V = \\pi \\cdot ${r}^2 \\cdot ${h} \\approx ${tm(Math.round(Math.PI*r*r*h))}\\ \\text{cm}^3\\), soit environ ${v} L. Un vrai tonneau est bombé : il contient un peu plus.`};}},
{t:"Anecdote",titre:"1897 : l'Indiana veut changer la valeur de π",lien:"Disque",ids:["disque"],need:["disque"],
txt:"En 1897, un médecin amateur de mathématiques, persuadé d'avoir résolu la quadrature du cercle, convainc un député de l'Indiana, aux États-Unis, de déposer un projet de loi sur sa « découverte ». Le texte, confus, revient à fixer π à 3,2. La Chambre le vote à l'unanimité ! Par chance, un professeur de mathématiques, Clarence Waldo, est au parlement ce jour-là pour une autre affaire ; il explique le problème aux sénateurs, qui reportent le vote indéfiniment. On ne change pas un nombre par une loi.",
fig:()=>svg(300,110,`<circle cx="150" cy="55" r="42" fill="none" class="f-line" stroke-width="1.5"/><line x1="108" y1="55" x2="192" y2="55" class="f-accent"/>${T(150,50,"d",'style=\"font-size:12px\"')}${T(250,40,"π ≠ 3,2",'style=\"font-size:14px\"')}`,"un cercle et son diamètre"),
ex:()=>{let d,v;do{d=ri(12,60);v=r2(d*(3.2-Math.PI),1);}while(v===1);
return{q:`Un cercle a un diamètre de ${d} cm. De combien de cm la « loi de l'Indiana » (π = 3,2) se tromperait-elle sur son périmètre ? (au dixième)`,value:v,
sol:`\\(${d} \\cdot 3{,}2 - ${d} \\cdot \\pi = ${d} \\cdot (3{,}2 - \\pi) \\approx ${dec(v,1)}\\) cm de trop.`};}},
{t:"Anecdote",titre:"La formule de Pick compte les points",lien:"Formules",ids:["formule"],
txt:"En 1899, le mathématicien autrichien Georg Pick, professeur à Prague, publie une formule étonnante. Dessine un polygone dont tous les sommets sont sur les points d'un quadrillage. Compte les points à l'intérieur (I) et ceux sur le bord (B). Alors son aire vaut I + B/2 − 1 carreaux, sans aucune mesure ! La formule est restée presque inconnue jusqu'en 1969, quand un livre de casse-tête l'a rendue célèbre.",
fig:()=>svg(300,120,`${Array.from({length:7},(_,i)=>Array.from({length:5},(_,j)=>`<circle cx="${60+i*30}" cy="${15+j*24}" r="2.2" class="f-txt"/>`).join("")).join("")}<path d="M60 111 L150 15 L240 63 L180 111 Z" class="f-accent" fill="none" stroke-width="2"/>`,"un polygone sur un quadrillage de points"),
ex:()=>{const I=ri(3,15),B=2*ri(3,8),v=I+B/ 2-1;
return{q:`Un polygone dessiné sur un quadrillage a ${I} points à l'intérieur et ${B} points sur son bord. Quelle est son aire, en carreaux ? (formule de Pick : \\(A = I + \\frac{B}{2} - 1\\))`,value:v,
sol:`\\(A = ${I} + \\frac{${B}}{2} - 1 = ${I} + ${B/ 2} - 1 = ${v}\\) carreaux.`};}},
{t:"Portrait",titre:"Joseph Plateau et les bulles de savon",lien:"Angles",ids:["angles"],need:["angles"],
txt:"Le physicien belge Joseph Plateau a étudié toute sa vie les films de savon, même après être devenu aveugle : ses proches regardaient pour lui et décrivaient ce qu'ils voyaient. Dans un livre de 1873, il énonce des lois : quand des bulles se collent, leurs parois se rencontrent toujours trois par trois, avec des angles de 120°. C'est aussi l'angle des hexagones réguliers des rayons de miel des abeilles.",
fig:()=>svg(300,110,`<path d="M120 55 L120 12 M120 55 L83 76 M120 55 L157 76" class="f-accent" stroke-width="2" fill="none"/><polygon points="${[0,1,2,3,4,5].map((k)=>{const a=(k*Math.PI)/ 3;return(230+30*Math.cos(a)).toFixed(1)+","+(52+30*Math.sin(a)).toFixed(1);}).join(" ")}" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(120,104,"trois parois à 120°",'style=\"font-size:11px\"')}${T(230,104,"hexagone",'style=\"font-size:11px\"')}`,"trois parois de savon à 120° et un hexagone"),
ex:()=>{const n=pk([5,8,9,10,12,15]),v=r2(((n-2)*180)/ n,1);
return{q:`Chaque angle d'un hexagone régulier mesure 120°. Combien mesure chaque angle d'un polygone régulier à ${n} côtés ? (au dixième si besoin)`,value:v,
sol:`La somme des angles vaut \\((${n} - 2) \\cdot 180^\\circ = ${(n-2)*180}^\\circ\\), donc chaque angle mesure \\(\\frac{${(n-2)*180}}{${n}} = ${dec(v,1)}^\\circ\\).`};}},
{t:"Événement",titre:"1905 : un employé de l'Office des brevets de Berne",lien:"Notation scientifique",ids:["sci","puiss"],need:["sci"],
txt:"En 1905, Albert Einstein a 26 ans. Il n'a pas trouvé de poste à l'université : il est « expert technique de 3e classe » à l'Office fédéral des brevets, à Berne, où il examine des inventions. Le soir, il écrit. Cette année-là, il publie quatre articles qui changent la physique, dont celui où apparaît l'idée qui deviendra E = mc² : la masse est une forme d'énergie. Une infime masse correspond à une énergie énorme, car c², la vitesse de la lumière au carré, vaut environ 9 · 10¹⁶.",
fig:()=>svg(300,100,`${T(150,50,"E = m · c²",'style=\"font-size:26px\"')}${T(150,82,"c ≈ 3 · 10⁸ m/s",'style=\"font-size:12px\"')}`,"la formule E = mc²"),
ex:()=>{const m=pk([2,3,5,7]),v=9*m;
return{q:`Avec \\(E = m c^2\\), \\(c^2 \\approx 9 \\cdot 10^{16}\\) (en unités du système international) et m = ${m} g, soit \\(${m} \\cdot 10^{-3}\\) kg, on obtient \\(E = a \\cdot 10^{13}\\) joules. Combien vaut a ?`,value:v,
sol:`\\(E = ${m} \\cdot 10^{-3} \\cdot 9 \\cdot 10^{16} = ${9*m} \\cdot 10^{13}\\) J. Une telle énergie correspond à la consommation électrique de milliers de foyers pendant une année.`};}},
{t:"Événement",titre:"Le tunnel d'Eupalinos, creusé par les deux bouts",lien:"Équations",ids:["eq1"],need:["eq1"],
txt:"Vers 530 avant notre ère, sur l'île grecque de Samos, l'ingénieur Eupalinos fait percer un tunnel d'environ un kilomètre à travers une montagne pour amener l'eau à la ville. Pour aller plus vite, deux équipes creusent en même temps, chacune depuis un versant. Sans boussole ni GPS, seulement avec des mesures et de la géométrie, elles se rejoignent sous la montagne avec un écart de quelques mètres. L'historien Hérodote le compte parmi les plus grandes merveilles des Grecs.",
fig:()=>svg(300,110,`<path d="M10 100 L120 20 Q150 8 180 20 L290 100 Z" class="f-soft" stroke="currentColor" stroke-width="1"/><line x1="60" y1="80" x2="145" y2="80" class="f-accent" stroke-width="3"/><line x1="240" y1="80" x2="155" y2="80" class="f-blue" stroke-width="3"/>${T(150,70,"?",'style=\"font-size:14px\"')}`,"deux équipes qui creusent vers le milieu"),
ex:()=>{const a=pk([12,14,15,16,18]),b=a+pk([2,3,4]),L=1036,v=r2(L/(a+b),1);
return{q:`Le tunnel mesure environ \\(1\\text{'}036\\) m. Une équipe avance de ${a} m par mois, l'autre de ${b} m par mois. Au bout de combien de mois se rejoignent-elles ? (au dixième)`,value:v,
sol:`Chaque mois, les deux équipes ensemble avancent de \\(${a} + ${b} = ${a+b}\\) m. On résout \\(${a+b}x = 1\\text{'}036\\) : \\(x = \\frac{1\\text{'}036}{${a+b}} \\approx ${dec(v,1)}\\) mois.`};}},
{t:"Anecdote",titre:"Le théorème de Morley, trouvé en 1899",lien:"Angles du triangle",ids:["angtri"],need:["angtri"],
txt:"La géométrie du triangle semblait épuisée depuis les Grecs. Pourtant, en 1899, le mathématicien anglais Frank Morley découvre ceci : dans n'importe quel triangle, on coupe chaque angle en trois parts égales ; les droites voisines se croisent en trois points qui forment toujours un triangle équilatéral. Personne ne l'avait remarqué en plus de 2'000 ans.",
fig:()=>svg(300,120,`<polygon points="30,110 270,110 110,12" class="f-line" fill="none" stroke-width="1.5"/><polygon points="112,88 152,88 132,54" class="f-fill2" stroke="currentColor" stroke-width="1"/>`,"un triangle et le triangle équilatéral de Morley"),
ex:()=>{let a,b;do{a=ri(30,90);b=ri(30,90);}while(a+b>150||(180-a-b)%3!==0||a%3||b%3);
const c=180-a-b;
return{q:`Un triangle a deux angles de ${a}° et ${b}°. Pour la construction de Morley, on coupe le troisième angle en trois parts égales. Combien mesure chaque part ?`,value:c/ 3,
sol:`Troisième angle : \\(180^\\circ - ${a}^\\circ - ${b}^\\circ = ${c}^\\circ\\). Chaque part : \\(\\frac{${c}}{3} = ${c/ 3}^\\circ\\).`};}},





{t:"Anecdote",titre:"Le signe × a été inventé en 1631",lien:"Priorités",ids:["prio"],
txt:"Pendant des siècles, on écrivait les calculs en toutes lettres. Le signe × de la multiplication apparaît en 1631 dans un manuel du pasteur anglais William Oughtred, <i>Clavis mathematicae</i>. Leibniz ne l'aimait pas, parce qu'on le confond avec la lettre x : il proposa le point, qu'on utilise encore dans plusieurs pays, dont la Suisse et l'Allemagne. La barre de fraction, elle, était déjà employée par Fibonacci au XIIIe siècle, et le signe % vient d'une abréviation italienne de « per cento », qui s'est déformée au fil des copies.",
fig:()=>svg(300,90,`${["×","·","÷","%"].map((s,i)=>`<rect x="${30+i*64}" y="20" width="48" height="48" rx="10" class="${i?"f-soft":"f-fill2"}"/>${T(54+i*64,52,s,'style=\"font-size:24px\"')}`).join("")}`,"les signes ×, point, ÷ et %"),
ex:()=>{const a=ri(3,9),b=ri(3,9),c=ri(2,9),d=ri(2,6);
return{q:`Calcule \\(${a} + ${b} \\cdot ${c} - ${d}\\).`,value:a+b*c-d,
sol:`La multiplication d'abord : \\(${b} \\cdot ${c} = ${b*c}\\). Puis de gauche à droite : \\(${a} + ${b*c} - ${d} = ${a+b*c-d}\\).`};}},
{t:"Portrait",titre:"Lewis Carroll, le logicien d'Alice",lien:"Calcul",ids:["arith"],
txt:"L'auteur d'<i>Alice au pays des merveilles</i> (1865) s'appelait en réalité Charles Dodgson. Il enseignait les mathématiques au collège Christ Church d'Oxford et a écrit des livres de géométrie et de logique. Il adorait les énigmes et les jeux de nombres, qu'il glissait dans ses histoires et ses lettres à des enfants. Dans Alice, l'héroïne tente de réciter ses tables de multiplication et s'embrouille : « quatre fois cinq font douze, quatre fois six font treize… ».",
fig:()=>svg(300,100,`${T(150,40,"4 × 5 = 12 ?",'style=\"font-size:20px\"')}${T(150,75,"4 × 6 = 13 ?",'style=\"font-size:20px\"')}<line x1="95" y1="34" x2="205" y2="34" class="f-accent" stroke-width="2"/><line x1="95" y1="69" x2="205" y2="69" class="f-accent" stroke-width="2"/>`,"les tables embrouillées d'Alice"),
ex:()=>{const n=ri(3,9);
return{q:`Alice récite « 4 fois 5 font 12, 4 fois 6 font 13, 4 fois 7 font 14… » : à chaque ligne, son résultat n'augmente que de 1. Que dit-elle pour « 4 fois ${5+n} » ? (en suivant sa logique)`,value:12+n,
sol:`Elle part de 12 pour « 4 fois 5 » et ajoute 1 à chaque fois : \\(12 + ${n} = ${12+n}\\). Le vrai résultat serait \\(4 \\cdot ${5+n} = ${4*(5+n)}\\) : il augmente de 4 à chaque ligne.`};}},
{t:"Portrait",titre:"Lambert démontre que π n'est pas une fraction",lien:"Ensembles de nombres",ids:["ensco"],need:["ensco"],
txt:"Johann Heinrich Lambert, né en 1728 à Mulhouse, alors ville alliée des Suisses, est fils de tailleur et quitte l'école à 12 ans. Autodidacte, il devient l'un des grands savants de son temps à l'Académie de Berlin. En 1761, il démontre que π est irrationnel : il ne s'écrira jamais comme une fraction exacte, et ses décimales ne se répètent jamais. 22/7 ou 355/113 ne sont que des approximations.",
fig:()=>svg(300,100,`${T(150,38,"π = 3,14159265358979…",'style=\"font-size:18px\"')}${T(150,72,"π ≠ a / b",'style=\"font-size:16px\"')}`,"π n'est pas une fraction"),
ex:()=>{const[a,b]=pk([[22,7],[25,8],[333,106],[311,99]]),v=r2(Math.abs(a/ b-Math.PI)*1e4,2);
return{q:`L'approximation \\(\\frac{${a}}{${b}}\\) s'écarte de π d'une petite quantité. Combien vaut cet écart multiplié par \\(10\\text{'}000\\) ? (au centième)`,value:v,
sol:`\\(\\frac{${a}}{${b}} \\approx ${dec(a/ b,7)}\\) et \\(\\pi \\approx 3{,}1415927\\). Écart \\(\\cdot 10\\text{'}000 \\approx ${dec(v)}\\). Aussi proche soit-elle, une fraction ne tombe jamais exactement sur π.`};}},
{t:"Événement",titre:"Snellius mesure la Hollande en triangles",lien:"Trigonométrie",ids:["trigo"],need:["trigo"],
txt:"En 1615, le Néerlandais Willebrord Snellius veut mesurer la Terre, comme Ératosthène. Plutôt que d'arpenter des centaines de kilomètres, il mesure une seule base au sol, puis vise d'un clocher à l'autre et relève les angles : une chaîne de triangles relie les villes d'Alkmaar à Berg-op-Zoom. Avec la trigonométrie, il calcule toutes les distances. Cette « triangulation » servira pendant trois siècles à faire toutes les cartes, y compris celle de la Suisse.",
fig:()=>svg(300,110,`<path d="M30 90 L90 25 L150 85 L210 20 L270 80 Z M90 25 L210 20 M150 85 L30 90" class="f-line" fill="none"/><path d="M30 90 L150 85" class="f-accent" stroke-width="3"/>${[[30,90],[90,25],[150,85],[210,20],[270,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" class="f-fill2"/>`).join("")}${T(90,104,"base mesurée",'style=\"font-size:11px\"')}`,"une chaîne de triangles entre clochers"),
ex:()=>{const b=pk([2,3,4,5]),a=pk([35,40,50,55,60,65]),v=r2(b*Math.tan((a*Math.PI)/ 180),2);
return{q:`Une base de ${b} km est mesurée au sol entre A et B. Depuis A, on vise un clocher C situé à angle droit au-dessus de B, avec un angle de ${a}° entre AB et AC. Quelle est la distance BC, en km ? (au centième)`,value:v,
sol:`Dans le triangle rectangle en B : \\(BC = AB \\cdot \\tan(${a}^\\circ) = ${b} \\cdot \\tan(${a}^\\circ) \\approx ${dec(v)}\\) km.`};}},
{t:"Anecdote",titre:"Le paradoxe du menteur",lien:"Argumenter",ids:["arith"],
txt:"Au VIe siècle avant notre ère, on attribue au Crétois Épiménide la phrase « Tous les Crétois sont des menteurs ». Plus tard, les Grecs en tirent une énigme plus pure : « Cette phrase est fausse. » Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie ! Ce paradoxe a occupé les logiciens pendant 2'500 ans. Au XXe siècle, il inspire Kurt Gödel, qui démontre en 1931 que, dans tout système de règles assez riche, certaines vérités mathématiques ne peuvent pas être démontrées.",
fig:()=>svg(300,90,`<rect x="40" y="25" width="220" height="40" rx="10" class="f-soft"/>${T(150,51,"« Cette phrase est fausse. »",'style=\"font-size:14px\"')}<path d="M260 45 Q285 45 285 70 Q285 85 150 85 Q20 85 20 65 Q20 45 40 45" class="f-accent" fill="none"/>`,"une phrase qui parle d'elle-même"),
ex:()=>{const n=ri(3,9),v=2**n;
return{q:`Une énigme contient ${n} affirmations, chacune vraie ou fausse. Combien de combinaisons « vrai / faux » faut-il examiner en tout ?`,value:v,
sol:`Chaque affirmation a 2 possibilités : \\(2^{${n}} = ${v}\\) combinaisons.`};}},
{t:"Portrait",titre:"Marjorie Lee Browne, professeure avant tout",lien:"Équations",ids:["eq1"],need:["eq1"],
txt:"Marjorie Lee Browne est, en 1949, l'une des premières femmes afro-américaines à obtenir un doctorat de mathématiques aux États-Unis, à une époque où la ségrégation lui ferme de nombreuses portes. Elle consacre sa vie à l'enseignement, à l'université North Carolina Central, et forme des générations de professeurs de maths. En 1960, elle obtient un des premiers ordinateurs pour son université, convaincue que ses étudiants doivent apprendre à programmer.",
fig:()=>svg(300,100,`<rect x="70" y="20" width="160" height="62" rx="4" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(150,56,"3x + 5 = 20",'style=\"font-size:18px\"')}`,"un tableau avec une équation"),
ex:()=>{const a=ri(3,9),x=ri(2,12),b=ri(2,20);
return{q:`Résous \\(${a}x + ${b} = ${a*x+b}\\).`,value:x,
sol:`\\(${a}x = ${a*x+b} - ${b} = ${a*x}\\), donc \\(x = \\frac{${a*x}}{${a}} = ${x}\\).`};}},




{t:"Événement",titre:"1713 : la loi des grands nombres",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"Le Bâlois Jacques Bernoulli a travaillé vingt ans sur un livre consacré au hasard, l'<i>Ars Conjectandi</i> (« l'art de conjecturer »), publié en 1713, huit ans après sa mort. Il y démontre ce qu'on appelle aujourd'hui la loi des grands nombres : en répétant une expérience un très grand nombre de fois, la fréquence observée se rapproche de la probabilité. Une pièce ne tombe pas exactement 5 fois sur pile en 10 lancers, mais sur 10'000 lancers, on sera très près de la moitié.",
fig:()=>svg(300,110,`<line x1="25" y1="55" x2="285" y2="55" class="f-line" stroke-dasharray="4 3"/><path d="${[0.9,0.2,0.75,0.35,0.62,0.42,0.57,0.46,0.53,0.48,0.51,0.49,0.505,0.5].map((f,i)=>(i?"L":"M")+(25+i*20)+" "+(100-f*90).toFixed(1)).join(" ")}" class="f-accent" fill="none" stroke-width="2"/>${T(270,48,"1/2",'style="font-size:11px"')}`,"une fréquence qui se rapproche de un demi"),
ex:()=>{const n=pk([60,120,300,600,900]);
return{q:`On lance un dé équilibré ${n} fois. Combien de 6 peut-on s'attendre à obtenir environ ?`,value:n/ 6,
sol:`La probabilité d'un 6 est \\(\\frac{1}{6}\\) : \\(${n} \\cdot \\frac{1}{6} = ${n/ 6}\\). Le nombre réel s'en écarte un peu, mais l'écart relatif diminue quand on lance plus.`};}},
{t:"Anecdote",titre:"Le problème de Bâle, résolu par Euler",lien:"Fractions",ids:["fracadd"],need:["fracadd"],
txt:"Que vaut la somme infinie 1 + 1/4 + 1/9 + 1/16 + …, celle des inverses des carrés ? Posée en 1650, la question résiste aux plus grands, dont les frères Bernoulli de Bâle, d'où son nom de « problème de Bâle ». En 1734, le jeune Leonhard Euler, Bâlois lui aussi, trouve la réponse et stupéfie tout le monde : la somme vaut π²/6, environ 1,645. Que vient faire π, le nombre du cercle, dans une somme de fractions ?",
fig:()=>svg(300,100,`${[1,1/ 4,1/ 9,1/ 16,1/ 25,1/ 36].reduce((a,v,i)=>{const x=a.x;a.g+=`<rect x="${x}" y="40" width="${v*150}" height="26" class="${i%2?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="0.6"/>`;a.x+=v*150;return a;},{x:20,g:""}).g}<line x1="${20+150*Math.PI**2/ 6}" y1="30" x2="${20+150*Math.PI**2/ 6}" y2="76" class="f-accent" stroke-width="2"/>${T(20+150*Math.PI**2/ 6,92,"π²/6",'style="font-size:12px"')}`,"les morceaux 1, 1/4, 1/9… qui s'approchent de π²/6"),
ex:()=>{const n=pk([2,3,4]);const num=[1,5,49,205][n-1],den=[1,4,36,144][n-1];
return{q:`Calcule la somme des ${n} premiers termes : \\(${["1","1 + \\frac{1}{4}","1 + \\frac{1}{4} + \\frac{1}{9}","1 + \\frac{1}{4} + \\frac{1}{9} + \\frac{1}{16}"][n-1]}\\). Donne le résultat sous forme décimale, au millième.`,value:r2(num/ den,3),
sol:`Au dénominateur commun : \\(\\frac{${num}}{${den}} \\approx ${dec(num/ den,3)}\\). On s'approche lentement de \\(\\frac{\\pi^2}{6} \\approx 1{,}645\\).`};}},
{t:"Anecdote",titre:"De Moivre et la suite de son sommeil",lien:"Équations",ids:["eq1"],need:["eq1"],
txt:"Abraham de Moivre, mathématicien français réfugié à Londres, est connu pour ses travaux sur le hasard. Une histoire, rapportée de son vivant mais peut-être embellie, raconte que, vieux, il remarqua qu'il dormait chaque jour un quart d'heure de plus. Il aurait calculé que le jour où il dormirait 24 heures serait le 27 novembre 1754… et il mourut ce jour-là. Légende ou pas, son calcul est une simple équation.",
fig:()=>svg(300,100,`${[0,1,2,3,4,5].map((i)=>`<rect x="${30+i*42}" y="${80-(40+i*6)}" width="30" height="${40+i*6}" class="f-fill2"/>`).join("")}${T(150,96,"+ 15 min chaque jour",'style="font-size:12px"')}`,"un sommeil qui s'allonge chaque jour"),
ex:()=>{const h=pk([8,9,10,12]),m=pk([15,20,30]),v=((24-h)*60)/ m;
return{q:`Quelqu'un dort ${h} h aujourd'hui et ${m} minutes de plus chaque jour. Dans combien de jours dormira-t-il 24 h ?`,value:v,
sol:`Il manque \\(24 - ${h} = ${24-h}\\) h, soit \\(${(24-h)*60}\\) min. On résout \\(${m}n = ${(24-h)*60}\\) : \\(n = ${v}\\) jours.`};}},
{t:"Événement",titre:"ERMETH, l'ordinateur construit à l'ETH",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En 1950, l'École polytechnique fédérale de Zurich loue la Z4 de l'ingénieur allemand Konrad Zuse : c'est alors le seul ordinateur en service en Europe continentale. Puis les mathématiciens Eduard Stiefel et Heinz Rutishauser et l'ingénieur Ambros Speiser décident de construire leur propre machine. ERMETH, grande comme une pièce entière, calcule dès 1956 ; elle sert jusqu'en 1963 aux ingénieurs suisses, entre autres pour des calculs de barrages. Rutishauser contribue ensuite à créer un des premiers langages de programmation, Algol.",
fig:()=>svg(300,100,`${[0,1,2,3,4].map((i)=>`<rect x="${30+i*50}" y="20" width="40" height="64" rx="3" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${[0,1,2,3].map((j)=>`<circle cx="${42+i*50+(j%2)*16}" cy="${34+Math.floor(j/ 2)*14}" r="3" class="f-fill2"/>`).join("")}`).join("")}`,"les armoires d'un ordinateur des années 1950"),
ex:()=>{const a=pk([9,10,12]),b=pk([6,7,8]),v=10**(a-b);
return{q:`Une machine effectue \\(10^{${b}}\\) opérations par seconde. Combien de secondes lui faut-il pour un calcul de \\(10^{${a}}\\) opérations ?`,value:v,
sol:`\\(\\frac{10^{${a}}}{10^{${b}}} = 10^{${a-b}} = ${tm(v)}\\) s. Un téléphone actuel fait plus de \\(10^{11}\\) opérations par seconde.`};}},
{t:"Anecdote",titre:"Le soroban, le boulier qui calcule plus vite qu'une calculatrice",lien:"Calcul",ids:["arith"],
txt:"Au Japon, le soroban est un boulier : sur chaque tige, une boule du haut vaut 5, et quatre boules du bas valent 1 chacune. Chaque tige est un rang : unités, dizaines, centaines… En 1946, à Tokyo, un concours oppose un employé armé d'un soroban à un soldat américain équipé d'une calculatrice électrique : le soroban gagne la plupart des épreuves. Aujourd'hui encore, des enfants s'entraînent au « calcul mental sur boulier imaginaire ».",
fig:()=>svg(300,110,`<rect x="40" y="10" width="220" height="90" rx="6" fill="none" class="f-line"/><line x1="40" y1="38" x2="260" y2="38" class="f-line"/>${[[2,3],[0,4],[1,1]].map(([u,d],i)=>{const x=95+i*55;return`<line x1="${x}" y1="10" x2="${x}" y2="100" class="f-line"/><circle cx="${x}" cy="${u?32:20}" r="7" class="f-fill2"/>${[0,1,2,3].map((k)=>`<circle cx="${x}" cy="${k<d?46+k*12:58+k*12}" r="6" class="f-soft" stroke="currentColor" stroke-width="0.8"/>`).join("")}`;}).join("")}`,"un soroban"),
ex:()=>{const c=ri(1,9),d=ri(0,9),u=ri(1,9),v=100*c+10*d+u,b=(x)=>(x>=5?"la boule du haut et "+(x-5)+" du bas":x+" boule"+(x>1?"s":"")+" du bas");
return{q:`Sur un soroban, on lit : centaines, ${b(c)} ; dizaines, ${b(d)} ; unités, ${b(u)}. Quel nombre est affiché ? (la boule du haut vaut 5)`,value:v,
sol:`Centaines : ${c}, dizaines : ${d}, unités : ${u}. Le nombre est ${v}.`};}},
{t:"Événement",titre:"1970 : le ballon aux 32 faces",lien:"Solides",ids:["vol"],
txt:"Pour la Coupe du monde de football de 1970 au Mexique, la marque fabriquant le ballon présente le « Telstar » : 12 pentagones noirs et 20 hexagones blancs, pour être bien visible à la télévision en noir et blanc. Cette forme est un solide connu depuis Archimède : l'icosaèdre tronqué, qu'on obtient en coupant les 12 pointes d'un icosaèdre. Gonflé, il devient presque une sphère. La même forme se retrouve en chimie : une molécule de carbone découverte en 1985, le fullerène, a un atome à chaque sommet d'un icosaèdre tronqué.",
fig:()=>svg(300,110,`<circle cx="150" cy="55" r="48" class="f-soft" stroke="currentColor" stroke-width="1"/><polygon points="${[0,1,2,3,4].map((k)=>{const a=-Math.PI/ 2+(k*2*Math.PI)/ 5;return(150+16*Math.cos(a)).toFixed(1)+","+(55+16*Math.sin(a)).toFixed(1);}).join(" ")}" class="f-txt"/>${[0,1,2,3,4].map((k)=>{const a=-Math.PI/ 2+(k*2*Math.PI)/ 5+Math.PI/ 5;return`<line x1="${(150+14*Math.cos(a)).toFixed(1)}" y1="${(55+14*Math.sin(a)).toFixed(1)}" x2="${(150+44*Math.cos(a)).toFixed(1)}" y2="${(55+44*Math.sin(a)).toFixed(1)}" class="f-line"/>`;}).join("")}`,"un ballon de football à pentagones et hexagones"),
ex:()=>{const ask=pk(["arêtes","sommets"]);
return ask==="arêtes"
?{q:`Le ballon a 12 faces à 5 côtés et 20 faces à 6 côtés. Chaque arête est partagée par 2 faces. Combien a-t-il d'arêtes ?`,value:90,
sol:`\\(\\frac{12 \\cdot 5 + 20 \\cdot 6}{2} = \\frac{180}{2} = 90\\) arêtes.`}
:{q:`Le ballon a 12 faces à 5 côtés et 20 faces à 6 côtés. Chaque sommet est partagé par 3 faces. Combien a-t-il de sommets ?`,value:60,
sol:`\\(\\frac{12 \\cdot 5 + 20 \\cdot 6}{3} = \\frac{180}{3} = 60\\) sommets, comme les 60 atomes de la molécule C₆₀.`};}},





{t:"Événement",titre:"Neptune, trouvée au bout d'un calcul",lien:"Division",ids:["decdiv"],
txt:"Au début du XIXe siècle, la planète Uranus ne suit pas tout à fait la trajectoire prévue. Le Français Urbain Le Verrier suppose qu'une planète inconnue, plus lointaine, la tire. Pendant des mois, il calcule où elle devrait se trouver, puis envoie le résultat à l'astronome allemand Johann Galle. Le 23 septembre 1846, le soir même où il reçoit la lettre, Galle pointe sa lunette : Neptune est là, à moins d'un degré de la position calculée. On a découvert une planète « au bout de la plume ».",
fig:()=>svg(300,110,`<circle cx="40" cy="55" r="12" class="f-fill2"/>${[60,95,130].map((r)=>`<circle cx="40" cy="55" r="${r}" class="f-line" fill="none"/>`).join("")}<circle cx="${40+95}" cy="55" r="6" class="f-soft" stroke="currentColor"/><circle cx="${40+130}" cy="55" r="6" class="f-fill2"/>${T(135,40,"Uranus",'style="font-size:11px"')}${T(170,80,"Neptune ?",'style="font-size:11px"')}`,"Uranus et la planète cherchée"),
ex:()=>{const y=pk([2026,2030,2040,2100]),v=r2((y-1846)/ 164.8,2);
return{q:`Neptune met environ 164,8 ans à faire le tour du Soleil. Combien de tours a-t-elle faits entre sa découverte en 1846 et l'an ${y} ? (au centième)`,value:v,
sol:`\\(\\frac{${y} - 1846}{164{,}8} = \\frac{${y-1846}}{164{,}8} \\approx ${dec(v)}\\) tour. En 2011, Neptune avait bouclé son premier tour complet depuis sa découverte.`};}},
{t:"Anecdote",titre:"Le volume de la grande pyramide",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"La pyramide de Khéops, à Gizeh, a été bâtie il y a environ 4'500 ans. Sa base carrée mesure environ 230 m de côté, et elle s'élevait à l'origine à environ 146 m : pendant près de 4'000 ans, ce fut la plus haute construction humaine. Les Égyptiens savaient déjà calculer le volume d'une pyramide : un papyrus de Moscou montre même celui d'une pyramide tronquée. Pour une pyramide entière, on prend le tiers du volume du prisme de même base et de même hauteur.",
fig:()=>svg(300,110,`<polygon points="40,95 200,95 260,70 150,12" class="f-soft" stroke="currentColor" stroke-width="1"/><line x1="150" y1="12" x2="200" y2="95" class="f-line"/><line x1="150" y1="12" x2="150" y2="83" class="f-accent" stroke-dasharray="4 3"/>${T(165,60,"h",'style="font-size:12px"')}`,"une pyramide à base carrée"),
ex:()=>{const[nom,c,h]=pk([["Khéops",230,146],["Khéphren",215,143.5],["Mykérinos",105,65]]),v=r2((c*c*h)/ 3/ 1e6,2);
return{q:`La pyramide de ${nom} a une base carrée d'environ ${c} m de côté et une hauteur d'environ ${String(h).replace(".",",")} m. Quel est son volume, en millions de m³ ? (au centième)`,value:v,
sol:`\\(V = \\frac{1}{3} \\cdot ${c}^2 \\cdot ${dec(h,1)} \\approx ${tm(Math.round((c*c*h)/ 3))}\\ \\text{m}^3\\), soit environ ${String(v).replace(".",",")} millions de m³.`};}},
{t:"Événement",titre:"1961 : le barrage de la Grande-Dixence",lien:"Division",ids:["decdiv"],sys:"CH",
txt:"Au fond du val des Dix, en Valais, le barrage de la Grande-Dixence est achevé en 1961 après dix ans de travaux. Avec 285 m de haut, c'est le plus haut barrage-poids du monde : il tient l'eau par sa seule masse, environ 6 millions de m³ de béton, plus que la grande pyramide de Khéops. Son lac collecte l'eau de glaciers jusqu'à Zermatt, par des galeries creusées dans la montagne, et produit de l'électricité surtout en hiver.",
fig:()=>svg(300,110,`<path d="M20 100 L120 20 L140 20 L170 100 Z" class="f-fill2"/><path d="M140 20 L170 100 L290 100 L290 32 Z" class="f-soft"/><line x1="12" y1="20" x2="12" y2="100" class="f-accent"/>${T(40,64,"285 m",'style="font-size:11px"')}`,"la coupe d'un barrage-poids et son lac"),
ex:()=>{const t=pk([4,6,8,10]),v=6e6/ t;
return{q:`Le barrage contient environ 6 millions de m³ de béton. Une bétonnière en transporte ${t} m³. Combien faudrait-il de voyages de bétonnière ?`,value:v,
sol:`\\(\\frac{6\\text{'}000\\text{'}000}{${t}} = ${tm(v)}\\) voyages. En réalité, le béton était fabriqué sur place et transporté par des bennes sur câbles.`};}},
{t:"Événement",titre:"Jacquard tisse avec des cartes perforées",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1804, le Lyonnais Joseph-Marie Jacquard met au point un métier à tisser commandé par des cartes en carton percées de trous. Chaque trou laisse passer une aiguille qui soulève un fil, chaque absence de trou le laisse en place : une suite de cartes « programme » le motif du tissu. Le même principe servira à Babbage pour sa machine à calculer, puis aux premiers ordinateurs, qui ont lu des cartes perforées jusque dans les années 1970.",
fig:()=>svg(300,100,`<rect x="40" y="15" width="220" height="70" rx="6" class="f-soft" stroke="currentColor" stroke-width="1"/>${Array.from({length:24},(_,i)=>{const x=60+(i%8)*25,y=30+Math.floor(i/ 8)*20;return[1,0,1,1,0,0,1,0,0,1,1,0,1,0,0,1,1,1,0,0,1,0,1,1][i]?`<circle cx="${x}" cy="${y}" r="6" class="f-txt"/>`:"";}).join("")}`,"une carte perforée"),
ex:()=>{const n=ri(5,12),v=2**n;
return{q:`Une rangée d'une carte compte ${n} positions ; chacune est percée ou non. Combien de rangées différentes peut-on percer ?`,value:v,
sol:`Chaque position a 2 états : \\(2^{${n}} = ${tm(v)}\\) rangées possibles.`};}},
{t:"Anecdote",titre:"Des coiffeurs calculent les tables de Prony",lien:"Proportionnalité",ids:["prop"],
txt:"Après la Révolution, la France adopte le système métrique et l'angle droit divisé en 100 grades. Il faut de nouvelles tables de logarithmes et de trigonométrie, immenses. L'ingénieur Gaspard de Prony organise le calcul comme une usine : quelques mathématiciens choisissent les formules, des calculateurs préparent, et des dizaines d'exécutants ne font que des additions et des soustractions. Selon Charles Babbage, beaucoup étaient d'anciens coiffeurs, privés de travail depuis que les perruques étaient passées de mode.",
fig:()=>svg(300,100,`<polygon points="150,12 120,40 180,40" class="f-fill2"/>${[0,1,2,3].map((i)=>`<rect x="${78+i*38}" y="50" width="28" height="16" rx="3" class="f-soft" stroke="currentColor" stroke-width="0.6"/>`).join("")}${Array.from({length:9},(_,i)=>`<circle cx="${46+i*26}" cy="85" r="7" class="f-soft" stroke="currentColor" stroke-width="0.6"/>`).join("")}`,"une organisation en pyramide : formules, préparation, additions"),
ex:()=>{const n=pk([40,60,80]),j=pk([10,12,15]),w=n*j,k=pk([20,30,48]);
return{q:`${n} calculateurs font une série de tables en ${j} jours. Combien de jours faudrait-il à ${k} calculateurs, travaillant au même rythme ? (au dixième)`,value:r2(w/ k,1),
sol:`Le travail vaut \\(${n} \\cdot ${j} = ${w}\\) journées. Avec ${k} personnes : \\(\\frac{${w}}{${k}} \\approx ${dec(w/ k,1)}\\) jours.`};}},





{t:"Événement",titre:"1775 : l'Académie refuse les quadratures du cercle",lien:"Disque",ids:["disque"],need:["disque"],
txt:"Depuis l'Antiquité, on cherche à construire à la règle et au compas un carré de même aire qu'un disque : c'est la « quadrature du cercle ». Au XVIIIe siècle, l'Académie des sciences de Paris reçoit chaque année des dizaines de prétendues solutions, toutes fausses. En 1775, elle décide de ne plus en examiner aucune. Elle avait raison : en 1882, Ferdinand von Lindemann démontre que la quadrature est impossible, à cause d'une propriété du nombre π.",
fig:()=>svg(300,110,`<circle cx="95" cy="55" r="40" class="f-soft" stroke="currentColor" stroke-width="1"/><rect x="${205-35.4}" y="${55-35.4}" width="70.9" height="70.9" class="f-fill2" stroke="currentColor" stroke-width="1"/>${T(150,60,"=",'style="font-size:20px"')}`,"un disque et un carré de même aire"),
ex:()=>{const r=ri(3,15),v=r2(Math.sqrt(Math.PI)*r,2);
return{q:`Un disque a un rayon de ${r} cm. Quel devrait être le côté d'un carré de même aire ? (au centième)`,value:v,
sol:`Aire du disque : \\(\\pi \\cdot ${r}^2 \\approx ${dec(Math.PI*r*r)}\\ \\text{cm}^2\\). Côté du carré : \\(\\sqrt{${dec(Math.PI*r*r)}} = ${r}\\sqrt{\\pi} \\approx ${dec(v)}\\) cm. On sait le calculer, mais pas le construire exactement à la règle et au compas.`};}},
{t:"Événement",titre:"1696 : Bernoulli défie l'Europe",lien:"Pythagore",ids:["pyth"],need:["pyth"],
txt:"En juin 1696, le Bâlois Johann Bernoulli lance un dé équilibréfi dans une revue savante : quelle est la courbe sur laquelle une bille glisse le plus vite d'un point à un autre plus bas ? Ce n'est pas la ligne droite ! Plusieurs savants répondent, dont Leibniz, Jacques Bernoulli, le frère rival, et une solution anonyme venue d'Angleterre. Johann y reconnaît aussitôt Isaac Newton : « On reconnaît le lion à sa griffe. » La courbe la plus rapide est un arc de cycloïde.",
fig:()=>svg(300,110,`<circle cx="30" cy="12" r="5" class="f-fill2"/><circle cx="270" cy="82" r="5" class="f-fill2"/><line x1="30" y1="12" x2="270" y2="82" class="f-line" stroke-dasharray="4 3"/><path d="${Array.from({length:41},(_,i)=>{const t=(i/ 40)*4.21,x=30+47.2*(t-Math.sin(t)),y=12+47.2*(1-Math.cos(t));return(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);}).join(" ")}" class="f-accent" fill="none" stroke-width="2"/>`,"la droite et la courbe la plus rapide"),
ex:()=>{const[a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]);
return{q:`Une rampe droite descend de ${a} m sur une distance horizontale de ${b} m. Quelle est sa longueur, en m ?`,value:c,
sol:`\\(\\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a*a+b*b}} = ${c}\\) m. Le chemin le plus court n'est pourtant pas le plus rapide : une bille va plus vite sur une courbe qui plonge d'abord.`};}},
{t:"Anecdote",titre:"Les cigales qui comptent en nombres premiers",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"En Amérique du Nord vivent des cigales étonnantes : elles passent 13 ou 17 ans sous terre, puis sortent toutes ensemble, par milliards, la même année. 13 et 17 sont des nombres premiers. Une hypothèse, encore discutée, l'explique ainsi : un prédateur qui revient tous les 2, 3, 4 ou 6 ans ne tombe que rarement sur une année de sortie. Avec un cycle premier, les rencontres sont les plus rares possible.",
fig:()=>svg(300,100,`${Array.from({length:35},(_,i)=>`<rect x="${15+i*7.8}" y="40" width="6" height="20" class="${i%13===0&&i?"f-fill2":"f-soft"}"/>${i%6===0&&i?`<circle cx="${18+i*7.8}" cy="72" r="3" class="f-accent"/>`:""}`).join("")}${T(150,30,"sorties tous les 13 ans",'style="font-size:11px"')}${T(150,92,"prédateur tous les 6 ans",'style="font-size:11px"')}`,"les années de sortie et celles du prédateur"),
ex:()=>{const c=pk([13,17]),p=pk([4,5,6]),v=c*p;
return{q:`Des cigales sortent tous les ${c} ans, un prédateur revient tous les ${p} ans. Ils se rencontrent cette année. Dans combien d'années se rencontreront-ils à nouveau ?`,value:v,
sol:`On cherche le plus petit multiple commun de ${c} et ${p}. Comme ${c} est premier et ne divise pas ${p} : \\(${c} \\cdot ${p} = ${v}\\) ans.`};}},
{t:"Événement",titre:"1889 : la tour Eiffel, un puzzle de 18'038 pièces",lien:"Échelle",ids:["echelle"],need:["echelle"],
txt:"Pour l'Exposition universelle de 1889 à Paris, l'entreprise de Gustave Eiffel construit en un peu plus de deux ans une tour de fer de 312 m, la plus haute du monde à l'époque. Les ingénieurs Maurice Koechlin et Émile Nouguier l'ont dessinée ; des milliers de plans précis au dixième de millimètre décrivent ses 18'038 pièces, assemblées par environ 2,5 millions de rivets. Beaucoup d'artistes la trouvaient affreuse ; elle devait être démontée au bout de 20 ans.",
fig:()=>svg(300,120,`<path d="M110 115 Q140 70 147 10 L153 10 Q160 70 190 115 L170 115 Q150 85 130 115 Z" class="f-soft" stroke="currentColor" stroke-width="1"/><line x1="128" y1="70" x2="172" y2="70" class="f-line"/><line x1="138" y1="40" x2="162" y2="40" class="f-line"/>`,"la silhouette de la tour Eiffel"),
ex:()=>{const k=pk([500,1000,1500,2000]),v=r2((312*100)/ k,1);
return{q:`On construit une maquette de la tour Eiffel (312 m) à l'échelle 1 : ${mil(k)}. Quelle est sa hauteur, en cm ? (au dixième)`,value:v,
sol:`\\(312\\ \\text{m} = 31\\text{'}200\\ \\text{cm}\\), et \\(31\\text{'}200 \\div ${tm(k)} = ${dec(v,1)}\\) cm.`};}},
{t:"Anecdote",titre:"La dame qui goûtait le thé",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"À Cambridge, dans les années 1920, une collègue du statisticien Ronald Fisher, Muriel Bristol, affirme qu'elle sait dire si on a versé le lait avant ou après le thé. Fisher imagine un test : 8 tasses, 4 de chaque sorte, présentées dans le désordre. Si elle répondait au hasard, elle n'aurait qu'une chance sur 70 de tout réussir. Selon les témoins, elle a tout trouvé. Fisher a fait de cette histoire le premier exemple de son livre de 1935 sur la façon de mener une expérience.",
fig:()=>svg(300,90,`${Array.from({length:8},(_,i)=>`<path d="M${22+i*34} 30 h22 v22 a6 6 0 0 1 -6 6 h-10 a6 6 0 0 1 -6 -6 z" class="${[0,1,1,0,1,0,0,1][i]?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.8"/>`).join("")}${T(150,80,"4 tasses « lait d'abord » parmi 8",'style="font-size:11px"')}`,"huit tasses de thé"),
ex:()=>{const[n,v]=pk([[6,20],[8,70],[10,252]]);
return{q:`On présente ${n} tasses, dont ${n/ 2} « lait d'abord ». La dame doit désigner lesquelles. Combien de choix différents de ${n/ 2} tasses parmi ${n} sont possibles ?`,value:v,
sol:`On compte les façons de choisir ${n/ 2} tasses parmi ${n} : ${v}. Au hasard, la probabilité de tout réussir vaut donc \\(\\frac{1}{${v}}\\).`};}},
{t:"Portrait",titre:"Auguste Piccard monte dans la stratosphère",lien:"Vitesse",ids:["vitesse"],need:["vitesse"],
txt:"Le physicien suisse Auguste Piccard, professeur à Bruxelles, dessine une cabine sphérique en aluminium, étanche et pressurisée, accrochée à un ballon gonflé à l'hydrogène. Le 27 mai 1931, avec son assistant Paul Kipfer, il décolle d'Augsbourg et atteint 15'781 m d'altitude : ce sont les premiers humains dans la stratosphère. Ils finissent par atterrir sur un glacier du Tyrol. Plus tard, Piccard invente le bathyscaphe pour descendre au fond des océans ; son fils Jacques et son petit-fils Bertrand poursuivront l'aventure.",
fig:()=>svg(300,120,`<ellipse cx="150" cy="40" rx="30" ry="36" class="f-soft" stroke="currentColor" stroke-width="1"/><line x1="135" y1="70" x2="145" y2="95" class="f-line"/><line x1="165" y1="70" x2="155" y2="95" class="f-line"/><circle cx="150" cy="103" r="10" class="f-fill2"/>${T(240,30,"15'781 m",'style="font-size:12px"')}`,"un ballon et sa cabine sphérique"),
ex:()=>{const h=pk([15000,15600]),m=pk([200,240,300]),v=r2(h/(m*60),2);
return{q:`Un ballon monte à \\(${tm(h)}\\) m en ${m} minutes. Quelle est sa vitesse moyenne de montée, en m/s ? (au centième)`,value:v,
sol:`${m} min = \\(${tm(m*60)}\\) s. Vitesse : \\(\\frac{${tm(h)}}{${tm(m*60)}} \\approx ${dec(v)}\\) m/s.`};}},





{t:"Événement",titre:"Gauss retrouve la planète perdue",lien:"Fonctions affines",ids:["affine"],need:["affine"],
txt:"Le 1er janvier 1801, l'astronome Giuseppe Piazzi découvre à Palerme un petit astre, Cérès. Il le suit pendant quelques semaines, puis Cérès disparaît dans l'éclat du Soleil. Où la chercher ensuite ? Avec très peu d'observations, le jeune Carl Friedrich Gauss, 24 ans, calcule son orbite en inventant une méthode pour tirer le meilleur des mesures imprécises, la « méthode des moindres carrés ». Le 31 décembre 1801, on retrouve Cérès presque exactement là où il l'avait annoncée.",
fig:()=>svg(300,110,`<line x1="20" y1="95" x2="285" y2="95" class="f-line"/><line x1="20" y1="95" x2="20" y2="10" class="f-line"/>${[[45,78],[70,72],[95,60],[120,58],[145,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" class="f-fill2"/>`).join("")}<line x1="30" y1="86" x2="270" y2="20" class="f-accent" stroke-dasharray="5 4"/><circle cx="255" cy="24" r="6" fill="none" class="f-accent" stroke-width="2"/>`,"quelques mesures et la droite qui les prolonge"),
ex:()=>{const a=ri(2,6),b=ri(5,30),x1=ri(1,4),x2=x1+ri(2,5),X=x2+ri(3,8);
return{q:`Un astre suit une droite : au jour ${x1}, on le mesure à la position ${a*x1+b} ; au jour ${x2}, à ${a*x2+b}. Si son mouvement reste régulier, quelle sera sa position au jour ${X} ?`,value:a*X+b,
sol:`Pente : \\(\\frac{${a*x2+b} - ${a*x1+b}}{${x2} - ${x1}} = ${a}\\) par jour. Au jour ${X} : \\(${a*x2+b} + ${a} \\cdot (${X} - ${x2}) = ${a*X+b}\\).`};}},
{t:"Événement",titre:"1850 : la Suisse compte ses habitants",lien:"Pourcentages",ids:["pct"],sys:"CH",need:["pct"],
txt:"Deux ans après la création de l'État fédéral, la Suisse organise en 1850 son premier recensement fédéral : on compte 2'392'740 habitants. Le recensement se répète ensuite tous les dix ans, avec des formulaires remplis à la main puis, à partir de 1900, dépouillés par des machines à cartes perforées. Depuis 2010, on n'interroge plus tout le monde : on utilise les registres des communes et des enquêtes par échantillon. Fin 2023, la Suisse comptait environ 8,96 millions d'habitants.",
fig:()=>svg(300,110,`${[[1850,2.39],[1900,3.32],[1950,4.72],[2000,7.29],[2023,8.96]].map(([y,p],i)=>`<rect x="${30+i*52}" y="${88-p*8.5}" width="34" height="${p*8.5}" class="f-fill2"/>${T(47+i*52,104,y,'style="font-size:12px"')}`).join("")}`,"la population suisse de 1850 à 2023, en millions"),
ex:()=>{const[y,p]=pk([[1900,3315443],[1950,4714992],[2000,7288010]]),v=r2(((p-2392740)/ 2392740)*100,1);
return{q:`En 1850, la Suisse comptait \\(2\\text{'}392\\text{'}740\\) habitants ; en ${y}, \\(${tm(p)}\\). De quel pourcentage la population a-t-elle augmenté ? (au dixième)`,value:v,
sol:`\\(\\frac{${tm(p)} - 2\\text{'}392\\text{'}740}{2\\text{'}392\\text{'}740} \\cdot 100 \\approx ${dec(v,1)}\\,\\%\\).`};}},
{t:"Anecdote",titre:"Le paradoxe de Condorcet",lien:"Calcul",ids:["arith"],
txt:"En 1785, le marquis de Condorcet, mathématicien et philosophe, étudie les votes. Il découvre un paradoxe : trois électeurs classent trois choix A, B et C. Le premier préfère A à B à C, le deuxième B à C à A, le troisième C à A à B. Alors une majorité préfère A à B, une majorité préfère B à C… et une majorité préfère C à A ! Les préférences du groupe tournent en rond, même si chacun est parfaitement logique. Ce problème occupe encore les spécialistes des élections.",
fig:()=>svg(300,110,`${[["A",150,18],["B",235,92],["C",65,92]].map(([l,x,y])=>`<circle cx="${x}" cy="${y}" r="15" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(x,y+5,l,'style="font-size:14px"')}`).join("")}<path d="M164 30 L222 78 M220 92 L82 92 M70 78 L138 30" class="f-accent" fill="none"/><path d="M214 72 L222 78 L212 80 M90 87 L82 92 L90 97 M130 30 L138 30 L136 38" class="f-accent" fill="none"/>`,"trois choix qui se battent en rond"),
ex:()=>{const n=ri(4,9),v=(n*(n-1))/ 2;
return{q:`Pour comparer ${n} candidats deux à deux comme Condorcet, combien de duels faut-il organiser ?`,value:v,
sol:`Chaque candidat affronte les ${n-1} autres, et chaque duel est compté deux fois : \\(\\frac{${n} \\cdot ${n-1}}{2} = ${v}\\).`};}},
{t:"Anecdote",titre:"Galilée et les carrés aussi nombreux que les nombres",lien:"Racines carrées",ids:["rac"],need:["rac"],
txt:"Dans un livre de 1638, Galilée fait dialoguer des personnages sur un mystère. Les carrés 1, 4, 9, 16, 25… deviennent de plus en plus rares parmi les nombres : jusqu'à 100, il y en a seulement 10. Pourtant, on peut associer à chaque nombre son carré (1 avec 1, 2 avec 4, 3 avec 9…) sans en oublier aucun : il y aurait donc autant de carrés que de nombres ! Galilée conclut qu'on ne peut pas comparer des quantités infinies. Deux siècles et demi plus tard, Georg Cantor fera de ce paradoxe le point de départ d'une théorie des infinis.",
fig:()=>svg(300,100,`${[1,2,3,4,5,6].map((n,i)=>`${T(40+i*44,30,n,'style="font-size:14px"')}<line x1="${40+i*44}" y1="36" x2="${40+i*44}" y2="62" class="f-accent"/>${T(40+i*44,80,n*n,'style="font-size:14px"')}`).join("")}${T(290,55,"…",'style="font-size:14px"')}`,"chaque nombre associé à son carré"),
ex:()=>{const N=pk([200,500,1000,2000,5000]),v=Math.floor(Math.sqrt(N));
return{q:`Combien y a-t-il de carrés parfaits (1, 4, 9, 16…) entre 1 et ${tm(N)} ?`,value:v,
sol:`Les carrés sont \\(1^2, 2^2, \\dots\\) tant que \\(k^2 \\le ${tm(N)}\\). Comme \\(\\sqrt{${tm(N)}} \\approx ${dec(Math.sqrt(N),2)}\\), le dernier est \\(${v}^2 = ${tm(v*v)}\\) : il y en a ${v}.`};}},
{t:"Portrait",titre:"Al-Uqlīdisī écrit les premières décimales",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"Vers 952, à Damas, un savant nommé al-Uqlīdisī écrit un livre pour apprendre à calculer avec les chiffres indiens. Il y propose de calculer sur le papier, à l'encre, plutôt que dans le sable où l'on efface les étapes. Et il fait quelque chose de nouveau : pour diviser 19 par deux cinq fois de suite, il écrit le résultat avec un petit signe qui sépare la partie entière, 0'59375. C'est le plus ancien exemple connu de nombre décimal, six siècles avant Stevin.",
fig:()=>svg(300,90,`${T(150,40,"19 → 9,5 → 4,75 → 2,375 → …",'style="font-size:14px"')}${T(150,72,"0ʹ59375",'style="font-size:20px"')}`,"19 divisé par deux cinq fois de suite"),
ex:()=>{const n=pk([3,5,7,11,13,19]),k=pk([3,4,5]),v=n/ 2**k;
return{q:`Comme al-Uqlīdisī, divise ${n} par 2 ${["","une","deux","trois","quatre","cinq","six","sept"][k]||k} fois de suite. Quel nombre décimal obtiens-tu ?`,value:v,
sol:`Diviser par deux ${k} fois, c'est diviser par \\(2^{${k}} = ${2**k}\\) : \\(\\frac{${n}}{${2**k}} = ${dec(v,6)}\\).`};}},




{t:"Anecdote",titre:"Einstein, 12 ans, démontre Pythagore",lien:"Pythagore",ids:["pyth"],need:["pyth"],
txt:"Dans ses souvenirs écrits à 70 ans, Albert Einstein raconte deux « miracles » de son enfance. Le second arrive à 12 ans : un petit livre de géométrie, qu'il appelle son « saint livret de géométrie ». Avant même de le lire, un oncle lui a parlé du théorème de Pythagore ; après beaucoup d'efforts, il réussit à le démontrer seul, en utilisant des triangles semblables. Il garde de ce moment l'émerveillement qu'on puisse être sûr d'une vérité par la seule pensée.",
fig:()=>svg(300,110,`<polygon points="60,95 240,95 105,20" class="f-soft" stroke="currentColor" stroke-width="1.2"/><line x1="105" y1="20" x2="105" y2="95" class="f-accent" stroke-dasharray="4 3"/><path d="M105 85 h10 v10" class="f-line" fill="none"/>`,"un triangle rectangle partagé par sa hauteur en deux triangles semblables"),
ex:()=>{const[a,b,c]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=pk([1,2,3]);
return{q:`Un triangle rectangle a une hypoténuse de ${c*k} cm et un côté de ${a*k} cm. Combien mesure le troisième côté, en cm ?`,value:b*k,
sol:`\\(\\sqrt{${c*k}^2 - ${a*k}^2} = \\sqrt{${(c*k)**2-(a*k)**2}} = ${b*k}\\) cm.`};}},
{t:"Événement",titre:"1997 : Deep Blue bat le champion du monde d'échecs",lien:"Fractions",ids:["fracadd"],need:["fracadd"],
txt:"Le 11 mai 1997, à New York, l'ordinateur Deep Blue d'IBM gagne un match de six parties contre le champion du monde Garry Kasparov, par 3½ à 2½. Une victoire vaut un point, une partie nulle un demi-point. La machine examinait environ 200 millions de positions par seconde, mais ne « comprenait » pas le jeu comme un humain : elle comptait. Kasparov, furieux, demanda une revanche qu'IBM refusa ; Deep Blue fut démonté.",
fig:()=>svg(300,110,`${Array.from({length:36},(_,i)=>`<rect x="${96+(i%6)*18}" y="${4+Math.floor(i/ 6)*17}" width="18" height="17" class="f-txt" style="stroke:none;opacity:${(i+Math.floor(i/ 6))%2?0.55:0.08}"/>`).join("")}<rect x="96" y="4" width="108" height="102" fill="none" class="f-line"/>`,"un échiquier"),
ex:()=>{let w,d;do{w=ri(1,5);d=ri(1,5);}while(w+d>8);
return{q:`Un joueur gagne ${w} partie${w>1?"s":""} et fait ${d} partie${d>1?"s":""} nulle${d>1?"s":""}. Une victoire vaut 1 point, une nulle \\(\\frac{1}{2}\\) point. Combien de points marque-t-il ?`,value:w+d/ 2,
sol:`\\(${w} \\cdot 1 + ${d} \\cdot \\frac{1}{2} = ${w} + ${dec(d/ 2,1)} = ${dec(w+d/ 2,1)}\\) points.`};}},
{t:"Portrait",titre:"Luca Pacioli, la comptabilité et la règle de 72",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"En 1494, à Venise, le moine franciscain Luca Pacioli publie une énorme encyclopédie des mathématiques de son temps, l'une des premières imprimées. On y trouve la première description détaillée de la comptabilité « en partie double », encore utilisée par toutes les entreprises du monde. On y trouve aussi une astuce de marchand : pour savoir en combien d'années un capital double, on divise 72 par le taux d'intérêt. Pacioli était un ami de Léonard de Vinci, qui illustra un autre de ses livres.",
fig:()=>svg(300,100,`<rect x="40" y="18" width="220" height="64" rx="4" class="f-soft" stroke="currentColor" stroke-width="1"/><line x1="150" y1="18" x2="150" y2="82" class="f-line"/>${T(95,38,"Doit",'style="font-size:12px"')}${T(205,38,"Avoir",'style="font-size:12px"')}${T(150,96,"72 ÷ taux ≈ années pour doubler",'style="font-size:11px"')}`,"un livre de comptes en deux colonnes"),
ex:()=>{const r=pk([3,4,6,8,9,12]),v=72/ r,exact=r2(Math.log(2)/ Math.log(1+r/ 100),1);
return{q:`Un capital est placé à ${r} % d'intérêts composés par an. Selon la règle de 72, en combien d'années double-t-il environ ?`,value:v,
sol:`\\(72 \\div ${r} = ${v}\\) ans. Le calcul exact donne environ ${String(exact).replace(".",",")} ans : la règle est une très bonne approximation pour les taux usuels.`};}},
{t:"Événement",titre:"Lorenz et l'effet papillon",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"En 1961, le météorologue Edward Lorenz fait tourner un modèle simplifié de l'atmosphère sur un ordinateur. Pour reprendre un calcul, il retape une valeur arrondie : 0,506 au lieu de 0,506127. Il s'attend à un résultat presque identique. Mais après quelques semaines de « temps » simulé, les deux prévisions n'ont plus rien à voir ! Une minuscule différence au départ peut changer complètement la suite. En 1972, il résume l'idée par une question : le battement d'ailes d'un papillon au Brésil peut-il provoquer une tornade au Texas ?",
fig:()=>svg(300,110,`<path d="${Array.from({length:60},(_,i)=>(i?"L":"M")+(20+i*4.4)+" "+(55+30*Math.sin(i*0.3)*Math.min(1,i/ 20)).toFixed(1)).join(" ")}" class="f-line" fill="none" stroke-width="1.6"/><path d="${Array.from({length:60},(_,i)=>(i?"L":"M")+(20+i*4.4)+" "+(55+30*Math.sin(i*0.3+(i>25?(i-25)*0.12:0))*Math.min(1,i/ 20)).toFixed(1)).join(" ")}" class="f-accent" fill="none" stroke-width="1.6"/>`,"deux prévisions presque égales au départ, puis très différentes"),
ex:()=>{const[x,k]=pk([["0,506127",3],["1,284519",3],["2,718281",2],["0,409732",2]]),xv=+x.replace(",","."),rd=r2(xv,k),v=Math.round(Math.abs(xv-rd)*1e6);
return{q:`Lorenz arrondit ${x} à ${k===3?"trois":"deux"} décimales. L'écart entre les deux nombres vaut combien de millionièmes ?`,value:v,
sol:`Arrondi : ${String(rd).replace(".",",")}. Écart : \\(|${x.replace(",","{,}")} - ${dec(rd,k)}| = ${dec(Math.abs(xv-rd),6)}\\), soit ${v} millionièmes.`};}},



{t:"Anecdote",titre:"« Plus petit que » et « plus grand que » : deux signes de 1631",lien:"Inéquations",ids:["ineq"],need:["ineq"],
txt:"Le mathématicien anglais Thomas Harriot, qui fut aussi astronome et explorateur en Amérique, utilisait dans ses brouillons deux petits signes pour dire « plus petit que » et « plus grand que ». Ils apparaissent imprimés en 1631, dans son livre d'algèbre publié dix ans après sa mort. Les signes ≤ et ≥ arrivent plus tard, au XVIIIe siècle. Astuce pour ne plus les confondre : la pointe montre toujours le plus petit nombre.",
fig:()=>svg(300,90,`${T(90,55,"3 &lt; 7",'style="font-size:24px"')}${T(210,55,"9 &gt; 2",'style="font-size:24px"')}`,"les signes plus petit que et plus grand que"),
ex:()=>{const a=ri(2,7),b=ri(1,12),x=ri(3,9),c=a*x+b;
return{q:`Quel est le plus grand nombre entier x tel que \\(${a}x + ${b} < ${c}\\) ?`,value:x-1,
sol:`\\(${a}x < ${c} - ${b} = ${a*x}\\), donc \\(x < ${x}\\). Le plus grand entier strictement plus petit que ${x} est ${x-1}.`};}},
{t:"Anecdote",titre:"Le signe √ vient d'une lettre r",lien:"Racines carrées",ids:["rac"],need:["rac"],
txt:"Au Moyen Âge, on écrivait « radix » (racine en latin), puis simplement la lettre r. En 1525, l'Allemand Christoph Rudolff publie un manuel d'algèbre où apparaît un signe ressemblant à un r étiré : √. La barre horizontale au-dessus du nombre est ajoutée plus tard, notamment par Descartes en 1637, pour montrer jusqu'où va la racine : √(16 + 9) ne vaut pas √16 + √9.",
fig:()=>svg(300,90,`${T(80,55,"r",'style="font-size:28px;font-style:italic"')}${T(150,55,"→",'style="font-size:22px"')}${T(225,55,"√",'style="font-size:32px"')}`,"de la lettre r au signe racine"),
ex:()=>{const[a,b,c]=pk([[9,16,5],[36,64,10],[25,144,13],[64,225,17],[81,144,15]]);
return{q:`Calcule \\(\\sqrt{${a} + ${b}}\\).`,value:c,
sol:`On calcule d'abord sous la barre : \\(\\sqrt{${a+b}} = ${c}\\). Attention : \\(\\sqrt{${a}} + \\sqrt{${b}} = ${Math.sqrt(a)+Math.sqrt(b)}\\), ce n'est pas pareil.`};}},
{t:"Anecdote",titre:"John Wallis dessine l'infini : ∞",lien:"Fractions",ids:["fracadd"],need:["fracadd"],
txt:"En 1655, le mathématicien anglais John Wallis utilise pour la première fois le signe ∞ pour désigner l'infini, dans un livre sur les courbes. On ne sait pas exactement pourquoi il a choisi cette boucle : peut-être une variante du chiffre romain M (mille), qui s'écrivait parfois CIↃ. Wallis était aussi un as du déchiffrement : pendant la guerre civile anglaise, il décodait les lettres secrètes interceptées.",
fig:()=>svg(300,90,`${T(150,62,"∞",'style="font-size:48px"')}`,"le signe infini"),
ex:()=>{const n=ri(3,7),v=1-1/ 2**n;
return{q:`On additionne \\(\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots\\) jusqu'à \\(\\frac{1}{${2**n}}\\) (${n} termes). Quelle est la somme, en nombre décimal ?`,value:v,
sol:`Chaque terme comble la moitié de ce qui manque pour arriver à 1 : la somme vaut \\(1 - \\frac{1}{${2**n}} = ${dec(v,7)}\\). Avec une infinité de termes, on arriverait exactement à 1.`};}},
{t:"Anecdote",titre:"Euler écrit f(x)",lien:"Fonctions",ids:["fimg"],need:["fimg"],
txt:"L'idée de fonction, une quantité qui dépend d'une autre, s'est formée lentement au XVIIe siècle. C'est Leonhard Euler qui, dans un article écrit vers 1734, utilise la notation f(x) : « f » pour fonction, et entre parenthèses la variable. Il a aussi popularisé e, i, Σ pour une somme et π. Une bonne notation fait gagner beaucoup de temps : on écrit f(3) au lieu de « la valeur de la fonction quand x vaut 3 ».",
fig:()=>svg(300,90,`<rect x="110" y="25" width="80" height="40" rx="8" class="f-fill2"/>${T(150,51,"f",'style="font-size:18px;font-style:italic"')}${T(60,51,"x = 3",'style="font-size:14px"')}${T(245,51,"f(3)",'style="font-size:14px"')}<path d="M90 45 h18 M192 45 h18" class="f-accent"/>`,"une machine qui transforme x en f(x)"),
ex:()=>{let a,b,k,v;do{a=ri(2,7);b=ri(-9,9);k=ri(2,6);v=a*k*k+b;}while(b===0||v===0||v===1);
return{q:`Soit \\(f(x) = ${a}x^2 ${b<0?"-":"+"} ${Math.abs(b)}\\). Calcule \\(f(${k})\\).`,value:v,
sol:`\\(f(${k}) = ${a} \\cdot ${k}^2 ${b<0?"-":"+"} ${Math.abs(b)} = ${a*k*k} ${b<0?"-":"+"} ${Math.abs(b)} = ${v}\\).`};}},




{t:"Portrait",titre:"Pierre Wantzel et l'angle impossible à couper en trois",lien:"Angles",ids:["angles"],need:["angles"],
txt:"Avec une règle et un compas, on sait couper n'importe quel angle en deux depuis l'Antiquité. Le couper en trois parts égales ? Pendant plus de 2'000 ans, personne n'y arrive dans le cas général. En 1837, un jeune Français de 23 ans, Pierre-Laurent Wantzel, démontre que c'est impossible : par exemple, l'angle de 60° ne peut pas être partagé en trois à la règle et au compas. Une preuve d'impossibilité, c'est aussi une découverte.",
fig:()=>svg(300,110,`<line x1="60" y1="95" x2="260" y2="95" class="f-line"/><line x1="60" y1="95" x2="${60+200*Math.cos(Math.PI/ 3)}" y2="${95-200*Math.sin(Math.PI/ 3)*0.45}" class="f-line"/>${[1,2].map((k)=>`<line x1="60" y1="95" x2="${(60+180*Math.cos((k*Math.PI)/ 9)).toFixed(1)}" y2="${(95-180*Math.sin((k*Math.PI)/ 9)*0.45).toFixed(1)}" class="f-accent" stroke-dasharray="4 3"/>`).join("")}${T(200,40,"?",'style="font-size:18px"')}`,"un angle et ses deux tiers en pointillés"),
ex:()=>{const a=pk([60,75,105,120,135,150]);
return{q:`On sait couper un angle en deux à la règle et au compas. En recommençant, on obtient des quarts. Combien mesure le quart d'un angle de ${a}° ?`,value:a/ 4,
sol:`\\(${a}^\\circ \\div 2 = ${dec(a/ 2,1)}^\\circ\\), puis \\(${dec(a/ 2,1)}^\\circ \\div 2 = ${dec(a/ 4,2)}^\\circ\\). Les quarts, oui ; les tiers, en général, non.`};}},
{t:"Anecdote",titre:"Eurêka ! Archimède et la couronne du roi",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"Selon une légende racontée par l'architecte romain Vitruve, deux siècles après les faits, le roi Hiéron de Syracuse soupçonne son orfèvre d'avoir mélangé de l'argent à l'or de sa couronne. Archimède cherche comment le vérifier sans l'abîmer. En entrant dans son bain, il voit l'eau monter : un objet plongé déplace un volume d'eau égal au sien ! Il aurait couru dans les rues en criant « Eurêka ! » (« J'ai trouvé ! »). Une couronne en or pur déplace moins d'eau qu'une couronne mélangée de même masse, car l'or est plus dense.",
fig:()=>svg(300,110,`<rect x="90" y="20" width="120" height="85" class="f-line" fill="none"/><rect x="91" y="45" width="118" height="59" class="f-soft"/><line x1="91" y1="58" x2="209" y2="58" class="f-accent" stroke-dasharray="4 3"/><path d="M125 85 l10 -14 l8 9 l7 -12 l7 12 l8 -9 l10 14 z" class="f-fill2"/>`,"une couronne plongée dans l'eau fait monter le niveau"),
ex:()=>{const m=pk([965,1158,1351,1544]),v=r2(m/ 19.3,1);
return{q:`L'or a une masse volumique d'environ \\(19{,}3\\ \\text{g/cm}^3\\). Une couronne en or pur pèse ${tm(m)} g. Quel volume d'eau doit-elle déplacer, en cm³ ? (au dixième)`,value:v,
sol:`\\(V = \\frac{m}{\\rho} = \\frac{${tm(m)}}{19{,}3} \\approx ${dec(v,1)}\\ \\text{cm}^3\\). Si elle en déplace plus, elle contient un métal plus léger que l'or.`};}},
{t:"Portrait",titre:"Gerbert d'Aurillac, le pape des chiffres",lien:"Calcul",ids:["arith"],
txt:"Vers 967, un moine d'Auvergne, Gerbert d'Aurillac, part étudier en Catalogne, au contact du savoir arabe. Il en rapporte une nouvelle manière de calculer : un tableau en colonnes (unités, dizaines, centaines…) où l'on pose des jetons marqués des chiffres de 1 à 9 venus d'Inde. Une colonne vide joue le rôle du zéro, que les Européens n'utilisent pas encore. Gerbert devient pape en 999 sous le nom de Sylvestre II. Il faudra pourtant encore des siècles pour que ces chiffres remplacent les chiffres romains.",
fig:()=>svg(300,100,`${["milliers","centaines","dizaines","unités"].map((c,i)=>`<rect x="${30+i*62}" y="20" width="56" height="60" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${T(58+i*62,94,c,'style="font-size:10px"')}${[2,0,7,4][i]?`<circle cx="${58+i*62}" cy="50" r="14" class="f-fill2"/>${T(58+i*62,55,[2,0,7,4][i],'style="font-size:14px"')}`:""}`).join("")}`,"un abaque à colonnes : 2'074"),
ex:()=>{let d;do{d=[ri(1,9),ri(0,9),ri(0,9),ri(0,9)];}while(!d.slice(1).includes(0));const v=d[0]*1000+d[1]*100+d[2]*10+d[3];
const col=["milliers","centaines","dizaines","unités"].map((c,i)=>d[i]?`${d[i]} en ${c}`:`rien en ${c}`).join(", ");
return{q:`Sur l'abaque de Gerbert, on lit : ${col}. Quel nombre est représenté ?`,value:v,
sol:`\\(${d[0]} \\cdot 1\\text{'}000 + ${d[1]} \\cdot 100 + ${d[2]} \\cdot 10 + ${d[3]} = ${tm(v)}\\). Une colonne vide, c'est notre zéro.`};}},
{t:"Événement",titre:"Les Mayas suivent Vénus",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"Le codex de Dresde, un des rares livres mayas qui aient survécu, contient des tables astronomiques d'une grande précision. L'une suit la planète Vénus, qui réapparaît au même endroit du ciel tous les 584 jours environ. Les astronomes mayas avaient remarqué que 5 de ces cycles font exactement 8 années de 365 jours : 2'920 jours. Après cette période, Vénus et le calendrier se retrouvent alignés.",
fig:()=>svg(300,100,`${Array.from({length:8},(_,i)=>`<rect x="${20+i*32.5}" y="25" width="32.5" height="18" class="f-soft" stroke="currentColor" stroke-width="0.6"/>`).join("")}${Array.from({length:5},(_,i)=>`<rect x="${20+i*52}" y="55" width="52" height="18" class="f-fill2" stroke="currentColor" stroke-width="0.6"/>`).join("")}${T(150,18,"8 années de 365 jours",'style="font-size:11px"')}${T(150,92,"5 cycles de Vénus de 584 jours",'style="font-size:11px"')}`,"8 années et 5 cycles de Vénus de même longueur"),
ex:()=>{const[a,b,v]=pk([[584,365,2920],[260,365,18980],[12,18,36],[20,26,260]]);
return{q:`Deux cycles durent ${tm(a)} et ${tm(b)} jours. Ils commencent le même jour. Dans combien de jours recommenceront-ils ensemble pour la première fois ?`,value:v,
sol:`On cherche le plus petit multiple commun de ${tm(a)} et ${tm(b)} : ${tm(v)} jours.${a===260?" C'est le « cycle calendaire » maya de 52 ans.":a===584?" Soit 5 cycles de Vénus et 8 années.":""}`};}},




{t:"Portrait",titre:"Bachet et les poids malins",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Claude-Gaspard Bachet de Méziriac, gentilhomme de Bourg-en-Bresse, publie en 1612 un recueil de « problèmes plaisants et délectables » sur les nombres. Il y pose ce défi : avec quels poids peut-on peser tous les nombres entiers de kilos de 1 à 40, avec une balance à deux plateaux ? Réponse : 1, 3, 9 et 27 kg seulement, en posant parfois un poids du côté de l'objet. Bachet est aussi l'éditeur de Diophante : c'est dans la marge de son livre que Fermat écrira son fameux « dernier théorème ».",
fig:()=>svg(300,110,`<line x1="150" y1="25" x2="150" y2="98" class="f-line" stroke-width="2"/><line x1="120" y1="98" x2="180" y2="98" class="f-line" stroke-width="2"/><line x1="60" y1="25" x2="240" y2="25" class="f-line" stroke-width="2"/><line x1="70" y1="25" x2="70" y2="62" class="f-line"/><line x1="230" y1="25" x2="230" y2="62" class="f-line"/><path d="M40 62 Q70 74 100 62 Z M200 62 Q230 74 260 62 Z" class="f-soft" stroke="currentColor" stroke-width="1"/><rect x="52" y="40" width="36" height="22" rx="4" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${T(70,55,"4 kg",'style="font-size:11px"')}${[[1,216],[3,244]].map(([p,x])=>`<rect x="${x-10}" y="46" width="20" height="16" class="f-fill2"/>${T(x,58,p,'style="font-size:11px"')}`).join("")}`,"une balance : 4 kg équilibrés par 1 et 3 kg"),
ex:()=>{const n=ri(3,6),v=(3**n-1)/ 2,P=Array.from({length:n},(_,i)=>3**i);
return{q:`Avec les poids ${P.join(", ")} kg et une balance à deux plateaux, quelle est la plus grande masse entière qu'on peut peser ?`,value:v,
sol:`On pose tous les poids du même côté : \\(${P.join(" + ")} = ${v}\\) kg. Et grâce aux deux plateaux, toutes les masses entières de 1 à ${v} kg sont possibles.`};}},
{t:"Anecdote",titre:"Hamilton grave une formule sur un pont",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"Le 16 octobre 1843, le mathématicien irlandais William Rowan Hamilton se promène avec sa femme le long d'un canal à Dublin. Depuis des années, il cherche à étendre les nombres à trois dimensions. Soudain, la solution lui apparaît : il faut quatre dimensions et de nouveaux nombres i, j, k tels que i² = j² = k² = ijk = −1. Sur le coup de l'émotion, il grave la formule avec son couteau sur une pierre du pont de Brougham. Une plaque la rappelle aujourd'hui, et ses « quaternions » servent à faire tourner les objets dans les jeux vidéo.",
fig:()=>svg(300,90,`<rect x="40" y="20" width="220" height="50" rx="4" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(150,52,"i² = j² = k² = ijk = −1",'style="font-size:16px;font-style:italic"')}`,"la formule gravée sur le pont"),
ex:()=>{let a,n;do{a=-ri(2,5);n=ri(2,5);}while(Math.abs(a)**n>1000);
const v=a**n;
return{q:`Calcule \\((${a})^{${n}}\\).`,value:v,
sol:`\\((${a})^{${n}} = ${Array(n).fill("("+a+")").join(" \\cdot ")} = ${v}\\). Avec un nombre ${n%2?"impair":"pair"} de facteurs négatifs, le résultat est ${n%2?"négatif":"positif"}.`};}},
{t:"Portrait",titre:"Aristarque met le Soleil au centre",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Au IIIe siècle avant notre ère, Aristarque de Samos observe la Lune à moitié éclairée et mesure des angles pour comparer les distances de la Lune et du Soleil. Ses mesures sont imprécises, mais sa conclusion est juste : le Soleil est bien plus loin et bien plus grand que la Terre. Il en déduit, selon Archimède, que c'est la Terre qui tourne autour du Soleil. Personne ne le suit : il faudra attendre Copernic, 1'800 ans plus tard.",
fig:()=>svg(300,100,`<circle cx="250" cy="50" r="34" class="f-fill2"/><circle cx="60" cy="50" r="8" class="f-soft" stroke="currentColor" stroke-width="1"/><circle cx="95" cy="30" r="4" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(250,98,"Soleil",'style="font-size:11px"')}${T(60,75,"Terre",'style="font-size:11px"')}${T(95,18,"Lune",'style="font-size:11px"')}`,"le Soleil, la Terre et la Lune"),
ex:()=>{const k=pk([109,110]),d=pk([12742,12756]),v=k*d;
return{q:`Le diamètre du Soleil vaut environ ${k} fois celui de la Terre, qui mesure \\(${tm(d)}\\) km. Quel est le diamètre du Soleil, en km ?`,value:v,
sol:`\\(${k} \\cdot ${tm(d)} = ${tm(v)}\\) km, soit environ 1,4 million de km.`};}},





{t:"Portrait",titre:"Nicholas Saunderson, le professeur aveugle",lien:"Calcul",ids:["arith"],
txt:"Nicholas Saunderson perd la vue à un an, à cause de la variole. Il apprend pourtant à lire en suivant du doigt les lettres gravées sur les pierres tombales, et devient si fort en mathématiques qu'en 1711 il obtient à Cambridge la chaire autrefois occupée par Newton. Pour calculer, il invente une planchette percée de trous où il plante des épingles : leur position et leur forme indiquent les chiffres, qu'il lit du bout des doigts, aussi vite que d'autres sur le papier.",
fig:()=>svg(300,100,`<rect x="60" y="15" width="180" height="70" rx="6" class="f-soft" stroke="currentColor" stroke-width="1"/>${Array.from({length:18},(_,i)=>`<circle cx="${84+(i%6)*26}" cy="${32+Math.floor(i/ 6)*18}" r="${[0,3,7,12,15].includes(i)?4:1.6}" class="${[0,3,7,12,15].includes(i)?"f-fill2":"f-txt"}"/>`).join("")}`,"une planche percée de trous avec des épingles"),
ex:()=>{let a,b;do{a=ri(12,49);b=ri(12,49);}while(b%10===0);
return{q:`Saunderson calcule de tête \\(${a} \\cdot ${b}\\). Quel résultat trouve-t-il ?`,value:a*b,
sol:`\\(${a} \\cdot ${b} = ${a} \\cdot ${b-(b%10)} + ${a} \\cdot ${b%10} = ${a*(b-(b%10))} + ${a*(b%10)} = ${tm(a*b)}\\).`};}},
{t:"Événement",titre:"1946 : ENIAC, 30 tonnes de calcul",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En février 1946, l'université de Pennsylvanie présente ENIAC, un des premiers ordinateurs électroniques : près de 17'500 tubes à vide, environ 30 tonnes, une salle entière. Il fait 5'000 additions par seconde, mille fois plus vite que les machines d'avant. Il a été programmé, en branchant des câbles et en réglant des interrupteurs, par six mathématiciennes, dont Kay McNulty et Betty Jennings, longtemps oubliées sur les photos officielles.",
fig:()=>svg(300,100,`${Array.from({length:6},(_,i)=>`<rect x="${20+i*45}" y="15" width="38" height="72" rx="2" class="f-soft" stroke="currentColor" stroke-width="0.8"/>${Array.from({length:6},(_,j)=>`<circle cx="${30+i*45+(j%2)*18}" cy="${28+Math.floor(j/ 2)*20}" r="4" class="f-fill2"/>`).join("")}`).join("")}`,"les armoires d'ENIAC"),
ex:()=>{const n=pk([1e5,6e5,1.8e6,3e6,9e6]),v=n/ 5000;
return{q:`ENIAC fait \\(5\\text{'}000\\) additions par seconde. Combien de secondes lui faut-il pour \\(${tm(n)}\\) additions ?`,value:v,
sol:`\\(\\frac{${tm(n)}}{5\\text{'}000} = ${tm(v)}\\) s${v>=120?`, soit ${dec(v/ 60,1)} minutes`:""}. Un téléphone actuel ferait ce calcul en une fraction de milliseconde.`};}},
{t:"Événement",titre:"Le chiffre de Vigenère, « indéchiffrable »",lien:"Calcul",ids:["arith"],
txt:"Le code de César décale toutes les lettres du même nombre : il se casse vite. Au XVIe siècle, l'Italien Giovan Battista Bellaso propose mieux, et le Français Blaise de Vigenère le fait connaître en 1586 : on décale chaque lettre d'un nombre différent, donné par un mot-clé qui se répète. Pendant trois siècles, on le surnomme « le chiffre indéchiffrable ». Charles Babbage, puis l'officier prussien Friedrich Kasiski en 1863, trouvent enfin comment le casser : en repérant la longueur du mot-clé.",
fig:()=>svg(300,100,`${["M","A","T","H","S"].map((l,i)=>`${T(60+i*45,30,l,'style="font-size:16px"')}${T(60+i*45,55,["+2","+4","+1","+2","+4"][i],'style="font-size:11px"')}${T(60+i*45,85,["O","E","U","J","W"][i],'style="font-size:16px;font-weight:bold"')}`).join("")}`,"MATHS chiffré avec des décalages différents"),
ex:()=>{const L="ABCDEFGHIJKLMNOPQRSTUVWXYZ";let p,k,v;do{p=ri(3,20);k=ri(3,9);v=((p-1+k)%26)+1;}while(v<3);
return{q:`On numérote A = 1, B = 2, …, Z = 26. La lettre ${L[p-1]} (n° ${p}) est décalée de ${k} rangs (après Z, on recommence à A). Quel est le numéro de la lettre obtenue ?`,value:v,
sol:`\\(${p} + ${k} = ${p+k}\\)${p+k>26?`, et comme on dépasse 26 : \\(${p+k} - 26 = ${v}\\)`:""}. C'est la lettre ${L[v-1]}.`};}},
{t:"Portrait",titre:"Marian Rejewski casse Enigma avant la guerre",lien:"Calcul",ids:["arith"],
txt:"À la fin de 1932, le Polonais Marian Rejewski, 27 ans, mathématicien au Bureau du chiffre de Varsovie, s'attaque à Enigma, la machine à chiffrer de l'armée allemande. Grâce à la théorie des permutations, il reconstitue le câblage secret de ses rotors sans jamais en avoir vu une. Avec ses collègues Jerzy Różycki et Henryk Zygalski, il déchiffre des messages pendant des années. En juillet 1939, juste avant l'invasion, les Polonais confient leurs résultats aux Français et aux Britanniques : c'est le point de départ du travail de Turing.",
fig:()=>svg(300,100,`${[0,1,2].map((i)=>`<rect x="${95+i*40}" y="18" width="30" height="64" rx="6" class="f-soft" stroke="currentColor" stroke-width="1"/>${[0,1,2,3].map((j)=>T(110+i*40,36+j*14,"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[(i*7+j*3)%26],'style="font-size:10px"')).join("")}`).join("")}`,"trois rotors d'une machine Enigma"),
ex:()=>{const n=pk([4,5,6,8]),v=n*(n-1)*(n-2);
return{q:`On dispose de ${n} rotors différents et on en place 3, dans un ordre précis (gauche, milieu, droite). Combien de montages différents sont possibles ?`,value:v,
sol:`${n} choix à gauche, ${n-1} au milieu, ${n-2} à droite : \\(${n} \\cdot ${n-1} \\cdot ${n-2} = ${v}\\). Dès 1938, l'armée allemande choisissait 3 rotors parmi 5 : 60 montages.`};}},
{t:"Événement",titre:"1693 : Halley calcule l'espérance de vie",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"Edmond Halley est surtout connu pour sa comète. Mais en 1693, il publie un travail tout aussi novateur : à partir des registres de naissances et de décès de la ville de Breslau (aujourd'hui Wrocław), soigneusement tenus, il construit la première table de mortalité. Elle indique combien de personnes, sur un groupe de naissances, sont encore en vie à chaque âge. Les gouvernements et les assureurs s'en servent pour calculer le prix des rentes viagères : c'est la naissance de l'assurance moderne.",
fig:()=>svg(300,110,`<line x1="30" y1="95" x2="280" y2="95" class="f-line"/><line x1="30" y1="95" x2="30" y2="10" class="f-line"/><path d="M30 15 C60 40 80 42 120 48 C170 56 210 66 240 85 L275 94" class="f-accent" fill="none" stroke-width="2"/>${T(155,108,"âge",'style="font-size:11px"')}`,"le nombre de survivants qui diminue avec l'âge"),
ex:()=>{const N=1000,k=pk([[20,598],[40,445],[60,242],[70,142]]),v=r2((k[1]/ N)*100,1);
return{q:`Dans une table de mortalité, sur \\(1\\text{'}000\\) naissances, ${k[1]} personnes sont encore en vie à ${k[0]} ans. Quel pourcentage cela représente-t-il ?`,value:v,
sol:`\\(\\frac{${k[1]}}{1\\text{'}000} = ${dec(k[1]/ N,3)}\\), soit ${String(v).replace(".",",")} %.`};}},





{t:"Portrait",titre:"William Playfair invente les graphiques",lien:"Diagrammes",ids:["diagr"],need:["diagr"],
txt:"Avant le XVIIIe siècle, les chiffres se lisaient dans des tableaux. En 1786, l'Écossais William Playfair, ancien dessinateur dans l'atelier de James Watt, publie un atlas du commerce anglais où les nombres deviennent des courbes et des barres. En 1801, il dessine le premier diagramme circulaire connu. Personnage étonnant, il fut aussi aventurier, faussaire et espion : mais ses graphiques, eux, ont conquis le monde.",
fig:()=>svg(300,110,`${[30,55,42,70].map((h,i)=>`<rect x="${30+i*28}" y="${95-h}" width="20" height="${h}" class="f-fill2"/>`).join("")}<circle cx="220" cy="55" r="40" class="f-soft" stroke="currentColor" stroke-width="1"/><path d="M220 55 L220 15 A40 40 0 0 1 258 67 Z" class="f-fill2" stroke="currentColor" stroke-width="1"/>`,"un diagramme en barres et un diagramme circulaire"),
ex:()=>{const p=pk([15,20,30,35,40,45,55,60]),v=r2(3.6*p,1);
return{q:`Dans un diagramme circulaire, une catégorie représente ${p} % du total. Quel angle faut-il dessiner, en degrés ?`,value:v,
sol:`Le disque entier, 100 %, fait 360° : 1 % vaut 3,6°. Donc \\(${p} \\cdot 3{,}6 = ${dec(v,1)}^\\circ\\).`};}},
{t:"Portrait",titre:"W. E. B. Du Bois dessine la vie des Afro-Américains",lien:"Diagrammes",ids:["diagr","pct"],need:["diagr","pct"],
txt:"Pour l'Exposition universelle de Paris de 1900, le sociologue américain W. E. B. Du Bois prépare avec ses étudiants de l'université d'Atlanta une soixantaine de grands graphiques dessinés à la main. Ils montrent, chiffres à l'appui, la population, les métiers, l'école, les terres possédées par les Afro-Américains, une génération après la fin de l'esclavage. Couleurs vives, formes audacieuses : ces tableaux de données, longtemps oubliés, sont aujourd'hui exposés comme des œuvres d'art.",
fig:()=>svg(300,110,`<path d="M40 95 L40 70 Q40 20 90 20 L260 20" class="f-accent" fill="none" stroke-width="10"/><path d="M60 95 L60 75 Q60 42 95 42 L220 42" class="f-blue" fill="none" stroke-width="10"/><path d="M80 95 L80 82 Q80 64 100 64 L170 64" fill="none" class="f-line" style="stroke-width:10"/>`,"des barres courbes à la manière de Du Bois"),
ex:()=>{const t=pk([400,500,800]),a=ri(13,79)*(t/ 100),v=r2((a/ t)*100,1);
return{q:`Une enquête porte sur ${t} familles ; ${a} d'entre elles possèdent leur maison. Quel pourcentage cela représente-t-il ?`,value:v,
sol:`\\(\\frac{${a}}{${t}} \\cdot 100 = ${dec(v,1)}\\,\\%\\).`};}},
{t:"Événement",titre:"1890 : le recensement compté par des machines",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Le recensement américain de 1880 avait demandé environ huit ans de dépouillement à la main : les résultats arrivaient presque au moment du suivant ! Pour 1890, l'ingénieur Herman Hollerith propose de reporter les réponses de chaque habitant sous forme de trous dans une carte, puis de les compter avec des machines électriques : une aiguille qui passe par un trou ferme un circuit et fait avancer un compteur. Le dépouillement prend quelques années de moins. L'entreprise de Hollerith deviendra, après des fusions, IBM.",
fig:()=>svg(300,100,`<rect x="50" y="25" width="200" height="50" rx="4" class="f-soft" stroke="currentColor" stroke-width="1"/>${Array.from({length:30},(_,i)=>[2,5,9,12,17,21,26,28].includes(i)?`<rect x="${60+(i%15)*12.5}" y="${35+Math.floor(i/ 15)*18}" width="6" height="10" class="f-txt"/>`:"").join("")}`,"une carte perforée de recensement"),
ex:()=>{const c=pk([20,40,50,80]),h=pk([6,7,8]),n=c*h*pk([1000,2000,5000]);
return{q:`Une machine lit ${c} cartes par minute. Combien de minutes faut-il pour lire \\(${tm(n)}\\) cartes ?`,value:n/ c,
sol:`\\(\\frac{${tm(n)}}{${c}} = ${tm(n/ c)}\\) minutes, soit ${dec(n/ c/ 60,1)} heures. D'où l'idée d'utiliser plusieurs machines en même temps.`};}},
{t:"Événement",titre:"1967 : la seconde définie par un atome",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"Pendant des siècles, la seconde était une fraction du jour, défini par la rotation de la Terre. Mais la Terre ralentit très légèrement et irrégulièrement. En 1967, une conférence internationale redéfinit la seconde : c'est la durée de 9'192'631'770 oscillations d'une onde émise par l'atome de césium 133. Les horloges atomiques ne dérivent que d'une seconde en des millions d'années ; on y ajoute parfois une « seconde intercalaire » pour rester en accord avec la Terre.",
fig:()=>svg(300,90,`<path d="${Array.from({length:121},(_,i)=>(i?"L":"M")+(20+i*2.2)+" "+(45+25*Math.sin(i*0.6)).toFixed(1)).join(" ")}" class="f-accent" fill="none" stroke-width="1.6"/>`,"une onde qui oscille"),
ex:()=>{const[d,k,lab]=pk([[60,60,"une minute"],[3600,3600,"une heure"],[10,10,"10 secondes"]]),v=r2((9192631770*k)/ 1e9,1);
return{q:`Une seconde dure \\(9\\text{'}192\\text{'}631\\text{'}770\\) oscillations, soit environ \\(9{,}19 \\cdot 10^9\\). Combien de milliards d'oscillations en ${lab} ? (au dixième)`,value:v,
sol:`\\(9\\text{'}192\\text{'}631\\text{'}770 \\cdot ${tm(d)} \\approx ${dec(v,1)} \\cdot 10^9\\) oscillations, soit environ ${String(v).replace(".",",")} milliards.`};}},
{t:"Anecdote",titre:"Sept mélanges suffisent",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"Combien de fois faut-il mélanger un jeu de 52 cartes, en le coupant en deux puis en faisant s'entrecroiser les deux paquets, pour que l'ordre soit vraiment au hasard ? En 1992, le mathématicien et ancien magicien Persi Diaconis et son collègue Dave Bayer montrent qu'environ sept mélanges suffisent ; avec quatre ou cinq, un magicien peut encore exploiter l'ordre restant. Un jeu bien mélangé a 52! ordres possibles, un nombre de 68 chiffres.",
fig:()=>svg(300,100,`${Array.from({length:7},(_,i)=>`<rect x="${60+i*26}" y="${20+(i%2)*8}" width="40" height="58" rx="5" class="f-soft" stroke="currentColor" stroke-width="1" transform="rotate(${-12+i*4} ${80+i*26} 50)"/>`).join("")}`,"des cartes étalées en éventail"),
ex:()=>{const[n,lab]=pk([[52,"52 cartes"],[32,"32 cartes"],[36,"36 cartes (jass)"]]),k=pk([1,4]),v=r2((k/ n)*100,2);

return{q:`Dans un jeu bien mélangé de ${lab}, quelle est la probabilité que la carte du dessus soit ${k===1?"une carte précise choisie à l'avance":"un as (il y a 4 as)"} ? (fraction, nombre décimal ou %)`,value:k/ n,proba:true,
sol:`\\(\\frac{${k}}{${n}}${k>1?` = \\frac{1}{${n/ k}}`:""} \\approx ${dec(k/ n,4)}\\), soit environ ${String(v).replace(".",",")} %.`};}},




{t:"Événement",titre:"1954 : le voyageur de commerce et ses 49 villes",lien:"Calcul",ids:["arith"],
txt:"Un représentant doit visiter des villes et revenir chez lui par le chemin le plus court. Facile avec 4 villes ; avec 49, le nombre de circuits possibles a plus de 60 chiffres, impossible à tous essayer. En 1954, trois chercheurs américains, George Dantzig, Ray Fulkerson et Selmer Johnson, trouvent pourtant le meilleur circuit passant par une ville de chacun des 48 États et Washington, avec des méthodes astucieuses et des calculs à la main. Ce problème sert aujourd'hui aux livreurs, aux puces électroniques et même au séquençage de l'ADN.",
fig:()=>svg(300,110,`${[[40,30],[120,15],[200,40],[260,85],[150,95],[60,80]].map(([x,y],i,A)=>`<line x1="${x}" y1="${y}" x2="${A[(i+1)%6][0]}" y2="${A[(i+1)%6][1]}" class="f-accent"/>`).join("")}${[[40,30],[120,15],[200,40],[260,85],[150,95],[60,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" class="f-fill2"/>`).join("")}`,"un circuit qui passe une fois par chaque ville"),
ex:()=>{const n=ri(4,7);let f=1;for(let i=2;i<n;i++)f*=i;const v=f/ 2;
return{q:`Un représentant part de chez lui, visite ${n-1} autres villes une seule fois chacune et revient. Un circuit et le même parcouru à l'envers comptent pour un seul. Combien de circuits différents existe-t-il ?`,value:v,
sol:`On ordonne les ${n-1} autres villes : \\(${Array.from({length:n-1},(_,i)=>n-1-i).join(" \\cdot ")} = ${f}\\) ordres, et chaque circuit est compté deux fois (dans un sens et dans l'autre) : \\(${f} \\div 2 = ${v}\\).`};}},
{t:"Anecdote",titre:"Dijkstra trouve le plus court chemin en 20 minutes",lien:"Calcul",ids:["arith"],
txt:"Un matin de 1956, à Amsterdam, l'informaticien Edsger Dijkstra fait des courses avec sa fiancée. Fatigués, ils s'assoient à la terrasse d'un café. Sans papier ni crayon, Dijkstra cherche comment un ordinateur pourrait trouver le trajet le plus court entre deux villes des Pays-Bas. Il raconte avoir trouvé sa méthode en une vingtaine de minutes. Publiée en 1959, elle tourne aujourd'hui dans tous les GPS et les applications d'itinéraires.",
fig:(E)=>{const W=(E&&E.w)||[4,2,5,8,1,3];return svg(300,110,`${[[40,55,120,20,W[0]],[40,55,120,90,W[1]],[120,20,210,55,W[2]],[120,90,210,55,W[3]],[120,20,120,90,W[4]],[210,55,270,55,W[5]]].map(([a,b,c,d,w])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" class="f-line"/>${T((a+c)/ 2+6,(b+d)/ 2-4,w,'style="font-size:11px"')}`).join("")}${[["A",40,55],["B",120,20],["C",120,90],["D",210,55],["E",270,55]].map(([l,x,y])=>`<circle cx="${x}" cy="${y}" r="10" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(x,y+4,l,'style="font-size:11px"')}`).join("")}`,"un réseau de villes et les durées des routes");},
ex:()=>{const ab=ri(3,6),ac=ri(1,3),bc=1,bd=ri(4,7),cd=ri(7,10),de=ri(2,5);
const B=Math.min(ab,ac+bc),C=Math.min(ac,ab+bc),v=Math.min(B+bd,C+cd)+de;
return{w:[ab,ac,bd,cd,bc,de],q:`Routes (en minutes, sur le graphe) : A–B ${ab}, A–C ${ac}, B–C ${bc}, B–D ${bd}, C–D ${cd}, D–E ${de}. Quelle est la durée du trajet le plus court de A à E ?`,value:v,
sol:`Pour aller en B, le plus court est ${B===ab?"direct : "+ab:"A–C–B : "+(ac+bc)} min. Pour D : \\(\\min(${B} + ${bd} ; ${C} + ${cd}) = ${v-de}\\) min. Puis D–E : \\(${v-de} + ${de} = ${v}\\) min.`};}},
{t:"Anecdote",titre:"Couper un angle en trois… en pliant du papier",lien:"Angles",ids:["angles"],need:["angles"],
txt:"À la règle et au compas, Wantzel a démontré en 1837 qu'on ne peut pas couper n'importe quel angle en trois parts égales. Mais avec une feuille de papier, si ! En 1980, le Japonais Hisashi Abe publie une méthode de pliage qui partage exactement un angle aigu en trois. Les pliages d'origami permettent des constructions impossibles au compas, et les ingénieurs s'en inspirent pour replier des panneaux solaires de satellites ou des airbags.",
fig:()=>svg(300,110,`<rect x="40" y="10" width="220" height="90" class="f-soft" stroke="currentColor" stroke-width="1"/>${[0,1,2,3].map((k)=>`<line x1="40" y1="100" x2="${(40+220*Math.cos((k*18*Math.PI)/ 180)).toFixed(1)}" y2="${(100-220*Math.sin((k*18*Math.PI)/ 180)).toFixed(1)}" class="${k===0||k===3?"f-line":"f-accent"}" ${k&&k<3?'stroke-dasharray="5 4"':""}/>`).join("")}`,"une feuille pliée qui partage un angle en trois"),
ex:()=>{const a=pk([36,45,54,63,72,81]),v=a/ 3;
return{q:`On partage par pliage un angle de ${a}° en trois parts égales. Combien mesure chaque part, en degrés ?`,value:v,
sol:`\\(${a}^\\circ \\div 3 = ${v}^\\circ\\).`};}},
{t:"Anecdote",titre:"La folie du tangram",lien:"Fractions",ids:["fracadd"],need:["fracadd"],
txt:"Le tangram est un puzzle chinois de sept pièces découpées dans un carré : deux grands triangles, un moyen, deux petits, un carré et un parallélogramme. Avec ces sept pièces, on forme des milliers de silhouettes. Vers 1817, il arrive en Europe et en Amérique et provoque une véritable mode : on publie des livres de figures à reconstituer, et des caricatures montrent des familles entières penchées sur leur puzzle. Toutes les pièces ont des aires simples à exprimer en fractions du carré.",
fig:()=>svg(300,120,`<g transform="translate(90 10)"><path d="M0 0 L100 0 L50 50 Z" class="f-fill2" style="stroke:currentColor;stroke-width:1.2"/><path d="M0 0 L50 50 L0 100 Z" class="f-soft" style="stroke:currentColor;stroke-width:1.2"/><path d="M100 0 L100 50 L75 25 Z" class="f-soft" style="stroke:currentColor;stroke-width:1.2"/><path d="M75 25 L100 50 L75 75 L50 50 Z" class="f-fill2" style="stroke:currentColor;stroke-width:1.2"/><path d="M50 50 L75 75 L25 75 Z" class="f-soft" style="stroke:currentColor;stroke-width:1.2"/><path d="M0 100 L25 75 L75 75 L50 100 Z" class="f-fill2" style="stroke:currentColor;stroke-width:1.2"/><path d="M100 50 L100 100 L50 100 Z" class="f-soft" style="stroke:currentColor;stroke-width:1.2"/></g>`,"les sept pièces du tangram dans leur carré"),
ex:()=>{const[lab,n,d]=pk([["un grand triangle et le carré",3,8],["les deux grands triangles et le triangle moyen",5,8],["les deux petits triangles et le parallélogramme",1,4],["un grand triangle, le carré et le parallélogramme",1,2]]);
return{q:`Un grand triangle vaut \\(\\frac{1}{4}\\) du carré ; le triangle moyen, le carré et le parallélogramme valent \\(\\frac{1}{8}\\) chacun ; un petit triangle vaut \\(\\frac{1}{16}\\). Quelle fraction du carré occupent ${lab} ? Donne le résultat en nombre décimal.`,value:n/ d,
sol:`On additionne les fractions au dénominateur 16, puis on simplifie : \\(\\frac{${n}}{${d}} = ${dec(n/ d,3)}\\).`};}},




{t:"Anecdote",titre:"Ulam joue aux cartes et invente Monte-Carlo",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"En 1946, le mathématicien Stanislaw Ulam, convalescent après une grave maladie, fait des réussites (des patiences) aux cartes. Il se demande quelle est la probabilité de réussir. Le calcul exact est trop compliqué ; il a une idée : jouer des centaines de parties au hasard et compter les succès. Avec John von Neumann, il transforme cette idée en méthode de calcul sur les premiers ordinateurs. Son collègue Nicholas Metropolis la baptise « Monte-Carlo », du nom du célèbre casino.",
fig:()=>svg(300,120,`<rect x="90" y="10" width="100" height="100" class="f-soft" stroke="currentColor" stroke-width="1"/><path d="M90 110 L90 10 A100 100 0 0 1 190 110 Z" class="f-fill2" style="opacity:.7"/>${[[105,30],[120,80],[150,55],[170,25],[182,95],[100,95],[135,20],[160,85],[185,40],[110,60],[140,100],[178,15]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" class="${(x-90)**2+(y-110)**2<=10000?"f-accent":"f-txt"}"/>`).join("")}`,"des points au hasard dans un carré et un quart de disque"),
ex:()=>{const[n,k]=pk([[100,79],[200,157],[400,314],[500,393],[1000,786]]),v=r2((4*k)/ n,3);
return{q:`On tire ${n} points au hasard dans un carré ; ${k} tombent dans le quart de disque inscrit. Comme la proportion attendue vaut \\(\\frac{\\pi}{4}\\), quelle estimation de π obtient-on ? (\\(\\pi \\approx 4 \\cdot \\frac{k}{n}\\), au millième)`,value:v,
sol:`\\(4 \\cdot \\frac{${k}}{${n}} = ${dec(v,3)}\\). Plus on tire de points, plus l'estimation se rapproche de 3,1416.`};}},
{t:"Portrait",titre:"Benjamin Banneker et l'horloge en bois",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Benjamin Banneker, né libre en 1731 dans le Maryland, fils et petit-fils d'esclaves affranchis, apprend presque seul les mathématiques et l'astronomie. Vers 1753, après avoir démonté une montre de poche empruntée, il sculpte dans le bois toutes les roues dentées d'une horloge, en calculant le nombre de dents de chacune. Elle sonnera les heures pendant des décennies. Il participe en 1791 à l'arpentage du futur district de Washington et publie des almanachs astronomiques.",
fig:()=>svg(300,110,`${[[110,55,40,20],[180,55,22,11]].map(([cx,cy,r,n])=>`<circle cx="${cx}" cy="${cy}" r="${r}" class="f-soft" stroke="currentColor" stroke-width="1"/>${Array.from({length:n},(_,i)=>{const a=(2*Math.PI*i)/ n;return`<line x1="${(cx+r*Math.cos(a)).toFixed(1)}" y1="${(cy+r*Math.sin(a)).toFixed(1)}" x2="${(cx+(r+6)*Math.cos(a)).toFixed(1)}" y2="${(cy+(r+6)*Math.sin(a)).toFixed(1)}" class="f-line" style="stroke-width:3"/>`;}).join("")}<circle cx="${cx}" cy="${cy}" r="3" class="f-txt"/>`).join("")}`,"deux roues dentées qui s'engrènent"),
ex:()=>{const[g,p]=pk([[60,12],[48,8],[72,9],[90,15],[64,16]]),t=ri(2,6),v=(g/ p)*t;
return{q:`Une grande roue de ${g} dents entraîne une petite roue de ${p} dents. Quand la grande roue fait ${t} tours, combien de tours fait la petite ?`,value:v,
sol:`Chaque tour de la grande roue fait passer ${g} dents, soit \\(\\frac{${g}}{${p}} = ${g/ p}\\) tours de la petite. Pour ${t} tours : \\(${g/ p} \\cdot ${t} = ${v}\\) tours.`};}},
{t:"Événement",titre:"1965 : la loi de Moore",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"En 1965, l'ingénieur Gordon Moore, futur cofondateur d'Intel, remarque que le nombre de composants sur une puce électronique double chaque année. En 1975, il corrige sa prévision : un doublement environ tous les deux ans. Ce n'est pas une loi de la nature, mais elle s'est vérifiée pendant un demi-siècle : on est passé de quelques milliers de transistors par puce dans les années 1970 à des dizaines de milliards aujourd'hui.",
fig:()=>svg(300,110,`<line x1="30" y1="95" x2="285" y2="95" class="f-line"/><line x1="30" y1="95" x2="30" y2="10" class="f-line"/><path d="${Array.from({length:26},(_,i)=>(i?"L":"M")+(30+i*10)+" "+(95-85*2**(i/ 2.6)/ 2**10).toFixed(1)).join(" ")}" class="f-accent" fill="none" stroke-width="2"/>`,"une croissance qui double à intervalles réguliers"),
ex:()=>{const y=pk([6,8,10,12,20]),v=2**(y/ 2);
return{q:`Si le nombre de transistors double tous les 2 ans, par combien est-il multiplié en ${y} ans ?`,value:v,
sol:`En ${y} ans, il y a \\(${y} \\div 2 = ${y/ 2}\\) doublements : \\(2^{${y/ 2}} = ${tm(v)}\\).`};}},
{t:"Événement",titre:"1960 : le Système international d'unités",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En 1960, une conférence internationale réunie près de Paris donne son nom au « Système international d'unités », le SI, utilisé aujourd'hui presque partout dans le monde. Il repose sur quelques unités de base (mètre, kilogramme, seconde, ampère, kelvin, mole, candela) et sur des préfixes qui vont de 10 en 10, ou de 1'000 en 1'000 : milli, micro, nano d'un côté, kilo, méga, giga de l'autre. En 2022, on a même ajouté les préfixes ronna (10²⁷) et quetta (10³⁰).",
fig:()=>svg(300,90,`${["nano","micro","milli","","kilo","méga","giga"].map((p,i)=>`<rect x="${12+i*40}" y="25" width="36" height="34" rx="6" class="${i===3?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>${T(30+i*40,47,i===3?"1":p,'style="font-size:10px"')}${T(30+i*40,76,"10"+["⁻⁹","⁻⁶","⁻³","⁰","³","⁶","⁹"][i],'style="font-size:11px"')}`).join("")}`,"les préfixes du SI de nano à giga"),
ex:()=>{const[a,b,e,lab]=pk([["km","mm",6,"kilomètre"],["kg","mg",6,"kilogramme"],["m","nm",9,"mètre"],["GB","kB",6,"gigaoctet"],["s","µs",6,"seconde"]]);
return{q:`Combien de ${b} y a-t-il dans 1 ${a} ? Donne l'exposant n tel que \\(1\\ \\text{${a}} = 10^n\\ \\text{${b}}\\).`,value:e,
sol:`On compte les facteurs de 10 entre les deux préfixes : \\(1\\ \\text{${a}} = 10^{${e}}\\ \\text{${b}}\\), donc n = ${e}.`};}},




{t:"Anecdote",titre:"Einstein rate l'examen d'entrée de l'ETH",lien:"Moyenne",ids:["stats","diagr"],sys:"CH",need:["stats","diagr"],
txt:"En 1895, Albert Einstein, 16 ans, se présente à l'examen d'admission de l'École polytechnique fédérale de Zurich, deux ans avant l'âge habituel. Il brille en mathématiques et en physique, mais échoue dans d'autres branches, comme le français. Le directeur lui conseille de terminer le gymnase : il passe une année à l'école cantonale d'Aarau, qu'il adore, obtient sa maturité en 1896 et entre à l'ETH à l'automne. Un échec n'est pas une fin.",
fig:()=>svg(300,100,`${["Maths","Physique","Français","Chimie"].map((m,i)=>`${T(70+i*55,95,m,'style="font-size:11px"')}<rect x="${50+i*55}" y="${80-[6,6,3,5][i]*8}" width="40" height="${[6,6,3,5][i]*8}" class="${i===2?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<line x1="40" y1="80" x2="270" y2="80" class="f-line"/>`,"des notes fortes en maths et en physique"),
ex:()=>{const N=[6,ri(5,6),ri(3,4),ri(4,5),ri(4,5)],s=N.reduce((a,b)=>a+b,0),v=r2(s/ 5,1);
return{q:`Un élève a obtenu les notes ${N.join(" ; ")} (échelle suisse de 1 à 6). Quelle est sa moyenne, au dixième ?`,value:v,
sol:`\\(\\frac{${N.join(" + ")}}{5} = \\frac{${s}}{5} = ${dec(s/ 5,2)}\\), soit environ ${String(v).replace(".",",")}.`};}},
{t:"Portrait",titre:"Pestalozzi fait compter avec les yeux et les mains",lien:"Calcul",ids:["arith"],
txt:"Au début du XIXe siècle, le pédagogue zurichois Johann Heinrich Pestalozzi dirige à Yverdon un institut célèbre dans toute l'Europe. Son idée : les enfants doivent comprendre les nombres en les voyant et en les touchant, avant d'apprendre des règles par cœur. Ses élèves calculent avec des tableaux de traits et de carrés qu'on regroupe et qu'on partage. Des visiteurs viennent de partout observer ses classes : ses idées ont inspiré les écoles primaires du monde entier.",
fig:()=>svg(300,100,`${Array.from({length:24},(_,i)=>`<rect x="${40+(i%8)*28}" y="${15+Math.floor(i/ 8)*26}" width="22" height="20" rx="3" class="${Math.floor(i/ 8)===1?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}`,"des carrés rangés en trois rangées de huit"),
ex:()=>{const r=ri(3,9),c=ri(4,12),k=ri(1,Math.min(r-1,4));
return{q:`On range des carrés en ${r} rangées de ${c}. On enlève ${k} rangée${k>1?"s":""} entière${k>1?"s":""}. Combien de carrés reste-t-il ?`,value:(r-k)*c,
sol:`Il reste \\(${r} - ${k} = ${r-k}\\) rangées de ${c} : \\(${r-k} \\cdot ${c} = ${(r-k)*c}\\) carrés. Sans compter un par un !`};}},
{t:"Événement",titre:"Les Romains quadrillent leurs campagnes",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"Quand Rome fonde une colonie, ses arpenteurs, les agrimensores, découpent les terres en un immense quadrillage, la « centuriation ». Avec la groma, une croix munie de fils à plomb, ils tracent des lignes droites et des angles droits sur des kilomètres. Chaque carré, une centurie, mesure environ 710 m de côté et est partagé entre les colons. Vue d'avion ou de satellite, cette trame se lit encore aujourd'hui dans les routes et les champs, en Italie comme dans le sud de la France.",
fig:()=>svg(300,110,`${Array.from({length:6},(_,i)=>`<line x1="${30+i*48}" y1="8" x2="${30+i*48}" y2="104" class="f-line"/>`).join("")}${Array.from({length:3},(_,i)=>`<line x1="30" y1="${8+i*48}" x2="270" y2="${8+i*48}" class="f-line"/>`).join("")}<rect x="78" y="8" width="48" height="48" class="f-fill2" style="opacity:.6"/>`,"un quadrillage de centuries"),
ex:()=>{const c=pk([0.71,0.705,0.72]),n=ri(4,12),v=r2(c*c*n*100,1);
return{q:`Une centurie est un carré d'environ ${String(c).replace(".",",")} km de côté. Quelle surface couvrent ${n} centuries, en hectares ? (1 km² = 100 ha, au dixième)`,value:v,
sol:`Une centurie : \\(${dec(c,3)}^2 = ${dec(c*c,4)}\\ \\text{km}^2\\), soit ${dec(c*c*100,2)} ha. Pour ${n} : \\(${n} \\cdot ${dec(c*c*100,2)} \\approx ${dec(v,1)}\\) ha.`};}},
{t:"Portrait",titre:"Grace Chisholm Young, docteure à Göttingen",lien:"Solides",ids:["vol"],
txt:"En 1895, l'Anglaise Grace Chisholm devient la première femme à obtenir un doctorat en Allemagne par la voie ordinaire, à l'université de Göttingen, alors capitale mondiale des mathématiques. En Angleterre, les femmes pouvaient étudier à Cambridge mais pas y recevoir de diplôme. Avec son mari William Young, elle publie des dizaines d'articles, et écrit aussi pour les enfants un livre de géométrie où l'on construit les solides en papier : découper, plier, coller.",
fig:()=>svg(300,110,`<g transform="translate(95 10)">${[[30,0],[0,30],[30,30],[60,30],[90,30],[30,60]].map(([x,y])=>`<rect x="${x}" y="${y}" width="30" height="30" class="f-soft" stroke="currentColor" stroke-width="1"/>`).join("")}</g>`,"un patron de cube"),
ex:()=>{const a=ri(3,12),v=6*a*a;
return{q:`On découpe le patron d'un cube de ${a} cm d'arête. Quelle surface de papier faut-il au minimum, en cm² ?`,value:v,
sol:`Le patron a 6 faces carrées : \\(6 \\cdot ${a}^2 = 6 \\cdot ${a*a} = ${v}\\ \\text{cm}^2\\).`};}},




{t:"Anecdote",titre:"Le problème de Josèphe",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"L'historien Flavius Josèphe raconte qu'en 67, assiégé avec ses compagnons dans une grotte, il échappa de justesse à un tirage au sort mortel. Les mathématiciens en ont tiré une énigme, sans doute éloignée des faits : des personnes en cercle, on élimine une personne sur deux en tournant ; où se placer pour rester le dernier ? La réponse cache les puissances de 2 : avec 2ⁿ personnes, c'est toujours la première ; au-delà, on décale de 2 places par personne en trop.",
fig:()=>svg(300,120,`${Array.from({length:10},(_,i)=>{const a=-Math.PI/ 2+(2*Math.PI*i)/ 10,x=150+45*Math.cos(a),y=60+45*Math.sin(a);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" class="${i===4?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="${i===4?2:0.8}" ${i%2?'style="opacity:.35"':""}/>${T(x,y+4,i+1,'style="font-size:10px"')}`;}).join("")}`,"dix personnes en cercle"),
ex:()=>{const n=pk([5,6,7,9,10,11,12,13,20,21]);let p=1;while(p*2<=n)p*=2;const v=2*(n-p)+1;
return{q:`${n} personnes sont en cercle, numérotées de 1 à ${n}. On élimine la n° 2, puis la n° 4, et ainsi de suite une sur deux en tournant. Quel numéro reste en dernier ? (la plus grande puissance de 2 qui ne dépasse pas ${n} vaut ${p})`,value:v,
sol:`${n} = ${p} + ${n-p}. Après ${n-p} élimination${n-p>1?"s":""}, il reste ${p} personnes, une puissance de 2, et c'est au tour de la n° \\(2 \\cdot ${n-p} + 1 = ${v}\\) de commencer : elle restera la dernière.`};}},
{t:"Événement",titre:"1482 : Euclide imprimé, figures comprises",lien:"Angles du triangle",ids:["angtri"],need:["angtri"],
txt:"Les Éléments d'Euclide, écrits vers 300 avant notre ère, ont été recopiés à la main pendant près de 1'800 ans. En 1482, à Venise, l'imprimeur Erhard Ratdolt en publie la première édition imprimée, avec des centaines de figures géométriques gravées dans les marges, un véritable exploit technique. Pendant des siècles, ce livre servira de manuel de géométrie dans les écoles d'Europe. On y trouve par exemple que la somme des angles d'un triangle vaut deux angles droits.",
fig:()=>svg(300,110,`<rect x="70" y="8" width="160" height="96" rx="3" class="f-soft" stroke="currentColor" stroke-width="1"/><polygon points="110,85 190,85 140,30" class="f-line" fill="none" style="stroke-width:1.5"/>${[0,1,2,3].map((i)=>`<line x1="85" y1="${20+i*6}" x2="${125-i*8}" y2="${20+i*6}" class="f-line"/>`).join("")}`,"une page imprimée avec une figure"),
ex:()=>{let a,b;do{a=ri(25,95);b=ri(25,95);}while(a+b>160);
return{q:`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`,value:180-a-b,
sol:`La somme vaut 180° (deux angles droits) : \\(180^\\circ - ${a}^\\circ - ${b}^\\circ = ${180-a-b}^\\circ\\).`};}},
{t:"Anecdote",titre:"L'astrolabe, l'ordinateur des astronomes",lien:"Angles",ids:["angles"],need:["angles"],
txt:"L'astrolabe est un disque de laiton gradué avec une règle mobile, l'alidade. Inventé dans l'Antiquité grecque, il est perfectionné par les savants du monde arabe, puis arrive en Europe. En visant le Soleil ou une étoile, on mesure sa hauteur au-dessus de l'horizon et on en déduit l'heure, la direction de La Mecque ou sa latitude. Vers 1391, le poète anglais Geoffrey Chaucer écrit même un traité pour apprendre à s'en servir à son fils de dix ans.",
fig:()=>svg(300,120,`<circle cx="150" cy="62" r="48" class="f-soft" stroke="currentColor" stroke-width="1.5"/><circle cx="150" cy="62" r="34" fill="none" class="f-line"/><line x1="105" y1="85" x2="195" y2="39" class="f-accent" style="stroke-width:3"/><circle cx="150" cy="62" r="4" class="f-txt"/><circle cx="150" cy="10" r="6" fill="none" class="f-line"/>`,"un astrolabe et son alidade"),
ex:()=>{const h=pk([44,46,48,50,53,57]),v=90-h;
return{q:`À midi, le jour de l'équinoxe, un astronome mesure à l'astrolabe une hauteur du Soleil de ${h}°. Ce jour-là, sa latitude vaut 90° moins la hauteur du Soleil. Quelle est sa latitude ?`,value:v,
sol:`\\(90^\\circ - ${h}^\\circ = ${v}^\\circ\\). C'est à peu près la latitude ${{46:"de Lyon",44:"de Gênes",42:"de Rome",40:"de Madrid",37:"de Séville",33:"de Bagdad, où l'astrolabe fut perfectionné"}[v]}.`};}},
{t:"Événement",titre:"1849 : Fizeau mesure la lumière avec une roue dentée",lien:"Vitesse",ids:["vitesse","sci"],need:["vitesse"],
txt:"En 1849, le physicien français Hippolyte Fizeau envoie un rayon de lumière de Suresnes à Montmartre, à plus de 8 km, où un miroir le renvoie. Sur le trajet, une roue dentée tourne : la lumière passe entre deux dents à l'aller ; si la roue tourne assez vite, la dent suivante la bloque au retour. En réglant la vitesse de la roue, Fizeau calcule le temps du trajet et trouve environ 315'000 km/s : la première mesure de la vitesse de la lumière faite sur Terre.",
fig:()=>svg(300,100,`<circle cx="50" cy="50" r="30" class="f-soft" stroke="currentColor" stroke-width="1"/>${Array.from({length:16},(_,i)=>{const a=(2*Math.PI*i)/ 16;return`<line x1="${(50+30*Math.cos(a)).toFixed(1)}" y1="${(50+30*Math.sin(a)).toFixed(1)}" x2="${(50+38*Math.cos(a)).toFixed(1)}" y2="${(50+38*Math.sin(a)).toFixed(1)}" class="f-line" style="stroke-width:4"/>`;}).join("")}<line x1="88" y1="47" x2="265" y2="47" class="f-accent"/><line x1="265" y1="53" x2="88" y2="53" class="f-accent" stroke-dasharray="4 3"/><rect x="265" y="35" width="6" height="30" class="f-txt"/>${T(180,80,"8,6 km",'style="font-size:11px"')}`,"la roue dentée, le rayon et le miroir"),
ex:()=>{const d=pk([8.6,8.633,10,15]),v=r2(((2*d)/ 300000)*1e6,1);
return{q:`La lumière fait l'aller-retour entre deux postes distants de ${String(d).replace(".",",")} km, à environ \\(300\\text{'}000\\) km/s. Combien de microsecondes dure le trajet ? (1 µs = \\(10^{-6}\\) s, au dixième)`,value:v,
sol:`Distance : \\(2 \\cdot ${dec(d,3)} = ${dec(2*d,3)}\\) km. Durée : \\(\\frac{${dec(2*d,3)}}{300\\text{'}000} \\approx ${dec(v,1)} \\cdot 10^{-6}\\) s, soit environ ${String(v).replace(".",",")} µs. D'où la nécessité d'une roue très rapide.`};}},
{t:"Anecdote",titre:"Russell et le barbier qui rase ceux qui ne se rasent pas",lien:"Ensembles",ids:["ensembles"],need:["ensembles"],
txt:"Le 16 juin 1902, le jeune Britannique Bertrand Russell écrit au logicien allemand Gottlob Frege, qui s'apprête à publier le second tome de son grand ouvrage fondant l'arithmétique sur les ensembles. Il lui signale un paradoxe : « l'ensemble de tous les ensembles qui ne se contiennent pas eux-mêmes » se contient-il ? Oui et non à la fois ! On le raconte souvent avec un barbier qui rase tous ceux qui ne se rasent pas eux-mêmes : se rase-t-il ? Frege ajoute une note désespérée à son livre ; il faudra reconstruire les fondements des mathématiques.",
fig:()=>svg(300,100,`<circle cx="150" cy="50" r="40" class="f-soft" stroke="currentColor" stroke-width="1"/>${T(150,46,"se contient-il",'style="font-size:12px"')}${T(150,62,"lui-même ?",'style="font-size:12px"')}${T(250,54,"?",'style="font-size:28px"')}`,"un ensemble qui pose question"),
ex:()=>{const n=ri(3,8),v=2**n;
return{q:`Un ensemble contient ${n} éléments. Combien de sous-ensembles différents possède-t-il (en comptant l'ensemble vide et l'ensemble lui-même) ?`,value:v,
sol:`Chaque élément est dedans ou pas : \\(2^{${n}} = ${v}\\) sous-ensembles.`};}},




{t:"Anecdote",titre:"Galilée et les trois dés",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"Vers 1620, des joueurs florentins posent une question à Galilée : avec trois dés, la somme 9 et la somme 10 s'obtiennent chacune de six façons (par exemple 3 + 3 + 3 ou 6 + 2 + 1 pour 9). Pourquoi alors le 10 sort-il plus souvent ? Galilée explique qu'il faut distinguer les dés : 6 + 2 + 1 peut sortir dans 6 ordres différents, 3 + 3 + 3 dans un seul. Il compte ainsi 27 cas pour le 10 contre 25 pour le 9, sur 216. Les joueurs l'avaient senti à force de lancer !",
fig:()=>svg(300,100,`${[[60,3],[130,3],[200,3]].map(([x,n],k)=>`<rect x="${x}" y="25" width="50" height="50" rx="8" class="f-soft" stroke="currentColor" stroke-width="1.5"/>${[[0,0],[12,12],[-12,-12]].slice(0,[3,3,3][k]).map(([dx,dy])=>`<circle cx="${x+25+dx}" cy="${50+dy}" r="4" class="f-txt"/>`).join("")}`).join("")}`,"trois dés qui font 3 + 3 + 3"),
ex:()=>{const s=pk([3,4,5,6,8,9,10,11]),v=6-Math.abs(s-7);
return{q:`On lance deux dés équilibrés, un rouge et un bleu. De combien de façons différentes peut-on obtenir la somme ${s} ? (rouge 1 et bleu 2 n'est pas la même façon que rouge 2 et bleu 1)`,value:v,
sol:`On liste les couples (rouge ; bleu) : ${Array.from({length:6},(_,i)=>i+1).filter((r)=>s-r>=1&&s-r<=6).map((r)=>`(${r} ; ${s-r})`).join(", ")}. Il y en a ${v}.`};}},
{t:"Portrait",titre:"Quetelet et l'« homme moyen »",lien:"Moyenne",ids:["stats","diagr"],need:["stats","diagr"],
txt:"Le Belge Adolphe Quetelet, astronome et statisticien, a l'idée au XIXe siècle d'appliquer aux humains les méthodes qui servent à mesurer les étoiles. Il rassemble par exemple les tours de poitrine de 5'738 soldats écossais : la plupart sont proches de la moyenne, et plus on s'en éloigne, plus ils sont rares, comme sur une cloche. Il invente l'« homme moyen », une personne imaginaire qui aurait toutes les mesures moyennes. Aucun humain réel ne lui ressemble tout à fait !",
fig:()=>svg(300,110,`${[2,6,14,22,26,20,12,5,2].map((h,i)=>`<rect x="${42+i*24}" y="${98-h*3.4}" width="20" height="${h*3.4}" class="${i===4?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<line x1="36" y1="98" x2="264" y2="98" class="f-line"/>`,"un histogramme en forme de cloche"),
ex:()=>{const base=pk([94,96,98]),E=[ri(2,4),ri(5,8),ri(3,6),ri(1,3)],n=E.reduce((a,b)=>a+b,0),s=E.reduce((a,e,i)=>a+e*(base+2*i),0),v=r2(s/ n,1);
return{q:`On mesure le tour de poitrine de ${n} personnes : ${E.map((e,i)=>`${e} mesurent ${base+2*i} cm`).join(", ")}. Quelle est la moyenne, au dixième ?`,value:v,
sol:`On multiplie chaque mesure par son effectif : \\(\\frac{${E.map((e,i)=>`${e} \\cdot ${base+2*i}`).join(" + ")}}{${n}} = \\frac{${s}}{${n}} \\approx ${dec(v,1)}\\) cm.`};}},
{t:"Anecdote",titre:"1907 : la foule devine le poids du bœuf",lien:"Médiane",ids:["stats","diagr"],need:["stats","diagr"],
txt:"En 1907, dans une foire de Plymouth, en Angleterre, on organise un concours : deviner le poids d'un bœuf une fois découpé. Le savant Francis Galton récupère les 787 billets et les range dans l'ordre. Surprise : la valeur du milieu, la médiane, vaut 1'207 livres, alors que le vrai poids est de 1'198 livres. Moins de 1 % d'erreur ! Galton, qui doutait du bon sens des foules, publie l'histoire dans la revue Nature sous le titre « Vox populi », la voix du peuple.",
fig:()=>svg(300,100,`${[24,40,52,60,66,72,80,94,112].map((x,i)=>`<rect x="${20+i*30}" y="${85-x*0.7}" width="20" height="${x*0.7}" class="${i===4?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<line x1="10" y1="85" x2="290" y2="85" class="f-line"/>`,"des estimations rangées dans l'ordre, la médiane au milieu"),
ex:()=>{const n=pk([7,9]),A=Array.from({length:n},()=>ri(48,72)*10);const S=[...A].sort((a,b)=>a-b),v=S[(n-1)/ 2];
return{q:`${n} personnes estiment la masse d'un veau, en kg : ${A.join(" ; ")}. Quelle est la médiane de ces estimations ?`,value:v,
sol:`On range dans l'ordre : ${S.join(" ; ")}. La valeur du milieu est la ${(n+1)/ 2}e : ${v} kg.`};}},
{t:"Anecdote",titre:"Le paradoxe des anniversaires",lien:"Probabilités",ids:["proba"],need:["proba"],
txt:"Dans une classe de 23 élèves, y a-t-il deux personnes nées le même jour de l'année ? Avec 365 jours possibles, on penserait que c'est rare. Pourtant, la probabilité dépasse 50 % ; avec 40 élèves, elle dépasse 89 %. Le mathématicien autrichien Richard von Mises étudie ce problème en 1939. Le secret : on ne compare pas chaque élève à soi, mais toutes les paires entre elles, et 23 élèves forment déjà 253 paires.",
fig:()=>svg(300,110,`${Array.from({length:8},(_,i)=>{const a=(2*Math.PI*i)/ 8;return[150+45*Math.cos(a),55+45*Math.sin(a)];}).map((P,i,A)=>A.slice(i+1).map((Q)=>`<line x1="${P[0].toFixed(1)}" y1="${P[1].toFixed(1)}" x2="${Q[0].toFixed(1)}" y2="${Q[1].toFixed(1)}" class="f-line" style="opacity:.45"/>`).join("")+`<circle cx="${P[0].toFixed(1)}" cy="${P[1].toFixed(1)}" r="7" class="f-fill2"/>`).join("")}`,"huit élèves et toutes leurs paires"),
ex:()=>{const n=pk([2,3,4]);let p=1;for(let i=0;i<n;i++)p*=(7-i)/ 7;const v=r2(p*100,1);
return{q:`${n} personnes sont nées un jour de la semaine au hasard (7 jours, tous aussi probables). Quelle est la probabilité qu'elles soient toutes nées un jour différent ? (fraction, nombre décimal ou %)`,value:p,proba:true,
sol:`La 1re a 7 jours possibles sur 7, la 2e doit éviter son jour (6 sur 7)${n>2?", la 3e en évite deux (5 sur 7)":""}${n>3?", la 4e en évite trois (4 sur 7)":""} : \\(${Array.from({length:n},(_,i)=>`\\frac{${7-i}}{7}`).join(" \\cdot ")} \\approx ${dec(p,3)}\\), soit ${String(v).replace(".",",")} %.`};}},
{t:"Anecdote",titre:"Le théorème de Napoléon",lien:"Angles",ids:["angles","angtri"],need:["angles"],
txt:"Sur chaque côté d'un triangle quelconque, construisons un triangle équilatéral vers l'extérieur, puis relions les centres de ces trois triangles : on obtient toujours un triangle équilatéral ! Ce résultat porte le nom de Napoléon Bonaparte, passionné de géométrie, mais rien ne prouve qu'il l'ait trouvé : la première publication connue date de 1825, dans un journal anglais de problèmes, The Ladies' Diary. Une belle propriété qui n'a besoin que d'une règle et d'un compas pour être vérifiée.",
fig:()=>{const A=[125,88],B=[185,88],C=[140,55],ap=(P,Q,R)=>{const mx=(P[0]+Q[0])/ 2,my=(P[1]+Q[1])/ 2,k=Math.sqrt(3)/ 2;let X=[mx+(Q[1]-P[1])*k,my-(Q[0]-P[0])*k];if((X[0]-mx)*(R[0]-mx)+(X[1]-my)*(R[1]-my)>0)X=[2*mx-X[0],2*my-X[1]];return X;},E1=ap(A,B,C),E2=ap(B,C,A),E3=ap(C,A,B),ctr=(P,Q,R)=>[(P[0]+Q[0]+R[0])/ 3,(P[1]+Q[1]+R[1])/ 3],G=[ctr(A,B,E1),ctr(B,C,E2),ctr(C,A,E3)],pts=(L)=>L.map((p)=>p.map((c)=>c.toFixed(1)).join(",")).join(" ");
return svg(300,150,`<polygon points="${pts([A,B,E1])}" class="f-soft" stroke="currentColor" stroke-width="0.8"/><polygon points="${pts([B,C,E2])}" class="f-soft" stroke="currentColor" stroke-width="0.8"/><polygon points="${pts([C,A,E3])}" class="f-soft" stroke="currentColor" stroke-width="0.8"/><polygon points="${pts([A,B,C])}" class="f-fill2" stroke="currentColor" stroke-width="1"/><polygon points="${pts(G)}" fill="none" class="f-accent" style="stroke-width:2"/>${G.map((g)=>`<circle cx="${g[0].toFixed(1)}" cy="${g[1].toFixed(1)}" r="3" class="f-accent"/>`).join("")}`,"un triangle, ses trois triangles équilatéraux et le triangle des centres");},
ex:()=>{const a=pk([40,50,65,70,85,95,110,120]),v=a+120;
return{q:`En un sommet d'un triangle, l'angle vaut ${a}°. On construit vers l'extérieur un triangle équilatéral sur chacun des deux côtés issus de ce sommet. Quel angle forment alors les deux côtés extérieurs de ces triangles équilatéraux qui partent de ce sommet ?`,value:v,
sol:`Chaque triangle équilatéral ajoute un angle de 60° : \\(${a}^\\circ + 60^\\circ + 60^\\circ = ${v}^\\circ\\).`};}},



{t:"Anecdote",titre:"La corde à treize nœuds des bâtisseurs",lien:"Pythagore",ids:["pyth"],need:["pyth"],
txt:"Comment tracer un angle droit sur un chantier sans équerre géante ? Les bâtisseurs du Moyen Âge utilisaient une corde à treize nœuds, qui forme douze intervalles égaux. En la tendant en triangle avec 3 intervalles, puis 4, puis 5, on obtient un angle droit, car 3² + 4² = 5². Cet outil simple, qui tient dans une poche, a servi à construire des cathédrales. Les maçons s'en servent parfois encore aujourd'hui, avec un mètre ruban.",
fig:()=>svg(300,120,`<polygon points="80,100 200,100 80,10" fill="none" class="f-accent" style="stroke-width:2"/>${Array.from({length:13},(_,i)=>{const P=i<=4?[80+i*30,100]:i<=9?[200-(i-4)*24,100-(i-4)*18]:[80,10+(i-9)*30];return`<circle cx="${P[0]}" cy="${P[1]}" r="4" class="f-txt"/>`;}).join("")}<rect x="80" y="88" width="12" height="12" fill="none" class="f-line"/>`,"une corde à nœuds tendue en triangle 3, 4, 5"),
ex:()=>{const k=ri(2,9),[a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13]]);
return{q:`Un maçon tend une corde pour former un triangle dont deux côtés mesurent ${a*k} dm et ${b*k} dm. Quelle longueur doit avoir le troisième côté, en dm, pour que l'angle entre les deux premiers soit droit ?`,value:c*k,
sol:`Par Pythagore : \\(\\sqrt{${a*k}^2 + ${b*k}^2} = \\sqrt{${(a*k)**2} + ${(b*k)**2}} = \\sqrt{${(c*k)**2}} = ${c*k}\\) dm.`};}},
{t:"Anecdote",titre:"L'hodomètre de Vitruve compte les milles",lien:"Cercle",ids:["disque"],need:["disque"],
txt:"Il y a plus de 2'000 ans, l'architecte romain Vitruve décrit un compteur de distance pour les chars : l'hodomètre. La roue mesure 4 pieds de diamètre, donc environ 12,5 pieds de tour. Une roue dentée avance d'un cran à chaque tour ; après 400 tours, soit 5'000 pieds, un mille romain, un petit caillou tombe dans un vase de bronze. À l'arrivée, il suffit de compter les cailloux. Nos compteurs kilométriques reposent sur la même idée : compter les tours de roue.",
fig:()=>svg(300,110,`<circle cx="90" cy="60" r="42" class="f-soft" stroke="currentColor" stroke-width="2"/>${Array.from({length:8},(_,i)=>{const a=(Math.PI*i)/ 4;return`<line x1="90" y1="60" x2="${(90+42*Math.cos(a)).toFixed(1)}" y2="${(60+42*Math.sin(a)).toFixed(1)}" class="f-line"/>`;}).join("")}<path d="M195 55 L205 100 L245 100 L255 55 Z" class="f-fill2" stroke="currentColor"/>${[0,1,2].map((i)=>`<circle cx="${213+i*12}" cy="${92-(i%2)*6}" r="5" class="f-txt"/>`).join("")}`,"une roue et le vase où tombent les cailloux"),
ex:()=>{const d=pk([60,65,70,75,80]),t=pk([100,250,400,500,1000]),v=r2((Math.PI*d*t)/ 100,1);
return{q:`Une roue a un diamètre de ${d} cm. Quelle distance parcourt-elle en ${t} tours, en mètres ? (au dixième)`,value:v,
sol:`Un tour : \\(\\pi \\cdot ${d} \\approx ${dec(Math.PI*d,2)}\\) cm. ${t} tours : \\(${dec(Math.PI*d,2)} \\cdot ${t} \\approx ${dec(Math.PI*d*t,0)}\\) cm, soit environ ${String(v).replace(".",",")} m.`};}},
{t:"Anecdote",titre:"« Une quantité et son septième font 19 »",lien:"Équations",ids:["eq1"],need:["eq1"],
txt:"Le papyrus Rhind, recopié par le scribe Ahmès vers 1550 avant notre ère, contient des problèmes qui sont de vraies équations. Le problème 24 dit : « Une quantité et son septième, ajoutés ensemble, font 19. Quelle est la quantité ? » Sans lettre x, le scribe utilise la « fausse position » : il essaie 7, trouve 7 + 1 = 8 au lieu de 19, puis corrige en multipliant par 19 et en divisant par 8. Réponse : 16 et 5/8. Il vérifie même son résultat à la fin !",
fig:()=>svg(300,90,`<rect x="40" y="25" width="168" height="40" class="f-fill2" stroke="currentColor"/><rect x="208" y="25" width="24" height="40" class="f-soft" stroke="currentColor"/>${T(124,50,"quantité",'style="font-size:12px"')}${T(220,82,"1/7",'style="font-size:11px"')}${T(136,16,"19 en tout",'style="font-size:12px"')}`,"une quantité et son septième"),
ex:()=>{const k=pk([3,4,5,7,9]),x=k*ri(3,12),c=x+x/ k;
return{q:`Une quantité et son ${["","","","tiers","quart","cinquième","","septième","","neuvième"][k]}, ajoutés ensemble, font ${c}. Quelle est la quantité ?`,value:x,
sol:`\\(x + \\frac{x}{${k}} = ${c}\\), donc \\(\\frac{${k+1}x}{${k}} = ${c}\\) et \\(x = \\frac{${c} \\cdot ${k}}{${k+1}} = ${x}\\). Vérification : \\(${x} + ${x/ k} = ${c}\\).`};}},
{t:"Événement",titre:"La table de Peutinger, une carte routière romaine",lien:"Échelles",ids:["echelle"],need:["echelle"],
txt:"À Vienne, on conserve un rouleau de parchemin de près de 7 m de long et seulement 34 cm de haut : la table de Peutinger, copie médiévale d'une carte romaine. Elle montre les routes de l'Empire, de la Bretagne jusqu'à l'Inde, avec les villes étapes et les distances. Mais tout est écrasé en hauteur : la mer Méditerranée ressemble à un mince ruban. Ce n'est pas une carte à l'échelle, plutôt un plan de métro : ce qui compte, c'est l'ordre des étapes.",
fig:()=>svg(300,80,`<rect x="10" y="25" width="280" height="30" rx="4" class="f-soft" stroke="currentColor"/><path d="M15 42 Q80 34 140 44 T285 40" class="f-blue" fill="none" style="stroke-width:3"/><path d="M15 32 L285 50" class="f-accent" fill="none"/>${[40,95,150,205,260].map((x)=>`<circle cx="${x}" cy="${(32+((x-15)*18)/ 270).toFixed(1)}" r="3" class="f-txt"/>`).join("")}`,"un rouleau très allongé avec une route et des étapes"),
ex:()=>{let e,c;do{e=pk([25000,50000,100000,200000]);c=pk([3,4.5,6,7.5,12]);}while(c*e===100000);const v=r2((c*e)/ 100000,2);
return{q:`Sur une carte à l'échelle 1 : ${mil(e)}, deux villes sont à ${String(c).replace(".",",")} cm l'une de l'autre. Quelle est la distance réelle, en km ?`,value:v,
sol:`\\(${dec(c,1)} \\cdot ${tm(e)} = ${tm(c*e)}\\) cm, soit ${dec(v,2)} km (1 km = \\(100\\text{'}000\\) cm).`};}},
{t:"Portrait",titre:"Cavalieri et la pile de pièces",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"En 1635, l'Italien Bonaventura Cavalieri, élève de Galilée, publie une idée audacieuse : un solide est fait d'une infinité de tranches très fines. Si deux solides ont, à chaque hauteur, des tranches de même aire, ils ont le même volume. Une pile de pièces bien droite et la même pile penchée ont donc le même volume. Cette idée, à l'origine du calcul intégral, permet aussi de comprendre pourquoi le volume d'un prisme penché est toujours base × hauteur.",
fig:()=>svg(300,110,`${Array.from({length:8},(_,i)=>`<ellipse cx="90" cy="${95-i*10}" rx="30" ry="6" class="f-soft" stroke="currentColor" stroke-width="0.8"/><ellipse cx="${200+i*5}" cy="${95-i*10}" rx="30" ry="6" class="f-fill2" stroke="currentColor" stroke-width="0.8"/>`).join("")}`,"une pile de pièces droite et la même pile penchée"),
ex:()=>{const n=ri(10,40),r=pk([1,1.2,1.3,1.5]),e=pk([0.2,0.25]),v=r2(Math.PI*r*r*e*n,1);
return{q:`Une pile, droite ou penchée, compte ${n} pièces de ${String(r).replace(".",",")} cm de rayon et ${String(e).replace(".",",")} cm d'épaisseur. Quel est son volume, en cm³ ? (au dixième)`,value:v,
sol:`Hauteur : \\(${n} \\cdot ${dec(e,2)} = ${dec(n*e,2)}\\) cm. Volume d'un cylindre : \\(\\pi \\cdot ${dec(r,1)}^2 \\cdot ${dec(n*e,2)} \\approx ${dec(v,1)}\\ \\text{cm}^3\\), que la pile soit droite ou penchée.`};}},



{t:"Événement",titre:"1613 : les premières tables d'intérêts composés",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"En 1613, l'Anglais Richard Witt publie un livre de « questions d'arithmétique » destiné aux marchands et aux prêteurs. On y trouve les premières tables imprimées d'intérêts composés : chaque année, l'intérêt s'ajoute au capital et rapporte à son tour des intérêts. Grâce à ces tables, plus besoin de refaire des multiplications interminables. Cette idée simple, un pourcentage appliqué encore et encore, est derrière les comptes d'épargne, les crédits et la croissance des populations.",
fig:()=>svg(300,110,`${[30,33,36.3,39.9,43.9,48.3,53.1].map((h,i)=>`<rect x="${40+i*34}" y="${100-h*1.6}" width="26" height="${(h*1.6).toFixed(1)}" class="${i?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<line x1="34" y1="100" x2="280" y2="100" class="f-line"/>`,"un capital qui grandit chaque année de 10 %"),
ex:()=>{const c=pk([500,800,1000,1200,2000]),t=pk([2,3,4,5]),v=r2(c*(1+t/ 100)**2,2);
return{q:`On place une somme de ${mil(c)} à ${t} % d'intérêts par an ; chaque année, les intérêts s'ajoutent au capital. Combien a-t-on après 2 ans ? (au centième)`,value:v,
sol:`Après 1 an : \\(${tm(c)} \\cdot ${dec(1+t/ 100,2)} = ${dec(c*(1+t/ 100),2)}\\). Après 2 ans : \\(${dec(c*(1+t/ 100),2)} \\cdot ${dec(1+t/ 100,2)} \\approx ${dec(v,2)}\\).`};}},
{t:"Événement",titre:"1991 : la machine de Babbage fonctionne enfin",lien:"Suites",ids:["arith"],
txt:"En 1822, l'Anglais Charles Babbage conçoit une « machine à différences » : un monstre d'engrenages qui calcule des tables de nombres sans erreur, en additionnant des différences. Faute d'argent et à cause de disputes avec son mécanicien, il ne l'achève jamais. En 1991, pour le bicentenaire de sa naissance, le Science Museum de Londres la construit d'après ses plans : 4'000 pièces, près de 3 tonnes… et elle fonctionne parfaitement ! Babbage avait raison.",
fig:()=>svg(300,110,`${[0,1,2,3,4].map((c)=>Array.from({length:5},(_,r)=>`<circle cx="${60+c*45}" cy="${18+r*19}" r="8" class="${r===2?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.8"/>`).join("")+`<line x1="${60+c*45}" y1="8" x2="${60+c*45}" y2="104" class="f-line"/>`).join("")}`,"des colonnes de roues chiffrées"),
ex:()=>{const a=ri(1,9),d=ri(3,9),dd=2,n=pk([5,6]);const L=[a];let dl=d;for(let i=1;i<n;i++){L.push(L[i-1]+dl);dl+=dd;}
return{q:`Une machine à différences produit la suite ${L.slice(0,n-1).join(" ; ")} ; … Les différences entre termes voisins augmentent de 2 à chaque fois. Quel est le terme suivant ?`,value:L[n-1],
sol:`Différences : ${L.slice(1,n-1).map((x,i)=>x-L[i]).join(" ; ")}. La suivante vaut ${L[n-1]-L[n-2]}, donc \\(${L[n-2]} + ${L[n-1]-L[n-2]} = ${L[n-1]}\\). Babbage n'additionnait que des différences, jamais de multiplication.`};}},
{t:"Portrait",titre:"Mary Cartwright, le radar et le chaos",lien:"Fonctions",ids:["fimg"],need:["fimg"],
txt:"Pendant la Seconde Guerre mondiale, le gouvernement britannique demande aux mathématiciens d'étudier un problème des amplificateurs de radar, qui se mettaient à osciller de façon imprévisible. Mary Cartwright, de Cambridge, s'y attaque avec son collègue John Littlewood. Ils découvrent qu'une équation toute simple peut avoir des solutions d'un comportement extraordinairement compliqué : une des premières observations de ce qu'on appellera le chaos. En 1947, elle devient la première mathématicienne élue à la Royal Society.",
fig:()=>svg(300,100,`<path d="${Array.from({length:141},(_,i)=>{const x=i/ 20;return(i?"L":"M")+(15+i*1.9).toFixed(1)+" "+(50-30*Math.sin(x*2.3+Math.sin(x*3.7)*1.5)).toFixed(1);}).join(" ")}" class="f-accent" fill="none" style="stroke-width:1.6"/>`,"une oscillation irrégulière"),
ex:()=>{const a=pk([2,3,-2,-3]);let b,x,v;do{b=pk([-5,-4,-3,-1,1,3,4,5]);x=pk([-4,-3,-2,2,3,4]);v=a*x*x+b;}while(v===0||v===1);
return{q:`Soit \\(f(x) = ${a}x^2 ${b<0?"-":"+"} ${Math.abs(b)}\\). Calcule \\(f(${x})\\).`,value:v,
sol:`\\(f(${x}) = ${a} \\cdot ${x<0?`(${x})`:x}^2 ${b<0?"-":"+"} ${Math.abs(b)} = ${a} \\cdot ${x*x} ${b<0?"-":"+"} ${Math.abs(b)} = ${v}\\).`};}},
{t:"Événement",titre:"1609 : Harriot dessine la Lune avant Galilée",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"Le 26 juillet 1609, l'Anglais Thomas Harriot pointe une lunette vers la Lune et en fait un croquis : c'est le premier dessin connu de la Lune vue au télescope, quelques mois avant ceux de Galilée. Mais Harriot ne publie presque rien de son vivant, et c'est Galilée qui devient célèbre avec son livre de 1610. Fin 1610, il est aussi l'un des premiers à observer et compter les taches du Soleil.",
fig:()=>svg(300,110,`<circle cx="150" cy="55" r="45" class="f-soft" stroke="currentColor" stroke-width="1"/><path d="M150 10 A45 45 0 0 1 150 100 A22 45 0 0 0 150 10 Z" class="f-fill2"/>${[[165,35,5],[175,65,7],[160,80,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" class="f-line"/>`).join("")}`,"la Lune en croissant avec quelques cratères"),
ex:()=>{const[d,lab]=pk([[384400,"La distance moyenne Terre–Lune"],[3474,"Le diamètre de la Lune"],[12742,"Le diamètre de la Terre"]]);const e=Math.floor(Math.log10(d)),m=r2(d/ 10**e,2);
return{q:`${lab} vaut environ ${mil(d)} km. Écris-la en notation scientifique \\(a \\cdot 10^n\\) avec a arrondi au centième. Quelle est la valeur de n ?`,value:e,
sol:`\\(${tm(d)} \\approx ${dec(m,2)} \\cdot 10^{${e}}\\) km, donc n = ${e}.`};}},




{t:"Portrait",titre:"Guo Shoujing et le gnomon géant",lien:"Trigonométrie",ids:["trigo"],need:["trigo"],
txt:"Au XIIIe siècle, l'astronome chinois Guo Shoujing doit établir un calendrier précis pour l'empereur. Il mesure la longueur de l'ombre de midi tout au long de l'année avec un gnomon, un simple bâton vertical. Pour gagner en précision, il en fait construire un cinq fois plus haut que d'habitude, sur une tour en pierre qui existe encore à Dengfeng. Il obtient une durée de l'année de 365,2425 jours, exactement celle de notre calendrier grégorien, adopté trois siècles plus tard.",
fig:()=>svg(300,110,`<line x1="20" y1="95" x2="285" y2="95" class="f-line"/><line x1="70" y1="95" x2="70" y2="20" class="f-line" style="stroke-width:4"/><line x1="70" y1="20" x2="250" y2="95" class="f-accent" stroke-dasharray="5 4"/><line x1="70" y1="95" x2="250" y2="95" class="f-txt" style="stroke-width:5;opacity:.5"/><path d="M225 95 A25 25 0 0 1 227 86" fill="none" class="f-line"/>${T(210,88,"α",'style="font-size:12px"')}`,"un gnomon, le rayon de soleil et l'ombre"),
ex:()=>{const h=pk([2,3,4,5,8]),a=pk([25,30,35,40,50,55,65]),v=r2(h/ Math.tan((a*Math.PI)/ 180),2);
return{q:`Un bâton vertical de ${h} m est éclairé par le Soleil, dont les rayons font un angle de ${a}° avec le sol. Quelle est la longueur de son ombre, en m ? (au centième)`,value:v,
sol:`Dans le triangle rectangle, \\(\\tan(${a}^\\circ) = \\frac{${h}}{\\text{ombre}}\\), donc ombre \\(= \\frac{${h}}{\\tan(${a}^\\circ)} \\approx ${dec(v,2)}\\) m.`};}},
{t:"Portrait",titre:"Brahmagupta, les fortunes et les dettes",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"En 628, l'astronome indien Brahmagupta écrit les premières règles de calcul avec les nombres négatifs, qu'il appelle des « dettes », les positifs étant des « fortunes ». Une dette retranchée de zéro devient une fortune ; le produit de deux dettes est une fortune ; le produit d'une fortune et d'une dette est une dette. En Europe, des savants refuseront encore les nombres négatifs plus de mille ans plus tard, les jugeant « absurdes ».",
fig:()=>svg(300,80,`<line x1="20" y1="45" x2="280" y2="45" class="f-line"/>${Array.from({length:11},(_,i)=>`<line x1="${30+i*24}" y1="40" x2="${30+i*24}" y2="50" class="f-line"/>${T(30+i*24,66,i-5,'style="font-size:11px"')}`).join("")}<rect x="30" y="22" width="120" height="10" class="f-accent" style="opacity:.55"/><rect x="150" y="22" width="120" height="10" class="f-fill2"/>${T(90,15,"dettes",'style="font-size:11px"')}${T(210,15,"fortunes",'style="font-size:11px"')}`,"une droite graduée, dettes à gauche, fortunes à droite"),
ex:()=>{const f=ri(12,60),d1=ri(8,40),d2=ri(5,30),v=f-d1-d2;
return v===0||v===1?{q:`Calcule \\(-${d1} - ${d2}\\).`,value:-d1-d2,sol:`Deux dettes s'ajoutent : \\(-${d1} - ${d2} = -${d1+d2}\\).`}
:{q:`Un marchand possède une fortune de ${f} pièces. Il contracte une dette de ${d1} pièces, puis une autre de ${d2}. Quel est son bilan (positif = fortune, négatif = dette) ?`,value:v,
sol:`\\(${f} - ${d1} - ${d2} = ${v}\\). ${v<0?`Il lui reste une dette de ${-v} pièces.`:`Il lui reste une fortune de ${v} pièces.`}`};}},
{t:"Anecdote",titre:"L'héritage des chameaux",lien:"Fractions",ids:["fracadd"],need:["fracadd"],
txt:"Une énigme ancienne, racontée de mille façons : un père laisse 17 chameaux à ses trois fils. L'aîné doit en recevoir la moitié, le deuxième le tiers, le troisième le neuvième. Impossible de partager 17 ainsi ! Un sage prête son propre chameau : avec 18, l'aîné en prend 9, le deuxième 6, le troisième 2… soit 17, et le sage repart avec son chameau. Le secret : \\(\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{9}\\) ne fait pas 1, mais seulement \\(\\frac{17}{18}\\).",
fig:()=>svg(300,100,`${Array.from({length:18},(_,i)=>`<rect x="${22+(i%9)*29}" y="${18+Math.floor(i/ 9)*38}" width="22" height="26" rx="6" class="${i<9?"f-fill2":i<15?"f-soft":i<17?"f-accent":"f-txt"}" ${i===17?'style="opacity:.35"':""}/>`).join("")}`,"18 chameaux partagés en 9, 6 et 2, un de reste"),
ex:()=>{const[a,b,c]=pk([[2,4,5],[2,3,7],[3,4,6],[2,5,6],[2,4,6]]);


const g=(x,y)=>(y?g(y,x%y):x),L=[a,b,c].reduce((m,x)=>(m*x)/ g(m,x)),n=L/ a+L/ b+L/ c,d=g(L-n,L);
return{q:`Un héritage est partagé ainsi : \\(\\frac{1}{${a}}\\), \\(\\frac{1}{${b}}\\) et \\(\\frac{1}{${c}}\\). Quelle fraction de l'héritage n'est pas attribuée ? (fraction, ou nombre décimal au dix-millième)`,value:(L-n)/ L,round:0.0001,
sol:`Dénominateur commun ${L} : \\(\\frac{1}{${a}} + \\frac{1}{${b}} + \\frac{1}{${c}} = \\frac{${L/ a} + ${L/ b} + ${L/ c}}{${L}} = \\frac{${n}}{${L}}\\), il reste \\(1 - \\frac{${n}}{${L}} = \\frac{${L-n}}{${L}}${d>1?` = \\frac{${(L-n)/ d}}{${L/ d}}`:""} \\approx ${dec((L-n)/ L,4)}\\).`};}},
{t:"Anecdote",titre:"Le cornet de glace de Saint-Louis",lien:"Volume du cône",ids:["volcone"],need:["volcone"],
txt:"On raconte qu'en 1904, à l'Exposition universelle de Saint-Louis, aux États-Unis, un marchand de glaces manqua de coupelles. Son voisin, qui vendait des gaufres fines, eut l'idée de les rouler en cône : le cornet était né ! En réalité, des cornets existaient déjà avant, mais l'exposition les rendit célèbres. Combien de glace contient un cornet ? Un tiers du cylindre de même base et de même hauteur, comme l'avait démontré Archimède plus de 2'000 ans plus tôt.",
fig:()=>svg(300,120,`<path d="M120 40 L150 112 L180 40 Z" class="f-fill2" stroke="currentColor"/>${Array.from({length:4},(_,i)=>`<line x1="${126+i*12}" y1="40" x2="${150+(i-1.5)*4}" y2="100" class="f-line" style="opacity:.5"/>`).join("")}<circle cx="150" cy="30" r="22" class="f-soft" stroke="currentColor"/>`,"un cornet de glace"),
ex:()=>{const r=pk([2,2.5,3,3.5]),h=pk([9,10,12,14]),v=r2((Math.PI*r*r*h)/ 3,1);
return{q:`Un cornet en forme de cône a ${String(r).replace(".",",")} cm de rayon et ${h} cm de profondeur. Quel volume de glace peut-il contenir, en cm³ ? (au dixième)`,value:v,
sol:`\\(V = \\frac{\\pi \\cdot ${dec(r,1)}^2 \\cdot ${h}}{3} \\approx ${dec(v,1)}\\ \\text{cm}^3\\).`};}},
{t:"Anecdote",titre:"Les faisans et les lapins de Sunzi",lien:"Systèmes",ids:["sys2"],need:["sys2"],
txt:"Un très vieux livre chinois, le Sunzi Suanjing, propose cette énigme : « Des faisans et des lapins sont dans la même cage. On compte 35 têtes et 94 pattes. Combien y a-t-il de faisans et de lapins ? » La solution proposée est astucieuse : si tous les animaux se dressaient sur deux pattes, il y aurait 70 pattes au sol ; les 24 pattes restantes appartiennent aux lapins, deux par lapin : 12 lapins, donc 23 faisans. C'est un système de deux équations, résolu sans lettres !",
fig:()=>svg(300,100,`<rect x="40" y="15" width="220" height="75" rx="4" fill="none" class="f-line"/><line x1="150" y1="15" x2="150" y2="90" class="f-line" style="opacity:.35"/>${T(105,60,"35 têtes",'style="font-size:13px"')}${T(200,60,"94 pattes",'style="font-size:13px"')}`,"une cage, des têtes et des pattes"),
ex:()=>{const f=ri(6,30),l=ri(4,20),t=f+l,p=2*f+4*l;
return{q:`Dans une cage, il y a des poules et des lapins : ${t} têtes et ${p} pattes. Combien y a-t-il de lapins ?`,value:l,
sol:`Si tous avaient 2 pattes : \\(2 \\cdot ${t} = ${2*t}\\). Il reste \\(${p} - ${2*t} = ${p-2*t}\\) pattes, deux de plus par lapin : \\(${p-2*t} \\div 2 = ${l}\\) lapins (et ${f} poules).`};}},




{t:"Anecdote",titre:"Hooke cache sa loi dans une anagramme",lien:"Fonctions affines",ids:["affine"],need:["affine"],
txt:"En 1676, le savant anglais Robert Hooke publie une découverte… codée : « ceiiinosssttuv ». Une anagramme, pour prouver plus tard qu'il était le premier sans révéler son secret à ses rivaux. Deux ans après, il donne la solution en latin : « ut tensio, sic vis », « telle extension, telle force ». L'allongement d'un ressort est proportionnel à la force qui le tire. La longueur du ressort est donc une fonction affine de la masse suspendue : longueur à vide plus un allongement régulier.",
fig:()=>svg(300,120,`<line x1="110" y1="8" x2="190" y2="8" class="f-line" style="stroke-width:3"/><path d="M150 8 ${Array.from({length:10},(_,i)=>`L${i%2?140:160} ${14+i*7}`).join(" ")} L150 84" fill="none" class="f-accent" style="stroke-width:2"/><rect x="135" y="84" width="30" height="24" class="f-fill2" stroke="currentColor"/>`,"un ressort et une masse suspendue"),
ex:()=>{const L0=pk([10,12,15,20]),k=pk([0.5,1.5,2,2.5,3]),m=pk([3,4,6,8]),v=r2(L0+k*m,1);
return{q:`Un ressort mesure ${L0} cm à vide et s'allonge de ${String(k).replace(".",",")} cm par kilogramme suspendu. Quelle est sa longueur avec ${m} kg ?`,value:v,
sol:`\\(L(m) = ${L0} + ${dec(k,1)}m\\), donc \\(L(${m}) = ${L0} + ${dec(k,1)} \\cdot ${m} = ${dec(v,1)}\\) cm.`};}},
{t:"Événement",titre:"1869 : la carte de Minard et la retraite de Russie",lien:"Pourcentages",ids:["pct","diagr"],need:["pct"],
txt:"En 1869, l'ingénieur français Charles Joseph Minard dessine une carte devenue célèbre : la campagne de Russie de Napoléon, en 1812. Une large bande représente l'armée qui marche vers Moscou ; sa largeur est proportionnelle au nombre de soldats. Elle part avec environ 422'000 hommes et rétrécit à vue d'œil ; la bande noire du retour arrive avec à peine 10'000. Sous la carte, une courbe montre le froid terrible. Un seul dessin raconte toute la tragédie.",
fig:()=>svg(300,110,`<path d="M15 20 L15 60 L120 50 L200 40 L270 34 L270 30 L200 28 L120 26 Z" class="f-fill2" style="opacity:.75"/><path d="M270 34 L200 44 L120 60 L15 72 L15 70 L120 57 L200 42 L270 32 Z" class="f-txt"/><path d="M40 100 L110 92 L170 104 L240 96" fill="none" class="f-line"/>`,"une bande qui rétrécit vers Moscou et un mince retour"),
ex:()=>{const[a,b]=pk([[422000,100000],[100000,10000],[422000,10000],[50000,20000]]),v=r2(((a-b)/ a)*100,1);
return{q:`Une armée passe de ${mil(a)} à ${mil(b)} hommes. De quel pourcentage a-t-elle diminué ? (au dixième)`,value:v,
sol:`Perte : \\(${tm(a)} - ${tm(b)} = ${tm(a-b)}\\). Pourcentage : \\(\\frac{${tm(a-b)}}{${tm(a)}} \\cdot 100 \\approx ${dec(v,1)}\\,\\%\\).`};}},
{t:"Anecdote",titre:"Le plus vieil algorithme du monde",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"Au livre VII des Éléments, vers 300 avant notre ère, Euclide décrit une méthode pour trouver le plus grand diviseur commun de deux nombres : on retranche le plus petit du plus grand, encore et encore, jusqu'à ce que les deux soient égaux. C'est le plus ancien algorithme encore utilisé aujourd'hui : avec des divisions à la place des soustractions, il tourne dans les ordinateurs pour simplifier des fractions et dans les systèmes de chiffrement qui protègent nos messages.",
fig:()=>svg(300,100,`<rect x="20" y="20" width="252" height="60" class="f-soft" stroke="currentColor"/><rect x="20" y="20" width="60" height="60" class="f-fill2" stroke="currentColor"/><rect x="80" y="20" width="60" height="60" class="f-fill2" stroke="currentColor"/><rect x="140" y="20" width="60" height="60" class="f-fill2" stroke="currentColor"/><rect x="200" y="20" width="60" height="60" class="f-fill2" stroke="currentColor"/><rect x="260" y="20" width="12" height="12" class="f-accent" stroke="currentColor" stroke-width="0.5"/>`,"un rectangle découpé en carrés"),
ex:()=>{const g=pk([6,7,8,9,12,14,15]);let a,b;do{a=ri(3,11);b=ri(2,10);}while(a<=b||(()=>{let x=a,y=b;while(y)[x,y]=[y,x%y];return x!==1;})());
return{q:`Quel est le plus grand diviseur commun de ${a*g} et ${b*g} ?`,value:g,
sol:`Euclide : on retranche ${b*g} de ${a*g} tant que c'est possible, puis on recommence avec le reste${a*g%(b*g)?` (${a*g} = ${Math.floor(a/ b)} · ${b*g} + ${(a*g)%(b*g)})`:""}… jusqu'à tomber sur ${g}. Vérification : \\(${a*g} = ${a} \\cdot ${g}\\) et \\(${b*g} = ${b} \\cdot ${g}\\), avec ${a} et ${b} sans diviseur commun.`};}},
{t:"Événement",titre:"1850 : le franc suisse remplace des dizaines de monnaies",lien:"Nombres décimaux",ids:["decdiv"],sys:"CH",
txt:"Avant 1850, la Suisse était un casse-tête pour les voyageurs : chaque canton ou presque avait ses pièces, ses florins, ses batz, ses kreuzers, et il fallait sans cesse convertir. La loi fédérale du 7 mai 1850 crée une monnaie unique, le franc, divisé en 100 centimes, sur le modèle décimal du franc français. Des centaines de sortes de pièces sont retirées. Depuis, un seul calcul suffit, avec des nombres décimaux.",
fig:()=>svg(300,100,`${[[70,50,32],[150,52,24],[215,54,18],[260,56,13]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${r-4}" fill="none" class="f-line" style="opacity:.5"/>`).join("")}`,"des pièces de monnaie"),
ex:()=>{const n=pk([3,4,5,6,8]);let k;do{k=ri(12,99);}while(k===20||k===40||k===60||k===80);const p=r2(k*0.05*n,2),v=r2(p/ n,2);
return{q:`${n} amis partagent une addition de ${dec(p,2)} francs en parts égales. Combien paie chacun, en francs ?`,value:v,
sol:`\\(${dec(p,2)} \\div ${n} = ${dec(v,2)}\\) francs.`};}},
{t:"Événement",titre:"1795 : le franc devient décimal",lien:"Nombres décimaux",ids:["decdiv"],sys:"FR",
txt:"Sous l'Ancien Régime, on comptait en livres, sous et deniers : 1 livre valait 20 sous et 1 sou 12 deniers. Faire un rendu de monnaie demandait des conversions compliquées. Le 15 août 1795, la Convention adopte le franc, divisé en 10 décimes et 100 centimes, en même temps que le système métrique. Les anciennes pièces circulent encore longtemps, mais désormais un prix s'écrit comme un nombre décimal, et une division se fait comme avec n'importe quel nombre.",
fig:()=>svg(300,100,`${[[70,50,32],[150,52,24],[215,54,18],[260,56,13]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${i?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${r-4}" fill="none" class="f-line" style="opacity:.5"/>`).join("")}`,"des pièces de monnaie"),
ex:()=>{const n=pk([3,4,5,6,8]);let k;do{k=ri(12,99);}while(k===20||k===40||k===60||k===80);const p=r2(k*0.05*n,2),v=r2(p/ n,2);
return{q:`${n} amis partagent une addition de ${dec(p,2)} € en parts égales. Combien paie chacun, en euros ?`,value:v,
sol:`\\(${dec(p,2)} \\div ${n} = ${dec(v,2)}\\) €.`};}},
{t:"Anecdote",titre:"Les cinq solides de Platon",lien:"Solides",ids:["solides"],need:["solides"],
txt:"Il n'existe que cinq solides dont toutes les faces sont des polygones réguliers identiques, avec le même nombre de faces à chaque sommet : le tétraèdre, le cube, l'octaèdre, le dodécaèdre et l'icosaèdre. Vers 360 avant notre ère, le philosophe grec Platon les associe dans le Timée aux éléments : le feu, la terre, l'air, l'univers tout entier et l'eau. Euclide démontre à la fin de ses Éléments qu'il n'y en a pas d'autres. On les retrouve aujourd'hui… dans les dés des jeux de rôle.",
fig:()=>svg(300,100,`<polygon points="40,80 80,80 60,30" class="f-fill2" stroke="currentColor"/><rect x="100" y="38" width="40" height="40" class="f-soft" stroke="currentColor"/><polygon points="140,38 152,28 152,68 140,78" class="f-soft" stroke="currentColor"/><polygon points="100,38 112,28 152,28 140,38" class="f-soft" stroke="currentColor"/><polygon points="205,20 230,52 205,84 180,52" class="f-fill2" stroke="currentColor"/><line x1="180" y1="52" x2="230" y2="52" class="f-line"/><polygon points="265,25 285,40 278,68 252,68 245,40" class="f-soft" stroke="currentColor"/>`,"tétraèdre, cube, octaèdre et dodécaèdre"),
ex:()=>{const[nom,F,n,k]=pk([["le cube",6,4,3],["l'octaèdre",8,3,4],["le dodécaèdre",12,5,3],["l'icosaèdre",20,3,5],["le tétraèdre",4,3,3]]);const A=(F*n)/ 2;
return{q:`${nom[0].toUpperCase()+nom.slice(1)} a ${F} faces, chacune à ${n} côtés. Chaque arête est partagée par 2 faces. Combien a-t-il d'arêtes ?`,value:A,
sol:`\\(\\frac{${F} \\cdot ${n}}{2} = ${A}\\) arêtes.`};}},




{t:"Anecdote",titre:"Huit dames sur un échiquier",lien:"Dénombrement",ids:["arith"],
txt:"En 1848, un journal d'échecs allemand publie un défi de Max Bezzel : placer huit dames sur un échiquier sans qu'aucune puisse en prendre une autre, ni sur une ligne, ni sur une colonne, ni sur une diagonale. Le grand Gauss s'y intéresse et se trompe dans son décompte ! En 1850, Franz Nauck trouve toutes les solutions : il y en a 92. Aujourd'hui, ce problème sert d'exercice classique aux étudiants en programmation.",
fig:()=>svg(300,130,`<g transform="translate(90 5)">${Array.from({length:64},(_,i)=>`<rect x="${(i%8)*15}" y="${Math.floor(i/ 8)*15}" width="15" height="15" style="fill:${((i%8)+Math.floor(i/ 8))%2?"#8a8a8a":"#e8e8e8"}"/>`).join("")}${[0,4,7,5,2,6,1,3].map((c,r)=>`<circle cx="${c*15+7.5}" cy="${r*15+7.5}" r="5" class="f-accent" style="stroke:#222;stroke-width:1"/>`).join("")}</g>`,"huit dames qui ne se menacent pas"),
ex:()=>{const n=pk([3,4,5,6]);let f=1;for(let i=2;i<=n;i++)f*=i;
return{q:`Sur un échiquier de ${n} × ${n} cases, on place ${n} tours (qui prennent en ligne et en colonne) sans qu'aucune puisse en prendre une autre. De combien de façons est-ce possible ?`,value:f,
sol:`Une tour par ligne : la 1re a ${n} colonnes possibles, la 2e ${n-1}, et ainsi de suite : \\(${Array.from({length:n},(_,i)=>n-i).join(" \\cdot ")} = ${f}\\).`};}},
{t:"Anecdote",titre:"Le code Morse a compté les lettres",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"En 1838, Samuel Morse et Alfred Vail mettent au point un code pour le télégraphe : chaque lettre devient une suite de points et de traits. Pour aller vite, les lettres les plus fréquentes doivent avoir les codes les plus courts. Vail a une idée pratique : il va chez un imprimeur et compte combien de caractères de chaque lettre il garde dans ses casses. Résultat : le E, la lettre la plus courante en anglais, devient un simple point, et le T un simple trait.",
fig:()=>svg(300,90,`${[["E","·"],["T","—"],["A","· —"],["S","· · ·"],["O","— — —"]].map(([l,c],i)=>`${T(40+i*55,35,l,'style="font-size:20px"')}${T(40+i*55,68,c,'style="font-size:16px"')}`).join("")}`,"des lettres et leur code Morse"),
ex:()=>{const n=pk([200,400,500,800]),p=pk([4,6,7,8,12,15]),k=(n*p)/ 100;
return{q:`Dans un texte de ${n} lettres, on compte ${k} fois la lettre la plus fréquente. Quel pourcentage des lettres cela représente-t-il ?`,value:p,
sol:`\\(\\frac{${k}}{${n}} \\cdot 100 = ${p}\\,\\%\\).`};}},
{t:"Anecdote",titre:"La « loi » de Titius-Bode",lien:"Suites",ids:["suitedef","puiss"],need:["puiss"],
txt:"En 1766, l'Allemand Johann Titius remarque que les distances des planètes au Soleil, en unités astronomiques, suivent à peu près la formule 0,4 + 0,3 · 2ⁿ. L'astronome Johann Bode la popularise. Uranus, découverte en 1781, tombe pile au bon endroit ; la formule annonce aussi une planète manquante entre Mars et Jupiter, où l'on trouve Cérès en 1801. Mais Neptune, en 1846, ne colle pas du tout : simple coïncidence ou vraie loi ? Les astronomes en débattent encore.",
fig:()=>svg(300,80,`<circle cx="18" cy="40" r="10" class="f-accent"/>${[0.4,0.7,1,1.6,2.8,5.2,10,19.6].map((d,i)=>`<circle cx="${(25+Math.log2(d*4)*50).toFixed(1)}" cy="40" r="${i===4?3:i>4?7:4}" class="${i===4?"f-txt":"f-fill2"}"/>`).join("")}`,"les planètes alignées selon leurs distances"),
ex:()=>{const n=pk([2,3,4,5,6]),v=r2(0.4+0.3*2**n,1),P={2:"Mars",3:"Cérès",4:"Jupiter",5:"Saturne",6:"Uranus"};
return{q:`Selon la formule de Titius-Bode, la distance d'une planète au Soleil vaut \\(0{,}4 + 0{,}3 \\cdot 2^n\\) unités astronomiques. Que vaut-elle pour n = ${n} ?`,value:v,
sol:`\\(0{,}4 + 0{,}3 \\cdot 2^{${n}} = 0{,}4 + 0{,}3 \\cdot ${2**n} = 0{,}4 + ${dec(0.3*2**n,1)} = ${dec(v,1)}\\). C'est la distance de ${P[n]} (à peu près).`};}},
{t:"Événement",titre:"1795 : le litre, un cube d'un décimètre",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"Avant la Révolution, en France, on mesurait les liquides en pintes, en chopines ou en setiers, qui changeaient d'une ville à l'autre. La loi du 7 avril 1795 crée le litre : le volume d'un cube d'un décimètre de côté. Une idée géniale, car elle relie les volumes aux longueurs : 1 dm³ = 1 L, et 1 cm³ = 1 mL. Pour connaître la contenance d'un aquarium, il suffit de mesurer ses côtés en décimètres !",
fig:()=>svg(300,110,`<rect x="110" y="35" width="60" height="60" class="f-fill2" stroke="currentColor"/><polygon points="110,35 130,18 190,18 170,35" class="f-soft" stroke="currentColor"/><polygon points="170,35 190,18 190,78 170,95" class="f-soft" stroke="currentColor"/>${T(140,108,"1 dm",'style="font-size:11px"')}${T(140,70,"1 L",'style="font-size:16px"')}`,"un cube d'un décimètre, un litre"),
ex:()=>{const a=pk([40,50,60,80]),b=pk([25,30,35]),c=pk([30,35,40]),v=(a*b*c)/ 1000;
return{q:`Un aquarium mesure ${a} cm de long, ${b} cm de large et ${c} cm de haut. Combien de litres d'eau peut-il contenir ?`,value:v,
sol:`En décimètres : \\(${dec(a/ 10,1)} \\cdot ${dec(b/ 10,1)} \\cdot ${dec(c/ 10,1)} = ${dec(v,3)}\\ \\text{dm}^3\\), soit ${dec(v,3)} L.`};}},
{t:"Événement",titre:"1932 : trente chronographes pour des Jeux olympiques",lien:"Vitesse",ids:["vitesse"],need:["vitesse"],
txt:"Aux Jeux olympiques de Los Angeles, en 1932, une entreprise horlogère suisse devient pour la première fois le chronométreur officiel de toutes les épreuves. Un seul horloger fait le voyage, avec trente chronographes précis au dixième de seconde. Depuis, la mesure n'a cessé de s'affiner : cellules photoélectriques, photo-finish, et aujourd'hui des temps au millième. Une vitesse, c'est une distance divisée par un temps : plus le temps est précis, plus la vitesse l'est.",
fig:()=>svg(300,110,`<circle cx="150" cy="58" r="42" class="f-soft" stroke="currentColor" stroke-width="2"/><rect x="143" y="6" width="14" height="10" class="f-txt"/>${Array.from({length:12},(_,i)=>{const a=(Math.PI*i)/ 6;return`<line x1="${(150+36*Math.sin(a)).toFixed(1)}" y1="${(58-36*Math.cos(a)).toFixed(1)}" x2="${(150+41*Math.sin(a)).toFixed(1)}" y2="${(58-41*Math.cos(a)).toFixed(1)}" class="f-line"/>`;}).join("")}<line x1="150" y1="58" x2="172" y2="34" class="f-accent" style="stroke-width:2.5"/>`,"un chronographe"),
ex:()=>{const[d,t]=pk([[100,10.5],[100,12],[200,22.5],[400,50],[100,9.8]]),v=r2((d/ t)*3.6,1);
return{q:`Un coureur parcourt ${d} m en ${String(t).replace(".",",")} s. Quelle est sa vitesse moyenne, en km/h ? (au dixième)`,value:v,
sol:`\\(\\frac{${d}}{${dec(t,1)}} \\approx ${dec(d/ t,3)}\\) m/s, et \\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\) : \\(${dec(d/ t,3)} \\cdot 3{,}6 \\approx ${dec(v,1)}\\) km/h.`};}},
{t:"Anecdote",titre:"Les singes dactylographes de Borel",lien:"Puissances",ids:["puiss","proba"],need:["puiss"],
txt:"En 1913, le mathématicien français Émile Borel imagine un million de singes tapant au hasard sur des machines à écrire, dix heures par jour. Pourraient-ils, par pur hasard, recopier tous les livres d'une bibliothèque ? Ce n'est pas impossible, dit Borel, mais si improbable qu'on peut le considérer comme impossible en pratique. La raison : le nombre de textes possibles grandit comme une puissance. Déjà, avec 26 lettres, il existe 26 × 26 × 26 = 17'576 « mots » de trois lettres.",
fig:()=>svg(300,100,`<rect x="70" y="40" width="160" height="50" rx="6" class="f-soft" stroke="currentColor"/>${Array.from({length:30},(_,i)=>`<rect x="${80+(i%10)*14.5}" y="${48+Math.floor(i/ 10)*13}" width="11" height="10" rx="2" class="f-fill2"/>`).join("")}<rect x="95" y="8" width="110" height="28" class="f-soft" stroke="currentColor" stroke-width="0.6"/>${T(150,27,"xqzt jmw…",'style="font-size:12px"')}`,"une machine à écrire et un texte au hasard"),
ex:()=>{const[n,k,lab]=pk([[26,2,"deux lettres"],[26,3,"trois lettres"],[10,4,"quatre chiffres"],[10,6,"six chiffres"],[2,8,"huit bits (0 ou 1)"]]),v=n**k;
return{q:`Combien de suites différentes de ${lab} peut-on former, en autorisant les répétitions ? (${n} symboles possibles à chaque position)`,value:v,
sol:`${n} choix pour chacune des ${k} positions : \\(${n}^{${k}} = ${tm(v)}\\).`};}},




{t:"Portrait",titre:"John Harrison et l'horloge de la longitude",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Au XVIIIe siècle, les marins savent trouver leur latitude, mais pas leur longitude : des navires s'écrasent sur des rochers qu'ils croyaient loin. En 1714, le Parlement britannique promet une fortune à qui résoudra le problème. L'idée : la Terre tourne de 15° par heure ; si l'on garde à bord l'heure du port de départ, l'écart avec l'heure de midi locale donne la longitude. Il faut une horloge qui ne dérive pas malgré les vagues. Le menuisier John Harrison y consacre sa vie : en 1761, sa montre H4 ne perd que quelques secondes en 81 jours de mer.",
fig:()=>svg(300,110,`<circle cx="150" cy="58" r="44" class="f-soft" stroke="currentColor" stroke-width="2"/>${Array.from({length:24},(_,i)=>{const a=(Math.PI*i)/ 12;return`<line x1="150" y1="58" x2="${(150+44*Math.cos(a)).toFixed(1)}" y2="${(58+44*Math.sin(a)).toFixed(1)}" class="f-line" style="opacity:.3"/>`;}).join("")}<path d="M150 58 L194 58 A44 44 0 0 0 188 36 Z" class="f-fill2"/>${T(222,50,"15° = 1 h",'style="font-size:11px"')}`,"la Terre découpée en 24 fuseaux de 15°"),
ex:()=>{const h=pk([1,2,3,4,5,6]),m=pk([0,20,40]),v=r2(15*(h+m/ 60),1);
return{q:`À midi à bord, la montre réglée sur l'heure du port de départ indique ${12+h} h ${m?m:"00"}. La Terre tourne de 15° par heure. De combien de degrés de longitude le navire est-il à l'ouest du port ?`,value:v,
sol:`Écart : ${h} h ${m?m+" min":""}, soit \\(${dec(h+m/ 60,3)}\\) h. Longitude : \\(15 \\cdot ${dec(h+m/ 60,3)} = ${dec(v,1)}^\\circ\\) ouest.`};}},
{t:"Événement",titre:"1936 : les premières médailles Fields",lien:"Calcul",ids:["arith"],
txt:"Il n'existe pas de prix Nobel de mathématiques. Le Canadien John Charles Fields lègue sa fortune pour créer une médaille, remise pour la première fois en 1936 au congrès international d'Oslo, au Finlandais Lars Ahlfors et à l'Américain Jesse Douglas. Elle est décernée tous les quatre ans, à deux, trois ou quatre mathématiciens de moins de 40 ans. En 2022, Maryna Viazovska devient la deuxième femme à la recevoir, après Maryam Mirzakhani en 2014.",
fig:()=>svg(300,110,`<circle cx="150" cy="58" r="42" class="f-fill2" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="58" r="34" fill="none" class="f-line"/>${T(150,63,"1936",'style="font-size:16px"')}<path d="M130 18 L120 0 M170 18 L180 0" class="f-accent" style="stroke-width:5"/>`,"une médaille"),
ex:()=>{const a=pk([1950,1954,1958,1962,1966,1970]),b=pk([2002,2006,2010,2014,2018,2022]),v=(b-a)/ 4+1;
return{q:`La médaille Fields est remise tous les 4 ans. Combien de remises y a-t-il eu de ${a} à ${b}, ces deux années comprises ?`,value:v,
sol:`\\(\\frac{${b} - ${a}}{4} = ${(b-a)/ 4}\\) intervalles, donc \\(${(b-a)/ 4} + 1 = ${v}\\) remises (attention à ne pas oublier la première).`};}},
{t:"Événement",titre:"1851 : le pendule de Foucault prouve que la Terre tourne",lien:"Formules",ids:["formule","rac"],need:["formule"],
txt:"En 1851, sous la coupole du Panthéon, à Paris, le physicien Léon Foucault suspend une boule de 28 kg à un fil de 67 m. Le pendule oscille lentement, toujours dans le même plan… mais au fil des heures, ce plan semble tourner par rapport au sol. C'est en réalité le sol, donc la Terre, qui tourne sous le pendule ! Le public vient en foule voir la preuve, visible à l'œil nu, de la rotation de la Terre. Un aller-retour du pendule dure environ 16 secondes.",
fig:()=>svg(300,120,`<line x1="100" y1="6" x2="200" y2="6" class="f-line" style="stroke-width:3"/><line x1="150" y1="6" x2="175" y2="96" class="f-line"/><line x1="150" y1="6" x2="125" y2="96" class="f-line" style="opacity:.3"/><circle cx="175" cy="100" r="9" class="f-fill2" stroke="currentColor"/><circle cx="125" cy="100" r="9" class="f-soft" style="opacity:.4"/><ellipse cx="150" cy="112" rx="60" ry="6" fill="none" class="f-accent"/>`,"un pendule qui oscille au-dessus du sol"),
ex:()=>{const L=pk([2,5,10,20,67]),v=r2(2*Math.PI*Math.sqrt(L/ 9.81),1);
return{q:`La durée d'un aller-retour d'un pendule de longueur L (en m) vaut environ \\(T = 2\\pi\\sqrt{\\frac{L}{9{,}81}}\\) secondes. Calcule T pour L = ${L} m, au dixième.`,value:v,
sol:`\\(T = 2\\pi\\sqrt{\\frac{${L}}{9{,}81}} \\approx 2\\pi \\cdot ${dec(Math.sqrt(L/ 9.81),3)} \\approx ${dec(v,1)}\\) s.`};}},
{t:"Événement",titre:"1893 : la première grande roue",lien:"Cercle",ids:["disque"],need:["disque"],
txt:"Pour l'Exposition universelle de Chicago, en 1893, les Américains veulent faire mieux que la tour Eiffel construite à Paris quatre ans plus tôt. L'ingénieur George Ferris propose une roue géante de 250 pieds de diamètre, environ 76 m, portant 36 cabines de 60 personnes chacune. Beaucoup la croient impossible à construire ; elle transporte pourtant plus d'un million et demi de visiteurs. Toutes les grandes roues des fêtes foraines descendent d'elle.",
fig:()=>svg(300,120,`<circle cx="150" cy="58" r="48" fill="none" class="f-line" style="stroke-width:2"/>${Array.from({length:12},(_,i)=>{const a=(Math.PI*i)/ 6,x=150+48*Math.cos(a),y=58+48*Math.sin(a);return`<line x1="150" y1="58" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="f-line" style="opacity:.5"/><rect x="${(x-5).toFixed(1)}" y="${y.toFixed(1)}" width="10" height="8" class="f-fill2"/>`;}).join("")}<path d="M120 116 L150 58 L180 116" fill="none" class="f-line" style="stroke-width:2"/>`,"une grande roue et ses cabines"),
ex:()=>{const d=pk([50,60,76,90,135]),n=pk([24,30,36,40]),v=r2((Math.PI*d)/ n,2);
return{q:`Une grande roue de ${d} m de diamètre porte ${n} cabines régulièrement espacées sur son pourtour. Quelle distance, mesurée le long du cercle, sépare deux cabines voisines ? (en m, au centième)`,value:v,
sol:`Périmètre : \\(\\pi \\cdot ${d} \\approx ${dec(Math.PI*d,2)}\\) m. Divisé par ${n} : \\(\\approx ${dec(v,2)}\\) m.`};}},
{t:"Anecdote",titre:"Le carré de Polybe, des lettres en coordonnées",lien:"Repère",ids:["repere"],need:["repere"],
txt:"Au IIe siècle avant notre ère, l'historien grec Polybe décrit un système pour transmettre des messages de loin, la nuit, avec des torches. On range les lettres dans un tableau de 5 lignes et 5 colonnes. Chaque lettre est alors repérée par deux nombres : sa ligne et sa colonne, comme un point dans un repère. On lève d'abord autant de torches que le numéro de ligne, puis autant que le numéro de colonne. Ce « carré de Polybe » a inspiré bien des codes secrets.",
fig:()=>svg(300,130,`<g transform="translate(85 10)">${"ABCDEFGHIKLMNOPQRSTUVWXYZ".split("").map((l,i)=>`<rect x="${(i%5)*22}" y="${Math.floor(i/ 5)*22}" width="22" height="22" class="${l==="M"?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>${T((i%5)*22+11,Math.floor(i/ 5)*22+16,l,'style="font-size:12px"')}`).join("")}</g>`,"le carré de 25 lettres de Polybe"),
ex:()=>{const A="ABCDEFGHIKLMNOPQRSTUVWXYZ",i=pk([6,7,8,11,12,13,16,17,18,21,22,23]),l=Math.floor(i/ 5)+1,c=(i%5)+1;
return{q:`Dans le carré de Polybe (lettres de A à Z sans le J, rangées ligne par ligne, 5 par ligne), la lettre ${A[i]} est en ligne ${l}. Dans quelle colonne est-elle ?`,value:c,
sol:`${A[i]} est la ${i+1}e lettre de la liste (sans J) : \\(${i+1} = 5 \\cdot ${l-1} + ${c}\\), donc ligne ${l}, colonne ${c}.`};}},
{t:"Anecdote",titre:"Le paradoxe de Simpson",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"En 1973, l'université de Berkeley, en Californie, est accusée de discriminer les femmes : globalement, elles sont admises moins souvent que les hommes. Pourtant, en étudiant chaque département, des statisticiens découvrent que dans la plupart d'entre eux, les femmes sont admises aussi souvent, voire plus ! L'explication : elles postulent surtout dans les départements les plus sélectifs. Un pourcentage global peut ainsi raconter l'inverse des pourcentages détaillés : c'est le paradoxe de Simpson.",
fig:()=>svg(300,110,`${[[60,70,75],[160,25,30]].map(([x,a,b])=>`<rect x="${x}" y="${100-a}" width="28" height="${a}" class="f-fill2"/><rect x="${x+32}" y="${100-b}" width="28" height="${b}" class="f-accent" style="opacity:.75"/>`).join("")}<line x1="40" y1="100" x2="260" y2="100" class="f-line"/>`,"deux départements, deux groupes, deux taux"),
ex:()=>{const[a1,n1,a2,n2]=pk([[60,100,30,300],[80,100,50,400],[45,50,60,300],[90,120,40,200]]),v=r2(((a1+a2)/(n1+n2))*100,1);
return{q:`Un groupe postule dans deux filières : ${a1} admis sur ${n1} dans la première, ${a2} sur ${n2} dans la seconde. Quel est le taux d'admission global, en % ? (au dixième)`,value:v,
sol:`On additionne d'abord : \\(\\frac{${a1} + ${a2}}{${n1} + ${n2}} = \\frac{${a1+a2}}{${n1+n2}} \\approx ${dec(v,1)}\\,\\%\\). Ce n'est pas la moyenne des deux taux !`};}},




{t:"Anecdote",titre:"Les pavages de Penrose ne se répètent jamais",lien:"Angles",ids:["angles"],need:["angles"],
txt:"En 1974, le physicien et mathématicien britannique Roger Penrose découvre qu'avec seulement deux sortes de losanges, un « gros » et un « mince », on peut paver un plan entier sans que le motif se répète jamais, contrairement à un carrelage ordinaire. Quelques années plus tard, des chimistes découvrent des cristaux, les quasi-cristaux, dont les atomes s'organisent exactement de cette façon. Penrose recevra le prix Nobel de physique en 2020, pour ses travaux sur les trous noirs.",
fig:()=>{const R=(x,y,a,b,c)=>{const r=(d)=>(d*Math.PI)/ 180,s=40,P=[[x,y],[x+s*Math.cos(r(a)),y-s*Math.sin(r(a))]];P.push([P[1][0]+s*Math.cos(r(a+b)),P[1][1]-s*Math.sin(r(a+b))]);P.push([x+s*Math.cos(r(a+b)),y-s*Math.sin(r(a+b))]);return`<polygon points="${P.map((p)=>p.map((v)=>v.toFixed(1)).join(",")).join(" ")}" class="${c}" stroke="currentColor" stroke-width="1"/>`;};
return svg(300,100,`${R(60,85,0,72,"f-fill2")}${R(170,85,0,36,"f-soft")}${T(80,98,"72°",'style="font-size:11px"')}${T(196,98,"36°",'style="font-size:11px"')}`,"un gros losange et un losange mince");},
ex:()=>{const a=pk([36,72]),b=pk([0,1]),v=b?180-a:a;
return{q:`Un losange de Penrose a un angle de ${a}°. Combien mesure ${b?"un angle voisin (qui partage un côté avec lui)":"l'angle opposé"} ?`,value:v,
sol:b?`Deux angles voisins d'un losange sont supplémentaires : \\(180^\\circ - ${a}^\\circ = ${v}^\\circ\\).`:`Dans un losange, les angles opposés sont égaux : ${a}°.`};}},
{t:"Anecdote",titre:"Le théorème de Noël de Fermat",lien:"Nombres premiers",ids:["premiers"],need:["premiers"],
txt:"Le 25 décembre 1640, Pierre de Fermat écrit au moine Marin Mersenne une propriété étonnante : un nombre premier impair est la somme de deux carrés exactement quand il laisse un reste 1 dans la division par 4. Ainsi 13 = 4 + 9 et 29 = 4 + 25, mais 7 ou 19 ne s'écrivent pas ainsi. Comme souvent, Fermat ne donne pas sa démonstration. C'est Euler qui la publiera, plus d'un siècle plus tard. On l'appelle depuis le « théorème de Noël ».",
fig:()=>svg(300,100,`<rect x="40" y="40" width="20" height="20" class="f-fill2" stroke="currentColor"/><rect x="70" y="30" width="30" height="30" class="f-fill2" stroke="currentColor"/>${T(115,52,"=",'style="font-size:18px"')}${Array.from({length:13},(_,i)=>`<rect x="${135+i*11}" y="45" width="9" height="9" class="f-soft" stroke="currentColor" stroke-width="0.5"/>`).join("")}${T(50,80,"4",'style="font-size:11px"')}${T(85,80,"9",'style="font-size:11px"')}${T(200,80,"13",'style="font-size:11px"')}`,"4 + 9 = 13"),
ex:()=>{const[p,a,b]=pk([[29,2,5],[37,1,6],[41,4,5],[53,2,7],[61,5,6],[73,3,8],[89,5,8],[97,4,9]]);
return{q:`Le nombre premier ${p} est la somme de deux carrés de nombres entiers : \\(${p} = a^2 + b^2\\) avec \\(a < b\\). Que vaut b ?`,value:b,
sol:`On essaie les carrés inférieurs à ${p} : \\(${p} = ${a*a} + ${b*b} = ${a}^2 + ${b}^2\\), donc b = ${b}.`};}},
{t:"Anecdote",titre:"Phileas Fogg gagne un jour",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Dans le roman de Jules Verne, Phileas Fogg parie qu'il fera le tour du monde en 80 jours. De retour à Londres, il croit avoir perdu de quelques minutes et se désespère… avant de découvrir qu'on est un jour plus tôt qu'il ne le pensait ! En voyageant vers l'est, il a vu le Soleil se lever un peu plus tôt chaque jour : 4 minutes de gagnées par degré de longitude, soit 24 heures sur le tour complet de 360°. Il gagne son pari.",
fig:()=>svg(300,110,`<circle cx="150" cy="55" r="42" class="f-soft" stroke="currentColor"/><ellipse cx="150" cy="55" rx="42" ry="12" fill="none" class="f-line"/><path d="M110 70 A42 20 0 0 0 190 70" fill="none" class="f-accent" style="stroke-width:2.5"/><polygon points="190,70 180,64 182,75" class="f-accent"/>`,"un tour du monde vers l'est"),
ex:()=>{const d=pk([15,30,45,60,90,120]),v=4*d;
return{q:`En voyageant vers l'est, on avance sa montre de 4 minutes par degré de longitude. De combien de minutes faut-il l'avancer après ${d}° ?`,value:v,
sol:`\\(4 \\cdot ${d} = ${v}\\) min${v>=60?`, soit ${v/ 60} h`:""}. Pour les 360° : \\(4 \\cdot 360 = 1\\text{'}440\\) min, soit 24 h.`};}},
{t:"Événement",titre:"1848 : lord Kelvin trouve le zéro absolu",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"Peut-on avoir infiniment froid ? Non : en 1848, le physicien écossais William Thomson, futur lord Kelvin, montre qu'il existe une température la plus basse possible, où les atomes ne s'agitent presque plus. Ce « zéro absolu » vaut −273,15 °C. Il propose une échelle qui part de là : 0 K pour le zéro absolu, et des degrés de même taille que les degrés Celsius. L'eau gèle donc à 273,15 K. Dans l'espace, loin des étoiles, il fait environ 3 K.",
fig:()=>svg(300,110,`<rect x="140" y="8" width="20" height="80" rx="10" class="f-soft" stroke="currentColor"/><circle cx="150" cy="94" r="13" class="f-accent"/><rect x="146" y="70" width="8" height="20" class="f-accent"/>${[["0 K",85],["273 K",45],["373 K",15]].map(([l,y])=>`<line x1="160" y1="${y}" x2="172" y2="${y}" class="f-line"/>${T(198,y+4,l,'style="font-size:11px"')}`).join("")}${[["−273 °C",85],["0 °C",45],["100 °C",15]].map(([l,y])=>`<line x1="128" y1="${y}" x2="140" y2="${y}" class="f-line"/>${T(98,y+4,l,'style="font-size:11px"')}`).join("")}`,"un thermomètre gradué en °C et en K"),
ex:()=>{const t=pk([-18,-5,5,20,37]),v=r2(t+273.15,2);
return{q:`Convertis ${t<0?"−"+-t:t} °C en kelvins (K = °C + 273,15).`,value:v,
sol:`\\(${t} + 273{,}15 = ${dec(v,2)}\\) K.${t===37?" C'est la température du corps humain.":""}`};}},
{t:"Anecdote",titre:"Le cube Soma, inventé pendant un cours de physique",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"On raconte qu'en 1933, le poète et inventeur danois Piet Hein, qui écoute une conférence sur la physique des atomes, imagine un casse-tête : sept pièces, toutes formées de petits cubes collés, qui s'assemblent en un grand cube de 3 × 3 × 3. Il existe 240 façons différentes de le reconstituer. Le jeu devient célèbre dans les années 1960. Un grand cube d'arête 3 contient 3 × 3 × 3 = 27 petits cubes : les sept pièces en totalisent exactement 27.",
fig:()=>svg(300,110,`${[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]].map(([i,j])=>`<rect x="${110+i*26}" y="${30+j*26}" width="26" height="26" class="${(i+j)%3===0?"f-fill2":(i+j)%3===1?"f-soft":"f-accent"}" stroke="currentColor" style="opacity:.85"/>`).join("")}<polygon points="110,30 126,16 204,16 188,30" class="f-soft" stroke="currentColor"/><polygon points="188,30 204,16 204,94 188,108" class="f-soft" stroke="currentColor"/>`,"un cube de 3 × 3 × 3"),
ex:()=>{const a=ri(4,9),b=a>=5?pk([1,2]):1,v=a**3-(a-2*b)**3;
return{q:`On construit un cube d'arête ${a} avec des petits cubes d'arête 1. On n'utilise que les petits cubes ${b===1?"de la couche extérieure":"des deux couches extérieures"} (l'intérieur est vide). Combien de petits cubes faut-il ?`,value:v,
sol:`Cube plein : \\(${a}^3 = ${a**3}\\). Intérieur vide : \\(${a-2*b}^3 = ${(a-2*b)**3}\\). Il faut \\(${a**3} - ${(a-2*b)**3} = ${v}\\) petits cubes.`};}},




{t:"Anecdote",titre:"Les quinze écolières de Kirkman",lien:"Dénombrement",ids:["arith"],
txt:"En 1850, le pasteur anglais Thomas Kirkman publie une énigme dans un almanach : quinze écolières se promènent chaque jour de la semaine en cinq rangs de trois. Comment les placer pour que deux filles ne se retrouvent jamais deux fois dans le même rang ? Le compte tombe juste : 15 filles forment 105 paires, et 7 jours de 5 rangs de 3 utilisent exactement 7 × 5 × 3 = 105 paires. Le problème a des solutions, et il a donné naissance à toute une branche des mathématiques, utilisée aujourd'hui pour organiser des tournois et des expériences.",
fig:()=>svg(300,110,`${Array.from({length:5},(_,r)=>Array.from({length:3},(_,c)=>`<circle cx="${70+c*22}" cy="${14+r*20}" r="8" class="${r%2?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="0.8"/>`).join("")+`<line x1="70" y1="${14+r*20}" x2="114" y2="${14+r*20}" class="f-line" style="opacity:.4"/>`).join("")}${T(200,60,"5 rangs de 3",'style="font-size:13px"')}`,"quinze écolières en cinq rangs de trois"),
ex:()=>{const n=pk([5,6,8,10,12,15,20]),v=(n*(n-1))/ 2;
return{q:`Dans un groupe de ${n} personnes, combien de paires différentes peut-on former ?`,value:v,
sol:`Chacune peut faire équipe avec ${n-1} autres, et chaque paire est comptée deux fois : \\(\\frac{${n} \\cdot ${n-1}}{2} = ${v}\\).`};}},
{t:"Événement",titre:"1961 : l'équation de Drake",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"En 1961, l'astronome américain Frank Drake prépare une réunion sur la recherche de signaux extraterrestres. Pour organiser la discussion, il écrit une formule : le nombre de civilisations capables de communiquer dans notre galaxie est le produit de plusieurs facteurs, comme le nombre d'étoiles qui naissent chaque année, la part de celles qui ont des planètes, la part des planètes où la vie apparaît… Personne ne connaît la plupart de ces nombres : la formule sert surtout à savoir quoi chercher.",
fig:()=>svg(300,100,`${Array.from({length:40},(_,i)=>{const h=(k)=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x);};return`<circle cx="${(12+h(1)*276).toFixed(0)}" cy="${(8+h(2)*84).toFixed(0)}" r="${i%7?1.5:3}" class="${i%7?"f-txt":"f-accent"}"/>`;}).join("")}`,"un ciel étoilé"),
ex:()=>{const a=pk([2,4,5,10]),b=pk([0.5,0.2,0.4]),c=pk([0.5,0.1,0.3]),n=pk([100,200,500,1000]),v=r2(a*b*c*n,2);
return{q:`Calcule le produit \\(${a} \\cdot ${dec(b,1)} \\cdot ${dec(c,1)} \\cdot ${tm(n)}\\).`,value:v,
sol:`\\(${a} \\cdot ${dec(b,1)} = ${dec(a*b,1)}\\), puis \\(${dec(a*b,1)} \\cdot ${dec(c,1)} = ${dec(a*b*c,2)}\\), puis \\(${dec(a*b*c,2)} \\cdot ${tm(n)} = ${dec(v,2)}\\).`};}},
{t:"Événement",titre:"1834 : des bâtons de comptage brûlent le Parlement",lien:"Calcul",ids:["arith"],
txt:"Pendant six siècles, le Trésor anglais a noté les impôts payés avec des « bâtons de taille » : des baguettes de noisetier où l'on gravait des encoches de tailles différentes selon le montant, avant de les fendre en deux, une moitié pour chaque partie. En 1834, on décide de se débarrasser de ces vieux bâtons en les brûlant dans les poêles du palais de Westminster. Le feu devient incontrôlable et détruit presque tout le Parlement. Le palais actuel, avec Big Ben, a été reconstruit ensuite.",
fig:()=>svg(300,80,`<rect x="30" y="30" width="240" height="20" rx="4" class="f-fill2" stroke="currentColor"/>${[50,62,74,86,98,130,142,175,210,222].map((x,i)=>`<line x1="${x}" y1="30" x2="${x}" y2="${i<5?42:i<7?46:38}" class="f-line" style="stroke-width:${i<5?2.5:1.5}"/>`).join("")}`,"un bâton de comptage avec des encoches"),
ex:()=>{const g=ri(3,12),r=ri(1,4),v=5*g+r;
return{q:`On compte des moutons en traçant des groupes de 5 traits (4 traits barrés par un cinquième). On a ${g} groupes complets et ${r} trait${r>1?"s":""} de plus. Combien de moutons ?`,value:v,
sol:`\\(5 \\cdot ${g} + ${r} = ${v}\\) moutons.`};}},
{t:"Portrait",titre:"Avogadro et l'incroyable nombre d'atomes",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En 1811, le physicien italien Amedeo Avogadro propose une idée audacieuse : deux gaz de même volume, à la même température et à la même pression, contiennent le même nombre de molécules. Un siècle plus tard, le Français Jean Perrin mesure ce nombre par plusieurs méthodes différentes et le baptise « nombre d'Avogadro » : environ \\(6{,}02 \\cdot 10^{23}\\). C'est le nombre d'atomes dans 12 g de carbone. Les résultats concordants de Perrin achèvent de convaincre les derniers sceptiques que les atomes existent ; il reçoit le prix Nobel en 1926.",
fig:()=>svg(300,100,`${Array.from({length:60},(_,i)=>`<circle cx="${(20+(i%15)*18+(Math.floor(i/ 15)%2)*9).toFixed(0)}" cy="${(20+Math.floor(i/ 15)*20).toFixed(0)}" r="7" class="${i%9?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="0.5"/>`).join("")}`,"des atomes serrés les uns contre les autres"),
ex:()=>{const k=pk([2,3,5,0.5]),v=r2(6.02*k,2),[m,e]=v>=10?[r2(v/ 10,3),24]:[v,23];
return{q:`Une mole contient environ \\(6{,}02 \\cdot 10^{23}\\) atomes. Combien d'atomes dans ${dec(k,1)} moles ? Écris le résultat sous la forme \\(a \\cdot 10^n\\) et donne a.`,value:m,
sol:`\\(${dec(k,1)} \\cdot 6{,}02 \\cdot 10^{23} = ${dec(v,2)} \\cdot 10^{23}${e===24?` = ${dec(m,3)} \\cdot 10^{24}`:""}\\), donc a = ${dec(m,3)}.`};}},
{t:"Portrait",titre:"Fahrenheit et ses drôles de repères",lien:"Fonctions affines",ids:["affine"],need:["affine"],
txt:"En 1724, le fabricant d'instruments Daniel Gabriel Fahrenheit, né à Dantzig et installé aux Pays-Bas, décrit son échelle de température. Son zéro correspond à un mélange glacé d'eau, de glace et de sel, le plus froid qu'il sache produire. Sur son échelle, l'eau gèle à 32 °F et bout à 212 °F. Les États-Unis l'utilisent encore aujourd'hui. Pour passer des degrés Celsius aux degrés Fahrenheit, on utilise une fonction affine : F = 1,8 · C + 32.",
fig:()=>svg(300,110,`<line x1="40" y1="95" x2="280" y2="95" class="f-line"/><line x1="40" y1="95" x2="40" y2="8" class="f-line"/><line x1="40" y1="75" x2="270" y2="15" class="f-accent" style="stroke-width:2"/><circle cx="40" cy="75" r="4" class="f-fill2"/>${T(26,79,"32",'style="font-size:11px"')}${T(160,105,"°C",'style="font-size:11px"')}${T(22,20,"°F",'style="font-size:11px"')}`,"une droite qui ne passe pas par l'origine"),
ex:()=>{const c=pk([-10,5,15,25,30,37,40]),v=r2(1.8*c+32,1);
return{q:`Convertis ${c<0?"−"+-c:c} °C en degrés Fahrenheit, avec F = 1,8 · C + 32.`,value:v,
sol:`\\(F = 1{,}8 \\cdot ${c<0?`(${c})`:c} + 32 = ${dec(1.8*c,1)} + 32 = ${dec(v,1)}\\) °F.`};}},




{t:"Événement",titre:"1838 : Bessel mesure la distance d'une étoile",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"Pendant des siècles, les astronomes ont cherché à mesurer la distance des étoiles. En 1838, l'Allemand Friedrich Bessel y parvient pour la première fois : il observe que l'étoile 61 du Cygne se déplace très légèrement dans le ciel au cours de l'année, parce que la Terre tourne autour du Soleil. Ce minuscule déplacement, la parallaxe, lui permet de calculer sa distance : environ 10 années-lumière, soit près de 100 mille milliards de kilomètres. L'Univers devenait soudain immense.",
fig:()=>svg(300,110,`<circle cx="150" cy="85" r="7" class="f-accent"/><ellipse cx="150" cy="85" rx="55" ry="14" fill="none" class="f-line"/><circle cx="95" cy="85" r="4" class="f-fill2"/><circle cx="205" cy="85" r="4" class="f-fill2"/><line x1="95" y1="85" x2="150" y2="12" class="f-line" stroke-dasharray="4 3"/><line x1="205" y1="85" x2="150" y2="12" class="f-line" stroke-dasharray="4 3"/>${T(150,10,"★",'style="font-size:14px"')}`,"la Terre vue de deux côtés de son orbite et une étoile"),
ex:()=>{const n=pk([4,8,10,25,50]),v=r2(9.46*n,2),[m,e]=v>=100?[r2(v/ 100,4),14]:v>=10?[r2(v/ 10,3),13]:[v,12];
return{q:`Une année-lumière vaut environ \\(9{,}46 \\cdot 10^{12}\\) km. Une étoile est à ${n} années-lumière. Écris sa distance en km sous la forme \\(a \\cdot 10^n\\) : que vaut l'exposant n ?`,value:e,
sol:`\\(${n} \\cdot 9{,}46 \\cdot 10^{12} = ${dec(v,2)} \\cdot 10^{12} = ${dec(m,4)} \\cdot 10^{${e}}\\) km, donc n = ${e}.`};}},
{t:"Portrait",titre:"Léonard de Vinci et les proportions du corps",lien:"Fractions",ids:["fracmul"],need:["fracmul"],
txt:"Vers 1490, Léonard de Vinci dessine un homme debout, bras et jambes écartés, dans un cercle et dans un carré : l'« Homme de Vitruve ». Il s'inspire de l'architecte romain Vitruve, qui affirmait que le corps humain suit des proportions simples : la tête mesure environ un huitième de la taille, le pied un sixième, et l'envergure des bras égale la hauteur. Ce n'est vrai qu'en moyenne, chacun est différent, mais ces fractions ont guidé peintres et sculpteurs pendant des siècles.",
fig:()=>svg(300,120,`<rect x="100" y="12" width="100" height="100" fill="none" class="f-line"/><circle cx="150" cy="58" r="56" fill="none" class="f-accent"/><circle cx="150" cy="24" r="9" class="f-fill2"/><line x1="150" y1="33" x2="150" y2="75" class="f-line" style="stroke-width:3"/><line x1="100" y1="45" x2="200" y2="45" class="f-line" style="stroke-width:3"/><line x1="150" y1="75" x2="130" y2="112" class="f-line" style="stroke-width:3"/><line x1="150" y1="75" x2="170" y2="112" class="f-line" style="stroke-width:3"/>`,"un personnage dans un cercle et un carré"),
ex:()=>{const h=pk([144,160,168,176,180,192]),[f,lab]=pk([[8,"la tête"],[6,"le pied"],[4,"la coudée (du coude au bout des doigts)"]]),v=r2(h/ f,1);
return{q:`Selon Vitruve, ${lab} mesure \\(\\frac{1}{${f}}\\) de la taille. Combien mesure-t-${lab.startsWith("la")?"elle":"il"} pour une personne de ${h} cm ?`,value:v,
sol:`\\(\\frac{1}{${f}} \\cdot ${h} = ${h} \\div ${f} = ${dec(v,1)}\\) cm.`};}},
{t:"Anecdote",titre:"Tout construire au compas seul",lien:"Cercle",ids:["disque"],need:["disque"],
txt:"En 1797, l'Italien Lorenzo Mascheroni dédie à Napoléon un livre étonnant : toutes les constructions faites à la règle et au compas peuvent se faire… au compas seul ! Il ignorait qu'un Danois, Georg Mohr, l'avait déjà montré en 1672 dans un livre oublié, redécouvert en 1928. Un exemple : en reportant six fois le rayon sur un cercle, on retombe exactement au point de départ, et l'on obtient les sommets d'un hexagone régulier, sans jamais tracer une seule droite.",
fig:()=>svg(300,120,`<circle cx="150" cy="60" r="45" fill="none" class="f-line"/>${Array.from({length:6},(_,i)=>{const a=(Math.PI*i)/ 3,x=150+45*Math.cos(a),y=60+45*Math.sin(a);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="45" fill="none" class="f-accent" style="opacity:.25"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="f-fill2"/>`;}).join("")}`,"six points reportés au compas sur un cercle"),
ex:()=>{const r=pk([3,4,5,6,7.5,10]),v=r2((6*r)/(2*Math.PI*r)*100,1);
return{q:`Dans un cercle de rayon ${dec(r,1)} cm, on construit l'hexagone régulier dont les côtés mesurent le rayon. Le périmètre de l'hexagone représente quel pourcentage du périmètre du cercle ? (au dixième)`,value:v,
sol:`Hexagone : \\(6 \\cdot ${dec(r,1)} = ${dec(6*r,1)}\\) cm. Cercle : \\(2\\pi \\cdot ${dec(r,1)} \\approx ${dec(2*Math.PI*r,2)}\\) cm. Rapport : \\(\\frac{${dec(6*r,1)}}{${dec(2*Math.PI*r,2)}} \\approx ${dec(v,1)}\\,\\%\\), quel que soit le rayon (\\(\\frac{3}{\\pi}\\)).`};}},
{t:"Événement",titre:"1800 : Gauss calcule la date de Pâques",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"La date de Pâques change chaque année : c'est le dimanche qui suit la première pleine lune du printemps. Pendant des siècles, la calculer était un casse-tête confié à des spécialistes, le « comput ». En 1800, Gauss publie une méthode qui n'utilise que des restes de divisions : le reste de l'année divisée par 19, par 4, par 7… Le reste par 19 donne le « nombre d'or », car les phases de la Lune reviennent aux mêmes dates tous les 19 ans.",
fig:()=>svg(300,90,`${Array.from({length:19},(_,i)=>`<circle cx="${18+i*14.5}" cy="45" r="6" class="${i===6?"f-accent":"f-soft"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<path d="M18 62 Q150 90 279 62" fill="none" class="f-line" stroke-dasharray="4 3"/>`,"un cycle de 19 ans"),
ex:()=>{let y;do{y=ri(2027,2060);}while(y%19===0);const v=(y%19)+1;
return{q:`Le « nombre d'or » d'une année est le reste de la division de l'année par 19, plus 1. Quel est le nombre d'or de ${y} ?`,value:v,
sol:`\\(${y} = 19 \\cdot ${Math.floor(y/ 19)} + ${y%19}\\), donc le nombre d'or vaut \\(${y%19} + 1 = ${v}\\).`};}},




{t:"Anecdote",titre:"La loi de Zipf : le mot n° 2 sert deux fois moins",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Dans les années 1930, le linguiste américain George Kingsley Zipf compte les mots de grands livres. Il range les mots du plus fréquent au moins fréquent et remarque une régularité étonnante : le 2e mot apparaît environ deux fois moins que le 1er, le 3e trois fois moins, le 10e dix fois moins. La même loi apparaît dans la taille des villes d'un pays, les visites des sites web ou les ventes de livres. Personne ne sait vraiment pourquoi elle marche si souvent.",
fig:()=>svg(300,110,`${Array.from({length:10},(_,i)=>`<rect x="${30+i*25}" y="${100-90/(i+1)}" width="18" height="${(90/(i+1)).toFixed(1)}" class="${i?"f-soft":"f-fill2"}" stroke="currentColor" stroke-width="0.6"/>`).join("")}<line x1="24" y1="100" x2="285" y2="100" class="f-line"/>`,"des barres de hauteurs 1, 1/2, 1/3, 1/4…"),
ex:()=>{const r=pk([2,3,4,5,6,8,10]),N=pk([1200,2400,3600,6000]);
return{q:`Selon la loi de Zipf, le mot classé n° r apparaît environ r fois moins souvent que le n° 1. Dans un livre, le mot le plus fréquent apparaît ${mil(N)} fois. Combien de fois environ apparaît le mot n° ${r} ?`,value:N/ r,
sol:`\\(${tm(N)} \\div ${r} = ${tm(N/ r)}\\) fois.`};}},
{t:"Événement",titre:"1982 : l'horaire cadencé des CFF",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],sys:"CH",
txt:"Le 23 mai 1982, les Chemins de fer fédéraux suisses introduisent l'horaire cadencé : sur les grandes lignes, un train part chaque heure à la même minute. Plus besoin de consulter un horaire compliqué : « le train pour Berne part toujours à la minute 12 ». Dans les gares importantes, les trains arrivent juste avant l'heure pleine ou la demi-heure et repartent juste après, pour que les correspondances marchent. Cette idée suisse a ensuite été copiée dans plusieurs pays d'Europe.",
fig:()=>svg(300,110,`<circle cx="150" cy="55" r="45" class="f-soft" stroke="currentColor" stroke-width="2"/>${Array.from({length:12},(_,i)=>{const a=(Math.PI*i)/ 6;return`<line x1="${(150+38*Math.sin(a)).toFixed(1)}" y1="${(55-38*Math.cos(a)).toFixed(1)}" x2="${(150+44*Math.sin(a)).toFixed(1)}" y2="${(55-44*Math.cos(a)).toFixed(1)}" class="f-line" style="stroke-width:3"/>`;}).join("")}<line x1="150" y1="55" x2="150" y2="22" class="f-line" style="stroke-width:3"/><line x1="150" y1="55" x2="${(150+40*Math.sin((Math.PI*12)/ 30)).toFixed(1)}" y2="${(55-40*Math.cos((Math.PI*12)/ 30)).toFixed(1)}" class="f-accent" style="stroke-width:2"/>`,"une horloge de gare"),
ex:()=>{let p,m,t,v;do{p=pk([15,20,30]);m=ri(2,p-1);t=ri(m+1,55);v=m+Math.ceil((t-m)/ p)*p;}while(v>=60||v===t);const h=ri(7,9);
return{q:`Un train part toutes les ${p} minutes, la première fois à ${h} h ${String(m).padStart(2,"0")}. J'arrive en gare à ${h} h ${t}. À quelle minute part le prochain train ? (donne seulement les minutes)`,value:v,
sol:`Les départs ont lieu aux minutes ${Array.from({length:Math.floor((59-m)/ p)+1},(_,i)=>m+i*p).join(", ")}. Après ${t}, le suivant est à ${h} h ${v}.`};}},
{t:"Événement",titre:"1807 : le cadastre de Napoléon",lien:"Échelles",ids:["echelle"],need:["echelle"],sys:"FR",
txt:"Pour que l'impôt sur les terres soit juste, il faut savoir qui possède quoi. Par la loi du 15 septembre 1807, Napoléon lance le cadastre : chaque commune de France sera arpentée parcelle par parcelle et dessinée sur des plans très précis, souvent à l'échelle 1 : 2'500. Le travail prendra plus de quarante ans. Ces plans magnifiques, coloriés à la main, se consultent encore aux archives : on y retrouve la forme des champs de nos arrière-arrière-grands-parents.",
fig:()=>svg(300,110,`<polygon points="30,20 130,12 150,60 60,80" class="f-fill2" stroke="currentColor"/><polygon points="130,12 230,25 215,70 150,60" class="f-soft" stroke="currentColor"/><polygon points="60,80 150,60 160,100 40,100" class="f-soft" stroke="currentColor"/><polygon points="150,60 215,70 270,100 160,100" class="f-fill2" stroke="currentColor" style="opacity:.6"/>`,"un plan de parcelles"),
ex:()=>{const e=pk([1250,2500,5000]),c=pk([2,3,4,6,8]),v=(c*e)/ 100;
return{q:`Sur un plan cadastral à l'échelle 1 : ${mil(e)}, un champ mesure ${c} cm de long. Quelle est sa longueur réelle, en mètres ?`,value:v,
sol:`\\(${c} \\cdot ${tm(e)} = ${tm(c*e)}\\) cm, soit ${dec(v,1)} m.`};}},
{t:"Portrait",titre:"Radhanath Sikdar calcule la hauteur de l'Everest",lien:"Trigonométrie",ids:["trigo"],need:["trigo"],
txt:"Au XIXe siècle, les Britanniques mesurent l'Inde entière par triangulation, le « Grand Relevé trigonométrique ». Impossible de grimper sur les sommets de l'Himalaya : on vise leurs pointes depuis des stations éloignées de plus de 150 km, et l'on calcule. En 1852, le mathématicien indien Radhanath Sikdar, chef des calculateurs, conclut que le « pic XV » est le plus haut du monde. On annonce en 1856 une hauteur de 29'002 pieds, environ 8'840 m, très proche de la valeur actuelle de 8'849 m.",
fig:()=>svg(300,110,`<polygon points="170,100 230,20 290,100" class="f-soft" stroke="currentColor"/><line x1="20" y1="100" x2="290" y2="100" class="f-line"/><line x1="20" y1="100" x2="230" y2="20" class="f-accent" stroke-dasharray="5 4"/><line x1="230" y1="20" x2="230" y2="100" class="f-line" stroke-dasharray="3 3"/><path d="M60 100 A40 40 0 0 0 57 86" fill="none" class="f-line"/>${T(72,93,"α",'style="font-size:12px"')}<circle cx="20" cy="100" r="4" class="f-fill2"/>`,"une visée vers un sommet lointain"),
ex:()=>{const d=pk([2,3,4,5]),a=pk([10,15,20,25,30]),v=Math.round(d*1000*Math.tan((a*Math.PI)/ 180));
return{q:`D'un point situé à ${d} km (à l'horizontale) du pied d'une montagne, on voit son sommet sous un angle de ${a}° au-dessus de l'horizon. De combien de mètres le sommet dépasse-t-il le point d'observation ? (au mètre)`,value:v,
sol:`\\(\\tan(${a}^\\circ) = \\frac{h}{${tm(d*1000)}}\\), donc \\(h = ${tm(d*1000)} \\cdot \\tan(${a}^\\circ) \\approx ${tm(v)}\\) m.`};}},
{t:"Événement",titre:"1908 : pourquoi le marathon mesure 42,195 km",lien:"Vitesse",ids:["vitesse"],need:["vitesse"],
txt:"Aux premiers Jeux olympiques modernes, en 1896, le marathon mesurait environ 40 km, en souvenir du messager qui aurait couru de Marathon à Athènes. Aux Jeux de Londres, en 1908, on fait partir la course du château de Windsor et arriver devant la loge royale du stade : 26 milles et 385 yards, soit 42,195 km. Cette distance un peu bizarre devient la référence officielle en 1921. Les meilleurs coureurs la bouclent aujourd'hui en un peu plus de 2 heures.",
fig:()=>svg(300,100,`<path d="M20 80 C60 20 100 90 150 50 S240 20 280 60" fill="none" class="f-accent" style="stroke-width:3" stroke-dasharray="8 4"/><circle cx="20" cy="80" r="6" class="f-fill2"/><rect x="272" y="52" width="16" height="16" class="f-txt"/>`,"un parcours sinueux du départ à l'arrivée"),
ex:()=>{const[h,m]=pk([[2,30],[3,0],[3,30],[4,0],[4,30]]),t=h+m/ 60,v=r2(42.195/ t,2);
return{q:`Un coureur termine un marathon (42,195 km) en ${h} h ${m?m:"00"}. Quelle est sa vitesse moyenne, en km/h ? (au centième)`,value:v,
sol:`${h} h ${m?m+" min":""} = ${dec(t,1)} h. \\(42{,}195 \\div ${dec(t,1)} \\approx ${dec(v,2)}\\) km/h.`};}},




{t:"Événement",titre:"1964 : les numéros postaux suisses",lien:"Dénombrement",ids:["arith"],sys:"CH",
txt:"Le 26 juin 1964, la Poste suisse introduit les numéros postaux à quatre chiffres. Le premier chiffre indique une grande région : 1 pour l'ouest de la Suisse romande, autour de Lausanne et de Genève, 8 pour la région de Zurich, 6 pour la Suisse centrale et le Tessin… Les suivants affinent jusqu'à la localité. Avec quatre chiffres, de 1000 à 9999, on dispose de 9'000 numéros possibles, bien assez pour toutes les communes du pays.",
fig:()=>svg(300,90,`<rect x="40" y="20" width="220" height="56" rx="6" class="f-soft" stroke="currentColor"/>${["1","2","0","4"].map((c,i)=>`<rect x="${62+i*46}" y="30" width="36" height="36" rx="4" class="${i?"f-fill2":"f-accent"}" ${i?"":'style="opacity:.7"'} stroke="currentColor"/>${T(80+i*46,55,c,'style="font-size:18px"')}`).join("")}`,"un numéro postal à quatre chiffres"),
ex:()=>{const d=pk([1,2,3,6,8]),v=1000;
return{q:`Combien de numéros postaux à quatre chiffres commencent par ${d} (de ${d}000 à ${d}999) ?`,value:v,
sol:`De ${d}000 à ${d}999 : \\(${d}999 - ${d}000 + 1 = 1\\text{'}000\\) numéros (10 choix pour chacun des trois derniers chiffres : \\(10^3\\)).`};}},
{t:"Événement",titre:"1972 : la HP-35, la règle à calcul dans la poche",lien:"Racines carrées",ids:["rac"],need:["rac"],
txt:"En 1972, l'entreprise américaine Hewlett-Packard lance la HP-35, la première calculatrice scientifique de poche : elle calcule les racines carrées, les logarithmes, les sinus et les cosinus en une fraction de seconde. Son nom vient de ses 35 touches. Elle coûte une petite fortune, l'équivalent de plusieurs milliers de francs d'aujourd'hui, mais en quelques années, les règles à calcul disparaissent des bureaux des ingénieurs. Avant elle, une racine carrée demandait une table ou une longue méthode à la main.",
fig:()=>svg(300,120,`<rect x="110" y="6" width="80" height="108" rx="8" class="f-soft" stroke="currentColor"/><rect x="118" y="14" width="64" height="18" rx="2" class="f-txt" style="opacity:.8"/>${Array.from({length:20},(_,i)=>`<rect x="${120+(i%4)*15}" y="${40+Math.floor(i/ 4)*14}" width="11" height="9" rx="2" class="${i%4===3?"f-accent":"f-fill2"}"/>`).join("")}`,"une calculatrice de poche"),
ex:()=>{const n=pk([2,3,5,7,10,11,13]),v=r2(Math.sqrt(n),3);
return{q:`Sans calculatrice, on peut encadrer \\(\\sqrt{${n}}\\) entre deux entiers. Avec la calculatrice, quelle est sa valeur, au millième ?`,value:v,
sol:`\\(${Math.floor(Math.sqrt(n))}^2 = ${Math.floor(Math.sqrt(n))**2} \\lt ${n} \\lt ${Math.ceil(Math.sqrt(n))**2} = ${Math.ceil(Math.sqrt(n))}^2\\), donc \\(\\sqrt{${n}}\\) est entre ${Math.floor(Math.sqrt(n))} et ${Math.ceil(Math.sqrt(n))} : \\(\\sqrt{${n}} \\approx ${dec(v,3)}\\).`};}},
{t:"Événement",titre:"1983 : l'avion qui a manqué de carburant à cause des unités",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Le 23 juillet 1983, un Boeing 767 d'Air Canada tombe en panne sèche à 12'000 m d'altitude. Le Canada venait de passer au système métrique : pour calculer le carburant, l'équipage a utilisé le facteur des livres (1,77 livre par litre) au lieu de celui des kilogrammes (0,8 kg par litre). L'avion n'avait donc qu'un peu moins de la moitié du carburant nécessaire. Le commandant, aussi pilote de planeur, réussit à atterrir sur une ancienne base aérienne, à Gimli. On surnomme depuis l'avion le « planeur de Gimli ».",
fig:()=>svg(300,100,`<path d="M40 30 L200 30 L230 40 L200 50 L40 50 Z" class="f-soft" stroke="currentColor"/><path d="M110 40 L150 40 L120 80 L100 80 Z" class="f-fill2" stroke="currentColor"/><path d="M40 30 L30 10 L55 30 Z" class="f-fill2" stroke="currentColor"/><path d="M230 60 Q260 80 290 92" fill="none" class="f-line" stroke-dasharray="4 4"/>`,"un avion qui plane"),
ex:()=>{const L=pk([4000,5000,8000,10000]),[f,u]=pk([[0.8,"kg"],[1.77,"livres"]]),v=r2(L*f,0);
return{q:`Un litre de carburant pèse 0,8 kg, ou 1,77 livre. Combien pèsent ${mil(L)} litres, en ${u} ?`,value:v,
sol:`\\(${tm(L)} \\cdot ${dec(f,2)} = ${tm(v)}\\) ${u}. Confondre les deux, c'est se tromper d'un facteur ${dec(1.77/ 0.8,2)} environ !`};}},
{t:"Événement",titre:"1999 : une sonde perdue entre deux unités",lien:"Nombres décimaux",ids:["decmul"],need:["decmul"],
txt:"Le 23 septembre 1999, la sonde Mars Climate Orbiter de la NASA arrive près de Mars… et disparaît. L'enquête révèle une erreur incroyable : un logiciel fourni par un fabricant donnait les poussées des moteurs en unités anglaises (livres-force), alors que le logiciel de la NASA les attendait en newtons, l'unité du système international. Une livre-force vaut environ 4,45 newtons. La sonde est passée bien trop près de Mars et s'est perdue dans son atmosphère. Depuis, on vérifie les unités avec un soin maniaque.",
fig:()=>svg(300,110,`<circle cx="230" cy="60" r="40" class="f-accent" style="opacity:.55"/><path d="M20 20 Q150 30 200 55" fill="none" class="f-line" stroke-dasharray="5 4"/><path d="M20 20 Q150 15 210 25" fill="none" class="f-fill2" style="stroke:currentColor;opacity:.4" stroke-dasharray="2 4"/><rect x="194" y="48" width="12" height="8" class="f-txt"/>`,"une sonde qui passe trop près de Mars"),
ex:()=>{const n=pk([2,5,8,12,20,25]),v=r2(n*4.45,2);
return{q:`Une livre-force vaut environ 4,45 newtons. Combien de newtons représentent ${n} livres-force ?`,value:v,
sol:`\\(${n} \\cdot 4{,}45 = ${dec(v,2)}\\) N.`};}},
{t:"Anecdote",titre:"La distance du taxi",lien:"Repère",ids:["repere"],need:["repere"],
txt:"Dans une ville aux rues bien quadrillées, comme Manhattan, un taxi ne peut pas aller en ligne droite : il roule le long des rues, horizontalement et verticalement. La distance qu'il parcourt est la somme des écarts en x et en y. Le mathématicien allemand Hermann Minkowski avait déjà étudié de telles distances ; en 1952, Karl Menger les baptise « géométrie du taxi ». Dans ce monde-là, un « cercle » (tous les points à même distance d'un centre) a la forme… d'un carré posé sur sa pointe !",
fig:()=>svg(300,120,`${Array.from({length:9},(_,i)=>`<line x1="${60+i*22}" y1="10" x2="${60+i*22}" y2="110" class="f-line" style="opacity:.3"/>`).join("")}${Array.from({length:5},(_,i)=>`<line x1="60" y1="${10+i*25}" x2="236" y2="${10+i*25}" class="f-line" style="opacity:.3"/>`).join("")}<polyline points="82,110 82,60 170,60 170,35 214,35 214,10" fill="none" class="f-accent" style="stroke-width:3"/><line x1="82" y1="110" x2="214" y2="10" class="f-line" stroke-dasharray="4 4"/><circle cx="82" cy="110" r="5" class="f-fill2"/><circle cx="214" cy="10" r="5" class="f-fill2"/>`,"un trajet le long des rues et la ligne droite"),
ex:()=>{let a,b,c,d;do{a=ri(-5,5);b=ri(-5,5);c=ri(-5,5);d=ri(-5,5);}while(a===c||b===d);const v=Math.abs(c-a)+Math.abs(d-b);
return{q:`Dans un quartier quadrillé, un taxi va de A(${a} ; ${b}) à B(${c} ; ${d}) en suivant les rues (déplacements horizontaux et verticaux, 1 unité = 1 pâté de maisons). Combien de pâtés de maisons parcourt-il au minimum ?`,value:v,
sol:`Écart en x : \\(|${c} - (${a})| = ${Math.abs(c-a)}\\) ; écart en y : \\(|${d} - (${b})| = ${Math.abs(d-b)}\\). Total : \\(${Math.abs(c-a)} + ${Math.abs(d-b)} = ${v}\\).`};}},





{t:"Anecdote",titre:"Le tournesol et l'angle d'or",lien:"Angles",ids:["angles"],need:["angles"],
txt:"Regardez le cœur d'un tournesol : ses graines dessinent des spirales, souvent 34 dans un sens et 55 dans l'autre, deux nombres de la suite de Fibonacci. Le secret : chaque nouvelle graine pousse en tournant d'environ 137,5° par rapport à la précédente. Cet « angle d'or » est une fraction du tour complet liée au nombre d'or. Avec un angle juste un peu différent, les graines s'aligneraient en rayons et laisseraient des trous. En 1979, le mathématicien Helmut Vogel l'a montré avec un modèle simple.",
fig:()=>svg(300,130,`${Array.from({length:160},(_,i)=>{const a=(i*137.508*Math.PI)/ 180,r=4.6*Math.sqrt(i);return`<circle cx="${(150+r*Math.cos(a)).toFixed(1)}" cy="${(65+r*Math.sin(a)).toFixed(1)}" r="2.3" class="${i%13===0?"f-accent":"f-fill2"}"/>`;}).join("")}`,"des graines disposées en spirales"),
ex:()=>{const k=pk([3,4,5,6,7]),t=r2(k*137.5,1),v=r2(t%360,1);
return{q:`Chaque nouvelle graine tourne de 137,5° par rapport à la précédente. Après ${k} graines, on a tourné de ${dec(t,1)}°. À quel angle cela correspond-il entre 0° et 360° (on retire des tours complets) ?`,value:v,
sol:`\\(${dec(t,1)} - ${Math.floor(t/ 360)} \\cdot 360 = ${dec(v,1)}^\\circ\\).`};}},
{t:"Événement",titre:"Le bogue de l'an 2000",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"Dans les années 1960 à 1980, la mémoire des ordinateurs coûtait cher : pour l'économiser, les programmeurs notaient les années avec deux chiffres seulement, 85 pour 1985. Mais que se passerait-il en l'an 2000, noté 00 ? Un programme qui calcule un âge par 00 − 85 trouverait −85 ans ! Banques, avions, centrales : partout, des équipes ont vérifié et corrigé des millions de lignes de code avant le 31 décembre 1999. Le passage s'est fait presque sans incident, justement grâce à ce travail.",
fig:()=>svg(300,90,`<rect x="40" y="25" width="90" height="44" rx="6" class="f-soft" stroke="currentColor"/>${T(85,54,"99",'style="font-size:22px"')}<path d="M140 47 L160 47" class="f-line" style="stroke-width:2"/><polygon points="160,42 168,47 160,52" class="f-txt"/><rect x="175" y="25" width="90" height="44" rx="6" class="f-accent" style="opacity:.35" stroke="currentColor"/>${T(220,54,"00",'style="font-size:22px"')}`,"99 qui devient 00"),
ex:()=>{const n=ri(60,95),v=0-n;
return{q:`Un vieux programme calcule un âge par « année actuelle − année de naissance » avec deux chiffres. En l'an 2000 (noté 00), quel âge trouve-t-il pour une personne née en 19${n} ?`,value:v,
sol:`\\(00 - ${n} = ${v}\\) : un âge négatif, absurde ! Avec quatre chiffres : \\(2000 - 19${n} = ${100-n}\\) ans.`};}},
{t:"Événement",titre:"1930 : Pluton trouvée en clignant des yeux",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En 1930, à l'observatoire Lowell, en Arizona, un jeune astronome de 24 ans, Clyde Tombaugh, compare des photos du ciel prises à quelques jours d'intervalle avec un « comparateur à clignotement », qui les fait alterner très vite. Une étoile ne bouge pas ; une planète, si. Le 18 février, il voit un minuscule point sauter : Pluton. Elle orbite à environ 5,9 milliards de km du Soleil. En 2006, les astronomes la reclassent comme « planète naine ».",
fig:()=>svg(300,100,`<rect x="30" y="10" width="110" height="80" class="f-txt" style="opacity:.85"/><rect x="160" y="10" width="110" height="80" class="f-txt" style="opacity:.85"/>${[[50,30],[90,60],[120,25],[70,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/><circle cx="${x+130}" cy="${y}" r="2" fill="#fff"/>`).join("")}<circle cx="100" cy="40" r="2.5" class="f-accent"/><circle cx="236" cy="44" r="2.5" class="f-accent"/>`,"deux photos du ciel, un point qui a bougé"),
ex:()=>{const[d,lab]=pk([[5.9e9,"Pluton"],[1.5e8,"la Terre"],[7.8e8,"Jupiter"],[4.5e9,"Neptune"]]),e=Math.floor(Math.log10(d));
return{q:`${lab[0].toUpperCase()+lab.slice(1)} est à environ ${mil(d)} km du Soleil. Écris cette distance sous la forme \\(a \\cdot 10^n\\) km. Que vaut l'exposant n ?`,value:e,
sol:`\\(${tm(d)} = ${dec(d/ 10**e,1)} \\cdot 10^{${e}}\\) km, donc n = ${e}.`};}},
{t:"Événement",titre:"1976 : partager un secret en public",lien:"Multiples et diviseurs",ids:["multdiv","puiss"],need:["multdiv"],
txt:"Comment deux personnes qui ne se sont jamais rencontrées peuvent-elles se mettre d'accord sur un code secret, alors que tout le monde écoute leur conversation ? En 1976, les Américains Whitfield Diffie et Martin Hellman publient une méthode qui semblait impossible, fondée sur des puissances et des restes de divisions. On a appris en 1997 que des chercheurs du renseignement britannique l'avaient trouvée en secret quelques années plus tôt. Chaque fois que vous voyez un petit cadenas dans votre navigateur, une méthode de ce genre travaille.",
fig:()=>svg(300,100,`<rect x="125" y="45" width="50" height="40" rx="5" class="f-fill2" stroke="currentColor"/><path d="M135 45 L135 30 A15 15 0 0 1 165 30 L165 45" fill="none" class="f-line" style="stroke-width:4"/><circle cx="40" cy="55" r="16" class="f-soft" stroke="currentColor"/><circle cx="260" cy="55" r="16" class="f-soft" stroke="currentColor"/><line x1="58" y1="55" x2="120" y2="62" class="f-accent" stroke-dasharray="4 3"/><line x1="242" y1="55" x2="180" y2="62" class="f-accent" stroke-dasharray="4 3"/>`,"deux personnes et un cadenas"),
ex:()=>{const[g,a,p]=pk([[2,5,11],[3,4,7],[2,6,13],[3,3,10],[5,2,13],[2,7,9]]),P=g**a,v=P%p;
return v===0||v===1?{q:`Calcule le reste de la division de \\(3^4 = 81\\) par 11.`,value:4,sol:`\\(81 = 11 \\cdot 7 + 4\\) : le reste est 4.`}
:{q:`Dans la méthode de Diffie et Hellman, on calcule des restes de puissances. Quel est le reste de la division de \\(${g}^{${a}}\\) par ${p} ?`,value:v,
sol:`\\(${g}^{${a}} = ${P} = ${p} \\cdot ${Math.floor(P/ p)} + ${v}\\) : le reste est ${v}.`};}},
{t:"Événement",titre:"Pourquoi un SMS faisait 160 caractères",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"En 1985, l'ingénieur allemand Friedhelm Hillebrand tape sur sa machine à écrire des phrases et des cartes postales typiques : presque toutes tiennent en 160 caractères. Ce sera la longueur d'un SMS. La place réservée dans le réseau GSM faisait 140 octets, soit 1'120 bits ; en codant chaque caractère sur 7 bits au lieu de 8, on en loge exactement 160. Le premier SMS est envoyé le 3 décembre 1992 : « Merry Christmas ».",
fig:()=>svg(300,120,`<rect x="110" y="6" width="80" height="108" rx="12" class="f-soft" stroke="currentColor"/><rect x="118" y="18" width="64" height="72" rx="3" fill="#fff" stroke="currentColor" stroke-width="0.6"/><rect x="124" y="26" width="46" height="16" rx="6" class="f-fill2"/><rect x="130" y="48" width="46" height="16" rx="6" class="f-accent" style="opacity:.5"/>${T(150,104,"160",'style="font-size:11px"')}`,"un téléphone et des messages"),
ex:()=>{const[B,b]=pk([[70,7],[280,7],[140,5],[105,7],[140,6]]),v=Math.floor((B*8)/ b);
return{q:`Un message dispose de ${B} octets (1 octet = 8 bits). Si chaque caractère est codé sur ${b} bits, combien de caractères au maximum peut-on y mettre ?`,value:v,
sol:`\\(${B} \\cdot 8 = ${tm(B*8)}\\) bits, et \\(${tm(B*8)} \\div ${b} = ${(B*8)/ b===v?v:dec((B*8)/ b,2)}\\)${(B*8)%b?`, soit ${v} caractères entiers`:""} caractères.`};}},



{t:"Anecdote",titre:"Le bâton de Jacob, la règle des navigateurs",lien:"Thalès",ids:["thales"],need:["thales"],
txt:"Vers 1342, le savant juif provençal Levi ben Gerson décrit un instrument très simple : un long bâton gradué sur lequel coulisse une traverse. On place l'œil au bout du bâton et on fait glisser la traverse jusqu'à ce que ses extrémités couvrent exactement l'objet visé, une tour, ou l'écart entre deux étoiles. Les triangles semblables, c'est-à-dire le théorème de Thalès, donnent alors la taille ou la distance. Les navigateurs l'ont utilisé pendant des siècles pour mesurer la hauteur des astres.",
fig:()=>svg(300,110,`<line x1="20" y1="60" x2="200" y2="60" class="f-line" style="stroke-width:4"/><line x1="110" y1="35" x2="110" y2="85" class="f-accent" style="stroke-width:4"/><line x1="20" y1="60" x2="270" y2="10" class="f-line" stroke-dasharray="4 3"/><line x1="20" y1="60" x2="270" y2="110" class="f-line" stroke-dasharray="4 3"/><rect x="262" y="10" width="16" height="100" class="f-soft" stroke="currentColor"/><circle cx="20" cy="60" r="5" class="f-fill2"/>`,"un œil, un bâton, une traverse et une tour"),
ex:()=>{const t=pk([40,50,60]),d=pk([60,75,80,100]),D=pk([50,80,100,120,150]),v=r2((t*D)/ d,1);
return{q:`La traverse mesure ${t} cm et elle est à ${d} cm de l'œil quand elle couvre exactement une tour située à ${D} m. Quelle est la hauteur de la tour, en m ?`,value:v,
sol:`Thalès : \\(\\frac{h}{${D}} = \\frac{${t}}{${d}}\\), donc \\(h = ${D} \\cdot \\frac{${t}}{${d}} = ${dec(v,1)}\\) m.`};}},
{t:"Anecdote",titre:"Un millimètre de pluie, c'est un litre",lien:"Volumes",ids:["vol"],need:["vol"],
txt:"Les météorologues mesurent la pluie en millimètres : c'est la hauteur d'eau qui s'accumulerait sur un sol plat si rien ne s'écoulait ni ne s'évaporait. Un pluviomètre n'est qu'un récipient gradué. Et une conversion magique simplifie tout : 1 mm de pluie sur 1 m², c'est un volume de 1 m × 1 m × 0,001 m, soit 1 dm³ = 1 L. Un orage de 30 mm verse donc 30 litres sur chaque mètre carré, et 300'000 litres sur un hectare.",
fig:()=>svg(300,110,`<rect x="100" y="70" width="100" height="30" class="f-fill2" stroke="currentColor"/><polygon points="100,70 130,55 230,55 200,70" class="f-soft" stroke="currentColor"/>${Array.from({length:14},(_,i)=>`<line x1="${105+(i%7)*18}" y1="${8+Math.floor(i/ 7)*20}" x2="${100+(i%7)*18}" y2="${20+Math.floor(i/ 7)*20}" class="f-accent" style="stroke-width:2"/>`).join("")}${T(150,90,"1 m²",'style="font-size:12px"')}`,"de la pluie qui tombe sur un mètre carré"),
ex:()=>{const mm=pk([5,12,25,40,60]),[S,lab]=pk([[80,"un toit de 80 m²"],[150,"un jardin de 150 m²"],[600,"un terrain de basket d'environ 600 m²"]]),v=mm*S;
return{q:`Il tombe ${mm} mm de pluie sur ${lab}. Combien de litres d'eau cela représente-t-il ?`,value:v,
sol:`1 mm sur 1 m² = 1 L, donc \\(${mm} \\cdot ${S} = ${tm(v)}\\) L.`};}},
{t:"Événement",titre:"Le décibel, une échelle qui compte les zéros",lien:"Logarithmes",ids:["log","puiss"],need:["puiss"],
txt:"Notre oreille perçoit des sons dont les intensités vont de 1 à plus de mille milliards. Pour les comparer simplement, les ingénieurs des laboratoires Bell, aux États-Unis, introduisent vers 1928 une unité baptisée en l'honneur d'Alexander Graham Bell : le bel, et son dixième, le décibel. Chaque fois qu'on ajoute 10 dB, l'intensité du son est multipliée par 10. Une conversation fait environ 60 dB, un concert de rock 110 dB : l'intensité est 100'000 fois plus grande !",
fig:()=>svg(300,100,`<line x1="20" y1="70" x2="285" y2="70" class="f-line"/>${[0,30,60,90,120].map((d,i)=>`<line x1="${30+i*60}" y1="64" x2="${30+i*60}" y2="76" class="f-line"/>${T(30+i*60,92,d+" dB",'style="font-size:11px"')}<rect x="${22+i*60}" y="${60-10*(i+1)}" width="16" height="${10*(i+1)}" class="${i>2?"f-accent":"f-fill2"}" style="opacity:.75"/>`).join("")}`,"une échelle de 0 à 120 décibels"),
ex:()=>{const a=pk([40,50,60,70]),k=pk([2,3,4,5]),b=a+10*k,v=10**k;
return{q:`Chaque fois qu'on ajoute 10 dB, l'intensité d'un son est multipliée par 10. Par combien l'intensité est-elle multipliée quand on passe de ${a} dB à ${b} dB ?`,value:v,
sol:`\\(${b} - ${a} = ${b-a}\\) dB, soit ${k} fois 10 dB : l'intensité est multipliée par \\(10^{${k}} = ${tm(v)}\\).`};}},
{t:"Événement",titre:"1856 : Pogson met de l'ordre dans l'éclat des étoiles",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Dès l'Antiquité, Hipparque classe les étoiles en six « grandeurs », ou magnitudes : les plus brillantes de 1re grandeur, les plus faibles visibles à l'œil nu de 6e. En 1856, l'astronome anglais Norman Pogson précise l'échelle : 5 magnitudes d'écart correspondent exactement à un éclat 100 fois plus faible. Une magnitude, c'est donc un facteur d'environ 2,5. Attention, l'échelle est à l'envers : plus le nombre est grand, plus l'étoile est faible !",
fig:()=>svg(300,90,`${[1,2,3,4,5,6].map((m,i)=>`<circle cx="${35+i*46}" cy="40" r="${(14/ Math.sqrt(m)).toFixed(1)}" class="f-accent" style="opacity:${(1.1-m*0.13).toFixed(2)}"/>${T(35+i*46,78,m,'style="font-size:12px"')}`).join("")}`,"des étoiles de magnitude 1 à 6, de moins en moins brillantes"),
ex:()=>{const k=pk([1,2,3]),v=100**k;
return{q:`5 magnitudes d'écart correspondent à un éclat 100 fois plus faible. Une étoile de magnitude 1 est combien de fois plus brillante qu'une étoile de magnitude ${1+5*k} ?`,value:v,
sol:`L'écart vaut ${5*k} magnitudes, soit ${k} fois 5 : \\(100^{${k}} = ${tm(v)}\\) fois plus brillante.`};}},




{t:"Événement",titre:"46 avant notre ère : l'année de 445 jours",lien:"Calcul",ids:["arith"],
txt:"Le calendrier romain s'était tellement décalé que les fêtes des moissons tombaient en plein hiver. Conseillé par l'astronome Sosigène d'Alexandrie, Jules César décide de tout remettre d'aplomb : l'année 46 avant notre ère dure 445 jours, on l'appellera « l'année de la confusion ». Ensuite, place au calendrier julien : 365 jours, et un jour de plus tous les 4 ans. En moyenne, une année dure donc 365,25 jours, une excellente approximation.",
fig:()=>svg(300,100,`${Array.from({length:4},(_,i)=>`<rect x="${30+i*62}" y="25" width="54" height="50" rx="5" class="${i===3?"f-fill2":"f-soft"}" stroke="currentColor"/>${T(57+i*62,56,i===3?"366":"365",'style="font-size:14px"')}`).join("")}`,"trois années de 365 jours et une de 366"),
ex:()=>{const n=pk([8,12,20,28,40]),v=365*n+n/ 4;
return{q:`Dans le calendrier julien, chaque année compte 365 jours, et une année sur quatre en compte 366. Combien de jours y a-t-il en ${n} années ?`,value:v,
sol:`\\(${n} \\cdot 365 = ${tm(365*n)}\\), plus ${n/ 4} jour${n/ 4>1?"s":""} ajouté${n/ 4>1?"s":""} (un tous les 4 ans) : ${tm(v)} jours.`};}},
{t:"Portrait",titre:"Georg Ohm et sa loi si simple",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"En 1827, Georg Simon Ohm, professeur de mathématiques dans un lycée de Cologne, publie le résultat de patientes expériences avec des fils métalliques : la tension aux bornes d'un fil est proportionnelle à l'intensité du courant qui le traverse. Le coefficient, la résistance, se mesure aujourd'hui en ohms. Son livre est d'abord très mal reçu, et Ohm perd même son poste. Il faudra des années pour que sa loi, U = R · I, soit reconnue partout.",
fig:()=>svg(300,110,`<line x1="40" y1="95" x2="280" y2="95" class="f-line"/><line x1="40" y1="95" x2="40" y2="10" class="f-line"/><line x1="40" y1="95" x2="260" y2="18" class="f-accent" style="stroke-width:2"/>${[[95,76],[150,56],[205,37]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" class="f-fill2" stroke="currentColor"/>`).join("")}${T(160,108,"I",'style="font-size:12px"')}${T(26,18,"U",'style="font-size:12px"')}`,"une droite qui passe par l'origine"),
ex:()=>{let R,I;do{R=pk([5,10,20,47,100]);I=pk([0.2,0.25,0.5,1.5,2]);}while(R*I===1);const v=r2(R*I,2);
return{q:`Un fil a une résistance de ${R} ohms. Quelle est la tension à ses bornes, en volts, quand il est traversé par un courant de ${dec(I,2)} ampère${I>=2?"s":""} ? (U = R · I)`,value:v,
sol:`\\(U = ${R} \\cdot ${dec(I,2)} = ${dec(v,2)}\\) V.`};}},
{t:"Événement",titre:"1858 : un message de 98 mots en 16 heures",lien:"Proportionnalité",ids:["prop","vitesse"],need:["prop"],
txt:"En août 1858, un câble télégraphique posé au fond de l'océan Atlantique relie pour la première fois l'Irlande à Terre-Neuve. La reine Victoria envoie un message de félicitations au président américain : 98 mots, qui mettent environ 16 heures à passer, tant le signal arrive faible et déformé. Après trois semaines, un ingénieur augmente trop la tension et le câble grille. Il faudra attendre 1866 pour un câble durable, capable de transmettre 8 mots par minute.",
fig:()=>svg(300,100,`<path d="M20 30 Q80 30 100 70 T200 70 T280 30" fill="none" class="f-line" style="stroke-width:3"/><rect x="0" y="62" width="300" height="38" class="f-blue" style="opacity:.15"/><rect x="10" y="18" width="20" height="14" class="f-fill2"/><rect x="270" y="18" width="20" height="14" class="f-fill2"/>`,"un câble posé au fond de l'océan"),
ex:()=>{const w=pk([98,120,150,240]),r=pk([4,6,8]),v=r2(w/ r,1);
return{q:`Un câble télégraphique transmet ${r} mots par minute. Combien de minutes faut-il pour transmettre un message de ${w} mots ? (au dixième)`,value:v,
sol:`\\(${w} \\div ${r} ${Number.isInteger(w/ r)?"=":"\\approx"} ${dec(v,1)}\\) min. En 1858, il avait fallu environ 16 heures pour 98 mots.`};}},
{t:"Anecdote",titre:"16 millions de couleurs sur ton écran",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Chaque point d'un écran, un pixel, est formé de trois petites lumières : rouge, verte et bleue. Chacune peut prendre 256 niveaux d'intensité, de 0 (éteinte) à 255 (à fond), car 256 = 2⁸ : on la code sur 8 bits. En mélangeant les trois, on obtient 256 × 256 × 256 = 256³ couleurs, soit plus de 16 millions. Bien plus que ce que notre œil sait distinguer, mais c'est ce qui rend les dégradés si doux.",
fig:()=>svg(300,110,`<circle cx="125" cy="45" r="32" style="fill:#e53935;opacity:.6"/><circle cx="175" cy="45" r="32" style="fill:#43a047;opacity:.6"/><circle cx="150" cy="80" r="32" style="fill:#1e88e5;opacity:.6"/>`,"trois cercles de lumière rouge, verte et bleue"),
ex:()=>{const[b,lab]=pk([[2,"2 niveaux (allumé ou éteint)"],[4,"4 niveaux"],[8,"8 niveaux"],[16,"16 niveaux"],[32,"32 niveaux"]]),v=b**3;
return{q:`Sur un vieil écran, chacune des trois couleurs (rouge, vert, bleu) d'un pixel n'a que ${lab}. Combien de couleurs différentes un pixel peut-il afficher ?`,value:v,
sol:`\\(${b} \\cdot ${b} \\cdot ${b} = ${b}^3 = ${tm(v)}\\) couleurs.`};}},
{t:"Événement",titre:"1950 : Shannon compte les parties d'échecs",lien:"Notation scientifique",ids:["sci"],need:["sci"],
txt:"En 1950, Claude Shannon, le père de la théorie de l'information, écrit un article sur la façon de programmer un ordinateur pour jouer aux échecs. Il estime qu'une partie typique de 40 coups pour chaque joueur, avec environ 1'000 possibilités par paire de coups, donne quelque \\(10^{120}\\) parties possibles : bien plus que le nombre d'atomes de l'Univers observable, environ \\(10^{80}\\). Impossible de tout calculer : un ordinateur doit choisir intelligemment les coups à explorer.",
fig:()=>svg(300,110,`<g transform="translate(100 10)">${Array.from({length:25},(_,i)=>`<rect x="${(i%5)*16+5}" y="${Math.floor(i/ 5)*16}" width="16" height="16" style="fill:${((i%5)+Math.floor(i/ 5))%2?"#8a8a8a":"#e8e8e8"}"/>`).join("")}</g>${T(150,106,"≈ 10¹²⁰ parties",'style="font-size:12px"')}`,"un échiquier et un nombre gigantesque"),
ex:()=>{const[a,b]=pk([[120,80],[100,80],[120,90],[80,23]]),v=a-b;
return{q:`Combien de fois \\(10^{${a}}\\) est-il plus grand que \\(10^{${b}}\\) ? Donne la réponse sous la forme \\(10^n\\) : que vaut n ?`,value:v,
sol:`\\(\\frac{10^{${a}}}{10^{${b}}} = 10^{${a} - ${b}} = 10^{${v}}\\), donc n = ${v}.`};}},




{t:"Événement",titre:"1903 : le premier Tour de France",lien:"Vitesse",ids:["vitesse"],need:["vitesse"],
txt:"En juillet 1903, le journal L'Auto organise une course cycliste folle : 2'428 km en six étapes, certaines de plus de 400 km, courues de jour comme de nuit, sur des routes de terre, avec des vélos d'environ 15 kg sans changement de vitesse. Sur 60 coureurs au départ, 21 seulement arrivent à Paris. Le vainqueur, Maurice Garin, un ramoneur né dans la vallée d'Aoste, boucle le parcours en 94 heures et 33 minutes.",
fig:()=>svg(300,110,`<circle cx="90" cy="75" r="26" fill="none" class="f-line" style="stroke-width:2.5"/><circle cx="200" cy="75" r="26" fill="none" class="f-line" style="stroke-width:2.5"/><polyline points="90,75 130,40 175,40 200,75" fill="none" class="f-accent" style="stroke-width:3"/><line x1="130" y1="40" x2="145" y2="75" class="f-accent" style="stroke-width:3"/><line x1="145" y1="75" x2="90" y2="75" class="f-accent" style="stroke-width:3"/><line x1="175" y1="40" x2="170" y2="28" class="f-line" style="stroke-width:3"/><line x1="128" y1="40" x2="124" y2="30" class="f-line" style="stroke-width:3"/>`,"un vélo d'autrefois"),
ex:()=>{const[d,h,m]=pk([[2428,94,33],[471,17,45],[268,9,30],[425,15,0]]),t=h+m/ 60,v=r2(d/ t,1);
return{q:`Un coureur parcourt ${mil(d)} km en ${h} h ${m?m:"00"}. Quelle est sa vitesse moyenne, en km/h ? (au dixième)`,value:v,
sol:`${h} h ${m?m+" min":""} = ${dec(t,3)} h. \\(${tm(d)} \\div ${dec(t,3)} \\approx ${dec(v,1)}\\) km/h.`};}},
{t:"Événement",titre:"1937 : le dérailleur entre dans le Tour",lien:"Proportionnalité",ids:["prop","disque"],need:["prop"],
txt:"Pendant les premières décennies du Tour de France, les coureurs n'ont qu'un seul braquet, ou doivent descendre de vélo pour retourner leur roue arrière, qui porte un pignon de chaque côté. En 1937, le dérailleur est enfin autorisé : on change de pignon en roulant. Le calcul est le même qu'aujourd'hui : quand la grande roue dentée du pédalier a 2 fois plus de dents que le pignon, la roue arrière fait 2 tours par tour de pédale.",
fig:()=>svg(300,110,`<circle cx="100" cy="60" r="34" fill="none" class="f-line" style="stroke-width:3"/><circle cx="220" cy="60" r="14" fill="none" class="f-line" style="stroke-width:3"/><line x1="100" y1="26" x2="220" y2="46" class="f-accent" style="stroke-width:2"/><line x1="100" y1="94" x2="220" y2="74" class="f-accent" style="stroke-width:2"/><circle cx="100" cy="60" r="4" class="f-txt"/><circle cx="220" cy="60" r="3" class="f-txt"/>`,"un plateau, un pignon et la chaîne"),
ex:()=>{const P=pk([44,48,50,52]),p=pk([11,12,16,22,26]),v=r2(P/ p,2);
return{q:`Le plateau d'un vélo a ${P} dents et le pignon arrière ${p} dents. Quel nombre de tours (pas forcément entier) la roue arrière fait-elle pour un tour de pédale ? (au centième)`,value:v,
sol:`La chaîne fait passer ${P} dents, soit \\(${P} \\div ${p} ${Number.isInteger(P/ p)?"=":"\\approx"} ${dec(v,2)}\\) tours du pignon, donc de la roue arrière.`};}},
{t:"Portrait",titre:"Louis Braille et ses six points",lien:"Puissances",ids:["puiss"],need:["puiss"],
txt:"Devenu aveugle à 5 ans après un accident dans l'atelier de son père, Louis Braille entre à l'Institut des jeunes aveugles de Paris. Adolescent, il simplifie un code militaire de points en relief et publie en 1829 son système : chaque lettre est une case de 6 points, chacun en relief ou non. Le compte est vite fait : 2 possibilités pour chacun des 6 points, soit 2⁶ = 64 combinaisons, assez pour les lettres, les accents, les chiffres et la ponctuation.",
fig:()=>svg(300,100,`${[[1,0,0,0,0,0],[1,1,0,0,0,0],[1,0,0,1,0,0],[1,0,0,1,1,0]].map((c,k)=>`<rect x="${42+k*60}" y="15" width="40" height="66" rx="6" class="f-soft" stroke="currentColor" stroke-width="0.6"/>${c.map((on,i)=>`<circle cx="${54+k*60+(i>=3?16:0)}" cy="${30+(i%3)*18}" r="5" class="${on?"f-txt":"f-line"}" ${on?"":'fill="none" style="opacity:.35"'}/>`).join("")}`).join("")}`,"les lettres a, b, c et d en braille"),
ex:()=>{const n=pk([3,4,5,8]),v=2**n;
return{q:`Un code utilise des cases de ${n} points, chacun en relief ou non. Combien de combinaisons différentes existe-t-il (en comptant la case vide) ?`,value:v,
sol:`2 possibilités pour chacun des ${n} points : \\(2^{${n}} = ${v}\\).${n===8?" C'est le braille informatique à 8 points.":""}`};}},
{t:"Événement",titre:"1884 : le monde choisit Greenwich",lien:"Nombres relatifs",ids:["rel"],need:["rel"],
txt:"Au XIXe siècle, chaque pays comptait ses longitudes à partir de son propre méridien : Paris, Greenwich, Washington… Avec les trains et le télégraphe, c'est devenu un casse-tête. En octobre 1884, une conférence internationale réunie à Washington choisit le méridien de Greenwich, près de Londres, comme méridien d'origine. La France s'abstient et garde celui de Paris jusqu'en 1911. Aujourd'hui, les fuseaux horaires s'écrivent comme des nombres relatifs : UTC+1 pour Genève et Paris, UTC−5 pour New York.",
fig:()=>svg(300,100,`<line x1="20" y1="55" x2="285" y2="55" class="f-line"/>${[-8,-5,0,1,3,9].map((d)=>`<line x1="${(150+d*13).toFixed(0)}" y1="48" x2="${(150+d*13).toFixed(0)}" y2="62" class="${d===0?"f-accent":"f-line"}" style="stroke-width:${d===0?3:1.5}"/>${T(150+d*13,80,(d>0?"+":d<0?"−":"")+Math.abs(d),'style="font-size:10px"')}`).join("")}${T(150,36,"Greenwich",'style="font-size:11px"')}`,"des fuseaux horaires de part et d'autre de Greenwich"),
ex:()=>{const[A,a]=pk([["Genève",1],["Moscou",3],["Tokyo",9]]),[B,b]=pk([["New York",-5],["Los Angeles",-8],["Rio de Janeiro",-3]]),v=a-b;
return{q:`${A} est en UTC${a>0?"+":""}${a}, ${B} en UTC${b<0?"−"+-b:"+"+b}. Combien d'heures d'avance ${A} a-t-elle sur ${B} ?`,value:v,
sol:`\\(${a} - (${b}) = ${a} + ${-b} = ${v}\\) heures d'avance.`};}},




{t:"Anecdote",titre:"255'168 parties de morpion",lien:"Dénombrement",ids:["arith"],
txt:"Le morpion, ou tic-tac-toe, se joue sur une grille de 3 × 3 cases. Combien de parties différentes peut-on jouer ? En comptant chaque ordre de coups, les mathématiciens arrivent à 255'168 parties, dont beaucoup s'arrêtent avant que la grille soit pleine. Pourtant, si les deux joueurs ne font aucune erreur, la partie se termine toujours par un match nul. En 1952, un des tout premiers jeux vidéo, OXO, permettait déjà d'affronter un ordinateur à ce jeu.",
fig:()=>svg(300,110,`<g transform="translate(105 10)"><line x1="30" y1="0" x2="30" y2="90" class="f-line" style="stroke-width:3"/><line x1="60" y1="0" x2="60" y2="90" class="f-line" style="stroke-width:3"/><line x1="0" y1="30" x2="90" y2="30" class="f-line" style="stroke-width:3"/><line x1="0" y1="60" x2="90" y2="60" class="f-line" style="stroke-width:3"/>${[[0,0],[2,1],[1,2]].map(([c,r])=>`<path d="M${c*30+7} ${r*30+7} L${c*30+23} ${r*30+23} M${c*30+23} ${r*30+7} L${c*30+7} ${r*30+23}" class="f-accent" style="stroke-width:3"/>`).join("")}${[[1,1],[0,2]].map(([c,r])=>`<circle cx="${c*30+15}" cy="${r*30+15}" r="9" fill="none" class="f-line" style="stroke-width:3"/>`).join("")}</g>`,"une grille de morpion en cours de partie"),
ex:()=>{const k=pk([2,3,4]);let v=1;for(let i=0;i<k;i++)v*=9-i;
return{q:`Au morpion, les joueurs posent leurs pions à tour de rôle sur une grille de 9 cases. De combien de façons différentes peuvent se jouer les ${k} premiers coups (en tenant compte de l'ordre) ?`,value:v,
sol:`1er coup : 9 cases, 2e : 8${k>2?", 3e : 7":""}${k>3?", 4e : 6":""}. \\(${Array.from({length:k},(_,i)=>9-i).join(" \\cdot ")} = ${tm(v)}\\).`};}},
{t:"Portrait",titre:"Le planimètre d'Amsler mesure les aires en suivant le bord",lien:"Échelles",ids:["echelle"],need:["echelle"],
txt:"En 1854, le mathématicien Jakob Amsler, de Schaffhouse, invente un instrument étonnant : le planimètre polaire. On fait simplement suivre le contour d'une figure, aussi tordue soit-elle, par une pointe ; une petite roulette tourne, et son compteur donne directement l'aire ! Arpenteurs, ingénieurs et géographes l'ont utilisé pendant plus d'un siècle pour mesurer des surfaces sur les cartes. Ensuite, il ne restait qu'à tenir compte de l'échelle, au carré.",
fig:()=>svg(300,110,`<path d="M170 30 C220 10 270 40 255 70 C240 100 190 95 175 80 C160 65 140 50 170 30 Z" class="f-fill2" stroke="currentColor"/><line x1="40" y1="90" x2="120" y2="55" class="f-line" style="stroke-width:3"/><line x1="120" y1="55" x2="200" y2="85" class="f-line" style="stroke-width:3"/><circle cx="40" cy="90" r="5" class="f-txt"/><circle cx="120" cy="55" r="6" class="f-accent"/><circle cx="200" cy="85" r="3" class="f-txt"/>`,"un planimètre qui suit le contour d'une figure"),
ex:()=>{let e,k,a;do{[e,k]=pk([[10000,0.01],[25000,0.0625],[50000,0.25],[100000,1]]);a=pk([4,8,12,20,36]);}while(a*k===1);const v=r2(a*k,4);
return{q:`Sur une carte à l'échelle 1 : ${mil(e)}, un lac occupe ${a} cm². Quelle est sa surface réelle, en km² ? (1 cm sur la carte = ${dec(e/ 100000,2)} km)`,value:v,
sol:`1 cm² sur la carte = \\(${dec(e/ 100000,2)}^2 = ${dec(k,4)}\\) km². Donc \\(${a} \\cdot ${dec(k,4)} = ${dec(v,4)}\\) km². Les longueurs suivent l'échelle, les aires l'échelle au carré.`};}},
{t:"Anecdote",titre:"Le carré magique de Benjamin Franklin",lien:"Calcul",ids:["arith"],
txt:"Benjamin Franklin, l'inventeur du paratonnerre et l'un des fondateurs des États-Unis, avoue s'être ennuyé lors de réunions de l'assemblée de Pennsylvanie. Pour passer le temps, il construit des carrés magiques. Le plus célèbre range les nombres de 1 à 64 dans une grille de 8 × 8 : chaque ligne et chaque colonne a pour somme 260, et chaque demi-ligne 130. Il le décrit dans une lettre publiée en 1767.",
fig:()=>svg(300,120,`<g transform="translate(90 5)">${Array.from({length:64},(_,i)=>`<rect x="${(i%8)*12+7}" y="${Math.floor(i/ 8)*12}" width="12" height="12" class="${Math.floor(i/ 8)===2?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.4"/>`).join("")}</g>${T(150,117,"chaque ligne : 260",'style="font-size:11px"')}`,"une grille de 8 × 8 cases"),
ex:()=>{const n=pk([3,4,5,6,8]),S=(n*n*(n*n+1))/ 2,v=S/ n;
return{q:`On range les nombres de 1 à ${n*n} dans une grille de ${n} × ${n} pour former un carré magique : chaque ligne a la même somme. Leur somme totale vaut ${tm(S)}. Quelle est la somme de chaque ligne ?`,value:v,
sol:`Les ${n} lignes se partagent le total : \\(${tm(S)} \\div ${n} = ${v}\\).`};}},
{t:"Événement",titre:"1937 : le Golden Gate et ses câbles paraboliques",lien:"Fonctions du 2e degré",ids:["f2"],need:["f2"],
txt:"Inauguré en 1937 à San Francisco, le Golden Gate était alors le pont suspendu à la plus longue travée du monde : 1'280 m entre ses deux tours, hautes de 227 m au-dessus de l'eau. Le tablier est accroché par des suspentes à deux énormes câbles. Comme le poids du tablier est réparti régulièrement, chaque câble prend presque exactement la forme d'une parabole entre les deux tours, et les ingénieurs l'ont calculé ainsi.",
fig:()=>svg(300,110,`<line x1="10" y1="80" x2="290" y2="80" class="f-line" style="stroke-width:3"/><rect x="58" y="10" width="8" height="90" class="f-txt"/><rect x="234" y="10" width="8" height="90" class="f-txt"/><path d="M62 12 Q150 140 238 12" fill="none" class="f-accent" style="stroke-width:2.5"/>${Array.from({length:11},(_,i)=>{const x=70+i*15.8,t=(x-62)/ 176,y=12+128*t*(1-t);return`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="80" class="f-line" style="opacity:.5"/>`;}).join("")}`,"un pont suspendu et son câble en parabole"),
ex:()=>{const a=pk([0.0002,0.0004,0.0005]),x=pk([100,200,300,400]),v=r2(a*x*x,1);
return{q:`On place l'origine au point le plus bas du câble d'un pont suspendu. Sa hauteur au-dessus de ce point est \\(y = ${dec(a,4)} x^2\\) (x et y en mètres). À quelle hauteur est le câble à ${x} m du milieu ?`,value:v,
sol:`\\(y = ${dec(a,4)} \\cdot ${x}^2 = ${dec(a,4)} \\cdot ${tm(x*x)} = ${dec(v,1)}\\) m.`};}},
{t:"Portrait",titre:"Maria Reiche et les lignes de Nazca",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Dans le désert de Nazca, au Pérou, d'immenses dessins tracés dans le sol il y a environ 2'000 ans ne se voient vraiment que depuis le ciel : un colibri, un singe, une araignée, des lignes droites de plusieurs kilomètres. L'Allemande Maria Reiche, ancienne enseignante de mathématiques, consacre plus de cinquante ans à les mesurer, à la corde et au théodolite, et à les protéger. Elle montre que leurs auteurs agrandissaient sans doute de petits modèles en reportant les distances.",
fig:()=>svg(300,110,`<path d="M60 70 Q110 40 150 55 L220 30 M150 55 L210 80 M150 55 Q170 75 160 100 M60 70 L20 72" fill="none" class="f-accent" style="stroke-width:2"/><ellipse cx="135" cy="58" rx="22" ry="9" fill="none" class="f-line"/>`,"un colibri tracé d'une seule ligne"),
ex:()=>{const m=pk([20,25,31,40]),k=pk([200,300,400,500]),v=r2((m*k)/ 100,1);
return{q:`Un dessin modèle de ${m} cm est agrandi ${k} fois sur le sol. Quelle longueur, en mètres, aura le dessin agrandi ?`,value:v,
sol:`\\(${m} \\cdot ${k} = ${tm(m*k)}\\) cm, soit ${dec(v,1)} m.`};}},



{t:"Portrait",titre:"« Student », le statisticien de la brasserie",lien:"Moyenne",ids:["stats","diagr"],need:["stats","diagr"],
txt:"Au début du XXe siècle, la brasserie Guinness, à Dublin, engage de jeunes scientifiques pour améliorer son orge et son houblon. L'un d'eux, William Gosset, doit tirer des conclusions à partir de très petits échantillons : quelques champs, quelques tonneaux. Il invente une méthode encore utilisée partout aujourd'hui. Mais Guinness interdit à ses employés de publier sous leur nom, pour garder ses secrets : Gosset signe donc en 1908 sous le pseudonyme « Student », l'étudiant.",
fig:()=>svg(300,110,`${[0,1,2,3,4].map((i)=>`<rect x="${50+i*45}" y="40" width="34" height="56" rx="10" class="f-soft" stroke="currentColor"/><line x1="${50+i*45}" y1="56" x2="${84+i*45}" y2="56" class="f-line"/><line x1="${50+i*45}" y1="80" x2="${84+i*45}" y2="80" class="f-line"/>`).join("")}<line x1="40" y1="28" x2="270" y2="28" class="f-accent" stroke-dasharray="5 4"/>`,"quelques tonneaux et leur moyenne"),
ex:()=>{const A=Array.from({length:5},()=>ri(42,58)/ 10),s=A.reduce((a,b)=>a+b,0),v=r2(s/ 5,2);
return{q:`On mesure le taux d'alcool de 5 tonneaux (en %) : ${A.map((x)=>dec(x,1)).join(" ; ")}. Quelle est la moyenne, au centième ?`,value:v,
sol:`\\(\\frac{${A.map((x)=>dec(x,1)).join(" + ")}}{5} = \\frac{${dec(s,1)}}{5} = ${dec(v,2)}\\).`};}},
{t:"Événement",titre:"1662 : John Graunt compte les morts de Londres",lien:"Pourcentages",ids:["pct"],need:["pct"],
txt:"Depuis la peste, la ville de Londres publie chaque semaine des « bulletins de mortalité » : le nombre de baptêmes, de décès et leurs causes. En 1662, le mercier John Graunt a l'idée de les étudier en masse. Il découvre des régularités étonnantes : il naît chaque année un peu plus de garçons que de filles, environ 14 pour 13, et certaines causes de décès reviennent avec une fréquence stable. On considère son petit livre comme l'acte de naissance de la statistique.",
fig:()=>svg(300,110,`<rect x="90" y="8" width="120" height="96" class="f-soft" stroke="currentColor"/>${Array.from({length:8},(_,i)=>`<line x1="100" y1="${22+i*10}" x2="${150+(i%3)*15}" y2="${22+i*10}" class="f-line"/><line x1="185" y1="${22+i*10}" x2="200" y2="${22+i*10}" class="f-line"/>`).join("")}`,"une page de registre avec des colonnes de chiffres"),
ex:()=>{const g=pk([14,105,512]),f={14:13,105:100,512:488}[g],v=r2((g/(g+f))*100,1);
return{q:`Pour ${g} garçons, il naît ${f} filles. Quel pourcentage des naissances sont des garçons ? (au dixième)`,value:v,
sol:`\\(\\frac{${g}}{${g} + ${f}} = \\frac{${g}}{${g+f}} \\approx ${dec(v/ 100,4)}\\), soit ${dec(v,1)} %.`};}},
{t:"Portrait",titre:"Humboldt invente les isothermes",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"Le naturaliste allemand Alexander von Humboldt a exploré l'Amérique du Sud pendant cinq ans, mesurant tout : altitudes, températures, plantes. En 1817, il a une idée graphique : relier sur une carte tous les lieux qui ont la même température moyenne. Ces courbes, les isothermes, montrent d'un coup d'œil que le climat ne dépend pas seulement de la latitude. Les courbes de niveau des cartes de randonnée et les cartes météo reposent sur la même idée.",
fig:()=>svg(300,110,`${[0,1,2,3].map((i)=>`<path d="M10 ${25+i*22} C80 ${10+i*22} 160 ${45+i*22} 290 ${20+i*22}" fill="none" class="${i%2?"f-accent":"f-line"}" style="stroke-width:1.8"/>${T(270,16+i*22,20-i*5+"°",'style="font-size:10px"')}`).join("")}`,"des courbes de même température"),
ex:()=>{const t0=pk([12,15,18,20]),d=pk([400,800,1200,1500]),v=r2(t0-0.65*(d/ 100),1);
return{q:`En montagne, la température baisse d'environ 0,65 °C tous les 100 m. S'il fait ${t0} °C en plaine, quelle température fait-il environ ${d} m plus haut ? (au dixième)`,value:v,
sol:`\\(${d} \\div 100 = ${d/ 100}\\) fois 0,65 °C : \\(${d/ 100} \\cdot 0{,}65 = ${dec(0.65*d/ 100,2)}\\) °C de moins. \\(${t0} - ${dec(0.65*d/ 100,2)} \\approx ${dec(v,1)}\\) °C.`};}},
{t:"Événement",titre:"1738 : Daniel Bernoulli et le débit de l'eau",lien:"Proportionnalité",ids:["prop"],need:["prop"],
txt:"En 1738, le Bâlois Daniel Bernoulli, de la célèbre famille de mathématiciens, publie Hydrodynamica, un livre sur le mouvement des fluides. On y trouve une idée que chacun a vérifiée avec un tuyau d'arrosage : quand on pince l'embout, l'eau sort plus vite. Le débit, le volume d'eau qui passe chaque seconde, reste le même : si la section est deux fois plus petite, la vitesse est deux fois plus grande. Les ingénieurs l'utilisent pour les conduites, les barrages et les ailes d'avion.",
fig:()=>svg(300,100,`<path d="M20 30 L150 30 L200 42 L280 42 L280 58 L200 58 L150 70 L20 70 Z" class="f-blue" style="opacity:.25" stroke="currentColor"/>${[40,80,120].map((x)=>`<line x1="${x}" y1="50" x2="${x+18}" y2="50" class="f-accent" style="stroke-width:2"/>`).join("")}${[215,245].map((x)=>`<line x1="${x}" y1="50" x2="${x+36}" y2="50" class="f-accent" style="stroke-width:2"/>`).join("")}`,"un tuyau qui se rétrécit, l'eau accélère"),
ex:()=>{const s1=pk([12,20,30]);let k,v1;do{k=pk([2,3,4]);v1=pk([0.5,1,1.5,2]);}while(v1*k===1);const v=r2(v1*k,1);
return{q:`De l'eau coule dans un tuyau de ${s1} cm² de section à ${dec(v1,1)} m/s. Le tuyau se rétrécit à une section ${k} fois plus petite. Le débit restant le même, à quelle vitesse coule l'eau dans la partie étroite ? (en m/s)`,value:v,
sol:`Débit = section × vitesse, constant. Section divisée par ${k} : la vitesse est multipliée par ${k}, \\(${dec(v1,1)} \\cdot ${k} = ${dec(v,1)}\\) m/s.`};}},




{t:"Portrait",titre:"Copernic met le Soleil au centre",lien:"Vitesse",ids:["vitesse","disque"],need:["vitesse"],
txt:"En 1543, l'année de sa mort, le chanoine et astronome polonais Nicolas Copernic publie un livre qui va bouleverser la vision du monde : ce n'est pas le Soleil qui tourne autour de la Terre, mais la Terre qui tourne autour du Soleil, en un an, et sur elle-même, en un jour. Il faudra plus d'un siècle, et les observations de Galilée et de Kepler, pour que cette idée s'impose. Sans nous en rendre compte, nous filons à plus de 100'000 km/h autour du Soleil.",
fig:()=>svg(300,110,`<ellipse cx="150" cy="55" rx="110" ry="40" fill="none" class="f-line" stroke-dasharray="4 4"/><circle cx="150" cy="55" r="16" class="f-accent"/><circle cx="252" cy="70" r="7" class="f-blue"/><path d="M258 58 Q262 50 255 44" fill="none" class="f-line"/><polygon points="252,42 258,42 255,48" class="f-txt"/>`,"la Terre qui tourne autour du Soleil"),
ex:()=>{const[lab,R,h]=pk([["la Terre",150,8766],["Mars",228,16488],["Vénus",108,5393]]),v=Math.round((2*Math.PI*R*1e6)/ h/ 1000)*1000;
return{q:`${lab[0].toUpperCase()+lab.slice(1)} tourne autour du Soleil sur un cercle d'environ ${R} millions de km de rayon, en ${mil(h)} heures. Quelle est sa vitesse, en km/h ? (au millier près)`,value:v,
sol:`Distance : \\(2\\pi \\cdot ${R}\\text{ millions} \\approx ${dec(2*Math.PI*R,1)}\\) millions de km. Vitesse : \\(\\frac{${dec(2*Math.PI*R,1)} \\cdot 10^6}{${tm(h)}} \\approx ${tm(v)}\\) km/h.`};}},
{t:"Anecdote",titre:"Le pasteur Zeller retrouve le jour de la semaine",lien:"Multiples et diviseurs",ids:["multdiv"],need:["multdiv"],
txt:"Quel jour de la semaine êtes-vous né ? En 1882, le pasteur allemand Christian Zeller publie une formule qui le calcule pour n'importe quelle date, à partir de restes de divisions par 7. L'idée de base est simple : les jours de la semaine reviennent tous les 7 jours, donc seul le reste de la division par 7 compte. Une année ordinaire de 365 jours, c'est 52 semaines et 1 jour : le même jour tombe un jour de la semaine plus tard l'année suivante.",
fig:()=>svg(300,90,`${["L","M","M","J","V","S","D"].map((d,i)=>`<circle cx="${45+i*35}" cy="45" r="15" class="${i===2?"f-fill2":"f-soft"}" stroke="currentColor"/>${T(45+i*35,50,d,'style="font-size:13px"')}`).join("")}<path d="M45 68 Q150 95 255 68" fill="none" class="f-accent" stroke-dasharray="4 3"/>`,"les sept jours de la semaine qui reviennent"),
ex:()=>{const J=["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"],d0=ri(0,6);let n,k;do{n=ri(9,200);k=(d0+n)%7;}while(n%7===0||k===0);
return{q:`Aujourd'hui, c'est ${J[d0]}. Quel jour serons-nous dans ${n} jours ? Donne son numéro (lundi = 1, mardi = 2, …, dimanche = 7).`,value:k+1,
sol:`\\(${n} = 7 \\cdot ${Math.floor(n/ 7)} + ${n%7}\\) : les semaines entières ne changent rien, on avance de ${n%7} jour${n%7>1?"s":""} à partir du ${J[d0]}. Ce sera un ${J[k]}, le n° ${k+1}.`};}},
{t:"Anecdote",titre:"Gauss et le grand triangle des montagnes",lien:"Angles du triangle",ids:["angtri"],need:["angtri"],
txt:"Chargé de cartographier le royaume de Hanovre, Gauss invente en 1821 l'héliotrope, un miroir qui renvoie la lumière du Soleil à plus de 100 km pour viser une station lointaine. Il mesure ainsi les angles d'un immense triangle formé par trois sommets, le Hoher Hagen, le Brocken et l'Inselsberg. On raconte qu'il voulait vérifier si la somme des angles valait bien 180°, même à si grande échelle. Aux erreurs de mesure près, c'était le cas.",
fig:()=>svg(300,110,`<polygon points="50,95 150,15 260,90" fill="none" class="f-accent" style="stroke-width:2"/>${[[50,95],[150,15],[260,90]].map(([x,y])=>`<path d="M${x-14} ${y+8} L${x} ${y-6} L${x+14} ${y+8} Z" class="f-soft" stroke="currentColor"/>`).join("")}<circle cx="150" cy="15" r="4" class="f-fill2"/>`,"trois sommets reliés en triangle"),
ex:()=>{let a,b;do{a=ri(30,85);b=ri(30,85);}while(a+b>150);const v=180-a-b;
return{q:`Dans le triangle de Gauss, on mesure deux angles : ${a}° et ${b}°. Combien devrait mesurer le troisième si la somme vaut 180° ?`,value:v,
sol:`\\(180^\\circ - ${a}^\\circ - ${b}^\\circ = ${v}^\\circ\\).`};}},
{t:"Anecdote",titre:"1880 : la folie du taquin",lien:"Dénombrement",ids:["arith"],
txt:"En 1880, un petit casse-tête rend fous les Américains, puis les Européens : le taquin, 15 carreaux numérotés qui glissent dans une boîte de 4 × 4 cases. On le vend mélangé, il faut remettre les nombres dans l'ordre. Le célèbre inventeur d'énigmes Sam Loyd prétendra plus tard avoir offert une forte récompense à qui échangerait seulement le 14 et le 15. Personne ne pouvait gagner : dès 1879, deux mathématiciens avaient démontré que la moitié des positions sont impossibles à résoudre.",
fig:()=>svg(300,120,`<g transform="translate(95 5)"><rect x="0" y="0" width="110" height="110" rx="6" class="f-soft" stroke="currentColor"/>${Array.from({length:15},(_,i)=>{const n=i===13?15:i===14?14:i+1;return`<rect x="${5+(i%4)*26}" y="${5+Math.floor(i/ 4)*26}" width="24" height="24" rx="3" class="${n>=14?"f-accent":"f-fill2"}" ${n>=14?'style="opacity:.6"':""} stroke="currentColor" stroke-width="0.6"/>${T(17+(i%4)*26,22+Math.floor(i/ 4)*26,n,'style="font-size:11px"')}`;}).join("")}</g>`,"un taquin avec le 14 et le 15 inversés"),
ex:()=>{const n=pk([3,4,5]);let f=1;for(let i=2;i<=n;i++)f*=i;
return{q:`On range ${n} jetons numérotés dans ${n} cases, un par case. Combien d'ordres différents existe-t-il ?`,value:f,
sol:`${n} choix pour la 1re case, ${n-1} pour la 2e… : \\(${Array.from({length:n},(_,i)=>n-i).join(" \\cdot ")} = ${f}\\). Au taquin, seule la moitié des ordres peut être atteinte en faisant glisser les carreaux.`};}},




{t:"Anecdote",titre:"La table de Pythagore… qui n'est pas de Pythagore",lien:"Calcul",ids:["arith"],
txt:"En français, on appelle souvent la table de multiplication « table de Pythagore ». Pourtant, rien ne prouve que Pythagore l'ait inventée ! Le nom vient de textes du Moyen Âge, qui attribuaient volontiers aux pythagoriciens tout ce qui touchait aux nombres. Cette table de 10 × 10 cases cache de jolies propriétés : elle est symétrique par rapport à sa diagonale, car 3 × 7 = 7 × 3, et sa diagonale contient les carrés 1, 4, 9, 16…",
fig:()=>svg(300,120,`<g transform="translate(95 5)">${Array.from({length:36},(_,i)=>{const r=Math.floor(i/ 6)+1,c=(i%6)+1;return`<rect x="${(c-1)*18}" y="${(r-1)*18}" width="18" height="18" class="${r===c?"f-fill2":"f-soft"}" stroke="currentColor" stroke-width="0.4"/>${T((c-1)*18+9,(r-1)*18+13,r*c,'style="font-size:8px"')}`;}).join("")}</g>`,"le début de la table de multiplication, avec sa diagonale de carrés"),
ex:()=>{const n=pk([4,5,6,8,10,12]),v=(n*(n+1))/ 2;
return{q:`Une table de multiplication de ${n} × ${n} cases est symétrique : 3 × 7 et 7 × 3 donnent le même produit. Combien de cases faut-il calculer au minimum, diagonale comprise, pour la remplir entièrement ?`,value:v,
sol:`La diagonale (${n} cases) plus la moitié des autres : \\(${n} + \\frac{${n*n} - ${n}}{2} = ${n} + ${(n*n-n)/ 2} = ${v}\\) cases.`};}},
{t:"Anecdote",titre:"Des dés à 20 faces il y a 2'000 ans",lien:"Solides",ids:["solides"],need:["solides"],
txt:"Les dés à 20 faces des jeux de rôle ne sont pas une invention moderne : des musées conservent des icosaèdres en pierre ou en verre, venus d'Égypte à l'époque des Ptolémées et des Romains, il y a environ 2'000 ans, avec une lettre grecque sur chaque face. Servaient-ils à jouer, à prédire l'avenir ? On ne le sait pas vraiment. L'icosaèdre a 20 faces triangulaires, et ses sommets, ses arêtes et ses faces vérifient la relation d'Euler : S − A + F = 2.",
fig:()=>{const P=Array.from({length:5},(_,i)=>{const a=-Math.PI/ 2+(2*Math.PI*i)/ 5;return[150+48*Math.cos(a),58+48*Math.sin(a)];}),Q=Array.from({length:5},(_,i)=>{const a=Math.PI/ 2+(2*Math.PI*i)/ 5;return[150+24*Math.cos(a),58+24*Math.sin(a)];}),f=(p)=>p.map((c)=>c.toFixed(1)).join(",");
return svg(300,115,`<polygon points="${P.map(f).join(" ")}" class="f-soft" stroke="currentColor"/><polygon points="${Q.map(f).join(" ")}" class="f-fill2" stroke="currentColor"/>${P.map((p,i)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${Q[(i+2)%5][0].toFixed(1)}" y2="${Q[(i+2)%5][1].toFixed(1)}" class="f-line"/><line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${Q[(i+3)%5][0].toFixed(1)}" y2="${Q[(i+3)%5][1].toFixed(1)}" class="f-line"/>`).join("")}`,"un dé à 20 faces");},
ex:()=>{const[nom,F,A]=pk([["l'icosaèdre",20,30],["le dodécaèdre",12,30],["l'octaèdre",8,12],["le cube",6,12]]),v=2-F+A;
return{q:`${nom[0].toUpperCase()+nom.slice(1)} a ${F} faces et ${A} arêtes. Avec la relation d'Euler S − A + F = 2, combien a-t-il de sommets ?`,value:v,
sol:`\\(S = 2 + A - F = 2 + ${A} - ${F} = ${v}\\) sommets.`};}},
{t:"Anecdote",titre:"Mesurer un puits avec une pierre et un chronomètre",lien:"Formules",ids:["formule","f2"],need:["formule"],
txt:"En 1638, Galilée publie sa loi de la chute des corps : la distance parcourue par un objet qui tombe grandit comme le carré du temps. En 2 secondes, il tombe 4 fois plus loin qu'en 1 seconde, pas 2 fois. Sur Terre, sans tenir compte de l'air, la distance vaut environ 4,9 · t² mètres, t en secondes. D'où une astuce de randonneur : lâcher un caillou dans un puits ou du haut d'une falaise, compter les secondes jusqu'au bruit, et en déduire la profondeur.",
fig:()=>svg(300,120,`<rect x="110" y="10" width="80" height="105" class="f-soft" stroke="currentColor"/><rect x="118" y="10" width="64" height="105" fill="#fff" stroke="currentColor" stroke-width="0.6"/>${[1,2,3].map((t)=>`<circle cx="150" cy="${14+9*t*t}" r="5" class="f-accent" style="opacity:${(0.4+t*0.2).toFixed(1)}"/>${T(212,18+9*t*t,"t = "+t+" s",'style="font-size:10px"')}`).join("")}<circle cx="150" cy="14" r="5" class="f-txt"/>`,"une pierre qui tombe de plus en plus vite"),
ex:()=>{const t=pk([1.5,2,2.5,3,4]),v=r2(4.9*t*t,1);
return{q:`Un caillou lâché dans un puits touche le fond au bout de ${dec(t,1)} s. Avec d = 4,9 · t², quelle est la profondeur du puits, en m ? (au dixième, sans tenir compte du temps de remontée du son)`,value:v,
sol:`\\(d = 4{,}9 \\cdot ${dec(t,1)}^2 = 4{,}9 \\cdot ${dec(t*t,2)} \\approx ${dec(v,1)}\\) m.`};}},
];



const IDS=[["eq1","probeq"],["eq1","eq2","eq2disc"],["fracadd","fracmul"],["rel"],["prio","valnum"],["disque"],
["prop","angles","disque"],["thales","simil","echelle"],["valnum","reduire","distrib"],["pyth"],["arith"],["vol","volcone"],
["cart","affine","droites"],["fimg","affine"],[],["prio"],["puiss","sci"],["vitesse","gquot"],["arith"],["puiss"],
["valnum","prio"],["eq1","fracadd","probeq"],["puiss","sci","log","expo"],["proba"],["polyreg","simil"],["puiss"],
["vitesse","gquot"],["disque","fracadd"],["fracmul","prop"],["pct","diagr","stats"],["echelle","sci"],["prio","eq3"],
["puiss"],["puiss","sci"],["puiss"],
["fracadd","vitesse"],["eq1","valnum"],["valnum","eq2"],["puiss","sci"],["pct","expo"],["pct","stats"]];
HISTOIRE.forEach((H,i)=>(H.ids=H.ids||IDS[i]||[]));




const PLUS={
"Le signe « = » a été inventé en 1557":{
plus:()=>{const x=ri(8,20),P=14*x+15,k=ri(3,8),N=P+k*x;
return{intro:`Un étudiant lit <i>The Whetstone of Witte</i>. Le premier jour, il lit 15 pages de plus que d'habitude, puis chaque jour le même nombre \\(x\\) de pages. Au bout de 14 jours, il a lu ${P} pages (on compte le premier jour : \\(14x + 15 = ${P}\\)).`,
steps:[{q:"Combien de pages lit-il un jour ordinaire ?",value:x,sol:`\\(14x = ${P} - 15 = ${P-15}\\), donc \\(x = ${P-15} \\div 14 = ${x}\\).`},
{q:`Le livre a ${N} pages. Combien de jours ordinaires lui faut-il encore pour le finir ?`,value:k,sol:`Il reste \\(${N} - ${P} = ${N-P}\\) pages, soit \\(${N-P} \\div ${x} = ${k}\\) jours.`}]};}},
"Al-Khwârizmî, qui a donné son nom à l'algorithme":{
plus:()=>{const b=pk([4,6,8,12,14]),x=ri(2,9),c=x*x+b*x,h=b/ 2;
return{intro:`À la manière d'al-Khwârizmî, résous \\(x^2 + ${b}x = ${c}\\) (avec \\(x\\) positif) en complétant le carré : on colle quatre rectangles de largeur \\(${h} \\div 2\\)… ou, plus simplement, on ajoute le carré de \\(${b} \\div 2 = ${h}\\).`,
steps:[{q:`Aire du grand carré complété : \\(${c} + ${h}^2\\) = ?`,value:c+h*h,sol:`\\(${c} + ${h*h} = ${c+h*h}\\).`},
{q:"Côté du grand carré ?",value:x+h,sol:`\\(\\sqrt{${c+h*h}} = ${x+h}\\) ; c'est \\(x + ${h}\\).`},
{q:"Que vaut \\(x\\) ?",value:x,sol:`\\(x = ${x+h} - ${h} = ${x}\\). Vérification : \\(${x*x} + ${b*x} = ${c}\\).`}]};},
expert:()=>{const b=pk([3,5,7,9]),c=pk([11,13,17,19,23]),x=-b/ 2+Math.sqrt(b*b/ 4+c);
return{intro:`Al-Khwârizmî ne traitait que des cas « qui tombent juste ». Résous \\(x^2 + ${b}x = ${c}\\) (\\(x > 0\\)) avec sa méthode, puis vérifie par la formule du second degré.`,
steps:[{q:`On complète le carré : \\((x + ${dec(b/ 2,1)})^2 = ${c} + ${dec(b/ 2,1)}^2\\). Que vaut le membre de droite ?`,value:c+b*b/ 4,sol:`\\(${c} + ${dec(b*b/ 4)} = ${dec(c+b*b/ 4)}\\).`},
{q:"Solution positive \\(x\\), au centième ?",value:x,round:0.01,sol:`\\(x = -${dec(b/ 2,1)} + \\sqrt{${dec(c+b*b/ 4)}} \\approx ${dec(x)}\\). (Formule : \\(\\Delta = ${b*b+4*c}\\), \\(x = \\frac{-${b} + \\sqrt{${b*b+4*c}}}{2}\\).)`}]};}},
"Les fractions des scribes égyptiens":{
plus:()=>{const[a,b,m,p]=pk([[4,5,4,20],[7,8,3,24],[9,10,3,15],[11,12,3,12],[13,15,3,30]]);
return{intro:`Méthode des scribes (dite « gloutonne ») pour \\(\\dfrac{${a}}{${b}}\\) : on enlève la plus grande fraction de numérateur 1 possible, ici \\(\\dfrac{1}{2}\\), puis on recommence avec le reste.`,
steps:[{q:`Reste : \\(\\dfrac{${a}}{${b}} - \\dfrac{1}{2}\\) = ? (fraction ou décimal)`,value:a/ b-1/ 2,sol:(()=>{const g=(x,y)=>(y?g(y,x%y):x),n=2*a-b,d=2*b,k=g(n,d);return`\\(\\dfrac{${a}}{${b}} - \\dfrac{1}{2} = \\dfrac{${n}}{${d}}${k>1?" = \\dfrac{"+n/ k+"}{"+d/ k+"}":""}\\).`;})()},
{q:"Plus grande fraction \\(\\dfrac{1}{m}\\) qui ne dépasse pas ce reste : \\(m\\) = ?",value:m,sol:`\\(\\dfrac{1}{${m}} \\approx ${dec(1/ m,3)}\\) ne dépasse pas le reste \\(\\approx ${dec(a/ b-0.5,3)}\\), mais \\(\\dfrac{1}{${m-1}}\\) le dépasse.`},
{q:"Ce qui reste encore est une fraction \\(\\dfrac{1}{p}\\). Que vaut \\(p\\) ?",value:p,sol:`\\(\\dfrac{${a}}{${b}} = \\dfrac{1}{2} + \\dfrac{1}{${m}} + \\dfrac{1}{${p}}\\).`}]};}},
"Le zéro devient un nombre":{
plus:()=>{const a=ri(25,60),b=ri(6,a-8),c=ri(4,12);
return{intro:`Un marchand de Brahmagupta a une dette de ${a} pièces. Il gagne une fortune de ${b} pièces, puis contracte trois nouvelles dettes de ${c} pièces chacune.`,
steps:[{q:"Sa situation après le gain (nombre relatif) ?",value:b-a,sol:`\\(-${a} + ${b} = ${b-a}\\) : encore une dette.`},
{q:"Sa situation à la fin ?",value:b-a-3*c,sol:`\\(${b-a} + 3 \\cdot (-${c}) = ${b-a-3*c}\\).`},
{q:"Combien doit-il gagner pour revenir exactement à zéro ?",value:a-b+3*c,sol:`\\(${b-a-3*c} + ${a-b+3*c} = 0\\).`}]};}},
"Fibonacci et les chiffres « arabes »":{
plus:()=>{const a=ri(2,7),b=ri(3,9),x=ri(3,9),T=3*2+5*x;
return{intro:`Dans une suite « de Fibonacci », chaque terme est la somme des deux précédents. Celle-ci commence par ${a} et ${b}.`,
steps:[{q:"Que vaut le 6<sup>e</sup> terme ?",value:3*a+5*b,sol:`${a}, ${b}, ${a+b}, ${a+2*b}, ${2*a+3*b}, ${3*a+5*b}.`},
{q:`Une autre suite commence par 2 et \\(x\\), et son 6<sup>e</sup> terme vaut ${T}. Que vaut \\(x\\) ?`,value:x,sol:`Termes : \\(2,\\ x,\\ 2 + x,\\ 2 + 2x,\\ 4 + 3x,\\ 6 + 5x\\). \\(6 + 5x = ${T}\\), donc \\(x = ${x}\\).`}]};},
expert:()=>({intro:"Le quotient de deux termes consécutifs de la suite de Fibonacci (1, 1, 2, 3, 5, 8…) se rapproche du nombre d'or \\(\\varphi = \\frac{1 + \\sqrt{5}}{2}\\).",
steps:[{q:"\\(F_{12} \\div F_{11} = 144 \\div 89\\), au millième ?",value:144/ 89,round:0.001,sol:"\\(144 \\div 89 \\approx 1{,}618\\), comme \\(\\varphi \\approx 1{,}618\\)."},
{q:"Formule de Binet : \\(F_n\\) est l'entier le plus proche de \\(\\frac{\\varphi^n}{\\sqrt 5}\\). Calcule \\(\\frac{\\varphi^{20}}{\\sqrt 5}\\) à l'unité.",value:Math.pow((1+Math.sqrt(5))/ 2,20)/ Math.sqrt(5),round:1,sol:"\\(\\approx 6\\,765\\) : c'est \\(F_{20}\\)."}]})},
"Archimède encadre π":{
plus:()=>{const k=pk([2,3,5,7,10]),r=7*k;
return{intro:"Archimède a montré que \\(3 + \\frac{10}{71} < \\pi < 3 + \\frac{1}{7}\\). La borne \\(\\frac{22}{7}\\) a servi pendant des siècles.",
steps:[{q:"\\(3 + \\frac{1}{7}\\) au millième ?",value:22/ 7,round:0.001,sol:"\\(\\frac{22}{7} \\approx 3{,}143\\)."},
{q:"\\(3 + \\frac{10}{71}\\) au millième ?",value:3+10/ 71,round:0.001,sol:"\\(\\frac{223}{71} \\approx 3{,}141\\) : π est coincé entre les deux."},
{q:`Avec \\(\\pi \\approx \\frac{22}{7}\\), longueur d'une piste circulaire de rayon ${r} m (en m) ?`,value:2*r*22/ 7,sol:`\\(2 \\cdot ${r} \\cdot \\frac{22}{7} = ${2*r*22/ 7}\\) m.`}]};},
expert:()=>({intro:"Le périmètre d'un polygone régulier à \\(n\\) côtés inscrit dans un cercle de diamètre 1 vaut \\(n \\sin\\left(\\frac{180°}{n}\\right)\\) : il approche π par en dessous. Archimède est allé jusqu'à 96 côtés.",
steps:[{q:"Pour \\(n = 12\\), au millième ?",value:12*Math.sin(Math.PI/ 12),round:0.001,sol:"\\(12 \\sin 15° \\approx 3{,}106\\)."},
{q:"Pour \\(n = 96\\), au millième ?",value:96*Math.sin(Math.PI/ 96),round:0.001,sol:"\\(96 \\sin 1{,}875° \\approx 3{,}141\\) : la borne inférieure d'Archimède."}]})},
"Ératosthène mesure la Terre":{
plus:()=>{const[a,d]=pk([[7.2,800],[9,1000],[4.5,500],[6,650],[12,1300]]),C=d*360/ a;
return{intro:`Refais le calcul d'Ératosthène avec d'autres mesures : entre deux villes sur le même méridien, distantes de ${mil(d)} km, les rayons du Soleil font un écart de \\(${dec(a,1)}°\\).`,
steps:[{q:`Combien de fois \\(${dec(a,1)}°\\) dans 360° ?`,value:360/ a,sol:`\\(360 \\div ${dec(a,1)} = ${360/ a}\\).`},
{q:"Circonférence de la Terre (en km) ?",value:C,sol:`\\(${360/ a} \\cdot ${tm(d)} = ${tm(C)}\\) km.`},
{q:"Rayon de la Terre (en km, à l'unité) ?",value:C/(2*Math.PI),round:1,sol:`\\(r = \\frac{${tm(C)}}{2\\pi} \\approx ${tm(Math.round(C/(2*Math.PI)))}\\) km.`}]};},
expert:()=>{const h=pk([2,50,300,828]),R=6371,dH=Math.sqrt(2*R*h/ 1000+(h/ 1000)**2);
return{intro:`Rayon de la Terre : 6\\,371 km. Une personne dont les yeux sont à ${h} m d'altitude regarde l'horizon : la ligne de visée est tangente à la Terre.`,
steps:[{q:"L'angle de 7,2° d'Ératosthène, en radians, au millième ?",value:7.2*Math.PI/ 180,round:0.001,sol:"\\(7{,}2 \\cdot \\frac{\\pi}{180} \\approx 0{,}126\\) rad."},
{q:`Distance jusqu'à l'horizon (en km, au dixième) ? Le triangle centre – œil – point de l'horizon est rectangle.`,value:dH,round:0.1,sol:`\\(d = \\sqrt{(R + h)^2 - R^2} \\approx \\sqrt{2Rh} \\approx ${dec(dH,1)}\\) km (avec \\(h = ${dec(h/ 1000,3)}\\) km).`}]};}},
"Thalès et la hauteur de la pyramide":{
plus:()=>{const[b,s]=pk([[2,3],[3,4],[1,2]]);let o;do o=ri(10,60);while((115+o)%s);const L=115+o,H=b*L/ s;
return{intro:`La pyramide de Khéops a une base carrée de 230 m de côté. Un bâton vertical de ${b} m a une ombre de ${s} m ; au même moment, l'ombre de la pyramide dépasse de la base de ${o} m.`,
steps:[{q:"Longueur de l'ombre mesurée depuis le centre de la pyramide (en m) ?",value:L,sol:`Demi-côté + ombre visible : \\(115 + ${o} = ${L}\\) m.`},
{q:"Hauteur de la pyramide (en m) ?",value:H,sol:`Même rapport hauteur / ombre : \\(H = ${L} \\cdot \\frac{${b}}{${s}} = ${dec(H,1)}\\) m.`}]};}},
"Le petit Gauss et la somme de 1 à 100":{
plus:()=>{const a=ri(11,30),b=ri(80,150),n=b-a+1,R=ri(12,25);
return{intro:`L'astuce de Gauss marche pour toute suite de nombres qui augmentent toujours de la même quantité : on additionne le premier et le dernier, on multiplie par le nombre de termes et on divise par 2.`,
steps:[{q:`Combien y a-t-il de nombres entiers de ${a} à ${b} (compris) ?`,value:n,sol:`\\(${b} - ${a} + 1 = ${n}\\).`},
{q:`Somme \\(${a} + ${a+1} + \\ldots + ${b}\\) ?`,value:n*(a+b)/ 2,sol:`\\(\\frac{(${a} + ${b}) \\cdot ${n}}{2} = ${tm(n*(a+b)/ 2)}\\).`},
{q:`Une pile de bûches : 1 en haut, une de plus à chaque rangée, ${R} rangées. Combien de bûches ?`,value:R*(R+1)/ 2,sol:`\\(1 + 2 + \\ldots + ${R} = \\frac{${R} \\cdot ${R+1}}{2} = ${R*(R+1)/ 2}\\).`}]};},
expert:()=>{const k=pk([7,9,11,13]),f=Math.ceil(100/ k)*k,l=Math.floor(1000/ k)*k,n=(l-f)/ k+1;
return{intro:`Somme de tous les multiples de ${k} compris entre 100 et 1\\,000 (suite arithmétique de raison ${k}).`,
steps:[{q:`Premier multiple de ${k} supérieur à 100 ?`,value:f,sol:`\\(${f} = ${k} \\cdot ${f/ k}\\).`},
{q:"Nombre de termes ?",value:n,sol:`Dernier : \\(${l}\\) ; \\(\\frac{${l} - ${f}}{${k}} + 1 = ${n}\\).`},
{q:"Somme ?",value:n*(f+l)/ 2,sol:`\\(\\frac{${n} \\cdot (${f} + ${l})}{2} = ${tm(n*(f+l)/ 2)}\\).`}]};}},
"Une tablette babylonienne et les triangles rectangles":{
plus:()=>{const p=ri(3,8),q=ri(2,p-1),a=p*p-q*q,b=2*p*q,c=p*p+q*q;
return{intro:`Une recette pour fabriquer des triangles rectangles à côtés entiers (connue des Babyloniens sous une autre forme) : avec deux entiers \\(p > q\\), on prend \\(a = p^2 - q^2\\), \\(b = 2pq\\), \\(c = p^2 + q^2\\). Ici \\(p = ${p}\\) et \\(q = ${q}\\).`,
steps:[{q:"\\(a\\) = ?",value:a,sol:`\\(${p*p} - ${q*q} = ${a}\\).`},{q:"\\(b\\) = ?",value:b,sol:`\\(2 \\cdot ${p} \\cdot ${q} = ${b}\\).`},
{q:"\\(c\\) (l'hypoténuse) = ?",value:c,sol:`\\(${c}\\). Vérification : \\(${a}^2 + ${b}^2 = ${a*a+b*b} = ${c}^2\\).`}]};},
expert:()=>{const N=pk([10,11,13,14,17,19,23,29,31]),x0=Math.floor(Math.sqrt(N))+0.5,x1=(x0+N/ x0)/ 2,x2=(x1+N/ x1)/ 2;
return{intro:`Les Babyloniens calculaient les racines carrées par une méthode (dite de Héron) : si \\(x\\) approche \\(\\sqrt{${N}}\\), alors \\(\\frac{1}{2}\\left(x + \\frac{${N}}{x}\\right)\\) l'approche encore mieux. Départ : \\(x_0 = ${dec(x0,1)}\\).`,
steps:[{q:"\\(x_1\\) au millième ?",value:x1,round:0.001,sol:`\\(\\frac{1}{2}\\left(${dec(x0,1)} + \\frac{${N}}{${dec(x0,1)}}\\right) \\approx ${dec(x1,3)}\\).`},
{q:"\\(x_2\\) au millième ?",value:x2,round:0.001,sol:`\\(\\approx ${dec(x2,3)}\\), alors que \\(\\sqrt{${N}} \\approx ${dec(Math.sqrt(N),4)}\\) : deux étapes suffisent.`}]};}},
"Sophie Germain, alias « Monsieur Le Blanc »":{
plus:()=>({intro:"Un nombre premier \\(p\\) est « de Sophie Germain » si \\(2p + 1\\) est aussi premier.",
steps:[{q:"Parmi 2, 3, 5, 7, 11 et 13, combien sont des nombres de Sophie Germain ?",value:4,sol:"2 (→ 5), 3 (→ 7), 5 (→ 11), 11 (→ 23) ; mais 7 → 15 et 13 → 27 ne sont pas premiers."},
{q:"Plus petit nombre de Sophie Germain plus grand que 11 ?",value:23,sol:"13 → 27, 17 → 35, 19 → 39 : non ; 23 → 47 : oui."},
{q:"Chaîne : 2 → 5 → 11 → 23 → 47 → … (on fait chaque fois \\(2p + 1\\)). Combien de nombres premiers d'affilée avant le premier nombre non premier ?",value:5,sol:"2, 5, 11, 23, 47 sont premiers ; \\(2 \\cdot 47 + 1 = 95 = 5 \\cdot 19\\) ne l'est pas."}]})},
"Descartes met la géométrie en équations":{
plus:()=>{let m,h;do{m=pk([-3,-2,2,3,4]);h=ri(-6,6);}while(!h);const x1=ri(-3,0),x2=ri(2,5);
return{intro:`Une droite passe par \\(A(${x1}\\,;\\,${m*x1+h})\\) et \\(B(${x2}\\,;\\,${m*x2+h})\\).`,
steps:[{q:"Sa pente ?",value:m,sol:`\\(\\frac{${m*x2+h} - (${m*x1+h})}{${x2} - (${x1})} = \\frac{${m*(x2-x1)}}{${x2-x1}} = ${m}\\).`},
{q:"Son ordonnée à l'origine ?",value:h,sol:`\\(${m*x2+h} = ${m} \\cdot ${x2} + h\\), donc \\(h = ${h}\\) : \\(y = ${m}x ${h<0?"-":"+"} ${Math.abs(h)}\\).`},
{q:"Abscisse du point où elle coupe l'axe des \\(x\\) (fraction ou décimal) ?",value:-h/ m,sol:`\\(${m}x ${h<0?"-":"+"} ${Math.abs(h)} = 0 \\iff x = ${(-h/ m)%1?"\\frac{"+-h+"}{"+m+"}":-h/ m}\\).`}]};},
expert:()=>{const[lab,pts]=pk([["y = x + 1",[[3,4],[-4,-3]]],["y = x - 1",[[4,3],[-3,-4]]],["y = 7 - x",[[3,4],[4,3]]],["y = -x - 1",[[3,-4],[-4,3]]]]),P=pts[0][0]>pts[1][0]?pts[0]:pts[1],D=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]);
return{intro:`Grâce à Descartes, couper un cercle par une droite devient un calcul. Cercle \\(x^2 + y^2 = 25\\), droite \\(${lab}\\).`,
steps:[{q:"On remplace \\(y\\) dans l'équation du cercle. Plus grande abscisse d'un point d'intersection ?",value:P[0],sol:`On obtient une équation du second degré dont les solutions sont \\(${pts[0][0]}\\) et \\(${pts[1][0]}\\).`},
{q:"Son ordonnée ?",value:P[1],sol:`\\(y = ${P[1]}\\) ; vérification : \\(${P[0]*P[0]} + ${P[1]*P[1]} = 25\\).`},
{q:"Longueur de la corde entre les deux points d'intersection (au centième) ?",value:D,round:0.01,sol:`\\(\\sqrt{${(pts[0][0]-pts[1][0])**2} + ${(pts[0][1]-pts[1][1])**2}} \\approx ${dec(D)}\\).`}]};}},
"Leonhard Euler, le Bâlois prolifique":{
plus:()=>{const n=ri(5,12),py=pk([true,false]),S=py?n+1:2*n,A=py?2*n:3*n,F=py?n+1:n+2,nom=py?"une pyramide":"un prisme";
return{intro:`Relation d'Euler pour un polyèdre : \\(S - A + F = 2\\) (sommets, arêtes, faces). On étudie ${nom} dont la base a ${n} côtés.`,
steps:[{q:"Nombre de sommets \\(S\\) ?",value:S,sol:py?`${n} à la base + 1 sommet : ${S}.`:`${n} en bas + ${n} en haut : ${S}.`},
{q:"Nombre d'arêtes \\(A\\) ?",value:A,sol:py?`${n} à la base + ${n} vers le sommet : ${A}.`:`${n} en bas, ${n} en haut, ${n} verticales : ${A}.`},
{q:"Nombre de faces \\(F\\) (déduis-le de la relation d'Euler) ?",value:F,sol:`\\(F = 2 - S + A = 2 - ${S} + ${A} = ${F}\\).`}]};},
expert:()=>({intro:"Euler a nommé le nombre \\(e\\). On place 1 unité (franc ou euro) à 100 % d'intérêt par an, avec des intérêts composés \\(n\\) fois par an : on obtient \\(\\left(1 + \\frac{1}{n}\\right)^n\\) francs après un an.",
steps:[{q:"Avec des intérêts mensuels (\\(n = 12\\)), au millième ?",value:Math.pow(1+1/ 12,12),round:0.001,sol:"\\((1 + \\frac{1}{12})^{12} \\approx 2{,}613\\)."},
{q:"Avec des intérêts quotidiens (\\(n = 365\\)), au millième ?",value:Math.pow(1+1/ 365,365),round:0.001,sol:"\\(\\approx 2{,}715\\) : on se rapproche de \\(e \\approx 2{,}718\\)."}]})},
"Les sept ponts de Königsberg":{
plus:()=>({intro:"Euler compte, pour chaque morceau de terre, le nombre de ponts qui en partent (son « degré »). À Königsberg : 5, 3, 3 et 3.",
steps:[{q:"Somme des degrés ?",value:14,sol:"\\(5 + 3 + 3 + 3 = 14\\) : le double du nombre de ponts (chaque pont est compté deux fois)."},
{q:"Une promenade qui revient à son point de départ en passant une fois par chaque pont exige que tous les degrés soient pairs. Combien de ponts faut-il ajouter au minimum ?",value:2,sol:"Quatre degrés impairs ; chaque nouveau pont rend pairs deux degrés : il en faut 2."}]})},
"La Pascaline, une calculatrice de 1642":{
plus:()=>{const N=ri(40000,99999),M=ri(10000,N-5000),c=99999-M;
return{intro:`La Pascaline ne savait qu'additionner. Pour calculer \\(${tm(N)} - ${tm(M)}\\), on utilise le « complément à 9 » : on remplace chaque chiffre de \\(${tm(M)}\\) par 9 moins ce chiffre.`,
steps:[{q:`Complément à 9 de \\(${tm(M)}\\) ?`,value:c,sol:`\\(99\\,999 - ${tm(M)} = ${tm(c)}\\).`},
{q:`\\(${tm(N)} + ${tm(c)}\\) = ?`,value:N+c,sol:`\\(${tm(N+c)}\\).`},
{q:"On enlève le 1 de tête (100'000) et on ajoute 1. Résultat ?",value:N-M,sol:`\\(${tm(N+c)} - 100\\,000 + 1 = ${tm(N-M)} = ${tm(N)} - ${tm(M)}\\).`}]};}},
"Les Mayas comptaient en base 20":{
plus:()=>{const a=ri(2,9),b=ri(2,19),c=ri(2,19),N=ri(900,7900);
return{intro:"En base 20, les positions valent 1, 20, 400 (= 20 · 20)…",
steps:[{q:`Nombre écrit avec ${a} au niveau des 400, ${b} au niveau des 20 et ${c} au niveau des unités ?`,value:400*a+20*b+c,sol:`\\(${a} \\cdot 400 + ${b} \\cdot 20 + ${c} = ${tm(400*a+20*b+c)}\\).`},
{q:`On écrit \\(${tm(N)}\\) en base 20. Combien au niveau des 400 ?`,value:Math.floor(N/ 400),sol:`\\(${tm(N)} = ${Math.floor(N/ 400)} \\cdot 400 + ${N%400}\\).`},
{q:"Et au niveau des 20 ?",value:Math.floor((N%400)/ 20),sol:`\\(${N%400} = ${Math.floor((N%400)/ 20)} \\cdot 20 + ${N%20}\\).`}]};}},
"Pourquoi 60 minutes dans une heure ?":{
plus:()=>{const h=ri(1,4),k=ri(2,19),m=3*k,d=ri(15,60),q=ri(2,6),am=9*q;
return{intro:"Heures, minutes, secondes : un héritage babylonien de la base 60. On convertit des durées « décimales ».",
steps:[{q:`Un trajet dure \\(${dec(h+m/ 60)}\\) h. Combien de minutes en plus des ${h} heures ?`,value:m,sol:`\\(${dec(m/ 60)} \\cdot 60 = ${m}\\) min.`},
{q:`Un angle de \\(${dec(d+am/ 60)}°\\) : combien de minutes d'angle en plus des ${d}° ?`,value:am,sol:`\\(${dec(am/ 60)} \\cdot 60 = ${am}'\\).`},
{q:`Durée de ${h} h ${m} min en secondes ?`,value:h*3600+m*60,sol:`\\(${h} \\cdot 3\\,600 + ${m} \\cdot 60 = ${tm(h*3600+m*60)}\\) s.`}]};}},
"Euclide : les nombres premiers ne s'arrêtent jamais":{
plus:()=>({intro:"L'idée d'Euclide : multiplier des nombres premiers et ajouter 1 donne un nombre qui n'est divisible par aucun d'eux.",
steps:[{q:"\\(2 \\cdot 3 \\cdot 5 \\cdot 7 + 1\\) = ?",value:211,sol:"\\(210 + 1 = 211\\), qui est premier."},
{q:"\\(2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1\\) = ?",value:30031,sol:"\\(30\\,030 + 1 = 30\\,031\\)."},
{q:"Attention : \\(30\\,031\\) n'est pas premier, il est divisible par 59. Quel est l'autre facteur ?",value:509,sol:"\\(30\\,031 = 59 \\cdot 509\\) : deux nombres premiers absents de la liste de départ. L'argument tient toujours !"}]})},
"Ramanujan et le taxi 1729":{
plus:()=>({intro:"1729 est le plus petit nombre qui s'écrit de deux façons comme somme de deux cubes : \\(1^3 + 12^3 = 9^3 + 10^3\\). Le suivant est 4104.",
steps:[{q:"\\(12^3\\) = ?",value:1728,sol:"\\(12 \\cdot 12 \\cdot 12 = 1\\,728\\), et \\(1 + 1\\,728 = 1\\,729\\)."},
{q:"\\(4\\,104 = 2^3 + a^3\\) : que vaut \\(a\\) ?",value:16,sol:"\\(4\\,104 - 8 = 4\\,096 = 16^3\\)."},
{q:"\\(4\\,104 = 9^3 + b^3\\) : que vaut \\(b\\) ?",value:15,sol:"\\(4\\,104 - 729 = 3\\,375 = 15^3\\)."}]})},
"Ada Lovelace, première programmeuse":{
plus:()=>{const n=ri(6,12);let T;do T=ri(150,600);while(Number.isInteger(Math.sqrt(T)));const nT=Math.floor(Math.sqrt(T))+1;
return{intro:"Un programme dans l'esprit de ceux d'Ada Lovelace : <code>s = 0 ; pour i de 1 à n : s = s + (2i − 1)</code>. Il additionne les \\(n\\) premiers nombres impairs.",
steps:[{q:`Valeur de <code>s</code> pour \\(n = ${n}\\) ?`,value:n*n,sol:`\\(1 + 3 + \\ldots + ${2*n-1} = ${n*n} = ${n}^2\\) : la somme des \\(n\\) premiers impairs vaut \\(n^2\\).`},
{q:`Plus petit \\(n\\) pour lequel <code>s</code> dépasse ${T} ?`,value:nT,sol:`\\(${nT-1}^2 = ${(nT-1)**2}\\) et \\(${nT}^2 = ${nT*nT}\\) : \\(n = ${nT}\\).`}]};}},
"L'âge de Diophante":{
plus:()=>{const[a,b,c,Y,x]=pk([[4,5,3,13,60],[6,4,3,18,72],[5,4,2,4,80],[8,6,2,15,72]]);
return{intro:`Une énigme à la manière de Diophante : « Il passa \\(\\frac{1}{${a}}\\) de sa vie dans l'enfance, \\(\\frac{1}{${b}}\\) dans la jeunesse, \\(\\frac{1}{${c}}\\) comme adulte, puis ${Y} ans de vieillesse. »`,
steps:[{q:`Quelle fraction de sa vie représentent les ${Y} ans de vieillesse ? (fraction)`,value:1-1/ a-1/ b-1/ c,sol:`\\(1 - \\frac{1}{${a}} - \\frac{1}{${b}} - \\frac{1}{${c}} = \\frac{${Y}}{${x}}\\) (après simplification si possible).`},
{q:"Âge à sa mort ?",value:x,sol:`\\(\\frac{${Y}}{${x}}\\,x = ${Y}\\) ⇒ \\(x = ${x}\\) ans.`}]};}},
"Napier transforme les multiplications en additions":{
plus:()=>{const a=ri(6,11),b=ri(5,9);
return{intro:`L'idée de Napier avec les puissances de 2 : \\(2^{${a}} = ${tm(2**a)}\\) et \\(2^{${b}} = ${2**b}\\). Multiplier, c'est additionner les exposants.`,
steps:[{q:`\\(${tm(2**a)} \\cdot ${2**b} = 2^{?}\\)`,value:a+b,sol:`\\(${a} + ${b} = ${a+b}\\).`},
{q:`Donc \\(${tm(2**a)} \\cdot ${2**b}\\) = ?`,value:2**(a+b),sol:`\\(2^{${a+b}} = ${tm(2**(a+b))}\\).`},
{q:`Et \\(${tm(2**a)} \\div ${2**b} = 2^{?}\\)`,value:a-b,sol:`Diviser, c'est soustraire les exposants : \\(${a} - ${b} = ${a-b}\\).`}]};},
expert:()=>({intro:"Les logarithmes donnent le nombre de chiffres d'un très grand nombre : \\(N\\) a \\(\\lfloor \\log N \\rfloor + 1\\) chiffres.",
steps:[{q:"\\(\\log(2^{64}) = 64 \\log 2\\), au centième ?",value:64*Math.log10(2),round:0.01,sol:"\\(64 \\cdot 0{,}30103 \\approx 19{,}27\\)."},
{q:"Combien de chiffres a \\(2^{64}\\) ?",value:20,sol:"\\(\\lfloor 19{,}27 \\rfloor + 1 = 20\\) chiffres (\\(2^{64} \\approx 1{,}8 \\cdot 10^{19}\\))."},
{q:"Plus petit \\(n\\) tel que \\(2^n\\) dépasse un milliard (\\(10^9\\)) ?",value:30,sol:"\\(n > \\frac{9}{\\log 2} \\approx 29{,}9\\), donc \\(n = 30\\)."}]})},
"Pascal et Fermat inventent les probabilités":{
plus:()=>{const[nb,pB]=pk([[2,1/ 4],[3,1/ 8]]),S=(nb===2?4:8)*ri(5,15);
return{intro:`Le « problème des partis » : une partie de pile ou face en plusieurs manches est interrompue. Au joueur A, il manque 1 manche gagnée ; au joueur B, il en manque ${nb}. La mise totale est de ${S} pistoles.`,
steps:[{q:"Probabilité que B gagne la partie si on l'avait continuée ?",value:pB,sol:`B doit gagner ${nb} manches d'affilée : \\(\\left(\\frac{1}{2}\\right)^${nb} = \\frac{1}{${1/ pB}}\\).`},
{q:"Part équitable de A (en pistoles) ?",value:S*(1-pB),sol:`\\(${S} \\cdot \\frac{${1/ pB-1}}{${1/ pB}} = ${S*(1-pB)}\\) pistoles (et ${S*pB} pour B).`}]};},
expert:()=>({intro:"Le chevalier de Méré pariait sur « au moins un 6 en 4 lancers d'un dé » et sur « au moins un double 6 en 24 lancers de deux dés ». Pascal a expliqué pourquoi il gagnait au premier jeu et perdait au second.",
steps:[{q:"\\(P(\\text{au moins un 6 en 4 lancers})\\), au millième ?",value:1-(5/ 6)**4,round:0.001,sol:"\\(1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0{,}518\\) : un peu plus d'une chance sur deux."},
{q:"\\(P(\\text{au moins un double 6 en 24 lancers})\\), au millième ?",value:1-(35/ 36)**24,round:0.001,sol:"\\(1 - \\left(\\frac{35}{36}\\right)^{24} \\approx 0{,}491\\) : moins d'une chance sur deux."},
{q:"Nombre minimal de lancers pour que « au moins un double 6 » ait plus d'une chance sur deux ?",value:25,sol:"\\(n > \\frac{\\ln 0{,}5}{\\ln(35/36)} \\approx 24{,}6\\), donc 25 lancers."}]})},
"Emmy Noether, la symétrie au cœur de la physique":{
plus:()=>{const n=pk([5,6,8,9,10,12]);
return{intro:`Un polygone régulier à ${n} côtés est superposable à lui-même par des rotations et des symétries axiales.`,
steps:[{q:"Nombre d'axes de symétrie ?",value:n,sol:`Un polygone régulier à \\(n\\) côtés a \\(n\\) axes : ici ${n}.`},
{q:"Plus petit angle de rotation (en degrés) qui le laisse inchangé ?",value:360/ n,sol:`\\(360 \\div ${n} = ${dec(360/ n,1)}°\\).`},
{q:"Nombre total de transformations qui le laissent inchangé (rotations, y compris celle de 0°, et symétries) ?",value:2*n,sol:`${n} rotations + ${n} symétries = ${2*n}.`}]};}},
"Alan Turing, la machine et le code secret":{
plus:()=>{const r=pk([3,4]),N=26**r;
return{intro:`Une machine Enigma simplifiée a ${r} rotors, chacun réglable sur 26 positions. Pour casser le code, on essaie les réglages un par un.`,
steps:[{q:"Nombre de réglages possibles ?",value:N,sol:`\\(26^${r} = ${tm(N)}\\).`},
{q:"À un essai par seconde, combien d'heures au maximum (au dixième) ?",value:N/ 3600,round:0.1,sol:`\\(${tm(N)} \\div 3\\,600 \\approx ${dec(N/ 3600,1)}\\) h. La machine de Turing testait de nombreux réglages en parallèle.`}]};}},
"Katherine Johnson, la calculatrice de la NASA":{
plus:()=>{const h=pk([300,350,400,420]),T=pk([90,92,95]),L=2*Math.PI*(6371+h);
return{intro:`Un satellite tourne à ${h} km au-dessus de la Terre (rayon 6\\,371 km) et fait un tour en ${T} minutes.`,
steps:[{q:"Longueur d'un tour (en km, à l'unité) ?",value:L,round:1,sol:`\\(2\\pi \\cdot ${tm(6371+h)} \\approx ${tm(Math.round(L))}\\) km.`},
{q:"Vitesse (en km/h, à la centaine près) ?",value:L/(T/ 60),round:100,sol:`\\(${tm(Math.round(L))} \\div \\frac{${T}}{60} \\approx ${tm(Math.round(L/(T/ 60)/ 100)*100)}\\) km/h.`}]};}},
"Zu Chongzhi et l'approximation 355/113":{
plus:()=>{const k=pk([2,3,4,5]),N=pk([50,100,200]);
return{intro:"Avec \\(\\pi \\approx \\frac{355}{113}\\), la circonférence d'un cercle de diamètre 113 vaut exactement 355.",
steps:[{q:`Circonférence d'une roue de diamètre ${113*k} cm (en cm) ?`,value:355*k,sol:`\\(${113*k} \\cdot \\frac{355}{113} = ${355*k}\\) cm.`},
{q:`Distance parcourue en ${N} tours (en m) ?`,value:3.55*k*N,sol:`\\(${N} \\cdot ${355*k} = ${tm(355*k*N)}\\) cm = ${dec(3.55*k*N,1)} m.`}]};}},
"Les pythagoriciens et la musique":{
plus:()=>{const L=pk([48,60,72,84,96]);
return{intro:`Une corde de ${L} cm donne une note. Les pythagoriciens raccourcissent la corde : \\(\\frac{2}{3}\\) de la longueur donne la quinte, \\(\\frac{3}{4}\\) la quarte, \\(\\frac{1}{2}\\) l'octave.`,
steps:[{q:"Longueur pour la quinte (en cm) ?",value:2*L/ 3,sol:`\\(\\frac{2}{3} \\cdot ${L} = ${2*L/ 3}\\) cm.`},
{q:"Longueur pour la quarte (en cm) ?",value:3*L/ 4,sol:`\\(\\frac{3}{4} \\cdot ${L} = ${3*L/ 4}\\) cm.`},
{q:"Une quinte, puis une quarte au-dessus : on prend \\(\\frac{3}{4}\\) de la longueur de la quinte. Longueur obtenue (en cm) ?",value:L/ 2,sol:`\\(\\frac{3}{4} \\cdot \\frac{2}{3} \\cdot ${L} = \\frac{1}{2} \\cdot ${L} = ${L/ 2}\\) cm : l'octave !`}]};},
expert:()=>({intro:"Le piano utilise la gamme tempérée : 12 demi-tons égaux dans une octave, chacun multipliant la fréquence par \\(2^{1/12}\\).",
steps:[{q:"\\(2^{1/12}\\) au dix-millième ?",value:2**(1/ 12),round:0.0001,sol:"\\(\\approx 1{,}0595\\)."},
{q:"Quinte tempérée (7 demi-tons) : \\(2^{7/12}\\) au millième ?",value:2**(7/ 12),round:0.001,sol:"\\(\\approx 1{,}498\\), presque la quinte pure \\(\\frac{3}{2}\\)."},
{q:"Le la vaut 440 Hz. Fréquence du mi une quinte tempérée au-dessus (en Hz, à l'unité) ?",value:440*2**(7/ 12),round:1,sol:"\\(440 \\cdot 2^{7/12} \\approx 659\\) Hz."}]})},
"Florence Nightingale, infirmière et statisticienne":{
plus:()=>{const N=50*ri(8,30),p=pk([60,64,68,72,76,80]),D=N*p/ 100;
return{intro:`Un mois de la guerre de Crimée (données inventées, ordres de grandeur réalistes) : ${N} soldats sont morts à l'hôpital, dont ${D} de maladies évitables.`,
steps:[{q:"Pourcentage de décès dus aux maladies évitables ?",value:p,sol:`\\(\\frac{${D}}{${N}} \\cdot 100 = ${p}\\,\\%\\).`},
{q:"Grâce à l'hygiène, le taux de mortalité à l'hôpital de Scutari est passé d'environ 42 % à 2 %. Baisse relative (en %, au dixième) ?",value:40/ 42*100,round:0.1,sol:"\\(\\frac{42 - 2}{42} \\cdot 100 \\approx 95{,}2\\,\\%\\)."}]};}},
"Le mètre, mesuré sur la Terre":{
plus:()=>{const[V,L]=typeof state!=="undefined"&&state&&state.profile&&state.profile.system==="FR"?["Paris",48.9]:["Genève",46.2];return{intro:"En 1791, le mètre est défini comme la dix-millionième partie du quart de méridien terrestre (du pôle Nord à l'équateur).",
steps:[{q:"Longueur du quart de méridien (en km) ?",value:10000,sol:"\\(10\\,000\\,000\\) m = \\(10\\,000\\) km."},
{q:"Longueur d'un degré de latitude (en km, au dixième) ?",value:40000/ 360,round:0.1,sol:"\\(40\\,000 \\div 360 \\approx 111{,}1\\) km."},
{q:V+" est à "+String(L).replace(".",",")+"° de latitude nord. Distance jusqu'au pôle Nord le long du méridien (en km, à la dizaine) ?",value:(90-L)*40000/ 360,round:10,sol:"\\((90 - "+String(L).replace(".","{,}")+") \\cdot 111{,}1 \\approx "+Math.round((90-L)*40000/ 3600)*10+"\\) km."}]};},
expert:()=>{const[V,L]=typeof state!=="undefined"&&state&&state.profile&&state.profile.system==="FR"?["Paris",48.9]:["Genève",46.2];return{intro:"La Terre fait un tour sur elle-même en 24 h. À l'équateur, un point parcourt 40'000 km par jour.",
steps:[{q:"Vitesse d'un point de l'équateur (km/h, à l'unité) ?",value:40000/ 24,round:1,sol:"\\(40\\,000 \\div 24 \\approx 1\\,667\\) km/h."},
{q:"À "+V+" (latitude "+String(L).replace(".",",")+"°), le cercle parcouru a un rayon multiplié par \\(\\cos "+String(L).replace(".","{,}")+"°\\). Vitesse (km/h, à l'unité) ?",value:40000/ 24*Math.cos(L*Math.PI/ 180),round:1,sol:"\\(1\\,666{,}7 \\cdot \\cos "+String(L).replace(".","{,}")+"° \\approx "+String(Math.round(40000/ 24*Math.cos(L*Math.PI/ 180))).replace(/\B(?=(\d{3})+(?!\d))/g,"\\,")+"\\) km/h."}]};}},
"Omar Khayyam, poète et calendrier":{
plus:()=>({intro:"L'année solaire dure environ 365,2422 jours. Le calendrier julien compte 365,25 jours en moyenne ; le calendrier grégorien (1582) supprime 3 années bissextiles tous les 400 ans.",
steps:[{q:"Décalage du calendrier julien par an (en jours) ?",value:0.0078,sol:"\\(365{,}25 - 365{,}2422 = 0{,}0078\\) jour."},
{q:"Au bout de combien d'années (à l'unité) le décalage atteint-il un jour ?",value:1/ 0.0078,round:1,sol:"\\(1 \\div 0{,}0078 \\approx 128\\) ans."},
{q:"Combien d'années bissextiles en 400 ans dans le calendrier grégorien ?",value:97,sol:"\\(100 - 3 = 97\\) : la moyenne vaut \\(365 + \\frac{97}{400} = 365{,}2425\\) jours."}]})},
"Le dernier théorème de Fermat":{
plus:()=>({intro:"Fermat : \\(a^3 + b^3 = c^3\\) n'a pas de solution en entiers positifs. Mais avec trois cubes, c'est possible, et certains « ratés » sont tout près.",
steps:[{q:"\\(3^3 + 4^3 + 5^3\\) = ?",value:216,sol:"\\(27 + 64 + 125 = 216\\)."},
{q:"C'est le cube de quel nombre ?",value:6,sol:"\\(6^3 = 216\\)."},

{q:"Le raté de l'histoire : \\(6^3 + 8^3 = 728\\). Ajoute un troisième cube, \\(1^3\\) : \\(1^3 + 6^3 + 8^3\\) est le cube de quel nombre ?",value:9,sol:"\\(1 + 216 + 512 = 729 = 9^3\\) : avec trois cubes, le « raté » devient juste."}]})},
"Les grains de blé de l'échiquier":{
plus:()=>{const k=ri(8,16);
return{intro:"1 grain sur la première case, 2 sur la deuxième, 4 sur la troisième… on double à chaque case.",
steps:[{q:`Nombre de grains sur la case ${k} ?`,value:2**(k-1),sol:`\\(2^{${k-1}} = ${tm(2**(k-1))}\\).`},
{q:`Total sur les ${k} premières cases ?`,value:2**k-1,sol:`\\(1 + 2 + \\ldots + 2^{${k-1}} = 2^{${k}} - 1 = ${tm(2**k-1)}\\).`},
{q:"Première case qui porte plus d'un million de grains ?",value:21,sol:"\\(2^{19} = 524\\,288\\) (case 20) et \\(2^{20} = 1\\,048\\,576\\) (case 21)."}]};},
expert:()=>({intro:"Sur les 64 cases : \\(2^{64} - 1\\) grains. Un grain de blé pèse environ 0,05 g ; le monde récolte environ 800 millions de tonnes de blé par an.",
steps:[{q:"Masse totale (en milliards de tonnes, à l'unité) ?",value:2**64*0.05/ 1e6/ 1e9,round:1,sol:"\\(1{,}845 \\cdot 10^{19} \\cdot 0{,}05\\) g \\(\\approx 9{,}22 \\cdot 10^{17}\\) g \\(= 922\\) milliards de tonnes."},
{q:"Combien d'années de récolte mondiale (à la dizaine) ?",value:2**64*0.05/ 1e6/ 8e8,round:10,sol:"\\(9{,}22 \\cdot 10^{11} \\div 8 \\cdot 10^{8} \\approx 1\\,150\\) ans."}]})},
"Zénon : Achille ne rattrape jamais la tortue ?":{
plus:()=>{const[d,vT]=pk([[90,1],[120,2],[150,5],[80,2]]),vA=10,t=d/(vA-vT);
return{intro:`Achille court à 10 m/s ; la tortue (très rapide !) avance à ${vT} m/s et part avec ${d} m d'avance.`,
steps:[{q:"Temps qu'il faut à Achille pour arriver au point de départ de la tortue (en s) ?",value:d/ vA,sol:`\\(${d} \\div 10 = ${dec(d/ vA,1)}\\) s ; pendant ce temps, la tortue a encore avancé de \\(${dec(vT*d/ vA,1)}\\) m.`},
{q:"Chaque seconde, Achille gagne combien de mètres sur la tortue ?",value:vA-vT,sol:`\\(10 - ${vT} = ${vA-vT}\\) m.`},
{q:"Au bout de combien de secondes la rattrape-t-il ?",value:t,sol:`\\(${d} \\div ${vA-vT} = ${t}\\) s : une infinité d'étapes, mais une durée finie.`}]};},
expert:()=>{const q=pk([0.5,0.4,0.2,0.25]),a=pk([3,4,6,8]);
return{intro:`Une suite géométrique de premier terme \\(${a}\\) et de raison \\(${dec(q)}\\) : \\(${a} + ${dec(a*q)} + ${dec(a*q*q,3)} + \\ldots\\)`,
steps:[{q:"Somme des 6 premiers termes, au millième ?",value:a*(1-q**6)/(1-q),round:0.001,sol:`\\(S_6 = ${a} \\cdot \\frac{1 - ${dec(q)}^6}{1 - ${dec(q)}} \\approx ${dec(a*(1-q**6)/(1-q),3)}\\).`},
{q:"Somme de tous les termes (limite) ?",value:a/(1-q),sol:`\\(S = \\frac{${a}}{1 - ${dec(q)}} = ${dec(a/(1-q),3)}\\) : la somme infinie est finie, ce qui répond à Zénon.`}]};}},
"Le carré magique de Dürer (1514)":{
plus:()=>({intro:"Dans un carré magique \\(n \\times n\\) qui utilise une fois chaque nombre de 1 à \\(n^2\\), la somme de toutes les cases vaut \\(1 + 2 + \\ldots + n^2\\), répartie sur \\(n\\) lignes.",
steps:[{q:"Somme de 1 à 16 ?",value:136,sol:"\\(\\frac{16 \\cdot 17}{2} = 136\\)."},
{q:"Somme magique d'un carré 4 × 4 (vérifie celle de Dürer) ?",value:34,sol:"\\(136 \\div 4 = 34\\)."},
{q:"Somme magique d'un carré 5 × 5 ?",value:65,sol:"\\(1 + \\ldots + 25 = 325\\) et \\(325 \\div 5 = 65\\)."}]}),
expert:()=>({intro:"Somme magique d'un carré \\(n \\times n\\) : \\(S(n) = \\frac{n(n^2 + 1)}{2}\\).",
steps:[{q:"\\(S(8)\\) = ?",value:260,sol:"\\(\\frac{8 \\cdot 65}{2} = 260\\)."},
{q:"Pour quel \\(n\\) la somme magique vaut-elle 671 ?",value:11,sol:"\\(n(n^2 + 1) = 1\\,342\\) ; \\(11 \\cdot 122 = 1\\,342\\), donc \\(n = 11\\)."}]})},
"Galilée et la chute des corps":{
plus:()=>{const h=pk([20,45,80]);
return{intro:`Avec \\(d = 4{,}9\\,t^2\\), on lâche une pierre d'une hauteur de ${h} m.`,
steps:[{q:"Distance parcourue pendant la 2<sup>e</sup> seconde seulement (entre t = 1 et t = 2), en m ?",value:14.7,sol:"\\(4{,}9 \\cdot 4 - 4{,}9 \\cdot 1 = 14{,}7\\) m : plus la pierre tombe longtemps, plus elle va vite."},
{q:"Durée de la chute (en s, au dixième) ?",value:Math.sqrt(h/ 4.9),round:0.1,sol:`\\(t^2 = \\frac{${h}}{4{,}9}\\), \\(t \\approx ${dec(Math.sqrt(h/ 4.9),1)}\\) s.`}]};},
expert:()=>({intro:"La tour de Pise mesure environ 56 m. Une bille lâchée du sommet : \\(d = 4{,}9\\,t^2\\) et \\(v = 9{,}8\\,t\\) (en m/s).",
steps:[{q:"Durée de la chute (en s, au centième) ?",value:Math.sqrt(56/ 4.9),round:0.01,sol:"\\(t = \\sqrt{\\frac{56}{4{,}9}} \\approx 3{,}38\\) s."},
{q:"Vitesse à l'arrivée en km/h (à l'unité, sans frottement) ?",value:9.8*Math.sqrt(56/ 4.9)*3.6,round:1,sol:"\\(v \\approx 9{,}8 \\cdot 3{,}381 \\approx 33{,}1\\) m/s, soit \\(\\approx 119\\) km/h."}]})},
"Kepler et la musique des planètes":{
plus:()=>({intro:"Vérifions la loi de Kepler sur Jupiter : distance moyenne au Soleil 5,2 UA, révolution en 11,86 ans.",
steps:[{q:"\\(5{,}2^3\\) au dixième ?",value:140.608,round:0.1,sol:"\\(5{,}2^3 \\approx 140{,}6\\)."},
{q:"\\(11{,}86^2\\) au dixième ?",value:11.86**2,round:0.1,sol:"\\(11{,}86^2 \\approx 140{,}7\\) : presque égal, comme l'annonce Kepler."}]}),
expert:()=>({intro:"Avec \\(T^2 = a^3\\) (T en années, a en UA) : \\(T = a^{3/2}\\) et \\(a = T^{2/3}\\).",
steps:[{q:"Mars est à 1,52 UA du Soleil. Durée de révolution (années, au centième) ?",value:1.52**1.5,round:0.01,sol:"\\(1{,}52^{3/2} \\approx 1{,}87\\) an (valeur mesurée : 1,88)."},
{q:"La planète naine Cérès fait un tour en 4,6 ans. Distance au Soleil (UA, au centième) ?",value:4.6**(2/ 3),round:0.01,sol:"\\(4{,}6^{2/3} \\approx 2{,}77\\) UA, entre Mars et Jupiter."}]})},
"Marie Curie et la radioactivité":{
plus:()=>{const m=pk([200,400,800]);
return{intro:`Le radium a une demi-vie d'environ 1\\,600 ans. On part de ${m} g.`,
steps:[{q:"Masse restante (en g) après 4\\,800 ans ?",value:m/ 8,sol:`\\(4\\,800 = 3 \\cdot 1\\,600\\) : trois demi-vies, \\(${m} \\div 8 = ${m/ 8}\\) g.`},
{q:"Pourcentage restant après 4\\,800 ans ?",value:12.5,sol:"\\(\\left(\\frac{1}{2}\\right)^3 = 0{,}125 = 12{,}5\\,\\%\\)."},
{q:"Au bout de combien de demi-vies reste-t-il pour la première fois moins de 1 % ?",value:7,sol:"\\(\\left(\\frac{1}{2}\\right)^6 \\approx 1{,}6\\,\\%\\) et \\(\\left(\\frac{1}{2}\\right)^7 \\approx 0{,}78\\,\\%\\) : 7 demi-vies."}]};},
expert:()=>{const p=pk([20,30,40,60,70]),t=5730*Math.log(p/ 100)/ Math.log(0.5);
return{intro:`Datation au carbone 14 (demi-vie 5\\,730 ans) : \\(m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{t / 5\\,730}\\). Un os ancien ne contient plus que ${p} % de son carbone 14 de départ.`,
steps:[{q:`Équation : \\(\\left(\\frac{1}{2}\\right)^{x} = ${dec(p/ 100,1)}\\) avec \\(x = \\frac{t}{5\\,730}\\). Que vaut \\(x\\) (au centième) ?`,value:Math.log(p/ 100)/ Math.log(0.5),round:0.01,sol:`\\(x = \\frac{\\ln ${dec(p/ 100,1)}}{\\ln 0{,}5} \\approx ${dec(Math.log(p/ 100)/ Math.log(0.5))}\\).`},
{q:"Âge de l'os (en années, à la dizaine) ?",value:t,round:10,sol:`\\(t \\approx 5\\,730 \\cdot ${dec(Math.log(p/ 100)/ Math.log(0.5),3)} \\approx ${tm(Math.round(t/ 10)*10)}\\) ans.`}]};}},
"John Snow et la pompe de Broad Street":{
plus:()=>({intro:"En 1854, Snow compare deux compagnies d'eau de Londres. Southwark & Vauxhall (eau puisée en aval, polluée) : 1\\,263 décès pour 40\\,046 maisons. Lambeth (eau puisée en amont) : 98 décès pour 26\\,107 maisons.",
steps:[{q:"Décès pour 10\\,000 maisons chez Southwark & Vauxhall (à l'unité) ?",value:1263/ 40046*10000,round:1,sol:"\\(\\frac{1\\,263}{40\\,046} \\cdot 10\\,000 \\approx 315\\)."},
{q:"Décès pour 10\\,000 maisons chez Lambeth (à l'unité) ?",value:98/ 26107*10000,round:1,sol:"\\(\\frac{98}{26\\,107} \\cdot 10\\,000 \\approx 38\\)."},
{q:"Combien de fois plus de décès (au dixième) ?",value:(1263/ 40046)/(98/ 26107),round:0.1,sol:"\\(\\approx 8{,}4\\) fois plus : l'eau polluée est en cause."}]}),
expert:()=>({intro:"Mêmes données : Southwark & Vauxhall 1\\,263 décès pour 40\\,046 maisons ; Lambeth 98 décès pour 26\\,107 maisons.",
steps:[{q:"Si les maisons de Southwark & Vauxhall avaient eu le taux de Lambeth, combien de décès y aurait-il eu (à l'unité) ?",value:40046*98/ 26107,round:1,sol:"\\(40\\,046 \\cdot \\frac{98}{26\\,107} \\approx 150\\)."},
{q:"Nombre de décès attribuables à l'eau polluée (à la dizaine) ?",value:1263-40046*98/ 26107,round:10,sol:"\\(1\\,263 - 150 \\approx 1\\,110\\) décès."}]})},
};
HISTOIRE.forEach((H)=>{const P=PLUS[H.titre];if(P){H.plus=P.plus;H.expert=P.expert;}});



const plainOut=(t)=>typeof t!=="string"||!/\{,\}|\\,|\\text\{/.test(t)?t:t.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/).map((x,i)=>(i%2?x:x.replace(/\{,\}/g,",").replace(/\\,/g,"\u202f").replace(/\\text\{(['’])\}/g,"'"))).join("");
const deep=(v,d=0)=>typeof v==="string"?plainOut(v):d>5||!v||typeof v!=="object"?v:Array.isArray(v)?v.map((x)=>deep(x,d+1)):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,deep(x,d+1)]));
const wrap=(f)=>(typeof f==="function"?(...a)=>deep(f(...a)):f);
HISTOIRE.forEach((H)=>{H.txt=plainOut(H.txt);H.ex=wrap(H.ex);H.plus=wrap(H.plus);H.expert=wrap(H.expert);});

window.HISTOIRE=HISTOIRE;
window.Histoire={

week(){return Math.floor(Date.now()/(7*864e5))%HISTOIRE.length;},


pick(state){
const seen=new Set((state&&state.histSeen)||[]),now=(state&&state.now&&state.now.ids)||[];
const liés=HISTOIRE.map((H,k)=>k).filter((k)=>this.ok(HISTOIRE[k],state)&&HISTOIRE[k].ids.some((id)=>now.includes(id)||now.some((n)=>n.startsWith(id))));
const neuf=liés.filter((k)=>!seen.has(HISTOIRE[k].titre));
if(neuf.length)return{k:neuf[Math.floor(Date.now()/ 864e5)%neuf.length],classe:true};
let k=this.week();
for(let i=0;i<HISTOIRE.length&&!this.ok(HISTOIRE[k],state);i++)k=(k+1)%HISTOIRE.length;
for(let i=0,k0=k;i<HISTOIRE.length;i++){const j=(k0+i)%HISTOIRE.length;if(this.ok(HISTOIRE[j],state)&&!seen.has(HISTOIRE[j].titre)){k=j;break;}}
return{k,classe:false};
},

seen(state,k){if(!state)return;state.histSeen=[...new Set([...(state.histSeen||[]),HISTOIRE[k].titre])];},
other(k,st=typeof state!=="undefined"?state:null){
const L=HISTOIRE.map((H,j)=>j).filter((j)=>j!==k&&this.ok(HISTOIRE[j],st));
return L.length?L[Math.floor(Math.random()*L.length)]:k;
},



ok(H,st){
const p=(st&&st.profile)||{system:"CH",grade:9,track:"college"};
if(H.sys&&H.sys!==p.system)return false;
if(!H.need)return true;
return H.need.some((id)=>{const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,p);return!!pl&&pl[0]<=p.grade;});
},

card(k,classe){
const H=HISTOIRE[k],debut=H.txt.replace(/<[^>]+>/g,"").split(/(?<=[.!?])\s/)[0];
return`<div class="card stack hist-card" id="hist"><div class="eyebrow">📜 Histoire des maths · ${classe?"en lien avec ton chapitre en classe":H.t}</div>${H.fig()}<h3>${H.titre}</h3>
        <p class="small muted">${debut}</p><div class="row"><button type="button" class="btn-primary" id="histgo" data-k="${k}">Lire et essayer</button><button type="button" class="btn-sec" id="histnext" data-k="${k}">Une autre</button></div></div>`;
},
bind(root,open){
const g=root.querySelector("#histgo"),b=root.querySelector("#histnext");if(!b)return;
g.onclick=()=>open(+g.dataset.k);
b.onclick=()=>{root.querySelector("#hist").outerHTML=Histoire.card(Histoire.other(+b.dataset.k));Histoire.bind(root,open);};
},
};
})();












const MIN_RARE=["","Commun","Peu commun","Rare","Très rare","Exceptionnel"];
const MinVue={

noms(){if(!this.nm){this.nm=1;for(const x of Mineraux.L)if(this.T[x.id])[x.nom,x.court,x.regle]=this.T[x.id];}},

T:{
quartz:["Quartz","Retiens 5 notions 4 semaines","Retenir 5 notions : chacune réussie du premier coup 4 semaines ou plus après l'avoir maîtrisée."],
pyrite:["Pyrite","Finis 5 problèmes de la semaine","Finir le problème de la semaine (La mine) 5 semaines différentes."],
fluorite:["Fluorite","Garde ton filon 14 jours","Garder ton filon 14 jours (le joker de filon compte)."],
calcite:["Calcite","Maîtrise 15 notions","Maîtriser 15 notions (chacune réussie plusieurs jours différents)."],
amethyste:["Améthyste","Garde ton filon 30 jours","Garder ton filon 30 jours (le joker de filon compte)."],
malachite:["Malachite","Finis 10 problèmes de la semaine","Finir le problème de la semaine (La mine) 10 semaines différentes."],
agate:["Agate","10 difficultés 3 d'affilée","Réussir 10 questions de difficulté 3 de suite, chacune du premier coup (un raté ou un 2e essai en difficulté 3 remet la série à zéro ; ta meilleure série est gardée)."],
topaze:["Topaze","Difficulté 3 dans 15 notions","Réussir du premier coup une question de difficulté 3 dans 15 notions différentes."],
citrine:["Citrine","2 tests complets réussis","Réussir au moins 80 % au test complet de Jour J, pour 2 évaluations différentes."],
turquoise:["Turquoise","Trouve 40 trésors cachés","Trouver 40 trésors cachés différents (réponse juste)."],
azurite:["Azurite","10 semaines à 3 jours","S'entraîner au moins 3 jours dans une même semaine, 10 semaines (pas forcément de suite)."],
tourmaline:["Tourmaline","8 compétences solides 4 semaines",(fr)=>(fr?"Garder 8 compétences bien maîtrisées pendant 4 semaines de suite.":"Garder 8 compétences à 5 ou plus pendant 4 semaines de suite.")],
lapis:["Lapis-lazuli","Retiens 20 notions 4 semaines","Retenir 20 notions : chacune réussie du premier coup 4 semaines ou plus après l'avoir maîtrisée."],
opale:["Opale","4 tests complets réussis","Réussir au moins 80 % au test complet de Jour J, pour 4 évaluations différentes."],
grenat:["Grenat","Maîtrise 40 notions","Maîtriser 40 notions (chacune réussie plusieurs jours différents)."],
emeraude:["Émeraude","Garde ton filon 60 jours","Garder ton filon 60 jours (le joker de filon compte)."],
saphir:["Saphir","Finis 20 problèmes de la semaine","Finir le problème de la semaine (La mine) 20 semaines différentes."],
rubis:["Rubis","20 semaines à 3 jours","S'entraîner au moins 3 jours dans une même semaine, 20 semaines (pas forcément de suite)."],
diamant:["Diamant","30 semaines à 3 jours","S'entraîner au moins 3 jours dans une même semaine, 30 semaines : une année entière de travail régulier."],
},


PAL:{
quartz:["#b9c6d2","#e3eaf1","#ffffff"],pyrite:["#8a7424","#c9ae45","#efe08f"],fluorite:["#4f8f6a","#8fd1a6","#d6c2f2"],
calcite:["#c9a77a","#ead3ae","#fbf1df"],amethyste:["#5b2c86","#8f5cc2","#d2b6ee"],malachite:["#0d5c3a","#1f9460","#7fd3a6"],
topaze:["#b2621a","#e39a3c","#f8d08c"],agate:["#8c3b1e","#d07a4a","#f2d2b8"],citrine:["#b9851a","#e8bb38","#fbe79a"],
azurite:["#1b2a7a","#3048b8","#7d92e6"],tourmaline:["#2f7a3c","#d0457e","#f7b6cf"],lapis:["#1c2f86","#2e4ab8","#d9b545"],
opale:["#9fc9d8","#eef3f6","#ffd1e8"],turquoise:["#1d8f8a","#46c2bb","#a8ebe4"],grenat:["#6b0f22","#a3213b","#e06a7d"],
emeraude:["#0b6b3a","#1ea05a","#8fe0b0"],saphir:["#14306e","#2a5bd0","#9fbaf5"],rubis:["#8e0c25","#d21e3e","#ff95a6"],
diamant:["#a9bccb","#dfe9f1","#f8fbfe"],
},
GRIS:["#9aa1ab","#b9bfc7","#d6dadf"],
p:(a)=>a.map((x)=>x.toFixed(1)).join(","),
poly(pts,f,o=1){return`<polygon points="${pts.map(this.p).join(" ")}" fill="${f}"${o<1?` opacity="${o}"`:""}/>`;},

prisme(x,y,w,h,r,C,t=0.7,plat){
const a=[x-w/ 2,y],b=[x-w/ 2,y-h],c=[x,y-h-w*t],d=[x,y],e=[x+w/ 2,y-h],f=[x+w/ 2,y];
const top=plat?[[x-w/ 2,y-h],[x,y-h-w*0.22],[x+w/ 2,y-h],[x,y-h+w*0.22]]:null;
const bb=plat?[x-w/ 2,y-h]:b,cc=plat?[x,y-h+w*0.22]:c,ee=plat?[x+w/ 2,y-h]:e;
return`<g transform="rotate(${r} ${x} ${y})">${this.poly([a,bb,cc,d],C[0])}${this.poly([d,cc,ee,f],C[1])}${plat?this.poly(top,C[2]):this.poly([b,c,[x-w*0.1,y-h]],C[2],0.8)}<path d="M${x-w*0.3} ${y-4}V${y-h+2}" stroke="${C[2]}" stroke-width="1.6" opacity=".7"/></g>`;
},
cube(x,y,s,C,k=0.5){
const u=s*0.87,v=s*k;
return this.poly([[x,y],[x-u,y-v],[x-u,y-v-s],[x,y-s]],C[0])+this.poly([[x,y],[x,y-s],[x+u,y-v-s],[x+u,y-v]],C[1])
+this.poly([[x,y-s],[x-u,y-v-s],[x,y-2*v-s],[x+u,y-v-s]],C[2]);
},
gangue(G){return`<path d="M8 90 Q14 74 30 76 Q40 68 54 73 Q68 66 80 74 Q92 76 94 90 Z" fill="${G[0]}"/><path d="M14 90 Q22 80 34 82 Q50 77 64 81 Q80 79 88 90 Z" fill="${G[1]}"/>`;},
forme(id,C){
const P=this.prisme.bind(this),Q=this.poly.bind(this);
switch(id){
case"quartz":case"amethyste":case"citrine":
return P(50,80,18,38,-2,C)+P(36,82,14,26,-22,C)+P(64,82,13,24,20,C)+P(72,84,9,12,38,C);
case"pyrite":return this.cube(50,82,30,C)+[0,1,2].map((i)=>`<path d="M${30+i*3} ${66-i*4} L${50} ${55-i*4}" stroke="${C[2]}" stroke-width="1.2" opacity=".6"/>`).join("")+this.cube(74,84,12,C);
case"fluorite":return this.cube(44,82,26,[C[0],C[1],C[2]],0.5)+this.cube(68,84,18,["#6a4c9c","#9c7fd0","#d6c2f2"]);
case"calcite":return`<g transform="skewX(-14) translate(14 0)">${this.cube(50,82,28,C,0.32)}</g>`;
case"topaze":return P(50,82,24,34,0,C,0.45)+P(70,84,12,16,18,C,0.45);
case"tourmaline":return`<g>${[[42,84,11,46,-8],[55,82,13,52,4],[67,84,9,36,16]].map(([x,y,w,h,r])=>`<g transform="rotate(${r} ${x} ${y})">${Q([[x-w/ 2,y],[x-w/ 2,y-h],[x+w/ 2,y-h],[x+w/ 2,y]],C[0])}${Q([[x-w/ 2,y-h*0.45],[x-w/ 2,y-h],[x+w/ 2,y-h],[x+w/ 2,y-h*0.45]],C[1])}${Q([[x-w/ 2,y-h],[x,y-h-3],[x+w/ 2,y-h],[x,y-h+3]],C[2])}<path d="M${x-w*0.2} ${y-2}V${y-h+2}M${x+w*0.15} ${y-2}V${y-h+2}" stroke="#ffffff" stroke-width=".9" opacity=".35"/></g>`).join("")}</g>`;
case"emeraude":return P(50,82,26,36,-4,C,0,true)+P(72,84,13,18,16,C,0,true);
case"saphir":case"rubis":{
return P(46,84,30,34,-4,C,0,true)+`<path d="M36 72 l5 -7 l5 7 Z M50 68 l4 -6 l4 6 Z" fill="none" stroke="${C[2]}" stroke-width="1.4" opacity=".85"/>`+P(70,85,13,14,16,C,0,true);
}
case"diamant":{const O=(x,y,r)=>`<g stroke="#7f95a8" stroke-width="1" stroke-linejoin="round">${Q([[x,y-r],[x-r*0.8,y],[x,y+r*0.25]],C[1])}${Q([[x,y-r],[x+r*0.8,y],[x,y+r*0.25]],C[2])}${Q([[x-r*0.8,y],[x,y+r],[x,y+r*0.25]],C[0])}${Q([[x+r*0.8,y],[x,y+r],[x,y+r*0.25]],C[1])}</g>`;
return O(48,56,24)+O(73,74,9)+`<path d="M64 34 l2 -5 l2 5 l-2 5 Z M58 32 h20 M68 22 v20" stroke="#ffffff" stroke-width="0" fill="#ffffff"/>`;}
case"grenat":{
const R=20,cx=50,cy=62,H=[...Array(6)].map((_,i)=>[cx+R*Math.cos(Math.PI/ 6+(i*Math.PI)/ 3),cy+R*Math.sin(Math.PI/ 6+(i*Math.PI)/ 3)]);
return Q(H,C[0])+Q([H[3],H[4],H[5],[cx,cy]],C[2])+Q([H[5],H[0],H[1],[cx,cy]],C[1])+`<circle cx="72" cy="80" r="7" fill="${C[1]}"/><circle cx="70" cy="78" r="2.4" fill="${C[2]}"/>`;
}
case"malachite":case"azurite":{
const B=[[38,72,15],[58,70,17],[48,56,13],[70,78,9]];
return B.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C[0]}"/><circle cx="${x}" cy="${y}" r="${(r*0.68).toFixed(1)}" fill="none" stroke="${C[1]}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${(r*0.34).toFixed(1)}" fill="none" stroke="${C[2]}" stroke-width="2"/>`).join("")
+(id==="azurite"?P(66,64,7,12,25,["#1b2a7a","#3048b8","#9fb0f0"]):"");
}
case"opale":return`<ellipse cx="50" cy="66" rx="24" ry="17" fill="${C[1]}" stroke="${C[0]}" stroke-width="2"/>`+[["#7fd1e8",40,62,7],["#ffb3d9",56,60,6],["#b6f0a0",52,72,6],["#ffe08a",62,70,4],["#c7a6ff",42,72,4]].map(([c,x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".8"/>`).join("")+`<ellipse cx="44" cy="58" rx="8" ry="3" fill="#ffffff" opacity=".8"/>`;
case"agate":return[24,19,14,9,4].map((r,i)=>`<ellipse cx="50" cy="64" rx="${r*1.2}" ry="${r}" fill="${C[i%3]}"/>`).join("")+`<ellipse cx="50" cy="64" rx="3" ry="2.4" fill="#ffffff" opacity=".8"/>`;
case"lapis":case"turquoise":{
const g=Q([[26,80],[30,56],[46,46],[66,50],[76,64],[72,82]],C[0])+Q([[30,56],[46,46],[66,50],[52,60]],C[1]);
return g+(id==="lapis"?[[40,62],[58,66],[50,74],[64,58],[36,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${C[2]}"/>`).join("")+`<path d="M34 70 Q48 64 62 72" stroke="#ffffff" stroke-width="1.4" fill="none" opacity=".5"/>`
:`<path d="M32 66 L44 60 L52 68 L64 60 M44 60 L46 50 M52 68 L50 80" stroke="#2b3a3a" stroke-width="1.3" fill="none" opacity=".55"/>`);
}
default:return P(50,80,18,38,0,C);
}
},

gris(t){return t.replace(/#[0-9a-f]{6}/gi,(c)=>{const v=[1,3,5].map((i)=>parseInt(c.slice(i,i+2),16)),l=0.3*v[0]+0.59*v[1]+0.11*v[2];return this.GRIS[l<110?0:l<190?1:2];});},


svg(id,on,px=60,fr=0){
const C=on?this.PAL[id]||this.GRIS:this.GRIS,G=on||fr>0?["#8d8478","#a89e90"]:["#c3c7cc","#d3d6da"];
const grow=!on&&fr>0?(()=>{const k="mc"+id+Math.round(fr*100),y=(90-62*fr).toFixed(1);return`<clipPath id="${k}"><rect x="0" y="${y}" width="100" height="${(100-+y).toFixed(1)}"/></clipPath><g clip-path="url(#${k})">${this.forme(id,this.PAL[id]||this.GRIS)}</g>`;})():"";
return`<svg class="min-ic${on?"":" off"}${grow?" grow":""}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true">${this.gangue(G)}<g${on?"":' opacity=".75"'}>${on?this.forme(id,C):this.gris(this.forme(id,C))}</g>${grow}</svg>`;
},







FAC:{
fluorite:[["b:premier","Première séance"],["b:serie3","Filon de 3 jours"],["b:semaine","5 jours dans une même semaine"],["best:7","Filon de 7 jours"]],
calcite:[["b:comp5",(fr)=>(fr?"Une compétence bien maîtrisée":"Une compétence à 5")],["b:notion","Une notion maîtrisée"],["mx:5","5 notions maîtrisées"],["b:expert",(fr)=>(fr?"Une compétence parfaitement maîtrisée":"Une compétence à 6")],["mx:10","10 notions maîtrisées"]],
quartz:[["b:lecteur","10 rappels de cours ouverts"],["b:compris","Comprendre après « pas compris » (3 réussites de suite)"],["ret:1","1 notion retenue 4 semaines"],["ret:3","3 notions retenues 4 semaines"]],


pyrite:[["b:d3","5 difficultés 3 du premier coup"],["wk:1","1 problème de la semaine fini"],["wk:2","2 problèmes de la semaine finis"],["wk:3","3 problèmes de la semaine finis"]],
turquoise:[["b:testeur","Donner un avis (👍 / 👎 ou commentaire)"],["cur:10","10 trésors cachés"],["cur:20","20 trésors cachés"],["cur:30","30 trésors cachés"]],
azurite:[["b:mois","4 semaines pleines"],["b:rentree","Reprendre après une pause de 10 jours"],["w3:5","5 semaines à 3 jours"],["b:s50","50 jours d'entraînement"]],
},

facets(state,x,c){
this.noms();c=c||Mineraux.ctx(state);
const m=Mineraux.of(state),F=(m.fac=m.fac&&typeof m.fac==="object"&&!Array.isArray(m.fac)?m.fac:{}),mine=(F[x.id]=F[x.id]&&typeof F[x.id]==="object"?F[x.id]:{});
const fr=!!(state.profile&&state.profile.system==="FR"),B=state.badges||{},[a,t]=x.f(c);
let defs=this.FAC[x.id];
if(!defs){const st=[...new Set([Math.round(t/ 4),Math.round(t/ 2),Math.round((3*t)/ 4)])].filter((v)=>v>0&&v<t);defs=st.map((v)=>["n:"+v,v+" / "+t]);}
const L=defs.map(([k,lab])=>{const[kind,v]=k.split(":"),ok=kind==="b"?!!B[v]:kind==="n"?a>=+v:(+c[kind]||0)>=+v;return{k,label:typeof lab==="function"?lab(fr):lab,ok};});
L.push({k:"fin",label:x.court,ok:a>=t});
const done=!!m.got[x.id];
for(const f of L){if((f.ok||done)&&!mine[f.k])mine[f.k]=day();f.on=!!mine[f.k];}
return L;
},


geodes(state){
const p=state.profile;if(!p||typeof Badges==="undefined"||typeof Engine==="undefined")return[];
const B=state.badges||{},cur=Engine.catalog(p).filter((c)=>c.current),byLab={};
for(const th of Engine.themeOrder(cur,p))byLab[Engine.themeLabel(th,p)]=th;
const chs=(typeof progChapters==="function"?progChapters().filter((c)=>!c.older).map((c)=>c.label):Object.keys(byLab)).filter((l)=>byLab[l]);
const T=typeof chThemes==="function"?chThemes(chs.map((label)=>({label,ids:[]}))):null;
const G=T?T.map((t)=>({name:t.name,chs:t.chs.map((c)=>c.label)})):chs.map((l)=>({name:typeof chNu==="function"?chNu(l):l,chs:[l]}));
return G.map((g)=>{const L=g.chs.map((l)=>({label:typeof chNu==="function"?chNu(l):l,on:!!B["th-"+byLab[l]],d:B["th-"+byLab[l]]||null}));return{name:g.name,chs:L,k:L.filter((x)=>x.on).length};});
},
geodeSvg(k,n,px=64){
const open=n&&k>=n,fr=n?k/ n:0,col=["#7d5bd0","#b597f0","#e6dbff"],N=9;
const sp=[...Array(N)].map((_,i)=>{const a=Math.PI+(i/(N-1))*Math.PI,on=i<Math.round(fr*N),bx=50+25*Math.cos(a),by=64+18*Math.sin(a),tx=50+10*Math.cos(a),ty=64+6*Math.sin(a),w=5;
return`<polygon points="${(bx-w*Math.sin(a)).toFixed(1)},${(by+w*Math.cos(a)).toFixed(1)} ${(bx+w*Math.sin(a)).toFixed(1)},${(by-w*Math.cos(a)).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="${on?col[i%3]:"#7b7470"}"/>`;}).join("");
return`<svg class="geo-ic${open?" open":""}" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true"><path d="M12 66 Q14 34 50 30 Q86 34 88 66 Z" fill="${fr>0?"#8d8478":"#a9adb4"}"/><path d="M20 66 Q22 42 50 39 Q78 42 80 66 Z" fill="#4a403a"/>${sp}<path d="M8 66 H92 Q90 80 50 82 Q10 80 8 66 Z" fill="${fr>0?"#a89e90":"#c3c7cc"}"/></svg>`;
},
css:`.min-sec summary{list-style:none;cursor:pointer}.min-sec summary::-webkit-details-marker{display:none}.min-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.min{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:4px 2px 6px;min-height:44px;min-width:44px;background:var(--min-bg,#f4f1ec);border:1.5px solid transparent;border-radius:12px;color:var(--ink);font:inherit;cursor:pointer;box-shadow:none}
.min[aria-pressed="true"]{border-color:#7a6a55}.min-n{font-weight:700;font-size:.8125rem;line-height:1.15}.min.off .min-n{color:var(--ink-soft)}.min-r{font-size:.6875rem;letter-spacing:1px;color:#8a7a62}.min.off .min-r{color:var(--ink-soft)}
.min-c{line-height:1.2;font-size:.75rem}.min-info{min-height:2.6em;border-top:1px dashed var(--line);padding-top:8px}.min-mini{display:flex;gap:2px;align-items:center}
.min-toast{display:flex;align-items:center;gap:8px;text-align:left}.min-toast svg{flex:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .min{--min-bg:#2b2925}}:root[data-theme="dark"] .min{--min-bg:#2b2925}
.min-f{font-size:.625rem;letter-spacing:1px;color:#8a7a62;line-height:1}.min.off .min-f{color:var(--ink-soft)}.min.pousse .min-n{color:var(--ink)}
.geo-h{margin-top:10px}.geo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.geo{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:4px 2px 6px;min-height:44px;min-width:44px;background:var(--min-bg,#f4f1ec);border:1.5px solid transparent;border-radius:12px;color:var(--ink);font:inherit;cursor:pointer}.geo[aria-pressed="true"]{border-color:#7a6a55}.geo .min-n{font-size:.75rem}`,
style(){if(!document.getElementById("min-css")){const s=document.createElement("style");s.id="min-css";s.textContent=this.css;document.head.appendChild(s);}},
stars:(r)=>"★".repeat(r),

section(state,open){
this.style();this.noms();
const m=Mineraux.of(state),got=m.got,c=Mineraux.ctx(state),L=Mineraux.L,k=L.filter((x)=>got[x.id]).length;
const last=L.filter((x)=>got[x.id]).sort((a,b)=>(got[b.id]>got[a.id]?1:got[b.id]<got[a.id]?-1:0)).slice(0,3);
const cell=(x)=>{
const on=!!got[x.id],p=Mineraux.prog(state,x,c),rg=Mineraux.regle(x,state),F=this.facets(state,x,c),fk=F.filter((f)=>f.on).length;

const fl=F.map((f)=>(f.on?"✓ ":"○ ")+f.label).join(" · ");
const info=on?`${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : trouvé le ${ddmm(got[x.id])}. ${rg}`:`${x.nom} (${MIN_RARE[x.r].toLowerCase()}) : ${rg} Facettes (${fk} sur ${F.length}) : ${fl}.${p[1]>1?` Où tu en es : ${p[0]} / ${p[1]}.`:""}`;
return`<button type="button" class="min${on?"":" off"}${!on&&fk?" pousse":""}" data-id="${x.id}" data-info="${esc(info)}" aria-label="${esc(info)}">${this.svg(x.id,on,56,on?1:fk/ F.length)}<span class="min-n">${x.nom}</span><span class="min-f" aria-hidden="true">${F.map((f)=>(f.on||on?"◆":"◇")).join("")}</span><span class="small muted min-c">${on?ddmm(got[x.id]):esc(x.court)}</span>${!on&&p[1]>1?`<span class="small muted min-c">${p[0]} / ${p[1]}</span>`:""}</button>`;
};
const GE=this.geodes(state),geo=GE.length?`<div class="eyebrow geo-h">Mes géodes</div><p class="small muted">Une géode par grand thème : chaque chapitre dont toutes les notions ouvertes sont maîtrisées y fait pousser un cristal. Tous ses chapitres : la géode s'ouvre.</p>
  <div class="geo-grid">${GE.map((g)=>`<button type="button" class="geo${g.k>=g.chs.length?" open":""}" data-info="${esc(g.name+" : "+g.chs.map((x)=>(x.on?"✓ ":"○ ")+x.label).join(" · ")+".")}">${this.geodeSvg(g.k,g.chs.length,56)}<span class="min-n">${esc(g.name)}</span><span class="small muted min-c">${g.k} / ${g.chs.length} chapitre${g.chs.length>1?"s":""}</span></button>`).join("")}</div>`:"";
return`<details class="card flat stack min-sec"${open?" open":""}><summary class="spread"><h3>🪨 Ma vitrine de minéraux</h3><span class="min-mini">${last.map((x)=>this.svg(x.id,true,28)).join("")}<b>${k} / ${L.length}</b></span></summary>
  <p class="small muted">${k?"Des pierres rares, trouvées par ton travail régulier. Une pierre trouvée reste dans ta vitrine pour toujours.":"Les minéraux récompensent le travail régulier : le premier demande quelques semaines. Sous chaque pierre, sa règle et où tu en es ; rien de ce que tu fais ne se perd."} Chaque pierre se forme facette par facette (◆) : une facette gagnée ne se perd jamais.</p>
  <div class="min-grid">${L.map(cell).join("")}</div>${geo}
  <p class="small muted min-info" aria-live="polite">Touche une pierre pour savoir comment la trouver.</p></details>`;
},
bind(root){
const info=root.querySelector(".min-info");
root.querySelectorAll(".min[data-info], .geo[data-info]").forEach((x)=>(x.onclick=()=>{info.textContent=x.dataset.info;root.querySelectorAll(".min, .geo").forEach((y)=>y.setAttribute("aria-pressed",y===x));}));
},

toast(ids){
this.style();this.noms();
const xs=ids.map((id)=>Mineraux.L.find((x)=>x.id===id)).filter(Boolean);
if(!xs.length)return;
const t=document.createElement("div");
t.className="toast pop min-toast";t.setAttribute("role","status");
t.innerHTML=this.svg(xs[0].id,true,36)+`<span>${xs.length>1?`${xs.length} nouveaux minéraux dans ta vitrine : ${xs.map((x)=>x.nom).join(", ")}`:`Nouveau minéral dans ta vitrine : ${xs[0].nom}`}</span>`;
document.body.appendChild(t);
setTimeout(()=>t.remove(),4000);
},
};

