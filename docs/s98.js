
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const U=(v,u)=>M(D(v)+"\\ \\text{"+u+"}");
const Fx=(v,n)=>{const t=Math.abs(v).toFixed(n).split(".");if(t[0].length>=4)t[0]=t[0].replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return(v<0&&+Math.abs(v).toFixed(n)?"-":"")+t[0]+(t[1]?"{,}"+t[1]:"");};
const A2=(v)=>Fx(v,2),A1=(v)=>Fx(v,1);
const piT=(k)=>(r6(k)===1?"":D(k))+"\\pi",piC=(k)=>String(r6(k)).replace(".",",")+"π";
const PIX=" Donne la valeur exacte (avec "+M("\\pi")+", par exemple "+M("12\\pi")+").";
const TR=(v,m)=>({v,m});
const keep=(value,traps,round)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>Math.max(round||0,1e-9*Math.max(1,Math.abs(value)))&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.round?{round:o.round}:{}),sol,guide:o.guide,traps:keep(value,o.traps,o.round),ctx:o.ctx,co:[11]};if(o.fig)x.fig=o.fig;if(o.canon)x.canon=o.canon;return x;};
const QPi=(q,k,sol,o)=>Qv(q+PIX,k*Math.PI,sol,Object.assign({canon:piC(k)},o));
const mix=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,fig:o.fig,guide:o.guide&&o.guide.length?o.guide:[GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")],traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const old=(id,lv,ctxs,tag)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
for(let t=0;t<40;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return Object.assign(q,{co:[11]},tag?{ctx:q.ctx+"-"+tag}:{});}return null;};
const fg=(f,...a)=>(typeof FIG!=="undefined"&&FIG[f]?FIG[f](...a):undefined);



const CONV1=[["m^3","L",1000,[0.036,0.25,1.2,0.0075,2.4,0.048]],["cL","cm^3",10,[2.5,33,75,0.8,1.5]],["dm^3","cL",100,[2.5,0.75,1.2,0.36]],["m^3","dm^3",1000,[1.2,0.045,3.75,0.6]],["L","cm^3",1000,[0.6,1.25,0.075,2.4]]];
const CONV2=[["mL","m^3",1e-6,[4500,750,12000,250,36000]],["hL","dm^3",100,[0.02,0.35,1.5,0.008,2.75]],["cm^3","m^3",1e-6,[45000,3500,820000,1200]],["dL","m^3",1e-4,[35,4,125,2.5]],["m^3","cL",1e5,[0.0045,0.012,0.0008]]];
const LIT={"m^3":1000,"dm^3":1,"cm^3":0.001,L:1,dL:0.1,cL:0.01,mL:0.001,hL:100};
const uT=(u)=>("\\text{"+u.replace("^3","}^3\\text{")+"}").replace(/\\text\{\}$/,"");
const convCap=(hard)=>()=>{const[a,b,f,vs]=pk(hard?CONV2:CONV1),v=pk(vs),w=r6(v*f),L=r6(v*LIT[a]);
if(w<1e-5||w>1e6)return null;
const via=a!=="L"&&b!=="L"&&a!=="dm^3"&&b!=="dm^3";
return Qv("Complète la conversion : "+M(D(v)+"\\ "+uT(a)+" = \\ ?\\ "+uT(b)),w,
"On passe par "+M("1\\ \\text{dm}^3 = 1\\ \\text{L}")+" : "+M(D(v)+"\\ "+uT(a)+(a==="L"?"":" = "+D(L)+"\\ \\text{L}")+(b==="L"?"":" = "+D(w)+"\\ "+uT(b)))+". ("+M("1\\ \\text{m}^3 = 1\\text{'}000\\ \\text{L}")+", "+M("1\\ \\text{L} = 100\\ \\text{cL} = 1\\text{'}000\\ \\text{mL} = 1\\text{'}000\\ \\text{cm}^3")+".)",
{ctx:hard?"conv-cap2":"conv-cap",guide:(via||hard?[GS("D'abord en litres (= dm³) : "+M(D(v)+"\\ "+uT(a))+" = ? L",L,M(D(L))+" L.")]:[]).concat([GS("Résultat en "+M(uT(b))+" ?",w,M(D(w))+".")]),
traps:[TR(r6(w*10),"Les unités de volume vont de 1'000 en 1'000 (m³, dm³, cm³) et les contenances de 10 en 10 (L, dL, cL, mL) : vérifie le facteur."),TR(r6(w/ 10),"Vérifie le facteur : 1 dm³ = 1 L, 1 cm³ = 1 mL."),TR(r6(w*1000),"Vérifie le sens : vers une unité plus grande, le nombre devient plus petit."),TR(r6(w/ 1000),"Vérifie le sens : vers une unité plus petite, le nombre devient plus grand.")]});};
const bouteilles=()=>{const V=pk([0.6,0.45,1.2,0.36,0.9]),[b,bl]=pk([[0.75,"75 cL"],[1.5,"1,5 L"],[0.33,"33 cL"],[0.5,"50 cL"]]),L=r6(V*1000),n=Math.floor(L/ b+1e-9),cont=pk(["Une citerne","Un tonneau","Une cuve"]);
if(Math.abs(L/ b-Math.round(L/ b))<1e-9&&R.rand()<0.5)return null;
return Qv(cont+" contient "+U(V,"m³")+" d'eau. Combien de bouteilles de "+bl+" peut-on remplir entièrement ?",n,
M(D(V)+"\\ \\text{m}^3 = "+D(L)+"\\ \\text{L}")+" ; "+M(D(L)+" : "+D(b)+" \\approx "+D(Math.round(L/ b*100)/ 100))+" : "+n+" bouteilles pleines (on arrondit vers le bas).",
{ctx:"conv-bouteilles",guide:[GS("Volume en litres ?",L,M(D(L))+" L."),GS("Une bouteille contient combien de litres ?",b,M(D(b))+" L."),GS("Nombre de bouteilles pleines ?",n,M(n)+".")],
traps:[TR(Math.floor(V*100/ b),"1 m³ = 1'000 L (et non 100)."),TR(Math.ceil(L/ b-1e-9),"La dernière bouteille ne serait pas pleine : on arrondit vers le bas."),TR(Math.floor(V/ b),"Convertis d'abord les m³ en litres.")]});};

const prismeTri=()=>{const[a,b]=pk([[5,4],[6,8],[3,7],[9,4],[7.5,4],[12,5]]),L=pk([10,12,15,8,20]),Ab=(a*b)/ 2,V=Ab*L;
return Qv("Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent "+U(a,"cm")+" et "+U(b,"cm")+". Sa hauteur (longueur du prisme) est de "+U(L,"cm")+". Calcule son volume (en cm³).",V,
M("A_{\\text{base}} = \\frac{"+D(a)+" \\cdot "+D(b)+"}{2} = "+D(Ab))+" cm² ; "+M("V = A_{\\text{base}} \\cdot h = "+D(Ab)+" \\cdot "+L+" = "+D(V))+" cm³.",
{ctx:"prisme-tri",fig:fg("prism",D(a).replace("{,}",",")+" cm",D(b).replace("{,}",",")+" cm",L+" cm",{right:true}),guide:[GS("Aire de la base (triangle rectangle) ?",Ab,M(D(Ab))+" cm²."),GS("Volume ?",V,M(D(V))+" cm³.")],
traps:[TR(a*b*L,"La base est un triangle : son aire est la moitié du rectangle, "+M("\\frac{a \\cdot b}{2}")+"."),TR(V/ 3,"Un prisme ne se divise pas par 3 (c'est la pyramide).")]});};
const cylDiam=()=>{const d=pk([10,8,6,12,14,4]),h=pk([7,5,9,11,10,3]),r=d/ 2,k=r*r*h;
return QPi("Un cylindre a un diamètre de "+U(d,"cm")+" et une hauteur de "+U(h,"cm")+". Calcule son volume.",k,
"Rayon "+M(r)+" cm (et non "+d+") : "+M("V = \\pi r^2 h = \\pi \\cdot "+r+"^2 \\cdot "+h+" = "+piT(k))+" cm³ "+M("\\approx "+A2(k*Math.PI))+" cm³.",
{ctx:"cyl-diam",fig:fg("cylinder","d = "+d,"h = "+h),guide:[GS("Le rayon ?",r,M(d+" : 2 = "+r)+" cm."),GS("Nombre devant "+M("\\pi")+" : "+M(r+"^2 \\cdot "+h)+" = ?",k,M(D(k))+"."),GS("Volume exact ?",k*Math.PI,M(piT(k))+" cm³.")],
traps:[TR(d*d*h*Math.PI,"Tu as pris le diamètre comme rayon : le rayon vaut "+r+" cm."),TR(k*Math.PI/ 3,"Un cylindre ne se divise pas par 3 (c'est le cône)."),TR(2*r*h*Math.PI,"C'est l'aire latérale ; le volume est "+M("\\pi r^2 h")+".")]});};
const cylDec=()=>{const d=pk([7.4,9.6,5.2,13,6.8,11]),h=pk([12.5,8.2,15,10.4,6.5]),r=d/ 2,V=Math.PI*r*r*h,obj=pk(["Un pot de crème","Une boîte de thé","Un vase","Une tirelire"]);
return Qv(obj+" cylindrique a un diamètre intérieur de "+U(d,"cm")+" et une hauteur intérieure de "+U(h,"cm")+". Calcule son volume (en cm³, arrondi au centième).",V,
"Rayon "+M(D(r))+" cm ; "+M("V = \\pi \\cdot "+D(r)+"^2 \\cdot "+D(h)+" \\approx "+A2(V))+" cm³.",
{ctx:"cyl-dec",round:0.01,fig:fg("cylinder","d = "+D(d).replace("{,}",","),"h = "+D(h).replace("{,}",",")),guide:[GS("Le rayon ?",r,M(D(r))+" cm."),GS("Aire de la base (cm², au centième) ?",Math.PI*r*r,M("\\pi \\cdot "+D(r)+"^2 \\approx "+A2(Math.PI*r*r))+" cm².",0.01),GS("Volume (au centième) ?",V,M("\\approx "+A2(V))+" cm³.",0.01)],
traps:[TR(4*V,"Tu as pris le diamètre comme rayon."),TR(V/ 3,"Un cylindre ne se divise pas par 3.")]});};

