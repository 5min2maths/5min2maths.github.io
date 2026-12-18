
(function(){
const X=globalThis.N9;if(!X||typeof indicesForme==="undefined")return;
const{V,P1,TR,more,tech,pk,r6,D,Dc,F,Mi,Ni,gcd9,shf}=X,I=(id,m)=>indicesForme(id,m,{seul:9});
const tarifInv=()=>{const o=pk(["kayak","vélo électrique","paddle"]),un="heures",f=pk([8,12,15]),u=pk([4.5,6.5,7.5,9]),h=R.int(2,6),k=R.int(3,5),p=r6(f+u*h),S=r6(k*p);
return V("tarif-inverse","Le prix (en CHF) de la location d'un "+o+" est donné par la formule "+M("P = "+f+" + "+D(u)+" \\cdot h")+", où "+M("h")+" est le nombre d'"+un+". "+M(k)+" amis louent chacun un "+o+" pour la même durée et paient ensemble "+M(D(S))+" CHF. Pendant combien d'heures chacun a-t-il loué son "+o+" ?",h,
"Un "+o+" : "+M(D(S)+" : "+k+" = "+D(p))+" CHF ; sans la part fixe : "+M(D(p)+" - "+f+" = "+D(r6(u*h)))+" ; "+M(D(r6(u*h))+" : "+D(u)+" = "+h)+".",
[GS("Prix payé pour UN "+o+" (CHF) ?",p,M(D(S)+" : "+k+" = "+D(p))+"."),GS("Prix sans la part fixe (CHF) ?",r6(u*h),M(D(p)+" - "+f+" = "+D(r6(u*h)))+"."),GS("Nombre d'"+un+" ?",h,M(D(r6(u*h))+" : "+D(u)+" = "+h)+".")],
[TR(r6((S-f)/ u),"La somme est payée pour toutes les locations : trouve d'abord le prix d'une seule."),TR(r6(p/ u),"Retire d'abord la part fixe, qui ne dépend pas de la durée."),TR(r6((S-k*f)/ u),"Chaque location compte une seule fois les heures : divise aussi par le nombre d'amis.")]);};
const seuilTarif=()=>{const[o,en,de]=pk([["À la piscine","entrées","d'"],["Au cinéma du quartier","séances","de "],["À la patinoire","entrées","d'"]]),a=pk([2,2.5,3,3.5,4]),d=pk([1.5,2,2.5,3]),b=r6(a+d),F0=pk([30,36,40,45,48,60]),q=r6(F0/ d),n=Math.floor(q+1e-9)+1;if(n<6||!Number.isInteger(r6(q*100)))return null;
return V("seuil-tarif",o+", le tarif A coûte "+M("P = "+F0+" + "+D(a)+" \\cdot n")+" (carte annuelle puis prix réduit) et le tarif B "+M("P = "+D(b)+" \\cdot n")+", où "+M("n")+" est le nombre "+de+en+" (prix en CHF). À partir de combien "+de+en+" le tarif A est-il strictement moins cher ?",n,
"À chaque fois, A coûte "+M(D(b)+" - "+D(a)+" = "+D(d))+" CHF de moins que B ; il faut "+M(F0+" : "+D(d)+" = "+D(q))+" fois pour compenser la carte"+(Number.isInteger(q)?" (à "+q+", les deux tarifs sont égaux)":"")+" ; A est moins cher dès "+M(n)+" "+en+".",
[GS("Économie par fois avec le tarif A (CHF) ?",d,M(D(b)+" - "+D(a)+" = "+D(d))+"."),GS("Calcule "+M(F0+" : "+D(d))+".",q,M(D(q))+"."),GS("À partir de combien "+de+en+" ?",n,"Premier entier qui dépasse "+M(D(q))+" : "+M(n)+".")],
[TR(q,Number.isInteger(q)?"À ce nombre, les deux tarifs sont égaux : on veut A strictement moins cher.":"Le nombre "+de+en+" est un entier : lequel dépasse ce quotient ?"),TR(Math.floor(F0/ a)+1,"Compare avec le tarif B : c'est l'écart entre les deux prix qui rembourse la carte."),TR(Math.floor(F0/ b)+1,"La carte est remboursée par l'écart entre les deux prix, pas par le prix B.")]);};
const boite=()=>{const L=R.int(12,30),c=pk([2,4,6,8]),l=L-c,h=r6(l/ 2),S=r6(L*l+L*h+l*h),A=r6(2*S);if(l<6)return null;
return V("formule-boite","Une boîte en carton a la forme d'un pavé droit de longueur "+M("L")+", de largeur "+M("\\ell = L - "+c)+" et de hauteur "+M("h = \\ell : 2")+" (en cm). L'aire de carton est "+M("A = 2 \\cdot (L \\cdot \\ell + L \\cdot h + \\ell \\cdot h)")+". Calcule "+M("A")+" (en cm²) pour "+M("L = "+L)+".",A,
M("\\ell = "+L+" - "+c+" = "+l)+" ; "+M("h = "+l+" : 2 = "+D(h))+" ; "+M("A = 2 \\cdot ("+L*l+" + "+D(r6(L*h))+" + "+D(r6(l*h))+") = 2 \\cdot "+D(S)+" = "+Ni(A))+" cm².",
[GS("Largeur "+M("\\ell")+" (cm) ?",l,M(L+" - "+c+" = "+l)+"."),GS("Hauteur "+M("h")+" (cm) ?",h,M(l+" : 2 = "+D(h))+"."),GS("Aire "+M("A")+" (cm²) ?",A,M("2 \\cdot "+D(S)+" = "+Ni(A))+".")],
[TR(S,"La parenthèse est multipliée par 2 (chaque face a sa face opposée)."),TR(r6(2*L*l+L*h+l*h),"Le 2 multiplie toute la parenthèse."),TR(r6(2*(L*L+L*h+L*h)),"Calcule d'abord la largeur : "+M("\\ell")+" n'est pas égale à "+M("L")+".")]);};
more("valnum",3,P1(tarifInv,"prix d'une location, retirer la part fixe, diviser par le prix horaire","diviser la somme par le prix horaire","remplacer h par la somme payée"),
P1(seuilTarif,"économie par fois, combien de fois pour payer la carte, puis l'entier suivant","comparer les deux tarifs pour une seule fois","diviser le prix de la carte par le prix B"),
P1(boite,"calculer la largeur, puis la hauteur, puis remplacer dans la formule","remplacer toutes les lettres par "+"L","calculer seulement la parenthèse"));
tech("valnum",0,"formule-boite");tech("valnum",2,"tarif-inverse","seuil-tarif");
const clubEc=()=>{const[o,s1,s2,s3]=pk([["Dans un club de sport","font du tennis","font de la natation","jouent au basket"],["Dans une école de musique","jouent du piano","jouent de la guitare","jouent du violon"],["Dans un sondage auprès des élèves d'un collège","viennent à pied","viennent en bus","viennent à vélo"]]),
[p,q]=pk([[[1,4],[1,3]],[[1,6],[3,8]],[[1,5],[3,10]],[[2,9],[1,3]],[[1,8],[5,12]],[[1,6],[2,5]]]),Dn=(p[1]*q[1])/ gcd9(p[1],q[1]),a=(p[0]*Dn)/ p[1],u=a+(q[0]*Dn)/ q[1],rN=Dn-u;if(rN<=a)return null;const N0=Dn*R.int(4,12),v=((rN-a)*N0)/ Dn;
return V("club-ecart",o+" de "+Mi(N0)+" personnes, chacune a un seul choix : les "+M(F(p[0],p[1]))+" "+s1+", les "+M(F(q[0],q[1]))+" "+s2+" et les autres "+s3+". Combien de personnes de plus "+s3+" que de personnes qui "+s1+" ?",v,
"Déjà répartis : "+M(F(p[0],p[1])+" + "+F(q[0],q[1])+" = "+F(u,Dn))+" ; les autres : "+M("1 - "+F(u,Dn)+" = "+F(rN,Dn))+" ; écart "+M(F(rN,Dn)+" - "+F(a,Dn)+" = "+F(rN-a,Dn))+" de "+Ni(N0)+", soit "+M(v)+" personnes.",
[GS("Fraction des deux premiers choix : numérateur sur "+Dn+" ?",u,M(F(u,Dn))+"."),GS("Fraction des autres : numérateur sur "+Dn+" ?",rN,M(F(rN,Dn))+"."),GS("Combien de personnes de plus ?",v,M(F(rN-a,Dn)+" \\cdot "+N0+" = "+v)+".")],
[TR((rN*N0)/ Dn,"C'est le nombre de personnes du dernier groupe ; on demande l'écart avec le premier."),TR((a*N0)/ Dn,"C'est le premier groupe ; on demande de combien le dernier le dépasse."),TR(N0-(u*N0)/ Dn-(q[0]*N0)/ q[1],"Compare le dernier groupe avec le PREMIER.")]);};
const exposeMin=()=>{const w=pk([["Mia","un exposé","chercher des documents","rédiger","préparer ses diapositives"],["Noé","son entraînement de foot","s'échauffer","faire des exercices de passes","le petit match"],["Inès","ses révisions","relire son cours","faire des exercices","un test d'entraînement"]]),T=pk([1.5,2,2.5]),
[p,q]=pk([[[1,4],[2,3]],[[1,3],[3,4]],[[2,5],[1,3]],[[1,6],[3,4]],[[3,10],[2,3]],[[1,4],[5,6]],[[5,12],[1,3]]]),Dn=(p[1]*q[1])/ gcd9(p[1],q[1]),u=(p[0]*Dn)/ p[1]+(q[0]*Dn)/ q[1],TN=T*Dn,rN=TN-u,v=(rN*60)/ Dn;if(v<15||!Number.isInteger(TN))return null;
return V("expose-min",w[0]+" s'est donné "+(T===1.5?"une heure et demie":T===2?"deux heures":"deux heures et demie")+" pour "+w[1]+". "+(w[0]==="Noé"?"Il":"Elle")+" passe les "+M(F(p[0],p[1]))+" d'une heure à "+w[2]+", puis les "+M(F(q[0],q[1]))+" d'une heure à "+w[3]+". Combien de minutes reste-t-il pour "+w[4]+" ?",v,
"Déjà utilisé : "+M(F(p[0],p[1])+" + "+F(q[0],q[1])+" = "+F(u,Dn))+" h ; reste "+M(D(T)+" - "+F(u,Dn)+" = "+F(TN,Dn)+" - "+F(u,Dn)+" = "+F(rN,Dn))+" h, soit "+M(F(rN,Dn)+" \\cdot 60 = "+v)+" min.",
[GS("Temps déjà utilisé, en heure : numérateur sur "+Dn+" ?",u,M(F(u,Dn))+" h."),GS("Temps qui reste, en heure : numérateur sur "+Dn+" ?",rN,M(F(rN,Dn))+" h."),GS("En minutes ?",v,M(F(rN,Dn)+" \\cdot 60 = "+v)+".")],
[TR(r6((u*60)/ Dn),"C'est le temps déjà utilisé ; on demande ce qui reste."),TR(r6(rN/ Dn),"C'est en heures ; on demande des minutes."),TR(r6((T-(p[0]+q[0])/(p[1]+q[1]))*60),"Mets les deux fractions au même dénominateur avant de les additionner.")]);};
more("fracadd",3,P1(clubEc,"fraction des deux premiers groupes, fraction du dernier, puis écart en personnes","additionner les deux fractions et s'arrêter","soustraire les dénominateurs"),
P1(exposeMin,"additionner les deux fractions d'heure, soustraire du temps prévu, convertir en minutes","convertir chaque dénominateur en minutes","soustraire les deux fractions"));
tech("fracadd",2,"club-ecart","expose-min");
const devFact=()=>{const S=shf([2,3,5,7,11]).slice(0,3).sort((a,b)=>a-b),lo=100*R.int(1,4),hi=lo+100,ps=(n)=>{const f=[];for(let p=2,m=n;m>1;p++)while(m%p===0){if(!f.includes(p))f.push(p);m/=p;}return f.join();};
const C=[];for(let n=lo;n<=hi;n++)if(ps(n)===S.join())C.push(n);if(C.length<2||C.length>4)return null;
const cond=shf([["n'est pas multiple de 4",(n)=>n%4!==0,"ne suis pas multiple de 4"],["est impair",(n)=>n%2===1,"suis impair"],["n'est pas multiple de 9",(n)=>n%9!==0,"ne suis pas multiple de 9"],["est multiple de 4",(n)=>n%4===0,"suis multiple de 4"],["est multiple de 9",(n)=>n%9===0,"suis multiple de 9"],["est multiple de 25",(n)=>n%25===0,"suis multiple de 25"]]).find(([,t])=>C.filter(t).length===1);if(!cond)return null;const v=C.find(cond[1]),P=S[0]*S[1]*S[2];
return V("facteurs-devinette","Je suis un nombre entre "+M(lo)+" et "+M(hi)+". Mes seuls facteurs premiers sont "+M(S[0])+", "+M(S[1])+" et "+M(S[2])+" (chacun au moins une fois), et je "+cond[2]+". Qui suis-je ?",v,
"Le plus petit de ces nombres : "+M(S.join(" \\cdot ")+" = "+P)+". Entre "+lo+" et "+hi+", en répétant des facteurs : "+C.join(", ")+". Seul "+M(v)+" "+cond[0]+".",
[GS("Produit "+M(S.join(" \\cdot "))+" ?",P,M(P)+"."),GS("Combien de nombres entre "+lo+" et "+hi+" ont exactement ces facteurs premiers ?",C.length,C.join(", ")+"."),GS("Lequel "+cond[0]+" ?",v,M(v)+".")],
C.filter((n)=>n!==v).map((n)=>TR(n,"Ce nombre a bien ces facteurs premiers, mais relis la dernière condition.")).concat([TR(P,"Ce produit n'est pas dans l'intervalle : répète un ou plusieurs facteurs.")]));};
more("premiers",3,P1(devFact,"produit des trois facteurs, ses multiples sans autre facteur dans l'intervalle, puis la condition","multiplier les trois facteurs et s'arrêter","chercher un nombre premier de l'intervalle"));
tech("premiers",1,"facteurs-devinette");
const ampli=()=>{const lieu=pk(["À La Brévine","À Saint-Moritz","Au Säntis","À La Chaux-de-Fonds"]),m=-r6(R.int(25,125)/ 10),e=r6(R.int(60,180)/ 10),mx=r6(m+e),dl=r6(R.int(15,95)/ 10),v=r6(mx-dl);if(v===0||mx<=0||dl>=e||v===m)return null;
return V("amplitude",lieu+", la température la plus basse de la semaine a été "+M(D(m))+" °C, et l'écart entre la plus haute et la plus basse "+M(D(e))+" °C. Lundi, il faisait "+M(D(dl))+" °C de moins qu'au moment le plus chaud. Quelle température faisait-il lundi (en °C) ?",v,
"Plus haute : "+M(D(m)+" + "+D(e)+" = "+D(mx))+" °C ; lundi : "+M(D(mx)+" - "+D(dl)+" = "+D(v))+" °C.",
[GS("Température la plus haute (°C) ?",mx,M(D(m)+" + "+D(e)+" = "+D(mx))+"."),GS("Lundi (°C) ?",v,M(D(mx)+" - "+D(dl)+" = "+D(v))+".")],
[TR(r6(m-e),"La plus haute est AU-DESSUS de la plus basse : ajoute l'écart."),TR(r6(m+dl),"Lundi se compare au moment le plus CHAUD."),TR(r6(e-dl),"Pars de la plus basse, qui est négative.")]);};
more("reladd",3,P1(ampli,"trouver la plus haute, puis retirer l'écart de lundi","soustraire l'écart de la plus basse","soustraire les deux écarts"));
tech("reladd",2,"amplitude");
const compoInv=()=>{const M0=[R.int(-6,6),R.int(-6,6)],u=[R.int(-5,5),R.int(-5,5)],N0=[M0[0]+u[0],M0[1]+u[1]],P=[R.int(-7,7),R.int(-7,7)],Q=[P[0]+u[0],P[1]+u[1]],s=pk(["ox","oy","o"]);
const Pp=s==="ox"?[Q[0],-Q[1]]:s==="oy"?[-Q[0],Q[1]]:[-Q[0],-Q[1]],i=R.int(0,1),v=P[i];if(!u[0]||!u[1]||!v||Math.abs(v)===1||!Pp[0]||!Pp[1]||!Q[0]||!Q[1]||P[0]===P[1]||Pp[i]===v||Math.abs(Pp[i])===Math.abs(v))return null;
const pt=(a)=>"("+a[0]+"\\,;\\,"+a[1]+")",nomS={ox:"la symétrie d'axe des abscisses",oy:"la symétrie d'axe des ordonnées",o:"la symétrie de centre l'origine"}[s];
return V("compo-inverse","On applique à un point "+M("P")+" la translation qui amène "+M("M"+pt(M0))+" sur "+M("N"+pt(N0))+", puis "+nomS+". On obtient "+M("P'"+pt(Pp))+". Quelle est "+(i?"l'ordonnée":"l'abscisse")+" de "+M("P")+" ?",v,
"On défait dans l'ordre inverse : avant la symétrie, le point était "+M(pt(Q))+" ; la translation ajoute "+M(u[0])+" à l'abscisse et "+M(u[1])+" à l'ordonnée ; donc "+M("P"+pt(P))+".",
[GS("Avant la symétrie : "+(i?"ordonnée":"abscisse")+" du point ?",Q[i],M(pt(Q))+"."),GS("Déplacement de la translation sur "+(i?"l'ordonnée":"l'abscisse")+" (de M à N) ?",u[i],M(N0[i]+" - "+(M0[i]<0?"("+M0[i]+")":M0[i])+" = "+u[i])+"."),GS((i?"Ordonnée":"Abscisse")+" de P ?",v,M(Q[i]+" - "+(u[i]<0?"("+u[i]+")":u[i])+" = "+v)+".")],
[TR(Q[i]+u[i],"Pour revenir en arrière, on fait la translation dans l'autre sens."),TR(Pp[i]-u[i],"Défais d'abord la symétrie : elle a été faite en dernier."),TR(-v,"Vérifie le signe en refaisant les deux transformations.")]);};
more("symetries",3,P1(compoInv,"défaire la symétrie, trouver le déplacement de M à N, puis défaire la translation","appliquer encore la translation puis la symétrie","lire la coordonnée de P'"));
tech("symetries",2,"compo-inverse");
I("premiers",{"facteurs-devinette":"Multiplie les trois facteurs ; quels multiples de ce produit, sans autre facteur premier, sont dans l'intervalle ?"});
I("reladd",{"amplitude":"La plus haute est au-dessus de la plus basse d'une valeur égale à l'écart."});
I("fracadd",{"club-ecart":"Quelle fraction reste pour le dernier groupe ? Compare-la à celle du premier, sur le même dénominateur.","expose-min":"Additionne les deux fractions d'heure sur un même dénominateur, retire-les du temps prévu, puis passe en minutes."});
I("valnum",{"tarif-inverse":"Que paie UN ami ? Retire ensuite la part qui ne dépend pas de la durée.","seuil-tarif":"Que gagne-t-on à chaque fois avec le tarif A ? Combien de fois faut-il pour rembourser la carte ?","formule-boite":"Calcule d'abord la largeur, puis la hauteur ; remplace ensuite dans la formule, parenthèse d'abord."});
I("symetries",{"compo-inverse":"Défais les transformations à l'envers : d'abord la symétrie, puis la translation dans l'autre sens."});
})();

