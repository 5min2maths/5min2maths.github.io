
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));
const plNormalLu=()=>{const n=rvec(),d=R.nz(-9,9);if(n.some((x)=>Math.abs(x)===Math.abs(d)))return null;
const k=pk([1,2,-1,3]),good=n.map((x)=>k*x),wrong=[[n[0],n[1],d],[n[1],n[2],n[0]],n.map((x,i)=>(i===0?-x:x))];
if(wrong.some((w)=>colin3(w,n)||w.every((x)=>!x))||new Set(wrong.map(String)).size<3)return null;
const opts=sh([[M(V3c(good)),true],[M(V3c(wrong[0])),false,"Les coordonnées d'un vecteur normal sont les coefficients de x, y et z ; le terme constant n'en fait pas partie."],[M(V3c(wrong[1])),false,"Respecte l'ordre : coefficient de x, puis de y, puis de z."],[M(V3c(wrong[2])),false,"Attention au signe de chaque coefficient."]]);
return choose("Le plan "+M("\\mathcal{P}")+" a pour équation "+M(plE(n,d))+". Lequel de ces vecteurs est normal à "+M("\\mathcal{P}")+" ?",opts,
"Le plan d'équation "+M("\\(ax + by + cz + d = 0\\)")+" a pour vecteur normal "+M("\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}")+" : ici "+M(V3c(n))+". Tout vecteur colinéaire non nul convient"+(k===1?"":" : "+M(V3c(good)+" = "+N(k)+" \\times "+V3c(n)))+".","normal-lu",
[GR("Coefficient de "+M("z")+" dans l'équation (troisième coordonnée d'un vecteur normal) ?",n[2],M(N(n[2]))+".")]);};

const plOrthoDroite=()=>{const u=rvec(),B=rpt(),A=rpt(),d=-dot3(u,A);if(!d||Math.abs(d)>40||!hid(d,[...u,...B,...A]))return null;
return V("La droite "+M("\\Delta")+" a pour représentation paramétrique "+M(parD(B,u))+" ("+M("t \\in \\mathbb{R}")+"). Le plan "+M("\\mathcal{P}")+" passe par "+M("A"+P3(A))+" et est orthogonal à "+M("\\Delta")+". Une équation de "+M("\\mathcal{P}")+" s'écrit "+M(plE(u,0).replace(" = 0","")+" + d = 0")+". Que vaut "+M("d")+" ?",d,
"Un vecteur directeur de "+M("\\Delta")+" (coefficients de "+M("t")+") est normal à "+M("\\mathcal{P}")+" : "+M("\\vec{n}"+V3c(u))+". "+M("A \\in \\mathcal{P}")+" : "+M(u.map((c,i)=>NP(c)+" \\times "+NP(A[i])).join(" + ")+" + d = 0")+", donc "+M("d = "+N(d))+".","orthogonal-droite",
[GP("Vecteur directeur de "+M("\\Delta")+" (coefficients de t), réponds « a ; b ; c » ?",u,M(V3c(u))+"."),GR(M(u.map((c,i)=>NP(c)+" \\times "+NP(A[i])).join(" + "))+" = ?",-d,M(N(-d))+"."),GR(M("d")+" ?",d,M("d = "+N(d))+".")],
[TR(-d,"d est l'opposé de \\(a·x_A + b·y_A + c·z_A\\)."),TR(-dot3(u,B),"Le plan passe par A, pas par le point de la droite."),TR(dot3(u,A),"\\(a·x_A + b·y_A + c·z_A + d = 0\\) : d change de signe.")]);};

