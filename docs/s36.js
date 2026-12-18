

(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>+(+v).toFixed(6);
const N=(v)=>String(r6(v)).replace(".","{,}");
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.radical?{radical:true}:{},o.pi?{pi:true}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx};if(o.fig)x.fig=o.fig;if(o.canon)x.canon=o.canon;if(o.hint)x.hint=o.hint;return x;};
const TR=TRAP;
const P=(q,parts,hints,sol,fig)=>({fig,q,parts:parts.map(([label,value])=>({label,spec:{kind:"value",value}})),hints,sol});
const RS=(k,m)=>M((k===1?"":k)+"\\sqrt{"+m+"}");
const RC=(k,m)=>(k===1?"":k)+"√"+m;
const EXA=" (valeur exacte, touche √)";


const EU={
1:[
()=>{const[p,q]=pk([[1,4],[2,8],[4,9],[3,12],[1,9],[4,16],[9,16]]),h=Math.sqrt(p*q);
return Qv("Dans un triangle rectangle, la hauteur issue de l'angle droit découpe l'hypoténuse en segments de "+M(p)+" cm et "+M(q)+" cm. Calcule la hauteur (en cm).",h,"Théorème de la hauteur : "+M("h^2 = p \\cdot q = "+p*q)+", donc "+M("h = "+h)+" cm.",
{ctx:"hauteur",fig:GF.altitude(p,q,{lp:p+" cm",lq:q+" cm",lh:"h = ?"}),guide:[GS(M("h^2 = p \\cdot q")+" = ?",p*q,M(p*q)+"."),GS(M("h")+" = ?",h,M(h)+" cm.")],traps:[TR((p+q)/ 2,"C'est \\(h^2 = p \\cdot q\\) (produit), pas la moyenne."),TR(p*q,"N'oublie pas la racine.")]});},
()=>{const[p,c]=pk([[4,9],[2,8],[1,9],[9,16],[4,25],[3,12]]),a=Math.sqrt(p*c);
return Qv("Un triangle est rectangle en "+M("C")+", d'hypoténuse "+M("c = "+c)+" cm. La projection de la cathète "+M("a")+" sur l'hypoténuse mesure "+M(p)+" cm. Calcule "+M("a")+" (en cm).",a,"Théorème d'Euclide : "+M("a^2 = p \\cdot c = "+p*c)+", "+M("a = "+a)+" cm.",
{ctx:"cathete",fig:GF.altitude(p,c-p,{lp:p+" cm",lq:"",lh:"",lc:"c = "+c+" cm",la:"a = ?"}),guide:[GS(M("a^2 = p \\cdot c")+" = ?",p*c,M(p*c)+"."),GS(M("a")+" = ?",a,M(a)+" cm.")],traps:[TR(Math.sqrt(p*(c-p)),"Euclide : \\(a^2 = p \\cdot c\\) (hypoténuse entière), pas \\(p \\cdot q\\)."),TR(p*c,"N'oublie pas la racine.")]});},
()=>{const[a,c]=pk([[6,9],[6,12],[10,20],[12,16],[15,25],[8,16]]),p=(a*a)/ c;
return Qv("Un triangle rectangle a une hypoténuse de "+M(c)+" cm et une cathète "+M("a = "+a)+" cm. Calcule la projection "+M("p")+" de "+M("a")+" sur l'hypoténuse (en cm).",p,M("a^2 = p \\cdot c")+" : "+M("p = \\frac{"+a*a+"}{"+c+"} = "+N(p))+" cm.",
{ctx:"projection",fig:GF.altitude(p,c-p,{lp:"p = ?",lq:"",lh:"",la:"a = "+a+" cm",lc:"c = "+c+" cm"}),guide:[GS(M("a^2")+" = ?",a*a,M(a*a)+"."),GS(M("p = a^2 : c")+" = ?",p,M(N(p))+" cm.")],traps:[TR(a*a*c,"On divise \\(a^2\\) par \\(c\\)."),TR(c-a,"La projection n'est pas une différence de longueurs.")]});},
],
2:[
()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),h=(a*b)/ c;
return Qv("Un triangle rectangle a des cathètes de "+M(a)+" cm et "+M(b)+" cm. Calcule la hauteur relative à l'hypoténuse (en cm, valeur exacte).",h,M("c = "+c)+" ; aire "+M("\\frac{a \\cdot b}{2} = \\frac{c \\cdot h}{2}")+", donc "+M("h = \\frac{"+a*b+"}{"+c+"} = "+N(h))+" cm.",
{ctx:"h-aire",fig:GF.altitude((a*a)/ c,(b*b)/ c,{lp:"",lq:"",lh:"h = ?",la:a+" cm",lb:b+" cm"}),guide:[GS("Hypoténuse "+M("c")+" ?",c,M(c)+" cm."),GS(M("h = \\frac{a \\cdot b}{c}")+" ?",h,M(N(h))+" cm.")],traps:[TR((a+b)/ 2,"Utilise l'aire : \\(a \\cdot b = c \\cdot h\\)."),TR(a*b,"Divise par l'hypoténuse.")]});},
()=>{const[h,p]=pk([[6,4],[6,3],[12,9],[8,4],[10,5],[12,8]]),q=(h*h)/ p;
return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure "+M(h)+" cm et l'un des segments de l'hypoténuse "+M(p)+" cm. Calcule l'autre segment (en cm).",q,M("h^2 = p \\cdot q")+" : "+M("q = \\frac{"+h*h+"}{"+p+"} = "+N(q))+" cm.",
{ctx:"segment",fig:GF.altitude(p,q,{lp:p+" cm",lq:"?",lh:"h = "+h+" cm"}),guide:[GS(M("h^2")+" ?",h*h,M(h*h)+"."),GS(M("q = h^2 : p")+" ?",q,M(N(q))+" cm.")],traps:[TR(h-p,"Ce n'est pas une différence : \\(h^2 = p \\cdot q\\)."),TR(h*h*p,"On divise \\(h^2\\) par \\(p\\).")]});},
()=>{const[a,p]=pk([[6,4],[10,5],[12,8],[15,9],[20,16]]),c=(a*a)/ p;
return Qv("Dans un triangle rectangle, une cathète mesure "+M(a)+" cm et sa projection sur l'hypoténuse "+M(p)+" cm. Calcule l'hypoténuse (en cm).",c,M("a^2 = p \\cdot c")+" : "+M("c = \\frac{"+a*a+"}{"+p+"} = "+N(c))+" cm.",
{ctx:"hypotenuse",fig:GF.altitude(p,c-p,{lp:p+" cm",lq:"",lh:"",la:a+" cm",lc:"c = ?"}),guide:[GS(M("a^2")+" ?",a*a,M(a*a)+"."),GS(M("c")+" ?",c,M(N(c))+" cm.")],traps:[TR(Math.sqrt(a*a-p*p),"Ça, c'est la hauteur (Pythagore dans le petit triangle) ; on demande \\(c\\)."),TR(a+p,"Utilise \\(a^2 = p \\cdot c\\).")]});},
],
3:[
()=>{const[p,q]=pk([[9,16],[4,9],[1,4],[4,16],[2,8]]),h=Math.sqrt(p*q),A=((p+q)*h)/ 2;
return Qv("La hauteur issue de l'angle droit d'un triangle rectangle découpe l'hypoténuse en "+M(p)+" cm et "+M(q)+" cm. Calcule l'aire du triangle (en cm²).",A,M("h = \\sqrt{"+p*q+"} = "+h)+" ; "+M("A = \\frac{"+(p+q)+" \\cdot "+h+"}{2} = "+N(A))+" cm².",
{ctx:"aire",fig:GF.altitude(p,q,{lp:p+" cm",lq:q+" cm",lh:"h"}),guide:[GS(M("h")+" ?",h,M(h)+" cm."),GS("Hypoténuse "+M("p + q")+" ?",p+q,M(p+q)+" cm."),GS("Aire ?",A,M(N(A))+" cm².")],traps:[TR((p+q)*h,"Aire d'un triangle : base · hauteur ÷ 2."),TR((p*q)/ 2,"Calcule d'abord h.")]});},
()=>{const[p,q,a,b]=pk([[9,16,15,20],[3.6,6.4,6,8],[1.8,3.2,3,4],[25,144,65,156]]),c=p+q,per=a+b+c;
return Qv("Dans un triangle rectangle, la hauteur relative à l'hypoténuse découpe celle-ci en "+M(N(p))+" cm et "+M(N(q))+" cm. Calcule le périmètre du triangle (en cm).",per,M("c = "+N(c))+" ; "+M("a = \\sqrt{"+N(p)+" \\cdot "+N(c)+"} = "+a)+" ; "+M("b = \\sqrt{"+N(q)+" \\cdot "+N(c)+"} = "+b)+" ; périmètre "+M(N(per))+" cm.",
{ctx:"perimetre",fig:GF.altitude(p,q,{lp:N(p)+" cm",lq:N(q)+" cm",lh:""}),guide:[GS(M("c")+" ?",c,M(N(c))+"."),GS(M("a = \\sqrt{p \\cdot c}")+" ?",a,M(a)+"."),GS(M("b")+" ?",b,M(b)+"."),GS("Périmètre ?",per,M(N(per))+" cm.")],traps:[TR(a+b,"N'oublie pas l'hypoténuse."),TR(2*c,"Calcule les deux cathètes avec Euclide.")]});},
()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[9,12,15],[15,20,25]]),p=(a*a)/ c,q=(b*b)/ c,d=(b*b-a*a)/ c;
return Qv("Un triangle rectangle a des cathètes de "+M(a)+" cm et "+M(b)+" cm. La hauteur issue de l'angle droit coupe l'hypoténuse en deux segments. De combien le plus long dépasse-t-il le plus court (en cm) ?",d,M("c = "+c)+" ; "+M("p = \\frac{"+a*a+"}{"+c+"} = "+N(p))+", "+M("q = \\frac{"+b*b+"}{"+c+"} = "+N(q))+" ; écart "+M(Math.abs(d*1e4-Math.round(d*1e4))<1e-6?N(d):"\\frac{"+(b*b-a*a)+"}{"+c+"} \\approx "+N(Math.round(d*100)/ 100))+" cm.",
{ctx:"ecart",fig:GF.altitude(p,q,{lp:"",lq:"",lh:"",la:a+" cm",lb:b+" cm"}),guide:[GS(M("p")+" ?",p,M(N(p))+"."),GS(M("q")+" ?",q,M(N(q))+"."),GS("Écart ?",d,M(N(d))+" cm.")],traps:[TR(b-a,"Ce sont les projections qu'on compare, pas les cathètes.")]});},
],
};


const GC={
1:[
()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]),x=pk([["un écran rectangulaire de "+a+" × "+b+" pouces : quelle est sa diagonale (en pouces) ?","ecran"],["un portail rectangulaire de "+a+" dm sur "+b+" dm : quelle est la longueur de la barre posée en diagonale (en dm) ?","portail"]]);
return Qv("On considère "+x[0],c,M("\\sqrt{"+a+"^2 + "+b+"^2} = \\sqrt{"+c*c+"} = "+c)+".",{ctx:x[1],fig:GF.rect(b,a,{lw:b+(x[1]==="ecran"?"":" dm"),lh:a+(x[1]==="ecran"?"":" dm"),diag:"?"}),guide:[GS(M(a+"^2 + "+b+"^2")+" ?",c*c,M(c*c)+"."),GS("Diagonale ?",c,M(c)+".")],traps:[TR(a+b,"Pythagore : on additionne les CARRÉS."),TR(c*c,"N'oublie pas la racine.")]});},
()=>{const[s,bb,h]=pk([[5,6,4],[10,12,8],[13,10,12],[17,16,15],[5,8,3]]);
return Qv("Un triangle isocèle a deux côtés de "+M(s)+" cm et une base de "+M(bb)+" cm. Calcule sa hauteur relative à la base (en cm).",h,"La hauteur coupe la base en son milieu : "+M("h = \\sqrt{"+s+"^2 - "+bb/ 2+"^2} = "+h)+" cm.",
{ctx:"isocele",fig:GF.isoH(bb,s,{names:false,lb:bb+" cm",ls:s+" cm",lh:"h = ?"}),guide:[GS("Demi-base ?",bb/ 2,M(bb/ 2)+" cm."),GS(M("h")+" ?",h,M(h)+" cm.")],traps:[TR(Math.sqrt(s*s-bb*bb),"La hauteur coupe la base en deux : utilise la demi-base."),TR(s-bb/ 2,"Pythagore, pas une soustraction de longueurs.")]});},
()=>{const k=pk([2,3,4,5]);
return Qv("Un triangle équilatéral a des côtés de "+M(2*k)+" cm. Calcule sa hauteur"+EXA+".",k*Math.sqrt(3),M("h = \\sqrt{"+2*k+"^2 - "+k+"^2} = \\sqrt{"+3*k*k+"} = "+k+"\\sqrt{3}")+" cm.",
{ctx:"equilateral",radical:true,canon:RC(k,3),fig:GF.isoH(2*k,2*k,{names:false,lb:2*k+" cm",ls:2*k+" cm",lh:"h = ?"}),guide:[GS(M("h^2")+" ?",3*k*k,M(3*k*k)+"."),GSR("Valeur exacte ?",k*Math.sqrt(3),RS(k,3)+" cm.")],traps:[TR(2*k,"La hauteur est plus courte que le côté."),TR(k*Math.sqrt(2),"C'est √(4k² − k²) = k√3.")]});},
],
2:[
()=>{const[s,bb,h]=pk([[5,6,4],[10,12,8],[13,10,12],[17,16,15]]),A=(bb*h)/ 2;
return Qv("Un toit a la forme d'un triangle isocèle : côtés "+M(s)+" m, base "+M(bb)+" m. Calcule son aire (en m²).",A,"Hauteur "+M("\\sqrt{"+s*s+" - "+(bb/ 2)**2+"} = "+h)+" ; aire "+M("\\frac{"+bb+" \\cdot "+h+"}{2} = "+A)+" m².",
{ctx:"toit",fig:GF.isoH(bb,s,{names:false,lb:bb+" m",ls:s+" m",lh:"h"}),guide:[GS("Hauteur ?",h,M(h)+" m."),GS("Aire ?",A,M(A)+" m².")],traps:[TR(bb*h,"Aire d'un triangle : ÷ 2."),TR((bb*s)/ 2,"Il faut la hauteur, pas le côté oblique.")]});},
()=>{const[a,b,c,d]=pk([[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[3,4,12,13]]);
return Qv("Un carton a pour dimensions "+M(a)+" dm, "+M(b)+" dm et "+M(c)+" dm. Quelle est la longueur de la plus longue baguette qu'on peut y glisser (diagonale de l'espace, en dm) ?",d,M("\\sqrt{"+a+"^2 + "+b+"^2 + "+c+"^2} = \\sqrt{"+d*d+"} = "+d)+" dm.",
{ctx:"carton",fig:FIG.box(c+" dm",a+" dm",b+" dm"),guide:[GS("Diagonale du fond au carré ("+M(a+"^2 + "+b+"^2")+") ?",a*a+b*b,M(a*a+b*b)+"."),GS("Diagonale de l'espace ?",d,M(d)+" dm.")],traps:[TR(Math.sqrt(a*a+b*b),"Ça, c'est la diagonale du fond ; il faut aussi la hauteur."),TR(a+b+c,"Pythagore deux fois, pas une somme.")]});},
()=>{const[d1,d2,s]=pk([[6,8,5],[10,24,13],[12,16,10],[16,30,17]]);
return Qv("Un losange a des diagonales de "+M(d1)+" cm et "+M(d2)+" cm. Calcule la longueur de son côté (en cm).",s,"Les diagonales se coupent en leur milieu à angle droit : "+M("\\sqrt{"+d1/ 2+"^2 + "+d2/ 2+"^2} = "+s)+" cm.",
{ctx:"losange",fig:GF.losange(d2,d1,{lD:d2+" cm",ld:d1+" cm"}),guide:[GS("Demi-diagonales : "+M(d1/ 2)+" et ?",d2/ 2,M(d2/ 2)+"."),GS("Côté ?",s,M(s)+" cm.")],traps:[TR(Math.sqrt(d1*d1+d2*d2),"On utilise les DEMI-diagonales."),TR((d1+d2)/ 2,"Pythagore dans un des quatre triangles rectangles.")]});},
],
3:[
()=>{const[B,b,l,h]=pk([[14,8,5,4],[20,10,13,12],[16,4,10,8],[22,10,10,8]]),A=((B+b)*h)/ 2;
return Qv("Un trapèze isocèle a des bases de "+M(B)+" cm et "+M(b)+" cm, et des côtés obliques de "+M(l)+" cm. Calcule son aire (en cm²).",A,"Débord de chaque côté "+M("\\frac{"+B+" - "+b+"}{2} = "+(B-b)/ 2)+" ; hauteur "+M("\\sqrt{"+l+"^2 - "+(B-b)/ 2+"^2} = "+h)+" ; aire "+M("\\frac{("+B+" + "+b+") \\cdot "+h+"}{2} = "+A)+" cm².",
{ctx:"trapeze",fig:GF.trapIso(B,b,h,{lB:B+" cm",lb:b+" cm",ll:l+" cm",lh:"h"}),guide:[GS("Débord de chaque côté ?",(B-b)/ 2,M((B-b)/ 2)+" cm."),GS("Hauteur ?",h,M(h)+" cm."),GS("Aire ?",A,M(A)+" cm².")],traps:[TR((B+b)*h,"Aire d'un trapèze : \\(\\frac{(B + b) \\cdot h}{2}\\)."),TR(((B+b)*l)/ 2,"Il faut la hauteur, pas le côté oblique.")]});},
()=>{const[r,h,g,obj]=pk([[3,4,5,"Un entonnoir"],[5,12,13,"Un chapeau pointu de fête"],[6,8,10,"Un abat-jour"],[8,15,17,"Un chapeau pointu de fête"]]);
return Qv(obj+" (cône) a un rayon de "+M(r)+" cm et une hauteur de "+M(h)+" cm. Calcule son aire latérale "+M("\\pi r g")+" (valeur exacte avec π, en cm²).",Math.PI*r*g,"Génératrice "+M("g = \\sqrt{"+r+"^2 + "+h+"^2} = "+g)+" ; aire "+M("\\pi \\cdot "+r+" \\cdot "+g+" = "+r*g+"\\pi")+" cm².",
{ctx:"cone",fig:FIG.cone("r = "+r,"h = "+h),guide:[GS("Génératrice "+M("g")+" ?",g,M(g)+" cm."),GS("Aire latérale (touche π) ?",Math.PI*r*g,M(r*g+"\\pi")+" cm².")],traps:[TR(Math.PI*r*h,"On utilise la génératrice g, pas la hauteur."),TR(Math.PI*r*r,"Ça, c'est l'aire de la base.")]});},
()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),h=(a*b)/ c,A=(a*b)/ 2;
return Qv("Un terrain triangulaire est rectangle, de côtés "+M(a)+" m, "+M(b)+" m et "+M(c)+" m. On veut tirer un tuyau depuis le coin de l'angle droit jusqu'au côté le plus long, par le plus court chemin. Quelle est sa longueur (en m) ?",h,"Le plus court chemin est la hauteur : aire "+M(A)+" m², "+M("h = \\frac{2 \\cdot "+A+"}{"+c+"} = "+N(h))+" m.",
{ctx:"tuyau",fig:GF.altitude((a*a)/ c,(b*b)/ c,{lp:"",lq:"",lh:"?",la:a+" m",lb:b+" m"}),guide:[GS("Aire du terrain ?",A,M(A)+" m²."),GS("Hauteur relative à l'hypoténuse ?",h,M(N(h))+" m.")],traps:[TR(c/ 2,"La médiane n'est pas le plus court chemin : il faut la perpendiculaire."),TR(Math.min(a,b),"Le plus court chemin vers [hypoténuse] est perpendiculaire à celle-ci.")]});},
],
};


