





(function(){
const r6=(v)=>Math.round(v*1e6)/ 1e6;

const N=(v)=>{
let[i,f]=String(r6(v)).split(".");
const neg=i.startsWith("-");if(neg)i=i.slice(1);
if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");
return(neg?"-":"")+i+(f?"{,}"+f:"");
};
const T=(v)=>M(N(v));
const u=(s)=>("\\ \\text{"+s.replace(/\^3/,"}^3\\text{").replace(/\^2/,"}^2\\text{")+"}").replace(/\\text\{\}$/,"");
const Q=(v,s)=>M(N(v)+u(s));
const two=(n)=>(n<10?"0":"")+n;
const hmT=(min)=>(min<60?min+" min":Math.floor(min/ 60)+" h "+two(min%60)+" min");
const hmsT=(s)=>Math.floor(s/ 3600)+" h "+two(Math.floor((s%3600)/ 60))+" min "+two(s%60)+" s";
const horaire=(min)=>Math.floor(min/ 60)%24+" h "+two(min%60);
const Qv=(q,value,sol,o)=>{
const x=QV(q,value,sol,o.round?{round:o.round,fig:o.fig}:{fig:o.fig});
if(o.guide)x.guide=o.guide;if(o.traps)x.traps=o.traps;if(o.ctx)x.ctx=o.ctx;
return x;
};

const GSd=(ask,v,sol)=>GS(ask,v,sol,Math.abs(v*1e4-Math.round(v*1e4))<1e-6?undefined:10**(Math.floor(Math.log10(Math.abs(v)))-2));
const pickBy=(arr)=>arr[Math.floor(R.rand()*arr.length)];


const UTEMPS={
1:[
()=>{const h=R.int(2,5),m=R.int(7,53),c=pickBy([["Un film dure","film"],["Une randonnée a duré","rando"],["Le trajet en car dure","car"],["Une partie de jeu vidéo a duré","jeu"]]);
return Qv(c[0]+" "+M(h+u("h")+"\\ "+m+u("min"))+". Combien de minutes cela fait-il ?",60*h+m,
M(h+u("h")+" = "+h+" \\cdot 60 = "+60*h+u("min"))+". Puis "+M(60*h+" + "+m+" = "+(60*h+m))+" min.",
{ctx:c[1],guide:[GS("Combien de minutes dans "+M(h+u("h"))+" ?",60*h,M(h+" \\cdot 60 = "+60*h)+" min."),GS("Ajoute les "+M(m)+" minutes : total ?",60*h+m,M(60*h+" + "+m+" = "+(60*h+m))+" min.")],
traps:[TRAP(100*h+m,"Une heure ne vaut pas 100 minutes, mais 60."),TRAP(60*h,"Tu as oublié d'ajouter les "+m+" minutes.")]});},
()=>{const m=R.int(3,19),s=R.int(7,53),c=pickBy([["Un morceau de musique dure","musique"],["Le record de l'élève au 3000 m est de","course"],["La vidéo dure","video"]]);
return Qv(c[0]+" "+M(m+u("min")+"\\ "+s+u("s"))+". Combien de secondes cela fait-il ?",60*m+s,
M(m+" \\cdot 60 + "+s+" = "+(60*m+s))+" s.",
{ctx:c[1],guide:[GS("Combien de secondes dans "+M(m+u("min"))+" ?",60*m,M(m+" \\cdot 60 = "+60*m)+" s."),GS("Ajoute les "+M(s)+" secondes : total ?",60*m+s,M(60*m+" + "+s+" = "+(60*m+s))+" s.")],
traps:[TRAP(100*m+s,"Une minute vaut 60 secondes, pas 100.")]});},
()=>{const a=60*R.int(1,2)+R.int(12,48),b=R.int(35,55),c=pickBy([["Une recette demande "+hmT(a)+" de cuisson puis "+b+" min de repos.","cuisine"],["Un match dure "+hmT(a)+", puis il y a "+b+" min de prolongations et de tirs au but.","match"],["Le trajet en train dure "+hmT(a)+", puis il faut "+b+" min de bus.","train"]]);
if((a%60)+b<60)return UTEMPS[1][2]();
return Qv(c[0]+" Quelle est la durée totale, en minutes ?",a+b,hmT(a)+" = "+a+" min. Total : "+M(a+" + "+b+" = "+(a+b))+" min, soit "+hmT(a+b)+".",
{ctx:c[1],guide:[GS("Écris "+hmT(a)+" en minutes.",a,M(Math.floor(a/ 60)+" \\cdot 60 + "+(a%60)+" = "+a)+" min."),GS("Ajoute les "+M(b)+" min : total ?",a+b,M(a+" + "+b+" = "+(a+b))+" min.")],
traps:[TRAP(Math.floor(a/ 60)*100+(a%60)+b,"Une heure vaut 60 minutes : écris d'abord "+hmT(a)+" en minutes.")]});},
],
2:[
()=>{const k=pickBy([3,7,9,11,13,17,19,21,23,27,29,33,37,39,43,47]),h=R.int(1,4),v=r6(h+k/ 20),min=Math.round(v*60);
return Qv("Convertis "+Q(v,"h")+" en minutes.",min,M(N(v)+" \\cdot 60 = "+min)+" min, soit "+hmT(min)+".",
{ctx:"conv",guide:[GS("Combien de minutes dans "+M(h+u("h"))+" ?",60*h,M(h+" \\cdot 60 = "+60*h)+" min."),GS("Et dans "+Q(r6(k/ 20),"h")+" ?",3*k,M(N(r6(k/ 20))+" \\cdot 60 = "+3*k)+" min."),GS("Total en minutes ?",min,M(60*h+" + "+3*k+" = "+min)+" min.")],
traps:[TRAP(60*h+Math.round(100*(v-h)),"Attention : "+N(v).replace("{,}",",")+" h n'est pas "+h+" h "+Math.round(100*(v-h))+" min. La partie décimale est une fraction d'heure : on la multiplie par 60.")]});},
()=>{const m=3*R.int(2,19),h=R.int(1,5),v=r6(h+m/ 60),c=pickBy([["Le trajet dure","trajet"],["Une séance de natation dure","natation"],["Le concert a duré","concert"]]);
return Qv(c[0]+" "+M(h+u("h")+"\\ "+m+u("min"))+". Écris cette durée en heures (nombre décimal).",v,M(m+u("min")+" = \\frac{"+m+"}{60}"+u("h")+" = "+N(r6(m/ 60))+u("h"))+", donc "+Q(v,"h")+".",
{ctx:c[1],guide:[GSd("Une minute, c'est un soixantième d'heure. Combien d'heures font "+M(m+u("min"))+" ? (divise par 60)",m/ 60,M(m+" : 60 = "+N(r6(m/ 60)))+" h."),GS("Ajoute les "+M(h)+" heures : durée en heures ?",v,M(h+" + "+N(r6(m/ 60))+" = "+N(v))+" h.")],
traps:[TRAP(r6(h+m/ 100),"Ce n'est pas "+h+","+two(m)+" h : "+m+" min, c'est "+m+"/60 d'heure.")]});},
()=>{const s=6*R.int(1,9),m=R.int(2,14),v=r6(m+s/ 60);
return Qv("Écris "+M(m+u("min")+"\\ "+s+u("s"))+" en minutes (nombre décimal).",v,M(s+u("s")+" = \\frac{"+s+"}{60}"+u("min")+" = "+N(r6(s/ 60))+u("min"))+", donc "+Q(v,"min")+".",
{ctx:"conv-s",guide:[GSd("Combien de minutes font "+M(s+u("s"))+" ? (divise par 60)",s/ 60,M(s+" : 60 = "+N(r6(s/ 60)))+" min."),GS("Durée totale en minutes ?",v,M(m+" + "+N(r6(s/ 60))+" = "+N(v))+" min.")],
traps:[TRAP(r6(m+s/ 100),"Une minute vaut 60 secondes : "+s+" s, c'est "+s+"/60 de minute.")]});},
()=>{const k=pickBy([1,2,3,4,6,7,8,9]),h=R.int(0,2),v=r6(h+k/ 10),min=Math.round(v*60),c=pickBy([["Selon l'appli, Lina a couru","appli"],["Le GPS annonce un trajet de","gps"],["La batterie du téléphone tient encore","batterie"]]);
if(min<20)return UTEMPS[2][3]();
return Qv(c[0]+" "+Q(v,"h")+". Combien de minutes cela fait-il ?",min,M(N(v)+" \\cdot 60 = "+min)+" min, soit "+hmT(min)+".",
{ctx:c[1],guide:[GS("Une heure = 60 min. Calcule "+M(N(v)+" \\cdot 60")+".",min,M(N(v)+" \\cdot 60 = "+min)+" min.")],
traps:[TRAP(60*h+k,"La partie décimale est une fraction d'heure : "+N(r6(k/ 10)).replace("{,}",",")+" h, c'est "+N(r6(k/ 10)).replace("{,}",",")+" · 60 min, pas "+k+" min."),TRAP(60*h+10*k,"0,1 h = 6 min (un dixième de 60), pas 10 min.")]});},
],
3:[
()=>{const h=R.int(1,3),m=R.int(4,58),s=R.int(4,58),t=3600*h+60*m+s,c=pickBy([["Un concert est enregistré pendant","concert"],["Un marathonien termine en","marathon"],["Le film le plus long de la soirée dure","film"]]);
return Qv(c[0]+" "+M(h+u("h")+"\\ "+m+u("min")+"\\ "+s+u("s"))+". Combien de secondes cela fait-il ?",t,
M(h+" \\cdot 3600 + "+m+" \\cdot 60 + "+s+" = "+N(t))+" s.",
{ctx:c[1],guide:[GS("Une heure = 3600 s. Combien de secondes dans "+M(h+u("h"))+" ?",3600*h,M(h+" \\cdot 3600 = "+N(3600*h))+" s."),GS("Combien dans "+M(m+u("min"))+" ?",60*m,M(m+" \\cdot 60 = "+60*m)+" s."),GS("Total en secondes ?",t,M(N(3600*h)+" + "+60*m+" + "+s+" = "+N(t))+" s.")],
traps:[TRAP(60*h+60*m+s,"Une heure vaut 3600 s (60 · 60), pas 60 s."),TRAP(3600*h+100*m+s,"Une minute vaut 60 s.")]});},
()=>{const h=R.int(1,7),m=R.int(3,57),s=R.int(5,55),t=3600*h+60*m+s;
return Qv("Écris "+M(N(t)+u("s"))+" en heures, minutes et secondes. Combien de <b>minutes</b> restent après les heures entières ?",m,
M(N(t)+" : 3600")+" : "+h+" h entières ("+M(N(3600*h))+" s). Reste "+M(N(t-3600*h)+" s")+" ; "+M(N(t-3600*h)+" : 60")+" : "+m+" min et "+s+" s. Donc "+hmsT(t)+".",
{ctx:"hms",guide:[GS("Combien d'heures entières dans "+M(N(t)+u("s"))+" ? (une heure = 3600 s)",h,M(h+" \\cdot 3600 = "+N(3600*h))+" ≤ "+M(N(t))+" < "+M(N(3600*(h+1)))+"."),GS("Combien de secondes restent après ces heures ?",t-3600*h,M(N(t)+" - "+N(3600*h)+" = "+N(t-3600*h))+" s."),GS("Combien de minutes entières dans ce reste ?",m,M(N(t-3600*h)+" = "+m+" \\cdot 60 + "+s)+" : "+m+" min et "+s+" s.")],
traps:[TRAP(Math.floor(t/ 60),"Ça, c'est le nombre total de minutes. Il faut d'abord retirer les heures entières.")]});},
()=>{const m=pickBy([5,10,25,35,40,50,55,20]),c=pickBy([["Un épisode de série dure","serie",[1]],["Le film a duré","film",[1,2]],["Le trajet Genève–Berne en voiture dure","geneve",[1,2]],["La randonnée a duré","rando",[2,3,4]]]),h=pickBy(c[2]),v=h+m/ 60;
return Qv(c[0]+" "+M(h+u("h")+"\\ "+two(m)+u("min"))+". Écris cette durée en heures, arrondie au centième.",v,
M(m+" : 60 \\approx "+N(+(m/ 60).toFixed(4)))+" h, donc environ "+Q(+v.toFixed(2),"h")+".",
{round:0.01,ctx:c[1],guide:[GS("Calcule "+M(m+" : 60")+" (au centième).",m/ 60,M(m+" : 60 \\approx "+N(+(m/ 60).toFixed(2)))+".",0.01),GS("Durée en heures, au centième ?",v,M(h+" + "+N(+(m/ 60).toFixed(2))+" \\approx "+N(+v.toFixed(2)))+" h.",0.01)],
traps:[TRAP(h+m/ 100,"Ce n'est pas "+h+","+two(m)+" h : il faut diviser "+m+" min par 60.")]});},
()=>{const s=60*R.int(7,13)+R.int(1,3)*15,h0=R.int(6,9),m0=R.int(36,58),dep=60*h0+m0,dur=R.int(140,330),arr=dep+dur,c=pickBy([["Un train","train"],["Un car scolaire","car"],["Un vol pour Lisbonne","avion"]]);
return Qv(c[0]+" part à "+horaire(dep)+" et arrive à "+horaire(arr)+". Combien de minutes dure le voyage ?",dur,
"De "+horaire(dep)+" à "+(h0+1)+" h 00 : "+(60-m0)+" min. De "+(h0+1)+" h 00 à "+horaire(arr)+" : "+hmT(arr-60*(h0+1))+". Total : "+hmT(dur)+" = "+dur+" min.",
{ctx:c[1],guide:[GS("Combien de minutes de "+horaire(dep)+" à "+(h0+1)+" h 00 ?",60-m0,M("60 - "+m0+" = "+(60-m0))+" min."),GS("Combien de minutes de "+(h0+1)+" h 00 à "+horaire(arr)+" ?",arr-60*(h0+1),hmT(arr-60*(h0+1))+" = "+(arr-60*(h0+1))+" min."),GS("Durée totale en minutes ?",dur,M((60-m0)+" + "+(arr-60*(h0+1))+" = "+dur)+" min.")],
traps:[TRAP((Math.floor(arr/ 60)-h0)*100+(arr%60)-m0,"On ne soustrait pas les horaires comme des nombres décimaux : une heure vaut 60 min. Complète d'abord jusqu'à l'heure pleine.")]});},
],
};


const UCOMP={
1:[
()=>{const c=pickBy([["Un guépard court à",30,"guepard"],["Un tram roule à",15,"tram"],["Une skieuse descend à",25,"ski"],["Un TGV roule à",80,"tgv"],["Une cycliste roule à",7.5,"velo"],["Un cheval galope à",12.5,"cheval"]]),ms=c[1],kmh=r6(ms*3.6);
return Qv(c[0]+" "+Q(kmh,"km/h")+". Quelle est sa vitesse en m/s ?",ms,
"En une heure : "+Q(kmh*1000,"m")+". En une seconde, 3600 fois moins : "+M(N(kmh*1000)+" : 3600 = "+N(ms))+" m/s. (Raccourci : "+M(N(kmh)+" : 3{,}6")+".)",
{ctx:c[2],guide:[GS("Combien de mètres parcourt-il en une heure ?",kmh*1000,Q(kmh,"km")+" = "+Q(kmh*1000,"m")+"."),GS("Une heure = 3600 s. Combien de mètres en une seconde ?",ms,M(N(kmh*1000)+" : 3600 = "+N(ms))+" m/s.")],
traps:[TRAP(r6(kmh*3.6),"Une vitesse en m/s est plus petite qu'en km/h : on divise par 3,6, on ne multiplie pas."),TRAP(r6(kmh*1000/ 60),"Ça, ce sont des mètres par minute. Une heure vaut 3600 secondes.")]});},
()=>{const c=pickBy([["Un sprinteur court à",10,"sprint"],["Une hirondelle vole à",15,"oiseau"],["Le vent souffle à",18,"vent"],["Un nageur olympique nage à",2,"nage"],["Un drone vole à",14,"drone"],["Une trottinette roule à",6,"trott"]]),ms=c[1],kmh=r6(ms*3.6);
return Qv(c[0]+" "+Q(ms,"m/s")+". Quelle est sa vitesse en km/h ?",kmh,
"En une heure (3600 s) : "+M(ms+" \\cdot 3600 = "+N(ms*3600))+" m = "+Q(kmh,"km")+". Donc "+Q(kmh,"km/h")+".",
{ctx:c[2],guide:[GS("Une heure = 3600 s. Combien de mètres en une heure ?",ms*3600,M(ms+" \\cdot 3600 = "+N(ms*3600))+" m."),GS("Écris cette distance en km : c'est la vitesse en km/h.",kmh,M(N(ms*3600)+" : 1000 = "+N(kmh))+" km/h.")],
traps:[TRAP(r6(ms/ 3.6),"Une vitesse en km/h est plus grande qu'en m/s : on multiplie par 3,6."),TRAP(ms*60/ 1000,"Une heure vaut 3600 secondes, pas 60.")]});},
()=>{const c=pickBy([["Un nageur avance à",75,"nage"],["Une marcheuse avance à",90,"marche"],["Un escalator monte à",30,"escalator"],["Un coureur de fond court à",250,"course"]]),mm=c[1],kmh=r6(mm*60/ 1000);
return Qv(c[0]+" "+Q(mm,"m/min")+". Quelle est sa vitesse en km/h ?",kmh,
"En une heure (60 min) : "+M(mm+" \\cdot 60 = "+N(mm*60))+" m, soit "+Q(kmh,"km")+". Donc "+Q(kmh,"km/h")+".",
{ctx:c[2],guide:[GS("Combien de mètres en une heure (60 min) ?",mm*60,M(mm+" \\cdot 60 = "+N(mm*60))+" m."),GS("En km, c'est la vitesse en km/h :",kmh,M(N(mm*60)+" : 1000 = "+N(kmh))+" km/h.")],
traps:[TRAP(r6(mm*3.6),"3,6 sert pour les m/s. Ici ce sont des mètres par minute : une heure = 60 min."),TRAP(mm*60,"C'est en mètres par heure : il faut encore passer en km.")]});},
],
2:[
()=>{const c=pickBy([["une fourmi",3.2,"fourmi"],["une coccinelle",5,"coccinelle"],["une tortue",7.5,"tortue"],["un paresseux",4.5,"paresseux"]]),cms=c[1],kmh=cms*3600/ 100000;
return Qv("On observe "+c[0]+" qui avance à "+Q(cms,"cm/s")+". Quelle est sa vitesse en km/h (au centième) ?",kmh,
"En une heure : "+M(N(cms)+" \\cdot 3600 = "+N(cms*3600))+" cm. "+M("1\\ \\text{km} = 100\\text{'}000"+u("cm"))+", donc "+M(N(cms*3600)+" : 100\\text{'}000 \\approx "+N(+kmh.toFixed(2)))+" km/h.",
{round:0.01,ctx:c[2],guide:[GS("Combien de centimètres en une heure (3600 s) ?",cms*3600,M(N(cms)+" \\cdot 3600 = "+N(cms*3600))+" cm."),GS("Un kilomètre = 100'000 cm. Vitesse en km/h (au centième) ?",kmh,M(N(cms*3600)+" : 100\\text{'}000 \\approx "+N(+kmh.toFixed(2)))+" km/h.",0.01)],
traps:[TRAP(cms*3.6,"3,6 transforme des m/s en km/h. Ici ce sont des cm/s : passe d'abord en m/s."),TRAP(cms*3600/ 1000,"1 km = 100'000 cm (et non 1000 cm).")]});},
()=>{const c=pickBy([["L'aluminium",2.7,"alu"],["Le fer",7.9,"fer"],["Le cuivre",8.9,"cuivre"],["L'argent",10.5,"argent"],["Le plomb",11.3,"plomb"],["L'or",19.3,"or"],["Le verre",2.5,"verre"]]),g=c[1];
return Qv(c[0]+" a une masse volumique de "+Q(g,"g/cm^3")+". Exprime-la en "+M("\\text{kg/m}^3")+".",r6(g*1000),
"Un mètre cube contient "+M("1\\text{'}000\\text{'}000"+u("cm^3"))+" : il pèse "+M(N(g)+" \\cdot 1\\text{'}000\\text{'}000 = "+N(g*1e6))+" g = "+Q(g*1000,"kg")+". Donc "+Q(g*1000,"kg/m^3")+".",
{ctx:c[2],guide:[GS("Combien de "+M("\\text{cm}^3")+" dans "+M("1"+u("m^3"))+" ? (100 cm de côté)",1e6,M("100 \\cdot 100 \\cdot 100 = 1\\text{'}000\\text{'}000")+"."),GS("Masse de "+M("1"+u("m^3"))+" en grammes ?",g*1e6,M(N(g)+" \\cdot 1\\text{'}000\\text{'}000 = "+N(g*1e6))+" g."),GSd("En kg : c'est la masse volumique en "+M("\\text{kg/m}^3")+".",g*1000,M(N(g*1e6)+" : 1000 = "+N(g*1000))+" kg.")],
traps:[TRAP(r6(g*1e6),"Ça, ce sont des grammes par m³ : il faut encore passer en kg."),TRAP(r6(g/ 1000),"Un m³ est bien plus grand qu'un cm³ : le nombre doit augmenter.")]});},
()=>{const c=pickBy([["Un robinet",12,"robinet"],["Une pompe d'arrosage",25,"pompe"],["Une fontaine",40,"fontaine"],["Une lance d'incendie",350,"pompier"]]),q=c[1],m3h=r6(q*60/ 1000);
return Qv(c[0]+" a un débit de "+Q(q,"L/min")+". Exprime ce débit en "+M("\\text{m}^3\\text{/h}")+".",m3h,
"En une heure : "+M(q+" \\cdot 60 = "+N(q*60))+" L. "+M("1"+u("m^3")+" = 1000"+u("L"))+", donc "+M(N(q*60)+" : 1000 = "+N(m3h))+" m³/h.",
{ctx:c[2],guide:[GS("Combien de litres en une heure ?",q*60,M(q+" \\cdot 60 = "+N(q*60))+" L."),GS("Un mètre cube = 1000 L. Débit en m³/h ?",m3h,M(N(q*60)+" : 1000 = "+N(m3h))+" m³/h.")],
traps:[TRAP(q*60,"C'est en litres par heure : il faut encore passer en m³."),TRAP(r6(q/ 1000/ 60),"En une heure il coule 60 fois plus qu'en une minute : on multiplie par 60.")]});},
()=>{const c=pickBy([["L'eau de mer",1025,"mer"],["Le béton",2400,"beton"],["La glace",920,"glace"],["Le granit",2700,"granit"],["Le bois de chêne",750,"chene"]]),k=c[1];
return Qv(c[0]+" a une masse volumique de "+Q(k,"kg/m^3")+". Exprime-la en "+M("\\text{g/cm}^3")+".",r6(k/ 1000),
M("1"+u("m^3"))+" pèse "+Q(k*1000,"g")+" et contient "+M("1\\text{'}000\\text{'}000"+u("cm^3"))+". Un cm³ pèse donc "+M(N(k*1000)+" : 1\\text{'}000\\text{'}000 = "+N(k/ 1000))+" g.",
{ctx:c[2],guide:[GS("Masse de "+M("1"+u("m^3"))+" en grammes ?",k*1000,Q(k,"kg")+" = "+Q(k*1000,"g")+"."),GSd("Un m³ = 1'000'000 cm³. Masse d'un cm³ (en g) ?",k/ 1000,M(N(k*1000)+" : 1\\text{'}000\\text{'}000 = "+N(k/ 1000))+" g.")],
traps:[TRAP(k*1000,"Un cm³ est bien plus petit qu'un m³ : le nombre doit diminuer."),TRAP(r6(k/ 1e6),"Passe aussi les kg en g (× 1000).")]});},
],
3:[
()=>{const a=pickBy([[14,56,"Un chamois","un lièvre","montagne"],[25,85,"Un faucon en piqué","un pigeon","oiseaux"],[11,36,"Un cycliste","un scooter","route"],[9,30,"Une coureuse","un trottinettiste","parc"]]),ms=a[0],kmh=a[1],d=r6(Math.abs(ms*3.6-kmh));
if(d===0)return UCOMP[3][0]();
const fast=ms*3.6>kmh?a[2]:a[3];
return Qv(a[2]+" va à "+Q(ms,"m/s")+" et "+a[3]+" à "+Q(kmh,"km/h")+". Quelle est la différence entre leurs vitesses, en km/h ?",d,
M(ms+u("m/s")+" = "+ms+" \\cdot 3{,}6 = "+N(ms*3.6)+u("km/h"))+". Différence : "+M(N(Math.max(ms*3.6,kmh))+" - "+N(Math.min(ms*3.6,kmh))+" = "+N(d))+" km/h (le plus rapide : "+fast.toLowerCase()+").",
{ctx:a[4],guide:[GSd("Pour comparer, il faut la même unité. Convertis "+Q(ms,"m/s")+" en km/h.",ms*3.6,M(ms+" \\cdot 3{,}6 = "+N(ms*3.6))+" km/h."),GS("Différence des vitesses en km/h ?",d,M(N(Math.max(ms*3.6,kmh))+" - "+N(Math.min(ms*3.6,kmh))+" = "+N(d))+" km/h.")],
traps:[TRAP(Math.abs(kmh-ms),"On ne compare pas des m/s et des km/h directement : convertis d'abord."),TRAP(r6(Math.abs(ms/ 3.6-kmh)),"Des m/s vers des km/h, on multiplie par 3,6.")]});},
()=>{const c=pickBy([[1.2,"Une pompe vide une cave à raison de","cave"],[0.9,"Un arroseur automatique débite","jardin"],[4.8,"Une station de lavage consomme","lavage"],[2.4,"Une petite cascade débite","cascade"]]),q=c[0],lmin=r6(q*1000/ 60);
return Qv(c[1]+" "+Q(q,"m^3/h")+". Exprime ce débit en L/min.",lmin,
Q(q,"m^3")+" = "+Q(q*1000,"L")+" en une heure. En une minute : "+M(N(q*1000)+" : 60 = "+N(lmin))+" L/min.",
{ctx:c[2],guide:[GS("Combien de litres en une heure ?",q*1000,M(N(q)+" \\cdot 1000 = "+N(q*1000))+" L."),GS("Une heure = 60 min. Litres par minute ?",lmin,M(N(q*1000)+" : 60 = "+N(lmin))+" L/min.")],
traps:[TRAP(q*1000,"C'est le débit en L/h : divise encore par 60."),TRAP(r6(q*1000/ 3600),"On veut des litres par minute (et non par seconde) : une heure = 60 min.")]});},
()=>{const c=pickBy([[20400,"Le son parcourt environ","dans l'air","son-air"],[88800,"Le son parcourt environ","dans l'eau","son-eau"],[1800,"Une balle de tennis de table parcourt","lors d'un smash","pingpong"],[840,"Un colibri parcourt","en vol","colibri"]]),mm=c[0],ms=r6(mm/ 60);
return Qv(c[1]+" "+Q(mm,"m")+" par minute "+c[2]+". Quelle est sa vitesse en m/s ?",ms,
"Une minute = 60 s : "+M(N(mm)+" : 60 = "+N(ms))+" m/s.",
{ctx:c[3],guide:[GS("En une seconde, on parcourt 60 fois moins qu'en une minute. Vitesse en m/s ?",ms,M(N(mm)+" : 60 = "+N(ms))+" m/s.")],
traps:[TRAP(r6(mm/ 3.6),"3,6 sert à passer des km/h aux m/s. Ici, ce sont des mètres par minute."),TRAP(r6(mm/ 3600),"Une minute vaut 60 s, pas 3600 s.")]});},
],
};


const VIT={
1:[
()=>{const c=pickBy([["Un faucon pèlerin en chasse parcourt","m","s",50,3,"faucon","m/s"],["Une cycliste parcourt","km","h",18,3,"velo","km/h"],["Un TGV parcourt","km","h",280,2,"tgv","km/h"],["Une coureuse parcourt","m","s",6,45,"course","m/s"],["Un bateau parcourt","km","h",24,4,"bateau","km/h"]]);
const v=c[3]+R.int(-2,2)*(c[3]>=50?5:1),t=c[4]+R.int(0,2),d=v*t;
return Qv(c[0]+" "+Q(d,c[1])+" en "+Q(t,c[2])+". Quelle est sa vitesse moyenne (en "+c[6]+") ?",v,
M("v = \\frac{d}{t} = \\frac{"+N(d)+"}{"+t+"} = "+N(v))+" "+c[6]+".",
{ctx:c[5],
guide:[GS("La vitesse est la distance parcourue en une unité de temps : "+M("v = \\frac{d}{t}")+". Calcule "+M(N(d)+" : "+t)+".",v,M(N(d)+" : "+t+" = "+N(v))+" "+c[6]+".")],
traps:[TRAP(d*t,"On ne multiplie pas : la vitesse, c'est la distance divisée par la durée."),TRAP(r6(t/ d),"C'est l'inverse : distance divisée par durée.")]});},
()=>{const c=pickBy([["Pendant un orage, on entend le tonnerre","s","après avoir vu l'éclair. Le son va à 340 m/s. À quelle distance (en m) la foudre est-elle tombée ?",340,[3,4,5,6,7,9],"m","orage"],["Un train roule à 120 km/h pendant","h",". Quelle distance parcourt-il (en km) ?",120,[1.5,2.5,3.5,0.75],"km","train"],["Une hirondelle vole à 15 m/s pendant","s",". Quelle distance parcourt-elle (en m) ?",15,[12,25,40,75],"m","oiseau"]]);
const t=pickBy(c[4]),v=c[3],d=r6(v*t);
return Qv(c[0]+" "+Q(t,c[1])+(/^[.,]/.test(c[2])?"":" ")+c[2],d,M("d = v \\cdot t = "+v+" \\cdot "+N(t)+" = "+N(d))+" "+c[5]+".",
{ctx:c[6],guide:[GS("En une "+(c[1]==="h"?"heure":"seconde")+", on parcourt "+v+" "+c[5]+". Et en "+Q(t,c[1])+" ? ("+M("d = v \\cdot t")+")",d,M(v+" \\cdot "+N(t)+" = "+N(d))+" "+c[5]+".")],
traps:[TRAP(r6(v/ t),"La distance augmente avec la durée : on multiplie la vitesse par la durée.")]});},
()=>{const c=pickBy([[80,[260,340,180,300],"Une voiture roule à 80 km/h. Combien d'heures lui faut-il pour parcourir","voiture"],[12,[30,54,42],"Un randonneur à vélo roule à 12 km/h. Combien d'heures lui faut-il pour parcourir","rando"],[900,[3150,2250,4950],"Un avion de ligne vole à 900 km/h. Combien d'heures dure un vol de","avion"]]);
const v=c[0],d=pickBy(c[1]),t=r6(d/ v);
return Qv(c[2]+" "+Q(d,"km")+" ?",t,M("t = \\frac{d}{v} = \\frac{"+N(d)+"}{"+v+"} = "+N(t))+" h"+(Number.isInteger(t)?"":", soit "+hmT(Math.round(t*60)))+".",
{ctx:c[3],guide:[GS("Chaque heure, on parcourt "+v+" km. Combien de fois "+v+" km dans "+N(d)+" km ? ("+M("t = \\frac{d}{v}")+")",t,M(N(d)+" : "+v+" = "+N(t))+" h.")],
traps:[TRAP(d*v,"On ne multiplie pas : la durée, c'est la distance divisée par la vitesse."),TRAP(r6(v/ d),"C'est l'inverse : distance divisée par vitesse.")]});},
],
2:[
()=>{const c=pickBy([[24,105,"Une cycliste parcourt","velo"],[16,75,"Une équipe d'aviron parcourt","aviron"],[64,45,"Un car parcourt","car"],[48,135,"Un train régional parcourt","train"]]);
const v=c[0],min=c[1],d=r6(v*min/ 60);
return Qv(c[2]+" "+Q(d,"km")+" en "+hmT(min)+". Quelle est sa vitesse moyenne en km/h ?",v,
hmT(min)+" = "+Q(r6(min/ 60),"h")+". "+M("v = \\frac{"+N(d)+"}{"+N(r6(min/ 60))+"} = "+v)+" km/h.",
{ctx:c[3],guide:[GSd("Écris "+hmT(min)+" en heures (nombre décimal).",min/ 60,M((min%60)+" : 60 = "+N(r6((min%60)/ 60)))+", donc "+Q(r6(min/ 60),"h")+"."),GS("Vitesse en km/h ?",v,M(N(d)+" : "+N(r6(min/ 60))+" = "+v)+" km/h.")],
traps:[TRAP(r6(d/(Math.floor(min/ 60)+(min%60)/ 100)),"Attention : "+hmT(min)+" n'est pas "+Math.floor(min/ 60)+","+two(min%60)+" h. Divise les minutes par 60.")]});},
()=>{const v=pickBy([72,90,84,96,66]),min=pickBy([25,35,40,50,55]),d=r6(v*min/ 60),c=pickBy([["Une voiture roule à","voiture"],["Un train roule à","train"],["Un bus express roule à","bus"]]);
return Qv(c[0]+" "+Q(v,"km/h")+". Combien de minutes lui faut-il pour parcourir "+Q(d,"km")+" ?",min,
M("t = \\frac{"+N(d)+"}{"+v+"} = "+N(r6(d/ v)))+" h, soit "+M(N(r6(d/ v))+" \\cdot 60 = "+min)+" min. (Ou : "+v+" km/h = "+N(r6(v/ 60)).replace("{,}",",")+" km par minute.)",
{ctx:c[1],guide:[GSd("Combien de km parcourt-on en une minute ? ("+M(v+" : 60")+")",v/ 60,M(v+" : 60 = "+N(r6(v/ 60)))+" km par minute."),GS("Combien de minutes pour "+Q(d,"km")+" ?",min,M(N(d)+" : "+N(r6(v/ 60))+" = "+min)+" min.")],
traps:[TRAP(r6(d/ v),"Ça, c'est la durée en heures. La question demande des minutes."),TRAP(r6(d/ v*100),"Une heure vaut 60 minutes, pas 100.")]});},
()=>{const v=pickBy([85,75,95,65]),min=pickBy([144,108,132,156]),d=r6(v*min/ 60),c=pickBy([["Un camion roule à","camion"],["Un bateau à moteur file à","bateau"],["Un car de touristes roule à","car"]]);
return Qv(c[0]+" "+Q(v,"km/h")+" pendant "+hmT(min)+". Quelle distance parcourt-il (en km) ?",d,
hmT(min)+" = "+Q(r6(min/ 60),"h")+". "+M("d = "+v+" \\cdot "+N(r6(min/ 60))+" = "+N(d))+" km.",
{ctx:c[1],guide:[GSd("Écris "+hmT(min)+" en heures (nombre décimal).",min/ 60,M((min%60)+" : 60 = "+N(r6((min%60)/ 60)))+", donc "+Q(r6(min/ 60),"h")+"."),GS("Distance : "+M("d = v \\cdot t")+" ?",d,M(v+" \\cdot "+N(r6(min/ 60))+" = "+N(d))+" km.")],
traps:[TRAP(r6(v*(Math.floor(min/ 60)+(min%60)/ 100)),"Attention : "+hmT(min)+" n'est pas "+Math.floor(min/ 60)+","+two(min%60)+" h.")]});},
()=>{const c=pickBy([[1.5,"Un escargot avance à","mm/s","escargot"],[3,"Une chenille avance à","mm/s","chenille"],[5,"Un glacier de montagne avance de","cm/jour","glacier"]]);
if(c[2]==="cm/jour"){const j=pickBy([30,365,120]),d=r6(c[0]*j/ 100);return Qv(c[1]+" "+Q(c[0],"cm")+" par jour. De combien de mètres avance-t-il en "+j+" jours ?",d,M(c[0]+" \\cdot "+j+" = "+c[0]*j)+" cm = "+Q(d,"m")+".",{ctx:c[3],guide:[GS("Combien de cm en "+j+" jours ?",c[0]*j,M(c[0]+" \\cdot "+j+" = "+c[0]*j)+" cm."),GS("En mètres ?",d,M(c[0]*j+" : 100 = "+N(d))+" m.")],traps:[TRAP(c[0]*j,"C'est en centimètres : 1 m = 100 cm.")]});}
const d=r6(c[0]*3600/ 1000);
return Qv(c[1]+" "+Q(c[0],c[2])+". Quelle distance parcourt-"+(c[3]==="chenille"?"elle":"il")+" en une heure (en m) ?",d,"Une heure = 3600 s : "+M(N(c[0])+" \\cdot 3600 = "+N(c[0]*3600))+" mm = "+Q(d,"m")+".",
{ctx:c[3],guide:[GS("Combien de mm en une heure (3600 s) ?",c[0]*3600,M(N(c[0])+" \\cdot 3600 = "+N(c[0]*3600))+" mm."),GS("En mètres (1 m = 1000 mm) ?",d,M(N(c[0]*3600)+" : 1000 = "+N(d))+" m.")],traps:[TRAP(c[0]*60/ 1000,"Une heure vaut 3600 secondes, pas 60."),TRAP(c[0]*3600,"C'est en millimètres : 1 m = 1000 mm.")]});},
],
3:[
()=>{const[v1,v2,dd]=pickBy([[40,60,120],[60,120,120],[30,60,60],[60,90,180],[40,120,120],[60,40,240],[90,60,180],[80,120,240]]),tt=dd/ v1+dd/ v2,vm=(2*dd)/ tt,c=pickBy([["Une voiture fait un aller","voiture"],["Un motard fait un aller","moto"],["Une cycliste fait un aller","velo"]]);
const V1=c[1]==="velo"?v1/ 4:v1,V2=c[1]==="velo"?v2/ 4:v2,D=c[1]==="velo"?dd/ 4:dd;
return Qv(c[0]+" de "+Q(D,"km")+" à "+Q(V1,"km/h")+" et le retour à "+Q(V2,"km/h")+". Quelle est sa vitesse moyenne sur l'aller-retour (en km/h) ?",(2*D)/(D/ V1+D/ V2),
"Durées : "+M(N(D)+" : "+N(V1)+" = "+N(r6(D/ V1)))+" h et "+M(N(D)+" : "+N(V2)+" = "+N(r6(D/ V2)))+" h. Total "+M(N(r6(D/ V1+D/ V2)))+" h pour "+M(N(2*D))+" km : "+M("v = "+N(r6(vm*D/ dd)))+" km/h (et non la moyenne des deux vitesses).",
{ctx:c[1],
guide:[GSd("Durée de l'aller (en h) ?",D/ V1,M(N(D)+" : "+N(V1)+" = "+N(r6(D/ V1)))+" h."),GSd("Durée du retour (en h) ?",D/ V2,M(N(D)+" : "+N(V2)+" = "+N(r6(D/ V2)))+" h."),GS("Vitesse moyenne = distance totale ÷ durée totale. Combien ?",(2*D)/(D/ V1+D/ V2),M(N(2*D)+" : "+N(r6(D/ V1+D/ V2))+" = "+N(r6(vm*D/ dd)))+" km/h.")],
traps:[TRAP((V1+V2)/ 2,"On ne fait jamais la moyenne des vitesses : on roule plus longtemps à la vitesse la plus lente. Divise la distance totale par la durée totale.")]});},
()=>{const[m1,v1,m2,v2]=pickBy([[30,60,90,100],[20,90,40,60],[45,80,15,120],[40,45,80,90],[30,50,90,110]]),d1=v1*m1/ 60,d2=v2*m2/ 60,vm=(d1+d2)/((m1+m2)/ 60),c=pickBy([["Un car roule","car"],["Une voiture roule","voiture"],["Un train régional roule","train"]]);
if(vm===(v1+v2)/ 2)return VIT[3][1]();
return Qv(c[0]+" "+m1+" min à "+Q(v1,"km/h")+", puis "+(m2>=60?hmT(m2):m2+" min")+" à "+Q(v2,"km/h")+". Quelle est sa vitesse moyenne sur tout le trajet (en km/h) ?",vm,
"Distances : "+M(v1+" \\cdot "+N(r6(m1/ 60))+" = "+N(d1))+" km et "+M(v2+" \\cdot "+N(r6(m2/ 60))+" = "+N(d2))+" km. Total "+M(N(d1+d2))+" km en "+M(N(r6((m1+m2)/ 60)))+" h : "+M("v = "+N(r6(vm)))+" km/h.",
{ctx:c[1],guide:[GS("Distance de la première partie (km) ?",d1,M(v1+" \\cdot "+N(r6(m1/ 60))+" = "+N(d1))+" km."),GS("Distance de la deuxième partie (km) ?",d2,M(v2+" \\cdot "+N(r6(m2/ 60))+" = "+N(d2))+" km."),GS("Distance totale : durée totale (en h). Vitesse moyenne ?",vm,M(N(d1+d2)+" : "+N(r6((m1+m2)/ 60))+" = "+N(r6(vm)))+" km/h.")],
traps:[TRAP((v1+v2)/ 2,"On ne fait pas la moyenne des deux vitesses : les deux parties ne durent pas aussi longtemps.")]});},
()=>{const c=pickBy([[100,9.58,"Usain Bolt détient le record du 100 m","bolt"],[400,43.03,"Wayde van Niekerk détient le record du 400 m","400m"],[200,21.34,"Florence Griffith-Joyner détient le record du 200 m","flojo"],[1500,206,"Hicham El Guerrouj détient le record du 1500 m","1500m"]]),d=c[0],t=c[1],kmh=d/ t*3.6;
return Qv(c[2]+" en "+(t>60?Math.floor(t/ 60)+" min "+two(t%60)+" s":Q(t,"s"))+". Quelle a été sa vitesse moyenne en km/h (au dixième) ?",kmh,
M("v = \\frac{"+N(d)+"}{"+N(t)+"} \\approx "+N(+(d/ t).toFixed(3)))+" m/s, puis "+M("\\cdot 3{,}6")+" : environ "+Q(+kmh.toFixed(1),"km/h")+".",
{round:0.1,ctx:c[3],guide:[...(t>60?[GS("Durée en secondes ?",t,Math.floor(t/ 60)+" min "+(t%60)+" s = "+M(N(t))+" s.")]:[]),GS("Vitesse en m/s (au millième) ?",d/ t,M(N(d)+" : "+N(t)+" \\approx "+N(+(d/ t).toFixed(3)))+" m/s.",0.001),GS("En km/h (au dixième) ?",kmh,M(N(+(d/ t).toFixed(3))+" \\cdot 3{,}6 \\approx "+N(+kmh.toFixed(1)))+" km/h.",0.1)],
traps:[TRAP(d/ t,"Ça, c'est la vitesse en m/s. On la demande en km/h (× 3,6)."),TRAP(d/ t/ 3.6,"Des m/s vers les km/h, on multiplie par 3,6.")]});},
()=>{const t=pickBy([4,6,7,9,12]),v=340,d=v*t,c=pickBy([["Pendant un orage, Noé compte","orage"],["En montagne, une randonneuse compte","montagne"]]);
return Qv(c[0]+" "+t+" secondes entre l'éclair et le tonnerre. Le son va à "+Q(v,"m/s")+" et la lumière arrive presque instantanément. À quelle distance (en km) la foudre est-elle tombée ?",d/ 1000,
M("d = 340 \\cdot "+t+" = "+N(d))+" m = "+Q(d/ 1000,"km")+". (Raccourci : environ 3 secondes par kilomètre.)",
{ctx:c[1],guide:[GS("Distance parcourue par le son, en mètres ?",d,M("340 \\cdot "+t+" = "+N(d))+" m."),GS("En km ?",d/ 1000,M(N(d)+" : 1000 = "+N(d/ 1000))+" km.")],
traps:[TRAP(d,"C'est la distance en mètres : la question demande des km."),TRAP(r6(t/ 3),"Le raccourci « 3 s par km » donne une estimation ; ici on calcule avec 340 m/s.")]});},
],
};


const MET=[["d'aluminium",2.7,"alu"],["de fer",7.9,"fer"],["de cuivre",8.9,"cuivre"],["d'argent",10.5,"argent"],["de plomb",11.3,"plomb"],["d'or",19.3,"or"],["de verre",2.5,"verre"]];
const GQ={
1:[
()=>{const m=pickBy(MET),V=R.int(12,80),mass=r6(m[1]*V);
return Qv("Un cube "+m[0]+" a un volume de "+Q(V,"cm^3")+" et une masse de "+Q(mass,"g")+". Calcule sa masse volumique (en "+M("\\text{g/cm}^3")+").",m[1],
M("\\rho = \\frac{m}{V} = \\frac{"+N(mass)+"}{"+V+"} = "+N(m[1]))+" g/cm³ : chaque cm³ pèse "+N(m[1]).replace("{,}",",")+" g.",
{ctx:m[2],guide:[GS("La masse volumique est la masse d'un cm³ : "+M("\\rho = \\frac{m}{V}")+". Calcule "+M(N(mass)+" : "+V)+".",m[1],M(N(mass)+" : "+V+" = "+N(m[1]))+" g/cm³.")],
traps:[TRAP(r6(V/ mass),"C'est l'inverse : masse divisée par volume."),TRAP(r6(mass*V),"On divise la masse par le volume.")]});},
()=>{const c=pickBy([["L'huile d'olive",0.92,"L","kg","Quelle est la masse de","huile"],["Le lait",1.03,"L","kg","Quelle est la masse de","lait"],["L'essence",0.75,"L","kg","Quelle est la masse de","essence"],["Le miel",1.4,"L","kg","Quelle est la masse de","miel"]]),V=pickBy([5,12,20,25,8]),mass=r6(c[1]*V);
return Qv(c[0]+" a une masse volumique de "+M(N(c[1])+u("kg/L"))+". "+c[4]+" "+Q(V,"L")+" (en kg) ?",mass,M("m = \\rho \\cdot V = "+N(c[1])+" \\cdot "+V+" = "+N(mass))+" kg.",
{ctx:c[5],guide:[GS("Un litre pèse "+N(c[1]).replace("{,}",",")+" kg. Et "+V+" litres ? ("+M("m = \\rho \\cdot V")+")",mass,M(N(c[1])+" \\cdot "+V+" = "+N(mass))+" kg.")],
traps:[TRAP(r6(V/ c[1]),"On cherche une masse : masse = masse volumique × volume.")]});},
()=>{const m=pickBy(MET),V=R.int(6,60),mass=r6(m[1]*V),obj=pickBy(["Une statuette","Un presse-papier","Une médaille","Une pièce de collection"]);
return Qv(obj+" "+m[0]+" ("+M(N(m[1])+u("g/cm^3"))+") a une masse de "+Q(mass,"g")+". Quel est son volume (en "+M("\\text{cm}^3")+") ?",V,M("V = \\frac{m}{\\rho} = \\frac{"+N(mass)+"}{"+N(m[1])+"} = "+V)+" cm³.",
{ctx:m[2]+"-obj",guide:[GS("Chaque cm³ pèse "+N(m[1]).replace("{,}",",")+" g. Combien de cm³ pour "+N(mass).replace("{,}",",").replace("\\text{'}","'")+" g ? ("+M("V = \\frac{m}{\\rho}")+")",V,M(N(mass)+" : "+N(m[1])+" = "+V)+" cm³.")],
traps:[TRAP(r6(mass*m[1]),"On cherche un volume : volume = masse ÷ masse volumique."),TRAP(r6(m[1]/ mass),"C'est l'inverse : masse divisée par masse volumique.")]});},
],
2:[
()=>{let L=R.int(7,12),l=R.int(5,8),h=pickBy([2.5,3,3.5,4]);const c=pickBy([["une salle de classe","classe"],["une pièce","chambre"],["un local de musique","musique"]]);
if(c[1]==="chambre"){L-=3;l-=2;h=h>3?2.5:h;}
const V=r6(L*l*h),mass=r6(1.2*V);
return Qv("À 20 °C, l'air a une masse volumique de "+M("1{,}2"+u("kg/m^3"))+". Quelle est la masse de l'air contenu dans "+c[0]+" de "+Q(L,"m")+" sur "+Q(l,"m")+" et "+Q(h,"m")+" de haut (en kg) ?",mass,
M("V = "+L+" \\cdot "+l+" \\cdot "+N(h)+" = "+N(V))+" m³ ; "+M("m = 1{,}2 \\cdot "+N(V)+" = "+N(mass))+" kg. Plus qu'on ne le pense !",
{ctx:c[1],fig:FIG.box(L+" m",l+" m",N(h).replace("{,}",",")+" m"),guide:[GS("Volume de la pièce (en m³) ?",V,M(L+" \\cdot "+l+" \\cdot "+N(h)+" = "+N(V))+" m³."),GS("Masse de l'air : "+M("m = \\rho \\cdot V")+" ?",mass,M("1{,}2 \\cdot "+N(V)+" = "+N(mass))+" kg.")],
traps:[TRAP(r6(V/ 1.2),"On cherche une masse : masse = masse volumique × volume."),TRAP(r6(1.2*(L+l+h)),"Le volume d'un pavé est le produit des trois dimensions.")]});},
()=>{const m=pickBy(MET),V=R.int(2,9),mass=r6(m[1]*V),obj=pickBy(["Une bague","Un pendentif","Une pièce","Un bouton"]);
return Qv(obj+" "+m[0]+" a une masse de "+Q(mass,"g")+". La masse volumique de ce métal est "+Q(m[1]*1000,"kg/m^3")+". Quel est son volume (en "+M("\\text{cm}^3")+") ?",V,
Q(m[1]*1000,"kg/m^3")+" = "+M(N(m[1])+u("g/cm^3"))+". "+M("V = \\frac{"+N(mass)+"}{"+N(m[1])+"} = "+V)+" cm³.",
{ctx:m[2]+"-bijou",guide:[GS("Convertis la masse volumique en "+M("\\text{g/cm}^3")+" (divise par 1000).",m[1],M(N(m[1]*1000)+u("kg/m^3")+" = "+N(m[1])+u("g/cm^3"))+"."),GS("Volume : "+M("V = \\frac{m}{\\rho}")+" ?",V,M(N(mass)+" : "+N(m[1])+" = "+V)+" cm³.")],
traps:[TRAP(r6(mass/(m[1]*1000)),"Les unités ne vont pas ensemble : convertis d'abord la masse volumique en g/cm³."),TRAP(r6(mass*m[1]),"Volume = masse ÷ masse volumique.")]});},
()=>{const c=pickBy([[4.3,8.2,"tonnes de bois de sapin occupent","sapin"],[6.5,5.2,"tonnes de sable sec occupent","sable"],[3.6,4.8,"tonnes de neige tassée occupent","neige"],[9.2,3.4,"tonnes de pierres occupent","pierre"]]),rho=c[0]*1000/ c[1];
return Qv(M(N(c[0]))+" "+c[2]+" "+Q(c[1],"m^3")+". Quelle est leur masse volumique en "+M("\\text{kg/m}^3")+" (à l'unité) ?",rho,
Q(c[0],"t")+" = "+Q(c[0]*1000,"kg")+". "+M("\\rho = \\frac{"+N(c[0]*1000)+"}{"+N(c[1])+"} \\approx "+N(Math.round(rho)))+" kg/m³.",
{round:1,ctx:c[3],guide:[GS("Convertis la masse en kg.",c[0]*1000,Q(c[0],"t")+" = "+Q(c[0]*1000,"kg")+"."),GS("Masse volumique (à l'unité) ?",rho,M(N(c[0]*1000)+" : "+N(c[1])+" \\approx "+N(Math.round(rho)))+" kg/m³.",1)],
traps:[TRAP(c[0]/ c[1],"C'est en tonnes par m³ : on la demande en kg/m³ (1 t = 1000 kg)."),TRAP(c[1]/ c[0]*1000,"Masse divisée par volume, pas l'inverse.")]});},
],
3:[
()=>{const c=pickBy([[2.4,15,"Une piscine gonflable de","remplie avec un tuyau qui débite","piscine"],[1.8,12,"Une cuve de récupération d'eau de pluie de","remplie par une pompe qui débite","cuve"],[0.9,18,"Un aquarium de","rempli avec un robinet qui débite","aquarium"]]),V=c[0],q=c[1],t=V*1000/ q;
return Qv(c[2]+" "+Q(V,"m^3")+" est "+c[3]+" "+Q(q,"L/min")+". Combien de minutes faut-il pour la remplir ?",t,
Q(V,"m^3")+" = "+Q(V*1000,"L")+". "+M("t = \\frac{"+N(V*1000)+"}{"+q+"} = "+N(t))+" min"+(t>=60?", soit "+hmT(t):"")+".",
{ctx:c[4],guide:[GS("Convertis le volume en litres.",V*1000,Q(V,"m^3")+" = "+Q(V*1000,"L")+"."),GS("Il coule "+q+" L chaque minute. Combien de minutes ? ("+M("t = \\frac{V}{\\text{débit}}")+")",t,M(N(V*1000)+" : "+q+" = "+N(t))+" min.")],
traps:[TRAP(V/ q,"Convertis d'abord les m³ en litres (1 m³ = 1000 L)."),TRAP(V*1000*q,"Durée = volume ÷ débit.")]});},
()=>{const c=pickBy([[10,25,"Une fontaine remplit un seau de","fontaine"],[6,15,"Un robinet remplit un arrosoir de","arrosoir"],[1.5,9,"Un distributeur remplit une bouteille de","bouteille"]]),V=c[0],s=c[1],q=V/ s*60;
return Qv(c[2]+" "+Q(V,"L")+" en "+Q(s,"s")+". Quel est son débit en L/min ?",q,
"En une seconde : "+M(N(V)+" : "+s+" = "+N(r6(V/ s)))+" L. En une minute : "+M(N(r6(V/ s))+" \\cdot 60 = "+N(q))+" L/min.",
{ctx:c[3],guide:[GS("Combien de litres en une seconde ?",V/ s,M(N(V)+" : "+s+" = "+N(r6(V/ s)))+" L/s."),GS("Et en une minute ?",q,M(N(r6(V/ s))+" \\cdot 60 = "+N(q))+" L/min.")],
traps:[TRAP(V/ s,"Ça, c'est le débit en litres par seconde : il en coule 60 fois plus en une minute."),TRAP(s/ V,"Débit = volume ÷ durée.")]});},
()=>{const q=pickBy([8,9,12,15]),m=R.int(4,9),s=30,t=m+s/ 60,V=q*t,c=pickBy([["Une douche","douche"],["Un tuyau d'arrosage","jardin"],["Le robinet de la cuisine","cuisine"]]);
return Qv(c[0]+" a un débit de "+Q(q,"L/min")+". Combien de litres coulent en "+M(m+u("min")+"\\ "+s+u("s"))+" ?",V,
M(m+u("min")+"\\ 30"+u("s")+" = "+N(t)+u("min"))+". "+M("V = "+q+" \\cdot "+N(t)+" = "+N(V))+" L.",
{ctx:c[1],guide:[GS("Écris la durée en minutes (nombre décimal).",t,M("30"+u("s")+" = 0{,}5"+u("min"))+", donc "+Q(t,"min")+"."),GS("Volume : débit × durée ?",V,M(q+" \\cdot "+N(t)+" = "+N(V))+" L.")],
traps:[TRAP(q*(m+0.3),"30 s, c'est une demi-minute : 0,5 min (pas 0,3)."),TRAP(q*m,"N'oublie pas les 30 secondes.")]});},
],
};



const who=()=>pickBy(["Sam","Lina","Noé","Inès","Yanis","Léa"]);
UTEMPS[2].push(()=>{const h=R.int(1,4),k=pickBy([2,3,4,5]),v=r6(h+k/ 10),min=Math.round(v*60),w=who();
return Qv(w+" écrit : « "+Q(v,"h")+" = "+h+" h "+10*k+" min ». Trouve son erreur, puis donne la bonne durée <b>en minutes</b>.",min,
"Erreur : la partie décimale est une fraction d'heure, pas des minutes. "+M("0{,}"+k+" \\cdot 60 = "+6*k)+" min, donc "+h+" h "+two(6*k)+" min = "+M(min)+" min.",
{ctx:"erreur",guide:[GS("Combien de minutes font "+M("0{,}"+k+u("h"))+" ? (multiplie par 60)",6*k,M("0{,}"+k+" \\cdot 60 = "+6*k)+" min, et non "+10*k+" min."),GS("Durée totale en minutes ?",min,M(60*h+" + "+6*k+" = "+min)+" min.")],
traps:[TRAP(60*h+10*k,"C'est le résultat de "+w+" : "+N(v).replace("{,}",",")+" h n'est pas "+h+" h "+10*k+" min.")]});});
UCOMP[2].push(()=>{const ms=pickBy([15,20,25,12.5]),kmh=r6(ms*3.6),w=who();
return Qv(w+" convertit "+Q(kmh,"km/h")+" en m/s : « "+M(N(kmh)+" \\cdot 3{,}6 = "+N(r6(kmh*3.6)))+" m/s ». Trouve l'erreur, puis donne la bonne vitesse en m/s.",ms,
"Erreur : une vitesse en m/s est plus petite qu'en km/h ; il fallait diviser. "+M(N(kmh)+" : 3{,}6 = "+N(ms))+" m/s.",
{ctx:"erreur",guide:[GS("Des km/h vers les m/s, le nombre doit diminuer : on divise par 3,6. Résultat ?",ms,M(N(kmh)+" : 3{,}6 = "+N(ms))+" m/s.")],
traps:[TRAP(r6(kmh*3.6),"C'est le résultat de "+w+" : "+N(r6(kmh*3.6)).replace("{,}",",")+" m/s, ce serait plus de "+Math.round(kmh*13)+" km/h !")]});});
VIT[3].push(()=>{const mn=pickBy([15,45,20,40]),v=pickBy([60,72,48]),d=r6(v*(1+mn/ 60)),wrong=d/(1+mn/ 100),w=who();
return Qv("Un car parcourt "+Q(d,"km")+" en 1 h "+mn+" min. "+w+" écrit : « 1 h "+mn+" min "+M("= 1{,}"+mn+u("h"))+", donc "+M("v = "+N(d)+" : 1{,}"+mn+" \\approx "+N(+wrong.toFixed(1)))+" km/h ». Trouve l'erreur, puis donne la bonne vitesse (en km/h).",v,
"Erreur : "+mn+" min ne font pas 0,"+mn+" h. "+M(mn+" : 60 = "+N(r6(mn/ 60)))+", donc "+M(N(r6(1+mn/ 60))+u("h"))+" et "+M("v = "+N(d)+" : "+N(r6(1+mn/ 60))+" = "+v)+" km/h.",
{ctx:"erreur",guide:[GSd("Écris 1 h "+mn+" min en heures décimales.",1+mn/ 60,M(mn+" : 60 = "+N(r6(mn/ 60)))+", donc "+M(N(r6(1+mn/ 60)))+" h."),GS("Bonne vitesse ?",v,M(N(d)+" : "+N(r6(1+mn/ 60))+" = "+v)+" km/h.")],
traps:[TRAP(wrong,"C'est le résultat de "+w+" : il a compté 100 minutes dans une heure ; reprends la conversion.")]});});
GQ[2].push(()=>{const m=pickBy(MET.slice(0,5)),V=R.int(12,40),mass=r6(m[1]*V),w=who();
return Qv("Un bloc "+m[0]+" de "+Q(V,"cm^3")+" pèse "+Q(mass,"g")+". "+w+" calcule sa masse volumique : « "+M("\\rho = "+V+" : "+N(mass)+" \\approx "+N(+(V/ mass).toFixed(3)))+" g/cm³ ». Trouve l'erreur, puis donne la bonne masse volumique.",m[1],
"Erreur : "+w+" a divisé le volume par la masse. "+M("\\rho = \\frac{m}{V} = "+N(mass)+" : "+V+" = "+N(m[1]))+" g/cm³.",
{ctx:"erreur",guide:[GS("La masse volumique, c'est la masse d'un cm³ : "+M("\\rho = \\frac{m}{V}")+". Calcule-la.",m[1],M(N(mass)+" : "+V+" = "+N(m[1]))+" g/cm³.")],
traps:[TRAP(V/ mass,"C'est le résultat de "+w+" : il faut la masse divisée par le volume.")]});});

VIT[2].push(()=>{const c=pickBy([[300,2,"Un TGV","tgv"],[240,3,"Un car","car"],[180,2,"Une voiture","voiture"],[450,5,"Un camion","camion"]]),d=c[0]-R.int(2,6),mn=60*c[1]-R.int(2,4),v=d/(mn/ 60);
return Qv("<b>Sans calculatrice</b> : "+c[2]+" parcourt "+Q(d,"km")+" en "+hmT(mn)+". Donne un ordre de grandeur de sa vitesse moyenne (à 10 km/h près).",v,
"Environ "+c[0]+" km en environ "+c[1]+" h : "+M(c[0]+" : "+c[1]+" = "+c[0]/ c[1])+" km/h. (Valeur exacte : "+M("\\approx "+N(+v.toFixed(1)))+" km/h.)",
{round:10,ctx:"estim-"+c[3],guide:[GS("Arrondis : la distance fait environ "+c[0]+" km et la durée environ "+c[1]+" h. Combien font "+M(c[0]+" : "+c[1])+" ?",c[0]/ c[1],M(c[0]+" : "+c[1]+" = "+c[0]/ c[1])+" km/h environ.",10),GS("Ton ordre de grandeur de la vitesse moyenne (à 10 km/h près) ?",v,"Environ "+M(c[0]/ c[1])+" km/h (valeur exacte "+M("\\approx "+N(+v.toFixed(1)))+").",10)],
traps:[TRAP(d*mn/ 60,"On divise la distance par la durée, on ne multiplie pas.")]});});
GQ[2].push(()=>{const L=r6(10+pickBy([-0.1,0.1])),l=r6(6+pickBy([-0.1,0.1])),h=3,V=L*l*h,m=1.2*V;
return Qv("<b>Sans calculatrice</b> : une salle mesure "+Q(L,"m")+" sur "+Q(l,"m")+" et "+Q(h,"m")+" de haut ; l'air pèse "+M("1{,}2"+u("kg/m^3"))+". Estime la masse de l'air de la salle (à 20 kg près).",m,
"Environ "+M("10 \\cdot 6 \\cdot 3 = 180")+" m³, et "+M("180 \\cdot 1{,}2 = 216")+" kg. (Valeur exacte : "+M("\\approx "+N(+m.toFixed(1)))+" kg.)",
{round:20,ctx:"estim-air",guide:[GS("Arrondis les dimensions à 10 m, 6 m et 3 m : volume environ ?",180,M("10 \\cdot 6 \\cdot 3 = 180")+" m³.",20),GS("Masse de l'air environ ? ("+M("180 \\cdot 1{,}2")+")",m,M("180 \\cdot 1{,}2 = 216")+" kg environ.",20)],
traps:[TRAP(V/ 1.2,"La masse, c'est la masse volumique fois le volume.")]});});


const P=(fig,q,parts,hints,sol)=>({fig,q,parts:parts.map(([label,value,round])=>({label,spec:Object.assign({kind:"value",value},round?{round}:{})})),hints,sol});
const PROBS={
utemps:[
()=>{const h=R.int(9,12),m=R.int(5,55),t=60*h+m;
return P(null,"Un avion relie Genève à une ville lointaine en "+M(h+u("h")+"\\ "+m+u("min"))+". Tu peux écrire un calcul ou son résultat.",
[["a) Durée du vol en minutes",t],["b) Durée du vol en secondes",60*t],["c) Durée du vol en heures décimales, arrondie au centième (pas en h et min)",t/ 60,0.01]],
["1 h = 60 min, 1 min = 60 s.","Pour les heures décimales, divise les minutes par 60."],
"a) "+M(h+" \\cdot 60 + "+m+" = "+t)+" min. b) "+M(t+" \\cdot 60 = "+N(60*t))+" s. c) "+M(t+" : 60 \\approx "+N(+(t/ 60).toFixed(2)))+" h.");},
()=>{const dep=60*R.int(20,22)+R.int(31,58),dur=R.int(380,560),arr=dep+dur;
return P(null,"Un train de nuit part à "+horaire(dep)+" et arrive le lendemain à "+horaire(arr)+". Tu peux écrire un calcul ou son résultat.",
[["a) Minutes jusqu'à minuit",24*60-dep],["b) Durée du voyage en minutes",dur],["c) Durée du voyage en heures décimales, arrondie au centième (pas en h et min)",dur/ 60,0.01]],
["Compte d'abord jusqu'à minuit (24 h 00), puis de minuit à l'arrivée.","Heures décimales : minutes ÷ 60."],
"a) "+M(24*60-dep)+" min. b) "+M((24*60-dep)+" + "+(arr-24*60)+" = "+dur)+" min. c) "+M(dur+" : 60 \\approx "+N(+(dur/ 60).toFixed(2)))+" h.");},
()=>{const t=3600*R.int(1,4)+60*R.int(10,50)+R.int(5,55),h=Math.floor(t/ 3600),m=Math.floor((t%3600)/ 60),s=t%60;
return P(null,"À l'arrivée d'une course de relais, l'ordinateur de chronométrage donne le temps total de l'équipe en secondes : "+M(N(t))+" s. Écris-le en heures, minutes et secondes.",
[["a) Nombre d'heures entières",h],["b) Minutes restantes",m],["c) Secondes restantes",s]],
["Une heure = 3600 s : combien de fois 3600 dans le total ?","Le reste, divise-le par 60."],
M(N(t)+" = "+h+" \\cdot 3600 + "+m+" \\cdot 60 + "+s)+" : "+hmsT(t)+".");},
],
ucomp:[
()=>P(null,"La lumière va à environ "+M("300\\text{'}000"+u("km/s"))+" et le son à environ "+M("18\\text{'}000"+u("m/min"))+".",
[["a) Vitesse du son en m/s",300],["b) Vitesse de la lumière en m/s",3e8],["c) Combien de fois la lumière est-elle plus rapide que le son ?",1e6]],
["Son : une minute = 60 s. Lumière : 1 km = 1000 m.","Pour comparer, divise les deux vitesses dans la même unité."],
"a) "+M("18\\text{'}000 : 60 = 300")+" m/s. b) "+M("300\\text{'}000 \\cdot 1000 = 300\\text{'}000\\text{'}000")+" m/s. c) "+M("300\\text{'}000\\text{'}000 : 300 = 1\\text{'}000\\text{'}000")+" fois."),
()=>{const g=pickBy([30,28,31]),a=pickBy([80,90,72]),t=10;
return P(null,"Un guépard court à "+Q(g,"m/s")+" et une antilope à "+Q(a,"km/h")+". Le guépard la poursuit pendant "+t+" s.",
[["a) Vitesse de l'antilope en m/s (au centième)",a/ 3.6,0.01],["b) Distance parcourue par le guépard en 10 s (m)",g*t],["c) Mètres gagnés par le guépard en 10 s (au mètre)",(g-a/ 3.6)*t,1]],
["km/h → m/s : divise par 3,6.","Distance gagnée = (vitesse du guépard − vitesse de l'antilope) × durée."],
"a) "+M(a+" : 3{,}6 \\approx "+N(+(a/ 3.6).toFixed(2)))+" m/s. b) "+M(g+" \\cdot 10 = "+g*t)+" m. c) "+M("("+g+" - "+N(+(a/ 3.6).toFixed(2))+") \\cdot 10 \\approx "+Math.round((g-a/ 3.6)*t))+" m.");},
()=>{const q=pickBy([1.5,1.8,2.1]),V=pickBy([45,63,72]);
return P(null,"Une pompe vide une piscine de "+Q(V,"m^3")+" avec un débit de "+Q(q,"m^3/h")+".",
[["a) Débit en L/min",q*1000/ 60],["b) Durée de la vidange en heures",V/ q],["c) Durée de la vidange en jours (au dixième)",V/ q/ 24,0.1]],
["1 m³ = 1000 L, 1 h = 60 min.","Durée = volume ÷ débit."],
"a) "+M(N(q*1000)+" : 60 = "+N(q*1000/ 60))+" L/min. b) "+M(V+" : "+N(q)+" = "+N(V/ q))+" h. c) "+M(N(V/ q)+" : 24 \\approx "+N(+(V/ q/ 24).toFixed(1)))+" jours.");},
],
vitesse:[
()=>{const d=10*R.int(6,18),v1=pickBy([60,80,90,100,120]),v2=pickBy([40,50,60,75].filter((v)=>v!==v1)),t1=d/ v1,t2=d/ v2,vm=(2*d)/(t1+t2);
return P(undefined,"Une voiture fait l'aller de "+M(d)+" km à "+M(v1)+" km/h et le retour à "+M(v2)+" km/h.",
[["a) Durée de l'aller (min)",t1*60,0.01],["b) Durée du retour (min)",t2*60,0.01],["c) Vitesse moyenne sur l'aller-retour (km/h, au centième)",vm,0.01]],
["La vitesse moyenne n'est pas la moyenne des vitesses : c'est la distance totale divisée par la durée totale.","t = d / v pour chaque trajet ; v moyenne = "+2*d+" km / (durée aller + durée retour)."],
"a) "+M(N(+(t1*60).toFixed(2)))+" min. b) "+M(N(+(t2*60).toFixed(2)))+" min. c) "+M("\\frac{"+2*d+"}{"+N(+(t1+t2).toFixed(4))+"} \\approx "+N(+vm.toFixed(2)))+" km/h (et non "+String((v1+v2)/ 2).replace(".",",")+").");},
()=>{const dep=60*R.int(6,9)+pickBy([12,18,24,36,42,48]),dur=pickBy([135,150,165,105]),v=pickBy([84,92,76,88]),d=v*dur/ 60,arr=dep+dur;
return P(null,"Un train part à "+horaire(dep)+" et arrive à "+horaire(arr)+" après avoir parcouru "+Q(d,"km")+".",
[["a) Durée du trajet en minutes",dur],["b) Durée en heures (nombre décimal)",dur/ 60],["c) Vitesse moyenne en km/h",v],["d) Vitesse moyenne en m/s (au dixième)",v/ 3.6,0.1]],
["Complète jusqu'à l'heure pleine, puis ajoute.","v = d ÷ t avec t en heures ; puis km/h → m/s : divise par 3,6."],
"a) "+hmT(dur)+" = "+dur+" min. b) "+M(dur+" : 60 = "+N(dur/ 60))+" h. c) "+M(N(d)+" : "+N(dur/ 60)+" = "+v)+" km/h. d) "+M(v+" : 3{,}6 \\approx "+N(+(v/ 3.6).toFixed(1)))+" m/s.");},
()=>{const t1=pickBy([1.3,1.2,1.4]),mn=8,s=pickBy([20,10,30]),T=60*mn+s;
return P(null,"La lumière va à environ "+M("300\\text{'}000"+u("km/s"))+".",
[["a) Elle met "+N(t1).replace("{,}",",")+" s d'un satellite à la Terre : distance (km)",300000*t1],["b) Elle met "+mn+" min "+s+" s pour venir du Soleil : durée en secondes",T],["c) Distance Terre–Soleil (km)",300000*T]],
["d = v · t, avec t en secondes.","8 min = 480 s."],
"a) "+M("300\\text{'}000 \\cdot "+N(t1)+" = "+N(300000*t1))+" km. b) "+M(mn+" \\cdot 60 + "+s+" = "+T)+" s. c) "+M("300\\text{'}000 \\cdot "+T+" = "+N(300000*T))+" km (environ 150 millions de km).");},
()=>{const v=100/ 9.58,d=42195,t=d/ v;
return P(null,"Usain Bolt a couru le 100 m en "+M("9{,}58"+u("s"))+". Un marathon mesure "+M("42\\text{'}195"+u("m"))+".",
[["a) Vitesse de Bolt en m/s (au centième)",v,0.01],["b) Durée d'un marathon à cette vitesse, en secondes (à l'unité)",t,1],["c) Combien de minutes entières (après l'heure) ?",Math.floor((t-3600)/ 60)]],
["v = d ÷ t.","t = d ÷ v ; puis 1 h = 3600 s, le reste en minutes."],
"a) "+M("100 : 9{,}58 \\approx 10{,}44")+" m/s. b) "+M("42\\text{'}195 : 10{,}438 \\approx "+N(Math.round(t)))+" s. c) "+hmsT(Math.round(t))+" (le vrai record est d'environ 2 h).");},
],
gquot:[
()=>{const d=pickBy([22,24,20]),e=pickBy([1.3,1.5,2]),V=Math.PI*(d/ 20)**2*(e/ 10),m=V*19.3;
return P(null,"Bob le pirate a trouvé des pièces qui ont l'air d'être en or. Une pièce a un diamètre de "+Q(d,"mm")+" et une épaisseur de "+Q(e,"mm")+". L'or a une masse volumique de "+M("19{,}3"+u("g/cm^3"))+".",
[["a) Rayon de la pièce en cm",d/ 20],["b) Volume de la pièce en cm³ (au centième)",V,0.01],["c) Masse qu'elle doit avoir si elle est en or (g, au dixième)",m,0.1]],
["Passe tout en cm : 10 mm = 1 cm. La pièce est un cylindre : V = π r² h.","m = ρ · V."],
"a) "+M(N(d/ 20))+" cm. b) "+M("\\pi \\cdot "+N(d/ 20)+"^2 \\cdot "+N(e/ 10)+" \\approx "+N(+V.toFixed(2)))+" cm³. c) "+M("19{,}3 \\cdot "+N(+V.toFixed(2))+" \\approx "+N(+m.toFixed(1)))+" g. Si elle pèse moins, ce n'est pas de l'or massif.");},
()=>{const m=pickBy(MET.slice(0,6)),L=pickBy([20,25,30]),l=pickBy([4,5,6]),h=pickBy([2,3]),V=L*l*h,mass=r6(m[1]*V);
return P(FIG.box(L+" cm",l+" cm",h+" cm"),"Une barre métallique (pavé droit) mesure "+Q(L,"cm")+" sur "+Q(l,"cm")+" sur "+Q(h,"cm")+" et a une masse de "+Q(mass/ 1000,"kg")+".",
[["a) Volume en cm³",V],["b) Masse en g",mass],["c) Masse volumique en g/cm³",m[1]]],
["Volume d'un pavé : L · l · h.","ρ = m ÷ V, avec m en g et V en cm³. Compare : alu 2,7 ; fer 7,9 ; cuivre 8,9 ; argent 10,5 ; plomb 11,3 ; or 19,3."],
"a) "+M(L+" \\cdot "+l+" \\cdot "+h+" = "+V)+" cm³. b) "+Q(mass,"g")+". c) "+M(N(mass)+" : "+V+" = "+N(m[1]))+" g/cm³ : c'est une barre "+m[0]+".");},
()=>{const L=pickBy([60,80,100]),l=pickBy([30,40]),h=pickBy([35,40,50]),q=pickBy([6,8,12]),V=L*l*h/ 1000,vide=pickBy([18,23,27,35]);
return P(FIG.box(L+" cm",l+" cm",h+" cm"),"Un aquarium (pavé droit) mesure "+Q(L,"cm")+" sur "+Q(l,"cm")+" et "+Q(h,"cm")+" de haut. On le remplit avec un robinet qui débite "+Q(q,"L/min")+".",
[["a) Volume de l'aquarium en litres",V],["b) Durée du remplissage en minutes",V/ q],["c) L'aquarium vide pèse "+vide+" kg. Masse totale une fois plein (kg) ? (1 L d'eau pèse 1 kg)",V+vide]],
["1 L = 1 dm³ = 1000 cm³.","Durée = volume ÷ débit."],
"a) "+M(L+" \\cdot "+l+" \\cdot "+h+" = "+N(L*l*h))+" cm³ = "+Q(V,"L")+". b) "+M(N(V)+" : "+q+" = "+N(V/ q))+" min. c) "+M(N(V)+" + "+vide+" = "+N(V+vide))+" kg.");},
],
};


const ALL={utemps:UTEMPS,ucomp:UCOMP,vitesse:VIT,gquot:GQ};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickBy(lv[Math.min(Math.max(d,1),3)])();
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}

{const n=NOTIONS.find((x)=>x.id==="gquot");if(n)Object.assign(n,{label:"Masse volumique et débit",ex:"\\rho = \\frac{m}{V}, \\; \\text{débit} = \\frac{V}{t}"});}
Object.assign(HINTS_EXTRA,{
utemps:"Le temps se compte par 60 : 1 h = 60 min, 1 min = 60 s. 1,5 h = 1 h 30 min, pas 1 h 50.",
ucomp:"Convertis chaque unité séparément : combien de mètres en une heure ? puis en une seconde ? (km/h → m/s : divise par 3,6.)",
vitesse:"v = d ÷ t, d = v · t, t = d ÷ v. Écris la durée en heures décimales (1 h 45 min = 1,75 h).",
gquot:"Masse volumique : ρ = m ÷ V (masse d'un cm³ ou d'un m³). Débit : volume ÷ durée. Vérifie que les unités vont ensemble.",
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
utemps:["Convertir des durées (h, min, s)","Passer des heures décimales aux minutes","Calculer une durée, écrire en h min s"],
ucomp:["Convertir une vitesse (km/h, m/s)","Convertir une masse volumique ou un débit","Comparer des grandeurs dans des unités différentes"],
vitesse:["Calculer une vitesse, une distance ou une durée","Calculer avec des durées en h et min","Calculer une vitesse moyenne"],
gquot:["Utiliser la masse volumique","Masse volumique avec conversions","Utiliser un débit"],
});
})();


