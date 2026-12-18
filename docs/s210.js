
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));


const ecrireP3=(lv)=>()=>{const t=pk(lv===1?[0,1]:[1,2]),a=pk([2,3,5,6,7,8]),n=ri(3,6);
if(t===0)return V("Complète : "+M(Array(n).fill(a).join(" \\times ")+" = "+a+"^{\\square}")+". Quel est l'exposant ?",n,"Le facteur "+a+" apparaît "+n+" fois : "+M(a+"^{"+n+"}")+".","ecrire-p3",[],[TR(a*n,"Ce n'est pas \\("+a+" \\times "+n+"\\).")]);
if(t===1)return V("Complète : "+M(Fr(1,Array(n).fill(a).join(" \\times "))+" = "+a+"^{\\square}")+". Quel est l'exposant ?",-n,M(Fr(1,a+"^{"+n+"}")+" = "+a+"^{-"+n+"}")+" (l'inverse de "+M(a+"^{"+n+"}")+").","ecrire-inv",[],[TR(n,"L'inverse d'une puissance s'écrit avec un exposant négatif.")]);
const d=pk([0.3,0.2,0.5,1.5]);return V("Complète : "+M(Array(n).fill(N(d)).join(" \\times ")+" = "+N(d)+"^{\\square}")+". Quel est l'exposant ?",n,"Le facteur "+M(N(d))+" apparaît "+n+" fois : "+M(N(d)+"^{"+n+"}")+".","ecrire-p3",[],[TR(r6(d*n),"On demande l'exposant.")]);};
const quotP=(lv)=>()=>{const a=pk([2,3,5,7]),p=ri(2,5),q=p+ri(1,3)+(lv===3?1:0);
return V("Écris "+M(Fr(a+"^{"+p+"}",a+"^{"+q+"}"))+" sous la forme "+M(a+"^{n}")+". Que vaut "+M("n")+" ?",p-q,M(Fr(a+"^{"+p+"}",a+"^{"+q+"}"))+" : on simplifie "+p+" facteurs "+a+" ; il en reste "+(q-p)+" au dénominateur : "+M(Fr(1,a+"^{"+(q-p)+"}")+" = "+a+"^{"+(p-q)+"}")+".","quot-inv",[],[TR(q-p,"Il reste des facteurs au dénominateur : l'exposant est négatif."),TR(r6(p/ q),"Les exposants se soustraient.")]);};
reprise("puiss",{1:[ecrireP3(1),old("puiss",1,["prod","quot"]),quotP(1)],2:[old("puiss",2,["negexp"]),old("puiss",2,["quotneg"]),ecrireP3(2),quotP(2)],3:[old("puiss",3,["fracneg"]),old("puiss",3,["mix"]),old("puiss",3,["sommeneg"]),quotP(3)]},
[["Écrire un produit ou un quotient avec une puissance (exposant négatif)",["ecrire-p3","ecrire-inv","quot-inv","negexp","quotneg"]],["Puissances d'exposant négatif dans un calcul",["fracneg","mix","sommeneg"]]],
["8 × 8 × 8 = 8ⁿ, 1/(6 × 6 × 6) = 6⁻³, 10⁻³ en décimal, quotient de puissances","Exposants négatifs (2⁻³), quotient 3²/3⁵, 0,3 × 0,3 × 0,3, erreurs","Fractions et puissances d'exposant négatif, sommes, calculs mêlés"]);


const rebond=(lv)=>()=>{const f=pk([[3,4],[2,3],[4,5],[1,2]]),n=lv===1?2:3,h=pk([1,2,5]),num=h*Math.pow(f[0],n),den=Math.pow(f[1],n);
return VF("On laisse tomber une balle d'une hauteur de "+M(h+U("m"))+". À chaque rebond, elle remonte aux "+M(Fr(f[0],f[1]))+" de la hauteur d'où elle est tombée. Quelle hauteur atteint-elle au "+(n===2?"deuxième":"troisième")+" rebond (en m, fraction irréductible) ?",num/ den,"À chaque rebond on multiplie par "+M(Fr(f[0],f[1]))+" : "+M(h+" \\times "+Array(n).fill(Fr(f[0],f[1])).join(" \\times ")+" = "+FrS(num,den))+" m.","rebond",[GR("Hauteur au premier rebond (m) ?",(h*f[0])/ f[1],M(FrS(h*f[0],f[1]))+" m.")],[TR(h-(n*f[0])/ f[1],"On multiplie à chaque rebond, on ne soustrait pas."),TR((h*f[0]*n)/ f[1],"Les fractions se multiplient : il faut une puissance.")]);};
reprise("fracops",{1:[rebond(1)],2:[rebond(2)],3:[rebond(3)]},[["Problème : fractions successives (balle qui rebondit)",["rebond"]]]);