const DR={
1:[
()=>{const m=3*R.int(2,10);
return Qv("Dans le triangle "+M("ABC")+", la médiane "+M("[CM]")+" mesure "+M(m)+" cm. "+M("G")+" est le centre de gravité. Calcule "+M("CG")+" (en cm).",(2*m)/ 3,"Le centre de gravité est aux deux tiers de la médiane depuis le sommet : "+M("\\frac{2}{3} \\cdot "+m+" = "+(2*m)/ 3)+" cm.",
{ctx:"CG",fig:FIG.triLines("medianes",{m:m+" cm"}),guide:[GS("Un tiers de la médiane ?",m/ 3,M(m/ 3)+" cm."),GS(M("CG")+" (deux tiers) ?",(2*m)/ 3,M((2*m)/ 3)+" cm.")],traps:[TR(m/ 2,"G n'est pas au milieu : il est aux 2/3 depuis le sommet."),TR(m/ 3,"Ça, c'est GM ; CG en vaut le double.")]});},
()=>{const m=3*R.int(2,10);
return Qv("La médiane "+M("[CM]")+" d'un triangle mesure "+M(m)+" cm. Calcule la distance "+M("GM")+" entre le centre de gravité et le milieu "+M("M")+" (en cm).",m/ 3,M("GM = \\frac{1}{3} \\cdot "+m+" = "+m/ 3)+" cm.",
{ctx:"GM",fig:FIG.triLines("medianes",{}),guide:[GS(M("GM")+" ?",m/ 3,M(m/ 3)+" cm.")],traps:[TR((2*m)/ 3,"Ça, c'est AG (côté sommet)."),TR(m/ 2,"G partage la médiane en 2/3 et 1/3.")]});},
()=>{const[a,b,c]=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17],[3,4,5]]);
return Qv("Un triangle rectangle a des cathètes de "+M(a)+" cm et "+M(b)+" cm. Quel est le rayon de son cercle circonscrit (en cm) ?",c/ 2,"Le centre du cercle circonscrit est le milieu de l'hypoténuse : "+M("r = \\frac{"+c+"}{2} = "+N(c/ 2))+" cm.",
{ctx:"circonscrit",fig:FIG.rightTriangle([a+" cm",b+" cm",""]),guide:[GS("Hypoténuse ?",c,M(c)+" cm."),GS("Rayon ?",c/ 2,M(N(c/ 2))+" cm.")],traps:[TR(c,"Le diamètre est l'hypoténuse : le rayon en est la moitié."),TR((a+b)/ 2,"Calcule d'abord l'hypoténuse.")]});},
],
2:[
()=>{const A=2*R.int(15,50);
return Qv("Dans le triangle "+M("ABC")+", "+M("\\widehat{A} = "+A+"°")+". "+M("I")+" est le point d'intersection des bissectrices. Que mesure "+M("\\widehat{BIC}")+" (en degrés) ?",90+A/ 2,M("\\widehat{B} + \\widehat{C} = "+(180-A)+"°")+" ; leurs moitiés font "+M((180-A)/ 2+"°")+" ; "+M("\\widehat{BIC} = 180° - "+(180-A)/ 2+"° = "+(90+A/ 2)+"°")+".",
{ctx:"bissectrices",fig:FIG.triLines("bissectrices",{A:A+"°"}),guide:[GS(M("\\widehat{B} + \\widehat{C}")+" ?",180-A,M(180-A)+"°."),GS("Leurs moitiés ?",(180-A)/ 2,M((180-A)/ 2)+"°."),GS(M("\\widehat{BIC}")+" ?",90+A/ 2,M(90+A/ 2)+"°.")],traps:[TR(180-A,"Les bissectrices coupent B et C en deux."),TR(A/ 2,"Utilise la somme des angles du triangle BIC.")]});},
()=>{const g=2*R.int(2,12);
return Qv("Dans un triangle, le centre de gravité "+M("G")+" est à "+M(g)+" cm du sommet "+M("B")+". Quelle est la longueur de la médiane issue de "+M("B")+" (en cm) ?",(3*g)/ 2,M("BG = \\frac{2}{3} BM")+", donc "+M("BM = \\frac{3}{2} \\cdot "+g+" = "+(3*g)/ 2)+" cm.",
{ctx:"mediane",guide:[GS("Un tiers de la médiane ("+M("BG : 2")+") ?",g/ 2,M(g/ 2)+" cm."),GS("Médiane ?",(3*g)/ 2,M((3*g)/ 2)+" cm.")],traps:[TR(3*g,"BG vaut les 2/3 de la médiane, pas 1/3."),TR(2*g,"G n'est pas au milieu de la médiane.")]});},
()=>{const B=R.int(35,65);
return Qv("Dans le triangle "+M("ABC")+", "+M("\\widehat{B} = "+B+"°")+". On trace la hauteur issue de "+M("A")+", qui coupe "+M("[BC]")+" en "+M("H")+". Que mesure "+M("\\widehat{BAH}")+" (en degrés) ?",90-B,"Le triangle "+M("ABH")+" est rectangle en "+M("H")+" : "+M("180° - 90° - "+B+"° = "+(90-B)+"°")+".",
{ctx:"hauteur",fig:GF.footH(B,B+"°","?"),guide:[GS("Angle en "+M("H")+" ?",90,"90° : la hauteur est perpendiculaire."),GS(M("\\widehat{BAH}")+" ?",90-B,M(90-B)+"°.")],traps:[TR(180-B,"Le triangle ABH a aussi un angle droit en H."),TR(B,"Ce n'est pas l'angle en B.")]});},
],
3:[
()=>{const m=R.int(2,6),a=3*m;
return Qv("Un triangle équilatéral a des côtés de "+M(a)+" cm. Calcule le rayon de son cercle circonscrit (distance du centre à un sommet)"+EXA+".",m*Math.sqrt(3),"Hauteur "+M("h = \\frac{"+a+"\\sqrt{3}}{2}")+" ; le centre (centre de gravité) est aux 2/3 : "+M("r = \\frac{2}{3} h = \\frac{"+a+"\\sqrt{3}}{3} = "+(m===1?"":m)+"\\sqrt{3}")+" cm.",
{ctx:"equilateral-R",radical:true,canon:RC(m,3),guide:[GSR("Hauteur ?",(a*Math.sqrt(3))/ 2,M("\\frac{"+a+"\\sqrt{3}}{2}")+"."),GSR("Rayon (2/3 de la hauteur) ?",m*Math.sqrt(3),RS(m,3)+" cm.")],traps:[TR(a/ 2,"Le centre n'est pas au milieu d'un côté."),TR((a*Math.sqrt(3))/ 2,"Ça, c'est la hauteur entière.")]});},
()=>{const[a,b,c]=pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),r=(a+b-c)/ 2;
return Qv("Un triangle rectangle a des côtés de "+M(a)+", "+M(b)+" et "+M(c)+" cm. Le rayon de son cercle inscrit vaut "+M("r = \\frac{a + b - c}{2}")+". Calcule-le (en cm).",r,M("\\frac{"+a+" + "+b+" - "+c+"}{2} = "+N(r))+" cm.",
{ctx:"inscrit",guide:[GS(M("a + b - c")+" ?",a+b-c,M(a+b-c)+"."),GS(M("r")+" ?",r,M(N(r))+" cm.")],traps:[TR(c/ 2,"Ça, c'est le rayon du cercle CIRCONSCRIT."),TR(a+b-c,"Divise par 2.")]});},
()=>{const A=2*R.int(20,45),B=2*R.int(15,40);if(A+B>=170)return null;const C=180-A-B;
return Qv("Dans le triangle "+M("ABC")+", "+M("\\widehat{A} = "+A+"°")+" et "+M("\\widehat{B} = "+B+"°")+". "+M("I")+" est le centre du cercle inscrit. Que mesure "+M("\\widehat{AIB}")+" ?",180-A/ 2-B/ 2,"Les bissectrices coupent A et B en deux : "+M("180° - "+A/ 2+"° - "+B/ 2+"° = "+(180-A/ 2-B/ 2)+"°")+" (ou "+M("90° + \\frac{"+C+"°}{2}")+").",
{ctx:"AIB",hint:"I est sur les bissectrices : dans le triangle AIB, les angles en A et en B sont les moitiés des angles du triangle.",guide:[GS("Moitiés de A et de B : somme ?",A/ 2+B/ 2,M(A/ 2+B/ 2)+"°."),GS(M("\\widehat{AIB}")+" ?",180-A/ 2-B/ 2,M(180-A/ 2-B/ 2)+"°.")],traps:[TR(C,"Ce n'est pas l'angle C."),TR(180-A-B,"Les bissectrices partagent A et B en deux.")]});},
],
};



DR[3].push(
()=>{const[m,h,s]=pk([[5,12,13],[8,6,10],[9,12,15],[6,8,10],[12,9,15],[8,15,17],[15,8,17]]),g=(2*h)/ 3;
return Qv("Le triangle "+M("ABC")+" est isocèle en "+M("A")+" : "+M("AB = AC = "+s)+" cm et "+M("BC = "+2*m)+" cm. "+M("G")+" est son centre de gravité. Calcule "+M("AG")+" (en cm, fraction acceptée).",g,
"Dans un triangle isocèle, la hauteur issue de "+M("A")+" est aussi la médiane : elle tombe au milieu "+M("H")+" de "+M("[BC]")+". "+M("AH = \\sqrt{"+s*s+" - "+m*m+"} = "+h)+" ; "+M("G")+" est aux deux tiers de la médiane : "+M("AG = \\frac{2}{3} \\cdot "+h+" = "+N(g))+" cm.",
{ctx:"isocele-G",fig:GF.isoH(2*m,s,{lb:2*m+" cm",ls:s+" cm",lh:"",names:["B","C","A"]}),guide:[GS(M("BH")+" (H milieu de [BC]) ?",m,M(m)+" cm."),GS(M("AH")+" (Pythagore) ?",h,M(h)+" cm."),GS(M("AG")+" ?",g,M("\\frac{2}{3} \\cdot "+h+" = "+N(g))+" cm.")],
traps:[TR((2*s)/ 3,"G est sur la médiane [AH], pas sur le côté [AB] : calcule d'abord AH."),TR(h,"C'est la médiane entière ; G est aux 2/3 depuis A."),TR(h/ 3,"Ça, c'est GH ; AG en vaut le double.")]});},
()=>{const A=R.int(35,85);
return Qv("Le triangle "+M("ABC")+" a tous ses angles aigus et "+M("\\widehat{A} = "+A+"°")+". "+M("H")+" est son orthocentre (intersection des hauteurs). Que mesure "+M("\\widehat{BHC}")+" (en degrés) ?",180-A,
"Soient "+M("K")+" et "+M("L")+" les pieds des hauteurs issues de "+M("B")+" et "+M("C")+". Le quadrilatère "+M("AKHL")+" a deux angles droits (en "+M("K")+" et "+M("L")+") : "+M("\\widehat{KHL} = 360° - 90° - 90° - "+A+"° = "+(180-A)+"°")+", et "+M("\\widehat{BHC}")+" lui est opposé par le sommet.",
{ctx:"orthocentre",guide:[GS("Somme des angles du quadrilatère "+M("AKHL")+" ?",360,"360°."),GS(M("\\widehat{KHL} = \\widehat{BHC}")+" ?",180-A,M(180-A)+"°.")],
traps:[TR(90+A/ 2,"Ça, c'est l'angle BIC formé par les bissectrices ; ici ce sont les hauteurs."),TR(A,"Les angles en K et L sont droits : BHC = 180° − A."),TR(90-A,"Utilise le quadrilatère AKHL et ses deux angles droits.")]});},
()=>{const[m,d,s]=pk([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,5,13],[4,3,5],[12,9,15]]);
return Qv("Le point "+M("P")+" est sur la médiatrice du segment "+M("[AB]")+", avec "+M("AB = "+2*m)+" cm et "+M("PA = "+s)+" cm. Calcule la distance de "+M("P")+" à la droite "+M("(AB)")+" (en cm).",d,
"La médiatrice coupe "+M("[AB]")+" perpendiculairement en son milieu "+M("I")+" : "+M("AI = "+m)+". Le triangle "+M("PIA")+" est rectangle en "+M("I")+" : "+M("PI = \\sqrt{"+s*s+" - "+m*m+"} = "+d)+" cm (et "+M("PB = PA = "+s)+").",
{ctx:"mediatrice-pythagore",fig:GF.isoH(2*m,s,{lb:2*m+" cm",ls:s+" cm",lh:"?",names:["A","B","P"]}),guide:[GS(M("AI")+" (I milieu de [AB]) ?",m,M(m)+" cm."),GS(M("PI")+" ?",d,M(d)+" cm.")],
traps:[TR(s*s-m*m,"C'est PI² : prends la racine."),TR(s-m,"Pythagore : PI² = PA² − AI²."),TR(Math.hypot(s,m),"PA est l'hypoténuse : on soustrait les carrés.")]});});


const EX={
1:[
()=>{const k=R.int(2,9);
return Qv("Calcule la diagonale d'un carré de côté "+M(k)+" cm"+EXA+".",k*Math.SQRT2,M("d = \\sqrt{"+k+"^2 + "+k+"^2} = \\sqrt{"+2*k*k+"} = "+k+"\\sqrt{2}")+" cm.",
{ctx:"diag-carre",fig:FIG.square(k+" cm"),radical:true,canon:RC(k,2),guide:[GS(M("d^2")+" ?",2*k*k,M(2*k*k)+"."),GSR("Valeur exacte ?",k*Math.SQRT2,RS(k,2)+" cm.")],traps:[TR(2*k,"La diagonale est plus courte que deux côtés."),TR(k*Math.sqrt(3),"Pour un carré : k√2.")]});},
()=>{const k=R.int(2,7);
return Qv("Calcule la hauteur d'un triangle équilatéral de côté "+M(2*k)+" cm"+EXA+".",k*Math.sqrt(3),M("\\sqrt{"+4*k*k+" - "+k*k+"} = \\sqrt{"+3*k*k+"} = "+k+"\\sqrt{3}")+" cm.",
{ctx:"h-equi",fig:GF.isoH(2*k,2*k,{names:false,lb:2*k+" cm",ls:2*k+" cm",lh:"h = ?"}),radical:true,canon:RC(k,3),guide:[GS(M("h^2")+" ?",3*k*k,M(3*k*k)+"."),GSR("Valeur exacte ?",k*Math.sqrt(3),RS(k,3)+" cm.")],traps:[TR(k*Math.SQRT2,"Pour l'équilatéral : k√3."),TR(2*k,"La hauteur est plus courte que le côté.")]});},
()=>{const k=R.int(2,9);
return Qv("Un carré a une aire de "+M(2*k*k)+" cm². Calcule son côté"+EXA+".",k*Math.SQRT2,M("\\sqrt{"+2*k*k+"} = \\sqrt{"+k*k+" \\cdot 2} = "+k+"\\sqrt{2}")+" cm.",
{ctx:"cote-aire",fig:FIG.areaSquare(2*k*k+" cm²"),radical:true,canon:RC(k,2),guide:[GS("Plus grand carré parfait qui divise "+M(2*k*k)+" ?",k*k,M(k*k)+"."),GSR("Côté ?",k*Math.SQRT2,RS(k,2)+" cm.")],traps:[TR(k*k,"Le côté est la racine de l'aire."),TR((2*k*k)/ 4,"Diviser par 4 donne le côté à partir du périmètre.")]});},
],
2:[
()=>{const k=R.int(1,5);
return Qv("Calcule l'aire d'un triangle équilatéral de côté "+M(2*k)+" cm"+EXA+".",k*k*Math.sqrt(3),"Hauteur "+RS(k,3)+" ; aire "+M("\\frac{"+2*k+" \\cdot "+(k===1?"":k)+"\\sqrt{3}}{2} = "+(k*k===1?"":k*k)+"\\sqrt{3}")+" cm².",
{ctx:"aire-equi",fig:GF.isoH(2*k,2*k,{names:false,lb:2*k+" cm",ls:2*k+" cm",lh:"h"}),radical:true,canon:RC(k*k,3),guide:[GSR("Hauteur ?",k*Math.sqrt(3),RS(k,3)+"."),GSR("Aire ?",k*k*Math.sqrt(3),RS(k*k,3)+" cm².")],traps:[TR(2*k*k*Math.sqrt(3),"Aire d'un triangle : ÷ 2."),TR(k*k*Math.SQRT2,"C'est √3 pour l'équilatéral.")]});},
()=>{const k=R.int(1,6);
return Qv("Un rectangle mesure "+M(k)+" cm sur "+M(2*k)+" cm. Calcule sa diagonale"+EXA+".",k*Math.sqrt(5),M("\\sqrt{"+k*k+" + "+4*k*k+"} = \\sqrt{"+5*k*k+"} = "+(k===1?"":k)+"\\sqrt{5}")+" cm.",
{ctx:"diag-rect",fig:GF.rect(2*k,k,{lw:2*k+" cm",lh:k+" cm",diag:"?"}),radical:true,canon:RC(k,5),guide:[GS(M("d^2")+" ?",5*k*k,M(5*k*k)+"."),GSR("Valeur exacte ?",k*Math.sqrt(5),RS(k,5)+" cm.")],traps:[TR(3*k,"Pythagore, pas la somme des côtés."),TR(k*Math.sqrt(3),"k² + (2k)² = 5k².")]});},
()=>{const k=R.int(2,9);
return Qv("La diagonale d'un carré mesure "+RS(k,2)+" cm. Calcule son périmètre (en cm).",4*k,"Diagonale "+M("c\\sqrt{2}")+" : le côté vaut "+M(k)+" cm ; périmètre "+M(4*k)+" cm.",
{ctx:"perim-diag",fig:FIG.square("c = ?",RC(k,2)+" cm"),guide:[GS("Côté ?",k,M(k)+" cm."),GS("Périmètre ?",4*k,M(4*k)+" cm.")],traps:[TR(4*k*Math.SQRT2,"Le côté vaut k (la diagonale vaut k√2)."),TR(k*k,"Périmètre : 4 côtés.")]});},
],
3:[
()=>{const k=R.int(2,9);
return Qv("Calcule la diagonale de l'espace d'un cube d'arête "+M(k)+" cm"+EXA+".",k*Math.sqrt(3),"Diagonale d'une face "+RS(k,2)+" ; puis "+M("\\sqrt{"+2*k*k+" + "+k*k+"} = "+k+"\\sqrt{3}")+" cm.",
{ctx:"cube",fig:FIG.cube(k+" cm","diag"),radical:true,canon:RC(k,3),guide:[GS("Carré de la diagonale d'une face ?",2*k*k,M(2*k*k)+"."),GSR("Diagonale de l'espace ?",k*Math.sqrt(3),RS(k,3)+" cm.")],traps:[TR(k*Math.SQRT2,"Ça, c'est la diagonale d'une face."),TR(3*k,"Pythagore deux fois.")]});},
()=>{const k=R.int(1,4);
return Qv("Un hexagone régulier a des côtés de "+M(2*k)+" cm (six triangles équilatéraux). Calcule son aire"+EXA+".",6*k*k*Math.sqrt(3),"Un triangle : "+RS(k*k,3)+" cm² ; six triangles : "+RS(6*k*k,3)+" cm².",
{ctx:"hexagone",fig:FIG.hexTri(2*k+" cm"),radical:true,canon:RC(6*k*k,3),guide:[GSR("Aire d'un triangle équilatéral de côté "+M(2*k)+" ?",k*k*Math.sqrt(3),RS(k*k,3)+"."),GSR("Aire de l'hexagone ?",6*k*k*Math.sqrt(3),RS(6*k*k,3)+" cm².")],traps:[TR(k*k*Math.sqrt(3),"Il y a six triangles."),TR(3*k*k*Math.sqrt(3),"Six triangles, pas trois.")]});},
()=>{const k=R.int(2,6);
return Qv("Un disque est inscrit dans un carré de côté "+M(2*k)+" cm. Calcule l'aire de la partie du carré hors du disque (valeur exacte, touche π, en cm²).",4*k*k-Math.PI*k*k,"Carré "+M(4*k*k)+" cm², disque "+M("\\pi \\cdot "+k+"^2 = "+k*k+"\\pi")+" : "+M(4*k*k+" - "+k*k+"\\pi")+" cm².",
{ctx:"carre-disque",fig:FIG.squareDisk(2*k+" cm"),pi:true,guide:[GS("Aire du carré ?",4*k*k,M(4*k*k)+"."),GS("Aire du disque (touche π) ?",Math.PI*k*k,M(k*k+"\\pi")+"."),({ask:"Différence ?",spec:{kind:"value",value:4*k*k-Math.PI*k*k,pi:true},sol:M(4*k*k+" - "+k*k+"\\pi")+"."})],traps:[TR(4*k*k-Math.PI*4*k*k,"Le rayon vaut la moitié du côté : "+k+"."),TR(Math.PI*k*k,"On demande la partie HORS du disque.")]});},
],
};


