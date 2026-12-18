
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const r6=(v)=>Math.round(v*1e6)/ 1e6;
const D=(v)=>{const s=r6(v)<0?"-":"";let[i,f]=String(Math.abs(r6(v))).split(".");if(i.length>=4)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\text{'}");return s+i+(f?"{,}"+f:"");};
const TR=(v,m)=>({v,m});
const keep=(value,traps)=>{const seen=new Set();return(traps||[]).filter((t)=>t&&isFinite(t.v)&&Math.abs(t.v-value)>1e-9&&!seen.has(r6(t.v))&&seen.add(r6(t.v)));};
const Qv=(q,value,sol,o={})=>{const x={q,spec:Object.assign({kind:"value",value},o.radical?{radical:true}:{}),sol,guide:o.guide,traps:keep(value,o.traps),ctx:o.ctx,co:[11]};if(o.canon)x.canon=o.canon;if(o.fig)x.fig=o.fig;if(o.shownOk)x.shownOk=true;if(o.hint)x.hint=o.hint;return x;};
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
return Object.assign(Qv(q+opts.map((x,i)=>"<br>("+(i+1)+") "+x[0]).join("")+"<br>Écris son numéro.",k,"Réponse ("+k+") : "+sol,
{ctx:o.ctx,fig:o.fig,hint:o.hint,guide:(o.guide||[]).concat([GS("Numéro de la bonne réponse ?",k,"("+k+") : "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,"("+(i+1)+") : "+x[2]))).filter(Boolean)}),{choix:opts.length,shownOk:true});};
const sqf=(n)=>{let k=1,m=n;for(let p=2;p*p<=m;p++)while(m%(p*p)===0){m/=p*p;k*=p;}return[k,m];};
const rT=(k,m)=>(m===1?String(k):(k===1?"":k)+"\\sqrt{"+m+"}");
const old=(id,lv,ctxs)=>()=>{const fs=[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((typeof VARX!=="undefined"&&VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));
for(let t=0;t<40;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&ctxs.includes(q.ctx))return Object.assign(q,{co:[11]});}return null;};
const NOMS=[["A","B","C"],["D","E","F"],["R","S","T"],["K","L","M"]];


const quelTheoreme=()=>{const[A,B,C]=pk(NOMS),k=R.int(0,2),t=pk([[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),u=pk([[6,8,11],[5,12,14],[7,9,12],[8,10,13]]);
const sit=[
"Le triangle "+M(A+B+C)+" est rectangle en "+M(A)+", avec "+M(A+B+" = "+t[0])+" cm et "+M(A+C+" = "+t[1])+" cm. On veut calculer "+M(B+C)+".",
"Dans le triangle "+M(A+B+C)+", "+M(A+B+" = "+t[0])+" cm, "+M(A+C+" = "+t[1])+" cm et "+M(B+C+" = "+t[2])+" cm. On a calculé "+M(A+B+"^2 + "+A+C+"^2 = "+(t[0]**2+t[1]**2))+" et "+M(B+C+"^2 = "+t[2]**2)+". On veut montrer que le triangle est rectangle.",
"Dans le triangle "+M(A+B+C)+", "+M(A+B+" = "+u[0])+" cm, "+M(A+C+" = "+u[1])+" cm et "+M(B+C+" = "+u[2])+" cm. On a calculé "+M(A+B+"^2 + "+A+C+"^2 = "+(u[0]**2+u[1]**2))+" et "+M(B+C+"^2 = "+u[2]**2)+". On veut montrer qu'il n'est pas rectangle."][k];
const opts=[["le théorème de Pythagore",k===0,"le théorème sert à CALCULER un côté d'un triangle qu'on SAIT rectangle."],["la réciproque du théorème de Pythagore",k===1,"la réciproque sert à MONTRER qu'un triangle EST rectangle (égalité vérifiée)."],["la contraposée du théorème de Pythagore",k===2,"la contraposée sert à montrer qu'un triangle N'EST PAS rectangle (égalité fausse)."]];
return choose(sit+" Quel énoncé utilises-tu ?",opts,["on sait que le triangle est rectangle et on calcule un côté : théorème de Pythagore.","l'égalité est vérifiée, on conclut que le triangle est rectangle : réciproque.","l'égalité est fausse ("+(u[0]**2+u[1]**2)+" ≠ "+u[2]**2+"), on conclut qu'il n'est pas rectangle : contraposée."][k],
{ctx:"quel-theoreme",guide:[GS("Sait-on déjà que le triangle est rectangle ? (1 = oui, 0 = non)",k===0?1:0,k===0?"Oui : on peut CALCULER un côté avec le théorème.":"Non : c'est ce qu'on veut savoir.")]});};





const rectOpts=(A,B,C,sq)=>{const S=sq.slice().sort((x,y)=>x[0]-y[0]),mx=S[2][0],right=S[0][0]+S[1][0]===mx,at=right?S[2][1]:null,opp=sq.filter((x)=>x[0]===mx).map((x)=>x[1]);
const m=(v)=>right?(v?"l'angle droit est en face du PLUS GRAND côté : quel côté a le plus grand carré ? Le sommet cherché n'est pas sur ce côté.":"compare le plus grand carré à la somme des deux autres : sont-ils égaux ?")
:opp.includes(v)?"c'est bien en face du plus grand côté qu'il faudrait l'angle droit, mais vérifie l'égalité : la somme des deux plus petits carrés vaut-elle EXACTEMENT le plus grand ?"
:"vérifie d'abord l'égalité : la somme des deux plus petits carrés vaut-elle exactement le plus grand ? (Et l'angle droit ne pourrait être qu'en face du plus grand côté.)";
return{S,right,at,opts:[["oui, rectangle en "+M(A),at===A,m(A)],["oui, rectangle en "+M(B),at===B,m(B)],["oui, rectangle en "+M(C),at===C,m(C)],["non, il n'est pas rectangle",!right,m(null)]]};};
const HRR="Pour chaque côté, trace le triangle rectangle des écarts : côté² = (écart des abscisses)² + (écart des ordonnées)². Puis compare le plus grand carré à la somme des deux autres.";


const repereRect=(hard)=>()=>{const[A,B,C]=pk(NOMS);let P,ok;
for(let t=0;t<30;t++){const V=[R.int(-4,3),R.int(-3,3)],p=R.int(1,4)*pk([-1,1]),q=R.int(1,4)*pk([-1,1]),k=pk([1,2,1]),u=[p,q],w=[-k*q,k*p];
ok=R.rand()<0.7;const W=ok?w:[w[0]+pk([-1,1]),w[1]];const pts=[V,[V[0]+u[0],V[1]+u[1]],[V[0]+W[0],V[1]+W[1]]];
if(pts.some(([x,y])=>Math.abs(x)>8||Math.abs(y)>8))continue;const r=R.int(0,2);P=[pts[r],pts[(r+1)%3],pts[(r+2)%3]];break;}
if(!P)return null;
if(hard){P=P.map(([x,y])=>[x/ 2,y/ 2]);if(P.flat().filter((x)=>!Number.isInteger(x)).length<2)return null;}
const d2=(X,Y)=>(X[0]-Y[0])**2+(X[1]-Y[1])**2,ab=d2(P[0],P[1]),bc=d2(P[1],P[2]),ac=d2(P[0],P[2]),S=[[ab,C],[bc,A],[ac,B]].sort((x,y)=>x[0]-y[0]);
const right=S[0][0]+S[1][0]===S[2][0],at=right?S[2][1]:null;if(!right&&Math.abs(S[0][0]+S[1][0]-S[2][0])>(hard?1.5:6))return null;
const pt=(n,X)=>M(n+"("+D(X[0])+" \\,;\\, "+D(X[1])+")");
const opts=rectOpts(A,B,C,[[ab,C],[bc,A],[ac,B]]).opts;
return choose("Dans un repère orthonormé, "+pt(A,P[0])+", "+pt(B,P[1])+" et "+pt(C,P[2])+". Calcule "+M(A+B+"^2")+", "+M(B+C+"^2")+" et "+M(A+C+"^2")+" (inutile de calculer les longueurs), puis dis si le triangle "+M(A+B+C)+" est rectangle.",opts,
M(A+B+"^2 = "+D(ab))+", "+M(B+C+"^2 = "+D(bc))+", "+M(A+C+"^2 = "+D(ac))+". "+(right?M(D(S[0][0])+" + "+D(S[1][0])+" = "+D(S[2][0]))+" : réciproque, rectangle en "+M(at)+" (sommet opposé au plus grand côté).":M(D(S[0][0])+" + "+D(S[1][0])+" = "+D(S[0][0]+S[1][0])+" \\neq "+D(S[2][0]))+" : contraposée, il n'est pas rectangle."),
{ctx:hard?"repere-rect2":"repere-rect",hint:HRR,guide:[GS(M(A+B+"^2")+" = (différence des x)² + (différence des y)² = ?",ab,M("("+D(P[1][0]-P[0][0])+")^2 + ("+D(P[1][1]-P[0][1])+")^2 = "+D(ab))+"."),GS(M(B+C+"^2")+" = ?",bc,M(D(bc))+"."),GS(M(A+C+"^2")+" = ?",ac,M(D(ac))+"."),GS("Somme des deux plus petits carrés ?",S[0][0]+S[1][0],M(D(S[0][0])+" + "+D(S[1][0])+" = "+D(S[0][0]+S[1][0]))+(right?", égal au plus grand carré.":", différent du plus grand carré ("+D(S[2][0])+")."))]});};




const shuf3=(a)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R.rand()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const racSommet=()=>{const[A,B,C]=pk(NOMS),POOL=[2,3,5,8,12,18,20,27,45,50,9,16,25,36,7,28,32,48];
for(let t=0;t<60;t++){const p=pk(POOL),q=pk(POOL),ok=R.rand()<0.65,s3=p+q+(ok?0:pk([-2,-1,1,2]));if(s3<=Math.max(p,q))continue;
const sq3=[p,q,s3],rad=sq3.filter((n)=>!Number.isInteger(Math.sqrt(n))).length;if(rad<2)continue;
const sides=shuf3(sq3),sq=[[sides[0],C],[sides[1],A],[sides[2],B]],R0=rectOpts(A,B,C,sq);
const L=(n)=>{const[k,m]=sqf(n);return rT(k,m);},sq2=(n)=>{const[k,m]=sqf(n);return m===1?M(k+"^2 = "+n):k===1?M("(\\sqrt{"+m+"})^2 = "+n):M("("+k+"\\sqrt{"+m+"})^2 = "+k+"^2 \\cdot "+m+" = "+n);};
const sd=[[A+B,sides[0]],[B+C,sides[1]],[A+C,sides[2]]];
return choose("Le triangle "+M(A+B+C)+" a pour côtés "+sd.map(([nm,n])=>M(nm+" = "+L(n))+" cm").join(", ")+". Est-il rectangle ? Si oui, en quel sommet ?",R0.opts,
sd.map(([nm,n])=>sq2(n)).join(" ; ")+". "+(R0.right?M(R0.S[0][0]+" + "+R0.S[1][0]+" = "+R0.S[2][0])+" : réciproque, rectangle en "+M(R0.at)+" (en face du plus grand côté).":M(R0.S[0][0]+" + "+R0.S[1][0]+" = "+(R0.S[0][0]+R0.S[1][0])+" \\neq "+R0.S[2][0])+" : contraposée, il n'est pas rectangle."),
{ctx:"rac-sommet",hint:"Élève chaque côté au carré : (a√b)² = a² · b. Puis compare le plus grand carré à la somme des deux autres ; l'angle droit est en face du plus grand côté.",
guide:sd.map(([nm,n])=>GS(M(nm+"^2")+" = ?",n,sq2(n)+".")).concat([GS("Somme des deux plus petits carrés ?",R0.S[0][0]+R0.S[1][0],M(R0.S[0][0]+" + "+R0.S[1][0]+" = "+(R0.S[0][0]+R0.S[1][0]))+(R0.right?", égal au plus grand carré.":", différent du plus grand carré ("+R0.S[2][0]+")."))])});}
return null;};



const repereInv=()=>{for(let t=0;t<40;t++){const[a,b,c]=pk([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17]]),x1=R.int(-5,4),y1=R.int(-4,4),y2=y1+b*pk([-1,1]),x=x1+a;
if(!x1||[y1,y2,c,a,b].includes(x)||Math.abs(y2)>12)continue;
const P=(n,X,Y)=>M(n+"("+X+" \\,;\\, "+Y+")");
return Qv("Dans un repère orthonormé (unité : 1 cm), "+P("A",x1,y1)+" et "+P("B","x",y2)+", avec "+M("x > "+x1)+". On sait que "+M("AB = "+c)+" cm. Calcule "+M("x")+".",x,
"Écart vertical : "+M("|"+y2+" - "+(y1<0?"("+y1+")":y1)+"| = "+b)+". "+M("AB")+" est l'hypoténuse : écart horizontal au carré "+M("= "+c+"^2 - "+b+"^2 = "+(c*c-b*b))+", écart "+M(a)+". Donc "+M("x = "+x1+" + "+a+" = "+x)+".",
{ctx:"repere-inv",hint:"Trace le triangle rectangle : ses cathètes sont l'écart des abscisses et l'écart des ordonnées ; ici on connaît l'hypoténuse AB, donc on soustrait.",
guide:[GS("Écart vertical entre "+M("A")+" et "+M("B")+" ?",b,M(b)+"."),GS("Écart horizontal au carré : "+M(c+"^2 - "+b+"^2")+" = ?",c*c-b*b,M(c*c-b*b)+"."),GS("Écart horizontal ?",a,M(a)+"."),GS(M("x = "+x1+" + \\text{écart}")+" = ?",x,M(x)+".")],
traps:[TR(a,"C'est l'écart des abscisses : "+M("x")+" vaut l'abscisse de "+M("A")+" plus cet écart."),TR(x1-a,M("x > "+x1)+" : on ajoute l'écart à l'abscisse de "+M("A")+"."),TR(x1+Math.sqrt(c*c+b*b),M("AB")+" est l'hypoténuse : pour l'écart horizontal, on soustrait les carrés.")]});}
return null;};


const cathRad=()=>{const[A,B,C]=pk(NOMS);let a,m,b,n,k,r;
for(let t=0;t<60;t++){a=R.int(2,7);m=pk([2,3,5,6,7,10]);b=R.int(2,6);n=pk([2,3,5,6,10]);const v=a*a*m-b*b*n;if(v<=1||m===n)continue;[k,r]=sqf(v);if(r>1&&k>1)break;r=0;}
if(!r)return null;const H=a*a*m,L=b*b*n,val=k*Math.sqrt(r);
return Qv("Le triangle "+M(A+B+C)+" est rectangle en "+M(B)+". On donne "+M(A+C+" = "+a+"\\sqrt{"+m+"}")+" cm et "+M(A+B+" = "+b+"\\sqrt{"+n+"}")+" cm. Calcule "+M(B+C)+" en valeur exacte, sous la forme "+M("a\\sqrt{b}")+" avec "+M("b")+" le plus petit possible.",val,
"Rectangle en "+M(B)+" : "+M(A+C)+" est l'hypoténuse. "+M(B+C+"^2 = "+A+C+"^2 - "+A+B+"^2 = ("+a+"\\sqrt{"+m+"})^2 - ("+b+"\\sqrt{"+n+"})^2 = "+H+" - "+L+" = "+(H-L))+", donc "+M(B+C+" = \\sqrt{"+(H-L)+"} = "+rT(k,r))+" cm.",
{ctx:"cath-radicaux",radical:true,canon:k+"√"+r,fig:GF.rightTri(1,1.6,{names:[B,C,A],la:"",lb:"",lc:""}),
guide:[GS(M("("+a+"\\sqrt{"+m+"})^2")+" = ?",H,M(a+"^2 \\cdot "+m+" = "+H)+"."),GS(M("("+b+"\\sqrt{"+n+"})^2")+" = ?",L,M(b+"^2 \\cdot "+n+" = "+L)+"."),GS(M(B+C+"^2")+" (on soustrait : "+M(A+C)+" est l'hypoténuse) = ?",H-L,M(H+" - "+L+" = "+(H-L))+"."),GSR("Simplifie "+M("\\sqrt{"+(H-L)+"}")+" :",val,M(rT(k,r))+".")],
traps:[TR(Math.sqrt(H+L),M(A+C)+" est l'hypoténuse (en face de l'angle droit en "+B+") : on SOUSTRAIT."),TR(Math.sqrt(a*a*m)-Math.sqrt(b*b*n),"On soustrait les CARRÉS, pas les longueurs."),TR(Math.sqrt(Math.abs(a*m-b*n)),M("("+a+"\\sqrt{"+m+"})^2 = "+a+"^2 \\cdot "+m)+" : le nombre devant la racine est aussi élevé au carré.")]});};
const hypRad=()=>{const[A,B,C]=pk(NOMS);let a,m,b,n,k,r;
for(let t=0;t<60;t++){a=R.int(2,6);m=pk([2,3,5,6,7]);b=R.int(2,6);n=pk([2,3,5,6,10]);const v=a*a*m+b*b*n;if(m===n)continue;[k,r]=sqf(v);if(r>1&&k>1)break;r=0;}
if(!r)return null;const H=a*a*m,L=b*b*n,val=k*Math.sqrt(r);
return Qv("Le triangle "+M(A+B+C)+" est rectangle en "+M(C)+", avec "+M(C+A+" = "+a+"\\sqrt{"+m+"}")+" cm et "+M(C+B+" = "+b+"\\sqrt{"+n+"}")+" cm. Calcule "+M(A+B)+" en valeur exacte, sous la forme "+M("a\\sqrt{b}")+" avec "+M("b")+" le plus petit possible.",val,
M(A+B+"^2 = ("+a+"\\sqrt{"+m+"})^2 + ("+b+"\\sqrt{"+n+"})^2 = "+H+" + "+L+" = "+(H+L))+", donc "+M(A+B+" = \\sqrt{"+(H+L)+"} = "+rT(k,r))+" cm.",
{ctx:"hyp-radicaux",radical:true,canon:k+"√"+r,
guide:[GS(M("("+a+"\\sqrt{"+m+"})^2")+" = ?",H,M(H)+"."),GS(M("("+b+"\\sqrt{"+n+"})^2")+" = ?",L,M(L)+"."),GS(M(A+B+"^2")+" = ?",H+L,M(H+L)+"."),GSR("Simplifie "+M("\\sqrt{"+(H+L)+"}")+" :",val,M(rT(k,r))+".")],
traps:[TR(Math.sqrt(a*m+b*n),"Le nombre devant la racine est aussi élevé au carré."),TR(Math.sqrt(Math.abs(H-L)),M(A+B)+" est l'hypoténuse : on ADDITIONNE les carrés.")]});};


const TRI=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,6,10],[12,5,13],[4,3,5],[12,9,15],[8,15,17]];
const trapIso=(lv)=>()=>{const[e,h,c]=pk(TRI),b=R.int(3,12),Bb=b+2*e,A=((Bb+b)/ 2)*h,[P,Q,S,T]=pk([["A","B","C","D"],["E","F","G","H"],["K","L","M","N"]]);
const q="Un trapèze isocèle "+M(P+Q+S+T)+" a pour bases "+M(P+Q+" = "+Bb)+" cm et "+M(S+T+" = "+b)+" cm. Ses deux autres côtés mesurent "+M(c)+" cm. "+(lv===3?"Calcule l'aire de ce trapèze (en cm²).":"Calcule sa hauteur (en cm).")+" Commence par un croquis codé (hauteurs, angles droits, longueurs connues).";
const g=[GS("Les deux hauteurs découpent la grande base : longueur de chaque bout qui dépasse "+M("\\frac{"+Bb+" - "+b+"}{2}")+" ?",e,M("("+Bb+" - "+b+") : 2 = "+e)+" cm."),GS("Hauteur (Pythagore dans le petit triangle rectangle : hypoténuse "+c+") ?",h,M("h^2 = "+c+"^2 - "+e+"^2 = "+(c*c-e*e))+", "+M("h = "+h)+" cm.")];
return Qv(q,lv===3?A:h,"Chaque bout qui dépasse mesure "+M("("+Bb+" - "+b+") : 2 = "+e)+" cm ; "+M("h = \\sqrt{"+c+"^2 - "+e+"^2} = "+h)+" cm"+(lv===3?" ; aire "+M("\\frac{("+Bb+" + "+b+") \\cdot "+h+"}{2} = "+D(A))+" cm².":"."),
{ctx:lv===3?"trapeze-aire":"trapeze-haut",guide:lv===3?g.concat([GS("Aire "+M("\\frac{(B + b) \\cdot h}{2}")+" ?",A,M(D(A))+" cm².")]):g,
traps:lv===3?[TR(((Bb+b)/ 2)*c,"La hauteur n'est pas le côté oblique : calcule-la avec Pythagore."),TR((Bb+b)*h,"N'oublie pas de diviser par 2.")]:[TR(Math.sqrt(c*c-(Bb-b)**2),"Le bout qui dépasse vaut la MOITIÉ de la différence des bases (il y en a un de chaque côté)."),TR(Math.sqrt(c*c+e*e),"Le côté oblique est l'hypoténuse : on soustrait.")]});};
const hexagone=(lv)=>()=>{const s=2*R.int(2,9),hk=s/ 2,A=(3*s*s)/ 2;
if(lv===2)return Qv("Un hexagone régulier de côté "+M(s)+" cm est formé de six triangles équilatéraux identiques. Calcule la hauteur d'un de ces triangles, en valeur exacte (forme "+M("a\\sqrt{b}")+").",hk*Math.sqrt(3),
"La hauteur coupe le côté en deux : "+M("h^2 = "+s+"^2 - "+hk+"^2 = "+(s*s-hk*hk))+", "+M("h = \\sqrt{"+(s*s-hk*hk)+"} = "+rT(hk,3))+" cm.",
{ctx:"hexagone-haut",radical:true,canon:hk+"√3",guide:[GS("La hauteur d'un triangle équilatéral coupe la base en son milieu : demi-côté ?",hk,M(hk)+" cm."),GS(M("h^2 = "+s+"^2 - "+hk+"^2")+" = ?",s*s-hk*hk,M(s*s-hk*hk)+"."),GSR("h (valeur exacte simplifiée) ?",hk*Math.sqrt(3),M(rT(hk,3))+" cm.")],
traps:[TR(Math.sqrt(s*s+hk*hk),"Le côté est l'hypoténuse du demi-triangle : on soustrait."),TR(Math.sqrt(s*s-s*s/ 4)*2,"Tu as pris le côté entier : on coupe le côté en DEUX, on utilise sa moitié.")]});
return Qv("Calcule l'aire d'un hexagone régulier de côté "+M(s)+" cm, en valeur exacte (forme "+M("a\\sqrt{b}")+"). Ses diagonales le partagent en six triangles équilatéraux identiques.",A*Math.sqrt(3),
"Hauteur d'un triangle : "+M("\\sqrt{"+s+"^2 - "+hk+"^2} = "+rT(hk,3))+" ; aire d'un triangle "+M("\\frac{"+s+" \\cdot "+rT(hk,3)+"}{2} = "+rT((s*hk)/ 2,3))+" ; hexagone "+M("6 \\cdot "+rT((s*hk)/ 2,3)+" = "+rT(A,3))+" cm².",
{ctx:"hexagone-aire",radical:true,canon:A+"√3",guide:[GSR("Hauteur d'un des triangles équilatéraux ?",hk*Math.sqrt(3),M(rT(hk,3))+" cm."),GSR("Aire d'un triangle "+M("\\frac{\\text{base} \\cdot h}{2}")+" ?",((s*hk)/ 2)*Math.sqrt(3),M(rT((s*hk)/ 2,3))+" cm²."),GSR("Aire de l'hexagone (6 triangles) ?",A*Math.sqrt(3),M(rT(A,3))+" cm².")],
traps:[TR(((s*hk)/ 2)*Math.sqrt(3),"C'est un seul triangle : l'hexagone en contient 6."),TR(6*s*hk*Math.sqrt(3),"Aire d'un triangle = base · hauteur ÷ 2.")]});};


