
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));


const nature10=()=>{for(let k=0;k<40;k++){const A=[R.nz(-4,4),R.nz(-4,4)],u=[R.nz(-4,4),R.nz(-4,4)],t=pk([0,1,2]);
const v=t===0?[-u[1],u[0]]:t===1?[u[1],u[0]]:[u[0]+ri(1,2),u[1]-ri(1,2)];
const B=[A[0]+u[0],A[1]+u[1]],C=[A[0]+v[0],A[1]+v[1]],d2=(P,Q)=>(P[0]-Q[0])**2+(P[1]-Q[1])**2,ab=d2(A,B),ac=d2(A,C),bc=d2(B,C);
if(!ab||!ac||!bc||[A,B,C].some((P)=>Math.abs(P[0])>7||Math.abs(P[1])>7))continue;
const rect=ab+ac===bc,iso=ab===ac;if(t===0&&(!rect||iso))continue;if(t===1&&(!iso||rect))continue;if(t===2&&(iso||rect||ab+bc===ac||ac+bc===ab||ab===bc||ac===bc))continue;
return choose("Dans un repère orthonormé, on donne "+M("A("+A.join(" \\,;\\, ")+")")+", "+M("B("+B.join(" \\,;\\, ")+")")+" et "+M("C("+C.join(" \\,;\\, ")+")")+". Le triangle "+M("ABC")+" est…",[["rectangle en A",t===0],["isocèle en A (et pas rectangle)",t===1],["ni rectangle ni isocèle",t===2]],M("AB^2 = "+ab)+", "+M("AC^2 = "+ac)+", "+M("BC^2 = "+bc)+(t===0?" : "+M(ab+" + "+ac+" = "+bc)+", rectangle en A (réciproque de Pythagore).":t===1?" : AB = AC, isocèle en A.":" : aucune égalité."),"nature10");}
return null;};
own("cart",{1:[old("cart",1,["cart-n1-*","v27-phare"]),old("cart",1,["cart-n2-*"]),old("cart",1,["v27-cart-inv"]),old("cart",2,["parallelogramme"])],
2:[old("cart",2,["parallelogramme"]),old("cart",2,["partage"]),old("cart",2,["symetrique"]),old("cart",1,["v27-phare","cart-n1-*"]),nature10],
3:[old("cart",3,["equidistant"]),nature10,old("cart",2,["partage"]),old("cart",2,["symetrique"]),old("cart",2,["parallelogramme"])]},
[["Distance entre deux points ; nature d'un triangle",["cart-n1-*","v27-phare","equidistant","nature10"]],["Milieu d'un segment, symétrique",["cart-n2-*","v27-cart-inv","symetrique"]],["Problèmes (parallélogramme, partage)",["parallelogramme","partage"]]],
["Distance AB, milieu, extrémité connaissant le milieu, quatrième sommet","Parallélogramme, partage d'un segment, symétrique, distance, nature d'un triangle","Point équidistant sur un axe, nature d'un triangle, partage, symétrique"]);