const patronCyl=()=>{const r=pk([3,4,5,2.5,3.5,6]),h=pk([10,8,12,15,9]),obj=pk(["d'une boîte de conserve","d'un pot à crayons","d'une boîte de thé"]),L=2*Math.PI*r;
if(R.rand()<0.5)return Qv("On découpe la surface latérale "+obj+" cylindrique (rayon "+U(r,"cm")+", hauteur "+U(h,"cm")+") et on l'étale : on obtient un rectangle. Quelle est la longueur de ce rectangle (en cm, au dixième) ?",L,
"La longueur du rectangle fait le tour du disque : c'est le périmètre du cercle, "+M("2\\pi r = 2\\pi \\cdot "+D(r)+" \\approx "+A1(L))+" cm ; sa largeur est la hauteur, "+M(h)+" cm.",
{ctx:"patron-cyl",round:0.1,fig:fg("cylinder","r = "+D(r).replace("{,}",","),"h = "+h),guide:[GS("Le rectangle s'enroule autour du disque : sa longueur est le périmètre du cercle. "+M("2\\pi r")+" ≈ ? (au dixième)",L,M("\\approx "+A1(L))+" cm.",0.1)],
traps:[TR(Math.PI*r*r,"C'est l'aire du disque ; la longueur du rectangle est le périmètre "+M("2\\pi r")+"."),TR(Math.PI*r,"Le périmètre d'un cercle est "+M("2\\pi r")+" (ou "+M("\\pi d")+")."),TR(h,"La hauteur est la largeur du rectangle.")]});
const Ll=Math.round(L*10)/ 10,rr=Ll/(2*Math.PI);
return Qv("Le patron d'un cylindre est formé d'un rectangle de "+U(Ll,"cm")+" sur "+U(h,"cm")+" et de deux disques. La longueur "+D(Ll).replace("{,}",",")+" cm fait le tour d'un disque. Calcule le rayon des disques (en cm, au dixième).",rr,
"Le tour du disque est son périmètre : "+M("2\\pi r = "+D(Ll))+", donc "+M("r = \\frac{"+D(Ll)+"}{2\\pi} \\approx "+A1(rr))+" cm.",
{ctx:"patron-cyl-inv",round:0.1,guide:[GS("Quelle longueur du rectangle s'enroule autour du disque : 1 pour "+D(Ll).replace("{,}",",")+" cm, 2 pour "+h+" cm ?",1,"La longueur "+M(D(Ll))+" cm = le périmètre du disque."),GS("Rayon : "+M(D(Ll)+" : (2\\pi)")+" ≈ ? (au dixième)",rr,M("\\approx "+A1(rr))+" cm.",0.1)],
traps:[TR(Ll/ Math.PI,"C'est le diamètre : "+M("\\pi d = "+D(Ll))+" ; le rayon est la moitié."),TR(Math.sqrt(Ll/ Math.PI),"Le périmètre est "+M("2\\pi r")+" (pas l'aire "+M("\\pi r^2")+")."),TR(h/(2*Math.PI),"C'est la longueur "+D(Ll).replace("{,}",",")+" cm qui fait le tour du disque.")]});};
const PERSP=[
["En perspective, comment dessine-t-on les deux bases (disques) d'un cylindre posé debout ?",[["Par deux ellipses",true,""],["Par deux cercles",false,"Vus de biais, les cercles des bases paraissent aplatis : des ellipses."],["Par deux rectangles",false,"Le rectangle est la surface latérale du patron, pas une base."]],"vus de biais, les disques des bases paraissent aplatis : on les dessine par des ellipses."],
["Dans le dessin en perspective d'un cylindre posé debout, quelle partie trace-t-on en pointillé ?",[["La moitié arrière de l'ellipse du bas",true,""],["La moitié avant de l'ellipse du haut",false,"La base du haut se voit entièrement."],["Les deux segments verticaux",false,"Les deux côtés (génératrices du contour) se voient."]],"la moitié arrière de la base du bas est cachée par le cylindre : on la trace en pointillé."],
["Le patron (développement) d'un cylindre est formé…",[["d'un rectangle et de deux disques",true,""],["de deux rectangles et d'un disque",false,"Il y a deux bases (deux disques) et une seule surface latérale."],["d'un triangle et d'un disque",false,"Un triangle (secteur) et un disque, c'est plutôt le patron d'un cône."]],"la surface latérale déroulée est un rectangle (sa longueur = le périmètre de la base), et il y a deux bases."],
["Dans le patron d'un cylindre de rayon "+M("r")+" et de hauteur "+M("h")+", le rectangle mesure…",[[M("2\\pi r")+" sur "+M("h"),true,""],[M("\\pi r^2")+" sur "+M("h"),false,M("\\pi r^2")+" est une aire, pas une longueur."],[M("r")+" sur "+M("h"),false,"La longueur du rectangle fait tout le tour du disque."]],"la longueur du rectangle fait le tour de la base : le périmètre "+M("2\\pi r")+" ; sa largeur est la hauteur "+M("h")+"."]];
const perspCyl=()=>{const[q,opts,sol]=pk(PERSP),i=PERSP.findIndex((x)=>x[0]===q);return Object.assign(choose(q,mix(opts),sol,{ctx:i<2?"persp-cyl":"patron-cyl-mc"}),{});};


const PYRT=[[8,15,17],[5,12,13],[6,8,10],[8,6,10],[9,12,15],[12,9,15],[12,16,20],[7,24,25],[20,21,29],[16,12,20]];
const pyrApo=(big)=>()=>{const T=PYRT.filter((t)=>(big?t[2]>=17:t[2]<=20)),[s,h,a]=pk(T),c=2*s,V=(c*c*h)/ 3,u=c>=30?"m":"cm",ex=Number.isInteger(r6(V));
return Qv("La pyramide "+M("SABCD")+" est régulière, à base carrée : "+M("AB = "+c)+" "+u+". "+M("O")+" est le centre de la base, "+M("M")+" le milieu de "+M("[AB]")+", et l'apothème mesure "+M("SM = "+a)+" "+u+". Calcule le volume de la pyramide (en "+u+"³"+(ex?"":", au centième")+").",V,
M("OM = "+c+" : 2 = "+s)+" ; dans le triangle "+M("SOM")+" rectangle en "+M("O")+" : "+M("SO^2 = SM^2 - OM^2 = "+a*a+" - "+s*s+" = "+h*h)+", "+M("SO = "+h)+" "+u+". "+M("V = \\frac{A_{\\text{base}} \\cdot h}{3} = \\frac{"+c+"^2 \\cdot "+h+"}{3} = "+D(V))+" "+u+"³.",
{ctx:"pyr-apotheme",round:ex?undefined:0.01,fig:fg("pyramid",c+" "+u,"",{apo:a+" "+u,letters:true}),guide:[GS(M("OM")+" (demi-côté) ?",s,M(s)+" "+u+"."),GS(M("SO^2 = SM^2 - OM^2")+" = ?",h*h,M(a*a+" - "+s*s+" = "+h*h)+"."),GS("Hauteur "+M("SO")+" ?",h,M(h)+" "+u+"."),GS("Volume ?",V,M(D(V))+" "+u+"³.")],
traps:[TR((c*c*a)/ 3,"L'apothème "+M("SM")+" n'est pas la hauteur : la hauteur "+M("SO")+" se calcule avec Pythagore."),TR(c*c*h,"Une pyramide : on divise par 3."),TR((c*c*Math.sqrt(a*a-c*c))/ 3,"Dans le triangle "+M("SOM")+", "+M("OM")+" est la moitié du côté.")]});};
const coneApprox=()=>{const d=pk([9,7,11,13,5]),h=pk([7.5,6,12,8.4,10]),r=d/ 2,V=(Math.PI*r*r*h)/ 3,obj=pk(["Un entonnoir","Un chapeau pointu","Un tas de sable","Un cornet en papier"]);
return Qv(obj+" a la forme d'un cône de diamètre "+U(d,"cm")+" et de hauteur "+U(h,"cm")+". Calcule son volume (en cm³, arrondi au centième).",V,
"Rayon "+M(D(r))+" cm ; "+M("V = \\frac{\\pi \\cdot "+D(r)+"^2 \\cdot "+D(h)+"}{3} \\approx "+A2(V))+" cm³.",
{ctx:"cone-approx",round:0.01,fig:fg("cone","d = "+d,"h = "+D(h).replace("{,}",",")),guide:[GS("Le rayon ?",r,M(D(r))+" cm."),GS("Aire de la base (au centième) ?",Math.PI*r*r,M("\\approx "+A2(Math.PI*r*r))+" cm².",0.01),GS("Volume (au centième) ?",V,M("\\approx "+A2(V))+" cm³.",0.01)],
traps:[TR(3*V,"Un cône : on divise par 3."),TR(4*V,"Tu as pris le diamètre comme rayon.")]});};
const bouleDiam=()=>{const d=pk([3,9,15,21,6,12,18]),r=d/ 2,k=r6((4*r*r*r)/ 3),obj=pk(["Une boule de pétanque","Une bille","Un ballon","Une boule de Noël"]);
if((obj==="Une bille"&&d>3)||(obj==="Un ballon"&&d<15)||(obj==="Une boule de pétanque"&&(d<6||d>9))||(obj==="Une boule de Noël"&&(d<6||d>12)))return null;
return QPi(obj+" a un diamètre de "+U(d,"cm")+". Calcule son volume.",k,
"Rayon "+M(D(r))+" cm (et non "+d+") : "+M("V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi \\cdot "+D(r)+"^3 = "+piT(k))+" cm³ "+M("\\approx "+A2(k*Math.PI))+" cm³.",
{ctx:"boule-diam",fig:fg("sphere","d = "+d+" cm"),guide:[GS("Le rayon ?",r,M(D(r))+" cm."),GS(M(D(r)+"^3")+" = ?",r6(r**3),M(D(r6(r**3)))+"."),GS("Nombre devant "+M("\\pi")+" : "+M("\\frac{4}{3} \\cdot "+D(r6(r**3)))+" = ?",k,M(D(k))+"."),GS("Volume exact ?",k*Math.PI,M(piT(k))+" cm³.")],
traps:[TR(8*k*Math.PI,"Tu as pris le diamètre comme rayon."),TR(4*r*r*Math.PI,M("4\\pi r^2")+" est l'aire de la sphère ; le volume est "+M("\\frac{4}{3}\\pi r^3")+"."),TR(4*r**3*Math.PI,"N'oublie pas de diviser par 3.")]});};