const decomp3=(lv)=>()=>{const N0=pk(lv===1?[60,84,90,126,150,132,180]:lv===2?[306,124,2220,504,735,1100,462]:[2310,1386,3150,2772,6468]),F=fac(N0),ps=[...new Set(F.split(" \\times ").map((x)=>+x.split("^")[0]))],t=pk([0,1,2]);
if(t===0)return V("Décompose "+M(N(N0))+" en produit de facteurs premiers. Quel est le plus grand facteur premier ?",Math.max(...ps),M(N(N0)+" = "+F)+" ; le plus grand facteur premier est "+Math.max(...ps)+".","decomp3",[GR("Plus petit facteur premier ?",Math.min(...ps),Math.min(...ps)+".")],[TR(Math.min(...ps),"On demande le plus grand.")]);
if(t===1)return V("Décompose "+M(N(N0))+" en produit de facteurs premiers. Combien de facteurs premiers DIFFÉRENTS contient-il ?",ps.length,M(N(N0)+" = "+F)+" : "+ps.length+" facteurs premiers différents ("+ps.join(", ")+").","decomp3",[],[]);
const p=pk(ps),e=(()=>{let k=0,m=N0;while(m%p===0){m/=p;k++;}return k;})();
return V("Dans la décomposition de "+M(N(N0))+" en produit de facteurs premiers, quel est l'exposant de "+p+" ?",e,M(N(N0)+" = "+F)+" : l'exposant de "+p+" est "+e+".","decomp3",[],[]);};
const conj=(lv)=>()=>{const P=lv===1?[[6,8],[10,15],[12,18],[9,12]]:lv===2?[[12,20],[18,24],[15,25],[14,21],[24,36]]:[[153,187],[84,126],[120,144],[90,108]],[a,b]=pk(P),L=lcm(a,b),t=lv===3?1:pk([0,1]);
if(t===0)return V("À un arrêt, un bus passe toutes les "+a+" minutes et un tramway toutes les "+b+" minutes. Ils passent ensemble à 8 h. Dans combien de minutes repasseront-ils ensemble pour la première fois ?",L,"Il faut un multiple commun de "+a+" et "+b+", le plus petit : "+M(a+" = "+fac(a))+", "+M(b+" = "+fac(b))+", donc "+L+" minutes.","conjonction",[GR("Premier multiple de "+b+" qui est aussi multiple de "+a+" ?",L,L+".")],[TR(a*b,"C'est un multiple commun, mais pas le plus petit."),TR(gcd(a,b),"On cherche un multiple commun, pas un diviseur commun.")]);
return V("Deux ampoules clignotent. L'une s'allume toutes les "+a+" secondes, l'autre toutes les "+b+" secondes. À minuit, elles s'allument ensemble. Au bout de combien de secondes s'allumeront-elles de nouveau ensemble ?",L,"Décompositions : "+M(a+" = "+fac(a))+" et "+M(b+" = "+fac(b))+". Le plus petit multiple commun est "+M(N(L))+" s"+(L>=60?" (soit "+Math.floor(L/ 60)+" min "+(L%60)+" s)":"")+".","conjonction",[],[TR(a*b,"C'est un multiple commun, mais pas le plus petit."),TR(gcd(a,b),"On cherche un multiple commun, pas un diviseur commun.")]);};
const engr=(lv)=>()=>{const[a,b]=pk(lv===1?[[12,18],[10,15],[8,12]]:[[24,36],[18,30],[28,42],[45,60],[16,40]]),L=lcm(a,b),t=lv===1?0:pk([0,1]);
return V("Deux roues dentées s'engrènent : la première a "+a+" dents, la seconde "+b+" dents. Deux dents marquées sont en contact. Combien de tours doit faire la "+(t?"seconde":"première")+" roue pour que ces deux dents soient de nouveau en contact pour la première fois ?",L/(t?b:a),"Le nombre de dents qui passent est un multiple commun de "+a+" et "+b+", le plus petit : "+L+". La "+(t?"seconde":"première")+" roue fait "+M(L+" \\div "+(t?b:a)+" = "+L/(t?b:a))+" tours.","engrenage",[GR("Nombre de dents qui passent (plus petit multiple commun) ?",L,L+".")],[TR(L,"On demande le nombre de tours, pas le nombre de dents."),TR(L/(t?a:b),"Divise par le nombre de dents de la roue demandée.")]);};
const bouq3=(lv)=>()=>{const[a,b]=pk(lv===1?[[24,36],[18,30],[20,28]]:[[84,126],[126,210],[90,150],[144,180],[105,147]]),g=gcd(a,b);
return V("Un fleuriste dispose de "+a+" roses et "+b+" tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets fait-il ?",g,M(a+" = "+fac(a))+" et "+M(b+" = "+fac(b))+" : le plus grand diviseur commun est "+g+", donc "+g+" bouquets (de "+a/ g+" roses et "+b/ g+" tulipes).","bouquets3",[],[TR(lcm(a,b),"On partage : c'est un diviseur commun, pas un multiple."),TR(a/ g,"C'est le nombre de roses par bouquet.")]);};
reprise("premiers",{1:[decomp3(1),conj(1)],2:[decomp3(2),conj(2),engr(2),bouq3(2)],3:[decomp3(3),conj(3),engr(3),bouq3(3)]},
[["Décomposer un nombre en produit de facteurs premiers (3e)",["decomp3"]],["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)",["conjonction","engrenage","bouquets3"]]],
["Nombres premiers, décomposer 60 ou 126, bouquets, bus et tramway","Décomposer 306, 2 220 ; phénomènes périodiques, engrenages, bouquets","Décomposer 2 310 ; ampoules (153 s et 187 s), engrenages, partages"]);
own("divcrit",{1:[old("divcrit",1,["lequel-*","chiffre-3","chiffre-9","combien-crit"]),old("divcrit",2,["compte-6","compte-15","plus-petit-*"]),conj(1),engr(1)],
2:[old("divcrit",2,["chiffre-6","compte-4","compte-25"]),old("divcrit",2,["plus-petit-*","compte-6","compte-15"]),old("divcrit",3,["combien-chiffres-*"]),conj(2),bouq3(1)],
3:[old("divcrit",3,["combien-chiffres-*","chiffre-12"]),old("divcrit",3,["compte-intervalle-*"]),conj(3),engr(2)]},
[["Critères de divisibilité par 2, 3, 4, 5, 9, 10, 25",["lequel-*","chiffre-3","chiffre-9","combien-crit","chiffre-6","compte-4","compte-25","combien-chiffres-*"]],["Divisible par deux nombres à la fois (6, 12, 15, 18, 30, 45)",["compte-6","compte-15","plus-petit-*","compte-intervalle-*","chiffre-12"]],["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)",["conjonction","engrenage","bouquets3"]]],
["Critères par 3 et 9, divisible par 6 ou 15, bus et tramway, engrenages","Chiffre manquant (6, 4, 25), plus petit multiple commun, phénomènes périodiques, bouquets","Chiffres possibles, multiples communs dans un intervalle, ampoules, engrenages"]);

