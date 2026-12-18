
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));

const expKt=()=>{const k=pk([0.2,0.5,0.8,1.5,2]),neg=pk([true,false]),K=(neg?"-":"")+N(k)+"t",c=pk([1,2,3,5]);
return choose("On considère la fonction "+M("f")+" définie sur "+M("\\mathbb{R}")+" par "+M("f(t) = "+(c===1?"":c)+"\\mathrm{e}^{"+K+"}")+". Quelle affirmation est vraie ?",
sh([["La fonction "+M("f")+" est "+(neg?"décroissante":"croissante")+" sur "+M("\\mathbb{R}")+" et "+M("f(0) = "+c)+".",true],["La fonction "+M("f")+" est "+(neg?"croissante":"décroissante")+" sur "+M("\\mathbb{R}")+" et "+M("f(0) = "+c)+".",false,"Regarde le signe de "+M("f'(t) = "+(neg?"-":"")+D0(k*c).replace(",","{,}")+" e^{"+(neg?"-":"")+D0(k).replace(",","{,}")+"t}")+"."],["La fonction "+M("f")+" est "+(neg?"décroissante":"croissante")+" sur "+M("\\mathbb{R}")+" et "+M("f(0) = 0")+".",false,"e⁰ = 1."],["La courbe de "+M("f")+" coupe l'axe des abscisses.",false,"Une exponentielle est toujours strictement positive."]]),
M("f'(t) = "+(neg?"-":"")+N(r6(k*c))+"\\mathrm{e}^{"+K+"}")+" est "+(neg?"négative":"positive")+" (l'exponentielle est strictement positive) : "+M("f")+" est "+(neg?"décroissante":"croissante")+" ; "+M("f(0) = "+c+" \\times \\mathrm{e}^0 = "+c)+".","exp-kt",
[GR("Valeur de f(0) ?",c,M("\\mathrm{e}^0 = 1")+", donc "+M("f(0) = "+c)+".")]);};
const D0=(v)=>String(r6(v)).replace(".",",");
const modVal=()=>{const t=pk([["Une population de bactéries","N",pk([500,800,1200]),pk([0.1,0.2,0.3]),"h","heures","bactéries"],["La masse d'un échantillon radioactif","m",pk([200,400,50]),-pk([0.05,0.1,0.2]),"ans","ans","grammes"],["L'écart de température entre un café et la pièce","T",pk([60,70,80]),-pk([0.1,0.15,0.2]),"min","minutes","degrés"]]),
[lab,X,x0,k,u,uu,unit]=t,tt=pk([2,3,5,8]),v=x0*Math.exp(k*tt);
return VR(lab+" est modélisée par "+M(X+"(t) = "+x0+"\\,\\mathrm{e}^{"+N(k)+"t}")+", "+M("t")+" en "+uu+". Calcule "+M(X+"("+tt+")")+" (en "+unit+", arrondi à l'unité).",v,1,M(X+"("+tt+") = "+x0+"\\,\\mathrm{e}^{"+N(r6(k*tt))+"} \\approx "+N(Math.round(v)))+".","modele-valeur",
[GR("Exposant k × t ?",r6(k*tt),M(N(k)+" \\times "+tt+" = "+N(r6(k*tt)))+".")],[TR(Math.round(x0*(1+k*tt)),"On calcule \\(e^{kt}\\) à la calculatrice, pas 1 + kt."),TR(Math.round(x0*Math.exp(k)*tt),"L'exposant est k × t.")]);};
own("expfn",{1:[old("expfn",1,["puissance"]),old("expfn",1,["equation"]),old("expfn",1,["produit","quotient"]),expKt],
2:[old("expfn",2,["simplifier"]),old("expfn",2,["inequation"]),old("expfn",2,["puissance-x"]),old("expfn",2,["equation-2"]),old("expfn",3,["signe-produit"])],
3:[old("expfn",3,["signe-produit"]),old("expfn",3,["equation-carre"]),old("expfn",3,["refroidissement"]),old("expfn",2,["inequation"]),old("expfn",2,["simplifier"])]},
[["Propriétés algébriques : produit, quotient, puissance",["puissance","produit","quotient","simplifier","puissance-x"]],["Équations et inéquations (e^a = e^b)",["equation","inequation","equation-2","equation-carre"]],["Signe, sens de variation, modèles",["signe-produit","refroidissement","exp-kt"]]],
["eᵃ × eᵇ, (eᵃ)ⁿ, quotient, e^(ax + b) = e^c, sens de variation de e^(kt)","Simplifier, inéquation, (eˣ)ⁿ, équation, signe d'un produit","Signe d'un produit, équation en e^(2x), refroidissement, inéquation"]);
own("expderiv",{1:[old("expderiv",1,["somme"]),old("expderiv",1,["valeur-0"]),old("expderiv",1,["eax"]),modVal,old("expderiv",2,["tangente-0"])],
2:[old("expderiv",2,["minimum"]),old("expderiv",2,["produit"]),old("expderiv",2,["tangente-0"]),old("expderiv",3,["decroissance-radioactif","decroissance-cafe"]),modVal],
3:[old("expderiv",3,["extremums-trinome"]),old("expderiv",3,["maximum-x","maximum-valeur"]),old("expderiv",3,["decroissance-medicament"]),old("expderiv",3,["decroissance-radioactif","decroissance-cafe"]),old("expderiv",2,["produit"])]},
[["Dériver e^(ax + b), une somme, un produit",["somme","eax","valeur-0","produit"]],["Tangente, extremum",["tangente-0","minimum","maximum-x","maximum-valeur","extremums-trinome"]],["Modéliser une croissance ou décroissance exponentielle",["modele-valeur","decroissance-medicament","decroissance-radioactif","decroissance-cafe"]]],
["Dérivée de e^(ax) et d'une somme, f'(0), valeur d'un modèle exponentiel, tangente en 0","Minimum, dérivée d'un produit, tangente en 0, décroissance exponentielle, modèle","Extremums de (x² + bx + c)eˣ, maximum, médicament, décroissance radioactive"]);