const plPerp=()=>{const n1=rvec(),j=ri(0,2),oth=[0,1,2].filter((i)=>i!==j);if(!n1[j])return null;
const n2=[0,0,0];oth.forEach((i)=>(n2[i]=R.nz(-4,4)));const s=n1[oth[0]]*n2[oth[0]]+n1[oth[1]]*n2[oth[1]],m=-s/ n1[j];if(!Number.isInteger(m)||!m||Math.abs(m)>12||!s)return null;n2[j]=m;
const d1=R.nz(-8,8),d2=R.nz(-8,8),L=["x","y","z"];if(!hid(m,[...n1,...oth.map((i)=>n2[i]),d1,d2]))return null;
let e2="";[0,1,2].forEach((i)=>{const t=i===j?"m"+L[i]:(Math.abs(n2[i])===1?"":N(Math.abs(n2[i])))+L[i];e2+=i===j?(e2?" + ":"")+t:e2?(n2[i]<0?" - ":" + ")+t:(n2[i]<0?"-":"")+t;});e2+=(d2<0?" - ":" + ")+N(Math.abs(d2))+" = 0";
const n2t="\\begin{pmatrix} "+[0,1,2].map((i)=>(i===j?"m":N(n2[i]))).join(" \\\\ ")+" \\end{pmatrix}",cj=n1[j]===1?" + m":n1[j]===-1?" - m":(n1[j]<0?" - ":" + ")+N(Math.abs(n1[j]))+"m";
return V("Les plans "+M("\\mathcal{P}_1 : "+plE(n1,d1))+" et "+M("\\mathcal{P}_2 : "+e2)+" sont perpendiculaires. Que vaut "+M("m")+" ?",m,
"Deux plans sont perpendiculaires quand leurs vecteurs normaux sont orthogonaux : "+M("\\vec{n_1}"+V3c(n1))+", "+M("\\vec{n_2}"+n2t)+". "+M("\\vec{n_1} \\cdot \\vec{n_2} = "+N(s)+cj+" = 0")+", donc "+M("m = "+N(m))+".","plans-perpendiculaires",
[GR("Partie connue de "+M("\\vec{n_1} \\cdot \\vec{n_2}")+" (sans le terme en m) ?",s,M(N(s))+"."),GR(M("m")+" ?",m,M("m = "+N(m))+".")],
[TR(-m,"Attention au signe : "+N(n1[j])+"m = "+N(-s)+"."),TR(s,"Il reste à isoler m : le produit scalaire des vecteurs normaux doit être nul.")]);};

const plMediateur=()=>{const A=rpt(),w=rvec().map((x)=>2*x),B=add3(A,w,1),I=add3(A,w,0.5),d=-dot3(w,I);if(B.some((x)=>Math.abs(x)>9)||!d||!hid(d,[...A,...B,...w]))return null;
const ctx=pk([["",""],["Deux antennes sont placées en "," (unités en km). Les points de l'espace à égale distance des deux antennes forment un plan. "]]);
return V((ctx[0]?ctx[0]+M("A"+P3(A))+" et "+M("B"+P3(B))+ctx[1]:"Soient "+M("A"+P3(A))+" et "+M("B"+P3(B))+". ")+"Le plan médiateur de "+M("[AB]")+" admet une équation de la forme "+M(plE(w,0).replace(" = 0","")+" + d = 0")+". Que vaut "+M("d")+" ?",d,
"Le plan médiateur de "+M("[AB]")+" passe par le milieu "+M("I"+P3(I))+" et a pour vecteur normal "+M("\\overrightarrow{AB}"+V3c(w))+". "+M("I")+" vérifie l'équation : "+M(w.map((c,i)=>NP(c)+" \\times "+NP(I[i])).join(" + ")+" + d = 0")+", donc "+M("d = "+N(d))+".",ctx[0]?"mediateur-antennes":"mediateur",
[GP("Coordonnées du milieu "+M("I")+" de "+M("[AB]")+" (« x ; y ; z ») ?",I,M(P3(I))+"."),GR(M("d")+" ?",d,M("d = "+N(d))+".")],
[TR(-dot3(w,A),"Le plan médiateur passe par le milieu de [AB], pas par A."),TR(-dot3(w,B),"Le plan médiateur passe par le milieu de [AB], pas par B."),TR(-d,"d est l'opposé de \\(a·x_I + b·y_I + c·z_I\\).")]);};