const irred=(lv)=>()=>{const g=pk(lv===1?[2,3,5,6]:lv===2?[10,12,14,15,20,35]:[30,42,70,105,210]),ab=pk(lv===1?[[11,5],[2,17],[7,3],[5,9]]:[[7,17],[2,11],[13,3],[17,4],[7,33],[11,13]]),n=ab[0]*g,d=ab[1]*g;
return VF("Rends la fraction "+M(Fr(N(n),N(d)))+" irréductible.",n/ d,M(N(n)+" = "+fac(n))+" et "+M(N(d)+" = "+fac(d))+" : on simplifie par "+g+" : "+M(Fr(N(n),N(d))+" = "+FrS(n,d))+".","irreductible",[GR("Plus grand diviseur commun de "+n+" et "+d+" ?",g,g+".")],[]);};


const irredDonne=()=>{const g=pk([12,18,20,24,28,30,36,45]),ab=pk([[5,7],[7,11],[11,5],[13,7],[5,11],[7,13],[11,7]]);const n=ab[0]*g,d=ab[1]*g;
return VF("On donne les décompositions "+M(N(n)+" = "+fac(n))+" et "+M(N(d)+" = "+fac(d))+". Écris la fraction "+M(Fr(N(n),N(d)))+" sous forme irréductible.",n/ d,"On barre les facteurs communs ("+M(fac(g))+", soit "+g+") : "+M(Fr(N(n),N(d))+" = "+Fr(ab[0],ab[1]))+".","irred-decomp-donnee",[GR("Produit des facteurs communs ?",g,M(fac(g)+" = "+g)+".")],[TR(r6(d/ n),"Numérateur et dénominateur sont inversés.")]);};
const IRR=[[21,40],[25,36],[27,32],[35,48],[49,60],[26,45],[33,40],[39,56]],RED=[[21,35],[39,65],[51,85],[57,76],[33,121],[91,117],[26,65],[34,51],[77,91],[85,119]];
const laquelleIrr=()=>{const ok=pk(IRR),ko=sh(RED).slice(0,3),ops=sh([[ok,true]].concat(ko.map((f)=>[f,false])));
return choose("Laquelle de ces fractions est irréductible ?",ops.map(([f,t])=>[M(Fr(f[0],f[1])),t,t?"":M(f[0]+" = "+fac(f[0]))+" et "+M(f[1]+" = "+fac(f[1]))+" : facteur commun "+gcd(f[0],f[1])+"."]),
ops.filter(([,t])=>!t).map(([f])=>M(Fr(f[0],f[1]))+" se simplifie par "+gcd(f[0],f[1])).join(" ; ")+". En revanche "+M(ok[0]+" = "+fac(ok[0]))+" et "+M(ok[1]+" = "+fac(ok[1]))+" n'ont aucun facteur premier commun : "+M(Fr(ok[0],ok[1]))+" est irréductible.","laquelle-irreductible");};
const parQuoi=()=>{const g=pk([6,12,14,15,18,21,24]),ab=pk([[5,7],[7,11],[11,13],[7,5],[13,11],[5,11]]);if(gcd(ab[0]*ab[1],g)>1)return null;const n=ab[0]*g,d=ab[1]*g,p=Math.min(...fac(g).split(" \\times ").map((x)=>+x.split("^")[0]));
return V("Par quel nombre faut-il diviser le numérateur et le dénominateur de "+M(Fr(N(n),N(d)))+" pour obtenir directement une fraction irréductible ?",g,M(N(n)+" = "+fac(n))+" et "+M(N(d)+" = "+fac(d))+" : leur plus grand diviseur commun est "+M(fac(g)+" = "+g)+", et "+M(Fr(N(n),N(d))+" = "+Fr(ab[0],ab[1]))+".","simplifier-en-une-fois",[GR("Facteurs premiers communs : leur produit ?",g,g+".")],[TR(p,"En divisant par "+p+", la fraction se simplifie encore : cherche le plus grand diviseur commun.")]);};
const vfIrr=()=>{const red=R.rand()<0.5,f=red?pk(RED):pk(IRR);
return choose("La fraction "+M(Fr(f[0],f[1]))+" est-elle irréductible ?",[["oui",!red,"Décompose "+f[0]+" et "+f[1]+" : ont-ils un facteur premier commun ?"],["non",red,"Décompose "+f[0]+" et "+f[1]+" : cherche un facteur premier commun."]],
M(f[0]+" = "+fac(f[0]))+" et "+M(f[1]+" = "+fac(f[1]))+(red?" : facteur commun "+gcd(f[0],f[1])+", donc elle n'est pas irréductible ("+M(Fr(f[0],f[1])+" = "+FrS(f[0],f[1]))+").":" : aucun facteur premier commun, elle est irréductible."),"vrai-faux-irreductible");};
reprise("fracsimp",{1:[irred(1),irredDonne,laquelleIrr,parQuoi,vfIrr],2:[irred(2),parQuoi],3:[irred(3)]},[["Rendre une fraction irréductible (décomposition)",["irreductible","irred-decomp-donnee","simplifier-en-une-fois"]],["Reconnaître une fraction irréductible",["laquelle-irreductible","vrai-faux-irreductible"]]]);