const deuxPts10=(lv)=>()=>{const m=lv===1?R.nz(-3,3):pk([-2,-1,1,2])/ pk([2,3]),x1=ri(-4,1),x2=x1+(lv===1?ri(1,4):pk([2,3,6])),p=R.nz(-5,5),y1=r6(m*x1+p),y2=r6(m*x2+p);if(!Number.isInteger(y1)||!Number.isInteger(y2))return null;const t=pk([0,1]);
return(t?VF:V)("La droite "+M("(AB)")+" passe par "+M("A("+x1+" \\,;\\, "+y1+")")+" et "+M("B("+x2+" \\,;\\, "+y2+")")+". Son équation réduite est "+M("y = mx + p")+". Que vaut "+M(t?"m":"p")+" ?"+(t?" (fraction acceptée)":""),t?m:p,M("m = \\frac{"+y2+" - "+NP(y1)+"}{"+x2+" - "+NP(x1)+"} = "+FrS(y2-y1,x2-x1))+", puis "+M("p = y_A - m x_A = "+N(p))+".","deux-points10",[GR("Pente m ?",m,M(FrS(y2-y1,x2-x1))+".")],[TR(r6(1/ m),"m = (différence des y) ÷ (différence des x).")]);};
const penteLue10=(lv)=>()=>{const a=R.nz(-6,6),b=R.nz(-5,5),c=R.nz(-9,9);if(b===1)return null;
return VF("Quelle est la pente de la droite d'équation cartésienne "+M(a+"x"+sg(b)+"y"+sg(c)+" = 0")+" ? (fraction acceptée)",-a/ b,"On isole "+M("y")+" : "+M((b===1?"":b===-1?"-":b)+"y = "+-a+"x"+sg(-c))+", donc "+M("y = "+FrS(-a,b)+"x"+(c?" + "+FrS(-c,b):""))+" : pente "+M(FrS(-a,b))+".","pente-lue10",[],[TR(a/ b,"Attention au signe : on passe ax de l'autre côté."),TR(-b/ a,"La pente est \\(-\\frac{a}{b}\\).")]);};
const paraSec10=(lv)=>()=>{const m=R.nz(-4,4),p=R.nz(-6,6),k=pk([2,3,-2]),para=pk([true,false]),m2=para?m:m+R.nz(-2,2),q=R.nz(-6,6);if(m2===0)return null;

const A=k*m2,B=-k,C=k*q;
return choose("Les droites "+M("d_1 : y = "+(m===1?"":m===-1?"-":m)+"x"+sg(p))+" et "+M("d_2 : "+A+"x"+sg(B)+"y"+sg(C)+" = 0")+" sont…",[["parallèles",para],["sécantes",!para]],"On écrit "+M("d_2")+" sous forme réduite : "+M("y = "+m2+"x"+sg(q))+". Pentes "+m+" et "+m2+" : "+(para?"égales, les droites sont parallèles.":"différentes, les droites sont sécantes."),"para-secantes10");};
const aligne10=(lv)=>()=>{const m=R.nz(-3,3),p=R.nz(-5,5),xs=sh([-3,-2,-1,0,1,2,3,4]).slice(0,3),ok=pk([true,false]),ys=xs.map((x,i)=>m*x+p+(!ok&&i===2?R.nz(-2,2):0));
return choose("Les points "+M("A("+xs[0]+" \\,;\\, "+ys[0]+")")+", "+M("B("+xs[1]+" \\,;\\, "+ys[1]+")")+" et "+M("C("+xs[2]+" \\,;\\, "+ys[2]+")")+" sont-ils alignés ?",[["Oui",ok],["Non",!ok]],"La droite "+M("(AB)")+" a pour équation "+M("y = "+m+"x"+sg(p))+" ; pour "+M("x = "+xs[2])+", "+M("y = "+(m*xs[2]+p))+(ok?" : C est sur (AB), les points sont alignés.":" ≠ "+ys[2]+" : C n'est pas sur (AB)."),"aligne10");};
own("droites",{1:[old("droites",1,["vecteur-directeur"]),old("droites",1,["cartesienne-reduite"]),deuxPts10(1),paraSec10(1)],
2:[old("droites",2,["parallele"]),deuxPts10(2),aligne10(2),penteLue10(2),paraSec10(2)],
3:[old("droites",3,["bougie","taxi"]),old("droites",3,["point-sur-droite"]),aligne10(3),penteLue10(3),deuxPts10(2)]},
[["Équation réduite ; pente",["cartesienne-reduite","parallele","pente-lue10"]],["Équation à partir de deux points, d'un point et d'un vecteur directeur",["vecteur-directeur","deux-points10","point-sur-droite"]],["Droites parallèles ou sécantes ; points alignés",["para-secantes10","aligne10"]],["Modéliser par une droite",["bougie","taxi"]]],
["Vecteur directeur, cartésienne → réduite, droite par deux points, parallèles ou sécantes","Parallèle par un point, pente fractionnaire, points alignés, pente d'une équation cartésienne","Bougie, taxi, point d'une droite, alignement, pente"]);
own("droitesinter",{1:[old("droitesinter",1,["horizontale"]),old("droitesinter",1,["axe-x","axe-y"]),old("droitesinter",1,["egaliser"]),old("droitesinter",2,["offres-sport"])],
2:[old("droitesinter",2,["deux-points-inter"]),old("droitesinter",2,["offres-sport"]),old("droitesinter",2,["offres-location"]),old("droitesinter",1,["egaliser"]),old("droitesinter",1,["axe-x","axe-y"])],
3:[old("droitesinter",3,["rencontre"]),old("droitesinter",3,["aire-triangle"]),old("droitesinter",2,["deux-points-inter"]),old("droitesinter",2,["offres-location"])]},
[["Intersection avec un axe ou une horizontale",["horizontale","axe-x","axe-y"]],["Intersection de deux droites (équations réduites)",["egaliser","deux-points-inter"]],["Problèmes (offres, rencontres)",["offres-sport","offres-location","rencontre"]],["Aire d'un triangle formé par des droites",["aire-triangle"]]],
["Intersection avec y = −5, avec les axes, de deux droites, deux offres","Droite par deux points coupée, offres de sport et de location","Rencontre de deux cyclistes, aire d'un triangle, deux offres"]);