own("trigrad",{1:[old("trigrad",1,["rad-deg","deg-rad"]),old("trigrad",1,["point"]),old("trigrad",1,["valeur-sin","valeur-cos"]),old("trigrad",2,["associe-cos","associe-sin"])],
2:[old("trigrad",2,["associe-sin","associe-cos"]),old("trigrad",2,["pythagore-sin","pythagore-cos"]),old("trigrad",2,["mesure-principale"]),old("trigrad",3,["lecture-cos","lecture-sin"])],
3:[old("trigrad",3,["associe-quadrant"]),old("trigrad",3,["lecture-cos","lecture-sin"]),old("trigrad",3,["somme"]),old("trigrad",2,["mesure-principale"]),old("trigrad",2,["pythagore-sin","pythagore-cos"])]},
[["Radians, placer un point sur le cercle trigonométrique",["rad-deg","deg-rad","point","mesure-principale"]],["Valeurs remarquables de cos et sin",["valeur-sin","valeur-cos","lecture-cos","lecture-sin","somme"]],["Angles associés ; cos² + sin² = 1",["associe-sin","associe-cos","associe-quadrant","pythagore-sin","pythagore-cos"]]],
["Degrés ↔ radians, placer un point, valeurs remarquables, angle associé","Angles associés, cos² + sin² = 1, mesure principale, lecture sur le cercle","Angle associé dans un autre quart, lecture sur le cercle, somme de valeurs remarquables"]);


own("pscal",{1:[old("pscal",1,["coordonnees"]),old("pscal",1,["orthogonal"]),old("pscal",1,["norme-angle"]),old("pscal",2,["projection"])],
2:[old("pscal",2,["projection"]),old("pscal",2,["cosinus"]),old("pscal",2,["polarisation"]),old("pscal",2,["al-kashi"]),old("pscal",1,["orthogonal"])],
3:[old("pscal",3,["norme-somme"]),old("pscal",3,["developper"]),old("pscal",3,["projete"]),old("pscal",2,["al-kashi"]),old("pscal",2,["cosinus"])]},
[["Produit scalaire : coordonnées, normes et angle",["coordonnees","norme-angle","cosinus"]],["Projection orthogonale",["projection","projete"]],["Orthogonalité",["orthogonal"]],["Normes : ‖u + v‖², Al-Kashi, développer",["polarisation","al-kashi","norme-somme","developper"]]],
["Produit scalaire en coordonnées, orthogonalité, avec normes et angle, par projection","Projection, angle par le cosinus, polarisation, Al-Kashi, orthogonalité","‖u + v‖², développer, projeté orthogonal, Al-Kashi, angle"]);
own("droitenorm",{1:[old("droitenorm",1,["normal-c","normal-m"]),old("droitenorm",1,["directeur"]),old("droitenorm",2,["mediatrice"]),old("droitenorm",3,["projete"])],
2:[old("droitenorm",2,["perpendiculaire"]),old("droitenorm",2,["tangente-cercle"]),old("droitenorm",2,["mediatrice"]),old("droitenorm",3,["projete"])],
3:[old("droitenorm",3,["projete"]),old("droitenorm",3,["projete-directeur"]),old("droitenorm",3,["hauteur"]),old("droitenorm",2,["tangente-cercle"]),old("droitenorm",2,["perpendiculaire"])]},
[["Vecteur normal : équation cartésienne, perpendiculaire",["normal-c","normal-m","directeur","perpendiculaire"]],["Médiatrice, hauteur, tangente à un cercle",["tangente-cercle","mediatrice","hauteur"]],["Projeté orthogonal d'un point sur une droite",["projete","projete-directeur"]]],
["Équation par un point et un vecteur normal, vecteur directeur, médiatrice, projeté","Perpendiculaire, tangente à un cercle, médiatrice, projeté orthogonal","Projeté orthogonal (vecteur normal ou directeur), hauteur, tangente à un cercle"]);