const sphereAireVol=(approx)=>()=>{
if(!approx){const r=pk([3,6,9,1.5,4.5]),A=4*r*r,k=r6((4*r**3)/ 3);
return QPi("Une sphère a une aire de "+M(piT(A)+"\\ \\text{cm}^2")+". Calcule le volume de la boule.",k,
M("4\\pi r^2 = "+piT(A))+" donne "+M("r^2 = "+D(A)+" : 4 = "+D(r*r))+", "+M("r = "+D(r))+" cm ; "+M("V = \\frac{4}{3}\\pi \\cdot "+D(r)+"^3 = "+piT(k))+" cm³.",
{ctx:"sphere-aire-vol",guide:[GS(M("r^2")+" = ? ("+M("4\\pi r^2 = "+piT(A))+")",r*r,M(D(A)+" : 4 = "+D(r*r))+"."),GS("Rayon ?",r,M(D(r))+" cm."),GS("Volume exact ?",k*Math.PI,M(piT(k))+" cm³.")],
traps:[TR(A*Math.PI*4/ 3,"Il faut d'abord retrouver le rayon à partir de l'aire."),TR(((4*(A/ 4)**3)/ 3)*Math.PI,"Prends la racine carrée : "+M("r^2 = "+D(r*r))+" donne "+M("r = "+D(r))+".")]});}
const[u,r]=pk([["mm",Math.sqrt(3)],["cm",2.3],["cm",4.1],["m",1.6],["cm",7.2],["mm",2.7]]),A=Math.round(4*Math.PI*r*r*10)/ 10,rr=Math.sqrt(A/(4*Math.PI)),V=(4/ 3)*Math.PI*rr**3;
return Qv("Une sphère a une aire de "+M(D(A)+"\\ \\text{"+u+"}^2")+". Calcule le volume de la boule (en "+u+"³, arrondi au dixième).",V,
M("r^2 = "+D(A)+" : (4\\pi) \\approx "+A2(rr*rr))+", "+M("r \\approx "+A2(rr))+" "+u+" (garder la valeur non arrondie) ; "+M("V = \\frac{4}{3}\\pi r^3 \\approx "+A1(V))+" "+u+"³.",
{ctx:"sphere-aire-vol2",round:0.1,guide:[GS(M("r^2 = A : (4\\pi)")+" ≈ ? (au centième)",rr*rr,M("\\approx "+A2(rr*rr))+".",0.01),GS("Rayon (au centième) ?",rr,M("\\approx "+A2(rr))+" "+u+".",0.01),GS("Volume (au dixième) ?",V,M("\\approx "+A1(V))+" "+u+"³.",0.1)],
traps:[TR((4/ 3)*Math.PI*(A/(4*Math.PI))**3,"Il faut la racine carrée : "+M("r = \\sqrt{A : (4\\pi)}")+"."),TR((4/ 3)*Math.PI*A**3,"Retrouve d'abord le rayon à partir de l'aire.")]});};

const agrandAire=()=>{const k=pk([2,3,4,5,0.5,10]),sol=pk(["d'un pavé droit","d'un cube","d'une pyramide","d'un cylindre"]),red=k<1,f=r6(k*k);
return Qv("On multiplie toutes les longueurs "+sol+" par "+M(D(k))+(red?" (réduction de moitié)":"")+". Par combien son aire totale est-elle multipliée ?",f,
"Une aire est un produit de deux longueurs : elle est multipliée par "+M(D(k)+"^2 = "+D(f))+" (le volume, lui, par "+M(D(k)+"^3 = "+D(r6(k**3)))+").",
{ctx:"agrand-aire",guide:[GS("Une aire contient combien de longueurs multipliées (exposant) ?",2,"Deux : l'aire est en unités²."),GS("Facteur "+M(D(k)+"^2")+" ?",f,M(D(f))+".")],
traps:[TR(k,"L'aire ne suit pas les longueurs : elle est multipliée par "+M("k^2")+"."),TR(r6(k**3),M("k^3")+" vaut pour le volume ; pour une aire, "+M("k^2")+"."),TR(2*k,M("k^2")+" n'est pas "+M("2k")+".")]});};
const agrandInv=()=>{const[k,e,sol,g]=pk([[3,3,"le volume d'une boule est multiplié","son rayon a-t-il été multiplié"],[2,3,"le volume d'un cube est multiplié","son arête a-t-elle été multipliée"],[4,2,"l'aire d'une sphère est multipliée","son rayon a-t-il été multiplié"],[5,3,"le volume d'une pyramide est multiplié","sa hauteur a-t-elle été multipliée"],[3,2,"l'aire totale d'un cube est multipliée","son arête a-t-elle été multipliée"],[4,3,"le volume d'une maquette est multiplié","chaque longueur a-t-elle été multipliée"]]),f=k**e;
return Qv("Lors d'un agrandissement, "+sol+" par "+M(f)+". Par combien "+g+" ?",k,
(e===3?"Un volume est multiplié par "+M("k^3")+" : "+M("k^3 = "+f)+", donc "+M("k = \\sqrt[3]{"+f+"} = "+k):"Une aire est multipliée par "+M("k^2")+" : "+M("k^2 = "+f)+", donc "+M("k = \\sqrt{"+f+"} = "+k))+".",
{ctx:"agrand-inverse",guide:[GS("Exposant de "+M("k")+" pour "+(e===3?"un volume":"une aire")+" ?",e,M(e)+"."),GS(M("k")+" = ?",k,M(k)+".")],
traps:[TR(f,"C'est le facteur "+(e===3?"du volume":"de l'aire")+" ; les longueurs sont multipliées par "+M(e===3?"\\sqrt[3]{"+f+"}":"\\sqrt{"+f+"}")+"."),TR(f/ e,"On ne divise pas par l'exposant : on prend la racine "+(e===3?"cubique":"carrée")+"."),TR(r6(Math.sqrt(f)),e===3?"Un volume : racine CUBIQUE.":"")]});};


