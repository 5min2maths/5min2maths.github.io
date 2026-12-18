
(function(){
const X=globalThis.N9;if(!X||typeof indicesForme==="undefined")return;
const{V,P1,TR,more,tech,pk,r6,D,Dc,F,Mi,Ni,gcd9,shf}=X,I=(id,m)=>indicesForme(id,m,{seul:9});
const colliers=()=>{const[o,b,c]=pk([["perles","Léa enfile 100 perles sur un collier dont le fermoir pèse","Quelle est la masse du collier"],["clous","Une boîte vide pèse","Quelle est la masse d'une boîte pleine de 100 clous"],["boutons","Un sachet vide pèse","Quelle est la masse d'un sachet de 100 boutons"]]),W=pk([0.38,0.45,0.62,0.85,1.2,1.35]),f=pk([2.5,3.5,4.2,6.8]),g=r6(W*1000),h=r6(g/ 10),v=r6(h+f);
return V("colliers",Mi(1000)+" "+o+" identiques pèsent "+M(D(W))+" kg. "+b+" "+M(D(f))+" g. "+c+" (en g) ?",v,
M(D(W)+"\\text{ kg} = "+D(g)+"\\text{ g}")+" pour 1000 ; "+M(D(g)+" : 10 = "+D(h))+" g pour 100 ; "+M(D(h)+" + "+D(f)+" = "+D(v))+" g.",
[GS("Masse de 1000 "+o+" en g ?",g,M(D(W)+" \\cdot 1000 = "+D(g))+"."),GS("Masse de 100 "+o+" (g) ?",h,M(D(g)+" : 10 = "+D(h))+"."),GS("Masse totale (g) ?",v,M(D(h)+" + "+D(f)+" = "+D(v))+".")],
[TR(r6(g+f),"Ces grammes sont pour 1000 "+o+" ; il en faut 100."),TR(r6(W*10+f),"Convertis d'abord : 1 kg = 1000 g."),TR(h,"N'oublie pas la masse du contenant.")]);};
more("dec10",3,P1(colliers,"convertir en grammes, passer de 1000 à 100, ajouter le contenant","multiplier la masse par 100","diviser la masse par 1000"));
tech("dec10",1,"colliers");
const concours=()=>{const nm=shf(["Léa","Mia","Zoé","Ana","Lou","Inès"]).slice(0,4),e=pk([3,4]),val=()=>(R.rand()<0.4?r6(e+R.int(1,9)/ 10):r6(e+R.int(1,99)/ 100)),J=nm.map(()=>[val(),val(),val()]);
if(J.some((j)=>new Set(j).size<3||!j.some((x)=>Number.isInteger(r6(x*10)))&&R.rand()<0.5))return null;const best=J.map((j)=>Math.max(...j));if(new Set(best).size<4)return null;
const t=R.int(0,3),k=best.filter((b)=>b>best[t]).length,pl=k+1;if(pl===1)return null;const first=J.map((j)=>j[0]),pf=first.filter((b)=>b>first[t]).length+1;
return V("concours","Saut en longueur : chaque athlète a trois essais ; on classe selon le meilleur. "+nm.map((n,i)=>n+" : "+J[i].map((x)=>M(D(x))).join(" ; ")+" m").join(". ")+". Quelle est la place de "+nm[t]+" au classement ?",pl,
"Meilleurs essais : "+nm.map((n,i)=>n+" "+M(D(best[i]))).join(", ")+" m. "+(k===1?"Un saut est plus long":M(k)+" sauts sont plus longs")+" que "+M(D(best[t]))+", donc "+nm[t]+" est "+pl+"e.",
[GS("Meilleur essai de "+nm[t]+" (m) ?",best[t],"Compare les dixièmes, puis les centièmes : "+M(D(best[t]))+"."),GS("Combien d'athlètes ont un meilleur essai plus long ?",k,M(k)+"."),GS("Place de "+nm[t]+" ?",pl,M(pl)+"e.")],
[TR(5-pl,"La 1re place va au saut le plus LONG."),TR(pf,"On classe selon le MEILLEUR des trois essais, pas le premier."),TR(k,"Compte aussi "+nm[t]+" : sa place vient juste après les sauts plus longs.")]);};
more("deccomp",3,P1(concours,"meilleur essai de chacune, compter les meilleurs sauts plus longs, en déduire la place","additionner les trois essais","comparer le nombre de chiffres"));
tech("deccomp",1,"concours");
const carbu=()=>{const c=pk([5.8,6.4,7.2,4.8]),d=pk([18.5,24,32.5,37.5,26]),p=pk([1.85,1.92,1.79,1.88]),j=pk([4,5]),L0=r6(2*d*j),l=r6((L0*c)/ 100),v=r6(l*p);
return V("carburant-semaine","Une voiture consomme "+M(D(c))+" L d'essence aux 100 km. Chaque jour de travail, sa conductrice fait un aller-retour de "+M(D(d))+" km (aller). L'essence coûte "+M(Dc(p))+" CHF le litre. Combien coûte l'essence pour "+M(j)+" jours de travail (en CHF, arrondi au centime) ?",v,
"Distance : "+M("2 \\cdot "+D(d)+" \\cdot "+j+" = "+D(L0))+" km ; essence : "+M(D(r6(L0/ 100))+" \\cdot "+D(c)+" = "+D(l))+" L ; coût : "+M(D(l)+" \\cdot "+Dc(p)+" \\approx "+Dc(v))+" CHF.",
[GS("Distance parcourue (km) ?",L0,M("2 \\cdot "+D(d)+" \\cdot "+j+" = "+D(L0))+"."),GS("Essence consommée (L) ?",l,M(D(r6(L0/ 100))+" \\cdot "+D(c)+" = "+D(l))+"."),GS("Coût (CHF) ?",v,M(Dc(v))+".",0.01)],
[TR(r6(v/ 2),"Un aller-retour, c'est deux fois la distance."),TR(r6(v/ j),"C'est le coût d'un jour."),TR(r6(L0*c*p),"La consommation est donnée pour 100 km.")],{round:0.01});};
more("decmul",3,P1(carbu,"distance totale, litres d'essence, puis coût","multiplier les nombres de l'énoncé","diviser la distance par la consommation"));
tech("decmul",2,"carburant-semaine");
const venteEst=()=>{const G=pk([40,50,60]),B0=pk([30,40,50,70]),g=G+pk([-3,-2,-1,1,2,3,4]),b=B0+pk([-4,-3,-2,1,2,3]),PG=pk([4,5,6]),PB=pk([2,3]),pg=r6(PG+pk([-0.2,-0.1,0.2,0.3,0.4])),pb=r6(PB+pk([-0.3,-0.1,0.1,0.2])),FR=pk([40,60,70,90]),fr=FR+pk([-3,-2,1,2,4]),v=G*PG+B0*PB-FR;if(v<50)return null;
return V("vente-estim","Pour leur course d'école, des élèves vendent "+M(g)+" parts de gâteau à "+M(Dc(pg))+" CHF et "+M(b)+" boissons à "+M(Dc(pb))+" CHF. Les ingrédients ont coûté "+M(fr)+" CHF. Estime le bénéfice : arrondis les quantités et les frais à la dizaine, les prix à l'unité.",v,
"Gâteaux : "+M(G+" \\cdot "+PG+" = "+G*PG)+" ; boissons : "+M(B0+" \\cdot "+PB+" = "+B0*PB)+" ; bénéfice "+M(G*PG+" + "+B0*PB+" - "+FR+" = "+v)+" CHF environ.",
[GS("Recette des gâteaux, estimée (CHF) ?",G*PG,M(G+" \\cdot "+PG+" = "+G*PG)+"."),GS("Recette des boissons, estimée (CHF) ?",B0*PB,M(B0+" \\cdot "+PB+" = "+B0*PB)+"."),GS("Bénéfice estimé (CHF) ?",v,M(G*PG+" + "+B0*PB+" - "+FR+" = "+v)+".")],
[TR(G*PG+B0*PB,"C'est la recette ; retire les frais."),TR(G*PG-FR,"N'oublie pas les boissons."),TR(Math.round(g*pg+b*pb-fr),"On demande une ESTIMATION avec les arrondis demandés.")]);};
more("ordgr",3,P1(venteEst,"arrondir, estimer chaque recette, retirer les frais","calculer le prix exact","additionner tous les nombres arrondis"));tech("ordgr",1,"vente-estim");
const campCar=()=>{const n=R.int(18,26),p=pk([28,32,35,38,42]),k=pk([3,4]),c=pk([25,30,35,40]),T=p*k+c,C=n*c;
return V("camp-car","Pour un camp de "+M(k)+" nuits, chacun des "+M(n)+" élèves paie "+M(p)+" CHF par nuit pour la pension, plus sa part du car, partagé à égalité. Chaque élève paie en tout "+M(T)+" CHF. Combien coûte le car (en CHF) ?",C,
"Pension d'un élève : "+M(p+" \\cdot "+k+" = "+p*k)+" CHF ; sa part du car : "+M(T+" - "+p*k+" = "+c)+" CHF ; le car : "+M(n+" \\cdot "+c+" = "+C)+" CHF.",
[GS("Pension d'un élève pour le camp (CHF) ?",p*k,M(p+" \\cdot "+k+" = "+p*k)+"."),GS("Part du car payée par un élève (CHF) ?",c,M(T+" - "+p*k+" = "+c)+"."),GS("Prix du car (CHF) ?",C,M(n+" \\cdot "+c+" = "+C)+".")],
[TR(c,"C'est la part d'UN élève ; le car est payé par toute la classe."),TR(n*T-p*k,"La pension se paie par élève : retire-la pour chacun."),TR(n*(T-p),"La pension se paie pour chaque nuit.")]);};
more("prio",3,P1(campCar,"pension d'un élève, sa part du car, puis le car entier","multiplier le total par le nombre d'élèves","diviser le total par le nombre de nuits"));
tech("prio",3,"camp-car");
I("dec10",{"colliers":"Passe les kilogrammes en grammes ; 100, c'est dix fois moins que 1000 ; n'oublie pas le contenant."});
I("deccomp",{"concours":"Garde le meilleur essai de chacune ; compare unités, dixièmes, puis centièmes."});
I("decmul",{"carburant-semaine":"Distance totale (aller et retour, chaque jour) ; combien de fois 100 km ? Puis litres, puis prix."});
I("ordgr",{"vente-estim":"Arrondis comme demandé, estime chaque recette, puis retire les frais."});
I("prio",{"camp-car":"Que paie un élève pour la pension ? Le reste de sa somme, c'est sa part du car."});
})();