const racMm=(lv)=>()=>{const a=pk(lv===1?[17,20,30,45,50]:[17,28,40,60,75,90,130]),u=pk(["cm","m"]),v=Math.sqrt(a);
return VR("Un carré a une aire de "+M(a+U(u+"²"))+". Donne la longueur de son côté "+(u==="cm"?"au millimètre près (en cm)":"au centimètre près (en m)")+".",+v.toFixed(u==="cm"?1:2),u==="cm"?0.1:0.01,"Côté "+M("c")+" : "+M("c^2 = "+a)+", donc "+M("c = \\sqrt{"+a+"} \\approx "+N(+v.toFixed(3)))+" "+u+", soit environ "+M(N(+v.toFixed(u==="cm"?1:2)))+" "+u+".","arrondi-mm",[GR("Valeur approchée de √"+a+" au millième ?",+v.toFixed(3),M(N(+v.toFixed(3)))+".",0.001)],[TR(a/ 4,"L'aire n'est pas 4 × côté."),TR(a/ 2,"Le côté est la racine carrée de l'aire.")]);};
own("rac",{1:[old("rac",1,["carre-parfait","racine-decimal"]),old("rac",1,["carrelage","jardin","terrain"]),old("rac",2,["encadrer"]),racMm(1),old("rac",2,["erreur"])],
2:[old("rac",2,["perimetre-*"]),old("rac",2,["encadrer"]),old("rac",2,["erreur"]),racMm(2),old("rac",1,["racine-fraction"])],
3:[old("rac",3,["meme-aire-*"]),old("rac",3,["deux-carres"]),old("rac",2,["erreur"]),racMm(3),old("rac",2,["encadrer"])]},
[["Racine carrée d'un carré parfait, d'un décimal, d'une fraction",["carre-parfait","racine-decimal","racine-fraction","encadrer"]],["Côté d'un carré d'aire donnée (valeur exacte, approchée)",["carrelage","jardin","terrain","perimetre-*","arrondi-mm"]],["Problèmes (aires égales, somme de deux aires, erreur sur √(a + b))",["meme-aire-*","deux-carres","erreur"]]],
["√144, √0,04, côté d'un carré de 121 cm², encadrer √282, côté au millimètre","Périmètre d'un carré d'aire donnée, √(a + b) ≠ √a + √b, √(1/16), côté au millimètre","Carré de même aire qu'un rectangle, somme de deux aires, encadrer, côté approché"]);