const AT={
1:[
()=>{const a=R.int(25,80),b=R.int(25,80);
return Qv("Dans un triangle, deux angles mesurent "+M(a+"°")+" et "+M(b+"°")+". Que mesure le troisième (en degrés) ?",180-a-b,"Somme des angles : "+M("180° - "+a+"° - "+b+"° = "+(180-a-b)+"°")+".",
{ctx:"triangle",fig:FIG.triAngles([a+"°",b+"°","?"]),guide:[GS("Somme des deux angles connus ?",a+b,M(a+b)+"°."),GS("Troisième angle ?",180-a-b,M(180-a-b)+"°.")],traps:[TR(360-a-b,"Dans un triangle, la somme vaut 180° (360° pour un quadrilatère)."),TR(a+b,"On soustrait de 180°.")]});},
()=>{const s=2*R.int(10,70);
return Qv("Un triangle isocèle a un angle au sommet de "+M(s+"°")+". Que mesure chacun des angles à la base (en degrés) ?",(180-s)/ 2,M("\\frac{180° - "+s+"°}{2} = "+(180-s)/ 2+"°")+" : les angles à la base sont égaux.",
{ctx:"isocele",guide:[GS("Somme des deux angles à la base ?",180-s,M(180-s)+"°."),GS("Chacun ?",(180-s)/ 2,M((180-s)/ 2)+"°.")],traps:[TR(180-s,"Les deux angles à la base se partagent ce total."),TR(s,"Les angles à la base sont égaux entre eux, pas à l'angle au sommet.")]});},
()=>{const a=R.int(60,120),b=R.int(60,120),c=R.int(50,110);if(a+b+c>=340)return null;
return Qv("Un quadrilatère a trois angles de "+M(a+"°")+", "+M(b+"°")+" et "+M(c+"°")+". Que mesure le quatrième (en degrés) ?",360-a-b-c,"Somme des angles d'un quadrilatère : "+M("360°")+" ; "+M("360 - "+a+" - "+b+" - "+c+" = "+(360-a-b-c))+"°.",
{ctx:"quadrilatere",guide:[GS("Somme des trois angles ?",a+b+c,M(a+b+c)+"°."),GS("Quatrième ?",360-a-b-c,M(360-a-b-c)+"°.")],traps:[TR(180-(a+b+c)%180,"Un quadrilatère se découpe en deux triangles : 360°."),TR(Math.abs(180-a-b-c),"La somme vaut 360°, pas 180°.")]});},
],
2:[
()=>{const a=R.int(30,75),b=R.int(30,75);
return Qv("Dans le triangle "+M("ABC")+", "+M("\\widehat{A} = "+a+"°")+" et "+M("\\widehat{B} = "+b+"°")+". On prolonge "+M("[BC]")+" au-delà de "+M("C")+". Que mesure l'angle extérieur en "+M("C")+" (en degrés) ?",a+b,"Angle "+M("\\widehat{C} = "+(180-a-b)+"°")+" ; extérieur "+M("180° - "+(180-a-b)+"° = "+(a+b)+"°")+" (somme des deux autres angles).",
{ctx:"exterieur",fig:GF.extAngle(a,b,a+"°",b+"°","?"),guide:[GS(M("\\widehat{C}")+" ?",180-a-b,M(180-a-b)+"°."),GS("Angle extérieur ?",a+b,M(a+b)+"°.")],traps:[TR(180-a-b,"Ça, c'est l'angle intérieur C."),TR(360-a-b,"Angle extérieur = 180° − angle intérieur.")]});},
()=>{const b=R.int(25,85);
return Qv("Un triangle isocèle a deux angles à la base de "+M(b+"°")+". Que mesure l'angle au sommet (en degrés) ?",180-2*b,M("180° - 2 \\cdot "+b+"° = "+(180-2*b)+"°")+".",
{ctx:"sommet",guide:[GS("Somme des angles à la base ?",2*b,M(2*b)+"°."),GS("Angle au sommet ?",180-2*b,M(180-2*b)+"°.")],traps:[TR(180-b,"Il y a DEUX angles à la base de "+b+"°."),TR(b,"Les angles à la base sont égaux entre eux.")]});},
()=>{const a=R.int(40,140);if(a===90)return null;
return Qv("Dans un parallélogramme, un angle mesure "+M(a+"°")+". Que mesure un angle voisin (consécutif), en degrés ?",180-a,"Deux angles consécutifs d'un parallélogramme sont supplémentaires : "+M("180° - "+a+"° = "+(180-a)+"°")+".",
{ctx:"parallelogramme",guide:[GS("Angle consécutif ?",180-a,M(180-a)+"°.")],traps:[TR(a,"Ce sont les angles OPPOSÉS qui sont égaux."),TR(360-a,"Consécutifs : supplémentaires (180°).")]});},
],
3:[
()=>{const n=pk([5,6,8,9,10,12]),v=((n-2)*180)/ n;
return Qv("Que mesure chaque angle d'un polygone régulier à "+M(n)+" côtés (en degrés) ?",v,"Somme des angles "+M("("+n+" - 2) \\cdot 180° = "+(n-2)*180+"°")+" ; chacun "+M((n-2)*180+" : "+n+" = "+N(v)+"°")+".",
{ctx:"polygone",guide:[GS("Somme des angles ("+M("(n - 2) \\cdot 180")+") ?",(n-2)*180,M((n-2)*180)+"°."),GS("Chaque angle ?",v,M(N(v))+"°.")],traps:[TR(360/ n,"Ça, c'est l'angle au centre (ou extérieur), pas l'angle intérieur."),TR(180-360/ n===v?(n*180)/ n:(n*180)/ n,"La somme vaut \\((n - 2) \\cdot 180°\\).")]});},
()=>{const[p,q,r]=pk([[1,2,3],[2,3,4],[1,3,5],[2,3,5],[3,4,5]]),k=180/(p+q+r);if(!Number.isInteger(k))return null;
return Qv("Les angles d'un triangle sont proportionnels à "+M(p)+", "+M(q)+" et "+M(r)+". Que mesure le plus grand (en degrés) ?",r*k,M(p+" + "+q+" + "+r+" = "+(p+q+r))+" parts ; une part "+M("180° : "+(p+q+r)+" = "+k+"°")+" ; le plus grand "+M(r+" \\cdot "+k+" = "+r*k+"°")+".",
{ctx:"proportion",guide:[GS("Une part (en degrés) ?",k,M(k)+"°."),GS("Plus grand angle ?",r*k,M(r*k)+"°.")],traps:[TR(r*10,"Il faut d'abord trouver la valeur d'une part."),TR(k,"Ça, c'est une part ; le plus grand vaut "+r+" parts.")]});},
()=>{const n=pk([9,10,12,15,18,20]),v=((n-2)*180)/ n;
return Qv("Chaque angle d'un polygone régulier mesure "+M(N(v)+"°")+". Combien a-t-il de côtés ?",n,"Angle extérieur "+M("180° - "+N(v)+"° = "+N(180-v)+"°")+" ; "+M("360 : "+N(180-v)+" = "+n)+" côtés.",
{ctx:"nb-cotes",guide:[GS("Angle extérieur ("+M("180° -")+" angle) ?",180-v,M(N(180-v))+"°."),GS("Nombre de côtés ("+M("360 :")+" angle extérieur) ?",n,M(n)+".")],traps:[TR(Math.round(360/ v),"On divise 360° par l'angle EXTÉRIEUR."),TR(Math.round(180/(180-v)),"La somme des angles extérieurs vaut 360°.")]});},
],
};



const ALL={euclide:EU,geocomb:GC,droitesrem:DR,exactes:EX,angtri:AT};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickForm(lv[Math.min(Math.max(d,1),3)]);
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
}
Object.assign(HINTS_EXTRA,{
euclide:"Triangle rectangle, hauteur \\(h\\) sur l'hypoténuse \\(c = p + q\\) : \\(h^2 = p \\cdot q\\) ; \\(a^2 = p \\cdot c\\) ; \\(b^2 = q \\cdot c\\) ; et \\(a \\cdot b = c \\cdot h\\).",
geocomb:"Cherche le triangle rectangle caché (hauteur d'un isocèle, demi-diagonales, débord d'un trapèze), puis Pythagore.",
droitesrem:"Centre de gravité : aux 2/3 de chaque médiane depuis le sommet. Triangle rectangle : le centre du cercle circonscrit est le milieu de l'hypoténuse.",
exactes:"Carré de côté \\(a\\) : diagonale \\(a\\sqrt{2}\\). Équilatéral de côté \\(a\\) : hauteur \\(\\frac{a\\sqrt{3}}{2}\\). Garde les racines, ne passe pas aux décimaux.",
angtri:"Triangle : 180°. Quadrilatère : 360°. Polygone à \\(n\\) côtés : \\((n - 2) \\cdot 180°\\). Isocèle : angles à la base égaux.",
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
euclide:["Hauteur, cathète, projection","Hauteur par l'aire, segment, hypoténuse","Aire, périmètre, écart"],
geocomb:["Diagonale, isocèle, équilatéral","Toit, carton, losange","Trapèze, cône, plus court chemin"],
droitesrem:["Centre de gravité, cercle circonscrit","Bissectrices, médiane, hauteur","Problèmes : équilatéral, isocèle, cercle inscrit, orthocentre, médiatrice"],
exactes:["Diagonale, hauteur, côté","Aire de l'équilatéral, rectangle, périmètre","Cube, hexagone, disque inscrit"],
angtri:["Triangle, isocèle, quadrilatère","Angle extérieur, sommet, parallélogramme","Polygones réguliers, angles proportionnels"],
});
})();



