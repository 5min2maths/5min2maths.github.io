

V("pythrec",1,
()=>{const[a,b,c]=R.pick(TRIP);return QV("Un triangle a pour côtés "+b+" cm, "+c+" cm et "+a+" cm. Pour tester s'il est rectangle, calcule le carré de son plus long côté.",c*c,"Le plus long côté est "+c+" cm : "+M(c+"^2 = "+c*c)+" (à comparer avec "+M(a+"^2 + "+b+"^2 = "+(a*a+b*b))+").");},
()=>{const[a,b,c]=R.pick(TRIP);return QV("Les côtés de l'angle droit d'un triangle rectangle mesurent "+a+" cm et "+b+" cm. Que vaut le carré de l'hypoténuse (en cm²) ?",c*c,M(a+"^2 + "+b+"^2 = "+a*a+" + "+b*b+" = "+c*c)+".");},
);
V("pythrec",2,
()=>clean(()=>{const ok=R.pick(TRIP),bads=[[5,6,8],[7,9,12],[6,7,9],[10,11,15],[4,6,7],[8,9,12]].sort(()=>R.rand()-0.5).slice(0,2),k=R.int(0,2),L=bads.slice();L.splice(k,0,ok);
return QV("Un seul de ces triangles est rectangle. Donne la longueur de son hypoténuse (en cm). Côtés : "+L.map((t)=>"("+t.join(", ")+")").join("   "),ok[2],"Seul "+M(ok[0]+"^2 + "+ok[1]+"^2 = "+ok[2]+"^2")+" est vérifié : l'hypoténuse mesure "+ok[2]+" cm.");}),
()=>clean(()=>{const oks=TRIP.slice().sort(()=>R.rand()-0.5).slice(0,R.int(1,2)),bads=[[5,6,8],[7,9,12],[6,7,9],[10,11,15],[4,6,7],[8,9,12]].sort(()=>R.rand()-0.5).slice(0,4-oks.length),L=oks.concat(bads).sort(()=>R.rand()-0.5);
return QV("Combien de ces triangles ne sont PAS rectangles ? Côtés (en cm) : "+L.map((t)=>"("+t.join(", ")+")").join("   "),bads.length,"Rectangles : "+oks.map((t)=>"("+t.join(", ")+")").join(", ")+". Les "+bads.length+" autres ne vérifient pas "+M("a^2 + b^2 = c^2")+".");}),
);
V34("pythrec",
()=>{const[a,b,c]=R.pick([[6,7,8],[7,8,10],[5,7,8],[8,9,11],[9,10,12]]);return QV("Un triangle a pour côtés "+a+" cm, "+b+" cm et "+c+" cm. De combien "+M(a+"^2 + "+b+"^2")+" dépasse-t-il "+M(c+"^2")+" ? (S'il le dépasse, le triangle n'est pas rectangle.)",a*a+b*b-c*c,M(a*a+" + "+b*b+" = "+(a*a+b*b))+" et "+M(c+"^2 = "+c*c)+" : écart "+(a*a+b*b-c*c)+". Pas rectangle.");},
()=>{const[a,b,c]=R.pick(TRIP);return QV("Un triangle a deux côtés de "+a+" cm et "+b+" cm. Quelle doit être la longueur du troisième côté pour qu'il soit rectangle, ce côté étant l'hypoténuse (en cm) ?",c,M("\\sqrt{"+a+"^2 + "+b+"^2} = \\sqrt{"+c*c+"} = "+c)+" cm.");},
);
V("volcone",1,
()=>{let a,b;do{a=R.int(3,9);b=R.int(2,8);}while(a===b);const h=R.int(1,5)*3;return QV("Calcule le volume d'une pyramide à base rectangulaire de "+a+" cm sur "+b+" cm et de hauteur "+h+" cm (en cm³).",(a*b*h)/ 3,M("V = \\frac{1}{3} \\cdot "+a+" \\cdot "+b+" \\cdot "+h+" = "+(a*b*h)/ 3)+" cm³.");},
()=>{const r=R.int(2,6),h=R.int(1,4)*3;return QE("Calcule le volume d'un cône de rayon "+r+" cm et de hauteur "+h+" cm (valeur exacte avec π, ou au centième), en cm³.",(Math.PI*r*r*h)/ 3,M("V = \\frac{1}{3}\\pi \\cdot "+r+"^2 \\cdot "+h+" = "+(r*r*h)/ 3+"\\pi")+" cm³.");},
()=>{const a=R.int(3,9),h=R.int(1,4)*3;return QV("Une pyramide à base carrée de "+a+" cm de côté a un volume de "+(a*a*h)/ 3+" cm³. Quelle est sa hauteur (en cm) ?",h,M("\\frac{1}{3} \\cdot "+a*a+" \\cdot h = "+(a*a*h)/ 3)+", donc "+M("h = \\frac{3 \\cdot "+(a*a*h)/ 3+"}{"+a*a+"} = "+h)+" cm.");},
);
V("airepyr",1,
()=>{const a=R.int(4,12),p=R.int(5,15);if((3*a*p)%2)return VAR.airepyr[1][0]();return QV("Une pyramide régulière a pour base un triangle équilatéral de "+a+" cm de côté ; ses faces latérales ont un apothème de "+p+" cm. Quelle est son aire latérale (en cm²) ?",(3*a*p)/ 2,"Trois triangles : "+M("3 \\cdot \\frac{"+a+" \\cdot "+p+"}{2} = "+(3*a*p)/ 2)+" cm².");},
()=>{const a=R.int(2,6),p=R.int(4,12);return QV("Une tente a la forme d'une pyramide régulière à base hexagonale de "+a+" m de côté ; l'apothème de ses faces mesure "+p+" m. Quelle surface de toile faut-il pour les faces (sans le sol), en m² ?",3*a*p,"Six triangles : "+M("6 \\cdot \\frac{"+a+" \\cdot "+p+"}{2} = "+3*a*p)+" m².");},
);
V("airepyr",2,
()=>{const a=R.int(4,10),p=R.int(5,12);return QV("On peint toutes les faces (base comprise) d'une pyramide régulière à base carrée de "+a+" cm de côté et d'apothème "+p+" cm. Quelle surface peint-on (en cm²) ?",a*a+2*a*p,"Base "+a*a+" cm², faces "+M("4 \\cdot \\frac{"+a+" \\cdot "+p+"}{2} = "+2*a*p)+" cm² : "+(a*a+2*a*p)+" cm².");},
()=>{const a=R.int(4,10),p=R.int(5,12),A=a*a+2*a*p;return QV("Une pyramide régulière à base carrée de "+a+" cm de côté a une aire totale de "+A+" cm². Quel est l'apothème de ses faces (en cm) ?",p,"Faces : "+M(A+" - "+a*a+" = "+2*a*p)+" cm² = "+M("4 \\cdot \\frac{"+a+" \\cdot p}{2}")+", donc "+M("p = "+p)+" cm.");},
);
V34("airepyr",
()=>{const[h,m,p]=R.pick([[4,3,5],[12,5,13],[8,6,10],[15,8,17],[12,9,15]]);return QV("Une pyramide régulière à base carrée de "+2*m+" cm de côté a une hauteur de "+h+" cm. Combien mesure l'apothème de ses faces (en cm) ?",p,"Triangle rectangle hauteur / demi-côté / apothème : "+M("\\sqrt{"+h+"^2 + "+m+"^2} = "+p)+" cm.");},
()=>{const[h,m,p]=R.pick([[4,3,5],[12,5,13],[8,6,10],[15,8,17],[12,9,15]]);return QV("Une pyramide régulière à base carrée de "+2*m+" cm de côté a des faces d'apothème "+p+" cm. Quelle est sa hauteur (en cm) ?",h,M("\\sqrt{"+p+"^2 - "+m+"^2} = \\sqrt{"+h*h+"} = "+h)+" cm.");},
);
V("volcomp",1,
()=>{const r=R.int(2,6),h=R.int(1,4)*3;return QE("Dans un cylindre de rayon "+r+" cm et de hauteur "+h+" cm, on creuse un cône de même base et de même hauteur. Quel volume reste-t-il (exact avec π, ou au centième), en cm³ ?",(2/ 3)*Math.PI*r*r*h,M(r*r*h+"\\pi - \\frac{"+r*r*h+"\\pi}{3} = "+(2*r*r*h)/ 3+"\\pi")+" cm³.");},
()=>{const r=R.int(2,4),hc=R.int(5,12),hk=R.int(1,3)*3;return QE("Un crayon taillé est formé d'un cylindre de rayon "+r+" mm et de longueur "+hc+" cm, terminé par un cône de même rayon et de "+hk+" mm de haut. Quel est son volume, en mm³ (exact avec π, ou au centième) ?",Math.PI*r*r*hc*10+(Math.PI*r*r*hk)/ 3,hc+" cm = "+hc*10+" mm ; "+M(r*r*hc*10+"\\pi + "+(r*r*hk)/ 3+"\\pi = "+(r*r*hc*10+(r*r*hk)/ 3)+"\\pi")+" mm³.");},
);
V("volcomp",2,
()=>{const a=R.int(3,8),b=R.int(2,6),h1=R.int(2,6),h2=R.int(1,4)*3;return QV("Un solide est formé d'un pavé de "+a+" cm × "+b+" cm × "+h1+" cm, surmonté d'une pyramide de même base et de "+h2+" cm de hauteur. Quel est son volume (en cm³) ?",a*b*h1+(a*b*h2)/ 3,M(a*b*h1+" + \\frac{"+a*b+" \\cdot "+h2+"}{3} = "+a*b*h1+" + "+(a*b*h2)/ 3+" = "+(a*b*h1+(a*b*h2)/ 3))+" cm³.");},
()=>{const a=R.int(2,6)*3,h=R.int(2,8);return QV("Un octaèdre est formé de deux pyramides identiques à base carrée de "+a+" cm de côté, collées par leur base. Chacune a une hauteur de "+h+" cm. Quel est son volume (en cm³) ?",(2*a*a*h)/ 3,M("2 \\cdot \\frac{"+a*a+" \\cdot "+h+"}{3} = "+(2*a*a*h)/ 3)+" cm³.");},
);
V34("volcomp",
()=>{const r=R.pick([3,6,9]);return QE("Une boule de rayon "+r+" cm est enfermée dans un cylindre de même rayon et de hauteur "+2*r+" cm. Quel volume d'air reste-t-il (exact avec π, ou au centième), en cm³ ?",Math.PI*r*r*2*r-(4/ 3)*Math.PI*r**3,M(2*r**3+"\\pi - \\frac{4}{3}\\pi \\cdot "+r+"^3 = "+2*r**3+"\\pi - "+(4*r**3)/ 3+"\\pi = "+(2*r**3)/ 3+"\\pi")+" cm³.");},
()=>{const r=3,h=R.pick([9,12]);return QE("Un cornet de glace est un cône de rayon "+r+" cm et de hauteur "+h+" cm, surmonté d'une demi-boule de glace de même rayon. Quel est le volume total (exact avec π, ou au centième), en cm³ ?",(Math.PI*r*r*h)/ 3+(2/ 3)*Math.PI*r**3,M("\\frac{"+r*r*h+"\\pi}{3} + \\frac{2}{3}\\pi \\cdot "+r**3+" = "+(r*r*h)/ 3+"\\pi + "+(2*r**3)/ 3+"\\pi = "+((r*r*h)/ 3+(2*r**3)/ 3)+"\\pi")+" cm³.");},
);
V("volmanq",1,
()=>{const a=R.int(3,9),h=R.int(2,12);return QV("Un pavé droit à base carrée de "+a+" cm de côté a un volume de "+a*a*h+" cm³. Quelle est sa hauteur (en cm) ?",h,M(a*a*h+" : "+a*a+" = "+h)+" cm.");},
()=>{const a=R.int(4,12);return QV("Un cube a un volume de "+mille(a**3)+" cm³. Combien mesure son arête (en cm) ?",a,M(a+"^3 = "+a**3)+" : l'arête mesure "+a+" cm.");},
);
V("volmanq",2,
()=>{const r=R.int(2,7),h=R.int(2,10);return QV("Un cylindre de hauteur "+h+" cm a un volume de "+M(r*r*h+"\\pi")+" cm³. Quel est son rayon (en cm) ?",r,M("\\pi r^2 \\cdot "+h+" = "+r*r*h+"\\pi")+", donc "+M("r^2 = "+r*r)+" et "+M("r = "+r)+" cm.");},
()=>{const r=R.pick([4,5,10]),h=R.int(2,8)*2;return QV("Une boîte de conserve cylindrique de rayon "+r+" cm contient "+M(r*r*h+"\\pi")+" cm³. Quelle est sa hauteur (en cm) ?",h,M(r*r*h+"\\pi : ("+r+"^2\\pi) = "+h)+" cm.");},
);
V34("volmanq",
()=>{const a=R.int(2,6)*2,h=R.int(1,5)*3;return QV("Une pyramide à base carrée de hauteur "+h+" cm a un volume de "+(a*a*h)/ 3+" cm³. Combien mesure le côté de sa base (en cm) ?",a,M("\\frac{1}{3} c^2 \\cdot "+h+" = "+(a*a*h)/ 3)+", donc "+M("c^2 = "+a*a)+" et "+M("c = "+a)+" cm.");},
()=>{const r=R.int(2,6),h=R.int(1,5)*3;return QV("Un cône de rayon "+r+" cm a un volume de "+M((r*r*h)/ 3+"\\pi")+" cm³. Quelle est sa hauteur (en cm) ?",h,M("\\frac{1}{3}\\pi \\cdot "+r*r+" \\cdot h = "+(r*r*h)/ 3+"\\pi")+", donc "+M("h = "+h)+" cm.");},
);
V("ucomp",1,
()=>{const v=R.pick([72,90,108,36,18,126]);return QV("Un guépard court à "+v+" km/h. Quelle est sa vitesse en m/s ?",v/ 3.6,M(v+" : 3{,}6 = "+v/ 3.6)+" m/s.");},
()=>{const v=R.pick([36,48,60,72,90]);return QV("Convertis "+v+" km/h en mètres par minute.",(v*1000)/ 60,M(v+" \\text{ km/h} = \\frac{"+mille(v*1000)+" \\text{ m}}{60 \\text{ min}} = "+(v*1000)/ 60)+" m/min.");},
);
V("ucomp",2,
()=>{const v=R.pick([10,12,15,20,25,30]);return QV("Une sprinteuse court à "+v+" m/s. Quelle est sa vitesse en km/h ?",r6(v*3.6),M(v+" \\cdot 3{,}6 = "+dec(r6(v*3.6)))+" km/h.");},
()=>{const v=R.pick([300,600,900,1200,1500]);return QV("Convertis "+v+" mètres par minute en km/h.",(v*60)/ 1000,M(v+" \\cdot 60 = "+mille(v*60))+" m/h = "+(v*60)/ 1000+" km/h.");},
);
V34("gquot",
()=>{const d=R.pick([6,8,12,15]),t=R.int(3,12)*5;return QV("Un robinet remplit une cuve de "+d*t+" L en "+t+" minutes. Quel est son débit (en L/min) ?",d,M(d*t+" : "+t+" = "+d)+" L/min.");},
()=>{const d=R.pick([8,12,15,20]),h=R.int(1,2),m=R.pick([15,30,45]);return QV("Une pompe débite "+d+" L/min pendant "+h+" h "+m+" min. Combien de litres pompe-t-elle ?",d*(60*h+m),(60*h+m)+" min ; "+M(d+" \\cdot "+(60*h+m)+" = "+mille(d*(60*h+m)))+" L.");},
);
V("idrem",1,
()=>{const a=R.int(2,9);return Object.assign(QX("Développe : "+M("("+a+" + x)^2"),"("+a+"+x)^2",M(a*a+" + "+2*a+"x + x^2"),{form:"expanded"}),{canon:"x^2+"+2*a+"x+"+a*a});},
);
V34("idrem",
()=>{const a=R.int(2,9);return Object.assign(QX("Développe : "+M("(x - "+a+")^2"),"(x-"+a+")^2",M("x^2 - "+2*a+"x + "+a*a),{form:"expanded"}),{canon:"x^2-"+2*a+"x+"+a*a});},
()=>{const a=R.int(2,9),b=R.int(2,4);return Object.assign(QX("Développe : "+M("("+a+" - "+b+"x)^2"),"("+a+"-"+b+"x)^2",M(a*a+" - "+2*a*b+"x + "+b*b+"x^2"),{form:"expanded"}),{canon:b*b+"x^2-"+2*a*b+"x+"+a*a});},
);
V("eq2",2,
()=>{const k=R.int(2,5),a=R.int(2,7);return QSet("Résous : "+M(k+"x^2 = "+k*a+"x")+". Sépare les solutions par « ; ».",[0,a],M(k+"x(x - "+a+") = 0")+" : "+M("x = 0")+" ou "+M("x = "+a)+".");},
()=>{const a=R.int(2,9);return QSet("Résous : "+M("x^2 + "+a+"x = 0")+". Sépare les solutions par « ; ».",[0,-a],M("x(x + "+a+") = 0")+" : "+M("x = 0")+" ou "+M("x = -"+a)+".");},
);
V34("eq2",
()=>{const[p,q]=R.pick([[2,3],[1,3],[3,2],[4,3],[5,2],[1,2]]);return QSet("Résous : "+M(q*q+"x^2 = "+p*p)+". Sépare les solutions par « ; ».",[p/ q,-p/ q],M("x^2 = \\frac{"+p*p+"}{"+q*q+"}")+" : "+M("x = \\pm"+frac(p,q))+".");},
()=>{const a=R.int(1,5),b=R.int(2,6);if(b===a)return VAR.eq2[3][1]();return QSet("Résous : "+M("(x - "+a+")^2 = "+b*b)+". Sépare les solutions par « ; ».",[a-b,a+b],M("x - "+a+" = \\pm "+b)+" : "+M("x = "+(a-b))+" ou "+M("x = "+(a+b))+".");},
);
V("eq2fact",1,
()=>{const a=R.int(4,12);return QSet("Résous : "+M("x^2 - "+a*a+" = 0")+". Donne toutes les solutions, séparées par « ; ».",[-a,a],M("(x - "+a+")(x + "+a+") = 0")+" : "+M("x = \\pm "+a)+".");},
()=>{const k=R.int(2,5),a=R.int(2,8);return QSet("Résous : "+M(k+"x^2 = "+k*a*a)+". Donne toutes les solutions, séparées par « ; ».",[-a,a],M("x^2 = "+a*a)+" : "+M("x = \\pm "+a)+".");},
()=>{const a=R.int(3,9),c=R.int(2,20);return QSet("Résous : "+M("x^2 + "+c+" = "+(a*a+c))+". Donne toutes les solutions, séparées par « ; ».",[-a,a],M("x^2 = "+a*a)+" : "+M("x = \\pm "+a)+".");},
);
V("probeq2",1,
()=>{const n=R.int(5,14),c=R.int(2,20);return QV("Le carré d'un nombre positif, augmenté de "+c+", vaut "+(n*n+c)+". Quel est ce nombre ?",n,M("x^2 = "+(n*n+c)+" - "+c+" = "+n*n)+", donc "+M("x = "+n)+".");},
()=>{const n=R.int(3,8)*2;return QV("Le produit de deux nombres pairs positifs consécutifs vaut "+n*(n+2)+". Quel est le plus petit ?",n,M("n(n + 2) = "+n*(n+2))+" ; on essaie autour de "+M("\\sqrt{"+n*(n+2)+"}")+" : "+M(n+" \\cdot "+(n+2)+" = "+n*(n+2))+".");},
);
V("probeq2",2,
()=>{const c=R.int(3,9),k=R.int(2,5);return QV("Si on augmente de "+k+" cm le côté d'un carré, son aire devient "+(c+k)**2+" cm². Combien mesurait le côté au départ (en cm) ?",c,M("(c + "+k+")^2 = "+(c+k)**2)+", donc "+M("c + "+k+" = "+(c+k))+" et "+M("c = "+c)+" cm.");},
()=>{const[w,L]=R.pick([[5,8],[4,9],[3,10],[6,7],[4,11],[5,9]]);return QV("Un rectangle a un périmètre de "+2*(w+L)+" cm et une aire de "+w*L+" cm². Quelle est sa largeur (le plus petit côté), en cm ?",w,M("x("+(w+L)+" - x) = "+w*L)+" : "+M("x^2 - "+(w+L)+"x + "+w*L+" = (x - "+w+")(x - "+L+") = 0")+". Largeur "+w+" cm.");},
);
V34("probeq2",
()=>{const x=R.int(4,10);return QV("Un jardin carré est entouré d'une allée de 2 m de large. L'ensemble (jardin + allée) a une aire de "+(x+4)**2+" m². Quel est le côté du jardin (en m) ?",x,M("(x + 4)^2 = "+(x+4)**2)+", donc "+M("x + 4 = "+(x+4))+" et "+M("x = "+x)+" m.");},
()=>{const n=R.int(5,12);return QV("La somme des carrés de deux entiers positifs consécutifs vaut "+(n*n+(n+1)**2)+". Quel est le plus petit ?",n,M("n^2 + (n + 1)^2 = "+(n*n+(n+1)**2))+" ; "+M(n*n+" + "+(n+1)**2+" = "+(n*n+(n+1)**2))+" : "+n+".");},
);
V("angles",1,
()=>{const c=R.int(4,16)*10;return QV("Dans un cercle de centre O, l'angle au centre "+M("\\widehat{AOB}")+" mesure "+c+"°. Combien mesure l'angle "+M("\\widehat{OAB}")+" (en degrés) ?",(180-c)/ 2,"Le triangle AOB est isocèle en O (OA = OB, deux rayons) : "+M("\\frac{180° - "+c+"°}{2} = "+(180-c)/ 2+"°")+".");},
()=>{const x=R.int(20,70);return QV("Dans un cercle, l'angle inscrit "+M("\\widehat{ACB}")+" mesure "+x+"°. Combien mesure l'arc AB, c'est-à-dire l'angle au centre "+M("\\widehat{AOB}")+" (en degrés) ?",2*x,"Le double de l'angle inscrit : "+M(2*x+"°")+".");},
);
V("angles",2,
()=>{const x=R.int(15,60);return QV("Dans un cercle de centre O, l'angle inscrit "+M("\\widehat{ACB}")+" mesure "+x+"°. Combien mesure l'angle "+M("\\widehat{OAB}")+" (en degrés) ?",90-x,M("\\widehat{AOB} = "+2*x+"°")+" ; le triangle AOB est isocèle : "+M("\\frac{180° - "+2*x+"°}{2} = "+(90-x)+"°")+".");},
()=>{const c=R.int(5,16)*10;return QV("Un angle au centre mesure "+c+"°. Combien mesure un angle inscrit qui intercepte le même arc (en degrés) ?",c/ 2,M(c+"° : 2 = "+c/ 2+"°")+".");},
);
V34("angles",
()=>{const k=R.pick([2,4,5,8]),a=90/(k+1);return QV("[AB] est un diamètre d'un cercle et C un point du cercle. L'angle "+M("\\widehat{CBA}")+" "+(k===2?"est le double de":"mesure "+k+" fois")+" l'angle "+M("\\widehat{CAB}")+". Combien mesure "+M("\\widehat{CAB}")+" (en degrés) ?",a,"L'angle en C est droit : les deux autres font 90°, soit "+(k+1)+" parts : "+M("90° : "+(k+1)+" = "+a+"°")+".");},
()=>{const a=R.int(15,40);return QV("[AB] est un diamètre d'un cercle et C un point du cercle. L'angle "+M("\\widehat{CBA}")+" mesure "+a+"° de plus que "+M("\\widehat{CAB}")+". Combien mesure "+M("\\widehat{CAB}")+" (en degrés) ?",(90-a)/ 2,"Les deux angles font 90° : "+M("\\frac{90° - "+a+"°}{2} = "+dec((90-a)/ 2)+"°")+".");},
);
V("cercthales",1,
()=>{const k=R.pick([2,4,5]),a=90/(k+1);return QV("[AB] est un diamètre d'un cercle et C un point du cercle. "+M("\\widehat{ABC}")+" "+(k===2?"est le double de":"mesure "+k+" fois")+" "+M("\\widehat{BAC}")+". Combien mesure "+M("\\widehat{ABC}")+" (en degrés) ?",k*a,"Le triangle est rectangle en C : "+M("90° : "+(k+1)+" = "+a+"°")+", donc "+M("\\widehat{ABC} = "+k*a+"°")+".");},
()=>{const r=R.int(3,10);return QV("[AB] est un diamètre d'un cercle de rayon "+r+" cm, et C un point du cercle tel que AC = BC. Que vaut "+M("AC^2")+" (en cm²) ?",2*r*r,"Rectangle isocèle en C : "+M("2 \\cdot AC^2 = AB^2 = "+4*r*r)+", donc "+M("AC^2 = "+2*r*r)+".");},
);
V("cercthales",2,
()=>{const[r,t,d]=R.pick([[5,12,13],[3,4,5],[8,15,17],[6,8,10],[7,24,25]]);return QV("D'un point P, on trace une tangente à un cercle de centre O et de rayon "+r+" cm ; elle touche le cercle en T, et PT = "+t+" cm. Calcule PO (en cm).",d,"OT est perpendiculaire à PT : "+M("PO = \\sqrt{"+r+"^2 + "+t+"^2} = "+d)+" cm.");},
()=>{const[r,t,d]=R.pick([[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);return QV("Un point P est à "+d+" cm du centre O d'un cercle. La tangente issue de P touche le cercle en T, avec PT = "+t+" cm. Quel est le rayon du cercle (en cm) ?",r,M("OT = \\sqrt{"+d+"^2 - "+t+"^2} = "+r)+" cm.");},
);
V34("cercthales",
()=>{const[a,b,c]=R.pick([[6,8,10],[10,24,26],[12,16,20],[8,15,17],[16,30,34]]);return QV("Le triangle ABC est inscrit dans un cercle dont [AB] est un diamètre. On sait que AC = "+a+" cm et BC = "+b+" cm. Quel est le rayon du cercle (en cm) ?",c/ 2,"Rectangle en C : "+M("AB = \\sqrt{"+a+"^2 + "+b+"^2} = "+c)+" ; rayon "+dec(c/ 2)+" cm.");},
()=>{const[a,b,c]=R.pick([[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);return QV("[AB] est un diamètre d'un cercle de rayon "+dT(c/ 2)+" cm, et C un point du cercle tel que BC = "+b+" cm. Calcule AC (en cm).",a,"AB = "+c+" cm ; rectangle en C : "+M("AC = \\sqrt{"+c+"^2 - "+b+"^2} = "+a)+" cm.");},
);
V("thalesrec",1,
()=>{const k=R.pick([2,3,2.5,1.5]),ad=R.int(2,6)*2,ae=R.int(2,6)*2;if(ad===ae)return VAR.thalesrec[1][0]();return QV("Sur deux demi-droites d'origine A : AD = "+ad+", AB = "+dT(ad*k)+" et AC = "+dT(ae*k)+". Pour quelle longueur AE les droites (DE) et (BC) sont-elles parallèles ?",ae,"Il faut "+M("\\frac{AE}{AC} = \\frac{AD}{AB} = \\frac{1}{"+dec(k)+"}")+", donc "+M("AE = "+dec(ae*k)+" : "+dec(k)+" = "+ae)+".");},
()=>{const k=R.int(2,4),ad=R.int(2,7),ae=R.int(2,7);if(ad===ae)return VAR.thalesrec[1][1]();return QV("Sur deux demi-droites d'origine A : AE = "+ae+", AC = "+ae*k+" et AB = "+ad*k+". Pour quelle longueur AD les droites (DE) et (BC) sont-elles parallèles ?",ad,M("\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{1}{"+k+"}")+" : "+M("AD = "+ad*k+" : "+k+" = "+ad)+".");},
);
V("thalesrec",2,
()=>clean(()=>{const ad=R.int(2,6),db=ad*R.int(1,3),ae=R.int(2,6);if(ad===ae)return VAR.thalesrec[2][0]();const k=db/ ad;return QV("Dans un triangle ABC, D est sur [AB] et E sur [AC]. AD = "+ad+", DB = "+db+" et AE = "+ae+". Pour quelle longueur EC a-t-on (DE) ∥ (BC) ?",ae*k,"Il faut "+M("\\frac{AD}{DB} = \\frac{AE}{EC}")+" : "+M("EC = "+ae+" \\cdot \\frac{"+db+"}{"+ad+"} = "+ae*k)+".");}),
()=>{const[n,d]=R.pick([[2,5],[1,3],[3,4],[2,3]]),ab=d*R.int(2,5),ac=d*R.int(2,5);if(ab===ac)return VAR.thalesrec[2][1]();return QV("Dans un triangle ABC, D est sur [AB] et E sur [AC]. AB = "+ab+", AC = "+ac+" et AE = "+(ac/ d)*n+". Pour quelle longueur AD a-t-on (DE) ∥ (BC) ?",(ab/ d)*n,M("\\frac{AE}{AC} = \\frac{"+(ac/ d)*n+"}{"+ac+"} = \\frac{"+n+"}{"+d+"}")+", donc "+M("AD = "+ab+" \\cdot \\frac{"+n+"}{"+d+"} = "+(ab/ d)*n)+".");},
);
V34("thalesrec",
()=>clean(()=>{const ad=R.int(2,6),k=R.pick([2,3,2.5]),ae=R.int(2,6)*2,ab=r6(ad*k),need=r6(ae*k),d=R.int(1,4),ac=r6(need-d);return QV("D ∈ [AB] et E ∈ [AC], avec AD = "+ad+", AB = "+dT(ab)+", AE = "+ae+" et AC = "+dT(ac)+". De combien faut-il allonger [AC] (en gardant E à sa place) pour que (DE) et (BC) deviennent parallèles ?",d,"Il faudrait "+M("\\frac{AE}{AC} = \\frac{AD}{AB}")+", donc "+M("AC = "+ae+" \\cdot \\frac{"+dec(ab)+"}{"+ad+"} = "+dec(need))+" : il manque "+M(dec(need)+" - "+dec(ac)+" = "+d)+".");}),
()=>clean(()=>{const ad=R.int(2,5),ab=ad*R.int(2,4),ac=R.int(2,5)*(ab/ ad),ae=(ac*ad)/ ab;return QV("D ∈ [AB] et E ∈ [AC], avec AD = "+ad+", AB = "+ab+" et AC = "+ac+". On veut (DE) ∥ (BC). Combien doit valoir EC ?",ac-ae,"Il faut "+M("AE = "+ac+" \\cdot \\frac{"+ad+"}{"+ab+"} = "+ae)+", donc "+M("EC = "+ac+" - "+ae+" = "+(ac-ae))+".");}),
);
V("thales",1,
()=>{const k=R.int(2,4),ad=R.int(2,6),ae=R.int(2,7);if(ad===ae)return VAR.thales[1][0]();return QV("Dans un triangle ABC, D ∈ [AB], E ∈ [AC] et (DE) ∥ (BC). AD = "+ad+", AB = "+ad*k+" et AC = "+ae*k+". Calcule AE.",ae,M("\\frac{AE}{AC} = \\frac{AD}{AB} = \\frac{1}{"+k+"}")+", donc "+M("AE = "+ae*k+" : "+k+" = "+ae)+".");},
()=>{const k=R.int(2,4),de=R.int(2,6),ad=R.int(2,7);if(de===ad)return VAR.thales[1][1]();return QV("Dans un triangle ABC, D ∈ [AB], E ∈ [AC] et (DE) ∥ (BC). DE = "+de+", BC = "+de*k+" et AB = "+ad*k+". Calcule AD.",ad,M("\\frac{AD}{AB} = \\frac{DE}{BC} = \\frac{1}{"+k+"}")+", donc "+M("AD = "+ad)+".");},
);
V("thales",2,
()=>{const ad=R.int(2,6),db=R.int(2,8),de=R.int(2,6)*2;if(ad===db)return VAR.thales[2][0]();const bc=(de*(ad+db))/ ad;return QV("Dans un triangle ABC, D ∈ [AB], E ∈ [AC] et (DE) ∥ (BC). AD = "+ad+", DB = "+db+" et DE = "+de+". Calcule BC (au centième si besoin).",bc,"AB = "+(ad+db)+" ; "+M("BC = "+de+" \\cdot \\frac{"+(ad+db)+"}{"+ad+"} = "+dec(+bc.toFixed(2)))+".",);},
()=>clean(()=>{const ae=R.int(2,5),ec=ae*R.int(1,3),bc=(ae+ec)*R.int(1,3);return QV("Dans un triangle ABC, D ∈ [AB], E ∈ [AC] et (DE) ∥ (BC). AE = "+ae+", EC = "+ec+" et BC = "+bc+". Calcule DE.",(bc*ae)/(ae+ec),"AC = "+(ae+ec)+" ; "+M("DE = "+bc+" \\cdot \\frac{"+ae+"}{"+(ae+ec)+"} = "+dec((bc*ae)/(ae+ec)))+".");}),
);
V34("thales",
()=>{const[p,o]=R.pick([[3,4],[2,5],[1.5,2],[2,3]]),O=R.int(3,9)*o;return QV("Un poteau de "+dT(p)+" m a une ombre de "+o+" m. Au même moment, un immeuble a une ombre de "+O+" m. Quelle est la hauteur de l'immeuble (en m) ?",(p*O)/ o,M("h = "+dec(p)+" \\cdot \\frac{"+O+"}{"+o+"} = "+dec((p*O)/ o))+" m.");},
()=>{const e=R.pick([1.2,1.5,1.6]),d=R.int(2,5),s=R.int(1,3)*2;const L=(e*(d+s))/ s;if(!Number.isInteger(L*10))return VAR.thales[3][0]();return QV("Un enfant de "+dT(e)+" m se tient à "+d+" m d'un lampadaire. Son ombre mesure "+s+" m. Quelle est la hauteur du lampadaire (en m) ?",L,"Triangles emboîtés : "+M("\\frac{h}{"+dec(e)+"} = \\frac{"+(d+s)+"}{"+s+"}")+", donc "+M("h = "+dec(L))+" m.");},
);
V("sysprob",1,
()=>{const x=R.int(5,20),k=R.int(2,4);return QV("La somme de deux nombres vaut "+x*(k+1)+", et l'un est "+(k===2?"le double":k===3?"le triple":"le quadruple")+" de l'autre. Quel est le plus petit ?",x,M("x + "+k+"x = "+x*(k+1)+" \\iff x = "+x)+".");},
()=>{const a=R.int(10,30),b=R.int(2,a-2);return QV("La somme de deux nombres vaut "+(a+b)+" et leur différence "+(a-b)+". Quel est le plus petit des deux ?",b,"En soustrayant les deux équations : "+M("2y = "+2*b)+", donc "+M("y = "+b)+".");},
);
V34("sysprob",
()=>{const pa=R.pick([15,17,18,20]),pe=R.pick([9,10,12]),a=R.int(2,8),e=R.int(2,8);return QV("Au cinéma, une place adulte coûte "+pa+" CHF et une place enfant "+pe+" CHF. Un groupe de "+(a+e)+" personnes a payé "+(a*pa+e*pe)+" CHF. Combien y a-t-il d'adultes ?",a,M("x + y = "+(a+e))+" et "+M(pa+"x + "+pe+"y = "+(a*pa+e*pe))+" : "+a+" adultes.");},
()=>clean(()=>{const c=R.int(4,15),d=R.int(4,15);return QV("Une tirelire contient "+(c+d)+" pièces de 2 CHF et de 5 CHF, pour un total de "+(2*d+5*c)+" CHF. Combien y a-t-il de pièces de 5 CHF ?",c,M("x + y = "+(c+d))+" et "+M("5x + 2y = "+(2*d+5*c))+" : en retirant deux fois la première, "+M("3x = "+3*c)+", donc "+c+" pièces.");}),
);
V34("sys2",
()=>{const p=R.int(2,4),f=R.int(4,9),k1=R.int(3,6),k2=R.int(8,15);return QPair("Un taxi facture une prise en charge fixe plus un prix par kilomètre. Une course de "+k1+" km coûte "+(f+p*k1)+" CHF, une course de "+k2+" km coûte "+(f+p*k2)+" CHF. Donne le prix au km puis la prise en charge : « prix ; prise en charge ».",[p,f],M("\\begin{cases} "+k1+"a + b = "+(f+p*k1)+" \\\\ "+k2+"a + b = "+(f+p*k2)+" \\end{cases}")+" : "+M((k2-k1)+"a = "+p*(k2-k1))+", donc a = "+p+" CHF et b = "+f+" CHF.");},
()=>{const c=R.pick([1.5,2,2.5]),k=R.pick([3,3.5,4]);return QPair("2 croissants et 3 cafés coûtent "+dT(2*c+3*k)+" CHF ; 4 croissants et 1 café coûtent "+dT(4*c+k)+" CHF. Donne le prix d'un croissant puis celui d'un café : « croissant ; café ».",[c,k],"On double la première : 4 croissants et 6 cafés = "+dT(4*c+6*k)+" CHF ; on soustrait la seconde : 5 cafés = "+dT(5*k)+" CHF, donc café "+dT(k)+" CHF et croissant "+dT(c)+" CHF.");},
);
V("simil",1,
()=>{const[a,b,c]=R.pick([[3,4,5],[5,12,13],[4,5,6],[6,8,9]]),k=R.int(2,4);return QV("Deux triangles sont semblables. Les côtés du grand mesurent "+a*k+", "+b*k+" et "+c*k+" cm. Le plus long côté du petit mesure "+c+" cm. Combien mesure le plus court côté du petit (en cm) ?",a,"Rapport "+M("\\frac{"+c+"}{"+c*k+"} = \\frac{1}{"+k+"}")+" : "+M(a*k+" : "+k+" = "+a)+" cm.");},
()=>{const[a,b,c]=R.pick([[3,4,5],[5,6,7],[4,6,7],[6,8,10]]),k=R.pick([1.5,2.5,2,3]);return QV("Un triangle de côtés "+a+", "+b+" et "+c+" cm est semblable à un triangle de périmètre "+dT((a+b+c)*k)+" cm. Combien mesure le plus long côté de ce second triangle (en cm) ?",r6(c*k),"Les périmètres sont dans le même rapport : "+M("k = \\frac{"+dec((a+b+c)*k)+"}{"+(a+b+c)+"} = "+dec(k))+" ; "+M(c+" \\cdot "+dec(k)+" = "+dec(r6(c*k)))+" cm.");},
);
V("denombr",1,
()=>{const p=R.int(2,5),t=R.int(3,6),c=R.int(2,4);return QV("Tu as "+p+" pantalons, "+t+" t-shirts et "+c+" casquettes. Combien de tenues différentes (un de chaque) peux-tu composer ?",p*t*c,M(p+" \\cdot "+t+" \\cdot "+c+" = "+p*t*c)+" tenues.");},
()=>{const n=R.int(3,5),k=R.int(3,4);return QV("Un cadenas a "+k+" molettes portant chacune les chiffres 1 à "+n+". Combien de codes différents existe-t-il ?",n**k,M(Array(k).fill(n).join(" \\cdot ")+" = "+n**k)+" codes.");},
);
V("denombr",2,
()=>{const n=R.int(6,10);return QV(n+" coureurs participent à une course. Combien de podiums différents (or, argent, bronze) sont possibles ?",n*(n-1)*(n-2),M(n+" \\cdot "+(n-1)+" \\cdot "+(n-2)+" = "+n*(n-1)*(n-2))+" podiums.");},
()=>{const n=R.int(18,26);return QV("Une classe de "+n+" élèves élit un délégué et un suppléant (deux personnes différentes). Combien de choix sont possibles ?",n*(n-1),M(n+" \\cdot "+(n-1)+" = "+n*(n-1))+" choix.");},
);
V("proba",2,
()=>{const s=R.pick([10,9,11]),c={9:10,10:6,11:3}[s];return QV("On lance deux dés équilibrés et on additionne les points. Quelle est la probabilité d'obtenir au moins "+s+" ? (fraction acceptée)",c/ 36,"Tableau 6 × 6 : "+c+" cases sur 36, soit "+M(frac(c,36))+".");},
()=>{const[p,c]=R.pick([[6,4],[12,4],[4,3],[8,2],[24,2]]);return QV("On lance deux dés équilibrés et on multiplie les points. Quelle est la probabilité que le produit vaille "+p+" ? (fraction acceptée)",c/ 36,c+" cases sur 36 donnent "+p+" : "+M(frac(c,36))+".");},
);
V34("proba",
()=>{const r=R.int(3,6),b=R.int(2,5);return QV("Une urne contient "+r+" boules rouges et "+b+" vertes. On tire deux boules sans remise. Quelle est la probabilité d'obtenir deux boules rouges ? (fraction acceptée)",(r/(r+b))*((r-1)/(r+b-1)),M("\\frac{"+r+"}{"+(r+b)+"} \\cdot \\frac{"+(r-1)+"}{"+(r+b-1)+"} = "+frac(r*(r-1),(r+b)*(r+b-1)))+".");},
()=>{const r=R.int(2,6),b=R.int(2,5);return QV("Une urne contient "+r+" boules rouges et "+b+" vertes. On tire deux boules sans remise. Quelle est la probabilité d'obtenir une boule de chaque couleur ? (fraction acceptée)",(2*r*b)/((r+b)*(r+b-1)),"Rouge puis verte, ou verte puis rouge : "+M("2 \\cdot \\frac{"+r+"}{"+(r+b)+"} \\cdot \\frac{"+b+"}{"+(r+b-1)+"} = "+frac(2*r*b,(r+b)*(r+b-1)))+".");},
);




V("simil",2,
()=>{const k=R.int(2,5),A0=R.int(3,20);return QV("Une figure a été agrandie dans le rapport "+k+" ; sa nouvelle aire est de "+A0*k*k+" cm². Quelle était son aire au départ (en cm²) ?",A0,"Aires multipliées par "+M(k+"^2 = "+k*k)+" : "+M(A0*k*k+" : "+k*k+" = "+A0)+" cm².");},
()=>{const k=R.int(2,6);return QV("En agrandissant une photo, son aire est multipliée par "+k*k+". Par combien ses longueurs ont-elles été multipliées ?",k,M("k^2 = "+k*k)+", donc "+M("k = "+k)+".");},
);
V("ensembles",1,
()=>{const a=R.int(2,9),b=R.int(3,12);return QV("Combien de nombres entiers l'intervalle "+M("]-"+a+" \\,;\\, "+b+"[")+" contient-il ?",a+b-1,"Bornes exclues : de "+(-a+1)+" à "+(b-1)+", soit "+(a+b-1)+" entiers.");},
()=>{const a=R.int(2,9),b=R.int(3,15);return QV("Combien de nombres entiers naturels (0, 1, 2…) l'intervalle "+M("[-"+a+" \\,;\\, "+b+"]")+" contient-il ?",b+1,"Les naturels de 0 à "+b+" : "+(b+1)+" nombres.");},
);
V("racinv",2,
()=>clean(()=>{const d=R.int(1,4),s=R.int(d+2,d+6),p=2*d+1-s,c=d*d-s*p;return QSet("Résous "+M("\\sqrt{x "+(c>=0?"+ "+c:"- "+-c)+"} = x - "+d)+". (Attention aux solutions parasites.)",[s],"En élevant au carré : "+M("x "+(c>=0?"+ "+c:"- "+-c)+" = (x - "+d+")^2")+", d'où "+M("x = "+s)+" ou "+M("x = "+p)+". Vérification : seule "+M("x = "+s)+" convient (pour "+p+", "+M("x - "+d+" < 0")+").");}),
()=>{const b=R.int(2,9),a=R.int(-5,12);return QSet("Résous "+M("\\sqrt{x "+(a>=0?"+ "+a:"- "+-a)+"} = "+b)+".",[b*b-a],M("x "+(a>=0?"+ "+a:"- "+-a)+" = "+b*b)+", donc "+M("x = "+(b*b-a))+" (une racine positive : pas de solution parasite ici).");},
);
V("modaff",1,
()=>{const f=R.pick([15,20,25,30]),u=R.pick([0.1,0.15,0.2]),n=R.int(5,20)*10;return QV("Un forfait de téléphone coûte "+f+" CHF par mois, plus "+dT(u)+" CHF par SMS. Combien paie-t-on pour un mois avec "+n+" SMS (en CHF) ?",r6(f+u*n),M("C(n) = "+f+" + "+dec(u)+"n")+" : "+M("C("+n+") = "+dec(r6(f+u*n)))+" CHF.");},
()=>{const d=R.pick([60,80,90]),h=R.pick([65,75,85]),t=R.pick([1.5,2.5,3.5,2]);return QV("Un plombier facture "+d+" CHF de déplacement et "+h+" CHF de l'heure. Combien coûte une intervention de "+dT(t)+" h (en CHF) ?",r6(d+h*t),M(d+" + "+h+" \\cdot "+dec(t)+" = "+dec(r6(d+h*t)))+" CHF.");},
);
V("modaff",2,
()=>{const a=R.pick([8,10,12]),b=a-R.int(2,4),F=R.int(20,60);const n=Math.floor(F/(a-b))+1;return QV("Sans abonnement, un film coûte "+a+" CHF. Avec un abonnement de "+F+" CHF, le film coûte "+b+" CHF. À partir de combien de films l'abonnement est-il strictement plus avantageux ?",n,M(F+" + "+b+"n < "+a+"n \\iff n > "+dec(r6(F/(a-b))))+" : à partir de "+n+" films.");},
()=>{const a=R.pick([4,5,6]),b=a-R.int(1,3),F=(a-b)*R.int(5,15);return QV("Sans carte, une entrée à la patinoire coûte "+a+" CHF ; avec une carte de "+F+" CHF, elle coûte "+b+" CHF. Pour combien d'entrées les deux formules coûtent-elles le même prix ?",F/(a-b),M(F+" + "+b+"n = "+a+"n \\iff n = "+F/(a-b))+".");},
);
V34("modaff",
()=>{const[fa,ua,fb,ub,x]=R.pick([[12,0.25,20,0.21,200],[10,0.3,25,0.25,300],[8,0.28,18,0.23,200],[15,0.24,27,0.2,300]]);return QV("Électricité. Fournisseur A : "+fa+" CHF par mois plus "+dT(ua)+" CHF par kWh. Fournisseur B : "+fb+" CHF par mois plus "+dT(ub)+" CHF par kWh. Pour quelle consommation mensuelle (en kWh) les deux coûtent-ils le même prix ?",x,M(fa+" + "+dec(ua)+"x = "+fb+" + "+dec(ub)+"x \\iff "+dec(r6(ua-ub))+"x = "+(fb-fa))+", donc "+M("x = "+x)+" kWh.");},
()=>{const fa=R.pick([200,300,400]),pa=R.pick([15,18,20]),pb=pa-R.pick([3,5]),n=R.int(2,8)*10;const fb=fa+(pa-pb)*n;return QV("Location de salle. Salle A : "+fa+" CHF plus "+pa+" CHF par invité. Salle B : "+fb+" CHF plus "+pb+" CHF par invité. Pour combien d'invités les deux salles coûtent-elles le même prix ?",n,M(fa+" + "+pa+"n = "+fb+" + "+pb+"n \\iff "+(pa-pb)+"n = "+(fb-fa))+", donc "+n+" invités.");},
);
V("sysgraph",2,
()=>clean(()=>{const a=R.int(1,5),b=R.int(2,6),k=R.int(2,4),c=R.int(1,9);return QV("Pour quelle valeur de m le système "+M("\\begin{cases} "+a+"x + my = "+c+" \\\\ "+a*k+"x + "+b*k+"y = "+(c*k+R.int(1,5))+" \\end{cases}")+" n'a-t-il aucune solution ?",b,"Les membres de gauche doivent être proportionnels (facteur "+k+") : "+M("m = "+b*k+" : "+k+" = "+b)+".");}),
()=>{const a=R.int(2,6),b=R.int(2,6),k=R.int(2,4);if(a===b)return VAR.sysgraph[2][1]();return QV("Pour quelle valeur de m les droites d'équations "+M("y = "+a+"x + "+b)+" et "+M("y = \\frac{m}{"+k+"}x - "+(b+R.int(1,5)))+" sont-elles parallèles (système sans solution) ?",a*k,"Même pente : "+M("\\frac{m}{"+k+"} = "+a)+", donc "+M("m = "+a*k)+".");},
);
V34("sysgraph",
()=>clean(()=>{const a=R.int(1,5),b=R.int(2,7),c=R.int(1,9),k=R.int(2,4);return QV("Pour quelle valeur de m le système "+M("\\begin{cases} mx + "+b+"y = "+c+" \\\\ "+a*k+"x + "+b*k+"y = "+c*k+" \\end{cases}")+" a-t-il une infinité de solutions ?",a,"Les deux équations doivent être proportionnelles (facteur "+k+") : "+M("m = "+a*k+" : "+k+" = "+a)+".");}),
()=>clean(()=>{const a=R.int(1,5),b=R.int(2,7),c=R.int(1,9),k=R.int(2,4);return QV("Pour quelle valeur de m le système "+M("\\begin{cases} "+a+"x + "+b+"y = "+c+" \\\\ "+a*k+"x + my = "+c*k+" \\end{cases}")+" a-t-il une infinité de solutions ?",b*k,"Facteur "+k+" entre les équations : "+M("m = "+k+" \\cdot "+b+" = "+b*k)+".");}),
);
V("bicarre",1,
()=>clean(()=>{let a,b;do{a=R.int(2,5);b=R.int(1,6);}while(a===b);const m=a*a-b*b;return QSet("Résous : "+M("x^4 "+(m>0?"- "+m:"+ "+-m)+"x^2 - "+a*a*b*b+" = 0")+". Donne toutes les solutions, séparées par « ; ».",[-a,a],"Avec "+M("X = x^2")+" : "+M("X = "+a*a)+" ou "+M("X = -"+b*b)+" (impossible, un carré n'est pas négatif). Donc "+M("x = \\pm "+a)+".");}),
()=>clean(()=>{const a=R.int(3,6),b=R.int(1,a-1);const c=(a*a+b*b)/ 2,d=(a*a-b*b)/ 2;if(!Number.isInteger(c))return VAR.bicarre[1][0]();return QSet("Résous : "+M("(x^2 - "+c+")^2 = "+d*d)+". Donne toutes les solutions, séparées par « ; ».",[-a,-b,b,a],M("x^2 - "+c+" = \\pm "+d)+" : "+M("x^2 = "+a*a)+" ou "+M("x^2 = "+b*b)+", donc "+M("x = \\pm "+a)+" ou "+M("x = \\pm "+b)+".");}),
);
V("euclide",1,
()=>{const[p,q]=R.pick([[4,9],[2,8],[3,12],[1,16],[4,16],[9,16]]);const h=Math.sqrt(p*q);return QV("Dans un triangle rectangle, la hauteur issue de l'angle droit mesure "+h+" cm et découpe l'hypoténuse en deux segments ; l'un mesure "+p+" cm. Combien mesure l'autre (en cm) ?",q,"Théorème de la hauteur : "+M("h^2 = p \\cdot q")+", donc "+M("q = \\frac{"+h*h+"}{"+p+"} = "+q)+" cm.");},
()=>{const[p,q]=R.pick([[9,16],[4,9],[2,8],[4,16],[3,12]]);const h=Math.sqrt(p*q);return QV("Dans un triangle rectangle, la hauteur relative à l'hypoténuse mesure "+h+" cm et découpe l'hypoténuse en un segment de "+p+" cm et un autre. Combien mesure l'hypoténuse (en cm) ?",p+q,"Autre segment : "+M("\\frac{"+h*h+"}{"+p+"} = "+q)+" ; hypoténuse "+M(p+" + "+q+" = "+(p+q))+" cm.");},
);
V("euclide",2,
()=>{const[a,c,p]=R.pick([[6,9,4],[6,12,3],[10,25,4],[12,16,9],[15,25,9]]);return QV("Un triangle rectangle a une hypoténuse de "+c+" cm et une cathète de "+a+" cm. Combien mesure la projection de cette cathète sur l'hypoténuse (en cm) ?",p,"Théorème d'Euclide : "+M("a^2 = p \\cdot c")+", donc "+M("p = \\frac{"+a*a+"}{"+c+"} = "+p)+" cm.");},
()=>{const[a,c,p]=R.pick([[15,25,9],[20,25,16],[12,16,9],[6,9,4],[10,25,4]]);return QV("Dans un triangle rectangle, une cathète mesure "+a+" cm et sa projection sur l'hypoténuse "+p+" cm. Combien mesure l'hypoténuse (en cm) ?",c,M("a^2 = p \\cdot c")+" : "+M("c = \\frac{"+a*a+"}{"+p+"} = "+c)+" cm.");},
);
V34("euclide",
()=>{const[a,b,c]=R.pick([[9,12,15],[6,8,10],[12,16,20],[15,20,25]]);return QE("Un triangle rectangle a des cathètes de "+a+" cm et "+b+" cm. Calcule la hauteur relative à l'hypoténuse (en cm, valeur exacte ou au centième).",(a*b)/ c,"Hypoténuse "+c+" cm ; aire : "+M("\\frac{"+a+" \\cdot "+b+"}{2} = \\frac{"+c+" \\cdot h}{2}")+", donc "+M("h = \\frac{"+a*b+"}{"+c+"} = "+dec((a*b)/ c))+" cm.");},
()=>{const[c,h]=R.pick([[25,12],[10,4.8],[20,9.6],[13,6]]);return QV("Un triangle rectangle a une hypoténuse de "+c+" cm, et la hauteur relative à l'hypoténuse mesure "+dT(h)+" cm. Quelle est son aire (en cm²) ?",r6((c*h)/ 2),M("\\frac{"+c+" \\cdot "+dec(h)+"}{2} = "+dec(r6((c*h)/ 2)))+" cm².");},
);
V("geocomb",1,
()=>{const[a,b,c]=R.pick([[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]]);return QV("Un triangle rectangle a une aire de "+(a*b)/ 2+" cm² et un côté de l'angle droit de "+a+" cm. Combien mesure son hypoténuse (en cm) ?",c,"Autre cathète : "+M("\\frac{2 \\cdot "+(a*b)/ 2+"}{"+a+"} = "+b)+" ; hypoténuse "+M("\\sqrt{"+a+"^2 + "+b+"^2} = "+c)+" cm.");},
()=>{const[a,b,c]=R.pick([[5,12,13],[8,15,17],[9,40,41],[20,21,29],[12,35,37]]);return QV("Un rectangle a une diagonale de "+c+" cm et un côté de "+a+" cm. Quelle est son aire (en cm²) ?",a*b,"Autre côté : "+M("\\sqrt{"+c+"^2 - "+a+"^2} = "+b)+" ; aire "+M(a+" \\cdot "+b+" = "+a*b)+" cm².");},
);
V("geocomb",2,
()=>{const[p,q,s]=R.pick([[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);return QV("Un losange a des diagonales de "+2*p+" cm et "+2*q+" cm. Combien mesure son côté (en cm) ?",s,"Les diagonales se coupent à angle droit en leur milieu : "+M("\\sqrt{"+p+"^2 + "+q+"^2} = "+s)+" cm.");},
()=>{const[p,q,s]=R.pick([[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);return QE("Un losange a des diagonales de "+2*p+" cm et "+2*q+" cm. Calcule sa hauteur (distance entre deux côtés opposés), en cm (valeur exacte ou au centième).",(2*p*q)/ s,"Côté "+M("\\sqrt{"+p+"^2 + "+q+"^2} = "+s)+" ; aire "+M("\\frac{"+2*p+" \\cdot "+2*q+"}{2} = "+2*p*q)+" = côté × hauteur, donc "+M("h = \\frac{"+2*p*q+"}{"+s+"}")+" cm.");},
);
V34("geocomb",
()=>{const[a,b]=R.pick([[5,12],[3,4],[8,15],[7,24]]);return QV("Un rectangle mesure "+a+" cm sur "+b+" cm. Quel angle sa diagonale fait-elle avec le grand côté, en degrés ? Arrondis au dixième.",Math.atan(a/ b)/ DEG,M("\\tan \\alpha = \\frac{"+a+"}{"+b+"}")+", donc "+M("\\alpha \\approx "+dec(+(Math.atan(a/ b)/ DEG).toFixed(1))+"°")+".",{round:0.1});},
()=>{const[r,h,g]=R.pick([[5,12,13],[3,4,5],[8,15,17],[6,8,10]]);return QV("Un cône a un rayon de "+r+" cm et une génératrice de "+g+" cm. Quel angle la génératrice fait-elle avec la base, en degrés ? Arrondis au dixième.",Math.acos(r/ g)/ DEG,"Hauteur "+M("\\sqrt{"+g+"^2 - "+r+"^2} = "+h)+" ; "+M("\\cos \\alpha = \\frac{"+r+"}{"+g+"}")+", "+M("\\alpha \\approx "+dec(+(Math.acos(r/ g)/ DEG).toFixed(1))+"°")+".",{round:0.1});},
);
V("droitesrem",1,
()=>{const g=R.int(2,12)*2;return QV("Dans un triangle, G est le centre de gravité et CG = "+g+" cm. Combien mesure la médiane [CM] (en cm) ?",(3*g)/ 2,"G est aux "+M("\\frac{2}{3}")+" de la médiane depuis le sommet : "+M("CM = \\frac{3}{2} \\cdot "+g+" = "+(3*g)/ 2)+" cm.");},
()=>{const gm=R.int(2,9);return QV("Dans un triangle, G est le centre de gravité et M le milieu de [AB]. On sait que GM = "+gm+" cm. Combien mesure CG (en cm) ?",2*gm,"CG vaut le double de GM (2/3 et 1/3 de la médiane) : "+M(2*gm)+" cm.");},
);
V("droitesrem",2,
()=>{const b=R.int(4,16)*10+10;return QV("Dans un triangle ABC, I est le point d'intersection des bissectrices et "+M("\\widehat{BIC} = "+(90+b/ 2)+"°")+". Combien mesure "+M("\\widehat{A}")+" (en degrés) ?",b,M("\\widehat{BIC} = 90° + \\frac{\\widehat{A}}{2}")+", donc "+M("\\widehat{A} = 2 \\cdot "+b/ 2+"° = "+b+"°")+".");},
()=>{const A=R.int(4,8)*10,B=R.int(3,7)*10;return QV("Dans un triangle ABC, "+M("\\widehat{A} = "+A+"°")+" et "+M("\\widehat{B} = "+B+"°")+". I est le point d'intersection des bissectrices. Combien mesure "+M("\\widehat{AIB}")+" (en degrés) ?",180-A/ 2-B/ 2,M("180° - "+A/ 2+"° - "+B/ 2+"° = "+(180-A/ 2-B/ 2)+"°")+".");},
);
V34("droitesrem",
()=>{const[a,b,c]=R.pick([[8,15,17],[7,24,25],[5,12,13],[9,40,41]]);return QV("Un triangle rectangle est inscrit dans un cercle de rayon "+dT(c/ 2)+" cm. Un côté de l'angle droit mesure "+a+" cm. Combien mesure l'autre (en cm) ?",b,"L'hypoténuse est un diamètre : "+c+" cm ; "+M("\\sqrt{"+c+"^2 - "+a+"^2} = "+b)+" cm.");},
()=>{const c=R.int(5,20)*2;return QV("Un triangle ABC est rectangle en C, d'hypoténuse AB = "+c+" cm. À quelle distance de C se trouve le centre de son cercle circonscrit (en cm) ?",c/ 2,"Le centre est le milieu de [AB], et C est sur le cercle : la distance vaut le rayon, "+M(c/ 2)+" cm.");},
);
V("exactes",1,
()=>{const a=R.int(3,12);return QV("Un carré a un périmètre de "+4*a+" cm. Calcule la longueur exacte de sa diagonale (en cm).",a*Math.SQRT2,"Côté "+a+" cm ; "+M("d = "+a+"\\sqrt{2}")+" cm.");},
()=>{const a=R.int(3,12);return QV("La diagonale d'un carré mesure "+M(a+"\\sqrt{2}")+" cm. Quelle est son aire (en cm²) ?",a*a,"Côté "+a+" cm ; aire "+M(a*a)+" cm².");},
);
V("exactes",2,
()=>{const a=R.int(2,8)*2;return QV("La hauteur d'un triangle équilatéral mesure "+M(a/ 2+"\\sqrt{3}")+" cm. Combien mesure son côté (en cm) ?",a,M("h = \\frac{c\\sqrt{3}}{2}")+", donc "+M("c = "+a)+" cm.");},
()=>{const a=R.int(2,6)*2;return QV("Calcule l'aire exacte d'un triangle équilatéral de côté "+a+" cm (en cm²).",((a*a)/ 4)*Math.sqrt(3),"Hauteur "+M(a/ 2+"\\sqrt{3}")+" ; aire "+M("\\frac{"+a+" \\cdot "+a/ 2+"\\sqrt{3}}{2} = "+(a*a)/ 4+"\\sqrt{3}")+" cm².");},
);
V("trigo",1,
()=>{const h=R.int(4,15),a=R.int(20,70);return QV("Dans un triangle rectangle, l'hypoténuse mesure "+h+" cm et un angle aigu "+a+"°. Calcule le côté adjacent à cet angle, au centième.",h*Math.cos(a*DEG),"adjacent "+M("= "+h+" \\cdot \\cos "+a+"° \\approx "+dec(r2(h*Math.cos(a*DEG))))+" cm.",{round:0.01});},
()=>{const d=R.int(3,15),a=R.int(20,70);return QV("Dans un triangle rectangle, le côté adjacent à un angle de "+a+"° mesure "+d+" cm. Calcule le côté opposé à cet angle, au centième.",d*Math.tan(a*DEG),"opposé "+M("= "+d+" \\cdot \\tan "+a+"° \\approx "+dec(r2(d*Math.tan(a*DEG))))+" cm.",{round:0.01});},
);
V("trigo",2,
()=>{const h=R.int(6,15),o=R.int(2,h-1);return QV("Dans un triangle rectangle, le côté opposé à "+M("\\alpha")+" mesure "+o+" cm et l'hypoténuse "+h+" cm. Calcule "+M("\\alpha")+" en degrés, au centième.",Math.asin(o/ h)/ DEG,M("\\sin \\alpha = \\frac{"+o+"}{"+h+"}")+", "+M("\\alpha \\approx "+dec(r2(Math.asin(o/ h)/ DEG))+"°")+".",{round:0.01});},
()=>{const h=R.int(6,15),d=R.int(2,h-1);return QV("Dans un triangle rectangle, le côté adjacent à "+M("\\alpha")+" mesure "+d+" cm et l'hypoténuse "+h+" cm. Calcule "+M("\\alpha")+" en degrés, au centième.",Math.acos(d/ h)/ DEG,M("\\cos \\alpha = \\frac{"+d+"}{"+h+"}")+", "+M("\\alpha \\approx "+dec(r2(Math.acos(d/ h)/ DEG))+"°")+".",{round:0.01});},
);
V34("trigo",
()=>{const L=R.pick([4,5,6,8]),a=R.int(60,78);return QV("Une échelle de "+L+" m est appuyée contre un mur et fait un angle de "+a+"° avec le sol. À quelle hauteur touche-t-elle le mur (en m, au centième) ?",L*Math.sin(a*DEG),M("h = "+L+" \\cdot \\sin "+a+"° \\approx "+dec(r2(L*Math.sin(a*DEG))))+" m.",{round:0.01});},
()=>{const d=R.pick([800,1000,1500,2000]),a=R.int(6,15);return QV("Un avion monte en ligne droite avec un angle de "+a+"° par rapport au sol. Quelle altitude a-t-il gagnée quand il a parcouru "+mille(d)+" m à l'horizontale (en m, au centième) ?",d*Math.tan(a*DEG),M("h = "+mille(d)+" \\cdot \\tan "+a+"° \\approx "+dec(r2(d*Math.tan(a*DEG))))+" m.",{round:0.01});},
);
V("trigrel",1,
()=>{const[a,b,c]=R.pick(PYT);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\cos\\alpha = \\frac{"+b+"}{"+c+"}")+". Calcule "+M("\\sin\\alpha")+" (fraction).",a/ c,M("\\sin^2\\alpha = 1 - \\frac{"+b*b+"}{"+c*c+"} = \\frac{"+a*a+"}{"+c*c+"}")+", donc "+M("\\sin\\alpha = \\frac{"+a+"}{"+c+"}")+".");},
()=>{const[a,b,c]=R.pick(PYT);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\tan\\alpha = \\frac{"+a+"}{"+b+"}")+". Calcule "+M("\\cos\\alpha")+" (fraction).",b/ c,"Triangle de côtés "+a+", "+b+" et "+M("\\sqrt{"+a*a+" + "+b*b+"} = "+c)+" : "+M("\\cos\\alpha = \\frac{"+b+"}{"+c+"}")+".");},
);
V("trigrel",2,
()=>{const[a,b,c]=R.pick(PYT);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\sin\\alpha = \\frac{"+a+"}{"+c+"}")+". Calcule "+M("\\tan\\alpha")+" (fraction).",a/ b,M("\\cos\\alpha = \\frac{"+b+"}{"+c+"}")+", donc "+M("\\tan\\alpha = \\frac{"+a+"}{"+b+"}")+".");},
()=>{const[a,b,c]=R.pick(PYT);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\tan\\alpha = \\frac{"+a+"}{"+b+"}")+". Calcule "+M("\\sin\\alpha")+" (fraction).",a/ c,"Hypoténuse "+M("\\sqrt{"+a*a+" + "+b*b+"} = "+c)+" : "+M("\\sin\\alpha = \\frac{"+a+"}{"+c+"}")+".");},
);
V34("trigrel",
()=>{const[n,d]=R.pick([[1,3],[2,5],[1,4],[3,7],[2,7]]);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\cos\\alpha = \\frac{"+n+"}{"+d+"}")+". Calcule la valeur exacte de "+M("\\sin\\alpha")+".",Math.sqrt(d*d-n*n)/ d,M("\\sin^2\\alpha = 1 - \\frac{"+n*n+"}{"+d*d+"} = \\frac{"+(d*d-n*n)+"}{"+d*d+"}")+", donc "+M("\\sin\\alpha = \\frac{\\sqrt{"+(d*d-n*n)+"}}{"+d+"}")+".");},
()=>{const t=R.pick([2,3,4]);return QV("L'angle "+M("\\alpha")+" est aigu et "+M("\\tan\\alpha = "+t)+". Calcule la valeur exacte de "+M("\\cos\\alpha")+".",1/ Math.sqrt(1+t*t),M("1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}")+" : "+M("\\cos^2\\alpha = \\frac{1}{"+(1+t*t)+"}")+", donc "+M("\\cos\\alpha = \\frac{1}{\\sqrt{"+(1+t*t)+"}}")+".");},
);
V34("polyexpr",
()=>{const P=R.pick([16,20,24,28]),x=R.int(2,P/ 4-1);return QV("Un rectangle a un périmètre de "+P+" cm et une largeur x. Exprime son aire, puis calcule-la pour x = "+x+" cm (en cm²).",x*(P/ 2-x),M("A(x) = x("+P/ 2+" - x)")+" : "+M("A("+x+") = "+x+" \\cdot "+(P/ 2-x)+" = "+x*(P/ 2-x))+" cm².",{traps:[TRAP(x*(P-x),"Longueur + largeur, c'est le demi-périmètre "+M(P/ 2)+" cm : la longueur vaut "+M(P/ 2+" - x")+", pas "+M(P+" - x")+".")],guide:[GS("Demi-périmètre (longueur + largeur) ?",P/ 2,M(P+" : 2 = "+P/ 2)+" cm."),GS("Longueur pour x = "+x+" ?",P/ 2-x,M(P/ 2+" - "+x+" = "+(P/ 2-x))+" cm."),GS("Aire ?",x*(P/ 2-x),M(x+" \\cdot "+(P/ 2-x)+" = "+x*(P/ 2-x))+" cm².")]});},
()=>{const s=R.pick([10,12,15]),x=R.int(2,s-3);return QV("Une boîte a une base carrée de côté x et une hauteur de "+s+" - x (en cm). Quel est son volume pour x = "+x+" cm (en cm³) ?",x*x*(s-x),M("V(x) = x^2("+s+" - x)")+" : "+M("V("+x+") = "+x*x+" \\cdot "+(s-x)+" = "+x*x*(s-x))+" cm³.",{traps:[TRAP(x*(s-x),"La base est un carré de côté x : son aire vaut "+M("x^2")+", pas x.")],guide:[GS("Aire de la base "+M(x+"^2")+" = ?",x*x,M(x*x)+" cm²."),GS("Hauteur "+M(s+" - "+x)+" = ?",s-x,M(s-x)+" cm."),GS("Volume ?",x*x*(s-x),M(x*x+" \\cdot "+(s-x)+" = "+x*x*(s-x))+" cm³.")]});},
);
V("valint",2,
()=>{const a=R.int(2,9),b=R.int(1,9);return QSet("Quelles sont les valeurs interdites de "+M("\\frac{x + "+b+"}{x^2 - "+a*a+"}")+" ? Sépare-les par « ; ».",[-a,a],M("x^2 - "+a*a+" = (x - "+a+")(x + "+a+")")+" s'annule pour "+M("x = \\pm "+a)+".");},
()=>{const a=R.int(2,9),k=R.int(2,5);return QSet("Quelles sont les valeurs interdites de "+M("\\frac{"+k+"x}{x^2 - "+a+"x}")+" ? Sépare-les par « ; ».",[0,a],M("x^2 - "+a+"x = x(x - "+a+")")+" s'annule pour "+M("x = 0")+" et "+M("x = "+a)+".");},
);
V("probrat",1,
()=>{const[a,b,t]=R.pick([[6,3,2],[12,4,3],[20,5,4],[10,15,6],[30,6,5],[12,6,4]]);return QV("Deux pompes vident une cuve, l'une en "+a+" h, l'autre en "+b+" h. En combien d'heures la vident-elles ensemble ?",t,M("\\frac{1}{"+a+"} + \\frac{1}{"+b+"} = \\frac{1}{"+t+"}")+" : "+t+" h.",{traps:[TRAP(a+b,"Ensemble, ils vont plus vite que chacun seul : le temps commun est plus court que le plus court des temps."),TRAP((a+b)/ 2,"Ce n'est pas la moyenne des temps : on additionne les débits (les fractions du travail faites en une heure).")],guide:[GS("Ensemble, en 1 heure : "+M("\\frac{1}{"+a+"} + \\frac{1}{"+b+"} = \\frac{1}{?}"),t,M("\\frac{1}{"+t+"}")+"."),GS("Temps ensemble ?",t,M(t)+" h.")]});},
()=>{const[a,b,c,t]=R.pick([[4,6,12,2],[3,6,6,1.5],[6,10,15,3],[5,20,4,2]]);return QV("Trois robinets remplissent un bassin seuls en "+a+" h, "+b+" h et "+c+" h. En combien d'heures le remplissent-ils ensemble ?",t,M("\\frac{1}{"+a+"} + \\frac{1}{"+b+"} + \\frac{1}{"+c+"} = \\frac{1}{"+dec(t)+"}")+" : "+dec(t)+" h.",{traps:[TRAP(a+b+c,"Ensemble, ils vont plus vite que chacun seul : le temps commun est plus court que le plus court des temps."),TRAP((a+b+c)/ 3,"Ce n'est pas la moyenne des temps : on additionne les débits (les fractions du travail faites en une heure).")],guide:[GS("Somme des parts en 1 heure, sur le dénominateur commun "+(a*b*c/ gcd(gcd(a*b,b*c),a*c))+" : quel numérateur ?",Math.round((1/ a+1/ b+1/ c)*(a*b*c/ gcd(gcd(a*b,b*c),a*c))),"Somme : "+M("\\frac{1}{"+dec(t)+"}")+"."),GS("Temps ensemble (l'inverse de la somme) ?",t,M(dec(t))+" h.")]});},
);
V("probrat",2,
()=>{const[t,a,b]=R.pick([[6,10,15],[4,12,6],[2,3,6],[12,20,30],[8,12,24]]);return QV("Ensemble, deux jardiniers tondent un parc en "+t+" h. Le premier, seul, mettrait "+a+" h. Combien d'heures mettrait le second, seul ?",b,M("\\frac{1}{x} = \\frac{1}{"+t+"} - \\frac{1}{"+a+"} = \\frac{1}{"+b+"}")+" : "+b+" h.",{traps:[TRAP(a-t,"On ne soustrait pas les durées, mais les débits : "+M("\\frac{1}{"+t+"} - \\frac{1}{"+a+"}")+"."),TRAP(a*t/(a+t),"Tu as additionné les débits. Celui du second est la différence "+M("\\frac{1}{"+t+"} - \\frac{1}{"+a+"}")+".")],guide:[GS("Part du second en 1 heure : "+M("\\frac{1}{"+t+"} - \\frac{1}{"+a+"} = \\frac{1}{?}"),b,M("\\frac{1}{"+b+"}")+"."),GS("Temps du second ?",b,M(b)+" h.")]});},
()=>{const t=R.pick([2,4,6]);return QV("Deux imprimantes impriment ensemble un lot en "+t+" h. L'une est deux fois plus rapide que l'autre. Combien d'heures mettrait la plus lente, seule ?",3*t,"Si la lente met x heures, la rapide "+M("\\frac{x}{2}")+" : "+M("\\frac{1}{x} + \\frac{2}{x} = \\frac{1}{"+t+"}")+", donc "+M("x = "+3*t)+" h.",{traps:[TRAP(1.5*t,"C'est le temps de la plus rapide. On demande celui de la plus lente."),TRAP(2*t,"En une heure, la lente fait "+M("\\frac{1}{x}")+" et la rapide "+M("\\frac{2}{x}")+" : ensemble "+M("\\frac{3}{x}")+".")],guide:[GS("Si la lente met x heures, en 1 heure les deux font "+M("\\frac{1}{x} + \\frac{2}{x} = \\frac{?}{x}")+" : numérateur ?",3,M("\\frac{3}{x}")+"."),GS(M("\\frac{3}{x} = \\frac{1}{"+t+"}")+" : x = ?",3*t,M(3*t)+" h.")]});},
);
V34("probrat",
()=>{const[d,v,dv,t]=R.pick([[300,60,20,1.25],[120,40,20,1],[240,40,20,2],[180,60,30,1],[150,50,25,1],[360,60,30,2]]);return QV("Un train parcourt "+d+" km. S'il roulait "+dv+" km/h plus vite, il mettrait "+(t===1.25?"1 h 15":t+" h")+" de moins. Quelle est sa vitesse (en km/h) ?",v,M("\\frac{"+d+"}{v} - \\frac{"+d+"}{v + "+dv+"} = "+dec(t))+" ; la solution positive est "+M("v = "+v)+" km/h ("+d/ v+" h au lieu de "+dec(d/(v+dv))+" h).",{traps:[TRAP(v+dv,"C'est la vitesse s'il roulait plus vite. On demande sa vitesse réelle."),TRAP(-(v+dv),"C'est l'autre solution de l'équation, mais une vitesse est positive.")],guide:[GS("On multiplie "+M("\\frac{"+d+"}{v} - \\frac{"+d+"}{v + "+dv+"} = "+dec(t))+" par "+M("v(v + "+dv+")")+" : "+M("v^2 + "+dv+"v - "+d*dv/ t+" = 0")+". Produit des deux racines ?",-d*dv/ t,M(-d*dv/ t)+"."),GS("La racine positive (la vitesse) ?",v,M(v)+" km/h : "+M(v+" \\cdot "+(v+dv)+" = "+d*dv/ t)+".")]});},
()=>{const[d,v,dv,t]=R.pick([[60,20,10,3],[120,30,10,2],[90,45,15,1],[40,20,10,2]]);return QV("Une cycliste fait une randonnée de "+d+" km. Si elle roulait "+dv+" km/h moins vite, elle mettrait "+t+" h de plus. Quelle est sa vitesse (en km/h) ?",v,M("\\frac{"+d+"}{v - "+dv+"} - \\frac{"+d+"}{v} = "+t)+" ; solution positive "+M("v = "+v)+" km/h.",{traps:[TRAP(v-dv,"C'est la vitesse plus lente. On demande sa vitesse réelle."),TRAP(dv-v,"C'est l'autre solution de l'équation, mais une vitesse est positive.")],guide:[GS("On multiplie "+M("\\frac{"+d+"}{v - "+dv+"} - \\frac{"+d+"}{v} = "+t)+" par "+M("v(v - "+dv+")")+" : "+M("v^2 - "+dv+"v - "+d*dv/ t+" = 0")+". Produit des deux racines ?",-d*dv/ t,M(-d*dv/ t)+"."),GS("La racine positive (la vitesse) ?",v,M(v)+" km/h : "+M(v+" \\cdot "+(v-dv)+" = "+d*dv/ t)+".")]});},
);
V("expo",1,
()=>{const n=R.int(2,5);return QV("Résous : "+M("2^{x + 1} = "+2**(n+1))+".",n,M(2**(n+1)+" = 2^{"+(n+1)+"}")+", donc "+M("x + 1 = "+(n+1))+" et "+M("x = "+n)+".",{traps:[TRAP(n+1,"C'est la valeur de "+M("x + 1")+". Il reste à isoler x.")],guide:[GS(M(2**(n+1))+" = "+M("2^{?}")+" : exposant ?",n+1,M("2^{"+(n+1)+"}")+"."),GS("x + 1 = "+(n+1)+" : x = ?",n,M("x = "+n)+".")]});},
()=>{const[b,n]=R.pick([[5,2],[3,3],[2,4],[10,3],[4,2]]);return QV("Résous : "+M(b+"^x = \\frac{1}{"+b**n+"}")+".",-n,M("\\frac{1}{"+b**n+"} = "+b+"^{-"+n+"}")+", donc "+M("x = -"+n)+".",{traps:[TRAP(n,"Le nombre est une fraction "+M("\\frac{1}{\\ldots}")+" : l'exposant est négatif.")],guide:[GS(M(b**n)+" = "+M(b+"^{?}")+" : exposant ?",n,M(b+"^{"+n+"}")+"."),GS("L'inverse change le signe de l'exposant : x = ?",-n,M("x = -"+n)+".")]});},
()=>{const[b,c,v]=R.pick([[9,27,1.5],[4,8,1.5],[8,4,2/ 3],[25,125,1.5]]);return QV("Résous : "+M(b+"^x = "+c)+".",v,"Même base : "+(b===9?M("3^{2x} = 3^3"):b===4?M("2^{2x} = 2^3"):b===8?M("2^{3x} = 2^2"):M("5^{2x} = 5^3"))+", donc "+M("x = "+frac(Math.round(v*6),6))+".",{traps:[TRAP(c/ b,"On ne divise pas les nombres : on les écrit comme puissances d'une même base, puis on compare les exposants."),TRAP(1/ v,"Tu as inversé le quotient des exposants.")],guide:[GS("Écris "+b+" et "+c+" comme puissances d'une même base ("+(b===8||b===4?2:b===9?3:5)+") : exposant de "+b+" ?",Math.round(Math.log(b)/ Math.log(b===8||b===4?2:b===9?3:5)),"Base "+(b===8||b===4?2:b===9?3:5)+"."),GS("Exposant de "+c+" ?",Math.round(Math.log(c)/ Math.log(b===8||b===4?2:b===9?3:5)),"."),GS("x = ?",v,M("x = "+frac(Math.round(v*6),6))+".")]});},
);
V34("expo",
()=>{const[p,n]=R.pick([[5,15],[4,18],[3,24],[6,12],[8,10]]);return QV("Un capital est placé à "+p+" % d'intérêt composé par an. Au bout de combien d'années complètes aura-t-il au moins doublé ?",n,M("1{,}0"+(p<10?p:"")+"^n \\ge 2")+" : "+M("n \\ge \\frac{\\ln 2}{\\ln "+dec(1+p/ 100)+"} \\approx "+dec(+(Math.log(2)/ Math.log(1+p/ 100)).toFixed(2)))+", donc "+n+" ans.",{traps:[TRAP(Math.round(100/ p),"Ce serait le cas avec des intérêts simples. Avec des intérêts composés, le capital double plus vite."),TRAP(n-1,"Après "+(n-1)+" ans, le capital n'a pas encore tout à fait doublé : on arrondit vers le haut.")],guide:[GS("Coefficient multiplicateur par an ?",1+p/ 100,M(dec(1+p/ 100))+"."),GS("Il faut "+M(dec(1+p/ 100)+"^n \\ge 2")+" : "+M("\\frac{\\ln 2}{\\ln "+dec(1+p/ 100)+"}")+" ≈ ? (au centième)",+(Math.log(2)/ Math.log(1+p/ 100)).toFixed(2),M(dec(+(Math.log(2)/ Math.log(1+p/ 100)).toFixed(2)))+".",0.01),GS("Nombre d'années complètes ?",n,n+" ans.")]});},
()=>{const C=R.pick([2000,4000,5000,8000]),p=R.pick([2,3,4,5]),n=R.int(2,3);const F=r2(C*(1+p/ 100)**n);return QV("Après "+n+" ans à "+p+" % d'intérêt composé, un capital vaut "+M(dec(F))+" CHF. Quel était le capital de départ (en CHF) ?",C,M("\\frac{"+dec(F)+"}{"+dec(1+p/ 100)+"^"+n+"} \\approx "+mille(C))+" CHF.",{traps:[TRAP(r2(F*(1-p/ 100)**n),"On ne retire pas "+p+" % : on divise par le coefficient "+M(dec(1+p/ 100)+"^"+n)+"."),TRAP(r2(F/(1+(n*p)/ 100)),"Intérêts composés : on divise par "+M(dec(1+p/ 100)+"^"+n)+", pas par "+M(dec(1+(n*p)/ 100))+".")],round:0.01,guide:[GS("Coefficient multiplicateur sur "+n+" ans : "+M(dec(1+p/ 100)+"^"+n)+" ≈ ? (4 décimales)",r6((1+p/ 100)**n),M(dec(+((1+p/ 100)**n).toFixed(4)))+".",0.0001),GS("Capital de départ = "+M(dec(F)+" : "+dec(+((1+p/ 100)**n).toFixed(4)))+" ?",C,M(mille(C))+" CHF.",0.01)]});},
);
V("expfrac",1,
()=>{const[b,p,q,v]=R.pick([[8,2,3,4],[27,2,3,9],[16,3,4,8],[125,2,3,25],[4,3,2,8],[9,3,2,27]]);return QV("Calcule "+M(b+"^{\\frac{"+p+"}{"+q+"}}")+".",v,M(b+"^{\\frac{"+p+"}{"+q+"}} = \\left(\\sqrt["+q+"]{"+b+"}\\right)^{"+p+"} = "+Math.round(b**(1/ q))+"^{"+p+"} = "+v)+".",{traps:[TRAP((b*p)/ q,"On ne multiplie pas la base par l'exposant : on prend la racine "+q+"e, puis la puissance "+p+"."),TRAP(Math.round(b**(1/ q)),"C'est la racine. Il reste à l'élever à la puissance "+p+".")],guide:[GS("Racine "+q+"-ième de "+b+" ?",Math.round(b**(1/ q)),M(Math.round(b**(1/ q)))+"."),GS("Puissance "+p+" ?",v,M(v)+".")]});},
()=>{const[a,b]=R.pick([[27,16],[8,25],[64,9],[125,4]]);const v=Math.round(a**(1/ 3))+Math.round(b**0.5);return QV("Calcule "+M(a+"^{\\frac{1}{3}} + "+b+"^{\\frac{1}{2}}")+".",v,M("\\sqrt[3]{"+a+"} + \\sqrt{"+b+"} = "+Math.round(a**(1/ 3))+" + "+Math.round(b**0.5)+" = "+v)+".",{traps:[TRAP(a/ 3+b/ 2,"L'exposant "+M("\\frac{1}{3}")+" désigne la racine cubique, pas une division par 3.")],guide:[GS(M("\\sqrt[3]{"+a+"}")+" = ?",Math.round(a**(1/ 3)),M(Math.round(a**(1/ 3)))+"."),GS(M("\\sqrt{"+b+"}")+" = ?",Math.round(b**0.5),M(Math.round(b**0.5))+"."),GS("Somme ?",v,M(v)+".")]});},
);
V("expfrac",2,
()=>{const[b,p,q,v]=R.pick([[16,3,4,1/ 8],[8,2,3,1/ 4],[27,2,3,1/ 9],[4,3,2,1/ 8],[9,3,2,1/ 27]]);return QV("Calcule "+M(b+"^{-\\frac{"+p+"}{"+q+"}}")+" (fraction).",v,M("\\frac{1}{"+b+"^{\\frac{"+p+"}{"+q+"}}} = \\frac{1}{"+Math.round(1/ v)+"}")+".",{traps:[TRAP(-Math.round(1/ v),"Un exposant négatif ne rend pas le nombre négatif : il donne l'inverse."),TRAP(Math.round(1/ v),"L'exposant négatif donne l'inverse de ce nombre.")],guide:[GS(M(b+"^{\\frac{"+p+"}{"+q+"}}")+" = ? (racine puis puissance)",Math.round(1/ v),M(Math.round(1/ v))+"."),GS("Exposant négatif : l'inverse ?",v,M("\\frac{1}{"+Math.round(1/ v)+"}")+".")]});},
()=>{const[n,v]=R.pick([[9,3],[4,2],[25,5],[16,4]]);return QV("Calcule "+M("\\left(\\frac{1}{"+n+"}\\right)^{-\\frac{1}{2}}")+".",v,M("\\left(\\frac{1}{"+n+"}\\right)^{-\\frac{1}{2}} = "+n+"^{\\frac{1}{2}} = "+v)+".",{traps:[TRAP(1/ v,"Le signe moins de l'exposant inverse la base : "+M("\\frac{1}{"+n+"}")+" devient "+M(n)+".")],guide:[GS("Inverser la base supprime le signe moins : "+M("\\left(\\frac{1}{"+n+"}\\right)^{-\\frac{1}{2}} = "+n+"^{?}")+" : exposant ?",0.5,M(n+"^{\\frac{1}{2}}")+"."),GS("Racine carrée de "+n+" ?",v,M(v)+".")]});},
);
V("modexp",1,
()=>{const P=R.pick([20000,30000,40000]),p=R.pick([10,15,20]),n=2;const v=r2(P*(1-p/ 100)**n);return QV("Une voiture achetée "+mille(P)+" CHF perd "+p+" % de sa valeur chaque année. Que vaut-elle après "+n+" ans (en CHF) ?",v,M(mille(P)+" \\cdot "+dec(1-p/ 100)+"^2 = "+mille(v))+" CHF.",{traps:[TRAP(r2(P*(1-(n*p)/ 100)),"La 2e année, la baisse se calcule sur la nouvelle valeur : on multiplie deux fois par "+M(dec(1-p/ 100))+"."),TRAP(r2(P*(1-p/ 100)),"C'est la valeur après un an. Il reste une année.")],guide:[GS("Coefficient multiplicateur par an ("+M("1 - "+p+"\\,\\%")+") ?",1-p/ 100,M(dec(1-p/ 100))+"."),GS("Après "+n+" ans : "+M(mille(P)+" \\cdot "+dec(1-p/ 100)+"^2")+" = ?",v,M(mille(v))+" CHF.")]});},
()=>{const N=R.pick([1000,2000,5000]),p=R.pick([10,20]),n=3;const v=r2(N*(1+p/ 100)**n);return QV("Une ville de "+mille(N)+" habitants grandit de "+p+" % par an. Combien d'habitants a-t-elle après "+n+" ans ?",v,M(mille(N)+" \\cdot "+dec(1+p/ 100)+"^3 = "+mille(v))+".",{traps:[TRAP(r2(N*(1+(n*p)/ 100)),"Croissance composée : on multiplie trois fois par "+M(dec(1+p/ 100))+" (chaque année, la hausse porte sur la nouvelle population).")],guide:[GS("Coefficient multiplicateur par an ?",1+p/ 100,M(dec(1+p/ 100))+"."),GS("Après 3 ans : "+M(mille(N)+" \\cdot "+dec(1+p/ 100)+"^3")+" = ?",v,M(mille(v))+".")]});},
);
V("modexp",2,
()=>{const m=R.pick([800,640,1600]),T=R.pick([2,3,5]),k=R.int(3,4);return QV("Un échantillon radioactif de "+m+" g a une demi-vie de "+T+" jours. Quelle masse reste-t-il après "+T*k+" jours (en g) ?",m/ 2**k,k+" demi-vies : "+M(m+" \\cdot \\left(\\frac{1}{2}\\right)^{"+k+"} = "+dec(m/ 2**k))+" g.",{traps:[TRAP(m/(2*k),"Après "+k+" demi-vies, on divise par "+M("2^{"+k+"}")+", pas par "+M("2 \\cdot "+k)+"."),TRAP(m/ 2,"C'est la masse après une seule demi-vie. Combien de demi-vies en "+T*k+" jours ?")],guide:[GS("Nombre de demi-vies : "+M(T*k+" : "+T)+" = ?",k,M(k)+"."),GS("Masse : "+M(m+" : 2^{"+k+"}")+" = ?",m/ 2**k,M(dec(m/ 2**k))+" g.")]});},
()=>{const N=R.pick([20,50,100]),T=R.pick([2,3]),k=R.int(3,4);return QV("Une population de "+N+" insectes triple toutes les "+T+" semaines. Combien y en a-t-il après "+T*k+" semaines ?",N*3**k,k+" triplements : "+M(N+" \\cdot 3^{"+k+"} = "+mille(N*3**k))+".",{traps:[TRAP(N*3*k,"Tripler "+k+" fois, c'est multiplier par "+M("3^{"+k+"}")+", pas par "+M("3 \\cdot "+k)+"."),TRAP(N*3**(T*k),"Il n'y a pas "+T*k+" triplements : un triplement dure "+T+" semaines.")],guide:[GS("Nombre de triplements : "+M(T*k+" : "+T)+" = ?",k,M(k)+"."),GS("Population : "+M(N+" \\cdot 3^{"+k+"}")+" = ?",N*3**k,M(mille(N*3**k))+".")]});},
);
V34("modexp",
()=>{const T=R.pick([3,5,8]),k=R.int(3,5);return QV("Une quantité est divisée par 2 tous les "+T+" ans. Au bout de combien d'années aura-t-elle été divisée par "+2**k+" ?",T*k,M(2**k+" = 2^{"+k+"}")+" : "+k+" périodes de "+T+" ans, soit "+T*k+" ans.",{traps:[TRAP(k,"C'est le nombre de périodes. Chaque période dure "+T+" ans.")],guide:[GS(M(2**k)+" = "+M("2^{?}")+" : nombre de périodes ?",k,M(k)+"."),GS("Durée : "+M(k+" \\cdot "+T)+" = ?",T*k,M(T*k)+" ans.")]});},
()=>{const k=R.int(3,5);return QV("Une colonie triple chaque année. Au bout de combien d'années aura-t-elle été multipliée par "+3**k+" ?",k,M("3^n = "+3**k+" = 3^{"+k+"}")+", donc "+k+" ans.",{traps:[TRAP(3**(k-1),"On cherche l'exposant n tel que "+M("3^n = "+3**k)+".")],guide:[GS(M(3**k)+" = "+M("3^{?}")+" : exposant ?",k,M(k)+" ans.")]});},
);
V("log",2,
()=>{const b=R.pick([2,5,7]),c=R.pick([40,60,75,100]);return Object.assign(QE("Résous "+M(b+"^x = "+c)+" (valeur exacte avec ln, ou au centième).",Math.log(c)/ Math.log(b),M("x = \\frac{\\ln "+c+"}{\\ln "+b+"} \\approx "+dec(r2(Math.log(c)/ Math.log(b)))),0.01,[TRAP(c/ b,"On ne divise pas "+M(c)+" par "+M(b)+" : on prend le logarithme des deux membres."),TRAP(Math.log(b)/ Math.log(c),"Tu as inversé le quotient : "+M("x = \\frac{\\ln "+c+"}{\\ln "+b+"}")+".")]),{guide:[GS(M("\\ln "+c)+" ≈ ?",Math.log(c),M(dec(r2(Math.log(c))))+".",0.01),GS(M("\\ln "+b)+" ≈ ?",Math.log(b),M(dec(r2(Math.log(b))))+".",0.01),GS("x = quotient (au centième) ?",Math.log(c)/ Math.log(b),M(dec(r2(Math.log(c)/ Math.log(b))))+".",0.01)]});},
()=>{const c=R.pick([250,40,3000,75]);return Object.assign(QE("Résous "+M("10^x = "+c)+" (valeur exacte avec log, ou au centième).",Math.log10(c),M("x = \\log "+c+" \\approx "+dec(r2(Math.log10(c)))),0.01,[TRAP(c/ 10,"On ne divise pas par 10 : x est l'exposant, "+M("x = \\log "+c)+"."),TRAP(Math.log(c),"C'est "+M("\\ln "+c)+". Avec la base 10, on utilise log.")]),{guide:[GS("x = log "+c+" (au centième) ?",Math.log10(c),M(dec(r2(Math.log10(c))))+".",0.01)]});},
);
V34("log",
()=>{const[a,b,v]=R.pick([[50,20,3],[25,4,2],[8,125,3],[200,5,3],[4,250,3]]);return QV("Calcule sans calculatrice : "+M("\\log "+a+" + \\log "+b)+".",v,M("\\log("+a+" \\cdot "+b+") = \\log "+mille(a*b)+" = "+v)+".",{traps:[TRAP(Math.log10(a+b),"Attention : "+M("\\log a + \\log b = \\log(a \\cdot b)")+", pas "+M("\\log(a + b)")+"."),TRAP(a*b,"C'est le produit. Il reste à prendre son logarithme.")],guide:[GS("Somme de log = log du produit : "+M(a+" \\cdot "+b)+" = ?",a*b,M(mille(a*b))+"."),GS(M("\\log "+mille(a*b))+" = ?",v,M(v)+".")]});},
()=>{const[a,b,v]=R.pick([[8000,8,3],[500,5,2],[300,3,2],[7000,7,3]]);return QV("Calcule sans calculatrice : "+M("\\log "+a+" - \\log "+b)+".",v,M("\\log\\frac{"+a+"}{"+b+"} = \\log "+mille(a/ b)+" = "+v)+".",{traps:[TRAP(Math.log10(a-b),"Attention : "+M("\\log a - \\log b = \\log \\frac{a}{b}")+", pas "+M("\\log(a - b)")+"."),TRAP(a/ b,"C'est le quotient. Il reste à prendre son logarithme.")],guide:[GS("Différence de log = log du quotient : "+M(a+" : "+b)+" = ?",a/ b,M(mille(a/ b))+"."),GS(M("\\log "+mille(a/ b))+" = ?",v,M(v)+".")]});},
);
V("logbase",1,
()=>{const[b,x,v,s]=R.pick([[8,2,1/ 3,"\\frac{\\ln 2}{\\ln 2^3}"],[9,27,1.5,"\\frac{\\ln 3^3}{\\ln 3^2}"],[16,8,0.75,"\\frac{\\ln 2^3}{\\ln 2^4}"],[27,9,2/ 3,"\\frac{\\ln 3^2}{\\ln 3^3}"]]);return QV("Calcule "+M("\\log_{"+b+"} "+x)+" (valeur exacte).",v,M(s+" = "+frac(Math.round(v*12),12))+".",{traps:[TRAP(1/ v,"Tu as inversé le quotient : "+M("\\log_b x = \\frac{\\ln x}{\\ln b}")+", le nombre en haut, la base en bas.")],guide:[GS("Écris "+b+" et "+x+" comme puissances de "+(b===8||b===16?2:3)+". Exposant de "+x+" ?",Math.round(Math.log(x)/ Math.log(b===8||b===16?2:3)),"."),GS("Exposant de "+b+" ?",Math.round(Math.log(b)/ Math.log(b===8||b===16?2:3)),"."),GS("Le log = quotient des exposants ?",v,M(frac(Math.round(v*12),12))+".")]});},
()=>{const[b,x,v]=R.pick([[2,32,5],[3,81,4],[5,125,3],[4,64,3]]);return QV("Calcule "+M("\\log_{"+b+"} \\frac{1}{"+x+"}")+" (valeur exacte).",-v,M("\\frac{1}{"+x+"} = "+b+"^{-"+v+"}")+", donc "+M("-"+v)+".",{traps:[TRAP(v,"Le nombre est une fraction "+M("\\frac{1}{\\ldots}")+" : son logarithme est négatif.")],guide:[GS(M(x+" = "+b+"^{?}")+" : exposant ?",v,M(v)+"."),GS("L'inverse change le signe : log ?",-v,M(-v)+".")]});},
);
V("logbase",2,
()=>{const b=R.pick([2,5,7]),x=R.pick([200,1000,50,300]);return QV("À quelle puissance faut-il élever "+b+" pour obtenir "+x+" ? Donne le résultat au centième.",Math.log(x)/ Math.log(b),M("\\frac{\\ln "+x+"}{\\ln "+b+"} \\approx "+dec(r2(Math.log(x)/ Math.log(b))))+".",{traps:[TRAP(Math.log(b)/ Math.log(x),"Tu as inversé le quotient : "+M("\\log_b x = \\frac{\\ln x}{\\ln b}")+", le nombre en haut, la base en bas."),TRAP(x/ b,"On ne divise pas les nombres, mais leurs logarithmes.")],round:0.01,guide:[GS(M("\\ln "+x)+" ≈ ?",Math.log(x),M(dec(r2(Math.log(x))))+".",0.01),GS(M("\\ln "+b)+" ≈ ?",Math.log(b),M(dec(r2(Math.log(b))))+".",0.01),GS("Quotient (au centième) ?",Math.log(x)/ Math.log(b),M(dec(r2(Math.log(x)/ Math.log(b))))+".",0.01)]});},
()=>{const b=R.pick([3,6,8]),x=R.pick([0.5,0.2,0.05]);return QV("Écris "+M("\\log_{"+b+"} "+dec(x))+" à l'aide de ln (changement de base), puis donne sa valeur au centième.",Math.log(x)/ Math.log(b),M("\\frac{\\ln "+dec(x)+"}{\\ln "+b+"} \\approx "+dec(r2(Math.log(x)/ Math.log(b))))+" (négatif : "+dec(x)+" < 1).",{traps:[TRAP(-Math.log(x)/ Math.log(b),"Attention au signe : "+M(dec(x))+" est plus petit que 1, son logarithme est négatif."),TRAP(Math.log(b)/ Math.log(x),"Tu as inversé le quotient : "+M("\\log_b x = \\frac{\\ln x}{\\ln b}")+", le nombre en haut, la base en bas.")],round:0.01,guide:[GS(M("\\ln "+dec(x))+" ≈ ? (négatif)",Math.log(x),M(dec(r2(Math.log(x))))+".",0.01),GS(M("\\ln "+b)+" ≈ ?",Math.log(b),M(dec(r2(Math.log(b))))+".",0.01),GS("Quotient (au centième) ?",Math.log(x)/ Math.log(b),M(dec(r2(Math.log(x)/ Math.log(b))))+".",0.01)]});},
);
V34("logbase",
()=>{const[a,b,e]=R.pick([[3,5,4],[2,7,3],[5,3,2],[7,2,2],[2,3,5]]);return QV("Calcule "+M("\\log_{"+a+"} "+b+" \\cdot \\log_{"+b+"} "+a**e)+" (valeur exacte).",e,M("\\frac{\\ln "+b+"}{\\ln "+a+"} \\cdot \\frac{\\ln "+a+"^{"+e+"}}{\\ln "+b+"} = "+e)+".",{traps:[TRAP(a**e,"Le logarithme est un exposant : à quelle puissance faut-il élever "+a+" pour obtenir "+a**e+" ?")],guide:[GS("Changement de base : les "+M("\\ln "+b)+" se simplifient ; il reste "+M("\\log_{"+a+"} "+a**e)+" = ?",e,M(e)+".")]});},
()=>{const[b,x,e]=R.pick([[2,9,2],[5,8,3],[7,25,2],[3,16,4]]);const base=Math.round(x**(1/ e));return QV("Calcule "+M("\\frac{\\log_{"+b+"} "+x+"}{\\log_{"+b+"} "+base+"}")+" (valeur exacte).",e,M("\\frac{\\ln "+base+"^{"+e+"}}{\\ln "+base+"} = "+e)+" (la base "+b+" ne joue aucun rôle).",{traps:[TRAP(x/ base,"Le quotient des logarithmes n'est pas le quotient des nombres : écris "+M(x)+" comme une puissance de "+M(base)+".")],guide:[GS(M(x+" = "+base+"^{?}")+" : exposant ?",e,M(e)+"."),GS("Le quotient vaut cet exposant (la base "+b+" ne joue aucun rôle) ?",e,M(e)+".")]});},
);
V("sinlaw",1,
()=>{const c=R.int(8,20),g=R.int(40,70),a=R.int(40,70);return QV("Dans le triangle ABC, c = "+c+" (côté opposé à "+M("\\gamma")+"), "+M("\\gamma = "+g+"°")+" et "+M("\\alpha = "+a+"°")+". Calcule a au centième.",(c*Math.sin(a*DEG))/ Math.sin(g*DEG),M("a = \\frac{"+c+" \\sin "+a+"°}{\\sin "+g+"°} \\approx "+dec(r2((c*Math.sin(a*DEG))/ Math.sin(g*DEG)))));},
()=>{const a=R.int(8,14),al=R.int(50,80),b=R.int(5,a-2);const be=Math.asin((b*Math.sin(al*DEG))/ a)/ DEG;return QV("Dans le triangle ABC, a = "+a+", b = "+b+" et "+M("\\alpha = "+al+"°")+". Calcule l'angle "+M("\\beta")+" (aigu) en degrés, au centième.",be,M("\\sin\\beta = \\frac{"+b+" \\sin "+al+"°}{"+a+"}")+", "+M("\\beta \\approx "+dec(r2(be))+"°")+".",{round:0.01});},
);
V("sinlaw",2,
()=>{const[b,c,a]=R.pick([[5,8,7],[3,8,7],[8,15,13],[5,21,19]]);return QV("Dans le triangle ABC, b = "+b+", c = "+c+" et "+M("\\alpha = 60°")+". Calcule a.",a,M("a^2 = "+b+"^2 + "+c+"^2 - 2 \\cdot "+b+" \\cdot "+c+" \\cdot \\cos 60° = "+(b*b+c*c-b*c)+" = "+a*a)+", donc "+M("a = "+a)+".");},
()=>{const a=R.int(4,9),b=R.int(4,9);const c=Math.sqrt(a*a+b*b+a*b);return QV("Dans le triangle ABC, a = "+a+", b = "+b+" et "+M("\\gamma = 120°")+". Calcule c au centième.",c,M("c^2 = "+a*a+" + "+b*b+" - 2 \\cdot "+a+" \\cdot "+b+" \\cos 120° = "+(a*a+b*b+a*b))+" (cos 120° = −1/2), "+M("c \\approx "+dec(r2(c))));},
);
V34("sinlaw",
()=>{const[a,b,c,g]=R.pick([[5,8,7,60],[3,8,7,60],[3,5,7,120],[5,3,7,120],[7,8,13,120]]);return QV("Un triangle a pour côtés a = "+a+", b = "+b+" et c = "+c+". Calcule l'angle "+M("\\gamma")+" (opposé à c) en degrés.",g,M("\\cos\\gamma = \\frac{"+a*a+" + "+b*b+" - "+c*c+"}{2 \\cdot "+a+" \\cdot "+b+"} = "+(g===60?"\\frac{1}{2}":"-\\frac{1}{2}"))+", donc "+M("\\gamma = "+g+"°")+".");},
()=>{const a=R.int(5,12),b=R.int(5,12),c=R.int(Math.abs(a-b)+2,a+b-2);const g=Math.acos((a*a+b*b-c*c)/(2*a*b))/ DEG;return QV("Un triangle a pour côtés a = "+a+", b = "+b+" et c = "+c+". Calcule l'angle "+M("\\gamma")+" (opposé à c) en degrés, au centième.",g,M("\\cos\\gamma = \\frac{"+(a*a+b*b-c*c)+"}{"+2*a*b+"}")+", "+M("\\gamma \\approx "+dec(r2(g))+"°")+".",{round:0.01});},
);
V("triaire",1,
()=>{const a=R.int(3,9)*2,b=R.int(3,9);return QV("Un triangle a deux côtés de "+a+" cm et "+b+" cm, qui forment un angle de 150°. Calcule son aire (en cm²).",(a*b)/ 4,M("\\frac{1}{2} \\cdot "+a+" \\cdot "+b+" \\cdot \\sin 150° = \\frac{1}{2} \\cdot "+a*b+" \\cdot \\frac{1}{2} = "+dec((a*b)/ 4))+" cm².");},
()=>{const a=R.int(4,12),b=R.int(3,9)*2;return QV("Un parallélogramme a des côtés de "+a+" cm et "+b+" cm, qui forment un angle de 30°. Calcule son aire (en cm²).",(a*b)/ 2,M(a+" \\cdot "+b+" \\cdot \\sin 30° = "+(a*b)/ 2)+" cm².");},
);
V("triaire",2,
()=>{const a=R.int(4,12),b=R.int(4,12)*2;return QV("Un triangle a deux côtés de "+a+" cm et "+b+" cm et une aire de "+(a*b)/ 4+" cm². L'angle entre ces côtés est aigu. Combien mesure-t-il (en degrés) ?",30,M("\\frac{1}{2} \\cdot "+a+" \\cdot "+b+" \\cdot \\sin\\alpha = "+(a*b)/ 4)+", donc "+M("\\sin\\alpha = \\frac{1}{2}")+" et "+M("\\alpha = 30°")+".");},
()=>{const a=R.int(5,12),b=R.int(5,12),g=R.int(35,80);return QV("Une parcelle triangulaire a deux côtés de "+a+" m et "+b+" m, qui forment un angle de "+g+"°. Calcule son aire (en m²). Arrondis au dixième.",0.5*a*b*Math.sin(g*DEG),M("\\frac{1}{2} \\cdot "+a+" \\cdot "+b+" \\cdot \\sin "+g+"° \\approx "+dec(+(0.5*a*b*Math.sin(g*DEG)).toFixed(1)))+" m².",{round:0.1});},
);
V34("triaire",
()=>{const[a,b,c]=R.pick([[3,5,7],[5,3,7],[7,8,13],[5,16,19]]);return QV("Deux randonneurs partent du même refuge dans des directions qui forment un angle de 120°. L'un parcourt "+a+" km, l'autre "+b+" km. Quelle distance les sépare (en km) ?",c,M("d^2 = "+a*a+" + "+b*b+" - 2 \\cdot "+a+" \\cdot "+b+" \\cos 120° = "+(a*a+b*b+a*b)+" = "+c*c)+", donc "+c+" km.");},
()=>{const[a,b,c]=R.pick([[8,5,7],[8,3,7],[15,8,13],[21,5,19]]);return QV("Un triangle a deux côtés de "+a+" cm et "+b+" cm, qui forment un angle de 60°. Combien mesure le troisième côté (en cm) ?",c,M("c^2 = "+a*a+" + "+b*b+" - 2 \\cdot "+a+" \\cdot "+b+" \\cdot \\frac{1}{2} = "+c*c)+", donc "+c+" cm.");},
);
V("trigcercle",1,
()=>{const[n,d,deg]=R.pick([[1,3,60],[3,4,135],[5,6,150],[2,3,120],[1,6,30],[5,4,225]]);return QV("Convertis "+M((n===1?"":n)+"\\frac{\\pi}{"+d+"}")+" radians en degrés.",deg,M((n===1?"":n)+"\\frac{\\pi}{"+d+"} = "+(n===1?"":n+" \\cdot ")+"\\frac{180°}{"+d+"} = "+deg+"°")+".");},
()=>{const[deg,s,v]=R.pick([[45,"\\frac{\\pi}{4}",Math.PI/ 4],[120,"\\frac{2\\pi}{3}",(2*Math.PI)/ 3],[270,"\\frac{3\\pi}{2}",(3*Math.PI)/ 2],[30,"\\frac{\\pi}{6}",Math.PI/ 6],[150,"\\frac{5\\pi}{6}",(5*Math.PI)/ 6]]);return QV("Convertis "+deg+"° en radians (par exemple « π/4 »).",v,M(deg+"° = "+deg+" \\cdot \\frac{\\pi}{180} = "+s));},
);
V("vabs",1,
()=>{const a=R.int(3,12),b=R.int(2,9);return QV("Sur une droite graduée, quelle est la distance entre "+M("-"+a)+" et "+M(b)+" ? (C'est "+M("|"+b+" - (-"+a+")|")+".)",a+b,M("|"+b+" + "+a+"| = "+(a+b))+".");},
()=>{let a,b;do{a=R.int(5,15);b=R.int(2,9);}while(Math.abs(a-b)<2);return QV("Calcule : "+M("|-"+a+"| - |"+b+"|"),a-b,M(a+" - "+b+" = "+(a-b))+".");},
);
V("vabs",2,
()=>{let a,b,c;do{a=R.int(2,9);b=R.int(10,20);c=R.int(2,9);}while(b-a+c===c||Math.abs(b-a+c)<2);return QV("Calcule : "+M("|"+a+" - "+b+"| + |-"+c+"|"),b-a+c,M("|-"+(b-a)+"| + "+c+" = "+(b-a)+" + "+c+" = "+(b-a+c))+".");},
()=>{let a,d;do{a=R.int(1,8);d=R.int(2,9);}while(Math.abs(a-d)<2||a-d===a);return QV("L'équation "+M("|x - "+a+"| = "+d)+" a deux solutions. Quelle est la plus petite ?",a-d,M("x - "+a+" = \\pm "+d)+" : "+M("x = "+(a+d))+" ou "+M("x = "+(a-d))+".");},
);
V34("vabs",
()=>{const a=R.int(2,3),b=R.int(3,9),c=R.int(2,5);const v=a**3-Math.abs(b-2*b)*c;return QV("Calcule : "+M("|-"+a+"|^3 - |"+b+" - "+2*b+"| \\cdot "+c),v,M(a**3+" - "+b+" \\cdot "+c+" = "+v)+".");},
()=>clean(()=>{let a,b,c;do{a=R.int(2,9);b=R.int(2,9);c=R.int(2,9);}while(Math.abs(-a*b+c)<2);return QV("Calcule : "+M("|-"+a+" \\cdot "+b+" + "+c+"| - "+a),Math.abs(-a*b+c)-a,M("|"+(-a*b+c)+"| - "+a+" = "+Math.abs(-a*b+c)+" - "+a+" = "+(Math.abs(-a*b+c)-a))+".");}),
);
V("ratden",1,
()=>clean(()=>{const[n,s]=R.pick([[2,2],[3,3],[5,5],[7,7]]),k=R.int(2,5);return QV("On écrit "+M("\\frac{"+k*s+"}{\\sqrt{"+s+"}} + \\sqrt{"+s+"}")+" sous la forme "+M("k\\sqrt{"+s+"}")+". Que vaut k ?",k+1,M("\\frac{"+k*s+"}{\\sqrt{"+s+"}} = "+k+"\\sqrt{"+s+"}")+", puis "+M("+ \\sqrt{"+s+"}")+" : "+M((k+1)+"\\sqrt{"+s+"}")+".");}),
()=>{let a,t;do{t=R.pick([2,3,5,6]);a=t*R.int(2,3);}while((a*a)%t||a*a/ t<2);return QV("Calcule "+M("\\left(\\frac{"+a+"}{\\sqrt{"+t+"}}\\right)^2")+".",(a*a)/ t,M("\\frac{"+a*a+"}{"+t+"} = "+(a*a)/ t)+" : le carré fait disparaître la racine.");},
);
V("ratden",2,
()=>clean(()=>{const s=R.pick([2,3,5]),k=R.int(3,6);return QV("On écrit "+M("\\frac{"+k*s+"}{\\sqrt{"+s+"}} - \\sqrt{"+s+"}")+" sous la forme "+M("k\\sqrt{"+s+"}")+". Que vaut k ?",k-1,M(k+"\\sqrt{"+s+"} - \\sqrt{"+s+"} = "+(k-1)+"\\sqrt{"+s+"}")+".");}),
()=>clean(()=>{const s=R.pick([2,3,5]),a=R.int(2,4),k=R.int(2,5);return QV("On écrit "+M("\\frac{"+k*a*s+"}{"+a+"\\sqrt{"+s+"}}")+" sous la forme "+M("k\\sqrt{"+s+"}")+". Que vaut k ?",k,M("\\frac{"+k*a*s+"\\sqrt{"+s+"}}{"+a+" \\cdot "+s+"} = "+k+"\\sqrt{"+s+"}")+".");}),
);
V34("ratden",
()=>clean(()=>{const[s,d]=R.pick([[6,5],[7,6],[10,9],[5,4],[3,2]]),p=R.int(2,4);return QV("On écrit "+M("\\frac{"+p*d+"}{\\sqrt{"+s+"} + 1}")+" sous la forme "+M("p(\\sqrt{"+s+"} - 1)")+". Que vaut p ?",p,"Expression conjuguée : dénominateur "+M(s+" - 1 = "+d)+", donc "+M("p = "+p*d+" : "+d+" = "+p)+".");}),
()=>clean(()=>{const[a,s]=R.pick([[3,5],[4,7],[3,7],[4,11]]),d=a*a-s,p=R.int(2,4);return QV("On écrit "+M("\\frac{"+p*d+"}{"+a+" - \\sqrt{"+s+"}}")+" sous la forme "+M("p("+a+" + \\sqrt{"+s+"})")+". Que vaut p ?",p,"Dénominateur après conjugaison : "+M(a*a+" - "+s+" = "+d)+" ; "+M("p = "+p*d+" : "+d+" = "+p)+".");}),
);
V("statfreq",1,
()=>{const n=R.pick([20,25,40,50]);let k;do k=R.int(2,n-2);while((k*100)%n);return QV("Sur "+n+" réponses, "+k+" sont « oui ». Quelle est la fréquence de « oui », en pour cent ?",(k*100)/ n,M("\\frac{"+k+"}{"+n+"} = "+dec(k/ n)+" = "+(k*100)/ n+" \\%")+".");},
()=>{const n=R.pick([40,60,80,120]),p=R.pick([15,25,30,35,45]);return QV("Dans un sondage auprès de "+n+" personnes, "+p+" % ont répondu « oui ». Combien de personnes ont répondu « oui » ?",(n*p)/ 100,M("\\frac{"+p+"}{100} \\cdot "+n+" = "+(n*p)/ 100)+".");},
);
V34("statfreq",
()=>{let n,a;do{n=R.pick([20,24,30,36,40]);a=R.pick([36,45,60,72,90,120]);}while((a*n)%360||(a*n)/ 360<2);return QV("Dans un diagramme circulaire représentant "+n+" personnes, un secteur mesure "+a+"°. Combien de personnes représente-t-il ?",(a*n)/ 360,M("\\frac{"+a+"}{360} \\cdot "+n+" = "+(a*n)/ 360)+".");},
()=>{const p=R.pick([15,35,45,55,65]);return QV("Une modalité a une fréquence de "+p+" %. Quel est l'angle de son secteur dans un diagramme circulaire (en degrés) ?",(p*360)/ 100,M("\\frac{"+p+"}{100} \\cdot 360° = "+(p*360)/ 100+"°")+".");},
);
V("quartiles",1,
()=>{const m=R.int(5,20),e=R.int(10,40);return QV("L'étendue d'une série vaut "+e+" et sa plus petite valeur "+m+". Quelle est sa plus grande valeur ?",m+e,M(m+" + "+e+" = "+(m+e))+".");},
()=>{const mi=R.int(1,8),ma=R.int(10,22);return QV("Pendant une semaine, la température minimale relevée a été de "+M("-"+mi)+" °C et la maximale de "+ma+" °C. Quelle est l'étendue des températures (en °C) ?",ma+mi,M(ma+" - (-"+mi+") = "+(ma+mi))+" °C.");},
);
V("quartiles",2,
()=>clean(()=>{const s=Array.from({length:7},()=>R.int(2,40));const t=s.slice().sort((a,b)=>a-b);return QV("Quelle est la médiane de la série "+s.join("   ")+" ?",t[3],"Série triée : "+t.join("   ")+". Effectif impair : la 4e valeur, "+t[3]+".");}),
()=>{const t=Array.from({length:6},()=>R.int(2,30)).sort((a,b)=>a-b);if((t[2]+t[3])%2)t[3]++;return QV("Une série triée de 6 valeurs : "+t.join("   ")+". Quelle est sa médiane ?",(t[2]+t[3])/ 2,"Effectif pair : "+M("\\frac{"+t[2]+" + "+t[3]+"}{2} = "+(t[2]+t[3])/ 2)+".");},
);
V34("quartiles",
()=>{const t=Array.from({length:7},()=>R.int(2,50)).sort((a,b)=>a-b);if(t[5]===t[1])t[5]+=3;return QV("Série triée de 7 valeurs : "+t.join("   ")+". Calcule l'écart interquartile "+M("Q_3 - Q_1")+".",t[5]-t[1],"Médiane : 4e valeur. "+M("Q_1")+" : médiane des 3 premières, "+t[1]+". "+M("Q_3")+" : médiane des 3 dernières, "+t[5]+". Écart : "+(t[5]-t[1])+".");},
()=>{const q1=R.int(5,20),q3=q1+R.int(6,20);return QV("Dans un diagramme en boîte, la boîte va de "+q1+" à "+q3+". Quel est l'écart interquartile ?",q3-q1,"La boîte va de "+M("Q_1")+" à "+M("Q_3")+" : "+M(q3+" - "+q1+" = "+(q3-q1))+".");},
);