const prSetup0=()=>{const[a,b,c,nn]=pk(NNORM),e=pk([1,-1]),p=sh([0,1,2]),n=p.map((i)=>e*[a,b,c][i]),H=rpt(),t=pk([-2,-1,1,2]),A=add3(H,n,-t),d=-dot3(n,H);
if(A.some((x)=>Math.abs(x)>14)||!d)return null;return{n,nn,H,t,A,d};};
const prS=()=>{for(let k=0;k<80;k++){const S=prSetup0();if(S)return S;}return null;};
const prDonne=()=>{const S=prS();if(!S)return null;const{n,nn,H,t,A,d}=S,L=Math.abs(t)*nn;if(!hid(L,[...A,...H,...n,d]))return null;
return V("Le point "+M("H"+P3(H))+" est le projeté orthogonal du point "+M("A"+P3(A))+" sur le plan "+M("\\mathcal{P} : "+plE(n,d))+". Quelle est la distance du point "+M("A")+" au plan "+M("\\mathcal{P}")+" ?",L,
"La distance de "+M("A")+" au plan est la distance "+M("AH")+" (le projeté orthogonal est le point du plan le plus proche de A) : "+M("\\overrightarrow{AH}"+V3c(n.map((x)=>t*x)))+", "+M("AH = \\sqrt{"+n.map((x)=>NP(t*x)+"^2").join(" + ")+"} = \\sqrt{"+L*L+"} = "+L)+".","projete-donne",
[GP("Coordonnées de "+M("\\overrightarrow{AH}")+" (« a ; b ; c ») ?",n.map((x)=>t*x),M(V3c(n.map((x)=>t*x)))+"."),GR(M("AH")+" ?",L,M(L)+".")],
[TR(L*L,"N'oublie pas la racine carrée."),TR(Math.sqrt(dot3(A,A)),"C'est la distance OA ; on cherche AH."),TR(Math.abs(t*(n[0]+n[1]+n[2])),"La norme d'un vecteur est \\(\\sqrt{a^2 + b^2 + c^2}\\), pas la somme des coordonnées.")]);};
const prT=()=>{const[a0,b0,c0]=pk(NNORM.filter((x)=>x[3]===3)),e=pk([1,-1]),p=sh([0,1,2]),n=p.map((i)=>e*[a0,b0,c0][i]),nn=3,A=rpt(),t=pk([-5,-4,-2,-1,1,2,4,5])/ 3,s=-9*t,d=s-dot3(n,A);
if(!d||Math.abs(d)>40)return null;
return VF("Soit le plan "+M("\\mathcal{P} : "+plE(n,d))+" et le point "+M("A"+P3(A))+". La droite passant par "+M("A")+" et orthogonale à "+M("\\mathcal{P}")+" a pour représentation paramétrique "+M(parD(A,n))+". Pour quelle valeur de "+M("t")+" coupe-t-elle le plan "+M("\\mathcal{P}")+" ? (fraction acceptée)",t,
"On remplace "+M("x, y, z")+" dans l'équation de "+M("\\mathcal{P}")+" : "+M(N(s)+(nn*nn===1?" + t":" + "+nn*nn+"t")+" = 0")+" (car "+M(n.map((x)=>NP(x)+"^2").join(" + ")+" = "+nn*nn)+"), donc "+M("t = "+FT(t))+".","projete-t",
[GR("Coefficient de "+M("t")+" après remplacement ("+M("a^2 + b^2 + c^2")+") ?",nn*nn,M(nn*nn)+"."),GR("Terme constant après remplacement (on remplace A dans le membre de gauche) ?",s,M(N(s))+"."),GR(M("t")+" ?",t,M("t = "+FT(t))+".")],
[TR(-t,"Attention au signe : "+nn*nn+"t = "+N(-s)+"."),TR(r6(-s/ nn),"Le coefficient de t est a² + b² + c² = "+nn*nn+", pas la norme."),TR(-s,"Divise par le coefficient de t.")]);};
const prH=()=>{const S=prS();if(!S)return null;const{n,nn,H,t,A,d}=S,s=dot3(n,A)+d;
return VP("Détermine les coordonnées du projeté orthogonal "+M("H")+" du point "+M("A"+P3(A))+" sur le plan "+M("\\mathcal{P} : "+plE(n,d))+". Réponds « x ; y ; z ».",H,
"La droite orthogonale à "+M("\\mathcal{P}")+" passant par "+M("A")+" est dirigée par "+M("\\vec{n}"+V3c(n))+" : "+M(parD(A,n))+". Dans l'équation de "+M("\\mathcal{P}")+" : "+M(N(s)+" + "+nn*nn+"t = 0")+", "+M("t = "+N(t))+", d'où "+M("H"+P3(H))+".","projete-H",
[GP("Vecteur normal "+M("\\vec{n}")+" de "+M("\\mathcal{P}")+" (« a ; b ; c ») ?",n,M(V3c(n))+"."),GR("Valeur de "+M("t")+" pour laquelle "+M("A + t\\vec{n}")+" est dans "+M("\\mathcal{P}")+" ?",t,M("t = "+N(t))+"."),GP(M("H")+" (« x ; y ; z ») ?",H,M(P3(H))+".")],
[TP(add3(A,n,-t),"Le signe de t compte : vérifie que H est bien dans le plan."),TP(add3(A,n,1),"t n'est pas forcément 1 : on le trouve en remplaçant dans l'équation du plan.")]);};
const prDist=()=>{const S=prS();if(!S)return null;const{n,nn,H,t,A,d}=S,s=dot3(n,A)+d,L=Math.abs(t)*nn;if(!hid(L,[...A,...n,d]))return null;
const ctx=pk([["","plan"],["Un drone est au point "+M("A"+P3(A))+" (unités en m) au-dessus d'une pente modélisée par le plan "+M("\\mathcal{P} : "+plE(n,d))+". ","drone"],["Une lampe est fixée au point "+M("A"+P3(A))+" (unités en dm) face à un panneau incliné contenu dans le plan "+M("\\mathcal{P} : "+plE(n,d))+". ","lampe"]]);
return V((ctx[0]||"Soit le point "+M("A"+P3(A))+" et le plan "+M("\\mathcal{P} : "+plE(n,d))+". ")+"En passant par le projeté orthogonal "+M("H")+" de "+M("A")+" sur "+M("\\mathcal{P}")+", calcule la distance "+(ctx[0]?"entre "+M("A")+" et le plan":"du point "+M("A")+" au plan "+M("\\mathcal{P}"))+".",L,
"Droite orthogonale au plan passant par "+M("A")+" : "+M(parD(A,n))+". Dans l'équation : "+M(N(s)+" + "+nn*nn+"t = 0")+", "+M("t = "+N(t))+", "+M("H"+P3(H))+". "+M("AH = |t| \\times \\|\\vec{n}\\| = "+Math.abs(t)+" \\times "+nn+" = "+L)+".","projete-distance-"+ctx[1],
[GR("Valeur de "+M("t")+" pour laquelle "+M("A + t\\vec{n}")+" est dans "+M("\\mathcal{P}")+" ?",t,M("t = "+N(t))+"."),GP("Projeté "+M("H")+" (« x ; y ; z ») ?",H,M(P3(H))+"."),GR("Distance "+M("AH")+" ?",L,M(L)+".")],
[TR(L*L,"N'oublie pas la racine carrée : AH² = "+L*L+"."),TR(Math.abs(t),"La distance est |t| × ‖n‖, pas |t| seul."),TR(Math.abs(s),"Il faut d'abord trouver H (valeur de t), puis calculer AH.")]);};