const C11=(f)=>()=>{const q=f();if(q)q.co=[11];return q;};
const L11={};

const nofigPy=(f)=>()=>{const q=f();if(q){delete q.fig;q.q=String(q.q).replace(/\s*\(Schéma pas à l'échelle\.\)/,"");}return q;};
const add=(id,lv,fns)=>{if(lv===3)fns=fns.map(nofigPy);(L11[id]=L11[id]||{})[lv]=C11(()=>{for(let t=0;t<14;t++){const q=pk(fns)();if(q)return q;}return GEN[id](lv);});};

const cathFig=()=>{const q=old("pyth",2,["cath-exact"])();if(!q)return null;const c=/RT = (\d+)/.exec(q.q),a=/RS = (\d+)/.exec(q.q);if(!c||!a)return null;
const C=+c[1],A=+a[1];q.fig=GF.rightTri(Math.sqrt(C*C-A*A),A,{la:"?",lb:A+" cm",lc:C+" cm",names:["S","T","R"]});q.ctx="cath-fig";return q;};
globalThis.PY11=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);
add("pyth",1,[old("pyth",1,["hyp"]),old("pyth",1,["cath"]),old("pyth",2,["hyp-exact"]),cathFig]);
add("pyth",2,[old("pyth",2,["cath-exact"]),old("pyth",2,["erreur"]),old("pyth",2,["parc","terrain"]),old("pyth",1,["echelle","cerfvolant","mat"]),cathRad,old("pyth",2,["repere"]),old("pyth",3,["isorect"]),old("pyth",3,["perimetre"]),old("pyth",3,["rampe","toboggan"])]);
add("pyth",3,[cathRad,hypRad,old("pyth",3,["carrecercle"]),repereInv,old("pyth",3,["perimetre"])]);
add("pythfig",1,[old("pythfig",1,["rect","portail"]),old("pythfig",1,["carre"]),old("pythfig",1,["isocele"]),old("pythfig",2,["rect-exact"]),old("pythfig",2,["equi"])]);
add("pythfig",2,[old("pythfig",2,["pave","cube"]),trapIso(2),hexagone(2),old("pythfig",3,["pave-exact"]),old("pythfig",3,["conegen","conehaut"])]);
add("pythfig",3,[trapIso(3),hexagone(3),old("pythfig",3,["pyrhaut","louvre"]),old("pythfig",3,["conehaut","pave-exact"])]);


const recDirect=()=>{const yes=R.rand()<0.5,t=yes?pk([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]):pk([[4,5,6],[5,6,8],[6,7,9],[4,6,7],[5,7,9]]),s=t[0]*t[0]+t[1]*t[1],c2=t[2]*t[2];
return choose("Un triangle a des côtés de "+t[0]+" cm, "+t[1]+" cm et "+t[2]+" cm. Est-il rectangle ?",[["oui",yes,"Compare "+M(t[0]+"^2 + "+t[1]+"^2 = "+s)+" et "+M(t[2]+"^2 = "+c2)+" : ils sont différents."],["non",!yes,"Compare "+M(t[0]+"^2 + "+t[1]+"^2 = "+s)+" et "+M(t[2]+"^2 = "+c2)+" : ils sont égaux."],["on ne peut pas le savoir sans mesurer les angles",false,"Les trois longueurs suffisent : on compare la somme des carrés des deux petits côtés au carré du plus grand (réciproque de Pythagore)."]],
M(t[0]+"^2 + "+t[1]+"^2 = "+s+(yes?" = ":" \\neq ")+t[2]+"^2 = "+c2)+(yes?" : le triangle est rectangle (réciproque de Pythagore).":" : le triangle n'est pas rectangle."),
{ctx:"direct",guide:[GS("Somme des carrés des deux petits côtés ?",s,M(t[0]*t[0]+" + "+t[1]*t[1]+" = "+s)+".")]});};
const angleDroit=()=>{const[A,B,C]=pk(NOMS),k=R.int(0,2),P=[[A,B,C],[B,C,A],[C,A,B]][k],[X,Y,Z]=P,opts=[A,B,C];
return choose("Dans le triangle "+M(A+B+C)+", on a "+M(X+Y+"^2 + "+Y+Z+"^2 = "+X+Z+"^2")+". En quel sommet est l'angle droit ?",opts.map((v)=>[M(v),v===Y,"L'angle droit est opposé au plus grand côté "+M("["+X+Z+"]")+"."]),
"Le côté "+M("["+X+Z+"]")+" est l'hypoténuse : l'angle droit est en "+M(Y)+", le sommet qui n'est pas sur ce côté.",{ctx:"angle-droit"});};


const cadreEcart=()=>{const[a,b,c]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=pk([2,3,4,5,6,8,10,12]),L=a*k,W=b*k,d=c*k;
if(L<20||W>160)return null;const e=pk([-4,-3,-2,-1,1,2,3,4,5]),m=d+e;
return Qv("Un menuisier assemble un cadre rectangulaire de "+M(W)+" cm"+" sur "+M(L)+" cm"+". Pour contrôler les angles, il mesure une diagonale : "+M(m)+" cm"+". De combien de centimètres sa diagonale s'écarte-t-elle de celle d'un cadre parfaitement d'équerre ?",Math.abs(e),
"Cadre d'équerre : "+M("d^2 = "+W+"^2 + "+L+"^2 = "+D(W*W)+" + "+D(L*L)+" = "+D(d*d))+", donc "+M("d = "+d)+" cm. Mesuré : "+M(m)+" cm, écart "+M(Math.abs(e))+" cm (diagonale trop "+(e>0?"longue":"courte")+" : les angles ne sont pas droits).",
{ctx:"cadre-ecart",guide:[GS("Si le cadre est d'équerre, la diagonale est l'hypoténuse : "+M("d^2")+" = ?",d*d,M(W+"^2 + "+L+"^2 = "+D(d*d))+"."),GS("Diagonale d'un cadre d'équerre (cm) ?",d,M("\\sqrt{"+D(d*d)+"} = "+d)+" cm."),GS("Écart avec la mesure (cm) ?",Math.abs(e),M("|"+m+" - "+d+"| = "+Math.abs(e))+" cm.")],
traps:[TR(m*m-d*d,"C'est l'écart entre les carrés : compare les longueurs, après la racine."),TR(d,"C'est la diagonale attendue : la question demande l'écart avec la mesure.")]});};


const terrainAire=()=>{let a,b,c,k;do{[a,b,c]=pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]);k=pk([3,4,5,6,7,8,9,12,13]);}while(c*k>160||a*k<18);const A=a*k,B=b*k,C=c*k;
const aire=(A*B)/ 2,w=pk([["Un terrain","m","m²","Le géomètre veut connaître son aire"],["Une voile","dm","dm²","La navigatrice veut connaître sa surface"],["Une parcelle de jardin","m","m²","Le jardinier veut connaître son aire"]]),[o1,o2,o3]=pk([[C,A,B],[A,C,B],[B,A,C],[A,B,C]]);
return Qv(w[0]+" triangulaire a des côtés de "+M(o1)+" "+w[1]+", "+M(o2)+" "+w[1]+" et "+M(o3)+" "+w[1]+". "+w[3]+", mais personne n'a mesuré de hauteur. Calcule cette aire (en "+w[2]+").",aire,
"Le plus grand côté mesure "+M(C)+" : "+M(A+"^2 + "+B+"^2 = "+D(A*A)+" + "+D(B*B)+" = "+D(C*C)+" = "+C+"^2")+". Par la réciproque de Pythagore, le triangle est rectangle ; les côtés de "+M(A)+" et "+M(B)+" "+w[1]+" forment l'angle droit : ils sont base et hauteur. Aire : "+M("\\frac{"+A+" \\cdot "+B+"}{2} = "+D(aire))+" "+w[2]+".",
{ctx:"terrain-aire",guide:[GS("Plan : y a-t-il un angle droit ? Si oui, ses deux côtés donnent l'aire. Somme des carrés des deux petits côtés ?",A*A+B*B,M(A+"^2 + "+B+"^2 = "+D(A*A+B*B))+"."),GS("Carré du plus grand côté ?",C*C,M(C+"^2 = "+D(C*C))+" : égal, le triangle est rectangle (réciproque de Pythagore)."),GS("Aire (base et hauteur = les côtés de l'angle droit) ?",aire,M("\\frac{"+A+" \\cdot "+B+"}{2} = "+D(aire))+" "+w[2]+".")],
traps:[TR(A*B,"Aire d'un triangle : base · hauteur, divisé par 2."),TR((A*C)/ 2,"La hauteur est le côté perpendiculaire à la base : ici les deux PLUS PETITS côtés (l'hypoténuse n'est pas une hauteur)."),TR((B*C)/ 2,"L'hypoténuse n'est pas une hauteur : base et hauteur sont les deux côtés de l'angle droit.")]});};
const racPourQue=()=>{const[A,B,C]=pk(NOMS),POOL=[2,3,5,8,12,18,20,27,45,50,7,28,32,48,10,40];
for(let t=0;t<60;t++){const p=pk(POOL),sH=pk(POOL.concat([61,65,72,75,80,98])),r=sH-p;if(r<=1||Number.isInteger(Math.sqrt(sH))&&Number.isInteger(Math.sqrt(p)))continue;
const[k,m]=sqf(r);if(m===1&&k<2)continue;const L=(n)=>{const[a,b]=sqf(n);return rT(a,b);};
return Qv("Dans le triangle "+M(A+B+C)+", "+M(A+C+" = "+L(sH))+" cm et "+M(A+B+" = "+L(p))+" cm. Quelle longueur faut-il donner à "+M(B+C)+" pour que le triangle soit rectangle en "+M(B)+" ? (valeur exacte : écris par exemple "+M("3\\sqrt{5}")+")",k*Math.sqrt(m),
"Angle droit en "+M(B)+", donc l'hypoténuse est le côté opposé, "+M(A+C)+". "+M(B+C+"^2 = "+A+C+"^2 - "+A+B+"^2 = "+sH+" - "+p+" = "+r)+", donc "+M(B+C+" = "+(k>1&&m>1?"\\sqrt{"+r+"} = ":"")+rT(k,m))+" cm.",
{ctx:"rac-pour-que",radical:true,canon:m===1?String(k):(k===1?"":k)+"√"+m,guide:[GS("L'angle droit est en "+M(B)+" : l'hypoténuse est le côté en face. "+M(A+C+"^2")+" = ?",sH,M("("+L(sH)+")^2 = "+sH)+"."),GS(M(A+B+"^2")+" = ?",p,M("("+L(p)+")^2 = "+p)+"."),GS(M(B+C+"^2 = "+A+C+"^2 - "+A+B+"^2")+" = ?",r,M(sH+" - "+p+" = "+r)+"."),{ask:M(B+C)+" (valeur exacte) ?",spec:{kind:"value",value:k*Math.sqrt(m),radical:true},sol:M(rT(k,m))+" cm."}],
traps:[TR(Math.sqrt(sH+p),M(A+C)+" est l'hypoténuse (en face de l'angle droit en "+M(B)+") : on soustrait."),TR(r,"C'est "+M(B+C+"^2")+" : prends la racine.")]});}
return null;};
add("pythrec",1,[quelTheoreme,recDirect,angleDroit,old("pythrec",1,["somme"])]);
add("pythrec",2,[old("pythrec",3,["cadre"]),racSommet,repereRect(true),old("pythrec",1,["ecart"]),old("pythrec",2,["decimaux"]),old("pythrec",2,["trouverx"]),old("pythrec",2,["repere"]),repereRect(false),old("pythrec",3,["racines"]),nofigPy(old("pythrec",3,["menuisier"]))]);
add("pythrec",3,[old("pythrec",1,["compter"]),cadreEcart,racPourQue,terrainAire]);
const T11={
pyth:[["Calculer l'hypoténuse",["hyp","hyp-exact","parc","terrain","rampe","toboggan","perimetre","hyp-radicaux"]],["Calculer un côté de l'angle droit",["cath","cath-fig","echelle","cerfvolant","mat","cath-exact","isorect","cath-radicaux"]],["Distance dans un repère, figure inscrite",["repere","repere-inv","carrecercle"]],["Trouver et corriger une erreur",["erreur"]]],
pythfig:[["Rectangle, trapèze isocèle (croquis codé)",["rect","portail","isocele","rect-exact","trapeze-haut","trapeze-aire"]],["Triangle équilatéral, hexagone régulier (valeur exacte)",["carre","equi","hexagone-haut","hexagone-aire"]],["Dans l'espace : pavé, cube, pyramide, cône",["pave","cube","pave-exact","conegen","conehaut","pyrhaut","louvre"]]],
pythrec:[["Réciproque : montrer qu'un triangle est rectangle",["direct","angle-droit","somme","decimaux","racines","rac-sommet"]],["Contraposée : montrer qu'il n'est pas rectangle",["ecart","compter"]],["Dans un repère : rectangle ? en quel sommet ?",["repere","repere-rect","repere-rect2"]],["Théorème, réciproque ou contraposée ? Construire un angle droit",["quel-theoreme","trouverx","cadre","menuisier","cadre-ecart","rac-pour-que","terrain-aire"]]]};
const C11L={
pyth:["Hypoténuse ou côté (application directe)","Valeurs exactes a√b, repère, situations","Côtés donnés en a√b, figure inscrite"],
pythfig:["Rectangle, triangle équilatéral, pavé","Trapèze isocèle, hexagone, cône","Aires exactes, pyramide, cône"],
pythrec:["Rectangle ou non (de tête), quel angle est droit, quel énoncé ?, contraposée","Réciproque par le calcul, décimaux, repère, longueur à trouver","Racines, repère, plusieurs triangles, angle droit à vérifier"]};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===11);};
const getter=(O,id,v11)=>{if(!O)return;const v0=O[id];Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v11:v0),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of Object.keys(T11)){if(typeof TECH!=="undefined")getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined")getter(COMPS,id,C11L[id]);}
})();