const PYA=[[3,4,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[9,12,15],[12,9,15],[8,15,17],[15,8,17],[20,21,29]];
const aireVol=(full)=>()=>{const[s,h,a]=pk(PYA),c=2*s,u=c>=30?"m":"cm",At=c*c+2*c*a,Af=At-c*c,f1=Af/ 4,V=(c*c*h)/ 3;
const q="Une pyramide régulière à base carrée a un côté de base "+M("AB = "+c)+" "+u+" et une aire totale de "+M(D(At)+"\\ \\text{"+u+"}^2")+". "+M("S")+" est le sommet, "+M("O")+" le centre de la base et "+M("M")+" le milieu de "+M("[AB]")+". ";
const g0=[GS("Aire des quatre faces (aire totale − base) ?",Af,M(D(At)+" - "+D(c*c)+" = "+D(Af))+" "+u+"²."),GS("Aire d'une face ?",f1,M(D(Af)+" : 4 = "+D(f1))+" "+u+"²."),GS("Apothème "+M("a")+" ("+M(D(f1)+" = \\frac{"+c+" \\cdot a}{2}")+") ?",a,M("a = 2 \\cdot "+D(f1)+" : "+c+" = "+a)+" "+u+".")];
if(!full)return Qv(q+"Calcule l'apothème de la pyramide (en "+u+").",a,
"Faces : "+M(D(At)+" - "+D(c*c)+" = "+D(Af))+" ; une face : "+M(D(f1))+" = "+M("\\frac{"+c+" \\cdot a}{2}")+", donc "+M("a = "+a)+" "+u+".",
{ctx:"aire-apotheme",fig:fg("pyramid",c+" "+u,""),guide:g0,traps:[TR(At/(4*c),"Retire d'abord l'aire de la base, puis une face = base · hauteur ÷ 2."),TR(Af/(4*c),"L'aire d'un triangle est base · hauteur ÷ 2 : multiplie par 2."),TR(Af/ c,"Il y a 4 faces.")]});
return Qv(q+"Calcule le volume de la pyramide (en "+u+"³).",V,
"Faces : "+M(D(Af))+" ; une face "+M(D(f1))+", apothème "+M("a = "+a)+" ; "+M("OM = "+s)+", "+M("h^2 = "+a+"^2 - "+s+"^2 = "+h*h)+", "+M("h = "+h)+" ; "+M("V = \\frac{"+D(c*c)+" \\cdot "+h+"}{3} = "+D(V))+" "+u+"³.",
{ctx:"aire-volume",fig:fg("pyramid",c+" "+u,""),guide:g0.concat([GS("Hauteur "+M("h")+" (Pythagore avec "+M("OM = "+s)+") ?",h,M("\\sqrt{"+a*a+" - "+s*s+"} = "+h)+" "+u+"."),GS("Volume ?",V,M(D(V))+" "+u+"³.")]),
traps:[TR((c*c*a)/ 3,"L'apothème n'est pas la hauteur : Pythagore dans le triangle "+M("SOM")+"."),TR(c*c*h,"Une pyramide : on divise par 3."),TR((At*h)/ 3,"La base est le carré ("+D(c*c).replace(/\\text\{'\}/g,"'")+"), pas l'aire totale.")]});};
const PATT=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[12,5,13],[4,3,5]];
const patronPyr=(aire)=>()=>{const[s,a,e]=pk(PATT),c=2*s,Ap=c*c+2*c*a,obj=pk(["Pour fabriquer une pyramide régulière en carton, on dessine son patron","Le patron d'un emballage en forme de pyramide régulière","Le patron d'une lanterne en papier (pyramide régulière)"]);
const q=obj+" : un carré de "+U(c,"cm")+" de côté et quatre triangles isocèles dont les côtés égaux (arêtes latérales) mesurent "+U(e,"cm")+". ";
if(!aire)return Qv(q+"Calcule la hauteur d'un triangle du patron (l'apothème, en cm).",a,
"Dans un triangle du patron, la hauteur tombe au milieu de la base : triangle rectangle de côtés "+M(s)+" (demi-base) et "+M("a")+", d'hypoténuse "+M(e)+" : "+M("a = \\sqrt{"+e+"^2 - "+s+"^2} = "+a)+" cm.",
{ctx:"patron-apo",guide:[GS("Demi-base du triangle ?",s,M(c+" : 2 = "+s)+" cm."),GS(M("a^2 = "+e+"^2 - "+s+"^2")+" = ?",a*a,M(a*a)+"."),GS("Apothème ?",a,M(a)+" cm.")],
traps:[TR(Math.sqrt(e*e-c*c),"La hauteur d'un triangle isocèle coupe la base en son milieu : prends la demi-base "+s+"."),TR(Math.sqrt(e*e+s*s),"L'arête latérale est l'hypoténuse : on soustrait les carrés.")]});
return Qv(q+"Calcule l'aire totale du patron (en cm²).",Ap,
"Apothème : "+M("\\sqrt{"+e+"^2 - "+s+"^2} = "+a)+" cm ; patron : "+M(c+"^2 + 4 \\cdot \\frac{"+c+" \\cdot "+a+"}{2} = "+c*c+" + "+2*c*a+" = "+D(Ap))+" cm².",
{ctx:"patron-aire",guide:[GS("Apothème (hauteur d'un triangle) ?",a,M("\\sqrt{"+e*e+" - "+s*s+"} = "+a)+" cm."),GS("Aire des quatre triangles ?",2*c*a,M("4 \\cdot \\frac{"+c+" \\cdot "+a+"}{2} = "+2*c*a)+" cm²."),GS("Aire du patron (avec le carré) ?",Ap,M(D(Ap))+" cm².")],
traps:[TR(c*c+2*c*e,"La hauteur d'un triangle n'est pas l'arête latérale : calcule l'apothème (Pythagore)."),TR(2*c*a,"N'oublie pas le carré de la base."),TR(c*c+4*c*a,"Aire d'un triangle : base · hauteur ÷ 2.")]});};



const vaseBille=()=>{const D0=pk([10,12,8,14]),H=pk([10,12,15,9]),d=pk([6,8,7,5].filter((x)=>x<D0-1)),R0=D0/ 2,r=d/ 2;
const Vv=Math.PI*R0*R0*H,Vb=(4/ 3)*Math.PI*r**3;const eau=Math.floor((Vv-Vb-pk([40,60,90,120]))/ 50)*50;if(eau<0.35*Vv)return null;
const reste=Vv-eau-Vb,L=eau/ 1000;if(reste<20)return null;
return Qv("Un vase cylindrique de diamètre "+U(D0,"cm")+" et de hauteur "+U(H,"cm")+" contient "+U(L,"L")+" d'eau. On y plonge une bille de diamètre "+U(d,"cm")+", qui coule au fond. Quelle place reste libre dans le vase (en cm³, au centième) ? L'eau déborde-t-elle ?",reste,
"Vase : "+M("\\pi \\cdot "+R0+"^2 \\cdot "+H+" \\approx "+A2(Vv))+" cm³ ; bille : "+M("\\frac{4}{3}\\pi \\cdot "+D(r)+"^3 \\approx "+A2(Vb))+" cm³ ; eau : "+M(D(L)+"\\ \\text{L} = "+D(eau))+" cm³. Eau + bille "+M("\\approx "+A2(eau+Vb))+" cm³ ; "+M(A2(Vv)+" - "+A2(eau+Vb)+" \\approx "+A2(reste))+" cm³ de place libre : l'eau <b>ne déborde pas</b>.",
{ctx:"vase-bille",round:0.01,fig:fg("cylinder","d = "+D0,"h = "+H),guide:[GS("Volume du vase (cm³, au centième) ? Rayon "+R0+" cm.",Vv,M("\\approx "+A2(Vv))+" cm³.",0.01),GS("Volume de la bille (cm³, au centième) ? Rayon "+D(r).replace("{,}",",")+" cm.",Vb,M("\\approx "+A2(Vb))+" cm³.",0.01),GS("Volume de l'eau en cm³ ?",eau,M(D(L)+"\\ \\text{L} = "+D(eau))+" cm³ (1 L = 1'000 cm³)."),GS("Place libre : vase − (eau + bille) ?",reste,M("\\approx "+A2(reste))+" cm³ : il reste de la place, l'eau ne déborde pas.",0.01)],
traps:[TR(Math.PI*D0*D0*H-eau-Vb,"Le rayon du vase est "+R0+" cm (la moitié du diamètre)."),TR(Vv-eau-8*Vb,"Le rayon de la bille est "+D(r).replace("{,}",",")+" cm."),TR(Vv-L-Vb,"Convertis l'eau en cm³ : 1 L = 1'000 cm³."),TR(Vv-eau,"N'oublie pas la bille : elle prend aussi de la place."),TR(-reste,"Place libre = volume du vase MOINS (eau + bille).")]});};
const fq=(n,d)=>{const g=(x,y)=>(y?g(y,x%y):x),k=g(n,d);n/=k;d/=k;return d===1?String(n):"\\frac{"+n+"}{"+d+"}";};
const piF=(n,d)=>(n===d?"":fq(n,d))+"\\pi";
const cornetPct=(cone)=>()=>{const r=pk([2,3]),h=pk([8,9,10,11,12]),nc=r*r*h,nb=2*r**3,kc=nc/ 3,kb=nb/ 3,tot=(nc+nb)/ 3,p=(100*(cone?nc:nb))/(nc+nb);
return Qv("Un cornet de glace est formé d'un cône de diamètre "+U(2*r,"cm")+" et de hauteur "+U(h,"cm")+", surmonté d'une demi-boule de glace de même diamètre. Quel pourcentage du volume total "+(cone?"le cône":"la demi-boule")+" représente-t-"+(cone?"il":"elle")+" ? (en %, arrondi au centième)",p,
"Rayon "+M(r)+" cm. Cône : "+M("\\frac{\\pi \\cdot "+r+"^2 \\cdot "+h+"}{3} = "+piF(nc,3))+" ; demi-boule : "+M("\\frac{1}{2} \\cdot \\frac{4}{3}\\pi \\cdot "+r+"^3 = "+piF(nb,3))+" ; total "+M(piF(nc+nb,3))+" cm³ "+M("\\approx "+A2(tot*Math.PI))+" cm³ ; "+M("\\frac{"+piF(cone?nc:nb,3)+"}{"+piF(nc+nb,3)+"} \\cdot 100 \\approx "+A2(p))+" %.",
{ctx:"cornet-pct",round:0.01,fig:fg("iceCone","r = "+r,"h = "+h,r,h),guide:[GS("Volume du cône (nombre devant π, valeur exacte) ?",kc,M(piF(nc,3))+"."),GS("Volume de la demi-boule (nombre devant π) ?",kb,M(piF(nb,3))+"."),GS("Pourcentage (au centième) ?",p,M("\\approx "+A2(p))+" %.",0.01)],
traps:[TR(100-p,"C'est la part "+(cone?"de la demi-boule":"du cône")+"."),TR((100*(cone?nc:2*nb))/(nc+2*nb),"Une DEMI-boule : la moitié de "+M("\\frac{4}{3}\\pi r^3")+"."),TR((100*(cone?4*nc:nb))/(4*nc+nb),"Tu as pris le diamètre comme rayon pour le cône.")]});};


const boiteBalles=(pct)=>()=>{const n=pk([3,4,2]),[obj,r]=pk([["balles de tennis",3.3],["balles de tennis",3.2],["balles de ping-pong",2],["balles de golf",2.1],["balles de jonglage",3.5]]);
const pave=R.rand()<0.5,e=pk([0,0,1,1.5,2,2.5]),H=r6(2*n*r+e),Ab=pave?4*r*r:Math.PI*r*r,Vc=Ab*H,Vb=n*(4/ 3)*Math.PI*r**3,air=Vc-Vb;
const forme=pave?"Une boîte en forme de pavé à base carrée de côté "+U(r6(2*r),"cm"):"Une boîte cylindrique de rayon "+U(r,"cm");
const haut=e?" et de hauteur "+U(H,"cm")+" contient "+n+" "+obj+" de rayon "+U(r,"cm")+", empilées (il reste de la place au-dessus).":" contient exactement "+n+" "+obj+" de rayon "+U(r,"cm")+", empilées : la boîte a "+(pave?"pour côté le diamètre des balles":"le même rayon que les balles")+" et une hauteur de "+n+" diamètres.";
const vB=pave?M(D(r6(2*r))+"^2 \\cdot "+D(H)+" \\approx "+A2(Vc)):M("\\pi \\cdot "+D(r)+"^2 \\cdot "+D(H)+" \\approx "+A2(Vc));
const vBal=M(n+" \\cdot \\frac{4}{3}\\pi \\cdot "+D(r)+"^3 \\approx "+A2(Vb));
const gH=GS("Hauteur de la boîte ?",H,e?M(D(H))+" cm (donnée).":M(n+" \\cdot "+D(r6(2*r)))+" = "+M(D(H))+" cm."),gV=GS("Volume de la boîte (cm³, au centième) ?"+(pave?" C'est un pavé.":""),Vc,M("\\approx "+A2(Vc))+" cm³.",0.01);
const tH=e?null:TR(Ab*n*r-Vb,"La hauteur de la boîte est "+n+" DIAMÈTRES ("+D(H).replace("{,}",",")+" cm).");
const tF=TR(pave?Math.PI*r*r*H-Vb:4*r*r*H-Vb,pave?"La boîte est un pavé : base "+D(r6(2*r)).replace("{,}",",")+" · "+D(r6(2*r)).replace("{,}",",")+", pas un disque.":"La boîte est un cylindre : base "+M("\\pi r^2")+".");
if(pct){const p=(100*Vb)/ Vc,fin=!e&&!pave?" (toujours "+M("\\frac{2}{3}")+" pour un cylindre ajusté !)":!e?" (toujours "+M("\\frac{\\pi}{6}")+" pour un pavé ajusté)":"";
return Qv(forme+haut+" Quel pourcentage du volume de la boîte les balles occupent-elles ? (en %, arrondi au centième)",p,
"Boîte : "+vB+" cm³ ; balles : "+vBal+" cm³ ; "+M("\\frac{"+A2(Vb)+"}{"+A2(Vc)+"} \\cdot 100 \\approx "+A2(p))+" %"+fin+".",
{ctx:"balles-pct",round:0.01,guide:[...(e?[]:[gH]),gV,GS("Volume des balles (au centième) ?",Vb,M("\\approx "+A2(Vb))+" cm³.",0.01),GS("Pourcentage ?",p,M("\\approx "+A2(p))+" %.",0.01)],
traps:[TR(100-p,"C'est la part de l'air ; on demande celle des balles."),tH&&TR((100*Vb)/(Ab*n*r),"La hauteur de la boîte est "+n+" DIAMÈTRES."),TR(pave?(100*Vb)/(Math.PI*r*r*H):(100*Vb)/(4*r*r*H),"Regarde la forme de la boîte ("+(pave?"pavé":"cylindre")+")."),!(!e&&!pave)&&TR(200/ 3,"2/3, c'est seulement pour un cylindre ajusté aux balles : calcule les volumes.")]});}
return Qv(forme+haut+" Calcule le volume d'air qui reste dans la boîte (en cm³, arrondi au centième).",air,
"Boîte : "+vB+" cm³ ; balles : "+vBal+" cm³ ; air "+M("\\approx "+A2(air))+" cm³.",
{ctx:"boite-balles",round:0.01,guide:[...(e?[]:[gH]),gV,GS("Volume des "+n+" balles (au centième) ?",Vb,M("\\approx "+A2(Vb))+" cm³.",0.01),GS("Volume d'air ?",air,M("\\approx "+A2(air))+" cm³.",0.01)],
traps:[TR(Vc-Vb/ n,"Il y a "+n+" balles."),tH,tF,TR(Vb,"C'est le volume des balles ; on demande l'air qui reste.")]});};


const ISO1=[["h","V = \\pi r^2 h","du cylindre",[["h = \\frac{V}{\\pi r^2}",true,""],["h = V \\cdot \\pi r^2",false,"Pour isoler h, on DIVISE par "+M("\\pi r^2")+"."],["h = \\frac{\\pi r^2}{V}",false,"C'est l'inverse : "+M("V")+" doit être au numérateur."]],"on divise les deux membres par "+M("\\pi r^2")+"."],
["h","V = \\frac{A_{\\text{base}} \\cdot h}{3}","de la pyramide",[["h = \\frac{3V}{A_{\\text{base}}}",true,""],["h = \\frac{V}{3A_{\\text{base}}}",false,"On multiplie par 3 (on ne divise pas) : "+M("3V = A_{\\text{base}} \\cdot h")+"."],["h = 3V \\cdot A_{\\text{base}}",false,"Puis on divise par "+M("A_{\\text{base}}")+"."]],"on multiplie par 3, puis on divise par l'aire de la base."],
["h","V = \\frac{\\pi r^2 h}{3}","du cône",[["h = \\frac{3V}{\\pi r^2}",true,""],["h = \\frac{V}{3\\pi r^2}",false,"On multiplie par 3 : "+M("3V = \\pi r^2 h")+"."],["h = \\sqrt{\\frac{3V}{\\pi}}",false,"On cherche h (au premier degré) : pas de racine."]],"on multiplie par 3, puis on divise par "+M("\\pi r^2")+"."]];
const ISO2=[["r","V = \\frac{\\pi r^2 h}{3}","du cône",[["r = \\sqrt{\\frac{3V}{\\pi h}}",true,""],["r = \\frac{3V}{\\pi h}",false,"Tu as isolé "+M("r^2")+", pas "+M("r")+"."],["r = \\sqrt{\\frac{V}{3\\pi h}}",false,"On multiplie par 3 (on ne divise pas) : "+M("3V = \\pi r^2 h")+"."],["r = \\sqrt[3]{\\frac{3V}{\\pi h}}",false,M("r")+" est au carré : racine CARRÉE."]],"on multiplie par 3, on divise par "+M("\\pi h")+" (on obtient "+M("r^2")+"), puis on prend la racine carrée."],
["r","V = \\frac{4}{3}\\pi r^3","de la boule",[["r = \\sqrt[3]{\\frac{3V}{4\\pi}}",true,""],["r = \\sqrt{\\frac{3V}{4\\pi}}",false,M("r")+" est au cube : racine CUBIQUE."],["r = \\sqrt[3]{\\frac{4V}{3\\pi}}",false,"On multiplie par 3 et on divise par 4 : "+M("\\frac{3V}{4\\pi}")+"."],["r = \\frac{3V}{4\\pi}",false,"Tu as isolé "+M("r^3")+", pas "+M("r")+"."]],"on multiplie par 3, on divise par "+M("4\\pi")+" (on obtient "+M("r^3")+"), puis racine cubique."],
["r","V = \\pi r^2 h","du cylindre",[["r = \\sqrt{\\frac{V}{\\pi h}}",true,""],["r = \\frac{V}{\\pi h}",false,"Tu as isolé "+M("r^2")+", pas "+M("r")+"."],["r = \\sqrt{V \\cdot \\pi h}",false,"On DIVISE par "+M("\\pi h")+"."]],"on divise par "+M("\\pi h")+", puis racine carrée."]];
const isoler=(hard)=>()=>{const[x,f,sol,opts,why]=pk(hard?ISO2:ISO1);
return choose("Dans la formule du volume "+sol+", "+M(f)+", on isole "+M(x)+". Quelle expression est juste ?",mix(opts.map((o)=>[M(o[0]),o[1],o[2]])),why,{ctx:hard?"isoler-r":"isoler",
guide:[GS("Dans la formule, "+M(x)+" a quel exposant ?",x==="h"?1:/r\^3/.test(f)?3:2,x==="h"?"1 : pas de racine à prendre.":/r\^3/.test(f)?"3 : il faudra une racine cubique.":"2 : il faudra une racine carrée.")]});};
const cuveEau=()=>{const r=pk([2,1.5,2.5,1.2,3]),h=pk([3,2.4,1.85,2.6,1.5,0.95]),L=Math.round(Math.PI*r*r*h*1000),m3=L/ 1000,hh=m3/(Math.PI*r*r);
if(hh>4||hh<0.3)return null;
return Qv("Une cuve a la forme d'un cylindre de rayon "+U(r,"m")+". On y verse "+M(D(L)+"\\ \\text{L}")+" d'eau. À quelle hauteur l'eau arrive-t-elle ? (en m, arrondi au centimètre)",hh,
M(D(L)+"\\ \\text{L} = "+D(m3)+"\\ \\text{m}^3")+" ; base "+M("\\pi \\cdot "+D(r)+"^2 \\approx "+A2(Math.PI*r*r))+" m² ; "+M("h = \\frac{"+D(m3)+"}{\\pi \\cdot "+D(r)+"^2} \\approx "+A2(hh))+" m.",
{ctx:"cuve-eau",round:0.01,fig:fg("cylinder","r = "+D(r).replace("{,}",",")+" m","h = ?"),guide:[GS("Volume d'eau en m³ ?",m3,M(D(L)+"\\ \\text{L} = "+D(m3))+" m³ (1 m³ = 1'000 L)."),GS("Aire de la base (m², au centième) ?",Math.PI*r*r,M("\\approx "+A2(Math.PI*r*r))+" m².",0.01),GS("Hauteur (m, au centième) ?",hh,M("\\approx "+A2(hh))+" m.",0.01)],
traps:[TR(L/(Math.PI*r*r),"Convertis les litres en m³ (1 m³ = 1'000 L)."),TR(m3/(Math.PI*4*r*r),"Le rayon est "+D(r).replace("{,}",",")+" m (pas le diamètre)."),TR((3*m3)/(Math.PI*r*r),"Une cuve cylindrique : pas de division par 3.")]});};
const globe=()=>{const[Dg,H,k,m,nom]=pk([[23,23,9.8,9,"Le gros globe de cristal (Coupe du monde de ski)"],[20,16,8,6,"Un trophée"],[18,12,12.5,4,"Une lampe décorative"],[25,20,6.5,11,"Une sculpture de jardin"]]),R0=Dg/ 2,Vb=(4/ 3)*Math.PI*R0**3,Vc=Vb/ k,r=Math.sqrt(Vc/(Math.PI*H)),d=2*r;
return Qv(nom+" est formé d'un support cylindrique de "+U(H,"cm")+" de hauteur, surmonté d'une boule de "+U(Dg,"cm")+" de diamètre. Il pèse "+U(m,"kg")+". Le volume de la boule est environ "+D(k).replace("{,}",",")+" fois plus grand que celui du support. Détermine le diamètre du support cylindrique (en cm, arrondi au dixième).",d,
"Boule : "+M("r = "+D(R0))+", "+M("V = \\frac{4}{3}\\pi \\cdot "+D(R0)+"^3 \\approx "+A1(Vb))+" cm³ ; support : "+M(A1(Vb)+" : "+D(k)+" \\approx "+A1(Vc))+" cm³ ; "+M("\\pi r^2 \\cdot "+H+" \\approx "+A1(Vc))+" donne "+M("r \\approx "+A2(r))+" cm, diamètre "+M("\\approx "+A1(d))+" cm (la masse ne sert pas).",
{ctx:"globe",round:0.1,guide:[GS("Volume de la boule (cm³, au dixième) ?",Vb,M("\\approx "+A1(Vb))+" cm³.",0.1),GS("Volume du support (au dixième) ?",Vc,M("\\approx "+A1(Vc))+" cm³.",0.1),GS("Rayon du support (au centième) ?",r,M("r = \\sqrt{"+A1(Vc)+" : (\\pi \\cdot "+H+")} \\approx "+A2(r))+" cm.",0.01),GS("Diamètre (au dixième) ?",d,M("\\approx "+A1(d))+" cm.",0.1)],
traps:[TR(r,"On demande le diamètre : le double du rayon."),TR(2*Math.sqrt((Vb*k)/(Math.PI*H)),"Le support est "+D(k).replace("{,}",",")+" fois PLUS PETIT : on divise."),TR(2*Math.sqrt(((4/ 3)*Math.PI*Dg**3/ k)/(Math.PI*H)),"Le rayon de la boule est "+D(R0).replace("{,}",",")+" cm.")]});};


const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};
const L11={};



const SANS3=["vol","volcone","airepyr","volcomp","volmanq"];
const nofig=(f)=>()=>{const q=f();if(q){delete q.fig;q.q=String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/,"");}return q;};
const add=(id,lv,fns)=>{if(lv===3&&SANS3.includes(id))fns=fns.map(nofig);(L11[id]=L11[id]||{})[lv]=C11(()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q)return q;}return GEN[id](lv);});};
globalThis.D311=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);