const prTetra=()=>{const S=prS();if(!S)return null;const{n,nn,H,t,A,d}=S,L=Math.abs(t)*nn,B=3*ri(2,8),V0=(B*L)/ 3,s=dot3(n,A)+d;if(!hid(V0,[...A,...n,d,B]))return null;
return V("Le triangle "+M("BCD")+" est contenu dans le plan "+M("\\mathcal{P} : "+plE(n,d))+" et a pour aire "+M(B)+". On donne "+M("A"+P3(A))+". Calcule le volume du tétraèdre "+M("ABCD")+" (la hauteur issue de A est AH, avec H le projeté orthogonal de A sur "+M("\\mathcal{P}")+").",V0,
"Droite passant par "+M("A")+" de vecteur directeur "+M("\\vec{n}"+V3c(n))+" : dans l'équation de "+M("\\mathcal{P}")+", "+M(N(s)+" + "+nn*nn+"t = 0")+", "+M("t = "+N(t))+", "+M("H"+P3(H))+", "+M("AH = "+L)+". "+M("V = \\frac{1}{3} \\times "+B+" \\times "+L+" = "+N(V0))+".","tetraedre-projete",
[GR("Valeur de "+M("t")+" (projeté) ?",t,M("t = "+N(t))+"."),GR("Hauteur "+M("AH")+" ?",L,M(L)+"."),GR("Volume ?",V0,M(N(V0))+".")],
[TR(B*L,"Volume d'un tétraèdre (pyramide) : aire de la base × hauteur ÷ 3."),TR((B*L)/ 2,"On divise par 3, pas par 2."),TR((B*L*L)/ 3,"La hauteur est AH = "+L+", pas AH².")]);};