const bact=(lv)=>()=>{const h=pk(lv===2?[5,6,8]:[10,12,15,18]),p=pk([30,60]),n=(h*60)/ p,v=Math.pow(2,n);
return VR("Une bactérie se divise en deux toutes les "+p+" minutes. On part d'une seule bactérie. Combien de bactéries y a-t-il au bout de "+h+" h ? Donne l'écriture scientifique arrondie : "+M("a \\times 10^{n}")+", réponds par l'exposant "+M("n")+".",Math.floor(Math.log10(v)),1,"En "+h+" h il y a "+n+" divisions : "+M("2^{"+n+"} \\approx "+N(+(v/ Math.pow(10,Math.floor(Math.log10(v)))).toFixed(2))+" \\times 10^{"+Math.floor(Math.log10(v))+"}")+".","bacteries",[GR("Nombre de divisions ?",n,n+".")],[TR(n,"C'est le nombre de divisions, pas l'exposant de 10.")]);};
own("scicalc",{1:[old("scicalc",1,["prod","prod-renorm","quot"]),old("scicalc",1,["ordi","dechets","abeilles","fibre"]),old("scicalc",2,["carre"])],
2:[old("scicalc",2,["quot-renorm","prodneg"]),old("scicalc",2,["sable","feuille","globules","gouttes"]),old("scicalc",2,["erreur","carre"]),bact(2)],
3:[old("scicalc",3,["frac"]),old("scicalc",3,["lumiere","riz","abeille","terrelune","fourmi"]),old("scicalc",2,["erreur"]),bact(3)]},
[["Produit, quotient en notation scientifique",["prod","prod-renorm","quot","quot-renorm","prodneg","frac"]],["Problèmes de sciences (masses, distances, populations)",["ordi","dechets","abeilles","fibre","sable","feuille","globules","gouttes","lumiere","riz","abeille","terrelune","fourmi","billets","bacteries"]],["Puissances d'un nombre en notation scientifique, erreurs",["carre","erreur"]]],
["Produit, quotient, déchets d'un pays, carré d'une écriture scientifique","Renormaliser, grain de sable, globules, erreur, bactéries","Quotient de produits, lumière, masses comparées, bactéries au bout de 18 h"]);