const bx=(v,x)=>(v>0?"("+x+" - "+v+")":"("+x+" + "+-v+")");
const cRed=(a,b,k)=>bx(a,"x")+"^2 + "+bx(b,"y")+"^2 = "+k;
const ab=()=>{const a=R.nz(-6,6),b=R.nz(-6,6);return a===b||a===-b?null:[a,b];};
const lin2=(p,v)=>(p?(p<0?" - ":" + ")+(Math.abs(p)===1?"":Math.abs(p))+v:"");
const cDev=(a,b,c)=>"x^2 + y^2"+lin2(-2*a,"x")+lin2(-2*b,"y")+(c?sg(c):"")+" = 0";
const cRayon=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(2,9);
return V("Quel est le rayon du cercle d'équation "+M(cRed(a,b,r*r))+" ?",r,"L'équation est de la forme "+M("(x - a)^2 + (y - b)^2 = r^2")+" avec "+M("r^2 = "+r*r)+", donc "+M("r = "+r)+".","cercle-rayon",
[GR("Que vaut r² ?",r*r,M("r^2 = "+r*r)+".")],[TR(r*r,"Le membre de droite est r², pas r : prends la racine carrée.")]);};
const cCentre=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(2,8);
return VP("Donne les coordonnées du centre du cercle d'équation "+M(cRed(a,b,r*r))+". Réponds « x ; y ».",[a,b],M(bx(a,"x")+" = (x - ("+a+"))")+" : le centre est "+M("\\Omega("+a+" \\,;\\, "+b+")")+".","cercle-centre",
[GR("Abscisse du centre ?",a,M(a)+".")],[{spec:{kind:"pair",values:[-a,-b]},m:"(x − a)² : l'abscisse du centre est a ; avec (x + 3)², a = −3."}]);};
const cEq=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(2,9);
return V("Le cercle de centre "+M("\\Omega("+a+" \\,;\\, "+b+")")+" et de rayon "+M(r)+" a pour équation "+M(bx(a,"x")+"^2 + "+bx(b,"y")+"^2 = k")+". Que vaut "+M("k")+" ?",r*r,"Un point "+M("M(x \\,;\\, y)")+" est sur le cercle si "+M("\\Omega M^2 = r^2")+" : "+M("k = "+r+"^2 = "+r*r)+".","cercle-eq",
[GR("Rayon au carré ?",r*r,M(r*r)+".")],[TR(r,"L'équation fait intervenir \\(r^2\\), pas r."),TR(2*r,"\\(r^2 = r \\times r\\), pas \\(2r\\).")]);};
const cPasse=(lv)=>()=>{const p=ab();if(!p)return null;const[a,b]=p,dx=R.nz(-6,6),dy=R.nz(-6,6),k=dx*dx+dy*dy,mx=a+dx,my=b+dy;
return V("Le cercle de centre "+M("\\Omega("+a+" \\,;\\, "+b+")")+" passe par "+M("A("+mx+" \\,;\\, "+my+")")+". Son équation est "+M(bx(a,"x")+"^2 + "+bx(b,"y")+"^2 = k")+". Que vaut "+M("k")+" ?",k,M("k = \\Omega A^2 = ("+mx+" - "+NP(a)+")^2 + ("+my+" - "+NP(b)+")^2 = "+dx*dx+" + "+dy*dy+" = "+k)+".","cercle-passe",
[GR(M("x_A - x_Ω")+" ?",dx,M(dx)+"."),GR(M("y_A - y_Ω")+" ?",dy,M(dy)+"."),GR(M("k = \\Omega A^2")+" ?",k,M(k)+".")],[TR(Math.abs(dx)+Math.abs(dy),"On additionne les CARRÉS des écarts."),TR(Math.sqrt(k),"k est le carré du rayon.")]);};
const cDevR=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(2,7),c=a*a+b*b-r*r;if(!c)return null;
return V("Montre que l'équation "+M(cDev(a,b,c))+" est celle d'un cercle, puis donne son rayon.",r,"On complète les carrés : "+M("(x "+(a>0?"- "+a:"+ "+-a)+")^2 - "+a*a+" + (y "+(b>0?"- "+b:"+ "+-b)+")^2 - "+b*b+sg(c)+" = 0")+", soit "+M(cRed(a,b,r*r))+" : rayon "+M(r)+".","cercle-dev",
[GR("Abscisse du centre (moitié du coefficient de x, changé de signe) ?",a,M(a)+"."),GR("Ordonnée du centre ?",b,M(b)+"."),GR("r² = a² + b² − c ?",r*r,M(a*a+" + "+b*b+" - "+NP(c)+" = "+r*r)+".")],[TR(r*r,"On demande le rayon, pas son carré.")]);};
const cDevC=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(2,7),c=a*a+b*b-r*r;if(!c)return null;
return VP("L'équation "+M(cDev(a,b,c))+" est celle d'un cercle. Donne les coordonnées de son centre. Réponds « x ; y ».",[a,b],M("x^2"+lin2(-2*a,"x")+" = (x "+(a>0?"- "+a:"+ "+-a)+")^2 - "+a*a)+" et de même pour "+M("y")+" : centre "+M("\\Omega("+a+" \\,;\\, "+b+")")+".","cercle-dev-centre",
[GR("Abscisse du centre ?",a,M(a)+".")],[{spec:{kind:"pair",values:[-2*a,-2*b]},m:"Le coefficient de x vaut −2a : divise par −2."},{spec:{kind:"pair",values:[-a,-b]},m:"Attention au signe : x² − 2ax = (x − a)² − a²."}]);};
const cDiam=()=>{const x1=ri(-6,4),y1=ri(-6,4),dx=2*R.nz(-4,4),dy=2*R.nz(-4,4),x2=x1+dx,y2=y1+dy,k=(dx*dx+dy*dy)/ 4,a=x1+dx/ 2,b=y1+dy/ 2;if(!a||!b)return null;
return V("Le cercle de diamètre "+M("[AB]")+", avec "+M("A("+x1+" \\,;\\, "+y1+")")+" et "+M("B("+x2+" \\,;\\, "+y2+")")+", a pour équation "+M(bx(a,"x")+"^2 + "+bx(b,"y")+"^2 = k")+". Que vaut "+M("k")+" ?",k,"Le centre est le milieu "+M("\\Omega("+a+" \\,;\\, "+b+")")+" de "+M("[AB]")+" et "+M("r^2 = \\left(\\frac{AB}{2}\\right)^2 = \\frac{"+(dx*dx+dy*dy)+"}{4} = "+k)+".","cercle-diametre",
[GR(M("AB^2")+" ?",dx*dx+dy*dy,M(dx*dx+" + "+dy*dy+" = "+(dx*dx+dy*dy))+"."),GR(M("r^2 = \\frac{AB^2}{4}")+" ?",k,M(k)+".")],[TR(dx*dx+dy*dy,"\\(AB\\) est le diamètre : le rayon est \\(\\frac{AB}{2}\\), donc \\(r^2 = \\frac{AB^2}{4}\\)."),TR((dx*dx+dy*dy)/ 2,"\\(r^2 = \\left(\\frac{AB}{2}\\right)^2 = \\frac{AB^2}{4}\\).")]);};
const TRIP=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]];
const cInter=(lv)=>()=>{const[b0,d,r]=pk(TRIP),a=R.nz(-5,5),b=pk([b0,-b0]),yk=lv===3?R.nz(-3,3):0,B=b+yk;
const xs=[a-d,a+d];
return VS("Détermine les abscisses des points d'intersection du cercle "+M(cRed(a,B,r*r))+" et de "+(yk?"la droite d'équation "+M("y = "+yk):"l'axe des abscisses")+" (sépare par « ; »).",xs,"On remplace "+M("y")+" par "+M(yk)+" : "+M(bx(a,"x")+"^2 + "+NP(yk-B)+"^2 = "+r*r)+", soit "+M(bx(a,"x")+"^2 = "+d*d)+" : "+M("x = "+a+" - "+d)+" ou "+M("x = "+a+" + "+d)+".",lv===3?"cercle-droite":"cercle-axe",
[GR("Valeur de (x − a)² après avoir remplacé y ?",d*d,M(r*r+" - "+(yk-B)*(yk-B)+" = "+d*d)+".")]);};
const cNature=()=>{const p=ab();if(!p)return null;const[a,b]=p,t=ri(0,2),r2=t===0?ri(4,30):t===1?0:-ri(1,9),c=a*a+b*b-r2;if(!c)return null;
return choose("Que représente, dans un repère orthonormé, l'ensemble des points "+M("M(x \\,;\\, y)")+" tels que "+M(cDev(a,b,c))+" ?",[["un cercle",t===0,"Complète les carrés : le membre de droite est-il positif ?"],["un seul point",t===1,"Le membre de droite après complétion n'est pas nul."],["l'ensemble vide",t===2,"Complète les carrés et regarde le signe du membre de droite."]],
"On complète les carrés : "+M(cRed(a,b,r2))+(t===0?" : cercle de centre "+M("("+a+" \\,;\\, "+b+")")+" et de rayon "+M("\\sqrt{"+r2+"}")+".":t===1?" : seul le point "+M("("+a+" \\,;\\, "+b+")")+" convient.":" : une somme de carrés ne peut pas être négative, aucun point."),"cercle-nature",
[GR("Membre de droite après complétion des carrés ?",r2,M(a*a+" + "+b*b+" - "+NP(c)+" = "+r2)+".")]);};
const cPos=()=>{const p=ab();if(!p)return null;const[a,b]=p,r=ri(3,7),dx=R.nz(-6,6),dy=R.nz(-6,6),d2=dx*dx+dy*dy,R2=r*r;if(Math.abs(d2-R2)>12)return null;
return choose("Le point "+M("M("+(a+dx)+" \\,;\\, "+(b+dy)+")")+" est-il à l'intérieur, sur ou à l'extérieur du cercle "+M(cRed(a,b,R2))+" ?",[["à l'intérieur",d2<R2,"Compare \\(\\Omega M^2\\) et \\(r^2\\)."],["sur le cercle",d2===R2,"ΩM² n'est pas égal à \\(r^2\\)."],["à l'extérieur",d2>R2,"Compare \\(\\Omega M^2\\) et \\(r^2\\)."]],
M("\\Omega M^2 = "+NP(dx)+"^2 + "+NP(dy)+"^2 = "+d2)+(d2<R2?" < ":d2===R2?" = ":" > ")+M(R2)+" : "+(d2<R2?"à l'intérieur":d2===R2?"sur le cercle":"à l'extérieur")+".","cercle-position",
[GR(M("\\Omega M^2")+" ?",d2,M(d2)+".")]);};
own("cercle",{1:[cRayon,cCentre,cEq,cPasse(1),cDiam,cPos],
2:[cDevR,cDevC,cPasse(2),cDiam,cPos],
3:[cInter(2),cInter(3),cNature,cDevR,cPos,cDiam]},
[["Lire le centre et le rayon (équation réduite)",["cercle-rayon","cercle-centre"]],["Écrire l'équation d'un cercle (centre, rayon, point, diamètre)",["cercle-eq","cercle-passe","cercle-diametre"]],["Reconnaître une équation de cercle (compléter les carrés)",["cercle-dev","cercle-dev-centre","cercle-nature"]],["Utiliser l'équation : position d'un point, intersection avec une droite",["cercle-position","cercle-droite","cercle-axe"]]],
["Rayon et centre lus, équation à partir du centre et du rayon, d'un point, d'un diamètre","Compléter les carrés (centre, rayon), point du cercle, diamètre, position d'un point","Intersection avec une droite parallèle à l'axe des abscisses, nature de l'ensemble, compléter les carrés"]);

Object.assign(FRCH11,{expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