(function(){const DF=frDefis(12);
DF.PX("distances",()=>{const S=prS();if(!S)return null;const{n,nn,H,t,A,d}=S,s0=dot3(n,A)+d,L=Math.abs(t)*nn;
const C=pk([["Une antenne est fixée au point "+M("A"+P3(A))+" (unités en m) au-dessus d'un toit plat incliné contenu dans le plan "+M("\\mathcal{P} : "+plE(n,d))+".","antenne","longueur du plus court câble reliant A au toit (m)"],
["Dans un repère orthonormé, on donne le point "+M("A"+P3(A))+" et le plan "+M("\\mathcal{P} : "+plE(n,d))+".","repere","rayon de la sphère de centre A tangente au plan "+M("\\mathcal{P}")],
["Une caméra est au point "+M("A"+P3(A))+" (unités en m) face à un mur incliné contenu dans le plan "+M("\\mathcal{P} : "+plE(n,d))+".","camera","distance entre la caméra et le mur (m)"]]);
return DF.PB("projete-"+C[1],C[0]+" On note "+M("H")+" le projeté orthogonal de "+M("A")+" sur "+M("\\mathcal{P}")+".",
[["a) Valeur de "+M("t")+" pour laquelle le point "+M("A + t\\vec{n}")+" est dans "+M("\\mathcal{P}")+" ("+M("\\vec{n}")+" vecteur normal lu sur l'équation)",t],["b) Cote (z) du point "+M("H"),H[2]],["c) "+C[2][0].toUpperCase()+C[2].slice(1),L]],
["La droite passant par A et orthogonale au plan a pour vecteur directeur un vecteur normal du plan : on remplace \\(x = x_A + a t\\), \\(y = y_A + b t\\), \\(z = z_A + c t\\) dans l'équation.","La distance cherchée est AH = |t| × ‖n‖."],
"a) "+M("\\vec{n}"+V3c(n))+" ; "+M(N(s0)+" + "+nn*nn+"t = 0")+", "+M("t = "+N(t))+". b) "+M("H"+P3(H))+", cote "+M(N(H[2]))+". c) "+M("AH = |t| \\times \\|\\vec{n}\\| = "+Math.abs(t)+" \\times "+nn+" = "+L)+".");
});
})();
own("vect3d",{1:[old("vect3d",1,["milieu"]),old("vect3d",1,["composantes"]),old("vect3d",1,["combinaison"])],
2:[old("vect3d",2,["parallelogramme"]),old("vect3d",2,["norme"]),old("vect3d",2,["chasles"])],
3:[old("vect3d",3,["norme-inconnue"]),old("vect3d",3,["centre-gravite"]),old("vect3d",3,["symetrique"])]},
[["Coordonnées d'un vecteur, d'un milieu",["milieu","composantes","symetrique"]],["Combinaison linéaire, relation de Chasles",["combinaison","chasles","parallelogramme","centre-gravite"]],["Norme d'un vecteur",["norme","norme-inconnue"]]],
["Coordonnées d'un vecteur, d'un milieu ; Combinaison linéaire, relation de Chasles","Combinaison linéaire, relation de Chasles ; Norme d'un vecteur","Norme d'un vecteur ; Combinaison linéaire, relation de Chasles ; Coordonnées d'un vecteur, d'un milieu"]);
own("colin",{1:[old("colin",1,["facteur"]),old("colin",1,["colin-m"]),old("colin",1,["alignes"])],
2:[old("colin",2,["decomposition"]),old("colin",2,["alignes-deux"]),old("colin",2,["coplanaires"])],
3:[old("colin",3,["laser"]),old("colin",3,["coplanaires-x"]),old("colin",3,["colin-parametre"])]},
[["Vecteurs colinéaires",["facteur","colin-m","colin-parametre"]],["Points alignés",["alignes","alignes-deux","laser"]],["Coplanarité, décomposition",["decomposition","coplanaires","coplanaires-x"]]],
["Vecteurs colinéaires ; Points alignés","Coplanarité, décomposition ; Points alignés","Points alignés ; Coplanarité, décomposition ; Vecteurs colinéaires"]);
own("droite3d",{1:[old("droite3d",1,["parametre"]),old("droite3d",1,["point-t"]),old("droite3d",1,["equation-AB"])],
2:[old("droite3d",2,["parallele"]),old("droite3d",2,["coordonnee-manquante"]),old("droite3d",2,["plan-coord"])],
3:[old("droite3d",3,["intersection"]),old("droite3d",3,["avion"]),old("droite3d",3,["parametre-direction"])]},
[["Représentation paramétrique d'une droite",["parametre","equation-AB","parametre-direction"]],["Point d'une droite (paramètre t)",["point-t","coordonnee-manquante","avion"]],["Droites parallèles, intersection avec un plan de coordonnées",["parallele","plan-coord","intersection"]]],
["Représentation paramétrique d'une droite ; Point d'une droite (paramètre t)","Droites parallèles, intersection avec un plan de coordonnées ; Point d'une droite (paramètre t)","Droites parallèles, intersection avec un plan de coordonnées ; Point d'une droite (paramètre t) ; Représentation paramétrique d'une droite"]);
own("plans",{1:[old("plans",1,["point-plan-m"]),rt(plNormalLu),old("plans",1,["trace-axe"])],
2:[old("plans",2,["trace-plan"]),old("plans",2,["parallele"]),rt(plOrthoDroite),rt(plPerp)],
3:[old("plans",3,["toit"]),rt(plMediateur),old("plans",3,["trois-points"])]},
[["Point d'un plan, vecteur normal",["point-plan-m","normal-lu"]],["Traces d'un plan, plan parallèle ou perpendiculaire",["trace-axe","trace-plan","parallele","plans-perpendiculaires"]],["Équation cartésienne d'un plan (point et vecteur normal)",["toit","orthogonal-droite","mediateur","mediateur-antennes","trois-points"]]],
["Point d'un plan, vecteur normal ; Traces d'un plan, plan parallèle ou perpendiculaire","Équation cartésienne d'un plan (point et vecteur normal) ; Traces d'un plan, plan parallèle ou perpendiculaire","Équation cartésienne d'un plan (point et vecteur normal)"]);