const coefTaux=(lv)=>()=>{const t=pk([0,1]),p=pk(lv===1?[5,10,20,25,50]:[2,3,15,35,12,8]),c=r6(t?1+p/ 100:1-p/ 100);
return V("Multiplier une quantité par "+M(N(c))+" revient à "+(t?"l'augmenter":"la diminuer")+" de combien de pour cent ? (donne seulement le nombre)",p,M(N(c)+" = 1 "+(t?"+ ":"- ")+N(p/ 100))+" : "+(t?"hausse":"baisse")+" de "+M(p+"\\,\\%")+".","coef-taux",[],[TR(r6(c*100),"Compare le coefficient à 1."),TR(100-p,"Regarde de combien le coefficient s'écarte de 1.")]);};
const avantSimple=()=>{const p=pk([10,20,25,50]),v0=ri(4,30)*10,v1=r6(v0*(1+p/ 100));
return V("Après une hausse de "+M(p+"\\,\\%")+", un article coûte "+M(N(v1)+U("€"))+". Quel était son prix avant la hausse (en €) ?",v0,"Le prix a été multiplié par "+M(N(1+p/ 100))+" : "+M(N(v1)+" \\div "+N(1+p/ 100)+" = "+v0)+" €.","avant-hausse",[GR("Coefficient multiplicateur ?",1+p/ 100,M(N(1+p/ 100))+".")],[TR(r6(v1*(1-p/ 100)),"On divise par le coefficient ; on ne retire pas "+p+" % du nouveau prix.")]);};
own("pctvar",{1:[old("pctvar",1,["hausse","baisse"]),old("pctvar",1,["coefficient"]),coefTaux(1),avantSimple],
2:[old("pctvar",2,["taux"]),old("pctvar",2,["avant-hausse"]),old("pctvar",2,["erreur"]),old("pctvar",2,["quotidien"]),coefTaux(2)],
3:[old("pctvar",3,["successives"]),old("pctvar",3,["avant-baisse"]),old("pctvar",2,["taux"]),old("pctvar",2,["quotidien"])]},
[["Appliquer une évolution (coefficient multiplicateur)",["hausse","baisse","quotidien","coefficient"]],["Taux d'évolution, évolutions successives",["taux","successives","erreur","coef-taux"]],["Retrouver la valeur de départ",["avant-*"]]],
["Hausse, baisse, coefficient multiplicateur (+ 5 % = × 1,05), × 0,8 = − 20 %, prix avant une hausse simple","Taux d'évolution, prix avant une hausse, + 30 % puis − 30 %, salaire","Évolutions successives, prix avant une baisse, taux, salaire"]);



own("autodnb",{1:[old("autodnb",1,["pourcentage","proba-de"]),old("autodnb",1,["developper-simple","equation-ax"]),old("autodnb",1,["irreductible","puissance-negatif"])],
2:[old("autodnb",2,["fractions","puissances"]),old("autodnb",2,["pythagore","evolution"]),old("autodnb",2,["developper","equation"]),old("autodnb",2,["identite"]),old("autodnb",2,["proba"])],
3:[old("autodnb",3,["vitesse","evolutions"]),old("autodnb",3,["image"]),old("autodnb",3,["fractions-puissances"]),old("autodnb",2,["developper"])]},
[["Calcul numérique (fractions, puissances, a² − b²)",["fractions","puissances","fractions-puissances","identite","irreductible","puissance-negatif","pourcentage"]],["Calcul littéral (développer, équation, image)",["developper","equation","image","developper-simple","equation-ax"]],["Grandeurs, évolutions, probabilités, Pythagore",["proba-de","pythagore","evolution","evolutions","proba","vitesse"]]],
["Pourcentage, développer k(x + a), ax = b, fraction irréductible, puissance d'un négatif, probabilité (dé)","Fractions, puissances de 10, Pythagore, évolution, développer, équation, 102² − 98², probabilité","Vitesse, évolutions successives, image, fractions et puissances, développer"]);

Object.assign(FRCH3,{ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();