const cylFig=()=>{const r=R.int(2,5),h=R.int(2,6),k=r*r*h;
return QPi("Calcule le volume de ce cylindre (longueurs en cm).",k,M("V = \\pi r^2 h = \\pi \\cdot "+r+"^2 \\cdot "+h+" = "+k+"\\pi")+" cm³.",
{ctx:"cyl-fig",fig:fg("cylinder","r = "+r,"h = "+h),guide:[GS("Aire de la base "+M("\\pi r^2")+" : le nombre devant "+M("\\pi")+" ?",r*r,M(r+"^2 = "+r*r)+"."),GS("Volume (avec "+M("\\pi")+") ?",k*Math.PI,M(k+"\\pi")+" cm³.")],
traps:[TR(2*r*h*Math.PI,M("\\pi r^2")+" : le rayon est au carré, pas multiplié par 2."),TR((k/ 3)*Math.PI,"Un cylindre n'est pas un cône : pas de division par 3.")]});};
const prismeBase=()=>{const A=pk([6,8,12,15,20,25,30]),h=R.int(3,9);
return Qv("Un prisme droit a une base d'aire "+U(A,"cm²")+" et une hauteur de "+U(h,"cm")+". Calcule son volume (en cm³).",A*h,M("V = A_{\\text{base}} \\cdot h = "+A+" \\cdot "+h+" = "+A*h)+" cm³.",
{ctx:"prisme-base",guide:[GS("Aire de la base · hauteur = ?",A*h,M(A*h)+" cm³.")],traps:[TR((A*h)/ 3,"Un prisme n'est pas une pyramide : pas de division par 3."),TR(A+h,"On multiplie l'aire de la base par la hauteur.")]});};
add("vol",1,[convCap(false),perspCyl,cylFig,prismeBase]);
add("vol",2,[convCap(true),old("vol",2,["trapeze"]),cylDiam,patronCyl,old("vol",3,["aireprisme"]),old("vol",2,["aquarium","bac"]),prismeTri,old("vol",2,["canette","verre","conserve"])]);
add("vol",3,[old("vol",3,["tuyau"]),cylDec,old("vol",3,["airecyl"]),old("vol",3,["aireprisme"]),bouteilles]);