const VEC=(s)=>"\\overrightarrow{"+s+"}";
const paraFig=(L)=>{const P=[[40,130],[210,130],[270,40],[100,40]];
return'<svg class="fig" viewBox="0 0 310 160" role="img" aria-label="parallélogramme '+L.join("")+'"><polygon points="'+P.map((p)=>p.join(",")).join(" ")+'" class="f-line"/>'+P.map((p,i)=>'<text x="'+(p[0]+(i===0||i===3?-12:12))+'" y="'+(p[1]+(i<2?18:-6))+'" class="f-txt" text-anchor="middle" font-size="15">'+L[i]+"</text>").join("")+"</svg>";};
const sommeOrig=()=>{const L=pk([["A","B","C","D"],["E","F","G","H"],["M","N","P","Q"],["R","S","T","U"]]),i=ri(0,3),X=L[i],Y=L[(i+1)%4],W=L[(i+2)%4],Z=L[(i+3)%4];
const q=choose(M(L.join(""))+" est un parallélogramme (sommets dans cet ordre). Quel vecteur est égal à "+M(VEC(X+Y)+" + "+VEC(X+Z))+" ?",sh([[M(VEC(X+W)),true],[M(VEC(Y+Z)),false,"C'est l'autre diagonale (une différence de vecteurs, pas leur somme)."],[M(VEC(W+X)),false,"Bonne diagonale, mais le sens est inversé : la somme part de "+X+"."],[M(VEC(Z+Y)),false,"La somme de deux vecteurs de même origine "+X+" part de "+X+"."]]),
"Règle du parallélogramme : la somme de deux vecteurs de même origine "+M(X)+" est la diagonale issue de "+M(X)+" : "+M(VEC(X+Y)+" + "+VEC(X+Z)+" = "+VEC(X+W))+".","somme-meme-origine");
return Object.assign(q,{fig:paraFig(L),guide:[GR("Le vecteur somme part-il de "+M(X)+" (1) ou d'un autre sommet (0) ?",1,"De "+M(X)+" : l'origine commune.")]});};
const sommePoint=()=>{const A=[ri(-4,3),ri(-4,3)],u=[ri(-3,5),ri(-3,5)],v=[ri(-4,4),ri(1,5)];if(!A[0]||!A[1]||u[0]*v[1]-u[1]*v[0]===0||(!u[0]&&!u[1]))return null;
const B=[A[0]+u[0],A[1]+u[1]],C=[A[0]+v[0],A[1]+v[1]],E=[A[0]+u[0]+v[0],A[1]+u[1]+v[1]],pt=(P)=>"("+P[0]+" \\,;\\, "+P[1]+")";
const GPv=(ask,vals,sol)=>({ask,spec:{kind:"pair",values:vals},sol}),TPv=(vals,m)=>({spec:{kind:"pair",values:vals},m});
const col=(w)=>"\\begin{pmatrix} "+w[0]+" \\\\ "+w[1]+" \\end{pmatrix}",w=[u[0]+v[0],u[1]+v[1]];
return TRX.QP("Dans un repère, "+M("A"+pt(A))+", "+M("B"+pt(B))+" et "+M("C"+pt(C))+". On construit le point "+M("E")+" tel que "+M(VEC("AE")+" = "+VEC("AB")+" + "+VEC("AC"))+" (règle du parallélogramme : "+M("ABEC")+" est un parallélogramme). Quelles sont les coordonnées de "+M("E")+" ? Réponds « x ; y ».",E,
M(VEC("AB")+col(u))+", "+M(VEC("AC")+col(v))+", donc "+M(VEC("AE")+col(w))+" et "+M("E"+pt(E))+".",
{ctx:"somme-point",guide:[GPv("Coordonnées de "+M(VEC("AB"))+" ?",u,M(pt(u))+"."),GPv("Coordonnées de "+M(VEC("AB")+" + "+VEC("AC"))+" ?",w,M(pt(w))+"."),GPv("On part de "+M("A")+" : coordonnées de "+M("E")+" ?",E,M(pt(E))+".")],
traps:[TPv(w,"Ce sont les coordonnées du vecteur AE ; ajoute celles de A pour obtenir le point E."),TPv([B[0]+C[0],B[1]+C[1]],"On n'additionne pas les coordonnées de B et de C : \\(E = A + \\overrightarrow{AB} + \\overrightarrow{AC}\\).")]});};
own("vect3e",{1:[old("vect3e",1,["ab"]),old("vect3e",1,["lire"]),old("vect3e",1,["chasles"]),old("vect3e",2,["parallelogramme"]),sommeOrig],
2:[old("vect3e",2,["parallelogramme"]),old("vect3e",2,["point-image"]),old("vect3e",2,["combinaison"]),old("vect3e",2,["norme"]),sommePoint,sommeOrig],
3:[old("vect3e",3,["parametre"]),old("vect3e",3,["determinant"]),old("vect3e",3,["alignement"]),old("vect3e",2,["combinaison"]),old("vect3e",2,["parallelogramme"])]},
[["Coordonnées d'un vecteur (lecture, AB, norme)",["ab","lire","norme"]],["Somme, produit par un réel, Chasles",["chasles","combinaison","point-image","somme-meme-origine","somme-point"]],["Parallélogramme",["parallelogramme"]],["Colinéarité : déterminant, alignement, parallélisme",["determinant","alignement","parametre"]]],
["Coordonnées de AB, lecture sur le quadrillage, Chasles, parallélogramme","Quatrième sommet, translation d'un point, 2u − 3v, norme","Colinéarité avec un paramètre, déterminant, alignement"]);
Object.assign(FRCH10,{nature10,deuxPts10,penteLue10,paraSec10,aligne10});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