(function(){
if(typeof VARX==="undefined")return;
for(const id of["vitesse","ucomp","gquot"])for(const lv of[1,2,3]){
const f=()=>(typeof PR11==="function"?PR11(id,lv):null);f.co=[11];f.only=true;
VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);
}
})();






(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const nz=(a,b)=>{let v;do v=R.int(a,b);while(v===0);return v;};
const gcd2=(a,b)=>(b?gcd2(b,a%b):Math.abs(a));

const key=(v)=>Object.keys(v).filter((k)=>v[k]).sort().map((k)=>k+v[k]).join("");
const deg=(v)=>Object.values(v).reduce((s,p)=>s+p,0);

const lexo=(v,w)=>{for(const k of[...new Set([...Object.keys(v),...Object.keys(w)])].sort()){const d=(w[k]||0)-(v[k]||0);if(d)return d;}return 0;};
const norm=(L)=>{const m=new Map();for(const[c,v]of L){const k=key(v);const o=m.get(k);m.set(k,o?[o[0]+c,o[1]]:[c,{...v}]);}
return[...m.values()].filter(([c])=>Math.abs(c)>1e-12).sort((a,b)=>deg(b[1])-deg(a[1])||lexo(a[1],b[1])||key(a[1]).localeCompare(key(b[1])));};
const mulP=(A,B)=>norm(A.flatMap(([c,v])=>B.map(([d,w])=>{const u={...v};for(const k in w)u[k]=(u[k]||0)+w[k];return[c*d,u];})));
const addP=(...Ls)=>norm(Ls.flat());
const neg=(L)=>L.map(([c,v])=>[-c,v]);
const sc=(k,L)=>L.map(([c,v])=>[k*c,v]);
const lit=(v,tex)=>Object.keys(v).filter((k)=>v[k]).sort().map((k)=>k+(v[k]>1?(tex?"^{"+v[k]+"}":"^"+v[k]):"")).join(tex?"":"*");
const cTex=(c)=>(Number.isInteger(c)?String(Math.abs(c)):dec(Math.abs(c)));
const tex=(L)=>!L.length?"0":L.map(([c,v],i)=>{const l=lit(v,true),s=c<0?(i?" - ":"-"):i?" + ":"";
return s+(l?(Math.abs(c)===1?"":cTex(c))+l:cTex(c));}).join("");
const plain=(L)=>!L.length?"0":L.map(([c,v])=>{const l=lit(v,false);return(c<0?"-":"+")+(l?Math.abs(c)+"*"+l:Math.abs(c));}).join("").replace(/^\+/,"");
const X1=(c,v={x:1})=>[[c,v]];
const lin=(a,b,x="x")=>norm([[a,{[x]:1}],[b,{}]]);
const raw=(terms)=>terms.map(([c,s],i)=>(c<0?(i?" - ":"-"):i?" + ":"")+(s?(Math.abs(c)===1?"":Math.abs(c))+s:Math.abs(c))).join("");
const par=(t)=>"("+t+")";
const sg=(n)=>(n<0?"-":"+");

const Qx=(q,L,sol,o={})=>{const e=typeof L==="string"?L:plain(L);
const x={q,spec:Object.assign({kind:"expr",expr:e},o.form?{form:o.form}:{},o.minFactors?{minFactors:o.minFactors}:{}),sol};
if(o.guide)x.guide=o.guide;if(o.ctx)x.ctx=o.ctx;if(o.fig)x.fig=o.fig;

let target=null;try{target=Expr.parse(e);}catch(er){}
x.traps=(o.traps||[]).filter((tr)=>{try{return!target||!Expr.equivalent(Expr.parse(tr.e),target);}catch(er){return false;}});
return x;};
const Qn=(q,value,sol,o={})=>{const x=QV(q,value,sol,o.fig?{fig:o.fig}:{});if(o.guide)x.guide=o.guide;x.traps=o.traps||[];if(o.ctx)x.ctx=o.ctx;return x;};
const GX=(ask,L,sol,form)=>({ask,spec:Object.assign({kind:"expr",expr:typeof L==="string"?L:plain(L)},form?{form}:{}),sol});
const TX=(L,m)=>({e:typeof L==="string"?L:plain(L),m});
const red={form:"reduced"};
const MULT=["","","le double","le triple","le quadruple","le quintuple"];


const LIT={
1:[
()=>{const m=R.int(2,5),k=R.int(2,9),up=R.rand()<0.5,L=lin(m,up?k:-k);
return Qx("Écris l'expression littérale : « "+MULT[m]+" de "+M("x")+", "+(up?"augmenté":"diminué")+" de "+k+" ».",L,M(tex(L))+" : on prend d'abord "+MULT[m]+" de "+M("x")+" ("+M(m+"x")+"), puis on "+(up?"ajoute":"retire")+" "+k+".",
{ctx:"phrase",guide:[GX("Écris d'abord « "+MULT[m]+" de "+M("x")+" ».",X1(m),M(m+"x")+"."),GX("Puis "+(up?"ajoute":"retire")+" "+k+" :",L,M(tex(L))+".")],
traps:[TX(m+"*(x"+(up?"+":"-")+k+")","Avec des parenthèses, on "+(up?"ajouterait":"retirerait")+" "+k+" avant de multiplier. Ici, on multiplie d'abord "+M("x")+", puis on "+(up?"ajoute":"retire")+".")]});},
()=>{const m=R.int(2,5),k=R.int(2,9),y=pk(["x","y","a"]),e=m+"*("+y+"+"+k+")";
return Qx("Écris l'expression littérale : « "+MULT[m]+" de la somme de "+M(y)+" et de "+k+" ».",e,M(m+"("+y+" + "+k+")")+" : la somme est calculée d'abord, donc entre parenthèses.",
{ctx:"phrase-somme",guide:[GX("Écris d'abord « la somme de "+M(y)+" et de "+k+" ».",y+"+"+k,M(y+" + "+k)+"."),GX("Prends "+MULT[m]+" de cette somme (avec des parenthèses) :",e,M(m+"("+y+" + "+k+")")+".")],
traps:[TX(m+"*"+y+"+"+k,"Sans parenthèses, seul "+M(y)+" est multiplié. Ici, c'est toute la somme qu'on multiplie : "+M(m+"("+y+" + "+k+")")+".")]});},
()=>{const c=pk([["le produit de x et du carré de y","x*y^2","x y^2","(x*y)^2","Ici seul y est au carré : x · y²."],["le carré du produit de x et de y","(x*y)^2","(x y)^2","x*y^2","C'est tout le produit qui est au carré : (xy)²."],["la somme des carrés de a et de b","a^2+b^2","a^2 + b^2","(a+b)^2","On élève chaque nombre au carré, puis on additionne."],["le carré de la somme de a et de b","(a+b)^2","(a + b)^2","a^2+b^2","On additionne d'abord, puis on élève la somme au carré."]]);
return Qx("Écris l'expression littérale : « "+c[0].replace(/ (x|y|a|b)( |$)/g," \\($1\\)$2")+" ».",c[1],M(c[2])+". "+c[4],
{ctx:"carre",guide:[GX("Le début de la phrase donne l'opération faite en dernier. Écris l'expression.",c[1],M(c[2])+". "+c[4])],traps:[TX(c[3],c[4])]});},
],
2:[
()=>{const c=pk([["le nombre entier qui suit n","n+1","n + 1","n*1"],["le nombre pair qui suit 2n","2*n+2","2n + 2","2*n+1"],["la somme de trois nombres entiers consécutifs, le plus petit étant n","3*n+3","n + (n + 1) + (n + 2) = 3n + 3","3*n"],["le nombre impair qui suit 2n + 1","2*n+3","2n + 3","2*n+2"],["le produit d'un nombre entier n et de son successeur","n*(n+1)","n(n + 1)","n+n+1"]]);
const som=/^la somme/.test(c[0]);
return Qx("Avec "+M("n")+" un nombre entier, écris "+(som?"sous forme réduite ":"")+c[0].replace(/ (n|2n|2n \+ 1)( |$)/g," \\($1\\)$2")+".",c[1],M(c[2])+".",
{...(som?red:{}),ctx:"entiers",guide:[GX("Écris l'expression (essaie avec n = 5 pour vérifier).",c[1],M(c[2])+".")],traps:[TX(c[3],"Essaie avec n = 5 : ton expression ne donne pas le bon nombre.")]});},
()=>{const k=R.int(2,9),w=pk(["x","a"]),P=norm([[4,{[w]:1}],[2*k,{}]]);
return Qx("Un rectangle a une largeur "+M(w)+" et une longueur "+M(w+" + "+k)+". Écris son périmètre sous forme réduite.",P,M("2 \\cdot "+w+" + 2("+w+" + "+k+") = "+tex(P))+".",
{...red,ctx:"perim",fig:FIG.rectFig(9,5,w+" + "+k,w),guide:[GX("Additionne les quatre côtés : "+M(w+" + "+w+" + ("+w+" + "+k+") + ("+w+" + "+k+")")+". Réduis.",P,M(tex(P))+".","reduced")],
traps:[TX(w+"*("+w+"+"+k+")","Ça, c'est l'aire. Le périmètre est la longueur du tour : on additionne les côtés."),TX("2*"+w+"+"+k,"Ça, c'est un demi-périmètre (une largeur et une longueur).")]});},
()=>{const k=R.int(2,9),e="x*(x+"+k+")";
return Qx("Un rectangle a une largeur "+M("x")+" et une longueur "+M("x + "+k)+". Écris son aire.",e,M("A = x(x + "+k+") = x^2 + "+k+"x")+".",
{ctx:"aire",fig:FIG.rectFig(9,5,"x + "+k,"x"),guide:[GX("Aire = longueur · largeur. Écris-la.",e,M("x(x + "+k+")")+" (ou, développé, "+M("x^2 + "+k+"x")+").")],
traps:[TX("4*x+"+2*k,"Ça, c'est le périmètre. L'aire est le produit longueur · largeur."),TX("x*x+"+k,"Il faut des parenthèses : c'est toute la longueur "+M("x + "+k)+" qu'on multiplie par "+M("x")+".")]});},
],
3:[
()=>{const a=R.int(2,9),m=R.int(2,5),drop=R.rand()<0.5;
const L=drop?X1(m,{n:1}):X1(1,{n:1});
return Qx("Tour de magie : choisis un nombre "+M("n")+". Ajoute "+a+". Multiplie le résultat par "+m+". "+(drop?"Retire "+m*a+".":"Retire "+m*a+", puis divise par "+m+".")+" Écris le résultat sous la forme la plus simple.",L,
M(m+"(n + "+a+") - "+m*a+" = "+m+"n + "+m*a+" - "+m*a+" = "+m+"n")+(drop?"":" ; divisé par "+m+" : "+M("n"))+". On retrouve toujours le même résultat, quel que soit "+M("n")+".",
{...red,ctx:"magie",guide:[GX("Écris le résultat après « multiplie par "+m+" ».",m+"*(n+"+a+")",M(m+"(n + "+a+")")+"."),GX("Développe et retire "+m*a+" : il reste ?",X1(m,{n:1}),M(m+"n + "+m*a+" - "+m*a+" = "+m+"n")+".","reduced"),...(drop?[]:[GX("Divise par "+m+" :","n",M("n")+" : on retrouve le nombre de départ !","reduced")])],
traps:[TX(m+"*n+"+a+"-"+m*a,"On multiplie toute la somme "+M("n + "+a)+" par "+m+" : "+M(m+"(n + "+a+")")+".")]});},
()=>{const k=R.int(2,6),c=pk([["carré de côté x","x^2","x^2"],["rectangle de "+M("2x")+" sur "+M("x"),"2*x^2","2x^2"]]),e=c[1]+"-"+k*k;
return Qx("Dans un "+(c[0].startsWith("carré")?"carré de côté "+M("x"):c[0])+", on découpe un carré de côté "+k+" dans un coin. Écris l'aire de la figure restante.",e,M(c[2]+" - "+k+"^2 = "+c[2]+" - "+k*k)+".",
{ctx:"decoupe",guide:[GX("Aire de la grande figure ?",c[1],M(c[2])+"."),GX("Retire l'aire du petit carré ("+k+" · "+k+") :",e,M(c[2]+" - "+k*k)+".")],
traps:[TX(c[0].startsWith("carré")?"(x-"+k+")^2":"2*(x-"+k+")^2","On n'enlève pas "+k+" au côté : on retire l'aire du petit carré, "+k*k+"."),TX(c[1]+"-"+k,"On retire une aire : celle du petit carré, "+k+"² = "+k*k+".")]});},
()=>{const c=pk([["Léa a \\(x\\) ans. Son père a 3 fois son âge plus 4 ans. Écris la somme de leurs âges sous forme réduite.",[[4,{x:1}],[4,{}]],"x + (3x + 4) = 4x + 4","3*x+4","C'est l'âge du père seulement : ajoute celui de Léa.","age"],
["Un cahier coûte \\(a\\) CHF et un stylo \\(b\\) CHF. Écris le prix de 5 cahiers et de 3 stylos, moins un bon de 2 CHF.","5*a+3*b-2","5a + 3b - 2","5*a+3*b","N'oublie pas le bon de 2 CHF.","prix"],
["Un taxi demande 6 CHF de prise en charge et 3 CHF par km. Écris, sous forme réduite, le prix total de deux courses identiques de \\(k\\) km chacune.",[[6,{k:1}],[12,{}]],"2(3k + 6) = 6k + 12","6+3*k","C'est le prix d'une seule course : on en veut deux.","taxi"]]);
return Qx(c[0],c[1],M(c[2])+".",{...red,ctx:c[5],guide:[GX("Écris l'expression, puis réduis-la.",c[1],M(c[2])+".","reduced")],traps:[TX(c[3],c[4])]});},
],
};


const VAL={
1:[
()=>{const a=R.int(2,5),b=nz(-6,6),x=-R.int(2,4),v=a*x*x+b*x;
return Qn("Calcule "+M(a+"x^2 "+(b<0?"- ":"+ ")+Math.abs(b)+"x")+" pour "+M("x = "+x)+".",v,M(a+" \\cdot ("+x+")^2 "+(b<0?"- ":"+ ")+Math.abs(b)+" \\cdot ("+x+") = "+a*x*x+(b*x<0?" - ":" + ")+Math.abs(b*x)+" = "+v)+".",
{ctx:"poly",guide:[GS("Calcule d'abord "+M("("+x+")^2")+".",x*x,M("("+x+")^2 = "+x*x)+" : un carré est positif."),GS("Puis "+M(a+"x^2 = "+a+" \\cdot "+x*x)+" :",a*x*x,M(a*x*x)+"."),GS("Et "+M((b<0?"-":"")+Math.abs(b)+"x")+" pour "+M("x = "+x)+", puis le total :",v,M(a*x*x+(b*x<0?" - ":" + ")+Math.abs(b*x)+" = "+v)+".")],
traps:[{v:-a*x*x+b*x,m:"Attention : "+M("("+x+")^2 = "+x*x)+", positif. On met la valeur négative entre parenthèses avant d'élever au carré."},{v:(a*x)**2+b*x,m:"Seul "+M("x")+" est au carré, pas "+M(a+"x")+"."}]});},
()=>{const a=R.int(3,12),b=R.int(2,5),x=-R.int(2,6),v=a-b*x;
return Qn("Calcule "+M(a+" - "+b+"x")+" pour "+M("x = "+x)+".",v,M(a+" - "+b+" \\cdot ("+x+") = "+a+" + "+-b*x+" = "+v)+".",
{ctx:"lin",guide:[GS("Calcule "+M(b+" \\cdot ("+x+")")+".",b*x,M(b*x)+"."),GS("Puis "+M(a+" - ("+b*x+")")+" :",v,"Moins un nombre négatif, c'est plus : "+M(v)+".")],
traps:[{v:a+b*x,m:"Soustraire "+M(b*x)+", c'est ajouter "+M(-b*x)+"."}]});},
()=>{const L=R.int(5,15)+pk([0,0.5]),l=R.int(2,9),c=pk([["P = 2(L + l)",2*(L+l),"2("+dec(L)+" + "+l+") = "+dec(2*(L+l)),2*L+l,"Les parenthèses d'abord : on additionne L et l, puis on multiplie la somme par 2.","perim"],["A = L \\cdot l",L*l,dec(L)+" \\cdot "+l+" = "+dec(L*l),L+l,"L'aire est un produit, pas une somme.","aire"]]);
return Qn("Utilise la formule "+M(c[0])+" pour un rectangle de longueur "+M("L = "+dec(L))+" cm et de largeur "+M("l = "+l)+" cm (résultat en "+(c[5]==="aire"?"cm²":"cm")+").",c[1],M(c[2])+".",
{ctx:c[5],guide:[GS("Remplace "+M("L")+" et "+M("l")+" par leurs valeurs et calcule.",c[1],M(c[2])+".")],traps:[{v:c[3],m:c[4]}]});},
],
2:[
()=>{const a=-R.int(1,4),b=R.int(2,5),c=R.int(2,4),v=a*a-c*a*b+b;
return Qn("Calcule "+M("a^2 - "+c+"ab + b")+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",v,M("("+a+")^2 - "+c+" \\cdot ("+a+") \\cdot "+b+" + "+b+" = "+a*a+" + "+-c*a*b+" + "+b+" = "+v)+".",
{ctx:"deux",guide:[GS("Calcule "+M("("+a+")^2")+".",a*a,M(a*a)+"."),GS("Calcule "+M(c+" \\cdot ("+a+") \\cdot "+b)+".",c*a*b,M(c*a*b)+"."),GS("Total : "+M(a*a+" - ("+c*a*b+") + "+b)+" ?",v,M(v)+".")],
traps:[{v:-a*a-c*a*b+b,m:M("("+a+")^2 = "+a*a)+" (positif)."},{v:a*a+c*a*b+b,m:"Attention au signe : "+M("-"+c+" \\cdot ("+a+") \\cdot "+b+" = "+-c*a*b)+"."}]});},
()=>{const x=pk([0.5,1.5,2.5]),a=R.int(2,4),b=R.int(3,7),v=+(x*x-a*x+b).toFixed(4);
return Qn("Calcule "+M("x^2 - "+a+"x + "+b)+" pour "+M("x = "+dec(x))+".",v,M(dec(x)+"^2 - "+a+" \\cdot "+dec(x)+" + "+b+" = "+dec(x*x)+" - "+dec(a*x)+" + "+b+" = "+dec(v))+".",
{ctx:"dec",guide:[GS("Calcule "+M(dec(x)+"^2")+".",x*x,M(dec(x)+" \\cdot "+dec(x)+" = "+dec(x*x))+"."),GS("Total ?",v,M(dec(v))+".")],
traps:[{v:+(2*x-a*x+b).toFixed(4),m:M(dec(x)+"^2")+" veut dire "+M(dec(x)+" \\cdot "+dec(x))+", pas "+M("2 \\cdot "+dec(x))+"."}]});},
()=>{const B=R.int(6,14),b=R.int(2,B-2),h=R.int(3,8),v=((B+b)*h)/ 2;
return Qn("L'aire d'un trapèze est "+M("A = \\frac{(B + b) \\cdot h}{2}")+". Calcule-la pour "+M("B = "+B)+" cm, "+M("b = "+b)+" cm et "+M("h = "+h)+" cm (en cm²).",v,M("\\frac{("+B+" + "+b+") \\cdot "+h+"}{2} = \\frac{"+(B+b)*h+"}{2} = "+dec(v))+" cm².",
{ctx:"trapeze",guide:[GS("Calcule d'abord la parenthèse "+M("B + b")+".",B+b,M(B+b)+"."),GS("Puis "+M("\\frac{"+(B+b)+" \\cdot "+h+"}{2}")+" :",v,M(dec(v))+" cm².")],
traps:[{v:B+(b*h)/ 2,m:"La parenthèse se calcule d'abord : "+M("B + b")+", puis on multiplie par "+M("h")+"."}]});},
],
3:[
()=>{const x=pk([[-2,3],[2,3],[-1,2],[-3,2]]),a=pk([6,12]),b=R.int(2,5),c=R.int(1,5),xv=x[0]/ x[1],v=a*xv*xv-b*xv+c;
return Qn("Calcule "+M(a+"x^2 - "+b+"x + "+c)+" pour "+M("x = "+frac(x[0],x[1]))+" (résultat exact).",v,M(a+" \\cdot "+frac(x[0]*x[0],x[1]*x[1])+" - "+b+" \\cdot ("+frac(x[0],x[1])+") + "+c+" = "+frac(a*x[0]*x[0],x[1]*x[1])+(b*x[0]<0?" + ":" - ")+frac(Math.abs(b*x[0]),x[1])+" + "+c+" = "+frac(Math.round(v*36),36))+".",
{ctx:"frac",guide:[GS("Calcule "+M("x^2 = ("+frac(x[0],x[1])+")^2")+".",xv*xv,M(frac(x[0]*x[0],x[1]*x[1]))+"."),GS("Calcule "+M(a+"x^2")+".",a*xv*xv,M(frac(a*x[0]*x[0],x[1]*x[1]))+"."),GS("Calcule "+M("-"+b+"x = -"+b+" \\cdot ("+frac(x[0],x[1])+")")+".",-b*xv,M(frac(-b*x[0],x[1]))+"."),GS("Additionne les trois termes : "+M(frac(a*x[0]*x[0],x[1]*x[1])+(b*x[0]<0?" + ":" - ")+frac(Math.abs(b*x[0]),x[1])+" + "+c)+" (résultat exact) ?",v,M(frac(Math.round(v*36),36))+".")],
traps:[{v:-a*xv*xv-b*xv+c,m:"Le carré d'un nombre négatif est positif."}]});},


()=>{const a=R.int(2,5),b=-R.int(1,4),u=a-2*b,v=u*u-a*b;
return Qn("Calcule "+M("(a - 2b)^2 - ab")+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",v,M("("+a+" - 2 \\cdot ("+b+"))^2 - "+a+" \\cdot ("+b+") = "+u+"^2 + "+-a*b+" = "+u*u+" + "+-a*b+" = "+v)+".",
{ctx:"carre",guide:[GS("Calcule d'abord la parenthèse "+M("a - 2b = "+a+" - 2 \\cdot ("+b+")")+".",u,M(u)+"."),GS("Élève-la au carré :",u*u,M(u+"^2 = "+u*u)+"."),GS("Calcule "+M("ab = "+a+" \\cdot ("+b+")")+".",a*b,M(a*b)+"."),GS("Total "+M(u*u+" - ("+a*b+")")+" ?",v,"Soustraire un nombre négatif, c'est ajouter : "+M(v)+".")],
traps:[{v:a*a-4*b*b-a*b,m:M("(a - 2b)^2")+" n'est pas "+M("a^2 - (2b)^2")+" : on calcule la parenthèse, puis on élève au carré."},{v:(a+2*b)**2-a*b,m:"Attention au signe dans la parenthèse : on soustrait "+M("2 \\cdot ("+b+")")+", un nombre négatif."},{v:u*u+a*b,m:"Attention au signe de "+M("ab")+" : "+M("b")+" est négatif, et on soustrait ce produit."}]});},
()=>{const x=-R.int(2,4),k=R.int(2,5),v=x**3-k*x;
return Qn("Calcule "+M("x^3 - "+k+"x")+" pour "+M("x = "+x)+".",v,M("("+x+")^3 - "+k+" \\cdot ("+x+") = "+x**3+" + "+-k*x+" = "+v)+".",
{ctx:"cube",guide:[GS("Calcule "+M("("+x+")^3")+" (trois facteurs négatifs).",x**3,M("("+x+") \\cdot ("+x+") \\cdot ("+x+") = "+x**3)+" : un cube garde le signe."),GS("Résultat ?",v,M(x**3+" + "+-k*x+" = "+v)+".")],
traps:[{v:-(x**3)-k*x,m:"Le cube d'un nombre négatif est négatif (trois signes « − »)."}]});},
],
};


const RED={
1:[
()=>{const v=pk(["x","y","a"]);let a,b,c,d;do{a=nz(-9,9);c=nz(-9,9);b=nz(-9,9);d=nz(-9,9);}while(a+c===0||b+d===0||a+c===1);
const L=norm([[a+c,{[v]:1}],[b+d,{}]]);
return Qx("Réduis : "+M(raw([[a,v],[b,""],[c,v],[d,""]]))+".",L,"Termes en "+M(v)+" : "+M(a+(c<0?" - ":" + ")+Math.abs(c)+" = "+(a+c))+". Nombres : "+M(b+(d<0?" - ":" + ")+Math.abs(d)+" = "+(b+d))+". Donc "+M(tex(L))+".",
{...red,ctx:"lin",guide:[GX("Regroupe les termes en "+M(v)+" :",X1(a+c,{[v]:1}),M((a+c)+v)+".","reduced"),GX("Ajoute les nombres seuls :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c+d)+"*"+v,"On n'additionne pas des "+M(v)+" et des nombres seuls : ce ne sont pas des termes semblables.")]});},
()=>{let a,b,c,d;do{a=nz(-8,8);b=nz(-8,8);c=nz(-8,8);d=nz(-8,8);}while(a+c===0||b+d===0);
const L=norm([[a+c,{a:1}],[b+d,{b:1}]]);
return Qx("Réduis : "+M(raw([[a,"a"],[b,"b"],[c,"a"],[d,"b"]]))+".",L,"Les "+M("a")+" ensemble, les "+M("b")+" ensemble : "+M(tex(L))+".",
{...red,ctx:"ab",guide:[GX("Regroupe les termes en "+M("a")+" :",X1(a+c,{a:1}),M((a+c)+"a")+".","reduced"),GX("Puis ceux en "+M("b")+" ; écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c+d)+"*a*b","On ne mélange pas les "+M("a")+" et les "+M("b")+" : ce ne sont pas des termes semblables.")]});},
()=>{let a,b,c,k;do{a=nz(-6,6);b=nz(-6,6);c=nz(-6,6);k=nz(-9,9);}while(a+b+c===0);
const L=norm([[a+b+c,{x:1}],[k,{}]]);
return Qx("Réduis : "+M(raw([[a,"x"],[k,""],[b,"x"],[c,"x"]]))+".",L,M((a+b+c)+"x")+" et le nombre "+M(k)+" : "+M(tex(L))+".",
{...red,ctx:"trois",guide:[GX("Combien de "+M("x")+" en tout ?",X1(a+b+c),M(a+" + "+par(b)+" + "+par(c)+" = "+(a+b+c))+".","reduced"),GX("Écris le résultat réduit :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c+k)+"*x","Le nombre "+M(k)+" reste seul : il n'y a pas de "+M("x")+" avec lui.")]});},
],
2:[
()=>{let a,b,c,d,e;do{a=nz(-5,5);b=nz(-7,7);c=nz(-9,9);d=nz(-5,5);e=nz(-7,7);}while(a+d===0||b+e===0);
const L=norm([[a+d,{x:2}],[b+e,{x:1}],[c,{}]]);
return Qx("Réduis et ordonne : "+M(raw([[a,"x^2"],[b,"x"],[c,""],[d,"x^2"],[e,"x"]]))+".",L,"Les "+M("x^2")+" : "+M(tex(X1(a+d,{x:2})))+" ; les "+M("x")+" : "+M(tex(X1(b+e)))+". Donc "+M(tex(L))+".",
{...red,ctx:"x2",guide:[GX("Regroupe les termes en "+M("x^2")+" :",X1(a+d,{x:2}),M(tex(X1(a+d,{x:2})))+" (l'exposant ne change pas).","reduced"),GX("Regroupe les termes en "+M("x")+" :",X1(b+e),M(tex(X1(b+e)))+".","reduced"),GX("Écris le tout, du plus grand exposant au plus petit :",L,M(tex(L))+".","reduced")],
traps:[TX((a+d)+"*x^4+"+(b+e)+"*x+"+c,"On n'additionne pas les exposants : "+M("x^2 + x^2 = 2x^2")+", pas "+M("x^4")+"."),TX((a+d+b+e)+"*x^3+"+c,"Des "+M("x^2")+" et des "+M("x")+" ne sont pas semblables.")]});},
()=>{let a,b,c,d;do{a=nz(-6,6);b=nz(-6,6);c=nz(-6,6);d=nz(-6,6);}while(a+c===0||b+d===0);
const L=norm([[a+c,{x:1,y:1}],[b+d,{x:1}]]);
return Qx("Réduis : "+M(raw([[a,"xy"],[b,"x"],[c,"xy"],[d,"x"]]))+".",L,"Les "+M("xy")+" ensemble, les "+M("x")+" ensemble : "+M(tex(L))+".",
{...red,ctx:"xy",guide:[GX("Regroupe les termes en "+M("xy")+" :",X1(a+c,{x:1,y:1}),M((a+c)+"xy")+".","reduced"),GX("Écris le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c+d)+"*x*y",M("xy")+" et "+M("x")+" ne sont pas semblables : la partie littérale doit être exactement la même.")]});},
()=>{let a,b,c,d,e;do{a=nz(-5,5);b=nz(-5,5);c=nz(-5,5);d=nz(-5,5);e=nz(-9,9);}while(a+c===0||b+d===0||a+c+b+d===0);
const L=norm([[a+c,{x:2}],[b+d,{x:1}],[e,{}]]);
return Qx("Réduis et ordonne : "+M(raw([[b,"x"],[e,""],[a,"x^2"],[d,"x"],[c,"x^2"]]))+".",L,M(tex(L))+" : les termes semblables ont la même lettre avec le même exposant.",
{...red,ctx:"desordre",guide:[GX("Les termes en "+M("x^2")+" :",X1(a+c,{x:2}),M((a+c)+"x^2")+".","reduced"),GX("Les termes en "+M("x")+" :",X1(b+d),M((b+d)+"x")+".","reduced"),GX("Résultat ordonné :",L,M(tex(L))+".","reduced")],
traps:[TX((a+c+b+d)+"*x^2+"+e,"Des "+M("x")+" et des "+M("x^2")+" ne s'additionnent pas.")]});},
],
3:[


()=>{const[p,q]=pk([[2,3],[3,4],[2,5],[4,6],[3,5]]),a=R.int(1,3),b=R.int(1,3),sgn=pk([1,-1]),d=(p*q)/ gcd2(p,q),na=a*(d/ p),nb=b*(d/ q),n=na+sgn*nb,g=gcd2(n,d),e="("+n/ g+")*x/"+d/ g,
cf=(k)=>(k===1?"":k===-1?"-":k),fxr=d/ g===1?cf(n/ g)+"x":(n<0?"-":"")+"\\frac{"+cf(Math.abs(n/ g))+"x}{"+d/ g+"}";
if(n===0||gcd2(a,p)!==1||gcd2(b,q)!==1)return RED[3][0]();
return Qx("Réduis : "+M("\\frac{"+(a>1?a:"")+"x}{"+p+"} "+(sgn>0?"+":"-")+" \\frac{"+(b>1?b:"")+"x}{"+q+"}")+".",e,
"Dénominateur commun "+M(d)+" : "+M("\\frac{"+na+"x}{"+d+"} "+(sgn>0?"+":"-")+" \\frac{"+nb+"x}{"+d+"} = "+fxr)+".",
{...red,ctx:"fractions",guide:[GS("Quel est le dénominateur commun le plus petit ?",d,M(d)+" (plus petit multiple commun de "+p+" et de "+q+")."),GX("Additionne les numérateurs sur ce dénominateur et simplifie :",e,M(fxr)+".","reduced")],
traps:[TX("("+(a+sgn*b)+")*x/"+(p+q),"On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")]});},
()=>{let a,b,c,d,e;do{a=nz(-4,4);b=nz(-4,4);c=nz(-4,4);d=nz(-4,4);e=nz(-4,4);}while(a+c+e===0||b+d===0);
const L=norm([[a+c+e,{a:2,b:1}],[b+d,{a:1,b:2}]]);
return Qx("Réduis : "+M(raw([[a,"a^2b"],[b,"ab^2"],[c,"a^2b"],[d,"ab^2"],[e,"a^2b"]]))+".",L,M("a^2b")+" et "+M("ab^2")+" ne sont pas semblables (exposants différents) : "+M(tex(L))+".",
{...red,ctx:"a2b",guide:[GX("Regroupe les termes en "+M("a^2b")+" :",X1(a+c+e,{a:2,b:1}),M((a+c+e)+"a^2b")+".","reduced"),GX("Puis ceux en "+M("ab^2")+" ; écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c+d+e)+"*a^2*b",M("a^2b")+" et "+M("ab^2")+" ne sont pas semblables : les exposants ne sont pas les mêmes.")]});},
()=>{const a=R.int(2,6),b=R.int(2,6),c=R.int(2,6),w=pk(["Max","Lina","Noé"]),L=norm([[b,{x:2}],[a+c,{x:1}]]);
return Qx(w+" écrit : « "+M(a+"x + "+b+"x^2 = "+(a+b)+"x^3")+" ». Trouve l'erreur, puis réduis correctement "+M(a+"x + "+b+"x^2 + "+c+"x")+".",L,
"Erreur : "+M("x")+" et "+M("x^2")+" ne sont pas semblables ; on ne peut pas les additionner. "+M(a+"x + "+c+"x = "+(a+c)+"x")+", donc "+M(tex(L))+".",
{...red,ctx:"erreur",guide:[GX("Quels termes sont semblables ? Additionne-les :",X1(a+c),M(a+"x + "+c+"x = "+(a+c)+"x")+".","reduced"),GX("Écris le résultat réduit et ordonné :",L,M(tex(L))+".","reduced")],
traps:[TX((a+b+c)+"*x^3","C'est l'erreur de "+w+" : "+M("x")+" et "+M("x^2")+" ne s'additionnent pas.")]});},


()=>{let p,q,a1,b1,a2,b2,op,L,cx,c0;
do{[p,q]=pk([[2,3],[3,4],[2,5],[4,6],[3,5],[6,4],[5,10],[3,6]]);a1=pk([1,1,2,3]);a2=pk([1,1,2,3]);b1=nz(-7,7);b2=nz(-7,7);op=pk([1,-1]);
L=(p*q)/ gcd2(p,q);cx=(L/ p)*a1+op*(L/ q)*a2;c0=(L/ p)*b1+op*(L/ q)*b2;}
while(cx===0||c0===0||gcd2(gcd2(cx,c0),L)!==1);
const num=(a,b)=>(a===1?"":a)+"x"+(b<0?" - "+-b:" + "+b),N=norm([[cx,{x:1}],[c0,{}]]),e="("+plain(N)+")/"+L;
const k1=L/ p,k2=L/ q,mul=(k,a,b)=>(k===1?"("+num(a,b)+")":k+"("+num(a,b)+")");
const wrong=norm([[cx,{x:1}],[k1*b1+k2*b2,{}]]);
return Qx("Réduis et écris en une seule fraction : "+M("\\frac{"+num(a1,b1)+"}{"+p+"} "+(op>0?"+":"-")+" \\frac{"+num(a2,b2)+"}{"+q+"}")+".",e,
"Dénominateur commun "+M(L)+" : "+M("\\frac{"+mul(k1,a1,b1)+(op>0?" + ":" - ")+mul(k2,a2,b2)+"}{"+L+"} = \\frac{"+tex(N)+"}{"+L+"}")+(op<0?" (le « − » s'applique à tout le second numérateur).":"."),
{form:"onefrac",ctx:"fractions-binomes",
guide:[GS("Quel est le plus petit dénominateur commun ?",L,M(L)+"."),GX("Numérateur, une fois les parenthèses enlevées et réduit :",N,M(tex(N))+".","reduced"),GX("Résultat en une seule fraction :",e,M("\\frac{"+tex(N)+"}{"+L+"}")+".","onefrac")],
traps:[...(op<0?[TX("("+plain(wrong)+")/"+L,"Le « − » devant la seconde fraction change le signe de TOUT son numérateur : "+M("-"+mul(k2,a2,b2))+".")]:[]),
TX("("+plain(norm([[a1+op*a2,{x:1}],[b1+op*b2,{}]]))+")/"+(p+q),"On n'additionne pas les dénominateurs : on met d'abord les fractions au même dénominateur.")]});},
],
};


const MON={
1:[
()=>{const a=R.int(2,9),b=R.int(2,9),v=pk(["x","a","y"]),L=X1(a*b,{[v]:2});
return Qx("Calcule : "+M(a+v+" \\cdot "+b+v)+".",L,M(a+" \\cdot "+b+" = "+a*b)+" et "+M(v+" \\cdot "+v+" = "+v+"^2")+" : "+M(tex(L))+".",
{...red,ctx:"simple",guide:[GS("Multiplie les coefficients :",a*b,M(a+" \\cdot "+b+" = "+a*b)+"."),GX("Multiplie les parties littérales ("+M(v+" \\cdot "+v)+") et écris le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX((a*b)+"*"+v,M(v+" \\cdot "+v+" = "+v+"^2")+", pas "+M(v)+"."),TX((a+b)+"*"+v+"^2","On multiplie les coefficients, on ne les additionne pas.")]});},
()=>{const a=R.int(2,7),b=R.int(3,7),m=R.int(2,4),n=R.int(2,5),L=X1(a*b,{x:m+n});
return Qx("Calcule : "+M(a+"x^{"+m+"} \\cdot "+b+"x^{"+n+"}")+".",L,M(a*b)+" et "+M("x^{"+m+" + "+n+"} = x^{"+(m+n)+"}")+" : "+M(tex(L))+".",
{...red,ctx:"exposants",guide:[GS("Multiplie les coefficients :",a*b,M(a*b)+"."),GS("Exposant de "+M("x")+" : on additionne les exposants. Lequel ?",m+n,M(m+" + "+n+" = "+(m+n))+"."),GX("Écris le monôme :",L,M(tex(L))+".","reduced")],
traps:[TX(a*b+"*x^"+m*n,"On additionne les exposants ("+M("x^{"+m+"} \\cdot x^{"+n+"} = x^{"+(m+n)+"}")+"), on ne les multiplie pas."),TX((a+b)+"*x^"+(m+n),"On multiplie les coefficients : "+M(a+" \\cdot "+b+" = "+a*b)+".")]});},
()=>{const a=-R.int(2,7),b=R.int(2,7),L=X1(a*b,{y:3});
return Qx("Calcule : "+M("("+a+"y) \\cdot ("+b+"y^2)")+".",L,"Signe : "+M("- \\cdot + = -")+". "+M(Math.abs(a)*b)+" et "+M("y^3")+" : "+M(tex(L))+".",
{...red,ctx:"signe",guide:[GS("Coefficient (avec son signe) :",a*b,M(a+" \\cdot "+b+" = "+a*b)+"."),GX("Écris le monôme :",L,M(tex(L))+".","reduced")],
traps:[TX(-a*b+"*y^3","Attention au signe : un négatif fois un positif donne un négatif.")]});},
],
2:[
()=>{const a=-R.int(2,5),b=R.int(2,5),m=R.int(2,3),n=R.int(2,4),L=X1(a*b,{a:m+1,b:n+1});
return Qx("Calcule : "+M("("+a+"a^{"+m+"}b) \\cdot ("+b+"ab^{"+n+"})")+".",L,M(a*b)+" ; "+M("a^{"+m+"} \\cdot a = a^{"+(m+1)+"}")+" ; "+M("b \\cdot b^{"+n+"} = b^{"+(n+1)+"}")+" : "+M(tex(L))+".",
{...red,ctx:"deuxlettres",guide:[GS("Coefficient :",a*b,M(a*b)+"."),GS("Exposant de "+M("a")+" ("+M("a^{"+m+"} \\cdot a^1")+") :",m+1,M(m+1)+"."),GX("Écris le monôme complet :",L,M(tex(L))+".","reduced")],
traps:[TX(a*b+"*a^"+m+"*b^"+n,"Une lettre écrite sans exposant a l'exposant 1 : "+M("a^{"+m+"} \\cdot a = a^{"+(m+1)+"}")+".")]});},
()=>{const a=R.int(2,4),b=R.int(2,4),c=-R.int(2,3),L=X1(a*b*c,{x:3,y:4});
return Qx("Calcule : "+M("("+a+"x^2y) \\cdot ("+b+"xy^2) \\cdot ("+c+"y)")+".",L,M(a+" \\cdot "+b+" \\cdot ("+c+") = "+a*b*c)+" ; "+M("x^{2+1} = x^3")+" ; "+M("y^{1+2+1} = y^4")+" : "+M(tex(L))+".",
{...red,ctx:"trois",guide:[GS("Coefficient :",a*b*c,M(a*b*c)+"."),GS("Exposant de "+M("y")+" ?",4,M("1 + 2 + 1 = 4")+"."),GX("Écris le monôme :",L,M(tex(L))+".","reduced")],
traps:[TX(a*b*c+"*x^2*y^2","Additionne les exposants de chaque lettre (une lettre seule = exposant 1).")]});},
()=>{const k=pk([2,3,4,5,-2,-3]),m=R.int(2,4),L=X1(k*k,{x:2*m});
return Qx("Calcule : "+M("("+k+"x^{"+m+"})^2")+".",L,M("("+k+")^2 = "+k*k)+" et "+M("(x^{"+m+"})^2 = x^{"+2*m+"}")+" : "+M(tex(L))+".",
{...red,ctx:"carre",guide:[GS("Coefficient : "+M("("+k+")^2")+" ?",k*k,M(k*k)+"."),GS("Exposant : "+M("x^{"+m+"} \\cdot x^{"+m+"}")+" ?",2*m,M(m+" + "+m+" = "+2*m)+"."),GX("Écris le monôme :",L,M(tex(L))+".","reduced")],
traps:[TX(k+"*x^"+2*m,"Le coefficient aussi est au carré : "+M("("+k+")^2 = "+k*k)+"."),TX(k*k+"*x^"+(m+2),"On double l'exposant : "+M("(x^{"+m+"})^2 = x^{"+2*m+"}")+".")]});},
],
3:[
()=>{const a=R.int(2,6),b=R.int(2,6),m=R.int(1,3),n=R.int(1,3),L=X1(b,{x:n});
return Qx("Trouve le monôme "+M("M")+" : "+M("M \\cdot "+a+"x^{"+m+"} = "+a*b+"x^{"+(m+n)+"}")+".",L,"Coefficient : "+M(a*b+" : "+a+" = "+b)+". Exposant : "+M((m+n)+" - "+m+" = "+n)+". "+M("M = "+tex(L))+".",
{...red,ctx:"manquant",guide:[GS("Coefficient de "+M("M")+" ("+M(a+" \\cdot ? = "+a*b)+") :",b,M(b)+"."),GS("Exposant de "+M("x")+" ("+M(m+" + ? = "+(m+n))+") :",n,M(n)+"."),GX("Écris "+M("M")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(a*b-a+"*x^"+n,"On cherche le facteur manquant : on divise les coefficients, on ne soustrait pas."),TX(b+"*x^"+(m+n),"L'exposant de "+M("M")+" est ce qui manque : "+M((m+n)+" - "+m+" = "+n)+"."),TX(a*b+"*x^"+n,"Le coefficient de "+M("M")+" fois "+a+" doit donner "+a*b+".")]});},
()=>{const k=R.int(2,9),m=R.int(2,4),L=X1(k,{x:m});
return Qx("Trouve le monôme "+M("M")+", de coefficient positif, tel que "+M("M^2 = "+k*k+"x^{"+2*m+"}")+".",L,M("("+k+"x^{"+m+"})^2 = "+k*k+"x^{"+2*m+"}")+", donc "+M("M = "+tex(L))+".",
{...red,ctx:"racine",guide:[GS("Quel nombre positif au carré donne "+k*k+" ?",k,M(k)+"."),GS("Quel exposant, doublé, donne "+2*m+" ?",m,M(m)+"."),GX("Écris "+M("M")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(k+"*x^"+(2*m-2),"Au carré, l'exposant est multiplié par 2 : il faut "+M(m)+", la moitié de "+2*m+"."),TX(k+"*x^"+2*m,"Au carré, l'exposant double : celui de "+M("M")+" est la moitié de "+2*m+"."),TX(k*k+"*x^"+m,"Le coefficient de "+M("M")+" est le nombre dont le carré vaut "+k*k+".")]});},
()=>{const a=R.int(2,6),b=R.int(2,8),m=R.int(1,2),n=R.int(1,3),L=X1(b,{x:n});
return Qx("Simplifie : "+M("\\frac{"+a*b+"x^{"+(m+n)+"}}{"+a+"x^{"+m+"}}")+".",L,M(a*b+" : "+a+" = "+b)+" et "+M("x^{"+(m+n)+" - "+m+"} = x^{"+n+"}")+" : "+M(tex(L))+".",
{...red,ctx:"quotient",guide:[GS("Divise les coefficients :",b,M(b)+"."),GS("Exposant de "+M("x")+" (on soustrait) :",n,M((m+n)+" - "+m+" = "+n)+"."),GX("Écris le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX(a*b-a+"*x^"+n,"On divise les coefficients, on ne les soustrait pas."),TX(b+"*x^"+(m+n),"Pour diviser, on soustrait les exposants : "+M((m+n)+" - "+m+" = "+n)+"."),TX(a*b+"*x^"+n,"Divise aussi les coefficients : "+M(a*b+" \\div "+a+" = "+b)+".")]});},
],
};


const PAR={
1:[
()=>{const a=R.int(2,9),b=R.int(2,6),L=norm([[1+b,{x:1}],[-a,{}]]);
return Qx("Supprime les parenthèses et réduis : "+M("x - ("+a+" - "+b+"x)")+".",L,"Le « − » devant la parenthèse change le signe de chaque terme : "+M("x - "+a+" + "+b+"x = "+tex(L))+".",
{...red,ctx:"moins",guide:[GX("Enlève la parenthèse en changeant les signes à l'intérieur (sans réduire) :","x-"+a+"+"+b+"*x",M("x - "+a+" + "+b+"x")+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX("x-"+a+"-"+b+"*x","Le « − » devant la parenthèse change le signe de <b>tous</b> les termes : "+M("-(-"+b+"x) = +"+b+"x")+".")]});},
()=>{const a=R.int(2,9),b=R.int(2,6),c=R.int(2,9),L=norm([[-b,{x:1}],[a-c,{}]]);
if(a===c)return PAR[1][1]();
return Qx("Supprime les parenthèses et réduis : "+M(a+" - ("+b+"x + "+c+")")+".",L,M(a+" - "+b+"x - "+c+" = "+tex(L))+".",
{...red,ctx:"moins2",guide:[GX("Enlève la parenthèse (le « − » change les signes) :",a+"-"+b+"*x-"+c,M(a+" - "+b+"x - "+c)+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(a+"-"+b+"*x+"+c,"Tous les termes changent de signe : "+M("-(+"+c+") = -"+c)+".")]});},
()=>{const a=R.int(2,9),b=R.int(2,9),c=R.int(2,9),d=R.int(2,9);if(a===c||b===d)return PAR[1][2]();
const L=norm([[a-c,{x:1}],[-b+d,{}]]);
return Qx("Supprime les parenthèses et réduis : "+M("("+a+"x - "+b+") - ("+c+"x - "+d+")")+".",L,M(a+"x - "+b+" - "+c+"x + "+d+" = "+tex(L))+".",
{...red,ctx:"deux",guide:[GX("Enlève les parenthèses :",a+"*x-"+b+"-"+c+"*x+"+d,M(a+"x - "+b+" - "+c+"x + "+d)+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a-c,{x:1}],[-b-d,{}]]),"Le deuxième terme de la parenthèse change aussi de signe : "+M("-(-"+d+") = +"+d)+".")]});},
],
2:[
()=>{const[a,b,c,d,e,f]=[R.int(2,7),R.int(2,7),R.int(2,7),R.int(2,7),R.int(2,7),R.int(2,7)],L=norm([[a+c-e,{a:1}],[-b-d+f,{b:1}]]);
if(!L.length||L.length<2)return PAR[2][0]();
return Qx("Réduis : "+M("("+a+"a - "+b+"b) + ("+c+"a - "+d+"b) - ("+e+"a - "+f+"b)")+".",L,M(a+"a - "+b+"b + "+c+"a - "+d+"b - "+e+"a + "+f+"b = "+tex(L))+".",
{...red,ctx:"trois",guide:[GX("Enlève les parenthèses (attention à la dernière) :",a+"*a-"+b+"*b+"+c+"*a-"+d+"*b-"+e+"*a+"+f+"*b",M(a+"a - "+b+"b + "+c+"a - "+d+"b - "+e+"a + "+f+"b")+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a+c-e,{a:1}],[-b-d-f,{b:1}]]),"La dernière parenthèse est précédée d'un « − » : "+M("-(-"+f+"b) = +"+f+"b")+".")]});},
()=>{const a=R.int(2,6),b=R.int(2,9),c=R.int(2,9),d=R.int(2,6),L=norm([[-a+1+d,{x:1}],[b-c,{}]]);
if(b===c||-a+1+d===0)return PAR[2][1]();
return Qx("Réduis : "+M("-("+a+"x - "+b+") - ("+c+" - x) + "+d+"x")+".",L,M("-"+a+"x + "+b+" - "+c+" + x + "+d+"x = "+tex(L))+".",
{...red,ctx:"opposes",guide:[GX("Enlève les parenthèses :","-"+a+"*x+"+b+"-"+c+"+x+"+d+"*x",M("-"+a+"x + "+b+" - "+c+" + x + "+d+"x")+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[-a-1+d,{x:1}],[b-c,{}]]),M("-("+c+" - x) = -"+c+" + x")+" : le « − x » devient « + x ».")]});},
()=>{const a=R.int(2,6),b=R.int(2,6),c=R.int(2,6),L=norm([[-a,{x:1}],[-b,{y:1}],[c,{}]]);
return Qx("Écris l'opposé de "+M(a+"x + "+b+"y - "+c)+" sans parenthèses.",L,M("-("+a+"x + "+b+"y - "+c+") = "+tex(L))+" : chaque terme change de signe.",
{...red,ctx:"oppose",guide:[GX("Change le signe de chaque terme :",L,M(tex(L))+".","reduced")],traps:[TX("-"+a+"*x+"+b+"*y-"+c,"Tous les termes changent de signe, pas seulement le premier.")]});},
],
3:[
()=>{const a=R.int(3,7),b=R.int(2,5),c=R.int(2,5),L=norm([[a-b-1,{a:1}],[2,{b:1}]]);
if(a-b-1===0)return PAR[3][0]();
return Qx("Réduis : "+M(a+"a - ["+b+"a - b + (a - b)]")+".",L,"D'abord la parenthèse dans le crochet : "+M(b+"a - b + a - b = "+(b+1)+"a - 2b")+". Puis "+M(a+"a - ("+(b+1)+"a - 2b) = "+tex(L))+".",
{...red,ctx:"crochets",guide:[GX("Réduis l'intérieur du crochet :",(b+1)+"*a-2*b",M((b+1)+"a - 2b")+".","reduced"),GX("Enlève le crochet (précédé d'un « − ») et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a-b-1,{a:1}],[-2,{b:1}]]),"Le crochet est précédé d'un « − » : "+M("-(-2b) = +2b")+".")]});},
()=>{const k=R.int(2,9),L=norm([[1,{x:1}],[-k,{}]]);
return Qx("Simplifie : "+M("x - (x - (x - "+k+"))")+".",L,"De l'intérieur vers l'extérieur : "+M("x - (x - x + "+k+") = x - "+k)+".",
{...red,ctx:"emboite",guide:[GX("Simplifie la parenthèse intérieure "+M("x - (x - "+k+")")+" :",String(k),M("x - x + "+k+" = "+k)+"."),GX("Puis "+M("x - "+k)+" :",L,M(tex(L))+".","reduced")],
traps:[TX("x+"+k,"Compte les « − » : simplifie d'abord la parenthèse intérieure "+M("x - (x - "+k+")")+", puis le « − » qui la précède change son signe.")]});},
()=>{const a=R.int(2,5),b=R.int(2,9),c=R.int(2,5),d=R.int(2,9),w=pk(["Sam","Inès","Yanis"]),L=norm([[a-c,{x:1}],[-b+d,{}]]);
if(a===c||b===d)return PAR[3][2]();
return Qx(w+" écrit : « "+M("("+a+"x - "+b+") - ("+c+"x - "+d+") = "+a+"x - "+b+" - "+c+"x - "+d)+" ». Trouve l'erreur, puis donne le résultat réduit correct.",L,
"Erreur : le « − » devant la parenthèse change aussi le signe de "+M("-"+d)+". "+M(a+"x - "+b+" - "+c+"x + "+d+" = "+tex(L))+".",
{...red,ctx:"erreur",guide:[GX("Réécris sans parenthèses, correctement :",a+"*x-"+b+"-"+c+"*x+"+d,M(a+"x - "+b+" - "+c+"x + "+d)+"."),GX("Réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a-c,{x:1}],[-b-d,{}]]),"C'est le résultat de "+w+" : "+M("-(-"+d+") = +"+d)+".")]});},
],
};


const DIS={
1:[
()=>{const k=R.int(2,9),a=R.int(2,7),b=nz(-9,9),L=sc(k,lin(a,b));
return Qx("Développe : "+M(k+"("+tex(lin(a,b))+")")+".",L,"On multiplie chaque terme par "+k+" : "+M(k+" \\cdot "+a+"x "+sg(b)+" "+k+" \\cdot "+Math.abs(b)+" = "+tex(L))+".",
{...red,ctx:"simple",fig:FIG.rectFig(10,4,a+"x "+sg(b)+" "+Math.abs(b),String(k)),guide:[GX("Multiplie "+k+" par "+M(a+"x")+" :",X1(k*a),M(k*a+"x")+".","reduced"),GX("Multiplie "+k+" par "+M(b)+", puis écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[k*a,{x:1}],[b,{}]]),"Il faut multiplier les deux termes par "+k+", aussi "+M(b)+".")]});},
()=>{const k=-R.int(2,9),a=R.int(2,7),b=-R.int(2,9),L=sc(k,lin(a,b));
return Qx("Développe : "+M(k+"("+tex(lin(a,b))+")")+".",L,M(k+" \\cdot "+a+"x = "+k*a+"x")+" et "+M(k+" \\cdot ("+b+") = "+k*b)+" : "+M(tex(L))+".",
{...red,ctx:"negatif",guide:[GX("Multiplie "+M(k)+" par "+M(a+"x")+" :",X1(k*a),M(k*a+"x")+".","reduced"),GX("Multiplie "+M(k)+" par "+M(b)+" (moins fois moins…), écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[k*a,{x:1}],[-k*b,{}]]),"Signe : "+M("("+k+") \\cdot ("+b+") = +"+k*b)+" (moins fois moins donne plus).")]});},
()=>{const a=R.int(2,6),b=nz(-9,9),v=pk(["x","a"]),L=mulP(X1(1,{[v]:1}),lin(a,b,v));
return Qx("Développe : "+M(v+"("+tex(lin(a,b,v))+")")+".",L,M(v+" \\cdot "+a+v+" = "+a+v+"^2")+" et "+M(v+" \\cdot "+b+" = "+b+v)+" : "+M(tex(L))+".",
{...red,ctx:"lettre",guide:[GX("Multiplie "+M(v)+" par "+M(a+v)+" :",X1(a,{[v]:2}),M(a+v+"^2")+".","reduced"),GX("Puis "+M(v)+" par "+M(b)+" ; écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a,{[v]:1}],[b,{[v]:1}]]),M(v+" \\cdot "+a+v+" = "+a+v+"^2")+" (deux "+M(v)+" multipliés).")]});},
],
2:[


()=>{const p=R.int(2,4),a=nz(-7,7),b=nz(-7,7);if((a>0&&b>0)||p*b+a===0||gcd2(p,Math.abs(a))>1)return DIS[2][0]();const L=mulP(lin(p,a),lin(1,b)),A=tex(lin(p,a)),B=tex(lin(1,b));
const dev=M(p+"x^2 "+sg(p*b)+" "+Math.abs(p*b)+"x "+sg(a)+" "+Math.abs(a)+"x "+sg(a*b)+" "+Math.abs(a*b));
return Qx("Développe et réduis : "+M("("+A+")("+B+")")+".",L,"Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : "+dev.replace(/\\\)$/," = "+tex(L)+"\\)")+".",
{...red,ctx:"double",guide:[GX("Développe sans réduire (4 produits, avec leurs signes) :",L,dev+"."),GX("Réduis les termes en "+M("x")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[p,{x:2}],[a*b,{}]]),"Il manque les produits « croisés » : "+M(p+"x")+" multiplie aussi "+M(b)+", et "+M(a)+" multiplie aussi "+M("x")+"."),
TX(norm([[p,{x:2}],[p*b+a,{x:1}],[-a*b,{}]]),"Vérifie le signe du terme constant : "+M("("+a+") \\cdot ("+b+")")+"."),
TX(norm([[p,{x:2}],[b+a,{x:1}],[a*b,{}]]),"Le produit croisé de "+M(p+"x")+" et de "+M(b)+" n'est pas "+M(b+"x")+" : le coefficient "+M(p)+" compte aussi.")]});},
()=>{const a=R.int(2,5),b=nz(-6,6),c=R.int(2,5),d=nz(-6,6);const L=mulP(lin(a,b),lin(c,d));if(L.length<3)return DIS[2][1]();
return Qx("Développe et réduis : "+M("("+tex(lin(a,b))+")("+tex(lin(c,d))+")")+".",L,M(a*c+"x^2 "+sg(a*d)+" "+Math.abs(a*d)+"x "+sg(b*c)+" "+Math.abs(b*c)+"x "+sg(b*d)+" "+Math.abs(b*d)+" = "+tex(L))+".",
{...red,ctx:"double2",fig:FIG.rectFig(10,6,tex(lin(c,d)).replace(/\\/g,""),tex(lin(a,b)).replace(/\\/g,"")),guide:[GX("Premier terme × premier terme :",X1(a*c,{x:2}),M(a*c+"x^2")+".","reduced"),GX("Les deux produits croisés, réduits :",X1(a*d+b*c),M(a*d+b*c+"x")+".","reduced"),GX("Le tout, réduit :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a*c,{x:2}],[b*d,{}]]),"Il manque les produits croisés ("+M(a+"x \\cdot ("+d+")")+" et "+M(b+" \\cdot "+c+"x")+").")]});},
()=>{const k=R.int(2,4),a=R.int(2,5),b=nz(-5,5),c=nz(-6,6),P2=norm([[a,{x:2}],[b,{x:1}],[c,{}]]),L=mulP(X1(k),P2);
return Qx("Développe : "+M(k+"x("+tex(P2)+")")+".",L,"Chaque terme multiplié par "+M(k+"x")+" : "+M(tex(L))+".",
{...red,ctx:"trinome",guide:[GX(M(k+"x \\cdot "+a+"x^2")+" = ?",X1(k*a,{x:3}),M(k*a+"x^3")+".","reduced"),GX("Écris le développement complet :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[k*a,{x:3}],[b,{x:1}],[c,{}]]),"Les trois termes sont multipliés par "+M(k+"x")+".")]});},
],
3:[
()=>{const[a,b,c,d]=[nz(-5,5),nz(-5,5),nz(-5,5),nz(-5,5)],L=addP(mulP(lin(1,a),lin(1,b)),neg(mulP(lin(1,c),lin(1,d))));if(L.length<2)return DIS[3][0]();
return Qx("Développe et réduis : "+M("("+tex(lin(1,a))+")("+tex(lin(1,b))+") - ("+tex(lin(1,c))+")("+tex(lin(1,d))+")")+".",L,"Premier produit : "+M(tex(mulP(lin(1,a),lin(1,b))))+". Deuxième : "+M(tex(mulP(lin(1,c),lin(1,d))))+", à soustraire en entier (parenthèses !). Résultat : "+M(tex(L))+".",
{...red,ctx:"difference",guide:[GX("Développe le premier produit :",mulP(lin(1,a),lin(1,b)),M(tex(mulP(lin(1,a),lin(1,b))))+".","reduced"),GX("Développe le deuxième :",mulP(lin(1,c),lin(1,d)),M(tex(mulP(lin(1,c),lin(1,d))))+".","reduced"),GX("Soustrais le deuxième en entier et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(mulP(lin(1,a),lin(1,b)),neg(mulP(lin(1,c),lin(1,d))).map(([c0,v],i)=>i===0?[c0,v]:[-c0,v])),"Le « − » s'applique à tout le deuxième produit : mets-le entre parenthèses avant de changer les signes.")]});},
()=>{const a=R.int(2,4),k=R.int(2,5),m=R.int(2,6),L=addP(mulP(X1(1),lin(a,-1)),neg(sc(k,norm([[1,{x:2}],[m,{}]]))));
return Qx("Développe et réduis : "+M("x("+a+"x - 1) - "+k+"(x^2 + "+m+")")+".",L,M(a+"x^2 - x - "+k+"x^2 - "+k*m+" = "+tex(L))+".",
{...red,ctx:"deuxdev",guide:[GX("Développe "+M("x("+a+"x - 1)")+" :",mulP(X1(1),lin(a,-1)),M(a+"x^2 - x")+".","reduced"),GX("Développe "+M("-"+k+"(x^2 + "+m+")")+" :",neg(sc(k,norm([[1,{x:2}],[m,{}]]))),M("-"+k+"x^2 - "+k*m)+".","reduced"),GX("Réduis le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(mulP(X1(1),lin(a,-1)),neg(X1(k,{x:2})),[[m,{}]]),"Le "+M("-"+k)+" multiplie aussi "+M(m)+" : "+M("-"+k+" \\cdot "+m+" = -"+k*m)+".")]});},
()=>{const a=R.int(1,3),b=nz(-4,4),c=R.int(1,3),d=nz(-4,4),e=nz(-5,5),P2=norm([[c,{x:2}],[d,{x:1}],[e,{}]]),L=mulP(lin(a,b),P2);
return Qx("Développe et réduis : "+M("("+tex(lin(a,b))+")("+tex(P2)+")")+".",L,"6 produits, puis on réduit : "+M(tex(L))+".",
{...red,ctx:"degre3",guide:[GX("Multiplie "+M(tex(lin(a,b).slice(0,1)))+" par chaque terme de la deuxième parenthèse :",mulP(lin(a,0),P2),M(tex(mulP(lin(a,0),P2)))+".","reduced"),GX("Puis "+M(b)+" par chaque terme ; additionne et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a*c,{x:3}],[b*e,{}]]),"Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : 6 produits.")]});},
],
};


const IDR={
1:[
()=>{const a=R.int(2,9),L=mulP(lin(1,a),lin(1,a));
return Qx("Développe : "+M("(x + "+a+")^2")+".",L,M("(a + b)^2 = a^2 + 2ab + b^2")+" : "+M("x^2 + 2 \\cdot x \\cdot "+a+" + "+a+"^2 = "+tex(L))+".",
{...red,ctx:"plus",guide:[GX("Carré du premier terme :",X1(1,{x:2}),M("x^2")+".","reduced"),GX("Double produit "+M("2 \\cdot x \\cdot "+a)+" :",X1(2*a),M(2*a+"x")+".","reduced"),GX("Écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX("x^2+"+a*a,"Il manque le double produit "+M("2 \\cdot x \\cdot "+a+" = "+2*a+"x")+" : "+M("(x + "+a+")^2 = (x + "+a+")(x + "+a+")")+"."),TX("x^2+"+a+"*x+"+a*a,"Le terme du milieu est le <b>double</b> produit : "+M(2*a+"x")+".")]});},
()=>{const a=R.int(2,9),L=mulP(lin(1,-a),lin(1,-a));
return Qx("Développe : "+M("(x - "+a+")^2")+".",L,M("(a - b)^2 = a^2 - 2ab + b^2")+" : "+M(tex(L))+".",
{...red,ctx:"moins",guide:[GX("Double produit (avec son signe) :",X1(-2*a),M("-"+2*a+"x")+".","reduced"),GX("Écris le tout :",L,M(tex(L))+".","reduced")],
traps:[TX("x^2-"+a*a,"Il manque le double produit, et "+M("(-"+a+")^2 = +"+a*a)+"."),TX("x^2-"+2*a+"*x-"+a*a,"Le dernier terme est un carré : "+M("(-"+a+")^2 = +"+a*a)+".")]});},
()=>{const a=R.int(2,9),L=norm([[1,{x:2}],[-a*a,{}]]);
return Qx("Développe : "+M("(x + "+a+")(x - "+a+")")+".",L,M("(a + b)(a - b) = a^2 - b^2")+" : "+M(tex(L))+" (les produits croisés s'annulent).",
{...red,ctx:"diff",guide:[GX("Développe et réduis (les termes en "+M("x")+" s'annulent) :",L,M("x^2 - "+a+"x + "+a+"x - "+a*a+" = "+tex(L))+".","reduced")],
traps:[TX("x^2+"+a*a,"Le produit des derniers termes, "+M(a+" \\cdot (-"+a+")")+", est négatif : "+M("(a + b)(a - b) = a^2 - b^2")+".")]});},
],
2:[
()=>{const b=R.int(2,5),a=R.int(1,7),L=mulP(lin(b,a),lin(b,a));
return Qx("Développe : "+M("("+b+"x + "+a+")^2")+".",L,M("("+b+"x)^2 + 2 \\cdot "+b+"x \\cdot "+a+" + "+a+"^2 = "+tex(L))+".",
{...red,ctx:"coef",guide:[GX("Carré du premier terme "+M("("+b+"x)^2")+" :",X1(b*b,{x:2}),M(b*b+"x^2")+" (le coefficient aussi est au carré).","reduced"),GX("Double produit :",X1(2*a*b),M(2*a*b+"x")+".","reduced"),GX("Le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[b,{x:2}],[2*a*b,{x:1}],[a*a,{}]]),M("("+b+"x)^2 = "+b*b+"x^2")+" : le coefficient est aussi au carré."),TX(norm([[b*b,{x:2}],[a*a,{}]]),"Il manque le double produit."),
TX(norm([[b*b,{x:2}],[a*b,{x:1}],[a*a,{}]]),"Le terme du milieu est le DOUBLE produit : "+M("2 \\cdot "+b+"x \\cdot "+a+" = "+2*a*b+"x")+", pas "+M(a*b+"x")+".")]});},
()=>{const a=R.int(1,4),b=R.int(2,5),L=mulP(norm([[a,{a:1}],[-b,{b:1}]]),norm([[a,{a:1}],[-b,{b:1}]]));
return Qx("Développe : "+M("("+(a>1?a:"")+"a - "+b+"b)^2")+".",L,M(tex(L))+".",
{...red,ctx:"deuxlettres",guide:[GX("Double produit "+M("2 \\cdot "+(a>1?a:"")+"a \\cdot "+b+"b")+" (avec le signe) :",X1(-2*a*b,{a:1,b:1}),M("-"+2*a*b+"ab")+".","reduced"),GX("Le tout :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[a*a,{a:2}],[-b*b,{b:2}]]),"Ce n'est pas une différence de carrés : "+M("(a - b)^2 = a^2 - 2ab + b^2")+"."),

TX(norm([[a*a,{a:2}],[b*b,{b:2}]]),"Il manque le double produit "+M("2 \\cdot "+(a>1?a:"")+"a \\cdot "+b+"b")+" : "+M("(a - b)^2 = a^2 - 2ab + b^2")+"."),
TX(norm([[a*a,{a:2}],[-a*b,{a:1,b:1}],[b*b,{b:2}]]),"Le terme du milieu est le DOUBLE produit : "+M("2 \\cdot "+(a>1?a:"")+"a \\cdot "+b+"b = "+2*a*b+"ab")+", pas "+M(a*b+"ab")+".")]});},
()=>{const b=R.int(2,6),a=R.int(1,9),L=norm([[b*b,{x:2}],[-a*a,{}]]);
return Qx("Développe : "+M("("+b+"x - "+a+")("+b+"x + "+a+")")+".",L,M("("+b+"x)^2 - "+a+"^2 = "+tex(L))+".",
{...red,ctx:"diff2",guide:[GX(M("("+b+"x)^2")+" = ?",X1(b*b,{x:2}),M(b*b+"x^2")+".","reduced"),GX("Le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[b,{x:2}],[-a*a,{}]]),M("("+b+"x)^2 = "+b*b+"x^2")+".")]});},
],
3:[
()=>{const a=R.int(2,7),b=R.int(2,7),L=addP(mulP(lin(1,a),lin(1,a)),neg(mulP(lin(1,-b),lin(1,-b))));
return Qx("Développe et réduis : "+M("(x + "+a+")^2 - (x - "+b+")^2")+".",L,M("x^2 + "+2*a+"x + "+a*a+" - (x^2 - "+2*b+"x + "+b*b+") = "+tex(L))+".",
{...red,ctx:"diffcarres",guide:[GX("Développe "+M("(x - "+b+")^2")+" :",mulP(lin(1,-b),lin(1,-b)),M(tex(mulP(lin(1,-b),lin(1,-b))))+".","reduced"),GX("Soustrais-le en entier et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(mulP(lin(1,a),lin(1,a)),[[-1,{x:2}],[-2*b,{x:1}],[b*b,{}]]),"Le « − » change tous les signes de "+M("(x - "+b+")^2")+" développé.")]});},
()=>{const a=R.int(2,9),c=pk([1,2,3]);
return Qn("Complète : "+M("(x + \\ldots)^2 = x^2 + "+2*a+"x + \\ldots")+". Quel nombre manque dans la parenthèse ?",a,"Le double produit "+M("2 \\cdot x \\cdot ? = "+2*a+"x")+" donne "+M(a)+" ; le dernier terme est "+M(a+"^2 = "+a*a)+".",
{ctx:"completer",guide:[GS("Double produit : "+M("2 \\cdot ? = "+2*a)+". Le nombre ?",a,M(a)+".")],traps:[{v:2*a,m:"Le terme du milieu est le <b>double</b> produit : divise "+2*a+" par 2."},{v:a*a,m:"C'est le dernier terme (un carré), pas le nombre de la parenthèse : prends sa racine."}]});},
()=>{const n=pk([31,41,51,61,71,99,101,49,59]),v=n*n,r=Math.round(n/ 10)*10,d=n-r;
return Qn("Calcule mentalement "+M(n+"^2")+" avec une identité remarquable.",v,M("("+r+(d<0?" - ":" + ")+Math.abs(d)+")^2 = "+r*r+(d<0?" - ":" + ")+2*r*Math.abs(d)+" + "+d*d+" = "+v)+".",
{ctx:"mental",guide:[GS("Écris "+n+" comme "+r+(d<0?" − ":" + ")+Math.abs(d)+". Calcule "+M(r+"^2")+".",r*r,M(r*r)+"."),GS("Double produit "+M("2 \\cdot "+r+" \\cdot "+Math.abs(d))+" :",2*r*Math.abs(d),M(2*r*Math.abs(d))+"."),GS("Résultat :",v,M(r*r+(d<0?" - ":" + ")+2*r*Math.abs(d)+" + "+d*d+" = "+v)+".")],
traps:[{v:r*r+d*d,m:"Il manque le double produit "+M("2 \\cdot "+r+" \\cdot "+Math.abs(d))+"."}]});},


()=>{let a,b,m,n,v;do{a=R.int(2,6);b=R.int(2,5);[m,n]=pk([[3,2],[2,3],[5,2],[5,3],[7,2],[7,3],[6,5],[3,5],[2,7]]);v=a*a*m-b*b*n;}while(Math.abs(v)<2);
const A=a+"\\sqrt{"+m+"}",B=b+"\\sqrt{"+n+"}";
return Qn("Calcule avec une identité remarquable : "+M("("+A+" - "+B+")("+A+" + "+B+")")+".",v,
M("("+A+")^2 - ("+B+")^2 = "+a*a+" \\cdot "+m+" - "+b*b+" \\cdot "+n+" = "+a*a*m+" - "+b*b*n+" = "+v)+".",
{ctx:"racines",guide:[GS("C'est "+M("(u - v)(u + v) = u^2 - v^2")+". Calcule "+M("("+A+")^2")+" :",a*a*m,M(a+"^2 \\cdot "+m+" = "+a*a*m)+"."),GS("Calcule "+M("("+B+")^2")+" :",b*b*n,M(b+"^2 \\cdot "+n+" = "+b*b*n)+"."),GS("Résultat :",v,M(a*a*m+" - "+b*b*n+" = "+v)+".")],
traps:[{v:a*a*m+b*b*n,m:"C'est une <b>différence</b> de carrés : "+M("u^2 - v^2")+"."},{v:a*m-b*n,m:M("("+A+")^2 = "+a+"^2 \\cdot (\\sqrt{"+m+"})^2")+" : le "+a+" est aussi élevé au carré."}].filter((t)=>t.v!==v)});},
],
};










const prod={form:"product"};
const fxe=(a)=>"(x"+(a<0?"":"+")+a+")";
const fxp=(a)=>"x"+(a<0?" - "+-a:" + "+a);
const fpq=(v)=>(v<0?"("+v+")":String(v));
const trinT=(s,p)=>tex(norm([[1,{x:2}],[s,{x:1}],[p,{}]]));
const FAC={
1:[
()=>{const g=R.int(2,6),a=R.int(2,5),b=R.int(1,7)*pk([1,-1]);if(gcd2(a,Math.abs(b))!==1)return FAC[1][0]();
const e=g+"*("+a+"*x"+(b<0?"":"+")+b+")";
return Qx("Factorise (mise en évidence) : "+M(g*a+"x "+sg(b)+" "+Math.abs(g*b))+".",e,"Le plus grand facteur commun est "+M(g)+" : "+M(g+"("+a+"x "+sg(b)+" "+Math.abs(b)+")")+".",
{...prod,ctx:"nombre",guide:[GS("Plus grand facteur commun de "+M(g*a)+" et "+M(Math.abs(g*b))+" ?",g,M(g)+"."),GX("Écris "+M(g+"(\\ldots)")+" :",e,M(g+"("+a+"x "+sg(b)+" "+Math.abs(b)+")")+". Vérifie en développant.","product")],
traps:[TX(g+"*("+a+"*x"+(b<0?"":"+")+g*b+")","Divise <b>chaque</b> terme par "+M(g)+" : "+M(Math.abs(g*b)+" \\div "+g+" = "+Math.abs(b))+"."),TX(g+"*("+g*a+"*x"+(b<0?"":"+")+b+")","Divise <b>chaque</b> terme par "+M(g)+" : "+M(g*a+"x \\div "+g+" = "+a+"x")+".")]});},
()=>{const a=R.int(2,6),b=nz(-9,9),g=gcd2(a,Math.abs(b)),e=g+"*x*("+a/ g+"*x"+(b<0?"":"+")+b/ g+")";
return Qx("Factorise au maximum : "+M(tex(norm([[a,{x:2}],[b,{x:1}]])))+".",e,"Facteur commun "+M((g>1?g:"")+"x")+" : "+M((g>1?g:"")+"x("+tex(lin(a/ g,b/ g))+")")+".",
{...prod,ctx:"lettre",guide:[GX("Quel est le facteur commun (nombre et lettre) ?",(g>1?g+"*":"")+"x",M((g>1?g:"")+"x")+"."),GX("Écris la factorisation :",e,M((g>1?g:"")+"x("+tex(lin(a/ g,b/ g))+")")+".","product")],
traps:[TX((g>1?g+"*":"")+"x*("+a/ g+"*x^2"+(b<0?"":"+")+b/ g+")","Mettre "+M("x")+" en évidence retire un "+M("x")+" de chaque terme : "+M("x^2")+" devient "+M("x")+"."),TX((g>1?g+"*":"")+"x*("+a/ g+"*x"+(b<0?"":"+")+b/ g+"*x)","Le "+M("x")+" mis en évidence ne reste plus dans le deuxième terme.")]});},

()=>{const a=R.int(2,6),e="(x-"+a+")*(x+"+a+")";
return Qx("Factorise : "+M("x^2 - "+a*a)+".",e,M("a^2 - b^2 = (a - b)(a + b)")+" : "+M("x^2 - "+a+"^2 = (x - "+a+")(x + "+a+")")+".",
{...prod,ctx:"diffcarres",guide:[GS(M(a*a)+" est le carré de quel nombre ?",a,M(a+"^2 = "+a*a)+"."),GX("Applique "+M("a^2 - b^2 = (a - b)(a + b)")+" :",e,M("(x - "+a+")(x + "+a+")")+".","product")],
traps:[TX("(x-"+a+")^2",M("(x - "+a+")^2 = x^2 - "+2*a+"x + "+a*a)+" : ce n'est pas la même chose."),TX("(x-"+a*a+")*(x+1)","Cherche le nombre dont le carré vaut "+M(a*a)+" : c'est "+M(a)+".")]});},

()=>{const a=R.int(1,5),s=pk([1,-1]),e="(x"+(s>0?"+":"-")+a+")^2";
return Qx("Factorise : "+M("x^2 "+sg(s)+" "+2*a+"x + "+a*a)+".",e,"C'est un carré parfait : "+M("x^2 "+sg(s)+" 2 \\cdot x \\cdot "+a+" + "+a+"^2 = (x "+sg(s)+" "+a+")^2")+".",
{...prod,ctx:"carre",guide:[GS(M(a*a)+" est le carré de :",a,M(a)+"."),GX("Vérifie le double produit ("+M(2*a+"x")+") et écris le carré :",e,M("(x "+sg(s)+" "+a+")^2")+".","product")],
traps:[TX("(x-"+a+")*(x+"+a+")","Ça, c'est "+M("x^2 - "+a*a)+". Ici il y a un double produit : c'est un carré."),TX("(x"+(s>0?"-":"+")+a+")^2","Le signe du double produit ("+M((s>0?"+":"-")+2*a+"x")+") est celui de la parenthèse.")]});},

()=>{const a=R.int(2,6),w=camarade(),v=R.rand()<0.5;
if(v){const e="(x-"+a+")*(x+"+a+")";
return Qx(w+" écrit : « "+M("x^2 - "+a*a+" = (x - "+a+")^2")+" ». Trouve l'erreur, puis factorise correctement "+M("x^2 - "+a*a)+".",e,
"Erreur : "+M("(x - "+a+")^2 = x^2 - "+2*a+"x + "+a*a)+" (il y a un terme en "+M("x")+" et le dernier terme est positif). "+M("x^2 - "+a*a)+" est une différence de deux carrés : "+M("(x - "+a+")(x + "+a+")")+".",
{...prod,ctx:"erreur-id",guide:[GS("Développe la réponse de "+w+", "+M("(x - "+a+")^2")+" : coefficient de "+M("x")+" ?",-2*a,M(-2*a+"x")+" : ce n'est donc pas "+M("x^2 - "+a*a)+"."),GX("La bonne factorisation de "+M("x^2 - "+a*a)+" :",e,M("(x - "+a+")(x + "+a+")")+".","product")],
traps:[TX("(x-"+a+")^2","C'est la réponse de "+w+" : développe-la, tu n'obtiens pas "+M("x^2 - "+a*a)+".")]});}
const e="(x+"+a+")^2";
return Qx(w+" écrit : « "+M("x^2 + "+2*a+"x + "+a*a+" = (x + "+a+")(x - "+a+")")+" ». Trouve l'erreur, puis factorise correctement.",e,
"Erreur : "+M("(x + "+a+")(x - "+a+") = x^2 - "+a*a)+", le terme en "+M("x")+" a disparu. Ici il y a un double produit "+M(2*a+"x = 2 \\cdot x \\cdot "+a)+" : c'est un carré parfait, "+M("(x + "+a+")^2")+".",
{...prod,ctx:"erreur-id",guide:[GS("Développe la réponse de "+w+" : que vaut le terme constant ?",-a*a,M("-"+a*a)+" : au lieu de "+M("+"+a*a)+"."),GX("La bonne factorisation :",e,M("(x + "+a+")^2")+".","product")],
traps:[TX("(x+"+a+")*(x-"+a+")","C'est la réponse de "+w+" : développe-la pour voir l'erreur.")]});},

()=>{const k=pk([2,3,5]),a=R.int(1,3),e=k+"*(x-"+a+")*(x+"+a+")";
return Qx("Factorise au maximum : "+M(k+"x^2 - "+k*a*a)+".",e,"D'abord le facteur commun "+M(k)+" : "+M(k+"(x^2 - "+a*a+")")+". Puis "+M("x^2 - "+a*a)+" est une différence de carrés : "+M(k+"(x - "+a+")(x + "+a+")")+".",
{...prod,minFactors:2,ctx:"maximal1",guide:[GX("Mets "+M(k)+" en évidence :",k+"*(x^2-"+a*a+")",M(k+"(x^2 - "+a*a+")")+".","product"),GX("Factorise encore la parenthèse :",e,M(k+"(x - "+a+")(x + "+a+")")+".","product")],
traps:[TX(k+"*(x^2-"+a*a+")","Ce n'est pas fini : "+M("x^2 - "+a*a)+" se factorise encore."),TX("(x-"+a+")*(x+"+a+")","Il manque le facteur "+M(k)+" mis en évidence au début.")]});},
],
2:[
()=>{const a=R.int(2,5),c=nz(-4,4),b=nz(-6,6),e="("+a+"*x"+(b<0?"":"+")+b+")*("+c+"*x-1)";
if(Math.abs(c)===1)return FAC[2][0]();
return Qx("Factorise : "+M(c+"x("+tex(lin(a,b))+") - ("+tex(lin(a,b))+")")+".",e,"Le facteur commun est la parenthèse "+M("("+tex(lin(a,b))+")")+" : "+M("("+tex(lin(a,b))+")("+c+"x - 1)")+".",
{...prod,ctx:"parenthese",guide:[GX("Quel est le facteur commun ?","("+a+"*x"+(b<0?"":"+")+b+")","La parenthèse "+M("("+tex(lin(a,b))+")")+"."),GX("Que reste-t-il de chaque terme ? Écris le produit :",e,M("("+tex(lin(a,b))+")("+c+"x - 1)")+" : il reste "+M(c+"x")+" et "+M("-1")+".","product")],
traps:[TX("("+a+"*x"+(b<0?"":"+")+b+")*"+c+"*x","Le deuxième terme est "+M("-1 \\cdot ("+tex(lin(a,b))+")")+" : il reste "+M("-1")+", pas rien.")]});},


()=>{const k=R.int(2,5),a=R.int(2,5),b=R.int(1,7);if(gcd2(a,b)!==1||a===b)return FAC[2][1]();
const e=k+"*x^2";
return Qx("On factorise "+M(k*a+"x^3 - "+k*b+"x^2")+" en mettant en évidence le plus grand facteur commun. Quel est ce facteur ?",e,"Le plus grand diviseur commun de "+M(k*a)+" et "+M(k*b)+" est "+M(k)+", et "+M("x^2")+" divise "+M("x^3")+" et "+M("x^2")+" (le plus petit exposant) : le facteur commun est "+M(k+"x^2")+", et "+M(k*a+"x^3 - "+k*b+"x^2 = "+k+"x^2("+a+"x - "+b+")")+".",
{ctx:"lettre2",guide:[GS("Plus grand diviseur commun de "+M(k*a)+" et "+M(k*b)+" ?",k,M(k)+"."),GX("Plus grande puissance de "+M("x")+" commune aux deux termes ?","x^2",M("x^2")+" (le plus petit exposant)."),GX("Le facteur commun :",e,M(k+"x^2")+" : "+M(k*a+"x^3 - "+k*b+"x^2 = "+k+"x^2("+a+"x - "+b+")")+".")],
traps:[TX(k+"*x",M("x^2")+" est aussi commun aux deux termes : "+M(k*a+"x^3 = "+k+"x^2 \\cdot "+a+"x")+"."),TX("x^2",M(k*a)+" et "+M(k*b)+" ont aussi "+M(k)+" en commun."),TX(k+"*x^3",M("x^3")+" ne divise pas "+M(k*b+"x^2")+" : on prend le plus petit exposant.")]});},
()=>{const b=R.int(2,6),a=R.int(1,9),e="("+b+"*x-"+a+")*("+b+"*x+"+a+")";
if(gcd2(a,b)!==1)return FAC[2][2]();
return Qx("Factorise : "+M(b*b+"x^2 - "+a*a)+".",e,M("("+b+"x)^2 - "+a+"^2 = ("+b+"x - "+a+")("+b+"x + "+a+")")+".",
{...prod,ctx:"diffcarres2",guide:[GX(M(b*b+"x^2")+" est le carré de :",b+"*x",M(b+"x")+"."),GX("Écris la factorisation :",e,M("("+b+"x - "+a+")("+b+"x + "+a+")")+".","product")],
traps:[TX("("+b*b+"*x-"+a+")*(x+"+a+")",M(b*b+"x^2 = ("+b+"x)^2")+" : les deux facteurs commencent par "+M(b+"x")+".")]});},

()=>{let a,b;do{a=R.int(2,9);b=R.int(1,4);}while(gcd2(a,b)!==1);const bx=(b>1?b:"")+"x",e="("+a+"-"+(b>1?b+"*":"")+"x)*("+a+"+"+(b>1?b+"*":"")+"x)";
return Qx("Écris sous forme d'un produit : "+M(a*a+" - "+(b>1?b*b:"")+"x^2")+".",e,M(a*a+" = "+a+"^2")+" et "+M((b>1?b*b:"")+"x^2 = ("+bx+")^2")+" : "+M("("+a+" - "+bx+")("+a+" + "+bx+")")+".",
{...prod,ctx:"diffcarres-inv",guide:[GS(M(a*a)+" est le carré de :",a,M(a)+"."),GX("Écris "+M("a^2 - b^2 = (a - b)(a + b)")+" avec "+M("a = "+a)+" et "+M("b = "+bx)+" :",e,M("("+a+" - "+bx+")("+a+" + "+bx+")")+".","product")],
traps:[TX("("+(b>1?b+"*":"")+"x-"+a+")*("+(b>1?b+"*":"")+"x+"+a+")","Développe : "+M("("+bx+" - "+a+")("+bx+" + "+a+") = "+(b>1?b*b:"")+"x^2 - "+a*a)+", l'opposé de l'expression. Le premier carré est "+M(a*a)+".")]});},

()=>{let b,a;do{b=R.int(2,3);a=R.int(1,5);}while(gcd2(a,b)!==1);const s=pk([1,-1]),e="("+b+"*x"+(s>0?"+":"-")+a+")^2";
return Qx("Factorise : "+M(b*b+"x^2 "+sg(s)+" "+2*a*b+"x + "+a*a)+".",e,M(b*b+"x^2 = ("+b+"x)^2")+", "+M(a*a+" = "+a+"^2")+" et le double produit "+M("2 \\cdot "+b+"x \\cdot "+a+" = "+2*a*b+"x")+" : "+M("("+b+"x "+sg(s)+" "+a+")^2")+".",
{...prod,ctx:"carre2",guide:[GX(M(b*b+"x^2")+" est le carré de :",b+"*x",M(b+"x")+"."),GS(M(a*a)+" est le carré de :",a,M(a)+"."),GX("Contrôle le double produit ("+M(2*a*b+"x")+") et écris le carré :",e,M("("+b+"x "+sg(s)+" "+a+")^2")+".","product")],
traps:[TX("("+b*b+"*x"+(s>0?"+":"-")+a+")^2",M("("+b*b+"x)^2 = "+b**4+"x^2")+" : le premier terme est "+M(b+"x")+"."),TX("("+b+"*x-"+a+")*("+b+"*x+"+a+")","Il y a un double produit : c'est un carré, pas une différence de carrés.")]});},

()=>{let a,b;do{a=nz(-7,7);b=nz(-7,7);}while(a===b||a+b===0||(a>0&&b>0));
const e=fxe(a)+"*"+fxe(b);

return Qx("Factorise : "+M(trinT(a+b,a*b))+".",e,"On cherche deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+". Ce sont "+M(a)+" et "+M(b)+". Donc "+M("("+tex(lin(1,a))+")("+tex(lin(1,b))+")")+".",
{...prod,ctx:"trinome",guide:[GS("Deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+" : donne le plus petit.",Math.min(a,b),M(a)+" et "+M(b)+" : "+M(a+" \\cdot "+par(b)+" = "+a*b)+", "+M(a+" + "+par(b)+" = "+(a+b))+"."),GX("Écris la factorisation :",e,M("("+tex(lin(1,a))+")("+tex(lin(1,b))+")")+".","product")],
traps:[TX(fxe(-a)+"*"+fxe(-b),"Vérifie les signes en développant : la somme doit être "+M(a+b)+".")]});},

()=>{const a=R.int(2,7),c=R.int(2,6),s=R.int(2,7);let p,q;do{p=R.int(1,6);q=R.int(1,6);}while(p===q||p*q===p+q);
const want=pk(["diff","carre","evid"]);
const items=shuffle([["diff",M("x^2 - "+a*a)],["carre",M("x^2 + "+2*c+"x + "+c*c)],["evid",M(s+"x^2 + "+s*(p+q)+"x")],["trin",M(trinT(p+q,p*q))]]);
const k=items.findIndex((it)=>it[0]===want)+1,what={diff:"une différence de deux carrés",carre:"un carré parfait",evid:"un facteur commun qui contient "+M("x")}[want];
const why={diff:M("x^2 - "+a*a+" = (x - "+a+")(x + "+a+")"),carre:M("x^2 + "+2*c+"x + "+c*c+" = (x + "+c+")^2"),evid:M(s+"x^2 + "+s*(p+q)+"x = "+s+"x(x + "+(p+q)+")"),trin:M(trinT(p+q,p*q)+" = (x + "+Math.min(p,q)+")(x + "+Math.max(p,q)+")")};
return Object.assign(Qn("Quelle méthode ? Laquelle de ces expressions se factorise avec "+what+" ?"+items.map((it,i)=>"<br>("+(i+1)+") "+it[1]).join("")+"<br>Écris son numéro.",k,
"C'est "+(want==="evid"?"la mise en évidence":"une identité remarquable")+" : ("+k+") "+why[want]+". Les autres : "+items.filter((it)=>it[0]!==want).map((it)=>"("+(items.indexOf(it)+1)+") "+why[it[0]]).join(" ; ")+".",
{ctx:"methode",guide:[GS("Repère d'abord la forme : deux termes au carré séparés par « − » (différence), trois termes dont deux carrés (carré parfait), ou un facteur commun. Numéro de l'expression qui se factorise avec "+what+" ?",k,"("+k+") : "+why[want]+".")],
traps:items.map((it,i)=>(it[0]===want?null:TRAP(i+1,"("+(i+1)+") se factorise autrement : "+why[it[0]]+"."))).filter(Boolean)}),{choix:4,shownOk:true});},

()=>{const g=R.int(2,6),a=R.int(2,5),w=camarade(),e=g+"*x*("+a+"*x+1)";
return Qx(w+" écrit : « "+M(g*a+"x^2 + "+g+"x = "+g+"x \\cdot "+a+"x")+" ». Trouve l'erreur, puis factorise correctement.",e,
"Erreur : en développant "+M(g+"x \\cdot "+a+"x")+", on obtient "+M(g*a+"x^2")+" seulement : le deuxième terme a disparu. "+M(g+"x \\div "+g+"x = 1")+" : il reste "+M("1")+" dans la parenthèse. "+M(g*a+"x^2 + "+g+"x = "+g+"x("+a+"x + 1)")+".",
{...prod,ctx:"erreur-mise",guide:[GS("Que reste-t-il de "+M(g+"x")+" quand on le divise par "+M(g+"x")+" ?",1,M("1")+" : il ne disparaît pas."),GX("La bonne factorisation :",e,M(g+"x("+a+"x + 1)")+".","product")],
traps:[TX(g+"*x*"+a+"*x","C'est la réponse de "+w+" : développe-la, le terme "+M(g+"x")+" manque."),TX(g+"*x*("+a+"*x)","Il reste "+M("1")+" de "+M(g+"x")+" : "+M(g+"x("+a+"x + 1)")+".")]});},

()=>{let a,b;do{a=R.int(1,5);b=R.int(1,5);}while(a===b||a*b===a+b);const e=fxe(a)+"*"+fxe(b),T=trinT(a+b,a*b);
return Qx("Factorise "+M(T)+" sous la forme "+M("(x + \\ldots)(x + \\ldots)")+".",e,
"On cherche deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+". Ce sont "+M(Math.min(a,b))+" et "+M(Math.max(a,b))+". Donc "+M(T+" = ("+fxp(Math.min(a,b))+")("+fxp(Math.max(a,b))+")")+". Contrôle en développant.",
{...prod,ctx:"trinome-pos",guide:[GS("Deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+" : le plus petit ?",Math.min(a,b),M(Math.min(a,b))+" et "+M(Math.max(a,b))+" : "+M(a+" \\cdot "+b+" = "+a*b)+", "+M(a+" + "+b+" = "+(a+b))+"."),GX("Écris la factorisation :",e,M("("+fxp(Math.min(a,b))+")("+fxp(Math.max(a,b))+")")+".","product")],
traps:[TX(fxe(-a)+"*"+fxe(-b),"Vérifie les signes en développant : la somme doit être "+M("+"+(a+b))+"."),TX(fxe(a*b)+"*"+fxe(1),"Le produit "+M(a*b+" \\cdot 1")+" est juste, mais la somme "+M(a*b+" + 1")+" ne donne pas "+M(a+b)+".")]});},
],
3:[
()=>{const k=R.int(2,5),a=R.int(2,7),e=k+"*(x-"+a+")*(x+"+a+")";
return Qx("Factorise au maximum : "+M(k+"x^2 - "+k*a*a)+".",e,"Mise en évidence de "+M(k)+" : "+M(k+"(x^2 - "+a*a+")")+", puis différence de carrés : "+M(k+"(x - "+a+")(x + "+a+")")+".",
{...prod,minFactors:2,ctx:"maximal",guide:[GX("Mets "+M(k)+" en évidence :",k+"*(x^2-"+a*a+")",M(k+"(x^2 - "+a*a+")")+".","product"),GX("Factorise encore la parenthèse :",e,M(k+"(x - "+a+")(x + "+a+")")+".","product")],
traps:[TX(k+"*(x-"+a+")^2",M("(x - "+a+")^2 = x^2 - "+2*a+"x + "+a*a)+" : ce n'est pas "+M("x^2 - "+a*a)+"."),TX("(x-"+a+")*(x+"+a+")","Il manque le facteur "+M(k)+" mis en évidence au début.")]});},
()=>{const a=R.int(2,7),k=pk([1,2,3]),e=(k>1?k+"*":"")+"x*(x-"+a+")*(x+"+a+")";
return Qx("Factorise au maximum : "+M((k>1?k:"")+"x^3 - "+k*a*a+"x")+".",e,"Facteur commun "+M((k>1?k:"")+"x")+" : "+M((k>1?k:"")+"x(x^2 - "+a*a+") = "+(k>1?k:"")+"x(x - "+a+")(x + "+a+")")+".",
{...prod,minFactors:2,ctx:"cube",guide:[GX("Mets le facteur commun en évidence :",(k>1?k+"*":"")+"x*(x^2-"+a*a+")",M((k>1?k:"")+"x(x^2 - "+a*a+")")+".","product"),GX("Factorise la parenthèse :",e,M((k>1?k:"")+"x(x - "+a+")(x + "+a+")")+".","product")],
traps:[TX((k>1?k+"*":"")+"x*(x-"+a+")^2",M("x^2 - "+a*a)+" est une différence de carrés : "+M("(x - "+a+")(x + "+a+")")+", pas un carré."),TX((k>1?k+"*":"")+"(x-"+a+")*(x+"+a+")","Il manque le facteur "+M("x")+" mis en évidence.")]});},

()=>{const k=R.int(2,4),a=R.int(1,6),s=pk([1,-1]),e=k+"*(x"+(s>0?"+":"-")+a+")^2";
return Qx("Factorise au maximum : "+M(k+"x^2 "+sg(s)+" "+2*k*a+"x + "+k*a*a)+".",e,"Facteur commun "+M(k)+" : "+M(k+"(x^2 "+sg(s)+" "+2*a+"x + "+a*a+")")+", puis carré parfait : "+M(k+"(x "+sg(s)+" "+a+")^2")+".",
{...prod,minFactors:2,ctx:"maximal-carre",guide:[GX("Mets "+M(k)+" en évidence :",k+"*(x^2"+(s>0?"+":"-")+2*a+"*x+"+a*a+")",M(k+"(x^2 "+sg(s)+" "+2*a+"x + "+a*a+")")+".","product"),GX("Reconnais un carré parfait dans la parenthèse :",e,M(k+"(x "+sg(s)+" "+a+")^2")+".","product")],
traps:[TX(k+"*(x^2"+(s>0?"+":"-")+2*a+"*x+"+a*a+")","Ce n'est pas fini : la parenthèse est un carré parfait."),TX("(x"+(s>0?"+":"-")+a+")^2","Il manque le facteur "+M(k)+" mis en évidence.")]});},

()=>{let a,b;do{a=nz(-6,6);b=R.int(2,7);}while(Math.abs(a)===b);const e=fxe(a-b)+"*"+fxe(a+b);
return Qx("Factorise au maximum : "+M("("+fxp(a)+")^2 - "+b*b)+". Réduis chaque facteur.",e,
"C'est "+M("A^2 - B^2 = (A - B)(A + B)")+" avec "+M("A = "+fxp(a))+" et "+M("B = "+b)+" : "+M("("+fxp(a)+" - "+b+")("+fxp(a)+" + "+b+") = ("+fxp(a-b)+")("+fxp(a+b)+")")+".",
{...prod,minFactors:2,ctx:"binome-identite",guide:[GS(M(b*b)+" est le carré de :",b,M(b)+"."),GX("Écris "+M("(A - B)(A + B)")+" avec "+M("A = "+fxp(a))+", puis réduis chaque parenthèse :",e,M("("+fxp(a-b)+")("+fxp(a+b)+")")+".","product")],
traps:[TX(fxe(a-b*b)+"*"+fxe(a+b*b),"Le nombre à mettre dans les parenthèses est "+M(b)+" (la racine de "+M(b*b)+"), pas "+M(b*b)+"."),TX(fxe(a-b)+"^2","C'est une différence de deux carrés, pas un carré : "+M("(A - B)(A + B)")+".")]});},

()=>{let a,b;do{a=nz(-6,6);b=nz(-6,6);}while(a===b||a+b===0);const k=pk([2,3,5]),e=k+"*"+fxe(a)+"*"+fxe(b),P=norm([[k,{x:2}],[k*(a+b),{x:1}],[k*a*b,{}]]);
return Qx("Factorise au maximum : "+M(tex(P))+".",e,"Facteur commun "+M(k)+" : "+M(k+"("+trinT(a+b,a*b)+")")+". Deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+" : "+M(a)+" et "+M(b)+". Donc "+M(k+"("+fxp(a)+")("+fxp(b)+")")+".",
{...prod,minFactors:2,ctx:"trinome-max",guide:[GX("Mets "+M(k)+" en évidence :",k+"*("+plain(norm([[1,{x:2}],[a+b,{x:1}],[a*b,{}]]))+")",M(k+"("+trinT(a+b,a*b)+")")+".","product"),GS("Deux nombres de produit "+M(a*b)+" et de somme "+M(a+b)+" : le plus petit ?",Math.min(a,b),M(a)+" et "+M(b)+"."),GX("Factorisation complète :",e,M(k+"("+fxp(a)+")("+fxp(b)+")")+".","product")],
traps:[TX(k+"*("+plain(norm([[1,{x:2}],[a+b,{x:1}],[a*b,{}]]))+")","Ce n'est pas fini : la parenthèse se factorise encore (somme et produit)."),TX(k+"*"+fxe(-a)+"*"+fxe(-b),"Vérifie les signes en développant : la somme doit être "+M(a+b)+".")]});},
],
};


const Pb=(q,parts,hints,sol,fig)=>({fig,q,parts:parts.map(([label,value])=>({label,spec:{kind:"value",value}})),hints,sol});
const PROBS={
litelab:[()=>{const k=R.int(2,6),x=R.int(3,8),P=4*k+2*k;const per=4*R.int(k+2,12)+2*k,xs=(per-2*k)/ 4;
return Pb("Un rectangle a une largeur "+M("x")+" cm et une longueur "+M("x + "+k)+" cm.",[["a) Périmètre pour x = "+x+" (cm)",4*x+2*k],["b) Aire pour x = "+x+" (cm²)",x*(x+k)],["c) Valeur de x pour un périmètre de "+per+" cm",xs]],
["Périmètre : 4x + "+2*k+" ; aire : x(x + "+k+").","c) Résous 4x + "+2*k+" = "+per+"."],"a) "+M("4 \\cdot "+x+" + "+2*k+" = "+(4*x+2*k))+" cm. b) "+M(x+" \\cdot "+(x+k)+" = "+x*(x+k))+" cm². c) Périmètre "+M("2x + 2(x + "+k+") = 4x + "+2*k)+", donc "+M("4x + "+2*k+" = "+per)+" ; on enlève "+M(2*k)+" des deux côtés : "+M("4x = "+(per-2*k))+" ; on divise par 4 : "+M("x = "+xs)+".");}],
valnum:[()=>{const v1=pk([40,50,60]),v2=2*v1;
return Pb("La distance de freinage d'une voiture (en m) est environ "+M("d = \\frac{v^2}{200}")+", avec "+M("v")+" en km/h.",[["a) d pour v = "+v1+" km/h (m)",v1*v1/ 200],["b) d pour v = "+v2+" km/h (m)",v2*v2/ 200],["c) Si la vitesse double, la distance est multipliée par…",4]],
["Remplace v par sa valeur, calcule le carré, divise par 200.","Compare les deux distances."],"a) "+M("\\frac{"+v1*v1+"}{200} = "+dec(v1*v1/ 200))+" m. b) "+M(dec(v2*v2/ 200))+" m. c) 4 : la distance dépend du carré de la vitesse.");}],
reduire:[()=>{const x=R.int(4,8),P=6*x-1,xs=R.int(5,9);
return Pb("Un triangle a des côtés de longueurs "+M("x")+", "+M("2x + 1")+" et "+M("3x - 2")+" (en cm).",[["a) Coefficient de x dans le périmètre réduit",6],["b) Périmètre pour x = "+x+" (cm)",P],["c) Valeur de x pour un périmètre de "+(6*xs-1)+" cm",xs]],
["Additionne les trois côtés et réduis : 6x − 1.","c) Résous 6x − 1 = "+(6*xs-1)+"."],"a) "+M("x + 2x + 1 + 3x - 2 = 6x - 1")+" : 6. b) "+M("6 \\cdot "+x+" - 1 = "+P)+" cm. c) "+M("6x = "+6*xs)+", "+M("x = "+xs)+".");}],
monomes:[()=>{const x=R.int(2,4);
return Pb("Un cube a des arêtes de longueur "+M("3x")+" cm.",[["a) Coefficient du volume écrit sous forme de monôme",27],["b) Volume pour x = "+x+" (cm³)",27*x**3],["c) Coefficient de l'aire totale (6 faces)",54]],
["Volume : (3x)³ = 27x³.","Une face : (3x)² = 9x² ; six faces : 54x²."],"a) "+M("(3x)^3 = 27x^3")+". b) "+M("27 \\cdot "+x+"^3 = "+27*x**3)+" cm³. c) "+M("6 \\cdot 9x^2 = 54x^2")+".");}],
parenth:[()=>{const a=R.int(4,7),b=R.int(2,9),c=R.int(2,9),x=R.int(3,8),k=a-2-1,cst=b-c;
if(cst===0)return PROBS.parenth[0]();
return Pb("On considère "+M("E = "+a+"x - (2x - "+b+") - (x + "+c+")")+".",[["a) Coefficient de x dans E réduite",k],["b) Terme constant de E réduite",cst],["c) Valeur de E pour x = "+x,k*x+cst]],
["Chaque « − » devant une parenthèse change les signes à l'intérieur.","E = "+k+"x "+(cst<0?"− "+-cst:"+ "+cst)+"."],"a) "+M(a+"x - 2x + "+b+" - x - "+c+" = "+tex(lin(k,cst)))+" : "+k+". b) "+cst+". c) "+M(k+" \\cdot "+x+(cst<0?" - "+-cst:" + "+cst)+" = "+(k*x+cst))+".");}],
distrib:[()=>{const a=R.int(2,6),b=R.int(1,5),x=R.int(2,6);
return Pb("Dans un rectangle de "+M("(x + "+a+")")+" sur "+M("(x + "+b+")")+", on retire un carré de côté "+M("x")+".",[["a) Coefficient de x dans l'aire restante",a+b],["b) Terme constant",a*b],["c) Aire restante pour x = "+x,(a+b)*x+a*b]],
["Aire du rectangle : (x + "+a+")(x + "+b+") ; retire x².","Il reste "+(a+b)+"x + "+a*b+"."],"a) "+M("x^2 + "+(a+b)+"x + "+a*b+" - x^2")+" : "+(a+b)+". b) "+a*b+". c) "+M((a+b)+" \\cdot "+x+" + "+a*b+" = "+((a+b)*x+a*b))+".");}],
idrem:[()=>{const n=R.int(10,40),m=R.int(20,60);
return Pb("On remarque que "+M("(n + 1)^2 - n^2 = 2n + 1")+".",[["a) Calcule (n + 1)² − n² pour n = "+n,2*n+1],["b) Calcule mentalement 101² − 100²",201],["c) Pour quel n a-t-on (n + 1)² − n² = "+(2*m+1)+" ?",m]],
["Développe (n + 1)² = n² + 2n + 1.","c) Résous 2n + 1 = "+(2*m+1)+"."],"a) "+M("2 \\cdot "+n+" + 1 = "+(2*n+1))+". b) "+M("2 \\cdot 100 + 1 = 201")+". c) "+M("n = "+m)+".");}],
factor:[()=>{const a=pk([53,54,56,61]),b=100-a,c=pk([98,97,102,103]),d=200-c;
return Pb("Calcul mental avec les identités (sans calculatrice).",[["a) "+a+"² − "+b+"²",a*a-b*b],["b) "+c+" · "+d,c*d],["c) 29²",841]],
["a² − b² = (a − b)(a + b).",c+" · "+d+" = (100 "+(c>100?"+ ":"− ")+Math.abs(c-100)+")(100 "+(c>100?"− ":"+ ")+Math.abs(c-100)+")."],"a) "+M("("+a+" - "+b+")("+a+" + "+b+") = "+(a-b)+" \\cdot 100 = "+(a*a-b*b))+". b) "+M("100^2 - "+(c-100)**2+" = "+c*d)+". c) "+M("(30 - 1)^2 = 900 - 60 + 1 = 841")+".");}],
};


const camarade=()=>pk(["Sam","Lina","Noé","Inès","Yanis","Léa"]);
MON[2].push(()=>{let m,n;do{m=R.int(2,5);n=R.int(2,5);}while(m*n===m+n);const a=R.int(2,6),b=R.int(2,6),w=camarade();
const L=X1(a*b,{x:m+n});
return Qx(w+" écrit : « "+M(a+"x^{"+m+"} \\cdot "+b+"x^{"+n+"} = "+a*b+"x^{"+m*n+"}")+" ». Trouve l'erreur, puis donne le bon produit.",L,
"Erreur : "+M("x^{"+m+"} \\cdot x^{"+n+"}")+" compte "+m+" + "+n+" facteurs "+M("x")+" : on <b>additionne</b> les exposants. "+M(a+" \\cdot "+b+" = "+a*b)+", donc "+M(tex(L))+".",
{...red,ctx:"erreur",guide:[GS("Coefficient : "+M(a+" \\cdot "+b)+" = ?",a*b,M(a*b)+"."),GS("Exposant de "+M("x")+" : "+M(m+" + "+n)+" = ?",m+n,M(m+n)+"."),GX("Le bon produit :",L,M(tex(L))+".","reduced")],
traps:[TX(X1(a*b,{x:m*n}),"C'est le résultat de "+w+" : on multiplie les exposants seulement pour une puissance de puissance.")]});});
DIS[2].push(()=>{const k=R.int(2,7),a=R.int(2,6),b=R.int(2,9),L=lin(-k*a,k*b),F=lin(-k*a,-k*b),w=camarade();
return Qx(w+" écrit : « "+M("-"+k+"("+a+"x - "+b+") = "+tex(F))+" ». Trouve l'erreur, puis développe correctement.",L,
"Erreur : le facteur "+M("-"+k)+" multiplie aussi "+M("-"+b)+", et moins par moins donne plus : "+M("(-"+k+") \\cdot (-"+b+") = +"+k*b)+". Donc "+M(tex(L))+".",
{...red,ctx:"erreur",guide:[GX("Premier terme : "+M("(-"+k+") \\cdot "+a+"x")+" = ?",X1(-k*a),M(-k*a+"x")+".","reduced"),GS("Deuxième terme : "+M("(-"+k+") \\cdot (-"+b+")")+" = ?",k*b,M("+"+k*b)+"."),GX("Le bon développement :",L,M(tex(L))+".","reduced")],
traps:[TX(F,"C'est le résultat de "+w+" : attention au signe du deuxième produit.")]});});
IDR[2].push(()=>{const b=pk([1,1,2,3]),a=R.int(2,9),s=pk([1,-1]),w=camarade(),bx=(b===1?"":b)+"x";
const L=norm([[b*b,{x:2}],[2*s*a*b,{x:1}],[a*a,{}]]),F=norm([[b*b,{x:2}],[a*a,{}]]);
return Qx(w+" écrit : « "+M("("+bx+(s>0?" + ":" - ")+a+")^2 = "+tex(F))+" ». Trouve l'erreur, puis développe correctement.",L,
"Erreur : un carré, c'est un produit : "+M("("+bx+(s>0?" + ":" - ")+a+")("+bx+(s>0?" + ":" - ")+a+")")+". Il manque le double produit "+M((s>0?"":"-")+"2 \\cdot "+bx+" \\cdot "+a+" = "+2*s*a*b+"x")+". Donc "+M(tex(L))+".",
{...red,ctx:"erreur",guide:[GS("Double produit : "+M("2 \\cdot "+bx+" \\cdot "+(s>0?a:"(-"+a+")"))+" ; coefficient de "+M("x")+" ?",2*s*a*b,M(2*s*a*b+"x")+"."),GX("Le bon développement :",L,M(tex(L))+".","reduced")],
traps:[TX(F,"C'est le résultat de "+w+" : "+M("(a + b)^2 \\neq a^2 + b^2")+", il manque le double produit.")]});});



const trin=()=>{let a,b;do{a=nz(-7,7);b=nz(-7,7);}while(a===b||a+b===0||Math.abs(a)===Math.abs(b)||Math.abs(a)<2||Math.abs(b)<2);return[a,b];};
const xp=(a)=>"x"+(a<0?" - "+-a:" + "+a);
const pq=(v)=>(v<0?"("+v+")":String(v));
const xe=(a)=>"(x"+(a<0?"":"+")+a+")";
FAC[3].push(()=>{for(let essai=0;;essai++){const[a,b]=trin(),T=tex(norm([[1,{x:2}],[a+b,{x:1}],[a*b,{}]]));
const q=Qn("Complète la factorisation : "+M(T+" = ("+xp(a)+")(x + \\ldots)")+". Quel nombre manque ? (il peut être négatif)",b,
"Les deux nombres ont pour produit "+M(a*b)+" et pour somme "+M(a+b)+" : "+M(a+" \\cdot "+pq(b)+" = "+a*b)+" et "+M(a+" + "+pq(b)+" = "+(a+b))+". Donc "+M(T+" = ("+xp(a)+")("+xp(b)+")")+".",
{ctx:"trinome-complete",guide:[GS("Les deux nombres de la factorisation ont pour produit le terme constant. Que vaut ce produit ?",a*b,M(a*b)+"."),GS(M(a+" \\cdot \\ldots = "+a*b)+" : le nombre manquant ?",b,M(a*b+" \\div "+pq(a)+" = "+b)+" ; contrôle : "+M(a+" + "+pq(b)+" = "+(a+b))+", le coefficient de "+M("x")+".")],

traps:[TRAP(-b,"Vérifie le signe : développe "+M("("+xp(a)+")("+xp(-b)+")")+" et compare au terme constant."),TRAP(a*b,"C'est le terme constant, le produit des deux nombres : le nombre manquant multiplié par "+M(a)+" doit le donner."),TRAP(a+b+a,"C'est la somme qui doit valoir le coefficient de "+M("x")+" : contrôle en développant.")].filter((t,i,T)=>T.findIndex((u)=>u.v===t.v)===i)});
if(essai>=20||(!trivialQ(q,0)&&!answerShown(q)))return q;}});
FAC[3].push(()=>{const[a,b]=trin(),w=camarade(),T=tex(norm([[1,{x:2}],[a+b,{x:1}],[a*b,{}]])),e=xe(a)+"*"+xe(b),f=xe(-a)+"*"+xe(-b);
return Qx(w+" écrit : « "+M(T+" = ("+xp(-a)+")("+xp(-b)+")")+" ». Trouve l'erreur, puis factorise correctement.",e,
"Erreur de signes : en développant "+M("("+xp(-a)+")("+xp(-b)+")")+", le coefficient de "+M("x")+" vaut "+M(-(a+b))+" au lieu de "+M(a+b)+". Les deux nombres sont "+M(a)+" et "+M(b)+" (produit "+M(a*b)+", somme "+M(a+b)+") : "+M("("+xp(a)+")("+xp(b)+")")+".",
{...prod,ctx:"erreur",guide:[GS("Somme des deux nombres choisis par "+w+" ("+M(-a)+" et "+M(-b)+") ?",-(a+b),M(-(a+b))+" : il fallait "+M(a+b)+"."),GX("La bonne factorisation :",e,M("("+xp(a)+")("+xp(b)+")")+".","product")],
traps:[TX(f,"C'est la réponse de "+w+" : développe pour vérifier, le coefficient de "+M("x")+" doit être "+M(a+b)+".")]});});



{
const CXQ=(cx,q)=>Object.assign(q,{ctx:cx}),W0=(id,cx)=>{const f=PROBS[id][0];PROBS[id][0]=()=>CXQ(cx,f());};
W0("litelab","rectangle");W0("parenth","expression");
PROBS.litelab.push(
()=>{const k=R.int(2,7),x=R.int(3,9);let xs;do{xs=R.int(4,15);}while(xs===x);
return CXQ("triangle",Pb("Un triangle isocèle a une base de "+M("x")+" cm, et ses deux autres côtés mesurent chacun "+M("x + "+k)+" cm.",
[["a) Périmètre pour x = "+x+" (cm)",3*x+2*k],["b) Valeur de x pour un périmètre de "+(3*xs+2*k)+" cm",xs],["c) Longueur d'un des côtés égaux quand le périmètre vaut "+(3*xs+2*k)+" cm (cm)",xs+k]],
["Périmètre : x + 2(x + "+k+") = 3x + "+2*k+".","b) Résous 3x + "+2*k+" = "+(3*xs+2*k)+"."],
"a) "+M("3 \\cdot "+x+" + "+2*k+" = "+(3*x+2*k))+" cm. b) "+M("3x + "+2*k+" = "+(3*xs+2*k))+" ; "+M("3x = "+3*xs)+" ; "+M("x = "+xs)+". c) "+M(xs+" + "+k+" = "+(xs+k))+" cm."));},
()=>{const k=R.int(2,5),x=R.int(8,14),nm=pk([["Tom","sa sœur"],["Lina","son frère"],["Noé","sa sœur"]]);let xs;do{xs=R.int(8,15);}while(xs===x);
return CXQ("ages",Pb(nm[0]+" a "+M("x")+" ans. "+nm[1].charAt(0).toUpperCase()+nm[1].slice(1)+" a "+k+" ans de plus que "+(nm[0]==="Lina"?"elle":"lui")+", et leur mère a le triple de l'âge de "+nm[0]+".",
[["a) Somme des trois âges pour x = "+x+" (ans)",5*x+k],["b) Valeur de x si la somme des trois âges vaut "+(5*xs+k)+" ans",xs],["c) Âge de la mère quand la somme des trois âges vaut "+(5*xs+k)+" ans (ans)",3*xs]],
["Somme : x + (x + "+k+") + 3x = 5x + "+k+".","b) Résous 5x + "+k+" = "+(5*xs+k)+"."],
"a) "+M("5 \\cdot "+x+" + "+k+" = "+(5*x+k))+" ans. b) "+M("5x = "+5*xs)+", "+M("x = "+xs)+". c) "+M("3 \\cdot "+xs+" = "+3*xs)+" ans."));});
PROBS.parenth.push(
()=>{let a,b,c,x;do{a=R.int(4,7);b=R.int(2,9);c=R.int(2,9);x=R.int(3,8);}while(b===c);
const k=a-3,cst=b-c;
return CXQ("programme",Pb("Programme : « Choisis un nombre "+M("x")+", multiplie-le par "+a+", soustrais "+M("(2x - "+b+")")+", puis soustrais encore "+M("(x + "+c+")")+". » On obtient "+M("E = "+a+"x - (2x - "+b+") - (x + "+c+")")+".",
[["a) Coefficient de x dans E réduite",k],["b) Terme constant de E réduite",cst],["c) Résultat du programme pour x = "+x,k*x+cst]],
["Un signe − devant une parenthèse change le signe de chaque terme à l'intérieur.","E = "+a+"x − 2x + "+b+" − x − "+c+"."],
M("E = "+a+"x - 2x + "+b+" - x - "+c+" = "+(k===1?"":k)+"x "+(cst<0?"- "+-cst:"+ "+cst))+". a) "+k+". b) "+cst+". c) "+M((k===1?"":k+" \\cdot ")+x+(cst<0?" - "+-cst:" + "+cst)+" = "+(k*x+cst))+"."));},
()=>{let a,b,c,x;do{a=R.int(3,7);b=R.int(3,9);c=R.int(1,3);x=R.int(4,10);}while(x-c<1);
const k=a-2,cst=a*b+2*c;
return CXQ("decoupe",Pb("Dans une plaque rectangulaire de "+a+" cm sur "+M("(x + "+b+")")+" cm, on découpe une fente rectangulaire de 2 cm sur "+M("(x - "+c+")")+" cm. L'aire qui reste vaut "+M("E = "+a+"(x + "+b+") - 2(x - "+c+")")+" cm².",
[["a) Coefficient de x dans E réduite",k],["b) Terme constant de E réduite",cst],["c) Aire qui reste pour x = "+x+" (cm²)",k*x+cst]],
["Distribue chaque facteur, en faisant attention au signe − devant 2(x − "+c+").","−2 · (−"+c+") = +"+2*c+"."],
M("E = "+a+"x + "+a*b+" - 2x + "+2*c+" = "+(k===1?"":k)+"x + "+cst)+". a) "+k+". b) "+cst+". c) "+M((k===1?"":k+" \\cdot ")+x+" + "+cst+" = "+(k*x+cst))+" cm²."));});
}




DIS[1].push(()=>{let a,b;do{a=R.int(1,6);b=R.int(2,7);}while(a===b);const L=mulP(lin(1,a),lin(1,b));
return Qx("Développe et réduis : "+M("(x + "+a+")(x + "+b+")")+".",L,"Chaque terme de la première parenthèse multiplie chaque terme de la deuxième : "+M("x^2 + "+b+"x + "+a+"x + "+a*b+" = "+tex(L))+".",
{...red,ctx:"double1",fig:FIG.rectFig(10,6,"x + "+b,"x + "+a),guide:[GX("Développe sans réduire (4 produits) :",L,M("x \\cdot x + x \\cdot "+b+" + "+a+" \\cdot x + "+a+" \\cdot "+b+" = x^2 + "+b+"x + "+a+"x + "+a*b)+"."),GX("Réduis les termes en "+M("x")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(norm([[1,{x:2}],[a*b,{}]]),"Il manque les produits « croisés » : "+M("x \\cdot "+b)+" et "+M(a+" \\cdot x")+"."),TX(norm([[1,{x:2}],[a+b,{x:1}],[a+b,{}]]),"Le terme constant est un produit, pas une somme : "+M(a+" \\cdot "+b)+".")]});});









if(typeof VARX!=="undefined"){
const C11=(q)=>Object.assign(q,{co:[11]}),G=(d)=>()=>GEN.demoalg(d);
const D2=[
()=>{const k=R.int(2,5);const e="2*n+"+k;
return C11(Qx("Démontre que la différence des carrés de "+M("n + "+k)+" et de "+M("n")+" est toujours un multiple de "+M(k)+" ("+M("n")+" entier). Complète : "+M("(n + "+k+")^2 - n^2 = "+k+"\\,(\\ldots)")+".",e,
M("(n + "+k+")^2 - n^2 = n^2 + "+2*k+"n + "+k*k+" - n^2 = "+2*k+"n + "+k*k+" = "+k+"(2n + "+k+")")+". Comme "+M("2n + "+k)+" est un entier, c'est un multiple de "+M(k)+".",
{ctx:"carres-ecart",guide:[GX("Développe et réduis "+M("(n + "+k+")^2 - n^2")+" :",2*k+"*n+"+k*k,M(2*k+"n + "+k*k)+"."),GX("Mets "+M(k)+" en évidence : contenu de la parenthèse ?",e,M(k+"(2n + "+k+")")+".")],
traps:[TX(2*k+"*n+"+k*k,"Il reste à mettre "+M(k)+" en évidence."),TX("2*n+"+k*k,"Divise aussi "+M(k*k)+" par "+M(k)+" : "+M(k*k+" \\div "+k+" = "+k)+"."),TX("n+"+k,"Divise chaque terme par "+M(k)+" : "+M(2*k+"n \\div "+k+" = 2n")+".")]}));},

()=>{const w=pk(["impairs","trois"]);
if(w==="impairs")return C11(Qx("Démontre que la somme de deux nombres impairs consécutifs est un multiple de 4. Avec "+M("2n + 1")+" et "+M("2n + 3")+" ("+M("n")+" entier), complète : "+M("(2n + 1) + (2n + 3) = 4\\,(\\ldots)")+".","n+1",
M("(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)")+", et "+M("n + 1")+" est un entier : la somme est un multiple de 4.",
{ctx:"impairs-somme",guide:[GX("Réduis la somme :","4*n+4",M("4n + 4")+"."),GX("Mets 4 en évidence : contenu de la parenthèse ?","n+1",M("4(n + 1)")+".")],
traps:[TX("4*n+4","Il reste à mettre 4 en évidence."),TX("n+4","Divise aussi le 4 par 4 : "+M("4 \\div 4 = 1")+"."),TX("n+2","Le terme constant de la somme est "+M("1 + 3 = 4")+".")]}));
return C11(Qx("Démontre que la somme de trois nombres impairs consécutifs est un multiple de 3. Avec "+M("2n + 1")+", "+M("2n + 3")+" et "+M("2n + 5")+", complète : "+M("(2n + 1) + (2n + 3) + (2n + 5) = 3\\,(\\ldots)")+".","2*n+3",
M("6n + 9 = 3(2n + 3)")+", et "+M("2n + 3")+" est un entier (c'est d'ailleurs le nombre du milieu).",
{ctx:"impairs-trois",guide:[GX("Réduis la somme :","6*n+9",M("6n + 9")+"."),GX("Mets 3 en évidence : contenu de la parenthèse ?","2*n+3",M("3(2n + 3)")+".")],
traps:[TX("6*n+9","Il reste à mettre 3 en évidence."),TX("2*n+9","Divise aussi le 9 par 3."),TX("n+3","Divise chaque terme par 3 : "+M("6n \\div 3 = 2n")+".")]}));},
];
const D3=[
()=>{const k=R.int(1,4),e="n+"+k;
return C11(Qx("Démontre que "+M("n(n + "+2*k+") + "+k*k)+" est toujours le carré d'un entier ("+M("n")+" entier). Complète : "+M("n(n + "+2*k+") + "+k*k+" = (\\ldots)^2")+".",e,
M("n(n + "+2*k+") + "+k*k+" = n^2 + "+2*k+"n + "+k*k+" = (n + "+k+")^2")+" : un carré parfait (identité remarquable). Exemple : "+M("n = 3")+" donne "+M((3*(3+2*k)+k*k)+" = "+(3+k)+"^2")+".",
{ctx:"carre-produit",guide:[GX("Développe et réduis "+M("n(n + "+2*k+") + "+k*k)+" :","n^2+"+2*k+"*n+"+k*k,M("n^2 + "+2*k+"n + "+k*k)+"."),GX("Reconnais un carré parfait : ce qui est au carré ?",e,M("(n + "+k+")^2")+".")],

traps:[TX("n+"+2*k,"Développe "+M("(n + "+2*k+")^2")+" : retrouves-tu "+M(2*k+"n")+" ? Le terme du milieu d'un carré est le DOUBLE produit."),TX("n+"+k*k,"Développe "+M("(n + "+k*k+")^2")+" : le terme constant serait "+M(k**4)+", pas "+M(k*k)+".")]}));},
];
VARX.demoalg=VARX.demoalg||{};
VARX.demoalg[2]=(VARX.demoalg[2]||[]).concat(D2,[G(2),G(2)]);
VARX.demoalg[3]=(VARX.demoalg[3]||[]).concat(D3,[G(3),G(3)]);
}


globalThis.CO_X=globalThis.CO_X||{hors:{},txt:{}};
Object.assign((CO_X.hors[11]=CO_X.hors[11]||{}),{demoalg:[(q)=>/^(divbank|critere-[79]|absurde)/.test(String(q.ctx||""))]});
Object.assign((CO_X.txt[11]=CO_X.txt[11]||{}),{demoalg:{
label:"Prouver",
hint:"Écris les nombres avec une lettre (n, n + 1 ; pair 2n, impair 2n + 1), développe et réduis, puis mets en évidence le facteur voulu : la parenthèse doit être un entier.",
lesson:{regle:"Pour démontrer qu'une propriété est vraie pour tous les entiers, on écrit les nombres avec une lettre (\\(n\\), \\(n + 1\\) ; un pair \\(2n\\), un impair \\(2n + 1\\)), on calcule (développer, réduire), puis on fait apparaître la conclusion : « \\(= 3 \\cdot (\\text{entier})\\) » pour un multiple de 3, « \\(= 2 \\cdot (\\text{entier}) + 1\\) » pour un impair, « \\(= (\\ldots)^2\\) » pour un carré. Un contre-exemple suffit pour montrer qu'une affirmation est fausse.",
exemple:["\\(n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)\\) : la somme de trois entiers consécutifs est un multiple de 3.","\\((n + 1)^2 - n^2 = 2n + 1\\) : la différence des carrés de deux entiers consécutifs est impaire."],
piege:"Des exemples, même nombreux, ne démontrent rien : il faut le calcul avec la lettre. Et il faut dire pourquoi la parenthèse est un entier."}}});


(globalThis.JJ_SUB=globalThis.JJ_SUB||{})["CO.11C05"]=[
{label:"Calcul littéral 1",sub:"écrire, substituer, réduire, développer",ids:["litelab","valnum","reduire","parenth","distrib"]},
{label:"Calcul littéral 2",sub:"identités, factoriser, prouver",ids:["idrem","factor","demoalg"]},
];


const ALL={litelab:LIT,valnum:VAL,reduire:RED,monomes:MON,parenth:PAR,distrib:DIS,idrem:IDR,factor:FAC};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pk(lv[Math.min(Math.max(d,1),3)])();
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}
Object.assign(HINTS_EXTRA,{
litelab:"Le début de la phrase donne l'opération faite en dernier : « le double de la somme… » → 2(… + …) ; « la somme du double… » → 2… + ….",
valnum:"Remplace la lettre par sa valeur entre parenthèses, puis respecte les priorités : puissances, puis · et ÷, puis + et −.",
reduire:"On additionne seulement les termes semblables : même lettre, même exposant.",
monomes:"Multiplie les coefficients ; pour chaque lettre, additionne les exposants (x = x¹).",
parenth:"Un « − » devant une parenthèse change le signe de chaque terme à l'intérieur.",
distrib:"Chaque terme de la première parenthèse multiplie chaque terme de la deuxième, puis on réduit.",
idrem:"(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b².",
factor:"Cherche d'abord un facteur commun, puis une identité remarquable ; vérifie en développant.",
});



{const X=(globalThis.HINT_VAR_X=globalThis.HINT_VAR_X||{}),add=(id,L)=>{X[id]=(X[id]||[]).concat(L);};
add("litelab",[
[/^carre$/,"Le début de la phrase donne l'opération faite en dernier : « le carré de la somme » → on additionne, puis on élève au carré ; « la somme des carrés » → on élève chaque nombre au carré, puis on additionne."],
[/^aire$/,"Aire d'un rectangle = longueur · largeur ; la longueur est toute la somme : mets-la entre parenthèses."],
[/^perim$/,"Périmètre = somme des quatre côtés (deux longueurs et deux largeurs) ; écris-la, puis réduis."],
[/^entiers$/,"Deux entiers consécutifs : n et n + 1 ; deux nombres pairs consécutifs : 2n et 2n + 2. Vérifie ton expression avec n = 5."],
[/^magie$/,"Écris chaque étape avec n, dans l'ordre ; quand on multiplie un résultat, il va entre parenthèses. Puis développe et réduis."],
[/^decoupe$/,"Aire restante = aire de la grande figure − aire du carré découpé."],
[/^age$/,"Écris l'âge de chacun avec x, puis additionne les deux âges et réduis."],
[/^prix$/,"Pour chaque article : quantité · prix d'un article ; additionne, puis retire le bon."],
[/^taxi$/,"Écris d'abord le prix d'une course (prise en charge + prix par km · k), puis prends deux fois cette course entière."]]);
add("litinterp",[
[/^sens-prix$/,"Lis l'expression comme un ticket de caisse : un nombre devant une lettre est une quantité (kilos, objets) ; « 50 − … », c'est ce qui reste d'un billet de 50."],
[/^sens-age$/,"Chaque lettre est un âge aujourd'hui : « + 3 », c'est dans 3 ans ; « − 5 », il y a 5 ans ; « 2 · », le double ; une somme de deux lettres additionne deux âges."],
[/^sens-cercle3?$/,"r est le rayon : 2r est le diamètre, 2πr la longueur du cercle, πr² l'aire du disque ; une fraction de ces nombres en donne une partie."],
[/^sens-cube3?$/,"a est l'arête : a² est l'aire d'une face, a³ le volume ; compte combien de faces ou d'arêtes l'expression additionne."],
[/^sens-cyl3$/,"πr² est l'aire d'un disque de base ; multiplié par h, c'est le volume ; 2πr est le tour de la base, et 2πrh l'aire latérale."],
[/^sens-entiers$/,"n est un entier quelconque : 2n est pair, 2n + 1 impair, n + 1 le suivant. Essaie avec n = 5 et lis le nombre obtenu."],
[/^quelle-expr-/,"Essaie chaque proposition avec un nombre simple et compare avec ce que dit l'énoncé ; attention aux parenthèses."],
[/^coef-/,"Dans P = a · (nombre d'unités) + b, chaque unité de plus ajoute a ; la part fixe b ne change pas. Calcule l'écart d'unités, puis multiplie par a."],
[/^programme$/,"Suis le programme étape par étape avec n ; quand on multiplie le résultat d'une étape, il va entre parenthèses."],
[/^programme-inverse$/,"Lis l'expression de l'intérieur vers l'extérieur : on calcule d'abord la parenthèse, puis ce qui la multiplie, puis le reste."],
[/^compte-justes-/,"Choisis des valeurs simples pour les lettres, calcule le résultat attendu, puis teste chaque expression avec les mêmes valeurs."]]);
add("distrib",[
[/^v27-dist-moins$/,"Un « − » devant la parenthèse multiplie chaque terme par −1 : tous les signes à l'intérieur changent."],
[/^(simple|negatif|lettre|sortie)$/,"Le facteur devant la parenthèse multiplie CHAQUE terme de la parenthèse, avec son signe."],
[/^v27-dist-aire$/,"Aire d'un rectangle = largeur · longueur : la largeur multiplie chaque terme de la longueur."],
[/^trinome$/,"Le monôme devant multiplie chacun des trois termes de la parenthèse ; pour les lettres, additionne les exposants (x · x² = x³)."],
[/^erreur$/,"Refais chaque produit avec son signe : le facteur devant la parenthèse multiplie aussi le deuxième terme, et (−) · (−) donne (+)."],
[/^degre3$/,"Chaque terme de la première parenthèse multiplie chacun des trois termes de la seconde (6 produits), puis regroupe les termes semblables."],
[/^(difference|deuxdev)$/,"Développe chaque produit séparément ; le « − » devant le second produit change le signe de TOUS ses termes : garde-le entre parenthèses."]]);}
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
litelab:["Traduire une phrase en expression","Écrire une expression (nombres, figure)","Modéliser et simplifier une situation"],
valnum:["Calculer une expression pour une valeur","Substituer plusieurs valeurs","Substituer des fractions ou des puissances"],
reduire:["Réduire une expression du 1er degré","Réduire et ordonner un polynôme","Réduire avec fractions ou plusieurs lettres"],
monomes:["Multiplier des monômes","Multiplier des monômes à plusieurs lettres","Trouver un monôme manquant"],
parenth:["Supprimer une parenthèse précédée de −","Supprimer plusieurs parenthèses","Parenthèses et crochets"],
distrib:["Développer (simple et double distributivité)","Développer avec coefficients et signes","Développer et réduire une expression"],
idrem:["Développer (a ± b)² et (a + b)(a − b)","Identités avec coefficients","Utiliser les identités (calcul, différence)"],
factor:["Factoriser : cas directs (facteur commun, identités)","Factoriser avec coefficients, trinôme ; choisir la méthode","Factoriser au maximum, en plusieurs étapes"],
});




if(typeof TECH!=="undefined")Object.assign(TECH,{
factor:[
["Mettre en évidence un facteur commun (nombre, lettre, parenthèse)",["nombre","lettre","lettre2","parenthese","commun-par"]],
["Factoriser une différence de deux carrés",["diffcarres","diffcarres2","diffcarres-inv"]],
["Reconnaître et factoriser un carré parfait",["carre","carre2"]],
["Factoriser un trinôme x² + sx + p (somme et produit)",["trinome-pos","trinome","trinome-complete"]],
["Factoriser au maximum (plusieurs étapes)",["maximal1","maximal","cube","maximal-carre","binome-identite","trinome-max"]],
["Choisir la méthode, trouver l'erreur",["methode","erreur-id","erreur-mise","erreur"]],
],
distrib:[
["Développer avec la simple distributivité",["simple","negatif","lettre","trinome","erreur","v27-dist-moins","v27-dist-aire"]],
["Développer avec la double distributivité",["double1","double","double2"]],
["Développer et réduire une somme de produits",["deuxsimples","difference","troisdev","deuxdev","deuxlettres","degre3","dec-deux"]],
],
});




if(typeof VARX!=="undefined"){
const pool11=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co||f.co.includes(11)),
((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.only&&!f.lv11&&(!f.co||f.co.includes(11))));
const old=(id,lv,ctxs)=>()=>{const fs=pool11(id,lv);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return q;}return null;};
const add11=(id,lv,fns)=>{const f=()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q){q.co=[11];return q;}}return GEN[id](lv);};
f.co=[11];f.only=true;f.lv11=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).filter((g)=>!(g.only&&g.co&&g.co.includes(11))).concat([f]);};
const sx=(c)=>(c<0?" - "+-c:" + "+c);

const parTrou=()=>{const a=R.int(5,9),b=R.int(2,a-2),c=nz(-9,9),L=lin(a-b,-c),B=lin(b,c);
return Qx("Quelle expression faut-il écrire dans la parenthèse pour que l'égalité soit vraie pour tout "+M("x")+" ? "+M(a+"x - (\\ldots) = "+tex(B)),L,
"La parenthèse vaut "+M(a+"x - ("+tex(B)+")")+" : "+M(a+"x - "+b+"x"+sx(-c)+" = "+tex(L))+". Contrôle : "+M(a+"x - ("+tex(L)+") = "+a+"x - "+(a-b)+"x"+sx(c)+" = "+tex(B))+".",
{...red,ctx:"trou",guide:[GX("La parenthèse vaut "+M(a+"x - ("+tex(B)+")")+". Enlève cette parenthèse (sans réduire) :",a+"*x-"+b+"*x"+(c<0?"+"+-c:"-"+c),M(a+"x - "+b+"x"+sx(-c))+"."),
GX("Réduis : la parenthèse cherchée est…",L,M(tex(L))+".","reduced"),GX("Contrôle : "+M(a+"x - ("+tex(L)+")")+" = ?",B,M(tex(B))+" : c'est bien le membre de droite.","reduced")],
traps:[TX(lin(a-b,c),"Le « − » devant la parenthèse change son signe : le nombre seul de la parenthèse est l'opposé de "+M(c)+"."),TX(lin(b-a,c),"C'est l'opposé de la bonne parenthèse : contrôle en l'écrivant dans l'égalité.")]});};
const parPerim=()=>{const a=R.int(2,4),b=R.int(2,9),c=R.int(2,5),d=R.int(1,6),e=R.int(2,4),f=nz(-5,8),p=a+c+e,k=b-d+f;
if(k===0)return null;const L=lin(e,f),P=lin(p,k);
return Qx("Le périmètre d'un triangle mesure "+M(tex(P))+" cm. Deux de ses côtés mesurent "+M("("+a+"x + "+b+")")+" cm et "+M("("+c+"x - "+d+")")+" cm. Exprime la longueur du troisième côté, réduite.",L,
"Troisième côté = périmètre − les deux côtés : "+M(tex(P)+" - ("+a+"x + "+b+") - ("+c+"x - "+d+") = "+tex(P)+" - "+a+"x - "+b+" - "+c+"x + "+d+" = "+tex(L))+" (cm).",
{...red,ctx:"perim",guide:[GX("Écris le calcul : périmètre − premier côté − deuxième côté, sans parenthèses (sans réduire) :",plain(P)+"-"+a+"*x-"+b+"-"+c+"*x+"+d,M(tex(P)+" - "+a+"x - "+b+" - "+c+"x + "+d)+"."),
GS("Termes en "+M("x")+" : "+M(p+"x - "+a+"x - "+c+"x")+" = ? "+M("x"),e,M(e+"x")+"."),GX("Le troisième côté, réduit :",L,M(tex(L))+" cm.","reduced")],
traps:[TX(lin(e,f-2*d),"Le côté "+M("("+c+"x - "+d+")")+" est soustrait en entier : "+M("-(-"+d+") = +"+d)+"."),TX(lin(p+a+c,k+b-d),"On cherche ce qui reste : on soustrait les deux côtés connus du périmètre.")]});};
const parVal=()=>{const a=R.int(2,5),b=R.int(2,9),c=R.int(2,9),d=R.int(2,4),k=R.int(2,4),A=lin(-a-1-d,7+b+c),v=(a+1+d)*k+7+b+c;
return Qn("On considère "+M("A = 7 - ("+a+"x - "+b+") - [x - ("+c+" - "+d+"x)]")+". Réduis "+M("A")+", puis calcule sa valeur pour "+M("x = -"+k)+".",v,
"Parenthèse intérieure du crochet : "+M("x - ("+c+" - "+d+"x) = "+(1+d)+"x - "+c)+". Donc "+M("A = 7 - "+a+"x + "+b+" - "+(1+d)+"x + "+c+" = "+tex(A))+". Pour "+M("x = -"+k)+" : "+M(tex(A).replace("x"," \\cdot (-"+k+")")+" = "+v)+".",
{ctx:"valeur",guide:[GX("Réduis le crochet "+M("[x - ("+c+" - "+d+"x)]")+" :",lin(1+d,-c),M((1+d)+"x - "+c)+".","reduced"),GX("Réduis "+M("A")+" :",A,M("A = "+tex(A))+".","reduced"),
GS("Valeur de "+M("A")+" pour "+M("x = -"+k)+" ?",v,M(v)+".")],
traps:[{v:(a-1-d)*k+7+b-c,m:"Le crochet est précédé d'un « − » : tous ses termes changent de signe, après avoir réduit l'intérieur."},{v:-(a+1+d)*k+7+b+c,m:"Remplace "+M("x")+" par "+M("(-"+k+")")+" : moins par moins donne plus."}]});};
add11("parenth",2,[old("parenth",1,["deux"]),old("parenth",2,["trois"]),old("parenth",2,["opposes"]),old("parenth",3,["emboite"]),old("parenth",3,["erreur"])]);
add11("parenth",3,[old("parenth",3,["crochets"]),parTrou,parPerim,parVal]);

const facPar=()=>{const a=R.int(1,7),b=R.int(2,5),c=nz(-7,7),s=R.rand()<0.5,F=lin(1,-a),G=s?lin(b-1,c+a):lin(b+1,c-a);
if(G.length<2||gcd2(G[0][0],G[1][0])!==1)return null;const L=mulP(F,G);
const E=M("(x - "+a+")("+tex(lin(b,c))+") "+(s?"-":"+")+" (x - "+a+")^2");
return Qx("Factorise au maximum, puis réduis chaque facteur : "+E+".",plain(L),
"Le facteur commun est "+M("(x - "+a+")")+" : "+M("(x - "+a+")[("+tex(lin(b,c))+") "+(s?"-":"+")+" (x - "+a+")] = (x - "+a+")("+tex(G)+")")+".",
{form:"product",minFactors:2,ctx:"commun-par",guide:[GX("Quel est le facteur commun aux deux termes ?",F,M("x - "+a)+" : "+M("(x - "+a+")^2 = (x - "+a+")(x - "+a+")")+"."),
GX("Écris ce qui reste dans le crochet, réduit : "+M("("+tex(lin(b,c))+") "+(s?"-":"+")+" (x - "+a+")")+" = ?",G,M(tex(G))+".","reduced"),
GX("La forme factorisée :",plain(L),M("(x - "+a+")("+tex(G)+")")+".","product")],
traps:[TX(plain(mulP(F,s?lin(b-1,c-a):lin(b+1,c+a))),s?"Le « − » devant le carré change le signe de "+M("-"+a)+" : "+M("-(x - "+a+") = -x + "+a)+".":"Recopie "+M("(x - "+a+")")+" avec son signe : "+M("+(x - "+a+") = x - "+a)+".")]});};

const idSomme=()=>{const a=R.int(2,7),b=R.int(2,7);if(a===b)return null;const L=addP(mulP(lin(1,a),lin(1,a)),mulP(lin(1,-b),lin(1,b)),[[-2,{x:2}]]);
return Qx("Développe et réduis : "+M("(x + "+a+")^2 + (x - "+b+")(x + "+b+") - 2x^2")+".",L,
M("x^2 + "+2*a+"x + "+a*a+" + x^2 - "+b*b+" - 2x^2 = "+tex(L))+".",
{...red,ctx:"somme3",guide:[GX("Développe "+M("(x + "+a+")^2")+" :",mulP(lin(1,a),lin(1,a)),M(tex(mulP(lin(1,a),lin(1,a))))+".","reduced"),
GX("Développe "+M("(x - "+b+")(x + "+b+")")+" :",mulP(lin(1,-b),lin(1,b)),M("x^2 - "+b*b)+".","reduced"),GX("Additionne, retire "+M("2x^2")+" et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(addP(L,[[-2*a,{x:1}]]),M("(x + "+a+")^2")+" a un double produit : "+M("2 \\cdot x \\cdot "+a+" = "+2*a+"x")+"."),TX(addP(L,[[2*b*b,{}]]),M("(x - "+b+")(x + "+b+") = x^2 - "+b*b)+" : le carré de "+b+" est soustrait.")]});};
const idAgrandi=()=>{const a=R.int(2,9),L=norm([[2*a,{x:1}],[a*a,{}]]);
return Qx("On allonge de "+M(a)+" cm chaque côté d'un carré de côté "+M("x")+" cm. De combien son aire augmente-t-elle ? Écris l'expression réduite (en cm²).",L,
"Nouvelle aire : "+M("(x + "+a+")^2 = x^2 + "+2*a+"x + "+a*a)+". Augmentation : "+M("x^2 + "+2*a+"x + "+a*a+" - x^2 = "+tex(L))+" (cm²).",
{...red,ctx:"agrandi",guide:[GX("Nouvelle aire (expression) :","(x+"+a+")^2",M("(x + "+a+")^2")+"."),GX("Développe-la :",mulP(lin(1,a),lin(1,a)),M(tex(mulP(lin(1,a),lin(1,a))))+".","reduced"),
GX("Retire l'ancienne aire "+M("x^2")+" :",L,M(tex(L))+".","reduced")],
traps:[TX(String(a*a),"Ce n'est que le petit carré du coin : il y a aussi deux bandes de "+M(a+"x")+" cm²."),TX(norm([[a,{x:1}],[a*a,{}]]),"Il y a DEUX bandes le long des côtés : "+M("2 \\cdot "+a+"x")+"."),TX(norm([[1,{x:2}],[2*a,{x:1}],[a*a,{}]]),"C'est la nouvelle aire ; on demande de combien elle augmente.")]});};
add11("idrem",1,[old("idrem",1,["plus"]),old("idrem",1,["moins"]),old("idrem",1,["diff"]),old("idrem",1,["v27-idrem-trou"])]);

const progConsec=()=>{const k=pk([1,3,5]),e=k===1?"n+1":"n+"+(k+1)/ 2,aj=(k+1)/ 2;
return Qx("Programme : « Choisis un entier "+M("n")+". Calcule le carré de l'entier qui le suit, soustrais le carré de "+M("n")+", ajoute "+M(k)+", puis divise par 2. » Écris le résultat en fonction de "+M("n")+", réduit.",e,
M("\\frac{(n + 1)^2 - n^2 + "+k+"}{2} = \\frac{2n + 1 + "+k+"}{2} = \\frac{2n + "+(k+1)+"}{2} = "+(aj===1?"n + 1":"n + "+aj))+" : le résultat est toujours un entier.",
{...red,ctx:"prog-consec",guide:[GX("Développe et réduis "+M("(n + 1)^2 - n^2")+" :","2*n+1",M("n^2 + 2n + 1 - n^2 = 2n + 1")+".","reduced"),GX("Ajoute "+M(k)+" :","2*n+"+(k+1),M("2n + "+(k+1))+".","reduced"),GX("Divise par 2 :",e,M(e.replace("*",""))+".","reduced")],
traps:[TX("2*n+"+(k+1),"Il reste à diviser par 2 : chaque terme est divisé."),TX("n+"+(k+1),"Divise aussi le nombre seul par 2.")]});};
const carresConsec=()=>{if(R.rand()<0.5){const e2="n^2+1";
return Qx("Démontre que la somme des carrés de deux entiers qui encadrent "+M("n")+" ("+M("n - 1")+" et "+M("n + 1")+") est toujours un nombre pair. Écris-la sous la forme "+M("2 \\cdot (\\ldots)")+" : que vaut la parenthèse ?",e2,
M("(n - 1)^2 + (n + 1)^2 = n^2 - 2n + 1 + n^2 + 2n + 1 = 2n^2 + 2 = 2(n^2 + 1)")+". Comme "+M("n^2 + 1")+" est un entier, la somme est paire.",
{...red,ctx:"carres-consec",guide:[GX("Développe "+M("(n - 1)^2")+" :","n^2-2*n+1",M("n^2 - 2n + 1")+".","reduced"),GX("Additionne "+M("(n + 1)^2")+" et réduis :","2*n^2+2",M("2n^2 + 2")+" : les termes en "+M("n")+" s'annulent.","reduced"),GX("Mets 2 en évidence : la parenthèse ?",e2,M("2(n^2 + 1)")+".")],
traps:[TX("2*n^2+2","Il reste à mettre 2 en évidence."),TX("n^2","Divise aussi le 2 par 2 : il reste "+M("n^2 + 1")+".")]});}
const e="n^2+n";
return Qx("Démontre que la somme des carrés de deux entiers consécutifs, diminuée de 1, est toujours un nombre pair. Avec "+M("n")+" et "+M("n + 1")+", écris-la sous la forme "+M("2 \\cdot (\\ldots)")+" : que vaut la parenthèse ?",e,
M("n^2 + (n + 1)^2 - 1 = n^2 + n^2 + 2n + 1 - 1 = 2n^2 + 2n = 2(n^2 + n)")+". Comme "+M("n^2 + n")+" est un entier, le nombre est pair.",
{...red,ctx:"carres-consec",guide:[GX("Écris la somme diminuée de 1, avec "+M("n")+" :","n^2+(n+1)^2-1",M("n^2 + (n + 1)^2 - 1")+"."),GX("Développe et réduis :","2*n^2+2*n",M("2n^2 + 2n")+".","reduced"),GX("Mets 2 en évidence : la parenthèse ?",e,M("2(n^2 + n)")+".")],
traps:[TX("2*n^2+2*n","Il reste à mettre 2 en évidence."),TX("n^2+1",M("(n + 1)^2 = n^2 + 2n + 1")+" : n'oublie pas le double produit.")]});};
add11("demoalg",3,[old("demoalg",3,["prog-carres"]),old("demoalg",2,["diff-carres-a"]),progConsec,carresConsec]);







const valPoly=()=>{const a=R.int(2,4),b=R.int(2,6),x=R.int(2,5),v=a*x*x+b*x;
return Qn("Calcule "+M(a+"x^2 + "+b+"x")+" pour "+M("x = "+x)+".",v,M(a+" \\cdot "+x+"^2 + "+b+" \\cdot "+x+" = "+a*x*x+" + "+b*x+" = "+v)+".",
{ctx:"pos-poly",guide:[GS("Remplace "+M("x")+" par "+x+" (le carré d'abord) : "+M(a+" \\cdot "+x*x+" + "+b+" \\cdot "+x)+" = ?",v,M(a*x*x+" + "+b*x+" = "+v)+".")],
traps:[{v:(a*x)**2+b*x,m:"Seul "+M("x")+" est au carré : "+M(a+" \\cdot "+x+"^2 = "+a+" \\cdot "+x*x)+"."},{v:2*a*x+b*x,m:M(x+"^2 = "+x+" \\cdot "+x)+", pas "+M("2 \\cdot "+x)+"."}]});};
const valDeux=()=>{const a=R.int(2,6),b=R.int(2,9),k=R.int(2,5),v=a*a+k*b;
return Qn("Calcule "+M("a^2 + "+k+"b")+" pour "+M("a = "+a)+" et "+M("b = "+b)+".",v,M(a+"^2 + "+k+" \\cdot "+b+" = "+a*a+" + "+k*b+" = "+v)+".",
{ctx:"pos-deux",guide:[GS("Remplace "+M("a")+" et "+M("b")+" : "+M(a+"^2 + "+k+" \\cdot "+b)+" = ?",v,M(a*a+" + "+k*b+" = "+v)+".")],
traps:[{v:2*a+k*b,m:M(a+"^2 = "+a+" \\cdot "+a)+", pas "+M("2 \\cdot "+a)+"."},{v:a*a+k+b,m:M(k+"b")+" veut dire "+M(k+" \\cdot b")+"."}]});};
const valParen=()=>{const k=R.int(2,5),m=R.int(2,4),x=R.int(3,6),c=R.int(1,m*x-1),v=k*(m*x-c);
return Qn("Calcule "+M(k+"("+m+"x - "+c+")")+" pour "+M("x = "+x)+".",v,M(k+"("+m+" \\cdot "+x+" - "+c+") = "+k+" \\cdot "+(m*x-c)+" = "+v)+".",
{ctx:"pos-paren",guide:[GS("La parenthèse d'abord : "+M(m+" \\cdot "+x+" - "+c)+" = ?",m*x-c,M(m*x-c)+"."),GS("Multiplie par "+k+" :",v,M(v)+".")],
traps:[{v:k*m*x-c,m:"Le "+k+" multiplie toute la parenthèse, donc aussi le "+c+"."}]});};
const valCarre=()=>{const x=R.int(2,6),c=R.int(2,5),v=(x+c)**2;if(x===c)return null;
return Qn("Calcule "+M("(x + "+c+")^2")+" pour "+M("x = "+x)+".",v,M("("+x+" + "+c+")^2 = "+(x+c)+"^2 = "+v)+".",
{ctx:"pos-carre",guide:[GS("La parenthèse d'abord : "+M(x+" + "+c)+" = ?",x+c,M(x+c)+"."),GS("Élève au carré :",v,M((x+c)+"^2 = "+v)+".")],
traps:[{v:x*x+c*c,m:"On calcule la parenthèse, puis on élève au carré : "+M("("+x+" + "+c+")^2 \\neq "+x+"^2 + "+c+"^2")+"."},{v:2*(x+c),m:"Au carré : "+M((x+c)+" \\cdot "+(x+c))+", pas "+M("2 \\cdot "+(x+c))+"."}]});};
const valK=()=>{const a=R.int(2,4),b=R.int(2,7),x=pk([2,3,-2]),k=nz(-9,9),s=a*x*x-b*x,V=s+k,px=x<0?"("+x+")":String(x);
return Qn("L'expression "+M(a+"x^2 - "+b+"x + k")+" vaut "+M(V)+" pour "+M("x = "+x)+" ("+M("k")+" est un nombre). Trouve "+M("k")+".",k,
"Pour "+M("x = "+x)+" : "+M(a+" \\cdot "+px+"^2 - "+b+" \\cdot "+px+" = "+s)+", donc "+M(s+" + k = "+V)+" et "+M("k = "+V+" - ("+s+") = "+k)+".",
{ctx:"trouve-k",guide:[GS("Que vaut "+M(a+"x^2 - "+b+"x")+" pour "+M("x = "+x)+" ?",s,M(a+" \\cdot "+x*x+" - ("+b*x+") = "+s)+"."),GS("Il manque "+M("k")+" pour arriver à "+M(V)+" : "+M("k")+" = ?",k,M(V+" - ("+s+") = "+k)+".")],
traps:[{v:V+s,m:"On cherche ce qu'il faut ajouter à "+M(s)+" pour obtenir "+M(V)+" : on soustrait."},{v:V-(a*x*x+b*x),m:"Attention au signe : "+M("-"+b+" \\cdot ("+x+") = "+-b*x)+"."}]});};
const valImages=()=>{const a=R.int(2,6),b=nz(-8,8),x1=1,x2=pk([3,4]),P=a*x1+b,Q=a*x2+b,X=pk([10,20]),v=a*X+b;
return Qn("Une expression de la forme "+M("ax + b")+" vaut "+M(P)+" pour "+M("x = "+x1)+" et "+M(Q)+" pour "+M("x = "+x2)+". Que vaut-elle pour "+M("x = "+X)+" ?",v,
"Quand "+M("x")+" augmente de "+(x2-x1)+", l'expression augmente de "+M(Q+" - ("+P+") = "+(Q-P))+", donc "+M("a = "+(Q-P)+" : "+(x2-x1)+" = "+a)+" ; puis "+M("b = "+P+" - "+a+" = "+b)+". Pour "+M("x = "+X)+" : "+M(a+" \\cdot "+X+(b<0?" - "+-b:" + "+b)+" = "+v)+".",
{ctx:"deux-images",guide:[GS("Plan : trouver d'abord "+M("a")+". Quand "+M("x")+" passe de "+x1+" à "+x2+", de combien l'expression augmente-t-elle ?",Q-P,M(Q-P)+"."),GS("Donc "+M("a")+" = ?",a,M((Q-P)+" : "+(x2-x1)+" = "+a)+"."),GS("Et "+M("b")+" (avec "+M("x = 1")+") ?",b,M(P+" - "+a+" = "+b)+"."),GS("Valeur pour "+M("x = "+X)+" ?",v,M(v)+".")],
traps:[{v:P*X,m:"L'expression n'est pas proportionnelle à "+M("x")+" (il y a le nombre "+M("b")+") : trouve "+M("a")+" et "+M("b")+"."},{v:(Q-P)*X+b,m:M(Q-P)+" est l'augmentation pour "+(x2-x1)+" unités : divise par "+(x2-x1)+" pour trouver "+M("a")+"."}]});};
add11("valnum",1,[valPoly,valDeux,valParen,valCarre]);
add11("valnum",2,[old("valnum",1,["poly"]),old("valnum",1,["lin"]),old("valnum",2,["dec"]),old("valnum",2,["deux"]),old("valnum",3,["cube"])]);
add11("valnum",3,[old("valnum",3,["frac"]),old("valnum",3,["carre"]),valK,valImages]);

const redPos=(kind)=>()=>{const a=R.int(2,7),b=R.int(2,9),c=R.int(2,7),d=R.int(2,9);
const K={lin:[["x",""],"x",""],ab:[["a","b"],"a","b"],x2:[["x^2","x"],"x^2","x"],xy:[["xy","x"],"xy","x"]}[kind],[u,w]=K[0];
const L=norm([[a+c,kind==="x2"?{x:2}:kind==="xy"?{x:1,y:1}:kind==="ab"?{a:1}:{x:1}],[b+d,kind==="lin"?{}:kind==="ab"?{b:1}:{x:1}]]);
const disp=raw([[a,u],[b,w],[c,u],[d,w]]);
return Qx((kind==="x2"?"Réduis et ordonne : ":"Réduis : ")+M(disp)+".",L,M(disp+" = "+tex(L))+" : on additionne les termes semblables.",
{...red,ctx:"pos-"+kind,guide:[GX("Additionne les termes en "+M(u)+" :",X1(a+c,L[0][1]),M(a+u+" + "+c+u+" = "+(a+c)+u)+".","reduced"),GX("Puis les termes "+(w?"en "+M(w):"sans lettre")+", et écris le tout :",L,M(tex(L))+".","reduced")],
traps:kind==="lin"?[TX((a+b+c+d)+"*x","On n'additionne que des termes semblables : les termes en "+M("x")+" ensemble, les nombres ensemble.")]:kind==="x2"?[TX((a+b+c+d)+"*x^3",M("x^2")+" et "+M("x")+" ne sont pas semblables : on ne les additionne pas.")]:[]});};
const redTrou=()=>{const a=R.int(2,5),b=R.int(2,7),c=R.int(1,8),d=R.int(a+1,9),e=nz(-6,6),f=R.int(2,9),A=norm([[a,{x:2}],[-b,{x:1}],[c,{}]]),B=norm([[d,{x:2}],[e,{x:1}],[-f,{}]]),L=addP(B,neg(A));
if(L.length<3)return null;
return Qx("Quel polynôme faut-il ajouter à "+M(tex(A))+" pour obtenir "+M(tex(B))+" ? Écris-le réduit.",L,
"On cherche "+M("("+tex(B)+") - ("+tex(A)+") = "+tex(L))+". Contrôle : "+M("("+tex(A)+") + ("+tex(L)+") = "+tex(B))+".",
{...red,ctx:"red-trou",guide:[GX("Plan : le polynôme cherché est « ce qu'on veut obtenir − ce qu'on a ». Écris-le avec des parenthèses :","("+plain(B)+")-("+plain(A)+")",M("("+tex(B)+") - ("+tex(A)+")")+"."),GX("Supprime les parenthèses et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(addP(B,A)),"On cherche ce qu'il faut AJOUTER : c'est la différence, pas la somme."),TX(plain(addP(B,[[-a,{x:2}],[-b,{x:1}],[-c,{}]])),"Le « − » devant la parenthèse change le signe de CHAQUE terme : "+M("-(-"+b+"x) = +"+b+"x")+".")]});};
const redPerim=()=>{const a=R.int(2,5),b=R.int(1,6),c=R.int(2,9);if(c===b||2*c===4*b)return null;
const l=lin(a,-b),Lg=lin(a+1,c-b),P=lin(4*a+2,2*c-4*b);
return Qx("La largeur d'un rectangle mesure "+M("("+tex(l)+")")+" cm. Sa longueur dépasse sa largeur de "+M("(x + "+c+")")+" cm. Exprime son périmètre, réduit.",P,
"Longueur : "+M("("+tex(l)+") + (x + "+c+") = "+tex(Lg))+". Périmètre : "+M("2("+tex(l)+") + 2("+tex(Lg)+") = "+tex(P))+" (cm).",
{...red,ctx:"red-perim",guide:[GX("Plan : longueur d'abord. Longueur = largeur + "+M("(x + "+c+")")+", réduite :",Lg,M(tex(Lg))+".","reduced"),GX("Périmètre = 2 · largeur + 2 · longueur, réduit :",P,M(tex(P))+".","reduced")],
traps:[TX(plain(addP(l,Lg)),"Ça, c'est un demi-périmètre (une largeur et une longueur) : multiplie par 2."),TX(plain(lin(2*a+2,2*c-2*b)),"La longueur est la largeur PLUS "+M("(x + "+c+")")+" : ajoute-les avant de doubler.")]});};
add11("reduire",1,[redPos("lin"),redPos("ab"),redPos("x2"),redPos("xy")]);
add11("reduire",2,[old("reduire",1,["trois"]),old("reduire",1,["lin"]),old("reduire",1,["ab"]),old("reduire",2,["x2"]),old("reduire",2,["desordre"]),old("reduire",2,["xy"]),old("reduire",3,["erreur"]),old("reduire",3,["a2b"])]);
add11("reduire",3,[old("reduire",3,["fractions"]),old("reduire",3,["fractions-binomes"]),redTrou,redPerim]);

const distSimple3=()=>{const a=R.int(2,5),b=R.int(2,5),c=R.int(2,7),d=R.int(2,9),L=norm([[a*b,{x:2}],[a*c,{x:1}],[a*d,{}]]);
return Qx("Développe : "+M(a+"("+b+"x^2 + "+c+"x + "+d+")")+".",L,M(a+" \\cdot "+b+"x^2 + "+a+" \\cdot "+c+"x + "+a+" \\cdot "+d+" = "+tex(L))+" : le facteur multiplie chacun des trois termes.",
{...red,ctx:"simple3",guide:[GX(M(a)+" multiplie chacun des trois termes. Écris le résultat :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(norm([[a*b,{x:2}],[c,{x:1}],[d,{}]])),"Le "+a+" multiplie TOUS les termes de la parenthèse, pas seulement le premier.")]});};
const distCadre=()=>{const a=R.int(3,8),b=R.int(2,6),c=R.int(1,a-1),L=norm([[1,{x:2}],[2*b+a-c,{x:1}],[a*b,{}]]);
return Qx("Un cadre photo rectangulaire mesure "+M("(2x + "+a+")")+" cm sur "+M("(x + "+b+")")+" cm. La photo, au centre, mesure "+M("(x + "+c+")")+" cm sur "+M("x")+" cm. Exprime l'aire du cadre seul (sans la photo), réduite.",L,
"Aire totale : "+M("(2x + "+a+")(x + "+b+") = 2x^2 + "+(2*b+a)+"x + "+a*b)+" ; photo : "+M("x(x + "+c+") = x^2 + "+c+"x")+" ; cadre : "+M("2x^2 + "+(2*b+a)+"x + "+a*b+" - x^2 - "+c+"x = "+tex(L))+" (cm²).",
{...red,ctx:"aire-cadre",guide:[GX("Plan : aire du grand rectangle − aire de la photo. Aire du grand rectangle, développée :",plain(mulP(lin(2,a),lin(1,b))),M(tex(mulP(lin(2,a),lin(1,b))))+".","reduced"),GX("Aire de la photo, développée :",plain(mulP(X1(1),lin(1,c))),M("x^2 + "+c+"x")+".","reduced"),GX("Aire du cadre, réduite :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(addP(mulP(lin(2,a),lin(1,b)),[[-1,{x:2}],[c,{x:1}]])),"Le « − » devant l'aire de la photo change le signe de ses DEUX termes."),TX(plain(mulP(lin(2,a),lin(1,b))),"C'est l'aire du cadre AVEC la photo : retire l'aire de la photo.")]});};
const distProg=()=>{const a=R.int(2,9),b=R.int(2,9);if(a===b)return null;const L=lin(a-b,-a*b);
return Qx("Programme de calcul : « Choisis un nombre "+M("x")+". Ajoute-lui "+a+". Multiplie le résultat par le nombre de départ diminué de "+b+". Soustrais le carré du nombre de départ. » Écris le résultat en fonction de "+M("x")+", réduit.",L,
M("(x + "+a+")(x - "+b+") - x^2 = x^2 - "+b+"x + "+a+"x - "+a*b+" - x^2 = "+tex(L))+".",
{...red,ctx:"prog-dist",guide:[GX("Plan : traduis le programme en une expression (avec les parenthèses) :","(x+"+a+")*(x-"+b+")-x^2",M("(x + "+a+")(x - "+b+") - x^2")+"."),GX("Développe le produit :",plain(mulP(lin(1,a),lin(1,-b))),M(tex(mulP(lin(1,a),lin(1,-b))))+".","reduced"),GX("Retire "+M("x^2")+" et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(lin(a+b,-a*b)),"Attention au signe : "+M(a+" \\cdot (-"+b+")")+" et "+M("x \\cdot (-"+b+") = -"+b+"x")+"."),TX(plain(addP(mulP(lin(1,a),lin(1,-b)))),"Il reste à soustraire le carré du nombre de départ, "+M("x^2")+".")]});};
add11("distrib",1,[old("distrib",1,["simple"]),old("distrib",1,["lettre"]),old("distrib",1,["double1"]),distSimple3]);
add11("distrib",2,[old("distrib",1,["negatif"]),old("distrib",1,["v27-dist-moins"]),old("distrib",1,["v27-dist-aire"]),old("distrib",2,["double"]),old("distrib",2,["trinome"]),old("distrib",2,["erreur"]),old("distrib",2,["double2"])]);
add11("distrib",3,[old("distrib",3,["difference"]),old("distrib",3,["degre3"]),distCadre,distProg]);
if(typeof TECH!=="undefined"&&TECH.distrib){TECH.distrib[0][1].push("simple3");TECH.distrib[2][1].push("aire-cadre","prog-dist");}

const litAireFig=()=>{const k=R.int(2,9),e="x*(x+"+k+")";
return Qx("Écris l'aire de ce rectangle.",e,M("A = x(x + "+k+")")+" (ou, développé, "+M("x^2 + "+k+"x")+").",
{ctx:"aire-fig",fig:FIG.rectFig(9,5,"x + "+k,"x"),guide:[GX("Aire = longueur · largeur (mets la longueur entre parenthèses) :",e,M("x(x + "+k+")")+".")],
traps:[TX("4*x+"+2*k,"Ça, c'est le périmètre. L'aire est le produit longueur · largeur."),TX("x*x+"+k,"Il faut des parenthèses : c'est toute la longueur "+M("x + "+k)+" qu'on multiplie par "+M("x")+".")]});};
const litBordure=()=>{const a=R.int(2,6),b=pk([1,2]),L=lin(4*b,2*a*b+4*b*b);
return Qx("Un bassin rectangulaire mesure "+M("x")+" m sur "+M("(x + "+a+")")+" m. Il est entouré d'une allée de "+b+" m de large. Exprime l'aire de l'allée (en m²), réduite.",L,
"Avec l'allée, le rectangle mesure "+M("(x + "+2*b+")")+" m sur "+M("(x + "+(a+2*b)+")")+" m. Aire de l'allée : "+M("(x + "+2*b+")(x + "+(a+2*b)+") - x(x + "+a+") = "+tex(mulP(lin(1,2*b),lin(1,a+2*b)))+" - x^2 - "+a+"x = "+tex(L))+" (m²).",
{...red,ctx:"bordure",guide:[GX("Plan : grand rectangle (bassin + allée) − bassin. Longueur du grand rectangle (l'allée est des DEUX côtés) :","x+"+(a+2*b),M("x + "+a+" + 2 \\cdot "+b+" = x + "+(a+2*b))+"."),
GX("Aire du grand rectangle, développée :",plain(mulP(lin(1,2*b),lin(1,a+2*b))),M(tex(mulP(lin(1,2*b),lin(1,a+2*b))))+".","reduced"),GX("Retire l'aire du bassin et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(plain(lin(2*b,a*b+b*b)),"L'allée fait le tour : elle ajoute "+2*b+" m à chaque dimension ("+b+" m de chaque côté)."),TX(plain(mulP(lin(1,2*b),lin(1,a+2*b))),"C'est l'aire du bassin AVEC l'allée : retire l'aire du bassin.")]});};
const litConsec=()=>{const suit=R.rand()<0.5,L=suit?lin(3,2,"n"):lin(-3,2,"n"),e=suit?"(n+1)*(n+2)-n^2":"(n-1)*(n-2)-n^2";
return Qx("Soit "+M("n")+" un nombre entier. Écris, sous forme réduite, la différence entre le produit des deux nombres entiers qui "+(suit?"suivent":"précèdent")+" "+M("n")+" et le carré de "+M("n")+".",L,
M((suit?"(n + 1)(n + 2)":"(n - 1)(n - 2)")+" - n^2 = "+(suit?"n^2 + 3n + 2":"n^2 - 3n + 2")+" - n^2 = "+tex(L))+". Contrôle avec "+M("n = 5")+" : "+(suit?"6 · 7 − 25 = 17":"4 · 3 − 25 = −13")+".",
{...red,ctx:"consec-prod",guide:[GX("Plan : écris d'abord les deux entiers qui "+(suit?"suivent":"précèdent")+" "+M("n")+", puis l'expression complète :",e,M(e.replace(/\*/g,"").replace("^2","^2"))+"."),GX("Développe et réduis :",L,M(tex(L))+".","reduced")],
traps:[TX(suit?"n^2+3*n+2":"n^2-3*n+2","Il reste à soustraire le carré de "+M("n")+"."),TX(suit?"2*n+2":"-2*n+2","Développe le produit des deux parenthèses (double distributivité) : "+(suit?"1 · 2 = 2 et n · 2 + 1 · n = 3n":"(−1) · (−2) = 2 et −2n − n = −3n")+".")]});};
add11("litelab",1,[old("litelab",1,["phrase"]),old("litelab",1,["phrase-somme"]),old("litelab",1,["carre"]),litAireFig]);
add11("litelab",2,[old("litelab",2,["aire"]),old("litelab",2,["perim"]),old("litelab",2,["entiers"]),old("litelab",3,["age"]),old("litelab",3,["prix"]),old("litelab",3,["decoupe"])]);
add11("litelab",3,[old("litelab",3,["magie"]),old("litelab",3,["taxi"]),litBordure,litConsec]);

const parSans=()=>{const b=R.int(2,9),c=R.int(2,9),d=R.int(2,9),a=R.int(2,9),s1=R.rand()<0.5,e=a+"*a-("+b+"*b"+(s1?"-":"+")+c+"*c+"+d+")";
return Qx("Supprime les parenthèses (sans réduire) : "+M(a+"a - ("+b+"b "+(s1?"-":"+")+" "+c+"c + "+d+")")+".",e,
M(a+"a - "+b+"b "+(s1?"+":"-")+" "+c+"c - "+d)+" : le « − » devant la parenthèse change le signe de chaque terme.",
{ctx:"moins-sans",guide:[GX("Change le signe de CHAQUE terme de la parenthèse et écris le résultat :",e,M(a+"a - "+b+"b "+(s1?"+":"-")+" "+c+"c - "+d)+".")],
traps:[TX(a+"*a-"+b+"*b"+(s1?"-":"+")+c+"*c+"+d,"Le « − » change le signe de TOUS les termes de la parenthèse, pas seulement du premier.")]});};
add11("parenth",1,[old("parenth",1,["moins"]),old("parenth",1,["moins2"]),old("parenth",2,["oppose"]),parSans]);

add11("idrem",2,[old("idrem",2,["coef"]),old("idrem",2,["deuxlettres"]),old("idrem",2,["diff2"]),old("idrem",2,["erreur"]),old("idrem",1,["v27-idrem-carre"]),old("idrem",3,["completer"]),old("idrem",3,["mental"])]);
add11("idrem",3,[old("idrem",3,["racines"]),old("idrem",3,["diffcarres"]),idSomme,idAgrandi]);

const dit=(f,txt)=>()=>{const q=f();if(q&&typeof q.q==="string")q.q=q.q.replace(/^Factorise[^:]*:\s*/,txt+" : ");return q;};
add11("factor",1,[dit(old("factor",1,["nombre"]),"Factorise en mettant le facteur commun en évidence"),dit(old("factor",1,["lettre"]),"Factorise en mettant le plus grand facteur commun en évidence"),
dit(old("factor",1,["diffcarres"]),"Factorise avec l'identité "+M("a^2 - b^2 = (a - b)(a + b)")),dit(old("factor",1,["carre"]),"Factorise ce carré parfait (de la forme "+M("(a + b)^2")+" ou "+M("(a - b)^2")+")")]);
add11("factor",2,[old("factor",2,["parenthese"]),old("factor",2,["trinome-pos","trinome"]),old("factor",2,["diffcarres2","diffcarres-inv"]),old("factor",2,["erreur-mise"]),old("factor",1,["erreur-id"]),
old("factor",1,["maximal1"]),old("factor",3,["trinome-complete"]),old("factor",2,["methode"]),old("factor",2,["lettre2","carre2"]),old("factor",3,["erreur"])]);
add11("factor",3,[old("factor",3,["trinome-max"]),old("factor",3,["maximal-carre"]),old("factor",3,["cube"]),old("factor",3,["binome-identite"]),facPar]);

add11("demoalg",1,[old("demoalg",1,["somme-consecutifs"]),old("demoalg",1,["multiples-somme"]),old("demoalg",1,["pair-carre"]),old("demoalg",2,["impairs-somme"])]);
add11("demoalg",2,[old("demoalg",1,["produit-pairs"]),old("demoalg",1,["impair-carre","produit-impairs"]),old("demoalg",2,["carre-b","carre-exemple"]),old("demoalg",3,["carre-produit"]),
old("demoalg",3,["critere-11"]),old("demoalg",3,["prog-constant"]),old("demoalg",2,["impairs-trois"]),old("demoalg",2,["carres-ecart"])]);
}
})();