(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const nz=(a,b)=>{let v;do v=R.int(a,b);while(v===0);return v;};
const r6=(v)=>+(+v).toFixed(6);
const den=(v)=>{for(let d=1;d<=120;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return d;return 0;};
const fS=(v)=>{const d=den(v);return d===1?String(Math.round(v)):Math.round(v*d)+"/"+d;};
const fT=(v)=>{const d=den(v);if(d===1)return String(Math.round(v));const n=Math.round(v*d);return(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";};
const par=(v)=>(v<0?"("+v+")":String(v));
const xm=(r)=>(r===0?"x":r>0?"x - "+r:"x + "+-r);
const xs=(r)=>xm(r).replace(/ /g,"");
const show=(spec)=>spec.values.map(fS).join(" ; ");
const keepT=(spec,traps)=>{const seen=new Set();return(traps||[]).filter((tr)=>{if(!tr)return false;if(tr.e)return true;
if(tr.spec){let c;try{c=show(tr.spec);if(seen.has(c)||tr.spec.kind!==spec.kind||checkAnswer(tr.spec,c).status!=="correct"||checkAnswer(spec,c).status==="correct")return false;}catch(e){return false;}seen.add(c);return true;}
return isFinite(tr.v)&&Math.abs(tr.v-spec.value)>1e-9;});};
const mk=(q,spec,sol,o)=>{const x={q,spec,sol,guide:o.guide,ctx:o.ctx,traps:keepT(spec,o.traps)};if(o.fig)x.fig=o.fig;if(o.canon)x.canon=o.canon;return x;};
const QN=(q,value,sol,o)=>mk(q,Object.assign({kind:"value",value},o.radical?{radical:true}:{}),sol,o);
const QSet=(q,vals,sol,o)=>mk(q,{kind:"set",values:[...new Set(vals)]},sol,o);
const QX=(q,expr,form,sol,o)=>mk(q,Object.assign({kind:"expr",expr},form?{form}:{}),sol,Object.assign({canon:expr},o,{traps:(o.traps||[]).filter((tr)=>{try{return!Expr.equivalent(Expr.parse(tr.e),Expr.parse(expr));}catch(e){return false;}})}));
const GSet=(ask,vals,sol)=>({ask,spec:{kind:"set",values:[...new Set(vals)]},sol});
const GX=(ask,expr,sol)=>({ask,spec:{kind:"expr",expr},sol});
const TSet=(vals,m)=>({spec:{kind:"set",values:[...new Set(vals)]},m});
const TX=(e,m)=>({e,m});
const TR=TRAP;
const P=(q,parts,hints,sol)=>({q,parts:parts.map(([label,value])=>({label,spec:{kind:"value",value}})),hints,sol});


const VA={
1:[
()=>{const a=R.int(2,12),b=R.int(1,12);
return QN("Calcule : "+M("|-"+a+"| + |"+b+"|"),a+b,M(a+" + "+b+" = "+(a+b))+" : la valeur absolue est une distance à zéro, toujours positive.",{ctx:"somme",guide:[GS(M("|-"+a+"|")+" ?",a,M(a)+"."),GS("Résultat ?",a+b,M(a+b)+".")],traps:[TR(b-a,"|−"+a+"| = "+a+" (positif).")]});},
()=>{const a=R.int(1,9),b=a+R.int(2,9);
return QN("Calcule : "+M("|"+a+" - "+b+"|"),b-a,"On calcule d'abord l'intérieur : "+M("|"+(a-b)+"| = "+(b-a))+".",{ctx:"difference",guide:[GS("Intérieur "+M(a+" - "+b)+" ?",a-b,M(a-b)+"."),GS("Valeur absolue ?",b-a,M(b-a)+".")],traps:[TR(a-b,"Une valeur absolue n'est jamais négative."),TR(a+b,"On calcule d'abord ce qui est entre les barres.")]});},
()=>{const a=nz(-9,9),b=nz(-9,9);if(a===b)return null;
return QN("Quelle est la distance entre "+M(a)+" et "+M(b)+" sur la droite des nombres ? ("+M("|a - b|")+")",Math.abs(a-b),M("|"+a+" - "+par(b)+"| = |"+(a-b)+"| = "+Math.abs(a-b))+".",{ctx:"distance",guide:[GS(M(a+" - "+par(b))+" ?",a-b,M(a-b)+"."),GS("Distance ?",Math.abs(a-b),M(Math.abs(a-b))+".")],traps:[TR(Math.abs(a+b),"Distance : on soustrait, |a − b|."),TR(a-b,"Une distance est positive.")]});},
],
2:[
()=>{const a=R.int(2,9),b=R.int(3,12);if(a===b)return null;
return QSet("Résous : "+M("|"+a+" - x| = "+b)+".",[a-b,a+b],M(a+" - x = \\pm "+b)+" : "+M("x = "+(a-b))+" ou "+M("x = "+(a+b))+".",{ctx:"eq",guide:[GSet("Valeurs de "+M(a+" - x")+" ?",[b,-b],M("\\pm "+b)+"."),GSet("Solutions ?",[a-b,a+b],M(a-b)+" et "+M(a+b)+".")],traps:[TSet([a+b],"|…| = "+b+" : deux cas, +"+b+" et −"+b+"."),TSet([a-b,-a-b],"Isole x correctement dans chaque cas.")]});},
()=>{const a=nz(-6,6),x=nz(-6,6),v=Math.abs(2*x-a)-Math.abs(x);
if([0,1,-1].includes(v))return null;
return QN("Calcule "+M("|2x "+(a<0?"+ "+-a:"- "+a)+"| - |x|")+" pour "+M("x = "+x)+".",v,M("|"+(2*x-a)+"| - |"+x+"| = "+Math.abs(2*x-a)+" - "+Math.abs(x)+" = "+v)+".",{ctx:"valeur",guide:[GS(M("|2x "+(a<0?"+ "+-a:"- "+a)+"|")+" ?",Math.abs(2*x-a),M(Math.abs(2*x-a))+"."),GS("Résultat ?",v,M(v)+".")],traps:[TR(2*x-a-x,"Prends la valeur absolue de chaque bloc."),TR(Math.abs(2*x-a-x),"|A| − |B| n'est pas |A − B|.")]});},
()=>{const c=nz(-5,5),r=R.int(1,6);
return QN("Combien d'entiers "+M("x")+" vérifient "+M("|"+xm(c)+"| \\le "+r)+" ?",2*r+1,"De "+M(c-r)+" à "+M(c+r)+" : "+M(2*r+1)+" entiers.",{ctx:"compte",guide:[GS("Plus petit entier ?",c-r,M(c-r)+"."),GS("Nombre d'entiers ?",2*r+1,M(2*r+1)+".")],traps:[TR(2*r,"Les bornes sont comprises (≤)."),TR(r+1,"Distance au plus "+r+" de part et d'autre de "+c+".")]});},
],
3:[
()=>{const c=R.int(1,5),d=R.int(2,6);
return QSet("Résous : "+M("\\left|\\frac{x}{2} - "+c+"\\right| = "+d)+".",[2*(c-d),2*(c+d)],M("\\frac{x}{2} = "+c+" \\pm "+d)+" : "+M("x = "+2*(c+d))+" ou "+M("x = "+2*(c-d))+".",{ctx:"eq-frac",guide:[GSet("Valeurs de "+M("\\frac{x}{2}")+" ?",[c+d,c-d],M(c+d)+" et "+M(c-d)+"."),GSet("Solutions ?",[2*(c-d),2*(c+d)],M(2*(c-d))+" et "+M(2*(c+d))+".")],traps:[TSet([c-d,c+d],"Multiplie par 2 pour obtenir x.")]});},
()=>{const a=R.int(1,6),b=a+R.int(2,8);
return QSet("Résous : "+M("|"+xm(a)+"| = |"+xm(b)+"|")+".",[(a+b)/ 2],"x est à égale distance de "+M(a)+" et "+M(b)+" : le milieu "+M(fT((a+b)/ 2))+".",{ctx:"milieu",guide:[GSet("Solution ?",[(a+b)/ 2],M(fT((a+b)/ 2))+".")],traps:[TSet([a,b],"Ce sont les points de référence ; x est entre les deux.")]});},
()=>{const k=R.int(2,9);
return QN("Combien de solutions l'équation "+M("|x| = x - "+k)+" a-t-elle ?",0,"Si "+M("x \\ge 0")+" : "+M("x = x - "+k)+" impossible ; si "+M("x < 0")+" : "+M("-x = x - "+k)+", "+M("x = "+fT(k/ 2))+" > 0, refusé. Aucune solution.",{ctx:"aucune",guide:[GS("Cas "+M("x < 0")+" : valeur trouvée ?",k/ 2,M(fT(k/ 2))+", positive : contradiction."),GS("Nombre de solutions ?",0,"0.")],traps:[TR(1,"Vérifie la condition de chaque cas."),TR(2,"Vérifie chaque solution dans l'équation de départ.")]});},
],
};



const gR=(x,y)=>(y?gR(y,x%y):Math.abs(x));
const rq=(n,m,d)=>{const g=gR(Math.abs(n),Math.abs(d)),s=n*d<0?"-":"",N0=Math.abs(n)/ g,D0=Math.abs(d)/ g,r=(N0===1?"":N0)+"\\sqrt{"+m+"}";return s+(D0===1?r:"\\frac{"+r+"}{"+D0+"}");};
const conjS=(a,m,d)=>d===1?a+" + \\sqrt{"+m+"}":d===-1?"-"+a+" - \\sqrt{"+m+"}":d<0?"-\\frac{"+a+" + \\sqrt{"+m+"}}{"+-d+"}":"\\frac{"+a+" + \\sqrt{"+m+"}}{"+d+"}";
const RD={
1:[
()=>{const m=pk([2,3,5,6,7]),k=R.int(1,5),a=k*m;
return QN("Rends rationnel le dénominateur : "+M("\\frac{"+a+"}{\\sqrt{"+m+"}}")+" (forme "+M("a\\sqrt{b}")+").",k*Math.sqrt(m),M("\\frac{"+a+"\\sqrt{"+m+"}}{"+m+"} = "+(k===1?"":k)+"\\sqrt{"+m+"}")+".",{ctx:"simple",radical:true,canon:(k===1?"":k)+"√"+m,guide:[GS("On multiplie haut et bas par "+M("\\sqrt{"+m+"}")+" : nouveau dénominateur ?",m,M(m)+"."),GSR("Résultat ?",k*Math.sqrt(m),M((k===1?"":k)+"\\sqrt{"+m+"}")+".")],traps:[TR(a*Math.sqrt(m),"Le dénominateur devient "+m+" : il faut diviser."),TR(a/ m,"Il reste une racine au numérateur.")]});},
()=>{const m=pk([2,3,5]),k=R.int(2,6);
return QN("Écris sans racine au dénominateur : "+M("\\frac{"+k+"}{\\sqrt{"+m+"}}")+". Donne la valeur exacte (touche √).",k/ Math.sqrt(m),M("\\frac{"+k+"\\sqrt{"+m+"}}{"+m+"}"+(gR(k,m)>1?" = "+rq(k,m,m):""))+".",{ctx:"fraction",guide:[GS("Nouveau dénominateur ?",m,M(m)+"."),GSR("Résultat ?",k/ Math.sqrt(m),M("\\frac{"+k+"\\sqrt{"+m+"}}{"+m+"}"+(gR(k,m)>1?" = "+rq(k,m,m):""))+".")],traps:[TR(k*Math.sqrt(m),"Divise par "+m+".")]});},
()=>{const m=pk([2,3,5]),k=R.int(1,4),v=k*k*m;
return QN("Calcule "+M("\\left(\\frac{"+k*m+"}{\\sqrt{"+m+"}}\\right)^2")+".",v,M("\\frac{"+k*m+"}{\\sqrt{"+m+"}} = "+(k===1?"":k)+"\\sqrt{"+m+"}")+", au carré "+M(v)+".",{ctx:"carre",guide:[GS("Carré du numérateur ?",k*k*m*m,M(k*k*m*m)+"."),GS("Divisé par "+M(m)+" ?",v,M(v)+".")],traps:[TR(k*k*m*m,"Le dénominateur au carré vaut "+m+".")]});},
],
2:[
()=>{const m=pk([2,3,5,6,7]),a=R.int(1,3);if(a*a===m)return null;const d=a*a-m;

const fin=d===1?a+" - \\sqrt{"+m+"}":d===-1?"\\sqrt{"+m+"} - "+a:d<0?"\\frac{\\sqrt{"+m+"} - "+a+"}{"+-d+"}":"\\frac{"+a+" - \\sqrt{"+m+"}}{"+d+"}";
return QN("Rends rationnel le dénominateur de "+M("\\frac{1}{"+a+" + \\sqrt{"+m+"}}")+". Donne la valeur exacte (touche √).",1/(a+Math.sqrt(m)),"On multiplie par le conjugué "+M(a+" - \\sqrt{"+m+"}")+" : "+M("\\frac{"+a+" - \\sqrt{"+m+"}}{"+a*a+" - "+m+"} = \\frac{"+a+" - \\sqrt{"+m+"}}{"+d+"}"+(Math.abs(d)===1||d<0?" = "+fin:""))+".",{ctx:"conjugue",guide:[GS("Dénominateur "+M("("+a+" + \\sqrt{"+m+"})("+a+" - \\sqrt{"+m+"})")+" ?",d,M(a*a+" - "+m+" = "+d)+"."),GSR("Résultat ?",1/(a+Math.sqrt(m)),M(fin)+".")],traps:[TR((a+Math.sqrt(m))/ d,"On multiplie par le CONJUGUÉ (signe opposé)."),TR((a-Math.sqrt(m))/(a*a+m),"(a + b)(a − b) = a² − b².")]});},
()=>{const m=pk([2,3,5]),k=R.int(2,5),v=(2*k)/ Math.sqrt(m)+Math.sqrt(m);
return QN("Simplifie "+M("\\frac{"+2*k+"}{\\sqrt{"+m+"}} + \\sqrt{"+m+"}")+" (valeur exacte, touche √).",v,M("\\frac{"+2*k+"\\sqrt{"+m+"}}{"+m+"} + \\sqrt{"+m+"} = \\frac{"+(2*k+m)+"\\sqrt{"+m+"}}{"+m+"}"+(gR(2*k+m,m)>1?" = "+rq(2*k+m,m,m):""))+".",{ctx:"somme",guide:[GSR("Premier terme rendu rationnel ?",(2*k)/ Math.sqrt(m),M("\\frac{"+2*k+"\\sqrt{"+m+"}}{"+m+"}"+(gR(2*k,m)>1?" = "+rq(2*k,m,m):""))+"."),GSR("Somme ?",v,M(rq(2*k+m,m,m))+".")],traps:[TR(Math.sqrt(m)*(2*k+1),"Mets au même dénominateur.")]});},
()=>{const m=pk([2,3,5]),k=R.int(2,6);
return QN("Un rectangle a une aire de "+M(k*m)+" cm² et une largeur de "+M("\\sqrt{"+m+"}")+" cm. Calcule sa longueur (valeur exacte, touche √).",k*Math.sqrt(m),M("\\frac{"+k*m+"}{\\sqrt{"+m+"}} = "+k+"\\sqrt{"+m+"}")+" cm.",{ctx:"rectangle",radical:true,canon:k+"√"+m,guide:[GSR("Longueur ?",k*Math.sqrt(m),M(k+"\\sqrt{"+m+"}")+" cm.")],traps:[TR(k*m*Math.sqrt(m),"Aire ÷ largeur : on divise."),TR(k,"Rends rationnel : multiplie par "+M("\\frac{\\sqrt{"+m+"}}{\\sqrt{"+m+"}}")+".")]});},
],
3:[
()=>{const a=pk([3,4,5]),m=pk([2,3,5,7]);if(a*a===m)return null;const d=a*a-m,v=(2*a)/ d;
return QN("Calcule "+M("\\frac{1}{"+a+" - \\sqrt{"+m+"}} + \\frac{1}{"+a+" + \\sqrt{"+m+"}}")+" (fraction).",v,"Même dénominateur "+M("("+a+")^2 - "+m+" = "+d)+" ; numérateur "+M("("+a+" + \\sqrt{"+m+"}) + ("+a+" - \\sqrt{"+m+"}) = "+2*a)+" : "+M(fT(v))+".",{ctx:"somme-conj",guide:[GS("Dénominateur commun ?",d,M(d)+"."),GS("Numérateur ?",2*a,M(2*a)+" (les racines s'annulent)."),GS("Résultat ?",v,M(fT(v))+".")],traps:[TR(2/ d,"Le numérateur vaut 2a, pas 2."),TR((2*a)/(a*a+m),"\\((a - \\sqrt{m})(a + \\sqrt{m}) = a^2 - m\\).")]});},
()=>{const m=pk([2,3,5]),k=R.int(2,6),v=(k*k*m)/ m;
return QN("Calcule "+M("\\left(\\frac{"+k+"}{\\sqrt{"+m+"}}\\right)^2 \\cdot "+m)+" ?",k*k,M("\\frac{"+k*k+"}{"+m+"} \\cdot "+m+" = "+k*k)+".",{ctx:"verif",guide:[GS(M("\\left(\\frac{"+k+"}{\\sqrt{"+m+"}}\\right)^2")+" (fraction) ?",(k*k)/ m,M(fT((k*k)/ m))+"."),GS("Fois "+M(m)+" ?",k*k,M(k*k)+".")],traps:[TR(k*k*m,M("(\\sqrt{"+m+"})^2 = "+m)+" au dénominateur.")]});},
()=>{const m=pk([2,3]),a=pk([1,2]),d=a*a-m,v=(a+Math.sqrt(m))/ d;
return QN("Rends rationnel : "+M("\\frac{\\sqrt{"+m+"} + "+a+"}{"+a+" - \\sqrt{"+m+"}} \\cdot \\frac{1}{\\sqrt{"+m+"} + "+a+"}")+" (valeur exacte, touche √).",1/(a-Math.sqrt(m)),"On simplifie d'abord par "+M("\\sqrt{"+m+"} + "+a)+" : "+M("\\frac{1}{"+a+" - \\sqrt{"+m+"}} = \\frac{"+a+" + \\sqrt{"+m+"}}{"+d+"}"+(d===1||d<0?" = "+conjS(a,m,d):""))+".",{ctx:"simplifier",guide:[GSR("Après simplification, "+M("\\frac{1}{"+a+" - \\sqrt{"+m+"}}")+" rendu rationnel ?",1/(a-Math.sqrt(m)),M(conjS(a,m,d))+".")],traps:[TR(v*d*d,"Le dénominateur vaut "+d+"."),TR(-1/(a-Math.sqrt(m)),"Attention au signe : "+a*a+" − "+m+" = "+d+".")]});},
],
};


const FR={
1:[
()=>{const a=nz(-7,7),k=nz(-6,6);if(a===k)return null;
return QX("Simplifie "+M("\\frac{"+poly(pmul([1,-a],[1,-k]))+"}{"+xm(a)+"}")+" (pour "+M("x \\ne "+a)+").",xs(k),"nodiv","Le numérateur vaut "+M("("+xm(a)+")("+xm(k)+")")+" : "+M(xm(k))+".",{ctx:"trinome",guide:[GX("Factorise le numérateur","("+xs(a)+")*("+xs(k)+")",M("("+xm(a)+")("+xm(k)+")")+"."),GX("Après simplification",xs(k),M(xm(k))+".")],traps:[TX(xs(-k),"Attention au signe du facteur restant.")]});},
()=>{const k=R.int(1,8);
return QX("Simplifie "+M("\\frac{x^2 - "+k*k+"}{x + "+k+"}")+".","x-"+k,"nodiv","Différence de carrés : "+M("\\frac{(x - "+k+")(x + "+k+")}{x + "+k+"} = x - "+k)+".",{ctx:"diff-carres",guide:[GX("Factorise le numérateur","(x-"+k+")*(x+"+k+")",M("(x - "+k+")(x + "+k+")")+"."),GX("Résultat","x-"+k,M("x - "+k)+".")],traps:[TX("x+"+k,"C'est le facteur \\(x + "+k+"\\) qui se simplifie."),TX("x-"+k*k,"On ne simplifie pas terme à terme.")]});},
()=>{const a=R.int(2,6),k=nz(-6,6);
return QX("Simplifie "+M("\\frac{"+a+"x "+(a*k<0?"- "+-a*k:"+ "+a*k)+"}{"+a+"}")+".","x"+(k<0?k:"+"+k),"nodiv","Mise en évidence : "+M("\\frac{"+a+"(x "+(k<0?"- "+-k:"+ "+k)+")}{"+a+"}")+".",{ctx:"evidence",guide:[GX("Après mise en évidence de "+M(a)+" au numérateur",a+"*(x"+(k<0?k:"+"+k)+")",M(a+"(x "+(k<0?"- "+-k:"+ "+k)+")")+"."),GX("Résultat","x"+(k<0?k:"+"+k),M("x "+(k<0?"- "+-k:"+ "+k))+".")],traps:[TX("x+"+a*k,"On divise TOUT le numérateur par "+a+".")]});},
],
2:[
()=>{const a=nz(-5,5),b=nz(-5,5),c=nz(-5,5);if(new Set([a,b,c]).size<3)return null;
return QX("Simplifie "+M("\\frac{"+poly(pmul([1,-a],[1,-b]))+"}{"+poly(pmul([1,-a],[1,-c]))+"}")+".","("+xs(b)+")/("+xs(c)+")","","Facteur commun "+M(xm(a))+" : "+M("\\frac{"+xm(b)+"}{"+xm(c)+"}")+".",{ctx:"deux-trinomes",guide:[GX("Factorise le numérateur","("+xs(a)+")*("+xs(b)+")",M("("+xm(a)+")("+xm(b)+")")+"."),GX("Résultat","("+xs(b)+")/("+xs(c)+")",M("\\frac{"+xm(b)+"}{"+xm(c)+"}")+".")],traps:[TX("("+xs(-b)+")/("+xs(-c)+")","Zéro \\(p\\) ↔ facteur \\((x - p)\\).")]});},
()=>{const k=R.int(1,6);
return QX("Simplifie "+M("\\frac{"+k+" - x}{x - "+k+"}")+".","-1","",M(k+" - x = -(x - "+k+")")+" : le quotient vaut "+M("-1")+".",{ctx:"oppose",guide:[GX("Écris "+M(k+" - x")+" avec "+M("x - "+k),"-(x-"+k+")",M("-(x - "+k+")")+"."),GX("Résultat","-1",M("-1")+".")],traps:[TX("1","\\("+k+" - x\\) est l'OPPOSÉ de \\(x - "+k+"\\).")]});},
()=>{const a=R.int(2,5),k=R.int(1,6);
return QX("Simplifie "+M("\\frac{"+a+"x^2 - "+a*k*k+"}{"+a+"x + "+a*k+"}")+".","x-"+k,"nodiv",M("\\frac{"+a+"(x - "+k+")(x + "+k+")}{"+a+"(x + "+k+")} = x - "+k)+".",{ctx:"evidence-diff",guide:[GX("Numérateur factorisé",a+"*(x-"+k+")*(x+"+k+")",M(a+"(x - "+k+")(x + "+k+")")+"."),GX("Résultat","x-"+k,M("x - "+k)+".")],traps:[TX(a+"*(x-"+k+")","Le "+a+" se simplifie aussi (il est au dénominateur).")]});},
],
3:[
()=>{const a=nz(-4,4),b=nz(-4,4);if(a===b)return null;
return QX("Simplifie "+M("\\frac{1}{"+xm(a)+"} - \\frac{1}{"+xm(b)+"}")+" en une seule fraction.","("+(a-b)+")/(("+xs(a)+")*("+xs(b)+"))","onefrac",M("\\frac{("+xm(b)+") - ("+xm(a)+")}{("+xm(a)+")("+xm(b)+")} = \\frac{"+(a-b)+"}{("+xm(a)+")("+xm(b)+")}")+".",{ctx:"difference",guide:[GX("Numérateur après réduction",String(a-b),M(a-b)+"."),GX("Une seule fraction","("+(a-b)+")/(("+xs(a)+")*("+xs(b)+"))",M("\\frac{"+(a-b)+"}{("+xm(a)+")("+xm(b)+")}")+".")],traps:[TX("("+(b-a)+")/(("+xs(a)+")*("+xs(b)+"))","Attention à l'ordre : \\((x - b) - (x - a) = a - b\\).")]});},
()=>{const a=nz(-4,4),k=R.int(2,5);
return QX("Simplifie "+M("\\frac{"+poly([1,-a])+"}{"+k+"} \\cdot \\frac{"+2*k+"}{"+poly(pmul([1,-a],[1,a]))+"}")+".","2/(x"+(a<0?a:"+"+a)+")","",M(poly(pmul([1,-a],[1,a]))+" = ("+xm(a)+")("+xm(-a)+")")+" : "+M("\\frac{2}{"+xm(-a)+"}")+".",{ctx:"produit",guide:[GX("Factorise "+M(poly(pmul([1,-a],[1,a]))),"("+xs(a)+")*("+xs(-a)+")",M("("+xm(a)+")("+xm(-a)+")")+"."),GX("Résultat","2/(x"+(a<0?a:"+"+a)+")",M("\\frac{2}{"+xm(-a)+"}")+".")],traps:[TX("2/(x"+(a<0?"+"+-a:"-"+a)+")","C'est "+M("("+xm(a)+")")+" qui se simplifie.")]});},
()=>{const a=nz(-5,5);
return QX("Simplifie "+M("\\frac{x^2 "+(2*a<0?"- "+-2*a:"+ "+2*a)+"x + "+a*a+"}{x^2 - "+a*a+"}")+".","(x"+(a<0?a:"+"+a)+")/(x"+(a<0?"+"+-a:"-"+a)+")","","Carré parfait et différence de carrés : "+M("\\frac{("+xm(-a)+")^2}{("+xm(-a)+")("+xm(a)+")} = \\frac{"+xm(-a)+"}{"+xm(a)+"}")+".",{ctx:"carre-parfait",guide:[GX("Numérateur factorisé","("+xs(-a)+")^2",M("("+xm(-a)+")^2")+"."),GX("Résultat","(x"+(a<0?a:"+"+a)+")/(x"+(a<0?"+"+-a:"-"+a)+")",M("\\frac{"+xm(-a)+"}{"+xm(a)+"}")+".")],traps:[TX("1","Il reste un facteur en haut et en bas.")]});},
],
};


FR[3].push(()=>{const a=R.int(1,7),s=pk([1,-1]),k=R.int(2,4),m=R.int(2,5),d=xm(-s*a),r=xm(s*a),A=a*a;
const e=k+"*("+xs(s*a)+")";
return QX("Simplifie "+M("\\frac{x^2 - "+A+"}{"+m+"x} \\div \\frac{"+d+"}{"+k*m+"x}")+" (pour les valeurs de "+M("x")+" permises).",e,"nodiv",
"Diviser, c'est multiplier par l'inverse : "+M("\\frac{x^2 - "+A+"}{"+m+"x} \\cdot \\frac{"+k*m+"x}{"+d+"} = \\frac{(x - "+a+")(x + "+a+") \\cdot "+k*m+"x}{"+m+"x \\cdot ("+d+")} = "+k+"("+r+")")+".",
{ctx:"division",guide:[GX("Multiplie par l'inverse de la deuxième fraction : écris le produit obtenu","(x^2-"+A+")/("+m+"*x)*("+k*m+"*x)/("+xs(-s*a)+")",M("\\frac{x^2 - "+A+"}{"+m+"x} \\cdot \\frac{"+k*m+"x}{"+d+"}")+"."),
GX("Factorise "+M("x^2 - "+A),"(x-"+a+")*(x+"+a+")",M("(x - "+a+")(x + "+a+")")+"."),GX("Après simplification",e,M(k+"("+r+")")+".")],
traps:[TX("(x^2-"+A+")*("+xs(-s*a)+")/("+k*m*m+"*x^2)","On ne multiplie pas directement : diviser, c'est multiplier par l'INVERSE de la deuxième fraction."),TX("("+xs(s*a)+")/"+k,"C'est la deuxième fraction qu'on retourne, pas la première.")]});});


const VI={
1:[
()=>{const a=nz(-8,8);
return QSet("Quelle est la valeur interdite de "+M("\\frac{3x}{"+xm(a)+"}")+" ?",[a],M(xm(a)+" = 0 \\iff x = "+a)+".",{ctx:"simple",guide:[GSet("Valeur interdite ?",[a],M(a)+".")],traps:[TSet([-a],"Résous "+xm(a)+" = 0 : attention au signe."),TSet([0],"On regarde le DÉNOMINATEUR.")]});},
()=>{const k=R.int(1,9);
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{x + 1}{x^2 - "+k*k+"}")+" ?",[-k,k],M("x^2 = "+k*k+" \\iff x = \\pm "+k)+".",{ctx:"carre",guide:[GSet("Valeurs interdites ?",[-k,k],M("\\pm "+k)+".")],traps:[TSet([k],M("x^2 = "+k*k)+" a deux solutions."),TSet([-1],"On regarde le dénominateur, pas le numérateur.")]});},
()=>{const a=pk([2,3,4,5]),z=nz(-5,5);
return QSet("Quelle est la valeur interdite de "+M("\\frac{1}{"+a+"x "+(a*z>0?"- "+a*z:"+ "+-a*z)+"}")+" ?",[z],M(a+"x = "+a*z+" \\iff x = "+z)+".",{ctx:"lineaire",guide:[GSet("Valeur interdite ?",[z],M(z)+".")],traps:[TSet([a*z],"Divise par "+a+"."),TSet([-z],"Attention au signe.")]});},
],
2:[
()=>{const p=nz(-6,5),q=p+R.int(1,7);
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{5}{"+poly([1,-(p+q),p*q])+"}")+" ?",[p,q],M(poly([1,-(p+q),p*q])+" = ("+xm(p)+")("+xm(q)+")")+" : "+M(p)+" et "+M(q)+".",{ctx:"trinome",guide:[GSet("Valeurs interdites ?",[p,q],M(p)+" et "+M(q)+".")],traps:[TSet([-p,-q],"Les zéros de \\((x - p)(x - q)\\) sont \\(p\\) et \\(q\\).")]});},
()=>{const a=nz(-5,5),b=nz(-5,5);if(a===b)return null;
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{1}{"+xm(a)+"} + \\frac{2}{"+xm(b)+"}")+" ?",[a,b],"Chaque dénominateur doit être non nul : "+M(a)+" et "+M(b)+".",{ctx:"somme",guide:[GSet("Valeurs interdites ?",[a,b],M(a)+" et "+M(b)+".")],traps:[TSet([a],"Il y a deux dénominateurs.")]});},
()=>{const a=nz(-6,6);
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{x}{x^2 "+(a<0?"+ "+-a:"- "+a)+"x}")+" ?",[0,a],M("x("+xm(a)+") = 0")+" : "+M(0)+" et "+M(a)+".",{ctx:"evidence",guide:[GSet("Valeurs interdites ?",[0,a],M(0)+" et "+M(a)+".")],traps:[TSet([a],"N'oublie pas \\(x = 0\\) (même si la fraction se simplifie, 0 reste interdit).")]});},
],
3:[
()=>{const p=R.int(1,4);
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{1}{x^3 - "+p*p+"x}")+" ?",[0,-p,p],M("x(x^2 - "+p*p+") = x(x - "+p+")(x + "+p+")")+" : "+M("0")+", "+M(-p)+" et "+M(p)+".",{ctx:"cube",guide:[GSet("Valeurs interdites ?",[0,-p,p],M("0, \\pm "+p)+".")],traps:[TSet([-p,p],"N'oublie pas \\(x = 0\\)."),TSet([0],"\\(x^2 - "+p*p+"\\) s'annule aussi.")]});},
()=>{const b=R.int(-3,3),c=R.int(Math.ceil((b*b)/ 4)+1,9);
return QN("Combien de valeurs interdites a "+M("\\frac{2}{"+poly([1,b,c])+"}")+" ?",0,M("\\Delta = "+(b*b-4*c))+" < 0 : le dénominateur ne s'annule jamais.",{ctx:"delta",guide:[GS(M("\\Delta")+" ?",b*b-4*c,M(b*b-4*c)+"."),GS("Nombre de valeurs interdites ?",0,"0.")],traps:[TR(2,"Δ < 0 : pas de zéro."),TR(1,"Calcule Δ.")]});},
()=>{const a=nz(-4,4),b=nz(-4,4);if(a===b||a===-b)return null;
return QSet("Quelles sont les valeurs interdites de "+M("\\frac{\\frac{1}{"+xm(a)+"}}{"+xm(b)+"}")+" ?",[a,b],"Deux dénominateurs : "+M(xm(a))+" et "+M(xm(b))+" ; "+M(a)+" et "+M(b)+".",{ctx:"etagee",guide:[GSet("Valeurs interdites ?",[a,b],M(a)+" et "+M(b)+".")],traps:[TSet([b],"Le dénominateur intérieur compte aussi.")]});},
],
};


const EP={
1:[
()=>{const m=R.int(3,8),b=R.int(1,9);
return QN("Pour quelle valeur de "+M("m")+" l'équation "+M("(m - "+m+")x = "+b)+" n'a-t-elle aucune solution ?",m,"Si "+M("m = "+m)+" : "+M("0 \\cdot x = "+b)+", impossible.",{ctx:"aucune",guide:[GS("Le coefficient de x doit valoir… ?",0,"0."),GS(M("m")+" ?",m,M(m)+".")],traps:[TR(-m,"\\(m - "+m+" = 0\\) donne \\(m = "+m+"\\)."),TR(b,"On regarde le coefficient de \\(x\\).")]});},
()=>{const m=R.int(2,6),x=R.int(2,6);
return QN("Pour quelle valeur de "+M("m")+" le nombre "+M(x)+" est-il solution de "+M("mx + 3 = "+(m*x+3))+" ?",m,"On remplace "+M("x = "+x)+" : "+M(x+"m + 3 = "+(m*x+3))+", donc "+M("m = "+m)+".",{ctx:"solution",guide:[GS(M(x+"m")+" = ?",m*x,M(m*x)+"."),GS(M("m")+" ?",m,M(m)+".")],traps:[TR(m*x,"Divise par "+x+"."),TR(x,"On cherche m, pas x.")]});},
()=>{const m=nz(-5,5),k=R.int(2,6);
return QN("Résous "+M("(m + 1)x = "+k+"(m + 1)")+" pour "+M("m = "+m)+(m===-1?" ":"")+". Que vaut "+M("x")+" ?",k,M("m + 1 = "+(m+1))+" ≠ 0 : on divise, "+M("x = "+k)+".",{ctx:"simple",guide:[GS(M("m + 1")+" ?",m+1,M(m+1)+"."),GS(M("x")+" ?",k,M(k)+".")],traps:[TR(k*(m+1),"Divise les deux membres par m + 1.")]});},
],
2:[
()=>{const k=R.int(2,7);
return QN("Pour quelle valeur positive de "+M("m")+" l'équation "+M("x^2 + mx + "+k*k+" = 0")+" a-t-elle une seule solution ?",2*k,M("\\Delta = m^2 - "+4*k*k+" = 0 \\iff m = \\pm "+2*k)+".",{ctx:"delta-nul",guide:[GS(M("m^2")+" ?",4*k*k,M(4*k*k)+"."),GS(M("m")+" (positif) ?",2*k,M(2*k)+".")],traps:[TR(k,"\\(\\Delta = m^2 - 4 \\cdot "+k*k+"\\)."),TR(4*k*k,"N'oublie pas la racine.")]});},
()=>{const a=R.int(2,5),b=R.int(1,8);
return QN("Pour quelle valeur de "+M("m")+" l'équation "+M(a+"x + m = "+a+"x + "+b)+" a-t-elle une infinité de solutions ?",b,"Les x s'annulent : "+M("m = "+b)+" donne une égalité toujours vraie.",{ctx:"infinite",guide:[GS(M("m")+" ?",b,M(b)+".")],traps:[TR(0,"Il faut m = "+b+" pour que l'égalité soit vraie pour tout x."),TR(b/ a,"Les x s'annulent : m = "+b+".")]});},
()=>{const m=R.int(2,6),x0=R.int(1,5),c=m*x0*x0-x0;
return QN("Le nombre "+M(x0)+" est solution de "+M("mx^2 - x = "+c)+". Calcule "+M("m")+".",m,M("m \\cdot "+x0*x0+" - "+x0+" = "+c)+", donc "+M("m = "+m)+".",{ctx:"deg2",guide:[GS(M(x0*x0+"m")+" ?",m*x0*x0,M(m*x0*x0)+"."),GS(M("m")+" ?",m,M(m)+".")],traps:[TR((c+x0)/ x0,"\\(x^2 = "+x0*x0+"\\).")]});},
],
3:[
()=>{const k=R.int(1,6);
return QN("Pour quelle valeur de "+M("m")+" l'équation "+M("(m^2 - "+k*k+")x = m - "+k)+" a-t-elle une infinité de solutions ?",k,"Il faut "+M("m^2 - "+k*k+" = 0")+" et "+M("m - "+k+" = 0")+" : "+M("m = "+k)+". (Pour "+M("m = -"+k)+" : "+M("0 = "+-2*k)+", aucune solution.)",{ctx:"infinite2",guide:[GS("Valeur positive de m annulant "+M("m^2 - "+k*k)+" ?",k,M(k)+"."),GS(M("m")+" ?",k,M(k)+" (m = −"+k+" donne une impossibilité).")],traps:[TR(-k,"Pour m = −"+k+" : 0 = "+-2*k+", aucune solution.")]});},
()=>{const k=R.int(2,6),d=pk([1,4,9]);
return QN("Pour quelle valeur de "+M("m")+" les solutions de "+M("x^2 - "+2*k+"x + m = 0")+" sont-elles distantes de "+M(2*Math.sqrt(d))+" ?",k*k-d,"Solutions "+M(k+" \\pm \\sqrt{"+k*k+" - m}")+" ; écart "+M("2\\sqrt{"+k*k+" - m} = "+2*Math.sqrt(d))+", donc "+M(k*k+" - m = "+d)+", "+M("m = "+(k*k-d))+".",{ctx:"ecart",guide:[GS(M(k*k+" - m")+" ?",d,M(d)+"."),GS(M("m")+" ?",k*k-d,M(k*k-d)+".")],traps:[TR(k*k+d,"\\("+k*k+" - m = "+d+"\\)."),TR(k*k,"Δ = 0 donnerait une seule solution.")]});},
()=>{const k=R.int(2,8);
return QN("Pour quelles valeurs de "+M("m")+" l'équation "+M("x^2 + "+k*k+" = m")+" a-t-elle deux solutions ? Donne la plus petite valeur entière de "+M("m")+" qui convient.",k*k+1,M("x^2 = m - "+k*k)+" : deux solutions si "+M("m > "+k*k)+" ; plus petit entier "+M(k*k+1)+".",{ctx:"seuil",guide:[GS("Seuil (une seule solution) ?",k*k,M(k*k)+"."),GS("Plus petit entier ?",k*k+1,M(k*k+1)+".")],traps:[TR(k*k,"\\(m = "+k*k+"\\) donne une seule solution \\((x = 0)\\)."),TR(k,"\\(x^2 = m - "+k*k+"\\).")]});},
],
};

const PROBS={
vabs:[()=>P("Sur la droite des nombres, A = −3 et B = 5.",[["a) Distance AB",8],["b) Abscisse du milieu",1],["c) Nombre d'entiers x avec |x − 1| ≤ 4",9]],["|5 − (−3)|.","De −3 à 5."],"a) 8 ; b) 1 ; c) de −3 à 5 : 9.")],
ratden:[()=>P("A = 6/√3 et B = 1/(2 − √3).",[["a) A² ",12],["b) Dénominateur de B après conjugué",1],["c) B − √3",2]],["A = 2√3.","(2 − √3)(2 + √3) = 1."],"a) 12 ; b) 1 ; c) B = 2 + √3, donc 2.")],
fracrat:[()=>P("F(x) = (x² − 9)/(x² + 3x).",[["a) Nombre de valeurs interdites",2],["b) F(1) (fraction)",-2],["c) F(3)",0]],["x(x + 3).","F(x) = (x − 3)/x pour x ≠ −3."],"a) 0 et −3 ; b) −2 ; c) 0.")],
valint:[()=>P("f(x) = 1/(x² − 4x).",[["a) Plus petite valeur interdite",0],["b) Plus grande",4],["c) f(2) (fraction)",-1/ 4]],["x(x − 4).","4 − 8 = −4."],"a) 0 ; b) 4 ; c) "+M("-\\frac{1}{4}")+".")],
eqparam:[()=>P("Équation x² − 6x + m = 0.",[["a) m pour une seule solution",9],["b) Solution alors",3],["c) Plus grand entier m avec deux solutions",8]],["Δ = 36 − 4m.","Δ > 0 ⇔ m < 9."],"a) 9 ; b) 3 ; c) 8.")],
};

const ALL={vabs:VA,ratden:RD,fracrat:FR,valint:VI,eqparam:EP};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickForm(lv[Math.min(Math.max(d,1),3)]);
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}
Object.assign(HINTS_EXTRA,{
vabs:"\\(|a|\\) est la distance de a à zéro ; \\(|a - b|\\) est la distance entre a et b. \\(|X| = d\\) donne deux cas : \\(X = d\\) ou \\(X = -d\\).",
ratden:"Multiplie haut et bas par \\(\\sqrt{m}\\) ; avec \\(a \\pm \\sqrt{m}\\), multiplie par le conjugué : \\((a + \\sqrt{m})(a - \\sqrt{m}) = a^2 - m\\).",
fracrat:"Factorise numérateur et dénominateur (mise en évidence, identités, trinôme), puis simplifie les facteurs communs (jamais terme à terme).",
valint:"Valeurs interdites : celles qui annulent un dénominateur. Factorise le dénominateur ; n'oublie aucun facteur.",
eqparam:"Coefficient de x nul : aucune ou une infinité de solutions. Au 2e degré : Δ = 0 (une), Δ > 0 (deux), Δ < 0 (aucune).",
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
vabs:["Calculer, distance","Équations, compter des entiers","Équations à deux cas, aucune solution"],
ratden:["Dénominateur √m","Conjugué, sommes","Sommes de conjugués, simplifications"],
fracrat:["Simplifier (trinôme, différence de carrés)","Facteur commun, opposé","Une seule fraction, produits, quotients"],
valint:["Une ou deux valeurs","Trinôme, sommes, mise en évidence","Degré 3, Δ < 0, fraction étagée"],
eqparam:["Aucune solution, paramètre par une solution","Δ = 0, infinité, degré 2","Infinité, écart des solutions, seuil"],
});





[["fracconv",1.5,"CN"],["sci",1.6,"CN"],["prio",3,"CN"],["scicalc",7.5,"CN"],["racprop",8.5,"CN"],["monomes",10.5,"CA"]].forEach(([id,rk,ch])=>{
const n=NOTIONS.find((x)=>x.id===id);
if(!n||n.MP!==undefined)return;
n.MP=[12,"S1"];
if(typeof ORDRE!=="undefined"&&ORDRE.MP&&ORDRE.MP[id]===undefined)ORDRE.MP[id]=rk;
if(typeof ORDRE_THEME!=="undefined"&&ORDRE_THEME.MP&&!ORDRE_THEME.MP[id])ORDRE_THEME.MP[id]=ch;
});
})();




(function(){
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const nz=(a,b)=>{let v;do v=R.int(a,b);while(v===0);return v;};
const r6=(v)=>+(+v).toFixed(6);

const N=(v)=>{let[i,f]=String(r6(v)).split(".");if(i.replace("-","").length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return i+(f?"{,}"+f:"");};
const C=(v)=>{if(Number.isInteger(r6(v)))return N(v);let[i,f]=r6(v).toFixed(2).split(".");if(i.replace("-","").length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return i+"{,}"+f;};
const par=(v)=>(v<0?"("+N(v)+")":N(v));
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const p15=(v)=>+(+v).toPrecision(15);
const Qv=(q,value,sol,o={})=>{const x={q,spec:{kind:"value",value:p15(value)},sol,guide:o.guide,traps:keep(p15(value),o.traps),ctx:o.ctx};if(o.fig)x.fig=o.fig;return x;};
const G=(ask,value,sol)=>GS(ask,p15(value),sol);
const TR=(v,m)=>TRAP(r6(v),m);
const P=(q,parts,hints,sol)=>({q,parts:parts.map(([label,value])=>({label,spec:{kind:"value",value}})),hints,sol});
const who=()=>pk(["Lina","Noé","Inès","Yanis","Mia","Sam","Léa","Tom"]);


const dec=(lo,hi,k)=>{let n;do n=R.int(Math.round(lo*10**k),Math.round(hi*10**k));while(k>0&&n%10===0);return r6(n/ 10**k);};
const nd=(v)=>{const s=String(r6(v));return s.includes(".")?s.split(".")[1].length:0;};
const roundTo=(v,s)=>Math.round(v/ s)*s;
const UNIT={1000:"au millier",100:"à la centaine",10:"à la dizaine",1:"à l'unité",0.1:"au dixième",0.01:"au centième"};


const OG={
1:[
()=>{const s=pk([10,100,1000]),v=R.int(s*3,s*98)+R.int(1,s-1)*(s>1?1:0);if(v%s===0)return null;const r=roundTo(v,s),lo=Math.floor(v/ s)*s;
return Qv("Arrondis "+M(N(v))+" "+UNIT[s]+".",r,M(N(lo))+" et "+M(N(lo+s))+" encadrent "+M(N(v))+" ; le plus proche est "+M(N(r))+".",
{ctx:"arrondir",guide:[G(UNIT[s][0].toUpperCase()+UNIT[s].slice(1)+", "+M(N(v))+" est entre "+M(N(lo))+" et quel nombre ?",lo+s,M(N(lo+s))+"."),G("Lequel des deux est le plus proche de "+M(N(v))+" ?",r,"On regarde le chiffre juste après : "+(r===lo?"moins de 5, on arrondit vers le bas.":"5 ou plus, on arrondit vers le haut.")+" "+M(N(r))+".")],
traps:[TR(r===lo?lo+s:lo,"Regarde le chiffre juste à droite de la position demandée : 5 ou plus → vers le haut."),TR(Math.floor(v/ s),"Tu as écrit seulement les premiers chiffres : un arrondi garde la valeur du nombre (des zéros jusqu'aux unités).")]});},
()=>{const s=pk([100,1000]),a=R.int(s*2,s*9)+R.int(1,s-1),b=R.int(s*2,s*9)+R.int(1,s-1),add=R.rand()<0.5;if(!add&&a<b)return null;if(a%s===0||b%s===0)return null;
const A=roundTo(a,s),B=roundTo(b,s),v=add?A+B:A-B;
return Qv("Estime "+M(N(a)+(add?" + ":" - ")+N(b))+" en arrondissant chaque nombre "+UNIT[s]+".",v,M(N(a)+" \\approx "+N(A))+", "+M(N(b)+" \\approx "+N(B))+" : "+M(N(A)+(add?" + ":" - ")+N(B)+" = "+N(v))+".",
{ctx:add?"somme":"difference",guide:[G(M(N(a))+" arrondi "+UNIT[s]+" ?",A,M(N(A))+"."),G(M(N(b))+" arrondi "+UNIT[s]+" ?",B,M(N(B))+"."),G("Estimation ?",v,M(N(v))+".")],
traps:[TR(add?a+b:a-b,"C'est le calcul exact ; on demande une estimation avec les nombres arrondis."),TR(add?Math.floor(a/ s)*s+Math.floor(b/ s)*s:Math.floor(a/ s)*s-Math.floor(b/ s)*s,"Arrondir n'est pas tronquer : regarde le chiffre suivant.")]});},
()=>{const c=pk([["Un vélo coûte","et un casque","le prix total"],["Un séjour à l'hôtel coûte","et le billet de train","le prix du voyage"],["Une console coûte","et un jeu","le prix total"]]),a=R.int(120,980),b=R.int(21,99),A=roundTo(a,10),B=roundTo(b,10),v=A+B;if(a%10===0||b%10===0)return null;
return Qv(c[0]+" "+M(a)+" CHF "+c[1]+" "+M(b)+" CHF. Estime "+c[2]+" en arrondissant chaque prix à la dizaine.",v,M(a+" \\approx "+A)+", "+M(b+" \\approx "+B)+" : environ "+M(v)+" CHF.",
{ctx:"achats",guide:[G(M(a)+" arrondi à la dizaine ?",A,M(A)+"."),G(M(b)+" arrondi à la dizaine ?",B,M(B)+"."),G("Estimation ?",v,M(v)+" CHF.")],
traps:[TR(a+b,"On demande une estimation avec les prix arrondis."),TR(Math.floor(a/ 10)*10+Math.floor(b/ 10)*10,"Arrondir n'est pas tronquer : "+b+" s'arrondit à "+B+".")]});},
],
2:[
()=>{const a=R.int(11,99),b=R.int(11,99);if(a%10===0||b%10===0)return null;const A=roundTo(a,10),B=roundTo(b,10),v=A*B;
return Qv("Estime "+M(a+" \\cdot "+b)+" en arrondissant chaque nombre à la dizaine.",v,M(A+" \\cdot "+B+" = "+N(v))+" (le résultat exact, "+M(N(a*b))+", en est proche).",
{ctx:"produit",guide:[G(M(a)+" arrondi ?",A,M(A)+"."),G(M(b)+" arrondi ?",B,M(B)+"."),G(M(A+" \\cdot "+B)+" = ?",v,M(N(v))+".")],
traps:[TR(a*b,"On demande l'estimation, pas le calcul exact."),TR(A+B,"On multiplie, on n'additionne pas.")]});},
()=>{const p=dec(1.6,2.4,2),L=R.int(31,68);if(L%10===0)return null;const P2=roundTo(p,1)||2,L2=roundTo(L,10),v=P2*L2;
return Qv("L'essence coûte "+M(N(p))+" CHF le litre. Estime le prix de "+M(L)+" litres en arrondissant le prix à l'unité et le volume à la dizaine.",v,M(N(p)+" \\approx "+P2)+", "+M(L+" \\approx "+L2)+" : environ "+M(P2+" \\cdot "+L2+" = "+v)+" CHF.",
{ctx:"essence",guide:[G("Prix arrondi à l'unité ?",P2,M(P2)+" CHF."),G("Volume arrondi à la dizaine ?",L2,M(L2)+" L."),G("Estimation ?",v,M(v)+" CHF.")],
traps:[TR(r6(p*L),"C'est le prix exact ; on demande une estimation."),TR(P2*L,"Arrondis aussi le volume.")]});},
()=>{const a=R.int(21,89),b=R.int(21,89);if(a%10===0||b%10===0)return null;const A=roundTo(a,10),B=roundTo(b,10),est=A*B,ok=R.rand()<0.5,claimed=ok?a*b:a*b*10;
return Qv(who()+" calcule "+M(a+" \\cdot "+b)+" et trouve "+M(N(claimed))+". Pour vérifier, donne l'ordre de grandeur "+M(A+" \\cdot "+B)+".",est,M(A+" \\cdot "+B+" = "+N(est))+" : "+(ok?"le résultat "+M(N(claimed))+" est plausible.":"le résultat "+M(N(claimed))+" est environ dix fois trop grand : il y a une erreur."),
{ctx:"verifier",guide:[G("Arrondis "+M(a)+" et "+M(b)+" à la dizaine, puis multiplie. Résultat ?",est,M(N(est))+".")],
traps:[TR(claimed,"On demande l'ordre de grandeur "+A+" · "+B+", pas le résultat annoncé."),TR(A+B,"On multiplie.")]});},
],
3:[
()=>{const a=R.int(2100,9800),b=R.int(11,49),A=roundTo(a,1000),B=roundTo(b,10);if(a%1000<50||b%10===0||A%B!==0)return null;const v=A/ B;
return Qv("Estime "+M(N(a)+" \\div "+b)+" en arrondissant le premier nombre au millier et le second à la dizaine.",v,M(N(A)+" \\div "+B+" = "+N(v))+".",
{ctx:"quotient",guide:[G("Premier nombre arrondi ?",A,M(N(A))+"."),G("Second arrondi ?",B,M(B)+"."),G(M(N(A)+" \\div "+B)+" = ?",v,M(N(v))+".")],
traps:[TR(r6(a/ b),"On demande l'estimation avec les nombres arrondis."),TR(A*B,"On divise.")]});},
()=>{const n=pk([4,5,8]),tot=R.int(1900,4100),T=roundTo(tot,100);if(tot%100===0||T%n!==0)return null;const v=T/ n;
return Qv("Une association récolte "+M(N(tot))+" CHF, à partager entre "+M(n)+" projets. Estime la part de chacun en arrondissant la somme à la centaine.",v,M(N(T)+" \\div "+n+" = "+N(v))+" CHF environ.",
{ctx:"partage",guide:[G("Somme arrondie à la centaine ?",T,M(N(T))+"."),G("Part de chacun ?",v,M(N(T)+" \\div "+n+" = "+N(v))+".")],
traps:[TR(r6(tot/ n),"C'est la part exacte ; on demande une estimation."),TR(T*n,"On partage : on divise.")]});},
()=>{const a=pk([0.48,0.52,0.49,0.26,0.24,0.98,1.02,0.11,0.09]),b=R.int(180,980),A=roundTo(a,a<0.2?0.1:a<0.4?0.25:a<0.75?0.5:1),B=roundTo(b,100);if(b%100===0)return null;const v=r6(A*B);
return Qv("Ordre de grandeur de "+M(N(a)+" \\cdot "+b)+" : arrondis "+M(N(a))+" à "+M(N(A))+" et "+M(b)+" à la centaine. Résultat ?",v,M(N(A)+" \\cdot "+N(B)+" = "+N(v))+(A===0.5?" (multiplier par 0,5, c'est prendre la moitié)":A===0.25?" (le quart)":A===0.1?" (le dixième)":"")+".",
{ctx:"fois-decimal",guide:[G(M(b)+" arrondi à la centaine ?",B,M(N(B))+"."),G(M(N(A)+" \\cdot "+N(B))+" = ?",v,M(N(v))+".")],
traps:[TR(r6(a*b),"On demande l'ordre de grandeur."),TR(r6(B/ A),"On multiplie par "+N(A)+" (le résultat est plus petit que "+N(B)+").")]});},
],
};


const DA={
1:[
()=>{const a=dec(1,30,pk([1,2])),b=dec(1,30,pk([1,2,3])),v=r6(a+b);if(nd(a)===nd(b))return null;const ia=Math.floor(a),ib=Math.floor(b),fa=r6(a-ia),fb=r6(b-ib);
return Qv("Calcule : "+M(N(a)+" + "+N(b)),v,"On aligne les virgules (on complète par des zéros) : "+M(N(a)+" + "+N(b)+" = "+N(v))+".",
{ctx:"calcul",guide:[G("Parties entières : "+M(ia+" + "+ib)+" = ?",ia+ib,M(ia+ib)+"."),G("Parties décimales : "+M(N(fa)+" + "+N(fb))+" = ?",r6(fa+fb),M(N(r6(fa+fb)))+(fa+fb>=1?" (ça fait plus d'une unité, on la reporte)":"")+"."),G("Total ?",v,M(N(v))+".")],
traps:[TR(nd(a)>nd(b)?r6(a+b/ 10**(nd(a)-nd(b))):r6(b+a/ 10**(nd(b)-nd(a))),"Il faut aligner les virgules, pas les derniers chiffres."),TR(r6(ia+ib+fa+fb-1),"N'oublie pas la retenue.")]});},
()=>{const a=dec(2,40,2),b=dec(1,20,1),v=r6(a+b);
return Qv("Complète : "+M(N(a)+" + \\,?\\, = "+N(v)),b,"On cherche la différence : "+M(N(v)+" - "+N(a)+" = "+N(b))+".",
{ctx:"complete",guide:[G("Le nombre manquant est "+M(N(v)+" - "+N(a))+" = ?",b,M(N(b))+".")],traps:[TR(r6(v+a),"On cherche ce qu'il faut ajouter : on soustrait."),TR(r6(b/ 10),"Aligne les virgules.")]});},
()=>{const it=pk([["un sandwich",4,9],["un livre de poche",8,19],["une place de cinéma",12,19],["un ticket de bus",2,4],["une glace",3,7]]),p=r6(R.int(it[1]*20+1,it[2]*20-1)/ 20),billet=p<10?10:p<20?20:50,v=r6(billet-p),c=it[0];if(Number.isInteger(p))return null;
return Qv("Tu achètes "+c+" à "+M(C(p))+" CHF et tu paies avec un billet de "+M(billet)+" CHF. Combien te rend-on (en CHF) ?",v,M(billet+" - "+C(p)+" = "+C(v))+" CHF.",
{ctx:"monnaie",guide:[G("Pour arriver à l'unité supérieure "+M(Math.ceil(p))+" CHF, il manque ?",r6(Math.ceil(p)-p),M(C(r6(Math.ceil(p)-p)))+" CHF."),G("Puis de "+M(Math.ceil(p))+" à "+M(billet)+" CHF ?",billet-Math.ceil(p),M(billet-Math.ceil(p))+" CHF."),G("Monnaie rendue ?",v,M(C(v))+" CHF.")],
traps:[TR(r6(v+1),"Vérifie : prix + monnaie doit faire "+billet+" CHF (attention à l'unité empruntée)."),TR(r6(billet-Math.floor(p)),"N'oublie pas les centimes.")]});},
],
2:[
()=>{const a=dec(5,40,1),b=dec(1,4.9,2),v=r6(a-b);if(v<=0)return null;
return Qv("Calcule : "+M(N(a)+" - "+N(b)),v,"On écrit "+M(N(a))+" avec deux décimales : "+M(a.toFixed(2).replace(".","{,}")+" - "+N(b)+" = "+N(v))+".",
{ctx:"calcul",guide:[G("Avec deux décimales, "+M(N(a))+" s'écrit "+M(N(a)+"0")+". En centièmes, "+M(N(a))+" = ? centièmes",Math.round(a*100),M(Math.round(a*100))+" centièmes."),G("Et "+M(N(b))+" = ? centièmes",Math.round(b*100),M(Math.round(b*100))+"."),G("Différence ?",v,M(Math.round(a*100)+" - "+Math.round(b*100)+" = "+Math.round(v*100))+" centièmes, soit "+M(N(v))+".")],
traps:[TR(r6(a-b/ 10),"Aligne les virgules : "+N(b)+" a deux décimales."),TR(r6(v+1),"Vérifie en additionnant : résultat + "+N(b)+" doit redonner "+N(a)+" (retenue).")]});},
()=>{const L=dec(3,12,1),c=dec(0.5,2.9,2),v=r6(L-c),ctx=pk([["On coupe "+M(N(c))+" m d'un ruban de "+M(N(L))+" m. Quelle longueur reste-t-il (en m) ?","ruban"],["Une bouteille contient "+M(N(L))+" L ; on en verse "+M(N(c))+" L. Combien reste-t-il (en L) ?","bouteille"],["Un colis pèse "+M(N(L))+" kg ; on en retire un objet de "+M(N(c))+" kg. Nouvelle masse (en kg) ?","colis"]]);
return Qv(ctx[0],v,M(N(L)+" - "+N(c)+" = "+N(v))+".",
{ctx:ctx[1],guide:[G("Opération : "+M(N(L)+" - "+N(c))+" (aligne les virgules). Résultat ?",v,M(N(v))+".")],traps:[TR(r6(L+c),"Il en reste moins : on soustrait."),TR(r6(L-c/ 10),"Aligne les virgules.")]});},
()=>{const c=pk([["course","court le 100 m en","s",11,17,2],["saut","saute en longueur","m",2.5,5.5,2],["lancer","lance le poids à","m",5,12,1]]),a=dec(c[3],c[4],c[5]),b=r6(a+dec(0.1,1.5,c[5])),w1=who();let w2;do w2=who();while(w2===w1);
return Qv(w1+" "+c[1]+" "+M(N(b))+" "+c[2]+" et "+w2+" "+M(N(a))+" "+c[2]+". Quel est l'écart (en "+c[2]+") ?",r6(b-a),M(N(b)+" - "+N(a)+" = "+N(r6(b-a)))+" "+c[2]+".",
{ctx:"ecart-"+c[0],guide:[G("On soustrait le plus petit du plus grand : "+M(N(b)+" - "+N(a))+" = ?",r6(b-a),M(N(r6(b-a)))+" "+c[2]+".")],traps:[TR(r6(a-b),"Un écart est positif : le plus grand moins le plus petit."),TR(r6(a+b),"L'écart est une différence.")]});},
],
3:[
()=>{const a=dec(20,60,1),b=dec(2,9,2),c=dec(1,9,1),paren=R.rand()<0.5,v=r6(a-b-c);
return Qv("Calcule : "+M(N(a)+(paren?" - ("+N(b)+" + "+N(c)+")":" - "+N(b)+" - "+N(c))),v,(paren?"On calcule la parenthèse : "+M(N(b)+" + "+N(c)+" = "+N(r6(b+c)))+", puis ":"Soustraire "+N(b)+" puis "+N(c)+", c'est soustraire leur somme "+M(N(r6(b+c)))+" : ")+M(N(a)+" - "+N(r6(b+c))+" = "+N(v))+".",
{ctx:paren?"parenthese":"enchainement",guide:[G(paren?"La parenthèse "+M(N(b)+" + "+N(c))+" = ?":"Ce qu'on enlève en tout : "+M(N(b)+" + "+N(c))+" = ?",r6(b+c),M(N(r6(b+c)))+"."),G("Résultat ?",v,M(N(a)+" - "+N(r6(b+c))+" = "+N(v))+".")],
traps:[TR(r6(a-b+c),paren?"Le signe − devant la parenthèse s'applique aux deux nombres.":"Tu as ajouté "+N(c).replace("{,}",",")+" : on l'enlève aussi."),TR(r6(a-b-c/ 10),"Aligne les virgules.")]});},
()=>{const t0=dec(-4,6,1),u=dec(2,9,1),d=dec(3,12,1),v=r6(t0+u-d);
return Qv("Le matin, il fait "+M(N(t0)+"\\,°\\text{C}")+". La température monte de "+M(N(u))+" °C, puis baisse de "+M(N(d))+" °C. Quelle température fait-il (en °C) ?",v,M(par(t0)+" + "+N(u)+" - "+N(d)+" = "+N(v))+" °C.",
{ctx:"temperature",guide:[G("Après la hausse ?",r6(t0+u),M(N(r6(t0+u)))+" °C."),G("Après la baisse ?",v,M(N(v))+" °C.")],traps:[TR(r6(t0+u+d),"La température baisse ensuite : on soustrait "+N(d)+"."),TR(r6(t0-u+d),"Elle monte d'abord, puis baisse.")]});},
()=>{const B=pk([20,30,50]),xs=[dec(2,9,2),dec(2,9,2),dec(1,6,2)].map((x)=>r6(Math.round(x*20)/ 20)),s=r6(xs.reduce((a,b)=>a+b,0)),v=r6(B-s);if(v<=0)return null;
return Qv("Avec "+M(B)+" CHF, "+who()+" achète un cahier à "+M(C(xs[0]))+" CHF, un classeur à "+M(C(xs[1]))+" CHF et un stylo à "+M(C(xs[2]))+" CHF. Combien lui reste-t-il (en CHF) ?",v,"Dépense : "+M(C(xs[0])+" + "+C(xs[1])+" + "+C(xs[2])+" = "+C(s))+" CHF ; reste "+M(B+" - "+C(s)+" = "+C(v))+" CHF.",
{ctx:"budget",guide:[G("Dépense totale (CHF) ?",s,M(C(s))+" CHF."),G("Reste (CHF) ?",v,M(B+" - "+C(s)+" = "+C(v))+" CHF.")],traps:[TR(s,"C'est la dépense ; on demande ce qui reste."),TR(r6(B-xs[0]-xs[1]+xs[2]),"On soustrait les trois prix.")]});},
],
};


const DM={
1:[
()=>{const a=dec(1,9,1),k=R.int(3,9),v=r6(a*k),n=Math.round(a*10**nd(a));
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\cdot "+k),v,"Sans la virgule : "+M(n+" \\cdot "+k+" = "+n*k)+" ; "+M(N(a))+" a "+nd(a)+" décimale"+(nd(a)>1?"s":"")+", donc "+M(N(v))+".",
{ctx:"calcul",guide:[G("Sans la virgule : "+M(n+" \\cdot "+k)+" = ?",n*k,M(n*k)+"."),G("On remet "+nd(a)+" décimale"+(nd(a)>1?"s":"")+" : résultat ?",v,M(N(v))+".")],
traps:[TR(n*k,"Il faut replacer la virgule : "+N(a)+" a "+nd(a)+" décimale(s)."),TR(r6(v/ 10),"Le résultat a autant de décimales que "+N(a)+" (pas plus).")]});},
()=>{const p=r6(R.int(1,3)+0.5),n=R.int(3,9),c=pk([["Un stylo coûte","stylos"],["Un ticket de bus coûte","tickets"],["Un croissant coûte","croissants"]]),v=r6(p*n);
return Qv(c[0]+" "+M(C(p))+" CHF. Combien coûtent "+M(n)+" "+c[1]+" (en CHF) ?",v,M(n+" \\cdot "+C(p)+" = "+C(v))+" CHF.",
{ctx:"achat",guide:[G("En centimes : "+M(C(p))+" CHF = "+M(Math.round(p*100))+" ct. "+M(n+" \\cdot "+Math.round(p*100))+" = ?",Math.round(p*100)*n,M(Math.round(p*100)*n)+" ct."),G("Et en CHF (100 ct = 1 CHF) ?",v,M(C(v))+" CHF.")],traps:[TR(r6(p+n),"On multiplie le prix par le nombre d'objets."),TR(r6(Math.round(p*100)*n),"Replace la virgule (les centimes).")]});},
()=>{const a=dec(0.5,99,pk([1,2])),f=pk([10,100,1000,0.1,0.01]),v=r6(a*f);
return Qv("Calcule : "+M(N(a)+" \\cdot "+N(f)),v,f>=1?"Multiplier par "+N(f)+" : la virgule se déplace de "+Math.log10(f)+" rang"+(f>10?"s":"")+" vers la droite, "+M(N(v))+".":"Multiplier par "+N(f)+", c'est diviser par "+N(1/ f)+" : la virgule se déplace vers la gauche, "+M(N(v))+".",
{ctx:"puissance10",guide:[G("La virgule se déplace de combien de rangs ?",Math.abs(Math.round(Math.log10(f))),Math.abs(Math.round(Math.log10(f)))+" rang(s), vers la "+(f>=1?"droite (le nombre grandit).":"gauche (le nombre devient plus petit).")),G("Résultat ?",v,M(N(v))+".")],
traps:[TR(r6(a/ f),f>=1?"Multiplier par "+N(f)+" agrandit le nombre.":"Multiplier par "+N(f)+" rend le nombre plus petit."),TR(r6(a*f*10),"Compte les rangs : autant que de zéros dans "+N(f)+".")]});},
],
2:[
()=>{const a=dec(0.2,9.9,1),b=dec(0.2,9.9,1),v=r6(a*b),na=Math.round(a*10),nb=Math.round(b*10);if(na%10===0||nb%10===0)return null;
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\cdot "+N(b)),v,M(na+" \\cdot "+nb+" = "+na*nb)+" ; 1 + 1 = 2 décimales : "+M(N(v))+".",
{ctx:"calcul",guide:[G("Sans les virgules : "+M(na+" \\cdot "+nb)+" = ?",na*nb,M(na*nb)+"."),G("Nombre total de décimales des deux facteurs ?",2,"1 + 1 = 2."),G("Résultat ?",v,M(N(v))+".")],
traps:[TR(r6(na*nb/ 10),"Une décimale par facteur : il en faut 2 au résultat."),TR(r6(Math.floor(a)*Math.floor(b)+(a%1)*(b%1)),"On ne multiplie pas séparément les parties entières et décimales.")]});},
()=>{const l=dec(1.5,9.5,1),L=dec(2,14,1),v=r6(l*L),c=pk([["Calcule l'aire d'un rectangle de "+M(N(L))+" m sur "+M(N(l))+" m (en m²).","aire","m²"],["Le sol d'une salle rectangulaire mesure "+M(N(L))+" m sur "+M(N(l))+" m. Quelle est son aire (en m²) ?","tapis","m²"]]);
return Qv(c[0],v,M(N(L)+" \\cdot "+N(l)+" = "+N(v))+" "+c[2]+".",
{ctx:c[1],guide:[G("Aire = longueur · largeur. Sans les virgules : "+M(Math.round(L*10)+" \\cdot "+Math.round(l*10))+" = ?",Math.round(L*10)*Math.round(l*10),M(Math.round(L*10)*Math.round(l*10))+"."),G("Avec 2 décimales : aire ?",v,M(N(v))+" "+c[2]+".")],
traps:[TR(r6(2*(l+L)),"Ça, c'est le périmètre."),TR(r6(v*10),"Deux décimales au total.")]});},
()=>{const p=r6(R.int(25,199)/ 10),m=dec(0.5,4.5,1),v=r6(p*m),c=pk([["Un tissu coûte "+M(C(p))+" CHF le mètre. Combien coûtent "+M(N(m))+" m de ce tissu (en CHF) ?","tissu"],["Le fromage coûte "+M(C(p))+" CHF le kilo. Combien coûtent "+M(N(m))+" kg (en CHF) ?","fromage"]]);
return Qv(c[0],v,M(N(m)+" \\cdot "+C(p)+" = "+C(v))+" CHF.",
{ctx:c[1],guide:[G(M(N(m)+" \\cdot "+N(p))+" = ? (place bien la virgule)",v,M(N(v))+" CHF.")],traps:[TR(r6(p/ m),"On multiplie le prix unitaire par la quantité."),TR(r6(v*10),"Compte les décimales des deux facteurs.")]});},
],
3:[
()=>{const c=dec(0.2,3.5,1),v=r6(c*c),n=Math.round(c*10);
return Qv("Calcule l'aire d'un carré de côté "+M(N(c))+" m (en m²).",v,M(N(c)+"^2 = "+N(c)+" \\cdot "+N(c)+" = "+N(v))+" m².",
{ctx:"carre",guide:[G(M(n+" \\cdot "+n)+" = ?",n*n,M(n*n)+"."),G("Avec 2 décimales : aire ?",v,M(N(v))+" m².")],traps:[TR(r6(2*c),"Le carré, c'est "+N(c)+" · "+N(c)+", pas 2 · "+N(c)+"."),TR(r6(4*c),"Ça, c'est le périmètre.")]});},
()=>{const pk2=r6(R.int(80,380)/ 10),g=R.int(1,9)*100,v=r6(pk2*g/ 1000),c=pk(["Le jambon","Le fromage d'alpage","Le chocolat en vrac"]);
return Qv(c+" coûte "+M(C(pk2))+" CHF le kilo. Combien paie-t-on pour "+M(g)+" g (en CHF) ?",v,M(g+"\\text{ g} = "+N(g/ 1000)+"\\text{ kg}")+" ; "+M(N(g/ 1000)+" \\cdot "+C(pk2)+" = "+C(v))+" CHF.",
{ctx:"grammes",guide:[G(M(g)+" g en kg ?",g/ 1000,M(N(g/ 1000))+" kg."),G("Prix ?",v,M(N(g/ 1000)+" \\cdot "+C(pk2)+" = "+C(v))+" CHF.")],
traps:[TR(r6(pk2*g),"Convertis d'abord les grammes en kilos."),TR(r6(pk2*g/ 100),"1 kg = 1000 g.")]});},
()=>{const a=dec(0.11,0.99,2),b=dec(0.2,0.9,1),v=r6(a*b),na=Math.round(a*100),nb=Math.round(b*10);if(na%10===0)return null;
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\cdot "+N(b)),v,M(na+" \\cdot "+nb+" = "+na*nb)+" ; 2 + 1 = 3 décimales : "+M(N(v))+". (Multiplier par un nombre plus petit que 1 donne un résultat plus petit.)",
{ctx:"petit",guide:[G("Sans les virgules : "+M(na+" \\cdot "+nb)+" = ?",na*nb,M(na*nb)+"."),G("Nombre de décimales au résultat ?",3,"2 + 1 = 3."),G("Résultat ?",v,M(N(v))+".")],
traps:[TR(r6(na*nb/ 100),"Il faut 3 décimales : 2 + 1."),TR(r6(a+b),"On multiplie.")]});},
],
};


const DD={
1:[
()=>{const k=R.int(2,5),q=dec(0.3,9.9,1),a=r6(q*k),n=Math.round(a*10);
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\div "+k),q,M(n+" \\div "+k+" = "+n/ k)+" dixièmes, soit "+M(N(q))+".",
{ctx:"calcul",guide:[G("En dixièmes, "+M(N(a))+" = "+M(n)+" dixièmes. "+M(n+" \\div "+k)+" = ?",n/ k,M(n/ k)+" dixièmes."),G("Résultat ?",q,M(N(q))+".")],
traps:[TR(n/ k,"Ce sont des dixièmes : replace la virgule."),TR(r6(a*k),"On divise.")]});},
()=>{const n=R.int(3,8),each=r6(R.int(5,29)/ 2),tot=r6(each*n);if(Number.isInteger(each))return null;const c=pk([["amis partagent équitablement une dépense de","dépense"],["élèves se partagent le prix d'un cadeau de","cadeau"],["colocataires partagent une facture de","facture"]]);
return Qv(M(n)+" "+c[0]+" "+M(C(tot))+" CHF. Combien chacun paie-t-il (en CHF) ?",each,M(C(tot)+" \\div "+n+" = "+C(each))+" CHF.",
{ctx:c[1],guide:[G("Opération : "+M(C(tot)+" \\div "+n)+". Résultat ?",each,M(C(each))+" CHF (vérifie : "+n+" · "+C(each).replace("{,}",",")+" = "+C(tot).replace("{,}",",")+").")],traps:[TR(r6(tot*n),"On partage : on divise."),TR(r6(tot-n),"On divise par le nombre de personnes.")]});},
()=>{const a=dec(0.5,99,pk([1,2])),f=pk([10,100,1000]),v=r6(a/ f);
return Qv("Calcule : "+M(N(a)+" \\div "+N(f)),v,"Diviser par "+N(f)+" : la virgule se déplace de "+Math.log10(f)+" rang(s) vers la gauche, "+M(N(v))+".",
{ctx:"puissance10",guide:[G("De combien de rangs la virgule se déplace-t-elle vers la gauche ?",Math.log10(f),Math.log10(f)+" rang(s), autant que de zéros dans "+N(f)+"."),G("Résultat ?",v,M(N(v))+".")],traps:[TR(r6(a*f),"Diviser rend le nombre plus petit."),TR(r6(v/ 10),"Compte les zéros de "+N(f)+".")]});},
],
2:[
()=>{const b=pk([0.2,0.3,0.4,0.5,0.6,0.8,0.7]),q=R.int(3,19),a=r6(b*q);
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\div "+N(b)),q,"On multiplie les deux nombres par 10 (le quotient ne change pas) : "+M(N(r6(a*10))+" \\div "+Math.round(b*10)+" = "+q)+".",
{ctx:"calcul",guide:[G("On multiplie les deux nombres par 10. "+M(N(a))+" devient ?",r6(a*10),M(N(r6(a*10)))+"."),G(M(N(r6(a*10))+" \\div "+Math.round(b*10))+" = ?",q,M(q)+".")],traps:[TR(r6(q/ 10),"Diviser par "+N(b)+" (plus petit que 1) donne un résultat PLUS GRAND que "+N(a)+"."),TR(r6(a*b),"On divise.")]});},
()=>{const m=pk([0.25,0.4,0.5,0.75,0.2]),n=R.int(4,16),L=r6(m*n),c=pk([["Une barre de "+M(N(L))+" m est coupée en morceaux de "+M(N(m))+" m. Combien de morceaux obtient-on ?","barre"],["Combien de verres de "+M(N(m))+" L peut-on remplir avec "+M(N(L))+" L de jus ?","verres"],["Combien de sachets de "+M(N(m))+" kg peut-on remplir avec "+M(N(L))+" kg de riz ?","sachets"]]);
return Qv(c[0],n,M(N(L)+" \\div "+N(m)+" = "+n)+".",
{ctx:c[1],guide:[G("On cherche combien de fois "+M(N(m))+" entre dans "+M(N(L))+". Multiplie les deux par 100 : "+M(Math.round(L*100)+" \\div "+Math.round(m*100))+" = ?",n,M(n)+".")],traps:[TR(r6(L*m),"On divise la quantité totale par la taille d'une portion."),TR(r6(n/ 10),"Le résultat est plus grand que "+N(L)+" quand on divise par un nombre plus petit que 1.")]});},
()=>{const a=dec(1,9,1),q=R.int(3,9),b=r6(a*q);if((String(a)+"."+String(b)).split(".").includes(String(q)))return null;
return Qv("Complète : "+M(N(a)+" \\cdot \\,?\\, = "+N(b)),q,"Le nombre manquant est "+M(N(b)+" \\div "+N(a)+" = "+q)+".",
{ctx:"complete",guide:[G("Le nombre manquant est "+M(N(b)+" \\div "+N(a))+". Multiplie les deux par 10 : "+M(Math.round(b*10)+" \\div "+Math.round(a*10))+" = ?",q,M(q)+".")],traps:[TR(r6(b-a),"Ici c'est une multiplication : on divise pour trouver le facteur."),TR(r6(b*a),"On divise.")]});},
],
3:[
()=>{const b=pk([0.04,0.05,0.03,0.06,0.08,0.02]),q=R.int(3,19),a=r6(b*q);
return Qv("Calcule sans calculatrice : "+M(N(a)+" \\div "+N(b)),q,"On multiplie les deux par 100 : "+M(Math.round(a*100)+" \\div "+Math.round(b*100)+" = "+q)+".",
{ctx:"calcul",guide:[G("Par combien faut-il multiplier "+M(N(b))+" pour obtenir un entier ?",100,"Par 100 (deux décimales)."),G(M(Math.round(a*100)+" \\div "+Math.round(b*100))+" = ?",q,M(q)+".")],traps:[TR(r6(q/ 100),"Diviser par un petit nombre donne un grand résultat."),TR(r6(q/ 10),"Multiplie les deux nombres par 100, pas par 10.")]});},
()=>{const m=pk([1.5,2.5,0.5,1.2,0.8]),pk2=r6(R.int(40,240)/ 10),tot=r6(m*pk2);if(Math.round(tot*100)%5!==0)return null;const c=pk(["kg de fromage","kg de cerises","kg de viande hachée"]);
return Qv(M(N(m))+" "+c+" coûtent "+M(C(tot))+" CHF. Quel est le prix d'un kilo (en CHF) ?",pk2,M(C(tot)+" \\div "+N(m)+" = "+C(pk2))+" CHF.",
{ctx:"prixkilo",guide:[G("Prix d'un kilo = "+M(C(tot)+" \\div "+N(m))+". Multiplie les deux par 10 : "+M(N(r6(tot*10))+" \\div "+N(m*10))+" = ?",pk2,M(C(pk2))+" CHF.")],traps:[TR(r6(tot*m),"On divise le prix par la masse."),TR(r6(m/ tot),"Prix ÷ masse, pas masse ÷ prix.")]});},
()=>{const a=dec(1,50,pk([1,2])),d=pk([0.1,0.01,0.5,0.25]),v=r6(a/ d);
return Qv("Calcule : "+M(N(a)+" \\div "+N(d)),v,"Diviser par "+N(d)+", c'est multiplier par "+N(1/ d)+" : "+M(N(a)+" \\cdot "+N(1/ d)+" = "+N(v))+".",
{ctx:"inverse",guide:[G("Diviser par "+M(N(d))+" revient à multiplier par quel nombre ?",1/ d,M(N(1/ d))+" (car "+N(d)+" · "+N(1/ d)+" = 1)."),G("Résultat ?",v,M(N(v))+".")],traps:[TR(r6(a*d),"Diviser par un nombre plus petit que 1 agrandit le nombre."),TR(r6(a/ d/ 10),(r6(a/ d/ 10)===r6(a)?"Tu as gardé le nombre de départ":"Ce n'est pas le bon facteur")+" : combien de fois "+N(d)+" tient-il dans 1 ?")]});},
],
};


const RA={
1:[
()=>{const a=nz(-15,15),b=nz(-15,15);if(a>0&&b>0)return null;const v=a+b,A=Math.abs(a),B=Math.abs(b),same=a*b>0,fmt=pk([0,1,2]),sa=fmt===1?par(a):String(a),sb=fmt?par(b):par(b);
return Qv("Calcule : "+M(sa+" + "+sb),v,M(sa+" + "+sb+" = "+v)+(same?" : même signe, on additionne les distances à zéro.":" : signes contraires, on soustrait les distances et on garde le signe du plus éloigné de zéro."),
{ctx:same?"meme-signe":"signes-contraires",guide:same?[G("Même signe : "+M(A+" + "+B)+" = ?",A+B,M(A+B)+"."),G("Avec le signe commun ?",v,M(v)+".")]:[G("Signes contraires : "+M(Math.max(A,B)+" - "+Math.min(A,B))+" = ?",Math.abs(A-B),M(Math.abs(A-B))+"."),G("Signe du plus éloigné de zéro ("+M(A>B?a:b)+") : résultat ?",v,M(v)+".")],
traps:[TR(-v,"Signe : celui du nombre le plus éloigné de zéro."),TR(same?(a>0?1:-1)*Math.abs(A-B):(Math.abs(a)>Math.abs(b)?Math.sign(a):Math.sign(b))*(A+B),same?"Même signe : on additionne les distances.":"Signes contraires : on soustrait les distances.")]});},
()=>{const s=nz(-8,8),m=nz(-12,12),v=s+m;
return Qv("Sur une droite graduée, on part de "+M(s)+" et on se déplace de "+M(Math.abs(m))+(Math.abs(m)>1?" unités":" unité")+" vers la "+(m>0?"droite":"gauche")+". Où arrive-t-on ?",v,M(par(s)+(m>0?" + ":" - ")+Math.abs(m)+" = "+v)+".",
{ctx:"droite",fig:FIG.numberLine(s,[],{span:[v]}),guide:[G("Aller vers la "+(m>0?"droite, c'est ajouter":"gauche, c'est soustraire")+" : "+M(par(s)+(m>0?" + ":" - ")+Math.abs(m))+" = ?",v,M(v)+".")],traps:[TR(s-m,m>0?"Vers la droite, on monte : on ajoute.":"Vers la gauche, on descend : on soustrait."),TR(-v,"Vérifie le signe sur la droite graduée.")]});},
()=>{const a=-R.int(2,15),b=R.int(2,15),c=pk([["Un compte affiche un solde de "+M(a*10)+" CHF. On dépose "+M(b*10)+" CHF. Nouveau solde (en CHF) ?","compte",10],["Un ascenseur part du niveau "+M(a)+" et monte de "+M(b)+" étages. À quel niveau arrive-t-il ?","ascenseur",1]]),k=c[2],v=(a+b)*k;
return Qv(c[0],v,M(par(a*k)+" + "+b*k+" = "+v)+".",
{ctx:c[1],guide:[G("Calcul "+M(par(a*k)+" + "+b*k)+" = ?",v,M(v)+".")],traps:[TR((Math.abs(a)+b)*k,"On part d'un nombre négatif : "+par(a*k)+" + "+b*k+"."),TR(-v,"Vérifie le signe.")]});},
],
2:[
()=>{const a=nz(-15,15),b=nz(-15,15),v=a-b;
return Qv("Calcule : "+M(par(a)+" - "+par(b)),v,"Soustraire, c'est ajouter l'opposé : "+M(par(a)+" + "+par(-b)+" = "+v)+".",
{ctx:b<0?"moins-negatif":"moins-positif",guide:[G("On ajoute l'opposé de "+M(b)+" : quel nombre ajoute-t-on ?",-b,M(-b)+"."),G(M(par(a)+" + "+par(-b))+" = ?",v,M(v)+".")],traps:[TR(a+b,"Soustraire "+par(b)+", c'est ajouter "+par(-b)+"."),TR(-v,"Vérifie le signe.")]});},
()=>{const a=R.int(-12,8),b=R.int(2,15),c=pk([["Il fait "+M(a)+" °C. La température baisse encore de "+M(b)+" °C. Quelle température fait-il ?","temperature"],["Un plongeur est à "+M(-Math.abs(a)-2)+" m (sous la surface). Il descend encore de "+M(b)+" m. À quelle altitude est-il (en m) ?","plongeur"]]),s=c[1]==="plongeur"?-Math.abs(a)-2:a,v=s-b;
return Qv(c[0],v,M(par(s)+" - "+b+" = "+v)+".",{ctx:c[1],guide:[G("Baisser, c'est soustraire : "+M(par(s)+" - "+b)+" = ?",v,M(v)+".")],traps:[TR(s+b,"La valeur baisse : on soustrait."),TR(-(Math.abs(s)-b),"Partant d'un négatif, on s'éloigne encore de zéro.")]});},
()=>{const a=-R.int(3,20),b=R.int(2,18),v=b-a,c=pk([["Quel est l'écart de température entre "+M(a)+" °C la nuit et "+M(b)+" °C le jour ?","ecart-temperature"],["La ville A est à "+M(a)+" m (sous le niveau de la mer), la ville B à "+M(b*10)+" m. Quel est l'écart d'altitude (en m) ?","ecart-altitude"]]),k=c[1]==="ecart-altitude"?10:1,bb=b*k,vv=bb-a;
return Qv(c[0],vv,M(bb+" - "+par(a)+" = "+bb+" + "+-a+" = "+vv)+".",
{ctx:c[1],guide:[G("Écart = plus grand − plus petit : "+M(bb+" - "+par(a))+" = ?",vv,M(bb+" + "+-a+" = "+vv)+".")],traps:[TR(bb+a,"Soustraire un négatif, c'est ajouter : "+bb+" − ("+a+") = "+bb+" + "+-a+"."),TR(-vv,"Un écart est positif.")]});},
],
3:[
()=>{let xs;do xs=Array.from({length:5},()=>nz(-12,12));while(xs.filter((x)=>x<0).length<2||xs.filter((x)=>x>0).length<2);
const v=xs.reduce((s,x)=>s+x,0),pos=xs.filter((x)=>x>0).reduce((s,x)=>s+x,0),neg=xs.filter((x)=>x<0).reduce((s,x)=>s+x,0);
const e=xs.map((x,i)=>(i===0?String(x):x<0?" - "+-x:" + "+x)).join("");
return Qv("Calcule : "+M(e),v,"On regroupe les positifs ("+M(pos)+") et les négatifs ("+M(neg)+") : "+M(pos+" + "+par(neg)+" = "+v)+".",
{ctx:"regrouper",guide:[G("Somme des termes positifs ?",pos,M(pos)+"."),G("Somme des termes négatifs ?",neg,M(neg)+"."),G("Total ?",v,M(v)+".")],traps:[TR(pos-neg,"Tu as ajouté les termes négatifs comme s'ils étaient positifs : ils se soustraient."),TR(-v,"Vérifie le signe.")]});},
()=>{const a=R.int(5,15),b=R.int(3,12),c=R.int(2,9),d=R.int(2,15),v=d-c;if(v===0||[a,b,c,d].includes(Math.abs(v))||new Set([a,b,c,d]).size<4)return null;
const e="-"+a+" + "+b+" - "+c+" + "+a+" - "+b+" + "+d;
return Qv("Calcule astucieusement : "+M(e),v,"Les opposés s'annulent : "+M("-"+a+" + "+a+" = 0")+" et "+M(b+" - "+b+" = 0")+". Il reste "+M("-"+c+" + "+d+" = "+v)+".",
{ctx:"opposes",guide:[G(M("-"+a+" + "+a)+" = ?",0,"0 : ce sont des opposés."),G(M(b+" - "+b)+" = ?",0,"0."),G("Il reste "+M("-"+c+" + "+d)+" = ?",v,M(v)+".")],traps:[TR(c+d,"−"+c+" + "+d+" : on soustrait "+c+"."),TR(-2*a+2*b+v,"−"+a+" et +"+a+" s'annulent.")]});},
()=>{const s0=R.int(-300,200),mv=[R.int(50,250),-R.int(60,300),R.int(20,150),-R.int(10,120)],v=s0+mv.reduce((s,x)=>s+x,0);
return Qv("Un compte a un solde de "+M(s0)+" CHF. On dépose "+M(mv[0])+" CHF, on retire "+M(-mv[1])+" CHF, on dépose "+M(mv[2])+" CHF, puis on retire "+M(-mv[3])+" CHF. Nouveau solde (en CHF) ?",v,M(par(s0)+" + "+mv[0]+" - "+-mv[1]+" + "+mv[2]+" - "+-mv[3]+" = "+v)+" CHF.",
{ctx:"solde",guide:[G("Total des dépôts ?",mv[0]+mv[2],M(mv[0]+mv[2])+" CHF."),G("Total des retraits ?",-(mv[1]+mv[3]),M(-(mv[1]+mv[3]))+" CHF."),G("Nouveau solde ?",v,M(par(s0)+" + "+(mv[0]+mv[2])+" - "+-(mv[1]+mv[3])+" = "+v)+" CHF.")],
traps:[TR(s0+mv[0]-mv[1]+mv[2]-mv[3],"Les retraits se soustraient, les dépôts s'ajoutent."),TR(-s0+mv.reduce((s,x)=>s+x,0),"On part du solde "+s0+" (avec son signe).")]});},
],
};

const PROBS={
ordgr:[()=>P("Une classe de 23 élèves part en course d'école. Le car coûte 1'180 CHF et l'entrée au musée 18 CHF par élève.",[["a) Estimation du prix des entrées (20 élèves à 20 CHF)",400],["b) Estimation du coût total (car arrondi à la centaine)",1600],["c) Coût exact (CHF)",1594]],["Arrondis 23 à 20 et 18 à 20.","1'180 ≈ 1'200."],"a) "+M("20 \\cdot 20 = 400")+" ; b) "+M("1\\text{'}200 + 400 = 1\\text{'}600")+" ; c) "+M("1\\text{'}180 + 23 \\cdot 18 = 1\\text{'}594")+" : l'estimation était bonne.")],
decadd:[()=>P("Mia a 50 CHF. Elle achète un livre à 18,90 CHF et un stylo à 4,35 CHF.",[["a) Dépense totale (CHF)",23.25],["b) Argent restant (CHF)",26.75],["c) Il lui manque combien pour un jeu à 32,50 CHF ?",5.75]],["18,90 + 4,35.","50 − 23,25."],"a) "+M("23{,}25")+" ; b) "+M("50 - 23{,}25 = 26{,}75")+" ; c) "+M("32{,}50 - 26{,}75 = 5{,}75")+" CHF.")],
decmul:[()=>P("On carrelle une pièce rectangulaire de 4,5 m sur 3,2 m. Le carrelage coûte 38,50 CHF le m².",[["a) Aire de la pièce (m²)",14.4],["b) Prix du carrelage (CHF)",554.4],["c) Prix avec 10 % de chutes (on achète 1,1 fois l'aire) (CHF)",609.84]],["4,5 · 3,2.","14,4 · 38,50."],"a) "+M("14{,}4")+" m² ; b) "+M("14{,}4 \\cdot 38{,}50 = 554{,}40")+" CHF ; c) "+M("554{,}40 \\cdot 1{,}1 = 609{,}84")+" CHF.")],
decdiv:[()=>P("Une famille de 4 personnes paie 67,60 CHF pour un repas. La boisson coûte 2,80 CHF par personne.",[["a) Part de chacun (CHF)",16.9],["b) Part de chacun sans les boissons (CHF)",14.1],["c) Combien de boissons à 2,80 CHF avec 14 CHF ?",5]],["67,60 ÷ 4.","14 ÷ 2,8 = 140 ÷ 28."],"a) "+M("16{,}90")+" ; b) "+M("16{,}90 - 2{,}80 = 14{,}10")+" ; c) "+M("14 \\div 2{,}8 = 5")+".")],
reladd:[()=>P("Un randonneur part d'un lac à l'altitude 372 m. Il monte de 1'140 m, redescend de 385 m, puis remonte de 210 m.",[["a) Altitude après la première montée (m)",1512],["b) Altitude finale (m)",1337],["c) Dénivelé total à la montée (m)",1350]],["372 + 1'140.","Montées : 1'140 + 210."],"a) "+M("1\\text{'}512")+" ; b) "+M("1\\text{'}512 - 385 + 210 = 1\\text{'}337")+" ; c) "+M("1\\text{'}140 + 210 = 1\\text{'}350")+" m.")],
};


const camarade=()=>pk(["Sam","Lina","Noé","Inès","Yanis","Léa"]);
DM[2].push(()=>{const u=R.int(0,3),a=R.int(1,9),b=R.int(2,9),x=r6(u+a/ 10),y=r6(b/ 10),n=(10*u+a)*b,v=r6(n/ 100),faux=r6(n/ 10),w=camarade();
if(n%10===0)return null;
return Qv(w+" écrit : « "+M(N(x)+" \\cdot "+N(y)+" = "+N(faux))+" ». Trouve l'erreur, puis donne le bon produit.",v,
"Erreur : "+w+" n'a gardé qu'une décimale, comme pour une addition. Pour un produit, on compte les décimales des <b>deux</b> facteurs : 1 + 1 = 2. "+M((10*u+a)+" \\cdot "+b+" = "+n)+", donc "+M(N(x)+" \\cdot "+N(y)+" = "+N(v))+". Contrôle : multiplier par "+M(N(y))+" (moins que 1) rend le nombre plus petit.",
{ctx:"erreur",guide:[G("Sans les virgules : "+M((10*u+a)+" \\cdot "+b)+" = ?",n,M(n)+"."),G("Nombre total de décimales des deux facteurs ?",2,"1 + 1 = 2."),G("Le bon produit ?",v,M(N(v))+".")],
traps:[TR(faux,"C'est le résultat de "+w+" : "+M(N(x)+" \\cdot "+N(y))+" a deux décimales, une par facteur.")]});});
RA[2].push(()=>{const a=nz(-12,12),b=R.int(2,12),c=R.int(2,12),v=a+b-c,faux=a-b-c,w=camarade();
if(Math.abs(v)<2||[a,b,c,faux,a-b,a+b].some((t)=>Math.abs(t)===Math.abs(v)))return null;
return Qv(w+" écrit : « "+M(N(a)+" - (-"+b+") + (-"+c+") = "+N(a)+" - "+b+" - "+c+" = "+N(faux))+" ». Trouve l'erreur, puis calcule correctement.",v,
"Erreur : soustraire "+M("(-"+b+")")+", c'est ajouter son opposé "+M(b)+". "+M(N(a)+" - (-"+b+") + (-"+c+") = "+N(a)+" + "+b+" - "+c+" = "+N(v))+".",
{ctx:"erreur",guide:[G("Soustraire "+M("(-"+b+")")+", c'est ajouter "+M(b)+" : "+M(N(a)+" + "+b)+" = ?",a+b,M(N(a+b))+"."),G("Puis ajouter "+M("(-"+c+")")+" : "+M(par(a+b)+" - "+c)+" = ?",v,M(N(v))+".")],
traps:[TR(faux,"C'est le résultat de "+w+" : soustraire "+M("(-"+b+")")+", c'est ajouter son opposé "+M(b)+".")]});});

const ALL={ordgr:OG,decadd:DA,decmul:DM,decdiv:DD,reladd:RA};
for(const[id,lv]of Object.entries(ALL)){
GEN[id]=(d)=>pickForm(lv[Math.min(Math.max(d,1),3)]);
if(typeof VAR!=="undefined")VAR[id]={};
if(typeof PROB!=="undefined")delete PROB[id];
PROB_EXTRA[id]=PROBS[id];
}
Object.assign(HINTS_EXTRA,{
ordgr:"Arrondis chaque nombre comme demandé (chiffre suivant ≥ 5 → vers le haut), puis calcule avec les nombres arrondis. Sert à vérifier un résultat.",
decadd:"Aligne les virgules (complète par des zéros), puis calcule comme avec des entiers. Vérifie une soustraction par une addition.",
decmul:"Multiplie sans les virgules, puis place autant de décimales que dans les deux facteurs réunis. × 10, 100… : la virgule va à droite.",

decdiv:"Divise comme avec des entiers ; la virgule du quotient se place dès que tu abaisses le chiffre des dixièmes. Si le diviseur est décimal, multiplie d'abord les deux nombres par 10, 100… pour qu'il devienne entier.",
reladd:"Même signe : on additionne les distances. Signes contraires : on soustrait, signe du plus éloigné de zéro. Soustraire, c'est ajouter l'opposé.",
});
if(typeof COMPS!=="undefined")Object.assign(COMPS,{
ordgr:["Arrondir, estimer une somme ou une différence","Estimer un produit, vérifier un résultat","Estimer un quotient, multiplier par un décimal"],
decadd:["Additionner, compléter, rendre la monnaie","Soustraire, longueurs, écarts","Enchaînements, températures, budget"],
decmul:["Décimal × entier, achats, × 10 ou × 0,1","Décimal × décimal, aires, prix au mètre","Carrés, prix au kilo en grammes, petits facteurs"],
decdiv:["Décimal ÷ entier, partage, ÷ 10","Diviser par un décimal, portions, compléter","Diviser par 0,04, prix au kilo, ÷ 0,1"],
reladd:["Additionner, droite graduée, solde","Soustraire, températures, écarts","Regrouper, opposés, relevé de compte"],
});
})();