const posOrthoM=()=>{const n=rvec(),k=pk([2,-2,3,-3,-1]),u=n.map((x)=>k*x),nz=[0,1,2].filter((i)=>n[i]);
if(nz.length<2)return null;const j=pk(nz),i=pk(nz.filter((x)=>x!==j)),m=u[j],B=rpt(),d=R.nz(-9,9),L=["x","y","z"];
if(!hid(m,[...n,d,...B,...u.filter((_,x)=>x!==j)])||Math.abs(m)>16)return null;
const cm=(a)=>(a?N(a)+" + mt":"mt"),rows=[0,1,2].map((x)=>L[x]+" = "+(x===j?cm(B[x]):cmpT(B[x],u[x],"t")));
const ut="\\begin{pmatrix} "+[0,1,2].map((x)=>(x===j?"m":N(u[x]))).join(" \\\\ ")+" \\end{pmatrix}";
return V("La droite "+M("\\Delta")+" a pour représentation paramétrique "+M("\\begin{cases} "+rows.join(" \\\\ ")+" \\end{cases}")+" ("+M("t \\in \\mathbb{R}")+") et le plan "+M("\\mathcal{P}")+" a pour équation "+M(plE(n,d))+". Pour quelle valeur de "+M("m")+" la droite "+M("\\Delta")+" est-elle orthogonale à "+M("\\mathcal{P}")+" ?",m,
M("\\Delta \\perp \\mathcal{P}")+" quand un vecteur directeur "+M("\\vec{u}"+ut)+" est colinéaire au vecteur normal "+M("\\vec{n}"+V3c(n))+" : "+M("\\vec{u} = k\\,\\vec{n}")+". La coordonnée en "+M(L[i])+" donne "+M("k = \\frac{"+N(u[i])+"}{"+N(n[i])+"} = "+N(k))+", donc "+M("m = "+N(k)+" \\times "+NP(n[j])+" = "+N(m))+".","droite-orthogonale-m",
[GR("Coefficient "+M("k")+" tel que "+M("\\vec{u} = k\\,\\vec{n}")+" (lu sur la coordonnée en "+M(L[i])+") ?",k,M("k = "+N(k))+"."),GR(M("m")+" ?",m,M("m = "+N(k)+" \\times "+NP(n[j])+" = "+N(m))+".")],
[TR(n[j],"Il ne suffit pas de recopier la coordonnée de n : u = k·n, avec k = "+k+"."),TR(-m,"Attention au signe de k."),TR(n[j]?-dot3(u.map((x,y)=>(y===j?0:x)),n)/ n[j]:NaN,"Orthogonale au plan : \\(\\vec{u}\\) colinéaire à \\(\\vec{n}\\), pas orthogonal à \\(\\vec{n}\\) \\((\\vec{n} \\cdot \\vec{u} = 0\\) donne une droite parallèle au plan).")]);};
if(typeof LESSON_FR_G!=="undefined")LESSON_FR_G.posrel=[{g:[12],L:LFR("Positions relatives","Se couper, être parallèles, être contenu, être orthogonaux.",
"Droite \\(\\Delta\\) de vecteur directeur \\(\\vec{u}\\) passant par \\(A\\), plan \\(\\mathcal{P}\\) de vecteur normal \\(\\vec{n}\\) : on remplace \\(x\\), \\(y\\), \\(z\\) de la représentation paramétrique dans l'équation du plan et on résout en \\(t\\). Si \\(\\vec{n} \\cdot \\vec{u} \\neq 0\\), la droite coupe le plan en un point ; si \\(\\vec{n} \\cdot \\vec{u} = 0\\), elle est parallèle au plan, et contenue dedans si \\(A\\) y est. Si \\(\\vec{u}\\) est colinéaire à \\(\\vec{n}\\), la droite est orthogonale au plan. Deux plans sont parallèles si leurs vecteurs normaux sont colinéaires ; sinon ils se coupent selon une droite.",
["\\(x = 1 + t\\), \\(y = 2t\\), \\(z = 3 - t\\) et \\(x + y + z - 7 = 0\\) : \\(4 + 2t = 7\\), \\(t = \\frac{3}{2}\\).","\\(\\vec{u}\\begin{pmatrix} 2 \\\\ -4 \\\\ 6 \\end{pmatrix}\\) et \\(\\mathcal{P} : x - 2y + 3z + 1 = 0\\) : \\(\\vec{u} = 2\\,\\vec{n}\\), la droite est orthogonale au plan."],
"Parallèle au plan : \\(\\vec{u}\\) orthogonal à \\(\\vec{n}\\) ; orthogonale au plan : \\(\\vec{u}\\) colinéaire à \\(\\vec{n}\\).")}];
own("posrel",{1:[old("posrel",1,["plans-paralleles"]),old("posrel",1,["droite-plan"]),old("posrel",1,["parallele-m"])],
2:[old("posrel",2,["deux-plans"]),old("posrel",2,["droite-contenue"]),old("posrel",2,["secantes-m"])],
3:[old("posrel",3,["ombre"]),old("posrel",3,["droite-AB-plan"]),rt(posOrthoM)]},
[["Plans parallèles ou sécants",["plans-paralleles","deux-plans"]],["Droite et plan : intersection",["droite-plan","droite-AB-plan","ombre"]],["Parallélisme, orthogonalité, droite contenue, paramètre",["parallele-m","droite-contenue","secantes-m","droite-orthogonale-m"]]],
["Plans parallèles ou sécants ; Droite et plan : intersection ; Parallélisme, orthogonalité, droite contenue, paramètre","Plans parallèles ou sécants ; Parallélisme, orthogonalité, droite contenue, paramètre","Droite et plan : intersection ; Parallélisme, orthogonalité, droite contenue, paramètre"]);
own("pscal3d",{1:[old("pscal3d",1,["calcul"]),old("pscal3d",1,["orthogonal-m"]),old("pscal3d",1,["angle"])],
2:[old("pscal3d",2,["rectangle-m"]),old("pscal3d",2,["angle-triangle"]),old("pscal3d",2,["projection-longueur"])],
3:[old("pscal3d",3,["pied-droite"]),old("pscal3d",3,["pave-arete"]),old("pscal3d",3,["projection-vecteur"]),old("pscal3d",3,["pave-base"]),old("pscal3d",3,["pave-face"])]},
[["Produit scalaire en coordonnées",["calcul","projection-longueur","projection-vecteur"]],["Orthogonalité",["orthogonal-m","rectangle-m","pied-droite"]],["Angles dans l'espace",["angle","angle-triangle"]],["Produit scalaire dans un pavé",["pave-arete","pave-base","pave-face"]]],
["Produit scalaire en coordonnées ; Orthogonalité ; Angles dans l'espace","Orthogonalité ; Angles dans l'espace ; Produit scalaire en coordonnées","Orthogonalité ; Produit scalaire dans un pavé ; Produit scalaire en coordonnées"]);
own("distances",{1:[prDonne,old("distances",1,["aire-rectangle"]),prT],
2:[old("distances",2,["point-droite"]),old("distances",2,["aire-formule"]),prH],
3:[prTetra,prDist,old("distances",3,["cable"])]},
[["Projeté orthogonal d'un point sur un plan, distance",["projete-donne","projete-t","projete-H","projete-distance-plan","projete-distance-drone","projete-distance-lampe"]],["Distance d'un point à une droite",["point-droite","cable"]],["Aires et volumes",["aire-rectangle","aire-formule","tetraedre-projete"]]],
["Projeté orthogonal d'un point sur un plan, distance ; Aires et volumes","Projeté orthogonal d'un point sur un plan, distance ; Distance d'un point à une droite ; Aires et volumes","Aires et volumes ; Projeté orthogonal d'un point sur un plan, distance ; Distance d'un point à une droite"]);
Object.assign(FRCH12,{plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