const deuxCubes=()=>{const a=R.int(2,4),b=R.int(3,5);if(a===b)return null;const v=a**3+b**3;
return Qv("On empile deux cubes d'arêtes "+U(a,"cm")+" et "+U(b,"cm")+". Quel est le volume du solide (en cm³) ?",v,
M(a+"^3 + "+b+"^3 = "+a**3+" + "+b**3+" = "+v)+" cm³ : le volume d'un solide composé est la somme des volumes.",
{ctx:"deux-cubes",guide:[GS("Volume du cube de "+a+" cm ?",a**3,M(a+"^3 = "+a**3)+" cm³.")],traps:[TR(a*a*6+b*b*6,"C'est l'aire des faces ; on demande le volume."),TR((a+b)**3,"On additionne les volumes, pas les arêtes."),TR(3*a+3*b,a+"³ = "+a+" · "+a+" · "+a+", pas 3 · "+a+".")]});};
const paveCoin=()=>{const L=pk([5,6,8,10]),l=pk([4,5]),h=pk([3,4,5]),c=2,v=L*l*h-c**3;
return Qv("Dans un pavé de "+U(L,"cm")+" sur "+U(l,"cm")+" sur "+U(h,"cm")+", on découpe un cube de "+U(c,"cm")+" d'arête. Volume restant (en cm³) ?",v,
M(L+" \\cdot "+l+" \\cdot "+h+" - 2^3 = "+L*l*h+" - 8 = "+v)+" cm³.",
{ctx:"pave-coin",guide:[GS("Volume du pavé ?",L*l*h,M(L*l*h)+" cm³.")],traps:[TR(L*l*h-6,"Le cube retiré a un volume de "+M("2^3 = 8")+" cm³, pas 6."),TR(L*l*h+8,"On RETIRE le cube : on soustrait son volume.")]});};
const coneTiers=()=>{const V=pk([30,45,60,90,120,150]);
return Qv("Un cylindre de "+U(V,"cm³")+" est surmonté d'un cône de même base et de même hauteur. Volume du solide (en cm³) ?",V+V/ 3,
"Le cône a le tiers du volume du cylindre de même base et de même hauteur : "+M(V+" \\div 3 = "+V/ 3)+" cm³. Total : "+M(V+" + "+V/ 3+" = "+(V+V/ 3))+" cm³.",
{ctx:"cone-tiers",guide:[GS("Volume du cône (le tiers du cylindre) ?",V/ 3,M(V/ 3)+" cm³.")],traps:[TR(2*V,"Le cône n'a pas le même volume que le cylindre : il en a le tiers."),TR(V/ 3,"C'est le cône seul ; le solide comprend aussi le cylindre.")]});};
const faceTri=()=>{const c=pk([4,6,8,10,12]),a=R.int(5,12);
return Qv("Pyramide régulière à base carrée : côté de base "+U(c,"cm")+", apothème "+U(a,"cm")+". Aire d'une face triangulaire (en cm²) ?",c*a/ 2,
"Une face est un triangle de base "+c+" cm et de hauteur l'apothème "+a+" cm : "+M("\\frac{"+c+" \\cdot "+a+"}{2} = "+D(c*a/ 2))+" cm².",
{ctx:"face",guide:[GS("Base · hauteur (sans diviser) ?",c*a,M(c+" \\cdot "+a+" = "+c*a)+".")],traps:[TR(c*a,"Aire d'un triangle : on divise par 2."),TR(2*c*a,"On demande UNE face, pas les quatre.")]});};
const baseDonnee=()=>{const w=pk(["prisme","cylindre"]),A=pk([12,15,20,24]),h=R.int(3,9);if(A*h>100)return null;
return Qv("Un "+(w==="prisme"?"prisme droit":"récipient cylindrique")+" a une base d'aire "+U(A,"cm²")+" et un volume de "+U(A*h,"cm³")+". Quelle est sa hauteur (en cm) ?",h,
"Volume = aire de la base · hauteur, donc hauteur = "+M(A*h+" \\div "+A+" = "+h)+" cm.",
{ctx:"base-donnee",guide:[GS("Hauteur = volume ÷ aire de la base = ?",h,M(h)+" cm.")],traps:[TR(A*h*A,"On divise le volume par l'aire de la base."),TR(3*h,"Ce n'est pas une pyramide : pas de tiers ici.")]});};




const surFig=(f,re,txt)=>()=>{const q=f();if(!q||!q.fig||!re.test(q.q))return null;q.q=q.q.replace(re,txt);return q;};
const pyrBase=()=>{const[A,h]=pk([[12,5],[15,4],[18,5],[20,6],[24,5],[30,4],[36,5],[27,4],[21,4],[12,7]]),V=(A*h)/ 3;
return Qv("Une pyramide a une base d'aire "+U(A,"cm²")+" et une hauteur de "+U(h,"cm")+". Calcule son volume (en cm³).",V,M("V = \\frac{A_{\\text{base}} \\cdot h}{3} = \\frac{"+A+" \\cdot "+h+"}{3} = "+V)+" cm³.",
{ctx:"pyr-base",guide:[GS(M("A_{\\text{base}} \\cdot h")+" = ?",A*h,M(A+" \\cdot "+h+" = "+A*h)+"."),GS("Divisé par 3 : volume ?",V,M(V)+" cm³.")],traps:[TR(A*h,"Pour une pyramide, on divise par 3."),TR((A*h)/ 2,"C'est le tiers (pyramide), pas la moitié.")]});};
add("volcone",1,[surFig(old("volcone",1,["cone"]),/^Calcule le volume d'un cône de rayon .*? cm et de hauteur .*? cm/,"Longueurs en cm. Calcule le volume de ce cône"),
surFig(old("volcone",3,["sphere"]),/^Calcule l'aire d'une sphère de rayon .*? cm/,"Rayon en cm. Calcule l'aire de cette sphère"),
surFig(old("volcone",1,["boule"]),/^Calcule le volume d'une boule de rayon .*? cm/,"Rayon en cm. Calcule le volume de cette boule"),pyrBase]);
add("volcone",2,[old("volcone",1,["pyr"]),old("volcone",1,["revolution"]),old("volcone",1,["sphere-boule"]),old("volcone",1,["revol-diametre"]),pyrApo(false),old("volcone",2,["cornet","erreur"]),old("volcone",2,["demiboule"]),bouleDiam,old("volcone",2,["section-forme","section-rayon","generatrice"]),agrandAire,sphereAireVol(false),old("volcone",2,["pyrrect","pyrcube"])]);
add("volcone",3,[sphereAireVol(true),old("volcone",3,["conegen","rayon-depuis-g"]),coneApprox,old("volcone",3,["conr","cyl"],"k"),agrandInv,pyrApo(true),old("volcone",3,["coupe-axiale","section-distance"])]);


const faceFig=()=>{const c=pk([4,6,8,10,12]),a=R.int(5,12);
return Qv("Cette face d'une pyramide est un triangle (longueurs en cm). Calcule son aire (en cm²).",(c*a)/ 2,M("\\frac{"+c+" \\cdot "+a+"}{2} = "+D((c*a)/ 2))+" cm².",
{ctx:"face-fig",fig:fg("triangleFig",c+" cm",a+" cm"),guide:[GS("Base · hauteur, divisé par 2 ?",(c*a)/ 2,M(D((c*a)/ 2))+" cm².")],traps:[TR(c*a,"Aire d'un triangle : on divise par 2."),TR(c+a,"On multiplie la base par la hauteur.")]});};
const totLat=()=>{const c=R.int(3,8),a=R.int(4,12),Al=2*c*a,At=c*c+Al;
return Qv("Une pyramide à base carrée de "+U(c,"cm")+" de côté a une aire latérale de "+U(Al,"cm²")+". Calcule son aire totale (en cm²).",At,M("A_{\\text{tot}} = A_{\\text{base}} + A_{\\text{lat}} = "+c+"^2 + "+Al+" = "+c*c+" + "+Al+" = "+At)+" cm².",
{ctx:"tot-lat",guide:[GS("Aire de la base ("+M(c+"^2")+") ?",c*c,M(c*c)+" cm²."),GS("Aire totale ?",At,M(At)+" cm².")],traps:[TR(Al+4*c,"La base est un carré : son aire est "+M(c+"^2")+", pas son périmètre."),TR(Al,"L'aire totale comprend aussi la base.")]});};
add("airepyr",1,[faceTri,faceFig,old("airepyr",1,["lat"]),totLat]);
add("airepyr",2,[old("airepyr",1,["toit","tente"]),old("airepyr",1,["tot"]),patronPyr(false),old("airepyr",2,["lath"]),patronPyr(true),old("airepyr",2,["apo"])]);
add("airepyr",3,[aireVol(true),aireVol(false),old("airepyr",3,["louvre"]),old("airepyr",3,["ardoises"]),old("airepyr",3,["boite"]),old("airepyr",2,["arete"])]);
const paveCube=()=>{const L=pk([5,6,8,10]),l=pk([3,4,5]),h=pk([2,3,4]),c=pk([2,3]),v=L*l*h+c**3;
return Qv("Sur un pavé de "+U(L,"cm")+" sur "+U(l,"cm")+" sur "+U(h,"cm")+", on pose un cube de "+U(c,"cm")+" d'arête. Volume du solide (en cm³) ?",v,
M(L+" \\cdot "+l+" \\cdot "+h+" + "+c+"^3 = "+L*l*h+" + "+c**3+" = "+v)+" cm³ : on additionne les volumes.",
{ctx:"pave-cube",guide:[GS("Volume du pavé ?",L*l*h,M(L*l*h)+" cm³.")],traps:[TR(L*l*h+3*c,M(c+"^3 = "+c+" \\cdot "+c+" \\cdot "+c)+", pas "+M("3 \\cdot "+c)+"."),TR(L*l*h,"N'oublie pas le cube posé dessus.")]});};
add("volcomp",1,[deuxCubes,paveCoin,coneTiers,paveCube]);
add("volcomp",2,[old("volcomp",1,["cubepyr"]),old("volcomp",1,["maison"]),old("volcomp",1,["cylcone"]),old("volcomp",2,["silo","gelule"]),old("volcomp",2,["cubetrou"]),cornetPct(false)]);
add("volcomp",3,[old("volcomp",3,["glace","tente"]),old("volcomp",3,["decoupe"]),boiteBalles(true),cornetPct(true),vaseBille,boiteBalles(false)]);
add("volmanq",1,[baseDonnee,old("volmanq",1,["pave"]),old("volmanq",1,["cyl"]),isoler(false)]);
add("volmanq",2,[old("volmanq",1,["prisme"]),isoler(false),isoler(true),old("volmanq",2,["cone"]),old("volmanq",2,["boule"]),old("volmanq",3,["boite"]),old("volmanq",2,["pyr"])]);

const coneCylEgal=()=>{const r=pk([3,4,5,6]),hc=pk([2,2.5,3,4,5]),sens=R.rand()<0.5,hk=3*hc;
const q=sens?"Un cylindre de rayon "+U(r,"cm")+" et de hauteur "+U(hc,"cm")+" est rempli d'eau. On verse toute cette eau dans un cône (pointe en bas) de même rayon, qui se remplit exactement. Quelle est la hauteur du cône (en cm) ?"
:"Un cône de rayon "+U(r,"cm")+" et de hauteur "+U(hk,"cm")+" est rempli de sable. On verse tout ce sable dans un cylindre de même rayon. À quelle hauteur le sable arrive-t-il (en cm) ?";
const v=sens?hk:hc;
return Qv(q,v,"Mêmes volumes et même base : "+M("\\pi r^2 \\cdot h_{\\text{cyl}} = \\frac{1}{3}\\pi r^2 \\cdot h_{\\text{cône}}")+", donc "+M("h_{\\text{cône}} = 3 \\cdot h_{\\text{cyl}}")+" : "+(sens?M("3 \\cdot "+D(hc)+" = "+D(hk)):M(D(hk)+" \\div 3 = "+D(hc)))+" cm.",
{ctx:"cone-cyl-egal",guide:[GS("Volume du "+(sens?"cylindre":"cône")+" en fonction de "+M("\\pi")+" : combien de fois "+M("\\pi")+" ?",sens?r*r*hc:r*r*hk/ 3,M(sens?D(r)+"^2 \\cdot "+D(hc):"\\frac{1}{3} \\cdot "+D(r)+"^2 \\cdot "+D(hk)+" = "+D(r*r*hk/ 3))+"."),
GS("Hauteur cherchée (cm) ?",v,M(sens?"h = 3 \\cdot "+D(hc)+" = "+D(hk):"h = "+D(hk)+" \\div 3 = "+D(hc))+" cm.")],
traps:[TR(sens?hc:hk,"Le cône a le tiers du volume d'un cylindre de même base et même hauteur : les hauteurs ne sont pas égales."),TR(sens?hc/ 3:hk*3,"Dans quel sens ? Le cône doit être 3 fois plus haut que le cylindre pour contenir autant.")]});};
add("volmanq",3,[coneCylEgal,cuveEau,old("volmanq",3,["entonnoir"]),globe]);




const extremite3d=()=>{if(typeof REP3D==="undefined"||typeof TRX==="undefined")return null;const{fig,dims,T3}=REP3D,{QP,GP,TP}=TRX,r6=(v)=>Math.round(v*1e6)/ 1e6;const[a,b,c]=dims();

const F3=pk([["du dessus","z = "+c,[a/ 2,b/ 2,c],"x",0,a],["avant","x = "+a,[a,b/ 2,c/ 2],"y",1,b],["de droite","y = "+b,[a/ 2,b,c/ 2],"z",2,c]]);
const[fn,fl,K,ar,ax,L]=F3,t=R.int(1,L-1),pv=[0,0,0];pv[ax]=t;
const q=K.map((k,i)=>r6(2*k-pv[i]));
const tr=[[K,"Ça, c'est le centre K, le milieu de [PQ] ; Q est de l'autre côté de K, aussi loin que P."],[K.map((k,i)=>r6(k+pv[i])),"Q n'est pas la somme : K est la moyenne de P et de Q, donc \\(x_Q = 2 · x_K − x_P\\)."],[K.map((k)=>r6(2*k)),"Tu as doublé K, mais il faut encore enlever les coordonnées de P : \\(x_Q = 2 · x_K − x_P\\)."],[K.map((k,i)=>r6((k+pv[i])/ 2)),"Ça, c'est le milieu de [PK] ; on cherche le point Q dont K est le milieu."]]
.filter(([v])=>v.some((x,i)=>x!==q[i]));
return QP("Dans un repère de l'espace, un pavé droit a pour sommets "+M("O"+T3([0,0,0]))+" et, à l'opposé, "+M("F"+T3([a,b,c]))+" ; ses arêtes sont parallèles aux axes. "+M("K")+" est le centre de la face "+fn+" du pavé (dans le plan "+M(fl)+") et "+M("P")+" est le point de l'axe des "+M(ar)+" situé à "+M(t)+" unité"+(t>1?"s":"")+" de "+M("O")+", sur une arête du pavé. Le point "+M("Q")+" est tel que "+M("K")+" soit le milieu de "+M("[PQ]")+". Donne les coordonnées de "+M("Q")+" (« x ; y ; z »).",q,
"Centre de la face : "+M("K"+T3(K))+" (moyenne des coordonnées de deux sommets opposés de la face) ; "+M("P"+T3(pv))+". "+M("K")+" est la moyenne de "+M("P")+" et de "+M("Q")+", donc chaque coordonnée de "+M("Q")+" vaut "+M("2 \\cdot K - P")+" : "+M("Q"+T3(q))+" (hors du pavé).",
{ctx:"extremite",
hint:"Q est de l'autre côté de K, à la même distance que P : pour chaque coordonnée, 2 fois celle de K moins celle de P.",
guide:[GP("Coordonnées du centre "+M("K")+" de la face "+fn+" (plan "+M(fl)+") ?",K,M(T3(K))+"."),GP("Coordonnées de "+M("P")+" ?",pv,M(T3(pv))+"."),GP(M("Q = 2 \\cdot K - P")+", coordonnée par coordonnée ?",q,M(T3(q))+".")],
traps:tr.map(([v,m])=>TP(v,m))});};
const distCentre=()=>{const[a,b,c,d]=pk([[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[2,10,11,15],[4,8,8,12],[3,4,12,13]]),sh=R.rand()<0.5?[a,b,c]:[c,a,b];
const[x,y,z]=sh,T=(v)=>"("+v.map(D).join(" \\,;\\, ")+")";
return Qv("Dans un repère de l'espace, un pavé droit a pour sommets "+M("O(0 \\,;\\, 0 \\,;\\, 0)")+" et, à l'opposé, "+M("F"+T(sh))+" ; ses arêtes sont parallèles aux axes. À quelle distance de "+M("O")+" se trouve le centre "+M("M")+" du pavé ?",d/ 2,
"Le centre est le milieu de "+M("[OF]")+" : "+M("M"+T(sh.map((v)=>v/ 2)))+". "+M("OM = \\sqrt{"+sh.map((v)=>(Number.isInteger(v/ 2)?D(v/ 2):"("+D(v/ 2)+")")+"^2").join(" + ")+"} = "+D(d/ 2))+" (la moitié de "+M("OF = \\sqrt{"+x*x+" + "+y*y+" + "+z*z+"} = "+d)+").",
{ctx:"dist-centre",guide:[GS("Le centre "+M("M")+" est le milieu de la grande diagonale "+M("[OF]")+". Longueur "+M("OF")+" ?",d,M("\\sqrt{"+x+"^2 + "+y+"^2 + "+z+"^2} = \\sqrt{"+(d*d)+"} = "+d)+"."),GS("Distance "+M("OM")+" ?",d/ 2,M(d+" \\div 2 = "+D(d/ 2))+".")],
traps:[TR(d,"C'est la diagonale entière "+M("OF")+" : le centre est au milieu."),TR(x/ 2+y/ 2+z/ 2,"On n'additionne pas les coordonnées : distance = racine de la somme des carrés.")]});};
add("repere3d",1,[old("repere3d",1,["sommet"]),old("repere3d",1,["point-arete"]),old("repere3d",1,["volume"]),old("repere3d",2,["centre-face"])]);
add("repere3d",2,[old("repere3d",2,["centre"]),old("repere3d",2,["milieu-arete"]),old("repere3d",3,["pyramide-sommet"]),old("repere3d",3,["diag-face"])]);
add("repere3d",3,[extremite3d,nofig(old("repere3d",3,["diagonale"])),nofig(old("repere3d",3,["diag-face"])),distCentre]);






const HINT_VOL11=[
[/^(airecyl|aireprisme)$/,"Aire totale = les deux bases + la surface latérale (déroulée : un rectangle de longueur le périmètre de la base, de largeur la hauteur)."],
[/^patron-cyl(-inv)?$/,"La longueur du rectangle qui fait le tour du disque est son périmètre, 2πr."],
[/^conv-cap2?$/,"1 m³ = 1'000 dm³ = 1'000 L ; 1 dm³ = 1 L ; 1 cm³ = 1 mL."]];

const is11=(p)=>!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);
(globalThis.HINT_VAR_X=globalThis.HINT_VAR_X||{}).vol=HINT_VOL11.map(([r,h])=>[r,h,is11]);
const T11={
vol:[["Convertir volumes et contenances (1 dm³ = 1 L)",["conv-cap","conv-cap2","conv-bouteilles"]],["Volume d'un prisme droit (base rectangle, triangle, trapèze)",["prisme-base","aquarium","bac","trapeze","prisme-tri"]],["Volume d'un cylindre (le rayon, pas le diamètre ; exact puis approché)",["cyl-fig","canette","verre","conserve","cyl-diam","cyl-dec","tuyau"]],["Développement, perspective et aire totale (prisme, cylindre)",["persp-cyl","patron-cyl-mc","patron-cyl","patron-cyl-inv","aireprisme","airecyl"]]],
volcone:[["Reconnaître et décrire le cône et la sphère (révolution, sections)",["sphere-boule","revolution","revol-diametre","section-forme","section-rayon","section-distance","coupe-axiale"]],["Volume d'une pyramide (hauteur avec Pythagore)",["pyr-base","pyr","pyrrect","pyrcube","pyr-apotheme"]],["Volume d'un cône (rayon, génératrice)",["cone","cornet","erreur","conegen","generatrice","rayon-depuis-g","cone-approx"]],["Boule et sphère : volume, aire, de l'aire au volume",["boule","demiboule","sphere","boule-diam","sphere-aire-vol","sphere-aire-vol2"]],["Agrandissement et réduction (×k, ×k², ×k³)",["conr-k","cyl-k","agrand-aire","agrand-inverse"]]],
airepyr:[["Aire latérale (apothème donné)",["face","face-fig","lat","toit","tente"]],["Aire totale et patron (base + quatre triangles)",["tot-lat","tot","patron-apo","patron-aire"]],["Apothème avec Pythagore (hauteur ou arête)",["apo","lath","arete"]],["De l'aire totale à l'apothème, à la hauteur, au volume",["aire-apotheme","aire-volume"]],["Problèmes (toile, ardoises, Louvre, coût)",["louvre","ardoises","boite"]]],
volcomp:[["Additionner des volumes (solide surmonté, assemblé)",["pave-cube","deux-cubes","cone-tiers","cubepyr","maison","cylcone","silo","gelule","glace","tente"]],["Soustraire des volumes (trou, découpe, place libre)",["pave-coin","cubetrou","decoupe","boite-balles"]],["Comparer : débordement, pourcentage d'un volume",["vase-bille","cornet-pct","balles-pct"]]],
volmanq:[["Hauteur d'un prisme ou d'un cylindre (volume ÷ aire de la base)",["base-donnee","pave","cyl","prisme","boite","cuve-eau"]],["Rayon ou hauteur d'une pyramide, d'un cône, d'une boule",["pyr","cone","boule","entonnoir","globe","cone-cyl-egal"]],["Isoler une variable dans une formule de volume",["isoler","isoler-r"]]],
repere3d:[["Lire les coordonnées d'un point (sommet, point d'une arête)",["sommet","point-arete","pyramide-sommet"]],["Milieu d'une arête, centre d'une face, centre du pavé, autre extrémité",["milieu-arete","centre-face","centre","extremite"]],["Longueurs, diagonales et volume à partir des coordonnées",["volume","diagonale","diag-face","dist-centre"]]]};
const C11L={
vol:["Conversions, prisme, cylindre, perspective","Contenances, cylindre par le diamètre, patron, aire totale","Cylindre au centième, aires totales, bouteilles"],
volcone:["Cône, aire de la sphère, solides de révolution","Pyramide (aussi par l'apothème), boule (aussi par le diamètre), agrandissement","De l'aire au volume, cône au centième, ×k³"],
airepyr:["Aire d'une face, aire latérale, aire totale, apothème","Aire latérale et totale, patron, apothème par Pythagore","De l'aire totale au volume, problèmes"],
volcomp:["Deux volumes simples à additionner ou soustraire, part d'un volume en %","Solides composés, cube percé, silo, gélule, cornet","Glace, découpe, vase et bille, place libre, pourcentages d'un volume"],
volmanq:["Hauteur d'un pavé, d'un cylindre, d'une pyramide (aire de la base donnée) ; isoler h","Hauteur d'un prisme ; isoler h ; rayon d'un cône, d'une boule","Cuve, piscine, entonnoir, globe ; isoler r"],
repere3d:["Coordonnées d'un sommet, d'un point, centre d'une face, volume","Milieux et centres, sommet d'une pyramide","Distances dans l'espace, autre extrémité d'un segment"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}
})();

